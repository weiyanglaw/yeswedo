// 12-11 一線：館「重蓋」（陳老闆 07:12 方案 A；預設開啟，網址 ?rebuild=0 可關）。Venture Hall（4）；12-11 二線加上Harmony Hall（3），再延伸到Resolution Hall（1）、Care Hall（2）、Hall Five（5）。
// ‧離館滿 N 秒（預設 20，?rebuildN=秒數 可改）：整館放掉——鏡頭控制與畫布事件拿掉、館內員工停掉、只屬於這一館的形狀／材質／貼圖 dispose，
//   各處清單（先編、圖片整理、館內走路）裡的舊館拿掉；themeRooms[i] 換成只留鏡頭的空殼，舊館整組沒有人再參照，記憶體回收。
// ‧進館前（點建築、走近大門、傳送門 → index 的 __wyPrepIn）開始重蓋，一步一格；真的要進館時還沒蓋完，就在進館前把剩下的步驟一次做完（不會進到空館）。
// ‧重蓋走跟開場同一套流程、同一個順序：wyBuildHall(i)（原建構，一字未改）→ wyIsleStyle → 合併（mergeStatic，同參數）→ 球體去重 →
//   名牌標示 → 圖片整理（texfit 縮圖／small／wy-half／slim／dedupe）→ 圖片共用 → 材質共用 → 形狀整理（redraw）→ 先編。建構本身沒有亂數與時間，不必重放。
// ‧統計：window.__wyRebuild[i] = { tears, freedMB, builds, buildMs, steps, err }
export function setupRebuild(THREE, renderer) {
  if (/[?&]rebuild=0/.test(location.search)) return null;   /* 12-11 預設開啟；?rebuild=0 可關 */
  const HALLS = [1, 2, 3, 4, 5];   /* 12-11 二線：五館。各館特有的東西都在原建構 wyBuildHall 或 isleStyle 裡，隨重蓋重做——Resolution Hall員工與名牌（litigationInterior、litStaff）；Care Hall的館內（createMedicalInterior：X 光／心電圖立式螢幕與動畫畫布、名牌、互動清單）、弧牆搬家與連續弧形 Logo 背板（wyMedLogoBoard）、wyMedCozy 與 MRI 名牌（isleStyle）；降牆的鏡頭控制（wy-cam，含弧形金邊 arcCap，牆第一次降下時才建）；Harmony Hall wyFamCozy、名牌、哈姆太郎；館外的狀態（沙發話題等）不受影響 */
  const N = Math.max(5, +((/[?&]rebuildN=(\d+)/.exec(location.search) || [])[1] || 20)) * 1000;
  const NAME = { 1: 'Resolution Hall', 2: 'Care Hall', 3: 'Harmony Hall', 4: 'Venture Hall', 5: 'Hall Five' }, PL = { 1: 'lit', 2: 'med', 3: 'fam', 4: 'biz', 5: 'know' };   /* 名牌樣式與開場 applyLabels 同一套（index：['castle','lit','med','fam','biz','know']） */
  const H = window.__wyHallHooks, rooms = window.__wyRooms;
  const ST = window.__wyRebuild = {}; for (const i of HALLS) ST[i] = { name: NAME[i], tears: 0, freedMB: 0, builds: 0, buildMs: 0, steps: {}, err: '' };
  const err = (i, e) => { ST[i].err = String(e && e.message || e).slice(0, 160); console.error('rebuild', i, e) };
  let MS = null, MT = null;   /* 跟 index 用同一個網址，同一份模組（合併的「放掉舊零件」登記表才是同一份） */
  import('./wy-merge-static.js?v=895').then(m => { MS = m }).catch(() => { });
  import('./wy-matshare.js?v=554').then(m => { MT = m }).catch(() => { });
  const TK = ['map', 'alphaMap', 'emissiveMap', 'normalMap', 'bumpMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'lightMap', 'specularMap', 'displacementMap', 'clearcoatMap', 'clearcoatNormalMap', 'clearcoatRoughnessMap', 'sheenColorMap', 'sheenRoughnessMap', 'transmissionMap', 'thicknessMap', 'iridescenceMap', 'iridescenceThicknessMap', 'anisotropyMap', 'specularIntensityMap', 'specularColorMap', 'gradientMap', 'matcap', 'envMap'];
  const texOf = (m, f) => { for (const k of TK) { const t = m[k]; if (t && t.isTexture) f(t) } const U = m.uniforms; if (U) for (const k in U) { const v = U[k] && U[k].value; if (v && v.isTexture) f(v) } };
  const otherScenes = i => { const L = H.scenes(); for (let j = 1; j < rooms.length; j++) if (j !== i && rooms[j] && rooms[j].scene) L.push(rooms[j].scene); return L };
  /* ---------- 放掉 ---------- */
  function teardown(i) {
    const r = rooms[i]; if (!r || r.__wyGone || !r.scene) return;
    const sc = r.scene, S = ST[i];
    try { r.wyCamLeave && r.wyCamLeave() } catch (e) { }
    try { r.wyCamDispose && r.wyCamDispose() } catch (e) { }
    try { r.orbit && r.orbit.dispose && r.orbit.dispose() } catch (e) { }
    /* 館內走路：玩家人物一定不在館內（已離館）；碰撞與員工清單清掉，下次進館重新收集 */
    try { const W = H.roomWalk; if (W.actor && W.actor.parent) { let q = W.actor.parent; while (q && q !== sc) q = q.parent; if (q === sc) W.actor.parent.remove(W.actor) } W.boxes = []; W.staff = [] } catch (e) { }
    /* 館內員工：停掉動畫、從全站員工清單拿掉 */
    try { const M = window.__wyStaffModels; sc.traverse(o => { if (o.userData && o.userData.chibi) H.chibiDead(o) }); if (M) for (let k = M.length - 1; k >= 0; k--) { let q = M[k].root; while (q && q.parent) q = q.parent; if (q === sc) { H.chibiDead(M[k].root); M.splice(k, 1) } } } catch (e) { }
    /* 共用判斷：島上、大廳、城堡各層、其他館用到的一律不放 */
    const oG = new Set(), oM = new Set(), oT = new Set(), oS = new Set();
    for (const o2 of otherScenes(i)) o2.traverse(o => { if (o.geometry) oG.add(o.geometry); const ms = o.material ? [].concat(o.material) : []; for (const m of ms) if (m) { oM.add(m); texOf(m, t => { oT.add(t); if (t.source) oS.add(t.source) }) } });
    const G = new Set(), Mt = new Set(), T = new Set(); let bytes = 0;
    sc.traverse(o => { if (o.geometry && !oG.has(o.geometry)) G.add(o.geometry); const ms = o.material ? [].concat(o.material) : []; for (const m of ms) if (m && !oM.has(m)) { Mt.add(m); texOf(m, t => { if (!oT.has(t) && !(t.source && oS.has(t.source))) T.add(t) }) } });
    for (const g of G) { try { for (const n in g.attributes) { const a = g.attributes[n]; const arr = a.isInterleavedBufferAttribute ? a.data.array : a.array; bytes += arr ? arr.byteLength : 0 } if (g.index) bytes += g.index.array.byteLength; g.dispose() } catch (e) { } }
    for (const t of T) { try { const d = t.source && t.source.data; if (d && d.width && d.height) bytes += d.width * d.height * 4; t.dispose() } catch (e) { } }
    for (const m of Mt) { try { m.dispose() } catch (e) { } }
    /* 各處清單裡的舊館拿掉（先編、圖片整理、形狀整理用的場景清單與已做記號） */
    try { for (const L of window.__wyHallLists || []) for (let k = L.length - 1; k >= 0; k--) { const x = L[k]; if (x === sc || (Array.isArray(x) && x[0] === sc)) { L.__wyTuple = L.__wyTuple || Array.isArray(x); L.splice(k, 1) } } } catch (e) { }
    try { for (const Mp of window.__wyHallMaps || []) Mp.delete(sc) } catch (e) { }
    try { window.__wyTexUpReset && window.__wyTexUpReset(i) } catch (e) { }
    /* 空殼：只留鏡頭（各處 for 迴圈會設 orbit.enabled、改鏡頭比例）；場景是空的 */
    const tg = r.orbit && r.orbit.target ? r.orbit.target.clone() : new THREE.Vector3();
    rooms[i] = { scene: new THREE.Scene(), camera: r.camera, orbit: { enabled: false, target: tg, update() { }, dispose() { } }, __wyGone: 1 };
    /* 12-11 二線：名牌模組（wy-labels）的固定大小／人物名牌清單只在名牌「沒有父層」時才自己移除；整館放掉前先把館內名牌從父層拿下，舊館不會被清單一直抓著 */
    try { const LB = []; sc.traverse(o => { if (o.isSprite && o.userData && (o.userData.wyFixedLabel || o.userData.wyPersonLabel)) LB.push(o) }); for (const o of LB) o.parent && o.parent.remove(o) } catch (e) { }
    try { sc.clear() } catch (e) { }
    S.tears++; S.freedMB = +(bytes / 1048576).toFixed(2); S.tornAt = Math.round(performance.now());
  }
  /* ---------- 重蓋 ---------- */
  const job = {};   /* 區 → { steps, k, t0, running } */
  const stepsOf = i => [
    ['build', () => { window.__wyBuildHall(i) }],
    ['style', () => { H.isleStyle(i) }],
    ['merge', () => { const sc = rooms[i].scene; if (MS && !window.__noRoomMerge) MS.mergeStatic(THREE, sc, Object.assign({ cross: true, coplanar: true }, (window.wyCutPrep && window.wyCutPrep(sc)) || {})) }],
    ['geoshare', () => { if (i === 4) sphereShare(rooms[i].scene); bgShare(i) }],   /* 12-11 一線 v601：五館都做跨場景共用（wy-geoshare.js，同 dd 規則），等這次重蓋整個做完才在背景分批做，不卡畫面 */
    ['labels', () => { const L = window.wyLabels; if (L) L.applyLabels(THREE, rooms[i].scene, PL[i], {}) }],
    /* 12-11 二線：名牌畫布做「名牌＋文字」記號（同 index 開場的 mkNo），預存圖套用前要比對文字 */
    ['wyimark', () => { rooms[i].scene.traverse(o => { const m = o.material; const t = m && !Array.isArray(m) && m.map; if (t && t.userData && t.userData.wyLabel && t.source && t.source.data && typeof t.source.data === 'object') { t.source.data.__wyNoWyi = 1; if (t.userData.wyText) t.source.data.__wyTxt = t.userData.wyLabel + ':' + t.userData.wyText } }) }],
    ['texfit', () => { const TF = window.wyTexFit, rr = [rooms[i].scene]; if (TF) { TF.apply(rr); try { TF.small(rr) } catch (e) { } } }],
    ['half', () => { const rr = [rooms[i].scene]; try { window.wyHalf && window.wyHalf.apply(rr) } catch (e) { } try { window.wyTexFit && window.wyTexFit.slim(rr) } catch (e) { } try { window.wyTexFit && window.wyTexFit.dedupe(rr) } catch (e) { } }],
    ['texshare', () => { window.wyTexShare && window.wyTexShare([rooms[i].scene]) }],
    ['matshare', () => { if (MT) MT.shareMaterials(THREE, [rooms[i].scene]) }],
    ['lists', () => { const r = rooms[i]; for (const L of window.__wyHallLists || []) { if (L.__wyTuple || (L.length && Array.isArray(L[0]))) L.push([r.scene, r.camera, 1]); else L.push(r.scene) } }],
    ['redraw', async () => { const RD = window.wyRedraw; if (!RD) return; const sc = rooms[i].scene; const L = RD.collect(sc); const res = await RD.apply(sc, L); RD.freeOld(res.undo) }],
    ['prewarm', () => { try { window.__wyPrewarmNow && window.__wyPrewarmNow(i) } catch (e) { } try { window.__wyTexUp && window.__wyTexUp(i) } catch (e) { } }],
  ];
  function bgShare(i) { const sc = rooms[i] && rooms[i].scene; const go = () => { if (!rooms[i] || rooms[i].scene !== sc || rooms[i].__wyGone) return; if (job[i]) { setTimeout(go, 1000); return } if (window.wyGeoShareAll) { let R = []; try { R = window.__wyGSRoots ? window.__wyGSRoots().filter(r => r !== sc) : [] } catch (e) { } window.wyGeoShareAll([...R, sc], 'hall' + i) } }; setTimeout(go, 1500) }   /* 其他場景排前面：館內零件優先改用島上、城堡已有的那一份（拆館時共用份在別的場景有人用，不會被放） */
  /* Venture Hall球體去重（開場 geoshare 的 dd(themeRooms[4],'SphereGeometry') 同一規則：參數、資料逐值相同才共用；沒有別人用的舊形狀放掉） */
  function sphereShare(root) {
    const wd = a => a.byteLength % 4 === 0 ? new Uint32Array(a.buffer, a.byteOffset, a.byteLength / 4) : new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
    const eqA = (x, y) => { if (!x || !y || x.itemSize !== y.itemSize || x.normalized !== y.normalized || x.array.constructor !== y.array.constructor || x.array.length !== y.array.length) return false; const u = wd(x.array), w = wd(y.array); for (let k = 0; k < u.length; k++) if (u[k] !== w[k]) return false; return true };
    const plain = g => { if (!g || !g.isBufferGeometry) return false; if (g.morphAttributes && Object.keys(g.morphAttributes).length) return false; if (g.userData && Object.keys(g.userData).length) return false; for (const n in g.attributes) { const at = g.attributes[n]; if (!at || at.isInterleavedBufferAttribute || at.isInstancedBufferAttribute || !at.array || !at.array.length || at.version !== 0) return false } if (g.index && (!g.index.array || !g.index.array.length || g.index.version !== 0)) return false; return true };
    const same = (a, b) => { const ka = Object.keys(a.attributes).sort(), kb = Object.keys(b.attributes).sort(); if (ka.join() !== kb.join()) return false; for (const n of ka) if (!eqA(a.attributes[n], b.attributes[n])) return false; if (!!a.index !== !!b.index) return false; if (a.index && !eqA(a.index, b.index)) return false; if (a.drawRange.start !== b.drawRange.start || a.drawRange.count !== b.drawRange.count || a.name !== b.name) return false; return JSON.stringify(a.groups) === JSON.stringify(b.groups) };
    const users = new Map(); root.traverse(x => { if (x.geometry) users.set(x.geometry, (users.get(x.geometry) || 0) + 1) });
    const L = []; root.traverse(o => { if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.morphTargetInfluences || !o.geometry || o.geometry.type !== 'SphereGeometry' || (o.userData && o.userData.wyMerged)) return; for (let q = o; q; q = q.parent) if (q.userData && q.userData.wyNoMerge) return; if (plain(o.geometry)) L.push(o) });
    const canon = new Map(), map = new Map(), rep = new Map();
    for (const o of L) { const g = o.geometry; if (map.has(g)) continue; const k = JSON.stringify(g.parameters || {}) + '|' + Object.keys(g.attributes).sort().map(n => n + g.attributes[n].array.length).join(',') + '|' + (g.index ? g.index.array.length : 0); let C = canon.get(k); if (!C) canon.set(k, C = []); const hit = C.find(c => c === g || same(c, g)); if (!hit) { C.push(g); map.set(g, g) } else map.set(g, hit) }
    for (const o of L) { const g = o.geometry, h = map.get(g); if (h && h !== g) { if (!h.boundingSphere && g.boundingSphere) h.boundingSphere = g.boundingSphere.clone(); if (!h.boundingBox && g.boundingBox) h.boundingBox = g.boundingBox.clone(); o.geometry = h; rep.set(g, (rep.get(g) || 0) + 1) } }
    rep.forEach((c, g) => { if (users.get(g) === c) { try { g.dispose() } catch (e) { } } });
  }
  async function runStep(i, J) { const [nm, f] = J.steps[J.k++]; const t = performance.now(); try { await f() } catch (e) { err(i, e) } ST[i].steps[nm] = +(performance.now() - t).toFixed(1) }
  function start(i) {
    if (!rooms[i] || !rooms[i].__wyGone || job[i]) return job[i] && job[i].p;
    const J = job[i] = { steps: stepsOf(i), k: 0, t0: performance.now() };
    J.p = (async () => { while (J.k < J.steps.length) { if (J.sync) return; await runStep(i, J); await new Promise(r => requestAnimationFrame(() => r())) } done(i) })();
    return J.p;
  }
  function done(i) { const J = job[i]; if (!J || J.fin) return; J.fin = 1; ST[i].builds++; ST[i].buildMs = Math.round(performance.now() - J.t0); delete job[i]; lastUse.set(i, performance.now()) }
  /* 進館當下還沒蓋好：剩下的同步步驟立刻做完（形狀整理這種非同步的照樣在背景完成，畫面不變） */
  function ensure(i) {
    if (!(rooms[i] && rooms[i].__wyGone) && !job[i]) return;
    if (!job[i]) { job[i] = { steps: stepsOf(i), k: 0, t0: performance.now() }; }
    const J = job[i]; J.sync = 1; ST[i].syncEnter = (ST[i].syncEnter || 0) + 1;
    while (J.k < J.steps.length) { const [nm, f] = J.steps[J.k++]; const t = performance.now(); try { const r = f(); if (r && r.then) r.catch(e => err(i, e)) } catch (e) { err(i, e) } ST[i].steps[nm] = +(performance.now() - t).toFixed(1) }
    done(i);
  }
  H.wrapEnter((orig, self, args) => { const i = +args[0]; if (HALLS.includes(i)) { try { ensure(i) } catch (e) { err(i, e) } lastUse.set(i, performance.now()) } return orig.apply(self, args) });
  /* 點建築、走近大門、傳送門：開始重蓋 */
  const hookPrep = () => { const o = window.__wyPrepIn; if (typeof o !== 'function' || o.__wyRB) return !!(o && o.__wyRB); const f = function (k) { try { if (HALLS.includes(+k)) start(+k) } catch (e) { } return o.apply(this, arguments) }; f.__wyRB = 1; window.__wyPrepIn = f; return true };
  const hp = setInterval(() => { if (hookPrep()) clearInterval(hp) }, 1000);
  /* 離館滿 N 秒放掉（開場的圖片整理、合併、形狀整理都做完之後才開始，避免跟它們同時改同一館） */
  const lastUse = new Map();
  setInterval(() => {
    try {
      if (window.__wyMagicOn) return; const G = window.__wyGame; if (!G) return;
      if (!(window.__wyRedrawDone && window.__wyMergeFrozenDone && window.wyMatShare !== undefined && window.wyTexDup !== undefined)) return;
      let inside = false, room = 0; try { inside = !!G.inside(); room = +G.room() || 0 } catch (e) { }
      const now = performance.now();
      for (const i of HALLS) {
        if (inside && room === i) { lastUse.set(i, now); continue }
        if (job[i] || !lastUse.has(i) || (rooms[i] && rooms[i].__wyGone)) continue;
        if (now - lastUse.get(i) < N) continue;
        if (window.__wyRoomPend && window.__wyRoomPend(i)) continue;
        try { teardown(i) } catch (e) { err(i, e) }
      }
    } catch (e) { }
  }, 1000);
  const castle = setupCastle(THREE, renderer, N);
  return { teardown, start, ensure, castle, stat: () => ST };
}
/* ---------- 12-11 二線：城堡 2F（5）、Tea Room（6）、3F（7）----------
   城堡各層是 index 最上層直接寫的（officeScene／wy3Scene 與數百個最上層常數，外面約兩千行直接拿著館內物件），不能像五館整館重跑 wyBuildHall；
   所以「放掉」放的是這一層「只屬於這一層」的貼圖與形狀在顯示晶片上的那份，物件、材質、互動清單、員工、名牌、wy-cam、先編過的畫面效果程式都不動（沒有任何清單要清，也就不會留下舊引用）。
   跟 wy-gprel 不同：原稿已被省記憶體程式（memfree／wy-half）換成空殼的貼圖也放——空殼本來就記著還原來源（WeakRef 原稿／無損 PNG 備份／wyi 圖檔或原網址），
   「重蓋」＝電梯一出發（__wyParkFloor）、3F 走廊打開電梯面板（__wyParkFloor(2)）、__wyCastlePrep、換樓層前，先把原稿接回（必要時背景解碼），再分批送回晶片（每格最多 4 毫秒），利用電梯時間做完，不加任何等待。
   形狀：程式端資料完整的才放（省記憶體程式已把方向／貼圖座標陣列丟掉的，晶片上那份是唯一一份，不能放）。1F（大廳）不動；被兩區以上或島上、大廳共用的一律不放。
   統計：window.__wyRebuild.castle[5|6|7]（區號沿用 __wyCastleRoots；跟五館的Hall Five 5 分開放） = { tears, freedMB, tex, geo, skipShared, skipGeoNoCpu, skipTexNoSrc, builds, buildMs, early, late } */
