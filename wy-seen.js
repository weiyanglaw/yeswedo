// 12-11 二線（陳老闆核准「看完才變淡」）：互動「看完」的那一刻送出 window 事件 'wy:seen'，detail.key ＝ wy-hint 認得的「userData 鍵=值」。
// ‧index 各館／城堡各層的點擊處在「點中互動物件」時呼叫 window.wySeenArm(物件)（四館、1F、2F、茶水間、3F 共 8 處），這裡依 wy-hint keyOf 同一規則產生 key。
// ‧情境題（醫療 wyMedRecordsOpen、家事 wyFamPlayOpen、企業 wyBizPlayOpen）：選完選項、畫面出現「德威陽可以幫您」（.mr-wyh）那一刻送。
// ‧遊戲（12-11 陳老闆：玩到結果畫面才算看完，不適用滿 3 秒）：點了遊戲入口後，遊戲出現結果畫面時呼叫 window.wySeenDone(遊戲名)；
//   iframe 遊戲頁用 parent.postMessage({wySeenDone:遊戲名}) 傳回來，這裡收到後一樣送；key 用點的那個入口物件的 key。
//   遊戲入口：訴訟館 6 個（wyFilingOpen／wyFeeOpen／wyBenchOpen／wyJusticeLinkOpen／wyMediationOpen／wyJusticeOpen）、
//   2F 遊戲頁（wy2fOpen 0～2、wyPageOpen wy-2f-printer）、茶水間（wyPageOpen wy-tea-games、wy-tea-scam）、
//   3F（看 key，見 GAME_KEY）：健身房、用印節奏、拉抽屜、望遠鏡、咖啡機、疊加薪籌碼、找書、人格鑑定。
//   遊戲畫面關掉（沒玩到結果）就取消，不送。
// ‧其他（認識德威陽、影片、對話、頁面）：點下後 1.5 秒內新出現的畫面（彈窗、全螢幕頁、對話框）連續顯示滿 3 秒才送；3 秒內關掉就不送。
//   沒有任何畫面出現的（例如咖啡機、粉色沙發已拿掉的互動、開門）不送。
// ‧不算「看」的：電梯、牆面、出口門、辦公室門（elevator／wall／exit3f／officeDoor）。
// ‧同一次點擊只送一次；一次點擊可能送 1～2 個 key（訴訟館點名牌時連同那一組傢俱的鍵、企業館 VIP 兩種記號）。
// ‧統計：window.__wySeen = { armed, sent:[{key,why,ms}], cancel, games:[{game,ms,ok}] }
export function setupSeen() {
  if (window.wySeenArm) return;
  /* wy-hint.js 第 12～15 行 keyOf 的同一規則；城堡各層的四個鍵接在後面（wy-hint 目前沒有，主線用同一組） */
  const KEYS = ['wyLitAct', 'litigationZone', 'medicalAction', 'familyAction', 'businessZone', 'businessAbout', 'businessReception', 'businessLounge', 'businessTopics', 'businessAction', 'wyKind', 'action',
    'lobbyAction', 'officeZone', 'wy3Action', 'wy337',
    'wyVideoRoom'];   /* 12-11 三線：2F 兩間會議室影片螢幕（wy-hint XKEYS，同一層排在 KEYS 之後＝放最後）；影片照「滿 3 秒」規則 */
  const keyOf = o => { for (let q = o, d = 0; q && d < 4; q = q.parent, d++) { const u = q.userData; if (!u) continue; for (const k of KEYS) { const v = u[k]; if (v != null && v !== '' && typeof v !== 'object' && typeof v !== 'function' && !(k === 'litigationZone' && v === 'label')) { const kk = k === 'wyLitAct' ? 'litigationZone' : k; /* 17:2x 主線：訴訟館兩座拱門拆成 serviceF／serviceB（同 wy-hint） */ if (kk === 'litigationZone' && String(v) === 'service') { let z = 0; try { z = (q.parent || q).position.z } catch (e) { } return [kk, z > 1 ? 'serviceF' : 'serviceB'] } return [kk, String(v)] } } } return null };
  /* 名牌與傢俱是兩個鍵的：一併送（太陽是掛在傢俱那一組的鍵上） */
  const LIT = { reception: 'reception', filing: 'serviceF', fee: 'serviceB', bench: 'civil', hierarchy: 'hierarchy', mediation: 'mediation', usa: 'usa' };
  const alias = (k, o) => { const L = [k];
    if (k === 'businessZone=8') L.push('businessLounge=true'); else if (k === 'businessLounge=true') L.push('businessZone=8');
    if (o && o.userData && o.userData.wyLitAct && LIT[o.userData.wyLitAct]) { const z = 'litigationZone=' + LIT[o.userData.wyLitAct]; if (z !== k) L.push(z) }
    return L };
  const SKIP = /^(lobbyAction|wy3Action|officeZone)=(elevator|wall|exit3f|officeDoor)$/;
  /* 點下去就確定是遊戲的入口（3F 遊戲檔是點了才下載，畫面可能晚出現，不能等開啟函式）：
     健身房、合約（用印節奏）、案件（拉抽屜）、行程（望遠鏡）、咖啡機、沙發（疊加薪籌碼）、書櫃（找書）、人格鑑定。
     法袍（介紹翻牌）、影片、林律師辦公桌（對話）沒有結果畫面，照舊滿 3 秒。 */
  const GAME_KEY = /^wy3Action=(fitness|wy260:(case|evidence|schedule|coffee|sofa|books|persona))$/;
  const ST = window.__wySeen = { armed: 0, sent: [], cancel: 0, games: [] };
  /* 畫面上「看得到的大塊內容」：body 底下兩層內、看得見、佔畫面 4% 以上 */
  const vis = el => { try { if (!el || !el.isConnected) return false; const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .05) return false; const r = el.getBoundingClientRect(); return r.width * r.height >= innerWidth * innerHeight * .04 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth } catch (e) { return false } };
  const blocks = () => { const L = []; for (const a of document.body.children) { if (a.tagName === 'SCRIPT' || a.tagName === 'STYLE' || a.tagName === 'CANVAS') continue; if (vis(a)) { L.push(a); for (const b of a.children) if (b.tagName !== 'CANVAS' && vis(b)) L.push(b) } } return L };
  let cur = null;
  const send = (J, why) => { if (J.done) return; J.done = 1; clearInterval(J.iv); if (cur === J) cur = null; for (const k of J.keys) { try { window.dispatchEvent(new CustomEvent('wy:seen', { detail: { key: k } })) } catch (e) { } ST.sent.push({ key: k, why, ms: Math.round(performance.now() - J.t0) }) } if (ST.sent.length > 60) ST.sent.splice(0, ST.sent.length - 60) };
  const drop = J => { if (J.done) return; J.done = 1; clearInterval(J.iv); if (cur === J) cur = null; ST.cancel++ };
  window.wySeenArm = obj => {
    try {
      const k = keyOf(obj); if (!k) return; const key = k.join('='); if (SKIP.test(key)) return;
      if (cur) drop(cur);
      const before = new Set(blocks());
      const J = cur = { keys: alias(key, obj), t0: performance.now(), mode: GAME_KEY.test(key) ? 'game' : 'view', shown: new Set(), seenAt: 0, done: 0 }; ST.armed++;
      J.iv = setInterval(() => {
        const now = performance.now(), dt = now - J.t0;
        if (J.mode === 'choice') {
          /* 情境題：選完選項才算看完；題目框關掉就取消 */
          const h = [...document.querySelectorAll('.mr-wyh')].some(e => e.getClientRects().length > 0);
          if (h) { send(J, 'choice'); return }
          if (J.shown.size && ![...J.shown].some(vis) && dt > 400) drop(J);
          else if (!J.shown.size && dt < 1500) for (const b of blocks()) if (!before.has(b)) J.shown.add(b);
          if (dt > 30 * 60 * 1000) drop(J);
          return;
        }
        if (J.mode === 'game') {
          /* 遊戲：只等 wySeenDone（玩到結果畫面）；遊戲畫面關掉就取消。遊戲檔可能還在下載，畫面最多等 20 秒出現；
             玩的過程中新出現的畫面（例如人格鑑定的鑑定書動畫蓋在題目上）也算遊戲畫面 */
          for (const b of blocks()) if (!before.has(b)) J.shown.add(b);
          if (J.shown.size) { if (![...J.shown].some(vis) && dt > 400) drop(J) }
          else if (dt >= 20000) drop(J);
          if (dt > 60 * 60 * 1000) drop(J);
          return;
        }
        if (dt <= 1500) for (const b of blocks()) if (!before.has(b)) J.shown.add(b);
        const on = [...J.shown].some(vis);
        if (!J.shown.size) { if (dt > 1500) drop(J); return }
        if (!on) { drop(J); return }   /* 打開後 3 秒內關掉：不送 */
        if (dt >= 3000) send(J, 'view3s');
      }, 150);
    } catch (e) { }
  };
  /* 遊戲玩到結果畫面：由遊戲本身呼叫（同一頁）或 iframe 頁 postMessage 傳回 */
  window.wySeenDone = game => {
    try {
      const J = cur, ok = !!(J && !J.done && J.mode === 'game');
      ST.games.push({ game: String(game), ms: J ? Math.round(performance.now() - J.t0) : -1, ok }); if (ST.games.length > 30) ST.games.splice(0, ST.games.length - 30);
      if (ok) send(J, 'game:' + game);
    } catch (e) { }
  };
  addEventListener('message', e => {
    try {
      const d = e.data; if (!d || typeof d !== 'object' || !d.wySeenDone) return;
      if (e.origin !== location.origin) return;
      if (![...document.querySelectorAll('iframe')].some(f => f.contentWindow === e.source)) return;
      window.wySeenDone(d.wySeenDone);
    } catch (er) { }
  });
  /* 打開入口的那一下決定怎麼算：情境題＝選完才算；遊戲＝玩到結果畫面才算 */
  const GAME_PAGE = /^wy-(2f-games|2f-printer|tea-games|tea-scam)\.html/;
  const MODE = {
    wyMedRecordsOpen: 'choice', wyFamPlayOpen: 'choice', wyBizPlayOpen: 'choice',
    wyFilingOpen: 'game', wyFeeOpen: 'game', wyBenchOpen: 'game', wyJusticeLinkOpen: 'game', wyMediationOpen: 'game', wyJusticeOpen: 'game',
    wy2fOpen: g => (+g || 0) <= 2 ? 'game' : '',
    wyPageOpen: p => GAME_PAGE.test(String(p || '')) ? 'game' : ''
  };
  const wrap = n => { const f = window[n]; if (typeof f !== 'function') return false; if (f.__wySeen) return true; const m = MODE[n]; const g = function () { try { const md = typeof m === 'function' ? m.apply(this, arguments) : m; if (md && cur && !cur.done) cur.mode = md } catch (e) { } return f.apply(this, arguments) }; g.__wySeen = 1; window[n] = g; return true };
  const W = Object.keys(MODE);
  const t = setInterval(() => { if (W.map(wrap).every(Boolean)) clearInterval(t) }, 1000);
  return { keyOf, stat: () => ST };
}
