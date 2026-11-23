// Writes what each experiment means and the steps to apply it, into
// data/interpretations.json. Run it after adding builders or talks:
//   node scripts/interpret.js            only experiments without one
//   node scripts/interpret.js --all      rewrite every one
// It calls Claude through OpenRouter (OPENROUTER_API_KEY, or a proxy that adds it).
// Guard rails: no number that is not in the experiment, no em dash, short lines.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { loadDb } from '../lib/data.js';

const OUT = new URL('../data/interpretations.json', import.meta.url);
const MODEL = process.env.INTERPRET_MODEL || 'anthropic/claude-sonnet-5.5';
const all = process.argv.includes('--all');

export const interpretKey = (x) => createHash('sha1').update(`${x.change}|${x.url}`).digest('hex').slice(0, 12);

const SYSTEM = `You explain mobile app growth experiments to indie consumer app founders.
You get one experiment: what someone changed, the result, their own words if any, the topic and who ran it.
Answer in JSON only: {"advice": "...", "why": "...", "do": "...", "dont": "...", "try_if": "...", "steps": ["...", "...", "..."]}
- advice: the practical takeaway in one short imperative sentence, max 14 words, that a founder can act on today.
- why: 1 or 2 short sentences. The lever behind the result: why this change moved the number, in plain words.
- do: one short sentence starting with "Do", the right way to apply it.
- dont: one short sentence starting with "Don't", the mistake to avoid when copying it.
- try_if: 1 short sentence starting with "Try it if" naming the app or situation where it fits.
- steps: 3 easy steps to apply it this week in another app, each starting with a verb, max 16 words each.
Rules: under 30 words per sentence. No em dashes. No hype words. Never write a number, price, percentage or name that is not in the experiment. Never claim facts the experiment does not state. If the result is not shared, say what to watch instead.`;

async function ask(x) {
  const facts = [
    `Topic: ${x.topic}`,
    `Who: ${x.builder}${x.app ? `, app ${x.app}` : ''}`,
    `Change: ${x.change}`,
    `Result: ${x.result || 'not shared'}`,
    x.quote ? `Their words: "${x.quote}"` : ''
  ].filter(Boolean).join('\n');
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.OPENROUTER_API_KEY || 'sk-or-v1-proxy'}` },
    body: JSON.stringify({ model: MODEL, max_tokens: 1000, temperature: 0.3, messages: [{ role: 'system', content: SYSTEM }, { role: 'user', content: facts }] })
  });
  const raw = await res.text();
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${raw.slice(0, 120)}`);
  const json = JSON.parse(raw);
  const text = json.choices?.[0]?.message?.content || '';
  const out = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
  return { facts, out };
}

// Every number in the answer must already be in the experiment.
function problems(x, out) {
  const source = `${x.change} ${x.result} ${x.quote} ${x.app || ''}`;
  const text = [out.advice, out.why, out.do, out.dont, out.try_if, ...(out.steps || [])].join(' ');
  const issues = [];
  if (!out.advice || !out.why || !out.do || !out.dont || !out.try_if || !Array.isArray(out.steps) || out.steps.length < 2) issues.push('missing fields');
  if (/[—–]/.test(text)) issues.push('em dash');
  for (const n of text.match(/\d[\d.,]*/g) || []) if (!source.includes(n.replace(/[.,]$/, ''))) issues.push(`number ${n} not in the experiment`);
  return issues;
}

const db = loadDb();
const store = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : {};
const todo = db.experiments.filter((x) => all || !store[interpretKey(x)] || !store[interpretKey(x)].advice);
console.log(`${todo.length} of ${db.experiments.length} experiments to interpret with ${MODEL}`);

let next = 0, done = 0, failed = 0;
await Promise.all(Array.from({ length: 3 }, async () => {
  while (next < todo.length) {
    const x = todo[next++];
    let saved = false;
    for (let attempt = 1; attempt <= 3 && !saved; attempt++) {
      try {
        const { out } = await ask(x);
        const issues = problems(x, out);
        if (issues.length) { if (attempt === 3) console.log(`  skip "${x.change}": ${issues.join(', ')}`); continue; }
        store[interpretKey(x)] = { advice: out.advice.trim(), why: out.why.trim(), do: out.do.trim(), dont: out.dont.trim(), try_if: out.try_if.trim(), steps: out.steps.slice(0, 4).map((s) => String(s).trim()), model: MODEL };
        saved = true;
      } catch (e) {
        if (attempt === 3) console.log(`  error "${x.change}": ${e.message}`);
        await new Promise((r) => setTimeout(r, 1500 * attempt));
      }
    }
    if (saved) done++; else failed++;
  }
}));

writeFileSync(OUT, JSON.stringify(store, null, 1) + '\n');
console.log(`✓ ${done} written, ${failed} skipped. data/interpretations.json holds ${Object.keys(store).length}.`);
