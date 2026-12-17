// v544 健檢：館內不會動、不能點的小零件，同一個父物件底下、材質一模一樣的合成一次畫。
// 外觀不變（形狀、顏色、位置都照原本），只是手機每一格要下的指令變少。
// 不合：會動的、能點的、有特殊效果的、透明的、反面的、人物、門、標籤。
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/* 12-10 01:5x 能點的 2F 物件（officeZone）不合併：原本合併後 60 秒把原形狀清空，點 2F 會報錯、全部點不動 */
const OK_KEYS = new Set(['wyZfix', 'wyZ509', 'wyTess', 'wyLux', 'wyOR', 'wyCB', 'wyBS', 'wyBG', 'wyFit', 'wyKuaiDone', 'wyGB', 'wyNoLux', 'wyIsleLux', 'wyFtn', 'wyMainFountain', 'dy', 'island', 'wyExtLux']);
const MAT_KEYS = ['type', 'visible', 'side', 'flatShading', 'vertexColors', 'transparent', 'opacity', 'alphaTest', 'depthWrite', 'depthTest', 'colorWrite',
  'polygonOffset', 'polygonOffsetFactor', 'polygonOffsetUnits', 'blending', 'toneMapped', 'fog', 'wireframe',
  'roughness', 'metalness', 'emissiveIntensity', 'envMapIntensity', 'clearcoat', 'clearcoatRoughness', 'sheen', 'transmission', 'ior',
  'reflectivity', 'shininess', 'specularIntensity', 'iridescence', 'aoMapIntensity', 'lightMapIntensity', 'bumpScale', 'normalMapType', 'displacementScale'];
const MAP_KEYS = ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'alphaMap', 'aoMap', 'lightMap', 'bumpMap', 'envMap', 'specularMap', 'displacementMap', 'clearcoatMap', 'clearcoatNormalMap'];
const COL_KEYS = ['color', 'emissive', 'specular', 'sheenColor', 'specularColor'];

function matKey(T, m) {
  if (m.onBeforeCompile !== T.Material.prototype.onBeforeCompile) return null;  // 有自訂效果的不合
  if (m.customProgramCacheKey !== T.Material.prototype.customProgramCacheKey) return null;
  if (m.clippingPlanes && m.clippingPlanes.length) return null;
  const a = [];
  for (const k of MAT_KEYS) a.push(m[k]);
  for (const k of COL_KEYS) a.push(m[k] && m[k].isColor ? m[k].getHexString() : '');
  for (const k of MAP_KEYS) a.push(m[k] ? m[k].uuid : '');
  if (m.normalScale) a.push(m.normalScale.x, m.normalScale.y);
  return a.join('|');
}

const WATCH = [];
try { window.__wyMergeWatch = WATCH } catch (e) { }
let timer = 0;
function check() {
  if (window.__wyMagicOn) return; /* v555：知識島裡島上不畫，不必檢查 */
  for (let i = WATCH.length - 1; i >= 0; i--) {
    const W = WATCH[i]; let moved = false, why = null;
    for (const r of W.w) { const q = r[0]; if (q.visible !== r[1] || q.position.x !== r[2] || q.position.y !== r[3] || q.position.z !== r[4] || q.rotation.x !== r[5] || q.rotation.y !== r[6] || q.rotation.z !== r[7] || q.scale.x !== r[8]) { moved = true; why = ['grp', q.name || q.type, q.visible !== r[1] ? 'vis' : 'move']; break } }
    if (!moved) for (const b of W.back) { const o = b[0]; const m = o.material; if (!o.visible || o.position.x !== b[2] || o.position.y !== b[3] || o.position.z !== b[4] || m !== b[5] || m.map !== b[6] || (m.color && m.color.getHex() !== b[7])) { moved = true; why = ['part', o.name || o.geometry.type, !o.visible ? 'vis' : m !== b[5] ? 'mat' : m.map !== b[6] ? 'map' : (m.color && m.color.getHex() !== b[7]) ? 'color' : o.geometry !== b[8] ? 'geo' : 'pos'], o.position.toArray().map(v => +v.toFixed(3)), [b[2], b[3], b[4]].map(v => +v.toFixed(3)); break } }   // 程式直接把某個零件藏起來、移動、換材質或換圖
    if (!moved) continue;
    if (W.frozen) { WATCH.splice(i, 1); continue }
    lastUnmerge = performance.now();
    try { (window.__wyUnmergeLog = window.__wyUnmergeLog || []).push(why) } catch (e) { }
    for (const b of W.back) b[1].add(b[0]);
    if (W.me.parent) W.me.parent.remove(W.me);
    WATCH.splice(i, 1);
  }
}
/* v554 閃退根本修正：合併後原本把每個舊零件都留著（萬一零件被移動要拆回來），等於同一個東西存兩份（全站約 31MB）。
   實測整個遊玩過程中，拆回來只發生在剛載入時；所以進島穩定 2 分鐘、而且最近 1 分鐘都沒有拆回來，就把舊零件放掉。
   之後如果真的有零件被移動（極少見），維持合併後的樣子，不會出錯 */
