// v524：動森式室內鏡頭（先試醫療島）
// 平常：鏡頭柔順跟著人物（約 0.15 秒），角度固定、不能轉，可縮放、可拖畫面（放開自動Back to me）
// 牆：擋到鏡頭那面整面隱藏（牆上裝飾一起）；家具：擋到人物的那一圈局部透明（同島外的樹）
// 進門：約 3 秒Overview導覽再滑到人物；右上「Overview」鈕：拉遠慢轉看整間
import { wallCut } from './wy-wallcut.js?v=662';
import { grabPan, pinchFling } from './wy-grab.js?v=680';
export function setupRoomCam(T, room, opt) {
  const cam = room.camera, ctl = room.orbit, canvas = opt.canvas;
  const C = new T.Vector3(...(opt.center ?? [0, 0, 0]));
  const tgtY = opt.targetY ?? 2.4;
  const phi = opt.phi ?? 1.0, theta = opt.theta ?? .14;
  const D = opt.dist ?? 26;                       // 跟隨距離
  const box = opt.box ?? { x: [-6.5, 6.5], z: [-5, 6] };
  const pano = { dist: opt.panoDist ?? 40, tgt: new T.Vector3(C.x, tgtY + .6, C.z - .6), swing: .55, period: 16 };
  const dir = new T.Vector3().setFromSpherical(new T.Spherical(1, phi, theta));
  const tmp = new T.Vector3(), tmp2 = new T.Vector3();
  let mode = 'follow', manualT = 0, panoT0 = 0, intro = null, lastActor = new T.Vector3(1e9, 0, 0), panoHold = 0;
  const RM = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches } catch (e) { return false } })();
  let curTheta = theta;

  const conf = () => {
    ctl.enableRotate = false; ctl.enablePan = false; ctl.enableZoom = true; ctl.screenSpacePanning = false; ctl.zoomToCursor = true; ctl.enableDamping = true;
    ctl.minDistance = D * .6; ctl.maxDistance = pano.dist * 1.05; ctl.zoomSpeed = .7; ctl.panSpeed = 1.1;
    ctl.mouseButtons.LEFT = T.MOUSE.PAN; ctl.touches.ONE = T.TOUCH.PAN; ctl.touches.TWO = T.TOUCH.DOLLY_PAN;
    ctl.minPolarAngle = 0; ctl.maxPolarAngle = Math.PI; ctl.minAzimuthAngle = -Infinity; ctl.maxAzimuthAngle = Infinity;
  };
  conf();
  /* 12-12 陳老闆：四館改動森室內鏡頭（同城堡 2F）——opt.ac 有設就用：到達 28 度、兩指拉遠到 45 度、背景 0%、不顯示Overview鈕 */
  let rig = opt.ac ? acRig(T, Object.assign({ aspect: () => cam.aspect }, opt.ac)) : null; room.wyAcRig = rig;
  /* 12-12 調站位用：換 ac 參數（站位、面向、牆）後重建鏡頭模型並重新到達 */ room.wyAcSet = ac => { opt.ac = Object.assign({}, opt.ac, ac); rig = room.wyAcRig = acRig(T, Object.assign({ aspect: () => cam.aspect }, opt.ac)); ctl.maxDistance = rig.cc(rig.pdMax).dmax * 1.02; return room.wyCamArrive() };
  const actorPos = () => { const a = opt.actor && opt.actor(); if (!a || !a.parent) return null; return a.getWorldPosition(tmp2) };
  room.wyActorPos = () => { const q = actorPos(); if (q) return q.clone(); const at = opt.ac && opt.ac.at; return at ? new T.Vector3(at[0], 0, at[1]) : null };   /* 12-13 主線：Overview視點用人物位置 */
  const clampT = v => { v.x = T.MathUtils.clamp(v.x, box.x[0], box.x[1]); v.z = T.MathUtils.clamp(v.z, box.z[0], box.z[1]); return v };
  const followGoal = out => { const a = actorPos(); out.set(a ? a.x : C.x, tgtY, a ? a.z : C.z); return clampT(out) };
  const dirAt = th => tmp.setFromSpherical(new T.Spherical(1, phi, th));

  // ---------- 牆：收集、整面隱藏 ----------
  let walls = [];
  const collectWalls = () => {
    for (const w of walls) { if (w.wc) { w.wc.want = 0; w.wc.p = 0; w.wc.plane.constant = w.wc.top + 100; w.wc.cap.visible = false; wc().free(w.wc) } }
    walls = [];
    const bb = new T.Box3(), s = new T.Vector3(), c = new T.Vector3(), list = [];
    room.scene.traverse(o => {
      if (!o.isMesh || Array.isArray(o.material) || isActor(o) || o.userData.wyEntry) return;   /* 12-14 23:4x：入口補的牆、門、地墊不算可降的牆，也不算牆上裝飾（不然整扇門會被一起切掉） */
      /* 12-11 B（醫療館 Logo 不見的根因）：本來就被藏起來的物件不算牆、也不算牆上裝飾——醫療館把直立的 Logo 背板、金框切成小段貼上弧牆後，原本那整片已藏起來（index.html 醫療館弧牆段），
         這裡若把它當成牆，showWall 會把它設回看得見，整片深綠板又出現在原位（z≈-8.9），擋在搬到弧牆上的 Logo（z≈-11.3）前面 */
      for (let q = o; q && q !== room.scene; q = q.parent) if (!q.visible) return;
      bb.setFromObject(o); bb.getSize(s); bb.getCenter(c);
      list.push({ o, box: bb.clone(), size: s.clone(), c: c.clone() });
    });
    /* 12-26 陳老闆（家庭島書櫃轉到某些角度上面三層書不見、剩空架子）：書櫃是一整組落地家具，但上層的書、隔板單獨看「離地高、貼牆」被當成牆上裝飾，牆降下時被切掉，只剩最下層 → 零件所屬的整組（群組）若是落地、有深度、不大於 6 米的家具，整組都不算牆上裝飾 */
    const GF = new Map(), gbb = new T.Box3(), gsz = new T.Vector3();
    const inFurn = o => { for (let q = o.parent; q && q !== room.scene; q = q.parent) { let r = GF.get(q); if (r === undefined) { gbb.setFromObject(q); gbb.getSize(gsz); r = !gbb.isEmpty() && gsz.x <= 6 && gsz.z <= 6 && gsz.y <= 6 && gbb.min.y < (opt.floorY ?? 0) + .25 && Math.min(gsz.x, gsz.z) > .35; GF.set(q, r) } if (r) return true } return false };
    for (const it of list) {
      const { size: s, c } = it;
      if (!/^wyMed(Brand|Glass)$/.test(it.o.name || '') && (s.y < 3 || Math.min(s.x, s.z) > .9 || Math.max(s.x, s.z) < 1.1)) continue;   /* 12-11 三線：醫療館弧牆段（有名字）一律算牆——斜放約 45 度的段世界外框約 1.3×1.3，原本被「太厚」排除：品牌牆 15 段只有 6 段會降，整片一起降做不到 */
      const dx = c.x - C.x, dz = c.z - C.z, r = Math.hypot(dx, dz);
      if (r < (opt.wallR ?? 7.5)) continue;
      if (it.o.userData.wyBrandDeco) continue;   // 貼在弧牆上的東西不是牆
      const w = { o: it.o, n: new T.Vector2(dx / r, dz / r), deco: [], f: 0, early: !!(opt.arcR && r >= opt.arcR - .6 && !/^wyMed(Brand|Glass)$/.test(it.o.name || '')) };
      // 牆上的裝飾：貼著這面牆、離地有高度、比牆小
      if (!it.o.material.transparent) {
        const thinX = s.x < s.z;
        for (const d of list) {
          if (d === it || d.size.y > s.y + .2) continue;
          const thinN = thinX ? d.size.x : d.size.z;
          const off = thinX ? Math.abs(d.c.x - c.x) : Math.abs(d.c.z - c.z);
          const along = thinX ? Math.abs(d.c.z - c.z) <= s.z / 2 + .2 : Math.abs(d.c.x - c.x) <= s.x / 2 + .2;
          if (!along) continue;
          // 12-10 陳老闆：牆上的東西要跟牆一起降——高處裝飾、貼牆的薄條（腰線、扶手、門框、細柱，任何高度），以及靠著牆的高大物件（玻璃電梯等）；有深度的家具（書櫃、櫃子）不切
          const deco = off < .9 && (d.c.y >= 1.3 || thinN <= .35) && (thinN <= .35 || Math.max(d.size.x, d.size.z) <= Math.max(s.x, s.z) * .8);
          const near = (thinX ? Math.min(Math.abs(d.box.min.x - c.x), Math.abs(d.box.max.x - c.x)) : Math.min(Math.abs(d.box.min.z - c.z), Math.abs(d.box.max.z - c.z))) < .6;
          const tall = d.size.y >= s.y * .6 && near && thinN < 4.5;
          /* 12-11 B（陳老闆：家庭館靠牆書櫃被切成一排倒著的書）：落地、有深度的家具（書櫃、櫃子、桌椅）不是牆上裝飾，牆降下時不跟著切 */ const floorFurn = d.box.min.y < (opt.floorY ?? 0) + .25 && thinN > .35;
          if ((deco || tall) && !floorFurn && !inFurn(d.o)) w.deco.push(d.o);
        }
      }
      walls.push(w);
    }
    // 12-10 醫療館：貼在圓弧牆上的書櫃、Logo 板等（彎過的），交給方向最接近的那一段牆，一起降
    const WS = new Set(walls.map(w => w.o)); for (const d of list) { const rr = Math.hypot(d.c.x - C.x, d.c.z - C.z); if (!d.o.userData.wyBrandDeco && !(opt.arcR && rr >= opt.arcR && d.box.max.y > .45 && !WS.has(d.o))) continue; if (d.box.min.y < (opt.floorY ?? 0) + .25 && Math.min(d.size.x, d.size.z) > .35) continue; /* 12-11 B：落地家具（醫療館弧牆前的書櫃等）不跟牆一起切 */ /* 12-10 醫療館：弧牆上緣金色圓弧、直立框條也跟那一段一起降 */ const dx = d.c.x - C.x, dz = d.c.z - C.z, r = Math.hypot(dx, dz) || 1; let best = null, bd = -2; for (const w of walls) { const k = (w.n.x * dx + w.n.y * dz) / r; if (k > bd) { bd = k; best = w } } if (best && !best.deco.includes(d.o)) best.deco.push(d.o) }
  };
  // 12-10 陳老闆 100 分：牆不再整面消失，改成 0.3 秒降到 30 公分、留牆腳＋金邊
  let WC = null; const wc = () => WC || (WC = wallCut(T, opt.renderer));
  const showWall = (w, on) => { if (!w.wc) { w.o.visible = true; const bb = new T.Box3().setFromObject(w.o); bb.min.y = opt.floorY ?? 0; /* 12-10：牆腳一律從地板算 30 公分，弧牆、直牆金邊同一高度 */ const s = bb.getSize(new T.Vector3()); const cc = bb.getCenter(new T.Vector3()); /* 15:40 第3線實測：醫療館圓弧牆裡面的直板（z≈-8.7）降下後留牆腳金邊，Overview看像橫跨地板的金色直條 → 圓弧內的直牆整面降到地面 */ const inner = !!(opt.arcR && !/^wyMed(Brand|Glass)$/.test(w.o.name || '')); /* 15:56：圓弧牆段都有名字（wyMedBrand／wyMedGlass），沒名字的直牆、小牆片一律整面降到地面、不留金邊 */ w.wc = wc().make([w.o, ...w.deco], bb, s.x < s.z ? 'x' : 'z', room.scene, inner, (opt.arcR && /^wyMed(Brand|Glass)$/.test(w.o.name || '')) ? { x: C.x, z: C.z } : null) /* 12-11 B：弧牆段傳圓心，金邊沿弧彎曲 */ } else wc().add(w.wc, [w.o, ...w.deco]); w.wc.want = on ? 0 : 1 };
  let wlt = performance.now();
  const tickWalls = () => { const now = performance.now(), dt = Math.min(.1, (now - wlt) / 1000); wlt = now; for (const w of walls) if (w.wc) wc().tick(w.wc, dt) };
  const v2 = new T.Vector2();
  /* 12-11 B（陳老闆：家庭館左牆在俯角被降、線上版這角度不降；比照城堡 2F 修法）：牆只有在「鏡頭到畫面中心（環繞中心）」或「鏡頭到人物胸口」的視線真的穿過它時才降。
     用牆自己的方向（形狀本地座標的外框＝斜放的弧牆段也準）判斷交點，交點要在鏡頭與目標之間、低於牆頂；已降下的牆要視線高過牆頂 0.8 米才升回，不會來回閃。
     同一片的牆（醫療館弧形品牌牆）任何一段被穿過就整片一起降。四館（訴訟、醫療、家事、企業）都用這一套 */
  const WR = new T.Ray(), WM = new T.Matrix4(), WP = new T.Vector3(), WT1 = new T.Vector3(), WT2 = new T.Vector3(), WB = new T.Box3();
  const blocksView = (w, targets, margin) => { const o = w.o, g = o.geometry; if (!g) return false; if (!g.boundingBox) g.computeBoundingBox(); o.updateMatrixWorld(); WM.copy(o.matrixWorld).invert(); const top = (w.top ?? (w.top = new T.Box3().setFromObject(o).max.y));
    for (const P of targets) { if (!P) continue; const dist = cam.position.distanceTo(P); if (dist < .1) continue; WR.origin.copy(cam.position).applyMatrix4(WM); WT1.copy(P).applyMatrix4(WM); WR.direction.copy(WT1).sub(WR.origin).normalize(); WB.copy(g.boundingBox); WB.max.y += margin / Math.max(1e-3, o.scale.y);
      const hit = WR.intersectBox(WB, WP); if (!hit) continue; WP.applyMatrix4(o.matrixWorld); if (cam.position.distanceTo(WP) < dist - .3 && WP.y < top + margin) return true }
    return false };
  /* 12-11 一線（v588，陳老闆：鏡頭壓低看到素色外牆）：鏡頭在牆外、又低於牆頂、在牆的長度範圍內 → 牆的外側素面正對鏡頭，一定要降；高角度（鏡頭高過牆頂）照 12-11 B 只看視線 */
  const lowOut = (w, margin) => { if (!w.bb) { w.bb = new T.Box3().setFromObject(w.o); w.bc = w.bb.getCenter(new T.Vector3()); const sz = w.bb.getSize(new T.Vector3()); w.half = Math.max(sz.x, sz.z) / 2 } const top = (w.top ?? (w.top = w.bb.max.y)); const p = cam.position; if (p.y >= top + margin) return false;
    const dx = p.x - w.bc.x, dz = p.z - w.bc.z; const out = dx * w.n.x + dz * w.n.y, along = Math.abs(-dx * w.n.y + dz * w.n.x); return out > .3 && along < w.half + .5 };
  const updWalls = () => {
    v2.set(Math.sin(curTheta), Math.cos(curTheta));
    let T1 = ctl && ctl.target ? WT2.copy(ctl.target) : null; /* 20:2x 一線（醫療館右轉露背景 7%）：館內轉頭時視線落地點可能在房外（圓牆外），原本「鏡頭→落地點」穿過遠側牆就把那段牆降下 → 露出館外。落地點在房外時只用人物判斷（擋住人物的牆才降） */ if (T1 && rig && rig.rot && opt.ac) { const bx = opt.ac.box, ci = opt.ac.circle; if ((bx && (T1.x < bx.x[0] || T1.x > bx.x[1] || T1.z < bx.z[0] || T1.z > bx.z[1])) || (ci && Math.hypot(T1.x - ci.cx, T1.z - ci.cz) > ci.R)) T1 = null } const ap = actorPos(); const T2 = ap ? new T.Vector3(ap.x, ap.y + 1, ap.z) : null; const tg = [T1, T2];
    const B = new Map(); for (const w of walls) { if (!w.o.parent) continue; const b = blocksView(w, tg, w.h ? .8 : .3) || lowOut(w, w.h ? .8 : .3); w.bv = b; if (w.g === undefined) w.g = opt.wallGroup ? (opt.wallGroup(w.o) || null) : null; if (w.g && b) B.set(w.g, true) }
    for (const w of walls) { if (!w.o.parent) continue; const hide = w.g ? !!B.get(w.g) : !!w.bv; if (hide !== !!w.h || !w.wc) { w.h = hide; showWall(w, !hide) } }
  };


  // ---------- 家具：擋到人物的那一圈局部透明 ----------
  const HOLE = { on: { value: 0 }, p: { value: new T.Vector2() }, r: { value: 90 }, z: { value: 1 } };
  const isActor = o => { const a = opt.actor && opt.actor(); for (let p = o; p; p = p.parent) if (p === a) return true; return false };
  const holeMat = m => {
    if (!m || m.userData.wyCamHole || !m.isMaterial || m.isSpriteMaterial || m.isShaderMaterial) return;
    m.userData.wyCamHole = 1; const ob = m.onBeforeCompile;
    m.onBeforeCompile = (sh, r) => {
      if (ob) ob.call(m, sh, r);
      Object.assign(sh.uniforms, { wyHOn: HOLE.on, wyHP: HOLE.p, wyHR: HOLE.r, wyHZ: HOLE.z });
      sh.vertexShader = 'varying vec3 vWyW;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvWyW=(modelMatrix*vec4(transformed,1.0)).xyz;');
      sh.fragmentShader = 'varying vec3 vWyW;uniform float wyHOn;uniform vec2 wyHP;uniform float wyHR;uniform float wyHZ;\n' + sh.fragmentShader.replace('void main() {', 'void main() {\nif(wyHOn>.5&&vWyW.y>.55&&gl_FragCoord.z<wyHZ){float wd=distance(gl_FragCoord.xy,wyHP);float we=smoothstep(wyHR*.55,wyHR,wd);float wn=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(we<wn)discard;}');
    };
    const ok = m.customProgramCacheKey; m.customProgramCacheKey = () => (ok ? ok.call(m) : '') + '|wyCamHole'; m.needsUpdate = true;
  };
  const collectHole = () => {
    // 牆和牆上的裝飾不挖洞（牆另外整面隱藏），玻璃也不挖
    const skip = new Set(); for (const w of walls) { skip.add(w.o.material); for (const d of w.deco) (Array.isArray(d.material) ? d.material : [d.material]).forEach(m => skip.add(m)) }
    room.scene.traverse(o => { if (o.isMesh && !isActor(o) && !o.userData.wyEntry) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m && !skip.has(m) && !m.transparent) holeMat(m) }) });
  };
  const pr = new T.Vector3();
  const updHole = () => {
    const a = actorPos(); if (!a || mode === 'pano' || intro) { HOLE.on.value = 0; return }
    const el = opt.renderer.domElement, dpr = opt.renderer.getPixelRatio();
    pr.set(a.x, a.y + 1.1, a.z).project(cam);
    HOLE.p.value.set((pr.x * .5 + .5) * el.clientWidth * dpr, (pr.y * .5 + .5) * el.clientHeight * dpr);
    HOLE.z.value = pr.z * .5 + .5 - .0004;
    const dist = cam.position.distanceTo(tmp.set(a.x, a.y + 1, a.z));
    HOLE.r.value = Math.max(50, 2.3 / (2 * dist * Math.tan(T.MathUtils.degToRad(cam.fov) / 2)) * el.clientHeight * dpr);
    HOLE.on.value = 1;
  };

  // ---------- 標示字放大：不管鏡頭遠近，標示在螢幕上至少有固定大小，一滑過去就看得清楚 ----------
  let labels = [];
  const collectLabels = () => {
    labels = [];
    room.scene.traverse(o => { if (!o.isSprite || !o.material || !o.material.map) return; const u = o.material.map.userData || {}; if (u.wyLabel !== 'action' && u.wyLabel !== 'person') return; /* v532：已是固定螢幕大小的標示（wy-labels 管）就不要再放大，否則兩邊打架，慢手機上會變成整面大布條擋住畫面 */ if (o.userData.wyFixedLabel || o.material.sizeAttenuation === false) return;
      if (!o.userData.wyCamBase) o.userData.wyCamBase = o.scale.clone(); labels.push({ o, px: u.wyLabel === 'person' ? (opt.personPx ?? 96) : (opt.labelPx ?? 104) }) });
  };
  const lp = new T.Vector3();
  const updLabels = () => {
    const h = opt.renderer.domElement.clientHeight || innerHeight, f = 2 * Math.tan(T.MathUtils.degToRad(cam.fov) / 2) / h;
    for (const L of labels) { const o = L.o, b = o.userData.wyCamBase; if (!o.parent || o.userData.wyFixedLabel || o.material.sizeAttenuation === false) continue; o.getWorldPosition(lp);
      const ws = o.parent.getWorldScale(tmp).x || 1; const want = L.px * f * cam.position.distanceTo(lp) / ws;
      const k = Math.max(1, want / b.x); o.scale.set(b.x * k, b.y * k, 1) }
  };
  const restoreLabels = () => { for (const L of labels) { const b = L.o.userData.wyCamBase; if (b && !L.o.userData.wyFixedLabel && L.o.material.sizeAttenuation !== false) L.o.scale.copy(b) } };

  // ---------- Overview按鈕 ----------
  const btn = document.createElement('button'); btn.type = 'button'; btn.id = 'wyRoomPano'; btn.textContent = 'Overview';
  btn.style.cssText = 'display:none;position:fixed;right:10px;top:calc(env(safe-area-inset-top,0px) + 148px);z-index:60;min-width:58px;padding:7px 12px;border-radius:999px;border:2px solid #E6C27A;background:' + (opt.color ?? '#2F8F6E') + ';color:#fff;font:700 14px/1.2 WYRound,system-ui,sans-serif;letter-spacing:.1em;box-shadow:0 3px 10px #0003';
  document.body.append(btn);
  btn.onclick = () => { if (mode === 'pano') { mode = 'follow'; btn.textContent = 'Overview' } else { mode = 'pano'; panoT0 = performance.now(); btn.textContent = 'Back to me' } };

  // ---------- 手動拖畫面 ----------
  let down = 0;
  const onDn = e => { if (!room.wyCamActive) return; if (e && e.isPrimary) down = 0; /* 12-11 三線：新手勢的第一根手指＝之前的都已放開；有放開事件被別的程式吃掉時不會一直卡在「按著」 */ down++; if (intro) intro = null; if (mode !== 'pano') mode = 'manual' };
  canvas.addEventListener('pointerdown', onDn, { passive: true });
  const onUp = () => { if (!room.wyCamActive) return; down = Math.max(0, down - 1); room._wyUpT = performance.now(); if (!down && mode === 'manual') manualT = performance.now(); if (!down && mode === 'pano') panoHold = performance.now() + 2000 };
  for (const ev of ['pointerup', 'pointercancel']) canvas.addEventListener(ev, onUp, { passive: true });
  const onWh = () => { if (!room.wyCamActive) return; room._wyPan = null; if (intro) intro = null; if (mode !== 'pano') mode = 'manual' };
  canvas.addEventListener('wheel', onWh, { passive: true });
  /* 12-10 100 分：拖曳 1:1 跟手、慣性、邊緣橡皮筋；放開不自動回，人物一走才回來跟人物 */
  const GP = grabPan(T, canvas), GX = { cam, ctl, b: box, on: () => !!room.wyCamActive && mode !== 'pano', clamp: v => rig && rig.clampW ? rig.clampW(v) : null /* 14:1x 一線：固定鏡頭拖曳硬邊界（背景 0%） */ }; GP.bind(GX);
  /* 12-11 三線：兩指縮放放開後再滑一點再柔和停（島上同一套，見 wy-grab.js pinchFling） */ const PZ = pinchFling(canvas); const YD = yawDrag(canvas, () => room.wyCamActive ? rig : null);   /* 16:3x 乙案轉向 */
  /* 12-11 一線：館重蓋（?rebuild=1）時拿掉這個館掛在畫布、視窗上的事件與Overview按鈕，舊館整組才放得掉 */
  room.wyCamDispose = () => { try { canvas.removeEventListener('pointerdown', onDn); for (const ev of ['pointerup', 'pointercancel']) canvas.removeEventListener(ev, onUp); canvas.removeEventListener('wheel', onWh); GP.dispose && GP.dispose(); PZ.dispose(); YD(); btn.remove() } catch (e) { } room.wyCamActive = false };

  // ---------- 進館導覽 ----------
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const place = (tgt, th, dist) => { ctl.target.copy(tgt); cam.position.copy(tgt).addScaledVector(dirAt(th), dist); cam.lookAt(tgt) };

  /* 12-10 二線：家具透明洞原本進館那一刻才套（材質要重編，進館第一格新編好幾個程式）→ 空檔先套好（效果預設關著，畫面不變）。
     重複呼叫安全：透明洞每個材質只包一次（userData.wyCamHole）、不複製材質；牆清單進館時照舊重算。牆還沒蓋好（找不到牆）就先不套，免得把牆也套上透明洞 */
  room.wyCamPrewarm = () => { if (room.wyCamActive) return false; collectWalls(); if (!walls.length) return false; collectHole(); return true };
  room.wyCamEnter = () => {
    conf(); collectWalls(); collectHole(); collectLabels(); room.wyCamActive = true; btn.style.display = rig ? 'none' : 'block'; btn.textContent = 'Overview';
    mode = 'follow'; down = 0; PZ.stop(); const goal = followGoal(new T.Vector3());
    intro = { t0: performance.now(), delay: opt.introDelay ?? .4, dur: opt.introSec ?? 1.8, goal };
    curTheta = theta + .7; place(pano.tgt, curTheta, pano.dist * 1.05);
    clearTimeout(room._wyCamT); room._wyCamT = setTimeout(() => { collectWalls(); collectHole(); collectLabels(); updWalls() }, 6500);
    const a = actorPos(); if (a) lastActor.copy(a);
    if (rig) { intro = null; cam.fov = rig.fov; cam.updateProjectionMatrix(); ctl.minDistance = 6; ctl.maxDistance = rig.cc(rig.pdMax).dmax * 1.02; GX.b = null; room.wyCamArrive() }
  };
  /* 12-12 根因：進館時 wyCamEnter 先跑、人物（wyRoomWalkEnter）後放進館 → 到達鏡頭找不到人物沒算。改成人物放好後由 wyRoomWalkEnter 再呼叫一次 wyCamArrive；
     opt.ac.at＝站位（面向家具與同仁）、opt.ac.fwd＝面向；鏡頭在人物正後上方 */
  room.wyCamArrive = () => {
    if (!rig || !room.wyCamActive) return null; const A = opt.actor && opt.actor(); if (!A || !A.parent) return null;
    if (opt.ac.at) { A.position.x = opt.ac.at[0]; A.position.z = opt.ac.at[1] } A.rotation.y = Math.atan2(opt.ac.fwd[0], opt.ac.fwd[1]); A.updateMatrixWorld(true);
    const a = A.getWorldPosition(new T.Vector3()); lastActor.copy(a); mode = 'follow'; GP.stop(); PZ.stop();
    const bb = new T.Box3().setFromObject(A), hc = Math.max(.5, bb.max.y - bb.min.y); const r = rig.arrive(a, hc, opt.renderer.domElement.clientHeight || innerHeight);
    if (r) { ctl.target.copy(r.look); cam.position.copy(r.eye); cam.lookAt(r.look); room.wyAcArr = { ndc: r.ndc, D: +r.D.toFixed(2), hc: +hc.toFixed(2) };
      /* 12-12 陳老闆核准（訴訟館）：到達先從 ac.pan.from（地板上的看點）緩緩橫移到到達畫面（緩入緩出，約 1.5 秒）；人物一動或手指一碰就中斷，回到正常跟隨 */
      /* 12-12 23:04 陳老闆定案（四館＋城堡同一套）：進館先「帶一圈」——俯角 45、距離＝到達距離（不拉遠），沿到達那一排從館左側緩緩平移到右側約 2 秒（緩入緩出），再 0.8 秒滑Back to me；
         整排每一點都先用 valid() 確認畫面邊框全打在房內（背景 0）；人物一動或手指一碰立刻中斷；手機設定減少動態效果就不帶 */
      if (room._wyYS) { updWalls(); return r } room._wyPan = null; const SWK = opt.ac.sweepKey, SWS = window.__wySwept || (window.__wySwept = new Set());
      /* 22:2x 主線（陳老闆 22:26 定案，四館）：第一次進館＝鏡頭在門口側、人物先隱藏，原地 0→左 90 度→右 90 度（共 180 度看完三面牆）→回正面，人物出現開始玩；
         用轉頭鏡頭同一套（每一度都檢查背景 0%，轉不到就停在能轉的極限）；共 5 秒、第一次一定播完（不讓手指打斷）、同一支手機每館只播一次（localStorage） */
      if (rig.rot && false/* 12-14 21:2x 陳老闆：進館左右轉場取消 */ && !RM && SWK && !SWS.has(SWK) && !(() => { try { return localStorage.getItem('wySw_' + SWK) } catch (e) { return 0 } })()) { room._wyYS = { t0: 0, wait: 400, A }; if (A) A.visible = false }   /* 05:58 陳老闆：同一次載入每館只帶第一次 */
      if (false/* 12-14 21:2x 陳老闆：進館左右轉場取消 */ && !rig.fixed && !RM && !(SWK && SWS.has(SWK))) { /* 12:3x 陳老闆核准：進場就在 45 度全貌高度，帶一圈在同一高度左右掃，掃完緩緩轉回 35 度到人物（acOv／acOvFrame） */ let sw = null; try { sw = acOv(T, pd => rig.cc(pd), rig.box, { look: r.look.clone(), D: r.D, pd: rig.pd0 }, { see: opt.ac.see, H: opt.renderer.domElement.clientHeight || innerHeight, W: opt.renderer.domElement.clientWidth || innerWidth }); if (sw) sw = acClear(T, sw, room.scene, rig.box, { circle: rig.circle, skip: [A] }) } catch (e) { sw = null } room.wyAcClr = sw && sw.clr; if (sw) { room._wyPan = Object.assign(sw, { swk: SWK, wait: (opt.ac.sweepDelay ?? .4) * 1000, t0: performance.now() + (opt.ac.sweepDelay ?? .4) * 1000, dur: (opt.ac.sweepSec ?? 2) * 1000, back: (opt.ac.backSec ?? 1.2) * 1000 }); ctl.maxDistance = Math.max(ctl.maxDistance, sw.D * 1.05); /* 全貌比跟隨最遠還遠，帶一圈期間放寬，結束還原 */ const f = sw.c.frame(sw.lo, sw.dep, sw.D); ctl.target.copy(f.look); cam.position.copy(f.eye); cam.lookAt(f.look) } } } updWalls(); return r };
  /* 12-11 二線 #11c：鏡頭方向還在動（進館導覽轉回、Overview結束轉回正面）且最後會停在固定角度時回 true：搖桿方向這段期間跟著鏡頭，停下那一刻才鎖；Overview自己繞圈不算（照 #11 鎖住） */
  room.wyCamSettling = () => !!room.wyCamActive && !rig && (!!intro || (mode !== 'pano' && Math.abs(curTheta - theta) > .003));
  room.wyCamDbg = () => ({ mode, th: +curTheta.toFixed(2), rel: GP.rel, grabbing: GP.grabbing, walls: walls.map(w => ({ h: !!w.h, p: w.wc ? +w.wc.p.toFixed(2) : -1, n: [+w.n.x.toFixed(2), +w.n.y.toFixed(2)] })) });
  room.wyCamLeave = () => { try { rig && rig.drop && rig.drop() } catch (e) { } try { if (room._wyAH) { const AA = opt.actor && opt.actor(); if (AA) AA.visible = true; room._wyAH = 0 } } catch (e) { } room._wyPan = null; restoreLabels(); room.wyCamActive = false; btn.style.display = 'none'; HOLE.on.value = 0; mode = 'follow'; intro = null };

  const goal = new T.Vector3(); const FYS = window.__wyFYS || -1;
  room.wyCamTick = dt => {
    if (!room.wyCamActive) return;
    if (room._wyGl) { const G = room._wyGl, x = Math.min(1, (performance.now() - G.t0) / 900), k = x * x * (3 - 2 * x); cam.position.lerpVectors(G.e0, G.e1, k); ctl.target.lerpVectors(G.l0, G.l1, k); cam.lookAt(ctl.target); try { updWalls() } catch (e) { } if (x >= 1) room._wyGl = null; return }
    const a = actorPos();
    // 12-10：人物「真的在走」才算（每 0.3 秒比一次、超過 8 公分）；手指按著或剛放開 0.5 秒內不算，避免貼地小抖動把拖曳中的畫面拉Back to me
    const nowA = performance.now(); let moved = false;
    if (a) { if (lastActor.x > 1e8) { lastActor.copy(a); room._wyMT = nowA } else if (nowA - (room._wyMT || 0) > 300) { moved = a.distanceToSquared(lastActor) > 0.0064; lastActor.copy(a); room._wyMT = nowA } }
    if (down || nowA - (room._wyUpT || 0) < 500) moved = false; if (room._wyYS && rig && rig.rot) { const Y = room._wyYS; if (!Y.t0) { if (!(opt.ac.cardOpen && opt.ac.cardOpen())) { Y.t0 = nowA + Y.wait; Y.rec = 1;
        /* 22:4x 陳老闆：掃描的位置要在前面（門口側），人物隱藏；把（隱藏的）人物暫時移到站位與門口的中間，鏡頭就落在門口附近掃；掃完人物回站位（館中間）出現 */
        try { const A2 = Y.A; if (A2 && A2.parent && rig.box) { Y.home = A2.position.clone(); const w = A2.getWorldPosition(new T.Vector3()); const zf = rig.box.z[1]; w.z = w.z + (zf - w.z) * .55; A2.parent.worldToLocal(w); A2.position.x = w.x; A2.position.z = w.z; A2.updateMatrixWorld(true); room.wyCamArrive() } } catch (e) { } const SWK = opt.ac.sweepKey; (window.__wySwept || (window.__wySwept = new Set())).add(SWK); try { localStorage.setItem('wySw_' + SWK, '1') } catch (e) { } } }
      else { const t = (nowA - Y.t0) / 1000, e = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); let want; const SD = opt.ac.sweepDeg || 100; rig.S.yMax = SD; /* 22:5x 實測：醫療館超過 100 度會從入口開口看到館外（105 度起 0.2%～7%），上限 100 */ /* 22:4x 陳老闆：要帶到門口兩側（例如醫療館趣味接待櫃檯）→ 進場掃描左右各最多 135 度（每度檢查背景，轉不到就停在極限），平常轉頭仍 90 度 */ if (t < 0) want = 0; else if (t < 1) want = -SD * e(t); else if (t < 4) want = -SD + 2 * SD * e((t - 1) / 3); else if (t < 5) want = SD * (1 - e(t - 4)); else { want = 0; Y.done = 1 } const d = want - (rig.S.yaw || 0); if (Math.abs(d) > .01) rig.yawBy(d); if (Y.done) { rig.S.yMax = 90; room._wyYS = null; try { if (Y.A && Y.home) { const e0 = cam.position.clone(), l0 = ctl.target.clone(); Y.A.position.copy(Y.home); Y.A.updateMatrixWorld(true); room.wyCamArrive(); room._wyGl = { t0: nowA, e0, l0, e1: cam.position.clone(), l1: ctl.target.clone() }; cam.position.copy(e0); ctl.target.copy(l0); cam.lookAt(l0) } } catch (e) { } /* 00:1x 陳老闆：掃完不跳，0.9 秒平順滑到人物後方 */ if (Y.A) Y.A.visible = true } } moved = false }
    /* 12-14 21:2x 陳老闆：鏡頭跟著人物左右轉——人物轉向左牆，鏡頭繞到人物後面，左牆在正前方；右邊同理。只轉左右，不轉背後（超過上限就停在側邊，背景 0） */
    if (rig && rig.rot && rig.yawBy && !room._wyYS && !room._wyPan && opt.actor) { try { const AA = opt.actor();  /* 12-14 21:5x 陳老闆：人物一停或被牆擋住，鏡頭不能停在半路 → 人物面向一變（或在走）就記下目標角度，之後一路轉到底；手指滑畫面轉頭時取消 */ if (AA) { const ry = AA.rotation.y; if (room._wyFYr === undefined) room._wyFYr = ry; if (Math.abs(ry - room._wyFYr) > .01 && window.__wyJoyActive && !window.__wyJoyActive()) room._wyFYr = ry;/* 點地板走路不跟轉 */ { const G = room._wyFYG || (room._wyFYG = { r: room._wyFYr }); G.r = room._wyFYr; if (window.__wyYawGate ? window.__wyYawGate(G, ry, nowA) : Math.abs(Math.atan2(Math.sin(ry - room._wyFYr), Math.cos(ry - room._wyFYr))) > .35) { room._wyFYr = ry; room._wyFYt = nowA } }/* 12-16 陳老闆：方向穩定 0.3 秒才跟（同城堡） */ }/* 貼牆小修正（20 度內）不跟 */ if (down) { room._wyFYw = null; if (room._wyFYV) room._wyFYV.v = 0 } else if (AA && nowA - (room._wyFYt || -1e9) < 450) { const f = opt.ac.fwd || [0, -1]; const b = Math.atan2(f[0], f[1]); let rel = (AA.rotation.y - b) * 180 / Math.PI; rel = ((rel % 360) + 540) % 360 - 180; const SD = opt.ac.full ? 1e9 : Math.min(opt.ac.sweepDeg || 90, 100); if (opt.ac.full) { const cur = rig.S.yaw || 0; room._wyFYw = cur + ((FYS * rel - cur) % 360 + 540) % 360 - 180 }/* 12-15 09:1x 陳老闆：人物轉幾度鏡頭就轉幾度，不設上限（含轉到背後、繞一圈都照轉，走最近的方向） */ else if (Math.abs(rel) <= 150) room._wyFYw = Math.max(-SD, Math.min(SD, FYS * rel)) } if (room._wyFYw != null && !down) { const cur = rig.S.yaw || 0; const dd = opt.ac.full ? ((room._wyFYw - cur) % 360 + 540) % 360 - 180 : room._wyFYw - cur; const VS = room._wyFYV || (room._wyFYV = {}); const st = window.__wyYawStep ? window.__wyYawStep(VS, dd, dt) : dd * Math.min(1, dt * 2.2); if (Math.abs(dd) < .3) { room._wyFYw = null; VS.v = 0 } else { rig.yawBy(Math.abs(st) > .05 ? st : Math.sign(st) * .05); if ((rig.S.yaw || 0) === cur) room._wyFYw = null } } } catch (e) { } }
    if (intro) {
      const x = Math.max(0, (performance.now() - intro.t0) / 1000 - intro.delay) / intro.dur, e = ease(Math.min(1, x));
      followGoal(intro.goal);
      curTheta = theta + .7 * (1 - e);
      goal.copy(pano.tgt).lerp(intro.goal, e);
      place(goal, curTheta, pano.dist * 1.05 + (D - pano.dist * 1.05) * e);
      if (x >= 1) intro = null;
      updWalls(); tickWalls(); updHole(); updLabels(); return;
    }
    if (moved && mode !== 'follow') { mode = 'follow'; btn.textContent = 'Overview' }
    if (rig && room._wyPan) { const P = room._wyPan; if ((down || moved) && P.ov) acOvInterrupt(P, cam, ctl.target, () => { const q = actorPos(); return q ? rig.follow(q) : null }, performance.now()); if ((down || moved) && !P.ov) { room._wyPan = null; ctl.maxDistance = rig.cc(rig.pdMax).dmax * 1.02 } else { const nw = performance.now();
      /* 08:1x 主線（同城堡 2F 已核准）：還沒開始帶時，指南卡開著就停在最左等，關卡 0.4 秒後才開始；真正開始那一刻才記 __wySwept（hallN） */
      if (!P.rec) { if (opt.ac.cardOpen && opt.ac.cardOpen()) P.t0 = nw + P.wait; else if (nw >= P.t0) { P.rec = nw; if (P.swk) (window.__wySwept || (window.__wySwept = new Set())).add(P.swk) } }
      if (P.ov) { const f = acOvFrame(T, P, nw, ease); ctl.target.copy(f.look); cam.position.copy(f.eye); cam.lookAt(f.look); if (P.done) { room._wyPan = null; rig.S.D = P.arr.D; rig.S.pd = rig.pd0; ctl.maxDistance = rig.cc(rig.pdMax).dmax * 1.02; rig.apply(cam, ctl, 6) } updWalls(); tickWalls(); updHole(); updLabels(); return } /* 12:3x 全貌帶一圈：途中不套跟隨的距離／俯角夾限（全貌比跟隨最遠還遠），由 acOvFrame 每格自己夾住不露背景 */
      const lat = acSweepLat(P, nw, ease); const f = P.c.frame(lat, P.dep, P.D); ctl.target.copy(f.look); cam.position.copy(f.eye); cam.lookAt(f.look); if (P.done) room._wyPan = null; rig.apply(cam, ctl, 6); updWalls(); tickWalls(); updHole(); updLabels(); return } }
    if (rig) { if (mode === 'pano') mode = 'follow'; const kf = 1 - Math.exp(-dt / .15);
      /* 12-13 停下降角：人物沒在走（0.3 秒取樣）累計 0.8 秒、跟隨模式、手指沒按、沒在帶一圈 → 降到 25 度拉近；一走動回 35 度 */ room._wyStill = moved || down || mode !== 'follow' || room._wyPan ? 0 : (room._wyStill || 0) + dt; rig.rest(room._wyStill > .8, dt);
      if (mode === 'follow') { GP.stop(); const g = a ? rig.follow(a) : null; if (g) { const dx = (g.x - ctl.target.x) * kf, dz = (g.z - ctl.target.z) * kf; ctl.target.x += dx; ctl.target.z += dz; cam.position.x += dx; cam.position.z += dz } }
      else GP.tick(GX, dt);
      { const d0 = cam.position.distanceTo(ctl.target); PZ.sample(d0); const zf = PZ.step(dt); if (zf !== 1) cam.position.copy(ctl.target).add(tmp.subVectors(cam.position, ctl.target).multiplyScalar(zf)) }
      rig.apply(cam, ctl, 6); updWalls(); tickWalls(); updHole(); updLabels(); return }
    const k = 1 - Math.exp(-dt / .15);
    let dist = cam.position.distanceTo(ctl.target);
    if (mode === 'pano') {
      GP.stop();
      const t = (performance.now() - panoT0) / 1000;
      /* 12-10 100 分：整圈自動繞，一圈 30 秒；手指一碰停，放開 2 秒繼續；手機設定減少動態效果就不繞 */ if (!down && performance.now() > panoHold && !RM) curTheta += dt * (2 * Math.PI / 30); void t;
      ctl.target.lerp(pano.tgt, 1 - Math.exp(-dt / .45)); dist += (pano.dist - dist) * (1 - Math.exp(-dt / .45));
    } else {
      curTheta += (theta - curTheta) * (1 - Math.exp(-dt / .35));
      if (mode === 'follow') { GP.stop(); followGoal(goal); ctl.target.lerp(goal, k) }
      else GP.tick(GX, dt);
      ctl.target.y = tgtY;
      if (mode === 'follow' && dist > pano.dist * .9) dist += (D - dist) * (1 - Math.exp(-dt / .45));
    }
    /* 12-11 三線：兩指縮放慣性（Overview時距離由Overview自己拉，不加慣性）；碰到最近／最遠就停 */
    if (mode === 'pano') PZ.stop(); else { PZ.sample(dist); const zf = PZ.step(dt); if (zf !== 1) { const nd = dist * zf; dist = T.MathUtils.clamp(nd, ctl.minDistance, ctl.maxDistance); if (dist !== nd) PZ.stop() } }
    dist = T.MathUtils.clamp(dist, ctl.minDistance, ctl.maxDistance);
    cam.position.copy(ctl.target).addScaledVector(dirAt(curTheta), dist); cam.lookAt(ctl.target);
    updWalls(); tickWalls(); updHole(); updLabels();
  };
}

