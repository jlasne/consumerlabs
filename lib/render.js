// HTML templates for every page. Pure functions: data in, HTML string out.
// Shared by the build script and the MCP function (which serves /mcp to
// browsers), so it must stay free of dependencies and file access.
//
// Design rule: one page, one goal.
//   /                      find an experiment (the database)
//   /experiments/<topic>   find an experiment on one topic
//   /builders              pick a builder
//   /<handle>              read one builder
//   /bench                 find a tool
//   /mcp                   copy the server url
//   /lab-notes             subscribe
import { SITE, fmtDate } from './data.js';
import { TOPIC_BY_SLUG } from './topics.js';

// ---------- helpers ----------
export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const plural = (n, word, many = `${word}s`) => `${n} ${n === 1 ? word : many}`;

const ext = (url, text, cls = 'src') =>
  `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${text}</a>`;

const xUrl = (handle) => `https://x.com/${handle}`;
const pageUrl = (path) => SITE.url + (path === '/' ? '/' : path);
const requestUrl = `https://x.com/intent/post?text=${encodeURIComponent(`@${SITE.ownerX} add this builder to consumer.labs: @`)}`;
const initials = (name) =>
  String(name || '?').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

function avatar(b, size = 48) {
  const fb = esc(`<span class="av fallback" style="width:${size}px;height:${size}px">${initials(b.name)}</span>`);
  return `<img class="av" src="https://unavatar.io/x/${esc(b.handle)}?fallback=false" alt="${esc(b.name)}" width="${size}" height="${size}" loading="lazy" onerror="this.outerHTML='${fb.replace(/'/g, '&#39;')}'">`;
}

const ldJson = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

// ---------- handwritten notes ----------
// Hand-drawn arrows. Each stroke draws itself on load (see .draw in the CSS).
const ARROWS = {
  // starts top right, sweeps down to the left
  swoop: { vb: '0 0 64 46', d: ['M59 3 C 58 19, 45 32, 9 35', 'M9 35 l 12 -9', 'M9 35 l 13 6'] },
  // short drop with a wobble
  down: { vb: '0 0 28 44', d: ['M15 2 C 21 14, 7 23, 13 40', 'M13 40 l -8 -8', 'M13 40 l 8 -9'] }
};
function arrow(kind, cls = '') {
  const a = ARROWS[kind];
  return `<svg class="arrow ${kind}${cls ? ` ${cls}` : ''}" viewBox="${a.vb}" aria-hidden="true" focusable="false">${a.d.map((d, i) => `<path class="draw d${i}" pathLength="1" d="${d}"/>`).join('')}</svg>`;
}
// A note is decoration unless it is a button.
const note = (text, { cls = '', arrowKind = '' } = {}) =>
  `<span class="note${cls ? ` ${cls}` : ''}" aria-hidden="true"><span>${text}</span>${arrowKind ? arrow(arrowKind) : ''}</span>`;

const ICON_SEARCH = '<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="6.2"/><path d="M13.8 13.8 18 18"/></svg>';
const LOGO = '<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14"/><path d="M38.5 40.6c-1.7 1.6-3.9 2.5-6.6 2.5-6 0-10.2-4.4-10.2-11.1S25.9 20.9 32 20.9c2.6 0 4.8.8 6.4 2.4"/><circle cx="46" cy="41" r="4.5"/></svg>';

// ---------- layout ----------
const NAV = [
  ['/builders', 'Builders', 'builders'],
  ['/bench', 'Bench', 'bench'],
  ['/mcp', 'MCP', 'mcp'],
  ['/lab-notes', 'Lab Notes', 'notes']
];

