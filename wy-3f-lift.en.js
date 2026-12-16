// 3F 健身房「The Weight of Expertise」：照箭頭方向快速滑動，Attorney Pochun Lin舉起槓鈴；每舉一次加一片寫著資歷的槓片（15 秒）
// 全站唯一的「滑動方向」玩法；不打分數，只給稱號＋Best（kg）；德威陽框＋分享卡
// 用法：import {openLift} from './wy-3f-lift.en.js';
const LINE = 'LINE @wylaw | weiandyang.com';
const LOGO = './office-logo-512.png', LIN = './full-wyF.png';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pickI = (n, last) => { let i; do { i = Math.floor(Math.random() * n) } while (i === last && n > 1); return i };
let ac = null;
function au() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac } catch (e) { return null } }
function note(f, t = 0, d = .12, v = .05, type = 'triangle') { const a = au(); if (!a) return; const o = a.createOscillator(), g = a.createGain(), n = a.currentTime + t; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .01); g.gain.exponentialRampToValueAtTime(.0005, n + d); o.connect(g).connect(a.destination); o.start(n); o.stop(n + d + .05) }

const PLATES = [['Taiwan & US Attorney', '#1f3b57'], ['Former Listed Co. GC', '#7a1f2b'], ['Chinese, English, Japanese', '#5277CC'], ['Pro Bono Attorney', '#b0782a'], ['Government Advisor', '#3a3f8a'], ['US LL.M.', '#5a2d6e'], ['Corporate Law Lecturer', '#2b5f7a'], ['Working Around the Clock', '#8a3d10']];
const PLATE_INFO = { 'Taiwan & US Attorney': 'Admitted in Taiwan and New York', 'Former Listed Co. GC': 'Former General Counsel of a listed company', 'Chinese, English, Japanese': 'Works in Chinese, English and Japanese', 'Pro Bono Attorney': '2026 Taipei Bar Association pro bono attorney', 'Government Advisor': 'Advisor to government agencies and unions', 'US LL.M.': 'Master’s in US law and management accounting', 'Corporate Law Lecturer': 'Lecturer for companies and training centers', 'Working Around the Clock': 'Covering Taipei and New York time zones' };
const CHEER = [['Professor Dream', 'Another plate!'], ['Prince Hamlet', 'What a heavy résumé!'], ['Captain Payday', 'Every one of these is real!'], ['Professor Dream', 'The barbell can barely hold it!'], ['Prince Hamlet', 'The weight of expertise!'], ['Captain Payday', 'I’ll cover the plate budget!']];
const HELP = [
  'Wei & Yang reviews English contracts and cross-border deal documents, flagging risks clause by clause. Attorney Pochun Lin is admitted in Taiwan and New York.',
  'Wei & Yang reviews corporate contracts and governance documents with a business eye. Attorney Pochun Lin is a former General Counsel of a listed company.',
  'Wei & Yang handles cross-border matters in Chinese, English and Japanese, so nothing is lost in translation. Attorney Pochun Lin has worked at a US law firm.',
  'Wei & Yang appears in civil and family hearings and presents every claim in full. Attorney Pochun Lin was named a 2026 Taipei Bar Association pro bono attorney.',
  'Wei & Yang serves as legal advisor to government agencies and unions. Attorney Pochun Lin brings deep advisory experience.',
  'Wei & Yang designs employment, shareholder and contract frameworks. As a former listed-company GC, Attorney Pochun Lin knows what companies need.',
  'Wei & Yang attends police questioning and investigations with you and checks every line of the record. Attorney Pochun Lin handles criminal cases with close attention to procedure.',
  'Wei & Yang schedules video calls around US time zones and responds promptly to international clients. Attorney Pochun Lin is licensed in Taiwan and the US.'
];
let lastH = -1;
const ROT = { U: 0, R: 90, D: 180, L: 270 };
const arw = d => `<svg viewBox="0 0 24 24" width="24" height="24" style="transform:rotate(${ROT[d]}deg)"><path d="M12 3 L21 13 H15.5 V21 H8.5 V13 H3 Z" fill="currentColor"/></svg>`;
const LIMIT = 15, KEY = 'wy3LiftBest';

