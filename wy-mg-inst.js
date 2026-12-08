// v538 魔法律順暢度：同款東西（同形狀＋同材質）一次畫一整批，畫面不變，手機畫的次數大幅下降。
// 會整組一起動的東西（例如漂浮小島上的樹）也可以合：跟著那一組一起動。
// 安全機制：合併後每張畫面都檢查，原本的物件只要自己被移動、隱藏、換材質或換形狀，那一批立刻拆回原狀（在畫之前拆，畫面不會錯）。
import { InstancedMesh, Matrix4, Matrix3, Mesh, BufferGeometry, BufferAttribute, Vector3, Color, InstancedBufferAttribute, DataArrayTexture, DataTexture, ShaderChunk, PlaneGeometry, MeshBasicMaterial, RGBAFormat, FloatType, NearestFilter, Sphere, Box3, MeshDepthMaterial, RGBADepthPacking } from './wy-three-base.js?v=556';
import { keyM, keyOk } from './wy-mg-slim.js?v=563';
// 只差顏色的材質：共用一份白色的，顏色改由每一個東西自己帶（畫出來一樣）
const KNC = new WeakMap(), WHITE = new Map();
// 算「去掉顏色後」的材質代號：暫時把顏色改白、算完改回來（不複製材質，省記憶體）
function tmpKey(m, mod) { const sv = {}; for (const k in mod) { sv[k] = m[k]; if (k === 'color') { sv.c = m.color.getHex(); m.color.setRGB(1, 1, 1) } else m[k] = mod[k] } let k0 = null; try { k0 = keyM(m) } catch (e) { } for (const k in mod) { if (k === 'color') m.color.setHex(sv.c); else m[k] = sv[k] } return k0 }
function noColor(m) { if (KNC.has(m)) return KNC.get(m); let r = null; try { if (m.color && m.color.isColor && !m.vertexColors) { const ei = !!(m.emissive && m.emissive.isColor && (m.emissive.r + m.emissive.g + m.emissive.b) > 0 && (m.isMeshStandardMaterial || m.isMeshPhongMaterial || m.isMeshLambertMaterial)); const op = !!m.transparent && (m.isMeshBasicMaterial || m.isMeshStandardMaterial || m.isMeshPhongMaterial || m.isMeshLambertMaterial); const mod = { color: 1 }; if (ei) mod.emissiveIntensity = 1; if (op) mod.opacity = 1; const k0 = tmpKey(m, mod); const k = k0 && ((ei ? 'E' : '') + (op ? 'O' : '') + k0); if (k) { let w = WHITE.get(k); if (!w) { w = m.clone(); w.color.setRGB(1, 1, 1); if (ei) w.emissiveIntensity = 1; if (op) w.opacity = 1; if (w.transparent) w.depthWrite = false; if (ei || op) eiHook(w, ei, op); WHITE.set(k, w) } r = { k, w, ei, op } } } } catch (e) { r = null } KNC.set(m, r); return r }
// 不會動的東西：同一張圖、只是貼的位置或重複次數不同（例如大樓窗戶），也當成同款，貼法直接算進形狀裡
const KUV = new WeakMap(), TC = new Map();
const TEXK = ['wrapS', 'wrapT', 'magFilter', 'minFilter', 'anisotropy', 'colorSpace', 'flipY', 'generateMipmaps', 'premultiplyAlpha', 'unpackAlignment', 'format', 'type', 'internalFormat'];
const OTHERMAPS = ['emissiveMap', 'alphaMap', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'bumpMap', 'lightMap', 'clearcoatMap', 'clearcoatNormalMap', 'clearcoatRoughnessMap', 'specularMap', 'displacementMap', 'sheenColorMap', 'sheenRoughnessMap', 'transmissionMap', 'thicknessMap', 'iridescenceMap', 'anisotropyMap', 'specularIntensityMap', 'specularColorMap', 'iridescenceThicknessMap'];
function noColorUV(m) {
  if (KUV.has(m)) return KUV.get(m); let r = null;
  try {
    const t = m.map;
    if (t && t.isTexture && !t.isVideoTexture && !t.isCubeTexture && t.source && t.channel === 0 && OTHERMAPS.every(k => !m[k] || (k === 'emissiveMap' && m[k] === t)) && m.color && !m.vertexColors && (t.wrapS === 1000 || (t.offset.x === 0 && t.offset.y === 0 && t.repeat.x === 1 && t.repeat.y === 1 && t.rotation === 0))) {
      const tk = t.source.uuid + '|' + TEXK.map(k => t[k]).join(); let T = TC.get(tk);
      if (!T) { T = t.clone(); T.offset.set(0, 0); T.repeat.set(1, 1); T.rotation = 0; T.center.set(0, 0); T.matrixAutoUpdate = true; T.updateMatrix(); TC.set(tk, T) }
      const mod = { color: 1, map: T }; if (m.emissiveMap === t) mod.emissiveMap = T; const k = tmpKey(m, mod);
      if (k) { let w = WHITE.get('U' + k); if (!w) { w = m.clone(); w.color.setRGB(1, 1, 1); w.map = T; if (m.emissiveMap === t) w.emissiveMap = T; WHITE.set('U' + k, w) } r = { k: 'U' + k, w, ei: false, uv: true } }
    }
  } catch (e) { r = null }
  if (!r) r = noColor(m); KUV.set(m, r); return r;
}
// 一閃一閃的小燈：亮度由每一個東西自己帶（材質裡加一個小欄位，畫法一樣）
function eiHook(w, ei, op) { w.onBeforeCompile = sh => { let v = sh.vertexShader, f = sh.fragmentShader; if (ei) { v = 'attribute float wyEI;\nvarying float vWyEI;\n' + v.replace('void main() {', 'void main() {\n vWyEI = wyEI;'); f = 'varying float vWyEI;\n' + f.replace('vec3 totalEmissiveRadiance = emissive;', 'vec3 totalEmissiveRadiance = emissive * vWyEI;') } if (op) { v = 'attribute float wyOP;\nvarying float vWyOP;\n' + v.replace('void main() {', 'void main() {\n vWyOP = wyOP;'); f = 'varying float vWyOP;\n' + f.replace('vec4 diffuseColor = vec4( diffuse, opacity );', 'vec4 diffuseColor = vec4( diffuse, opacity * vWyOP );') } sh.vertexShader = v; sh.fragmentShader = f }; w.customProgramCacheKey = () => 'wy' + (ei ? 'EI' : '') + (op ? 'OP' : '') }
// 原本材質常被動畫改的設定：有變就整批拆回
const msig = (m, noEI, noOP) => Array.isArray(m) ? m.map(x => msig1(x)).join('|') : msig1(m, noEI, noOP);
const hn = t => { let h = 2166136261 >>> 0; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return h >>> 0 };
/* v555 知識島記憶體：材質特徵每一格都要算，原本每次都組一串文字（大量垃圾，手機記憶體一直衝高）；改成直接用數字算，結果一樣，不產生垃圾 */
const _F = new Float64Array(1), _U = new Uint32Array(_F.buffer);
/* v564 數字保持在手機可以直接存的小整數範圍（原本每算一次就產生一個暫時數字物件）；比對結果相同 */
const _mx = (h, v) => { _F[0] = +v || 0; h = Math.imul(h ^ _U[0], 16777619); return Math.imul(h ^ _U[1], 16777619) & 0x3fffffff };
const msig1 = (m, noEI, noOP) => { let h = 2166136261 & 0x3fffffff; const mp = m.map;
  h = _mx(h, noOP ? 0 : m.opacity); h = _mx(h, m.transparent ? 1 : 0); h = _mx(h, m.visible ? 1 : 0); h = _mx(h, m.side); h = _mx(h, m.depthTest ? 1 : 0); h = _mx(h, m.depthWrite ? 1 : 0);
  h = _mx(h, noEI ? 0 : m.emissiveIntensity); h = _mx(h, m.emissive ? m.emissive.getHex() : 0); h = _mx(h, m.roughness); h = _mx(h, m.metalness); h = _mx(h, mp ? 1 : 0);
  if (mp) { h = _mx(h, mp.offset.x); h = _mx(h, mp.offset.y); h = _mx(h, mp.repeat.x); h = _mx(h, mp.repeat.y); h = _mx(h, mp.rotation) }
  h = _mx(h, m.envMapIntensity); h = _mx(h, m.blending); h = _mx(h, m.alphaTest); return h };
