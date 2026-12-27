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
/* 12-26 陳老闆（光之隧道停在「0」多久）：知識島計時——從隧道開始到隧道收掉，每一步幾秒，中英文版各留最近一次，?log 顯示 */let KT = null; const ktPush = s => { try { s = String(s); if (s === 'tunnel start' || (!KT && s.startsWith('mg start'))) KT = { lang: /en\.html/.test(location.pathname) ? 'en' : 'zh', at: new Date().toISOString(), t0: Date.now(), steps: [] }; if (!KT) return; if (/^drive t/.test(s)) return; /* 12-26：每秒一筆的 drive 不記，前面最重要的步驟才不會被擠掉 */ if (KT.steps.length < 160 || s === 'mg exit') KT.steps.push([((Date.now() - KT.t0) / 1000).toFixed(1), s.slice(0, 60)]); /* 12-26 陳老闆截圖：原本超過 90 筆就刪最前面，隧道到第一關那段被刪光 → 改成保留前面、後面滿了就不再記 */ wr('wyKT_' + KT.lang, KT); if (s === 'mg exit') KT = null } catch (e) { } };
window.__wyBC = s => { ktPush(s); try { cur.bc.push(((Date.now() - cur.t0) / 1000).toFixed(1) + ' ' + s); if (cur.bc.length > 16) cur.bc.shift(); cur.ts = Date.now(); cur.alive = !document.hidden; wr(K, cur) } catch (e) { } };
let lastW = '';
const tick = () => { if (document.hidden) return; cur.ts = Date.now(); const w = where(); if (w !== lastW && w.startsWith('knowledge:')) cur.n++; lastW = w; cur.where = w; cur.alive = true; wr(K, cur) };
tick(); setInterval(tick, 5000);
/* 程式錯誤也記下來（只記前 80 字） */
addEventListener('error', e => { try { window.__wyBC('JSERR ' + String(e.message || '').slice(0, 80)) } catch (x) { } });
addEventListener('unhandledrejection', e => { try { window.__wyBC('REJ ' + String((e.reason && (e.reason.message || e.reason)) || '').slice(0, 80)) } catch (x) { } });
const bye = () => { cur.alive = false; cur.ts = Date.now(); wr(K, cur) };
document.addEventListener('visibilitychange', () => { if (document.hidden) bye(); else tick() });
addEventListener('pagehide', bye);

// 12-13 13:32 主線：錯誤紀錄（iPhone 上轉場、知識島沒出現，測試機重現不了）：把所有錯誤（含被 catch 後 console.error 的）存在這支手機最近 40 筆，?log 一起顯示
const EK = 'wyErrLog';
const errPush = (t) => { try { const L = rd(EK) || []; L.push([new Date().toISOString().slice(5, 19).replace('T', ' '), where(), String(t).slice(0, 300)]); while (L.length > 40) L.shift(); wr(EK, L) } catch (x) { } };
addEventListener('error', e => { errPush('ERR ' + (e.message || (e.target && (e.target.src || e.target.href)) || '') + ' @' + (e.filename || '').split('/').pop() + ':' + (e.lineno || '') + ':' + (e.colno || '')) }, true);
addEventListener('unhandledrejection', e => { const r = e.reason; errPush('REJ ' + ((r && (r.stack || r.message)) || r)) });
(() => { const ce = console.error.bind(console); console.error = (...a) => { try { errPush('CE ' + a.map(v => v && v.stack ? v.stack : (typeof v === 'object' ? JSON.stringify(v) : String(v))).join(' ')) } catch (x) { } return ce(...a) } })();
// 3. 網址加 ?log 才顯示（給陳老闆檢查用）
if (/[?&]log\b/.test(location.search)) {
  const show = () => { const hist = rd(H) || []; const d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:8px;right:8px;top:8px;z-index:99999;background:#fffaf0;color:#2D3142;border:2px solid #C9A66B;border-radius:12px;padding:10px 12px;font:13px/1.5 WYRound,sans-serif;max-height:60vh;overflow:auto;box-shadow:0 4px 14px #0005';
    const kt = ['zh', 'en'].map(k => rd('wyKT_' + k)).filter(Boolean); d.innerHTML = '<b>知識島計時（最近一次）</b><br>' + (kt.length ? kt.map(r => `${r.lang === 'en' ? '英文版' : '中文版'}｜${new Date(r.at).toLocaleString('zh-TW', { hour12: false })}<br><small style="color:#666">` + r.steps.map(x => x[0] + ' 秒　' + String(x[1]).replace(/[<>&]/g, '')).join('<br>') + '</small>').join('<br>') : '還沒有紀錄（進一次知識島再看）') + (() => { const r = rd('wyRJT'); if (!r) return ''; return '<br><br><b>重新進站「回島上」計時（最近一次）</b><br><small style="color:#666">' + new Date(r.at).toLocaleString('zh-TW', { hour12: false }) + '<br>按下時影片：' + (r.ready ? '已下載好（' + r.readyAgo + ' 秒前好的）' : '還沒下載完（已下載 ' + r.dl0 + ' 秒）') + '<br>按下後 ' + (r.play != null ? r.play + ' 秒開始播' : '沒有開始播') + (r.blobAt != null ? '<br>按下後 ' + r.blobAt + ' 秒影片才下載完' : '') + '</small>' })() + '<br><br><b>閃退紀錄（只存在這支手機）</b><br>' + (hist.length ? hist.slice().reverse().map(r => `${r.at.replace('T', ' ').slice(0, 16)}｜在 ${r.where}｜玩了 ${r.mins} 分｜知識島 ${r.scenes} 頁｜${r.dev} ${r.dpr}x` + (r.bc && r.bc.length ? '<br><small style="color:#666">' + r.bc.join('<br>') + '</small>' : '')).join('<br>') : '目前沒有閃退紀錄') + '<br><br><b>錯誤紀錄（最近 40 筆）</b><br><small style="word-break:break-all">' + ((rd(EK) || []).slice().reverse().map(r => r[0] + '｜' + r[1] + '｜' + String(r[2]).replace(/[<>&]/g, '')).join('<br>') || '目前沒有錯誤') + '</small><br><button style="margin-top:8px;padding:4px 14px">關閉</button>';
    d.querySelector('button').onclick = () => d.remove(); document.body.appendChild(d) };
  if (document.body) show(); else addEventListener('DOMContentLoaded', show);
}
