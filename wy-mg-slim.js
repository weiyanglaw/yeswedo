// v536 魔法律記憶體瘦身：畫面完全不變，只把「一模一樣」的形狀與材質合併成一份。
// 第 3、90、400 張畫面時掃一次場景：
//  - 形狀內容逐位元相同 → 共用一份；材質所有設定都相同、沒有自訂著色器 → 共用一份。
// 安全機制（畫面不會錯）：
//  - 場景程式在畫圖以外的時間碰到某個物件的 .material / .geometry（例如要改顏色、透明度、形狀），
//    那個物件立刻換回自己的一份，之後的修改只影響它自己。
//  - 場景程式自己留著原本那份材質或形狀並直接修改 → 每張畫面檢查，一有變動，用到它的物件換回原本那份。
//  - 原本那份如果場景程式沒有留著，就讓瀏覽器回收（這才真的省到記憶體）；要用時從共用那份複製一份。
import { Mesh, PARENT } from './wy-three-base.js?v=895';
let inRender = false;
export const setInRender = v => { inRender = v; if (PARENT) try { PARENT.__wySlimIn = v } catch (e) { } };

function unshare(o) {
  o.__sh = false;
  if (o.__shm) { o.__shm = false; let m0 = o.__m0 && o.__m0.deref(); if (!m0) m0 = o.__m.clone(); o.__m = m0 }
  if (o.__shg) { o.__shg = false; let g0 = o.__g0 && o.__g0.deref(); if (g0) restoreGeo(g0); else g0 = o.__g.clone(); o.__g = g0 }
  o.__m0 = o.__g0 = null;
}
// 物件的 material／geometry 改成經過這裡（存在 __m／__g），畫圖時照常拿共用那份
/* v566：跟島上共用同一套 3D 程式時，不再由每一頁改共用的 Mesh 原型（會讓關掉的頁整頁留在記憶體裡）。
   原型改法由主網站只裝一次，這一頁只登記自己的處理函式；關掉這一頁時主網站把登記拿掉 */
if (PARENT && Mesh.prototype.__wySlimMain) { try { PARENT.__wySlimHook = { w: window, unshare, drop: v => { if (v && DROP.has(v)) restoreGeo(v) } } } catch (e) { } }
else {
Object.defineProperty(Mesh.prototype, 'material', { configurable: true, get() { if (this.__sh && !inRender) unshare(this); return this.__m }, set(v) { if (this.__sh) unshare(this); this.__m = v } });
Object.defineProperty(Mesh.prototype, 'geometry', { configurable: true, get() { if (this.__sh && !inRender) unshare(this); return this.__g }, set(v) { if (this.__sh) unshare(this); if (v && DROP.has(v)) restoreGeo(v); this.__g = v } });
}

const MK = ['version', 'opacity', 'transparent', 'visible', 'depthTest', 'depthWrite', 'side', 'emissiveIntensity', 'roughness', 'metalness', 'wireframe', 'alphaTest', 'blending', 'toneMapped', 'colorWrite', 'polygonOffset', 'polygonOffsetFactor', 'polygonOffsetUnits', 'flatShading', 'vertexColors', 'fog', 'envMapIntensity', 'map', 'emissiveMap', 'alphaMap', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'bumpMap', 'envMap', 'lightMap', 'clearcoat', 'sheen', 'transmission', 'iridescence', 'shininess', 'specularIntensity', 'reflectivity', 'sizeAttenuation', 'dithering', 'premultipliedAlpha', 'alphaHash', 'clipShadows', 'forceSinglePass', 'stencilWrite', 'thickness', 'ior', 'bumpScale', 'aoMapIntensity', 'lightMapIntensity', 'clearcoatRoughness', 'sheenRoughness', 'anisotropy', 'dispersion', 'displacementScale'];
const MC = ['color', 'emissive', 'specular', 'sheenColor', 'attenuationColor', 'specularColor'];
let tid = 0; const TID = new WeakMap(); const nid = o => { let i = TID.get(o); if (!i) { i = ++tid; TID.set(o, i) } return i };
const num = v => v == null ? -1 : typeof v === 'number' ? v : typeof v === 'boolean' ? (v ? 1 : 0) : typeof v === 'object' ? -2 - nid(v) : -9;
const sigM = (m, buf) => { const a = buf || new Float64Array(MK.length + MC.length * 3 + 4); if (buf) a.fill(0); let i = 0; for (const k of MK) a[i++] = num(m[k]); for (const k of MC) { const c = m[k]; if (c && c.isColor) { a[i++] = c.r; a[i++] = c.g; a[i++] = c.b } else i += 3 } const v = m.normalScale; if (v) { a[i++] = v.x; a[i++] = v.y } const u = m.clearcoatNormalScale; if (u) { a[i++] = u.x; a[i++] = u.y } return a };
const same = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i] && !(a[i] !== a[i] && b[i] !== b[i])) return false; return true };
const hs = t => { let a = 2166136261 >>> 0, b = 5381; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 16777619); b = (Math.imul(b, 33) + c) | 0 } return (a >>> 0).toString(36) + (b >>> 0).toString(36) + t.length };

