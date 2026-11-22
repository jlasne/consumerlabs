// The map of mobile apps: /map (hidden). Each node pulls its key ideas from
// the knowledge base (by concept slug), its experiments from the site (by
// topic or words) and its tools (by category). Edit here to change the map.

export const STAGES = [
  { id: 'build', name: 'Build', nodes: ['idea', 'design', 'review'] },
  { id: 'get', name: 'Get users', nodes: ['paid', 'organic', 'creators', 'viral'] },
  { id: 'store', name: 'Store page', nodes: ['screenshots'] },
  { id: 'convert', name: 'Convert', nodes: ['onboarding', 'pricing', 'paywall'] },
  { id: 'keep', name: 'Keep', nodes: ['retention', 'billing', 'support'] },
  { id: 'scale', name: 'Scale', nodes: ['markets', 'exit'] }
];
export const MEASURE = { id: 'measure', name: 'Measure', nodes: ['attribution', 'cac', 'ltv', 'costs'] };

const PRICE = /pric|plan|trial|lifetime|weekly|annual|yearly|\$[\d.]+\s?\/\s?(year|week|month)/i;

export const NODES = {
  idea: {
    name: 'Idea and niche',
    one: 'What to build and for whom. A clear niche makes every later step cheaper.',
    ideas: ['niche-identification-trending-prompts-inf-jn4uuo', 'hidden-assumption-as-a-category-breaking-7u4aoj', 'app-specific-startup-story-from-internal-3mvwh7'],
    match: /niche|idea|validat|whim|small bets|crowded|opinion|internal tool/i,
    q: 'niche',
    tools: ['AI']
  },
  design: {
    name: 'Design and premium feel',
    one: 'How the app looks and feels. Polish is what people pay a premium for.',
    ideas: ['emotional-design-as-competitive-edge-in-app-dist', 'brand-and-design-system-before-flow-fixes', 'clarity-in-app-design-and-copywriting'],
    match: /design|premium|polish|haptic|animation|motion|voice effects/i,
    q: 'design',
    tools: ['design']
  },
  review: {
    name: 'App Store review',
    one: 'Getting approved by Apple, fast, and keeping the developer account safe.',
    ideas: ['app-review-best-practices-for-fast-approval', 'handling-app-review-rejections', 'apple-mass-developer-account-terminations'],
    match: /approv|reject|terminat|spam|app review/i,
    q: 'review',
    tools: []
  },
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
  viral: {
    name: 'Viral loop and referrals',
    one: 'Users who bring other users: sharing, invites, word of mouth built into the app.',
    ideas: ['ngl-viral-loop-and-subscription-monetization', 'share-menu-and-safari-extensions-as-distribution', 'copycat-effects-and-brand-as-moat-in-consumer-ap'],
    match: /viral|referr|word of mouth|share|invite|instagram's/i,
    q: 'viral',
    tools: []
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
    tools: ['analytics']
  },
  pricing: {
    name: 'Pricing and plans',
    one: 'Weekly, monthly, yearly or lifetime, the price of each, and the trial.',
    ideas: ['hard-paywall-vs-free-trial-when-to-use-each', 'annual-plans-pay-back-on-day-one', 'chatgpt-reset-of-consumer-subscription-pr-5xlezt'],
    topic: 'paywall',
    filter: (x) => PRICE.test(`${x.change} ${x.result}`),
    q: 'price',
    tools: ['payments']
  },
  paywall: {
    name: 'Paywall',
    one: 'The screen where the user pays: its layout, its copy and when it shows.',
    ideas: ['paywall-structure-as-a-lever-hiding-optio-vq529x', 'paywall-testing-frequency-and-speed-of-iteration', 'onboarding-as-paywall-persuasion'],
    topic: 'paywall',
    filter: (x) => !PRICE.test(`${x.change} ${x.result}`),
    tools: ['payments']
  },
  retention: {
    name: 'Retention',
    one: 'Keeping users active and paying: habits, notifications, cancel flows.',
    ideas: ['tolerance-design-for-habit-retention', 'notification-strategies-and-reverse-engin-4oh2qd', 'cancel-flow-offers-discounts-pauses-downgrades'],
    topic: 'retention',
    tools: ['email']
  },
  billing: {
    name: 'Billing and refunds',
    one: 'Failed payments and refunds: revenue lost without the user choosing to leave.',
    ideas: ['billing-health-as-part-of-retention-analysis', 'refund-rate-benchmarks-by-category', 'cancellation-reason-mix-voluntary-unsubsc-73fc2s'],
    match: /billing|refund|payment fail|chargeback/i,
    q: 'refund',
    tools: ['payments']
  },
  support: {
    name: 'Customer support',
    one: 'Answers, reviews and ratings. Each complaint is product feedback.',
    ideas: ['human-support-as-a-control-mechanism', 'reviews-as-product-insight-signal', 'ratings-as-ranking-and-conversion-social-proof'],
    match: /support|rating|feedback|complain|bad review/i,
    q: 'ratings',
    tools: []
  },
  markets: {
    name: 'Countries and localization',
    one: 'Where users live changes what they pay. Pick markets, then translate and price for each.',
    ideas: ['geographic-arbitrage-in-app-markets', 'day-35-download-to-paid-conversion-by-geography', 'median-price-by-plan-duration-and-geography'],
    match: /japan|germany|\bus\b|\buk\b|countr|locali|vietnam|philippine/i,
    q: 'US',
    tools: []
  },
  exit: {
    name: 'Exit',
    one: 'Selling the app. Buyers pay for retention and profit history.',
    ideas: ['acquisition-as-strategic-exit-timing-and-process', 'retention-as-prerequisite-for-exit-or-scale'],
    match: /\bsold\b|acquir|\bexit\b/i,
    q: 'sold',
    tools: []
  },
  attribution: {
    name: 'Attribution',
    one: 'Knowing which ad, video or search brought each paying user.',
    ideas: ['multi-touch-attribution-and-delayed-app-d-fvxo3a', 'mmp-selection-for-paid-ads', 'measuring-brand-campaigns-by-search-uplif-vydl7c'],
    match: /attribution|appsflyer|\bmmp\b|tracking|analytics/i,
    q: 'attribution',
    tools: ['attribution']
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
    match: /\bltv\b|lifetime value|payback/i,
    q: 'payback',
    tools: []
  },
  costs: {
    name: 'Unit costs and margin',
    one: 'What each user costs to serve, AI and servers included, and what is left as profit.',
    ideas: ['door-ai-10k-mrr-but-cost-of-goods-sold-ab-qbg6ia', 'profit-margin-structure-for-app-businesses', 'profit-margin-target-of-40'],
    match: /cogs|cost of goods|costs? down|margin|server|cost per user/i,
    q: 'margin',
    tools: ['backend']
  }
};

