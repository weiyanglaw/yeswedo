// v524：動森式室內鏡頭（先試醫療島）
// 平常：鏡頭柔順跟著人物（約 0.15 秒），角度固定、不能轉，可縮放、可拖畫面（放開自動回人物）
// 牆：擋到鏡頭那面整面隱藏（牆上裝飾一起）；家具：擋到人物的那一圈局部透明（同島外的樹）
// 進門：約 3 秒全景導覽再滑到人物；右上「全景」鈕：拉遠慢轉看整間
import { wallCut } from './wy-wallcut.js?v=662';
import { grabPan, pinchFling } from './wy-grab.js?v=662';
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
  /* 12-12 陳老闆：四館改動森室內鏡頭（同城堡 2F）——opt.ac 有設就用：到達 28 度、兩指拉遠到 45 度、背景 0%、不顯示全景鈕 */
  let rig = opt.ac ? acRig(T, Object.assign({ aspect: () => cam.aspect }, opt.ac)) : null; room.wyAcRig = rig;
  /* 12-12 調站位用：換 ac 參數（站位、面向、牆）後重建鏡頭模型並重新到達 */ room.wyAcSet = ac => { opt.ac = Object.assign({}, opt.ac, ac); rig = room.wyAcRig = acRig(T, Object.assign({ aspect: () => cam.aspect }, opt.ac)); ctl.maxDistance = rig.cc(rig.pdMax).dmax * 1.02; return room.wyCamArrive() };
  const actorPos = () => { const a = opt.actor && opt.actor(); if (!a || !a.parent) return null; return a.getWorldPosition(tmp2) };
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
      if (!o.isMesh || Array.isArray(o.material) || isActor(o)) return;
      /* 12-11 B（醫療館 Logo 不見的根因）：本來就被藏起來的物件不算牆、也不算牆上裝飾——醫療館把直立的 Logo 背板、金框切成小段貼上弧牆後，原本那整片已藏起來（index.html 醫療館弧牆段），
         這裡若把它當成牆，showWall 會把它設回看得見，整片深綠板又出現在原位（z≈-8.9），擋在搬到弧牆上的 Logo（z≈-11.3）前面 */
      for (let q = o; q && q !== room.scene; q = q.parent) if (!q.visible) return;
      bb.setFromObject(o); bb.getSize(s); bb.getCenter(c);
      list.push({ o, box: bb.clone(), size: s.clone(), c: c.clone() });
    });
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
          if ((deco || tall) && !floorFurn) w.deco.push(d.o);
        }
      }
      walls.push(w);
    }
    // 12-10 醫療館：貼在圓弧牆上的書櫃、Logo 板等（彎過的），交給方向最接近的那一段牆，一起降
    const WS = new Set(walls.map(w => w.o)); for (const d of list) { const rr = Math.hypot(d.c.x - C.x, d.c.z - C.z); if (!d.o.userData.wyBrandDeco && !(opt.arcR && rr >= opt.arcR && d.box.max.y > .45 && !WS.has(d.o))) continue; if (d.box.min.y < (opt.floorY ?? 0) + .25 && Math.min(d.size.x, d.size.z) > .35) continue; /* 12-11 B：落地家具（醫療館弧牆前的書櫃等）不跟牆一起切 */ /* 12-10 醫療館：弧牆上緣金色圓弧、直立框條也跟那一段一起降 */ const dx = d.c.x - C.x, dz = d.c.z - C.z, r = Math.hypot(dx, dz) || 1; let best = null, bd = -2; for (const w of walls) { const k = (w.n.x * dx + w.n.y * dz) / r; if (k > bd) { bd = k; best = w } } if (best && !best.deco.includes(d.o)) best.deco.push(d.o) }
  };
  // 12-10 陳老闆 100 分：牆不再整面消失，改成 0.3 秒降到 30 公分、留牆腳＋金邊
  let WC = null; const wc = () => WC || (WC = wallCut(T, opt.renderer));
  const showWall = (w, on) => { if (!w.wc) { w.o.visible = true; const bb = new T.Box3().setFromObject(w.o); bb.min.y = opt.floorY ?? 0; /* 12-10：牆腳一律從地板算 30 公分，弧牆、直牆金邊同一高度 */ const s = bb.getSize(new T.Vector3()); const cc = bb.getCenter(new T.Vector3()); /* 15:40 第3線實測：醫療館圓弧牆裡面的直板（z≈-8.7）降下後留牆腳金邊，全景看像橫跨地板的金色直條 → 圓弧內的直牆整面降到地面 */ const inner = !!(opt.arcR && !/^wyMed(Brand|Glass)$/.test(w.o.name || '')); /* 15:56：圓弧牆段都有名字（wyMedBrand／wyMedGlass），沒名字的直牆、小牆片一律整面降到地面、不留金邊 */ w.wc = wc().make([w.o, ...w.deco], bb, s.x < s.z ? 'x' : 'z', room.scene, inner, (opt.arcR && /^wyMed(Brand|Glass)$/.test(w.o.name || '')) ? { x: C.x, z: C.z } : null) /* 12-11 B：弧牆段傳圓心，金邊沿弧彎曲 */ } else wc().add(w.wc, [w.o, ...w.deco]); w.wc.want = on ? 0 : 1 };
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
    const T1 = ctl && ctl.target ? WT2.copy(ctl.target) : null; const ap = actorPos(); const T2 = ap ? new T.Vector3(ap.x, ap.y + 1, ap.z) : null; const tg = [T1, T2];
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
    room.scene.traverse(o => { if (o.isMesh && !isActor(o)) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m && !skip.has(m) && !m.transparent) holeMat(m) }) });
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

  // ---------- 全景按鈕 ----------
  const btn = document.createElement('button'); btn.type = 'button'; btn.id = 'wyRoomPano'; btn.textContent = '全景';
  btn.style.cssText = 'display:none;position:fixed;right:10px;top:calc(env(safe-area-inset-top,0px) + 148px);z-index:60;min-width:58px;padding:7px 12px;border-radius:999px;border:2px solid #E6C27A;background:' + (opt.color ?? '#2F8F6E') + ';color:#fff;font:700 14px/1.2 WYRound,system-ui,sans-serif;letter-spacing:.1em;box-shadow:0 3px 10px #0003';
  document.body.append(btn);
  btn.onclick = () => { if (mode === 'pano') { mode = 'follow'; btn.textContent = '全景' } else { mode = 'pano'; panoT0 = performance.now(); btn.textContent = '回人物' } };

  // ---------- 手動拖畫面 ----------
  let down = 0;
  const onDn = e => { if (!room.wyCamActive) return; if (e && e.isPrimary) down = 0; /* 12-11 三線：新手勢的第一根手指＝之前的都已放開；有放開事件被別的程式吃掉時不會一直卡在「按著」 */ down++; if (intro) intro = null; if (mode !== 'pano') mode = 'manual' };
  canvas.addEventListener('pointerdown', onDn, { passive: true });
  const onUp = () => { if (!room.wyCamActive) return; down = Math.max(0, down - 1); room._wyUpT = performance.now(); if (!down && mode === 'manual') manualT = performance.now(); if (!down && mode === 'pano') panoHold = performance.now() + 2000 };
  for (const ev of ['pointerup', 'pointercancel']) canvas.addEventListener(ev, onUp, { passive: true });
  const onWh = () => { if (!room.wyCamActive) return; room._wyPan = null; if (intro) intro = null; if (mode !== 'pano') mode = 'manual' };
  canvas.addEventListener('wheel', onWh, { passive: true });
  /* 12-10 100 分：拖曳 1:1 跟手、慣性、邊緣橡皮筋；放開不自動回，人物一走才回來跟人物 */
  const GP = grabPan(T, canvas), GX = { cam, ctl, b: box, on: () => !!room.wyCamActive && mode !== 'pano' }; GP.bind(GX);
  /* 12-11 三線：兩指縮放放開後再滑一點再柔和停（島上同一套，見 wy-grab.js pinchFling） */ const PZ = pinchFling(canvas);
  /* 12-11 一線：館重蓋（?rebuild=1）時拿掉這個館掛在畫布、視窗上的事件與全景按鈕，舊館整組才放得掉 */
  room.wyCamDispose = () => { try { canvas.removeEventListener('pointerdown', onDn); for (const ev of ['pointerup', 'pointercancel']) canvas.removeEventListener(ev, onUp); canvas.removeEventListener('wheel', onWh); GP.dispose && GP.dispose(); PZ.dispose(); btn.remove() } catch (e) { } room.wyCamActive = false };

  // ---------- 進館導覽 ----------
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const place = (tgt, th, dist) => { ctl.target.copy(tgt); cam.position.copy(tgt).addScaledVector(dirAt(th), dist); cam.lookAt(tgt) };

  /* 12-10 二線：家具透明洞原本進館那一刻才套（材質要重編，進館第一格新編好幾個程式）→ 空檔先套好（效果預設關著，畫面不變）。
     重複呼叫安全：透明洞每個材質只包一次（userData.wyCamHole）、不複製材質；牆清單進館時照舊重算。牆還沒蓋好（找不到牆）就先不套，免得把牆也套上透明洞 */
  room.wyCamPrewarm = () => { if (room.wyCamActive) return false; collectWalls(); if (!walls.length) return false; collectHole(); return true };
  room.wyCamEnter = () => {
    conf(); collectWalls(); collectHole(); collectLabels(); room.wyCamActive = true; btn.style.display = rig ? 'none' : 'block'; btn.textContent = '全景';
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
      /* 12-12 23:04 陳老闆定案（四館＋城堡同一套）：進館先「帶一圈」——俯角 45、距離＝到達距離（不拉遠），沿到達那一排從館左側緩緩平移到右側約 2 秒（緩入緩出），再 0.8 秒滑回人物；
         整排每一點都先用 valid() 確認畫面邊框全打在房內（背景 0）；人物一動或手指一碰立刻中斷；手機設定減少動態效果就不帶 */
      room._wyPan = null; const SWK = opt.ac.sweepKey, SWS = window.__wySwept || (window.__wySwept = new Set());   /* 05:58 陳老闆：同一次載入每館只帶第一次 */
      if (opt.ac.sweep !== false && !RM && !(SWK && SWS.has(SWK))) { const sw = acSweep(T, rig, r, room.scene, [A]); room.wyAcClr = sw && sw.clr; if (sw) { room._wyPan = Object.assign(sw, { swk: SWK, wait: (opt.ac.sweepDelay ?? .4) * 1000, t0: performance.now() + (opt.ac.sweepDelay ?? .4) * 1000, dur: (opt.ac.sweepSec ?? 2) * 1000, back: (opt.ac.backSec ?? .8) * 1000 }); const f = sw.c.frame(sw.lo, sw.dep, sw.D); ctl.target.copy(f.look); cam.position.copy(f.eye); cam.lookAt(f.look) } } } updWalls(); return r };
  /* 12-11 二線 #11c：鏡頭方向還在動（進館導覽轉回、全景結束轉回正面）且最後會停在固定角度時回 true：搖桿方向這段期間跟著鏡頭，停下那一刻才鎖；全景自己繞圈不算（照 #11 鎖住） */
  room.wyCamSettling = () => !!room.wyCamActive && !rig && (!!intro || (mode !== 'pano' && Math.abs(curTheta - theta) > .003));
  room.wyCamDbg = () => ({ mode, th: +curTheta.toFixed(2), rel: GP.rel, grabbing: GP.grabbing, walls: walls.map(w => ({ h: !!w.h, p: w.wc ? +w.wc.p.toFixed(2) : -1, n: [+w.n.x.toFixed(2), +w.n.y.toFixed(2)] })) });
  room.wyCamLeave = () => { room._wyPan = null; restoreLabels(); room.wyCamActive = false; btn.style.display = 'none'; HOLE.on.value = 0; mode = 'follow'; intro = null };

  const goal = new T.Vector3();
  room.wyCamTick = dt => {
    if (!room.wyCamActive) return;
    const a = actorPos();
    // 12-10：人物「真的在走」才算（每 0.3 秒比一次、超過 8 公分）；手指按著或剛放開 0.5 秒內不算，避免貼地小抖動把拖曳中的畫面拉回人物
    const nowA = performance.now(); let moved = false;
    if (a) { if (lastActor.x > 1e8) { lastActor.copy(a); room._wyMT = nowA } else if (nowA - (room._wyMT || 0) > 300) { moved = a.distanceToSquared(lastActor) > 0.0064; lastActor.copy(a); room._wyMT = nowA } }
    if (down || nowA - (room._wyUpT || 0) < 500) moved = false;
    if (intro) {
      const x = Math.max(0, (performance.now() - intro.t0) / 1000 - intro.delay) / intro.dur, e = ease(Math.min(1, x));
      followGoal(intro.goal);
      curTheta = theta + .7 * (1 - e);
      goal.copy(pano.tgt).lerp(intro.goal, e);
      place(goal, curTheta, pano.dist * 1.05 + (D - pano.dist * 1.05) * e);
      if (x >= 1) intro = null;
      updWalls(); tickWalls(); updHole(); updLabels(); return;
    }
    if (moved && mode !== 'follow') { mode = 'follow'; btn.textContent = '全景' }
    if (rig && room._wyPan) { const P = room._wyPan; if (down || moved) room._wyPan = null; else { const nw = performance.now();
      /* 08:1x 主線（同城堡 2F 已核准）：還沒開始帶時，指南卡開著就停在最左等，關卡 0.4 秒後才開始；真正開始那一刻才記 __wySwept（hallN） */
      if (!P.rec) { if (opt.ac.cardOpen && opt.ac.cardOpen()) P.t0 = nw + P.wait; else if (nw >= P.t0) { P.rec = nw; if (P.swk) (window.__wySwept || (window.__wySwept = new Set())).add(P.swk) } }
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
    /* 12-11 三線：兩指縮放慣性（全景時距離由全景自己拉，不加慣性）；碰到最近／最遠就停 */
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
export function coverCam(T, aspect, { box, fwd, walls = [], wallH = 7, eyeOk = null, pitch = AC_PITCH, fov = AC_FOV, lazy = false, circle = null, wallSpan = null }) {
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
    if (v2.y < 0) { const t = -vc.position.y / v2.y, x = vc.position.x + v2.x * t, z = vc.position.z + v2.z * t; test(t, inX(x) && inZ(z) && (!circle || (x - circle.cx) ** 2 + (z - circle.cz) ** 2 <= (circle.R + eps) ** 2)); }
    /* 12-12 圓形房（醫療館）：地板要在圓內；牆＝圓柱內面（光線從房內往外穿出的那一點，高度 0～wallH） */
    if (circle) { const ox = vc.position.x - circle.cx, oz = vc.position.z - circle.cz, a = v2.x * v2.x + v2.z * v2.z, b = 2 * (ox * v2.x + oz * v2.z), c = ox * ox + oz * oz - circle.R * circle.R, d = b * b - 4 * a * c; if (a > 1e-9 && d >= 0) { const t2 = (-b + Math.sqrt(d)) / (2 * a); if (t2 > 0) { const y = vc.position.y + v2.y * t2; if (y >= 0 && y <= wallH) test(t2, true) } } }
    for (const w of walls) { const ax = w[0], k = w[1] === '0' ? 0 : 1, val = box[ax][k], dc = ax === 'x' ? v2.x : v2.z, pc = ax === 'x' ? vc.position.x : vc.position.z; if (Math.abs(dc) < 1e-9) continue; const t = (val - pc) / dc; if (t <= 0) continue; const WH = typeof wallH === 'object' ? (wallH[w] ?? 0) : wallH; /* 12-12 cam6：每面牆可各自高度（訴訟館後牆 17 米、側牆 9.5 米） */ const y = vc.position.y + v2.y * t, o = ax === 'x' ? vc.position.z + v2.z * t : vc.position.x + v2.x * t; if (y < 0 || y > WH) continue; if (!(ax === 'x' ? inZ(o) : inX(o))) continue; const sp = wallSpan && wallSpan[w]; /* 12-13 牆只蓋住一段（訴訟館側牆 z -14.5～14.5、3F 東牆北段缺口）：段外的光線不算打到牆 */ if (sp && (o < sp[0] - eps || o > sp[1] + eps)) continue; test(t, true); }
    return good;
  };
  const valid = (lat, dep, D) => { place(lat, dep, D); if (eyeOk && !eyeOk(vc.position)) return false; for (const [a, b] of S) if (!okRay(a, b)) return false; return true; };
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
  const pd0 = o.pd0 ?? AC_DEG, pdMax = o.pdMax ?? AC_DEG /* 12-12 23:04 陳老闆定案：到達也是 45 度（原 28） */, fov = o.fov ?? 45; const cache = new Map(); let asp = 0;
  const cc = pd => { const a = o.aspect(); if (a !== asp) { cache.clear(); asp = a } const k = Math.round(pd * 2) / 2; let m = cache.get(k); if (!m) { m = coverCam(T, a, { box: o.box, fwd: o.fwd, walls: o.walls, wallH: o.wallH, pitch: k * Math.PI / 180, fov, lazy: k !== pdMax, circle: o.circle, wallSpan: o.wallSpan }); cache.set(k, m) } return m };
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
/* 帶一圈的時間軸：t0 前停在最左；dur 內 lo→hi（緩入緩出）；再 back 內 hi→人物（l0）；結束 P.done＝true */
export function acSweepLat(P, now, ease) {
  const t = now - P.t0; if (t <= 0) return P.lo; if (t < P.dur) return P.lo + (P.hi - P.lo) * ease(t / P.dur);
  const u = (t - P.dur) / P.back; if (u >= 1) { P.done = true; return P.l0 } return P.hi + (P.l0 - P.hi) * ease(u);
}
