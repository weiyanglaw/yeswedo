// v509 全站標示統一（陳老闆 2026-11-21 定案）
// 人物名牌：全圓角膠囊、珍珠奶油底、左邊德威陽 Logo 金章、右下金色小太陽、夜晚微亮
// 互動標示：波浪金框、寶石亮色底（跟著地點走）、右下一株金麥穗
// 省記憶體：只畫手機實際看得到的大小（寬 576），不再畫到 2560；Logo 只解一次縮成小圖共用
const W = 576;
const FAM = 'WYRound,"PingFang TC","Noto Sans TC","Noto Sans CJK TC","Microsoft JhengHei",system-ui,sans-serif';
export const PLACE = {
  castle: ['#3F63B5', '#1A2C66'],   // 寶石藍
  lit: ['#EF9B6B', '#B85733'],      // 珊瑚橘
  med: ['#5CBF9B', '#25725A'],      // 翡翠薄荷
  fam: ['#D46F84', '#8A2C46'],      // 玫瑰紅
  biz: ['#9A80D0', '#563C8C'],      // 薰衣草紫
  know: ['#3C93B6', '#17506C'],     // 孔雀藍
};
let logoURL = null, logoWait = [];
function needLogo(cb) {
  if (logoURL) return cb(logoURL);
  logoWait.push(cb);
  if (logoWait.length > 1) return;
  const im = new Image();
  im.onload = () => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d');
    // 只取 Logo 有內容的範圍，縮成 128 小圖（整站共用一份）
    const s = Math.min(im.naturalWidth, im.naturalHeight);
    g.drawImage(im, (im.naturalWidth - s) / 2, (im.naturalHeight - s) / 2, s, s, 4, 4, 120, 120);
    logoURL = c.toDataURL('image/png');
    const q = logoWait; logoWait = []; q.forEach(f => f(logoURL));
  };
  im.onerror = () => { logoURL = ''; const q = logoWait; logoWait = []; q.forEach(f => f('')); };
  im.src = 'office-logo-512.png';
}
const DEFS = `<defs>
<linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFEFB8"/><stop offset=".35" stop-color="#E9C46A"/><stop offset=".7" stop-color="#C08A2E"/><stop offset="1" stop-color="#F3D27A"/></linearGradient>
<linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B98A34"/><stop offset="1" stop-color="#7A5518"/></linearGradient>
<linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="iv" cx=".38" cy=".3"><stop offset="0" stop-color="#FFF8E6"/><stop offset="1" stop-color="#E8CF98"/></radialGradient>
<radialGradient id="sunG" cx=".38" cy=".32"><stop offset="0" stop-color="#FFF4B8"/><stop offset=".6" stop-color="#FFC94A"/><stop offset="1" stop-color="#F2A324"/></radialGradient>
<linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB53A"/><stop offset="1" stop-color="#FFE38A"/></linearGradient>
<linearGradient id="grw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1C2"/><stop offset=".5" stop-color="#E7BF66"/><stop offset="1" stop-color="#B98A34"/></linearGradient>
<filter id="sh" x="-20%" y="-30%" width="140%" height="170%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#2A1A05" flood-opacity=".35"/></filter>
<filter id="dk"><feColorMatrix type="matrix" values=".75 0 0 0 0  0 .62 0 0 0  0 0 .4 0 0  0 0 0 1 0"/></filter>
</defs>`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function fitSize(text, maxW, base) {
  // 中文字約 1 個字寬；英數字約 0.6
  let n = 0; for (const ch of String(text)) n += ch === ' ' ? .27 : /[\x00-\xff]/.test(ch) ? .57 : 1.04;
  return Math.max(14, Math.min(base, maxW / Math.max(1, n)));
}
/* 12-25 陳老闆（英文版：城堡 2 樓辦公區、醫療館的互動標示字太小看不清楚）：原本標示框是照中文 4～6 個字設計的固定寬度，英文字一長就把字縮到 14 號（中文是 26 號）。
   改成字維持 24 號、框跟著字變寬（多出來的寬度加在框上），標示在畫面上的高度不變，所以字跟中文版一樣清楚。 */
