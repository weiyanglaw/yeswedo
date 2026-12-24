import {jbCss,JB_HEAD,JB_SPARK} from './wy-jbox.en.js?v=892';
// v534 小雲端存檔＋LINE 保存（陳老闆 12-01 定）：
// 遊戲資料（遊戲裡的名字、角色、裝備、扭蛋、章…）有變動就自動存到雲端；
// 「用 LINE 保存」綁定後，換手機時開場按「Restore with LINE」即可。LINE 只要用戶識別碼，不拿名稱頭像、不加任何好友、不連 @wylaw。
// 沒有設定雲端網址（window.WY_CLOUD）時整個功能自動關閉，網站照常運作。
/* 12-11 陳老闆：用試玩網址 /vvvip 進來過的手機（試玩者、陳老闆本人測試）一律不存雲端，跟統計一樣不留紀錄 */
const WY_TRIAL = (() => { try { return localStorage.getItem('wyTrial') === '1' && localStorage.getItem('wyCloudTest') !== '1' } catch (e) { return false } })();/* 12-17 陳老闆：要用試玩手機測 LINE 保存 → 開過 /cloudtest 的手機，雲端照常開（統計仍不送） */
const API = WY_TRIAL ? '' : (window.WY_CLOUD || '').replace(/\/+$/, '');
const KK = 'wyCloudKey', META = 'wyCloudMeta';
const SKIP = new Set([KK, META, 'wy-test-skip', 'wy507Album', 'wyAlbum2']);   // 12-20：紀念相簿另外一張一張存（見下方「相簿照片」）   // 相簿照片太大不上雲端（照片可存到手機相簿）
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
const hasProgress = () => !!ls.get('weiyangVisitorProfile');   // 12-20 陳老闆：建好角色才存上雲端（原本進站還沒建角色就會建一筆空資料）
async function save(force) {
  if (!on || saving || (!dirty && !force) || !hasProgress()) return; saving = true; dirty = false;
  try { await ensureKey(); await call('/v1/save', { method: 'PUT', body: JSON.stringify({ data: collect() }) }); status = 'saved'; setMeta({ saved: Date.now() }) }
  catch (e) { dirty = true; status = e.status === 503 ? 'busy' : 'retry'; if (e.status === 401) { ls.del(KK) } }   // 額度用完或網路不穩：下次再存，遊戲照玩
  finally { saving = false; emit() }
}
function mark() { dirty = true; clearTimeout(timer); timer = setTimeout(save, 4000) }
if (on) {
  const orig = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) { orig.call(this, k, v); if (this === window.localStorage) { if (wanted(k)) mark(); else if (k === 'wyAlbum2') markPhotos(); if (k === 'wyPersona') afterPersona() } };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && dirty && key()) { try { fetch(API + '/v1/save', { method: 'PUT', keepalive: true, headers: { 'Content-Type': 'application/json', 'X-WY-Key': key() }, body: JSON.stringify({ data: collect() }) }) } catch (e) { } } });
  setTimeout(() => { if (hasProgress()) { dirty = true; save() } }, 6000);
}
const subs = new Set(); function emit() { subs.forEach(f => { try { f(status) } catch (e) { } }) }
const lineBound = () => !!meta().line;

