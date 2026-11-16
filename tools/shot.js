// Test helper: serves the site, opens a lesson in headless Chromium, reports console errors, saves screenshots.
// Usage: node tools/shot.js <lessonId> [--run] [--mobile] [--wait=seconds] [--out=dir]
//   --run     press the Run button and take a second screenshot after --wait seconds (default 6)
//   --thumbs  keep thumbnail rendering on (slower)
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const id = args.find((a) => !a.startsWith('--')) || '';
const flag = (n) => args.includes('--' + n);
const opt = (n, d) => (args.find((a) => a.startsWith(`--${n}=`)) || '').split('=')[1] || d;
const out = path.resolve(opt('out', path.join(root, 'tools', 'shots')));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' };

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
    const f = path.join(root, p);
    if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  }).listen(0);
  const port = server.address().port;
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: flag('mobile') ? { width: 400, height: 860 } : { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE ' + m.text()); });
  await page.goto(`http://localhost:${port}/${flag('thumbs') ? '' : '?nothumbs=1'}#${id}`);
  await page.waitForFunction(() => window.__lq, null, { timeout: 120000 }).catch(() => errors.push('TIMEOUT waiting for app to boot'));
  await page.waitForTimeout(1500);
  const tag = (id || 'home') + (flag('mobile') ? '-mobile' : '');
  await page.screenshot({ path: path.join(out, `${tag}.png`) });
  console.log('saved', path.join(out, `${tag}.png`));
  if (flag('run')) {
    await page.click('#btn-run');
    await page.waitForTimeout(1000 * +opt('wait', 6));
    await page.screenshot({ path: path.join(out, `${tag}-run.png`) });
    console.log('saved', path.join(out, `${tag}-run.png`));
    console.log('LOG:\n' + (await page.evaluate(() => document.querySelector('#monitor').innerText)));
  }
  console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no console errors');
  await browser.close(); server.close();
})();
