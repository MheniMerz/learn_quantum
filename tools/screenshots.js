// Regenerates the README screenshots in docs/screenshots/. Usage: node tools/screenshots.js
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'docs', 'screenshots');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const LESSONS = ['machine', 'bell', 'gravity', 'bb84', 'factoring', 'waves'];
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
    const f = path.join(root, p);
    if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end('nf'); }
    res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  }).listen(0);
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await page.goto(`http://localhost:${server.address().port}/`);
  await page.waitForFunction(() => window.__lq, null, { timeout: 900000 });
  const shot = (name) => page.screenshot({ path: path.join(out, name + '.jpg'), type: 'jpeg', quality: 82 });
  for (const id of LESSONS) {
    await page.evaluate((k) => { const s = window.__lq.state; window.__lq.openLesson(s.lessons.findIndex((L) => L.id === k)); }, id);
    await page.waitForTimeout(2500);
    await shot(id); console.log('saved', id);
  }
  await page.click('.rail button[data-view=lessons]'); await page.waitForTimeout(800);
  await shot('lessons'); console.log('saved lessons');
  await browser.close(); server.close();
})();
