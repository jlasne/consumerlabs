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
      const data = Object.fromEntries(new FormData(form));
      btn.disabled = true;
      say('Opening…');
      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data)
        });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || !out.ok) throw new Error(out.error || 'That did not work. Try again in a minute.');
        say('');
        unlock();
        // Show what just opened.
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

  // ----- /experiments: smart filters -----
  // Search words, a topic, a builder, "with a number" and a sort, all compact.
  // Each topic option shows its count under the other filters. The state lives
  // in the URL, so a filtered list is a link.
  const bar = $('[data-filters]');
  if (bar) {
    const list = $('#xp-list .xlist');
    const rows = $$('.xrow', list);
    const q = $('input[name=q]', bar);
    const builder = $('select[name=builder]', bar);
    const sort = $('select[name=sort]', bar);
    const num = $('input[name=num]', bar);
    const topicSel = $('select[name=topic]', bar);
    const topicLabels = [...topicSel.options].map((o) => o.textContent);
    const shown = $('[data-shown]');
    const empty = $('[data-empty]');
    const clears = $$('[data-clear]');
    const original = rows.slice();

    const p0 = new URLSearchParams(location.search);
    q.value = p0.get('q') || '';
    topicSel.value = p0.get('topic') || '';
    builder.value = p0.get('builder') || '';
    sort.value = p0.get('sort') === 'new' ? 'new' : 'top';
    num.checked = p0.get('num') === '1';

    const matches = (r, ignoreTopic) => {
      const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const topic = topicSel.value;
      return (ignoreTopic || !topic || r.dataset.topic === topic)
        && (!builder.value || (builder.value === '@talks' ? r.dataset.src === 'talk' : r.dataset.builder === builder.value))
        && (!num.checked || r.dataset.num === '1')
        && words.every((w) => r.dataset.text.includes(w));
    };

    const apply = () => {
      // Sort: numbers first (as built) or newest first.
      const order = sort.value === 'new' ? original.slice().sort((x, y) => y.dataset.date.localeCompare(x.dataset.date)) : original;
      order.forEach((r) => list.append(r));
      let n = 0;
      for (const r of rows) {
        const ok = matches(r, false);
        r.hidden = !ok;
        if (ok) n++;
      }
      // Each topic option shows how many rows it would give with the other filters.
      [...topicSel.options].forEach((o, i) => {
        const count = rows.filter((r) => matches(r, true) && (!o.value || r.dataset.topic === o.value)).length;
        o.textContent = `${topicLabels[i]} (${count})`;
        o.disabled = count === 0 && o.value !== topicSel.value;
      });
      const topic = topicSel.value;
      const active = q.value.trim() || topic || builder.value || num.checked || sort.value === 'new';
      shown.textContent = `${n} of ${rows.length}`;
      empty.hidden = n > 0;
      clears.forEach((c) => { if (!c.closest('[data-empty]')) c.hidden = !active; });
      const p = new URLSearchParams();
      if (q.value.trim()) p.set('q', q.value.trim());
      if (topic) p.set('topic', topic);
      if (builder.value) p.set('builder', builder.value);
      if (num.checked) p.set('num', '1');
      if (sort.value === 'new') p.set('sort', 'new');
      const qs = p.toString();
      history.replaceState(null, '', location.pathname + (qs ? `?${qs}` : ''));
    };

    // The builder strip above the filters sets the same builder filter.
    const who = $$('[data-who] .wchip[data-builder]');
    const markWho = () => who.forEach((w) => w.classList.toggle('on', w.dataset.builder === builder.value));
    who.forEach((w) => w.addEventListener('click', () => {
      builder.value = builder.value === w.dataset.builder ? '' : w.dataset.builder;
      apply();
      markWho();
    }));
    markWho();

    q.addEventListener('input', apply);
    builder.addEventListener('change', () => { apply(); markWho(); });
    sort.addEventListener('change', apply);
    num.addEventListener('change', apply);
    topicSel.addEventListener('change', apply);
    clears.forEach((c) => c.addEventListener('click', () => {
      q.value = ''; topicSel.value = ''; builder.value = ''; num.checked = false; sort.value = 'top';
      apply();
      markWho();
    }));
    apply();
  }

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
})();