export function layout({ title, description, path, body, jsonld = [], noindex = false, active = '', assets = {}, wide = false, footerSignup = true }) {
  const url = pageUrl(path);
  const css = `/styles.css${assets.css ? `?v=${assets.css}` : ''}`;
  const js = `/app.js${assets.js ? `?v=${assets.js}` : ''}`;
  const og = `${SITE.url}/og.png`;
  const nav = NAV.map(([href, label, id]) => `<a href="${href}"${active === id ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(url)}">
${noindex ? '<meta name="robots" content="noindex">\n' : ''}<meta name="theme-color" content="#f7f7f5" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0f0f0e" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@${SITE.ownerX}">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${og}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Geist+Mono:wght@400;500&family=Inter:wght@400;500;600;700;800&display=swap">
<script>document.documentElement.className='js'</script>
<link rel="stylesheet" href="${css}">
${jsonld.map(ldJson).join('\n')}
<script src="${js}" defer></script>
</head>
<body>
<div class="paper" aria-hidden="true"></div>
<div class="wrap${wide ? ' wide' : ''}">
<header class="top">
  <a class="brand" href="/" aria-label="consumer.labs, all experiments">${LOGO}<span>consumer<i>.</i>labs</span></a>
  <nav class="nav" aria-label="Main">${nav}</nav>
</header>
${body}
<footer class="foot">
  ${footerSignup ? `<form class="foot-news signup" action="/api/subscribe" method="post">
    <label for="foot-email"><b>Lab Notes.</b> 1 builder and 3 experiments, every week.</label>
    <span class="foot-news-row"><input id="foot-email" type="email" name="email" required placeholder="you@email.com" autocomplete="email"><input class="hp" type="text" name="company" tabindex="-1" autocomplete="off" aria-hidden="true"><input type="hidden" name="source" value="footer:${esc(path)}"><button class="btn sm" type="submit">Get it</button></span>
    <p class="form-msg" role="status" aria-live="polite"></p>
  </form>` : ''}
  <div class="foot-row">
    <a class="brand" href="/">${LOGO}<span>consumer<i>.</i>labs</span></a>
    <nav class="foot-nav" aria-label="Footer"><a href="/">Experiments</a><a href="/builders">Builders</a><a href="/bench">Bench</a><a href="/mcp">MCP</a><a href="/lab-notes">Lab Notes</a><a href="${requestUrl}" target="_blank" rel="noopener">Request a builder ↗</a></nav>
  </div>
  <p class="fine">Every figure comes from a public post, linked on its line. Totals marked "estimated" are added up by consumer.labs. Builders can correct or remove a number at <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
  <p class="fine">Made by <a href="${xUrl(SITE.ownerX)}" target="_blank" rel="noopener">@${SITE.ownerX}</a>, who builds mobile apps with content creators.</p>
</footer>
</div>
</body>
</html>
`;
}

// ---------- experiment rows ----------
function resultCell(x) {
  if (!x.result) return '<span class="faint">Not shared</span>';
  const i = x.key ? x.result.indexOf(x.key) : -1;
  if (i < 0) return esc(x.result);
  return `<b>${esc(x.result.slice(0, i))}<mark class="key">${esc(x.key)}</mark>${esc(x.result.slice(i + x.key.length))}</b>`;
}

function xpRow(x, db, { hideBuilder = false, hideTopic = false } = {}) {
  const topic = TOPIC_BY_SLUG[x.topic];
  const b = db.byHandle[x.handle.toLowerCase()];
  const text = [x.change, x.result, x.quote, x.builder, x.handle, topic && topic.name].join(' ').toLowerCase();
  return `<details class="xp" id="x-${esc(x.id)}" data-topic="${esc(x.topic)}" data-builder="${esc(x.handle.toLowerCase())}" data-num="${x.withNumber ? 1 : 0}" data-text="${esc(text)}">
  <summary>
    <span class="c-change">${esc(x.change)}</span>
    <span class="c-result">${resultCell(x)}</span>
    ${hideTopic ? '' : `<span class="c-topic">${esc(topic ? topic.short : x.topic)}</span>`}
    ${hideBuilder ? '' : `<span class="c-builder">${avatar(b, 20)}<span>@${esc(x.handle)}</span></span>`}
    <span class="c-date">${fmtDate(x.date)}</span>
    <span class="c-src"><a href="${esc(x.url)}" target="_blank" rel="noopener">post ↗</a></span>
    <span class="c-tog" aria-hidden="true"></span>
  </summary>
  <div class="xp-more">
    ${x.quote ? `<blockquote>“${esc(x.quote)}”</blockquote>` : ''}
    <p class="xp-meta"><a href="/${esc(x.handle)}">${esc(x.builder)}</a> · ${fmtDate(x.date)} · ${ext(x.url, 'see the post ↗')}</p>
  </div>
</details>`;
}

function xpTable(rows, db, { hideBuilder = false, hideTopic = false, id = '' } = {}) {
  const cls = hideTopic ? ' grouped' : hideBuilder ? ' no-builder' : '';
  return `<div class="xps${cls}"${id ? ` id="${id}"` : ''}>
  <div class="xp-head" aria-hidden="true"><span>Change</span><span>Result</span>${hideTopic ? '' : '<span>Topic</span>'}${hideBuilder ? '' : '<span>Builder</span>'}<span>Date</span><span>Source</span><span></span></div>
  ${rows.map((x) => xpRow(x, db, { hideBuilder, hideTopic })).join('\n  ')}
</div>`;
}

// ---------- the result reel ----------
// One real result at a time in giant type: the number, what changed, who, the post.
// The first slide is this week's pick. The page script rotates the rest.
function reelText(x, db, isPick) {
  const b = db.byHandle[x.handle.toLowerCase()];
  return `<a class="reel-result" href="#x-${esc(x.id)}">${esc(x.result)}</a><span class="reel-change">${esc(x.change)}</span><span class="reel-meta">${avatar(b, 20)}<a href="/${esc(x.handle)}">@${esc(x.handle)}</a><span>${fmtDate(x.date)}</span>${ext(x.url, 'post ↗', 'reel-src')}${isPick ? '<span class="reel-pick">this week’s pick</span>' : ''}</span>`;
}
const keySize = (key) => (key.length >= 7 ? '.68' : key.length >= 6 ? '.8' : key.length >= 5 ? '.9' : '1');
function reel(db) {
  const pick = db.featured && db.featured.key ? db.featured : null;
  const items = [pick, ...db.experiments.filter((x) => x.key && x !== pick)].filter(Boolean).slice(0, 8);
  if (!items.length) return '';
  const data = items.map((x) => ({ key: x.key, k: keySize(x.key), html: reelText(x, db, x === pick) }));
  return `<div class="reel" data-reel>
    ${note('their number, their post', { cls: 'n-reel', arrowKind: 'swoop' })}
    <div class="reel-slide">
      <div class="reel-num"><span class="swipe first" style="--k:${data[0].k}">${esc(items[0].key)}</span></div>
      <div class="reel-txt">${data[0].html}</div>
    </div>
    ${items.length > 1 ? `<div class="reel-dots">${items.map((x, i) => `<button type="button" aria-label="Result ${i + 1} of ${items.length}"${i === 0 ? ' aria-current="true"' : ''}></button>`).join('')}</div>` : ''}
    <script type="application/json" data-reel-items>${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
  </div>`;
}

// ---------- the database: home and topic pages ----------
export function databasePage(db, topicSlug, assets) {
  const topic = topicSlug ? db.topics.find((t) => t.slug === topicSlug) : null;
  const rows = topic ? db.experiments.filter((x) => x.topic === topic.slug) : db.experiments;
  const n = rows.length;
  const nb = new Set(rows.map((x) => x.handle)).size;
  const path = topic ? `/experiments/${topic.slug}` : '/';
  const countLine = `${plural(n, 'experiment')} from ${plural(nb, 'builder')}`;
  const builders = db.builders.filter((b) => rows.some((x) => x.handle === b.handle));
  const tryWord = topic ? '' : 'paywall';

  const chips = [
    `<a class="chip" href="/"${!topic ? ' aria-current="page"' : ''}>All <span>${db.experiments.length}</span></a>`,
    ...db.topics.map((t) => `<a class="chip${t.count ? '' : ' empty'}" href="/experiments/${t.slug}"${topic && topic.slug === t.slug ? ' aria-current="page"' : ''}>${esc(t.name)} <span>${t.count}</span></a>`)
  ].join('');

  const head = topic
    ? `<p class="eyebrow"><a href="/">the database</a> / ${esc(topic.name.toLowerCase())}</p>
  <h1>${esc(topic.name)}. <mark>${countLine}.</mark></h1>
  <p class="sub">What builders changed on ${esc(topic.name.toLowerCase())}, what happened and the post that proves it.</p>`
    : `<p class="eyebrow">the database of what works in mobile apps</p>
  <h1>What works in mobile apps. <mark>Tested by the builders.</mark></h1>
  <p class="sub">Real experiments from mobile app builders: what they changed, what it did to revenue and the post that proves it.</p>`;

  const search = n
    ? `<div class="searchbar">
    <label class="search-box">${ICON_SEARCH}<span class="sr">Search experiments</span><input id="xp-q" type="search" name="q" placeholder="Search ${plural(n, 'experiment')}…" autocomplete="off" spellcheck="false"><kbd>/</kbd></label>
    ${tryWord ? `<button class="note n-try" type="button" data-try="${tryWord}" aria-label="Try searching ${tryWord}"><span>try “${tryWord}”</span>${arrow('swoop')}</button>` : ''}
  </div>`
    : '';

  const list = n
    ? `<section class="db" aria-label="Experiments">
  <div class="db-tools">
    <nav class="chips" aria-label="Topics">${chips}</nav>
    <div class="db-opts">
      ${builders.length > 1 ? `<label class="sel"><span class="sr">Builder</span><select data-xp-builder><option value="">All builders</option>${builders.map((b) => `<option value="${esc(b.handle.toLowerCase())}">@${esc(b.handle)}</option>`).join('')}</select></label>` : ''}
      <label class="check"><input type="checkbox" data-xp-num> With a number only</label>
      <span class="shown mono" aria-live="polite">${n} of ${n}</span>
    </div>
  </div>
  <div class="db-notes">${note('open a row for their exact words', { cls: 'n-open', arrowKind: 'down' })}</div>
  <div class="card db-card">
    ${xpTable(rows, db, { id: 'xp-list' })}
    <div class="empty-state" data-empty hidden><b>Nothing matches.</b><p>Try one word, like “ads”. Or pick a topic above.</p></div>
  </div>
  <button class="btn ghost more-btn" type="button" data-more hidden></button>
</section>`
    : `<section class="db"><nav class="chips" aria-label="Topics">${chips}</nav>
  <div class="empty-state"><b>No ${esc(topic.name.toLowerCase())} experiments yet.</b><p>2 to 3 new builders land each week. <a href="${requestUrl}" target="_blank" rel="noopener">Request one</a> who tests this.</p></div>
</section>`;

  const body = `<main>
<section class="hero center${topic ? ' sm' : ''}">
  ${head}
  ${search}
  ${!topic && n ? `<p class="proof"><a class="stack" href="/builders" aria-label="All builders">${db.builders.slice(0, 5).map((b) => avatar(b, 24)).join('')}</a><span>${plural(db.experiments.length, 'experiment')} · ${plural(db.builders.length, 'builder')}<span class="upd"> · updated ${fmtDate(db.updated)}</span></span></p>` : ''}
</section>
${!topic ? reel(db) : ''}
${list}
</main>`;

  const description = topic
    ? clip(`${countLine} on ${topic.name.toLowerCase()}: what mobile app builders changed, the result and the post that proves it.`, 160)
    : `${plural(n, 'experiment')} from ${plural(db.builders.length, 'mobile app builder')}: what they changed, what it did to revenue and the post that proves it.`;
  const title = topic ? fitTitle(`${topic.name} experiments`) : 'consumer.labs: what works in mobile apps';

  const itemList = {
    '@type': 'ItemList',
    name: topic ? `${topic.name} experiments` : 'Mobile app experiments',
    numberOfItems: n,
    itemListElement: rows.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.change, url: `${pageUrl(path)}#x-${x.id}` }))
  };
  const jsonld = topic
    ? [
        { '@context': 'https://schema.org', ...itemList },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: SITE.name, item: SITE.url + '/' },
            { '@type': 'ListItem', position: 2, name: topic.name, item: pageUrl(path) }
          ]
        }
      ]
    : [{
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: SITE.name,
        url: SITE.url + '/',
        description,
        publisher: { '@type': 'Person', name: SITE.owner, url: xUrl(SITE.ownerX) },
        hasPart: db.builders.map((b) => ({ '@type': 'ProfilePage', name: b.name, url: pageUrl(`/${b.handle}`) })),
        mainEntity: itemList
      }];

  return layout({ title, description, path, body, assets, jsonld, wide: true, noindex: !n });
}

