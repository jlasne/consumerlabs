// The skill library pages: /skills, /skills/<slug>, and a bare cover page for the image script.
import { marked } from 'marked';
import { SITE } from './data.js';
import { layout, esc, notesBox, fitTitle, LOGO } from './render.js';
import { skillPath, skillCover, REPO } from './skills.js';
import { poster } from './render-resources.js';

const markLast = (s) => {
  const t = esc(s.title);
  const m = esc(s.mark || '');
  const i = m ? t.toLowerCase().lastIndexOf(m.toLowerCase()) : -1;
  return i < 0 ? t : `${t.slice(0, i)}<mark>${t.slice(i, i + m.length)}</mark>${t.slice(i + m.length)}`;
};

// One card everywhere: the cover says what the skill is, one line says where it goes.
export function skillCard(s, { href = '', cta = '' } = {}) {
  const q = [s.title, s.one, s.description, ...(s.useWhen || []), ...(s.inside || []), ...(s.tags || [])].join(' ').toLowerCase();
  return `<a class="sk-slot" href="${href || skillPath(s)}" data-q="${esc(q)}" data-tags="${esc((s.tags || []).join('|'))}"><img src="${skillCover(s)}" alt="${esc(s.title)} skill" width="600" height="315" loading="lazy"><span>${cta || 'Open the skill →'}</span></a>`;
}
export const nextSlots = (n) => Array.from({ length: Math.max(0, 3 - n) }, () => '<div class="sk-slot empty"><b class="hand">Next skill</b><span>Lands soon</span></div>').join('');

// ---------- /skills ----------
// The search bar: 1 slim row. Filters fold out on focus or tap, and fold back when unused.
function skillSearch(skills) {
  const count = new Map();
  for (const s of skills) for (const t of s.tags || []) count.set(t, (count.get(t) || 0) + 1);
  const tags = [...count].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  return `<div class="sk-search js-only" id="sk-search">
  <div class="sk-bar">
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
    <label class="sr" for="sk-q">Search the skills</label>
    <input id="sk-q" type="search" placeholder="Search ${skills.length} skills" autocomplete="off">
    <span class="sk-active" id="sk-active"></span>
    <button class="sk-ftoggle" type="button" aria-expanded="false" aria-controls="sk-filters">Filters</button>
  </div>
  <div class="sk-filters" id="sk-filters"><div>${tags.map(([t, n]) => `<button type="button" class="sk-chip" data-tag="${esc(t)}" aria-pressed="false">${esc(t)} <small>${n}</small></button>`).join('')}</div></div>
</div>`;
}

export function skillsPage(db, skills, assets) {
  const body = `<main>
<section class="page-h">
  <h1>The skill <mark>library.</mark></h1>
</section>
${skillSearch(skills)}
<div class="sk-latest" id="sk-list">${skills.map((x) => skillCard(x)).join('')}${nextSlots(skills.length)}</div>
<p class="sk-none" id="sk-none" hidden>No skill for “<b></b>” yet. <a id="sk-ask" href="https://x.com/intent/post?text=${encodeURIComponent(`@${SITE.ownerX} make a skill for: `)}" target="_blank" rel="noopener">Ask for it on X ↗</a></p>
<section class="ai-strip card"><b>Every skill is in the MCP too.</b><p>Connect it once and your AI loads the right skill when you ask.</p><a class="btn sm" href="/mcp">Add to your AI</a></section>
${notesBox('skills', '/skills')}
</main>`;
  return layout({
    title: fitTitle('Skills for app makers: free SKILL.md files'),
    description: `Free skills for Claude, ChatGPT and Cursor, built from what app builders tested: ${skills.map((s) => s.title.toLowerCase()).join(', ')}. Download the SKILL.md or use them through the MCP.`.slice(0, 158),
    path: '/skills',
    body,
    assets,
    active: 'skills'
  });
}

