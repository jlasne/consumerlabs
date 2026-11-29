// consumerlabs.app knowledge: data/knowledge.json (the octopus copy) plus
// data/knowledge-added.json (added here), positions built from
// YouTube talks, posts and reports by app builders, each with dated evidence
// and a link to the source. The MCP answers from this file only.
import { readFileSync, existsSync } from 'node:fs';

const FILE = new URL('../data/knowledge.json', import.meta.url);
// Knowledge added in this repo, on top of the octopus copy. It survives every pull.
const ADDED = new URL('../data/knowledge-added.json', import.meta.url);
let cache;
export function loadKnowledge() {
  if (cache) return cache;
  const base = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : { sources: [], concepts: [] };
  const add = existsSync(ADDED) ? JSON.parse(readFileSync(ADDED, 'utf8')) : { sources: [], concepts: [] };
  const offset = base.sources.length;
  const sources = [...base.sources, ...(add.sources || [])];
  const shift = (e) => ({ ...e, ...(e.source !== undefined ? { source: e.source + offset } : {}), ...(e.sources ? { sources: e.sources.map((i) => i + offset) } : {}) });
  // Added data points are objects with a source index: turn them into the same text lines as the base.
  const dataLine = (d) => {
    if (typeof d === 'string') return d;
    const src = d.source !== undefined ? sources[d.source + offset] : null;
    return `${d.label}: ${d.value}${src ? ` (${src.author}, ${d.date || src.date}${src.url ? `, ${src.url}` : ''})` : ''}`;
  };
  const concepts = base.concepts.map((c) => ({ ...c, evidence: [...c.evidence], data: [...c.data], conflicts: [...c.conflicts] }));
  const bySlug = new Map(concepts.map((c) => [c.slug, c]));
  for (const a of add.concepts || []) {
    const ev = (a.evidence || []).map(shift);
    const have = bySlug.get(a.slug);
    if (have) {
      // Cumulate: newest evidence first, data and conflicts appended.
      have.evidence = [...ev, ...have.evidence];
      have.data.push(...(a.data || []).map(dataLine));
      have.conflicts.push(...(a.conflicts || []));
      if (a.position) have.position = a.position;
    } else {
      const c = { slug: a.slug, title: a.title || a.slug, position: a.position || '', evidence: ev, data: (a.data || []).map(dataLine), conflicts: a.conflicts || [] };
      concepts.push(c);
      bySlug.set(c.slug, c);
    }
  }
  const pulled = [base.pulled, add.updated].filter(Boolean).sort().pop() || '';
  cache = { ...base, pulled, sources, concepts };
  return cache;
}

const STOP = new Set('a an and are as at be by can do does for from get how i in into is it its me my of on or should so that the their them this to vs was what when where which who why will with work works you your app apps mobile'.split(' '));
const stem = (w) => w.replace(/(ies)$/, 'y').replace(/(ing|ed|es|s)$/, '');
const tokens = (s) => (String(s || '').toLowerCase().match(/[a-z0-9$%]+/g) || []).filter((w) => w.length > 1 && !STOP.has(w)).map(stem);

function score(c, words) {
  const title = tokens(c.title).join(' ');
  const pos = tokens(c.position).join(' ');
  const data = tokens(c.data.join(' ')).join(' ');
  const ev = tokens(c.evidence.map((e) => e.text).join(' ')).join(' ');
  let s = 0;
  for (const w of words) {
    const re = new RegExp(`\\b${w.replace(/[$%]/g, '\\$&')}`, 'g');
    s += 6 * (title.match(re) || []).length + 3 * (pos.match(re) || []).length
      + Math.min(4, (data.match(re) || []).length) + Math.min(4, (ev.match(re) || []).length);
  }
  return s;
}

function sourceLabel(k, e) {
  if (e.sources) {
    const list = e.sources.map((i) => k.sources[i]);
    return `one of ${list.length} ${list[0].kind === 'post' ? 'posts' : 'videos'} by ${list[0].author} from ${e.date}: ${list.map((s) => `${s.title ? `"${s.title}" ` : ''}${s.url}`).join(' | ')}`;
  }
  const s = e.source !== undefined ? k.sources[e.source] : null;
  if (!s) return `${e.author}, ${e.date || 'undated'}`;
  return `${s.author}${s.title ? `, "${s.title}"` : ''}, ${s.kind || 'source'}, ${e.date}: ${s.url}`;
}

function conceptText(k, c) {
  return [
    `## ${c.title}`,
    `Position: ${c.position}`,
    'Evidence:',
    ...c.evidence.slice(0, 6).map((e) => `- ${e.text}\n  Source: ${sourceLabel(k, e)}`),
    c.data.length ? `Data points: ${c.data.slice(0, 12).join('; ')}` : null,
    c.conflicts.length ? `Open conflicts: ${c.conflicts.join('; ')}` : null
  ].filter(Boolean).join('\n');
}

export function askResearch({ question = '', terms = [] } = {}, { limit = 5, maxChars = 14000 } = {}) {
  const k = loadKnowledge();
  if (!k.concepts.length) return { error: true, text: 'The knowledge base is not loaded. Use search_experiments instead.' };
  const words = [...new Set([...tokens(terms.join(' ')), ...tokens(question)])];
  if (!words.length) return { error: true, text: 'Ask a question with at least one subject word, like "paywall" or "UGC creators".' };
  const hits = k.concepts.map((c) => ({ c, s: score(c, words) })).filter((h) => h.s > 0).sort((a, b) => b.s - a.s).slice(0, limit);
  if (!hits.length) return { text: `The consumerlabs.app knowledge base holds nothing on "${question}". Try other words, or search_experiments.` };
  let out = `From the consumerlabs.app knowledge base: ${k.concepts.length} ideas from ${k.sources.length} YouTube talks, posts and reports by app builders, updated ${k.pulled}.\nCite the person and the source link for any evidence or number you use.\n\n`;
  for (const { c } of hits) {
    const t = conceptText(k, c);
    if (out.length + t.length > maxChars) break;
    out += `${t}\n\n`;
  }
  return { text: out.trim() };
}

export function listResearchSources() {
  const k = loadKnowledge();
  const rows = k.sources.filter((s) => s.url).map((s, i) => `${i + 1}. ${s.author}${s.title ? `: "${s.title}"` : ''} (${s.kind}, ${s.date}) ${s.url}`);
  return { text: `The consumerlabs.app knowledge base reads ${rows.length} sources:\n\n${rows.join('\n')}` };
}
