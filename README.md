# consumer.labs

The database of what works in mobile apps, built from what app builders share in public.
Live at **consumerlabs.app**.

- Static HTML built from JSON by one Node script, zero runtime framework.
- 2 Vercel functions: the MCP server at `/mcp` and the Lab Notes signup at `/api/subscribe`.

## One page, one goal

| Page | The one thing a visitor does |
|---|---|
| `/` | Search the experiments. The home page is the database |
| `/experiments/<topic>` | Search one topic |
| `/builders` | Pick a builder |
| `/<handle>` | Read one builder |
| `/bench` | Find a tool |
| `/mcp` | Copy the server link |
| `/lab-notes` | Subscribe |

Each page carries one handwritten note that points at its action. Keep new pages to that rule: one goal, one note.

## The look

- **Paper, ink and one green apple marker** (`#8ee04a`, `#86d94a` in dark mode). Text on the marker is always dark, so it reads the same in both modes.
- **The marker lands on numbers.** Each result gets its key number marked ("30%", "$2,700", "2x"). The build picks the first number. Set `"key"` on an experiment to pick another one.
- **One motion: the marker swipe.** It runs on headlines at load, on key numbers as rows scroll in and on search hits.
- **The reel** on the home page shows one real result in giant type and rotates through 8 of them. The first slide is the experiment with `"featured": true`.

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
| `api/mcp.js` | MCP server (stateless streamable HTTP). Browsers on `/mcp` get the setup page |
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

With neither set, the form answers "Signup opens in a few days".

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

```bash
claude mcp add --transport http consumerlabs https://consumerlabs.app/mcp
```
