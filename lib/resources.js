// Resources: guides, templates and numbers (data/resources/<category>/*.md)
// and one-pagers (data/onepagers/*.json). Used by the build and the MCP.
// Guides are markdown with a small frontmatter: title, category, kind, group, order, one.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { SITE } from './data.js';
import { TOPICS, TOPIC_BY_SLUG } from './topics.js';

const DIR = new URL('../data/resources/', import.meta.url);
const OP_DIR = new URL('../data/onepagers/', import.meta.url);

export const KIND_LABEL = { 'one-pager': 'One-pager', guide: 'Guide', template: 'Template', data: 'Numbers', rules: 'Rules' };

function frontmatter(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { meta: {}, body: raw };
  const meta = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (/^".*"$/.test(v)) v = v.slice(1, -1).replace(/\\"/g, '"');
    meta[kv[1]] = /^\d+$/.test(v) ? Number(v) : v;
  }
  return { meta, body: raw.slice(m[0].length) };
}

// Fill the parts of a one-pager that come from the live data (the stack).
function resolveOnePager(op, db) {
  if (!db) return op;
  const total = db.builders.length;
  const top = db.mentioned.filter((m) => m.builders.length > 1);
  op.stats = (op.stats || []).map((s) => {
    if (!s.auto) return s;
    const m = top[Number(s.auto.split('-')[1]) - 1] || db.mentioned[0];
    if (!m) return null;
    const q = m.quotes.find((x) => x.url) || {};
    return { big: `${m.builders.length} of ${total}`, label: `Builders who name ${m.name}`, sub: `For ${m.category}`, who: 'consumerlabs builders', url: q.url || `${SITE.url}/tools` };
  }).filter(Boolean);
  for (const sec of op.sections) {
    if (sec.kind !== 'tools') continue;
    const sel = new Map(db.selection.map((t) => [t.name.toLowerCase(), t]));
    sec.rows = sec.jobs.map((j) => {
      const named = db.mentioned.filter((m) => j.cats.includes(m.category));
      const picks = db.selection.filter((t) => j.cats.includes(t.category) && !named.some((m) => m.name.toLowerCase() === t.name.toLowerCase()));
      const tools = [
        ...named.map((m) => ({ name: m.name, n: m.builders.length, who: m.builders.map((h) => (db.byHandle[h.toLowerCase()] || {}).name || h), url: m.url || (sel.get(m.name.toLowerCase()) || {}).url || '' })),
        ...picks.map((t) => ({ name: t.name, n: 0, who: [`${SITE.owner}'s pick`], url: t.affiliateUrl || t.url }))
      ];
      return { job: j.job, tools };
    }).filter((r) => r.tools.length);
  }
  return op;
}

let cache;
export function loadResources(db) {
  if (cache && cache.db === db) return cache.value;
  const items = [];
  if (existsSync(DIR)) {
    for (const cat of readdirSync(DIR)) {
      const d = new URL(`${cat}/`, DIR);
      if (!statSync(d).isDirectory()) continue;
      for (const f of readdirSync(d).filter((f) => f.endsWith('.md'))) {
        const { meta, body } = frontmatter(readFileSync(new URL(f, d), 'utf8'));
        items.push({
          slug: f.replace(/\.md$/, ''),
          title: meta.title || f,
          category: meta.category || cat,
          kind: meta.kind || 'guide',
          group: meta.group || '',
          order: meta.order || 99,
          one: meta.one || '',
          description: meta.description || meta.one || '',
          body: body.trim()
        });
      }
    }
  }
  if (existsSync(OP_DIR)) {
    for (const f of readdirSync(OP_DIR).filter((f) => f.endsWith('.json'))) {
      const op = resolveOnePager(JSON.parse(readFileSync(new URL(f, OP_DIR), 'utf8')), db);
      items.push({ ...op, titleHtml: op.title, kind: 'one-pager', group: 'One-pagers', title: op.title.replace(/<[^>]+>/g, ''), description: op.one, body: onePagerText(op) });
    }
  }
  const rank = { 'one-pager': 0, guide: 1, rules: 2, data: 3, template: 4 };
  items.sort((a, b) => (rank[a.kind] ?? 9) - (rank[b.kind] ?? 9) || String(a.group).localeCompare(String(b.group)) || a.order - b.order || a.title.localeCompare(b.title));
  const byCategory = TOPICS.map((t) => ({ ...t, items: items.filter((r) => r.category === t.slug) }));
  const value = { items, bySlug: Object.fromEntries(items.map((r) => [r.slug, r])), byCategory, onePagers: items.filter((r) => r.kind === 'one-pager') };
  cache = { db, value };
  return value;
}

