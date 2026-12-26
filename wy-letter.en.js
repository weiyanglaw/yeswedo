// v509 互動視窗統一外框「德威陽信紙」（陳老闆 2026-11-21 定案 E 款，印章改麥穗）
// 只換外框：Logo 信頭＋Law Firm名、右上島色郵票、奶油信紙、右側一株麥穗、底部署名條、金色圓鈕關閉
// 內容、遊戲、按鈕功能完全不動；大法官席（wyJustice）永遠照定稿，不套用
const GOLD = 'linear-gradient(#FFEFB8,#E9C46A 35%,#C08A2E 70%,#F3D27A)';
const ISLE = {
  lit: ['Resolution Island', '#EF9B6B', '#B85733', 'COURT'], med: ['Care Island', '#5CBF9B', '#25725A', 'CARE'], fam: ['Harmony Island', '#D46F84', '#8A2C46', 'HARMONY'],
  biz: ['Venture Island', '#9A80D0', '#563C8C', 'VENTURE'], know: ['Law Quest Island', '#3C93B6', '#1F5F78', 'QUEST'], castle: ['Law Firm', '#5277CC', '#1A2C66', 'FIRM'],
};
// 視窗外層 id → 島
const MAP = { wyBench: 'lit', wyJusticeLink: 'lit', wyJustice: 'lit', 'wy-lit-games': 'lit', wyLitigationInfo433: 'lit', wyFee: 'lit', wyFiling: 'lit', wyMediation: 'lit', wyMedicalExperience: 'med', wyMedRecords: 'med', wyFamPlay: 'fam', wyBizPlay: 'biz', wyFamilyExperience: 'fam', wy410BusinessPanel: 'biz', wyRC: null, wy3MovieModal: 'castle', wy317Overlay: 'castle', wyLF: 'castle', wy3M: 'castle', wy3P: 'castle', wy3U: 'castle', wy3B: 'castle', wy3L: 'castle', wy3F: 'castle', wyLobbyDialog: 'castle', wyInfo: null, wy3Intro: 'castle', wy507Short: 'castle', wy345Intro: 'castle', wyTerms: 'castle', wyWX: 'castle', wyPs: 'castle' };/* v553 法律人格鑑定也用統一信紙框（城堡寶藍） */
const SKIP = new Set([]); /* v515 陳老闆：Resolution Island全部用信紙外框，大法官席、正義女神也一樣 */
const GR = 'M0,-8 C3.4,-5 3.6,2.5 0,6.5 C-3.6,2.5 -3.4,-5 0,-8Z';
function wheatSVG() {
  const P = []; for (let k = 0; k <= 50; k++) { const t = k / 50; P.push([10 + 4 * Math.sin(t * 2), 70 - 60 * t]); }
  let s = `<path d="M${P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L')}" stroke="#C9963C" stroke-width="1.6" fill="none"/>`;
  for (let i = 3; i < P.length - 3; i += 6) { const [x, y] = P[i], [x2, y2] = P[i + 2]; const d = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI; const sc = 1.3 - .35 * i / P.length;
    for (const side of [1, -1]) { const a = d + side * 32, ar = a * Math.PI / 180; s += `<path d="${GR}" fill="url(#wlg)" stroke="#A47729" stroke-width=".5" transform="translate(${(x + 6 * sc * Math.cos(ar)).toFixed(1)} ${(y + 6 * sc * Math.sin(ar)).toFixed(1)}) rotate(${(a + 90).toFixed(0)}) scale(${sc.toFixed(2)})"/>`; } }
  return `<svg width="30" height="80" viewBox="0 0 30 80"><defs><linearGradient id="wlg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1C2"/><stop offset=".5" stop-color="#E7BF66"/><stop offset="1" stop-color="#B98A34"/></linearGradient></defs>${s}</svg>`;
}
const imp = (n, o) => { if (n) for (const k in o) n.style.setProperty(k, o[k], 'important'); };
function islandNow() { try { const f = window.__wyIsleOf; if (f) return f(); } catch (e) { } return 'castle'; }
function panelOf(shell) {
  // 外層本身就是卡片（不是全螢幕暗底）就直接用；否則找裡面最大的那張卡片
  /* v523 已套過外框就沿用同一張，避免視窗變高後又在內層再套一層 */
  if (shell.dataset.wyLetter) return shell; { const d = shell.querySelector('[data-wy-letter]'); if (d) return d; }
  const r0 = shell.getBoundingClientRect(); if (r0.width < innerWidth * .97 || r0.height < innerHeight * .9) return shell;
  const kids = [...shell.children].filter(n => n.nodeType === 1 && n.tagName !== 'STYLE' && n.tagName !== 'SCRIPT');
  const withBtn = kids.filter(n => n.querySelector('button')); const pool = withBtn.length ? withBtn : kids;
  let best = null, area = 0; for (const n of pool) { const r = n.getBoundingClientRect(); if (r.width * r.height > area) { area = r.width * r.height; best = n; } }
  return area > 200 * 120 ? best : null;
}
function closeBtnOf(panel) {
  const bs = [...panel.querySelectorAll('button')];
  return bs.find(b => (/^[×✕x✖]$|關閉|Close|✕/.test(b.textContent.trim()) && b.textContent.trim().length <= 6 || /^[×✕✖] ?Back\b/.test(b.textContent.trim()) && b.textContent.trim().length <= 48)) || bs.find(b => /(^|[\s_-])(close|x)(\s|$)|Close/.test(b.className + '') && b.textContent.trim().length <= 24);/* 英文：中文 6 字內的關閉鈕（例：返回法院），英文約 24 字（Back to court），一樣換成右上叉叉 */
}
const SUN = '<svg viewBox="0 0 24 24" width="22" height="22" style="flex:none"><g fill="#F6B92B"><circle cx="12" cy="12" r="5.6" fill="#FFD24D" stroke="#F0A81E" stroke-width="1"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M12 1.2 L13.6 4.6 L10.4 4.6Z" transform="rotate(${a} 12 12)"/>`).join('') + '</g></svg>';
const mix = (h, w, t) => { const c = parseInt(h.slice(1), 16), r = (c >> 16) & 255, g = (c >> 8) & 255, b = c & 255, W = parseInt(w.slice(1), 16), R = (W >> 16) & 255, G = (W >> 8) & 255, B = W & 255; const f = x => Math.round(x).toString(16).padStart(2, '0'); return '#' + f(r + (R - r) * t) + f(g + (G - g) * t) + f(b + (B - b) * t); };
const lum = c => { const m = String(c).match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/); if (!m) return 1; if (m[4] !== undefined && +m[4] < .3) return 1; return (.299 * m[1] + .587 * m[2] + .114 * m[3]) / 255; };
/* v524 陳老闆 11-24 定稿「信紙動森花邊v2」：全站信紙同一款，只換島色、標題、郵票 */
function scal(top, box) { const L = 'var(--wyL)', S = 'var(--wyL2)';
  /* 12-20 陳老闆：四角花邊不能凸出框外 → 每一層都裁在信紙內（原本只有最後一層有 padding-box，其餘畫進透明金框，圓角處凸出） */
  if (box) { const r = scal(top), out = []; let d = 0, b = 0; for (let i = 0; i < r.length; i++) { const c = r[i]; if (c === '(') d++; else if (c === ')') d--; else if (c === ',' && !d) { out.push(r.slice(b, i)); b = i + 1; } } out.push(r.slice(b)); return out.map(l => l.trim() + ' ' + box).join(','); }
  return top ? `linear-gradient(${L},${L}) 0 0/100% 7px no-repeat,repeating-linear-gradient(90deg,#fff 0 7px,transparent 7px 12px) 0 3px/100% 2px no-repeat,radial-gradient(circle at 10px 0,${L} 9.5px,transparent 10px) 0 6px/20px 12px repeat-x,radial-gradient(circle at 10px 0,${S} 9.5px,transparent 10px) 0 9px/20px 12px repeat-x`
    : `linear-gradient(${L},${L}) 0 100%/100% 7px no-repeat,repeating-linear-gradient(90deg,#fff 0 7px,transparent 7px 12px) 0 calc(100% - 3px)/100% 2px no-repeat,radial-gradient(circle at 10px 12px,${L} 9.5px,transparent 10px) 0 calc(100% - 6px)/20px 12px repeat-x,radial-gradient(circle at 10px 12px,${S} 9.5px,transparent 10px) 0 calc(100% - 9px)/20px 12px repeat-x`; }
