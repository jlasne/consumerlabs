// The map of mobile apps: /map (hidden). Each node pulls its key ideas from
// the knowledge base (by concept slug), its experiments from the site (by
// topic or words) and its tools (by category). Edit here to change the map.

export const STAGES = [
  { id: 'get', name: 'Get users', nodes: ['paid', 'organic', 'creators'] },
  { id: 'store', name: 'Store page', nodes: ['screenshots'] },
  { id: 'convert', name: 'Convert', nodes: ['onboarding', 'paywall'] },
  { id: 'keep', name: 'Keep', nodes: ['retention', 'support'] }
];
export const MEASURE = { id: 'measure', name: 'Measure', nodes: ['attribution', 'cac', 'ltv'] };

export const NODES = {
  paid: {
    name: 'Paid acquisition',
    one: 'Ads you pay for: Apple Ads, TikTok, Meta. The creative sets the cost.',
    ideas: ['raw-and-simple-ads-outperform-high-qualit-jc4440', 'paid-ads-as-a-bidding-arena-won-by-creati-o5l2fs', 'scaling-spend-too-fast-leads-to-cac-equalization'],
    topic: 'ads',
    tools: ['ads']
  },
  organic: {
    name: 'Organic acquisition',
    one: 'Users who find you on their own: App Store search, Google, word of mouth.',
    ideas: ['keyword-placement-in-app-name-and-subtitle', 'the-100-character-app-store-keyword-field', 'free-web-version-as-seo-and-word-of-mouth-f936qh'],
    match: /\baso\b|keyword|\bseo\b|search|organic|web version|word of mouth|referr|ranking/i,
    q: 'organic',
    tools: ['data']
  },
  creators: {
    name: 'Content and creators',
    one: 'Short videos by you or by creators, on TikTok and Instagram.',
    ideas: ['organic-tiktok-marketing-funnel-hook-demo-2mp24f', 'scaling-ugc-creator-strategy-from-one-win-dhgj7z', 'influencer-outreach-as-brute-force-and-relations'],
    topic: 'content',
    tools: ['video', 'content']
  },
  screenshots: {
    name: 'Store screenshots',
    one: 'The App Store page: icon, title and the first screenshots a visitor sees.',
    ideas: ['first-screenshot-as-the-conversion-lever', 'screenshot-a-b-test-themes', 'screenshot-uplift-math'],
    match: /screenshot|icon|store page/i,
    q: 'screenshots',
    tools: ['design']
  },
  onboarding: {
    name: 'Onboarding',
    one: 'The first minutes after install: show the value, ask questions, lead to the paywall.',
    ideas: ['onboarding-optimization-social-proof-vide-3zbqpp', 'onboarding-as-paywall-persuasion', 'anonymous-analytics-for-onboarding-funnel'],
    topic: 'onboarding',
    tools: []
  },
  paywall: {
    name: 'Paywall',
    one: 'Where the user pays: plans, prices, trial, and when it shows.',
    ideas: ['hard-paywall-vs-free-trial-when-to-use-each', 'paywall-structure-as-a-lever-hiding-optio-vq529x', 'annual-plans-pay-back-on-day-one'],
    topic: 'paywall',
    tools: ['payments']
  },
  retention: {
    name: 'Retention',
    one: 'Keeping users active and paying: habits, notifications, cancel flows.',
    ideas: ['tolerance-design-for-habit-retention', 'notification-strategies-and-reverse-engin-4oh2qd', 'cancel-flow-offers-discounts-pauses-downgrades'],
    topic: 'retention',
    tools: ['email']
  },
  support: {
    name: 'Customer support',
    one: 'Answers, reviews and refunds. Each complaint is product feedback.',
    ideas: ['human-support-as-a-control-mechanism', 'reviews-as-product-insight-signal', 'ratings-as-ranking-and-conversion-social-proof', 'refund-rate-benchmarks-by-category'],
    match: /support|review|rating|refund|feedback|complain/i,
    q: 'reviews',
    tools: []
  },
  attribution: {
    name: 'Attribution',
    one: 'Knowing which ad, video or search brought each paying user.',
    ideas: ['multi-touch-attribution-and-delayed-app-d-fvxo3a', 'mmp-selection-for-paid-ads', 'measuring-brand-campaigns-by-search-uplif-vydl7c'],
    match: /attribution|appsflyer|\bmmp\b|tracking|analytics/i,
    q: 'attribution',
    tools: ['attribution', 'analytics']
  },
  cac: {
    name: 'CAC',
    one: 'Customer acquisition cost: what you pay to get one paying user.',
    ideas: ['cost-per-trial-start-benchmark', 'cac-payback-formula', 'acquisition-cost-multiplier-benchmark'],
    match: /\bcac\b|\bcpa\b|cost per|per install/i,
    q: 'CAC',
    tools: []
  },
  ltv: {
    name: 'LTV',
    one: 'Lifetime value: what one paying user brings before they leave.',
    ideas: ['ltv-benchmarks-for-subscription-apps', 'unit-economics-profit-per-user-ltv-cac-va-xldtyt', 'hard-paywall-vs-freemium-payback-timing'],
    match: /\bltv\b|lifetime value|payback|margin/i,
    q: 'payback',
    tools: []
  }
};

// The pieces each node shows, from the site data and the knowledge base.
export function mapData(db, knowledge) {
  const bySlug = new Map((knowledge.concepts || []).map((c) => [c.slug, c]));
  const out = {};
  for (const [id, n] of Object.entries(NODES)) {
    const ideas = n.ideas.map((s) => bySlug.get(s)).filter(Boolean).map((c) => {
      const ev = c.evidence.find((e) => e.source !== undefined) || c.evidence.find((e) => e.sources);
      const src = ev ? knowledge.sources[ev.source !== undefined ? ev.source : ev.sources[0]] : null;
      return { title: c.title, text: shortPosition(c.position), who: src ? src.author : '', url: src ? src.url : '', kind: src ? src.kind : '' };
    });
    const xs = db.experiments.filter((x) => (n.topic ? x.topic === n.topic : n.match.test(`${x.change} ${x.result} ${x.app || ''}`)));
    const tools = db.mentioned.filter((t) => n.tools.includes(t.category)).slice(0, 6);
    out[id] = { id, ...n, ideaList: ideas, experiments: xs, top: xs.slice(0, 3), tools, href: n.topic ? `/experiments?topic=${n.topic}` : `/experiments?q=${encodeURIComponent(n.q)}` };
  }
  return out;
}

// The first one or two sentences of a position, without em dashes.
function shortPosition(p) {
  const clean = String(p || '').replace(/\s*[—–]\s*/g, ', ');
  // Sentences end at . ! or ? followed by a space and a capital, so 10.7% stays whole.
  const parts = clean.split(/(?<=[.!?])\s+(?=[A-Z])/);
  let s = parts[0].trim();
  if (parts[1] && (s + parts[1]).length < 220) s += ` ${parts[1].trim()}`;
  return s;
}
