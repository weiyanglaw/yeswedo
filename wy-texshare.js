// v545 陳老闆 12-05：同一張圖存了好幾份 → 改成共用一份（逐點比對完全一樣才共用，外觀完全不變）
// 只處理畫布或圖片做的圖；影片、算出來的圖不動
const C = document.createElement('canvas'); C.width = C.height = 24;
const X = C.getContext('2d', { willReadFrequently: true });
const small = im => { try { X.clearRect(0, 0, 24, 24); X.drawImage(im, 0, 0, 24, 24); const d = X.getImageData(0, 0, 24, 24).data; let h = 2166136261; for (let i = 0; i < d.length; i++) { h ^= d[i]; h = Math.imul(h, 16777619) >>> 0 } return h } catch (e) { return null } };
/* m2 12-10 省記憶體：逐點比對改成「一次比一小段（每段 ≤64KB）」，用兩張共用的小畫布；原本每比一次就開一張整張大小的畫布＋整張像素陣列（開機時約 50MB 暫時垃圾，要等很久才回收）。比的是同樣的像素（1:1 原位複製、不縮放），結果完全一樣 */
const SA = document.createElement('canvas'), SB = document.createElement('canvas');
const same = (A, B) => { try { const w = A.naturalWidth || A.width, h = A.naturalHeight || A.height; if (w !== (B.naturalWidth || B.width) || h !== (B.naturalHeight || B.height)) return false; const rows = Math.max(1, Math.min(h, Math.floor(16384 / w))); if (SA.width !== w) SA.width = w; if (SA.height !== rows) SA.height = rows; if (SB.width !== w) SB.width = w; if (SB.height !== rows) SB.height = rows; const ga = SA.getContext('2d', { willReadFrequently: true }), gb = SB.getContext('2d', { willReadFrequently: true }); let ok = true; for (let y = 0; y < h && ok; y += rows) { const sh = Math.min(rows, h - y); ga.clearRect(0, 0, w, rows); gb.clearRect(0, 0, w, rows); ga.drawImage(A, 0, y, w, sh, 0, 0, w, sh); gb.drawImage(B, 0, y, w, sh, 0, 0, w, sh); const a = ga.getImageData(0, 0, w, sh).data, b = gb.getImageData(0, 0, w, sh).data; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) { ok = false; break } } SA.width = SA.height = SB.width = SB.height = 1; return ok } catch (e) { SA.width = SA.height = SB.width = SB.height = 1; return false } };
const BLANK = (() => { let h = 2166136261; for (let i = 0; i < 24 * 24 * 4; i++) h = Math.imul(h, 16777619) >>> 0; return h })();
const usable = (t) => t && t.isTexture && !t.isVideoTexture && !t.isRenderTargetTexture && !t.isDataTexture && !t.isCompressedTexture && !t.isCubeTexture && t.source && t.source.data;
export function shareTextures(T, roots) {
  const bySrc = new Map();   // source → [textures]
  for (const r of roots) { if (!r) continue; r.traverse(o => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; for (const m of ms) for (const k in m) { const t = m[k]; if (!usable(t)) continue; const im = t.source.data; const ok = (typeof HTMLCanvasElement !== 'undefined' && im instanceof HTMLCanvasElement) || (typeof HTMLImageElement !== 'undefined' && im instanceof HTMLImageElement && im.complete && im.naturalWidth) || (typeof ImageBitmap !== 'undefined' && im instanceof ImageBitmap); if (!ok) continue; if (!bySrc.has(t.source)) bySrc.set(t.source, new Set()); bySrc.get(t.source).add(t) } }) }
  const groups = new Map();  // 大小＋縮圖指紋 → [source]
  for (const s of bySrc.keys()) { const im = s.data; const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height; if (w * h < 64 * 64) continue; const f = small(im); if (f == null || f === BLANK) continue; /* 12-12 cam6：還沒畫好的空白畫布（wy-labels 互動標示是非同步畫字）不共用，否則同館標示全部併成同一張、全顯示第一張的字（訴訟館七個標示都變「趣味接待櫃檯」） */ const key = w + 'x' + h + ':' + f; if (!groups.has(key)) groups.set(key, []); groups.get(key).push(s) }
  let n = 0, saved = 0;
  for (const list of groups.values()) {
    if (list.length < 2) continue;
    const done = new Set();
    for (let i = 0; i < list.length; i++) {
      if (done.has(i)) continue; const A = list[i];
      for (let j = i + 1; j < list.length; j++) {
        if (done.has(j)) continue; const B = list[j]; if (!same(A.data, B.data)) continue;
        done.add(j);
        for (const t of bySrc.get(B)) { t.source = A; t.needsUpdate = true; n++ }
        const im = B.data; saved += (im.naturalWidth || im.width) * (im.naturalHeight || im.height) * 4 * 1.33;
      }
    }
  }
  return { n, savedMB: +(saved / 1048576).toFixed(1) };
}
