// The audit prompts. The AI asks the person about their app first, then
// compares it with everything in the consumerlabs.app MCP. The /ai page shows
// them to copy; the MCP serves the full audit as the "audit_my_app" prompt.

const RULES = `Cite the builder or speaker and the source link for every point. If nothing in the MCP covers a point, say so. Never invent numbers.`;

const COMPARE = `Then compare my app with what builders did at my stage and one stage ahead. Use search_experiments on each topic, and ask_knowledge where experiments are thin.`;

const FULL = {
  title: 'Full audit',
  text: `Use the consumerlabs.app MCP to audit my mobile app.

First, interview me. Ask one question at a time and wait for my answer:
1. What does the app do, and who is it for?
2. What stage is it at: idea, building, just launched, or making money?
3. My numbers now: downloads, paywall conversion, revenue per month.
4. My price, my plans, and whether I offer a trial.
5. Where my users come from today.
6. What I already tried, and what happened.

${COMPARE} Cover paywall and pricing, onboarding, App Store page, ads, content and retention.

Give me:
- What I already do well, with the experiment that backs it.
- What I miss, with what it earned for others.
- My 3 next steps, ordered by expected revenue impact, each with the number to watch for 14 days.

${RULES}`
};

const PAYWALL = {
  title: 'Paywall and pricing audit',
  text: `Use the consumerlabs.app MCP to audit my paywall.

First, interview me. Ask one question at a time and wait for my answer:
1. What does the app do, and what stage is it at?
2. My plans and prices, and whether I offer a trial.
3. When the paywall shows, and what it looks like.
4. My install-to-paid conversion and revenue per month.
5. What I already tested on the paywall, and what happened.

${COMPARE}

Give me 3 paywall tests to run, in order. For each: what to change, the experiment it copies, what it earned for them and the number to watch.

${RULES}`
};

const GROWTH = {
  title: 'Growth audit',
  text: `Use the consumerlabs.app MCP to audit how my app gets users.

First, interview me. Ask one question at a time and wait for my answer:
1. What does the app do, who is it for, and what stage is it at?
2. Downloads and revenue per month now.
3. Every channel I use today: App Store search, TikTok, Instagram, creators, ads, others. What each one brings.
4. What I already tried to grow, and what happened.
5. My budget and hours per week for growth.

${COMPARE} Cover App Store page, content, creators and ads.

Give me a 4-week plan: one test per week. For each: what to do, the experiment it copies, what it earned for them and the number to watch.

${RULES}`
};

export const AGENT_PROMPTS = [FULL, PAYWALL, GROWTH];

// The MCP prompt: with details typed in, the AI skips the questions it can answer.
export function auditPrompt({ app, goal } = {}) {
  if (!app && !goal) return FULL.text;
  return `${FULL.text}

What I already told you:${app ? `\nMy app: ${app}` : ''}${goal ? `\nMy goal: ${goal}` : ''}
Skip the questions this answers.`;
}
