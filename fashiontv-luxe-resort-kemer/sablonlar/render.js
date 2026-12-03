// Kullanım: node render.js  →  png/ klasörüne her şablonu ayrı PNG olarak çıkarır
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const out = path.join(__dirname, 'png'); fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 2000 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'sablonlar.html'));
  await page.evaluate(() => document.fonts.ready);
  const ids = await page.$$eval('.tpl', els => els.map(e => e.id));
  for (const id of ids) {
    await page.locator(`[id="${id}"]`).screenshot({ path: path.join(out, id + '.png') });
    console.log('✓', id);
  }
  await browser.close();
})();
