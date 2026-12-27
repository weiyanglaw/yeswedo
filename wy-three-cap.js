// v535 魔法律記憶體：貼圖上傳到顯示卡時，超過 512 的自動縮到 512（陳老闆 12-01 22:28 看過對照圖同意；手機畫面寬只有 540 點，看不出差別）
// v536 再加：一模一樣的形狀與材質合併成一份（wy-mg-slim.js），畫面不變
// 只改裡面的做法，不改任何場景的設計；陰影不受影響
export * from './wy-three-base.js?v=895';
try { window.__mgT = { t0: performance.now(), cMs: 0, cN: 0, cMax: 0 } } catch (e) { } /* 12-26 知識島計時：這一頁開始跑的時間、在背後準備畫法（編譯）花的時間 */
import { WebGLRenderer as R0, ShaderChunk as SC0, SHARED, PARENT, Color, SRGBColorSpace, NoToneMapping, PCFShadowMap, CanvasTexture as CT0, TextureLoader as TL0, Texture as TX0 } from './wy-three-base.js?v=895';
try { if (window.__ZQ) SC0.logdepthbuf_fragment += '\n gl_FragDepth = floor(gl_FragCoord.z * ' + window.__ZQ + '.0) / ' + window.__ZQ + '.0;' } catch (e) { } /* 測試用：模擬手機較低的深度精度 */
import { slim, watch, setInRender } from './wy-mg-slim.js?v=895';
import * as IN from './wy-mg-inst.js?v=895';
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
function upStep(r, sc) { if (UQ.done) return; const pn = window.__wyPN || (() => Date.now()); if (!UQ.q) { UQ.q = []; const seen = new Set(); sc.traverse(o => { if (o.layers && o.layers.mask === 0) return; const ms = [].concat((o.__m !== undefined ? o.__m : o.material) || []); for (const m of ms) { if (!m) continue; for (const k in m) { const t = m[k]; if (t && t.isTexture && !seen.has(t) && !t.isRenderTargetTexture && !t.isDataArrayTexture) { seen.add(t); UQ.q.push(t) } } } }); TM.up0 = pn() } const t0 = pn(); while (UQ.q.length && pn() - t0 < 40) /* v567 背後準備時畫面被深色蓋住，每格多送一點圖，等待變短 */ { const t = UQ.q.shift(); try { r.initTexture(t) } catch (e) { } } if (!UQ.q.length) { UQ.done = true; window.__wyUpDone = true; TM.up = Math.round(pn() - TM.up0) } }
const TM = window.__wyT = { start: (window.__wyPN || (() => Date.now()))() };
function warm(r, sc, cam) { const t0 = performance.now(); window.__wyWarmDone = false; const pn = window.__wyPN || (() => Date.now()); const t1 = pn(); const fin = () => { window.__wyWarmDone = true; TM.warm = Math.round(pn() - t1); TM.ready = Math.round(pn() - TM.start) }; const HV = []; try { sc.traverse(o => { if (o !== sc && o.visible === false && o.layers && o.layers.mask !== 0) { o.visible = true; HV.push(o) } }) } catch (e) { } /* 12-02：等一下才出現的東西也先準備好畫法（原本出現的那一下手機要現做，會頓一下） */ const fin2 = () => { HV.forEach(o => { o.visible = false }); fin() }; try { setInRender(true); let p; try { p = r.compileAsync ? r.compileAsync(sc, cam) : null } finally { setInRender(false) } if (p && p.then) p.then(fin2, fin2); else fin2() } catch (e) { fin2() } } /* 背後慢慢準備畫法（不卡住畫面），準備不完也最多等 2 秒 */
// v538 自動調解析度：手機跑不動時（每格超過 1/35 秒），畫面解析度自動降一點點（最多降到 6 成），跑得動再慢慢調回去
const AD = { n: 0, t: 0, last: 0, base: 0 };
function adapt(r) { const pn = window.__wyPN || (() => Date.now()); const now = pn(); if (window.__wyAdapt !== 1) return; /* 12-02：降解析度會讓細線一閃一閃，先關掉 */ if (!AD.base) AD.base = r.getPixelRatio(); if (AD.last) { const d = now - AD.last; if (d < 250) { AD.t += d; AD.n++ } } AD.last = now; if (AD.n < 30) return; const avg = AD.t / AD.n; AD.n = 0; AD.t = 0; const pr = r.getPixelRatio(); let np = pr; if (avg > 28.5 && pr > AD.base * .6) np = Math.max(AD.base * .6, pr * .85); else if (avg < 15 && pr < AD.base) np = Math.min(AD.base, pr * 1.08); if (Math.abs(np - pr) > .01) { r.setPixelRatio(np); window.__wyPR = np } }
/* v564 知識島記憶體：還沒輪到這一頁時，原本每一格都把整頁的畫法重新準備一次（已準備好的也重算，產生大量暫時記憶體）。
   改成：頁面有新東西或換了材質才準備；準備的結果完全一樣 */
