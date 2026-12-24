/* 12-15 21:0x 陳老闆：電腦版修正的總開關。
   只有「沒有觸控螢幕＋滑鼠操作（hover:hover 且 pointer:fine）」的電腦才算電腦；
   iPhone、Android、iPad 都有觸控，永遠不會進到這裡，手機的畫面與操作一行都不變。
   ① <html> 加上 wy-desk，電腦專用排版都寫成 html.wy-desk … 才生效
   ② 分享：電腦的系統分享視窗（Windows／Mac）常傳不出去 → 電腦上改成「下載圖片＋複製到剪貼簿」，提示可以直接貼到 LINE、臉書 */
(function () {
  var d = false;
  try { d = (navigator.maxTouchPoints || 0) === 0 && !('ontouchstart' in window) && matchMedia('(hover: hover) and (pointer: fine)').matches } catch (e) { d = false }
  window.WY_DESK = d;
  if (!d) return;
  document.documentElement.classList.add('wy-desk');
  function toast(t) {
    try {
      var x = document.createElement('div'); x.textContent = t;
      x.style.cssText = 'position:fixed;left:50%;bottom:14%;transform:translateX(-50%);z-index:2147483000;background:#1A2750;color:#FFE7B0;border:2px solid #D9B56A;border-radius:16px;padding:11px 20px;font:700 15px WYRound,"PingFang TC","Microsoft JhengHei",sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.35);max-width:86vw;text-align:center;pointer-events:none';
      document.body.appendChild(x); setTimeout(function () { x.remove() }, 3200);
    } catch (e) { }
  }
  function dl(f) {
    try { var a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name || 'WeiYang.jpg'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove() }, 1500) } catch (e) { }
  }
  async function copyImg(f) {
    try {
      if (!window.ClipboardItem || !navigator.clipboard || !navigator.clipboard.write) return false;
      var b = f;
      if (f.type !== 'image/png') { var bm = await createImageBitmap(f); var c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height; c.getContext('2d').drawImage(bm, 0, 0); b = await new Promise(function (r) { c.toBlob(r, 'image/png') }) }
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': b })]); return true;
    } catch (e) { return false }
  }
  async function copyText(t) { try { await navigator.clipboard.writeText(t); return true } catch (e) { return false } }
  /* ④ 12-15 21:3x 試玩回報（電腦：視窗抬頭的英文字被切掉、Logo 和郵票擠在一起）：中文版 Chrome（Windows／Mac）預設「最小字型 12px」，
     網站裡比 12px 小的字（例如抬頭英文 7.6px、各種小標籤 9～11px）都被瀏覽器強制放大到 12px，字變寬就撞到郵票、被切掉。
     手機不會這樣。偵測到電腦有最小字型限制時：把小於 12px 的字改成「12px＋等比例縮小（zoom）」，畫出來就是原本設計的大小，版面跟手機一樣。 */
  var MIN = 0;
  function detectMin() { try { var x = document.createElement('span'); x.style.cssText = 'position:absolute;left:-9999px;top:0;white-space:nowrap;font-size:6px;font-family:Arial'; x.textContent = 'MMMMMMMMMM'; var y = x.cloneNode(true); y.style.fontSize = '60px'; document.documentElement.appendChild(x); document.documentElement.appendChild(y); var r = x.getBoundingClientRect().width / (y.getBoundingClientRect().width / 10); x.remove(); y.remove(); if (r > 1.1) MIN = Math.round(6 * r) } catch (e) { } }
  function px(v) { var m = /^([\d.]+)px$/.exec(v || ''); return m ? +m[1] : 0 }
  function fixDecl(st) { var v = px(st.fontSize), mk = st.getPropertyValue('--wy-mf'); if (mk && v === MIN) return; if (mk && v > MIN) { st.removeProperty('--wy-mf'); st.removeProperty('zoom'); return } if (!v || v >= MIN) return; st.setProperty('--wy-mf', String(v)); st.setProperty('font-size', MIN + 'px', st.getPropertyPriority('font-size')); st.setProperty('zoom', String(+(v / MIN).toFixed(4))) }
  function fixRules(list) { for (var i = 0; i < list.length; i++) { var r = list[i]; try { if (r.style) fixDecl(r.style); if (r.cssRules) fixRules(r.cssRules) } catch (e) { } } }
  function fixSheets() { for (var i = 0; i < document.styleSheets.length; i++) { try { var sh = document.styleSheets[i], n = sh.cssRules.length; if (sh.__wyMf === n) continue; fixRules(sh.cssRules); sh.__wyMf = n } catch (e) { } } }
  function fixInline(root) { try { if (root.nodeType !== 1) return; if (root.style && root.style.fontSize) fixDecl(root.style); var q = root.querySelectorAll('[style*="font"]'); for (var i = 0; i < q.length; i++) fixDecl(q[i].style) } catch (e) { } }
  function startMin() {
    detectMin(); window.__wyMinFont = MIN; if (!MIN) return;
    document.documentElement.classList.add('wy-minfont');
    fixSheets(); fixInline(document.body);
    var t = 0; new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) { var m = ms[i]; if (m.type === 'attributes') fixInline(m.target); else for (var j = 0; j < m.addedNodes.length; j++) fixInline(m.addedNodes[j]) } clearTimeout(t); t = setTimeout(fixSheets, 30) }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['style'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startMin); else startMin();
  /* ③ 12-15 21:1x 試玩回報（電腦：出館後不管按什麼，人物一直自己走回館裡）：電腦用滑鼠「按住拖曳」走路，
     往下拖出館時滑鼠常拖到瀏覽器視窗外才放開 → 網頁收不到「放開」，網站以為還按著，人物一直走。
     手指不會離開螢幕外，所以手機沒有這問題。電腦上補三道保險，偵測到就替網站補送一次「取消按住」（pointercancel，不送 pointerup，避免被當成點一下地板）：
     a. 滑鼠在動但按鍵已經沒按著（buttons＝0）  b. 滑鼠離開視窗  c. 視窗失去焦點（切到別的程式）；方向鍵同理補送放開 */
  var downT = null, downId = 0, keys = {};
  function release(why) {
    if (!downT) return; var t = downT, id = downId; downT = null; window.__wyDeskRel = (window.__wyDeskRel || 0) + 1; window.__wyDeskRelWhy = why;
    var o = { pointerId: id, pointerType: 'mouse', isPrimary: true, bubbles: true, cancelable: true, button: 0, buttons: 0, clientX: lastX, clientY: lastY };
    try { if (t.hasPointerCapture && t.hasPointerCapture(id)) t.releasePointerCapture(id) } catch (e) { }
    try { t.dispatchEvent(new PointerEvent('pointercancel', o)) } catch (e) { }
    try { window.dispatchEvent(new PointerEvent('pointercancel', o)) } catch (e) { }
  }
  var lastX = 0, lastY = 0;
  addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') { downT = e.target; downId = e.pointerId; lastX = e.clientX; lastY = e.clientY } }, true);
  addEventListener('pointerup', function (e) { if (e.pointerType === 'mouse' && e.isTrusted) downT = null }, true);
  addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; lastX = e.clientX; lastY = e.clientY; if (downT && e.buttons === 0) release('buttons0') }, true);
  document.addEventListener('mouseleave', function () { release('leave') });
  addEventListener('mouseout', function (e) { if (!e.relatedTarget && !e.toElement) release('out') });
  addEventListener('blur', function () {
    release('blur');
    for (var k in keys) { try { window.dispatchEvent(new KeyboardEvent('keyup', { key: k, bubbles: true })) } catch (e) { } }
    keys = {};
  });
  addEventListener('keydown', function (e) { if (/^(Arrow(Up|Down|Left|Right)|[wasdWASD])$/.test(e.key)) keys[e.key] = 1 }, true);
  addEventListener('keyup', function (e) { delete keys[e.key] }, true);
  /* d. 進館、出館、換樓層的那一刻（畫面切換）：把滑鼠按住和方向鍵都歸零，要重新按才會走，避免切換前按著的動作帶到新畫面 */
  var lastScene = '';
  setInterval(function () { try { var g = window.__wyGame; if (!g) return; var k = (g.inside() ? 1 : 0) + ':' + (g.room() || 0) + ':' + (g.floor ? g.floor() : 0); if (lastScene && k !== lastScene) { release('scene'); for (var kk in keys) { try { window.dispatchEvent(new KeyboardEvent('keyup', { key: kk, bubbles: true })) } catch (e) { } } keys = {}; window.__wyDeskScene = (window.__wyDeskScene || 0) + 1 } lastScene = k } catch (e) { } }, 120);
  document.addEventListener('visibilitychange', function () { if (document.hidden) { release('hidden'); for (var k in keys) { try { window.dispatchEvent(new KeyboardEvent('keyup', { key: k, bubbles: true })) } catch (e) { } } keys = {} } });
  try {
    Object.defineProperty(navigator, 'canShare', { configurable: true, value: function (x) { return !!x } });
    Object.defineProperty(navigator, 'share', {
      configurable: true, value: async function (x) {
        x = x || {}; var fs = x.files || [];
        if (fs.length) { fs.forEach(dl); var ok = await copyImg(fs[0]); toast(ok ? 'Image downloaded and copied. Paste it into LINE or Facebook.' : 'Image downloaded. Share it on LINE or Facebook.'); window.__wyDeskShare = { files: fs.length, copied: ok }; return }
        var t = [x.text, x.url].filter(Boolean).join(' '); var ok2 = await copyText(t);
        toast(ok2 ? 'Link copied. Paste it to a friend.' : 'Copy this link to share: ' + (x.url || location.href)); window.__wyDeskShare = { text: 1, copied: ok2 };
      }
    });
  } catch (e) { }

  /* 12-15 22:4x 比賽標準（無障礙基本）：電腦用鍵盤 Tab 時看得到目前選到哪裡（滑鼠點不會出現框）；電腦開了「減少動態效果」時，介面動畫縮到幾乎瞬間 */
  var a11y = document.createElement('style'); a11y.textContent = 'html.wy-desk :focus-visible{outline:3px solid #C9A66B!important;outline-offset:2px!important;border-radius:6px}html.wy-desk :focus:not(:focus-visible){outline:none}@media (prefers-reduced-motion: reduce){html.wy-desk *,html.wy-desk *::before,html.wy-desk *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}'; (document.head || document.documentElement).appendChild(a11y);
  /* 鍵盤操作：按 Tab 時，把畫面上可以點的區塊（游標是手指的 div、span 等）也排進 Tab 順序；選到後按 Enter 或空白鍵＝點一下 */
  function tabPrep() { try { var L = document.querySelectorAll('div,span,li,img,label,i,b,small,p'); for (var i = 0; i < L.length; i++) { var e = L[i]; if (e.hasAttribute('tabindex') || !e.offsetParent) continue; var cs = getComputedStyle(e); if (cs.cursor !== 'pointer') continue; var p = e.parentElement; if (p && getComputedStyle(p).cursor === 'pointer' && p.hasAttribute('tabindex')) continue; e.setAttribute('tabindex', '0'); e.setAttribute('data-wy-tab', '1'); if (!e.hasAttribute('role')) e.setAttribute('role', 'button') } } catch (x) { } }
  document.addEventListener('keydown', function (e) { if (e.key === 'Tab') tabPrep(); else if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.getAttribute && e.target.getAttribute('data-wy-tab')) { e.preventDefault(); e.target.click() } }, true);
  /* 12-16 00:1x 電腦寬螢幕：知識島是直式舞台（1080×1350），左右空白原本是一片黑 → 換成德威陽風格的兩側背景（深藍星空＋金色細框＋淡金徽章），像刻意設計的書頁舞台。只在電腦、只在兩側空白夠寬時出現，舞台本身不動 */
  var mgCss = document.createElement('style'); mgCss.textContent = '.wyDeskSide{position:absolute;top:0;bottom:0;pointer-events:none;z-index:1;background:radial-gradient(1.2px 1.2px at 20% 30%,#ffe9a8cc,transparent),radial-gradient(1px 1px at 70% 12%,#ffffffaa,transparent),radial-gradient(1.4px 1.4px at 40% 78%,#ffe9a899,transparent),radial-gradient(1px 1px at 85% 60%,#ffffff88,transparent),radial-gradient(1.2px 1.2px at 12% 88%,#ffe9a877,transparent),radial-gradient(ellipse at 50% 45%,#14205a 0%,#0a1236 55%,#050a1e 100%);background-size:180px 220px,160px 200px,210px 240px,190px 170px,230px 260px,100% 100%}.wyDeskSide.l{left:0;box-shadow:inset -2px 0 0 #C9A66B,inset -10px 0 24px -12px #C9A66B88}.wyDeskSide.r{right:0;box-shadow:inset 2px 0 0 #C9A66B,inset 10px 0 24px -12px #C9A66B88}.wyDeskSide i{position:absolute;left:50%;top:50%;width:min(64%,220px);aspect-ratio:1;transform:translate(-50%,-50%);background:url(office-logo-512.png) center/contain no-repeat;opacity:.22}.wyDeskSide b{position:absolute;left:50%;bottom:28px;transform:translateX(-50%);white-space:nowrap;font:700 13px WYRound,"Noto Sans TC",sans-serif;letter-spacing:5px;color:#C9A66Bcc}'; (document.head || document.documentElement).appendChild(mgCss);
  function mgSides() { var M = document.getElementById('wyMagic'); if (!M) return; var W = innerWidth, H = innerHeight, VH = Math.round(1080 * H / W), ox = 0; if (window.__wyMgLand !== 0 && W > H * 1.05) { VH = 99999 } /* 12-16 電腦橫畫面：不加兩側 */ if (VH < 1350) { ox = (W - 1080 * (H / 1350)) / 2 } var L = M.querySelector(':scope>.wyDeskSide.l'), R = M.querySelector(':scope>.wyDeskSide.r'); if (ox < 60) { if (L) L.remove(); if (R) R.remove(); return } if (!L) { L = document.createElement('div'); L.className = 'wyDeskSide l'; L.innerHTML = '<i></i><b>WEI & YANG</b>'; M.appendChild(L) } if (!R) { R = document.createElement('div'); R.className = 'wyDeskSide r'; R.innerHTML = '<i></i><b>YES, WE DO!</b>'; M.appendChild(R) } L.style.width = R.style.width = Math.floor(ox) + 'px' }
  setInterval(mgSides, 500); addEventListener('resize', mgSides);
  var dlCss = document.createElement('style'); dlCss.textContent = 'img[data-wy-dl][src^="data:"],img[data-wy-dl][src^="blob:"]{cursor:pointer}'; (document.head || document.documentElement).appendChild(dlCss);
  /* ⑤ 12-15 21:4x 電腦版：「長按圖片」字樣改成電腦講法，點圖片直接下載（手機不跑） */
  var HINT = [['Press and hold the image to save or share', 'Click the image to download it'], ['Press and hold to save, or share to LINE or Instagram', 'Click the photo to download it, then share to LINE or Instagram']];
  /* 12-15 22:2x 電腦版用字：手機操作講法換成鍵盤滑鼠講法（只換畫面上的字，功能不變） */
  var DT = [['Joystick to walk · tap signs to interact', 'Arrow keys to walk · click signs to interact'], ['Use the joystick at bottom left, or tap the ground to walk there.', 'Use the arrow keys or WASD to walk (hold Shift to run), or click the ground to walk there.'], ['Drag with one finger to turn the view.', 'Drag with the mouse to turn the view.'], ['Joystick, tap to walk, turn the view', 'Arrow keys, click to walk, turn the view'], ['Swipe left or right to look around!', 'Drag left or right to look around!'], ['Swipe to look around the room!', 'Drag to look around the room!'], ['Swipe and Wei & Yang moves that way', 'Use the arrow keys or drag, and Wei & Yang moves that way'], ['Swipe to turn. Tap the item in front to view it', 'Drag or use the arrow keys to turn. Click the item in front to view it'], ['Swipe or use the arrow keys', 'Drag or use the arrow keys'], ['(saved on your device)', '(saved on this computer)'], ['Best on iPhone 11 or newer, or Android 11+ with 6GB RAM, using the latest Safari or Chrome.', 'On a computer, use the latest Chrome, Edge or Safari.']];
  var DX = [['Flick up', 'Drag up with the mouse'], ['Flick up!', 'Drag up!']];
  function deskTxt(v) { var t = v.trim(); for (var i = 0; i < DX.length; i++) if (t === DX[i][0]) return v.replace(DX[i][0], DX[i][1]); for (var j = 0; j < DT.length; j++) if (v.indexOf(DT[j][0]) >= 0) v = v.split(DT[j][0]).join(DT[j][1]); return v.replace(/\bTap\b/g, 'Click').replace(/\btap\b/g, 'click').replace(/\bTapping\b/g, 'Clicking').replace(/\bSwipe\b/g, 'Drag').replace(/\bswipe\b/g, 'drag') }
  function fixTxt(root) { try { var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, hit = []; while ((n = w.nextNode())) { var d0 = deskTxt(n.nodeValue); if (d0 !== n.nodeValue) n.nodeValue = d0; if (n.nodeValue.indexOf('ress and hold') < 0) continue; var v = n.nodeValue; for (var i = 0; i < HINT.length; i++) v = v.split(HINT[i][0]).join(HINT[i][1]); v = v.replace(/Press and hold/g, 'Click').replace(/press and hold/g, 'click'); if (v !== n.nodeValue) { n.nodeValue = v; hit.push(n.parentNode) } } hit.forEach(function (el) { var box = el; for (var k = 0; k < 3 && box.parentElement; k++) box = box.parentElement; box.querySelectorAll('img').forEach(function (im) { im.setAttribute('data-wy-dl', '1') }) }) } catch (e) { } }
  function dlImg(im) { var a = document.createElement('a'); a.href = im.currentSrc || im.src; a.download = 'YesWeDo-' + ((im.alt || 'image').replace(/[\\/:*?"<>|\s]/g, '')) + '.' + (/^data:image\/jpe?g/.test(a.href) ? 'jpg' : 'png'); document.body.appendChild(a); a.click(); a.remove(); toast('Image downloaded. Share it on LINE or Facebook.') }
  document.addEventListener('click', function (e) { var im = e.target && e.target.closest && e.target.closest('img[data-wy-dl]'); if (!im || !/^(data|blob):/.test(im.currentSrc || im.src || '')) return; e.preventDefault(); e.stopPropagation(); dlImg(im) }, true);
  var txMo = new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) { var m = ms[i]; if (m.type === 'characterData') { if (m.target.nodeValue && deskTxt(m.target.nodeValue) !== m.target.nodeValue || m.target.nodeValue && m.target.nodeValue.indexOf('ress and hold') >= 0) fixTxt(m.target.parentNode || document.body) } else for (var j = 0; j < m.addedNodes.length; j++) { var a = m.addedNodes[j]; if (a.nodeType === 1 || a.nodeType === 3) fixTxt(a.nodeType === 1 ? a : (a.parentNode || document.body)) } } });
  function txStart() { fixTxt(document.body); txMo.observe(document.body, { childList: true, subtree: true, characterData: true }) }
  if (document.body) txStart(); else document.addEventListener('DOMContentLoaded', txStart);
  /* 12-16 陳老闆選 A（比賽標準：大螢幕）：電腦螢幕寬度 2200 以上（例如 27 吋 Mac 2560×1440），介面按鈕、卡片、標示等比例放大，3D 畫面與知識島不動；跟著 3D 物件跑的提示加 data-wy3d 不放大（位置照原本算）。window.__wyZ＝放大倍數，手機與一般螢幕固定 1。手機不會執行到這裡（上方 if (!d) return） */
  (function () { var st = document.createElement('style'); st.id = 'wyBigUI'; function upd() { var k = Math.min(innerWidth / 1920, innerHeight / 1080); var on = innerWidth >= 2200 && k > 1.1; window.__wyZ = on ? +k.toFixed(3) : 1; st.textContent = on ? 'body>*:not(canvas):not(script):not(style):not(#wyMagic):not([data-wy3d]):not(#wyPrompt):not(#wyKnobTap):not(#wyQianTag):not(.wyGH):not(.wyGHCloud):not(.wyGT):not(.wyCH):not(.wyCHCloud){zoom:' + window.__wyZ + '}' : '' } function go() { if (!st.isConnected) document.head.appendChild(st); upd() } window.__wyZ = 1; if (document.head) go(); else document.addEventListener('DOMContentLoaded', go); addEventListener('resize', upd) })();
(function () { var st = document.createElement('style'); st.id = 'wyDeskCreator'; st.textContent = '@media (min-aspect-ratio:11/10) and (min-width:900px){#creator #wyC2{max-width:none;width:min(1240px,calc(100vw - 340px));margin:0 0 0 max(24px,calc((100vw - min(1240px,calc(100vw - 340px)))/2 - 140px));display:grid;grid-template-columns:minmax(0,1.1fr) minmax(400px,1fr);grid-template-rows:1fr auto auto auto auto auto auto 1fr;column-gap:22px;row-gap:10px;padding:3vh 0}#creator #wyC2>*{grid-column:2}#creator #wyC2>.wcStage{grid-column:1;grid-row:1/9;min-height:0;border-radius:22px}#creator #wyC2>.wcBrand{grid-row:2;padding:10px 14px}#creator #wyC2 .wcBrand img{width:40px;height:40px}#creator #wyC2 .wcBrand b{font-size:18px}#creator #wyC2 .wcBrand small{font-size:12px}#creator #wyC2>.wcPanel{grid-row:3;padding:12px 14px;gap:9px}#creator #wyC2>#startExplore{grid-row:4;cursor:pointer}#creator #wyC2>#wcLineGo{grid-row:5}#creator #wyC2>#wyTermsNote{grid-row:6}#creator #wyC2>#wyRestoreBtn{grid-row:7}#creator #wyC2 #lineExplore{cursor:pointer}/* 12-20：電腦版〔用 LINE 保存並開始〕放在主按鈕下面 */#creator #wyC2 .wcRow{min-height:40px;gap:10px}#creator #wyC2 .wcRow>label{flex-basis:52px;font-size:14px}#creator #wyC2 .wcChip{font-size:14.5px;padding:10px 0;cursor:pointer}#creator #wyC2 .wcSeg button{font-size:15px;padding:7px 14px;cursor:pointer}#creator #wcTab button{font-size:14.5px;padding:8px 0}#creator #wyC2 .wcDot{width:30px;height:30px;cursor:pointer}#creator #wyC2 .wcInd{font-size:15px;padding:10px 12px;cursor:pointer}#creator #wyC2 .wcTip{font-size:12px;left:auto;right:12px;top:10px}#creator #wyC2 .wcName{left:50%;right:auto;transform:translateX(-50%);width:min(420px,80%);bottom:14px}#creator #wyC2 .wcName input{font-size:18px;padding:9px 12px}#wyTermsNote{font-size:12px!important}body #wcSheet.show{align-items:center}body #wcSheet .wcCard{max-width:600px;border-radius:18px;padding:14px 14px 16px}body #wcSheet .wcGrid button{cursor:pointer;font-size:14px}}'; function go() { document.head.appendChild(st); try { window.dispatchEvent(new Event('resize')) } catch (e) {} } if (document.head) go(); else document.addEventListener('DOMContentLoaded', go) })(); /* 12-16 陳老闆：電腦版選角色改左右排版（只電腦） */
})();