const msig0 = (m, noEI, noOP) => [noOP ? 0 : m.opacity, m.transparent, m.visible, m.side, m.depthTest, m.depthWrite, noEI ? 0 : m.emissiveIntensity, m.emissive ? m.emissive.getHex() : 0, m.roughness, m.metalness, m.map, m.map ? m.map.offset.x + ',' + m.map.offset.y + ',' + m.map.repeat.x + ',' + m.map.repeat.y + ',' + m.map.rotation : '', m.envMapIntensity, m.blending, m.alphaTest].join();
let SNAP = new Map(), MS0 = new Map(); let G = []; const _m = new Matrix4(), FLIP = new Matrix4().makeScale(-1, 1, 1);
const anc = o => { const a = []; let p = o; while (p) { a.push(p); p = p.parent } return a };
const shown = (a, from = 0) => { for (let i = from; i < a.length; i++) if (!a[i].visible) return false; return true };
const close = (e, s) => { for (let i = 0; i < 16; i++) { const d = e[i] - s[i]; if (d > 1e-5 || d < -1e-5) return false } return true };
let INV = new Map(); const inv = a => { let m = INV.get(a); if (!m) { m = new Matrix4().copy(a.matrixWorld).invert(); INV.set(a, m) } return m };
const rel = (o, a) => _m.copy(inv(a)).multiply(o.matrixWorld).elements.slice();
function cands(sc, allowT, allowArr) {
  const L = [];
  sc.traverse(o => {
    if (o.isMesh && !live(o, sc) && window.__wyHid === 0) return; /* 12-02：現在藏起來、等一下才出現的也一起合併（原本出現後會多畫好幾百次，記憶體測過沒有變多） */
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.isBatchedMesh || o.__inst || o.__noInst) return;
    const m = o.__m, g = o.__g; if (!m || !g || !g.isBufferGeometry) return;
    if (Array.isArray(m)) { if (!allowArr || !m.length || !g.groups.length || m.some(x => !x || !x.isMaterial || x.transparent || x.isShaderMaterial || x.isRawShaderMaterial || !keyOk(x))) return; if (g.isInstancedBufferGeometry || g.drawRange.start !== 0 || g.drawRange.count !== Infinity || Object.keys(g.morphAttributes).length || o.layers.mask !== 1 || Object.prototype.hasOwnProperty.call(o, 'onBeforeRender')) return; L.push(o); return }
    if (!m.isMaterial) return;
    if ((m.transparent && (!allowT || window.__wyNoT)) || m.isShaderMaterial || m.isRawShaderMaterial || m.isSpriteMaterial || m.isPointsMaterial || m.isLineBasicMaterial) return;
    if (g.isInstancedBufferGeometry || g.drawRange.start !== 0 || g.drawRange.count !== Infinity || Object.keys(g.morphAttributes).length) return;
    if (o.morphTargetInfluences && o.morphTargetInfluences.length) return;
    if (Object.prototype.hasOwnProperty.call(o, 'onBeforeRender') || Object.prototype.hasOwnProperty.call(o, 'onAfterRender')) return;
    if (o.layers.mask !== 1 || o.isLine || o.isPoints) return;
    L.push(o);
  });
  return L;
}
// 第一次：記下每個東西相對每一層上層的位置
export function mark(sc) { sc.updateMatrixWorld(); INV = new Map(); for (const o of cands(sc, true, true)) MS0.set(o, msig(o.__m)); for (const o of cands(sc)) { const A = anc(o); SNAP.set(o, { A, r: A.slice(1).map(a => rel(o, a)), v: shown(A) }) } }
// 第二次：找出「相對某一層一直沒變」的最上層當作跟隨的對象，同款的一批一批合起來
export function build(sc) {
  const t0 = performance.now(); sc.updateMatrixWorld(); INV = new Map();
  let n = 0, gs = 0;
  const sig = o => (o.castShadow ? 1 : 0) + '' + (o.receiveShadow ? 1 : 0) + '|' + o.renderOrder;
  // 第一招：同形狀＋同材質（只差顏色也算）很多個的東西，一次畫一整批（會動的也可以，每張畫面照原本位置更新）
  const dynPass = (list, min) => {
    const D = new Map();
    // 同一種材質有好幾種小形狀的，留給第五招整包黏在一起（次數更少）
    let skip = null; if (min === BIG && !window.__wyNoMov) { const SC1 = new Map(); for (const q of list) if (!Array.isArray(q.__m)) { const k = shape(q.__g).k; SC1.set(k, (SC1.get(k) || 0) + 1) } const MK = new Map(); for (const o of list) { if (Array.isArray(o.__m)) continue; const nc = noColor(o.__m); const k = (nc ? 'c' + nc.k + '|' + o.__m.opacity + '|' + o.__m.emissiveIntensity : o.__m.id) + '|' + sig(o); let e = MK.get(k); if (!e) { e = { sh: new Set(), v: 0 }; MK.set(k, e) } e.sh.add(shape(o.__g).k); e.v += o.__g.attributes.position ? o.__g.attributes.position.count : 1e9 } skip = new Set(); for (const o of list) { if (Array.isArray(o.__m)) { if (o.__g.index && o.__m.every(x => x && !x.transparent)) skip.add(o); continue } const nc = noColor(o.__m); if (nc && (nc.ei || nc.op) && MS0.get(o) !== msig(o.__m)) continue; { const g = o.__g; const cnt = SC1.get(shape(g).k) || 0; if (cnt >= REP && g.attributes.position && g.attributes.position.count * cnt > REPV) continue; if (!g.attributes.position || g.attributes.position.count > MVMAX || Object.keys(g.attributes).some(k => k === 'tangent' || g.attributes[k].isInterleavedBufferAttribute)) continue } const e = MK.get((nc ? 'c' + nc.k + '|' + o.__m.opacity + '|' + o.__m.emissiveIntensity : o.__m.id) + '|' + sig(o)); if (e && e.sh.size >= 2 && e.v <= MOVV) skip.add(o) } }
    for (const o of list) {
      if (skip && skip.has(o)) continue;
      const neg = o.matrixWorld.determinant() < 0; const arr = Array.isArray(o.__m); const nc = arr ? null : noColor(o.__m); const sh = shape(o.__g);
      const key = sh.k + '|' + (arr ? 'A' + o.__m.map(keyM).join(',') : nc ? 'c' + nc.k : o.__m.id) + '|' + sig(o) + '|' + (neg ? 1 : 0);
      let b = D.get(key); if (!b) { b = { dyn: true, nk: nc ? nc.k : null, g: sh.c, m: nc ? nc.w : o.__m, col: !!nc, ei: !!(nc && nc.ei), op: !!(nc && nc.op), neg, flip: neg, o: [] }; D.set(key, b) } b.o.push({ o, P: o.parent, om: o.__m, g0: o.__g, S: sh.S, ms: msig(o.__m, nc && nc.ei, nc && nc.op), lc: -1, le: -1, ei: 1, lo: -1, op: 1 });
    }
    for (const b of D.values()) {
      if (b.o.length < min) continue;
      let gg = b.g; if (b.ei || b.op) { gg = new BufferGeometry(); for (const k in b.g.attributes) gg.setAttribute(k, b.g.attributes[k]); if (b.g.index) gg.setIndex(b.g.index); if (b.ei) gg.setAttribute('wyEI', new InstancedBufferAttribute(new Float32Array(b.o.length), 1)); if (b.op) gg.setAttribute('wyOP', new InstancedBufferAttribute(new Float32Array(b.o.length), 1)); gg.boundingSphere = b.g.boundingSphere; gg.boundingBox = b.g.boundingBox }
      const im = new InstancedMesh(gg, b.m, b.o.length); const f = b.o[0].o;
      im.castShadow = f.castShadow; im.receiveShadow = f.receiveShadow; im.renderOrder = f.renderOrder; im.frustumCulled = false; im.matrixAutoUpdate = false; im.__wyInst = true;
      if (b.neg) im.matrix.copy(FLIP);
      if (b.col) im.instanceColor = new InstancedBufferAttribute(new Float32Array(b.o.length * 3), 3);
      b.o.forEach(x => { x.o.__inst = im; x.o.layers.mask = 0 });
      compact(b, b.m.transparent ? new Float32Array(b.o.length * 16) : im.instanceMatrix.array);
      const xx = { im, b, sc }; dyn(xx, true); sc.add(im); im.updateMatrixWorld(true); G.push(xx); n += b.o.length; gs++;
    }
  };
  if (!window.__wyStaticFirst) dynPass(cands(sc, true, true), BIG);
  // 第二招：不會動的東西，材質一樣（只差顏色也算）就黏成一塊，不管形狀
  const C = new Map();
  for (const o of cands(sc)) {
    const s = SNAP.get(o); if (!s || !s.v) continue; const A = anc(o); if (A.length !== s.A.length || A.some((a, i) => a !== s.A[i]) || !shown(A)) continue;
    const dt = Math.abs(o.matrixWorld.determinant()); if (!(dt > 1e-9)) continue;
    let k = -1; for (let i = A.length - 2; i >= 0; i--) { const ad = Math.abs(A[i + 1].matrixWorld.determinant()); if (!(ad > 1e-4) || ad > 1e8) continue; const r = rel(o, A[i + 1]); if (close(r, s.r[i])) { k = i + 1; break } } if (k < 0) continue;
    const an = A[k]; const r = rel(o, an); const g = o.__g; const nc = noColorUV(o.__m); if (!window.__wyNoMov && !(nc && nc.uv)) continue; /* 12-02：其他的交給第五招（會動、會隱藏也不用拆） */
    if (!g.attributes.position || g.attributes.position.count > VMAX) continue;
    let names = Object.keys(g.attributes).sort(); if (nc) names = names.filter(k => k !== 'color'); if (names.includes('tangent')) continue;
    if (names.some(k => { const a = g.attributes[k]; return a.isInterleavedBufferAttribute || !a.array })) continue;
    const gs2 = names.map(k => k + g.attributes[k].itemSize + (g.attributes[k].normalized ? 'N' : '') + g.attributes[k].array.constructor.name).join() + (g.index ? '|i' : '|n');
    const eiv = nc && nc.ei ? o.__m.emissiveIntensity : null;
    const key = an.id + '|' + (nc ? 'c' + nc.k + '|' + eiv : o.__m.id) + '|' + sig(o) + '|' + (o.frustumCulled ? 1 : 0) + '|' + gs2;
    let c = C.get(key); if (!c) { c = { an, AA: anc(an), m: nc ? vcMat(nc, eiv) : o.__m, vc: !!nc, uvb: !!(nc && nc.uv), names, idx: !!g.index, o: [] }; C.set(key, c) }
    c.o.push({ o, A, k, r, g0: g, om: o.__m, ms: msig(o.__m), hex: o.__m.color ? o.__m.color.getHex() : 0 });
  }
  const mergeC = c => {
    let nv = 0, ni = 0; for (const x of c.o) { const g = x.g0; nv += g.attributes.position.count; ni += g.index ? g.index.count : 0 }
    const geo = new BufferGeometry(); const M4 = new Matrix4(), N3 = new Matrix3(), v = new Vector3();
    for (const k of c.names) { const a0 = c.o[0].g0.attributes[k]; geo.setAttribute(k, new BufferAttribute(new a0.array.constructor(nv * a0.itemSize), a0.itemSize, a0.normalized)) }
    if (c.vc) geo.setAttribute('color', new BufferAttribute(new Float32Array(nv * 3), 3));
    if (c.lay) geo.setAttribute('wyL', new BufferAttribute(new Float32Array(nv), 1));
    const IX = c.idx ? new (nv > 65535 ? Uint32Array : Uint16Array)(ni) : null;
    let ov = 0, oi = 0;
    for (const x of c.o) {
      const g = x.g0; M4.fromArray(x.r); N3.getNormalMatrix(M4); const neg = M4.determinant() < 0; const cnt = g.attributes.position.count;
      for (const k of c.names) {
        const a = g.attributes[k], d = geo.attributes[k], is = a.itemSize;
        if (k === 'position') { for (let i = 0; i < cnt; i++) { v.fromBufferAttribute(a, i).applyMatrix4(M4); d.setXYZ(ov + i, v.x, v.y, v.z) } }
        else if (k === 'normal') { for (let i = 0; i < cnt; i++) { v.fromBufferAttribute(a, i).applyMatrix3(N3).normalize(); d.setXYZ(ov + i, v.x, v.y, v.z) } }
        else if (k === 'uv' && c.uvb) { const t = x.om.map; t.updateMatrix(); const e = t.matrix.elements; for (let i = 0; i < cnt; i++) { const u = a.getX(i), w = a.getY(i); d.setXY(ov + i, e[0] * u + e[3] * w + e[6], e[1] * u + e[4] * w + e[7]) } }
        else d.array.set(a.array.subarray(0, cnt * is), ov * is);
      }
      if (c.lay) geo.attributes.wyL.array.fill(x.lay, ov, ov + cnt);
      if (c.vc) { const cc = x.om.color, ca = geo.attributes.color.array; for (let i = 0; i < cnt; i++) { ca[(ov + i) * 3] = cc.r; ca[(ov + i) * 3 + 1] = cc.g; ca[(ov + i) * 3 + 2] = cc.b } }
      if (IX) { const s0 = g.index.array; for (let i = 0; i < s0.length; i += 3) { IX[oi + i] = s0[i] + ov; IX[oi + i + 1] = s0[neg ? i + 2 : i + 1] + ov; IX[oi + i + 2] = s0[neg ? i + 1 : i + 2] + ov } oi += s0.length }
      else if (neg) { for (const k of [...c.names, ...(c.vc ? ['color'] : []), ...(c.lay ? ['wyL'] : [])]) { const d = geo.attributes[k], is = d.itemSize; for (let i = 0; i < cnt; i += 3) for (let j = 0; j < is; j++) { const p = (ov + i + 1) * is + j, q = (ov + i + 2) * is + j, t = d.array[p]; d.array[p] = d.array[q]; d.array[q] = t } } }
      ov += cnt;
    }
    if (IX) geo.setIndex(new BufferAttribute(IX, 1));
    geo.computeBoundingSphere(); geo.computeBoundingBox();
    /* 記憶體：黏好的形狀送進顯示卡後，手機記憶體裡那份就放掉 */ for (const k in geo.attributes) geo.attributes[k].onUpload(FREE); if (geo.index) geo.index.onUpload(FREE);
    const me = new Mesh(geo, c.m); const f = c.o[0].o; me.castShadow = f.castShadow; me.receiveShadow = f.receiveShadow; me.renderOrder = f.renderOrder; me.frustumCulled = f.frustumCulled; me.matrixAutoUpdate = false; me.__wyInst = true;
    const b = { an: c.an, AA: c.AA, m: c.m, g: null, o: c.o, merged: true, vc: c.vc, flip: false };
    c.o.forEach(x => { x.o.__inst = me; x.o.layers.mask = 0 });
    const xx = { im: me, b, sc }; place(xx); sc.add(me); G.push(xx); n += c.o.length; gs++;
    };
  if (window.__wyNoMov) for (const c of C.values()) if (c.o.length >= 2) mergeC(c);
  // 第二招之二：不會動、各自貼不同圖（例如每棟大樓各自的窗戶圖）但其他都一樣的：圖疊成一疊，一次畫完
  if (window.__wyR && !window.__wyNoArr) {
    const C2 = new Map();
    for (const c of C.values()) {
      if (c.o.length !== 1 || !c.uvb) continue; const x = c.o[0], m = x.om, t = m.map, im = t.image; if (!im || !(im.width > 0)) continue;
      const k2 = keyNoMap(m); if (!k2) continue;
      const key = c.an.id + '|' + k2 + '|' + sig(x.o) + '|' + (x.o.frustumCulled ? 1 : 0) + '|' + c.names.join() + '|' + c.idx + '|' + im.width + 'x' + im.height + '|' + TEXK.map(k => t[k]).join();
      let d = C2.get(key); if (!d) { d = { an: c.an, AA: c.AA, vc: true, uvb: true, lay: true, names: c.names, idx: c.idx, o: [], src: [] }; C2.set(key, d) }
      let li = d.src.indexOf(t.source); if (li < 0) { li = d.src.length; d.src.push(t.source) } x.lay = li; d.o.push(x);
    }
    window.__wyDbg = { C: C.size, c1: [...C.values()].filter(c => c.o.length === 1).length, c1uv: [...C.values()].filter(c => c.o.length === 1 && c.uvb).length, C2: [...C2.values()].map(d => d.o.length) };
    for (const d of C2.values()) {
      if (d.o.length < 2 || d.src.length > 64) continue;
      if (window.__wyOneArr) { d.src = [d.src[0]]; d.o.forEach(x => { x.lay = 0 }) } /* 陳老闆 12-02：雲上大廈大樓共用一張窗戶圖，省記憶體 */
      try { d.m = arrMat(d); mergeC(d); for (const x of d.o) x.om.map.__wyArr = true } catch (e) { console.warn('arr', e) }
    }
  }
  // 第五招：會動、形狀各不相同、但材質一樣的東西（例如每根粗細不同、各自搖晃的竹子）：黏成一塊，每個的位置每張畫面照原本更新
  window.__wyMovDbg = { shadow: !!(window.__wyR && window.__wyR.shadowMap.enabled) };
  if (!window.__wyNoMov) {
    const MV = new Map();
    const addPiece = (o, m, g, part) => {
      const R = window.__wyMovRej = window.__wyMovRej || {}; const rj = k => { if (part) R[k] = (R[k] || 0) + 1 };
      const nc = noColorUV(m); if (nc && (nc.ei || nc.op) && MS0.get(o) !== msig(o.__m)) return rj('anim'); /* 會閃的小燈留給第一招 */
      if (!g.attributes.position || g.attributes.position.count > MVMAX) return rj('vmax');
      let names = Object.keys(g.attributes).sort(); if (nc) names = names.filter(k => k !== 'color'); if (names.includes('tangent') || names.some(k => g.attributes[k].isInterleavedBufferAttribute || !g.attributes[k].array)) return rj('attr');
      const key = (nc ? 'c' + nc.k + '|' + m.opacity + '|' + m.emissiveIntensity : m.id) + '|' + sig(o) + '|' + names.map(k => k + g.attributes[k].itemSize + g.attributes[k].array.constructor.name).join() + (g.index ? '|i' : '|n');
      let c = MV.get(key); if (!c) { c = { nc, uv: !!(nc && nc.uv), names, idx: !!g.index, o: [] }; MV.set(key, c) } c.o.push({ o, m, g, part });
    };
    /* 記憶體：同一個形狀重複很多個的，交給「一次畫一整批」（不用複製形狀），這裡只黏形狀各不相同的 */
    const SC = new Map(); for (const o of cands(sc, true, true)) { const k = shape(o.__g).k; SC.set(k, (SC.get(k) || 0) + 1) }
    for (const o of cands(sc, true, true)) {
      const m = o.__m, g = o.__g;
      if (!Array.isArray(m) && (SC.get(shape(g).k) || 0) >= REP && g.attributes.position && g.attributes.position.count * SC.get(shape(g).k) > REPV) continue;
      if (Array.isArray(m)) { const R = window.__wyMovRej = window.__wyMovRej || {};  const used = new Set(); for (const gr of g.groups) { const mm = m[gr.materialIndex]; if (!mm || mm.transparent) continue; used.add(gr) } if (used.size !== g.groups.length) { R.trans = (R.trans || 0) + 1; continue } R.arrOK = (R.arrOK || 0) + 1; for (const gr of g.groups) addPiece(o, m[gr.materialIndex], g, { start: gr.start, count: Math.min(gr.count, (g.index ? g.index.count : g.attributes.position.count) - gr.start), mi: gr.materialIndex }) }
      else addPiece(o, m, g, null);
    }
    /* 多材質的東西：每一面都要能合，才把整個東西交出去 */
    { const ok = new Map(); for (const c of MV.values()) for (const pc of c.o) { if (!pc.part) continue; const v = ok.get(pc.o) || { n: 0, good: 0 }; v.n++; if (c.o.length <= 1000) v.good++; ok.set(pc.o, v) } for (const c of MV.values()) c.o = c.o.filter(pc => { if (!pc.part) return true; const v = ok.get(pc.o); return v.good === v.n && v.n === (Array.isArray(pc.o.__m) ? pc.o.__g.groups.length : 0) }) }
    window.__wyMovDbg = { groups: MV.size, sizes: [...MV.values()].map(c => c.o.length).filter(v => v > 1).slice(0, 20), err: null };
    for (const c of MV.values()) { if ((c.o.length < 2 && !(c.o.length === 1 && c.o[0].part)) || c.o.length > 1000) continue; try { movBatch(c, sc); n += c.o.length; gs++ } catch (e) { window.__wyMovDbg.err = String(e.stack || e).slice(0, 300); console.warn('mov', e) } }
  }
  // 第三招：剩下同形狀的（兩個以上），也一次畫一批
  dynPass(cands(sc, true, true), 2);
  // 第四招：小星星、光點這類一直面向鏡頭的小圖片（sprite），同一張圖的一次畫完
  { const SP = new Map(); sc.traverse(o => { if (!o.isSprite || o.__inst || o.__noInst || o.layers.mask !== 1 || Object.prototype.hasOwnProperty.call(o, 'onBeforeRender')) return; const m = o.material; if (!m || !m.isSpriteMaterial || !m.sizeAttenuation || o.center.x !== .5 || o.center.y !== .5) return; const sm = sprMat(m); if (!sm) return; const key = sm.k + '|' + o.renderOrder; let b = SP.get(key); if (!b) { b = { dyn: true, spr: true, g: QUAD, m: sm.w, col: true, op: true, ei: false, neg: false, flip: false, o: [] }; SP.set(key, b) } b.o.push({ o, P: o.parent, om: m, ms: msig(m, false, true), lc: -1, lo: -1, op: 1 }) });
    for (const b of SP.values()) { if (b.o.length < 2) continue; const gg = new BufferGeometry(); for (const k in QUAD.attributes) gg.setAttribute(k, QUAD.attributes[k]); gg.setIndex(QUAD.index); gg.setAttribute('wyOP', new InstancedBufferAttribute(new Float32Array(b.o.length), 1)); const im = new InstancedMesh(gg, b.m, b.o.length); im.frustumCulled = false; im.matrixAutoUpdate = false; im.renderOrder = b.o[0].o.renderOrder; im.__wyInst = true; im.instanceColor = new InstancedBufferAttribute(new Float32Array(b.o.length * 3), 3); b.o.forEach(x => { x.o.__inst = im; x.o.layers.mask = 0 }); compact(b, new Float32Array(b.o.length * 16)); const xx = { im, b, sc }; dyn(xx, true); sc.add(im); G.push(xx); n += b.o.length; gs++ } }
  // 記憶體：被合併、現在不用畫的原本形狀，先從顯示卡放掉（要拆回來時會自動重新送上去）
  { const used = new Set(); sc.traverse(o => { if ((o.isMesh || o.isLine || o.isPoints || o.isSprite) && o.layers.mask !== 0) { const g = o.__g || o.geometry; if (g) used.add(g) } }); const hid = new Set(); sc.traverse(o => { if (o.isMesh && o.layers.mask === 0 && o.__inst) { const g = o.__g; if (g && !used.has(g)) hid.add(g) } }); hid.forEach(g => g.dispose());
    const ut = new Set(); const TK = ['map', ...OTHERMAPS, 'envMap', 'matcap', 'specularMap']; sc.traverse(o => { if (o.layers.mask === 0) return; const m = o.__m || o.material; (Array.isArray(m) ? m : [m]).forEach(mm => { if (mm) TK.forEach(k => { if (mm[k]) ut.add(mm[k]) }) }) }); if (sc.background && sc.background.isTexture) ut.add(sc.background); if (sc.environment) ut.add(sc.environment);
    sc.traverse(o => { if (o.isMesh && o.layers.mask === 0 && o.__inst) { const m = o.__m; if (m && m.map && m.map.__wyArr && !ut.has(m.map)) m.map.dispose() } }) }
  SNAP = new Map(); MS0 = new Map(); /* 記憶體：比對用的暫存資料用完就丟 */
  return { n, groups: gs, ms: Math.round(performance.now() - t0) };
}
const BIG = 6, VMAX = 4000, MOVV = 40000, MVMAX = 20000, REP = 4;
let REPV = 3000; try { if (window.__wyRepV) REPV = window.__wyRepV } catch (e) { }
// 貼圖疊成一疊（每張一層），材質改成依每個點的層數取圖
const NOMAP = new WeakMap();
function keyNoMap(m) { if (NOMAP.has(m)) return NOMAP.get(m); let k = null; try { const em = m.emissiveMap === m.map; if (OTHERMAPS.every(q => !m[q] || (q === 'emissiveMap' && em)) && m.color && !m.vertexColors) { const k0 = tmpKey(m, { color: 1, map: null, emissiveMap: null }); if (k0) k = 'A' + (em ? 'E' : '') + k0 + '|' + m.map.colorSpace } } catch (e) { } NOMAP.set(m, k); return k }
function arrTex(d, t0, W, H, L) {
  const data = new Uint8Array(W * H * 4 * L); const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const cx = cv.getContext('2d', { willReadFrequently: true });
  d.src.forEach((src, i) => { cx.save(); cx.clearRect(0, 0, W, H); if (t0.flipY) { cx.translate(0, H); cx.scale(1, -1) } cx.drawImage(src.data, 0, 0, W, H); cx.restore(); data.set(cx.getImageData(0, 0, W, H).data, i * W * H * 4) }); cv.width = cv.height = 0;
  const T = new DataArrayTexture(data, W, H, L); T.colorSpace = t0.colorSpace; T.wrapS = t0.wrapS; T.wrapT = t0.wrapT; T.magFilter = t0.magFilter; T.minFilter = t0.minFilter; T.anisotropy = t0.anisotropy; T.generateMipmaps = t0.generateMipmaps; T.needsUpdate = true; T.onUpdate = freeImg /* 記憶體：送進顯示卡後放掉 */;
  return T;
}
function freeImg(t) { t.image.data = new Uint8Array(0) }
function arrMat(d) {
  const t0 = d.o[0].om.map, im0 = t0.image; const cap = (window.__wyR.capabilities.maxTextureSize) || 512; const sc = Math.min(1, cap / Math.max(im0.width, im0.height));
  const W = Math.max(1, Math.floor(im0.width * sc)), H = Math.max(1, Math.floor(im0.height * sc)); const L = d.src.length;
  const T = arrTex(d, t0, W, H, L);
  const m = d.o[0].om.clone(); m.color.setRGB(1, 1, 1); m.vertexColors = true; const dm = new DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); dm.colorSpace = t0.colorSpace; dm.needsUpdate = true; m.map = dm; const em = d.o[0].om.emissiveMap === t0; if (em) m.emissiveMap = dm;
  m.onBeforeCompile = sh => { sh.uniforms.wyArr = { value: T }; sh.vertexShader = 'attribute float wyL;\nvarying float vWyL;\n' + sh.vertexShader.replace('void main() {', 'void main() {\n vWyL = wyL;'); sh.fragmentShader = 'uniform highp sampler2DArray wyArr;\nvarying float vWyL;\n' + sh.fragmentShader.replace('#include <map_fragment>', ShaderChunk.map_fragment).replace('#include <emissivemap_fragment>', ShaderChunk.emissivemap_fragment).replace('vec4 sampledDiffuseColor = texture2D( map, vMapUv );', 'vec4 sampledDiffuseColor = texture( wyArr, vec3( vMapUv, floor( vWyL + 0.5 ) ) );').replace('vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );', 'vec4 emissiveColor = texture( wyArr, vec3( vEmissiveMapUv, floor( vWyL + 0.5 ) ) );') };
  m.customProgramCacheKey = () => 'wyArr' + T.id; m.__wyArrT = T; return m;
}
const QUAD = new PlaneGeometry(1, 1), _r = new Matrix4(); let CAM = null; export const setCam = c => { CAM = c };
const SPK = new WeakMap(); function sprMat(m) { if (SPK.has(m)) return SPK.get(m); let r = null; try { const w = new MeshBasicMaterial({ map: m.map, alphaMap: m.alphaMap, transparent: m.transparent, depthTest: m.depthTest, depthWrite: m.depthWrite, blending: m.blending, alphaTest: m.alphaTest, fog: m.fog, toneMapped: m.toneMapped, premultipliedAlpha: m.premultipliedAlpha, visible: true, colorWrite: m.colorWrite, blendSrc: m.blendSrc, blendDst: m.blendDst, blendEquation: m.blendEquation }); const k0 = keyM(w); if (k0) { const k = 'SP' + k0; let ww = WHITE.get(k); if (!ww) { ww = w; ww.depthWrite = false; eiHook(ww, false, true); WHITE.set(k, ww) } r = { k, w: ww } } } catch (e) { } SPK.set(m, r); return r }