const extW = text => { let n = 0; for (const ch of String(text)) n += ch === ' ' ? .27 : /[\x00-\xff]/.test(ch) ? .57 : 1.04; return Math.max(0, Math.ceil(n * 27 - 186)) };
const pillP = (x, y, w, h) => { const r = h / 2; return `M${x + r} ${y} L${x + w - r} ${y} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} L${x + r} ${y + h} A${r} ${r} 0 0 1 ${x + r} ${y}Z`; };
function scalP(x, y, w, h) {
  const n = 9, sw = w / n; let p = `M${x} ${y}`;
  for (let k = 0; k < n; k++) p += ` Q${x + sw * (k + .5)} ${y - 7} ${x + sw * (k + 1)} ${y}`;
  p += ` Q${x + w + 7} ${y + h / 2} ${x + w} ${y + h}`;
  for (let k = 0; k < n; k++) p += ` Q${x + w - sw * (k + .5)} ${y + h + 7} ${x + w - sw * (k + 1)} ${y + h}`;
  return p + ` Q${x - 7} ${y + h / 2} ${x} ${y}Z`;
}
function sun(sx, sy) {
  let rays = ''; for (let k = 0; k < 12; k++) rays += `<path d="M0 -15 Q3.2 -20 0 -24 Q-3.2 -20 0 -15Z" fill="url(#ray)" transform="rotate(${k * 30})"/>`;
  return `<g transform="translate(${sx} ${sy}) scale(1.3)">${rays}<circle r="13" fill="url(#sunG)" stroke="#D88A1A" stroke-width="1.2"/><ellipse cx="-4" cy="-6" rx="4.5" ry="2" fill="#fff" opacity=".55"/></g>`;
}
const GR = 'M0,-8 C3.4,-5 3.6,2.5 0,6.5 C-3.6,2.5 -3.4,-5 0,-8Z';
function sprig(bx, by, ang, length, sc0) {
  const P = []; const ra = ang * Math.PI / 180;
  for (let k = 0; k <= 60; k++) { const t = k / 60; P.push([bx + Math.sin(ra) * t * length + 6 * Math.sin(t * Math.PI * .8) * Math.cos(ra), by - Math.cos(ra) * t * length]); }
  let s = `<path d="M${P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L')}" stroke="#B8862F" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  for (let i = 14; i < P.length - 3; i += 6) {
    const [x, y] = P[i], [x2, y2] = P[i + 2]; const d = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI; const sc = sc0 * (1.25 - .35 * i / P.length);
    for (const side of [1, -1]) { const a = d + side * 32, ar = a * Math.PI / 180; const gx = x + 6 * sc * Math.cos(ar), gy = y + 6 * sc * Math.sin(ar);
      s += `<path d="${GR}" fill="url(#grw)" stroke="#9C6F22" stroke-width=".6" transform="translate(${gx.toFixed(1)} ${gy.toFixed(1)}) rotate(${(a + 90).toFixed(0)}) scale(${sc.toFixed(2)})"/>`; }
  }
  const [x, y] = P[P.length - 1], [x2, y2] = P[P.length - 4]; const d = Math.atan2(y - y2, x - x2) * 180 / Math.PI;
  s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(d + 90).toFixed(0)})"><path d="${GR}" fill="url(#grw)" stroke="#9C6F22" stroke-width=".6" transform="scale(${(sc0 * .9).toFixed(2)})"/><line x1="0" y1="-6" x2="-3" y2="-16" stroke="#C9963C" stroke-width=".8"/><line x1="0" y1="-6" x2="0" y2="-16" stroke="#C9963C" stroke-width=".8"/><line x1="0" y1="-6" x2="3" y2="-16" stroke="#C9963C" stroke-width=".8"/></g>`;
  return s;
}
// 人物名牌（viewBox 330x150 → 畫布 576x262）
function personSVG(name, logo, noTxt) {
  const x = 60, y = 40, w = 250, h = 64;
  const fs = fitSize(name, 158, 27);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Math.round(W * 150 / 330)}" viewBox="0 0 330 150">${DEFS}