// ---------- builders ----------
function tile(b) {
  const parts = [plural(b.apps.length, 'app'), plural(b.products.length, 'product'), plural(b.experiments.length, 'experiment')];
  const est = /estimat/i.test(b.totalNote) ? ', estimated' : '';
  return `<a class="tile" href="/${esc(b.handle)}">
  <div class="tile-head">${avatar(b, 48)}<div><b>${esc(b.name)}</b><span>@${esc(b.handle)}</span></div></div>
  <div class="tile-total"><span>${esc(b.total)}</span><small>/mo${est}</small></div>
  <p>${esc(b.teaser)}</p>
  <div class="tile-foot"><span>${parts.join(' · ')}</span><span class="go">Open →</span></div>
</a>`;
}

export function buildersPage(db, assets) {
  const n = db.builders.length;
  const body = `<main>
<section class="hero center sm">
  <p class="eyebrow">the builders</p>
  <h1>${plural(n, 'builder')}. <mark>Every number sourced.</mark></h1>
  <p class="sub">Each page shows their apps, what they earn, how they grow and every experiment they shared.</p>
</section>
<section class="tiles-wrap">
  ${note('estimated from their own posts', { cls: 'n-tiles', arrowKind: 'down' })}
  <div class="tiles">
    ${db.builders.map(tile).join('\n    ')}
    <a class="tile next" href="${requestUrl}" target="_blank" rel="noopener"><b>Who is next?</b><p>2 to 3 builders land each week. Send one who shares their numbers.</p><span class="go">Request on X ↗</span></a>
  </div>
</section>
</main>`;
  const description = `${plural(n, 'mobile app builder')} with their apps, estimated monthly revenue and ${plural(db.experiments.length, 'experiment')}. Every number links to their own post.`;
  return layout({
    title: fitTitle('Mobile app builders and their revenue'),
    description: clip(description, 160),
    path: '/builders',
    body,
    assets,
    active: 'builders',
    jsonld: [{
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Mobile app builders',
      url: pageUrl('/builders'),
      hasPart: db.builders.map((b) => ({ '@type': 'ProfilePage', name: b.name, url: pageUrl(`/${b.handle}`) }))
    }]
  });
}

