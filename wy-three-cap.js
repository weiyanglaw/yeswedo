// v535 魔法律記憶體：貼圖上傳到顯示卡時，超過 512 的自動縮到 512（陳老闆 12-01 22:28 看過對照圖同意；手機畫面寬只有 540 點，看不出差別）
// v536 再加：一模一樣的形狀與材質合併成一份（wy-mg-slim.js），畫面不變
// 只改裡面的做法，不改任何場景的設計；陰影不受影響
export * from './wy-three-base.js?v=556';
import { WebGLRenderer as R0, ShaderChunk as SC0, SHARED, PARENT, Color, SRGBColorSpace, NoToneMapping, PCFShadowMap, CanvasTexture as CT0 } from './wy-three-base.js?v=556';
try { if (window.__ZQ) SC0.logdepthbuf_fragment += '\n gl_FragDepth = floor(gl_FragCoord.z * ' + window.__ZQ + '.0) / ' + window.__ZQ + '.0;' } catch (e) { } /* 測試用：模擬手機較低的深度精度 */
import { slim, watch, setInRender } from './wy-mg-slim.js?v=556';
import * as IN from './wy-mg-inst.js?v=556';
/* v556 B：共用島上畫布時，這一頁本身要透明，底下島上那張畫布畫出來的場景才看得到 */
if (SHARED) { try { const st = document.createElement('style'); st.textContent = 'html,body{background:transparent!important}'; (document.head || document.documentElement).appendChild(st) } catch (e) { } }
// v538 玻璃：手機上「透光折射」要把整個場景多畫一遍，改成一般半透明（玻璃一樣透亮，只是後面不再扭曲）
const GL = new WeakSet();
function glass(sc) { sc.traverse(o => { const m = o.isMesh && (o.__m || o.material); if (!m || Array.isArray(m) || GL.has(m) || !(m.transmission > 0)) return; GL.add(m); const t = m.transmission; m.transmission = 0; m.transparent = true; m.opacity = Math.min(m.opacity, Math.max(.35, 1 - .5 * t)); m.depthWrite = false; m.needsUpdate = true }) }
// v538 換場：網址帶 hold=1 時，場景先在背後準備好、時間停住；外面說可以了才開始走（不會還沒看到就先跑掉）
// 手機慢的那一格，時間最多只算 1/20 秒，動畫不會突然跳一大段
try { if (new URLSearchParams(location.search).get('hold') === '1') { window.__wyHold = true; window.__wyPre = true; window.__wyInstAt = window.__wyInstAt || [2, 4, 1e9, 1e9]; window.__wyInstPer = window.__wyInstPer || 1e9 } } catch (e) { }
if (!window.__wySmooth) { window.__wySmooth = 1; try { const P = performance, pn = P.now.bind(P); window.__wyPN = pn; let lr = pn(), v = lr; P.now = function () { const r = pn(), d = r - lr; lr = r; if (!window.__wyHold) v += d > 50 ? 50 : d; return v } } catch (e) { } }
// v538 暖機：還沒開始前，把場景裡所有東西的畫法先準備好、所有圖片先送進顯示卡（鏡頭轉到新地方時不會停一下）
// v538 進場前，圖片分批送進顯示卡（每一格最多花 20 毫秒），送完才開始，進場後第一格不會停很久
const UQ = { q: null, done: false };
function upStep(r, sc) { if (UQ.done) return; const pn = window.__wyPN || (() => Date.now()); if (!UQ.q) { UQ.q = []; const seen = new Set(); sc.traverse(o => { if (o.layers && o.layers.mask === 0) return; const ms = [].concat((o.__m !== undefined ? o.__m : o.material) || []); for (const m of ms) { if (!m) continue; for (const k in m) { const t = m[k]; if (t && t.isTexture && !seen.has(t) && !t.isRenderTargetTexture && !t.isDataArrayTexture) { seen.add(t); UQ.q.push(t) } } } }); TM.up0 = pn() } const t0 = pn(); while (UQ.q.length && pn() - t0 < 20) { const t = UQ.q.shift(); try { r.initTexture(t) } catch (e) { } } if (!UQ.q.length) { UQ.done = true; window.__wyUpDone = true; TM.up = Math.round(pn() - TM.up0) } }
const TM = window.__wyT = { start: (window.__wyPN || (() => Date.now()))() };
function warm(r, sc, cam) { const t0 = performance.now(); window.__wyWarmDone = false; const pn = window.__wyPN || (() => Date.now()); const t1 = pn(); const fin = () => { window.__wyWarmDone = true; TM.warm = Math.round(pn() - t1); TM.ready = Math.round(pn() - TM.start) }; const HV = []; try { sc.traverse(o => { if (o !== sc && o.visible === false && o.layers && o.layers.mask !== 0) { o.visible = true; HV.push(o) } }) } catch (e) { } /* 12-02：等一下才出現的東西也先準備好畫法（原本出現的那一下手機要現做，會頓一下） */ const fin2 = () => { HV.forEach(o => { o.visible = false }); fin() }; try { setInRender(true); let p; try { p = r.compileAsync ? r.compileAsync(sc, cam) : null } finally { setInRender(false) } if (p && p.then) p.then(fin2, fin2); else fin2() } catch (e) { fin2() } } /* 背後慢慢準備畫法（不卡住畫面），準備不完也最多等 2 秒 */
// v538 自動調解析度：手機跑不動時（每格超過 1/35 秒），畫面解析度自動降一點點（最多降到 6 成），跑得動再慢慢調回去
const AD = { n: 0, t: 0, last: 0, base: 0 };
function adapt(r) { const pn = window.__wyPN || (() => Date.now()); const now = pn(); if (window.__wyAdapt !== 1) return; /* 12-02：降解析度會讓細線一閃一閃，先關掉 */ if (!AD.base) AD.base = r.getPixelRatio(); if (AD.last) { const d = now - AD.last; if (d < 250) { AD.t += d; AD.n++ } } AD.last = now; if (AD.n < 30) return; const avg = AD.t / AD.n; AD.n = 0; AD.t = 0; const pr = r.getPixelRatio(); let np = pr; if (avg > 28.5 && pr > AD.base * .6) np = Math.max(AD.base * .6, pr * .85); else if (avg < 15 && pr < AD.base) np = Math.min(AD.base, pr * 1.08); if (Math.abs(np - pr) > .01) { r.setPixelRatio(np); window.__wyPR = np } }
function wrapRender(R, r0) {
  window.__wyR = R; const N = new WeakMap();
  R.render = (sc, cam) => {
      if (window.__wyHold && sc && sc.isScene && (N.get(sc) || 0) > ((window.__wyInstAt || [0, 10])[1] + 2)) { try { upStep(R, sc) } catch (e) { UQ.done = true; window.__wyUpDone = true } return } /* 準備好了就先不畫，等外面說開始；這段時間把圖片分批送進顯示卡 */
      if (!window.__wyHold && TM.rel == null && TM.ready != null) { TM.rel = (window.__wyPN || (() => Date.now()))() }
      if (sc && sc.isScene && window.__wySlim !== 0) {
        const n = (N.get(sc) || 0) + 1; N.set(sc, n);
        if (n === 3 || (!window.__wyPre && (n === 90 || n === 400))) { /* v538：先在背後準備好的，整理只做一次（開始後不再中途整理，避免卡一下） */ try { const ts = (window.__wyPN || (() => Date.now()))(); if (n === 3) TM.f3 = Math.round(ts - TM.start); const r = slim(sc); if (n === 3) TM.slim = Math.round((window.__wyPN || (() => Date.now()))() - ts); const a = window.__wySlimInfo; window.__wySlimInfo = a ? { nm: a.nm + r.nm, ng: a.ng + r.ng, uniqM: r.uniqM, uniqG: r.uniqG, ms: a.ms + r.ms } : r } catch (e) { console.warn('slim', e) } }
        else if (n > 3) { try { watch() } catch (e) { } }
      }
      if (sc && sc.isScene && window.__wyGlass !== 0 && !sc.__wyGlass) { sc.__wyGlass = 1; } if (sc && sc.isScene && window.__wyGlass !== 0) { const n = N.get(sc) || 0; if (n <= 3 || n % 30 === 0) glass(sc) }
      if (sc && sc.isScene && window.__wyInst !== 0) { const n = N.get(sc) || 0, IA = window.__wyInstAt || [100, 130, 410, 440]; try { if (cam) { cam.updateMatrixWorld(); IN.setCam(cam) } const per = window.__wyInstPer || 300; if (n === IA[0] || n === IA[2] || (n > IA[3] && n % per === 0)) IN.mark(sc); else if (n === IA[1] || n === IA[3] || (n > IA[3] && n % per === 30)) { const tb = (window.__wyPN || (() => Date.now()))(); const r = IN.build(sc); TM.build = Math.round((window.__wyPN || (() => Date.now()))() - tb); const a = window.__wyInstInfo; window.__wyInstInfo = a ? { n: a.n + r.n, groups: a.groups + r.groups, ms: a.ms + r.ms } : r; if (window.__wyPre && cam) { try { warm(R, sc, cam) } catch (e) { } } } if (n > IA[1]) IN.check(sc) } catch (e) { console.warn('inst', e) } }
      if (sc && sc.isScene) { window.__wySc = sc; window.__wyCam = cam }
      if (sc && sc.isScene && !window.__wyHold) adapt(R);
      const pnx = window.__wyPN || (() => Date.now()); const fr0 = TM.rel != null && TM.first == null ? pnx() : 0;
      setInRender(true); try { return r0(sc, cam) } finally { setInRender(false); if (fr0) { TM.first = Math.round(pnx() - fr0) } }
    };
}
/* v556 B：在主網站裡時，不另開一張畫布，直接畫在島上那張畫布上（遊戲公司的做法：同一個畫面換場景）。
   這一頁自己的設定（色調、陰影、清除顏色、遠近算法）只在輪到這一頁畫的時候套上；沒輪到時只在背後準備，不會畫出來 */