function styleBtns(panel) {
  for (const b of panel.querySelectorAll('button')) {
    if (b.dataset.wylB || b.closest('.wyl-foot') || b.dataset.wylBody) continue;
    const r = b.getBoundingClientRect(); if (!r.width) continue; b.dataset.wylB = '1';
    if (r.width < 64 || r.height < 26 || b.closest('canvas,.jl-row,.wyl-keep') || /^[×✕x✖]$/.test(b.textContent.trim())) continue;
    const cs = getComputedStyle(b); const dark = cs.backgroundImage !== 'none' ? true : lum(cs.backgroundColor) < .72;
    b.classList.add(dark ? 'wyl-b1' : 'wyl-b2');
    const f = b.firstElementChild; if (!dark && f && f.tagName === 'B' && /^[A-D]$/.test(f.textContent.trim())) f.classList.add('wyl-abc');
  }
}
function dress(shell, key) {
  const panel = panelOf(shell); if (!panel) return;
  if (panel.dataset.wyLetter && panel.querySelector(':scope > .wyl-stamp')) {
    if (!key && shell.dataset.isle && panel.dataset.wylIsle !== shell.dataset.isle) { const I = ISLE[shell.dataset.isle] || ISLE.castle; panel.dataset.wylIsle = shell.dataset.isle; setVars(panel, I); const sp = panel.querySelector(':scope > .wyl-stamp span'); if (sp) sp.textContent = I[0]; const hh = panel.querySelector('.wyl-title'); if (hh) hh.style.setProperty('color', I[2], 'important'); }
    return; }
  panel.dataset.wyLetter = '1';
  const isle = ISLE[key || shell.dataset.isle || islandNow()] || ISLE.castle; panel.dataset.wylIsle = shell.dataset.isle || '';
  setVars(panel, isle);
  const wasPos = getComputedStyle(panel).position;
  const pcs = getComputedStyle(panel); const padL = parseFloat(pcs.paddingLeft) || 0, padR = parseFloat(pcs.paddingRight) || 0, padT = parseFloat(pcs.paddingTop) || 0, padB = parseFloat(pcs.paddingBottom) || 0;
  imp(panel, {
    border: '8px solid transparent', 'border-radius': '34px',
    background: `${scal(true, 'padding-box')},${scal(false, 'padding-box')},linear-gradient(#FFFBF2,#FFFBF2) padding-box,${GOLD} border-box`,
    'box-shadow': 'inset 0 0 0 1.5px #8A6424,0 7px 0 #C99A45,0 14px 22px rgba(20,12,0,.35)', color: '#4A3420',
    'padding-top': (padT + 24) + 'px', 'padding-bottom': (padB + 22) + 'px',
    ...(wasPos === 'static' ? { position: 'relative' } : {}),
  });
  panel.classList.add('wyl-pop');
  // 郵票：鋸齒花邊做在島色郵票本身、內側細奶油框、微斜、陰影
  const stamp = document.createElement('div'); stamp.className = 'wyl-stamp';
  stamp.innerHTML = `<div class="wyl-si"><img src="office-logo-256.png" alt=""><span>${isle[3] || isle[0]}</span></div>`;/* 英文郵票只放一個字（中文三個字），不擠成兩行 */
  for (const im of panel.querySelectorAll('img[src*="logo"]')) { let p = im.parentElement; for (let k = 0; k < 3 && p && p !== panel && !/德威陽|Wei & Yang/.test(p.textContent || ''); k++) p = p.parentElement; if (!p || p === panel || im.closest('.wyl-keep')) continue; const t = (p.textContent || '').trim(); if (!/德威陽|Wei & Yang/.test(t) || t.length >= 90 || p.querySelectorAll('h1,h2,h3,h4').length) continue;
    if (!p.querySelector('button')) { imp(p, { display: 'none' }); continue; }
    for (const c of [...p.children]) if (!c.matches('button') && !c.querySelector('button')) imp(c, { display: 'none' });
    imp(p, { height: '0', 'min-height': '0', padding: '0', margin: '0', border: '0', overflow: 'visible', background: 'none', 'box-shadow': 'none' }); }
  let heading = [...panel.querySelectorAll('h1,h2,h3,h4')].find(h => h.offsetParent && h.textContent.trim().length <= 48);
  if (!heading) {
    heading = [...panel.querySelectorAll('[id*="Title"],[class*="Title"],[class*="title"]')].find(n => n.offsetParent && !n.closest('button') && n.textContent.trim().length <= 48 && !n.querySelector('p,div')) || [...panel.querySelectorAll('div,p,strong,b,span')].find(n => { if (!n.offsetParent || n.closest('button,.rib') || n.children.length > 2) return false; const t = n.textContent.trim(); if (!t || t.length > 48 || /Wei & Yang International Law Firm/.test(t)) return false; const cs = getComputedStyle(n); return parseFloat(cs.fontSize) >= 14 && (parseInt(cs.fontWeight) || 400) >= 700; });
  }
  const peek = shell.querySelector('img.peek,[id$="Lin"]'); const peekMode = !!peek; const hdPeek = false;/* 12-20 陳老闆 A 款：人物改站框上緣左側，叉叉、郵票、抬頭全部跟其他島同一格式 */
  const head = document.createElement('div'); head.className = 'wyl-head';
  head.style.cssText = `display:flex;align-items:center;gap:8px;padding-right:${hdPeek ? 84 : 50}px;text-align:left;${hdPeek ? 'align-self:stretch;box-sizing:border-box;' : ''}`;/* 12-14 3 樓：Attorney Pochun Lin站到框外上緣，抬頭只需讓出郵票的位置，靠左排 */
  head.innerHTML = `<img src="office-logo-256.png" alt="" style="width:62px;height:62px;margin:-6px -4px -6px -8px;object-fit:contain;flex:none;filter:brightness(.72) saturate(1.2)"><div class="wyl-ht" style="min-width:0;flex:1"><div class="wyl-firm">Wei &amp; Yang<small>INTERNATIONAL LAW FIRM</small></div></div>`;
  const rule = document.createElement('div'); rule.className = 'wyl-rule';
  rule.style.cssText = `height:3px;background:${GOLD};margin:8px ${hdPeek ? 0 : 84}px 6px 0;border-radius:2px`;
  if (heading) { let anc = heading; while (anc.parentElement && anc.parentElement !== panel) anc = anc.parentElement; anc.before(head); head.after(rule);
    const tw = document.createElement('div'); tw.className = 'wyl-tw'; tw.innerHTML = SUN; rule.after(tw); tw.append(heading); heading.classList.add('wyl-title');
    imp(heading, { margin: '0', color: isle[2], 'font-size': heading.textContent.trim().length > 30 ? '15px' : heading.textContent.trim().length > 20 ? '17px' : '20px', width: 'auto', 'max-width': 'none', display: 'block', 'font-weight': '900', 'line-height': '1.3', 'text-align': 'left', 'font-family': "'PingFang TC','Noto Sans TC',system-ui", padding: '0', 'letter-spacing': '0', background: 'none' });
    if (padL < 8) { tw.style.marginLeft = '14px'; }
    if (hdPeek) tw.style.marginRight = '0';
  } else { const first = [...panel.children].find(n => n.nodeType === 1 && !n.matches('button,style,script')); first ? first.before(head) : panel.prepend(head); head.after(rule); }
  panel.append(stamp);
  if (padL < 8) { head.style.marginLeft = '14px'; rule.style.marginLeft = '14px'; }
  if (hdPeek) stamp.classList.add('wyl-peek');
  /* 12-14 19:2x 陳老闆：3 樓Attorney Pochun Lin改 A 型（全站同一組全身圖、同比例），一律腳踩框上緣右上角，不壓名字、不踩郵票 */
  if (peekMode) { panel.dataset.wylPeek = '1'; panel.style.setProperty('margin-top', '84px', 'important');/* 12-20：人物站在框上緣，視窗往下讓出人物的高度，整個（含人物）一頁放得下 */ const who = +(peek.dataset && peek.dataset.who) || 0; const fz = window.wyFigSize ? window.wyFigSize(who) : { w: 78, h: 89 }; peek.src = window.wyFigSrc ? window.wyFigSrc(who) : 'wy-cm-full-staff' + who + '.png';
    let tx = 0; const put = () => { try { if (!peek.isConnected || !panel.offsetParent) return; const P = panel.getBoundingClientRect(); const S = peek.style;
      if (hdPeek) { const lg = head.firstElementChild; if (lg) { const L = lg.getBoundingClientRect().left - tx; tx = Math.min(0, Math.round(P.left + 26 - L)); head.style.transform = tx ? `translateX(${tx}px)` : ''; } }/* 抬頭靠左，名字和郵票之間留空 */ S.setProperty('width', fz.w + 'px', 'important'); S.setProperty('height', fz.h + 'px', 'important'); S.setProperty('object-fit', 'contain', 'important');
      if (getComputedStyle(peek).position === 'fixed') { S.setProperty('left', (P.left + 22) + 'px', 'important'); S.setProperty('top', (P.top + 6 - fz.h) + 'px', 'important'); S.setProperty('right', 'auto', 'important') }
      else { const op = (peek.offsetParent || document.body).getBoundingClientRect(); S.setProperty('top', (P.top + 6 + (+(peek.dataset && peek.dataset.dy) || 0) - fz.h - op.top) + 'px', 'important'); S.setProperty('left', (P.left + 22 - op.left) + 'px', 'important'); S.setProperty('right', 'auto', 'important') } } catch (e) { } };
    /* 12-15 03:3x 陳老闆：人物站在框上時，框上方也要有名牌（跟有法度／無法度確認框同一款藍色緞帶） */
    try { if (false && !panel.querySelector('.wyl-nm')) {/* 12-20 陳老闆：框上的名牌（林律師）拿掉 */ const NM = ['Attorney Pochun Lin', 'Professor Dream', 'Prince Hamlet', 'Captain Payday'][+(peek.dataset && peek.dataset.who) || 0]; const nm = document.createElement('b'); nm.className = 'wyl-nm'; nm.textContent = NM; nm.style.cssText = "position:absolute;left:50%;top:-20px;transform:translateX(-50%);padding:6px 30px;margin:0;background:linear-gradient(var(--wyRibA,#6C8FDB),var(--wyRibB,#4F72C4) 55%,var(--wyRibC,#3A5AA8));color:#FFF8EA;font:900 15px/1.2 WYRound,'Noto Sans TC',sans-serif;letter-spacing:1px;border:2.5px solid #fff;box-shadow:0 0 0 2.5px #E6C27A,0 4px 0 2.5px #C99A45;clip-path:polygon(0 0,100% 0,94% 50%,100% 100%,0 100%,6% 50%);white-space:nowrap;z-index:3;pointer-events:none"; if (getComputedStyle(panel).position === 'static') panel.style.position = 'relative'; panel.appendChild(nm) } } catch (e) { }
    requestAnimationFrame(put); for (const t of [120, 400, 800, 1300, 2000]) setTimeout(put, t); window.addEventListener('resize', put); }/* 視窗進場動畫期間位置會變，多量幾次 */
  // 底部膠囊條＋兩端小太陽＋LINE 果凍鈕
  const foot = document.createElement('div'); foot.className = 'wyl-foot';
  foot.innerHTML = `${SUN}<span>Wei & Yang International Law Firm</span><a href="https://line.me/R/ti/p/@wylaw" target="_blank" rel="noopener">LINE @wylaw</a>${SUN}`;
  if (padL < 8) foot.style.margin = '12px 14px 4px';
  panel.append(foot);
  // 免責小字移到最下面
  const note = [...panel.querySelectorAll('div,p,small')].find(n => n.children.length === 0 && /一般法律資訊，個案仍須|General information based on Taiwan law|General legal information|General information only/.test(n.textContent) && n.textContent.length < 90);/* 12-23 英文小字比中文長（66 字），原本 60 字以內才搬到最下面，英文沒搬 */
  if (note) { foot.after(note); note.classList.add('wyl-note'); }
  const cb = closeBtnOf(panel) || closeBtnOf(shell);
  if (cb) {
    imp(cb, { position: 'fixed', width: '40px', height: '40px', padding: '0', 'border-radius': '50%', background: '#fff', border: '3.5px solid #F0C96A', 'box-shadow': '0 4px 0 #E0A94A,0 6px 8px rgba(42,26,5,.25)', color: 'transparent', 'font-size': '0', 'z-index': '2147483000', overflow: 'hidden', margin: '0', 'min-width': '0', 'min-height': '0', 'box-sizing': 'border-box' });
    const x = document.createElement('span'); x.textContent = '×';
    x.style.cssText = "position:absolute;inset:0;color:#8A6424;font:900 22px/33px WYRound,'PingFang TC','Noto Sans TC',system-ui;text-align:center;pointer-events:none";
    cb.append(x);
  }
  let px = null, n = 0, placed = false;
  const follow = () => {
    if (!panel.isConnected) { if (px) px.remove(); return; }
    const hidden = getComputedStyle(shell).display === 'none' || panel.getClientRects().length === 0 || getComputedStyle(panel).visibility === 'hidden'; /* 12-12 面板暫時 visibility:hidden（本店開蛋文件、獎品舉起來期間）時，搬到 body 的關閉鈕一起藏，不再浮在右側 */
    if (px) px.style.setProperty('visibility', hidden ? 'hidden' : 'visible', 'important');
    if (!hidden) {
      window.__wylT = performance.now(); document.body.classList.add('wyl-open'); const r = panel.getBoundingClientRect(); const z = parseFloat(panel.style.zoom) || 1;
      if ((n++ % 20) === 0) { styleBtns(panel);  }
      if (cb) { if (!px) { px = cb.cloneNode(true); px.removeAttribute('id'); px.removeAttribute('onclick'); px.dataset.wylBody = '1'; px.onclick = e => { e.preventDefault(); e.stopPropagation(); const cur = cb && cb.isConnected ? cb : (closeBtnOf(panel) || closeBtnOf(shell)); if (cur) cur.click(); }; document.body.append(px); cb.style.setProperty('display', 'none', 'important');  }
        px.style.setProperty('left', Math.min(innerWidth - 48, r.right - 58) + 'px', 'important'); /* v566 陳老闆：關閉鈕跟郵票太近 → 關閉鈕移到信紙右上角邊框上（一半在框外），跟郵票上下分開 */ { let L0 = Math.min(innerWidth - 48, r.right - 58), T0 = Math.max(4, r.top - 14 * z); /* 不壓到右上角選單鈕：重疊時改放在選單鈕左邊 */ const mb = document.getElementById('wyMenuBtn'); if (mb && mb.getClientRects().length && getComputedStyle(mb).visibility !== 'hidden' && +getComputedStyle(mb).opacity > .1 && !document.body.classList.contains('wyModal')) { /* 12-17 14:2x 陳老闆（叉叉在奇怪的地方）：視窗開著時選單鈕已經隱藏（透明），不用再讓位 → 叉叉固定在右上角 */ const q = mb.getBoundingClientRect(); if (q.width && L0 < q.right + 6 && L0 + 40 > q.left - 6 && T0 < q.bottom + 22 && T0 + 40 > q.top - 4) L0 = Math.max(4, q.left - 52) } px.style.setProperty('left', L0 + 'px', 'important'); px.style.setProperty('top', T0 + 'px', 'important') } } }
    requestAnimationFrame(follow);
  };
  follow();
}
function setVars(panel, isle) { panel.style.setProperty('--wyM', isle[1]); panel.style.setProperty('--wyD', isle[2]); panel.style.setProperty('--wyL', mix(isle[1], '#ffffff', .55)); panel.style.setProperty('--wyL2', mix(isle[1], '#ffffff', .78)); panel.style.setProperty('--wyH', mix(isle[1], '#ffffff', .4)); }
const LCSS0 = `@keyframes wylPop{0%{opacity:0}100%{opacity:1}} /* 12-26 陳老闆（互動視窗有時從下面、有時從上面竄出來）：彈出動畫原本改的是 transform，把視窗原本「移半個自己置中」的位移整個蓋掉，前 0.38 秒視窗左上角跑到畫面中間（看起來從右下竄出）再跳回 → 彈出改成淡入，完全不動視窗位置（各視窗置中方式不同，任何縮放都會讓部分視窗位置偏移） */
@keyframes wylSt{0%{transform:scale(1.9) rotate(-12deg);opacity:0}70%{transform:scale(.94) rotate(6deg);opacity:1}100%{transform:rotate(5deg)}}
.wyl-pop{animation:wylPop .2s ease}
[data-wy-letter] .wyl-firm{font:900 17px/1.15 WYRound,'PingFang TC','Noto Sans TC',system-ui;color:#8A6424;letter-spacing:.5px;white-space:nowrap}
[data-wy-letter] .wyl-firm small{display:block;font:800 7.6px/1.3 WYRound,system-ui,sans-serif;color:#B08A4A;letter-spacing:.4px;margin-top:2px;white-space:nowrap}
[data-wy-letter] .wyl-tw{display:flex;align-items:center;gap:6px;margin:4px 82px 8px 0}
[data-wy-letter] .wyl-title{text-shadow:2px 0 0 #fff,-2px 0 0 #fff,0 2px 0 #fff,0 -2px 0 #fff,2px 2px 0 #fff,-2px 2px 0 #fff,2px -2px 0 #fff,-2px -2px 0 #fff,0 4px 0 var(--wyL2)!important}
.wyl-stamp{position:absolute;right:16px;top:50px;width:56px;height:64px;z-index:3;pointer-events:none;filter:drop-shadow(0 2px 0 rgba(138,100,36,.45)) drop-shadow(0 3px 4px rgba(0,0,0,.25));animation:wylSt .45s .25s both cubic-bezier(.3,1.3,.5,1);transform:rotate(5deg)}
.wyl-stamp.wyl-peek{right:10px;top:15px!important;transform:rotate(5deg) scale(.78)}/* 12-14 陳老闆：有探頭人物的視窗（3F），郵票原本壓在Law Firm名字上；移到信頭線下方右側，名字完整露出、不碰左上關閉鈕 */
.wyl-si{--r:4px;width:100%;height:100%;background:var(--wyM);box-shadow:inset 0 0 0 5px var(--wyM),inset 0 0 0 6.5px #FFF3D6;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#FFF3D6;font:900 8px/1.15 WYRound,'PingFang TC','Noto Sans TC',system-ui;text-align:center;-webkit-mask:radial-gradient(var(--r),#0000 97%,#000) round calc(-1.5*var(--r)) calc(-1.5*var(--r))/calc(3*var(--r)) calc(3*var(--r)),linear-gradient(#000 0 0) no-repeat 50%/calc(100% - 3*var(--r)) calc(100% - 3*var(--r));mask:radial-gradient(var(--r),#0000 97%,#000) round calc(-1.5*var(--r)) calc(-1.5*var(--r))/calc(3*var(--r)) calc(3*var(--r)),linear-gradient(#000 0 0) no-repeat 50%/calc(100% - 3*var(--r)) calc(100% - 3*var(--r))}
.wyl-si img{width:32px;height:32px;object-fit:contain;filter:brightness(1.7) saturate(.5);margin:-2px 0 0}
[data-wy-letter] .wyl-foot{display:flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;margin:12px 3px 6px;padding:5px 6px;border-radius:999px;background:linear-gradient(#FFF3D2,#F6E2B0);border:2.5px solid #fff;box-shadow:0 0 0 2.5px #E6C27A,0 4px 0 2.5px #D2A955;font:800 11px WYRound,'PingFang TC','Noto Sans TC',system-ui;color:#8A6424;letter-spacing:0}
[data-wy-letter] .wyl-foot svg{width:18px!important;height:18px!important;position:static!important;flex:none}
[data-wy-letter] .wyl-tw>svg{width:22px!important;height:22px!important;position:static!important;flex:none;inset:auto!important}
[data-wy-letter] .wyl-foot a{white-space:nowrap;background:radial-gradient(circle at 50% 30%,#8BE08E,#33B54A 60%,#1E9437);color:#fff!important;text-decoration:none;border-radius:999px;padding:2px 9px;border:2px solid #fff;box-shadow:0 0 0 2px #E6C27A;font:900 12px WYRound,system-ui,sans-serif;pointer-events:auto}
[data-wy-letter] .wyl-note{font-size:10.5px!important;color:#8a7a5c!important;text-align:center!important;margin:2px 0 0!important;padding:0!important;background:none!important;border:0!important}
[data-wy-letter] button.wyl-b1{background:radial-gradient(circle at 50% 28%,var(--wyH),var(--wyM) 55%,var(--wyD))!important;color:#fff!important;border:3px solid #fff!important;border-radius:999px!important;box-shadow:0 0 0 3px #E6C27A,0 5px 0 3px #C99A45!important;font-weight:900!important;text-shadow:0 1px 0 rgba(0,0,0,.18);transition:transform .08s,box-shadow .08s}
[data-wy-letter] button.wyl-b2{background:#fff!important;border:3px solid #fff!important;border-radius:20px!important;box-shadow:0 0 0 2.5px var(--wyL),0 4px 0 2.5px var(--wyM)!important;transition:transform .08s,box-shadow .08s}
[data-wy-letter] button.wyl-b1:active{transform:translateY(4px);box-shadow:0 0 0 3px #E6C27A,0 1px 0 3px #C99A45!important}
[data-wy-letter] button.wyl-b2:active{transform:translateY(3px);box-shadow:0 0 0 2.5px var(--wyL),0 1px 0 2.5px var(--wyM)!important}
[data-wy-letter] .wyl-abc{display:inline-flex!important;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;margin-right:8px!important;color:#fff!important;font-size:14px;background:radial-gradient(circle at 50% 32%,var(--wyH),var(--wyM) 55%,var(--wyD));border:2px solid #fff;box-shadow:0 0 0 2px #E6C27A,0 3px 0 2px #C99A45;vertical-align:middle}
[data-wy-letter] .md-info{position:relative;background:#fff!important;border:2.5px solid var(--wyL)!important;border-radius:20px!important;box-shadow:0 4px 0 var(--wyL2)!important;margin-bottom:14px!important}
[data-wy-letter] .md-info:after{content:"";position:absolute;left:30px;bottom:-11px;width:16px;height:16px;background:#fff;border-right:2.5px solid var(--wyL);border-bottom:2.5px solid var(--wyL);transform:rotate(45deg);border-bottom-right-radius:5px}
[data-wy-letter].wy3Card small,[data-wy-letter].wy3Card .wy3Edge{display:none!important}
[data-wy-letter].wy3Card p,[data-wy-letter].wy3Card>div:not(.wyl-head):not(.wyl-tw):not(.wyl-foot){color:#4A3420!important;text-shadow:none!important}
[data-wy-letter] .mr-wyh{border:2px solid #fff!important;box-shadow:0 0 0 2px #E6C27A!important;border-radius:999px!important;padding:1px 10px!important}
`;
const LCSS = LCSS0 + `#wy317Box[data-wy-letter]{width:min(92vw,460px)!important;max-width:none!important}
#wy317Box[data-wy-letter] #wy394VideoNote,#wy317Box[data-wy-letter] #wy319VideoError{color:#8A6424!important;background:none!important;border:0!important;box-shadow:none!important}
#wy317Box[data-wy-letter] #wy317End h2{color:#1A2C66!important}#wy317Box[data-wy-letter] #wy317End p{color:#8A6424!important}
#wy317Box[data-wy-letter] video{width:100%!important;max-height:40dvh!important;object-fit:contain;border:3px solid #d4b26f!important;border-radius:10px!important;background:#000!important;box-sizing:border-box}
#wy317Promo .wy317Spk{display:flex;gap:10px;align-items:center;margin-top:12px;padding:10px;border-radius:14px;background:#FFF3D6;border:1.5px solid #E2C88C;text-align:left}
#wy317Promo .wy317Spk img{width:56px;height:56px;flex:none;border-radius:50%;object-fit:cover;object-position:50% 12%;background:radial-gradient(circle at 35% 30%,#fff,#E8CF98);border:2.5px solid #C9963C}
#wy317Promo .wy317Spk b{display:block;font:900 15px/1.3 WYRound,'PingFang TC','Noto Sans TC',system-ui;color:#1A2C66}
#wy317Promo .wy317Spk span{display:block;font:700 11.5px/1.45 WYRound,'PingFang TC','Noto Sans TC',system-ui;color:#8A6424}
#wy317Promo .wy317Btns{display:flex;gap:8px;margin-top:10px}
#wy317Promo .wy317Btns a{flex:1;min-height:46px;border-radius:23px;display:flex;align-items:center;justify-content:center;text-decoration:none;font:900 15px/1 WYRound,'PingFang TC','Noto Sans TC',system-ui}
#wy317Promo .wy317Line{flex:1.4!important;background:linear-gradient(#5BE08F,#06C755);color:#fff;box-shadow:0 4px 0 #04913f}
#wy317Promo .wy317Invite{background:#FFF8EA;border:2px solid #E2C88C;color:#8A6424}
#wy317Tabs .wy317Tab{flex:1;min-height:46px;border-radius:23px;font:900 15px/1.2 WYRound,'PingFang TC','Noto Sans TC',system-ui;color:#8A6424;background:#FFF8EA;border:2px solid #E2C88C;cursor:pointer}
#wy317Tabs .wy317Tab.on{background:linear-gradient(#FFEFB8,#E9C46A 50%,#C9963C);color:#4A3420;border-color:#C08A2E;box-shadow:0 4px 0 #A47729}`;
export function setupLetters() {
  window.wyLetterDress = (el, key) => { try { dress(el, key) } catch (e) { console.error('letter', e) } };
  try { const st = document.createElement('style'); st.textContent = LCSS; document.head.appendChild(st); } catch (e) { }
  const tick = () => {
    for (const id in MAP) {
      if (SKIP.has(id)) continue; const el = document.getElementById(id); if (!el) continue;
      if (getComputedStyle(el).display === 'none') continue;
      try { dress(el, MAP[id]); } catch (e) { console.error('letter', id, e); }
    }
  };
  // 內容常常整個重畫，用觀察器在畫好時馬上套上外框
  let q = false; const mo = new MutationObserver(() => { if (q) return; q = true; requestAnimationFrame(() => { q = false; tick(); }); }); mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
  tick();
  return { tick };
}