<linearGradient id="pb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFBF2"/><stop offset="1" stop-color="#F1E2C4"/></linearGradient>
<g filter="url(#sh)"><path d="${pillP(x - 7, y - 7, w + 14, h + 14)}" fill="url(#gB)"/></g>
<path d="${pillP(x - 4, y - 4, w + 8, h + 8)}" fill="url(#gA)"/><path d="${pillP(x, y, w, h)}" fill="#8A6424"/>
<path d="${pillP(x + 2, y + 2, w - 4, h - 4)}" fill="url(#pb)"/><path d="${pillP(x + 10, y + 5, w - 20, h * .42)}" fill="url(#hl)"/>
${noTxt ? '' : `<text x="${x + w / 2 + 14}" y="${y + h / 2 + fs * .36}" text-anchor="middle" font-size="${fs.toFixed(1)}" font-weight="900" letter-spacing="1" fill="#5A3D14" font-family='${FAM}'>${esc(name)}</text>`}
${sun(x + w - 2, y + h + 1)}
<g filter="url(#sh)"><circle cx="${x + 6}" cy="${y + h / 2}" r="45" fill="url(#gB)"/></g><circle cx="${x + 6}" cy="${y + h / 2}" r="42" fill="url(#gA)"/><circle cx="${x + 6}" cy="${y + h / 2}" r="36" fill="#8A6424"/><circle cx="${x + 6}" cy="${y + h / 2}" r="34.5" fill="url(#iv)"/>
${logo ? `<image href="${logo}" x="${x + 6 - 27}" y="${y + h / 2 - 27}" width="54" height="54" filter="url(#dk)"/>` : ''}<ellipse cx="${x - 6}" cy="${y + h / 2 - 18}" rx="12" ry="5" fill="#fff" opacity=".7"/></svg>`;
}
// 互動標示 v524（陳老闆 11-24 定稿「波浪花邊・變瘦」）：字大小不變、右邊一株小麥穗、細金邊、各島底色；不放 Logo、不加尖角（viewBox 300x96）
function actionSVG(text, place, noTxt, col) {
  const [c1, c2] = col ? [col.bg, col.bg] : (PLACE[place] || PLACE.castle);   /* 12-13 fix_about：col＝{bg,fg} 可選換色（目前只有「認識德威陽」用）；沒給就照原樣 */
  const tf = col ? col.fg : '#FFF8E6', ts = col ? col.fg : c2;
  const ex = extW(text), x = 22, y = 24, w = 234 + ex, h = 46;
  const fs = fitSize(text, 196 + ex, 26);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(W * (300 + ex) / 300)}" height="${Math.round(W * 96 / 300)}" viewBox="0 0 ${300 + ex} 96">${DEFS}
<linearGradient id="pc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
<g filter="url(#sh)"><path d="${scalP(x - 3, y - 3, w + 6, h + 6)}" fill="url(#gA)"/></g><path d="${scalP(x, y, w, h)}" fill="url(#pc)"/>
<path d="${pillP(x + 14, y + 4, w - 28, h * .36)}" fill="url(#hl)" opacity=".45"/>
${noTxt ? '' : `<text x="${x + w / 2 - 8}" y="${y + h / 2 + fs * .36}" text-anchor="middle" font-size="${fs.toFixed(1)}" font-weight="900" letter-spacing="1" fill="${tf}" font-family='${FAM}' stroke="${ts}" stroke-width=".6" paint-order="stroke">${esc(text)}</text>`}
${sprig(x + w - 4, y + h + 6, 34, 40, 1.05)}</svg>`;
}
/* 12-12 陳老闆：全站字型統一。SVG 當圖片畫時讀不到網站字型（會變成手機內建黑體），
   所以名牌、互動標示的字改在畫布上用昭源環方（WYRound）畫：位置、字級、字距（1）、顏色、描邊、先描邊後填色都與原本 SVG 相同；畫之前先確認字型已載入 */
const TXT = { person: (name) => { if (/^(Attorney|Professor|Captain|Prince) /.test(name)) { const x = 60, y = 40, w = 250, h = 64, cx = x + w / 2 + 14; return { vw: 330, vh: 150, text: name, fs: 24, x: cx, y: 0, fill: '#5A3D14', lines: [{ text: name.split(' ')[0], fs: 15, x: cx, y: y + 23 }, { text: name.replace(/^\S+ /, ''), fs: Math.min(26, fitSize(name.replace(/^\S+ /, ''), 158, 27)), x: cx, y: y + 52 }] } } const x = 60, y = 40, w = 250, h = 64, fs = +fitSize(name, 158, 27).toFixed(1); return { vw: 330, vh: 150, text: String(name), fs, x: x + w / 2 + 14, y: y + h / 2 + fitSize(name, 158, 27) * .36, fill: '#5A3D14' }; },
  action: (text, place, col) => { const ex = extW(text), c2 = col ? col.fg : (PLACE[place] || PLACE.castle)[1], x = 22, y = 24, w = 234 + ex, h = 46, fs = +fitSize(text, 196 + ex, 26).toFixed(1); return { vw: 300 + ex, vh: 96, text: String(text), fs, x: x + w / 2 - 8, y: y + h / 2 + fitSize(text, 196 + ex, 26) * .36, fill: col ? col.fg : '#FFF8E6', stroke: c2 }; } };