const PRE = new WeakMap();
function preNeed(sc) { const now = performance.now(); let n = 0, h = 0; sc.traverse(o => { const m = o.material; if (!m) return; n++; if (Array.isArray(m)) { for (const x of m) if (x) h = (h * 31 + x.id + x.version) | 0 } else h = (h * 31 + m.id + m.version) | 0 }); const e = PRE.get(sc); if (e && e.n === n && e.h === h) return false; PRE.set(sc, { n, h, t: now }); return true }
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
/* 12-27 陳老闆（齒輪鐘塔反光零件畫不出來，只發生在他的 iPhone）：畫法編譯失敗時，記下是哪一類零件、反光圖當時的大小與來源，寫進錯誤紀錄並自動回報匿名統計，不用陳老闆重測 */
function wyShErr(R) { try { if (!R || R.__wyShE) return; R.__wyShE = 1; R.debug.onShaderError = (gl, prog, vs, fs) => { try { const W = (typeof PARENT !== 'undefined' && PARENT) || window; const fl = String(gl.getShaderInfoLog(fs) || '').trim(), vl = String(gl.getShaderInfoLog(vs) || '').trim(), src = String(gl.getShaderSource(fs) || ''); const d = k => { const m = new RegExp('#define ' + k + ' ([^\\n]*)').exec(src); return m ? m[1].trim() : '' }; const feat = ['USE_MAP', 'USE_EMISSIVEMAP', 'USE_CLEARCOAT', 'USE_IRIDESCENCE', 'USE_SHEEN', 'USE_TRANSMISSION', 'USE_ENVMAP', 'ENVMAP_TYPE_CUBE_UV', 'USE_INSTANCING', 'USE_COLOR', 'DOUBLE_SIDED', 'FLIP_SIDED'].filter(k => src.indexOf('#define ' + k) >= 0).map(k => k.replace(/^USE_|^ENVMAP_TYPE_/, '')).join(','); const sc = W.__wyLastSc || window.__wySc; const env = sc && sc.environment; const ei = env ? [env.image && env.image.width, env.image && env.image.height, env.mapping, env.isRenderTargetTexture ? 'rt' : 'tx', 'v' + env.version, env.__wyStub || (env.image && env.image.__wyStub) ? 'stub' : ''].join('/') : 'none'; const info = { page: String(W.__wyMgCurUrl || location.pathname).split('?')[0].split('/').pop().slice(-30), cuH: d('CUBEUV_TEXEL_HEIGHT'), cuMip: d('CUBEUV_MAX_MIP'), feat, env: ei, err: (fl || vl).slice(0, 160) }; console.error('THREE.WebGLProgram: Shader Error wyinfo ' + JSON.stringify(info)); try { const T = W.wyTrack || window.wyTrack; T && T('render_error', info) } catch (e) { } } catch (e) { } } } catch (e) { } }
function sharedRenderer(o) {
  const M = PARENT.__wyMain.renderer; try { window.__wyR = M } catch (e) { } wyShErr(M); /* 知識島的圖片跟原本一樣最大 512；只在畫知識島時用，島上的圖片清晰度不受影響 */ const TC = Math.min(PARENT.__wyMainMT || (PARENT.__wyMainMT = M.capabilities.maxTextureSize), window.__wyTexCap || (PARENT && PARENT.__wyMgCap) || 512); const LOG = !!(o && o.logarithmicDepthBuffer);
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
    setRenderTarget(rt, a, b) { /* v566 記下這一頁用過的離屏圖（環境光等），關掉這一頁時連同深度區一起清掉；原本每頁留下約 3MB */ if (rt && rt.dispose) try { (window.__wyRTs || (window.__wyRTs = new Set())).add(rt) } catch (e) { } if (active()) { M.setRenderTarget(rt, a, b); return }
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
    render(sc, cam) { try { if (sc && sc.isScene) PARENT.__wyLastSc = sc } catch (e) { } if (!active() && rtS) { apply(sc); return M.render(sc, cam) } if (!active()) { if (sc && sc.isScene && preNeed(sc)) { const k = keep(); const tc0 = performance.now(); try { apply(sc); M.compile(sc, cam) } catch (e) { } finally { back(k); try { const d = performance.now() - tc0, T = window.__mgT; T.cMs += d; T.cN++; if (d > T.cMax) T.cMax = d } catch (e) { } } } return } apply(sc); lastSc = sc; lastCam = cam; if (!F.__bc) { F.__bc = 1; try { const R = M; PARENT.__wyBC && PARENT.__wyBC('first draw pr' + R.getPixelRatio().toFixed(2) + ' ' + R.domElement.width + 'x' + R.domElement.height) } catch (e) { } } const out = M.render(sc, cam); if (!M.getRenderTarget()) { const q = PARENT.__wyMgSnapReq; if (q) { try { q(M.domElement) } catch (e) { } } } return out }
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
    try { const cap = window.__wyTexCap || (window.parent && window.parent.__wyMgCap) || 512; if (this.capabilities.maxTextureSize > cap) this.capabilities.maxTextureSize = cap } catch (e) { }
    wrapRender(this, this.render.bind(this)); try { window.__wyR = this } catch (e) { } wyShErr(this);
  }
}

