// 12-16 陳老闆定案：背景音樂（OpenTracks 授權，128k 轉檔）
// 島上白天（含傍晚）〈砂浜を目指して〉、島上晚上〈琉球踊〉、城堡 1～3F（含小遊戲）〈Happy days〉、四座館〈にちようびの大冒険〉
// 做法（動森）：依地點與時間換曲，換地方 1 秒淡出淡入；開視窗、同仁講話時自動調小；有自己聲音的地方（知識島 22 關、環球之夜、
// 3F 用印節奏、漫畫內幕、有聲影片、開場）先停，結束淡入接回；聲音鈕關閉全不播。
// 一次只播一首（串流，不整首解碼進記憶體）；走到前一個地方就先在背景下載下一首（只進瀏覽器快取，不佔播放記憶體）。
// iPhone 規定要使用者點過畫面才能出聲 → 第一次點擊（開場蓋律師函）就開通。
const SRC = { day: 'wy-bgm-day.m4a?v=892', night: 'wy-bgm-night.m4a?v=892', castle: 'wy-bgm-castle.m4a?v=892', hall: 'wy-bgm-hall.m4a?v=892' };
// 每首曲尾有淡出／靜音：在這個秒數前開始交叉接回開頭，循環聽不出斷點（依實測曲尾音量）
const LOOP = { day: { end: 89.4, x: 1.6 }, night: { end: 102.6, x: 1.2 }, castle: { end: 138.0, x: 2.2 }, hall: { end: 81.4, x: 1.4 } };
const VOL = .32, DUCK = .11, FADE = 1.0;

let AC = null, master = null, cur = null, want = null, unlocked = false, lastDuck = -1;
const pool = {};

function ac() { if (AC) return AC; try { AC = (window.__wyAC && window.__wyAC()) || new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = 0; master.connect(AC.destination) } catch (e) { AC = null } return AC } /* 12-16 跟音效共用同一個聲音通道（game-ui 的 __wyAC），iPhone 不會互相打斷 */
function ramp(g, v, s) { try { const t = AC.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(v, t + s) } catch (e) { g.gain.value = v } }

function voice(key) { // 一個 <audio>＋自己的音量節點
  const el = new Audio(); el.preload = 'auto'; el.crossOrigin = 'anonymous'; el.src = SRC[key]; el.setAttribute('playsinline', ''); el.dataset.wyBgm = '1';
  const g = AC.createGain(); g.gain.value = 0; try { AC.createMediaElementSource(el).connect(g) } catch (e) { } g.connect(master);
  return { el, g };
}
function track(key) { // 兩個聲部輪流，曲尾交叉接回開頭
  if (pool[key]) return pool[key];
  const T = { key, a: voice(key), b: null, on: null, gain: AC.createGain(), xT: 0 };
  T.gain.gain.value = 0; T.gain.connect(master); T.a.g.disconnect(); T.a.g.connect(T.gain);
  return pool[key] = T;
}
function startVoice(T, v) { v.el.currentTime = 0; v.g.gain.value = 0; const p = v.el.play(); if (p && p.catch) p.catch(() => { }); ramp(v.g, 1, .05); T.on = v }
function stopTrack(T) { ramp(T.gain, 0, FADE); setTimeout(() => { if (cur === T) return; for (const v of [T.a, T.b]) if (v) { try { v.el.pause(); v.el.removeAttribute('src'); v.el.load() } catch (e) { } } delete pool[T.key] }, FADE * 1000 + 80) }

function loopTick() {
  if (!cur || !cur.on) return; const L = LOOP[cur.key], v = cur.on, t = v.el.currentTime;
  if (t >= L.end - L.x && performance.now() - cur.xT > 4000) { // 交叉接回開頭
    cur.xT = performance.now(); if (!cur.b) { cur.b = voice(cur.key); cur.b.g.disconnect(); cur.b.g.connect(cur.gain) }
    const nx = v === cur.a ? cur.b : cur.a; nx.el.currentTime = 0; nx.g.gain.value = 0; const p = nx.el.play(); if (p && p.catch) p.catch(() => { });
    ramp(nx.g, 1, L.x); ramp(v.g, 0, L.x); setTimeout(() => { try { v.el.pause() } catch (e) { } }, L.x * 1000 + 100); cur.on = nx;
  }
}

