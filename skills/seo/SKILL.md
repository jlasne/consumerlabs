---
name: seo
description: "SEO for app and product websites, built on Ilias Ism's public data: run the technical checks first, find the content gap, ship commercial pages and 'best X' lists, earn backlinks from the pages that rank, get cited by ChatGPT, Perplexity and AI Overviews, then rewrite titles and refresh pages ranked 8 to 20 from Search Console. Use it to start SEO for an app website or to fix a site that gets impressions and no revenue."
---

# SEO

Fix what blocks Google and ship the pages buyers search for. Then get listed where Google and ChatGPT look, and push pages close to page 1.

This skill works on its own. Every number in it comes from a builder who shared it in public, with the source next to it. Ilias Ism (@illyism) is the main source. This skill covers websites. App Store keywords and screenshots belong to a store page skill.

## Use this skill when

- You start SEO for an app website or a product site.
- Your site has backlinks and almost no organic visits.
- You get impressions and no clicks or revenue.
- You want ChatGPT, Perplexity or Google AI Overviews to name your product.
- You need to pick the next 5 pages to write.

## How to apply it

1. Collect the inputs (part 1).
2. Run the technical checks (part 2). A blocked site makes every other step useless.
3. Run the content gap and pick 5 or 6 commercial pages (part 3).
4. Write the commercial pages and "best X" lists (part 4).
5. Plan backlinks and directory listings (part 5).
6. Get cited in AI search (part 6).
7. Read Search Console, then rewrite titles, refresh pages ranked 8 to 20 and refocus or delete pages with no traffic (parts 7 and 8).
8. Run the check (part 10) and return the output format (part 11).

Never invent a number, a ranking or a result. Use the user's numbers, or a number from this file with its source. Label any made-up number as an example.

## Part 1. The inputs

- The site URL and what it sells, with the price.
- The top 3 competitors that rank for your buyers' searches.
- Search Console access or an export: queries, pages, clicks, impressions and position.
- Domain rating and referring domains, from Ahrefs or a similar tool.
- Revenue by landing page, if the site tracks it.

### SEO is a data game

