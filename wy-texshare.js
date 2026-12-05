// v545 陳老闆 12-05：同一張圖存了好幾份 → 改成共用一份（逐點比對完全一樣才共用，外觀完全不變）
// 只處理畫布或圖片做的圖；影片、算出來的圖不動
const C = document.createElement('canvas'); C.width = C.height = 24;
const X = C.getContext('2d', { willReadFrequently: true });
const small = im => { try { X.clearRect(0, 0, 24, 24); X.drawImage(im, 0, 0, 24, 24); const d = X.getImageData(0, 0, 24, 24).data; let h = 2166136261; for (let i = 0; i < d.length; i++) { h ^= d[i]; h = Math.imul(h, 16777619) >>> 0 } return h } catch (e) { return null } };
const full = im => { try { const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height; const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); return g.getImageData(0, 0, w, h).data } catch (e) { return null } };
const same = (a, b) => { if (!a || !b || a.length !== b.length) return false; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true };
const usable = (t) => t && t.isTexture && !t.isVideoTexture && !t.isRenderTargetTexture && !t.isDataTexture && !t.isCompressedTexture && !t.isCubeTexture && t.source && t.source.data;
export function shareTextures(T, roots) {
  const bySrc = new Map();   // source → [textures]
  for (const r of roots) { if (!r) continue; r.traverse(o => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; for (const m of ms) for (const k in m) { const t = m[k]; if (!usable(t)) continue; const im = t.source.data; const ok = (typeof HTMLCanvasElement !== 'undefined' && im instanceof HTMLCanvasElement) || (typeof HTMLImageElement !== 'undefined' && im instanceof HTMLImageElement && im.complete && im.naturalWidth) || (typeof ImageBitmap !== 'undefined' && im instanceof ImageBitmap); if (!ok) continue; if (!bySrc.has(t.source)) bySrc.set(t.source, new Set()); bySrc.get(t.source).add(t) } }) }
  const groups = new Map();  // 大小＋縮圖指紋 → [source]
  for (const s of bySrc.keys()) { const im = s.data; const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height; if (w * h < 64 * 64) continue; const f = small(im); if (f == null) continue; const key = w + 'x' + h + ':' + f; if (!groups.has(key)) groups.set(key, []); groups.get(key).push(s) }
  let n = 0, saved = 0;
  for (const list of groups.values()) {
    if (list.length < 2) continue;
    const done = new Set();
    for (let i = 0; i < list.length; i++) {
      if (done.has(i)) continue; const A = list[i]; const da = full(A.data); if (!da) continue;
      for (let j = i + 1; j < list.length; j++) {
        if (done.has(j)) continue; const B = list[j]; if (!same(da, full(B.data))) continue;
        done.add(j);
        for (const t of bySrc.get(B)) { t.source = A; t.needsUpdate = true; n++ }
        const im = B.data; saved += (im.naturalWidth || im.width) * (im.naturalHeight || im.height) * 4 * 1.33;
      }
    }
  }
  return { n, savedMB: +(saved / 1048576).toFixed(1) };
}