function fontReady(t) {
  let p; try { p = Promise.all([window.wyFontsReady || 0, document.fonts && document.fonts.load ? document.fonts.load(`900 ${t.fs}px WYRound`, t.text) : 0]) } catch (e) { p = Promise.resolve() }
  return Promise.race([p.catch(() => { }), new Promise(r => setTimeout(r, 4000))]);
}
function drawTxt(canvas, t) {
  if (t.lines) { for (const L of t.lines) drawTxt(canvas, Object.assign({}, t, L, { lines: null })); return; }   /* 12-16 英文版：長名字分兩行（林律師） */
  const g = canvas.getContext('2d'); g.save(); g.scale(canvas.width / t.vw, canvas.height / t.vh);
  g.font = `900 ${t.fs}px ${FAM}`; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  const ch = [...t.text], ws = ch.map(k => g.measureText(k).width), tot = ws.reduce((a, b) => a + b, 0) + ch.length * .3;
  const xs = []; let x = t.x - tot / 2; for (let i = 0; i < ch.length; i++) { xs.push(x); x += ws[i] + .3; }
  if (t.stroke) { g.lineWidth = .6; g.strokeStyle = t.stroke; g.miterLimit = 4; ch.forEach((k, i) => g.strokeText(k, xs[i], t.y)); }
  g.fillStyle = t.fill; ch.forEach((k, i) => g.fillText(k, xs[i], t.y));
  g.restore();
}
function paint(canvas, svg, tex, t) {
  const img = new Image(); const ready = t ? fontReady(t) : Promise.resolve();
  img.onload = () => { ready.then(() => { const g = canvas.getContext('2d'); g.clearRect(0, 0, canvas.width, canvas.height); g.drawImage(img, 0, 0, canvas.width, canvas.height); if (t) drawTxt(canvas, t); if (tex) tex.needsUpdate = true; }); };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
// 回傳 {canvas, aspect, done(tex)}：先給尺寸，圖畫好後自動更新貼圖
export function personCanvas(name, w = W) {
  const c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * 150 / 330);
  return { canvas: c, aspect: c.width / c.height, bind(tex) { needLogo(l => paint(c, personSVG(name, l, 1), tex, TXT.person(name))); } };
}
export function actionCanvas(text, place, w = W, col) {
  const ex = extW(text), c = document.createElement('canvas'); c.height = Math.round(w * 96 / 300); c.width = Math.round(c.height * (300 + ex) / 96);
  return { canvas: c, aspect: c.width / c.height, bind(tex) { paint(c, actionSVG(text, place, 1, col), tex, TXT.action(text, place, col)); } };
}
// 直接做好 three.js 貼圖
export function personTexture(T, name) { const p = personCanvas(name); const t = new T.CanvasTexture(p.canvas); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; p.bind(t); t.userData = { aspect: p.aspect, wyLabel: 'person', wyText: name }; return t; }
export function actionTexture(T, text, place, col) { const p = actionCanvas(text, place, W, col); const t = new T.CanvasTexture(p.canvas); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; p.bind(t); t.userData = { aspect: p.aspect, wyLabel: 'action' }; return t; }
export const PERSONS = ['Attorney Pochun Lin', 'Professor Dream', 'Captain Payday', 'Prince Hamlet'];

// ---- 全站自動換新（不用改每個舊程式）：舊標示畫字時記下最大那行字，換成新樣式 ----
const EXCLUDE = /^(地檢署|第[一二三]審|\d+F|WEIYANG.*|WEI ?& ?YANG( INTERNATIONAL.*| LAW.*)?|德威陽國際法律事務所|YES, ?WE DO!?|再來一次華麗出場)$/i;
const norm = s => String(s || '').replace(/\s+/g, ' ').trim();
export function classify(text) {
  const t = norm(text); if (!t || EXCLUDE.test(t)) return null;
  const k = t.replace(/\s/g, '');
  // 陳老闆 11-21：桌上、櫃台這些固定標示（就算寫人名）都用互動標示；人物名牌只給會走動的人物
  if (['Attorney Pochun Lin', 'Professor Dream', 'Captain Payday', 'Prince Hamlet'].includes(t)) return { type: 'person', text: t };
  if (/[一-鿿]/.test(k)) return null;           // 12-16 英文版：英文互動名牌也要換成全站互動標示（小太陽靠它配對）
  if (t.length < 3 || t.length > 48 || !/[a-z]/.test(t) || /^(Prosecutors( Office)?|(First|Second|Third) Instance|District|High|Supreme|District Court|High Court|Supreme Court)$/i.test(t)) return null;
  return { type: 'action', text: t };
}
function compose(target, src, aspectSrc) {
  // 牆上平面：保持原本形狀，新標示等比放在中間，旁邊透明
  const g = target.getContext('2d'); g.clearRect(0, 0, target.width, target.height);
  const ta = target.width / target.height; let w, h;
  if (aspectSrc > ta) { w = target.width; h = w / aspectSrc; } else { h = target.height; w = h * aspectSrc; }
  g.drawImage(src, (target.width - w) / 2, (target.height - h) / 2, w, h);
}