/* 12-12 陳老闆核定：城堡各層／四廳的室內鏡頭一律「動森室內鏡頭」一種模式（先用在 2F）
   固定角度：俯角 AC_PITCH、垂直視角 AC_FOV（所有房間相同），鏡頭朝房間長軸（從入口往後牆）。
   「滿版」：畫面每一點都落在房間裡（地板、或有牆那側的牆面），永遠看不到房外灰底。
   距離：每間只算一個 dmax＝滿版前提下最遠的距離（剛好整間房寬塞滿畫面寬）；房間越大 dmax 越大。
   box：地板內緣 {x:[x0,x1],z:[z0,z1]}；fwd：入口→後牆的水平方向 [x,z]；walls：有牆的邊（'x0','x1','z0','z1'），牆面也算房內；wallH：牆高 */
export const AC_REST_DEG = 25, AC_REST_SCALE = 1 /* 12-13 陳老闆 04:52：人物停下約 0.8 秒，鏡頭降到 25 度、不拉近（距離維持）；25 度會露背景就停在不露背景的最低角度 */;
export const AC_DEG = 35 /* 12-13 改 35（原 45）； 12-13 陳老闆：室內鏡頭俯角集中在這一個常數（四館、城堡 1F／2F／3F、茶水間都用它；要改 40 度只改這裡） */, AC_PITCH = AC_DEG * Math.PI / 180, AC_FOV = 45;
export function coverCam(T, aspect, { box, fwd, walls = [], wallH = 7, eyeOk = null, pitch = AC_PITCH, fov = AC_FOV, lazy = false, circle = null, wallSpan = null, wallHf = null, ceil = null }) {
  const F = new T.Vector3(fwd[0], 0, fwd[1]).normalize(), U = new T.Vector3(0, 1, 0), R = new T.Vector3().crossVectors(F, U).normalize();
  const C = new T.Vector3((box.x[0] + box.x[1]) / 2, 0, (box.z[0] + box.z[1]) / 2);
  const D3 = new T.Vector3(F.x * Math.cos(pitch), -Math.sin(pitch), F.z * Math.cos(pitch));
  const vc = new T.PerspectiveCamera(fov, aspect, .1, 3000);
  const toW = (lat, dep) => C.clone().addScaledVector(R, lat).addScaledVector(F, dep);
  const place = (lat, dep, D) => { const L = toW(lat, dep); vc.position.copy(L).addScaledVector(D3, -D); vc.up.set(0, 1, 0); vc.lookAt(L); vc.updateMatrixWorld(); return L; };
  /* 畫面邊框取樣點（四邊各 9 點） */
  const S = []; for (let i = 0; i <= 8; i++) { const u = -1 + i / 4; S.push([u, -1], [u, 1], [-1, u], [1, u]); }
  const ray = new T.Ray(), v2 = new T.Vector3(), eps = .02;
  const inX = x => x >= box.x[0] - eps && x <= box.x[1] + eps, inZ = z => z >= box.z[0] - eps && z <= box.z[1] + eps;
  const okRay = (nx, ny) => {
    v2.set(nx, ny, .5).unproject(vc).sub(vc.position).normalize(); ray.set(vc.position, v2);
    let best = Infinity, good = false;
    const test = (t, ok) => { if (t > 0 && t < best) { best = t; good = ok } };
    if (ceil && v2.y > 0) { const t = (ceil - vc.position.y) / v2.y, x = vc.position.x + v2.x * t, z = vc.position.z + v2.z * t; test(t, inX(x) && inZ(z)) }/* 12-15 360 度：天花板也算房內 */
    if (v2.y < 0) { const t = -vc.position.y / v2.y, x = vc.position.x + v2.x * t, z = vc.position.z + v2.z * t; test(t, inX(x) && inZ(z) && (!circle || (x - circle.cx) ** 2 + (z - circle.cz) ** 2 <= (circle.R + eps) ** 2)); }
    /* 12-12 圓形房（醫療館）：地板要在圓內；牆＝圓柱內面（光線從房內往外穿出的那一點，高度 0～wallH） */
    if (circle) { const ox = vc.position.x - circle.cx, oz = vc.position.z - circle.cz, a = v2.x * v2.x + v2.z * v2.z, b = 2 * (ox * v2.x + oz * v2.z), c = ox * ox + oz * oz - circle.R * circle.R, d = b * b - 4 * a * c; if (a > 1e-9 && d >= 0) { const t2 = (-b + Math.sqrt(d)) / (2 * a); if (t2 > 0) { const y = vc.position.y + v2.y * t2; if (y >= 0 && y <= wallH) test(t2, true) } } }
    for (const w of walls) { const ax = w[0], k = w[1] === '0' ? 0 : 1, val = box[ax][k], dc = ax === 'x' ? v2.x : v2.z, pc = ax === 'x' ? vc.position.x : vc.position.z; if (Math.abs(dc) < 1e-9) continue; const t = (val - pc) / dc; if (t <= 0) continue; let WH = typeof wallH === 'object' ? (wallH[w] ?? 0) : wallH; /* 12-12 cam6：每面牆可各自高度（訴訟館後牆 17 米、側牆 9.5 米） */ const y = vc.position.y + v2.y * t, o = ax === 'x' ? vc.position.z + v2.z * t : vc.position.x + v2.x * t; if (wallHf && wallHf[w]) WH = wallHf[w](o); /* 12:5x：牆高隨位置變（訴訟館拱形後牆） */ if (y < 0 || y > WH) continue; if (!(ax === 'x' ? inZ(o) : inX(o))) continue; const sp = wallSpan && wallSpan[w]; /* 12-13 牆只蓋住一段（訴訟館側牆 z -14.5～14.5、3F 東牆北段缺口）：段外的光線不算打到牆 */ if (sp && (o < sp[0] - eps || o > sp[1] + eps)) continue; test(t, true); }
    return good;
  };
  const valid = (lat, dep, D) => { place(lat, dep, D); if (eyeOk && !eyeOk(vc.position)) return false; if (ceil && (vc.position.y > ceil - .4 || !inX(vc.position.x) || !inZ(vc.position.z))) return false; for (const [a, b] of S) if (!okRay(a, b)) return false; return true; };
  const hx = (box.x[1] - box.x[0]) / 2, hz = (box.z[1] - box.z[0]) / 2, latH = Math.abs(R.x) * hx + Math.abs(R.z) * hz, depH = Math.abs(F.x) * hx + Math.abs(F.z) * hz;
  /* 距離 D 時可以放鏡頭焦點的範圍（矩形，取保守的交集） */
  const cache = new Map();
  const region = D => { const key = Math.round(D * 4); if (cache.has(key)) return cache.get(key);
    const N = 48, deps = [], rows = [];
    for (let j = 0; j <= N; j++) { const dep = -depH - 20 + (2 * depH + 40) * j / N; let lo = null, hi = null; for (let i = 0; i <= N; i++) { const lat = -latH + 2 * latH * i / N; if (valid(lat, dep, D)) { if (lo === null) lo = lat; hi = lat } } if (lo !== null) rows.push([dep, lo, hi]); }
    let r = null; if (rows.length) { const lo = Math.max(...rows.map(q => q[1])), hi = Math.min(...rows.map(q => q[2])); if (lo <= hi) r = { latMin: lo, latMax: hi, depMin: rows[0][0], depMax: rows[rows.length - 1][0] }; else { const m = rows[Math.floor(rows.length / 2)]; r = { latMin: m[1], latMax: m[2], depMin: m[0], depMax: m[0] } } }
    cache.set(key, r); return r; };
  /* 12-12 lazy：兩指縮放時每個俯角各建一個模型，只用 region()，dmax 用到才算（省下二分搜尋） */
  let dm = null; const calcD = () => { if (dm === null) { let a = 2, b = 600; for (let i = 0; i < 26; i++) { const m = (a + b) / 2; if (region(m)) a = m; else b = m; } dm = a } return dm };
  if (!lazy) calcD();
  const frame = (lat, dep, D) => { const look = place(lat, dep, D); return { look, eye: vc.position.clone() }; };
  const latDep = v => { const d = v.clone().sub(C); return [d.dot(R), d.dot(F)]; };
  const ndcOf = (p, lat, dep, D) => { place(lat, dep, D); vc.updateProjectionMatrix(); return p.clone().project(vc); };
  /* 到達：用 dmax（整間房寬塞滿），焦點夾在滿版範圍內，讓人物盡量落在 (0,-0.5)＝下方三分之一正中 */
  const arrival = (entry, want = [0, -.5]) => { const D = calcD(), rg = region(D); const E = new T.Vector3(entry.x, 0, entry.z); const [el, ed] = latDep(E);
    let bl = 0, bd = 0, best = Infinity; for (let i = 0; i <= 40; i++) for (let j = 0; j <= 40; j++) { const lat = rg.latMin + (rg.latMax - rg.latMin) * i / 40, dep = rg.depMin + (rg.depMax - rg.depMin) * j / 40; const q = ndcOf(E, lat, dep, D); const e = (q.x - want[0]) ** 2 + (q.y - want[1]) ** 2; if (e < best) { best = e; bl = lat; bd = dep } }
    const f = frame(bl, bd, D); return { ...f, D, lat: bl, dep: bd, ndc: ndcOf(E, bl, bd, D) }; };
  vc.updateProjectionMatrix();
  return { F, R, C, D3, get dmax() { return calcD() }, region, valid, frame, latDep, toW, arrival, fov, pitch, aspect };
}
/* 走路時：角度、距離不變，只平移，焦點夾在滿版範圍內（永遠看不到房外） */
export function coverFollow(T, cc, D, actorPos, ref, out) {
  const rg = cc.region(D); if (!rg) return null; const [al, ad] = cc.latDep(actorPos); const lat = Math.min(rg.latMax, Math.max(rg.latMin, al - ref[0])), dep = Math.min(rg.depMax, Math.max(rg.depMin, ad - ref[1]));
  return (out || new T.Vector3()).copy(cc.toW(lat, dep));
}
/* 到達距離（每間房同一規則）：滿版前提下，人物能放在「下方三分之一正中」(0,-2/3) 的最遠距離 */
export function coverArrival(T, cc, entry, want = [0, -2 / 3], tol = [.12, .1]) {
  const E = new T.Vector3(entry.x, 0, entry.z), vc = new T.PerspectiveCamera(cc.fov, cc.aspect, .1, 3000);
  const bestAt = D => { const rg = cc.region(D); if (!rg) return null; let b = null; for (let i = 0; i <= 30; i++) for (let j = 0; j <= 30; j++) { const lat = rg.latMin + (rg.latMax - rg.latMin) * i / 30, dep = rg.depMin + (rg.depMax - rg.depMin) * j / 30; const f = cc.frame(lat, dep, D); vc.position.copy(f.eye); vc.lookAt(f.look); vc.updateMatrixWorld(); const q = E.clone().project(vc); const e = (q.x - want[0]) ** 2 + (q.y - want[1]) ** 2; if (!b || e < b.e) b = { e, lat, dep, D, q: [q.x, q.y], ...f } } return b; };
  let pick = null; for (let D = cc.dmax; D >= 6; D -= .5) { const b = bestAt(D); if (b && Math.abs(b.q[0] - want[0]) <= tol[0] && Math.abs(b.q[1] - want[1]) <= tol[1]) { pick = b; pick.ok = 1; break } if (b && (!pick || b.e < pick.e)) pick = pick && pick.ok ? pick : b; }
  const [al, ad] = cc.latDep(E); pick.ref = [al - pick.lat, ad - pick.dep]; return pick;
}

