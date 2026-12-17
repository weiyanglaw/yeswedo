import {jbCss,JB_HEAD,JB_SPARK} from './wy-jbox.en.js?v=892';
// v534 小雲端存檔＋LINE 保存（陳老闆 12-01 定）：
// 遊戲資料（遊戲裡的名字、角色、裝備、扭蛋、章…）有變動就自動存到雲端；
// 「用 LINE 保存」綁定後，換手機時開場按「Restore with LINE」即可。LINE 只要用戶識別碼，不拿名稱頭像、不加任何好友、不連 @wylaw。
// 沒有設定雲端網址（window.WY_CLOUD）時整個功能自動關閉，網站照常運作。
/* 12-11 陳老闆：用試玩網址 /vvvip 進來過的手機（試玩者、陳老闆本人測試）一律不存雲端，跟統計一樣不留紀錄 */
const WY_TRIAL = (() => { try { return localStorage.getItem('wyTrial') === '1' && localStorage.getItem('wyCloudTest') !== '1' } catch (e) { return false } })();/* 12-17 陳老闆：要用試玩手機測 LINE 保存 → 開過 /cloudtest 的手機，雲端照常開（統計仍不送） */
const API = WY_TRIAL ? '' : (window.WY_CLOUD || '').replace(/\/+$/, '');
const KK = 'wyCloudKey', META = 'wyCloudMeta';
const SKIP = new Set([KK, META, 'wy-test-skip', 'wy507Album']);   // 相簿照片太大不上雲端（照片可存到手機相簿）
const MAXV = 32 * 1024, on = !!API;
const ls = { get: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) { } }, del: k => { try { localStorage.removeItem(k) } catch (e) { } } };
const meta = () => { try { return JSON.parse(ls.get(META) || '{}') } catch (e) { return {} } };
const setMeta = m => ls.set(META, JSON.stringify({ ...meta(), ...m }));
const key = () => ls.get(KK);
const wanted = k => !!k && /^(wy|weiyang)/.test(k) && !SKIP.has(k) && !/^wy-guide-|^wy-cny-hint-/.test(k);
const esc = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
function collect() { const d = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!wanted(k)) continue; const v = localStorage.getItem(k); if (v != null && v.length <= MAXV) d[k] = v } } catch (e) { } return d }
async function call(path, opt = {}, k = key()) {
  const r = await fetch(API + path, { ...opt, headers: { 'Content-Type': 'application/json', ...(k ? { 'X-WY-Key': k } : {}), ...(opt.headers || {}) } });
  const j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(j.error || r.status), { status: r.status }); return j;
}
async function ensureKey() { if (key()) return key(); const j = await call('/v1/islander', { method: 'POST' }, null); ls.set(KK, j.key); setMeta({ since: Date.now() }); return j.key }

// ---- 自動存檔 ----
let dirty = false, timer = 0, saving = false, status = on ? 'idle' : 'off';
const hasProgress = () => { const g = ls.get('wyGacha'); return !!(ls.get('weiyangVisitorProfile') || (g && g.length > 40)) };
async function save(force) {
  if (!on || saving || (!dirty && !force) || !hasProgress()) return; saving = true; dirty = false;
  try { await ensureKey(); await call('/v1/save', { method: 'PUT', body: JSON.stringify({ data: collect() }) }); status = 'saved'; setMeta({ saved: Date.now() }) }
  catch (e) { dirty = true; status = e.status === 503 ? 'busy' : 'retry'; if (e.status === 401) { ls.del(KK) } }   // 額度用完或網路不穩：下次再存，遊戲照玩
  finally { saving = false; emit() }
}
function mark() { dirty = true; clearTimeout(timer); timer = setTimeout(save, 4000) }
if (on) {
  const orig = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) { orig.call(this, k, v); if (this === window.localStorage && wanted(k)) mark() };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && dirty && key()) { try { fetch(API + '/v1/save', { method: 'PUT', keepalive: true, headers: { 'Content-Type': 'application/json', 'X-WY-Key': key() }, body: JSON.stringify({ data: collect() }) }) } catch (e) { } } });
  setTimeout(() => { if (hasProgress()) { dirty = true; save() } }, 6000);
}
const subs = new Set(); function emit() { subs.forEach(f => { try { f(status) } catch (e) { } }) }
const lineBound = () => !!meta().line;

