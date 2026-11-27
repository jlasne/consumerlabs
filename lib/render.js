// HTML templates. Pure functions: data in, HTML string out. No file access.
//
// One promise everywhere: "Get Lab Notes". Pages, one job each:
//   /                     the Lab: explain it, lead to the MCP
//   /resources            one-pagers, guides, numbers, templates (lib/render-resources.js)
//   /experiments          find what works: smart filters
//   /experiments/<slug>   one experiment: the change, the result, the proof (SEO)
//   /builders             every builder
//   /<handle>             one builder: revenue, apps, how they grow, their experiments
//   /ai                   use it in your own AI: MCP setup and prompts, free
import { SITE, fmtDate } from './data.js';
import { TOPIC_BY_SLUG } from './topics.js';
import { AGENT_PROMPTS } from './audit.js';
import { STAGES, MEASURE } from './map.js';
import { implementPrompt } from './implement.js';

// ---------- helpers ----------
export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const plural = (n, word, many = `${word}s`) => `${n} ${n === 1 ? word : many}`;

const ext = (url, text, cls = 'src') =>
  `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${text}</a>`;

const xUrl = (handle) => `https://x.com/${handle}`;
const pageUrl = (path) => SITE.url + (path === '/' ? '/' : path);
export const xpPath = (x) => `/experiments/${x.slug}`;
const requestUrl = `https://x.com/intent/post?text=${encodeURIComponent(`@${SITE.ownerX} add this builder to consumerlabs.app: @`)}`;
const topicName = (x) => (TOPIC_BY_SLUG[x.topic] ? TOPIC_BY_SLUG[x.topic].name : x.topic);
const initials = (name) =>
  String(name || '?').replace(/[^\p{L}\s]/gu, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || '?';

function avatar(b, size = 48) {
  const fb = esc(`<span class="av fallback" style="width:${size}px;height:${size}px">${initials(b.name)}</span>`);
  return `<img class="av" src="https://unavatar.io/x/${esc(b.handle)}?fallback=false" alt="${esc(b.name)}" width="${size}" height="${size}" loading="lazy" onerror="this.outerHTML='${fb.replace(/'/g, '&#39;')}'">`;
}

const ldJson = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

// ---------- handwritten notes ----------
const ARROWS = {
  swoop: { vb: '0 0 64 46', d: ['M59 3 C 58 19, 45 32, 9 35', 'M9 35 l 12 -9', 'M9 35 l 13 6'] },
  down: { vb: '0 0 28 44', d: ['M15 2 C 21 14, 7 23, 13 40', 'M13 40 l -8 -8', 'M13 40 l 8 -9'] },
  left: { vb: '0 0 56 26', d: ['M53 18 C 40 6, 24 4, 6 12', 'M6 12 l 11 -8', 'M6 12 l 12 5'] }
};
function arrow(kind) {
  const a = ARROWS[kind];
  return `<svg class="arrow ${kind}" viewBox="${a.vb}" aria-hidden="true" focusable="false">${a.d.map((d, i) => `<path class="draw d${i}" pathLength="1" d="${d}"/>`).join('')}</svg>`;
}
export const note = (text, { cls = '', arrowKind = '' } = {}) =>
  `<span class="note${cls ? ` ${cls}` : ''}" aria-hidden="true"><span>${text}</span>${arrowKind ? arrow(arrowKind) : ''}</span>`;

export const LOGO = '<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#8ee04a"/><g transform="translate(32 32) scale(.86) translate(-31 -31)"><path d="M42.5 26.5 C 39.6 22.6, 35.4 20.8, 30.8 21.2 C 22.8 22, 18.2 28.8, 18.6 36.2 C 19 44, 24.6 49.4, 31.8 49.2 C 36.2 49.1, 39.8 47.2, 42.6 44.2" fill="none" stroke="#111111" stroke-width="6.2" stroke-linecap="round"/><path d="M39.2 5.5 C 38.4 17, 37.2 33, 36.6 47.5 C 36.3 53.2, 38.8 57.4, 43.6 55.6" fill="none" stroke="#ffffff" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/></g></svg>';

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
export const PROMISE = 'Free. Every Sunday.';

export function notesBox(source, back) {
  return `<section class="notes-box locked-only">
  <b>Get experiments like this every Sunday.</b>
  <p>${PROMISE}</p>
  ${joinForm({ id: `email-${source.replace(/\W+/g, '-')}`, source, back, button: 'Get Lab Notes' })}
</section>`;
}

// ---------- layout ----------
export function layout({ title, description, path, body, jsonld = [], noindex = false, active = '', assets = {}, ogImage = '' }) {
  const url = pageUrl(path);
  const css = `/styles.css${assets.css ? `?v=${assets.css}` : ''}`;
  const js = `/app.js${assets.js ? `?v=${assets.js}` : ''}`;
  const og = ogImage || `${SITE.url}/og.png`;
  const nav = [['/resources', 'Resources', 'resources']]
    .map(([href, label, id]) => `<a href="${href}"${active === id ? ' aria-current="page"' : ''}>${label}</a>`).join('')
    + `<a class="btn sm nav-cta" href="/ai"${active === 'ai' ? ' aria-current="page"' : ''}>Add to your AI</a>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(url)}">
${noindex ? '<meta name="robots" content="noindex">\n' : ''}<meta name="theme-color" content="#f7f7f5">
<meta name="color-scheme" content="light">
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
  <a class="brand" href="/" aria-label="consumerlabs.app home">${LOGO}<span class="word">consumerlabs<b>.</b>app</span></a>
  <nav class="nav" aria-label="Main">${nav}</nav>
</header>
${body}
<footer class="foot">
  <div class="foot-row">
    <a class="brand" href="/">${LOGO}<span class="word">consumerlabs<b>.</b>app</span></a>
    <nav class="foot-nav" aria-label="Footer"><a href="/experiments">Experiments</a><a href="/resources">Resources</a><a href="/builders">Builders</a><a href="/tools">Tools</a><a href="/ai">MCP</a><a href="/#join">Lab Notes</a><a href="${xUrl(SITE.ownerX)}" target="_blank" rel="noopener">@${SITE.ownerX}</a></nav>
  </div>
  <p class="fine">Every number links to its source. Spot a mistake? <a href="mailto:${SITE.email}">${SITE.email}</a></p>
</footer>
</div>
</body>
</html>
`;
}

// Who ran it: a builder on the site links to their page, anyone else is named.
function byLine(x, b) {
  if (b) return `<a class="xp-by" href="/${esc(x.handle)}">${avatar(b, 40)}<span><b>${esc(x.builder)}</b><small>@${esc(x.handle)}${x.date ? ` · ${fmtDate(x.date)}` : ''}</small></span></a>`;
  return `<div class="xp-by"><span class="av fallback" style="width:40px;height:40px">${initials(x.builder)}</span><span><b>${esc(x.builder)}</b><small>${esc(x.research ? x.research.kind : '')}${x.date ? ` · ${fmtDate(x.date)}` : ''}</small></span></div>`;
}

// ---------- experiment rows: each one links to its page ----------
function resultHtml(x) {
  if (!x.result) return '<span class="faint">Result not shared</span>';
  const i = x.key ? x.result.indexOf(x.key) : -1;
  if (i < 0) return esc(x.result);
  return `${esc(x.result.slice(0, i))}<mark class="key">${esc(x.key)}</mark>${esc(x.result.slice(i + x.key.length))}`;
}

function xrow(x, { hideBuilder = false } = {}) {
  const text = [x.change, x.result, x.quote, x.advice, x.builder, x.handle, x.app, topicName(x)].join(' ').toLowerCase();
  const who = x.handle ? `@${esc(x.handle)}` : esc(x.builder);
  const via = x.research ? ` · ${x.research.kind}` : '';
  return `<a class="xrow" href="${xpPath(x)}" data-text="${esc(text)}" data-topic="${esc(x.topic)}" data-builder="${esc(x.handle.toLowerCase())}" data-src="${x.research ? 'talk' : 'post'}" data-num="${x.withNumber ? 1 : 0}" data-date="${esc(x.date)}">
  <span class="xrow-t">${esc(topicName(x))}</span>
  <span class="xrow-c">${esc(x.change)}</span>
  <span class="xrow-r">${resultHtml(x)}</span>
  ${x.advice ? `<span class="xrow-a">${esc(x.advice)}</span>` : ''}
  <span class="xrow-m">${x.app ? `${esc(x.app)} · ` : ''}${hideBuilder ? '' : `${who} · `}${[fmtDate(x.date), via.slice(3)].filter(Boolean).join(' · ')}</span>
</a>`;
}

const xlist = (rows, opts) => `<div class="xlist card">${rows.map((x) => xrow(x, opts)).join('\n')}</div>`;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const monthYear = (d) => `${MONTHS[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`;

// ---------- builder cards ----------
function tile(b, db) {
  const n = db.experiments.filter((x) => x.handle === b.handle).length;
  return `<a class="tile" href="/${esc(b.handle)}">
  <div class="tile-head">${avatar(b, 48)}<div><b>${esc(b.name)}</b><span>@${esc(b.handle)}</span></div></div>
  <p>${esc(b.one)}</p>
  <div class="tile-foot"><span>${plural(b.apps.length, 'app')} · ${plural(n, 'experiment')}</span><span class="go">Open →</span></div>
</a>`;
}
const nextTile = `<a class="tile next" href="${requestUrl}" target="_blank" rel="noopener"><b class="hand">Who is next?</b><p>2 to 3 builders land each week. Send one who shares their numbers.</p><span class="go">Request on X ↗</span></a>`;

// ---------- home: the email, then the builders ----------

export function homePage(db, assets, { knowledge = { concepts: [], sources: [] }, res = { onePagers: [], items: [] }, onePagerCard = () => '' } = {}) {
  const endpoint = `${SITE.url}/mcp`;
  const find = (start) => db.experiments.find((x) => x.change.startsWith(start));
  // The live demo: real questions, answered from real experiments, each with its source.
  const demos = [
    { q: 'What paywall should my habit app use?', a: ['Show the annual plan first, with monthly one tap away.', 'Built With Science saw annual picks go from ', '60% to 75-80%', '.'], x: find('Showed the annual plan first') },
    { q: 'Free trial or a discount?', a: ['Test the free trial first.', 'On Pregnancy+ it made ', '140% more revenue', ' than a discounted intro price.'], x: find('Tested a free trial against') },
    { q: 'How do I get more users through onboarding?', a: ['Log every screen, then fix the worst one.', 'Frederick took a 13-step onboarding to ', '85%+ completion', ' that way.'], x: find('Built a 13-step onboarding') }
  ].filter((d) => d.x);
  const demo = (d, i) => `<div class="demo-slide${i === 0 ? ' on' : ''}">
      <p class="demo-q">${esc(d.q)}</p>
      <div class="demo-a"><p>${esc(d.a[0])}</p><p>${esc(d.a[1])}<mark class="key">${esc(d.a[2])}</mark>${esc(d.a[3])}</p>
        <a class="demo-src" href="/experiments/${d.x.slug}">${d.x.handle ? avatar(db.byHandle[d.x.handle.toLowerCase()] || { name: d.x.builder, handle: d.x.handle }, 22) : ''}<span>${esc(d.x.builder)}${d.x.app ? `, ${esc(d.x.app)}` : ''} · see the source ↗</span></a></div>
    </div>`;
  const asks = [
    'What paywall should my habit app use?',
    'Audit my onboarding against what worked',
    'Write my welcome email from the template',
    'Which tools do builders use to make ads?'
  ];
  const body = `<main class="home">
<section class="hero hero-lab">
  <h1 class="hero-h"><span class="l1">Consumer app strategies,</span> <span class="l2"><mark>tested by builders.</mark></span></h1>
  <p class="sub">Ask your AI what works for your app. Get the test, the result and the post that proves it.</p>
  <div class="hero-cta">
    <a class="btn big" href="/ai">Add the Lab to your AI</a>
    <a class="btn ghost big" href="/resources">See the resources</a>
  </div>
</section>

<section class="demo" aria-label="Example answers">
  <div class="demo-card" aria-live="polite">
    <div class="demo-bar"><span></span><span></span><span></span><b>Your AI + the Lab</b></div>
    ${demos.map(demo).join('')}
    <div class="demo-dots">${demos.map((d, i) => `<button type="button" aria-label="Example ${i + 1}"${i === 0 ? ' class="on"' : ''}></button>`).join('')}</div>
  </div>
</section>

<section class="bubbles-sec" aria-label="The builders">
  <p class="bubbles-h">Tested by ${db.builders.length} builders who share their numbers</p>
  <div class="bubbles">${db.builders.map((b, i) => `<a class="bubble" href="/${esc(b.handle)}" style="--d:${((i * 0.37) % 3).toFixed(2)}s;--t:${5 + (i % 4)}s" title="${esc(b.name)}">${avatar(b, 56)}<span>${esc(b.name.split(' ')[0].replace(/[()]/g, ''))}</span></a>`).join('')}</div>
</section>

<section class="steps" id="ai">
  <h2 class="block-h">Add it in 2 minutes</h2>
  <ol class="steps-row">
    <li><span class="step-n">1</span><b>Copy the link</b><div class="steps-copy"><code id="home-mcp-url">${endpoint.replace(/^https:\/\//, '')}</code><button class="btn sm" type="button" data-copy="#home-mcp-url" data-copy-text="${endpoint}">Copy</button></div></li>
    <li><span class="step-n">2</span><b>Paste it in your AI</b><p class="steps-ais"><img src="/tool-claude.png" alt="" width="22" height="22"> <img src="/ai-chatgpt.png" alt="" width="22" height="22"> <img src="/ai-cursor.png" alt="" width="22" height="22"> Claude, ChatGPT or Cursor</p></li>
    <li><span class="step-n">3</span><b>Ask anything</b><p>Every answer names the builder and links the post.</p></li>
  </ol>
  <p class="steps-more"><a class="btn ghost" href="/ai">Step by step for your AI →</a></p>
  <p class="asks-h">Tap a question to copy it:</p>
  <div class="asks">${asks.map((q) => `<button type="button" class="ask" data-ask="${esc(q)}">“${esc(q)}”</button>`).join('')}</div>
</section>

<section class="notes-box home-join" id="join">
  <b>Lab Notes: 1 app experiment every Sunday.</b>
  <p>What a builder changed, the number it moved and the post that proves it.</p>
  <div class="locked-only">${joinForm({ id: 'email-home', source: 'home', back: '/', button: 'Get Lab Notes' })}</div>
  <p class="unlocked-only done">You are in. See you Sunday.</p>
</section>
<script>
(function () {
  var slides = [].slice.call(document.querySelectorAll('.demo-slide')), dots = [].slice.call(document.querySelectorAll('.demo-dots button')), i = 0, timer;
  function show(n) { slides[i].classList.remove('on'); dots[i].classList.remove('on'); i = n; slides[i].classList.add('on'); dots[i].classList.add('on'); }
  function go() { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(function () { show((i + 1) % slides.length); }, 6500); }
  dots.forEach(function (d, n) { d.addEventListener('click', function () { show(n); go(); }); });
  if (slides.length > 1) go();
  document.querySelectorAll('[data-ask]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.dataset.ask, old = b.textContent;
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { b.textContent = 'Copied. Paste it in your AI.'; }, function () { b.textContent = t; });
      b.classList.add('done'); setTimeout(function () { b.textContent = old; b.classList.remove('done'); }, 1800);
    });
  });
})();
</script>
</main>`;

  const description = `The Lab of consumer app strategies, tested by builders: ${db.experiments.length} experiments, one-pagers and an MCP for your AI. Every number cites its source.`;
  return layout({
    title: 'consumerlabs.app: app strategies, tested by builders',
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

// ---------- /builders ----------
export function buildersPage(db, assets) {
  const n = db.builders.length;
  const body = `<main>
<section class="page-h">
  <h1>The builders</h1>
  <p class="sub">App builders who share their revenue in public, and how they got there.</p>
</section>
${note('every number links to their own post', { cls: 'n-above', arrowKind: 'down' })}
<div class="tiles">
  ${db.builders.map((b) => tile(b, db)).join('\n  ')}
  ${nextTile}
</div>
</main>`;
  return layout({
    title: fitTitle('Mobile app builders and their revenue'),
    description: clip(`${plural(n, 'mobile app builder')} who share their revenue in public: their apps, how they grow and ${plural(db.experiments.length, 'experiment')} with sources.`, 160),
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

// First name, or first name and initial when two builders share it ("Jake C.").
function shortName(b, all) {
  const first = (n) => n.split(' ')[0];
  if (all.filter((x) => first(x.name) === first(b.name)).length < 2) return first(b.name);
  const last = b.name.split(' ')[1];
  return last ? `${first(b.name)} ${last[0]}.` : b.name;
}

// ---------- /experiments: smart filters ----------
export function experimentsPage(db, assets) {
  const n = db.experiments.length;
  const topics = db.topics.filter((t) => t.count);
  const builders = db.builders.filter((b) => db.experiments.some((x) => x.handle === b.handle));
  const body = `<main>
<section class="page-h">
  <h1>Every experiment</h1>
  <p class="sub">What app builders changed, what happened, and the source that proves it.</p>
</section>
<div class="wstrip" data-who>
  ${builders.map((b) => `<button type="button" class="wchip" data-builder="${esc(b.handle.toLowerCase())}">${avatar(b, 34)}<span><b>${esc(shortName(b, builders))}</b><small>${esc(b.best.value)}</small></span></button>`).join('')}
  ${db.research.count ? `<button type="button" class="wchip" data-builder="@talks"><span class="av fallback" style="width:34px;height:34px">▶</span><span><b>Talks</b><small>YouTube</small></span></button>` : ''}
  <a class="wchip wchip-all" href="/builders"><span><b>Profiles →</b></span></a>
</div>
<div class="filters fbar" data-filters>
  <div class="fbar-row">
  <label class="search"><span class="sr">Search</span><svg class="fbar-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 L 21 21"/></svg><input type="search" name="q" placeholder="lifetime, TikTok, onboarding…" autocomplete="off"></label>
    <label class="sel"><span class="sr">Topic</span><select name="topic"><option value="">All topics</option>${topics.map((t) => `<option value="${t.slug}">${esc(t.name)}</option>`).join('')}</select></label>
    <label class="sel sr"><span>Builder</span><select name="builder" tabindex="-1"><option value="">All builders</option>${builders.map((b) => `<option value="${esc(b.handle.toLowerCase())}">${esc(b.name)}</option>`).join('')}${db.research.count ? '<option value="@talks">Talks and articles</option>' : ''}</select></label>
    <label class="sel"><span class="sr">Sort</span><select name="sort"><option value="top">Numbers first</option><option value="new">Newest</option></select></label>
    <label class="toggle"><input type="checkbox" name="num"> <span># only</span></label>
  </div>
  <p class="shown"><span data-shown>${n} of ${n}</span> <button type="button" class="clear" data-clear hidden>Clear</button></p>
</div>
<div id="xp-list">${xlist(db.experiments)}</div>
<p class="empty" data-empty hidden>No experiment matches. <button type="button" class="clear" data-clear>Clear filters</button></p>
${notesBox('experiments', '/experiments')}
</main>`;
  return layout({
    title: fitTitle('Mobile app experiments, with sources'),
    description: clip(`${plural(n, 'experiment')} from mobile app builders: paywalls, onboarding, App Store page, ads and retention. Each with the result and its source.`, 160),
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
  const b = x.handle ? db.byHandle[x.handle.toLowerCase()] : null;
  const related = db.experiments.filter((y) => y !== x && y.topic === x.topic).slice(0, 4);
  const more = related.length ? related : db.experiments.filter((y) => y !== x).slice(0, 4);
  const path = xpPath(x);
  const body = `<main class="xp-page">
<a class="back" href="/experiments">← All experiments</a>
<article>
  <p class="xp-topic">${esc(topicName(x))}${x.app ? ` · ${esc(x.app)}` : ''}</p>
  <h1>${esc(x.change)}</h1>
  <p class="xp-result">${resultHtml(x)}</p>
  ${x.quote ? `<blockquote>“${esc(x.quote)}”</blockquote>` : ''}
  ${byLine(x, b)}
  <div class="xp-actions">${ext(x.url, x.research ? (x.research.kind === 'post' ? 'See the post ↗' : 'Watch the source ↗') : 'See the post ↗', 'btn')}${note(x.research ? 'summed up from the source' : 'their words, their post', { cls: 'n-inline', arrowKind: 'left' })}</div>
  ${x.advice ? `<section class="xp-lesson">
    <div class="xp-why-lab">${note('the lesson', { cls: 'n-inline', arrowKind: '' })}</div>
    <p class="xp-advice">${esc(x.advice)}</p>
    <p class="xp-whytext">${esc(x.why)}</p>
    <div class="xp-dodont">
      <div class="xp-do"><span aria-hidden="true">✓</span><p>${esc(x.do)}</p></div>
      <div class="xp-dont"><span aria-hidden="true">✗</span><p>${esc(x.dont)}</p></div>
    </div>
    <div class="xp-apply">
      <b>Apply it this week</b>
      <ol>${x.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
    </div>
    ${x.tryIf ? `<p class="xp-try"><mark>${esc(x.tryIf)}</mark></p>` : ''}
  </section>` : ''}
  ${x.research ? `<p class="xp-src faint small">From ${x.research.title ? esc(`“${x.research.title}”`) : `${esc(x.research.author)}'s ${x.research.kind}`}</p>` : ''}
</article>
<section class="block xp-make">
  <div class="block-row"><h2 class="block-h">Make it yours</h2>${note('paste in Claude, Cursor or ChatGPT', { cls: 'n-side', arrowKind: 'down' })}</div>
  <div class="prompt-box"><b>Apply this to my app</b><pre id="make-prompt">${esc(implementPrompt(x, SITE.url))}</pre><button class="btn sm" type="button" data-copy="#make-prompt">Copy</button></div>
  <p class="small faint">Better with the consumerlabs.app MCP connected: <a href="/#ai">set it up in 2 minutes</a>.</p>
</section>
${notesBox(`xp:${x.slug}`, path)}
<section class="block">
  <h2 class="block-h">More on ${esc(topicName(x).toLowerCase())}</h2>
  ${xlist(more)}
</section>
</main>`;
  const by = x.handle ? `${x.builder} (@${x.handle})` : (x.app || x.builder);
  const description = clip(`${x.result ? `${x.result}. ` : ''}${by}: ${x.change.charAt(0).toLowerCase()}${x.change.slice(1)}. With the source.`, 160);
  return layout({
    title: fitTitle(x.change),
    description: description.length >= 70 ? description : `${description} A mobile app experiment on consumerlabs.app.`,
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
        author: x.handle ? { '@type': 'Person', name: x.builder, url: xUrl(x.handle) } : { '@type': 'Person', name: x.builder },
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
  const rows = db.experiments.filter((x) => x.handle === b.handle);

  const body = `<main class="profile">
<a class="back" href="/builders">← All builders</a>
<article class="card">
  <div class="card-head">
    ${avatar(b, 64)}
    <div class="who"><h1>${esc(b.name)}</h1><a href="${xUrl(b.handle)}" target="_blank" rel="noopener">@${esc(b.handle)} ↗</a><p>${esc(b.one)}</p></div>
    <div class="asof">as of <br>${fmtDate(b.asof)}</div>
  </div>
  <div class="total"><span class="big">${esc(b.best.value)}</span><div class="unit-col">${note('best shared', { cls: 'n-total', arrowKind: 'swoop' })}<span class="unit">${esc(b.best.what)}<br><a href="${esc(b.best.url)}" target="_blank" rel="noopener">${b.best.date ? `posted ${fmtDate(b.best.date)}` : 'their post'} ↗</a></span></div></div>
  <div class="body">
    <div class="split">
      <div><div class="lab">mobile apps</div>${revList(b.apps, 'No apps listed yet.')}</div>
      <div><div class="lab">products for app makers</div>${revList(b.products, 'None listed.')}</div>
    </div>
    <div class="split">${phase('how they started', b.start)}${phase('how they grow now', b.now)}</div>
  </div>
  <div class="card-foot"><span>Every number comes from their own posts.</span><a href="https://x.com/${SITE.ownerX}" target="_blank" rel="noopener">Is this you? Send a newer number ↗</a></div>
</article>
${rows.length ? `<section class="block">
  <h2 class="block-h">${plural(rows.length, 'experiment')} by ${esc(b.name.split(' ')[0])}</h2>
  ${xlist(rows, { hideBuilder: true })}
</section>` : ''}
${notesBox(`builder:${b.handle}`, path)}
</main>`;

  const description = clip(`${b.name} (@${b.handle}): ${b.best.value} ${b.best.what}. ${b.teaser} ${plural(rows.length, 'experiment')} with sources.`, 160);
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
        mainEntity: { '@type': 'Person', name: b.name, alternateName: `@${b.handle}`, description: b.one, image: `https://unavatar.io/x/${b.handle}`, sameAs: [xUrl(b.handle)] }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Builders', item: pageUrl('/builders') },
          { '@type': 'ListItem', position: 2, name: b.name, item: pageUrl(path) }
        ]
      }
    ]
  });
}

// The home page AI card: copy, add, ask. Three steps, almost no words.
function aiCard(endpoint, db) {
  const client = (name, icon, how) => `<details class="ai-client"><summary><img src="${icon}" alt="" width="22" height="22">${name}</summary><div class="ai-how">${how}</div></details>`;
  const snippet = (id, t) => `<div class="ai-snip"><code id="${id}">${esc(t)}</code><button class="btn sm" type="button" data-copy="#${id}">Copy</button></div>`;
  const arrow = '<svg class="ai-arrow" viewBox="0 0 46 24" aria-hidden="true"><path d="M3 13 C 15 8, 27 16, 40 11"/><path d="M40 11 l -10 -7"/><path d="M40 11 l -9 8"/></svg>';
  return `<div class="ai-card">
  <div class="ai-step">
    <span class="step-n">1</span><b>Copy</b>
    <div class="ai-link"><code id="home-mcp-url">${endpoint.replace(/^https:\/\//, '')}</code><button class="btn sm" type="button" data-copy="#home-mcp-url" data-copy-text="${endpoint}">Copy</button></div>
  </div>
  ${arrow}
  <div class="ai-step">
    <span class="step-n">2</span><b>Add</b>
    <div class="ai-clients">
      ${client('Claude', '/tool-claude.png', 'Settings → Connectors → Add custom connector → paste.')}
      ${client('Claude Code', '/tool-claude.png', snippet('cc-cmd', `claude mcp add --transport http consumerlabs ${endpoint}`))}
      ${client('Cursor', '/ai-cursor.png', snippet('cursor-json', `{ "mcpServers": { "consumerlabs": { "url": "${endpoint}" } } }`))}
      ${client('ChatGPT', '/ai-chatgpt.png', 'Settings → Apps and Connectors → Developer mode → Create → paste → No authentication.')}
    </div>
  </div>
  ${arrow}
  <div class="ai-step">
    <span class="step-n">3</span><b>Ask</b>
    <div class="ai-chat">
      <p class="me">Audit my app</p>
      <p class="bot">First, what stage is your app at?</p>
      <p class="bot cite">Then 3 next steps, from <mark>${db.experiments.length} tests</mark></p>
    </div>
    <a class="ai-more" href="/ai#prompts">The audit prompts →</a>
  </div>
</div>`;
}

// The MCP link with the 4 ways to add it. Used on /ai.
function mcpSetup(endpoint, id) {
  const code = (t) => `<pre class="code"><code>${esc(t)}</code></pre>`;
  return `<h3>Copy the link</h3>
    <div class="copy-box"><code id="${id}">${endpoint}</code><button class="btn sm" type="button" data-copy="#${id}">Copy</button></div>
    <h3>Add it to your AI</h3>
    <div class="clients">
      <div class="client"><b>Claude</b><p>Settings, then Connectors. Click “Add custom connector” and paste the link.</p></div>
      <div class="client"><b>Claude Code</b><p>Run this once:</p>${code(`claude mcp add --transport http consumerlabs ${endpoint}`)}</div>
      <div class="client"><b>Cursor</b><p>Add this to <code>~/.cursor/mcp.json</code>:</p>${code(`{ "mcpServers": { "consumerlabs": { "url": "${endpoint}" } } }`)}</div>
      <div class="client"><b>ChatGPT</b><p>Settings, Apps and Connectors, Advanced: turn on Developer mode. Click Create, paste the link, pick “No authentication”.</p></div>
    </div>`;
}

// ---------- /ai: MCP setup and prompts, free ----------
export function agentsPage(db, assets) {
  const endpoint = `${SITE.url}/mcp`;
  const snip = (id, t) => `<div class="ai-snip"><code id="${id}">${esc(t)}</code><button class="btn sm" type="button" data-copy="#${id}">Copy</button></div>`;
  const body = `<main>
<section class="page-h">
  <h1>Add the Lab to <mark>your AI.</mark></h1>
</section>

<ol class="easy card" id="setup">
  <li><span class="step-n">1</span><div><b>Copy the link</b>
    <div class="copy-box big"><code id="mcp-url">${endpoint}</code><button class="btn" type="button" data-copy="#mcp-url">Copy</button></div></div></li>
  <li><span class="step-n">2</span><div><b>Paste it in your AI</b>
    <div class="easy-clients">
      <div class="client"><b><img src="/tool-claude.png" alt="" width="20" height="20">Claude</b><p>Settings → Connectors → Add custom connector → paste.</p></div>
      <div class="client"><b><img src="/ai-chatgpt.png" alt="" width="20" height="20">ChatGPT</b><p>Settings → Apps → Advanced → Developer mode → Create → paste → No authentication.</p></div>
      <div class="client"><b><img src="/ai-cursor.png" alt="" width="20" height="20">Cursor</b>${snip('cursor-json', `{ "mcpServers": { "consumerlabs": { "url": "${endpoint}" } } }`)}</div>
      <div class="client"><b><img src="/tool-claude.png" alt="" width="20" height="20">Claude Code</b>${snip('cc-cmd', `claude mcp add --transport http consumerlabs ${endpoint}`)}</div>
    </div></div></li>
  <li><span class="step-n">3</span><div><b>Ask</b><p class="easy-ask">“Use consumerlabs: what paywall should my app use?”</p></div></li>
</ol>

<section class="block audits" id="prompts">
  <div class="block-row"><h2 class="block-h">Or paste a full audit</h2>${note('it asks you first', { cls: 'n-side', arrowKind: 'down' })}</div>
  <p class="step-sub">Your AI asks about your app and its stage, then compares it with every experiment and talk in the MCP. In Claude Code, the full audit also runs as <code>/mcp__consumerlabs__audit_my_app</code>.</p>
  <div class="prompts">
    ${AGENT_PROMPTS.map((p, i) => `<div class="prompt-box"><b>${esc(p.title)}</b><pre id="prompt-${i}">${esc(p.text)}</pre><button class="btn sm" type="button" data-copy="#prompt-${i}">Copy</button></div>`).join('\n    ')}
  </div>
</section>
${notesBox('ai', '/ai')}
</main>`;

  return layout({
    title: fitTitle('AI: MCP setup and prompts'),
    description: `Connect the consumerlabs.app MCP to Claude, Cursor or ChatGPT. Paste an audit prompt: your AI asks about your app, then compares it with cited experiments.`,
    path: '/ai',
    body,
    assets,
    active: 'ai',
    jsonld: [{
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'consumerlabs.app for AI',
      url: pageUrl('/ai'),
      description: 'A free, read-only MCP server with every consumerlabs.app experiment, plus ready prompts to audit a mobile app.'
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
  return layout({ title: 'Page not found | consumerlabs.app', description: 'This consumerlabs.app page does not exist. See the experiments from mobile app builders instead.', path: '/404', body, assets, noindex: true });
}

// ---------- seo helpers ----------
export function fitTitle(t) {
  const full = `${t} | consumerlabs.app`;
  if (full.length <= 60) return full;
  if (t.length <= 60) return t;
  return t.slice(0, 59).replace(/\s+\S*$/, '') + '…';
}

function clip(s, max) {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.:;]$/, '') + '…';
}

// ---------- /map: the map of mobile apps (hidden, noindex) ----------
export function mapPage(db, { nodes: map, metrics }, assets) {
  const node = (id) => {
    const n = map[id];
    return `<a class="map-node" href="#${id}"><b>${esc(n.name)}</b><span>${esc(n.one)}</span><small>${plural(n.experiments.length, 'experiment')} · ${plural(n.ideaList.length, 'key idea')}</small></a>`;
  };
  const stage = (s, i) => `<div class="map-stage"><div class="map-stage-h"><span class="step-n">${i + 1}</span>${esc(s.name)}</div>${s.nodes.map(node).join('')}</div>`;
  const right = '<svg class="map-arrow" viewBox="0 0 46 24" aria-hidden="true"><path class="draw d0" pathLength="1" d="M3 13 C 15 8, 27 16, 40 11"/><path class="draw d1" pathLength="1" d="M40 11 l -10 -7"/><path class="draw d2" pathLength="1" d="M40 11 l -9 8"/></svg>';
  const turn = '<svg class="map-turn" viewBox="0 0 600 48" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M560 4 C 590 30, 300 18, 60 30"/><path vector-effect="non-scaling-stroke" d="M60 30 l 16 -10"/><path vector-effect="non-scaling-stroke" d="M60 30 l 18 8"/></svg>';
  const row = (list, offset) => `<div class="map-flow">${list.map((s, i) => stage(s, i + offset)).join(right)}</div>`;

  const section = (id, stageName) => {
    const n = map[id];
    return `<section class="map-sec" id="${id}">
  <p class="xp-topic">${esc(stageName)}</p>
  <h2 class="block-h">${esc(n.name)}</h2>
  <p class="map-one">${esc(n.one)}</p>
  <div class="map-cols">
    <div>
      <div class="lab">key ideas</div>
      <ul class="ideas">${n.ideaList.map((c) => `<li><b>${esc(c.title)}</b><p>${esc(c.text)}</p>${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.who)}, ${esc(c.kind)} ↗</a>` : ''}</li>`).join('')}</ul>
    </div>
    <div>
      <div class="lab">tested by builders</div>
      ${n.top.length ? xlist(n.top) : '<p class="faint small">No experiment yet.</p>'}
      ${n.experiments.length > n.top.length ? `<a class="more" href="${n.href}">All ${n.experiments.length} →</a>` : ''}
      ${n.tools.length ? `<div class="lab map-tools-lab">tools builders name</div><p class="map-tools">${n.tools.map((t) => `<span>${esc(t.name)}</span>`).join('')}</p>` : ''}
    </div>
  </div>
</section>`;
  };

  const numbers = `<section class="map-numbers" id="numbers">
  <div class="map-stage-h"><span class="step-n">#</span>Numbers to track${note('benchmarks from the talks', { cls: 'n-side', arrowKind: 'down' })}</div>
  <div class="map-metrics">${metrics.map((m) => `<div class="metric"><small>${esc(m.step)}</small><b>${esc(m.name)}</b><p>${esc(m.bench)}</p>${m.url ? `<a href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.who)}, ${esc(m.kind)} ↗</a>` : ''}</div>`).join('')}</div>
</section>`;

  const body = `<main class="map-page">
<section class="page-h">
  <h1>The map of <mark>mobile apps.</mark></h1>
  <p class="sub">Everything that turns an app into revenue, in the order a user meets it.</p>
</section>
${row(STAGES.slice(0, 3), 0)}
${turn}
${row(STAGES.slice(3), 3)}
<div class="map-measure">
  <div class="map-stage-h"><span class="step-n">${STAGES.length + 1}</span>${esc(MEASURE.name)}${note('the math under every stage', { cls: 'n-side', arrowKind: 'down' })}</div>
  <div class="map-measure-row">${MEASURE.nodes.map(node).join('')}</div>
</div>
${numbers}
${[...STAGES, MEASURE].map((s) => s.nodes.map((id) => section(id, s.name)).join('\n')).join('\n')}
</main>`;
  return layout({
    title: fitTitle('The map of mobile apps'),
    description: 'Every lever that turns a mobile app into revenue, from idea to exit, with the numbers to track and benchmarks from builders.',
    path: '/map',
    body,
    assets,
    noindex: true
  });
}

// ---------- /tools: Jeremy's tools, then what builders name ----------
export function toolsPage(db, assets) {
  const keyOf = (n) => String(n || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  const names = (t) => [t.name, ...(t.aka || [])].map(keyOf);
  const domain = (u) => String(u || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '');
  const icon = (t, size = 44) => {
    const fb = esc(`<span class="av fallback" style="width:${size}px;height:${size}px">${initials(t.name)}</span>`);
    const src = t.icon || `https://unavatar.io/${domain(t.url)}?fallback=false`;
    return `<img class="tool-ico" src="${esc(src)}" alt="" width="${size}" height="${size}" loading="lazy" onerror="this.outerHTML='${fb.replace(/'/g, '&#39;')}'">`;
  };
  const card = (t) => {
    const m = db.mentioned.find((x) => names(t).includes(keyOf(x.name)));
    const users = m ? m.builders.map((h) => db.byHandle[h.toLowerCase()]).filter(Boolean) : [];
    const words = names(t);
    const xs = db.experiments.filter((x) => words.some((w) => w.length > 3 && keyOf(`${x.change} ${x.result} ${x.app || ''}`).includes(w))).slice(0, 2);
    const maker = t.by ? db.byHandle[t.by.toLowerCase()] : null;
    return `<article class="tool">
  <div class="tool-head">${icon(t)}<div><h2>${esc(t.label)}</h2><span class="tool-what">${esc(t.what || t.category)}</span></div><a class="btn sm" href="${esc(t.affiliateUrl || t.url)}" target="_blank" rel="noopener${t.affiliateUrl ? ' sponsored' : ''}">Visit ↗</a></div>
  <p>${esc(t.why)}</p>
  ${maker ? `<p class="tool-by">Made by <a href="/${esc(maker.handle)}">${esc(maker.name)} (@${esc(maker.handle)})</a>, a builder on this site.</p>` : ''}
  ${users.length ? `<p class="tool-by">Named by ${users.map((b) => `<a href="/${esc(b.handle)}">${esc(b.name)}</a>`).join(', ')}.</p>` : ''}
  ${xs.length ? `<div class="tool-xs">${xs.map((x) => `<a href="${xpPath(x)}">${esc(x.change)}${x.result ? `<span>: ${resultHtml(x)}</span>` : ''}</a>`).join('')}</div>` : ''}
</article>`;
  };
  const mine = new Set(db.selection.flatMap(names));
  const others = db.mentioned.filter((t) => !mine.has(keyOf(t.name)));

  const body = `<main>
<section class="page-h">
  <h1>The tools <mark>I use.</mark></h1>
  <p class="sub">My stack for consumer apps, from the first user to the paywall.</p>
</section>
<div class="block-row tools-note">${note(`picked by @${SITE.ownerX}`, { cls: 'n-side', arrowKind: 'down' })}</div>
<div class="tools">
  ${db.selection.map(card).join('\n  ')}
</div>
${others.length ? `<section class="block">
  <h2 class="block-h">What builders name</h2>
  <div class="tools-named">${others.map((t) => `<a class="named" href="${esc(t.affiliateUrl || t.url || '#')}" target="_blank" rel="noopener"><b>${esc(t.name)}</b><small>${esc(t.category)} · ${plural(t.builders.length, 'builder')}</small></a>`).join('')}</div>
</section>` : ''}
${notesBox('tools', '/tools')}
</main>`;
  return layout({
    title: fitTitle('The tools I use for consumer apps'),
    description: `Jeremy Lasne's stack for consumer apps: ${db.selection.map((t) => `${t.label} for ${(t.what || t.category).toLowerCase()}`).join(', ')}.`.slice(0, 160),
    path: '/tools',
    body,
    assets,
    active: 'tools',
    jsonld: [{
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'The tools Jeremy Lasne uses',
      itemListElement: db.selection.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.label, url: t.url }))
    }]
  });
}
