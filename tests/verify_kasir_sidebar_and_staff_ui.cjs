const puppeteer = require('/home/rena/.gemini/antigravity/scratch/node_modules/puppeteer-core');
const os = require('os');
const path = require('path');
const fs = require('fs');
const http = require('http');
const { spawn } = require('child_process');
const assert = require('assert');
const backendApp = require('../backend/server');

const SCRATCH_DIR = path.join(os.tmpdir(), `kostku_ui_verify_${process.pid}`);
const DB_PATH = path.join(__dirname, '../backend/db.json');

async function runTest() {
  console.log('--- 🧪 VERIFYING KASIR DESKTOP SIDEBAR (NO-SCROLL) & STAFF ROLE MODALS ---');
  fs.mkdirSync(SCRATCH_DIR, { recursive: true });

  const hasDb = fs.existsSync(DB_PATH);
  const dbBackup = hasDb ? fs.readFileSync(DB_PATH, 'utf8') : null;

  const backendServer = http.createServer(backendApp);
  await new Promise(resolve => backendServer.listen(3001, '127.0.0.1', resolve));
  console.log('✅ Backend API listening on 127.0.0.1:3001');

  const previewServer = spawn('npx', ['vite', 'preview', '--port', '4173', '--strictPort'], {
    cwd: '/home/rena/.gemini/antigravity/scratch/kostku',
    stdio: 'pipe'
  });

  await new Promise(r => setTimeout(r, 2000));

  let browser;
  try {
    const ts = Date.now();
    const api = async (urlPath, opts = {}) => {
      const res = await fetch(`http://127.0.0.1:3001${urlPath}`, {
        ...opts,
        headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) }
      });
      return res.json();
    };

    // Seed an owner with a kost, a POS store, and a staff member
    const reg = await api('/api/register', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Owner UI Verify',
        email: `uiowner.${ts}@gmail.com`,
        password: 'password123',
        phone: '081277770001',
        role: 'owner',
        kostName: 'Kost UI Verify',
        address: 'Jl. UI Verify No. 1',
        roomsCount: 4
      })
    });
    const owner = reg.user;
    await api('/api/pos/register-umkm', {
      method: 'POST',
      body: JSON.stringify({
        ownerUserId: owner.id,
        storeName: 'Laazis Bakehouse & Coffee',
        category: 'Warung & Kuliner',
        phone: '081277770001',
        location: 'Stand Utama',
        address: 'Jl. UI Verify No. 1',
        city: 'Semarang',
        latitude: -6.9825,
        longitude: 110.4091,
        photo: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&auto=format&fit=crop&q=80',
        menus: [{ name: 'Croissant', category: 'Makanan', price: 22000, stock: 20 }]
      })
    });
    await api('/api/owner/staff', {
      method: 'POST',
      headers: { 'x-user-id': String(owner.id), 'x-user-role': 'owner' },
      body: JSON.stringify({
        actorId: owner.id,
        ownerId: owner.id,
        kostUid: `MITRA-${owner.id}`,
        name: 'Budi Kasir',
        email: `budi.kasir.${ts}@gmail.com`,
        phone: '081277770002',
        accountRole: 'staff',
        staffType: 'mitra',
        roles: ['Kasir Toko (Mitra POS)'],
        jobTitle: 'Kasir Toko (Mitra POS)'
      })
    });
    const coOwnerRes = await api('/api/owner/staff', {
      method: 'POST',
      headers: { 'x-user-id': String(owner.id), 'x-user-role': 'owner' },
      body: JSON.stringify({
        actorId: owner.id,
        ownerId: owner.id,
        kostUid: owner.kostUid,
        name: 'Siti Co-Owner',
        email: `siti.coowner.${ts}@gmail.com`,
        phone: '081277770003',
        accountRole: 'owner',
        staffType: 'kost',
        roles: ['Penjaga Kost']
      })
    });
    const coOwnerId = coOwnerRes?.staff?.id;

    browser = await puppeteer.launch({
      headless: 'new',
      executablePath: '/usr/bin/google-chrome',
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 720 });
    await page.goto('http://localhost:4173/', { waitUntil: 'domcontentloaded' });
    await page.evaluate((u) => {
      localStorage.setItem('kostUser', JSON.stringify(u));
      localStorage.setItem('kostku_auth_token', 'verify_token_' + u.id);
    }, owner);

    // 1. Check /kasir desktop sidebar at 1280x720
    await page.goto('http://localhost:4173/kasir?tab=karyawan', { waitUntil: 'domcontentloaded', timeout: 15000 });
    await page.waitForSelector('.pos-desktop-sidebar', { timeout: 12000 });
    await new Promise(r => setTimeout(r, 1200));

    const sidebarMetrics = await page.evaluate(() => {
      const sb = document.querySelector('.pos-desktop-sidebar');
      const rect = sb.getBoundingClientRect();
      const cs = window.getComputedStyle(sb);
      const navBtns = sb.querySelectorAll('button');
      let clippedBtns = 0;
      navBtns.forEach(b => {
        const br = b.getBoundingClientRect();
        if (br.bottom > rect.bottom + 1) clippedBtns++;
      });
      return {
        clientHeight: sb.clientHeight,
        scrollHeight: sb.scrollHeight,
        overflowY: cs.overflowY,
        rectHeight: Math.round(rect.height),
        rectWidth: Math.round(rect.width),
        clippedBtns
      };
    });
    console.log('📐 Sidebar metrics (1280x720):', sidebarMetrics);
    assert.strictEqual(sidebarMetrics.overflowY, 'hidden', 'Desktop sidebar overflowY must be hidden');
    assert(
      sidebarMetrics.scrollHeight <= sidebarMetrics.clientHeight + 2,
      `Desktop sidebar must NOT require vertical scrolling at 1280x720 (scrollHeight=${sidebarMetrics.scrollHeight}, clientHeight=${sidebarMetrics.clientHeight})`
    );
    assert.strictEqual(sidebarMetrics.clippedBtns, 0, `No buttons should clip past sidebar bottom (${sidebarMetrics.clippedBtns})`);

    await page.screenshot({ path: path.join(SCRATCH_DIR, 'kasir_desktop_sidebar.png'), fullPage: false });
    console.log('📸 Saved kasir_desktop_sidebar.png');

    // 2. Open "Tambah Karyawan" modal & verify split + roles UI
    await page.waitForFunction(() => Array.from(document.querySelectorAll('button')).some(b => b.textContent.includes('Tambah Karyawan')), { timeout: 10000 });
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Tambah Karyawan'));
      if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 400));

    const addModalInfo = await page.evaluate(() => {
      const text = document.body.innerText;
      return {
        hasKasirDivision: text.includes('Karyawan Kasir POS'),
        hasKostDivision: text.includes('Karyawan Kost'),
        hasCoOwnerTier: text.includes('Owner (Co-Owner)'),
        hasAdminTier: text.includes('Admin')
      };
    });
    console.log('🧩 Add Staff Modal info:', addModalInfo);
    assert(addModalInfo.hasKasirDivision && addModalInfo.hasKostDivision, 'Add modal must explicitly separate Kasir POS vs Kost');
    assert(addModalInfo.hasCoOwnerTier && addModalInfo.hasAdminTier, 'Add modal must allow choosing Owner (Co-Owner) & Admin');
    await page.screenshot({ path: path.join(SCRATCH_DIR, 'staff_add_modal.png'), fullPage: false });
    console.log('📸 Saved staff_add_modal.png');

    // Close Add modal
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.trim() === 'Batal');
      if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 300));

    // 3. Open "Atur Role" modal & verify bounded viewport fit
    await page.waitForFunction(() => Array.from(document.querySelectorAll('button')).some(b => b.textContent.includes('Atur Role')), { timeout: 10000 });
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Atur Role'));
      if (btn) btn.click();
    });
    await page.waitForSelector('[data-testid="edit-role-modal"]', { timeout: 5000 });
    await new Promise(r => setTimeout(r, 350));

    const roleModalMetrics = await page.evaluate(() => {
      const m = document.querySelector('[data-testid="edit-role-modal"]');
      const rect = m.getBoundingClientRect();
      return {
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        top: Math.round(rect.top),
        bottom: Math.round(rect.bottom),
        viewportHeight: window.innerHeight
      };
    });
    console.log('📐 Atur Role Modal metrics:', roleModalMetrics);
    assert(roleModalMetrics.height <= roleModalMetrics.viewportHeight * 0.92, `Atur Role modal too tall: ${roleModalMetrics.height} vs ${roleModalMetrics.viewportHeight}`);
    assert(roleModalMetrics.bottom <= roleModalMetrics.viewportHeight, 'Atur Role modal extends below viewport');
    await page.screenshot({ path: path.join(SCRATCH_DIR, 'staff_edit_role_modal.png'), fullPage: false });
    console.log('📸 Saved staff_edit_role_modal.png');

    // 4. Verify Pengaturan manual ownership successor selector & transfer-and-stay button
    await page.goto('http://localhost:4173/pengaturan?tab=keamanan', { waitUntil: 'domcontentloaded', timeout: 15000 });
    await page.waitForSelector('[data-testid="open-leave-ownership-btn"]', { timeout: 10000 });
    await page.click('[data-testid="open-leave-ownership-btn"]');
    await page.waitForSelector('[data-testid="ownership-successor-select"]', { timeout: 5000 });
    await page.waitForFunction(
      (cid) => {
        const sel = document.querySelector('[data-testid="ownership-successor-select"]');
        return sel && Array.from(sel.options).some(o => o.value === String(cid));
      },
      { timeout: 6000 },
      coOwnerId
    );
    await page.select('[data-testid="ownership-successor-select"]', String(coOwnerId));
    await page.waitForSelector('[data-testid="transfer-ownership-stay-btn"]', { timeout: 5000 });
    await page.click('[data-testid="transfer-ownership-stay-btn"]');
    await page.waitForSelector('[data-testid="ownership-history-list"]', { timeout: 6000 });
    const historyText = await page.evaluate(() => document.querySelector('[data-testid="ownership-history-section"]')?.innerText || '');
    assert(historyText.includes('Siti Co-Owner') && historyText.includes('Transfer (Tetap Co-Owner)'), `Unexpected audit history UI: ${historyText}`);
    await page.screenshot({ path: path.join(SCRATCH_DIR, 'pengaturan_manual_transfer.png'), fullPage: false });
    console.log('📸 Saved pengaturan_manual_transfer.png');

    console.log('🎉 ALL HEADLESS UI VERIFICATION GATES PASSED!');
  } finally {
    if (browser) await browser.close();
    previewServer.kill('SIGTERM');
    await new Promise(r => backendServer.close(r));
    if (hasDb && dbBackup !== null) {
      fs.writeFileSync(DB_PATH, dbBackup, 'utf8');
    }
    if (process.env.KEEP_SCREENSHOTS !== '1' && fs.existsSync(SCRATCH_DIR)) {
      fs.rmSync(SCRATCH_DIR, { recursive: true, force: true });
    }
  }
  process.exit(0);
}

runTest().catch(err => {
  console.error('❌ UI Verification Failed:', err);
  process.exit(1);
});
