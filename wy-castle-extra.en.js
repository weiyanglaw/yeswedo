/* 12-14 22:4x 陳老闆：城堡 2F 咖啡豆小路＋Tea Room招牌＋門口暖光；3F 鏡頭那一側補牆＋落地窗台北夜景剪影。
   全部用簡單形狀、共用形狀與材質；只有招牌字是一張小圖（512x256）。 */
export function setupCastleExtra(THREE, o) {
  const { roomRoot, wy3Root, actor, inside2F } = o;
  // ---------- 2F 咖啡豆小路 ----------
  const from = new THREE.Vector2(28.6, 19.4), to = new THREE.Vector2(-11.4, 17.3);
  const L = from.distanceTo(to), N = Math.round(L / 1.9);
  const bg = new THREE.SphereGeometry(.5, 24, 14); bg.scale(.82, .26, 1.12);/* 03:4x 壓扁，更像咖啡豆 *//* 23:2x 再放大 *//* 23:0x 陳老闆：豆子放大 1.6 倍 */
  const bm = new THREE.MeshStandardMaterial({ color: '#8A5530', roughness: .3, metalness: .15, emissive: '#2a1408', emissiveIntensity: .15 });
  const beans = new THREE.InstancedMesh(bg, bm, N); beans.name = 'wyBeans'; beans.userData.wyNoOcc = 1; beans.userData.wyNoMerge = 1;
  const crease = new THREE.InstancedMesh(new THREE.BoxGeometry(.06, .015, .78), new THREE.MeshBasicMaterial({ color: '#2B160A' }), N); crease.userData.wyNoOcc = 1; crease.userData.wyNoMerge = 1;
  const P = [], m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(0, 1, 0);
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1), x = from.x + (to.x - from.x) * t, z = from.y + (to.y - from.y) * t + Math.sin(i * 1.7) * .28 + (rnd() - .5) * .2;
    P.push({ x, z, r: rnd() * Math.PI * 2, b: 0 });
  }
  const put = () => { for (let i = 0; i < N; i++) { const p = P[i]; const k = 1 + p.b * .6; q.setFromAxisAngle(up, p.r); s.set(1, k, 1); m4.compose(new THREE.Vector3(p.x, .19 + p.b * .25, p.z), q, s); beans.setMatrixAt(i, m4); m4.compose(new THREE.Vector3(p.x, .19 + .13 * k + p.b * .25, p.z), q, new THREE.Vector3(1, 1, 1)); crease.setMatrixAt(i, m4) } beans.instanceMatrix.needsUpdate = true; crease.instanceMatrix.needsUpdate = true };
  /* 12-15 05:35 陳老闆：咖啡豆小路刪掉（跟展示台放一起太突兀） */ beans.geometry.dispose(); crease.geometry.dispose();
  // Tea Room招牌（門上方）
  const cv = document.createElement('canvas'); cv.width = 320; cv.height = 160; const g = cv.getContext('2d'); g.scale(.625, .625);/* 12-15 09:0x 記憶體：招牌圖 512→384、不做縮小層（0.67→0.28MB），字仍清楚 */
  g.fillStyle = '#16304F'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#E2BE72'; g.lineWidth = 16; g.strokeRect(10, 10, 492, 236); g.strokeStyle = '#B38B4B'; g.lineWidth = 4; g.strokeRect(32, 32, 448, 192);
  g.fillStyle = '#E2BE72'; g.beginPath(); g.moveTo(70, 110); g.lineTo(170, 110); g.lineTo(158, 190); g.quadraticCurveTo(120, 202, 82, 190); g.closePath(); g.fill();
  g.lineWidth = 10; g.strokeStyle = '#E2BE72'; g.beginPath(); g.arc(176, 140, 20, -Math.PI / 2, Math.PI / 2); g.stroke();
  g.lineWidth = 6; g.strokeStyle = '#FFF4DB'; for (const x of [95, 120, 145]) { g.beginPath(); g.moveTo(x, 98); g.bezierCurveTo(x - 12, 82, x + 12, 70, x, 54); g.stroke() }
  g.fillStyle = '#FFF4DB'; g.font = 'bold 80px WYRound,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('Tea Room', 220, 112);
  g.fillStyle = '#E4C589'; g.font = 'bold 27px WYRound,sans-serif'; g.fillText('Boss is out, fun is in', 216, 188);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.generateMipmaps = false; tx.minFilter = THREE.LinearFilter;
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.7), new THREE.MeshBasicMaterial({ map: tx, transparent: true })); sign.position.set(-12.75, 6.35, 17.3); sign.rotation.y = Math.PI / 2; sign.userData.wyNoOcc = 1; roomRoot.add(sign);
  // 23:2x 陳老闆：Tea Room門上方補成跟兩旁一樣的木牆板＋頂端金色飾條（用兩旁同一份材質，不自己配色）
  try { roomRoot.updateMatrixWorld(true); const inv = roomRoot.matrixWorld.clone().invert(); let wood = null, trim = null; const bb = new THREE.Box3();
    roomRoot.traverse(m => { if (!m.isMesh || !m.material || Array.isArray(m.material)) return; bb.setFromObject(m).applyMatrix4(inv); if (bb.max.x < -12.9 && bb.min.x > -13.2 && bb.max.y > 7.4 && bb.max.y < 7.8 && bb.min.z > 18.9 && m.material.map && !wood) wood = m.material; if (bb.max.y > 7.6 && bb.max.y < 7.75 && bb.min.x > -13.1 && bb.max.z - bb.min.z > 10 && !trim && m.material.color && m.material.color.getHexString() === 'e4b95a') trim = m.material });
    if (wood) { const w = new THREE.Mesh(new THREE.BoxGeometry(.1, 7.6 - 5.35, 3.5), wood); w.position.set(-13.05, (7.6 + 5.35) / 2, 17.3); roomRoot.add(w) }
    const tm = trim || new THREE.MeshStandardMaterial({ color: '#e4b95a', roughness: .35, metalness: .5 }); const tr = new THREE.Mesh(new THREE.BoxGeometry(.5, .09, 3.6), tm); tr.position.set(-12.78, 7.645, 17.3); roomRoot.add(tr);
  } catch (e) { console.error('tea top', e) }
  /* 12-15 03:2x 陳老闆：走道那面牆＝島嶼地圖（640x427，只在 2F 時載入、離開就放掉）＋長邊櫃＋兩盆大植物＋兩盞壁燈（形狀，不佔記憶體） */
  { const WZ = o.mapWallZ || 21.95, MX = 6; const G = new THREE.Group(); G.name = 'wy2FMapWall'; roomRoot.add(G);
    const gold = new THREE.MeshStandardMaterial({ color: '#D6B77B', roughness: .32, metalness: .55 }), wood = new THREE.MeshStandardMaterial({ color: '#6B4A2E', roughness: .6 }), pot = new THREE.MeshStandardMaterial({ color: '#E8DCC6', roughness: .7 }), leaf = new THREE.MeshStandardMaterial({ color: '#4E8F5A', roughness: .8 }), leaf2 = new THREE.MeshStandardMaterial({ color: '#5FA26B', roughness: .8 }), bulb = new THREE.MeshBasicMaterial({ color: '#FFE3A8' }), mat = new THREE.MeshBasicMaterial({ color: '#cfe8f5' });
    const A = (g, m, x, y, z) => { const k = new THREE.Mesh(g, m); k.position.set(x, y, z); G.add(k); return k };
    /* 12-15 05:1x 陳老闆核定：長櫃、畫框拿掉 → 6 座美術館展示台一字排開（由畫面左到右：草稿、素模、上色、場景、人物、完成）
       展台共用一份形狀與材質；模型共用島上建築的形狀（不複製）；不載任何圖；模型慢轉、人物走近該台燈才亮、地上金線串起、最後一座較高加金框 */
    const N6 = 10, GAP = 3.0, PC = 8.5, PZ = WZ - 1.25, px = i => PC + (N6 - 1) / 2 * GAP - i * GAP;/* 12-15 05:4x 陳老闆：走廊很長 → 6 座拉開，從電梯口一路排到Tea Room前（x 22～-5），不留空段 *//* 鏡頭朝 +z，世界 +x 在畫面左 */
    const ivory = new THREE.MeshStandardMaterial({ color: '#FFFCF5', roughness: .35, metalness: 0, emissive: '#8c877c', emissiveIntensity: 1 }), gold2 = new THREE.MeshStandardMaterial({ color: '#E2C27E', roughness: .25, metalness: .35, emissive: '#5a4218', emissiveIntensity: .9 });
    const bodyG = new THREE.CylinderGeometry(.5, .44, 1, 4, 1); bodyG.rotateY(Math.PI / 4);/* 上寬下窄的方台 */
    const capG = new THREE.BoxGeometry(1.08, .08, 1.08), base1 = new THREE.BoxGeometry(1.02, .08, 1.02), base2 = new THREE.BoxGeometry(1.14, .08, 1.14), lineG = new THREE.BoxGeometry(.02, .9, .02);
    const glassM = new THREE.MeshPhysicalMaterial({ color: '#DDEFF2', transparent: true, opacity: .12, roughness: .05, depthWrite: false }), glassG = new THREE.CylinderGeometry(.62, .62, 1.5, 24, 1, true);
    const beamG = new THREE.ConeGeometry(.6, 2.4, 24, 1, true), glowG = new THREE.CircleGeometry(.95, 28);
    const peds = []; const FRONT = Math.PI; window.__wy2FPeds = peds;
    for (let i = 0; i < N6; i++) { const last = false, H = 1.1, P = new THREE.Group(); P.position.set(px(i), 0, PZ); G.add(P);
      const add = (g, m, x, y, z) => { const k = new THREE.Mesh(g, m); k.position.set(x, y, z); k.userData.wyNoMerge = 1; k.userData.wyNoOcc = 1; P.add(k); return k };
      add(base2, gold2, 0, .04, 0); add(base1, gold2, 0, .12, 0); const b = add(bodyG, ivory, 0, .16 + (H - .24) / 2, 0); b.scale.y = H - .24; add(capG, gold2, 0, H - .04, 0);
      for (const sx of [-1, 1]) add(lineG, ivory, sx * .36, .16 + (H - .24) / 2, -.47).scale.y = (H - .4) / .9;
      if (last) { const r = new THREE.Mesh(new THREE.TorusGeometry(.66, .025, 8, 40), gold2); r.rotation.x = Math.PI / 2; r.position.y = H + .02; P.add(r) }
      
      /* 12-15 05:2x 陳老闆：銘牌字不明顯、不重要 → 拿掉 */
      /* 玻璃罩拿掉：模型看得更清楚 */
      const bm = new THREE.MeshBasicMaterial({ color: '#FFE7B0', transparent: true, opacity: .02, depthWrite: false, side: THREE.FrontSide, blending: THREE.AdditiveBlending }), beam = add(beamG, bm, 0, H + 1.55, 0); beam.renderOrder = 3;
      const gm = new THREE.MeshBasicMaterial({ color: '#FFE2A0', transparent: true, opacity: .12, depthWrite: false }), glow = add(glowG, gm, 0, .03, 0); glow.rotation.x = -Math.PI / 2;
      const spin = new THREE.Group(); spin.position.y = H; P.add(spin);
      peds.push({ P, H, spin, bm, gm, k: 0 }) }
    /* 12-15 05:38 陳老闆核定：金線、腳步光圈不要 → 電梯口到Tea Room門口一條長地毯（奶油白、淡金波浪花邊、淡淡小城堡圖案），動森風 */
    { const X0 = -10.9, X1 = 27.6, Z0 = 18.25, W = 2.6, L = X1 - X0, r = .5, sh = new THREE.Shape(); const hw = L / 2, hh = W / 2;
      sh.moveTo(-hw + r, -hh); sh.lineTo(hw - r, -hh); sh.quadraticCurveTo(hw, -hh, hw, -hh + r); sh.lineTo(hw, hh - r); sh.quadraticCurveTo(hw, hh, hw - r, hh); sh.lineTo(-hw + r, hh); sh.quadraticCurveTo(-hw, hh, -hw, hh - r); sh.lineTo(-hw, -hh + r); sh.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
      const rg = new THREE.ShapeGeometry(sh, 6); rg.rotateX(-Math.PI / 2);
      const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#FFF8EA'; g.fillRect(0, 0, 256, 128);
      g.strokeStyle = '#E2C27E'; g.lineWidth = 3; for (const [y, d] of [[14, 1], [114, -1]]) { g.beginPath(); for (let x = 0; x <= 256; x += 32) { g.moveTo(x, y); g.quadraticCurveTo(x + 16, y + d * 9, x + 32, y) } g.stroke() }
      
      g.fillStyle = '#EFDDB2'; const cx = 128, cy = 64; g.beginPath(); g.moveTo(cx - 14, cy + 12); g.lineTo(cx - 14, cy - 4); g.lineTo(cx - 9, cy - 4); g.lineTo(cx - 9, cy); g.lineTo(cx - 4, cy); g.lineTo(cx, cy - 12); g.lineTo(cx + 4, cy); g.lineTo(cx + 9, cy); g.lineTo(cx + 9, cy - 4); g.lineTo(cx + 14, cy - 4); g.lineTo(cx + 14, cy + 12); g.closePath(); g.fill();
      const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = THREE.RepeatWrapping; tx.generateMipmaps = false; tx.minFilter = THREE.LinearFilter; tx.repeat.set(1 / W, 1 / W); tx.offset.set(0, .5);
      const rug = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ map: tx, roughness: .95, metalness: 0 })); rug.position.set((X0 + X1) / 2, .02, Z0); rug.userData.wyNoOcc = 1; rug.userData.wyNoMerge = 1; rug.receiveShadow = true; roomRoot.add(rug) }
    /* 12-15 05:45 陳老闆：展台旁的大樹不要 */
    /* 模型：共用島上建築的形狀 */
    let built = false; const pick = (src, f) => { const L = []; src.traverse(m => { if (!(m.isMesh || m.isInstancedMesh) || m.isSkinnedMesh || !m.geometry || m.isSprite) return; let per = false; for (let q = m; q; q = q.parent) if (q.userData && (q.userData.chibi || q.userData.wyPerson)) per = true; try { if (window.__wyIsPersonObj && window.__wyIsPersonObj(m)) per = true } catch (e) { } const b = new THREE.Box3().setFromObject(m); if (f(m, per, b)) L.push(m) }); return L };
    const mini = (L, ref, mt, W) => { ref.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(ref.matrixWorld).invert(), g = new THREE.Group(); for (const m of L) { const k = m.isInstancedMesh ? new THREE.InstancedMesh(m.geometry, mt || m.material, m.count) : new THREE.Mesh(m.geometry, mt || m.material); if (m.isInstancedMesh) k.instanceMatrix = m.instanceMatrix; k.matrixAutoUpdate = false; k.matrix.copy(inv).multiply(m.matrixWorld); k.userData.wyNoOcc = 1; k.userData.wyNoMerge = 1; k.frustumCulled = false; k.castShadow = false; g.add(k) }
      const box = new THREE.Box3(); for (const k of g.children) { k.geometry.boundingBox || k.geometry.computeBoundingBox(); box.union(k.geometry.boundingBox.clone().applyMatrix4(k.matrix)) } const w = Math.max(box.max.x - box.min.x, box.max.z - box.min.z) || 1, c = box.getCenter(new THREE.Vector3()); g.position.set(-c.x, -box.min.y, -c.z); const H = new THREE.Group(); H.add(g); H.scale.setScalar(W / w); H.userData.wyMini = 1; H.userData.wyNoOcc = 1; H.userData.wyNoMerge = 1; return H };
    /* 12-15 08:4x 陳老闆（閃退、記憶體上限 1MB）：展台上的模型改成一張預先畫好的圖（10 座拼在一張 720×288 小圖，約 0.8MB），不再借用島上整座模型（原本會把 5 座島的素材綁在 2F）；上 2F 才載、離開 2F 就放掉 */
    const SPR = [[0, .49, 1.984], [0, .49, 1.984], [0, .49, 1.984], [0, .434, 2.17], [0, .434, 2.17], [0, .696, 2.108], [0, .729, 2.108], [0, .684, 2.108], [0, .803, 2.108], [0, .624, 2.108]];
    let atlas = null;
    /* 12-15 12:5x 陳老闆核定 C：展台上方牆面一條淡金橫帶，每座正上方一個英文字；前 5 座（城堡製作過程）用箭頭串起、第 5 座後金色菱形分隔、後 5 座（五座島）；一張 2048×64 圖（約 0.5MB），上 2F 才畫、離開就放掉；人物走近哪座，那格字後面跟著展台燈一起微亮 */
    const WORDS = ['SKETCH', 'CLAY', 'COLOR', 'SCENE', 'PEOPLE', 'COURT', 'MEDICAL', 'FAMILY', 'BUSINESS', 'KNOWLEDGE'];
    const BX0 = px(0) + GAP / 2, BW = GAP * N6, BY = 3.6, BH = BW * 64 / 2048; let band = null, bandG = null;
    const buildBand = () => { if (band) return; try {
      const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 64; const g = cv.getContext('2d'); const S = 2048 / N6;
      const draw = () => { g.clearRect(0, 0, 2048, 64);
        const lg = g.createLinearGradient(0, 0, 2048, 0); lg.addColorStop(0, 'rgba(201,166,107,0)'); lg.addColorStop(.04, 'rgba(201,166,107,.9)'); lg.addColorStop(.96, 'rgba(201,166,107,.9)'); lg.addColorStop(1, 'rgba(201,166,107,0)');
        g.fillStyle = lg; g.fillRect(0, 54, 2048, 2.5); g.fillRect(0, 8, 2048, 1.2);
        g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 27px WYRound,"Noto Sans TC",system-ui,sans-serif';
        for (let i = 0; i < N6; i++) { const cx = S * (i + .5); g.fillStyle = '#1A2B4C'; try { g.letterSpacing = '3px' } catch (e) { } g.fillText(WORDS[i], cx, 32) }
        g.fillStyle = '#B8862E'; g.strokeStyle = '#B8862E'; g.lineWidth = 3; g.lineCap = 'round'; g.lineJoin = 'round';
        for (let i = 1; i < 5; i++) { const x = S * i; g.beginPath(); g.moveTo(x - 5, 24); g.lineTo(x + 4, 32); g.lineTo(x - 5, 40); g.stroke() }
        { const x = S * 5; g.beginPath(); g.moveTo(x, 19); g.lineTo(x + 8, 32); g.lineTo(x, 45); g.lineTo(x - 8, 32); g.closePath(); g.fill(); g.fillRect(x - 1, 8, 2, 9); g.fillRect(x - 1, 47, 2, 8) }
        for (let i = 6; i < N6; i++) { const x = S * i; g.beginPath(); g.arc(x, 32, 3.2, 0, Math.PI * 2); g.fill() } };
      draw(); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.generateMipmaps = false; tx.minFilter = THREE.LinearFilter; tx.anisotropy = 4;
      try { document.fonts && document.fonts.load('900 27px WYRound').then(() => { if (band) { draw(); tx.needsUpdate = true } }).catch(() => { }) } catch (e) { }
      band = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false }));
      band.rotation.y = Math.PI; band.position.set(BX0 - BW / 2, BY, WZ - .06); band.userData.wyNoOcc = 1; band.userData.wyNoMerge = 1; band.renderOrder = 2; G.add(band);
      bandG = new THREE.Mesh(new THREE.PlaneGeometry(GAP * .92, BH * 1.15), new THREE.MeshBasicMaterial({ color: '#FFE2A0', transparent: true, opacity: 0, depthWrite: false })); bandG.rotation.y = Math.PI; bandG.position.set(px(0), BY, WZ - .05); bandG.userData.wyNoOcc = 1; bandG.userData.wyNoMerge = 1; bandG.renderOrder = 1; G.add(bandG);
    } catch (e) { console.error('2F band', e) } };
    const dropBand = () => { if (!band) return; for (const m of [band, bandG]) { if (!m) continue; G.remove(m); m.geometry.dispose(); m.material.map && m.material.map.dispose(); m.material.dispose() } band = bandG = null };
    const buildMinis = () => { if (built || window.__wyNo2FMinis) return; built = true; try {
      new THREE.TextureLoader().load('wy-2f-minis.png', A => { if (!built) { A.dispose(); return } atlas = A; A.colorSpace = THREE.SRGBColorSpace; A.generateMipmaps = false; A.minFilter = THREE.LinearFilter;
      SPR.forEach(([x, y, w], i) => { const d = peds[i]; if (!d || !d.spin) return; const t = A.clone(); t.needsUpdate = true; t.repeat.set(1 / 5, 1 / 2); t.offset.set((i % 5) / 5, i < 5 ? .5 : 0);
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, alphaTest: .04, depthWrite: true })); sp.position.set(x, y, 0); sp.scale.set(w, w, 1); sp.userData.wyMini = 1; sp.userData.wyNoOcc = 1; sp.userData.wyNoMerge = 1; d.spin.add(sp);/* 12-17 陳老闆（2F 點模型沒反應）：上面的小模型也算展台，點模型＝點展台 */ sp.userData.wyPed = i; { const T = window.__wy2FPedTargets; T && !T.includes(sp) && T.push(sp) } }) });
      buildBand();
    } catch (e) { window.__wy2FErr = String(e && e.stack || e); console.error('2F peds', e) } }; window.__wy2FBuild = buildMinis;
    /* 12-15 08:2x 陳老闆（閃退）：離開 2F（展台 3 秒沒畫到）就把小模型拿掉、停掉知識島檢查 → 島上的素材不再被 2F 綁住；回 2F 再擺上 */
    setInterval(() => { if (!built || performance.now() - lastT < 3000) return; built = false; for (const d of peds) { if (!d || !d.spin) continue; for (let i = d.spin.children.length - 1; i >= 0; i--) { const c = d.spin.children[i]; if (c.userData && c.userData.wyMini) { d.spin.remove(c); { const T = window.__wy2FPedTargets, k = T ? T.indexOf(c) : -1; k >= 0 && T.splice(k, 1) } c.material.map && c.material.map.dispose(); c.material.dispose() } } } if (atlas) { atlas.dispose(); atlas = null } dropBand() }, 1500);
    /* 每格（只在畫到展台時才跑）：慢轉、人物走近亮燈 */
    const apL = new THREE.Vector3(); let lastT = 0;
    peds[0].P.children[2].frustumCulled = false;/* 第一座不在畫面內也要每格跑（慢擺、亮燈） */ peds[0].P.children[2].onBeforeRender = () => { const now = performance.now(), dt = Math.min(.1, (now - (lastT || now)) / 1000); lastT = now; buildMinis(); let ax = 1e9, az = 1e9; try { const a = o.actor && o.actor(); if (a && a.parent) { a.getWorldPosition(apL); roomRoot.worldToLocal(apL); ax = apL.x; az = apL.z } } catch (e) { }
      for (const d of peds) { d.t = (d.t || 0) + dt; d.spin.rotation.y = window.__wy2FYaw ?? FRONT; if (d.pop) { const tt = (performance.now() - d.pop) / 1000; if (tt > .7) { d.pop = 0; d.spin.scale.setScalar(1); d.spin.position.y = d.H } else { const e = 1 - tt / .7; d.spin.position.y = d.H + Math.abs(Math.sin(tt * Math.PI / .35)) * .28 * e; d.spin.scale.setScalar(1 + Math.sin(tt * Math.PI / .35) * .08 * e) } }/* 12-15 05:35 陳老闆：正面直接朝走道，不轉、不擺 *//* 12-15 05:3x 陳老闆：不擺動，正面直接轉向從電梯走過來的人（約 35 度），經過就看到正面 *//* 12-15 陳老闆：正面朝人，左右慢慢擺約 30 度，不轉到背面 */ const near = Math.hypot(ax - d.P.position.x, az - d.P.position.z) < 2.4 ? 1 : 0; d.k += (near - d.k) * Math.min(1, dt * 4); d.bm.opacity = .02 + .1 * d.k; d.gm.opacity = .12 + .3 * d.k } if (bandG) { let bi = 0, bk = 0; peds.forEach((d, i) => { if (d.k > bk) { bk = d.k; bi = i } }); bandG.position.x = px(bi); bandG.material.opacity = .55 * bk } };
    /* 12-16 陳老闆核定：德威陽模型工作室——點展台：模型彈一下＋音效＋哈姆太郎一句；城堡製作過程 5 座點了會短暫變成下一步；今天施工中的那座有小鷹架、油漆桶、刷子；五座島可「去看看」。
       不載任何圖或音檔（音效用現有的程式發聲），形狀共用現有金色材質，跟展台一樣只在 2F */
    if (!window.__wyNoStudio) try { const LINES = [['First, a pencil sketch.', 'Every line has to be clean.'], ['Clay model: shape first,', 'just like getting the facts straight.'], ['Color time! The boss picked gold.', 'YES, WE DO! should sparkle.'], ['Add the island and the sea.', 'Cases need the big picture too.'], ['Last, add the team,', 'and the castle comes alive!'], ['Three coats on the front door.', 'You can never over-prepare for court.'], ['The green dome is the hardest.', 'Patience and care, like any medical case.'], ['Repainted the roof three times.', 'Family matters need a gentle touch.'], ['Every light strip is in place,', 'just like every contract clause.'], ['Every book glued on, one by one.', 'Curious about the law? Start here.']]; const SPN = t => '<span style="white-space:nowrap">' + t + '</span>';
      const ISLE = [0, 0, 0, 0, 0, 1, 2, 3, 4, 5], SFXK = ['tap', 'tap', 'tap', 'tap', 'tap', 'tap', 'tap', 'tap', 'tap', 'tap'];
      const TODAY = 5 + Math.floor((Date.now() + 8 * 36e5) / 864e5) % 5;/* 每天（台灣時間）換一座在施工的島 */
      const tg = []; peds.forEach((d, i) => { const b = d.P.children[2]; if (b) { b.userData.wyPed = i; tg.push(b) } }); window.__wy2FPedTargets = tg;
      { const d = peds[TODAY], S = new THREE.Group(); S.position.set(.72, 0, .05); d.P.add(S); const add2 = (g, m, x, y, z) => { const k = new THREE.Mesh(g, m); k.position.set(x, y, z); k.userData.wyNoMerge = 1; k.userData.wyNoOcc = 1; S.add(k); return k };
        
        /* 12-16 哈姆太郎是真人大小、站在展台旁刷模型 → 不需要鷹架 */
        
        const paint = new THREE.MeshStandardMaterial({ color: '#C9507A', roughness: .5 }); const bucket = new THREE.Group(); bucket.position.set(1.05, 0, .42);/* 12-16 刷子拿掉後油漆桶看起來像杯子 → 不放 */
        const bk = new THREE.Mesh(new THREE.CylinderGeometry(.12, .1, .18, 14), gold2); bk.position.y = .09; bucket.add(bk); const pt = new THREE.Mesh(new THREE.CircleGeometry(.105, 14), paint); pt.rotation.x = -Math.PI / 2; pt.position.y = .175; bucket.add(pt);
        const paintM = paint; const bk2 = [bk, pt]; for (const k of bk2) { k.userData.wyNoMerge = 1; k.userData.wyNoOcc = 1 }
        /* 12-16 陳老闆：用知識島入口那個 3D 哈姆太郎（同一個人，不多做），在 2F 時站上鷹架拿刷子刷模型；回島上時回入口、刷子收起、筆電放回 */
        const HS = new THREE.Group(); HS.position.set(1.6, 0, .05); d.P.add(HS);
        const br = new THREE.Group(); { const hd = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .8, 8), new THREE.MeshStandardMaterial({ color: '#8B5A2B', roughness: .6 })); hd.position.y = .3; br.add(hd); const fer = new THREE.Mesh(new THREE.CylinderGeometry(.05, .04, .08, 10), gold2); fer.position.y = .72; br.add(fer); const tip = new THREE.Mesh(new THREE.BoxGeometry(.16, .16, .07), paint); tip.position.y = .82; br.add(tip);/* 12-16 動森式誇張道具：長柄大刷子，大頭身也看得到 */ br.visible = false; br.userData.wyHamBrush = 1 }
        const parts = hm => { if (hm.userData.wyHP) return hm.userData.wyHP; let arm = null, lap = null; hm.traverse(o => { if (!arm && o.isGroup && Math.abs(o.position.x - .19) < .005 && o.position.y > .4 && o.children.some(m => m.isMesh && m.geometry && m.geometry.type === 'SphereGeometry')) arm = o; if (!lap && o.isGroup && Math.abs(o.position.y - .36) < .01 && Math.abs(o.position.z - .3) < .01) lap = o }); return hm.userData.wyHP = { arm, lap } };
        window.__wyHamHome = hm => { const q = parts(hm); br.visible = false; try { if (hm.children[0]) hm.children[0].rotation.x = 0 } catch (e) { } if (q.lap) q.lap.visible = true; if (q.arm) { delete q.arm.userData.rest; q.arm.rotation.x = 0; q.arm.rotation.z = 0 } };
        /* 刷子從哈姆太郎右手伸向模型頂端（大頭身的手藏在頭下，刷子一律由手的位置指向模型，所以看起來是拿著在刷） */
        const _v = new THREE.Vector3(), _t = new THREE.Vector3(), _u = new THREE.Vector3(0, 1, 0);
        const aimBr = (hm, q) => { try { HS.updateMatrixWorld(true); const hand = q.arm && q.arm.children.find(m => m.isMesh && m.geometry && m.geometry.type === 'SphereGeometry'); if (hand) hand.getWorldPosition(_v); else hm.getWorldPosition(_v).add(new THREE.Vector3(0, .5, 0)); HS.worldToLocal(_v); d.P.localToWorld(_t.set(.3, d.H + .6, -.12)); HS.worldToLocal(_t); _v.y -= .08; { const o = _t.clone().sub(_v); o.y = 0; o.setLength(.12); _v.add(o) } const dir = _t.clone().sub(_v); const L = dir.length(); br.position.copy(_v); br.quaternion.setFromUnitVectors(_u, dir.normalize()); br.userData.q0 = br.quaternion.clone(); br.scale.setScalar(Math.max(.6, Math.min(1.4, L / .9))) } catch (e) { } };
        const hamTo2F = () => { let hm = window.__wyHamOne; if (!hm) { const def = window.wyStaffDef && window.wyStaffDef('Prince Hamlet'); if (!def || !window.wyMakeChibi) return null; hm = window.__wyHamOne = (window.wyMakeStaffLike ? window.wyMakeStaffLike('哈姆太郎') : window.wyMakeChibi(def, { share: true })) } if (hm.parent !== HS) { HS.add(hm); hm.position.set(0, 0, 0); hm.rotation.y = -2.55; hm.visible = true; const q = parts(hm); if (q.lap) q.lap.visible = false;   hm.traverse(o => { if (o.isMesh) o.userData.wyPed = TODAY }); if (!hm.userData.wy2FT) { hm.userData.wy2FT = 1; hm.traverse(o => { if (o.isMesh) tg.push(o) }) } } return hm };
        window.__wy2FHamTo = hamTo2F;
        /* 12-16 陳老闆：刷子被大頭擋住看不到 → 改動森工作台做法：哈姆太郎身體一下一下點動，模型上冒彩色小點往上飄（正在上色），不用道具 */
        const SPG = new THREE.SphereGeometry(.045, 8, 6), SPC = ['#F26B8A', '#F2C14E', '#5AA9E6', '#5CBF9B', '#B07FE0'], sp = [];
        for (let k = 0; k < 6; k++) { const m = new THREE.Mesh(SPG, new THREE.MeshBasicMaterial({ color: SPC[k % SPC.length], transparent: true, opacity: 0, depthWrite: false })); m.userData.wyNoMerge = 1; m.userData.wyNoOcc = 1; m.frustumCulled = false; d.P.add(m); sp.push({ m, t: -1 }) }
        let spN = 0, spLast = 0, sweepM = null; const paintU = { value: 1.05 };
        sp[0].m.onBeforeRender = () => { const hm = window.__wyHamOne; const on = hm && hm.parent === HS; const now = performance.now(), t = now / 1000;
          if (on) { const turn = now < (hm.userData.wyTurnUntil || 0); hm.rotation.y += ((turn ? -2.95 : -2.55) - hm.rotation.y) * .15; const c0 = hm.children[0]; if (c0) c0.rotation.x = turn ? 0 : .05 + Math.max(0, Math.sin(t * 6)) * .1;
            if (!sweepM) { const spr = d.spin.children.find(c => c.userData && c.userData.wyMini); if (spr && spr.material && spr.material.map) { sweepM = spr.material; const oy = spr.material.map.offset.y; sweepM.onBeforeCompile = sh => { sh.uniforms.uP = paintU; sh.uniforms.uOY = { value: oy }; sh.fragmentShader = 'uniform float uP; uniform float uOY;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n{ float ly = (vMapUv.y - uOY) * 2.0; if (ly > uP) { float g = dot(diffuseColor.rgb, vec3(.299, .587, .114)); diffuseColor.rgb = mix(vec3(g), diffuseColor.rgb, .1) * 1.04; } else if (ly > uP - .025) { diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, .95, .8), .55); } }') }; sweepM.customProgramCacheKey = () => 'wyPaintSweep'; sweepM.needsUpdate = true } }
            paintU.value = Math.min(1.05, ((t % 22) / 18) * 1.1 - .05); if (now - spLast > 600) { spLast = now; const s0 = sp[spN++ % sp.length], a = Math.random() * 6.283, r = .12 + Math.random() * .25; s0.t = now; s0.x = Math.cos(a) * r; s0.z = Math.sin(a) * r; s0.y = d.H + .25 + Math.random() * .3 } }
          for (const s0 of sp) { if (s0.t < 0) { s0.m.material.opacity = 0; continue } const k = (now - s0.t) / 900; if (k >= 1) { s0.t = -1; s0.m.material.opacity = 0; continue } s0.m.position.set(s0.x, s0.y + k * .3, s0.z); const e = k < .2 ? k / .2 : 1 - (k - .2) / .8; s0.m.scale.setScalar(.6 + e * .8); s0.m.material.opacity = e } };
        sp[0].m.visible = true; sp[0].m.material.opacity = 0; }
      { const B = peds[0].P.children[2], ob = B.onBeforeRender; let inv = 0; B.onBeforeRender = (...a) => { ob && ob.apply(B, a); { const g0 = window.__wyGame; if (g0 && g0.inside() && (!g0.floor || g0.floor() === 2) && window.__wy2FHamTo) window.__wy2FHamTo() } if (inv === 1 || window.__wy2FInvited) return; const g = window.__wyGame; if (!g || !g.inside() || (g.floor && g.floor() !== 2)) return; if (!inv) { inv = performance.now(); return } if (performance.now() - inv < 1400) return; inv = 1; window.__wy2FInvited = 1;/* 12-16 第一次上 2F：哈姆太郎在鷹架上跳一下招呼 */ try { window.__wyHamOne && window.__wyHamOne.userData.chibi.hop() } catch (e) { } try { window.wyCornerSay && window.wyCornerSay(2, SPN('Come watch me build!') + SPN('Tap a stand to see.'), 4600) } catch (e) { } } }
      let morphT = 0;
      const go = (i, n = 0) => { setTimeout(() => { try { const cl = document.querySelector('#wyFB.on .wyGHCloud'); if (!cl || cl.style.visibility === 'hidden') { if (n < 80) go(i, n + 1); return }/* 12-17 13:4x：泡泡真的出現了才加按鈕（排隊中、已收起的舊泡泡不加） */ if (cl.querySelector('.wyPedGo')) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'wyPedGo'; b.textContent = 'Take me there →'; b.style.cssText = 'display:block;margin:8px auto 2px;border:0;border-radius:999px;padding:8px 18px;background:#1A2B4C;color:#F3D9A4;font:800 14px/1 WYRound,-apple-system,"PingFang TC","Noto Sans TC",sans-serif;letter-spacing:1px;box-shadow:0 0 0 2px #C9A66B;cursor:pointer;pointer-events:auto';
          b.addEventListener('click', e => { e.stopPropagation(); e.preventDefault(); try { window.wyCornerHide && window.wyCornerHide() } catch (er) { } const g = window.__wyGame; if (!g) return; try { window.wySfx && window.wySfx('open') } catch (er) { } g.leave(); const t0 = performance.now(); const w = () => { if (!g.inside()) { setTimeout(() => g.enter(ISLE[i]), 400); return } if (performance.now() - t0 < 8000) setTimeout(w, 200) }; setTimeout(w, 300) }); b.addEventListener('pointerdown', e => e.stopPropagation());/* 12-17 10:2x 陳老闆：只是點一下、不想去的人要能關掉 → 旁邊加「先不用」，按了泡泡收起來 */ const row = document.createElement('div'); row.className = 'wyPedRow'; row.style.cssText = 'display:flex;gap:8px;justify-content:center;align-items:center;margin:8px auto 2px'; b.style.margin = '0'; b.style.whiteSpace = 'nowrap'; b.style.flex = 'none'; const nb = document.createElement('button'); nb.type = 'button'; nb.className = 'wyPedNo'; nb.textContent = 'Not now'; nb.style.cssText = 'border:0;border-radius:999px;padding:8px 14px;background:#F3E6CC;color:#1A2B4C;font:800 14px/1 WYRound,-apple-system,"PingFang TC","Noto Sans TC",sans-serif;letter-spacing:1px;box-shadow:0 0 0 2px #C9A66B;cursor:pointer;pointer-events:auto;white-space:nowrap;flex:none'; nb.addEventListener('click', e => { e.stopPropagation(); e.preventDefault(); try { window.wySfx && window.wySfx('tap') } catch (er) { } try { window.wyCornerHide && window.wyCornerHide() } catch (er) { } }); nb.addEventListener('pointerdown', e => e.stopPropagation()); row.appendChild(nb); row.appendChild(b); cl.appendChild(row) } catch (e) { } }, 60) };
      window.__wy2FPedTap = o2 => { let q = o2; while (q && q.userData.wyPed == null) q = q.parent; if (!q) return; const i = q.userData.wyPed, d = peds[i]; d.pop = performance.now(); if (i === TODAY) try { const hm = window.__wyHamOne; hm.userData.wyTurnUntil = performance.now() + 1700; hm.userData.chibi.wave() } catch (e) { }
        try { window.wySfx && window.wySfx(SFXK[i]) } catch (e) { }
        if (i < 5) { const sp = d.spin.children.find(c => c.userData && c.userData.wyMini); if (sp && sp.material.map) { const m = sp.material.map, n = Math.min(4, i + 1); clearTimeout(morphT); setTimeout(() => { m.offset.set(n / 5, .5) }, 180); morphT = setTimeout(() => { m.offset.set(i / 5, .5) }, 1700) } }
        try { window.wyCornerSay && window.wyCornerSay(2, (i === TODAY ? SPN('Today’s project: this one!') : '') + LINES[i].map(SPN).join(''), 4600) } catch (e) { }/* 12-17 14:5x 陳老闆：泡泡有問問題才放〔無法度〕〔有法度〕；只是提醒的不放 → 會帶人去島上的展台，句尾加問句「要去○○島看看嗎？」再放兩顆鈕；城堡草稿 5 座只講話不放鈕 */
        /* 12-17 16:3x 陳老闆：點展台把人傳送到島上太莫名其妙 → 不傳送、不放按鈕、不問，只講故事 */ };
    } catch (e) { console.error('2F studio', e) }
  }
  // 門口暖光（地上一片淡淡的暖黃）
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.6), new THREE.MeshBasicMaterial({ color: '#FFC86A', transparent: true, opacity: .28, depthWrite: false })); glow.rotation.x = -Math.PI / 2; glow.position.set(-11.6, .06, 17.3); glow.userData.wyNoOcc = 1; roomRoot.add(glow);
  // 踩到豆子輕輕彈一下
  const ap = new THREE.Vector3(); let last = 0;
  const tick = () => {
    requestAnimationFrame(tick); const now = performance.now(); const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!(inside2F && inside2F())) return; const A = actor && actor(); if (!A || !A.parent) return; A.getWorldPosition(ap); roomRoot.worldToLocal(ap);
    let ch = false; for (const p of P) { const d = Math.hypot(p.x - ap.x, p.z - ap.z); if (d < .55 && p.b < .05 && !p.hit) { p.b = 1; p.hit = 1; ch = true; try { window.wySfx && window.wySfx('pop') } catch (e) { } } if (d > 1.2) p.hit = 0; if (p.b > 0) { p.b = Math.max(0, p.b - dt * 4); ch = true } }
    const t = now / 1000; glow.material.opacity = .24 + Math.sin(t * 1.6) * .05;
    if (ch) put();
  }; tick();

  // ---------- 12-15 09:3x 陳老闆：2F Tea Room鏡頭那一側補牆（咖啡吧台牆）：牆照抄兩側、黑板菜單、兩側開放層架（扭蛋蛋殼＋金色茶杯）、兩盞吊燈；鏡頭在牆外時整組不畫 ----------
  try { const TR = o.teaRoot; if (TR) { TR.updateMatrixWorld(true); const inv = TR.matrixWorld.clone().invert(), bb = new THREE.Box3(); let wallM = null, panM = null;
    TR.traverse(m => { if (!m.isMesh || !m.material || Array.isArray(m.material)) return; bb.setFromObject(m).applyMatrix4(inv); const sx = bb.max.x - bb.min.x, sz = bb.max.z - bb.min.z, sy = bb.max.y - bb.min.y; if (!wallM && sy > 6 && sx < .5 && sz > 20 && !m.material.map) wallM = m.material; if (!panM && m.material.map && sx < .2 && sz > 18 && sy > 6) panM = m.material });
    const ZW = 10.98, X0 = 101.5, X1 = 128.5, XC = (X0 + X1) / 2, WH = 6.4, G = new THREE.Group(); G.name = 'wyTeaWall'; TR.add(G);
    const pl = (w, h, x, y, z, mat) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = Math.PI; m.userData.wyNoOcc = 1; m.userData.wyNoMerge = 1; m.castShadow = false; G.add(m); return m };
    const bx = (w, h, d, x, y, z, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.userData.wyNoOcc = 1; m.userData.wyNoMerge = 1; G.add(m); return m };
    pl(X1 - X0, WH, XC, WH / 2, ZW, new THREE.MeshBasicMaterial({ color: (wallM && wallM.color ? wallM.color.clone() : new THREE.Color('#fff0e6')).multiplyScalar(.93) }));/* 跟往上補的牆同一個顏色，上下一致 */
    // 黑板菜單（主角，人物轉身第一眼的高度）
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 160; const g = cv.getContext('2d'); g.scale(.8, .8);/* 12-15 10:1x 記憶體：黑板圖 320→256 */
    g.fillStyle = '#2E3B2F'; g.fillRect(0, 0, 320, 200); g.strokeStyle = '#F3E9DA'; g.lineWidth = 2; g.strokeRect(8, 8, 304, 184);
    g.fillStyle = '#F3E9DA'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 30px WYRound,sans-serif'; g.fillText('YES, WE DO! MENU', 160, 38);
    g.fillStyle = '#E4C589'; g.font = '700 20px WYRound,sans-serif'; g.textAlign = 'left'; g.fillText('Attorney Pochun Lin’s Coffee', 40, 88); g.fillText('Exhibit Sandwich', 40, 122); g.fillText('Overtime Special', 40, 156);
    g.fillStyle = '#F3E9DA'; for (const [x, y] of [[262, 88], [262, 122], [262, 156]]) { g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.fill() }
    const ct = new THREE.CanvasTexture(cv); ct.colorSpace = THREE.SRGBColorSpace; ct.generateMipmaps = false; ct.minFilter = THREE.LinearFilter;
    const wood = new THREE.MeshStandardMaterial({ color: '#8E5F3A', roughness: .7 }), gold = new THREE.MeshStandardMaterial({ color: '#E2BE72', roughness: .3, metalness: .7 });
    const BW = 4.2, BH = 2.7, BY = 3.0, BXc = 114.6; bx(BW + .3, BH + .3, .1, BXc, BY, ZW - .06, wood); pl(BW, BH, BXc, BY, ZW - .12, new THREE.MeshBasicMaterial({ map: ct }));
    // 12-15 09:4x 陳老闆：層架、吊燈拿掉；黑板移到右邊；加沖繩海景窗（色塊拼，跟 3F 夜景窗同做法，不用圖），白天／晚上換顏色
    const WX = 121.4, WW = 6.6, WH2 = 4.2, WB = 1.0, WZ = ZW - .05; const wf = new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: .5 });
    const WZf = ZW - .14; bx(WW + .3, .18, .14, WX, WB - .09, WZf, wf); bx(WW + .3, .18, .14, WX, WB + WH2 + .09, WZf, wf); for (const s of [-1, 0, 1]) bx(.14, WH2, .14, WX + s * WW / 2, WB + WH2 / 2, WZf, wf);
    const C = { sky: new THREE.MeshBasicMaterial(), sea1: new THREE.MeshBasicMaterial(), sea2: new THREE.MeshBasicMaterial(), sand: new THREE.MeshBasicMaterial(), cloud: new THREE.MeshBasicMaterial(), palm: new THREE.MeshBasicMaterial(), leaf: new THREE.MeshBasicMaterial(), moon: new THREE.MeshBasicMaterial({ color: '#FFF4C8' }) };
    const zz = ZW - .06, sy0 = WB + WH2 * .52; pl(WW, WH2, WX, WB + WH2 / 2, zz + .03, C.sky);/* 窗景放在牆面前面（館內看得到） */
    pl(WW, WH2 * .2, WX, sy0 - WH2 * .1, zz + .02, C.sea1); pl(WW, WH2 * .16, WX, sy0 - WH2 * .28, zz + .015, C.sea2); pl(WW, WH2 * .2, WX, WB + WH2 * .1, zz + .01, C.sand);
    const cl = []; for (const [x, y, r] of [[-1.8, .82, .32], [-1.45, .84, .24], [1.2, .78, .26], [1.5, .8, .2]]) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 20), C.cloud); m.position.set(WX + x, WB + WH2 * y, zz); m.rotation.y = Math.PI; m.scale.x = 1.6; G.add(m); cl.push(m) }
    const moon = new THREE.Mesh(new THREE.CircleGeometry(.28, 20), C.moon); moon.position.set(WX + 2.1, WB + WH2 * .82, zz); moon.rotation.y = Math.PI; G.add(moon);
    /* 12-15 10:0x 陳老闆：窗外要是從這個位置真的看得到的島（實拍對照：左邊遠方一座小島、右邊一座有紅藍屋頂和椰子樹的小島），色塊畫，不用圖 */
    { const hz = sy0 + .02; const isl = (x, w, h, roofs, palm) => { const sd = new THREE.Mesh(new THREE.CircleGeometry(1, 24), C.sand); sd.scale.set(w * .6, h * .28, 1); sd.position.set(WX + x, hz, zz - .005); sd.rotation.y = Math.PI; G.add(sd);
        const gr = new THREE.Mesh(new THREE.CircleGeometry(1, 24, 0, Math.PI), C.palm2); gr.scale.set(w * .5, h * .55, 1); gr.position.set(WX + x, hz, zz - .007); gr.rotation.y = Math.PI; G.add(gr);
        roofs.forEach(([dx, c], k) => { const rf = new THREE.Mesh(new THREE.CircleGeometry(h * .32, 3), new THREE.MeshBasicMaterial({ color: c })); rf.position.set(WX + x - dx * w, hz + h * .62, zz - .009); rf.rotation.set(0, Math.PI, Math.PI / 2); G.add(rf); C['roof' + x + k] = rf.material });
        if (palm) { const tk = new THREE.Mesh(new THREE.PlaneGeometry(.05, h * 1.1), C.palm); tk.position.set(WX + x - w * .42, hz + h * .55, zz - .008); tk.rotation.y = Math.PI; G.add(tk); for (const a of [-.5, 0, .5]) { const lf = new THREE.Mesh(new THREE.PlaneGeometry(h * .7, .07), C.leaf); lf.position.set(WX + x - w * .42, hz + h * 1.08, zz - .009); lf.rotation.set(0, Math.PI, a); G.add(lf) } } };
      C.palm2 = new THREE.MeshBasicMaterial(); isl(1.9, .6, .32, [[.05, '#D9534F'], [-.12, '#3E6DB5']], false); isl(-1.2, 1.5, .62, [[.1, '#3E6DB5'], [-.05, '#E0705A'], [-.2, '#D9534F']], true) }
    const DAY = { sky: '#BFE6F7', sea1: '#2F9FD0', sea2: '#5CC9D6', sand: '#F6EBD2', cloud: '#FFFFFF', palm: '#8E5F3A', leaf: '#3E9A5C', palm2: '#7CC36B' }, NIGHT = { sky: '#14254A', sea1: '#0E2B4E', sea2: '#16406A', sand: '#8C8270', cloud: '#2A3B63', palm: '#2E2418', leaf: '#1E3A2A', palm2: '#1F3A2A' };
    let nightNow = null; const setDN = n => { if (n === nightNow) return; nightNow = n; const P = n ? NIGHT : DAY; for (const k in P) C[k].color.set(P[k]); moon.visible = n; for (const m of cl) m.visible = !n || true };
    setDN(!!window.wyIsNight); setInterval(() => setDN(!!window.wyIsNight), 4000);
    // 黑板（移到窗戶右邊）
    // 鏡頭在牆外（平常的視角）時整組不畫，轉過去才看得到
    let S = TR; while (S.parent) S = S.parent; const prev = S.onBeforeRender, v = new THREE.Vector3();
    S.onBeforeRender = function (r, s2, c) { try { if (prev) prev.apply(this, arguments) } catch (e) { } try { v.copy(c.position); TR.worldToLocal(v); G.visible = v.z < ZW - .15 } catch (e) { } };
  } } catch (e) { console.error('tea wall', e) }

  // ---------- 12-15 09:4x 陳老闆：城堡 1F、2F、Tea Room四面牆往上補到鏡頭上方＋天花板（照四館：用原本牆同一份材質，不改原本樣子），鏡頭轉一整圈都是房內 ----------
  const raise = (R, x0, x1, z0, z1, ys, H, name) => { try { if (!R) return; R.updateMatrixWorld(true); const inv = R.matrixWorld.clone().invert(), bb = new THREE.Box3(); let wm = null, best = 0;
      R.traverse(m => { if (!m.isMesh || !m.material || Array.isArray(m.material) || m.material.transparent || m.material.map) return; bb.setFromObject(m).applyMatrix4(inv); const h = bb.max.y - bb.min.y, sx = bb.max.x - bb.min.x, sz = bb.max.z - bb.min.z; if (h > ys * .7 && Math.min(sx, sz) < .8 && Math.max(sx, sz) > 8 && Math.max(sx, sz) * h > best) { best = Math.max(sx, sz) * h; wm = m.material } });
      wm = new THREE.MeshBasicMaterial({ color: (wm && wm.color ? wm.color.clone() : new THREE.Color('#f5efe6')).multiplyScalar(.93) });/* 往上補的牆不吃燈光（高處燈照不到會變灰），用原本牆色 */ const G = new THREE.Group(); G.name = name; R.add(G); const eh = H - ys, ey = ys + eh / 2;
      const pl = (w, h, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wm); m.position.set(x, y, z); m.rotation.y = ry; m.userData.wyNoOcc = 1; m.userData.wyNoMerge = 1; m.castShadow = false; G.add(m) };
      const q = .06;/* 放在原本牆的外側一點：跟原本牆重疊的部分被原本牆蓋住，只露出往上補的那段，不會閃 */ pl(x1 - x0 + .2, eh, (x0 + x1) / 2, ey, z0 - q, 0); pl(x1 - x0 + .2, eh, (x0 + x1) / 2, ey, z1 + q, Math.PI); pl(z1 - z0 + .2, eh, x0 - q, ey, (z0 + z1) / 2, Math.PI / 2); pl(z1 - z0 + .2, eh, x1 + q, ey, (z0 + z1) / 2, -Math.PI / 2);
      const cm = new THREE.MeshBasicMaterial({ color: wm.color ? wm.color.clone().multiplyScalar(.95) : '#efe6dc' }); const c = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), cm); c.rotation.x = Math.PI / 2; c.position.set((x0 + x1) / 2, H, (z0 + z1) / 2); c.userData.wyNoOcc = 1; c.userData.wyNoMerge = 1; G.add(c);
    } catch (e) { console.error('raise ' + name, e) } };
  setTimeout(() => { raise(o.lobbyRoot, -13.1, 13.1, -10.55, 11, 7.3, 10.5, 'wy1FRaise'); raise(o.teaRoot, 101.66, 128.34, -10.84, 10.97, 6.3, 10, 'wyTeaRaise'); raise(roomRoot, -13, 33.3, -10.5, 22.5, 8.3, 18, 'wy2FRaise'); raise(wy3Root, -9.4, 9.4, -7.15, 9.75, 4.3, 10, 'wy3FRaise') }, 1500);

  // ---------- 3F 鏡頭那一側補牆＋落地窗台北夜景 ----------
  try {
    wy3Root.updateMatrixWorld(true); let wm = null, best = 0; const b = new THREE.Box3();
    wy3Root.traverse(m => { if (!m.isMesh || !m.material || Array.isArray(m.material) || m.material.transparent || m.material.map) return; b.setFromObject(m); const h = b.max.y - b.min.y, sp = Math.max(b.max.x - b.min.x, b.max.z - b.min.z); if (h > 3.5 && h < 7 && sp > 12 && sp * h > best) { best = sp * h; wm = m.material } });
    const Wg = new THREE.Group(); Wg.name = 'wy3Window'; wy3Root.add(Wg); const Z = 8.55, X0 = -9.5, X1 = 9.9, H = 5.0;
    const pl = (w, h, x, y, z, mat) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = Math.PI; m.userData.wyNoOcc = 1; m.castShadow = false; Wg.add(m); return m };
    const wall = wm || new THREE.MeshStandardMaterial({ color: '#E9E0EE', roughness: .85 });
    // 窗洞兩側與上下的牆
    const wx0 = -5.2, wx1 = 5.2, wy0 = .55, wy1 = 4.3;
    pl(wx0 - X0, H, (X0 + wx0) / 2, H / 2, Z, wall); pl(X1 - wx1, H, (X1 + wx1) / 2, H / 2, Z, wall);
    pl(wx1 - wx0, wy0, 0, wy0 / 2, Z, wall); pl(wx1 - wx0, H - wy1, 0, (H + wy1) / 2, Z, wall);
    // 天花板：跟牆同色，不受燈光影響（往上看不會看到外面）
    { const cm = new THREE.MeshBasicMaterial({ color: wall.color ? wall.color.clone().multiplyScalar(.92) : '#E2D8E8' }); const c = new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0 + .4, Z + 7.6), cm); c.rotation.x = Math.PI / 2; c.position.set((X0 + X1) / 2, H, (Z - 7.4) / 2); c.userData.wyNoOcc = 1; Wg.add(c) }
    // 夜空
    const sky = new THREE.MeshBasicMaterial({ color: '#0E1F3D' }); pl(wx1 - wx0, wy1 - wy0, 0, (wy0 + wy1) / 2, Z + .25, sky);
    const sky2 = new THREE.MeshBasicMaterial({ color: '#1C3561' }); pl(wx1 - wx0, 1.1, 0, wy0 + 1.0, Z + .24, sky2);
    // 大樓剪影
    const bld = new THREE.MeshBasicMaterial({ color: '#0A1428' }); const blds = [[-4.6, .9, 1.4], [-3.5, 1.1, 2.0], [-2.3, .8, 1.2], [-1.2, 1.0, 1.7], [1.5, 1.0, 1.5], [2.6, .9, 2.1], [3.7, 1.0, 1.3], [4.6, .8, 1.8]];
    for (const [x, w, h] of blds) pl(w, h, x, wy0 + h / 2, Z + .2, bld);
    // 101：分節塔身＋尖頂
    for (let k = 0; k < 7; k++) { const w = .62 - k * .03; pl(w, .32, .2, wy0 + .9 + k * .34, Z + .19, bld) } pl(.75, .9, .2, wy0 + .45, Z + .19, bld); pl(.08, .55, .2, wy0 + 3.4, Z + .19, bld);
    // 窗燈
    const lit = new THREE.MeshBasicMaterial({ color: '#FFD27A' }); const lg = new THREE.PlaneGeometry(.07, .09); const n = 60, im = new THREE.InstancedMesh(lg, lit, n);
    let sd = 3; const r2 = () => (sd = (sd * 9301 + 49297) % 233280) / 233280; let c = 0;
    for (const [x, w, h] of blds) for (let j = 0; j < 7 && c < n; j++) { m4.compose(new THREE.Vector3(x + (r2() - .5) * w * .8, wy0 + .15 + r2() * (h - .3), Z + .18), new THREE.Quaternion().setFromAxisAngle(up, Math.PI), new THREE.Vector3(1, 1, 1)); im.setMatrixAt(c++, m4) }
    im.count = c; im.userData.wyNoOcc = 1; Wg.add(im);
    // 月亮
    const moon = new THREE.Mesh(new THREE.CircleGeometry(.28, 20), new THREE.MeshBasicMaterial({ color: '#FFF1C8' })); moon.position.set(-3.2, wy1 - .7, Z + .21); moon.rotation.y = Math.PI; Wg.add(moon);
    // 金色窗框與窗格
    const gold = new THREE.MeshStandardMaterial({ color: '#D6B77B', roughness: .32, metalness: .52 });
    const fr = (w, h, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, .12), gold); m.position.set(x, y, Z - .04); m.userData.wyNoOcc = 1; Wg.add(m) };
    fr(wx1 - wx0 + .2, .12, 0, wy0); fr(wx1 - wx0 + .2, .12, 0, wy1); fr(.12, wy1 - wy0, wx0, (wy0 + wy1) / 2); fr(.12, wy1 - wy0, wx1, (wy0 + wy1) / 2);
    for (const x of [-2.6, 0, 2.6]) fr(.06, wy1 - wy0, x, (wy0 + wy1) / 2); fr(wx1 - wx0, .06, 0, wy0 + (wy1 - wy0) * .62);
    /* 跟島上天空同步：白天＝藍天、灰藍大樓、窗燈不亮、太陽；晚上＝夜空、深色剪影、窗燈、月亮（只換顏色，不加記憶體） */
    const day = { sky: '#8EC8EE', sky2: '#CFE8F7', bld: '#7C93AD', moon: '#FFE28A' }, night = { sky: '#0E1F3D', sky2: '#1C3561', bld: '#0A1428', moon: '#FFF1C8' };
    let last = null; const sync = () => { let n = false; try { n = window.wySky ? window.wySky.phase() === 'night' : !!window.wyIsNight } catch (e) { n = !!window.wyIsNight } if (n === last) return; last = n; const C = n ? night : day; sky.color.set(C.sky); sky2.color.set(C.sky2); bld.color.set(C.bld); moon.material.color.set(C.moon); moon.scale.setScalar(n ? 1 : 1.5); moon.position.y = n ? wy1 - .7 : wy1 - .6; im.visible = n };
    sync(); setInterval(sync, 3000);
  } catch (e) { console.error('3F window', e) }
}
