// The "Make it yours" prompt on each experiment page: the person pastes it
// into Claude, Cursor or ChatGPT to apply the experiment to their own app.

const FALLBACK = {
  paywall: ['Map my current paywall: plans, prices, trial and when it shows.', 'Change one thing to match the experiment, nothing else.'],
  onboarding: ['List my onboarding screens in order, with what each one asks.', 'Change the screens the experiment points at, nothing else.'],
  'app-store': ['Review my App Store page: icon, title, subtitle and the first 3 screenshots.', 'Draft the new version, then set it up as an A/B test in App Store Connect.'],
  ads: ['Look at my current ads and spend per channel.', 'Set up one small test that copies the experiment, with a fixed budget.'],
  content: ['Look at what I post today and where.', 'Write 5 posts or video scripts that copy the format of the experiment.'],
  retention: ['Map what brings users back today: habits, notifications, cancel flow.', 'Add the one change from the experiment, nothing else.'],
  building: ['Look at how I build and ship today.', 'Turn the experiment into one change I can make this week.']
};

export function implementPrompt(x, origin) {
  const steps = x.steps && x.steps.length ? x.steps : FALLBACK[x.topic] || FALLBACK.building;
  const who = `${x.builder}${x.handle ? ` (@${x.handle})` : ''}${x.app ? `, on ${x.app}` : ''}`;
  return `Help me apply a tested idea to my consumer app.

What they did: ${x.change}
What happened: ${x.result || 'result not shared'}
Who: ${who}
Source: ${x.url}

First, ask me one question at a time: what my app does, its stage, and how this part of my app works today.

Then adapt it to my app:
${steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}
${steps.length + 1}. Write the exact copy, design notes or code I need, in my stack.
${steps.length + 2}. Tell me which number to watch for 14 days, and what result means it worked.

If my app is too different for this to fit, say so and suggest a closer experiment from ${origin}/experiments.`;
}
