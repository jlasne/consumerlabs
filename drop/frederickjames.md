# Frederick James (@frederickjames): experiments in consumer apps

Author: Frederick James, X @frederickjames. Compiled by consumerlabs.app on 2026-11-21 from posts Frederick James shared in public. Each experiment links to its source post.

Who: Indie iOS maker. Ships consumer apps alone and co-builds Reception.sh, a SaaS for other app makers.
How they started: Native Swift, RevenueCat and a hard paywall. Apple Search Ads from day one on competitor keywords, $20 to $50 a day after $100 of free credits.
How they grow now: TikTok ads first, then organic: X content, TikTok and Instagram videos, automated slideshows. Localized pricing and screenshots, plus a lifetime plan.
Apps: Stealth app (Crossed $10K MRR, 2026-11-06); Habit tracker ($1.5K MRR in 34 days, 2026-07-02); His 75.; Looksmaxxing app (Flopped)

## 19 experiments

### Added a monthly plan next to weekly and yearly, behind a hard paywall

- Date: 2026-06-20
- Topic: Paywall and pricing
- Result: Conversion went up
- In their words: "Pricing: 7.99/w & 49.99/y. Adding 14.99/m boosted conversion. Hard paywall in RevenueCat."
- Source: https://x.com/frederickjames/status/2068346460563743050
- Lesson: Add a monthly plan between your weekly and yearly options on a hard paywall.
- Why it works: A middle option gives people a plan that sits between the cheap short commitment and the long one. It also makes the other prices easier to compare, so choosing feels simpler.
- Do keep weekly and yearly as they are and add the monthly plan so the three prices read as a clear ladder.
- Don't change several things at once, such as the existing prices and the paywall design, or you won't know what moved conversion.
- 3 steps: 1. Note your current paywall conversion rate with only weekly and yearly plans before changing anything. 2. Create a monthly product and add it to the same offering in RevenueCat. 3. Show all three plans on the hard paywall and compare conversion against your earlier baseline.

### Showed an exit offer, like a lifetime plan, when people left checkout

- Date: 2026-09-28
- Topic: Paywall and pricing
- Result: $2,700 from abandoned checkouts
- In their words: "I've made $2,700 from transaction abandon."
- Source: https://x.com/frederickjames/status/2104522475761455536
- Lesson: Show a lifetime plan offer when users close checkout without buying.
- Why it works: People who leave checkout often still want the app but balk at the first price or plan. A different offer gives them one more reason to buy before they go.
- Do trigger the exit offer only when someone abandons checkout, and make the lifetime plan clear and simple.
- Don't show the offer to everyone upfront, or you may train new users to skip your main plans.
- 3 steps: 1. Find the moment users dismiss or back out of your checkout screen. 2. Add a second screen there with a lifetime plan as the alternative offer. 3. Track how much revenue comes from that screen and compare it to your normal checkout.

### Localized pricing, screenshots and store info, then added a lifetime plan

- Date: 2026-11-14
- Topic: Paywall and pricing
- Result: Revenue up about 30%
- In their words: "After I swapped to organic, this combo increased my revenue by about 30%."
- Source: https://x.com/frederickjames/status/2121630458240962794
- Lesson: Localize your pricing and store page, then offer a lifetime plan.
- Why it works: Prices and store pages that fit each market feel more relevant to buyers. A lifetime plan gives people who dislike subscriptions another way to pay. Frederick changed these together, so the lift came from the combo.
- Do localize your biggest markets first and compare revenue in each one before and after the change.
- Don't credit the lifetime plan alone, since pricing, screenshots, store info and the plan all changed together.
- 3 steps: 1. Pick your top two or three countries by organic installs and note current revenue for each. 2. Set local prices and translate screenshots and store text for those countries. 3. Add a lifetime plan to the paywall, then compare revenue against your earlier baseline.

### Set US prices at 6.99/w, 14.99/m and 49.99/yr, then scaled them by each country's spending power

- Date: 2026-11-14
- Topic: Paywall and pricing
- Result: Not shared
- In their words: "6.99/w 14.99/m 49.99/yr 49.99/lifetime 29.99/yr exit offer"
- Source: https://x.com/frederickjames/status/2121640550311022929
- Lesson: Set one US price ladder, then scale it to each country's spending power.
- Why it works: Prices close to what people in each country can afford may make the same offer feel reasonable in more markets. The result was not shared, so watch conversion and revenue per country.
- Do build one US ladder first, then adjust each country with a spending power index you trust.
- Don't copy these exact prices as proven, because the result was not shared and your audience may differ.
- 3 steps: 1. List your top countries by installs and note the price each one currently sees. 2. Set a US ladder, then scale each country's prices by its spending power. 3. Track trial starts, paid conversion and revenue per install by country for a few weeks.

