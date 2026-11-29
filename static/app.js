// consumerlabs.app: the email lock, the marker and copy buttons. No framework.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ----- the lock -----
  // One signup unlocks every page on this browser. Blurred rows are inert so
  // keyboards and screen readers skip them until then.
  const setInert = () => {
    const open = root.classList.contains('unlocked');
    $$('.locked-rows').forEach((el) => { el.inert = !open; });
  };
  const unlock = () => {
    try { localStorage.setItem('cl_unlocked', String(Date.now())); } catch {}
    root.classList.add('unlocked');
    setInert();
  };
  // A form posted without the script comes back with ?status=ok
  const params = new URLSearchParams(location.search);
  if (params.get('status') === 'ok') {
    unlock();
    history.replaceState(null, '', location.pathname + location.hash);
  }
  setInert();

  $$('form.join').forEach((form) => {
    const msg = form.nextElementSibling && form.nextElementSibling.classList.contains('form-msg') ? form.nextElementSibling : null;
    const btn = $('button', form);
    const say = (text, cls = '') => {
      if (!msg) return;
      msg.textContent = text;
      msg.className = `form-msg ${cls}`;
    };
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      btn.disabled = true;
      say('Sending…');
      try {
        // The MailCheap form answers { ok, pending } or { error } when asked for JSON.
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new URLSearchParams(new FormData(form))
        });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || !out.ok) throw new Error(out.error || 'That did not work. Try again in a minute.');
        if (out.pending) say('Check your inbox to confirm.', 'ok');
        else { say('You are in. See you Sunday.', 'ok'); unlock(); }
      } catch (err) {
        say(err.message, 'bad');
      } finally {
        btn.disabled = false;
      }
    });
  });

  // ----- key numbers take the marker as their row scrolls into view -----
  const rows = $$('.xp');
  if ('IntersectionObserver' in window && !calm) {
    const io = new IntersectionObserver((entries) => {
      let i = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const key = $('mark.key', e.target);
        if (key) key.style.transitionDelay = `${Math.min(i++, 10) * 70}ms`;
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    rows.forEach((r) => io.observe(r));
  } else {
    rows.forEach((r) => r.classList.add('in'));
  }

  // Open the row named in the hash, like /#x-frederickjames-3
  const openHash = () => {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (el && el.tagName === 'DETAILS') {
      el.open = true;
      el.classList.add('in');
    }
  };
  openHash();
  window.addEventListener('hashchange', openHash);

  // ----- copy buttons -----
  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const el = $(btn.dataset.copy);
      try {
        // data-copy-text copies a fuller value than the one shown, like the https:// link.
        await navigator.clipboard.writeText(btn.dataset.copyText || el.textContent.trim());
        btn.textContent = 'Copied';
      } catch {
        getSelection().selectAllChildren(el);
        btn.textContent = 'Press ⌘C';
      }
      setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
    });
  });
  // ----- skill search: words, synonyms and tag filters, all live -----
  const box = $('#sk-search');
  if (box) {
    const input = $('#sk-q', box);
    const panel = $('#sk-filters', box);
    const toggle = $('.sk-ftoggle', box);
    const activeEl = $('#sk-active', box);
    const chips = $$('.sk-chip', box);
    const cards = $$('#sk-list .sk-slot:not(.empty)');
    const empties = $$('#sk-list .sk-slot.empty');
    const none = $('#sk-none');
    const ask = $('#sk-ask');
    const askBase = ask ? ask.href : '';
    // Words people type, mapped to the words the skills use.
    const SYN = {
      subject: ['subject', 'email'], title: ['subject', 'title', 'headline', 'copy'], headline: ['headline', 'subject', 'copy'],
      newsletter: ['newsletter', 'email'], mail: ['email'], emails: ['email'], inbox: ['email'], open: ['open', 'subject'],
      aso: ['app store'], store: ['app store', 'google play'], screenshot: ['app store', 'store'], play: ['google play', 'app store'],
      tweet: ['post', 'social'], twitter: ['post', 'social'], x: ['post', 'social'], linkedin: ['post', 'social'], thread: ['thread', 'post'],
      onboarding: ['onboarding', 'app screens'], paywall: ['paywall', 'app screens'], screen: ['app screens', 'screen'],
      landing: ['landing page'], website: ['landing page'], ad: ['ads', 'ad'], ugc: ['ads', 'script'], video: ['script', 'ads'],
      churn: ['churn', 'win-back', 'bring users back', 'retention'], retention: ['retention', 'churn'], retain: ['retention', 'churn'],
      price: ['pric', 'paywall', 'trial'], pricing: ['pric', 'paywall', 'trial'], trial: ['trial', 'pric'], subscription: ['subscription', 'paywall', 'pric'], conversion: ['conver', 'paywall', 'test'],
      test: ['test', 'a/b'], ab: ['a/b', 'test'], abtest: ['a/b', 'test'], push: ['push', 'notification'], notifications: ['notification', 'push'],
      support: ['support', 'chat'], chat: ['chat', 'support'], posthog: ['posthog', 'usage', 'flag'], analytics: ['analytics', 'posthog'],
      segment: ['segment', 'group'], list: ['list', 'email'], automation: ['automat', 'sequence'], sequence: ['sequence', 'automat'], welcome: ['welcome', 'automat'],
      creator: ['creator', 'ugc'], creators: ['creator', 'ugc'], influencer: ['creator', 'ugc'], tiktok: ['tiktok', 'video', 'your own content', 'creator'], reels: ['video', 'your own content'], shorts: ['video', 'your own content'], organic: ['organic', 'your own content', 'reddit'], founder: ['founder', 'your own content'],
      viral: ['viral', 'referral', 'share'], referral: ['referral', 'invite', 'viral'], invite: ['invite', 'referral'], idea: ['idea', 'niche'], niche: ['niche', 'idea'], validate: ['valid', 'idea', 'fake funnel'], forum: ['reddit', 'forum'], community: ['reddit', 'community'], asa: ['apple', 'search ads'], search: ['search', 'seo'], google: ['google', 'seo'], backlinks: ['backlink', 'seo'], personalize: ['personali', 'know your users'], personalization: ['personali', 'know your users'], users: ['user'],
      write: ['writ', 'copy'], writing: ['writ', 'copy'], copy: ['copy', 'writ'], words: ['copy', 'phrases'], ai: ['ai wrote', 'human']
    };
    const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').trim();
    const picked = new Set();
    const read = new URLSearchParams(location.search);
    if (read.get('q')) input.value = read.get('q');
    (read.get('tag') || '').split(',').filter(Boolean).forEach((t) => picked.add(t));
    const hasTag = (card, t) => card.dataset.tags.split('|').includes(t);
    const match = (card, words) => {
      const q = card.dataset.q;
      if ([...picked].some((t) => !hasTag(card, t))) return false;
      return words.every((w) => [w, ...(SYN[w] || [])].some((a) => q.includes(a) || (w.length > 3 && w.endsWith('s') && q.includes(w.slice(0, -1)))));
    };
    const open = (yes) => { panel.classList.toggle('open', yes); toggle.setAttribute('aria-expanded', String(yes)); };
    const run = () => {
      const words = norm(input.value).split(/\s+/).filter(Boolean);
      let shown = 0;
      cards.forEach((c) => { const ok = match(c, words); c.hidden = !ok; if (ok) shown++; });
      const busy = words.length || picked.size;
      empties.forEach((e) => { e.hidden = !!busy; });
      chips.forEach((ch) => {
        const t = ch.dataset.tag;
        const on = picked.has(t);
        ch.setAttribute('aria-pressed', String(on));
        // A chip that would leave 0 skills fades out.
        ch.classList.toggle('dim', !on && !cards.some((c) => hasTag(c, t) && match(c, words)));
      });
      activeEl.textContent = '';
      picked.forEach((t) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = `${t} ×`;
        b.addEventListener('click', () => { picked.delete(t); run(); });
        activeEl.append(b);
      });
      toggle.textContent = picked.size ? `Filters ${picked.size}` : 'Filters';
      if (none) { none.hidden = shown > 0; $('b', none).textContent = input.value.trim() || [...picked].join(', '); }
      if (ask) ask.href = askBase + encodeURIComponent(input.value.trim());
      const url = new URLSearchParams();
      if (input.value.trim()) url.set('q', input.value.trim());
      if (picked.size) url.set('tag', [...picked].join(','));
      history.replaceState(null, '', location.pathname + (url.toString() ? `?${url}` : ''));
    };
    input.addEventListener('input', run);
    input.addEventListener('focus', () => open(true));
    toggle.addEventListener('click', () => open(!panel.classList.contains('open')));
    chips.forEach((ch) => ch.addEventListener('click', () => { const t = ch.dataset.tag; if (picked.has(t)) picked.delete(t); else picked.add(t); run(); }));
    // Fold the filters back when the reader leaves the bar without using them.
    document.addEventListener('click', (e) => { if (!box.contains(e.target) && !picked.size) open(false); });
    input.addEventListener('keydown', (e) => { if (e.key === 'Escape') { input.value = ''; picked.clear(); run(); open(false); input.blur(); } });
    if (picked.size) open(true);
    run();
  }
})();
