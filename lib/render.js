// HTML templates for every page. Pure functions: data in, HTML string out.
// Shared by the build script and the MCP function (which serves /mcp to
// browsers), so it must stay free of dependencies and file access.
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
const initials = (name) =>
  String(name || '?').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

function avatar(b, size = 48) {
  const fb = esc(`<div class="av fallback" style="width:${size}px;height:${size}px">${initials(b.name)}</div>`);
  return `<img class="av" src="https://unavatar.io/x/${esc(b.handle)}?fallback=false" alt="${esc(b.name)}" width="${size}" height="${size}" loading="lazy" onerror="this.outerHTML='${fb.replace(/'/g, '&#39;')}'">`;
}

const ldJson = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

// ---------- layout ----------
const NAV = [
  ['/experiments', 'Experiments', 'experiments'],
  ['/bench', 'Bench', 'bench'],
  ['/mcp', 'MCP', 'mcp'],
  ['/lab-notes', 'Lab Notes', 'notes']
];

export function layout({ title, description, path, body, jsonld = [], noindex = false, active = '', assets = {}, wide = false }) {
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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="${css}">
${jsonld.map(ldJson).join('\n')}
<script src="${js}" defer></script>
</head>
<body>
<div class="wrap${wide ? ' wide' : ''}">
<header class="top">
  <a class="brand" href="/">consumer<i>.</i>labs</a>
  <nav class="nav" aria-label="Main">${nav}</nav>
</header>
${body}
<footer class="foot">
  <div class="foot-row">
    <a class="brand" href="/">consumer<i>.</i>labs</a>
    <nav class="foot-nav" aria-label="Footer"><a href="/">Builders</a><a href="/experiments">Experiments</a><a href="/bench">Bench</a><a href="/mcp">MCP</a><a href="/lab-notes">Lab Notes</a></nav>
  </div>
  <p class="note">Every figure comes from a public post, linked on its line. Totals marked "estimated" are added up by consumer.labs. Builders can correct or remove a number at <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
  <p class="note">Made by <a href="${xUrl(SITE.ownerX)}" target="_blank" rel="noopener">@${SITE.ownerX}</a>, who builds mobile apps with content creators.</p>
</footer>
</div>
</body>
</html>
`;
}

// ---------- shared blocks ----------
function resultCell(x) {
  if (!x.result) return '<span class="faint">Not shared</span>';
  return x.withNumber ? `<b>${esc(x.result)}</b>` : esc(x.result);
}

function xpRow(x, { hideBuilder = false, hideTopic = false } = {}) {
  const topic = TOPIC_BY_SLUG[x.topic];
  const text = [x.change, x.result, x.quote, x.builder, x.handle, topic && topic.name].join(' ').toLowerCase();
  return `<details class="xp" id="x-${esc(x.id)}" data-topic="${esc(x.topic)}" data-builder="${esc(x.handle.toLowerCase())}" data-num="${x.withNumber ? 1 : 0}" data-text="${esc(text)}">
  <summary>
    <span class="c-change">${esc(x.change)}</span>
    <span class="c-result">${resultCell(x)}</span>
    ${hideTopic ? '' : `<span class="c-topic">${esc(topic ? topic.short : x.topic)}</span>`}
    ${hideBuilder ? '' : `<span class="c-builder">@${esc(x.handle)}</span>`}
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

function xpTable(rows, { hideBuilder = false, hideTopic = false, id = '' } = {}) {
  const cls = hideTopic ? ' grouped' : hideBuilder ? ' no-builder' : '';
  return `<div class="xps${cls}"${id ? ` id="${id}"` : ''}>
  <div class="xp-head" aria-hidden="true"><span>Change</span><span>Result</span>${hideTopic ? '' : '<span>Topic</span>'}${hideBuilder ? '' : '<span>Builder</span>'}<span>Date</span><span>Source</span><span></span></div>
  ${rows.map((x) => xpRow(x, { hideBuilder, hideTopic })).join('\n  ')}
</div>`;
}

function tile(b) {
  const parts = [plural(b.apps.length, 'app'), plural(b.products.length, 'product'), plural(b.experiments.length, 'experiment')];
  const est = /estimat/i.test(b.totalNote) ? ', estimated' : '';
  return `<a class="tile" href="/${esc(b.handle)}">
  <div class="tile-head">${avatar(b, 48)}<div><b>${esc(b.name)}</b><span>@${esc(b.handle)}</span></div></div>
  <div class="tile-total">${esc(b.total)}<small>/mo${est}</small></div>
  <p>${esc(b.teaser)}</p>
  <div class="tile-foot"><span>${parts.join(' · ')}</span><span class="go">Open →</span></div>
</a>`;
}

export function signup(source, { title = '1 builder and 3 experiments. Every week.', id = 'lab-notes' } = {}) {
  return `<section class="news" id="${id}">
  <div class="news-copy">
    <div class="lab">lab notes</div>
    <h3>${title}</h3>
    <p>Lab Notes sends one builder's numbers and three experiments you can copy. Each one links to the source post.</p>
  </div>
  <form class="signup" action="/api/subscribe" method="post">
    <label class="sr" for="email-${id}">Email</label>
    <input id="email-${id}" type="email" name="email" required placeholder="you@email.com" autocomplete="email">
    <input class="hp" type="text" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">
    <input type="hidden" name="source" value="${esc(source)}">
    <button class="btn" type="submit">Get Lab Notes</button>
    <p class="form-msg" role="status" aria-live="polite"></p>
  </form>
</section>`;
}

function requestBuilder() {
  return `<section class="request" id="request">
  <div>
    <div class="lab">request a builder</div>
    <h3>Know a builder who shares their numbers?</h3>
    <p>Send their X handle. The request goes to <a href="${xUrl(SITE.ownerX)}" target="_blank" rel="noopener">@${SITE.ownerX}</a> as a post you can edit.</p>
  </div>
  <form class="req" data-to="${SITE.ownerX}" action="${xUrl(SITE.ownerX)}" method="get" target="_blank">
    <label class="sr" for="req-handle">Builder's X handle</label>
    <input id="req-handle" name="handle" required placeholder="@handle" autocomplete="off" spellcheck="false">
    <button class="btn ghost" type="submit">Request on X ↗</button>
  </form>
</section>`;
}

function counters(items) {
  return `<div class="counters">${items.map(([v, l, cls]) => `<div class="counter${cls ? ` ${cls}` : ''}"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>`;
}

// ---------- pages ----------
export function homePage(db, assets) {
  const n = db.experiments.length;
  const nb = db.builders.length;
  const f = db.featured;
  const fb = f && db.byHandle[f.handle.toLowerCase()];
  const description = `${plural(n, 'experiment')} from ${plural(nb, 'mobile app builder')}: what they changed, what it did to revenue and the post that proves it.`;
  const featured = f
    ? `<section class="sec">
  <div class="lab">this week's experiment</div>
  <article class="card feature">
    <div class="feature-top"><a class="tag" href="/experiments/${esc(f.topic)}">${esc(TOPIC_BY_SLUG[f.topic].name)}</a><span class="mono">${fmtDate(f.date)}</span></div>
    <p class="feature-k">The change</p>
    <h2>${esc(f.change)}</h2>
    <p class="feature-k">The result</p>
    <p class="feature-result">${f.result ? `<mark>${esc(f.result)}</mark>` : '<span class="faint">Not shared</span>'}</p>
    ${f.quote ? `<blockquote>“${esc(f.quote)}”</blockquote>` : ''}
    <div class="feature-foot">
      <a class="who-mini" href="/${esc(f.handle)}">${avatar(fb, 36)}<span><b>${esc(f.builder)}</b><small>@${esc(f.handle)}</small></span></a>
      ${ext(f.url, 'see the post ↗', 'btn ghost sm')}
    </div>
  </article>
</section>`
    : '';

  const body = `<main>
<section class="hero">
  <div class="lab">the database of what works in mobile apps</div>
  <h1>What works in mobile apps. <mark>Tested by the builders.</mark></h1>
  <p class="sub">Real experiments from mobile app builders: what they changed, what it did to revenue and the post that proves it.</p>
  <div class="ctas"><a class="btn" href="/experiments">Browse the experiments</a><a class="btn ghost" href="#lab-notes">Get Lab Notes</a></div>
</section>
${counters([[nb, nb === 1 ? 'builder' : 'builders'], [n, n === 1 ? 'experiment' : 'experiments'], [db.toolCount, db.toolCount === 1 ? 'tool' : 'tools'], [fmtDate(db.updated), 'last update', 'date']])}
${featured}
<section class="sec">
  <h2 class="lab">the builders</h2>
  <div class="tiles">
    ${db.builders.map(tile).join('\n    ')}
    <a class="tile next" href="#request"><b>Next builder in progress.</b><p>2 to 3 new builders land each week. Tell us who to add next.</p></a>
  </div>
</section>
<section class="sec">
  <div class="lab-row"><h2 class="lab">newest experiments</h2><a class="more" href="/experiments">All ${n} →</a></div>
  ${xpTable(db.experiments.slice(0, 6))}
</section>
${requestBuilder()}
${signup('home')}
</main>`;

  return layout({
    title: 'consumer.labs: what works in mobile apps',
    description,
    path: '/',
    body,
    assets,
    jsonld: [{
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: SITE.name,
      url: SITE.url + '/',
      description,
      publisher: { '@type': 'Person', name: SITE.owner, url: xUrl(SITE.ownerX) },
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
    ? `<div class="sec"><div class="lab">${plural(b.experiments.length, 'experiment')}, each with the source post</div>
${groups.map((g) => `<div class="xgroup"><h3 class="xgroup-h"><a href="/experiments/${g.t.slug}">${esc(g.t.name)}</a><span class="count">${g.rows.length}</span></h3>${xpTable(g.rows, { hideBuilder: true, hideTopic: true })}</div>`).join('\n')}
</div>`
    : '';

  const stats = b.stats.length
    ? `<div class="stats">${b.stats.map(([v, l]) => `<div class="stat"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>`
    : '';

  const body = `<main class="profile">
<a class="back" href="/">← All builders</a>
<article class="card">
  <div class="card-head">
    ${avatar(b, 64)}
    <div class="who"><h1>${esc(b.name)}</h1><a href="${xUrl(b.handle)}" target="_blank" rel="noopener">@${esc(b.handle)} ↗</a><p>${esc(b.one)}</p></div>
    <div class="asof">as of<br>${fmtDate(b.asof)}</div>
  </div>
  <div class="total"><span class="big">${esc(b.total)}</span><span class="unit">${esc(b.totalNote)}</span></div>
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
${signup(`builder:${b.handle}`)}
<a class="back" href="/">← All builders</a>
</main>`;

  const description = clip(`${b.name} (@${b.handle}): ${b.total} ${b.totalNote}. ${b.teaser} ${plural(b.experiments.length, 'experiment')} with sources.`, 160);
  return layout({
    title: fitTitle(`${b.name}: apps, revenue, experiments`),
    description,
    path,
    body,
    assets,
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
          { '@type': 'ListItem', position: 2, name: b.name, item: pageUrl(path) }
        ]
      }
    ]
  });
}

