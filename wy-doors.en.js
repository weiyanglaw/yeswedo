// v508 大門會開：城堡與四座島的大門，按「進入」時門往外打開、人物轉一圈＋叮咚、走進去。
// 做法：門板原本的形狀不動、不複製（共用同一份形狀資料），開門時用「左右兩半」的方式轉開，
// 平常關著的時候畫面和原本一模一樣，也不多畫任何東西。門口另外加一塊各島顏色的小地墊（形狀共用）。
export function setupDoors(T, { scene, game }) {
  /* 12-13 一線 fix_door2（陳老闆 05:13 定稿）：記住「剛從哪一館出來」——進任何館就清掉，出館時記下那一館；再進同一館走門口版轉場 */
  const WYDV = window.__wyDoorVer = { last: null, pi: false, pr: -1, n: 0 };
  setInterval(() => { let ins = false, rm = -1; try { const G = window.__wyGame || game; ins = !!(G.inside && G.inside()); rm = +(G.room ? G.room() : -1) } catch (e) { } if (ins && !WYDV.pi) WYDV.last = null; if (!ins && WYDV.pi) WYDV.last = WYDV.pr; WYDV.pi = ins; if (ins) WYDV.pr = rm }, 200);
  /* 門口版前 2.3 秒：0～0.5 轉身面向大門、0.5～2.3 大門慢慢打開（人物站在門前），之後接正常版走進門那 1.2 秒（cb） */
  function doorVer(i, d, tg, setOpenF, cb) { const A = game.actor && game.actor(); if (!A) { cb(); return } WYDV.n++; window.__wyZeroLock = 1;
    if (tg && Math.hypot(A.position.x - tg.x, A.position.z - tg.z) > 3) { A.position.x = tg.x; A.position.z = tg.z }
    const face = Math.atan2(d.center.x - A.position.x, d.center.z - A.position.z), r0 = A.rotation.y, dr = Math.atan2(Math.sin(face - r0), Math.cos(face - r0)); const t0 = performance.now(); try { setOpenF(d, 0) } catch (e) { }
    const st = () => { const t = (performance.now() - t0) / 1000, sm = v => v * v * (3 - 2 * v), cl = v => Math.max(0, Math.min(1, v)); A.rotation.y = r0 + dr * sm(cl(t / .5)); try { setOpenF(d, sm(cl((t - .5) / 1.8))) } catch (e) { } if (t < 2.3) { requestAnimationFrame(st); return } window.__wyZeroLock = 0; cb() }; requestAnimationFrame(st) }

  const doors = {};            // isle -> door
  const ISLE = ['#22346B', '#E07B3C', '#2E9B74', '#B0305A', '#6A4FC9'];
  const shared = {};
  const key = (n, f) => shared[n] || (shared[n] = f());

  function topGroup(o) { let q = o; while (q.parent && q.parent !== scene) q = q.parent; return q }

  function build(D) {
    const u = D.userData.wyDoor;
    D.updateWorldMatrix(true, false);
    const pos = new T.Vector3(), quat = new T.Quaternion(), scl = new T.Vector3();
    D.matrixWorld.decompose(pos, quat, scl);
    const W = u.w * scl.x, H = u.h * scl.y;   // 建築有縮放時，門的實際大小跟著縮放
    // 門的座標：原點在門的正中下緣、門面上；x 往右、y 往上、z 朝外
    const off = new T.Vector3(0, u.bottom ? 0 : -H / 2, (u.zf || 0) * scl.z).applyQuaternion(quat);
    const F = new T.Matrix4().compose(pos.clone().add(off), quat, new T.Vector3(1, 1, 1));
    const Fi = F.clone().invert();
    const root = topGroup(D), parts = [], bb = new T.Box3(), m4 = new T.Matrix4();
    root.updateMatrixWorld(true);
    root.traverse(o => {
      if (!o.isMesh || o.isInstancedMesh || !o.geometry || !o.visible || (o.material && o.material.visible === false)) return;   /* 12-11 C：隱形的點擊範圍（wyOldHit）不當門板 */
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      bb.copy(o.geometry.boundingBox).applyMatrix4(m4.copy(Fi).multiply(o.matrixWorld));
      const inX = bb.min.x >= -W / 2 - .06 && bb.max.x <= W / 2 + .06, bar = !!u.bars && Math.abs((bb.min.x + bb.max.x) / 2) < .06 && bb.max.x - bb.min.x <= W + .45 && bb.max.y - bb.min.y < .36;
      if ((inX || bar) && bb.min.y >= -.1 && bb.max.y <= H + .14 && bb.min.z >= -.5 && bb.max.z <= .42) parts.push(o);
    });
    if (!parts.includes(D)) parts.push(D);
    // 家庭島：玻璃後面畫的是室內，開門時室內畫面要留著不動，只有門框和玻璃打開
    if (u.see) { const i = parts.indexOf(D); if (i >= 0) parts.splice(i, 1) }
    // 門後面露出的暖光（只在開門時顯示）：位置在門板後面第一個表面前一點點
    // 門的中間如果原本沒有直線（家庭島、企業島），補一條細金線：關著時看得出是兩扇門，打開時每扇都有完整的邊框
    let hasMid = false, goldM = null;
    let mw = .07;
    for (const o of parts) { bb.copy(o.geometry.boundingBox).applyMatrix4(m4.copy(Fi).multiply(o.matrixWorld)); const cx = (bb.min.x + bb.max.x) / 2, w = bb.max.x - bb.min.x, h = bb.max.y - bb.min.y; if (w < .2 && h > H * .6) mw = w;
      if (Math.abs(cx) < .08 && w < .3 && h > H * .6) hasMid = true;
      const c = o.material && o.material.color; if (c && !goldM && w < .2 && c.r > .7 && c.g > .5 && c.b < .6) goldM = o.material }
    if (!hasMid) { if (!goldM) goldM = key('dgold', () => new T.MeshStandardMaterial({ color: '#D9B46A', metalness: .5, roughness: .3 }));
      const mid = new T.Mesh(key('midG', () => new T.BoxGeometry(1, 1, 1)), goldM); mid.matrixAutoUpdate = false;
      mid.matrix.copy(F).multiply(new T.Matrix4().compose(new T.Vector3(0, H / 2, .07), new T.Quaternion(), new T.Vector3(mw, H, .06)));
      mid.matrixWorld.copy(mid.matrix); scene.add(mid); parts.push(mid) }
    // 門後第一個表面：找門框範圍內、不是門板的東西，取最前面那一面，暖光貼在它前面一點點
    let backZ = -.04;
    root.traverse(o => { if (!o.isMesh || o.isInstancedMesh || !o.visible || parts.includes(o) || !o.geometry) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); bb.copy(o.geometry.boundingBox).applyMatrix4(m4.copy(Fi).multiply(o.matrixWorld));
      if (bb.min.x <= -W * .3 && bb.max.x >= W * .3 && bb.min.y <= H * .3 && bb.max.y >= H * .7 && bb.max.z < .05 && bb.max.z > -.7) backZ = Math.max(backZ, bb.max.z + .012) });
    const warmM = key('warm', () => new T.MeshBasicMaterial({ color: '#FFD49A', polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    let warmG;
    if (u.bottom) { const s = new T.Shape(), a = H - W / 2; s.moveTo(-W / 2, 0); s.lineTo(W / 2, 0); s.lineTo(W / 2, a); s.absarc(0, a, W / 2, 0, Math.PI, false); s.lineTo(-W / 2, 0); warmG = new T.ShapeGeometry(s, 20) }
    else { warmG = new T.PlaneGeometry(W, H); warmG.translate(0, H / 2, 0) }
    const warm = new T.Mesh(warmG, warmM); warm.matrixAutoUpdate = false; warm.matrix.copy(F).multiply(new T.Matrix4().makeTranslation(0, 0, backZ)); warm.visible = false; scene.add(warm);
    // 左右兩扇：鉸鏈在門的兩側，用「剪一半」的方式畫各自那一半（形狀資料共用，不複製）
    const leaves = [];
    for (const s of [-1, 1]) {
      const piv = new T.Group(); piv.matrixAutoUpdate = false; piv.visible = false; scene.add(piv);
      const base = F.clone().multiply(new T.Matrix4().makeTranslation(s * W / 2, 0, 0));
      const baseI = base.clone().invert();
      const local = new T.Plane(new T.Vector3(s < 0 ? -1 : 1, 0, 0), W / 2);   // 只留靠鉸鏈那一半
      const plane = new T.Plane(); const matCache = new Map();
      for (const p of parts) {
        const mats = Array.isArray(p.material) ? p.material : [p.material];
        const cm = mats.map(m => { if (!matCache.has(m)) { const c = m.clone(); c.clippingPlanes = [plane]; c.clipShadows = true; matCache.set(m, c) } return matCache.get(m) });
        const c = new T.Mesh(p.geometry, Array.isArray(p.material) ? cm : cm[0]);
        c.matrixAutoUpdate = false; c.matrix.copy(baseI).multiply(p.matrixWorld); c.castShadow = false; c.receiveShadow = p.receiveShadow;
        c.renderOrder = p.renderOrder; c.frustumCulled = false; piv.add(c);
      }
      if (u.see) { const gm = key('seeGlass', () => new T.MeshPhysicalMaterial({ color: '#FFFFFF', transparent: true, opacity: .18, roughness: .05, depthWrite: false, side: T.DoubleSide }));
        const gp = new T.Mesh(key('seeG', () => new T.PlaneGeometry(1, 1)), gm); gp.matrixAutoUpdate = false; gp.matrix.makeTranslation(-s * W / 4, H / 2, .06).multiply(new T.Matrix4().makeScale(W / 2, H, 1)); piv.add(gp) }
      leaves.push({ piv, base, s, local, plane });
    }
    const d = { isle: u.isle, F, W, H, parts, leaves, warm, u: 0, open: false, backZ, see: !!u.see };
    const center = new T.Vector3(0, 0, 0).applyMatrix4(F); d.center = center;
    d.normal = new T.Vector3(0, 0, 1).transformDirection(F);
    doors[u.isle] = d;
    // 地墊：評估後室外不放（古典門廊配地毯不協調），只保留茶水間室內的
    return d;
  }

  // 門口地墊：奶油色圓毯＋一圈各島顏色的花邊（一次畫完）＋細金線
  function mat(d) {
    const p = new T.Vector3(0, 0, Math.max(2.4, d.W * .6 + 1.6)).applyMatrix4(d.F);
    const rc = new T.Raycaster(new T.Vector3(p.x, p.y + 6, p.z), new T.Vector3(0, -1, 0), 0, 14);
    const ms = []; scene.traverse(o => { if (o.isMesh && !o.isInstancedMesh && o.visible && !(o.material && o.material.visible === false)) { let v = true; for (let q = o; q; q = q.parent) if (!q.visible) { v = false; break } if (v) ms.push(o) } }); /* 12-11 C：地墊只放在看得到的地面上（不量隱形的點擊範圍；舊建築已不建立） */ const hit = rc.intersectObjects(ms, false).find(h => h.face && Math.abs(h.face.normal.y) > .6);
    const y = hit ? hit.point.y : p.y;
    const g = new T.Group(); g.position.set(p.x, y, p.z); g.rotation.y = Math.atan2(d.normal.x, d.normal.z); scene.add(g);
    const cream = key('cream', () => new T.MeshStandardMaterial({ color: '#FFF4E6', roughness: .85, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
    const gold = key('gold', () => new T.MeshStandardMaterial({ color: '#E2BE72', metalness: .5, roughness: .3, emissive: '#5a4214', polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
    const col = new T.MeshStandardMaterial({ color: ISLE[d.isle] || '#22346B', roughness: .6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const R = 1.25;
    const c = new T.Mesh(key('rugG', () => new T.CircleGeometry(1, 36)), cream); c.scale.setScalar(R); c.rotation.x = -Math.PI / 2; c.position.y = .03; g.add(c);
    const r = new T.Mesh(key('ringG', () => new T.RingGeometry(.86, .91, 36)), gold); r.scale.setScalar(R); r.rotation.x = -Math.PI / 2; r.position.y = .034; g.add(r);
    const n = 16, sc = new T.InstancedMesh(key('scG', () => new T.CircleGeometry(.2, 14)), col, n), o = new T.Object3D();
    for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; o.position.set(Math.cos(a) * R * 1.02, .028, Math.sin(a) * R * 1.02); o.rotation.set(-Math.PI / 2, 0, 0); o.updateMatrix(); sc.setMatrixAt(k, o.matrix) }
    g.add(sc);
    d.mat = g;
  }

  function setOpen(d, u) {
    d.u = u; const on = u > .002;
    if (on !== d.open) { d.open = on; for (const p of d.parts) p.visible = !on; d.warm.visible = on && !d.see; for (const L of d.leaves) L.piv.visible = on }
    if (!on) return;
    const ang = u * 1.2;
    for (const L of d.leaves) {
      // 往外打開（朝玩家這側），門板看得見；左扇繞 y 負向、右扇正向
      L.piv.matrix.copy(L.base).multiply(new T.Matrix4().makeRotationY(L.s < 0 ? -ang : ang));
      L.piv.matrixWorld.copy(L.piv.matrix);
      for (const c of L.piv.children) c.matrixWorld.multiplyMatrices(L.piv.matrixWorld, c.matrix);
      L.plane.copy(L.local).applyMatrix4(L.piv.matrixWorld);
    }
  }

  function scan() {
    scene.traverse(o => { if (o.isMesh && o.userData && o.userData.wyDoor && !doors[o.userData.wyDoor.isle]) { try { build(o) } catch (e) { console.error('door', e) } } });
    return Object.keys(doors).length;
  }

  // 進門動畫：門打開 → 人物面向門、轉一圈＋叮咚 → 往前走兩步 → 進去
  let busy = false;
  /* 12-10 B：進館轉場（傳送門 2.5 秒＋走進大門 1.1～1.7 秒）全程暫停新的操作輸入（點地走路、搖桿按下、點建築、鍵盤），切進館內才恢復；
     「跳過」按鈕例外可點（依按鈕文字／data-wy-skip 判斷）。上鎖時 window.__wyInDoorLock=1，島上走路迴圈據此清掉點地目標、忽略已按著的搖桿；放開手指／按鍵照常通過，搖桿不會卡住。保險：最長 5.1 秒（傳送門 2.3＋走進門 1.2＋緊急延長 0.6＋1）自動解除 */
  let inLock = false, lockT = 0; const setLock = on => { inLock = on; window.__wyInDoorLock = on ? 1 : 0; clearTimeout(lockT); if (on) lockT = setTimeout(() => { inLock = false; window.__wyInDoorLock = 0 }, 5100) };
  /* 12-10 21:59 陳老闆：傳送門進館，走進門最後 0.45 秒：柔光亮起 0.35 秒＋全亮停 0.1 秒；切進館內後，館內從這片光裡淡開 0.4 秒（22:01 定）。
     顏色＝島色 35%＋暖白 65%（柔和淺色、不閃、晚上不刺眼）：城堡寶藍、訴訟橘、醫療綠、家庭玫瑰、企業紫。光從大門位置長出來，最後整個畫面是同一片柔光；動畫只用透明度與縮放（手機顯示晶片處理，主程式忙時也順） */
  const GC = { 0: '#2F56B8', 1: '#E07B3C', 2: '#2E9B74', 3: '#C24468', 4: '#7A5BD6' };
  const soft = hex => { const n = parseInt(hex.slice(1), 16), W = [255, 246, 232]; const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v, k) => Math.round(v * .35 + W[k] * .65)); return 'rgb(' + c.join(',') + ')' };
  /* 12-10 B（三線實測：YES 與柔光差 2 秒、柔光沒從大門長出來）：柔光改成程式逐格驅動（原本是 CSS 過渡，跟程式時鐘分開跑，第一格永遠是透明，
     下一格若剛好是切進館內那很重的一格，柔光就晚到那格之後才看得到）。現在：
     1) YES 播出的同一格就把柔光放上去，而且這一格顯示的就是「這一格實際會停留在螢幕上那段時間」的進度（進度＝已過時間＋上一格長度）；
        正常 60 格時第一格約 5% 進度（跟原本看起來一樣），測試機一格 0.6 秒時第一格就是全亮——任何幀率下 YES 與柔光同一格出現；
     2) 長出（0.35 秒）與淡開（0.4 秒）都照真實時間（performance.now）算，緩動曲線跟原本 CSS 一模一樣（ease-out／cubic-bezier(.3,.6,.4,1)／ease-in-out）；
     3) 柔光全亮那一格畫到螢幕上之後，才准切進館內（wy-doors 走進門迴圈判斷 glowShown），重的那一格不會把柔光吃掉。逐格紀錄 window.__wyGlowLog */
  const bez = (x1, y1, x2, y2) => x => { if (x <= 0) return 0; if (x >= 1) return 1; let t = x; for (let k = 0; k < 8; k++) { const cx = 3 * x1 * t * (1 - t) * (1 - t) + 3 * x2 * t * t * (1 - t) + t * t * t - x, dx = 3 * x1 * (1 - t) * (1 - t) + 6 * (x2 - x1) * t * (1 - t) + 3 * (1 - x2) * t * t; if (Math.abs(cx) < 1e-5 || !dx) break; t = Math.min(1, Math.max(0, t - cx / dx)) } return 3 * y1 * t * (1 - t) * (1 - t) + 3 * y2 * t * t * (1 - t) + t * t * t };
  const eOut = bez(0, 0, .58, 1), eGrow = bez(.3, .6, .4, 1), eIO = bez(.42, 0, .58, 1);
  const GLOG = () => { const L = window.__wyGlowLog || (window.__wyGlowLog = []); if (L.length > 80) L.splice(0, L.length - 80); return L };
  let glowEl = null, glowT = 0;
  const glowShown = () => !glowEl || (!!glowEl._fullT && performance.now() > glowEl._fullT + 1);
  const glowStart = (i, d, fd, seal) => { try { glowEnd(true); const col = soft(GC[i] || GC[0]); let x = innerWidth / 2, y = innerHeight * .45, src = 'mid'; try { const c = game.cams && game.cams().camera; if (c && d && d.center) { c.updateMatrixWorld(); const v = new T.Vector3(d.center.x, (d.center.y || 0) + (d.H || 3) * .5, d.center.z).project(c); if (v.z < 1 && Math.abs(v.x) < 1.6 && Math.abs(v.y) < 1.6) { x = (v.x * .5 + .5) * innerWidth; y = (-v.y * .5 + .5) * innerHeight; src = 'door' } } } catch (e) { }
      const el = document.createElement('div'); el.id = 'wyDoorGlow'; el.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:600vmax;height:600vmax;margin:-300vmax 0 0 -300vmax;border-radius:50%;pointer-events:none;z-index:2147481000;background:radial-gradient(circle,${col} 0%,${col} 50%,rgba(255,246,232,0) 72%);opacity:0;transform:scale(.06);will-change:opacity,transform`;
      const t0 = performance.now(); let fdm = Math.max(8, Math.min(1000, fd || 16.7)), lt = t0; el._t0 = t0;
      const put = n => { const p = Math.min(1, (n - t0 + fdm) / 350); el.style.opacity = eOut(p).toFixed(3); el.style.transform = 'scale(' + (.06 + .94 * eGrow(p)).toFixed(4) + ')'; return p };
      const p0 = put(t0); document.body.appendChild(el); glowEl = el; GLOG().push(['start', Math.round(t0), i, src, Math.round(x), Math.round(y), +p0.toFixed(2), Math.round(fdm)]);
      if (p0 >= 1) el._fullT = t0; else { const tick = () => { if (glowEl !== el) return; const n = performance.now(); fdm = Math.max(8, Math.min(1000, n - lt)); lt = n; if (put(n) >= 1) { el._fullT = n; GLOG().push(['full', Math.round(n), i]); return } requestAnimationFrame(tick) }; requestAnimationFrame(tick) }
      /* 11:0x 陳老闆（11:04 定案乙）：門口版（fix_door2，同館再進）柔光正中加 Logo 圓章，樣式與傳送門 wy-zero iris 的圓章完全相同（52px 白底白邊、金框 #D9B56A、office-logo-256.png 41px）；
         柔光接近全亮時浮現、全亮時完整顯示，之後跟著柔光一起淡出（透明度跟柔光同步），柔光收掉時一起移除；不加長任何時間 */
      if (seal) { el._seal = 1; const lg = document.createElement('div'); lg.id = 'wyDoorSeal'; lg.style.cssText = 'position:fixed;left:50%;top:50%;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;background:#fff;border:3px solid #fff;box-sizing:border-box;box-shadow:0 0 0 3px #D9B56A,0 9px 14px #0004;display:grid;place-items:center;opacity:0;pointer-events:none;z-index:2147481001;will-change:opacity';
        lg.innerHTML = '<img src="office-logo-256.png" alt="" style="width:41px;height:41px;object-fit:contain">'; document.body.appendChild(lg); let full = false;
        const sk = () => { if (!el.parentNode) { lg.remove(); return } const o = Math.max(0, Math.min(1, parseFloat(el.style.opacity) || 0)); if (el._fullT) full = true; lg.style.opacity = (full ? o : Math.max(0, (o - .7) / .3)).toFixed(3); requestAnimationFrame(sk) }; requestAnimationFrame(sk); setTimeout(() => { if (lg.parentNode) lg.remove() }, 6000) }
      clearTimeout(glowT); glowT = setTimeout(() => glowEnd(), 3500) /* 保險：萬一沒切進館內，最多 3.5 秒後也收掉 */ } catch (e) { } };
  const glowEnd = now => { const el = glowEl; if (!el) return; if (!now && el._seal) { const w = (el._fullT ? el._fullT : performance.now()) + 800 - performance.now(); if (w > 0) { clearTimeout(glowT); glowT = setTimeout(() => glowEnd(), w + 10); return } } /* 13:3x 陳老闆 13:23：門口版柔光全亮後 Logo 圓章固定停 0.8 秒才一起淡出（門口版總長跟著加長） */ glowEl = null; clearTimeout(glowT); if (now) { el.remove(); return }
    const o0 = Math.max(0, Math.min(1, parseFloat(el.style.opacity) || 0)), t0 = performance.now(); let lt = t0, fdm = 16.7; GLOG().push(['end', Math.round(t0), +o0.toFixed(2)]);
    const tick = () => { const n = performance.now(); fdm = Math.max(8, Math.min(1000, n - lt)); lt = n; const p = Math.min(1, (n - t0 + fdm) / 400); el.style.opacity = (o0 * (1 - eIO(p))).toFixed(3); if (p >= 1) { el.remove(); GLOG().push(['gone', Math.round(n)]); return } requestAnimationFrame(tick) }; requestAnimationFrame(tick); setTimeout(() => { if (el.parentNode) el.remove() }, 1500) };
  const isSkip = t => { try { const el = t && t.closest ? t.closest('[data-wy-skip],button,a,[role=button]') : null; return !!el && (!!(el.dataset && el.dataset.wySkip) || /跳過|skip/i.test(el.textContent || '')) } catch (e) { return false } };
  ['pointerdown', 'mousedown', 'touchstart', 'click', 'keydown'].forEach(ev => window.addEventListener(ev, e => { if (!inLock || isSkip(e.target)) return; e.stopImmediatePropagation(); if (e.cancelable) e.preventDefault() }, { capture: true, passive: false }));
  const insideNow = () => { try { return !!(game.inside && game.inside()) } catch (e) { return false } };
  function enterSeq(i, done) {
    const d = doors[i], A = game.actor && game.actor();
    if (busy) return;
    /* 13:4x 主線（陳老闆 iPhone 進館沒有轉場、沒有 Logo）：根因＝wy-zero.en.js 原本在 wy-doors 最後才動態載入，第一次（無快取）點建築時傳送門還沒就緒，走了沒有轉場的備用分支。
       改成：傳送門還沒就緒就先等它（最多 8 秒，期間鎖住不重複觸發），就緒後照正常傳送門；真的等不到才走備用分支（備用分支也有柔光＋Logo 圓章 0.8 秒） */
    /* 13:4x：這一館的大門還沒找到（島剛載好，大門每 2 秒掃一次）→ 立刻再掃，最多等 8 秒找到大門再走傳送門；原本直接無轉場進館 */
    if (!d && i >= 0 && i <= 4 && !enterSeq.dwaited) { try { scan() } catch (e) { } if (!doors[i]) { busy = true; const t0d = performance.now(); const iv2 = setInterval(() => { try { scan() } catch (e) { } if (doors[i] || performance.now() - t0d > 8000) { clearInterval(iv2); busy = false; enterSeq.dwaited = 1; try { enterSeq(i, done) } finally { enterSeq.dwaited = 0 } } }, 250); return } return enterSeq(i, done) }
    if (!(window.wyZero && window.wyZero.portal) && window.__wyZeroReady && !enterSeq.waited && i !== 5) { busy = true; const go = () => { if (enterSeq.waiting !== i) return; enterSeq.waiting = null; busy = false; enterSeq.waited = 1; try { enterSeq(i, done) } finally { enterSeq.waited = 0 } }; enterSeq.waiting = i; Promise.race([window.__wyZeroReady, new Promise(r => setTimeout(r, 8000))]).then(go, go); return }
    /* 13:4x：備用分支（沒有傳送門）也要有柔光＋Logo 圓章：柔光亮起 0.4 秒後切進館內，Logo 在柔光全亮後停 0.8 秒再淡出 */ const fbGo = fn => { if (i === 5) { fn(); return } try { glowStart(i, d, 16, 1) } catch (e) { } setTimeout(() => { fn(); requestAnimationFrame(() => requestAnimationFrame(() => { try { glowEnd() } catch (e) { } })) }, 420) };
    try { if (window.__wyRoomPend && window.__wyRoomPend(i)) return } catch (e) { }   /* 12-10 A：這一館已經在進（等館內讀回中），再點不重播傳送門 */
    if (!d || !A) { if (!(i === 5 && window.wyZero)) { try { window.wyVoice && window.wyVoice('yes') } catch (e) { } } done(); return }
    /* 12-10 B 修正：傳送門開始那一格不做任何準備（原本城堡圖片準備＋畫面效果程式準備都擠在第一格，那一格是其他館的 3～4 倍）；第二格起才開始，各自分小塊做。原本一線的兩行照舊呼叫，只是延後到第二格 */
    let prepP = null; const prepNow = () => { if (prepP) return prepP; const ps = [];
      if (i === 0) { try { window.__wyCastlePrep && window.__wyCastlePrep() } catch (e) { } }
      if (i >= 1 && i <= 4) { try { ps.push(window.__wyParkLoad && window.__wyParkLoad(i)) } catch (e) { } }   /* 12-10 A：四館收起來的館內東西，傳送門一開始就讀回（2.5 秒內放好） */
      /* 12-10 B：目的地那一館的先編（真正畫的版本：切面、透明洞、影子）提到最優先，傳送門＋走進門期間做完（每格 ≤6ms，其他館讓路） */ try { ps.push(window.__wyPrewarmNow && window.__wyPrewarmNow(i)) } catch (e) { } /* 12-10 B：目的地（城堡 1 樓／四館）的畫面效果程式若背景還沒輪到，走進傳送門當下立刻準備，2.5 秒轉場內完成 */ try { ps.push(window.__wyWarmNow && window.__wyWarmNow(i)) } catch (e) { } /* 12-10 B：已確定要進館，館內圖片也分段先送進顯示晶片（走進門那幾秒做完，第一個館內畫面不用等） */ if (i >= 1 && i <= 4) { try { ps.push(window.__wyTexUp && window.__wyTexUp(i)) } catch (e) { } }
      return prepP = Promise.all(ps.map(q => Promise.resolve(q).catch(() => { }))) };
    requestAnimationFrame(() => requestAnimationFrame(prepNow));
    /* 18:26 測試線實測：走到門口進館、遠處點城堡會連播兩次傳送門 → 傳送門一開始就鎖住（跟點建築那條路一樣設 __wyInDoor），並讓這扇門的自動進門要走開 3 公尺才會再觸發 */
    if (window.wyZero && window.wyZero.portal && !insideNow()) { window.__wyInDoor = 1; clearTimeout(window.__wyInDoorT); window.__wyInDoorT = setTimeout(() => { window.__wyInDoor = 0 }, 6000); try { armed[String(i)] = false } catch (e) { } }   /* 18:00：城堡的圖片在轉場這 2.5 秒內分批送進顯示晶片 */
    if (window.wyZero && window.wyZero.portal && !insideNow()) { /* v565 陳老闆 12-08：從遠處點建築改用各島傳送門（道具落下變成圓 → 走進去 → 目的地走出來同時開門）；12-10 陳老闆：進館一律走傳送門，走到門口自動進去、門附近點門／點建築、遠處點建築都同一個流程（含 YES, WE DO!，總長 2.5 秒） */ busy = true; window.__wyDoorBusy = true; const tg = frontOf(String(i)) || { x: d.center.x, z: d.center.z }; /* 12-10 19:05 陳老闆：傳送門 2.5 秒出現在大門前（門同時打開）→ 角色自動走進大門約 1.1 秒 → 才切到館內，準備時間從 2.5 秒變約 3.6 秒；走到門裡時館內還沒準備好，就順著同一步伐再往裡走（最多多 0.6 秒），不停住、不空白，時間到一律切進去 */ let ready = !(i >= 0 && i <= 4); if (!ready) { requestAnimationFrame(() => requestAnimationFrame(() => { try { prepNow().then(() => { ready = true }) } catch (e) { ready = true } })) } /* 12-10 B 修正（訴訟館卡在門口）：切進館內前重新標記「正在進門」。原本只在傳送門開始時標記 6 秒，轉場被拖慢（測試機、手機忙）超過 6 秒時，進館程式會以為是新的進門要求、又叫一次進門流程，人就停在門口；
         現在切進去的當下一定標記好，直接進館；萬一還在外面（例如程式出錯），立刻再進一次（進館是同步完成的，不會進兩次） */ const goIn = () => { window.__wyDoorEnterT = performance.now(); /* game-ui 用：這次進館是傳送門走進門，館名翻牌不出聲 */ try { (window.__wySeqLog = window.__wySeqLog || []).push([Math.round(performance.now()), i, 'goIn', 'busy' + (busy ? 1 : 0)]) } catch (e) { } const hadGlow = !!glowEl; if (hadGlow) { window.__wyPortalGlow = 1; try { window.__wyQuietUntil = Math.max(window.__wyQuietUntil || 0, performance.now() + 4000) } catch (e) { } } window.__wyInDoor = 1; clearTimeout(window.__wyInDoorT); window.__wyInDoorT = setTimeout(() => { window.__wyInDoor = 0 }, 6000); let err = null; try { done() } catch (e) { err = e; console.error('door enter', e) } /* 12-10 B（配合一線 wy-memfree 延後進館）：館內還在讀回、進館延後中（__wyRoomPend）→ 不算沒進館、不重試；柔光一直包著（一線的米白等待層藏在下面不顯示，兩層不會一前一後淡出）、鎖定不解、柔光也不准換成島色光圈；等真的進館了，才照原本 0.4 秒從柔光淡開並解鎖 */ const pendNow = () => { try { return !!(window.__wyRoomPend && window.__wyRoomPend(i)) } catch (e) { return false } }; const LG = window.__wyGoInLog || (window.__wyGoInLog = []); if (!insideNow() && pendNow()) { LG.push({ t: Math.round(performance.now()), i, inside: false, pend: 1, inDoor: window.__wyInDoor }); setLock(true); if (hadGlow) { clearTimeout(glowT); glowT = setTimeout(() => glowEnd(), 16000) } /* 柔光的 3.5 秒自動收掉保險延長到等完為止 */ const tw = performance.now(); let tl = tw; const wait = () => { const now = performance.now(), vv = document.getElementById('wyRoomWaitVeil'); if (hadGlow && vv && vv.style.visibility !== 'hidden') vv.style.visibility = 'hidden'; if (insideNow()) { window.__wyPortalGlow = 0; window.__wyDoorEnterT = now; setLock(false); LG.push({ t: Math.round(now), i, inside: true, pendMs: Math.round(now - tw) }); if (hadGlow) requestAnimationFrame(() => requestAnimationFrame(() => glowEnd())); if (vv) setTimeout(() => { vv.style.visibility = '' }, 700); return } if (now - tl > 2000) { tl = now; setLock(true); if (hadGlow && glowEl) { clearTimeout(glowT); glowT = setTimeout(() => glowEnd(), 4000) } } /* 延後期間每 2 秒重新上鎖、柔光保險同步延長，不會提早解鎖或收掉柔光 */ /* 12-11 B（三線 b4：讀回卡 15 秒時，原本保險在 15 秒放手：柔光收掉、解鎖，但一線的延後進館還在排隊，補進一次被當成重複而略過，人就半卡在門外，直到讀回完成才突然進館）：改成——還在延後進館中就一直等（柔光蓋著、輸入鎖著），一線的讀回不論成功失敗都會接著進館（p.then(go, go)），所以一定會進去；延後結束卻沒進館 → 立刻補進，0.4 秒再試、最多 3 次，期間柔光與鎖都保持；3 次都不行或延後超過 90 秒（讀回永遠不回）→ 明確收尾：柔光淡開、解鎖、清掉進門標記，人留在島上門前可再操作 */ const fail = why => { window.__wyPortalGlow = 0; window.__wyInDoor = 0; setLock(false); if (vv) vv.style.visibility = ''; LG.push({ t: Math.round(performance.now()), i, giveUp: why, inside: insideNow(), ms: Math.round(performance.now() - tw) }); console.warn('[wyGoIn] 延後進館放棄', why); if (hadGlow) glowEnd() }; const okIn = () => { const n2 = performance.now(); window.__wyPortalGlow = 0; window.__wyDoorEnterT = n2; setLock(false); LG.push({ t: Math.round(n2), i, inside: true, pendMs: Math.round(n2 - tw), late: 1 }); if (hadGlow) requestAnimationFrame(() => requestAnimationFrame(() => glowEnd())); if (vv) setTimeout(() => { vv.style.visibility = '' }, 700) }; if (!pendNow()) { LG.push({ t: Math.round(now), i, inside: insideNow(), pendEnd: 1, ms: Math.round(now - tw) }); let n = 0; const retry = () => { if (insideNow()) { okIn(); return } if (pendNow()) { tl = performance.now(); requestAnimationFrame(wait); return } if (++n > 3) { fail('retry'); return } setLock(true); if (hadGlow && glowEl) { clearTimeout(glowT); glowT = setTimeout(() => glowEnd(), 4000) } window.__wyInDoor = 1; try { done() } catch (e) { console.error('door enter after pend', e) } if (insideNow()) { okIn(); return } setTimeout(retry, 400) }; retry(); return } if (now - tw > 90000) { fail('pend90s'); return } requestAnimationFrame(wait) }; requestAnimationFrame(wait); if (err) setTimeout(() => { throw err }); return } if (!insideNow() && !busy) { window.__wyInDoor = 1; try { done() } catch (e) { err = err || e; console.error('door enter retry', e) } } /* 12-10 B：記錄每次切進館內的結果，沒進去就留下原因；出錯不再吞掉（丟到下一輪讓頁面錯誤看得到） */ window.__wyPortalGlow = 0; /* 館內第一個畫面畫好之後才從柔光淡開 */ if (hadGlow) requestAnimationFrame(() => requestAnimationFrame(() => glowEnd())); LG.push({ t: Math.round(performance.now()), i, inside: insideNow(), inDoor: window.__wyInDoor, busy, err: err ? String((err && err.stack) || err).slice(0, 300) : null }); if (!insideNow()) { if (pendNow()) { LG.push({ t: Math.round(performance.now()), i, pendLate: 1 }) } else { console.warn('[wyGoIn] 沒進館', JSON.stringify(LG[LG.length - 1])); /* 保險：0.4 秒後再試，最多 3 次（期間沒有新的進門流程、也不是延後進館中才試） */ let n = 0; const again = () => { if (insideNow() || busy || pendNow() || ++n > 3) return; window.__wyInDoor = 1; try { done() } catch (e) { console.error('door enter again', e) } LG.push({ t: Math.round(performance.now()), i, again: n, inside: insideNow() }); if (!insideNow()) setTimeout(again, 400) }; setTimeout(again, 400) } } if (err) setTimeout(() => { throw err }) }; setLock(true); window.__wyPerfOn = performance.now() + 6000; /* 12-10 B 除錯：記下這次進門每一步的時間（傳送門開始、走進門開始、切進館內），查「走進門後沒進館」 */ const SL = window.__wySeqLog || (window.__wySeqLog = []); const seqN = (k, x) => { try { SL.push([Math.round(performance.now()), i, k, x === undefined ? '' : x]); if (SL.length > 60) SL.shift() } catch (e) { } }; let dvSeal = 0; seqN('portal'); /* 12-10 B 量測：傳送門＋走進門期間記錄超過 8ms 的畫面與單一工作（window.__wyPerf） */ (WYDV.last === i && i !== 5 ? (cb => { dvSeal = 1; doorVer(i, d, tg, setOpen, cb) }) : (cb => { dvSeal = 0; window.wyZero.portal(i, d, tg, cb, setOpen, { noVoice: true }) }))(() => { /* 12-13 fix_door2：同館再進走門口版，其他照正常傳送門 */ const A2 = game.actor && game.actor(); if (!A2 || insideNow()) { setLock(false); try { window.wyZero.occEnd && window.wyZero.occEnd() } catch (e) { } busy = false; window.__wyDoorBusy = false; goIn(); setTimeout(() => setOpen(d, 0), 1600); return } seqN('walk', insideNow() ? 'in' : 'out'); try { setOpen(d, 1) } catch (e) { } const q0 = A2.position.clone(); const fw = new T.Vector3(d.center.x - q0.x, 0, d.center.z - q0.z); const ds = fw.length(); if (ds > 1e-3) fw.divideScalar(ds); else if (d.normal) fw.set(-d.normal.x, 0, -d.normal.z).normalize(); else fw.set(0, 0, -1); A2.rotation.y = Math.atan2(fw.x, fw.z); const W1 = Math.max(.8, Math.min(3, ds - .1)), D1 = 1.2, v1 = W1 / D1; const ts = performance.now(); let last = ts, gone = 0, ext = 0, glowOn = 0, gw = 0; const wk = () => { const n = performance.now(), t = (n - ts) / 1000, fdm = n - last, dt = Math.min(.05, fdm / 1000); last = n; if (!glowOn && t >= D1 - .45) { glowOn = 1; glowStart(i, d, fdm, dvSeal); /* 22:03 陳老闆：柔光亮起這一刻播 YES, WE DO!（原音量；傳送門裡不再播，整個進館只播這一次；聲音跟畫面無關，切進館內不會中斷） */ try { window.wyVoice ? window.wyVoice('yes') : (window.wySfx && window.wySfx('ding')) } catch (e) { } } if (t < D1) { const k = t / D1, e = k < .25 ? 1.142857 * k * k / .5 : 1.142857 * (.125 + (k - .25)); /* 起步 0.28 秒加速，之後等速走進門 */ A2.position.x = q0.x + fw.x * W1 * Math.min(1, e); A2.position.z = q0.z + fw.z * W1 * Math.min(1, e) } else if (!ready && t < D1 + .6) { if (!ext) { ext = 1; window.__wyDoorExtN = (window.__wyDoorExtN || 0) + 1 } /* 緊急延長觸發次數（目標 0） */ gone += v1 * 1.142857 * .8 * dt; A2.position.x = q0.x + fw.x * (W1 + gone); A2.position.z = q0.z + fw.z * (W1 + gone) } else if (glowOn && !glowShown() && t < D1 + 1.4) { /* 12-10 B：柔光全亮那一格還沒畫到螢幕上 → 多等一格才切進館內（60 格時不會發生；測試機／慢手機才會多一格） */ if (!gw) { gw = 1; window.__wyGlowWaitN = (window.__wyGlowWaitN || 0) + 1 } } else { setLock(false); try { window.wyZero.occEnd && window.wyZero.occEnd() } catch (e) { } busy = false; window.__wyDoorBusy = false; goIn(); setTimeout(() => setOpen(d, 0), 1600); return } requestAnimationFrame(wk) }; requestAnimationFrame(wk) }); return }
    if (Math.hypot(A.position.x - d.center.x, A.position.z - d.center.z) > 9) { /* v553 陳老闆：從遠處點建築也一樣：門打開 0.6 秒＋YES, WE DO! 再進去 */ busy = true; window.__wyDoorBusy = true; try { window.wyVoice && window.wyVoice('yes') } catch (e) { } const tf = performance.now(); const sf = () => { const k = Math.min(1, (performance.now() - tf) / 600); setOpen(d, k * k * (3 - 2 * k)); if (k < 1) requestAnimationFrame(sf); else { fbGo(() => { busy = false; window.__wyDoorBusy = false; done(); setTimeout(() => setOpen(d, 0), 1600) }) } }; requestAnimationFrame(sf); return }   /* v510：從遠處進去也要聽到 YES WE DO */   // 從遠處點建築：直接進去
    busy = true; window.__wyDoorBusy = true;
    const p0 = A.position.clone(), face = Math.atan2(d.center.x - p0.x, d.center.z - p0.z);
    let r0 = A.rotation.y; const dr = Math.atan2(Math.sin(face - r0), Math.cos(face - r0));
    const fwd = new T.Vector3(d.center.x - p0.x, 0, d.center.z - p0.z); const dist = fwd.length(); fwd.normalize();
    const walk = Math.max(0, Math.min(2.2, dist - 1.2));
    const t0 = performance.now(); let spun = false;
    const step = () => {
      const t = (performance.now() - t0) / 1000, sm = v => v * v * (3 - 2 * v), cl = v => Math.max(0, Math.min(1, v));
      /* v553 陳老闆：進門統一短版：門 0.6 秒打開＋YES, WE DO!，人物轉向門、往前兩步就進去（不再轉一圈） */
      if (!spun) { spun = true; try { window.wyVoice ? window.wyVoice('yes') : (window.wySfx && window.wySfx('ding')) } catch (e) { } }
      setOpen(d, sm(cl(t / .6)));
      if (t < .3) A.rotation.y = r0 + dr * sm(cl(t / .3));
      else { A.rotation.y = face; const k = sm(cl((t - .3) / .55)); A.position.set(p0.x + fwd.x * walk * k, A.position.y, p0.z + fwd.z * walk * k) }
      if (t < .85) requestAnimationFrame(step);
      else { fbGo(() => { busy = false; window.__wyDoorBusy = false; done(); setTimeout(() => { A.rotation.y = face; setOpen(d, 0) }, 1600) }) }
    };
    requestAnimationFrame(step);
  }

  // v508 訴訟島中央大旗：旗桿底下加金色底座，看起來穩穩立在屋頂上
  function flagBase() { let F = null; scene.traverse(o => { if (o.name === 'WEIYANG_LITIGATION_FLAG') F = o }); if (!F || F.userData.wyBase) return; /* 12-15 陳老闆：手機上旗子沒插在屋頂 → 屋頂還沒蓋好就量會失敗，原本失敗後不再重試；改成成功才記號、失敗 1 秒後再量（最多 60 次） */
    const pole = F.children.find(c => c.geometry && c.geometry.type === 'CylinderGeometry'); if (!pole) return; F.updateMatrixWorld(true);
    const pp = pole.getWorldPosition(new T.Vector3()), ph = pole.geometry.parameters.height, bottom = pp.y - ph / 2;
    const ms = []; scene.traverse(o => { if (o.isMesh && !o.isInstancedMesh) { const m = o.material; if (!m || Array.isArray(m) || m.visible === false || (m.transparent && m.opacity < .05)) return; let v = true; for (let q = o; q; q = q.parent) if (!q.visible || q === F) { v = false; break } if (v) ms.push(o) } }); /* v516 進島要順：只留旗桿正下方那一條範圍內的東西來量屋頂高度，結果一樣、快很多 */{ const sp = new T.Sphere(), keep = []; for (const o of ms) { const g = o.geometry; if (!g) continue; if (!g.boundingSphere) g.computeBoundingSphere(); if (!g.boundingSphere) { keep.push(o); continue } sp.copy(g.boundingSphere).applyMatrix4(o.matrixWorld); const dx = Math.abs(sp.center.x - pp.x), dz = sp.center.z < pp.z - 2 ? pp.z - 2 - sp.center.z : sp.center.z > pp.z + 8 ? sp.center.z - pp.z - 8 : 0; if (dx <= sp.radius + .01 && dz <= sp.radius + .01) keep.push(o) } ms.length = 0; ms.push(...keep) }
    // 旗桿原本立在後面那棟（已拿掉）的屋頂上 → 移到主建築中央頂樓的正中間
    const rc = new T.Raycaster(); rc.far = 40; const S = [];
    /* v516 進島要順：上次量好的屋頂高度先用一條線確認，對得上就不用再量 50 次 */
    let fast = null; try { const K = [10.93, -30.3]; rc.set(new T.Vector3(pp.x, 40, K[1]), new T.Vector3(0, -1, 0)); const h0 = rc.intersectObjects(ms, false)[0]; if (h0 && Math.abs(h0.point.y - K[0]) < .03) { let ok = true; for (const dz of [-.4, .4]) { rc.set(new T.Vector3(pp.x, 40, K[1] + dz), new T.Vector3(0, -1, 0)); const h1 = rc.intersectObjects(ms, false)[0]; if (!h1 || Math.abs(h1.point.y - K[0]) > .05) ok = false } if (ok) fast = K } } catch (e) { }
    if (fast) { } else
    for (let z = pp.z - 2; z <= pp.z + 8; z += .2) { rc.set(new T.Vector3(pp.x, 40, z), new T.Vector3(0, -1, 0)); const h = rc.intersectObjects(ms, false)[0]; S.push([z, h ? +h.point.y.toFixed(2) : -1e9]) }
    // 找「一整片平的屋頂」（至少 1 公尺寬）裡最高的那片，避開圓徽這種薄薄的東西
    let best = null; for (let a = 0; a < S.length;) { let b2 = a; while (b2 + 1 < S.length && Math.abs(S[b2 + 1][1] - S[a][1]) <= .05) b2++; if (b2 - a >= 5 && S[a][1] > -1e8 && (!best || S[a][1] > best[0])) best = [S[a][1], S[a][0], S[b2][0]]; a = b2 + 1 }
    let top = null, z0 = null, z1 = null; if (best) { top = best[0]; z0 = best[1]; z1 = best[2] } if (fast) { top = fast[0]; z0 = z1 = fast[1] }
    if (window.__wyFlagTestFail > 0) { window.__wyFlagTestFail--; z0 = null }/* 測試用：模擬手機屋頂還沒蓋好 */ if (z0 === null) { F.userData.wyTry = (F.userData.wyTry || 0) + 1; if (F.userData.wyTry < 60) setTimeout(() => { try { flagBase() } catch (e) { } }, 1000); return } F.userData.wyBase = true; const y = top, zc = (z0 + z1) / 2;
    F.position.y += y - bottom - .05; F.position.z += zc - pp.z; F.matrixAutoUpdate = true; F.updateMatrix(); F.updateMatrixWorld(true); pp.z = zc; 
    const gm = new T.MeshStandardMaterial({ color: '#E2BE72', metalness: .6, roughness: .25, emissive: '#5a4214', emissiveIntensity: .3 });
    const b1 = new T.Mesh(new T.CylinderGeometry(.55, .7, .3, 24), gm); b1.position.set(pp.x, y + .15, pp.z); scene.add(b1);
    const b2 = new T.Mesh(new T.CylinderGeometry(.32, .42, .35, 20), gm); b2.position.set(pp.x, y + .47, pp.z); scene.add(b2);
    const b3 = new T.Mesh(new T.TorusGeometry(.2, .06, 8, 20), gm); b3.rotation.x = Math.PI / 2; b3.position.set(pp.x, y + .68, pp.z); scene.add(b3) }
  try { flagBase() } catch (e) { }
  const orig = game.enter;
  game.enter = i => enterSeq(i, () => orig(i));
  // 建築是陸續載入的：每 2 秒找一次門，五扇都找到就停
  /* 13:5x：大門程式改在一開始就設定，島陸續載入 → 每 0.5 秒找一次門（每座島載好就登記；訴訟館旗桿底座也一起補），五扇都找到就停；最多 3 分鐘 */
  let tries = 0; const iv = setInterval(() => { const n = scan(); try { flagBase() } catch (e) { } if (n >= 5 || ++tries > 360) clearInterval(iv) }, 500);
  /* v553 陳老闆：走到門口就自動進去（點門也可以）。先找每扇門前面走得到的那一點；出來時人在門口，要先走開 3 公尺才會再觸發 */
  const front = {}, armed = {}; let prevA = null;
  /* 12-11 B「提早拿」：依人物移動方向與速度預測要去哪一館（不等 18 公尺）。速度取最近幾次的平滑值；朝某館大門（夾角 37 度內）、預計 8 秒內走到、
     連續 3 次（約 0.45 秒）都指向同一館，就先呼叫 __wyPrepIn（一線讀回 __wyParkLoad＋目的地先編加速＋城堡 1F 圖片），同一館 3 秒內不重複。
     一次只預測一館（分數＝夾角越正、越快到越高），所以島上最多只多一館讀回，不會同時讀好幾館。
     window.__wyParkKeep(i)：給一線收起程式查詢——人在島上時，離人最近的那一館、以及 15 秒內預測要去的那一館「保留不收」。紀錄 window.__wyPredLog */
  const PV = { vx: 0, vz: 0, t: 0, n: 0, cand: null, keep: null, keepT: 0, near: null, nearD: 1e9 };
  window.__wyParkKeep = i => { try { if (game.inside && game.inside()) return false; const n = performance.now(); return (i === PV.near && PV.nearD < 60) || (i === PV.keep && n - PV.keepT < 15000) } catch (e) { return false } };
  const frontOf = k => { if (front[k] !== undefined) return front[k]; const d = doors[k]; const wa = window.wyWalkAllowed; if (!d || !wa) return null; let best = null; for (let r = 0; r <= 8; r += .25) { for (let a = 0; a < 32; a++) { const x = d.center.x + Math.cos(a / 32 * Math.PI * 2) * r, z = d.center.z + Math.sin(a / 32 * Math.PI * 2) * r; if (wa(x, z)) { best = { x, z }; break } } if (best) break } front[k] = best; return best };
  setInterval(() => { try {
    const A = game.actor && game.actor(); if (!A || busy || window.__wyInDoor || (game.inside && game.inside()) || document.getElementById('wyOp') || document.getElementById('wyTalk') || document.body.classList.contains('wyl-open') || window.__wyMagicOn || window.__wyMagicBusy) return;
    const mv = prevA ? { x: A.position.x - prevA.x, z: A.position.z - prevA.z } : null; prevA = { x: A.position.x, z: A.position.z };
    { const nt = performance.now(), dtS = Math.max(.05, Math.min(1, (nt - (PV.t || nt - 150)) / 1000)); PV.t = nt;
      if (mv) { const al = .35; PV.vx = PV.vx * (1 - al) + (mv.x / dtS) * al; PV.vz = PV.vz * (1 - al) + (mv.z / dtS) * al }
      const sp = Math.hypot(PV.vx, PV.vz); let best = null, bs = 0, nr = null, nd = 1e9;
      for (const k of ['0', '1', '2', '3', '4']) { const f = frontOf(k); if (!f) continue; const dx = f.x - A.position.x, dz = f.z - A.position.z, dd = Math.hypot(dx, dz); if (k !== '0' && dd < nd) { nd = dd; nr = +k }
        if (sp > .8 && dd > 1) { const cs = (PV.vx * dx + PV.vz * dz) / (sp * dd), eta = dd / sp; if (cs > .8 && eta < 8) { const sc = cs / (1 + eta); if (sc > bs) { bs = sc; best = +k } } } }
      PV.near = nr; PV.nearD = nd;
      if (best !== null) { if (PV.cand === best) PV.n++; else { PV.cand = best; PV.n = 1 } if (PV.n === 3) { try { window.__wyPrepIn && window.__wyPrepIn(best) } catch (e) { } PV.keep = best; PV.keepT = nt; try { const L = window.__wyPredLog || (window.__wyPredLog = []); L.push([Math.round(nt), best, Math.round(Math.hypot((frontOf(String(best)) || {x:0}).x - A.position.x, (frontOf(String(best)) || {z:0}).z - A.position.z)), +sp.toFixed(1)]); if (L.length > 60) L.shift() } catch (e) { } } else if (PV.n > 3 && nt - PV.keepT > 3000) { try { window.__wyPrepIn && window.__wyPrepIn(best) } catch (e) { } PV.keepT = nt } } else { PV.n = 0; PV.cand = null } }
    for (const k of [...Object.keys(doors), '5']) { const f = k === '5' ? { x: 0, z: -106.8 } /* 知識島殿堂大門前的法陣 */ : frontOf(k); if (!f) continue; const dd = Math.hypot(A.position.x - f.x, A.position.z - f.z);
      /* 12-10 B 追加：走到大門前約 18 公尺內、而且正朝大門走，就先準備那一館／城堡 1 樓（讀回、圖片、畫面效果程式都切小塊做），走到門口時多半已準備好 */
      if (k !== '5' && dd < 18 && dd > .9 && mv) { const ml = Math.hypot(mv.x, mv.z); if (ml > .04 && (mv.x * (f.x - A.position.x) + mv.z * (f.z - A.position.z)) / (ml * dd) > .5) { try { window.__wyPrepIn && window.__wyPrepIn(+k) } catch (e) { } try { window.wyZero && window.wyZero.occPrep && window.wyZero.occPrep(+k, f.x, f.z) } catch (e) { } } }
      /* 09:3x 主線（陳老闆核准：從門前 8 米沿中線與偏左右 1 米直走都要能進館）：原本只認「門前一個點」0.9 米內；偏中線 1 米直走到門前（仍在門寬內）不會進。
         改成：在門寬範圍內（左右 ≤ 門寬一半）、走到門前那一排（離門面 ≤ 門前點的距離＋0.6 米）也算到門口 */
      let atDoor = dd < .9; if (!atDoor && k !== '5') { const d = doors[k]; if (d && d.normal && d.W) { const nx = d.normal.x, nz = d.normal.z, nl = Math.hypot(nx, nz) || 1, ux = nx / nl, uz = nz / nl; const rel = (x, z) => [(x - d.center.x) * ux + (z - d.center.z) * uz, (x - d.center.x) * uz - (z - d.center.z) * ux]; const [fa, la] = rel(A.position.x, A.position.z), [ff] = rel(f.x, f.z); atDoor = Math.abs(la) <= d.W / 2 + .45 && fa > -.5 && fa <= ff + .6 } }   /* 10:1x 主線（訴訟館偏左 1 米：走到門前時被門廊柱擠到門寬外 0.25 米、停在離門 0.38 米進不去）：左右再放寬 0.45 米（人物身體半寬），身體碰得到門框就算到門口 */
      if (dd > 3 && !atDoor) armed[k] = true;
      else if (atDoor && armed[k]) { armed[k] = false; game.enter(+k); return } }
  } catch (e) { } }, 150);
  /* v554 陳老闆：遊戲不能開始玩才下載。律師函一出現就在背景把知識殿堂 22 個場景、場景照片、題庫、音效全部下載好（約 5MB，只下載、不畫 3D，不增加記憶體）。第一次就進知識島也不用等下載 */
  let pre = false; const preIv = setInterval(() => { try { if (pre) return; if (!document.getElementById('wyOp') && !(game.actor && game.actor())) return; pre = true; clearInterval(preIv);
    /* 12-24 英文版：原本照中文版下載 22 關的中文場景檔（約 4MB，英文版用不到）→ 改成英文版實際會出現的 10 關、英文場景檔，網址與關卡實際讀的一模一樣才會用到快取 */ const K = ['forest', 'ice', 'undersea', 'observ', 'ruins', 'balloon', 'toyshop', 'rainbow', 'fcny', 'fval'];
    const B = './';   /* 12-17：3D 零件改放自己網站（外部網站連不上時整站停在藍色畫面） */
    const L = ['wy-magic.en.js?v=974e', 'wy-mg-open.en.html?v=974e', 'wy-mg-scroll.webp', 'wy-mg-stair.en.html?v=974e', 'wy-mg-fin.en.html?v=974e', 'wy-mg-hall.en.html?v=974e', 'wy-mg-qbank.en.js?v=944e', 'wy-mg-sfx.js?v=906', 'wy-mg-card.en.js?v=968e', 'wy-mg-ac.en.js?v=963e','wy-three-base.js?v=895','wy-mg-inst.js?v=895','wy-mg-slim.js?v=895', 'wy-mg-slim.js?v=895', 'wy-mg-lux.en.js?v=944e', 'wy-mg-lux.en.js?v=944e', 'wy-mg-fx.js', 'wy-mg-hw.en.json?v=968e', 'wy-mg-popbook.en.js?v=944e', 'wy-mg-popup.en.js?v=944e', 'wy-three-cap.js?v=961', 'wy-share.en.js?v=944e', 'wy-linelink.js?v=542', 'chibi-avatar.en.js?v=944e', 'staff.en.js?v=510', 'wy-font.js', 'wy-heads.js', 'wy-outfit.js', 'mg-seal.png', 'mg-train-floorlogo.png', 'official-logo.png', 'weiyang-logo-tight-v102h.png', B + 'three-addon-RoomEnvironment.js?v=895', B + 'three-addon-RoundedBoxGeometry.js?v=895'];
    K.forEach(k => { L.push(`wy-mg-s-${k}.en.html?v=974e`, `wy-mg-p-${k}.jpg`, `wyb-wy-mg-s-${k}.en.json?v=958`) });
    L.push('wyb-wy-mg-stair.en.json?v=958', 'wyb-wy-mg-fin.en.json?v=958', 'wyb-wy-mg-hall.en.json?v=958'); L.splice(2, 0, 'wyb-wy-mg-open.en.json?v=958', 'wybi-f0aaeb0f25162b3b.png', 'wybi-44f316d80fa2757c.png', 'wybi-8d101312927f6221.png', 'wybi-65fb7d71e6280ae2.png', 'wybi-357d21cd666f0b15.png', 'wybi-5b885fe2a78088ce.png', 'wybi-348d7941ad5bad01.png', 'wybi-ad21e235f14ac35c.png', 'wybi-47ee9248f75efd6e.png', 'wybi-2438cd938d449767.png', 'wybi-c6a001c81c5320df.png', 'wybi-a07b6de9762fc824.png', 'wybi-354d6ee697ce7680.png', 'wybi-9468f2d1bf602d85.png', 'wybi-797e814d964fb12a.png', 'wybi-38aaa35618ccdf1b.png', 'wybi-b8bf272c2f2741d8.png', 'wybi-2c9e392a8af2ad1b.png', 'wybi-e359f337da736b1e.png', 'wybi-6b4850a45df5dc32.png', 'wybi-69a00770c220b437.png', 'wybi-2ec4fcc94bdc91c3.png', 'wybi-9fe910ed1807bde4.png', 'wybi-c2f4c4fffd4be553.png', 'wybi-1d0670abd2ee648a.png', 'wybi-b697630c9dcd926a.png', 'wybi-324a2788ba91bcf5.png', 'wybi-5b179ddfb40ffee2.png', 'wybi-f79096875ae0659c.png', 'wybi-2b4962f4ac02b934.png', 'wybi-7b6b5cb36cc84dcc.png', 'wybi-1f304386602359da.png', 'wybi-24ea41ee6036e8d7.png', 'wybi-092fdcef1fa013e3.png', 'wybi-91082ee3b3f00606.png', 'wybi-770b82c42b95ac40.png', 'wybi-ea0e50662ff6120f.png', 'wybi-8e4ce09c71a379a9.png', 'wybi-296d154f7a2cb147.png', 'wybi-928a7e5bf8047a7f.png', 'wybi-d57d52d388fdb318.png', 'wybi-9616c6385a3be918.png', 'wybi-7e08b56cc64501f9.png', 'wybi-63074cbaed31cbbc.png', 'wybi-3058cdb20805247a.png');   /* 12-27 陳老闆（進知識島慢）：不再先下載 9MB 共用總包，第一頁用到的單張圖排最前面 */   /* 12-07 晚：知識島預先畫好的圖，跟場景一起先下載，進去不用等 */
    let n = 0; const next = () => { if (n >= L.length) return; const u = L[n++]; fetch(u, { cache: 'force-cache' }).catch(() => { }).finally(() => setTimeout(next, 30)) }; next(); next(); /* 一次兩個慢慢下載，不搶開場影片的頻寬 */
  } catch (e) { } }, 1000);
  /* v565 YES:ZERO 零之法陣：知識島專屬入口轉場 */
  window.__wyZeroReady = (window.__wyZeroP || import('./wy-zero.en.js?v=968e')).then(m => { m.setupZero(T, { scene, game }); return true }).catch(e => { console.error('zero', e); try { (window.__wyErrLog = window.__wyErrLog || []).push(['zero', String(e && e.stack || e).slice(0, 300)]) } catch (x) { } return import('./wy-zero.en.js?v=968e&r=' + Date.now()).then(m => { m.setupZero(T, { scene, game }); return true }).catch(() => false) });   /* 13:4x：主頁一開始就先下載 wy-zero（window.__wyZeroP），這裡只做設定；第一次失敗換網址再載一次；enterSeq 會等它 */
  window.wyDoors = { doors, setOpen, scan, disarm: k => { armed[k] = false } };   /* v565：零之法陣把人物帶到法陣中央時，先標記「已觸發」，出來後要走開 3 公尺才會再觸發 */
  return { doors };
}
