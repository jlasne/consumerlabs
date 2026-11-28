// Copies the consumerlabs folder (Jeremy's Knowledge app, octopus workspace) into
// data/knowledge.json, so the MCP can answer from them with source links.
//   node scripts/pull-knowledge.js              pull everything (the folder allows 120 reads per 10 minutes)
//   node scripts/pull-knowledge.js --from DIR    reuse a saved pull: DIR/brain.txt, DIR/sources.txt, DIR/concepts/<slug>.txt
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const BRAIN = process.env.KNOWLEDGE_BRAIN || 'consumerlabs';
const ENDPOINT = process.env.KNOWLEDGE_MCP_URL || `https://uncommon-wolf-174.eu-west-1.convex.site/mcp/v1?b=${BRAIN}`;
const OUT = new URL('../data/knowledge.json', import.meta.url);

async function call(name, args) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } })
      });
      const raw = await res.text();
      const json = JSON.parse(raw.slice(raw.indexOf('{')));
      const text = json.error ? String(json.error.message || '') : (json.result?.content || []).map((c) => c.text || '').join('\n');
      // The rate limit can come back as an error or as text: wait and retry either way.
      const wait = text.match(/Rate limit reached.*?(\d+) seconds/);
      if (wait) {
        console.log(`  rate limit: waiting ${wait[1]}s`);
        await new Promise((r) => setTimeout(r, (Number(wait[1]) + 2) * 1000));
        attempt = 0;
        continue;
      }
      if (json.error) throw new Error(json.error.message);
      return text;
    } catch (e) {
      if (attempt >= 4) throw e;
      await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }
}

// Public links the folder does not store yet.
const LINKS = {
  'State of Subscription Apps 2026': 'https://www.revenuecat.com/state-of-subscription-apps/',
  'Kyan Santiago-Callin (@kyanbuilds): experiments in consumer apps': 'https://www.consumerlabs.app/kyanbuilds',
  'consumerlabs.app: every experiment and the email list playbook (Part 1 of 16)': 'https://www.consumerlabs.app/'
};

const norm = (s) => String(s || '').toLowerCase().replace(/^@/, '').replace(/[^a-z0-9]+/g, '');
const words = (s) => new Set(String(s || '').toLowerCase().match(/[a-z0-9$%]{3,}/g) || []);

function parseSources(text) {
  const out = [];
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^- (.+?) \| (.+?) \| (.*)$/);
    if (!m) continue;
    const link = (lines[i + 1] || '').trim();
    const title = /^https?:\/\//.test(m[3]) ? '' : m[3].trim();
    const url = /^https?:\/\//.test(link) ? link : LINKS[title] || '';
    const kind = LINKS[title] ? 'report' : /x\.com|twitter\.com/.test(url) ? 'post' : url ? 'video' : '';
    const author = m[2].trim() === 'unknown' ? 'Unnamed speaker' : m[2].trim();
    out.push({ date: m[1].trim(), author, title, url, kind });
  }
  return out;
}

function parseConcept(text) {
  const lines = text.split('\n');
  const c = { slug: '', title: '', position: '', evidence: [], data: [], conflicts: [] };
  let part = '';
  for (const line of lines) {
    if (line.startsWith('# ')) c.title = line.slice(2).trim();
    else if (/^brain: /.test(line)) c.slug = (line.match(new RegExp(`\\(${BRAIN}\\/([^)]+)\\)`)) || [])[1] || '';
    else if (line === 'POSITION') part = 'position';
    else if (line.startsWith('EVIDENCE')) part = 'evidence';
    else if (line === 'DATA') part = 'data';
    else if (line.startsWith('OPEN CONFLICTS')) part = 'conflicts';
    else if (line.startsWith('last updated')) part = '';
    else if (part === 'position' && line.trim()) c.position += (c.position ? ' ' : '') + line.trim();
    else if (part && line.startsWith('- ')) {
      const t = line.slice(2).trim();
      if (part === 'evidence') {
        const m = t.match(/^(\d{4}(?:-\d{2}-\d{2})?(?: or empty)?) (.+?): (.+)$/);
        c.evidence.push(m ? { date: m[1], author: m[2], text: m[3] } : { date: '', author: '', text: t });
      } else if (part === 'data') c.data.push(t);
      else if (t !== 'none') c.conflicts.push(t);
    }
  }
  return c;
}