export function experimentsPage(db, topicSlug, assets) {
  const topic = topicSlug ? db.topics.find((t) => t.slug === topicSlug) : null;
  const rows = topic ? db.experiments.filter((x) => x.topic === topic.slug) : db.experiments;
  const nb = new Set(rows.map((x) => x.handle)).size;
  const path = topic ? `/experiments/${topic.slug}` : '/experiments';
  const countLine = `${plural(rows.length, 'experiment')} from ${plural(nb, 'builder')}`;
  const builders = db.builders.filter((b) => rows.some((x) => x.handle === b.handle));

  const chips = [
    `<a class="chip" href="/experiments"${!topic ? ' aria-current="page"' : ''}>All <span>${db.experiments.length}</span></a>`,
    ...db.topics.map((t) => `<a class="chip${t.count ? '' : ' empty'}" href="/experiments/${t.slug}"${topic && topic.slug === t.slug ? ' aria-current="page"' : ''}>${esc(t.name)} <span>${t.count}</span></a>`)
  ].join('');

  const hero = topic
    ? `<div class="lab"><a href="/experiments">the database</a> / ${esc(topic.name.toLowerCase())}</div>
  <h1>${esc(topic.name)}. <mark>${countLine}.</mark></h1>
  <p class="sub">What builders changed on ${esc(topic.name.toLowerCase())}, what happened and the post that proves it. Open a row to read their exact words.</p>`
    : `<div class="lab">the database</div>
  <h1>What builders tested. <mark>And what happened.</mark></h1>
  <p class="sub">${countLine}. Each row links to the post. Open a row to read their exact words.</p>`;

  const table = rows.length
    ? xpTable(rows, { id: 'xp-list' })
    : `<div class="empty-state"><b>No ${esc(topic.name.toLowerCase())} experiments yet.</b><p>New builders land each week. <a href="/#request">Request one</a> who tests this.</p></div>`;

  const body = `<main>
<section class="hero sm">
  ${hero}
</section>
<nav class="chips" aria-label="Topics">${chips}</nav>
${rows.length ? `<div class="filters" data-filters>
  <label class="search"><span class="sr">Search</span><input type="search" name="q" placeholder="Search a change or result, like “lifetime”" autocomplete="off"></label>
  <label class="sel"><span class="sr">Builder</span><select name="builder"><option value="">All builders</option>${builders.map((b) => `<option value="${esc(b.handle.toLowerCase())}">@${esc(b.handle)}</option>`).join('')}</select></label>
  <label class="check"><input type="checkbox" name="num"> With a number only</label>
  <span class="shown mono" aria-live="polite">${rows.length} of ${rows.length}</span>
</div>` : ''}
${table}
<div class="empty-state" data-empty hidden><b>Nothing matches.</b><p>Clear the search or pick another topic.</p></div>
${signup(topic ? `topic:${topic.slug}` : 'experiments')}
</main>`;

  const description = topic
    ? clip(`${countLine} on ${topic.name.toLowerCase()}: what mobile app builders changed, the result and the post that proves it.`, 160)
    : clip(`${countLine}: what mobile app builders changed on paywalls, onboarding, ads and more, with the result and the source post.`, 160);
  const title = topic ? fitTitle(`${topic.name} experiments`) : fitTitle('Mobile app experiments database');

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: topic ? `${topic.name} experiments` : 'Mobile app experiments',
    numberOfItems: rows.length,
    itemListElement: rows.map((x, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: x.change,
      url: `${pageUrl(path)}#x-${x.id}`
    }))
  };
  const jsonld = [itemList];
  if (topic) {
    jsonld.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: SITE.name, item: SITE.url + '/' },
        { '@type': 'ListItem', position: 2, name: 'Experiments', item: pageUrl('/experiments') },
        { '@type': 'ListItem', position: 3, name: topic.name, item: pageUrl(path) }
      ]
    });
  }

  return layout({ title, description, path, body, assets, jsonld, active: 'experiments', wide: true, noindex: !rows.length });
}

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

  const mentioned = `<section class="sec">
  <h2 class="lab">mentioned by builders</h2>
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
<section class="hero sm">
  <div class="lab">the bench</div>
  <h1>The tools behind the apps. <mark>Named by the builders.</mark></h1>
  <p class="sub">${plural(db.toolCount, 'tool')} in 2 lists. First, the stack Jeremy builds with. Then every tool a builder names in public, ranked by how many of them use it.</p>
</section>
${selection}
${mentioned}
${affiliate ? '<p class="note">Links marked "affiliate link" pay consumer.labs a share. Your price stays the same.</p>' : ''}
${signup('bench')}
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

export function mcpPage(db, assets) {
  const endpoint = `${SITE.url}/mcp`;
  const code = (s) => `<pre class="code"><code>${esc(s)}</code></pre>`;
  const body = `<main>
