// HTML templates. Pure functions: data in, HTML string out. No file access.
//
// Pages, one goal each:
//   /                     get the email (Lab Notes), then ask the AI
//   /experiments          search every experiment by keyword
//   /experiments/<slug>   one experiment: the change, the result, the proof (SEO)
//   /<handle>             one builder: revenue, apps and their experiments
//   /agents               plug consumer.labs into an AI agent: MCP setup and prompts
import { SITE, fmtDate } from './data.js';
import { TOPIC_BY_SLUG } from './topics.js';
import { AGENT_PROMPTS } from './audit.js';

// ---------- helpers ----------
export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const plural = (n, word, many = `${word}s`) => `${n} ${n === 1 ? word : many}`;

const ext = (url, text, cls = 'src') =>
  `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${text}</a>`;

const xUrl = (handle) => `https://x.com/${handle}`;
const pageUrl = (path) => SITE.url + (path === '/' ? '/' : path);
export const xpPath = (x) => `/experiments/${x.slug}`;
const requestUrl = `https://x.com/intent/post?text=${encodeURIComponent(`@${SITE.ownerX} add this builder to consumer.labs: @`)}`;
const topicName = (x) => (TOPIC_BY_SLUG[x.topic] ? TOPIC_BY_SLUG[x.topic].name : x.topic);
const initials = (name) =>
  String(name || '?').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

function avatar(b, size = 48) {
  const fb = esc(`<span class="av fallback" style="width:${size}px;height:${size}px">${initials(b.name)}</span>`);
  return `<img class="av" src="https://unavatar.io/x/${esc(b.handle)}?fallback=false" alt="${esc(b.name)}" width="${size}" height="${size}" loading="lazy" onerror="this.outerHTML='${fb.replace(/'/g, '&#39;')}'">`;
}

const ldJson = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

// ---------- handwritten notes ----------
const ARROWS = {
  swoop: { vb: '0 0 64 46', d: ['M59 3 C 58 19, 45 32, 9 35', 'M9 35 l 12 -9', 'M9 35 l 13 6'] }
};
function arrow(kind) {
  const a = ARROWS[kind];
  return `<svg class="arrow ${kind}" viewBox="${a.vb}" aria-hidden="true" focusable="false">${a.d.map((d, i) => `<path class="draw d${i}" pathLength="1" d="${d}"/>`).join('')}</svg>`;
}
const note = (text, { cls = '', arrowKind = '' } = {}) =>
  `<span class="note${cls ? ` ${cls}` : ''}" aria-hidden="true"><span>${text}</span>${arrowKind ? arrow(arrowKind) : ''}</span>`;

const LOGO = '<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14"/><path d="M38.5 40.6c-1.7 1.6-3.9 2.5-6.6 2.5-6 0-10.2-4.4-10.2-11.1S25.9 20.9 32 20.9c2.6 0 4.8.8 6.4 2.4"/><circle cx="46" cy="41" r="4.5"/></svg>';

// ---------- the email form ----------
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

// A small Lab Notes box for the bottom of content pages.
function notesBox(source, back) {
  return `<section class="notes-box locked-only">
  <b>Get 3 experiments like this every week.</b>
  <p>Lab Notes: 1 email, free. Unsubscribe in 1 click.</p>
  ${joinForm({ id: `email-${source.replace(/\W+/g, '-')}`, source, back, button: 'Get Lab Notes' })}
</section>`;
}

