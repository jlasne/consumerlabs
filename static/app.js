// consumer.labs: the marker, the reel, search, signup and copy. No framework.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ----- key numbers take the marker as their row scrolls into view -----
  const rowsAll = $$('.xp');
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
    rowsAll.forEach((r) => io.observe(r));
  } else {
    rowsAll.forEach((r) => r.classList.add('in'));
  }

  // ----- the result reel: one real result at a time -----
  const reel = $('[data-reel]');
  if (reel) {
    const items = JSON.parse($('[data-reel-items]', reel).textContent);
    const slide = $('.reel-slide', reel);
    const num = $('.reel-num', reel);
    const txt = $('.reel-txt', reel);
    const dots = $$('.reel-dots button', reel);
    let at = 0;
    let timer = 0;
    let paused = false;

    const show = (i) => {
      at = (i + items.length) % items.length;
      const it = items[at];
      slide.classList.add('out');
      setTimeout(() => {
        // A fresh node restarts the marker swipe.
        const s = document.createElement('span');
        s.className = 'swipe';
        s.style.setProperty('--k', it.k);
        s.textContent = it.key;
        num.replaceChildren(s);
        txt.innerHTML = it.html;
        dots.forEach((d, n) => (n === at ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
        slide.classList.remove('out');
      }, calm ? 0 : 180);
    };
    const play = () => {
      clearInterval(timer);
      if (calm || items.length < 2) return;
      timer = setInterval(() => { if (!paused && !document.hidden && !reel.hidden) show(at + 1); }, 4200);
    };
    dots.forEach((d, n) => d.addEventListener('click', () => { show(n); play(); }));
    reel.addEventListener('mouseenter', () => { paused = true; });
    reel.addEventListener('mouseleave', () => { paused = false; });
    reel.addEventListener('focusin', () => { paused = true; });
    reel.addEventListener('focusout', () => { paused = false; });
    play();
  }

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

    // Cells whose matching words get the marker. Keep the clean HTML to restore.
    const cells = rows.map((r) => $$('.c-change, .c-result', r).map((el) => ({ el, html: el.innerHTML })));
    const escRe = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const paint = (el, re) => {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      for (const node of nodes) {
        const parts = node.nodeValue.split(re);
        if (parts.length < 2) continue;
        const frag = document.createDocumentFragment();
        parts.forEach((part, i) => {
          if (!part) return;
          if (i % 2) {
            const m = document.createElement('mark');
            m.className = 'hit';
            m.textContent = part;
            frag.append(m);
          } else frag.append(part);
        });
        node.replaceWith(frag);
      }
    };

    const params = new URLSearchParams(location.search);
    if (params.get('q')) q.value = params.get('q');
    if (builder && params.get('builder')) builder.value = params.get('builder').replace(/^@/, '').toLowerCase();
    if (num && params.get('num') === '1') num.checked = true;

    let lastWords = '';
    const apply = () => {
      const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const b = builder ? builder.value : '';
      const onlyNum = num && num.checked;
      const filtering = words.length > 0 || !!b || onlyNum;
      const hitRe = words.filter((w) => w.length > 1).length
        ? new RegExp(`(${words.filter((w) => w.length > 1).map(escRe).join('|')})`, 'gi')
        : null;
      const repaint = words.join(' ') !== lastWords;
      lastWords = words.join(' ');
      let n = 0;
      rows.forEach((r, i) => {
        const ok = (!b || r.dataset.builder === b)
          && (!onlyNum || r.dataset.num === '1')
          && words.every((w) => r.dataset.text.includes(w));
        if (ok) n++;
        // While browsing, show one page at a time. While filtering, show every match.
        r.hidden = !ok || (!filtering && n > limit);
        if (repaint) {
          for (const c of cells[i]) {
            c.el.innerHTML = c.html;
            if (ok && hitRe) paint(c.el, hitRe);
          }
        }
      });
      if (shown) shown.textContent = `${n} of ${rows.length}`;
      if (empty) empty.hidden = n > 0;
      if (more) {
        const left = filtering ? 0 : Math.max(0, n - limit);
        more.hidden = left === 0;
        more.textContent = `Show ${Math.min(left, PAGE)} more`;
      }
      // The reel steps aside while someone searches, so results sit under the box.
      if (reel) reel.hidden = filtering;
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
      el.classList.add('in');
    }
  };
  openHash();
  window.addEventListener('hashchange', openHash);

  // ----- newsletter -----
  const status = new URLSearchParams(location.search).get('status');
  $$('form.signup').forEach((form, n) => {
    const msg = $('.form-msg', form) || $('.form-msg', form.closest('section') || document);
    const btn = $('button', form);
    const say = (text, cls = '') => {
      if (!msg) return;
      msg.textContent = text;
      msg.className = `form-msg ${cls}`;
    };
    if (status && n === 0) say(status === 'ok' ? 'You are in. Check your inbox.' : 'That did not work. Try again in a minute.', status === 'ok' ? 'ok' : 'bad');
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
