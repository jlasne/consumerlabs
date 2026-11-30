---
name: advanced-aeo
description: "Advanced AEO (answer engine optimization) for apps: get named by ChatGPT, Claude, Gemini, Perplexity, Grok and Google AI Overviews. Then turn that traffic into customers. Runs a 50-question audit, a monthly plan in 7 workstreams, an AI-ready site setup checked against official crawler docs, and a tracking sheet. Use it when AI answers name your competitors and not you."
---

# Advanced AEO

Get your app named in AI answers. Then turn the visitors those answers send into paying customers.

This skill works on its own. Every builder number in it has its source next to it. Ilias Ism (@illyism) is the main source. Every crawler rule links to the official page of the company that runs the crawler. Classic SEO lives in the seo skill at https://github.com/jlasne/consumerlabs/tree/main/skills/seo. That covers the content gap, backlinks, titles and pages ranked 8 to 20. This skill points to it and adds what AI answers need on top.

## Use this skill when

- ChatGPT, Perplexity or Google AI Overviews name your competitors and skip you.
- An AI answer states a wrong fact about your app, like "web only".
- You want a monthly AEO plan with quotas and owners.
- You need to know which AI crawlers to allow and what llms.txt and schema do.
- AI search sends visitors who never buy.

## How to apply it

1. Collect the inputs (part 2).
2. Run week one: the 50-question audit, the site audit, the competitor map and a 90-day plan (part 3).
3. Set the monthly plan from workstreams 2 to 6 (parts 4 to 8). Cut the quotas to your team size.
4. Set the weekly rival watch (part 9) and the calendar (part 10).
5. Build the tracking sheet (part 11) and log every run in it.
6. Run the check (part 12) and return the output format (part 13).

Never invent a number, a ranking, a citation or a result. Use the user's numbers, or a number from this file with its source. Label any made-up number as an example. The quotas in this file are a plan's targets, not results.

## Part 1. How AI answers pick who to name

### What the data shows