// 會動的黏成一塊：每個點帶「我是第幾個」，位置從一張小表（每張畫面更新）讀出來
function movBatch(c, sc) {
  const P = c.o; /* 每一塊：{o 物件, m 材質, g 形狀, part 多材質的一面} */
  const sub = pc => { const g = pc.g; if (!pc.part) return { cnt: g.attributes.position.count, map: null, idx: g.index ? g.index.array : null }; if (!g.index) { const mp = []; for (let i = pc.part.start; i < pc.part.start + pc.part.count; i++) mp.push(i); return { cnt: mp.length, map: mp, idx: null } } const ia = g.index.array, mp = new Map(), out = []; for (let i = pc.part.start; i < pc.part.start + pc.part.count; i++) { let v = mp.get(ia[i]); if (v === undefined) { v = mp.size; mp.set(ia[i], v) } out.push(v) } const inv = new Array(mp.size); mp.forEach((v, k) => { inv[v] = k }); return { cnt: mp.size, map: inv, idx: out } };
  const S = P.map(sub); let nv = 0, ni = 0; S.forEach(x => { nv += x.cnt; ni += x.idx ? x.idx.length : 0 });
  const geo = new BufferGeometry();
  for (const k of c.names) { const a0 = P[0].g.attributes[k]; geo.setAttribute(k, new BufferAttribute(new a0.array.constructor(nv * a0.itemSize), a0.itemSize, a0.normalized)) }
  const one = c.nc && P.every(pc => pc.m.color.getHex() === P[0].m.color.getHex()); const vc = c.nc && !one; /* 顏色全部一樣就不用每個點帶顏色 */
  if (vc) geo.setAttribute('color', new BufferAttribute(new Uint16Array(nv * 3), 3, true));
  geo.setAttribute('wyB', new BufferAttribute(P.length < 65536 ? new Uint16Array(nv) : new Float32Array(nv), 1));
  const IX = c.idx ? new (nv > 65535 ? Uint32Array : Uint16Array)(ni) : null; let ov = 0, oi = 0;
  P.forEach((pc, bi) => { const o = pc.o, g = pc.g, x = S[bi], cnt = x.cnt;
    for (const k of c.names) { const a = g.attributes[k], d = geo.attributes[k], is = a.itemSize;
      if (k === 'uv' && c.uv) { const t = pc.m.map; t.updateMatrix(); const e = t.matrix.elements; for (let i = 0; i < cnt; i++) { const si = x.map ? x.map[i] : i; const u = a.getX(si), w = a.getY(si); d.setXY(ov + i, e[0] * u + e[3] * w + e[6], e[1] * u + e[4] * w + e[7]) } }
      else if (!x.map) d.array.set(a.array.subarray(0, cnt * is), ov * is);
      else for (let i = 0; i < cnt; i++) { const si = x.map[i]; for (let j = 0; j < is; j++) d.array[(ov + i) * is + j] = a.array[si * is + j] } }
    if (vc) { const cc = pc.m.color, ca = geo.attributes.color.array, q = v => Math.round(Math.min(1, Math.max(0, v)) * 65535); for (let i = 0; i < cnt; i++) { ca[(ov + i) * 3] = q(cc.r); ca[(ov + i) * 3 + 1] = q(cc.g); ca[(ov + i) * 3 + 2] = q(cc.b) } }
    geo.attributes.wyB.array.fill(bi, ov, ov + cnt);
    const ng = o.matrixWorld.determinant() < 0; pc.neg = ng;
    if (IX) { const s0 = x.idx; for (let i = 0; i + 2 < s0.length; i += 3) { IX[oi + i] = s0[i] + ov; IX[oi + i + 1] = s0[ng ? i + 2 : i + 1] + ov; IX[oi + i + 2] = s0[ng ? i + 1 : i + 2] + ov } oi += s0.length }
    else if (ng) { for (const k of [...c.names, ...(vc ? ['color'] : []), 'wyB']) { const d = geo.attributes[k], is = d.itemSize; for (let i = 0; i < cnt; i += 3) for (let j = 0; j < is; j++) { const p = (ov + i + 1) * is + j, q = (ov + i + 2) * is + j, t = d.array[p]; d.array[p] = d.array[q]; d.array[q] = t } } }
    ov += cnt });
  if (IX) geo.setIndex(new BufferAttribute(IX, 1));
  geo.boundingSphere = new Sphere(new Vector3(), 1e6); geo.boundingBox = new Box3(new Vector3(-1e6, -1e6, -1e6), new Vector3(1e6, 1e6, 1e6));
  for (const k in geo.attributes) geo.attributes[k].onUpload(FREE); if (geo.index) geo.index.onUpload(FREE);
  const n = P.length, W = Math.min(256, n * 4), H = Math.ceil(n * 4 / W); /* 小表不能超過貼圖上限 */ const tex = new DataTexture(new Float32Array(W * H * 4), W, H, RGBAFormat, FloatType); tex.minFilter = tex.magFilter = NearestFilter; tex.generateMipmaps = false; tex.needsUpdate = true;
  const m0 = P[0].m; const m = m0.clone(); if (m.transparent) m.depthWrite = false; if (vc) { m.color.setRGB(1, 1, 1); m.vertexColors = true } if (c.uv) { m.map = c.nc.w.map; if (m0.emissiveMap === m0.map) m.emissiveMap = c.nc.w.map }
  const VP = 'uniform highp sampler2D wyMT;\nattribute float wyB;\nmat4 wyM(){ int i = int(wyB + 0.5) * 4; int w = ' + W + '; return mat4(texelFetch(wyMT, ivec2(i % w, i / w), 0), texelFetch(wyMT, ivec2((i + 1) % w, (i + 1) / w), 0), texelFetch(wyMT, ivec2((i + 2) % w, (i + 2) / w), 0), texelFetch(wyMT, ivec2((i + 3) % w, (i + 3) / w), 0)); }\n';
  m.onBeforeCompile = sh => { sh.uniforms.wyMT = { value: tex }; sh.vertexShader = VP + sh.vertexShader.replace('void main() {', 'void main() {\n mat4 wyMM = wyM();').replace('#include <beginnormal_vertex>', ShaderChunk.beginnormal_vertex + '\n { mat3 bm = mat3(wyMM); objectNormal /= vec3(dot(bm[0], bm[0]), dot(bm[1], bm[1]), dot(bm[2], bm[2])); objectNormal = bm * objectNormal; }').replace('#include <begin_vertex>', ShaderChunk.begin_vertex + '\n transformed = (wyMM * vec4(transformed, 1.0)).xyz;') };
  m.customProgramCacheKey = () => 'wyMov' + W;
  /* 有影子的場景：影子也照每個東西的位置畫 */
  const dm = new MeshDepthMaterial({ depthPacking: RGBADepthPacking }); dm.onBeforeCompile = sh => { sh.uniforms.wyMT = { value: tex }; sh.vertexShader = VP + sh.vertexShader.replace('void main() {', 'void main() {\n mat4 wyMM = wyM();').replace('#include <begin_vertex>', ShaderChunk.begin_vertex + '\n transformed = (wyMM * vec4(transformed, 1.0)).xyz;') }; dm.customProgramCacheKey = () => 'wyMovD' + W;
  const me = new Mesh(geo, m); me.customDepthMaterial = dm; const f = P[0].o; me.frustumCulled = false; me.matrixAutoUpdate = false; me.renderOrder = f.renderOrder; me.castShadow = f.castShadow; me.receiveShadow = f.receiveShadow; me.__wyInst = true;
  const b = { mov: true, tex, o: P.map(pc => ({ o: pc.o, neg: pc.neg, P: pc.o.parent, arr: Array.isArray(pc.o.__m) ? pc.o.__m : null, mi: pc.part ? pc.part.mi : -1, om: pc.m, g0: pc.g, ms: msig(pc.m), hex: pc.m.color ? pc.m.color.getHex() : 0 })), vc: !!c.nc };
  P.forEach(pc => { pc.o.__inst = me; pc.o.layers.mask = 0 }); compact(b, tex.image.data);
  const x = { im: me, b, sc }; movUpd(x, true); sc.add(me); G.push(x);
}
function movUpd(x, first) {
  const { b, sc } = x; const A = b.tex.image.data; const iv = inv(sc); let ch = false;
  for (let i = 0; i < b.o.length; i++) { const r = b.o[i], o = r.o; if (r.gone) continue;
    const cm = r.arr ? (o.__m === r.arr ? r.arr[r.mi] : null) : o.__m;
    if (cm !== r.om && cm && !Array.isArray(cm) && (noColorUV(cm) || {}).k === (noColorUV(r.om) || {}).k && msig(cm) === r.ms && (!b.vc || cm.color.getHex() === r.hex)) r.om = cm;
    if (o.__g !== r.g0 && o.__g && o.__g.attributes && o.__g.attributes.position && hb(o.__g.attributes.position) === hb(r.g0.attributes.position) && hb(o.__g.index) === hb(r.g0.index)) r.g0 = o.__g;
    if (cm !== r.om || o.__g !== r.g0 || o.parent !== r.P || msig(r.om) !== r.ms || (b.vc && r.om.color.getHex() !== r.hex)) { const W = window.__wyEj = window.__wyEj || {}; const k = 'mov:' + (cm !== r.om ? 'mat' : o.__g !== r.g0 ? 'geo' : o.parent !== r.P ? 'par' : msig(r.om) !== r.ms ? 'msig ' + msig(r.om) + ' vs ' + r.ms : 'col'); W[k] = (W[k] || 0) + 1; r.gone = true; o.layers.mask = 1; o.__inst = null; o.__noInst = true; A.fill(0, i * 16, i * 16 + 16); ch = true; continue }
    let e; if (live(o, sc)) { if ((o.matrixWorld.determinant() < 0) !== !!r.neg) { r.gone = true; o.layers.mask = 1; o.__inst = null; o.__noInst = true; A.fill(0, i * 16, i * 16 + 16); ch = true; continue } _m.copy(iv).multiply(o.matrixWorld); e = _m.elements } else e = Z;
    const L = r.last; let d = first; if (!d) for (let k = 0; k < 16; k++) if (L[k] !== Math.fround(e[k])) { d = true; break }
    if (d) { for (let k = 0; k < 16; k++) { L[k] = e[k]; A[i * 16 + k] = e[k] } ch = true } }
  if (ch) { b.tex.needsUpdate = true; if (x.im.material.transparent) { let cx = 0, cy = 0, cz = 0, k = 0; for (const r of b.o) { const L = r.last; if (L[15] !== 0) { cx += L[12]; cy += L[13]; cz += L[14]; k++ } } if (k) x.im.geometry.boundingSphere.center.set(cx / k, cy / k, cz / k) } }
}
const FREE = function () { this.array = new this.array.constructor(0) };
// 同一個形狀只是大小不同（例如大小不同的球、方塊、圓柱）：當成同款，大小由每一個東西自己帶
const SK = new WeakMap(), CANON = new Map();
const hb = a => { if (!a) return 'x'; const ar = a.array; const bl = ar.byteLength; let h = 2166136261 >>> 0; if ((ar.byteOffset & 3) === 0 && (bl & 3) === 0) { const u = new Uint32Array(ar.buffer, ar.byteOffset, bl >> 2); for (let i = 0; i < u.length; i++) h = Math.imul(h ^ u[i], 16777619) } else { const u = new Uint8Array(ar.buffer, ar.byteOffset, bl); for (let i = 0; i < u.length; i++) h = Math.imul(h ^ u[i], 16777619) } return (h >>> 0).toString(36) + ':' + bl + ':' + a.itemSize }; /* 12-02：用 4 個位元組一組算，快 4 倍 */
function shape(g) {
  if (SK.has(g)) return SK.get(g); let r = { k: 'g' + g.id, c: g, S: null }; if (window.__wyNoShape) return r;
  try {
    const P = g.attributes.position; const names = Object.keys(g.attributes).sort();
    if (P && !P.isInterleavedBufferAttribute && P.itemSize === 3 && names.every(k => !g.attributes[k].isInterleavedBufferAttribute)) {
      const key = 'v' + P.count + '|' + hb(g.index) + '|' + names.filter(k => k !== 'position').map(k => k + hb(g.attributes[k])).join('|');
      if (!g.boundingBox) g.computeBoundingBox(); const bb = g.boundingBox;
      const L = CANON.get(key) || []; let hit = null;
      for (const c of L) {
        const cb = c.boundingBox; const sz = [bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z], cz = [cb.max.x - cb.min.x, cb.max.y - cb.min.y, cb.max.z - cb.min.z];
        const sc = sz.map((v, i) => cz[i] > 1e-9 ? v / cz[i] : (v > 1e-9 ? NaN : 1)); if (sc.some(v => !(v > 1e-6))) continue;
        const a = P.array, b = c.attributes.position.array; let ok = true; const tol = 1e-4 * Math.max(...sz, 1e-3);
        for (let i = 0; i < a.length; i += 3) { if (Math.abs(a[i] - b[i] * sc[0]) > tol || Math.abs(a[i + 1] - b[i + 1] * sc[1]) > tol || Math.abs(a[i + 2] - b[i + 2] * sc[2]) > tol) { ok = false; break } }
        if (ok) { hit = { k: 's' + c.id, c, S: (sc[0] === 1 && sc[1] === 1 && sc[2] === 1) ? null : new Matrix4().makeScale(sc[0], sc[1], sc[2]) }; break }
      }
      if (hit) r = hit; else { L.push(g); CANON.set(key, L); r = { k: 's' + g.id, c: g, S: null } }
    }
  } catch (e) { }
  SK.set(g, r); return r;
}
const VCM = new Map(); function vcMat(nc, eiv) { const k = nc.k + '|' + eiv; let m = VCM.get(k); if (!m) { m = nc.w.clone(); m.vertexColors = true; if (eiv != null) { m.emissiveIntensity = eiv; m.onBeforeCompile = function () { }; m.customProgramCacheKey = function () { return '' } } VCM.set(k, m) } return m }
const x0 = (im, b, sc) => ({ im, b, sc });
const live = (o, sc) => { let p = o; while (p) { if (!p.visible) return 0; if (p === sc) return 1; p = p.parent } return 0 };
// 會動的那一批：每張畫面照原本每個東西的位置更新；有東西被換材質、換形狀、換上層，整批拆回
function dyn(x, first) {
  const { im, b, sc } = x; const A = im.instanceMatrix.array; const iv = inv(sc); let ch = false, cc = false, ce = false; const f = b.o[0].o;
  for (let i = 0; i < b.o.length; i++) {
    const r = b.o[i], o = r.o; if (r.gone) continue;
    if (b.spr) { if (o.material !== r.om || o.parent !== r.P || o.renderOrder !== f.renderOrder || o.center.x !== .5 || o.center.y !== .5 || msig(r.om, false, true) !== r.ms) { eject(x, i); ch = true; continue } }
    else if (o.__m !== r.om && b.nk && o.__m && !Array.isArray(o.__m) && (noColor(o.__m) || {}).k === b.nk) { r.om = o.__m; r.ms = msig(o.__m, b.ei, b.op); r.lc = -1; r.lo = -1; r.le = -1 }
    if (!b.spr && o.__g !== r.g0 && o.__g && o.__g.isBufferGeometry) { const sh = shape(o.__g); if (sh.c === b.g) { r.g0 = o.__g; r.S = sh.S } }
    if (b.spr) { }
    else if (o.__m !== r.om || o.__g !== r.g0 || o.parent !== r.P || o.castShadow !== f.castShadow || o.receiveShadow !== f.receiveShadow || o.renderOrder !== f.renderOrder || msig(r.om, b.ei, b.op) !== r.ms) { eject(x, i); ch = true; continue }
    let e;
    if (b.spr) { if (live(o, sc) && CAM) { const w = o.matrixWorld.elements; const sx = Math.hypot(w[0], w[1], w[2]), sy = Math.hypot(w[4], w[5], w[6]); const rt = r.om.rotation || 0; _m.makeRotationZ(rt); const q = _m.elements; q[0] *= sx; q[1] *= sx; q[4] *= sy; q[5] *= sy; _r.extractRotation(CAM.matrixWorld); _m.premultiply(_r); _m.elements[12] = w[12]; _m.elements[13] = w[13]; _m.elements[14] = w[14]; _m.premultiply(iv); e = _m.elements } else e = Z }
    else if (live(o, sc)) { if ((o.matrixWorld.determinant() < 0) !== b.neg) { eject(x, i); ch = true; continue } _m.copy(iv).multiply(o.matrixWorld); if (r.S) _m.multiply(r.S); if (b.neg) _m.premultiply(FLIP); e = _m.elements } else e = Z;
    const L = r.last; let d = first; if (!d) for (let k = 0; k < 16; k++) if (L[k] !== Math.fround(e[k])) { d = true; break }
    if (d) { for (let k = 0; k < 16; k++) { L[k] = e[k]; A[i * 16 + k] = e[k] } ch = true }
    if (b.col) { const h = r.om.color.getHex(); if (h !== r.lc || first) { r.lc = h; const c = r.om.color; r.ci = [c.r, c.g, c.b]; cc = true } }
    if (b.ei) { const v = r.om.emissiveIntensity; if (v !== r.le || first) { r.le = v; r.ei = v; ce = true } }
    if (b.op) { const v = r.om.opacity; if (v !== r.lo || first) { r.lo = v; r.op = v; ce = true } }
  }
  if (b.col && (cc || ch)) { const C = im.instanceColor.array; if (b.m.transparent) x.cdirty = true; else { b.o.forEach((r, i) => { C[i * 3] = r.ci[0]; C[i * 3 + 1] = r.ci[1]; C[i * 3 + 2] = r.ci[2] }); im.instanceColor.needsUpdate = true } }
  if (b.ei && (ce || ch) && !b.m.transparent) { const E = im.geometry.attributes.wyEI; b.o.forEach((r, i) => { E.array[i] = r.gone ? 0 : r.ei }); E.needsUpdate = true }
  if (b.m.transparent) sortT(x);
  else if (ch) im.instanceMatrix.needsUpdate = true; return true;
}
// 單一個東西被動過：只把它拆出來還原，其他的照樣一起畫
// 記憶體：每個東西上一張畫面的位置，共用同一塊記憶體，不各自開一塊
function compact(b, buf) { b.o.forEach((r, i) => { r.last = buf.subarray(i * 16, i * 16 + 16) }) }
function eject(x, i, why) { const W = window.__wyEj = window.__wyEj || {}; const o0 = x.b.o[i].o, r0 = x.b.o[i]; const k = why || (o0.__m !== r0.om ? "mat" : o0.__g !== r0.g0 ? "geo" : o0.parent !== r0.P ? "par" : msig(r0.om, x.b.ei, x.b.op) !== r0.ms ? "msig:" + msig(r0.om, x.b.ei, x.b.op) + " vs " + r0.ms : "other"); W[k] = (W[k] || 0) + 1; const r = x.b.o[i]; r.gone = true; r.o.layers.mask = 1; r.o.__inst = null; r.o.__noInst = true; r.last.fill(0); r.ci = r.ci || [0, 0, 0]; x.im.instanceMatrix.array.fill(0, i * 16, i * 16 + 16) }
// 半透明的那一批：每張畫面照遠近重排（遠的先畫），整批的位置用看得到的那些的中心點，跟其他半透明東西排順序
const PS = new Matrix4(), _c = new Vector3(), _p = new Vector3();
function sortT(x) {
  const { im, b } = x; const cam = window.__wyCam; if (!cam) { im.instanceMatrix.needsUpdate = true; return }
  PS.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); const L = []; _c.set(0, 0, 0); let nl = 0;
  for (let i = 0; i < b.o.length; i++) { const e = b.o[i].last; if (e[15] === 0) { L.push([1e9, i]); continue } _p.set(e[12], e[13], e[14]); _c.add(_p); nl++; if (b.neg) _p.x = -_p.x; _p.applyMatrix4(PS); L.push([-_p.z, i]) }
  L.sort((a, c) => a[0] - c[0]); const A = im.instanceMatrix.array;
  const C = b.col ? im.instanceColor.array : null;
  L.forEach(([, i], j) => { const e = b.o[i].last; for (let k = 0; k < 16; k++) A[j * 16 + k] = e[k]; if (C) { const c = b.o[i].ci; C[j * 3] = c[0]; C[j * 3 + 1] = c[1]; C[j * 3 + 2] = c[2] } });
  if (C) im.instanceColor.needsUpdate = true;
  if (b.ei) { const E = im.geometry.attributes.wyEI; L.forEach(([, i], j) => { E.array[j] = b.o[i].ei }); E.needsUpdate = true }
  if (b.op) { const E = im.geometry.attributes.wyOP; L.forEach(([, i], j) => { E.array[j] = b.o[i].op }); E.needsUpdate = true }
  if (nl) { _c.multiplyScalar(1 / nl); if (!im.__bs) { im.computeBoundingSphere(); im.__bs = 1 } im.boundingSphere.center.copy(_c); im.boundingSphere.radius = 1e6 }
  im.instanceMatrix.needsUpdate = true;
}
const Z = new Array(16).fill(0);
// 這一批的位置＝跟隨對象的位置（相對整個場景）
function place(x) { const { im, b, sc } = x; im.matrix.copy(inv(sc)).multiply(b.an.matrixWorld); if (b.flip) im.matrix.multiply(FLIP); im.matrixWorldNeedsUpdate = true; im.visible = shown(b.AA) }
function dissolve(x, why) { { const W = window.__wyEj = window.__wyEj || {}; const k = 'dis:' + (x.b.dyn ? 'dyn' : x.b.merged ? 'mer' : 'st') + ':' + (why || '?'); W[k] = (W[k] || 0) + x.b.o.length } if (x.b.dyn) { for (const r of x.b.o) { r.o.layers.mask = 1; r.o.__inst = null; r.o.__noInst = true } x.sc.remove(x.im); x.im.dispose(); x.dead = true; return }
  for (const r of x.b.o) { r.o.layers.mask = 1; r.o.__inst = null; r.o.__noInst = true } x.sc.remove(x.im); if (x.b.merged) x.im.geometry.dispose(); else x.im.dispose(); x.dead = true }