### Built a 13-step onboarding, measured it in PostHog and iterated

- Date: 2026-06-20
- Topic: Onboarding
- Result: 85%+ of users finish onboarding
- In their words: "13 step onboarding. Measured onboarding with PostHog. Iterated till 85%+ onboarding."
- Source: https://x.com/frederickjames/status/2068346460563743050
- Lesson: Measure each onboarding step, then iterate until most users finish, rather than cutting steps by default.
- Why it works: Step-level tracking shows where people drop, so you fix the specific screens that lose them. A long flow can still work when each step earns its place.
- Do track every onboarding step in an analytics tool like PostHog and fix the weakest step first.
- Don't copy the 13-step length without measuring, because the result came from iterating, not from the step count alone.
- 3 steps: 1. Log an event for every onboarding screen view and completion in PostHog or your analytics tool. 2. Build a funnel and find the step with the biggest drop between views and completions. 3. Change that one step, such as copy, order or required input, then compare completion again.

### Asked for a rating during onboarding and tweaked a minimal paywall

- Date: 2026-06-20
- Topic: Onboarding
- Result: 3-4% paywall conversion
- In their words: "Ratings during onboarding (patched). Tweaked paywall till 3-4% conversion."
- Source: https://x.com/frederickjames/status/2068346460563743050
- Lesson: Add a rating ask to onboarding, then tweak a minimal paywall until conversion improves.
- Why it works: A minimal paywall leaves fewer things competing with the buy decision. Frederick James reached 3-4% paywall conversion by tweaking it, and he changed the rating ask at the same time, so the gain can't be credited to one change.
- Do change one paywall element at a time and note the conversion after each tweak.
- Don't assume 3-4% will carry over to your app, or that the rating prompt drove it.
- 3 steps: 1. Record your current paywall conversion so you have a baseline to compare against. 2. Strip the paywall to the essentials: one clear offer and one main button. 3. Place a rating ask during onboarding, then tweak the paywall one element at a time and track each change.

### Shipped the app with no notifications

- Date: 2026-06-20
- Topic: Retention
- Result: Retention 2x
- In their words: "No notifications: this 2x'd my retention."
- Source: https://x.com/frederickjames/status/2068346460563743050
- Lesson: Test shipping without notifications and compare retention against your current setup before adding any.
- Why it works: Frederick James reports retention doubled with no notifications. He doesn't say why, but one plausible lever is that users who stay are the ones who want the app, not the ones nudged back.
- Do run it as a clean comparison, with one group on no notifications and one group on your current setup.
- Don't assume it works for every app, since the experiment doesn't say which app type or how retention was measured.
- 3 steps: 1. Pick one retention metric, such as users returning on a set day, and record your current baseline. 2. Turn off all notifications for a small group of new users, or for a new release. 3. Compare the retention of both groups, and watch for any drop in key actions too.

### Ranked store page work in order: screenshots, reviews, name and subtitle, icon

- Date: 2026-07-12
- Topic: App Store page
- Result: Not shared
- In their words: "1. App Screenshots. 2. Reviews. 3. Name & Subtitle. 4. App Icon."
- Source: https://x.com/_frederickjames/status/2076351086043033841
- Lesson: Fix your screenshots first, then reviews, then name and subtitle, then icon.
- Why it works: Frederick James ranks these by importance for the store page. Screenshots come first, so they likely do the most to persuade a visitor to install.
- Do start with screenshots and judge each later change by whether installs from page views improve.
- Don't treat this order as proven, since no result was shared and your app may respond differently.
- 3 steps: 1. Rewrite your screenshots first so each one shows a clear benefit. 2. Ask happy users for reviews, then reply to the recent negative ones. 3. Revise your name and subtitle, then refresh the icon last. 4. Track page views to installs after each change and keep notes on what moved.

### Translated the store page into 40+ languages with Claude and the App Store Connect CLI

- Date: 2026-11-16
- Topic: App Store page
- Result: Not shared
- In their words: "do it with claude & CLI very easy and quick"
- Source: https://x.com/frederickjames/status/2122145624439308762
- Lesson: Localize your store page into more languages using an AI model and the App Store Connect CLI.
- Why it works: People are more likely to read and trust a store page in their own language. AI plus a CLI makes each extra language cheap, so reach grows without much extra work.
- Do translate the title, subtitle, description and keywords per language, then have a native speaker spot-check your top markets.
- Don't assume the translation is right just because it was fast, or expect a lift before you have measured it.
- 3 steps: 1. Export your current store metadata for your main language using the App Store Connect CLI. 2. Ask Claude to translate each field per language, keeping character limits and your app's tone in mind. 3. Upload the new locales with the CLI, then watch impressions and downloads by country over the following weeks.