// The numbers to track, step by step, each with a benchmark from the knowledge
// base. "bench" copies the numbers of its source exactly; "find" picks the
// evidence line that carries them, for the source link.
export const METRICS = [
  { step: 'Store page', name: 'Store conversion lift', bench: 'A 10-13% lift on 10,000 downloads adds 1,000 to 1,500 downloads', slug: 'screenshot-uplift-math', find: '10,000' },
  { step: 'Onboarding', name: 'Onboarding completion', bench: 'Almost 90% with a measured funnel', url: 'https://x.com/frederickjames/status/2101642058976862678', who: 'Unnamed senior engineer', kind: 'post' },
  { step: 'Paywall', name: 'Download to trial', bench: '4.4% at low prices, 8.9% at high prices (medians)', slug: 'download-to-trial-conversion-by-pricepoin-6o5h0l', find: '8.9%' },
  { step: 'Paywall', name: 'Trial to paid', bench: '34.2% median in North America, 15.2% in India and Southeast Asia', slug: 'trial-to-paid-conversion-by-geography', find: '34.2%' },
  { step: 'First month', name: 'Download to paid by day 35', bench: '2.6% median in North America, 2% in Western Europe', slug: 'download-to-paid-conversion-by-geography', find: '2.6%' },
  { step: 'Keep', name: 'First yearly renewal', bench: '23% to 40% renew (medians by category)', slug: 'annual-renewal-evolution-by-category', find: '' },
  { step: 'Keep', name: 'Monthly churn', bench: '5% a month means almost half gone in a year', slug: 'retention-as-prerequisite-for-exit-or-scale', find: '5%' },
  { step: 'Keep', name: 'Refund rate', bench: '3% to 4% in most categories', slug: 'refund-rate-benchmarks-by-category', find: '' },
  { step: 'Money', name: 'Revenue per install, day 14', bench: '$0.48 in Health & Fitness, $0.08 in Gaming (medians)', slug: 'early-monetization-rpi-benchmark-by-category', find: '$0.48' },
  { step: 'Money', name: 'CAC', bench: '$15 to $25 per trial start', slug: 'cost-per-trial-start-benchmark', find: '$15' },
  { step: 'Money', name: 'Payback', bench: 'CAC divided by revenue per payer per month', slug: 'cac-payback-formula', find: '' },
  { step: 'Money', name: 'LTV, first year', bench: '$23 per payer median, $44+ for the top quarter', slug: 'ltv-benchmarks-for-subscription-apps', find: '$23' },
  { step: 'Money', name: 'Net margin', bench: '40% with high skill', slug: 'profit-margin-target-of-40', find: '40%' }
];

const sourceOf = (knowledge, ev) => (ev ? knowledge.sources[ev.source !== undefined ? ev.source : ev.sources[0]] : null);
const linked = (e) => e.source !== undefined || e.sources;

// The pieces each node shows, from the site data and the knowledge base.
export function mapData(db, knowledge) {
  const bySlug = new Map((knowledge.concepts || []).map((c) => [c.slug, c]));
  const nodes = {};
  for (const [id, n] of Object.entries(NODES)) {
    const ideas = n.ideas.map((s) => bySlug.get(s)).filter(Boolean).map((c) => {
      const src = sourceOf(knowledge, c.evidence.find((e) => e.source !== undefined) || c.evidence.find(linked));
      return { title: c.title, text: shortPosition(c.position), who: src ? src.author : '', url: src ? src.url : '', kind: src ? src.kind : '' };
    });
    const xs = db.experiments.filter((x) => (n.topic ? x.topic === n.topic : n.match.test(`${x.change} ${x.result} ${x.app || ''}`)) && (!n.filter || n.filter(x)));
    const tools = db.mentioned.filter((t) => n.tools.includes(t.category)).slice(0, 6);
    const href = n.q ? `/experiments?q=${encodeURIComponent(n.q)}${n.topic ? `&topic=${n.topic}` : ''}` : `/experiments?topic=${n.topic}`;
    nodes[id] = { id, ...n, ideaList: ideas, experiments: xs, top: xs.slice(0, 3), tools, href };
  }
  const metrics = METRICS.map((m) => {
    if (m.url) return { ...m };
    const c = bySlug.get(m.slug);
    if (!c) return null;
    const ev = (m.find && c.evidence.find((e) => linked(e) && e.text.includes(m.find))) || c.evidence.find(linked);
    const src = sourceOf(knowledge, ev);
    return { ...m, who: src ? src.author.replace(/ \(Jacob Eiting, founder's letter\)/, '') : '', url: src ? src.url : '', kind: src ? src.kind : '' };
  }).filter(Boolean);
  return { nodes, metrics };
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
