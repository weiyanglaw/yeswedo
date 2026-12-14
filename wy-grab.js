// 12-10 室內拖曳（100 分手感）：手指按住地板拖，那一點一直黏在手指下（1:1）；
// 放開有慣性滑行再柔和停；拖到房間邊緣有橡皮筋阻力，放開彈回；兩指時交給縮放。
// 只算位置，不建立任何貼圖或幾何，不增加記憶體。
export function grabPan(T, canvas) {
  const ray = new T.Raycaster(), plane = new T.Plane(new T.Vector3(0, 1, 0), 0), ndc = new T.Vector2();
  const hitA = new T.Vector3(), hitB = new T.Vector3(), CV = new T.Vector3();
  /* 14:1x 一線（陳老闆 13:51 B 方案）：手指移動超過 12px（＝點地走路、點物件的判斷門檻，index.html tapStart 同值）才算拖曳；沒超過就是點，鏡頭完全不動 */
  const ARM = 12;
  const S = { ptr: new Map(), id: -1, last: null, raw: new T.Vector3(), shown: new T.Vector3(), v: new T.Vector3(), smp: [], ok: 0, cx: null, grabbing: 0, used: 0 };
  const C = 1.2; // 橡皮筋最多拉出約 1.2 公尺
  /* 事件發生時間（與 performance.now() 同一基準）；瀏覽器給的值不合理（0、舊式毫秒時間）就退回處理當下的時間 */
  const evT = e => { const n = performance.now(), t = e && e.timeStamp; return t > 0 && t <= n + 50 && n - t < 2000 ? t : n };
  const rub = (v, lo, hi) => v < lo ? lo - C * (1 - 1 / ((lo - v) / C * .55 + 1)) : v > hi ? hi + C * (1 - 1 / ((v - hi) / C * .55 + 1)) : v;
  const hit = (e, out) => {
    const X = S.cx; if (!X) return null; const r = canvas.getBoundingClientRect();
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    X.cam.updateMatrixWorld(); ray.setFromCamera(ndc, X.cam); plane.constant = -X.ctl.target.y;
    return ray.ray.intersectPlane(plane, out);
  };
  const apply = () => { // 把 raw（含越界）換成實際顯示位置，搬鏡頭
    const X = S.cx, B = X.b; let tx = B ? rub(S.raw.x, B.x[0], B.x[1]) : S.raw.x, tz = B ? rub(S.raw.z, B.z[0], B.z[1]) : S.raw.z;
    /* 14:1x 一線：X.clamp(v)＝室內固定鏡頭的硬邊界（背景 0% 的焦點範圍，沿邊滑動）。拖到邊緣當場停住：越界量不累積（反向一拖立刻動）、該方向慣性歸零 */
    if (X.clamp) { let q = null; try { q = X.clamp(CV.set(tx, X.ctl.target.y, tz)) } catch (e) { q = null } if (q) { if (Math.abs(q.x - tx) > 1e-4) S.v.x = 0; if (Math.abs(q.z - tz) > 1e-4) S.v.z = 0; tx = q.x; tz = q.z; S.raw.x = tx; S.raw.z = tz } }
    const dx = tx - X.ctl.target.x, dz = tz - X.ctl.target.z;
    if (dx || dz) { X.ctl.target.x += dx; X.ctl.target.z += dz; X.cam.position.x += dx; X.cam.position.z += dz }
    S.shown.copy(X.ctl.target);
  };
  const down = e => {
    if (!S.cx || !S.cx.on()) return; if (e.isPrimary && S.ptr.size) { S.ptr.clear(); S.grabbing = 0 }   /* 12-11 三線：新手勢第一根手指時清掉殘留（放開被別的程式吃掉的手指），否則之後單指都被當兩指、不能拖、沒有慣性 */ S.ptr.set(e.pointerId, 1);
    if (S.ptr.size === 1) { S.id = e.pointerId; S.v.set(0, 0, 0); S.smp.length = 0; S.grabbing = 1; S.arm = 0; S.sx = e.clientX; S.sy = e.clientY; S.last = hit(e, new T.Vector3()); S.raw.copy(S.cx.ctl.target); S.ok = 1 }
    else { S.grabbing = 0; S.v.set(0, 0, 0); S.last = null }   // 兩指：交給縮放
  };
  const move = e => {
    if (!S.grabbing || e.pointerId !== S.id || S.ptr.size !== 1 || !S.cx || !S.cx.on()) return;
    if (!S.arm) { if (Math.hypot(e.clientX - S.sx, e.clientY - S.sy) <= ARM) return; S.arm = 1 }   /* 過門檻：從按下那一點起算（1:1 跟手，不少算那 12px） */
    const h = hit(e, hitA); if (!h) return; if (!S.last) { S.last = h.clone(); return }
    S.raw.x += S.last.x - h.x; S.raw.z += S.last.z - h.z; apply(); S.used = 1;
    const h2 = hit(e, hitB); if (h2) S.last.copy(h2);   // 鏡頭搬完後手指下的那一點
    const t = evT(e); S.smp.push([t, S.raw.x, S.raw.z, performance.now()]); while (S.smp.length > 2 && t - S.smp[0][0] > 100) S.smp.shift();
  };
  const up = e => {
    if (!S.ptr.has(e.pointerId)) return; S.ptr.delete(e.pointerId);
    if (S.ptr.size === 0) {
      /* 12-11 一線（從傢俱甩、放開沒慣性）：原本「放開距最後一次移動 <120ms」用的是程式「處理到事件」的時間（performance.now()）。
         手指剛甩進新區域那幾格（降牆、新貼圖第一次上傳）主執行緒卡住一兩格，放開事件要等那一格畫完才處理，算出來 >120ms → 速度一律 0，看起來就是放開立刻停。
         改用事件本身發生的時間（e.timeStamp：手指真的移動／放開的時刻）算速度與「放開前是否還在動」：畫面卡不卡都不影響慣性；手指停住超過 120ms 才放開照樣不滑（原本手感不變） */
      const lagEv = S.smp.length ? evT(e) - S.smp[S.smp.length - 1][0] : -1, lagNow = S.smp.length ? performance.now() - S.smp[S.smp.length - 1][3] : -1; S.v.set(0, 0, 0);
      if (S.grabbing && S.arm && S.smp.length > 1) { const a = S.smp[0], b = S.smp[S.smp.length - 1], dt = (b[0] - a[0]) / 1000; if (dt > .012 && lagEv < 120) { S.v.set((b[1] - a[1]) / dt, 0, (b[2] - a[2]) / dt); if (S.v.length() > 18) S.v.setLength(18) } }
      S.rel = { n: S.smp.length, lagEv: Math.round(lagEv), lagNow: Math.round(lagNow), v: +S.v.length().toFixed(2), type: e.type, trusted: e.isTrusted };   /* 驗證用：放開時樣本數、事件時間差、處理時間差（舊判斷）、算出的速度 */
      S.grabbing = 0; S.arm = 0; S.last = null;
    } else if (S.ptr.size === 1) { S.id = [...S.ptr.keys()][0]; S.grabbing = 1; S.arm = 1; S.last = null; S.smp.length = 0; S.raw.copy(S.cx.ctl.target) }
  };
  canvas.addEventListener('pointerdown', down, { passive: true });
  // 手指滑到按鈕、標籤上面也要繼續跟手；在畫面外放開也要收到
  window.addEventListener('pointermove', move, { passive: true });
  for (const ev of ['pointerup', 'pointercancel']) window.addEventListener(ev, up, { passive: true });
  return {
    // 每格呼叫：X = { cam, ctl, b: {x:[..],z:[..]} 或 null, on: ()=>bool }；回傳是否還在動
    tick(X, dt) {
      if (S.cx !== X) { S.cx = X; S.ok = 0 }
      const t = X.ctl.target;
      if (!S.ok || (!S.grabbing && (Math.abs(t.x - S.shown.x) > 1e-4 || Math.abs(t.z - S.shown.z) > 1e-4))) { S.raw.copy(t); S.shown.copy(t); S.ok = 1 } // 別的程式（縮放、跟人物）搬過：同步
      if (S.grabbing) return true;
      let busy = false; const B = X.b;
      if (S.v.lengthSq() > 1e-4) { S.raw.addScaledVector(S.v, dt); S.v.multiplyScalar(Math.exp(-dt / .33)); busy = true }
      else S.v.set(0, 0, 0);
      if (B) { const k = 1 - Math.exp(-dt / .12);
        for (const [a, r] of [['x', B.x], ['z', B.z]]) { const c = T.MathUtils.clamp(S.raw[a], r[0], r[1]); if (c !== S.raw[a]) { if (Math.sign(S.v[a]) === Math.sign(S.raw[a] - c)) S.v[a] = 0; S.raw[a] += (c - S.raw[a]) * k; if (Math.abs(c - S.raw[a]) < 1e-3) S.raw[a] = c; busy = true } } }
      if (busy) apply();
      return busy;
    },
    bind(X) { if (S.cx !== X) { S.cx = X; S.ok = 0 } },
    /* 12-11 一線：館重蓋時拿掉這一組事件，舊館才放得掉 */
    dispose() { canvas.removeEventListener('pointerdown', down); window.removeEventListener('pointermove', move); for (const ev of ['pointerup', 'pointercancel']) window.removeEventListener(ev, up); S.cx = null },
    stop() { S.v.set(0, 0, 0); S.grabbing = 0; S.last = null; S.ok = 0 },
    get grabbing() { return !!S.grabbing },
    get dragging() { return !!(S.grabbing && S.arm) },
    get rel() { return S.rel || null },
    get used() { return S.used }, clearUsed() { S.used = 0 },
  };
}
/* 12-11 三線（陳老闆同意，參考動森、原神）：兩指縮放放開後的慣性——照上面拖曳慣性的寫法：
   兩指按著時每格記鏡頭距離（取對數，近遠手感一致），最後 0.1 秒算縮放速度；放開那一刻還在動（120 毫秒內）才滑，
   速度有上限、0.28 秒柔和停（與拖曳 0.33 秒同一風格，縮放稍短，只「再滑一點」）。只算數字，不建立任何東西，不增加記憶體 */
