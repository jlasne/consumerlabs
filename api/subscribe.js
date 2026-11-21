// Lab Notes signup. Works with beehiiv or Resend, picked by env vars:
//   beehiiv: BEEHIIV_API_KEY + BEEHIIV_PUBLICATION_ID
//   Resend:  RESEND_API_KEY + RESEND_SEGMENT_ID
// JSON requests get JSON back. Plain form posts (no JS) get a redirect.
import { readBody, sendJson } from '../lib/http.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { ok: false, error: 'Use POST.' });
  }
  const isForm = String(req.headers['content-type'] || '').includes('application/x-www-form-urlencoded');
  const done = (status, ok, error) => {
    if (isForm) {
      res.statusCode = 303;
      res.setHeader('Location', `/lab-notes?status=${ok ? 'ok' : 'error'}#lab-notes`);
      return res.end();
    }
    return sendJson(res, status, ok ? { ok: true } : { ok: false, error });
  };

  let body;
  try {
    body = await readBody(req);
  } catch {
    return done(400, false, 'Send a valid email.');
  }
  const email = String(body.email || '').trim().toLowerCase();
  const source = String(body.source || 'site').slice(0, 60);

  if (body.company) return done(200, true); // honeypot: bots fill hidden fields
  if (!EMAIL.test(email) || email.length > 320) return done(400, false, 'That email looks wrong. Check it and try again.');

  try {
    const env = process.env;
    if (env.BEEHIIV_API_KEY && env.BEEHIIV_PUBLICATION_ID) {
      await post(`https://api.beehiiv.com/v2/publications/${env.BEEHIIV_PUBLICATION_ID}/subscriptions`, env.BEEHIIV_API_KEY, {
        email,
        reactivate_existing: false,
        send_welcome_email: true,
        utm_source: 'consumerlabs.app',
        utm_medium: 'website',
        utm_campaign: source,
        referring_site: 'https://consumerlabs.app'
      });
    } else if (env.RESEND_API_KEY && env.RESEND_SEGMENT_ID) {
      await post('https://api.resend.com/contacts', env.RESEND_API_KEY, {
        email,
        unsubscribed: false,
        segments: [{ id: env.RESEND_SEGMENT_ID }]
      }, { okIfExists: true });
    } else {
      return done(503, false, 'Signup opens in a few days. Follow @jeremylasne on X for the first issue.');
    }
    return done(200, true);
  } catch (e) {
    console.error('subscribe failed', e.message);
    return done(502, false, 'That did not work. Try again in a minute.');
  }
}

async function post(url, key, payload, { okIfExists = false } = {}) {
  const r = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (r.ok) return;
  const text = await r.text();
  if (okIfExists && r.status < 500 && /exist/i.test(text)) return;
  throw new Error(`${r.status} ${text.slice(0, 200)}`);
}
