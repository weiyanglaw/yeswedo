// v534 匿名統計（陳老闆 11-30／12-01 定：用 PostHog，要看較詳細的分析）。
// 只記「發生了什麼事」（例如進了哪座島、扭了扭蛋、按了哪個 LINE 按鈕），不記真名、電話、Email、LINE 資料。
// 程式包一層 wyTrack()，以後換統計平台只改這個檔。沒有填 WY_POSTHOG_KEY 時完全不載入、不送任何資料。
/* 12-11 陳老闆：試玩網址 yeswedo.weiandyang.com/vvvip 進來的手機記為試玩（存在這支手機），統計一律不送 */
const TRIAL = (() => { try { return localStorage.getItem('wyTrial') === '1' } catch (e) { return false } })();
const KEY = TRIAL ? '' : (window.WY_POSTHOG_KEY || ''), HOST = window.WY_POSTHOG_HOST || 'https://us.i.posthog.com';
const q = []; let ph = null;
window.wyTrack = (ev, props) => { try { if (ph) ph.capture(ev, props || {}); else if (KEY) q.push([ev, props || {}]) } catch (e) { } };
if (KEY && !navigator.doNotTrack?.startsWith?.('1')) {
  const s = document.createElement('script'); s.async = true; s.src = HOST.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/array.js';
  s.onload = () => { try {
    window.posthog.init(KEY, { api_host: HOST, person_profiles: 'identified_only', autocapture: { dom_event_allowlist: ['click'], element_allowlist: ['button', 'a'] }, enable_heatmaps: false, capture_performance: { web_vitals: true }, capture_pageview: true, capture_pageleave: true, disable_session_recording: true, persistence: 'localStorage', mask_all_text: true, mask_all_element_attributes: true, property_denylist: ['$ip'] });
    ph = window.posthog; q.splice(0).forEach(([e, p]) => ph.capture(e, p));
  } catch (e) { } };
  document.head.appendChild(s);
}
// ---- 不用改各遊戲程式就能記的事件 ----
// 1. 各處 LINE @wylaw 按鈕分開計次（記在哪個畫面按的）
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href*="line.me"],[data-wyline]'); if (!a) return;
  const href = a.getAttribute('href') || ''; if (!/@?wylaw|%40wylaw/i.test(href) && !a.dataset.wyline) return;
  const where = a.dataset.wyline || (a.closest('[id]') && a.closest('[id]').id) || 'unknown';
  window.wyTrack('wylaw_click', { where });
}, true);
// 2. 選角時的行業（只記行業類別，不記名字）
const _set = Storage.prototype.setItem;
Storage.prototype.setItem = function (k, v) {
  _set.call(this, k, v);
  try {
    if (this !== window.localStorage) return;
    if (k === 'weiyangVisitorProfile') { const p = JSON.parse(v || '{}'); if (p.industry && p.industry !== window.__wyLastInd) { window.__wyLastInd = p.industry; window.wyTrack('avatar_created', { industry: p.industry, gender: p.gender || '' }) } }
    if (k === 'wy-isles6') { const a = JSON.parse(v || '[]'); window.wyTrack('island_visit', { island: a[a.length - 1], count: a.length }) }
    if (k === 'wyPersona') { const p = JSON.parse(v || '{}'); window.wyTrack('persona_done', { persona: p.name || '' }) }
  } catch (e) { }
};
// 3. 12-18 陳老闆：要看「現在幾個人在線上」→ 畫面在前景時每 60 秒送一個「還在」訊號（只送一行字，不碰畫面、音樂、記憶體；切到背景就停）
if (KEY) setInterval(() => { try { if (!ph || document.visibilityState !== 'visible') return; let where = ''; try { const a = (JSON.parse(sessionStorage.getItem('wyPlace') || 'null') || {}).at; if (a) where = a.k === 'hall' ? 'hall' + a.i : a.k === 'castle' ? 'castle' + (a.f || '') : a.k } catch (e) { } if (window.__wyMagicOn) where = 'magic'; window.wyTrack('heartbeat', { where }) } catch (e) { } }, 60000);
// 4. 12-20 陳老闆：步驟紀錄——看人是在哪一步離開（只記步驟名稱和第幾秒，每步一次；不碰畫面、聲音、載入）
if (KEY) { const T0 = performance.now(), sent = {}; const step = s => { if (sent[s]) return; sent[s] = 1; (window.__wySteps = window.__wySteps || []).push(s); window.wyTrack('step', { s, sec: Math.round((performance.now() - T0) / 1000) }) };
  const vis = id => { const e = document.getElementById(id); if (!e) return false; const c = getComputedStyle(e); return c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > .05 };
  document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('#startExplore,#lineExplore'); if (t) step(t.id === 'lineExplore' ? '3_start_line' : '3_start') }, true);
  let n = 0; const tk = setInterval(() => { try { n++; if (n > 600) { clearInterval(tk); return }
    if (vis('guSplash')) step('1_loading');
    if (vis('creator') && !vis('guSplash')) step('2_select');
    { const sl = document.querySelector('#wyOp .slot'); if (sl && sl.offsetParent) step('4_letter') }
    if ((sent['3_start'] || sent['3_start_line'] || sent['4_letter'] || (() => { try { return !!localStorage.getItem('weiyangVisitorProfile') } catch (e) { return false } })()) && window.__wyGame && !document.getElementById('wyOp') && !vis('creator') && !vis('guSplash')) { step('5_island'); clearInterval(tk) }
  } catch (e) { } }, 700) }
export default window.wyTrack;