const CSS = `
#wy3L{position:fixed;inset:0;z-index:134;display:none;align-items:center;justify-content:center;padding:10px;background:radial-gradient(circle at 50% 30%,#5277CCdd,#16244Af0);font-family:WYRound,system-ui,'Noto Sans TC',sans-serif;-webkit-user-select:none;user-select:none;touch-action:none}
#wy3L .c{position:relative;width:min(97vw,440px);margin-top:56px;background:#fff;border:3px solid #d9b25f;border-radius:22px;box-shadow:0 0 0 6px #f3d48c55,0 20px 60px #0009;box-sizing:border-box;max-height:calc(100vh - 70px);overflow:auto}
#wy3L .br{display:flex;align-items:center;gap:9px;padding:7px 10px;border-bottom:1px solid #ecd3a8}
#wy3L .br img{width:32px;height:32px;object-fit:contain;border:2px solid #d3aa67;border-radius:9px}
#wy3L .br div{flex:1;min-width:0;padding-right:84px}#wy3L .br b{display:block;font-size:15.5px;color:#1F2E5C}#wy3L .br small{font-size:10px;color:#a07d45}
#wy3L .peek{position:fixed;width:108px;height:108px;object-fit:contain;z-index:5;transform-origin:50% 95%;filter:drop-shadow(0 4px 6px #0005);transition:transform .3s;pointer-events:none}
#wy3L .peek.nod{animation:lNod .45s ease}#wy3L .peek.shake{animation:lShake .4s ease}#wy3L .peek.yay{animation:lYay .8s ease 2}
@keyframes lNod{40%{transform:translateY(-12px)}}@keyframes lShake{25%{transform:rotate(-10deg)}75%{transform:rotate(10deg)}}@keyframes lYay{30%{transform:translateY(-20px) rotate(-8deg)}60%{transform:translateY(0) rotate(8deg)}}
#wy3L .x{position:fixed;border:0;background:#e9f3ee;color:#3E5FAE;font-size:20px;width:34px;height:34px;border-radius:10px;font-weight:700;box-shadow:0 2px 6px #0004;z-index:6}
#wy3L .bd{padding:8px 11px 11px}
#wy3L h3{margin:2px 0 6px;text-align:center;font:900 24px WYRound,'Noto Serif TC','Songti TC',serif;color:#3E5FAE}
#wy3L .say{background:#eef7f2;border:2px solid #9fd2b9;border-radius:14px;padding:7px 11px;font-size:16px;font-weight:700;color:#17402f;line-height:1.45;margin:8px 0 0;min-height:46px;box-sizing:border-box}
#wy3L .say b{display:block;font-size:12.5px;color:#5277CC}
#wy3L .say.pop{animation:lPop .35s cubic-bezier(.3,1.5,.5,1)}@keyframes lPop{0%{transform:scale(.9);opacity:.3}100%{transform:none;opacity:1}}
#wy3L .wy{margin-top:9px;background:#FDE3C8;border:2px solid #E9B98A;border-left:6px solid #C6A25D;border-radius:12px;padding:10px 12px;color:#5A3216;font-weight:700;font-size:15.5px;line-height:1.5}
#wy3L .wy>b{display:block;font-size:19px;font-weight:900;margin-bottom:3px;color:#8A3D10}
#wy3L .wy:after{content:"${LINE}";display:block;margin-top:4px;padding-top:4px;border-top:1px dashed currentColor;font-size:15px;font-weight:800;color:#8A3D10}
#wy3L .big{width:100%;padding:13px;border-radius:14px;border:2px solid #c6a25d;background:#5277CC;color:#fff3d6;font-size:20px;font-weight:900;box-shadow:0 4px 0 #c6a25d;margin-top:8px}
#wy3L .row3{display:flex;gap:8px;margin-top:8px}#wy3L .row3 button{flex:1;padding:11px 6px;border-radius:12px;font-weight:900;font-size:15.5px;border:1.5px solid #c6a25d;background:#fff;color:#3E5FAE}
#wy3L .end{text-align:center;background:linear-gradient(#fff8e1,#fff);border:2px solid #f0c95a;border-radius:14px;padding:8px 10px}
#wy3L .end b{display:block;font:900 26px WYRound,'Noto Serif TC',serif;color:#b0782a;margin-bottom:2px}
#wy3L .end p{margin:0;font-size:15.5px;line-height:1.55;color:#3a3a2c;font-weight:700}
#wy3L .rec{display:inline-block;margin-top:5px;padding:3px 12px;border-radius:999px;background:#e0503f;color:#fff;font:900 15px WYRound,system-ui;animation:lPop .5s cubic-bezier(.3,1.6,.5,1)}
#wy3L .start{text-align:center;padding:6px 4px}#wy3L .start p{font-size:16.5px;font-weight:700;color:#2c4a3e;line-height:1.6;margin:6px 0}
#wy3L .demo{display:flex;justify-content:center;gap:8px;margin:6px 0}#wy3L .demo i{width:40px;height:40px;border-radius:10px;background:#1f3b57;color:#f6dc9a;font:900 26px WYRound,system-ui;font-style:normal;display:flex;align-items:center;justify-content:center;border:2px solid #e0b64e}

#wy3L .gym{position:relative;height:400px;border-radius:16px;overflow:hidden;border:3px solid #c9963c;background:linear-gradient(#e9eef2 0 64%,#b98a5c 64% 100%);touch-action:none;cursor:grab}
#wy3L .gym:before{content:"";position:absolute;left:8%;right:8%;top:70px;height:150px;border-radius:8px;background:linear-gradient(120deg,#ffffff88,#cfd9e388 40%,#ffffff55);border:4px solid #c9963c55}
#wy3L .gym .floor{position:absolute;left:0;right:0;bottom:0;height:36%;background:repeating-linear-gradient(90deg,#b98a5c 0 46px,#a97a4e 46px 48px)}
#wy3L .mat{position:absolute;left:50%;bottom:22px;width:240px;height:30px;margin-left:-120px;border-radius:50%;background:#1F2E5C55}
#wy3L .plate{position:absolute;left:50%;top:10px;transform:translateX(-50%);height:52px;padding:0 10px;min-width:200px;box-sizing:border-box;white-space:nowrap;border-radius:12px;background:linear-gradient(#fff3c8,#e0b64e 55%,#c9963c);border:2px solid #8a5a14;box-shadow:0 3px 0 #0003,inset 0 1px 0 #fff;z-index:20;display:flex;align-items:center;justify-content:center;gap:6px;pointer-events:none}
#wy3L .plate.gold{background:linear-gradient(#fff,#ffe48a 50%,#f3c64f);box-shadow:0 0 22px #f3c64f,0 3px 0 #0003}
#wy3L .plate i{width:38px;height:38px;border-radius:9px;background:#1f3b57;color:#f6dc9a;font:900 26px WYRound,system-ui;font-style:normal;display:flex;align-items:center;justify-content:center;transition:transform .12s,background .12s}
#wy3L .plate i.ok{background:#5277CC;color:#fff;transform:scale(.88)}
#wy3L .plate i.cur{box-shadow:0 0 0 3px #fff,0 0 10px #f3c64f}
#wy3L .plate.bad{animation:bad .35s ease}@keyframes bad{25%{transform:translateX(calc(-50% - 8px))}75%{transform:translateX(calc(-50% + 8px))}}
#wy3L .tm{position:absolute;left:12px;top:70px;font:900 18px WYRound,system-ui;color:#5a3a10;z-index:6}
#wy3L .kg{position:absolute;right:12px;top:70px;font:900 16px WYRound,'Noto Serif TC',serif;color:#1F2E5C;z-index:6;background:#fffc;padding:2px 8px;border-radius:8px;border:2px solid #e0b64e}
#wy3L .lin{position:absolute;left:50%;bottom:22px;width:150px;height:150px;margin-left:-75px;object-fit:contain;z-index:3;transform-origin:50% 100%;transition:transform .2s}
#wy3L .lin.strain{animation:strain .2s linear infinite}@keyframes strain{50%{transform:translateX(2px)}}
#wy3L .lin.wob{animation:wob .4s ease}@keyframes wob{25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}
#wy3L .bb{position:absolute;left:50%;bottom:84px;width:0;height:0;z-index:4;transition:transform .32s cubic-bezier(.3,1.3,.5,1)}
#wy3L .bb.up{transform:translateY(-118px)}
#wy3L .bb .bar{position:absolute;left:-172px;width:344px;top:-5px;height:10px;border-radius:5px;background:linear-gradient(#f4f4f4,#8b8f96);box-shadow:0 2px 0 #0003}
#wy3L .bb .pl{position:absolute;top:-52px;width:15px;height:104px;border-radius:6px;border:2px solid #0004;box-sizing:border-box;color:#fff3d6;writing-mode:vertical-rl;font:900 10.5px/1 WYRound,'Noto Serif TC',serif;display:flex;align-items:center;justify-content:center;letter-spacing:-.5px;box-shadow:inset 0 0 0 2px #fff3;animation:plIn .35s cubic-bezier(.3,1.6,.5,1)}
#wy3L .bb .pl.g{background:linear-gradient(#fff3c8,#d9a84e)!important;color:#5a3a10;box-shadow:0 0 12px #f3c64f}
@keyframes plIn{0%{transform:scale(.2) translateY(-60px);opacity:0}100%{transform:none;opacity:1}}
#wy3L .boom{position:absolute;left:50%;bottom:190px;z-index:8;transform:translateX(-50%);font:900 34px WYRound,'Noto Serif TC',serif;color:#d2443f;text-shadow:0 2px 0 #fff,0 0 12px #fff;pointer-events:none;white-space:nowrap;animation:bm .8s ease forwards}
@keyframes bm{0%{opacity:0;transform:translateX(-50%) scale(.4)}25%{opacity:1;transform:translateX(-50%) scale(1.2)}80%{opacity:1}100%{opacity:0;transform:translateX(-50%) translateY(-40px)}}
#wy3L .gym.shk{animation:shk .25s linear}@keyframes shk{25%{transform:translateY(4px)}75%{transform:translateY(-3px)}}
#wy3L .spk{position:absolute;width:10px;height:10px;border-radius:50%;background:#ffe48a;box-shadow:0 0 8px #f3c64f;z-index:7;pointer-events:none;animation:spk .7s ease-out forwards}
@keyframes spk{to{transform:translate(var(--dx),var(--dy)) scale(.3);opacity:0}}
#wy3L .bub{position:absolute;right:10px;top:150px;max-width:126px;padding:6px 9px;border-radius:12px;background:#fff;border:2px solid #9fd2b9;font:900 14px/1.4 WYRound,system-ui;color:#17402f;z-index:9;animation:lPop .35s cubic-bezier(.3,1.5,.5,1)}
#wy3L .bub small{display:block;font:800 11px WYRound,system-ui;color:#5277CC}
#wy3L .tbar{position:absolute;left:12px;right:12px;bottom:8px;height:8px;border-radius:5px;background:#fff5;overflow:hidden;z-index:20}#wy3L .tbar u{display:block;height:100%;background:linear-gradient(90deg,#f3c64f,#e8913a);width:100%}
#wy3L .hint{position:absolute;left:0;right:0;top:104px;text-align:center;font:900 16px WYRound,system-ui;color:#1F2E5C;z-index:6;pointer-events:none}
#wy3L .plate i.cur{animation:cur .8s ease-in-out infinite}@keyframes cur{50%{transform:scale(1.15)}}
#wy3L .word{position:absolute;left:50%;top:102px;transform:translateX(-50%);white-space:nowrap;text-align:center;z-index:21;pointer-events:none;font:900 20px WYRound,'Noto Serif TC',serif;color:#c43a5c;background:#fffe;border:2px solid #f0b5c4;border-radius:12px;padding:3px 12px}#wy3L .word:empty{display:none}#wy3L .word small{display:block;font:800 12px WYRound,system-ui;color:#6a5a3a}
#wy3L .hand{position:absolute;left:50%;top:230px;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:#fff;border:4px solid #e0b64e;box-shadow:0 0 16px #f3c64f;z-index:22;pointer-events:none;animation:hand 1.1s ease-in-out infinite}
#wy3L .hand:after{content:"";position:absolute;inset:10px;border-radius:50%;background:#e0b64e}
@keyframes hand{0%{transform:translate(0,0);opacity:0}15%{opacity:1}75%{transform:translate(var(--hx),var(--hy));opacity:1}100%{transform:translate(var(--hx),var(--hy));opacity:0}}
#wy3L .cards{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:7px}
#wy3L .cards div{border-radius:10px;padding:5px 8px;color:#fff3d6;text-align:left}
#wy3L .cards div.no{filter:grayscale(1) opacity(.4)}
#wy3L .cards b{display:block;font:900 15px WYRound,'Noto Serif TC',serif}#wy3L .cards small{font:800 11.5px WYRound,system-ui;color:#ffe9b0}
`;
let box = null, raf = 0, timers = [];
const T = (f, ms) => timers.push(setTimeout(f, ms));
function ensure() {
  if (box) return; const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  box = document.createElement('div'); box.id = 'wy3L'; document.body.append(box);
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const a = b.dataset.a; if (a === 'close') close(); else if (a === 'go') play(); else if (a === 'again') openLift(); else if (a === 'share') share() });
  addEventListener('resize', place); addEventListener('keydown', key);
}
function stopAll() { cancelAnimationFrame(raf); timers.forEach(clearTimeout); timers = [] }
function close() { stopAll(); S = null; box.style.display = 'none'; box.innerHTML = '' }
function shell(title, inner) {
  box.innerHTML = `<div class="c"><div class="br"><img alt="Wei & Yang International Law Firm" src="./office-logo-256.png"><div><b>Wei & Yang International Law Firm</b><small>YES, WE DO!</small></div></div><div class="bd"><h3>${title}</h3>${inner}</div></div><img class="peek" id="lLin" alt="Attorney Pochun Lin" src="${LIN}"><button class="x" data-a="close" aria-label="Close">×</button>`;
  box.style.display = 'flex'; place();
}
function place() { if (!box || box.style.display === 'none') return; const c = box.querySelector('.c'); if (!c) return; const r = c.getBoundingClientRect(); const p = box.querySelector('#lLin'), x = box.querySelector('.x'); if (p) { p.style.left = (r.right - 102) + 'px'; p.style.top = (r.top - 74) + 'px' } if (x) { x.style.left = (r.left + 8) + 'px'; x.style.top = (r.top - 46) + 'px' } }
const lin = k => { const e = box.querySelector('#lLin'); if (!e) return; e.classList.remove('nod', 'shake', 'yay'); void e.offsetWidth; e.classList.add(k) };
const say = (who, t) => { const e = box.querySelector('#lSay'); if (!e) return; e.innerHTML = `<b>${esc(who)}</b>${esc(t)}`; e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop') };
const best = () => { try { return +localStorage.getItem(KEY) || 0 } catch (e) { return 0 } };

let S = null, R = null;
export function openLift() {
  ensure(); stopAll(); const B = best();
  shell('The Weight of Expertise', `<div class="start"><img src="${LIN}" alt="Attorney Pochun Lin" style="width:110px;height:110px;object-fit:contain"><p>Every credential Attorney Pochun Lin holds<br>is a solid weight plate.</p><p><b style="color:#b0782a">Swipe quickly in the direction of the arrows</b>.<br>Get them all right to lift, then add a plate!</p><div class="demo"><i>${arw('U')}</i><i>${arw('L')}</i><i>${arw('U')}</i></div>${B ? `<p style="color:#5277CC">Your best: ${B} kg</p>` : ''}<button class="big" data-a="go">Start lifting</button></div>
  <div class="say" id="lSay"><b>Prince Hamlet</b>See how many credentials you can stack for Attorney Pochun Lin in 15 seconds!</div>`);
}
function play() {
  stopAll();
  shell('The Weight of Expertise', `<div class="gym" id="lg"><div class="floor"></div><div class="plate" id="lpl"></div><div class="tm" id="ltm">${LIMIT.toFixed(1)}</div><div class="kg" id="lkg">20 kg</div><div class="mat"></div><img class="lin" id="lbody" src="${LIN}" alt="Attorney Pochun Lin"><div class="bb" id="lbb"><div class="bar"></div></div><div class="word" id="lw"></div><div class="hand" id="lhand"></div><div class="hint" id="lh"></div><div class="tbar"><u id="ltb"></u></div></div>
  <div class="say" id="lSay"><b>Attorney Pochun Lin</b>Follow the arrow on the gold medal and swipe that way!</div>`);
  S = { started: false, t0: 0, done: false, lifts: 0, plates: [], seq: [], pos: 0, gold: false, busy: false, sx: null, sy: null };
  newSeq();
  const g = box.querySelector('#lg');
  g.addEventListener('pointerdown', e => { e.preventDefault(); au(); S.sx = e.clientX; S.sy = e.clientY; try { g.setPointerCapture(e.pointerId) } catch (x) { } });
  g.addEventListener('pointermove', e => { if (S.sx == null) return; const dx = e.clientX - S.sx, dy = e.clientY - S.sy; if (Math.hypot(dx, dy) < 26) return; const d = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : (dy > 0 ? 'D' : 'U'); S.sx = e.clientX; S.sy = e.clientY; input(d) });
  const end = () => { if (S) S.sx = null }; g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
  const loop = now => { if (!S || S.done) return; if (S.started) { const left = Math.max(0, LIMIT - (now - S.t0) / 1000); const tm = box.querySelector('#ltm'); if (tm) tm.textContent = left.toFixed(1); const tb = box.querySelector('#ltb'); if (tb) tb.style.width = (left / LIMIT * 100) + '%'; if (left <= 0) { finish(); return } } raf = requestAnimationFrame(loop) };
  raf = requestAnimationFrame(loop);
}
function key(e) { if (!S || S.done || !box || box.style.display === 'none') return; const m = { ArrowUp: 'U', ArrowDown: 'D', ArrowLeft: 'L', ArrowRight: 'R' }[e.key]; if (m) { e.preventDefault(); au(); input(m) } }
function newSeq() {
  const n = S.lifts < 2 ? 2 : S.lifts < 4 ? 3 : 4; const ds = ['U', 'D', 'L', 'R']; S.seq = []; for (let i = 0; i < n; i++) { let d; do { d = ds[Math.floor(Math.random() * 4)] } while (i && d === S.seq[i - 1] && Math.random() < .6); S.seq.push(d) } if (S.seq[n - 1] !== 'U' && Math.random() < .6) S.seq[n - 1] = 'U';
  S.pos = 0; S.gold = S.lifts >= 2 && Math.random() < .18; drawSeq();
}
const WORD = { U: 'Swipe up', D: 'Swipe down', L: 'Swipe left', R: 'Swipe right' }, HV = { U: [0, -90], D: [0, 90], L: [-90, 0], R: [90, 0] };
function drawSeq() { const p = box.querySelector('#lpl'); if (!p) return; const cd = S.seq[S.pos];
  const w = box.querySelector('#lw'); if (w) w.innerHTML = cd ? 'Finger' + WORD[cd] + (S.lifts ? '' : '<small>The first round is practice, untimed</small>') : '';
  const hd = box.querySelector('#lhand'); if (hd) { if (S.lifts === 0 && cd) { hd.style.display = 'block'; hd.style.setProperty('--hx', HV[cd][0] + 'px'); hd.style.setProperty('--hy', HV[cd][1] + 'px'); hd.style.animation = 'none'; void hd.offsetWidth; hd.style.animation = '' } else hd.style.display = 'none' } p.classList.toggle('gold', S.gold); p.innerHTML = S.seq.map((d, i) => `<i data-d="${d}" class="${i < S.pos ? 'ok' : i === S.pos ? 'cur' : ''}">${arw(d)}</i>`).join('') }
function input(d) {
  if (!S || S.done || S.busy) return;
  if (d === S.seq[S.pos]) { S.pos++; note(520 + S.pos * 140, 0, .07, .05, 'square'); drawSeq(); const b = box.querySelector('#lbody'); if (b) b.classList.add('strain'); if (S.pos >= S.seq.length) lift() }
  else { S.pos = 0; drawSeq(); const p = box.querySelector('#lpl'); p.classList.remove('bad'); void p.offsetWidth; p.classList.add('bad'); const b = box.querySelector('#lbody'); b.classList.remove('strain', 'wob'); void b.offsetWidth; b.classList.add('wob'); note(180, 0, .15, .05, 'sawtooth'); say('Attorney Pochun Lin', 'Wrong direction. Try again!'); lin('shake') }
}
function addPlate(gold) {
  const i = S.plates.length; const bb = box.querySelector('#lbb'); if (!bb) return;
  if (i < PLATES.length) { S.plates.push(PLATES[i][0]);
    [-1, 1].forEach(sd => { const el = document.createElement('div'); el.className = 'pl' + (gold ? ' g' : ''); el.style.background = PLATES[i][1]; el.style.left = (sd < 0 ? -(44 + i * 15.5) - 15 : 44 + i * 15.5) + 'px'; el.textContent = PLATES[i][0].replace('Working Around the Clock', 'Around the clock'); bb.append(el) });
  } else { S.plates.push('Bonus'); bb.querySelectorAll('.pl').forEach(el => el.classList.add('g')) }
}
function kg() { return 20 + S.plates.length * 20 }
function lift() {
  S.busy = true; const b = box.querySelector('#lbody'); b.classList.remove('strain'); const bb = box.querySelector('#lbb'), g = box.querySelector('#lg');
  bb.classList.add('up'); lin('yay'); [523, 659, 784, 1047].forEach((f, i) => note(f, i * .05, .14, .06));
  T(() => {
    bb.classList.remove('up'); g.classList.remove('shk'); void g.offsetWidth; g.classList.add('shk'); note(90, 0, .25, .09, 'sine'); note(60, .02, .3, .08, 'square');
    const gold = S.gold; S.lifts++; if (!S.started) { S.started = true; S.t0 = performance.now(); say('Attorney Pochun Lin', 'Got it! Now 15 seconds on the clock!') } addPlate(gold); if (gold) addPlate(true);
    const bm = document.createElement('div'); bm.className = 'boom'; bm.textContent = gold ? 'Gold doubles!' : 'Boom!'; g.append(bm); T(() => bm.remove(), 820);
    for (let k = 0; k < 10; k++) { const s = document.createElement('div'); s.className = 'spk'; s.style.left = (g.clientWidth / 2) + 'px'; s.style.bottom = '84px'; s.style.setProperty('--dx', (Math.random() * 240 - 120) + 'px'); s.style.setProperty('--dy', (-40 - Math.random() * 90) + 'px'); g.append(s); T(() => s.remove(), 720) }
    const kgEl = box.querySelector('#lkg'); if (kgEl) kgEl.textContent = kg() + ' kg';
    const last = S.plates[S.plates.length - 1]; const ch = CHEER[S.lifts % CHEER.length];
    g.querySelectorAll('.bub').forEach(e => e.remove()); const bu = document.createElement('div'); bu.className = 'bub'; bu.innerHTML = `<small>${esc(ch[0])}</small>${esc(ch[1])}`; g.append(bu); T(() => bu.remove(), 1300);
    if (S.lifts === 1) { } else if (PLATE_INFO[last]) say('Attorney Pochun Lin', `Added “${last}”: ${PLATE_INFO[last]}.`); else say('Attorney Pochun Lin', 'More plates, more weight!');
    S.busy = false; if (!S.done) newSeq();
  }, 340);
}
function finish() {
  S.done = true; cancelAnimationFrame(raf); const w = kg(), B = best(), isRec = w > B; if (isRec) { try { localStorage.setItem(KEY, String(w)) } catch (e) { } }
  R = { w, plates: S.plates.filter(p => PLATE_INFO[p]), isRec, B };
  say('Attorney Pochun Lin', 'Every plate is real experience.'); lin('nod');
  T(() => {
    const n = S.plates.length; const title = n >= 8 ? 'Heavyweight Expert' : n >= 5 ? 'Credential Lifter' : n >= 2 ? 'Warm-Up Done' : 'Start with the empty bar';
    const rec = !n ? '' : isRec ? '<span class="rec">New record!</span>' : `<span class="rec" style="background:#5277CC">Best ${B} kg</span>`;
    shell('The Weight of Expertise', `<div class="end"><b>${title}</b><p>Attorney Pochun Lin lifted <b style="color:#b0782a;display:inline;font-size:20px">${w} kg</b> of expertise</p>${rec}</div>
    <div class="cards">${PLATES.map(p => `<div class="${R.plates.includes(p[0]) ? '' : 'no'}" style="background:${p[1]}"><b>${esc(p[0])}</b><small>${esc(PLATE_INFO[p[0]])}</small></div>`).join('')}</div>
    <button class="big" data-a="again">Lift again</button>
    <div class="wy"><b>How Wei & Yang Can Help</b>${esc(HELP[lastH = pickI(HELP.length, lastH)])}</div>
    <div class="row3"><button data-a="share">Share score card</button><button data-a="close">Back to the office</button></div>
    <div class="say" id="lSay"><b>Attorney Pochun Lin</b>Every plate is real experience.</div>`); lin(n >= 5 ? 'yay' : 'nod'); try{window.wySeenDone&&window.wySeenDone('gym')}catch(e){}
  }, 1100);
}
async function share() {
  const c = document.createElement('canvas'); c.width = 900; c.height = 900; const g = c.getContext('2d');
  const gr = g.createRadialGradient(450, 380, 60, 450, 450, 640); gr.addColorStop(0, '#2a8a63'); gr.addColorStop(1, '#0f3d2b'); g.fillStyle = gr; g.fillRect(0, 0, 900, 900); g.strokeStyle = '#e0b64e'; g.lineWidth = 16; g.strokeRect(24, 24, 852, 852);
  const img = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src });
  const [lg, ln] = await Promise.all([img(LOGO), img(LIN)]);
  g.fillStyle = '#fff'; g.beginPath(); g.arc(160, 150, 80, 0, 7); g.fill(); if (lg) g.drawImage(lg, 95, 85, 130, 130); if (ln) g.drawImage(ln, 600, 60, 240, 277);
  g.textAlign = 'center'; g.fillStyle = '#f6dc9a'; g.font = '900 64px WYRound,"Noto Serif TC",serif'; g.fillText('The Weight of Expertise', 450, 410);
  g.font = '900 120px WYRound,Georgia,serif'; g.fillText((R ? R.w : 20) + ' kg', 450, 560);
  g.fillStyle = '#fff3d6'; g.font = '800 38px WYRound,system-ui'; g.fillText('Can you help Wei & Yang’s Attorney Pochun Lin lift more credentials?', 450, 640, 800);
  g.fillStyle = '#e0b64e'; g.font = '800 30px WYRound,system-ui'; g.fillText('Attorney Pochun Lin｜Taiwan & US｜Former Listed Co. GC｜Chinese, English, Japanese', 450, 710, 800);
  g.fillStyle = '#fff3d6'; g.font = '800 38px WYRound,system-ui'; g.fillText('Wei & Yang International Law Firm', 450, 800); g.font = '700 30px WYRound,system-ui'; g.fillText(LINE, 450, 845);
  const url = c.toDataURL('image/jpeg', .9);
  try { const b = await (await fetch(url)).blob(); const f = new File([b], 'WeiYang-weight-of-expertise.jpg', { type: 'image/jpeg' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'Wei & Yang｜The Weight of Expertise', text: 'I helped Attorney Pochun Lin lift the weight of expertise on the Wei & Yang 3D Islands! https://yeswedo.weiandyang.com/' }); return } } catch (e) { if (e && e.name === 'AbortError') return }
  const a = document.createElement('a'); a.href = url; a.download = 'WeiYang-weight-of-expertise.jpg'; document.body.append(a); a.click(); a.remove();
}