function sharedRenderer(o) {
  const M = PARENT.__wyMain.renderer; /* 知識島的圖片跟原本一樣最大 512；只在畫知識島時用，島上的圖片清晰度不受影響 */ const TC = Math.min(PARENT.__wyMainMT || (PARENT.__wyMainMT = M.capabilities.maxTextureSize), window.__wyTexCap || 512); const LOG = !!(o && o.logarithmicDepthBuffer);
  const st = { tm: NoToneMapping, tx: 1, cs: SRGBColorSpace, pr: 1, w: 300, h: 150, ac: true, cc: new Color(0), ca: (o && o.alpha) ? 0 : 1 };
  const dom = document.createElement('canvas'); dom.width = 1; dom.height = 1; dom.style.background = 'transparent'; dom.style.display = 'block';
  const sm = { enabled: false, type: PCFShadowMap, autoUpdate: true, needsUpdate: false };
  const active = () => { try { return PARENT.__wyMgActive === window } catch (e) { return false } };
  const LD = new WeakSet();
  const ld1 = m => { if (!m || LD.has(m)) return; LD.add(m); if (m.isRawShaderMaterial) return; if (!m.defines) m.defines = {}; m.defines.USE_LOGDEPTHBUF = ''; m.needsUpdate = true };
  const ldv = x => { const ms = x.material; if (!ms) return; if (Array.isArray(ms)) { for (let i = 0; i < ms.length; i++) ld1(ms[i]) } else ld1(ms) };
  const logd = sc => { if (!LOG || !sc || !sc.traverse) return; sc.traverse(ldv) };
  const apply = sc => { M.autoClear = st.ac; M.toneMapping = st.tm; M.toneMappingExposure = st.tx; M.outputColorSpace = st.cs; M.shadowMap.enabled = sm.enabled; M.shadowMap.type = sm.type; M.shadowMap.autoUpdate = sm.autoUpdate; if (sm.needsUpdate) { M.shadowMap.needsUpdate = true; sm.needsUpdate = false } M.setClearColor(st.cc, st.ca); M.capabilities.logarithmicDepthBuffer = LOG; M.capabilities.maxTextureSize = TC; logd(sc); if (active()) { try { PARENT.__wyMgFit && PARENT.__wyMgFit(window, st) } catch (e) { } } };
  /* 還沒輪到這一頁畫時（背後準備、島上還在畫），借用島上畫布的設定後要馬上還原，島上的顏色、陰影才不會被改到 */
  const _c = new Color();
  const keep = () => ({ ac: M.autoClear, tm: M.toneMapping, tx: M.toneMappingExposure, cs: M.outputColorSpace, se: M.shadowMap.enabled, sty: M.shadowMap.type, sau: M.shadowMap.autoUpdate, cc: M.getClearColor(_c).getHex(), ca: M.getClearAlpha(), ld: M.capabilities.logarithmicDepthBuffer, mt: M.capabilities.maxTextureSize });
  const back = k => { if (!k) return; M.autoClear = k.ac; M.toneMapping = k.tm; M.toneMappingExposure = k.tx; M.outputColorSpace = k.cs; M.shadowMap.enabled = k.se; M.shadowMap.type = k.sty; M.shadowMap.autoUpdate = k.sau; M.setClearColor(k.cc, k.ca); M.capabilities.logarithmicDepthBuffer = k.ld; M.capabilities.maxTextureSize = k.mt };
  let rtS = null, lastSc = null, lastCam = null;
  /* 換頁時要拍目前畫面：有些頁面只在被推動時才畫，這裡用最後一次的場景補畫一張 */
  window.__wySnapNow = () => { if (lastSc && lastCam && active()) F.render(lastSc, lastCam) };
  /* 這一頁第一次送進顯示卡的東西（形狀、材質、圖片、離屏圖）都記在這一頁名下，關掉這一頁時一次全部清掉，不會留在島上的畫布裡 */
  const own = fn => { const pv = PARENT.__wyMgOwner; PARENT.__wyMgOwner = window; try { return fn() } finally { PARENT.__wyMgOwner = pv } };
  const F = {
    isWebGLRenderer: true, domElement: dom, shadowMap: sm, __wyShared: true,
    get capabilities() { return M.capabilities }, get extensions() { return M.extensions }, get info() { return M.info }, get properties() { return M.properties }, get renderLists() { return M.renderLists }, get state() { return M.state }, get xr() { return M.xr },
    get toneMapping() { return st.tm }, set toneMapping(v) { st.tm = v }, get toneMappingExposure() { return st.tx }, set toneMappingExposure(v) { st.tx = v }, get outputColorSpace() { return st.cs }, set outputColorSpace(v) { st.cs = v },
    get autoClear() { return st.ac }, set autoClear(v) { st.ac = v; if (active() || rtS) M.autoClear = v }, sortObjects: true,
    setPixelRatio(v) { st.pr = v }, getPixelRatio() { return st.pr },
    setSize(w, h, u) { st.w = w; st.h = h; if (u !== false) { dom.style.width = w + 'px'; dom.style.height = h + 'px' } },
    getSize(t) { return t.set(st.w, st.h) }, getDrawingBufferSize(t) { return t.set(st.w * st.pr, st.h * st.pr) },
    setClearColor(c, a) { st.cc.set(c); if (a !== undefined) st.ca = a }, getClearColor(t) { return t.copy(st.cc) }, setClearAlpha(a) { st.ca = a }, getClearAlpha() { return st.ca },
    clear(a, b, c) { if (active() || rtS) { apply(null); M.clear(a, b, c) } }, clearColor() { if (active() || rtS) M.clearColor() }, clearDepth() { if (active() || rtS) M.clearDepth() },
    setRenderTarget(rt, a, b) { if (active()) { M.setRenderTarget(rt, a, b); return }
      /* 還沒輪到這一頁時：畫到自己的離屏圖（例如環境光貼圖）照樣可以做，做完馬上把島上的設定還回去 */
      if (rt) { if (!rtS) rtS = { t: M.getRenderTarget(), f: M.getActiveCubeFace(), m: M.getActiveMipmapLevel(), k: keep() }; M.setRenderTarget(rt, a, b) }
      else if (rtS) { const q = rtS; rtS = null; M.setRenderTarget(q.t, q.f, q.m); back(q.k) } },
    getRenderTarget() { return active() || rtS ? M.getRenderTarget() : null },
    getActiveCubeFace() { return M.getActiveCubeFace() }, getActiveMipmapLevel() { return M.getActiveMipmapLevel() },
    setViewport(...a) { if (active() || rtS) M.setViewport(...a) }, getViewport(t) { return M.getViewport(t) }, getCurrentViewport(t) { return M.getCurrentViewport(t) },
    setScissor(...a) { if (active() || rtS) M.setScissor(...a) }, getScissor(t) { return M.getScissor(t) }, setScissorTest(v) { if (active() || rtS) M.setScissorTest(v) }, getScissorTest() { return M.getScissorTest() },
    readRenderTargetPixels(...a) { return M.readRenderTargetPixels(...a) },
    initTexture(t) { const k = keep(); try { M.capabilities.maxTextureSize = TC; return M.initTexture(t) } finally { back(k) } }, getContext() { return M.getContext() },
    compile(sc, cam, tg) { const k = active() ? null : keep(); try { apply(sc); return M.compile(sc, cam, tg) } finally { back(k) } },
    compileAsync(sc, cam, tg) { const k = active() ? null : keep(); try { apply(sc); return M.compileAsync ? M.compileAsync(sc, cam, tg) : Promise.resolve(M.compile(sc, cam, tg)) } finally { back(k) } },
    dispose() { }, forceContextLoss() { }, setAnimationLoop(cb) { let on = true; const lp = t => { if (!on) return; cb && cb(t); requestAnimationFrame(lp) }; if (cb) requestAnimationFrame(lp); else on = false },
    render(sc, cam) { if (!active() && rtS) { apply(sc); return M.render(sc, cam) } if (!active()) { if (sc && sc.isScene) { const k = keep(); try { apply(sc); M.compile(sc, cam) } catch (e) { } finally { back(k) } } return } apply(sc); lastSc = sc; lastCam = cam; if (!F.__bc) { F.__bc = 1; try { const R = M; PARENT.__wyBC && PARENT.__wyBC('first draw pr' + R.getPixelRatio().toFixed(2) + ' ' + R.domElement.width + 'x' + R.domElement.height) } catch (e) { } } const out = M.render(sc, cam); if (!M.getRenderTarget()) { const q = PARENT.__wyMgSnapReq; if (q) { try { q(M.domElement) } catch (e) { } } } return out }
  };
  for (const k of ['render', 'compile', 'compileAsync', 'setRenderTarget', 'initTexture', 'clear', 'clearColor', 'clearDepth', 'readRenderTargetPixels']) { const f0 = F[k]; F[k] = function (...a) { return own(() => f0.apply(F, a)) } }
  const r0 = F.render.bind(F); wrapRender(F, r0);
  return new Proxy(F, { get(t, k) { if (k in t) return t[k]; const v = M[k]; return typeof v === 'function' ? v.bind(M) : v }, set(t, k, v) { t[k] = v; return true } });
}
export class WebGLRenderer extends R0 {
  constructor(o) {
    if (SHARED) return sharedRenderer(o);
    /* v538：手機上「對數深度」會讓每個點都多算一次、還容易一閃一閃；這些場景遠近範圍不大，用一般深度就夠準 */
    /* 12-02 陳老闆：改一般深度後大樓頂端反而閃更多，維持原本設定 */
    super(o);
    try { const cap = window.__wyTexCap || 512; if (this.capabilities.maxTextureSize > cap) this.capabilities.maxTextureSize = cap } catch (e) { }
    wrapRender(this, this.render.bind(this));
  }
}

