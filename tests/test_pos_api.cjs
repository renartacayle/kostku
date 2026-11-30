const assert = require('assert');
const fs = require('fs');
const http = require('http');
const path = require('path');
const app = require('../backend/server');

async function runPosTests() {
  console.log('--- 🧪 STARTING LIVE MULTI-TENANT POS & TABLE QR API TESTS ---');

  const dbPath = path.join(__dirname, '../backend/db.json');
  const backupPath = `${dbPath}.pos_test.bak`;
  const hasDb = fs.existsSync(dbPath);
  if (hasDb) fs.copyFileSync(dbPath, backupPath);

  // Start app on ephemeral test port
  const server = http.createServer(app);
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;
  console.log('Test server started on', baseUrl);

  try {
    // 0. Register a live multi-tenant UMKM store (NO demo mode)
    const liveOwnerId = `USR-LIVE-TEST-${Date.now()}`;
    const umkmPayload = {
      ownerUserId: liveOwnerId,
      storeName: 'Warung Nusantara Live Test',
      category: 'Warung & Kuliner',
      phone: '081299887766',
      location: 'Area Foodcourt Utama',
      address: 'Jl. Pandanaran No. 10, Semarang',
      city: 'Semarang',
      latitude: -6.9825,
      longitude: 110.4091,
      photo: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&auto=format&fit=crop&q=80',
      menus: [
        { name: 'Nasi Ayam Bakar Live', category: 'Makanan', price: 18000, stock: 999 },
        { name: 'Es Jeruk Segar Live', category: 'Minuman', price: 6000, stock: 999 }
      ]
    };
    const regRes = await fetch(`${baseUrl}/api/pos/register-umkm`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(umkmPayload)
    }).then(r => r.json());
    assert.strictEqual(regRes.success, true);
    const liveStoreId = regRes.store.merchantId || regRes.store.uid || regRes.store.id;
    assert(liveStoreId, 'Live store ID must be assigned');
    assert.strictEqual(regRes.store.saldoNota, 0, 'Initial saldoNota must be 0 before claiming code');
    assert.strictEqual(regRes.store.kuotaNota, 0, 'Initial kuotaNota must be 0 before claiming code');

    const claimRes = await fetch(`${baseUrl}/api/pos/claim-nota-code`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-user-id': liveOwnerId },
      body: JSON.stringify({ code: 'KOSTKU500', storeId: liveStoreId, ownerUserId: liveOwnerId })
    }).then(r => r.json());
    assert.strictEqual(claimRes.success, true);
    assert.strictEqual(claimRes.saldoNota, 12500);
    assert.strictEqual(claimRes.kuotaNota, 500);
    console.log('✅ 0. Registered live tenant store (saldoNota awal 0 -> klaim KOSTKU500 -> 12500):', regRes.store.storeName || regRes.store.name, liveStoreId);

    // 1. Get Scoped Products for Live Store
    const resProducts = await fetch(`${baseUrl}/api/pos/products?storeId=${encodeURIComponent(liveStoreId)}`).then(r => r.json());
    assert(Array.isArray(resProducts));
    assert(resProducts.length >= 2);
    console.log('✅ 1. Live store products fetched successfully. Count:', resProducts.length);

    // 2. Create & Get Scoped Tables for Live Store
    const createdTable = await fetch(`${baseUrl}/api/pos/tables`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ number: 'Meja Live 01', storeId: liveStoreId })
    }).then(r => r.json());
    assert(createdTable.qrToken, 'Created table must return qrToken');

    const resTables = await fetch(`${baseUrl}/api/pos/tables?storeId=${encodeURIComponent(liveStoreId)}`).then(r => r.json());
    assert(Array.isArray(resTables));
    assert(resTables.length > 0);
    const table = resTables.find(t => t.qrToken === createdTable.qrToken) || resTables[0];
    assert(table && table.qrToken === createdTable.qrToken, 'Live store table must appear in scoped GET /tables');
    console.log('✅ 2. Live tables fetched successfully. Sample table:', table.number, 'QR Token:', table.qrToken);

    // Unscoped non-demo GET /tables must isolate tenants and return empty array
    const unscopedTables = await fetch(`${baseUrl}/api/pos/tables`).then(r => r.json());
    assert.deepStrictEqual(unscopedTables, []);

    // 3. Customer places Order from Table QR
    const orderPayload = {
      storeId: liveStoreId,
      tableToken: table.qrToken,
      customerName: 'Budi Santoso',
      customerPhone: '081234567890',
      isLoggedIn: true,
      items: [
        { productId: resProducts[0].id, qty: 2 },
        { productId: resProducts[1].id, qty: 1 }
      ],
      notes: 'Jangan terlalu pedas ya'
    };

    const order = await fetch(`${baseUrl}/api/pos/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    }).then(r => r.json());

    assert.strictEqual(order.status, 'PENDING_CONFIRMATION');
    assert.strictEqual(order.platformFee, 0);
    assert(order.ownerDeduction === 0 || order.ownerDeduction === 25 || order.ownerDeduction === 100);
    assert.strictEqual(
      order.totalAmount,
      (order.baseAmountBeforePaymentFee ?? order.subtotal) + (order.customerAdminFee || 0) + (order.qrisFee || 0)
    );
    console.log('✅ 3. Customer Order created successfully. ID:', order.id, 'Status:', order.status, 'Total:', order.totalAmount);

    // 4. Kitchen / Cashier ACC the order
    const resAcc = await fetch(`${baseUrl}/api/pos/orders/${order.id}/acc`, {
      method: 'POST'
    }).then(r => r.json());

    assert.strictEqual(resAcc.success, true);
    assert.strictEqual(resAcc.order.status, 'WAITING_PAYMENT');
    console.log('✅ 4. Order ACC by Kitchen successfully. Status updated to WAITING_PAYMENT');

    // 5. Test Payment Option A (TriPay QRIS)
    const resPayTripay = await fetch(`${baseUrl}/api/pos/orders/${order.id}/pay`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ method: 'TRIPAY' })
    }).then(r => r.json());

    assert.strictEqual(resPayTripay.success, true);
    assert(resPayTripay.reference);
    assert(resPayTripay.qrString);
    console.log('✅ 5. TriPay Payment invoice generated successfully. Ref:', resPayTripay.reference);

    await fetch(`${baseUrl}/api/pos/orders/${order.id}/confirm-payment`, { method: 'POST' });

    // 6. Test Lucky Spin Wheel & Login Policy
    const guestOrder = await fetch(`${baseUrl}/api/pos/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...orderPayload, isLoggedIn: false })
    }).then(r => r.json());
    await fetch(`${baseUrl}/api/pos/orders/${guestOrder.id}/acc`, { method: 'POST' });
    await fetch(`${baseUrl}/api/pos/orders/${guestOrder.id}/confirm-payment`, { method: 'POST' });

    const guestSpinRes = await fetch(`${baseUrl}/api/pos/orders/${guestOrder.id}/spin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: '081234567890' })
    }).then(r => r.json());
    assert(guestSpinRes.error, 'Guest cannot spin wheel');
    console.log('✅ 6A. Guest without login correctly blocked from Lucky Spin & Points.');

    let fullCount = 0;
    const iterations = 50;
    const loggedInOrderPayload = { ...orderPayload, isLoggedIn: true };
    for (let i = 0; i < iterations; i++) {
      const o = await fetch(`${baseUrl}/api/pos/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loggedInOrderPayload)
      }).then(r => r.json());

      await fetch(`${baseUrl}/api/pos/orders/${o.id}/acc`, { method: 'POST' });
      await fetch(`${baseUrl}/api/pos/orders/${o.id}/confirm-payment`, { method: 'POST' });

      const spinRes = await fetch(`${baseUrl}/api/pos/orders/${o.id}/spin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: '081234567890' })
      }).then(r => r.json());

      assert.strictEqual(spinRes.success, true);
      assert(spinRes.points > 0, 'Points must be > 0 (Zero ZONK rule)');
      if (spinRes.tier === 'FULL') {
        fullCount++;
        assert.strictEqual(spinRes.points, 100);
        assert.strictEqual(spinRes.targetSliceIndex, 0);
      }
    }

    const fullPercentage = (fullCount / iterations) * 100;
    console.log(`✅ 6. Lucky Spin Wheel verified over ${iterations} spins (${fullPercentage}% Full 100 Pts, 0% ZONK).`);
    assert(fullPercentage >= 20 && fullPercentage <= 80, 'Distribution should hover around ~50%');

    // 7. Anti-Double Spin
    const doubleSpin1 = await fetch(`${baseUrl}/api/pos/orders/${order.id}/spin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: '081234567890' })
    }).then(r => r.json());
    assert.strictEqual(doubleSpin1.success, true);

    const doubleSpin2 = await fetch(`${baseUrl}/api/pos/orders/${order.id}/spin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: '081234567890' })
    });
    assert.strictEqual(doubleSpin2.status, 400);
    console.log('✅ 7. Anti-double spin cheat protection verified successfully.');

    // 8. Verify legacy ROOM_BILL stays disabled with HTTP 400
    const oRoom = await fetch(`${baseUrl}/api/pos/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    }).then(r => r.json());

    await fetch(`${baseUrl}/api/pos/orders/${oRoom.id}/acc`, { method: 'POST' });

    const payRoomRes = await fetch(`${baseUrl}/api/pos/orders/${oRoom.id}/pay`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ method: 'ROOM_BILL', roomNumber: '101' })
    });
    assert.strictEqual(payRoomRes.status, 400);
    console.log('✅ 8. Disabled ROOM_BILL payment method correctly rejected (HTTP 400).');

    // 9. Delete live warung (including when it is the owner's only store)
    const delWarungRes = await fetch(`${baseUrl}/api/pos/stores/${encodeURIComponent(liveStoreId)}?ownerId=${encodeURIComponent(liveOwnerId)}`, {
      method: 'DELETE',
      headers: { 'x-user-id': liveOwnerId }
    }).then(r => r.json());
    assert.strictEqual(delWarungRes.success, true);
    assert.strictEqual(delWarungRes.deletedLastStore, true);
    assert.strictEqual(delWarungRes.needsUmkmRegistration, true);
    console.log('✅ 9. Deleted live warung (even when only 1 store left) successfully.');

    console.log('🎉 ALL 9 LIVE MULTI-TENANT POS TESTS PASSED WITH 100% SUCCESS!');
  } finally {
    await new Promise(r => server.close(r));
    if (hasDb && fs.existsSync(backupPath)) {
      fs.copyFileSync(backupPath, dbPath);
      fs.unlinkSync(backupPath);
    }
  }
  process.exit(0);
}

runPosTests().catch(err => {
  console.error('❌ Test failed:', err);
  process.exit(1);
});