/* 12-12 陳老闆核定（2F 合格後推到全部室內）：動森室內鏡頭通用版——到達俯角 pd0（28 度，看人物頭部約 33–35 度）、兩指拉遠時俯角漸增到 pdMax（45 度）、
   任何縮放與拖曳畫面邊框都打在房內（背景 0%）。只算數字，不建貼圖、形狀。
   o: { aspect:()=>寬高比, box:{x:[..],z:[..]}, fwd:[x,z]（入口→後牆）, walls:['x0','z0',...]（遠側牆）, wallH, pd0, pdMax, fov, ny（人物在畫面 ndc y）, px（人物高度像素） } */
export function acRig(T, o) {
  const FIX = o.fixedOv !== false, OVD = o.full ? 40 : (o.ovDeg ?? AC_OV_DEG);   /* 12-15 03:4x 360 度：鏡頭在館內、後退空間有限 → 俯角加大到 52 度，鏡頭才能抬高、不貼人物 */   /* 16:1x 一線（陳老闆 16:01 定案「乙：動物森友會式」）：固定俯角可由房間設定 ovDeg（38 度），視角 o.fov（58 度） */   /* 13:2x 陳老闆 13:18～13:20 定案：室內一律固定俯角 45 度、固定全貌距離（進場即全貌，跟隨也同高同距離，只平移焦點、夾在邊界內；取消帶一圈、停下降角、拉近避背景） */
  const pd0 = FIX ? OVD : (o.pd0 ?? AC_DEG), pdMax = FIX ? OVD : (o.pdMax ?? AC_DEG) /* 12-12 23:04 陳老闆定案：到達也是 45 度（原 28） */, fov = o.fov ?? 45; const cache = new Map(); let asp = 0;
  const cc = pd => { const a = o.aspect(); if (a !== asp) { cache.clear(); asp = a } const k = Math.round(pd * 2) / 2; let m = cache.get(k); if (!m) { m = coverCam(T, a, { box: o.box, fwd: o.fwd, walls: o.walls, wallH: o.wallH, pitch: k * Math.PI / 180, fov, lazy: k !== pdMax, circle: o.circle, wallSpan: o.wallSpan, wallHf: o.wallHf, ceil: o.ceil }); cache.set(k, m) } return m };
  const fit = (c, lat, dep, D) => { if (c.valid(lat, dep, D)) return [lat, dep]; const rg = c.region(D); if (!rg) return null; const q = [T.MathUtils.clamp(lat, rg.latMin, rg.latMax), T.MathUtils.clamp(dep, rg.depMin, rg.depMax)]; let a = 0, b = 1; for (let i = 0; i < 12; i++) { const m = (a + b) / 2; if (c.valid(q[0] + (lat - q[0]) * m, q[1] + (dep - q[1]) * m, D)) a = m; else b = m } return [q[0] + (lat - q[0]) * a, q[1] + (dep - q[1]) * a] };
  const S = { D: 0, pd: pd0, arr: null };
  /* 到達：人物站 entry，鏡頭在人物正後方；人物在畫面下方 ndc y≈ny、左右置中，高度約 px 像素；站位附近逐格找滿版位置，找不到就每次拉近 0.25 米 */
  const arrive = (entry, hc, Hpx) => {
    const c = cc(pd0), ny = o.ny ?? -.35, D1 = hc * Hpx / (2 * (o.px ?? 115) * Math.tan(fov * Math.PI / 360)); const E = new T.Vector3(entry.x, 0, entry.z); const [el, ed] = c.latDep(E);
    const vc = new T.PerspectiveCamera(fov, o.aspect(), .1, 3000), Ec = new T.Vector3(E.x, hc / 2, E.z); let best = null, done = false;
    /* 12-12 23:04 陳老闆定案：到達距離 o.D、到達那一排 o.dep 由模擬選定（45 度、背景 0、帶一圈看到最多小太陽、人物在畫面內）；左右取人物那一列、夾在這一排仍滿版的範圍內 */
    if (o.D != null && o.dep != null) { const D = o.D, dep = o.dep; let lo = null, hi = null; for (let l = -40; l <= 40; l += .1) { if (!c.valid(l, dep, D)) continue; if (lo === null) lo = l; hi = l }
      if (lo !== null) { const lat = T.MathUtils.clamp(el, lo, hi), f = c.frame(lat, dep, D); vc.position.copy(f.eye); vc.lookAt(f.look); vc.updateMatrixWorld(); const q = Ec.clone().project(vc);
        S.arr = { eye: f.eye, look: f.look, D, ref: [el - lat, ed - dep], ndc: [+q.x.toFixed(2), +q.y.toFixed(2)] }; S.D = D; S.pd = pd0; return S.arr } }
    for (let n = 0; n < 60 && !done; n++) { const D = D1 - .25 * n; if (D < 5) break; let b = null;
      for (let i = -16; i <= 16; i++) for (let j = -4; j <= 40; j++) { const lat = el + i * .25, dep = ed + j * .25; if (!c.valid(lat, dep, D)) continue; const f = c.frame(lat, dep, D); vc.position.copy(f.eye); vc.lookAt(f.look); vc.updateMatrixWorld(); const q = Ec.clone().project(vc); if (q.z > 1 || Math.abs(q.x) > .8 || q.y < -.85 || q.y > .6) continue; const sc = Math.abs(q.y - ny) + Math.abs(q.x) * .7; if (!b || sc < b.sc) b = { sc, lat, dep, D, f, q } }
      if (b && (!best || b.sc < best.sc - .02)) best = b; if (b && Math.abs(b.q.y - ny) < .12 && Math.abs(b.q.x) < .3) done = true }
    if (!best) return null;
    S.arr = { eye: best.f.eye, look: best.f.look, D: best.D, ref: [el - best.lat, ed - best.dep], ndc: [+best.q.x.toFixed(2), +best.q.y.toFixed(2)] }; S.D = best.D; S.pd = pd0; return S.arr };
  const zk = () => { const D45 = cc(pdMax).dmax, d0 = S.arr ? S.arr.D : D45 * .4; return D45 > d0 ? T.MathUtils.clamp((S.D - d0) / (D45 - d0), 0, 1) : 0 };
  /* 跟人物：焦點＝人物位置扣掉到達時的偏移（拉遠時偏移漸減），再夾到滿版位置 */
  const follow = v => { const c = cc(S.pd), z = zk(), rk = S.rk || 0, [al, ad] = c.latDep(v), ref = S.arr ? S.arr.ref : [0, 0], m = (1 - z) * (1 - rk); const q = fit(c, al - ref[0] * m, ad - ref[1] * m, S.De || S.D); return q ? c.toW(q[0], q[1]) : null };
  /* 12-13 停下降角：want＝人物停下滿 0.8 秒、沒在拖曳／帶一圈；降下 0.45 秒、回升 0.25 秒（指數緩和） */
  const rest = (want, dt) => { const k = S.rk || 0, tgt = want ? 1 : 0; let n = k + (tgt - k) * (1 - Math.exp(-dt / (want ? .45 : .25))); if (Math.abs(n - tgt) < .002) n = tgt; S.rk = n; return n };
  /* 每格：依目前距離決定俯角（到達距離＝pd0、45 度滿版距離＝pdMax），焦點夾到滿版位置，鏡頭方向固定 */
  const apply = (cam, ctl, minD = 6) => {
    const D45 = cc(pdMax).dmax, d0 = S.arr ? S.arr.D : D45 * .4; let D = T.MathUtils.clamp(cam.position.distanceTo(ctl.target) / (S.fac || 1), Math.min(minD, d0), D45);
    /* 12-13 停下降角：俯角 → AC_REST_DEG、距離 ×AC_REST_SCALE；只用 valid()（每次 36 條光線）逐步拉近到不露背景，不建整張範圍表（降角過程每格角度不同，避免卡頓） */
    const rk = S.rk || 0; if (rk > .002) { const zB = D45 > d0 ? T.MathUtils.clamp((D - d0) / (D45 - d0), 0, 1) : 0, pB = pd0 + (pdMax - pd0) * zB, pW = pB + (AC_REST_DEG - pB) * rk, De = D * (1 - rk * (1 - AC_REST_SCALE)); let pd = pW, c = cc(pd), [la, de] = c.latDep(ctl.target), ok = c.valid(la, de, De); /* 距離不動；露背景就把俯角往上加（每 0.5 度），停在不露背景的最低角度 */ while (!ok && pd < pB - .25) { pd = Math.min(pB, pd + .5); c = cc(pd); [la, de] = c.latDep(ctl.target); ok = c.valid(la, de, De) }
      if (ok) { ctl.target.y = 0; cam.position.copy(ctl.target).addScaledVector(c.D3, -De); cam.lookAt(ctl.target); S.D = D; S.De = De; S.fac = De / D; S.pd = Math.round(pd * 2) / 2; return true } }
    S.fac = 1; S.De = 0;
    const z = D45 > d0 ? T.MathUtils.clamp((D - d0) / (D45 - d0), 0, 1) : 0, pd = pd0 + (pdMax - pd0) * z, c = cc(pd); let rg = c.region(D), n = 0; while (!rg && n < 120) { D -= .25; rg = c.region(D); n++ } if (!rg) return false;
    const [la, de] = c.latDep(ctl.target), q = fit(c, la, de, D) || [T.MathUtils.clamp(la, rg.latMin, rg.latMax), T.MathUtils.clamp(de, rg.depMin, rg.depMax)], t = c.toW(q[0], q[1]);
    ctl.target.set(t.x, 0, t.z); cam.position.copy(ctl.target).addScaledVector(c.D3, -D); cam.lookAt(ctl.target); S.D = D; S.pd = Math.round(pd * 2) / 2; return true };
  if (FIX) {
    /* 進場：全貌位置（acOv：45 度、能左右移動的最遠距離；Logo 牆與小太陽要入鏡時選看得到的那一排與左右位置），焦點停在全貌；人物走動（離進場站位 0.3 米）才開始跟隨 */
    const arriveF = (entry, hc, Hpx) => { if (o.ovDeg) { const r = arriveEye(entry, hc, Hpx); if (r) return r } let ov = null; try { ov = acOv(T, cc, o.box, null, { see: o.see, H: Hpx || innerHeight, W: innerWidth, deg: OVD }) } catch (e) { ov = null } if (!ov) return null;
      /* 14:1x 一線（陳老闆 13:51 B 方案）：Overview距離 ov.D 不變（不拉近、不降角、不旋轉），焦點改對準 Logo 牆：背景 0% 的位置裡，Logo 完整入鏡（在館名牌下方、不碰右欄按鈕）且最靠前的那一點；做不到完整就取 Logo 入鏡最多的一點。沒有 Logo 的空間照原本（Overview那一排正中） */
      let lat = (ov.lo + ov.hi) / 2, dep = ov.dep, aim = null, Dset = ov.D; try { const P = o.see ? o.see() : null; if (P && P.length) { const ao = { W: innerWidth, H: Hpx || innerHeight, act: o.ovDeg ? new T.Vector3(entry.x, 0, entry.z) : null, actH: hc, topPx: o.ovDeg ? 96 : 130, botPx: o.ovDeg ? 150 : 160 };
        /* 16:4x 一線（陳老闆 16:3x）：Logo 完整露在館名牌（上方約 12～86px）正下方、畫面上緣停在 Logo 上方牆板（valid＝不超過牆頂）；人物在搖桿（左下 112px）上方入鏡。進場距離做不到就每次拉近 0.5 米（只會比原本近），找到 Logo 完整＋人物入鏡為止 */
        aim = acAim(T, ov.c, ov.D, P, o.box, ao); if (o.ovDeg && !(aim && aim.tier === 2 && (aim.act || !ao.act))) { let fb = aim && aim.tier === 2 ? { aim, D: ov.D } : null; for (let D2 = ov.D - .5; D2 >= ov.D * .55; D2 -= .5) { const a2 = acAim(T, ov.c, D2, P, o.box, ao); if (a2 && a2.tier === 2) { if (a2.act || !ao.act) { aim = a2; Dset = D2; fb = null; break } if (!fb) fb = { aim: a2, D: D2 } } } if (fb) { aim = fb.aim; Dset = fb.D } } } } catch (e) { aim = null } if (aim) { lat = aim.lat; dep = aim.dep }
      const f = ov.c.frame(lat, dep, Dset); S.arr = { eye: f.eye, look: f.look, D: Dset, ref: [0, 0], ndc: [0, 0], ov: [+ov.lo.toFixed(1), +ov.hi.toFixed(1), +ov.dep.toFixed(1)], aim: aim && { lat: +lat.toFixed(2), dep: +dep.toFixed(2), tier: aim.tier, frac: aim.frac, act: aim.act, D: +Dset.toFixed(1) } }; S.lv = [lat, dep]; S.dep0 = o.ovDeg ? dep : null; S.yaw = 0; S.yr = null; S.yf = null; S.D = S.Dfix = Dset; S.pd = OVD; S.hold = 1; S.ap0 = new T.Vector3(entry.x, 0, entry.z); S.rk = 0; return S.arr };
    /* 14:1x 一線：焦點夾邊（拖曳、跟隨、縮放共用）——從上一個合格焦點沿前後、左右各自逼近想去的點（貼著邊滑，不會卡角）；上一點在目前距離已不合格（剛縮放）才改用 fit */
    /* 16:3x 一線（陳老闆 16:27～16:28 定案）：乙案單指左右滑＝鏡頭繞焦點轉向（yaw），俯角、距離不變；每個角度各建一個滿版模型（同房間、同牆，只把朝向轉 yaw 度），
       轉的範圍＝焦點在該角度仍背景 0% 的最大角度（每 1 度量，最多 ±80 度），到極限停住、放手停在原角度 */
    const ycache = new Map(); let yasp = 0; const ccY = deg => { const a = o.aspect(); if (a !== yasp) { ycache.clear(); yasp = a } const k = Math.round(deg); if (!k) return cc(OVD); let m = ycache.get(k); if (!m) { const r = k * Math.PI / 180, fx = o.fwd[0] * Math.cos(r) - o.fwd[1] * Math.sin(r), fz = o.fwd[0] * Math.sin(r) + o.fwd[1] * Math.cos(r); m = coverCam(T, a, { box: o.box, fwd: [fx, fz], walls: o.walls, wallH: o.wallH, pitch: OVD * Math.PI / 180, fov, lazy: true, circle: o.circle, wallSpan: o.wallSpan, wallHf: o.wallHf, ceil: o.ceil }); ycache.set(k, m); if (ycache.size > 4) ycache.delete(ycache.keys().next().value)/* 12-15 09:0x 記憶體：鏡頭跟著轉後每 1 度一份會累積上百份 → 只留最近 24 份 */ } return m };
    const yawOk = (deg, look, D) => { const c = ccY(deg), [la, de] = c.latDep(look); return c.valid(la, de, D) };
    /* 16:4x 一線（陳老闆 16:37～16:38 定案，取代繞焦點轉向）：像站在館內轉頭——鏡頭擺在館內、靠正門的中線（在房內、不在牆外），俯角 OVD、視角 fov 不變；左右滑＝以鏡頭自己為軸轉頭（yaw），左右各最多 90 度。
       每一度：焦點＝鏡頭視線落地點，整個畫面邊框（四邊 36 點）都要打在地板或牆（牆頂以下）＝背景 0%；轉到哪一度開始露背景（正門開放側、房外）就是極限，停住。
       鏡頭位置：沿中線從正門往內、高度 2～20 米逐一試，正面要 Logo 完整在館名牌（約 86px）下方（topPx 96），先取左右都轉得到 90 度（不行取最大）、再取人物在搖桿（左下）上方入鏡、再取最靠正門 */
    /* 16:5x 主線（陳老闆）：高度隨轉角平滑變——正對 Logo 牆（0 度）用 Logo 完整入鏡、背景 0% 的高度 h0；轉到側面（±90）用側牆前背景 0% 的最高高度 hs；中間 h＝hs＋(h0−hs)·cos(角度)，該度仍露背景就再往下找到背景 0%（每 0.1 米）。俯角 OVD 固定 */
    const eyeAt = (deg, E, h) => { const c = ccY(deg), H0 = h ?? E.y, Dk = H0 / Math.sin(OVD * Math.PI / 180), Ee = E.clone(); Ee.y = H0; const look = Ee.clone().addScaledVector(c.D3, Dk); look.y = 0; return { c, look, Dk, h: H0 } };
    const eyeOk = (deg, E, h) => { const { c, look, Dk } = eyeAt(deg, E, h), [la, de] = c.latDep(look); return c.valid(la, de, Dk) };
    const hiOk = (deg, E, hMax, st = .1) => { for (let h = hMax; h >= 1.6 - 1e-6; h -= st) if (eyeOk(deg, E, h)) return h; return null };
    const eyeRange = (E, h0, hs, st = 1) => { const hAt = d => hs + (h0 - hs) * Math.cos(d * Math.PI / 180); let lo = 0, hi = 0; while (hi < 90 && hiOk(Math.min(90, hi + st), E, hAt(Math.min(90, hi + st)), st > 1 ? .5 : .1) !== null) hi = Math.min(90, hi + st); while (lo > -90 && hiOk(Math.max(-90, lo - st), E, hAt(Math.max(-90, lo - st)), st > 1 ? .5 : .1) !== null) lo = Math.max(-90, lo - st); return [lo, hi] };
    /* 17:2x 主線（陳老闆 17:12）：鏡頭在人物「後方上方」——人物落在畫面下方 ndc y≈−0.5（搖桿上方）；人物走動鏡頭跟著（眼睛 xz 夾在館內）；轉頭以鏡頭為軸、人物保持在畫面內。
       每一格：高度 hAt(轉角)（正面高、側面低、cos 平滑），眼睛＝人物 − 視線水平方向 × h·K（K 由俯角、視角換算，側面再退後 15%）；該位置露背景就每次降 0.5 米、再不行沿上一個合格眼睛位置二分逼近，背景永遠 0% */
    const KY = -.6, Kf = 1 / Math.tan((OVD + Math.atan(-KY * Math.tan(fov * Math.PI / 360)) * 180 / Math.PI) * Math.PI / 180);
    const hAtS = d => S.hs + (S.h0 - S.hs) * Math.cos(d * Math.PI / 180);
    const eyeFor = (d, v, h) => { const c = ccY(d), back = h * Kf * (o.yawAll ? 1 : 1 + .15 * Math.abs(Math.sin(d * Math.PI / 180))) * (o.kb || 1) /* 19:5x 三線：o.kb＝鏡頭在人物後方的距離倍率（茶水間牆矮、人物太大時用；預設 1＝訴訟館不變） */, E = new T.Vector3(v.x - c.F.x * back, 0, v.z - c.F.z * back); if (o.inPlace && S.arr && S.ap0 && d) { E.x = v.x + (S.arr.eye.x - S.ap0.x); E.z = v.z + (S.arr.eye.z - S.ap0.z) } /* 00:2x 家庭館：轉頭以鏡頭為軸（鏡頭不繞到人物旁邊貼近），只轉視線 */ E.x = T.MathUtils.clamp(E.x, o.box.x[0] + .3, o.box.x[1] - .3); E.z = T.MathUtils.clamp(E.z, o.box.z[0] + .3, o.box.z[1] - .3 + (o.frontOut || 0) /* 20:3x 一線：正門開放側（+z，前方沒有牆）可讓鏡頭退到館外 frontOut 米，人物不必站在門口也能有足夠後退距離；背景仍由 eyeOk（畫面邊框全打在地板／牆）把關 */); return E };
    const solve = (d, v) => { const h1 = hAtS(d); for (let h = h1; h >= (o.yawAll ? h1 : 3) - 1e-6; h -= .5) { const E = eyeFor(d, v, h); if (eyeOk(d, E, h)) return eyeAt(d, E, h) } /* 12-15 15:0x 陳老闆（頭一下大一下小）：城堡各層鏡頭高度、距離固定，不往下找、不往人物靠 */ if (o.yawAll) return null; const P0 = S.lastE; if (P0) { const h = P0.y, E1 = eyeFor(d, v, h); let a = 0, b = 1; const E = P0.clone(); E.y = 0; if (!eyeOk(d, E, h)) return null; for (let i = 0; i < 10; i++) { const m = (a + b) / 2, Q = E.clone().lerp(E1, m); if (eyeOk(d, Q, h)) a = m; else b = m } return eyeAt(d, E.clone().lerp(E1, a), h) } return null };
    const setCur = q => { S.cur = q; const E = q.look.clone().addScaledVector(q.c.D3, -q.Dk); S.lastE = E; return q };
    const arriveEye = (entry, hc, Hpx) => { const W = innerWidth, H = Hpx || innerHeight, P = (() => { try { return o.see ? o.see() : null } catch (e) { return null } })(), A = new T.Vector3(entry.x, 0, entry.z), vc = new T.PerspectiveCamera(fov, o.aspect(), .1, 3000), v = new T.Vector3();
      const scr = (E, h) => { const { look } = eyeAt(0, E, h); vc.position.copy(E); vc.position.y = h; vc.up.set(0, 1, 0); vc.lookAt(look); vc.updateMatrixWorld(); vc.updateProjectionMatrix(); let logo = P && P.length ? 1 : 0; if (logo) for (const q of P) { v.copy(q).project(vc); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H; if (v.z > 1 || x < 6 || x > W - 6 || y < 96 || y > H - 150 || (x > W - 84 && y < 270)) { logo = 0; break } } let act = 1; for (const hh of [0, hc || 2]) { v.set(A.x, hh, A.z).project(vc); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H; if (v.z > 1 || x < 30 || x > W - 30 || y < 96 || y > H - 150) act = 0 } return { logo, act } };
      const W2 = W, H2 = H; const scr2 = q => { vc.position.copy(q.look).addScaledVector(q.c.D3, -q.Dk); vc.up.set(0, 1, 0); vc.lookAt(q.look); vc.updateMatrixWorld(); vc.updateProjectionMatrix(); let logo = P && P.length ? 1 : 0; if (logo) for (const p of P) { v.copy(p).project(vc); const x = (v.x + 1) / 2 * W2, y = (1 - v.y) / 2 * H2; if (v.z > 1 || x < 6 || x > W2 - 6 || y < 96 || y > H2 - 150 || (x > W2 - 84 && y < 270)) { logo = 0; break } } let act = 1; for (const hh of [0, hc || 2]) { v.set(A.x, hh, A.z).project(vc); const x = (v.x + 1) / 2 * W2, y = (1 - v.y) / 2 * H2; if (v.z > 1 || x < 30 || x > W2 - 30 || y < 96 || y > H2 - 150) act = 0 } return { logo, act } };
      let h0 = null, hb = null, ha = null, sc0 = null; for (let h = o.hTop || 26; h >= 3; h -= .5) { const E = eyeFor(0, A, h); /* 12-15 o.hTop：2F 出電梯鏡頭不要拉太高（看得到樓層外） */ if (!eyeOk(0, E, h)) continue; const q = eyeAt(0, E, h), sc = scr2(q); if (!hb) hb = { h, sc }; if (sc.act && !ha) ha = { h, sc }; if (sc.logo && sc.act) { h0 = h; sc0 = sc; break } } if (h0 === null) { const f = ha || hb; if (!f) return null; h0 = f.h; sc0 = f.sc } /* 人物入鏡優先於 Logo 完整（陳老闆 17:12） */
      const hsOf = d => { for (let h = h0; h >= 3; h -= .5) if (eyeOk(d, eyeFor(d, A, h), h)) return h; return null }; if (o.full) { h0 = Math.min(o.h360 || 12, (o.ceil || 99) - .6) } /* 12-15 03:4x 陳老闆：四館畫面要一樣（人物大小一致）→ 360 度模式鏡頭高度固定同一值 */ if (o.hFix) h0 = o.hFix;/* 12-15 2F 出電梯鏡頭高度固定（各手機畫面比例不同不再算低） */ S.h0 = h0; S.hs = (o.full || o.yawAll) ? h0 : Math.min(hsOf(90) ?? 6, hsOf(-90) ?? 6, h0);
      S.lastE = null; const q0 = solve(0, A); try { window.__wyCamDbg = { A: [A.x, A.z], h0, hs: S.hs, OVD, Kf, full: !!o.full, q0: q0 ? { E: q0.look.clone().addScaledVector(q0.c.D3, -q0.Dk).toArray(), Dk: q0.Dk } : null, box: o.box } } catch (e) { } if (!q0) return null; setCur(q0); const scA = scr2(q0);
      const LIM = (o.full || o.yawAll) ? 180 : 90; let lo = 0, hi = 0; if (o.yawAll) { lo = -180; hi = 180 }/* 12-15 09:4x 城堡各層四面牆＋天花板補齊：不在進場時逐度試算（省記憶體） */ while (hi < LIM && solve(hi + 1, A)) hi++; while (lo > -LIM && solve(lo - 1, A)) lo--; S.yr = [lo, hi]; S.yf = null;
      S.arr = { eye: S.lastE.clone(), look: q0.look.clone(), D: q0.Dk, ref: [0, 0], ndc: [0, -.5], eyeMode: 2, E: [+S.lastE.x.toFixed(2), +S.lastE.y.toFixed(2), +S.lastE.z.toFixed(2)], h0, hs: +S.hs.toFixed(2), yr: S.yr, logo: scA.logo, act: scA.act };
      S.dep0 = null; S.yaw = 0; if (o.full || o.yawAll) S.yMax = 180; S.zr = 1; S.D = S.Dfix = q0.Dk; S.pd = OVD; S.hold = 0; S.ap0 = A.clone(); S.av = A.clone(); S.rk = 0; return S.arr };
    const yawRange = () => S.yr || [0, 0];
    const yawLook = () => (S.cur ? S.cur.look : S.arr.look).clone();
    const yawBy = d => { if (!o.ovDeg || !S.Dfix) return; const y0 = S.yaw || 0, want = (o.full || o.yawAll) ? y0 + d : Math.max(-(S.yMax || 90), Math.min(S.yMax || 90, y0 + d)), st = want > y0 ? 1 : -1; let y = Math.round(y0); if (S.av) { while (y !== Math.round(want)) { const q = solve(y + st, S.av) || (o.yawAll ? (() => { const dd = y + st, h = hAtS(dd); return eyeAt(dd, eyeFor(dd, S.av, h), h) })() : null); /* 12-15 11:3x 陳老闆：3F 用搖桿轉不到 360 → 城堡各層（四面有牆、有天花板）某些角度驗不過就卡住；改成驗不過也照轉 */ if (!q) break; y += st; setCur(q) } S.yaw = y === Math.round(want) ? want : y } else S.yaw = want; if ((o.full || o.yawAll) && Math.abs(S.yaw) > 180) S.yaw -= 360 * Math.sign(S.yaw);/* 四面有牆：可以一直轉，角度換回 -180～180 */ S.yr = S.yr || [-90, 90] };
    const clampLD = (la, de, D) => { if (S.dep0 != null) de = S.dep0;   /* 16:2x 一線（陳老闆 16:18）：乙案前後固定在進場那一排，拖曳、跟隨只左右 */ const c = cc(OVD); let q = acSlide(c, S.lv, [la, de], D); if (!q) q = fit(c, la, de, D); if (q) S.lv = q; return q };
    const clampW = v => { if (!S.Dfix) return null; if (o.ovDeg && S.arr) { const t = yawLook(); t.y = v.y; return t } const c = cc(OVD), D = S.D || S.Dfix, [la, de] = c.latDep(v), q = clampLD(la, de, D); if (!q) return null; const t = c.toW(q[0], q[1]); t.y = v.y; return t };
    /* 跟隨：焦點＝人物位置，只在固定距離下夾到不露背景的範圍（絕不拉近） */
    const followF = v => { if (!S.Dfix) return null; if (o.ovDeg && S.arr) { S.av = v.clone(); const q = solve(Math.round(S.yaw || 0), v); if (q) setCur(q); return yawLook() } if (S.hold) { if (S.ap0 && Math.hypot(v.x - S.ap0.x, v.z - S.ap0.z) > .3) S.hold = 0; else return S.arr ? S.arr.look.clone() : null } const c = cc(OVD), [al, ad] = c.latDep(v), q = clampLD(al, ad, S.D || S.Dfix); return q ? c.toW(q[0], q[1]) : null };
    const restF = () => { S.rk = 0; return 0 };
    const applyF = (cam, ctl, minD = 6) => { if (!S.Dfix) return false;
      if (o.ovDeg && S.arr) { /* 館內轉頭：焦點＝該度視線落地點、距離＝該度高度換算（縮放比例 S.zr 只能 ≤1＝比進場近） */ const q = S.cur, Dk = q && q.Dk ? q.Dk : S.Dfix, cur = cam.position.distanceTo(ctl.target); if (S.lDk && cur > 0) S.zr = T.MathUtils.clamp(cur / S.lDk, Math.min(1, minD / Dk), 1); if (o.full) S.zr = 1;/* 12-15 05:1x 360 度：距離固定（四館同一個畫面），不吃上一個鏡頭的遠近 */ S.lDk = Dk * (S.zr || 1); const D = S.lDk, c = ccY(S.yaw || 0); ctl.target.copy(yawLook()); ctl.target.y = 0; cam.position.copy(ctl.target).addScaledVector(c.D3, -D); cam.lookAt(ctl.target); S.D = D; S.pd = OVD; return true } const c = cc(OVD), D = T.MathUtils.clamp(cam.position.distanceTo(ctl.target) || S.Dfix, Math.min(minD, S.Dfix), S.Dfix) /* 13:5x 陳老闆 13:25：保留雙指放大（只能比Overview近、不能更遠），放大後焦點一樣夾在房內 */, [la, de] = c.latDep(ctl.target), q = clampLD(la, de, D); if (!q) return false; const t = c.toW(q[0], q[1]); ctl.target.set(t.x, 0, t.z); cam.position.copy(ctl.target).addScaledVector(c.D3, -D); cam.lookAt(ctl.target); S.D = D; S.pd = OVD; S.fac = 1; S.De = 0; return true };
    return { drop: () => { ycache.clear(); yasp = 0 } /* 05:3x 陳老闆核准：轉頭快取每 1 度存一份鏡頭模型（含 PerspectiveCamera），各館各層一直留著累積上千份 → 離館／換樓層就清掉，回來再算 */, cc, arrive: arriveF, follow: followF, apply: applyF, rest: restF, S, fit, clampW, yawBy, yawRange, rot: !!o.ovDeg, opt: o, yawLook: () => S.arr ? yawLook() : null, pd0, pdMax, fov, box: o.box, circle: o.circle, fixed: 1 };
  }
  return { cc, arrive, follow, apply, rest, S, fit, pd0, pdMax, fov, box: o.box, circle: o.circle };
}

