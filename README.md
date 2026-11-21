# consumer.labs

The database of what works in mobile apps, built from what app builders share in public.
Live at **consumerlabs.app**.

- Static HTML built from JSON by one Node script, zero runtime framework.
- 3 Vercel functions: the AI at `/api/ask`, the MCP server at `/mcp` and the Lab Notes signup at `/api/subscribe`.

## AI first

The home page is an ask box. A founder asks a question or describes their app; Claude answers from the lessons only and cites each claim as [n]. The page turns each [n] into a source card with the builder and the post. The list of lessons and builders is the search under it.

| Page | What it is | Opens with an email |
|---|---|---|
| `/` | Lab Notes signup, the AI ask box, the 4 latest experiments | AI follow-up questions |
| `/experiments` | Every experiment, searchable by keyword | |
| `/experiments/<slug>` | One page per experiment, for search engines. The slug comes from the change; set `"slug"` in the builder file to fix it | |
| `/<handle>` | One builder: revenue, apps, their experiments | |
| `/agents` | AI agents: MCP setup and 3 ready prompts | The MCP link and the prompts |

Browsers that open `/mcp` go to `/agents`; AI clients keep using `/mcp`.

One signup opens every page on that browser (saved in localStorage). The lock is soft: lessons stay in the HTML, so search engines read them, and the page marks them as gated content.

### Turn the AI on

Add `ANTHROPIC_API_KEY` in Vercel (Settings, Environment Variables), then redeploy. Without it, `/api/ask` answers with the closest lessons by keyword, in the same cited format, and the page says AI answers switch on soon. If Claude is down or rate limited, it falls back the same way.

- Model: Claude Opus 5.5, `low` effort for quick questions, `medium` for app descriptions over 200 characters. The server-side refusal fallback is on (`fallbacks: "default"`).
- The rules and every lesson sit in the system prompt, cached, so repeat questions pay the cached rate for them.
- Guards: 1 free question per browser before the email, 12 questions per IP per 10 minutes per server instance, 1,500 characters per message, the last 6 turns only. For a hard cap, set a monthly spend limit on the Anthropic key and a rate limit rule on `/api/ask` in Vercel Firewall.

Hidden for now, back from git history when needed: the Bench page, topic pages and the filters. The Bench data still powers the MCP `list_tools` tool.

## The look

- **Paper, ink and one green apple marker** (`#8ee04a`, `#86d94a` in dark mode). Text on the marker is always dark, so it reads the same in both modes.
- **The marker lands on numbers.** Each result gets its key number marked ("30%", "$2,700", "2x"). The build picks the first number. Set `"key"` on an experiment to pick another one.
- **One motion: the marker swipe.** It runs on headlines at load and on key numbers as rows scroll in.
- **This week's pick** is the experiment with `"featured": true`. It sits first in the list on the home page.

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
| `lib/audit.js` | The audit prompt and the ready prompts on `/agents` |
| `lib/ask.js` | The site AI's system prompt (rules plus every lesson) and its keyword fallback |
| `api/ask.js` | `/api/ask`: streams Claude's cited answer |
| `api/mcp.js` | MCP server (stateless streamable HTTP). Browsers on `/mcp` go to `/agents` |
| `api/subscribe.js` | Lab Notes signup (beehiiv or Resend) |
| `static/` | CSS, JS, favicon, share image. Copied as is |
| `scripts/build.js` | Writes `public/`, `sitemap.xml`, `robots.txt` |
| `scripts/import-grok.js` | Turns Grok's research JSON into a builder file |
| `scripts/make-images.js` | Re-renders `static/og.png` and the touch icon |

## Add a builder

1. Run the Grok prompt from the spec (section 6) with the new handle. Save the answer as `grok.json`.
2. `npm run import -- grok.json` writes `data/builders/<handle>.json` and prints a checklist.
3. Open every URL. Drop anything without a working source.
4. Rewrite each experiment: `change` is what they did, `result` is their number or stated outcome. Leave `result` empty when they shared none: the site shows "Not shared".
5. `npm run check`, then push. Vercel deploys on merge to `main`.

Rules the build enforces: every revenue number needs a `url`, every experiment needs a `url`, dates are `YYYY-MM-DD`, topics come from `lib/topics.js`, handles cannot clash with a page name (`lab` stays reserved). Tools without a source URL stay hidden until one is added.

## Lab Notes signup

Set one pair of environment variables in Vercel. beehiiv wins if both are set.

| Provider | Variables |
|---|---|
| beehiiv | `BEEHIIV_API_KEY`, `BEEHIIV_PUBLICATION_ID` |
| Resend | `RESEND_API_KEY`, `RESEND_SEGMENT_ID` |

With neither set, the signup still opens the lessons and writes the email to the function logs. Connect one provider before you share the site.

## Redirect the prototype

Add to `vercel.json` in `jlasne/jeremyportfolio` (Vercel sends `permanent` redirects as 308):

```json
{
  "redirects": [
    { "source": "/consumerlabs", "destination": "https://consumerlabs.app/", "permanent": true },
    { "source": "/consumerlabs/:path*", "destination": "https://consumerlabs.app/:path*", "permanent": true }
  ]
}
```

## MCP

Endpoint: `https://consumerlabs.app/mcp`. Tools: `search_experiments(query, topic?, with_number?)`, `get_builder(handle)`, `list_topics()`, `list_tools(category?)`. Every answer cites the builder and the source post.

Prompt: `audit_my_app(app, goal?)`. The user's AI audits their app topic by topic against the experiments and returns 3 next steps, each cited. The same text, with blanks to fill, sits on the `/mcp` page (`lib/audit.js`).

```bash
claude mcp add --transport http consumerlabs https://consumerlabs.app/mcp
```