<section class="hero sm">
  <div class="lab">the MCP</div>
  <h1>Ask Claude what works. <mark>Get cited experiments.</mark></h1>
  <p class="sub">Add consumer.labs to Claude, Cursor or ChatGPT. Then ask “what works for paywalls?” and get ${plural(db.experiments.length, 'experiment')} to pick from, each with the builder and the post.</p>
</section>
<section class="sec">
  <div class="lab">the server url</div>
  <div class="copy-box"><code id="mcp-url">${endpoint}</code><button class="btn sm" type="button" data-copy="#mcp-url">Copy</button></div>
  <p class="small muted">Free and read-only. Streamable HTTP. Sign-in stays off.</p>
</section>
<section class="sec">
  <h2 class="lab">add it in 1 minute</h2>
  <div class="tools steps">
    <div class="tool"><div class="tool-top"><b>Claude</b><span class="tag">web and desktop</span></div><p>Open Settings, then Connectors. Click “Add custom connector”, name it consumer.labs and paste the url.</p></div>
    <div class="tool"><div class="tool-top"><b>Claude Code</b><span class="tag">terminal</span></div><p>Run this once:</p>${code(`claude mcp add --transport http consumerlabs ${endpoint}`)}</div>
    <div class="tool"><div class="tool-top"><b>Cursor</b><span class="tag">editor</span></div><p>Add this to <code>~/.cursor/mcp.json</code>:</p>${code(`{\n  "mcpServers": {\n    "consumerlabs": { "url": "${endpoint}" }\n  }\n}`)}</div>
    <div class="tool"><div class="tool-top"><b>ChatGPT</b><span class="tag">developer mode</span></div><p>Turn on Developer mode in Settings, Apps and Connectors, Advanced. Click Create, paste the url and pick “No authentication”.</p></div>
  </div>
