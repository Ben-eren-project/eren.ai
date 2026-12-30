/* The wall of screens on the services page: arrows, dragging, and one screen in front at a time. */
(function () {
  var h = document.querySelector('.hx13'); if (!h) return;
  var A = [].slice.call(h.querySelectorAll('.sc1')), w = h.querySelector('.wall'), p = h.querySelector('.ctl p'), pv = h.querySelector('.pv'), nx = h.querySelector('.nx');
  var mid = 3, k = mid, x0 = null, moved = false;
  function set(n) {
    k = Math.max(0, Math.min(A.length - 1, n)); h.style.setProperty('--k', k - mid);
    A.forEach(function (a, i) { a.classList.toggle('on', i === k); a.tabIndex = Math.abs(i - k) < 2 ? 0 : -1; });
    if (p.children[0].textContent + p.children[1].textContent !== A[k].dataset.n + A[k].dataset.t) { p.children[0].textContent = A[k].dataset.n; p.children[1].textContent = A[k].dataset.t; }
    pv.disabled = k === 0; nx.disabled = k === A.length - 1;
  }
  pv.onclick = function () { set(k - 1); }; nx.onclick = function () { set(k + 1); };
  A.forEach(function (a, i) { a.addEventListener('focus', function () { if (a.matches(':focus-visible')) set(i); }); });
  w.addEventListener('pointerdown', function (e) { x0 = e.clientX; moved = false; });
  w.addEventListener('pointermove', function (e) { if (x0 === null) return; var d = e.clientX - x0; if (Math.abs(d) > 60) { moved = true; x0 = e.clientX; set(k + (d < 0 ? 1 : -1)); } });
  ['pointerup', 'pointercancel'].forEach(function (t) { addEventListener(t, function () { x0 = null; }); });
  w.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
  set(mid);
})();