/* v558 知識島各頁的看板、封面草稿（陳老闆 12-07 iPhone 紀錄：開場第一格閃退）：
   這些圖送進顯示晶片時本來就會縮成最大 512，所以先在這裡縮好再交出去，大張的原稿就能丟掉，
   不會一直佔著手機記憶體。畫面跟原本一樣（原本也是縮成 512 才顯示）。之後會重畫的看板，重畫時再縮一次。 */
const CAP = (typeof window !== 'undefined' && window.parent && window.parent.__wyMgCap) || 512;
/* 12-07 陳老闆：知識島的圖再縮一半（最大 256）；有細線、細字的圖（例如開場金色大圓盤）縮了會斷，維持 512 */
const LOW = 256;
const shrinkTo = (src, dst, cap = CAP) => { const k = Math.min(1, cap / Math.max(src.width || 1, src.height || 1)); const w = Math.max(1, Math.floor(src.width * k)), h = Math.max(1, Math.floor(src.height * k)); const c = dst || document.createElement('canvas'); c.__wyShrink = 1; if (c.width !== w) c.width = w; if (c.height !== h) c.height = h; const q = c.getContext('2d', { willReadFrequently: true }); q.clearRect(0, 0, w, h); q.drawImage(src, 0, 0, w, h); return c };
const big = c => c && !c.__wyDyn && c.width && c.height && Math.max(c.width, c.height) > LOW && typeof c.getContext === 'function';/* 12-15：__wyDyn＝每格重畫的畫布（羽毛筆寫字），不縮、不丟原稿，否則更新時送進顯示晶片會失敗（書上沒字） */
/* 細節檢查：縮一半再放回來，跟原圖比；差很多的點超過 1%，就是有細線細字 */
function fine(src) { try { const s = Math.min(1, 512 / Math.max(src.width, src.height)); const w = Math.max(2, Math.floor(src.width * s)), h = Math.max(2, Math.floor(src.height * s)); const a = document.createElement('canvas'); a.width = w; a.height = h; const ga = a.getContext('2d', { willReadFrequently: true }); ga.drawImage(src, 0, 0, w, h); const A = ga.getImageData(0, 0, w, h).data; const b = document.createElement('canvas'); b.width = Math.max(1, w >> 1); b.height = Math.max(1, h >> 1); const gb = b.getContext('2d'); gb.imageSmoothingQuality = 'high'; gb.drawImage(a, 0, 0, b.width, b.height); ga.clearRect(0, 0, w, h); ga.drawImage(b, 0, 0, w, h); const B = ga.getImageData(0, 0, w, h).data; let n = 0; const tot = w * h; for (let i = 0; i < A.length; i += 4) { const d = Math.max(Math.abs(A[i] - B[i]), Math.abs(A[i + 1] - B[i + 1]), Math.abs(A[i + 2] - B[i + 2]), Math.abs(A[i + 3] - B[i + 3])); if (d > 32) n++ } return n / tot > 0.01 } catch (e) { return true } }
const stubOf = (S, w, h) => ({ width: w, height: h, __wyStub: 1, getContext(...a) { const o = S.__wyO && S.__wyO.deref(); let c; if (o && o.width) c = shrinkTo(o, null, S.__wyCap || CAP); else { c = document.createElement('canvas'); c.width = w; c.height = h } S.data = c; return c.getContext(...a) } });
function dropAfterUpload(t) { try { const s = t.source, d = s.data; if (s.__wyShr && d && !d.__wyStub && d !== (s.__wyO && s.__wyO.deref()) && typeof d.getContext === 'function') s.data = stubOf(s, d.width, d.height) } catch (e) { } }
/* 12-07 陳老闆確認：會斷線的圖保留 512（開場金色大圓盤、最後一關書架與地板圓環、齒輪頁鐘面），其他一律 256 */
function KEEP(c) { try { const st = String(new Error().stack || ''); if (/diskTex|starDisk|bookT|bookcase/.test(st)) return true; if (/wy-mg-s-observ/.test(location.pathname) && c.width === 512 && c.height === 512) return true;   /* 12-11 三線：天文台星芒圖 Logo 載好後照 512 座標補畫，不縮 */ if (/wy-mg-s-gear/.test(location.pathname) && c.width >= 1024 && c.width === c.height) return true } catch (e) { } return false }

