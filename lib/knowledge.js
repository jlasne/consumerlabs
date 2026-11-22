// Jeremy Lasne's MobileApps research notes (jeremylasne.com/knowledge),
// copied into data/knowledge.json by scripts/pull-knowledge.js: positions
// built from YouTube talks and posts by app builders, each with dated
// evidence and a link to the source. The MCP answers from this copy.
import { readFileSync, existsSync } from 'node:fs';

const FILE = new URL('../data/knowledge.json', import.meta.url);
let cache;
export function loadKnowledge() {
  if (cache) return cache;
  cache = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : { sources: [], concepts: [] };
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
  if (!s) return `${e.author}, ${e.date || 'undated'} (no public link)`;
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
  if (!k.concepts.length) return { error: true, text: 'The research notes are not loaded. Use search_experiments instead.' };
  const words = [...new Set([...tokens(terms.join(' ')), ...tokens(question)])];
  if (!words.length) return { error: true, text: 'Ask a question with at least one subject word, like "paywall" or "UGC creators".' };
  const hits = k.concepts.map((c) => ({ c, s: score(c, words) })).filter((h) => h.s > 0).sort((a, b) => b.s - a.s).slice(0, limit);
  if (!hits.length) return { text: `The research notes hold nothing on "${question}". Try other words, or search_experiments.` };
  let out = `From ${k.owner}'s ${k.name} (${k.url}): ${k.concepts.length} ideas from ${k.sources.length} YouTube talks and posts by app builders, pulled ${k.pulled}.\nCite the person and the source link for any evidence or number you use. Lines marked "no public link" can be used as context but not quoted as proof.\n\n`;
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
  return { text: `${k.name} by ${k.owner}: ${rows.length} sources with a public link.\n\n${rows.join('\n')}` };
}
