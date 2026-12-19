// 12-16 陳老闆定案：背景音樂（OpenTracks 授權，128k 轉檔）
// 島上白天（含傍晚）〈砂浜を目指して〉、島上晚上〈琉球踊〉、城堡 1～3F（含小遊戲）〈Happy days〉、四座館〈にちようびの大冒険〉
// 做法（動森）：依地點與時間換曲，換地方 1 秒淡出淡入；開視窗、同仁講話時自動調小；有自己聲音的地方（知識島 22 關、環球之夜、
// 3F 用印節奏、漫畫內幕、有聲影片、開場）先停，結束淡入接回；聲音鈕關閉全不播。
// 一次只播一首（12-17 起切成 10 秒一段串流，在網頁音效通道播，見下方說明）；走到前一個地方就先在背景下載下一首（只進瀏覽器快取，不解開、不佔記憶體）。
// iPhone 規定要使用者點過畫面才能出聲 → 第一次點擊（開場蓋律師函）就開通。
/* 12-17 10:3x 陳老闆（開著背景音樂時全站沒聲音；?nobgm 關掉音樂後 YES WE DO、叮都有聲）：根因＝背景音樂用 <audio> 播放器再接進網頁音效通道（createMediaElementSource），
   iPhone 上播放器一播就把整條網頁音效通道卡住，音效、講話聲全部沒聲，切到別的 App 時才一次冒出來。
   改法（跟大型遊戲一樣的串流）：背景音樂不再用播放器，每首切成 10 秒一段（單聲道 24kHz，每段約 80KB），直接在同一條網頁音效通道一段接一段播；
   同時只解開「正在播＋下一段」，播完就丟，記憶體固定約 2MB；段與段之間 0.08 秒交叉接，聽不出接縫 */
const SEG = 10, PRE = .1, XF = .08, RATE = 24000;
const NSEG = { day: 9, night: 11, castle: 14, hall: 9 , xmasday: 16, xmasnight: 13, cnyday: 12, cnynight: 13, valday: 11, valnight: 15, qixiday: 13, qixinight: 18 };
const url = (k, i) => 'wy-bgm-' + k + '-' + i + '.m4a?v=898';
// 每首曲尾有淡出／靜音：在這個秒數前開始交叉接回開頭，循環聽不出斷點（依實測曲尾音量）
const LOOP = { day: { end: 89.4, x: 1.6 }, night: { end: 102.6, x: 1.2 }, castle: { end: 138.0, x: 2.2 }, hall: { end: 81.4, x: 1.4 } , xmasday: { end: 156.2, x: 1.4 }, xmasnight: { end: 125.8, x: 1.5 }, cnyday: { end: 113.0, x: 1.6 }, cnynight: { end: 120.2, x: 1.2 }, valday: { end: 101.6, x: 1.4 }, valnight: { end: 141.0, x: 1.4 }, qixiday: { end: 124.4, x: 1.2 }, qixinight: { end: 178.3, x: 1.8 } };
/* 12-20 陳老闆：節日音樂（12-17 定案）——只在節日期間把島上白天／晚上換成節日曲，台北時間判斷；其他時間照原本 4 首。
   聖誕節 12/20～12/26（每年固定）；春節＝小年夜到開工前一天，每年照人事總處辦公日曆查表（2027：2/4～2/10）；情人節 2/11～2/14（12-20 04:32 改）；七夕前 7 天到七夕當天（12-20 04:32 改；農曆，每年查表，2027：8/1～8/8）。端午、中秋不換。檔案還沒到的節日不換（NSEG 沒有就照原曲）。測試：網址加 ?bgmfest=xmas */
function fest() {
  try { const q = /[?&]bgmfest=(\w+)/.exec(location.search); if (q) return q[1] } catch (e) { }
  const d = new Date(Date.now() + 8 * 3600e3), m = d.getUTCMonth() + 1, day = d.getUTCDate();
  if (m === 12 && day >= 20 && day <= 26) return 'xmas';
  const y = d.getUTCFullYear(), md = m * 100 + day;
  const CNY = { 2027: [204, 210] }, c = CNY[y]; if (c && md >= c[0] && md <= c[1]) return 'cny'; /* 春節優先（若與情人節重疊） */
  if (m === 2 && day >= 11 && day <= 14) return 'val';
  const QIXI = { 2027: [801, 808] }, q = QIXI[y]; if (q && md >= q[0] && md <= q[1]) return 'qixi';
  return '';
}
function isleKey(night) { const f = fest(), k = night ? 'night' : 'day'; return (f && NSEG[f + k]) ? f + k : k }
const VOL = .32, DUCK = .11, FADE = 1.0, AHEAD = 4;