</section>
<section class="sec">
  <h2 class="lab">4 tools</h2>
  <ul class="fn-list">
    <li><code>search_experiments(query, topic?, with_number?)</code><span>Finds experiments by words, topic or “with a number only”. Returns the change, result, quote, builder and post url.</span></li>
    <li><code>get_builder(handle)</code><span>One builder: apps, products, revenue posts, the climb and every experiment.</span></li>
    <li><code>list_topics()</code><span>The ${db.topics.length} topics with experiment and builder counts.</span></li>
    <li><code>list_tools(category?)</code><span>Tools builders name, ranked by builder count, with their quotes and posts.</span></li>
  </ul>
</section>
<section class="sec">
  <h2 class="lab">try asking</h2>
  <ul class="asks">
    <li>“What works for paywalls? Cite the posts.”</li>
    <li>“What did @${esc(db.builders[0] ? db.builders[0].handle : 'frederickjames')} test on onboarding?”</li>
    <li>“Show me ad experiments that shared a number.”</li>
    <li>“Which payment tools do app builders use?”</li>
  </ul>
</section>
${signup('mcp')}
</main>`;

  return layout({
    title: 'consumer.labs MCP: ask Claude what works in apps',
    description: `Add the consumer.labs MCP to Claude, Cursor or ChatGPT. Ask what works for paywalls, onboarding or ads and get cited experiments.`,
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

export function labNotesPage(db, assets) {
  const body = `<main>
