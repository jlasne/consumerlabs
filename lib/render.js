// HTML templates. Pure functions: data in, HTML string out.
// Shared by the build script and the MCP function (which serves /mcp to
// browsers), so it must stay free of dependencies and file access.
//
// AI first. The home page is an ask box: the answer comes from the lessons,
// each claim cited. The list of lessons and builders is the search below it.
//   /          ask, then search the lessons. Follow-ups and all lessons open with an email.
//   /<handle>  one builder. Their lessons open with an email.
//   /mcp       the MCP and the audit prompt. They open with an email.
//
// The lock is soft: the lessons sit in the HTML (search engines read them)
// and the page script blurs them until the visitor has signed up once.
import { SITE, fmtDate } from './data.js';
import { TOPIC_BY_SLUG } from './topics.js';
import { AUDIT_TEMPLATE } from './audit.js';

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

// Tells search engines the blurred part is gated, not hidden text.
const gated = { isAccessibleForFree: false, hasPart: { '@type': 'WebPageElement', isAccessibleForFree: false, cssSelector: '.locked-rows' } };

// ---------- handwritten notes ----------
const ARROWS = {
  swoop: { vb: '0 0 64 46', d: ['M59 3 C 58 19, 45 32, 9 35', 'M9 35 l 12 -9', 'M9 35 l 13 6'] },
  down: { vb: '0 0 28 44', d: ['M15 2 C 21 14, 7 23, 13 40', 'M13 40 l -8 -8', 'M13 40 l 8 -9'] }
};
function arrow(kind) {
  const a = ARROWS[kind];
  return `<svg class="arrow ${kind}" viewBox="${a.vb}" aria-hidden="true" focusable="false">${a.d.map((d, i) => `<path class="draw d${i}" pathLength="1" d="${d}"/>`).join('')}</svg>`;
}
const note = (text, { cls = '', arrowKind = '' } = {}) =>
  `<span class="note${cls ? ` ${cls}` : ''}" aria-hidden="true"><span>${text}</span>${arrowKind ? arrow(arrowKind) : ''}</span>`;

const LOGO = '<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14"/><path d="M38.5 40.6c-1.7 1.6-3.9 2.5-6.6 2.5-6 0-10.2-4.4-10.2-11.1S25.9 20.9 32 20.9c2.6 0 4.8.8 6.4 2.4"/><circle cx="46" cy="41" r="4.5"/></svg>';

// ---------- the email form: the one action of the site ----------
function joinForm({ id, source, back, button, big = false }) {
  return `<form class="join${big ? ' big' : ''}" action="/api/subscribe" method="post">
  <label class="sr" for="${id}">Email</label>
  <input id="${id}" type="email" name="email" required placeholder="you@email.com" autocomplete="email">
  <input class="hp" type="text" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">
  <input type="hidden" name="source" value="${esc(source)}">
  <input type="hidden" name="back" value="${esc(back)}">
  <button class="btn" type="submit">${button}</button>
</form>
<p class="form-msg" role="status" aria-live="polite"></p>`;
}

