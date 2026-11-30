---
name: app-money-math
description: "Model the unit economics of a subscription app: revenue per install, install-to-paid rate, LTV by plan (weekly, monthly, yearly), store fees, refunds, CAC per payer, payback period, LTV to CAC and cash timing. Built from builder revenue and ad spend posts and the RevenueCat 2026 benchmarks. Use it before you spend on ads, when ads bring revenue and no profit, or when you need a money model you can trust."
---

# App money math

Know what 1 install, 1 payer and 1 month of ads are worth before you spend. Then spend only where the first payment covers the cost of the payer.

This skill covers the numbers. For which plans and prices to set, use the pricing-and-trials skill. For how the paywall looks, use the paywall-design skill. For which ad brought which payer, use the attribution skill.

## Use this skill when

- You plan to start or raise ad spend.
- Ads bring revenue and you can't tell if they make money.
- You need LTV, CAC and payback for a plan mix.
- You run out of cash while the dashboard says you are profitable.
- You want a simple model sheet you can update each week.

## How to apply it

1. Ask for 8 inputs: installs, payers, revenue, ad spend, plan mix, prices, refund rate and the store fee tier. Ask for the window they cover.
2. Turn gross revenue into net revenue (part 2).
3. Measure the funnel rates and revenue per install (part 3).
4. Compute LTV for each plan from real retention (part 4).
5. Compute CAC per payer from spend and payers (part 5).
6. Compute payback and LTV to CAC (part 6).
7. Map the cash timing of 1 month of ads (part 7).
8. Fill the model sheet (part 8). Run the red flag scan (part 9) and the money check (part 10).
9. Return the result in the output format (part 11).

Never invent a number, a result or a builder. Use the user's numbers, or a number from this file with its source. Label any made-up number as an example.

## Part 1. The 2 equations