/* 12-12 23:04 陳老闆定案「帶一圈」（四館、城堡各層共用）：c＝45 度滿版模型、到達距離 D、到達那一排 dep；
   往左、往右逐 0.1 米找這一排仍滿版（畫面邊框全在房內）的最遠點 lo、hi。回傳 null＝左右幾乎不能動（不帶） */
export function acSweep(T, rig, r, scene, skip) {
  const c = rig.cc(rig.pd0), D = r.D, [l0, dep] = c.latDep(r.look); if (!c.valid(l0, dep, D)) return null;
  let lo = l0, hi = l0; for (let k = 0; k < 600 && c.valid(lo - .1, dep, D); k++) lo -= .1; for (let k = 0; k < 600 && c.valid(hi + .1, dep, D); k++) hi += .1;
  if (hi - lo < 1) return null; const sw = { c, D, dep, lo, hi, l0 }; return scene ? acClear(T, sw, scene, rig.box, { circle: rig.circle, skip }) : sw;
}
/* 07:4x 主線（陳老闆定案「帶一圈讓遊客看整個館」）：帶一圈左右端點不可被近處家具擋住畫面。
   畫面中央 40%（ndc ±0.4）取 5×5 條光線；每條光線第一個打到的家具（房內、看得到、不是人物／太陽／降牆金邊／比半間房還大的地板天花板），
   距離不到「同一條光線打到地板的距離」的 75%（約高出地板 2 米以上、或更靠近鏡頭）＝近物擋住；擋住超過 30% 就把端點往內收 0.25 米，收到不被擋為止（valid() 不變）；收完不足 1 米就不帶。
   回傳的 sw 多帶 clr＝[原 lo, 原 hi, 新 lo, 新 hi]（測試用） */
