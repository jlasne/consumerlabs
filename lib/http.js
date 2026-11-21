// Small helpers so the API handlers run the same on Vercel and locally.

// Vercel parses JSON and form bodies into req.body. Locally we read the stream.
export async function readBody(req) {
  if (req.body !== undefined && req.body !== null && req.body !== '') {
    if (typeof req.body === 'string' || Buffer.isBuffer(req.body)) return parse(String(req.body), req.headers['content-type']);
    return req.body;
  }
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return parse(Buffer.concat(chunks).toString('utf8'), req.headers['content-type']);
}

function parse(raw, type = '') {
  if (!raw) return {};
  if (String(type).includes('application/x-www-form-urlencoded')) return Object.fromEntries(new URLSearchParams(raw));
  return JSON.parse(raw);
}

export function sendJson(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(obj));
}