function revList(items, empty) {
  if (!items.length) return `<p class="faint small">${empty}</p>`;
  return `<ul class="revs">${items.map((a) => {
    const kind = [a.category || a.kind, a.note].filter(Boolean).join(', ');
    const st = a.status ? ` · <span class="st ${esc(a.status)}">${esc(a.status)}</span>` : '';
    const rev = a.revenue
      ? (a.url ? `<a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.revenue)} ↗</a>` : esc(a.revenue))
      : '<span class="faint">Not shared yet</span>';
    return `<li><div><b>${esc(a.name)}</b><span class="meta">${esc(kind)}${st}</span></div><div class="r">${rev}${a.date ? `<small>${fmtDate(a.date)}</small>` : ''}</div></li>`;
  }).join('')}</ul>`;
}

function phase(label, p) {
  if (!p.summary) return '';
  const srcs = p.urls.map((u, i) => `<a href="${esc(u)}" target="_blank" rel="noopener">${i + 1}</a>`).join('');
  return `<div class="sec phase"><div class="lab">${label}</div><p>${esc(p.summary)}</p>${srcs ? `<span class="s">sources ${srcs}</span>` : ''}</div>`;
}

export function builderPage(db, b, assets) {
  const path = `/${b.handle}`;
  const climb = b.climb.length
    ? `<div class="sec"><div class="lab">${esc(b.climbTitle)}</div><ol class="climb">${b.climb.map((c) => `<li><span class="d">${esc(c.when)}</span><span class="v">${esc(c.value)}</span>${c.url ? ext(c.url, 'post ↗', 'src climb-src') : ''}</li>`).join('')}</ol></div>`
    : '';

  const groups = db.topics
    .map((t) => ({ t, rows: b.experiments.filter((x) => x.topic === t.slug).sort((a, c) => c.date.localeCompare(a.date)) }))
    .filter((g) => g.rows.length);
  const exps = b.experiments.length
    ? `<div class="sec xp-sec"><div class="lab">${plural(b.experiments.length, 'experiment')}, each with the source post</div>
${note('open a row for their exact words', { cls: 'n-rows', arrowKind: 'down' })}
${groups.map((g) => `<div class="xgroup"><h2 class="xgroup-h"><a href="/experiments/${g.t.slug}">${esc(g.t.name)}</a><span class="count">${g.rows.length}</span></h2>${xpTable(g.rows, db, { hideBuilder: true, hideTopic: true })}</div>`).join('\n')}
</div>`
    : '';

  const stats = b.stats.length
    ? `<div class="stats">${b.stats.map(([v, l]) => `<div class="stat"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>`
    : '';
  const estimated = /estimat/i.test(b.totalNote);

  const body = `<main class="profile">
<a class="back" href="/builders">← All builders</a>
<article class="card">
  <div class="card-head">
    ${avatar(b, 64)}
    <div class="who"><h1>${esc(b.name)}</h1><a href="${xUrl(b.handle)}" target="_blank" rel="noopener">@${esc(b.handle)} ↗</a><p>${esc(b.one)}</p></div>
    <div class="asof">as of <br>${fmtDate(b.asof)}</div>
  </div>
  <div class="total"><span class="big">${esc(b.total)}</span><div class="unit-col">${estimated ? note('our math, their posts', { cls: 'n-total', arrowKind: 'swoop' }) : ''}<span class="unit">${esc(b.totalNote)}</span></div></div>
  ${stats}
  <div class="body">
    <div class="split">
      <div class="sec"><div class="lab">mobile apps</div>${revList(b.apps, 'No apps listed yet.')}</div>
      <div class="sec"><div class="lab">products for app makers</div>${revList(b.products, 'None listed.')}</div>
    </div>
    ${climb}
    <div class="split">${phase('at the start', b.start)}${phase('now', b.now)}</div>
    ${exps}
  </div>
  <div class="card-foot"><span>Estimates built from public posts. Numbers not shared in public stay blank.</span><a href="mailto:${SITE.email}?subject=${encodeURIComponent(`Correction: @${b.handle} on consumer.labs`)}">Correct a number</a></div>
</article>
<a class="back" href="/builders">← All builders</a>
</main>`;

  const description = clip(`${b.name} (@${b.handle}): ${b.total} ${b.totalNote}. ${b.teaser} ${plural(b.experiments.length, 'experiment')} with sources.`, 160);
  return layout({
    title: fitTitle(`${b.name}: apps, revenue, experiments`),
    description,
    path,
    body,
    assets,
    active: 'builders',
    jsonld: [
      {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        url: pageUrl(path),
        dateModified: b.asof,
        mainEntity: {
          '@type': 'Person',
          name: b.name,
          alternateName: `@${b.handle}`,
          description: b.one,
          image: `https://unavatar.io/x/${b.handle}`,
          sameAs: [xUrl(b.handle)]
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE.name, item: SITE.url + '/' },
          { '@type': 'ListItem', position: 2, name: 'Builders', item: pageUrl('/builders') },
          { '@type': 'ListItem', position: 3, name: b.name, item: pageUrl(path) }
        ]
      }
    ]
  });
}

