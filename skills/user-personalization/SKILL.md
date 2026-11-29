---
name: user-personalization
description: "Know your users: the 4 onboarding questions to ask (goal, level, pain, source), how to use each answer back on later screens, the result screen and the paywall, and how to group users by goal for pushes, emails and offers. Use it to design or fix onboarding questions, or when every user sees the same result screen and paywall."
---

# Know your users

Ask 4 questions in onboarding. Then use every answer again on later screens, the paywall and every push and email after.

## Use this skill when

- You design onboarding questions for a new app, or fix the ones you have.
- Your result screen or paywall says the same thing to every user.
- You want to group users by goal or persona for pushes, emails or offers.
- Onboarding completion is fine and the paywall still converts low.

This skill covers what you ask and how you use it. For push timing and the permission ask, use the push-notifications skill. For users who left, use the win-back skill.

## How to apply it

1. Ask the user for 6 things: the app, the 1 result it gives, the current onboarding screens in order, completion per step, paywall conversion and the traffic sources.
2. Pick the 4 questions and their answer options (part 1).
3. Map each answer to at least 2 places it comes back (part 2).
4. Write the result screen and the gap screen from the answers (part 3).
5. Personalize the paywall (part 4).
6. Define 3 to 5 user groups and what each gets later (part 5).
7. Set up the numbers to watch (part 6). Run the check (part 7) and return the output format (part 8).

Never invent a number, a result, a builder or a quote. Use the user's numbers or a number from this file with its source. Label any made-up number as an example.

## Part 1. The 4 questions

A question earns its screen only if its answer changes something later. If no later screen changes, cut the question.

| # | Question | What it tells you | Where it comes back |
|---|---|---|---|
| 1 | Goal: "What do you want first?" | The result they came for | Plan, result screen, paywall headline, push copy |
| 2 | Level: "Where are you today?" | The starting point | Starting plan, the gap screen |
| 3 | Pain: "What stops you now?" or "Why does it matter to you?" | The reason behind the goal | Gap screen, paywall reasons, win-back message |
| 4 | Source: "How did you hear about us?" | The channel and its intent | Paywall version, creator pay, ad budget |

### Rules for each question