Ilias Ism: "Most people still think SEO is a writing game. It's a data game." He joins competitor backlinks, live search result snapshots, AI citations, crawler logs and past outreach. Writing is about 10% of the work ([source](https://x.com/illyism/status/2126328265862525366)).

Pull the data before you write a word.

## Part 2. Technical checks first

### robots.txt

PostPlanify has domain rating 60 and 717 referring domains. Ahrefs estimates 8 US organic visits a month. 1 line in robots.txt blocked Googlebot from loading 31 scripts and 3 stylesheets ([source](https://x.com/illyism/status/2126672198429491354)).

1. Open /robots.txt and read every Disallow line.
2. Check that Googlebot can load your scripts, styles and images.
3. Run the URL Inspection tool in Search Console on 3 key pages. Compare the rendered page to what a visitor sees.

### Firewall and AI crawlers

Ilias added llms.txt, a SKILL.md, an MCP server, agent-friendly docs and AI schema. His Cloudflare firewall had blocked AI crawlers for the past 6 months ([source](https://x.com/illyism/status/2124549798682611817)).

1. Open your firewall or bot rules. Look for an "AI Crawler: Block" rule.
2. Allow the crawlers of the AI tools you want to be cited by.
3. Check server logs for visits from those crawlers after the change.

### Page weight

Ilias's own analytics script loads its session recorder only on funnel pages. It loads 0 KB of it on blog and SEO pages, about 28x smaller there than the tools it replaced ([source](https://x.com/illyism/status/2124391507319046406)). Keep heavy scripts off the pages you want to rank.

## Part 3. Content gap first

Ilias's 2-minute flow ([source](https://x.com/illyism/status/2126332319938289934)):

1. Export the Content Gap CSV against your top 3 competitors in Ahrefs.
2. Cluster the missing keywords by the competitor URL that captures them.
3. Keep commercial intent and low keyword difficulty.
4. Ship those top 5 or 6 pages before any generic blog post.

### 1 page can carry the business

Ilias: "You need only 1 good bof ranking page to make revenue and have a sustainable business, ignore 100s of irrelevant keywords" ([source](https://x.com/illyism/status/2110561259850768430)). He covers the top and middle of the funnel on social: free tools, lead magnets, stats and case studies. SEO and brand cover the bottom.

Rank each candidate page on 3 things: buyer intent, difficulty and how close it sits to what you sell.

## Part 4. Commercial pages and "best X" lists

### Listicles

- 1 listicle at position 7 on Google page 1 brought 45 visitors, 25 paying customers and $478.25 for Ilias ([source](https://x.com/illyism/status/2119363700788248943)).
- Jake Silverstein (@lazyjakee) targets keywords on his app website and writes "Top 5 apps for…" articles that compare his app to competitors ([source](https://x.com/lazyjakee/status/2123425813857243408)).

People who search "best X app" are about to pick one. A list puts you in front of them.

### Page types to ship

| Page | Search it answers | Example title |
|---|---|---|
| Best X list | "best habit tracker app" | 7 best habit tracker apps in 2026, tested |
| Alternatives | "[competitor] alternative" | 5 [competitor] alternatives, with prices |
| Comparison | "[you] vs [competitor]" | [You] vs [competitor]: price, features, who it fits |
| Use case | "[task] app for [person]" | The [task] app for [person], free to start |
| Free tool | "[task] online free" | Free [task] tool, no signup |

### A free web version

Adam Lyttle put a free, playable web version of his app online for SEO. It passed $600 MRR after 3 months ([source](https://www.youtube.com/watch?v=BF9dO06C8wQ)). Make it usable on a crawlable page, with a clear path to the app and the paid plan.

### What the latest Google core update cut

- @irabukht reports the update hit mass AI-generated pages hardest (@irabukht, Nov 2026). The worst hit were folders built from 1 template: a page per word, per area code or per "X vs Y".
- Winners were official sites, brands searched by name and sites that own the data they publish (@irabukht, Nov 2026).

Write each page by hand from real data. Skip templated folders of thousands of pages.

## Part 5. Backlinks and directories

### Titles plus links

Ilias retitled his commercial pages and added 8 backlinks from DR 50+ sites through LinkDR. Average Google position went from 11.5 to 7.1 in 4 days. Impressions rose 24%, with $3,008 in search revenue over 30 days ([source](https://x.com/illyism/status/2119363700788248943)).

### Where to get links

Ilias's link system finds ([source](https://x.com/illyism/status/2107998169653289234)):

1. Every site that links to 2 or more of the pages ranking above you.
2. The "best X" and "X alternatives" lists that name your competitors and leave you out.
3. Sites with domain rating 30+ and real traffic.

It lands 5 to 8 live links a month on DR 30 to 60+ sites.

### Agents cannot build authority

Ilias: an agent "can edit your repo all day, it still can't make Google or ChatGPT trust a DR 12 domain" ([source](https://x.com/illyism/status/2124138979373248542)). Links and listings come from people and pages outside your site.

### Directories

- 2 subagents ran Ilias's directory prompt for about 20 minutes. They submitted to 18 directories and design galleries and opened 9 GitHub Awesome list pull requests ([source](https://x.com/illyism/status/2118201023756189889)).
- A browser agent submitted his app to 98 free launchpads and BetaList. That brought 64 visitors and $0 in direct revenue. He keeps it as a domain rating and AI entity play ([source](https://x.com/illyism/status/2119363700788248943)).
- Publishing his list of 856 verified directories converted a $135 B2B customer 7 minutes after landing, plus 3 launches at $49 ([source](https://x.com/illyism/status/2119363700788248943)).

Expect directories to build authority, not sales. Count them as links.

## Part 6. AI search citations

- ChatGPT and Perplexity citations sent Ilias 3,122 visitors and $297 in direct checkouts. That was 38.7% of all his traffic ([source](https://x.com/illyism/status/2119363700788248943)).
- Across 450 commercial home-service searches in Europe, 0 of the top 10 domains were service businesses. A low-DR homeowner forum ranked first on 36% of searches. Facebook showed on 28% and Reddit on 26% ([source](https://x.com/illyism/status/2126996120014647556)).
- In Google AI Overviews for 137 of those keywords, 74% cited Facebook, YouTube, Reddit or a local forum ([source](https://x.com/illyism/status/2126996120014647556)).

### The method

1. Write the 10 prompts your buyers type into ChatGPT and Google.
2. Run each one in ChatGPT, Perplexity and Google. Save every page they cite.
3. Sort the cited pages: listicles, forums, Reddit threads, YouTube videos.
4. Ask to be added to each listicle. Answer in each forum and Reddit thread as a named person.
5. Run the prompts again each month and log who gets named.

## Part 7. Read Search Console

### Bots inflate impressions

Ilias's impressions jumped 15x to 1.2 million a month with almost no extra clicks. 638,000 of them came from a bot reviewing products that do not exist ([source](https://x.com/illyism/status/2124557022020714573)). Open the query list before you trust a jump.

### After a core update

@irabukht waits a full week before reading Search Console (@irabukht, Nov 2026):

1. Compare the week after the update to a full week before it.
2. Check the same week last year for seasonal swings.
3. Leave pages that still rank alone.
4. Fix or merge templated folders first.

### What to pull each week

- Pages ranked 8 to 20 with impressions: refresh candidates (part 8).
- Pages with high impressions and low click-through rate: title rewrite candidates.
- Queries with clicks and no matching page: new page candidates.

## Part 8. Title rewrites and pages ranked 8 to 20

Ilias open-sourced 12 SKILL.md workflows that coding agents run on his sites ([source](https://x.com/illyism/status/2120418039963509183)):

- **blog-refresher** pushes pages ranked 8 to 20 into the top 3.
- **seo-title-optimization** rewrites titles and H1s from Search Console click-through data.
- **customer-journey** maps the prompts buyers type into Google and ChatGPT.

He says Claude Code and Cursor can do about 90% of on-page SEO in an afternoon ([source](https://x.com/illyism/status/2124138979373248542)). That covers the technical audit, schema, comparison pages, internal links and title rewrites.

After 30 days of agents running SEO across his sites, Ilias reported ([source](https://x.com/illyism/status/2122901014613217626)):

- Search impressions: 1.38M to 2.70M, up 96%.
- Organic search revenue: up 79%.
- ChatGPT visitors: 1,586 to 4,277.

### Title rewrite rules

- Put the searched phrase first.
- Add 1 number or the year.
- Say who it is for or what it costs.
- Match the H1 to the title.

Before: Our Blog | Habit Tips and More
After: 7 best habit tracker apps in 2026, tested

### Refresh a page ranked 8 to 20

1. List the queries the page ranks for in Search Console.
2. Add a section for each query it ranks for and does not answer.
3. Update numbers, prices and the year.
4. Add 3 internal links from your strongest pages.
5. Rewrite the title with the rules above.
6. Compare position and clicks 4 weeks later.

### Pages with no traffic: refocus or delete

A page with 0 to few clicks after 3 months either targets the wrong keyword or nobody needs it. Google says sites with a lot of unhelpful content are less likely to perform well, and that "removing unhelpful content could help the rankings of your other content" ([Google](https://developers.google.com/search/blog/2022/08/helpful-content-update)).

Every quarter, list pages with almost no clicks in Search Console, then pick 1 of 3:
1. **Refocus.** The page gets impressions on queries it does not answer, or a better keyword exists with buyer intent. Rewrite it around that keyword: title, first lines, sections.
2. **Merge.** Another page covers the same topic better. Move the useful parts there and redirect the old URL to it with a 301.
3. **Delete.** No impressions, no backlinks, no buyer intent. Remove it and return a 404 or 410: Google drops URLs that return a 4xx from its index ([Google](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)). Remove it from the sitemap and from internal links.

Keep a page that has backlinks or brings signups or installs, even with few visits: refocus it instead.

## Part 9. SEO for an app

- Adam Lyttle says steady outside traffic from SEO and referrals lifts his App Store rankings. It needs to be "long ongoing sustained and consistent traffic," not short bursts ([source](https://x.com/adamlyttleapps/status/2122904507067851114)). This is his observation, not a confirmed Apple rule.
- Put an App Store link above the fold on every commercial page.
- Track installs from the website with a campaign link per page.

## Part 10. The check

Mark each line pass or fail. Fix every fail and run the list again.

1. robots.txt lets Googlebot load scripts, styles and images.
2. No firewall rule blocks the AI crawlers you want citations from.
3. A Content Gap against the top 3 competitors was run.
4. The next 5 or 6 pages have commercial intent and low difficulty.
5. At least 1 page targets a "best X" or "X alternatives" search.
6. No folder repeats 1 template across hundreds of pages.
7. The link plan lists sites linking to 2 or more pages above you.
8. The link plan lists "best X" pages that name competitors and leave you out.
9. Buyer prompts were run in ChatGPT, Perplexity and Google, with cited pages saved.
10. Impression jumps were checked against the query list for bots.
11. Pages ranked 8 to 20 have a refresh plan. Pages with no traffic are refocused, merged or deleted each quarter.
12. Titles with low click-through rate have a rewrite.
13. Every number in the plan came from the user or carries a source.

## How to count

- **Position:** the average position in Search Console for the page or query, over 28 days.
- **Click-through rate:** clicks divided by impressions.
- **Revenue per page:** revenue from visitors who landed on that page, over 30 days.
- **Share of AI traffic:** visitors from ChatGPT, Perplexity and similar referrers divided by all visitors.
- **Live links:** new referring domains that link to you and stay indexed, per month.

## Part 11. Output format

Return these, in this order.

1. **Technical:** pass or fail for robots.txt, AI crawler access and page weight, with the fix for each fail.
2. **Next pages:** a table of 5 or 6 pages with the target search, the page type, the title and why it was picked.
3. **Links:** a table of 10 target sites or lists, the reason each fits and the ask.
4. **AI search:** the 10 buyer prompts and the pages each one cites today.
5. **Search Console actions:** the pages to refresh and the titles to rewrite, before and after.
6. **This month:** 3 steps, each with the number to watch.
7. One line: "Check: passed X of 13."

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/seo