// ---- 小視窗 ----
function css() { if (document.getElementById('wyCloudCss')) return; const s = document.createElement('style'); s.id = 'wyCloudCss'; s.textContent = `
#wyCl{position:fixed;inset:0;z-index:99995;background:rgba(14,20,40,.78);display:flex;align-items:center;justify-content:center;padding:16px;font-family:WYRound,"PingFang TC","Noto Sans TC",sans-serif}
#wyCl .c{width:min(92vw,380px);background:#FFFBF2;border-radius:22px;box-shadow:0 0 0 3px #C9A66B,0 12px 30px rgba(0,0,0,.35);padding:20px 18px 16px;text-align:center;color:#1A2750}
#wyCl h3{margin:0 0 8px;font-size:20px;letter-spacing:1px}#wyCl p{margin:6px 0;font-size:15px;line-height:1.65;color:#3A3020}
#wyCl .warn{background:#FFF1EE;border:2px solid #E9B8AD;border-radius:12px;padding:9px 11px;color:#8A3A2C;text-align:left;font-size:14px;line-height:1.6}
#wyCl .b{display:block;width:100%;border:0;border-radius:999px;padding:12px;margin-top:9px;font-weight:900;font-size:16px;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.18);font-family:inherit}
#wyCl .g{background:linear-gradient(#F6D98A,#D9A84E);color:#3A2408}#wyCl .l{background:#06C755;color:#fff}#wyCl .n{background:#F4ECDD;color:#4A3420;box-shadow:none}
#wyCl small{display:block;margin-top:10px;color:#8A7A62;font-size:12px;line-height:1.5}
#wyCl .c div[style*="background:#fff"],#wyCl .c div[style*="background:#fff"] b{color:#1A2750!important}#wyCl .c div[style*="background:#fff"] div>*{color:#3A2E22}#wyCl .c div[style*="background:#fff"]>b{color:#F2D488!important}
#wyCl .jbX{position:absolute;right:-10px;top:-12px;width:34px;height:34px;border-radius:50%;background:#16265E;border:3px solid #D4A657;color:#F7DFA0;font-weight:800;font-size:20px;line-height:26px;padding:0;cursor:pointer;z-index:4}
#wyCl .g{background:linear-gradient(#F2D488,#C9963C)!important;color:#1A2750!important;box-shadow:0 0 0 2px #FFF1C4 inset,0 4px 0 rgba(0,0,0,.3)!important}#wyCl .n{background:transparent!important;color:#F7DFA0!important;box-shadow:0 0 0 2px #D4A657 inset!important}#wyCl .warn{background:#FFF8E8!important;border-color:#D4A657!important;color:#7A2E22!important}
#wyCl .ok{width:54px;height:54px;border-radius:50%;margin:0 auto 8px;background:#06C755;color:#fff;font-size:30px;line-height:54px;font-weight:900}`; s.textContent += jbCss('#wyCl .c'); document.head.appendChild(s) }
function dlg(html, acts = {}) { css(); document.getElementById('wyCl')?.remove(); const o = document.createElement('div'); o.id = 'wyCl'; o.innerHTML = '<div class="c">' + JB_HEAD + '<button class="jbX" data-a="x">×</button>' + html + JB_SPARK + '</div>'; document.body.appendChild(o); const close = () => o.remove();
  o.addEventListener('click', e => { if (e.target === o) return close(); const a = e.target.closest('[data-a]'); if (!a) return; const f = acts[a.dataset.a]; close(); f && f() }); return close }
const NOTE = '<small>We only save your in-game name, character, outfits and collection. LINE is used only to recognize you. We never get your LINE name, photo or phone number, and you don’t add any friends.</small>';

