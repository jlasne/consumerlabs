// Builds the static site into public/ from data/.
//   node scripts/build.js           build, print warnings
//   node scripts/build.js --strict  also fail on warnings (use before publishing)
import { mkdirSync, rmSync, writeFileSync, readFileSync, readdirSync, copyFileSync, statSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadDb, SITE } from '../lib/data.js';
import { homePage, experimentPage, buildersPage, builderPage, agentsPage, notFoundPage, mapPage, toolsPage, xpPath } from '../lib/render.js';
import { mapData } from '../lib/map.js';
import { loadKnowledge } from '../lib/knowledge.js';
import { loadResources, resourcePath } from '../lib/resources.js';
import { posterOnly } from '../lib/render-resources.js';
import { loadSkills, skillPath } from '../lib/skills.js';
import { skillsPage, skillPage, skillCard, coverOnly, howToPage } from '../lib/render-skills.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public');
const STATIC = join(ROOT, 'static');
const strict = process.argv.includes('--strict');

const db = loadDb();
// Builder photos stored in static/avatars/<handle>.jpg load from the site, not a third party.
for (const b of db.builders) if (existsSync(join(STATIC, 'avatars', `${b.handle}.jpg`))) b.avatar = `/avatars/${b.handle}.jpg`;

// Group the "not confirmed" notes into one line so real problems stand out.
const unconfirmed = db.warnings.filter((w) => w.endsWith('not confirmed by Jeremy yet'));
const warnings = db.warnings.filter((w) => !w.endsWith('not confirmed by Jeremy yet'));
if (unconfirmed.length) warnings.push(`tools.json: ${unconfirmed.length} tools in Jeremy's selection are not confirmed yet (set "confirmed": true)`);

if (db.errors.length) {
  console.error(`\n✗ ${db.errors.length} data error(s):\n  ${db.errors.join('\n  ')}\n`);
  process.exit(1);
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

// Copy static assets, folders included (static/onepagers/*.png).
(function copyDir(from, to) {
  mkdirSync(to, { recursive: true });
  for (const f of readdirSync(from)) {
    const p = join(from, f);
    if (statSync(p).isDirectory()) copyDir(p, join(to, f));
    else copyFileSync(p, join(to, f));
  }
})(STATIC, OUT);
const hash = (f) => createHash('sha1').update(readFileSync(join(STATIC, f))).digest('hex').slice(0, 8);
const assets = { css: hash('styles.css'), js: hash('app.js') };

const pages = [];
const write = (path, html, { sitemap = true, lastmod = db.updated } = {}) => {
  // cleanUrls: /bench -> bench.html, / -> index.html
  const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`;
  const full = join(OUT, file);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, html);
  checkSeo(path, html);
  if (sitemap) pages.push({ path, lastmod });
};

// Home, experiments (one page each), builders, AI agents. /mcp is the MCP endpoint (api/mcp.js).
const knowledge = loadKnowledge();
const res = loadResources(db);
const skills = loadSkills(db);
write('/', homePage(db, assets, { knowledge, res, skills, skillCard }));
// The skill library: a page per skill, the SKILL.md to download, and a bare cover for the image script.
write('/skills', skillsPage(db, skills, assets));
write('/how-to-use-a-skill', howToPage(db, skills, assets));
mkdirSync(join(OUT, 'skills'), { recursive: true });
mkdirSync(join(OUT, 'cover'), { recursive: true });
for (const s of skills) {
  write(skillPath(s), skillPage(db, skills, s, assets));
  writeFileSync(join(OUT, 'cover', `${s.slug}.html`), coverOnly(s, assets));
}
// One-pager posters stay as images for the skills that hold one.
mkdirSync(join(OUT, 'poster'), { recursive: true });
for (const r of res.onePagers) writeFileSync(join(OUT, 'poster', `${r.slug}.html`), posterOnly(r, assets));
for (const x of db.experiments) write(xpPath(x), experimentPage(db, x, assets), { lastmod: x.date });
write('/builders', buildersPage(db, assets));
for (const b of db.builders) {
  write(`/${b.handle}`, builderPage(db, b, assets), { lastmod: b.asof });
  // X handles ignore case, so /georgelampro20 forwards to /GeorgeLampro20.
  const lower = b.handle.toLowerCase();
  if (lower !== b.handle) {
    const to = `/${b.handle}`;
    writeFileSync(join(OUT, `${lower}.html`), `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="${SITE.url}${to}"><meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)}+location.search+location.hash)</script><a href="${to}">${b.name}</a>\n`);
  }
}
write('/tools', toolsPage(db, assets));
// /mcp is served by api/mcp.js: the setup page for browsers, the MCP server for AI clients.
pages.push({ path: '/mcp', lastmod: db.updated });
write('/404', notFoundPage(db, assets), { sitemap: false });
// Hidden: no link, no sitemap, noindex.
write('/map', mapPage(db, mapData(db, loadKnowledge()), assets), { sitemap: false });

writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE.url}${p.path === '/' ? '/' : p.path}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

function checkSeo(path, html) {
  const title = (html.match(/<title>(.*?)<\/title>/) || [])[1] || '';
  const desc = (html.match(/<meta name="description" content="(.*?)">/) || [])[1] || '';
  const t = decode(title).length;
  const d = decode(desc).length;
  if (t > 60) warnings.push(`seo ${path}: title is ${t} characters (max 60)`);
  if (d < 70 || d > 160) warnings.push(`seo ${path}: description is ${d} characters (70 to 160)`);
  if (/—/.test(html)) warnings.push(`copy ${path}: contains an em dash`);
}
function decode(s) {
  return s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
}

console.log(`✓ built ${pages.length + 1} pages: ${db.builders.length} builder(s), ${db.experiments.length} experiments, ${db.toolCount} tools`);
if (warnings.length) {
  console.log(`\n! ${warnings.length} warning(s):\n  ${warnings.join('\n  ')}\n`);
  if (strict) process.exit(1);
}
