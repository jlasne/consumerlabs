---
name: meta-ads
description: "Run Meta ads (Facebook and Instagram) for a consumer app that pay back: check the funnel first, set up the app and purchase events, let the creative find the buyer, test creator posts as ads every week, judge every ad on purchases and return, then cut or scale with set rules. Use it to plan a first Meta campaign, audit spend that does not pay back, or decide which ads to cut or raise."
---

# Meta ads

Let the creative find the buyer. Test new videos every week, judge each ad on purchases and raise spend only on proof.

This skill works on its own. Every number in it comes from a builder who shared it in public, with the source next to it. For finding, paying and briefing creators, use the ugc-creators skill. For tracking which channel brings paying users, use the attribution skill.

## Use this skill when

- You plan your first Meta campaign for an app.
- You spend on Meta and the revenue does not cover it.
- An ad gets clicks and no purchases.
- You have creator videos and want to test them as ads.
- You need to decide which ads to cut, keep or scale.

## How to apply it

1. Collect the inputs (part 1). Ask for what is missing.
2. Check the funnel is ready for paid traffic (part 2).
3. Set up the app, the events and the campaigns (part 3).
4. Plan the creatives: the creative is the targeting (part 4).
5. Run a weekly creative test (part 5).
6. Set the starting budget (part 6).
7. Judge each ad on purchases, trials and revenue (part 7).
8. Cut or scale with the rules (part 8).
9. Run the check (part 10) and return the output format (part 11).

Never invent a number, a result or a benchmark. Use the user's numbers, or a number from this file with its source. Label any made-up number as an example.

## Part 1. The inputs

Ask for these before you give advice.

- **The app:** category, price, trial, platforms and the countries it sells in.
- **What 1 user is worth:** revenue per install and revenue per paying user, from RevenueCat or the user's own data.
- **The funnel numbers:** install to trial, trial to paid and onboarding completion.
- **The creatives:** videos that worked as organic posts, with views and installs if known.
- **The cash:** how much the user can lose while ads learn.
- **For a live account,** an export per ad: spend, impressions, clicks, installs, trials, purchases and revenue.

If the user has no revenue per install, stop and ask. Without it you cannot judge any cost per install.

## Part 2. Is the funnel ready for paid traffic?

Meta sends people. The funnel decides if they pay.

