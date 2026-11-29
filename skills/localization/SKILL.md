---
name: localization
description: "Take a subscription app to other countries: which countries come first, what to translate first (store page, screenshots, paywall, onboarding), local prices, paywall changes by country and what to measure per country. Built from what app builders shared, RevenueCat benchmarks and the official Apple and Google docs. Use it before you add a language, set prices per country or run ads outside your home market."
---

# Localization

Pick countries from your own data and translate the parts that sell first. Then set prices per country and measure each country on its own.

This skill covers the move to new countries. For the store page in your main language, use the app-store-page skill. For price levels and trials, use the pricing-and-trials skill. For the paywall screen, use the paywall-design skill.

The proof for this topic is thin. Builders shared 1 measured result for localization. Every step below ends with a test, so the owner's own numbers decide.

## Use this skill when

- You plan which country or language to add next.
- You translate the store page, screenshots, paywall or onboarding.
- You set prices per country.
- Your ads work in 1 country and fail in another.
- You want to know if a past localization paid off.

## How to apply it

1. Ask for the facts: downloads, revenue, trials and refunds by country for the last 90 days. Add current languages, prices and ad countries.
2. Rank countries (part 1). Pick up to 3 to start.
3. Translate in order: store page, screenshots, paywall, then onboarding (part 2).
4. Set local prices (part 3).
5. Adapt the paywall per country (part 4).
6. Add the local extras that fit: ads, creators, support (part 5).
7. Set the metrics and the test plan (part 6). Run the check (part 7).
8. Return the plan in the output format (part 8).

Never invent a number, a result, a country benchmark or a builder. Use the owner's numbers, or a number from this file with its source. Label any made-up number as an example. Write every line with the copywriting-rules skill.

## Part 1. Which countries first

### Start with the US