### Ran Apple Search Ads from day one on competitor names

- Date: 2026-10-16
- Topic: Ads
- Result: Carries an app to at least $1K/mo, in his words
- In their words: "Apple ads will carry you to at least 1k/mo"
- Source: https://x.com/frederickjames/status/2111137088871555182
- Lesson: Bid on competitor names in Apple Search Ads from launch and watch what each install earns.
- Why it works: People searching a competitor's name already want an app like yours, so you reach buyers who are ready to try one. Frederick James says this carried his app to at least $1K a month.
- Do start with a small daily budget on a few direct competitor names and track revenue per install.
- Don't treat his $1K/mo as a promise, since the experiment shares no spend, install cost or timeline.
- 3 steps: 1. List the three to five apps your users would most likely compare you against. 2. Create an Apple Search Ads campaign and add those competitor names as exact match keywords. 3. Set a small daily cap and check installs and revenue after a week before raising spend.

### Gave each TikTok creative $50, then scaled only the ones with CPA under LTV

- Date: 2026-07-24
- Topic: Ads
- Result: Not shared
- In their words: "Give each creative $50 of spend. After $50, if CPA < LTV then scale it."
- Source: https://x.com/frederickjames/status/2080603050327097694
- Lesson: Give every new creative a small fixed test budget, then scale only the ones that pay back.
- Why it works: A fixed cap stops weak creatives from eating budget while you learn. Comparing CPA to LTV scales only ads that earn more than they cost.
- Do set the same test spend for every creative and judge each one against your LTV after it is spent.
- Don't scale a creative before it has spent the full test budget, or keep funding one whose CPA is above LTV.
- 3 steps: 1. Estimate your LTV per user from your own data and write it down as the bar. 2. Launch each new creative with the same fixed test budget, such as the $50 Frederick used. 3. After the budget is spent, compare CPA to LTV and raise spend only on creatives under it.

### Aimed for profit on the first transaction

- Date: 2026-07-14
- Topic: Ads
- Result: Worked better for him
- In their words: "Better for me: Aimed for profit on first transaction."
- Source: https://x.com/frederickjames/status/2076981359751352623
- Lesson: Set ad spend so your first sale covers its own acquisition cost.
- Why it works: When the first purchase already pays for the ad, you do not wait on repeat buys to break even. That makes spend safer and easier to scale.
- Do compare your ad cost per new customer against first-order revenue before raising any budget.
- Don't copy this and assume later purchases will cover a losing first sale, since the experiment did not test that.
- 3 steps: 1. Calculate what you pay in ads to get one new paying customer. 2. Compare that cost to the profit from a single first purchase. 3. Adjust targeting, bids or price until the first sale covers the ad cost, then watch results.

### Shared the build on X with videos

- Date: 2026-07-19
- Topic: Content
- Result: 400 to 5K+ followers in 2 months
- In their words: "Videos have been a big part of my growth. 400 to 5k+ followers in 2 months!"
- Source: https://x.com/_frederickjames/status/2078814528326803900
- Lesson: Share your app build in public with short videos on X.
- Why it works: Videos show the product and the person making it, so people can follow along and care about the outcome. That gives them a reason to follow and come back.
- Do post videos of real progress on your app, like new features or fixes, on a steady schedule.
- Don't expect the same follower jump from a few posts, since the result came over 2 months.
- 3 steps: 1. Record a short screen video of one change you made to your app today. 2. Post it on X with one plain sentence about what you built and why. 3. Check which videos got the most follows, then make more like them.

### Automated slideshows for TikTok and Instagram

- Date: 2026-11-19
- Topic: Content
- Result: Passive income, amount not shared
- In their words: "Automate slideshows instead. Create passive income."
- Source: https://x.com/frederickjames/status/2123394913731833871
- Lesson: Automate your slideshow posts so content keeps going out without daily manual work.
- Why it works: Automation removes the daily effort of posting, so content keeps reaching people on TikTok and Instagram. Frederick James reports passive income from it, but did not share the amount.
- Do build one repeatable slideshow format first, then automate it so each post needs little hands-on time.
- Don't expect his income outcome, since the amount was not shared and nothing proves your results will match.
- 3 steps: 1. Pick one slideshow format that shows what your app does in a few simple slides. 2. Set up a tool or workflow that builds and posts those slideshows to TikTok and Instagram. 3. Track installs and revenue from these posts each week, and keep or cut the format based on that.

