// Turns the JSON Grok returns (spec section 6) into data/builders/<handle>.json.
//   node scripts/import-grok.js grok.json          write the builder file
//   pbpaste | node scripts/import-grok.js          read from stdin
//   add --force to overwrite an existing builder
// It prints a checklist of what still needs a human (or Claude) pass.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { topicSlug } from '../lib/topics.js';

const args = process.argv.slice(2);
const force = args.includes('--force');
const file = args.find((a) => !a.startsWith('--'));
const raw = file ? readFileSync(file, 'utf8') : readFileSync(0, 'utf8');

// Grok sometimes wraps JSON in ```json fences or adds a sentence around it.
const json = raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1);
let g;
try {
  g = JSON.parse(json);
} catch (e) {
  console.error(`Could not read the JSON: ${e.message}`);
  process.exit(1);
}

const clean = (v) => {
  const s = String(v ?? '').trim();
  return /^(unknown|n\/a|none|null|-)$/i.test(s) ? '' : s;
};
const iso = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(clean(v)) ? clean(v) : '');
const status = (v) => ({ live: 'live', sold: 'sold', dead: 'closed', closed: 'closed' }[clean(v).toLowerCase()] || clean(v).toLowerCase());
const todo = [];

const handle = clean(g.handle).replace(/^@/, '');
if (!handle) {
  console.error('The JSON has no "handle".');
  process.exit(1);
}
const out = `data/builders/${handle}.json`;
if (existsSync(out) && !force) {
  console.error(`${out} already exists. Add --force to overwrite it.`);
  process.exit(1);
}

const row = (x, kindKey) => {
  const r = x.last_revenue || {};
  const item = {
    name: clean(x.name),
    [kindKey]: clean(x[kindKey]),
    status: status(x.status),
    revenue: clean(r.revenue),
    date: iso(r.date),
    url: clean(r.url)
  };
  if (item.revenue && !item.url) {
    todo.push(`"${item.name}": revenue "${item.revenue}" has no source url. Add one or clear it.`);
  }
  return item;
};

const totalMatch = clean(g.total_revenue_estimate).match(/\$[\d.,]+\s*[KkMm]?\+?/);
const today = new Date().toISOString().slice(0, 10);

const experiments = [];
for (const group of g.lessons_by_topic || []) {
  const slug = topicSlug(group.topic);
  if (!slug) todo.push(`Topic "${group.topic}" is unknown, its lessons were filed under "building". Move them if needed.`);
  for (const l of group.lessons || []) {
    if (!clean(l.url)) {
      todo.push(`Dropped a lesson with no source url: "${clean(l.lesson)}"`);
      continue;
    }
    experiments.push({
      change: clean(l.lesson),
      result: clean(l.result),
      topic: slug || 'building',
      quote: clean(l.quote),
      date: iso(l.date),
      url: clean(l.url)
    });
  }
}

const builder = {
  name: clean(g.name) || handle,
  handle,
  asof: today,
  one: clean(g.one_line),
  teaser: clean(g.one_line),
  best: { value: totalMatch ? totalMatch[0].replace(/\s+/g, '') : '', what: '', date: '', url: '' },
  stats: [],
  apps: (g.apps || []).map((x) => row(x, 'category')),
  products: (g.products_for_app_makers || []).map((x) => row(x, 'kind')),
  climb_title: 'the climb',
  climb: [],
  start: { summary: clean(g.growth_at_start?.summary), urls: (g.growth_at_start?.urls || []).map(clean).filter(Boolean) },
  now: { summary: clean(g.growth_now?.summary), urls: (g.growth_now?.urls || []).map(clean).filter(Boolean) },
  experiments,
  tools: (g.tools_mentioned || []).map((t) => ({ name: clean(t.name), category: '', quote: '', url: clean(t.url) }))
};

writeFileSync(out, JSON.stringify(builder, null, 2) + '\n');

console.log(`✓ wrote ${out}: ${builder.apps.length} apps, ${builder.products.length} products, ${experiments.length} experiments, ${builder.tools.length} tools\n`);
console.log('Before publishing:');
console.log('  1. Open every url. Drop anything without a working source.');
console.log('  2. Rewrite each experiment: "change" = what they did (past tense), "result" = their number or stated outcome from the quote, or leave it empty.');
console.log('  3. Write "teaser" (card line), "best" (their biggest posted number, with what, date and url), and 3 "stats".');
console.log('  4. Add "climb" milestones with a url each, if they shared any.');
console.log('  5. For each tool: set "category" and paste their own words as "quote". Add new tools to data/tools.json "catalog".');
console.log('  6. Pick the best experiment and set "featured": true to put it on the home page.');
console.log('  7. Run: npm run check');
if (!builder.best.value) todo.push('No number found in "total_revenue_estimate". Set "best" by hand.');
if (todo.length) console.log(`\nAlso:\n  - ${todo.join('\n  - ')}`);
if ((g.unknowns || []).length) console.log(`\nGrok could not confirm:\n  - ${g.unknowns.join('\n  - ')}`);
