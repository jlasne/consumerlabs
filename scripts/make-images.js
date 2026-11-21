// Renders static/og.png (1200x630) and static/apple-touch-icon.png (180x180)
// with the pre-installed Playwright. Run locally when the brand changes:
//   node scripts/make-images.js
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { loadDb } from '../lib/data.js';

// CommonJS require so a global Playwright install (NODE_PATH) works too.
const { chromium } = createRequire(import.meta.url)('playwright');
const db = loadDb();
const svg = readFileSync(new URL('../static/favicon.svg', import.meta.url), 'utf8');
const font = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500;800&family=Geist+Mono:wght@400&display=swap">';

const og = `<!doctype html><html><head>${font}<style>
* { box-sizing:border-box; } body { margin:0; width:1200px; height:630px; background:#f7f7f5; color:#161616; font-family:Inter,sans-serif; padding:72px 80px; display:flex; flex-direction:column; }
.lab { font-size:26px; color:#8b8b87; padding-bottom:14px; border-bottom:3px dotted #cbcbc5; align-self:flex-start; }
h1 { font-size:84px; line-height:1.02; letter-spacing:-.045em; font-weight:800; margin:44px 0 0; }
mark { background:#ffe14d; color:inherit; padding:0 .14em; border-radius:.12em; -webkit-box-decoration-break:clone; }
.foot { margin-top:auto; display:flex; justify-content:space-between; align-items:center; font-size:28px; }
.brand { font-weight:800; letter-spacing:-.02em; display:flex; align-items:center; gap:16px; } .brand i { font-style:normal; color:#8b8b87; font-weight:500; }
.brand svg { width:52px; height:52px; }
.n { font-family:"Geist Mono",monospace; font-size:22px; color:#8b8b87; }
</style></head><body>
<div class="lab">the database of what works in mobile apps</div>
<h1>What works in mobile apps. <mark>Tested by the builders.</mark></h1>
<div class="foot"><span class="brand">${svg}<span>consumer<i>.</i>labs</span></span><span class="n">experiments with sources · consumerlabs.app</span></div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(og, { waitUntil: 'networkidle' });
await page.screenshot({ path: new URL('../static/og.png', import.meta.url).pathname });
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(`<html><body style="margin:0;background:#161616">${svg.replace('<svg ', '<svg width="180" height="180" ')}</body></html>`);
await page.screenshot({ path: new URL('../static/apple-touch-icon.png', import.meta.url).pathname });
await browser.close();
console.log(`✓ og.png and apple-touch-icon.png (${db.experiments.length} experiments in data)`);