function setupCastle(THREE, renderer, N) {
  const Z = [5, 6, 7], NAME = { 5: 'Castle 2F', 6: 'Tea Room', 7: 'Castle 3F' }, FZ = f => f === 2 ? [5, 6] : f === 3 ? [7] : [];
  const ST = window.__wyRebuild.castle = {}; for (const z of Z) ST[z] = { name: NAME[z], tears: 0, freedMB: 0, tex: 0, geo: 0, skipShared: 0, skipGeoNoCpu: 0, skipTexNoSrc: 0, builds: 0, buildMs: 0, early: 0, late: 0, err: '' };
  if (!renderer) return null;
  const zone = z => { try { const C = window.__wyCastleRoots && window.__wyCastleRoots(); return C && C[z] ? C[z][0] : null } catch (e) { return null } };
  const SEEN = new Set(); const R0 = renderer.render;
  renderer.render = function (sc) { try { if (sc && sc.isScene && !window.__wyMgActive && !window.__wyMgOwner) SEEN.add(sc) } catch (e) { } /* 12-17 知識島閃退根因：知識島各關借用同一個畫面時也被記進這張清單、整關放不掉；知識島在畫的時候不記，城堡照原本 */ return R0.apply(this, arguments) };
  const TK = ['map', 'alphaMap', 'emissiveMap', 'normalMap', 'bumpMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'lightMap', 'specularMap', 'displacementMap', 'clearcoatMap', 'clearcoatNormalMap', 'clearcoatRoughnessMap', 'sheenColorMap', 'sheenRoughnessMap', 'transmissionMap', 'thicknessMap', 'iridescenceMap', 'iridescenceThicknessMap', 'anisotropyMap', 'specularIntensityMap', 'specularColorMap', 'gradientMap', 'matcap', 'envMap'];
  const texOf = (m, f) => { for (const k of TK) { const t = m[k]; if (t && t.isTexture) f(t) } const U = m.uniforms; if (U) for (const k in U) { const v = U[k] && U[k].value; if (v && v.isTexture) f(v) } };
  const geoAttrs = g => { const L = []; for (const n in g.attributes) L.push(g.attributes[n]); if (g.morphAttributes) for (const n in g.morphAttributes) for (const a of g.morphAttributes[n] || []) L.push(a); if (g.index) L.push(g.index); return L };
  function owners() {
    const roots = new Map(); for (const z of Z) { const r = zone(z); if (r) roots.set(r, z) }
    const gO = new Map(), sO = new Map(), tO = new Map();
    const mark = (M, k, z) => { let s = M.get(k); if (!s) M.set(k, s = new Set()); s.add(z) };
    const walk = (o, z) => { const zz = roots.has(o) ? roots.get(o) : z; if (o.geometry) mark(gO, o.geometry, zz); const ms = o.material ? [].concat(o.material) : []; for (const m of ms) if (m) texOf(m, t => { mark(tO, t, zz); if (t.source) mark(sO, t.source, zz) }); const ch = o.children; for (let i = 0; i < ch.length; i++) walk(ch[i], zz) };
    const scs = new Set(SEEN); for (const r of roots.keys()) { let q = r; while (q.parent) q = q.parent; scs.add(q) }
    try { for (const r of window.__wyRooms || []) if (r && r.scene) scs.add(r.scene) } catch (e) { }
    for (const sc of scs) walk(sc, roots.has(sc) ? roots.get(sc) : 0);
    return { gO, sO, tO, roots };
  }
  const isUp = t => { try { const p = renderer.properties.get(t); return !!(p && p.__webglTexture) } catch (e) { return false } };
  const geoBytes = g => { const At = renderer.__wyAttrs; if (!At || !g || !g.isBufferGeometry) return 0; let b = 0; for (const a of geoAttrs(g)) { if (!a || a.isGLBufferAttribute) return -1; const d = At.get(a); if (!d) return 0; const arr = a.isInterleavedBufferAttribute ? a.data && a.data.array : a.array; if (!arr || !arr.length || arr.byteLength !== d.size) return -1; b += d.size } return b };
  const stubOf = t => { const d = t.source && t.source.data; return d && (d.__mfStub || d.__wyStub) ? d : null };
  /* 原稿或還原來源在不在：在才放 */
  const texBytes = t => {
    if (t.isVideoTexture || t.isRenderTargetTexture || t.isDepthTexture || t.isFramebufferTexture || t.isCubeTexture || t.isData3DTexture || t.isDataArrayTexture || t.isCompressedArrayTexture) return -1;
    if (t.isCompressedTexture) { const mm = t.mipmaps; if (!mm || !mm.length) return -1; let b = 0; for (const m of mm) { if (!m || !m.data || !m.data.length) return -1; b += m.data.byteLength } return b }
    const d = t.source && t.source.data; if (!d) return -1;
    const w = d.width || d.naturalWidth || 0, h = d.height || d.naturalHeight || 0; if (w <= 1 && h <= 1) return -1;   /* 收起中的 1×1 空畫布（__rpE）不碰 */
    if (d.__rpE) return -1;
    const stb = stubOf(t);
    if (stb) { const src = t.source; const back = src.__mfRef && src.__mfRef.deref && src.__mfRef.deref(); if (!(back || stb.blob || stb.src)) return -1 }
    else if (t.isDataTexture) { if (!(d.data && d.data.length)) return -1 }
    else if (!(d.tagName === 'CANVAS' || (d.tagName === 'IMG' && d.complete !== false) || (typeof ImageBitmap !== 'undefined' && d instanceof ImageBitmap) || (typeof ImageData !== 'undefined' && d instanceof ImageData))) return -1;
    return w * h * 4 * (t.generateMipmaps ? 4 / 3 : 1);
  };
  const REL = new Map(), lastUse = new Map(), used = new Set();
  function teardown(z) {
    const root = zone(z); if (!root || REL.has(z)) return;
    const S = ST[z]; const { gO, sO, tO, roots } = owners(); const G = new Set(), T = new Set(); let bytes = 0;
    const walk = o => { if (o !== root && roots.has(o)) return;
      if (o.geometry && !G.has(o.geometry)) { const g = o.geometry, own = gO.get(g); if (own && own.size === 1 && own.has(z)) { const b = geoBytes(g); if (b > 0) { G.add(g); bytes += b } else if (b < 0) S.skipGeoNoCpu++ } else S.skipShared++ }
      const ms = o.material ? [].concat(o.material) : []; for (const m of ms) if (m) texOf(m, t => { if (T.has(t) || !isUp(t)) return; const a = tO.get(t), b = t.source && sO.get(t.source); if (!(a && a.size === 1 && a.has(z) && b && b.size === 1 && b.has(z))) { S.skipShared++; return } const c = texBytes(t); if (c < 0) { S.skipTexNoSrc++; return } T.add(t); bytes += c });
      const ch = o.children; for (let i = 0; i < ch.length; i++) walk(ch[i]) };
    walk(root);
    for (const g of G) { try { g.dispose() } catch (e) { } }
    for (const t of T) { try { t.dispose() } catch (e) { } }
    REL.set(z, { geo: G, tex: T });
    S.tears++; S.geo = G.size; S.tex = T.size; S.freedMB = +(bytes / 1048576).toFixed(2); S.tornAt = Math.round(performance.now());
  }
  /* 原稿接回：WeakRef 還在就直接接；不在就從無損備份／圖檔背景解碼，好了才送 */
  function revive(t) {
    const stb = stubOf(t); if (!stb) return Promise.resolve(true);
    const src = t.source; const back = src.__mfRef && src.__mfRef.deref && src.__mfRef.deref();
    if (back) { src.data = back; return Promise.resolve(true) }
    const url = stb.blob ? URL.createObjectURL(stb.blob) : stb.src; if (!url) return Promise.resolve(false);
    return new Promise(res => { const im = new Image(); if (!stb.blob) im.crossOrigin = 'anonymous';
      const fin = ok => { if (stb.blob) setTimeout(() => URL.revokeObjectURL(url), 1000); if (ok && src.data === stb) { src.data = im; if (stb.blob) src.__mfBlob = stb.blob } res(ok && src.data === im) };
      im.onload = () => { const p = im.decode ? im.decode().catch(() => { }) : Promise.resolve(); p.then(() => fin(true)) }; im.onerror = () => fin(false); im.src = url });
  }
  const queue = []; let pumping = false;
  const vaoSafe = (gl, f) => { if (!gl.bindVertexArray) { f(); return } const vb = gl.getParameter(gl.VERTEX_ARRAY_BINDING); gl.bindVertexArray(null); try { f() } finally { gl.bindVertexArray(vb) } };
  const up1 = (k, x) => { const gl = renderer.getContext(); if (gl.isContextLost && gl.isContextLost()) return;
    if (k === 't') { if (!isUp(x) && !stubOf(x)) renderer.initTexture(x) }
    else { const At = renderer.__wyAttrs; if (!At) return; for (const a of geoAttrs(x)) { if (a === x.index) continue; At.update(a, gl.ARRAY_BUFFER) } if (x.index) vaoSafe(gl, () => At.update(x.index, gl.ELEMENT_ARRAY_BUFFER)) } };
  function pump() {
    if (pumping) return; pumping = true;
    const step = () => { const t0 = performance.now(); while (queue.length && performance.now() - t0 < 4) { const [, k, x] = queue.shift(); try { up1(k, x) } catch (e) { } } if (queue.length) requestAnimationFrame(step); else { pumping = false; for (const z of Z) { const J = job[z]; if (J && !J.pend && !queue.some(q => q[0] === z)) fin(z) } } };
    requestAnimationFrame(step);
  }
  const job = {};
  function fin(z) { const J = job[z]; if (!J) return; delete job[z]; ST[z].builds++; ST[z].buildMs = Math.round(performance.now() - J.t0); lastUse.set(z, performance.now()) }
  /* 重蓋：形狀先排，貼圖等原稿接回就排 */
  function start(z) {
    const R = REL.get(z); if (!R || job[z]) return; REL.delete(z); lastUse.set(z, performance.now());
    const J = job[z] = { t0: performance.now(), pend: 0, R };
    for (const g of R.geo) queue.push([z, 'g', g]);
    for (const t of R.tex) { if (!stubOf(t)) { queue.push([z, 't', t]); continue } J.pend++; revive(t).then(ok => { J.pend--; if (ok) queue.push([z, 't', t]); pump(); if (!J.pend && !queue.some(q => q[0] === z) && !pumping) fin(z) }) }
    pump(); if (!J.pend && !queue.length && !pumping) fin(z);
  }
  /* 已經要進那一層了：剩下的同步送完（原稿還在解碼中的，照省記憶體程式原本的還原流程補上，不卡畫面） */
  function ensure(z) {
    if (REL.has(z)) start(z); const J = job[z]; if (!J) return; ST[z].late++;
    for (let k = queue.length - 1; k >= 0; k--) if (queue[k][0] === z) { const [, kk, x] = queue[k]; queue.splice(k, 1); try { up1(kk, x) } catch (e) { } }
    for (const t of J.R.tex) if (!isUp(t)) { try { renderer.initTexture(t) } catch (e) { } }
    for (const g of J.R.geo) { try { const At = renderer.__wyAttrs; const a = g.attributes && g.attributes.position; if (At && a && !At.get(a)) up1('g', g) } catch (e) { } }
    fin(z);
  }
  const prep = (f, early) => { for (const z of FZ(+f)) { if (REL.has(z)) { if (early) ST[z].early++; start(z) } } };
  /* 電梯出發、3F 走廊打開電梯面板（index 原本就呼叫 __wyParkFloor）；原本有的照樣呼叫 */
  const oF = window.__wyParkFloor; window.__wyParkFloor = function (f, cb) { try { prep(f, 1) } catch (e) { } if (oF) return oF.apply(this, arguments); try { cb && cb() } catch (e) { } return Promise.resolve() };
  const hook = () => { let ok = true;
    const p = window.__wyCastlePrep; if (typeof p === 'function' && !p.__wyRB) { const f = function (fl) { try { for (const x of fl || [1]) prep(x, 1) } catch (e) { } return p.apply(this, arguments) }; f.__wyRB = 1; window.__wyCastlePrep = f } else if (typeof p !== 'function') ok = false;
    const G = window.__wyGame; if (G && typeof G.setFloor === 'function' && !G.setFloor.__wyRB) { const s = G.setFloor; const f = function (n) { try { for (const z of FZ(+n)) ensure(z) } catch (e) { } return s.apply(this, arguments) }; f.__wyRB = 1; G.setFloor = f } else if (!G) ok = false;
    return ok };
  const hk = setInterval(() => { if (hook()) clearInterval(hk) }, 1000);
  /* 每格看一次：人已經在那一層（樓梯、直接換樓層等其他路徑）就同步補完 */
  let lastFl = -1; const watch = () => { try { const G = window.__wyGame; if (G) { const inside = !!G.inside(), room = +G.room() || 0, fl = inside && !room ? +G.floor() || 0 : 0; if (fl !== lastFl) { lastFl = fl; for (const z of FZ(fl)) if (REL.has(z) || job[z]) ensure(z) } } } catch (e) { } requestAnimationFrame(watch) }; requestAnimationFrame(watch);
  /* 離開該層滿 N 秒放掉（開場整理都做完才開始；知識島裡不動） */
  setInterval(() => {
    try {
      if (window.__wyMagicOn) return; const gl = renderer.getContext(); if (!gl || (gl.isContextLost && gl.isContextLost())) return;
      const G = window.__wyGame; if (!G) return;
      if (!(window.__wyRedrawDone && window.__wyMergeFrozenDone && window.wyMatShare !== undefined && window.wyTexDup !== undefined)) return;
      let inside = false, room = 0, fl = 0; try { inside = !!G.inside(); room = +G.room() || 0; fl = +G.floor() || 0 } catch (e) { }
      const now = performance.now(), cur = new Set(inside && !room ? FZ(fl) : []);
      for (const z of cur) { used.add(z); lastUse.set(z, now) }
      for (const z of Z) { if (cur.has(z) || !used.has(z) || REL.has(z) || job[z]) continue; if (now - (lastUse.get(z) || 0) >= N) { try { teardown(z) } catch (e) { ST[z].err = String(e && e.message || e).slice(0, 160) } } }
    } catch (e) { }
  }, 1000);
  return { teardown, start, ensure, rel: REL };
}
