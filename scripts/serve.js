// Local preview that mimics Vercel: clean URLs, /mcp and /api/* functions.
//   npm run dev  ->  http://localhost:3000
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, dirname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import mcp from '../api/mcp.js';
import subscribe from '../api/subscribe.js';
import ask from '../api/ask.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const PORT = Number(process.env.PORT || 3000);
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json', '.ico': 'image/x-icon' };

async function file(p) {
  try {
    const s = await stat(p);
    return s.isFile() ? p : null;
  } catch {
    return null;
  }
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const path = decodeURIComponent(url.pathname);
  try {
    if (path === '/mcp' || path === '/api/mcp') return await mcp(req, res);
    if (path === '/api/subscribe') return await subscribe(req, res);
    if (path === '/api/ask') return await ask(req, res);
    // Same redirects as vercel.json
    const moved = { '/experiments': '/#lessons', '/builders': '/#builders', '/bench': '/', '/lab-notes': '/#join' };
    if (moved[path] || path.startsWith('/experiments/')) {
      res.writeHead(307, { Location: moved[path] || '/#lessons' });
      return res.end();
    }
    if (path !== '/' && path.endsWith('/')) {
      res.writeHead(308, { Location: path.slice(0, -1) + url.search });
      return res.end();
    }
    const safe = normalize(path).replace(/^(\.\.[/\\])+/, '');
    const hit = (await file(join(ROOT, safe))) || (await file(join(ROOT, `${safe === '/' ? '/index' : safe}.html`)));
    if (!hit) {
      res.writeHead(404, { 'Content-Type': TYPES['.html'] });
      return res.end(await readFile(join(ROOT, '404.html')));
    }
    res.writeHead(200, { 'Content-Type': TYPES[extname(hit)] || 'application/octet-stream' });
    res.end(await readFile(hit));
  } catch (e) {
    console.error(e);
    res.writeHead(500);
    res.end('error');
  }
}).listen(PORT, () => console.log(`consumer.labs on http://localhost:${PORT}`));
