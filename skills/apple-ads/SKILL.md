---
name: apple-ads
description: "Run Apple Search Ads that pay back: check keyword costs before you build, split brand, category, competitor and discovery campaigns, give each paying keyword its own exact-match ad group, and read installs per 1,000 impressions per keyword. Use it to plan a first campaign, audit an account that spends without paying back, or decide which keywords to cut or raise."
---

# Apple Search Ads

Pay for the searches that bring paying users and read every keyword on its own. Raise the budget only when the numbers earn it.

This skill works on its own. Every number in it comes from a builder who shared it in public, with the source next to it.

## Use this skill when

- You plan your first Apple Search Ads campaign.
- You want to know if your category is too expensive before you build.
- Your account spends and the revenue does not cover it.
- You need to decide which keywords to cut, keep or raise.
- You want to know how much to spend per day at the start.

## How to apply it

1. Collect the inputs (part 1). Ask for what is missing.
2. Check the cost of your main keywords against what 1 user pays (part 2).
3. Set up the 4 campaign types and the country tiers (part 3).
4. Give each paying keyword its own exact-match ad group (part 4).
5. Read the metrics per keyword, never per campaign (part 5).
6. Open the Search Terms report and check impression share (part 6).
7. Set the budget, then cut or raise each keyword with the rules (part 7).
8. Run the check (part 9) and return the output format (part 10).

Never invent a number, a result or a benchmark. Use the user's numbers, or a number from this file with its source. Label any made-up number as an example.

## Part 1. The inputs

Ask for these before you give advice.

- **The app:** category, price, trial and the countries it sells in.
- **What 1 user is worth:** revenue per install and revenue per paying user, from RevenueCat or the user's own data.
- **The brand name** and 3 to 5 direct competitors.
- **The keyword list,** if one exists.
- **For a live account,** an export per keyword: impressions, taps, installs, spend and payments. Add the Search Terms report and impression share.

If the user has no revenue per install, stop and ask. Without it you cannot judge any cost per install.

## Part 2. Check the cost before you build or spend

