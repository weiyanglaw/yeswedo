// v565 YES:ZERO｜Gate Zero：知識島專屬入口轉場（陳老闆 12-08 定案 V4＋光幕）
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

  // ---------- 引導：Prince Hamlet、指示牌、提示、腳印 ----------
  let ham = null, sign = null, guideRing = null, fp = null;

  /* v566 Gate Zero門牌（陳老闆 12-09 參考圖定案）：米白大理石雙柱＋金底座柱頭、深藍金框波浪頂面板、金色事務所 Logo＋金字「Gate Zero」＋金線＋YES : ZERO、下吊深藍小旗（金色書本）；貼圖最大 512 */
  const makeSign = () => {
    const G = new T.Group();
    const marbleT = cvT(256, 256, (g, w, h) => { g.fillStyle = '#EEE6D8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1800; i++) { const v = 200 + Math.random() * 40 | 0; g.fillStyle = `rgba(${v},${v - 8},${v - 22},.25)`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2) }
      for (let k = 0; k < 7; k++) { g.strokeStyle = `rgba(190,160,110,${.25 + Math.random() * .25})`; g.lineWidth = .8 + Math.random() * 1.4; g.beginPath(); let x = Math.random() * w, y = 0; g.moveTo(x, y); while (y < h) { x += (Math.random() - .3) * 18; y += 10 + Math.random() * 14; g.lineTo(x, y) } g.stroke() } });
    marbleT.wrapS = marbleT.wrapT = T.RepeatWrapping; marbleT.repeat.set(.9, .9);
    const MAR = new T.MeshStandardMaterial({ map: marbleT, roughness: .35, metalness: 0 });
    const GLD = new T.MeshStandardMaterial({ color: '#E3BE66', roughness: .32, metalness: .45, emissive: '#5C3F0E', emissiveIntensity: .25 });
    const NAVY = '#16283F';
    const box = (w, h, d, y, m, x = 0, z = 0) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); G.add(o); return o };
    const PW = 4.4, PHt = 2.4, Y0 = 1.5, hs = 1.85, cc = .26;
    const outline = ins => { const sx = 1 - 2 * ins / PW, sy = 1 - 2 * ins / PHt, P = []; const q = (x, y) => P.push(new T.Vector2(x * sx, ins + y * sy));
      const R = [[PW / 2 - cc, 0], [PW / 2, cc], [PW / 2, hs - .15], [PW / 2 - .15, hs], [PW / 2 - .5, hs], [PW / 2 - .72, hs + .2]]; for (const [x, y] of R) q(x, y);
      for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI; q(.98 * Math.cos(a), hs + .2 + (PHt - hs - .2) * Math.sin(a)) }
      for (const [x, y] of R.slice().reverse()) q(-x, y); return P };
    const shp = ins => new T.Shape(outline(ins));
    const back = new T.Mesh(new T.ExtrudeGeometry(shp(0), { depth: .22, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelSegments: 2, curveSegments: 4 }), MAR); back.position.set(0, Y0, .05); G.add(back);
    const rim = new T.Mesh(new T.ExtrudeGeometry(shp(.13), { depth: .05, bevelEnabled: false }), GLD); rim.position.set(0, Y0, .3); G.add(rim);
    const fg = new T.ShapeGeometry(shp(.2), 4); fg.computeBoundingBox(); { const bb = fg.boundingBox, uv = fg.attributes.uv, ps = fg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (ps.getX(i) - bb.min.x) / (bb.max.x - bb.min.x), (ps.getY(i) - bb.min.y) / (bb.max.y - bb.min.y)) }
    const fb = fg.boundingBox, FW = fb.max.x - fb.min.x, FH = fb.max.y - fb.min.y, CW = 512, CH = Math.round(512 * FH / FW);
    const toC = v => [(v.x - fb.min.x) / FW * CW, CH - (v.y - fb.min.y) / FH * CH];
    const drawFace = (g, w, h, logo) => { g.clearRect(0, 0, w, h); const path = ins => { const P = outline(ins); g.beginPath(); P.forEach((v, i) => { const [x, y] = toC(v); i ? g.lineTo(x, y) : g.moveTo(x, y) }); g.closePath() };
      path(.2); g.fillStyle = NAVY; g.fill(); const gr = g.createRadialGradient(w / 2, h * .45, 10, w / 2, h * .45, w * .6); gr.addColorStop(0, 'rgba(60,90,120,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fill();
      path(.27); g.strokeStyle = '#E3BE66'; g.lineWidth = 3; g.stroke();
      const gold = (y0, y1) => { const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, '#FFE9A8'); q.addColorStop(.55, '#E8BE5E'); q.addColorStop(1, '#B98A2E'); return q };
      if (logo) { const lh = h * .25, lw = lh * logo.width / logo.height; g.drawImage(logo, w / 2 - lw / 2, h * .06, lw, lh) }
      g.textAlign = 'center'; g.textBaseline = 'middle'; const ty = h * .53; g.font = '900 92px WYRound,"Noto Serif CJK TC","Noto Serif TC",serif';
      g.fillStyle = '#5A3C0C'; g.fillText('Gate Zero', w / 2 + 2, ty + 3); g.fillStyle = gold(ty - 46, ty + 46); g.fillText('Gate Zero', w / 2, ty);
      g.fillStyle = '#E3BE66'; g.fillRect(w * .17, h * .72, w * .66, 3);
      g.font = '700 30px WYRound,"Noto Serif CJK TC","Noto Serif TC",serif'; g.fillStyle = gold(h * .78, h * .9); if ('letterSpacing' in g) g.letterSpacing = '6px'; g.fillText('YES : ZERO', w / 2, h * .835) };
    const faceT = cvT(CW, CH, (g, w, h) => drawFace(g, w, h, null));
    { const im = new Image(); im.onload = () => { try { drawFace(faceT.image.getContext('2d'), CW, CH, im); faceT.needsUpdate = true } catch (e) { } }; im.src = 'wy-zero-logo.png?v=662' }
    const face = new T.Mesh(fg, new T.MeshStandardMaterial({ map: faceT, roughness: .55, transparent: true, emissive: '#ffffff', emissiveMap: faceT, emissiveIntensity: .18 })); face.position.set(0, Y0, .356); G.add(face);
    for (const sx of [-1, 1]) { const x = sx * (PW / 2 + .22);
      box(1.2, .12, 1.2, .06, GLD, x); box(1.0, .82, 1.0, .53, MAR, x); box(.84, .1, .84, .99, GLD, x); box(.6, 2.5, .6, 2.29, MAR, x);
      box(.84, .1, .84, 3.59, GLD, x); box(.92, .32, .92, 3.8, MAR, x); box(.8, .08, .8, 4.0, GLD, x); box(.86, .22, .86, 4.15, MAR, x) }
    box(1.0, .08, .1, Y0 - .02, GLD, 0, .2); for (const sx of [-.42, .42]) box(.08, .22, .1, Y0 - .1, GLD, sx, .2);
    const BWd = .78, BHt = 1.0, bs = new T.Shape([new T.Vector2(-BWd / 2, 0), new T.Vector2(BWd / 2, 0), new T.Vector2(BWd / 2, -BHt + .3), new T.Vector2(0, -BHt), new T.Vector2(-BWd / 2, -BHt + .3)]);
    const bg = new T.ShapeGeometry(bs); { const uv = bg.attributes.uv, ps = bg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (ps.getX(i) + BWd / 2) / BWd, (ps.getY(i) + BHt) / BHt) }
    const banT = cvT(128, 164, (g, w, h) => { g.fillStyle = NAVY; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, h * .7); g.lineTo(w / 2, h); g.lineTo(0, h * .7); g.closePath(); g.fill();
      g.strokeStyle = '#E3BE66'; g.lineWidth = 6; g.beginPath(); g.moveTo(8, 4); g.lineTo(w - 8, 4); g.lineTo(w - 8, h * .69); g.lineTo(w / 2, h - 10); g.lineTo(8, h * .69); g.closePath(); g.stroke();
      const cx = w / 2, cy = h * .42; g.fillStyle = '#E8C46E'; g.strokeStyle = '#E8C46E'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(cx, cy + 14); g.quadraticCurveTo(cx - 16, cy + 4, cx - 34, cy + 10); g.lineTo(cx - 34, cy - 16); g.quadraticCurveTo(cx - 16, cy - 22, cx, cy - 12); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(cx, cy + 14); g.quadraticCurveTo(cx + 16, cy + 4, cx + 34, cy + 10); g.lineTo(cx + 34, cy - 16); g.quadraticCurveTo(cx + 16, cy - 22, cx, cy - 12); g.closePath(); g.fill();
      g.strokeStyle = NAVY; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy - 12); g.lineTo(cx, cy + 14); g.stroke();
      g.strokeStyle = '#E8C46E'; g.beginPath(); g.moveTo(cx - 38, cy + 18); g.quadraticCurveTo(cx - 16, cy + 10, cx, cy + 20); g.quadraticCurveTo(cx + 16, cy + 10, cx + 38, cy + 18); g.stroke() });
    const ban = new T.Mesh(bg, new T.MeshStandardMaterial({ map: banT, roughness: .7, side: T.DoubleSide, emissive: '#ffffff', emissiveMap: banT, emissiveIntensity: .15 })); ban.position.set(0, Y0 - .14, .2); G.add(ban);
    G.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true } });
    return G };
  const ensureGuide = () => {
    if (!ham && window.wyMakeChibi && window.wyStaffDef) { const d = window.wyStaffDef('Prince Hamlet'); if (d) { try { ham = window.__wyHamOne || (window.__wyHamOne = (window.wyMakeStaffLike ? window.wyMakeStaffLike('Prince Hamlet') : window.wyMakeChibi(d, { share: true })));/* 12-16 與 2F 模型工作室共用同一個Prince Hamlet（不多做一個人物） */ ham.position.set(CIRCLE.x + 2.7, 0, CIRCLE.z + 1.3); ham.rotation.y = -.5; ham.userData.wyZero = 1; scene.add(ham); try { window.__wyHamHome && window.__wyHamHome(ham) } catch (e) { } } catch (e) { ham = null } } }
    /* v567 陳老闆 12-09 16:15：拿掉門牌（其他島都沒有，島名立牌已寫「法律知識島」），入口跟其他島一致 */ if (false && !sign) { sign = makeSign(); sign.position.set(CIRCLE.x - 4.2, 0, CIRCLE.z + 4.2); sign.rotation.y = .15; sign.userData.wyZero = 1; scene.add(sign) }
    if (!guideRing) { guideRing = new T.Mesh(new T.RingGeometry(1.25, 1.42, 64), new T.MeshBasicMaterial({ color: '#FFE08A', transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false })); guideRing.rotation.x = -Math.PI / 2; guideRing.position.set(CIRCLE.x, .07, CIRCLE.z); guideRing.userData.wyZero = 1; scene.add(guideRing) }
    if (!fp) { const g = new T.CircleGeometry(.16, 14); const m = new T.MeshBasicMaterial({ color: '#FFE7A0', transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false }); fp = []; for (let k = 0; k < 6; k++) { const f = new T.Mesh(g, m); f.scale.set(1, 1.7, 1); f.rotation.x = -Math.PI / 2; f.visible = false; f.userData.wyZero = 1; scene.add(f); fp.push(f) } }
  };
  // 提示泡泡（畫面上的字，不佔顯示晶片）
  let bub = null, said = 0, bubT = 0, nearT = 0, lastNear = false;
  const say = (txt, ms = 4200) => {
    if (!bub) { bub = document.createElement('div'); bub.style.cssText = 'position:fixed;z-index:60;width:max-content;max-width:min(72vw,300px);background:#FFF8E8;border:3px solid #C9963C;border-radius:16px;padding:8px 12px 8px;font:700 15px/1.45 WYRound,"Noto Sans CJK TC","Noto Sans TC","PingFang TC",sans-serif;color:#4A3420;box-shadow:0 3px 0 #8A6424;transform:translate(-50%,-100%);opacity:0;transition:opacity .25s;pointer-events:auto'; bub.onclick = () => { bub.style.opacity = '0'; bubT = 0 }; bub.setAttribute('data-wy3d', ''); document.body.appendChild(bub) }
    bub.innerHTML = '<b style="display:inline-block;background:#1E8A9A;color:#fff;border-radius:9px;padding:0 7px;margin-right:6px;font-size:12px">Prince Hamlet</b>' + txt; bub.style.opacity = '1'; bubT = performance.now() + ms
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
    if (ham && ham.parent !== scene && !(game.inside && game.inside())) { scene.add(ham); ham.position.set(CIRCLE.x + 2.7, 0, CIRCLE.z + 1.3); ham.rotation.y = -.5; ham.visible = true; try { window.__wyHamHome && window.__wyHamHome(ham) } catch (e) { } }/* 12-16 從 2F 工作室回來：Prince Hamlet回知識島入口 */
    if (guideRing) guideRing.material.opacity = d < 22 && ok() ? .35 + .35 * Math.sin(now * .004) : 0;
    if (ham) { ham.visible = d < 60; if (ham.visible && d < 14) { const face = Math.atan2(A.position.x - ham.position.x, A.position.z - ham.position.z); ham.rotation.y += (face - ham.rotation.y) * .08 } }
    // 提示：第一次靠近講一次；在附近 15 秒還沒踩再講一次；最多兩次。進過一次後只揮手不講話
    const near = d < 7 && d > 1.2 && ok();
    if (near && !seen() && said < 2) { if (!lastNear && said === 0) { say('This is Gate Zero! Step onto the circle on the ground to enter Law Quest Island.'); said = 1 } nearT += dt; if (said === 1 && nearT > 15) { say('The glowing circle on the ground. Step on it!'); said = 2 } } else if (!near) nearT = 0;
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
  // Prince Hamlet剪影：外面（耳機、筆電）→ 裡面（巫師帽、魔法書）
  const sil = wiz => { const c = document.createElement('canvas'); c.width = 120; c.height = 170; const g = c.getContext('2d'); g.fillStyle = '#0B0B14'; g.beginPath(); g.ellipse(60, 120, 30, 42, 0, 0, 7); g.fill(); g.beginPath(); g.arc(60, 62, 30, 0, 7); g.fill();
    if (wiz) { g.fillStyle = '#3B2A7A'; g.beginPath(); g.moveTo(26, 46); g.lineTo(94, 46); g.lineTo(64, -2); g.closePath(); g.fill(); g.fillStyle = '#6B1F2E'; g.fillRect(36, 104, 48, 16) } else { g.strokeStyle = '#0B0B14'; g.lineWidth = 7; g.beginPath(); g.arc(60, 60, 35, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); g.fillRect(22, 54, 12, 18); g.fillRect(86, 54, 12, 18); g.fillStyle = '#9AA0AA'; g.fillRect(34, 108, 52, 6) } return c };
  const SIL = [sil(false), sil(true)];

  function makeCover(mode) {   // mode: 'in' 進知識島 / 'out' 回島上
    if (mode === 'in') { try { window.__wyBC && window.__wyBC('tunnel start') } catch (e) { } } /* 12-26 知識島計時 */
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:2147482000;pointer-events:auto';
    const cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; el.appendChild(cv);
    const pr = Math.min(devicePixelRatio || 1, 1.5); let W = 0, H = 0; const fit = () => { W = innerWidth; H = innerHeight; cv.width = Math.round(W * pr); cv.height = Math.round(H * pr) }; fit();
    const g = cv.getContext('2d');
    /* v567 陳老闆 12-09：門牌拿掉後，「Gate Zero」改在進門轉場中央出現（金字＋YES : ZERO），淡入淡出，不擋按鈕 */ if (mode === 'in') { try { const t = document.createElement('div'); t.style.cssText = 'position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;pointer-events:none;opacity:0;color:#F3D58A;text-shadow:0 2px 14px rgba(10,18,40,.85),0 0 2px #5A3C0C'; t.innerHTML = '<div style="font:700 clamp(34px,9vw,64px)/1.15 WYRound,\'Noto Serif TC\',\'Noto Serif CJK TC\',serif;letter-spacing:.18em">Gate Zero</div><div style="margin-top:8px;font:600 clamp(12px,3.2vw,16px)/1 WYRound,Georgia,serif;letter-spacing:.42em;color:#E3BE66">YES : ZERO</div>'; el.appendChild(t); if (t.animate) t.animate([{ opacity: 0, transform: 'translateY(-46%)' }, { opacity: 1, transform: 'translateY(-50%)', offset: .22 }, { opacity: 1, transform: 'translateY(-50%)', offset: .78 }, { opacity: 0, transform: 'translateY(-53%)' }], { duration: 2400, delay: 250, easing: 'ease-out', fill: 'forwards' }); else t.style.opacity = '1' } catch (e) { } }
    const ui = document.createElement('div'); ui.style.cssText = 'position:absolute;right:12px;top:calc(env(safe-area-inset-top,0px) + 10px);display:flex;gap:8px'; el.appendChild(ui);
    const btn = (t, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.style.cssText = 'background:rgba(10,18,40,.72);color:#fff;border:1px solid #C9A66B;border-radius:20px;padding:6px 12px;font:600 14px WYRound,"Noto Sans CJK TC",sans-serif'; b.onclick = e => { e.stopPropagation(); f(b) }; ui.appendChild(b); return b };
    const sOn = () => { try { return localStorage.getItem('wy-sound') !== 'off' } catch (e) { return true } };
    btn(sOn() ? '🔊' : '🔇', b => { const s = document.querySelector('.guSnd,[data-t="sound"],#guSnd'); if (s) s.click(); else try { localStorage.setItem('wy-sound', sOn() ? 'off' : 'on') } catch (e) { } b.textContent = sOn() ? '🔊' : '🔇' });
    let txt = null; if (mode === 'out') { txt = document.createElement('div'); txt.textContent = 'Time to head back!'; txt.style.cssText = 'position:absolute;left:0;right:0;top:66%;text-align:center;color:#FFE7A0;font:900 22px WYRound,"Noto Sans CJK TC",sans-serif;text-shadow:0 0 10px #FFC94D;opacity:0;transition:opacity .3s'; el.appendChild(txt); requestAnimationFrame(() => txt.style.opacity = '1') }
    // 星點、小物件
    let rs = 7; const rn = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
    const ST = []; for (let i = 0; i < (RM ? 0 : 200); i++) ST.push([rn() * 6.28, .15 + rn() * .9, rn(), rn() < .6]);
    const IC = []; for (let i = 0; i < (RM ? 0 : 12); i++) IC.push([i % 6, i / 12 * 6.28 + .6, i / 12, (i % 2 ? 1 : -1) * (1 + i % 3 * .4)]);
    const st = { p: 0, ready: false, open: -1, t0: performance.now(), dead: false, zoom: mode === 'in' ? 0 : 1, zx: .5, zy: .5, alpha: mode === 'in' ? 0 : 1 };
    const minT = mode === 'in' ? (seen() ? .9 : 1.7) : .6;
    let raf = 0, off = 0; const draw = () => {
      if (st.dead) return; /* m2 12-10：外層被直接拿掉（沒呼叫 remove）時，連續 20 格不在畫面上就自己停、放掉畫布（原本會一直畫、每關留下約 2.8MB） */ if (!el.isConnected) { if (++off > 20) { api.remove(); return } } else off = 0; raf = requestAnimationFrame(draw);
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
      g.fillStyle = '#FFE7A0'; g.font = '900 ' + Math.round(R * .95) + 'px WYRound,"Noto Serif CJK TC","Noto Serif TC",serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('0', cx, cy + R * .05); g.shadowBlur = 0;
      // Prince Hamlet在光裡變身（進知識島時）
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
      remove() { if (mode === 'in' && !st.dead) { try { window.__wyBC && window.__wyBC('tunnel end') } catch (e) { } } st.dead = true; cancelAnimationFrame(raf); try { el.remove() } catch (e) { } try { cv.width = cv.height = 0 } catch (e) { } }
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
      const sy = '⚖✦❖✧⚖✦❖✧'; for (let k = 0; k < 8; k++) { const tx = cvT(64, 64, (g, w, h) => { g.font = 'bold 46px WYRound,serif'; g.fillStyle = '#FFE7A0'; g.shadowColor = '#FFC94D'; g.shadowBlur = 10; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(sy[k], 32, 34) }); const s = keep(new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 }))); s.scale.setScalar(.5); RN.push(s) }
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
    const skipBtn = document.createElement('button'); skipBtn.type = 'button'; skipBtn.textContent = 'Skip ›'; skipBtn.style.cssText = 'position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 64px);z-index:61;background:rgba(10,18,40,.72);color:#fff;border:1px solid #C9A66B;border-radius:20px;padding:6px 13px;font:600 14px WYRound,"Noto Sans CJK TC",sans-serif'; skipBtn.onclick = e => { e.stopPropagation(); skipped = true };/* 12-17 陳老闆：進知識島的「0」轉場也不放跳過 */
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
  // 12-09 定案：城堡改「有法度印章蓋章→留下「有法度」紅章（12-09 更正）」、家庭改「鑰匙孔光門」、企業改「合約＋鋼筆簽名」（第 5 欄＝第二張圖）
  const PT = { 0: ['wy-pt-stamp.webp', '#C9A66B', 'tap', 'stampLogo', 'wy-pt-sealred.webp'] /* v567 陳老闆 12-09：蓋下去留下的是「有法度」紅章（12-03 定稿印面），不是金色圓徽 */, 1: ['wy-pt-robe.webp', '#E07B3C', 'spin', 'robe'], 2: ['wy-pt-balance.webp', '#2E9B74', 'shine', 'swing'], 3: ['wy-pt-key.webp?v=662', '#B0305A', 'tap', 'keyhole'], 4: ['wy-pt-contract.webp', '#8A6FE0', 'tap', 'sign', 'wy-pt-pen.webp'] };
  const TL = new T.TextureLoader(); const ptTex = {};
  const getTex = u => ptTex[u] || (ptTex[u] = (() => { const t = TL.load(u); t.colorSpace = T.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = T.LinearFilter; return t })()); /* v569 陳老闆 12-09：傳送動畫的圖用最省的方式放（不做縮小備份圖層，省約 1/4） */
  const ringTex = col => cvT(256, 256, (g, w, h) => { g.translate(w / 2, h / 2); g.strokeStyle = col; g.shadowColor = col; g.shadowBlur = 22; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, 100, 0, 7); g.stroke(); g.strokeStyle = '#FFF4D6'; g.shadowBlur = 8; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 100, 0, 7); g.stroke() });
  // 畫面以某一點為中心，用島色圓形收起／張開（2D，不佔顯示晶片）
  /* 12-16：Logo 圖先載好（iPhone 第一次用到才下載，圓收起時還沒出來） */ try { const pl = new Image(); pl.src = 'office-logo-256.png'; window.__wyLogoPre = pl } catch (e) { }
  function iris(col) {
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:2147481000;pointer-events:none'; el.setAttribute('data-wy3d', ''); document.body.appendChild(el);
    /* 10:1x 陳老闆核准：圓收到中間時，白點換成事務所 Logo 圓章（同島上名牌 .guEm 樣式：52px 白底、白邊＋金色外框、office-logo-256.png 41px）；圓收到最小停在正中，隨圓張開放大淡出 */
    const lg = document.createElement('div'); lg.style.cssText = 'position:fixed;left:0;top:0;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;background:#fff;border:3px solid #fff;box-sizing:border-box;box-shadow:0 0 0 3px #D9B56A,0 9px 14px #0004;display:grid;place-items:center;opacity:0;will-change:transform,opacity';
    lg.innerHTML = '<img src="office-logo-256.png" alt="" style="width:41px;height:41px;object-fit:contain">'; el.appendChild(lg);
    return { el, set(x, y, r) { el.style.background = `radial-gradient(circle at ${x}px ${y}px, transparent ${Math.max(0, r - 2)}px, #FFF4D6 ${r}px, ${col} ${r + 8}px)`; const op = r <= 90 ? 1 : Math.max(0, 1 - (r - 90) / 140), sc = 1 + Math.min(1, r / 420) * .35; lg.style.opacity = op.toFixed(3); const lx = Math.min(innerWidth - 44, Math.max(44, x)), ly = Math.min(innerHeight - 44, Math.max(44, y)); /* 12-16 陳老闆（醫療島沒看到 Logo）：門在畫面外或鏡頭後面時，圓心投影跑到畫面外，Logo 跟著出界 → Logo 一律夾在畫面內 */ lg.style.transform = `translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px) scale(${sc.toFixed(3)})` }, remove() { try { el.remove() } catch (e) { } } }
  }
  /* v567 陳老闆：道具大一點、誇張一點、好笑一點 → 落地壓扁回彈＋地上影子＋一小圈煙塵（影子、煙塵全島共用一份，只建一次） */
  let FX = null;
  const fx = () => { if (FX) return FX;
    const sh = new T.Mesh(new T.CircleGeometry(1, 24), new T.MeshBasicMaterial({ color: '#2A1E10', transparent: true, opacity: 0, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.renderOrder = 3; sh.visible = false; sh.userData.wyZero = 1; scene.add(sh);
    const dT = cvT(64, 64, (g, w, h) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 30); gr.addColorStop(0, 'rgba(255,246,226,.95)'); gr.addColorStop(.6, 'rgba(240,226,200,.45)'); gr.addColorStop(1, 'rgba(240,226,200,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h) });
    const N = 10, pos = new Float32Array(N * 3), geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    const dust = new T.Points(geo, new T.PointsMaterial({ map: dT, size: 1.6, transparent: true, opacity: 0, depthWrite: false, sizeAttenuation: true })); dust.frustumCulled = false; dust.visible = false; dust.userData.wyZero = 1; scene.add(dust);
    const dir = []; for (let k = 0; k < N; k++) { const a = k / N * Math.PI * 2 + (k % 2) * .3; dir.push([Math.cos(a), Math.sin(a), .6 + (k % 3) * .35]) }
    FX = { sh, dust, pos, dir, N, geo }; return FX };
  let pbusy = false; const OCCC = {}, occPrepOn = {}; let occEndFn = null; const occEnd = () => { try { occEndFn && occEndFn() } catch (e) { } };
  /* v567 陳老闆 12-09 定案：城堡＝有法度印章蓋章→地上留下「有法度」紅章→紅章立起成光圈（12-09 更正：不是金色圓徽）；家庭＝鑰匙半空轉一下「喀」→光長成鑰匙孔光門；企業＝合約落下→鋼筆簽名→光圈 */
  const SZ = { stampLogo: [2.3, 3.66, 1.2, 2.2], robe: [3.5, 4.14, 1.22, 2.9], swing: [5.3, 3.56, 1.12, 2.9], keyhole: [4.2, 3.66, 1.38, 2.9], sign: [3.9, 3.8, 1.2, 2.2] };
  const CUE = { stampLogo: [[.3, 'pop'], [.56, 'ding']], keyhole: [[.5, 'open'], [.6, 'shine']], sign: [[.3, 'pop'], [.5, 'tap'], [.78, 'ding']] };
  // 鑰匙孔光門（上圓下梯形）：只換貼圖，和圓形光圈同一張 256 畫布大小
  const keyholeTex = col => cvT(256, 256, (g) => { const P = () => { g.beginPath(); g.arc(128, 84, 56, 1.107, 2.034, true); g.lineTo(80, 236); g.lineTo(176, 236); g.closePath() };
    const gr = g.createLinearGradient(0, 28, 0, 236); gr.addColorStop(0, 'rgba(255,244,214,.6)'); gr.addColorStop(1, 'rgba(255,244,214,.22)');
    g.lineJoin = 'round'; g.shadowColor = col; g.shadowBlur = 22; P(); g.fillStyle = gr; g.fill(); g.strokeStyle = col; g.lineWidth = 12; P(); g.stroke(); g.strokeStyle = '#FFF4D6'; g.shadowBlur = 8; g.lineWidth = 4; P(); g.stroke() });
  // 合約簽名路徑（合約貼圖 512×499 的像素座標）：v567 陳老闆 12-09 核定改寫「Yes, We Do」鋼筆草寫；NaN＝抬筆換下一筆
  const SIG = [284.3,351.1,285,350,285.7,349.2,286.3,348.7,287,348.3,287.6,348.2,288.1,348.3,288.5,348.6,288.9,349.1,289.1,349.9,289.2,350.9,289.1,352.1,288.8,353.5,288.4,355.4,288.2,357.1,288.1,358.6,288.1,359.8,288.2,360.9,288.5,361.7,288.8,362.3,289.3,362.7,289.9,363,290.6,363,291.3,362.8,292.2,362.4,292.9,361.6,293.7,360.6,294.5,359.4,295.3,358,296.1,356.6,296.9,355,297.7,353.4,298.4,351.7,299.2,350.1,299.9,348.4,300.6,346.9,301.2,345.4,300.2,348.6,299.1,351.9,298,355.2,296.8,358.6,295.7,362,294.5,365.4,293.4,368.7,292.3,372,291.1,375.1,290.1,378.2,289,381,288,383.6,287.2,385.3,286.4,386.7,285.5,387.8,284.6,388.6,283.7,389.2,282.9,389.5,282.2,389.5,281.7,389.2,281.4,388.7,281.4,387.9,281.6,386.8,282.1,385.5,282.9,384.1,283.9,382.8,285.1,381.4,286.3,380.2,287.7,379,289.1,377.8,290.6,376.7,292.1,375.6,293.6,374.6,295,373.7,296.4,372.8,297.7,371.9,298.9,371.2,299.9,370.4,300.9,369.5,301.8,368.7,302.6,367.9,303.3,367,303.9,366.2,304.3,365.4,304.6,364.7,304.6,364,304.5,363.3,304.2,362.7,303.6,362.5,303,362.5,302.3,362.7,301.7,363.1,301,363.8,300.3,364.6,299.6,365.6,299,366.6,298.5,367.8,298.1,369.1,297.9,370.5,297.7,371.9,297.8,372.9,298,373.7,298.4,374.3,299,374.7,299.7,374.9,300.5,375,301.4,374.8,302.4,374.5,303.4,374,304.5,373.4,305.6,372.6,306.7,371.7,307.3,371,307.8,370.2,308.3,369.2,308.9,368.3,309.4,367.3,309.9,366.3,310.4,365.2,310.9,364.3,311.3,363.3,311.8,362.5,312.3,361.7,312.7,361.1,313,362,313.2,363,313.5,363.9,313.7,364.9,313.9,365.8,314,366.8,314,367.7,313.9,368.7,313.7,369.7,313.4,370.7,312.9,371.8,312.3,372.8,311.7,373.4,311.1,373.9,310.5,374.3,309.9,374.5,309.3,374.7,308.7,374.7,308.2,374.6,307.7,374.5,307.3,374.3,307,374,306.8,373.6,306.8,373.2,NaN,NaN,318,371.5,318.2,371.9,318.3,372.4,318.2,372.9,318.1,373.4,318,374,317.7,374.6,317.4,375.3,317,375.9,316.5,376.6,316,377.3,315.5,377.9,314.8,378.5,NaN,NaN,330.1,344.8,330.3,344,330.6,343.3,331,342.7,331.4,342.2,331.9,341.9,332.4,341.8,332.8,341.9,333.2,342.1,333.5,342.5,333.7,343.1,333.7,344,333.5,345,333,347.9,332.4,350.8,332,353.6,331.5,356.4,331.2,359,330.9,361.5,330.6,363.8,330.5,365.9,330.4,367.8,330.4,369.4,330.6,370.7,330.8,371.7,331.8,369.7,332.7,367.6,333.7,365.4,334.6,363.3,335.5,361.1,336.5,358.9,337.4,356.9,338.2,354.9,339.1,353,339.9,351.2,340.6,349.6,341.3,348.3,341.4,349.8,341.3,351.4,341.3,353.2,341.2,355.1,341.1,357,341,359.1,340.9,361.1,340.8,363.1,340.7,365.1,340.7,367,340.7,368.8,340.8,370.5,341.9,368.1,343.1,365.6,344.3,362.8,345.6,359.9,346.9,356.9,348.1,353.9,349.4,351,350.6,348.2,351.7,345.5,352.8,343,353.9,340.7,354.8,338.8,NaN,NaN,350.5,365.4,351.7,364.7,352.7,363.9,353.7,363,354.6,362.2,355.4,361.4,356.1,360.5,356.7,359.7,357.1,358.9,357.4,358.2,357.4,357.5,357.3,356.8,357,356.2,356.4,356,355.8,356,355.1,356.2,354.5,356.6,353.8,357.3,353.1,358.1,352.4,359.1,351.8,360.1,351.3,361.4,350.9,362.6,350.7,364,350.5,365.4,350.6,366.4,350.8,367.2,351.2,367.8,351.8,368.2,352.5,368.4,353.3,368.5,354.2,368.3,355.2,368,356.2,367.5,357.3,366.9,358.4,366.1,359.5,365.2,NaN,NaN,382.5,336.6,381.8,339.2,381.1,341.8,380.4,344.4,379.7,346.9,379,349.5,378.2,352,377.5,354.4,376.8,356.9,376,359.3,375.2,361.7,374.4,364.1,373.6,366.5,NaN,NaN,374.4,341.2,376.7,339.4,379.2,338.1,381.7,337.1,384.2,336.5,386.6,336.4,388.9,336.7,390.8,337.4,392.4,338.6,393.5,340.3,394.1,342.5,394.1,345.2,393.3,348.4,392.1,351.6,390.7,354.4,389,356.8,387.2,359,385.2,360.9,383.1,362.5,380.9,363.7,378.8,364.7,376.6,365.4,374.5,365.9,372.5,366,370.6,365.9,370,365.8,369.5,365.6,369.3,365.3,369.2,365.1,369.3,364.8,369.5,364.5,369.9,364.3,370.5,364.1,371.1,364,371.9,363.9,372.8,363.9,373.8,364.1,NaN,NaN,402.5,350.9,401.5,350.7,400.5,350.9,399.5,351.3,398.5,352.1,397.6,353,396.7,354.1,396,355.4,395.4,356.8,395,358.1,394.7,359.5,394.6,360.8,394.8,362.1,395.3,362.7,395.9,363.1,396.7,363.2,397.5,363.1,398.4,362.8,399.3,362.3,400.3,361.6,401.1,360.7,402,359.6,402.7,358.4,403.3,357.1,403.7,355.6,404,354.3,404.1,353.3,404,352.4,403.9,351.7,403.6,351.1,403.3,350.7,402.9,350.5,402.5,350.4,402,350.5,401.4,350.8,400.9,351.2,400.3,351.8,401.1,351.4,401.9,351.2,402.8,351,403.6,350.8,404.5,350.6,405.4,350.5,406.4,350.3,407.4,350.1,408.4,349.9,409.4,349.5,410.5,349.1,411.6,348.6];
  const SIGP = k => { for (let j = Math.min(k, SIG.length / 2 - 1); j >= 0; j--) if (SIG[j * 2] === SIG[j * 2]) return j; return 0 }; /* 抬筆那一點：筆尖停在上一筆的終點 */
  function portal(i, d, target, done, setOpen, opt) {
    /* 12-10 22:03 陳老闆：進館傳送門期間只留道具音效，YES, WE DO! 改在走進門柔光亮起時由 wy-doors 播（opt.noVoice）；沒帶參數的呼叫照舊 */ const NV = !!(opt && opt.noVoice);
    const P = PT[i]; const A = game.actor && game.actor(); const C = cam();
    if (pbusy || !P || !A || !C || !target) { if (!pbusy && !NV) { try { window.wyVoice ? window.wyVoice('yes') : (window.wySfx && window.wySfx('ding')) } catch (e) { } } done(); return } /* 12-10：萬一傳送門做不了，直接進去也要有 YES, WE DO! */
    pbusy = true; window.__wyZeroLock = 1;
    const MODE = P[3], Z = SZ[MODE] || [3.8, 3.8, 1.38, 2.9];
    const L = []; const keep = o => { o.userData.wyZero = 1; scene.add(o); L.push(o); return o };
    const dir = new T.Vector3(target.x - A.position.x, 0, target.z - A.position.z); if (dir.lengthSq() < 1e-4) dir.set(0, 0, -1); dir.normalize();
    const toC = new T.Vector3(C.position.x - A.position.x, 0, C.position.z - A.position.z); if (toC.lengthSq() < .25) toC.set(0, 0, 1); toC.normalize();
    /* v566 不管目前鏡頭多遠（含全景），先把鏡頭拉到人物身邊，道具、動作看得清楚；到門口時再交回原本跟隨 */
    /* v567 道具放大後直式手機會切到邊 → 依道具寬度（鑰匙要轉一圈，用對角線）與螢幕比例算鏡頭距離，並把鏡頭中心對準「人物＋道具」中間 */
    const sideV = new T.Vector3(-toC.z, 0, toC.x); let pos = A.position.clone().addScaledVector(sideV, Z[3]).addScaledVector(toC, .3); /* v567 道具放大後往旁邊、往後挪一點，整個放得進畫面 */
    /* 12-10 B：擋住鏡頭的東西（門口盆栽、樹、人物、名牌與互動標示）傳送門期間＋走進大門期間暫時不畫，結束後原樣放回；道具本身與時間軸不變。
       只看離人物／目的地 28 公尺內、不大的零件（半徑 5 公尺內），合併過的大塊、大門本身與門面上的東西、人物自己、傳送門道具都不動；人物整個一起藏（不會只藏半個身體）；
       藏的方法是暫時把它放到主鏡頭不畫的圖層（影子照常，別的程式改它顯示與否都不影響）；合併過的大塊不能單獨藏，改由島上既有的透視洞對準道具透出來，一排的同款裝飾只藏擋到的那一棵 */
    /* 12-10 B 修正：候選清單不在傳送門第一格一次掃完整座島（軟體繪圖下第一格多 1 秒），改成第二格起每格最多約 3ms 分段掃；
       擺道具挑位置用的是上一次（或走近大門時先掃好）的同一扇門清單，第一格不用掃 */
    const OCC = []; const R2o = 28 * 28, wO = new T.Vector3(), dps = d && d.parts ? new Set(d.parts) : null; const own = o => { for (let q = o; q; q = q.parent) { if (q === A || (q.userData && (q.userData.wyZero || q.userData.wyDoor))) return true; if (dps && dps.has(q)) return true } return false };
    const occOK = o => { if (!(o.isMesh || o.isSprite) || o.userData.wyMerged) return false; wO.setFromMatrixPosition(o.matrixWorld); const da = (wO.x - A.position.x) ** 2 + (wO.z - A.position.z) ** 2, dt = (wO.x - target.x) ** 2 + (wO.z - target.z) ** 2; if (da > R2o && dt > R2o) return false;
      if (o.isMesh && !o.isInstancedMesh) { const g = o.geometry; if (!g) return false; if (!g.boundingSphere) g.computeBoundingSphere(); const sc = o.matrixWorld.getMaxScaleOnAxis(); if (!g.boundingSphere || g.boundingSphere.radius * sc > 5) return false }
      return !own(o) };
    { const stk = [scene]; const scan = () => { if (!pbusy) return; const t0 = performance.now(), B = Math.min(3, window.wyFrameLeft ? window.wyFrameLeft() : 3); try { while (stk.length && performance.now() - t0 < B) { const o = stk.pop(); if (!o.visible) continue; if (o !== scene && occOK(o)) OCC.push(o); const ch = o.children; for (let k = ch.length - 1; k >= 0; k--) stk.push(ch[k]) } } catch (e) { } window.wyFrameSpend && window.wyFrameSpend(performance.now() - t0); if (stk.length) requestAnimationFrame(scan); else OCCC[i] = OCC.slice() }; requestAnimationFrame(() => requestAnimationFrame(scan)) }
    const OCCP = OCCC[i] || [];   /* 擺位置用（上一次的清單；第一次進這扇門沒有就不扣分，照原本挑法） */
    const occRC = new T.Raycaster(), occHid = new Map(), occInst = new Map(), occZ = new T.Matrix4().makeScale(0, 0, 0), occW = new T.Vector3(), occD = new T.Vector3();
    const occUnit = o => { let u = o; for (let q = o.parent; q && q !== scene; q = q.parent) if (q.userData && q.userData.chibi) u = q; return u };
    const nearDoorPlane = o => { if (!d || !d.normal || !d.center) return false; o.getWorldPosition(occW); if (Math.hypot(occW.x - d.center.x, occW.z - d.center.z) > 6) return false; return (occW.x - d.center.x) * d.normal.x + (occW.z - d.center.z) * d.normal.z < 1.0 };
    const occHide = h => { const o = h.object; if (nearDoorPlane(o)) return;
      if (o.isInstancedMesh && h.instanceId != null) { const k = o.uuid + ':' + h.instanceId; if (occInst.has(k)) return; const m = new T.Matrix4(); o.getMatrixAt(h.instanceId, m); occInst.set(k, [o, h.instanceId, m]); o.setMatrixAt(h.instanceId, occZ); o.instanceMatrix.needsUpdate = true; return }
      const u = occUnit(o); if (occHid.has(u)) return; const L2 = []; u.traverse(x => { L2.push([x, x.layers.mask]); x.layers.mask = 1 << 7 /* 跟城堡藏牆同一招：畫面不畫、影子照常 */ }); occHid.set(u, L2) };
    const occRay = (c, p) => { occD.copy(p).sub(c.position); const dist = occD.length(); if (dist < .5) return; occRC.set(c.position, occD.divideScalar(dist)); occRC.far = dist - .35; occRC.camera = c; let H = []; try { H = occRC.intersectObjects(OCC, false) } catch (e) { } for (const h of H) occHide(h) };
    /* 12-10 B：島上的相機台、立牌（wySignCams）只要在鏡頭畫面裡、又比目標離鏡頭近，就算沒擋到道具也暫時不畫（入鏡難看）；其他東西只藏真正擋在鏡頭與道具／人物之間的 */
    const occFr = new T.Frustum(), occPM = new T.Matrix4(), occBS = new T.Sphere(), occBB = new T.Box3();
    const occFg = (c, tgt) => { const S = window.wySignCams && window.wySignCams.sets; if (!S) return; occPM.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); occFr.setFromProjectionMatrix(occPM); const dT = c.position.distanceTo(tgt);
      for (const st of S) for (const g of [st.grp, st.sign]) { if (!g || !g.parent || occHid.has(g) || !g.visible) continue; occBB.setFromObject(g); if (occBB.isEmpty()) continue; occBB.getBoundingSphere(occBS); if (!occFr.intersectsSphere(occBS)) continue; if (c.position.distanceTo(occBS.center) + occBS.radius * .5 >= dT) continue; const L2 = []; g.traverse(x => { L2.push([x, x.layers.mask]); x.layers.mask = 1 << 7 }); occHid.set(g, L2) } };
    let occT = 0, occFgT = 0; const occTick = pts => { const n = performance.now(); if (n - occT < 90) return; occT = n; try { occTick2(pts, n) } finally { const du = performance.now() - n; window.wyFrameSpend && window.wyFrameSpend(du); window.wyPerfNote && window.wyPerfNote('occ', 'rays ' + OCC.length, du) } }; let occRR = 0; const occTick2 = (pts, n) => { const c = cam(); if (!c) return; c.updateMatrixWorld(); /* 12-10 B：候選多（三線量到 600～742 個、一輪 4～17ms）時，每輪只打一半的線（輪流），每個點每 0.18 秒檢查一次，單格不超過約 8ms */ if (OCC.length) { const half = OCC.length > 300 && pts.length > 1; for (let k = 0; k < pts.length; k++) { if (half && (k + occRR) % 2) continue; occRay(c, pts[k]) } occRR++ } if (n - occFgT > 270 && pts[0]) { occFgT = n; try { occFg(c, pts[0]) } catch (e) { } } let ms = 0; for (const L2 of occHid.values()) ms += L2.length; };
    const occRestore = () => { for (const L2 of occHid.values()) for (const [x, m] of L2) x.layers.mask = m; occHid.clear(); for (const [o, id, m] of occInst.values()) { try { o.setMatrixAt(id, m); o.instanceMatrix.needsUpdate = true } catch (e) { } } occInst.clear() };
    const aimC = new T.Vector3(), aimT = new T.Vector3(), aimO = { c: aimC, t: aimT }; const aimSet = () => { window.__wyPortalAim = aimO }; const aimOff = () => { window.__wyPortalAim = null };
    const losBad = p => { if (!OCCP.length) return 0; const D = 12, lat = (p.x - A.position.x) * sideV.x + (p.z - A.position.z) * sideV.z; const G = A.position.clone().addScaledVector(toC, D).addScaledVector(sideV, lat / 2); G.y = A.position.y + 6.2 * D / 10.5; let b = 0; for (const hy of [1.2, 2.4, 3.4]) { const q = new T.Vector3(p.x, A.position.y + hy, p.z); occD.copy(q).sub(G); const dist = occD.length(); occRC.set(G, occD.divideScalar(dist)); occRC.far = dist - .35; occRC.camera = cam(); let H = []; try { H = occRC.intersectObjects(OCCP, false) } catch (e) { } if (H.some(h => !nearDoorPlane(h.object))) b++ } return b };
    /* 12-10 陳老闆：門口附近（9 公尺內，含走到門口自動進去）也走傳送門 → 道具／光圈放在門前走得到的地方：先試原本位置（人物右側），不行換左側，再一步步往門外挪；
       檢查道具與光圈左右兩端、人物走過去的路線都在走得到的範圍、且在門面前方 0.8 公尺以上，不會插進牆裡。遠處維持原本位置 */
    { const n = d && d.normal ? new T.Vector3(d.normal.x, 0, d.normal.z) : null;
      if (n && n.lengthSq() > 1e-6 && d.center && Math.hypot(A.position.x - d.center.x, A.position.z - d.center.z) <= 9) { n.normalize();
        const wa = window.wyWalkAllowed, hw = Math.max(Z[0] * Z[2] / 2, 2.3 * (MODE === 'keyhole' ? 1.35 : 1)), q = new T.Vector3();
        const fr = v => (v.x - d.center.x) * n.x + (v.z - d.center.z) * n.z;
        const bad = p => { let b = 0; for (const e of [-1, -.5, 0, .5, 1]) { q.copy(p).addScaledVector(sideV, e * hw); if (fr(q) < .8) b += 2; if (wa && !wa(q.x, q.z)) b++ } if (wa) for (let k = 1; k <= 6; k++) { q.copy(A.position).lerp(p, k / 6); if (!wa(q.x, q.z)) b++ } return b + losBad(p) /* 12-10 B：鏡頭看過去被擋住的位置扣分，優先挑看得清楚的 */ };
        let best = null, bs = 1e9; for (const out of [0, .8, 1.6, 2.6, 3.6]) { for (const s of [1, -1]) { const p = A.position.clone().addScaledVector(sideV, s * Z[3]).addScaledVector(toC, .3).addScaledVector(n, out); const b = bad(p); if (b < bs) { bs = b; best = p } if (!b) break } if (!bs) break }
        if (best) pos = best } }
    const latP = (pos.x - A.position.x) * sideV.x + (pos.z - A.position.z) * sideV.z, depP = (pos.x - A.position.x) * toC.x + (pos.z - A.position.z) * toC.z;
    /* 鏡頭照原本規則：依道具寬度與螢幕比例算距離、對準「人物＋道具」中間；道具若換到左側或往鏡頭方向挪，框的範圍與距離跟著換算 */
    const fitCam = () => { const w = Z[0] * Z[2], h = Z[1] * Z[2], ext = (MODE === 'keyhole' ? Math.hypot(w, h) * .46 : w * .58), lo = Math.min(-.9, latP - ext), hi = Math.max(.9, latP + ext), c = (lo + hi) / 2, hw = (hi - lo) / 2 + .35; const fv = (C.fov || 55) * Math.PI / 360, asp = C.aspect || innerWidth / innerHeight; const D = cl(hw / Math.max(.05, Math.tan(fv) * asp), 10.5, 16) + Math.max(0, depP - .3); return [c, D] };
    const camIn = () => { try { const [cc, D] = fitCam(); const G = A.position.clone().addScaledVector(toC, D).addScaledVector(new T.Vector3(-toC.z, 0, toC.x), cc); G.y = A.position.y + 6.2 * D / 10.5; const Lk = A.position.clone().addScaledVector(new T.Vector3(-toC.z, 0, toC.x), cc); Lk.y = A.position.y + 2.2; window.wyCamTo && window.wyCamTo([G.x, G.y, G.z], [Lk.x, Lk.y, Lk.z], 380) } catch (e) { } };
    const camBack = () => { try { window.wyCamBack && window.wyCamBack() } catch (e) { } };
    if (!RM) camIn();
    const face = Math.atan2(pos.x - A.position.x, pos.z - A.position.z);
    const prop = keep(new T.Sprite(new T.SpriteMaterial({ map: getTex(P[0]), transparent: true, depthWrite: false }))); prop.renderOrder = 6;
    const KH = MODE === 'keyhole', RY = () => KH ? A.position.y + 3.0 : 2.4; /* 鑰匙孔光門較高，底邊貼地 */
    const ring = keep(new T.Mesh(new T.PlaneGeometry(4.6, 4.6), new T.MeshBasicMaterial({ map: KH ? keyholeTex(P[1]) : ringTex(P[1]), transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })));
    ring.position.copy(pos); ring.position.y = RY(); ring.lookAt(C.position.x, ring.position.y, C.position.z);
    // 城堡：地上的「有法度」紅章（同一張貼圖畫兩次：本體＋加亮光暈，不多佔記憶體）
    let logo = null, glow = null, qF = null, qS = null;
    if (MODE === 'stampLogo') { const tx = getTex(P[4]); const gq = new T.PlaneGeometry(1, 1);
      logo = keep(new T.Mesh(gq, new T.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide }))); glow = keep(new T.Mesh(gq, new T.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide }))); logo.renderOrder = 4; glow.renderOrder = 5;
      qS = ring.quaternion.clone(); qF = qS.clone().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), -Math.PI / 2)); logo.visible = glow.visible = false }
    // 企業：合約貼圖轉成畫布（簽名一筆一筆畫上去），鋼筆另一張圖，筆尖對準簽名點
    let pen = null, sc = null, sx2 = null, sigN = 0;
    if (MODE === 'sign') { pen = keep(new T.Sprite(new T.SpriteMaterial({ map: getTex(P[4]), transparent: true, depthWrite: false, opacity: 0 }))); pen.center.set(.487, .004); pen.renderOrder = 7; pen.visible = false }
    let sImg = null; if (MODE === 'sign') { sImg = new Image(); sImg.src = P[0] } /* 自己載一份合約原圖來寫簽名（場景貼圖的原稿可能已被省記憶體程式放掉） */
    const sigCanvas = () => { if (sc) return true; const im = sImg; if (!im || !im.complete || !im.naturalWidth) return false; const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; sx2 = c.getContext('2d'); sx2.drawImage(im, 0, 0); sx2.strokeStyle = '#2A1838'; sx2.fillStyle = '#2A1838'; sx2.lineWidth = 2.6; sx2.lineCap = sx2.lineJoin = 'round'; sc = new T.CanvasTexture(c); sc.colorSpace = T.SRGBColorSpace; sc.generateMipmaps = false; sc.minFilter = T.LinearFilter; const old = prop.material.map; prop.material.map = sc; prop.material.needsUpdate = true; try { if (old && old !== sc) { old.dispose(); for (const k in ptTex) if (ptTex[k] === old) delete ptTex[k] } } catch (e) { } /* v569：簽名畫布接手後，原本那張合約圖馬上放掉，不留兩份 */ return true };
    const sigTo = n => { if (!sigCanvas()) return; n = Math.min(n, SIG.length / 2 - 1); if (n <= sigN) return; sx2.beginPath(); let up = true; for (let k = sigN; k <= n; k++) { const x = SIG[k * 2], y = SIG[k * 2 + 1]; if (x !== x) { up = true; continue } if (up) { sx2.moveTo(x, y); up = false } else sx2.lineTo(x, y) } sx2.stroke(); sigN = n; sc.needsUpdate = true };
    const cR = new T.Vector3(), cU = new T.Vector3(), cB = new T.Vector3();
    const onProp = (px, py, out) => { const c = cam(); c.updateMatrixWorld(); cR.setFromMatrixColumn(c.matrixWorld, 0); cU.setFromMatrixColumn(c.matrixWorld, 1); cB.setFromMatrixColumn(c.matrixWorld, 2); const W0 = prop.scale.x, H0 = prop.scale.y; return out.copy(prop.position).addScaledVector(cR, (px / 512 - .5) * W0).addScaledVector(cU, (.5 - py / 499) * H0).addScaledVector(cB, .3) };
    const cues = (CUE[MODE] || []).map(c => [c[0], c[1], 0]);
    try { window.wySfx && window.wySfx(P[2]) } catch (e) { }
    let ir = null, phase = 0, t0 = performance.now(), skip = false, tele = 0;
    const skipBtn = document.createElement('button'); skipBtn.type = 'button'; skipBtn.textContent = 'Skip ›'; skipBtn.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 150px);z-index:2147482001;background:rgba(10,18,40,.72);color:#fff;border:1px solid #C9A66B;border-radius:20px;padding:6px 13px;font:600 14px WYRound,"Noto Sans CJK TC",sans-serif'; skipBtn.onclick = e => { e.stopPropagation(); skip = true }; /* 12-10 19:10 陳老闆：進館傳送門不顯示「跳過」、也不能跳過（按鈕不放進畫面；知識島等其他轉場的跳過不變） */
    const scr = v => { const q = v.clone().project(cam()); return [(q.x * .5 + .5) * innerWidth, (-q.y * .5 + .5) * innerHeight] };
    const big = () => Math.hypot(innerWidth, innerHeight);
    const p0 = A.position.clone(), r0 = A.rotation.y, dr = Math.atan2(Math.sin(face - r0), Math.cos(face - r0));
    const shared = Object.values(ptTex);
    /* 傳送門結束後，走進大門那段繼續檢查（看人物），wy-doors 切進館內時呼叫 occEnd 放回；萬一沒呼叫，3 秒後自己放回 */
    const occAfter = () => { let on = true; const tEnd = performance.now() + 3000; occEndFn = () => { on = false; occEndFn = null; occRestore() }; const lp = () => { if (!on) return; if (performance.now() > tEnd) { occEndFn && occEndFn(); return } try { occTick([A.position.clone().setY(A.position.y + 1.1), A.position.clone().setY(A.position.y + 2.1)]) } catch (e) { } requestAnimationFrame(lp) }; requestAnimationFrame(lp) };
    let ended = 0; const finish = () => { if (ended) return; ended = 1; aimOff(); occAfter(); try { const F = fx(); F.sh.visible = false; F.dust.visible = false } catch (e) { } try { skipBtn.remove() } catch (e) { } for (const o of L) { try { scene.remove(o); o.geometry && o.geometry.dispose(); o.material && (o.material.map && !shared.includes(o.material.map) && o.material.map.dispose(), o.material.dispose()) } catch (e) { } } L.length = 0; if (ir) ir.remove(); pbusy = false; window.__wyZeroLock = 0 };
    const teleport = () => { if (tele) return; tele = 1; camBack(); A.position.set(target.x, A.position.y, target.z); const f2 = Math.atan2(d.center.x - target.x, d.center.z - target.z); A.rotation.y = f2; ring.position.set(target.x - Math.sin(f2) * .6, RY(), target.z - Math.cos(f2) * .6); { const C2 = cam(); if (C2) ring.lookAt(C2.position.x, ring.position.y, C2.position.z) } prop.visible = false; if (pen) pen.visible = false; if (logo) logo.visible = glow.visible = false };
    const V = new T.Vector3();
    /* 12-10 陳老闆：傳送門總長 2.5 秒＋YES, WE DO!（錄音 1.14 秒）。動作本身不改，只把時間分段拉長：
       道具落下與招牌動作照原速（企業島鋼筆寫完簽名才開始拉長）；光圈出現那一刻播 YES, WE DO!，之後到畫面收起切到目的地這段拉長到錄音播完（留 0.08 秒）才切；
       多出來的時間按比例分給「光圈→收起」與「目的地張開＋開門」兩段 */
    const TR = { stampLogo: .56, keyhole: .52, sign: .68 }[MODE] ?? .35, TB = MODE === 'sign' ? .76 : TR, VO = 1.22, TOT = 2.3; /* 12-10 19:16 陳老闆：進館固定 3.5 秒＝傳送門 2.3 秒＋走進門 1.2 秒；道具動作原速，光圈→收起、張開＋開門兩段等比例壓縮，YES, WE DO! 錄音一定在切畫面前播完（各館錄音都在切畫面前播完：城堡 1.70／1.85、家庭 1.66／1.84、企業 1.82／1.90、訴訟與醫療 1.49／1.79 秒） */
    const need = Math.max(0, TR + VO - 1.2), rest = Math.max(0, TOT - 1.6 - need), R2 = (1.2 - TB) + need + rest * (1.2 - TB) / (1.6 - TB) + .5 /* 13:3x 陳老闆 13:23：全關後 Logo 停留由 0.3 秒改 0.8 秒，多的 0.5 秒加在這段，進館總長約 4.0 秒 */, R3 = .4 + rest * .4 / (1.6 - TB);
    /* 14:5x 主線（五線實測：城堡、訴訟、醫療、家庭 Logo 完全沒出現）：原本把 0.8 秒換算成時間單位，超過收起區間（.95～1.2）→ 圓收不起來、Logo 一直透明。改成收起區間最後 .04 單位固定對應實際 0.8 秒（Logo 停留），其餘照原比例 */ const HT = .04, HOLD = .8, R2a = Math.max(.2, R2 - HOLD); /* 13:3x：Logo 在正中停 0.8 秒（收起本身時間不變） */ /* 10:1x：圓收到最小、Logo 在正中停 0.3 秒（換算成這段的時間單位；收起提早結束，總長 3.5 秒不變） */
    const tmap = r => r <= TB ? r : r <= TB + R2a ? TB + (r - TB) * (1.2 - HT - TB) / R2a : r <= TB + R2a + HOLD ? (1.2 - HT) + (r - TB - R2a) * HT / HOLD : r <= TB + R2 ? 1.2 : r <= TB + R2 + R3 ? 1.2 + (r - TB - R2) * .4 / R3 : 1.6 + (r - TB - R2 - R3);
    let voiced = false; let vT = 0, vL = 0; /* 12-16 陳老闆（醫療島沒看到 Logo）：轉場用「畫出來的時間」走，一格最多算 0.1 秒——手機卡住一下（館內讀回）時，Logo 停留的 0.8 秒不會在卡住的那一格裡被吃掉 */
    /* 12-13 一線 fix_zero：這一格出錯時照「跳過」收尾，不留道具、FX、iris，也不卡住 */
    const bail = e => { if (ended) return; console.error('portal step', e); try { if (!tele) teleport() } catch (e2) { } try { setOpen(d, 1) } catch (e2) { } try { if (ir) ir.remove() } catch (e2) { } finish(); try { done() } catch (e2) { } };
    const step = () => { if (ended) return; try { stepB() } catch (e) { bail(e) } };
    const stepB = () => {
      if (!tele) { const sy0 = Z[1] * Z[2]; aimC.set(pos.x, A.position.y + sy0 * .5, pos.z); aimT.set(pos.x, A.position.y + sy0, pos.z); aimSet(aimC, aimT) } else aimOff();
      try { occTick(tele ? [ring.position, A.position.clone().setY(A.position.y + 1.1), A.position.clone().setY(A.position.y + 2.1)] : [prop.position, prop.position.clone().setY(prop.position.y + prop.scale.y * .4), ring.position, A.position.clone().setY(A.position.y + 1.1)]) } catch (e) { }
      const nwv = performance.now(); if (!vL) vL = t0; vT += Math.min(.1, Math.max(0, nwv - vL) / 1000); vL = nwv; let t = tmap(vT / (window.__wyZeroSlow || 1)); if (window.__wyZeroT != null) t = window.__wyZeroT; if (RM) t = Math.max(t, .75);
      if (!voiced && t >= TR) { voiced = true; if (!NV) try { window.wyVoice ? window.wyVoice('yes') : (window.wySfx && window.wySfx('ding')) } catch (e) { } }
      if (skip && !tele) { if (!voiced) { voiced = true; if (!NV) try { window.wyVoice ? window.wyVoice('yes') : (window.wySfx && window.wySfx('ding')) } catch (e) { } } if (!ir) ir = iris(P[1]); ir.set(innerWidth / 2, innerHeight / 2, 0); teleport(); try { setOpen(d, 1) } catch (e) { } finish(); done(); return }
      for (const c of cues) if (!c[2] && t >= c[0]) { c[2] = 1; if (t - c[0] < .2) try { window.wySfx && window.wySfx(c[1]) } catch (e) { } }
      // 1. 道具從天落下：像重物一樣加速掉下（0～.3 秒），落地壓扁（.3～.38）、彈起拉長（.38～.5）、再落定（.5～.58）
      const fall = Math.min(1, t / .3), ef = fall * fall;
      if (!tele) {
        let sx = Z[0] * Z[2], sy = Z[1] * Z[2];
        let qx = 1, qy = 1, hop = 0;
        if (t >= .3 && t < .38) { const u = sm(seg(t, .3, .34)) - sm(seg(t, .34, .38)) * .3; qx = 1 + .38 * u; qy = 1 - .4 * u }
        else if (MODE === 'stampLogo') { /* 印章蓋完不彈，直接抬起飛走 */ }
        else if (t >= .38 && t < .5) { const u = Math.sin(seg(t, .38, .5) * Math.PI); qx = 1 - .1 * u; qy = 1 + .12 * u; hop = (KH ? 1.5 : .6) * u }
        else if (t >= .5 && t < .58) { const u = Math.sin(seg(t, .5, .58) * Math.PI); qx = 1 + .12 * u; qy = 1 - .12 * u }
        const gy0 = A.position.y - .05, ground = gy0 + sy * qy / 2 + .05;
        let lift = 0; if (MODE === 'stampLogo') { const u = seg(t, .4, .64); lift = u * u * 16 }
        prop.position.set(pos.x, fall < 1 ? lerp(gy0 + 18, ground, ef) : ground + hop + lift, pos.z);
        if (lift) prop.position.addScaledVector(toC, -lift * .25);
        { const F = fx(); const hgt = prop.position.y - ground; F.sh.visible = true; F.sh.position.set(pos.x, gy0 + .2, pos.z); F.sh.scale.setScalar(sx * (MODE === 'stampLogo' ? .5 : .3) * qx * (1 - Math.min(.5, hgt / 24))); F.sh.material.opacity = .24 * (1 - Math.min(1, hgt / 5)) * (1 - seg(t, .7, .9));
          const dk = seg(t, .3, .78); F.dust.visible = t >= .3 && dk < 1; if (F.dust.visible) { const e = 1 - Math.pow(1 - dk, 2); for (let k = 0; k < F.N; k++) { const D = F.dir[k], r = sx * (MODE === 'stampLogo' ? .7 : .45) + e * (2.2 + D[2]); F.pos[k * 3] = pos.x + D[0] * r; F.pos[k * 3 + 1] = gy0 + .3 + e * (.5 + D[2] * .6) - e * e * .5; F.pos[k * 3 + 2] = pos.z + D[1] * r } F.geo.attributes.position.needsUpdate = true; F.dust.material.opacity = 1 - dk; F.dust.material.size = 1.6 + 2.2 * e } }
        sx *= qx; sy *= qy;
        // 2. 招牌動作做出光圈
        const a = seg(t, .5, .8); let ar = seg(t, .35, .75), rs = .3 + .7 * sm(ar), po = 1 - seg(t, .8, .95);
        if (MODE === 'robe') { sx *= Math.cos(a * Math.PI * 2) * (1 + .25 * Math.sin(a * Math.PI)); prop.material.rotation = 0 }
        else if (MODE === 'swing') prop.material.rotation = Math.sin(a * Math.PI * 4) * .25 * (1 - a);
        else if (MODE === 'keyhole') {
          // 彈到半空時轉一圈，落定時「喀」一下；光從鑰匙往外長成鑰匙孔光門
          const k = seg(t, .38, .5); prop.material.rotation = -(1 - Math.pow(1 - k, 3)) * Math.PI * 2 + (t >= .5 && t < .56 ? Math.sin(seg(t, .5, .56) * Math.PI) * .14 : 0);
          ar = seg(t, .52, .8); rs = .12 + .88 * (1 - Math.pow(1 - ar, 3)); po = 1 - seg(t, .66, .84);
          if (t >= .52 && t < .84) { const b = 1 + .25 * Math.sin(seg(t, .52, .7) * Math.PI); sx *= b; sy *= b }
        }
        else if (MODE === 'stampLogo') {
          // 印章：.4 起抬起、往上往後飛走、邊轉邊變小
          const u = seg(t, .4, .64); prop.material.rotation = u * u * 1.4; sx *= 1 - .45 * u; sy *= 1 - .45 * u; po = 1 - seg(t, .54, .66);
          // 紅章：蓋下那一刻出現在地上（.31），.52～.76 立起放大成光圈
          const on = seg(t, .3, .36); logo.visible = glow.visible = on > 0;
          if (on > 0) { const st = sm(seg(t, .52, .76)); logo.quaternion.copy(qF).slerp(qS, st); glow.quaternion.copy(logo.quaternion);
            const s = lerp(2.9, 3.4, st) * (1 + .12 * Math.sin(seg(t, .3, .42) * Math.PI)); logo.scale.set(s, s, 1); glow.scale.set(s * 1.06, s * 1.06, 1);
            /* 12-13 13:21 陳老闆：紅章立起時一半卡進地面。原因：章以中心轉起來，下半邊轉到地面以下。改成中心高度至少＝地面＋半邊×傾斜量，下緣永遠貼在地面上方 */
            logo.position.set(pos.x, Math.max(lerp(gy0 + .08, ring.position.y, st), gy0 + .08 + s * .5 * Math.sin(st * Math.PI / 2)), pos.z); glow.position.copy(logo.position).addScaledVector(toC, .02);
            logo.material.opacity = on * (1 - seg(t, .9, 1.05)); glow.material.opacity = .5 * (.85 * (1 - seg(t, .3, .5)) + .35 + .2 * Math.sin(t * 18)) * on * (1 - seg(t, .9, 1.05)) /* 紅章的加亮光暈減半，紅色不會被洗成粉紅；外圈金色光圈照舊 */ }
          ar = seg(t, .56, .82); rs = .55 + .45 * sm(ar);
        }
        else if (MODE === 'sign') {
          // 鋼筆：.4～.5 飛進來到簽名起點，.5～.76 一筆一筆寫，.76～.86 抬筆離開；光圈 .68～.88 從合約長出來
          const w = seg(t, .5, .76), n = Math.floor(w * (SIG.length / 2 - 1)); if (t >= .5) sigTo(n);
          const k = SIGP(n); onProp(SIG[k * 2], SIG[k * 2 + 1], V);
          const ein = 1 - sm(seg(t, .4, .5)), eout = sm(seg(t, .76, .86)); pen.visible = t >= .4 && t < .9;
          if (pen.visible) { pen.position.copy(V).addScaledVector(cU, (ein * 2.4 + eout * 2.2) * sx).addScaledVector(cR, (ein * 1.2 + eout * 1.4) * sx * .5); const ph = sx * .57; pen.scale.set(ph * 104 / 512, ph, 1); pen.material.rotation = -.549 + (t >= .5 && t < .76 ? Math.sin(t * 46) * .05 : 0) + eout * .3; pen.material.opacity = (1 - ein) * (1 - eout) }
          ar = seg(t, .68, .88); rs = .45 + .55 * sm(ar); po = 1 - seg(t, .84, .97);
        }
        prop.scale.set(Math.max(.02, Math.abs(sx)), sy, 1);
        ring.material.opacity = sm(ar); if (KH) ring.scale.set(rs * 1.35, rs * 1.35, 1); else ring.scale.setScalar(rs); if (!KH) ring.rotation.z = t * 2;
        prop.material.opacity = po;
        // 3. 人物走進光圈（.75～1.0 秒）
        if (t > .1 && t < 1.0) { const k = sm(seg(t, .1, .35)); A.rotation.y = r0 + dr * k }
        if (t >= .75) { const k = sm(seg(t, .75, 1.0)); A.position.x = lerp(p0.x, pos.x, k); A.position.z = lerp(p0.z, pos.z, k) }
        // 4. 以門為中心收起（.95～1.2 秒）
        if (t >= .95) { if (!ir) ir = iris(P[1]); const [x, y] = scr(ring.position); ir.set(x, y, big() * (1 - sm(seg(t, .95, 1.2 - HT)))) }
        if (t >= 1.2) { teleport() }
      } else {
        // 5. 目的地張開，走出光圈同時大門打開（1.2～1.6 秒）
        const k = seg(t, 1.2, 1.55); const [x, y] = scr(ring.position); if (ir) ir.set(x, y, big() * sm(k));
        ring.material.opacity = 1 - sm(seg(t, 1.3, 1.6)); { const g2 = 1 + .3 * sm(seg(t, 1.3, 1.6)); if (KH) ring.scale.set(1.35 * g2, 1.35 * g2, 1); else ring.scale.setScalar(g2) }
        try { setOpen(d, sm(seg(t, 1.2, 1.6))) } catch (e) { }
        if (t >= 1.6) { finish(); done(); return }
      }
      requestAnimationFrame(step)
    };
    requestAnimationFrame(step)
    { const wd = setInterval(() => { if (ended) { clearInterval(wd); return } const nw = performance.now(); if ((nw - (vL || t0) > 6000) || nw - t0 > 20000) { clearInterval(wd); bail(new Error('portal watchdog')) } /* 12-16：轉場改用畫出來的時間後，看門狗改成「6 秒沒有任何一格在走」或總共 20 秒才收尾 */ }, 1000) }   /* 12-13 fix_zero：8 秒沒收尾就收尾（正常 2.3 秒） */
  }
  function farZero(A, start) {
    const C = cam(); const L = []; const keep = o => { o.userData.wyZero = 1; scene.add(o); L.push(o); return o };
    const dir = C ? new T.Vector3(C.position.x - A.position.x, 0, C.position.z - A.position.z) : new T.Vector3(0, 0, 1); dir.normalize();
    if (dir.lengthSq() < .25) dir.set(0, 0, 1); dir.normalize(); const side = new T.Vector3(-dir.z, 0, dir.x); const pos = A.position.clone().addScaledVector(side, 2.6).addScaledVector(dir, 1.4);
    /* v566 陳老闆：從遠處進知識島看不到「0」掉下來 → 不管鏡頭多遠，先拉到人物身邊再開始 */ if (!RM) { try { const G = A.position.clone().addScaledVector(dir, 10.5); G.y = A.position.y + 6.2; const Lk = A.position.clone().addScaledVector(side, 1.3); Lk.y = A.position.y + 2.2; window.wyCamTo && window.wyCamTo([G.x, G.y, G.z], [Lk.x, Lk.y, Lk.z], 380) } catch (e) { } }
    const zT = cvT(256, 256, (g, w, h) => { g.translate(w / 2, h / 2); g.strokeStyle = '#FFE08A'; g.shadowColor = '#FFC94D'; g.shadowBlur = 16; g.lineWidth = 14; g.beginPath(); g.ellipse(0, 0, 74, 100, 0, 0, 7); g.stroke(); g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, 92, 118, 0, 0, 7); g.stroke() });
    const Z = keep(new T.Sprite(new T.SpriteMaterial({ map: zT, transparent: true, depthWrite: false, blending: T.AdditiveBlending })));
    const r0 = A.rotation.y, face = Math.atan2(pos.x - A.position.x, pos.z - A.position.z), dr = Math.atan2(Math.sin(face - r0), Math.cos(face - r0)), p0 = A.position.clone();
    let voiced = false, cover = null, skip = false; const t0 = performance.now();
    const skipBtn = document.createElement('button'); skipBtn.type = 'button'; skipBtn.textContent = 'Skip ›'; skipBtn.style.cssText = 'position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 64px);z-index:61;background:rgba(10,18,40,.72);color:#fff;border:1px solid #C9A66B;border-radius:20px;padding:6px 13px;font:600 14px WYRound,"Noto Sans CJK TC",sans-serif'; skipBtn.onclick = e => { e.stopPropagation(); skip = true };/* 12-17 陳老闆：「0」從天而降也不放跳過 */
    const step = () => {
      let t = (performance.now() - t0) / 1000 / (window.__wyZeroSlow || 1); if (window.__wyZeroT != null) t = window.__wyZeroT; if (!RM) t -= .4;/* 12-17 陳老闆（從遠處進知識島看不到「0」掉下來）：查到原因——鏡頭飛到人物身邊要 0.38 秒，「0」掉落只有 0.32 秒，兩個同時開始，鏡頭還沒到「0」就已經落地。改成鏡頭先到位，0.4 秒後「0」才開始掉 */if (skip || RM) t = Math.max(t, 1.25);
      /* v567 「0」也照道具一樣：加速掉下、落地壓扁回彈、影子＋煙塵，大一點 */ const fall = Math.min(1, t / .32), ef = fall * fall; let qx = 1, qy = 1, hop = 0;
      if (t >= .32 && t < .4) { const u = sm(seg(t, .32, .36)) - sm(seg(t, .36, .4)) * .3; qx = 1 + .35 * u; qy = 1 - .38 * u } else if (t >= .4 && t < .52) { const u = Math.sin(seg(t, .4, .52) * Math.PI); qx = 1 - .12 * u; qy = 1 + .18 * u; hop = .8 * u }
      const a = seg(t, .45, .8), zx = lerp(2.6, 5.0, sm(a)) * qx, zy = lerp(2.6, 6.0, sm(a)) * qy, gy0 = A.position.y - .05, ground = gy0 + zy / 2 + .1;
      Z.position.set(pos.x, fall < 1 ? lerp(gy0 + 18, ground, ef) : ground + hop, pos.z); Z.scale.set(zx, zy, 1);
      { const F = fx(); const hgt = Z.position.y - ground; F.sh.visible = t < 1.2; F.sh.position.set(pos.x, gy0 + .2, pos.z); F.sh.scale.setScalar(zx * .3 * (1 - Math.min(.5, hgt / 24))); F.sh.material.opacity = .24 * (1 - Math.min(1, hgt / 5)) * (1 - seg(t, .8, 1.0));
        const dk = seg(t, .32, .8); F.dust.visible = t >= .32 && dk < 1; if (F.dust.visible) { const e = 1 - Math.pow(1 - dk, 2); for (let k = 0; k < F.N; k++) { const D = F.dir[k], r = zx * .4 + e * (2.2 + D[2]); F.pos[k * 3] = pos.x + D[0] * r; F.pos[k * 3 + 1] = gy0 + .3 + e * (.5 + D[2] * .6) - e * e * .5; F.pos[k * 3 + 2] = pos.z + D[1] * r } F.geo.attributes.position.needsUpdate = true; F.dust.material.opacity = 1 - dk; F.dust.material.size = 1.6 + 2.2 * e } } Z.material.rotation = Math.sin(t * 3) * .05;
      if (!voiced && t >= .45) { voiced = true; try { window.wyVoice ? window.wyVoice('yes') : (window.wySfx && window.wySfx('ding')) } catch (e) { } }
      if (t > .1) { const k = sm(seg(t, .1, .4)); A.rotation.y = r0 + dr * k }
      if (t >= .8) { const k = sm(seg(t, .8, 1.15)); A.position.x = lerp(p0.x, pos.x, k); A.position.z = lerp(p0.z, pos.z, k) }
      if (t >= 1.0 && !cover) { cover = makeCover('in'); const c2 = cam(); if (c2 && !RM) { const v = Z.getWorldPosition(new T.Vector3()).project(c2); cover.st.zx = cl(v.x * .5 + .5, .1, .9); cover.st.zy = cl(-v.y * .5 + .5, .1, .9) } if (RM) { cover.st.zoom = 1; cover.el.style.opacity = '0'; cover.el.style.transition = 'opacity 600ms ease-in'; requestAnimationFrame(() => cover.el.style.opacity = '1') } }
      if (cover && !RM) { const k = seg(t, 1.0, 1.55); cover.st.zoom = sm(k); cover.st.alpha = Math.min(1, k * 2.2) }
      if (!(cover && t >= 1.6)) { requestAnimationFrame(step); return }
      try { const F = fx(); F.sh.visible = false; F.dust.visible = false } catch (e) { } try { skipBtn.remove() } catch (e) { } for (const o of L) { try { scene.remove(o); o.material.map && o.material.map.dispose(); o.material.dispose() } catch (e) { } }
      try { window.wyCamBack && window.wyCamBack() } catch (e) { } busy = false; window.__wyZeroCover = cover; window.__wyZeroLock = 0; try { localStorage.setItem(SEEN_KEY, '1') } catch (e) { }
      start()
    };
    requestAnimationFrame(step)
  }
  /* 12-10 B：走近大門時先把這扇門附近的候選清單分段掃好（每格約 3ms），傳送門第一格挑道具位置直接用 */
  const occPrep = (i, tx, tz) => { if (OCCC[i] || occPrepOn[i]) return; occPrepOn[i] = 1; const L = [], w = new T.Vector3(), R2 = 28 * 28, stk = [scene]; const A = game.actor && game.actor();
    const st = () => { const t0 = performance.now(), B = Math.min(3, window.wyFrameLeft ? window.wyFrameLeft() : 3); try { while (stk.length && performance.now() - t0 < B) { const o = stk.pop(); if (!o.visible) continue; if (o !== scene && (o.isMesh || o.isSprite) && !o.userData.wyMerged) { w.setFromMatrixPosition(o.matrixWorld); if ((w.x - tx) ** 2 + (w.z - tz) ** 2 <= R2) { let ok = true; if (o.isMesh && !o.isInstancedMesh) { const g = o.geometry; if (!g) ok = false; else { if (!g.boundingSphere) g.computeBoundingSphere(); if (!g.boundingSphere || g.boundingSphere.radius * o.matrixWorld.getMaxScaleOnAxis() > 5) ok = false } } if (ok) for (let q = o; q; q = q.parent) if (q === A || (q.userData && (q.userData.wyZero || q.userData.wyDoor))) { ok = false; break } if (ok) L.push(o) } } const ch = o.children; for (let k = ch.length - 1; k >= 0; k--) stk.push(ch[k]) } } catch (e) { } window.wyFrameSpend && window.wyFrameSpend(performance.now() - t0); if (stk.length) requestAnimationFrame(st); else { OCCC[i] = L; occPrepOn[i] = 0 } }; requestAnimationFrame(st) };
  window.wyZero = { play, makeCover, findArch, RM, portal, occEnd, occPrep };
  return window.wyZero
}
