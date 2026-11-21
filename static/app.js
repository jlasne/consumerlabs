// consumer.labs: search, filters, signup and copy. No framework.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // ----- the database: search and filters -----
  const list = $('#xp-list');
  const q = $('#xp-q');
  if (list && q) {
    const PAGE = 40; // rows shown before "Show more"
    const rows = $$('.xp', list);
    const builder = $('[data-xp-builder]');
    const num = $('[data-xp-num]');
    const shown = $('.shown');
    const empty = $('[data-empty]');
    const more = $('[data-more]');
    const chips = $$('.chip');
    const bases = chips.map((c) => c.getAttribute('href'));
    let limit = PAGE;

    const params = new URLSearchParams(location.search);
    if (params.get('q')) q.value = params.get('q');
    if (builder && params.get('builder')) builder.value = params.get('builder').replace(/^@/, '').toLowerCase();
    if (num && params.get('num') === '1') num.checked = true;

    const apply = () => {
      const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const b = builder ? builder.value : '';
      const onlyNum = num && num.checked;
      const filtering = words.length > 0 || !!b || onlyNum;
      let n = 0;
      for (const r of rows) {
        const ok = (!b || r.dataset.builder === b)
          && (!onlyNum || r.dataset.num === '1')
          && words.every((w) => r.dataset.text.includes(w));
        if (ok) n++;
        // While browsing, show one page at a time. While filtering, show every match.
        r.hidden = !ok || (!filtering && n > limit);
      }
      if (shown) shown.textContent = `${n} of ${rows.length}`;
      if (empty) empty.hidden = n > 0;
      if (more) {
        const left = filtering ? 0 : Math.max(0, n - limit);
        more.hidden = left === 0;
        more.textContent = `Show ${Math.min(left, PAGE)} more`;
      }
      // Keep the search when moving between topics.
      const p = new URLSearchParams();
      if (q.value.trim()) p.set('q', q.value.trim());
      if (b) p.set('builder', b);
      if (onlyNum) p.set('num', '1');
      const qs = p.toString();
      chips.forEach((c, i) => c.setAttribute('href', bases[i] + (qs ? `?${qs}` : '')));
      history.replaceState(null, '', location.pathname + (qs ? `?${qs}` : '') + location.hash);
    };

    q.addEventListener('input', apply);
    if (builder) builder.addEventListener('change', apply);
    if (num) num.addEventListener('change', apply);
    if (more) more.addEventListener('click', () => { limit += PAGE; apply(); });

    // The handwritten hint fills the search.
    $$('[data-try]').forEach((btn) => btn.addEventListener('click', () => {
      q.value = btn.dataset.try;
      apply();
      q.focus();
    }));

    // "/" jumps to the search, like most databases.
    document.addEventListener('keydown', (e) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
      e.preventDefault();
      q.focus();
    });
    apply();
  }

  // Open the row named in the hash, like /#x-frederickjames-3
  const openHash = () => {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (el && el.tagName === 'DETAILS') {
      el.hidden = false;
      el.open = true;
    }
  };
  openHash();
  window.addEventListener('hashchange', openHash);

  // ----- newsletter -----
  const status = new URLSearchParams(location.search).get('status');
  $$('form.signup').forEach((form) => {
    const msg = $('.form-msg');
    const btn = $('button', form);
    const say = (text, cls = '') => {
      if (!msg) return;
      msg.textContent = text;
      msg.className = `form-msg ${cls}`;
    };
    if (status) say(status === 'ok' ? 'You are in. Check your inbox.' : 'That did not work. Try again in a minute.', status === 'ok' ? 'ok' : 'bad');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      btn.disabled = true;
      say('Adding you…');
      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data)
        });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || !out.ok) throw new Error(out.error || 'Try again in a minute.');
        say('You are in. The next issue lands in your inbox.', 'ok');
        form.reset();
      } catch (err) {
        say(err.message, 'bad');
      } finally {
        btn.disabled = false;
      }
    });
  });

  // ----- copy buttons -----
  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const el = $(btn.dataset.copy);
      try {
        await navigator.clipboard.writeText(el.textContent.trim());
        btn.textContent = 'Copied';
      } catch {
        getSelection().selectAllChildren(el);
        btn.textContent = 'Press ⌘C';
      }
      setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
    });
  });
})();
