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
const font = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=Inter:wght@500;800&family=Geist+Mono:wght@400&display=swap">';
const marker = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 40' preserveAspectRatio='none'%3E%3Cpath d='M2 7C30 3 80 6 120 4S185 2 198 5C199 14 196 27 198 35C160 38 110 35 70 37S15 36 3 38C4 28 0 17 2 7Z' fill='%238ee04a'/%3E%3C/svg%3E\")";

const og = `<!doctype html><html><head>${font}<style>
* { box-sizing:border-box; }
body { margin:0; width:1200px; height:630px; background:#f7f7f5; color:#161616; font-family:Inter,sans-serif; padding:64px 80px; display:flex; flex-direction:column; position:relative;
  background-image:radial-gradient(circle at 1px 1px, #d6d6d0 1.2px, transparent 1.8px); background-size:26px 26px; }
.lab { font-size:25px; color:#8b8b87; padding-bottom:13px; border-bottom:3px dotted #cbcbc5; align-self:flex-start; background:#f7f7f5; }
h1 { font-size:78px; line-height:1.06; letter-spacing:-.045em; font-weight:800; margin:44px 0 0; white-space:nowrap; }
mark { background:${marker} center / 100% 100% no-repeat; color:#111; padding:.02em .18em .05em; margin-left:-.18em; -webkit-box-decoration-break:clone; }
.note { position:absolute; left:590px; top:392px; font-family:Caveat,cursive; font-weight:600; font-size:52px; line-height:1; transform:rotate(-4deg); }
.note svg { position:absolute; left:-112px; top:-34px; width:100px; transform:scaleY(-1); fill:none; stroke:#161616; stroke-width:1.9; stroke-linecap:round; stroke-linejoin:round; overflow:visible; }
.foot { margin-top:auto; display:flex; justify-content:space-between; align-items:center; font-size:28px; }
.brand { display:flex; align-items:center; gap:16px; } .hw { font:700 46px/1 Caveat,cursive; transform:rotate(-2deg); } .hw b { color:#5aa82a; }
.brand svg { width:52px; height:52px; }
.n { font-family:"Geist Mono",monospace; font-size:22px; color:#8b8b87; background:#f7f7f5; padding-left:10px; }
</style></head><body>
<div class="lab">the database of what works in mobile apps</div>
<h1>What works in consumer apps.<br><mark>Tested by the builders.</mark></h1>
<div class="note" style="display:none">every result links to its post<svg viewBox="0 0 64 46"><path d="M59 3 C 58 19, 45 32, 9 35"/><path d="M9 35 l 12 -9"/><path d="M9 35 l 13 6"/></svg></div>
<div class="foot"><span class="brand">${svg}<span class="hw">consumerlabs<b>.</b>app</span></span><span class="n">every result links to its post</span></div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(og, { waitUntil: 'networkidle' });
await page.screenshot({ path: new URL('../static/og.png', import.meta.url).pathname });
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(`<html><body style="margin:0;background:#8ee04a">${svg.replace('<svg ', '<svg width="180" height="180" ').replace('rx="14"', 'rx="0"')}</body></html>`);
await page.screenshot({ path: new URL('../static/apple-touch-icon.png', import.meta.url).pathname });
await browser.close();
console.log(`✓ og.png and apple-touch-icon.png (${db.experiments.length} experiments in data)`);
