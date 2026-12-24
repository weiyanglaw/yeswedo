// 德威陽｜有法度 Q 版角色 v2（原創造型）：超大頭、短手短腳、大眼星光、肉肉臉頰。
// buildChibi(THREE, profile) 回傳 { group, update(profile), tick(timeMs), hop() }
export const CHIBI_SKINS = { light:'#FFE3D0', fair:'#F7CFB3', tan:'#E0AA82', deep:'#A0704F' };
export const CHIBI_HAIR_COLORS = { black:'#2B2321', brown:'#6B4430', chestnut:'#A0603A', blonde:'#E8C072', pink:'#EE9DB8' };
export const CHIBI_OUTFITS = {
  // 日常
  office:  { label:'Office', top:'#2F4A6E', shirt:'#FFFFFF', bottom:'#2B3A55', shoes:'#3A2A24', tie:'#C6A25D' },
  casual:  { label:'Casual',   top:'#86C0EC', bottom:'#4467A0', shoes:'#FFFFFF', pocket:'#FFD25A' },
  student: { label:'Student',   top:'#FFFFFF', bottom:'#2E3F66', shoes:'#2B2321', ribbon:'#E05561' },
  dress:   { label:'Dress',   dress:'#F5A9C6', shoes:'#FFFFFF', lace:'#FFFFFF' },
  sport:   { label:'Sporty',   top:'#F0705C', bottom:'#8C93A0', shoes:'#FFFFFF', stripe:'#FFFFFF' },
  // 職業
  doctor:    { label:'Doctor',   top:'#9CC9E8', bottom:'#9CC9E8', shoes:'#FFFFFF', coat:'#FFFFFF', stetho:true },
  nurse:     { label:'Nurse', top:'#F6C1D1', bottom:'#F6C1D1', shoes:'#FFFFFF', hat:'nurse' },
  engineer:  { label:'Engineer', top:'#5B8DB8', bottom:'#3E4B5E', shoes:'#6B4A2E', vest:'#FF8A2A', hat:'hard' },
  chef:      { label:'Chef',   top:'#FFFFFF', bottom:'#2B2B33', shoes:'#2B2321', hat:'chef', scarf:'#E0484E', buttons:'#2B2B33' },
  detective: { label:'Detective',   top:'#6E5A48', bottom:'#4A3E35', shoes:'#3A2A24', coat:'#C49A6C', hat:'detective' },
  // 法袍：底色一律黑色，領、袖、對襟鑲邊（依服制規則的色別）
  judge:      { label:'Judge',   robe:'#1F1F26', trim:'#2F6FD0' },
  prosecutor: { label:'Prosecutor', robe:'#1F1F26', trim:'#7B3FA6' },
  lawyer:     { label:'Lawyer',   robe:'#1F1F26', trim:'#FFFFFF' },
  clerk:      { label:'Court Clerk', robe:'#1F1F26', trim:'#3B3B46', glossTrim:true },
  // 特別
  tux:     { label:'Tuxedo', top:'#1E1E26', shirt:'#FFFFFF', bottom:'#1E1E26', shoes:'#111111', bowtie:'#1E1E26', flower:'#E0484E' },
  gown:    { label:'Evening Gown',   gown:'#6C5BD4', shoes:'#E8C072', sash:'#E8C072' },
  qipao:   { label:'Qipao',     qipao:'#D2393F', trim:'#E8C072', shoes:'#2B2321' },
  winter:  { label:'Winter',     top:'#E9A23B', bottom:'#3E4B5E', shoes:'#6B4A2E', puffy:true, scarf:'#D24B4B', hat:'beanie' },
  aloha:   { label:'Summer',     top:'#3BB3A6', bottom:'#E9D9B5', shoes:'#F2C14E', flowers:['#FFE36E','#FF7FA0','#FFFFFF'] },
};
export const CHIBI_OUTFIT_GROUPS = [
  ['Everyday', ['office','casual','student','dress','sport']],
  ['Careers', ['doctor','nurse','engineer','chef','detective']],
  ['Robes', ['judge','prosecutor','lawyer','clerk']],
  ['Special', ['tux','gown','qipao','winter','aloha']],
];
export const CHIBI_CASUAL = CHIBI_OUTFIT_GROUPS[0][1];
export const CHIBI_ROBES = CHIBI_OUTFIT_GROUPS[2][1];
export const CHIBI_HAIRS = { short:'Short', bob:'Bob', twin:'Pigtails', pony:'Ponytail', buns:'Bun', curly:'Curly' };
export const CHIBI_ACCESSORIES = { none:'None', glasses:'Glasses', bow:'Bow', beret:'Beret', bag:'Briefcase' };


// ---------- 畫在臉上的五官（插畫風） ----------
const FACE_W = 512, FACE_H = 256, FACE_PHI = 1.9, FACE_T0 = 1.05, FACE_TL = 1.3;
export function drawFace(ctx, o = {}) {
  const { girl = false, expr = 'normal', mouthY = -0.05, f = {} } = o;
  const eye = f.eye || o.eye || '#6B4434';
  const ew = f.eyeW || 1, eh = f.eyeH || 1, lid = f.lid || 0, bt = f.browThick || 0.018, btilt = f.browTilt || 0, by = f.browY || 0, mouthStyle = f.mouth || 'cat', lashes = f.lashes ?? girl;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, FACE_W, FACE_H);
  // 世界座標（頭部正面，Y 向上）→ 畫布
  ctx.setTransform(374, 0, 0, -298, 256, 102);
  const ell = (x, y, rx, ry, fill) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); };
  const stroke = (w, c, f) => { ctx.lineWidth = w; ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); f(); ctx.stroke(); };
  const ink = '#3A2320';
  // 腮紅：柔和漸層
  for (const s of [-1, 1]) {
    const g = ctx.createRadialGradient(0.4 * s, -0.25, 0, 0.4 * s, -0.25, 0.12);
    g.addColorStop(0, f.blush || (girl ? 'rgba(255,120,150,.75)' : 'rgba(255,135,150,.6)')); g.addColorStop(1, 'rgba(255,140,160,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0.4 * s, -0.25, 0.12, 0.08, 0, 0, Math.PI * 2); ctx.fill();
    if (!f.softBlush) for (const k of [-1, 0, 1]) stroke(0.008, 'rgba(230,90,120,.55)', () => { ctx.moveTo(0.4 * s + k * 0.035 - 0.012, -0.235); ctx.lineTo(0.4 * s + k * 0.035 + 0.008, -0.265); });
  }
  // 眉毛
  for (const s of [-1, 1]) stroke(bt, f.browColor || '#5A3A2E', () => { ctx.moveTo(0.18 * s, 0.1 + by - btilt); ctx.quadraticCurveTo(0.25 * s, 0.13 + by, 0.32 * s, 0.11 + by + btilt); });
  const beanEye = (s) => {        // 黑豆眼：圓圓的黑眼睛＋一顆大亮點
    const x = 0.25 * s, y = -0.12;
    ctx.save(); ctx.translate(x, y); ctx.scale(ew, eh); ctx.translate(-x, -y);
    ell(x, y, 0.07, 0.095, ink); ell(x - 0.022, y + 0.035, 0.026, 0.03, '#FFFFFF'); ell(x + 0.02, y - 0.04, 0.01, 0.01, '#FFFFFF');
    ctx.restore();
  };
  const smileEye = (s) => {       // 彎彎笑眼＋睫毛
    const x = 0.25 * s;
    stroke(0.032, ink, () => { ctx.moveTo(x - 0.11, -0.12); ctx.quadraticCurveTo(x, 0.0, x + 0.11, -0.12); });
    for (const k of [0, 1, 2].slice(0, f.lashCount || 2)) stroke(0.016, ink, () => { const ex = x + 0.1 * s - k * 0.012 * s, ey = -0.1 + k * 0.03; ctx.moveTo(ex, ey); ctx.lineTo(ex + 0.05 * s, ey + 0.02 + k * 0.012); });
  };
  const sleepyEye = (s) => {      // 單眼皮杏仁眼：細長、外眼角微垂、慵懶放鬆
    const x = 0.25 * s, y = -0.11;
    const almond = () => { ctx.beginPath(); ctx.moveTo(x - 0.135 * s, y + 0.01); ctx.quadraticCurveTo(x, y + 0.12, x + 0.13 * s, y - 0.02); ctx.quadraticCurveTo(x + 0.02 * s, y - 0.1, x - 0.135 * s, y + 0.01); ctx.closePath(); };
    almond(); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    ctx.save(); almond(); ctx.clip();
    ell(x + 0.005 * s, y - 0.005, 0.068, 0.085, eye); ell(x + 0.005 * s, y - 0.005, 0.038, 0.05, '#1A0E0C');
    ell(x - 0.02 * s, y + 0.03, 0.018, 0.02, '#FFFFFF');
    ctx.fillStyle = 'rgba(58,35,32,.18)'; ctx.fillRect(x - 0.2, y + 0.03, 0.4, 0.1);   // 上眼瞼陰影
    ctx.restore();
    stroke(0.03, ink, () => { ctx.moveTo(x - 0.14 * s, y + 0.015); ctx.quadraticCurveTo(x, y + 0.125, x + 0.14 * s, y - 0.035); });
    stroke(0.01, 'rgba(58,35,32,.5)', () => { ctx.moveTo(x - 0.1 * s, y - 0.05); ctx.quadraticCurveTo(x + 0.02 * s, y - 0.095, x + 0.12 * s, y - 0.03); });
  };
  const smileOpenEye = (s) => {   // 笑起來的眼睛：下眼瞼往上推，眼睛呈彎月但仍看得到瞳孔
    const x = 0.25 * s, y = -0.1;
    ctx.save(); ctx.translate(x, y); ctx.scale(ew, eh); ctx.translate(-x, -y);
    ell(x, y, 0.118, 0.14, ink);
    const g = ctx.createLinearGradient(0, y + 0.13, 0, y - 0.13); g.addColorStop(0, '#2A1714'); g.addColorStop(0.6, eye); g.addColorStop(1, '#D8A070');
    ell(x, y - 0.004, 0.1, 0.122, g); ell(x, y - 0.01, 0.05, 0.064, '#1E0F0C');
    ell(x - 0.035, y + 0.05, 0.04, 0.045, '#FFFFFF'); ell(x + 0.04, y - 0.03, 0.016, 0.016, 'rgba(255,255,255,.9)');
    // 下眼瞼：膚色彎弧蓋住下半部
    ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, 0.13, 0.155, 0, 0, Math.PI * 2); ctx.clip();
    ctx.beginPath(); ctx.moveTo(x - 0.17, y - 0.2); ctx.lineTo(x - 0.17, y - 0.06); ctx.quadraticCurveTo(x, y + 0.02 - (f.smileLift || 0), x + 0.17, y - 0.06); ctx.lineTo(x + 0.17, y - 0.2); ctx.closePath();
    ctx.fillStyle = o.skin || '#FFE3D0'; ctx.fill(); ctx.restore();
    stroke(0.014, 'rgba(58,35,32,.7)', () => { ctx.moveTo(x - 0.11, y - 0.055); ctx.quadraticCurveTo(x, y + 0.0 - (f.smileLift || 0), x + 0.11, y - 0.055); });
    stroke(0.032, ink, () => { ctx.ellipse(x, y, 0.124, 0.146, 0, Math.PI * 0.1, Math.PI * 0.9); });
    if (f.crease) stroke(0.01, 'rgba(58,35,32,.55)', () => { ctx.ellipse(x, y + 0.012, 0.13, 0.17, 0, Math.PI * 0.18, Math.PI * 0.82); });   // 雙眼皮線
    if (lashes) for (const k of [0, 1]) stroke(0.015, ink, () => { const a = 0.14 + k * 0.15, ex = x + Math.cos(a) * 0.124 * s, ey = y + Math.sin(a) * 0.146; ctx.moveTo(ex, ey); ctx.lineTo(ex + 0.04 * s, ey + 0.03 - k * 0.012); });
    ctx.restore();
  };
  const toyEye = (s) => {        // 精品公仔眼：霧面深色橢圓＋一顆柔光
    const x = 0.25 * s, y = -0.11;
    ctx.save(); ctx.translate(x, y); ctx.scale(ew, eh); ctx.translate(-x, -y);
    const g = ctx.createRadialGradient(x - 0.02, y + 0.03, 0.01, x, y, 0.1); g.addColorStop(0, f.eye || '#5A3A2E'); g.addColorStop(1, '#1E1412');
    ell(x, y, 0.072, 0.092, g); ell(x - 0.024, y + 0.036, 0.022, 0.026, 'rgba(255,255,255,.92)'); ell(x + 0.022, y - 0.035, 0.008, 0.008, 'rgba(255,255,255,.7)');
    ctx.restore();
  };
  const glossEye = (s) => {      // 德威陽漫畫眼：大而亮、深色上眼線、琥珀漸層瞳孔、多重反光
    const x = 0.25 * s, y = -0.1;
    ctx.save(); ctx.translate(x, y); ctx.scale(ew, eh); ctx.translate(-x, -y);
    ell(x, y - 0.005, 0.11, 0.136, '#FFFFFF');
    const g = ctx.createLinearGradient(0, y + 0.13, 0, y - 0.13); g.addColorStop(0, '#2B160F'); g.addColorStop(0.5, f.eye || '#6A3F25'); g.addColorStop(1, '#D9A066');
    ell(x, y - 0.01, 0.104, 0.13, g);
    ctx.globalAlpha = .35; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; stroke(0.004, '#2B160F', () => { ctx.moveTo(x + Math.cos(a) * 0.04, y - 0.012 + Math.sin(a) * 0.05); ctx.lineTo(x + Math.cos(a) * 0.088, y - 0.012 + Math.sin(a) * 0.11); }); } ctx.globalAlpha = 1;
    ell(x, y - 0.012, 0.045, 0.058, '#1A0C08');
    ell(x - 0.04 * s * 0 - 0.035, y + 0.045, 0.04, 0.048, '#FFFFFF'); ell(x + 0.04, y - 0.06, 0.018, 0.018, 'rgba(255,255,255,.95)'); ell(x + 0.01, y + 0.07, 0.01, 0.01, 'rgba(255,255,255,.8)');
    stroke(0.036, '#2A1712', () => { ctx.ellipse(x, y - 0.004, 0.113, 0.14, 0, Math.PI * 0.08, Math.PI * 0.92); });
    stroke(0.008, 'rgba(42,23,18,.3)', () => { ctx.ellipse(x, y + 0.012, 0.122, 0.16, 0, Math.PI * 0.25, Math.PI * 0.75); });
    if (lashes) for (const k of [0, 1]) stroke(0.016, '#2A1712', () => { const a = 0.1 + k * 0.14, ex = x + Math.cos(a) * 0.113 * s, ey = y - 0.004 + Math.sin(a) * 0.14; ctx.moveTo(ex, ey); ctx.lineTo(ex + 0.035 * s, ey + 0.02); });
    stroke(0.008, 'rgba(42,23,18,.45)', () => { ctx.ellipse(x, y, 0.1, 0.13, 0, Math.PI * 1.25, Math.PI * 1.75); });
    ctx.restore();
  };
  const filmEye = (s) => {       // 電影動畫眼：杏仁形眼白＋偏小瞳孔＋自然眼皮
    const x = 0.24 * s, y = -0.1; ctx.save(); ctx.translate(x, y); ctx.scale(1.45, 1.45); ctx.translate(-x, -y);
    const alm = () => { ctx.beginPath(); ctx.moveTo(x - 0.1 * s, y - 0.005); ctx.quadraticCurveTo(x - 0.01 * s, y + 0.085, x + 0.1 * s, y + 0.01); ctx.quadraticCurveTo(x + 0.01 * s, y - 0.075, x - 0.1 * s, y - 0.005); ctx.closePath(); };
    alm(); ctx.fillStyle = '#FBF7F2'; ctx.fill(); ctx.save(); alm(); ctx.clip();
    const g = ctx.createRadialGradient(x, y, 0.005, x, y, 0.06); g.addColorStop(0, '#2A160E'); g.addColorStop(0.45, f.eye || '#7A4A2A'); g.addColorStop(1, '#3A2216');
    ell(x + 0.004 * s, y, 0.056, 0.062, g); ell(x + 0.004 * s, y, 0.024, 0.027, '#140A06'); ell(x - 0.016, y + 0.024, 0.014, 0.016, '#FFFFFF');
    ctx.fillStyle = 'rgba(80,40,30,.18)'; ctx.fillRect(x - 0.2, y + 0.03, 0.4, 0.08); ctx.restore();
    stroke(0.022, '#2A1712', () => { ctx.moveTo(x - 0.105 * s, y - 0.002); ctx.quadraticCurveTo(x - 0.01 * s, y + 0.092, x + 0.108 * s, y + 0.012); });
    stroke(0.008, 'rgba(60,30,20,.45)', () => { ctx.moveTo(x - 0.085 * s, y + 0.05); ctx.quadraticCurveTo(x, y + 0.115, x + 0.09 * s, y + 0.055); });
    ctx.restore();
  };
  const animeEye = (s) => {      // 日系動畫眼：直長瞳孔、上眼線、兩顆大亮點
    const x = 0.25 * s, y = -0.1;
    ell(x, y, 0.11, 0.155, '#FFFFFF');
    const g = ctx.createLinearGradient(0, y + 0.15, 0, y - 0.15); g.addColorStop(0, '#1C0F0B'); g.addColorStop(0.5, f.eye || '#8A5530'); g.addColorStop(1, '#F2C882');
    ell(x, y - 0.008, 0.095, 0.145, g); ell(x, y + 0.01, 0.045, 0.075, '#120806');
    ell(x - 0.035, y + 0.06, 0.032, 0.044, '#FFFFFF'); ell(x + 0.035, y - 0.07, 0.016, 0.016, 'rgba(255,255,255,.9)');
    stroke(0.036, '#1E1210', () => { ctx.ellipse(x, y, 0.112, 0.157, 0, Math.PI * 0.12, Math.PI * 0.88); });
    if (lashes) stroke(0.02, '#1E1210', () => { const ex = x + Math.cos(0.3) * 0.112 * s, ey = y + Math.sin(0.3) * 0.157; ctx.moveTo(ex, ey); ctx.lineTo(ex + 0.04 * s, ey + 0.02); });
    stroke(0.01, 'rgba(30,18,16,.5)', () => { ctx.moveTo(x - 0.06, y - 0.15); ctx.quadraticCurveTo(x, y - 0.162, x + 0.06, y - 0.15); });
  };
  const toy2Eye = (s) => {       // 潮玩眼：大顆亮面黑眼珠＋白色反光＋短睫毛
    const x = 0.25 * s, y = -0.12;
    const g = ctx.createRadialGradient(x - 0.02, y + 0.03, 0.005, x, y, 0.1); g.addColorStop(0, '#4A3530'); g.addColorStop(1, '#120C0B');
    ell(x, y, 0.082, 0.1, g); ell(x - 0.026, y + 0.04, 0.026, 0.03, '#FFFFFF'); ell(x + 0.028, y - 0.04, 0.01, 0.01, 'rgba(255,255,255,.85)');
    if (lashes) for (const k of [0, 1]) stroke(0.014, '#120C0B', () => { const a = 0.35 + k * 0.3, ex = x + Math.cos(a) * 0.082 * s, ey = y + Math.sin(a) * 0.1; ctx.moveTo(ex, ey); ctx.lineTo(ex + 0.03 * s, ey + 0.025); });
  };
  const refEye = (s) => {        // 參考圖眼：中等大小、深棕瞳孔、厚上眼皮、雙眼皮、兩點反光
    const x = 0.25 * s, y = -0.1;
    if (expr === 'wink' && s === 1) return;
    const sh = () => { ctx.beginPath(); ctx.moveTo(x - 0.105 * s, y - 0.01); ctx.bezierCurveTo(x - 0.07 * s, y + 0.1, x + 0.06 * s, y + 0.11, x + 0.11 * s, y + 0.02); ctx.bezierCurveTo(x + 0.08 * s, y - 0.1, x - 0.06 * s, y - 0.11, x - 0.105 * s, y - 0.01); ctx.closePath(); };
    sh(); ctx.fillStyle = '#FBF8F4'; ctx.fill(); ctx.save(); sh(); ctx.clip();
    const g = ctx.createRadialGradient(x, y - 0.02, 0.005, x, y, 0.085); g.addColorStop(0, '#5A3A28'); g.addColorStop(0.7, '#3A2216'); g.addColorStop(1, '#1E110B');
    ell(x, y - 0.005, 0.07, 0.085, g); ell(x, y - 0.005, 0.032, 0.04, '#120906');
    ell(x - 0.028, y + 0.035, 0.022, 0.025, '#FFFFFF'); ell(x + 0.03, y - 0.04, 0.01, 0.01, 'rgba(255,255,255,.85)');
    ctx.fillStyle = 'rgba(60,30,20,.22)'; ctx.fillRect(x - 0.2, y + 0.045, 0.4, 0.08); ctx.restore();
    stroke(0.03, '#1E120D', () => { ctx.moveTo(x - 0.11 * s, y - 0.005); ctx.bezierCurveTo(x - 0.07 * s, y + 0.105, x + 0.06 * s, y + 0.115, x + 0.12 * s, y + 0.025); });
    if (lashes) stroke(0.016, '#1E120D', () => { ctx.moveTo(x + 0.115 * s, y + 0.03); ctx.lineTo(x + 0.15 * s, y + 0.055); ctx.moveTo(x + 0.095 * s, y + 0.06); ctx.lineTo(x + 0.125 * s, y + 0.09); });
    stroke(0.01, 'rgba(70,40,30,.55)', () => { ctx.moveTo(x - 0.085 * s, y + 0.075); ctx.bezierCurveTo(x - 0.04 * s, y + 0.14, x + 0.06 * s, y + 0.14, x + 0.105 * s, y + 0.07); });
    stroke(0.007, 'rgba(70,40,30,.3)', () => { ctx.moveTo(x - 0.07 * s, y - 0.09); ctx.quadraticCurveTo(x, y - 0.115, x + 0.07 * s, y - 0.085); });
  };
  const openEye = (s) => {
    if (f.eyeType === 'ref') return refEye(s);
    if (f.eyeType === 'film') return filmEye(s);
    if (f.eyeType === 'anime') return animeEye(s);
    if (f.eyeType === 'toy2') return toy2Eye(s);
    if (f.eyeType === 'gloss') return glossEye(s);
    if (f.eyeType === 'toy') return toyEye(s);
    if (f.eyeType === 'bean') return beanEye(s);
    if (f.eyeType === 'sleepy') return sleepyEye(s);
    if (f.eyeType === 'smileopen') return smileOpenEye(s);
    if (f.eyeType === 'smiley') return smileEye(s);
    const x = 0.25 * s, y = -0.1;
    ctx.save(); ctx.translate(x, y); ctx.scale(ew, eh); ctx.translate(-x, -y);
    ell(x, y, 0.118, 0.148, ink);
    const g = ctx.createLinearGradient(0, y + 0.13, 0, y - 0.13);
    g.addColorStop(0, '#2A1714'); g.addColorStop(0.55, eye); g.addColorStop(1, '#E3A877');
    ell(x, y - 0.006, 0.1, 0.13, g);
    ell(x, y - 0.01, 0.052, 0.07, '#24120F');
    ell(x - 0.035, y + 0.05, 0.045, 0.052, '#FFFFFF');
    ell(x + 0.045, y - 0.065, 0.022, 0.022, 'rgba(255,255,255,.95)');
    // 小星星
    ctx.save(); ctx.translate(x + 0.055, y + 0.04); ctx.fillStyle = '#FFFFFF'; ctx.beginPath();
    for (let i = 0; i < 8; i++) { const r = i % 2 ? 0.006 : 0.02, a = i * Math.PI / 4; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath(); ctx.fill(); ctx.restore();
    stroke(0.03, ink, () => { ctx.ellipse(x, y, 0.125, 0.152, 0, Math.PI * 0.12, Math.PI * 0.88); });     // 上眼線
    if (lashes) for (const k of [0, 1, 2]) stroke(0.016, ink, () => { const a = 0.12 + k * 0.13, ex = x + Math.cos(a) * 0.125 * s, ey = y + Math.sin(a) * 0.152; ctx.moveTo(ex, ey); ctx.lineTo(ex + (0.04 + 0.01 * k) * s, ey + 0.035 - k * 0.012); });
    if (lid > 0) {   // 上眼瞼稍微垂下：穩重或笑瞇瞇的眼神
      ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, 0.135, 0.165, 0, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = o.skin || '#FFE3D0'; ctx.fillRect(x - 0.2, y + 0.165 - lid * 0.33, 0.4, 0.3); ctx.restore();
      stroke(0.03, ink, () => { ctx.moveTo(x - 0.128, y + 0.165 - lid * 0.33 - 0.01); ctx.quadraticCurveTo(x, y + 0.165 - lid * 0.33 + 0.03, x + 0.128, y + 0.165 - lid * 0.33 - 0.01); });
    }
    if (f.crease && f.eyeType !== 'smileopen') stroke(0.011, 'rgba(58,35,32,.6)', () => { ctx.ellipse(x, y + 0.018, 0.132, 0.175, 0, Math.PI * 0.2, Math.PI * 0.8); });   // 雙眼皮線
    if (f.cheekLine) stroke(0.012, 'rgba(58,35,32,.55)', () => { ctx.moveTo(x - 0.08, y - 0.185); ctx.quadraticCurveTo(x, y - 0.155, x + 0.08, y - 0.185); });   // 笑起來的臥蠶
    if (f.eyeType === 'sparkle') { ell(x + 0.03, y + 0.07, 0.016, 0.016, '#FFFFFF'); ell(x - 0.05, y - 0.03, 0.012, 0.012, 'rgba(255,255,255,.9)'); ell(x, y - 0.1, 0.06, 0.02, 'rgba(255,230,200,.35)'); }
    if (f.under) stroke(0.012, 'rgba(58,35,32,.6)', () => { ctx.ellipse(x, y, 0.12, 0.15, 0, Math.PI * 1.15, Math.PI * 1.85); });
    ctx.restore();
  };
  const happyEye = (s) => stroke(0.03, ink, () => { const x = 0.25 * s; ctx.moveTo(x - 0.1, -0.13); ctx.quadraticCurveTo(x, 0.0, x + 0.1, -0.13); });
  const shutEye = (s) => stroke(0.026, ink, () => { const x = 0.25 * s; ctx.moveTo(x - 0.1, -0.09); ctx.quadraticCurveTo(x, -0.15, x + 0.1, -0.09); });
  for (const s of [-1, 1]) {
    ctx.save(); ctx.translate(0.25 * s, -0.1); ctx.scale(1.2, 1.2); ctx.translate(-0.25 * s, 0.1);
    if (expr === 'happy') happyEye(s);
    else if (expr === 'blink') shutEye(s);
    else if (expr === 'wink' && s === 1) happyEye(s);
    else openEye(s);
    ctx.restore();
  }
  ctx.save(); ctx.translate(0, -0.3 + mouthY); ctx.scale(1.3, 1.3); ctx.translate(0, 0.3);
  // 嘴巴
  if (expr === 'happy' || expr === 'wink') {
    ctx.beginPath(); ctx.moveTo(-0.075, -0.27); ctx.quadraticCurveTo(0, -0.27, 0.075, -0.27); ctx.quadraticCurveTo(0.06, -0.4, 0, -0.4); ctx.quadraticCurveTo(-0.06, -0.4, -0.075, -0.27); ctx.closePath();
    ctx.fillStyle = '#B23A48'; ctx.fill(); ell(0, -0.365, 0.04, 0.025, '#FF8FA0');
    stroke(0.012, ink, () => { ctx.moveTo(-0.075, -0.27); ctx.lineTo(0.075, -0.27); });
  } else if (mouthStyle === 'grin') {        // 自信的露齒笑
    ctx.beginPath(); ctx.moveTo(-0.085, -0.27); ctx.quadraticCurveTo(0, -0.3, 0.085, -0.27); ctx.quadraticCurveTo(0.05, -0.37, 0, -0.37); ctx.quadraticCurveTo(-0.05, -0.37, -0.085, -0.27); ctx.closePath();
    ctx.fillStyle = '#A8323F'; ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-0.09, -0.305, 0.18, 0.04); ctx.restore();
    stroke(0.012, ink, () => { ctx.moveTo(-0.09, -0.268); ctx.quadraticCurveTo(0, -0.298, 0.09, -0.268); });
  } else if (mouthStyle === 'comic') {      // 漫畫式開口笑：上排牙＋舌頭
    ctx.beginPath(); ctx.moveTo(-0.085, -0.265); ctx.quadraticCurveTo(0, -0.28, 0.085, -0.265); ctx.quadraticCurveTo(0.07, -0.4, 0, -0.4); ctx.quadraticCurveTo(-0.07, -0.4, -0.085, -0.265); ctx.closePath();
    ctx.fillStyle = '#9E2F3A'; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-0.09, -0.3, 0.18, 0.035); ell(0, -0.385, 0.05, 0.035, '#F07D8E'); ctx.restore();
    stroke(0.012, '#3A2320', () => { ctx.moveTo(-0.085, -0.265); ctx.quadraticCurveTo(0, -0.28, 0.085, -0.265); });
  } else if (mouthStyle === 'open') {        // 開朗大笑
    ctx.beginPath(); ctx.moveTo(-0.07, -0.27); ctx.quadraticCurveTo(0, -0.28, 0.07, -0.27); ctx.quadraticCurveTo(0.065, -0.39, 0, -0.39); ctx.quadraticCurveTo(-0.065, -0.39, -0.07, -0.27); ctx.closePath();
    ctx.fillStyle = '#B23A48'; ctx.fill(); ell(0, -0.355, 0.04, 0.026, '#FF8FA0');
  } else if (mouthStyle === 'fang') {        // 調皮小虎牙
    ctx.beginPath(); ctx.moveTo(-0.075, -0.27); ctx.quadraticCurveTo(0, -0.28, 0.075, -0.27); ctx.quadraticCurveTo(0.06, -0.36, 0, -0.36); ctx.quadraticCurveTo(-0.06, -0.36, -0.075, -0.27); ctx.closePath();
    ctx.fillStyle = '#B23A48'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(0.03, -0.272); ctx.lineTo(0.05, -0.272); ctx.lineTo(0.04, -0.3); ctx.closePath(); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  } else if (mouthStyle === 'smile') {       // 溫柔的弧形微笑
    stroke(0.016, ink, () => { ctx.moveTo(-0.07, -0.28); ctx.quadraticCurveTo(0, -0.34, 0.07, -0.28); });
  } else {
    stroke(0.016, ink, () => { ctx.moveTo(-0.06, -0.28); ctx.quadraticCurveTo(-0.03, -0.32, 0, -0.29); ctx.quadraticCurveTo(0.03, -0.32, 0.06, -0.28); });   // ω 小嘴
  }
  if (f.mole) ell(f.mole[0], f.mole[1], 0.012, 0.012, '#6B4434');
  if (f.freckles) for (const s of [-1, 1]) for (const [dx, dy] of [[0.36, -0.2], [0.41, -0.23], [0.33, -0.25], [0.44, -0.19]]) ell(dx * s, dy - (-0.3 + mouthY) * 0 , 0.008, 0.008, 'rgba(160,90,60,.55)');
  ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

const SHARED_FACES = {};
/* 12-11 一線 v601：員工人物（buildChibi 第三參數 {share:true}）逐值相同的形狀全站共用一份（規則同開場 geoshare 的 dd：種類、每個資料陣列逐位元相同、沒被改過、沒被省記憶體程式放掉）。
   共用份的 dispose 加保護：還有沒被標 wyDead 的人物在用、而且資料已被省記憶體程式放掉（無法重新上傳）時不放；其餘照常（重新上傳資料完整，不會壞）。
   之後沒有任何程式改人物形狀的頂點（只在 build 當下改，改過的 version≠0 本來就不共用）；手勢特效、節日換裝的零件都是新建的，不在共用份裡。 */
const GPOOL = new Map(), GUSE = new WeakMap(), GSTAT = { shared: 0, pooled: 0, blocked: 0, freed: 0 }; try { window.__wyChibiGeo = GSTAT } catch (e) { }
const cwd = a => a.byteLength % 4 === 0 ? new Uint32Array(a.buffer, a.byteOffset, a.byteLength / 4) : new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
const cPlain = g => { if (!g || !g.isBufferGeometry) return false; if (g.morphAttributes && Object.keys(g.morphAttributes).length) return false; if (g.userData && Object.keys(g.userData).length) return false; for (const n in g.attributes) { const a = g.attributes[n]; if (!a || a.isInterleavedBufferAttribute || a.isInstancedBufferAttribute || !a.array || !a.array.length || a.version !== 0 || a.__mfQueued) return false } if (g.index && (!g.index.array || !g.index.array.length || g.index.version !== 0 || g.index.__mfQueued)) return false; return true };
const cIntact = g => { for (const n in g.attributes) { const a = g.attributes[n]; if (!a || !a.array || !a.array.length || a.__mfQueued) return false } if (g.index && (!g.index.array || !g.index.array.length || g.index.__mfQueued)) return false; return true };
const cEqA = (x, y) => { if (!x || !y || x.itemSize !== y.itemSize || x.normalized !== y.normalized || x.array.constructor !== y.array.constructor || x.array.length !== y.array.length) return false; const u = cwd(x.array), w = cwd(y.array); for (let i = 0; i < u.length; i++) if (u[i] !== w[i]) return false; return true };
const cSame = (a, b) => { if (a.type !== b.type) return false; const ka = Object.keys(a.attributes).sort(), kb = Object.keys(b.attributes).sort(); if (ka.join() !== kb.join()) return false; for (const n of ka) if (!cEqA(a.attributes[n], b.attributes[n])) return false; if (!!a.index !== !!b.index) return false; if (a.index && !cEqA(a.index, b.index)) return false; if (a.drawRange.start !== b.drawRange.start || a.drawRange.count !== b.drawRange.count || a.name !== b.name) return false; return JSON.stringify(a.groups) === JSON.stringify(b.groups) };
const cKey = g => { let h = 2166136261 >>> 0; const u = cwd(g.attributes.position ? g.attributes.position.array : new Uint8Array(0)); for (let i = 0; i < u.length; i++) { h ^= u[i]; h = Math.imul(h, 16777619) >>> 0 } return g.type + '|' + Object.keys(g.attributes).sort().map(n => n + g.attributes[n].array.length).join(',') + '|' + (g.index ? g.index.array.length : 0) + '|' + h };
function cGuard(g, key) {
  const D = g.dispose;
  g.dispose = function () {
    const U = GUSE.get(this); let live = false;
    if (U) for (const w of U) { const m = w.deref ? w.deref() : w; if (!m || m.geometry !== this) continue; let dead = false; for (let q = m; q; q = q.parent) if (q.userData && q.userData.wyDead) { dead = true; break } if (!dead) { live = true; break } }
    if (live && !cIntact(this)) { GSTAT.blocked++; return }
    const L = GPOOL.get(key); if (L) { const i = L.indexOf(this); if (i >= 0) L.splice(i, 1) } GSTAT.freed++; return D.call(this);
  };
}
function cShare(root, skip) {
  const mk = o => (typeof WeakRef !== 'undefined' ? new WeakRef(o) : o);
  root.traverse(o => {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.morphTargetInfluences) return; if (skip && skip.has(o)) return; const g = o.geometry; if (!g) return;
    let h = g;
    if (!GUSE.has(g)) { if (!cPlain(g)) return; const k = cKey(g); let L = GPOOL.get(k); if (!L) GPOOL.set(k, L = []);
      for (let i = L.length - 1; i >= 0; i--) if (!cIntact(L[i])) L.splice(i, 1);
      h = L.find(c => cSame(c, g)) || null;
      if (!h) { h = g; L.push(g); GUSE.set(g, []); cGuard(g, k); GSTAT.pooled++ } }
    if (h !== g) { if (!h.boundingSphere && g.boundingSphere) h.boundingSphere = g.boundingSphere.clone(); if (!h.boundingBox && g.boundingBox) h.boundingBox = g.boundingBox.clone(); o.geometry = h; GSTAT.shared++ }
    const UL = GUSE.get(h); if (UL.length > 64 && UL.length % 32 === 0) for (let i = UL.length - 1; i >= 0; i--) { const m = UL[i].deref ? UL[i].deref() : UL[i]; if (!m || m.geometry !== h) UL.splice(i, 1) } UL.push(mk(o));
  });
}
/* 12-11 一線 v601：選角結束後，沒有任何人物在用的表情組（每組 4 張 512×256 畫布）放掉；在用的（沒被標 wyDead 的人物）一律不動 */
const FREG = [];
export function pruneChibiFaces() {
  const used = new Set();
  for (let i = FREG.length - 1; i >= 0; i--) { const e = FREG[i]; const r = e.deref ? e.deref() : e; if (!r) { FREG.splice(i, 1); continue } let dead = false; for (let q = r; q; q = q.parent) if (q.userData && q.userData.wyDead) { dead = true; break } if (dead) { FREG.splice(i, 1); continue } if (r.__wyFaceSet) used.add(r.__wyFaceSet) }
  let n = 0;
  for (const k of Object.keys(SHARED_FACES)) { const s = SHARED_FACES[k]; if (!s || used.has(s)) continue; delete SHARED_FACES[k]; for (const x in s) { try { s[x].dispose() } catch (e) { } } n++ }
  return { sets: n, MB: +(n * 4 * FACE_W * FACE_H * 4 / 1048576).toFixed(1), left: Object.keys(SHARED_FACES).length };
}
export function buildChibi(THREE, profile = {}, opt = null) {
  const root = new THREE.Group();
  const bounce = new THREE.Group(); root.add(bounce);
  const body = new THREE.Group(); bounce.add(body);
  // 卡通三階陰影
  const STYLE = profile.style || 'toy2';
  const SOFT = STYLE === 'toy' || STYLE === 'royal' || STYLE === 'comic' || STYLE === 'film' || STYLE === 'toy2';
  const ANIME = STYLE === 'anime';
  const PREM = !!profile.premium || STYLE === 'toy' || STYLE === 'royal';
  const grad = ANIME ? new THREE.DataTexture(new Uint8Array([170, 170, 170, 255, 255, 255, 255, 255]), 2, 1, THREE.RGBAFormat) : PREM
    ? new THREE.DataTexture(new Uint8Array([150, 150, 150, 255, 196, 196, 196, 255, 232, 232, 232, 255, 255, 255, 255, 255]), 4, 1, THREE.RGBAFormat)
    : new THREE.DataTexture(new Uint8Array([120, 120, 120, 255, 205, 205, 205, 255, 255, 255, 255, 255]), 3, 1, THREE.RGBAFormat);
  grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
  const mats = new Map();
  const mat = (hex, rough = 0.6, extra = {}) => {
    const k = hex + JSON.stringify(extra);
    const { metalness, ...rest } = extra;
    if (!mats.has(k)) mats.set(k, SOFT ? new THREE.MeshStandardMaterial({ color: hex, roughness: STYLE === 'toy2' ? 0.6 : Math.max(0.42, rough), metalness: metalness || 0, envMapIntensity: STYLE === 'toy2' ? 0.55 : 1, emissive: hex, emissiveIntensity: STYLE === 'film' ? 0.06 : STYLE === 'toy2' ? 0.05 : 0.12, ...rest }) : new THREE.MeshToonMaterial({ color: hex, gradientMap: grad, ...rest }));
    return mats.get(k);
  };
  const lineMat = new THREE.MeshBasicMaterial({ color: ANIME ? '#5A3A30' : PREM ? '#2B2433' : '#4A2C28', side: THREE.BackSide });
  const radiusOf = g => { const p = g.parameters || {}; switch (g.type) {
    case 'SphereGeometry': return p.radius; case 'CapsuleGeometry': return p.radius;
    case 'CylinderGeometry': return Math.max(p.radiusTop, p.radiusBottom); case 'ConeGeometry': return p.radius;
    case 'TorusGeometry': return p.tube * 2; case 'BoxGeometry': return Math.min(p.width, p.height, p.depth); default: return 0; } };
  const mesh = (geo, m, parent, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, line = true) => {
    const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz);
    o.castShadow = true; parent.add(o);
    const r = radiusOf(geo);
    if (!SOFT && line && r >= 0.045 && !m.transparent && m.side !== THREE.DoubleSide) {
      const h = new THREE.Mesh(geo, lineMat); h.scale.setScalar(1 + (ANIME ? 0.009 : PREM ? 0.012 : 0.018) / r); o.add(h);
    }
    return o;
  };
  const sph = (r, w = 32, h = 24) => new THREE.SphereGeometry(r, w, h);
  const cap = (r, len) => new THREE.CapsuleGeometry(r, len, 8, 16);
  // 表情貼圖（同樣的臉共用同一組貼圖）
  const faces = SHARED_FACES;
  const hasCanvas = typeof document !== 'undefined';
  function faceTextures(girl, f, skin) {
    /* 12-10 B：表情內容只由這些設定決定；設定一樣只是寫的先後順序不同，原本會被當成不同的臉多畫一組（4 張 512x256），改成依名稱排序後比對，內容相同就共用 */
    const F0 = f || {}; const key = (girl ? 'g' : 'b') + JSON.stringify(Object.keys(F0).sort().map(k => [k, F0[k]])) + skin;
    if (!hasCanvas) return faces[key];
    const EX = ['normal', 'blink', 'happy', 'wink'];
    /* 12-12 陳老闆：共用的這組臉，原稿可能已被省記憶體程式換成空殼（只剩顯示晶片那一份）。
       賀卡、島民證、相框、合照、紀念照是另開畫面拍一次，拿到空殼就變成沒有臉 → 這時另畫一組半尺寸（256x128）的臉給這一次用，
       不放回共用；拍完跟著場景釋放。島上原本那組完全不動 */
    const ok = s0 => s0 && EX.every(e => { const d = s0[e] && s0[e].source && s0[e].source.data; return d && d.__wyFace === 1 });
    if (faces[key] && ok(faces[key])) return faces[key];
    const half = !!faces[key], set = {};
    for (const expr of EX) {
      const c = document.createElement('canvas'); c.width = FACE_W; c.height = FACE_H; c.__wyFace = 1;
      drawFace(c.getContext('2d'), { girl, expr, f: f || {}, skin });
      let im = c; if (half) { im = document.createElement('canvas'); im.width = FACE_W / 2; im.height = FACE_H / 2; im.__wyFace = 1; const g = im.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, im.width, im.height); c.width = c.height = 1 }
      const t = new THREE.CanvasTexture(im); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; set[expr] = t;
    }
    if (!half) faces[key] = set;
    return set;
  }
  let head = null, faceMat = null, faceSet = null, sway = [], fx = [], armR = null, armL = null;
  let gSide = 1, gReach = 0, gDir = null, gElb = null, gHandPos = null, gGrow = 0, hopT = -1, waveT = -1, mood = null, moodUntil = 0, nowT = 0, gT = -1, gId = null, gFx = [], gThumb = null;
  /* 12-12 跑步踏步（動森式）：左右腳（腿＋鞋）各記一組原位；stride() 依步伐相位抬腳、前後擺，身體隨步伐上下輕彈、手臂反向擺 */
  let legs = [], strPh = 0, strK = 0, strBob = 0;
  let chT = -1, chO = null; let idleS = -1, idleOn = false; /* 12-12 扭蛋得獎「獎品舉過頭」（陳老闆 18:28 定稿甲）：chT 開始時間，chO 獎品／圓盤 */

  function build(p) {
    while (body.children.length) body.remove(body.children[0]);
    sway = []; fx = [];
    const skin = p.skinHex || CHIBI_SKINS[p.skin] || CHIBI_SKINS.light;
    const hairC = p.hairHex || CHIBI_HAIR_COLORS[p.hairColor] || CHIBI_HAIR_COLORS.brown;
    const fit = p.fit || CHIBI_OUTFITS[p.outfit] || CHIBI_OUTFITS.casual;
    const girl = p.gender === 'female';
    const TOY = STYLE === 'toy2';
    const mSkin = TOY ? new THREE.MeshPhysicalMaterial({ color: new THREE.Color(skin).lerp(new THREE.Color('#F2B9A0'), 0.35), roughness: 0.45, sheen: 1, sheenRoughness: 0.35, sheenColor: '#FF9C8A', clearcoat: 0.18, clearcoatRoughness: 0.45, emissive: '#E8604E', emissiveIntensity: 0.1, envMapIntensity: 0.5 }) : mat(skin);
    let strandTex = null;
    if (TOY && typeof document !== 'undefined') {   // 髮絲線條貼圖：細細深淺不一的梳理紋
      const cv = document.createElement('canvas'); cv.width = 512; cv.height = 64; const x = cv.getContext('2d');
      x.fillStyle = '#808080'; x.fillRect(0, 0, 512, 64);
      let sd = 3; const rn = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
      for (let i = 0; i < 150; i++) { const u = rn() * 512, w = 1 + rn() * 2.4, v = rn() < 0.5 ? 40 + rn() * 50 : 150 + rn() * 90; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(u, 0, w, 64); }
      strandTex = new THREE.CanvasTexture(cv); strandTex.wrapS = THREE.RepeatWrapping; strandTex.repeat.set(3, 1);
    }
    const mHair = TOY ? new THREE.MeshPhysicalMaterial({ bumpMap: strandTex, bumpScale: 1.5, color: hairC, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35, sheen: 0.4, sheenColor: '#' + new THREE.Color(hairC).offsetHSL(0, 0, 0.25).getHexString(), envMapIntensity: 0.6 }) : SOFT ? mat(hairC, 0.36) : mat(hairC);
    const robe = !!fit.robe;
    const trimM = fit.robe ? mat(fit.trim) : null;
    // ---- 腳（短短的）＋鞋 ----
    const legC = (fit.dress || fit.gown || fit.qipao || fit.skirt) ? (fit.tights || skin) : fit.yukata ? skin : robe ? '#2B2B33' : fit.bottom;
    legs = [];
    for (const s of [-1, 1]) {
      const lg = mesh(cap(0.095, 0.04), mat(legC), body, 0.12 * s, 0.17, 0);
      const sh = mesh(sph(0.12), mat(fit.shoes || '#2B2321', 0.4), body, 0.12 * s, 0.075, 0.035, 1, 0.62, 1.32);
      legs.push([s, lg, sh, lg.position.y, lg.position.z, sh.position.y, sh.position.z]);
    }
    // ---- 身體（圓滾滾）----
    if (fit.gown || fit.qipao) {
      const c = fit.gown || fit.qipao;
      mesh(cap(0.22, 0.06), mat(c, 0.5), body, 0, 0.52, 0, 1, 1, 0.92);
      mesh(new THREE.CylinderGeometry(0.22, fit.gown ? 0.4 : 0.25, 0.42, 32), mat(c, 0.5), body, 0, 0.27, 0);
      if (fit.gown) { const sa = mesh(new THREE.TorusGeometry(0.225, 0.03, 8, 32), mat(fit.sash, 0.3, { metalness: 0.3 }), body, 0, 0.47, 0); sa.rotation.x = Math.PI / 2; mesh(sph(0.05), mat(fit.sash, 0.3), body, 0.12, 0.47, 0.19); }
      if (fit.qipao) {
        mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.07, 24), mat(c, 0.5), body, 0, 0.67, 0);                 // 立領
        const nb = mesh(new THREE.TorusGeometry(0.115, 0.014, 6, 24), mat(fit.trim, 0.35), body, 0, 0.705, 0); nb.rotation.x = Math.PI / 2;
        for (const y of [0.6, 0.52]) mesh(sph(0.022), mat(fit.trim, 0.35), body, 0.1, y, 0.19, 1.6, 0.8, 0.6); // 盤扣
        const hem = mesh(new THREE.TorusGeometry(0.25, 0.015, 6, 32), mat(fit.trim, 0.35), body, 0, 0.065, 0); hem.rotation.x = Math.PI / 2;
      }
    } else if (fit.dress) {
      mesh(cap(0.22, 0.06), mat(fit.dress), body, 0, 0.52, 0, 1, 1, 0.92);
      mesh(new THREE.CylinderGeometry(0.21, 0.38, 0.28, 32, 1, true), mat(fit.dress, 0.6, { side: THREE.DoubleSide }), body, 0, 0.33, 0);
      const lace = mesh(new THREE.TorusGeometry(0.375, 0.022, 8, 40), mat(fit.lace), body, 0, 0.195, 0); lace.rotation.x = Math.PI / 2;
      mesh(sph(0.055), mat('#FFFFFF'), body, 0, 0.6, 0.2, 1.6, 0.8, 0.6);   // 胸前小蝴蝶結
    } else if (fit.yukata) { // 夏：祭典浴衣（白底藍紫朝顏花、左襟壓右襟、金黃腰帶背後大蝴蝶結）
      const yM = mat(fit.yukata, 0.7), eM = mat(fit.yukataEdge, 0.6), oM = mat(fit.obi, 0.45, { metalness: 0.12 }), ocM = mat(fit.obiCord, 0.4);
      mesh(new THREE.CylinderGeometry(0.215, 0.27, 0.5, 32), yM, body, 0, 0.33, 0);
      mesh(sph(0.225), yM, body, 0, 0.58, 0, 1, 0.6, 0.9);
      for (const s2 of [1, -1]) { const c = mesh(new THREE.BoxGeometry(0.05, 0.24, 0.022), eM, body, 0.045 * s2, 0.585, 0.2); c.rotation.z = 0.62 * s2; c.rotation.x = -0.12; }
      mesh(new THREE.ConeGeometry(0.06, 0.12, 3), mat('#FFFFFF'), body, 0, 0.62, 0.198, 1, 1, 0.3).rotation.z = Math.PI;
      const ob = mesh(new THREE.CylinderGeometry(0.232, 0.238, 0.11, 32), oM, body, 0, 0.45, 0, 1, 1, 0.95);
      const cord = mesh(new THREE.TorusGeometry(0.236, 0.011, 6, 40), ocM, body, 0, 0.45, 0); cord.rotation.x = Math.PI / 2; cord.scale.set(1, 0.95, 1);
      if (fit.taiko !== false) { const tk = mesh(new THREE.BoxGeometry(0.34, 0.24, 0.1), oM, body, 0, 0.42, -0.25); mesh(new THREE.BoxGeometry(0.36, 0.035, 0.11), ocM, body, 0, 0.47, -0.25, 1, 1, 1, false); const tb = mesh(new THREE.BoxGeometry(0.3, 0.08, 0.08), oM, body, 0, 0.55, -0.24); tb.rotation.x = 0.4 }
      mesh(sph(0.04), ocM, body, 0, 0.465, -0.255, 1.2, 1, 0.6);
      const hm = mesh(new THREE.TorusGeometry(0.27, 0.012, 6, 40), eM, body, 0, 0.085, 0); hm.rotation.x = Math.PI / 2;
      if (fit.yStripe) for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; const st = mesh(new THREE.BoxGeometry(0.02, 0.5, 0.012), mat(fit.yStripe, 0.6), body, Math.sin(a) * 0.245, 0.33, Math.cos(a) * 0.245, 1, 1, 1, false); st.rotation.y = a; st.rotation.x = Math.cos(a) * -0.11; st.rotation.z = Math.sin(a) * 0.11 }
      const FL = fit.yStripe ? [] : [[-0.13, 0.28, 0], [0.12, 0.2, 1], [0.03, 0.12, 2], [-0.06, 0.37, 1], [0.15, 0.34, 2], [-0.17, 0.15, 2], [0.2, 0.62, 0], [-0.19, 0.6, 1]];
      const pc = fit.flowers || ['#5B6FD6', '#8E5BC9', '#E77FA6'];
      for (const [x, y, ci] of FL) for (const zs of [1, -1]) { const R = 0.215 + (0.27 - 0.215) * (0.58 - y) / 0.5; const zz = Math.sqrt(Math.max(0, R * R - x * x)) * zs; const f = new THREE.Group(); f.position.set(x, y, zz); f.lookAt(x * 3, y, zz * 3); body.add(f); for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; mesh(sph(0.018, 10, 8), mat(pc[ci], 0.55), f, Math.cos(a) * 0.022, Math.sin(a) * 0.022, 0.004, 1, 1, 0.35, false) } mesh(sph(0.009, 8, 6), mat('#FFFFFF', 0.5), f, 0, 0, 0.008, 1, 1, 0.5, false) }
    } else if (robe) {
      mesh(new THREE.CylinderGeometry(0.22, 0.34, 0.46, 32), mat(fit.robe, 0.75), body, 0, 0.36, 0);
      mesh(sph(0.23), mat(fit.robe, 0.75), body, 0, 0.6, 0, 1, 0.55, 0.9);
      // 白襯衫領口＋領結（服制規則：制服內穿有領襯衫）
      mesh(new THREE.ConeGeometry(0.085, 0.16, 3), mat('#FFFFFF'), body, 0, 0.6, 0.19, 1, 1, 0.35).rotation.z = Math.PI;
      mesh(sph(0.035), mat('#1F1F26', 0.4), body, 0, 0.635, 0.215, 1.7, 0.8, 0.6);
      // 鑲邊：領口、前襟、下襬
      const collar = mesh(new THREE.TorusGeometry(0.175, 0.05, 10, 40), trimM, body, 0, 0.665, 0.015); collar.rotation.x = Math.PI / 2 - 0.15;
      for (const s of [-1, 1]) { const st = mesh(new THREE.BoxGeometry(0.075, 0.44, 0.025), trimM, body, 0.065 * s, 0.39, 0.265); st.rotation.x = -0.26; }
    } else {
      const puff = fit.puffy ? 1.15 : 1;
      mesh(cap(0.23, 0.08), mat(fit.top, fit.puffy ? 0.85 : 0.6), body, 0, 0.5, 0, puff, puff * 0.98, 0.92 * puff);
      if (fit.puffy) for (const y of [0.42, 0.55]) { const r = mesh(new THREE.TorusGeometry(0.255, 0.02, 6, 32), mat(fit.top, 0.85), body, 0, y, 0); r.rotation.x = Math.PI / 2; r.scale.set(1.04, 0.95, 1); }
      if (fit.skirt) mesh(new THREE.CylinderGeometry(0.23, fit.skirtLong ? 0.32 : 0.33, fit.skirtLong ? 0.28 : 0.2, 32), mat(fit.skirt), body, 0, fit.skirtLong ? 0.25 : 0.29, 0, 1, 1, 0.95);
      else mesh(new THREE.CylinderGeometry(0.235, 0.24, 0.1, 32), mat(fit.bottom), body, 0, 0.32, 0, 1, 1, 0.92);
      if (fit.wide) for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.2, 20), mat(fit.bottom), body, 0.12 * s, 0.2, 0);   // 寬褲管
      if (fit.jeans) { for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.006, 0.12, 0.006), mat('#D9A441'), body, 0.06 * s, 0.24, 0.1, 1, 1, 1, false); mesh(new THREE.BoxGeometry(0.25, 0.012, 0.01), mat('#2C4266'), body, 0, 0.365, 0.215, 1, 1, 1, false); }
      if (fit.shirt) {
        mesh(new THREE.ConeGeometry(0.09, 0.2, 3), mat(fit.shirt), body, 0, 0.6, 0.19, 1, 1, 0.3).rotation.z = Math.PI;
        if (fit.tie) mesh(new THREE.BoxGeometry(0.045, 0.17, 0.02), mat(fit.tie, 0.4), body, 0, 0.54, 0.215);
      }
      if (fit.ribbon) mesh(sph(0.055), mat(fit.ribbon), body, 0, 0.64, 0.19, 1.7, 0.85, 0.6);
      if (fit.pocket) mesh(new THREE.BoxGeometry(0.12, 0.08, 0.02), mat(fit.pocket), body, 0, 0.44, 0.205);
      if (fit.stripe) for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.025, 0.26, 0.02), mat(fit.stripe), body, 0.15 * s, 0.5, 0.19);
      if (fit.bowtie) { for (const s of [-1, 1]) { const w = mesh(new THREE.ConeGeometry(0.035, 0.07, 12), mat(fit.bowtie, 0.4), body, 0.035 * s, 0.62, 0.225); w.rotation.z = -Math.PI / 2 * s; } }
      if (fit.flower) mesh(sph(0.03), mat(fit.flower, 0.5), body, -0.13, 0.58, 0.18);
      if (fit.buttons) for (const y of [0.56, 0.48, 0.4]) for (const s of [-1, 1]) mesh(sph(0.016), mat(fit.buttons), body, 0.06 * s, y, 0.215);
      if (fit.flowers) fit.flowers.forEach((c, i) => [[-0.12, 0.55], [0.1, 0.45], [0.02, 0.6], [-0.06, 0.4], [0.14, 0.58]].forEach(([x, y], j) => { if (j % 3 === i) mesh(sph(0.03), mat(c, 0.5), body, x, y, Math.sqrt(Math.max(0, 0.212 * 0.212 - x * x)) + 0.012, 1, 1, 0.4); }));
      if (fit.vest) {
        mesh(cap(0.237, 0.06), mat(fit.vest, 0.55), body, 0, 0.5, 0, 1.02, 0.95, 0.95);
        for (const y of [0.45, 0.55]) { const r = mesh(new THREE.TorusGeometry(0.243, 0.014, 6, 32), mat('#E8E8E8', 0.25), body, 0, y, 0); r.rotation.x = Math.PI / 2; r.scale.set(1.02, 0.95, 1); }
      }
      if (fit.coat) {
        const ct = mesh(new THREE.CylinderGeometry(0.245, 0.32, 0.4, 32, 1, true, 0.35, Math.PI * 2 - 0.7), mat(fit.coat, 0.65, { side: THREE.DoubleSide }), body, 0, 0.36, 0); ct.rotation.y = Math.PI / 2;
        mesh(sph(0.245), mat(fit.coat, 0.65), body, 0, 0.58, -0.02, 1, 0.5, 0.85);
        for (const s of [-1, 1]) { const l = mesh(new THREE.BoxGeometry(0.06, 0.2, 0.02), mat(fit.coat, 0.6), body, 0.08 * s, 0.57, 0.205); l.rotation.z = 0.35 * s; }
      }
      if (fit.lapels) for (const s of [-1, 1]) { const l = mesh(new THREE.BoxGeometry(0.07, 0.2, 0.02), mat(fit.lapels), body, 0.085 * s, 0.56, 0.205); l.rotation.z = 0.4 * s; }
      if (fit.goldButtons) for (const y of [0.47, 0.4]) mesh(sph(0.02), mat('#D4AF5A'), body, 0.05, y, 0.222, 1, 1, 0.5, false);
      if (fit.pin && !PREM) mesh(sph(0.028), mat(fit.pin), body, -0.13, 0.57, 0.2, 1, 1, 0.5, false);
      if (fit.brooch) mesh(sph(0.04), mat(fit.brooch), body, 0.06, 0.6, 0.205, 1.2, 1, 0.5, false);
      if (fit.lanyard) { const ly = mesh(new THREE.TorusGeometry(0.13, 0.01, 6, 24, Math.PI), mat(fit.lanyard), body, 0, 0.58, 0.2); ly.rotation.z = Math.PI; mesh(new THREE.BoxGeometry(0.08, 0.1, 0.015), mat('#FFFFFF'), body, 0, 0.42, 0.23); mesh(new THREE.BoxGeometry(0.05, 0.02, 0.01), mat('#D4AF5A'), body, 0, 0.44, 0.24, 1, 1, 1, false); mesh(new THREE.BoxGeometry(0.05, 0.015, 0.016), mat(fit.lanyard), body, 0, 0.45, 0.24, 1, 1, 1, false); }
      if (fit.knitVest) { mesh(cap(0.236, 0.06), mat(fit.knitVest), body, 0, 0.47, 0, 1.02, 0.85, 0.95); mesh(new THREE.ConeGeometry(0.1, 0.2, 3), mat(fit.top), body, 0, 0.57, 0.205, 1, 1, 0.3).rotation.z = Math.PI; for (const y of [0.5, 0.43]) mesh(sph(0.018), mat('#8A6A4A'), body, 0, y, 0.225, 1, 1, 0.5, false); }
      if (fit.logo) mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.01, 20), mat(fit.logo), body, 0.1, 0.56, 0.2, 1, 1, 1, false).rotation.x = Math.PI / 2 - 0.3;
      if (fit.vest) {}
      if (fit.suitVest) { mesh(new THREE.ConeGeometry(0.11, 0.24, 3), mat(fit.suitVest), body, 0, 0.5, 0.2, 1, 1, 0.3).rotation.z = Math.PI; }
      if (fit.tieStripe) for (const y of [0.57, 0.52, 0.47]) mesh(new THREE.BoxGeometry(0.048, 0.008, 0.01), mat(fit.tieStripe), body, 0, y, 0.228, 1, 1, 1, false).rotation.z = 0.5;
      if (fit.collar) for (const s of [-1, 1]) { const c = mesh(new THREE.ConeGeometry(0.06, 0.09, 3), mat(fit.collar), body, 0.06 * s, 0.63, 0.19, 1, 1, 0.4); c.rotation.z = Math.PI + 0.6 * s; }
      if (fit.stetho) { const st = mesh(new THREE.TorusGeometry(0.12, 0.012, 6, 32, Math.PI), mat('#3A3F4A', 0.4), body, 0, 0.6, 0.2); st.rotation.z = Math.PI; mesh(sph(0.03), mat('#B8BCC4', 0.3, { metalness: 0.5 }), body, 0.05, 0.47, 0.215); }
      if (fit.scarf) { const sc = mesh(new THREE.TorusGeometry(0.15, 0.05, 10, 32), mat(fit.scarf, 0.8), body, 0, 0.65, 0.01); sc.rotation.x = Math.PI / 2; mesh(cap(0.04, 0.12), mat(fit.scarf, 0.8), body, 0.08, 0.53, 0.2); }
      if (fit.capelet) { // 冬：毛絨斗篷（蔓越莓紅羊毛、奶油白毛絨領與下襬、金扣、兩顆毛球綁繩）
        const cM = mat(fit.capelet, 0.8, { side: THREE.DoubleSide }), fM = mat(fit.fur, 1.0), gM = mat('#E2B65A', 0.3, { metalness: 0.55 });
        mesh(new THREE.CylinderGeometry(0.2, 0.34, 0.3, 40, 1, true), cM, body, 0, 0.5, 0);
        mesh(sph(0.205), mat(fit.capelet, 0.8), body, 0, 0.64, 0, 1, 0.42, 0.95);
        for (let k = 0; k < 22; k++) { const a = k / 22 * Math.PI * 2; mesh(sph(0.05, 12, 10), fM, body, Math.cos(a) * 0.335, 0.355 + (k % 2) * 0.012, Math.sin(a) * 0.335 * 0.96, 1, 0.8, 1) }
        for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; mesh(sph(0.058, 12, 10), fM, body, Math.cos(a) * 0.165, 0.69, Math.sin(a) * 0.15 + 0.01, 1, 0.85, 1) }
        mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 24), gM, body, 0, 0.6, 0.205, 1, 1, 1, false).rotation.x = Math.PI / 2 - 0.25;
        for (const s2 of [-1, 1]) { const st = mesh(cap(0.008, 0.08), mat(fit.fur, 0.9), body, 0.03 * s2, 0.54, 0.235); st.rotation.z = 0.25 * s2; mesh(sph(0.04, 14, 12), fM, body, 0.045 * s2, 0.48, 0.245) }
      }
    }
    // ---- 手臂（可揮手的關節）----
    const armC = (fit.dress || fit.gown) ? skin : fit.qipao ? fit.qipao : fit.yukata ? fit.yukata : robe ? fit.robe : (fit.capelet || fit.trench || fit.coat || fit.top);
    for (const s of [-1, 1]) {
      const sh = new THREE.Group(); sh.position.set(0.19 * s, 0.57, 0); body.add(sh);
      const arm = mesh(cap(0.07, 0.12), mat(armC), sh, 0.07 * s, -0.08, 0); arm.rotation.z = 0.5 * s;
      if (robe) { const cuff = mesh(new THREE.TorusGeometry(0.072, 0.026, 8, 24), trimM, sh, 0.12 * s, -0.155, 0); cuff.rotation.x = Math.PI / 2; cuff.rotation.y = 0.5 * s; }
      mesh(sph(0.075), mSkin, sh, 0.145 * s, -0.195, 0.02);
      sh.rotation.z = 0; if (s > 0) armR = sh; else armL = sh;
      if (p.point && s > 0) sh.userData.rest = 2.2;
    }
    // ---- 頭（超大）＋畫上去的臉 ----
    head = new THREE.Group(); head.position.set(0, 1.12, 0); body.add(head);
    const HSY = p.headSY || 0.95;
    const egg = g => {
      if (p.headShape === 'square') { const a = g.attributes.position; for (let i = 0; i < a.count; i++) { let x = a.getX(i), y = a.getY(i), z = a.getZ(i); const r = Math.hypot(x, y, z) || 1; const n = Math.pow(Math.pow(Math.abs(x/r), 4) + Math.pow(Math.abs(y/r), 4) + Math.pow(Math.abs(z/r), 4), 0.25); const k = 1 / n * 0.92; a.setXYZ(i, x * k, y * k, z * k); } a.needsUpdate = true; g.computeVertexNormals(); }
      if (p.headShape === 'bean') { const a = g.attributes.position, r = g.parameters.radius; for (let i = 0; i < a.count; i++) { const y = a.getY(i); a.setY(i, y * 1.12); if (y > 0) { a.setX(i, a.getX(i) * (1 + 0.08 * y / r)); } } a.needsUpdate = true; g.computeVertexNormals(); }
      if (p.faceShape !== 'egg') return g; const a = g.attributes.position, r = g.parameters.radius;
      for (let i = 0; i < a.count; i++) { const y = a.getY(i); if (y < 0) { const t = Math.pow(-y / r, 1.6), K = p.eggK || 0.3; a.setX(i, a.getX(i) * (1 - K * t)); a.setZ(i, a.getZ(i) * (1 - K * 0.33 * t)); a.setY(i, y * (1 + K * 0.33 * t)); } }
      a.needsUpdate = true; g.computeVertexNormals(); return g; };
    mesh(egg(sph(0.68, 48, 36)), mSkin, head, 0, 0, 0, 1.08, HSY, 1);
    if (p.nose) { const n = mesh(sph(0.045), mat(new THREE.Color(skin).offsetHSL(0, 0.05, -0.04).getStyle()), head, 0, -0.2, 0.655, 1, 0.8, 0.6, false); n.renderOrder = 3; }
    for (const s of [-1, 1]) mesh(sph(0.11), mSkin, head, 0.72 * s, -0.06, 0, 0.45, 1, 0.8);          // 耳朵
    const FD = { film: { eyeType: 'film', mouth: 'smile', softBlush: true, blush: 'rgba(230,120,110,.25)', browThick: 0.028, browY: 0.02 },
                 anime: { eyeType: 'anime', mouth: 'smile', softBlush: true, blush: 'rgba(255,120,140,.45)', browThick: 0.016, browY: 0.06 },
                 toy2: { eyeType: 'toy2', mouth: 'smile', softBlush: true, blush: 'rgba(240,95,95,.6)', browThick: 0.014, browY: 0.07 } }[STYLE];
    const faceP0 = FD ? { ...FD, ...(p.face || {}) } : null;
    const faceP = faceP0 ? faceP0 : STYLE === 'comic' ? { eyeType: 'gloss', mouth: 'comic', softBlush: true, blush: girl ? 'rgba(245,120,140,.45)' : 'rgba(240,130,130,.4)', browThick: 0.02, browY: 0.035, ...(p.face || {}) } : p.face;
    faceSet = faceTextures(girl, faceP, skin);
    if (faceSet) {
      faceMat = SOFT ? new THREE.MeshStandardMaterial({ map: faceSet.normal, transparent: true, alphaTest: 0.04, roughness: 0.6, depthWrite: false }) : new THREE.MeshToonMaterial({ map: faceSet.normal, transparent: true, alphaTest: 0.04, gradientMap: grad, depthWrite: false });
      const fg = egg(new THREE.SphereGeometry(0.684, 48, 32, Math.PI / 2 - FACE_PHI / 2, FACE_PHI, FACE_T0, FACE_TL));
      const f = new THREE.Mesh(fg, faceMat); f.scale.set(1.08, HSY, 1); f.renderOrder = 2; head.add(f);
    }
    // ---- 頭髮 ----
    function strandHair(kind) {
      const V3 = THREE.Vector3, hl = '#' + new THREE.Color(hairC).offsetHSL(0, 0, 0.06).getHexString();
      const st = (th, ph, len, w, sweep, col, R = 0.72) => {
        const n = new V3(Math.sin(th) * Math.sin(ph) * 1.07, Math.cos(th), Math.sin(th) * Math.cos(ph) * 1.03).normalize();
        let d = new V3(Math.cos(th) * Math.sin(ph), -Math.sin(th), Math.cos(th) * Math.cos(ph)).normalize();
        let X = new V3().crossVectors(d, n).normalize();
        d = d.multiplyScalar(Math.cos(sweep)).add(X.clone().multiplyScalar(Math.sin(sweep))).normalize();
        const tip = d.clone().negate(), Xr = new V3().crossVectors(tip, n).normalize();
        const geo = new THREE.SphereGeometry(0.5, 14, 10); { const pa = geo.attributes.position; for (let i = 0; i < pa.count; i++) { const y = pa.getY(i) * 2; if (y < 0) { const f = 1 + y * 0.92; pa.setX(i, pa.getX(i) * f); pa.setZ(i, pa.getZ(i) * f); } } pa.needsUpdate = true; geo.computeVertexNormals(); }
        const o = mesh(geo, mat(col, 0.38), head, 0, 0, 0, 1, 1, 1, false);
        o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(Xr, tip, n)); o.scale.set(w, len, w * 0.5);
        const c = n.clone().multiplyScalar(R).add(d.clone().multiplyScalar(len * 0.28)); o.position.set(c.x, c.y + 0.02, c.z);
      };
      let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
      if (kind === 'swept') {        // 林律師：往後梳、側分有份量
        for (let i = 0; i < 26; i++) { const ph = -1.5 + rnd() * 3.0, th = 0.2 + rnd() * 0.55; st(th, ph, 0.5 + rnd() * 0.25, 0.12, 0.9 + rnd() * 0.3, rnd() < .4 ? hl : hairC, 0.74); }
        for (let i = 0; i < 9; i++) { const ph = -0.9 + i * 0.2; st(0.62, ph, 0.42, 0.13, -1.1, i % 3 ? hairC : hl, 0.74); }
      } else if (kind === 'messy') { // 哈姆太郎：短髮亂翹
        for (let i = 0; i < 30; i++) { const ph = -1.6 + rnd() * 3.2, th = 0.1 + rnd() * 0.9; st(th, ph, 0.3 + rnd() * 0.2, 0.11, (rnd() - .5) * 1.4, rnd() < .35 ? hl : hairC, 0.74); }
        for (let i = 0; i < 8; i++) st(0.85, -0.8 + i * 0.23, 0.32, 0.11, (rnd() - .5) * 0.6, hairC, 0.73);
      } else {                       // 女生：瀏海一絲一絲
        for (let i = 0; i < 11; i++) st(0.8 + Math.abs(-0.9 + i * 0.18) * 0.1, -0.9 + i * 0.18, 0.5, 0.1, (i - 5) * 0.06, i % 3 ? hairC : hl, 0.73);
        for (let i = 0; i < 18; i++) { const ph = -1.4 + rnd() * 2.8; st(0.3 + rnd() * 0.3, ph, 0.5, 0.13, ph * 0.3, rnd() < .4 ? hl : hairC, 0.74); }
        for (const s2 of [-1, 1]) for (let i = 0; i < 3; i++) st(1.1, (1.25 + i * 0.12) * s2, 0.6, 0.1, 0.1 * s2, hairC, 0.74);
      }
    }
    function swoopLocks() {   // 俐落側分：兩大片往側邊掃的瀏海
      const V3 = THREE.Vector3;
      const big = (th, ph, len, w, sweep) => {
        const n = new V3(Math.sin(th) * Math.sin(ph) * 1.07, Math.cos(th), Math.sin(th) * Math.cos(ph) * 1.03).normalize();
        let d = new V3(Math.cos(th) * Math.sin(ph), -Math.sin(th), Math.cos(th) * Math.cos(ph)).normalize();
        let X = new V3().crossVectors(d, n).normalize();
        d = d.multiplyScalar(Math.cos(sweep)).add(X.clone().multiplyScalar(Math.sin(sweep))).normalize();
        const tip = d.clone().negate(); const Xr = new V3().crossVectors(tip, n).normalize();
        const geo = new THREE.SphereGeometry(0.5, 32, 20); { const pa = geo.attributes.position; for (let i = 0; i < pa.count; i++) { const y = pa.getY(i) * 2; if (y < 0) { const f = 1 + y * 0.6; pa.setX(i, pa.getX(i) * f); pa.setZ(i, pa.getZ(i) * f); } } pa.needsUpdate = true; geo.computeVertexNormals(); }
        const o = mesh(geo, mHair, head, 0, 0, 0, 1, 1, 1, !SOFT);
        o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(Xr, tip, n)); o.scale.set(w, len, w * 0.35);
        const c = n.clone().multiplyScalar(0.73).add(d.clone().multiplyScalar(len * 0.3)); o.position.set(c.x, c.y + 0.02, c.z);
      };
      big(0.62, -0.45, 0.78, 0.62, -1.15); big(0.78, 0.35, 0.62, 0.5, -1.0); big(1.0, 0.95, 0.5, 0.36, -0.5);
    }
    function comicLocks() {
      const V3 = THREE.Vector3;
      const clump = (th, ph, len, w, sweep, R = 0.7) => {
        const n = new V3(Math.sin(th) * Math.sin(ph) * 1.07, Math.cos(th), Math.sin(th) * Math.cos(ph) * 1.03).normalize();
        let d = new V3(Math.cos(th) * Math.sin(ph), -Math.sin(th), Math.cos(th) * Math.cos(ph)).normalize();
        let X = new V3().crossVectors(d, n).normalize();
        d = d.multiplyScalar(Math.cos(sweep)).add(X.clone().multiplyScalar(Math.sin(sweep))).normalize();
        X = new V3().crossVectors(d, n).normalize();
        const tip = d.clone().negate();   // 錐尖朝下
        const geo = new THREE.SphereGeometry(0.5, 20, 14); { const pa = geo.attributes.position; for (let i = 0; i < pa.count; i++) { const y = pa.getY(i) * 2; if (y < 0) { const f = 1 + y * (p.softBangs ? 0.45 : 0.88); pa.setX(i, pa.getX(i) * f); pa.setZ(i, pa.getZ(i) * f); } } pa.needsUpdate = true; geo.computeVertexNormals(); }  // 水滴形，尖端朝 -Y
        const o = mesh(geo, mHair, head, 0, 0, 0, 1, 1, 1, false);
        const Xr = new V3().crossVectors(tip, n).normalize(); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(Xr, tip, n));
        o.scale.set(w, len, w * 0.45);
        const c = n.clone().multiplyScalar(R).add(d.clone().multiplyScalar(len * 0.3)); o.position.set(c.x, c.y + 0.02, c.z);
      };
      const st = p.hair || (girl ? 'twin' : 'short');
      // 瀏海：一束一束、尖端、微微側掃
      const front = [-0.95, -0.62, -0.3, 0.02, 0.33, 0.64, 0.95];
      if (p.softBangs) {
        [-0.85, -0.42, 0.0, 0.42, 0.85].forEach((ph, i) => clump(0.86 + Math.abs(ph) * 0.08, ph, 0.36, 0.3, 0.35, 0.72));
        for (const s2 of [-1, 1]) clump(1.1, 1.38 * s2, girl ? 0.5 : 0.32, 0.2, 0.15 * s2, 0.73);
        return;
      }
      const fr = [-1.0, -0.6, -0.22, 0.16, 0.52, 0.9];
      fr.forEach((ph, i) => clump(0.74 + Math.abs(ph) * 0.1, ph, [0.58, 0.66, 0.62, 0.68, 0.6, 0.52][i], 0.27, -0.28 + ph * 0.12, 0.735));
      [-0.75, 0, 0.75].forEach(ph => clump(0.42, ph, 0.55, 0.32, -0.2 + ph * 0.2, 0.755));
      // 兩側鬢角
      for (const s2 of [-1, 1]) { clump(1.0, 1.3 * s2, girl ? 0.62 : 0.42, 0.18, 0.1 * s2, 0.74); clump(1.1, 1.6 * s2, girl ? 0.66 : 0.38, 0.17, 0, 0.74); }
      // 頭頂蓬鬆

    }
    const capGeo = new THREE.SphereGeometry(0.715, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.52);
    if (p.combBack) {   // 往後梳：髮際線拉高、額頭露出，髮絲從前額往後
      const cg = new THREE.SphereGeometry(0.72, 48, 24, 0, Math.PI * 2, 0, Math.PI * (p.combBack === 'side' ? 0.6 : 0.62));
      const pf = p.puff ? 1 : 0;
      if (pf) {   // 越靠頭頂越蓬，髮際線貼齊皮膚、不會有一塊厚邊
        const pa = cg.attributes.position, TM = Math.PI * 0.62;
        for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i), r = Math.hypot(x, y, z); const t = Math.min(1, Math.acos(Math.max(-1, Math.min(1, y / r))) / TM); const k = 1 + 0.2 * (1 - t * t) * (1 - 0.3 * t); pa.setXYZ(i, x * k, y * k, z * k); }
        pa.needsUpdate = true; cg.computeVertexNormals();
      }
      const cb = mesh(cg, mHair, head, 0, 0.03, -0.04, 1.07, 1.02, 1.04); cb.rotation.x = p.combBack === 'side' ? -0.72 : -0.75;
      if (pf) {   // 往後梳但蓬鬆：前額上方與後腦各一團蓬度
        mesh(sph(0.5, 36, 24), mHair, head, 0, 0.42, -0.24, 1.3, 0.95, 1.0, false);
      }
      if (p.wisps) {   // 自然髮際線：太陽穴兩側往下延伸＋幾絲碎髮
        for (const sg of [-1, 1]) {
          const t = mesh(sph(0.2, 24, 16), mHair, head, 0.56 * sg, 0.12, 0.3, 0.45, 1.0, 0.55, false); t.rotation.z = 0.35 * sg;   // 鬢角往下
          for (const [dx, dy, len, rz] of [[0.47, 0.05, 0.22, 0.25], [0.52, -0.06, 0.26, 0.12], [0.38, 0.28, 0.16, 0.5]]) {
            const w = mesh(new THREE.CylinderGeometry(0.006, 0.012, len, 6), mHair, head, dx * sg, dy, 0.48 - Math.abs(dx - 0.45) * 0.4, 1, 1, 1, false);
            w.rotation.set(0.25, 0, rz * sg);
          }
        }
      }
      if (p.frame) {   // 臉旁兩側長髮順順垂到肩膀，背後一片長髮
        for (const sg of [-1, 1]) { const fp = mesh(cap(0.15, 0.5, 24), mHair, head, 0.6 * sg, -0.32, -0.08, 1, 1, 0.75); fp.rotation.z = 0.08 * sg; }
        mesh(sph(0.6, 32, 24), mHair, head, 0, -0.4, -0.42, 1.05, 1.15, 0.45, false);
      }
      if (p.combBack === 'half') {   // 半頭小丸子：前面頭髮往後收到頭頂綁成小包
        mesh(sph(0.17, 24, 18), mHair, head, 0.05, 0.7, -0.22, 1, 0.95, 1);
        mesh(new THREE.TorusGeometry(0.1, 0.03, 8, 20), mat('#E8C9A0', 0.6), head, 0.05, 0.6, -0.2).rotation.x = 1.1;
      }
      if (p.combBack === 'side') {   // 側分：一大片髮片往側邊撥，額頭露出一角
        const sw = mesh(sph(0.34, 32, 20), mHair, head, 0.12, 0.36, 0.5, 1.5, 0.5, 0.62); sw.rotation.set(-0.35, 0, -0.42);
        const sw2 = mesh(sph(0.22, 24, 16), mHair, head, 0.48, 0.12, 0.42, 0.7, 1.2, 0.6); sw2.rotation.z = 0.25;
      }
    } else mesh(capGeo, mHair, head, 0, 0.02, -0.03, 1.07, 1.0, 1.03).rotation.x = -0.45;
    if (p.swoop) { comicLocks.swoop = true; }
    if (p.strands) strandHair(p.strands);
    else if (p.comicHair) comicLocks();
    else if (p.noBangs) { if (p.swoop) swoopLocks(); }
    else if (!['lin', 'ponylong', 'bowl'].includes(p.hair)) for (let i = -2; i <= 2; i++) {               // 瀏海
      const a = i * 0.3;
      mesh(sph(0.17), mHair, head, Math.sin(a) * 0.58, 0.26 - Math.abs(i) * 0.05, Math.cos(a) * 0.55, 1.15, 0.72, 0.55, false);
    }
    // 頭髮亮光（一道一道的高光）
    for (let i = -1; i <= 1; i++) { const sh = mesh(new THREE.TorusGeometry(0.775, 0.016, 6, 30, 0.34), mat('#FFFFFF', 0, { transparent: true, opacity: 0.5 }), head, 0, 0.0, 0); sh.rotation.set(-0.55, i * 0.28, Math.PI / 2 - 0.16); }
    const style = p.hair || (girl ? 'twin' : 'short');
    const backHair = (zs = 0.9) => mesh(sph(0.68), mHair, head, 0, -0.04, -0.17, 1.06, 0.9, zs);
    if (style === 'bob') {
      backHair();
      for (const s of [-1, 1]) mesh(cap(0.19, 0.3), mHair, head, 0.62 * s, -0.26, -0.05, 1, 1, 1.1);
    } else if (style === 'twin') {
      backHair();
      for (const s of [-1, 1]) {
        mesh(sph(0.07), mat('#FF6F8E'), head, 0.55 * s, 0.32, -0.25);
        const pv = new THREE.Group(); pv.position.set(0.6 * s, 0.22, -0.25); head.add(pv); sway.push([pv, s]);
        const t = mesh(cap(0.16, 0.34), mHair, pv, 0.16 * s, -0.3, 0); t.rotation.z = -0.35 * s;
      }
    } else if (style === 'pony') {
      backHair();
      mesh(sph(0.075), mat('#FF6F8E'), head, 0, 0.22, -0.7);
      const pv = new THREE.Group(); pv.position.set(0, 0.18, -0.72); head.add(pv); sway.push([pv, 0]);
      const tail = mesh(cap(0.16, 0.34), mHair, pv, 0, -0.32, -0.1); tail.rotation.x = 0.4;
    } else if (style === 'buns') {
      backHair();
      for (const s of [-1, 1]) mesh(sph(0.22), mHair, head, 0.46 * s, 0.55, -0.08);
    } else if (style === 'curly') {
      backHair();
      for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; mesh(sph(0.16), mHair, head, Math.cos(a) * 0.67, 0.2 + Math.sin(i * 1.7) * 0.06, Math.sin(a) * 0.58 - 0.08); }
    } else if (style === 'fluffy') {
      mesh(sph(0.68), mHair, head, 0, 0.02, -0.12, 1.07, 0.92, 0.92);
      // 蓬鬆層次：沿著頭頂表面的小髮束
      for (let k = 0; k < 9; k++) {
        const a = -1.1 + k * 0.275, el = 0.75 + Math.sin(k * 1.9) * 0.12;
        const x = Math.sin(a) * Math.cos(el) * 0.74, y = Math.sin(el) * 0.74 - 0.02, z = Math.cos(a) * Math.cos(el) * 0.74 - 0.12;
        const t = mesh(sph(0.17), mHair, head, x * 1.04, y - 0.02, z, 1.3, 0.5, 0.95); t.rotation.z = -x * 0.6; t.rotation.x = -(z) * 0.5;
      }
      // 前額垂下的瀏海（一撮一撮）
      // 圓潤的側分瀏海：一大片斜斜蓋在額頭，旁邊兩片小的
      const fr = mesh(sph(0.3), mHair, head, -0.12, 0.33, 0.48, 1.45, 0.55, 0.55); fr.rotation.z = 0.28;
      mesh(sph(0.2), mHair, head, 0.3, 0.3, 0.5, 1.1, 0.6, 0.55).rotation.z = -0.3;
      for (const s of [-1, 1]) { const c = mesh(cap(0.1, 0.18), mHair, head, 0.62 * s, 0.06, 0.3); c.rotation.z = 0.15 * s; }
    } else if (style === 'lin') {
      // 林律師：頂部有蓬度、前額大片瀏海由左上往右下斜撥、兩側短而俐落
      mesh(sph(0.68), mHair, head, 0, 0.03, -0.12, 1.07, 0.92, 0.92);
      mesh(sph(0.5), mHair, head, -0.05, 0.42, -0.02, 1.32, 0.62, 1.22);                          // 頭頂蓬度
      const sw = mesh(sph(0.34), mHair, head, 0.06, 0.33, 0.44, 1.7, 0.52, 0.62); sw.rotation.z = -0.32;   // 斜撥瀏海
      const tip = mesh(cap(0.12, 0.2), mHair, head, 0.47, 0.18, 0.43, 1, 1, 0.8); tip.rotation.z = 0.55;    // 垂到右額角的髮尾
      const lift = mesh(sph(0.2), mHair, head, -0.38, 0.5, 0.33, 1.3, 0.75, 0.8); lift.rotation.z = 0.35;   // 左側往上翻的髮根
      for (const s of [-1, 1]) mesh(cap(0.1, 0.16), mHair, head, 0.66 * s, 0.1, 0.12, 0.8, 1, 1);           // 兩側鬢角
    } else if (style === 'ponylong') {
      backHair();
      // 有層次的瀏海：細長髮片由中分往兩側撥，帶一點弧度
      // 中分的蓬鬆瀏海：左右兩片大弧度髮片，加兩撮細髮尾
      if (p.combBack) {   // 全部往後梳：額頭露出，髮流往後到馬尾
      } else {
      const L = mesh(sph(0.3), mHair, head, -0.2, 0.31, 0.47, 1.35, 0.56, 0.6); L.rotation.z = 0.38;
      const R = mesh(sph(0.29), mHair, head, 0.21, 0.31, 0.47, 1.3, 0.55, 0.6); R.rotation.z = -0.36;
      for (const s of [-1, 1]) { const w = mesh(new THREE.ConeGeometry(0.07, 0.2, 12), mHair, head, 0.47 * s, 0.13, 0.43); w.rotation.set(-0.3, 0, Math.PI - 0.35 * s); }
      }
      mesh(sph(0.36), mHair, head, 0, 0.5, 0.05, 1.5, 0.55, 1.2);                                // 頭頂蓬鬆
      if (p.combBack !== 'half') {
      // 高馬尾：深藍髮圈綁在右後上方，長髮束順肩垂下，髮尾往外上翹
      const ST = !!p.smoothTail;
      mesh(new THREE.TorusGeometry(0.1, 0.05, 10, 24), mat(p.tie || '#2B3A66'), head, ST ? 0.7 : 0.36, ST ? 0.5 : 0.52, ST ? -0.32 : -0.46).rotation.set(ST ? 0.9 : 0.6, ST ? 0.9 : 0.8, 0);
      if (!ST) mesh(sph(0.19), mHair, head, 0.44, 0.44, -0.42, 1.1, 1.1, 1.1);
      const pv = new THREE.Group(); if (ST) { pv.position.set(0.74, 0.46, -0.3); pv.scale.setScalar(1.3); } else pv.position.set(0.55, 0.3, -0.32); head.add(pv); sway.push([pv, 1]);
      // 長度到肩膀再下來一點，蓬鬆圓潤，髮尾微微往外翹
      const path = [[0.1, -0.08, 0.0, 0.23], [0.2, -0.27, 0.08, 0.26], [0.26, -0.48, 0.15, 0.26], [0.28, -0.67, 0.21, 0.22], [0.34, -0.8, 0.25, 0.17], [0.44, -0.83, 0.26, 0.13], [0.52, -0.78, 0.25, 0.09]];
      if (p.smoothTail) {   // 蓬蓬的一把馬尾：幾束粗粗圓圓的髮束並在一起，往下自然散開
        const lock = (x, y, z, len, w, rz, rx) => {
          const g = new THREE.SphereGeometry(0.5, 28, 20); const pa = g.attributes.position;
          for (let i = 0; i < pa.count; i++) { const yy = pa.getY(i) * 2; const f = yy < 0 ? 1 + yy * 0.55 : 1 - yy * 0.15; pa.setX(i, pa.getX(i) * f); pa.setZ(i, pa.getZ(i) * f); }
          pa.needsUpdate = true; g.computeVertexNormals();
          const o = mesh(g, mHair, pv, x, y, z, w, len, w, false); o.rotation.set(rx, 0, rz); return o;
        };
        lock(0.1, -0.32, 0.0, 0.72, 0.36, 0.18, 0.05);
        lock(0.18, -0.38, 0.1, 0.7, 0.3, 0.06, 0.2);
        lock(0.16, -0.38, -0.12, 0.68, 0.3, 0.1, -0.15);
        lock(0.26, -0.42, 0.0, 0.62, 0.28, -0.08, 0.05);
        lock(0.04, -0.4, 0.04, 0.58, 0.26, 0.3, 0.1);
        mesh(sph(0.2, 28, 20), mHair, pv, 0.06, -0.02, 0, 1.1, 0.9, 1.1, false);
      } else
      path.forEach(([x, y, z, r]) => mesh(sph(r), mHair, pv, x, y, z, 1.05, 1.1, 1));
      // 髮束紋路：幾條細髮絲貼著馬尾，讓馬尾有線條感
      if (!p.smoothTail) for (const k of [-1, 0, 1]) { const st = mesh(cap(0.035, 0.42), mHair, pv, 0.22 + k * 0.08, -0.42, 0.2 + k * 0.04, 1, 1, 1); st.rotation.z = -0.08 + k * 0.06; st.rotation.x = 0.25; }
      }
    } else if (style === 'messybun') {
      backHair();
      // 大顆蓬鬆包頭＋髮圈
      for (const [x, y, z, r] of [[0, 0.82, -0.14, 0.27], [0.18, 0.8, -0.08, 0.2], [-0.18, 0.8, -0.1, 0.2], [0.05, 0.98, -0.12, 0.2], [-0.08, 0.86, 0.04, 0.17], [0.12, 0.88, -0.28, 0.18], [-0.14, 0.9, -0.26, 0.17]]) mesh(sph(r), mHair, head, x, y, z);
      mesh(new THREE.TorusGeometry(0.22, 0.05, 10, 28), mat(p.bunBand || '#E9C9A0'), head, 0, 0.66, -0.12).rotation.x = Math.PI / 2;
    } else if (style === 'bowl') {
      // 齊瀏海香菇頭：頭髮像碗一樣蓋下來，前額一刀剪齊、圓圓的蘑菇形
      mesh(new THREE.SphereGeometry(0.74, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.43), mHair, head, 0, 0.02, 0.0, 1.09, 1.0, 1.0);
      mesh(sph(0.7), mHair, head, 0, -0.04, -0.14, 1.07, 0.92, 0.9);
      for (const s of [-1, 1]) mesh(cap(0.12, 0.2), mHair, head, 0.68 * s, -0.02, 0.05, 0.8, 1, 1);
    } else if (style === 'spiky') {
      mesh(sph(0.68), mHair, head, 0, 0.0, -0.13, 1.05, 0.88, 0.9);
      for (let i = 0; i < 5; i++) { const t = mesh(new THREE.ConeGeometry(0.15, 0.3, 12), mHair, head, -0.34 + i * 0.17, 0.8 - Math.abs(i - 2) * 0.07, -0.08); t.rotation.z = (2 - i) * 0.25; t.rotation.x = -0.2; }
    } else if (style === 'topbun') {
      backHair();
      mesh(sph(0.24), mHair, head, 0, 0.74, -0.12);
      const band = mesh(new THREE.TorusGeometry(0.16, 0.035, 8, 24), mat(p.bunBand || '#F7F1E6'), head, 0, 0.6, -0.1); band.rotation.x = Math.PI / 2;
    } else if (style === 'side') {
      mesh(sph(0.68), mHair, head, 0, 0.0, -0.13, 1.05, 0.9, 0.9);
      mesh(sph(0.3), mHair, head, 0.3, 0.5, 0.25, 1.2, 0.55, 0.8).rotation.z = -0.3;   // 側分瀏海
    } else {
      mesh(sph(0.68), mHair, head, 0, 0.0, -0.13, 1.05, 0.88, 0.9);
    }
    if (!girl && !fit.hat && !p.noAhoge && !p.comicHair && !p.strands && !p.noBangs && style !== 'spiky') { const ah = mesh(sph(0.1), mHair, head, 0.08, 0.74, 0.05, 0.55, 1.5, 0.55); ah.rotation.z = -0.45; sway.push([ah, 9]); }   // 男生：呆毛
    if (girl && !p.noClip && !fit.wyOutfit && (p.accessory || 'none') !== 'bow' && !fit.hat && !fit.headband) {                                                         // 女生：愛心髮夾
      for (const s of [-1, 1]) mesh(sph(0.05), mat('#FF5C84'), head, -0.42 + 0.035 * s, 0.4, 0.5, 1, 1, 1, false);
      mesh(new THREE.ConeGeometry(0.07, 0.08, 16), mat('#FF5C84'), head, -0.42, 0.355, 0.5, 1, 1, 1, false).rotation.z = Math.PI;
    }
    // ---- 耳罩式耳機（戴在頭上）----
    if (fit.headphones) {
      // 高級電競耳機：黑色＋金邊、金色徽章、左側麥克風
      const hm = mat(fit.headphones), gold = mat('#D4AF5A');
      const hb = mesh(new THREE.TorusGeometry(0.69, 0.075, 14, 48, Math.PI), hm, head, 0, -0.02, -0.04); hb.scale.set(1.15, 1.0, 1.2);
      const gs = mesh(new THREE.TorusGeometry(0.69, 0.022, 8, 48, Math.PI), gold, head, 0, -0.02, 0.03, 1.15, 1.0, 1.0, false);
      for (const s of [-1, 1]) {
        const cup = mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.16, 32), hm, head, 0.8 * s, -0.05, 0.0); cup.rotation.z = Math.PI / 2;
        const rim = mesh(new THREE.TorusGeometry(0.205, 0.022, 10, 32), gold, head, 0.885 * s, -0.05, 0.0, 1, 1, 1, false); rim.rotation.y = Math.PI / 2;
        const lg = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.02, 24), gold, head, 0.89 * s, -0.05, 0.0, 1, 1, 1, false); lg.rotation.z = Math.PI / 2;
        mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.024, 20), hm, head, 0.895 * s, -0.05, 0.0, 1, 1, 1, false).rotation.z = Math.PI / 2;
        const pad = mesh(new THREE.TorusGeometry(0.15, 0.055, 10, 28), mat('#2A2A30'), head, 0.71 * s, -0.05, 0.0); pad.rotation.y = Math.PI / 2;
      }
      const mic = mesh(cap(0.025, 0.42), hm, head, -0.74, -0.32, 0.28); mic.rotation.set(-0.9, 0, 0.35);
      mesh(sph(0.055), hm, head, -0.6, -0.42, 0.5);
      mesh(new THREE.TorusGeometry(0.03, 0.01, 6, 16), gold, head, -0.62, -0.41, 0.53, 1, 1, 1, false);
    }
    // ---- 服裝帽子 ----
    const GLD = () => mat('#E2B65A', 0.28, { metalness: 0.5 });
    const GLDB = () => mat('#E2B65A', 0.28, { metalness: 0.5 });
    const STAR = (r1, r2) => { const sh = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 - Math.PI / 2, r = k % 2 ? r2 : r1; sh[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, -Math.sin(a) * r) } return sh };
    const flowerBig = (par, x, y, z, r, c, up = false) => { const g = new THREE.Group(); g.position.set(x, y, z); if (up) g.rotation.x = -Math.PI / 2; par.add(g); for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; mesh(sph(r * 0.55, 12, 10), mat(c, 0.5), g, Math.cos(a) * r * 0.6, Math.sin(a) * r * 0.6, 0, 1, 1, 0.45, false) } mesh(sph(r * 0.35, 10, 8), mat('#F2C14E', 0.4), g, 0, 0, r * 0.15, 1, 1, 1, false); return g };
    let __logoTx = null; const logoDisk = (par, x, y, z, r, ry = 0) => { if (!__logoTx && THREE.TextureLoader) { __logoTx = new THREE.TextureLoader().load(fit.logo || './logo-cup.png'); __logoTx.colorSpace = THREE.SRGBColorSpace } const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; par.add(g); mesh(new THREE.CircleGeometry(r * 1.08, 32), mat('#FFFFFF', 0.4), g, 0, 0, 0.001, 1, 1, 1, false); mesh(new THREE.TorusGeometry(r * 1.08, r * 0.07, 6, 32), mat('#D9B25A', 0.3, { metalness: 0.5 }), g, 0, 0, 0.002, 1, 1, 1, false); if (__logoTx) mesh(new THREE.PlaneGeometry(r * 1.6, r * 1.97), new THREE.MeshStandardMaterial({ map: __logoTx, transparent: true, roughness: 0.45 }), g, 0, 0, 0.004, 1, 1, 1, false); return g };
    const hat = fit.hat;
    if (hat === 'nurse') {
      mesh(new THREE.BoxGeometry(0.42, 0.13, 0.12), mat('#FFFFFF', 0.5), head, 0, 0.62, 0.22).rotation.x = -0.3;
      mesh(new THREE.BoxGeometry(0.16, 0.03, 0.02), mat('#F28AA8', 0.5), head, 0, 0.64, 0.29).rotation.x = -0.3;
    } else if (hat === 'chef') {
      mesh(new THREE.CylinderGeometry(0.36, 0.38, 0.16, 32), mat('#FFFFFF', 0.7), head, 0, 0.62, -0.03);
      for (const [x, z] of [[0, 0], [-0.17, 0.05], [0.17, 0.05], [0, -0.14]]) mesh(sph(0.23), mat('#FFFFFF', 0.75), head, x, 0.86, z - 0.03);
    } else if (hat === 'hard') {
      mesh(new THREE.SphereGeometry(0.5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat('#F6C343', 0.35), head, 0, 0.42, -0.02, 1.15, 0.85, 1.1);
      mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.03, 40), mat('#F6C343', 0.35), head, 0, 0.43, 0.05, 1, 1, 1.05);
      mesh(new THREE.BoxGeometry(0.06, 0.06, 0.6), mat('#E2AE2E', 0.35), head, 0, 0.83, 0);
    } else if (hat === 'detective') {
      mesh(new THREE.SphereGeometry(0.52, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat('#8A6A4A', 0.8), head, 0, 0.45, -0.02, 1.15, 0.8, 1.1);
      mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.025, 40), mat('#8A6A4A', 0.8), head, 0, 0.46, 0.04, 1, 1, 1.05);
      const band = mesh(new THREE.TorusGeometry(0.58, 0.03, 6, 40), mat('#4A3626', 0.6), head, 0, 0.5, -0.02); band.rotation.x = Math.PI / 2; band.scale.set(1.04, 1.02, 1);
    } else if (hat === 'fedora') { // v526 紐約秋日風衣：深咖啡紳士帽、壓摺帽頂、緞帶
      mesh(new THREE.CylinderGeometry(0.38, 0.46, 0.34, 32), mat('#4A3426', 0.7), head, 0, 0.66, -0.02, 1.12, 1, 1.05);
      mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.03, 40), mat('#4A3426', 0.7), head, 0, 0.5, 0.03, 1, 1, 1.05);
      const fb = mesh(new THREE.TorusGeometry(0.47, 0.045, 6, 40), mat('#1F1A17', 0.5), head, 0, 0.55, -0.02); fb.rotation.x = Math.PI / 2; fb.scale.set(1.12, 1.05, 1);
      mesh(new THREE.BoxGeometry(0.3, 0.05, 0.5), mat('#3A281C', 0.7), head, 0, 0.84, -0.02);
    } else if (hat === 'sakura') { // v526 東京櫻花羽織：櫻花髮飾＋有法度小御守
      const pk = mat('#F7B6C8', 0.55), ct = mat('#F2C14E', 0.4);
      for (const [x, y, z, s2] of [[0.38, 0.56, 0.22, 1], [0.48, 0.42, 0.18, .8], [0.28, 0.66, 0.12, .7]]) { const fl = new THREE.Group(); fl.position.set(x, y, z); fl.scale.setScalar(s2); head.add(fl); for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; const pt = mesh(sph(0.055), pk, fl, Math.cos(a) * 0.06, Math.sin(a) * 0.06, 0, 1, 1, .45) } mesh(sph(0.025), ct, fl, 0, 0, 0.02) }
    } else if (hat === 'earmuff') { // 冬：奶油白毛絨耳罩＋蔓越莓紅頭帶、金色小雪花
      const fM = mat(fit.earmuffFur || '#FFF8EE', 1.0), bM = mat(fit.earmuffBand || '#A8323E', 0.6);
      const hb = mesh(new THREE.TorusGeometry(0.7, 0.045, 12, 48, Math.PI), bM, head, 0, 0.02, -0.06); hb.scale.set(1.12, 1.02, 1.15);
      for (const s2 of [-1, 1]) { const g = new THREE.Group(); g.position.set(0.82 * s2, -0.06, 0.02); g.scale.setScalar(1.3); head.add(g); mesh(sph(0.2, 24, 18), fM, g, 0, 0, 0, 0.75, 1, 1); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; mesh(sph(0.075, 12, 10), fM, g, 0.06 * s2, Math.sin(a) * 0.15, Math.cos(a) * 0.15) } const sf = new THREE.Group(); sf.position.set(0.17 * s2, 0, 0); sf.rotation.y = Math.PI / 2 * s2; g.add(sf); if (fit.plum) { for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 + Math.PI / 2; mesh(sph(0.035, 12, 10), mat('#E2B65A', 0.3, { metalness: 0.55 }), sf, Math.cos(a) * 0.04, Math.sin(a) * 0.04, 0, 1, 1, 0.45, false) } mesh(sph(0.022, 10, 8), mat('#C8323E', 0.5), sf, 0, 0, 0.012, 1, 1, 1, false) } else for (let k = 0; k < 3; k++) { const r = mesh(new THREE.BoxGeometry(0.11, 0.016, 0.012), mat('#E2B65A', 0.3, { metalness: 0.55 }), sf, 0, 0, 0, 1, 1, 1, false); r.rotation.z = k * Math.PI / 3 } }
    } else if (hat === 'kitsune') { // 夏：側戴狐狸面具（白底朱紅紋、金色眼線）
      const mk = new THREE.Group(); mk.position.set(0.5, 0.42, 0.36); mk.rotation.set(-0.25, 0.75, -0.35); head.add(mk);
      const wM = mat('#FFFDF8', 0.35), rM = mat('#D23A3A', 0.45), kM = mat('#E2B65A', 0.3, { metalness: 0.4 });
      mesh(sph(0.2, 28, 20), wM, mk, 0, 0, 0, 0.95, 1, 0.55);
      mesh(sph(0.1, 20, 14), wM, mk, 0, -0.09, 0.08, 0.7, 0.6, 0.9);
      mesh(sph(0.022, 10, 8), mat('#2B2321'), mk, 0, -0.1, 0.17, 1, 0.8, 0.8, false);
      for (const s2 of [-1, 1]) { const e = mesh(new THREE.ConeGeometry(0.075, 0.17, 4), wM, mk, 0.12 * s2, 0.2, -0.01); e.rotation.z = -0.35 * s2; const ei = mesh(new THREE.ConeGeometry(0.04, 0.1, 4), rM, mk, 0.12 * s2, 0.19, 0.035, 1, 1, 0.5, false); ei.rotation.z = -0.35 * s2;
        const ey = mesh(new THREE.BoxGeometry(0.085, 0.016, 0.012), kM, mk, 0.075 * s2, 0.03, 0.108, 1, 1, 1, false); ey.rotation.z = 0.35 * s2;
        for (const k of [0, 1]) { const w = mesh(new THREE.BoxGeometry(0.06, 0.012, 0.01), rM, mk, 0.13 * s2, -0.05 - k * 0.035, 0.09, 1, 1, 1, false); w.rotation.z = (0.2 + k * 0.15) * -s2 } }
      mesh(sph(0.028, 12, 10), rM, mk, 0, 0.1, 0.11, 1, 1.6, 0.5, false);
      const str = mesh(new THREE.TorusGeometry(0.5, 0.008, 6, 40, Math.PI * 0.9), rM, head, 0, 0.3, 0, 1, 1, 1, false); str.rotation.set(Math.PI / 2 - 0.3, 0, -0.4);
    } else if (hat === 'captain') { // 大機長帽：深藍帽頂、黑帽簷、金帽帶、大金翼章；女款小一號斜戴
      const hg = new THREE.Group(); hg.position.set(0, 0.4, -0.02); hg.rotation.x = -0.12; if (fit.hatTilt) { hg.scale.setScalar(0.88); hg.rotation.z = fit.hatTilt; hg.position.y = 0.44 } head.add(hg);
      mesh(new THREE.CylinderGeometry(0.8, 0.7, 0.36, 40), mat(fit.hatColor || '#1F2E5C', 0.5), hg, 0, 0.3, 0, 1.08, 1, 1.05);
      mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.14, 40), mat('#1F2E5C', 0.5), hg, 0, 0.08, 0, 1.06, 1, 1.04);
      mesh(new THREE.CylinderGeometry(0.735, 0.735, 0.06, 40), mat('#E2B65A', 0.28, { metalness: 0.5 }), hg, 0, 0.12, 0, 1.06, 1, 1.04);
      const vz = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 32, 1, false, -Math.PI / 2, Math.PI), mat('#1A1A22', 0.2), hg, 0, 0.02, 0.5); vz.rotation.x = 0.28; vz.scale.set(1.45, 1, 1);
      const bd = new THREE.Group(); bd.position.set(0, 0.3, 0.8); bd.rotation.x = -0.15; hg.add(bd);
      mesh(sph(0.1, 16, 12), mat('#E2B65A', 0.28, { metalness: 0.5 }), bd, 0, 0, 0, 1, 1, 0.5);
      for (const s of [-1, 1]) { const w = new THREE.Shape(); w.moveTo(0, 0); w.quadraticCurveTo(0.18 * s, 0.12, 0.42 * s, 0.08); w.quadraticCurveTo(0.24 * s, -0.02, 0, -0.06); const wm = mesh(new THREE.ExtrudeGeometry(w, { depth: 0.02, bevelEnabled: false }), mat('#E2B65A', 0.28, { metalness: 0.5 }), bd, 0.06 * s, 0, -0.01) }
    } else if (hat === 'beret2') { // 大貝雷帽（斜戴）
      const bm = mat(fit.hatColor || '#C8506A', 0.8); const bg = new THREE.Group(); bg.position.set(0.04, 0.5, -0.02); bg.rotation.set(0.08, 0, -0.2); head.add(bg);
      { const pr = [[0.0, 0.4], [0.3, 0.39], [0.58, 0.35], [0.8, 0.29], [0.88, 0.21], [0.84, 0.13], [0.74, 0.06], [0.66, 0.0], [0.64, -0.03]].reverse().map(([r, y]) => new THREE.Vector2(r, y)); const bt = mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(40), 56), mat(fit.hatColor || '#C8506A', 0.8, { side: THREE.DoubleSide }), bg, 0.06, 0, 0, 1.04, 1, 1.02); }
      mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.14, 10), bm, bg, 0.08, 0.45, 0);
    } else if (hat === 'wizard') { // 大星星尖帽（帽尖往後彎）
      const W = mat(fit.hatColor || '#155F6C', 0.55);
      mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.05, 40), W, head, 0, 0.42, 0, 1.05, 1, 1.02);
      const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.5, -0.02), new THREE.Vector3(-0.05, 0.9, -0.12), new THREE.Vector3(-0.25, 1.15, -0.3)];
      const cv = new THREE.CatmullRomCurve3(pts); const tg = new THREE.TubeGeometry(cv, 24, 1, 20); const q = tg.attributes.position;
      for (let i = 0; i < q.count; i++) { const t = Math.floor(i / 21) / 24, p0 = cv.getPoint(t), r = 0.52 * (1 - t) + 0.02; q.setXYZ(i, p0.x + (q.getX(i) - p0.x) * r, p0.y + (q.getY(i) - p0.y) * r, p0.z + (q.getZ(i) - p0.z) * r) }
      tg.computeVertexNormals(); mesh(tg, W, head, 0, 0.45, 0);
      mesh(new THREE.TorusGeometry(0.55, 0.06, 8, 32), GLD(), head, 0, 0.5, 0).rotation.x = Math.PI / 2;
      for (const [x, y, z, r] of [[0.25, 0.78, 0.4, 0.1], [-0.2, 1.05, 0.25, 0.07], [0.05, 1.3, 0.05, 0.06]]) { const st = mesh(new THREE.ExtrudeGeometry(STAR(r, r * 0.45), { depth: 0.02, bevelEnabled: false }), GLD(), head, x, y, z, 1, 1, 1, false); st.rotation.x = -0.3 }
      mesh(sph(0.07, 12, 10), GLD(), head, -0.25, 1.6, -0.3);
    } else if (hat === 'lionhead') { // 舞獅頭套 v2：人從張開的獅嘴裡探出頭；上顎白牙、下顎紅舌、頭頂大眼與圓鏡、蓬鬆毛球鬃毛、頭頂紅絨球
      const R = mat(fit.hatColor || '#D8323E', 0.4), Y = mat('#F2C14E', 0.35), WT = mat('#FFFFFF', 0.3);
      let LT = R; if (typeof document !== 'undefined') { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const q = cv.getContext('2d'); q.fillStyle = fit.hatColor || '#D8323E'; q.fillRect(0, 0, 512, 256); const RC = ['#F2C14E', '#2EA86A', '#3A8AD8', '#FF8AB8', '#FFFFFF', '#F2C14E']; for (let r = 0; r < 8; r++) for (let c2 = -1; c2 < 18; c2++) { const x = c2 * 30 + (r % 2) * 15, y = 20 + r * 30; q.fillStyle = RC[(r * 3 + c2 + 30) % 6]; q.beginPath(); q.arc(x, y, 13, 0, Math.PI * 2); q.fill(); q.strokeStyle = fit.hatColor || '#D8323E'; q.lineWidth = 4; q.beginPath(); q.arc(x, y, 7, 0, Math.PI * 2); q.stroke() } const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; LT = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.45 }) }
      const sh = mesh(new THREE.SphereGeometry(0.84, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.4), R, head, 0, 0.1, -0.1); sh.scale.set(1.08, 1.12, 1.1);
      const bk = mesh(new THREE.SphereGeometry(0.84, 36, 24, Math.PI * 0.82, Math.PI * 1.36, 0.25, Math.PI * 0.72), LT, head, 0, 0.05, -0.12); bk.scale.set(1.08, 1, 1.06);
      // 嘴唇一圈（框住臉）
      const lip = mesh(new THREE.TorusGeometry(1, 0.075, 12, 64), mat('#B8202C', 0.35), head, 0, -0.02, 0.46); lip.scale.set(0.74, 0.78, 1);
      const mz = mesh(new THREE.CylinderGeometry(1, 1, 0.42, 48, 1, true), mat(fit.hatColor || '#D8323E', 0.4, { side: THREE.DoubleSide }), head, 0, -0.02, 0.25); mz.rotation.x = Math.PI / 2; mz.scale.set(0.76, 1, 0.8);
      // 上顎：一排白牙往下
      for (let k = 0; k < 9; k++) { const a = Math.PI * 0.28 + k / 8 * Math.PI * 0.44; const t = mesh(new THREE.ConeGeometry(0.045, 0.12, 8), WT, head, Math.cos(a) * 0.7, Math.sin(a) * 0.7 - 0.1, 0.56); t.rotation.z = Math.PI + (a - Math.PI / 2) }
      // 下顎＋紅舌＋往上的牙
      const jaw = mesh(new THREE.SphereGeometry(0.5, 28, 14, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), R, head, 0, -0.62, 0.32); jaw.scale.set(1.25, 0.55, 0.9);
      const tg = mesh(sph(0.22, 18, 12), mat('#F06A7A', 0.4), head, 0, -0.74, 0.62); tg.scale.set(1.4, 0.35, 0.8);
      for (let k = 0; k < 5; k++) { const x = -0.3 + k * 0.15; mesh(new THREE.ConeGeometry(0.04, 0.1, 8), WT, head, x, -0.68, 0.7) }
      // 頭頂大眼＋金眼皮＋粗眉；兩眼之間小圓鏡
      for (const s of [-1, 1]) { mesh(sph(0.2, 20, 16), WT, head, s * 0.32, 0.92, 0.5); mesh(sph(0.1, 14, 10), mat('#2A2030', 0.2), head, s * 0.32, 0.92, 0.68); const lid = mesh(new THREE.SphereGeometry(0.21, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), Y, head, s * 0.32, 0.95, 0.5); lid.rotation.x = 0.55; const br = mesh(new THREE.CapsuleGeometry(0.06, 0.22, 4, 8), mat('#2A2030', 0.4), head, s * 0.33, 1.16, 0.5); br.rotation.z = s * 1.25 }
      mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.02, 28), mat('#E8F4FF', 0.02, { metalness: 0.85 }), head, 0, 0.78, 0.66).rotation.x = Math.PI / 2 - 0.35;
      mesh(new THREE.TorusGeometry(0.11, 0.022, 6, 28), GLD(), head, 0, 0.78, 0.67).rotation.x = -0.35;
      // 蓬鬆毛球鬃毛：大小不一、顏色交錯，圍在獅頭外圈（不排成條紋）
      const FC = ['#FFFFFF', '#F2C14E', '#2EA86A', '#FFFFFF', '#3A8AD8'];
      for (let k = 0; k < 34; k++) { const a = k / 34 * Math.PI * 2; const rr = 0.98 + (k % 3) * 0.05; const y = Math.sin(a) * rr * 0.95 + 0.1; if (y < -0.55) continue; mesh(sph(0.11 + (k % 4) * 0.025, 14, 12), mat(FC[k % 5], 0.85), head, Math.cos(a) * rr, y, 0.18 + (k % 2) * 0.08) }
      // 小耳朵、頭頂紅絨球
      for (const s of [-1, 1]) { const ear = mesh(sph(0.15, 14, 10), R, head, s * 0.6, 1.0, 0.05); ear.scale.set(0.7, 1.1, 0.45); mesh(sph(0.08, 10, 8), mat('#FFFFFF', 0.85), head, s * 0.6, 1.12, 0.12) }
      mesh(sph(0.2, 18, 14), mat('#E8323E', 0.85), head, 0, 1.33, -0.05);
      { const SC2 = ['#F2C14E', '#2EA86A', '#3A8AD8', '#FFFFFF', '#FF8AB8']; for (let k = 0; k < 9; k++) { const a = 0.35 + k / 8 * 1.5; mesh(sph(0.1 + (k % 2) * 0.03, 14, 12), mat(SC2[k % 5], 0.85), head, 0, 0.1 + Math.cos(a) * 0.98, -0.12 - Math.sin(a) * 0.98) }
        for (const s2 of [-1, 1]) { const pg = new THREE.Group(); pg.position.set(s2 * 0.5, 0.35, -0.62); pg.lookAt(new THREE.Vector3(s2 * 1.5, 0.6, -2.2)); head.add(pg); for (const [r, c2] of [[0.22, '#F2C14E'], [0.15, '#2EA86A'], [0.08, '#3A8AD8']]) mesh(new THREE.TorusGeometry(r, 0.03, 8, 32), mat(c2, 0.4), pg, 0, 0, 0.02, 1, 1, 1, false); mesh(sph(0.05, 10, 8), mat('#FFFFFF', 0.5), pg, 0, 0, 0.03, 1, 1, 1, false) }
        for (let k = 0; k < 14; k++) { const a = Math.PI * 1.15 + k / 13 * Math.PI * 0.7; mesh(sph(0.08, 12, 10), mat(SC2[k % 5], 0.85), head, Math.cos(a) * 0.86, -0.3, Math.sin(a) * 0.86 - 0.1) } }
    } else if (hat === 'wusha') { // 財神爺：黑色烏紗帽＋左右兩片大帽翅、金邊、正面金錢
      const K = mat('#1E1A20', 0.45), G = GLD();
      mesh(new THREE.CylinderGeometry(0.6, 0.66, 0.36, 40), K, head, 0, 0.62, -0.04);
      mesh(new THREE.SphereGeometry(0.6, 36, 14, 0, Math.PI * 2, 0, Math.PI / 2), K, head, 0, 0.8, -0.04, 1, 0.45, 1);
      mesh(new THREE.TorusGeometry(0.66, 0.035, 8, 48), G, head, 0, 0.45, -0.04).rotation.x = Math.PI / 2;
      mesh(new THREE.BoxGeometry(0.5, 0.42, 0.3), K, head, 0, 0.95, -0.32);
      for (const s of [-1, 1]) { const w = new THREE.Group(); w.position.set(s * 0.55, 0.92, -0.28); head.add(w); const st = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.55, 8), G, w, s * 0.27, 0, 0); st.rotation.z = Math.PI / 2; const pl = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.04, 32), K, w, s * 0.62, 0, 0, 1.35, 1, 0.85); pl.rotation.x = Math.PI / 2; const rim = mesh(new THREE.TorusGeometry(0.2, 0.022, 8, 32), G, w, s * 0.62, 0, 0, 1.35, 0.85, 1); }
      const cn = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.03, 32), G, head, 0, 0.66, 0.62); cn.rotation.x = Math.PI / 2 - 0.15; mesh(new THREE.BoxGeometry(0.07, 0.07, 0.035), mat('#1E1A20', 0.4), head, 0, 0.66, 0.635).rotation.x = -0.15;
    } else if (hat === 'fortuneF') { // 財神娘娘：兩側大圓髮髻＋金錢髮飾、垂下紅流蘇、頭頂金色如意雲
      const HC = mat(p.hairColorHex || '#5A3A2A', 0.6), G = GLD(), RD = mat('#D2393F', 0.5);
      for (const s of [-1, 1]) { mesh(sph(0.26, 24, 18), HC, head, s * 0.5, 0.62, -0.05); const cn = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.03, 28), G, head, s * 0.62, 0.66, 0.15); cn.rotation.set(Math.PI / 2, 0, s * 0.3); mesh(new THREE.BoxGeometry(0.06, 0.06, 0.035), RD, head, s * 0.62, 0.66, 0.17, 1, 1, 1, false); for (let k = 0; k < 4; k++) { const tz = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.32, 5), RD, head, s * (0.72 + k * 0.025), 0.42, 0.08 + k * 0.02); mesh(sph(0.025, 8, 6), G, head, s * (0.72 + k * 0.025), 0.26, 0.08 + k * 0.02, 1, 1, 1, false) } }
      const cl = new THREE.Group(); cl.position.set(0, 0.8, 0.2); cl.rotation.x = -0.4; head.add(cl); for (const [x, y, r] of [[0, 0.06, 0.12], [-0.13, 0, 0.09], [0.13, 0, 0.09]]) { const t = mesh(new THREE.TorusGeometry(r, 0.03, 8, 24), G, cl, x, y, 0); } mesh(sph(0.06, 12, 10), RD, cl, 0, 0.06, 0.03);
    } else if (hat === 'tangyuan') { // 湯圓：整顆圓滾滾的湯圓頭套，臉從前面露出，頭頂一點粉紅漩渦
      const W = mat('#FFFDF8', 0.5), PK = mat('#F7A8C0', 0.5);
      const sh = mesh(new THREE.SphereGeometry(0.9, 40, 28, Math.PI * 0.75, Math.PI * 1.5), W, head, 0, 0.15, -0.05); sh.scale.set(1.05, 1.08, 1.02);
      const tp = mesh(new THREE.SphereGeometry(0.9, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.32), W, head, 0, 0.15, -0.05); tp.scale.set(1.05, 1.08, 1.02);
      const rim = mesh(new THREE.TorusGeometry(0.66, 0.1, 14, 48), W, head, 0, 0.05, 0.48); rim.scale.set(1, 1.05, 0.8);
      const sw = new THREE.CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => { const a = i / 23 * Math.PI * 3.2, r = 0.02 + i / 23 * 0.2; return new THREE.Vector3(Math.cos(a) * r, 1.12 + i / 23 * 0.02, Math.sin(a) * r - 0.05) }));
      mesh(new THREE.TubeGeometry(sw, 60, 0.028, 8), PK, head);
      mesh(sph(0.07, 12, 10), PK, head, 0, 1.17, -0.05);
      for (const s of [-1, 1]) mesh(sph(0.09, 14, 10), mat('#FFC2D2', 0.6), head, s * 0.75, 0.2, 0.42, 1, 0.7, 0.4);
    } else if (hat === 'bunny') { // 玉兔：白色兔子頭套＋兩支長耳（一支往下折）、粉紅內耳、金色月牙髮夾
      const W = mat('#FFFFFF', 0.85), PK = mat('#F7B8C8', 0.6), G = GLD();
      mesh(new THREE.SphereGeometry(0.8, 40, 26, 0, Math.PI * 2, 0, Math.PI * 0.42), W, head, 0, 0.12, -0.08, 1.06, 1.1, 1.08);
      const bk = mesh(new THREE.SphereGeometry(0.8, 36, 22, Math.PI * 0.8, Math.PI * 1.4, 0.3, Math.PI * 0.6), W, head, 0, 0.08, -0.1); bk.scale.set(1.06, 1, 1.05);
      const rim = mesh(new THREE.TorusGeometry(0.7, 0.08, 12, 56), W, head, 0, 0.08, 0.36); rim.scale.set(1, 1.04, 0.6);
      for (const s of [-1, 1]) { const e = new THREE.Group(); e.position.set(s * 0.3, 0.9, -0.1); e.rotation.set(-0.1, 0, -s * 0.18); head.add(e); const L = 0.58;
        const LL = s < 0 ? L : L * 0.5;
        mesh(new THREE.CapsuleGeometry(0.14, LL, 10, 20), W, e, 0, LL / 2 + 0.1, 0, 1, 1, 0.55); mesh(new THREE.CapsuleGeometry(0.08, LL * 0.8, 8, 16), PK, e, 0, LL / 2 + 0.1, 0.06, 1, 1, 0.3);
        if (s > 0) { const tip = new THREE.Group(); tip.position.set(0, LL + 0.12, 0); tip.rotation.z = -1.7; e.add(tip); mesh(new THREE.CapsuleGeometry(0.14, 0.32, 10, 20), W, tip, 0, 0.24, 0, 1, 1, 0.55); mesh(new THREE.CapsuleGeometry(0.08, 0.26, 8, 16), PK, tip, 0, 0.24, 0.06, 1, 1, 0.3) }
        sway.push([e, s * 0.5]) }
      const mc = new THREE.Shape(); mc.absarc(0, 0, 0.14, Math.PI * 0.25, Math.PI * 1.75, false); mc.absarc(0.07, 0, 0.11, Math.PI * 1.65, Math.PI * 0.35, true);
      const mo = mesh(new THREE.ExtrudeGeometry(mc, { depth: 0.03, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01 }), G, head, -0.66, 0.55, 0.35); mo.rotation.y = -0.6;
    } else if (hat === 'antlers') { // 麋鹿：咖啡色頭套＋小耳朵＋一對大鹿角（多分岔、金棕色）
      const B = mat('#8B5A3C', 0.8), C = mat('#F2E2C8', 0.8), AN = mat('#C89A5A', 0.45);
      mesh(new THREE.SphereGeometry(0.8, 40, 26, 0, Math.PI * 2, 0, Math.PI * 0.42), B, head, 0, 0.12, -0.08, 1.06, 1.1, 1.08);
      const bk = mesh(new THREE.SphereGeometry(0.8, 36, 22, Math.PI * 0.8, Math.PI * 1.4, 0.3, Math.PI * 0.6), B, head, 0, 0.08, -0.1); bk.scale.set(1.06, 1, 1.05);
      const rim = mesh(new THREE.TorusGeometry(0.7, 0.085, 12, 56), C, head, 0, 0.08, 0.36); rim.scale.set(1, 1.04, 0.6);
      for (const s of [-1, 1]) { const ear = mesh(sph(0.16, 16, 12), B, head, s * 0.72, 0.55, 0.05, 0.6, 1.2, 0.4); ear.rotation.z = s * 0.9; mesh(sph(0.1, 12, 10), C, head, s * 0.74, 0.55, 0.1, 0.4, 0.9, 0.3).rotation.z = s * 0.9;
        const g = new THREE.Group(); g.position.set(s * 0.35, 0.9, -0.1); head.add(g);
        const main = [[0, 0, 0], [s * 0.12, 0.35, 0], [s * 0.32, 0.65, -0.05], [s * 0.52, 0.85, -0.1]];
        mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(main.map(v => new THREE.Vector3(...v))), 20, 0.055, 10), AN, g);
        for (const [a, b] of [[[s * 0.1, 0.3, 0], [s * -0.02, 0.62, 0.05]], [[s * 0.28, 0.6, -0.04], [s * 0.22, 0.95, 0]], [[s * 0.44, 0.78, -0.08], [s * 0.6, 1.05, -0.06]]]) mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(...a), new THREE.Vector3((a[0] + b[0]) / 2 + s * 0.03, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), new THREE.Vector3(...b)]), 10, 0.04, 8), AN, g);
        for (const v of [[s * 0.52, 0.85, -0.1], [s * -0.02, 0.62, 0.05], [s * 0.22, 0.95, 0], [s * 0.6, 1.05, -0.06]]) mesh(sph(0.045, 10, 8), AN, g, ...v) }
    } else if (hat === 'crescent') { // 星空披風：左上方飄著一彎金色月亮（不碰頭），旁邊三顆小星星一閃一閃
      const G = mat('#F2D27A', 0.25, { metalness: 0.5, emissive: new THREE.Color('#E8B84A'), emissiveIntensity: 0.3 });
      const mg = new THREE.Group(); mg.position.set(-1.0, 0.55, 0.0); head.add(mg);
      const mc = new THREE.Shape(); mc.absarc(0, 0, 0.32, Math.PI * 0.2, Math.PI * 1.8, false); mc.absarc(0.16, 0, 0.26, Math.PI * 1.68, Math.PI * 0.32, true);
      mesh(new THREE.ExtrudeGeometry(mc, { depth: 0.05, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, curveSegments: 24 }), G, mg, 0, 0, 0).rotation.z = 0.3;
      const sts = []; for (const [x, y, r] of [[0.3, 0.32, 0.07], [0.42, 0.0, 0.05], [0.15, -0.36, 0.05]]) sts.push(mesh(new THREE.ExtrudeGeometry(STAR(r, r * 0.45), { depth: 0.02, bevelEnabled: false }), G, mg, x, y, 0.02));
      fx.push(t => { mg.position.y = 0.55 + Math.sin(t / 800) * 0.05; mg.rotation.y = Math.sin(t / 1500) * 0.3; sts.forEach((m, k) => m.scale.setScalar(0.7 + 0.4 * Math.abs(Math.sin(t / 350 + k)))) });
    } else if (hat === 'bear') { // 小熊睡衣：蜂蜜色小熊頭套＋圓耳朵（奶油色內耳）、框住臉的奶油色圈
      const B = mat(fit.bearColor || '#C8884A', 0.85), C = mat('#F6E6C8', 0.85);
      mesh(new THREE.SphereGeometry(0.8, 40, 26, 0, Math.PI * 2, 0, Math.PI * 0.42), B, head, 0, 0.12, -0.08, 1.06, 1.1, 1.08);
      const bk = mesh(new THREE.SphereGeometry(0.8, 36, 22, Math.PI * 0.8, Math.PI * 1.4, 0.3, Math.PI * 0.6), B, head, 0, 0.08, -0.1); bk.scale.set(1.06, 1, 1.05);
      const rim = mesh(new THREE.TorusGeometry(0.7, 0.085, 12, 56), C, head, 0, 0.08, 0.36); rim.scale.set(1, 1.04, 0.6);
      for (const s of [-1, 1]) { mesh(sph(0.24, 22, 18), B, head, s * 0.58, 0.82, -0.05, 1, 1, 0.6); mesh(sph(0.14, 18, 14), C, head, s * 0.58, 0.82, 0.06, 1, 1, 0.4) }
    } else if (hat === 'tophat') { // 新郎：黑色高禮帽、緞面帽帶、側邊一朵白玫瑰
      const K = mat('#16161C', 0.3, { clearcoat: 0.6 }); const g = new THREE.Group(); g.position.set(0.05, 0.62, -0.02); g.rotation.z = -0.12; head.add(g);
      mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.04, 48), K, g, 0, 0, 0, 1, 1, 0.92);
      mesh(new THREE.CylinderGeometry(0.46, 0.42, 0.78, 40), K, g, 0, 0.4, 0);
      mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.14, 40), mat('#E8E4EC', 0.25, { clearcoat: 0.8 }), g, 0, 0.1, 0);
      const rs = new THREE.Group(); rs.position.set(0.38, 0.12, 0.22); g.add(rs); for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2, r = k < 5 ? 0.07 : 0.035; mesh(sph(0.06, 12, 10), mat('#FFFFFF', 0.5), rs, Math.cos(a) * r, Math.sin(a) * r, 0.02 * (k % 2), 1, 1, 0.6, false) } mesh(sph(0.04, 10, 8), mat('#F6F0E6', 0.5), rs, 0, 0, 0.04);
    } else if (hat === 'bridal') { // 新娘：白玫瑰花冠＋垂到地的長頭紗
      const g = new THREE.Group(); g.position.set(0, 0.62, -0.02); head.add(g);
      for (let k = 0; k < 11; k++) { const a = Math.PI * 0.05 + k / 10 * Math.PI * 0.9; const x = Math.cos(a) * 0.66, z = Math.sin(a) * 0.5; const rs = new THREE.Group(); rs.position.set(x, -0.02 + Math.sin(a) * 0.04, z - 0.1); g.add(rs); const c = fit.bridalColors ? ['#FFFFFF', '#F7A8C0', '#FFD0A8', '#D8C0F0', '#FFE4EC'][k % 5] : (k % 3 === 1 ? '#FFE4EC' : '#FFFFFF'); for (let j = 0; j < 6; j++) { const b = j / 6 * Math.PI * 2; mesh(sph(0.06, 10, 8), mat(c, 0.5), rs, Math.cos(b) * 0.05, Math.sin(b) * 0.05, 0, 1, 1, 0.6, false) } mesh(sph(0.045, 10, 8), mat(c, 0.5), rs, 0, 0, 0.03, 1, 1, 1, false); if (k % 2) mesh(sph(0.03, 8, 6), mat('#9ACB8A', 0.6), rs, 0.08, -0.05, -0.02, 1.6, 0.6, 1, false) }
      const vm = new THREE.MeshPhysicalMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.55, roughness: 0.5, side: THREE.DoubleSide, depthWrite: false, sheen: 0.6 });
      const v = mesh(new THREE.CylinderGeometry(0.72, 1.25, 2.1, 48, 8, true, Math.PI * 0.62, Math.PI * 0.76), vm, head, 0, -0.45, -0.12); v.castShadow = false; const q = v.geometry.attributes.position; for (let i = 0; i < q.count; i++) { const a = Math.atan2(q.getZ(i), q.getX(i)); const y = q.getY(i); q.setX(i, q.getX(i) + Math.sin(a * 10) * 0.03 * (1.05 - y) / 2); } v.geometry.computeVertexNormals();
      const ve = mesh(new THREE.TorusGeometry(1.25, 0.012, 6, 64, Math.PI * 0.76), mat('#F2D27A', 0.3, { metalness: 0.5 }), head, 0, -1.5, -0.12); ve.rotation.set(Math.PI / 2, 0, Math.PI * 0.62 - Math.PI / 2);
    } else if (hat === 'scrubcap') { // 手術服：標準手術帽（跟衣服同色），前緣在額頭髮際、不蓋眼睛，後腦收攏、後面綁兩條帶子
      const C = mat(fit.capColor || fit.top || '#3FA79A', 0.75), CS = mat(fit.capColor || fit.top || '#3FA79A', 0.75, { side: THREE.DoubleSide });
      const top = mesh(new THREE.SphereGeometry(0.8, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.4), CS, head, 0, 0.08, -0.06); top.scale.set(1.0, 1.02, 1.02);
      const bk = mesh(new THREE.SphereGeometry(0.8, 40, 20, Math.PI * 1.08, Math.PI * 0.84, Math.PI * 0.38, Math.PI * 0.3), CS, head, 0, 0.08, -0.06); bk.scale.set(1.0, 1.02, 1.02);
      for (const sx of [-1, 1]) { const tie = mesh(new THREE.BoxGeometry(0.06, 0.32, 0.015), C, head, sx * 0.08, -0.2, -0.84); tie.rotation.set(0.25, 0, sx * 0.2) }
      mesh(sph(0.07, 12, 10), C, head, 0, -0.04, -0.82, 1.4, 1, 0.7);

    } else if (hat === 'icecrys') { // 冰晶：側邊一叢大冰晶髮飾（半透明冰藍、會微微閃）
      const IM = new THREE.MeshPhysicalMaterial({ color: '#D8F2FF', roughness: 0.05, transmission: 0, clearcoat: 1, emissive: '#9AD8FF', emissiveIntensity: 0.25, transparent: true, opacity: 0.92 });
      const g = new THREE.Group(); g.position.set(0.5, 0.62, 0.15); g.rotation.z = -0.5; head.add(g);
      for (const [x, y, z, h, r, rz] of [[0, 0, 0, 0.5, 0.09, 0], [0.12, -0.04, 0.02, 0.36, 0.07, -0.5], [-0.12, -0.02, 0.02, 0.38, 0.07, 0.45], [0.05, -0.08, 0.1, 0.26, 0.05, -0.2], [-0.04, -0.06, -0.08, 0.3, 0.06, 0.25]]) { const c = mesh(new THREE.CylinderGeometry(0, r, h, 6), IM, g, x + Math.sin(-rz) * h / 2, y + Math.cos(rz) * h / 2, z); c.rotation.z = rz; const b = mesh(new THREE.CylinderGeometry(r, r * 0.6, h * 0.25, 6), IM, g, x, y - h * 0.08, z); b.rotation.z = rz }
      fx.push(t => { IM.emissiveIntensity = 0.2 + 0.15 * Math.sin(t / 500) });
    } else if (hat === 'boater') { // 花園男款：金邊草帽（扁平頂、寬帽帶）＋帽帶上一大朵花
      const S2 = mat('#E8D29A', 0.8); const g = new THREE.Group(); g.position.set(0, 0.6, -0.02); g.rotation.z = -0.08; head.add(g);
      mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.04, 48), S2, g, 0, 0, 0, 1, 1, 0.95); mesh(new THREE.CylinderGeometry(0.58, 0.6, 0.3, 40), S2, g, 0, 0.17, 0); mesh(new THREE.CylinderGeometry(0.605, 0.605, 0.1, 40), mat(fit.hatBand || '#2E6A4A', 0.5), g, 0, 0.08, 0);
      mesh(new THREE.TorusGeometry(0.95, 0.015, 6, 48), GLD(), g, 0, 0.02, 0, 1, 0.95, 1).rotation.x = Math.PI / 2;
      flowerBig(g, 0.5, 0.12, 0.35, 0.13, fit.hatFlower || '#E86A8A');
    } else if (hat === 'gardenHat') { // 花園女款：大寬帽緣的花帽，帽緣一圈花
      const S2 = mat('#F6E6C0', 0.75); const g = new THREE.Group(); g.position.set(0, 0.58, -0.02); g.rotation.set(0.12, 0, -0.12); head.add(g);
      const br = mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.03, 56), S2, g, 0, 0, 0); mesh(new THREE.SphereGeometry(0.6, 36, 16, 0, Math.PI * 2, 0, Math.PI / 2), S2, g, 0, 0.02, 0, 1, 0.6, 1);
      mesh(new THREE.CylinderGeometry(0.61, 0.61, 0.1, 40), mat('#7FB58A', 0.5), g, 0, 0.06, 0);
      const FC = ['#E86A8A', '#F2C14E', '#FFFFFF', '#B08AE0', '#F7A8C0']; for (let k = 0; k < 9; k++) { const a = -0.4 + k / 8 * Math.PI * 0.9; flowerBig(g, Math.cos(a) * 0.68, 0.1, Math.sin(a) * 0.68, 0.08 + (k % 2) * 0.03, FC[k % 5]) }
    } else if (hat === 'yachtcap') { // 遊艇男款：白頂海軍藍帽身的遊艇帽、金色繩飾、黑亮帽簷
      const g = new THREE.Group(); g.position.set(0, 0.55, 0); g.rotation.x = -0.08; head.add(g); const N = mat('#1F2E5C', 0.5), W = mat('#FFFFFF', 0.45);
      mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.22, 40), N, g, 0, 0.1, 0); const top = mesh(new THREE.CylinderGeometry(0.78, 0.66, 0.14, 40), W, g, 0, 0.27, -0.03); top.scale.set(1, 1, 1.02);
      const vz = new THREE.Shape(); vz.absarc(0, 0, 0.55, Math.PI * 0.15, Math.PI * 0.85, false); vz.absarc(0, 0, 0.66, Math.PI * 0.85, Math.PI * 0.15, true);
      const v = mesh(new THREE.ExtrudeGeometry(vz, { depth: 0.03, bevelEnabled: false }), mat('#16161C', 0.2, { clearcoat: 1 }), g, 0, 0.02, 0.0); v.rotation.x = Math.PI / 2 - 0.25;
      const cd = mesh(new THREE.TorusGeometry(0.67, 0.022, 6, 40, Math.PI * 0.8), GLD(), g, 0, 0.06, 0); cd.rotation.set(Math.PI / 2, 0, Math.PI * 0.1);
      const em = new THREE.Group(); em.position.set(0, 0.14, 0.67); g.add(em); mesh(new THREE.TorusGeometry(0.08, 0.018, 6, 24), GLD(), em); for (const a of [0, 1.05, 2.1]) mesh(new THREE.BoxGeometry(0.16, 0.02, 0.015), GLD(), em, 0, 0, 0, 1, 1, 1, false).rotation.z = a;
    } else if (hat === 'sailor') { // 遊艇女款：白色水手帽（藍色帽帶，背後兩條飄帶）
      const g = new THREE.Group(); g.position.set(0.05, 0.6, -0.05); g.rotation.set(0.15, 0, -0.18); head.add(g); const W = mat('#FFFFFF', 0.5), N = mat('#1F2E5C', 0.45);
      mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.22, 36), W, g, 0, 0.1, 0); mesh(new THREE.TorusGeometry(0.5, 0.06, 10, 40), W, g, 0, 0, 0).rotation.x = Math.PI / 2; mesh(new THREE.CylinderGeometry(0.47, 0.49, 0.07, 36), N, g, 0, 0.04, 0);
      for (const s of [-1, 1]) { const rb = mesh(new THREE.BoxGeometry(0.08, 0.3, 0.012), N, g, 0.1 * s, -0.08, -0.56); rb.rotation.set(0.55, 0, s * 0.2); sway.push([rb, s * 0.3]) }
      mesh(sph(0.05, 10, 8), GLD(), g, 0.3, 0.05, 0.38);
    } else if (hat === 'velvetHat') { // 絲絨男款：酒紅絲絨紳士帽（寬金帶、側插金色羽飾）
      const V = mat(fit.hatColor || '#6A1E2E', 0.55, { sheen: 1, sheenColor: new THREE.Color('#C86A7A') }); const g = new THREE.Group(); g.position.set(0.03, 0.58, -0.02); g.rotation.z = -0.1; head.add(g);
      mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.05, 48), V, g, 0, 0, 0, 1, 1, 0.92); const cr = mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.42, 40), V, g, 0, 0.23, 0); mesh(new THREE.SphereGeometry(0.5, 36, 12, 0, Math.PI * 2, 0, Math.PI / 2), V, g, 0, 0.44, 0, 1, 0.3, 1);
      mesh(new THREE.CylinderGeometry(0.605, 0.6, 0.1, 40), GLD(), g, 0, 0.07, 0);
      const fs = new THREE.Shape(); fs.moveTo(0, 0); fs.quadraticCurveTo(0.12, 0.25, 0.04, 0.62); fs.quadraticCurveTo(-0.04, 0.35, -0.1, 0.2); fs.quadraticCurveTo(-0.04, 0.08, 0, 0); const fe = mesh(new THREE.ShapeGeometry(fs, 16), mat('#E8C46A', 0.4, { side: THREE.DoubleSide, metalness: 0.4 }), g, 0.55, 0.08, 0.15); fe.rotation.set(0, 0.6, -0.5);
    } else if (hat === 'velvetBand') { // 絲絨女款：酒紅絲絨寬髮箍＋側邊一大片金葉子與珍珠
      const V = mat(fit.hatColor || '#6A1E2E', 0.55, { sheen: 1, sheenColor: new THREE.Color('#C86A7A') });
      const hb = mesh(new THREE.TorusGeometry(0.7, 0.09, 12, 48, Math.PI), V, head, 0, 0.15, 0.02); hb.scale.set(1.08, 1.0, 1.1); hb.rotation.y = 0;
      const lg = new THREE.Group(); lg.position.set(0.55, 0.62, 0.25); lg.rotation.set(0, 0.5, -0.6); head.add(lg); const G = mat('#E8C46A', 0.3, { metalness: 0.6, side: THREE.DoubleSide });
      for (let k = 0; k < 5; k++) { const ls = new THREE.Shape(); ls.moveTo(0, 0); ls.quadraticCurveTo(0.08, 0.1, 0, 0.26); ls.quadraticCurveTo(-0.08, 0.1, 0, 0); const l = mesh(new THREE.ShapeGeometry(ls, 10), G, lg, 0, 0, 0.01 * k); l.rotation.z = -1.0 + k * 0.5 } for (const [x, y] of [[0, 0], [0.06, -0.06], [-0.06, -0.05]]) mesh(sph(0.045, 14, 10), mat('#FFFDF6', 0.15, { clearcoat: 1 }), lg, x, y, 0.06);
    } else if (hat === 'headMirror') { // 醫師：額頭反光鏡（銀色圓鏡、黑色頭帶），鏡子在額頭上方、不蓋眼睛
      const hb = mesh(new THREE.TorusGeometry(0.72, 0.04, 8, 56), mat('#2A2A33', 0.5), head, 0, 0.32, -0.02); hb.rotation.x = Math.PI / 2 - 0.15; hb.scale.set(1.04, 1.02, 1);
      const g = new THREE.Group(); g.position.set(0.18, 0.5, 0.62); g.rotation.set(-0.4, 0.25, 0); head.add(g);
      mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.03, 36), mat('#C8CCD4', 0.2, { metalness: 0.8 }), g, 0, 0, 0).rotation.x = Math.PI / 2;
      mesh(new THREE.CircleGeometry(0.15, 36), mat('#F4F8FF', 0.02, { metalness: 0.95 }), g, 0, 0, 0.017, 1, 1, 1, false);
      mesh(new THREE.CircleGeometry(0.03, 16), mat('#2A2A33', 0.5), g, 0, 0, 0.019, 1, 1, 1, false);
      mesh(new THREE.TorusGeometry(0.17, 0.012, 6, 36), GLD(), g, 0, 0, 0.016, 1, 1, 1, false);
    } else if (hat === 'nurseCap') { // 護理師：白色折角護士帽（前面一條綠色細帶、正中綠十字），戴在頭頂
      const W = mat('#FFFFFF', 0.45), GR = mat('#1F2E5C', 0.4); const g = new THREE.Group(); g.position.set(0, 0.68, 0.1); g.rotation.x = -0.3; g.scale.setScalar(1.15); head.add(g);
      const sh = new THREE.Shape(); sh.moveTo(-0.36, 0); sh.lineTo(0.36, 0); sh.lineTo(0.3, 0.2); sh.quadraticCurveTo(0, 0.26, -0.3, 0.2); sh.lineTo(-0.36, 0);
      mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, curveSegments: 12 }), W, g, 0, 0, -0.08);
      mesh(new THREE.BoxGeometry(0.7, 0.04, 0.25), GR, g, 0, 0.05, 0);
      logoDisk(g, 0, 0.14, 0.135, 0.09);
      for (const s of [-1, 1]) mesh(new THREE.ConeGeometry(0.06, 0.14, 4), W, g, s * 0.34, 0.12, -0.02, 1, 1, 0.6).rotation.z = -s * 0.6;
    } else if (hat === 'beanie') {
      mesh(new THREE.SphereGeometry(0.62, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat('#D24B4B', 0.85), head, 0, 0.3, -0.02, 1.1, 0.95, 1.05);
      const rim = mesh(new THREE.TorusGeometry(0.66, 0.06, 8, 40), mat('#F2F2F2', 0.85), head, 0, 0.32, -0.02); rim.rotation.x = Math.PI / 2; rim.scale.set(1.04, 1.02, 1);
      mesh(sph(0.11), mat('#F2F2F2', 0.9), head, 0, 0.92, -0.02);
    }
    if (fit.fan && !fit.fanFold && !p.prop) { // 夏：團扇（白底煙火圖、朱紅邊、竹柄改金色柄）
      const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g2 = cv.getContext('2d'); g2.fillStyle = '#FFFDF6'; g2.fillRect(0, 0, 128, 128);
      [['#5B6FD6', 44, 52, 26], ['#E77FA6', 86, 74, 20], ['#E2B65A', 58, 92, 14]].forEach(([c, x, y, r]) => { g2.strokeStyle = c; g2.lineWidth = 3; g2.lineCap = 'round'; for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; g2.beginPath(); g2.moveTo(x + Math.cos(a) * r * 0.35, y + Math.sin(a) * r * 0.35); g2.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g2.stroke() } });
      const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
      const fg = new THREE.Group(); fg.position.set(-0.86, 0.12, 0.2); fg.rotation.set(-0.1, 0.35, 0.55); fg.scale.setScalar(2.3); body.add(fg);
      const d = new THREE.Mesh(new THREE.CircleGeometry(0.13, 40), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.7, side: THREE.DoubleSide })); d.position.y = 0.1; fg.add(d);
      const rim = mesh(new THREE.TorusGeometry(0.13, 0.011, 6, 40), mat('#D23A3A', 0.4), fg, 0, 0.1, 0); rim.castShadow = false;
      mesh(cap(0.012, 0.13), mat('#E2B65A', 0.3, { metalness: 0.5 }), fg, 0, -0.06, 0);
    }
    // ---- 手上的小物 ----
    if (p.prop === 'calculator') {
      const g = new THREE.Group(); g.position.set(-0.36, 0.33, 0.12); g.rotation.set(-0.5, 0.2, 0.15); body.add(g);
      mesh(new THREE.BoxGeometry(0.16, 0.21, 0.035), mat('#F2D7A6'), g);
      mesh(new THREE.BoxGeometry(0.12, 0.05, 0.01), mat('#9FC7A8'), g, 0, 0.06, 0.02, 1, 1, 1, false);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) mesh(new THREE.BoxGeometry(0.028, 0.022, 0.01), mat(r === 2 && c === 2 ? '#F28AA8' : '#FFFFFF'), g, -0.04 + c * 0.04, 0.0 - r * 0.035, 0.02, 1, 1, 1, false);
    } else if (p.prop === 'book') {
      const g = new THREE.Group(); g.position.set(-0.36, 0.36, 0.1); g.rotation.set(-0.15, 0.5, 0.25); body.add(g);
      mesh(new THREE.BoxGeometry(0.2, 0.27, 0.06), mat('#1C1A1E'), g);
      if (!PREM) mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.01, 20), mat('#D4AF5A'), g, 0, 0.03, 0.032, 1, 1, 1, false).rotation.x = Math.PI / 2;
      mesh(new THREE.BoxGeometry(0.17, 0.25, 0.05), mat('#F7F1E6'), g, 0.016, 0, 0, 1, 1, 1, false);
      if (PREM && p.logoUrl && THREE.TextureLoader) { const t = new THREE.TextureLoader().load(p.logoUrl); t.colorSpace = THREE.SRGBColorSpace; const lg = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.15), new THREE.MeshBasicMaterial({ map: t, transparent: true })); lg.position.set(0, 0.03, 0.0315); g.add(lg); }
    } else if (p.prop === 'laptop') {
      const g = new THREE.Group(); g.position.set(0, 0.36, 0.3); body.add(g);
      mesh(new THREE.BoxGeometry(0.34, 0.02, 0.22), mat('#C8CCD2'), g);
      const lid = mesh(new THREE.BoxGeometry(0.34, 0.22, 0.02), mat('#C8CCD2'), g, 0, 0.1, 0.11); lid.rotation.x = 0.35;
      mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.005, 16), mat('#D4AF5A'), lid, 0, 0, 0.012, 1, 1, 1, false).rotation.x = Math.PI / 2;
    } else if (p.prop === 'papers') {
      const g = new THREE.Group(); g.position.set(-0.36, 0.34, 0.12); g.rotation.set(-0.3, 0.3, 0.2); body.add(g);
      for (let i = 0; i < 4; i++) mesh(new THREE.BoxGeometry(0.2, 0.26, 0.006), mat(i % 2 ? '#FFFFFF' : '#F4F1EA'), g, i * 0.012, i * 0.01, i * 0.008, 1, 1, 1, i === 0);
    } else if (p.prop === 'tablet') {
      const g = new THREE.Group(); g.position.set(-0.36, 0.34, 0.12); g.rotation.set(-0.4, 0.25, 0.1); body.add(g);
      mesh(new THREE.BoxGeometry(0.2, 0.26, 0.025), mat('#3A3F4A'), g);
      mesh(new THREE.BoxGeometry(0.17, 0.22, 0.01), mat('#8FC4F0'), g, 0, 0, 0.014, 1, 1, 1, false);
    } else if (p.prop === 'teacup') {
      const g = new THREE.Group(); g.position.set(-0.36, 0.33, 0.14); body.add(g);
      mesh(new THREE.CylinderGeometry(0.065, 0.05, 0.08, 20), mat('#FFFFFF'), g);
      mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.01, 20), mat('#C98A54'), g, 0, 0.036, 0, 1, 1, 1, false);
      const h = mesh(new THREE.TorusGeometry(0.03, 0.01, 6, 16), mat('#FFFFFF'), g, -0.07, 0, 0); h.rotation.y = Math.PI / 2;
      mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.012, 24), mat('#F6C1D1'), g, 0, -0.045, 0);
    }
    // ---- v527 誇張服裝配件（頭大身體小：配件放大、做在看得到的地方）----
    if (fit.bigTie) { // 放大領帶：從下巴垂到肚子
      const c = fit.bigTie;
      mesh(sph(0.07, 16, 12), mat(c, 0.4), body, 0, 0.63, 0.215, 1.3, 1, 0.8);
      const sh = new THREE.Shape(); sh.moveTo(-0.055, 0); sh.lineTo(0.055, 0); sh.lineTo(0.11, -0.3); sh.lineTo(0, -0.38); sh.lineTo(-0.11, -0.3); sh.lineTo(-0.055, 0);
      const tg = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012 }), mat(c, 0.4), body, 0, 0.6, 0.225); tg.rotation.x = -0.18;
      if (fit.tieStripe2) for (let k = 0; k < 3; k++) { const st = mesh(new THREE.BoxGeometry(0.2, 0.025, 0.01), mat(fit.tieStripe2, 0.4), body, 0, 0.53 - k * 0.08, 0.26 + k * 0.014, 1, 1, 1, false); st.rotation.set(-0.18, 0, 0.5); st.scale.x = 0.9 - k * 0.1 }
    }
    if (fit.bigScarf) { // 蓬蓬大領巾：結往兩側翻出
      const c = fit.bigScarf, c2 = fit.bigScarf2 || c;
      const r = mesh(new THREE.TorusGeometry(0.19, 0.065, 10, 32), mat(c, 0.6), body, 0, 0.575, 0.0); r.rotation.x = Math.PI / 2;
      mesh(sph(0.11, 16, 12), mat(c2, 0.55), body, 0.06, 0.43, 0.26);
      for (const s of [-1, 1]) { const t = mesh(new THREE.ConeGeometry(0.15, 0.38, 4), mat(s > 0 ? c : c2, 0.55), body, 0.06 + s * 0.2, 0.37, 0.26); t.rotation.z = s * 2.2; t.scale.z = 0.45 }
    }
    if (fit.epaulet) for (const s of [-1, 1]) { // 金色大肩章
      mesh(new THREE.BoxGeometry(0.2, 0.035, 0.2), mat(fit.epaulet, 0.4), body, s * 0.22, 0.67, 0);
      for (let k = 0; k < 4; k++) mesh(new THREE.BoxGeometry(0.02, 0.04, 0.2), GLD(), body, s * (0.15 + k * 0.045), 0.69, 0, 1, 1, 1, false);
      for (let k = 0; k < 5; k++) mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.09, 6), GLD(), body, s * 0.32, 0.62, -0.08 + k * 0.04, 1, 1, 1, false);
    }
    if (fit.bigBag) { // 大公事包／機長包（提在左手外側）
      const g = new THREE.Group(); g.position.set(-0.5, 0.26, 0.06); g.rotation.y = 0.3; body.add(g);
      mesh(new THREE.BoxGeometry(0.46, 0.34, 0.16), mat(fit.bigBag, 0.45), g);
      mesh(new THREE.BoxGeometry(0.47, 0.04, 0.17), GLD(), g, 0, 0.08, 0);
      mesh(new THREE.BoxGeometry(0.08, 0.07, 0.03), GLD(), g, 0, 0.08, 0.09);
      const hd = mesh(new THREE.TorusGeometry(0.08, 0.022, 8, 16, Math.PI), GLD(), g, 0, 0.17, 0);
    }
    if (fit.trench) { // 風衣：寬翻領、大釦子、寬腰帶＋大金扣、女款下襬張開
      const c = fit.trench;
      for (const s of [-1, 1]) { const l = mesh(new THREE.BoxGeometry(0.17, 0.3, 0.03), mat(fit.lapel || c, 0.55), body, 0.12 * s, 0.56, 0.22); l.rotation.z = 0.55 * s; l.rotation.x = -0.15 }
      for (const y of [0.52, 0.38]) for (const s of [-1, 1]) mesh(sph(0.032, 12, 10), mat(fit.trenchBtn || '#5A3A24', 0.35), body, 0.075 * s, y, 0.235, 1, 1, 0.6, false);
      const bt = mesh(new THREE.CylinderGeometry(0.255, 0.26, 0.075, 32), mat(fit.belt || '#6A4A2E', 0.45), body, 0, 0.45, 0); bt.scale.z = 0.95;
      mesh(new THREE.BoxGeometry(0.13, 0.11, 0.03), GLD(), body, 0, 0.45, 0.25);
      mesh(new THREE.BoxGeometry(0.07, 0.05, 0.035), mat(fit.belt || '#6A4A2E', 0.45), body, 0, 0.45, 0.255, 1, 1, 1, false);
      if (fit.trenchFlare) mesh(new THREE.CylinderGeometry(0.25, 0.4, 0.3, 32, 1, true), mat(c, 0.55, { side: THREE.DoubleSide }), body, 0, 0.28, 0);
    }
    if (fit.plaid) { // 大格紋圍巾：粗圈＋一條垂到側邊的長尾
      const cv = typeof document !== 'undefined' ? document.createElement('canvas') : null; let tx = null;
      if (cv) { cv.width = cv.height = 64; const q = cv.getContext('2d'); q.fillStyle = fit.plaid[0]; q.fillRect(0, 0, 64, 64); q.fillStyle = fit.plaid[1]; for (const v of [8, 40]) { q.fillRect(v, 0, 12, 64); q.fillRect(0, v, 64, 12) } q.fillStyle = fit.plaid[2]; for (const v of [28, 58]) { q.fillRect(v, 0, 3, 64); q.fillRect(0, v, 64, 3) } tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(4, 1) }
      const pm = new THREE.MeshStandardMaterial({ map: tx, color: tx ? '#FFFFFF' : fit.plaid[0], roughness: 0.85 });
      const r = mesh(new THREE.TorusGeometry(0.22, 0.1, 12, 32), pm, body, 0, 0.64, 0.01); r.rotation.x = Math.PI / 2;
      const tl = mesh(new THREE.BoxGeometry(0.16, 0.46, 0.06), pm, body, -0.3, 0.46, 0.12); tl.rotation.z = -0.25;
      for (let k = 0; k < 6; k++) mesh(new THREE.BoxGeometry(0.02, 0.07, 0.03), mat(fit.plaid[0], 0.8), body, -0.31 + k * 0.028 - 0.06, 0.21, 0.12, 1, 1, 1, false);
    }
    if (fit.bigCup) { // 超大外帶咖啡杯（右手外側）
      const g = new THREE.Group(); g.position.set(0.72, 0.36, 0.16); g.rotation.z = -0.1; g.rotation.y = -0.15; g.scale.setScalar(2.0); body.add(g);
      mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.44, 28), mat('#FFFDF8', 0.35), g);
      mesh(new THREE.CylinderGeometry(0.168, 0.15, 0.2, 28), mat(fit.bigCup, 0.6), g, 0, 0.02, 0);
      if (fit.cupLogo && THREE.TextureLoader) { const lt = new THREE.TextureLoader().load(fit.cupLogo); lt.colorSpace = THREE.SRGBColorSpace; lt.anisotropy = 4; const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.171, 0.153, 0.19, 28, 1, true, -0.8, 1.6), new THREE.MeshStandardMaterial({ map: lt, transparent: true, roughness: 0.4, metalness: 0.3, depthWrite: false })); lg.position.y = 0.02; g.add(lg); }
      mesh(new THREE.TorusGeometry(0.166, 0.012, 6, 28), GLD(), g, 0, 0.1, 0).rotation.x = Math.PI / 2;
      mesh(new THREE.CylinderGeometry(0.185, 0.18, 0.05, 28), mat('#5A3A24', 0.4), g, 0, 0.245, 0);
      mesh(new THREE.SphereGeometry(0.15, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#5A3A24', 0.4), g, 0, 0.27, 0).scale.y = 0.35;
    }
    if (fit.boat) { // 腰掛小龍舟：比身體寬、龍頭龍尾翹高、兩條金色背帶
      const B = fit.boat, hull = mat(B.hull, 0.35), gd = GLD(); const BG = new THREE.Group(); BG.position.y = -0.31; BG.scale.setScalar(1.25); body.add(BG);
      const sh = new THREE.Shape(); sh.absellipse(0, 0, 0.72, 0.42, 0, Math.PI * 2); const ho = new THREE.Path(); ho.absellipse(0, 0, 0.34, 0.28, 0, Math.PI * 2, true); sh.holes.push(ho);
      const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, curveSegments: 40 }); eg.rotateX(-Math.PI / 2);
      mesh(eg, hull, BG, 0, 0.26, 0);
      const rim = mesh(new THREE.TorusGeometry(1, 0.025, 8, 64), gd, BG, 0, 0.45, 0); rim.rotation.x = Math.PI / 2; rim.scale.set(0.74, 0.44, 1);
      const cv = typeof document !== 'undefined' ? document.createElement('canvas') : null;
      if (cv) { cv.width = 512; cv.height = 96; const q = cv.getContext('2d'); q.fillStyle = B.hull; q.fillRect(0, 0, 512, 96); for (let r = 0; r < 4; r++) for (let i = -1; i < 34; i++) { const x = i * 16 + (r % 2) * 8, y = 14 + r * 22; q.fillStyle = r % 2 ? B.scale : (B.scale2 || '#FFE9A8'); q.beginPath(); q.arc(x, y, 11, 0, Math.PI); q.fill(); q.strokeStyle = B.hull; q.lineWidth = 2.5; q.beginPath(); q.arc(x, y, 11, 0, Math.PI); q.stroke() } q.fillStyle = '#E2B65A'; q.fillRect(0, 0, 512, 6); q.fillRect(0, 90, 512, 6); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(3, 1); const band = mesh(new THREE.CylinderGeometry(1, 1, 0.2, 64, 1, true), new THREE.MeshStandardMaterial({ map: t, roughness: 0.4, side: THREE.DoubleSide }), BG, 0, 0.35, 0); band.scale.set(0.76, 1, 0.46) }
      for (let k = 0; k < 16; k++) { const a = Math.PI * 0.62 + k / 15 * Math.PI * 0.76; const fin = mesh(new THREE.ConeGeometry(0.035, 0.11, 4), k % 2 ? GLD() : mat(B.horn || '#E8323E', 0.4), BG, Math.cos(a) * 0.74, 0.5, Math.sin(a) * 0.44, 1, 1, 1, false); fin.scale.z = 0.4 }
      const hd = new THREE.Group(); hd.position.set(0.74, 0.38, 0.06); hd.scale.setScalar(1.6); hd.rotation.y = -0.35; BG.add(hd);
      const nk = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.12, 0.2, 0), new THREE.Vector3(0.1, 0.42, 0)];
      mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(nk), 12, 0.08, 12), gd, hd);
      mesh(sph(0.17, 22, 16), gd, hd, 0.17, 0.5, 0, 1.3, 0.95, 0.9);
      mesh(sph(0.1, 16, 12), gd, hd, 0.36, 0.46, 0, 1.2, 0.8, 0.9);
      for (const sz of [-1, 1]) { mesh(sph(0.055, 12, 10), mat('#FFFFFF', 0.2), hd, 0.26, 0.58, sz * 0.1); mesh(sph(0.03, 10, 8), mat('#2A2030', 0.2), hd, 0.29, 0.58, sz * 0.12); const hn = mesh(new THREE.CapsuleGeometry(0.03, 0.2, 4, 8), mat(B.horn || '#E8323E', 0.4), hd, 0.1, 0.72, sz * 0.08); hn.rotation.z = 0.6; const wh = mesh(new THREE.CapsuleGeometry(0.014, 0.28, 4, 6), gd, hd, 0.45, 0.4, sz * 0.07); wh.rotation.z = -1.1 }
      const mane = mesh(new THREE.ConeGeometry(0.08, 0.22, 4), mat(B.horn || '#E8323E', 0.4), hd, -0.02, 0.58, 0); mane.rotation.z = 0.9;
      const tl = [new THREE.Vector3(-0.7, 0.4, 0), new THREE.Vector3(-0.88, 0.62, 0), new THREE.Vector3(-0.8, 0.86, 0), new THREE.Vector3(-0.64, 0.84, 0)];
      mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tl), 16, 0.06, 10), gd, BG);
      mesh(new THREE.ConeGeometry(0.1, 0.18, 4), mat(B.horn || '#E8323E', 0.4), BG, -0.62, 0.86, 0).rotation.z = -1.2;
      for (const s of [-1, 1]) { const st = mesh(new THREE.BoxGeometry(0.045, 0.42, 0.02), gd, body, s * 0.13, 0.55, 0.2); st.rotation.z = s * 0.12 }
    }
    if (fit.headband) { // 紅布條綁頭：額頭一圈＋兩條飄帶
      const hb = mesh(new THREE.TorusGeometry(0.7, 0.05, 8, 48), mat(fit.headband, 0.5), head, 0, 0.32, 0); hb.rotation.x = Math.PI / 2 - 0.12; hb.scale.set(1.06, 1, 1.02);
      for (const k of [0, 1]) { const t = mesh(new THREE.BoxGeometry(0.1, 0.42, 0.02), mat(fit.headband, 0.5), head, 0.32 + k * 0.1, 0.12 - k * 0.05, -0.68); t.rotation.set(0.3, 0.3, 0.9 + k * 0.3) }
    }
    if (fit.paddle && !p.prop) { // 比人還高的槳：左手握住，槳葉朝左上方伸出（不碰頭、不碰龍頭）
      const g = new THREE.Group(); g.position.set(-0.34, 0.36, 0.2); g.rotation.set(0, 0, Math.PI + 0.62); body.add(g);
      mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.7, 12), GLD(), g, 0, -0.35, 0);
      mesh(new THREE.BoxGeometry(0.2, 0.05, 0.05), GLD(), g, 0, 0.5, 0);
      const bl = new THREE.Shape(); bl.moveTo(-0.13, 0); bl.quadraticCurveTo(-0.15, -0.35, 0, -0.5); bl.quadraticCurveTo(0.15, -0.35, 0.13, 0); bl.lineTo(-0.13, 0);
      mesh(new THREE.ExtrudeGeometry(bl, { depth: 0.03, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015 }), mat(fit.paddle, 0.4), g, 0, -1.15, -0.015);
      mesh(new THREE.TorusGeometry(0.035, 0.015, 6, 12), GLD(), g, 0, -1.15, 0).rotation.x = Math.PI / 2;
      mesh(new THREE.TorusGeometry(0.05, 0.02, 6, 14), GLD(), g, 0, 0, 0).rotation.x = Math.PI / 2;
    }
    if (fit.drum && !p.prop) { // 大鼓（左手外側），鼓棒直接插在鼓邊
      const g = new THREE.Group(); g.position.set(-0.5, 0.42, 0.12); g.rotation.set(0.35, 0, 0.25); body.add(g);
      mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.3, 32), mat(fit.drum, 0.35), g);
      for (const y of [0.15, -0.15]) { mesh(new THREE.CylinderGeometry(0.255, 0.255, 0.012, 32), mat('#FFF0D8', 0.6), g, 0, y, 0); mesh(new THREE.TorusGeometry(0.27, 0.025, 8, 32), GLD(), g, 0, y, 0).rotation.x = Math.PI / 2 }
      for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; mesh(sph(0.022, 8, 6), GLD(), g, Math.cos(a) * 0.272, 0.1, Math.sin(a) * 0.272, 1, 1, 1, false) }
      for (const s of [-1, 1]) { const st = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.6, 8), GLD(), g, s * 0.12, 0.38, 0.05); st.rotation.z = s * 0.35; mesh(sph(0.055, 12, 10), mat('#E8323E', 0.4), g, s * 0.22, 0.66, 0.05) }
    }
    // ---- v527 第2批：董事長、邱比特、魔法學院、舞獅 ----
    if (fit.goldTrim) { // 董事長：明顯的金邊（翻領滾邊、下襬、袖口、三顆金釦）
      const gm = mat('#E2B65A', 0.25, { metalness: 0.6 });
      for (const s2 of [-1, 1]) { const a = new THREE.Vector3(0.035 * s2, 0.64, 0.205), b = new THREE.Vector3(0.11 * s2, 0.5, 0.235), c = new THREE.Vector3(0.02 * s2, 0.38, 0.25); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, b, c]), 16, 0.024, 8), gm, body, 0, 0, 0, 1, 1, 1, false) }
      const hem = mesh(new THREE.TorusGeometry(fit.goldHemR || 0.245, 0.03, 8, 48), gm, body, 0, fit.goldHemY || 0.3, 0); hem.rotation.x = Math.PI / 2;
      for (const y of [0.47, 0.41, 0.35]) mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.025, 20), gm, body, 0, y, 0.25, 1, 1, 1, false).rotation.x = Math.PI / 2;
      for (const [arm, s2] of [[armL, -1], [armR, 1]]) { if (!arm) continue; const cf = mesh(new THREE.TorusGeometry(0.074, 0.022, 8, 24), gm, arm, 0.12 * s2, -0.155, 0, 1, 1, 1, false); cf.rotation.x = Math.PI / 2; cf.rotation.y = 0.5 * s2 }
      const pk = mesh(new THREE.BoxGeometry(0.1, 0.012, 0.02), gm, body, -0.13, 0.52, 0.225, 1, 1, 1, false); pk.rotation.z = -0.1;
    }
    if (fit.magicMist) { // 魔法學院：身邊繞著飄的光點與兩條半透明魔法煙霧帶
      const cols = ['#9AD8FF', '#FFE07A', '#D8A8FF', '#A8FFE0'];
      const motes = []; for (let k = 0; k < 16; k++) { const m = mesh(sph(0.028 + (k % 3) * 0.01, 10, 8), new THREE.MeshStandardMaterial({ color: cols[k % 4], emissive: cols[k % 4], emissiveIntensity: 0.9, roughness: 0.4 }), body, 0, 0, 0, 1, 1, 1, false); motes.push(m) }
      const rib = []; for (let k = 0; k < 2; k++) { const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, a = u * Math.PI * 3.2 + k * Math.PI; pts.push(new THREE.Vector3(Math.cos(a) * (0.55 + 0.08 * Math.sin(u * 9)), 0.1 + u * 1.3, Math.sin(a) * (0.55 + 0.08 * Math.sin(u * 9)))) } const r = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 0.035, 8), new THREE.MeshStandardMaterial({ color: k ? '#C8A8FF' : '#9AE8FF', emissive: k ? '#8A6AE8' : '#4AB8E8', emissiveIntensity: 0.35, transparent: true, opacity: 0.5, depthWrite: false, roughness: 0.6 }), body, 0, 0, 0, 1, 1, 1, false); r.castShadow = false; rib.push(r) }
      fx.push(t => { motes.forEach((m, k) => { const u = ((t / 5200 + k / 16) % 1), a = u * Math.PI * 4 + k; m.position.set(Math.cos(a) * (0.5 + 0.12 * Math.sin(k)), 0.15 + u * 1.5, Math.sin(a) * (0.5 + 0.12 * Math.sin(k))); m.scale.setScalar(Math.sin(u * Math.PI) * (0.7 + 0.5 * Math.abs(Math.sin(t / 250 + k)))) }); rib.forEach((r, k) => { r.rotation.y = t / (k ? -2600 : 2200); r.material.opacity = 0.42 + 0.12 * Math.sin(t / 700 + k * 2) }) });
    }
    if (fit.petals) { // 東京羽織：身邊飄落的櫻花瓣
      const pts = []; const shp = new THREE.Shape(); shp.moveTo(0, -0.05); shp.quadraticCurveTo(0.05, -0.01, 0.03, 0.04); shp.lineTo(0, 0.025); shp.lineTo(-0.03, 0.04); shp.quadraticCurveTo(-0.05, -0.01, 0, -0.05); const pgeo = new THREE.ShapeGeometry(shp, 6);
      for (let k = 0; k < 14; k++) { const m = mesh(pgeo, mat(k % 3 ? '#FFC0D4' : '#FFE4EC', 0.6, { side: THREE.DoubleSide }), body, 0, 0, 0, 1.3, 1.3, 1.3, false); m.castShadow = false; pts.push(m) }
      fx.push(t => pts.forEach((m, k) => { const u = ((t / 6000 + k / 14) % 1), a = k * 2.4 + t / 3000; const r = 0.55 + (k % 4) * 0.08; m.position.set(Math.cos(a) * r, 1.9 - u * 1.85, Math.sin(a) * r * 0.8); m.rotation.set(t / 500 + k, t / 700 + k * 2, t / 900); m.visible = u < 0.97 }));
    }
    if (fit.fireworks) { // 浴衣：身旁一直綻放的小煙火（右上與左上輪流，不碰頭、扇子）
      const spots = [[1.1, 1.75, -0.35], [-1.1, 2.05, -0.35]]; const grp2w = (gp, d) => gp.localToWorld(d.clone().multiplyScalar(2)); const COLS = [['#FF6A8A', '#FFD24A'], ['#5AC8FF', '#FFFFFF'], ['#B07AE8', '#FFB0E0'], ['#7AE07A', '#FFE07A']];
      const sets = spots.map(([x, y, z], si) => { const grp = new THREE.Group(); grp.position.set(x, y, z); body.add(grp); const rk = mesh(sph(0.035, 8, 6), new THREE.MeshStandardMaterial({ color: '#FFF2C8', emissive: '#FFD27A', emissiveIntensity: 1 }), grp, 0, 0, 0, 1, 1, 1, false); const ps = []; for (let k = 0; k < 30; k++) { const m = new THREE.MeshStandardMaterial({ color: '#FFFFFF', emissive: '#FFFFFF', emissiveIntensity: 1, transparent: true, depthWrite: false }); const pm = mesh(new THREE.CapsuleGeometry(0.03, 0.09, 3, 6), m, grp, 0, 0, 0, 1, 1, 1, false); pm.castShadow = false; const a = k / 30 * Math.PI * 2, b = (k % 3 - 1) * 0.5; ps.push([pm, new THREE.Vector3(Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b) * 0.6)]) } return { grp, rk, ps, y, si } });
      fx.push(t => sets.forEach(S2 => { const per = 2600, tt = t + S2.si * per / 2, cyc = Math.floor(tt / per), u = (tt % per) / per; const col = COLS[(cyc + S2.si) % 4];
        if (u < 0.28) { const v = u / 0.28; S2.rk.visible = true; S2.rk.position.set(0, -0.9 + v * 0.9, 0); S2.ps.forEach(([pm]) => pm.visible = false) }
        else { S2.rk.visible = false; const v = (u - 0.28) / 0.72, r = 0.5 * (1 - Math.pow(1 - v, 3)); S2.ps.forEach(([pm, d], k) => { pm.visible = v < 0.98; pm.position.copy(d).multiplyScalar(r); pm.position.y -= v * v * 0.15; pm.lookAt(grp2w(S2.grp, d)); pm.rotateX(Math.PI / 2); const c = col[k % 2]; pm.material.color.set(c); pm.material.emissive.set(c); pm.material.opacity = 1 - v; pm.scale.setScalar(1.2 - v * 0.6) }) } }));
    }
    if (fit.snowfall) { // 冬季：身邊慢慢飄下的雪花，夾著幾朵金色梅花
      const fl = []; const sf = new THREE.Shape(); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, r = k % 2 ? 0.02 : 0.06; sf[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r) } const sg = new THREE.ShapeGeometry(sf);
      for (let k = 0; k < 16; k++) { let m; if (k % 4 === 0) { m = new THREE.Group(); body.add(m); for (let j = 0; j < 5; j++) { const a = j / 5 * Math.PI * 2; mesh(sph(0.03, 8, 6), mat('#E2B65A', 0.3, { metalness: 0.5 }), m, Math.cos(a) * 0.035, Math.sin(a) * 0.035, 0, 1, 1, 0.4, false) } mesh(sph(0.018, 6, 5), mat('#C8323E', 0.5), m, 0, 0, 0.01, 1, 1, 1, false) } else { m = mesh(sg, mat('#FFFFFF', 0.5, { side: THREE.DoubleSide }), body, 0, 0, 0, 1.7, 1.7, 1.7, false); m.castShadow = false } fl.push(m) }
      fx.push(t => fl.forEach((m, k) => { const u = ((t / 7000 + k / 16) % 1), a = k * 2.1 + t / 4000, r = 0.6 + (k % 4) * 0.09; m.position.set(Math.cos(a) * r + Math.sin(t / 800 + k) * 0.05, 1.95 - u * 1.9, Math.sin(a) * r * 0.8); m.rotation.set(t / 900 + k, t / 1100 + k, t / 1300); m.visible = u < 0.97 }));
    }
    if (fit.ruyi && !p.prop) { // 財神：比人還高的金如意（右手外側直拿），頭是雲朵形，下面垂紅流蘇
      const g = new THREE.Group(); g.position.set(0.62, 0.05, 0.16); g.rotation.z = -0.08; body.add(g); const G = GLD();
      mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.04, 0.5, 0), new THREE.Vector3(-0.02, 1.0, 0), new THREE.Vector3(0.05, 1.35, 0)]), 30, 0.04, 10), G, g);
      const hd = new THREE.Group(); hd.position.set(0.05, 1.45, 0); g.add(hd);
      for (const [x, y, r] of [[0, 0.06, 0.14], [-0.14, -0.02, 0.1], [0.14, -0.02, 0.1], [0, -0.1, 0.08]]) mesh(sph(r, 18, 14), G, hd, x, y, 0, 1, 1, 0.55);
      mesh(sph(0.06, 12, 10), mat('#2EA86A', 0.2, { clearcoat: 1 }), hd, 0, 0.04, 0.08);
      mesh(sph(0.05, 12, 10), mat('#D2393F', 0.3, { clearcoat: 1 }), g, 0.04, 0.5, 0.04);
      for (let k = 0; k < 5; k++) mesh(new THREE.CylinderGeometry(0.012, 0.008, 0.28, 5), mat(fit.ruyiTassel || '#D2393F', 0.5), g, -0.03 + k * 0.015, -0.12, 0.02);
      mesh(sph(0.05, 10, 8), G, g, 0, 0.02, 0);
    }
    if (fit.ingot && !p.prop) { // 財神：左手捧一顆大金元寶
      const g = new THREE.Group(); g.position.set(-0.84, 0.4, 0.22); g.rotation.set(0.2, 0.3, 0.1); g.scale.setScalar(1.3); body.add(g); const G = mat('#F2C14E', 0.2, { metalness: 0.75 });
      const pr = [[0.0, -0.1], [0.16, -0.1], [0.24, -0.04], [0.3, 0.05], [0.27, 0.08], [0.15, 0.03], [0.0, 0.03]].map(([r, y]) => new THREE.Vector2(r, y));
      mesh(new THREE.LatheGeometry(pr, 40), G, g, 0, 0, 0, 1.25, 1, 0.75);
      mesh(sph(0.13, 24, 16), G, g, 0, 0.05, 0, 1, 0.85, 1);
      for (const s of [-1, 1]) mesh(sph(0.08, 14, 10), G, g, s * 0.3, 0.07, 0, 1, 0.6, 0.9);
    }
    if (fit.luckyBag && !p.prop) { // 財神娘娘：左手提一個大紅福袋，金色束口繩、金錢吊飾
      const g = new THREE.Group(); g.position.set(-0.86, 0.26, 0.2); g.rotation.z = 0.12; g.scale.setScalar(1.3); body.add(g); const R = mat('#D2393F', 0.55), G = GLD();
      mesh(sph(0.22, 28, 20), R, g, 0, 0, 0, 1, 1.05, 0.85);
      mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.14, 24), R, g, 0, 0.24, 0);
      for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; mesh(sph(0.04, 8, 6), R, g, Math.cos(a) * 0.1, 0.33, Math.sin(a) * 0.1) }
      mesh(new THREE.TorusGeometry(0.1, 0.018, 8, 24), G, g, 0, 0.2, 0).rotation.x = Math.PI / 2;
      mesh(new THREE.TorusGeometry(0.21, 0.014, 8, 40), G, g, 0, 0.02, 0, 1, 1, 0.85).rotation.x = Math.PI / 2;
      const cn = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.02, 24), G, g, 0, -0.02, 0.19); cn.rotation.x = Math.PI / 2; mesh(new THREE.BoxGeometry(0.04, 0.04, 0.025), R, g, 0, -0.02, 0.2, 1, 1, 1, false);
      mesh(new THREE.TorusGeometry(0.09, 0.015, 6, 20, Math.PI), G, g, 0, 0.36, 0);
    }
    if (fit.cloudTrim) { // 財神袍：胸前金色雲紋、腰間金色寬腰帶與玉珮
      const G = GLD(); const bt = mesh(new THREE.CylinderGeometry(0.26, 0.265, 0.08, 36), G, body, 0, 0.44, 0); bt.scale.z = 0.95;
      mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 24), mat('#2EA86A', 0.2, { clearcoat: 1 }), body, 0, 0.44, 0.26).rotation.x = Math.PI / 2;
      for (const [x, y] of [[-0.1, 0.56], [0.1, 0.56], [0, 0.3]]) for (const [dx, r] of [[0, 0.045], [-0.05, 0.032], [0.05, 0.032]]) { const t = mesh(new THREE.TorusGeometry(r, 0.01, 6, 16), G, body, x + dx, y, 0.245, 1, 1, 1, false) }
    }
    if (fit.bowl) { // 湯圓：腰間一個大青花瓷碗，碗裡三顆湯圓，金色碗口
      const g = new THREE.Group(); g.position.y = -0.05; g.scale.setScalar(1.15); body.add(g);
      let bm = mat('#FFFFFF', 0.25, { clearcoat: 1, side: THREE.DoubleSide });
      if (typeof document !== 'undefined') { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; const q = cv.getContext('2d'); q.fillStyle = '#FFFFFF'; q.fillRect(0, 0, 512, 128); q.strokeStyle = '#2E4E9A'; q.fillStyle = '#2E4E9A'; q.lineWidth = 5; q.beginPath(); q.moveTo(0, 18); q.lineTo(512, 18); q.moveTo(0, 110); q.lineTo(512, 110); q.stroke(); for (let i = 0; i < 8; i++) { const x = 32 + i * 64; q.beginPath(); q.arc(x, 64, 20, 0, 7); q.stroke(); for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; q.beginPath(); q.arc(x + Math.cos(a) * 10, 64 + Math.sin(a) * 10, 6, 0, 7); q.fill() } q.beginPath(); q.moveTo(x + 22, 64); q.bezierCurveTo(x + 32, 40, x + 40, 90, x + 44, 64); q.stroke() } const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = THREE.RepeatWrapping; tx.repeat.set(2, 1); bm = new THREE.MeshPhysicalMaterial({ map: tx, roughness: 0.2, clearcoat: 1, side: THREE.DoubleSide }) }
      const pr = [[0.2, 0.0], [0.42, 0.05], [0.62, 0.2], [0.7, 0.42]].map(([r, y]) => new THREE.Vector2(r, y));
      mesh(new THREE.LatheGeometry(pr, 56), bm, g, 0, 0.12, 0, 1, 1, 0.8);
      mesh(new THREE.TorusGeometry(0.7, 0.03, 8, 56), GLD(), g, 0, 0.54, 0, 1, 1, 0.8).rotation.x = Math.PI / 2;
      mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.08, 32), mat('#FFFFFF', 0.25, { clearcoat: 1 }), g, 0, 0.1, 0, 1, 1, 0.8);
      for (const [x, z, c] of [[0.42, 0.25, '#FFFDF8'], [-0.42, 0.25, '#F7A8C0'], [0.0, 0.42, '#9AD08A'], [0.24, 0.38, '#F6CE6A'], [-0.24, 0.38, '#B89AE0'], [0.55, -0.05, '#6A5A5A'], [-0.55, -0.05, '#FFFDF8']]) mesh(sph(0.12, 20, 16), mat(c, 0.35, { clearcoat: 0.6 }), g, x, 0.52, z);
      for (const s of [-1, 1]) { const st = mesh(new THREE.BoxGeometry(0.045, 0.42, 0.02), GLD(), body, s * 0.13, 0.6, 0.2); st.rotation.z = s * 0.12 }
    }
    if (fit.spoon && !p.prop) { // 湯圓：比人還高的青花瓷湯匙（右手外側直拿）
      const g = new THREE.Group(); g.position.set(0.66, 0.0, 0.16); g.rotation.z = -0.06; body.add(g); const bm = mat('#FFFFFF', 0.2, { clearcoat: 1 }), bl = mat('#2E4E9A', 0.3);
      mesh(new THREE.BoxGeometry(0.1, 1.2, 0.05), bm, g, 0, 0.6, 0); mesh(new THREE.BoxGeometry(0.03, 1.0, 0.052), bl, g, 0, 0.6, 0.001, 1, 1, 1, false);
      const bw = mesh(new THREE.SphereGeometry(0.22, 28, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#FFFFFF', 0.2, { clearcoat: 1, side: THREE.DoubleSide }), g, 0, 1.38, 0, 0.85, 1.4, 0.55); bw.rotation.x = Math.PI;
      mesh(sph(0.1, 16, 12), mat('#FFD0DC', 0.35), g, 0, 1.4, 0.05);
      mesh(new THREE.TorusGeometry(0.19, 0.012, 6, 28), GLD(), g, 0, 1.38, 0, 1, 1.4, 1).rotation.y = 0;
    }
    if (fit.pestle && !p.prop) { // 玉兔：比人還高的玉杵（右手外側直拿），金色箍
      const g = new THREE.Group(); g.position.set(0.62, 0.0, 0.16); g.rotation.z = -0.08; body.add(g); const J = mat('#8ED8B8', 0.15, { clearcoat: 1 }), G = GLD();
      mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.2, 20), J, g, 0, 0.6, 0);
      mesh(new THREE.CapsuleGeometry(0.15, 0.22, 10, 24), J, g, 0, 1.35, 0);
      for (const y of [0.25, 1.15, 1.55]) mesh(new THREE.TorusGeometry(y > 1 ? 0.15 : 0.07, 0.022, 8, 28), G, g, 0, y, 0).rotation.x = Math.PI / 2;
    }
    if (fit.mooncake && !p.prop) { // 玉兔：左手捧一個大月餅（金黃色、花邊、中間印字紋）
      const g = new THREE.Group(); g.position.set(-0.84, 0.38, 0.24); g.rotation.set(1.3, 0.3, 0.2); g.scale.setScalar(1.25); body.add(g); const M = mat('#D89A4A', 0.6);
      mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 36), M, g); for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; mesh(sph(0.045, 10, 8), M, g, Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22) }
      mesh(new THREE.TorusGeometry(0.13, 0.015, 6, 28), mat('#B87A34', 0.6), g, 0, 0.062, 0).rotation.x = Math.PI / 2;
      for (let k = 0; k < 4; k++) mesh(new THREE.BoxGeometry(0.16, 0.012, 0.025), mat('#B87A34', 0.6), g, 0, 0.065, 0, 1, 1, 1, false).rotation.y = k * Math.PI / 4;
    }
    if (fit.bunnyTail) { const t = mesh(sph(0.15, 18, 14), mat('#FFFFFF', 0.9), body, 0, 0.3, -0.3); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; mesh(sph(0.07, 10, 8), mat('#FFFFFF', 0.9), body, Math.cos(a) * 0.1, 0.3 + Math.sin(a) * 0.1, -0.36) } }
    if (fit.bellStaff && !p.prop) { // 麋鹿：比人還高的鈴鐺杖：紅綠螺旋纏繞、頂端一串金鈴
      const g = new THREE.Group(); g.position.set(0.9, 0.0, 0.16); g.rotation.z = -0.1; body.add(g); const G = mat('#F2C14E', 0.2, { metalness: 0.7 });
      mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.45, 16), mat('#FFFDF8', 0.4), g, 0, 0.72, 0);
      const sp = []; for (let i = 0; i <= 60; i++) { const u = i / 60, a = u * Math.PI * 14; sp.push(new THREE.Vector3(Math.cos(a) * 0.05, u * 1.4, Math.sin(a) * 0.05)) } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp), 200, 0.016, 6), mat('#C8323E', 0.4), g);
      const sp2 = sp.map(v => new THREE.Vector3(-v.x, v.y, -v.z)); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp2), 200, 0.016, 6), mat('#2E8A5A', 0.4), g);
      const top = new THREE.Group(); top.position.y = 1.5; g.add(top); sway.push([top, 1]);
      for (const [x, y, z, r] of [[0, 0.08, 0, 0.12], [-0.15, -0.04, 0.05, 0.1], [0.15, -0.04, 0.05, 0.1], [0, -0.06, -0.12, 0.09], [0, 0.22, 0, 0.08]]) { mesh(sph(r, 18, 14), G, top, x, y, z); mesh(new THREE.TorusGeometry(r * 0.5, r * 0.12, 6, 16), G, top, x, y - r * 0.55, z).rotation.x = Math.PI / 2; mesh(new THREE.BoxGeometry(r * 1.2, r * 0.12, r * 0.4), mat('#5A3A24', 0.5), top, x, y - r * 0.2, z + r * 0.85, 1, 1, 1, false) }
    }
    if (fit.deerBelly) { mesh(sph(0.2, 20, 14), mat('#F2E2C8', 0.85), body, 0, 0.42, 0.12, 1, 1.1, 0.6); const t = mesh(sph(0.1, 14, 10), mat('#F2E2C8', 0.85), body, 0, 0.35, -0.3) }
    if (fit.starCape) { // 星空披風：背後長披風（深藍底、會閃的星點、淡紫內裡、金色月牙扣）
      const R = 0.32, H = 0.78; let cm = mat(fit.starCape, 0.6, { side: THREE.DoubleSide });
      if (typeof document !== 'undefined') { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 512; const q = cv.getContext('2d'); const gr = q.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, fit.starCape); gr.addColorStop(1, '#3A2A7A'); q.fillStyle = gr; q.fillRect(0, 0, 512, 512); for (let k = 0; k < 160; k++) { const x = (k * 97) % 512, y = (k * 53 + (k * k) % 37) % 512, r = 1 + (k % 4); q.fillStyle = ['#FFFFFF', '#FFF2B0', '#C8F0FF', '#FFD0F0'][k % 4]; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill() } q.strokeStyle = 'rgba(255,240,180,.7)'; q.lineWidth = 2; q.beginPath(); q.moveTo(120, 150); q.lineTo(180, 120); q.lineTo(240, 170); q.lineTo(300, 140); q.moveTo(260, 320); q.lineTo(330, 300); q.lineTo(380, 360); q.stroke(); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; cm = new THREE.MeshStandardMaterial({ map: tx, emissiveMap: tx, emissive: new THREE.Color('#FFFFFF'), emissiveIntensity: 0.15, roughness: 0.55, side: THREE.DoubleSide }); fx.push(t => { cm.emissiveIntensity = 0.12 + 0.12 * (0.5 + 0.5 * Math.sin(t / 500)) }) }
      const c = mesh(new THREE.CylinderGeometry(0.2, 0.5, H, 40, 6, true, Math.PI * 0.55, Math.PI * 0.9), cm, body, 0, 0.3, -0.02); const q2 = c.geometry.attributes.position; for (let i = 0; i < q2.count; i++) { if (q2.getY(i) < H / 2 - 0.01) { const a = Math.atan2(q2.getZ(i), q2.getX(i)); q2.setY(i, q2.getY(i) + Math.sin(a * 7) * 0.02 * (H / 2 - q2.getY(i))) } } c.geometry.computeVertexNormals();
      const ln = mesh(new THREE.CylinderGeometry(0.19, 0.48, H - 0.02, 40, 1, true, Math.PI * 0.56, Math.PI * 0.88), mat('#C9B8FF', 0.6, { side: THREE.BackSide }), body, 0, 0.3, -0.01);
      const mc = new THREE.Shape(); mc.absarc(0, 0, 0.09, Math.PI * 0.25, Math.PI * 1.75, false); mc.absarc(0.045, 0, 0.07, Math.PI * 1.65, Math.PI * 0.35, true);
      mesh(new THREE.ExtrudeGeometry(mc, { depth: 0.02, bevelEnabled: false }), GLD(), body, 0, 0.62, 0.23);
      const col = mesh(new THREE.TorusGeometry(0.21, 0.045, 8, 32), cm, body, 0, 0.66, 0); col.rotation.x = Math.PI / 2;
    }
    if (fit.starLantern && !p.prop) { // 星空披風：右手提一盞大星星燈籠（金框、會亮）
      const g = new THREE.Group(); g.position.set(0.66, 0.5, 0.18); g.scale.setScalar(1.3); body.add(g); const G = GLD();
      mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 6), G, g, 0, 0.18, 0);
      const lm = new THREE.MeshStandardMaterial({ color: '#FFD24A', emissive: '#FFB82A', emissiveIntensity: 0.9, roughness: 0.3 });
      const st = mesh(new THREE.ExtrudeGeometry(STAR(0.26, 0.12), { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 }), lm, g, 0, -0.2, -0.06);
      const fr = mesh(new THREE.ExtrudeGeometry(STAR(0.3, 0.14), { depth: 0.02, bevelEnabled: false }), G, g, 0, -0.2, -0.08);
      fx.push(t => { lm.emissiveIntensity = 0.7 + 0.25 * Math.sin(t / 420); g.rotation.z = Math.sin(t / 700) * 0.08 });
    }
    if (fit.magpie && false) { // 星空披風（七夕）：肩上站一隻喜鵲
      const g = new THREE.Group(); g.position.set(-0.6, 0.62, 0.2); g.rotation.y = 0.7; g.scale.setScalar(1.6); body.add(g); sway.push([g, 0]); const K = mat('#1E1E2A', 0.4), W = mat('#FFFFFF', 0.5), BL = mat('#2E5A9A', 0.35);
      mesh(sph(0.1, 16, 12), K, g, 0, 0.1, 0, 1, 0.9, 1.4); mesh(sph(0.075, 14, 10), K, g, 0, 0.2, 0.1); mesh(sph(0.06, 12, 8), W, g, 0, 0.07, 0.05, 1.2, 1, 1.2);
      mesh(new THREE.ConeGeometry(0.025, 0.08, 8), K, g, 0, 0.2, 0.19).rotation.x = Math.PI / 2;
      for (const s of [-1, 1]) { mesh(sph(0.018, 8, 6), W, g, s * 0.05, 0.22, 0.15, 1, 1, 1, false); const w = mesh(sph(0.08, 12, 8), BL, g, s * 0.08, 0.11, -0.02, 0.35, 0.8, 1.3); }
      const tl = mesh(new THREE.BoxGeometry(0.05, 0.02, 0.28), BL, g, 0, 0.08, -0.22); tl.rotation.x = -0.3;
    }
    if (fit.aura) { // 華麗款：身邊緩緩繞著飄的閃光小星點（亮度明暗呼吸）
      const cols = Array.isArray(fit.aura) ? fit.aura : [fit.aura]; const ms = [];
      for (let k = 0; k < 14; k++) { const c = cols[k % cols.length]; const m = mesh(new THREE.OctahedronGeometry(0.03 + (k % 3) * 0.01), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.9, roughness: 0.3 }), body, 0, 0, 0, 1, 1.5, 1, false); m.castShadow = false; ms.push(m) }
      fx.push(t => ms.forEach((m, k) => { const a = t / 2600 + k / 14 * Math.PI * 2, y = 0.25 + ((k * 0.37 + t / 9000) % 1) * 1.5; m.position.set(Math.cos(a) * (0.62 + (k % 3) * 0.08), y, Math.sin(a) * (0.55 + (k % 3) * 0.08)); m.rotation.y = t / 400 + k; const v = 0.5 + 0.5 * Math.sin(t / 300 + k * 1.7); m.scale.set(0.6 + v * 0.7, (0.6 + v * 0.7) * 1.5, 0.6 + v * 0.7) }));
    }
    if (fit.sequins) { // 禮服亮片：裙身散落會閃的亮片
      const sq = []; for (let k = 0; k < 40; k++) { const a = k * 2.4, y = 0.05 + (k % 10) * 0.05; const r = 0.38 - y * 0.25 + 0.012; const m = mesh(new THREE.CircleGeometry(0.014, 6), new THREE.MeshStandardMaterial({ color: fit.sequins, emissive: fit.sequins, emissiveIntensity: 0.4, metalness: 0.6, roughness: 0.2, side: THREE.DoubleSide }), body, Math.cos(a) * r, y + 0.02, Math.sin(a) * r, 1, 1, 1, false); m.lookAt(Math.cos(a) * 2, y, Math.sin(a) * 2); sq.push(m) }
      fx.push(t => sq.forEach((m, k) => { m.material.emissiveIntensity = 0.15 + 0.9 * Math.max(0, Math.sin(t / 250 + k * 2.1)) }));
    }
    if (fit.tyRim) { // 湯圓：臉的外圈一圈彩色小湯圓（芝麻黑、抹茶綠、芋頭紫、南瓜黃、草莓粉）
      const C = ['#F7A8C0', '#9AD08A', '#B89AE0', '#F6CE6A', '#FFFFFF', '#6A5A5A']; for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; mesh(sph(0.1, 16, 12), mat(C[k % 6], 0.35, { clearcoat: 0.6 }), head, Math.cos(a) * 0.74, 0.06 + Math.sin(a) * 0.78, 0.42) }
    }
    if (fit.bunnyGarland) { // 玉兔：臉外圈一圈桂花與彩色小花、頭頂一盞小兔子燈籠
      const C = ['#F6B84A', '#F7A8C0', '#B89AE0', '#F6B84A', '#9AD8E8']; for (let k = 0; k < 14; k++) { const a = Math.PI * 0.1 + k / 13 * Math.PI * 0.8; const g = new THREE.Group(); g.position.set(Math.cos(a) * 0.74, 0.1 + Math.sin(a) * 0.78, 0.4); head.add(g); for (let j = 0; j < 4; j++) { const b = j / 4 * Math.PI * 2; mesh(sph(0.04, 8, 6), mat(C[k % 5], 0.5), g, Math.cos(b) * 0.04, Math.sin(b) * 0.04, 0, 1, 1, 0.5, false) } mesh(sph(0.022, 6, 5), mat('#FFF2C8', 0.5), g, 0, 0, 0.02, 1, 1, 1, false) }
      const lg = new THREE.Group(); lg.visible = false; lg.position.set(-0.86, 0.75, 0.2); body.add(lg); mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.3, 4), GLD(), lg, 0, 0.15, 0); const lb = mesh(sph(0.14, 20, 14), new THREE.MeshStandardMaterial({ color: '#FFE6EE', emissive: '#FFB0C8', emissiveIntensity: 0.5 }), lg, 0, -0.08, 0, 1.3, 1, 1); for (const s of [-1, 1]) mesh(new THREE.CapsuleGeometry(0.04, 0.12, 6, 10), mat('#FFE6EE', 0.5), lg, 0.1 * s, 0.06, 0, 1, 1, 0.5).rotation.z = -s * 0.3; mesh(sph(0.018, 8, 6), mat('#D2393F', 0.4), lg, 0.17, -0.06, 0.08); mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 16), GLD(), lg, 0, -0.22, 0);
    }
    if (fit.antlerDeco) { // 麋鹿角裝飾：冬青葉＋紅莓、小金鈴、一串彩色小燈泡繞在鹿角上（會輪流亮）
      const bulbs = []; const BC = ['#FF5A6A', '#FFD24A', '#5AD87A', '#5AB8FF', '#FF9AD8'];
      for (const s of [-1, 1]) { const ox = s * 0.35, oy = 0.9, oz = -0.1;
        for (let k = 0; k < 7; k++) { const u = k / 6; const x = ox + s * (0.06 + u * 0.42), y = oy + 0.05 + u * 0.8, z = oz - u * 0.08 + Math.sin(u * 9) * 0.05; const m = new THREE.MeshStandardMaterial({ color: BC[k % 5], emissive: BC[k % 5], emissiveIntensity: 0.6, roughness: 0.3 }); mesh(sph(0.035, 10, 8), m, head, x, y, z, 1, 1.3, 1, false); bulbs.push(m) }
        const hg = new THREE.Group(); hg.position.set(ox + s * 0.1, oy + 0.28, oz + 0.04); head.add(hg); for (const r of [0.6, -0.6]) { const lf = mesh(sph(0.07, 10, 8), mat('#2E7A4A', 0.4), hg, Math.sin(r) * 0.07, 0, 0, 0.5, 1, 0.25, false); lf.rotation.z = r } for (const [x, y] of [[0, -0.03], [0.03, -0.06], [-0.03, -0.06]]) mesh(sph(0.03, 8, 6), mat('#D2393F', 0.3, { clearcoat: 1 }), hg, x, y, 0.03, 1, 1, 1, false);
        const bl = mesh(sph(0.05, 12, 10), mat('#F2C14E', 0.2, { metalness: 0.7 }), head, ox + s * 0.36, oy + 0.6, oz - 0.04); mesh(new THREE.TorusGeometry(0.02, 0.006, 4, 10), GLD(), head, ox + s * 0.36, oy + 0.66, oz - 0.04, 1, 1, 1, false) }
      fx.push(t => bulbs.forEach((m, k) => { m.emissiveIntensity = ((Math.floor(t / 400) + k) % 3 === 0) ? 1.1 : 0.25 }));
    }
    if (fit.royalTex) { // 皇家：絲絨上的金色捲草刺繡紋
      if (typeof document !== 'undefined') { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 512; const q = cv.getContext('2d'); q.fillStyle = fit.royalTex; q.fillRect(0, 0, 512, 512); q.strokeStyle = '#E8C46A'; q.lineWidth = 4; q.lineCap = 'round'; for (let y = 0; y < 512; y += 128) for (let x = 0; x < 512; x += 128) { const ox = x + ((y / 128) % 2) * 64; q.beginPath(); q.moveTo(ox, y + 64); q.bezierCurveTo(ox + 30, y + 20, ox + 60, y + 100, ox + 64, y + 64); q.moveTo(ox, y + 64); q.bezierCurveTo(ox - 30, y + 20, ox - 60, y + 100, ox - 64, y + 64); q.stroke(); q.fillStyle = '#E8C46A'; q.beginPath(); q.arc(ox, y + 64, 7, 0, 7); q.fill(); q.beginPath(); q.moveTo(ox, y + 40); q.lineTo(ox + 8, y + 54); q.lineTo(ox - 8, y + 54); q.fill() } q.fillRect(0, 488, 512, 24); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = THREE.RepeatWrapping; tx.repeat.set(3, 1); fit.__royalM = new THREE.MeshPhysicalMaterial({ map: tx, roughness: 0.45, sheen: 1, sheenColor: new THREE.Color('#FF8A9A'), side: THREE.DoubleSide }) }
    }
    if (fit.frogging) { // 皇家男款：白金禮服外套上的金色橫排盤扣、金肩章流蘇、斜掛酒紅綬帶與Logo勳章
      const G = GLD(); for (let k = 0; k < 4; k++) { const y = 0.58 - k * 0.07; mesh(new THREE.CapsuleGeometry(0.012, 0.18, 4, 8), G, body, 0, y, 0.245, 1, 1, 1, false).rotation.z = Math.PI / 2; for (const s of [-1, 1]) mesh(sph(0.02, 8, 6), G, body, s * 0.1, y, 0.24, 1, 1, 1, false) }
      for (const s of [-1, 1]) { mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.04, 24), G, body, s * 0.22, 0.68, 0); for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI - Math.PI / 2; mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.1, 4), G, body, s * 0.22 + Math.sin(a) * 0.09 * s, 0.62, Math.cos(a) * 0.09) } }
      const sa = mesh(new THREE.BoxGeometry(0.09, 0.62, 0.02), mat('#8E1F2E', 0.4, { sheen: 1 }), body, 0.02, 0.48, 0.25); sa.rotation.z = 0.62;
    }
    if (fit.laurel) { // 皇家女款：金色月桂葉髮飾（兩側往後環繞），正中一顆鑲Logo的紅寶石
      const G = mat('#E8C46A', 0.25, { metalness: 0.65, side: THREE.DoubleSide });
      for (const s of [-1, 1]) for (let k = 0; k < 9; k++) { const a = Math.PI / 2 - s * (0.15 + k * 0.16); const x = Math.cos(a) * 0.68, z = Math.sin(a) * 0.62; const ls = new THREE.Shape(); ls.moveTo(0, 0); ls.quadraticCurveTo(0.05, 0.06, 0, 0.16); ls.quadraticCurveTo(-0.05, 0.06, 0, 0); const l = mesh(new THREE.ShapeGeometry(ls, 8), G, head, x, 0.5 + k * 0.012, z, 1, 1, 1, false); l.rotation.set(-0.3, a - Math.PI / 2, s * 0.9) }
      const gm = mesh(new THREE.OctahedronGeometry(0.09), mat('#C8282E', 0.05, { clearcoat: 1, emissive: new THREE.Color('#8E1F2E'), emissiveIntensity: 0.3 }), head, 0, 0.6, 0.66, 1, 1.2, 0.6); mesh(new THREE.TorusGeometry(0.1, 0.02, 6, 24), GLD(), head, 0, 0.6, 0.64, 1, 1.2, 1, false);
    }
    if (fit.ballGown) { // 皇家女款：大蓬裙（金色捲草刺繡、金色下襬寬邊）
      const m = fit.__royalM || mat(fit.ballGown, 0.45, { sheen: 1 }); const sk = mesh(new THREE.CylinderGeometry(0.24, 0.56, 0.42, 48, 1, true), m, body, 0, 0.21, 0); mesh(new THREE.CircleGeometry(0.56, 48), m, body, 0, 0.0, 0).rotation.x = Math.PI / 2;
      const hm = mesh(new THREE.TorusGeometry(0.56, 0.03, 8, 56), GLD(), body, 0, 0.01, 0); hm.rotation.x = Math.PI / 2; const hm2 = mesh(new THREE.TorusGeometry(0.245, 0.02, 8, 40), GLD(), body, 0, 0.42, 0); hm2.rotation.x = Math.PI / 2;
    }
    if (fit.aiguillette) { // 遊艇男款：右肩垂下的金色繩飾（兩圈），胸前船錨勳章
      const G = GLD(); for (const [d, y2] of [[0.0, 0.42], [0.04, 0.36]]) { const pts = [new THREE.Vector3(0.24, 0.68, 0.05), new THREE.Vector3(0.24 - d, y2 + 0.08, 0.2), new THREE.Vector3(0.12, y2, 0.25), new THREE.Vector3(0.05, 0.6, 0.24)]; mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, 0.014, 6), G, body) } mesh(new THREE.ConeGeometry(0.02, 0.06, 8), G, body, 0.12, 0.34, 0.25, 1, 1, 1, false).rotation.x = Math.PI;
      const an = new THREE.Group(); an.position.set(-0.12, 0.52, 0.25); body.add(an); mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.015, 24), G, an).rotation.x = Math.PI / 2; mesh(new THREE.BoxGeometry(0.012, 0.07, 0.01), mat('#1F2E5C', 0.4), an, 0, 0, 0.01, 1, 1, 1, false); mesh(new THREE.TorusGeometry(0.025, 0.006, 4, 12, Math.PI), mat('#1F2E5C', 0.4), an, 0, -0.02, 0.01, 1, 1, 1, false).rotation.z = Math.PI;
    }
    if (fit.bigCoin && !p.prop) { // 財神爺：右手外側舉一枚超大金錢（圓形方孔、刻字邊），比臉小、不碰頭
      const g = new THREE.Group(); g.position.set(0.9, 0.62, 0.18); g.rotation.set(0, -0.45, 0.12); body.add(g); const G = mat('#F2C14E', 0.2, { metalness: 0.8 });
      const sh = new THREE.Shape(); sh.absarc(0, 0, 0.32, 0, Math.PI * 2); const ho = new THREE.Path(); ho.moveTo(-0.08, -0.08); ho.lineTo(0.08, -0.08); ho.lineTo(0.08, 0.08); ho.lineTo(-0.08, 0.08); ho.lineTo(-0.08, -0.08); sh.holes.push(ho);
      mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, curveSegments: 40 }), G, g, 0, 0, -0.025);
      mesh(new THREE.TorusGeometry(0.3, 0.018, 8, 48), mat('#D8A030', 0.25, { metalness: 0.8 }), g, 0, 0, 0.05); mesh(new THREE.TorusGeometry(0.15, 0.012, 6, 32), mat('#D8A030', 0.25, { metalness: 0.8 }), g, 0, 0, 0.05);
      for (const [x, y] of [[0, 0.21], [0, -0.21], [0.21, 0], [-0.21, 0]]) mesh(new THREE.BoxGeometry(0.06, 0.06, 0.02), mat('#B87A1E', 0.3, { metalness: 0.7 }), g, x, y, 0.055, 1, 1, 1, false);
      mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.4, 10), mat('#D2393F', 0.4), g, 0, -0.5, 0); for (let k = 0; k < 5; k++) mesh(new THREE.CylinderGeometry(0.012, 0.008, 0.22, 5), mat('#D2393F', 0.5), g, -0.03 + k * 0.015, -0.78, 0.0);
      fx.push(t => { g.rotation.y = -0.45 + Math.sin(t / 900) * 0.25 });
    }
    if (fit.fortuneScroll && !p.prop) { // 財神娘娘：右手外側一幅打開的紅色長卷軸，金字「招財進寶」
      const g = new THREE.Group(); g.position.set(0.9, 0.55, 0.2); g.rotation.set(0, -0.4, 0.05); body.add(g); const G = GLD();
      if (typeof document !== 'undefined') { const cv = document.createElement('canvas'); cv.width = 160; cv.height = 512; const q = cv.getContext('2d'); q.fillStyle = '#C8282E'; q.fillRect(0, 0, 160, 512); q.strokeStyle = '#E8C46A'; q.lineWidth = 6; q.strokeRect(10, 10, 140, 492); q.fillStyle = '#F6D27A'; q.font = '900 92px WYRound,"Noto Serif CJK TC",serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; ['招', '財', '進', '寶'].forEach((c, k) => q.fillText(c, 80, 70 + k * 118)); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; mesh(new THREE.PlaneGeometry(0.3, 0.96), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.5, side: THREE.DoubleSide }), g, 0, 0, 0) }
      for (const y of [0.5, -0.5]) { mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.38, 12), G, g, 0, y, -0.01).rotation.z = Math.PI / 2; for (const s of [-1, 1]) mesh(sph(0.035, 10, 8), G, g, 0.2 * s, y, -0.01) }
      fx.push(t => { g.rotation.z = 0.05 + Math.sin(t / 1100) * 0.05 });
    }
    if (fit.soupSpoon && !p.prop) { // 湯圓：右手外側一支超大傳統白瓷湯匙（橢圓深匙、平底、短而厚的匙柄往上翹、藍色細邊與小花），匙裡一顆粉紅湯圓
      const g = new THREE.Group(); g.position.set(1.0, 0.55, 0.22); g.rotation.set(0.15, -0.5, -0.35); g.scale.setScalar(1.6); body.add(g);
      const W = new THREE.MeshPhysicalMaterial({ color: '#FFFFFF', roughness: 0.12, clearcoat: 1, side: THREE.DoubleSide }), B = mat('#2E5AA8', 0.3);
      const pr = [[0, 0], [0.09, 0], [0.12, 0.01], [0.15, 0.04], [0.17, 0.08], [0.175, 0.1]].map(([r, y]) => new THREE.Vector2(r, y));
      const bw = mesh(new THREE.LatheGeometry(pr, 40), W, g, 0, 0, 0, 1, 1, 1.35);
      const rim = mesh(new THREE.TorusGeometry(0.175, 0.008, 6, 40), B, g, 0, 0.1, 0, 1, 1.35, 1); rim.rotation.x = Math.PI / 2;
      const hs = new THREE.Shape(); hs.moveTo(-0.055, 0); hs.lineTo(-0.045, 0.3); hs.quadraticCurveTo(0, 0.34, 0.045, 0.3); hs.lineTo(0.055, 0); hs.lineTo(-0.055, 0);
      const hd = new THREE.Group(); hd.position.set(0, 0.06, -0.2); hd.rotation.x = -1.05; g.add(hd);
      mesh(new THREE.ExtrudeGeometry(hs, { depth: 0.025, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, curveSegments: 12 }), W, hd, 0, 0, -0.012);
      mesh(new THREE.BoxGeometry(0.012, 0.22, 0.004), B, hd, 0, 0.15, 0.027, 1, 1, 1, false);
      for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; mesh(sph(0.012, 8, 6), B, hd, Math.cos(a) * 0.014, 0.27 + Math.sin(a) * 0.014, 0.028, 1, 1, 0.4, false) }
      mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.012, 32), W, g, 0, -0.004, 0, 1, 1, 1.3);
      mesh(sph(0.075, 20, 16), mat('#F7A8C0', 0.3, { clearcoat: 0.6 }), g, 0, 0.07, 0.02);
    }
    if (fit.rabbitLantern && !p.prop) { // 玉兔：右手外側提一盞大兔子燈籠（白身、粉紅耳朵、紅眼睛、會亮）
      const g = new THREE.Group(); g.position.set(0.9, 0.0, 0.18); body.add(g); const G = GLD();
      mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.3, 10), mat('#8ED8B8', 0.3), g, 0, 0.65, 0); const arm = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 8), mat('#8ED8B8', 0.3), g, 0.12, 1.28, 0); arm.rotation.z = Math.PI / 2;
      const lg = new THREE.Group(); lg.position.set(0.27, 1.0, 0); g.add(lg); sway.push([lg, 0.6]); mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.25, 4), G, lg, 0, 0.16, 0);
      const LM = new THREE.MeshStandardMaterial({ color: '#FFF6F8', emissive: '#FFC8D8', emissiveIntensity: 0.5, roughness: 0.5 }); mesh(sph(0.2, 24, 18), LM, lg, 0, -0.08, 0, 1.35, 1, 1);
      mesh(sph(0.11, 18, 14), LM, lg, 0.2, 0.0, 0.03); for (const s of [-1, 1]) { const e = mesh(new THREE.CapsuleGeometry(0.035, 0.18, 6, 10), LM, lg, 0.18 + s * 0.04, 0.17, 0.0); e.rotation.z = -0.2 + s * 0.15; mesh(new THREE.CapsuleGeometry(0.018, 0.13, 4, 8), mat('#F7A8C0', 0.5), lg, 0.18 + s * 0.04, 0.17, 0.025).rotation.z = -0.2 + s * 0.15 }
      mesh(sph(0.022, 8, 6), mat('#D2393F', 0.3), lg, 0.29, 0.03, 0.07); mesh(sph(0.04, 10, 8), LM, lg, -0.28, -0.06, 0);
      for (const x of [-0.12, 0.05]) mesh(new THREE.TorusGeometry(0.2, 0.008, 4, 24), mat('#F7A8C0', 0.5), lg, x, -0.08, 0, 1, 1, 1, false).rotation.y = Math.PI / 2;
      fx.push(t => { LM.emissiveIntensity = 0.4 + 0.2 * Math.sin(t / 500) });
    }
    if (fit.redLantern && !p.prop) { // 湯圓（元宵）：右手外側提一盞大紅燈籠（金頂金底、紅流蘇、會亮）
      const g = new THREE.Group(); g.position.set(0.92, 0.0, 0.18); body.add(g); const G = GLD();
      mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.3, 10), mat('#C8A060', 0.4, { metalness: 0.4 }), g, 0, 0.65, 0); mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.3, 8), mat('#C8A060', 0.4, { metalness: 0.4 }), g, 0.13, 1.28, 0).rotation.z = Math.PI / 2;
      const lg = new THREE.Group(); lg.position.set(0.28, 0.98, 0); g.add(lg); sway.push([lg, 0.6]); mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.2, 4), G, lg, 0, 0.18, 0);
      const LM = new THREE.MeshStandardMaterial({ color: '#E8323E', emissive: '#FF6A3A', emissiveIntensity: 0.45, roughness: 0.45 }); mesh(sph(0.22, 28, 20), LM, lg, 0, -0.08, 0, 1.15, 0.95, 1.15);
      for (let k = 0; k < 8; k++) { const r = mesh(new THREE.TorusGeometry(0.2, 0.006, 4, 24, Math.PI), mat('#B8202C', 0.5), lg, 0, -0.08, 0, 1.15, 1, 1, false); r.rotation.y = k / 8 * Math.PI; r.rotation.z = Math.PI / 2 }
      mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.06, 24), G, lg, 0, 0.13, 0); mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.06, 24), G, lg, 0, -0.29, 0);
      for (let k = 0; k < 7; k++) mesh(new THREE.CylinderGeometry(0.01, 0.006, 0.24, 5), mat('#E8323E', 0.5), lg, -0.05 + k * 0.016, -0.45, 0);
      if (typeof document !== 'undefined') { const cv = document.createElement('canvas'); cv.width = 128; cv.height = 128; const q = cv.getContext('2d'); q.fillStyle = '#F6D27A'; q.font = '900 96px WYRound,"Noto Serif CJK TC",serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('福', 64, 68); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; mesh(new THREE.PlaneGeometry(0.16, 0.16), new THREE.MeshBasicMaterial({ map: tx, transparent: true }), lg, 0, -0.07, 0.24, 1, 1, 1, false) }
      fx.push(t => { LM.emissiveIntensity = 0.35 + 0.15 * Math.sin(t / 450) });
    }
    if (fit.mochiMill && !p.prop) { // 玉兔：身旁一座搗麻糬的石臼（白色石臼、金色箍、臼裡一團麻糬），旁邊立著一支紅漆大杵，杵會上下搗
      const g = new THREE.Group(); g.position.set(1.05, 0, 0.3); g.rotation.y = -0.5; g.scale.setScalar(1.6); body.add(g); const ST = mat('#EEEAE2', 0.7), G = GLD();
      const pr = [[0, 0], [0.26, 0], [0.3, 0.05], [0.28, 0.2], [0.32, 0.36], [0.3, 0.4], [0.2, 0.38], [0.12, 0.3], [0, 0.3]].map(([r, y]) => new THREE.Vector2(r, y));
      mesh(new THREE.LatheGeometry(pr, 40), mat('#EEEAE2', 0.7, { side: THREE.DoubleSide }), g);
      for (const y of [0.1, 0.33]) mesh(new THREE.TorusGeometry(y > 0.2 ? 0.315 : 0.29, 0.016, 6, 40), G, g, 0, y, 0).rotation.x = Math.PI / 2;
      const mo = mesh(sph(0.16, 24, 16), mat('#FFFDF8', 0.4, { clearcoat: 0.4 }), g, 0, 0.34, 0, 1, 0.55, 1);
      const pg = new THREE.Group(); pg.position.set(0, 0.36, 0); g.add(pg); const kn = new THREE.Group(); pg.add(kn);
      mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.9, 10), mat('#B8282E', 0.3, { clearcoat: 0.6 }), kn, 0.22, 0.42, 0).rotation.z = -0.5;
      const hd = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.26, 20), mat('#EEEAE2', 0.6), kn, 0.02, 0.06, 0); hd.rotation.z = Math.PI / 2 - 0.5; for (const d of [-0.11, 0.11]) mesh(new THREE.TorusGeometry(0.077, 0.01, 6, 20), G, kn, 0.02 + Math.cos(-0.5) * d, 0.06 + Math.sin(-0.5) * d, 0, 1, 1, 1, false).rotation.y = Math.PI / 2;
      fx.push(t => { const u = (t % 1400) / 1400; const k = u < 0.6 ? Math.sin(u / 0.6 * Math.PI) : 0; kn.position.y = 0.05 + k * 0.22; kn.rotation.z = -k * 0.3; mo.scale.set(1 + (u > 0.6 && u < 0.7 ? 0.08 : 0), 0.55 - (u > 0.6 && u < 0.7 ? 0.06 : 0), 1) });
    }
    if (fit.coinRain) { // 財神：身邊一直有金幣、小元寶慢慢灑落（會翻轉）
      const cs = []; const G = mat('#F2C14E', 0.2, { metalness: 0.8 });
      const NC = 10; for (let k = 0; k < NC; k++) { let m; if (k % 3 === 0) { m = new THREE.Group(); body.add(m); mesh(sph(0.09, 14, 10), G, m, 0, 0, 0, 1.6, 0.6, 1); mesh(sph(0.055, 12, 10), G, m, 0, 0.035, 0) } else { m = mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.018, 24), G, body, 0, 0, 0, 1, 1, 1, false); mesh(new THREE.BoxGeometry(0.035, 0.022, 0.035), mat('#8E1F2E', 0.5), m, 0, 0, 0, 1, 1, 1, false) } m.castShadow = false; cs.push(m) }
      fx.push(t => cs.forEach((m, k) => { const u = ((t / 4200 + k / NC) % 1), a = k * 2.4 + t / 5000, r = 0.72 + (k % 3) * 0.12; m.position.set(Math.cos(a) * r, 2.0 - u * 2.0, Math.sin(a) * r * 0.85); m.rotation.set(t / 300 + k, t / 450 + k * 2, 0); m.visible = u < 0.97 }));
    }
    if (fit.bearDeco) { { const HG = mat('#F2C14E', 0.3, { metalness: 0.3 }); for (let k = 0; k < 22; k++) { const a = Math.PI * 0.62 + k / 21 * Math.PI * 1.76; const hx = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 6), k % 3 === 0 ? mat('#F6B84A', 0.2, { clearcoat: 1 }) : HG, head, Math.cos(a) * 0.86, -0.12 + (k % 2) * 0.06, Math.sin(a) * 0.88 - 0.08, 1, 1, 1, false); hx.lookAt(Math.cos(a) * 3, -0.1, Math.sin(a) * 3 - 0.08); hx.rotateX(Math.PI / 2) } flowerBig(head, -0.58, 0.72, 0.28, 0.1, '#F7A8C0'); flowerBig(head, -0.42, 0.82, 0.3, 0.07, '#FFFFFF') } // 小熊：頭頂一圈流下來的金黃蜂蜜、耳朵粉紅內裡、一隻小蜜蜂繞著頭飛
      const HM = mat('#F2A93A', 0.12, { clearcoat: 1, emissive: new THREE.Color('#C8701A'), emissiveIntensity: 0.12 });
      const cap3 = mesh(new THREE.SphereGeometry(0.8, 40, 12, 0, Math.PI * 2, 0, Math.PI * 0.2), HM, head, 0, 0.12, -0.08); cap3.scale.set(1.06 * 1.025, 1.1 * 1.025, 1.08 * 1.025);
      for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; const th = Math.PI * 0.2; const L = 0.14 + (k % 3) * 0.07; const R = 0.8 * 1.035; const px = Math.sin(th) * Math.cos(a) * R * 1.06, py = 0.12 + Math.cos(th) * R * 1.1, pz = -0.08 + Math.sin(th) * Math.sin(a) * R * 1.08; const d = mesh(new THREE.CapsuleGeometry(0.045, L, 8, 12), HM, head, px * 1.02, py - L / 2 - 0.02, pz * 1.02 + (pz < 0 ? -0.004 : 0.004)); d.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5) }
      const bee = new THREE.Group(); bee.scale.setScalar(2.3); head.add(bee); mesh(sph(0.012, 6, 5), mat('#FFFFFF', 0.2), bee, 0.12, 0.03, 0.03, 1, 1, 1, false); mesh(sph(0.012, 6, 5), mat('#FFFFFF', 0.2), bee, 0.12, 0.03, -0.03, 1, 1, 1, false); for (const z of [-0.025, 0.025]) { const an = mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.06, 4), mat('#2A2030', 0.4), bee, 0.1, 0.07, z, 1, 1, 1, false); an.rotation.z = -0.5; mesh(sph(0.01, 6, 5), mat('#2A2030', 0.4), bee, 0.115, 0.1, z, 1, 1, 1, false) } const by = mat('#F6CE4A', 0.4), bk = mat('#2A2030', 0.4);
      mesh(sph(0.07, 14, 10), by, bee, 0, 0, 0, 1.3, 1, 1); for (const x of [-0.03, 0.03]) mesh(new THREE.TorusGeometry(0.064, 0.012, 6, 16), bk, bee, x, 0, 0, 1, 1, 1, false).rotation.y = Math.PI / 2; mesh(sph(0.045, 10, 8), bk, bee, 0.09, 0.01, 0);
      const wm = new THREE.MeshStandardMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.7, roughness: 0.2 }); const w1 = mesh(sph(0.05, 10, 8), wm, bee, -0.01, 0.07, 0.04, 0.6, 1, 0.3, false), w2 = mesh(sph(0.05, 10, 8), wm, bee, -0.01, 0.07, -0.04, 0.6, 1, 0.3, false);
      fx.push(t => { const a = t / 1100; bee.position.set(Math.cos(a) * 1.15, 0.9 + Math.sin(t / 400) * 0.08, Math.sin(a) * 0.95); bee.rotation.y = -a; const f = Math.sin(t / 30) * 0.5; w1.rotation.x = f; w2.rotation.x = -f });
    }
    if (fit.bridalApplique) { // 新娘：白色禮服上的彩色立體小花（腰間一圈、裙擺斜斜一串），白色為主
      const C = ['#F7A8C0', '#FFD0A8', '#D8C0F0', '#FFFFFF', '#F6CE6A'];
      for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; flowerBig(body, Math.cos(a) * 0.245, 0.47, Math.sin(a) * 0.245, 0.05, C[k % 5]).lookAt(Math.cos(a) * 3, 0.47, Math.sin(a) * 3) }
      for (let k = 0; k < 9; k++) { const u = k / 8; const a = -0.6 + u * 1.4; const r = 0.27 + u * 0.12; const f = flowerBig(body, Math.cos(a) * r, 0.4 - u * 0.34, Math.sin(a) * r, 0.04 + (k % 2) * 0.015, C[(k + 2) % 5]); f.lookAt(Math.cos(a) * 3, 0.4 - u * 0.34, Math.sin(a) * 3) }
    }
    if (fit.brocade) { // 豪華款：上衣外層織花布（花園＝金線花草、遊艇＝金色船錨與繩結）、金色滾邊、雙排金釦
      const B = fit.brocade; let bm = mat(B.base, 0.45, { sheen: 0.8 });
      if (typeof document !== 'undefined') { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const q = cv.getContext('2d'); q.fillStyle = B.base; q.fillRect(0, 0, 256, 256); q.strokeStyle = B.line || '#E8C46A'; q.fillStyle = B.line || '#E8C46A'; q.lineWidth = 2.2; q.lineCap = 'round';
        for (let y = 0; y < 256; y += 64) for (let x = 0; x < 256; x += 64) { const ox = x + ((y / 64) % 2) * 32 + 16, oy = y + 32;
          if (B.motif === 'floral') { for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; q.beginPath(); q.ellipse(ox + Math.cos(a) * 7, oy + Math.sin(a) * 7, 5, 3, a, 0, 7); q.stroke() } q.beginPath(); q.arc(ox, oy, 2.5, 0, 7); q.fill(); q.beginPath(); q.moveTo(ox + 10, oy + 6); q.quadraticCurveTo(ox + 22, oy + 18, ox + 30, oy + 10); q.stroke(); q.beginPath(); q.ellipse(ox + 22, oy + 15, 4, 2, 0.6, 0, 7); q.fill() }
          else { q.beginPath(); q.moveTo(ox, oy - 12); q.lineTo(ox, oy + 10); q.moveTo(ox - 7, oy - 6); q.lineTo(ox + 7, oy - 6); q.stroke(); q.beginPath(); q.arc(ox, oy - 15, 3, 0, 7); q.stroke(); q.beginPath(); q.arc(ox, oy + 2, 10, 0.2, Math.PI - 0.2); q.stroke() } }
        const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(2, 1); bm = new THREE.MeshPhysicalMaterial({ map: tx, roughness: 0.45, sheen: 0.8, sheenColor: new THREE.Color('#FFF0C8') }) }
      mesh(cap(0.238, 0.08), bm, body, 0, 0.5, 0, 1.035, 0.99, 0.955);
      const G = GLD(); for (const y of [0.36, 0.64]) { const r = mesh(new THREE.TorusGeometry(y > 0.5 ? 0.2 : 0.247, 0.016, 6, 40), G, body, 0, y, 0); r.rotation.x = Math.PI / 2 }
      if (B.buttons) for (const y of [0.55, 0.47, 0.39]) for (const sx of [-1, 1]) mesh(sph(0.024, 10, 8), G, body, sx * 0.07, y, 0.245, 1, 1, 0.6, false);
      for (const [arm, sx] of [[armL, -1], [armR, 1]]) { if (!arm) continue; for (const d of [0, 0.03]) { const cf = mesh(new THREE.TorusGeometry(0.074, 0.01, 6, 24), G, arm, 0.12 * sx, -0.14 + d, 0, 1, 1, 1, false); cf.rotation.x = Math.PI / 2; cf.rotation.y = 0.5 * sx } }
    }
    if (fit.whiteCoat) { // 醫師白袍：長到膝下的白袍（前襟敞開、大翻領、胸前口袋插筆、兩個大口袋、袖口反摺）
      const W = mat('#FFFFFF', 0.55, { side: THREE.DoubleSide }), W2 = mat('#F2F4F6', 0.55);
      const c = mesh(new THREE.CylinderGeometry(0.25, fit.coatFlare ? 0.4 : 0.34, 0.6, 40, 1, true, Math.PI * 0.62, Math.PI * 1.76), W, body, 0, 0.3, 0);
      mesh(new THREE.CylinderGeometry(0.245, 0.25, 0.16, 40, 1, true, Math.PI * 0.6, Math.PI * 1.8), W, body, 0, 0.58, 0);
      for (const s of [-1, 1]) { const l = mesh(new THREE.BoxGeometry(0.15, 0.3, 0.025), W2, body, 0.1 * s, 0.53, 0.235); l.rotation.z = 0.42 * s; l.rotation.x = -0.12 }
      for (const sx of [-1, 1]) { const pk = mesh(new THREE.BoxGeometry(0.12, 0.1, 0.012), W2, body, sx * 0.17, 0.2, 0.31); pk.rotation.y = sx * 0.45 }
      mesh(new THREE.BoxGeometry(0.08, 0.07, 0.012), W2, body, -0.14, 0.5, 0.24); for (const [x, c2] of [[-0.16, '#1F2E5C'], [-0.13, '#C8323E']]) mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.1, 6), mat(c2, 0.3), body, x, 0.55, 0.245);
      const nm = mesh(new THREE.BoxGeometry(0.09, 0.035, 0.008), mat('#2E8A5A', 0.4), body, 0.14, 0.5, 0.245);
      for (const [arm, s] of [[armL, -1], [armR, 1]]) { if (!arm) continue; const cf = mesh(new THREE.TorusGeometry(0.075, 0.025, 8, 24), W2, arm, 0.12 * s, -0.15, 0); cf.rotation.x = Math.PI / 2; cf.rotation.y = 0.5 * s }
    }
    if (fit.nurseDress) { // 護理師洋裝：粉色連身、白色大翻領、白色腰帶、胸前綠色十字小牌、裙擺白邊
      const P = mat(fit.nurseDress, 0.55), W = mat('#FFFFFF', 0.5);
      for (const s of [-1, 1]) { const l = mesh(new THREE.BoxGeometry(0.16, 0.12, 0.02), W, body, 0.09 * s, 0.62, 0.21); l.rotation.z = -0.55 * s; l.rotation.x = -0.3 }
      const bt = mesh(new THREE.CylinderGeometry(0.248, 0.25, 0.05, 36), W, body, 0, 0.42, 0); bt.scale.z = 0.95;
      const hm = mesh(new THREE.TorusGeometry(0.33, 0.02, 6, 40), W, body, 0, 0.2, 0); hm.rotation.x = Math.PI / 2;
      const bd = new THREE.Group(); bd.position.set(0.12, 0.52, 0.24); body.add(bd); mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.01, 20), W, bd).rotation.x = Math.PI / 2; logoDisk(bd, 0, 0, 0.012, 0.055);
    }
    if (fit.tunicTrim) { // 男護理師：短袖上衣白色滾邊與V領、胸前綠十字小牌、筆
      const W = mat('#FFFFFF', 0.5); for (const s of [-1, 1]) { const v = mesh(new THREE.BoxGeometry(0.025, 0.16, 0.012), W, body, 0.045 * s, 0.58, 0.225); v.rotation.z = 0.45 * s }
      const hm = mesh(new THREE.TorusGeometry(0.245, 0.015, 6, 40), W, body, 0, 0.34, 0); hm.rotation.x = Math.PI / 2;
      const bd = new THREE.Group(); bd.position.set(0.12, 0.47, 0.25); bd.scale.setScalar(1.6); body.add(bd); mesh(new THREE.BoxGeometry(0.08, 0.05, 0.01), W, bd); logoDisk(bd, 0, 0, 0.012, 0.05);
      mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.1, 6), mat('#1F2E5C', 0.3), body, -0.13, 0.54, 0.24);
    }
    if (fit.coatDetail) { // 醫師白袍細節：左胸刺繡Logo＋藍色刺繡名字、右胸識別證伸縮夾、白色釦子、領片車線、袖口車線、翻領上的小徽章
      const N = mat('#1F2E5C', 0.4);
      if (THREE.TextureLoader && fit.logo) { const lt = new THREE.TextureLoader().load(fit.logo); lt.colorSpace = THREE.SRGBColorSpace; mesh(new THREE.CircleGeometry(0.058, 28), mat('#FFFFFF', 0.5), body, -0.12, 0.43, 0.262, 1, 1, 1, false).rotation.y = -0.15; const em = mesh(new THREE.CircleGeometry(0.052, 28), new THREE.MeshStandardMaterial({ map: lt, transparent: true, roughness: 0.5 }), body, -0.12, 0.43, 0.264, 1, 1, 1, false); em.rotation.y = -0.15 }
      if (typeof document !== 'undefined') { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 64; const q = cv.getContext('2d'); q.fillStyle = '#1F2E5C'; q.font = 'italic 700 34px WYRound,"Noto Serif CJK TC",serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(fit.coatName || 'Wei & Yang', 128, 34); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; const nm = mesh(new THREE.PlaneGeometry(0.16, 0.04), new THREE.MeshBasicMaterial({ map: tx, transparent: true }), body, -0.12, 0.36, 0.272, 1, 1, 1, false); nm.rotation.y = -0.15 }
      const rl = new THREE.Group(); rl.position.set(0.12, 0.47, 0.26); rl.rotation.y = 0.15; rl.scale.setScalar(1.5); body.add(rl); mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.012, 20), mat(fit.reelColor || '#2EA86A', 0.3), rl, 0, 0, 0, 1, 1, 1, false).rotation.x = Math.PI / 2; mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.06, 4), mat('#3A3A44', 0.4), rl, 0, -0.04, 0.004, 1, 1, 1, false);
      const id = new THREE.Group(); id.position.set(0, -0.11, 0.006); rl.add(id); mesh(new THREE.BoxGeometry(0.06, 0.085, 0.004), mat('#FFFFFF', 0.4), id, 0, 0, 0, 1, 1, 1, false); mesh(new THREE.BoxGeometry(0.06, 0.016, 0.005), mat('#1F2E5C', 0.4), id, 0, 0.032, 0, 1, 1, 1, false); mesh(new THREE.BoxGeometry(0.024, 0.028, 0.005), mat('#BFD8EE', 0.4), id, -0.012, 0.0, 0.001, 1, 1, 1, false); for (const y of [-0.004, -0.018, -0.03]) mesh(new THREE.BoxGeometry(0.02, 0.004, 0.005), mat('#9AA4B0', 0.5), id, 0.016, y, 0.001, 1, 1, 1, false);
      { const PC = mat(fit.pipe || '#1F2E5C', 0.4); for (const s2 of [-1, 1]) { const pp = mesh(new THREE.BoxGeometry(0.012, 0.3, 0.012), PC, body, 0.16 * s2, 0.52, 0.25, 1, 1, 1, false); pp.rotation.z = 0.42 * s2; pp.rotation.x = -0.12; const pk = mesh(new THREE.BoxGeometry(0.12, 0.012, 0.012), PC, body, s2 * 0.17, 0.25, 0.315, 1, 1, 1, false); pk.rotation.y = s2 * 0.45 } }
      for (const y of [0.42, 0.34, 0.26]) mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.006, 14), mat('#F4F4F2', 0.3), body, 0.03, y, 0.27, 1, 1, 1, false).rotation.x = Math.PI / 2;
      const pinG = new THREE.Group(); pinG.position.set(-0.1, 0.6, 0.235); body.add(pinG); mesh(new THREE.ExtrudeGeometry(STAR(0.022, 0.01), { depth: 0.006, bevelEnabled: false }), mat('#F2C14E', 0.3, { metalness: 0.5 }), pinG, 0, 0, 0, 1, 1, 1, false);
      const p2 = new THREE.Group(); p2.position.set(-0.075, 0.555, 0.243); body.add(p2); mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.006, 16), mat('#FFFFFF', 0.4), p2, 0, 0, 0, 1, 1, 1, false).rotation.x = Math.PI / 2; logoDisk(p2, 0, 0, 0.008, 0.018);
      for (const s2 of [-1, 1]) { const ln = mesh(new THREE.BoxGeometry(0.004, 0.26, 0.004), mat('#D8DCE2', 0.5), body, 0.27 * s2, 0.2, 0.12, 1, 1, 1, false); ln.rotation.z = -0.25 * s2 }
      const ph = mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.08, 8), mat('#C8CCD4', 0.2, { metalness: 0.8 }), body, -0.115, 0.55, 0.252, 1, 1, 1, false);
    }
    if (fit.docBag && !p.prop) { // 醫師男款：左手提一個大醫生包（深藍皮革、金色扣環、綠十字）
      const g = new THREE.Group(); g.position.set(-0.84, 0.26, 0.2); g.rotation.y = 0.45; g.scale.setScalar(1.35); body.add(g); const L = mat('#1F2E5C', 0.4, { clearcoat: 0.4 }), G = GLD();
      const sh = new THREE.Shape(); sh.moveTo(-0.24, -0.16); sh.lineTo(0.24, -0.16); sh.quadraticCurveTo(0.27, -0.16, 0.26, 0.04); sh.quadraticCurveTo(0.2, 0.15, 0, 0.16); sh.quadraticCurveTo(-0.2, 0.15, -0.26, 0.04); sh.quadraticCurveTo(-0.27, -0.16, -0.24, -0.16);
      mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.22, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, curveSegments: 16 }), L, g, 0, 0, -0.11);
      mesh(new THREE.BoxGeometry(0.5, 0.02, 0.26), G, g, 0, 0.12, 0); mesh(new THREE.BoxGeometry(0.06, 0.05, 0.02), G, g, 0, 0.12, 0.14);
      mesh(new THREE.TorusGeometry(0.1, 0.022, 8, 20, Math.PI), L, g, 0, 0.17, 0);
      logoDisk(g, 0, -0.02, 0.15, 0.115);
    }
    if (fit.medBottle && !p.prop) { // 醫師女款：左手捧一個大藥罐（琥珀色玻璃、白蓋、標籤上綠十字）
      const g = new THREE.Group(); g.position.set(-0.84, 0.3, 0.22); g.scale.setScalar(1.35); body.add(g);
      mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.34, 28), new THREE.MeshPhysicalMaterial({ color: '#D8882A', roughness: 0.1, clearcoat: 1, emissive: '#7A3A0A', emissiveIntensity: 0.15 }), g);
      mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 28), mat('#FFFFFF', 0.4), g, 0, 0.21, 0);
      mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.16, 28, 1, true, -0.9, 1.8), mat('#FFFFFF', 0.6), g, 0, -0.02, 0);
      logoDisk(g, 0, -0.02, 0.16, 0.085);
      for (const [x, y, c] of [[-0.05, 0.08, '#F7A8C0'], [0.05, 0.1, '#9AD8E8'], [0, -0.1, '#F6CE6A']]) mesh(new THREE.CapsuleGeometry(0.025, 0.04, 4, 8), mat(c, 0.3), g, x, y, 0.12, 1, 1, 1, false).rotation.z = 1.2;
    }
    if (fit.bigSyringe && !p.prop) { // 護理師女款：右手外側一支卡通大針筒（透明筒身、粉紅藥水、圓頭沒有針尖、刻度線）
      const g = new THREE.Group(); g.position.set(0.95, 0.3, 0.18); g.rotation.z = -0.35; g.scale.setScalar(1.4); body.add(g);
      mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.6, 28, 1, true), new THREE.MeshPhysicalMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.4, roughness: 0.05, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), g, 0, 0.3, 0);
      const lq = mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.36, 24), mat('#F7A8C0', 0.2, { clearcoat: 1 }), g, 0, 0.2, 0);
      for (let k = 0; k < 6; k++) mesh(new THREE.BoxGeometry(0.03, 0.006, 0.004), mat('#5A6A7A', 0.4), g, 0.07, 0.1 + k * 0.08, 0.072, 1, 1, 1, false);
      mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 28), mat('#FFFFFF', 0.3), g, 0, 0.61, 0); mesh(new THREE.BoxGeometry(0.34, 0.03, 0.08), mat('#FFFFFF', 0.3), g, 0, 0.62, 0);
      mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.24, 10), mat('#FFFFFF', 0.3), g, 0, 0.74, 0); mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.03, 24), mat('#F7A8C0', 0.4), g, 0, 0.87, 0);
      mesh(new THREE.ConeGeometry(0.05, 0.1, 16), mat('#FFFFFF', 0.3), g, 0, -0.05, 0).rotation.x = Math.PI; mesh(sph(0.035, 12, 10), mat('#9AD8E8', 0.3), g, 0, -0.12, 0);
      fx.push(t => { lq.scale.y = 0.85 + 0.15 * Math.sin(t / 900); lq.position.y = 0.2 - (1 - lq.scale.y) * 0.18 });
    }
    if (fit.aidKit && !p.prop) { // 護理師男款：左手提一個大急救箱（白色、綠十字、金色提把）
      const g = new THREE.Group(); g.position.set(-0.84, 0.26, 0.2); g.rotation.y = 0.45; g.scale.setScalar(1.35); body.add(g); const W = mat('#FFFFFF', 0.3, { clearcoat: 0.6 }), GR = mat('#1F2E5C', 0.4);
      mesh(new THREE.BoxGeometry(0.46, 0.32, 0.2), W, g); mesh(new THREE.BoxGeometry(0.47, 0.025, 0.21), GR, g, 0, 0.06, 0);
      logoDisk(g, 0, -0.03, 0.11, 0.13);
      mesh(new THREE.TorusGeometry(0.08, 0.02, 8, 20, Math.PI), GLD(), g, 0, 0.16, 0); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.04, 0.03, 0.03), GLD(), g, 0.18 * s, 0.1, 0.1);
    }
    if (fit.honeyPot && !p.prop) { // 小熊睡衣：抱一大罐蜂蜜（琥珀色玻璃罐、金蓋、蜂蜜從罐口流下、蜂蜜棒）
      const g = new THREE.Group(); g.position.set(-0.56, 0.36, 0.2); g.rotation.z = 0.08; g.scale.setScalar(1.35); body.add(g);
      const pr = [[0.0, -0.18], [0.17, -0.18], [0.22, -0.1], [0.23, 0.06], [0.18, 0.16], [0.12, 0.19], [0.12, 0.22]].map(([r, y]) => new THREE.Vector2(r, y));
      mesh(new THREE.LatheGeometry(pr, 40), new THREE.MeshPhysicalMaterial({ color: '#F2A93A', roughness: 0.15, clearcoat: 1, transmission: 0, emissive: '#C8701A', emissiveIntensity: 0.12 }), g);
      mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.06, 28), GLD(), g, 0, 0.24, 0);
      for (const [x, l] of [[0.06, 0.12], [-0.05, 0.08]]) { mesh(new THREE.CapsuleGeometry(0.025, l, 6, 10), mat('#F7B84A', 0.15, { clearcoat: 1 }), g, x, 0.17 - l / 2, 0.13) }
      const lb = mesh(new THREE.BoxGeometry(0.22, 0.14, 0.01), mat('#FFF6E0', 0.6), g, 0, -0.02, 0.225, 1, 1, 1, false); lb.rotation.x = -0.05;
      for (const [x, y] of [[-0.05, 0], [0.05, 0], [0, -0.03]]) mesh(new THREE.CircleGeometry(0.025, 6), mat('#E8A23A', 0.5), g, x, y - 0.01, 0.232, 1, 1, 1, false);
      const dp = new THREE.Group(); dp.position.set(0.08, 0.3, 0); dp.rotation.z = -0.4; g.add(dp); mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.38, 6), GLD(), dp, 0, 0.12, 0); for (let k = 0; k < 4; k++) mesh(new THREE.TorusGeometry(0.035 - k * 0.003, 0.014, 6, 14), GLD(), dp, 0, -0.04 + k * 0.03, 0).rotation.x = Math.PI / 2;
    }
    if (fit.bearBelly) { mesh(sph(0.2, 20, 14), mat('#F6E6C8', 0.85), body, 0, 0.42, 0.12, 1, 1.1, 0.6); mesh(sph(0.11, 14, 10), mat(fit.bearColor || '#C8884A', 0.85), body, 0, 0.32, -0.3) }
    if (fit.royalCape) { // 德威陽皇家披風：落地酒紅絲絨大披風、白色毛領（黑色小點）、金色滾邊、胸前事務所Logo金框徽章
      const R = fit.__royalM || mat(fit.royalCape, 0.5, { side: THREE.DoubleSide, sheen: 0.6 }); const TR = fit.royalTrain ? 1.35 : 1;
      const c = mesh(new THREE.CylinderGeometry(0.24, 0.58 * TR, 0.92, 48, 6, true, Math.PI * 0.42, Math.PI * 1.16), R, body, 0, 0.25, 0); const q = c.geometry.attributes.position; for (let i = 0; i < q.count; i++) { if (q.getY(i) < 0.44) { const a = Math.atan2(q.getZ(i), q.getX(i)); q.setY(i, q.getY(i) + Math.sin(a * 8) * 0.012 * (0.46 - q.getY(i))) } } c.geometry.computeVertexNormals();
      mesh(new THREE.CylinderGeometry(0.57 * TR, 0.585 * TR, 0.07, 48, 1, true, Math.PI * 0.42, Math.PI * 1.16), mat('#E2B65A', 0.3, { metalness: 0.5, side: THREE.DoubleSide }), body, 0, -0.18, 0);
      const fur = mesh(new THREE.TorusGeometry(0.27, 0.11, 12, 40), mat('#FFFDF6', 0.95), body, 0, 0.68, -0.01); fur.rotation.x = Math.PI / 2;
      for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2; mesh(new THREE.CapsuleGeometry(0.01, 0.03, 4, 6), mat('#1E1A20', 0.5), body, Math.cos(a) * 0.3, 0.7, Math.sin(a) * 0.29, 1, 1, 1, false) }
      const bd = new THREE.Group(); bd.position.set(0, 0.5, 0.27); bd.scale.setScalar(1.35); body.add(bd); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; mesh(sph(0.016, 8, 6), mat(k % 2 ? '#FFFDF6' : '#C8282E', 0.1, { clearcoat: 1 }), bd, Math.cos(a) * 0.155, Math.sin(a) * 0.155, 0.02, 1, 1, 1, false) } mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.03, 40), GLD(), bd, 0, 0, 0).rotation.x = Math.PI / 2; mesh(new THREE.TorusGeometry(0.13, 0.018, 8, 40), GLD(), bd, 0, 0, 0.012, 1, 1, 1, false);
      if (fit.logo && THREE.TextureLoader) { const lt = new THREE.TextureLoader().load(fit.logo); lt.colorSpace = THREE.SRGBColorSpace; const lm = mesh(new THREE.CircleGeometry(0.105, 40), new THREE.MeshStandardMaterial({ map: lt, transparent: true, roughness: 0.4, metalness: 0.4 }), bd, 0, 0, 0.017, 1, 1, 1, false); mesh(new THREE.CircleGeometry(0.11, 40), mat('#6A1E2E', 0.5), bd, 0, 0, 0.016, 1, 1, 1, false) }
    }
    if (fit.scepter && !p.prop) { // 皇家披風：比人還高的金色權杖，頂端是事務所Logo圓盤＋金框
      const g = new THREE.Group(); g.position.set(0.94, 0.0, 0.16); g.rotation.z = -0.1; body.add(g); const G = GLD();
      mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.4, 16), G, g, 0, 0.7, 0); for (const y of [0.3, 0.8, 1.32]) mesh(new THREE.TorusGeometry(0.05, 0.015, 6, 16), G, g, 0, y, 0).rotation.x = Math.PI / 2;
      const hd = new THREE.Group(); hd.position.y = 1.62; g.add(hd); mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.04, 40), G, hd, 0, 0, 0).rotation.x = Math.PI / 2; mesh(new THREE.TorusGeometry(0.21, 0.025, 8, 40), G, hd, 0, 0, 0);
      if (fit.logo && THREE.TextureLoader) { const lt = new THREE.TextureLoader().load(fit.logo); lt.colorSpace = THREE.SRGBColorSpace; for (const sz of [1, -1]) { mesh(new THREE.CircleGeometry(0.18, 40), mat('#6A1E2E', 0.5), hd, 0, 0, 0.021 * sz, 1, 1, 1, false).rotation.y = sz < 0 ? Math.PI : 0; mesh(new THREE.CircleGeometry(0.17, 40), new THREE.MeshStandardMaterial({ map: lt, transparent: true, roughness: 0.4, metalness: 0.4 }), hd, 0, 0, 0.023 * sz, 1, 1, 1, false).rotation.y = sz < 0 ? Math.PI : 0 } }
      mesh(sph(0.06, 12, 10), mat('#C8282E', 0.2, { clearcoat: 1 }), hd, 0, 0.27, 0);
    }
    if (fit.ringBox && !p.prop) { // 新郎：右手托一個大大的打開戒指盒，裡面一顆大鑽戒
      const g = new THREE.Group(); g.position.set(0.56, 0.42, 0.24); g.rotation.set(0.1, -0.4, 0); g.scale.setScalar(1.5); body.add(g); const V = mat(fit.ringBox, 0.6, { sheen: 1 });
      mesh(new THREE.BoxGeometry(0.26, 0.12, 0.22), V, g, 0, 0, 0); const lid = new THREE.Group(); lid.position.set(0, 0.06, -0.11); lid.rotation.x = -1.9; g.add(lid); mesh(new THREE.BoxGeometry(0.26, 0.04, 0.22), V, lid, 0, 0.02, 0.11);
      mesh(new THREE.BoxGeometry(0.22, 0.02, 0.18), mat('#F6EEE6', 0.7), g, 0, 0.065, 0);
      const rg = mesh(new THREE.TorusGeometry(0.06, 0.014, 10, 28), GLD(), g, 0, 0.13, 0); const dm = mesh(new THREE.OctahedronGeometry(0.045), new THREE.MeshPhysicalMaterial({ color: '#EAF6FF', roughness: 0.02, metalness: 0.1, clearcoat: 1, emissive: '#A8D8FF', emissiveIntensity: 0.25 }), g, 0, 0.2, 0);
      fx.push(t => { dm.rotation.y = t / 600 });
    }
    if (fit.shoulderRose) { const rs = new THREE.Group(); rs.position.set(-0.17, 0.6, 0.2); rs.scale.setScalar(1.6); body.add(rs); for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2, r = k < 5 ? 0.05 : 0.025; mesh(sph(0.045, 12, 10), mat(fit.shoulderRose, 0.5), rs, Math.cos(a) * r, Math.sin(a) * r, 0.015 * (k % 2), 1, 1, 0.6, false) } for (const s of [-1, 1]) mesh(sph(0.04, 8, 6), mat('#7AB06A', 0.6), rs, s * 0.06, -0.06, -0.01, 1.5, 0.6, 0.5, false) }
    if (fit.longTie) { mesh(new THREE.BoxGeometry(0.08, 0.3, 0.02), mat(fit.longTie, 0.25, { clearcoat: 0.6 }), body, 0, 0.46, 0.235); mesh(new THREE.ConeGeometry(0.06, 0.08, 4), mat(fit.longTie, 0.25), body, 0, 0.3, 0.235).rotation.set(Math.PI, Math.PI / 4, 0); mesh(new THREE.BoxGeometry(0.08, 0.06, 0.04), mat(fit.longTie, 0.25), body, 0, 0.62, 0.22); mesh(sph(0.018, 8, 6), GLD(), body, 0, 0.5, 0.25, 1, 1, 1, false) }
    if (fit.bouquet && !p.prop) { // 新娘：雙手捧一大束白粉玫瑰捧花，金色緞帶纏繞的花柄（不打結）
      const g = new THREE.Group(); g.position.set(0, 0.34, 0.28); g.rotation.x = 0.35; g.scale.setScalar(1.25); body.add(g);
      const cols = fit.bridalColors ? ['#FFFFFF', '#F7A8C0', '#FFC89A', '#C8A8F0', '#E8556A', '#FFE4EC', '#F6CE6A'] : ['#FFFFFF', '#FFE4EC', '#FFFFFF', '#F7C6D4', '#FFFFFF'];
      for (let k = 0; k < 13; k++) { const a = k * 2.4, r = k === 0 ? 0 : 0.06 + (k % 3) * 0.035; const rs = new THREE.Group(); rs.position.set(Math.cos(a) * r, 0.1 + (0.12 - r) * 0.4, Math.sin(a) * r * 0.7 + 0.02); g.add(rs); for (let j = 0; j < 6; j++) { const b = j / 6 * Math.PI * 2; mesh(sph(0.036, 10, 8), mat(cols[k % cols.length], 0.5), rs, Math.cos(b) * 0.03, Math.sin(b) * 0.03 * 0.4, Math.sin(b) * 0.03, 1, 0.7, 1, false) } mesh(sph(0.028, 8, 6), mat(cols[k % cols.length], 0.5), rs, 0, 0.02, 0, 1, 1, 1, false) }
      for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; mesh(sph(0.035, 8, 6), mat('#8ABF7A', 0.6), g, Math.cos(a) * 0.17, 0.06, Math.sin(a) * 0.13, 1.6, 0.5, 1, false) }
      mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.2, 12), mat('#7AA86A', 0.6), g, 0, -0.06, 0); const rb = []; for (let i = 0; i <= 30; i++) { const u = i / 30, a = u * Math.PI * 6; rb.push(new THREE.Vector3(Math.cos(a) * 0.045, -0.15 + u * 0.17, Math.sin(a) * 0.045)) } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rb), 80, 0.01, 6), GLD(), g);
      for (const [x, y] of [[0.16, 0.1], [-0.14, 0.14], [0.05, 0.24]]) mesh(sph(0.015, 8, 6), mat('#FFFDF6', 0.2, { clearcoat: 1 }), g, x, y, 0.08, 1, 1, 1, false);
    }
    if (fit.clipboard && !p.prop) { // 手術服：左手抱一塊大病歷夾板（金夾子、紅色心電圖線、事務所綠色十字）
      const g = new THREE.Group(); g.position.set(-0.56, 0.4, 0.18); g.rotation.set(0, 0.4, 0.12); g.scale.setScalar(1.3); body.add(g);
      mesh(new THREE.BoxGeometry(0.38, 0.5, 0.025), mat('#3A6A8A', 0.5), g); mesh(new THREE.BoxGeometry(0.33, 0.42, 0.01), mat('#FFFFFF', 0.6), g, 0, -0.02, 0.016);
      mesh(new THREE.BoxGeometry(0.14, 0.06, 0.04), GLD(), g, 0, 0.25, 0.02);
      const ecg = [[-0.14, 0.06], [-0.07, 0.06], [-0.05, 0.12], [-0.02, -0.02], [0.01, 0.16], [0.04, 0.06], [0.14, 0.06]].map(([x, y]) => new THREE.Vector3(x, y, 0.023));
      mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ecg, false, 'catmullrom', 0.05), 60, 0.007, 5), mat('#D2393F', 0.4), g);
      for (let k = 0; k < 4; k++) mesh(new THREE.BoxGeometry(0.24, 0.012, 0.005), mat('#B8C8D0', 0.6), g, 0, -0.06 - k * 0.05, 0.023, 1, 1, 1, false);
      logoDisk(g, 0.1, 0.15, 0.026, 0.055);
    }
    if (fit.bigStetho) { // 手術服：掛在脖子上的大聽診器（金色聽頭垂在胸前）
      const S2 = mat(fit.stethoColor || '#2A3A4A', 0.35); const L = []; for (let i = 0; i <= 30; i++) { const a = -Math.PI * 0.1 + i / 30 * Math.PI * 1.2; L.push(new THREE.Vector3(Math.cos(a) * 0.24, 0.66 + Math.sin(a) * 0.02, Math.sin(a) * 0.23)) }
      mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.22, 0.66, 0.08), new THREE.Vector3(0.2, 0.5, 0.24), new THREE.Vector3(0.1, 0.36, 0.27)]), 20, 0.018, 8), S2, body);
      mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-0.22, 0.66, 0.08), new THREE.Vector3(-0.2, 0.55, 0.23)]), 12, 0.018, 8), S2, body);
      mesh(new THREE.TorusGeometry(0.24, 0.018, 8, 40, Math.PI), S2, body, 0, 0.66, 0).rotation.x = -Math.PI / 2;
      const hd = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.035, 28), GLD(), body, 0.1, 0.33, 0.28); hd.rotation.x = Math.PI / 2; mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 24), mat('#EEF2F4', 0.3), body, 0.1, 0.33, 0.29).rotation.x = Math.PI / 2;
      mesh(sph(0.03, 10, 8), GLD(), body, -0.2, 0.55, 0.24);
    }
    if (fit.bigTrim && fit.robe) { // 法袍：加寬的彩色前襟、下襬寬邊、肩上斜披的同色寬帶，遠看也認得出顏色
      const T2 = mat(fit.trim, fit.glossTrim ? 0.15 : 0.5, fit.glossTrim ? { clearcoat: 1 } : {});
      for (const s of [-1, 1]) { const st = mesh(new THREE.BoxGeometry(0.11, 0.46, 0.03), T2, body, 0.075 * s, 0.39, 0.27); st.rotation.x = -0.26 }
      const hem = mesh(new THREE.CylinderGeometry(0.345, 0.345, 0.06, 40, 1, true), mat(fit.trim, 0.5, { side: THREE.DoubleSide }), body, 0, 0.16, 0);
      const col = mesh(new THREE.TorusGeometry(0.19, 0.07, 10, 40), T2, body, 0, 0.665, 0.015); col.rotation.x = Math.PI / 2 - 0.15;
      mesh(new THREE.TorusGeometry(0.345, 0.012, 6, 40), GLD(), body, 0, 0.19, 0).rotation.x = Math.PI / 2;
    }
    if (fit.scales && !p.prop) { // 法官：右上方飄著一座小金天秤（不碰頭），秤盤輕輕擺
      const g = new THREE.Group(); g.position.set(0.95, 1.55, 0.1); g.scale.setScalar(0.55); body.add(g); const G = GLD();
      mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.7, 16), G, g, 0, 0, 0); mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.06, 24), G, g, 0, -0.36, 0); mesh(sph(0.06, 14, 10), G, g, 0, 0.42, 0);
      const bm = new THREE.Group(); bm.position.y = 0.33; g.add(bm); mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.8, 10), G, bm, 0, 0, 0).rotation.z = Math.PI / 2;
      for (const s of [-1, 1]) { const pn = new THREE.Group(); pn.position.x = 0.4 * s; bm.add(pn); for (const a of [0, 2.1, 4.2]) { const c = mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.3, 4), G, pn, Math.cos(a) * 0.06, -0.15, Math.sin(a) * 0.06); c.rotation.set(Math.sin(a) * 0.2, 0, -Math.cos(a) * 0.2) } mesh(new THREE.SphereGeometry(0.14, 24, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#F2C14E', 0.2, { metalness: 0.75, side: THREE.DoubleSide }), pn, 0, -0.29, 0, 1, 0.45, 1); fx.push(t => { pn.rotation.z = -bm.rotation.z }) }
      fx.push(t => { bm.rotation.z = Math.sin(t / 900) * 0.12; g.position.y = 1.55 + Math.sin(t / 700) * 0.04 });
    }
    if (fit.magnifier && !p.prop) { // 檢察官：比臉還大的金框放大鏡（右手外側）
      const g = new THREE.Group(); g.position.set(0.8, 0.2, 0.18); g.rotation.z = -0.38; body.add(g); const G = GLD();
      mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.6, 16), mat('#2A1E3A', 0.4), g, 0, 0.3, 0); mesh(new THREE.TorusGeometry(0.05, 0.015, 6, 16), G, g, 0, 0.6, 0).rotation.x = Math.PI / 2;
      mesh(new THREE.TorusGeometry(0.3, 0.04, 12, 48), G, g, 0, 0.94, 0);
      mesh(new THREE.CircleGeometry(0.29, 48), new THREE.MeshPhysicalMaterial({ color: '#DDEEFF', transparent: true, opacity: 0.35, roughness: 0.02, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), g, 0, 0.94, 0, 1, 1, 1, false);
      const hl = mesh(new THREE.TorusGeometry(0.2, 0.012, 6, 24, Math.PI * 0.4), mat('#FFFFFF', 0.1), g, 0, 0.94, 0.01, 1, 1, 1, false); hl.rotation.z = Math.PI * 0.55;
    }
    if (fit.shield && !p.prop) { // 公設辯護人：左手一面大盾牌（綠底金邊、中間金色天秤）
      const g = new THREE.Group(); g.position.set(-0.78, 0.36, 0.2); g.rotation.y = 0.5; g.scale.setScalar(1.25); body.add(g); const G = GLD();
      const sh = new THREE.Shape(); sh.moveTo(0, 0.32); sh.quadraticCurveTo(0.18, 0.3, 0.26, 0.24); sh.lineTo(0.24, -0.02); sh.quadraticCurveTo(0.2, -0.24, 0, -0.36); sh.quadraticCurveTo(-0.2, -0.24, -0.24, -0.02); sh.lineTo(-0.26, 0.24); sh.quadraticCurveTo(-0.18, 0.3, 0, 0.32);
      mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.02, curveSegments: 24 }), mat(fit.shield, 0.4), g, 0, 0, -0.03);
      const ed = new THREE.Path(sh.getPoints(60)); const pts = sh.getPoints(60).map(v => new THREE.Vector3(v.x, v.y, 0.05)); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 120, 0.022, 8, true), G, g);
      const em = new THREE.Group(); em.position.set(0, 0.0, 0.06); g.add(em); mesh(new THREE.BoxGeometry(0.02, 0.3, 0.02), G, em, 0, 0, 0); mesh(new THREE.BoxGeometry(0.3, 0.02, 0.02), G, em, 0, 0.12, 0); for (const s of [-1, 1]) { mesh(new THREE.SphereGeometry(0.06, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), G, em, 0.14 * s, 0.02, 0, 1, 0.5, 1) } mesh(new THREE.BoxGeometry(0.14, 0.02, 0.02), G, em, 0, -0.15, 0);
    }
    if (fit.lawBook && !p.prop) { // 律師：左手抱一本超厚的六法全書（深藍皮面、燙金書名、金色書角）
      const g = new THREE.Group(); g.position.set(-0.82, 0.3, 0.2); g.rotation.set(0, 0.55, 0.1); g.scale.setScalar(1.3); body.add(g); const G = GLD(), C = mat(fit.lawBook, 0.45);
      mesh(new THREE.BoxGeometry(0.355, 0.47, 0.168), mat('#FFF8EA', 0.7), g, 0.01, 0, 0);
      mesh(new THREE.BoxGeometry(0.4, 0.52, 0.03), C, g, 0, 0, 0.1); mesh(new THREE.BoxGeometry(0.4, 0.52, 0.03), C, g, 0, 0, -0.1); mesh(new THREE.BoxGeometry(0.032, 0.52, 0.23), C, g, -0.184, 0, 0);
      for (const [x, y] of [[0.17, 0.23], [0.17, -0.23]]) { mesh(new THREE.BoxGeometry(0.075, 0.075, 0.012), G, g, x, y, 0.121, 1, 1, 1, false); mesh(new THREE.BoxGeometry(0.075, 0.075, 0.012), G, g, x, y, -0.121, 1, 1, 1, false) }
      if (typeof document !== 'undefined') { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 320; const q = cv.getContext('2d'); q.fillStyle = fit.lawBook; q.fillRect(0, 0, 256, 320); q.strokeStyle = '#E2B65A'; q.lineWidth = 6; q.strokeRect(14, 14, 228, 292); q.fillStyle = '#E8C46A'; q.font = '900 62px WYRound,"Noto Serif CJK TC",serif'; q.textAlign = 'center'; q.fillText('LAW', 128, 130); q.fillText('CODE', 128, 210); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; mesh(new THREE.PlaneGeometry(0.38, 0.5), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.45 }), g, 0, 0, 0.117, 1, 1, 1, false) }
      for (const y of [0.18, 0, -0.18]) mesh(new THREE.BoxGeometry(0.012, 0.025, 0.2), G, g, -0.203, y, 0, 1, 1, 1, false);
    }
    if (fit.quill && !p.prop) { // 書記官：比人還高的金色羽毛筆（右手外側）＋左手一卷長長的紀錄卷軸
      const g = new THREE.Group(); g.position.set(0.84, 0.02, 0.16); g.rotation.z = -0.14; body.add(g); const G = GLD();
      const nib = mesh(new THREE.ConeGeometry(0.04, 0.18, 12), G, g, 0, 0.09, 0); nib.rotation.x = Math.PI;
      mesh(new THREE.CylinderGeometry(0.02, 0.035, 0.9, 10), mat('#F6F0E6', 0.5), g, 0, 0.62, 0);
      const fs = new THREE.Shape(); fs.moveTo(0, 0); fs.quadraticCurveTo(0.22, 0.3, 0.06, 0.95); fs.quadraticCurveTo(-0.02, 0.6, -0.14, 0.3); fs.quadraticCurveTo(-0.06, 0.12, 0, 0);
      const fm = mesh(new THREE.ShapeGeometry(fs, 20), mat(fit.quill, 0.6, { side: THREE.DoubleSide }), g, 0, 0.55, 0); for (let k = 0; k < 9; k++) { const y = 0.62 + k * 0.09; mesh(new THREE.BoxGeometry(0.16 - k * 0.012, 0.008, 0.012), mat('#FFFFFF', 0.5), g, 0.02, y, 0.005, 1, 1, 1, false).rotation.z = 0.5 }
      sway.push([fm, 0.4]);
      const sc2 = new THREE.Group(); sc2.position.set(-0.8, 0.3, 0.22); sc2.rotation.set(0, 0.3, 0.1); body.add(sc2);
      for (const y of [0.2, -0.2]) { mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.4, 20), mat('#F4E6C8', 0.6), sc2, 0, y, 0).rotation.z = Math.PI / 2; for (const s of [-1, 1]) mesh(sph(0.04, 10, 8), G, sc2, 0.22 * s, y, 0) }
      mesh(new THREE.PlaneGeometry(0.38, 0.4), mat('#FBF2DC', 0.6, { side: THREE.DoubleSide }), sc2, 0, 0, 0.05); for (let k = 0; k < 5; k++) mesh(new THREE.BoxGeometry(0.26, 0.012, 0.004), mat('#5A4A6A', 0.6), sc2, 0, 0.12 - k * 0.06, 0.055, 1, 1, 1, false);
    }
    if (fit.iceCoat) { // 冰晶長大衣：落地長大衣（冰藍漸層、白色毛邊），肩上兩叢冰晶肩飾
      const L = fit.iceCoat; let cm = mat(L, 0.35, { side: THREE.DoubleSide, clearcoat: 0.5 });
      if (typeof document !== 'undefined') { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const q = cv.getContext('2d'); const gr = q.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#A8D6F0'); gr.addColorStop(1, L); q.fillStyle = gr; q.fillRect(0, 0, 256, 256); q.strokeStyle = 'rgba(255,255,255,.85)'; q.lineWidth = 1.6; for (let k = 0; k < 26; k++) { const x = (k * 71) % 256, y = (k * 37 + (k % 3) * 11) % 256, R = 8 + (k % 3) * 5; for (let j = 0; j < 6; j++) { const a = j * Math.PI / 3; q.beginPath(); q.moveTo(x, y); q.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); q.moveTo(x + Math.cos(a) * R * 0.55, y + Math.sin(a) * R * 0.55); q.lineTo(x + Math.cos(a + 0.5) * R * 0.85, y + Math.sin(a + 0.5) * R * 0.85); q.moveTo(x + Math.cos(a) * R * 0.55, y + Math.sin(a) * R * 0.55); q.lineTo(x + Math.cos(a - 0.5) * R * 0.85, y + Math.sin(a - 0.5) * R * 0.85); q.stroke() } } q.strokeStyle = 'rgba(200,220,240,.9)'; q.lineWidth = 3; for (let x = 0; x < 256; x += 64) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x, 256); q.stroke() } q.fillStyle = 'rgba(255,255,255,.9)'; for (let k = 0; k < 60; k++) { q.beginPath(); q.arc((k * 53) % 256, (k * 97) % 256, 1.2, 0, 7); q.fill() } const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; cm = new THREE.MeshPhysicalMaterial({ map: tx, roughness: 0.35, clearcoat: 0.6, side: THREE.DoubleSide }) }
      const c = mesh(new THREE.CylinderGeometry(0.25, fit.iceFlare ? 0.48 : 0.36, 0.62, 40, 1, true), cm, body, 0, 0.3, 0);
      { const lc = mesh(new THREE.CylinderGeometry(0.27, fit.iceFlare ? 0.62 : 0.52, 0.72, 48, 1, true, Math.PI * 0.5, Math.PI), new THREE.MeshPhysicalMaterial({ map: cm.map || null, color: '#DDF2FF', transparent: true, opacity: 0.45, roughness: 0.1, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), body, 0, 0.3, -0.02); lc.castShadow = false; const le = mesh(new THREE.TorusGeometry(fit.iceFlare ? 0.62 : 0.52, 0.018, 6, 48, Math.PI), mat('#F4FAFF', 0.1, { metalness: 0.8 }), body, 0, -0.06, -0.02); le.rotation.set(Math.PI / 2, 0, Math.PI); for (let k = 0; k < 7; k++) { const a2 = Math.PI * 1.1 + k / 6 * Math.PI * 0.8; const sf = new THREE.Group(); sf.position.set(Math.cos(a2) * 0.42, 0.25 + (k % 2) * 0.18, Math.sin(a2) * 0.42); sf.lookAt(Math.cos(a2) * 2, sf.position.y, Math.sin(a2) * 2); body.add(sf); for (let j = 0; j < 3; j++) mesh(new THREE.BoxGeometry(0.12, 0.012, 0.008), mat('#FFFFFF', 0.2, { emissive: new THREE.Color('#BFE7F5'), emissiveIntensity: 0.4 }), sf, 0, 0, 0, 1, 1, 1, false).rotation.z = j * Math.PI / 3 } }
      const fur = mesh(new THREE.TorusGeometry(fit.iceFlare ? 0.48 : 0.36, 0.035, 8, 48), mat('#FFFFFF', 0.95), body, 0, 0.0, 0); fur.rotation.x = Math.PI / 2;
      const col = mesh(new THREE.TorusGeometry(0.2, 0.07, 10, 40), mat('#FFFFFF', 0.95), body, 0, 0.66, 0); col.rotation.x = Math.PI / 2;
      for (const y of [0.52, 0.42, 0.32]) mesh(new THREE.OctahedronGeometry(0.04), new THREE.MeshPhysicalMaterial({ color: '#E8F8FF', roughness: 0.02, clearcoat: 1, emissive: '#9AD8FF', emissiveIntensity: 0.4 }), body, 0, y, 0.26, 1, 1.3, 0.6, false); { const br = new THREE.Group(); br.position.set(-0.13, 0.56, 0.24); body.add(br); for (let j = 0; j < 6; j++) { const a = j * Math.PI / 3; mesh(new THREE.BoxGeometry(0.11, 0.012, 0.01), mat('#F4FAFF', 0.1, { metalness: 0.8 }), br, 0, 0, 0, 1, 1, 1, false).rotation.z = a } mesh(new THREE.OctahedronGeometry(0.025), mat('#9AD8FF', 0.05, { clearcoat: 1 }), br, 0, 0, 0.01, 1, 1, 1, false) } const bl = mesh(new THREE.TorusGeometry(0.255, 0.018, 6, 40), mat('#F4FAFF', 0.1, { metalness: 0.8 }), body, 0, 0.44, 0); bl.rotation.x = Math.PI / 2;
      const IM = new THREE.MeshPhysicalMaterial({ color: '#D8F2FF', roughness: 0.05, clearcoat: 1, emissive: '#9AD8FF', emissiveIntensity: 0.2 });
      for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(s * 0.24, 0.68, 0); g.rotation.z = -s * 0.5; body.add(g); for (const [x, h, r, rz] of [[0, 0.3, 0.05, 0], [0.06, 0.22, 0.04, -0.4], [-0.06, 0.22, 0.04, 0.4]]) { const cr = mesh(new THREE.CylinderGeometry(0, r, h, 6), IM, g, x + Math.sin(-rz) * h / 2, Math.cos(rz) * h / 2, 0); cr.rotation.z = rz } }
    }
    if (fit.iceStaff && !p.prop) { // 冰晶男款：比人還高的冰晶杖，頂端一顆大冰晶慢慢轉
      const g = new THREE.Group(); g.position.set(0.9, 0, 0.16); g.rotation.z = -0.1; body.add(g);
      mesh(new THREE.CylinderGeometry(0.03, 0.04, 1.45, 12), mat('#F4FAFF', 0.2, { metalness: 0.6 }), g, 0, 0.72, 0); for (const y of [0.4, 1.0, 1.4]) mesh(new THREE.TorusGeometry(0.045, 0.012, 6, 16), mat('#BFE7F5', 0.2, { metalness: 0.6 }), g, 0, y, 0).rotation.x = Math.PI / 2;
      const cr = mesh(new THREE.OctahedronGeometry(0.2), new THREE.MeshPhysicalMaterial({ color: '#CFF0FF', roughness: 0.02, clearcoat: 1, emissive: '#7AC8F0', emissiveIntensity: 0.35, transparent: true, opacity: 0.9 }), g, 0, 1.68, 0, 0.8, 1.4, 0.8);
      fx.push(t => { cr.rotation.y = t / 900 });
    }
    if (fit.iceOrb && !p.prop) { // 冰晶女款：雙手捧一顆雪花水晶球（裡面雪花會飄）
      const g = new THREE.Group(); g.position.set(0, 0.26, 0.4); g.scale.setScalar(1.05); body.add(g);
      mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.08, 28), mat('#F4FAFF', 0.2, { metalness: 0.6 }), g, 0, -0.04, 0);
      mesh(new THREE.SphereGeometry(0.17, 32, 24), new THREE.MeshPhysicalMaterial({ color: '#E8F8FF', transparent: true, opacity: 0.35, roughness: 0.02, clearcoat: 1, depthWrite: false }), g, 0, 0.16, 0, 1, 1, 1, false);
      const fl = []; for (let k = 0; k < 10; k++) { const m = mesh(sph(0.015, 6, 5), mat('#FFFFFF', 0.4), g, 0, 0, 0, 1, 1, 1, false); fl.push(m) }
      fx.push(t => fl.forEach((m, k) => { const u = ((t / 3000 + k / 10) % 1), a = k * 2.3; m.position.set(Math.cos(a) * 0.09, 0.28 - u * 0.24, Math.sin(a) * 0.09) }));
      mesh(new THREE.OctahedronGeometry(0.04), mat('#BFE7F5', 0.05, { clearcoat: 1 }), g, 0, 0.1, 0, 1, 1.4, 1);
    }
    if (fit.goldVine) { // 花園外套：金線刺繡藤蔓（沿前襟往上長，帶小葉子）＋肩上一大朵花
      const G = GLD(); for (const s of [-1, 1]) { const pts = []; for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push(new THREE.Vector3(s * (0.12 + Math.sin(u * 9) * 0.03), 0.26 + u * 0.38, 0.245 - u * 0.03)) } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.009, 5), G, body); for (let k = 1; k < 6; k++) { const q = pts[k * 2]; const l = mesh(sph(0.02, 8, 6), G, body, q.x + s * 0.02, q.y, q.z + 0.005, 1.6, 0.6, 0.4, false); l.rotation.z = s * 0.6 } }
      const hem = mesh(new THREE.TorusGeometry(0.25, 0.012, 6, 40), G, body, 0, 0.29, 0); hem.rotation.x = Math.PI / 2;
      flowerBig(body, -0.2, 0.64, 0.12, 0.11, fit.shoulderFlower || '#E86A8A');
    }
    if (fit.wateringCan && !p.prop) { // 花園男款：大金色澆水壺（長壺嘴、蓮蓬頭），會滴出水珠
      const g = new THREE.Group(); g.position.set(0.6, 0.36, 0.18); g.rotation.y = -0.4; g.scale.setScalar(1.35); body.add(g); const G = mat('#E2B65A', 0.25, { metalness: 0.65 });
      mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.26, 28), G, g); mesh(new THREE.TorusGeometry(0.15, 0.015, 6, 28), mat('#2E6A4A', 0.4), g, 0, 0.0, 0).rotation.x = Math.PI / 2;
      const hd = mesh(new THREE.TorusGeometry(0.1, 0.018, 8, 20, Math.PI), G, g, -0.1, 0.18, 0); hd.rotation.z = 0.4;
      const sp = mesh(new THREE.CylinderGeometry(0.02, 0.035, 0.42, 12), G, g, 0.28, 0.12, 0); sp.rotation.z = -1.0; const rose = mesh(new THREE.CylinderGeometry(0.06, 0.03, 0.05, 16), G, g, 0.46, 0.25, 0); rose.rotation.z = -1.0;
      const dr = []; for (let k = 0; k < 4; k++) dr.push(mesh(sph(0.016, 8, 6), mat('#9AD8FF', 0.1, { clearcoat: 1 }), g, 0.5, 0.2, 0, 1, 1.4, 1, false)); fx.push(t => dr.forEach((m, k) => { const u = ((t / 900 + k / 4) % 1); m.position.set(0.5 + u * 0.04, 0.22 - u * 0.4, (k - 1.5) * 0.02) }));
    }
    if (fit.flowerBasket && !p.prop) { // 花園女款：手提一大籃花（金色提把、籃裡滿滿的花）
      const g = new THREE.Group(); g.position.set(-0.58, 0.28, 0.2); g.scale.setScalar(1.35); body.add(g); const B = mat('#F2E2C0', 0.7);
      mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.18, 28, 1, true), mat('#F2E2C0', 0.7, { side: THREE.DoubleSide }), g); mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.02, 28), B, g, 0, -0.09, 0);
      for (const y of [-0.05, 0.02, 0.08]) mesh(new THREE.TorusGeometry(0.17 + y * 0.25, 0.012, 6, 28), mat('#C8A060', 0.6), g, 0, y, 0).rotation.x = Math.PI / 2;
      mesh(new THREE.TorusGeometry(0.19, 0.016, 8, 28, Math.PI), GLD(), g, 0, 0.09, 0);
      const FC = ['#E86A8A', '#F2C14E', '#FFFFFF', '#B08AE0', '#F7A8C0', '#E86A8A', '#FFFFFF']; FC.forEach((c, k) => { const a = k / FC.length * Math.PI * 2, r = k ? 0.11 : 0; flowerBig(g, Math.cos(a) * r, 0.11, Math.sin(a) * r, 0.065, c, true) });
    }
    if (fit.shipWheel && !p.prop) { // 遊艇男款：一個大舵輪（白色輪框、金色握把與中心）
      const g = new THREE.Group(); g.position.set(0.86, 0.36, 0.16); g.rotation.y = -0.6; g.scale.setScalar(1.1); body.add(g); const W = mat('#FFFFFF', 0.35, { clearcoat: 0.6 }), G = GLD();
      mesh(new THREE.TorusGeometry(0.28, 0.035, 10, 40), W, g); mesh(new THREE.TorusGeometry(0.12, 0.03, 8, 28), W, g); mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 20), G, g, 0, 0, 0).rotation.x = Math.PI / 2;
      for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; const sp = mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.48, 8), W, g, Math.cos(a) * 0.2, Math.sin(a) * 0.2, 0); sp.rotation.z = a - Math.PI / 2; const hd = mesh(new THREE.CapsuleGeometry(0.03, 0.08, 6, 10), G, g, Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0); hd.rotation.z = a - Math.PI / 2 }
      fx.push(t => { g.rotation.z = Math.sin(t / 1400) * 0.3 });
    }
    if (fit.lifebuoy && !p.prop) { // 遊艇女款：手拿一個紅白救生圈（金色繩子）
      const g = new THREE.Group(); g.position.set(-0.86, 0.32, 0.2); g.rotation.y = 0.6; g.scale.setScalar(1.15); body.add(g);
      for (let k = 0; k < 4; k++) { const t = mesh(new THREE.TorusGeometry(0.22, 0.075, 14, 20, Math.PI / 2), mat(k % 2 ? '#FFFFFF' : '#D2393F', 0.35, { clearcoat: 0.6 }), g); t.rotation.z = k * Math.PI / 2 }
      for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2 + Math.PI / 4; const r = mesh(new THREE.TorusGeometry(0.08, 0.012, 6, 16), GLD(), g, Math.cos(a) * 0.22, Math.sin(a) * 0.22, 0); r.rotation.y = Math.PI / 2; r.rotation.x = a }
    }
    if (fit.sailorCollar) { // 遊艇女款：大水手領（深藍、兩條白線）＋金色領巾扣
      const N = mat('#1F2E5C', 0.45); const c = mesh(new THREE.CylinderGeometry(0.2, 0.36, 0.18, 40, 1, true, Math.PI * 0.6, Math.PI * 0.8), mat('#1F2E5C', 0.45, { side: THREE.DoubleSide }), body, 0, 0.6, 0);
      for (const r of [0.31, 0.34]) { const l = mesh(new THREE.TorusGeometry(r, 0.008, 4, 40, Math.PI * 0.8), mat('#FFFFFF', 0.5), body, 0, 0.53, 0); l.rotation.set(Math.PI / 2, 0, Math.PI * 1.1) }
      for (const s of [-1, 1]) { const f = mesh(new THREE.BoxGeometry(0.12, 0.2, 0.02), N, body, s * 0.1, 0.55, 0.22); f.rotation.z = s * 0.5 }
      mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.03, 20), GLD(), body, 0, 0.5, 0.25).rotation.x = Math.PI / 2;
    }
    if (fit.pocketWatch && !p.prop) { // 絲絨男款：手拿一只大金懷錶（打開的錶蓋、指針會走）
      const g = new THREE.Group(); g.position.set(0.88, 0.4, 0.22); g.rotation.y = -0.4; g.scale.setScalar(1.5); body.add(g); const G = mat('#F2C14E', 0.2, { metalness: 0.75 });
      mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 36), G, g, 0, 0, 0).rotation.x = Math.PI / 2; mesh(new THREE.CircleGeometry(0.135, 36), mat('#FFFDF6', 0.4), g, 0, 0, 0.027, 1, 1, 1, false);
      const lid = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.02, 36), G, g, 0, 0.17, -0.06); lid.rotation.x = Math.PI / 2 + 0.7;
      mesh(new THREE.TorusGeometry(0.035, 0.012, 6, 16), G, g, 0, 0.19, 0); mesh(sph(0.025, 10, 8), G, g, 0, 0.17, 0);
      for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; mesh(new THREE.BoxGeometry(0.008, k % 3 ? 0.012 : 0.025, 0.004), mat('#2A2030', 0.4), g, Math.sin(a) * 0.115, Math.cos(a) * 0.115, 0.029, 1, 1, 1, false).rotation.z = -a }
      const hh = new THREE.Group(); hh.position.z = 0.03; g.add(hh); mesh(new THREE.BoxGeometry(0.01, 0.07, 0.004), mat('#2A2030', 0.4), hh, 0, 0.035, 0, 1, 1, 1, false); const mh = new THREE.Group(); mh.position.z = 0.032; g.add(mh); mesh(new THREE.BoxGeometry(0.007, 0.1, 0.004), mat('#8E1F2E', 0.4), mh, 0, 0.05, 0, 1, 1, 1, false);
      fx.push(t => { mh.rotation.z = -t / 2000; hh.rotation.z = -t / 24000 });
    }
    if (fit.handMirror && !p.prop) { // 絲絨女款：一面大金框手鏡
      const g = new THREE.Group(); g.position.set(-0.9, 0.16, 0.2); g.rotation.set(0, 0.5, 0.15); g.scale.setScalar(1.3); body.add(g); const G = GLD();
      mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.32, 12), G, g, 0, 0.16, 0); mesh(new THREE.TorusGeometry(0.17, 0.03, 10, 40), G, g, 0, 0.5, 0, 1, 1.2, 1);
      mesh(new THREE.CircleGeometry(0.16, 40), mat('#E8F4FF', 0.02, { metalness: 0.9 }), g, 0, 0.5, 0.005, 1, 1.2, 1, false); mesh(new THREE.CircleGeometry(0.17, 40), mat('#6A1E2E', 0.5), g, 0, 0.5, -0.006, 1, 1.2, 1, false).rotation.y = Math.PI;
      for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; mesh(sph(0.018, 8, 6), mat('#FFFDF6', 0.15, { clearcoat: 1 }), g, Math.cos(a) * 0.2, 0.5 + Math.sin(a) * 0.24, 0.01, 1, 1, 1, false) }
    }
    if (fit.velvet) { // 絲絨外套：酒紅絲絨（有光澤）、黑緞面大翻領、金鈕扣；女款外加絲絨披肩短斗篷
      let V = mat(fit.velvet, 0.5, { sheen: 1, sheenColor: new THREE.Color('#E08090') }); if (typeof document !== 'undefined') { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const q = cv.getContext('2d'); q.fillStyle = fit.velvet; q.fillRect(0, 0, 256, 256); q.strokeStyle = 'rgba(232,196,106,.85)'; q.lineWidth = 2.5; for (let y = 0; y < 256; y += 64) for (let x = 0; x < 256; x += 64) { const ox = x + ((y / 64) % 2) * 32; q.beginPath(); q.moveTo(ox, y + 8); q.bezierCurveTo(ox + 22, y + 20, ox + 22, y + 44, ox, y + 56); q.bezierCurveTo(ox - 22, y + 44, ox - 22, y + 20, ox, y + 8); q.stroke(); q.beginPath(); q.arc(ox, y + 32, 5, 0, 7); q.stroke() } const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(2, 1); V = new THREE.MeshPhysicalMaterial({ map: tx, roughness: 0.5, sheen: 1, sheenColor: new THREE.Color('#E08090') }) }
      mesh(cap(0.237, 0.08), V, body, 0, 0.5, 0, 1.03, 0.99, 0.95);
      for (const s of [-1, 1]) { const l = mesh(new THREE.BoxGeometry(0.16, 0.3, 0.025), mat('#16161C', 0.2, { clearcoat: 1 }), body, 0.11 * s, 0.55, 0.23); l.rotation.z = 0.5 * s; l.rotation.x = -0.15 }
      for (const y of [0.46, 0.38]) mesh(sph(0.03, 12, 10), GLD(), body, 0, y, 0.25, 1, 1, 0.6, false);
      if (fit.velvetCapelet) { const c = mesh(new THREE.CylinderGeometry(0.22, 0.4, 0.26, 40, 1, true), mat(fit.velvet, 0.5, { side: THREE.DoubleSide, sheen: 1 }), body, 0, 0.56, 0); const e = mesh(new THREE.TorusGeometry(0.4, 0.016, 6, 48), GLD(), body, 0, 0.43, 0); e.rotation.x = Math.PI / 2 }
    }
    if (fit.lionTail) { // 舞獅：五彩毛球尾巴（從背後往上翹，尾端一大團）
      const TC = ['#F2C14E', '#2EA86A', '#3A8AD8', '#FFFFFF', '#FF8AB8', '#E8323E'];
      const tg = new THREE.Group(); tg.position.set(0, 0.25, -0.35); body.add(tg); sway.push([tg, 0]);
      const cv = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.1, 0.0, -0.35), new THREE.Vector3(0.22, 0.25, -0.62), new THREE.Vector3(0.3, 0.6, -0.68)]);
      for (let k = 0; k <= 8; k++) { const q = cv.getPoint(k / 8); mesh(sph(0.07 + k * 0.006, 12, 10), mat(TC[k % 6], 0.85), tg, q.x, q.y, q.z) }
      for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, b = (k % 3) * 0.6; mesh(sph(0.1, 12, 10), mat(TC[k % 6], 0.85), tg, 0.3 + Math.cos(a) * 0.14 * Math.cos(b), 0.7 + Math.sin(b) * 0.1, -0.68 + Math.sin(a) * 0.14) }
    }
    if (fit.bigPen && !p.prop) { // 拐杖級的金色大鋼筆（右手外側直拿）
      const g = new THREE.Group(); g.position.set(0.5, 0.05, 0.14); g.rotation.z = -0.1; body.add(g);
      mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.1, 20), mat(fit.bigPen, 0.25, { clearcoat: 1 }), g, 0, 0.7, 0);
      mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.08, 20), GLD(), g, 0, 1.0, 0); mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.05, 20), GLD(), g, 0, 0.45, 0);
      mesh(sph(0.065, 16, 10), mat(fit.bigPen, 0.25), g, 0, 1.25, 0);
      mesh(new THREE.BoxGeometry(0.03, 0.42, 0.03), GLD(), g, 0.07, 1.02, 0);
      const nib = mesh(new THREE.ConeGeometry(0.06, 0.22, 20), GLD(), g, 0, 0.04, 0); nib.rotation.x = Math.PI;
    }
    if (fit.folio) { // 大皮革文件夾（左手外側，金色封蠟章）
      const g = new THREE.Group(); g.position.set(-0.5, 0.36, 0.08); g.rotation.set(0, 0.35, 0.1); body.add(g);
      mesh(new THREE.BoxGeometry(0.46, 0.56, 0.08), mat(fit.folio, 0.45), g);
      mesh(new THREE.BoxGeometry(0.42, 0.52, 0.085), mat('#FFF8EC', 0.6), g, 0.015, 0, 0);
      mesh(new THREE.BoxGeometry(0.47, 0.57, 0.04), mat(fit.folio, 0.45), g, 0, 0, 0.03);
      mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.025, 24), mat('#B8282E', 0.4), g, 0.1, -0.12, 0.06).rotation.x = Math.PI / 2;
      mesh(new THREE.BoxGeometry(0.3, 0.03, 0.01), GLD(), g, 0, 0.16, 0.055);
    }
    if (fit.pearls) { // 大顆珍珠項鍊（垂到胸前、比脖子寬）
      for (let k = 0; k < 15; k++) { const a = Math.PI * 0.08 + k / 14 * Math.PI * 0.84; mesh(sph(0.042, 14, 10), mat('#FFFDF6', 0.15, { clearcoat: 1 }), body, Math.cos(a) * 0.2, 0.62 - Math.sin(a) * 0.12, 0.2 + Math.sin(a) * 0.04, 1, 1, 1, false) }
    }
    if (fit.wings) { // 可愛的大翅膀：一團團圓潤羽毛排成三層，最外圈金色羽尖，從背後腰部往兩側張開
      const W = mat('#FFFFFF', 0.55), W2 = mat('#FFF6F0', 0.6), TP = mat(fit.wingTip || '#F6D88A', 0.35);
      for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(s * 0.22, 0.46, -0.3); g.rotation.set(0.1, s * 0.5, 0); g.scale.setScalar(1.75); body.add(g);
        const rows = [[6, 0.1, 0.12], [5, 0.02, 0.1], [4, -0.06, 0.08]];
        rows.forEach(([n, y0, r], ri) => { for (let k = 0; k < n; k++) { const u = k / (n - 1); const x = s * (0.08 + u * (0.62 - ri * 0.12)); const y = y0 + Math.sin(u * Math.PI * 0.85) * (0.32 - ri * 0.08) - u * u * 0.08; const tip = ri === 0 && k >= n - 2; mesh(sph(r * (1 - u * 0.25), 16, 12), tip ? TP : (ri === 1 ? W2 : W), g, x, y, -ri * 0.02, 1.15, 1, 0.6) } });
        mesh(sph(0.13, 16, 12), W, g, s * 0.06, 0.06, 0.02, 1, 1, 0.7);
        sway.push([g, s]) }
    }
    if (fit.halo) { const hm = new THREE.MeshStandardMaterial({ color: '#FFE08A', emissive: '#FFC83A', emissiveIntensity: 0.9, metalness: 0.3, roughness: 0.25 }); const hg = new THREE.Group(); hg.position.set(0, 0.98, -0.05); hg.rotation.x = Math.PI / 2 - 0.25; head.add(hg); mesh(new THREE.TorusGeometry(0.42, 0.055, 12, 48), hm, hg, 0, 0, 0, 1, 1, 1, false); const sp = []; for (let k = 0; k < 6; k++) { const st = mesh(new THREE.ExtrudeGeometry(STAR(0.05, 0.022), { depth: 0.01, bevelEnabled: false }), hm, hg, 0, 0, 0, 1, 1, 1, false); st.rotation.x = -Math.PI / 2; sp.push(st) } fx.push(t => { hm.emissiveIntensity = 0.75 + Math.sin(t / 380) * 0.3; sp.forEach((st, k) => { const a = t / 1400 + k / 6 * Math.PI * 2; st.position.set(Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0.02); st.scale.setScalar(0.8 + 0.4 * Math.abs(Math.sin(t / 300 + k))) }) }) }
    if (fit.bow && !p.prop) { // 金色小弓＋箭（箭頭用星星，不用愛心）
      const g = new THREE.Group(); g.position.set(-0.5, 0.48, 0.12); g.rotation.set(0, 0.2, 0.1); body.add(g);
      const arc = mesh(new THREE.TorusGeometry(0.42, 0.03, 8, 32, Math.PI * 0.9), GLD(), g, 0, 0, 0); arc.rotation.z = Math.PI / 2 + Math.PI * 0.05;
      mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.8, 4), mat('#FFFFFF', 0.5), g, 0.0, 0, 0);
      const ar = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.8, 6), mat(fit.bow, 0.4), g, 0.2, 0, 0.02); ar.rotation.z = Math.PI / 2;
      mesh(new THREE.ExtrudeGeometry(STAR(0.09, 0.04), { depth: 0.02, bevelEnabled: false }), GLD(), g, 0.63, 0, 0.01);
    }
    if (fit.tutu) { for (let l = 0; l < 3; l++) { const t = mesh(new THREE.CylinderGeometry(0.24, 0.42 - l * 0.04, 0.12, 24, 1, true), mat(fit.tutu, 0.85, { side: THREE.DoubleSide }), body, 0, 0.32 - l * 0.06, 0); const q = t.geometry.attributes.position; for (let i = 0; i < q.count; i++) if (q.getY(i) < 0) { const a = Math.atan2(q.getZ(i), q.getX(i)); q.setY(i, q.getY(i) + Math.sin(a * 9) * 0.03) } t.geometry.computeVertexNormals() } }
    if (fit.toga) { const sa = mesh(new THREE.BoxGeometry(0.12, 0.6, 0.02), GLD(), body, 0, 0.5, 0.215); sa.rotation.z = -0.6 }
    if (fit.robeStars) { // 魔法袍上的大星星
      for (const [x, y, z, r, ry] of [[0.12, 0.48, 0.25, 0.07, 0], [-0.1, 0.3, 0.28, 0.06, 0], [0.16, 0.2, 0.28, 0.05, 0], [0, 0.45, -0.27, 0.09, Math.PI], [-0.18, 0.25, -0.27, 0.06, Math.PI]]) { const m = mesh(new THREE.ExtrudeGeometry(STAR(r, r * 0.45), { depth: 0.012, bevelEnabled: false }), GLD(), body, x, y, z, 1, 1, 1, false); m.rotation.y = ry }
    }
    if (fit.spellbook) { // 浮在身旁的魔法書
      const g = new THREE.Group(); g.position.set(-0.62, 0.55, 0.2); g.rotation.set(1.0, 0.35, 0.1); body.add(g); g.userData.float = 1;
      for (const s of [-1, 1]) { const pg = mesh(new THREE.BoxGeometry(0.28, 0.02, 0.38), mat('#FFF6E0', 0.6), g, s * 0.14, 0.02, 0); pg.rotation.z = s * -0.15; const cv = mesh(new THREE.BoxGeometry(0.3, 0.02, 0.4), mat(fit.spellbook, 0.45), g, s * 0.15, -0.01, 0); cv.rotation.z = s * -0.15 }
      for (let k = 0; k < 4; k++) mesh(new THREE.ExtrudeGeometry(STAR(0.05, 0.02), { depth: 0.01, bevelEnabled: false }), mat('#FFE07A', 0.3, { emissive: new THREE.Color('#FFC83A'), emissiveIntensity: 0.6 }), g, -0.15 + k * 0.1, 0.12 + (k % 2) * 0.08, 0.05 - k * 0.03, 1, 1, 1, false);
    }
    if (fit.wand && !p.prop) { const g = new THREE.Group(); g.position.set(0.48, 0.3, 0.16); g.rotation.z = -0.25; body.add(g); mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.9, 10), mat('#2A2030', 0.3), g, 0, 0.45, 0); for (const y of [0.15, 0.75]) mesh(new THREE.TorusGeometry(0.035, 0.012, 6, 14), GLD(), g, 0, y, 0).rotation.x = Math.PI / 2; const cr = mesh(new THREE.OctahedronGeometry(0.1), new THREE.MeshPhysicalMaterial({ color: fit.wand, roughness: 0.05, clearcoat: 1, emissive: new THREE.Color(fit.wand), emissiveIntensity: 0.45 }), g, 0, 0.98, 0); cr.scale.y = 1.5 }
    if (fit.lionCape) { // 獅身布：背後一片有流蘇的披片
      let capeM = mat(fit.lionCape, 0.6, { side: THREE.DoubleSide }); if (typeof document !== 'undefined') { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 192; const q = cv.getContext('2d'); const RC = ['#E8323E', '#F2C14E', '#2EA86A', '#3A8AD8', '#FF8AB8']; for (let r = 0; r < 7; r++) for (let c2 = -1; c2 < 11; c2++) { q.fillStyle = RC[(r + c2 + 20) % 5]; q.beginPath(); q.arc(c2 * 26 + (r % 2) * 13, r * 28, 16, 0, Math.PI); q.fill(); q.strokeStyle = '#F2C14E'; q.lineWidth = 2; q.stroke() } const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.flipY = false; capeM = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6, side: THREE.DoubleSide }) } const c = mesh(new THREE.CylinderGeometry(0.3, 0.42, 0.55, 24, 1, true, Math.PI * 0.6, Math.PI * 0.8), capeM, body, 0, 0.42, 0);
      for (let k = 0; k < 14; k++) { const a = Math.PI * 0.62 + k / 13 * Math.PI * 0.76; mesh(new THREE.CylinderGeometry(0.022, 0.014, 0.2, 5), mat(['#F2C14E', '#2EA86A', '#3A8AD8', '#FF8AB8', '#FFFFFF'][k % 5], 0.6), body, Math.sin(a) * 0.43, 0.1, Math.cos(a) * 0.43) }
    }
    if (fit.silkBall && !p.prop) { // 大繡球（紅金、垂穗）
      const g = new THREE.Group(); g.position.set(0.52, 0.5, 0.15); body.add(g);
      mesh(sph(0.22, 24, 18), mat('#E8323E', 0.35), g);
      for (const rx of [0, Math.PI / 3, -Math.PI / 3]) { const r = mesh(new THREE.TorusGeometry(0.222, 0.018, 6, 32), GLD(), g); r.rotation.set(rx, rx * 0.5, 0) }
      for (let k = 0; k < 5; k++) mesh(new THREE.CylinderGeometry(0.012, 0.008, 0.22, 5), mat('#F2C14E', 0.5), g, (k - 2) * 0.03, -0.32, 0);
      mesh(sph(0.04, 10, 8), GLD(), g, 0, -0.2, 0);
    }
    // ---- v527 第3批：羽織／浴衣／毛絨斗篷 ----
    const flower5 = (par, x, y, z, r, c, cc, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; par.add(g); for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; const pt = mesh(sph(r * 0.55, 12, 10), mat(c, 0.5), g, Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62, 0, 1, 1, 0.35, false) } mesh(sph(r * 0.3, 10, 8), mat(cc || '#F2C14E', 0.4), g, 0, 0, r * 0.08, 1, 1, 0.5, false); return g };
    if (fit.bigSleeves) for (const [arm, s] of [[armL, -1], [armR, 1]]) { if (!arm) continue; const L = fit.sleeveLen || 0.34; const sl = mesh(new THREE.BoxGeometry(0.12, L, 0.26), mat(fit.bigSleeves, 0.6), arm, 0.13 * s, -0.08 - L / 2 + 0.06, 0); sl.rotation.z = 0.25 * s; if (fit.sleeveEdge) mesh(new THREE.BoxGeometry(0.125, 0.04, 0.265), mat(fit.sleeveEdge, 0.5), arm, 0.13 * s + Math.sin(0.25 * s) * (L - 0.06), -0.08 - L + 0.08, 0, 1, 1, 1, false); if (fit.sakuraPrint) flower5(arm, 0.2 * s, -0.25, 0.135, 0.07, '#FFFFFF', '#F2C14E') }
    if (fit.sakuraPrint) for (const [x, y, z, ry] of [[0.12, 0.42, 0.24, 0.3], [-0.14, 0.25, 0.27, -0.3], [0.08, 0.16, 0.29, 0.2], [-0.05, 0.42, -0.26, Math.PI], [0.15, 0.24, -0.28, Math.PI]]) flower5(body, x, y, z, 0.085, fit.sakuraPrint, '#F2C14E', ry);
    if (fit.obiWide) { mesh(new THREE.CylinderGeometry(0.248, 0.25, 0.15, 32), mat(fit.obiWide, 0.45), body, 0, 0.44, 0, 1, 1, 0.95); mesh(new THREE.TorusGeometry(0.25, 0.012, 6, 40), mat(fit.obiCord || '#E8323E', 0.4), body, 0, 0.44, 0).rotation.x = Math.PI / 2; if (fit.obiKnot) { mesh(new THREE.BoxGeometry(0.34, 0.24, 0.1), mat(fit.obiWide, 0.45), body, 0, 0.42, -0.25); mesh(new THREE.BoxGeometry(0.3, 0.08, 0.08), mat(fit.obiWide, 0.45), body, 0, 0.55, -0.24).rotation.x = 0.4 } }
    if (fit.hakama) { const hk = mesh(new THREE.CylinderGeometry(0.25, 0.36, 0.34, 32), mat(fit.hakama, 0.6), body, 0, 0.2, 0); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; const pl = mesh(new THREE.BoxGeometry(0.012, 0.33, 0.01), mat('#2A2A3A', 0.6), body, Math.sin(a) * 0.31, 0.2, Math.cos(a) * 0.31, 1, 1, 1, false); pl.rotation.y = a; pl.rotation.x = Math.cos(a) * -0.33; pl.rotation.z = Math.sin(a) * 0.33 } }
    if (fit.kanzashi) { const g = new THREE.Group(); g.position.set(0.48, 0.5, 0.28); g.rotation.set(-0.3, 0.5, -0.3); head.add(g); for (const [x, y, r] of [[0, 0, 0.16], [0.18, -0.08, 0.12], [-0.14, -0.1, 0.12], [0.06, 0.16, 0.11]]) flower5(g, x, y, 0, r, fit.kanzashi, '#F2C14E'); for (let k = 0; k < 3; k++) for (let j = 0; j < 4; j++) mesh(sph(0.025, 8, 6), GLD(), g, -0.08 + k * 0.08, -0.22 - j * 0.07, 0.02, 1, 1, 1, false) }
    const mkSensu = (col, motif, side) => { const g = new THREE.Group(); g.position.set(0.66 * side, 0.42, 0.18); g.rotation.set(0, -0.35 * side, -1.25 * side); body.add(g); const R = 0.6; const sh = new THREE.Shape(); sh.absarc(0, 0, R, Math.PI * 0.12, Math.PI * 0.88, false); sh.absarc(0, 0, 0.15, Math.PI * 0.88, Math.PI * 0.12, true); const cv = typeof document !== 'undefined' ? document.createElement('canvas') : null; let tx = null; if (cv) { cv.width = 256; cv.height = 128; const q = cv.getContext('2d'); q.fillStyle = col; q.fillRect(0, 0, 256, 128); if (motif === 'wave') { q.strokeStyle = '#FFFFFF'; q.lineWidth = 4; for (let r = 0; r < 3; r++) for (let c = -1; c < 10; c++) for (const rr of [18, 11]) { q.beginPath(); q.arc(c * 30 + (r % 2) * 15, 40 + r * 22, rr, Math.PI, 0); q.stroke() } } else if (motif === 'fire') { [['#F2C14E', 70, 55, 34], ['#FFFFFF', 160, 45, 28], ['#E77FA6', 200, 90, 22], ['#8FB4E0', 110, 95, 18]].forEach(([c, x, y, r]) => { q.strokeStyle = c; q.lineWidth = 4; q.lineCap = 'round'; for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; q.beginPath(); q.moveTo(x + Math.cos(a) * r * 0.35, y + Math.sin(a) * r * 0.35); q.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); q.stroke() } }) } else { q.fillStyle = '#FFFFFF'; for (const [x, y, r] of [[70, 60, 22], [150, 40, 16], [190, 80, 20], [110, 95, 14]]) { for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; q.beginPath(); q.arc(x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, r * 0.5, 0, 7); q.fill() } } } tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace } const fg = new THREE.ShapeGeometry(sh, 24); const uv = fg.attributes.uv, ps = fg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (ps.getX(i) + R) / (2 * R), ps.getY(i) / R); mesh(fg, new THREE.MeshStandardMaterial({ map: tx, color: tx ? '#FFFFFF' : col, side: THREE.DoubleSide, roughness: 0.6 }), g); for (let k = 0; k <= 10; k++) { const a = Math.PI * 0.12 + k / 10 * Math.PI * 0.76; const rb = mesh(new THREE.BoxGeometry(0.014, R, 0.014), GLD(), g, Math.cos(a) * R / 2, Math.sin(a) * R / 2, 0.006, 1, 1, 1, false); rb.rotation.z = a - Math.PI / 2 } const ed = mesh(new THREE.TorusGeometry(R, 0.012, 6, 40, Math.PI * 0.76), GLD(), g, 0, 0, 0.004, 1, 1, 1, false); ed.rotation.z = Math.PI * 0.12; mesh(sph(0.045, 10, 8), GLD(), g, 0, 0, 0.01); const ts = mesh(cap(0.012, 0.12), mat('#C8323E', 0.6), g, 0, -0.1, 0.01, 1, 1, 1, false); mesh(sph(0.03, 8, 6), mat('#C8323E', 0.6), g, 0, -0.18, 0.01, 1, 1, 1, false) };
    if (fit.sensu && !p.prop) mkSensu(fit.sensu, fit.sensuMotif || 'sakura', 1);
    if (fit.fanFold && !p.prop) mkSensu(fit.fanFold, fit.fanMotif || 'fire', -1);
    if (fit.snowBoots) for (const s of [-1, 1]) { mesh(new THREE.CylinderGeometry(0.13, 0.12, 0.2, 20), mat(fit.snowBoots, 0.6), body, 0.12 * s, 0.12, 0.01); mesh(new THREE.TorusGeometry(0.135, 0.05, 10, 24), mat(fit.fur || '#FFF8EE', 1), body, 0.12 * s, 0.22, 0.01).rotation.x = Math.PI / 2; mesh(sph(0.13, 16, 12), mat(fit.snowBoots, 0.6), body, 0.12 * s, 0.06, 0.06, 1, 0.6, 1.35) }
    if (fit.mittens) for (const [arm, s] of [[armL, -1], [armR, 1]]) { if (!arm) continue; mesh(sph(0.11, 16, 12), mat(fit.mittens, 0.8), arm, 0.145 * s, -0.2, 0.02); mesh(new THREE.TorusGeometry(0.08, 0.035, 8, 16), mat(fit.fur || '#FFF8EE', 1), arm, 0.13 * s, -0.12, 0.02).rotation.x = Math.PI / 2 }
    if (fit.muff) { const m = mesh(new THREE.CapsuleGeometry(0.15, 0.3, 8, 16), mat(fit.fur || '#FFF8EE', 1), body, 0, 0.36, 0.28); m.rotation.z = Math.PI / 2; for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; mesh(sph(0.06, 8, 6), mat(fit.fur || '#FFF8EE', 1), body, -0.18 + (k % 5) * 0.09, 0.36 + Math.sin(a) * 0.14, 0.28 + Math.cos(a) * 0.14, 1, 1, 1, false) } mesh(sph(0.07, 12, 10), mat(fit.muffPom || '#A8323E', 0.8), body, 0.25, 0.3, 0.38) }
    if (fit.fujiBack) { // 男款羽織：背後大富士山＋浪花
      const g = new THREE.Group(); g.position.set(0, 0.3, -0.285); g.rotation.y = Math.PI; body.add(g);
      const mt = new THREE.Shape(); mt.moveTo(-0.2, -0.04); mt.lineTo(-0.05, 0.19); mt.lineTo(0.05, 0.19); mt.lineTo(0.2, -0.04); mt.lineTo(-0.2, -0.04);
      mesh(new THREE.ExtrudeGeometry(mt, { depth: 0.012, bevelEnabled: false }), mat(fit.fujiBack, 0.6), g, 0, 0, 0, 1, 1, 1, false);
      const cp = new THREE.Shape(); cp.moveTo(-0.05, 0.19); cp.lineTo(0.05, 0.19); cp.lineTo(0.11, 0.1); cp.lineTo(0.06, 0.12); cp.lineTo(0.02, 0.09); cp.lineTo(-0.03, 0.12); cp.lineTo(-0.07, 0.09); cp.lineTo(-0.11, 0.1); cp.lineTo(-0.05, 0.19);
      mesh(new THREE.ExtrudeGeometry(cp, { depth: 0.018, bevelEnabled: false }), mat('#FFFFFF', 0.5), g, 0, 0, 0, 1, 1, 1, false);
      mesh(new THREE.CircleGeometry(0.06, 24), mat('#C8323E', 0.5), g, 0.14, 0.2, -0.004, 1, 1, 1, false);
      for (let k = 0; k < 5; k++) { const w = mesh(new THREE.TorusGeometry(0.05, 0.013, 6, 20, Math.PI), mat('#FFFFFF', 0.5), g, -0.2 + k * 0.1, -0.07, 0.016, 1, 1, 1, false); const w2 = mesh(new THREE.TorusGeometry(0.03, 0.01, 6, 16, Math.PI), mat('#8FB4E0', 0.5), g, -0.2 + k * 0.1, -0.07, 0.018, 1, 1, 1, false) }
    }
    if (fit.waveCuff) for (const [arm, s] of [[armL, -1], [armR, 1]]) { if (!arm) continue; const L = fit.sleeveLen || 0.34; for (let k = 0; k < 3; k++) { const w = mesh(new THREE.TorusGeometry(0.04, 0.011, 6, 16, Math.PI), mat(fit.waveCuff, 0.5), arm, 0.13 * s + Math.sin(0.25 * s) * (L - 0.1) * 0.9, -0.08 - L + 0.13, -0.08 + k * 0.08, 1, 1, 1, false); w.rotation.y = Math.PI / 2 * s } }
    if (fit.sled && !p.prop) { // 男款：拖一台小雪橇（金屬滑軌）
      const SC = 1.55, SX = 0.95, SZ = -0.45, SR = -1.15; const g = new THREE.Group(); g.position.set(SX, 0, SZ); g.rotation.y = SR; g.scale.setScalar(SC); body.add(g);
      const sM = mat(fit.sled, 0.35, { side: THREE.DoubleSide }), eM = mat(fit.sledEdge || '#E9D9C2', 0.45);
      // 圓潤的塑膠雪橇：整體一片沿J形路徑掃出來的圓角U形殼，後端微翹、前端大圓弧上捲，粗圓包邊
      const path = new THREE.CatmullRomCurve3([[0.11, -0.64], [0.05, -0.56], [0.03, -0.42], [0.03, 0.1], [0.05, 0.26], [0.12, 0.37], [0.23, 0.39], [0.31, 0.33], [0.32, 0.26]].map(([y, z]) => new THREE.Vector3(0, y, z)), false, 'catmullrom', 0.5);
      const NS = 64, NU = 18, HW = 0.2, HH = 0.1, X = new THREE.Vector3(1, 0, 0);
      const pos = [], idx = [], rimL = [], rimR = [];
      for (let i2 = 0; i2 <= NS; i2++) { const t = i2 / NS, P = path.getPoint(t), T = path.getTangent(t), N = new THREE.Vector3().crossVectors(T, X).normalize();
        for (let k = 0; k <= NU; k++) { const th = Math.PI + k / NU * Math.PI, c = Math.cos(th), sn = Math.sin(th); const u = HW * Math.sign(c) * Math.pow(Math.abs(c), 0.35), v = HH + HH * Math.sign(sn) * Math.pow(Math.abs(sn), 0.35); pos.push(P.x + u, P.y + N.y * v, P.z + N.z * v) }
        rimL.push(new THREE.Vector3(P.x - HW, P.y + N.y * HH, P.z + N.z * HH)); rimR.push(new THREE.Vector3(P.x + HW, P.y + N.y * HH, P.z + N.z * HH)) }
      for (let i2 = 0; i2 < NS; i2++) for (let k = 0; k < NU; k++) { const a = i2 * (NU + 1) + k, b = a + NU + 1; idx.push(a, b, a + 1, b, b + 1, a + 1) }
      const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); hg.setIndex(idx); hg.computeVertexNormals();
      mesh(hg, sM, g);
      for (const rr of [rimL, rimR]) mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rr), 64, 0.026, 10, false), eM, g);
      for (const e of [0, NS]) { const a = rimL[e], b = rimR[e]; const tb = new THREE.CatmullRomCurve3([a, new THREE.Vector3(0, (a.y + b.y) / 2, (a.z + b.z) / 2), b]); mesh(new THREE.TubeGeometry(tb, 12, 0.026, 10, false), eM, g); for (const q of [a, b]) mesh(sph(0.026, 10, 8), eM, g, q.x, q.y, q.z, 1, 1, 1, false) }
      for (const s2 of [-1, 1]) for (const z of [-0.38, -0.12]) { const hh = mesh(new THREE.TorusGeometry(0.03, 0.011, 8, 20), eM, g, (HW + 0.004) * s2, 0.03 + HH, z, 1.8, 1, 1, false); hh.rotation.y = Math.PI / 2 }
      const hp = new THREE.Vector3(0.46, 0.34, 0.1); const nose = new THREE.Vector3(SX + Math.sin(SR) * 0.36 * SC, 0.3 * SC, SZ + Math.cos(SR) * 0.36 * SC);
      const cur = new THREE.CatmullRomCurve3([hp, new THREE.Vector3((hp.x + nose.x) / 2 + 0.12, 0.16, (hp.z + nose.z) / 2), nose]);
      mesh(new THREE.TubeGeometry(cur, 20, 0.018, 8, false), mat(fit.sledRope || '#C8323E', 0.6), body, 0, 0, 0, 1, 1, 1, false);
      mesh(sph(0.05, 12, 10), mat(fit.sledRope || '#C8323E', 0.6), body, hp.x, hp.y, hp.z, 1, 1, 1, false);
    }
    if (fit.snowman) { // 女款：抱一隻小雪人玩偶
      const g = new THREE.Group(); g.position.set(-0.76, 0.24, 0.12); g.rotation.y = 0.35; g.scale.setScalar(1.6); body.add(g); const W = mat('#FFFFFF', 1.0);
      mesh(sph(0.15, 24, 18), W, g, 0, 0, 0); mesh(sph(0.11, 24, 18), W, g, 0, 0.2, 0.01);
      for (const s of [-1, 1]) mesh(sph(0.018, 10, 8), mat('#2A2A3A', 0.4), g, 0.04 * s, 0.23, 0.11, 1, 1, 1, false);
      const ns = mesh(new THREE.ConeGeometry(0.022, 0.09, 12), mat('#F08A3C', 0.6), g, 0, 0.2, 0.15, 1, 1, 1, false); ns.rotation.x = Math.PI / 2;
      for (const y of [0.03, -0.05]) mesh(sph(0.018, 10, 8), mat('#2A2A3A', 0.4), g, 0, y, 0.15, 1, 1, 1, false);
      mesh(new THREE.TorusGeometry(0.1, 0.03, 10, 24), mat(fit.snowman, 0.9), g, 0, 0.12, 0.005).rotation.x = Math.PI / 2;
      const tl = mesh(new THREE.BoxGeometry(0.06, 0.14, 0.02), mat(fit.snowman, 0.9), g, 0.07, 0.05, 0.12); tl.rotation.z = 0.25;
      mesh(new THREE.SphereGeometry(0.1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(fit.snowman, 0.9), g, 0, 0.26, 0.005, 1, 0.9, 1);
      mesh(sph(0.04, 12, 10), W, g, 0, 0.36, 0.005);
    }
    if (fit.capeSkirt) mesh(new THREE.CylinderGeometry(0.24, 0.42, 0.34, 32), mat(fit.capeSkirt, 0.75), body, 0, 0.24, 0);
    // ---- 配件 ----
    const acc = (hat && (p.accessory === 'beret')) ? 'none' : (p.accessory || 'none');
    if (acc === 'glasses') {
      for (const s of [-1, 1]) mesh(new THREE.TorusGeometry(0.15, 0.017, 8, 32), mat('#3B2B26', 0.35), head, 0.25 * s, -0.1, 0.67);
      mesh(new THREE.BoxGeometry(0.12, 0.017, 0.017), mat('#3B2B26', 0.35), head, 0, -0.07, 0.69);
    } else if (acc === 'bow') {
      for (const s of [-1, 1]) { const w = mesh(new THREE.ConeGeometry(0.12, 0.22, 16), mat('#E2566F', 0.5), head, 0.34 + 0.11 * s, 0.56, 0.28); w.rotation.z = -Math.PI / 2 * s; }
      mesh(sph(0.055), mat('#C53F57', 0.5), head, 0.34, 0.56, 0.29);
    } else if (acc === 'beret') {
      mesh(sph(0.55), mat('#B23A48', 0.7), head, 0.08, 0.6, -0.02, 1.15, 0.36, 1.1);
      mesh(sph(0.05), mat('#B23A48', 0.7), head, 0.1, 0.8, 0);
    } else if (acc === 'bag') {
      const bag = new THREE.Group(); bag.position.set(0.38, 0.25, 0.08); body.add(bag);
      mesh(new THREE.BoxGeometry(0.24, 0.17, 0.08), mat('#7A4A2A', 0.5), bag);
      mesh(new THREE.TorusGeometry(0.045, 0.013, 8, 16, Math.PI), mat('#4E2F1B', 0.5), bag, 0, 0.085, 0);
      mesh(new THREE.BoxGeometry(0.05, 0.03, 0.09), mat('#C6A25D'), bag, 0, 0.035, 0);
    }
    // ---- 高級版（員工）：成熟比例、德威陽徽章 ----
    if (PREM) {
      const k = p.ratio || 1.22;
      for (const c of [...body.children]) {
        if (c === head) continue;
        c.position.y *= k;
        if (c.isMesh) c.scale.y *= k; else if (c === armL || c === armR) c.scale.y *= 1.12;
      }
      head.position.y = 1.12 * k - (k > 1.05 ? 0.06 : 0); head.scale.setScalar(p.headS || 0.9);
      // 德威陽徽章：金框＋官方 Logo（左胸）
      const badge = new THREE.Group(); badge.position.set(0.118, 0.47 * k, 0.232); badge.rotation.set(-0.06, 0.34, 0); body.add(badge);
      if (p.badge === 'pin') { badge.position.set(0.115, 0.5 * k, 0.228); badge.scale.setScalar(0.62); } else if (p.badge === 'none') badge.visible = false;
      mesh(new THREE.CylinderGeometry(0.112, 0.112, 0.018, 48), mat('#B8893A', 0.3), badge, 0, 0, 0, 1, 1, 1, false).rotation.x = Math.PI / 2;
      mesh(new THREE.TorusGeometry(0.106, 0.012, 10, 48), mat('#F3D88E', 0.3), badge, 0, 0, 0.01, 1, 1, 1, false);
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.096, 48), new THREE.MeshBasicMaterial({ color: '#16284A' })); face.position.z = 0.0105; badge.add(face);
      if (p.logoUrl && THREE.TextureLoader) {
        const tex = new THREE.TextureLoader().load(p.logoUrl); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
        const lg = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.17), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
        lg.position.set(0, 0.004, 0.012); badge.add(lg);
      }
    if (STYLE === 'comic') {
      // 漫畫式髮束：一束一束有層次、帶光澤
      const hl = '#' + new THREE.Color(hairC).offsetHSL(0, 0, 0.07).getHexString();
      const V3 = THREE.Vector3, up = new V3();
      const lock = (th, ph, len, w, R, col, sweep = 0) => {
        const n = new V3(Math.sin(th) * Math.sin(ph) * 1.07, Math.cos(th), Math.sin(th) * Math.cos(ph) * 1.03).normalize();
        let d = new V3(Math.cos(th) * Math.sin(ph), -Math.sin(th), Math.cos(th) * Math.cos(ph)).normalize();
        let X = new V3().crossVectors(n, d).normalize();
        d = d.multiplyScalar(Math.cos(sweep)).add(X.clone().multiplyScalar(Math.sin(sweep))).normalize();
        X = new V3().crossVectors(n, d).normalize();
        const o = mesh(new THREE.SphereGeometry(1, 28, 18), mat(col, 0.42), head, n.x * R, n.y * R + 0.02, n.z * R, 1, 1, 1, false);
        o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, n, d)); o.scale.set(w, w * 0.42, len);
      };
      if ((p.hair || '') === 'lin') {
        // 旁分：左邊分線，瀏海往右側大片掃過
        [[0.62, -0.75, 0.44, 0.24, hairC], [0.6, -0.3, 0.46, 0.25, hairC], [0.62, 0.12, 0.44, 0.24, hairC], [0.7, 0.55, 0.38, 0.22, hairC], [0.85, 0.95, 0.3, 0.2, hairC]]
          .forEach(([th, ph, len, w, col]) => lock(th, ph, len, w, 0.7, col, -0.75));
      }
    }
    if (STYLE === 'royal') {
      const k = 1.22, gold = mat('#D4AF5A', 0.35, { metalness: 0.55 });
      // 肩章
      for (const s of [-1, 1]) {
        const ep = mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.035, 24), gold, body, 0.215 * s, 0.6 * k + 0.035, 0.0); ep.rotation.z = -0.45 * s;
        for (let i = 0; i < 5; i++) mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.07, 6), gold, body, 0.27 * s + (i - 2) * 0.012 * s, 0.6 * k - 0.005 - Math.abs(i - 2) * 0.004, (i - 2) * 0.03);
      }
      // 金色滾邊：前襟、下襬
      for (const s of [-1, 1]) { const ed = mesh(new THREE.BoxGeometry(0.014, 0.3, 0.012), gold, body, 0.02 * s, 0.45 * k, 0.22); ed.rotation.x = -0.12; }
      // 短披風（背後）
      const cape = mesh(new THREE.CylinderGeometry(0.26, 0.36, 0.5, 32, 1, true, Math.PI * 0.55, Math.PI * 0.9), mat('#14213A', 0.6, { side: THREE.DoubleSide }), body, 0, 0.47 * k, -0.02); 
      // 斜背金色綬帶
      const sash = mesh(new THREE.BoxGeometry(0.05, 0.5, 0.01), mat('#C9A24D', 0.4, { metalness: 0.4 }), body, -0.02, 0.5 * k, 0.225); sash.rotation.z = -0.62;
    }
    }
    if (!PREM && p.ratio) {
      const k = p.ratio;
      for (const c of [...body.children]) { if (c === head) continue; c.position.y *= k; if (c.isMesh) c.scale.y *= k; else if (c === armL || c === armR) c.scale.y *= 1.1; }
      head.scale.setScalar(p.headS || 0.92); head.position.y = 0.68 * k + 0.6 * (p.headS || 0.92);
    }
    if (p.visitorPass) {   // 德威陽訪客證：深藍掛繩＋Logo 卡片
      const k = p.ratio || 1;
      const ly = mesh(new THREE.TorusGeometry(0.15, 0.011, 8, 32, Math.PI), mat('#1A2B4C', 0.5), body, 0, 0.62 * k, 0.17); ly.rotation.set(-0.35, 0, Math.PI);
      const card = new THREE.Group(); card.position.set(0, 0.43 * k, 0.236); card.rotation.x = -0.08; body.add(card);
      mesh(new THREE.BoxGeometry(0.15, 0.2, 0.012), mat('#FFFDF8', 0.4), card, 0, 0, 0, 1, 1, 1, false);
      mesh(new THREE.BoxGeometry(0.15, 0.045, 0.013), mat('#1A2B4C', 0.5), card, 0, -0.075, 0.001, 1, 1, 1, false);
      mesh(new THREE.BoxGeometry(0.04, 0.02, 0.016), mat('#C9A24D', 0.3, { metalness: 0.6 }), card, 0, 0.1, 0, 1, 1, 1, false);
      if (typeof document !== 'undefined') {
        const cv = document.createElement('canvas'); cv.width = 128; cv.height = 32; const cx = cv.getContext('2d');
        cx.fillStyle = '#F3D9A4'; cx.font = 'bold 22px WYRound,sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('VISITOR', 64, 17);
        const tt = new THREE.CanvasTexture(cv); tt.colorSpace = THREE.SRGBColorSpace;
        const tp = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.035), new THREE.MeshBasicMaterial({ map: tt, transparent: true })); tp.position.set(0, -0.075, 0.0085); card.add(tp);
      }
      if (p.logoUrl && THREE.TextureLoader) { const tx = new THREE.TextureLoader().load(p.logoUrl); tx.colorSpace = THREE.SRGBColorSpace;
        const lg = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.13), new THREE.MeshBasicMaterial({ map: tx, transparent: true })); lg.position.set(0, 0.022, 0.0075); card.add(lg); }
    }
    if (!PREM && p.badge && p.logoUrl && THREE.TextureLoader) {
      const bd = new THREE.Group(); bd.position.set(0.11, (p.ratio || 1) * 0.5, 0.228); bd.rotation.set(-0.1, 0.35, 0); bd.scale.setScalar(0.62); body.add(bd);
      mesh(new THREE.CylinderGeometry(0.112, 0.112, 0.018, 48), mat('#B8893A', 0.3, { metalness: 0.6 }), bd, 0, 0, 0, 1, 1, 1, false).rotation.x = Math.PI / 2;
      mesh(new THREE.TorusGeometry(0.106, 0.012, 10, 48), mat('#F3D88E', 0.3, { metalness: 0.6 }), bd, 0, 0, 0.01, 1, 1, 1, false);
      const fc = new THREE.Mesh(new THREE.CircleGeometry(0.096, 48), new THREE.MeshBasicMaterial({ color: '#16284A' })); fc.position.z = 0.0105; bd.add(fc);
      const tx = new THREE.TextureLoader().load(p.logoUrl); tx.colorSpace = THREE.SRGBColorSpace;
      const lg = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.17), new THREE.MeshBasicMaterial({ map: tx, transparent: true })); lg.position.set(0, 0.004, 0.012); bd.add(lg);
    }
  }

  build(profile); if (opt && opt.share) try { cShare(root) } catch (e) { }
  root.__wyFaceSet = faceSet; try { if (FREG.length > 300) for (let i = FREG.length - 1; i >= 0; i--) if (FREG[i].deref && !FREG[i].deref()) FREG.splice(i, 1); FREG.push(typeof WeakRef !== 'undefined' ? new WeakRef(root) : root) } catch (e) { }
  root.userData.wyChibi = 1; /* v522 人物不給防閃處理碰（避免臉、皮膚被畫到頭髮上面，看起來像禿頭） */
  const setExpr = e => { if (faceMat && faceSet && faceMat.map !== faceSet[e]) { faceMat.map = faceSet[e]; faceMat.needsUpdate = true; } };
  return {
    group: root,
    update(p) { build(p); root.__wyFaceSet = faceSet; if (opt && opt.share) try { const S = new Set(); for (const m of gFx) m.traverse(o => S.add(o)); if (gThumb) gThumb.traverse(o => S.add(o)); cShare(root, S) } catch (e) { } },   /* 12-11 二線：換裝時若手勢特效還在，特效零件（結束會自己 dispose）不進共用 */
    hop() { hopT = 0; mood = 'happy'; moodUntil = nowT + 1100; },
    /* 12-12 獎品舉過頭（定稿甲）：原地小跳 0.3 秒＋落地壓扁彈回；雙手原長 0.24（不加長、不換手），肩點移到身體上（y .40），斜上約 13°，往上揮兩下後停住；
       獎品 item（任意大小的 Object3D）從頭頂蹦出（0.3 秒彈一下停住）浮在頭頂上方慢轉，背後奶油白圓盤＋細金邊（不透明 .85、清楚邊緣）。cheerEnd() 收回 */
    cheer(item, camPos) {
      this.cheerEnd(); hopT = -1; waveT = -1; chT = nowT || 1; mood = 'happy'; moodUntil = 1e15;
      root.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(); let sk = 0;
      let yaw = 0; if (camPos) { const lc = camPos.clone().applyMatrix4(inv); yaw = Math.atan2(lc.x, lc.z) } /* 轉身面向鏡頭（動森拿到東西會轉向畫面） */
      if (head) { const s0 = head.children.find(o => o.isMesh); if (s0) sk = new THREE.Box3().setFromObject(s0).applyMatrix4(inv).max.y; }
      let top = sk || 2; if (head) head.traverse(o => { if (!o.isMesh || !o.visible) return; const b = new THREE.Box3().setFromObject(o).applyMatrix4(inv); if (b.max.y < sk + 0.25) top = Math.max(top, b.max.y) });
      top -= bounce.position.y;
      const g = new THREE.Group(); g.visible = false; root.add(g); const inner = new THREE.Group(); g.add(inner);
      /* 12-12 21:55 陳老闆：圓盤＝頭寬約 60%、實色不透明＋細金邊、照場景色調（不發白光）；獎品縮進圓盤內 */
      /* 12-12 修：頭寬改用幾何外框換到人物本身座標量（原本世界外框再轉回，人物斜站時被放大到約 1.4 倍，圓盤變得比頭還大） */
      let hw = 1.5; if (head) { const s0 = head.children.find(o => o.isMesh); if (s0) { if (!s0.geometry.boundingBox) s0.geometry.computeBoundingBox(); const hb = s0.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, s0.matrixWorld)); hw = (hb.max.x - hb.min.x) || hw } }
      const D = hw * 0.6, F = D * 0.8;
      if (item) { inner.add(item); item.updateMatrixWorld(true); const ib = new THREE.Box3().setFromObject(item); const ih = (ib.max.y - ib.min.y) || 1, iw = Math.max(ib.max.x - ib.min.x, ib.max.z - ib.min.z) || 1;
        const k = F / Math.hypot(Math.min(iw, ih), Math.max(iw, ih)) * 1.15; /* 整件放進圓盤（對角線約等於圓盤內徑） */ item.scale.multiplyScalar(k); item.position.set(-((ib.min.x + ib.max.x) / 2) * k, -((ib.min.y + ib.max.y) / 2) * k, -((ib.min.z + ib.max.z) / 2) * k);
        item.traverse(o => { if (o.isMesh) o.castShadow = false }) }
      const cv = document.createElement('canvas'); cv.width = cv.height = 256; { const x = cv.getContext('2d'); x.fillStyle = '#C9A66B'; x.beginPath(); x.arc(128, 128, 127, 0, 7); x.fill(); x.fillStyle = '#FFF8EA'; x.beginPath(); x.arc(128, 128, 120, 0, 7); x.fill() }
      const dt = new THREE.CanvasTexture(cv); dt.colorSpace = THREE.SRGBColorSpace;
      const disc = new THREE.Sprite(new THREE.SpriteMaterial({ map: dt, transparent: true, opacity: 1, alphaTest: 0.5, depthWrite: false })); disc.userData.wyCheerDisc = 1; disc.scale.setScalar(D); disc.position.z = -0.35; disc.renderOrder = -1; g.add(disc);
      chO = { g, inner, disc, dt, cy: top + 0.1 + D / 2, yaw };
    },
    cheerEnd() {
      if (chT < 0 && !chO) return; chT = -1; mood = null; moodUntil = 0;
      for (const a of [armL, armR]) if (a) { a.position.y = 0.57; a.rotation.z = a === armR ? (armR.userData.rest || 0) : 0; }
      bounce.position.y = 0; bounce.scale.set(1, 1, 1); body.rotation.y = 0;
      if (chO) { root.remove(chO.g); chO.disc.material.dispose(); chO.dt.dispose(); chO.inner.traverse(o => { o.geometry && o.geometry.dispose() }); chO = null }
    },
    wave() { waveT = 0; mood = 'wink'; moodUntil = nowT + 1400; },
    gesture(id, opt) { gSide = (opt && opt.side) || 1; gId = id; gT = 0; mood = id === 'heart' ? 'happy' : id === 'thumb' ? 'wink' : 'happy'; moodUntil = nowT + (id === 'dance' ? 2400 : 1800); waveT = -1;
      const T3 = window.THREE_REF || THREE;
      const add = (mk) => { const m = mk(); root.add(m); gFx.push(m); return m };
      const skinC = (armR && armR.children[armR.children.length - 1] && armR.children[armR.children.length - 1].material && armR.children[armR.children.length - 1].material.color) ? armR.children[armR.children.length - 1].material.color.clone() : new THREE.Color(0xF7CFB3);
      const hM = new THREE.MeshStandardMaterial({ color: skinC, roughness: 0.55 }), oM = new THREE.MeshStandardMaterial({ color: 0xE8B84A, metalness: 0.5, roughness: 0.3 });
      const bigHand = (kind) => { const g = new THREE.Group(); const palm = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 18), hM); palm.scale.set(1, kind === 'thumb' ? 0.9 : 1.05, 0.55); g.add(palm);
        if (kind === 'thumb') { for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.1, 6, 12), hM); f.rotation.z = Math.PI / 2; f.position.set(0.05, 0.12 - i * 0.085, 0.07); g.add(f) } const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.2, 6, 12), hM); th.position.set(-0.06, 0.27, 0.02); th.rotation.z = 0.15; g.add(th) }
        else { for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.2, 6, 12), hM); f.position.set(-0.13 + i * 0.087, 0.28 - Math.abs(i - 1.5) * 0.03, 0); f.rotation.z = (1.5 - i) * 0.12; g.add(f) } const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.14, 6, 12), hM); th.position.set(-0.22, 0.02, 0.02); th.rotation.z = 0.9; g.add(th) }
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 10, 32), oM); ring.position.y = -0.2; ring.rotation.x = Math.PI / 2; ring.scale.set(1, 0.6, 1); g.add(ring);
        g.userData.k = kind === 'thumb' ? 'bigthumb' : 'bigwave'; g.scale.setScalar(0.001); return g };
      if (id === 'thumb' || id === 'wave') add(() => bigHand(id));
      // 比讚：角色自己的手不加小拇指（陳老闆 11:02：多一塊東西很怪），只靠旁邊浮出的大讚
      if (id === 'heart') { const sh = new THREE.Shape(); sh.moveTo(0, -0.5); sh.bezierCurveTo(-0.9, 0.05, -0.55, 0.75, 0, 0.35); sh.bezierCurveTo(0.55, 0.75, 0.9, 0.05, 0, -0.5);
        const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 4, curveSegments: 16 }); geo.center();
        add(() => { const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xFF5E8A, roughness: 0.25, emissive: 0x661030, emissiveIntensity: 0.4 })); m.userData.k = 'heart'; m.scale.setScalar(0.001); return m }) }
      if (id === 'dance') { for (let i = 0; i < 4; i++) add(() => { const g = new THREE.Group(); const M = new THREE.MeshStandardMaterial({ color: 0xE8B84A, metalness: 0.6, roughness: 0.3, emissive: 0x553300, emissiveIntensity: 0.4 });
        const hd = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), M); hd.scale.set(1.25, 0.9, 0.6); g.add(hd); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 6), M); st.position.set(0.06, 0.11, 0); g.add(st);
        const fl = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.03, 0.02), M); fl.position.set(0.1, 0.2, 0); fl.rotation.z = -0.5; g.add(fl); g.userData = { k: 'note', i }; g.visible = false; return g }) }
      if (id === 'clap') { for (let i = 0; i < 6; i++) add(() => { const sh = new THREE.Shape(); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, r = k % 2 ? 0.04 : 0.11; k ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(r, 0) } sh.closePath();
        const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: 0xFFE27A, transparent: true, side: THREE.DoubleSide })); m.userData = { k: 'spark', i }; m.visible = false; return m }) }
    },
    /* 12-12 跑步踏步：ph＝步伐相位（每 π 一步；0→π 左腳在空中、π 落地；π→2π 右腳在空中、2π 落地），k＝跑步程度 0~1。
       腳抬起 0.075、前後擺 ±0.07，身體在兩步之間彈高、落地時最低，手臂與同側腳反向擺 */
    idle(sec) { idleS = sec },
    stride(ph, k) {
      strPh = ph; strK = k; const sn = Math.sin(ph), cs = Math.cos(ph);
      for (const [s, lg, sh, ly, lz, hy, hz] of legs) {
        const up = (s < 0 ? Math.max(0, sn) : Math.max(0, -sn)) * 0.075 * k, sw = (s < 0 ? -cs : cs) * 0.07 * k;
        lg.position.y = ly + up; lg.position.z = lz + sw; sh.position.y = hy + up; sh.position.z = hz + sw; sh.rotation.x = -up * 3;
      }
      strBob = Math.abs(sn) * 0.05 * k; bounce.position.y = Math.abs(Math.sin(nowT / 330)) * 0.035 * (1 - k) + strBob;
      bounce.rotation.z = Math.sin(ph) * 0.045 * k;
      if (gT < 0 && waveT < 0 && hopT < 0 && chT < 0) { if (armL) armL.rotation.x = -cs * 0.45 * k; if (armR) armR.rotation.x = cs * 0.45 * k }
    },
    tick(t) {
      nowT = t;
      const ph = Math.sin(t / 330);
      bounce.position.y = Math.abs(ph) * 0.035 * (1 - strK) + strBob;
      bounce.scale.set(1 + 0.025 * (1 - Math.abs(ph)), 1 - 0.03 * (1 - Math.abs(ph)), 1 + 0.025 * (1 - Math.abs(ph)));
      if (head) head.rotation.z = Math.sin(t / 950) * 0.06;
      sway.forEach(([o, s], i) => { if (s === 9) o.rotation.z = -0.45 + Math.sin(t / 260) * 0.25; else if (s === 0) o.rotation.x = Math.sin(t / 400) * 0.15; else o.rotation.z = Math.sin(t / 400 + i) * 0.12 * s; });
      fx.forEach(f => f(t));
      if (armL) armL.rotation.z = -Math.sin(t / 660) * 0.06;
      if (armR) armR.rotation.z = (armR.userData.rest || 0) + Math.sin(t / 660) * 0.06;
      if (waveT >= 0 && armR) {      // 揮手
        waveT += 16; const k = waveT / 1300;
        armR.rotation.z = (k < 0.15 ? k / 0.15 : k > 0.85 ? (1 - k) / 0.15 : 1) * (2.3 + Math.sin(waveT / 70) * 0.35);
        if (k >= 1) { waveT = -1; armR.rotation.z = armR.userData.rest || 0; }
      }

      if (gT >= 0 && armL && armR) {
        gT += 16; const D = gId === 'dance' ? 2200 : 1700; { const kk = gT / D; const ee = Math.min(1, kk / 0.12, kk > 0.88 ? (1 - kk) / 0.12 : 1); const sc = 1 + 0.4 * Math.max(0, ee); armR.scale.setScalar(sc); armL.scale.setScalar(sc) } const k = gT / D; const ein = Math.min(1, k / 0.15), eout = k > 0.85 ? Math.max(0, (1 - k) / 0.15) : 1, e = Math.min(ein, eout);
        if (gId === 'wave') { armR.rotation.z = e * (0.8 + Math.sin(gT / 90) * 0.15); armR.rotation.x = -0.55 * e }
        if (gId === 'thumb') { armR.rotation.z = e * 0.65; armR.rotation.x = -0.5 * e + Math.sin(gT / 120) * 0.06 * e; if (gThumb) gThumb.rotation.z = -1.25 * e }
        if (gId === 'heart' || gId === 'clap') { const cl = gId === 'clap' ? Math.abs(Math.sin(gT / 110)) : 1; armR.rotation.x = -0.95 * e; armL.rotation.x = -0.95 * e; armR.rotation.z = e * (-0.15 + 0.55 * (1 - cl)); armL.rotation.z = -e * (-0.15 + 0.55 * (1 - cl)); }
        if (gId === 'dance') { const b = Math.sin(gT / 170); armR.rotation.z = e * (0.9 + 0.7 * b); armL.rotation.z = -e * (0.9 - 0.7 * b); armR.rotation.x = armL.rotation.x = -0.3 * e; body.rotation.z = 0.12 * b * e; body.position.y = Math.abs(Math.sin(gT / 170)) * 0.08 * e }
        for (const m of gFx) { const u = m.userData;
          if (u.k === 'heart') { const a = Math.min(1, Math.max(0, (k - 0.2) / 0.25)), out = k > 0.8 ? Math.max(0, 1 - (k - 0.8) / 0.2) : 1; m.scale.setScalar(0.34 * out * (a < 1 ? a * (1.15 - 0.15 * a) : 1 + 0.06 * Math.sin(gT / 90))); const rise = Math.max(0, k - 0.45); m.position.set(0.15 * Math.sin(rise * 6), 0.55 + rise * 2.6, 0.95 + rise * 0.6); m.rotation.y = Math.sin(gT / 300) * 0.3; m.visible = a > 0 && out > 0 }
          if (u.k === 'upper' || u.k === 'elbow') { m.visible = false; continue; const out = k > 0.85 ? Math.max(0, 1 - (k - 0.85) / 0.15) : 1; const a1 = Math.min(1, Math.max(0, (k - 0.03) / 0.12)) * out; const E = new THREE.Vector3(0.1, -0.16, 0.02).lerp(new THREE.Vector3(0.44, -0.06, 0.1), a1); gElb = E;
            if (u.k === 'elbow') { m.position.copy(E); continue } const L = E.length(); m.scale.set(1, L, 1); m.position.copy(E).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), E.clone().normalize()); continue }
          if (u.k === 'limb') { const out = k > 0.85 ? Math.max(0, 1 - (k - 0.85) / 0.15) : 1; const a1 = Math.min(1, Math.max(0, (k - 0.03) / 0.1)) * out, a2 = Math.min(1, Math.max(0, (k - 0.12) / 0.16)) * out;
            const reach = 0.24 + 0.56 * a1; const d0 = new THREE.Vector3(0.6, -0.8, 0.05).normalize(), d1 = new THREE.Vector3(0.88, -0.45, 0.1).normalize(), d2 = new THREE.Vector3(0.8, 0.58, 0.12).normalize();
            const dir = d0.clone().lerp(d1, a1).normalize().lerp(d2, a2 * a2 * (3 - 2 * a2)).normalize();
            m.scale.set(1, reach, 1); m.position.copy(dir).multiplyScalar(reach / 2); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); gReach = reach; gDir = dir; gHandPos = dir.clone().multiplyScalar(reach + 0.06 + 0.22 * a2); gGrow = a2; continue }
          if (u.k === 'limbOLD') { const ext = Math.min(1, Math.max(0, (k - 0.05) / 0.2)) * (k > 0.85 ? Math.max(0, 1 - (k - 0.85) / 0.15) : 1); const reach = 0.24 + 0.95 * ext; const dir = new THREE.Vector3(0.6, -0.8, 0.12).normalize().lerp(new THREE.Vector3(0.74, 0.66, 0.15).normalize(), ext).normalize(); m.scale.set(1, reach, 1); m.position.copy(dir).multiplyScalar(reach / 2); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); gReach = reach; gDir = dir; continue }
          if (u.k === 'onhand') { if (gDir) m.position.copy(gDir).multiplyScalar(gReach + 0.12); const a = Math.min(1, Math.max(0, (k - 0.12) / 0.18)), out = k > 0.82 ? Math.max(0, 1 - (k - 0.82) / 0.18) : 1; const pop = a < 1 ? a * (1.3 - 0.3 * a) : 1; const big = 0.375 + (1.7 - 0.375) * pop * out; m.scale.setScalar(big / armR.scale.x); const al = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), gDir || new THREE.Vector3(0, 1, 0)); const wob = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), gId === 'wave' ? Math.sin(gT / 110) * 0.4 : 0); m.quaternion.copy(wob).multiply(al); if (gHandPos) m.position.copy(gHandPos); m.scale.setScalar(0.375 + (1.7 - 0.375) * (gGrow < 1 ? gGrow * (1.25 - 0.25 * gGrow) : 1)) }
          if (u.k === 'bigthumb' || u.k === 'bigwave') { const a = Math.min(1, Math.max(0, (k - 0.1) / 0.2)), out = k > 0.82 ? Math.max(0, 1 - (k - 0.82) / 0.18) : 1; const pop = a < 1 ? a * (1.25 - 0.25 * a) : 1; m.scale.setScalar(1.15 * pop * out + 0.0001); { const cam = window.__wyCamRef; if (cam) { const rq = new THREE.Quaternion(); root.getWorldQuaternion(rq); rq.invert(); const cq = cam.getWorldQuaternion(new THREE.Quaternion()); const rgt = new THREE.Vector3(1, 0, 0).applyQuaternion(cq).applyQuaternion(rq); rgt.y = 0; rgt.normalize(); const fw = new THREE.Vector3(0, 0, 1).applyQuaternion(cq).applyQuaternion(rq); fw.y = 0; fw.normalize(); m.position.copy(rgt).multiplyScalar(1.6 * gSide).addScaledVector(fw, 0.35); m.position.y = 1.1; m.quaternion.copy(rq).multiply(cq) } else m.position.set(1.25, 1.1, 0.4) } if (!window.__wyCamRef) { m.rotation.y = -0.35 } m.rotateZ(u.k === 'bigwave' ? Math.sin(gT / 110) * 0.45 : Math.sin(gT / 160) * 0.08); m.visible = out > 0 }
          if (u.k === 'note') { const tt = (k * 2.2 + u.i * 0.25) % 1; m.visible = k > 0.1 && k < 0.95; m.position.set((u.i % 2 ? 1 : -1) * (0.55 + 0.1 * u.i), 0.9 + tt * 0.9, 0.2); m.rotation.z = Math.sin(gT / 200 + u.i) * 0.4; m.scale.setScalar(1.6 * Math.sin(tt * Math.PI) + 0.01) }
          if (u.k === 'spark') { const ph = (gT / 220 + u.i / 6) % 1; m.visible = k > 0.15 && k < 0.85; const a = u.i / 6 * Math.PI * 2; m.position.set(Math.cos(a) * (0.12 + ph * 0.35), 0.42 + Math.sin(a) * (0.12 + ph * 0.35), 0.45); m.material.opacity = 1 - ph; m.scale.setScalar(0.6 + ph) }
        }
        if (k >= 1) { gT = -1; armR.rotation.x = armL.rotation.x = 0; armR.scale.setScalar(1); armL.scale.setScalar(1); body.rotation.z = 0; body.position.y = 0; for (const m of gFx) { (m.userData.parentArm || root).remove(m); if (m.userData.small) m.userData.small.visible = true; (m.userData.hid || []).forEach(c => c.visible = true); m.traverse(o => { o.geometry && o.geometry.dispose() }) } gFx = []; if (gThumb) { armR.remove(gThumb); gThumb = null } gId = null }
      }
      if (hopT >= 0) {               // 換裝時跳一下、轉一圈
        hopT += 16; const k = Math.min(hopT / 620, 1);
        body.position.y = Math.sin(k * Math.PI) * 0.35; body.rotation.y = k * Math.PI * 2;
        if (armL && armR) { armL.rotation.z = -Math.sin(k * Math.PI) * 1.6; armR.rotation.z = Math.sin(k * Math.PI) * 1.6; }
        if (k >= 1) { hopT = -1; body.position.y = 0; body.rotation.y = 0; }
      }
      if (chT >= 0) {                // 12-12 獎品舉過頭（定稿甲），見 cheer()
        const d = t - chT, cl = x => x < 0 ? 0 : x > 1 ? 1 : x, ez = x => 1 - Math.pow(1 - cl(x), 3), sm = x => { x = cl(x); return x * x * (3 - 2 * x) };
        // 跳：0–120 蹲、120–420 跳（0.3 秒）、420–620 落地壓扁再彈回（一次，不抖）
        let y = 0, sy = 1;
        if (d < 120) sy = 1 - 0.08 * sm(d / 120);
        else if (d < 420) { const p = (d - 120) / 300; y = 0.32 * Math.sin(Math.PI * p); sy = 0.92 + 0.08 * sm(p / 0.25) + 0.05 * Math.sin(Math.PI * p); }
        else if (d < 620) { const q = (d - 420) / 200; sy = 1 - 0.11 * (q < 0.3 ? sm(q / 0.3) : 1 - sm((q - 0.3) / 0.7)); }
        const sx = 1 + (1 - sy) * 0.6;
        const yw = chO ? chO.yaw * ez(d / 200) : 0;
        bounce.position.y = y; bounce.scale.set(sx, sy, sx); body.position.y = 0; body.rotation.y = yw; if (head) head.rotation.z = 0;
        // 手：原長，肩點 .57→.40（在身體上），轉到斜上約 13°（1.16）；600–1400 往上揮兩下（先放低約 28° 再舉回），之後停住
        const a = ez(d / 150); let r = 1.16 * a;
        if (d > 600 && d < 1400) r -= 0.5 * (1 - Math.cos(Math.PI * 2 * ((d - 600) / 400))) / 2;
        for (const [arm, s] of [[armL, -1], [armR, 1]]) if (arm) { arm.position.y = 0.57 - 0.17 * a; arm.rotation.z = s * r; arm.rotation.x = 0; arm.scale.setScalar(1); }
        // 獎品：300 起從頭頂蹦出（300 毫秒、彈一下停住），之後輕浮、慢轉
        if (chO) { const u = (d - 300) / 300; chO.g.visible = u > 0; chO.disc.visible = u > 0;
          const bk = x => { x = cl(x); const c1 = 2.2, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2) };
          const pop = bk(u), fl = d > 700 ? Math.sin((d - 700) / 520) * 0.03 : 0;
          chO.g.scale.setScalar(Math.max(0.001, 0.2 + 0.8 * Math.min(1.12, pop)));
          chO.g.position.set(Math.sin(chO.yaw) * 0.1, y + chO.cy - 0.55 * (1 - pop) * (u < 1 ? 1 : 0) + fl, Math.cos(chO.yaw) * 0.1); chO.g.rotation.y = chO.yaw;
          chO.inner.rotation.y = 0.3 + Math.max(0, d - 300) / 1000 * 0.7; }
      }
      /* 12-17 11:2x 陳老闆定案：站著不動的待機動作（照動物森友會）；只改角度與位置，頭、手、腳大小比例完全不變
         1.5 秒伸懶腰（手舉高、踮腳，連做 3 次）→ 3 秒體操（雙手舉高左右側彎 4 下）→ 5 秒東張西望（頭左右看最多 60 度，每邊停一下）→ 10 秒坐下 → 12 秒打瞌睡（點頭） */
      if (idleS >= 0 || idleOn) {
        const s = idleS; const sm = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
        let ax = 0, axx = 0, lean = 0, tilt = 0, hy = 0, hx = 0, lift = 0, sit = 0;
        if (s >= 1.5 && s < 3) { const u = (s - 1.5) / 1.5, w = 0.5 - 0.5 * Math.cos(u * Math.PI * 6); ax = 1.5 * w; axx = -0.9 * w; lift = 0.1 * w; lean = -0.35 * w /* 手短舉不過大頭：改成雙手往兩側、往後張開（擴胸式伸懶腰）＋踮腳往上彈，從背後看得到兩隻小手 */ }
        else if (s >= 3 && s < 5) { const u = s - 3, inn = sm(u / .25) * sm((2 - u) / .25); ax = 1.5 * inn; tilt = 0.45 * Math.sin(u * Math.PI * 2) * inn /* 整個人連頭左右大幅側彎 */ }
        else if (s >= 5 && s < 10) { const u = s - 5, inn = sm(u / .3) * sm((5 - u) / .4); hy = 1.0 * Math.max(-1, Math.min(1, 1.7 * Math.sin(u * Math.PI * 2 / 3.2))) * inn }
        if (s >= 10) { sit = sm((s - 10) / .6) }
        if (s >= 12) { hx = (0.22 + 0.1 * Math.sin((s - 12) * 2.4)) * sm((s - 12) / .8) }
        if (armL) { armL.rotation.z += -ax; armL.rotation.x += axx } if (armR) { armR.rotation.z += ax; armR.rotation.x += axx }
        bounce.position.y += lift - 0.16 * sit; bounce.rotation.z = tilt; bounce.rotation.x = lean /* 伸懶腰時整個人往後仰，從背後看得到頭往後倒 */;
        for (const [sd, lg, sh, ly, lz, hy0, hz] of legs) { lg.position.y = ly + 0.16 * sit; lg.position.z = lz + 0.13 * sit; sh.position.y = hy0 + 0.16 * sit; sh.position.z = hz + 0.13 * sit; sh.rotation.x = -1.1 * sit }
        if (head) { head.rotation.y = hy; head.rotation.x = hx }
        if (s >= 12) mood = null;
        idleOn = s >= 0; if (!idleOn) { bounce.rotation.z = 0; bounce.rotation.x = 0; if (head) { head.rotation.y = 0; head.rotation.x = 0 } }
      }
      // 表情
      if (idleS >= 12) setExpr('blink');
      else if (mood && t < moodUntil) setExpr(mood);
      else { mood = null; setExpr((t % 3600) > 3460 ? 'blink' : 'normal'); }
    },
  };
}