// ---------- layout ----------
export function layout({ title, description, path, body, jsonld = [], noindex = false, active = '', assets = {} }) {
  const url = pageUrl(path);
  const css = `/styles.css${assets.css ? `?v=${assets.css}` : ''}`;
  const js = `/app.js${assets.js ? `?v=${assets.js}` : ''}`;
  const og = `${SITE.url}/og.png`;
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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Geist+Mono:wght@400;500&family=Inter:wght@400;500;600;700;800&display=swap">
<script>try{document.documentElement.className='js'+(localStorage.getItem('cl_unlocked')?' unlocked':'')}catch(e){document.documentElement.className='js'}</script>
<link rel="stylesheet" href="${css}">
${jsonld.map(ldJson).join('\n')}
<script src="${js}" defer></script>
</head>
<body>
<div class="paper" aria-hidden="true"></div>
<div class="wrap">
<header class="top">
  <a class="brand" href="/" aria-label="consumer.labs home">${LOGO}<span>consumer<i>.</i>labs</span></a>
  <nav class="nav" aria-label="Main"><a href="/mcp"${active === 'mcp' ? ' aria-current="page"' : ''}>MCP</a><a class="btn sm locked-only" href="/#join">Get Lab Notes</a><a class="btn sm unlocked-only" href="/#ask">Ask the AI</a></nav>
</header>
${body}
<footer class="foot">
  <div class="foot-row">
    <a class="brand" href="/">${LOGO}<span>consumer<i>.</i>labs</span></a>
    <nav class="foot-nav" aria-label="Footer"><a href="/#ask">Ask</a><a href="/#lessons">Lessons</a><a href="/#builders">Builders</a><a href="/mcp">MCP</a><a href="${requestUrl}" target="_blank" rel="noopener">Request a builder ↗</a></nav>
  </div>
  <p class="fine">Every figure comes from a public post, linked on its line. Totals marked "estimated" are added up by consumer.labs. Builders can correct or remove a number at <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
  <p class="fine">Made by <a href="${xUrl(SITE.ownerX)}" target="_blank" rel="noopener">@${SITE.ownerX}</a>, who builds mobile apps with content creators.</p>
</footer>
</div>
</body>
</html>
`;
}

// ---------- lesson rows ----------
function resultCell(x) {
  if (!x.result) return '<span class="faint">Not shared</span>';
  const i = x.key ? x.result.indexOf(x.key) : -1;
  if (i < 0) return esc(x.result);
  return `<b>${esc(x.result.slice(0, i))}<mark class="key">${esc(x.key)}</mark>${esc(x.result.slice(i + x.key.length))}</b>`;
}

function row(x, db, { hideBuilder = false, hideTopic = false } = {}) {
  const topic = TOPIC_BY_SLUG[x.topic];
  const b = db.byHandle[x.handle.toLowerCase()];
  const text = [x.change, x.result, x.quote, x.builder, x.handle, topic && topic.name].join(' ').toLowerCase();
  return `<details class="xp" id="x-${esc(x.id)}" data-text="${esc(text)}">
  <summary>
    <span class="c-change">${hideTopic ? '' : `<small>${esc(topic ? topic.name : x.topic)}</small>`}${esc(x.change)}</span>
    <span class="c-result">${resultCell(x)}</span>
    ${hideBuilder ? '' : `<span class="c-builder">${avatar(b, 20)}<span>@${esc(x.handle)}</span></span>`}
    <span class="c-date">${fmtDate(x.date)}</span>
    <span class="c-tog" aria-hidden="true"></span>
  </summary>
  <div class="xp-more">
    ${x.quote ? `<blockquote>“${esc(x.quote)}”</blockquote>` : ''}
    <p class="xp-meta"><a href="/${esc(x.handle)}">${esc(x.builder)}</a> · ${fmtDate(x.date)} · ${ext(x.url, 'see the post ↗')}</p>
  </div>
</details>`;
}

const rowsHtml = (rows, db, opts) => rows.map((x) => row(x, db, opts)).join('\n');

// A blurred block with the email card on top. Unlocked visitors see the rows.
function lockedBlock({ rowsInner, title, text, id, source, back, button }) {
  return `<div class="locked">
  <div class="locked-rows">${rowsInner}</div>
  <div class="lock-card">
    <b>${title}</b>
    <p>${text}</p>
    ${joinForm({ id, source, back, button })}
  </div>
</div>`;
}

function tile(b) {
  const parts = [plural(b.apps.length, 'app'), plural(b.products.length, 'product'), plural(b.experiments.length, 'experiment')];
  const est = /estimat/i.test(b.totalNote) ? ', estimated' : '';
  return `<a class="tile" href="/${esc(b.handle)}" data-text="${esc([b.name, b.handle, b.teaser, b.one].join(' ').toLowerCase())}">
  <div class="tile-head">${avatar(b, 48)}<div><b>${esc(b.name)}</b><span>@${esc(b.handle)}</span></div></div>
  <div class="tile-total"><span>${esc(b.total)}</span><small>/mo${est}</small></div>
  <p>${esc(b.teaser)}</p>
  <div class="tile-foot"><span>${parts.join(' · ')}</span><span class="go">Open →</span></div>
</a>`;
}

// ---------- home: ask first, then search ----------
const FREE_ROWS = 3;
const AUDIT_STARTER = 'Audit my app.\nWhat it does: \nPrice: \nNow (downloads and revenue a month): \nUsers come from: ';

export function homePage(db, assets) {
  const n = db.experiments.length;
  const nb = db.builders.length;
  // This week's pick first, then the rest (results with a number come first).
  const pick = db.featured;
  const rows = pick ? [pick, ...db.experiments.filter((x) => x !== pick)] : db.experiments;
  const free = rows.slice(0, FREE_ROWS);
  const rest = rows.slice(FREE_ROWS);
  // The browser turns an answer's [n] into a source card with this list.
  // Same order as the AI's numbering: db.experiments.
  const lessons = db.experiments.map((x) => ({
    id: x.id, c: x.change, r: x.result, k: x.key, h: x.handle, d: fmtDate(x.date), u: x.url,
    t: TOPIC_BY_SLUG[x.topic] ? TOPIC_BY_SLUG[x.topic].short : x.topic
  }));

  const t = db.totals;
  const stat = (v, l) => `<div class="stat-cell"><b>${esc(v)}</b><span>${l}</span></div>`;

  const body = `<main>
<section class="hero" id="join">
  <p class="eyebrow">lab notes · free, every week</p>
  <h1>What works in mobile apps. <mark>Tested by the builders.</mark></h1>
  <p class="sub">Every week, 1 builder and 3 experiments in your inbox: what they changed, what it did to revenue and the post that proves it.</p>
  <div class="gate locked-only">
    ${joinForm({ id: 'email-hero', source: 'home', back: '/', button: 'Get Lab Notes', big: true })}
    ${note('free. 1 email a week.', { cls: 'n-join', arrowKind: 'swoop' })}
    <p class="fine center">Your email also opens every experiment, follow-ups and the MCP. Unsubscribe in 1 click.</p>
  </div>
  <p class="unlocked-only done">You are in. <a href="#ask">Ask the AI what to test next ↓</a></p>
  <div class="stats-strip" aria-label="Where the experiments come from">
    ${stat(t.builders, t.builders === 1 ? 'builder' : 'builders')}
    ${stat(t.apps, t.apps === 1 ? 'mobile app' : 'mobile apps')}
    ${t.revenue ? stat(t.revenue, 'a month in revenue, estimated') : ''}
    ${stat(t.experiments, t.experiments === 1 ? 'experiment' : 'experiments')}
  </div>
  <p class="proof"><span class="stack">${db.builders.slice(0, 5).map((b) => avatar(b, 24)).join('')}</span><span>every number links to the builder's own post</span></p>
</section>

<section class="feat" id="ask">
  <div class="feat-h"><span class="feat-n">01</span><div><h2>Ask what your app should test next.</h2><p>Ask a question or describe your app. The AI answers from the ${plural(n, 'experiment')} and links the post behind each claim.</p></div></div>
  <div class="ask-wrap">
    <form class="ask" data-ask>
      <label class="sr" for="q">Your question</label>
      <textarea id="q" name="q" rows="3" maxlength="1500" required placeholder="My app is a habit tracker at $6.99/week with 2K downloads a month. What should I test next?"></textarea>
      <div class="ask-bar">
        <div class="tries" aria-label="Try">
          <button type="button" data-q="What works for paywalls?">Paywalls</button>
          <button type="button" data-q="How do I get more people to finish onboarding?">Onboarding</button>
          <button type="button" data-starter="${esc(AUDIT_STARTER)}">Audit my app</button>
        </div>
        <button class="btn" type="submit">Ask</button>
      </div>
    </form>
    ${note('ask it like a founder friend', { cls: 'n-ask', arrowKind: 'swoop' })}
  </div>
</section>

<section class="answer" id="answer" hidden>
  <div class="thread" data-thread aria-live="polite"></div>
  <div class="follow">
    <div class="follow-gate locked-only">
      <b>Keep asking. Free.</b>
      <p>Drop your email to ask follow-ups and open all ${plural(n, 'experiment')}. You also get Lab Notes: 1 builder and 3 experiments every week.</p>
      ${joinForm({ id: 'email-follow', source: 'home:ask', back: '/#answer', button: 'Keep asking' })}
    </div>
    <div class="unlocked-only">
      <form class="ask small" data-ask>
        <label class="sr" for="q2">Follow-up question</label>
        <textarea id="q2" name="q" rows="1" maxlength="1500" required placeholder="Ask a follow-up…"></textarea>
        <button class="btn" type="submit">Ask</button>
      </form>
    </div>
  </div>
</section>

<section class="feat" id="lessons">
  <div class="feat-h"><span class="feat-n">02</span><div><h2>Search every experiment.</h2><p>${plural(n, 'experiment')} from ${plural(t.apps, 'app')} and ${plural(t.builders, 'builder')}. Open a row for the builder's exact words.</p></div></div>
  <label class="search"><span class="sr">Search experiments and builders</span><input type="search" data-search placeholder="Search experiments and builders, like “lifetime” or “ads”" autocomplete="off"></label>
  <div class="card list">
    <div class="xp-head" aria-hidden="true"><span>What they changed</span><span>What happened</span><span>Builder</span><span>Date</span><span></span></div>
    ${rowsHtml(free, db)}
    ${rest.length ? lockedBlock({
      rowsInner: rowsHtml(rest, db),
      title: `${plural(rest.length, 'more experiment')}. Free.`,
      text: 'Give your email to open them all. Each one links to the post that proves it.',
      id: 'email-lock',
      source: 'home:lock',
      back: '/#lessons',
      button: 'Unlock the experiments'
    }) : ''}
    <p class="empty" data-empty hidden>No experiment matches. <a href="#ask">Ask the AI instead ↑</a></p>
  </div>
</section>

<section class="feat" id="mcp">
  <div class="feat-h"><span class="feat-n">03</span><div><h2>Let your AI audit your app.</h2><p>Add consumer.labs to Claude, Cursor or ChatGPT. Paste the audit prompt. Get 3 next steps, each one backed by an experiment.</p></div></div>
  <a class="mcp-card" href="/mcp">
    <ol><li><b>Copy</b> the MCP link</li><li><b>Add</b> it to your AI</li><li><b>Paste</b> the audit prompt</li></ol>
    <span class="btn">Get the MCP →</span>
  </a>
</section>

<section class="sec" id="builders">
  <div class="lab-row"><h2 class="lab">the builders</h2><span class="count">${nb}</span></div>
  <div class="tiles">
    ${db.builders.map(tile).join('\n    ')}
    <a class="tile next" href="${requestUrl}" target="_blank" rel="noopener"><b>Who is next?</b><p>2 to 3 builders land each week. Send one who shares their numbers.</p><span class="go">Request on X ↗</span></a>
  </div>
</section>
<script type="application/json" id="lessons-data">${JSON.stringify(lessons).replace(/</g, '\\u003c')}</script>
</main>`;

  const description = `${plural(n, 'experiment')} from ${plural(t.builders, 'mobile app builder')} and ${plural(t.apps, 'app')}. Lab Notes sends 1 builder and 3 experiments every week, each with its source.`;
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
      hasPart: db.builders.map((b) => ({ '@type': 'ProfilePage', name: b.name, url: pageUrl(`/${b.handle}`) })),
      ...gated
    }]
  });
}

// ---------- one builder: profile open, lessons behind the email ----------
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
  return `<div class="phase"><div class="lab">${label}</div><p>${esc(p.summary)}</p>${srcs ? `<span class="s">sources ${srcs}</span>` : ''}</div>`;
}

export function builderPage(db, b, assets) {
  const path = `/${b.handle}`;
  const climb = b.climb.length
    ? `<div><div class="lab">${esc(b.climbTitle)}</div><ol class="climb">${b.climb.map((c) => `<li><span class="d">${esc(c.when)}</span><span class="v">${esc(c.value)}</span>${c.url ? ext(c.url, 'post ↗', 'src climb-src') : ''}</li>`).join('')}</ol></div>`
    : '';

  const groups = db.topics
    .map((t) => ({ t, rows: b.experiments.filter((x) => x.topic === t.slug).sort((a, c) => c.date.localeCompare(a.date)) }))
    .filter((g) => g.rows.length);
  const lessons = b.experiments.length
    ? `<div>
  <div class="lab">${plural(b.experiments.length, 'experiment')}, each with the source post</div>
  ${lockedBlock({
    rowsInner: groups.map((g) => `<div class="xgroup"><h2 class="xgroup-h">${esc(g.t.name)}<span class="count">${g.rows.length}</span></h2>${rowsHtml(g.rows, db, { hideBuilder: true, hideTopic: true })}</div>`).join('\n'),
    title: `${plural(b.experiments.length, 'experiment')} from ${esc(b.name)}.`,
    text: `${groups.map((g) => `${esc(g.t.short)} ${g.rows.length}`).join(' · ')}. Give your email to open them.`,
    id: 'email-builder',
    source: `builder:${b.handle}`,
    back: path,
    button: 'Unlock the experiments'
  })}
</div>`
    : '';

  const stats = b.stats.length
    ? `<div class="stats">${b.stats.map(([v, l]) => `<div class="stat"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>`
    : '';
  const estimated = /estimat/i.test(b.totalNote);

  const body = `<main class="profile">
<a class="back" href="/#builders">← All builders</a>
<article class="card">
  <div class="card-head">
    ${avatar(b, 64)}
    <div class="who"><h1>${esc(b.name)}</h1><a href="${xUrl(b.handle)}" target="_blank" rel="noopener">@${esc(b.handle)} ↗</a><p>${esc(b.one)}</p><a class="ask-link" href="/?q=${encodeURIComponent(`What did @${b.handle} test, and what worked best?`)}#ask">Ask the AI about ${esc(b.name.split(' ')[0])} →</a></div>
    <div class="asof">as of <br>${fmtDate(b.asof)}</div>
  </div>
  <div class="total"><span class="big">${esc(b.total)}</span><div class="unit-col">${estimated ? note('our math, their posts', { cls: 'n-total', arrowKind: 'swoop' }) : ''}<span class="unit">${esc(b.totalNote)}</span></div></div>
  ${stats}
  <div class="body">
    <div class="split">
      <div><div class="lab">mobile apps</div>${revList(b.apps, 'No apps listed yet.')}</div>
      <div><div class="lab">products for app makers</div>${revList(b.products, 'None listed.')}</div>
    </div>
    ${climb}
    <div class="split">${phase('at the start', b.start)}${phase('now', b.now)}</div>
    ${lessons}
  </div>
  <div class="card-foot"><span>Estimates built from public posts. Numbers not shared in public stay blank.</span><a href="mailto:${SITE.email}?subject=${encodeURIComponent(`Correction: @${b.handle} on consumer.labs`)}">Correct a number</a></div>
</article>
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
        },
        ...gated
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

// ---------- mcp: the link and the audit prompt, behind the email ----------
export function mcpPage(db, assets) {
  const endpoint = `${SITE.url}/mcp`;
  const n = db.experiments.length;
  const code = (s) => `<pre class="code secret"><code>${esc(s)}</code></pre>`;
  const body = `<main>
<section class="hero" id="join">
  <p class="eyebrow">the MCP</p>
  <h1>Your AI audits your app. <mark>With real experiments.</mark></h1>
  <p class="sub">Add consumer.labs to Claude, Cursor or ChatGPT. Paste the audit prompt. Your AI checks your app against ${plural(n, 'experiment')} and gives you 3 next steps, each with its source.</p>
  <div class="gate locked-only">
    ${joinForm({ id: 'email-mcp', source: 'mcp', back: '/mcp', button: 'Get the MCP', big: true })}
    ${note('free. opens right here.', { cls: 'n-join', arrowKind: 'swoop' })}
    <p class="fine center">You also get Lab Notes: 1 builder and 3 experiments every week. Unsubscribe in 1 click.</p>
  </div>
  <p class="unlocked-only done">You are in. <a href="#steps">Your link and prompt are below ↓</a></p>
</section>

<section class="steps" id="steps">
  <div class="step">
    <div class="step-n">1</div>
    <div class="step-body">
      <h2>Copy your link</h2>
      <div class="copy-box"><code id="mcp-url" class="secret">${endpoint}</code><button class="btn sm" type="button" data-copy="#mcp-url">Copy</button></div>
    </div>
  </div>
  <div class="step">
    <div class="step-n">2</div>
    <div class="step-body">
      <h2>Add it to your AI</h2>
      <div class="clients">
        <div class="client"><b>Claude</b><p>Settings, then Connectors. Click “Add custom connector” and paste the link.</p></div>
        <div class="client"><b>Claude Code</b><p>Run this once:</p>${code(`claude mcp add --transport http consumerlabs ${endpoint}`)}</div>
        <div class="client"><b>Cursor</b><p>Add this to <code>~/.cursor/mcp.json</code>:</p>${code(`{ "mcpServers": { "consumerlabs": { "url": "${endpoint}" } } }`)}</div>
        <div class="client"><b>ChatGPT</b><p>Settings, Apps and Connectors, Advanced: turn on Developer mode. Click Create, paste the link, pick “No authentication”.</p></div>
      </div>
    </div>
  </div>
  <div class="step">
    <div class="step-n">3</div>
    <div class="step-body">
      <h2>Paste the audit prompt</h2>
      <p class="step-sub">Fill in the 4 lines about your app. In Claude Code, you can also type <code>/mcp__consumerlabs__audit_my_app</code>.</p>
      <div class="prompt-box"><pre id="audit-prompt" class="secret">${esc(AUDIT_TEMPLATE)}</pre><button class="btn sm" type="button" data-copy="#audit-prompt">Copy</button></div>
    </div>
  </div>
</section>
</main>`;

  return layout({
    title: 'consumer.labs MCP: your AI audits your app',
    description: `Add the consumer.labs MCP to Claude, Cursor or ChatGPT. Paste the audit prompt and get 3 next steps for your app, backed by ${plural(n, 'experiment')}.`,
    path: '/mcp',
    body,
    assets,
    active: 'mcp',
    jsonld: [{
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'consumer.labs MCP',
      url: endpoint,
      description: 'A free, read-only MCP server with every consumer.labs experiment and an audit prompt for your mobile app.'
    }]
  });
}

export function notFoundPage(db, assets) {
  const body = `<main>
<section class="hero">
  <p class="eyebrow">404</p>
  <h1>This page left the lab. <mark>${plural(db.experiments.length, 'experiment')} stayed.</mark></h1>
  <p class="sub">The link may be old, or the builder may have asked us to remove it.</p>
  <p class="done"><a href="/">See the experiments →</a></p>
</section>
</main>`;
  return layout({ title: 'Page not found | consumer.labs', description: 'This consumer.labs page does not exist. See the experiments from mobile app builders on the home page instead.', path: '/404', body, assets, noindex: true });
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
