// 12-11 一線 v601（陳老闆授權：不影響畫面、不降畫質、不增加等待）
// 1. 相同形狀共用擴大：開場 geoshare（dd）原本只做企業館的球、3F 的方塊；這裡把同一規則用到全部場景（島上、大廳、2F、茶水間、3F、各館），
//    並且跨場景共用。規則同 dd：形狀種類相同、每個資料陣列（位置、方向、貼圖座標…、索引）逐位元相同、沒被改過（version 0）、沒被省記憶體程式放掉才共用；
//    只做「不會動、不能點、沒有特殊效果」的零件（跟合併 wy-merge-static 同一份 userData 白名單；人物、門、標籤、會動的整棵不碰）。
//    換完以後，舊形狀在所有場景（含合併備份）都沒人用了才放掉。
// 2. 換下的舊形狀放掉（細分 wyTess 換掉的原形狀、選角換掉的舊小人）：排進同一個清掃，所有場景都沒人用了才 dispose（沒人用＝不必重新上傳，不會閃）。
// 全部排進背景工作列（wyBgQ），每格最多約 4ms，走路、操作時暫停；知識島裡不做。
// 統計：window.__wyGeoShare[tag] = { cand, meshes, freed, MB, ms }，window.__wyRetire = { queued, freed, kept, MB }
export function setupGeoShare(THREE) {
  if (window.wyGeoShareAll) return;
  const OK = new Set(['wyZfix', 'wyZ509', 'wyTess', 'wyLux', 'wyOR', 'wyCB', 'wyBS', 'wyBG', 'wyFit', 'wyKuaiDone', 'wyGB', 'wyNoLux', 'wyIsleLux', 'wyFtn', 'wyMainFountain', 'dy', 'island', 'wyExtLux']);
  const OBR = THREE.Object3D.prototype.onBeforeRender;
  const wd = a => a.byteLength % 4 === 0 ? new Uint32Array(a.buffer, a.byteOffset, a.byteLength / 4) : new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
  const plain = g => { if (!g || !g.isBufferGeometry) return false; if (g.morphAttributes && Object.keys(g.morphAttributes).length) return false; if (g.userData && Object.keys(g.userData).length) return false; for (const n in g.attributes) { const a = g.attributes[n]; if (!a || a.isInterleavedBufferAttribute || a.isInstancedBufferAttribute || !a.array || !a.array.length || a.version !== 0 || a.__mfQueued) return false } if (g.index && (!g.index.array || !g.index.array.length || g.index.version !== 0 || g.index.__mfQueued)) return false; return true };
  const intact = g => { for (const n in g.attributes) { const a = g.attributes[n]; if (!a || a.isInterleavedBufferAttribute || !a.array || !a.array.length || a.__mfQueued) return false } if (g.index && (!g.index.array || !g.index.array.length || g.index.__mfQueued)) return false; return true };
  const eqA = (x, y) => { if (!x || !y || x.itemSize !== y.itemSize || x.normalized !== y.normalized || x.array.constructor !== y.array.constructor || x.array.length !== y.array.length) return false; const u = wd(x.array), w = wd(y.array); if (u.length !== w.length) return false; for (let i = 0; i < u.length; i++) if (u[i] !== w[i]) return false; return true };
  const same = (a, b) => { if (a.type !== b.type) return false; const ka = Object.keys(a.attributes).sort(), kb = Object.keys(b.attributes).sort(); if (ka.join() !== kb.join()) return false; for (const n of ka) if (!eqA(a.attributes[n], b.attributes[n])) return false; if (!!a.index !== !!b.index) return false; if (a.index && !eqA(a.index, b.index)) return false; if (a.drawRange.start !== b.drawRange.start || a.drawRange.count !== b.drawRange.count || a.name !== b.name) return false; return JSON.stringify(a.groups) === JSON.stringify(b.groups) };
  const fnv = u => { let h = 2166136261 >>> 0; for (let i = 0; i < u.length; i++) { h ^= u[i]; h = Math.imul(h, 16777619) >>> 0 } return h };
  const keyOf = g => g.type + '|' + Object.keys(g.attributes).sort().map(n => n + g.attributes[n].itemSize + g.attributes[n].array.constructor.name + g.attributes[n].array.length).join(',') + '|' + (g.index ? g.index.array.length : 0) + '|' + fnv(wd(g.attributes.position ? g.attributes.position.array : new Uint8Array(0)));
  const bytes = g => { let s = 0; for (const n in g.attributes) { const a = g.attributes[n]; const ar = a && (a.isInterleavedBufferAttribute ? a.data && a.data.array : a.array); s += ar ? ar.byteLength : 0 } if (g.index && g.index.array) s += g.index.array.byteLength; return s };
  /* 分批執行：每格最多 4ms（跟其他背景工作共用每格額度），走路、操作時等一下；知識島裡暫停 */
  const run = gen => new Promise(done => {
    const step = () => {
      if (window.__wyMagicOn || (window.wyBusy && window.wyBusy())) { setTimeout(step, 700); return }
      const cap = Math.min(4, window.wyFrameLeft ? window.wyFrameLeft(6) : 4); const t0 = performance.now();
      try { while (performance.now() - t0 < Math.max(1, cap)) { if (gen.next().done) { window.wyFrameSpend && window.wyFrameSpend(performance.now() - t0); done(); return } } } catch (e) { console.error('geoshare601', e); done(); return }
      window.wyFrameSpend && window.wyFrameSpend(performance.now() - t0);
      (document.hidden ? f => setTimeout(f, 50) : requestAnimationFrame)(step);
    };
    step();
  });
  const bg = f => (window.wyBgQ ? window.wyBgQ(f) : f());
  /* 目前所有場景（＋合併備份）裡誰在用哪個形狀 */
  function* usedGen(U) {
    const roots = [];
    try { const M = window.__wyMain; if (M && M.scene) roots.push(M.scene) } catch (e) { }
    try { for (const s of (window.__wyIsleScenes ? window.__wyIsleScenes() : [])) roots.push(s) } catch (e) { }
    try { for (const r of window.__wyRooms || []) if (r && r.scene) roots.push(r.scene) } catch (e) { }
    try { for (const r of window.__wyMergeRoots || []) roots.push(r) } catch (e) { }
    try { for (const r of window.__wyRetireRoots || []) roots.push(r) } catch (e) { }
    const seen = new Set(); let n = 0;
    for (const r of roots) { if (!r || seen.has(r)) continue; seen.add(r); const st = [r]; while (st.length) { const o = st.pop(); if (o.geometry) U.add(o.geometry); const ch = o.children; for (let i = 0; i < ch.length; i++) st.push(ch[i]); if (++n % 1500 === 0) yield } }
    try { for (const W of window.__wyMergeWatch || []) for (const b of W.back || []) if (b[0] && b[0].geometry) U.add(b[0].geometry) } catch (e) { }
  }
  /* 12-11 二線：
     (1) 換形狀當下再確認一次兩份都沒被改過、沒被省記憶體程式放掉（分批進行中可能有變）；
     (2) 物件身上記著舊形狀的快取（彎曲 wyBG、大小 wyGB/wyOR/wyCB）一併指到共用份：內容逐位元相同，快取照用、不必重算，舊形狀也才真的放得掉；
     (3) 只放「資料完整、萬一還有沒掃到的使用者也能重新上傳」的舊形狀；資料已被省記憶體程式放掉的留著不動（不會變黑缺塊）。
         例外：選角換下的舊小人只有那個已移除的小人在用（window.__wyRetireOwn），照放；共用份另由 chibi-avatar 的 dispose 保護把關。 */
  const relink = (o, g, h) => { const u = o.userData; if (!u) return; if (u.wyBG === g) u.wyBG = h; for (const k of ['wyGB', 'wyOR', 'wyCB']) { const c = u[k]; if (c && c.g === g) c.g = h } };
  /* ---------- 1. 相同形狀共用（全部場景） ---------- */
  const GS = window.__wyGeoShare = window.__wyGeoShare || {};
  function* shareGen(roots, tag) {
    const S = GS[tag] = { cand: 0, meshes: 0, freed: 0, MB: 0, ms: 0 }; const T0 = performance.now(); let n = 0;
    const L = [];
    for (const r of roots) {
      if (!r) continue; const st = [[r, false]];
      while (st.length) {
        const [o, bad0] = st.pop(); let bad = bad0;
        if (!bad && o !== r) { const ud = o.userData; if (ud) for (const k in ud) if (!OK.has(k)) { bad = true; break } if (o.isSkinnedMesh || o.isInstancedMesh || o.isSprite || o.isPoints || o.isLine || o.isLight || o.isCamera || o.onBeforeRender !== OBR || /^wyFest/.test(o.name || '')) bad = true }
        if (!bad && o.isMesh && !o.morphTargetInfluences && plain(o.geometry)) L.push([o, o.geometry]);
        const ch = o.children; for (let i = 0; i < ch.length; i++) st.push([ch[i], bad]);
        if (++n % 800 === 0) yield;
      }
    }
    S.cand = L.length;
    const canon = new Map(), map = new Map();
    for (const [, g] of L) { if (map.has(g)) continue; const k = keyOf(g); let C = canon.get(k); if (!C) canon.set(k, C = []); let hit = null; for (const c of C) { if (c === g || same(c, g)) { hit = c; break } } if (!hit) { C.push(g); map.set(g, g) } else map.set(g, hit); yield }
    const rep = new Set(); let k = 0;
    for (const [o, g] of L) { const h = map.get(g); if (h && h !== g && o.geometry === g && plain(g) && plain(h)) { if (!h.boundingSphere && g.boundingSphere) h.boundingSphere = g.boundingSphere.clone(); if (!h.boundingBox && g.boundingBox) h.boundingBox = g.boundingBox.clone(); o.geometry = h; relink(o, g, h); rep.add(g); S.meshes++ } if (++k % 400 === 0) yield }
    if (rep.size) { const U = new Set(); yield* usedGen(U); let b = 0; for (const g of rep) { if (U.has(g) || !intact(g)) continue; b += bytes(g); try { g.dispose() } catch (e) { } S.freed++ } S.MB = +(b / 1048576).toFixed(2) }
    S.ms = Math.round(performance.now() - T0);
  }
  window.wyGeoShareAll = (roots, tag) => bg(() => run(shareGen(roots, tag || 'all')));
  /* ---------- 2. 換下的舊形狀放掉（細分、選角換人） ---------- */
  const RT = window.__wyRetire = window.__wyRetire || { queued: 0, freed: 0, kept: 0, MB: 0 };
  const PEND = new Set(); let tm = 0, busy = false;
  const drain = () => { const Q = window.__wyRetireQ; if (Q && Q.length) { for (const g of Q.splice(0)) if (g && g.isBufferGeometry && !PEND.has(g)) { PEND.add(g); RT.queued++ } } };
  function* sweepGen() {
    const L = [...PEND]; PEND.clear(); const U = new Set(); yield* usedGen(U); let b = 0;
    const OWN = window.__wyRetireOwn; for (const g of L) { if (U.has(g) || (!intact(g) && !(OWN && OWN.has(g)))) { RT.kept++; continue } b += bytes(g); try { g.dispose() } catch (e) { } RT.freed++ }
    RT.MB = +(RT.MB + b / 1048576).toFixed(2);
  }
  const kick = () => { drain(); if (!PEND.size || tm || busy) return; tm = setTimeout(() => { tm = 0; busy = true; bg(() => run(sweepGen())).then(() => { busy = false; drain(); if (PEND.size) kick() }, () => { busy = false }) }, 3000) };
  window.wyGeoRetireKick = kick; kick();
}