// ---- LINE 保存（綁定）與找回 ----
async function goLine(mode) {
  try { if (mode === 'bind') { await ensureKey(); dirty = true; await save(true) } const j = await call('/v1/line/state', { method: 'POST', body: JSON.stringify({ mode }) }, mode === 'bind' ? key() : null); setMeta({ pending: mode }); location.href = j.url }
  catch (e) { dlg(`<h3>Can’t connect right now</h3><p>Your connection seems unstable. Please try again later.</p><button class="b n" data-a="x">Got it</button>`) }
}
const bindLine = () => goLine('bind');
const restoreLine = () => goLine('restore');
async function fromLine() {
  const m = location.hash.match(/wyline=([0-9A-Za-z]{24}|expired|cancel|error)/); if (!m) return;
  history.replaceState(null, '', location.pathname + location.search); setMeta({ pending: null });
  const fail = t => dlg(`<h3>${t}</h3><p>Try again, or later tap “Save with LINE” in My Collection.</p><button class="b n" data-a="x">Got it</button>`);
  if (m[1] === 'cancel') return; if (m[1].length !== 24) return fail('LINE sign-in was not completed');
  let r; try { r = await call('/v1/line/claim', { method: 'POST', body: JSON.stringify({ state: m[1] }) }, null) } catch (e) { return fail('Can’t connect right now') }
  if (r.result === 'bound') { setMeta({ line: 1 }); window.wyTrack && window.wyTrack('line_bind'); emit(); return dlg(`<div class="ok">✓</div><h3>Saved with LINE</h3><p>On a new phone, choose “I’m already an islander” at the start and tap “Restore with LINE” to get your character and collection back.</p><button class="b g" data-a="x">OK</button>`) }
  if (r.result === 'taken') return dlg(`<h3>This LINE account already saved another islander</h3><p>To keep playing as that islander, choose “I’m already an islander” at the start and tap “Restore with LINE”.</p><button class="b n" data-a="x">Got it</button>`);
  if (r.result === 'none') return dlg(`<h3>No islander saved with this LINE account yet</h3><p>You need to have tapped “Save with LINE” on your original phone first.</p><button class="b n" data-a="x">Got it</button>`);
  if (r.result === 'restored') {
    try { const j = await call('/v1/save', {}, r.key); ls.set(KK, r.key); for (const [k, v] of Object.entries(j.data || {})) if (wanted(k)) ls.set(k, v); setMeta({ line: 1, tip: 1 }); ls.set('wy-opened', '1'); window.wyTrack && window.wyTrack('line_restore');
      let name = 'Islander'; try { name = JSON.parse(j.data.weiyangVisitorProfile || '{}').name || name } catch (e) { }
      return dlg(`<div class="ok">✓</div><h3>Welcome back, ${esc(name)}!</h3><p>Your character, outfits and collection are back.</p><button class="b g" data-a="go">Back to the island</button>`, { go: () => location.reload() }) }
    catch (e) { return fail('Can’t restore right now') }
  }
  fail('LINE sign-in was not completed');
}

// ---- 第一次扭到扭蛋：提醒一次 ----
function firstTip() {
  if (!on || meta().tip || lineBound()) return; setMeta({ tip: 1 }); dirty = true; save(true);
  dlg(`<h3>Save your collection?</h3><div class="warn">Your collection is stored on this phone. It may be lost if you change phones, clear browser data, or don’t visit for 7 days on iPhone. Save with LINE to get it back on any phone.</div>
  <button class="b l" data-a="line">Save my collection with LINE</button><button class="b n" data-a="x">Not now, keep playing</button>${NOTE}`, { line: bindLine });
}
// ---- 「我的收藏」裡的保存區塊（給 wy-gacha.js 用） ----
function panelHTML() {
  if (!on) return '<p class="tx">Your collection is stored in this phone’s browser.</p>';
  return lineBound() ? `<div class="note" style="color:#1E7A46">✓ Saved with LINE. On a new phone, choose “I’m already an islander” and tap “Restore with LINE”.</div>`
    : `<p class="tx">Your collection is stored on this phone. It may be lost if you change phones, clear browser data, or don’t visit for 7 days on iPhone.</p><div class="row"><button type="button" class="bt wyline" style="background:#06C755;color:#fff">Save my collection with LINE</button></div><p class="tx" style="font-size:12px;color:#8A7A62">LINE is used only to recognize you. We never get your LINE name, photo or phone number, and you don’t add any friends.</p>`;
}
// ---- 開場「我已經是島民」 ----
function howToRestore() { dlg(`<h3>I’m already an islander</h3><p>If you tapped “Save with LINE” before, use the same LINE account to restore your character and collection.</p><button class="b l" data-a="line">Restore with LINE</button><button class="b n" data-a="x">Cancel</button>${NOTE}`, { line: restoreLine }) }

