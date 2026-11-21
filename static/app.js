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
        if (form.closest('.follow-gate')) {
          const next = $('#q2');
          if (next) next.focus();
        } else {
          // Hero signup leads to the AI. A lock-card signup stays where it is.
          const where = location.pathname === '/agents' ? 'steps' : form.closest('.locked') ? '' : location.pathname === '/' ? 'ask' : '';
          const target = where && document.getElementById(where);
          if (target) target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
        }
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

  // ----- the AI: ask, stream the answer, cite the lessons -----
  const thread = $('[data-thread]');
  const lessonsEl = $('#lessons-data');
  if (thread && lessonsEl) {
    const LESSONS = JSON.parse(lessonsEl.textContent);
    const answer = $('#answer');
    const forms = $$('form[data-ask]');
    const history = [];
    let busy = false;
    const asked = () => { try { return Number(localStorage.getItem('cl_asks') || 0); } catch { return 0; } };
    const countAsk = () => { try { localStorage.setItem('cl_asks', String(asked() + 1)); } catch {} };
    const isOpen = () => root.classList.contains('unlocked');

    const escHtml = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    // [3] or [3, 5] become numbered chips; the numbers follow citation order.
    const inline = (t, cited) => escHtml(t)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/\[(\d+(?:\s*,\s*\d+)*)\]/g, (m, list) => list.split(',').map((v) => {
        const n = Number(v.trim());
        if (!LESSONS[n - 1]) return '';
        if (!cited.includes(n)) cited.push(n);
        const i = cited.indexOf(n) + 1;
        return `<a class="cite" href="#src-${n}" aria-label="Source ${i}">${i}</a>`;
      }).join(''))
      // Keep a chip and the punctuation after it on the same line.
      .replace(/((?:<a class="cite"[^>]*>\d+<\/a>)+)([.,;:!?])/g, '<span class="nw">$1$2</span>');
    // Paragraphs and lists, bold and citations. Nothing else.
    const render = (text) => {
      const cited = [];
      const item = /^\s*(?:[-*•]|\d+[.)])\s+/;
      let html = '';
      let para = [];
      let list = null;
      const flushPara = () => { if (para.length) html += `<p>${inline(para.join(' '), cited)}</p>`; para = []; };
      const flushList = () => { if (list) html += `<${list.tag}>${list.items.map((t) => `<li>${inline(t, cited)}</li>`).join('')}</${list.tag}>`; list = null; };
      for (const line of text.trim().split('\n')) {
        if (!line.trim()) { flushPara(); flushList(); continue; }
        if (item.test(line)) {
          flushPara();
          const tag = /^\s*\d/.test(line) ? 'ol' : 'ul';
          if (!list || list.tag !== tag) { flushList(); list = { tag, items: [] }; }
          list.items.push(line.replace(item, ''));
        } else {
          flushList();
          para.push(line.trim());
        }
      }
      flushPara();
      flushList();
      return { html, cited };
    };
    const sources = (cited) => {
      if (!cited.length) return '';
      const cards = cited.map((n, i) => {
        const x = LESSONS[n - 1];
        const r = x.r || 'Result not shared';
        const at = x.k ? r.indexOf(x.k) : -1;
        const res = at < 0 ? escHtml(r) : `${escHtml(r.slice(0, at))}<mark>${escHtml(x.k)}</mark>${escHtml(r.slice(at + x.k.length))}`;
        return `<div class="srcard" id="src-${n}"><span class="srcard-n">${i + 1}</span><div><p class="srcard-c"><a href="/experiments/${escHtml(x.s)}">${escHtml(x.c)}</a></p><p class="srcard-r">${res}</p><p class="srcard-m">${escHtml(x.t)} · <a href="/${escHtml(x.h)}">@${escHtml(x.h)}</a> · ${escHtml(x.d)} · <a href="${escHtml(x.u)}" target="_blank" rel="noopener">see the post ↗</a></p></div></div>`;
      }).join('');
      return `<div class="sources"><p class="sources-h">Sources</p>${cards}</div>`;
    };

    const ask = async (question) => {
      if (busy || !question.trim()) return;
      // The first answer is free. Follow-ups open with an email.
      if (!isOpen() && asked() >= 1) {
        answer.hidden = false;
        $('.follow-gate', answer).scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });
        $('.follow-gate input[type=email]', answer).focus({ preventScroll: true });
        return;
      }
      busy = true;
      forms.forEach((f) => { $('button[type=submit]', f).disabled = true; });
      answer.hidden = false;
      const turn = document.createElement('div');
      turn.className = 'turn';
      turn.innerHTML = `<p class="q">${escHtml(question)}</p><div class="a"><div class="a-body"><p class="thinking">Reading the experiments<span>.</span><span>.</span><span>.</span></p></div></div>`;
      thread.append(turn);
      turn.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
      const body = $('.a-body', turn);
      history.push({ role: 'user', content: question });
      let text = '';
      try {
        const res = await fetch('/api/ask', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: history.slice(-6) })
        });
        if (!res.ok || !res.body) {
          const out = await res.json().catch(() => ({}));
          throw new Error(out.error || 'The AI is busy. Try again in a minute.');
        }
        const mode = res.headers.get('X-Answer-Mode');
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        let frame = 0;
        const paint = () => { frame = 0; body.innerHTML = render(text).html; };
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          text += dec.decode(value, { stream: true });
          if (!frame) frame = requestAnimationFrame(paint);
        }
        text += dec.decode();
        if (frame) cancelAnimationFrame(frame);
        const out = render(text);
        body.innerHTML = out.html + (mode === 'search' ? '<p class="mode">AI answers switch on soon. These are the closest experiments.</p>' : '');
        $('.a', turn).insertAdjacentHTML('beforeend', sources(out.cited));
        history.push({ role: 'assistant', content: text });
        countAsk();
      } catch (err) {
        history.pop();
        body.innerHTML = `<p class="bad">${escHtml(err.message)}</p>`;
      } finally {
        busy = false;
        forms.forEach((f) => { $('button[type=submit]', f).disabled = false; });
      }
    };

    forms.forEach((form) => {
      const box = $('textarea', form);
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = box.value;
        if (!q.trim()) return box.focus();
        box.value = '';
        ask(q);
      });
      // Enter sends, Shift+Enter adds a line.
      box.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
          e.preventDefault();
          form.requestSubmit();
        }
      });
    });
    $$('[data-q]').forEach((b) => b.addEventListener('click', () => ask(b.dataset.q)));
    $$('[data-starter]').forEach((b) => b.addEventListener('click', () => {
      const box = $('#q');
      box.value = b.dataset.starter;
      const at = box.value.indexOf(': ') + 2;
      box.focus();
      box.setSelectionRange(at, at);
    }));
    // /?q=... from a builder page asks right away.
    const pre = new URLSearchParams(location.search).get('q');
    if (pre) {
      window.history.replaceState(null, '', location.pathname + location.hash);
      ask(pre.slice(0, 1500));
    }
  }

  // ----- /experiments: search and keywords -----
  const search = $('[data-search]');
  if (search) {
    const items = $$('#xp-list .xrow');
    const empty = $('[data-empty]');
    const shown = $('[data-shown]');
    const keys = $$('[data-key]');
    const apply = () => {
      const q = search.value.trim().toLowerCase();
      const words = q.split(/\s+/).filter(Boolean);
      let n = 0;
      for (const el of items) {
        const ok = words.every((w) => el.dataset.text.includes(w));
        el.hidden = !ok;
        if (ok) n++;
      }
      if (empty) empty.hidden = n > 0;
      if (shown) shown.textContent = `${n} of ${items.length}`;
      keys.forEach((k) => k.setAttribute('aria-pressed', String(q === k.dataset.key)));
      history.replaceState(null, '', location.pathname + (q ? `?q=${encodeURIComponent(q)}` : ''));
    };
    search.addEventListener('input', apply);
    keys.forEach((k) => k.addEventListener('click', () => {
      search.value = search.value.trim().toLowerCase() === k.dataset.key ? '' : k.dataset.key;
      apply();
    }));
    const q0 = new URLSearchParams(location.search).get('q');
    if (q0) { search.value = q0; apply(); }
  }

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