- Frederick James counts 4 conversion steps: marketing, App Store page, onboarding, paywall ([source](https://x.com/frederickjames/status/2091503229146194334)). An ad only fixes the first one.
- Nadia Zueva (@nestymee) tried paid ads at the start. They did not work at her scale. Organic content, micro influencers and a fixed onboarding did ([source](https://x.com/nestymee/status/2107855278326886670)).
- George Lampropoulos spent $2,500 on paid ads for a new app and got $40 in sales from 2 subscriptions ([source](https://x.com/GeorgeLampro20/status/2121033609389756670)).
- Alex Nguyen grows with organic posts only. In his words: "Organic marketing is still king when it comes to profit" ([source](https://x.com/alexcooldev/status/2120363076352647575)).

### The readiness test

Pass all 4 before the first dollar.

1. Organic installs already turn into payers. You know the rate.
2. You know revenue per install from at least 2 weeks of data.
3. You have 3 to 5 videos that held attention as organic posts.
4. You can lose the learning budget (part 6) without stopping the app.

### Set the profit target first

- Frederick James aims for profit on the first transaction ([source](https://x.com/frederickjames/status/2076981359751352623)).
- Frederick James also notes ad spend needs cash in reserve. Ads stop when the money runs out ([source](https://x.com/frederickjames/status/2091503229146194334)).
- Hard paywalls turn downloads into payers at about 5 times the freemium rate, so cash comes back sooner ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).

### Option: test the idea before you build

Adam Lyttle ran a fake funnel on Prelauncher before he built the app. It showed the best region, the best ad creatives and the pricing that converts. He carried those into the store page and onboarding. The app made sales from day 1 ([source](https://x.com/adamlyttleapps/status/2069069177134936457)).

## Part 3. Account and campaign setup

### The app and the events

1. Register the app with Meta and install the Meta SDK. Meta then sees installs and app opens.
2. Send purchase events from your server. RevenueCat can send trial starts, trial conversions and renewals to Meta through the Conversions API ([RevenueCat docs](https://www.revenuecat.com/docs/integrations/attribution/meta-ads)).
3. Keep the Meta SDK running when RevenueCat sends purchases. Remove client-side purchase tracking for the same events, or Meta counts them twice ([RevenueCat docs](https://www.revenuecat.com/docs/integrations/attribution/meta-ads)).
4. Map events to Meta's standard names: StartTrial and Subscribe.
5. Make a sandbox purchase as a new user and check it arrives in Meta Events Manager.

### The campaigns

Meta has 6 campaign objectives, and App promotion is the one for installs ([Meta for Developers](https://developers.facebook.com/blog/post/2021/12/21/simplifying-campaign-objectives-outcome-driven-ad-experiences/)).

Run 2 campaigns:

| Campaign | What goes in | Budget | Judge it on |
|---|---|---|---|
| Testing | 1 new ad set each week with a batch of new videos | Fixed daily test budget | Cost per trial and purchases per ad |
| Scaling | Proven winners only | Raised in steps (part 8) | Return on ad spend and cost per paying user |

### Settings that held up

- **Broad audience.** The video picks the viewer (part 4).
- **The US first.** Marco (@maxzrco) ran ads in Germany for months. The day he moved to the US with the same app and the same creatives, the app started making money ([source](https://x.com/maxzrco/status/2124181795948331503)).
- **Comments and shares on.** Frederick James turns off automatic enhancements except the call to action. He leaves comments and sharing on ([source](https://x.com/frederickjames/status/2091503229146194334)).
- **1 change per ad set.** Change 1 thing so you know what moved the number.

## Part 4. The creative is the targeting

Keep the audience broad. The people who stop, install and pay are then chosen by the video itself. Your creative is your targeting.

- Paid ads are a bidding arena, and better creatives win the slot. Benji says this about Meta ([source](https://www.youtube.com/watch?v=AKA2uYgwUyI)).
- Benji says a viewer needs about 7 exposures before buying. A good creative cuts that to 5 or 3 (Benji, Oct 2026 talk).

### What works

- **Ads that feel like content.** Adrian Partain says they beat a polished brand ad (Adrian Partain, Nov 2026 post).
- **Organic-looking over polished.** Superwall's guest ran polished, high-quality ad visuals. They made zero revenue at a high cost per acquisition ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)).
- **Ranking-style videos.** The same guest saw them do poorly as organic posts and well as paid ads ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)).
- **Talking head with an early ask.** Talking-head ads worked for that guest, with the call to action in the first 15 seconds ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)).
- **The founder team on camera.** George Lampropoulos scaled AbMaxx to $50K a month in under 4 months. His cofounder scripted and filmed every ad ([source](https://x.com/GeorgeLampro20/status/2123361319407550536)).

### Where ideas come from

1. **Your own winning organic posts.** Frederick James picks organic viral posts with a high comment-to-view ratio ([source](https://x.com/frederickjames/status/2091503229146194334)).
2. **Videos already working in your niche.** Read the comments. Make sure the ad promises what the paywall delivers ([source](https://www.youtube.com/watch?v=Qh314MypshM)).
3. **The Meta Ads Library.** Benji studies how competitor ads perform there (Benji, Oct 2026 talk). Adrian Partain copies the psychology of a competitor's ad and skips the ad itself (Adrian Partain, Nov 2026 post).
4. **Creator posts.** See part 5.

### Before and after

Before: A studio-shot video with 3 feature callouts and a logo end card.
After: A creator films the app solving 1 problem in the first 3 seconds, then says "link in bio" by second 15.

Before: "The ultimate AI fitness app with powerful features."
After: "I scanned my abs every week for 30 days. Here's week 1 against week 4." (Example script.)

## Part 5. Creative testing

### Test creator posts as ads first

Kyan Santiago-Callin says 75% of his winning Meta ads come straight from his creators' organic posts ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)).

His weekly test day, from the same source:

1. Every creator uploads every organic video to a shared folder.
2. Once a week, he puts a batch in 1 new ad set at $100 to $300 a day.
3. Meta picks the winners. He usually finds "a couple winners" per test.
4. A post with 5,000 views can run as a winning ad for about 2 months.
5. He watches cost per acquisition, not the cost per 1,000 impressions.

Hiring and paying those creators sits in the ugc-creators skill.

### Test concepts, then hooks

- Adrian Partain tests 5 concepts with 5 hooks each. He cuts losers and raises winners (Adrian Partain, Nov 2026 post).
- Benji scales once about 5 formats are known to go viral and convert. Then he makes variations (Benji, Oct 2026 talk).
- Superwall's guest runs a few strong creatives, then scales spend with variations. One ad spent over $20K and made back close to $60K over 3 months ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)).

### Give each creative a fixed test budget

- Frederick James gives each creative at least $50. If it has no conversions after that, he stops it and moves the money ([source](https://x.com/frederickjames/status/2091503229146194334)).
- On TikTok he scales a creative after $50 only if cost per acquisition is under lifetime value ([source](https://x.com/frederickjames/status/2080603050327097694)).

### Reuse winners on a new platform

Kyan launched on Android with paid ads on the videos already winning on iOS. He made $25K in the first 5 weeks ([source](https://x.com/kyanbuilds/status/2121382170912571637)). Track each video on the new platform. Not every winner transfers.

## Part 6. Budget to start

| Line | Amount | Source |
|---|---|---|
| Weekly test ad set | $100 to $300 a day | Kyan Santiago-Callin ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)) |
| Per creative before judging | At least $50 | Frederick James ([source](https://x.com/frederickjames/status/2091503229146194334)) |
| Learning period | About $2K in the first 2 weeks | Superwall's guest ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)) |

Superwall's guest says the pixel needs to learn. It may burn about $2K in the first 2 weeks before return turns good ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)). Plan the cash for it. Small losses in that period are fine. Stop on large ones.

Example (made-up numbers): 10 new videos at $50 each is $500 per test week. 4 test weeks cost $2,000.

## Part 7. What to judge

### Purchases, not clicks

Kyan had 1 ad with 14,000 clicks at a 19% click rate and zero purchases. Another had 30 clicks at a 1.5% click rate and already returned 4x ([source](https://x.com/kyanbuilds/status/2125341490121499003)).

Add purchases, trials and return on ad spend as columns. Sort by return. Pause high-click ads with no buyers.

### The numbers, in order

1. **Cost per paying user** against revenue per paying user.
2. **Return on ad spend:** revenue from the ad divided by its spend.
3. **Cost per trial** for apps with a trial.
4. **Cost per install,** read next to revenue per install.

### Profit, not revenue

Marco spent €897 on ads in 1 week. He got 397 installs, 26 new subscriptions and $889 in revenue. His verdict: "That's revenue, not profit. Not worth it yet" ([source](https://x.com/maxzrco/status/2123817394950782987)). From his numbers: about €2.26 per install and €34.50 per new subscriber.

### Reference points from builders

- Superwall's guest ran Meta at a $24 cost per acquisition for close to 2x return ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)).
- Adam Lyttle shared 1 creative at $11.03 per install ([source](https://x.com/adamlyttleapps/status/2045308641381945724)).

Those are single accounts. Set your own baseline from your first 2 test weeks.

### Read late revenue

Freemium apps keep converting users into week 6 and beyond. A day-7 return report cuts off revenue still coming in ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)). Judge freemium ads on a longer window than hard paywall ads.

### Send paid traffic to its own paywall

Kyan sends paid users to paywalls with fewer free trials. Organic users see other paywalls, with a trial or a lower price ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)). Compare conversion by source. The attribution skill shows how to know the source.

## Part 8. Cut or scale

### Scale in steps

- Frederick James raises a winner's budget by 30% at most every few days ([source](https://x.com/frederickjames/status/2091503229146194334)).
- He also uses a goal-based budget increase: 20% steps up to 20 times while conversions hold at the target cost. He sets it to scale from $70 to $350 a day (same source).
- Superwall's guest saw spend raised too fast push cost per acquisition up. Growth then needs a steady flow of new creatives ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)).

### Costs rise over time

- Competition raises your cost by bidding up Meta ad space (Benji, [source](https://www.youtube.com/watch?v=gZnyPdVIKjQ)).
- New subscription app launches rose from about 2,000 a month 3 years ago to almost 15,000 ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).
- Plan a new test batch every week so winners get replaced before they tire.

### Attention elsewhere lowers cost

Superwall's guest launched with 10 million views on X. Their cost per acquisition dropped about 25% for a month ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)). Time a scale step after a viral post.

### Before you kill the account

Test a second country with the same creatives. Marco's same app and same videos lost money in Germany and made money in the US ([source](https://x.com/maxzrco/status/2124181795948331503)).

### Decision table

| Ad state | Action |
|---|---|
| $50 spent, 0 conversions | Stop it, move the money |
| High click rate, 0 purchases | Pause it |
| Cost per paying user under revenue per paying user | Move to scaling, raise 20 to 30% every few days |
| Was a winner, cost rising for 7 days | Replace with this week's test winner |
| Account loses money for 2 weeks after learning | Check the funnel (part 2), then test a second country |

## Part 9. Rules that hold up

- Fix the funnel before you buy traffic.
- Know revenue per install before the first dollar.
- Keep the audience broad and let the video choose it.
- Test creator posts as ads every week.
- Give every creative the same fixed test budget.
- Judge on purchases and return, never on clicks.
- Raise budgets in steps of 20 to 30%.
- Keep a new batch of creatives coming every week.

## Part 10. The check

Mark each line pass or fail. Fix every fail and run the list again.

1. Revenue per install is known and written down.
2. The funnel passed the 4-point readiness test.
3. The cash for about 2 weeks of learning is set aside.
4. The Meta SDK runs and purchase events reach Meta once each.
5. The campaign uses the App promotion objective.
6. Testing and scaling run as separate campaigns.
7. The audience is broad and the creative carries the targeting.
8. A new batch of videos goes into 1 ad set each week.
9. Each creative gets the same test budget before judging.
10. Ads are ranked by purchases and return, never by clicks.
11. Freemium ads are judged on a window past day 7.
12. Budgets rise in steps of 30% or less.
13. A second country was tested before writing off the creatives.
14. Every number in the plan came from the user or carries a source.

## How to count

- **Click rate:** clicks divided by impressions.
- **Cost per install:** spend divided by installs.
- **Cost per trial:** spend divided by trial starts.
- **Cost per paying user:** spend divided by new paying users. Marco: €897 divided by 26 is about €34.50.
- **Return on ad spend:** revenue from the ad divided by spend. 4x means $4 back per $1.
- **Revenue per install:** revenue from those installs divided by installs. Use the same date range as spend.
- **Pays back:** revenue per paying user is at or above cost per paying user.

## Part 11. Output format

Return these, in this order.

1. **Inputs used:** 1 line each for price, revenue per install, countries, cash and budget. Mark any missing input.
2. **Readiness:** pass or fail on each of the 4 points, with 1 line on why.
3. **Setup:** the events to send, the objective and the 2 campaigns with daily budgets.
4. **Creative plan:** 5 concepts, each with its source idea and 2 hook lines.
5. **Ad actions** (live accounts): a table with ad, spend, purchases, cost per paying user, return and the action from the decision table.
6. **This week:** 3 next steps, each with the number to watch.
7. One line: "Check: passed X of 14."

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/meta-ads
