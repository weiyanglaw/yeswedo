// v510 省記憶體（畫面完全不變）：東西交給手機顯示晶片之後，程式這邊留著的備份丟掉
// 1. 文字看板的畫布、圖片：顯示晶片已經有一份，程式這邊的原稿放掉（用 WeakRef 記著：
//    如果別的程式還拿著原稿、之後又改字，就自動接回原稿，那塊看板以後不再處理）
// 2. 形狀的方向、貼圖座標、顏色資料：顯示晶片已經有一份就放掉；位置資料保留（點擊、走路判斷要用）
// 3. 只處理 20 秒內完全沒變過的東西；會動、會改字的一律不碰
// 4. 萬一手機把顯示晶片清掉（極少見），整頁重新整理，不會出現空白看板
export function setupMemFree(THREE, renderer, getScenes) {
  const EMPTY = new Float32Array(0);
  const seenTex = new Map(), seenAttr = new Map();
  let freedTex = 0, freedAttr = 0, freedBytes = 0, applied = false;
  const isStaticImg = im => im && (im.tagName === 'CANVAS' || im.tagName === 'IMG' || false);
  const walk = fn => { for (const sc of getScenes()) { if (sc) sc.traverse(fn) } };
  function scan(now) {
    const liveT = new Set(), liveA = new Set();   /* v554：只記得畫面上還在用的東西；已經不在畫面上的（被換掉的舊形狀、舊貼圖）不再抓著，手機才能回收 */
    walk(o => {
      if (o.isMesh || o.isSprite) {
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of ms) {
          if (!m) continue;
          for (const k of ['map', 'emissiveMap', 'alphaMap', 'bumpMap', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap']) { /* 12-07：凹凸、粗糙度等圖也一樣，交給顯示晶片後放掉草稿 */
            const t = m[k];
            if (!t || t.isVideoTexture || t.isRenderTargetTexture || t.userData.__mf) continue;
            const im = t.image;
            if (!isStaticImg(im)) continue;
            liveT.add(t);
            const s = seenTex.get(t);
            if (!s) seenTex.set(t, { v: t.version, at: now });
            else if (s.v !== t.version) { s.v = t.version; s.at = now }
          }
        }
      }
      if (o.isMesh && o.geometry && !o.isSkinnedMesh && !o.morphTargetInfluences) {
        const g = o.geometry;
        if (g.userData.__mfSkip) return;
        for (const n in g.attributes) {
          if (n === 'position') continue;
          const a = g.attributes[n];
          if (!a || a.isInterleavedBufferAttribute || a.isInstancedBufferAttribute || !a.array || a.array === EMPTY) continue;
          liveA.add(a);
          const s = seenAttr.get(a);
          if (!s) seenAttr.set(a, { v: a.version, at: now });
          else if (s.v !== a.version) { s.v = a.version; s.at = now }
        }
      }
    });
    for (const t of seenTex.keys()) if (!liveT.has(t)) seenTex.delete(t);
    for (const a of seenAttr.keys()) if (!liveA.has(a) || a.array === EMPTY) seenAttr.delete(a);
  }
  // 全站統一：任何貼圖要重新上傳時，如果原稿已放掉，先接回原稿（還在記憶體）或從原網址重新載入圖片
  const P = THREE.Texture.prototype, D = Object.getOwnPropertyDescriptor(P, 'needsUpdate');
  if (D && D.set && !P.__mfPatched) {
    P.__mfPatched = true;
    Object.defineProperty(P, 'needsUpdate', {
      configurable: true, get: D.get,
      set(v) {
        const src = this.source, d = src && src.data;
        if (v && d && d.__mfStub) {
          const back = src.__mfRef && src.__mfRef.deref();
          if (back) src.data = back;
          else if (d.src) { const im = new Image(); im.crossOrigin = 'anonymous'; const self = this; im.onload = () => { src.data = im; D.set.call(self, true) }; im.src = d.src; return }
          else return;
        }
        D.set.call(this, v);
      }
    });
  }
  const hook = t => { t.userData.__mf = 1 };
  /* 12-07 全站草稿真正放掉：空殼放在另一個函式裡做，空殼身上不再連著原稿（原本連著，原稿一直放不掉，約 140MB） */
  function mkStub(src, w, h, url, blob) {
    return { width: w, height: h, naturalWidth: w, naturalHeight: h, src: url, blob, __mfStub: true, __src: src,
      getContext(...a) { let c = src.__mfRef && src.__mfRef.deref(); if (!c || !c.getContext) { c = document.createElement('canvas'); c.width = w; c.height = h } src.data = c; return c.getContext(...a) } };
  }
  /* v563 每張圖的固定編號：它在第幾個場景、場景裡的位置、材質的哪一格（各瀏覽器都一樣），用來找 wyi/ 圖檔
     v582（一線）：原本用「第幾個子物件」排路徑，島上子物件非同步載入、先後不同，同一張圖每次編號不同（s0.9.10.x／s0.9.8.x），預存圖命中不穩。
     改用 wyiKeyMap（本檔下方，產預存圖與平常套用都走這一支）：每層用物件本身的特徵（種類、名稱、形狀參數、材質種類、貼圖格與名牌文字）排序，
     特徵相同的兄弟再依位置、旋轉、縮放排名，與載入先後無關；場景用固定名稱（島上／大廳／辦公室／3F／館 r0~r5），不受哪幾館已建立影響 */
  /* v593（二線）：原本遇到沒編到號的圖，最快每秒整座場景重編一次（隨機畫布永遠配不到，手機持續負擔）。改為：
     1. 只在場景物件數或貼圖數真的變動（或場景裡出現還沒編號的貼圖）時才重編；先分批點數（wyiProbeGen），沒變就不重編
     2. 重編後仍配不到的圖記在 MISS，不再觸發；場景物件數／貼圖數變動時 MISS 清空重來
     3. 點數與重編都在閒置時分批做（requestIdleCallback，沒有就 setTimeout），每批不超過 4ms；一次只跑一件，兩次開始至少隔 1 秒
     編號規則仍是同一支 wyiKeyGen（wyiKeyMap 同步版也走它），產出不變 */
  let KM = null, KMo = -1, KMc = -1, MISS = new WeakSet(), WAIT = new Set(), job = 0, again = false, lastStart = -1e9, lastProbe = -1e9;
  const idle = fn => (typeof requestIdleCallback === 'function') ? requestIdleCallback(fn, { timeout: 1000 }) : setTimeout(() => fn(null), 16);
  function runIt(it, cb) {
    const step = d => {
      const end = performance.now() + ((d && !d.didTimeout) ? Math.min(4, d.timeRemaining()) : 4);
      try { do { if (it.next().done) { cb(true); return } } while (performance.now() < end) } catch (e) { cb(false); return }
      idle(step);
    };
    idle(step);
  }
  function kick() { if (job) { again = true; return } job = 1; setTimeout(startJob, Math.max(0, lastStart + 1000 - performance.now())) }
  function startJob() {
    lastStart = performance.now(); again = false; const mine = [...WAIT]; WAIT.clear(); let tries = 0;
    const finish = () => { for (const t of mine) if (!(KM && KM.has(t))) MISS.add(t); job = 0; if (again || WAIT.size) kick() };
    const build = ref => { const K2 = new WeakMap(), BC = { o: 0, c: 0 };
      runIt(wyiKeyGen(getScenes(), window.__wyRooms, K2, BC), ok => { if (!ok) return finish();
        if (!KM || BC.o !== KMo || BC.c !== KMc) MISS = new WeakSet();
        KM = K2; KMo = BC.o; KMc = BC.c; lastProbe = performance.now();
        if ((BC.o !== ref.o || BC.c !== ref.c) && ++tries < 3) return build(BC);   /* 重編途中場景有增減：再編一次 */
        finish() }) };
    const PC = { o: 0, c: 0, u: 0 };
    runIt(wyiProbeGen(getScenes(), KM, PC), ok => { lastProbe = performance.now();
      if (ok && KM && PC.o === KMo && PC.c === KMc && !PC.u) return finish();
      build(PC) });
  }
  function keyOf(t) {
    /* v564 知識島裡畫的都是知識島的圖（不在島上場景），不必重排整座島的編號（原本產生大量暫時記憶體） */
    if (window.__wyMagicOn) return (KM && KM.get(t)) || '';
    const k = KM && KM.get(t);
    if (k) { if (performance.now() - lastProbe > 4000) kick(); return k }   /* 已有編號：最多每 4 秒在閒置時點數一次，有變才重編 */
    if (!t || MISS.has(t)) return '';
    WAIT.add(t); kick(); return '';   /* 還沒編到：閒置時分批處理，呼叫端稍後再來拿 */
  }
  window.__wyiKeyOf = keyOf;
  window.__wyiKeyWait = t => !!(t && !window.__wyMagicOn && !(KM && KM.has(t)) && !MISS.has(t));   /* v593：這張圖的編號還在等閒置重編（還沒確定配不到） */
  function freeTexture(t) {
    const src = t.source, im = src.data;
    if (im && im.__mfStub) { hook(t); return }
    if (typeof WeakRef === 'undefined' || src.__mfBusy) return;
    if (im && im.tagName === 'CANVAS' && !src.__wyiSrc && window.__wyiUrl && !keyOf(t) && window.__wyiKeyWait(t)) return false;   /* v593：編號還在閒置重編，這輪先不放（下一輪 3 秒後再來），免得少了 wyi 圖檔 */
    const w = im.width || im.naturalWidth || 1, h = im.height || im.naturalHeight || 1;
    const make = blob => {
      if (src.data !== im) { src.__mfBusy = 0; return } // 這段時間被換過，不處理
      src.__mfRef = new WeakRef(im);
      // 空殼：保留尺寸、原網址或無損 PNG 備份；有程式要重新畫字時，給原稿或同尺寸新畫布
      src.data = mkStub(src, w, h, src.__wyiSrc || ((im.src && !/^blob:/.test(im.src)) ? im.src : ''), blob); src.__mfBusy = 0;
      freedBytes += w * h * 4; freedTex++;
    };
    src.__mfBusy = 1; hook(t);
    if (im.tagName === 'CANVAS' && !src.__wyiSrc && window.__wyiUrl) { const u = window.__wyiUrl(im, keyOf(t)); if (u) src.__wyiSrc = u }
    if (src.__wyiSrc) { const kt = (im.tagName === 'CANVAS' && window.__wyiKtxOf) ? window.__wyiKtxOf(im, keyOf(t)) : ''; make(null); if (kt) window.__wyKtxSwap(t, kt, im.width, im.height) }   /* 有圖檔可重讀：不留備份；手機換壓縮版 */
    else if (src.__mfBlob) make(src.__mfBlob);
    else if (im.tagName === 'CANVAS') im.toBlob(b => { if (b) make(b); else src.__mfBusy = 0 }, 'image/png');
    else if (im.src) make(null); else src.__mfBusy = 0;
  }
  // 顯示晶片要用到一張原稿已放掉的看板（例如第一次走到那一層）：原稿還在就直接用；
  // 不在就先放同尺寸空白，馬上從 PNG 備份（或原網址）還原，幾格畫面內補上，內容一模一樣
  const blank = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c };
  function rescue(tex) {
    const src = tex.source, d = src.data;
    const back = src.__mfRef && src.__mfRef.deref();
    if (back) { src.data = back; return }
    src.data = blank(d.width, d.height);
    const done = img => { src.data = img; if (d.blob) src.__mfBlob = d.blob; tex.needsUpdate = true };
    const url = d.blob ? URL.createObjectURL(d.blob) : d.src;
    if (!url) return;
    const im = new Image(); if (!d.blob) im.crossOrigin = 'anonymous';
    im.onload = () => { done(im); if (d.blob) setTimeout(() => URL.revokeObjectURL(url), 1000) }; im.src = url;
  }
  // 每一個畫面產生器（主畫面、角落小人物、預覽…）都裝上同樣的保護：共用的看板第一次被別的畫面用到時也能還原
  const guard = rr => { if (!rr || rr.__mfP) return; rr.__mfP = 1; const PR = rr.properties, pget = PR.get.bind(PR);
    PR.get = function (o) { const r = pget(o); if (o && o.isTexture && o.version > 0 && r.__version !== o.version) { const d = o.source && o.source.data; if (d && d.__mfStub) rescue(o) } return r } };
  guard(renderer);
  // 其他畫面產生器（角落小人物、選角預覽、拍照）建立時都會登記，這裡一起裝上保護
  window.__wyMFGuard = guard; (window.__wyMFReg || []).forEach(guard); window.__wyMFReg = [];
  function freeAttr(a) {
    const bytes = a.array.byteLength;
    /* v564：顯示晶片已經有最新一份就直接放掉，不必等下次畫到（原本看不到的東西一直留著，也省掉重新上傳的卡頓） */
    const A = renderer.__wyAttrs, d = A && A.get(a);
    if (d && d.version === a.version) { freedBytes += bytes; a.array = EMPTY; freedAttr++; return bytes }
    // 先確定已經交給顯示晶片：等下一次真正上傳完成才放掉
    a.onUploadCallback = function () { if (this.array !== EMPTY) { freedBytes += this.array.byteLength; this.array = EMPTY; freedAttr++ } };
    a.needsUpdate = true;
    return bytes;
  }
  function pass() {
    const now = performance.now();
    scan(now);
    let nT = 0, nA = 0;
    // 同一份原稿的所有看板，都真的已經交給顯示晶片、而且 20 秒沒變，才放掉原稿
    const bySrc = new Map();
    for (const [t, s] of seenTex) { const k = t.source; if (!bySrc.has(k)) bySrc.set(k, []); bySrc.get(k).push([t, s]) }
    const up = t => { const pr = renderer.properties.get(t); return pr && pr.__webglTexture && pr.__version === t.version };
    for (const [src, list] of bySrc) {
      if (src.data && src.data.__mfStub) { list.forEach(([t]) => hook(t)); continue }
      if (nT >= 12) break;
      if (!list.every(([t, s]) => now - s.at >= 20000 && up(t))) continue;
      try { if (freeTexture(list[0][0]) === false) continue; list.forEach(([t]) => hook(t)); nT++ } catch (e) { src.__mfBusy = 0 }
    }
    for (const [a, s] of seenAttr) {
      if (a.__mfQueued || now - s.at < 20000 || nA >= 400) continue;
      a.__mfQueued = 1; try { freeAttr(a); nA++ } catch (e) {}
    }
    if (nT || nA) applied = true;
    window.wyMemFree = { textures: freedTex, attrs: freedAttr, MB: +(freedBytes / 1048576).toFixed(1) };
  }
  // 每 3 秒處理一小批，不會一次卡住畫面
  setInterval(() => { try { if (window.wyBusy && window.wyBusy()) return; if (window.__wyMagicOn) return; /* v555：知識島裡島上不畫、也不整理，不產生垃圾 */ pass() } catch (e) {} }, 3000); /* v516：開場、剛進島、手指在操作時先不整理，進島才順 */
  const cv = renderer.domElement;
  cv.addEventListener('webglcontextrestored', () => { if (applied) location.reload() }, false);
  return { pass };
}