- **4 options at most.** Frederick James keeps quizzes to 4 options and aims for 75%+ onboarding completion ([source](https://x.com/frederickjames/status/2091503229146194334)).
- **Ask the goal, then the why.** Adrian Partain's app growth iceberg puts "ask their goal then why" at level 3. "A plan built from their answers" sits on the same level, where fewer apps go ([source](https://www.consumerlabs.app/)).
- **Taps beat typing.** Adam Lyttle uses a questionnaire or an interactive demo to move users "from consuming mode to participation mode" ([source](https://x.com/adamlyttleapps/status/2095303777125601448)).
- **Read data they already have.** Aesty dropped the step where users photograph clothes. It now builds the closet from the camera roll in about 2 minutes, all on the phone ([source](https://x.com/nestymee/status/2099502353208791428)).
- **Ask the source in the flow.** Wrestle AI asks an attribution question right after its social proof screen ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)). Pep AI puts a creator code in onboarding (Adrian Partain, [source](https://www.consumerlabs.app/)).
- **Keep sign-in out of the way.** Kyan Santiago-Callin says an account screen costs at least 5% of users on its own. He put his right before the personal result and now advises no sign-in at all ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)).
- **Set the length from data.** Frederick James ran a 13-step onboarding and iterated until 85%+ finished it ([source](https://x.com/frederickjames/status/2068346460563743050)). He calls about 12 screens a fair guide ([source](https://x.com/frederickjames/status/2091503229146194334)).
- **Treat "more questions" as a test.** lazyjakee advises a longer funnel with more questions, copied from top fitness apps. He shared no result ([source](https://x.com/lazyjakee/status/2123382409429492223)).

### Write the options in the user's words

Each option is a result the user can picture. Skip labels like "Beginner" when a concrete level fits.

Before: "Tell us about your fitness level." (free text box)
After: "Where are you today? I can't run 1 km yet / I run 1 to 3 km / I run 5 km / I run 10 km or more." (example)

Before: "Select your interests."
After: "What do you want first? Sleep through the night / Fall asleep faster / Wake up on time / Nap without grogginess." (example)

## Part 2. Use every answer back

Each answer comes back at least twice. An answer that never comes back tells the user you did not listen.

| Answer | Comes back on | Example line |
|---|---|---|
| Goal | Next screen | "Run 5 km. Got it. Here is how week 1 looks." |
| Goal | Plan screen | "Your 8-week plan to run 5 km" |
| Level | Plan start | "You run 1 to 3 km today, so week 1 starts at 2 km." |
| Pain | Gap screen | "You said evenings get busy. Your runs fit in 20 minutes." |
| Name | Every screen after | "Sam, your plan is ready." |
| Source | Paywall version | Paid-ad users see the version built for them (part 4) |

All example lines above are examples.

### Rules

- **Use the name and the answers everywhere.** Frederick James's rule: "Personalise everything to the user", starting with their name ([source](https://x.com/frederickjames/status/2114347402819690646)).
- **Echo the answer on the next screen.** The user sees the tap land.
- **Match the proof to the goal.** On the loading screen, show a review from a user with the same goal.
- **Teach a feature when they reach it.** RevenueCat advises in-context prompts while users are engaged, over teaching it all in onboarding ([source](https://www.revenuecat.com/state-of-subscription-apps/)).
- **Store every answer as a user attribute.** Your paywall tool, push tool and email tool all read from it (part 5).

## Part 3. The result screen and the gap

The result screen shows the user their own plan or score, built from their answers. The gap screen comes right before it and makes the problem personal.

### The order that worked for ToneAdapt

Kyan Santiago-Callin's ToneAdapt runs this flow ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)):

1. A few questions.
2. A mini demo the user plays with.
3. The user searches their own gear among 4,000 guitars and amps.
4. A diagram of where their tone differs from the song's, and how the app fixes it.
5. Their personal result. Then social proof and the paywall.

His point on the gap: "Their rig isn't yours, right? The same settings won't allow you to sound like that song on your gear." A generic problem that fits anyone does not do this job.

### Rules

- **Build the gap from 2 answers:** the goal and the level. "You want X. You are at Y. Here is the distance."
- **Show how the app closes it.** This mechanism screen is the one most onboardings skip.
- **Lead with the outcome.** Cal AI users cared about how they would look in summer, not that the app used AI ([source](https://www.consumerlabs.app/)).
- **Put the result before any ask.** RevenueCat finds Day 0 dominates both trial starts and paid conversions ([source](https://www.revenuecat.com/state-of-subscription-apps/)).

Before: "Your personalized plan is ready! Let's get started."
After: "Sam, you run 2 km today. In 8 weeks you run 5 km. That's 3 runs a week of 20 minutes each." (example)

## Part 4. The paywall

The paywall is the last screen of the story the answers told. Its headline is their goal.

- **Put their attributes in the copy.** RevenueCat reports that first name, current plan and feature name in paywall copy make the offer personal and lift conversion ([source](https://www.revenuecat.com/state-of-subscription-apps/)).
- **Show 1 best plan per user.** RevenueCat says decision overload kills conversion. Tinder saw multimillion-dollar yearly gains from surfacing 1 predicted best product per user ([source](https://www.revenuecat.com/state-of-subscription-apps/)).
- **Split by source.** Frederick James says a paywall can change with ad attribution or the referring platform, if done right ([source](https://x.com/frederickjames/status/2114347402819690646)). Kyan sends paid-ad users to paywalls with fewer free trials and compares conversion by source ([source](https://www.consumerlabs.app/kyanbuilds)).
- **Repeat the gap in 1 line** above the plans: "From 2 km to 5 km in 8 weeks." (example)
- **Know your end-of-onboarding number.** BusDownBonnor reported 8.69% onboarding conversion with $70 lifetime value per paying user ([source](https://x.com/BusDownBonnor/status/2009362825513455655)). That is 1 app, so use it as a reference point.

Before: "Go Premium. Unlock all features."
After: "Sam, run your first 5 km by March 30. Start your plan." (example)

## Part 5. Group your users and use the groups

Group by goal first. Add level or source only when a group gets too big to share 1 message.

### How to build the groups

1. Take the goal question. Each option becomes a group.
2. Keep 3 to 5 groups. Merge any group under 10% of new users into its closest neighbor (rule of thumb).
3. Name each group by its goal: "5 km runners", never "Segment B".
4. Write 1 line per group: what they want, what stops them, what the app gives them.

### What each group gets later

| Channel | What changes by group | Source or note |
|---|---|---|
| Push | The reminder names their goal and their next step | Timing and caps: push-notifications skill |
| Email | Welcome flow and topics match their goal | Signup-data segments lifted clicks 54.79%. Interest segments lifted clicks 74.53% with 25.65% fewer unsubscribes (MailerLite, via [consumerlabs.app](https://www.consumerlabs.app/)) |
| Offer | Discount or pause matches price sensitivity and churn risk | RevenueCat calls lifecycle offers targeted tools for price-sensitive and churn-risk segments ([source](https://www.revenuecat.com/state-of-subscription-apps/)) |
| Cancel flow | The goodbye names what they came for | Mobbin: personalize what they give up, since generic templates fail ([source](https://www.youtube.com/watch?v=MQOfPYSYr70)) |
| Paywall | Source decides trial or no trial | Kyan, part 4 |

Segmented email sends earned 100.95% more clicks than unsegmented ones (Mailchimp 2017, via [consumerlabs.app](https://www.consumerlabs.app/)).

## Part 6. Measure and learn

Analytics shows where users drop. Calls show why. You need both.

- **Track every step from day 1.** One builder measured the onboarding funnel with anonymous analytics and reached almost 90% completion ([source](https://x.com/frederickjames/status/2101642058976862678)).
- **Watch users go through it.** Chris Raroque did 30 onboarding calls in 2 weeks and shipped 933 updates from what he saw ([source](https://x.com/raroque/status/2120267991514337332)).
- **Ask to talk at the right moment.** Brawler shows a popup after the third app open asking users to talk to a founder. The team blocks 1 hour a week for those calls ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)).
- **Pay for feedback when you need it fast.** Benji paid users $20 for a 10-minute feedback call ([source](https://www.youtube.com/watch?v=AKA2uYgwUyI)).
- **Fix in a focused block, then compare revenue.** Raroque spent 6 weeks fixing onboarding and pricing in an older app. Revenue rose 41% ([source](https://x.com/raroque/status/2122746378560454988)).
- **Change 1 thing per test.** Compare the new flow against the old on completion and first key action.

### The numbers to watch

- Completion of each question screen.
- Onboarding completion, start to paywall.
- Trial start and paid conversion, by group and by source.
- Day 7 retention by group.
- Revenue per install by group.

A group that converts well and retains poorly needs a better first week. A group that retains well and converts poorly needs a better paywall.

## Part 7. The check

Mark each line pass or fail. Fix every fail and run it again.

1. There are 4 questions or fewer, each with 4 options or fewer.
2. The goal question comes first and the why question follows it.
3. Every answer comes back in at least 2 places, listed in the answer map.
4. The next screen after each question echoes the answer.
5. The source question or a creator code is in the flow.
6. No sign-in screen sits before the personal result.
7. The gap screen uses the user's own goal and level.
8. A screen shows how the app closes the gap.
9. The paywall headline states the user's goal with their name.
10. The paywall shows 1 recommended plan.
11. There are 3 to 5 groups, each named by its goal.
12. Each group has a push angle, an email angle and an offer.
13. Every step has a tracked completion rate.
14. Every number came from the user or carries a source.

## How to count

- Questions: every screen that asks the user to pick or type. A demo tap does not count.
- Options: every answer choice on 1 screen. "None of these" counts.
- Comes back: a screen, push, email or offer that uses the answer in its words or its logic.
- Completion: users who finish the step divided by users who saw it.

## Part 8. Output format

Return these 6 blocks, in order:

1. **The 4 questions**, each with its answer options.
2. **The answer map:** a table of answer, where it comes back and 1 example line.
3. **The gap screen and the result screen**, with copy ready to paste.
4. **The paywall headline and subline**, with 1 version per traffic source if sources differ.
5. **The groups:** name, 1-line profile, push angle, email angle, offer.
6. **The numbers to watch**, then 1 line: "Check: passed X of 14."

Write every line of copy with the copywriting rules: short words, data over adjectives, 1 action per screen.

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/user-personalization