export const resourcePath = (r) => `/resources/${r.slug}`;

// A one-pager as plain text, for the MCP and for search engines.
export function onePagerText(op) {
  const src = (x) => (x.url ? ` (${x.who ? `${x.who}: ` : ''}${x.url})` : x.who ? ` (${x.who})` : '');
  const out = [`# ${op.title.replace(/<[^>]+>/g, '')}`, `${op.kicker}, from ${op.from}.`, '', op.lede, ''];
  for (const s of op.stats || []) out.push(`- ${s.big}: ${s.label}. ${s.sub}${src(s)}`);
  for (const sec of op.sections) {
    out.push('', `## ${sec.title}`);
    if (sec.intro) out.push(sec.intro);
    if (sec.kind === 'table') {
      out.push(`| ${sec.cols.join(' | ')} |`, `|${sec.cols.map(() => '---').join('|')}|`);
      for (const r of sec.rows) out.push(`| ${r.cells.join(' | ')} |${r.url ? ` ${r.url}` : ''}`);
    } else if (sec.kind === 'tools') {
      for (const r of sec.rows || []) out.push(`- ${r.job}: ${r.tools.map((t) => `${t.name}${t.n ? ` (${t.n} builder${t.n > 1 ? 's' : ''}: ${t.who.join(', ')})` : ` (${t.who.join(', ')})`}`).join('; ')}`);
    } else {
      for (const it of sec.items || []) out.push(`- ${it.h || it.b}${it.h ? ':' : ''} ${it.p || ''}${src(it)}`);
    }
  }
  out.push('', op.sign);
  if (op.cite) out.push(op.cite);
  return out.join('\n');
}

// ---------- MCP answers ----------
export function listResources(db, category) {
  const { items } = loadResources(db);
  const list = category ? items.filter((r) => r.category === category) : items;
  if (!list.length) return { text: `No resource in "${category}" yet. Categories: ${TOPICS.map((t) => t.slug).join(', ')}.` };
  const lines = [`${list.length} resources${category ? ` in ${TOPIC_BY_SLUG[category].name}` : ''}. Read one with get_resource and its slug.`, ''];
  for (const t of TOPICS) {
    const xs = list.filter((r) => r.category === t.slug);
    if (!xs.length) continue;
    lines.push(`## ${t.name}`);
    for (const r of xs) lines.push(`- ${r.slug} [${KIND_LABEL[r.kind] || r.kind}] ${r.title}: ${r.one} ${SITE.url}${resourcePath(r)}`);
    lines.push('');
  }
  return { text: lines.join('\n') };
}

export function getResource(db, slug) {
  const { bySlug, items } = loadResources(db);
  const s = String(slug || '').trim().toLowerCase().replace(/^\/?resources\//, '');
  const r = bySlug[s] || items.find((x) => x.title.toLowerCase() === s) || items.find((x) => x.slug.includes(s));
  if (!r) return { error: true, text: `No resource "${slug}". Call list_resources to see the slugs.` };
  return { text: `${r.body}\n\nPage: ${SITE.url}${resourcePath(r)}\nCite the sources named inside when you use a number.` };
}
