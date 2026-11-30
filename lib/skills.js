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
    slug: "app-money-math",
    live: true,
    added: '2026-11-29',
    title: "App money math",
    tags: ["Pricing", "Analytics", "Paywall"],
    mark: "math",
    one: "LTV, CAC, payback and cash timing for your app, from real builder numbers.",
    description: "Model the unit economics of a subscription app: net revenue after store fees and refunds, LTV by plan, CAC per payer, payback and the cash a month of ads needs. Use it before you spend on ads or when revenue grows and profit doesn't.",
    useWhen: ["You plan to start or raise ad spend", "Ads bring revenue and no clear profit", "You run short of cash while growing"],
    prompts: ["Run my app's money math with the app money math skill", "How long does 1 month of my ad spend take to pay back?"],
    steps: ["Ask for installs, payers, revenue, spend, prices and fees.", "Net out store fees and refunds, then compute LTV by plan.", "Compute CAC per payer, payback and LTV to CAC.", "Return a model sheet, a cash table and red flags."],
    insideList: ["Apple and Google store fees, checked on official pages", "LTV formulas for weekly, monthly and yearly plans", "CAC and payback numbers builders shared", "A cash table for 1 month of ads", "A model sheet with formulas", "8 red flags and a 13-point money check"],
    parts: ["app-money-math-poster"]
  },
  {
    slug: "newsletter-money",
    live: true,
    added: '2026-11-29',
    title: "Newsletter money",
    tags: ["Email", "Newsletter", "Sponsors"],
    mark: "money",
    one: "Price sponsor slots on clicks and raise revenue per subscriber",
    description: "Earn from a newsletter with sponsors priced on clicks, labeled affiliate links, your own product and a paid tier. Use it to price a first sponsor, build a media kit or raise revenue per subscriber.",
    useWhen: ["You want your first sponsor and need a price", "A sponsor asks for a media kit or a report", "Revenue stays flat while the list grows"],
    prompts: ["Price a sponsor slot for my list: 8,000 subscribers, 3% clicks", "Write my media kit and label my affiliate links"],
    steps: ["Work out revenue per subscriber", "Price the slot by subscriber, open and click", "Build the media kit and pitch 20 brands", "Stack affiliates, your product and a paid tier"],
    insideList: ["What a list is worth and when it is ready", "Sponsor pricing formulas with sourced CPMs", "A 1-page media kit and 3 pitch emails", "FTC labels for ads and affiliate links", "A sponsor results report", "A 13-point money check"],
    parts: ["newsletter-money-poster"]
  },
  {
    slug: "operator-playbook",
    live: true,
    added: '2026-11-29',
    title: "Operator playbook",
    tags: ["Retention", "SEO", "Email", "Analytics"],
    mark: "playbook",
    one: "Run your app, blog and newsletter on 1 daily, weekly and monthly routine.",
    description: "Daily, weekly and monthly checklists for your app, blog and newsletter, with sourced targets and the first move when a number is off. Use it to set up your operating rhythm or to run a 30-minute weekly review.",
    useWhen: ["You want a routine after launch", "You run your weekly review", "A number dropped and you need the first move"],
    prompts: ["Set up my operator routine with the operator playbook skill", "Run my weekly review from these numbers"],
    steps: ["Ask for your tools, plans and last month's numbers.", "Map the funnel across the app, blog and newsletter.", "Give the checklists and the tracking sheet.", "Run the review and pick 3 actions."],
    insideList: ["Daily, weekly and monthly lists for each part", "The numbers to watch, with sourced targets", "What to do when a number is off", "A 30-minute weekly review agenda", "A 6-tab tracking sheet", "How the blog, newsletter and app feed each other"],
    parts: ["operator-playbook-poster"]
  },
  {
    slug: "advanced-aeo",
    live: true,
    added: '2026-11-29',
    title: "Advanced AEO",
    tags: ["SEO", "AI search", "Content"],
    mark: "AEO",
    one: "Get your app named by ChatGPT, Perplexity and AI Overviews, then turn it into sales.",
    description: "Answer engine optimization from Ilias Ism's public data and official crawler docs: a 50-question audit, an AI-ready site and a monthly plan in 7 workstreams. Use it when AI answers name your rivals and not you.",
    useWhen: ["AI answers name your rivals and skip you", "ChatGPT states a wrong fact about your app", "You want a monthly AEO plan with quotas"],
    prompts: ["Run the 50-question AEO audit for my app and score my share", "Check my site for AI crawler access, llms.txt and schema"],
    steps: ["Ask 50 buyer questions in 5 AI engines and Google.", "Log who gets named and which pages get cited.", "Fix crawler access, wrong facts and missing listings.", "Run the monthly plan and track AI visits to revenue."],
    insideList: ["The 50-question audit with prompts by intent", "Share of answers and a 7-tab tracking sheet", "Crawler rules checked on OpenAI, Anthropic, Perplexity and Google docs", "llms.txt, schema and IndexNow, with what each does", "A monthly plan in 7 workstreams with a calendar", "How to fix wrong facts in AI answers at the source"],
    parts: ["advanced-aeo-poster"]
  },
  {
    slug: "premium-app-design",
    live: true,
    added: '2026-11-29',
    title: "Premium app design",
    tags: ["Design", "Onboarding", "App screens", "Retention"],
    mark: "design",
    one: "An app that feels crafted, past what AI and default iOS give you.",
    description: "Make an iOS app feel premium with a design direction, haptics, motion, polished states, real art, 1 icon style and onboarding fixes. Use it when your app works but feels generic, or to pick what to polish first.",
    useWhen: ["Your app works but feels AI-built and generic", "Your empty and error screens are plain text", "You have 1 day to polish and need an order"],
    prompts: ["Score my app with the premium app design skill and plan the polish", "Build a haptic map and a motion plan for these screens"],
    steps: ["Ask for the app, the core action, screenshots, stack and time.", "Score point of view, consistency and execution, then write the direction.", "Plan haptics, motion, states, art, sound, icons, type and onboarding.", "Run the 15-point check and return a work plan by time."],
    insideList: ["A 3-axis design score and a direction brief", "Haptic map rules, with Apple's guidelines and APIs", "Animations, transitions and 1 signature moment", "Empty, loading, error, success and limit states", "Mascots, illustrations, sound, icons and type", "What to polish first in 1 hour, 1 day or 1 week"],
    parts: ["premium-app-design-poster"]
  },
  {
    slug: "pass-app-review",
    live: true,
    added: '2026-11-29',
    title: "Pass App Review",
    tags: ["App Store", "Paywall", "Support"],
    mark: "Review",
    one: "An app that clears Apple App Review, with each rule tied to its guideline number.",
    description: "Get your app through Apple App Review: a pre-submit check by area with guideline numbers, a review notes template and a reply plan for rejections. Use it before you submit a new app or update, or after a rejection.",
    useWhen: ["You submit a new app to the App Store", "You ship an update with payments or logins", "Apple rejected your app and you need a reply"],
    prompts: ["Check my app against App Review with the pass App Review skill", "Write a reply to this rejection, citing the guideline"],
    steps: ["Ask what the app does, how it earns and its logins.", "Run the pre-submit check by area, with guideline numbers.", "Write the review notes and set up the demo accounts.", "After a rejection, reply with evidence, call or appeal."],
    insideList: ["The 12 common rejections, mapped to Apple guidelines", "A check for payments, accounts, content, metadata, design and links", "A review notes template, ready to fill", "Demo account rules and review timing from Apple", "4 paths after a rejection, with a reply template", "Matching Google Play rules where verified"],
    parts: ["pass-app-review-poster"]
  },
  {
    slug: "reddit-marketing",
    live: true,
    added: '2026-11-29',
    title: "Reddit marketing",
    tags: ["Content", "SEO", "Analytics"],
    mark: "marketing",
    one: "Get users from Reddit with story posts and helpful comments, without getting banned.",
    description: "Grow an app on Reddit: warm the account before any link, read each subreddit's rules, post first-person stories and let the app come up in the comments. Use it to start on Reddit or fix posts that get removed or bring users who never pay.",
    useWhen: ["You want users from Reddit and have no account history", "Your posts get removed or your account got banned", "Reddit brings users who never pay"],
    prompts: ["Plan my first month on Reddit with the Reddit marketing skill", "Write a first-person story post for my app's subreddit"],
    steps: ["Warm the account for 2 weeks and 20 to 30 karma.", "Copy each subreddit's rules into a rules sheet.", "Post a story with no link and answer when asked.", "Track installs and paying users per subreddit."],
    insideList: ["A 2-week account warm-up before any link", "A rules sheet that copies each subreddit's rules", "The first-person story post format", "Comments that help and a link ladder", "Reddit threads that rank on Google and in AI answers", "A tracking table for installs and paying users"],
    parts: ["reddit-marketing-poster"]
  },
  {
    slug: "founder-led-content",
    live: true,
    added: '2026-11-29',
    title: "Founder-led content",
    tags: ["Content", "Ads", "Analytics"],
    mark: "content",
    one: "Post your own videos that bring downloads, then turn the winners into ads.",
    description: "Grow an app with your own content: short videos, slideshows and X posts, face or faceless, posted daily and judged on downloads. Use it to start posting, fix posts that get views and no installs, or pick posts for ad spend.",
    useWhen: ["You want to post for your app and don't know where to start", "Your posts get views and no installs", "You want to turn a winning post into an ad"],
    prompts: ["Plan my first month of posts with the founder-led content skill", "Write 10 hooks for my app's short videos"],
    steps: ["Check the app shows its result in a 3-second clip.", "Pick face or faceless and start with 1 account.", "Post 3 formats every day with the app in frame.", "Judge posts on downloads and test winners as ads."],
    insideList: ["The 3-second test and a 1-sentence pitch", "Face or faceless, with what builders shared", "The number of accounts to run per niche", "Formats and hooks that kept the app in frame", "Tracking installs per post, not views", "Turning organic winners into paid ads"],
    parts: ["founder-led-content-poster"]
  },
  {
    slug: "referrals-and-viral-loops",
    live: true,
    added: '2026-11-29',
    title: "Referrals and viral loops",
    tags: ["Content", "Analytics", "Retention"],
    mark: "loops",
    one: "Users who bring users, with a reward, an ask and a K-factor you track.",
    description: "Make users bring users: build the share into the core action, reward invites with premium days, place the invite ask and track the K-factor. Use it to add a referral program or a shareable feature.",
    useWhen: ["You add a referral program or invite codes", "A viral spike brought users who left", "You want users to post what the app made"],
    prompts: ["Design a referral program for my app with the referrals skill", "Find the viral loop in my app's core action"],
    steps: ["Check week-1 retention before you push sharing.", "Find the share inside the core action.", "Set the reward, the trigger and the ask.", "Track invites per user and the K-factor."],
    insideList: ["Retention before reach: why spikes fade", "The action as the K-factor, NGL and Wrestle AI", "Premium-day rewards, triggers, caps and Apple rules", "Where to place the invite ask, with copy", "Output worth posting: show the result in 3 seconds", "The 4 numbers: invites, conversion, K-factor, referred share"],
    parts: ["referrals-and-viral-loops-poster"]
  },
  {
    slug: "pick-an-app-idea",
    live: true,
    added: '2026-11-29',
    title: "Pick an app idea",
    tags: ["Content", "Analytics", "Pricing"],
    mark: "idea",
    one: "An app idea with proof people pay, tested before you write the code.",
    description: "Choose an app idea that can make money: find demand that already pays, change 1 thing, name the buyer and test with a fake funnel before you build. Use it before a new app or to pick between ideas.",
    useWhen: ["You want to build an app and have no idea yet", "You have 3 ideas and need to pick 1", "Your app is live and you weigh killing it"],
    prompts: ["Score my 3 app ideas with the pick an app idea skill", "Plan a fake funnel test for my app idea"],
    steps: ["Set the goal: income or fun, and a time box.", "Find demand that pays and change 1 thing.", "Name the buyer and test before you build.", "Ship in weeks and set kill or keep rules."],
    insideList: ["Where to find demand: keywords, reviews, real users", "Copy the category, change 1 thing: 4 options", "The buyer, the outcome and the money math", "Fake funnel, pre-order and interview tests", "A 3-week first version and what to cut", "Kill or keep rules and a 13-point idea check"],
    parts: ["pick-an-app-idea-poster"]
  },
  {
    slug: "ratings-and-reviews",
    live: true,
    added: '2026-11-29',
    title: "Ratings and reviews",
    tags: ["App Store", "Retention", "Support", "Analytics"],
    mark: "reviews",
    one: "More 5-star ratings, asked at the win moment, inside Apple's and Google's rules.",
    description: "Raise your App Store and Google Play rating: the win moment to ask, the native prompt and its limits, review replies and a fix list from bad reviews. Use it to add rating asks to a new app or lift a low rating.",
    useWhen: ["You add a rating ask to a new app", "Your rating sits low or grows slowly", "You need replies for bad reviews"],
    prompts: ["Plan my rating asks with the ratings and reviews skill", "Tag these 30 reviews and write replies to the bad ones"],
    steps: ["Ask for both ratings, the current ask, users and recent reviews.", "Pick the win moment and the conditions that gate the ask.", "Write reply templates and a fix list from bad reviews.", "Run the 14-point check and set weekly metrics."],
    insideList: ["Apple's and Google's prompt limits, with links", "How to pick the win moment and gate the ask", "What the screen before the prompt can and can't say", "Reply rules and before and after templates", "A fix list built from bad reviews", "Weekly metrics and a 14-point check"],
    parts: ["ratings-and-reviews-poster"]
  },
  {
    slug: "meta-ads",
    live: true,
    added: '2026-11-29',
    title: "Meta ads",
    tags: ["Ads", "Content", "Analytics"],
    mark: "ads",
    one: "Meta ads that pay back: weekly creative tests, judged on purchases, scaled in steps.",
    description: "Plan and audit Meta ads for an app: check the funnel, test creator posts as ads every week and judge each ad on purchases. Use it for a first campaign or spend that does not pay back.",
    useWhen: ["You plan your first Meta campaign for an app", "Your ads get clicks and no purchases", "You need to cut or scale ads"],
    prompts: ["Plan my first Meta ads campaign with the Meta ads skill", "Read this ad export and tell me which ads to cut or scale"],
    steps: ["Ask for revenue per install, the funnel numbers and the cash.", "Check the funnel, then set up events and 2 campaigns.", "Test a batch of creator videos in 1 ad set each week.", "Judge each ad on purchases, then cut or scale with the rules."],
    insideList: ["A 4-point readiness test before you spend", "Event setup with the Meta SDK and RevenueCat", "Why the creative is the targeting", "A weekly creative test with fixed budgets", "What to judge: purchases, return, profit", "A 14-point check and a cut-or-scale table"],
    parts: ["meta-ads-poster"]
  },
  {
    slug: "localization",
    live: true,
    added: '2026-11-29',
    title: "App localization",
    tags: ["App Store", "Pricing", "Paywall", "Analytics"],
    mark: "localization",
    one: "New countries picked from your data, with local pages, prices and paywalls.",
    description: "Take a subscription app to new countries: which countries first, what to translate first, local prices, paywall changes and metrics per country. Use it before you add a language, set country prices or run ads abroad.",
    useWhen: ["You pick the next country or language", "You set prices per country", "Your ads work in 1 country and fail in another"],
    prompts: ["Pick my next 3 countries with the localization skill", "Scale my US prices to Germany, Japan and Brazil"],
    steps: ["Ask for downloads, trials, revenue and refunds by country.", "Rank countries and pick up to 3, each with a control.", "Translate in order and set prices by spending power.", "Run the 14-point check and return a test plan."],
    insideList: ["Which countries first, with region benchmarks", "The translation order: store page to onboarding", "Local prices from 1 US ladder", "Apple's price change and consent rules", "Paywall changes by country", "A test plan and a 14-point check"],
    parts: ["localization-poster"]
  },
  {
    slug: "attribution",
    live: true,
    added: '2026-11-29',
    title: "Channel attribution",
    tags: ["Analytics", "Ads", "Content"],
    mark: "attribution",
    one: "Know which channel brings paying users, with 1 question, 1 code and 1 weekly table.",
    description: "Set up attribution for an app: an onboarding question, creator codes, tagged links, Apple Ads data and revenue per source. Use it before a new channel or when you cannot tell what drives sales.",
    useWhen: ["You cannot tell which channel brings payers", "You start paid ads or creators and need tracking", "You wonder if an MMP is worth the cost"],
    prompts: ["Set up attribution for my app with the attribution skill", "Build my weekly report of revenue per channel from these numbers"],
    steps: ["Ask for channels, platforms, revenue tool and spend.", "Pick the tracking stack for your stage.", "Add the question, codes and tagged links.", "Tie revenue to each source and read it every week."],
    insideList: ["The \"where did you hear about us\" screen", "Creator codes and App Store offer codes", "UTM, Stripe and App Store campaign links", "SKAdNetwork and Apple Ads basics", "When an MMP like AppsFlyer is worth it", "A weekly revenue-per-source table"],
    parts: ["attribution-poster"]
  },
  {
    slug: "paywall-design",
    live: true,
    added: '2026-11-29',
    title: "Paywall design",
    tags: ["Paywall", "Onboarding", "App screens"],
    mark: "design",
    one: "A paywall shown at the right moment, with a headline that names the user's result.",
    description: "Design the paywall screen of a subscription app: placement, hard or soft, bottom sheet or full screen, headline, plans and trial line. Use it to build a first paywall or fix one people see and close.",
    useWhen: ["You build the first paywall for your app", "People reach the paywall and close it", "You pick a bottom sheet or a full screen"],
    prompts: ["Design my paywall with the paywall design skill", "Review this paywall screenshot and rewrite the headline and trial line"],
    steps: ["Ask for the app, the onboarding result, plans, trial and current paywall.", "Place the paywall after the result and pick hard or soft.", "Set the layout, headline, plans, button and trial line.", "Run the 13-point check and return the paywall plus 3 tests."],
    insideList: ["Where the paywall sits and hard vs freemium data", "Bottom sheet or full screen, with builder results", "Headline, plan names, button and trial line rules", "Which plans to show first and what to hide", "Second chances for free users", "A 13-point paywall check"],
    parts: ["paywall-design-poster"]
  },
  {
    slug: "pricing-and-trials",
    live: true,
    added: '2026-11-29',
    title: "Pricing and trials",
    tags: ["Pricing", "Paywall", "Free trials"],
    mark: "trials",
    one: "Plans, prices and trial rules that raise revenue per user, from real price tests.",
    description: "Decide what a subscription app charges: weekly, monthly, yearly or lifetime plans, price points, trial length, discounts and exit offers. Use it to price a new app or to fix prices that convert and earn too little.",
    useWhen: ["You price a new subscription app", "You decide on a free trial or a discount", "Revenue per user stays low"],
    prompts: ["Set my plans and prices with the pricing and trials skill", "Should I add a free trial to my yearly plan?"],
    steps: ["Ask for the category, prices, trial, markets and traffic mix.", "Pick the plans: yearly first, plus 1 short plan.", "Set prices, then decide trial, discounts and exit offers.", "Return a price sheet and the price tests to run."],
    insideList: ["Plan mix: yearly, weekly, monthly and lifetime data", "Price points builders tested, with results", "How to set yearly from retention", "Trial or no trial, and trial length data", "Exit offers, intro offers and prices by country", "A 12-point price check"],
    parts: ["pricing-and-trials-poster"]
  },
  {
    slug: "paywall-ab-tests",
    live: true,
    added: '2026-11-29',
    title: "Paywall A/B tests",
    tags: ["Paywall", "Pricing", "Analytics"],
    mark: "tests",
    one: "The paywall tests to run in order, and how to pick the winner on revenue.",
    description: "Plan, run and read paywall and pricing A/B tests: the next test, side A and side B, 1 change per test and revenue per install as the deciding number. Use it to pick your next test or decide which variant to keep.",
    useWhen: ["You plan your next paywall or pricing test", "A test ended and you must pick a winner", "Conversion went up and revenue did not"],
    prompts: ["Plan my next 3 paywall tests with the paywall A/B tests skill", "Read this test result: which variant should I keep?"],
    steps: ["Ask for the paywall, prices, traffic and installs per week.", "Pick the next test from the 8-test backlog.", "Set side A, side B, the run time and the deciding number.", "Read the result in 5 steps and log it."],
    insideList: ["Revenue per install as the deciding number", "8 tests in order, with builder results", "Rules for a clean test: 1 change, even split", "Run time rules from conversion timing data", "A 5-step read and a results table", "A test log template and a 13-point check"],
    parts: ["paywall-ab-tests-poster"]
  },
  {
    slug: "user-personalization",
    live: true,
    added: '2026-11-29',
    title: "Know your users",
    tags: ["Onboarding", "Paywall", "Retention", "Analytics"],
    mark: "users",
    one: "4 onboarding questions, every answer used on the paywall and in pushes.",
    description: "Ask 4 onboarding questions (goal, level, pain, source) and use each answer on later screens, the result screen and the paywall. Use it to design onboarding or to group users by goal for pushes, emails and offers.",
    useWhen: ["You design or fix onboarding questions", "Every user sees the same paywall", "You want user groups for pushes and emails"],
    prompts: ["Pick my 4 onboarding questions with the know-your-users skill", "Map each onboarding answer to my paywall and my pushes"],
    steps: ["Ask for the app, its result and the onboarding funnel.", "Pick the 4 questions, each with 4 options or fewer.", "Map every answer to 2 places it comes back.", "Write the gap, result and paywall copy, then the groups."],
    insideList: ["The 4 questions and the rules for each", "An answer map: where each answer comes back", "The gap screen and the result screen", "Paywall copy by goal and by traffic source", "3 to 5 groups for pushes, emails and offers", "A 14-point check"],
    parts: ["user-personalization-poster"]
  },
  {
    slug: "in-app-chat-support",
    live: true,
    added: '2026-11-29',
    title: "In-app chat",
    tags: ["Retention", "Support", "Notifications", "App Store"],
    mark: "chat",
    one: "Fix problems, save cancels and earn reviews with a person 1 tap away.",
    description: "Plan in-app chat support that keeps users: chat placement, 3 proactive messages, save replies by cancel reason and a weekly fix loop. Use it when you add support chat to a mobile app or when refunds and bad reviews climb.",
    useWhen: ["You add a support chat to your app", "Refunds, cancels or 1-star reviews climb", "You plan a price change"],
    prompts: ["Plan the in-app chat for my app with the in-app chat skill", "Write save replies for my top 4 cancel reasons"],
    steps: ["Place the chat where users get stuck or leave.", "Write 3 messages you send first, each on a trigger.", "Match 1 save offer to each cancel reason.", "Tag every chat, fix the top tag weekly and measure."],
    insideList: ["5 places for the chat button", "3 proactive triggers with timing from builders", "Save replies matched to 5 cancel reasons", "A weekly loop to turn chats into fixes", "A review ask after good moments", "A 14-point check and the metrics to track"],
    parts: ["in-app-chat-support-poster"]
  },
  {
    slug: "usage-flags",
    live: true,
    added: '2026-11-29',
    title: "Usage flags",
    tags: ["Retention", "Analytics", "Notifications", "Email"],
    mark: "flags",
    one: "Catch users the day they stop the action that keeps them, before they cancel.",
    description: "Find the aha action that predicts who stays, write a healthy user rule and flag users who stop in PostHog. Use it to send the right push, email or offer and to watch the cohort against a holdout.",
    useWhen: ["You track events in PostHog and want to act on them", "Paying users grow but revenue stalls", "Users leave around the same week"],
    prompts: ["Find my aha action in PostHog with the usage flags skill", "Write my healthy user rule and the message for each state"],
    steps: ["Compare 5 to 10 candidate actions in a retention breakdown.", "Write the healthy user rule and the 4 states.", "Build the flags as PostHog cohorts or person properties.", "Send 1 message per state change and watch the holdout."],
    insideList: ["A 6-step method to find the aha action", "The healthy user formula and 4 states", "PostHog builds, each linked to its docs", "A message map for 6 state changes", "A weekly watch board with benchmarks", "A 14-point check and the output format"],
    parts: ["usage-flags-poster"]
  },
  {
    slug: "push-notifications",
    live: true,
    added: '2026-11-29',
    title: "Push notifications",
    tags: ["Notifications", "Retention", "Analytics"],
    mark: "notifications",
    one: "Fewer pushes, each tied to an action, proven against a no-push group.",
    description: "Plan push notifications that lift retention: what to send, when and how often, the permission ask, streaks, widgets and copy. Use it when you add pushes, fix a low opt-in rate or see no lift from the pushes you send.",
    useWhen: ["You add pushes to a new app", "Your opt-in rate is low", "Pushes go out and retention stays flat"],
    prompts: ["Plan my push notifications with the push skill", "Write the pre-prompt for my notification permission ask"],
    steps: ["Ask for the core action, current pushes and retention.", "Set up a no-push group to test against.", "Pick up to 4 push types with caps and timing.", "Write the copy and the tracking plan per push."],
    insideList: ["The no-push test and how to run it", "4 push types with triggers and proof", "The permission ask with a pre-prompt", "Caps, timing and a back-off rule", "Streak and widget rules", "A 14-point check"],
    parts: ["push-notifications-poster"]
  },
  {
    slug: "win-back",
    live: true,
    added: '2026-11-29',
    title: "Bring users back",
    tags: ["Retention", "Notifications", "Email", "Pricing"],
    mark: "back",
    one: "Win back users who left with 1 message and 1 offer matched to why.",
    description: "Bring back users who stopped or cancelled: sort them into 4 groups, fix failed billing, save them at cancel and time push, email and in-app messages. Use it when churn rises or when you plan cancel flows and win-back offers.",
    useWhen: ["Churn is rising", "You build or fix a cancel flow", "You plan win-back offers or discounts"],
    prompts: ["Plan my win-back campaign with the win-back skill", "Design my cancel flow and the offer for each reason"],
    steps: ["Ask for the plan mix, cancel reasons and channels.", "Sort leavers into 4 groups and fix billing first.", "Build the save moment and the timeline by channel.", "Write the messages and the tracking plan."],
    insideList: ["4 groups of leavers and how to spot them", "Who comes back, by plan length and category", "The cancel flow: survey, offer, pause, goodbye", "A timeline for push, email and in-app", "Offers matched to each cancel reason", "A 14-point check"],
    parts: ["win-back-poster"]
  },
  {
    slug: "email-segmentation",
    live: true,
    added: '2026-11-29',
    title: "Email segmentation",
    tags: ["Email", "Retention", "Analytics"],
    mark: "segmentation",
    one: "Send each group the email that fits: buyers, quiet readers and new signups.",
    description: "Split an email list by activity, purchases, signup source and interests, with a send rule and a frequency per group. Use it before a launch, when clicks drop or to set sunset rules for quiet readers.",
    useWhen: ["Every email goes to your whole list", "You plan a launch and need to know who gets it", "Readers stopped clicking and complaints rise"],
    prompts: ["Segment my list with the email segmentation skill", "Who should get my launch emails, and who should not?"],
    steps: ["Ask for clicks, replies, purchases and signup sources.", "Score every reader into 4 tiers by last click or reply.", "Add buyer, intent, source and interest tags.", "Return the send matrix, sunset rules and tag sheet."],
    insideList: ["4 activity tiers with day windows", "Intent, buyer and repeat buyer tags", "Source and interest tags, plus app plan groups", "A send matrix: what each group gets and how often", "7 sunset rules, from bounces to final removal", "A 12-point segment check"],
    parts: ["email-segmentation-poster"]
  },
  {
    slug: "email-automations",
    live: true,
    added: '2026-11-29',
    title: "Email automations",
    tags: ["Email", "Retention", "Onboarding"],
    mark: "automations",
    one: "7 email flows that run on their own, each with a trigger, timing and 1 action.",
    description: "Set up welcome, source-based, stay-active, win-back, lapsed subscriber, launch and post-purchase emails with a trigger, timing, goal and 1 action per email. Use it to build flows from zero or fix flows that earn nothing.",
    useWhen: ["Your list has no welcome flow", "Quiet readers and lapsed subscribers never hear back", "You launch a product and need the emails planned"],
    prompts: ["Plan my email flows with the email automations skill", "Build my welcome and win-back flows for my app"],
    steps: ["Ask what the owner sells, the platform and the signup sources.", "Pick the flows in build order, welcome first.", "Write a card per flow: trigger, emails, timing, goal and action.", "Run the flow check and hand each email to email writing."],
    insideList: ["7 flows in build order", "A welcome flow with 5 emails and a resend", "Source-based first emails for 4 sources", "Stay-active, recovery and quiet lane rules", "Lapsed subscriber win-back for apps", "Launch and post-purchase calendars"],
    parts: ["email-automations-poster"]
  },
  {
    slug: "app-store-page",
    live: true,
    added: '2026-11-29',
    title: "App Store page",
    tags: ["App Store", "Analytics", "Ads"],
    mark: "page",
    one: "A store page that turns visitors into downloads, with a test for every change.",
    description: "Write App Store and Google Play pages that convert: screenshots, captions, title, subtitle, keywords, icon, ratings, custom product pages, in-app events and localization. Use it for a new listing, a page that converts poorly or your next screenshot test.",
    useWhen: ["You write the store page for a new app", "Visitors land on your page and few download", "You plan your next screenshot test"],
    prompts: ["Rewrite my App Store page with the App Store page skill", "Plan my next 3 screenshot tests"],
    steps: ["Ask for the current page, rating, conversion and countries.", "Work in order: screenshots, reviews, name, then icon.", "Write captions, title, subtitle and the keyword field.", "Return a test plan with 1 change per test."],
    insideList: ["The first 3 screenshots: rules and caption examples", "Seasonal swaps and Google Play foldable shots", "Title, subtitle, first line and the 100-character field", "When to ask for ratings and how to reply", "Product Page Optimization test rules", "Custom product pages, in-app events, localization"],
    parts: ["app-store-page-poster"]
  },
  {
    slug: "ugc-creators",
    live: true,
    added: '2026-11-29',
    title: "UGC creators",
    tags: ["Content", "Ads", "Analytics"],
    mark: "creators",
    one: "Find, pay and brief creators whose videos bring downloads, then scale 1 winning format.",
    description: "Grow an app with UGC creators: vet them on median views and niche share, pick a pay deal, brief with example videos and judge every video on downloads. Use it to start a creator program or fix one that gets views and no installs.",
    useWhen: ["You want creators to post about your app", "Creator videos get views and no installs", "You have 1 winning format to scale"],
    prompts: ["Set up my creator program with the UGC creators skill", "Write my creator brief and first outreach message"],
    steps: ["Check the core feature shows in a 3-second clip.", "Prove 1 format, then vet creators on 2 numbers.", "Pick a pay deal and write the brief with example videos.", "Track downloads per creator and test the winners as ads."],
    insideList: ["How to vet creators on median views and niche share", "Outreach volume and a first message under 60 words", "5 pay deals with real terms", "A brief of formats with 3 example videos each", "Tracking by creator code and revenue per 1,000 views", "Testing organic posts as paid ads"],
    parts: ["ugc-creators-poster"]
  },
  {
    slug: "apple-ads",
    live: true,
    added: '2026-11-29',
    title: "Apple Search Ads",
    tags: ["Ads", "App Store", "Analytics"],
    mark: "Ads",
    one: "Apple Search Ads that pay back: exact keywords, read 1 by 1, budget raised on proof.",
    description: "Plan and audit Apple Search Ads: check keyword costs first, run brand, category, competitor and discovery campaigns, and read installs per 1,000 impressions per keyword. Use it for a first campaign or an account that spends without paying back.",
    useWhen: ["You plan your first Apple Search Ads campaign", "Your account spends and revenue does not cover it", "You need to cut or raise keywords"],
    prompts: ["Plan my first Apple Search Ads campaign with the Apple Ads skill", "Read this keyword export and tell me which keywords to cut or raise"],
    steps: ["Ask for revenue per install, countries and the keyword export.", "Check each main keyword's cost against what 1 user pays.", "Set up 4 campaigns and 1 exact ad group per paying keyword.", "Read every keyword on its own, then cut or raise with the rules."],
    insideList: ["A cost check to run before you build", "4 campaign types and country tiers", "1 exact-match ad group per paying keyword", "Installs per 1,000 impressions, read per keyword", "Hidden search terms and impression share", "A 14-point check and a cut-or-raise table"],
    parts: ["apple-ads-poster"]
  },
  {
    slug: "seo",
    live: true,
    added: '2026-11-29',
    title: "SEO",
    tags: ["SEO", "Content", "Analytics"],
    mark: "SEO",
    one: "Get your website found on Google and named by ChatGPT, with pages that sell.",
    description: "SEO for app and product websites from Ilias Ism's public data: technical checks, the content gap, commercial pages, backlinks and AI search citations. Use it to start SEO or fix a site with impressions and no revenue.",
    useWhen: ["You start SEO for an app website", "Your site gets impressions and no revenue", "You want ChatGPT to name your product"],
    prompts: ["Plan my next 5 SEO pages with the SEO skill", "Audit my site and list the fixes, links and pages to refresh"],
    steps: ["Run the technical checks: robots.txt and AI crawler access.", "Run the content gap and pick 5 or 6 commercial pages.", "Plan backlinks and the AI search lists to get on.", "Rewrite titles and refresh pages ranked 8 to 20."],
    insideList: ["Technical checks for robots.txt, firewalls and page weight", "The 2-minute content gap flow", "Commercial page types and \"best X\" lists", "Where to get backlinks and what directories are worth", "How to get cited in ChatGPT and AI Overviews", "Search Console reading and title rewrites"],
    parts: ["seo-poster"]
  },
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
