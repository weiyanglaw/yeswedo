// v556 閃退紀錄（陳老闆 12-07）：iPhone 有時會因記憶體不夠把網頁關掉，網頁本身收不到通知。
// 做法：每 5 秒在這支手機裡記一次「現在在哪裡」；正常離開（切到別的 App、關分頁）時標記「已正常離開」。
// 下次打開時，如果上次沒有正常離開，就當作閃退：記在這支手機裡，並交給匿名統計（12/15 統計上線後才會送出，之前只留在手機）。
// 只記位置、場景、時間、手機型號類別，不記任何個人資料。訪客看不到任何東西；網址加 ?log 才會顯示紀錄。
const K = 'wyCL', H = 'wyCLhist';
const rd = k => { try { return JSON.parse(localStorage.getItem(k) || 'null') } catch (e) { return null } };
const wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } };
const where = () => {
  try {
    if (window.__wyMagicOn) { let pg = ''; try { const w = window.__wyMgActive; pg = w ? w.location.pathname : ((document.querySelector('#wyMagic iframe') || {}).src || '') } catch (e) { } return 'knowledge:' + (pg.split('/').pop().split('?')[0].replace('wy-mg-', '').replace('.html', '') || '-') }
    if (document.getElementById('wyOp')) return 'opening';
    if (window.__wyDomeOn) return 'dome';
    if (window.__wyInDoor || (window.__wyGame && window.__wyGame.inside && window.__wyGame.inside())) return 'indoor';
    return 'island';
  } catch (e) { return '?' }
};
const dev = () => { const u = navigator.userAgent; return /iPhone/.test(u) ? 'iPhone' : /iPad|Macintosh.*Mobile/.test(u) ? 'iPad' : /Android/.test(u) ? 'Android' : 'desktop' };
// 1. 上次有沒有正常離開
const prev = rd(K);
if (prev && prev.alive && prev.ts && Date.now() - prev.ts < 10 * 60 * 1000) {
  const rec = { at: new Date().toISOString(), where: prev.where, mins: Math.round((prev.ts - prev.t0) / 6000) / 10, scenes: prev.n || 0, dev: dev(), dpr: devicePixelRatio || 1, bc: prev.bc || [] };
  const hist = rd(H) || []; hist.push(rec); wr(H, hist.slice(-10));
  try { window.wyTrack && window.wyTrack('suspected_crash', { where: rec.where, minutes: rec.mins, scenes: rec.scenes, device: rec.dev, dpr: rec.dpr }) } catch (e) { }
}
// 2. 這一次：每 5 秒記一次位置
const cur = { alive: true, t0: Date.now(), ts: Date.now(), where: where(), n: 0, bc: [] };
/* 細部紀錄：知識島每一步當場記下（最多 16 筆），閃退後看得到停在哪一步 */
window.__wyBC = s => { try { cur.bc.push(((Date.now() - cur.t0) / 1000).toFixed(1) + ' ' + s); if (cur.bc.length > 16) cur.bc.shift(); cur.ts = Date.now(); cur.alive = !document.hidden; wr(K, cur) } catch (e) { } };
let lastW = '';
const tick = () => { if (document.hidden) return; cur.ts = Date.now(); const w = where(); if (w !== lastW && w.startsWith('knowledge:')) cur.n++; lastW = w; cur.where = w; cur.alive = true; wr(K, cur) };
tick(); setInterval(tick, 5000);
/* 程式錯誤也記下來（只記前 80 字） */
addEventListener('error', e => { try { window.__wyBC('JSERR ' + String(e.message || '').slice(0, 80)) } catch (x) { } });
addEventListener('unhandledrejection', e => { try { window.__wyBC('REJ ' + String((e.reason && (e.reason.message || e.reason)) || '').slice(0, 80)) } catch (x) { } });
const bye = () => { cur.alive = false; cur.ts = Date.now(); wr(K, cur) };
document.addEventListener('visibilitychange', () => { if (document.hidden) bye(); else tick() });
addEventListener('pagehide', bye);
// 3. 網址加 ?log 才顯示（給陳老闆檢查用）
if (/[?&]log\b/.test(location.search)) {
  const show = () => { const hist = rd(H) || []; const d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:8px;right:8px;top:8px;z-index:99999;background:#fffaf0;color:#2D3142;border:2px solid #C9A66B;border-radius:12px;padding:10px 12px;font:13px/1.5 WYRound,sans-serif;max-height:60vh;overflow:auto;box-shadow:0 4px 14px #0005';
    d.innerHTML = '<b>閃退紀錄（只存在這支手機）</b><br>' + (hist.length ? hist.slice().reverse().map(r => `${r.at.replace('T', ' ').slice(0, 16)}｜在 ${r.where}｜玩了 ${r.mins} 分｜知識島 ${r.scenes} 頁｜${r.dev} ${r.dpr}x` + (r.bc && r.bc.length ? '<br><small style="color:#666">' + r.bc.join('<br>') + '</small>' : '')).join('<br>') : '目前沒有閃退紀錄') + '<br><button style="margin-top:8px;padding:4px 14px">關閉</button>';
    d.querySelector('button').onclick = () => d.remove(); document.body.appendChild(d) };
  if (document.body) show(); else addEventListener('DOMContentLoaded', show);
}
