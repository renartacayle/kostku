import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

function createKvMock() {
  const store = new Map();
  return {
    _store: store,
    async get(key, options) {
      if (!store.has(key)) return null;
      const raw = store.get(key);
      if (options === 'json' || options?.type === 'json') {
        try { return JSON.parse(raw); } catch { return null; }
      }
      return raw;
    },
    async put(key, value) {
      store.set(key, typeof value === 'string' ? value : JSON.stringify(value));
    },
    async delete(key) {
      store.delete(key);
    },
    async list({ prefix = '' } = {}) {
      const keys = Array.from(store.keys())
        .filter(k => !prefix || k.startsWith(prefix))
        .sort()
        .map(name => ({ name }));
      return { keys, list_complete: true, cursor: '' };
    }
  };
}

async function loadWorker(tag) {
  const workerUrl = pathToFileURL(path.resolve('public/_worker.js')).href + `?isolate=${tag}_${Date.now()}`;
  const mod = await import(workerUrl);
  return mod.default;
}

async function callWorker(worker, env, urlPath, opts = {}) {
  const headers = new Headers(opts.headers || {});
  if (opts.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  const req = new Request(`https://kostku.pages.dev${urlPath}`, {
    method: opts.method || 'GET',
    headers,
    ...(opts.body ? { body: typeof opts.body === 'string' ? opts.body : JSON.stringify(opts.body) } : {})
  });
  const res = await worker.fetch(req, env, { waitUntil() {} });
  const text = await res.text();
  let data = {};
  try { data = JSON.parse(text); } catch { data = { raw: text }; }
  return { status: res.status, ok: res.ok, data };
}

async function runEdgeTests() {
  console.log('--- 🧪 VERIFYING CLOUDFLARE WORKER (_worker.js) + KV RUNTIME PARITY ---');
  const kv = createKvMock();
  const env = { KOSTKU_KV: kv };
  let worker = await loadWorker('cold1');

  const ts = Date.now();
  // 1. Register Owner 1 + Kost + POS Store
  const regOwner1 = await callWorker(worker, env, '/api/register', {
    method: 'POST',
    body: {
      name: 'Edge Owner 1',
      email: `edge.owner1.${ts}@gmail.com`,
      password: 'password123',
      phone: '081300001001',
      role: 'owner',
      kostName: 'Kost Edge Test',
      address: 'Jl. Edge Worker No. 1',
      roomsCount: 4
    }
  });
  assert.equal(regOwner1.ok, true, `Edge register failed: ${JSON.stringify(regOwner1.data)}`);
  const owner1 = regOwner1.data.user;
  const kostUid = regOwner1.data.kostUid || owner1.kostUid;
  assert.ok(kostUid, 'Owner 1 must get kostUid');

  const regStore = await callWorker(worker, env, '/api/pos/register-umkm', {
    method: 'POST',
    body: {
      ownerUserId: owner1.id,
      storeName: 'Kantin Edge Worker',
      category: 'Warung & Kuliner',
      phone: '081300001001',
      address: 'Jl. Edge Worker No. 1'
    }
  });
  assert.equal(regStore.ok, true, `Edge register-umkm failed: ${JSON.stringify(regStore.data)}`);
  const storeId = regStore.data.store?.id || regStore.data.merchant?.id;
  assert.ok(storeId, 'Edge POS store must be created');

  // 2. Owner 1 adds Owner 2 (Co-Owner) directly
  const createCoOwner = await callWorker(worker, env, '/api/owner/staff', {
    method: 'POST',
    headers: { 'x-user-id': String(owner1.id), 'x-user-role': 'owner' },
    body: {
      actorId: owner1.id,
      ownerId: owner1.id,
      kostUid,
      name: 'Edge Owner 2',
      email: `edge.owner2.${ts}@gmail.com`,
      phone: '081300001002',
      accountRole: 'owner',
      staffType: 'kost',
      roles: ['Penjaga Kost']
    }
  });
  assert.equal(createCoOwner.status, 201, `Edge Co-Owner failed: ${JSON.stringify(createCoOwner.data)}`);
  const owner2 = createCoOwner.data.staff;
  assert.equal(owner2.role, 'owner');
  assert.equal(owner2.canDisburse, true);

  // Verify Co-Owner sees primary kost & POS store on Edge
  const o2Kosts = await callWorker(worker, env, `/api/owner/kosts?ownerId=${encodeURIComponent(owner2.id)}`);
  assert.ok(Array.isArray(o2Kosts.data) && o2Kosts.data.some(k => k.uid === kostUid), 'Edge Co-Owner must see primary kost');
  const o2Stores = await callWorker(worker, env, `/api/pos/stores?ownerId=${encodeURIComponent(owner2.id)}`);
  const o2StoreArr = Array.isArray(o2Stores.data) ? o2Stores.data : (o2Stores.data.stores || []);
  assert.ok(o2StoreArr.some(s => String(s.id) === String(storeId)), 'Edge Co-Owner must see primary store');
  console.log('✅ 1. Edge Owner 1 added Co-Owner (Owner 2) with identical Kost & POS visibility');

  // 3. Owner 1 invites Admin & Admin accepts
  const invAdmin = await callWorker(worker, env, '/api/owner/staff-invites', {
    method: 'POST',
    headers: { 'x-user-id': String(owner1.id), 'x-user-role': 'owner' },
    body: {
      actorId: owner1.id,
      ownerId: owner1.id,
      kostUid,
      channel: 'email',
      email: `edge.admin1.${ts}@gmail.com`,
      name: 'Edge Admin 1',
      accountRole: 'admin',
      staffType: 'kost',
      roles: ['Admin Pembukuan']
    }
  });
  assert.equal(invAdmin.status, 201, `Edge invite admin failed: ${JSON.stringify(invAdmin.data)}`);
  const acceptAdmin = await callWorker(worker, env, `/api/staff-invites/${invAdmin.data.invite.token}/accept`, {
    method: 'POST',
    body: {
      name: 'Edge Admin 1',
      email: `edge.admin1.${ts}@gmail.com`,
      password: 'password123'
    }
  });
  assert.equal(acceptAdmin.ok, true, `Edge accept admin failed: ${JSON.stringify(acceptAdmin.data)}`);
  const admin1 = acceptAdmin.data.user;
  assert.equal(admin1.role, 'admin');
  assert.equal(admin1.canDisburse, false);
  console.log('✅ 2. Edge Admin invited & accepted with role === admin');

  // 4. Admin adds separated Kasir POS (mitra) vs Kost (kost) staff, blocked from Owner (403)
  const adminAddsKasir = await callWorker(worker, env, '/api/owner/staff', {
    method: 'POST',
    headers: { 'x-user-id': String(admin1.id), 'x-user-role': 'admin' },
    body: {
      actorId: admin1.id,
      ownerId: owner1.id,
      kostUid: `MITRA-${owner1.id}`,
      name: 'Edge Kasir Budi',
      email: `edge.kasir.${ts}@gmail.com`,
      phone: '081300001003',
      accountRole: 'staff',
      staffType: 'mitra',
      roles: ['Kasir Toko (Mitra POS)'],
      jobTitle: 'Kasir Toko (Mitra POS)'
    }
  });
  assert.equal(adminAddsKasir.status, 201, `Edge Admin add Kasir failed: ${JSON.stringify(adminAddsKasir.data)}`);
  assert.equal(adminAddsKasir.data.staff.staffType, 'mitra');
  assert.ok(String(adminAddsKasir.data.staff.kostUid || '').startsWith('MITRA-'));

  const adminAddsKost = await callWorker(worker, env, '/api/owner/staff', {
    method: 'POST',
    headers: { 'x-user-id': String(admin1.id), 'x-user-role': 'admin' },
    body: {
      actorId: admin1.id,
      ownerId: owner1.id,
      kostUid,
      name: 'Edge Penjaga Adi',
      email: `edge.kost.${ts}@gmail.com`,
      phone: '081300001004',
      accountRole: 'staff',
      staffType: 'kost',
      roles: ['Penjaga Kost'],
      jobTitle: 'Penjaga Kost'
    }
  });
  assert.equal(adminAddsKost.status, 201, `Edge Admin add Kost staff failed: ${JSON.stringify(adminAddsKost.data)}`);
  assert.equal(adminAddsKost.data.staff.staffType, 'kost');
  assert.equal(adminAddsKost.data.staff.kostUid, kostUid);

  const adminBlockedOwner = await callWorker(worker, env, '/api/owner/staff', {
    method: 'POST',
    headers: { 'x-user-id': String(admin1.id), 'x-user-role': 'admin' },
    body: {
      actorId: admin1.id,
      ownerId: owner1.id,
      kostUid,
      name: 'Edge Fake Owner',
      email: `edge.fake.${ts}@gmail.com`,
      accountRole: 'owner'
    }
  });
  assert.equal(adminBlockedOwner.status, 403, 'Edge Admin must get 403 when creating Owner');
  console.log('✅ 3. Edge Admin separated Kasir (mitra) & Kost (kost) staff and blocked from Owner');

  // 5. Simulate Cold Worker Isolate (RAM cleared, KV preserved!) -> Manual Transfer + Leave -> Owner 2
  worker = await loadWorker('cold2');
  const transferRes = await callWorker(worker, env, '/api/owner/transfer-ownership', {
    method: 'POST',
    headers: { 'x-user-id': String(owner1.id), 'x-user-role': 'owner' },
    body: { userId: owner1.id, successorId: owner2.id, leaveTeam: false }
  });
  assert.equal(transferRes.ok, true, `Edge manual transfer failed: ${JSON.stringify(transferRes.data)}`);
  assert.equal(transferRes.data.stayAsCoOwner, true);
  assert.equal(transferRes.data.user.isCoOwner, true);

  const leaveO1 = await callWorker(worker, env, '/api/owner/leave', {
    method: 'POST',
    headers: { 'x-user-id': String(owner1.id), 'x-user-role': 'owner' },
    body: { userId: owner1.id, preferredSuccessorId: owner2.id }
  });
  assert.equal(leaveO1.ok, true, `Edge Owner 1 leave failed: ${JSON.stringify(leaveO1.data)}`);
  assert.equal(String(leaveO1.data.ownershipTransferredTo.id), String(owner2.id));
  console.log('✅ 4. Edge cold-isolate KV manual handover & Owner 1 -> Owner 2 succession passed');

  // 6. Cold Isolate #3: Owner 2 deletes account without another Owner -> Admin 1 promoted to Owner!
  worker = await loadWorker('cold3');
  const delO2 = await callWorker(worker, env, '/api/user/account', {
    method: 'DELETE',
    headers: { 'x-user-id': String(owner2.id), 'x-user-role': 'owner' },
    body: { id: owner2.id, confirmText: 'HAPUS' }
  });
  assert.equal(delO2.ok, true, `Edge Owner 2 delete failed: ${JSON.stringify(delO2.data)}`);
  assert.equal(String(delO2.data.ownershipTransferredTo.id), String(admin1.id));
  assert.equal(delO2.data.ownershipTransferredTo.promotedFromAdmin, true);

  // Verify KV persisted promoted Admin -> Owner across yet another cold start
  worker = await loadWorker('cold4');
  const promotedKosts = await callWorker(worker, env, `/api/owner/kosts?ownerId=${encodeURIComponent(admin1.id)}`);
  assert.ok(promotedKosts.data.some(k => k.uid === kostUid), 'Edge KV must retain kost under promoted Admin->Owner');
  const promotedStores = await callWorker(worker, env, `/api/pos/stores?ownerId=${encodeURIComponent(admin1.id)}`);
  const promotedStoreArr = Array.isArray(promotedStores.data) ? promotedStores.data : (promotedStores.data.stores || []);
  assert.ok(promotedStoreArr.some(s => String(s.id) === String(storeId)), 'Edge KV must retain store under promoted Admin->Owner');

  const edgeAudit = await callWorker(worker, env, `/api/owner/ownership-history?userId=${encodeURIComponent(admin1.id)}`);
  assert.ok(Array.isArray(edgeAudit.data) && edgeAudit.data.length >= 3, `Expected >= 3 edge KV audit logs, got ${JSON.stringify(edgeAudit.data)}`);
  assert.ok(edgeAudit.data.some(ev => ev.action === 'transfer_stay'), 'Edge audit log must retain transfer_stay in KV');
  assert.ok(edgeAudit.data.some(ev => ev.action === 'account_delete' && ev.promotedFromAdmin), 'Edge audit log must retain Admin->Owner promotion in KV');
  console.log('✅ 5. Edge cold-isolate KV succession & audit history: Sole Owner deleted -> Admin promoted to Owner with KV assets intact!');
  console.log('🎉 ALL CLOUDFLARE WORKER + KV RUNTIME TESTS PASSED!');
}

runEdgeTests().catch(err => {
  console.error('❌ Worker edge runtime test failed:', err);
  process.exit(1);
});