let lastUnmerge = 0;
export function freezeMerged(quiet = 60000) {
  if (performance.now() - lastUnmerge < quiet) return false;
  let n = 0;
  /* 12-07 晚：分小批放（每次 200 件、間隔一格畫面），不會一次大量回收造成頓一下 */
  const Q = [];
  for (const W of WATCH) { if (W.frozen) continue; W.frozen = true; for (const b of W.back) Q.push(b[0]); W.back = []; n++ }
  /* 12-09 修正（線上版原有 bug）：舊零件的形狀有時跟畫面上還在用的東西共用同一份（例如訴訟島圓牌上的字、法槌頭、醫療島螢幕 Logo）。
     原本直接放掉，共用的那份也跟著不見，而且原稿已收起來畫不回來。改成：畫面上還有人在用的形狀一律不放，只把舊零件自己的連結拿掉。 */
  let used = null; const usedSet = () => { if (used) return used; used = new Set(); try { const M = window.__wyMain; const roots = [M && M.scene, ...(window.__wyIsleScenes ? window.__wyIsleScenes() : [])]; try { (window.__wyMergeRoots || []).forEach(r => roots.push(r)) } catch (e) { } for (const r of roots) if (r) r.traverse(x => { if (x.geometry) used.add(x.geometry) }) } catch (e) { } return used };
  const step = () => { const end = Math.min(Q.length, 200); const U = usedSet(); for (let i = 0; i < end; i++) { const o = Q[i]; try { if (o && o.geometry && !o.parent) { if (!U.has(o.geometry)) o.geometry.dispose(); o.geometry = null } } catch (e) { } } Q.splice(0, end); used = null; if (Q.length) setTimeout(step, 50) };
  if (Q.length) setTimeout(step, 0);
  try { window.__wyMergeFrozen = (window.__wyMergeFrozen || 0) + n } catch (e) { }
  return true;
}
export function mergeStatic(T, root, opt = {}) {
  if (!timer) timer = setInterval(check, 400);
  if (!root) return { before: 0, after: 0 };
  root.updateMatrixWorld(true);
  const blocked = new Set();
  // 能點、會動、特殊的整棵不合
  root.traverse(o => {
    if (o === root) return;   // 最上層（例如整座島）自己的設定不算
    const ud = o.userData || {};
    let bad = false;
    for (const k of Object.keys(ud)) if (!OK_KEYS.has(k)) { bad = true; break }
    if ((o.userData && o.userData.wyNoMerge) || o.isSkinnedMesh || o.isInstancedMesh || o.isSprite || o.isPoints || o.isLine || o.isLight || o.isCamera || o.onBeforeRender !== T.Object3D.prototype.onBeforeRender) bad = true;
    if (/^wyFest/.test(o.name || '')) bad = true;   // 節慶裝飾會依時間開關，不合
    if (ud.wyMainFountain && (window.wyFest === undefined || window.wyFest)) bad = true;   // 節慶期間噴水池會被換掉，不合
    if (bad) o.traverse(x => blocked.add(x));
  });
  // 同一平面貼在一起的兩片（壁紙貼牆、地毯貼地等）不合：原本靠畫的先後決定誰在上面，合併會打亂
  const coplanar = new Set();
  if (opt.coplanar) {
    const L = [], E = .004;
    root.traverse(o => { if (!o.isMesh || !o.visible || !o.geometry || !o.geometry.attributes.position) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); const bb = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld); if (!isFinite(bb.min.x)) return; L.push({ o, bb }) });
    L.sort((p, q) => p.bb.min.x - q.bb.min.x);
    const ov = (a0, a1, b0, b1) => Math.min(a1, b1) - Math.max(a0, b0);
    for (let i = 0; i < L.length; i++) { const a = L[i];
      for (let j = i + 1; j < L.length; j++) { const c = L[j]; if (c.bb.min.x - a.bb.max.x > E) break;
        const ox = ov(a.bb.min.x, a.bb.max.x, c.bb.min.x, c.bb.max.x); if (ox < -E) continue;
        const oy = ov(a.bb.min.y, a.bb.max.y, c.bb.min.y, c.bb.max.y); if (oy < -E) continue;
        const oz = ov(a.bb.min.z, a.bb.max.z, c.bb.min.z, c.bb.max.z); if (oz < -E) continue;
        const face = (Math.abs(a.bb.max.y - c.bb.max.y) < E || Math.abs(a.bb.min.y - c.bb.min.y) < E) && ox * oz > .0004 ||
          (Math.abs(a.bb.max.z - c.bb.max.z) < E || Math.abs(a.bb.min.z - c.bb.min.z) < E) && ox * oy > .0004 ||
          (Math.abs(a.bb.max.x - c.bb.max.x) < E || Math.abs(a.bb.min.x - c.bb.min.x) < E) && oz * oy > .0004;
        if (face && a.o.material !== c.o.material) { coplanar.add(a.o); coplanar.add(c.o) } } }
  }
  const groups = new Map();
  let before = 0;
  root.traverse(o => {
    if (!o.isMesh || blocked.has(o) || coplanar.has(o) || !o.visible || !o.parent || !o.geometry) return;
    if (o.name) return;   // 有名字的零件可能被程式用名字找，不合
    for (let q = o.parent; q && q !== root; q = q.parent) { if (!q.visible) return }
    const m = o.material;
    if (!m || Array.isArray(m) || m.visible === false || m.transparent || o.renderOrder || !o.frustumCulled) return;   // 材質設成不顯示的（被藏起來的舊東西）不合
    const g = o.geometry;
    if (!g.attributes.position || (g.morphAttributes && Object.keys(g.morphAttributes).length)) return;   // 只有一種材質時，形狀分段（groups）不影響畫法
    if (o.matrixWorld.determinant() < 0) return;   // 鏡射過的不合（正反面會顛倒）
    let tier = '', R = 0, hole = false;
    if (opt.maxR) {
      if (!g.boundingSphere) g.computeBoundingSphere(); const sc = o.getWorldScale(new T.Vector3()); R = g.boundingSphere.radius * Math.max(sc.x, sc.y, sc.z);
      if (R >= opt.maxR) return;   // 大片的留給彎曲細分處理
      tier = R < (opt.tinyR || .45) ? 't' : 'm';   // t：原本就不擋人物；m：原本會擋，合併後照樣擋
      if (tier === 'm') {
        const wb = new T.Box3().setFromObject(o), sz = wb.getSize(new T.Vector3());
        if (sz.y > 3.5 && Math.min(sz.x, sz.z) > 2.5 && Math.max(sz.x, sz.z) < 40) return;   // 原本會讓鏡頭停住的牆，不合
        hole = (wb.max.y - wb.min.y) > .9 && R > .4;
      }
    }
    if (opt.avoid && opt.avoid.length) { if (!g.boundingBox) g.computeBoundingBox(); const bb = g.boundingBox.clone().applyMatrix4(o.matrixWorld); if (opt.avoid.some(b => b.intersectsBox(bb))) return }   // 大門附近（開門動畫要一片一片拿）
    const mk = matKey(T, m); if (mk == null) return;
    const keys = Object.keys(g.attributes).sort().map(n => n + g.attributes[n].itemSize + (g.attributes[n].normalized ? 'n' : '') + (g.attributes[n].isInterleavedBufferAttribute ? 'I' : '')).join(',');
    if (keys.includes('I')) return;
    const tgt = opt.cross ? root : o.parent;
    let cell = '';
    if (opt.cell) { const wp = new T.Vector3().setFromMatrixPosition(o.matrixWorld); cell = Math.floor(wp.x / opt.cell) + ',' + Math.floor(wp.z / opt.cell) }   // 分區合併：看不到的區不畫
    const k = tgt.uuid + '#' + cell + '#' + mk + '#' + (g.index ? 'i' : 'n') + '#' + keys + '#' + (o.castShadow ? 1 : 0) + (o.receiveShadow ? 1 : 0) + '#' + tier + (opt.zone ? '#' + opt.zone(o) : '');   // 12-10：分牆面合併（鏡頭轉到牆外時，那面牆可以整片藏起來）
    if (!groups.has(k)) groups.set(k, { m, parent: tgt, list: [], cs: o.castShadow, rs: o.receiveShadow, tier, hole: false });
    const GG = groups.get(k); GG.list.push(o); if (hole) GG.hole = true; before++;
  });
  let after = 0, merged = 0;
  const inv = new T.Matrix4(), mx = new T.Matrix4();
  for (const G of groups.values()) {
    if (G.list.length < 2) { after += G.list.length; continue }
    inv.copy(G.parent.matrixWorld).invert();
    const gs = G.list.map(o => { const c = o.geometry.clone(); c.clearGroups(); mx.multiplyMatrices(inv, o.matrixWorld); c.applyMatrix4(mx); return c });
    let mg = null; try { mg = mergeGeometries(gs, false) } catch (e) { mg = null }
    gs.forEach(x => x.dispose());
    if (!mg) { after += G.list.length; continue }
    mg.computeBoundingSphere(); mg.computeBoundingBox();
    const me = new T.Mesh(mg, G.m); me.castShadow = G.cs; me.receiveShadow = G.rs;
    me.userData.wyZfix = 1; me.userData.wyMerged = 1; me.name = 'wyMerged';
    if (G.tier === 'm') { me.userData.wyNoCamBox = 1; me.userData.wyHoleOr = G.hole ? 1 : 0; me.userData.wyTess = 1 } else me.userData.wyNoOcc = 1;
    G.parent.add(me);
    if (opt.onMerged) try { opt.onMerged(me, G.list) } catch (e) { }
    // 安全網：中間的群組如果之後被藏起來或移動，就把原本的零件放回去（畫面照原本的邏輯走）
    const back = G.list.map(o => [o, o.parent, o.position.x, o.position.y, o.position.z, o.material, o.material.map, o.material.color ? o.material.color.getHex() : 0, o.geometry, o.material.version]);
    const watch = new Set();
    for (const o of G.list) for (let q = o.parent; q && q !== G.parent; q = q.parent) watch.add(q);
    WATCH.push({ me, back, w: [...watch].map(q => [q, q.visible, q.position.x, q.position.y, q.position.z, q.rotation.x, q.rotation.y, q.rotation.z, q.scale.x]) });
    try { const pb = new T.Box3(); me.userData.wyParts = G.list.map(o => { pb.setFromObject(o); const P = [pb.min.x, pb.max.x, pb.min.y, pb.max.y, pb.min.z, pb.max.z]; try { const g = o.geometry; if (!g.boundingBox) g.computeBoundingBox(); const gb = g.boundingBox, e = o.matrixWorld.elements, ly = Math.hypot(e[4], e[5], e[6]); if (ly && Math.abs(e[5]) / ly >= .995) { const qx = Math.hypot(e[0], e[2]), qz = Math.hypot(e[8], e[10]); if (qx > 1e-6 && qz > 1e-6) { const cx = (gb.min.x + gb.max.x) / 2, cy = (gb.min.y + gb.max.y) / 2, cz = (gb.min.z + gb.max.z) / 2; P.push(e[0] * cx + e[4] * cy + e[8] * cz + e[12], e[2] * cx + e[6] * cy + e[10] * cz + e[14], (gb.max.x - gb.min.x) / 2 * Math.hypot(e[0], e[1], e[2]), (gb.max.z - gb.min.z) / 2 * Math.hypot(e[8], e[9], e[10]), e[0] / qx, e[2] / qx, e[8] / qz, e[10] / qz) } } } catch (e2) { } return P }) } catch (e) { }   // 12-17：零件照實際角度記斜方框（斜放家具不會擋到旁邊走道）   // 00:3x：合併後的大外框會把家具之間的走道也算成障礙（或太大被略過、人物穿進家具）→ 記下每個原零件的外框，碰撞照原零件算
    for (const o of G.list) o.parent.remove(o);   // 原零件還沒交給顯示晶片，不用另外釋放；形狀可能跟別的物件共用，不 dispose
    after++; merged += G.list.length;
  }
  return { before, after, merged };
}