/* v524 互動標示固定螢幕大小後，彼此重疊的自動上下錯開（不擋主要裝潢、不疊在一起） */
const FIXED = new Set(), PSET = new Set(); let _dcF = -1, _dcS = null; const _pv = { a: null, b: null };
function declutter(r, sc, cam, px) {
  const f = r.info.render.frame; if (f === _dcF && sc === _dcS) return; _dcF = f; _dcS = sc;
  const W = r.domElement.clientWidth || innerWidth, H = r.domElement.clientHeight || innerHeight; const list = [];
  for (const o of FIXED) { if (!o.parent || !o.visible) { if (!o.parent) FIXED.delete(o); continue } let p = o; while (p.parent) p = p.parent; if (p !== sc) continue;
    const v = o.getWorldPosition(o.userData.wyV || (o.userData.wyV = o.position.clone())).project(cam); if (v.z > 1 || v.z < -1) continue;
    const w = px * o.userData.wyAsp * .86, h = px * .7; list.push({ o, x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * H, w, h }) }
  const placed = [];
  for (const o of PSET) { if (!o.parent || !o.visible) { if (!o.parent) PSET.delete(o); continue } let p = o; while (p.parent) p = p.parent; if (p !== sc) continue;
    const c = o.getWorldPosition(o.userData.wyV || (o.userData.wyV = o.position.clone())); const sy = o.getWorldScale(o.userData.wyS || (o.userData.wyS = o.scale.clone())).y;
    const a = c.clone().project(cam), b = c.clone().add({ x: 0, y: sy / 2, z: 0 }).project(cam); if (a.z > 1 || a.z < -1) continue;
    const hh = Math.abs(b.y - a.y) * H; placed.push({ x: (a.x + 1) / 2 * W, y: (1 - a.y) / 2 * H, w: hh * 2 * (o.userData.wyAsp || 2.2) * .8, h: hh * 2 * .55 }) }
  list.sort((a, b) => a.y - b.y);
  for (const L of list) { let dy = 0; for (let t = 0; t < 4; t++) { const y = L.y + dy; const hit = placed.find(P => Math.abs(P.x - L.x) < (P.w + L.w) / 2 && Math.abs(P.y - y) < (P.h + L.h) / 2); if (!hit) break; dy = hit.y + (hit.h + L.h) / 2 + 2 - L.y }
    L.o.center.y = .5 + dy / px; placed.push({ x: L.x, y: L.y + dy, w: L.w, h: L.h }) }
}
export function applyLabels(T, scene, place, opt = {}) {
  const done = new Set(); let n = 0, before = 0, after = 0;
  scene.traverse(o => {
    const m = o.material; if (!m || Array.isArray(m) || !m.map) return;
    const t = m.map, i = t.image; if (!i || !(i instanceof HTMLCanvasElement) || t.userData?.wyLabel) return;
    const ar = i.width / i.height; if (!(o.isSprite || ar >= 2.2)) return;
    const info = i.__wyT; if (!info) return; const c = classify(info.text); if (!c) return;
    // 陳老闆 11-21：掛在人物頭上的才用人物名牌；座位、桌子、牆上（2 樓 officeZone、平面牌）一律用互動標示
    if (c.type === 'person' && (!o.isSprite || o.userData.officeZone != null)) c.type = 'action';
    if (done.has(t)) { if (o.isSprite && t.userData.aspect) o.scale.y = o.scale.x / t.userData.aspect; return; }
    done.add(t); n++; before += i.width * i.height * 4 * 1.33;
    const asp0 = c.type === 'person' ? 330 / 150 : 300 / 96; const cw = Math.round(Math.max(256, Math.min(W, i.width, Math.sqrt(i.width * i.height * asp0))));/* 新圖不超過原本的像素量 */
    const made = c.type === 'person' ? personCanvas(c.text, cw) : actionCanvas(c.text, place, cw);
    const canvas = made.canvas, aspect = made.aspect;
    if (o.isSprite) {
      // 新標示比較高（有 Logo 金章、麥穗），整體縮一點，避免互相擋住
      const k = c.type === 'person' ? .8 : .84; o.scale.x *= k; o.scale.y = o.scale.x / aspect;
      /* v524 互動標示固定顯示：鏡頭遠近都維持清楚的螢幕大小 */if (c.type === 'action' && opt.fixed !== false) { m.sizeAttenuation = false; m.needsUpdate = true; o.userData.wyFixedLabel = true; const px = opt.fixedPx || 50; o.userData.wyAsp = aspect; FIXED.add(o); o.onBeforeRender = (r, sc, cam) => { const h = (r.domElement && r.domElement.clientHeight) || innerHeight; const k = 2 * Math.tan((cam.fov || 50) * Math.PI / 360) * px / h; o.scale.y = k; o.scale.x = k * aspect; declutter(r, sc, cam, px); }; o.scale.y = .05; o.scale.x = .05 * aspect; }
    } else {
      // 牆上平面：寬度不變，高度照新標示比例（字一樣大、不會變小）
      o.scale.y *= ar / aspect; m.transparent = true; m.alphaTest = .02; m.needsUpdate = true;
    }
    t.dispose(); t.source = new T.Source(canvas); t.colorSpace = T.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter;
    t.userData = Object.assign(t.userData || {}, { aspect, wyLabel: c.type, wyText: c.text });
    made.bind(t); after += canvas.width * canvas.height * 4 * 1.33;
    if (c.type === 'person') { o.userData.wyPersonLabel = true; o.userData.wyAsp = aspect; if (o.isSprite) PSET.add(o) }
  });
  return { n, beforeMB: +(before / 1048576).toFixed(1), afterMB: +(after / 1048576).toFixed(1) };
}
// 夜晚微亮：人物名牌（sprite）亮度隨夜晚調高一點，不閃
export function nightGlow(scene, night) {
  scene.traverse(o => { if (o.userData && o.userData.wyPersonLabel && o.material) { const k = night ? 1.25 : 1; o.material.color.setScalar(k); } });
}

