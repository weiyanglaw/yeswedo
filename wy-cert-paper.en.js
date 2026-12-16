// v535 Legal Persona Certificate紙張（取自 /home/claude/cert/paper.js 定稿）
// 歐式高級證書：回傳 {color, metal, bump, rough} 四張 canvas（同尺寸）
// opt: {name, desc, e (emboss 0..1), seal (bool), text (bool)}
export const PW = 1400, PH = 1960;
const GOLD_D = '#9C7330', GOLD = '#D9AE5E', GOLD_L = '#F6DDA2';
import { engrave } from './wy-cert-engrave.js';
const L = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = s });
let A = null;
export async function assets(art) {
  if (A && (!art || A.art === art)) return A;
  await Promise.all(['900 40px WYMing', '800 40px WYRound', '500 30px WYRound'].map(f => document.fonts.load(f, 'Legal Persona Certificate Wei & Yang')));
  const logo = await L('office-logo-1280.png'), icon = await L('wy-cert-scope.svg'), idc = await L('wy-idc-seal.png'), castle = await L(art || 'wy-cert-castle_engr.png');
  // 律師函紅印外圈（照搬 wy-opening.js）
  const s = 480, ring = document.createElement('canvas'); ring.width = ring.height = s;
  { const g = ring.getContext('2d'); const k = logo.naturalWidth / 2048; g.drawImage(logo, 439 * k, 333 * k, 1200 * k, 1200 * k, 0, 0, s, s); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(s / 2, s / 2, s * .333, 0, Math.PI * 2); g.fill(); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#C8342B'; g.fillRect(0, 0, s, s) }
  A = { logo, icon, idc, ring, castle, art }; return A;
}
const mk = () => { const c = document.createElement('canvas'); c.width = PW; c.height = PH; return c };
function tint(img, col, w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(img, 0, 0, w, h); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, w, h); return c }
// 巴洛克角花（在 0,0 角，朝 +x +y 展開）：大型 C/S 捲草、茛苕葉、貝殼與珠串
function flourish(g, s) {
  g.save(); g.scale(s, s); g.lineCap = 'round'; g.lineJoin = 'round';
  const C = (p, w) => { g.lineWidth = w * 1.6; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 6) g.bezierCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3], p[i + 4], p[i + 5]); g.stroke() };
  const leaf = (x, y, a, L, W) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(L * .3, -W, L * .75, -W * .9, L, 0); g.bezierCurveTo(L * .75, W * .5, L * .3, W * .6, 0, 0); g.fill(); g.restore() };
  const acanthus = (x, y, a, L) => { for (let k = 0; k < 5; k++) leaf(x, y, a - .55 + k * .27, L * (1 - Math.abs(k - 2) * .14), L * .16) };
  for (const sw of [0, 1]) {
    g.save(); if (sw) g.transform(0, 1, 1, 0, 0, 0);
    // 主 C 捲
    C([14, 14, 90, 4, 190, 8, 262, 46, 312, 72, 318, 128, 278, 140, 248, 148, 232, 122, 252, 108], 7);
    // 內層 S 捲
    C([60, 30, 120, 34, 160, 70, 190, 96, 206, 110, 230, 102, 226, 84], 4.2);
    // 外延細捲
    C([262, 46, 330, 30, 392, 40, 430, 26, 452, 18, 468, 32, 456, 44], 3.4);
    g.beginPath(); g.arc(252, 120, 7, 0, 7); g.fill(); g.beginPath(); g.arc(456, 40, 5, 0, 7); g.fill();
    // 茛苕葉
    acanthus(110, 16, -.25, 92); acanthus(300, 40, .2, 80); acanthus(200, 70, .9, 64); acanthus(400, 34, .05, 54);
    // 珠串
    for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(70 + k * 26, 52 + k * 6, 5, 0, 7); g.fill() }
    g.restore();
  }
  // 角心貝殼
  g.save(); g.translate(34, 34); g.rotate(Math.PI / 4);
  for (let k = -4; k <= 4; k++) { g.save(); g.rotate(k * .2); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-6, 34, 0, 62); g.quadraticCurveTo(6, 34, 0, 0); g.fill(); g.restore() }
  g.lineWidth = 3.5; g.beginPath(); g.arc(0, 0, 64, Math.PI * .02 + Math.PI / 2 - .9, Math.PI / 2 + .9); g.stroke();
  g.beginPath(); g.arc(0, 0, 10, 0, 7); g.fill();
  g.restore();
  g.restore();
}
// 邊中飾（朝 +y 展開，置中於 0）
function midOrn(g, s) {
  g.save(); g.scale(s, s); g.lineCap = 'round';
  for (const sx of [-1, 1]) { g.save(); g.scale(sx, 1); g.lineWidth = 6; g.beginPath(); g.moveTo(0, 6); g.bezierCurveTo(40, 6, 70, 30, 110, 18); g.bezierCurveTo(140, 8, 150, 36, 128, 40); g.bezierCurveTo(116, 42, 112, 30, 122, 28); g.stroke(); g.lineWidth = 2.6; g.beginPath(); g.moveTo(150, 22); g.bezierCurveTo(190, 10, 220, 22, 250, 14); g.stroke(); g.restore() }
  g.beginPath(); g.moveTo(0, -4); g.lineTo(12, 14); g.lineTo(0, 34); g.lineTo(-12, 14); g.closePath(); g.fill();
  g.restore();
}
function arcText(g, txt, cx, cy, r, font) { g.font = font; const tot = g.measureText(txt).width / r; let a = -Math.PI / 2 - tot / 2; for (const ch of txt) { const w = g.measureText(ch).width, da = w / r; g.save(); g.translate(cx + Math.cos(a + da / 2) * r, cy + Math.sin(a + da / 2) * r); g.rotate(a + da / 2 + Math.PI / 2); g.fillText(ch, 0, 0); g.restore(); a += da } }
// 鋼印圖樣（在 (cx,cy) 半徑 R），col 填色
function sealArt(G, cx, cy, R, col) {
  const { idc, icon } = A; const off = document.createElement('canvas'); off.width = off.height = Math.ceil(R * 2 + 4); const g = off.getContext('2d'); const ox = cx, oy = cy; cx = cy = R + 2; g.save(); g.fillStyle = g.strokeStyle = col;
  // 麥穗外圈：Logo 圈去中心
  const t = document.createElement('canvas'); t.width = t.height = 1024; const q = t.getContext('2d'); q.drawImage(idc, 0, 0, 1024, 1024); q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.arc(512, 512, 1024 * .335, 0, 7); q.fill(); q.globalCompositeOperation = 'source-in'; q.fillStyle = col; q.fillRect(0, 0, 1024, 1024);
  g.drawImage(t, cx - R, cy - R, R * 2, R * 2);
  g.lineWidth = R * .016; g.beginPath(); g.arc(cx, cy, R * .66, 0, 7); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; arcText(g, 'Wei & Yang　Legal Persona Test　YES, WE DO!', cx, cy, R * .595, `800 ${R * .07}px WYRound`);
  g.drawImage(tint(A.castle, col, 1024, 1024), cx - R * .56, cy - R * .53, R * 1.12, R * 1.12)
  g.restore(); G.drawImage(off, ox - R - 2, oy - R - 2);
}
function guilloche(g, x, y, w, h, col, lw) { // 細線波紋帶（框內一圈）
  g.save(); g.strokeStyle = col; g.lineWidth = lw; const band = 18, per = 26;
  const edge = (len, f) => { for (let k = 0; k < 3; k++) { g.beginPath(); for (let i = 0; i <= len; i += 3) { const v = Math.sin(i / per * Math.PI * 2 + k * 2.1) * band / 2; f(i, v) } g.stroke() } };
  edge(w, (i, v) => g.lineTo(x + i, y + v)); edge(w, (i, v) => g.lineTo(x + i, y + h + v));
  edge(h, (i, v) => g.lineTo(x + v, y + i)); edge(h, (i, v) => g.lineTo(x + w + v, y + i));
  g.restore();
}
// 一整張證書畫在 g 上：mode='color'|'metal'|'bump'
function drawCert(g, mode, opt) {
  const W = PW, H = PH, isC = mode === 'color', isM = mode === 'metal', isB = mode === 'bump';
  const gold = isC ? (() => { const lg = g.createLinearGradient(0, 0, W, H); [[0, '#8E6A2C'], [.25, '#D2A552'], [.5, '#B8873A'], [.75, '#D9AE5E'], [1, '#8E6A2C']].forEach(([o, c]) => lg.addColorStop(o, c)); return lg })() : '#fff';
  // 紙
  if (isC) {
    const pg = g.createRadialGradient(W / 2, H * .45, 0, W / 2, H / 2, W * .85); pg.addColorStop(0, '#FFFBF0'); pg.addColorStop(.6, '#FBF1DA'); pg.addColorStop(1, '#EFDDB5'); g.fillStyle = pg; g.fillRect(0, 0, W, H);
    // 紙纖維
    let s = 3; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; g.globalAlpha = .06; for (let i = 0; i < 2600; i++) { g.strokeStyle = rnd() < .5 ? '#B89A60' : '#FFFFFF'; g.lineWidth = .8; const x = rnd() * W, y = rnd() * H, a = rnd() * 6.28, l = 6 + rnd() * 14; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke() } g.globalAlpha = 1;
    // 亞麻紋
    g.globalAlpha = .035; g.strokeStyle = '#8A6A3A'; g.lineWidth = 1; for (let y = 0; y < H; y += 5) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke() } for (let x = 0; x < W; x += 5) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 2, H); g.stroke() } g.globalAlpha = 1;
    // 浮水印 Logo
    
  } else { g.fillStyle = '#000'; g.fillRect(0, 0, W, H) }
  // 外框：燙金雙框
  g.fillStyle = g.strokeStyle = gold;
  // 燙金書口
  g.lineWidth = 16; g.strokeRect(8, 8, W - 16, H - 16);
  const M = 58; g.lineWidth = 10; g.strokeRect(M - 12, M - 12, W - 2 * M + 24, H - 2 * M + 24);
  // 深藍回紋飾帶
  { const b0 = M - 4, bw = 34; if (isC) { g.fillStyle = '#1A2750'; g.fillRect(b0, b0, W - 2 * b0, bw); g.fillRect(b0, H - b0 - bw, W - 2 * b0, bw); g.fillRect(b0, b0, bw, H - 2 * b0); g.fillRect(W - b0 - bw, b0, bw, H - 2 * b0) } else if (isB) { g.fillStyle = '#555'; g.fillRect(b0, b0, W - 2 * b0, bw); g.fillRect(b0, H - b0 - bw, W - 2 * b0, bw); g.fillRect(b0, b0, bw, H - 2 * b0); g.fillRect(W - b0 - bw, b0, bw, H - 2 * b0) }
    g.strokeStyle = gold; g.lineWidth = 3.2; g.lineCap = 'square';
    const key = (x, y, u) => { g.beginPath(); g.moveTo(x, y + 4 * u); g.lineTo(x, y); g.lineTo(x + 4 * u, y); g.lineTo(x + 4 * u, y + 3 * u); g.lineTo(x + u, y + 3 * u); g.lineTo(x + u, y + u); g.lineTo(x + 2.6 * u, y + u); g.stroke() };
    const u = 6.5, step = 5.2 * u; for (let x = b0 + bw + 6; x < W - b0 - bw - step; x += step) { key(x, b0 + 4, u); key(x, H - b0 - bw + 4, u) } for (let y = b0 + bw + 6; y < H - b0 - bw - step; y += step) { g.save(); g.translate(b0 + bw - 4, y); g.rotate(Math.PI / 2); key(0, 0, u); g.restore(); g.save(); g.translate(W - b0 - 4, y); g.rotate(Math.PI / 2); key(0, 0, u); g.restore() }
    g.lineWidth = 3; g.strokeRect(b0, b0, W - 2 * b0, H - 2 * b0); g.strokeRect(b0 + bw, b0 + bw, W - 2 * b0 - 2 * bw, H - 2 * b0 - 2 * bw);
    // 四角玫瑰花紋
    for (const [cx, cy] of [[b0 + bw / 2, b0 + bw / 2], [W - b0 - bw / 2, b0 + bw / 2], [b0 + bw / 2, H - b0 - bw / 2], [W - b0 - bw / 2, H - b0 - bw / 2]]) { g.save(); g.beginPath(); g.arc(cx, cy, 34, 0, 7); g.fillStyle = isC ? '#1A2750' : isB ? '#555' : '#000'; g.fill(); g.lineWidth = 1.4; for (let k = 0; k < 24; k++) { g.beginPath(); g.ellipse(cx, cy, 28, 12, k * Math.PI / 24, 0, 7); g.stroke() } g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, 34, 0, 7); g.stroke(); g.fillStyle = gold; g.beginPath(); g.arc(cx, cy, 7, 0, 7); g.fill(); g.restore() }
  }
  g.fillStyle = g.strokeStyle = gold;
  g.lineWidth = 4; g.strokeRect(M + 30, M + 30, W - 2 * M - 60, H - 2 * M - 60);
  // 細線波紋帶
  if (!isB) guilloche(g, M + 50, M + 50, W - 2 * M - 100, H - 2 * M - 100, isC ? 'rgba(176,138,68,.55)' : 'rgba(255,255,255,.5)', 2);
  g.lineWidth = 3; g.strokeRect(M + 74, M + 74, W - 2 * M - 148, H - 2 * M - 148);
  // 四角花飾
  for (const [x, y, sx, sy] of [[M + 30, M + 30, 1, 1], [W - M - 30, M + 30, -1, 1], [M + 30, H - M - 30, 1, -1], [W - M - 30, H - M - 30, -1, -1]]) { g.save(); g.translate(x, y); g.scale(sx, sy); flourish(g, .92); g.restore() }
  for (const [x, y, r] of [[M + 32, H / 2, Math.PI / 2], [W - M - 32, H / 2, -Math.PI / 2], [W / 2, H - M - 32, Math.PI]]) { g.save(); g.translate(x, y); g.rotate(-r); midOrn(g, 1.1); g.restore() }
  // 上方中央徽飾：Logo 金章
  if (opt.frameOnly) { const cx = W / 2, cy = 148; g.save(); g.beginPath(); g.arc(cx, cy + 92, 90, 0, 7); g.fillStyle = isC ? '#1A2750' : '#000'; if (!isB) g.fill(); g.lineWidth = 10; g.strokeStyle = gold; g.stroke(); g.restore(); g.drawImage(tint(A.logo, isC ? GOLD_L : '#fff', 140, 140), cx - 70, cy + 22, 140, 140); return }
  { const cx = W / 2, cy = 148; g.save(); g.beginPath(); g.arc(cx, cy + 92, 90, 0, 7); g.fillStyle = isC ? '#1A2750' : '#000'; if (!isB) g.fill(); g.lineWidth = 10; g.strokeStyle = gold; g.stroke(); g.restore(); g.drawImage(tint(A.logo, isC ? GOLD_L : '#fff', 140, 140), cx - 70, cy + 22, 140, 140) }
  // 標題
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = isC ? '#9A6A22' : '#000'; g.font = '800 44px WYRound'; if (!isM && !isB) { g.save(); g.letterSpacing = '14px'; g.fillText('Wei & Yang Legal Persona Lab', W / 2 + 7, 392); g.restore() }
  g.fillStyle = gold; g.save(); g.letterSpacing = '8px'; FIT(g, 'Legal Persona Certificate', W / 2 + 4, 492, 1060, '800', 122); g.restore();
  // 緞帶線＋菱形
  g.fillStyle = gold; g.fillRect(W / 2 - 380, 568, 320, 4); g.fillRect(W / 2 + 60, 568, 320, 4); g.save(); g.translate(W / 2, 570); g.rotate(Math.PI / 4); g.fillRect(-14, -14, 28, 28); g.restore();
  g.font = '800 32px WYRound'; if (isC) { g.fillStyle = '#B08A44'; g.save(); g.letterSpacing = '9px'; g.fillText('CERTIFICATE OF LEGAL PERSONA', W / 2 + 4, 622); g.restore() }
  // 鋼印（燙金凸版）
  const e = opt.e ?? 1, cy = 975, R = 320;
  if (e > 0) { if (isC) { g.globalAlpha = e; sealArt(g, W / 2, cy, R, '#B8873A') } else if (isM) { g.globalAlpha = e; sealArt(g, W / 2, cy, R, '#fff') } else { g.save(); for (const [b, a] of [[12, .5], [5, .6], [0, .35]]) { g.filter = b ? `blur(${b}px)` : 'none'; g.globalAlpha = a * e; sealArt(g, W / 2, cy, R, '#fff') } g.restore() } g.globalAlpha = 1; g.filter = 'none' }
  // 下方文字
  if (opt.text !== false && isC) {
    g.fillStyle = '#8A6A3A'; g.font = '800 46px WYRound'; g.save(); g.letterSpacing = '12px'; g.fillText('Your Legal Persona', W / 2 + 6, 1352); g.restore();
    { g.save(); g.strokeStyle = gold; const cx = W / 2, cy = 1478, w = 1000, h = 196; g.lineWidth = 4; const rr = (x, y, w2, h2, r) => { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w2 - r, y); g.quadraticCurveTo(x + w2, y, x + w2, y + r); g.lineTo(x + w2, y + h2 - r); g.quadraticCurveTo(x + w2, y + h2, x + w2 - r, y + h2); g.lineTo(x + r, y + h2); g.quadraticCurveTo(x, y + h2, x, y + h2 - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); g.stroke() }; rr(cx - w / 2, cy - h / 2, w, h, 40); g.lineWidth = 1.6; rr(cx - w / 2 + 12, cy - h / 2 + 12, w - 24, h - 24, 30);
      for (const s2 of [-1, 1]) { g.save(); g.translate(cx + s2 * (w / 2 + 6), cy); g.scale(s2, 1); g.lineWidth = 3.4; g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(40, -40, 50, 0, 20, 4); g.bezierCurveTo(4, 6, 6, -14, 18, -12); g.stroke(); g.beginPath(); g.moveTo(0, 40); g.bezierCurveTo(40, 40, 50, 0, 20, -4); g.stroke(); g.fillStyle = gold; g.beginPath(); g.arc(30, 0, 6, 0, 7); g.fill(); g.restore() }
      g.restore() }
    g.fillStyle = '#7A1F14'; g.save(); g.letterSpacing = '6px'; FIT(g, opt.name, W / 2 + 3, 1478, 880, '800', 150); g.restore();
    if (opt.quote) { g.fillStyle = '#9A6A22'; FIT(g, '“' + opt.quote + '”', W / 2, 1626, 960, '800', 44) }
    g.fillStyle = '#4A3A22'; FIT(g, opt.desc, W / 2, 1694, 960, '500', 42);
    // 簽發列
    g.fillStyle = GOLD; g.fillRect(W / 2 - 260, 1726, 520, 3); g.fillStyle = '#6B5A3E'; FIT(g, 'Wei & Yang International Law Firm　YES, WE DO! Islands', W / 2, 1762, 1000, '800', 34); g.fillStyle = '#9A8A6E'; g.font = '500 24px WYRound'; g.fillText('For fun only. This certificate has no legal effect.', W / 2, 1790); g.textAlign = 'center';
  }
  if (opt.text !== false && isM) { g.fillStyle = '#fff'; g.fillRect(W / 2 - 260, 1726, 520, 3) }
  // 紅印（照搬律師函）
  if (opt.seal && isC) { g.save(); g.globalCompositeOperation = 'multiply'; g.translate(opt.sx ?? 1160, opt.sy ?? 1190); g.rotate(-8 * Math.PI / 180); g.globalAlpha = .9 * (opt.sealA ?? 1); g.fillStyle = '#C8342B'; const sc = opt.ss ?? .95; g.drawImage(A.ring, -104 * sc, -104 * sc, 208 * sc, 208 * sc); const fit = (t, f, w, y) => { g.font = f; const m = g.measureText(t).width || w; g.save(); g.translate(0, y); g.scale(w / m, 1); g.fillText(t, 0, 0); g.restore() }; fit('YES, WE DO!', '900 ' + (34 * sc) + 'px WYMing', 96 * sc, -15 * sc); fit('YES, WE DO!', '700 ' + (13.5 * sc) + 'px WYRound,Arial,sans-serif', 81 * sc, 14 * sc); g.restore() }
}
function FIT(g, t, x, y, mw, wt, sz) { g.font = wt + ' ' + sz + 'px WYRound'; while (sz > 12 && g.measureText(t).width > mw) { sz -= 2; g.font = wt + ' ' + sz + 'px WYRound' } g.fillText(t, x, y) }
export function build(opt) {
  const color = mk(), metal = mk(), bump = mk();
  drawCert(color.getContext('2d'), 'color', opt); drawCert(metal.getContext('2d'), 'metal', opt); drawCert(bump.getContext('2d'), 'bump', opt);
  // 毛邊：alpha 由 color 的外緣決定
  const a = mk(); { const g = a.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, PW, PH); g.fillStyle = '#fff'; let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; g.beginPath(); const j = () => 3 + r() * 7; for (let x = 0; x <= PW; x += 8) g.lineTo(x, j()); for (let y = 0; y <= PH; y += 8) g.lineTo(PW - j(), y); for (let x = PW; x >= 0; x -= 8) g.lineTo(x, PH - j()); for (let y = PH; y >= 0; y -= 8) g.lineTo(j(), y); g.closePath(); g.fill() }
  return { color, metal, bump, alpha: a };
}