export function acClear(T, sw, scene, box, opt = {}) {
  if (!sw || !scene || !box) return sw; const NEAR = opt.near ?? .75, FR = opt.frac ?? .15, GX = opt.gx ?? .6, NC = opt.cols ?? 7;   /* 09:1x 主線（茶水間實機：起點 x 105 仍約 40% 畫面被左側冰箱擋，中央 5×5 只有 6/25＝24% 被擋、沒過 30% 門檻）：取樣改成畫面中間 ±0.6 寬（7 欄）×±0.4 高（5 列）＝35 條，近物超過 15% 就收 */
  const c = sw.c, vc = new T.PerspectiveCamera(c.fov, c.aspect, .1, 3000), rc = new T.Raycaster(), v = new T.Vector3(), B = new T.Box3(), Z = new T.Vector3();
  const sh = .3, cir = opt.circle, skip = new Set((opt.skip || []).filter(Boolean)), area = (box.x[1] - box.x[0]) * (box.z[1] - box.z[0]);
  const inB = p => p.x > box.x[0] + sh && p.x < box.x[1] - sh && p.z > box.z[0] + sh && p.z < box.z[1] - sh && (!cir || (p.x - cir.cx) ** 2 + (p.z - cir.cz) ** 2 < (cir.R - sh) ** 2);
  /* 鏡頭這一側的牆（含貼牆裝潢）會被降牆切掉，不算擋住；側牆、後牆旁的家具照算 */
  const F = c.F, cx = (box.x[0] + box.x[1]) / 2, cz = (box.z[0] + box.z[1]) / 2, camSide = W => { if (!W || !W.box) return false; const ax = W.ax, m = (W.box.min[ax] + W.box.max[ax]) / 2, f = ax === 'x' ? F.x : F.z; return Math.abs(f) > .3 && (m - (ax === 'x' ? cx : cz)) * f < 0 };
  const L = []; scene.updateMatrixWorld(true);
  scene.traverse(o => { if (!o.isMesh) return; if (camSide(o.userData.wyCutW)) return; for (let q = o; q; q = q.parent) { if (!q.visible || skip.has(q)) return; const u = q.userData; if (u && (u.chibi || u.wyNoHint || u.wyHintSun || u.wyCutCap || u.businessStaff)) return }
    const m = [].concat(o.material)[0]; if (!m || m.visible === false || m.colorWrite === false || (m.transparent && m.opacity < .3)) return;
    B.setFromObject(o); if (B.isEmpty()) return; B.getSize(Z); if (Z.x * Z.z > area * .5) return; L.push(o) });
  const G = []; for (let j = 0; j < 5; j++) for (let i = 0; i < NC; i++) G.push([-GX + 2 * GX * i / (NC - 1), -.4 + .2 * j]);
  const blocked = lat => { const f = c.frame(lat, sw.dep, sw.D); vc.position.copy(f.eye); vc.up.set(0, 1, 0); vc.lookAt(f.look); vc.updateMatrixWorld(); vc.updateProjectionMatrix(); let n = 0;
    for (const [x, y] of G) { v.set(x, y, .5).unproject(vc).sub(vc.position).normalize(); if (v.y >= 0) continue; const tg = -vc.position.y / v.y; rc.set(vc.position, v); rc.far = tg;
      for (const h of rc.intersectObjects(L, false)) { if (!inB(h.point)) continue; if (h.distance < tg * NEAR) n++; break } }
    return n > G.length * FR };
  const lo0 = sw.lo, hi0 = sw.hi; let lo = sw.lo, hi = sw.hi;
  try { while (hi - lo >= 1 && blocked(lo)) lo += .25; while (hi - lo >= 1 && blocked(hi)) hi -= .25 } catch (e) { return sw }
  sw.clr = [+lo0.toFixed(1), +hi0.toFixed(1), +lo.toFixed(1), +hi.toFixed(1)];
  if (hi - lo < 1) return null; sw.lo = lo; sw.hi = hi; return sw;
}
/* 12:3x 陳老闆核准（12:29～12:30）「進場全貌＋帶一圈」（四館、城堡 1F／2F／3F、茶水間共用）：
   進場鏡頭在 45 度全貌高度（整間滿版、看得到整間）；帶一圈在同一高度、同一距離左右平移掃過（同 12-12 Overview，不轉向、不忽高忽低）；
   掃完緩緩轉回正常跟隨（arr：35 度到達畫面的焦點、距離、俯角）到人物身上；轉回途中每格依當下俯角的滿版模型夾住（背景 0）。
   ccOf(pd)：該房間在俯角 pd 的滿版模型；box：房間地板範圍；arr＝{look,D,pd}。回傳 sw（c、D、dep、lo、hi 同原本帶一圈，可再交給 acClear 收端點），sw.ov＝1 */
