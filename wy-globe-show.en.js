// Wei & Yang Global Night（陳老闆 12-04 定名）：企業島大樓正面燈光畫面；每晚 21:00，依星期換城市
// 畫在一張畫布上（演出時才產生、演完放掉），貼在大樓正面
export const CITIES = [ // 星期日～六
  { k: 'SYD', n: 'Sydney', en: 'SYDNEY', tz: 'Australia/Sydney', mark: 'bridge', hi: 'G\'day!', sig: 'fireworks' },
  { k: 'NYC', n: 'New York', en: 'NEW YORK', tz: 'America/New_York', mark: 'liberty', hi: 'Good evening!', sig: 'ball' },
  { k: 'TYO', n: 'Tokyo', en: 'TOKYO', tz: 'Asia/Tokyo', mark: 'tower', hi: 'こんばんは', sig: 'sakura' },
  { k: 'LON', n: 'London', en: 'LONDON', tz: 'Europe/London', mark: 'clock', hi: 'Good evening!', sig: 'chime' },
  { k: 'PAR', n: 'Paris', en: 'PARIS', tz: 'Europe/Paris', mark: 'eiffel', hi: 'Bonsoir !', sig: 'sparkle' },
  { k: 'SEL', n: 'Seoul', en: 'SEOUL', tz: 'Asia/Seoul', mark: 'needle', hi: '안녕하세요', sig: 'towerglow' },
  { k: 'SIN', n: 'Singapore', en: 'SINGAPORE', tz: 'Asia/Singapore', mark: 'sands', hi: 'Good evening!', sig: 'beams' },
];
export const DUR = 50;
const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
const seg = (t, a, b) => ease((t - a) / (b - a));
export function localTime(tz, base) { try { return new Date(base || Date.now()).toLocaleTimeString('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }) } catch (e) { return '--:--' } }
// 當地時間 → 天色（深夜、清晨、白天、傍晚）
function sky(h) { if (h >= 6 && h < 9) return ['#F7B267', '#F4845F', '#8FB8E8']; if (h >= 9 && h < 17) return ['#7EC8F2', '#A8DBF7', '#E3F4FF']; if (h >= 17 && h < 19) return ['#F79D65', '#C86B98', '#4B4A8F']; return ['#1B2350', '#2D2A6E', '#4A3A8A'] }
function mark(g, kind, x, y, s, col) { // 簡化地標剪影（一般建築外形，不用任何商標圖）
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath();
  if (kind === 'liberty') { g.rect(-10, -40, 20, 40); g.rect(-6, -70, 12, 30); g.arc(0, -76, 7, 0, 7); g.rect(5, -110, 4, 34); g.moveTo(3, -110); g.lineTo(11, -110); g.lineTo(7, -122); }
  else if (kind === 'tower') { g.moveTo(-34, 0); g.lineTo(-6, -120); g.lineTo(6, -120); g.lineTo(34, 0); g.lineTo(22, 0); g.lineTo(3, -100); g.lineTo(-3, -100); g.lineTo(-22, 0); g.rect(-18, -48, 36, 6); g.rect(-9, -88, 18, 5); g.rect(-1.5, -150, 3, 30) }
  else if (kind === 'clock') { g.rect(-14, -120, 28, 120); g.moveTo(-16, -120); g.lineTo(0, -150); g.lineTo(16, -120); g.rect(-1.5, -165, 3, 16) }
  else if (kind === 'eiffel') { g.moveTo(-40, 0); g.quadraticCurveTo(-10, -50, -4, -140); g.lineTo(4, -140); g.quadraticCurveTo(10, -50, 40, 0); g.lineTo(26, 0); g.quadraticCurveTo(0, -36, -26, 0); g.rect(-24, -48, 48, 5); g.rect(-11, -92, 22, 4); g.rect(-1, -160, 2, 20) }
  else if (kind === 'needle') { g.moveTo(-26, 0); g.lineTo(-8, -40); g.lineTo(8, -40); g.lineTo(26, 0); g.rect(-3, -110, 6, 70); g.ellipse(0, -112, 12, 7, 0, 0, 7); g.rect(-1, -150, 2, 36) }
  else if (kind === 'sands') { for (const dx of [-36, 0, 36]) g.rect(dx - 10, -100, 20, 100); g.moveTo(-58, -104); g.quadraticCurveTo(0, -120, 64, -102); g.lineTo(64, -96); g.quadraticCurveTo(0, -112, -58, -98) }
  else { g.moveTo(-70, 0); g.quadraticCurveTo(0, -110, 70, 0); g.lineTo(60, 0); g.quadraticCurveTo(0, -94, -60, 0); for (let k = -50; k <= 50; k += 16) g.rect(k - 1, -60 + Math.abs(k) * .9, 2, 60 - Math.abs(k) * .9); g.rect(-74, -40, 6, 40); g.rect(68, -40, 6, 40) }
  g.fill(); g.restore();
}
function clock(g, x, y, r, hhmm, label, a) {
  const [hh, mm] = hhmm.split(':').map(Number); g.save(); g.globalAlpha = a;
  g.fillStyle = 'rgba(255,248,230,.95)'; g.strokeStyle = '#E8C46A'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = '#1A2B4C'; for (let k = 0; k < 12; k++) { const an = k / 12 * Math.PI * 2; g.lineWidth = k % 3 ? 2 : 4; g.beginPath(); g.moveTo(x + Math.sin(an) * r * .78, y - Math.cos(an) * r * .78); g.lineTo(x + Math.sin(an) * r * .9, y - Math.cos(an) * r * .9); g.stroke() }
  const ha = ((hh % 12) + mm / 60) / 12 * Math.PI * 2, ma = mm / 60 * Math.PI * 2; g.lineCap = 'round';
  g.lineWidth = 7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(ha) * r * .5, y - Math.cos(ha) * r * .5); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(ma) * r * .74, y - Math.cos(ma) * r * .74); g.stroke();
  g.fillStyle = '#C8312A'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill();
  g.fillStyle = '#FFE7B0'; g.font = '900 30px WYRound,"Noto Sans TC",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, x, y + r + 32);
  g.font = '800 24px WYRound,sans-serif'; g.fillText(hhmm, x, y + r + 64); g.restore();
}

// v2：每座城市的招牌時刻（只在右半邊城市那一側，慢慢出現、不閃）
function signature(g, kind, x, y, W, H, a, t) {
  if (a <= 0) return; g.save(); g.globalAlpha = a;
  if (kind === 'sakura') { for (let k = 0; k < 26; k++) { const px = x - W * .22 + ((k * 53) % 100) / 100 * W * .44, py = ((k * 37 + t * 40) % (H * .7)); g.fillStyle = k % 2 ? '#FFC2D4' : '#FFE1EA'; g.beginPath(); g.ellipse(px, py, 7, 4.5, k + t, 0, 7); g.fill() } }
  else if (kind === 'sparkle') { for (let k = 0; k < 18; k++) { const px = x + Math.sin(k * 2.1) * 34 * (k / 18), py = y - 20 - (k / 18) * 150; const s = 2.5 + (Math.sin(t * 1.5 + k) * .5 + .5) * 3; g.fillStyle = '#FFF4C8'; g.beginPath(); g.arc(px, py, s, 0, 7); g.fill() } }
  else if (kind === 'towerglow') { const cy = y - 112; for (let r = 0; r < 4; r++) { const rr = 18 + r * 16 + ((t * 10) % 16); g.strokeStyle = `rgba(255,214,120,${.55 - r * .12})`; g.lineWidth = 3; g.beginPath(); g.ellipse(x, cy, rr, rr * .45, 0, 0, 7); g.stroke() } const hue = (t * 12) % 360; g.fillStyle = `hsla(${hue},80%,70%,.9)`; g.beginPath(); g.ellipse(x, cy, 12, 7, 0, 0, 7); g.fill() }
  else if (kind === 'ball') { const yy = y - 160 + Math.min(1, (t % 12) / 10) * 90; g.fillStyle = '#FFE7A0'; g.beginPath(); g.arc(x, yy, 14, 0, 7); g.fill(); g.strokeStyle = '#C99A45'; g.lineWidth = 2; g.stroke() }
  else if (kind === 'fireworks') { for (let f = 0; f < 3; f++) { const fx = x - 50 + f * 50, fy = y - 140 - f * 12, r = 18 + ((t * 14 + f * 9) % 34); for (let k = 0; k < 12; k++) { const an = k / 12 * Math.PI * 2; g.fillStyle = ['#FFD46A', '#FF9EC0', '#9EE6FF'][f]; g.beginPath(); g.arc(fx + Math.cos(an) * r, fy + Math.sin(an) * r, 2.6, 0, 7); g.fill() } } }
  else if (kind === 'beams') { for (let k = 0; k < 4; k++) { const an = -Math.PI / 2 + Math.sin(t * .4 + k) * .5; g.strokeStyle = 'rgba(180,220,255,.45)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 30 + k * 20, y - 100); g.lineTo(x - 30 + k * 20 + Math.cos(an) * 200, y - 100 + Math.sin(an) * 200); g.stroke() } }
  else if (kind === 'chime') { for (let r = 0; r < 3; r++) { const rr = 14 + r * 14 + ((t * 8) % 14); g.strokeStyle = `rgba(255,230,160,${.5 - r * .14})`; g.lineWidth = 3; g.beginPath(); g.arc(x, y - 100, rr, 0, 7); g.stroke() } }
  g.restore();
}
// t：秒（0～DUR）；W×H 畫布；logo：Logo 圖；guest：{ name, img } 訪客自己登場
export function draw(g, W, H, t, city, logo, now, guest) {
  const lt = localTime(city.tz, now), hr = +lt.slice(0, 2);
  g.clearRect(0, 0, W, H);
  const on = seg(t, 0, 3) * (1 - seg(t, DUR - 3, DUR)); if (on <= 0) return;
  // 1 大樓窗戶由下往上亮（0～6 秒）
  const rows = 12, cols = 8, rise = seg(t, 1, 6), split = seg(t, 9, 14), merge = seg(t, 30, 36);
  const sk = sky(hr), half = W / 2;
  // 2 兩邊天色（Taipei夜晚｜當天城市當地天色），中間往兩邊打開
  g.save(); g.globalAlpha = on * split * (1 - merge * .85);
  let gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#141A44'); gr.addColorStop(1, '#3A2E78'); g.fillStyle = gr; g.fillRect(0, 0, half * split, H);
  gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, sk[2]); gr.addColorStop(.55, sk[1]); gr.addColorStop(1, sk[0]); g.fillStyle = gr; g.fillRect(W - half * split, 0, half * split, H);
  // Taipei星星（慢慢亮，不閃）
  g.fillStyle = '#FFF4C8'; for (let k = 0; k < 28; k++) { const sx = (k * 97) % half, sy = (k * 53) % (H * .55); if (sx < half * split) { g.globalAlpha = on * split * (1 - merge) * (.5 + .5 * ((k % 3) / 2)); g.beginPath(); g.arc(sx, sy, 1.6 + (k % 3), 0, 7); g.fill() } }
  g.globalAlpha = on * split * (1 - merge * .85);
  // 太陽或月亮
  if (hr >= 6 && hr < 18) { g.fillStyle = '#FFD24D'; g.beginPath(); g.arc(W - half * .5, H * .26 + (1 - seg(t, 10, 20)) * 60, 34, 0, 7); g.fill() } else { g.fillStyle = '#FFF1C2'; g.beginPath(); g.arc(W - half * .42, H * .2, 26, 0, 7); g.fill(); g.fillStyle = sk[2]; g.beginPath(); g.arc(W - half * .42 + 11, H * .2 - 6, 22, 0, 7); g.fill() }
  // 地平線剪影：左Taipei（一般城市天際線）、右當天城市地標
  g.fillStyle = 'rgba(10,14,40,.85)'; for (let k = 0; k < 9; k++) { const bw = 28 + (k * 13) % 22, bh = 60 + (k * 37) % 110; g.fillRect(k * half / 9, H * .72 - bh, bw, bh + H * .3) }
  mark(g, city.mark, W - half * .5, H * .72, 1.15, hr >= 6 && hr < 18 ? 'rgba(40,40,80,.75)' : 'rgba(10,14,40,.85)'); g.fillStyle = hr >= 6 && hr < 18 ? 'rgba(40,40,80,.75)' : 'rgba(10,14,40,.85)'; g.fillRect(half, H * .72, half, H * .3);
  g.restore();
  // 窗格燈
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const k = 1 - r / rows; const lit = ease((rise * 1.3 - k) * 4); if (lit <= 0) continue; const x = 18 + c * (W - 36) / cols, y = 18 + r * (H - 36) / rows, w = (W - 36) / cols - 10, h = (H - 36) / rows - 10;
    const beat = .06 * Math.sin(t * Math.PI * 2 * 96 / 60) * seg(t, 1, 3); g.globalAlpha = Math.max(0, on * lit * (.25 + .35 * (1 - split * (1 - merge)) + beat)); g.fillStyle = '#FFD46A'; g.fillRect(x, y, w, h) }
  g.globalAlpha = 1;
  // 3 兩個時鐘（12～30 秒）
  const ca = on * seg(t, 12, 15) * (1 - seg(t, 28, 31));
  if (ca > 0) { clock(g, half * .5, H * .34, 70, '21:00', 'Taipei', ca); clock(g, W - half * .5, H * .34, 70, lt, city.n, ca);
    g.save(); g.globalAlpha = ca; g.fillStyle = '#FFE7B0'; g.font = '900 26px WYRound,sans-serif'; g.textAlign = 'center'; g.fillText('TAIPEI', half * .5, H * .1); g.fillText(city.en, W - half * .5, H * .1); g.restore() }
  // v2 城市招牌時刻＋當地語言晚安（16～29 秒）
  const sa = on * seg(t, 16, 19) * (1 - seg(t, 27, 30));
  signature(g, city.sig, W - half * .5, H * .72, W, H, sa * .9, t);
  if (sa > 0) { g.save(); g.globalAlpha = sa; g.textAlign = 'center'; g.fillStyle = '#FFF1C8'; g.font = '900 30px WYRound,"Noto Sans TC","Noto Sans JP","Noto Sans KR",sans-serif'; g.fillText(city.hi, W - half * .5, H * .63); g.restore() }
  // 4 光往中間合攏，變成太陽 Logo（30～40 秒）
  if (merge > 0) { const sw = half * (1 - merge); g.save(); g.globalAlpha = on * seg(t, 30, 33) * (1 - seg(t, 36, 38)); g.fillStyle = '#F4C552'; g.fillRect(0, H * .3, sw, 6); g.fillRect(W - sw, H * .3, sw, 6);
    const lr = 90 * seg(t, 33, 37); if (lr > 1) { g.fillStyle = '#FFF6E0'; g.beginPath(); g.arc(half, H * .3, lr, 0, 7); g.fill(); g.strokeStyle = '#E8C46A'; g.lineWidth = 8; g.stroke();
      for (let k = 0; k < 16; k++) { const an = k / 16 * Math.PI * 2; g.fillStyle = '#F4C552'; g.beginPath(); g.moveTo(half + Math.cos(an) * (lr + 8), H * .3 + Math.sin(an) * (lr + 8)); g.lineTo(half + Math.cos(an + .1) * (lr + 34), H * .3 + Math.sin(an + .1) * (lr + 34)); g.lineTo(half + Math.cos(an - .1) * (lr + 34), H * .3 + Math.sin(an - .1) * (lr + 34)); g.fill() }
      if (logo && logo.width) g.drawImage(logo, half - lr * .8, H * .3 - lr * .8, lr * 1.6, lr * 1.6) }
    g.restore() }
  // v2 訪客自己登場（37～44 秒）：Tonight’s Guest City＋訪客角色揮手
  const ga = on * seg(t, 37, 39) * (1 - seg(t, 43.5, 45));
  if (ga > 0 && guest) { g.save(); g.globalAlpha = ga; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (guest.img && guest.img.width) { const gw = W * .7, gh = gw * guest.img.height / guest.img.width; g.drawImage(guest.img, half - gw / 2, H * .44 - gh, gw, gh) }
    g.fillStyle = '#FFE7B0'; g.strokeStyle = '#8A5A12'; g.lineWidth = 5; g.font = '900 30px WYRound,sans-serif'; g.strokeText('Tonight’s Guest City', half, H * .5); g.fillText('Tonight’s Guest City', half, H * .5);
    g.font = '900 46px WYRound,sans-serif'; g.strokeText(guest.name, half, H * .57); g.fillText(guest.name, half, H * .57); g.restore() }
  // 5 YES, WE DO!（43～49 秒）
  const ya = on * seg(t, 43, 45);
  if (ya > 0) { g.save(); g.globalAlpha = ya; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#FFE7B0'; g.strokeStyle = '#8A5A12'; g.lineWidth = 6; g.font = '900 64px WYRound,sans-serif'; g.strokeText('YES, WE DO!', half, H * .46); g.fillText('YES, WE DO!', half, H * .46);
    g.font = '900 32px WYRound,"Noto Sans TC",sans-serif'; g.fillText('Wei & Yang Global Night', half, H * .535); g.fillText('Tonight: ' + city.n, half, H * .585); g.restore() }
}
