// v508 圖片瘦身：圖片比手機畫面上可能顯示的最大尺寸還大很多時，縮小到剛好夠用（長邊上限 cap）。
// 平常看到的大多是縮小後的版本（GPU 本來就會用縮小版來畫遠處），畫面幾乎看不出差別；
// 招牌這類「之後還會重畫文字」的圖，重畫時會自動再縮一次，不會壞掉。
export function setupTexFit(T, { cap = 1280, keep = null } = {}) {
  let map = new WeakMap();      // 舊圖 → 新的小圖（12-07：舊圖沒人用了就自動放掉，不再一直抓著）
  const keys = ['map', 'emissiveMap', 'alphaMap', 'roughnessMap', 'metalnessMap', 'normalMap', 'aoMap', 'bumpMap'];
  /* 12-07 晚：重縮時沿用同一張小畫布（原本每次都新開一張，舊的變成垃圾堆著，進知識島時瞬間多出約 75MB）；畫出來一樣 */
  const shrink = (src, w, h, dst) => {
    const k = cap / Math.max(w, h), nw = Math.max(1, Math.round(w * k)), nh = Math.max(1, Math.round(h * k));
    const c = (dst && dst.tagName === 'CANVAS') ? dst : document.createElement('canvas'); if (c.width !== nw) c.width = nw; if (c.height !== nh) c.height = nh;
    const g = c.getContext('2d'); g.clearRect(0, 0, nw, nh); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, nw, nh); return c;
  };
  function smallFor(S) {
    if (map.has(S)) return map.get(S);
    let r = null;
    const src = S.data;
    if (src && src.tagName !== 'VIDEO' && !(src.tagName === 'IMG' && !src.complete)) {
      const w = src.width || src.naturalWidth || 0, h = src.height || src.naturalHeight || 0;
      if (w && h && Math.max(w, h) > cap && !(src.src && keep && keep.test(src.src)) && (src.tagName === 'IMG' || src.tagName === 'CANVAS' || (typeof ImageBitmap !== 'undefined' && src instanceof ImageBitmap))) {
        const NS = new T.Source(shrink(src, w, h)), oW = new WeakRef(src); NS.__wyOrigW = oW; NS.__wyOrigImg = src.tagName === 'IMG'; /* 12-07：原圖只用「弱連結」記著：還有程式拿著原圖（之後會重畫）就照舊重縮；沒人拿著了（不可能再重畫）就讓手機回收 */
        // 之後程式在原本那張大圖上重畫（招牌換字等）並通知更新時，自動重新縮一次
        Object.defineProperty(NS, 'needsUpdate', { configurable: true, set(v) { if (v === true) { try { const orig = oW.deref(); if (orig) { const ww = orig.width || orig.naturalWidth, hh = orig.height || orig.naturalHeight; this.data = shrink(orig, ww, hh, (this.data && this.data !== orig) ? this.data : null) } } catch (e) { } this.version++ } } });
        r = { NS, saved: (w * h - NS.data.width * NS.data.height) * 4 * 1.33 };
      }
    }
    map.set(S, r); return r;
  }
  function fitTex(t) {
    if (!t || !t.isTexture || t.isVideoTexture || t.isRenderTargetTexture || t.isDataTexture || t.isCompressedTexture || t.isCubeTexture || !t.source) return 0;
    if (t.userData.wyFit) return 0;
    const r = smallFor(t.source); if (!r) return 0;
    t.dispose();                    // 先釋放舊的大圖
    t.source = r.NS; t.userData.wyFit = true; t.needsUpdate = true;
    return r.saved;
  }
  function apply(roots) {
    let saved = 0; const seenSrc = new Set();
    for (const root of [].concat(roots)) root.traverse(o => { if (o.isSprite) return; /* 陳老闆：拱形名牌（浮在家具上的名牌）近看會變軟 → 名牌一律維持原畫質 */ const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      for (const m of ms) for (const k of keys) { const t = m[k]; if (!t || !t.isTexture) continue; const S = t.source; const s = fitTex(t); if (s && !seenSrc.has(S)) { seenSrc.add(S); saved += s } } });
    map = new WeakMap(); /* 12-07：做完就不再記著舊圖→新圖的對照 */
    return saved;
  }
  /* v554 閃退根本修正：圖片依「貼在多大的東西上」決定大小。例如 1 公尺的旗子不需要 1280 的大圖。
     以手機最近能看到的距離估：每公尺約 170 點，最小 512、最大 1024；同一張圖重複載入的（各島同一個 Logo）共用一份。
     會重複貼滿（磁磚、地板）、名牌、大於 6 公尺的東西都不動 */
  function small(roots, { ppm = 170, lo = 512, hi = 1024 } = {}) {
    const info = new Map(); const V = new T.Vector3();
    for (const root of [].concat(roots)) { if (!root) continue; root.updateMatrixWorld(true); root.traverse(o => {
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; if (!ms.length) return;
      let ext = 99; try { if (o.isSprite) ext = 99; else if (o.geometry) { if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); o.getWorldScale(V); ext = o.geometry.boundingSphere.radius * 2 * Math.max(V.x, V.y, V.z) } } catch (e) { ext = 99 }
      for (const m of ms) for (const k of keys) { const t = m[k]; if (!t || !t.isTexture || !t.source) continue; const S = t.source; let r = info.get(S); if (!r) { r = { ext: 0, bad: false, tex: new Set() }; info.set(S, r) }
        r.tex.add(t); r.ext = Math.max(r.ext, ext); if (t.isVideoTexture || t.isRenderTargetTexture || t.isDataTexture || t.isCompressedTexture || t.isCubeTexture || t.repeat.x !== 1 || t.repeat.y !== 1 || t.offset.x || t.offset.y || o.isSprite) r.bad = true }
    }) }
    let saved = 0; const same = new Map();
    const fp = c => { try { const q = document.createElement('canvas'); q.width = q.height = 48; const g = q.getContext('2d', { willReadFrequently: true }); g.drawImage(c, 0, 0, 48, 48); const d = g.getImageData(0, 0, 48, 48).data; let h1 = 2166136261, h2 = 0; for (let i = 0; i < d.length; i++) { h1 = Math.imul(h1 ^ (d[i] >> 2), 16777619); h2 = (h2 + d[i] * (i % 251 + 1)) | 0 } return c.width + 'x' + c.height + ':' + (h1 >>> 0) + ':' + h2 } catch (e) { return null } };
    for (const [S, r] of info) {
      if (r.bad) continue; const src = S.data; const isImg0 = src && (src.tagName === 'IMG' || !!S.__wyOrigImg); if (r.ext > 6 && !(isImg0 && r.ext <= 12)) continue; /* v554：圖檔來的 Logo 等（6～12 公尺的東西上）也縮到最大 1024 */ if (!src || src.tagName === 'VIDEO' || (src.tagName === 'IMG' && !src.complete)) continue;
      const w = src.width || src.naturalWidth || 0, h = src.height || src.naturalHeight || 0; if (!w || !h) continue;
      const want = Math.min(hi, Math.max(lo, Math.ceil(r.ext * ppm / 128) * 128));
      const still = src.tagName === 'IMG' || !!S.__wyOrigImg; /* 圖檔來的圖不會再重畫，才可以共用；程式畫的招牌之後可能換字，縮小後換字時自動重縮 */
      let NS = S; if (Math.max(w, h) > want * 1.15) { const k = want / Math.max(w, h); const mkW = new WeakRef((S.__wyOrigW && S.__wyOrigW.deref()) || src); const mk = () => { const o = mkW.deref(); if (!o) return null; const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); const g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(o, 0, 0, c.width, c.height); return c }; const c = mk(); NS = new T.Source(c); if (still) NS.__wyOrigImg = true; else { Object.defineProperty(NS, 'needsUpdate', { configurable: true, set(v) { if (v === true) { try { const n = mk(); if (n) this.data = n } catch (e) { } this.version++ } } }) } saved += (w * h - c.width * c.height) * 4 * 1.33 }
      const key = still ? fp(NS.data) : null; if (key) { const o = same.get(key); if (o && o !== NS) { saved += NS.data.width * NS.data.height * 4 * 1.33; NS = o } else same.set(key, NS) }
      if (NS === S) continue;
      for (const t of r.tex) { if (t.userData.wyLive) continue; t.dispose(); t.source = NS; t.userData.wyFit = true; t.needsUpdate = true }
    }
    info.clear(); same.clear(); /* 12-07：做完就清掉清單，清單不再抓著舊圖 */
    return saved;
  }
  /* v554 閃退根本修正：沒有透明部分的圖（牆面、木紋、招牌底、照片），在顯示晶片裡改用一半大小的存法（RGB565）。
     每個點從 4 個位元組變 2 個，圖的尺寸不變；有透明的圖（名牌、貼紙）照原本存法 */
  function slim(roots) {
    const done = new Set(); let saved = 0; const keysA = keys;
    const opaque = src => { try { const q = document.createElement('canvas'); q.width = q.height = 64; const g = q.getContext('2d', { willReadFrequently: true }); g.drawImage(src, 0, 0, 64, 64); const d = g.getImageData(0, 0, 64, 64).data; for (let i = 3; i < d.length; i += 4) if (d[i] < 255) return false; return true } catch (e) { return false } };
    for (const root of [].concat(roots)) { if (!root) continue; root.traverse(o => {
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      for (const m of ms) { if (!m) continue; for (const k of keysA) { const t = m[k]; if (!t || !t.isTexture || done.has(t)) continue; done.add(t);
        if (t.isVideoTexture || t.isRenderTargetTexture || t.isDataTexture || t.isCompressedTexture || t.isCubeTexture || t.internalFormat || t.format !== T.RGBAFormat || t.type !== T.UnsignedByteType) continue;
        if (m.transparent || m.alphaTest > 0 || k === 'alphaMap' || o.isSprite) continue;
        const src = t.source && t.source.data; if (!src || src.tagName === 'VIDEO' || (src.tagName === 'IMG' && !src.complete)) continue;
        const w = src.width || src.naturalWidth || 0, h = src.height || src.naturalHeight || 0; if (w * h < 128 * 128) continue;
        if (t.source.__wyOpq === undefined) t.source.__wyOpq = opaque(src);
        if (!t.source.__wyOpq) continue;
        t.format = T.RGBFormat; t.internalFormat = 'RGB565'; t.needsUpdate = true; saved += w * h * 2 * 1.33;
      } }
    }) }
    return saved;
  }
  /* v554：內容一模一樣的圖（逐點比對完全相同）只留一份共用；之後還會重畫的圖不動 */
  function dedupe(roots) {
    const by = new Map(); let saved = 0; const seen = new Set();
    const q = document.createElement('canvas'); q.width = q.height = 32; const g = q.getContext('2d', { willReadFrequently: true });
    for (const root of [].concat(roots)) { if (!root) continue; root.traverse(o => {
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      for (const m of ms) { if (!m) continue; for (const k of keys) { const t = m[k]; if (!t || !t.isTexture || !t.source) continue; const S = t.source; const d = S.data;
        if (!d || (d.tagName !== 'CANVAS' && d.tagName !== 'IMG') || S.version > 2 || t.isVideoTexture) continue;
        if (!seen.has(S)) { seen.add(S); try { g.clearRect(0, 0, 32, 32); g.drawImage(d, 0, 0, 32, 32); const px = g.getImageData(0, 0, 32, 32).data; let h = 2166136261; for (let i = 0; i < px.length; i++) { h ^= px[i]; h = Math.imul(h, 16777619) } S.__wyH = (d.width || d.naturalWidth) + 'x' + (d.height || d.naturalHeight) + ':' + (h >>> 0) } catch (e) { S.__wyH = null } }
        if (!S.__wyH) continue; if (!by.has(S.__wyH)) by.set(S.__wyH, new Map()); const M = by.get(S.__wyH); if (!M.has(S)) M.set(S, []); M.get(S).push(t);
      } }
    }) }
    const full = d => { const c = document.createElement('canvas'); c.width = d.width || d.naturalWidth; c.height = d.height || d.naturalHeight; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(d, 0, 0); return x.getImageData(0, 0, c.width, c.height).data };
    for (const M of by.values()) { if (M.size < 2) continue; const L = [...M.keys()]; const A = L[0]; let ad = null; try { ad = full(A.data) } catch (e) { continue }
      for (let i = 1; i < L.length; i++) { const B = L[i]; let same = false; try { const bd = full(B.data); same = bd.length === ad.length && bd.every((v, j) => v === ad[j]) } catch (e) { } if (!same) continue;
        for (const t of M.get(B)) { t.dispose(); t.source = A; t.needsUpdate = true } saved += (A.data.width || 0) * (A.data.height || 0) * 4 * 1.33 } }
    return saved;
  }
  return { apply, small, slim, dedupe };
}
