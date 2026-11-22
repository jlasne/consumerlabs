// Jeremy Lasne's MobileApps research folder (jeremylasne.com/knowledge):
// 445+ ideas from talks, videos and posts, each with dated evidence.
// The consumerlabs.app MCP asks it on the user's behalf. Read-only.
const BRAIN = 'mobileapps';
const ENDPOINT = process.env.KNOWLEDGE_MCP_URL || `https://uncommon-wolf-174.eu-west-1.convex.site/mcp/v1?b=${BRAIN}`;
export const KNOWLEDGE_PAGE = 'https://www.jeremylasne.com/knowledge';

export async function askResearch({ question, terms = [] }, { timeoutMs = 12000 } = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/call',
        params: { name: 'ask', arguments: { question, terms: terms.slice(0, 12), brain: BRAIN } }
      }),
      signal: ctrl.signal
    });
    const raw = await res.text();
    // The answer comes as plain JSON or as one server-sent event.
    const json = JSON.parse(raw.slice(raw.indexOf('{')));
    if (json.error) throw new Error(json.error.message || 'error');
    const text = (json.result?.content || []).map((c) => c.text || '').join('\n').trim();
    if (!text) throw new Error('empty answer');
    return {
      text: `From Jeremy Lasne's MobileApps research notes (${KNOWLEDGE_PAGE}): positions built from talks, videos and posts by app builders, each with dated evidence. Cite the author and date of any evidence you use.\n\n${text}`
    };
  } catch (e) {
    return { error: true, text: `The research notes did not answer right now (${e.name === 'AbortError' ? 'timeout' : e.message}). Use search_experiments instead.` };
  } finally {
    clearTimeout(timer);
  }
}
