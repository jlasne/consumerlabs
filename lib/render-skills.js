// The skill library pages: /skills, /skills/<slug>, and a bare cover page for the image script.
import { marked } from 'marked';
import { SITE } from './data.js';
import { layout, esc, notesBox, fitTitle, LOGO } from './render.js';
import { skillPath, skillFile, skillCover } from './skills.js';
import { poster } from './render-resources.js';

const markLast = (s) => {
  const t = esc(s.title);
  const m = esc(s.mark || '');
  const i = m ? t.toLowerCase().lastIndexOf(m.toLowerCase()) : -1;
  return i < 0 ? t : `${t.slice(0, i)}<mark>${t.slice(i, i + m.length)}</mark>${t.slice(i + m.length)}`;
};

export function skillCard(s) {
  return `<a class="sk-card" href="${skillPath(s)}">
  <span class="sk-img"><img src="${skillCover(s)}" alt="" width="600" height="315" loading="lazy"></span>
  <span class="sk-body"><b>${esc(s.title)}</b><small>${esc(s.one)}</small><span class="sk-go">Open the skill →</span></span>
</a>`;
}

// ---------- /skills ----------
export function skillsPage(db, skills, assets) {
  const body = `<main>
<section class="page-h">
  <h1>The skill <mark>library.</mark></h1>
</section>
<div class="sk-grid">${skills.map(skillCard).join('\n')}</div>
<section class="ai-strip card"><b>Every skill is in the MCP too.</b><p>Connect it once and your AI loads the right skill when you ask.</p><a class="btn sm" href="/ai">Add to your AI</a></section>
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
      <a class="btn big" href="${skillFile(s)}" download="SKILL.md">Download SKILL.md</a>
      <a class="btn ghost big" href="/ai">Use it through the MCP</a>
    </div>
  </div>
  <img class="sk-hero-img" src="${skillCover(s)}" alt="${esc(s.title)} skill cover" width="600" height="315">
</section>

<section class="sk-explain">
  <div class="sk-box"><h2>What it does</h2><p>${esc(s.description)}</p></div>
  <div class="sk-box"><h2>Use it when</h2><ul>${s.useWhen.map((u) => `<li>${esc(u)}</li>`).join('')}</ul></div>
  <div class="sk-box"><h2>Ask your AI</h2><ul class="sk-prompts">${s.prompts.map((p) => `<li>“${esc(p)}”</li>`).join('')}</ul></div>
  <div class="sk-box"><h2>Install it</h2><ul>
    <li><b>Claude Code:</b> save it as <code>.claude/skills/${esc(s.slug)}/SKILL.md</code>.</li>
    <li><b>Claude, ChatGPT, Gemini:</b> add the file to a project, or upload it as a skill where your plan offers skills.</li>
    <li><b>Or skip the file:</b> connect the MCP and ask for the skill by name.</li>
  </ul></div>
</section>

<section class="sk-inside">
  <h2 class="block-h">What's inside</h2>
  <p class="sk-parts">${s.inside.map((t) => `<span>${esc(t)}</span>`).join('')}</p>
  ${s.onePager ? `<div class="sk-poster">${poster(s.onePager)}</div>` : ''}
  <details class="sk-full card"><summary>Read the full skill</summary><article class="prose">${html}</article></details>
</section>

<section class="block"><h2 class="block-h">More skills</h2><div class="sk-grid small">${others.map(skillCard).join('')}</div></section>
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
    jsonld: [{ '@context': 'https://schema.org', '@type': 'SoftwareSourceCode', name: s.title, description: s.description, url: `${SITE.url}${skillPath(s)}`, programmingLanguage: 'Markdown', codeRepository: `${SITE.url}${skillFile(s)}`, author: { '@type': 'Person', name: SITE.owner } }]
  });
}

// The bare cover, 1200 x 630, for the image script and social cards.
export function coverOnly(s, assets) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Geist+Mono:wght@400;500&family=Inter:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="/styles.css${assets.css ? `?v=${assets.css}` : ''}"><title>${esc(s.title)}</title></head>
<body class="poster-only"><div class="cover" id="cover">
  <div class="cover-top"><span class="cover-badge">SKILL</span><span>consumerlabs<b>.</b>app/skills</span></div>
  <h1 class="cover-title">${markLast(s)}</h1>
  <p class="cover-one">${esc(s.one)}</p>
  <ul class="cover-list">${s.useWhen.slice(0, 3).map((u) => `<li>${esc(u)}</li>`).join('')}</ul>
  <div class="cover-foot"><span>SKILL.md · Claude · ChatGPT · Cursor</span><span class="op-brand">${LOGO}<span>consumerlabs<b>.</b>app</span></span></div>
</div></body></html>`;
}