Adam Lyttle built a Spanish learning game on App Store search plus Apple Search Ads. It made $0. Ads were expensive in that category and he had not checked first ([source](https://x.com/adamlyttleapps/status/2080067253845082312)).

Do this check before you write code, and again before your first dollar of spend.

1. Search your 5 main keywords in Apple Search Ads.
2. Write down the suggested bid and the competition for each.
3. Estimate cost per install: bid per tap divided by the share of taps that install.
4. Compare it to revenue per install.
5. If 1 paying user costs more than they pay, reshape the idea or pick another channel.

Example (made-up numbers): a $2 bid per tap and 50% of taps installing gives $4 per install. If 1 in 20 installs pays $30, each install brings $1.50. That keyword loses $2.50 per install.

Set the profit target up front.

- Frederick James aims for profit on the first transaction ([source](https://x.com/frederickjames/status/2076981359751352623)).
- Benji puts it as: break even on the first purchase and you are profitable on lifetime value to acquisition cost ([source](https://www.youtube.com/watch?v=AKA2uYgwUyI)).
- Adrian Partain lists "fixes the funnel first" as a habit of apps that reach 1 million downloads (Adrian Partain, Nov 2026 post). Ads on a leaking onboarding or paywall lose money on every install.

## Part 3. Campaign structure

Run 4 campaign types. Each one has its own job and its own test of success.

| Campaign | Keywords | Match | Bid | Judge it on |
|---|---|---|---|---|
| Brand | Your app name | Exact | Enough to hold the top spot | Defense of your own searches |
| Category | Generic terms like "habit tracker" | Exact | From the suggested bid | Payments and revenue per install |
| Competitor | 3 to 5 direct competitor names | Exact | From the suggested bid | Revenue per install |
| Discovery | Broad match, to find new terms | Broad | Lower than exact | New terms that pay |

### Brand is defense

Adrià Martinez spent $2,000 in a month. His brand keywords ran at 175 to 390 installs per 1,000 impressions. His generic keywords ran at 22 to 32 (Adrià Martinez, Nov 2026 post).

People who search your name would install your app anyway. Adrià pays for brand to protect his own searches from competitors. The profit has to come from generic keywords, so judge the account on those.

### Competitor names work from day one

Frederick James runs competitor names from launch. In his words: "Apple ads will carry you to at least 1k/mo" ([source](https://x.com/frederickjames/status/2111137088871555182)). Start on 3 to 5 direct competitors, cap the daily spend and track revenue per install.

### Discovery stays small

Adrià's Search Match ran at 7 installs per 1,000 impressions. It ate a large part of the budget and did not pay for itself, so he paused it. One keyword on broad match showed up on unrelated searches. It spent the most and never paid back (Adrià Martinez, Nov 2026 post).

Keep discovery on a low bid. Add every paying keyword to it as a negative so the two campaigns never bid against each other.

### Split countries into tiers

Frederick James splits campaigns into tiers: the US, then Australia, the UK and Japan, then Thailand, Germany and others. He runs Search Match off with specific competitor keywords ([source](https://x.com/frederickjames/status/2091503229146194334)).

Marco (@maxzrco) ran his paid ads in Germany for months. The day he moved to the US with the same app and the same creatives, the app started making money ([source](https://x.com/maxzrco/status/2124181795948331503)). Give each tier its own budget so 1 country cannot eat the spend of another.

## Part 4. One exact-match ad group per paying keyword

A handful of exact keywords bring the money. The rest eat the budget.

Adrià made these changes for the same budget (Adrià Martinez, Nov 2026 post):

1. 1 exact-match ad group per keyword for the 10 keywords that bring paying users.
2. The old ad groups stay for discovery only, with a lower bid and those 10 keywords as negatives.
3. Search Match paused.
4. Every keyword with 0 payments removed.
5. Custom product pages made for ads, 1 per search: same screenshots, a new cover and a new order.
6. No budget increase until installs per 1,000 impressions go up.

His results were due on December 10 and were not posted yet. Treat the setup as a method and measure it on your own account.

Adrian Partain puts "a custom product page per ad" at level 5 of his app growth iceberg. Few builders use it (Adrian Partain, Nov 2026 post).

### How to build it

- Sort keywords by payments. Take every keyword with at least 1 payment.
- Create 1 exact-match ad group for each, with that single keyword.
- Point each ad group at a custom product page. Its first screenshot answers that exact search.
- Add these keywords as negatives in the discovery campaign.
- Name ad groups after the keyword so the report reads clean.

## Part 5. The metrics

### Installs per 1,000 impressions

Installs per 1,000 impressions = tap-through rate x conversion rate x 1,000.

Apple shows ads with a low score less and charges more for them (Adrià Martinez, Nov 2026 post). His goal is 45 on generic keywords, up from 22 to 32. Those are 1 account's numbers. Set your own baseline from your first 2 weeks.

### Read it per keyword

- Read every metric per keyword. A campaign average hides the bad keywords.
- Split brand from generic. Brand always looks great and lifts the average.

### What a low number tells you

| Signal | Cause | Fix |
|---|---|---|
| Low tap-through rate | The ad does not match the search | A custom product page whose first screenshot answers that search |
| Low conversion rate | The product page does not convince | New screenshot order, a new cover, the result in the first frame |
| High installs, 0 payments | Wrong intent or a weak paywall | Cut the keyword, or fix onboarding before spending more |

### Judge on payments

Installs and taps do not pay. Kyan Santiago-Callin saw the same trap on Meta: an ad with a 19% click rate made 0 purchases. Another at 1.5% hit 4x return on ad spend ([source](https://x.com/kyanbuilds/status/2125341490121499003)). Rank Apple keywords by payments and revenue per install, never by taps.

## Part 6. Hidden search terms and impression share

Adrià found that 82% of his spend went to search terms Apple does not show in the main view. His ads showed on only 0 to 6% of searches for his best keywords (Adrià Martinez, Nov 2026 post).

1. Open the Search Terms report for every ad group.
2. Sort by spend. Read the top 20 terms.
3. Add every unrelated term as a negative keyword.
4. Move every term with a payment into its own exact-match ad group (part 4).
5. Check impression share on your paying keywords.
6. A low share on a paying keyword means budget leaks to weaker searches. Raise that ad group's bid and take the money from discovery.

## Part 7. Budget: start, raise, cut

### Start

- Frederick James starts at $20 to $50 a day on competitor keywords, after $100 of free credits ([source](https://www.consumerlabs.app/)).
- He reports Apple Ads can reach $1K a month in 25 days on a $100 credit, using tiers and Manage Bids ([source](https://x.com/frederickjames/status/2091503229146194334)).
- Adrian Partain runs Search Ads at $40 a day instead of relying on App Store search alone (Adrian Partain, Nov 2026 post).
- Jurre tested a growth tool on Gotcha and improved his store page. Then he started on Apple Search Ads ([source](https://x.com/jurree/status/2110005627288183196)). Record installs and cost per install before your test so you can compare.

### Raise

- If a campaign has not spent after 48 hours, Frederick James raises the budget 20% ([source](https://x.com/frederickjames/status/2091503229146194334)).
- Raise a keyword's budget only after its installs per 1,000 impressions go up.
- Raise only keywords whose cost per paying user sits under what 1 user pays.

### Cut

- Remove every keyword with 0 payments once it has spent enough to judge. Set that line before the test, for example 1 to 2 times your target cost per paying user.
- Frederick James uses the same rule on TikTok creatives: $50 each, then scale only if cost per acquisition is under lifetime value ([source](https://x.com/frederickjames/status/2080603050327097694)).
- Adrian Partain's rule for ads: "cuts losers, raises winners" (Adrian Partain, Nov 2026 post).

### Decision table

| Keyword state | Action |
|---|---|
| Pays back, low impression share | Own exact ad group, raise bid |
| Pays back, high impression share | Keep, raise budget 20% at a time |
| Installs, 0 payments after the spend line | Remove |
| High tap-through, low conversion | New custom product page, then judge again |
| Low tap-through | Check relevance, then a new page or remove |
| Brand | Keep for defense, judge apart |

## Part 8. Rules that hold up

- Check keyword costs before you build.
- Run exact match on every keyword that pays.
- Keep discovery small, cheap and fenced with negatives.
- Read every number per keyword, brand apart.
- Judge on payments and revenue per install.
- Open the Search Terms report every week.
- Raise the budget only after installs per 1,000 impressions rise.
- Change 1 thing per ad group per week so you know what worked.

## Part 9. The check

Mark each line pass or fail. Fix every fail and run the list again.

1. Revenue per install is known and written down.
2. The 5 main keywords were checked for suggested bid against what 1 user pays.
3. Brand, category, competitor and discovery run as separate campaigns.
4. Countries run in tiers with their own budgets.
5. Every paying keyword has its own exact-match ad group.
6. Paying keywords are negatives in the discovery campaign.
7. Search Match or broad match runs only in discovery, on a low bid.
8. Each exact ad group points to a custom product page that answers its search.
9. Metrics are read per keyword, with brand split from generic.
10. Keywords are ranked by payments, never by taps or installs.
11. The Search Terms report was read and unrelated terms are negatives.
12. Impression share was checked on every paying keyword.
13. A spend line for cutting was set before the test.
14. Every number in the plan came from the user or carries a source.

## How to count

- **Installs per 1,000 impressions:** installs divided by impressions, times 1,000. 30 installs on 1,000 impressions is 30.
- **Tap-through rate:** taps divided by impressions.
- **Conversion rate:** installs divided by taps.
- **Cost per install:** spend divided by installs.
- **Revenue per install:** revenue from those installs divided by installs. Use the same date range.
- **Cost per paying user:** spend divided by new paying users.
- **Payback:** a keyword pays back when revenue per install is at or above cost per install.

## Part 10. Output format

Return these, in this order.

1. **Inputs used:** 1 line each for price, revenue per install, countries and budget. Mark any missing input.
2. **Cost check:** a table of the main keywords with suggested bid, estimated cost per install and a pass or fail against revenue per install.
3. **Campaign plan:** a table with campaign, countries, keywords, match type, daily budget and the number it is judged on.
4. **Keyword actions** (live accounts): a table with keyword, installs per 1,000 impressions, cost per install, payments and the action from the decision table.
5. **This week:** 3 next steps, each with the number to watch.
6. One line: "Check: passed X of 14."

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/apple-ads
