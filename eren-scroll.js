/* Eren's scroll feel: the wheel glides to a stop, and each section comes in once as you reach it.
   The page tops are left alone, touch and keyboard scrolling stay the browser's own, and reduced motion turns it all off. */
(function () {
  'use strict';
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var qa = function (s, e) { return [].slice.call((e || document).querySelectorAll(s)); }, H = innerHeight;

  if ('IntersectionObserver' in window) {
    var bring = function (e) { e.classList.add('es-in'); setTimeout(function () { e.classList.remove('es-r', 'es-f', 'es-w', 'es-in'); e.style.removeProperty('--d'); whole(e); }, 1600); };
    /* the headline goes back to being one piece of text, exactly as it was */
    var whole = function (h) { var S = qa('.es-i', h); if (!S.length) return; S.forEach(function (x) { x.replaceWith(x.textContent); }); h.normalize(); };
    var shown = new IntersectionObserver(function (L) { L.forEach(function (x) { if (x.isIntersecting || x.boundingClientRect.top < 0) { shown.unobserve(x.target); bring(x.target); } }); }, { rootMargin: '0px 0px -12% 0px' });
    var mark = function (e, c, d) { e.classList.add(c); if (d) e.style.setProperty('--d', d + 'ms'); shown.observe(e); };
    var words = function (h) {
      var w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), T = [], n = 0; while (w.nextNode()) T.push(w.currentNode);
      T.forEach(function (t) { var f = document.createDocumentFragment(); t.data.split(/(\s+)/).forEach(function (x) { if (!x.trim()) return f.append(x); var s = document.createElement('span'); s.className = 'es-i'; s.style.setProperty('--i', n++); s.textContent = x; f.append(s); }); t.replaceWith(f); });
    };
    /* walk down a section: headlines go word by word, rows of cards one after another, the rest as whole blocks */
    var walk = function (e, d) {
      if (/^(SCRIPT|STYLE|LINK|TEMPLATE|DIALOG|FORM)$/.test(e.tagName)) return;
      var r = e.getBoundingClientRect(); if (!r.height || r.top < H * .94 && r.bottom <= H) return;
      if (e.tagName === 'H2') { if (r.top >= H * .94) { words(e); mark(e, 'es-w'); } return; }
      var kids = [].slice.call(e.children).filter(function (k) { return k.getBoundingClientRect().height > 0; });
      if (r.top < H * .94 || e.querySelector('h2') && !e.matches('figure,article') || r.height > H * 1.15 && !e.matches('figure')) { if (d < 7) kids.forEach(function (k) { walk(k, d + 1); }); return; }
      if (e.closest('.guide-body') && !e.matches('figure,.growth-cta,svg')) return; /* reading pages: the text just stays put */
      if (e.matches('img,picture,video')) return mark(e, 'es-f');
      var row = kids.length > 1 && kids.length < 7 && kids.every(function (k) { return k.tagName === kids[0].tagName && k.getBoundingClientRect().height > 90; });
      if (row && !e.matches('figure')) return kids.forEach(function (k, i) { mark(k, 'es-r', Math.min(i, 4) * 80); });
      mark(e, 'es-r');
    };
    var top = document.querySelector('header'), home = top ? top.parentElement : document.querySelector('main');
    if (home) [].slice.call(home.children).filter(function (e) { return e !== top && e.tagName !== 'NAV' && e.tagName !== 'FOOTER' && !e.matches('.eh-band'); }).forEach(function (e) { walk(e, 0); });
    document.addEventListener('focusin', function (e) { if (!e.target.matches(':focus-visible')) return; var r = e.target.closest && e.target.closest('.es-r,.es-f,.es-w'); if (r && !r.classList.contains('es-in')) { shown.unobserve(r); r.classList.remove('es-r', 'es-f', 'es-w'); whole(r); } });
  }


  /* section to section: a new color comes up as a sheet over a section that moves a little slower */
  (function () {
    var top = document.querySelector('header'), home = top ? top.parentElement : document.querySelector('main'); if (!home) return;
    var S = [].slice.call(home.children).filter(function (e) { return e.offsetHeight > 40 && !/^(NAV|FOOTER|SCRIPT|STYLE|SPAN)$/.test(e.tagName); });
    var page = getComputedStyle(document.body).backgroundColor, clear = function (e) { return /^(transparent|rgba\(.*, 0\))$/.test(getComputedStyle(e).backgroundColor); }, bg = function (e) { return clear(e) ? page : getComputedStyle(e).backgroundColor; };
    var pairs = [];
    S.forEach(function (b, i) {
      var a = S[i - 1]; if (!a || b.matches('.eh-band')) return;
      var dark = a === top || a.matches('.eh-band'); if (!dark && bg(a) === bg(b) || /hidden|auto|scroll/.test(getComputedStyle(b).overflowY)) return;
      var lip = document.createElement('i'); lip.className = 'es-lip'; lip.setAttribute('aria-hidden', 'true'); lip.style.background = bg(b);
      if (clear(b)) b.style.backgroundColor = page; b.style.borderTopColor = 'transparent'; b.classList.add('es-over'); b.prepend(lip);
      pairs.push({ b: b, slow: dark ? S.slice(0, i) : a.offsetHeight >= H ? [a] : [] });
    });
    if (!pairs.length || !matchMedia('(pointer:fine)').matches) return;
    var tick = 0, draw = function () {
      tick = 0; var y = scrollY, h = innerHeight;
      pairs.forEach(function (p) {
        var at = p.b.getBoundingClientRect().top, gone = at < h && at > -40 ? Math.max(0, y - Math.max(0, y + at - h)) : 0, v = gone ? '0 ' + (gone * .18).toFixed(1) + 'px' : '';
        if (v !== p.v) { p.v = v; p.slow.forEach(function (e) { e.style.translate = v; }); }
      });
    };
    addEventListener('scroll', function () { if (!tick) tick = requestAnimationFrame(draw); }, { passive: true }); addEventListener('resize', draw); draw();
  })();

  if (matchMedia('(pointer:fine)').matches) {
    var to = 0, at = 0, on = false, last = 0, root = document.documentElement, stop = function () { on = false; };
    var inner = function (e, dy) { for (; e && e !== document.body && e !== root; e = e.parentElement) { if (e.localName === 'dialog') return true; if (e.scrollHeight > e.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(e).overflowY) && (dy > 0 ? e.scrollTop + e.clientHeight < e.scrollHeight - 1 : e.scrollTop > 0)) return true; } return false; };
    var step = function (t) {
      if (!on) return; var by = scrollY - at;
      if (Math.abs(by) > innerHeight / 2) return stop(); /* something else took the page elsewhere */
      if (Math.abs(by) > 2) at = scrollY; /* the page nudged itself, as when the menu shrinks: carry on from there */
      var d = Math.max(0, Math.min(50, t - last)); last = Math.max(last, t);
      var y = to + (at - to) * Math.exp(-d * .0052); at = Math.abs(to - y) < .6 ? to : y; scrollTo({ top: at, behavior: 'instant' });
      if (at === to) stop(); else requestAnimationFrame(step);
    };
    addEventListener('wheel', function (e) {
      if (e.ctrlKey || e.shiftKey || e.metaKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY) || document.querySelector('dialog[open]') || getComputedStyle(document.body).overflowY === 'hidden' || inner(e.target, e.deltaY)) return stop();
      e.preventDefault(); if (!on) to = at = scrollY;
      to = Math.max(0, Math.min(root.scrollHeight - innerHeight, to + e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1)));
      if (!on) { on = true; last = performance.now(); requestAnimationFrame(step); }
    }, { passive: false });
    ['keydown', 'pointerdown', 'touchstart'].forEach(function (k) { addEventListener(k, stop, { passive: true }); });
  }
})();
