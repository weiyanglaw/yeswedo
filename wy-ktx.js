// v563 手機省顯示卡記憶體：手機、平板上，島上靜態的圖在送進顯示卡、放掉草稿之後，
// 換成事先做好的壓縮版（UASTC，畫面看起來一樣），顯示卡只佔原本約 1/4。
// 電腦一律用原圖，不換。壓縮版在背景下載、背景解壓，不佔畫面那條線，不會卡。
/* 12-08 09:58 同一瞬間比對：家庭島的亮度差是光線隨時間變化，跟壓縮版無關 → 手機啟用（只換不透明、寬高 4 的倍數、設定一致的圖） */
const PHONE = /[?&]ktx=1/.test(location.search) || (() => { try { return navigator.maxTouchPoints > 1 && matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) <= 1024 } catch (e) { return false } })();
export function setupKtx(THREE, renderer, getScenes) {
  window.__wyPhone = PHONE;
  if (!PHONE || /[?&]noktx=1/.test(location.search) || /[?&]wyibake=1/.test(location.search)) { window.__wyKtx = null; return null }
  let loader = null, ready = null;
  const init = () => ready || (ready = import('three/addons/loaders/KTX2Loader.js').then(m => {
    loader = new m.KTX2Loader();
    loader.setTranscoderPath('https://cdn.jsdelivr.net/npm/three@0.164.1/examples/jsm/libs/basis/');
    loader.detectSupport(renderer);
    const c = renderer.capabilities || {}; const ext = renderer.extensions;
    const ok = ext && (ext.has('WEBGL_compressed_texture_astc') || ext.has('WEBGL_compressed_texture_etc') || ext.has('WEBGL_compressed_texture_s3tc') || ext.has('EXT_texture_compression_bptc'));
    if (!ok) { loader = null }
    return loader;
  }).catch(() => { loader = null; return null }));
  const SLOTS = ['map', 'emissiveMap', 'alphaMap', 'bumpMap', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap'];
  const busy = new WeakSet(); let n = 0, saved = 0;
  function swap(t, url, w0, h0) {
    if (!t || busy.has(t) || t.userData.__wyKtx) return;
    /* 壓縮檔是照「上下翻轉、不預乘透明度」做的：只換同樣設定的圖，其他維持原圖 */
    if (t.flipY !== true || t.premultiplyAlpha || t.isCompressedTexture || t.isDataTexture) return;
    /* 重複鋪貼的圖（地板、牆面花紋）斜看時用縮小版，壓縮檔的縮小版顏色會跟原本不同 → 維持原圖 */
    if (t.wrapS !== THREE.ClampToEdgeWrapping || t.wrapT !== THREE.ClampToEdgeWrapping || t.repeat.x !== 1 || t.repeat.y !== 1) return;
    busy.add(t);
    init().then(L => {
      if (!L) return;
      L.load(url, ct => {
        try {
          // 跟原本那張圖一樣的貼法、顏色、濾鏡
          /* 寬高補到 4 的倍數的圖：只取原本那一塊（補的邊是複製最外一排，取樣不會混色）。只有不重複貼、沒有位移的圖才這樣換 */
          const W = ct.image && ct.image.width, H = ct.image && ct.image.height;
          const padded = w0 && h0 && (W !== w0 || H !== h0);
          if (padded && (t.wrapS !== THREE.ClampToEdgeWrapping || t.wrapT !== THREE.ClampToEdgeWrapping || t.repeat.x !== 1 || t.repeat.y !== 1 || t.offset.x !== 0 || t.offset.y !== 0 || t.rotation !== 0 || !t.matrixAutoUpdate)) { ct.dispose(); return }
          ct.colorSpace = t.colorSpace; ct.wrapS = t.wrapS; ct.wrapT = t.wrapT;
          ct.repeat.copy(t.repeat); ct.offset.copy(t.offset); if (padded) ct.repeat.set(w0 / W, h0 / H); ct.center.copy(t.center); ct.rotation = t.rotation;
          ct.matrixAutoUpdate = t.matrixAutoUpdate; if (!t.matrixAutoUpdate) ct.matrix.copy(t.matrix);
          ct.anisotropy = t.anisotropy; ct.magFilter = t.magFilter; ct.channel = t.channel; ct.name = t.name;
          ct.userData.__wyKtx = 1; ct.userData.__mf = 1;
          let used = 0; const at = [];
          for (const S of getScenes()) { if (!S) continue; S.traverse(o => { const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; for (const m of ms) { if (!m) continue; for (const k of SLOTS) if (m[k] === t) { m[k] = ct; at.push([m, k]); used++ } } }) }
          if (used) WATCH.push({ t, ct, at, url, v: t.version, sv: t.source && t.source.version });
          if (!used) { ct.dispose(); return }
          const im = ct.image || {}; saved += (im.width || 0) * (im.height || 0) * 3 * 1.33; n++;
          window.__wyKtx = { n, MB: +(saved / 1048576).toFixed(1) };
          t.userData.__wyKtxOld = 1; t.dispose();   // 原本那份從顯示卡放掉
        } catch (e) { }
      }, undefined, () => { });
    });
  }
  /* 換成壓縮版之後，如果原本那張圖被程式改過（重畫字、換內容），立刻換回原本那張，畫面跟著程式的改動走 */
  const WATCH = []; window.__wyKtxW = WATCH;
  setInterval(() => { for (let i = WATCH.length - 1; i >= 0; i--) { const w = WATCH[i]; if (w.t.version !== w.v || (w.t.source && w.t.source.version !== w.sv)) { for (const [m, k] of w.at) if (m[k] === w.ct) m[k] = w.t; w.ct.dispose(); WATCH.splice(i, 1); n--; } } }, 1000);
  window.__wyKtxSwap = swap;
  return { swap };
}
