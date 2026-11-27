// consumerlabs.app MCP server: read-only, stateless, streamable HTTP.
// The same URL (/mcp) shows the setup page to browsers.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { z } from 'zod';
import { loadDb } from '../lib/data.js';
import { TOPICS, TOOL_CATEGORIES } from '../lib/topics.js';
import { searchExperiments, getBuilder, listTopics, listTools } from '../lib/search.js';
import { auditPrompt } from '../lib/audit.js';
import { askResearch, listResearchSources } from '../lib/knowledge.js';
import { listResources, getResource } from '../lib/resources.js';
import { readBody, sendJson } from '../lib/http.js';

let cache;
const db = () => (cache ||= loadDb());

const INSTRUCTIONS = `consumerlabs.app is the Lab of consumer app strategies, tested by builders: experiments shared in public by mobile app builders (what they changed, what happened and the post that proves it), a knowledge base from their talks, and resources.
Use search_experiments for "what works" questions, get_builder for one person, list_topics to see coverage and list_tools for the tools builders use.
Use ask_knowledge for "why" and "how" questions, or when search_experiments finds little: it reads the consumerlabs.app knowledge base, built from YouTube talks, posts and reports by known app builders, and returns positions with dated evidence and source links. list_sources lists those talks.
Use list_resources and get_resource for playbooks, one-pagers, numbers and templates, including Jeremy's 17 copywriting rules (apply them to anything you write for the user) and the full email list playbook (welcome, win-back and launch templates, 100+ email benchmarks, 17 copy rules). Read the resource before you write an email or a paywall plan from it.
When someone asks you to audit their app, follow the audit_my_app prompt: check each topic against the experiments, then give 3 next steps ordered by expected impact.
Always cite the builder (name and @handle) or the source author, and the source URL, for every experiment or number you use. Each builder's headline number is the best one they shared themselves, not their full revenue, so say so. Never invent numbers that are not in the results.`;

const ro = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const reply = (r) => ({ content: [{ type: 'text', text: r.text }], ...(r.error ? { isError: true } : {}) });

