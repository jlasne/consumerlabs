---
name: paywall-ab-tests
description: "Plan, run and read paywall and pricing A/B tests for a subscription app: which test to run next, side A and side B, 1 change per test, revenue per install as the deciding number, how long to run and how to read the result. Built from paywall tests app builders shared in public. Use it to pick your next test or to decide which variant to keep."
---

# Paywall A/B tests

Run 1 paywall test at a time with the biggest lever first. Keep the side that earns more per install.

This skill covers testing. For how to build the paywall screen, use the paywall-design skill. For which prices and trials to offer, use the pricing-and-trials skill.

## Use this skill when

- You plan your next paywall or pricing test.
- A test ended and you must pick a winner.
- Conversion went up and revenue did not.
- You ship 1 paywall test a quarter and want 1 a week.
- You need a log of past tests your team can read.

## How to apply it

1. Ask for the current paywall and prices, the trial, traffic sources, installs per week and the test tool.
2. Set the deciding number: revenue per install (part 1).
3. Pick the next test from the backlog, biggest lever first (part 2).
4. Write side A, side B and the 1 change between them (part 3).
5. Set the run time from the rules in part 4.
6. When it ends, read it with the steps in part 5.
7. Add it to the test log (part 6).
8. Run the test check (part 7) and return the output format (part 8).

Never invent a number, a result or a builder. Use the user's numbers, or a number from this file with its source. Label any made-up number as an example.

## Part 1. The deciding number

### Revenue per install

Revenue per install (RPI) is total revenue divided by total installs ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)). It decides every paywall test.

It catches what conversion hides:

