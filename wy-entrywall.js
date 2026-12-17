/* 12-14 22:4x 陳老闆：醫療、家庭、企業館照訴訟館做法——入口內側補牆＋天花板（共用館內牆材質），
   門用島上那扇照原大小複製（同一份形狀與材質，不另佔記憶體）；看起來像玻璃就透明，後面貼「從島上門口往外看」的小圖；企業館霧面。
   只朝館內一面，館外鏡頭看不到。 */
export function addEntryWall(THREE, o) {
  const { root, renderer, isle } = o;
  const W = new THREE.Group(); W.name = 'wyEntryWall'; root.add(W);
  root.updateMatrixWorld(true);
  // 館內牆材質：取最高、最寬的那面牆（圓形館取圓牆）
  let wallM = null, best = 0; const b = new THREE.Box3();
  root.traverse(m => {
    if (!m.isMesh || !m.material || Array.isArray(m.material) || (m.material.transparent && !o.arcR) || m.userData.wyEntry) return;
    b.setFromObject(m); const h = b.max.y - b.min.y, span = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
    const sc = o.arcR ? (m.material.transparent ? 3 : 1) : 1; const cx = (b.min.x + b.max.x) / 2; const side = o.arcR || (Math.abs(cx) > o.halfW - 1.2 && b.max.x - b.min.x < .8); /* 23:4x 陳老闆：牆色照兩旁側牆，不自己挑 */ const mk = m.material.map ? 10 : 1;/* 12-15 05:4x 陳老闆：家庭館入口牆要跟兩旁壁紙一樣 → 優先用有花紋貼圖的牆材質 */ if (side && h > (o.origH || o.ceilH) * .6 && span > 6 && span * h * sc * mk > best) { best = span * h * sc * mk; wallM = m.material }
  });
  if (!wallM) wallM = new THREE.MeshStandardMaterial({ color: '#f3ead8', roughness: .85 });
  const tag = m => { m.userData.wyNoOcc = 1; m.userData.wyEntry = 1; m.userData.wyNoMerge = 1; m.castShadow = false; return m };
  const ceilM = new THREE.MeshBasicMaterial({ color: o.ceilColor || '#f3ead8' });
  /* 12-15 03:4x 360 度：天花板拉高到 ceilH，原本較矮的側牆／後牆用同一份牆材質往上補到天花板（鏡頭才能放高、不會貼著人物） */
  if (o.origH && o.ceilH > o.origH) { const eh = o.ceilH - o.origH, ey = o.origH + eh / 2;
    if (o.arcR) { const e = tag(new THREE.Mesh(new THREE.CylinderGeometry(o.arcR + .02, o.arcR + .02, eh, 64, 1, true), (() => { const m = wallM.clone(); m.side = THREE.BackSide; m.transparent = false; m.opacity = 1; return m })())); e.position.y = ey; W.add(e) }
    else { for (const s of [-1, 1]) { const e = tag(new THREE.Mesh(new THREE.PlaneGeometry(o.zf - o.zb + .6, eh), wallM)); e.rotation.y = -s * Math.PI / 2; e.position.set(s * (o.halfW + .05), ey, (o.zf + o.zb) / 2); W.add(e) } const bk = tag(new THREE.Mesh(new THREE.PlaneGeometry(o.halfW * 2 + .4, eh), wallM)); bk.position.set(0, ey, o.zb - .05); W.add(bk) } }
  if (o.floorEnd && o.zf > o.floorEnd) { let fm = null, fa = 0; root.traverse(m => { if (m.isMesh && m.material && !Array.isArray(m.material) && !m.userData.wyEntry) { const bb = new THREE.Box3().setFromObject(m); const ar = (bb.max.x - bb.min.x) * (bb.max.z - bb.min.z); if (bb.max.y < .3 && bb.max.x - bb.min.x > 15 && bb.max.z - bb.min.z > 12 && ar > fa) { fa = ar; fm = m.material } } });/* 12-15 05:4x：門前那條淡紫色＝地板補片拿錯材質 → 取面積最大的地板 */ const f = tag(new THREE.Mesh(new THREE.PlaneGeometry(o.halfW * 2 + .4, o.zf - o.floorEnd + .2), fm || wallM)); f.rotation.x = -Math.PI / 2; f.position.set(0, .01, (o.zf + o.floorEnd) / 2); W.add(f); { let tries = 0; const again = () => { let m2 = null, a2 = 0; let top = root; while (top.parent) top = top.parent; top.updateMatrixWorld(true); top.traverse(m => { if (m.isMesh && m !== f && m.material && !Array.isArray(m.material) && !m.userData.wyEntry) { const bb = new THREE.Box3().setFromObject(m); const ar = (bb.max.x - bb.min.x) * (bb.max.z - bb.min.z); if (bb.max.y < .3 && bb.max.x - bb.min.x > 15 && bb.max.z - bb.min.z > 12 && ar > a2) { a2 = ar; m2 = m.material } } }); if (m2 && f.material !== m2) f.material = m2; if (++tries < 40) setTimeout(again, 500) }; setTimeout(again, 300) }/* 12-17 08:2x 陳老闆（家庭館鞋櫃旁一條白色地板）：入口補的地板做的時候拿的是館內地板「原本」的材質，之後館內地板換成米色新材質，補片還留著原本的白色 → 之後 20 秒內持續再找，跟館內地板用同一個材質，換成館內地板同一個材質顏色 */ }/* 地板補到入口牆 */
  /* 12-15 06:3x 陳老闆（第 12 項）：企業館門前那條淡紫色＝館內大地毯（深紫＋金邊）只鋪到 10.2，入口牆退到 11 之後中間露出一截地板 → 地毯和金邊一起延伸到門口 */
  if (o.carpetToDoor) { root.updateMatrixWorld(true); const bb = new THREE.Box3(); let best = null; root.traverse(m => { if (!m.isMesh || m.userData.wyEntry || !m.geometry || !m.material || Array.isArray(m.material)) return; bb.setFromObject(m); if (bb.min.y > -.06 && bb.max.y < .05 && bb.max.x - bb.min.x > 15 && bb.max.z < o.zf - .2 && bb.max.z > o.zf - 1.8 && (!best || bb.max.z > best[2])) best = [m, bb.min.x, bb.max.z, bb.max.x, bb.max.y] });
    if (best) { const [m, x0, z1, x1, y1] = best, L = o.zf - .05 - z1; if (L > .05) { const f = tag(new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, L), m.material)); f.rotation.x = -Math.PI / 2; f.position.set((x0 + x1) / 2, y1 + .002, z1 + L / 2); W.add(f) } } }
  if (o.sideEnd && o.zf > o.sideEnd) for (const s of [-1, 1]) { const L = o.zf - o.sideEnd + .1, e = tag(new THREE.Mesh(new THREE.PlaneGeometry(L, o.origH || o.ceilH), wallM)); e.rotation.y = -s * Math.PI / 2; e.position.set(s * (o.halfW + .05), (o.origH || o.ceilH) / 2, o.sideEnd + L / 2 - .05); W.add(e) }/* 側牆原本只到 sideEnd，補到入口牆 */
  if (o.arcR) {
    // 圓形館（醫療）：補上缺口那一段圓弧牆，弧度與原本圓牆一樣
    const R = o.arcR - .04, a = Math.acos(Math.min(1, o.gapZ / o.arcR)) + .03;
    const g = new THREE.CylinderGeometry(R, R, o.ceilH, 48, 1, true, -a, 2 * a);
    const m = tag(new THREE.Mesh(g, wallM)); m.material = wallM; m.position.y = o.ceilH / 2;
    const bm = wallM.clone(); bm.side = THREE.BackSide; if (o.arcGlass) { bm.map = null; bm.color = new THREE.Color('#CFEDE3'); bm.transparent = true; bm.opacity = .32; bm.depthWrite = false; bm.roughness = .15; bm.metalness = 0 } m.material = bm; m.renderOrder = 2; W.userData.arcGlass = { R, a };/* 03:0x 陳老闆：醫療館入口弧牆是透明玻璃，看得到外面 */ W.add(m);
    if (o.arcGlass) { /* 23:2x 陳老闆：弧牆用醫療館原本圓牆同一種材質（含半透明），不自己配色 */ const gm2 = new THREE.MeshStandardMaterial({ color: '#D6B77B', roughness: .35, metalness: .5 }); const n = Math.round(2 * a * R / 1.6); for (let k = 0; k <= n; k++) { const th = -a + 2 * a * k / n; const mm = tag(new THREE.Mesh(new THREE.BoxGeometry(.1, o.ceilH, .1), gm2)); mm.position.set(Math.sin(th) * (R - .06), o.ceilH / 2, Math.cos(th) * (R - .06)); W.add(mm) } for (const y of [.05, o.ceilH * .55]) { const ring = tag(new THREE.Mesh(new THREE.TorusGeometry(R - .06, .05, 6, 40, 2 * a), gm2)); ring.rotation.set(Math.PI / 2, 0, Math.PI / 2 - a); ring.position.y = y; W.add(ring) } }
    const c = tag(new THREE.Mesh(new THREE.CircleGeometry(o.arcR + .3, 64), ceilM)); c.rotation.x = Math.PI / 2; c.position.y = o.ceilH; W.add(c);
  } else {
    if (!o.noWall) { const m = tag(new THREE.Mesh(new THREE.PlaneGeometry(o.halfW * 2 + .4, o.ceilH), wallM)); m.rotation.y = Math.PI; m.position.set(0, o.ceilH / 2, o.zf); W.add(m) }/* 1F：牆用後牆複製，不另鋪一片 */
    if (!o.noCeil) { const c = tag(new THREE.Mesh(new THREE.PlaneGeometry(o.halfW * 2 + .4, o.zf - o.zb + .4), ceilM)); c.rotation.x = Math.PI / 2; c.position.set(0, o.ceilH, (o.zf + o.zb) / 2); W.add(c) }
  }
  /* 23:4x：入口牆和門只在鏡頭位於館內時顯示；鏡頭在入口外（平常進館的視角）時整組不畫，不會擋住人物 */
  { let S = root; while (S.parent) S = S.parent; const prev = S.onBeforeRender; const v = new THREE.Vector3();
    S.onBeforeRender = function (r, s, c) { try { if (prev) prev.apply(this, arguments) } catch (e) { } try { v.copy(c.position); root.worldToLocal(v); W.visible = o.arcR ? Math.hypot(v.x, v.z) < o.arcR - .15 : v.z < o.zf - .15 } catch (e) { } } }
  // 門：島上那扇門整組照原大小複製
  let tries = 0;
  const iv = setInterval(() => {
    try {
      const D = window.wyDoors && window.wyDoors.doors && window.wyDoors.doors[isle];
      if (!D) { if (++tries > 240) clearInterval(iv); return } clearInterval(iv);
      const Fi = D.F.clone().invert(); root.updateMatrixWorld(true);
      const dz = o.doorZ;
      const Tm = new THREE.Matrix4().compose(new THREE.Vector3(0, 0, dz - .2), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI), new THREE.Vector3((o.doorS || 1) * (o.doorSX || 1), o.doorS || 1, o.doorS || 1));/* 12-15 06:2x 陳老闆：館內的門太寬像落地窗 → 只把寬度收窄（doorSX），高度、樣式不變，比例像門 */
      let glassM = D.parts.find(p => p.userData && p.userData.wyDoor); let B = glassM || D.parts[0]; while (B.parent && B.parent.parent) B = B.parent; B.updateMatrixWorld(true);
      const xr = D.W / 2 + (o.doorPad === undefined ? .8 : o.doorPad), SRC = [], bx = new THREE.Box3(), m4 = new THREE.Matrix4();
      B.traverse(p => {
        if (!p.isMesh || p.isInstancedMesh || !p.geometry || !p.visible) return; if (p.material && p.material.visible === false) return;
        if (!p.geometry.boundingBox) p.geometry.computeBoundingBox(); bx.copy(p.geometry.boundingBox).applyMatrix4(m4.copy(Fi).multiply(p.matrixWorld));
        if (bx.min.x > -xr && bx.max.x < xr && bx.min.y > -.2 && bx.max.y < D.H + 1.2 && bx.min.z > (D.see ? -.12 : -.7) && bx.max.z < 1.7) SRC.push(p);
      });
      for (const p of D.parts) if (p.isMesh && !SRC.includes(p)) SRC.push(p);
      /* 醫療館：門兩旁的細白直棍（外牆玻璃的直條）不帶進館內 */
      if (o.noRods) for (let i = SRC.length - 1; i >= 0; i--) { const p = SRC[i]; if (!p.geometry.boundingBox) p.geometry.computeBoundingBox(); bx.copy(p.geometry.boundingBox).applyMatrix4(m4.copy(Fi).multiply(p.matrixWorld)); const cx = (bx.min.x + bx.max.x) / 2; if (bx.max.x - bx.min.x < .35 && ((bx.max.y - bx.min.y > D.H * .5 && Math.abs(cx) > D.W / 2 - .05) || bx.max.y > D.H * 1.04 || (bx.max.y - bx.min.y < .6 && bx.max.x - bx.min.x > D.W * .5 && bx.min.y > D.H * .1 && bx.max.y < D.H * .9))) SRC.splice(i, 1)/* 23:2x 陳老闆：外面的門中間沒有十字 → 中間直條、半腰橫條不帶進來 */ }/* 23:2x 陳老闆：醫療館門兩旁的細線一律不帶進館內 */
      const G = new THREE.Group(); G.name = 'wyEntryDoor'; W.add(G); W.updateMatrixWorld(true);
      const base = W.matrixWorld.clone().invert().multiply(root.matrixWorld).multiply(Tm).multiply(Fi);
      const map = new Map();
      const dsC = new Map(); const ds = mt => { if (!mt || Array.isArray(mt)) return mt; if (!dsC.has(mt)) { const c = mt.clone(); c.side = THREE.DoubleSide; c.clippingPlanes = null; dsC.set(mt, c) } return dsC.get(mt) };/* 23:3x 館內的門用自己的一份材質（不跟島上共用），館內鏡頭效果不會影響島上那扇門 */
      for (const p of SRC) { p.updateMatrixWorld(true); const m = new THREE.Mesh(p.geometry, ds(p.material));/* 22:1x 家庭館門是單面平面，轉向後背面看不到 → 改雙面 */ m.matrixAutoUpdate = false; m.matrix.copy(base).multiply(p.matrixWorld); tag(m); G.add(m); map.set(p, m) }
      /* 12-15 06:01 陳老闆：選「有法度」後門往兩邊打開再出館 → 門的零件依左右分到兩個門軸（門框兩側），只動門軸，不另建模型 */
      try { const S0 = o.doorS || 1, hw = D.W * S0 * (o.doorSX || 1) / 2, pv = [new THREE.Group(), new THREE.Group()], bx3 = new THREE.Box3(), ctr = new THREE.Vector3();
        pv[0].position.set(-hw, 0, dz); pv[1].position.set(hw, 0, dz); for (const q of pv) { q.userData.wyEntry = 1; G.add(q) }
        /* 門是一整片（不是兩扇）時，整扇從左邊門軸打開 */ for (const m of G.children) { if (!m.isMesh) continue; m.geometry.boundingBox || m.geometry.computeBoundingBox(); bx3.copy(m.geometry.boundingBox).applyMatrix4(m.matrix); if (bx3.max.x - bx3.min.x > hw * 1.2 && bx3.max.y - bx3.min.y > D.H * S0 * .5) W.userData.oneLeaf = 1 }
        for (const m of [...G.children]) { if (!m.isMesh) continue; m.geometry.boundingBox || m.geometry.computeBoundingBox(); bx3.copy(m.geometry.boundingBox).applyMatrix4(m.matrix); bx3.getCenter(ctr); if (bx3.max.y < D.H * S0 * .14 && bx3.max.y - bx3.min.y < .4) { m.visible = false; m.userData.wyStepHide = 1; continue }/* 12-15 06:3x：外面門口的台階（白色長板）不帶進館內，原本浮在門前 */ if (bx3.max.y - bx3.min.y < D.H * S0 * .2 && bx3.min.y > D.H * S0 * .85) continue; 
          const k = W.userData.oneLeaf ? 0 : (ctr.x < 0 ? 0 : 1), P = pv[k]; m.matrix.premultiply(new THREE.Matrix4().makeTranslation(-P.position.x, -P.position.y, -P.position.z)); G.remove(m); P.add(m) }
        { const wb = new THREE.Box3(), rb = new THREE.Box3().setFromObject(root); W.updateMatrixWorld(true); G.traverse(m => { if (!m.isMesh) return; wb.setFromObject(m); if (wb.max.y - wb.min.y < .45 && wb.max.y - rb.min.y < 1.3 && wb.max.x - wb.min.x > 2) { m.visible = false; m.userData.wyStepHide = 1 } }) }/* 12-15 06:4x：門口外的白色台階（門前那條白板）不帶進館內 */
        /* 12-15 06:15 陳老闆：外面那扇是左右兩扇往外開 → 館內用同一組兩扇門板（島上門的 leaves，共用形狀），往館內開 */
        let LV = null; try { if (D.leaves && D.leaves.length) { LV = D.leaves.map(L => { const P = new THREE.Group(); P.matrixAutoUpdate = false; P.userData.wyEntry = 1; const b0 = base.clone().multiply(L.base); P.matrix.copy(b0); for (const c of L.piv.children) { if (!c.isMesh) continue; const k = new THREE.Mesh(c.geometry, ds(c.material)); k.matrixAutoUpdate = false; k.matrix.copy(c.matrix); tag(k); k.frustumCulled = false; P.add(k) } P.visible = false; G.add(P); return { P, b0, s: L.s } }) } } catch (er) { LV = null }
        const closedM = SRC.map(s0 => map.get(s0)).filter(Boolean);
        if (LV) W.userData.openDoor = (cb) => { try { window.wySfx && window.wySfx('door') } catch (e) { } for (const m of closedM) m.visible = false; for (const m of (W.userData.handles || [])) m.visible = false; for (const v of LV) v.P.visible = true; const t0 = performance.now(), R = new THREE.Matrix4();
          const step = () => { const u = Math.min(1, (performance.now() - t0) / 650), e = 1 - Math.pow(1 - u, 3), ang = e * 1.25; for (const v of LV) v.P.matrix.copy(v.b0).multiply(R.makeRotationY(v.s < 0 ? ang : -ang)); if (u < 1) requestAnimationFrame(step); else setTimeout(() => { try { cb && cb() } catch (er) { } setTimeout(() => { for (const v of LV) { v.P.visible = false; v.P.matrix.copy(v.b0) } for (const m of closedM) if (!m.userData.wyStepHide) m.visible = true; for (const m of (W.userData.handles || [])) m.visible = true }, 900) }, 150) }; step() };
        else W.userData.openDoor = (cb) => { try { window.wySfx && window.wySfx('door') } catch (e) { } const t0 = performance.now(); const step = () => { const u = Math.min(1, (performance.now() - t0) / 650), e = 1 - Math.pow(1 - u, 3); pv[0].rotation.y = e * (W.userData.oneLeaf ? 1.5 : 1.35); pv[1].rotation.y = -e * 1.35; if (u < 1) requestAnimationFrame(step); else { setTimeout(() => { try { cb && cb() } catch (er) { } setTimeout(() => { pv[0].rotation.y = 0; pv[1].rotation.y = 0 }, 900) }, 150) } }; step() };
        (window.__wyEntryWs = window.__wyEntryWs || []).push(W);
        if (!window.__wyDoorOpen) window.__wyDoorOpen = (cb) => { const L = window.__wyEntryWs || []; const w = L.find(x => { for (let q = x; q; q = q.parent) if (!q.visible) return false; return true }); if (w && w.userData.openDoor) w.userData.openDoor(cb); else cb && cb() };
      } catch (er) { console.error('door pivots', er) }
      // 門框：館內的門加一圈門框（依館風格顏色），共用一份材質
      { const S = o.doorS || 1, fw = D.W * S * (o.doorSX || 1), fh = D.H * S, t2 = .22 * S, fm = new THREE.MeshStandardMaterial({ color: o.frameColor || '#D6B77B', roughness: .35, metalness: o.frameWood ? .05 : .5 });
        const z = dz - .26; const bx2 = (w, h, x, y) => { const m = tag(new THREE.Mesh(new THREE.BoxGeometry(w, h, .16), fm)); m.position.set(x, y, z); W.add(m) };
        bx2(fw + 2 * t2, t2, 0, fh + t2 / 2); bx2(t2, fh + t2, -fw / 2 - t2 / 2, (fh + t2) / 2); bx2(t2, fh + t2, fw / 2 + t2 / 2, (fh + t2) / 2) 
        /* 12-15 06:03 陳老闆核定：門本身照外面原樣；像門靠「門周圍」——門嵌進牆（兩側有深度）、門楣、門檻、兩側小壁燈，三館各照外觀風格 */
        if (o.decor === 'fam' || o.decor === 'biz' || o.decor === 'med' || o.decor === 'castle') { const ST = { fam: ['#B08458', .34, .4, 0, .62], biz: ['#8E86A8', .16, .22, .6, .4], med: ['#D6B77B', .14, .18, .6, .35], castle: ['#1F3560', .3, .42, .35, .5] }[o.decor];/* 12-15 09:3x 城堡 1F：深藍＋金（城堡配色） */
          const sm = new THREE.MeshStandardMaterial({ color: ST[0], roughness: ST[3] ? .3 : .6, metalness: ST[3] }), jw = ST[1], hh = ST[2], dep = ST[4], zc = z - dep / 2 + .08;
          const bb4 = (w, h, d, x, y, zq, mm) => { const m = tag(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm)); m.position.set(x, y, zq); W.add(m); return m };
          for (const s of [-1, 1]) bb4(jw, fh + hh, dep, s * (fw / 2 + t2 + jw / 2), (fh + hh) / 2, zc, sm);/* 門框側面（有深度） */
          bb4(fw + 2 * t2 + 2 * jw + .3, hh, dep + .14, 0, fh + t2 + hh / 2, zc - .07, sm);/* 門楣 */
          bb4(fw + 2 * t2 + 2 * jw, .1, dep + .3, 0, .05, zc - .1, sm);/* 門檻（一階） */
          if (o.decor === 'castle') { /* 12-15 10:5x 陳老闆：招牌下面那個金色圓圈（島上城堡門頂原本的裝飾）拿掉 */ { const b5 = new THREE.Box3(); G.updateMatrixWorld(true); const gi = G.matrixWorld.clone().invert(); G.traverse(m => { if (!m.isMesh) return; b5.setFromObject(m).applyMatrix4(gi); if (b5.min.y > fh * .9 && b5.max.x - b5.min.x < 1.2 && b5.max.y - b5.min.y < 1.2) { m.visible = false; m.userData.wyStepHide = 1 } }) } }
if (o.decor === 'castle') { /* 12-15 09:3x 陳老闆（1F 背後門 100 分版）：門上金色拱形招牌「YES, WE DO!」＋兩側塔頂同款深藍旗（沿用大廳 Logo 那張圖）＋門前 Logo 地墊；旗子輕輕飄 */
            const gold = new THREE.MeshStandardMaterial({ color: '#D9B56A', roughness: .3, metalness: .7 });
            const cv = document.createElement('canvas'); cv.width = 512; cv.height = 96; const g2 = cv.getContext('2d'); g2.fillStyle = '#1F3560'; g2.fillRect(0, 0, 512, 96); g2.fillStyle = '#F2D48A'; g2.font = '900 60px WYRound,sans-serif'; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.fillText('YES, WE DO!', 256, 52);
            const st = new THREE.CanvasTexture(cv); st.colorSpace = THREE.SRGBColorSpace; st.generateMipmaps = false; st.minFilter = THREE.LinearFilter;
            const SW = fw + 2 * t2 + 2 * jw + .3, sy = fh + t2 + hh + 1.35;/* 招牌往上移，避開門頂原本的金色圓環 */
            
            const sg = tag(new THREE.Mesh(new THREE.PlaneGeometry(SW * .82, SW * .82 * 96 / 512), new THREE.MeshBasicMaterial({ map: st }))); sg.rotation.y = Math.PI; sg.position.set(0, sy + .05, zc - .14); W.add(sg);
            let logo = null; root.traverse(m => { if (!logo && m.isMesh && m.geometry && m.geometry.type === 'PlaneGeometry' && m.material && m.material.map && m.geometry.parameters && m.geometry.parameters.width > 9 && m.geometry.parameters.width < 12) logo = m.material.map });
            const fm = new THREE.MeshStandardMaterial({ color: '#1F3560', roughness: .8, side: THREE.DoubleSide });/* 旗面深藍＋金色圓章（形狀，不用圖） */
            const FW = 1.1, FH = 2.4, fx = SW / 2 + 1.3, flags = [];
            for (const s of [-1, 1]) { const pole = tag(new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, FW + .3, 8), gold)); pole.rotation.z = Math.PI / 2; pole.position.set(s * fx, fh + .2, zc - .2); W.add(pole);
              const piv = new THREE.Group(); piv.position.set(s * fx, fh + .2, zc - .22); piv.userData.wyEntry = 1; W.add(piv); const fl = tag(new THREE.Mesh(new THREE.PlaneGeometry(FW, FH), fm)); fl.rotation.y = Math.PI; fl.position.y = -FH / 2; piv.add(fl); const em = tag(new THREE.Mesh(new THREE.RingGeometry(.22, .32, 28), gold)); em.rotation.y = Math.PI; em.position.set(0, -FH * .42, -.02); piv.add(em); const tip = tag(new THREE.Mesh(new THREE.ConeGeometry(FW / 2, .35, 3), fm)); tip.rotation.set(Math.PI, Math.PI, 0); tip.position.y = -FH - .17; tip.scale.z = .02; piv.add(tip); flags.push([piv, s]) }
            if (flags.length) flags[0][0].children[0].onBeforeRender = () => { const t = performance.now() / 1000; for (const [pv, s] of flags) pv.rotation.x = Math.sin(t * 1.6 + s) * .05 };
            if (logo) { const mat = tag(new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshStandardMaterial({ map: logo, roughness: .9 }))); mat.scale.set(1.5, .8, 1); mat.rotation.x = -Math.PI / 2; mat.position.set(0, .015, zc - 1.4); W.add(mat) }
          }
          if (o.decor === 'fam') { const ev = bb4(fw + 2 * t2 + 2 * jw + .8, .1, .9, 0, fh + t2 + hh + .22, zc - .35, new THREE.MeshStandardMaterial({ color: '#8A5A3A', roughness: .7 })); ev.rotation.x = -.32; for (const s of [-1, 1]) bb4(.08, .5, .08, s * (fw / 2 + t2 + jw + .2), fh + t2 + hh - .1, zc - .55, sm) }/* 家庭館：木門框＋小屋簷（照外面的木屋門廊） */
          /* 12-15 06:2x 陳老闆：高級把手，各館依特色——家庭：胡桃木圓桿＋黃銅端蓋（溫暖居家）；企業：細長方黑金扁桿（俐落現代）；醫療：亮金圓桿＋薄荷綠飾環（清爽專業） */
          { const brass = new THREE.MeshStandardMaterial({ color: '#E6C27A', roughness: .18, metalness: .85, emissive: '#3a2a08', emissiveIntensity: .6 });
            const HS = { fam: { L: .3, rod: new THREE.CylinderGeometry(.06, .06, 1, 16), rm: new THREE.MeshStandardMaterial({ color: '#6B4226', roughness: .45 }), ring: null },
              biz: { L: .48, rod: new THREE.BoxGeometry(.07, 1, .05), rm: new THREE.MeshStandardMaterial({ color: '#2A2438', roughness: .25, metalness: .7 }), ring: new THREE.MeshStandardMaterial({ color: '#D6B77B', roughness: .2, metalness: .9 }) },
              med: { L: .38, rod: new THREE.CylinderGeometry(.045, .045, 1, 16), rm: brass, ring: new THREE.MeshStandardMaterial({ color: '#7FD1B9', roughness: .3, metalness: .2 }) }, castle: { L: .4, rod: new THREE.CylinderGeometry(.055, .055, 1, 16), rm: brass, ring: new THREE.MeshStandardMaterial({ color: '#1F3560', roughness: .3, metalness: .5 }) } }[o.decor];
            const hL = fh * HS.L, hy = fh * .47, hz = z - .2, HG = [], legG = new THREE.CylinderGeometry(.028, .028, .16, 10), capG = new THREE.SphereGeometry(.065, 14, 10); legG.rotateX(Math.PI / 2);
            const put = (g, m, x, y, zq, sy) => { const k = tag(new THREE.Mesh(g, m)); k.position.set(x, y, zq); if (sy) k.scale.y = sy; W.add(k); HG.push(k); return k };
            for (const s of [-1, 1]) { const hx = s * Math.max(.2, fw * .06); put(HS.rod, HS.rm, hx, hy, hz - .08, hL);
              for (const dy of [-1, 1]) { put(legG, brass, hx, hy + dy * hL * .42, hz); if (o.decor !== 'biz') put(capG, brass, hx, hy + dy * hL / 2, hz - .08) }
              if (HS.ring) { if (o.decor === 'biz') { put(new THREE.BoxGeometry(.08, .03, .06), HS.ring, hx, hy + hL / 2, hz - .08); put(new THREE.BoxGeometry(.08, .03, .06), HS.ring, hx, hy - hL / 2, hz - .08) } else { const rg = new THREE.TorusGeometry(.06, .018, 8, 18); rg.rotateX(Math.PI / 2); put(rg, HS.ring, hx, hy, hz - .08) } } }
            W.userData.handles = HG }
          const lm = new THREE.MeshBasicMaterial({ color: '#FFE3A8' }), gold3 = new THREE.MeshStandardMaterial({ color: '#D6B77B', roughness: .3, metalness: .6 });
          for (const s of [-1, 1]) { const lx = s * (fw / 2 + t2 + jw + .55); bb4(.1, .5, .1, lx, fh * .62, z - .05, gold3); const b = tag(new THREE.Mesh(new THREE.SphereGeometry(.17, 14, 10), lm)); b.position.set(lx, fh * .62 + .38, z - .2); W.add(b) }/* 兩側小壁燈 */ } }
      // 擺設（陳老闆 23:14 定案清單）＋門前地上淡光
      try { const S = o.doorS || 1, fw = D.W * S * (o.doorSX || 1), fh = D.H * S, z0 = dz - .3; const M = (c, e) => new THREE.MeshStandardMaterial({ color: c, roughness: .45, metalness: e || 0 }); const add = (g, m, x, y, z) => { const k = tag(new THREE.Mesh(g, m)); k.position.set(x, y, z); W.add(k); return k };
        const plant = (x, z, tall, flower) => { add(new THREE.CylinderGeometry(.42, .34, .8, 16), M('#E8DCC6'), x, .4, z); const leaf = M(flower ? '#8FB4E0' : '#4E8F5A'); const lf2 = M(flower ? '#C9A6E6' : '#5FA26B'); if (tall) { add(new THREE.CylinderGeometry(.05, .05, 1.6, 6), M('#6B4A2E'), x, 1.6, z); for (const [dx, dy, r, m] of [[0, 2.6, .7, leaf], [.35, 2.2, .5, lf2], [-.35, 2.0, .5, leaf]]) add(new THREE.SphereGeometry(r, 12, 8), m, x + dx, dy, z) } else for (const [dx, dy, r, m] of [[0, 1.05, .45, leaf], [.3, .95, .35, lf2], [-.3, .95, .35, lf2]]) add(new THREE.SphereGeometry(r, 12, 8), m, x + dx, dy, z) };
        const lamp = (x, z) => { add(new THREE.CylinderGeometry(.09, .12, 3.2, 12), M('#D6B77B', .55), x, 1.6, z); add(new THREE.CylinderGeometry(.3, .3, .08, 16), M('#D6B77B', .55), x, .04, z); add(new THREE.SphereGeometry(.28, 16, 10), new THREE.MeshBasicMaterial({ color: '#FFE3A8' }), x, 3.4, z) };
        const sconce = (x, y, z) => { add(new THREE.BoxGeometry(.3, .45, .12), M('#C9A04E', .55), x, y, z); add(new THREE.SphereGeometry(.18, 12, 8), new THREE.MeshBasicMaterial({ color: '#FFE3A8' }), x, y + .05, z - .15) };
        const L = o.decor || '';
        /* 23:3x 陳老闆定案（動森做法）：門口只留門、門頂橫飾條、門前地墊 */
        const band = (col, y) => { if (o.arcR) { const R = o.arcR - .1, a = Math.acos(Math.min(1, o.gapZ / o.arcR)) + .35; const tr = tag(new THREE.Mesh(new THREE.TorusGeometry(R, .07, 6, 48, 2 * a), M(col, .5))); tr.rotation.set(Math.PI / 2, 0, Math.PI / 2 - a); tr.position.y = y; W.add(tr) } else add(new THREE.BoxGeometry(o.halfW * 2, .16, .1), M(col, .5), 0, y, o.zf - .06) };
        const mat = (w, d, col, edge, z, round) => { if (round) { add(new THREE.CylinderGeometry(w / 2 + .08, w / 2 + .08, .1, 40), M(edge, .4), 0, .05, z); add(new THREE.CylinderGeometry(w / 2, w / 2, .12, 40), M(col), 0, .06, z) } else { add(new THREE.BoxGeometry(w + .16, .1, d + .16), M(edge, .4), 0, .05, z); add(new THREE.BoxGeometry(w, .12, d), M(col), 0, .06, z) } };
        if (L === 'med') { band('#D6B77B', fh + .35); mat(fw * .9, 0, '#BFE8D8', '#D6B77B', z0 - 1.3, true) }
        if (L === 'fam') { band('#B08458', fh + .35); const wm2 = M('#E9CDB4'); const b1 = tag(new THREE.Mesh(new THREE.PlaneGeometry(o.halfW * 2, 1.3), wm2)); b1.rotation.y = Math.PI; b1.position.set(0, .65, o.zf - .02); W.add(b1); const b2 = tag(new THREE.Mesh(new THREE.PlaneGeometry(o.halfW * 2, .08), M('#C9A04E', .4))); b2.rotation.y = Math.PI; b2.position.set(0, 1.32, o.zf - .03); W.add(b2);
          const cv = document.createElement('canvas'); cv.width = 512; cv.height = 192; const g = cv.getContext('2d'); g.fillStyle = '#C98B6B'; g.fillRect(0, 0, 512, 192); g.strokeStyle = '#F6E3C8'; g.lineWidth = 8; g.strokeRect(14, 14, 484, 164); g.fillStyle = '#FFF4E4'; g.font = 'bold 62px WYRound,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('WELCOME HOME', 256, 98); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
          const mm = tag(new THREE.Mesh(new THREE.PlaneGeometry(fw * .85, fw * .85 * 192 / 512), new THREE.MeshStandardMaterial({ map: tx, roughness: .9 }))); mm.rotation.x = -Math.PI / 2; mm.rotation.z = Math.PI; mm.position.set(0, .07, z0 - 1.2); W.add(mm) }
        if (L === 'biz') { band('#D6B77B', fh + .35); add(new THREE.BoxGeometry(fw * .85 + .2, .1, 2.2), M('#C9A04E', .4), 0, .05, o.matZ || (z0 - 1.6)); add(new THREE.BoxGeometry(fw * .85, .12, 2.0), M('#4A2E6B'), 0, .06, o.matZ || (z0 - 1.6)) }
        const lp = tag(new THREE.Mesh(new THREE.PlaneGeometry(fw * .9, 3.2), new THREE.MeshBasicMaterial({ color: o.frost ? '#FFD9A0' : '#FFF2C8', transparent: true, opacity: .16, depthWrite: false }))); lp.rotation.x = -Math.PI / 2; lp.position.set(0, .035, z0 - 1.7); W.add(lp);
      } catch (e) { console.error('entry decor', e) }
      // 玻璃
      const gsrc = glassM || SRC.find(p => p.userData && p.userData.wyDoor); const gp = gsrc && map.get(gsrc);
      if (gp && !o.solid) {/* 12-15 09:3x 城堡 1F 大門是實木，不做透明、不放門外景 */
        const gm = gp.material.clone(); gm.transparent = true; gm.opacity = o.frost ? .6 : .38; gm.depthWrite = false; if (o.frost && gm.color) { gm.color.set('#EDEBF7'); gm.opacity = .78; if (gm.emissive) gm.emissive.set('#2a2638') }/* 12-15 06:2x：企業館霧面玻璃改成真正的霧白（不再透出米黃），開門才看到外面 *//* 霧面玻璃改冷白微紫（原本偏米黃，像紙拉門） */ gp.material = gm; gp.renderOrder = 2;
        let S = B; while (S.parent) S = S.parent;
        /* 12-15 08:3x 陳老闆（閃退、記憶體上限 1MB）：門外景改成一張預先畫好的小圖檔（不在遊戲裡拍整座島，不占拍攝底圖；進館才載、出館隨館放掉） */
        const TL = new THREE.TextureLoader(), FN = { 2: 'med', 3: 'fam', 4: 'biz' }[isle] || 'med';
        const ld = (f, cb) => TL.load(f, t => { t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; cb && cb(t); t.needsUpdate = true });
        const pic = tag(new THREE.Mesh(new THREE.PlaneGeometry(D.W, D.H), new THREE.MeshBasicMaterial({ color: '#cfe6f2' })));
        pic.matrixAutoUpdate = false; pic.matrix.copy(W.matrixWorld).invert().multiply(root.matrixWorld).multiply(Tm).multiply(new THREE.Matrix4().makeTranslation(0, D.H / 2, -.13));
        G.add(pic); ld('wy-door-' + FN + '.jpg', t => { pic.material.color.set('#ffffff'); pic.material.map = t; pic.material.needsUpdate = true });
        if (W.userData.arcGlass) { const { R, a } = W.userData.arcGlass;
          const pano = tag(new THREE.Mesh(new THREE.CylinderGeometry(R + .35, R + .35, o.ceilH, 40, 1, true, -a, 2 * a), new THREE.MeshBasicMaterial({ color: '#cfe6f2', side: THREE.BackSide }))); pano.position.y = o.ceilH / 2; W.add(pano);
          ld('wy-door-medpano.jpg', t => { t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1; pano.material.color.set('#ffffff'); pano.material.map = t; pano.material.needsUpdate = true })
        }
        
      }
      W.userData.door = G;
    } catch (e) { console.error('entryWall door', e) }
  }, 500);
  return W;
}
