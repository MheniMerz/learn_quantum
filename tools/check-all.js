// Loads the whole site (with thumbnails), opens every lesson, reports console errors, saves screenshots to tools/shots/all-*.png
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'tools', 'shots');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
    const f = path.join(root, p);
    if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end('nf'); }
    res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  }).listen(0);
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE ' + m.text()); });
  await page.goto(`http://localhost:${server.address().port}/`);
  await page.waitForFunction(() => window.__lq, null, { timeout: 600000 });
  const n = await page.evaluate(() => window.__lq.state.lessons.length);
  console.log('lessons loaded:', n, 'thumbs:', await page.evaluate(() => Object.keys(window.__lq.state.thumbs).length));
  for (let i = 0; i < n; i++) {
    const before = errors.length;
    const id = await page.evaluate((k) => { window.__lq.openLesson(k); return window.__lq.state.lessons[k].id; }, i);
    await page.waitForTimeout(1200);
    // press every control button once, move sliders, flip toggles
    const count = await page.locator('#controls .ctl-btn').count();
    for (let b = 0; b < count; b++) { await page.locator('#controls .ctl-btn').nth(b).click({ timeout: 2000 }).catch(() => {}); await page.waitForTimeout(150); }
    for (const t of await page.locator('#controls input[type=checkbox]').all()) { await t.evaluate((e) => e.click()); await page.waitForTimeout(100); }
    for (const s of await page.locator('#controls input[type=range]').all()) { await s.evaluate((e) => { e.value = e.max; e.dispatchEvent(new Event('input')); }); }
    for (const tab of ['Go deeper', 'Math', 'Facts', 'Quiz']) await page.locator('#tabs .tab', { hasText: tab }).click({ timeout: 3000 }).catch(() => console.log('  missing tab', tab));
    await page.waitForTimeout(600);
    console.log(id, errors.length === before ? 'ok' : 'ERRORS:\n  ' + errors.slice(before).join('\n  '));
  }
  await page.evaluate(() => window.__lq.openLesson(0));
  await page.waitForTimeout(800);
  await page.click('.rail button[data-view=lessons]'); await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(out, 'all-lessons.png') });
  await page.click('.rail button[data-view=glossary]'); await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(out, 'all-glossary.png') });
  await browser.close(); server.close();
})();
