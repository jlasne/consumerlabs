// The skill library: each skill bundles resources into one SKILL.md an AI can load
// (Agent Skills format: name + description frontmatter, then instructions and knowledge).
// The site shows each skill with a cover, an explanation and a download; the MCP serves them too.
import { readFileSync, existsSync } from 'node:fs';
import { SITE } from './data.js';
import { loadResources } from './resources.js';

// The open-source home of every skill: skills/<slug>/SKILL.md in this repo.
export const REPO = 'https://github.com/jlasne/consumerlabs';
export const skillRepo = (s) => `${REPO}/tree/main/skills/${s.slug}`;
const SKILL_DIR = new URL('../skills/', import.meta.url);

export const SKILLS = [
  {
    slug: 'email-writing',
    live: true,
    added: '2026-11-29',
    title: 'Email writing',
    tags: ['Email', 'Subject lines', 'Newsletter', 'Copywriting'],
    mark: 'writing',
    one: 'Subject lines people open and emails that get 1 click, written like you talk.',
    description: 'Write emails people open, read and act on: 3 subject lines, preview text and a body in talking language with 1 action per email. The full copywriting rules are inside, so it works on its own. Use it for newsletters, welcome emails, launches, win-backs and cold emails.',
    useWhen: ['You write a newsletter, a welcome email or a launch', 'Your emails get opens and no clicks', 'You need a subject line people open'],
    prompts: ['Write my welcome email with the email writing skill', 'Give me 3 subject lines for this newsletter and fix the body'],
    steps: ['Find the reader, the result and the 1 action.', 'Write the body in talking language: value first, then the ask.', 'Write 3 subject lines and a preview for each.', 'Run the email check and the copy check, then return the email.'],
    insideList: ['Talking language: 7 rules to sound like 1 person', '3 subject lines with counts, plus preview text', '1 action per email, 2 to 5 links', 'Notes for 6 email types', 'The 17 copywriting rules and 156 phrases to cut', 'A 20-point email and copy check'],
    parts: ['email-writing-poster']
  },
  {
    slug: 'copywriting-rules',
    live: true,
    added: '2026-11-29',
    title: 'Copywriting rules',
    tags: ['Copywriting', 'Email', 'App Store', 'Social posts', 'App screens', 'Ads'],
    mark: 'rules',
    one: 'Write emails, posts, store pages and app screens that read like a person wrote them.',
    description: "Jeremy Lasne's 17 copywriting rules and 158 phrases to cut. Use it to write or rewrite any email, post, landing page, App Store text or app screen so it is short, specific and sounds human.",
    useWhen: ['You write an email, a post, a landing page or App Store text', 'A draft sounds like AI wrote it', 'You want one clear action per piece'],
    prompts: ['Rewrite my App Store description with the copywriting rules', 'Check this email against the 17 rules and fix every line that breaks one'],
    steps: ['Read the draft or the brief.', 'Apply the 17 rules line by line: short words, data over adjectives, one action.', 'Cut every phrase from the words-to-avoid list.', 'Return the new copy, then list the rules you applied.'],
    insideList: ['17 rules, each with a before and after', '158 phrases to cut, in 9 groups', 'House rules and notes by format', 'A 20-point self-check', 'The output format'],
    parts: ['copywriting-rules', 'email-copy-rules']
  },
  {
    slug: 'paywall-ab-tests',
    title: 'Paywall A/B tests',
    mark: 'A/B tests',
    one: 'The paywall tests to run, in order, with what to compare and what to watch.',
    description: 'The paywall A/B tests app builders ran: plan order, traffic source, trial or discount, extras, exit offers, number of plans and paywall style. Use it to plan, run and read paywall and pricing tests for a subscription app.',
    useWhen: ['You plan your next paywall or pricing test', 'Conversion is fine but revenue per install is low', 'You set prices for a new subscription app'],
    prompts: ['Plan my next 3 paywall tests with the paywall skill', 'Read this test result: which variant should I keep?'],
    steps: ['Ask for the current paywall, prices, trial setup and traffic sources.', 'Pick the next test from the 7 A/B tests, biggest lever first.', 'Write side A, side B and the number that decides the winner.', 'Remind the rules of a clean test: 1 change, revenue per install, enough buyers.'],
    parts: ['paywall-playbook']
  },
  {
    slug: 'email-list-playbook',
    title: 'Email list playbook',
    mark: 'playbook',
    one: 'Grow an email list, keep it warm and turn it into sponsor money and sales.',
    description: 'A 10-chapter method to grow, segment and monetize an email list or newsletter: cadence, sponsors, automations, segmentation, win-backs, list value and human copy. Use it to set up or fix any newsletter or email program.',
    useWhen: ['You start a newsletter or an email list for your app', 'Opens and clicks are dropping', 'You want sponsors or product sales from your list'],
    prompts: ['Audit my newsletter with the email list playbook', 'Set up my welcome and win-back automations from the playbook'],
    steps: ['Ask for the list size, opens, clicks, tool and what the owner sells.', 'Sort readers into the 4 warmth tiers.', 'Pick the chapter that fixes the biggest leak first.', 'Give 3 next steps, each with the number to watch.'],
    parts: ['email-why-the-email-list', 'email-good-emails-and-cadence', 'email-money-from-the-list', 'email-automations', 'email-segmentation', 'email-outreach-and-follow-ups', 'email-what-your-list-is-worth', 'email-supporting-systems', 'email-source-based-sequences', 'email-write-like-a-human']
  },
  {
    slug: 'email-templates',
    title: 'Email templates',
    mark: 'templates',
    one: 'Welcome, win-back, launch, upsell, source and sponsor emails, ready to fill.',
    description: 'Fill-in email templates for subscription apps and newsletters: welcome emails, win-back emails, product launches, upsell and cross-sell offers, source sequences and a sponsor kit. Use it to write a whole sequence in minutes.',
    useWhen: ['You need a welcome or win-back sequence today', 'You launch a product to your list', 'You pitch or price a sponsor'],
    prompts: ['Write my 3-email welcome sequence from the templates', 'Fill the product launch template for my new app'],
    steps: ['Ask for the niche, the offer, the audience and the voice.', 'Pick the template that fits the goal.', 'Fill every bracket. Keep 1 action per email.', 'Run the copy check before handing it over.'],
    parts: ['email-template-welcome', 'email-template-re-engagement', 'email-template-product-launch', 'email-template-offers', 'email-template-source-sequences', 'email-template-sponsor-kit']
  },
  {
    slug: 'email-benchmarks',
    title: 'Email benchmarks',
    mark: 'benchmarks',
    one: '100+ sourced numbers to judge your opens, clicks, unsubscribes and list value.',
    description: '100+ sourced email benchmarks (open, click, unsubscribe and complaint rates by platform, niche and list size) plus one definition for every metric. Use it to judge whether a newsletter or email program is healthy.',
    useWhen: ['You wonder if your open or click rate is good', 'You price a sponsor slot', 'You report email results'],
    prompts: ['Compare my newsletter numbers to the email benchmarks', 'Is a 2% click rate good for my niche?'],
    steps: ['Ask for the platform, the niche and the numbers.', 'Pick the matching benchmark rows, with source and year.', 'Say where the list stands and what to fix first.', 'Never quote a number that is not on the sheet.'],
    parts: ['email-benchmarks', 'email-definitions']
  }
];