// ---------- /skills/<slug> ----------
export function skillPage(db, skills, s, assets) {
  const html = marked.parse(s.md.replace(/^---[\s\S]*?---\n/, '').replace(/^# .*\n/, ''), { gfm: true })
    .replace(/<a href="http/g, '<a target="_blank" rel="noopener" href="http')
    .replace(/<table>/g, '<div class="tscroll"><table>').replace(/<\/table>/g, '</table></div>');
  const others = skills.filter((x) => x !== s);
  const body = `<main class="sk-page">
<p class="crumb"><a href="/skills">Skills</a> / ${esc(s.title)}</p>
<section class="sk-hero">
  <div class="sk-hero-t">
    <span class="kind k-skill">Skill</span>
    <h1>${esc(s.title)}</h1>
    <p class="sub">${esc(s.one)}</p>
    <div class="sk-actions">
      <a class="btn big" href="${esc(s.repo)}" target="_blank" rel="noopener">Get it on GitHub ↗</a>
      <a class="btn ghost big" href="/how-to-use-a-skill">How to use a skill</a>
    </div>
  </div>
  <img class="sk-hero-img" src="${skillCover(s)}" alt="${esc(s.title)} skill cover" width="600" height="315">
</section>

<section class="sk-explain">
  <div class="sk-box"><h2>What it does</h2><p>${esc(s.description)}</p></div>
  <div class="sk-box"><h2>Use it when</h2><ul>${s.useWhen.map((u) => `<li>${esc(u)}</li>`).join('')}</ul></div>
  <div class="sk-box"><h2>Ask your AI</h2><ul class="sk-prompts">${s.prompts.map((p) => `<li>“${esc(p)}”</li>`).join('')}</ul></div>
  <div class="sk-box"><h2>Use it</h2><ul>
    <li><b>Always up to date:</b> the skill lives on <a href="${esc(s.repo)}" target="_blank" rel="noopener">GitHub</a>. Each change lands there first.</li>
    <li><b>No install:</b> connect the <a href="/mcp">MCP</a> and ask for the ${esc(s.title.toLowerCase())} skill.</li>
    <li><b>Claude, ChatGPT, Cursor and more:</b> <a href="/how-to-use-a-skill">the 2-minute guide</a>.</li>
  </ul></div>
</section>

<section class="sk-inside">
  <h2 class="block-h">What's inside</h2>
  <p class="sk-parts">${s.inside.map((t) => `<span>${esc(t)}</span>`).join('')}</p>
  ${s.onePager ? `<div class="sk-poster">${poster(s.onePager)}</div>` : ''}
  <details class="sk-full card"><summary>Read the full skill</summary><article class="prose">${html}</article></details>
</section>

<section class="block"><h2 class="block-h">More skills</h2><div class="sk-latest">${others.map((x) => skillCard(x)).join('')}${nextSlots(others.length)}</div></section>
${notesBox(`skill-${s.slug}`, skillPath(s))}
</main>`;
  return layout({
    title: fitTitle(`${s.title} skill for Claude, ChatGPT and Cursor`),
    description: s.description.slice(0, 158),
    path: skillPath(s),
    body,
    assets,
    active: 'skills',
    ogImage: `${SITE.url}${skillCover(s)}`,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'SoftwareSourceCode', name: s.title, description: s.description, url: `${SITE.url}${skillPath(s)}`, programmingLanguage: 'Markdown', codeRepository: s.repo, author: { '@type': 'Person', name: SITE.owner } }]
  });
}

// The bare cover, 1200 x 630, for the image script and social cards.
export function coverOnly(s, assets) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Instrument+Serif:ital@0;1&family=Geist+Mono:wght@400;500&family=Inter:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="/styles.css${assets.css ? `?v=${assets.css}` : ''}"><title>${esc(s.title)}</title></head>
<body class="poster-only"><div class="cover" id="cover">
  <div class="cover-top"><span class="cover-badge">SKILL</span><span>consumerlabs<b>.</b>app/skills</span></div>
  <h1 class="cover-title">${markLast(s)}</h1>
  <p class="cover-one">${esc(s.one)}</p>
  <ul class="cover-list">${s.useWhen.slice(0, 3).map((u) => `<li>${esc(u)}</li>`).join('')}</ul>
  <div class="cover-foot"><span>SKILL.md · Claude · ChatGPT · Cursor</span><span class="op-brand">${LOGO}<span>consumerlabs<b>.</b>app</span></span></div>
</div></body></html>`;
}

// ---------- /how-to-use-a-skill ----------
export function howToPage(db, skills, assets) {
  const first = skills[0];
  const folder = first ? first.slug : 'copywriting-rules';
  const code = (t) => `<pre class="code"><code>${esc(t)}</code></pre>`;
  const tool = (name, icon, steps) => `<div class="ht-tool"><h2>${icon ? `<img src="${icon}" alt="" width="24" height="24">` : ''}${esc(name)}</h2><ol>${steps.map((x) => `<li>${x}</li>`).join('')}</ol></div>`;
  const body = `<main class="doc ht">
<section class="page-h left">
  <h1>How to use <mark>a skill.</mark></h1>
  <p class="sub">A skill is a SKILL.md file: instructions your AI follows for one job, like writing copy. Pick the AI you use.</p>
</section>

<div class="ht-tool fast"><h2>The fastest way: the MCP</h2><p>No file to install, and you always get the latest version. Add the consumerlabs MCP once, then ask: “Use the ${esc(first ? first.title.toLowerCase() : 'copywriting rules')} skill to rewrite this.”</p><a class="btn" href="/mcp">Add the MCP →</a></div>

<div class="ht-grid">
${tool('Claude', '/tool-claude.png', [
  `Download the skill folder from <a href="${REPO}/tree/main/skills/${folder}" target="_blank" rel="noopener">GitHub</a> and zip it.`,
  'Open Claude, then Customize, then Skills.',
  'Upload the zip and switch the skill on.',
  'Ask for the job. Claude loads the skill when it fits.'
])}
${tool('Claude Code', '/tool-claude.png', [
  'Copy the folder into your skills folder:',
  code(`git clone --depth 1 ${REPO}.git /tmp/consumerlabs\ncp -r /tmp/consumerlabs/skills/${folder} ~/.claude/skills/`),
  'Restart Claude Code. The skill shows up in your skills list.',
  'Pull the repo again to update it.'
])}
${tool('ChatGPT', '/ai-chatgpt.png', [
  'Open the skill file on GitHub and download SKILL.md.',
  'Upload it in the Skills menu if your plan has it.',
  'No Skills menu? Create a Project and add SKILL.md as a file, with the instruction “Follow SKILL.md for every draft.”'
])}
${tool('Cursor, Codex and other agents', '/ai-cursor.png', [
  'Copy the skill folder into your project, for example <code>skills/' + esc(folder) + '/SKILL.md</code>.',
  'Point your rules or AGENTS.md at it: “For any copy, follow skills/' + esc(folder) + '/SKILL.md.”',
  'Ask for the job in chat.'
])}
${tool('Gemini and any other AI', '', [
  'Download SKILL.md from GitHub.',
  'Upload it in the Skills menu if your plan has it, or attach it to the chat or a Gem.',
  'Say: “Follow this file for the task.”'
])}
</div>

<section class="ht-tool"><h2>What's in a skill</h2><p>A folder with 1 file, SKILL.md. The top lines name the skill and say when to use it. The rest is the method: steps, rules, examples and a check. Your AI reads the top lines first and loads the rest only when the job needs it.</p></section>
<section class="block"><h2 class="block-h">Skills to try</h2><div class="sk-latest">${skills.map((x) => skillCard(x)).join('')}${nextSlots(skills.length)}</div></section>
${notesBox('how-to-skill', '/how-to-use-a-skill')}
</main>`;
  return layout({
    title: fitTitle('How to use a skill in Claude, ChatGPT and Cursor'),
    description: 'How to use a SKILL.md skill in Claude, Claude Code, ChatGPT, Cursor, Codex and Gemini, or with no install through the consumerlabs MCP. 2 minutes.',
    path: '/how-to-use-a-skill',
    body,
    assets,
    active: 'skills'
  });
}