export function pinchFling(canvas) {
  const S = { ids: new Set(), smp: [], v: 0 };
  const dn = e => { if (e.pointerType === 'mouse') return; if (e.isPrimary && S.ids.size) S.ids.clear();   /* 新手勢第一根手指：清掉被別的程式吃掉放開的殘留 */ S.ids.add(e.pointerId); if (S.ids.size >= 2) { S.v = 0; S.smp.length = 0 } };
  const up = e => {
    if (!S.ids.delete(e.pointerId)) return;
    if (S.ids.size === 1 && S.smp.length > 1) { const a = S.smp[0], b = S.smp[S.smp.length - 1], dt = (b[0] - a[0]) / 1000; if (dt > .012 && performance.now() - b[0] < 120) { S.v = (b[1] - a[1]) / dt; if (Math.abs(S.v) > 2) S.v = Math.sign(S.v) * 2; if (Math.abs(S.v) < .08) S.v = 0 } }
    if (S.ids.size < 2) S.smp.length = 0;
  };
  canvas.addEventListener('pointerdown', dn, { passive: true });
  for (const ev of ['pointerup', 'pointercancel']) window.addEventListener(ev, up, { passive: true });
  return {
    get pinching() { return S.ids.size >= 2 },
    /* 每格呼叫：兩指按著時記下目前鏡頭距離 */
    sample(d) { if (S.ids.size < 2 || !(d > 0)) return; const t = performance.now(); S.smp.push([t, Math.log(d)]); while (S.smp.length > 2 && t - S.smp[0][0] > 100) S.smp.shift() },
    /* 每格呼叫：回傳這一格距離要乘的倍數（沒有慣性時是 1） */
    step(dt) { if (S.ids.size >= 2 || !S.v) return 1; const f = Math.exp(S.v * dt); S.v *= Math.exp(-dt / .28); if (Math.abs(S.v) < .02) S.v = 0; return f },
    stop() { S.v = 0 },
    get moving() { return !!S.v },
    dispose() { canvas.removeEventListener('pointerdown', dn); for (const ev of ['pointerup', 'pointercancel']) window.removeEventListener(ev, up) },
  };
}