// v510 視窗太高被手機底部切到（例如 3F 公益律師）：自動等比例縮小到整個放得下，按鈕一定看得到；內容、比例、顏色不變
(function fitPanels() {
  const fit = () => {
    const H = (window.visualViewport ? window.visualViewport.height : innerHeight) - 20;
    const list = new Set();
    document.querySelectorAll('.wyl-head').forEach(h => h.parentElement && list.add(h.parentElement));
    document.querySelectorAll('#wy3M .c').forEach(c => list.add(c));
    list.forEach(el => {
      if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') return;
      /* 12-20 陳老闆：視窗不能超過一頁、不能往下滑 → 拿掉視窗自己的高度上限（原本超過就切掉或要捲動），改成整個等比例縮到一頁放得下 */
      if (el.dataset && el.dataset.wyLetter && !el.dataset.wylFull) { el.dataset.wylFull = '1'; el.style.setProperty('max-height', 'none', 'important'); el.style.setProperty('overflow', 'visible', 'important'); }
      const z = parseFloat(el.style.zoom) || 1;
      const h = el.getBoundingClientRect().height / z;
      if (!h) return;
      const HH = H - (el.dataset && el.dataset.wylPeek ? 84 : 0); const want = h > HH ? Math.max(.6, HH / h) : 1;
      if (Math.abs(want - z) > .01) el.style.zoom = want.toFixed(3);
      if (el.dataset && el.dataset.wylPeek) el.style.setProperty('margin-top', Math.round(84 / want) + 'px', 'important');
    });
  };
  setInterval(fit, 400); addEventListener('resize', fit);
})();

/* v515 陳老闆：視窗開著時，左下角成員的提醒泡泡先收起來，不蓋住視窗按鈕；視窗關掉再出現 */
(function () { try { const st = document.createElement('style'); st.textContent = 'body.wyl-open .wyCH,body.wyl-open .wyCHCloud{opacity:0!important;pointer-events:none!important;transition:opacity .25s}'; document.head.appendChild(st); } catch (e) { }
  setInterval(() => { if (document.body.classList.contains('wyl-open') && performance.now() - (window.__wylT || 0) > 300) document.body.classList.remove('wyl-open'); }, 250); })();
