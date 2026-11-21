// POST /api/ask  { messages: [{ role: "user" | "assistant", content: string }] }
// Streams a plain-text answer grounded in the lessons, with [n] citations.
// Needs ANTHROPIC_API_KEY. Without it, answers with the best keyword matches.
import Anthropic from '@anthropic-ai/sdk';
import { loadDb } from '../lib/data.js';
import { systemBlocks, searchAnswer } from '../lib/ask.js';
import { readBody, sendJson } from '../lib/http.js';

let cache;
const db = () => (cache ||= loadDb());

const MAX_TURNS = 6;        // 3 questions and 2 answers of history, plus the new question
const MAX_CHARS = 1500;     // per message
const LIMIT = 12;           // questions per IP per window, per server instance
const WINDOW_MS = 10 * 60 * 1000;
const seen = new Map();

function limited(ip) {
  const now = Date.now();
  const hits = (seen.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  seen.set(ip, hits);
  if (seen.size > 5000) seen.clear();
  return hits.length > LIMIT;
}

function clean(messages) {
  if (!Array.isArray(messages)) return null;
  const out = messages.slice(-MAX_TURNS)
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }));
  while (out.length && out[0].role !== 'user') out.shift();
  if (!out.length || out[out.length - 1].role !== 'user') return null;
  return out;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Use POST.' });
  }
  let body;
  try {
    body = await readBody(req);
  } catch {
    return sendJson(res, 400, { error: 'Send JSON.' });
  }
  const messages = clean(body.messages);
  if (!messages) return sendJson(res, 400, { error: 'Ask a question first.' });

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();
  if (limited(ip)) return sendJson(res, 429, { error: 'That is a lot of questions. Try again in 10 minutes.' });

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Accel-Buffering', 'no');

  const question = messages[messages.length - 1].content;
  if (!process.env.ANTHROPIC_API_KEY) {
    res.setHeader('X-Answer-Mode', 'search');
    return res.end(searchAnswer(db(), question));
  }
  res.setHeader('X-Answer-Mode', 'ai');

  const client = new Anthropic();
  // App descriptions get a deeper audit; quick questions stay fast.
  const effort = question.length > 200 ? 'medium' : 'low';
  let wrote = false;
  try {
    const stream = client.beta.messages.stream({
      model: 'claude-opus-5-5',
      max_tokens: 4000, // thinking counts toward this; the prompt keeps answers under 200 words
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default', // a declined request reruns on a fallback model in the same call
      output_config: { effort },
      system: systemBlocks(db()),
      messages
    });
    for await (const event of stream) {
      if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
        res.write(event.delta.text);
        wrote = true;
      }
    }
    const final = await stream.finalMessage();
    if (final.stop_reason === 'refusal' && !wrote) {
      res.write('I can not answer that one. Ask about paywalls, onboarding, ads or retention.');
    } else if (final.stop_reason === 'max_tokens') {
      res.write('…');
    }
    return res.end();
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) {
      console.error('ask: rate limited');
    } else if (err instanceof Anthropic.APIError) {
      console.error(`ask: API error ${err.status}`, err.message);
    } else {
      console.error('ask: failed', err);
    }
    // Never leave the visitor empty-handed: fall back to the matching lessons.
    if (!wrote) res.write(searchAnswer(db(), question));
    return res.end();
  }
}