- ChatGPT and Perplexity citations sent Ilias 3,122 visitors and $297 in direct checkouts. That was 38.7% of all his traffic ([source](https://x.com/illyism/status/2119363700788248943)).
- Ilias let agents run SEO across his sites for 30 days. ChatGPT visitors went from 1,586 to 4,277 ([source](https://x.com/illyism/status/2122901014613217626)).
- Across 450 commercial searches in Europe, 0 of the top 10 domains were service businesses. A low-DR forum ranked first on 36% of searches. Facebook showed on 28% and Reddit on 26% ([source](https://x.com/illyism/status/2126996120014647556)).
- In Google AI Overviews for 137 of those keywords, Ilias counted 1,054 cited URLs. Facebook and YouTube each appeared in 34%. 74% cited Facebook, YouTube, Reddit or a local forum ([source](https://x.com/illyism/status/2126996120014647556)).
- Ilias: an agent "can edit your repo all day, it still can't make Google or ChatGPT trust a DR 12 domain" ([source](https://x.com/illyism/status/2124138979373248542)).

### The 3 levers

1. **Be readable.** The AI's search crawler can reach your pages, and your facts sit in plain text.
2. **Be on the pages it cites.** Lists, review sites, directories, Reddit threads and videos that answers quote today.
3. **Be the best source.** Own data, clear facts and a page that answers the question in its first lines.

Google says pages need no extra steps to appear in AI Overviews or AI Mode. A page must be indexed and eligible for a snippet ([source](https://developers.google.com/search/docs/appearance/ai-features)). Classic SEO is the base. Run the seo skill first if the site has never had a technical check.

## Part 2. The inputs

- The app or product, its platforms, its price and its 1-line pitch.
- The top 5 competitors buyers compare you to.
- Search Console and Bing Webmaster Tools access.
- Analytics with referrers, and revenue or installs by landing page.
- Firewall or CDN access, such as Cloudflare.
- Team size, to set the quotas.

## Part 3. Workstream 1: find the gaps (week one)

### The 50-question audit

Write 50 questions your buyers ask. Use their words, not your feature names. Split them by intent. This split is a starting example: adjust it to your category.

| Intent | Count | Question template |
|---|---|---|
| Best in category | 12 | best [category] app for [person] |
| Alternatives | 8 | [competitor] alternatives |
| Comparison | 6 | [you] vs [competitor] |
| Problem | 10 | how do I [job] on my phone |
| Feature fit | 6 | app that [feature] and works on [platform] |
| Price | 4 | free [category] app with no ads |
| Brand facts | 4 | is [you] on Android, how much does [you] cost |

Run rules:

1. Put each question to ChatGPT, Claude, Gemini, Perplexity and Grok. Search it on Google and save the AI Overview.
2. Use a fresh session with memory off. Note the country and the date.
3. Keep the exact wording each month, so runs compare.
4. Save the answer text and every cited URL.
5. Log each answer as 1 row in the answers log (part 11).

That is 300 answers with Google. Agents can run the prompts. A person checks the log.

### Score the audit

- **Share of answers:** answers that name you divided by answers run. Score it per engine and per intent.
- **First-named share:** answers that name you first divided by answers run.
- **Rival share:** the same count for each competitor.
- **Wrong facts:** every answer that states a false fact about you.

Ilias joins AI citations with backlinks, live search results, crawler logs and outreach history. He says writing is about 10% of SEO work ([source](https://x.com/illyism/status/2126328265862525366)). Treat the log as your main data set.

### The site audit plus Search Console

The plan's target is a 346-check audit from your audit tool. These AEO checks must be in it:

1. robots.txt allows the search crawlers in part 5.
2. No firewall rule blocks those crawlers.
3. Googlebot can load scripts, styles and images. Google warns that blocked resources can hurt how it reads a page ([source](https://developers.google.com/search/docs/crawling-indexing/robots/intro)).
4. Key facts sit in text: platforms, price, what it does.
5. Structured data matches the visible text.
6. Sitemap lastmod shows the real page change time ([source](https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search)).
7. Key pages are indexed in Google and Bing.

Pull all 16 months of Search Console. Google says it "keeps data for the last 16 months" ([source](https://support.google.com/analytics/answer/13682862)). AI Overviews and AI Mode clicks sit inside the "Web" search type, with no separate report ([source](https://developers.google.com/search/docs/appearance/ai-features)). Export question queries, pages ranked 8 to 20 and pages that lost clicks.

### The competitor map

For each question, list who AI names instead of you and which URLs it cites. Tag every cited URL by type: list article, review site, Reddit, YouTube, forum, directory or a rival's own page. The most cited domains become your listing targets in part 5.

### The 90-day plan

- **Month 1:** fix crawler access and wrong facts. Ship the comparison pages for your top 3 rivals.
- **Month 2:** get on the 10 most cited pages. Ship free tools.
- **Month 3:** re-run the 50 questions. Double down on the intents where share went up.

## Part 4. Workstream 2: ship the pages (every month)

This is a monthly plan you can copy. Scale every quota to your team.

| Page work | Monthly quota |
|---|---|
| Articles written to rank and get quoted | 17 |
| Comparison and alternatives pages | 5 |
| Free tools on your domain | 7 |
| Programmatic pages | only when the product suits it |
| Trend pages | live within 48 hours of the trend |
| Old pages refreshed | 10 |

### Proof behind the page types

- 1 list article at position 7 on Google brought Ilias 45 visitors, 25 paying customers and $478.25 ([source](https://x.com/illyism/status/2119363700788248943)).
- Jake Silverstein (@lazyjakee) writes "Top 5 apps for…" articles that compare his app to competitors ([source](https://x.com/lazyjakee/status/2123425813857243408)).
- Adam Lyttle put a free, playable web version of his app online. It passed $600 MRR after 3 months ([source](https://www.youtube.com/watch?v=BF9dO06C8wQ)).
- Ilias published his list of 856 verified directories. A $135 customer bought 7 minutes after landing, plus 3 launches at $49 ([source](https://x.com/illyism/status/2119363700788248943)).

### Write pages AI can quote

1. Answer the question in the first 2 sentences.
2. Put the facts in a table: platforms, price, free plan, rating.
3. Add 1 number you own, from your app data or a test you ran.
4. Name the author and show the update date.
5. Answer the follow-up questions from your log in plain text.
6. Link to the App Store and Google Play pages.

### Programmatic and trend pages

- @irabukht reports the latest Google core update hit 1-template folders hardest (@irabukht, Nov 2026). Think a page per word, per area code or per "X vs Y".
- Google lists "using generative AI tools or other similar tools to generate many pages without adding value for users" as scaled content abuse ([source](https://developers.google.com/search/docs/essentials/spam-policies)).
- Ship a programmatic page only when each page shows data that changes per page.
- For a trend page, ship within 48 hours. Then submit it with IndexNow (part 5). Bing says IndexNow helps freshness "especially important for freshness in AI search" ([source](https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search)).

Refreshes follow the seo skill, part 8.

## Part 5. Workstream 3: get named by AI (every month)

### 10+ listings on the sites AI reads

Pick targets from your competitor map, most cited first. Examples: G2, Product Hunt, Reddit threads, YouTube reviews and the "best X" lists your log shows.

- Ask each list author to add you, with 1 fact and 1 screenshot.
- Answer Reddit and forum threads as a named person who says who they are. The reddit-marketing skill has the method.
- Keep 1 fact sheet: name, platforms, price, 1-line pitch. Paste the same facts everywhere.

### Fix wrong facts at the source

Example: an answer says your app is "web only" when it ships on iOS and Android.

1. Open the URLs the answer cites. Find the page that states the wrong fact.
2. Fix your own pages first: a facts block on the home page and the schema operatingSystem field.
3. Update every listing and profile you control.
4. Email the author of each third-party page with the correct fact and a link.
5. Re-run the question next month. Log the date it changed.

### An AI-ready site: crawler access

Each rule below comes from the crawler owner's page.

| Crawler | Owner | Job | What to do |
|---|---|---|---|
| OAI-SearchBot | OpenAI | ChatGPT search | Allow. Opted-out sites "will not be shown in ChatGPT search answers" ([source](https://developers.openai.com/api/docs/bots)) |
| GPTBot | OpenAI | Model training | Your call. It does not control ChatGPT search ([source](https://developers.openai.com/api/docs/bots)) |
| ChatGPT-User | OpenAI | Fetches for a user | robots.txt rules may not apply ([source](https://developers.openai.com/api/docs/bots)) |
| Claude-SearchBot | Anthropic | Claude search | Allow. Blocking may reduce visibility ([source](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)) |
| Claude-User | Anthropic | Fetches for a user | Allow ([source](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)) |
| ClaudeBot | Anthropic | Model training | Your call |
| PerplexityBot | Perplexity | Perplexity search | Allow. It is not used for model training ([source](https://docs.perplexity.ai/guides/bots)) |
| Perplexity-User | Perplexity | Fetches for a user | It generally ignores robots.txt ([source](https://docs.perplexity.ai/guides/bots)) |
| Googlebot | Google | Search, AI Overviews | Allow ([source](https://developers.google.com/search/docs/appearance/ai-features)) |
| Google-Extended | Google | Gemini training and grounding | A token, not a crawler. It does not change Search inclusion or ranking ([source](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers)) |
| Bingbot | Microsoft | Bing search | Allow |
| Grok | xAI | Grok answers | No official crawler page found as of 2026-11-30. Check server logs |

OpenAI also asks sites to allow its published IP ranges at openai.com/searchbot.json. Changes take about 24 hours ([source](https://developers.openai.com/api/docs/bots)).

A robots.txt block that allows the search crawlers:

```
User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
User-agent: Googlebot
User-agent: Bingbot
Allow: /

Sitemap: https://example.com/sitemap.xml
```

### Check the firewall

- Ilias added llms.txt, a SKILL.md, an MCP server and AI schema. His Cloudflare firewall had blocked AI crawlers for the past 6 months ([source](https://x.com/illyism/status/2124549798682611817)).
- Cloudflare now sorts AI bots into Search, Agent and Training policies. New domains start on Allow for all 3. Find them under Security, Settings, Bot traffic ([source](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/)).
- Set Search and Agent to Allow. Decide Training on its own.

### llms.txt

- llms.txt is a proposal, not a standard. It sits at /llms.txt. Only an H1 with the site name is required ([source](https://llmstxt.org/)).
- Add a blockquote summary and H2 sections with Markdown link lists. Offer clean .md copies of key pages ([source](https://llmstxt.org/)).
- Google says AI Overviews need no AI text files ([source](https://developers.google.com/search/docs/appearance/ai-features)). Ship it in 30 minutes and expect no guaranteed effect.

### Schema

- Use SoftwareApplication or MobileApplication with operatingSystem, applicationCategory, offers and aggregateRating ([source](https://schema.org/MobileApplication)).
- For Google app rich results, name is required, plus aggregateRating or review. Set offers.price to 0 for a free app ([source](https://developers.google.com/search/docs/appearance/structured-data/software-app)).
- Google says AI features need no special schema. Keep structured data consistent with the visible text ([source](https://developers.google.com/search/docs/appearance/ai-features)).
- Add Organization with sameAs links to your App Store page, Google Play page and social profiles.

### Indexing pings

- IndexNow tells Bing, Yandex, Naver, Seznam, Yep and Amazon about changed URLs ([source](https://www.indexnow.org/faq)).
- Host the key file at the root. A POST takes up to 10,000 URLs ([source](https://www.indexnow.org/documentation)).
- Google is not listed. For Google, use the sitemap and URL Inspection in Search Console.

## Part 6. Workstream 4: fix what's broken (every month)

1. **Ship every audit fix and check it.** Re-run the failed check after each fix.
2. **Rewrite or cut AI slop.** A page with no own data, no author and a copied template gets rewritten, merged or noindexed. @irabukht reports the core update rewarded official sites and sites that own their data (@irabukht, Nov 2026).
3. **Stay indexed on Google and Bing.** Read Search Console page indexing and Bing Webmaster Tools each month.
4. **Watch the site daily.** Diff robots.txt and firewall rules. Check the status code of your top 20 pages. 1 robots.txt line left a DR 60 site with 717 referring domains at 8 US organic visits a month ([source](https://x.com/illyism/status/2126672198429491354)).
5. **Keep internal links tidy.** Every new page gets 3 links from strong pages. No page sits orphaned.

Check jumps before you trust them. Ilias's impressions rose 15x with almost no extra clicks. 638,000 came from 1 bot ([source](https://x.com/illyism/status/2124557022020714573)).

## Part 7. Workstream 5: 5 directory submissions (every month)

- A browser agent submitted Ilias's app to 98 free launchpads and BetaList. That brought 64 visitors and $0 in direct revenue. He calls it "purely a DR + LLM entity play" ([source](https://x.com/illyism/status/2119363700788248943)).
- 2 subagents submitted to 18 directories and galleries in about 20 minutes. They also opened 9 GitHub Awesome list pull requests ([source](https://x.com/illyism/status/2118201023756189889)).

Pick the 5 from directories your log shows as cited, then category directories. Paste the fact sheet. Expect authority, not sales.

## Part 8. Workstream 6: turn visits into customers (every month)

### Measure AI traffic

- Tag visits by referrer domain: chatgpt.com, perplexity.ai, claude.ai, gemini.google.com, copilot.microsoft.com and grok.com.
- Google AI Overviews clicks stay inside Search Console "Web" data ([source](https://developers.google.com/search/docs/appearance/ai-features)).
- Track each visitor to the payment. Ilias tracks every visitor to Stripe ([source](https://x.com/illyism/status/2119363700788248943)).

### Sharpen the pages that get traffic

1. List the 5 landing pages with the most AI visitors.
2. Match the first line to the question that sent them.
3. Put the App Store and Google Play buttons above the fold.
4. Rewrite the copy with the copywriting-rules skill.

### 1 A/B test a month

Test 1 change on 1 page with 1 metric: install clicks or paid signups. Write the result in the sheet, win or lose. The paywall-ab-tests skill has the test method.

For apps, Adam Lyttle says steady outside traffic from SEO and referrals lifts his App Store rankings. It needs to be "long ongoing sustained and consistent traffic" ([source](https://x.com/adamlyttleapps/status/2122904507067851114)). This is his observation, not an Apple rule.

## Part 9. Workstream 7: watch your rivals (every week)

Post 1 note per rival in Slack each week:

```
Rival: [name]
Shipped: [pages, listings, launches, price changes, with links]
Named in AI: [questions they gained or lost this week]
What it got them: [rank, reviews, share of answers, with numbers]
Our move: [1 action, owner, due date]
```

## Part 10. The monthly calendar

| When | Work |
|---|---|
| Every day | Site watch: robots.txt, firewall, top 20 pages |
| Every week | Rival notes in Slack. Ship 4 to 5 articles |
| Week 1 | Re-run the 50 questions. Update share. Pick wrong facts to fix |
| Week 2 | Ship 5 comparison pages. Send 5 listing asks |
| Week 3 | Ship free tools. Submit 5 directories. Send 5 more listing asks |
| Week 4 | Refresh 10 pages. Ship audit fixes. Read the A/B test. Write the month report |
| Any day | A trend page within 48 hours |

## Part 11. The tracking sheet

1 spreadsheet, 7 tabs:

1. **Questions:** id, question, intent, date added.
2. **Answers log:** date, engine, question id, named brands in order, you named (yes/no), your position, cited URLs, wrong fact (text), notes.
3. **Share:** month, engine, intent, share of answers, first-named share, top rival share.
4. **Wrong facts:** fact, engine, source URL, fix sent (date), fixed (date).
5. **Listings and directories:** site, type, cited in log (yes/no), asked (date), live (date), URL.
6. **Pages:** URL, type, ship date, AI visitors, installs, revenue.
7. **Tests and rivals:** A/B tests with result, plus weekly rival notes.

## How to count

- **Share of answers:** answers naming you divided by answers run, per engine and per intent.
- **First-named share:** answers naming you first divided by answers run.
- **Citation share:** cited URLs on your domain divided by all cited URLs.
- **AI visitors:** visits from the AI referrer domains, over 30 days.
- **AI revenue:** revenue from those visitors, over 30 days.
- **Fix time:** days from a wrong fact found to the answer corrected.

## Part 12. The check

Mark each line pass or fail. Fix every fail and run the list again.

1. 50 questions exist, split by intent, in the buyers' words.
2. Each question ran in ChatGPT, Claude, Gemini, Perplexity, Grok and Google this month.
3. Share of answers is scored per engine and per intent.
4. Every cited URL is tagged by type in the competitor map.
5. Search crawlers are allowed in robots.txt and in the firewall.
6. Every crawler rule links to the crawler owner's page.
7. Schema facts match the visible page text.
8. Every wrong fact has a source URL and a fix date.
9. Monthly quotas are set and scaled to the team.
10. No folder repeats 1 template without page-level data.
11. AI traffic is tagged and tracked to installs or revenue.
12. 1 A/B test runs this month.
13. Rival notes went out this week.
14. Every number in the plan came from the user or carries a source.

## Part 13. Output format

Return these, in this order.

1. **Audit:** share of answers per engine and per intent, the top 3 rivals and their share.
2. **Competitor map:** a table of the 10 most cited URLs, their type and whether you are on them.
3. **Wrong facts:** each fact, where it comes from and the fix.
4. **Site:** pass or fail for crawler access, firewall, llms.txt, schema, indexing and IndexNow, with the fix for each fail.
5. **Monthly plan:** the 7 workstreams with quotas, owners and dates.
6. **90 days:** 3 lines, 1 per month, each with the number to watch.
7. **Tracking sheet:** the tab list, ready to copy.
8. One line: "Check: passed X of 14."

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/advanced-aeo
