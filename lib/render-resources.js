// Resources pages: the hub, one guide, one one-pager (a poster to share on X).
import { marked } from 'marked';
import { SITE } from './data.js';
import { layout, esc, note, notesBox, fitTitle, LOGO, plural } from './render.js';
import { KIND_LABEL, resourcePath } from './resources.js';

const ext = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${text}</a>`;
const strip = (s) => String(s || '').replace(/<[^>]+>/g, '');
const pngPath = (r) => `/onepagers/${r.slug}.png`;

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
  <div class="op-top"><span>${esc(op.kicker)} / ${op.category === 'copywriting' ? 'for' : 'from'} ${esc(op.from)}</span><span>${SITE.name.replace('.app', '')}<b>.</b>app/resources</span></div>
  <h1 class="op-title">${(op.titleHtml || op.title).replace(/<em>/g, '<mark>').replace(/<\/em>/g, '</mark>')}</h1>
  <p class="op-lede">${esc(op.lede)}</p>
  ${(op.stats || []).length ? '' : '<!-- no stats -->'}<div class="op-stats${(op.stats || []).length ? '' : ' none'}">${(op.stats || []).map((s) => `<div class="op-stat"><span class="big">${esc(s.big)}</span><b>${esc(s.label)}</b><small>${esc(s.sub)}</small>${srcLink(s)}</div>`).join('')}</div>
  <div class="op-grid">${op.sections.map(section).join('')}</div>
  <footer class="op-foot"><span class="op-sign">${esc(op.sign)}</span><span class="op-cite">${op.cite ? esc(op.cite) : sources.length ? `Sources: ${sourceNames(sources).map(esc).join(', ')}. Every number links to its source.` : ''}</span><span class="op-brand">${LOGO}<span>consumerlabs<b>.</b>app</span></span></footer>
</article>`;
}

// ---------- cards used on the hub and the home page ----------
export function onePagerCard(r) {
  return `<a class="op-card-link" href="${resourcePath(r)}"><span class="op-thumb"><img src="${pngPath(r)}" alt="" loading="lazy" width="600" height="800"></span><span class="op-card-t"><small>${esc(r.kicker)}</small><b>${esc(r.title)}</b></span></a>`;
}