Benji runs the apps at 10X Studio. He starts from first principles: profit is revenue minus cost ([Benji, The Financials of Building a Consumer App](https://www.youtube.com/watch?v=wHQMCmKeUI4)).

Per user, it reads ([Benji](https://www.youtube.com/watch?v=AKA2uYgwUyI)):

```
Profit per user = LTV - CAC - variable cost
```

- **LTV** is what a payer brings in over their whole life, after store fees and refunds.
- **CAC** is what you spend to get 1 paying user. It counts payers, not installs ([Benji](https://www.youtube.com/watch?v=gZnyPdVIKjQ)).
- **Variable cost** is what each user costs to serve. For an API-wrapper app, Benji puts it near $1 per user ([source](https://www.youtube.com/watch?v=AKA2uYgwUyI)).

Why the 3rd term matters: Benji's Door AI reached $10,000 MRR. Its cost per user was higher than its revenue with zero ad spend, so he shut it down ([source](https://www.youtube.com/watch?v=AKA2uYgwUyI)). His rule: the only way you lose in the app game is by losing money ([source](https://www.youtube.com/watch?v=AKA2uYgwUyI)).

## Part 2. From gross to net revenue

Every dashboard number starts gross. Your model runs on net.

### Store fees (from the official pages, Nov 2026)

| Store | Rate | Rule |
|---|---|---|
| Apple, standard | 30% in a subscriber's 1st year, 15% after 1 year of paid service | You receive 70%, then 85% ([Apple](https://developer.apple.com/app-store/subscriptions/)) |
| Apple, Small Business Program | 15% | Up to $1M in proceeds in the prior calendar year, or new to the store. Above $1M in the current year, the standard rate applies to future sales ([Apple](https://developer.apple.com/app-store/small-business-program/)) |
| Google Play, most markets | 15% on auto-renewing subscriptions | Any revenue level. Other sales pay 15% on the first $1M a year and 30% above ([Google](https://support.google.com/googleplay/android-developer/answer/112622)) |
| Google Play, US, EEA, UK | 10% + 5% billing fee on subscriptions | From June 30, 2026. Australia and Japan from September 30, 2026 ([Google](https://support.google.com/googleplay/android-developer/answer/112622)) |

- Apple's Small Business Program is not automatic. You apply for it ([Apple](https://developer.apple.com/app-store/small-business-program/)).
- Trial days don't count toward Apple's year of paid service ([Apple](https://developer.apple.com/app-store/subscriptions/)).
- Under $1M a year on both stores, use 15% in the model.

### Tax and tools

- Frederick James counts about 20% local VAT, the 15% Apple fee and 1% for RevenueCat or Superwall ([source](https://x.com/frederickjames/status/2091503229146194334)).
- He targets the US first. US prices carry no VAT, and a European subscriber's $10 pays about $6.50 ([source](https://x.com/frederickjames/status/2091503229146194334)).
- Ad dashboards report revenue before fees. Convert to net before you compare it with spend.

### Refunds

- Median refund rate: 3.4% in North America and 7.7% in India and Southeast Asia. The middle half of apps sits at 2% to 8% in every region ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- By category, most cluster at 3% to 4%. Productivity is highest at 4.7% and Travel lowest at 2.5% ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Connor's refund rate hit its highest level when he put a free trial on the yearly plan ([source](https://x.com/BusDownBonnor/status/2126116581591962074)).

```
Net revenue = gross revenue x (1 - store fee) x (1 - refund rate) - tool fees
```

## Part 3. Funnel rates and revenue per install

### The rates to track

- **Install-to-paid rate** and **trial-to-paid rate** (formulas in How to count).
- **Revenue per install (RPI):** total revenue divided by total installs ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).

### What builders and benchmarks show

| Source | Number |
|---|---|
| RevenueCat, 2026 | Median day-35 download-to-paid: 2.6% in North America, 2.0% in Western Europe ([source](https://www.revenuecat.com/state-of-subscription-apps/)) |
| RevenueCat, 2026 | Hard paywall median 10.7% against 2.1% for freemium ([source](https://www.revenuecat.com/state-of-subscription-apps/)) |
| Frederick James | Install-to-paid starts at 4%. Aim for 8% or more ([source](https://x.com/frederickjames/status/2091503229146194334)) |
| Connor | 8.69% onboarding conversion with a $70 LTV per payer ([source](https://x.com/BusDownBonnor/status/2009362825513455655)) |
| Kyan Santiago-Callin | 8.6% conversion on a $35/yr + $9/wk paywall, no trial ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)) |
| RevenueCat, 2026 | Median day-14 RPI: $0.36 for yearly-led apps, $0.18 monthly, $0.07 weekly ([source](https://www.revenuecat.com/state-of-subscription-apps/)) |
| RevenueCat, 2026 | Median day-60 RPI: $0.38 in North America, $0.08 in India and Southeast Asia ([source](https://www.revenuecat.com/state-of-subscription-apps/)) |

### Why conversion is the cheapest lever

Benji's funnel math: 100,000 visitors at 10% paywall conversion give 10,000 payers. Double conversion to 20% and you get 20,000. That equals doubling traffic, and you don't pay for it ([Benji](https://www.youtube.com/watch?v=wHQMCmKeUI4)).

Rule: fix the funnel before you buy traffic for it.

## Part 4. LTV by plan

### The formula

Benji's version ([source](https://www.youtube.com/watch?v=wHQMCmKeUI4)):

```
LTV = net revenue per payer per month x average months a payer stays
```

Build it per plan. A blended LTV hides the plan that loses money.

### Weekly

Weekly LTV = net weekly price x average weeks a payer stays.

- Adam Lyttle sees weekly payers stay about 3 weeks before they churn ([source](https://x.com/adamlyttleapps/status/2024827979541708939)).
- Kyan Santiago-Callin had weekly payers at $9.99 who paid about $300 over 30 weeks ([source](https://x.com/kyanbuilds/status/2123889379835867488)). Those are the payers who stayed, not the average.
- Weekly retention: 5% to 15% median at 6 months and about 1% at year 1 ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).

### Monthly

```
Monthly LTV = net monthly price x (1 + r1 + r1 x r2 + r1 x r2 x r3 + ...)
```

r1 is your 1st renewal rate, r2 the 2nd and so on.

- First monthly renewal median: 53% to 61%. 2nd: 65% to 77%. 3rd: 73% to 82% ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Monthly retention median: 14% to 26% at 6 months and 8% at year 1 ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- A Superwall guest put the 12-month LTV of a monthly plan near $40 ([Superwall](https://www.youtube.com/watch?v=7yLgHeYeQAE)).

### Yearly

Yearly LTV = net yearly price x (1 + first renewal rate + ...).

- The full year is paid on day 1 ([Benji](https://www.youtube.com/watch?v=wHQMCmKeUI4)).
- Yearly retention median: 28% at year 1. First renewal median: 23% to 40% ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Month 1 holds 35% of yearly cancellations. A cancel stops the renewal. The year already paid stays, minus refunds ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).

### LTV rules

- Sanity check, all plans: median realized LTV per payer is $23 in year 1. Top quartile: $44 or more ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Price tier moves it: $62.19 for high-priced apps, $28.75 mid and $10.69 low ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Use realized LTV: money already collected from a cohort. Projected LTV is a guess.
- For ad decisions, cap LTV at 12 months. A payback that needs year 2 is a bet.
- Recheck winning cohorts at 3 and 6 months. Cancellations, refunds and chargebacks can turn a win negative ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).

### An LTV lever to test: loyalty-decay pricing

Jeremy Lasne's note proposes a price that drops the longer a user stays. His example: €20 in month 1 and €19.80 in month 2, down to a floor of 50% off. A user who cancels and returns pays full price again (Jeremy Lasne, Lab note, Oct 2026).

- The aim: make staying the user's own financial interest, so retention rises.
- The risk he names: a lower visible price can weaken the first-month anchor on the paywall.
- No result is shared yet. Run a small A/B with the paywall-ab-tests skill before a rollout.

## Part 5. CAC per payer

CAC per payer = ad spend / new paying users from that spend. Benji's definition: true CAC is marketing spend divided by paying users ([source](https://www.youtube.com/watch?v=wHQMCmKeUI4)).

### What builders paid

| Builder | Spend | Result | CAC per payer |
|---|---|---|---|
| Marco | €897 in 1 week | 397 installs, 26 subs, $889 revenue. "Not worth it yet" ([source](https://x.com/maxzrco/status/2123817394950782987)) | About €34.50 |
| George Lampropoulos | $2,500 | $40 in sales, 2 subs ([source](https://x.com/GeorgeLampro20/status/2121033609389756670)) | $1,250 |
| Benji, Snag | n/a | Yearly at $39.99 ([source](https://www.youtube.com/watch?v=AKA2uYgwUyI)) | $20 average |
| Superwall guest | Meta | Close to 2x return ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)) | $24 CPA |

- Adam Lyttle ran a video creative at $11.03 per install ([source](https://x.com/adamlyttleapps/status/2045308641381945724)). Divide by your install-to-paid rate to get CAC per payer.
- A Superwall guest paid $15 to $25 per trial start ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)). Divide by trial-to-paid to get CAC per payer.
- The same guest says a new Meta pixel can burn about $2,000 in its first 2 weeks before returns improve ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)). Budget for it.
- Adrià Martinez spent $2,000 on Apple Ads in a month. Search Match ran at 7 installs per 1,000 impressions. It never paid back and he paused it (Adrià Martinez, Nov 2026 post).

### CAC rules

- Count payers, not installs or trials.
- Watch CAC climb as you scale. Faster spend raises CAC ([Superwall](https://www.youtube.com/watch?v=7yLgHeYeQAE)). Rivals bidding on Meta raise it too ([Benji](https://www.youtube.com/watch?v=gZnyPdVIKjQ)).
- Test the market before you blame the app. Marco's same app and creatives lost money in Germany and made money in the US ([source](https://x.com/maxzrco/status/2124181795948331503)).

## Part 6. Payback and LTV to CAC

### Payback period

```
Payback (months) = CAC per payer / net revenue per payer per month
```

Benji's worked numbers ([source](https://www.youtube.com/watch?v=AKA2uYgwUyI)):

- CAC $30 and a 15% store fee.
- Monthly at $9.99 nets $8.49. Payback takes about 3.5 months.
- Yearly at $59.99 nets $50.99 on day 1. Payback is day 1.

Snag sold yearly at $39.99 against a $20 average CAC. Each sale paid back the moment the user paid ([Benji](https://www.youtube.com/watch?v=AKA2uYgwUyI)).

### LTV to CAC

LTV to CAC = LTV per payer / CAC per payer.

- Benji: break even on the first purchase and you are profitable on LTV to CAC ([source](https://www.youtube.com/watch?v=AKA2uYgwUyI)).
- Frederick James aims for profit on the first transaction ([source](https://x.com/frederickjames/status/2076981359751352623)).
- His creative rule: give each TikTok creative $50. After $50, scale it only if CPA is under LTV ([source](https://x.com/frederickjames/status/2080603050327097694)).

Rule: the first net payment should cover CAC. Renewals are then profit.

### Use price to fix payback

Lose It! saw paid acquisition barely work at $40 a year. It doubled the price to $80 to have room to compete on paid channels ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).

## Part 7. Cash timing

### The trap

CAC is paid up front. Subscription revenue comes back over time. An app can be profitable on paper and still run out of cash when payback is long ([Benji](https://www.youtube.com/watch?v=wHQMCmKeUI4)).

- Frederick James notes you need cash reserves to sustain ad spend. Ads stop when the money runs out ([source](https://x.com/frederickjames/status/2091503229146194334)).
- Yearly plans bring 12 months of revenue on day 1. That cash goes straight back into ads ([Benji](https://www.youtube.com/watch?v=AKA2uYgwUyI)).
- Hard paywalls convert about 5 times the freemium rate, so cash arrives sooner ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Freemium keeps converting into week 6 and beyond. A day-7 return report undercounts it ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Store payouts arrive after the sale. Ad platforms charge as you spend. Add the payout delay to the cash plan.

### What 1 month of ads costs before it pays back

Track each month of spend as its own cohort:

1. Write the spend for the month.
2. Divide by CAC per payer to get new payers.
3. Split payers by plan from the plan mix.
4. Month 1 cash: yearly payers x net yearly price, plus monthly payers x net monthly price.
5. Each later month: payers still active x net monthly price.
6. Keep a running total that starts at minus the spend.
7. The month the total turns positive is the payback month. The lowest point is the cash you must hold.

Worked example (every input here is an example):

- $3,000 spend at $30 CAC per payer gives 100 payers.
- 50 pick yearly at $39.99 (nets $33.99). 50 pick monthly at $9.99 (nets $8.49).
- Monthly renewals: 60% at cycle 1 and 70% at cycle 2. Then 80% each cycle. Refunds left out.

| Month | Monthly payers left | Net cash in | Running total |
|---|---|---|---|
| 1 | 50 | $2,124 | -$876 |
| 2 | 30 | $255 | -$621 |
| 3 | 21 | $178 | -$443 |
| 4 | 17 | $143 | -$300 |
| 6 | 11 | $91 | -$95 |
| 8 | 7 | $58 | +$37 |

This month of ads pays back in month 8. Spend $3,000 every month and each new cohort opens a fresh $876 hole. Hold enough cash to cover the stack.

Change 1 input and rerun. In this example, CAC at $20 makes month 1 positive.

## Part 8. The model sheet

1 row per month of spend. Columns and formulas:

| Column | Formula |
|---|---|
| A. Ad spend | Input |
| B. Installs | Input |
| C. New payers | Input |
| D. Install-to-paid | C / B |
| E. CAC per payer | A / C |
| F. Yearly share | Input |
| G. Net yearly price | Price x (1 - store fee) x (1 - refund rate) |
| H. Net monthly or weekly price | Same formula |
| I. Month 1 net cash | C x F x G + C x (1 - F) x H |
| J. Revenue per install | Gross revenue / B |
| K. 12-month LTV per payer | From part 4, by plan, then weighted by F |
| L. LTV to CAC | K / E |
| M. Payback month | First month the running total turns positive (part 7) |
| N. Profit per payer | K - E - variable cost per payer |

Use 1 currency for every column. Update it once a week with the user's real numbers.

### Margin check

- Frederick James puts a typical margin near 30% on paid ads only. About 40% takes high skill and about 50% is the ceiling for big companies ([source](https://x.com/frederickjames/status/2091503229146194334)).
- Chris Raroque moved Amy's margin from 25% in month 1 to about 75% by cutting running costs ([source](https://x.com/raroque/status/2033074312068874721)).

## Part 9. Red flags

Stop and fix before you add spend when you see these:

1. **CAC per payer above the first net payment.** You pay to grow and wait months for the money back.
2. **Revenue close to spend.** Marco's $889 against €897 was revenue before fees, so the loss was larger ([source](https://x.com/maxzrco/status/2123817394950782987)).
3. **Clicks with no buyers.** Kyan Santiago-Callin had an ad at 19% CTR with no purchases. An ad at 1.5% CTR hit 4x return ([source](https://x.com/kyanbuilds/status/2125341490121499003)).
4. **Cost per user above revenue.** Door AI died on this with zero ad spend ([Benji](https://www.youtube.com/watch?v=AKA2uYgwUyI)).
5. **Growth eaten by churn.** Benji's HighGPT had 80% churn against 30% monthly growth ([source](https://www.youtube.com/watch?v=AKA2uYgwUyI)).
6. **A paying base you never checked by cohort.** Chris Raroque found a serious retention problem at 100 paying users and $1K MRR ([source](https://x.com/raroque/status/2003160533860778360)).
7. **Refunds rising after a pricing or trial change.** Read refunds for 30 days after each change.
8. **An ad category you never priced.** Adam Lyttle built a game on ASO and Apple Ads, then found ads too expensive in the category. Revenue was $0 ([source](https://x.com/adamlyttleapps/status/2080067253845082312)).

## Part 10. The money check

Mark each line pass or fail. A line that does not apply counts as a pass.

1. Every revenue number is net of store fee and refunds.
2. The store fee matches the user's tier and store.
3. Spend and revenue share 1 currency.
4. Install-to-paid and RPI come from the same window.
5. CAC counts payers, not installs or trials.
6. LTV is computed per plan, from real retention.
7. LTV is capped at 12 months for ad decisions.
8. Variable cost per user is in the profit line.
9. Payback is stated in months, per plan.
10. The first net payment covers CAC, or the gap is named.
11. 1 month of ads has a cohort table with a payback month and a cash low point.
12. Cash on hand covers the stacked cohort holes.
13. Every number came from the user or carries a source. Examples are labeled.

## How to count

- Net price: price x (1 - store fee). $9.99 at 15% nets $8.49.
- Revenue per install: total revenue / total installs, same window.
- Install-to-paid: new payers / installs, same window.
- Trial-to-paid: trials that paid / trials that ended.
- CAC per payer: spend / new payers from that spend. €897 / 26 is about €34.50.
- Payback months: CAC / net monthly revenue per payer. $30 / $8.49 is about 3.5.
- LTV to CAC: 12-month LTV per payer / CAC per payer.

## Part 11. Output format

1. Inputs table: each input, its value and where it came from.
2. Net revenue line: store fee, refund rate and tool fees used.
3. Funnel: install-to-paid, trial-to-paid and RPI.
4. LTV table by plan with net price, retention used and 12-month LTV.
5. CAC per payer, payback per plan and LTV to CAC.
6. Cohort table for 1 month of ads: payback month and cash low point.
7. Red flags found, each with 1 fix.
8. One line: "Money check: passed X of 13."
9. Up to 3 next moves, ranked by money gained. Send price moves to the pricing-and-trials skill and tests to the paywall-ab-tests skill.

Example of item 4 (the numbers are examples):

| Plan | Net price | Retention used | 12-month LTV |
|---|---|---|---|
| Yearly | $33.99 | Paid up front | $33.99 |
| Monthly | $8.49 | 60%, 70%, then 80% | $29.50 |
| Weekly | $5.94 | 3 weeks | $17.82 |

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/app-money-math