/* 12-08：同一頁同一張圖檔（例如 2048 的事務所 Logo）只載一次、共用一份畫面記憶體。原本每用一次就各載一份（一份 21MB）。圖不變 */
/* v566 陳老闆 300MB：原本改的是島上共用的那份 TextureLoader（共用原型），每一頁的圖都記在第一頁的快取裡，關掉的頁面整頁放不掉（每關多留約 9MB）。改成這一頁自己的載入器，快取跟著這一頁一起丟掉；同一頁同一張圖只載一次的效果不變 */
const TLC = new Map();
/* 12-26 陳老闆（冰晶城堡一開始 Logo 是黑的）：圖檔還沒載好時貼圖是空的、畫出來是黑色；記下還有幾張圖在載，主網站等圖都載好才讓這一關露出來 */
const TP = (d) => { try { window.__wyTexPend = Math.max(0, (window.__wyTexPend || 0) + d) } catch (e) { } };
const TLL = []; try { window.__wyTexRefresh = () => { let n = 0; for (const w of TLL) { const t = w.deref(); if (t && t.source && t.source.data) { t.needsUpdate = true; n++; try { window.__wyR && window.__wyR.initTexture(t) } catch (e) { } } } return n } } catch (e) { } /* 12-26：圖到了以後，關卡露出的那一刻再請顯示晶片重收一次（實測：圖晚到時第一次送進去的是黑的，重送就正常） */
export class TextureLoader extends TL0 {
  /* 12-09 陳老闆 iPhone Logo 不見：從島上進場景時，載圖會先拿到一個「還沒載好的空殼」，同一張圖第二次以後拿到的都是空殼（Logo 變白／黑）。改成載好之後才把真正的圖交給第二次以後的貼圖 */
  constructor(...a) { super(...a); this.__wyLocal = true }
  load(url, onLoad, onProgress, onError) {
    const k = this.manager && this.manager.resolveURL ? this.manager.resolveURL(url) : url; const e = TLC.get(k);
    if (e) {
      const t = new TX0(); try { TLL.push(new WeakRef(t)) } catch (er) { }
      /* 12-26 陳老闆（冰晶城堡 Logo 是黑的，圖晚到時整段運鏡都黑）：原本第二張以後的貼圖先拿空殼、圖到了才換成真正的圖；換的那一下顯示晶片認不出來，一直畫成黑的。改成一開始就跟第一張共用同一份圖，圖到了一起更新 */
      if (e.main && e.main.source) t.source = e.main.source;
      const fin = () => { if (e.src) t.source = e.src; t.needsUpdate = true; try { onLoad && onLoad(t) } catch (er) { console.error(er) } };
      if (e.ok) { t.source = e.src; t.needsUpdate = true; queueMicrotask(() => { try { onLoad && onLoad(t) } catch (er) { console.error(er) } }) } else { TP(1); e.wait.push(() => { TP(-1); fin() }) }
      return t;
    }
    const rec = { src: null, ok: false, wait: [], main: null }; TLC.set(k, rec); TP(1);
    const t = super.load(url, x => { rec.src = x.source; rec.ok = true; TP(-1); try { onLoad && onLoad(x) } finally { for (const f of rec.wait) f(); rec.wait = [] } }, onProgress, er => { TLC.delete(k); TP(-1); for (const f of rec.wait) { try { f() } catch (e2) { } } rec.wait = []; onError && onError(er) });
    rec.main = t;
    try { TLL.push(new WeakRef(t)) } catch (er) { }
    return t;
  }
}
try { window.addEventListener('pagehide', () => TLC.clear()) } catch (e) { }
/* 12-07 晚 陳老闆：知識島的圖改成「預先畫好的圖檔」（大廠做法）。在開發時用同一段程式畫好、縮好，存成圖檔；
   手機上直接讀圖，不再現場畫大畫布，進知識島就不會瞬間衝高。圖就是原本那一張，畫面一模一樣。
   只換「固定不變、只拿來當貼圖」的圖；會變動或被別的圖拿去用的，照舊現場畫。 */
