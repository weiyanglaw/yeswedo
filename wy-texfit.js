// v508 圖片瘦身：圖片比手機畫面上可能顯示的最大尺寸還大很多時，縮小到剛好夠用（長邊上限 cap）。
// 平常看到的大多是縮小後的版本（GPU 本來就會用縮小版來畫遠處），畫面幾乎看不出差別；
// 招牌這類「之後還會重畫文字」的圖，重畫時會自動再縮一次，不會壞掉。
/* 12-10 A 陳老闆「畫質不變」：省一半存法（RGB565）在顯示晶片裡沒有 sRGB 自動轉換，原本的 sRGB 圖會變亮。
   做法：這些圖記號 userData.wySlimSRGB；畫面效果程式取樣後，依材質上的開關補做跟 three 一模一樣的 sRGB→線性轉換（three 影片貼圖用的同一條公式），顏色回到原圖，省下的記憶體不變。
   開關是材質自己的參數（不是另一份畫面效果程式）：所有材質共用同一份程式，不會多編譯、不會進館時多停一下。
   要在第一次準備畫面效果程式之前裝上（index.html 建好 renderer 就呼叫）；材質複製、共用、牆面切除、彎曲效果都會沿用。 */
export function wySlimDecode(T) {
  const P = T.Material.prototype; if (P.__wySD) return; P.__wySD = 1;
  const SC = T.ShaderChunk, DEC = c => `${c} = vec4( mix( pow( ${c}.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), ${c}.rgb * 0.0773993808, vec3( lessThanEqual( ${c}.rgb, vec3( 0.04045 ) ) ) ), ${c}.w );`;
  const a0 = 'vec4 sampledDiffuseColor = texture2D( map, vMapUv );', e0 = 'vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );';
  if (SC.map_fragment.includes(a0)) SC.map_fragment = SC.map_fragment.replace(a0, a0 + '\n\t#ifdef WY_SD\n\t\tif ( wySdM > 0.5 ) ' + DEC('sampledDiffuseColor') + '\n\t#endif');
  if (SC.emissivemap_fragment.includes(e0)) SC.emissivemap_fragment = SC.emissivemap_fragment.replace(e0, e0 + '\n\t#ifdef WY_SD\n\t\tif ( wySdE > 0.5 ) ' + DEC('emissiveColor') + '\n\t#endif');
  const fl = t => !!(t && t.isTexture && t.userData && t.userData.wySlimSRGB);
  const sync = m => { const U = m && m.__wySdU; if (!U) return; const a = fl(m.map) ? 1 : 0, b = fl(m.emissiveMap) ? 1 : 0; if (U.M.value !== a || U.E.value !== b) { U.M.value = a; U.E.value = b; m.uniformsNeedUpdate = true } };
  P.__wySDSync = sync;
  /* 12-11 B：每次畫之前同步開關（原本只在編程式時、slim 巡場景時同步；不在場景裡的材質——例如牆降著時的原材質 wyCutSrc——開關會停在舊值，牆升回時偏亮）。只比對兩個屬性，有變才標 uniformsNeedUpdate，同一格生效；不改程式、不重編 */
  const obr = P.onBeforeRender; P.onBeforeRender = function (r, s, c, g, o, gr) { if (this.__wySdU) sync(this); return obr.call(this, r, s, c, g, o, gr) };   /* v600 一線（記憶體 3）：每畫一件都會呼叫；原本 ...a 每次新開一個陣列，改成固定參數（three r164 傳 6 個），行為相同 */
  const ob = P.onBeforeCompile;
  P.onBeforeCompile = function (sh, r) {
    if (ob) ob.call(this, sh, r);
    if (!sh || !sh.uniforms || typeof sh.fragmentShader !== 'string') return;
    const f = sh.fragmentShader; if (f.indexOf('#include <map_fragment>') < 0 && f.indexOf('#include <emissivemap_fragment>') < 0) return;
    const U = this.__wySdU || (this.__wySdU = { M: { value: 0 }, E: { value: 0 } }); sync(this);
    sh.uniforms.wySdM = U.M; sh.uniforms.wySdE = U.E;
    sh.fragmentShader = '#define WY_SD\nuniform float wySdM;\nuniform float wySdE;\n' + f;
  };
}
export function setupTexFit(T, { cap = 1280, keep = null } = {}) {
  try { wySlimDecode(T) } catch (e) { console.error('slim decode', e) }
  let map = new WeakMap();      // 舊圖 → 新的小圖（12-07：舊圖沒人用了就自動放掉，不再一直抓著）
  const keys = ['map', 'emissiveMap', 'alphaMap', 'roughnessMap', 'metalnessMap', 'normalMap', 'aoMap', 'bumpMap'];
  /* 12-07 晚：重縮時沿用同一張小畫布（原本每次都新開一張，舊的變成垃圾堆著，進知識島時瞬間多出約 75MB）；畫出來一樣 */
  /* 12-11 B：原圖正被收起（memfree 1×1 空畫布 __rpE、空殼、1×1）時不重縮——從空畫布縮會得到整張空白（貼圖變黑、logo 不見）；沿用目前那份，等原圖放回、再通知更新時才重縮 */
  const parked = o => !o || !!o.__rpE || !!o.__mfStub || ((o.width || o.naturalWidth || 0) <= 1 && (o.height || o.naturalHeight || 0) <= 1);
  const shrink = (src, w, h, dst) => {
    const k = cap / Math.max(w, h), nw = Math.max(1, Math.round(w * k)), nh = Math.max(1, Math.round(h * k));
    const c = (dst && dst.tagName === 'CANVAS') ? dst : document.createElement('canvas'); if (c.width !== nw) c.width = nw; if (c.height !== nh) c.height = nh;
    const g = c.getContext('2d'); g.clearRect(0, 0, nw, nh); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, nw, nh); /* 12-11 B：畫過字／名牌的記號跟著縮圖走（不套預存圖） */ try { if (src.__wyT) c.__wyT = src.__wyT; if (src.__wyNoWyi) c.__wyNoWyi = 1; if (src.__wyTxt) c.__wyTxt = src.__wyTxt } catch (e) { } return c;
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
        Object.defineProperty(NS, 'needsUpdate', { configurable: true, set(v) { if (v === true) { try { const orig = oW.deref(); if (orig && !parked(orig)) { const ww = orig.width || orig.naturalWidth, hh = orig.height || orig.naturalHeight; this.data = shrink(orig, ww, hh, (this.data && this.data !== orig) ? this.data : null) } } catch (e) { } this.version++ } } });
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
      let NS = S; if (Math.max(w, h) > want * 1.15) { const k = want / Math.max(w, h); const mkW = new WeakRef((S.__wyOrigW && S.__wyOrigW.deref()) || src); const mk = () => { const o = mkW.deref(); if (!o || parked(o)) return null; const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); const g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(o, 0, 0, c.width, c.height); try { if (o.__wyT) c.__wyT = o.__wyT; if (o.__wyNoWyi) c.__wyNoWyi = 1; if (o.__wyTxt) c.__wyTxt = o.__wyTxt } catch (e) { } return c }; const c = mk(); if (!c) continue; NS = new T.Source(c); if (still) NS.__wyOrigImg = true; else { Object.defineProperty(NS, 'needsUpdate', { configurable: true, set(v) { if (v === true) { try { const n = mk(); if (n) this.data = n } catch (e) { } this.version++ } } }) } saved += (w * h - c.width * c.height) * 4 * 1.33 }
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
    if (typeof location !== 'undefined' && /[?&]noslim=1/.test(location.search)) return 0;   /* 12-10 測試開關：?noslim=1 不做省一半存法（對照用，預設畫面不變） */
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
        if (t.colorSpace === T.SRGBColorSpace) t.userData.wySlimSRGB = 1; t.format = T.RGBFormat; t.internalFormat = 'RGB565'; /* 12-10 B：RGB565 在顯示晶片裡本來就沒有 sRGB 自動轉換（three 只對 RGBA8 用 sRGB 格式），標成 sRGB 只會印警告、畫面一模一樣；改標成不轉換，畫面逐點相同、不再警告 */ if (t.colorSpace === T.SRGBColorSpace) t.colorSpace = T.NoColorSpace; t.needsUpdate = true; saved += w * h * 2 * 1.33;
      } }
    }) }
    /* 用到剛改存法的圖的材質：打開它的「補 sRGB 轉換」開關（不重新準備畫面效果程式） */
    const SY = T.Material.prototype.__wySDSync; if (SY) for (const root of [].concat(roots)) { if (!root) continue; root.traverse(o => { const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; for (const m of ms) SY(m); /* 12-11 B：牆降著時身上是切面複製品，原材質（升回時換回）也同步 */ const cs = o.userData && o.userData.wyCutSrc; if (cs) for (const m of [].concat(cs)) if (m && m.isMaterial) SY(m) }) }
    return saved;
  }
  /* v554：內容一模一樣的圖（逐點比對完全相同）只留一份共用；之後還會重畫的圖不動 */
  function dedupe(roots) {
    const by = new Map(); let saved = 0; const seen = new Set();
    const q = document.createElement('canvas'); q.width = q.height = 32; const g = q.getContext('2d', { willReadFrequently: true });
    for (const root of [].concat(roots)) { if (!root) continue; root.traverse(o => {
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      for (const m of ms) { if (!m) continue; for (const k of keys) { const t = m[k]; if (!t || !t.isTexture || !t.source) continue; const S = t.source; const d = S.data;
        if (!d || (d.tagName !== 'CANVAS' && d.tagName !== 'IMG') || S.version > 2 || t.isVideoTexture) continue; /* 12-11 B：名牌／互動標示（之後才非同步畫上字）、收起中的 1×1 空畫布、空殼不參與——還沒畫好的空白畫布彼此「逐點相同」，會被合併成同一份，畫好後就顯示成別張圖 */ if ((t.userData && t.userData.wyLabel) || d.__rpE || d.__mfStub || (d.tagName === 'IMG' && !d.complete)) continue;
        if (!seen.has(S)) { seen.add(S); try { g.clearRect(0, 0, 32, 32); g.drawImage(d, 0, 0, 32, 32); const px = g.getImageData(0, 0, 32, 32).data; let blank = true; for (let i = 3; i < px.length; i += 4) if (px[i] !== 0) { blank = false; break } if (blank) { S.__wyH = null; continue } /* 12-11 B：完全透明（還沒畫）的不比對 */ let h = 2166136261; for (let i = 0; i < px.length; i++) { h ^= px[i]; h = Math.imul(h, 16777619) } S.__wyH = (d.width || d.naturalWidth) + 'x' + (d.height || d.naturalHeight) + ':' + (h >>> 0) } catch (e) { S.__wyH = null } }
        if (!S.__wyH) continue; if (!by.has(S.__wyH)) by.set(S.__wyH, new Map()); const M = by.get(S.__wyH); if (!M.has(S)) M.set(S, []); M.get(S).push(t);
      } }
    }) }
    const full = d => { const c = document.createElement('canvas'); c.width = d.width || d.naturalWidth; c.height = d.height || d.naturalHeight; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(d, 0, 0); return x.getImageData(0, 0, c.width, c.height).data };
    for (const M of by.values()) { if (M.size < 2) continue; const L = [...M.keys()]; const A = L[0]; let ad = null; try { ad = full(A.data) } catch (e) { continue }
      for (let i = 1; i < L.length; i++) { const B = L[i]; let same = false; try { const bd = full(B.data); same = bd.length === ad.length && bd.every((v, j) => v === ad[j]) } catch (e) { } if (!same) continue;
        for (const t of M.get(B)) { t.dispose(); t.source = A; t.needsUpdate = true } saved += (A.data.width || 0) * (A.data.height || 0) * 4 * 1.33 } }
    return saved;
  }
  /* v600（記憶體 5）：給 index.html 的 Logo 共用快取用。
     fitDims：這張圖若交給 apply，縮完會是多大（跟 smallFor 同一套條件、同一個算法）；不配置任何東西，不用縮就回 null。
     fitSource：另外新做一份跟 apply 同設定（同一支 shrink、同一個 cap）的長邊 1280 版；是新的一份，不是 apply 做過的那份，也不改任何貼圖 */
  function fitDims(S) { try { const src = S && S.data; if (!src || src.tagName === 'VIDEO' || (src.tagName === 'IMG' && !src.complete)) return null; const w = src.width || src.naturalWidth || 0, h = src.height || src.naturalHeight || 0; if (!w || !h || Math.max(w, h) <= cap || (src.src && keep && keep.test(src.src))) return null; if (!(src.tagName === 'IMG' || src.tagName === 'CANVAS' || (typeof ImageBitmap !== 'undefined' && src instanceof ImageBitmap))) return null; const k = cap / Math.max(w, h); return [Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k))] } catch (e) { return null } }
  function fitSource(S) { try { if (!S || !S.data) return null; const r = smallFor(S); map = new WeakMap(); return r ? r.NS : null } catch (e) { return null } }
  return { apply, small, slim, dedupe, fitSource, fitDims };
}
