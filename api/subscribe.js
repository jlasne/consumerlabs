// Lab Notes signup. Works with MailCheap, beehiiv or Resend, picked by env vars (first one set wins):
//   MailCheap: MAILCHEAP_API_KEY (a "Signups only" key works), optional MAILCHEAP_NEWSLETTER (id or slug)
//   beehiiv: BEEHIIV_API_KEY + BEEHIIV_PUBLICATION_ID
//   Resend:  RESEND_API_KEY + RESEND_SEGMENT_ID
// With neither set, the signup still opens the lessons and the email is
// written to the function logs, so nobody hits a dead end.
// JSON requests get JSON back. Plain form posts (no JS) go back to their page.
import { readBody, sendJson } from '../lib/http.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { ok: false, error: 'Use POST.' });
  }
  const isForm = String(req.headers['content-type'] || '').includes('application/x-www-form-urlencoded');
  let body = {};
  let parseFailed = false;
  try {
    body = await readBody(req);
  } catch {
    parseFailed = true;
  }
  // Only same-site paths, like "/" or "/frederickjames".
  const back = /^\/(?!\/)[\w\-/#]*$/.test(String(body.back || '')) ? String(body.back) : '/';
  const done = (status, ok, error) => {
    if (isForm) {
      const [path, hash] = back.split('#');
      res.statusCode = 303;
      res.setHeader('Location', `${path}?status=${ok ? 'ok' : 'error'}${hash ? `#${hash}` : ''}`);
      return res.end();
    }
    return sendJson(res, status, ok ? { ok: true } : { ok: false, error });
  };
  if (parseFailed) return done(400, false, 'Send a valid email.');
  const email = String(body.email || '').trim().toLowerCase();
  const source = String(body.source || 'site').slice(0, 60);

  if (body.company) return done(200, true); // honeypot: bots fill hidden fields
  if (!EMAIL.test(email) || email.length > 320) return done(400, false, 'That email looks wrong. Check it and try again.');

  try {
    const env = process.env;
    if (env.MAILCHEAP_API_KEY) {
      // https://mailcheap.ai/docs/api: add_contact. The subscriber gets the welcome email.
      const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
      const tag = `src-${source.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '')}`.slice(0, 60);
      await post('https://mailcheap.ai/api/v1/contacts', env.MAILCHEAP_API_KEY, {
        email,
        source: 'website',
        tags: ['consumerlabs', tag],
        ...(env.MAILCHEAP_NEWSLETTER ? { newsletter: env.MAILCHEAP_NEWSLETTER } : {}),
        ...(ip ? { ip } : {})
      });
    } else if (env.BEEHIIV_API_KEY && env.BEEHIIV_PUBLICATION_ID) {
      await post(`https://api.beehiiv.com/v2/publications/${env.BEEHIIV_PUBLICATION_ID}/subscriptions`, env.BEEHIIV_API_KEY, {
        email,
        reactivate_existing: false,
        send_welcome_email: true,
        utm_source: 'consumerlabs.app',
        utm_medium: 'website',
        utm_campaign: source,
        referring_site: 'https://www.consumerlabs.app'
      });
    } else if (env.RESEND_API_KEY && env.RESEND_SEGMENT_ID) {
      await post('https://api.resend.com/contacts', env.RESEND_API_KEY, {
        email,
        unsubscribed: false,
        segments: [{ id: env.RESEND_SEGMENT_ID }]
      }, { okIfExists: true });
    } else {
      // No newsletter connected yet: keep the email in the logs.
      console.log(`signup ${email} from ${source}`);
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