// ---- 相簿照片（12-20 陳老闆：照片上雲端）：每張一筆；相簿有變動 5 秒後同步（新照片上傳、刪掉的照片雲端也刪） ----
let ptimer = 0, psyncing = false, photosOff = false;
const album = () => { try { return JSON.parse(ls.get('wyAlbum2') || '[]') } catch (e) { return [] } };
function markPhotos() { if (!on) return; clearTimeout(ptimer); ptimer = setTimeout(syncPhotos, 5000) }
async function syncPhotos() {
  if (!on || psyncing || photosOff || !key() || !hasProgress()) return; psyncing = true;
  try { const L = album().filter(x => x && x.id && x.img && /^[0-9A-Za-z_-]{1,40}$/.test(x.id)); const have = new Set((await call('/v1/photos/ids')).ids || []);
    for (const x of L) if (!have.has(x.id)) await call('/v1/photo/' + x.id, { method: 'PUT', body: JSON.stringify({ t: x.t || Date.now(), data: JSON.stringify(x) }) });
    if ([...have].some(id => !L.find(x => x.id === id))) await call('/v1/photos/keep', { method: 'POST', body: JSON.stringify({ ids: L.map(x => x.id) }) }) }
  catch (e) { clearTimeout(ptimer); if (e.status === 404) { photosOff = true; return } ptimer = setTimeout(syncPhotos, 30000) }   // 雲端還沒有照片功能（404）：這次造訪不再試
  finally { psyncing = false }
}
async function pullPhotos(k) { try { const j = await call('/v1/photos', {}, k); const P = (j.photos || []).map(x => { try { return JSON.parse(x.data) } catch (e) { return null } }).filter(Boolean).sort((a, b) => (b.t || 0) - (a.t || 0)); if (P.length) ls.set('wyAlbum2', JSON.stringify(P)) } catch (e) { } }
if (on) setTimeout(() => { if (key() && hasProgress()) syncPhotos() }, 9000);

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
const NOTE = '<small>We only save your in-game name, character, outfits, collection and album. LINE is used only to recognize you. We never get your LINE name, photo or phone number, and you don’t add any friends.</small>';

// ---- LINE 保存（綁定）與找回 ----
async function goLine(mode) {
  try { if (mode === 'bind') { await ensureKey(); dirty = true; await save(true) } const j = await call('/v1/line/state', { method: 'POST', body: JSON.stringify({ mode }) }, mode === 'bind' ? key() : null); setMeta({ pending: mode }); location.href = j.url }
  catch (e) { window.__wyLineGo = 0; try { sessionStorage.removeItem('wyLineGo'); sessionStorage.removeItem('wyResume') } catch (e2) { } dlg(`<h3>Can’t connect right now</h3><p>Your connection seems unstable. Please try again later.</p><button class="b n" data-a="x">Got it</button>`) }
}
const bindLine = () => goLine('bind');
const restoreLine = () => goLine('restore');
function toast(t) { css(); const d = document.createElement('div'); d.textContent = t; d.style.cssText = 'position:fixed;left:50%;top:calc(14px + env(safe-area-inset-top));transform:translateX(-50%);z-index:99996;background:#FFFBF2;color:#1E7A46;border:2px solid #06C755;border-radius:999px;padding:8px 18px;font:800 15px WYRound,"PingFang TC",sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.2);transition:opacity .4s'; document.body.appendChild(d); setTimeout(() => { d.style.opacity = '0'; setTimeout(() => d.remove(), 450) }, 2600) }
/* 12-20：選角畫面〔用 LINE 保存並開始〕：先存好角色，記下「回來直接開始」，再去 LINE */
async function startWithLine() { window.__wyLineGo = 1; try { sessionStorage.setItem('wyLineGo', '1') } catch (e) { } return goLine('bind') }
async function fromLine() {
  const m = location.hash.match(/wyline=([0-9A-Za-z]{24}|expired|cancel|error)/); if (!m) return;
  history.replaceState(null, '', location.pathname + location.search); setMeta({ pending: null });
  const fail = t => dlg(`<h3>${t}</h3><p>Try again, or later tap “Save with LINE” in My Collection.</p><button class="b n" data-a="x">Got it</button>`);
  if (m[1] === 'cancel') return; if (m[1].length !== 24) return fail('LINE sign-in was not completed');
  let r; try { r = await call('/v1/line/claim', { method: 'POST', body: JSON.stringify({ state: m[1] }) }, null) } catch (e) { return fail('Can’t connect right now') }
  if (r.result === 'bound') {
    /* 12-20：選角畫面按〔用 LINE 保存並開始〕的人。LINE 回來若跳到另一個瀏覽器（例如 IG 裡開、回來變 Safari），這裡沒有角色 → 用雲端發的新鑰匙把角色、收藏、相簿接過來，再自動開始 */
    if (!ls.get('weiyangVisitorProfile') && r.key) { try { const j = await call('/v1/save', {}, r.key); ls.set(KK, r.key); for (const [k, v] of Object.entries(j.data || {})) if (wanted(k)) ls.set(k, v); await pullPhotos(r.key); setMeta({ line: 1, tip: 1 }); window.wyTrack && window.wyTrack('line_bind');
        let pf = null; try { pf = JSON.parse(ls.get('weiyangVisitorProfile') || 'null') } catch (e) { } if (pf) { sessionStorage.setItem('wyResume', JSON.stringify({ t: Date.now(), pf })); sessionStorage.setItem('wyLineGo', '1') } location.reload(); return } catch (e) { return fail('Can’t connect right now') } }
    if (r.key && !key()) ls.set(KK, r.key);
    setMeta({ line: 1, tip: 1 }); window.wyTrack && window.wyTrack('line_bind'); emit(); syncPhotos();
    if (sessionStorage.getItem('wyLineGo') || window.__wyLineGo) return toast('Saved with LINE');
    return dlg(`<div class="ok">✓</div><h3>Saved with LINE</h3><p>On a new phone, choose “I’m already an islander” at the start and tap “Restore with LINE” to get your character, collection and album back.</p><button class="b g" data-a="x">OK</button>`) }
  if (r.result === 'taken') return dlg(`<h3>This LINE account already saved another islander</h3><p>To keep playing as that islander, choose “I’m already an islander” at the start and tap “Restore with LINE”.</p><button class="b n" data-a="x">Got it</button>`);
  if (r.result === 'none') return dlg(`<h3>No islander saved with this LINE account yet</h3><p>You need to have tapped “Save with LINE” on your original phone first.</p><button class="b n" data-a="x">Got it</button>`);
  if (r.result === 'restored') {
    try { const j = await call('/v1/save', {}, r.key); ls.set(KK, r.key); for (const [k, v] of Object.entries(j.data || {})) if (wanted(k)) ls.set(k, v); await pullPhotos(r.key); setMeta({ line: 1, tip: 1 }); ls.set('wy-opened', '1'); window.wyTrack && window.wyTrack('line_restore');
      let name = 'Islander'; try { name = JSON.parse(j.data.weiyangVisitorProfile || '{}').name || name } catch (e) { }
      return dlg(`<div class="ok">✓</div><h3>Welcome back, ${esc(name)}!</h3><p>Your character, outfits, collection and album are back.</p><button class="b g" data-a="go">Back to the island</button>`, { go: () => location.reload() }) }
    catch (e) { return fail('Can’t restore right now') }
  }
  fail('LINE sign-in was not completed');
}

