// v509 開場卡（各島一開始的介紹）統一新樣式（陳老闆 2026-11-21 定案）
// 胖胖圓角、奶油白厚外圈、金框、珍珠奶油底；頂上 Logo 金章；右上整顆太陽會發光；兩側胖麥穗；小太陽開頭；胖金色按鈕
// 只換外觀，原本的按鈕（含點擊功能）原封不動搬進新外框
const GOLD = 'linear-gradient(#FFEFB8,#E9C46A 35%,#C08A2E 70%,#F3D27A)';
const SUB = 'Taiwan & US Attorney | Former Listed Co. GC';
const CASTLE_POINTS = [['Latte Art', 'The coffee spills the beans'], ['Headlines', 'Wei & Yang made the news'], ['Printer Revolt', 'Send the snack to the rescue'], ['Boss Talk', 'Who dares nap?'], ['Seal Rhythm', 'Even stamping has a beat'], ['Find the Lawyer', 'Can you catch Attorney Pochun Lin?'], ['Coffee Count', 'The machine gives up first'], ['Raise Tower', 'Stack until the boss sweats'], ['Legal Persona', 'Which legal type are you?']];/* 12-03 加人格有法度 *//* 陳老闆 11-21 10:48 定稿 */
const sunIcon = s => `<svg width="${s}" height="${s}" viewBox="-14 -14 28 28" style="flex:none">${Array.from({ length: 8 }, (_, k) => `<path d="M0 -8 Q2 -11 0 -13 Q-2 -11 0 -8Z" fill="#FFB53A" transform="rotate(${k * 45})"/>`).join('')}<circle r="6.5" fill="#FFC94A" stroke="#D88A1A" stroke-width="1"/></svg>`;
const bigSun = `<div class="wyc-glow"></div><svg class="wyc-sun" width="70" height="70" viewBox="-30 -30 60 60">${Array.from({ length: 12 }, (_, k) => `<path d="M0 -15 Q4.5 -21 0 -27 Q-4.5 -21 0 -15Z" fill="#FFB53A" transform="rotate(${k * 30})"/>`).join('')}<circle r="14" fill="#FFC94A" stroke="#D88A1A" stroke-width="1.4"/><ellipse cx="-4" cy="-6" rx="5" ry="2.4" fill="#fff" opacity=".6"/></svg>`;
const GR = 'M0,-8 C3.4,-5 3.6,2.5 0,6.5 C-3.6,2.5 -3.4,-5 0,-8Z';
function wheat(H) {
  const P = []; for (let k = 0; k <= 100; k++) { const t = k / 100; P.push([30 - 22 * Math.sin(t * Math.PI * .9), H - 8 - (H - 30) * t]); }
  let s = `<path d="M${P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L')}" stroke="#C9963C" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  for (let i = 3; i < P.length - 3; i += 7) {
    const [x, y] = P[i], [x2, y2] = P[i + 2]; const d = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI; const sc = 1.7 - .5 * (i / P.length);
    for (const side of [1, -1]) { const a = d + side * 32, ar = a * Math.PI / 180; const gx = x + 6.5 * sc * Math.cos(ar), gy = y + 6.5 * sc * Math.sin(ar);
      s += `<path d="${GR}" fill="url(#wycg)" stroke="#A47729" stroke-width=".5" transform="translate(${gx.toFixed(1)} ${gy.toFixed(1)}) rotate(${(a + 90).toFixed(0)}) scale(${sc.toFixed(2)})"/>`; }
  }
  const [x, y] = P[P.length - 1], [x2, y2] = P[P.length - 4]; const d = Math.atan2(y - y2, x - x2) * 180 / Math.PI;
  s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(d + 90).toFixed(0)})"><path d="${GR}" fill="url(#wycg)" stroke="#A47729" stroke-width=".5" transform="scale(.85)"/><line x1="0" y1="-6" x2="-3.5" y2="-17" stroke="#C9963C" stroke-width=".7"/><line x1="0" y1="-6" x2="0" y2="-17" stroke="#C9963C" stroke-width=".7"/><line x1="0" y1="-6" x2="3.5" y2="-17" stroke="#C9963C" stroke-width=".7"/></g>`;
  return `<svg width="40" height="${H}" viewBox="0 0 40 ${H}" style="overflow:visible"><defs><linearGradient id="wycg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1C2"/><stop offset=".5" stop-color="#E7BF66"/><stop offset="1" stop-color="#B98A34"/></linearGradient></defs>${s}</svg>`;
}
let styled = false;
function css() {
  if (styled) return; styled = true;
  const st = document.createElement('style');
  st.textContent = `
.wyc{background:transparent!important;border:0!important;box-shadow:none!important;padding:44px 30px 12px!important;overflow:visible!important;max-height:none!important;width:min(92vw,360px)!important;font:14px/1.5 WYRound,"PingFang TC","Noto Sans TC",system-ui,sans-serif!important;color:#5A3D14!important}
.wyc-out{position:relative;padding:7px;border-radius:36px;background:#FFFDF7;box-shadow:0 8px 22px rgba(20,12,0,.45)}
.wyc-gold{padding:5px;border-radius:30px;background:${GOLD}}
.wyc-in{border-radius:25px;background:linear-gradient(#FFFBF2,#F6E7C9);padding:38px 14px 12px;box-shadow:inset 0 3px 0 rgba(255,255,255,.8);}
.wyc-crest{position:absolute;left:50%;top:-35px;transform:translateX(-50%);width:70px;height:70px;border-radius:50%;background:#FFFDF7;box-shadow:0 4px 10px rgba(42,26,5,.35);display:flex;align-items:center;justify-content:center;z-index:3}
.wyc-crest>div{width:62px;height:62px;border-radius:50%;background:${GOLD};display:flex;align-items:center;justify-content:center}
.wyc-crest>div>div{width:50px;height:50px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#FFF8E6,#E8CF98);display:flex;align-items:center;justify-content:center}
.wyc-crest img{width:38px;height:38px;object-fit:contain;filter:brightness(.72) saturate(1.2)}
.wyc-glow{position:absolute;right:-48px;top:-52px;width:136px;height:136px;border-radius:50%;background:radial-gradient(circle,rgba(255,220,120,.85) 0%,rgba(255,205,95,.4) 38%,rgba(255,200,90,0) 70%);z-index:4;pointer-events:none}
.wyc-sun{position:absolute;right:-16px;top:-20px;z-index:5;filter:drop-shadow(0 2px 2px rgba(106,58,0,.35));pointer-events:none}
.wyc-wl,.wyc-wr{position:absolute;bottom:-4px;z-index:4;pointer-events:none}.wyc-wl{left:-30px}.wyc-wr{right:-30px;transform:scaleX(-1)}
.wyc h3{margin:0!important;text-align:center;font-size:19px!important;line-height:1.35;font-weight:900;letter-spacing:1px;color:#6B3E12!important}
.wyc-sub{text-align:center;font-size:11.5px;color:#8A6424;margin-top:2px}
.wyc-dots{display:flex;justify-content:center;gap:5px;margin:7px 0 2px}.wyc-dots span{width:6px;height:6px;border-radius:50%;background:#E0B45A}
.wyc-row{white-space:normal;display:flex;gap:7px;align-items:flex-start;margin:var(--wyc-gap,9px) 0;font-weight:700;font-size:var(--wyc-fs,14.5px);line-height:1.35}.wyc-row svg{margin-top:2px}.wyc-row b{color:#6B3E12}
.wyc button.wyc-go{display:block;margin:10px auto 0!important;width:170px!important;padding:8px 0!important;border-radius:28px!important;border:0!important;font-size:16px!important;font-weight:900!important;color:#5A3D14!important;background:${GOLD}!important;box-shadow:inset 0 0 0 3px #FFF3C8,0 4px 0 #A97C2E,0 6px 8px rgba(42,26,5,.3)!important;cursor:pointer}
.wyc .wyc-keep{margin-top:6px}`;
  document.head.append(st);
}
// el：原本的介紹卡；opt.points：要換的重點（城堡用新三點）；其他島保留原本內容只換外觀
export function restyle(el, opt = {}) {
  if (!el || el.dataset.wyc) return; el.dataset.wyc = '1'; css();
  const h3 = el.querySelector('h3'); const title = h3 ? h3.textContent.replace(/！$/, '') : 'Welcome';
  const btn = el.querySelector('button');
  // 陳老闆 11-21：每座島同一格式——一行一個互動名稱，不寫說明、不寫「點擊」
  const SHORT = {"welcome sofa": "A little legal backstory", "refreshment corner": "Coffee with a legal twist", "glass elevator": "Pick 1F, 2F or 3F", "2f copier": "Chat with the green snack", "2f staff": "Staff-only chat", "grand 3f door": "Is the boss in?", "reception desk": "Everyday fun chat", "filing desk": "Filings and deadlines", "court fees": "Fee calculator", "be the judge": "Draw a case", "court levels": "How appeals work", "settlement": "Mediation and settlement", "us courtroom": "Juries and lay judges", "medical dispute negotiation": "Mediation and settlement", "medical records explorer": "Check the records", "medical records": "Records and evidence", "first response": "What to do right away", "mediation": "Medical mediation", "x-ray medical review": "Expert evidence", "expert review": "Expert evidence", "ecg event replay": "Scenario quiz", "captain payday": "Character chat", "prince hamlet": "Character chat", "vip lounge": "A guest’s first step"};/* 陳老闆 11-21：說明縮短成一行，意思不變 */
  const esc = t => t.replace(/[&<>]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]));
  const rows = opt.points ? opt.points.map(([a, b]) => ({ html: '<b>' + esc(a) + '</b>: ' + esc(b) })) : [...el.querySelectorAll('p')].map(p => { const all = p.textContent.replace(/點擊/g, '').trim(); const m = all.match(/^([^：:]+)[：:]\s*(.*)$/); if (!m) return { html: esc(all.replace(/。$/, '')) }; const nm = m[1].trim().replace(/^Tap\s+(the\s+)?/i, '').replace(/^./, c => c.toUpperCase()); return { html: '<b>' + esc(nm) + '</b>: ' + esc(SHORT[nm.toLowerCase()] || m[2].replace(/[。.]$/, '').trim()) }; }).filter(r => r.html);
  const keep = [...el.children].filter(n => n !== h3 && n !== btn && n.tagName !== 'P' && !(n.tagName === 'DIV' && /WEI &amp; YANG|德威陽國際法律事務所/.test(n.innerHTML)));
  el.classList.add('wyc'); el.innerHTML = '';
  const out = document.createElement('div'); out.className = 'wyc-out';
  out.innerHTML = `<div class="wyc-gold"><div class="wyc-in"><h3></h3><div class="wyc-sub">${SUB}</div><div class="wyc-dots">${'<span></span>'.repeat(5)}</div><div class="wyc-rows"></div><div class="wyc-keep"></div></div></div>
<div class="wyc-crest"><div><div><img src="office-logo-256.png" alt="Wei & Yang logo"></div></div></div>${bigSun}<div class="wyc-wl">${wheat(220)}</div><div class="wyc-wr">${wheat(220)}</div>`;
  out.querySelector('h3').textContent = title;
  const R = out.querySelector('.wyc-rows');
  rows.forEach(r => { const d = document.createElement('div'); d.className = 'wyc-row'; d.innerHTML = sunIcon(20) + '<span></span>'; d.querySelector('span').innerHTML = r.html; R.append(d); });
  const K = out.querySelector('.wyc-keep'); keep.forEach(n => K.append(n));
  if (btn) { btn.classList.add('wyc-go'); out.querySelector('.wyc-in').append(btn); }
  el.append(out);
  // 舊樣式用 #id!important 寫死顏色，這裡用行內 !important 蓋過去
  const imp = (n, o) => { if (n) for (const k in o) n.style.setProperty(k, o[k], 'important'); };
  imp(el, { background: 'transparent', border: '0', 'box-shadow': 'none', padding: '44px 20px 12px', overflow: 'visible', 'max-height': 'none', width: 'min(94vw,380px)', color: '#5A3D14' });
  imp(out.querySelector('h3'), { color: '#6B3E12', 'border-bottom': '0', 'padding-bottom': '0', 'font-size': '16px', 'line-height': '1.25', margin: '0', 'text-align': 'center', 'font-weight': '900', 'white-space': 'normal', 'letter-spacing': '0' });
  out.querySelectorAll('.wyc-row, .wyc-row span, .wyc-keep, .wyc-keep *').forEach(n => imp(n, { color: '#5A3D14' }));
  out.querySelectorAll('.wyc-row b, .wyc-row strong').forEach(n => imp(n, { color: '#8A4A12', background: 'transparent' }));
  // 一頁看完：重點多的島，字和行距自動縮小（內容不刪）
  // 每座島卡片一樣大：重點區固定高度（最多 7 行），字級一樣
  el.style.setProperty('--wyc-fs', '12.5px'); el.style.setProperty('--wyc-gap', '2px');/* 12-17 英文版：英文比中文長、每項斷兩行，卡片高過可視範圍要往下滑 → 英文字 12.5→11.5、間距 3→2，整張一個畫面看完 */ R.style.minHeight = (8 * 22) + 'px'; /* 12:3x 陳老闆核准：指南卡縮小變短（字 14→12.5、行距 1.45→1.35、間距 6→3、內距與 Logo 金章、按鈕等比縮），樣式不變 */
  imp(el, { top: '50%', 'max-height': 'none' });
  if (btn) imp(btn, { display: 'block', margin: '10px auto 0', width: '170px', padding: '8px 0', 'border-radius': '28px', border: '0', 'font-size': '16px', 'font-weight': '900', color: '#5A3D14', background: GOLD, 'box-shadow': 'inset 0 0 0 3px #FFF3C8,0 4px 0 #A97C2E,0 6px 8px rgba(42,26,5,.3)', float: 'none', position: 'static' });
  /* 12:3x 陳老闆核准：整張（含上方 Logo 金章、右上太陽、下方「開始探索」）一定在手機一個畫面內，不用滑：卡片一出現或畫面大小改變就量，比可見高度（扣上下各 12px）還高就整張等比縮小（以卡片中心縮，位置不變） */
  const fit = () => { if (!el.isConnected || getComputedStyle(el).display === 'none') return; /* 12-17 英文版：英文較長，每項先縮字到一行放得下（12.5→最小 10.5px），還放不下才換行；整張一個畫面看完 */ try { R.querySelectorAll('.wyc-row').forEach(d => { d.style.removeProperty('font-size'); const lh = () => parseFloat(getComputedStyle(d).fontSize) * 1.35; let fs = parseFloat(getComputedStyle(d).fontSize); const sp = d.querySelector('span'); while (sp && sp.offsetHeight > lh() * 1.5 && fs > 10.5) { fs -= .5; d.style.setProperty('font-size', fs + 'px', 'important') } if (sp && sp.offsetHeight > lh() * 1.5) d.style.removeProperty('font-size') }) } catch (e) { } el.style.scale = ''; const r = el.getBoundingClientRect(); if (!r.height) return; const vh = (window.visualViewport && visualViewport.height) || innerHeight, top = r.top - 20, bot = r.bottom, H = bot - top, need = vh - 24; el.style.scale = H > need ? String(Math.max(.6, need / H)) : '' };
  try { new ResizeObserver(fit).observe(el) } catch (e) { } addEventListener('resize', fit); try { window.visualViewport && visualViewport.addEventListener('resize', fit) } catch (e) { } el._wycFit = fit;
}
export const CASTLE = CASTLE_POINTS;
