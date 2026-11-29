// Writes drop-ready files for the consumerlabs folder in Knowledge (octopus workspace).
// One markdown file per builder, so each dropped source keeps its author.
//   node scripts/export-drop.js            writes drop/<handle>.md and drop/email/*.md
// Then drop each file in the Knowledge app, consumerlabs folder.
import { mkdirSync, writeFileSync, rmSync, readdirSync, readFileSync } from 'node:fs';
import { loadDb, SITE, fmtDate } from '../lib/data.js';
import { TOPIC_BY_SLUG } from '../lib/topics.js';
import { loadResources } from '../lib/resources.js';

const OUT = new URL('../drop/', import.meta.url);
const db = loadDb();
// Keep the list of files still waiting to be dropped.
const pending = (() => { try { return readFileSync(new URL('PENDING.md', OUT), 'utf8'); } catch { return ''; } })();
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
if (pending) writeFileSync(new URL('PENDING.md', OUT), pending);

const topic = (s) => (TOPIC_BY_SLUG[s] || {}).name || s || 'Other';

function experiment(x) {
  const lines = [
    `### ${x.change}`,
    '',
    `- Date: ${x.date}`,
    `- Topic: ${topic(x.topic)}`,
    `- Result: ${x.result || 'Not shared'}`
  ];
  if (x.quote) lines.push(`- In their words: "${x.quote}"`);
  lines.push(`- Source: ${x.url}`);
  if (x.advice) lines.push(`- Lesson: ${x.advice}`);
  if (x.why) lines.push(`- Why it works: ${x.why}`);
  if (x.do) lines.push(`- ${x.do}`);
  if (x.dont) lines.push(`- ${x.dont}`);
  if (x.steps && x.steps.length) lines.push(`- 3 steps: ${x.steps.map((s, i) => `${i + 1}. ${s}`).join(' ')}`);
  return lines.join('\n');
}

let files = 0, count = 0;
for (const b of db.builders) {
  if (!b.experiments.length) continue;
  const body = [
    `# ${b.name} (@${b.handle}): experiments in consumer apps`,
    '',
    `Author: ${b.name}, X @${b.handle}. Compiled by consumerlabs.app on ${b.asof} from posts ${b.name} shared in public. Each experiment links to its source post.`,
    '',
    b.one ? `Who: ${b.one}` : '',
    b.start && b.start.summary ? `How they started: ${b.start.summary}` : '',
    b.now && b.now.summary ? `How they grow now: ${b.now.summary}` : '',
    b.apps.length ? `Apps: ${b.apps.map((a) => `${a.name}${a.revenue ? ` (${a.revenue}${a.date ? `, ${a.date}` : ''})` : ''}`).join('; ')}` : '',
    '',
    `## ${b.experiments.length} experiments`,
    '',
    b.experiments.map(experiment).join('\n\n'),
    '',
    `Profile: ${SITE.url}/${b.handle}`
  ].filter((l) => l !== null).join('\n').replace(/\n{3,}/g, '\n\n');
  writeFileSync(new URL(`${b.handle}.md`, OUT), body + '\n');
  files++;
  count += b.experiments.length;
}

// Experiments from talks and reports (no handle) came from the folder itself, so they stay out.

// The email list playbook: one file per guide, template or sheet, in drop/email/.
mkdirSync(new URL('email/', OUT), { recursive: true });
let emailFiles = 0;
const emailOrder = [];
for (const r of loadResources(db).items.filter((r) => r.category === 'email' && r.kind !== 'one-pager')) {
  writeFileSync(new URL(`email/${r.slug}.md`, OUT), `# ${r.title}\n\nAuthor: Jeremy Lasne, consumerlabs.app email list playbook, compiled 2026-11-24. Every number names its source and year.\n\n${r.one ? `${r.one}\n\n` : ''}${r.body}\n`);
  emailFiles++;
  emailOrder.push(`${r.slug}.md`);
}

console.log(`✓ drop/email/: ${emailFiles} email list files.`);

// Everything in one long file: drop/consumerlabs-all.md, for a single drop.
const parts = [
  ...readdirSync(OUT).filter((f) => f.endsWith('.md') && f !== 'consumerlabs-all.md').sort().map((f) => readFileSync(new URL(f, OUT), 'utf8')),
  ...emailOrder.map((f) => readFileSync(new URL(`email/${f}`, OUT), 'utf8'))
];
const contents = parts.map((p) => `- ${p.split('\n')[0].replace(/^# /, '')}`).join('\n');
writeFileSync(new URL('consumerlabs-all.md', OUT), `# consumerlabs.app: every experiment and the email list playbook\n\nCompiled by consumerlabs.app on ${db.updated}. Part 1: experiments from ${files} app builders, one section per builder, each with its source post. Part 2: the email list playbook (guides, numbers, rules, templates), each number with its source and year.\n\n## Contents\n\n${contents}\n\n---\n\n${parts.map((p) => p.trim().replace(/^(#+) /gm, '#$1 ')).join('\n\n---\n\n')}\n`);
console.log(`✓ drop/consumerlabs-all.md: ${parts.length} sections in 1 file.`);
console.log(`✓ drop/: ${files} files, ${count} experiments. Last builder update: ${fmtDate(db.updated)}.`);