/* v582（一線）wyi 預存圖的穩定編號：產圖（?wyibake=1）與平常套用都由 keyOf 呼叫這一支，規則只有一份。
   編號＝w2.<場景名>.<路徑雜湊14碼>:<材質格>.<貼圖種類>，路徑雜湊由根到該物件逐層累加：上一層雜湊＋'/'＋本物件特徵＋'#'＋同特徵排名。
   本物件特徵：種類、名稱、形狀（種類、參數、頂點數、索引數）、每格材質（種類、名稱、有哪些貼圖、貼圖名稱、名牌文字 wyText）。
   不用子物件索引、不用子物件數、不用顏色／透明度／userData（這些會隨載入或互動改變）。
   同一層特徵完全相同的兄弟，依 位置x,z → y → 旋轉 → 縮放（取到 0.01）排名；全部相同才依陣列先後（此時兩者外觀相同，另有 16 點指紋把關）。
   共用同一張貼圖的多個物件，取「排序後第一個」的編號，排序與載入先後無關。 */
const WYI_KK = ['map', 'emissiveMap', 'alphaMap', 'bumpMap', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap'];
const WYI_SC = ['s0', 's1', 's2', 's3'];   /* getScenes 前四個固定：島上、大廳、辦公室（2F）、3F */
function wyiHash(str) { let h1 = 0xdeadbeef, h2 = 0x41c6ce57; for (let i = 0; i < str.length; i++) { const c = str.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677) }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return ('0000000' + (h2 >>> 0).toString(16)).slice(-8) + ('00000' + ((h1 >>> 0) & 0xffffff).toString(16)).slice(-6) }
const wyiN = v => { if (typeof v !== 'number' || !isFinite(v)) return String(v); const r = Math.round(v * 100) / 100; return String(r === 0 ? 0 : r) };
const WYI_GS = new WeakMap();
function wyiGeo(g) { if (!g) return ''; let s = WYI_GS.get(g); if (s !== undefined) return s; const P = g.parameters; let ps = '';
  if (P) ps = Object.keys(P).sort().map(k => { const v = P[k]; return k + '=' + (typeof v === 'number' ? wyiN(v) : (typeof v === 'string' || typeof v === 'boolean') ? String(v) : (v && typeof v.length === 'number') ? 'n' + v.length : typeof v) }).join(',');
  const A = g.attributes && g.attributes.position; s = (g.type || '') + '(' + ps + ')v' + (A ? A.count : '-') + 'i' + (g.index ? g.index.count : '-'); WYI_GS.set(g, s); return s }
