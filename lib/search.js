// Plain-text answers for the MCP tools. Every item cites the builder and
// the source post.
import { SITE, fmtDate } from './data.js';
import { TOPICS, TOPIC_BY_SLUG, topicSlug } from './topics.js';

const STOP = new Set(('what works work worked working for the a an how to in of and or do does did is are was were best on with my i me ' +
  'show tell about that this which who whom tested test tests testing experiment experiments app apps mobile builder builders ' +
  'get got more any some tip tips should can could we you it its from at by be have has their them they there these those ' +
  'make made way ways idea good better improve increase use used using please give list find cite source sources post posts').split(' '));

const stem = (w) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w);
export const tokens = (q) => String(q || '').toLowerCase().replace(/[^a-z0-9$%@.\s-]/g, ' ').split(/\s+/)
  .map((w) => w.replace(/^[@.-]+|[.-]+$/g, '')).filter((w) => w && !STOP.has(w)).map(stem);

const builderUrl = (h) => `${SITE.url}/${h}`;

function experimentText(x, i) {
  const t = TOPIC_BY_SLUG[x.topic];
  return [
    `${i + 1}. ${x.change}`,
    `   Result: ${x.result || 'not shared'}`,
    x.research
      ? `   Topic: ${t ? t.name : x.topic} | ${x.app ? `App: ${x.app} | ` : ''}Source: ${x.research.author}${x.research.title ? `, "${x.research.title}"` : ''} (${x.research.kind})${x.date ? ` | ${fmtDate(x.date)}` : ''}`
      : `   Topic: ${t ? t.name : x.topic} | Builder: ${x.builder} (@${x.handle}) | ${fmtDate(x.date)}`,
    x.quote ? `   Their words: "${x.quote}"` : null,
    x.advice ? `   Lesson: ${x.advice}` : null,
    x.why ? `   Why it worked: ${x.why}` : null,
    x.do ? `   ${x.do} ${x.dont}` : null,
    x.steps && x.steps.length ? `   Apply it: ${x.steps.map((s, i) => `${i + 1}) ${s}`).join(' ')}` : null,
    x.tryIf ? `   ${x.tryIf}` : null,
    `   Source: ${x.url}`,
    `   Page: ${SITE.url}/experiments/${x.slug}`,
    x.handle ? `   Builder page: ${builderUrl(x.handle)}` : null
  ].filter(Boolean).join('\n');
}

export function searchExperiments(db, { query = '', topic, with_number } = {}) {
  const slug = topic ? topicSlug(topic) : null;
  if (topic && !slug) {
    return { error: true, text: `Unknown topic "${topic}". Use one of: ${TOPICS.map((t) => t.slug).join(', ')}.` };
  }
  let pool = db.experiments;
  if (slug) pool = pool.filter((x) => x.topic === slug);
  if (with_number) pool = pool.filter((x) => x.withNumber);

  const words = tokens(query);
  // A word that names a topic boosts every experiment in that topic.
  const topicHits = new Set();
  for (const t of TOPICS) {
    const names = [t.slug, t.name.toLowerCase(), ...t.aliases].map((a) => a.split(/\s+/).map(stem).join(' '));
    const joined = ` ${words.join(' ')} `;
    if (names.some((n) => joined.includes(` ${n} `))) topicHits.add(t.slug);
  }

  let scored;
  if (!words.length) {
    scored = pool.map((x) => ({ x, s: 1 }));
  } else {
    scored = pool.map((x) => {
      const change = x.change.toLowerCase();
      const result = x.result.toLowerCase();
      const quote = x.quote.toLowerCase();
      const who = `${x.builder} ${x.handle} ${x.app || ""}`.toLowerCase();
      let s = topicHits.has(x.topic) ? 4 : 0;
      for (const w of words) {
        if (change.includes(w)) s += 3;
        if (result.includes(w)) s += 2;
        if (quote.includes(w)) s += 1;
        if (who.includes(w)) s += 3;
      }
      return { x, s };
    }).filter((r) => r.s > 0);
  }
  scored.sort((a, b) => b.s - a.s || Number(b.x.withNumber) - Number(a.x.withNumber) || b.x.date.localeCompare(a.x.date));
  const hits = scored.slice(0, 20).map((r) => r.x);

  const filters = [slug && `topic: ${TOPIC_BY_SLUG[slug].name}`, with_number && 'with a number only'].filter(Boolean).join(', ');
  if (!hits.length) {
    return {
      text: `No experiments match "${query}"${filters ? ` (${filters})` : ''}. consumerlabs.app has ${db.experiments.length} experiments across these topics: ${db.topics.filter((t) => t.count).map((t) => `${t.slug} (${t.count})`).join(', ')}. Try a topic or a broader word.`
    };
  }
  const head = `${hits.length} of ${scored.length} matching experiments${query ? ` for "${query}"` : ''}${filters ? ` (${filters})` : ''}, from consumerlabs.app. Each one comes from a builder's own post or a YouTube talk. Cite the builder or speaker and the source link when you use one.`;
  return { text: `${head}\n\n${hits.map(experimentText).join('\n\n')}`, items: hits };
}

