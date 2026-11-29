---
name: paywall-design
description: "Design the paywall screen of a subscription app: where it sits, hard or soft, bottom sheet or full screen, the headline, the plans on screen, the button and how the trial terms read. Built from paywalls app builders shipped and measured. Use it to design a first paywall or to fix one that people see and close."
---

# Paywall design

Design a paywall that shows up right after the user sees their result, names that result in the headline and asks for 1 tap.

This skill covers the screen itself. For what to charge, use the pricing-and-trials skill. For what to test next, use the paywall-ab-tests skill.

## Use this skill when

- You build the first paywall for a subscription app.
- People reach the paywall and close it.
- You pick between a hard paywall and a free tier.
- You choose between a bottom sheet and a full-screen paywall.
- You write the headline, plan names, button and trial line.

## How to apply it

1. Ask for 5 things: the app, the result users see in onboarding, plans and prices, the trial and the current paywall.
2. Place the paywall (part 1). Pick hard or soft.
3. Pick the layout (part 2).
4. Write the headline, plan names, button and trial line (part 3).
5. Set the plans on screen: the count, the order and what to hide (part 4).
6. Decide what else goes on the screen and what stays off (part 5).
7. For a free tier, add the second chances (part 6).
8. Run the paywall check (part 7). Fix every fail.
9. Return the paywall in the output format (part 8).

Never invent a number, a result, a review or a builder. Use the user's numbers, or a number from this file with its source. Label any made-up number as an example.

## Part 1. Where the paywall sits

### Show it at the high point

The paywall goes right after the user sees their own result in onboarding. That is the moment they know what they get.

- Build the steps before it: a few questions and a short demo. Then show the result made from their answers.
- Kyan Santiago-Callin's ToneAdapt shows the gap first: the song's gear next to the user's gear, then how the app closes it. Social proof and the paywall come right after ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)).
- Make the gap personal. ToneAdapt has users search their own gear among 4,000 guitars and amps ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)).
- A paywall shown before the result asks for money before the user knows what it buys. Move it after.