// ---------- bench ----------
export function benchPage(db, assets) {
  const total = db.builders.length;
  const affiliate = db.selection.some((t) => t.affiliateUrl) || db.mentioned.some((t) => t.affiliateUrl);
  const link = (t) => {
    if (t.affiliateUrl) return `${ext(t.affiliateUrl, `${esc(t.label || t.name)} ↗`, 'tool-link')} <span class="aff">affiliate link</span>`;
    if (t.url) return ext(t.url, `${esc(t.label || t.name)} ↗`, 'tool-link');
    return `<span class="tool-link">${esc(t.label || t.name)}</span>`;
  };

  const selection = db.selection.length
    ? `<section class="sec">
  <h2 class="lab">jeremy's selection</h2>
  <div class="tools">
    ${db.selection.map((t) => `<div class="tool"><div class="tool-top">${link(t)}<span class="tag">${esc(t.category)}</span></div><p>${esc(t.why)}</p></div>`).join('\n    ')}
  </div>
</section>`
    : '';

  const mentioned = `<section class="sec ranked-sec">
  <h2 class="lab">mentioned by builders</h2>
  ${note('ranked by how many builders use it', { cls: 'n-rank', arrowKind: 'down' })}
  <ol class="ranked">
    ${db.mentioned.map((t) => `<li class="rank">
      <div class="rank-top">
        <div>${link(t)}<span class="tag">${esc(t.category)}</span>${t.inSelection ? '<span class="tag mark-tag">in Jeremy\'s selection</span>' : ''}</div>
        <span class="used"><b>used by ${t.builders.length}</b> of ${plural(total, 'builder')}</span>
      </div>
      <ul class="quotes">${t.quotes.map((q) => `<li>${q.quote ? `<blockquote>“${esc(q.quote)}”</blockquote>` : ''}<span class="xp-meta"><a href="/${esc(q.handle)}">@${esc(q.handle)}</a> · ${ext(q.url, 'see the post ↗')}</span></li>`).join('')}</ul>
    </li>`).join('\n    ')}
  </ol>
</section>`;

  const body = `<main>
<section class="hero center sm">
  <p class="eyebrow">the bench</p>
  <h1>The tools behind the apps. <mark>Named by the builders.</mark></h1>
  <p class="sub">${plural(db.toolCount, 'tool')} in 2 lists. First, the stack Jeremy builds with. Then every tool a builder names in public.</p>
</section>
${selection}
${mentioned}
${affiliate ? '<p class="fine">Links marked "affiliate link" pay consumer.labs a share. Your price stays the same.</p>' : ''}
</main>`;

  const description = `${plural(db.toolCount, 'tool')} mobile app builders use for payments, analytics, ads and AI. Ranked by how many builders name them, with their own words.`;
  return layout({
    title: fitTitle('The Bench: tools mobile app builders use'),
    description: clip(description, 160),
    path: '/bench',
    body,
    assets,
    active: 'bench',
    jsonld: [{
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Tools mobile app builders use',
      numberOfItems: db.mentioned.length + db.selection.length,
      itemListElement: [...db.selection, ...db.mentioned].map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'SoftwareApplication', name: t.label || t.name, applicationCategory: t.category, ...(t.url ? { url: t.url } : {}) }
      }))
    }]
  });
}

