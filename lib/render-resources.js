// The one-pager poster, shown on the skill pages that hold one.
import { SITE } from './data.js';
import { esc, LOGO, plural } from './render.js';


// ---------- the poster ----------
const srcLink = (x) => (x.url ? `<a class="op-src" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.who || 'source')} ↗</a>` : x.who ? `<span class="op-src">${esc(x.who)}</span>` : '');

function section(sec, i) {
  const n = String(i + 1).padStart(2, '0');
  const head = `<h2 class="op-h"><small>${n}</small>${esc(sec.title)}</h2>${sec.intro ? `<p class="op-intro">${esc(sec.intro)}</p>` : ''}`;
  let inner = '';
  if (sec.kind === 'cards') {
    inner = `<div class="op-cards">${sec.items.map((it, k) => `<div class="op-card${it.dark ? ' dark' : ''}"><span class="op-num">${k + 1}</span><b>${esc(it.h)}</b><p>${esc(it.p)}</p>${srcLink(it)}</div>`).join('')}</div>`;
  } else if (sec.kind === 'table') {
    inner = `<table class="op-table"><thead><tr>${sec.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${sec.rows.map((r) => `<tr>${r.cells.map((c, k) => `<td>${k === 0 && r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(c)}</a>` : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  } else if (sec.kind === 'chips') {
    inner = `<div class="op-chips">${sec.items.map((it) => it.url ? `<a class="op-chip tested" href="${esc(it.url)}">${esc(it.b)}</a>` : `<span class="op-chip">${esc(it.b)}</span>`).join('')}</div>`;
  } else if (sec.kind === 'ba') {
    inner = `<div class="op-ba">${sec.items.map((it) => `<div class="op-ba-row"><p class="b">${esc(it.before)}</p><span class="op-ba-arrow" aria-hidden="true">→</span><p class="a">${esc(it.after)}</p>${it.rule ? `<small>${esc(it.rule)}</small>` : ''}</div>`).join('')}</div>`;
  } else if (sec.kind === 'tools') {
    inner = `<div class="op-tools">${(sec.rows || []).map((r) => `<div class="op-job"><b>${esc(r.job)}</b><div>${r.tools.map((t) => `<span class="op-tool">${t.url ? `<a href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.name)}</a>` : esc(t.name)}<small>${t.n ? `${plural(t.n, 'builder')}: ${esc(t.who.join(', '))}` : esc(t.who.join(', '))}</small></span>`).join('')}</div></div>`).join('')}</div>`;
  } else {
    const mark = { kill: '×', steps: null, score: null, list: '→' }[sec.kind];
    inner = `<ol class="op-list ${sec.kind}">${sec.items.map((it, k) => `<li><span class="op-bullet">${mark || (sec.start || 1) + k}</span><span><b>${esc(it.b)}</b> ${esc(it.p || '')} ${srcLink(it)}</span></li>`).join('')}</ol>`;
  }
  return `<section class="op-sec${sec.half ? ' half' : ''}${sec.depth ? ` depth d${sec.depth}` : ''}">${head}${inner}</section>`;
}

// "Tim Gabe, Pregnancy+" and "Tim Gabe, Mojo" both credit Tim Gabe once. A second name
// stays only when it is a source on its own elsewhere ("Frederick James, RevenueCat").
function sourceNames(list) {
  const parts = list.map((x) => String(x.who).split(/,\s*/).filter((p) => !/^(\d{4}|\w{3} \d{4})$/.test(p)));
  const firsts = new Set(parts.map((p) => p[0]));
  return [...new Set(parts.flatMap((p) => [p[0], ...p.slice(1).filter((q) => firsts.has(q))]))];
}

export function poster(op) {
  const sources = [...new Map([...(op.stats || []), ...op.sections.flatMap((s) => [...(s.items || []), ...(s.rows || [])])]
    .filter((x) => x.url && x.who).map((x) => [x.who, x])).values()];
  return `<article class="op" id="poster">
  <div class="op-top"><span>${esc(op.kicker)} / ${op.category === 'copywriting' ? 'for' : 'from'} ${esc(op.from)}</span><span>${SITE.name.replace('.app', '')}<b>.</b>app/skills</span></div>
  <h1 class="op-title">${(op.titleHtml || op.title).replace(/<em>/g, '<mark>').replace(/<\/em>/g, '</mark>')}</h1>
  <p class="op-lede">${esc(op.lede)}</p>
  ${(op.stats || []).length ? '' : '<!-- no stats -->'}<div class="op-stats${(op.stats || []).length ? '' : ' none'}">${(op.stats || []).map((s) => `<div class="op-stat"><span class="big">${esc(s.big)}</span><b>${esc(s.label)}</b><small>${esc(s.sub)}</small>${srcLink(s)}</div>`).join('')}</div>
  <div class="op-grid">${op.sections.map(section).join('')}</div>
  <footer class="op-foot"><span class="op-sign">${esc(op.sign)}</span><span class="op-cite">${op.cite ? esc(op.cite) : sources.length ? `Sources: ${sourceNames(sources).map(esc).join(', ')}. Every number links to its source.` : ''}</span><span class="op-brand">${LOGO}<span>consumerlabs<b>.</b>app</span></span></footer>
</article>`;
}
