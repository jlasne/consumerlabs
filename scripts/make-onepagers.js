// Renders every one-pager to static/onepagers/<slug>.png (1200px wide, 2x) for X and the cards,
// and to static/onepagers/<slug>.pdf (1 page, same size) for the download button.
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
  // The same poster as 1 PDF page, exactly its size, in screen styles.
  await page.emulateMedia({ media: 'screen' });
  const h = Math.ceil(await page.locator('#poster').evaluate((el) => el.getBoundingClientRect().height));
  await page.pdf({ path: join(OUT, `${slug}.pdf`), width: '1200px', height: `${h + 2}px`, printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 }, pageRanges: '1' });
  await page.close();
  console.log(`✓ static/onepagers/${slug}.png and .pdf`);
}
// Skill covers: 1200 x 630, for the cards, the skill pages and social cards.
const covers = existsSync(join(PUB, 'cover')) ? readdirSync(join(PUB, 'cover')).map((f) => f.replace(/\.html$/, '')) : [];
const COVERS = join(ROOT, 'static', 'skills');
mkdirSync(COVERS, { recursive: true });
for (const slug of covers) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(`http://127.0.0.1:4499/cover/${slug}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.locator('#cover').screenshot({ path: join(COVERS, `${slug}.png`) });
  await page.close();
  console.log(`✓ static/skills/${slug}.png`);
}
await browser.close();
server.close();
