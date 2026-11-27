// Renders every one-pager to static/onepagers/<slug>.png (1200px wide, 2x) for X and the cards.
// Run after a build, on a machine with Playwright:
//   node scripts/build.js && node scripts/make-onepagers.js && node scripts/build.js
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, extname } from 'node:path';
import { createRequire } from 'node:module';

const ROOT = new URL('..', import.meta.url).pathname;
const PUB = join(ROOT, 'public');
const OUT = join(ROOT, 'static', 'onepagers');
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  let f = join(PUB, p);
  if (!extname(f)) f += '.html';
  if (!existsSync(f)) { res.statusCode = 404; return res.end(); }
  res.setHeader('Content-Type', types[extname(f)] || 'application/octet-stream');
  res.end(readFileSync(f));
}).listen(4499);

const slugs = existsSync(join(PUB, 'poster')) ? readdirSync(join(PUB, 'poster')).map((f) => f.replace(/\.html$/, '')) : [];
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
for (const slug of slugs) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 2 });
  await page.goto(`http://127.0.0.1:4499/poster/${slug}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.locator('#poster').screenshot({ path: join(OUT, `${slug}.png`) });
  await page.close();
  console.log(`✓ static/onepagers/${slug}.png`);
}
await browser.close();
server.close();