export const AC_OV_DEG = 45;
export function acOv(T, ccOf, box, arr, opt = {}) {
  const c = ccOf(opt.deg ?? AC_OV_DEG); let l0 = 1e9, l1 = -1e9, d0 = 1e9, d1 = -1e9; for (const x of box.x) for (const z of box.z) { const [la, de] = c.latDep(new T.Vector3(x, 0, z)); l0 = Math.min(l0, la); l1 = Math.max(l1, la); d0 = Math.min(d0, de); d1 = Math.max(d1, de) }
  const span = l1 - l0, Wmin = Math.max(3, span * .22);   /* 全貌：要能左右掃（同一排可移動寬度至少房間橫向的 22%、且 ≥3 米）的最遠距離 */
  const row = (dep, D, st) => { let lo = null, hi = null; for (let l = l0; l <= l1 + 1e-6; l += st) { if (c.valid(l, dep, D)) { if (lo === null) lo = l; hi = l } } return lo === null ? null : [lo, hi] };
  const deps = []; for (let j = 0; j <= 12; j++) deps.push(d0 - 6 + (d1 - d0 + 12) * j / 12);
  /* 12:5x 主線（四館 Logo 牆與小太陽要完整入鏡、不被館名牌與右上按鈕蓋住）：opt.see()＝Logo 外框 8 角；那一排掃到 Logo 正前方那一格時，8 角都要在畫面內、在館名牌下緣（opt.topPx，預設 130px）以下、不碰右上按鈕欄（右 84px、上 270px） */
  /* 12:5x：Logo 的上緣常貼著牆頂（訴訟館 Logo 上方只剩約 1 米牆），要整塊 Logo 在館名牌下方又不露背景只有貼近才做得到；規則要的是小太陽與標籤清楚可見（太陽放在 Logo 看得到的部分）→ 要求 Logo 下半部（底緣到 40% 高）完整入鏡、在館名牌下方 */
  const SP = (() => { try { const P = opt.see ? opt.see() : null; if (!P || !P.length) return null; let y0 = 1e9, y1 = -1e9; for (const q of P) { y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y) } const yc = y0 + (y1 - y0) * .4; return P.map(q => q.clone().setY(q.y > (y0 + y1) / 2 ? yc : y0)) } catch (e) { return null } })(), vc = SP && SP.length ? new T.PerspectiveCamera(c.fov, c.aspect, .1, 3000) : null, H = opt.H || innerHeight, W = opt.W || innerWidth, top = opt.topPx ?? 130;
  const seeAt = (lat, dep, D) => { if (!vc || !SP.length) return true; const f = c.frame(lat, dep, D); vc.position.copy(f.eye); vc.up.set(0, 1, 0); vc.lookAt(f.look); vc.updateMatrixWorld(); vc.updateProjectionMatrix();
    for (const q of SP) { const v = q.clone().project(vc); if (v.z > 1) return false; const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H; if (x < 6 || x > W - 6 || y < top || y > H - 160) return false; if (x > W - 84 && y < 270) return false } return true };
  const seeOK = (dep, D, lo, hi) => { if (!vc || !SP.length) return true; const ctr = SP.reduce((a, q) => a.add(q.clone()), new T.Vector3()).multiplyScalar(1 / SP.length); const [la] = c.latDep(ctr); return seeAt(Math.max(lo, Math.min(hi, la)), dep, D) };
  const best = D => { let b = null; for (const dp of deps) { const r = row(dp, D, 1); if (r && seeOK(dp, D, r[0], r[1]) && (!b || r[1] - r[0] > b[2] - b[1])) b = [dp, r[0], r[1]] } return b };
  /* 全貌距離：先找能左右掃、而且看得到 Logo 的最遠距離；這種距離不存在（Logo 太高、45 度看不到）就從近到遠逐一找看得到 Logo 的距離（可掃寬度不足也接受）；再不行才不管 Logo */
  const srch = () => { let a = 4, bb = 400; for (let i = 0; i < 14; i++) { const m = (a + bb) / 2, r = best(m); if (r && r[2] - r[1] >= Wmin) a = m; else bb = m } return best(a) ? a : null };
  let D = srch(); if (D === null && vc && SP.length) { SP.length = 0; D = srch(); if (D === null) return null } /* 看得到 Logo 又能左右掃的全貌距離不存在 → 照原本全貌（不為了 Logo 改成近拍；12:5x 實測訴訟館若硬要看到 Logo，鏡頭會貼到法官席後牆、已不是全貌） */ window.__wyOvSee = !!(vc && SP.length);
  let pick = best(D); if (!pick) return null; const dep = pick[0]; let lo = pick[1], hi = pick[2]; for (let k = 0; k < 20 && c.valid(lo - .1, dep, D); k++) lo -= .1; for (let k = 0; k < 20 && c.valid(hi + .1, dep, D); k++) hi += .1;
  if (!c.valid(lo, dep, D) || !c.valid(hi, dep, D)) return null;
  /* 12:5x：帶一圈整段（兩端都算）Logo 下半部與小太陽都要入鏡、不被館名牌與右上按鈕蓋住 → 兩端往內收到看得到為止 */ if (vc && SP.length) { while (hi - lo > .25 && !seeAt(lo, dep, D)) lo += .25; while (hi - lo > .25 && !seeAt(hi, dep, D)) hi -= .25 }
  return { ov: 1, c, D, dep, lo, hi, l0: lo, ccOf, arr };
}
/* 12:4x 主線（陳老闆：帶一圈被手指或人物移動打斷時不可跳一下）：從目前畫面（焦點、距離、俯角）約 0.6 秒平滑轉回 35 度跟隨（toFn()＝當下跟隨焦點，人物在走也跟著），每格滿版夾住 */
export function acOvInterrupt(sw, cam, look, toFn, now, dur = 600) { if (!sw || sw.int) return; const d = cam.position.distanceTo(look) || sw.D, pd = Math.asin(Math.max(-1, Math.min(1, (cam.position.y - look.y) / d))) * 180 / Math.PI; sw.int = { t0: now, dur, from: { look: look.clone(), D: d, pd: Math.round(pd * 2) / 2 }, to: toFn } }
/* sw 的時間軸：rise（選用，2F：打招呼完從到達畫面升到全貌，rise 毫秒）→ t0 前停在最左 → dur 內 lo→hi → back 內轉回到達畫面；回傳 {eye, look}，結束 sw.done＝true */
export function acOvFrame(T, sw, now, ease) {
  const c = sw.c, blend = (from, toLook, toD, toPd, e) => { const pd = from.pd + (toPd - from.pd) * e, Dd = from.D + (toD - from.D) * e, cm = sw.ccOf(pd), tg = from.look.clone().lerp(toLook, e); tg.y = 0; const [la, de] = cm.latDep(tg); let D2 = Dd; for (let k = 0; k < 40 && !cm.valid(la, de, D2); k++) D2 = Dd - .4 * (k + 1); if (!cm.valid(la, de, D2)) return sw.last || c.frame(sw.lo, sw.dep, sw.D); /* 這一格露背景 → 同一焦點拉近（每次 0.4 米）到不露背景；真的不行就停在上一格 */ const t = cm.toW(la, de); return { look: t, eye: t.clone().addScaledVector(cm.D3, -D2) } };
  let f;
  if (sw.int) { const u = Math.min(1, (now - sw.int.t0) / sw.int.dur); let to = null; try { to = sw.int.to && sw.int.to() } catch (e) { } f = blend(sw.int.from, to || sw.arr.look, sw.arr.D, sw.arr.pd, ease(u)); if (u >= 1) sw.done = true; sw.last = f; return f }
  if (sw.rise && now < sw.rise.t1) { const u = Math.max(0, (now - sw.rise.t0) / (sw.rise.t1 - sw.rise.t0)); f = blend(sw.arr, c.toW(sw.lo, sw.dep), sw.D, AC_OV_DEG, ease(Math.min(1, u))) }
  else { const t = now - sw.t0; if (t <= 0) f = c.frame(sw.lo, sw.dep, sw.D); else if (t < sw.dur) f = c.frame(sw.lo + (sw.hi - sw.lo) * ease(t / sw.dur), sw.dep, sw.D); else { const u = (t - sw.dur) / sw.back; if (u >= 1) { sw.done = true; f = blend({ look: sw.arr.look, D: sw.arr.D, pd: sw.arr.pd }, sw.arr.look, sw.arr.D, sw.arr.pd, 1) } else f = blend({ look: c.toW(sw.hi, sw.dep), D: sw.D, pd: AC_OV_DEG }, sw.arr.look, sw.arr.D, sw.arr.pd, ease(u)) } }
  sw.last = f; return f;
}
/* 帶一圈的時間軸：t0 前停在最左；dur 內 lo→hi（緩入緩出）；再 back 內 hi→人物（l0）；結束 P.done＝true */
export function acSweepLat(P, now, ease) {
  const t = now - P.t0; if (t <= 0) return P.lo; if (t < P.dur) return P.lo + (P.hi - P.lo) * ease(t / P.dur);
  const u = (t - P.dur) / P.back; if (u >= 1) { P.done = true; return P.l0 } return P.hi + (P.l0 - P.hi) * ease(u);
}

