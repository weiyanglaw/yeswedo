// v542 德威陽號（12-02 定稿）：約 5 分鐘飛到訪客所在島的側上方表演一次（約 10 秒），點它 → 小卡 → 民視採訪 47 秒（要看完）→ 送德威陽電視台相框＋金色麥克風
// 室內、魔法律、開著視窗時不表演；按「等一下再看」後只留驚嘆號、不再飛過來；看完拿到禮物後不再表演
(function () {
  const LS = { get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v) } catch (e) { return d } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } } };
  const done = () => LS.get('wyBlimpGift', 0), later = () => LS.get('wyBlimpLater', 0);
  let T = null, B = null, cam = null, canvas = null, show = null, nextAt = 0;
  const busy = () => (window.wyIsPlaying && window.wyIsPlaying()) || window.__wyMagicOn || document.getElementById('wyBlimpOv') || document.body.classList.contains('wyl-open') || document.body.classList.contains('wyDomeOpen');
  const outdoor = () => { const G = window.__wyGame; return G && !(G.inside && G.inside()) };
  const CSS = `#wyBlimpOv{position:fixed;inset:0;z-index:2147482400;display:flex;align-items:center;justify-content:center;background:rgba(8,14,36,.62);font-family:WYRound,"Noto Sans TC",sans-serif}
#wyBlimpOv .card{width:min(330px,88vw);box-sizing:border-box;background:linear-gradient(#FFFDF6,#F6EBD2);border:3px solid #E8C46A;border-radius:22px;box-shadow:0 20px 50px rgba(0,0,0,.45);padding:18px 18px 20px;text-align:center;color:#1B2F6B;position:relative}
#wyBlimpOv .bar{display:flex;align-items:center;justify-content:center;gap:8px;background:#C8102E;color:#fff;border-radius:10px;padding:8px 10px;font-weight:900;font-size:20px}
#wyBlimpOv .bar b{background:#fff;color:#C8102E;border-radius:6px;padding:1px 8px;font-size:16px}
#wyBlimpOv p{font-weight:700;font-size:16.5px;margin:14px 0 10px;line-height:1.5}
#wyBlimpOv .gifts{display:flex;gap:10px;justify-content:center;margin:6px 0 14px}
#wyBlimpOv .gifts div{width:132px;background:#1B2F6B;border-radius:14px;padding:8px;color:#F7DFA0;font-weight:800;font-size:14.5px}
#wyBlimpOv .gifts img{width:112px;height:112px;object-fit:cover;border-radius:10px;display:block;margin:0 auto 6px;background:#0E1838}
#wyBlimpOv .btn{display:inline-block;border:2px solid #E2C27F;background:linear-gradient(#F2D488,#C9963C);color:#1A2750;font:900 18px WYRound,sans-serif;padding:10px 26px;border-radius:26px;margin:4px}
#wyBlimpOv .btn.g{background:#fff;color:#8A6424;border-color:#E6C27A;font-size:15px;padding:8px 18px}
#wyBlimpOv .vid{width:min(360px,94vw);background:#0B1430;border:3px solid #E8C46A;border-radius:18px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.5)}
#wyBlimpOv video{width:100%;display:block;background:#000}
#wyBlimpOv .pg{height:8px;background:#26345e}#wyBlimpOv .pg i{display:block;height:100%;width:0;background:linear-gradient(90deg,#F2D488,#E8B44A)}
#wyBlimpOv .tip{color:#F7DFA0;font-weight:700;font-size:15px;padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px}
#wyBlimpOv .tip button{border:1.5px solid #E8C46A;background:transparent;color:#F7DFA0;border-radius:14px;font:800 13px WYRound;padding:4px 10px}
#wyBlimpOv h2{margin:4px 0 2px;font-size:28px;color:#C8102E;font-weight:900}
#wyBlimpToast{position:fixed;left:50%;top:18%;transform:translateX(-50%);background:#1B2F6B;color:#F7DFA0;border:2px solid #E8C46A;border-radius:20px;padding:10px 18px;font:800 16px WYRound,sans-serif;z-index:2147482600;pointer-events:none}
#wyBlimpHint{position:fixed;left:50%;bottom:calc(150px + env(safe-area-inset-bottom));transform:translateX(-50%);background:rgba(11,20,48,.88);color:#F7DFA0;border:1.5px solid #E8C46A;border-radius:16px;padding:7px 14px;font:800 15px WYRound,sans-serif;z-index:9400;white-space:nowrap;pointer-events:none}body.wyModal #wyBlimpHint,body.gu-guide #wyBlimpHint,body.b4card #wyBlimpHint{opacity:0!important}`;
  const css = () => { if (!document.getElementById('wyBlimpCss')) { const s = document.createElement('style'); s.id = 'wyBlimpCss'; s.textContent = CSS; document.head.appendChild(s) } };
  const sfx = k => { try { window.wySfx && window.wySfx(k) } catch (e) { } };
  function toast(t) { const d = document.createElement('div'); d.id = 'wyBlimpToast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 1700) }
  function confetti() { const c = document.createElement('canvas'); c.style.cssText = 'position:fixed;inset:0;z-index:2147482700;pointer-events:none'; const W = c.width = innerWidth, H = c.height = innerHeight; document.body.appendChild(c); const x = c.getContext('2d'); const cols = ['#F2C14E', '#C8102E', '#2448A8', '#FFF4D0', '#E8B44A']; const P = []; for (let i = 0; i < 140; i++)P.push({ x: W / 2, y: H * .42, vx: (Math.random() - .5) * 14, vy: -Math.random() * 13 - 4, r: Math.random() * 3, s: 5 + Math.random() * 7, c: cols[i % 5] }); let n = 0; (function f() { x.clearRect(0, 0, W, H); for (const p of P) { p.vy += .35; p.x += p.vx; p.y += p.vy; p.r += .2; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore() } if (++n < 140) requestAnimationFrame(f); else c.remove() })() }
  function close() { const o = document.getElementById('wyBlimpOv'); if (o) o.remove() }
  function card() {
    css(); close(); endShow(); const o = document.createElement('div'); o.id = 'wyBlimpOv';
    o.innerHTML = `<div class="card"><div class="bar"><b>EXCLUSIVE</b>Attorney Pochun Lin on TV!</div><p>Watch Attorney Pochun Lin’s interview with Taiwan’s FTV news (47 s)<br>and get two keepsakes:</p><div class="gifts"><div><img src="gift-tvframe.jpg?v=542" alt="">Wei & Yang TV Frame</div><div><img src="gift-mic.jpg?v=542" alt="">Golden Microphone</div></div><span class="btn" data-a="w">Watch now</span><br><span class="btn g" data-a="l">Maybe later</span></div>`;
    document.body.appendChild(o); sfx('open');
    o.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'w') video(); else { LS.set('wyBlimpLater', 1); close() } });
  }
  function video() {
    close(); css(); const o = document.createElement('div'); o.id = 'wyBlimpOv';
    o.innerHTML = `<div class="vid"><div class="bar" style="border-radius:0"><b>EXCLUSIVE</b>Attorney Pochun Lin on TV!</div><video playsinline preload="auto" src="news-ftv.mp4?v=542"></video><div class="pg"><i></i></div><div class="tip"><span class="t">Finish watching to claim your gifts</span><button type="button">Close for now</button></div></div>`;
    document.body.appendChild(o); const v = o.querySelector('video'); let maxT = LS.get('wyBlimpT', 0);
    v.addEventListener('loadedmetadata', () => { if (maxT > 1 && maxT < v.duration - 1) v.currentTime = maxT });
    v.addEventListener('seeking', () => { if (v.currentTime > maxT + 1.2) { v.currentTime = maxT; toast('Watch to the end to claim your gifts') } }); v.addEventListener('timeupdate', () => { if (!v.seeking && v.currentTime <= maxT + 1.5) maxT = Math.max(maxT, v.currentTime); LS.set('wyBlimpT', maxT); o.querySelector('.pg i').style.width = (maxT / (v.duration || 47) * 100) + '%'; o.querySelector('.t').textContent = 'Finish watching to claim your gifts (' + Math.max(0, Math.ceil((v.duration || 47) - maxT)) + ' s left)' });
    const vis = () => { if (document.hidden) v.pause() }; document.addEventListener('visibilitychange', vis);
    v.addEventListener('ended', () => { document.removeEventListener('visibilitychange', vis); reward() });
    o.querySelector('.tip button').onclick = () => { v.pause(); document.removeEventListener('visibilitychange', vis); close(); toast('You can pick up where you left off next time') };
    v.play().catch(() => { v.controls = false; o.querySelector('.t').textContent = 'Tap the video to play'; v.onclick = () => v.play() });
  }
  function reward() {
    close(); css(); LS.set('wyBlimpGift', 1); try { B.userData.ex.visible = false } catch (e) { } try { window.wyGachaGift && window.wyGachaGift(['fr-tv', 'mic']) } catch (e) { }
    try { const S = window.wyIdCard && window.wyIdCard.cardData ? window.wyIdCard.cardData() : null; const n = window.wyGachaCount ? window.wyGachaCount() : 0; window.__wyTvTicker = [(S && S.name) || 'Lawlander', S ? `Visited ${S.done} islands` : null, localStorage.getItem('wyMgResult') ? 'Lawgic cleared' : null, n ? `${n} items collected` : null, 'YES, WE DO!'].filter(Boolean).join(' ▸ ') } catch (e) { }
    const o = document.createElement('div'); o.id = 'wyBlimpOv';
    o.innerHTML = `<div class="card"><h2>You got them!</h2><p style="margin:6px 0 10px">Thanks for watching Attorney Pochun Lin’s interview</p><div class="gifts"><div><img src="gift-tvframe.jpg?v=542" alt="">Wei & Yang TV Frame</div><div><img src="gift-mic.jpg?v=542" alt="">Golden Microphone</div></div><span class="btn" data-a="h" style="font-size:16px;padding:9px 16px">Hold it</span><span class="btn" data-a="p" style="font-size:16px;padding:9px 16px">Take a photo</span><br><span class="btn g" data-a="x">Close</span></div>`;
    document.body.appendChild(o); confetti(); sfx('shine');
    o.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; close(); if (b.dataset.a === 'h') { try { window.wyGachaEquip('mic') } catch (err) { } toast('Tap your character to broadcast a news flash') } else if (b.dataset.a === 'p') import('./wy-frame-me.en.js?v=944e').then(m => m.frameMe('fr-tv')) });
  }
  // ---------- 表演 ----------
  /* 12-15 22:5x 陳老闆：飛艇表演要「看得到」也「不碰屋頂」。原本先決定畫面右上方那條視線，再把高度硬拉到屋頂之上 → 鏡頭低、建築高時被拉出畫面外（只看到提示字、看不到飛艇）。
     改為：從畫面右上方開始、往旁邊和稍低的視線依序找（常常是海面、橋上方的天空），在幾個距離裡找第一個「整艘飛艇都在屋頂上方」的位置；一定落在視線上＝一定在畫面裡。每 0.25 秒算一次 */
  let spC = null, spT = 0;

  function spotNow() {
    const now = performance.now(); if (spC && now - spT < 250) return spC.clone();
    const a = window.__wyGame.actor(); const ap = a.getWorldPosition(new T.Vector3()); cam.updateMatrixWorld();
    const s0 = B.userData.s0 || (B.userData.s0 = B.scale.x); let best = null;
    const SX = [.28, .45, .1, .62, -.1, -.3], SY = [.72, .8, .6, .88, .95, .5]; outer: for (const sy of SY) for (const sx of SX) { const dn = new T.Vector3(sx, sy, .5).unproject(cam).sub(cam.position).normalize();
      for (const tt of [110, 90, 70, 55, 42, 32]) { const p = cam.position.clone().addScaledVector(dn, tt); if (p.y < ap.y + 5) continue; const sc = .42 * s0;/* 由遠往近找：遠處、建築後方的天空優先（停在建築前面看起來會像黏在屋頂、螢幕上） */ const ry = Math.atan2(cam.position.x - p.x, cam.position.z - p.z) - Math.PI / 2;
        const nd = window.wyBlimpNeed ? window.wyBlimpNeed(p.x, p.z, ry, sc) : ((window.wyRoofAt ? window.wyRoofAt(p.x, p.z, 9) : 0) + 6); if (p.y >= nd) { best = [p, sc]; break outer } } }
    if (!best) { spC = null; return null } /* 畫面裡找不到「看得到又不碰任何東西」的位置：這次不表演，晚一點再試（不會出現提示字卻看不到飛艇，也不會插進屋頂） */
    B.userData.showS = best[1]; B.parent.updateMatrixWorld(true); spC = B.parent.worldToLocal(best[0]); spT = now; return spC.clone();
  }
  function startShow() {
    const G = window.__wyGame; const a = G.actor(); if (!a || !B) return;
    const sp0 = spotNow(); if (!sp0) { nextAt = performance.now() + 20000; return } show = { t: 0, from: B.position.clone(), ry0: B.rotation.y, spot: sp0, state: 'in' }; B.userData.hold = 1; sfx('shine');
    let h = document.getElementById('wyBlimpHint'); if (!h) { css(); h = document.createElement('div'); h.id = 'wyBlimpHint'; document.body.appendChild(h) } h.textContent = 'The Wei & Yang blimp is here! Tap it';
  }
  function endShow() { if (!show) return; show.state = 'out'; show.t = 0; show.from = B.position.clone(); show.ry0 = B.rotation.y; const h = document.getElementById('wyBlimpHint'); if (h) h.remove() }
  const ease = u => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  /* v546 陳老闆：照知名遊戲做法，先爬高到沿路建築上方、水平飛、到了再降，不穿過建築 */
  let _p = null; function arc(from, to, e) { if (!_p) _p = new T.Vector3(); const R = window.wyRoofAt; let top = Math.max(from.y, to.y); if (R) for (let k = 0; k <= 8; k++) { const f = k / 8; top = Math.max(top, window.wyBlimpNeed ? window.wyBlimpNeed(from.x + (to.x - from.x) * f, from.z + (to.z - from.z) * f, null, B.userData.s0 || B.scale.x) : R(from.x + (to.x - from.x) * f, from.z + (to.z - from.z) * f, 10) + 8) } const h = e; _p.set(from.x + (to.x - from.x) * h, 0, from.z + (to.z - from.z) * h); const up = Math.min(1, e / .3), dn2 = Math.max(0, (e - .65) / .35); const yUp = from.y + (top - from.y) * ease(up); _p.y = e < .65 ? yUp : top + (to.y - top) * ease(dn2); return _p }
  const lerpA = (a, b, k) => a + ((((b - a) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI) * k;
  function tick(dt) {
    if (!B) return; const now = performance.now();
    if (!show) { if (!done() && !later() && now > nextAt && outdoor() && !busy() && B.visible !== false) { nextAt = now + 300000; startShow() } return }
    show.t += dt; if (show.state !== 'out') { const sp = spotNow(); if (sp) show.spot.lerp(sp, Math.min(1, dt * 2)) }
    if (show.state === 'in') { const u = Math.min(1, show.t / 3.2), e = ease(u); B.position.copy(arc(show.from, show.spot, e)); B.position.y += Math.sin(now / 500) * .3 * e; const cl = B.parent.worldToLocal(cam.position.clone()); const face = Math.atan2(cl.x - B.position.x, cl.z - B.position.z) - Math.PI / 2; B.rotation.y = lerpA(show.ry0, face, e); B.rotation.z = Math.sin(now / 650) * .04; B.scale.setScalar(B.userData.s0 + (B.userData.showS - B.userData.s0) * e); if (u >= 1) { show.state = 'hold'; show.t = 0 } }
    else if (show.state === 'hold') { B.position.y = show.spot.y + Math.sin(now / 500) * .3; const cl = B.parent.worldToLocal(cam.position.clone()); const face = Math.atan2(cl.x - B.position.x, cl.z - B.position.z) - Math.PI / 2; B.rotation.y = face; if (show.t > 10 || !outdoor() || busy()) endShow() }
    else { const u = Math.min(1, show.t / 3), e = ease(u); const O = B.userData.orbit; if (O) B.position.copy(arc(show.from, O, e)); B.rotation.y = lerpA(show.ry0, B.userData.orbitRy || 0, e); B.scale.setScalar(B.userData.showS + (B.userData.s0 - B.userData.showS) * e); if (u >= 1) { B.userData.hold = 0; show = null } }
  }
  // 點飛艇（任何時候都可以點；表演中最好點）
  let d0 = null; const ray = () => new T.Raycaster();
  function onUp(e) {
    if (!d0 || Math.hypot(e.clientX - d0[0], e.clientY - d0[1]) > 10 || performance.now() - d0[2] > 600) return; if (!B || done() || !outdoor() || busy()) return;
    const r = canvas.getBoundingClientRect(); const v = new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); const rc = ray(); rc.setFromCamera(v, cam);
    if (rc.intersectObject(B, true).length) { e.stopPropagation(); card() }
  }
  let tries = 0; const iv = setInterval(() => {
    tries++; const S = window.__wySky, M = window.__wyMain, G = window.__wyGame;
    if (S && S.blimp && M && G) {
      clearInterval(iv); T = M.THREE; B = S.blimp; cam = G.cams().camera; canvas = M.renderer.domElement; nextAt = performance.now() + 300000;
      if (done()) { const ex = B.userData.ex; if (ex) ex.visible = false }
      canvas.addEventListener('pointerdown', e => { d0 = [e.clientX, e.clientY, performance.now()] }, { passive: true }); canvas.addEventListener('pointerup', onUp);
      let lt = performance.now(); (function loop(t) { requestAnimationFrame(loop); const dt = Math.min(.25, (t - lt) / 1000); lt = t; try { tick(dt) } catch (err) { } })(lt);
      window.wyBlimp = { show: () => { nextAt = 0 }, card, reward };
    }
    if (tries > 240) clearInterval(iv);
  }, 1000);
})();
