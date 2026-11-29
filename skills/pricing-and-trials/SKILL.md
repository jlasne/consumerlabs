---
name: pricing-and-trials
description: "Decide what a subscription app charges: which plans (weekly, monthly, yearly, lifetime), the price of each, trial or no trial and its length, intro discounts, exit offers and prices by country and traffic source. Built from price tests app builders shared in public. Use it to price a new app or to fix prices that convert and still earn too little."
---

# Pricing and trials

Set plans and prices from what builders measured. Lead with a yearly plan that pays back on day 1. Add a trial only where it earns more.

This skill covers what you charge. For how the paywall looks, use the paywall-design skill. For how to test a price, use the paywall-ab-tests skill.

## Use this skill when

- You price a new subscription app.
- You pick between weekly, monthly, yearly and lifetime plans.
- You decide on a free trial, its length or a discount.
- Conversion looks fine and revenue per user stays low.
- You add an exit offer or set prices by country.

## How to apply it

1. Ask for 6 things: the category, plans and prices, trial setup, main markets, paid or organic split and weeks a payer stays.
2. Pick the plans (part 1).
3. Set a price for each plan (part 2).
4. Decide trial or no trial (part 3).
5. Decide on discounts and exit offers (part 4).
6. Set prices by country and by traffic source (part 5).
7. Run the price check (part 7). Fix every fail.
8. Return the price sheet in the output format (part 8). List each change as a test for the paywall-ab-tests skill.

Never invent a number, a result or a builder. Use the user's numbers, or a number from this file with its source. Label any made-up price as an example.

## Part 1. Pick the plans

### Start with a yearly plan

- Yearly plans earn about 2 times the revenue per install of monthly plans and about 5 times weekly. At day 14 the medians are $0.36, $0.18 and $0.07 ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- A yearly plan pays back on day 1. Benji's app Snag sold yearly plans at $39.99 against a $20 average cost per paying user, so each sale paid back at once ([source](https://www.youtube.com/watch?v=AKA2uYgwUyI)).
- Yearly buyers stay. Median year-1 retention is 28% for yearly, 8% for monthly and about 1% for weekly ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).

### Add 1 short plan next to it

A short plan catches people who won't pay for a year up front.