// ---- 第一次扭到扭蛋：提醒一次 ----
function firstTip(why) {
  if (!on || meta().tip || lineBound()) return; setMeta({ tip: 1 }); dirty = true; save(true);
  dlg(`<h3>${why === 'ps' ? 'Save your persona result?' : 'Save your progress?'}</h3><div class="warn">Your ${why === 'ps' ? 'Legal Persona, ' : ''}character, collection and album are stored on this phone. They may be lost if you clear browser data, open the site in another browser, or don’t visit for 7 days on iPhone. Save with LINE to get them back anytime.</div>
  <button class="b l" data-a="line">Save with LINE</button><button class="b n" data-a="x">Not now</button>${NOTE}`, { line: bindLine });
}
/* 12-20 陳老闆：選角時沒按 LINE 保存的人，第一次逛完一館（出館回到島上）時提醒一次（跟第一次扭到扭蛋共用「只提醒一次」） */
/* 12-20 陳老闆（兩個提醒不要撞在一起、不要太吵）：第一次出館改由夢奇奇邀請法律人格鑑定（index.html）；LINE 保存提醒改成「鑑定完、結果視窗關掉後」問一次；沒去鑑定的人，等下一次出館才問 */
const psEN = /en\.html/.test(location.pathname) || /^en/i.test(document.documentElement.lang || '');
const psAsked = () => { if (psEN) return true; try { const t = +localStorage.getItem('wyPsAsk') || 0; return t > 0 && Date.now() - t > 60000 } catch (e) { return true } };
const psDone = () => { try { return !!localStorage.getItem('wyPersona') } catch (e) { return false } };
if (on) { let wasIn = false; const tw = setInterval(() => { try { if (meta().tip || lineBound()) { clearInterval(tw); return } const G = window.__wyGame; if (!G || !G.inside) return; const ins = !!G.inside(); if (wasIn && !ins && (psAsked() || psDone())) { clearInterval(tw); setTimeout(firstTip, 2500) } wasIn = ins } catch (e) { } }, 1000) }
let psWait = 0; function afterPersona() { if (!on || psWait || meta().tip || lineBound()) return; psWait = 1; let n = 0; const go = () => { try { if (meta().tip || lineBound()) return; const busy = (window.wyModalOpen && window.wyModalOpen()) || (window.__wyGame && window.__wyGame.inside && window.__wyGame.inside() && false); if (busy) { if (n++ < 900) setTimeout(go, 1000); return } setTimeout(() => firstTip('ps'), 1500) } catch (e) { } }; setTimeout(go, 3000) }
// ---- 「我的收藏」裡的保存區塊（給 wy-gacha.en.js 用） ----
function panelHTML() {
  if (!on) return '<p class="tx">Your collection is stored in this phone’s browser.</p>';
  return lineBound() ? `<div class="note" style="color:#1E7A46">✓ Saved with LINE. On a new phone, choose “I’m already an islander” and tap “Restore with LINE”.</div>`
    : `<p class="tx">Your collection is stored on this phone. It may be lost if you change phones, clear browser data, or don’t visit for 7 days on iPhone.</p><div class="row"><button type="button" class="bt wyline" style="background:#06C755;color:#fff">Save my collection with LINE</button></div><p class="tx" style="font-size:12px;color:#8A7A62">LINE is used only to recognize you. We never get your LINE name, photo or phone number, and you don’t add any friends.</p>`;
}
// ---- 開場「我已經是島民」 ----
function howToRestore() { dlg(`<h3>I’m already an islander</h3><p>If you tapped “Save with LINE” before, use the same LINE account to restore your character and collection.</p><button class="b l" data-a="line">Restore with LINE</button><button class="b n" data-a="x">Cancel</button>${NOTE}`, { line: restoreLine }) }

