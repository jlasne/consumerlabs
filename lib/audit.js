// The audit prompt. One text, two places: the MCP server serves it as the
// "audit_my_app" prompt, and the /mcp page shows it to copy into any AI.

const STEPS = `1. Call list_topics. Then call search_experiments for each topic that matters for my app: paywall and pricing, onboarding, App Store page, ads, content and retention.
2. For each topic, compare my app to what other builders tested. Say what I already do, what I miss and what the builder's result was. If a topic has few experiments, call ask_research on it.
3. Give me my 3 next steps, ordered by expected impact on revenue. For each step: what to change, the experiment behind it and how to measure it in 14 days.

Rules: cite the builder (@handle) or the source author, and the source link, for every experiment you use. If no experiment covers a point, say so. Never invent numbers.`;

// The version people copy from the page and fill in.
export const AUDIT_TEMPLATE = `Use the consumerlabs.app MCP to audit my app.

My app: [what it does and who it is for]
Price: [your plans, like $6.99/week and $49.99/year]
Now: [downloads and revenue per month]
Users come from: [App Store search, TikTok, ads, creators...]

${STEPS}`;

// Ready prompts for the AI agents page. Each one uses the consumerlabs.app MCP.
export const AGENT_PROMPTS = [
  { title: 'Audit my app', text: AUDIT_TEMPLATE },
  {
    title: 'Fix my paywall',
    text: `Use the consumerlabs.app MCP. Search the paywall experiments, then review my paywall.

My plans and prices: [weekly, monthly, yearly, lifetime]
Trial: [yes or no, how long]
Paywall conversion now: [%]

Give me 3 changes to test, in order, each with the experiment behind it, the builder and the source post.`
  },
  {
    title: 'Plan my next 4 weeks',
    text: `Use the consumerlabs.app MCP to plan my next 4 weeks of growth tests.

My app: [what it does]
Revenue now: [$ per month]
Users come from: [channels]

One test per week. For each: what to change, the experiment it copies (builder and source post) and the number to watch.`
  }
];

// The version the MCP server returns, filled with what the user typed.
export function auditPrompt({ app, goal }) {
  return `Use the consumerlabs.app tools to audit my mobile app.

My app: ${app}${goal ? `\nMy goal: ${goal}` : ''}

${STEPS}`;
}