- **Weekly.** Kyan Santiago-Callin tested $9.99 a week next to a $60 yearly plan. Weekly users who stayed paid about $300 over 30 weeks ([source](https://x.com/kyanbuilds/status/2123889379835867488)).
- **Monthly.** Frederick James sold $7.99 weekly and $49.99 yearly. Adding a $14.99 monthly plan raised conversion ([source](https://x.com/frederickjames/status/2068346460563743050)).
- **The risk.** Adam Lyttle added a weekly plan to a yearly-only paywall and proceeds per user dropped ([source](https://x.com/adamlyttleapps/status/2024827979541708939)).

Rule: every plan you add can pull buyers away from yearly. Add 1 plan at a time and judge it on revenue per user.

### Lifetime: keep it for later

- Frederick James localized prices, screenshots and store text. Then he added a lifetime plan. Revenue rose about 30% ([source](https://x.com/frederickjames/status/2121630458240962794)).
- The changes shipped together, so the lifetime plan gets a share of the credit only.
- Use lifetime as a second way to pay for people who hate subscriptions, or as an exit offer (part 4).

## Part 2. Set the price points

### Start from the market range

The common price range across regions is $4.99 to $6.99 weekly, $7.99 to $9.99 monthly and $29.99 to $39.99 yearly ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).

Builders tested above and below that range:

| Builder | Prices tested | Result |
|---|---|---|
| Kyan Santiago-Callin | $35/yr + $9/wk, no trial | Best conversion, 8.6% ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)) |
| Kyan Santiago-Callin | $40/yr + $10/wk, no trial | 7.6% conversion, more revenue per user ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)) |
| Kyan Santiago-Callin | $60/yr + $20/mo, no trial | Lower conversion, much higher revenue per user ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)) |
| Kyan Santiago-Callin | $29.99 vs $39.99 | $29.99 won ([source](https://x.com/kyanbuilds/status/2094433229763957047)) |
| Frederick James | $7.99/wk, $14.99/mo, $49.99/yr | His general pricing. Yearly above $50 raises refunds ([source](https://x.com/frederickjames/status/2091503229146194334)) |
| Marco | Yearly $30 to $40, weekly $10 to $15 | Advice with no result shared ([source](https://x.com/maxzrco/status/2119823075826942388)) |

Read the table this way: the cheapest price won on conversion. A higher price won on revenue per user. Price on revenue per user.

### Test higher before you test lower

- Higher-priced apps convert more downloads to paid. The day-35 median is 2.8% for high-priced apps and 1.4% for low-priced ones ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- High-priced apps post a day-14 median revenue per install of $0.61, against $0.08 for low-priced ones ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Lose It! doubled its yearly price from $40 to $80. The higher price gave it room to pay for ads ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Arthur cut prices and gave discounts on MediaFast. Complaints got louder, people quit faster and refund requests came in ([source](https://x.com/arthuryuzbashev/status/2124418354899460485)).

### Set the weekly price under a coffee

- Kyan Santiago-Callin keeps weekly plans at $6 to $7. Above that, people rush to cancel when they see the charge ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)).

### Set the yearly price from how long people stay

- Adam Lyttle prices yearly at 3 times weekly. His users stay about 3 weeks before they churn ([source](https://x.com/adamlyttleapps/status/2024827979541708939)).
- Your multiplier is your own retention. Find the weeks a weekly payer stays on average. The yearly price should beat what that payer brings in.

Example: weekly payers stay 4 weeks at $6.99. That's $27.96. A yearly plan at $29.99 or more earns at least as much up front.

## Part 3. Trial or no trial

### The data

- Tim Gabe shared a test of a free trial against a discounted first month. The free trial made 140% more revenue ([source](https://www.youtube.com/watch?v=qJ4qYhTqAz0)).
- Connor offered a free trial on a yearly plan. His refund rate hit its highest level ever ([source](https://x.com/BusDownBonnor/status/2126116581591962074)).
- Frederick James launches with a hard paywall and no trial ([source](https://x.com/frederickjames/status/2091503229146194334)).
- Kyan Santiago-Callin ran his 3 price pairs with no trial, so price was the only change ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)).

### If you run a trial, pick the length on purpose

- Longer trials convert better. Trials of 17 to 32 days convert at a 42.5% median, 5 to 9 days at 37.4% and 4 days or less at 25.5% ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Most cancels happen at once. 55.4% of 3-day trials and 39.8% of 7-day trials get cancelled right after they start ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Put the trial on the plan where refunds stay low. Watch refunds for 30 days after a trial launches.

### Decision

1. New app, no data: no trial. Hard paywall, yearly plus 1 short plan.
2. Organic traffic and a product that needs a few days to show value: test a 7-day trial on the yearly plan.
3. Refunds climb after a trial launch: move the trial off the yearly plan or drop it.
4. Never decide by conversion alone. Decide by revenue per install after refunds.

## Part 4. Discounts, intro offers and exit offers

### Intro offers

- A paid intro offer charges a small first payment, then the full price. An example: $0.99 for the first month, then the full yearly price.
- RevenueCat reports paid intro offers build commitment, cut trial abuse and bring in cash sooner than free trials ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Test it against your trial. In Tim Gabe's test above the free trial beat the discount.

### Exit offers

- Frederick James shows a lifetime plan when people leave checkout. It made $2,700 from abandoned checkouts ([source](https://x.com/frederickjames/status/2104522475761455536)).
- Show the exit offer only on exit. Shown up front, it trains users to skip the main plans.
- Keep it compliant. Adam Lyttle dropped abandon offers as not worth the Apple review risk ([source](https://x.com/adamlyttleapps/status/2108741876123848822)). Weigh the money against the risk.

### Discounts as a fix

A price cut to fix weak sales brings in buyers who value the app less (Arthur, part 2). Fix the paywall or the onboarding first.

## Part 5. Price by country and by traffic source

### By country

- Frederick James sets 1 US price ladder, then scales it to each country's spending power. A $10 US price becomes $4 in the Philippines ([source](https://x.com/frederickjames/status/2114347402819690646)).
- Use App Store Connect price tiers per country. Track trial starts, paid conversion and revenue per install by country for 4 weeks.

### By traffic source

- Kyan Santiago-Callin sends paid ad users to paywalls with fewer free trials. Organic users see other paywalls, with trials or lower prices ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)).
- Paid users cost money to bring in, so their price must pay back that cost. Organic users cost nothing to bring in, so a trial can earn its keep there.
- He shared no exact lift. Test each source on its own.

## Part 6. Rules that held up

- Judge every price on revenue per user after refunds.
- Raise the price before you add a plan.
- Add 1 plan at a time.
- Keep the weekly price under $7 unless a test says otherwise.
- Keep the yearly price at or under $50 unless a test says otherwise.
- Keep the trial off a plan where it raises refunds.
- Save discounts for exits, win-backs and countries with less spending power.
- Treat a price change as a support change. Tag every ticket about price or billing while a new price runs.

## Part 7. The price check

Mark each line pass or fail. A line that does not apply counts as a pass.

1. A yearly plan exists and pays back the cost of a paying user on day 1.
2. The paywall shows 2 plans, or there is a reason for more.
3. The weekly price sits at $7 or less, or a test backs a higher one.
4. The yearly price is set from the weeks a short-plan payer stays.
5. The yearly price shows as a weekly or monthly figure for comparison.
6. Trial or no trial is a stated choice, with the traffic source in mind.
7. A trial has a stated length and a refund watch.
8. Any exit offer shows only on exit.
9. Prices are scaled by country.
10. Paid and organic traffic have their own setup, or a reason to share 1.
11. Each price change has a test plan judged on revenue per install.
12. Every number came from the user or carries a source.

## How to count

- Revenue per install: total revenue divided by total installs, over the same window.
- Revenue per user: total revenue from buyers divided by the count of buyers.
- Weekly equivalent: yearly price divided by 52. $39.99 a year is $0.77 a week.
- Yearly multiplier: yearly price divided by weekly price. $29.99 against $9.99 is 3 times.
- Payback day: cost per paying user divided by revenue per payer per day. A yearly plan above the cost pays back on day 1.

## Part 8. Output format

1. The price sheet as a table: plan, US price, weekly equivalent, trial, who sees it.
2. 1 line on why the yearly price sits where it does, from the user's retention.
3. Trial decision: yes or no, the length and the plan it sits on.
4. Exit offer: the offer and when it shows, or "none".
5. Country rule: the base market and how the rest scale.
6. Traffic rule: what paid users see and what organic users see.
7. One line: "Price check: passed X of 12."
8. Up to 3 price tests for the paywall-ab-tests skill, each as A versus B.

Example of item 1 (the prices are examples):

| Plan | US price | Weekly equivalent | Trial | Who sees it |
|---|---|---|---|---|
| Yearly | $39.99 | $0.77 | 7 days, organic only | Everyone |
| Weekly | $6.99 | $6.99 | None | Everyone |
| Lifetime | $49.99 | n/a | None | Exit offer only |

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/pricing-and-trials
