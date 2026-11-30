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
    inner = `<ul class="op-bul">${sec.items.map((it) => `<li><b>${esc(it.h)}.</b> ${esc(it.p)} ${srcLink(it)}</li>`).join('')}</ul>`;
  } else if (sec.kind === 'table') {
    inner = `<table class="op-table"><thead><tr>${sec.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${sec.rows.map((r) => `<tr>${r.cells.map((c, k) => `<td>${k === 0 && r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(c)}</a>` : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  } else if (sec.kind === 'chips') {
    inner = `<div class="op-chips">${sec.items.map((it) => it.url ? `<a class="op-chip tested" href="${esc(it.url)}">${esc(it.b)}</a>` : `<span class="op-chip">${esc(it.b)}</span>`).join('')}</div>`;
  } else if (sec.kind === 'ba') {
    inner = `<ul class="op-bul ba">${sec.items.map((it) => `<li><s>${esc(it.before)}</s> → <b>${esc(it.after)}</b>${it.rule ? `<small>${esc(it.rule)}</small>` : ''}</li>`).join('')}</ul>`;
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
  if (op.look === 'board') return boardPoster(op);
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

// ---------- the board look: dark cards, one per part and cadence ----------
const I = (d) => `<svg class="ob-ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICONS = {
  chart: I('<path d="M4 19h16M6 15l4-4 3 3 5-6"/><path d="M15 8h3v3"/>'),
  question: I('<path d="M4 5h16v11H9l-4 3v-3H4z"/><path d="M10 8.5a2 2 0 1 1 2.5 2c-.5.2-.5.6-.5 1.2M12 14h.01"/>'),
  doc: I('<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 11h5M10 14h5M10 17h3"/>'),
  star: I('<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>'),
  wrench: I('<path d="M14.5 4a4.5 4.5 0 0 0-4.2 6.1L4 16.4V20h3.6l6.3-6.3A4.5 4.5 0 1 0 14.5 4z"/>'),
  inbox: I('<path d="M4 13l2-8h12l2 8v6H4z"/><path d="M4 13h5l1 2h4l1-2h5M12 2v6M9.5 5.5L12 8l2.5-2.5"/>'),
  pencil: I('<path d="M5 19l1-4L16 5l3 3L9 18z"/><path d="M14 7l3 3M4 22h10"/>'),
  binoculars: I('<circle cx="7" cy="15" r="3.5"/><circle cx="17" cy="15" r="3.5"/><path d="M10.5 15h3M5 11l2-6h2l1 6M19 11l-2-6h-2l-1 6"/>'),
  bell: I('<path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15z"/><path d="M10 21h4"/>'),
  chat: I('<path d="M4 5h16v10H10l-4 3v-3H4z"/><path d="M8 9h8M8 12h5"/>'),
  lock: I('<rect x="5" y="10" width="14" height="10" rx="1.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2"/>'),
  mail: I('<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 7l9 6 9-6"/>'),
  link: I('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
  split: I('<rect x="3" y="5" width="7" height="14" rx="1"/><rect x="14" y="5" width="7" height="14" rx="1"/><path d="M5.5 9h2M16.5 9h2"/>'),
  users: I('<circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5a3 3 0 0 1 0 6M17.5 14a4.5 4.5 0 0 1 3 5"/>'),
  refresh: I('<path d="M20 11a8 8 0 0 0-14-4.5L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4.5l2-2.5M20 20v-5h-5"/>'),
  calendar: I('<rect x="4" y="5" width="16" height="15" rx="1.5"/><path d="M4 10h16M8 3v4M16 3v4M8 14h2M12 14h2M16 14h.01M8 17h2"/>'),
  search: I('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>'),
  flag: I('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
  list: I('<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>')
};
const icon = (k) => ICONS[k] || ICONS.list;


// The index grouped by part: one column each, day then week then month.
function groupedIndex(secs) {
  const parts = [...new Set(secs.map((s) => s.pillar || 'All three'))];
  const row = (s) => `<li class="t-${esc(s.tone || 'blue')}"><span class="ob-tile">${icon(s.icon)}</span><span class="ob-name">${esc(s.title)}</span><span class="ob-when">${esc(s.cadence || '')}</span></li>`;
  return `<div class="ob-groups">${parts.map((p) => `<div class="ob-group"><h3>${esc(p)}</h3><ol class="ob-index">${secs.filter((s) => (s.pillar || 'All three') === p).map(row).join('')}</ol></div>`).join('')}</div>`;
}

function healthTable(h) {
  const src = (r) => (r.url ? ` <a class="op-src" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.who || 'source')} ↗</a>` : r.who ? ` <span class="op-src">${esc(r.who)}</span>` : '');
  const n = h.cols.length;
  const row = (r) => `<tr>${r.cells.map((c, i) => `<td data-l="${esc(h.cols[i])}"><span>${esc(c)}${i === r.cells.length - 1 ? src(r) : ''}</span></td>`).join('')}</tr>`;
  const body = h.groups.map((g) => `<tr class="ob-gr"><td colspan="${n}">${esc(g.name)}</td></tr>${(g.subs || [{ rows: g.rows || [] }]).map((sub) => `${sub.name ? `<tr class="ob-sub"><td colspan="${n}">${esc(sub.name)}</td></tr>` : ''}${sub.rows.map(row).join('')}`).join('')}`).join('');
  return `<section class="ob-health"><h2>${esc(h.title)}</h2>${h.intro ? `<p>${esc(h.intro)}</p>` : ''}<div class="tscroll"><table><thead><tr>${h.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div></section>`;
}

export function boardPoster(op) {
  const secs = op.sections || [];
  const src = (x) => (x.url ? ` <a class="op-src" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.who || 'source')} ↗</a>` : '');
  const card = (s) => `<section class="ob-card t-${esc(s.tone || 'blue')}">
    <h3>${esc(s.title)}</h3><p class="ob-cad">${esc(s.cadence || '')}</p>
    <ul>${(s.items || []).map((it) => `<li>${icon(it.icon || s.icon)}<span>${it.n ? `<i>${esc(it.n)}</i> ` : ''}<b>${esc(it.b)}</b>${it.p ? ` ${esc(it.p)}` : ''}${src(it)}</span></li>`).join('')}</ul>
  </section>`;
  const pillars = [...new Set(secs.map((s) => s.pillar).filter((p) => p && p !== 'All three'))];
  const all = secs.filter((s) => s.pillar === 'All three' || !s.pillar);
  const sources = [...new Map([...(op.stats || []), ...secs.flatMap((s) => s.items || [])].filter((x) => x.url && x.who).map((x) => [x.who, x])).values()];
  return `<article class="ob" id="poster">
  <div class="ob-top"><span>${esc(op.kicker)} / for ${esc(op.from)}</span><span>consumerlabs<b>.</b>app/skills</span></div>
  <h1 class="ob-title">${(op.titleHtml || op.title).replace(/<em>/g, '<mark>').replace(/<\/em>/g, '</mark>')}</h1>
  <p class="ob-lede">${esc(op.lede)}</p>
  ${(op.stats || []).length ? `<div class="ob-stats">${op.stats.map((s) => `<div><span class="big">${esc(s.big)}</span><b>${esc(s.label)}</b><small>${esc(s.sub || '')}</small>${src(s)}</div>`).join('')}</div>` : ''}
  ${groupedIndex(secs)}
  <div class="ob-cols">${pillars.map((p) => `<div class="ob-col"><h2>${esc(p)}</h2>${secs.filter((s) => s.pillar === p).map(card).join('')}</div>`).join('')}</div>
  ${all.length ? `<div class="ob-all">${all.map(card).join('')}</div>` : ''}
  ${op.health ? healthTable(op.health) : ''}
  <footer class="ob-foot"><span class="ob-sign">${esc(op.sign || '')}</span><span class="op-cite">${sources.length ? `Sources: ${sources.map((x) => esc(String(x.who).split(',')[0])).filter((v, i, a) => a.indexOf(v) === i).join(', ')}. Every number links to its source.` : ''}</span><span class="op-brand">${LOGO}<span>consumerlabs<b>.</b>app</span></span></footer>
</article>`;
}

// The playbook's index alone, for the home page: icon, name, part and cadence per card.
export function boardIndex(op, href) {
  const secs = op.sections || [];
  return `<div class="ob ob-mini">${groupedIndex(secs)}<a class="btn" href="${esc(href)}">Open the playbook →</a></div>`;
}
