// v563 手機省顯示卡記憶體：手機、平板上，島上靜態的圖在送進顯示卡、放掉草稿之後，
// 換成事先做好的壓縮版（UASTC，畫面看起來一樣），顯示卡只佔原本約 1/4。
// 電腦一律用原圖，不換。壓縮版在背景下載、背景解壓，不佔畫面那條線，不會卡。
/* 12-08 09:58 同一瞬間比對：家庭島的亮度差是光線隨時間變化，跟壓縮版無關 → 手機啟用（只換不透明、寬高 4 的倍數、設定一致的圖） */
const PHONE = /[?&]ktx=1/.test(location.search) || (() => { try { return navigator.maxTouchPoints > 1 && matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) <= 1024 } catch (e) { return false } })();
export function setupKtx(THREE, renderer, getScenes) {
  const T3SD = m => { const f = THREE.Material.prototype.__wySDSync; if (f) f(m) };   /* 12-10 A：換圖後，材質的「補 sRGB 轉換」開關跟著換 */
  window.__wyPhone = PHONE;
  let DEAD = 0; try { DEAD = localStorage.getItem('wyNoKtx2') === '1' } catch (e) { }
  if (!PHONE || DEAD || /[?&]noktx=1/.test(location.search) || /[?&]wyibake=1/.test(location.search)) { window.__wyKtx = null; return null }
  /* 12-15 20:5x 試玩回報（iPhone 13 Pro Max＋Chrome：城堡 1 樓牆面全黑、Logo 不見；加 ?noktx=1 就正常）：
     換成壓縮版之前，先在背景用一塊 8×8 的小畫布把「原圖」和「壓縮版」各畫一次比亮度；壓縮版畫出來明顯比原圖暗（不到一半亮度，深色圖也算）就不換、保留原圖。
     同一支手機壞 2 次以上，記下來，之後這支手機一律不換壓縮版（最壞只是用原圖，不會黑）。畫得正確的手機照舊換，畫面與記憶體不變。 */
  let RT = null, QS = null, QC = null, QM = null, BAD = 0; const PX = new Uint8Array(8 * 8 * 4);
  const lum = tex => { if (!RT) { RT = new THREE.WebGLRenderTarget(8, 8); QS = new THREE.Scene(); QC = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); QM = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ toneMapped: false })); QM.frustumCulled = false; QS.add(QM) }
    QM.material.map = tex; QM.material.needsUpdate = true; const prev = renderer.getRenderTarget(); renderer.setRenderTarget(RT); renderer.clear(); renderer.render(QS, QC); renderer.readRenderTargetPixels(RT, 0, 0, 8, 8, PX); renderer.setRenderTarget(prev); QM.material.map = null;
    let s = 0; for (let i = 0; i < PX.length; i += 4) s += PX[i] + PX[i + 1] + PX[i + 2]; return s / (PX.length / 4) / 3 };
  const looksOk = (ct, t) => { try { const a = lum(t), b = (/[?&]ktxbad=1/.test(location.search) || window.__wyKtxBadTest) ? 0 : lum(ct); window.__wyKtxChk = (window.__wyKtxChk || 0) + 1; return !(a > 3 && b < a * .5) } catch (e) { return true } };

  let loader = null, ready = null;
  /* v600 一線（記憶體 2）：背景解壓只用 1 個 worker（原本最多 4 個）；全部解完、閒置 10 秒就把 worker 關掉，下次要解時自動重開（解壓檔、程式不重新下載）。只在背景做，畫面、等待時間不變 */
  let busyN = 0, idleT = 0;
  const idle = () => { clearTimeout(idleT); idleT = 0; if (busyN > 0 || !loader) return; idleT = setTimeout(() => { idleT = 0; if (busyN > 0 || !loader) return; try { loader.workerPool.dispose(); window.__wyKtxIdle = (window.__wyKtxIdle || 0) + 1 } catch (e) { } }, 10000) };
  const init = () => ready || (ready = import('three/addons/loaders/KTX2Loader.js').then(m => {
    loader = new m.KTX2Loader();
    loader.setTranscoderPath('./');   /* 12-17：解壓程式改放自己網站 */
    loader.setWorkerLimit(1);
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
      busyN++; clearTimeout(idleT); idleT = 0; let fin = 0; const done = () => { if (fin) return; fin = 1; busyN--; idle() };
      /* v600：L.load 若同步丟錯（例如 worker 建不起來），也要 done()，否則 busyN 一直 >0，worker 永遠不關 */
      try { L.load(url, ct => {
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
          ct.userData.__wyKtx = 1; ct.userData.__mf = 1; if (t.userData.wySlimSRGB) ct.userData.wySlimSRGB = 1; /* 12-12 名牌記號跟著壓縮版走（太陽提示、名牌大小都看 wyLabel） */ for (const k of ['wyLabel', 'wyText', 'aspect']) if (t.userData[k] !== undefined) ct.userData[k] = t.userData[k];   /* 12-10 A：省一半存法的圖要在畫面效果程式補 sRGB 轉換，換成壓縮版後照樣要補 */
          /* 12-25 陳老闆（英文版走路每 0.3～0.5 秒頓一次）：每張都檢查要讀回顯示晶片，手機每次停 0.2～0.6 秒；英文版要換的圖很多（約 250 張）。
             只有英文頁：前 6 張都檢查，全部正常就不再每張檢查；只要畫黑過一次，就照舊每張檢查。中文頁完全照舊。 */
          const EN = /^en/i.test(document.documentElement.lang || ''); if (EN && BAD === 0 && (window.__wyKtxChk || 0) >= 6) { } else
          if (!looksOk(ct, t)) { ct.dispose(); BAD++; window.__wyKtxBad = BAD; if (BAD >= 2) { try { localStorage.setItem('wyNoKtx2', '1') } catch (e) { } } return }   /* 12-15：壓縮版畫成黑的 → 不換，保留原圖 */
          let used = 0; const at = [];
          for (const S of getScenes()) { if (!S) continue; S.traverse(o => { const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; for (const m of ms) { if (!m) continue; for (const k of SLOTS) if (m[k] === t) { m[k] = ct; at.push([m, k]); used++; T3SD(m) } } }) }
          if (used) WATCH.push({ t, ct, at, url, v: t.version, sv: t.source && t.source.version });
          if (!used) { ct.dispose(); return }
          const im = ct.image || {}; saved += (im.width || 0) * (im.height || 0) * 3 * 1.33; n++;
          window.__wyKtx = { n, MB: +(saved / 1048576).toFixed(1) };
          t.userData.__wyKtxOld = 1; t.dispose();   // 原本那份從顯示卡放掉
        } catch (e) { } finally { done() }
      }, undefined, () => { done() }) } catch (e) { done() }
    });
  }
  /* 換成壓縮版之後，如果原本那張圖被程式改過（重畫字、換內容），立刻換回原本那張，畫面跟著程式的改動走 */
  const WATCH = []; window.__wyKtxW = WATCH;
  setInterval(() => { for (let i = WATCH.length - 1; i >= 0; i--) { const w = WATCH[i]; if (w.t.version !== w.v || (w.t.source && w.t.source.version !== w.sv)) { for (const [m, k] of w.at) if (m[k] === w.ct) { m[k] = w.t; T3SD(m) } w.ct.dispose(); WATCH.splice(i, 1); n--; } } }, 1000);
  window.__wyKtxSwap = swap;
  window.__wyKtxLooksOk = looksOk;   /* 12-15：測試用（驗證「黑的不換」） */
  return { swap };
}
