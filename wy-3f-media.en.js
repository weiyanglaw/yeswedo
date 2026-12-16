// 3F Attorney Pochun Lin辦公室：螢幕「2026 Pro Bono Attorney」影片視窗＋Attorney袍「Courtroom Fashion Show」
// 用法：import {openVideo,openGowns} from './wy-3f-media.en.js';
const LINE = 'LINE @wylaw | weiandyang.com';
const LOGO = './office-logo-transparent.png', LIN = './full-wyF.png', VIDEO = './lin-lawyer.mp4';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CARDS = [['Pro Bono Attorney', '2026 Taipei Bar Association'], ['Taiwan + New York Attorney', 'Master’s in US law and management accounting'], ['Former Listed Co. GC', 'Corporate and cross-border experience'], ['Government legal advisor', 'National Police Agency, NHIA, Taipei, New Taipei']];
// [身分, 鑲邊, 顏色, 說明]
const GOWNS = [['Judge', 'Blue trim', '#2f74c0', 'Symbol of integrity'], ['Prosecutor', 'Purple trim', '#8a3f9c', 'Officially purple-red'], ['Attorney', 'White trim', '#ffffff', 'Attorney Pochun Lin wears this one'], ['Public Defender', 'Green trim', '#2e9a63', 'Defends the accused'], ['Court Clerk', 'Black trim', '#3a3f45', 'Keeps the court record'], ['Notary', 'Red trim', '#d2443f', 'Officiates notarized weddings']];
const HELP_V = ['Wei & Yang reviews cross-border sales contracts and flags payment and delivery risks. Attorney Pochun Lin is licensed in Taiwan and the US.', 'Wei & Yang drafts shareholder agreements and company rules. As a former listed-company GC, Attorney Pochun Lin understands how businesses run.', 'We assess employment disputes and plan negotiation and litigation, with experience on both sides.', 'We map divorce and custody issues and plan the children’s care, valuing both dialogue and evidence.', 'We structure cross-border partnership contracts, drawing on master’s degrees in both law and management accounting.', 'We assess how to handle medical disputes, with hands-on knowledge of the procedures.', 'We read court and agency documents and map out deadlines and responses, drawing on advisory work for several government agencies.', 'We serve as ongoing corporate counsel and review contracts regularly, handling risks before they happen.', 'We draft confidentiality and non-compete clauses that protect key information, shaped by in-house experience.', 'We review real estate documents for title and payment risks. One more look before signing, more peace of mind.'];
const HELP_G = ['We plan your overall litigation strategy and personally prepare for every hearing.', 'We organize evidence and issues and structure your filings, turning complex facts into clear arguments.', 'We plan cross-examination so every question in court is thought through in advance.', 'We assess when to settle or mediate. A judgment isn’t the only way out of a lawsuit.', 'We review the judgment’s reasoning and assess an appeal. A judgment isn’t always the end.', 'We plan your response during the investigation and attend questioning with you, so you can stay calm.', 'We identify the basis for your claim and its scope. Backed-up numbers stand up.', 'We plan administrative appeals and lawsuits, with a close understanding of government procedures.', 'We analyze the complaint you received and plan the defense. Understand what they want before deciding how to respond.', 'We weigh witnesses and exhibits and plan the order of proof. Evidence in the right place persuades.'];
let lastV = -1, lastG = -1;
const pickH = (arr, last) => { let i; do { i = Math.floor(Math.random() * arr.length) } while (i === last && arr.length > 1); return i };
let box, ac;
function __wyK(k,ms){try{const W=(window.parent&&window.parent.wySfx)?window.parent:window;if(!W.wySfx)return false;const Q=__wyR.q||(__wyR.q={n:[],t:0,mute:0});W.wySfx(k);Q.mute=performance.now()+(ms||0);return true}catch(e){return false}}function __wyOn(){try{return !!((window.parent&&window.parent.wySfx)||window.wySfx)}catch(e){return false}}function __wyR(f){/* 12-16 陳老闆：小遊戲音效統一成全站 6 種（點擊、答錯、得到、完成…）；同一瞬間的幾個音合成一個判斷；沒有主網站時照原聲 */try{const W=(window.parent&&window.parent.wySfx)?window.parent:window;if(!W.wySfx)return false;const Q=__wyR.q||(__wyR.q={n:[],t:0,mute:0});const now=performance.now();if(now<Q.mute)return true;const fs=Array.isArray(f)?f:[f];if(!Q.n.length){Q.t=now;setTimeout(()=>{const n=Q.n;Q.n=[];const fr=n.filter(x=>x>0);let k='tap';if(fr.length){const lo=Math.min(...fr),hi=Math.max(...fr),asc=fr.length>1&&fr[fr.length-1]>fr[0],desc=fr.length>1&&fr[fr.length-1]<fr[0];if(desc&&fr.length>=2||(hi<=330))k='wrong';else if(fr.length>=3&&asc)k='done';else if(fr.length===2||hi>=1150)k='ding'}try{W.wySfx(k)}catch(e){}},0)}for(const x of fs)Q.n.push(+x||0);return true}catch(e){return false}}function tone(...a){if(!__wyR(a[0]))return tone0(...a)}function tone0(f, t = 0, d = .12, v = .08) { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + t; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .015); g.gain.exponentialRampToValueAtTime(.0005, n + d); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + d + .05) } catch (e) { } }
const fanfare = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .1, .22, .07));
const ding = () => { tone(1568, 0, .16, .05); tone(2093, .05, .2, .035) };
const CSS = `
#wy3M{position:fixed;inset:0;z-index:132;display:none;align-items:center;justify-content:center;padding:10px;background:radial-gradient(circle at 50% 30%,#5277CCdd,#16244Af0);font-family:WYRound,system-ui,'Noto Sans TC',sans-serif;overflow:hidden;-webkit-user-select:none;user-select:none}
#wy3M .stars{position:absolute;inset:0;pointer-events:none;overflow:hidden}
#wy3M .stars i{position:absolute;top:-20px;width:10px;height:10px;background:#f3d48c;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);opacity:.75;animation:wyStar linear infinite}
@keyframes wyStar{to{transform:translateY(110vh) rotate(160deg)}}
#wy3M .cur{position:absolute;top:0;bottom:0;width:52%;background:repeating-linear-gradient(90deg,#1a7a55 0 22px,#156748 22px 44px);box-shadow:inset 0 -20px 40px #0004;z-index:3;transition:transform .9s cubic-bezier(.6,.05,.3,1);pointer-events:none}
#wy3M .cur.l{left:0;border-radius:0 0 46px 0}#wy3M .cur.r{right:0;border-radius:0 0 0 46px}
#wy3M.open .cur.l{transform:translateX(-102%)}#wy3M.open .cur.r{transform:translateX(102%)}
#wy3M .c{position:relative;z-index:2;width:min(97vw,440px);max-height:calc(96dvh - 60px);overflow:visible;background:#fff;border:3px solid #d9b25f;border-radius:22px;box-shadow:0 0 0 6px #f3d48c55,0 20px 60px #0009;box-sizing:border-box}
#wy3M .br{display:flex;align-items:center;gap:9px;padding:7px 10px;border-bottom:1px solid #ecd3a8}
#wy3M .br .lg{width:32px;height:32px;object-fit:contain;border:2px solid #d3aa67;border-radius:9px}
#wy3M .br div{flex:1;min-width:0;padding-right:84px}#wy3M .br b{display:block;font-size:15.5px;color:#1F2E5C}#wy3M .br small{font-size:10px;color:#a07d45}
#wy3M .peek{position:absolute;right:-6px;top:-74px;width:108px;height:108px;object-fit:contain;z-index:5;transform-origin:50% 95%;transform:translateY(60px) scale(.4);opacity:0;transition:all .6s cubic-bezier(.3,1.6,.5,1) .7s;filter:drop-shadow(0 4px 6px #0005)}
#wy3M.open .peek{transform:none;opacity:1;animation:wyWave 1s ease 1.4s 2}
#wy3M .c{margin-top:60px}
@keyframes wyWave{25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}
#wy3M .x{position:absolute;left:8px;top:-46px;box-shadow:0 2px 6px #0004;border:0;background:#e9f3ee;color:#3E5FAE;font-size:20px;width:34px;height:34px;border-radius:10px;font-weight:700}
#wy3M .bd{padding:8px 10px 10px}
#wy3M .rib{position:relative;margin:2px 14px 8px;background:linear-gradient(#f8e3a6,#d9a84e);color:#3d2808;text-align:center;font:900 17.5px/1.25 WYRound,'Noto Serif TC','Songti TC',serif;padding:7px 8px;border-radius:8px;box-shadow:0 3px 0 #a87b2c}
#wy3M .rib:before,#wy3M .rib:after{content:"";position:absolute;top:8px;width:18px;height:100%;background:#c99436;z-index:-1}
#wy3M .rib:before{left:-12px;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,40% 50%)}#wy3M .rib:after{right:-12px;clip-path:polygon(0 0,100% 0,60% 50%,100% 100%,0 100%)}
#wy3M .row{display:flex;gap:8px;align-items:stretch}
#wy3M .vid{flex:0 0 53%;border-radius:16px;padding:4px;background:linear-gradient(145deg,#f8e3a6,#c9963c);box-shadow:0 0 16px #f3d48c88;transition:box-shadow .5s}
#wy3M .vid video{display:block;width:100%;aspect-ratio:9/16;object-fit:cover;border-radius:12px;background:#000}
#wy3M .cards{flex:1;display:grid;grid-template-rows:repeat(4,1fr);gap:7px;min-width:0}#wy3M .cd b,#wy3M .cd small{overflow:hidden;text-overflow:clip}
#wy3M .cd{background:#fff;border:2px solid #e2c27e;border-radius:13px;padding:5px 7px;display:flex;flex-direction:column;justify-content:center;opacity:0;transform:translateY(16px) scale(.9);transition:all .45s cubic-bezier(.3,1.5,.5,1);box-shadow:0 3px 0 #ecd6a4}
#wy3M .cd.on{opacity:1;transform:none}
#wy3M .cd b{white-space:nowrap;font:900 16px/1.28 WYRound,'Noto Serif TC','Songti TC',serif;color:#3E5FAE}
#wy3M .cd small{font-size:12.5px;color:#7a6440;margin-top:3px;line-height:1.35;font-weight:700}
#wy3M .wy{margin-top:9px;background:#FDE3C8;border:1px solid #E9B98A;border-left:6px solid #C6A25D;border-radius:12px;padding:10px 12px;color:#5A3216;font-weight:700;font-size:15.5px;line-height:1.5;transition:box-shadow .6s}
#wy3M .wy.glow{box-shadow:0 0 0 4px #f3d48c,0 0 22px #f3c64faa}
#wy3M .wy>b{display:block;font-size:19px;font-weight:900;margin-bottom:3px;color:#8A3D10}
#wy3M .wy:after{content:"${LINE}";display:block;margin-top:4px;padding-top:4px;border-top:1px dashed currentColor;font-size:15px;font-weight:800;color:#8A3D10}
#wy3M .btns{display:flex;gap:8px;margin-top:9px}
#wy3M .btns button{flex:1;padding:12px 6px;border-radius:12px;font-weight:900;font-size:17px;border:1.5px solid #c6a25d;touch-action:manipulation}
#wy3M .a{background:#5277CC;color:#fff3d6;box-shadow:0 3px 0 #c6a25d}#wy3M .b{background:#fff;color:#3E5FAE}
/* Courtroom Fashion Show */
#wy3M h3{margin:2px 0 2px;text-align:center;font:900 25px WYRound,'Noto Serif TC',serif;color:#3E5FAE}
#wy3M .sub{text-align:center;font-size:15px;font-weight:700;color:#4c6a5e;margin:0 0 8px}
#wy3M .gg{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
#wy3M .gw{perspective:600px;border:0;background:none;padding:0;touch-action:manipulation}
#wy3M .gw .in{position:relative;height:132px;transition:transform .55s cubic-bezier(.3,1.3,.5,1);transform-style:preserve-3d}
#wy3M .gw.f .in{transform:rotateY(180deg)}
#wy3M .gw .fa,#wy3M .gw .ba{position:absolute;inset:0;border-radius:14px;backface-visibility:hidden;-webkit-backface-visibility:hidden;border:2px solid #e2c27e;display:flex;flex-direction:column;align-items:center;justify-content:center}
#wy3M .gw .fa{background:linear-gradient(#f4fbf7,#e3f3ea)}
#wy3M .gw .fa svg{width:76px;height:84px}
#wy3M .gw .fa span{font:900 15px WYRound,system-ui;color:#5277CC;margin-top:2px}
#wy3M .gw .ba{transform:rotateY(180deg);background:#fff;padding:6px;text-align:center}
#wy3M .gw .ba b{font:900 20px WYRound,'Noto Serif TC',serif;color:#1F2E5C}
#wy3M .gw .ba i{font-style:normal;font:900 14px WYRound,system-ui;margin:2px 0 3px;padding:1px 8px;border-radius:999px;color:#fff}
#wy3M .gw .ba small{font-size:13px;font-weight:700;line-height:1.35;color:#4c5a54}
#wy3M .gw.me .ba{border-color:#d9a84e;box-shadow:0 0 0 3px #f3d48c}
#wy3M .say{display:flex;align-items:center;gap:8px;margin:8px 0 0;min-height:52px}
#wy3M .say img{width:74px;height:74px;object-fit:contain;flex:none}
#wy3M .say div{flex:1;background:#eef7f2;border:1.5px solid #9fd2b9;border-radius:14px;padding:8px 11px;font-size:16px;font-weight:700;color:#17402f;line-height:1.45}
#wy3M .say div.pop{animation:wyPopM .4s cubic-bezier(.3,1.5,.5,1)}
@keyframes wyPopM{0%{transform:scale(.85);opacity:0}100%{transform:none;opacity:1}}
#wy3M .fun{margin:7px 0 0;font-size:14px;font-weight:700;color:#6b5a3a;background:#fff8e6;border:1px dashed #e2c27e;border-radius:10px;padding:6px 9px;line-height:1.5}
`;
function ensure() {
  if (box) return; const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  box = document.createElement('div'); box.id = 'wy3M'; document.body.append(box);
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const a = b.dataset.a;
    if (a === 'close') close(); else if (a === 'again') { const v = box.querySelector('video'); if (v) { v.currentTime = 0; v.play().catch(() => { }) } box.querySelector('.wy').classList.remove('glow') } else if (a === 'gown') flip(+b.dataset.i, b) });
}
function close() { const v = box.querySelector('video'); if (v) { v.pause(); v.removeAttribute('src'); v.load() }   /* 12-14：關掉就放掉影片緩衝 */ box.classList.remove('open'); box.style.display = 'none'; box.innerHTML = '' }
function frame(inner) {
  const stars = Array.from({ length: 14 }, (_, i) => `<i style="left:${(i * 7.3 + 3) % 100}%;animation-duration:${9 + (i * 37 % 7)}s;animation-delay:-${i * 1.3}s;transform:scale(${.6 + (i % 4) * .2})"></i>`).join('');
  box.innerHTML = `<div class="stars">${stars}</div><div class="cur l"></div><div class="cur r"></div><div class="c"><div class="br"><img class="lg" alt="Wei & Yang International Law Firm" src="./office-logo-256.png"><div><b>Wei & Yang International Law Firm</b><small>YES, WE DO!</small></div></div><img class="peek" alt="Attorney Pochun Lin" src="${LIN}"><button class="x" data-a="close" aria-label="Close">×</button><div class="bd">${inner}</div></div>`;
  box.classList.remove('open'); box.style.display = 'flex'; box.offsetWidth; requestAnimationFrame(() => box.classList.add('open')); fanfare();
}
export function openVideo() {
  ensure();
  frame(`<div class="rib">2026 Taipei Bar Association　Pro Bono Attorney</div>
  <div class="row"><div class="vid"><video src="${VIDEO}" playsinline controls preload="auto"></video></div>
  <div class="cards">${CARDS.map(c => `<div class="cd"><b>${esc(c[0])}</b><small>${esc(c[1])}</small></div>`).join('')}</div></div>
  <div class="wy"><b>How Wei & Yang Can Help</b>${esc(HELP_V[lastV = pickH(HELP_V, lastV)])}</div>
  <div class="btns"><button class="a" data-a="again">Watch again</button><button class="b" data-a="close">Back to the office</button></div>`);
  const v = box.querySelector('video');
  v.addEventListener('ended', () => box.querySelector('.wy').classList.add('glow'));
  setTimeout(() => v.play().catch(() => { }), 900);
  box.querySelectorAll('.cd').forEach((c, i) => setTimeout(() => { c.classList.add('on'); ding() }, 1100 + i * 380));
}
function gownSvg(color) { return `<svg viewBox="0 0 100 110" aria-hidden="true"><path d="M34 10 L18 18 L3 48 L20 57 L27 45 L24 101 Q50 108 76 101 L73 45 L80 57 L97 48 L82 18 L66 10 L59 18 L41 18Z" fill="#24282d" stroke="#101418" stroke-width="2" stroke-linejoin="round"/><path d="M34 10 L43 28 L50 35 L57 28 L66 10 M43 28 L45 100 M57 28 L55 100 M9 46 L22 52 M78 52 L91 46" fill="none" stroke="${color}" stroke-width="6" stroke-linejoin="round"/></svg>` }
let flipped = new Set();
export function openGowns() {
  ensure(); flipped = new Set();
  frame(`<h3>Courtroom Fashion Show</h3><p class="sub">All robes are black. The trim tells you who’s who. Tap to see!</p>
  <div class="gg">${GOWNS.map((g, i) => `<button class="gw${g[0] === 'Attorney' ? ' me' : ''}" data-a="gown" data-i="${i}"><div class="in"><div class="fa">${gownSvg(g[2])}<span>${g[1]}</span></div><div class="ba"><b>${g[0]}</b><i style="background:${g[2] === '#ffffff' ? '#9aa5ad' : g[2]}">${g[1]}</i><small>${g[3]}</small></div></div></button>`).join('')}</div>
  <div class="say"><div><b style="display:block;font-size:13px;color:#5277CC">Attorney Pochun Lin</b><span id="wy3Msay">Of these six robes, I wear one every time I’m in court. Can you guess which?</span></div></div>
  <p class="fun">Lawyers joke that robes should never be washed or the luck washes out. Just a fun tradition. Attorney Pochun Lin’s robe gets cleaned regularly.</p>
  <div class="wy"><b>How Wei & Yang Can Help</b>${esc(HELP_G[lastG = pickH(HELP_G, lastG)])}</div>
  <div class="btns"><button class="b" data-a="close">Back to the office</button></div>`);
}
function flip(i, b) {
  if (b.classList.contains('f')) return; b.classList.add('f'); flipped.add(i); tone(988, 0, .12, .05); tone(1319, .06, .16, .04);
  const g = GOWNS[i], s = box.querySelector('#wy3Msay');
  const t = g[0] === 'Attorney' ? 'Correct! I wear the white-trimmed attorney’s robe.' : flipped.size === GOWNS.length ? 'Now you know all six. You’ll spot them at a glance in court!' : `This is the${g[0]}’s robe. Can you find mine?`;
  s.textContent = t; s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop');
}
