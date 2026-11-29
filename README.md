# consumerlabs.app

Consumer app strategies, tested by builders. A skill library and an MCP for app makers, built from experiments that founders share in public, each with its number and its source.

Live at **[consumerlabs.app](https://www.consumerlabs.app)**.

## Use it

- **The MCP:** add `https://www.consumerlabs.app/mcp` to Claude, ChatGPT, Cursor or Claude Code. Setup: [consumerlabs.app/mcp](https://www.consumerlabs.app/mcp).
- **The skills:** every skill lives in [`skills/`](skills), one folder per skill with its `SKILL.md`. This folder is always the latest version. How to install one: [consumerlabs.app/how-to-use-a-skill](https://www.consumerlabs.app/how-to-use-a-skill).

```bash
claude mcp add --transport http consumerlabs https://www.consumerlabs.app/mcp
```

| Skill | What it does |
|---|---|
| [`email-writing`](skills/email-writing/SKILL.md) | Subject lines, preview text and emails in talking language with 1 action, the copywriting rules included |
| [`copywriting-rules`](skills/copywriting-rules/SKILL.md) | 17 copywriting rules, 158 phrases to cut and a 20-point self-check for any email, post, store page or app screen |

## The MCP

Endpoint: `https://www.consumerlabs.app/mcp` (stateless streamable HTTP, read-only). A browser opening the same address gets the setup page.

| Tool | Answers |
|---|---|
| `search_experiments(query, topic?, with_number?)` | Experiments builders ran: the change, the result, their words, the source post |
| `get_builder(handle)` | One builder: apps, products, how they grow, every experiment |
| `ask_knowledge(question, terms?)` | Positions from talks, posts and reports, with dated evidence and links |
| `list_sources()` | The talks and posts behind the knowledge |
| `list_skills()` / `get_skill(slug)` | The skill library, each skill as a full SKILL.md |
| `list_topics()` / `list_tools(category?)` | Coverage by topic, and the tools builders name |

Prompt: `audit_my_app(app, goal?)`: the user's AI audits their app against the experiments and returns 3 cited next steps.

## Pages

| Page | Job |
|---|---|
| `/` | The headline and the Lab Notes signup, the builders, the skill library, then how to add the MCP |
| `/skills`, `/skills/<slug>` | The skill library: cover, what it does, when to use it, what's inside, the full skill |
| `/how-to-use-a-skill` | Installing a skill in Claude, Claude Code, ChatGPT, Cursor, Codex and Gemini, or none with the MCP |
| `/mcp` | MCP setup and audit prompts (served by `api/mcp.js`) |
| `/builders`, `/<handle>` | Every builder, and one builder's profile |
| `/experiments/<slug>` | One experiment: change, result, quote, lesson, source |
| `/tools` | The tools builders use |

## Run it

```bash
npm install
npm run dev        # build + preview on http://localhost:3000, /mcp included
npm run check      # build and fail on any warning (run before publishing)
```

Static HTML built from data by one Node script, no front-end framework. 1 Vercel function: the MCP server at `/mcp`.

## Where things live

| Path | What |
|---|---|
| `skills/<slug>/SKILL.md` | The skills, open source and always current |
| `data/builders/<handle>.json` | One builder: apps, products, how they grow, experiments, tools |
| `data/research.json` | Experiments from talks and reports |
| `data/interpretations.json` | The lesson, do, don't and 3 steps for each experiment (`scripts/interpret.js`) |
| `data/knowledge.json` | The knowledge base copied from the original research folder (`scripts/pull-knowledge.js`) |
| `data/knowledge-added.json` | Knowledge added here. It merges into the base: same slug adds evidence, a new slug adds an idea |
| `data/resources/`, `data/onepagers/` | Source material that skills are built from |
| `data/tools.json` | Jeremy's tool picks and website links for tools builders name |
| `lib/` | Data loading, page templates, MCP answers (`search.js`, `knowledge.js`, `skills.js`) |
| `api/` | The MCP server and the signup |
| `static/` | CSS, JS, icons, builder photos, skill covers. Copied as is |
| `scripts/` | Build, local server, Grok import, lessons, covers, share image |

## Add a builder

1. Ask Grok for the builder's public posts in the import format, save the answer as `grok.json`.
2. `npm run import -- grok.json` writes `data/builders/<handle>.json` and prints a checklist.
3. Open every URL and drop anything without a working source. Rewrite each experiment: `change` is what they did, `result` their number or stated outcome.
4. `node scripts/interpret.js` writes the lessons. `npm run check`, then push. Vercel deploys `main`.

The build enforces: every revenue number and every experiment needs a `url`, dates are `YYYY-MM-DD`, topics come from `lib/topics.js`, handles cannot clash with a page name.

## Add a skill

Every skill ships with 3 things: the SKILL.md, a cover and a one-pager.

1. Write `skills/<slug>/SKILL.md` (frontmatter `name` and `description`, then when to use it, how to apply it and the knowledge). It must work on its own: copy in any rules it relies on.
2. Write its one-pager in `data/onepagers/<slug>.json` (copy `email-writing.json`). The rules for it:
   - Title: just what it is, "How to write <em>emails.</em>". The `<em>` words get the green highlight.
   - 4 key numbers, then 2 to 5 sections of bullets, numbered steps, before and after, or a table.
   - Short lines, real numbers with a source link, 1 sign-off line.
   - The look is a plain document (serif titles, small text, thin rules). The renderer does it: add no boxes.
3. Add its entry in `lib/skills.js` with `live: true`, `added`, `tags` for the search filters, and the one-pager slug in `parts`. Put it first in the list.
4. `node scripts/build.js && node scripts/make-covers.js && node scripts/build.js` renders its cover. Check the skill page, then add it to the table at the top of this file.

## Lab Notes signup

Every signup box posts to the ConsumerLabs form on MailCheap (`SITE.signupForm` in `lib/data.js`). With JavaScript it stays on the page; without it, MailCheap shows its own result page. No key needed. Keep the form's "Your sites" list empty in MailCheap: a plain form stops working once sites are listed.

## The look

Paper, ink, one green marker and a few handwritten notes, all in `static/styles.css`. Marker swipes on headlines, a green squiggle under section titles, Caveat for handwriting.