/* v558 知識島各頁的看板、封面草稿（陳老闆 12-07 iPhone 紀錄：開場第一格閃退）：
   這些圖送進顯示晶片時本來就會縮成最大 512，所以先在這裡縮好再交出去，大張的原稿就能丟掉，
   不會一直佔著手機記憶體。畫面跟原本一樣（原本也是縮成 512 才顯示）。之後會重畫的看板，重畫時再縮一次。 */
const CAP = 512;
const shrinkTo = (src, dst) => { const k = Math.min(1, CAP / Math.max(src.width || 1, src.height || 1)); const w = Math.max(1, Math.floor(src.width * k)), h = Math.max(1, Math.floor(src.height * k)); const c = dst || document.createElement('canvas'); if (c.width !== w) c.width = w; if (c.height !== h) c.height = h; const q = c.getContext('2d', { willReadFrequently: true }); q.clearRect(0, 0, w, h); q.drawImage(src, 0, 0, w, h); return c };
const big = c => c && c.width && c.height && Math.max(c.width, c.height) > CAP && typeof c.getContext === 'function';
export class CanvasTexture extends CT0 {
  constructor(c, ...a) {
    super(c, ...a);
    if (big(c)) {
      /* 等這一段程式把草稿畫完（同一輪結束時）再縮，避免先縮到還沒畫的空白 */
      this.__wyOrig = new WeakRef(c);
      queueMicrotask(() => { try { if (this.image !== c) return; this.image = shrinkTo(c); this.__wyReady = true; this.needsUpdate = true } catch (e) { } });
    }
  }
  set needsUpdate(v) { try { if (v && this.__wyReady) { const o = this.__wyOrig.deref(); if (o && this.image && this.image !== o && o.width) shrinkTo(o, this.image) } } catch (e) { } super.needsUpdate = v }
  get needsUpdate() { return false }
}