function buildServer() {
  const server = new McpServer({ name: 'consumerlabs', title: 'consumerlabs.app', version: '1.0.0' }, { instructions: INSTRUCTIONS });

  server.registerTool('search_experiments', {
    title: 'Search experiments',
    description: 'Search experiments that mobile app builders ran and shared in public (paywall and pricing, onboarding, App Store page, ads, content, retention, building). Returns the change, the result, the builder\'s own words, the date and the source post URL.',
    inputSchema: {
      query: z.string().describe('Words to look for, like "paywall", "lifetime plan" or "what works for onboarding". Use an empty string to list everything.'),
      topic: z.enum(TOPICS.map((t) => t.slug)).optional().describe('Limit to one topic slug.'),
      with_number: z.boolean().optional().describe('Only experiments whose result includes a number.')
    },
    annotations: { title: 'Search experiments', ...ro }
  }, async (args) => reply(searchExperiments(db(), args)));

  server.registerTool('get_builder', {
    title: 'Get a builder',
    description: 'Get one builder\'s profile: best number they shared, apps, products for app makers, revenue posts, how they started, how they grow now, and every experiment with source URLs.',
    inputSchema: { handle: z.string().describe('X handle, with or without @, like "frederickjames".') },
    annotations: { title: 'Get a builder', ...ro }
  }, async ({ handle }) => reply(getBuilder(db(), handle)));

  server.registerTool('ask_knowledge', {
    title: 'Ask the knowledge base',
    description: 'Ask the consumerlabs.app knowledge base: what YouTube talks, posts and reports by app builders say on a question (installs, paywalls, onboarding, creators, retention, design). Returns positions, the dated evidence behind them with the person and the YouTube or post link, data points and open conflicts.',
    inputSchema: {
      question: z.string().describe('The question in full, like "How should a paywall be structured?".'),
      terms: z.array(z.string()).max(12).optional().describe('The key English words of the question, like ["paywall", "structure"]. Add no related topics.')
    },
    annotations: { title: 'Ask the knowledge base', ...ro }
  }, async (args) => reply(askResearch(args)));

  server.registerTool('list_sources', {
    title: 'List sources',
    description: 'List the YouTube talks, posts and reports behind the knowledge base: who, title, date and link.',
    inputSchema: {},
    annotations: { title: 'List sources', ...ro }
  }, async () => reply(listResearchSources()));

  server.registerTool('list_resources', {
    title: 'List resources',
    description: 'List the consumerlabs.app resources: one-pagers (like Jeremy\'s 17 copywriting rules), the email list method in 10 guides, email benchmarks, copy rules, definitions and email templates. Returns each slug, kind, title and page link.',
    inputSchema: { category: z.enum(TOPICS.map((t) => t.slug)).optional().describe('Limit to one category, like "email" or "paywall".') },
    annotations: { title: 'List resources', ...ro }
  }, async ({ category }) => reply(listResources(db(), category)));

  server.registerTool('get_resource', {
    title: 'Get a resource',
    description: 'Read one resource in full, as markdown: a one-pager with its sourced numbers, a guide, a template to fill or a benchmark sheet. Use the slug from list_resources, like "copywriting-rules", "email-template-welcome" or "email-benchmarks".',
    inputSchema: { slug: z.string().describe('The resource slug from list_resources.') },
    annotations: { title: 'Get a resource', ...ro }
  }, async ({ slug }) => reply(getResource(db(), slug)));

  server.registerTool('list_topics', {
    title: 'List topics',
    description: 'List the experiment topics with how many experiments and builders each one has.',
    inputSchema: {},
    annotations: { title: 'List topics', ...ro }
  }, async () => reply(listTopics(db())));

  server.registerTool('list_tools', {
    title: 'List tools',
    description: 'List the tools mobile app builders name in public, ranked by how many builders use them, with their quotes and source posts. Also returns Jeremy Lasne\'s own selection.',
    inputSchema: { category: z.enum(TOOL_CATEGORIES).optional().describe('Limit to one category.') },
    annotations: { title: 'List tools', ...ro }
  }, async ({ category }) => reply(listTools(db(), category)));

  // The audit agent: the user's AI audits their app with the tools above.
  server.registerPrompt('audit_my_app', {
    title: 'Audit my app',
    description: 'Audit a mobile app against what other builders tested, then get 3 next steps with cited experiments.',
    argsSchema: {
      app: z.string().optional().describe('What the app does, its price and its numbers now, like "Habit tracker, $6.99/week, 2K downloads and $800/mo, users from TikTok".'),
      goal: z.string().optional().describe('Optional goal, like "reach $5K/mo" or "fix onboarding". Leave both empty and the AI asks.')
    }
  }, ({ app, goal }) => ({
    messages: [{ role: 'user', content: { type: 'text', text: auditPrompt({ app, goal }) } }]
  }));

  return server;
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID',
  'Access-Control-Expose-Headers': 'Mcp-Session-Id, Mcp-Protocol-Version'
};

export default async function handler(req, res) {
  for (const [k, v] of Object.entries(CORS)) res.setHeader(k, v);
  const accept = String(req.headers.accept || '');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    return res.end();
  }

  // Browsers go to the setup page.
  if ((req.method === 'GET' || req.method === 'HEAD') && accept.includes('text/html') && !accept.includes('text/event-stream')) {
    res.statusCode = 307;
    res.setHeader('Location', '/ai');
    res.setHeader('Vary', 'Accept');
    return res.end();
  }

  // Stateless server: no standalone SSE stream and no sessions to close.
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return sendJson(res, 405, { jsonrpc: '2.0', error: { code: -32000, message: 'Method not allowed. Send MCP requests with POST.' }, id: null });
  }

  let body;
  try {
    body = await readBody(req);
  } catch {
    return sendJson(res, 400, { jsonrpc: '2.0', error: { code: -32700, message: 'Parse error' }, id: null });
  }

  const server = buildServer();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  res.on('close', () => {
    transport.close();
    server.close();
  });
  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, body);
  } catch (e) {
    console.error('mcp error', e);
    if (!res.headersSent) sendJson(res, 500, { jsonrpc: '2.0', error: { code: -32603, message: 'Internal error' }, id: null });
  }
}