export function getBuilder(db, handle) {
  const h = String(handle || '').trim().replace(/^https?:\/\/(www\.)?(x|twitter)\.com\//i, '').replace(/^https?:\/\/consumerlabs\.app\//i, '').replace(/^@/, '').split(/[/?\s]/)[0].toLowerCase();
  const b = db.byHandle[h];
  if (!b) {
    return { error: true, text: `No builder "@${h}" on consumerlabs.app yet. Builders: ${db.builders.map((x) => `@${x.handle}`).join(', ')}.` };
  }
  const list = (rows) => rows.map((a) => `- ${a.name}${a.category || a.kind ? ` (${[a.category || a.kind, a.note].filter(Boolean).join(', ')})` : ''}${a.status ? `, ${a.status}` : ''}: ${a.revenue || 'revenue not shared'}${a.date ? `, ${fmtDate(a.date)}` : ''}${a.url ? `. Source: ${a.url}` : ''}`).join('\n') || '- none listed';
  const lines = [
    `${b.name} (@${b.handle}), as of ${fmtDate(b.asof)}`,
    b.one,
    `Best number shared: ${b.best.value} ${b.best.what}${b.best.date ? ` (${fmtDate(b.best.date)})` : ''}. Source: ${b.best.url}`,
    `Profile: ${builderUrl(b.handle)} | X: https://x.com/${b.handle}`,
    '',
    'Key stats:',
    ...b.stats.map(([v, l]) => `- ${v} ${l}`),
    '',
    'Mobile apps:',
    list(b.apps),
    '',
    'Products for app makers:',
    list(b.products)
  ];
  if (b.climb.length) {
    lines.push('', `${b.climbTitle[0].toUpperCase()}${b.climbTitle.slice(1)}:`, ...b.climb.map((c) => `- ${c.when}: ${c.value}${c.url ? ` (source: ${c.url})` : ''}`));
  }
  if (b.start.summary) lines.push('', `At the start: ${b.start.summary}`, `Sources: ${b.start.urls.join(' ')}`);
  if (b.now.summary) lines.push('', `Now: ${b.now.summary}`, `Sources: ${b.now.urls.join(' ')}`);
  lines.push('', `Experiments (${b.experiments.length}):`, '', b.experiments.map(experimentText).join('\n\n'));
  if (b.tools.length) lines.push('', 'Tools they name:', ...b.tools.map((t) => `- ${t.name} (${t.category})${t.quote ? `: "${t.quote}"` : ''}. Source: ${t.url}`));
  return { text: lines.join('\n'), builder: b };
}

export function listTopics(db) {
  const rows = db.topics.map((t) => `- ${t.slug}: ${t.name}, ${t.count} experiment${t.count === 1 ? '' : 's'} from ${t.builderCount} builder${t.builderCount === 1 ? '' : 's'}. ${SITE.url}/experiments/${t.slug}`);
  return { text: `consumerlabs.app topics. Pass the slug as "topic" to search_experiments.\n\n${rows.join('\n')}` };
}

export function listTools(db, category) {
  const c = category ? String(category).toLowerCase() : '';
  const match = (t) => !c || String(t.category).toLowerCase() === c;
  const total = db.builders.length;
  const mentioned = db.mentioned.filter(match);
  const selection = db.selection.filter(match);
  if (!mentioned.length && !selection.length) {
    const cats = [...new Set([...db.mentioned, ...db.selection].map((t) => t.category))].sort();
    return { text: `No tools in category "${category}". Categories with tools: ${cats.join(', ')}.` };
  }
  const lines = [];
  if (mentioned.length) {
    lines.push(`Tools named by mobile app builders${c ? ` (${c})` : ''}, ranked by builder count:`, '');
    mentioned.forEach((t, i) => {
      lines.push(`${i + 1}. ${t.name} (${t.category}): used by ${t.builders.length} of ${total} builder${total === 1 ? '' : 's'}${t.url ? `. Site: ${t.affiliateUrl || t.url}${t.affiliateUrl ? ' (affiliate link)' : ''}` : ''}`);
      for (const q of t.quotes) lines.push(`   - ${q.builder} (@${q.handle})${q.quote ? `: "${q.quote}"` : ''}. Source post: ${q.url}`);
    });
  }
  if (selection.length) {
    lines.push('', `Jeremy Lasne's selection${c ? ` (${c})` : ''}:`, '');
    for (const t of selection) lines.push(`- ${t.label} (${t.category}): ${t.why}${t.url ? ` Site: ${t.affiliateUrl || t.url}${t.affiliateUrl ? ' (affiliate link)' : ''}` : ''}`);
  }
  lines.push('', `Full list: ${SITE.url}/tools`);
  return { text: lines.join('\n') };
}