### Sold to a deep human need, read competitor reviews and obsessed over design

- Date: 2026-06-20
- Topic: Building
- Result: Not shared
- In their words: "Sell to a deep human need. Obsessed over design, feel & ui. Read reviews to see pain points."
- Source: https://x.com/frederickjames/status/2068346460563743050
- Lesson: Read competitor reviews to find the pain your app should solve, then design around it.
- Why it works: Reviews show what real users struggle with in their own words. Tying your app to a deep human need gives people a reason to care, and polished design makes it feel worth using.
- Do collect repeated complaints from competitor reviews and turn the biggest one into your core promise.
- Don't copy a competitor's feature list or polish the design before you know which need you serve.
- 3 steps: 1. Read recent low-star and high-star reviews of three competitor apps and note repeated complaints and praise. 2. Pick the one deep human need behind those complaints and write it as a single sentence. 3. Redesign your main screen and onboarding around that need, then watch retention and review sentiment for changes.

### Kept shipping new ideas after each one failed

- Date: 2026-06-20
- Topic: Building
- Result: A winner after 13 ideas in 3 years
- In their words: "Failed for 3 years, and 13 different ideas. Winning is simply losing on a long enough timeline."
- Source: https://x.com/frederickjames/status/2068346460563743050
- Lesson: Keep shipping small ideas after each failure until one finds traction.
- Why it works: Each failed idea cost little and taught something, so more attempts meant more chances to hit a real need. Frederick James found a winner on idea 13 after 3 years.
- Do treat every launch as one test, write down what it taught you, and start the next one quickly.
- Don't read one flop as proof you can't build a hit, and don't sink years into a single idea.
- 3 steps: 1. Write down the last idea you shipped and one thing its failure taught you. 2. Pick the next idea and set a short deadline to get it in front of users. 3. Decide in advance what signal means keep going and what means move on, then review it.

### Ignored early churn and fixed the top of the funnel first

- Date: 2026-07-02
- Topic: Building
- Result: Not shared
- In their words: "Ignored churn. Noisy signal in b2c. Top of funnel more important at first."
- Source: https://x.com/frederickjames/status/2072627105460875496
- Lesson: Fix your top of funnel before chasing early churn numbers.
- Why it works: With few users, churn data is noisy and hard to read. More people entering the funnel gives you a cleaner signal and more to learn from.
- Do put your early effort into getting more of the right people to install and finish onboarding.
- Don't rebuild features or retention flows based on churn from a tiny group of early users.
- 3 steps: 1. Write down your funnel from first impression to first key action in your app. 2. Pick the single weakest step near the top and change one thing there. 3. Track that step weekly and revisit churn once your user volume grows.

### Built a 5-section paywall after studying 100+ paywalls

- Date: 2026-10-25
- Topic: Paywall and pricing
- Result: Made $10,578 in 62 days at ~10% average conversion
- Source: https://x.com/frederickjames/status/2114347402819690646
- Lesson: Study many competitor paywalls, then build yours from the sections they share.
- Why it works: Studying 100+ paywalls shows which sections get repeated across apps, so you start from proven structure instead of guessing. The result suggests a well-structured paywall can convert well, though the experiment does not say which section did the work.
- Do collect a set of paywalls from apps in your category and note which sections appear again and again.
- Don't copy the 5-section layout blindly or assume every section is needed, since the experiment does not say which one drove the result.
- 3 steps: 1. Screenshot paywalls from many apps in your category and save them in one folder. 2. List the sections that repeat across them and group them into a short outline. 3. Build a new paywall from that outline and track its conversion against your current one.

### Made App Store screenshots with GPT-Image-2

- Date: 2026-10-24
- Topic: App Store page
- Result: $1.6k MRR in 36 days
- Source: https://x.com/frederickjames/status/2091503229146194334
- Lesson: Redo your App Store screenshots with an AI image tool and test the result.
- Why it works: Screenshots are what people judge before they install, so clearer ones can turn more page views into downloads. Frederick James shared MRR only, not conversion, so watch your own page conversion rate.
- Do make each screenshot show one clear benefit with short, readable text.
- Don't assume screenshots alone drove the $1.6k MRR in 36 days, since other changes were not shared.
- 3 steps: 1. Write down the single main benefit you want each of your first three screenshots to show. 2. Generate new screenshot designs with an image tool like GPT-Image-2 and fix any unreadable text by hand. 3. Upload them, then compare product page conversion and installs against the previous weeks.

Profile: https://www.consumerlabs.app/frederickjames
