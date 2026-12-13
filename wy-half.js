// 12-07 陳老闆：全島圖片依「手機實際顯示大小」瘦身：長邊 512 以上的圖縮成一半（長寬各一半，記憶體剩四分之一）
// 實測（比較圖、陳老闆確認）一般距離與靠近時都看不出差別。影片、即時畫面、立體環境圖不動；之後會重畫的圖，重畫時自動再縮一次
export function setupHalf(T) {
  const KEYS = ['map', 'emissiveMap', 'alphaMap', 'roughnessMap', 'metalnessMap', 'normalMap', 'aoMap', 'bumpMap'];
  const halfOf = (src, w, h, dst) => { const c = (dst && dst.tagName === 'CANVAS') ? dst : document.createElement('canvas'); const nw = Math.max(1, Math.round(w / 2)), nh = Math.max(1, Math.round(h / 2)); if (c.width !== nw) c.width = nw; if (c.height !== nh) c.height = nh; const g = c.getContext('2d'); g.clearRect(0, 0, nw, nh); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, c.width, c.height); /* 12-11 B：畫過字／名牌的記號跟著縮圖走（不套預存圖） */ try { if (src.__wyT) c.__wyT = src.__wyT; if (src.__wyNoWyi) c.__wyNoWyi = 1; if (src.__wyTxt) c.__wyTxt = src.__wyTxt } catch (e) { } return c };
  /* 12-07 晚：縮一半的小圖交給畫面後，程式這邊不再留一份（原本 280 張、約 50MB 一直留著）。
     只換成記得尺寸的空殼，不另存備份圖、不重畫，所以不會卡；畫面那一份不動，外觀不變 */
  function mkStub(NS, w, h, blob) { return { width: w, height: h, naturalWidth: w, naturalHeight: h, src: NS.__wyUrl || '', blob: blob || null, __mfStub: true, __src: NS, getContext(...a) { const c = document.createElement('canvas'); c.width = w; c.height = h; NS.data = c; return c.getContext(...a) } } }
  function dropAfterUpload(t) {
    const NS = t.source; if (!NS || !NS.__wyHalf) return;
    /* v563 只在「主畫面」真的送進顯示卡之後才放草稿（原本在別的小畫面送進去就放，主畫面第一次用到時補不回來） */
    setTimeout(() => {
      const R = window.__wyMain && window.__wyMain.renderer;
      if (R) { const pr = R.properties.get(t); if (!pr || pr.__version !== t.version) return }
      if (NS.__wyDone && NS.__wyDone.has(t)) return; (NS.__wyDone = NS.__wyDone || new WeakSet()).add(t);
      if (--NS.__wyPend > 0) return;   /* 共用同一張圖的全部交給畫面後才放 */
      fin(t, NS, 0);
    }, 0);
  }
  /* v593：memfree 編號改在閒置時分批重編，剛出現的圖可能還沒編號：等它（每秒再試，最多 30 次），免得少了 wyi 圖檔／手機壓縮版 */
  function fin(t, NS, n) {
      const d = NS.data; if (!d || d.__mfStub || d.tagName !== 'CANVAS') return;
      if (!NS.__wyUrl && window.__wyiUrl && window.__wyiKeyOf && !window.__wyiKeyOf(t) && window.__wyiKeyWait && window.__wyiKeyWait(t) && n < 30) { setTimeout(() => fin(t, NS, n + 1), 1000); return }
      /* 有原網址或 wyi/ 圖檔：只記位置，不留備份；都沒有才存一份無損小備份 */
      if (!NS.__wyUrl && window.__wyiUrl && window.__wyiKeyOf) { const u = window.__wyiUrl(d, window.__wyiKeyOf(t)); if (u) NS.__wyUrl = u }
      if (NS.__wyUrl) { const kt = window.__wyiKtxOf && window.__wyiKeyOf ? window.__wyiKtxOf(d, window.__wyiKeyOf(t)) : ''; NS.data = mkStub(NS, d.width, d.height); if (kt) window.__wyKtxSwap(t, kt, d.width, d.height); return }   /* 手機：換壓縮版 */
      try { d.toBlob(b => { if (!b || NS.data !== d) return; NS.__mfBlob = b; NS.data = mkStub(NS, d.width, d.height, b) }, 'image/png') } catch (e) { }
  }
  function mkSource(S, src, w, h) {
    const NS = new T.Source(halfOf(src, w, h)); NS.__wyHalf = 1; NS.__wyOpq = S.__wyOpq;
    if (S.__wyOrigImg || src.tagName === 'IMG') { NS.__wyOrigImg = true; return NS }
    const oW = new WeakRef(S.__wyOrigW ? (S.__wyOrigW.deref() || src) : src); NS.__wyOrigW = oW;
    Object.defineProperty(NS, 'needsUpdate', { configurable: true, set(v) { if (v === true) { try { const o = oW.deref(); /* 12-11 B：原圖正被收起（memfree 1×1 空畫布 __rpE、空殼、1×1）時不重縮，沿用目前那份，免得縮出整張空白 */ if (o && o.width && !o.__rpE && !o.__mfStub && !(o.width <= 1 && o.height <= 1)) { /* v565 原圖接回來時（重新上傳），不可拿原圖本身當畫布縮（會把原圖清空變黑），另開一張 */ this.data = halfOf(o, o.width, o.height, (this.data && this.data !== o) ? this.data : null); this.__wyPend = 1; this.__wyDone = null } } catch (e) { } this.version++ } } });
    return NS;
  }
  function apply(roots) {
    const bySrc = new Map(); let saved = 0;
    for (const root of [].concat(roots)) { if (!root) continue; root.traverse(o => { const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; for (const m of ms) { if (!m) continue; for (const k of KEYS) { const t = m[k]; if (!t || !t.isTexture || !t.source) continue; if (t.isVideoTexture || t.isRenderTargetTexture || t.isDataTexture || t.isCompressedTexture || t.isCubeTexture || t.userData.wyLive) continue; const S = t.source; if (S.__wyHalf) continue; if (!bySrc.has(S)) bySrc.set(S, new Set()); bySrc.get(S).add(t) } } }) }
    for (const [S, set] of bySrc) {
      const src = S.data; if (!src || src.__mfStub || src.tagName === 'VIDEO' || (src.tagName === 'IMG' && !src.complete)) continue;
      if (!(src.tagName === 'CANVAS' || src.tagName === 'IMG' || (typeof ImageBitmap !== 'undefined' && src instanceof ImageBitmap))) continue;
      const w = src.width || src.naturalWidth || 0, h = src.height || src.naturalHeight || 0; if (Math.max(w, h) < 512) continue;
      let NS; try { NS = mkSource(S, src, w, h) } catch (e) { continue }
      NS.__wyPend = set.size; NS.__wyUrl = (src.tagName === 'IMG' && src.src && !/^blob:/.test(src.src)) ? src.src : '';
      if (!NS.__wyOrigImg) NS.__mfRef = NS.__wyOrigW;   /* 萬一要重新上傳：接回原圖，再自動縮一半 */
      for (const t of set) { t.dispose(); t.source = NS; t.onUpdate = dropAfterUpload; t.needsUpdate = true }
      saved += (w * h - NS.data.width * NS.data.height) * 4 * 1.33;
    }
    return saved;
  }
  return { apply };
}