let AC = null, master = null, cur = null, want = null, unlocked = false, lastDuck = -1, segMB = 0;

function ac() { if (AC && AC.state !== 'closed') return AC; if (AC) { AC = null; master = null; cur = null } try { AC = (window.__wyAC && window.__wyAC()) || new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = 0; master.connect(AC.destination) } catch (e) { AC = null } return AC } /* 12-16 跟音效共用同一個聲音通道（game-ui 的 __wyAC） */
function ramp(g, v, s) { try { const t = AC.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(v, t + s) } catch (e) { g.gain.value = v } }

function decode(ab) { /* 用 24kHz 的離線通道解碼：解出來就是 24kHz */
  return new Promise((ok, no) => { let D; try { const O = window.OfflineAudioContext || window.webkitOfflineAudioContext; D = O ? new O(1, 1, RATE) : AC } catch (e) { D = AC }
    try { const p = D.decodeAudioData(ab, ok, no); if (p && p.then) p.then(ok, no) } catch (e) { try { AC.decodeAudioData(ab, ok, no) } catch (e2) { no(e2) } } });
}
function seg(k, i) { return fetch(url(k, i)).then(r => r.arrayBuffer()).then(decode) }

/* 一輪＝從頭播到曲尾；每輪有自己的音量節點，曲尾跟下一輪交叉 */
function newRound(T, at, fadeIn) {
  const R = { t0: at, g: AC.createGain(), next: 0, live: new Set(), done: false, xd: false };
  R.g.gain.setValueAtTime(fadeIn ? 0 : 1, AC.currentTime); if (fadeIn) { R.g.gain.setValueAtTime(0, at); R.g.gain.linearRampToValueAtTime(1, at + fadeIn) } R.g.connect(T.gain); T.rounds.push(R); return R;
}
function pump(T) { /* 把接下來 AHEAD 秒內要播的段先下載、解開、排好時間 */
  if (T.dead) return; const now = AC.currentTime, L = LOOP[T.key], n = NSEG[T.key];
  for (const R of T.rounds) {
    if (R.done) continue;
    while (R.next < n && R.t0 + R.next * SEG < now + AHEAD && !R.busy) {
      const i = R.next; R.busy = true;
      seg(T.key, i).then(b => { R.busy = false; if (T.dead || R.done) return; R.next = i + 1;
        const at = R.t0 + i * SEG, off = i ? PRE : 0, endPos = Math.min(SEG + (i < n - 1 ? XF : 0), L.end - i * SEG);
        if (endPos <= 0) return; const s = AC.createBufferSource(); s.buffer = b; const g = AC.createGain(); s.connect(g); g.connect(R.g);
        const st = Math.max(at, AC.currentTime), skip = st - at; /* 下載晚到：從該在的位置接上，不整段往後拖 */
        if (i) { g.gain.setValueAtTime(0, st); g.gain.linearRampToValueAtTime(1, st + XF) } else g.gain.value = 1;
        const stop = at + endPos; if (i < n - 1) { g.gain.setValueAtTime(1, Math.max(st + XF, stop - XF)); g.gain.linearRampToValueAtTime(0, stop) }
        if (stop - st > .02) { s.start(st, off + skip); s.stop(stop + .02) }
        segMB += b.length * 4 / 1048576; R.live.add(s);
        s.onended = () => { R.live.delete(s); segMB -= b.length * 4 / 1048576; try { s.disconnect(); g.disconnect() } catch (e) { } s.buffer = null };
        pump(T) }).catch(() => { R.busy = false; setTimeout(() => pump(T), 1500) });
      break;
    }
    /* 曲尾：提前 L.x 秒開下一輪交叉接回開頭 */
    if (!R.xd && now + AHEAD >= R.t0 + L.end - L.x) { R.xd = true; const at = R.t0 + L.end - L.x; R.g.gain.setValueAtTime(1, at); R.g.gain.linearRampToValueAtTime(0, at + L.x); newRound(T, at, L.x); setTimeout(() => { R.done = true; try { R.g.disconnect() } catch (e) { } T.rounds = T.rounds.filter(x => x !== R) }, Math.max(0, (at + L.x - AC.currentTime) * 1000) + 400) }
  }
}
function startTrack(key) {
  const T = { key, rounds: [], gain: AC.createGain(), dead: false };
  T.gain.gain.value = 0; T.gain.connect(master);
  newRound(T, AC.currentTime + .15, 0); ramp(T.gain, 1, .6); pump(T);
  return T;
}
function stopTrack(T) { T.dead = true; ramp(T.gain, 0, FADE); setTimeout(() => { for (const R of T.rounds) { R.done = true; for (const s of R.live) { try { s.stop() } catch (e) { } } try { R.g.disconnect() } catch (e) { } } try { T.gain.disconnect() } catch (e) { } }, FADE * 1000 + 80) }
function loopTick() { if (cur) pump(cur) }

