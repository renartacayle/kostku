const assert = require('assert');
const fs = require('fs');
const http = require('http');
const path = require('path');
const app = require('../backend/server');

async function runTests() {
  console.log('--- 🧪 VERIFYING CO-OWNER, ADMIN ADD STAFF, STAFF TYPE SPLIT & SUCCESSION ---');

  const dbPath = path.join(__dirname, '../backend/db.json');
  const backupPath = `${dbPath}.coowner_test.bak`;
  const hasDb = fs.existsSync(dbPath);
  if (hasDb) fs.copyFileSync(dbPath, backupPath);

  const server = http.createServer(app);
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  console.log('Test server listening at', baseUrl);

  const req = async (urlPath, opts = {}) => {
    const res = await fetch(`${baseUrl}${urlPath}`, {
      ...opts,
      headers: {
        'Content-Type': 'application/json',
        ...(opts.headers || {})
      }
    });
    const data = await res.json().catch(() => ({}));
    return { status: res.status, ok: res.ok, data };
  };

  try {
    const ts = Date.now();
    // 1. Register Owner 1 + Kost + POS Store
    const regOwner1 = await req('/api/register', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Owner Pertama',
        email: `owner1.${ts}@gmail.com`,
        password: 'password123',
        phone: '081211110001',
        role: 'owner',
        kostName: 'Kost CoOwner Test',
        address: 'Jl. Test CoOwner No. 1',
        roomsCount: 4
      })
    });
    assert.strictEqual(regOwner1.ok, true, 'Owner 1 registration must succeed');
    const owner1 = regOwner1.data.user;
    const kostUid = owner1.kostUid;
    assert(kostUid, 'Owner 1 must have kostUid');

    const regStore = await req('/api/pos/register-umkm', {
      method: 'POST',
      body: JSON.stringify({
        ownerUserId: owner1.id,
        storeName: 'Kantin CoOwner Test',
        category: 'Warung & Kuliner',
        phone: '081211110001',
        location: 'Lantai 1',
        address: 'Jl. Test CoOwner No. 1',
        city: 'Semarang',
        latitude: -6.9825,
        longitude: 110.4091,
        photo: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&auto=format&fit=crop&q=80',
        menus: [
          { name: 'Kopi Susu Test', category: 'Minuman', price: 15000, stock: 50 }
        ]
      })
    });
    assert.strictEqual(regStore.ok, true, `Owner 1 POS store registration must succeed: ${JSON.stringify(regStore.data)}`);
    const storeId = regStore.data.store.merchantId || regStore.data.store.uid || regStore.data.store.id;

    // 2. Owner 1 adds Owner 2 (Co-Owner) directly
    const createCoOwner = await req('/api/owner/staff', {
      method: 'POST',
      headers: { 'x-user-id': String(owner1.id), 'x-user-role': 'owner' },
      body: JSON.stringify({
        actorId: owner1.id,
        ownerId: owner1.id,
        kostUid,
        name: 'Owner Kedua',
        email: `owner2.${ts}@gmail.com`,
        phone: '081211110002',
        accountRole: 'owner',
        staffType: 'kost',
        roles: ['Penjaga Kost']
      })
    });
    assert.strictEqual(createCoOwner.status, 201, `Co-Owner creation failed: ${JSON.stringify(createCoOwner.data)}`);
    const owner2 = createCoOwner.data.staff;
    assert.strictEqual(owner2.role, 'owner', 'Co-Owner must have role === owner');
    assert.strictEqual(owner2.canDisburse, true, 'Co-Owner must have canDisburse === true');

    // Verify Owner 2 sees the same Kost & POS Store as Owner 1
    const owner2Kosts = await req(`/api/owner/kosts?ownerId=${encodeURIComponent(owner2.id)}`);
    assert(owner2Kosts.data.some(k => k.uid === kostUid), 'Co-Owner must see primary kost');
    const owner2Stores = await req(`/api/pos/stores?ownerId=${encodeURIComponent(owner2.id)}`);
    const storeArr = Array.isArray(owner2Stores.data) ? owner2Stores.data : (owner2Stores.data.stores || []);
    assert(storeArr.some(s => String(s.id) === String(storeId)), 'Co-Owner must see primary POS store');
    console.log('✅ 1. Owner 1 added Co-Owner (Owner 2) with full identical Kost & POS privileges');

    // 3. Owner 1 adds Admin via invite link & Admin accepts
    const invAdmin = await req('/api/owner/staff-invites', {
      method: 'POST',
      headers: { 'x-user-id': String(owner1.id), 'x-user-role': 'owner' },
      body: JSON.stringify({
        actorId: owner1.id,
        ownerId: owner1.id,
        kostUid,
        channel: 'email',
        email: `admin1.${ts}@gmail.com`,
        name: 'Admin Pertama',
        accountRole: 'admin',
        staffType: 'kost',
        roles: ['Admin Pembukuan']
      })
    });
    assert.strictEqual(invAdmin.status, 201);
    assert.strictEqual(invAdmin.data.invite.targetRole, 'admin');

    const acceptAdmin = await req(`/api/staff-invites/${invAdmin.data.invite.token}/accept`, {
      method: 'POST',
      body: JSON.stringify({
        name: 'Admin Pertama',
        email: `admin1.${ts}@gmail.com`,
        password: 'password123'
      })
    });
    assert.strictEqual(acceptAdmin.ok, true);
    const admin1 = acceptAdmin.data.user;
    assert.strictEqual(admin1.role, 'admin', 'Accepted admin invite must have role === admin');
    assert.strictEqual(admin1.canDisburse, false, 'Admin must not have canDisburse');
    console.log('✅ 2. Admin invited & accepted with role === admin');

    // 4. Admin adds a Karyawan Kasir POS (must be staffType: 'mitra', NOT kost!)
    const adminAddsKasir = await req('/api/owner/staff', {
      method: 'POST',
      headers: { 'x-user-id': String(admin1.id), 'x-user-role': 'admin' },
      body: JSON.stringify({
        actorId: admin1.id,
        ownerId: owner1.id,
        kostUid: `MITRA-${owner1.id}`,
        name: 'Kasir Budi',
        email: `kasir.budi.${ts}@gmail.com`,
        phone: '081211110003',
        accountRole: 'staff',
        staffType: 'mitra',
        roles: ['Kasir Toko (Mitra POS)'],
        jobTitle: 'Kasir Toko (Mitra POS)'
      })
    });
    assert.strictEqual(adminAddsKasir.status, 201, `Admin must be able to add Kasir employee: ${JSON.stringify(adminAddsKasir.data)}`);
    const kasirStaff = adminAddsKasir.data.staff;
    assert.strictEqual(kasirStaff.staffType, 'mitra', 'Kasir employee must have staffType === mitra');
    assert(String(kasirStaff.kostUid || '').startsWith('MITRA-'), 'Kasir employee must NOT be bound to KOST-* uid');

    // Admin adds a Karyawan Kost (staffType: 'kost')
    const adminAddsKostStaff = await req('/api/owner/staff', {
      method: 'POST',
      headers: { 'x-user-id': String(admin1.id), 'x-user-role': 'admin' },
      body: JSON.stringify({
        actorId: admin1.id,
        ownerId: owner1.id,
        kostUid,
        name: 'Penjaga Kost Adi',
        email: `penjaga.adi.${ts}@gmail.com`,
        phone: '081211110004',
        accountRole: 'staff',
        staffType: 'kost',
        roles: ['Penjaga Kost'],
        jobTitle: 'Penjaga Kost'
      })
    });
    assert.strictEqual(adminAddsKostStaff.status, 201, 'Admin must be able to add Kost employee');
    const kostStaff = adminAddsKostStaff.data.staff;
    assert.strictEqual(kostStaff.staffType, 'kost', 'Kost employee must have staffType === kost');
    assert.strictEqual(kostStaff.kostUid, kostUid, 'Kost employee must be bound to KOST-* uid');

    // Admin CANNOT add/promote an Owner (403)
    const adminBlockedOwner = await req('/api/owner/staff', {
      method: 'POST',
      headers: { 'x-user-id': String(admin1.id), 'x-user-role': 'admin' },
      body: JSON.stringify({
        actorId: admin1.id,
        ownerId: owner1.id,
        kostUid,
        name: 'Fake Owner',
        email: `fakeowner.${ts}@gmail.com`,
        accountRole: 'owner'
      })
    });
    assert.strictEqual(adminBlockedOwner.status, 403, 'Admin must NOT be allowed to create an Owner');
    console.log('✅ 3. Admin added Kasir (mitra) & Kost (kost) staff separately, and blocked from creating Owner');

    // 5. Manual Ownership Transfer (stay as Co-Owner) + Succession Test A:
    const manualTransfer = await req('/api/owner/transfer-ownership', {
      method: 'POST',
      headers: { 'x-user-id': String(owner1.id), 'x-user-role': 'owner' },
      body: JSON.stringify({ userId: owner1.id, successorId: owner2.id, leaveTeam: false })
    });
    assert.strictEqual(manualTransfer.ok, true, `Manual transfer failed: ${JSON.stringify(manualTransfer.data)}`);
    assert.strictEqual(manualTransfer.data.stayAsCoOwner, true);
    assert.strictEqual(manualTransfer.data.user.role, 'owner');
    assert.strictEqual(manualTransfer.data.user.isCoOwner, true);
    assert.strictEqual(String(manualTransfer.data.user.ownerId), String(owner2.id));
    assert.strictEqual(String(manualTransfer.data.ownershipTransferredTo.id), String(owner2.id));

    const leaveOwner1 = await req('/api/owner/leave', {
      method: 'POST',
      headers: { 'x-user-id': String(owner1.id), 'x-user-role': 'owner' },
      body: JSON.stringify({ userId: owner1.id, preferredSuccessorId: owner2.id })
    });
    assert.strictEqual(leaveOwner1.ok, true, `Owner 1 leave failed: ${JSON.stringify(leaveOwner1.data)}`);
    assert.strictEqual(String(leaveOwner1.data.ownershipTransferredTo.id), String(owner2.id), 'Owner 2 must replace Owner 1');
    assert.strictEqual(leaveOwner1.data.ownershipTransferredTo.promotedFromAdmin, false);

    // Verify Owner 2 is now primary owner on Kost & Store, and Admin/Staff still belong to Owner 2
    const owner2Profile = await req(`/api/users/${owner2.id}`);
    assert.strictEqual(owner2Profile.data.user.role, 'owner');
    assert.strictEqual(owner2Profile.data.user.ownerId, null);
    assert.strictEqual(owner2Profile.data.user.isCoOwner, false);

    const teamUnderOwner2 = await req(`/api/owner/staff?ownerId=${encodeURIComponent(owner2.id)}`);
    assert(teamUnderOwner2.data.some(u => String(u.id) === String(admin1.id)), 'Admin must remain under Owner 2');
    assert(teamUnderOwner2.data.some(u => String(u.id) === String(kasirStaff.id)), 'Kasir staff must remain under Owner 2');
    console.log('✅ 4. Owner 1 left -> Owner 2 automatically replaced Owner 1 with all assets & team intact');

    // 6. Succession Test B: Owner 2 (now sole Owner, no other Owner) leaves/deletes account while Admin exists -> Admin becomes Owner!
    const deleteOwner2 = await req('/api/user/account', {
      method: 'DELETE',
      headers: { 'x-user-id': String(owner2.id), 'x-user-role': 'owner' },
      body: JSON.stringify({ id: owner2.id, confirmText: 'HAPUS' })
    });
    assert.strictEqual(deleteOwner2.ok, true, `Owner 2 delete/leave failed: ${JSON.stringify(deleteOwner2.data)}`);
    assert.strictEqual(String(deleteOwner2.data.ownershipTransferredTo.id), String(admin1.id), 'Admin must succeed Owner 2');
    assert.strictEqual(deleteOwner2.data.ownershipTransferredTo.promotedFromAdmin, true, 'Admin must be promoted to Owner');

    // Verify Admin 1 is now role === 'owner' with canDisburse === true and owns the Kost & Store
    const adminPromotedProfile = await req(`/api/users/${admin1.id}`);
    assert.strictEqual(adminPromotedProfile.data.user.role, 'owner', 'Admin must now have role === owner');
    assert.strictEqual(adminPromotedProfile.data.user.canDisburse, true, 'Promoted Admin must now have canDisburse === true');
    assert.strictEqual(adminPromotedProfile.data.user.ownerId, null, 'Promoted Admin must now be primary owner (ownerId: null)');

    const promotedKosts = await req(`/api/owner/kosts?ownerId=${encodeURIComponent(admin1.id)}`);
    assert(promotedKosts.data.some(k => k.uid === kostUid), 'Promoted Admin (now Owner) must own the kost');
    const promotedStores = await req(`/api/pos/stores?ownerId=${encodeURIComponent(admin1.id)}`);
    const promotedStoreArr = Array.isArray(promotedStores.data) ? promotedStores.data : (promotedStores.data.stores || []);
    assert(promotedStoreArr.some(s => String(s.id) === String(storeId)), 'Promoted Admin (now Owner) must own the POS store');

    const auditHistory = await req(`/api/owner/ownership-history?userId=${encodeURIComponent(admin1.id)}`);
    assert(Array.isArray(auditHistory.data) && auditHistory.data.length >= 3, `Expected >= 3 handover audit records, got ${JSON.stringify(auditHistory.data)}`);
    assert(auditHistory.data.some(ev => ev.action === 'transfer_stay'), 'Audit history must record manual transfer_stay');
    assert(auditHistory.data.some(ev => ev.action === 'account_delete' && ev.promotedFromAdmin), 'Audit history must record Admin promotion on delete');
    console.log('✅ 5. Sole Owner left without another Owner -> Admin automatically promoted to Owner + Audit History verified!');

    console.log('🎉 ALL CO-OWNER, ADMIN, STAFF SPLIT & SUCCESSION TESTS PASSED!');
  } finally {
    await new Promise(r => server.close(r));
    if (hasDb && fs.existsSync(backupPath)) {
      fs.copyFileSync(backupPath, dbPath);
      fs.unlinkSync(backupPath);
    }
  }
  process.exit(0);
}

runTests().catch(err => {
  console.error('❌ Test failed:', err);
  process.exit(1);
});
