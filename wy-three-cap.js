// v535 魔法律記憶體：貼圖上傳到顯示卡時，超過 512 的自動縮到 512（陳老闆 12-01 22:28 看過對照圖同意；手機畫面寬只有 540 點，看不出差別）
// v536 再加：一模一樣的形狀與材質合併成一份（wy-mg-slim.js），畫面不變
// 只改裡面的做法，不改任何場景的設計；陰影不受影響
export * from 'https://cdn.jsdelivr.net/npm/three@0.164.1/build/three.module.js';
import { WebGLRenderer as R0, ShaderChunk as SC0 } from 'https://cdn.jsdelivr.net/npm/three@0.164.1/build/three.module.js';
try { if (window.__ZQ) SC0.logdepthbuf_fragment += '\n gl_FragDepth = floor(gl_FragCoord.z * ' + window.__ZQ + '.0) / ' + window.__ZQ + '.0;' } catch (e) { } /* 測試用：模擬手機較低的深度精度 */
import { slim, watch, setInRender } from './wy-mg-slim.js?v=540';
import * as IN from './wy-mg-inst.js?v=540';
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
export class WebGLRenderer extends R0 {
  constructor(o) {
    /* v538：手機上「對數深度」會讓每個點都多算一次、還容易一閃一閃；這些場景遠近範圍不大，用一般深度就夠準 */
    /* 12-02 陳老闆：改一般深度後大樓頂端反而閃更多，維持原本設定 */
    super(o);
    try { const cap = window.__wyTexCap || 512; if (this.capabilities.maxTextureSize > cap) this.capabilities.maxTextureSize = cap } catch (e) { }
    window.__wyR = this; const r0 = this.render.bind(this), N = new WeakMap();
    this.render = (sc, cam) => {
      if (window.__wyHold && sc && sc.isScene && (N.get(sc) || 0) > ((window.__wyInstAt || [0, 10])[1] + 2)) { try { upStep(this, sc) } catch (e) { UQ.done = true; window.__wyUpDone = true } return } /* 準備好了就先不畫，等外面說開始；這段時間把圖片分批送進顯示卡 */
      if (!window.__wyHold && TM.rel == null && TM.ready != null) { TM.rel = (window.__wyPN || (() => Date.now()))() }
      if (sc && sc.isScene && window.__wySlim !== 0) {
        const n = (N.get(sc) || 0) + 1; N.set(sc, n);
        if (n === 3 || (!window.__wyPre && (n === 90 || n === 400))) { /* v538：先在背後準備好的，整理只做一次（開始後不再中途整理，避免卡一下） */ try { const ts = (window.__wyPN || (() => Date.now()))(); if (n === 3) TM.f3 = Math.round(ts - TM.start); const r = slim(sc); if (n === 3) TM.slim = Math.round((window.__wyPN || (() => Date.now()))() - ts); const a = window.__wySlimInfo; window.__wySlimInfo = a ? { nm: a.nm + r.nm, ng: a.ng + r.ng, uniqM: r.uniqM, uniqG: r.uniqG, ms: a.ms + r.ms } : r } catch (e) { console.warn('slim', e) } }
        else if (n > 3) { try { watch() } catch (e) { } }
      }
      if (sc && sc.isScene && window.__wyGlass !== 0 && !sc.__wyGlass) { sc.__wyGlass = 1; } if (sc && sc.isScene && window.__wyGlass !== 0) { const n = N.get(sc) || 0; if (n <= 3 || n % 30 === 0) glass(sc) }
      if (sc && sc.isScene && window.__wyInst !== 0) { const n = N.get(sc) || 0, IA = window.__wyInstAt || [100, 130, 410, 440]; try { if (cam) { cam.updateMatrixWorld(); IN.setCam(cam) } const per = window.__wyInstPer || 300; if (n === IA[0] || n === IA[2] || (n > IA[3] && n % per === 0)) IN.mark(sc); else if (n === IA[1] || n === IA[3] || (n > IA[3] && n % per === 30)) { const tb = (window.__wyPN || (() => Date.now()))(); const r = IN.build(sc); TM.build = Math.round((window.__wyPN || (() => Date.now()))() - tb); const a = window.__wyInstInfo; window.__wyInstInfo = a ? { n: a.n + r.n, groups: a.groups + r.groups, ms: a.ms + r.ms } : r; if (window.__wyPre && cam) { try { warm(this, sc, cam) } catch (e) { } } } if (n > IA[1]) IN.check(sc) } catch (e) { console.warn('inst', e) } }
      if (sc && sc.isScene) { window.__wySc = sc; window.__wyCam = cam }
      if (sc && sc.isScene && !window.__wyHold) adapt(this);
      const pnx = window.__wyPN || (() => Date.now()); const fr0 = TM.rel != null && TM.first == null ? pnx() : 0;
      setInRender(true); try { return r0(sc, cam) } finally { setInRender(false); if (fr0) { TM.first = Math.round(pnx() - fr0) } }
    };
  }
}