// ---------- mcp ----------
export function mcpPage(db, assets) {
  const endpoint = `${SITE.url}/mcp`;
  const code = (s) => `<pre class="code"><code>${esc(s)}</code></pre>`;
  const first = db.builders[0] ? db.builders[0].handle : 'frederickjames';
  const body = `<main>
<section class="hero center sm">
  <p class="eyebrow">the MCP</p>
  <h1>Ask Claude what works. <mark>Get cited experiments.</mark></h1>
  <p class="sub">Add this link to Claude, Cursor or ChatGPT. Then ask “what works for paywalls?”. Each answer names the builder and links the post.</p>
  <div class="searchbar">
    <div class="search-box copy-box"><code id="mcp-url">${endpoint}</code><button class="btn sm" type="button" data-copy="#mcp-url">Copy</button></div>
    ${note('paste this in Claude', { cls: 'n-try', arrowKind: 'swoop' })}
  </div>
  <p class="proof"><span>free · read-only · ${plural(db.experiments.length, 'experiment')} inside</span></p>
</section>
<section class="sec">
  <h2 class="lab">add it in 1 minute</h2>
  <div class="tools steps">
    <div class="tool"><div class="tool-top"><b>Claude</b><span class="tag">web and desktop</span></div><p>Open Settings, then Connectors. Click “Add custom connector”, name it consumer.labs and paste the link.</p></div>
    <div class="tool"><div class="tool-top"><b>Claude Code</b><span class="tag">terminal</span></div><p>Run this once:</p>${code(`claude mcp add --transport http consumerlabs ${endpoint}`)}</div>
    <div class="tool"><div class="tool-top"><b>Cursor</b><span class="tag">editor</span></div><p>Add this to <code>~/.cursor/mcp.json</code>:</p>${code(`{\n  "mcpServers": {\n    "consumerlabs": { "url": "${endpoint}" }\n  }\n}`)}</div>
    <div class="tool"><div class="tool-top"><b>ChatGPT</b><span class="tag">developer mode</span></div><p>Turn on Developer mode in Settings, Apps and Connectors, Advanced. Click Create, paste the link and pick “No authentication”.</p></div>
  </div>
</section>
<section class="sec">
  <h2 class="lab">then ask</h2>
  <ul class="asks">
    <li>${arrow('down', 'bullet')}“What works for paywalls? Cite the posts.”</li>
    <li>${arrow('down', 'bullet')}“What did @${esc(first)} test on onboarding?”</li>
    <li>${arrow('down', 'bullet')}“Show me ad experiments that shared a number.”</li>
    <li>${arrow('down', 'bullet')}“Which payment tools do app builders use?”</li>
  </ul>
</section>
<section class="sec">
  <h2 class="lab">the 4 tools inside</h2>
  <ul class="fn-list">
    <li><code>search_experiments(query, topic?, with_number?)</code><span>Finds experiments by words, topic or “with a number only”. Returns the change, result, quote, builder and post link.</span></li>
    <li><code>get_builder(handle)</code><span>One builder: apps, products, revenue posts, the climb and every experiment.</span></li>
    <li><code>list_topics()</code><span>The ${db.topics.length} topics with experiment and builder counts.</span></li>
    <li><code>list_tools(category?)</code><span>Tools builders name, ranked by builder count, with their quotes and posts.</span></li>
  </ul>
</section>
</main>`;

  return layout({
    title: 'consumer.labs MCP: ask Claude what works in apps',
    description: 'Add the consumer.labs MCP to Claude, Cursor or ChatGPT. Ask what works for paywalls, onboarding or ads and get cited experiments.',
    path: '/mcp',
    body,
    assets,
    active: 'mcp',
    jsonld: [{
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'consumer.labs MCP',
      url: endpoint,
      description: 'A free, read-only MCP server with every consumer.labs experiment, each cited with the builder and the source post.'
    }]
  });
}

