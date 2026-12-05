// v524：動森式室內鏡頭（先試醫療島）
// 平常：鏡頭柔順跟著人物（約 0.15 秒），角度固定、不能轉，可縮放、可拖畫面（放開自動回人物）
// 牆：擋到鏡頭那面整面隱藏（牆上裝飾一起）；家具：擋到人物的那一圈局部透明（同島外的樹）
// 進門：約 3 秒全景導覽再滑到人物；右上「全景」鈕：拉遠慢轉看整間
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
  let mode = 'follow', manualT = 0, panoT0 = 0, intro = null, lastActor = new T.Vector3(1e9, 0, 0);
  let curTheta = theta;

  const conf = () => {
    ctl.enableRotate = false; ctl.enablePan = true; ctl.enableZoom = true; ctl.screenSpacePanning = true; ctl.enableDamping = true;
    ctl.minDistance = D * .6; ctl.maxDistance = pano.dist * 1.05; ctl.zoomSpeed = .7; ctl.panSpeed = 1.1;
    ctl.mouseButtons.LEFT = T.MOUSE.PAN; ctl.touches.ONE = T.TOUCH.PAN; ctl.touches.TWO = T.TOUCH.DOLLY_PAN;
    ctl.minPolarAngle = 0; ctl.maxPolarAngle = Math.PI; ctl.minAzimuthAngle = -Infinity; ctl.maxAzimuthAngle = Infinity;
  };
  conf();
  const actorPos = () => { const a = opt.actor && opt.actor(); if (!a || !a.parent) return null; return a.getWorldPosition(tmp2) };
  const clampT = v => { v.x = T.MathUtils.clamp(v.x, box.x[0], box.x[1]); v.z = T.MathUtils.clamp(v.z, box.z[0], box.z[1]); return v };
  const followGoal = out => { const a = actorPos(); out.set(a ? a.x : C.x, tgtY, a ? a.z : C.z); return clampT(out) };
  const dirAt = th => tmp.setFromSpherical(new T.Spherical(1, phi, th));

  // ---------- 牆：收集、整面隱藏 ----------
  let walls = [];
  const collectWalls = () => {
    for (const w of walls) showWall(w, true);
    walls = [];
    const bb = new T.Box3(), s = new T.Vector3(), c = new T.Vector3(), list = [];
    room.scene.traverse(o => {
      if (!o.isMesh || Array.isArray(o.material) || isActor(o)) return;
      bb.setFromObject(o); bb.getSize(s); bb.getCenter(c);
      list.push({ o, box: bb.clone(), size: s.clone(), c: c.clone() });
    });
    for (const it of list) {
      const { size: s, c } = it;
      if (s.y < 3 || Math.min(s.x, s.z) > .9 || Math.max(s.x, s.z) < 1.1) continue;
      const dx = c.x - C.x, dz = c.z - C.z, r = Math.hypot(dx, dz);
      if (r < (opt.wallR ?? 7.5)) continue;
      const w = { o: it.o, n: new T.Vector2(dx / r, dz / r), deco: [], f: 0 };
      // 牆上的裝飾：貼著這面牆、離地有高度、比牆小
      if (!it.o.material.transparent) {
        const thinX = s.x < s.z;
        for (const d of list) {
          if (d === it || d.size.y > s.y + .2) continue;
          if (d.c.y < 1.3 || Math.max(d.size.x, d.size.z) > Math.max(s.x, s.z) * .8) continue;
          const off = thinX ? Math.abs(d.c.x - c.x) : Math.abs(d.c.z - c.z);
          const along = thinX ? Math.abs(d.c.z - c.z) <= s.z / 2 + .2 : Math.abs(d.c.x - c.x) <= s.x / 2 + .2;
          if (off < .9 && along) w.deco.push(d.o);
        }
      }
      walls.push(w);
    }
  };
  const showWall = (w, on) => { w.o.visible = on; for (const d of w.deco) d.visible = on };
  const v2 = new T.Vector2();
  const updWalls = () => {
    v2.set(Math.sin(curTheta), Math.cos(curTheta));
    for (const w of walls) { if (!w.o.parent) continue; const hide = w.n.dot(v2) > (opt.wallDot ?? .32); if (hide !== !!w.h) { w.h = hide; showWall(w, !hide) } }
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
  btn.style.cssText = 'display:none;position:fixed;right:10px;top:calc(env(safe-area-inset-top,0px) + 148px);z-index:60;min-width:58px;padding:7px 12px;border-radius:999px;border:2px solid #E6C27A;background:' + (opt.color ?? '#2F8F6E') + ';color:#fff;font:700 14px/1.2 system-ui,sans-serif;letter-spacing:.1em;box-shadow:0 3px 10px #0003';
  document.body.append(btn);
  btn.onclick = () => { if (mode === 'pano') { mode = 'follow'; btn.textContent = '全景' } else { mode = 'pano'; panoT0 = performance.now(); btn.textContent = '回人物' } };

  // ---------- 手動拖畫面 ----------
  let down = 0;
  canvas.addEventListener('pointerdown', () => { if (!room.wyCamActive) return; down++; if (intro) intro = null; if (mode !== 'pano') mode = 'manual' }, { passive: true });
  for (const ev of ['pointerup', 'pointercancel']) canvas.addEventListener(ev, () => { if (!room.wyCamActive) return; down = Math.max(0, down - 1); if (!down && mode === 'manual') manualT = performance.now() }, { passive: true });
  canvas.addEventListener('wheel', () => { if (!room.wyCamActive) return; if (intro) intro = null }, { passive: true });

  // ---------- 進館導覽 ----------
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const place = (tgt, th, dist) => { ctl.target.copy(tgt); cam.position.copy(tgt).addScaledVector(dirAt(th), dist); cam.lookAt(tgt) };

  room.wyCamEnter = () => {
    conf(); collectWalls(); collectHole(); collectLabels(); room.wyCamActive = true; btn.style.display = 'block'; btn.textContent = '全景';
    mode = 'follow'; down = 0; const goal = followGoal(new T.Vector3());
    intro = { t0: performance.now(), delay: opt.introDelay ?? .4, dur: opt.introSec ?? 1.8, goal };
    curTheta = theta + .7; place(pano.tgt, curTheta, pano.dist * 1.05);
    clearTimeout(room._wyCamT); room._wyCamT = setTimeout(() => { collectWalls(); collectHole(); collectLabels(); updWalls() }, 6500);
    const a = actorPos(); if (a) lastActor.copy(a);
  };
  room.wyCamLeave = () => { restoreLabels(); room.wyCamActive = false; btn.style.display = 'none'; HOLE.on.value = 0; mode = 'follow'; intro = null };

  const goal = new T.Vector3();
  room.wyCamTick = dt => {
    if (!room.wyCamActive) return;
    const a = actorPos();
    const moved = a && a.distanceToSquared(lastActor) > 1e-5; if (a) lastActor.copy(a);
    if (intro) {
      const x = Math.max(0, (performance.now() - intro.t0) / 1000 - intro.delay) / intro.dur, e = ease(Math.min(1, x));
      followGoal(intro.goal);
      curTheta = theta + .7 * (1 - e);
      goal.copy(pano.tgt).lerp(intro.goal, e);
      place(goal, curTheta, pano.dist * 1.05 + (D - pano.dist * 1.05) * e);
      if (x >= 1) intro = null;
      updWalls(); updHole(); updLabels(); return;
    }
    if (moved && mode !== 'follow') { mode = 'follow'; btn.textContent = '全景' }
    if (mode === 'manual' && !down && manualT && performance.now() - manualT > 700) mode = 'follow';
    const k = 1 - Math.exp(-dt / .15);
    let dist = cam.position.distanceTo(ctl.target);
    if (mode === 'pano') {
      const t = (performance.now() - panoT0) / 1000;
      curTheta += ((theta + pano.swing * Math.sin(t * 2 * Math.PI / pano.period)) - curTheta) * (1 - Math.exp(-dt / .5));
      ctl.target.lerp(pano.tgt, 1 - Math.exp(-dt / .45)); dist += (pano.dist - dist) * (1 - Math.exp(-dt / .45));
    } else {
      curTheta += (theta - curTheta) * (1 - Math.exp(-dt / .35));
      if (mode === 'follow') { followGoal(goal); ctl.target.lerp(goal, k) }
      else clampT(ctl.target);
      ctl.target.y = tgtY;
      if (mode === 'follow' && dist > pano.dist * .9) dist += (D - dist) * (1 - Math.exp(-dt / .45));
    }
    dist = T.MathUtils.clamp(dist, ctl.minDistance, ctl.maxDistance);
    cam.position.copy(ctl.target).addScaledVector(dirAt(curTheta), dist); cam.lookAt(ctl.target);
    updWalls(); updHole(); updLabels();
  };
}