// 四位成員頭上的人物名牌（走動的、建築裡的都掛）；同一個人共用一張圖
const _personTex = new Map();
export function addNameTags(T, models) {
  let n = 0;
  for (const m of models || []) {
    const root = m && m.root; if (!root || root.userData.wyNameTag) continue;
    let has = false; root.traverse(o => { if (o.isSprite && o.material && o.material.map && o.material.map.userData && o.material.map.userData.wyLabel === 'person') has = true; });
    if (has) { root.userData.wyNameTag = true; continue; }
    const raw = (m.def && m.def.name) || root.userData.label || ''; const c = classify(raw); if (!c || c.type !== 'person') continue;
    /* v510：場景裡已經有同名的名牌跟著這個人（不是掛在人物底下的那種），就不再加第二個，避免兩個名牌疊在一起 */
    { let top = root; while (top.parent) top = top.parent; const rp = root.getWorldPosition(new T.Vector3()), wp = new T.Vector3(); let dup = false;
      top.traverse(o => { if (dup || !o.isSprite || !o.material || !o.material.map) return; const u = o.material.map.userData || {}; const tx = u.wyText || ''; if (u.wyLabel !== 'person' || tx !== c.text) return; o.getWorldPosition(wp); if (Math.hypot(wp.x - rp.x, wp.z - rp.z) < 6) dup = true; });
      if (dup) { root.userData.wyNameTag = true; continue; } }
    let tex = _personTex.get(c.text); if (!tex) { tex = personTexture(T, c.text); _personTex.set(c.text, tex); }
    root.updateMatrixWorld(true);
    const bb = new T.Box3().setFromObject(root); const s = root.getWorldScale(new T.Vector3()).x || 1;
    const topLocal = (bb.max.y - root.getWorldPosition(new T.Vector3()).y) / s;
    const spr = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
    const w = 2.9 / s; spr.scale.set(w, w / tex.userData.aspect, 1); spr.position.set(0, topLocal + .62 / s, 0); spr.renderOrder = 3;
    spr.userData.wyPersonLabel = true; spr.userData.wyAsp = tex.userData.aspect; PSET.add(spr); spr.raycast = () => {};
    root.add(spr); root.userData.wyNameTag = true; n++;
  }
  return n;
}
