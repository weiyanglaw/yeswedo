/* 12-17 10:1x 陳老闆：全站視窗規則照知名遊戲（動物森友會、薩爾達、寶可夢）：
   ① 前面有視窗開著，後面的東西（3D 畫面、搖桿、右上按鈕、其他泡泡）都點不到，要先關掉前面的視窗
   ② 一次只一個視窗：視窗開著時，點不到後面，所以不會再疊出第二個
   ③ 視窗裡的按鈕照各視窗原本的動作；按了就關（各視窗本身處理）
   做法：每 0.2 秒找一次畫面上「看得到、可以點、夠大」的視窗（佔畫面 12% 以上、在 3D 畫面上方）；
   有視窗時，手指點在視窗以外的地方，一律在最外層攔下（不傳到 3D 畫面、搖桿、按鈕），視窗裡面照常可以點、可以捲 */
(function () {
  if (window.__wyModal) return; window.__wyModal = 1;
  const HUD = '#joy,#wyJoyBase,.gu,.guRB,.guSnd,#wyIslePano,#wyAudDbg';
  let open = [], lastScan = 0;
  const vis = el => { const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .05 || cs.pointerEvents === 'none') return null; const r = el.getBoundingClientRect(); if (r.width < 40 || r.height < 40) return null; return r };
  const isWin = el => {
    if (!el || el.nodeType !== 1 || el.tagName === 'CANVAS' || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return false;
    if (el.id === 'wyAudDbg' || el.closest('#joy,#wyJoyBase,#wyFB')) return false;/* v928：角落同仁泡泡（含法律人格邀請）不算視窗 */
    const r = vis(el); if (!r) return false;
    const W = innerWidth, H = innerHeight, x0 = Math.max(0, r.left), y0 = Math.max(0, r.top), x1 = Math.min(W, r.right), y1 = Math.min(H, r.bottom);
    if (x1 <= x0 || y1 <= y0) return false;
    if ((x1 - x0) * (y1 - y0) < W * H * .12) return false;
    const cs = getComputedStyle(el); if (cs.position !== 'fixed' && cs.position !== 'absolute') return false;
    /* 要有內容或底色（透明、只是排版用的大框不算） */
    const bg = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || cs.backgroundImage !== 'none' || cs.backdropFilter && cs.backdropFilter !== 'none';
    const txt = (el.innerText || '').trim().length > 0;
    if (!bg && !txt) return false;
    if (!bg) { /* 沒底色：裡面要有一個夠大、有底色的子元素才算視窗 */ let ok = false; for (const c of el.children) { const cr = vis(c); if (!cr) continue; const cc = getComputedStyle(c); if ((cc.backgroundColor !== 'rgba(0, 0, 0, 0)' || cc.backgroundImage !== 'none') && cr.width * cr.height > W * H * .1) { ok = true; break } } if (!ok) return false }
    return true;
  };
  /* v928 12-20 陳老闆：視窗打開「之前」已經出現的角落同仁泡泡，視窗一打開就收起來（只在剛打開那一刻收一次；新泡泡照舊排隊） */
  let wasOpen = false;
  const cornerOff = now => { const had = wasOpen; wasOpen = now; if (had || !now) return; try { const fb = document.getElementById('wyFB'); if (fb && fb.classList.contains('on')) window.wyCornerHide && window.wyCornerHide() } catch (e) { } };
  setInterval(() => { const fb = document.getElementById('wyFB'); if (fb && fb.classList.contains('on')) scan() }, 250);
  const scan = () => {
    const now = performance.now(); if (now - lastScan < 200) return open; lastScan = now;
    const L = [];
    try {
      if (document.body.classList.contains('wy-opening')) { open = L; wasOpen = false; return L }
      const cr = document.getElementById('creator'); if (cr && vis(cr) && !cr.classList.contains('finished')) { open = L; wasOpen = false; return L }/* 選角、載入畫面不算 */
      const cand = document.querySelectorAll('body > *, body > * > *');
      for (const el of cand) { if (L.some(p => p.contains(el))) continue; if (isWin(el)) L.push(el) }
    } catch (e) { }
    open = L; cornerOff(L.length > 0); return L;
  };
  window.wyModalOpen = () => scan().length > 0; window.__wyModalList = () => scan().map(e => (e.id ? "#" + e.id : "") + "." + String(e.className).slice(0, 40) + ":" + (e.innerText || "").trim().slice(0, 20));
  const inside = t => { if (!t || !t.closest) return false; for (const w of open) if (w.contains(t)) return true; return false };
  /* 12-17 14:0x 陳老闆（律師履歷卡的叉叉點不到，亂按很久才關掉）：叉叉常常一半突出在視窗外面，點到外面那一半被當成「點視窗外」擋掉 → 關閉鍵一律放行；視窗外框旁 40px 內的按鈕也放行 */
  const isClose = t => { for (let n = t, k = 0; n && n.nodeType === 1 && k < 4; n = n.parentElement, k++) { const tx = (n.textContent || '').trim(); const al = (n.getAttribute('aria-label') || '') + ' ' + (n.getAttribute('title') || ''); const cl = String(n.className || '') + ' ' + (n.id || ''); if (/^[×✕✖xX]$/.test(tx) || /^✕/.test(tx) || /關閉|close/i.test(al) || /close|Close|(^|[\s_-])x($|[\s_-])|Cls|cls|Exit|exit/.test(cl)) return true } return false };
  const nearBtn = t => { const b = t && t.closest && t.closest('button,[role=button],a'); if (!b) return false; const r = b.getBoundingClientRect(); for (const w of open) { const q = w.getBoundingClientRect(); if (r.right > q.left - 40 && r.left < q.right + 40 && r.bottom > q.top - 40 && r.top < q.bottom + 40) return true } return false };
  const block = e => {
    if (!scan().length) return;
    const t = e.target;
    if (inside(t) || isClose(t) || nearBtn(t)) return;
    e.stopImmediatePropagation(); if (e.cancelable) e.preventDefault();
  };
  /* 掛在 document（不是 window）：window 上的「點一下開通聲音」（音效、背景音樂）先跑，視窗開著點外面也能開通聲音，只是不傳到後面的畫面 */
  for (const ev of ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'wheel']) document.addEventListener(ev, block, { capture: true, passive: false });
})();
