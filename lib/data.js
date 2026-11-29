// Loads every data file, checks it and derives what the pages need.
// Used by the build script and by the MCP function, so keep it free of
// dependencies.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { TOPICS, TOPIC_BY_SLUG, TOOL_CATEGORIES, RESERVED } from './topics.js';

export const SITE = {
  name: 'consumerlabs.app',
  url: 'https://www.consumerlabs.app',
  owner: 'Jeremy Lasne',
  ownerX: 'jeremylasne',
  email: 'hey@jeremylasne.com',
  // The Lab Notes signup form on MailCheap. Every signup box posts here.
  signupForm: 'https://mailcheap.ai/api/embed/6b09c022a818063523d15014'
};

const DATA_DIR = new URL('../data/', import.meta.url);
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function fmtDate(iso) {
  if (!iso || !ISO.test(iso)) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export const hasNumber = (s) => /\d/.test(s || '');

// "$11K+" -> { value: 11000, plus: true }. Used to add builder totals up.
export function parseMoney(s) {
  // The K or M must touch the number and end the word: "$900 MRR" is $900.
  const m = String(s || '').replace(/,/g, '').match(/\$\s*([\d.]+)([KkMm](?![A-Za-z]))?/);
  if (!m) return null;
  const mult = { k: 1e3, m: 1e6 }[(m[2] || '').toLowerCase()] || 1;
  return { value: Number(m[1]) * mult, plus: String(s).includes('+') };
}
export function fmtMoney(v, plus = false) {
  const round = (x) => String(Math.round(x * 10) / 10);
  const out = v >= 1e6 ? `$${round(v / 1e6)}M` : v >= 1e3 ? `$${round(v / 1e3)}K` : `$${Math.round(v)}`;
  return out + (plus ? '+' : '');
}

// The key number of a result, like "30%", "$2,700", "3-4%", "2x" or "$1K/mo".
// It gets the marker on the site. A builder file can override it with "key".
const KEY = /(?:[$€£]\s?)?\d[\d.,]*(?:\s?(?:to|-|–)\s?(?:[$€£]\s?)?\d[\d.,]*)?\s?(?:[KkMmBb]\b)?(?:%|x\b)?\+?(?:\/(?:mo|month|yr|year|wk|week|day|w|m|y)\b)?/;
export function keyNumber(result) {
  const m = String(result || '').match(KEY);
  return m ? m[0].trim().replace(/[.,]$/, '') : '';
}
const key = (s) => String(s || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

function readJson(url) {
  return JSON.parse(readFileSync(url, 'utf8'));
}

export function loadDb({ dir = DATA_DIR } = {}) {
  const errors = [];
  const warnings = [];
  const err = (where, msg) => errors.push(`${where}: ${msg}`);
  const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

  const buildersDir = new URL('builders/', dir);
  const files = existsSync(buildersDir) ? readdirSync(buildersDir).filter((f) => f.endsWith('.json')).sort() : [];
  const builders = [];
  const seen = new Set();

  for (const file of files) {
    const where = `builders/${file}`;
    let b;
    try {
      b = readJson(new URL(file, buildersDir));
    } catch (e) {
      err(where, `invalid JSON (${e.message})`);
      continue;
    }
    const handle = String(b.handle || '').replace(/^@/, '').trim();
    if (!handle) { err(where, 'missing handle'); continue; }
    if (`${handle}.json` !== file) err(where, `file name should be ${handle}.json`);
    if (!/^[A-Za-z0-9_]{1,30}$/.test(handle)) err(where, `handle "${handle}" is not a valid X handle`);
    if (RESERVED.has(handle.toLowerCase())) err(where, `handle "${handle}" clashes with a site page`);
    if (seen.has(handle.toLowerCase())) err(where, `duplicate handle "${handle}"`);
    seen.add(handle.toLowerCase());
    for (const f of ['name', 'one', 'teaser']) if (!b[f]) err(where, `missing "${f}"`);
    // The best number they shared themselves: never a sum we work out.
    const best = { value: b.best?.value || '', what: b.best?.what || '', date: b.best?.date || '', url: b.best?.url || '' };
    if (!best.value) err(where, 'missing "best.value"');
    if (!best.url) err(where, '"best" has no source url');
    if (best.date && !ISO.test(best.date)) err(where, `best.date "${best.date}" must be YYYY-MM-DD`);
    if (!ISO.test(b.asof || '')) err(where, '"asof" must be YYYY-MM-DD');

    const row = (x, i, kind) => {
      const w = `${where} ${kind}[${i}] ${x.name || ''}`.trim();
      if (!x.name) err(w, 'missing name');
      if (x.date && !ISO.test(x.date)) err(w, `date "${x.date}" must be YYYY-MM-DD`);
      if (hasNumber(x.revenue) && !x.url) err(w, `revenue "${x.revenue}" has no source url`);
      if (x.status && !['live', 'closed', 'sold'].includes(x.status)) warn(w, `status "${x.status}" should be live, closed or sold`);
      return { name: x.name || '', category: x.category || '', kind: x.kind || '', note: x.note || '', status: x.status || '', revenue: x.revenue || '', date: x.date || '', url: x.url || '' };
    };
    const apps = (b.apps || []).map((x, i) => row(x, i, 'apps'));
    const products = (b.products || []).map((x, i) => row(x, i, 'products'));

    const climb = (b.climb || []).map((c, i) => {
      if (hasNumber(c.value) && !c.url) warn(`${where} climb[${i}]`, `"${c.value}" has no source url`);
      return { when: c.when || '', value: c.value || '', url: c.url || '' };
    });

    const phase = (p, name) => {
      const out = { summary: (p && p.summary) || '', urls: (p && p.urls) || [] };
      if (out.summary && !out.urls.length) warn(where, `"${name}" has no source urls`);
      return out;
    };

    const experiments = [];
    (b.experiments || []).forEach((x, i) => {
      const w = `${where} experiments[${i}]`;
      if (!x.change) return err(w, 'missing change');
      if (!x.url) return err(w, `"${x.change}" has no source url, dropped`);
      if (!TOPIC_BY_SLUG[x.topic]) err(w, `unknown topic "${x.topic}" (use ${TOPICS.map((t) => t.slug).join(', ')})`);
      if (!ISO.test(x.date || '')) err(w, `date "${x.date}" must be YYYY-MM-DD`);
      if (!x.quote) warn(w, 'no quote');
      if (x.key && !(x.result || '').includes(x.key)) warn(w, `key "${x.key}" is not part of the result "${x.result}"`);
      experiments.push({
        id: `${handle.toLowerCase()}-${experiments.length + 1}`,
        slugOverride: x.slug || '',
        change: x.change,
        result: x.result || '',
        topic: x.topic,
        quote: x.quote || '',
        date: x.date || '',
        url: x.url,
        featured: !!x.featured,
        withNumber: hasNumber(x.result),
        key: x.key && (x.result || '').includes(x.key) ? x.key : keyNumber(x.result),
        handle,
        builder: b.name
      });
    });

    const tools = [];
    (b.tools || []).forEach((t, i) => {
      const w = `${where} tools[${i}] ${t.name || ''}`.trim();
      if (!t.name) return err(w, 'missing name');
      if (!t.url) return warn(w, 'no source url, hidden until one is added');
      if (t.category && !TOOL_CATEGORIES.includes(t.category)) warn(w, `category "${t.category}" is not one of ${TOOL_CATEGORIES.join(', ')}`);
      tools.push({ name: t.name, category: t.category || '', quote: t.quote || '', url: t.url });
    });

    builders.push({
      name: b.name || handle,
      handle,
      asof: b.asof || '',
      one: b.one || '',
      teaser: b.teaser || '',
      best,
      stats: (b.stats || []).slice(0, 3),
      apps,
      products,
      climbTitle: b.climb_title || 'the climb',
      climb,
      start: phase(b.start, 'start'),
      now: phase(b.now, 'now'),
      experiments,
      tools
    });
  }

  // Research: experiments from talks, videos and posts in Jeremy's MobileApps
  // knowledge folder. Each one links to its source; there is no quote.
  const research = [];
  const researchUrl = new URL('research.json', dir);
  let researchFile = { experiments: [] };
  if (existsSync(researchUrl)) {
    try { researchFile = readJson(researchUrl); } catch (e) { err('research.json', `invalid JSON (${e.message})`); }
  }
  const byLower = new Map(builders.map((b) => [b.handle.toLowerCase(), b]));
  (researchFile.experiments || []).forEach((x, i) => {
    const w = `research.json experiments[${i}]`;
    if (!x.change) return err(w, 'missing change');
    if (!x.source_url) return err(w, `"${x.change}" has no source url, dropped`);
    if (!x.author) err(w, 'missing author');
    if (!TOPIC_BY_SLUG[x.topic]) err(w, `unknown topic "${x.topic}"`);
    if (x.date && !ISO.test(x.date)) err(w, `date "${x.date}" must be YYYY-MM-DD`);
    if (x.key && !(x.result || '').includes(x.key)) warn(w, `key "${x.key}" is not part of the result "${x.result}"`);
    const b = x.handle ? byLower.get(x.handle.toLowerCase()) : null;
    if (x.handle && !b) warn(w, `handle "${x.handle}" is not a builder on the site`);
    const exp = {
      id: `research-${i + 1}`,
      slugOverride: x.slug || '',
      change: x.change,
      result: x.result || '',
      topic: x.topic,
      quote: '',
      date: x.date || '',
      url: x.source_url,
      featured: false,
      withNumber: hasNumber(x.result),
      key: x.key && (x.result || '').includes(x.key) ? x.key : keyNumber(x.result),
      handle: b ? b.handle : '',
      builder: b ? b.name : x.author,
      app: x.app || '',
      research: { author: x.author, title: x.source_title || '', kind: x.kind === 'post' ? 'post' : 'video' }
    };
    research.push(exp);
    if (b) b.experiments.push(exp);
  });

  // Newest builder first on the home page.
  builders.sort((a, b) => (b.asof || '').localeCompare(a.asof || '') || a.name.localeCompare(b.name));
  // Builder photos stored in static/avatars/<handle>.jpg load from the site, not a third party.
  for (const b of builders) if (existsSync(new URL(`../static/avatars/${b.handle}.jpg`, import.meta.url))) b.avatar = `/avatars/${b.handle}.jpg`;

  // Results with a number come first, then newest first.
  const experiments = [...builders.flatMap((b) => b.experiments), ...research.filter((x) => !x.handle)]
    .sort((a, b) => Number(b.withNumber) - Number(a.withNumber) || b.date.localeCompare(a.date) || a.id.localeCompare(b.id));

  // What each experiment means and how to apply it: data/interpretations.json,
  // written by scripts/interpret.js, keyed by the change and the source url.
  const interpUrl = new URL('interpretations.json', dir);
  let interp = {};
  if (existsSync(interpUrl)) {
    try { interp = readJson(interpUrl); } catch (e) { err('interpretations.json', `invalid JSON (${e.message})`); }
  }
  for (const x of experiments) {
    const it = interp[createHash('sha1').update(`${x.change}|${x.url}`).digest('hex').slice(0, 12)];
    x.advice = it ? it.advice || '' : '';
    x.why = it ? it.why : '';
    x.do = it ? it.do || '' : '';
    x.dont = it ? it.dont || '' : '';
    x.tryIf = it ? it.try_if : '';
    x.steps = it ? it.steps : [];
  }

  // Each experiment gets its own page: /experiments/<slug>. The slug comes
  // from the change (first 8 words), or from "slug" in the builder file.
  const taken = new Set();
  for (const x of experiments) {
    const raw = x.slugOverride || x.change.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(Boolean).slice(0, 8).join('-');
    let slug = raw || x.id;
    for (let i = 2; taken.has(slug); i++) slug = `${raw}-${i}`;
    taken.add(slug);
    x.slug = slug;
  }

  // Tools: Jeremy's selection plus every tool a builder names.
  let toolsFile = { selection: [], catalog: [] };
  const toolsUrl = new URL('tools.json', dir);
  if (existsSync(toolsUrl)) {
    try { toolsFile = readJson(toolsUrl); } catch (e) { err('tools.json', `invalid JSON (${e.message})`); }
  }
  const registry = new Map();
  const register = (t, source) => {
    const names = [t.name, ...(t.aka || [])];
    for (const n of names) registry.set(key(n), { ...t, source });
  };
  for (const t of toolsFile.catalog || []) register(t, 'catalog');
  for (const t of toolsFile.selection || []) register(t, 'selection');

  const selection = (toolsFile.selection || []).map((t, i) => {
    const w = `tools.json selection[${i}] ${t.name || ''}`.trim();
    if (!t.why) warn(w, 'missing "why"');
    if (!t.url) warn(w, 'missing url');
    if (t.confirmed === false) warn(w, 'not confirmed by Jeremy yet');
    return { name: t.name, icon: t.icon || '', aka: t.aka || [], label: t.label || t.name, what: t.what || '', category: t.category || '', url: t.url || '', why: t.why || '', by: t.by || '', affiliateUrl: t.affiliate_url || '' };
  });

  const mentioned = new Map();
  for (const b of builders) {
    for (const t of b.tools) {
      const reg = registry.get(key(t.name));
      const name = reg ? reg.name : t.name;
      const k = key(name);
      if (!mentioned.has(k)) {
        mentioned.set(k, {
          name,
          category: (reg && reg.category) || t.category,
          url: (reg && reg.url) || '',
          affiliateUrl: (reg && reg.affiliate_url) || '',
          inSelection: !!reg && reg.source === 'selection',
          builders: [],
          quotes: []
        });
      }
      const m = mentioned.get(k);
      if (!m.builders.includes(b.handle)) m.builders.push(b.handle);
      m.quotes.push({ handle: b.handle, builder: b.name, quote: t.quote, url: t.url });
    }
  }
  const mentionedList = [...mentioned.values()].sort((a, b) => b.builders.length - a.builders.length || a.name.localeCompare(b.name));
  for (const m of mentionedList) if (!registry.has(key(m.name))) warn('tools', `"${m.name}" is not in tools.json catalog (no website link)`);

  const toolCount = new Set([...selection.map((t) => key(t.name)), ...mentionedList.map((t) => key(t.name))]).size;

  const topics = TOPICS.map((t) => {
    const xs = experiments.filter((x) => x.topic === t.slug);
    return { ...t, count: xs.length, builderCount: new Set(xs.map((x) => x.handle)).size };
  });

  // What the landing page counts: builders, their apps, the experiments.
  const totals = {
    builders: builders.length,
    apps: builders.reduce((n, b) => n + b.apps.length, 0),
    experiments: experiments.length
  };

  const featured = experiments.find((x) => x.featured) || experiments.find((x) => x.withNumber) || experiments[0] || null;
  const updated = builders.reduce((m, b) => (b.asof > m ? b.asof : m), '');

  return {
    research: { count: research.length, url: researchFile.url || '', name: researchFile.name || '' },
    builders,
    byHandle: Object.fromEntries(builders.map((b) => [b.handle.toLowerCase(), b])),
    experiments,
    topics,
    selection,
    mentioned: mentionedList,
    toolCount,
    totals,
    featured,
    updated,
    errors,
    warnings
  };
}
