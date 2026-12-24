// 3F Attorney Pochun Lin辦公室：大書桌「Seal Rhythm Master」（節奏）＋卷宗櫃「Evidence Puzzle」（拖動拼圖）
// 用法：import {openStamp,openPuzzle} from './wy-3f-play.en.js';
const LINE = 'LINE @wylaw | weiandyang.com';
const LOGO = './office-logo-512.png', LIN = './full-wyF.png', HONOR = './pz-honor.jpg';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pickI = (n, last) => { let i; do { i = Math.floor(Math.random() * n) } while (i === last && n > 1); return i };
const HELP_S = ['We draft engagement agreements that spell out scope and progress reporting. Attorney Pochun Lin personally reviews every document.', 'We draft formal demand letters that state your claims and deadlines clearly. A well-written letter heads off many disputes.', 'Wei & Yang reviews shareholder and board documents for procedural risk. Attorney Pochun Lin, a former listed-company GC, knows corporate governance in practice.', 'We draft settlements that spell out payment and default terms. A settlement has to be reached, and kept.', 'We draft NDAs that define what’s covered and how it may be used, with clauses shaped by in-house experience.', 'We review leases, comparing deposit, repair and early termination terms. See the risks before you sign.', 'We draft powers of attorney and mandates with a clear scope. Precise documents, smooth results.', 'Wei & Yang reviews cross-border agency contracts, checking governing law and dispute terms. Attorney Pochun Lin is licensed in Taiwan and the US and knows both markets.'];
const HELP_P = ['We piece scattered messages, transfers and photos into a complete account. Evidence in the right order persuades.', 'We take stock of your evidence and find what’s missing. Prepare early and court holds no surprises.', 'We compare statements and documents to find inconsistencies. The key is often in the details.', 'We preserve messages and original files and plan how to present them. Originals carry more weight than screenshots.', 'We weigh witnesses and exhibits and plan the order of proof. Evidence in the right place persuades.', 'We organize medical, accident and loss records into the basis for your claim. Backed-up numbers stand up.', 'We analyze the other side’s evidence and plan the rebuttal. Know their cards before you play yours.', 'We review contract correspondence and performance records to assess breach. Complete records, stronger negotiations.'];
let lastHS = -1, lastHP = -1, box, ac;
function au() { try { ac = (ac && ac.state !== 'closed') ? ac : new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac } catch (e) { return null } }
function __wyK(k,ms){try{const W=(window.parent&&window.parent.wySfx)?window.parent:window;if(!W.wySfx)return false;const Q=__wyR.q||(__wyR.q={n:[],t:0,mute:0});W.wySfx(k);Q.mute=performance.now()+(ms||0);return true}catch(e){return false}}function __wyOn(){try{return !!((window.parent&&window.parent.wySfx)||window.wySfx)}catch(e){return false}}function __wyR(f){/* 12-16 陳老闆：小遊戲音效統一成全站 6 種（點擊、答錯、得到、完成…）；同一瞬間的幾個音合成一個判斷；沒有主網站時照原聲 */try{const W=(window.parent&&window.parent.wySfx)?window.parent:window;if(!W.wySfx)return false;const Q=__wyR.q||(__wyR.q={n:[],t:0,mute:0});const now=performance.now();if(now<Q.mute)return true;const fs=Array.isArray(f)?f:[f];if(!Q.n.length){Q.t=now;setTimeout(()=>{const n=Q.n;Q.n=[];const fr=n.filter(x=>x>0);let k='tap';if(fr.length){const lo=Math.min(...fr),hi=Math.max(...fr),asc=fr.length>1&&fr[fr.length-1]>fr[0],desc=fr.length>1&&fr[fr.length-1]<fr[0];if(desc&&fr.length>=2||(hi<=330))k='wrong';else if(fr.length>=3&&asc)k='done';else if(fr.length===2||hi>=1150)k='ding'}try{W.wySfx(k)}catch(e){}},0)}for(const x of fs)Q.n.push(+x||0);return true}catch(e){return false}}function note(...a){if(!__wyR(a[0]))return note0(...a)}function note0(f, t, d = .18, v = .07, type = 'triangle') { const a = au(); if (!a) return; const o = a.createOscillator(), g = a.createGain(), n = a.currentTime + Math.max(0, t); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .012); g.gain.exponentialRampToValueAtTime(.0005, n + d); o.connect(g).connect(a.destination); o.start(n); o.stop(n + d + .05) }
const CSS = `
#wy3P{position:fixed;inset:0;z-index:132;display:none;align-items:center;justify-content:center;padding:10px;background:radial-gradient(circle at 50% 30%,#5277CCdd,#16244Af0);font-family:WYRound,system-ui,'Noto Sans TC',sans-serif;-webkit-user-select:none;user-select:none;touch-action:none}
#wy3P .c{position:relative;width:min(97vw,440px);margin-top:56px;background:#fff;border:3px solid #d9b25f;border-radius:22px;box-shadow:0 0 0 6px #f3d48c55,0 20px 60px #0009;box-sizing:border-box}
#wy3P .br{display:flex;align-items:center;gap:9px;padding:7px 10px;border-bottom:1px solid #ecd3a8}
#wy3P .br img{width:32px;height:32px;object-fit:contain;border:2px solid #d3aa67;border-radius:9px}
#wy3P .br div{flex:1;min-width:0;padding-right:84px}#wy3P .br b{display:block;font-size:15.5px;color:#1F2E5C}#wy3P .br small{font-size:10px;color:#a07d45}
#wy3P .peek{position:absolute;right:-6px;top:-74px;width:108px;height:108px;object-fit:contain;z-index:5;transform-origin:50% 95%;filter:drop-shadow(0 4px 6px #0005);transition:transform .3s}
#wy3P .peek.nod{animation:pNod .45s ease}#wy3P .peek.shake{animation:pShake .4s ease}#wy3P .peek.yay{animation:pYay .8s ease 2}
@keyframes pNod{40%{transform:translateY(-12px)}}@keyframes pShake{25%{transform:rotate(-10deg)}75%{transform:rotate(10deg)}}@keyframes pYay{30%{transform:translateY(-20px) rotate(-8deg)}60%{transform:translateY(0) rotate(8deg)}}
#wy3P .x{position:absolute;left:8px;top:-46px;box-shadow:0 2px 6px #0004;border:0;background:#e9f3ee;color:#3E5FAE;font-size:20px;width:34px;height:34px;border-radius:10px;font-weight:700}
#wy3P .bd{padding:8px 11px 11px}
#wy3P h3{margin:2px 0 2px;text-align:center;font:900 24px WYRound,'Noto Serif TC','Songti TC',serif;color:#3E5FAE}
#wy3P .sub{text-align:center;font-size:15px;font-weight:700;color:#4c6a5e;margin:0 0 8px;line-height:1.5}
#wy3P .say{background:#eef7f2;border:2px solid #9fd2b9;border-radius:14px;padding:7px 11px;font-size:16px;font-weight:700;color:#17402f;line-height:1.45;margin:8px 0 0;min-height:24px}
#wy3P .say b{display:block;font-size:12.5px;color:#5277CC}
#wy3P .say.pop{animation:pPop .35s cubic-bezier(.3,1.5,.5,1)}@keyframes pPop{0%{transform:scale(.9);opacity:.3}100%{transform:none;opacity:1}}
#wy3P .wy{margin-top:9px;background:#FDE3C8;border:2px solid #E9B98A;border-left:6px solid #C6A25D;border-radius:12px;padding:10px 12px;color:#5A3216;font-weight:700;font-size:15.5px;line-height:1.5}
#wy3P .wy>b{display:block;font-size:19px;font-weight:900;margin-bottom:3px;color:#8A3D10}
#wy3P .wy:after{content:"${LINE}";display:block;margin-top:4px;padding-top:4px;border-top:1px dashed currentColor;font-size:15px;font-weight:800;color:#8A3D10}
#wy3P .btns{display:flex;gap:8px;margin-top:9px}
#wy3P .btns button,#wy3P .go{flex:1;padding:12px 6px;border-radius:12px;font-weight:900;font-size:17px;border:1.5px solid #c6a25d;touch-action:manipulation}
#wy3P .a,#wy3P .go{background:#5277CC;color:#fff3d6;box-shadow:0 3px 0 #c6a25d}#wy3P .b{background:#fff;color:#3E5FAE}
#wy3P .go{width:100%;font-size:19px;padding:15px}
#wy3P .end{text-align:center;background:linear-gradient(#fff8e1,#fff);border:2px solid #f0c95a;border-radius:14px;padding:12px;margin:2px 0 0}
#wy3P .end b{display:block;font:900 26px WYRound,'Noto Serif TC',serif;color:#b0782a;margin-bottom:4px}
#wy3P .end p{margin:0;font-size:16px;line-height:1.6;color:#3a3a2c;font-weight:700}
/* 用印 */
#wy3P .rh{position:relative;height:250px;border-radius:16px;overflow:hidden;background:linear-gradient(#f4ead2,#e9d7b0);border:3px solid #c9963c;box-shadow:inset 0 -14px 0 #c9963c55}
#wy3P .lane{position:absolute;left:0;right:0;top:92px;height:96px;background:repeating-linear-gradient(90deg,#d9c08a33 0 40px,transparent 40px 80px)}
#wy3P .ring{position:absolute;left:58px;top:84px;width:112px;height:112px;margin-left:-0px;border-radius:50%;border:6px solid #e0b64e;box-shadow:0 0 0 4px #fff8,0 0 20px #f3d48c;box-sizing:border-box}
#wy3P .ring.hit{animation:pRing .25s ease}@keyframes pRing{50%{transform:scale(1.12);border-color:#f7d36a}}
#wy3P .doc{position:absolute;top:96px;width:84px;height:88px;margin-left:-42px;background:#fff;border:2px solid #cdb07a;border-radius:6px;box-shadow:0 4px 0 #0002;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:8px;box-sizing:border-box;font:900 13px/1.25 WYRound,'Noto Serif TC',serif;color:#1F2E5C;text-align:center}
#wy3P .doc i{display:block;width:60%;height:4px;background:#e2d6bd;border-radius:2px;margin-top:5px}
#wy3P .doc .seal{position:absolute;right:4px;bottom:4px;width:40px;height:40px;border:3px solid #d2443f;border-radius:50%;color:#d2443f;font:900 11px/1.1 WYRound,'Noto Serif TC',serif;display:flex;align-items:center;justify-content:center;transform:scale(0) rotate(-12deg);opacity:0;background:#fff4f2}
#wy3P .doc.done .seal{transform:scale(1) rotate(-12deg);opacity:.92;transition:transform .18s cubic-bezier(.3,1.8,.5,1)}
#wy3P .doc.miss{opacity:.45}
#wy3P .stamp{position:absolute;left:84px;top:6px;width:60px;height:80px;margin-left:-0px;transition:transform .09s}
#wy3P .stamp.down{transform:translateY(64px)}
#wy3P .stamp b{display:block;width:30px;height:44px;margin:0 auto;background:linear-gradient(90deg,#8a5a2b,#c08850,#8a5a2b);border-radius:10px 10px 4px 4px}
#wy3P .stamp s{display:block;width:56px;height:20px;background:linear-gradient(#e0b64e,#b98a2c);border-radius:6px;text-decoration:none}
#wy3P .stamp u{display:block;width:52px;height:8px;margin:0 auto;background:#d2443f;border-radius:0 0 4px 4px}
#wy3P .judge{position:absolute;left:114px;top:50px;font:900 22px WYRound,'Noto Serif TC',serif;color:#d2443f;opacity:0;transform:translateY(6px);pointer-events:none;white-space:nowrap}
#wy3P .judge.on{animation:pJ .6s ease forwards}@keyframes pJ{0%{opacity:0;transform:translateY(8px) scale(.8)}20%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-16px)}}
#wy3P .hud{position:absolute;right:10px;top:8px;font:900 15px WYRound,system-ui;color:#5a3a10;background:#fff9;padding:3px 9px;border-radius:999px}
#wy3P .bar{position:absolute;left:10px;right:10px;bottom:10px;height:8px;border-radius:5px;background:#fff8;overflow:hidden}#wy3P .bar u{display:block;height:100%;width:0;background:#5277CC}
#wy3P .tap{position:absolute;left:0;right:0;bottom:24px;text-align:center;font:900 15px WYRound,system-ui;color:#5a3a10}
/* 拼圖 */
#wy3P .pz{position:relative;width:min(84vw,330px);aspect-ratio:1;margin:0 auto;border-radius:12px;border:4px solid #c9963c;background:#1F2E5C;display:grid;grid-template-columns:repeat(3,1fr);gap:2px;padding:2px;box-sizing:border-box;box-shadow:0 0 16px #f3d48c88}
#wy3P .pc{background-size:300% 300%;border-radius:6px;touch-action:none;cursor:grab;transition:transform .12s,box-shadow .12s}
#wy3P .pc.sel{transform:scale(.92);box-shadow:0 0 0 3px #f3d48c,0 0 12px #f3d48c}
#wy3P .pc.ok{box-shadow:inset 0 0 0 2px #f3d48c88}
#wy3P .pz.done{gap:0;padding:0}#wy3P .pz.done .pc{border-radius:0;box-shadow:none}
#wy3P .ghost{position:fixed;pointer-events:none;z-index:200;border-radius:6px;background-size:300% 300%;opacity:.92;box-shadow:0 10px 24px #0006;transform:scale(1.06)}
#wy3P .pzt{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 7px}
#wy3P .pzt img{width:58px;height:58px;border-radius:8px;border:2px solid #e2c27e;object-fit:cover}
#wy3P .pzt span{flex:1;font:800 14.5px WYRound,system-ui;color:#4c6a5e;line-height:1.4}
#wy3P .pzt b{font:900 18px WYRound,system-ui;color:#3E5FAE;min-width:52px;text-align:right}
`;
function ensure() {
  if (box) return; const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  box = document.createElement('div'); box.id = 'wy3P'; document.body.append(box);
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const a = b.dataset.a;
    if (a === 'close') close(); else if (a === 'sgo') stampGo(); else if (a === 'stamp') openStamp(); else if (a === 'pz') openPuzzle(); });
}
function close() { stopAll(); box.style.display = 'none'; box.innerHTML = '' }
function shell(title, sub, inner) {
  box.innerHTML = `<div class="c"><div class="br"><img alt="Wei & Yang International Law Firm" src="./office-logo-256.png"><div><b>Wei & Yang International Law Firm</b><small>YES, WE DO!</small></div></div><img class="peek" id="pLin" alt="Attorney Pochun Lin" src="${LIN}"><button class="x" data-a="close" aria-label="Close">×</button><div class="bd"><h3>${title}</h3>${sub ? `<p class="sub">${sub}</p>` : ''}${inner}</div></div>`;
  box.style.display = 'flex';
}
const lin = k => { const e = box.querySelector('#pLin'); if (!e) return; e.classList.remove('nod', 'shake', 'yay'); void e.offsetWidth; e.classList.add(k) };
const say = t => { const e = box.querySelector('#pSay'); if (!e) return; e.innerHTML = '<b>Attorney Pochun Lin</b>' + esc(t); e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop') };
let raf = 0, timers = [];
function stopAll() { cancelAnimationFrame(raf); timers.forEach(clearTimeout); timers = []; if (pz && pz.tick) clearInterval(pz.tick) }

// ---------- Seal Rhythm Master ----------
const DOCS = ['Engagement Agreement', 'Demand Letter', 'Shareholder Minutes', 'Settlement', 'NDA', 'Lease', 'Power of Attorney', 'Cross-Border Agency', 'Employment Contract', 'Board Minutes', 'Partnership Agreement', 'Attorney Letter'];
const BPM = 112, BEAT = 60 / BPM;
// 節拍譜（第幾拍出文件）：前段簡單、後段加快，約 15 s
const CHART = [2, 4, 6, 8, 9, 10, 12, 13, 14, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26];
const MEL = [784, 659, 784, 880, 784, 659, 587, 659, 784, 659, 784, 988, 880, 784, 659, 587];
let rs = null;
export function openStamp() {
  ensure(); stopAll();
  shell('Seal Rhythm Master', 'Documents slide in with the music.<br>Tap to stamp when they reach the gold circle!', `<div class="say pop" id="pSay"><b>Attorney Pochun Lin</b>Lots of documents on my desk today. Help me stamp them to the beat!</div><div class="btns" style="margin-top:12px"><button class="go" data-a="sgo">Start stamping</button></div>`);
}
function stampGo() {
  stopAll(); const a = au();
  shell('Seal Rhythm Master', '', `<div class="rh" id="rh"><div class="lane"></div><div class="ring" id="ring"></div><div class="stamp" id="stp"><b></b><s></s><u></u></div><div class="judge" id="jd"></div><div class="hud" id="hud">Ready</div><div class="bar"><u id="pbar"></u></div><div class="tap">Tap anywhere to stamp</div></div><div class="say" id="pSay"><b>Attorney Pochun Lin</b>Listen for the beat. Three, two, one!</div>`);
  const rh = box.querySelector('#rh'), W = rh.clientWidth, HIT = 114, SPEED = (W + 60 - HIT) / (BEAT * 2.5); // 文件提早 2.5 拍出現，間距不重疊
  const t0 = (a ? a.currentTime : performance.now() / 1000) + .6;
  const now = () => (a ? a.currentTime : performance.now() / 1000) - t0;
  rs = { notes: CHART.map((b, k) => ({ t: b * BEAT, label: DOCS[(k * 5 + Math.floor(Math.random() * DOCS.length)) % DOCS.length], el: null, done: false, res: null })), perfect: 0, good: 0, ok: 0, miss: 0, combo: 0, end: (CHART[CHART.length - 1] + 2) * BEAT };
  // 背景音樂：可愛木琴旋律＋輕低音（動森風）
  if (a) { const total = Math.ceil(rs.end / BEAT) + 1; for (let i = 0; i < total; i++) { const tt = t0 - a.currentTime + i * BEAT; note0(MEL[i % MEL.length], tt, .22, .045, 'triangle'); if (i % 2 === 0) note0(MEL[i % MEL.length] / 4, tt, .3, .05, 'sine'); if (i % 4 === 3) note0(1568, tt + BEAT / 2, .08, .02, 'square') } [0, 1, 2].forEach(k => note0(523, t0 - a.currentTime - (3 - k) * BEAT, .1, .04, 'square')) }
  rs.notes.forEach(n => { const d = document.createElement('div'); d.className = 'doc'; d.innerHTML = esc(n.label) + '<i></i><i style="width:45%"></i><div class="seal">Wei & Yang<br>YES, WE DO!</div>'; d.style.left = (W + 60) + 'px'; rh.append(d); n.el = d });
  const judge = (txt, col) => { const j = box.querySelector('#jd'); j.textContent = txt; j.style.color = col; j.classList.remove('on'); void j.offsetWidth; j.classList.add('on') };
  const hud = () => { box.querySelector('#hud').textContent = rs.combo > 2 ? 'Combo ' + rs.combo : 'Stamping' };
  const hit = () => {
    const tt = now(), stp = box.querySelector('#stp'); stp.classList.add('down'); timers.push(setTimeout(() => stp && stp.classList.remove('down'), 110));
    let best = null, bd = 9; for (const n of rs.notes) { if (n.done) continue; const d = Math.abs(n.t - tt); if (d < bd) { bd = d; best = n } }
    if (!best || bd > .3) { note(196, 0, .08, .03, 'sine'); rs.combo = 0; judge('Too early', '#6a7d74'); hud(); return }
    if (bd > .14) { if (tt < best.t) { note(196, 0, .08, .03, 'sine'); rs.combo = 0; judge('Too early', '#6a7d74'); hud(); return } }
    best.done = true; best.el.classList.add('done'); box.querySelector('#ring').classList.remove('hit'); void box.offsetWidth; box.querySelector('#ring').classList.add('hit');
    if (bd < .045) { rs.perfect++; rs.combo++; judge('Perfect!', '#d2443f'); note(1319, 0, .12, .07); note(1760, .04, .14, .05); lin('nod') }
    else if (bd < .09) { rs.good++; rs.combo++; judge('Great', '#c9963c'); note(1175, 0, .12, .06) }
    else { rs.ok++; rs.combo = 0; judge('Almost', '#6a7d74'); note(880, 0, .1, .05) }
    hud(); const lines = { 3: 'Nice rhythm!', 6: 'At this speed you could work at the firm.', 10: 'Fast and accurate. The documents are all in order.', 14: 'Unstoppable combo!' }; if (lines[rs.combo]) say(lines[rs.combo]);
  };
  rh.addEventListener('pointerdown', e => { e.preventDefault(); hit() });
  const loop = () => {
    const tt = now(); const p = Math.max(0, Math.min(1, tt / rs.end)); box.querySelector('#pbar').style.width = (p * 100) + '%';
    if (tt > -.1 && box.querySelector('#hud').textContent === 'Ready') box.querySelector('#hud').textContent = 'Stamping';
    for (const n of rs.notes) { const x = HIT + (n.t - tt) * SPEED; n.el.style.left = x + 'px'; if (!n.done && tt - n.t > .14) { n.done = true; n.res = 'miss'; rs.miss++; rs.combo = 0; n.el.classList.add('miss'); lin('shake'); hud() } }
    if (tt > rs.end) { stampEnd(); return } raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
}
function stampEnd() {
  try{window.wySeenDone&&window.wySeenDone('3f-stamp')}catch(e){}
  const tot = rs.notes.length, acc = (rs.perfect * 1 + rs.good * .75 + rs.ok * .4) / tot;
  const t = acc >= .85 ? ['Seal Master', 'Every document stamped straight and true. Attorney Pochun Lin says: I can leave my desk to you.'] : acc >= .6 ? ['Seal Pro', 'A steady rhythm. Attorney Pochun Lin says: one more round and you can try for Seal Master.'] : ['Seal Trainee', 'A lot of documents. Attorney Pochun Lin says: no rush. Find the beat and try again.'];
  shell('Seal Rhythm Master', '', `<div class="end"><b>${t[0]}</b><p>Perfect ${rs.perfect}　Great ${rs.good}　Almost ${rs.ok}<br>${esc(t[1])}</p></div><div class="wy"><b>How Wei & Yang Can Help</b>${esc(HELP_S[lastHS = pickI(HELP_S.length, lastHS)])}</div><div class="btns"><button class="a" data-a="sgo">Stamp again</button><button class="b" data-a="close">Back to the office</button></div>`);
  lin(acc >= .5 ? 'yay' : 'nod'); [784, 988, 1175, 1568].forEach((f, i) => note(f, i * .09, .2, .06));
}

// ---------- Evidence Puzzle ----------
let pz = null, lastImg = -1;
function makeImgs() {
  const mk = draw => { const c = document.createElement('canvas'); c.width = c.height = 600; draw(c.getContext('2d')); return c.toDataURL('image/jpeg', .9) };
  const logo = new Image(); logo.src = LOGO; const linI = new Image(); linI.src = LIN;
  return new Promise(res => { let n = 0; const ok = () => { if (++n < 2) return;
    const a = mk(g => { const gr = g.createRadialGradient(300, 260, 40, 300, 300, 420); gr.addColorStop(0, '#2a8a63'); gr.addColorStop(1, '#0f3d2b'); g.fillStyle = gr; g.fillRect(0, 0, 600, 600); g.strokeStyle = '#e0b64e'; g.lineWidth = 14; g.strokeRect(22, 22, 556, 556); g.fillStyle = '#fff'; g.beginPath(); g.arc(300, 230, 130, 0, 7); g.fill(); g.drawImage(logo, 185, 115, 230, 230); g.fillStyle = '#f6dc9a'; g.textAlign = 'center'; g.font = '900 48px WYRound,"Noto Serif TC",serif'; g.fillText('Wei & Yang International Law Firm', 300, 435); g.font = '900 60px WYRound,"Noto Serif TC",serif'; g.fillText('YES, WE DO!', 300, 515) });
    const b = mk(g => { const gr = g.createLinearGradient(0, 0, 0, 600); gr.addColorStop(0, '#fff6dc'); gr.addColorStop(1, '#f3d48c'); g.fillStyle = gr; g.fillRect(0, 0, 600, 600); g.fillStyle = '#5277CC'; g.fillRect(0, 430, 600, 170); g.drawImage(linI, 150, 40, 300, 346); g.fillStyle = '#fff3d6'; g.textAlign = 'center'; g.font = '900 54px WYRound,"Noto Serif TC",serif'; g.fillText('Attorney Pochun Lin', 300, 500); g.font = '800 34px WYRound,system-ui'; g.fillText('Taiwan Attorney｜New York Attorney', 300, 556) });
    res([HONOR, a, b]) }; logo.onload = logo.onerror = ok; linI.onload = linI.onerror = ok });
}
let IMGS = null;
const PZ_DONE = ['Done! This is Attorney Pochun Lin being named a 2026 Taipei Bar Association pro bono attorney.', 'Done! Wei & Yang International Law Firm. YES, WE DO!', 'Done! Attorney Pochun Lin is admitted in both Taiwan and New York.'];
export async function openPuzzle() {
  ensure(); stopAll(); if (!IMGS) IMGS = await makeImgs();
  const k = lastImg = pickI(IMGS.length, lastImg), src = IMGS[k];
  let order; do { order = [0, 1, 2, 3, 4, 5, 6, 7, 8].sort(() => Math.random() - .5) } while (order.filter((v, i) => v === i).length > 2);
  shell('Evidence Puzzle', 'A photo in the file cabinet was torn into nine pieces.<br>Drag to swap the pieces back into place!', `<div class="pzt"><img src="${src}" alt="Finished picture"><span>The small picture on the right shows the finished image</span><b id="pzT">0 s</b></div><div class="pz" id="pz">${order.map((p, i) => `<div class="pc" data-i="${i}"></div>`).join('')}</div><div class="say" id="pSay"><b>Attorney Pochun Lin</b>Evidence has to be pieced together before the facts are complete.</div>`);
  pz = { order, src, k, sec: 0, done: false }; draw();
  pz.tick = setInterval(() => { if (pz.done) return; pz.sec++; const t = box.querySelector('#pzT'); if (t) t.textContent = pz.sec + ' s' }, 1000);
  const grid = box.querySelector('#pz'); let drag = null;
  grid.addEventListener('pointerdown', e => { const c = e.target.closest('.pc'); if (!c || pz.done) return; e.preventDefault(); const i = +c.dataset.i; const r = c.getBoundingClientRect();
    const g = document.createElement('div'); g.className = 'ghost'; g.style.width = r.width + 'px'; g.style.height = r.height + 'px'; g.style.backgroundImage = c.style.backgroundImage; g.style.backgroundPosition = c.style.backgroundPosition; document.body.append(g);
    drag = { i, g, w: r.width, h: r.height }; c.classList.add('sel'); move(e); note(988, 0, .06, .04) });
  const move = e => { if (!drag) return; drag.g.style.left = (e.clientX - drag.w / 2) + 'px'; drag.g.style.top = (e.clientY - drag.h / 2) + 'px' };
  addEventListener('pointermove', move);
  const up = e => { if (!drag) return; const g = drag.g; g.remove(); const tgt = document.elementFromPoint(e.clientX, e.clientY); const c = tgt && tgt.closest && tgt.closest('#wy3P .pc'); const from = drag.i; box.querySelectorAll('.pc').forEach(x => x.classList.remove('sel')); drag = null;
    if (!c) return; const to = +c.dataset.i; if (to === from) return; [pz.order[from], pz.order[to]] = [pz.order[to], pz.order[from]]; draw(); note(1175, 0, .08, .05);
    if (pz.order[to] === to) { lin('nod'); note(1568, .05, .1, .04) }
    if (pz.order.every((v, i) => v === i)) pzEnd() };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
}
function draw() { box.querySelectorAll('#wy3P .pc').forEach((c, i) => { const p = pz.order[i]; c.style.backgroundImage = `url(${pz.src})`; c.style.backgroundPosition = `${(p % 3) * 50}% ${Math.floor(p / 3) * 50}%`; c.classList.toggle('ok', p === i) }) }
function pzEnd() {
  pz.done = true; clearInterval(pz.tick); box.querySelector('#pz').classList.add('done'); lin('yay'); [659, 784, 988, 1319].forEach((f, i) => note(f, i * .1, .22, .06));
  timers.push(setTimeout(() => {
    const t = pz.sec <= 20 ? 'Puzzle Master' : pz.sec <= 40 ? 'Careful Detective' : 'Full Marks for Patience';
    shell('Evidence Puzzle', '', `<div class="end"><b>${t}</b><p>Solved in ${pz.sec} seconds.<br>${esc(PZ_DONE[pz.k])}</p></div><div class="pzt" style="justify-content:center;margin-top:8px"><img src="${pz.src}" alt="" style="width:120px;height:120px"></div><div class="wy"><b>How Wei & Yang Can Help</b>${esc(HELP_P[lastHP = pickI(HELP_P.length, lastHP)])}</div><div class="btns"><button class="a" data-a="pz">Another puzzle</button><button class="b" data-a="close">Back to the office</button></div>`); lin('yay')
  }, 1300));
}