// v544 健檢（陳老闆 12-04 08:49 看過比較圖同意）：城堡館內的圖片最大存 768（手機上看起來一樣）
export function capTextures(T, root, max = 768) {
  if (!root) return { n: 0, saved: 0 };
  const seen = new Set(); let n = 0, saved = 0;
  root.traverse(o => {
    const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    for (const m of ms) for (const k of ['map', 'emissiveMap', 'alphaMap', 'bumpMap', 'normalMap', 'roughnessMap']) {
      const t = m[k]; if (!t || seen.has(t) || t.isVideoTexture || t.isRenderTargetTexture || t.isDataTexture || t.isCompressedTexture) continue;
      seen.add(t);
      const im = t.image;
      const ok = im && ((typeof HTMLCanvasElement !== 'undefined' && im instanceof HTMLCanvasElement) || (typeof HTMLImageElement !== 'undefined' && im instanceof HTMLImageElement && im.complete && im.naturalWidth) || (typeof ImageBitmap !== 'undefined' && im instanceof ImageBitmap));
      if (!ok) continue;
      const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height;
      if (Math.max(w, h) <= max) continue;
      const s = max / Math.max(w, h), nw = Math.max(1, Math.round(w * s)), nh = Math.max(1, Math.round(h * s));
      const c = document.createElement('canvas'); c.width = nw; c.height = nh;
      const x = c.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, nw, nh);
      /* 12-11 三線 v581：畫過字的記號（__wyT 最大那行字、__wyNoWyi／__wyTxt 名牌記號）跟著縮圖走，同 wy-texfit／wy-half。
         城堡四層的互動名牌在這裡先縮（768）、之後 wy-labels 才套名牌樣式；原本記號掉了，名牌沒被認出來（沒有 wyLabel），小太陽一顆都沒有 */
      try { if (im.__wyT) c.__wyT = im.__wyT; if (im.__wyNoWyi) c.__wyNoWyi = 1; if (im.__wyTxt) c.__wyTxt = im.__wyTxt } catch (e) { }
      saved += (w * h - nw * nh) * 4 * 1.33;
      t.source = new T.Source(c); t.needsUpdate = true; n++;   // 換一份新的原稿，顯示晶片才會重新配置（舊的那份自動放掉）
    }
  });
  return { n, savedMB: +(saved / 1048576).toFixed(1) };
}