/* 14:1x 一線（陳老闆 13:51 B 方案）：焦點夾邊。cur＝目前合格焦點 [lat,dep]、want＝想去的點、距離 D 固定。
   想去的點合格就直接用；不合格就先前後、再左右、再前後各自二分逼近（每軸 10 次），停在最靠近、仍合格（畫面邊框全在房內＝背景 0%）的位置：拖到邊緣停住、沿邊可滑。cur 不合格回 null */
export function acSlide(c, cur, want, D) {
  if (c.valid(want[0], want[1], D)) return [want[0], want[1]];
  if (!cur || !c.valid(cur[0], cur[1], D)) return null; const p = [cur[0], cur[1]];
  const ax = k => { if (Math.abs(want[k] - p[k]) < 1e-4) return; const t = [p[0], p[1]]; t[k] = want[k]; if (c.valid(t[0], t[1], D)) { p[k] = want[k]; return } let a = 0, b = 1; const q = [p[0], p[1]]; for (let i = 0; i < 10; i++) { const m = (a + b) / 2; q[k] = p[k] + (want[k] - p[k]) * m; if (c.valid(q[0], q[1], D)) a = m; else b = m } p[k] = p[k] + (want[k] - p[k]) * a };
  ax(1); ax(0); ax(1); return p;
}
/* 14:1x 一線：進場焦點對準 Logo 牆（距離 D、俯角固定）。P＝Logo 圖案外框 8 角（世界座標）。
   每一排（dep，每 0.25 米）取 Logo 置中那一列附近最近的合格位置（背景 0%）；Logo 8 角全在畫面內、館名牌下緣（topPx，預設 130px）以下、底部介面（botPx，預設 160px）以上、不碰右欄按鈕（右 84px、上 270px）＝完整。
   優先序：完整且在館名牌下方（tier 2）＞完整在畫面內（tier 1，館名牌可能疊到上緣；訴訟館、醫療館 45 度Overview下牆頂太低，只做得到這級）＞入鏡比例最大；tier 2 取最靠前（dep 最小＝前景最多）；tier 1／0 取 Logo 在館名牌下方露出最多的（差 1% 內取較靠前），館名牌不蓋住 Logo 與小太陽。回傳 {lat,dep,full,tier,frac} */