const vis = el => { if (!el) return false; const r = el.getClientRects(); if (!r.length) return false; const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > .05 };
const media = new Set();
try { const P = HTMLMediaElement.prototype, op = P.play; P.play = function () { media.add(this); return op.apply(this, arguments) } } catch (e) { }
function ownSound() { // 有自己聲音的地方：音樂先停
  if (window.__wyMagicOn) return true; // 知識島 22 關
  if (window.__wyGlobeRun === 1) return true; // 企業島環球之夜
  for (const m of media) { if (!m.isConnected && m.paused) { media.delete(m); continue } if (!m.paused && !m.muted && m.volume > 0) return true }
  if (vis(document.getElementById('rh'))) return true; // 3F 用印節奏
  for (const f of document.querySelectorAll('iframe')) if (/wy-comic/.test(f.src || '') && vis(f)) return true; // 2F 漫畫內幕
  return false;
}
function ducked() { // 開視窗、同仁講話：調小
  for (const el of document.querySelectorAll('[data-wy-letter="1"],iframe,.wyGHCloud,.wyCHCloud')) if (vis(el)) return true;
  return false;
}
function place() {
  if (document.hidden) return null; // 切到背景：音樂停（不再暫停整個共用通道）
  const c = document.getElementById('creator'); if (!c || !c.classList.contains('finished')) return null; // 開場、選角不放
  if (document.getElementById('wyOp')) return null;
  const g = window.__wyGame; if (!g) return null;
  if (g.inside && g.inside()) { const r = g.room && g.room(); return (r >= 1 && r <= 4) ? 'hall' : 'castle' }
  let ph = 'day'; try { ph = window.__wyPhaseNow ? window.__wyPhaseNow() : 'day' } catch (e) { }
  return isleKey(ph === 'night');
}
const NEXT = { day: ['castle', 'hall'], night: ['castle', 'hall'], castle: ['day', 'night'], hall: ['day', 'night'] };
const isIsle = k => /(day|night)$/.test(k);
const pre = new Set();
function prefetch(key) { for (const k0 of (NEXT[isIsle(key) ? (/night$/.test(key) ? 'night' : 'day') : key] || [])) { let k = k0; if (k === 'day' || k === 'night') { let ph = 'day'; try { ph = window.__wyPhaseNow() } catch (e) { } if ((ph === 'night') !== (k === 'night')) continue; k = isleKey(k === 'night') } if (pre.has(k)) continue; pre.add(k); setTimeout(() => { try { fetch(url(k, 0), { cache: 'force-cache' }).then(r => r.blob()).catch(() => pre.delete(k)) } catch (e) { } }, 3000) } } /* 下一首只先下載進快取（不解開、不佔記憶體），換地方時才解開 */

function soundOn() { try { return localStorage.getItem('wy-sound') !== 'off' } catch (e) { return true } }
function tick() {
  if (AC && AC.state === 'closed') ac(); /* 12-17 15:4x：聲音通道被換新（切 App 回來叫不醒）→ 接到新通道重新播 */
  if (!AC || !unlocked) return;
  const on = soundOn(), p = on ? place() : null, own = p && ownSound();
  want = own ? null : p; { const ow = own ? (window.__wyMagicOn ? 'magic' : window.__wyGlobeRun === 1 ? 'globe' : (() => { for (const m of media) if (!m.paused && !m.muted && m.volume > 0) return 'media:' + String(m.id || m.currentSrc || m.src || '').split('/').pop().slice(0, 24); return 'rh/comic' })()) : ''; if (ow !== lastOwn) { if (ow) blog('暫停:' + ow); else if (lastOwn) blog('恢復'); lastOwn = ow } }
  if (want && (!cur || cur.key !== want)) { if (cur) stopTrack(cur); cur = startTrack(want); prefetch(want) }
  else if (!want && cur) { stopTrack(cur); cur = null }
  const d = want && ducked() ? 1 : 0; const tv = want ? (d ? DUCK : VOL) : 0;
  if (d !== lastDuck || Math.abs(master.gain.value - tv) > .02) { lastDuck = d; ramp(master, tv, d ? .35 : .6) }
  loopTick(); dog();
}
/* 12-17 14:1x 陳老闆（音樂一下有一下沒有，要一勞永逸）：看門狗——每 0.25 秒檢查「應該在播的音樂，實際上有沒有一段正在播或排好要播」；
   連續 2 秒都沒有（段落下載卡住、解碼失敗、通道被 iPhone 停住後時間對不上等，不管什麼原因）→ 從現在該播的段落重新接上；
   通道被停住就喚醒。每次出事記下時間與原因（/audiotest 那行字的「樂:」看得到），不佔記憶體（只留最後 6 筆） */
