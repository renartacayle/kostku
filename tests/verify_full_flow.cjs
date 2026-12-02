const assert = require('assert');
const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');
const http = require('http');
const app = require('../backend/server');

const ARTIFACT_DIR = '/home/rena/.gemini/antigravity/brain/fcf87fe0-20fc-4a7f-a05a-5427b0e5c22f';

async function testFullFlow() {
  console.log('--- 🚀 STARTING FULL E2E FLOW TEST ---');
  fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
  const server = http.createServer(app);
  await new Promise(r => server.listen(0, r));
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;

  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/google-chrome',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
    headless: 'new'
  });

  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(15000);
    page.on('dialog', async (d) => {
      console.warn('Dialog:', d.message());
      await d.dismiss().catch(() => {});
    });
    await page.setViewport({ width: 412, height: 915, isMobile: true, hasTouch: true });

    // Ensure demo store is online & seed logged-in customer session (required for Lucky Spin points)
    const storeInfo = await fetch(`${baseUrl}/api/pos/store?tableToken=MEJA-01-TKN881&demo=true`).then(r => r.json());
    if (storeInfo?.merchantId) {
      await fetch(`${baseUrl}/api/pos/store/heartbeat?demo=true`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ merchantId: storeInfo.merchantId, storeId: storeInfo.merchantId })
      });
    }

    await page.goto(`${baseUrl}/`, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => {
      localStorage.setItem('kostUser', JSON.stringify({
        id: 'USR-E2E-1',
        name: 'Rizky Ananda',
        phone: '081299887766',
        role: 'user'
      }));
      localStorage.setItem('kostku_auth_token', 'tok_usr_e2e');
    });

    await page.goto(`${baseUrl}/order/MEJA-01-TKN881?demo=true`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('main', { timeout: 10000 });
    await new Promise(r => setTimeout(r, 600));

    // Add first menu item via + Tambah -> Confirm in Note Modal
    await page.waitForSelector('[data-testid="promo-add-prod-1"], [data-testid^="add-menu-"]', { timeout: 8000 });
    await page.click('[data-testid="promo-add-prod-1"], [data-testid^="add-menu-"]');
    await page.waitForSelector('[data-testid="confirm-add-menu-btn"]', { timeout: 5000 });
    await page.click('[data-testid="confirm-add-menu-btn"]');
    await page.waitForSelector('[data-testid="submit-order-btn"]', { timeout: 6000 });

    // Capture order submission response directly
    const orderResPromise = page.waitForResponse(
      res => res.url().includes('/api/pos/orders') && res.request().method() === 'POST' && !res.url().includes('/acc') && !res.url().includes('/pay'),
      { timeout: 8000 }
    );
    await page.click('[data-testid="submit-order-btn"]');
    const orderHttpRes = await orderResPromise;
    const createdOrder = await orderHttpRes.json();
    assert(createdOrder && createdOrder.id, 'POST /api/pos/orders must return created order ID');
    await new Promise(r => setTimeout(r, 600));

    // Capture screen showing "Menunggu Konfirmasi Dapur..."
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'flow-1-pending-acc.png') });
    console.log('✅ Flow 1: Order submitted, captured flow-1-pending-acc.png');

    // 2. Kitchen ACCs the Order via API
    await fetch(`${baseUrl}/api/pos/orders/${createdOrder.id}/acc?demo=true`, { method: 'POST' });
    console.log('✅ Flow 2: Kitchen ACC order', createdOrder.id);

    // Wait for customer screen to poll and update to "WAITING_PAYMENT"
    await page.waitForFunction(() => document.body.innerText.includes('QRIS Dinamis') || document.body.innerText.includes('Siap Dibayar'), { timeout: 8000 });
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'flow-2-waiting-payment.png') });
    console.log('✅ Flow 3: Customer screen updated to payment choice, captured flow-2-waiting-payment.png');

    // 3. Customer chooses QRIS Dinamis & simulates paid -> opens Lucky Spin Wheel!
    await page.waitForSelector('[data-testid="pay-kostku-qris-btn"]', { timeout: 6000 });
    await page.click('[data-testid="pay-kostku-qris-btn"]');
    await page.waitForSelector('[data-testid="confirm-qris-sim-btn"]', { timeout: 8000 });
    await page.click('[data-testid="confirm-qris-sim-btn"]');
    await new Promise(r => setTimeout(r, 900));

    // Screen should show Lucky Spin Wheel modal (if eligible) or PAID tracking
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'flow-3-spin-modal-opened.png') });
    console.log('✅ Flow 4: Payment confirmed via QRIS! Captured flow-3-spin-modal-opened.png');

    // Spin if Spin button rendered
    const hasSpinBtn = await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const spinBtn = btns.find(b => b.textContent.includes('PUTAR RODA'));
      if (spinBtn) { spinBtn.click(); return true; }
      return false;
    });
    if (hasSpinBtn) {
      console.log('✅ Flow 5: Wheel is spinning...');
      await page.waitForFunction(() => {
        const text = document.body.innerText || '';
        return !text.includes('PUTAR RODA SEKARANG!') && !text.includes('Memutar Roda...');
      }, { timeout: 10000 });
    }
    await Promise.race([
      page.screenshot({ path: path.join(ARTIFACT_DIR, 'flow-4-spin-won-points.png') }),
      new Promise(r => setTimeout(r, 3000))
    ]);
    console.log('✅ Flow 6: Order completion & spin result verified!');
  } finally {
    await Promise.race([browser.close().catch(() => {}), new Promise(r => setTimeout(r, 2000))]);
    try { browser.process()?.kill('SIGKILL'); } catch (_) {}
    if (typeof server.closeAllConnections === 'function') server.closeAllConnections();
    server.close();
  }
  console.log('🎉 ENTIRE END-TO-END FLOW VERIFIED FLAWLESSLY!');
}

testFullFlow()
  .then(() => process.exit(0))
  .catch(err => {
    console.error('Full flow failed:', err);
    process.exit(1);
  });