export const skillPath = (s) => `/skills/${s.slug}`;
export const skillCover = (s) => `/skills/${s.slug}.png`;

let cache;
export function loadSkills(db) {
  if (cache && cache.db === db) return cache.value;
  const res = loadResources(db);
  const value = SKILLS.filter((s) => s.live).map((s) => {
    const parts = s.parts.map((slug) => res.bySlug[slug]).filter(Boolean);
    const knowledge = parts.map((r) => `## ${r.title}\n\n${r.body.replace(/^# .*\n+/, '').replace(/^(#{1,5}) /gm, '#$1 ')}`).join('\n\n---\n\n');
    const file = new URL(`${s.slug}/SKILL.md`, SKILL_DIR);
    const written = existsSync(file) ? readFileSync(file, 'utf8').trim() : '';
    const md = written || [
      '---',
      `name: ${s.slug}`,
      `description: ${JSON.stringify(s.description)}`,
      '---',
      '',
      `# ${s.title}`,
      '',
      s.one,
      '',
      '## Use this skill when',
      ...s.useWhen.map((u) => `- ${u}`),
      '',
      '## How to apply it',
      ...s.steps.map((x, i) => `${i + 1}. ${x}`),
      '',
      'Cite the source named next to any number you use. For the experiments behind it, connect the consumerlabs MCP: ' + `${SITE.url}/mcp`,
      '',
      '# Knowledge',
      '',
      knowledge,
      '',
      `From the consumerlabs.app skill library: ${SITE.url}${skillPath(s)}`
    ].join('\n');
    return { ...s, repo: skillRepo(s), parts, md, inside: s.insideList || parts.map((r) => r.title), onePager: parts.find((r) => r.kind === 'one-pager') || null };
  });
  cache = { db, value };
  return value;
}

// ---------- MCP answers ----------
export function listSkills(db) {
  const skills = loadSkills(db);
  return { text: [`${skills.length} skills in the consumerlabs.app library. Read one in full with get_skill and its slug.`, '', ...skills.map((s) => `- ${s.slug}: ${s.title}. ${s.one} Use it when: ${s.useWhen.join('; ')}. ${SITE.url}${skillPath(s)}`)].join('\n') };
}

export function getSkill(db, slug) {
  const skills = loadSkills(db);
  const q = String(slug || '').trim().toLowerCase().replace(/^\/?skills\//, '').replace(/\.md$/, '');
  const s = skills.find((x) => x.slug === q) || skills.find((x) => x.slug.includes(q) || x.title.toLowerCase().includes(q));
  if (!s) return { error: true, text: `No skill "${slug}". Call list_skills to see the slugs.` };
  return { text: s.md };
}
