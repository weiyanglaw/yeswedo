// v565 YES:ZERO｜零之秘門：知識島專屬入口轉場（陳老闆 12-08 定案 V4＋光幕）
// 原則：島上原本的東西一個都不改；轉場用的光環、符文、「0」、光幕只在轉場那幾秒建立，用完就丟。
// 隧道用 2D 畫面畫（不佔顯示晶片），這時島已經卸掉，不跟知識島搶記憶體。
const CIRCLE = { x: 0, z: -106.8 };
const SEEN_KEY = 'wyZeroSeen';
export function setupZero(T, { scene, game }) {
  const RM = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches } catch (e) { return false } })();
  const cam = () => { try { return game.cams().camera } catch (e) { return null } };
  const seen = () => { try { return !!localStorage.getItem(SEEN_KEY) } catch (e) { return false } };
  const sm = v => v * v * (3 - 2 * v), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), seg = (t, a, b) => cl((t - a) / (b - a)), lerp = (a, b, t) => a + (b - a) * t;
  const cvT = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t };

  // ---------- 知識島入口：找拱門（不改它，只量位置） ----------
  let arch = null;
  const findArch = () => {
    if (arch) return arch; const F = scene.getObjectByName('wyKnowArch'); if (!F) return null;
    F.updateMatrixWorld(true); const W = (x, y, z) => F.localToWorld(new T.Vector3(x, y, z));
    // 拱門：寬 8.4、高 8，開口朝 F 的 +z（wy-know-build.js）
    const c = W(0, 4, .7), q = new T.Quaternion(); F.getWorldQuaternion(q);
    arch = { c, h: W(0, 8, .7).distanceTo(W(0, 0, .7)), w: W(4.2, 4, .7).distanceTo(c) * 2, q }; return arch
  };

  // ---------- 引導：哈姆太郎、指示牌、提示、腳印 ----------
  let ham = null, sign = null, guideRing = null, fp = null;
  const ensureGuide = () => {
    if (!ham && window.wyMakeChibi && window.wyStaffDef) { const d = window.wyStaffDef('哈姆太郎'); if (d) { try { ham = window.wyMakeChibi(d); ham.position.set(CIRCLE.x + 2.7, 0, CIRCLE.z + 1.3); ham.rotation.y = -.5; ham.userData.wyZero = 1; scene.add(ham) } catch (e) { ham = null } } }
    if (!sign) {
      const tx = cvT(512, 224, (g, w, h) => { g.fillStyle = '#F6ECD2'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8A6424'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = '#B8863A'; g.font = '700 30px "Noto Sans CJK TC","Noto Sans TC",sans-serif'; g.textAlign = 'center'; g.fillText('YES:ZERO｜零之秘門', w / 2, 62); g.fillStyle = '#1A2B4C'; g.font = '900 40px "Noto Serif CJK TC","Noto Serif TC",serif'; g.fillText('法律不是迷宮，', w / 2, 128); g.fillText('是一個圓。', w / 2, 180) });
      sign = new T.Group(); const wood = new T.MeshStandardMaterial({ color: '#7A4A1E', roughness: .8 });
      for (const sx of [-1.45, 1.45]) { const post = new T.Mesh(new T.CylinderGeometry(.1, .12, 2.9, 10), wood); post.position.set(sx, 1.45, 0); sign.add(post) }
      const board = new T.Mesh(new T.BoxGeometry(3.5, 1.55, .12), [wood, wood, wood, wood, new T.MeshStandardMaterial({ map: tx, roughness: .9 }), wood]); board.position.set(0, 2.55, 0); sign.add(board);
      sign.position.set(CIRCLE.x - 4.4, 0, CIRCLE.z + 1.4); sign.rotation.y = .3; sign.userData.wyZero = 1; scene.add(sign)
    }
    if (!guideRing) { guideRing = new T.Mesh(new T.RingGeometry(1.25, 1.42, 64), new T.MeshBasicMaterial({ color: '#FFE08A', transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false })); guideRing.rotation.x = -Math.PI / 2; guideRing.position.set(CIRCLE.x, .07, CIRCLE.z); guideRing.userData.wyZero = 1; scene.add(guideRing) }
    if (!fp) { const g = new T.CircleGeometry(.16, 14); const m = new T.MeshBasicMaterial({ color: '#FFE7A0', transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false }); fp = []; for (let k = 0; k < 6; k++) { const f = new T.Mesh(g, m); f.scale.set(1, 1.7, 1); f.rotation.x = -Math.PI / 2; f.visible = false; f.userData.wyZero = 1; scene.add(f); fp.push(f) } }
  };
  // 提示泡泡（畫面上的字，不佔顯示晶片）
  let bub = null, said = 0, bubT = 0, nearT = 0, lastNear = false;
  const say = (txt, ms = 4200) => {
    if (!bub) { bub = document.createElement('div'); bub.style.cssText = 'position:fixed;z-index:60;width:max-content;max-width:min(72vw,300px);background:#FFF8E8;border:3px solid #C9963C;border-radius:16px;padding:8px 12px 8px;font:700 15px/1.45 "Noto Sans CJK TC","Noto Sans TC","PingFang TC",sans-serif;color:#4A3420;box-shadow:0 3px 0 #8A6424;transform:translate(-50%,-100%);opacity:0;transition:opacity .25s;pointer-events:auto'; bub.onclick = () => { bub.style.opacity = '0'; bubT = 0 }; document.body.appendChild(bub) }
    bub.innerHTML = '<b style="display:inline-block;background:#1E8A9A;color:#fff;border-radius:9px;padding:0 7px;margin-right:6px;font-size:12px">哈姆太郎</b>' + txt; bub.style.opacity = '1'; bubT = performance.now() + ms
  };
  const placeBub = () => { if (!bub || !ham) return; const c = cam(); if (!c) return; const v = ham.getWorldPosition(new T.Vector3()); v.y += 2.6; v.project(c); if (v.z > 1) { bub.style.opacity = '0'; return } const bw = bub.offsetWidth || 200; bub.style.left = Math.max(bw / 2 + 8, Math.min(innerWidth - bw / 2 - 8, (v.x * .5 + .5) * innerWidth)) + 'px'; bub.style.top = ((-v.y * .5 + .5) * innerHeight) + 'px' };
  const ok = () => !busy && !window.__wyMagicOn && !(game.inside && game.inside()) && !document.getElementById('wyOp') && !document.getElementById('wyTalk');
  let lastT = performance.now();
  const guideTick = () => {
    requestAnimationFrame(guideTick);
    if (window.__wyIsleOff || window.__wyMagicOn) { if (bub) bub.style.opacity = '0'; return }
    const now = performance.now(), dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
    const A = game.actor && game.actor(); if (!A) return;
    const d = Math.hypot(A.position.x - CIRCLE.x, A.position.z - CIRCLE.z);
    if (d < 40) ensureGuide();
    if (guideRing) guideRing.material.opacity = d < 22 && ok() ? .35 + .35 * Math.sin(now * .004) : 0;
    if (ham) { ham.visible = d < 60; if (ham.visible && d < 14) { const face = Math.atan2(A.position.x - ham.position.x, A.position.z - ham.position.z); ham.rotation.y += (face - ham.rotation.y) * .08 } }
    // 提示：第一次靠近講一次；在附近 15 秒還沒踩再講一次；最多兩次。進過一次後只揮手不講話
    const near = d < 7 && d > 1.2 && ok();
    if (near && !seen() && said < 2) { if (!lastNear && said === 0) { say('要進知識島嗎？站上那個圓就可以！'); said = 1 } nearT += dt; if (said === 1 && nearT > 15) { say('就是地上那個發光的圓，站上去！'); said = 2 } } else if (!near) nearT = 0;
    lastNear = near;
    if (ham && ham.userData.chibi && near) { const k = Math.sin(now * .006); ham.position.y = Math.max(0, k) * .04 }
    if (fp) { const show = near && !seen() && bubT > now; fp.forEach((f, k) => { const u = (k + 1) / (fp.length + 1); f.visible = show; f.position.set(lerp(A.position.x, CIRCLE.x, u) + (k % 2 ? .18 : -.18), .06, lerp(A.position.z, CIRCLE.z, u)); f.rotation.z = -Math.atan2(CIRCLE.x - A.position.x, CIRCLE.z - A.position.z) }); if (show) fp[0].material.opacity = .45 + .35 * Math.sin(now * .008) }
    if (bub) { if (bubT && now > bubT) { bub.style.opacity = '0'; bubT = 0 } placeBub() }
  };
  requestAnimationFrame(guideTick);

  // ---------- 2D 幕：隧道、「0」進度、光圈張開 ----------
  const ICONS = (() => {
    const mk = f => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.translate(64, 64); g.scale(.5, .5); g.strokeStyle = '#FFE08A'; g.fillStyle = '#FFE08A'; g.shadowColor = '#FFC94D'; g.shadowBlur = 18; g.lineWidth = 10; g.lineCap = 'round'; g.lineJoin = 'round'; f(g); return c };
    const img = u => { const im = new Image(); im.src = u; return im };
    return [
      mk(g => { g.beginPath(); g.moveTo(0, -80); g.lineTo(0, 70); g.moveTo(-70, -50); g.lineTo(70, -50); g.moveTo(-40, 85); g.lineTo(40, 85); g.stroke(); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 70, -50); g.lineTo(s * 45, 10); g.moveTo(s * 70, -50); g.lineTo(s * 95, 10); g.stroke(); g.beginPath(); g.arc(s * 70, 10, 26, 0, Math.PI); g.fill() } g.beginPath(); g.arc(0, -85, 10, 0, 7); g.fill() }),
      img('wy-zero-seal.png'), img('wy-zero-scroll.png'),
      mk(g => { g.rotate(-.6); g.beginPath(); g.moveTo(0, 90); g.quadraticCurveTo(-55, 0, 0, -95); g.quadraticCurveTo(55, 0, 0, 90); g.globalAlpha = .85; g.fill(); g.globalAlpha = 1; g.strokeStyle = '#7a5a20'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 95); g.lineTo(0, -80); g.stroke() }),
      mk(g => { g.beginPath(); g.moveTo(-90, -60); g.quadraticCurveTo(-45, -80, 0, -60); g.quadraticCurveTo(45, -80, 90, -60); g.lineTo(90, 70); g.quadraticCurveTo(45, 50, 0, 70); g.quadraticCurveTo(-45, 50, -90, 70); g.closePath(); g.fill(); g.strokeStyle = '#7a5a20'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -60); g.lineTo(0, 70); g.stroke() }),
      mk(g => { g.beginPath(); g.arc(-45, 0, 38, 0, 7); g.stroke(); g.beginPath(); g.arc(-45, 0, 14, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-7, 0); g.lineTo(95, 0); g.moveTo(60, 0); g.lineTo(60, 30); g.moveTo(82, 0); g.lineTo(82, 24); g.stroke() })
    ]
  })();
  // 哈姆太郎剪影：外面（耳機、筆電）→ 裡面（巫師帽、魔法書）
  const sil = wiz => { const c = document.createElement('canvas'); c.width = 120; c.height = 170; const g = c.getContext('2d'); g.fillStyle = '#0B0B14'; g.beginPath(); g.ellipse(60, 120, 30, 42, 0, 0, 7); g.fill(); g.beginPath(); g.arc(60, 62, 30, 0, 7); g.fill();
    if (wiz) { g.fillStyle = '#3B2A7A'; g.beginPath(); g.moveTo(26, 46); g.lineTo(94, 46); g.lineTo(64, -2); g.closePath(); g.fill(); g.fillStyle = '#6B1F2E'; g.fillRect(36, 104, 48, 16) } else { g.strokeStyle = '#0B0B14'; g.lineWidth = 7; g.beginPath(); g.arc(60, 60, 35, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); g.fillRect(22, 54, 12, 18); g.fillRect(86, 54, 12, 18); g.fillStyle = '#9AA0AA'; g.fillRect(34, 108, 52, 6) } return c };
  const SIL = [sil(false), sil(true)];

  function makeCover(mode) {   // mode: 'in' 進知識島 / 'out' 回島上
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:2147482000;pointer-events:auto';
    const cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; el.appendChild(cv);
    const pr = Math.min(devicePixelRatio || 1, 1.5); let W = 0, H = 0; const fit = () => { W = innerWidth; H = innerHeight; cv.width = Math.round(W * pr); cv.height = Math.round(H * pr) }; fit();
    const g = cv.getContext('2d');
    const ui = document.createElement('div'); ui.style.cssText = 'position:absolute;right:12px;top:calc(env(safe-area-inset-top,0px) + 10px);display:flex;gap:8px'; el.appendChild(ui);
    const btn = (t, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.style.cssText = 'background:rgba(10,18,40,.72);color:#fff;border:1px solid #C9A66B;border-radius:20px;padding:6px 12px;font:600 14px "Noto Sans CJK TC",sans-serif'; b.onclick = e => { e.stopPropagation(); f(b) }; ui.appendChild(b); return b };
    const sOn = () => { try { return localStorage.getItem('wy-sound') !== 'off' } catch (e) { return true } };
    btn(sOn() ? '🔊' : '🔇', b => { const s = document.querySelector('.guSnd,[data-t="sound"],#guSnd'); if (s) s.click(); else try { localStorage.setItem('wy-sound', sOn() ? 'off' : 'on') } catch (e) { } b.textContent = sOn() ? '🔊' : '🔇' });
    let txt = null; if (mode === 'out') { txt = document.createElement('div'); txt.textContent = '該回去囉！'; txt.style.cssText = 'position:absolute;left:0;right:0;top:66%;text-align:center;color:#FFE7A0;font:900 22px "Noto Sans CJK TC",sans-serif;text-shadow:0 0 10px #FFC94D;opacity:0;transition:opacity .3s'; el.appendChild(txt); requestAnimationFrame(() => txt.style.opacity = '1') }
    // 星點、小物件
    let rs = 7; const rn = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
    const ST = []; for (let i = 0; i < (RM ? 0 : 200); i++) ST.push([rn() * 6.28, .15 + rn() * .9, rn(), rn() < .6]);
    const IC = []; for (let i = 0; i < (RM ? 0 : 12); i++) IC.push([i % 6, i / 12 * 6.28 + .6, i / 12, (i % 2 ? 1 : -1) * (1 + i % 3 * .4)]);
    const st = { p: 0, ready: false, open: -1, t0: performance.now(), dead: false, zoom: mode === 'in' ? 0 : 1, zx: .5, zy: .5, alpha: mode === 'in' ? 0 : 1 };
    const minT = mode === 'in' ? (seen() ? .9 : 1.7) : .6;
    let raf = 0; const draw = () => {
      if (st.dead) return; raf = requestAnimationFrame(draw);
      const t = (performance.now() - st.t0) / 1000; if (W !== innerWidth || H !== innerHeight) fit();
      g.setTransform(pr, 0, 0, pr, 0, 0); g.clearRect(0, 0, W, H);
      // 進度：還沒準備好就慢慢逼近 85%；準備好就畫滿
      const tgt = st.ready && t > minT ? 1 : .85 * (1 - Math.exp(-t / 1.6)); st.p += (tgt - st.p) * (st.ready ? .16 : .05); if (st.ready && t > minT && st.p > .995) st.p = 1;
      const cx = W * lerp(st.zx, .5, st.zoom), cy = H * lerp(st.zy, .44, st.zoom), R = Math.min(W, H) * .17;
      // 「0」放大吸進去：一開始從「0」在畫面上的位置長大，蓋滿整個畫面
      const big = Math.hypot(W, H);
      g.save(); g.globalAlpha = st.alpha;
      if (st.zoom < 1) { g.beginPath(); g.arc(cx, cy, lerp(R * .6, big, st.zoom * st.zoom), 0, 7); g.clip() }
      const bg = g.createRadialGradient(cx, cy, 0, cx, cy, big * .7); bg.addColorStop(0, '#1A2A55'); bg.addColorStop(.5, '#0B1430'); bg.addColorStop(1, '#050A18'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
      // 隧道星點
      for (const s of ST) { const z = (s[2] + t * .35) % 1, r = Math.pow(z, 2.2) * big * .62 * s[1] + R * .9; const x = cx + Math.cos(s[0] + t * .25) * r, y = cy + Math.sin(s[0] + t * .25) * r; g.fillStyle = s[3] ? 'rgba(255,230,160,' + (z * .9) + ')' : 'rgba(170,235,255,' + (z * .9) + ')'; g.fillRect(x, y, 1.2 + z * 2.4, 1.2 + z * 2.4) }
      // 金色魔法小物件：天平、印章、卷軸、羽毛筆、書、鑰匙
      for (const c of IC) { const z = (c[2] + t * .28) % 1; const r = R * 1.15 + Math.pow(z, 1.6) * big * .5; const a = c[1] + t * .2; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; const im = ICONS[c[0]]; if (!im || (im.complete === false)) continue; const sz = (16 + z * 54) * (c[0] === 2 ? 1.6 : 1); g.save(); g.globalAlpha = st.alpha * Math.min(1, z * 3) * (1 - Math.max(0, z - .85) / .15); g.translate(x, y); g.rotate(t * c[3]); const ar = (im.width || 1) / (im.height || 1); g.drawImage(im, -sz / 2, -sz / ar / 2, sz, sz / ar); g.restore() }
      // 中間的「0」：畫滿＝準備好了
      g.lineWidth = Math.max(6, R * .08); g.lineCap = 'round'; g.strokeStyle = 'rgba(255,231,160,.22)'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
      g.shadowColor = '#FFC94D'; g.shadowBlur = 18; g.strokeStyle = '#FFE7A0'; g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * st.p); g.stroke();
      g.fillStyle = '#FFE7A0'; g.font = '900 ' + Math.round(R * .95) + 'px "Noto Serif CJK TC","Noto Serif TC",serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('0', cx, cy + R * .05); g.shadowBlur = 0;
      // 哈姆太郎在光裡變身（進知識島時）
      if (mode === 'in' && !RM && !seen()) { const k = seg(t, .55, 1.25); if (k > 0) { const glow = Math.sin(k * Math.PI); const gg = g.createRadialGradient(cx, cy + R * 2.05, 0, cx, cy + R * 2.05, R * 1.1); gg.addColorStop(0, 'rgba(255,220,140,' + (.35 + glow * .55) + ')'); gg.addColorStop(1, 'rgba(255,220,140,0)'); g.fillStyle = gg; g.fillRect(cx - R * 1.2, cy + R * .9, R * 2.4, R * 2.4); const im = SIL[k < .5 ? 0 : 1]; const h = R * 1.35, w = h * im.width / im.height; g.globalAlpha = st.alpha * Math.min(1, k * 4); g.drawImage(im, cx - w / 2, cy + R * 1.35, w, h); g.globalAlpha = st.alpha } }
      g.restore();
      // 光圈張開：從「0」的中心挖開，露出底下的畫面
      if (st.open >= 0) { const k = sm(cl((performance.now() - st.open) / 650)); const rr = k * big * .75; g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(cx, cy, rr, 0, 7); g.fill(); g.restore(); g.save(); g.strokeStyle = '#FFE08A'; g.shadowColor = '#FFC94D'; g.shadowBlur = 24; g.lineWidth = 6 * (1 - k) + 1; g.globalAlpha = 1 - k; g.beginPath(); g.arc(cx, cy, rr, 0, 7); g.stroke(); g.restore(); if (k >= 1) api.remove() }
    };
    const api = {
      el, st,
      ready() { st.ready = true },
      // 圓畫滿才回傳（最多等 2.5 秒）
      full() { st.ready = true; return new Promise(r => { const t0 = performance.now(); const ck = () => { if (st.p >= 1 || st.dead || performance.now() - t0 > 2500) return r(); setTimeout(ck, 40) }; ck() }) },
      reveal() { if (txt) txt.style.opacity = '0'; ui.style.display = 'none'; if (RM) { el.style.transition = 'opacity 600ms ease-out'; el.style.opacity = '0'; setTimeout(() => api.remove(), 650); return } st.open = performance.now() },
      remove() { st.dead = true; cancelAnimationFrame(raf); try { el.remove() } catch (e) { } }
    };
    document.body.appendChild(el); draw();
    // 相容舊的淡出寫法
    el.__reveal = () => api.reveal(); el.__full = () => api.full(); el.__api = api;
    return api;
  }

  // ---------- 進知識島：法陣 → 「0」立起 → 穿過光幕 ----------
  let busy = false;
  function play(start) {
    if (busy) return; busy = true; window.__wyZeroLock = 1; window.__wyMagicBusy = 1; try { window.wyDoors && window.wyDoors.disarm && window.wyDoors.disarm('5') } catch (e) { } if (bub) bub.style.opacity = '0';
    const A = game.actor && game.actor(); const AR = findArch(); const first = !seen() && !RM;
    /* 陳老闆 12-08：從遠處點知識島 →「0」從天而降落在人物前方、立成光圈，走進去直接接隧道（不到門口） */
    if (A && Math.hypot(A.position.x - CIRCLE.x, A.position.z - CIRCLE.z) > 9) { farZero(A, start); return }
    const L = []; const keep = o => { o.userData.wyZero = 1; scene.add(o); L.push(o); return o };
    const p0 = A ? A.position.clone() : null; const face = AR && A ? Math.atan2(AR.c.x - CIRCLE.x, AR.c.z - CIRCLE.z) : 0; const r0 = A ? A.rotation.y : 0; const dr = Math.atan2(Math.sin(face - r0), Math.cos(face - r0));
    // 三圈光環
    const RG = [[1.95, 2.1], [1.32, 1.44], [.74, .84]].map(([a, b]) => { const m = keep(new T.Mesh(new T.RingGeometry(a, b, 72), new T.MeshBasicMaterial({ color: '#FFE08A', transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }))); m.rotation.x = -Math.PI / 2; m.position.set(CIRCLE.x, .08, CIRCLE.z); return m });
    // 符文＋起風（第一次才有）
    const RN = [], WN = 160; let WP = null, wd = null;
    if (first) {
      const sy = '⚖✦❖✧⚖✦❖✧'; for (let k = 0; k < 8; k++) { const tx = cvT(64, 64, (g, w, h) => { g.font = 'bold 46px serif'; g.fillStyle = '#FFE7A0'; g.shadowColor = '#FFC94D'; g.shadowBlur = 10; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(sy[k], 32, 34) }); const s = keep(new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 }))); s.scale.setScalar(.5); RN.push(s) }
      const pos = new Float32Array(WN * 3); wd = []; for (let i = 0; i < WN; i++) wd.push([Math.random() * 7, .5 + Math.random() * 2.2, Math.random() * 3, .6 + Math.random()]); const wg = new T.BufferGeometry(); wg.setAttribute('position', new T.BufferAttribute(pos, 3)); WP = keep(new T.Points(wg, new T.PointsMaterial({ color: '#FFE7A0', size: .08, transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: 0 })))
    }
    // 「0」
    const zT = cvT(256, 256, (g, w, h) => { g.translate(w / 2, h / 2); g.strokeStyle = '#FFE08A'; g.shadowColor = '#FFC94D'; g.shadowBlur = 16; g.lineWidth = 14; g.beginPath(); g.ellipse(0, 0, 74, 100, 0, 0, 7); g.stroke(); g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, 92, 118, 0, 0, 7); g.stroke() });
    const Z = keep(new T.Mesh(new T.PlaneGeometry(1.8, 1.8), new T.MeshBasicMaterial({ map: zT, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })));
    // 光幕：拱門裡像水面一樣的光（只在轉場時）
    let CUR = null, WAVE = null;
    if (AR) {
      const cT = cvT(256, 256, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h * .55, 4, w / 2, h * .55, w * .62); gr.addColorStop(0, 'rgba(255,246,214,.95)'); gr.addColorStop(.45, 'rgba(150,230,240,.55)'); gr.addColorStop(1, 'rgba(95,208,222,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, h); g.lineTo(0, h * .5); g.arc(w / 2, h * .5, w / 2, Math.PI, 0); g.lineTo(w, h); g.closePath(); g.fill() });
      CUR = keep(new T.Mesh(new T.PlaneGeometry(AR.w * .92, AR.h * .98), new T.MeshBasicMaterial({ map: cT, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })));
      CUR.position.copy(AR.c); CUR.quaternion.copy(AR.q);
      WAVE = keep(new T.Mesh(new T.RingGeometry(.9, 1.0, 64), new T.MeshBasicMaterial({ color: '#BFF6FF', transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })));
      WAVE.position.copy(AR.c); WAVE.quaternion.copy(AR.q); WAVE.translateZ(.02)
    }
    // 時間表（秒）：第一次約 3.6 秒到隧道；第二次以後約 2 秒
    const S = first ? 1 : .6; const SLOW = window.__wyZeroSlow || 1;
    const tWalk = .7 * S, tRing = [.45, 1.2].map(x => x * S), tRune = [1.0, 2.2], tZero = [first ? 1.7 : .7, first ? 2.7 : 1.5], tVoice = first ? 2.0 : .9, tCur = [first ? 2.2 : 1.0, first ? 3.0 : 1.6], tIn = first ? 3.0 : 1.6;
    let voiced = false, cover = null, skipped = false;
    const skipBtn = document.createElement('button'); skipBtn.type = 'button'; skipBtn.textContent = '跳過 ›'; skipBtn.style.cssText = 'position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 64px);z-index:61;background:rgba(10,18,40,.72);color:#fff;border:1px solid #C9A66B;border-radius:20px;padding:6px 13px;font:600 14px "Noto Sans CJK TC",sans-serif'; skipBtn.onclick = e => { e.stopPropagation(); skipped = true }; document.body.appendChild(skipBtn);
    const t0 = performance.now(); let tOff = 0;
    const cleanup = () => { for (const o of L) { try { scene.remove(o); o.geometry && o.geometry.dispose(); const m = o.material; if (m) { m.map && m.map.dispose(); m.dispose() } } catch (e) { } } L.length = 0 };
    const step = () => {
      let t = (performance.now() - t0) / 1000 / SLOW + tOff; if (window.__wyZeroT != null) t = window.__wyZeroT; /* 檢查用：指定時間點 */ if (skipped && t < tIn) { tOff += tIn - t; t = tIn; skipped = false }
      // 人物走到法陣中央、面向大門
      if (A && p0) { const k = sm(cl(t / tWalk)); A.position.x = lerp(p0.x, CIRCLE.x, k); A.position.z = lerp(p0.z, CIRCLE.z, k); A.rotation.y = r0 + dr * sm(cl(t / (tWalk * .8))) }
      RG.forEach((m, i) => { const on = seg(t, tRing[0] + i * .2 * S, tRing[0] + i * .2 * S + .25); m.material.opacity = on * (.75 + .25 * Math.sin(t * 10)) });
      if (first) {
        RN.forEach((s, k) => { const u = seg(t, tRune[0], tRune[1] + .3); const a = k / 8 * Math.PI * 2 + t * 2.2; s.position.set(CIRCLE.x + Math.cos(a) * 1.7, .25 + u * 2.4 + Math.sin(t * 3 + k) * .12, CIRCLE.z + Math.sin(a) * 1.7); s.material.opacity = cl((t - tRune[0]) * 3) * (1 - seg(t, tZero[1], tZero[1] + .4)) });
        if (WP) { WP.material.opacity = cl((t - tRune[0]) * 2) * (1 - seg(t, tZero[1], tZero[1] + .4)); const a = WP.geometry.attributes.position.array; for (let i = 0; i < WN; i++) { const d = wd[i], u = ((t - tRune[0]) * d[3] + d[2]) % 3 / 3, b = d[0] + t * 1.5; a[i * 3] = CIRCLE.x + Math.cos(b) * d[1]; a[i * 3 + 1] = u * 4.5; a[i * 3 + 2] = CIRCLE.z + Math.sin(b) * d[1] } WP.geometry.attributes.position.needsUpdate = true }
      }
      // 「0」從地上立起來，飄到拱門前
      if (!RM) { const zu = sm(seg(t, tZero[0], tZero[1])); Z.material.opacity = cl((t - tZero[0] + .1) * 4); const tgt = AR ? AR.c.clone() : new T.Vector3(CIRCLE.x, 3, CIRCLE.z - 4); if (AR) tgt.add(new T.Vector3(0, 0, 1.4).applyQuaternion(AR.q)); Z.position.set(lerp(CIRCLE.x, tgt.x, zu), lerp(.1, tgt.y, zu), lerp(CIRCLE.z, tgt.z, zu)); Z.rotation.set(lerp(-Math.PI / 2, 0, zu), lerp(0, face, zu), 0); Z.scale.setScalar(lerp(2.0, (AR ? AR.h * .55 : 3.5) / 1.8 * 1.8, zu) * (1 + .03 * Math.sin(t * 8))) }
      if (!voiced && t >= tVoice) { voiced = true; try { window.wyVoice ? window.wyVoice('yes') : (window.wySfx && window.wySfx('ding')) } catch (e) { } }
      // 光幕亮起、像水面一樣波動
      if (CUR) { const u = seg(t, tCur[0], tCur[1]); CUR.material.opacity = u * (.8 + .2 * Math.sin(t * 7)); CUR.scale.set(1 + .02 * Math.sin(t * 5), 1 + .02 * Math.cos(t * 6), 1); const w = ((t - tCur[0]) * .9) % 1; WAVE.material.opacity = u * (1 - w) * .9; WAVE.scale.setScalar(.5 + w * AR.w * .45) }
      // 穿過「0」：2D 幕從「0」在畫面上的位置張大，蓋滿畫面
      if (t >= tIn && !cover) {
        cover = makeCover('in'); const c = cam(); if (c && !RM) { const v = Z.getWorldPosition(new T.Vector3()).project(c); cover.st.zx = cl(v.x * .5 + .5, .1, .9); cover.st.zy = cl(-v.y * .5 + .5, .1, .9) }
        if (RM) { cover.st.zoom = 1; cover.el.style.opacity = '0'; cover.el.style.transition = 'opacity 700ms ease-in'; requestAnimationFrame(() => cover.el.style.opacity = '1') }
      }
      if (cover && !RM) { const k = seg(t, tIn, tIn + .55); cover.st.zoom = sm(k); cover.st.alpha = Math.min(1, k * 2.2) }
      const done = cover && t >= tIn + (RM ? .75 : .6);
      if (!done) { requestAnimationFrame(step); return }
      try { skipBtn.remove() } catch (e) { }
      cleanup(); busy = false; try { localStorage.setItem(SEEN_KEY, '1') } catch (e) { }
      window.__wyZeroCover = cover; window.__wyZeroLock = 0;
      start()
    };
    requestAnimationFrame(step)
  }
  // ---------- 各島傳送門（從遠處點建築）：道具落下 → 做出圓 → 走進去 → 以門為中心收起 → 目的地張開 → 走出來同時開門 ----------
  // 陳老闆 12-08 定案：城堡 YES:WE DO 事務所圓徽／訴訟 YES:TURN 法袍／醫療 YES:MYSTERY 醫病天平／家庭 YES:KEY 證物 07 鑰匙／企業 YES:CODE 有法度印章；每次 1.6 秒，可跳過
  const PT = { 0: ['wy-pt-logo.webp', '#C9A66B', 'ding', 'flip'], 1: ['wy-pt-robe.webp', '#E07B3C', 'spin', 'robe'], 2: ['wy-pt-balance.webp', '#2E9B74', 'shine', 'swing'], 3: ['wy-pt-key.webp', '#B0305A', 'open', 'turn'], 4: ['wy-pt-seal.webp', '#8A6FE0', 'pop', 'stamp'] };
  const TL = new T.TextureLoader(); const ptTex = {};
  const getTex = u => ptTex[u] || (ptTex[u] = (() => { const t = TL.load(u); t.colorSpace = T.SRGBColorSpace; return t })());
  const ringTex = col => cvT(256, 256, (g, w, h) => { g.translate(w / 2, h / 2); g.strokeStyle = col; g.shadowColor = col; g.shadowBlur = 22; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, 100, 0, 7); g.stroke(); g.strokeStyle = '#FFF4D6'; g.shadowBlur = 8; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 100, 0, 7); g.stroke() });
  // 畫面以某一點為中心，用島色圓形收起／張開（2D，不佔顯示晶片）
  function iris(col) {
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:2147481000;pointer-events:none'; document.body.appendChild(el);
    return { el, set(x, y, r) { el.style.background = `radial-gradient(circle at ${x}px ${y}px, transparent ${Math.max(0, r - 2)}px, #FFF4D6 ${r}px, ${col} ${r + 8}px)` }, remove() { try { el.remove() } catch (e) { } } }
  }
  let pbusy = false;
  function portal(i, d, target, done, setOpen) {
    const P = PT[i]; const A = game.actor && game.actor(); const C = cam();
    if (pbusy || !P || !A || !C || !target) { done(); return }
    pbusy = true; window.__wyZeroLock = 1;
    const L = []; const keep = o => { o.userData.wyZero = 1; scene.add(o); L.push(o); return o };
    const dir = new T.Vector3(target.x - A.position.x, 0, target.z - A.position.z); if (dir.lengthSq() < 1e-4) dir.set(0, 0, -1); dir.normalize();
    const toC = new T.Vector3(C.position.x - A.position.x, 0, C.position.z - A.position.z).normalize(); const sideV = new T.Vector3(-toC.z, 0, toC.x); const pos = A.position.clone().addScaledVector(sideV, 2.6).addScaledVector(toC, 1.2); const face = Math.atan2(pos.x - A.position.x, pos.z - A.position.z);
    const prop = keep(new T.Sprite(new T.SpriteMaterial({ map: getTex(P[0]), transparent: true, depthWrite: false })));
    const ring = keep(new T.Mesh(new T.PlaneGeometry(4.6, 4.6), new T.MeshBasicMaterial({ map: ringTex(P[1]), transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })));
    ring.position.copy(pos); ring.position.y = 2.4; ring.lookAt(C.position.x, 2.4, C.position.z);
    try { window.wySfx && window.wySfx(P[2]) } catch (e) { }
    let ir = null, phase = 0, t0 = performance.now(), skip = false, tele = 0;
    const skipBtn = document.createElement('button'); skipBtn.type = 'button'; skipBtn.textContent = '跳過 ›'; skipBtn.style.cssText = 'position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 64px);z-index:2147482001;background:rgba(10,18,40,.72);color:#fff;border:1px solid #C9A66B;border-radius:20px;padding:6px 13px;font:600 14px "Noto Sans CJK TC",sans-serif'; skipBtn.onclick = e => { e.stopPropagation(); skip = true }; document.body.appendChild(skipBtn);
    const scr = v => { const q = v.clone().project(cam()); return [(q.x * .5 + .5) * innerWidth, (-q.y * .5 + .5) * innerHeight] };
    const big = () => Math.hypot(innerWidth, innerHeight);
    const p0 = A.position.clone(), r0 = A.rotation.y, dr = Math.atan2(Math.sin(face - r0), Math.cos(face - r0));
    const finish = () => { try { skipBtn.remove() } catch (e) { } for (const o of L) { try { scene.remove(o); o.geometry && o.geometry.dispose(); o.material && (o.material.map && o.material.map !== ptTex[P[0]] && o.material.map.dispose(), o.material.dispose()) } catch (e) { } } L.length = 0; if (ir) ir.remove(); pbusy = false; window.__wyZeroLock = 0 };
    const teleport = () => { if (tele) return; tele = 1; A.position.set(target.x, A.position.y, target.z); const f2 = Math.atan2(d.center.x - target.x, d.center.z - target.z); A.rotation.y = f2; ring.position.set(target.x - Math.sin(f2) * .6, 2.4, target.z - Math.cos(f2) * .6); { const C2 = cam(); if (C2) ring.lookAt(C2.position.x, 2.4, C2.position.z) } prop.visible = false };
    const step = () => {
      let t = (performance.now() - t0) / 1000 / (window.__wyZeroSlow || 1); if (window.__wyZeroT != null) t = window.__wyZeroT; if (RM) t = Math.max(t, .75);
      if (skip && !tele) { if (!ir) ir = iris(P[1]); ir.set(innerWidth / 2, innerHeight / 2, 0); teleport(); try { setOpen(d, 1) } catch (e) { } finish(); done(); return }
      // 1. 道具從天落下（0～.35 秒）
      const fall = Math.min(1, t / .35), ef = 1 - Math.pow(1 - fall, 3);
      if (!tele) {
        prop.position.set(pos.x, lerp(14, 2.7, ef), pos.z); const sz = P[0].includes('balance') ? [5.3, 3.56] : P[0].includes('key') ? [4.2, 3.66] : P[0].includes('robe') ? [3.5, 4.14] : [3.8, 3.8]; let sx = sz[0], sy = sz[1];
        // 2. 招牌動作做出圓（.35～.75 秒）
        const a = seg(t, .35, .75);
        if (P[3] === 'robe') { sx *= Math.cos(a * Math.PI * 2) * (1 + .25 * Math.sin(a * Math.PI)); prop.material.rotation = 0 }
        else if (P[3] === 'turn') prop.material.rotation = -a * Math.PI * 2;
        else if (P[3] === 'swing') prop.material.rotation = Math.sin(a * Math.PI * 4) * .25 * (1 - a);
        else if (P[3] === 'stamp') { const k = a < .35 ? 1 + a * 1.2 : a < .5 ? 1.42 - (a - .35) * 4 : .82 + (a - .5) * .36; sx *= k; sy *= k }
        else if (P[3] === 'flip') sx *= Math.abs(Math.cos(a * Math.PI));
        prop.scale.set(Math.max(.02, Math.abs(sx)), sy, 1);
        ring.material.opacity = sm(a); ring.scale.setScalar(.3 + .7 * sm(a)); ring.rotation.z = t * 2;
        prop.material.opacity = 1 - seg(t, .7, .9);
        // 3. 人物走進圓（.75～1.0 秒）
        if (t > .1 && t < 1.0) { const k = sm(seg(t, .1, .35)); A.rotation.y = r0 + dr * k }
        if (t >= .75) { const k = sm(seg(t, .75, 1.0)); A.position.x = lerp(p0.x, pos.x, k); A.position.z = lerp(p0.z, pos.z, k) }
        // 4. 以門為中心收起（.95～1.2 秒）
        if (t >= .95) { if (!ir) ir = iris(P[1]); const [x, y] = scr(ring.position); ir.set(x, y, big() * (1 - sm(seg(t, .95, 1.2)))) }
        if (t >= 1.2) { teleport() }
      } else {
        // 5. 目的地張開，走出光圈同時大門打開（1.2～1.6 秒）
        const k = seg(t, 1.2, 1.55); const [x, y] = scr(ring.position); if (ir) ir.set(x, y, big() * sm(k));
        ring.material.opacity = 1 - sm(seg(t, 1.3, 1.6)); ring.scale.setScalar(1 + .3 * sm(seg(t, 1.3, 1.6)));
        try { setOpen(d, sm(seg(t, 1.2, 1.6))) } catch (e) { }
        if (t >= 1.6) { finish(); done(); return }
      }
      requestAnimationFrame(step)
    };
    requestAnimationFrame(step)
  }
  function farZero(A, start) {
    const C = cam(); const L = []; const keep = o => { o.userData.wyZero = 1; scene.add(o); L.push(o); return o };
    const dir = C ? new T.Vector3(C.position.x - A.position.x, 0, C.position.z - A.position.z) : new T.Vector3(0, 0, 1); dir.normalize();
    const side = new T.Vector3(-dir.z, 0, dir.x); const pos = A.position.clone().addScaledVector(side, 2.6).addScaledVector(dir, 1.4);
    const zT = cvT(256, 256, (g, w, h) => { g.translate(w / 2, h / 2); g.strokeStyle = '#FFE08A'; g.shadowColor = '#FFC94D'; g.shadowBlur = 16; g.lineWidth = 14; g.beginPath(); g.ellipse(0, 0, 74, 100, 0, 0, 7); g.stroke(); g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, 92, 118, 0, 0, 7); g.stroke() });
    const Z = keep(new T.Sprite(new T.SpriteMaterial({ map: zT, transparent: true, depthWrite: false, blending: T.AdditiveBlending })));
    const r0 = A.rotation.y, face = Math.atan2(pos.x - A.position.x, pos.z - A.position.z), dr = Math.atan2(Math.sin(face - r0), Math.cos(face - r0)), p0 = A.position.clone();
    let voiced = false, cover = null, skip = false; const t0 = performance.now();
    const skipBtn = document.createElement('button'); skipBtn.type = 'button'; skipBtn.textContent = '跳過 ›'; skipBtn.style.cssText = 'position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 64px);z-index:61;background:rgba(10,18,40,.72);color:#fff;border:1px solid #C9A66B;border-radius:20px;padding:6px 13px;font:600 14px "Noto Sans CJK TC",sans-serif'; skipBtn.onclick = e => { e.stopPropagation(); skip = true }; document.body.appendChild(skipBtn);
    const step = () => {
      let t = (performance.now() - t0) / 1000 / (window.__wyZeroSlow || 1); if (window.__wyZeroT != null) t = window.__wyZeroT; if (skip || RM) t = Math.max(t, 1.25);
      const fall = Math.min(1, t / .4), ef = 1 - Math.pow(1 - fall, 3); Z.position.set(pos.x, lerp(14, 3.3, ef), pos.z); const a = seg(t, .4, .8); Z.scale.set(lerp(2.0, 4.0, sm(a)), lerp(2.0, 4.8, sm(a)), 1); Z.material.rotation = Math.sin(t * 3) * .05;
      if (!voiced && t >= .45) { voiced = true; try { window.wyVoice ? window.wyVoice('yes') : (window.wySfx && window.wySfx('ding')) } catch (e) { } }
      if (t > .1) { const k = sm(seg(t, .1, .4)); A.rotation.y = r0 + dr * k }
      if (t >= .8) { const k = sm(seg(t, .8, 1.15)); A.position.x = lerp(p0.x, pos.x, k); A.position.z = lerp(p0.z, pos.z, k) }
      if (t >= 1.0 && !cover) { cover = makeCover('in'); const c2 = cam(); if (c2 && !RM) { const v = Z.getWorldPosition(new T.Vector3()).project(c2); cover.st.zx = cl(v.x * .5 + .5, .1, .9); cover.st.zy = cl(-v.y * .5 + .5, .1, .9) } if (RM) { cover.st.zoom = 1; cover.el.style.opacity = '0'; cover.el.style.transition = 'opacity 600ms ease-in'; requestAnimationFrame(() => cover.el.style.opacity = '1') } }
      if (cover && !RM) { const k = seg(t, 1.0, 1.55); cover.st.zoom = sm(k); cover.st.alpha = Math.min(1, k * 2.2) }
      if (!(cover && t >= 1.6)) { requestAnimationFrame(step); return }
      try { skipBtn.remove() } catch (e) { } for (const o of L) { try { scene.remove(o); o.material.map && o.material.map.dispose(); o.material.dispose() } catch (e) { } }
      busy = false; window.__wyZeroCover = cover; window.__wyZeroLock = 0; try { localStorage.setItem(SEEN_KEY, '1') } catch (e) { }
      start()
    };
    requestAnimationFrame(step)
  }
  window.wyZero = { play, makeCover, findArch, RM, portal };
  return window.wyZero
}