// ---------- lab notes ----------
export function labNotesPage(db, assets) {
  const body = `<main>
<section class="hero center" id="lab-notes">
  <p class="eyebrow">lab notes, the newsletter</p>
  <h1>1 builder. 3 experiments. <mark>Every week.</mark></h1>
  <p class="sub">One email with a builder's numbers and three experiments you can copy on Monday. Each claim links to the post that proves it.</p>
  <div class="searchbar">
    <form class="search-box signup" action="/api/subscribe" method="post">
      <label class="sr" for="email">Email</label>
      <input id="email" type="email" name="email" required placeholder="you@email.com" autocomplete="email">
      <input class="hp" type="text" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">
      <input type="hidden" name="source" value="lab-notes">
      <button class="btn" type="submit">Get Lab Notes</button>
    </form>
    ${note('free. 1 email a week.', { cls: 'n-try', arrowKind: 'swoop' })}
  </div>
  <p class="form-msg" role="status" aria-live="polite"></p>
</section>
<section class="issue" aria-label="What is in an issue">
  <div class="issue-item"><b>1</b><span>builder: their apps, their revenue and how they grow</span></div>
  <div class="issue-item"><b>3</b><span>experiments: the change and what it did</span></div>
  <div class="issue-item"><b>${db.experiments.length}</b><span>experiments in the database to pick from so far</span></div>
</section>
</main>`;
  return layout({
    title: fitTitle('Lab Notes: weekly mobile app experiments'),
    description: 'Lab Notes: one mobile app builder and three experiments every week. What they changed, what it did to revenue and the post that proves it.',
    path: '/lab-notes',
    body,
    assets,
    active: 'notes',
    footerSignup: false
  });
}

export function notFoundPage(db, assets) {
  const body = `<main>
<section class="hero center">
  <p class="eyebrow">404</p>
  <h1>This page left the lab. <mark>${plural(db.experiments.length, 'experiment')} stayed.</mark></h1>
  <p class="sub">The link may be old, or the builder may have asked us to remove it.</p>
  <div class="ctas"><a class="btn" href="/">Search the experiments</a></div>
</section>
</main>`;
  return layout({ title: 'Page not found | consumer.labs', description: 'This consumer.labs page does not exist. Browse the experiments from mobile app builders instead.', path: '/404', body, assets, noindex: true });
}

// ---------- seo helpers ----------
function fitTitle(t) {
  const full = `${t} | consumer.labs`;
  return full.length <= 60 ? full : t;
}

function clip(s, max) {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.:;]$/, '') + '…';
}