Why it matters: optimizing paywall conversion is usually easier than doubling top-of-funnel traffic, since you pay for traffic and the extra conversion is free ([Benji](https://www.youtube.com/watch?v=AKA2uYgwUyI)).

### Hard paywall or free tier

A hard paywall blocks the app until the user pays or starts a trial. A free tier (freemium) lets them use part of it for free.

- Hard paywalls converted a median 10.7% of downloads to paid by day 35. Freemium converted 2.1% ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- A hard paywall brings close to double the revenue per payer of freemium ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- After a full year, retention is close to equal for both ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Frederick James starts new apps with a hard paywall and no trial ([source](https://x.com/frederickjames/status/2091503229146194334)).

Default: start hard. Pick a free tier when the app needs repeat use to show its value, or when serving a free user costs you close to nothing. Then use part 6.

### Who pays

Name the buyer before you write a word. The user and the payer can be 2 people.

- Adam Lyttle's Piano Pals works because parents want a game for their kids. Teens and young adults won't pay ([source](https://x.com/adamlyttleapps/status/2080068771352551451)).
- For a kids app, write the headline around what the parent sees in their child.

## Part 2. The layout

### Bottom sheet or full screen

- Kyan Santiago-Callin moved from full-screen paywalls to a bottom sheet with 2 plans. The sheet worked a little better and he stopped the full-screen ones ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)).
- The app stays visible behind a sheet. 2 plans keep the choice small.
- His lift was small and from 1 app. Ship the sheet as your default, then test it against a full screen with the paywall-ab-tests skill.

### Build the sections from your category

- Frederick James studied 100+ paywalls and built a 5-section paywall from the sections they shared. It made $10,578 in 62 days at about 10% average conversion ([source](https://x.com/frederickjames/status/2114347402819690646)).
- Screenshot 10 paywalls from apps in your category. List the sections that repeat. Build yours from that list.
- A section that shows up on 8 of 10 paywalls is one your users expect.

### Fit the market

- A long, detail-rich paywall lifted revenue 20% in Japan. The same design flopped in the US, where clean designs with punchy copy won ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Default to clean and short for the US. Test a longer version in markets where it may fit.

### Scroll or no scroll

- 59 to 76% of paywalls scroll, depending on the category ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Keep the headline, the plans and the button on the first screen. Anything below the fold is support.

## Part 3. The words

### Headline: the result they saw

The headline restates the result from onboarding, in the user's own terms.

- Use their answers: their goal, number, gear and name.
- Inject customer details such as first name, current plan and feature name into the copy. RevenueCat reports this makes the offer personal and lifts conversion ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- 1 result per headline. Under 8 words where you can.

Before: Unlock Premium Features Today!
After: Your plan to run 5K in 8 weeks is ready.

### Plan names in plain words

- Say the length and the price: "Yearly $39.99" and "Weekly $6.99". Skip names like "Pro Max".
- Show the yearly plan as a weekly or monthly figure under its price, so the user can compare.
- Highlight 1 plan. Highlighted pricing sits on 74.5% of paywalls ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).

### The button

- "Continue" is the most common paywall button label. "Subscribe" and "Start Free Trial" come next ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- With a trial, say it on the button: "Start my 7-day free trial".
- Without a trial, "Continue" works. The plan above it already states the price.

### The trial line

State the terms once in plain words, right under the button.

- Say 3 things: how long the trial lasts, the date of the first charge and the price after it.
- Add how to cancel. "Cancel anytime" near the button is a common reassurance line ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Free trial wording sits on a median 54.0% of paywalls ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).

Before: Try free! Cancel anytime*
After: Free for 7 days, then $39.99 a year starting March 12. Cancel anytime in Settings.

Write every line with the copywriting rules: short words and numbers over adjectives.

## Part 4. The plans on screen

### Number of plans

- Default to 2 plans: yearly plus weekly or monthly. Kyan Santiago-Callin's winning sheet showed 2 ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)).
- Paywalls with more than 1 plan sit at a median 59.2% ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Fewer choices can win. Tinder used machine learning to show each user 1 best plan and reported multimillion-dollar yearly revenue gains ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Adding or removing a plan changes revenue. Decide it with the pricing-and-trials skill and test it before you ship.

### Which plan first

- Tim Gabe shared a test: the yearly plan shown first, monthly 1 tap away. The share of buyers picking yearly rose from 60% to 75 to 80% ([source](https://www.youtube.com/watch?v=qJ4qYhTqAz0)).
- Put the yearly plan first and pre-select it.

### What to hide

- In the same video, hiding AI credit packs from the paywall raised new subscription revenue 14% ([source](https://www.youtube.com/watch?v=qJ4qYhTqAz0)).
- Keep add-ons, packs and lifetime plans off the main paywall. Offer them later, in the app or on exit.

## Part 5. What else goes on the screen

### Keep

- The result or a picture of it.
- Social proof that is real: a rating, a review or a user count you can show.
- 3 to 5 benefits, each 1 short line with a number where you have one.
- The trial line and the restore purchases link.
- A clear close button on a soft paywall.

### Leave off

- Countdown timers. They appear on 1.4% or less of paywalls, and progress bars on 0.2% or less ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Fake urgency and fake reviews. Frederick James lists offers that pressure or mislead and made-up testimonials among tactics Apple rejects ([source](https://x.com/frederickjames/status/2114347402819690646)).
- Extra paywalls stacked in onboarding without a plan. Frederick James says they must be tasteful, listed in review notes and approved by Apple ([source](https://x.com/frederickjames/status/2114347402819690646)).
- Tricks you can't defend in review. Adam Lyttle dropped remote paywall flags and abandon offers as not worth the Apple review risk ([source](https://x.com/adamlyttleapps/status/2108741876123848822)).

### The rating ask

- Frederick James asked for a rating during onboarding and tweaked a minimal paywall until it reached 3 to 4% conversion ([source](https://x.com/frederickjames/status/2068346460563743050)).
- Both changed at once, so the credit is shared. Treat it as an idea to test.

## Part 6. Second chances for free users

Use these only with a free tier.

- **A weekly paywall on open.** Showing free users the paywall on app open once a week drove 15% of new revenue with no backlash. The more generous the free tier, the more users accept the ask ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- **A reverse trial.** When a user closes the paywall, give premium for a few days with no card. Then take it away. This lifted freemium conversion from 0.4% to 4.5% with traffic and price unchanged ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- **The paywall at a limit.** When a user hits the free limit, show what they used and the date it resets. Then show the paywall.

## Before and after

| Part | Before | After |
|---|---|---|
| Headline | Go Premium | Your tone match for "Hotel California" is ready |
| Plans | Pro, Pro+, Ultimate, Lifetime, Credits | Yearly $39.99 (pre-selected), Weekly $6.99 |
| Button | Unlock now!!! | Start my 7-day free trial |
| Trial line | *Terms apply | Free for 7 days, then $39.99 a year. Cancel anytime. |
| Placement | Paywall on screen 2 of onboarding | Paywall right after the personal result |

The prices in this table are examples.

## Part 7. The paywall check

Mark each line pass or fail. A line that does not apply counts as a pass.

1. The paywall comes right after the user sees their own result.
2. The buyer is named: user, parent or team.
3. Hard or soft is a stated choice with a reason.
4. The headline restates the user's result in under 8 words where possible.
5. Each plan says its length and price in plain words.
6. The yearly plan sits first and is pre-selected.
7. 2 plans, or a stated reason for more.
8. Add-ons, packs and lifetime plans stay off the main screen.
9. The button says what happens next.
10. The trial line states length, first charge date, price after and how to cancel.
11. No timers, fake urgency or reviews you can't show.
12. Headline, plans and button fit on the first screen.
13. Every number on the screen came from the user or carries a source.

## How to count

- Plans: each price option a user can pick on the main screen. A hidden exit offer does not count.
- Headline words: every word, number and name. "5K" is 1 word.
- Sections: each block with its own job, such as the headline, benefits, proof, plans, button and trial line.
- First screen: what shows on a 6.1-inch phone with no scroll.

## Part 8. Output format

1. Placement: the screen before the paywall and why, in 2 lines.
2. Type: hard or soft, with 1 line of reason.
3. Layout: bottom sheet or full screen, plus the sections in order.
4. The copy, ready to paste: headline, benefits, plan names, button, trial line.
5. Plans on screen: the order, the pre-selected plan and what stays hidden.
6. For a free tier: the second chances you add.
7. One line: "Paywall check: passed X of 13."
8. Up to 3 tests to run next with the paywall-ab-tests skill, each as A versus B.

Example of item 4:

Headline: Your plan to run 5K in 8 weeks is ready.
Benefits: 3 runs a week, set to your pace. Voice cues on every run. A new plan when you miss a day.
Plans: Yearly, $39.99 ($0.77 a week). Weekly, $6.99.
Button: Start my 7-day free trial
Trial line: Free for 7 days, then $39.99 a year starting March 12. Cancel anytime in Settings.

The prices and dates in this example are examples.

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/paywall-design