// An evidence line names its author and date. That pins one source, or a few
// when one author fed several sources the same day: then the best title match wins.
// When the title cannot decide, every candidate is kept: "one of these".
function sourceFor(ev, conceptText, sources) {
  if (ev.author === 'unknown') ev.author = 'Unnamed speaker';
  const exact = sources.filter((s) => s.author === ev.author && s.date.slice(0, 10) === ev.date.slice(0, 10));
  if (exact.length === 1) return [sources.indexOf(exact[0])];
  const same = exact.length ? exact : sources.filter((s) => norm(s.author) === norm(ev.author) && s.date.slice(0, 10) === ev.date.slice(0, 10));
  const pool = same.length ? same : sources.filter((s) => norm(s.author) === norm(ev.author));
  if (pool.length <= 1) return pool[0] ? [sources.indexOf(pool[0])] : [];
  const w = words(`${ev.text} ${conceptText}`);
  let best = -1, bestScore = 0, tie = false;
  for (const s of pool) {
    const score = [...words(s.title)].filter((x) => w.has(x)).length;
    if (score > bestScore) { best = sources.indexOf(s); bestScore = score; tie = false; }
    else if (score === bestScore) tie = true;
  }
  return bestScore > 0 && !tie ? [best] : pool.map((s) => sources.indexOf(s));
}

const fromIdx = process.argv.indexOf('--from');
const FROM = fromIdx > 0 ? process.argv[fromIdx + 1] : '';
const saved = (f) => {
  const p = FROM && join(FROM, f);
  const t = p && existsSync(p) ? readFileSync(p, 'utf8') : '';
  return t.length > 200 ? t : '';
};
const outline = saved('brain.txt') || await call('read_brain', { brain: BRAIN });
const slugs = [...outline.matchAll(/^- .+ \(([a-z0-9-]+)\): /gm)].map((m) => m[1]);
const sources = parseSources(saved('sources.txt') || await call('list_sources', { brain: BRAIN }));
console.log(`${slugs.length} concepts, ${sources.length} sources`);

const concepts = new Array(slugs.length);
let next = 0;
await Promise.all(Array.from({ length: 8 }, async () => {
  while (next < slugs.length) {
    const i = next++;
    let text = saved(`concepts/${slugs[i]}.txt`);
    if (!text) {
      text = await call('read_concept', { brain: BRAIN, concept: slugs[i] });
      if (FROM) writeFileSync(join(FROM, 'concepts', `${slugs[i]}.txt`), text);
    }
    concepts[i] = parseConcept(text);
    if (!concepts[i].slug) concepts[i].slug = slugs[i];
  }
}));

let linked = 0, total = 0;
for (const c of concepts) {
  for (const ev of c.evidence) {
    total++;
    const found = sourceFor(ev, `${c.title} ${c.position}`, sources).filter((i) => sources[i].url);
    if (found.length === 1) { ev.source = found[0]; linked++; } else if (found.length > 1) { ev.sources = found; linked++; }
  }
}

writeFileSync(OUT, JSON.stringify({
  name: 'consumerlabs.app knowledge',
  scope: 'How mobile apps get installs and turn them into revenue',
  pulled: new Date().toISOString().slice(0, 10),
  sources,
  concepts
}) + '\n');
console.log(`✓ wrote data/knowledge.json: ${concepts.length} concepts, ${linked} of ${total} evidence lines linked to a source (some to one of a few videos from the same day)`);