function itemRow(r) {
  const text = [r.title, strip(r.one), r.group, KIND_LABEL[r.kind], r.category, r.body.replace(/[#*`|>_\-\[\]()]/g, ' ').slice(0, 3000)].join(' ').toLowerCase().replace(/\s+/g, ' ');
  return `<li data-text="${esc(text)}"><a href="${resourcePath(r)}"><span class="kind k-${r.kind}">${esc(KIND_LABEL[r.kind] || r.kind)}</span><b>${esc(r.title)}</b></a></li>`;
}

// ---------- /resources ----------
export function resourcesPage(db, res, assets) {
  const box = (c) => {
    const ops = c.items.filter((r) => r.kind === 'one-pager');
    const rest = c.items.filter((r) => r.kind !== 'one-pager');
    const groups = [...new Set(rest.map((r) => r.group || ''))];
    const topic = db.topics.find((t) => t.slug === c.slug);
    return `<section class="rbox${c.slug === 'email' ? ' wide' : ''}" id="${c.slug}">
  <div class="rbox-h"><h2>${esc(c.name)}</h2><span class="count">${plural(c.items.length, 'resource')}</span></div>
  ${ops.length ? `<div class="rgroup ops"><ul class="rlist">${ops.map(itemRow).join('')}</ul></div>` : ''}
  ${groups.map((g) => `<div class="rgroup">${g ? `<h3>${esc(g)}</h3>` : ''}<ul class="rlist">${rest.filter((r) => (r.group || '') === g).map(itemRow).join('')}</ul></div>`).join('')}
  ${!c.items.length ? `<p class="faint small rempty">First one-pager lands soon.</p>` : ''}
</section>`;
  };
  const filled = res.byCategory.filter((c) => c.items.length);
  const body = `<main>
<section class="page-h">
  <h1>Use what <mark>already worked.</mark></h1>
</section>
<div class="rsearch"><label class="sr" for="rq">Search the resources</label><input id="rq" type="search" placeholder="Search: welcome email, paywall, benchmarks…" autocomplete="off"><span class="rsearch-n" aria-live="polite"></span></div>
<p class="rnone" hidden>Nothing matches yet. Ask the MCP: it reads every page and the 140 experiments.</p>
<nav class="rnav" aria-label="Categories">${res.byCategory.filter((c) => c.items.length).map((c) => `<a href="#${c.slug}">${esc(c.name)}<small>${c.items.length}</small></a>`).join('')}</nav>
<div class="rboxes">
${filled.map(box).join('\n')}
</div>
<section class="ai-strip card"><b>All of it is in the MCP.</b><p>Ask your AI for any page and it reads it for you.</p><a class="btn sm" href="/ai">Add the MCP</a></section>
${notesBox('resources', '/resources')}
<script>
(function () {
  var q = document.getElementById('rq'); if (!q) return;
  var items = [].slice.call(document.querySelectorAll('.rlist li'));
  var n = document.querySelector('.rsearch-n'), none = document.querySelector('.rnone');
  function run() {
    var words = q.value.toLowerCase().trim().split(/\\s+/).filter(Boolean), shown = 0;
    items.forEach(function (li) { var ok = words.every(function (w) { return li.dataset.text.indexOf(w) > -1; }); li.hidden = !ok; if (ok) shown++; });
    document.querySelectorAll('.rgroup').forEach(function (g) { g.hidden = !g.querySelector('li:not([hidden])'); });
    document.querySelectorAll('.rbox').forEach(function (b) { b.hidden = !b.querySelector('li:not([hidden])'); });
    n.textContent = words.length ? shown + (shown === 1 ? ' match' : ' matches') : '';
    none.hidden = !(words.length && !shown);
    try { history.replaceState(null, '', words.length ? '?q=' + encodeURIComponent(q.value) : location.pathname); } catch (e) {}
  }
  var start = new URLSearchParams(location.search).get('q'); if (start) q.value = start;
  q.addEventListener('input', run); run();
})();
</script>
</main>`;
  return layout({
    title: fitTitle('Resources: playbooks, numbers and templates'),
    description: `Free one-pagers, playbooks, benchmarks and templates for consumer apps and email lists, built from ${db.experiments.length} experiments by app builders.`,
    path: '/resources',
    body,
    assets,
    active: 'resources'
  });
}

// ---------- /resources/<slug>: a guide, template or numbers ----------
export function resourcePage(db, res, r, assets) {
  if (r.kind === 'one-pager') return onePagerPage(db, res, r, assets);
  const cat = res.byCategory.find((c) => c.slug === r.category);
  const siblings = cat.items.filter((x) => x.kind !== 'one-pager' && x.group === r.group);
  const i = siblings.indexOf(r);
  const prev = siblings[i - 1], next = siblings[i + 1];
  const html = marked.parse(r.body.replace(/^# .*\n/, ''), { gfm: true }).replace(/<a href="http/g, '<a target="_blank" rel="noopener" href="http').replace(/<table>/g, '<div class="tscroll"><table>').replace(/<\/table>/g, '</table></div>');
  const body = `<main class="doc">
<p class="crumb"><a href="/resources">Resources</a> / <a href="/resources#${cat.slug}">${esc(cat.name)}</a>${r.group ? ` / ${esc(r.group)}` : ''}</p>
<section class="page-h left">
  <span class="kind k-${r.kind}">${esc(KIND_LABEL[r.kind] || r.kind)}</span>
  <h1>${esc(r.title)}</h1>
  ${r.one ? `<p class="sub">${esc(r.one)}</p>` : ''}
</section>
<article class="prose">${html}</article>
<nav class="doc-nav">${prev ? `<a href="${resourcePath(prev)}"><small>← Previous</small>${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="next" href="${resourcePath(next)}"><small>Next →</small>${esc(next.title)}</a>` : ''}</nav>
<section class="ai-strip card"><b>Use it with your own list.</b><p>Add the consumerlabs MCP, then ask: "Read ${esc(r.title)} and apply it to my newsletter."</p><a class="btn sm" href="/ai">Add the MCP</a></section>
${notesBox(`res-${r.slug}`, resourcePath(r))}
</main>`;
  return layout({
    title: fitTitle(r.title),
    description: String(r.description || r.one || r.title).slice(0, 158),
    path: resourcePath(r),
    body,
    assets,
    active: 'resources',
    jsonld: [{ '@context': 'https://schema.org', '@type': 'Article', headline: r.title, description: r.description || r.one, author: { '@type': 'Person', name: SITE.owner }, publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url } }]
  });
}

// ---------- /resources/<slug>: one-pager ----------
function onePagerPage(db, res, r, assets) {
  const url = `${SITE.url}${resourcePath(r)}`;
  const xText = `${r.x}\n${url}`;
  const others = res.onePagers.filter((x) => x.slug !== r.slug);
  const body = `<main class="op-page">
<p class="crumb"><a href="/resources">Resources</a> / <a href="/resources#${esc(r.category)}">${esc((res.byCategory.find((c) => c.slug === r.category) || {}).name || '')}</a> / One-pager</p>
<div class="op-actions">
  <a class="btn" href="${pngPath(r)}" download="${esc(r.slug)}.png">Download the image</a>
  <a class="btn ghost" href="https://x.com/intent/post?text=${encodeURIComponent(xText)}" target="_blank" rel="noopener">Post on X</a>
  <a class="btn ghost" href="/onepagers/${esc(r.slug)}.pdf" download="${esc(r.slug)}.pdf">Download the PDF</a>
</div>
${poster(r)}
<pre class="sr" id="op-x">${esc(xText)}</pre>
${others.length ? `<section class="block"><h2 class="block-h">More one-pagers</h2><div class="op-row">${others.map(onePagerCard).join('')}</div></section>` : ''}
${notesBox(`op-${r.slug}`, resourcePath(r))}
</main>`;
  return layout({
    title: fitTitle(`${r.title} (one-pager)`),
    description: String(r.one).slice(0, 158),
    path: resourcePath(r),
    body,
    assets,
    active: 'resources',
    ogImage: `${SITE.url}${pngPath(r)}`
  });
}

// The bare poster, for the image script (no header, no footer).
export function posterOnly(r, assets) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Geist+Mono:wght@400;500&family=Inter:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="/styles.css${assets.css ? `?v=${assets.css}` : ''}"><title>${esc(r.title)}</title></head>
<body class="poster-only">${poster(r)}</body></html>`;
}
