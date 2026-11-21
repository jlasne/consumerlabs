// consumer.labs: the email lock, the marker and copy buttons. No framework.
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
        const target = document.getElementById(location.pathname === '/mcp' ? 'steps' : (form.closest('.locked') ? '' : 'lessons'));
        if (target) target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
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