<section class="hero sm">
  <div class="lab">lab notes, the newsletter</div>
  <h1>1 builder. 3 experiments. <mark>Every week.</mark></h1>
  <p class="sub">One email a week with a builder's numbers and three experiments you can copy on Monday. Each claim links to the post that proves it.</p>
</section>
<div class="counters three">
  <div class="counter"><b>1</b><span>builder: apps, revenue and how they grow</span></div>
  <div class="counter"><b>3</b><span>experiments: the change and what it did</span></div>
  <div class="counter"><b>${db.experiments.length}</b><span>experiments in the database so far</span></div>
</div>
${signup('lab-notes', { title: 'Get the next issue.', id: 'lab-notes' })}
</main>`;
  return layout({
    title: fitTitle('Lab Notes: weekly mobile app experiments'),
    description: 'Lab Notes: one mobile app builder and three experiments every week. What they changed, what it did to revenue and the post that proves it.',
    path: '/lab-notes',
    body,
    assets,
    active: 'notes'
  });
}

export function notFoundPage(db, assets) {
  const body = `<main>
<section class="hero sm">
  <div class="lab">404</div>
  <h1>This page left the lab. <mark>${plural(db.experiments.length, 'experiment')} stayed.</mark></h1>
  <p class="sub">The link may be old, or the builder may have asked us to remove it.</p>
  <div class="ctas"><a class="btn" href="/experiments">Browse the experiments</a><a class="btn ghost" href="/">See the builders</a></div>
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
