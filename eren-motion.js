/* Wraps the arrow at the end of a button or link so it can nudge on hover. */
(function () {
  'use strict';
  var K = { '↗': ' up', '↓': ' dn' };
  document.querySelectorAll('a').forEach(function (a) {
    var w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT), t = null; while (w.nextNode()) if (w.currentNode.data.trim()) t = w.currentNode;
    var m = t && t.data.match(/^([\s\S]*?)([→↗↓])\s*$/); if (!m) return;
    var s = document.createElement('span'); s.className = 'mo-a' + (K[m[2]] || ''); s.setAttribute('aria-hidden', 'true'); s.textContent = m[2]; t.data = m[1]; t.after(s);
  });
})();