const LOG = window.__wyBgmLog = [];
function blog(m) { try { const d = new Date(); LOG.push(d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0') + ' ' + m); if (LOG.length > 6) LOG.shift() } catch (e) { } }
let dogBad = 0, lastOwn = '', lastState = '';
function dog() {
  try {
    const st = AC.state; if (st !== lastState) { if (lastState) blog('通道' + st); lastState = st }
    if (want && st !== 'running') { try { AC.resume() } catch (e) { } }
    if (!want || !cur || cur.key !== want || st !== 'running') { dogBad = 0; return }
    const now = AC.currentTime; let ok = false;
    for (const R of cur.rounds) { if (R.done) continue; if (R.live.size || R.busy) { ok = true; break } if (R.t0 > now - .5) { ok = true; break } }
    if (ok) { dogBad = 0; return }
    if (++dogBad < 8) return; dogBad = 0;
    const R0 = cur.rounds[cur.rounds.length - 1], L = LOOP[cur.key]; let el = R0 ? (now - R0.t0) : 0; if (!(el >= 0) || el >= L.end - L.x) el = 0;
    blog('接回' + cur.key + '@' + Math.floor(el)); const key = cur.key; stopTrack(cur); cur = startTrackAt(key, el);
  } catch (e) { }
}
function startTrackAt(key, el) { /* 從第 el 秒所在的段落接上（不從頭） */
  const T = { key, rounds: [], gain: AC.createGain(), dead: false }; T.gain.gain.value = 0; T.gain.connect(master);
  const i = Math.max(0, Math.floor(el / SEG)); const R = newRound(T, AC.currentTime + .15 - i * SEG, 0); R.next = i; ramp(T.gain, 1, .6); pump(T); return T;
}
function unlock() { if (!ac()) return; try { if (AC.state !== 'running') AC.resume() } catch (e) { } unlocked = true }
export function setupBgm() { try { if (localStorage.getItem('wyNoBgm') === '1') { window.__wyBgmState = () => ({ off: 'wyNoBgm' }); return } } catch (e) { } /* 12-17 查聲音用：開過 /audiotest?nobgm 的手機不播背景音樂（比較音效是否因此恢復） */
  if (window.__wyBgm) return; window.__wyBgm = 1;
  for (const ev of ['pointerdown', 'touchend', 'keydown']) addEventListener(ev, unlock, { capture: true, passive: true });
  setInterval(tick, 250);
  /* 選角畫面等使用者操作時網路是空的 → 先把一進遊戲就會聽到的城堡那首下載進快取，進城堡不用等 */
  const pc = setInterval(() => { const c = document.getElementById('creator'); if (c && !c.classList.contains('finished') && getComputedStyle(c).display !== 'none') { clearInterval(pc); if (!pre.has('castle')) { pre.add('castle'); setTimeout(() => { try { fetch(url('castle', 0), { cache: 'force-cache' }).then(r => r.blob()).catch(() => pre.delete('castle')) } catch (e) { } }, 4000) } } }, 1000);
  document.addEventListener('visibilitychange', () => { if (!AC) return; try { if (!document.hidden) AC.resume() } catch (e) { } }); /* 共用通道：切到背景不再由音樂這邊暫停整個通道（會把音效一起停掉），回前景時喚醒 */
  window.__wyBgmState = () => ({ why: (() => { try { const r = []; if (!soundOn()) r.push('soundOff'); const p = place(); r.push('place:' + p); if (window.__wyMagicOn) r.push('magic'); if (window.__wyGlobeRun === 1) r.push('globe'); for (const m of media) if (!m.paused && !m.muted && m.volume > 0) r.push('media:' + (m.id || m.src || '').toString().slice(-30)); if (vis(document.getElementById('rh'))) r.push('rh'); return r.join(',') } catch (e) { return e.message } })(),  unlocked, want, cur: cur && cur.key, t: cur && cur.rounds[0] ? +(AC.currentTime - cur.rounds[cur.rounds.length - 1].t0).toFixed(2) : null, gain: master ? +master.gain.value.toFixed(2) : null, ctx: AC && AC.state, mb: +segMB.toFixed(2) });
}