- A cheaper price can win on conversion and lose on money. Kyan Santiago-Callin's $35 yearly and $9 weekly pair converted at 8.6%. His $40 and $10 pair converted at 7.6% and earned more per user ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)).
- A new plan can raise sign-ups and lower revenue. Adam Lyttle added a weekly plan to a yearly-only paywall and proceeds per user dropped ([source](https://x.com/adamlyttleapps/status/2024827979541708939)).

### The numbers you watch next to it

| Number | What it tells you |
|---|---|
| Paywall view rate | Do people reach the ask? |
| Trial start rate | Does the offer land? |
| Trial to paid | Did the trial show the value? |
| Revenue per install | The number that picks the winner |
| Refunds and tickets | The cost the dashboard hides |

### Know where you start

- North America's median day-35 download-to-paid rate is 2.6%. The top quartile sits above 5.6% and the top 10% at 10.4% ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Western Europe's median is 2.0%, Latin America's 1.5% and India plus Southeast Asia's 1.4% ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Frederick James sets install-to-paid targets: start at 4% and aim for 8% or more ([source](https://x.com/frederickjames/status/2091503229146194334)).
- Connor measured 8.69% of users paying at the end of onboarding, with a $70 lifetime value per paying user ([source](https://x.com/BusDownBonnor/status/2009362825513455655)).

Compare your rate to your own region. A single global median can mislead you.

## Part 2. Pick the next test

### Biggest lever first

Test changes that move money: plan order, plans shown, trials and price. Small tweaks like a button color eat a test slot and teach you little. Test layout before price. In the tests below, builders earned more from how the paywall was set up than from the number on it.

Skip any test whose winner you already ship.

### The backlog, in order

| # | Test | Side A | Side B | What builders saw |
|---|---|---|---|---|
| 1 | Plan order | Monthly first | Yearly first, monthly 1 tap away | Yearly share rose from 60% to 75 to 80% ([Tim Gabe](https://www.youtube.com/watch?v=qJ4qYhTqAz0)) |
| 2 | Extras | Subscription plus credit packs | Subscription only | New subscription revenue up 14% ([Tim Gabe](https://www.youtube.com/watch?v=qJ4qYhTqAz0)) |
| 3 | Trial or discount | Discounted first month | Free trial | Free trial made 140% more revenue ([Tim Gabe](https://www.youtube.com/watch?v=qJ4qYhTqAz0)) |
| 4 | Traffic source | 1 paywall for all | Paid users: fewer trials. Organic: trial or lower price | Each group did better on its own paywall, no lift shared ([Kyan Santiago-Callin](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)) |
| 5 | Exit offer | Nothing on exit | Lifetime plan when they leave checkout | $2,700 from abandoned checkouts ([Frederick James](https://x.com/frederickjames/status/2104522475761455536)) |
| 6 | Number of plans | Weekly and yearly | Weekly, monthly and yearly | Conversion went up ([Frederick James](https://x.com/frederickjames/status/2068346460563743050)) |
| 7 | Style | Full screen | Bottom sheet with 2 plans | The sheet worked a little better ([Kyan Santiago-Callin](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)) |
| 8 | Price pair | Current price | A clearly higher price, no trial | Cheapest pair converted best, higher pairs earned more per user ([Kyan Santiago-Callin](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)) |

Each result comes from 1 app. Your app can land the other way. That is why you test.

### Country and market

- A long, detail-rich paywall lifted revenue 20% in Japan and flopped in the US ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Read every test result by country. A winner in 1 market can lose in the next.

## Part 3. Set up a clean test

### 1 change per test

- Run 1 treatment at a time and change 1 thing per test, unless your download volume is huge ([App Masters](https://www.youtube.com/watch?v=4RpS1BMJEaw)).
- 2 changes at once hide the winner. Chris Raroque spent 6 weeks fixing onboarding and pricing in an older app and revenue rose 41%. The fixes shipped together, so no single fix gets the credit ([source](https://x.com/raroque/status/2122746378560454988)).
- To test price, remove the trial on both sides. Kyan Santiago-Callin ran his price pairs with no trial so price was the only change ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)).

### Split the traffic

- Split new paywall viewers evenly between A and B.
- Run both sides in the same days. Never compare this week to last week.
- Split by traffic source when paid and organic users both arrive. Test each group on its own.

### Write it down before you start

1. The change: 1 sentence.
2. Why you expect it to win: 1 sentence.
3. The deciding number: revenue per install at a set day.
4. The stop date.
5. What you ship if B wins, and what you ship if it loses.

### Tools

- Frederick James runs paywall A/B tests through a remote paywall and keeps it Apple compliant ([source](https://x.com/frederickjames/status/2091503229146194334)).
- Adam Lyttle dropped remote paywall flags as not worth the Apple review risk ([source](https://x.com/adamlyttleapps/status/2108741876123848822)). Keep every variant something you would show App Review.
- Superwall and RevenueCat both run paywall tests. Superwall offers a free AI tool trained on 422 profitable paywall experiments that suggests test ideas from a paywall screenshot ([Superwall](https://www.youtube.com/watch?v=7yLgHeYeQAE)).

## Part 4. How long and how big

### Speed

- Tim Gabe described a team that sped up how tests ship. It went from 1 paywall test every 3 months to 3 or more a month ([source](https://www.youtube.com/watch?v=qJ4qYhTqAz0)).
- Keep each test's loop under 7 days. Benji tests a new pricing setup each week ([source](https://www.youtube.com/watch?v=Vtr3owjmyjc)).

### Size

No builder in this library shared a minimum sample size for paywall tests. Use your test tool's significance readout and these 2 floors:

- Benji warns against drawing a conclusion from samples like 200 users ([source](https://www.youtube.com/watch?v=Vtr3owjmyjc)).
- Nadia Zueva lists running an A/B test on 40 users and trusting it among the ways B2C founders make life harder ([source](https://x.com/nestymee/status/2110717746241826904)).

With low traffic, test fewer and bigger changes. A big change shows up in fewer users than a small one.

### Timing: let the trial end

- On both hard paywalls and freemium, about 1 in 3 conversions happen on day 0 and over 60% within a week ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Hard paywalls spike on days 4 to 7, likely from 7-day trials ending. That spike holds 25.7% of conversions ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Freemium keeps converting late: 22.9% of its conversions land in week 6 or later, against 15.3% for hard paywalls ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).

Rules from that data:

1. Run at least 7 days plus your trial length, so every trial in the test can end.
2. With a free tier, read revenue per install again after week 6. A day-7 read undercounts revenue still on its way ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).

## Part 5. Read the result

### The 5 steps

1. Compare revenue per install for A and B at the set day. The higher one leads.
2. Check conversion. If B converts less and earns more per install, B still wins.
3. Check refunds and support tickets. A price test is a support test too. Arthur's new MediaFast pricing failed and brought more support tickets than ever ([source](https://x.com/arthuryuzbashev/status/2124303372148986345)).
4. Split by country and traffic source. A blended result can hide a loser in 1 group.
5. Ship the winner, log it and start the next test.

### What each result means

| What you see | What it means | What you do |
|---|---|---|
| B converts more, earns more per install | Clear win | Ship B |
| B converts less, earns more per install | Higher value per buyer | Ship B, watch refunds |
| B converts more, earns less per install | Cheaper buyers | Keep A |
| No clear gap at the stop date | The change was too small | Keep A, test a bigger change |
| B wins, refunds or tickets climb | The win may not last | Hold B and recheck in 30 days |

### Recheck the winners

- A paywall win can turn negative through later cancellations, refunds and chargebacks. RevenueCat advises rechecking winning groups at 3 and 6 months ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Stacked wins should show in total revenue. If 5 wins add up to flat revenue, recheck the last 5.
- Break cost per trial down by country, trial length, price and audience. Country alone moves the trial-to-paid median from 19.5% to 34.2% ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).

## Part 6. The test log

Keep 1 row per test in a shared sheet. Fill it before the test starts and again when it ends.

| Field | What goes in it |
|---|---|
| ID and dates | T07, start date, stop date |
| Change | The 1 thing that differs |
| Why | The reason you expect B to win |
| Side A | Exact setup: plans, prices, trial, layout |
| Side B | Exact setup |
| Traffic | Source and countries in the test |
| Deciding number | Revenue per install at day X |
| Installs | Per side |
| Conversion | Per side |
| Revenue per install | Per side |
| Refunds and tickets | Per side |
| Decision | Ship B, keep A or retest |
| Recheck | Dates at 3 and 6 months, with the result |

Example row (the numbers are examples): T07. Yearly first vs monthly first. A: monthly first. B: yearly first, monthly 1 tap away. US, organic. RPI at day 14. A: 4,100 installs, $0.31. B: 4,050 installs, $0.38. Refunds flat. Ship B. Recheck in 3 months.

## Part 7. The test check

Mark each line pass or fail. A line that does not apply counts as a pass.

1. Revenue per install decides the test, at a set day.
2. The test comes from the top of the backlog, or there is a reason to skip ahead.
3. Side A and side B differ by 1 change.
4. A price test runs with no trial on both sides.
5. Traffic splits evenly, both sides in the same days.
6. Paid and organic users are split, or there is a reason to mix them.
7. The run lasts at least 7 days plus the trial length.
8. No call is made on a sample like 40 or 200 users.
9. Refunds and support tickets are read next to revenue.
10. The result is read by country and traffic source.
11. A free tier gets a second read after week 6.
12. The test sits in the log with a 3 and 6 month recheck date.
13. Every number came from the user or carries a source.

## How to count

- Revenue per install: revenue from the installs in the test window divided by those installs. Use the same day count for both sides.
- Conversion: buyers divided by paywall viewers. Say which one you use and keep it.
- Test length: days from the first user in the test to the stop date.
- 1 change: 1 thing a user can see differs between the sides. A new price plus a new trial is 2 changes.

## Part 8. Output format

1. Where you start: the user's conversion and revenue per install, next to the regional median.
2. The next test: its backlog number, side A, side B and the 1 change.
3. The deciding number and the day it is read.
4. Run time and stop date, with the reason.
5. For a finished test: the 5-step read, the row from the results table and the decision.
6. The test log row, filled in.
7. The 2 tests after this one, from the backlog.
8. One line: "Test check: passed X of 13."

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/paywall-ab-tests