// ---- 法律人格分享（給 wy-persona.js 用） ----
async function shareCode(name, ptype, pname) { await ensureKey(); const j = await call('/v1/share', { method: 'POST', body: JSON.stringify({ name, ptype, pname }) }); setMeta({ code: j.code }); return j.code }
async function shareInfo(code) { const r = await fetch(API + '/v1/share/' + code); if (!r.ok) throw 0; return r.json() }
async function visit(code, name, ptype, pname) { try { await fetch(API + '/v1/share/' + code + '/visit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, ptype, pname }) }) } catch (e) { } }
async function inbox(markSeen) { if (!on || !key()) return { visits: [], unseen: 0 }; try { const j = await call('/v1/inbox'); if (markSeen && j.unseen) call('/v1/inbox', { method: 'POST' }).catch(() => { }); return j } catch (e) { return { visits: [], unseen: 0 } } }


// ---- 分享夾：有朋友來鑑定時，回島後提醒一次（每次造訪最多一次） ----
async function checkInbox() {
  if (!on || !key() || sessionStorage.getItem('wyInboxShown')) return;
  if (window.wyOpeningOn || !ls.get('wy-opened') || document.getElementById('creator')?.offsetParent) { setTimeout(checkInbox, 8000); return }
  const j = await inbox(false); if (!j.unseen) return; sessionStorage.setItem('wyInboxShown', '1');
  let me = null; try { me = JSON.parse(ls.get('wyPersona') || 'null') } catch (e) { }
  let combo = () => ''; try { combo = (await import('./wy-persona.en.js?v=897')).combo } catch (e) { }
  const V = j.visits.slice(0, 6); const best = me ? V.find(v => v.ptype === me.main) || V[0] : V[0];
  const row = v => `<div style="display:flex;gap:10px;align-items:center;background:#fff;border-radius:14px;padding:9px 10px;box-shadow:0 0 0 2px #EADDC2;margin-top:8px;text-align:left"><b style="flex:none;width:38px;height:38px;border-radius:50%;background:#1A2750;color:#F2D488;display:flex;align-items:center;justify-content:center">${esc((v.name || 'F').slice(0, 1))}</b><div><b style="font-size:15px">${esc(v.name)}・${esc(v.pname)}</b>${me ? `<div style="font-size:12.5px;color:#6B5A3A;line-height:1.45">${esc(combo(me.main, v.ptype))}</div>` : ''}</div></div>`;
  dlg(`<h3>Share Folder</h3><p>${j.unseen} friend(s) took your persona quiz</p>${best && me ? `<div style="background:#1A2750;color:#F5E7CA;border-radius:16px;padding:10px 12px;text-align:left;box-shadow:0 0 0 3px #C9A66B inset"><small style="color:#D9BE7C;margin:0">Best match</small><b style="display:block;color:#F2D488;font-size:17px">${esc(best.name)}・${esc(best.pname)}</b><span style="font-size:13.5px">${esc(combo(me.main, best.ptype))}</span></div>` : ''}${V.filter(v => v !== best || !me).map(row).join('')}<button class="b g" data-a="x">OK</button>`);
  call('/v1/inbox', { method: 'POST' }).catch(() => { }); window.wyTrack && window.wyTrack('inbox_open', { n: j.unseen });
}
if (on) setTimeout(checkInbox, 10000);

window.wyCloud = { on, key, checkInbox, save: () => save(true), status: () => status, onStatus: f => subs.add(f), lineBound, bindLine, restoreLine, firstTip, panelHTML, howToRestore, shareCode, shareInfo, visit, inbox };
if (on) fromLine();
export default window.wyCloud;
