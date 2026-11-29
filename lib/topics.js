// The topics an experiment can belong to. `aliases` map the words Grok
// (or a human) might use onto one slug.
export const TOPICS = [
  { slug: 'paywall', name: 'Paywall and pricing', short: 'Paywall', aliases: ['paywall', 'pricing', 'paywall & pricing', 'paywall and pricing', 'price', 'prices', 'subscription', 'subscriptions', 'monetization', 'plans', 'trial'] },
  { slug: 'onboarding', name: 'Onboarding', short: 'Onboarding', aliases: ['onboarding', 'activation', 'first run'] },
  { slug: 'app-store', name: 'App Store page', short: 'App Store', aliases: ['app store', 'app store page', 'aso', 'store page', 'screenshots', 'reviews', 'ratings', 'localization'] },
  { slug: 'ads', name: 'Ads', short: 'Ads', aliases: ['ads', 'paid ads', 'ua', 'user acquisition', 'apple search ads', 'tiktok ads', 'meta ads'] },
  { slug: 'content', name: 'Content', short: 'Content', aliases: ['content', 'creators', 'ugc', 'organic', 'social', 'tiktok', 'videos', 'slideshows', 'influencers'] },
  { slug: 'seo', name: 'SEO and AI search', short: 'SEO', aliases: ['seo', 'search', 'google', 'backlinks', 'links', 'ai search', 'geo', 'programmatic seo', 'directories'] },
  { slug: 'retention', name: 'Retention', short: 'Retention', aliases: ['retention', 'churn', 'notifications', 'engagement'] },
  { slug: 'building', name: 'Building', short: 'Building', aliases: ['building', 'mindset', 'product', 'design', 'idea', 'ideas', 'validation', 'shipping'] },
  { slug: 'copywriting', name: 'Copywriting', short: 'Copy', aliases: ['copywriting', 'copy', 'writing', 'headlines', 'hooks'] },
  { slug: 'email', name: 'Email list', short: 'Email', aliases: ['email', 'email list', 'newsletter', 'newsletters', 'mailing list', 'list', 'sponsors', 'sponsorship'] }
];

export const TOPIC_BY_SLUG = Object.fromEntries(TOPICS.map((t) => [t.slug, t]));

// Map any topic label onto a slug, or null when unknown.
export function topicSlug(label) {
  if (!label) return null;
  const s = String(label).trim().toLowerCase();
  if (TOPIC_BY_SLUG[s]) return s;
  for (const t of TOPICS) if (t.aliases.includes(s)) return t.slug;
  return null;
}

export const TOOL_CATEGORIES = ['payments', 'analytics', 'attribution', 'ads', 'design', 'AI', 'backend', 'video', 'content', 'email', 'support', 'data', 'dev'];

// Handles that would clash with a site route.
export const RESERVED = new Set(['map', 'experiments', 'bench', 'mcp', 'lab', 'lab-notes', 'api', 'data', 'about', 'builders', 'tools', 'resources', 'skills', 'how-to-use-a-skill', 'sitemap', 'robots', 'og', 'favicon', 'styles', 'app', '404', 'static', 'assets']);