const P0 = new WeakMap(); const proto = m => { const P = Object.getPrototypeOf(m); let r = P0.get(P); if (!r) { r = { obc: P.onBeforeCompile, ck: P.customProgramCacheKey }; P0.set(P, r) } return r };
/* v564 只判斷「能不能算代號」，不組整串文字（結果與 keyM(m) !== null 相同，少產生暫時記憶體） */
export function keyOk(m) {
  if (!m || !m.isMaterial || m.isShaderMaterial || m.isRawShaderMaterial) return false;
  const P = proto(m);
  if (m.onBeforeCompile !== P.obc && m.onBeforeCompile.toString().replace(/\s|\/\*.*?\*\//g, '') !== 'onBeforeCompile(){}') return false;
  if (m.customProgramCacheKey !== P.ck) return false;
  return true;
}
export function keyM(m) {
  if (!m || !m.isMaterial || m.isShaderMaterial || m.isRawShaderMaterial) return null;
  const P = proto(m);
  if (m.onBeforeCompile !== P.obc && m.onBeforeCompile.toString().replace(/\s|\/\*.*?\*\//g, '') !== 'onBeforeCompile(){}') return null;
  if (m.customProgramCacheKey !== P.ck) return null;
  const p = [m.type];
  for (const k of Object.keys(m).sort()) {
    if (k === 'uuid' || k === 'id' || k === 'name' || k === 'version' || k[0] === '_') continue;
    const v = m[k];
    if (v == null) p.push(k + ':n');
    else if (v.isColor) p.push(k + ':' + v.r + ',' + v.g + ',' + v.b);
    else if (v.isVector2 || v.isVector3 || v.isEuler) p.push(k + ':' + v.toArray().join());
    else if (v.isTexture || typeof v === 'function') p.push(k + ':#' + nid(v));
    else if (Array.isArray(v)) { if (v.every(x => x == null || typeof x !== 'object')) p.push(k + ':' + JSON.stringify(v)); else p.push(k + ':#' + nid(v)) }
    else if (typeof v === 'object') { try { p.push(k + ':' + JSON.stringify(v)) } catch (e) { p.push(k + ':#' + nid(v)) } }
    else p.push(k + ':' + v);
  }
  return hs(p.join('|'));
}
const bytes = a => new Uint8Array(a.array.buffer, a.array.byteOffset, a.array.byteLength);
function hashA(a) { const u = bytes(a); let h = 2166136261 >>> 0; const n = u.length; const st = n > 4096 ? 3 : 1; for (let i = 0; i < n; i += st) h = Math.imul(h ^ u[i], 16777619); return (h >>> 0).toString(36) + ':' + n }
function keyG(g) {
  if (!g || !g.isBufferGeometry || g.isInstancedBufferGeometry) return null;
  if (Object.keys(g.morphAttributes).length) return null;
  const p = [g.index ? 'i' + g.index.array.constructor.name + hashA(g.index) : 'noi'];
  for (const k of Object.keys(g.attributes).sort()) { const a = g.attributes[k]; if (a.isInterleavedBufferAttribute || !a.array || !a.array.length) return null; p.push(k + a.itemSize + (a.normalized ? 'N' : '') + a.array.constructor.name + hashA(a)) }
  p.push(JSON.stringify(g.groups), g.drawRange.start, g.drawRange.count);
  return hs(p.join('|'));
}
function eqG(a, b) {
  const eqA = (x, y) => { if (!x || !y) return x === y; const u = bytes(x), v = bytes(y); if (u.length !== v.length) return false; for (let i = 0; i < u.length; i++) if (u[i] !== v[i]) return false; return true };
  if (!eqA(a.index, b.index)) return false;
  const ka = Object.keys(a.attributes), kb = Object.keys(b.attributes); if (ka.length !== kb.length) return false;
  for (const k of ka) if (!b.attributes[k] || !eqA(a.attributes[k], b.attributes[k])) return false;
  return true;
}
const verG = g => { let v = g.index ? g.index.version : 0; for (const k in g.attributes) v += g.attributes[k].version * 7; return v };
const DROP = new WeakMap(); // 放掉資料的原本形狀 -> 共用那份
function restoreGeo(g0) { const canon = DROP.get(g0); if (!canon) return; DROP.delete(g0); if (g0.index) g0.index.array = canon.index.array.slice(); for (const k in g0.attributes) g0.attributes[k].array = canon.attributes[k].array.slice() }

const KM = new Map(), KG = new Map(), FG = new Map(), RG = new Map();
let WM = [], WG = []; // 監看：{w: WeakRef(原本那份), s/v: 簽章, o: 用到它的物件}

export function slim(scene) {
  const t0 = performance.now(); let nm = 0, ng = 0;
  inRender = true;
  try {
    const list = [];
    scene.traverse(o => {
      if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.isBatchedMesh || o.__sh || o.__done) return;
      if (o.morphTargetInfluences && o.morphTargetInfluences.length) return;
      if (Object.prototype.hasOwnProperty.call(o, 'onBeforeRender') || Object.prototype.hasOwnProperty.call(o, 'onAfterRender')) return;
      if (Array.isArray(o.__m)) return;
      list.push(o);
    });
    const cm = new Map(), cg = new Map(), cand = new Map();
    for (const o of list) {
      const m0 = o.__m, g0 = o.__g; let mC = null, gC = null;
      const km = keyM(m0); if (km) { mC = KM.get(km); if (!mC) { mC = m0.clone(); KM.set(km, mC) } }
      /* v564 知識島記憶體：形狀範本只在真的有兩個以上一樣時才複製（原本每個形狀都先複製一份，沒用到再丟，產生大量暫時記憶體）；結果相同 */
      const kg = keyG(g0); if (kg) { const c = KG.get(kg); if (c) { if (eqG(c, g0)) gC = c } else { const f = FG.get(kg); if (!f) { FG.set(kg, g0); gC = g0 } else if (eqG(f, g0)) gC = f } }
      cand.set(o, [mC, gC]); if (mC) cm.set(mC, (cm.get(mC) || 0) + 1); if (gC) cg.set(gC, (cg.get(gC) || 0) + 1);
    }
    for (const [kg, f] of FG) { if (cg.get(f) > 1) { const c = f.clone(); KG.set(kg, c); cg.set(c, cg.get(f)); RG.set(f, c) } }
    if (RG.size) for (const [o, e] of cand) { const r = e[1] && RG.get(e[1]); if (r) e[1] = r }
    if (FG.size) { const orig = new Set(FG.values()); for (const [o, e] of cand) if (e[1] && orig.has(e[1])) e[1] = null }
    FG.clear(); RG.clear();
    const om = new Map(), og = new Map();
    for (const o of list) {
      const [mC, gC] = cand.get(o); o.__done = true;
      const useM = mC && (cm.get(mC) > 1 || mC.__used), useG = gC && (cg.get(gC) > 1 || gC.__used);
      if (!useM && !useG) continue;
      o.__sh = true;
      if (useM) { mC.__used = true; const m0 = o.__m; o.__m0 = new WeakRef(m0); o.__shm = true; o.__m = mC; if (!om.has(m0)) om.set(m0, []); om.get(m0).push(o); nm++ }
      if (useG) { gC.__used = true; const g0 = o.__g; o.__g0 = new WeakRef(g0); o.__shg = true; o.__g = gC; if (!og.has(g0)) og.set(g0, []); og.get(g0).push(o); ng++ }
    }
    // 原本那份還有沒有別的東西（沒共用的物件、線、點…）在用
    const inUse = new Set(); scene.traverse(o => { const g = o.__sh ? (o.__shg ? null : o.__g) : o.geometry, m = o.__sh ? (o.__shm ? null : o.__m) : o.material; if (g) inUse.add(g); if (m) (Array.isArray(m) ? m : [m]).forEach(x => inUse.add(x)) });
    for (const [m0, os] of om) { if (!inUse.has(m0)) m0.dispose(); WM.push({ w: new WeakRef(m0), s: sigM(m0), o: os }) }
    for (const [g0, os] of og) {
      if (!inUse.has(g0)) { g0.dispose(); if (g0.index) g0.index.array = new g0.index.array.constructor(0); for (const k in g0.attributes) g0.attributes[k].array = new g0.attributes[k].array.constructor(0); DROP.set(g0, os[0].__g) }
      WG.push({ w: new WeakRef(g0), v: verG(g0), o: os });
    }
    /* v538 記憶體：沒有被共用到的「範本」複製品不要一直留著（原本每個形狀都多存一份） */
    for (const [k, c] of KG) if (!c.__used) KG.delete(k);
    for (const [k, c] of KM) if (!c.__used) KM.delete(k);
  } finally { inRender = false }
  return { nm, ng, uniqM: KM.size, uniqG: KG.size, ms: Math.round(performance.now() - t0) };
}

// 每張畫面前：原本那份被場景程式直接改了 → 用到它的物件換回原本那份
let tick = 0;
const _SB = new Float64Array(MK.length + MC.length * 3 + 4);
export function watch() {
  if ((++tick & 63) === 0) { WM = WM.filter(e => e.o.length && e.w.deref()); WG = WG.filter(e => e.o.length && e.w.deref()) }
  for (const e of WM) {
    const m0 = e.w.deref(); if (!m0 || !e.o.length) continue;
    /* v563 每一格比對材質時，用同一塊暫存區計算，有變才另存一份：結果相同，不再每格產生垃圾 */const s = sigM(m0, _SB); if (!same(s, e.s)) { e.s = s.slice(); for (const o of e.o) if (o.__shm) { o.__m = m0; o.__shm = false; o.__m0 = null; o.__sh = !!o.__shg } e.o = [] }
  }
  for (const e of WG) {
    const g0 = e.w.deref(); if (!g0 || !e.o.length) continue;
    const v = verG(g0); if (v !== e.v) { restoreGeo(g0); e.v = verG(g0); for (const o of e.o) if (o.__shg) { o.__g = g0; o.__shg = false; o.__g0 = null; o.__sh = !!o.__shm } e.o = [] }
  }
}
export const stats = () => ({ uniqM: KM.size, uniqG: KG.size, watchM: WM.length, watchG: WG.length });