const WYB = (() => {
  if (typeof window === 'undefined') return null;
  const page = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
  const bake = /[?&]wybake=1/.test(location.search);
  const WYBMAX = (location.search.match(/wybr=(\d+)-(\d+)/) || 0) && location.search.match(/wybr=(\d+)-(\d+)/).slice(1).map(Number);
  let n = 0, hit = 0, miss = []; const img = {}; const list = []; const dep = []; let cur = null;
  let noW = false; try { noW = !!(window.parent && window.parent !== window && window.parent.__wyNoWyb) } catch (e) { }
  const ready = (bake || noW || /[?&]nowyb=1/.test(location.search)) ? Promise.resolve() : (async () => {
    try {
      /* 12-27 陳老闆（中文版進知識島慢 9 秒）：根因＝每一頁都要先把 9MB 的共用圖檔整包下載完才開始，第一頁其實只用到其中 2MB。
         改成共用的圖一張一張分開放成 wybi-名稱 圖檔，「@名稱.副檔名」就只抓這一頁要的那幾張，各自快取；舊寫法「@名稱」（沒有副檔名）照舊從共用檔拿 */
      const r = await fetch('wyb-' + page + '.json?v=958'); if (!r.ok) return; const M = await r.json();
      let C = {}; if (Object.values(M).some(v => v[0] === '@' && v.indexOf('.') < 0)) { try { const rc = await fetch('wyb-common.json?v=895'); if (rc.ok) C = await rc.json() } catch (e) { } }
      for (const k in M) if (M[k][0] === '@') { const id = M[k].slice(1); if (id.indexOf('.') > 0) M[k] = 'wybi-' + id; else if (C[id]) M[k] = C[id]; else delete M[k] }
      const tmp = {}; await Promise.all(Object.entries(M).map(([k, u]) => new Promise(res => { const im = new Image(); im.onload = () => { tmp[k] = im; res() }; im.onerror = res; im.src = u })));
      Object.assign(img, tmp);   /* 全部讀好才一次啟用，不會一半用圖、一半現場畫 */
    } catch (e) { }
  })();
  function cvs(w, h, f) {
    let hs = 0; const fs = String(f); for (let i = 0; i < fs.length; i++) hs = (hs * 31 + fs.charCodeAt(i)) | 0;
    const key = (++n) + '_' + w + 'x' + h + '_' + (hs >>> 0).toString(36);   /* 用畫法本身當指紋，順序或內容不同就不會拿錯圖 */
    if (img[key]) hit++; else if (Object.keys(img).length) miss.push(key);
    if (img[key] && !(WYBMAX && (n < WYBMAX[0] || n > WYBMAX[1]))) { /* 已有預先畫好的圖：照樣跑一次畫法（畫在 1×1 的小畫布上，幾乎不佔記憶體），讓後面的隨機花紋、位置跟原本完全一樣 */
      const c = document.createElement('canvas'); c.width = 1; c.height = 1; c.__wyb = key; try { f(c.getContext('2d'), w, h) } catch (e) { } Object.defineProperty(c, 'width', { value: w, configurable: true }); Object.defineProperty(c, 'height', { value: h, configurable: true }); return c }
    const c = document.createElement('canvas'); c.width = w; c.height = h; c.__wyb = key;
    const prev = cur; cur = key; try { f(c.getContext('2d'), w, h) } finally { cur = prev }
    return c;
  }
  if (bake) {
    const di = CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage = function (src, ...a) { try { if (src && src.__wyb) { const to = cur || this.canvas.__wyb; if (to && to !== src.__wyb) dep.push([src.__wyb, to]); else if (!to && !this.canvas.__wyShrink) dep.push([src.__wyb, 'x']) } } catch (e) { } return di.call(this, src, ...a) };
    const gc = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (...a) { try { if (this.__wyb && cur && cur !== this.__wyb) dep.push([this.__wyb, cur]) } catch (e) { } return gc.apply(this, a) };
  }
  return { cvs, ready, img, list, dep, bake, page, get hit() { return hit }, miss };
})();
globalThis.WYB = WYB;
export class CanvasTexture extends CT0 {
  constructor(c, ...a) {
    const B = c && c.__wyb && WYB && WYB.img[c.__wyb];
    super(B || c, ...a);
    if (B) return;
    if (WYB && WYB.bake && c && c.__wyb) WYB.list.push([c.__wyb, this]);
    if (big(c)) {
      /* 等這一段程式把草稿畫完（同一輪結束時）再縮，避免先縮到還沒畫的空白 */
      const S = this.source; S.__wyO = new WeakRef(c); this.__wyOrig = S.__wyO;
      const keep = KEEP(c); queueMicrotask(() => { try { if (this.image !== c) return; const cap = keep ? CAP : LOW; if (Math.max(c.width, c.height) <= cap) return; S.__wyCap = cap; this.image = shrinkTo(c, null, cap); S.__wyShr = 1; this.__wyReady = true; this.dispose(); this.needsUpdate = true }   /* 12-11 三線：若第一格已用原尺寸送進顯示晶片，先放掉那一份，下次依縮小後的尺寸重開空間，避免小圖只蓋到一角（大小兩份重疊） */ catch (e) { } });
      if (!(WYB && WYB.bake)) this.onUpdate = dropAfterUpload; /* 用外面的函式，不在這裡寫成內嵌函式（內嵌函式會連帶抓住原稿，原稿就放不掉） */
    }
  }
  set needsUpdate(v) {
    if (v && WYB && WYB.bake) { const t = performance.now(); if (!this.__wybT) this.__wybT = t; else if (t - this.__wybT > 1500) this.__wybDyn = 1 }
    try { if (v && this.__wyReady) { const S = this.source, o = S.__wyO && S.__wyO.deref(), im = this.image; if (o && o.width) { this.image = shrinkTo(o, im && !im.__wyStub && im !== o ? im : null, S.__wyCap || CAP) } else if (im && im.__wyStub) return } } catch (e) { }
    super.needsUpdate = v
  }
  get needsUpdate() { return false }
}