export function acAim(T, c, D, P, box, opt = {}) {
  const W = opt.W || innerWidth, H = opt.H || innerHeight, top = opt.topPx ?? 130, bot = opt.botPx ?? 160, act = opt.act || null, aH = opt.actH || 2, va = new T.Vector3(), vc = new T.PerspectiveCamera(c.fov, c.aspect, .1, 3000), v = new T.Vector3();
  let l0 = 1e9, l1 = -1e9; for (const x of box.x) for (const z of box.z) { const [la] = c.latDep(new T.Vector3(x, 0, z)); l0 = Math.min(l0, la); l1 = Math.max(l1, la) }
  const rg = c.region(D); if (!rg) return null; const ctr = P.reduce((a, q) => a.add(q), new T.Vector3()).multiplyScalar(1 / P.length); const [Lc] = c.latDep(ctr);
  const score = (lat, dep) => { const f = c.frame(lat, dep, D); vc.position.copy(f.eye); vc.up.set(0, 1, 0); vc.lookAt(f.look); vc.updateMatrixWorld(); vc.updateProjectionMatrix(); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, full = true;
    for (const q of P) { v.copy(q).project(vc); if (v.z > 1) return null; const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); if (x < 6 || x > W - 6 || y < top || y > H - bot || (x > W - 84 && y < 270)) full = false }
    const A = (x1 - x0) * (y1 - y0); if (!(A > 0)) return null; let aOk = true; if (act) { for (const h of [0, aH]) { va.set(act.x, h, act.z).project(vc); const x = (va.x + 1) / 2 * W, y = (1 - va.y) / 2 * H; if (va.z > 1 || x < 30 || x > W - 30 || y < top || y > H - bot) aOk = false } }   /* 16:1x 乙案：人物（腳到頭）要在畫面內、館名牌下方、底部介面之上 */ const ix = Math.max(0, Math.min(x1, W - 6) - Math.max(x0, 6)), iy = Math.max(0, Math.min(y1, H - bot) - Math.max(y0, 6)); const inF = x0 >= 6 && x1 <= W - 6 && y0 >= 6 && y1 <= H - bot, iyP = Math.max(0, Math.min(y1, H - bot) - Math.max(y0, top)); return { full, aOk, tier: full ? 2 : inF ? 1 : 0, frac: ix * iy / A, fracP: ix * iyP / A, cx: (x0 + x1) / 2 } };
  let best = null;
  /* 每一排：從 Logo 置中那一列往兩側每 0.25 米找最近的合格位置；保守矩形 region 的前後範圍只是起點，往前、往後一排一排延伸到整排都不合格為止（實際可去的範圍比保守矩形大） */
  const rowLat = dep => { for (let k = 0; k <= 4 * (l1 - l0 + 2); k++) { const d = k * .25; let out = 0; for (const s of k ? [1, -1] : [1]) { const l = Lc + s * d; if (l < l0 - 1 || l > l1 + 1) { out++; continue } if (c.valid(l, dep, D)) return l } if (out === 2) break } return null };
  const tryRow = dep => { const lat = rowLat(dep); if (lat === null) return false; const sc = score(lat, dep); if (sc && !sc.aOk && act) { const s2 = actRow(dep); if (s2) { rows.push(s2) } } if (sc) { rows.push({ lat, dep, sc }) } if (false) { const better = !best || sc.tier > best.tier || (sc.tier === best.tier && (sc.tier === 2 ? dep < best.dep : (sc.tier ? 0 : sc.frac - best.frac) + sc.fracP - best.fracP > .01 || (Math.abs((sc.tier ? 0 : sc.frac - best.frac) + sc.fracP - best.fracP) <= .01 && dep < best.dep))); if (better) best = { lat, dep, full: sc.full, tier: sc.tier, frac: +sc.frac.toFixed(2), fracP: +sc.fracP.toFixed(2) } } return true };
  /* 16:1x 乙案：有人物時，同一排也試讓人物入鏡的左右位置（從 Logo 置中那一列往人物那側找） */
  const rows = []; const actRow = dep => { const [al] = c.latDep(act); const st = al > Lc ? .5 : -.5; for (let l = Lc; (st > 0 ? l <= al + 6 : l >= al - 6); l += st) { if (!c.valid(l, dep, D)) continue; const sc = score(l, dep); if (sc && sc.aOk) return { lat: l, dep, sc } } return null };
  for (let dep = rg.depMin; dep <= rg.depMax + 1e-6; dep += .25) tryRow(dep);
  for (let dep = rg.depMax + .25, n = 0; n < 160 && tryRow(dep); dep += .25, n++);
  for (let dep = rg.depMin - .25, n = 0; n < 160 && tryRow(dep); dep -= .25, n++);
  /* 16:2x 乙案：Logo 優先——先比級別，再比 Logo 在館名牌下方露出多少（每 10% 一級），同級再優先人物入鏡，最後取較靠前 */
  const key = r => [r.sc.tier, r.sc.tier === 2 ? 1 : Math.round(r.sc.fracP * 10), r.sc.aOk ? 1 : 0, -r.dep];
  for (const r of rows) { const k = key(r); let better = !best; if (best) { const kb = best.k; for (let n = 0; n < 4; n++) { if (k[n] > kb[n] + 1e-9) { better = true; break } if (k[n] < kb[n] - 1e-9) break } } if (better) best = { k, lat: r.lat, dep: r.dep, full: r.sc.full, tier: r.sc.tier, frac: +r.sc.frac.toFixed(2), fracP: +r.sc.fracP.toFixed(2), act: r.sc.aOk } }
  return best && (best.tier || best.frac >= .05) ? best : null;   /* Logo 幾乎看不到（被擋在範圍外）就不改原本Overview位置 */
}

/* 16:3x 一線：乙案轉向手勢——單指左右滑超過 12px（同點擊門檻）才算；每 1px 轉 0.25 度（手指往右＝畫面往右轉看左側）；兩指（縮放）不轉。getRig()＝目前作用中的鏡頭（沒有就不處理） */
export function yawDrag(canvas, getRig) {
  const P = new Map(); let id = -1, x0 = 0, y0 = 0, lx = 0, arm = 0;
  const dn = e => { if (e.isPrimary && P.size) P.clear(); P.set(e.pointerId, 1); if (P.size === 1) { id = e.pointerId; x0 = lx = e.clientX; y0 = e.clientY; arm = 0 } else id = -1 };
  const mv = e => { if (e.pointerId !== id || P.size !== 1) return; const r = getRig(); if (!r || !r.rot) return; if (!arm) { if (Math.hypot(e.clientX - x0, e.clientY - y0) <= 12) return; arm = 1; lx = x0 } r.yawBy((e.clientX - lx) * .25); lx = e.clientX };
  const up = e => { P.delete(e.pointerId); if (e.pointerId === id) id = -1 };
  canvas.addEventListener('pointerdown', dn, { passive: true }); window.addEventListener('pointermove', mv, { passive: true }); for (const ev of ['pointerup', 'pointercancel']) window.addEventListener(ev, up, { passive: true });
  return () => { canvas.removeEventListener('pointerdown', dn); window.removeEventListener('pointermove', mv); for (const ev of ['pointerup', 'pointercancel']) window.removeEventListener(ev, up) };
}