- Frederick James targets the US only. He says the US spends the most on iOS and prices carry no VAT ([source](https://x.com/frederickjames/status/2091503229146194334)).
- In his words, a $10 European subscriber pays him about $6.50. That is about 35% less ([source](https://x.com/frederickjames/status/2091503229146194334)).
- Marco ran ads in Germany for months. In his words, the same app and creatives started making money the day he moved to the US ([source](https://x.com/maxzrco/status/2124181795948331503)).
- North America converts a median 7.1% of downloads to trials by day 30. Asia-Pacific sits at 5.7% and Western Europe at 5.0% ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- India and Southeast Asia, Latin America, the Middle East and Africa sit at 3.0 to 3.7% ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- North America converts downloads to paid at a 2.8% median by day 35. India and Southeast Asia convert 0.7% ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- North American apps realize $32 of year-1 value per payer. India and Southeast Asia realize $14 ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).

Default: get the US working first. A country that fails is not proof the app fails. Test a 2nd country before you rebuild anything.

### Then pick by tier

Frederick James splits Apple Ads campaigns into tiers: the US first, then Australia, the UK and Japan, then Thailand, Germany and others ([source](https://x.com/frederickjames/status/2091503229146194334)). Use the same tiers as a starting order for countries.

- English markets cost no translation. Start there after the US.
- Japan sits in tier 2 and needs its own language and its own paywall style (part 4).

### Let your data pick the rest

- Pull downloads, trials and revenue by country from App Store Connect and Play Console.
- A country with organic downloads and no translation is a candidate. People already find you there.
- Smaller stores can rank you sooner. Habit Kit reached the UK and Germany top 10 after about 6 months. It hit the US top 10 now and then after about a year ([Starter Story Build, 2026](https://www.youtube.com/watch?v=I2GG0lyb_RI)).
- Before you build, test the region. Adam Lyttle ran a fake funnel on Prelauncher that found his highest-converting region, ad creatives and pricing. He applied them to the store page and onboarding and got sales from day 1 ([source](https://x.com/adamlyttleapps/status/2069069177134936457)).

### Watch the region trends

- Latin America shows the highest median MRR growth at 17.2%. The Middle East and Africa is the only region with negative median growth at -9.7% ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Refund rates differ by market. The median refund rate is 7.7% in India and Southeast Asia and 3.4% in North America ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Benji says markets can need their own version of an app. He adds that lower ad costs in Asia open an arbitrage ([source](https://www.youtube.com/watch?v=AKA2uYgwUyI)).

### Score each country

Give each candidate 1 point per yes (example scoring, not data):

1. Organic downloads already come from it.
2. It sits in tier 1 or 2.
3. Its language is English, or you can get a native speaker to check.
4. Your category sells there: competitors rank in its top 50.
5. You can serve it: support hours, payment and legal text.

Start with the top 3 scores.

## Part 2. What to translate first

Translate in this order. Each step costs more than the one before it.

### 1. The store page text

- Frederick James translated his store page into 40+ languages with Claude and the App Store Connect CLI. He calls it easy and quick ([source](https://x.com/frederickjames/status/2122145624439308762)).
- Apple lists 50 languages and locales for App Store metadata ([Apple](https://developer.apple.com/help/app-store-connect/reference/app-store-localizations)).
- Translate the title, subtitle, description and keywords per language.
- Research keywords per language. A word-for-word keyword list misses what locals type.
- Have a native speaker check your top markets.
- Apple lists 9 extra languages for the US storefront, such as Spanish (Mexico) and Chinese (Simplified) ([Apple](https://developer.apple.com/help/app-store-connect/reference/app-store-localizations)). Apple's page does not say if these add search terms. Test it.
- Google Play shows machine translations of your listing when you add none. Google says humans never review them ([Google Play Console Help](https://support.google.com/googleplay/android-developer/answer/9844778)).
- For a different listing per country, Google recommends custom store listings ([Google Play Console Help](https://support.google.com/googleplay/android-developer/answer/9844778)).

### 2. The screenshots

- Translate the captions on the first 3 screenshots.
- On Google Play, text without localized graphics shows your default-language screenshots ([Google Play Console Help](https://support.google.com/googleplay/android-developer/answer/9844778)).
- Show local details where the app has them: currency, dates, units.
- Swap names and faces only when the market calls for it.

### 3. The paywall

- Translate the headline, plan names, button and trial line.
- Read prices from the store. Never hardcode "$".
- Write the trial line with the local date format and currency.
- Use part 4 for the layout.

### 4. The onboarding

- Translate the questions and the result screen.
- Use local units: kilograms or pounds, kilometers or miles.
- Keep the same steps. Measure the drop-off per step for each country.

### 5. The rest

The app screens, push notifications, emails and support replies come last. Translate them for the countries that pass the test in part 6.

## Part 3. Local prices

### What the stores do for you

- App Store Connect gives comparable prices for all 175 App Store countries and regions. It accounts for taxes and exchange rates ([Apple](https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-pricing-for-auto-renewable-subscriptions)).
- You can override the price in any storefront ([Apple](https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-pricing-for-auto-renewable-subscriptions)).
- Google Play converts your price with local pricing patterns and exchange rates. You can override any local price ([Google Play Console Help](https://support.google.com/googleplay/android-developer/answer/6334373)).

Comparable prices follow exchange rates. They don't follow what people can spend.

### Scale by spending power

- Frederick James sets 1 US ladder: $6.99 a week, $14.99 a month and $49.99 a year. He adds a $49.99 lifetime plan and a $29.99 yearly exit offer ([source](https://x.com/frederickjames/status/2121640550311022929)).
- He scales that ladder to each country's spending power. His example: $10 in the US becomes $4 in the Philippines, set with the App Store Connect CLI ([source](https://x.com/frederickjames/status/2114347402819690646)).
- He shared no result for the ladder alone. Treat the prices as a starting point.
- Adrian Partain puts "prices set per country" on level 4 of his app growth iceberg, with apps that test (Adrian Partain, 2026).

How to set it:

1. Fix your US prices first.
2. Pick 1 spending power index you trust and use it for every country.
3. Price each country: US price x (country index / US index).
4. Round to the local price style the store uses.
5. Keep the gap between plans the same as in the US.

### Before you change a live price

Apple's rules for a price increase ([Apple](https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-pricing-for-auto-renewable-subscriptions)):

- You can keep the current price for existing subscribers, or apply the change to them.
- Subscribers must consent when their region requires it.
- They must consent when the increase passes 50% and about $5 per period. For a yearly plan the bar is about $50 a year.
- They must consent after an increase in the past 12 months.
- A price cut renews existing subscribers at the lower price.
- You schedule 1 future change at a time per country and per plan type.

## Part 4. The paywall by country

- A long, detail-rich paywall lifted revenue 20% in Japan. The same design flopped in the US, where clean designs with punchy copy won ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Default: clean and short for the US and English markets. Test a longer version in Japan.
- Keep the plan order and the pre-selected plan the same in every country. Change 1 thing per test.
- Show prices in local currency from the store API.
- Write the trial terms in the local language: length, first charge date, price after and how to cancel.
- Check text length in each language. Make sure the button label fits on 1 line.
- Frederick James localized pricing, screenshots and store info, then added a lifetime plan. Revenue rose about 30% after he moved to organic ([source](https://x.com/frederickjames/status/2121630458240962794)). The changes shipped together, so the lift belongs to the combo.

## Part 5. Local extras

- **Ads.** Run each tier as its own campaign (part 1). Judge each country on revenue per install. Use the apple-ads skill.
- **Creators.** Nadia Zueva had Claude draft each outreach email in the creator's own language. She got a 30% reply rate in 48 hours for about $30 in total spend ([source](https://x.com/nestymee/status/2093226760984998191)).
- **Support.** Reply in the user's language. An AI draft plus your own read works.
- **Ratings.** The App Store summary rating is set per territory ([Apple](https://developer.apple.com/app-store/ratings-and-reviews/)). A new country starts thin. Use the ratings-and-reviews skill.

## Part 6. What to measure

### Per country, every week

- Store page impressions.
- Page conversion: downloads / product page views.
- Download-to-trial rate.
- Trial-to-paid rate.
- Download-to-paid rate by day 35.
- Revenue per install.
- Refund rate.

### Benchmarks with sources

| Metric | North America | Other regions | Source |
|---|---|---|---|
| Download to trial, day 30 median | 7.1% | 5.7% Asia-Pacific, 5.0% Western Europe, 3.0 to 3.7% others | [RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/) |
| Download to paid, day 35 median | 2.8% | 0.7% India and Southeast Asia | [RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/) |
| Year-1 value per payer | $32 | $14 India and Southeast Asia | [RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/) |
| Median refund rate | 3.4% | 7.7% India and Southeast Asia | [RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/) |

Top performers clear 14% download to trial in every region ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)). A low region median is a market fact, not a ceiling.

### Test plan the owner runs

The proof holds no clean test of localization alone. Run these and log the numbers:

1. **Store page text.** Translate the page for 2 of your top 4 candidate countries. Keep the other 2 as the control. Compare page conversion over the same 4 weeks.
2. **Screenshots.** Add translated captions in 1 localized country. Compare page conversion before and after, against a control country.
3. **Local prices.** Scale prices in half your tier 3 countries. Compare revenue per install and trial-to-paid against the other half.
4. **Paywall style.** In Japan, test the long paywall against your short one with your paywall tool.
5. **2nd country for ads.** Before you drop a creative, run it in 1 more tier 1 or tier 2 country.

Ship 1 change per country at a time. Frederick James's 30% came from 3 changes at once, so no single change gets the credit.

### How to count

- A country counts as localized when its store page text and first 3 screenshots are in its language.
- Revenue per install: revenue from that country's installs in the window / installs in the window.
- Use the same date range for test and control. Never compare this week to last week alone.
- Call a result after 4 weeks or 1,000 page views per side, whichever comes later. This bar is a house rule, not a sourced number.

## Part 7. The localization check

Mark each line pass or fail. A line that does not apply counts as a pass.

1. The US or the home market works before new countries start.
2. Up to 3 countries are picked, each with a reason from data.
3. Each country has a control to compare against.
4. Store page text and keywords are written per language, not word for word.
5. A native speaker checked the top markets.
6. The first 3 screenshots carry translated captions.
7. Paywall prices come from the store, in local currency.
8. The trial line uses the local language, date format and currency.
9. Prices scale with 1 spending power index, from 1 US ladder.
10. Live price changes follow Apple's consent rules.
11. Japan gets a test of a longer paywall.
12. Metrics are tracked per country, every week.
13. 1 change ships per country at a time.
14. Every number came from the owner or carries a source.

## Part 8. Output format

1. **Facts used:** the owner's numbers and the gaps.
2. **Countries:** the top 3 with their score and 1 line of reason each.
3. **Translation plan:** what gets translated for each country, in order, with who checks it.
4. **Prices:** a table of plan prices per country, with the index used.
5. **Paywall changes:** per country, 1 line each.
6. **Extras:** ads, creators and support, when they fit.
7. **Test plan:** each test with the change, the control and the number that decides.
8. One line: "Localization check: passed X of 14."

Example of item 2:

1. UK: 400 organic downloads a month, tier 2, no translation. Score 5.
2. Germany: 250 organic downloads a month, native speaker on hand. Score 4.
3. Japan: tier 2, long paywall test planned. Score 3.

The numbers in this example are made up.

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/localization
