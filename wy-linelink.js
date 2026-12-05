// v532 全島「LINE @wylaw」一律可點：自動把畫面上的 LINE @wylaw 文字變成加好友連結（畫在圖片上的字除外）
(function () {
  if (window.__wyLineLink) return; window.__wyLineLink = 1;
  var URL = 'https://line.me/R/ti/p/@wylaw';
  var RE = /(LINE\s*[：:｜|]?\s*)?@wylaw/;
  var SKIP = { A: 1, SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, BUTTON: 1, SELECT: 1, OPTION: 1 };
  function ok(n) {
    if (!n.nodeValue || !RE.test(n.nodeValue)) return false;
    var p = n.parentNode;
    while (p && p !== document.body && p.nodeType === 1) { if (SKIP[p.nodeName] || p.isContentEditable || (p.dataset && p.dataset.wyline)) return false; p = p.parentNode }
    return true;
  }
  function wrap(n) {
    var m = n.nodeValue.match(RE); if (!m) return;
    var after = n.splitText(m.index); after.nodeValue = after.nodeValue.slice(m[0].length);
    var a = document.createElement('a'); a.href = URL; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.textContent = m[0]; a.dataset.wyline = '1';
    a.style.cssText = 'color:inherit;text-decoration:underline;text-underline-offset:2px;pointer-events:auto;cursor:pointer';
    a.addEventListener('click', function (e) { e.stopPropagation(); try { window.wyTrack && window.wyTrack('line_click', { where: (a.closest('[id]') || {}).id || '' }) } catch (x) { } });
    n.parentNode.insertBefore(a, after);
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { if (ok(root)) wrap(root); return }
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    if (root.textContent.indexOf('@wylaw') < 0) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), L = [];
    while (w.nextNode()) if (ok(w.currentNode)) L.push(w.currentNode);
    L.forEach(wrap);
  }
  var pend = new Set(), t = 0;
  function flush() { t = 0; var a = Array.from(pend); pend.clear(); a.forEach(function (x) { if (x && x.isConnected) walk(x) }) }
  var mo = new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) {
      var m = ms[i];
      if (m.type === 'characterData') { if (m.target.parentNode) pend.add(m.target.parentNode) }
      else m.addedNodes.forEach(function (x) { pend.add(x.nodeType === 3 ? x.parentNode : x) });
    }
    if (pend.size && !t) t = setTimeout(flush, 250);
  });
  function start() { walk(document.body); mo.observe(document.body, { childList: true, subtree: true, characterData: true }) }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