// 每張畫面前：跟著上層一起動；自己被動過的那一批拆回原狀
export function check(sc) {
  window.__wyChk = (window.__wyChk || 0) + 1; if (!G.length) return; sc.updateMatrixWorld(); INV = new Map(); let d = false;
  for (const x of G) {
    if (x.sc !== sc) continue; const b = x.b;
    if (b.mov) { movUpd(x, false); continue }
    if (b.dyn) { if (!dyn(x, false)) { dissolve(x); d = true } continue }
    if (!b.an.parent && b.an !== sc) { dissolve(x); d = true; continue }
    for (const r of b.o) {
      const o = r.o; if (o.__m !== r.om && o.__m && !Array.isArray(o.__m) && r.om && (noColorUV(o.__m) || {}).k && (noColorUV(o.__m) || {}).k === (noColorUV(r.om) || {}).k && msig(o.__m) === r.ms && (!b.vc || o.__m.color.getHex() === r.hex)) r.om = o.__m;
      if (o.__m !== r.om || o.__g !== r.g0 || msig(r.om) !== r.ms || (b.vc && r.om.color.getHex() !== r.hex) || o.castShadow !== b.o[0].o.castShadow || o.parent !== r.A[1]) { dissolve(x, o.__m !== r.om ? 'mat' : o.__g !== r.g0 ? 'geo' : msig(r.om) !== r.ms ? 'msig' : o.parent !== r.A[1] ? 'par' : 'col'); d = true; break }
      let ok = true; for (let i = 0; i < r.k; i++) if (!r.A[i].visible) { ok = false; break } if (!ok || !close(rel(o, b.an), r.r)) { dissolve(x, ok ? 'moved' : 'hidden'); d = true; break }
    }
    if (x.dead) continue;
    place(x);
  }
  if (d) G = G.filter(x => !x.dead);
}
window.__wyInstG = () => G;
export const info = () => ({ groups: G.length, n: G.reduce((a, x) => a + x.b.o.length, 0) });
window.__wyWhy = o => { const m = o.__m, g = o.__g; const r = []; if (o.__inst) r.push('inst'); if (o.__noInst) r.push('noInst'); if (!m || Array.isArray(m)) r.push('mat?'); else { if (m.transparent) r.push('T'); const nc = noColor(m); r.push('nc:' + (nc ? nc.k.slice(0, 12) : 'null')); r.push('km:' + (keyM(m) || 'null').slice(0, 10)) } if (g) { r.push('dr:' + g.drawRange.start + '/' + g.drawRange.count); r.push('morph:' + Object.keys(g.morphAttributes).length); r.push('sk:' + shape(g).k) } r.push('layers:' + o.layers.mask); r.push('obr:' + Object.prototype.hasOwnProperty.call(o, 'onBeforeRender')); r.push('type:' + o.type); return r.join(' ') };