function wyiMat(m) { if (!m) return '-'; let s = (m.type || '') + '"' + (m.name || '');
  for (const k of WYI_KK) { const x = m[k]; if (x && x.isTexture) { const u = x.userData; s += '|' + k + '"' + (x.name || '') + (u && typeof u.wyText === 'string' ? '"' + u.wyText : '') } } return s }
function wyiSig(o) { const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; return (o.type || '') + '"' + (o.name || '') + '"' + wyiGeo(o.geometry) + '"' + ms.map(wyiMat).join(';') }
function wyiTr(o) { const p = o.position, r = o.rotation, c = o.scale; return p && r && c ? [p.x, p.z, p.y, r.x, r.y, r.z, c.x, c.y, c.z].map(v => Math.round(v * 100) / 100 || 0) : [] }
/* v593：改成可分批的產生器（明確堆疊、先序走訪，與原本遞迴的順序、雜湊、先到先得完全相同）；每走一個物件讓出一次。
   C.o＝物件數、C.c＝不同貼圖數（給「有沒有變動」比對） */
export function* wyiKeyGen(scenes, rooms, KM, C) {
  const SS = scenes || [];
  for (let i = 0; i < SS.length; i++) { const S = SS[i]; if (!S) continue; let tag = i < WYI_SC.length ? WYI_SC[i] : '';
    if (i >= WYI_SC.length) { const ri = Array.isArray(rooms) ? rooms.findIndex(r => r && r.scene === S) : -1; tag = ri >= 0 ? 'r' + ri : 'x' + i }
    const st = [S, 'root'];
    while (st.length) {
      const h = st.pop(), o = st.pop(); C.o++;
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      ms.forEach((m, mi) => { if (!m) return; for (const k of WYI_KK) { const x = m[k]; if (x && x.isTexture && !KM.has(x)) { KM.set(x, 'w2.' + tag + '.' + h + ':' + mi + '.' + k); C.c++ } } });
      const ch = o.children;
      if (ch && ch.length) {
        const L = []; for (let j = 0; j < ch.length; j++) { L.push({ c: ch[j], s: wyiSig(ch[j]), i: j, p: null }); if ((j & 63) === 63) yield }   /* 子物件很多時，算特徵中途也讓出 */
        if (L.length > 1) {
          const cnt = new Map(); for (const e of L) cnt.set(e.s, (cnt.get(e.s) || 0) + 1);
          for (const e of L) if (cnt.get(e.s) > 1) e.p = wyiTr(e.c);
          L.sort((a, b) => { if (a.s !== b.s) return a.s < b.s ? -1 : 1; if (a.p && b.p) for (let j = 0; j < a.p.length; j++) if (a.p[j] !== b.p[j]) return a.p[j] - b.p[j]; return a.i - b.i });
        }
        const rk = new Map(), K = [];
        for (const e of L) { const n = rk.get(e.s) || 0; rk.set(e.s, n + 1); K.push(e.c, wyiHash(h + '/' + e.s + '#' + n)) }
        for (let j = K.length - 2; j >= 0; j -= 2) st.push(K[j], K[j + 1]);   /* 反向推入，取出時照排序先後 */
      }
      yield;
    }
  }
}
/* v593：只點數（物件數、不同貼圖數、場景裡還沒編號的貼圖數），不算特徵、不排序；每 64 個物件讓出一次 */
export function* wyiProbeGen(scenes, KM, C) {
  const seen = new Set(); let n = 0;
  for (const S of (scenes || [])) { if (!S) continue; const st = [S];
    while (st.length) { const o = st.pop(); C.o++;
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      for (const m of ms) { if (!m) continue; for (const k of WYI_KK) { const x = m[k]; if (x && x.isTexture && !seen.has(x)) { seen.add(x); C.c++; if (!KM || !KM.has(x)) C.u++ } } }
      const ch = o.children; if (ch) for (let j = 0; j < ch.length; j++) st.push(ch[j]);
      if ((++n & 63) === 0) yield;
    }
  }
}
export function wyiKeyMap(scenes, rooms) {
  const KM = new WeakMap(), it = wyiKeyGen(scenes, rooms, KM, { o: 0, c: 0 });
  while (!it.next().done);
  return KM;
}
