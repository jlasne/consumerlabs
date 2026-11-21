// consumer.labs: filters, search, newsletter and request forms. No framework.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // ----- experiments filters -----
  const bar = $('[data-filters]');
  if (bar) {
    const rows = $$('#xp-list .xp');
    const q = $('input[name=q]', bar);
    const builder = $('select[name=builder]', bar);
    const num = $('input[name=num]', bar);
    const shown = $('.shown', bar);
    const empty = $('[data-empty]');
    const params = new URLSearchParams(location.search);
    if (params.get('q')) q.value = params.get('q');
    if (params.get('builder')) builder.value = params.get('builder').replace(/^@/, '').toLowerCase();
    if (params.get('num') === '1') num.checked = true;

    const apply = () => {
      const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const b = builder.value;
      let n = 0;
      for (const r of rows) {
        const ok = (!b || r.dataset.builder === b)
          && (!num.checked || r.dataset.num === '1')
          && words.every((w) => r.dataset.text.includes(w));
        r.hidden = !ok;
        if (ok) n++;
      }
      shown.textContent = `${n} of ${rows.length}`;
      if (empty) empty.hidden = n > 0;
      const p = new URLSearchParams();
      if (q.value.trim()) p.set('q', q.value.trim());
      if (b) p.set('builder', b);
      if (num.checked) p.set('num', '1');
      const qs = p.toString();
      history.replaceState(null, '', location.pathname + (qs ? `?${qs}` : '') + location.hash);
    };
    q.addEventListener('input', apply);
    builder.addEventListener('change', apply);
    num.addEventListener('change', apply);
    apply();
  }

  // Open the row named in the hash, like /experiments#x-frederickjames-3
  const openHash = () => {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (el && el.tagName === 'DETAILS') el.open = true;
  };
  openHash();
  window.addEventListener('hashchange', openHash);

  // ----- newsletter -----
  const status = new URLSearchParams(location.search).get('status');
  $$('form.signup').forEach((form) => {
    const msg = $('.form-msg', form);
    const btn = $('button', form);
    if (status && form.closest('#lab-notes')) {
      msg.textContent = status === 'ok' ? 'You are in. Check your inbox.' : 'That did not work. Try again in a minute.';
      msg.className = `form-msg ${status === 'ok' ? 'ok' : 'bad'}`;
    }
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      btn.disabled = true;
      msg.className = 'form-msg';
      msg.textContent = 'Adding you…';
      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data)
        });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || !out.ok) throw new Error(out.error || 'Try again in a minute.');
        msg.textContent = 'You are in. The next issue lands in your inbox.';
        msg.classList.add('ok');
        form.reset();
      } catch (err) {
        msg.textContent = err.message;
        msg.classList.add('bad');
      } finally {
        btn.disabled = false;
      }
    });
  });

  // ----- request a builder: opens a prefilled post on X -----
  $$('form.req').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('input', form);
      const handle = input.value.trim().replace(/^https?:\/\/(www\.)?(x|twitter)\.com\//i, '').replace(/^@/, '').split(/[/?\s]/)[0];
      if (!handle) return input.focus();
      const text = `@${form.dataset.to} add @${handle} to consumer.labs`;
      window.open(`https://x.com/intent/post?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      input.value = '';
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