// ---------- layout ----------
export function layout({ title, description, path, body, jsonld = [], noindex = false, active = '', assets = {} }) {
  const url = pageUrl(path);
  const css = `/styles.css${assets.css ? `?v=${assets.css}` : ''}`;
  const js = `/app.js${assets.js ? `?v=${assets.js}` : ''}`;
  const og = `${SITE.url}/og.png`;
  const nav = [['/experiments', 'Experiments', 'experiments'], ['/agents', 'AI agents', 'agents']]
    .map(([href, label, id]) => `<a href="${href}"${active === id ? ' aria-current="page"' : ''}>${label}</a>`).join('');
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
  <nav class="nav" aria-label="Main">${nav}</nav>
</header>
${body}
<footer class="foot">
  <div class="foot-row">
    <a class="brand" href="/">${LOGO}<span>consumer<i>.</i>labs</span></a>
    <nav class="foot-nav" aria-label="Footer"><a href="/experiments">Experiments</a><a href="/agents">AI agents</a><a href="/#join">Lab Notes</a><a href="${requestUrl}" target="_blank" rel="noopener">Request a builder ↗</a></nav>
  </div>
  <p class="fine">Every figure comes from a public post, linked on its page. Totals marked "estimated" are added up by consumer.labs. Builders can correct or remove a number at <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
  <p class="fine">Made by <a href="${xUrl(SITE.ownerX)}" target="_blank" rel="noopener">@${SITE.ownerX}</a>, who builds mobile apps with content creators.</p>
</footer>
</div>
</body>
</html>
`;
}

// ---------- experiment rows: each one links to its page ----------
function resultHtml(x) {
  if (!x.result) return '<span class="faint">Result not shared</span>';
  const i = x.key ? x.result.indexOf(x.key) : -1;
  if (i < 0) return esc(x.result);
  return `${esc(x.result.slice(0, i))}<mark class="key">${esc(x.key)}</mark>${esc(x.result.slice(i + x.key.length))}`;
}

function xrow(x, { hideBuilder = false } = {}) {
  const text = [x.change, x.result, x.quote, x.builder, x.handle, topicName(x)].join(' ').toLowerCase();
  return `<a class="xrow" href="${xpPath(x)}" data-text="${esc(text)}">
  <span class="xrow-t">${esc(topicName(x))}</span>
  <span class="xrow-c">${esc(x.change)}</span>
  <span class="xrow-r">${resultHtml(x)}</span>
  <span class="xrow-m">${hideBuilder ? '' : `@${esc(x.handle)} · `}${fmtDate(x.date)}</span>
</a>`;
}

const xlist = (rows, opts) => `<div class="xlist card">${rows.map((x) => xrow(x, opts)).join('\n')}</div>`;

// ---------- home: the email, then the AI ----------
const AUDIT_STARTER = 'Audit my app.\nWhat it does: \nPrice: \nNow (downloads and revenue a month): \nUsers come from: ';

export function homePage(db, assets) {
  const n = db.experiments.length;
  const pick = db.featured;
  const latest = (pick ? [pick, ...db.experiments.filter((x) => x !== pick)] : db.experiments).slice(0, 4);
  // The browser turns an AI answer's [n] into a source card with this list.
  // Same order as the AI's numbering: db.experiments.
  const lessons = db.experiments.map((x) => ({
    s: x.slug, c: x.change, r: x.result, k: x.key, h: x.handle, d: fmtDate(x.date), u: x.url, t: TOPIC_BY_SLUG[x.topic] ? TOPIC_BY_SLUG[x.topic].short : x.topic
  }));

  const body = `<main>
<section class="hero" id="join">
  <h1>What works in mobile apps. <mark>Tested by the builders.</mark></h1>
  <p class="sub">Every Monday, 3 experiments from app builders who share their revenue. What they changed, what it earned, and the post that proves it.</p>
  <div class="gate locked-only">
    ${joinForm({ id: 'email-hero', source: 'home', back: '/', button: 'Get Lab Notes', big: true })}
    ${note('free. 1 email a week.', { cls: 'n-join', arrowKind: 'swoop' })}
  </div>
  <p class="unlocked-only done">You are in. <a href="#ask">Ask the AI what to test next ↓</a></p>
  <p class="proof faces"><span class="stack">${db.builders.slice(0, 8).map((b) => avatar(b, 36)).join('')}</span><span>from builders who share their numbers</span></p>
</section>

<section class="block" id="ask">
  <h2 class="block-h">Ask what your app should test next</h2>
  <form class="ask" data-ask>
    <label class="sr" for="q">Your question</label>
    <textarea id="q" name="q" rows="3" maxlength="1500" required placeholder="My app is a habit tracker at $6.99/week. What should I test next?"></textarea>
    <div class="ask-bar">
      <div class="tries" aria-label="Try">
        <button type="button" data-q="What works for paywalls?">Paywalls</button>
        <button type="button" data-q="How do I get more people to finish onboarding?">Onboarding</button>
        <button type="button" data-starter="${esc(AUDIT_STARTER)}">Audit my app</button>
      </div>
      <button class="btn" type="submit">Ask</button>
    </div>
  </form>
  <p class="block-sub">Answers come from ${plural(n, 'experiment')}. Each claim links to its source.</p>
</section>

<section class="answer" id="answer" hidden>
  <div class="thread" data-thread aria-live="polite"></div>
  <div class="follow">
    <div class="follow-gate locked-only">
      <b>Keep asking. Free.</b>
      <p>Drop your email to ask follow-ups. You also get Lab Notes every Monday.</p>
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

<section class="block">
  <div class="block-row"><h2 class="block-h">Latest experiments</h2><a class="more" href="/experiments">All ${n} →</a></div>
  ${xlist(latest)}
</section>

<section class="block">
  <a class="agents-card" href="/agents">
    <span><b>Use it in your AI agent.</b> Add the MCP to Claude, Cursor or ChatGPT and paste a ready prompt.</span>
    <span class="go">AI agents →</span>
  </a>
</section>
<script type="application/json" id="lessons-data">${JSON.stringify(lessons).replace(/</g, '\\u003c')}</script>
</main>`;

  const description = `Lab Notes: every Monday, 3 experiments from mobile app builders who share their revenue. What they changed, the result and the source.`;
  return layout({
    title: 'consumer.labs: what works in mobile apps',
    description,
    path: '/',
    body,
    assets,
    jsonld: [{
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE.name,
      url: SITE.url + '/',
      description,
      publisher: { '@type': 'Person', name: SITE.owner, url: xUrl(SITE.ownerX) }
    }]
  });
}

// ---------- /experiments: search by keyword ----------
const KEYWORDS = ['paywall', 'pricing', 'lifetime', 'onboarding', 'App Store', 'ads', 'TikTok', 'retention', 'content', 'localization'];

export function experimentsPage(db, assets) {
  const n = db.experiments.length;
  const text = db.experiments.map((x) => `${x.change} ${x.result} ${x.quote}`).join(' ').toLowerCase();
  const keys = KEYWORDS.filter((k) => text.includes(k.toLowerCase().replace('localization', 'locali')));
  const body = `<main>
<section class="page-h">
  <h1>Every experiment</h1>
  <p class="sub">${plural(n, 'experiment')} from ${plural(db.builders.length, 'builder')}. What they changed, the result and the post that proves it.</p>
</section>
<label class="search"><span class="sr">Search experiments</span><input type="search" data-search placeholder="Search: paywall, lifetime, TikTok…" autocomplete="off"></label>
<div class="keys" aria-label="Keywords">${keys.map((k) => `<button type="button" data-key="${esc(k.toLowerCase())}">${esc(k)}</button>`).join('')}</div>
<p class="shown mono" aria-live="polite" data-shown>${n} of ${n}</p>
<div id="xp-list">${xlist(db.experiments)}</div>
<p class="empty" data-empty hidden>No experiment matches. <a href="/#ask">Ask the AI instead</a></p>
${notesBox('experiments', '/experiments')}
</main>`;
  return layout({
    title: fitTitle('Mobile app experiments, with sources'),
    description: clip(`${plural(n, 'experiment')} from mobile app builders: paywalls, onboarding, App Store page, ads and retention. Each with the result and the source post.`, 160),
    path: '/experiments',
    body,
    assets,
    active: 'experiments',
    jsonld: [{
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Mobile app experiments',
      numberOfItems: n,
      itemListElement: db.experiments.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.change, url: pageUrl(xpPath(x)) }))
    }]
  });
}

// ---------- /experiments/<slug>: one experiment ----------
export function experimentPage(db, x, assets) {
  const b = db.byHandle[x.handle.toLowerCase()];
  const related = db.experiments.filter((y) => y !== x && y.topic === x.topic).slice(0, 4);
  const more = related.length ? related : db.experiments.filter((y) => y !== x).slice(0, 4);
  const path = xpPath(x);
  const body = `<main class="xp-page">
<a class="back" href="/experiments">← All experiments</a>
<article>
  <p class="xp-topic">${esc(topicName(x))}</p>
  <h1>${esc(x.change)}</h1>
  <p class="xp-result">${resultHtml(x)}</p>
  ${x.quote ? `<blockquote>“${esc(x.quote)}”</blockquote>` : ''}
  <a class="xp-by" href="/${esc(x.handle)}">${avatar(b, 40)}<span><b>${esc(x.builder)}</b><small>@${esc(x.handle)} · ${fmtDate(x.date)}</small></span></a>
  <div class="xp-actions">
    ${ext(x.url, 'See the post ↗', 'btn')}
    <a class="btn ghost" href="/?q=${encodeURIComponent(`How would I apply this to my app: ${x.change}?`)}#ask">Ask the AI about it</a>
  </div>
</article>
${notesBox(`xp:${x.slug}`, path)}
<section class="block">
  <h2 class="block-h">More on ${esc(topicName(x).toLowerCase())}</h2>
  ${xlist(more)}
</section>
</main>`;
  const description = clip(`${x.result ? `${x.result}. ` : ''}${x.builder} (@${x.handle}) ${x.change.charAt(0).toLowerCase()}${x.change.slice(1)}. With the source post.`, 160);
  return layout({
    title: fitTitle(x.change),
    description: description.length >= 70 ? description : `${description} A mobile app experiment on consumer.labs.`,
    path,
    body,
    assets,
    active: 'experiments',
    jsonld: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: x.change.slice(0, 110),
        description: x.result || x.change,
        datePublished: x.date,
        author: { '@type': 'Person', name: x.builder, url: xUrl(x.handle) },
        publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url },
        citation: x.url,
        mainEntityOfPage: pageUrl(path)
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Experiments', item: pageUrl('/experiments') },
          { '@type': 'ListItem', position: 2, name: x.change.slice(0, 80), item: pageUrl(path) }
        ]
      }
    ]
  });
}

// ---------- /<handle>: one builder ----------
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
  const rows = db.experiments.filter((x) => x.handle === b.handle);
  const stats = b.stats.length
    ? `<div class="stats">${b.stats.map(([v, l]) => `<div class="stat"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>`
    : '';
  const estimated = /estimat/i.test(b.totalNote);

  const body = `<main class="profile">
<a class="back" href="/experiments">← All experiments</a>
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
      <div><div class="lab">mobile apps</div>${revList(b.apps, 'No apps listed yet.')}</div>
      <div><div class="lab">products for app makers</div>${revList(b.products, 'None listed.')}</div>
    </div>
    ${climb}
    <div class="split">${phase('at the start', b.start)}${phase('now', b.now)}</div>
  </div>
  <div class="card-foot"><span>Estimates built from public posts. Numbers not shared in public stay blank.</span><a href="mailto:${SITE.email}?subject=${encodeURIComponent(`Correction: @${b.handle} on consumer.labs`)}">Correct a number</a></div>
</article>
${rows.length ? `<section class="block">
  <div class="block-row"><h2 class="block-h">${plural(rows.length, 'experiment')} by ${esc(b.name.split(' ')[0])}</h2><a class="more" href="/?q=${encodeURIComponent(`What did @${b.handle} test, and what worked best?`)}#ask">Ask the AI →</a></div>
  ${xlist(rows, { hideBuilder: true })}
</section>` : ''}
${notesBox(`builder:${b.handle}`, path)}
</main>`;

  const description = clip(`${b.name} (@${b.handle}): ${b.total} ${b.totalNote}. ${b.teaser} ${plural(rows.length, 'experiment')} with sources.`, 160);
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
        mainEntity: { '@type': 'Person', name: b.name, alternateName: `@${b.handle}`, description: b.one, image: `https://unavatar.io/x/${b.handle}`, sameAs: [xUrl(b.handle)] }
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

// ---------- /agents: MCP setup and prompts, behind the email ----------
export function agentsPage(db, assets) {
  const endpoint = `${SITE.url}/mcp`;
  const code = (s) => `<pre class="code secret"><code>${esc(s)}</code></pre>`;
  const body = `<main>
<section class="page-h">
  <h1>Give your AI agent <mark>what works.</mark></h1>
  <p class="sub">Connect consumer.labs to Claude, Cursor or ChatGPT. Paste a prompt. Your agent audits your app with ${plural(db.experiments.length, 'experiment')} and cites each one.</p>
</section>
<div class="gate locked-only agents-gate">
  ${joinForm({ id: 'email-agents', source: 'agents', back: '/agents', button: 'Unlock the setup' })}
  <p class="fine">Free. Opens the link and prompts below. You also get Lab Notes every Monday.</p>
</div>

<section class="steps" id="steps">
  <div class="step">
    <div class="step-n">1</div>
    <div class="step-body">
      <h2>Copy the MCP link</h2>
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
      <h2>Paste a prompt</h2>
      <p class="step-sub">Fill in the lines in brackets. In Claude Code, the audit also runs as <code>/mcp__consumerlabs__audit_my_app</code>.</p>
      <div class="prompts">
        ${AGENT_PROMPTS.map((p, i) => `<div class="prompt-box"><b>${esc(p.title)}</b><pre id="prompt-${i}" class="secret">${esc(p.text)}</pre><button class="btn sm" type="button" data-copy="#prompt-${i}">Copy</button></div>`).join('\n        ')}
      </div>
    </div>
  </div>
</section>
</main>`;

  return layout({
    title: fitTitle('AI agents: MCP setup and prompts'),
    description: `Connect the consumer.labs MCP to Claude, Cursor or ChatGPT. Paste a ready prompt and your AI agent audits your mobile app with cited experiments.`,
    path: '/agents',
    body,
    assets,
    active: 'agents',
    jsonld: [{
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'consumer.labs for AI agents',
      url: pageUrl('/agents'),
      description: 'A free, read-only MCP server with every consumer.labs experiment, plus ready prompts to audit a mobile app.'
    }]
  });
}

export function notFoundPage(db, assets) {
  const body = `<main>
<section class="hero">
  <h1>This page left the lab. <mark>${plural(db.experiments.length, 'experiment')} stayed.</mark></h1>
  <p class="sub">The link may be old, or the builder may have asked us to remove it.</p>
  <p class="done"><a href="/experiments">See the experiments →</a></p>
</section>
</main>`;
  return layout({ title: 'Page not found | consumer.labs', description: 'This consumer.labs page does not exist. See the experiments from mobile app builders instead.', path: '/404', body, assets, noindex: true });
}

// ---------- seo helpers ----------
function fitTitle(t) {
  const full = `${t} | consumer.labs`;
  if (full.length <= 60) return full;
  if (t.length <= 60) return t;
  return t.slice(0, 59).replace(/\s+\S*$/, '') + '…';
}

function clip(s, max) {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.:;]$/, '') + '…';
}