// ---- 法律人格分享（給 wy-persona.en.js 用） ----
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
  let combo = () => ''; try { combo = (await import('./wy-persona.en.js?v=944e')).combo } catch (e) { }
  const V = j.visits.slice(0, 6); const best = me ? V.find(v => v.ptype === me.main) || V[0] : V[0];
  const row = v => `<div style="display:flex;gap:10px;align-items:center;background:#fff;border-radius:14px;padding:9px 10px;box-shadow:0 0 0 2px #EADDC2;margin-top:8px;text-align:left"><b style="flex:none;width:38px;height:38px;border-radius:50%;background:#1A2750;color:#F2D488;display:flex;align-items:center;justify-content:center">${esc((v.name || 'F').slice(0, 1))}</b><div><b style="font-size:15px">${esc(v.name)}・${esc(v.pname)}</b>${me ? `<div style="font-size:12.5px;color:#6B5A3A;line-height:1.45">${esc(combo(me.main, v.ptype))}</div>` : ''}</div></div>`;
  dlg(`<h3>Share Folder</h3><p>${j.unseen} friend(s) took your persona quiz</p>${best && me ? `<div style="background:#1A2750;color:#F5E7CA;border-radius:16px;padding:10px 12px;text-align:left;box-shadow:0 0 0 3px #C9A66B inset"><small style="color:#D9BE7C;margin:0">Best match</small><b style="display:block;color:#F2D488;font-size:17px">${esc(best.name)}・${esc(best.pname)}</b><span style="font-size:13.5px">${esc(combo(me.main, best.ptype))}</span></div>` : ''}${V.filter(v => v !== best || !me).map(row).join('')}<button class="b g" data-a="x">OK</button>`);
  call('/v1/inbox', { method: 'POST' }).catch(() => { }); window.wyTrack && window.wyTrack('inbox_open', { n: j.unseen });
}
if (on) setTimeout(checkInbox, 10000);

window.wyCloud = { on, key, startWithLine, syncPhotos, checkInbox, save: () => save(true), status: () => status, onStatus: f => subs.add(f), lineBound, bindLine, restoreLine, firstTip, panelHTML, howToRestore, shareCode, shareInfo, visit, inbox };
if (on) fromLine();
export default window.wyCloud;
