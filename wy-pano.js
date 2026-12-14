/* v700 三線（陳老闆 12-13）：館內全景投影——室內兩指往內捏＝以目前鏡頭位置看整間（水平約 160 度、Panini 投影：直線維持垂直、只有長橫線略弧）；
   放開或往外張開＝回平常畫面（0.3 秒過渡）。只在全景期間做離屏渲染（4 面：前、左、右、下，各 90 度）＋一個全螢幕對應 pass；關掉立即 dispose。
   背景 0%：開啟時先低解析度渲染一次讀回透明度，找「上緣停在牆頂」的最高位置；過渡途中任何一點落到背景就改取全景那一點。
   第一次進館教學：店員對話框關掉後 8 秒內沒捏，畫面中央白手套（同扭蛋 GLOVE）示範兩指捏一次後消失（每館一次，localStorage）。 */
const GLOVE = `<svg class="gl" viewBox="0 0 80 90" aria-hidden="true"><g stroke="#C99A45" stroke-width="3.2" stroke-linejoin="round" fill="#fff"><path d="M58 40c0-4 3-6.5 6.5-6.5S71 36 71 40v12"/><path d="M46 37c0-4 3-6.5 6.5-6.5S59 33 59 37v8"/><path d="M34 35c0-4 3-6.5 6.5-6.5S47 31 47 35v8"/><rect x="18" y="4" width="15" height="42" rx="7.5"/><path d="M14 46c0-5 3.5-8 8-8h42c5 0 8 4 8 9v8c0 12-8 20-20 20H32c-11 0-18-8-18-18z"/><path d="M14 52c-6-2-10 1-10 6 0 4 3 7 8 8l6 1"/></g></svg>`;
export function setupPano(T, { renderer, getRoom, canvas }) {
  const R0 = renderer.render.bind(renderer);
  const S = { t: 0, tg: 0, on: false, rt: null, rtL: null, N: 0, Yc: 0, Xm: 0, fm: 80, last: 0, ms: 0, frames: 0, mem: 0, force: null };
  const cam90 = new T.PerspectiveCamera(90, 1, .05, 3000);
  const qY = new T.Quaternion(), qYi = new T.Quaternion(), V = new T.Vector3(), UP = new T.Vector3(0, 1, 0);
  /* 四面（本地座標：-Z 前、-X 左、+X 右、-Y 下）：看向、上方 */
  const BA = 1.6;   /* 18:5x 主線：直式手機上全景做成中間一條寬畫面（寬高比 1.6），上下用館內牆色當邊框 */
  const FACES = [[[0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 1, 0]], [[1, 0, 0], [0, 1, 0]], [[0, -1, 0], [0, 0, -1]], [[0, 0, 1], [0, 1, 0]]];
  const mat = new T.ShaderMaterial({
    uniforms: { uPP: { value: 0 }, tA: { value: null }, uN: { value: 1 }, uT: { value: 0 }, uXm: { value: 1 }, uYc: { value: 0 }, uAsp: { value: 1 }, uBA: { value: 1.6 }, uFr: { value: new T.Color(0) }, uTanH: { value: .5 }, uCR: { value: new T.Matrix3() }, uBg: { value: new T.Color(0) } },
    vertexShader: 'varying vec2 vS;void main(){vS=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 vS;uniform sampler2D tA;uniform float uN,uT,uXm,uYc,uAsp,uTanH,uPP,uBA;uniform vec3 uFr;uniform mat3 uCR;uniform vec3 uBg;
vec4 smp(vec3 d){vec3 a=abs(d);float f;vec2 uv;
 if(d.z<0.&&a.z>=a.x&&a.z>=-d.y){f=0.;uv=vec2(d.x,d.y)/a.z;}
 else if(-d.y>=a.x&&-d.y>=a.z){f=3.;uv=vec2(d.x,-d.z)/a.y;}
 else if(d.z>0.&&a.z>=a.x){f=4.;uv=vec2(-d.x,d.y)/a.z;}
 else if(d.x<0.){f=1.;uv=vec2(-d.z,d.y)/a.x;}
 else{f=2.;uv=vec2(d.z,d.y)/a.x;}
 uv=clamp(uv*.5+.5,.5/uN,1.-.5/uN);return texture2D(tA,vec2((f+uv.x)*.2,uv.y));}
void main(){float vy=vS.y*uBA/uAsp;float X=vS.x*uXm,Y=uYc+vy*uXm/uBA;bool fr=abs(vy)>1.;float ph=2.*atan(X*.5),Sc=2./(1.+cos(ph));vec3 dp=normalize(vec3(sin(ph),Y/Sc,-cos(ph)));float cp=cos(uPP),sp=sin(uPP);dp=vec3(dp.x,dp.y*cp+dp.z*sp,-dp.y*sp+dp.z*cp);
 vec3 dq=normalize(uCR*vec3(vS.x*uTanH*uAsp,vS.y*uTanH,-1.));vec3 d=normalize(mix(dq,dp,uT));vec4 c=smp(d);if(c.a<.02)c=smp(dp);
 vec3 col=c.rgb+uBg*(1.-c.a);if(fr){float e=smoothstep(1.,1.012,abs(vy));col=mix(col,uFr,uT*e);}
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`, depthTest: false, depthWrite: false });
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), mat); quad.frustumCulled = false; const qs = new T.Scene(); qs.add(quad); const qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const mkRT = N => { const r = new T.WebGLRenderTarget(5 * N, N, { depthBuffer: true, stencilBuffer: false }); r.texture.colorSpace = T.SRGBColorSpace; r.texture.generateMipmaps = false; r.texture.minFilter = T.LinearFilter; return r };
  const free = () => { if (S.rt) { S.rt.dispose(); S.rt = null } if (S.rtL) { S.rtL.dispose(); S.rtL = null } };
  const drawFaces = (rt, N, sc, cam, sent) => {
    const pr = renderer.getRenderTarget(), bg = sc.background, cc = renderer.getClearColor(new T.Color()), ca = renderer.getClearAlpha(), as = renderer.autoClear, sci = renderer.getScissorTest();
    sc.background = null; if (sent) renderer.setClearColor(0xff00ff, 1); else renderer.setClearColor(0, 0); renderer.autoClear = false; renderer.setRenderTarget(rt); renderer.setScissorTest(false); renderer.clear(true, true, false); renderer.setScissorTest(true);
    cam90.near = cam.near; cam90.far = cam.far; cam90.updateProjectionMatrix(); cam.getWorldPosition(cam90.position); if (S.eye) cam90.position.copy(S.eye); /* 17:5x 主線：全景用自己的視點（鏡頭正下方、降到牆內高度），不用高空鏡頭位置 */
    for (let i = 0; i < 5; i++) { const [f, u] = FACES[i]; rt.viewport.set(i * N, 0, N, N); rt.scissor.set(i * N, 0, N, N); cam90.up.set(...u).applyQuaternion(qY); V.set(...f).applyQuaternion(qY).add(cam90.position); cam90.lookAt(V); cam90.updateMatrixWorld(); renderer.setRenderTarget(rt); R0(sc, cam90) }
    rt.viewport.set(0, 0, 5 * N, N); rt.scissor.set(0, 0, 5 * N, N); renderer.setScissorTest(sci); sc.background = bg; renderer.setClearColor(cc, ca); renderer.autoClear = as; renderer.setRenderTarget(pr);
  };
  const yawOf = cam => { cam.getWorldDirection(V); return Math.atan2(-V.x, -V.z) };
  /* 開啟時：低解析度讀回透明度，找上緣停在牆頂（背景 0%）的最高位置 Yc */
  /* 17:5x 主線接手（三線版本右牆捏小被拉成條紋）：根因＝全景沿用高空鏡頭位置（約 21 米、高於側牆 9.5 米），為了背景 0% 只能幾乎垂直往下看，畫面落在「下」那一面的邊緣被拉成條紋，水平也最多只到 80 度。
     改法：全景視點用鏡頭的水平位置、高度往下找；先求水平最寬（160→100 度），同寬度下取最高的視點、俯角最小，上緣推到牆頂；每個候選都實際渲染低解析度確認背景 0%。 */
  /* 18:5x 主線重寫：視點＝人物前方 1.2 米（不拍到自己頭）、高度 2.5–5 米（低於牆頂、俯角小→無條紋）；
     只渲染 4 個高度的低解析度試算，逐步收窄水平視角直到背景 0%，不卡。 */
  const fit = (sc, cam) => {
    const N = 96, asp = BA; const cp = cam.getWorldPosition(new T.Vector3());
    const R = getRoom(), tg = R && R.room && R.room.wyActorPos && R.room.wyActorPos(); const base = tg ? new T.Vector3(tg.x, 0, tg.z) : new T.Vector3(cp.x, 0, cp.z);
    const fx = -Math.sin(S.yaw), fz = -Math.cos(S.yaw); const ex = base.x + fx * 1.2, ez = base.z + fz * 1.2;
    const mkA = h => { S.eye = new T.Vector3(ex, h, ez); S.rtL = mkRT(N); drawFaces(S.rtL, N, sc, cam, 1); const px = new Uint8Array(5 * N * N * 4); renderer.readRenderTargetPixels(S.rtL, 0, 0, 5 * N, N, px); S.rtL.dispose(); S.rtL = null;
      return d => { const a = [Math.abs(d[0]), Math.abs(d[1]), Math.abs(d[2])]; let f, u, v; if (d[2] < 0 && a[2] >= a[0] && a[2] >= -d[1]) { f = 0; u = d[0] / a[2]; v = d[1] / a[2] } else if (-d[1] >= a[0] && -d[1] >= a[2]) { f = 3; u = d[0] / a[1]; v = -d[2] / a[1] } else if (d[2] > 0 && a[2] >= a[0]) { f = 4; u = -d[0] / a[2]; v = d[1] / a[2] } else if (d[0] < 0) { f = 1; u = -d[2] / a[0]; v = d[1] / a[0] } else { f = 2; u = d[2] / a[0]; v = d[1] / a[0] }
        const x = Math.min(N - 1, Math.max(0, Math.floor((u * .5 + .5) * N))), y = Math.min(N - 1, Math.max(0, Math.floor((v * .5 + .5) * N))); const k = 4 * (y * 5 * N + f * N + x); return px[k] > 250 && px[k + 1] < 5 && px[k + 2] > 250 ? 0 : 255 } };
    const ok = (A, fm, pp, Yc, g) => { const Xm = 2 * Math.tan(fm * Math.PI / 360), c = Math.cos(pp), s2 = Math.sin(pp); const J = 2 * g, I = (4 * g) / 3 | 0; for (let j = 0; j <= J; j++) { const sy = 1 - 2 * j / J; for (let i = 0; i <= I; i++) { const X = (-1 + 2 * i / I) * Xm, Y = Yc + sy * Xm / asp, ph = 2 * Math.atan(X / 2), Sc = 2 / (1 + Math.cos(ph)); const x = Math.sin(ph), y = Y / Sc, z = -Math.cos(ph); if (A([x, y * c + z * s2, -y * s2 + z * c]) < 250) return false } } return true };
    const H = [8, 6.5, 5, 3.6]; const Xm0 = fm => 2 * Math.tan(fm * Math.PI / 360); const As = H.map(mkA);
    for (let fm = 160; fm >= 60; fm -= 10) for (let hi = 0; hi < H.length; hi++) { const pp = 0, A = As[hi]; let Yc = null; for (let y = 1.2; y >= -1.5; y -= .05) if (ok(A, fm, pp, y, 12)) { Yc = y; break } if (Yc === null) { for (const y of [-1.6,-1.8,-2]) if (ok(A, fm, pp, y, 12)) { Yc = y; break } } if (Yc === null || !ok(A, fm, pp, Yc, 30)) { let f = false; if (Yc !== null) for (let k = 1; k <= 10; k++) if (ok(A, fm, pp, Yc - .02 * k, 30)) { Yc -= .02 * k; f = true; break } if (!f) continue } if (Yc + Xm0(fm) / BA < .25) continue; S.eye = new T.Vector3(ex, H[hi], ez); S.fm = fm; S.pp = pp; S.Xm = 2 * Math.tan(fm * Math.PI / 360); S.Yc = Yc; S.eyeH = H[hi]; return true }
    S.eye = null; S.fm = 40; S.pp = 0; S.Xm = 2 * Math.tan(20 * Math.PI / 180); S.Yc = 0; return false;
  };
  const panoRender = (sc, cam) => {
    const t0 = performance.now(); const yaw = S.yaw; qY.setFromAxisAngle(UP, yaw); qYi.copy(qY).invert();
    const W = renderer.domElement.width, H = renderer.domElement.height;
    const N = Math.min(1024, Math.max(256, Math.round(W * .62 / 8) * 8)); if (!S.rt || S.N !== N) { if (S.rt) S.rt.dispose(); S.rt = mkRT(N); S.N = N; S.mem = 5 * N * N * (4 + 4) }
    drawFaces(S.rt, N, sc, cam);
    const u = mat.uniforms; u.tA.value = S.rt.texture; u.uN.value = N; u.uT.value = S.t * S.t * (3 - 2 * S.t); u.uXm.value = S.Xm; u.uYc.value = S.Yc; u.uPP.value = S.pp; u.uAsp.value = W / H; u.uBA.value = BA; u.uFr.value.set(0xF3E3CC).convertSRGBToLinear(); u.uTanH.value = Math.tan(cam.fov * Math.PI / 360);
    const m4 = new T.Matrix4().makeRotationFromQuaternion(qYi).multiply(new T.Matrix4().extractRotation(cam.matrixWorld)); u.uCR.value.setFromMatrix4(m4);
    u.uBg.value.copy(sc.background && sc.background.isColor ? sc.background : new T.Color(0)).convertSRGBToLinear();
    R0(qs, qc); S.ms = performance.now() - t0; S.frames++;
  };
  renderer.render = (sc, cam) => {
    const R = S.t > 0 || S.tg > 0 ? getRoom() : null;
    const now = performance.now(), dt = Math.min(.1, (now - (S.last || now)) / 1000); S.last = now;
    if (S.force == null) { S.t += Math.sign(S.tg - S.t) * Math.min(Math.abs(S.tg - S.t), dt / .3) } else S.t = S.force;
    if (!R || sc !== R.scene || cam !== R.camera || S.t <= 0) { if (S.t <= 0 && S.tg <= 0 && S.rt) free(); if (!R && S.tg) { S.tg = 0; S.t = 0; free() } return R0(sc, cam) }
    if (S.fitReq) { S.fitReq = 0; cam.updateMatrixWorld(); S.yaw = yawOf(cam); qY.setFromAxisAngle(UP, S.yaw); try { fit(sc, cam) } catch (e) { console.error('pano fit', e) } }
    return panoRender(sc, cam);
  };
  const on = () => { if (S.tg === 1 || !getRoom()) return; S.tg = 1; S.fitReq = 1; S.on = true; hintDone(true) };
  const off = () => { S.tg = 0; S.on = false };

  /* ---------- 手勢：兩指往內捏＝全景；放開或往外張開＝回平常 ---------- */
  const P = new Map(); let d0 = 0;
  const dist = () => { const a = [...P.values()]; return Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) };
  const dn = e => { if (e.pointerType === 'mouse') return; P.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (P.size === 2) d0 = dist() };
  const mv = e => { const p = P.get(e.pointerId); if (!p) return; p.x = e.clientX; p.y = e.clientY; if (P.size !== 2 || !d0) return; const r = dist() / d0; if (!S.on && r < .82 && getRoom()) on(); else if (S.on && r > 1.05) off() };
  const up = e => { if (!P.delete(e.pointerId)) return; if (P.size < 2) { d0 = 0; if (S.on) off() } };
  canvas.addEventListener('pointerdown', dn, { passive: true }); window.addEventListener('pointermove', mv, { passive: true }); for (const ev of ['pointerup', 'pointercancel']) window.addEventListener(ev, up, { passive: true });

  /* ---------- 第一次進館教學：白手套兩指捏 ---------- */
  const st = document.createElement('style'); st.textContent = '#wyPanoHint{position:fixed;left:50%;top:50%;width:0;height:0;z-index:70;pointer-events:none}#wyPanoHint .gl{position:absolute;width:52px;height:58px;overflow:visible;filter:drop-shadow(0 3px 2px rgba(20,30,60,.3))}'; document.head.append(st);
  let hint = null, hintT = 0, seen = false, roomKey = null, armT = 0;
  const keyOf = () => { const r = getRoom(); if (!r) return null; const L = window.__wyRooms || []; const i = L.indexOf(r.room); return 'wyPanoHint_' + (i >= 0 ? i : (r.room && r.room.name) || 'x') };
  const showHint = () => {
    if (hint) return; hint = document.createElement('div'); hint.id = 'wyPanoHint'; hint.innerHTML = GLOVE + GLOVE; document.body.append(hint);
    const [a, b] = hint.querySelectorAll('.gl'); const K = s => [{ transform: `translate(${-26 + s * 58}px,${-29 - 50}px) rotate(${s * 35}deg)`, opacity: 0 }, { transform: `translate(${-26 + s * 58}px,${-29 - 50}px) rotate(${s * 35}deg)`, opacity: 1, offset: .15 }, { transform: `translate(${-26 + s * 58}px,${-29 - 50}px) rotate(${s * 35}deg)`, opacity: 1, offset: .3 }, { transform: `translate(${-26 + s * 16}px,${-29 - 50}px) rotate(${s * 35}deg) scale(.95)`, opacity: 1, offset: .7 }, { transform: `translate(${-26 + s * 16}px,${-29 - 50}px) rotate(${s * 35}deg) scale(.95)`, opacity: 0 }];
    const o = { duration: 2000, easing: 'ease-in-out', fill: 'both' }; const A1 = a.animate(K(-1), o), A2 = b.animate(K(1), o); b.style.transform = 'scaleX(-1)'; S.hintAnims = [A1, A2]; A1.onfinish = () => hintDone(false);
  };
  const hintDone = () => { if (hint) { hint.remove(); hint = null; S.hintAnims = null } if (roomKey) try { localStorage.setItem(roomKey, '1') } catch (e) { } armT = 0 };
  const talkOpen = () => { for (const e of document.querySelectorAll('div,p,span')) { if (e.children.length > 3) continue; const t = e.textContent || ''; if (t.includes('兩指拉遠看整間') && e.offsetParent) return true } return false };
  const iv = setInterval(() => { const k = keyOf(); if (k !== roomKey) { roomKey = k; seen = false; armT = 0; if (!k) { hintDone(); return } }
    if (!k || hint || S.on) return; let done = false; try { done = !!localStorage.getItem(k) } catch (e) { } if (done) return;
    const open = talkOpen(); if (open) { seen = true; armT = 0; return } if (!armT) armT = performance.now() + (seen ? 8000 : 12000); else if (performance.now() > armT) showHint() }, 400);

  const api = { S, on, off, setT: t => { if (t === null) { S.force = null; return } if (S.tg !== 1) { S.tg = 1; S.fitReq = 1 } S.force = t }, refit: () => { S.fitReq = 1 }, showHint, hintSeek: ms => { if (!hint) showHint(); for (const A of S.hintAnims || []) { A.pause(); A.currentTime = ms } }, hintDone,
    info: () => ({ eyeH: +(S.eyeH || 0).toFixed(2), pp: +((S.pp || 0) * 180 / Math.PI).toFixed(1), t: S.t, N: S.N, memMB: +(S.mem / 1048576).toFixed(1), ms: +S.ms.toFixed(2), fm: S.fm, Yc: +S.Yc.toFixed(3), Xm: +S.Xm.toFixed(3), frames: S.frames, tex: renderer.info.memory.textures }),
    dispose: () => { clearInterval(iv); renderer.render = R0; free(); mat.dispose(); quad.geometry.dispose(); canvas.removeEventListener('pointerdown', dn); window.removeEventListener('pointermove', mv); for (const ev of ['pointerup', 'pointercancel']) window.removeEventListener(ev, up); hintDone(); st.remove() } };
  window.__wyPano = api; return api;
}
