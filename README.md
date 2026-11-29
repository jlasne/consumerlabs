# consumerlabs.app

The database of what works in mobile apps, built from what app builders share in public.
Live at **consumerlabs.app**. Logo: a handwritten c with a green bar, the money stroke and the "l" of labs.

- Static HTML built from JSON by one Node script, zero runtime framework.
- 2 Vercel functions: the MCP server at `/mcp` and the Lab Notes signup at `/api/subscribe`.

## One promise, one job per page

Every email box says "Get Lab Notes": free, every Sunday. One signup on a browser is remembered (localStorage) and hides the signup boxes.

| Page | Job |
|---|---|
| `/` | The Lab: explain it, then lead to the MCP. One-pagers, builders, Lab Notes below |
| `/skills` | The skill library: each skill with its cover, explanation and SKILL.md download |
| `/skills/<slug>` | One skill: what it does, when to use it, prompts, install, what's inside, the full SKILL.md (`/skills/<slug>.md`) |
| `/experiments` | Find what works: search plus compact dropdowns (topic with live counts, builder, sort) and "with a number". Filters live in the URL, so a filtered list is a link |
| `/experiments/<slug>` | One experiment for search engines: change, result, quote, builder, source, related. Set `"slug"` in the builder file to fix a URL |
| `/builders` | Every builder |
| `/<handle>` | One builder: best shared number once, apps, how they started and grow now, their experiments |
| `/ai` | Use it in your own AI: MCP link, setup, 3 prompts. Free |

Browsers that open `/mcp` (or the old `/agents`) go to `/ai`; AI clients keep using `/mcp`. Builder files can still hold `stats` and `climb`, but pages no longer show them, so no number appears twice.

## The look: hand-drawn

Paper, ink, one green apple marker, one pen. Every hand-drawn part comes from one small kit in `static/styles.css` (search "the hand-drawn kit"), drawn as masks so it follows light and dark mode:

| Part | Where |
|---|---|
| Marker swipe (`mark`) | Headline, key numbers in results |
| Green squiggle | Under every section and page title |
| Pen circle | AI page step numbers; a builder's best number on hover |
| Wavy pen line | Above the footer |
| Handwriting (Caveat) | 1 note with a drawn arrow per page, "Who is next?" |

Rule: one handwritten note per page, pointing at the thing that matters there. Add a note with `note(text, { cls, arrowKind })` in `lib/render.js` (arrows: `swoop`, `down`, `left`).

## Run it

```bash
npm install
npm run dev        # build + preview on http://localhost:3000
npm run check      # build and fail on any warning (run before publishing)
```

## Where things live

| Path | What |
|---|---|
| `data/builders/<handle>.json` | One builder: apps, products, climb, experiments, tools |
| `data/tools.json` | Jeremy's selection (`selection`) and website links for tools builders name (`catalog`) |
| `lib/topics.js` | The 7 topics and the words that map onto them |
| `lib/data.js` | Loads and checks the data, computes counts and rankings |
| `lib/render.js` | Every page template |
| `lib/search.js` | Answers for the 4 MCP tools |
| `lib/audit.js` | The audit prompt and the ready prompts on `/ai` |
| `api/mcp.js` | MCP server (stateless streamable HTTP). Browsers on `/mcp` go to `/ai` |
| `api/subscribe.js` | Lab Notes signup (beehiiv or Resend) |
| `static/` | CSS, JS, favicon, share image. Copied as is |
| `scripts/build.js` | Writes `public/`, `sitemap.xml`, `robots.txt` |
| `scripts/import-grok.js` | Turns Grok's research JSON into a builder file |
| `scripts/make-images.js` | Re-renders `static/og.png` and the touch icon |
| `data/resources/<category>/*.md` | Guides, templates and sheets. Frontmatter: title, category, kind, group, order, one |
| `data/onepagers/*.json` | One-pagers: stats, sections (cards, table, list, kill, steps, score, tools), sources on every item |
| `lib/resources.js` | Loads the resource files that skills are built from |
| `lib/skills.js` | The skill library: which resources each skill bundles, its SKILL.md, and `list_skills` / `get_skill` in the MCP |
| `data/knowledge-added.json` | Knowledge added in this repo on top of the octopus copy. It survives every pull |
| `scripts/make-onepagers.js` | Renders each one-pager to `static/onepagers/<slug>.png` (needs Playwright, run locally) |
| `scripts/export-drop.js` | Writes `drop/`: 1 file per builder plus the email playbook, to drop in the Knowledge folder |
| `scripts/pull-knowledge.js` | Copies the Knowledge folder `consumerlabs` into `data/knowledge.json` |

## The knowledge loop

1. Drop sources in the `consumerlabs` folder of the Knowledge app (octopus workspace). `drop/` holds every experiment, ready to drop.
2. Run `node scripts/pull-knowledge.js --from .pull` (the folder allows 120 reads per 10 minutes, so a full pull takes about 40 minutes; `.pull/` keeps what was read).
3. `npm run check`, then push. The MCP answers from the new `data/knowledge.json`.

## Add a one-pager

1. Write `data/onepagers/<name>.json`. Every number gets `who` and `url`.
2. `node scripts/build.js && node scripts/make-onepagers.js && node scripts/build.js`.
3. Open `/resources/<slug>`: download the image or post it on X from the page.

## Add a builder

1. Run the Grok prompt from the spec (section 6) with the new handle. Save the answer as `grok.json`.
2. `npm run import -- grok.json` writes `data/builders/<handle>.json` and prints a checklist.
3. Open every URL. Drop anything without a working source.
4. Rewrite each experiment: `change` is what they did, `result` is their number or stated outcome. Leave `result` empty when they shared none: the site shows "Not shared".
5. `npm run check`, then push. Vercel deploys on merge to `main`.

Rules the build enforces: every revenue number needs a `url`, every experiment needs a `url`, dates are `YYYY-MM-DD`, topics come from `lib/topics.js`, handles cannot clash with a page name (`lab` stays reserved). Tools without a source URL stay hidden until one is added.

## Lab Notes signup

Set one provider in Vercel. MailCheap wins, then beehiiv, then Resend.

| Provider | Variables |
|---|---|
| MailCheap | `MAILCHEAP_API_KEY` (a "Signups only" key works), optional `MAILCHEAP_NEWSLETTER` |
| beehiiv | `BEEHIIV_API_KEY`, `BEEHIIV_PUBLICATION_ID` |
| Resend | `RESEND_API_KEY`, `RESEND_SEGMENT_ID` |

With neither set, the signup still opens the lessons and writes the email to the function logs. Connect one provider before you share the site.

## Redirect the prototype

Add to `vercel.json` in `jlasne/jeremyportfolio` (Vercel sends `permanent` redirects as 308):

```json
{
  "redirects": [
    { "source": "/consumerlabs", "destination": "https://www.consumerlabs.app/", "permanent": true },
    { "source": "/consumerlabs/:path*", "destination": "https://www.consumerlabs.app/:path*", "permanent": true }
  ]
}
```

## MCP

Endpoint: `https://www.consumerlabs.app/mcp`. Tools: `search_experiments(query, topic?, with_number?)`, `get_builder(handle)`, `list_topics()`, `list_tools(category?)`. Every answer cites the builder and the source post.

Prompt: `audit_my_app(app, goal?)`. The user's AI audits their app topic by topic against the experiments and returns 3 next steps, each cited. The same text, with blanks to fill, sits on the `/mcp` page (`lib/audit.js`).

```bash
claude mcp add --transport http consumerlabs https://www.consumerlabs.app/mcp
```