const vis = el => { if (!el) return false; const r = el.getClientRects(); if (!r.length) return false; const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > .05 };
const media = new Set();
try { const P = HTMLMediaElement.prototype, op = P.play; P.play = function () { if (!this.dataset || !this.dataset.wyBgm) media.add(this); return op.apply(this, arguments) } } catch (e) { }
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
  return ph === 'night' ? 'night' : 'day';
}
const NEXT = { day: ['castle', 'hall'], night: ['castle', 'hall'], castle: ['day', 'night'], hall: ['day', 'night'] };
const pre = new Set();
function warm(k) { try { if (AC && !pool[k]) { const T = track(k); T.a.el.load() } } catch (e) { } } /* 12-16 換場景晚 2 秒才有音樂：下一首只進快取，切換時才建播放器、從零開始緩衝 → 改為先把下一首的播放器建好、緩衝好，切換立刻出聲 */
function prefetch(key) { for (const k of (NEXT[key] || [])) { warm(k); if (k === 'day' || k === 'night') { let ph = 'day'; try { ph = window.__wyPhaseNow() } catch (e) { } if ((ph === 'night') !== (k === 'night')) continue } if (pre.has(k)) continue; pre.add(k); setTimeout(() => { try { fetch(SRC[k], { cache: 'force-cache' }).then(r => r.blob()).catch(() => pre.delete(k)) } catch (e) { } }, 3000) } }

function soundOn() { try { return localStorage.getItem('wy-sound') !== 'off' } catch (e) { return true } }
function tick() {
  if (!AC || !unlocked) return;
  const on = soundOn(), p = on ? place() : null, own = p && ownSound();
  want = own ? null : p;
  if (want && (!cur || cur.key !== want)) { if (cur) stopTrack(cur); cur = track(want); startVoice(cur, cur.a); ramp(cur.gain, 1, .12); prefetch(want) }
  else if (!want && cur) { stopTrack(cur); cur = null }
  const d = want && ducked() ? 1 : 0; const tv = want ? (d ? DUCK : VOL) : 0;
  if (d !== lastDuck || Math.abs(master.gain.value - tv) > .02) { lastDuck = d; ramp(master, tv, d ? .35 : .6) }
  loopTick();
}
function unlock() { if (!ac()) return; try { if (AC.state !== 'running') AC.resume() } catch (e) { } unlocked = true; warm('castle'); try { const ph = window.__wyPhaseNow ? window.__wyPhaseNow() : 'day'; warm(ph === 'night' ? 'night' : 'day') } catch (e) { } if (cur && cur.on && cur.on.el.paused) { const p = cur.on.el.play(); if (p && p.catch) p.catch(() => { }) } }
export function setupBgm() { try { if (localStorage.getItem('wyNoBgm') === '1') { window.__wyBgmState = () => ({ off: 'wyNoBgm' }); return } } catch (e) { } /* 12-17 查聲音用：開過 /audiotest?nobgm 的手機不播背景音樂（比較音效是否因此恢復） */
  if (window.__wyBgm) return; window.__wyBgm = 1;
  for (const ev of ['pointerdown', 'touchend', 'keydown']) addEventListener(ev, unlock, { capture: true, passive: true });
  setInterval(tick, 250);
  /* 選角畫面等使用者操作時網路是空的 → 先把一進遊戲就會聽到的城堡那首下載進快取，進城堡不用等 */
  const pc = setInterval(() => { const c = document.getElementById('creator'); if (c && !c.classList.contains('finished') && getComputedStyle(c).display !== 'none') { clearInterval(pc); if (!pre.has('castle')) { pre.add('castle'); setTimeout(() => { try { fetch(SRC.castle, { cache: 'force-cache' }).then(r => r.blob()).catch(() => pre.delete('castle')) } catch (e) { } }, 4000) } } }, 1000);
  document.addEventListener('visibilitychange', () => { if (!AC) return; try { if (!document.hidden) AC.resume() } catch (e) { } }); /* 共用通道：切到背景不再由音樂這邊暫停整個通道（會把音效一起停掉），回前景時喚醒 */
  window.__wyBgmState = () => ({ why: (() => { try { const r = []; if (!soundOn()) r.push('soundOff'); const p = place(); r.push('place:' + p); if (window.__wyMagicOn) r.push('magic'); if (window.__wyGlobeRun === 1) r.push('globe'); for (const m of media) if (!m.paused && !m.muted && m.volume > 0) r.push('media:' + (m.id || m.src || '').toString().slice(-30)); if (vis(document.getElementById('rh'))) r.push('rh'); return r.join(',') } catch (e) { return e.message } })(),  unlocked, want, cur: cur && cur.key, t: cur && cur.on ? +cur.on.el.currentTime.toFixed(2) : null, gain: master ? +master.gain.value.toFixed(2) : null, ctx: AC && AC.state, ready: cur && cur.on ? cur.on.el.readyState : null });
}
