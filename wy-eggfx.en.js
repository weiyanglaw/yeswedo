// v542 扭蛋：新蛋（三級）、出蛋演出、蛋跟在身後、金色腳印、開蛋文件（陳老闆 12-03 定稿）
// 記憶體：蛋只有手上那一顆（出蛋時臨時一顆，跟上後同一顆），腳印 1 次繪製；不用時全部放掉
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
let T = null; let logoTex = null, blTex = null, starTex = null; const GOLD = {};
const tex = () => {
  if (logoTex) return;
  logoTex = new T.TextureLoader().load('dome-logo.png'); logoTex.colorSpace = T.SRGBColorSpace;
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,105,140,.8)'); gr.addColorStop(1, 'rgba(255,105,140,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); blTex = new T.CanvasTexture(c);
  const c2 = document.createElement('canvas'); c2.width = c2.height = 64; const y = c2.getContext('2d'); y.fillStyle = '#fff'; y.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, r = k % 2 ? 7 : 30; y.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r) } y.fill(); starTex = new T.CanvasTexture(c2);
};
export function eggInit(THREE) { T = THREE }
const NI = g => g.index ? g.toNonIndexed() : g;
// tier：n 一般雙色（兩島色）、r 難得全金、s 本店珍珠白
export function makeEgg(tier, c1, c2) {
  tex(); const g = new T.Group(); g.userData.egg = 1; const R0 = .3;
  const C = { n: [c1 || '#3F63B5', c2 || '#E8743B', '#FFF1B8'], r: ['#FFD45E', '#FFC94A', '#8A5A12'], s: ['#FBF6EE', '#FBF6EE', '#C98A7A'] }[tier] || ['#3F63B5', '#E8743B', '#FFF1B8'];
  const mat = (c, m) => new T.MeshStandardMaterial(Object.assign({ color: c, metalness: tier === 'r' ? .12 : (tier === 's' ? .08 : 0), roughness: tier === 'r' ? .25 : (tier === 's' ? .2 : .32) }, tier === 'r' ? { emissive: '#7A5200', emissiveIntensity: .18 } : {}, m || {}));
  const gold = tier === 's' ? new T.MeshStandardMaterial({ color: '#E9B9A6', metalness: .2, roughness: .3 }) : new T.MeshStandardMaterial({ color: '#F2CC6E', metalness: .15, roughness: .3, emissive: '#6A4800', emissiveIntensity: .15 });
  const body = new T.Group(); g.add(body);
  const top = new T.Mesh(new T.SphereGeometry(R0, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), mat(C[0], tier === 's' ? { emissive: '#3a3020', emissiveIntensity: .08 } : {})); top.scale.y = 1.1;
  const bot = new T.Mesh(new T.SphereGeometry(R0, 24, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat(C[1])); bot.scale.y = 1.15; body.add(top, bot);
  body.add(new T.Mesh(new T.CylinderGeometry(R0 * 1.012, R0 * 1.012, .045, 40, 1, true), gold));
  const lm = new T.Mesh(new T.CircleGeometry(.18, 28), new T.MeshBasicMaterial({ map: logoTex, transparent: true, depthWrite: false, color: C[2] })); lm.position.set(0, .14, R0 * .97); lm.rotation.x = -.45; body.add(lm); body.userData.lm = lm.material; body.userData.lc = new T.Color(C[2]);
  const lp = []; for (const s of [-1, 1]) { const leg = new T.CylinderGeometry(.04, .045, .06, 10); leg.translate(s * .11, -.355, 0); lp.push(NI(leg)); const shoe = new T.SphereGeometry(.08, 12, 8); shoe.scale(1, .62, 1.35); shoe.translate(s * .11, -.4, .035); lp.push(NI(shoe)) }
  const legs = new T.Group(); legs.add(new T.Mesh(mergeGeometries(lp), gold)); legs.scale.setScalar(.01); g.add(legs);
  const bp = []; for (const s of [-1, 1]) { const q = new T.PlaneGeometry(.11, .07); q.rotateY(s * .42); q.translate(s * .16, -.165, R0 * .88); bp.push(q) } body.add(new T.Mesh(mergeGeometries(bp), new T.MeshBasicMaterial({ map: blTex, transparent: true, depthWrite: false })));
  const ep = []; for (const s of [-1, 1]) { const e = new T.SphereGeometry(.055, 12, 8); e.scale(1.12, 1.35, .45); e.translate(s * .088, -.09, R0 * .9); ep.push(NI(e)) } for (const s of [-1, 1]) { const h = new T.SphereGeometry(.02, 6, 4); h.translate(s * .088 + .02, -.06, R0 * .95); ep.push(NI(h)) }
  // 眼睛黑白合成一個：用頂點色
  const eg = mergeGeometries(ep); const n = eg.attributes.position.count; const col = new Float32Array(n * 3); const cut = ep[0].attributes.position.count + ep[1].attributes.position.count; for (let i = 0; i < n; i++) { const v = i < cut ? [.165, .118, .094] : [1, 1, 1]; col.set(v, i * 3) } eg.setAttribute('color', new T.BufferAttribute(col, 3));
  const eyes = new T.Mesh(eg, new T.MeshBasicMaterial({ vertexColors: true })); body.add(eyes);
  if (tier === 'r') { const pos = [[.33, .28], [-.36, .12], [.28, -.2], [-.2, .4]]; const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos.flatMap(([x, y]) => [x, y, .2]), 3)); body.add(new T.Points(geo, new T.PointsMaterial({ map: starTex, size: .12, transparent: true, depthWrite: false, color: '#FFF3B0' }))) }
  const sh = new T.Mesh(new T.TorusGeometry(R0 * 1.02, .011, 6, 32), new T.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending })); sh.rotation.x = Math.PI / 2; body.add(sh);
  Object.assign(g.userData, { legs, eyes, shine: sh, body, tier });
  g.traverse(o => { if (o.isMesh) o.castShadow = false });
  return g;
}
export function disposeObj(o) { if (!o) return; if (o.parent) o.parent.remove(o); o.traverse(x => { if (x.geometry) x.geometry.dispose(); if (x.material) { const m = x.material; if (m.map && m.map !== logoTex && m.map !== blTex && m.map !== starTex) m.map.dispose(); m.dispose() } }) }
// ×N 小牌（只有 2 顆以上才出現）
export function setCount(egg, n) {
  const u = egg.userData; if (n < 2) { if (u.badge) { disposeObj(u.badge); u.badge = null } return }
  if (u.badgeN === n && u.badge) return; if (u.badge) disposeObj(u.badge);
  const c = document.createElement('canvas'); c.width = 128; c.height = 64; const x = c.getContext('2d');
  x.fillStyle = '#1A2B4C'; x.strokeStyle = '#E6C27A'; x.lineWidth = 6; x.beginPath(); x.roundRect(6, 6, 116, 52, 26); x.fill(); x.stroke();
  x.fillStyle = '#FFE7B0'; x.font = '900 34px WYRound, "Noto Sans TC", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('×' + n, 64, 34);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const s = new T.Sprite(new T.SpriteMaterial({ map: t, depthWrite: false, depthTest: false })); s.scale.set(.5, .25, 1); s.position.y = .7; s.renderOrder = 9; egg.add(s); u.badge = s; u.badgeN = n;
}
// 金色小腳印：一次畫完（InstancedMesh）
export function makeSteps(n = 8) {
  const sh = new T.Shape(); sh.absellipse(0, 0, .18, .28, 0, Math.PI * 2); const g = new T.ShapeGeometry(sh, 8); g.rotateX(-Math.PI / 2);
  const toe = new T.CircleGeometry(.08, 10); toe.rotateX(-Math.PI / 2); toe.translate(0, 0, -.4); /* 14:1x 陳老闆：腳印太小太淡看不懂 → 放大一倍、顏色加深、一路排到館門口 */ const gg = mergeGeometries([NI(g), NI(toe)]);
  const m = new T.InstancedMesh(gg, new T.MeshBasicMaterial({ color: '#D99A1A', transparent: true, opacity: 1, depthWrite: false }), n); m.count = 0; m.frustumCulled = false; m.renderOrder = 2; return m;
}
const _o = new (class { constructor() { this.m = null } })();
export function placeSteps(mesh, from, to, y) {
  if (!_o.m) _o.m = new T.Object3D(); const d = new T.Vector3(to.x - from.x, 0, to.z - from.z); const L = d.length(); if (L < 3) { mesh.count = 0; return } d.normalize();
  const side = new T.Vector3(-d.z, 0, d.x); const n = Math.min(mesh.instanceMatrix.count, Math.floor(Math.min(L - 1.5, 44) / 1.1)); const ang = Math.atan2(d.x, d.z) + Math.PI;
  for (let i = 0; i < n; i++) { const k = 1.2 + i * 1.1; const s = i % 2 ? .24 : -.24; _o.m.position.set(from.x + d.x * k + side.x * s, y(from.x + d.x * k, from.z + d.z * k) + .04, from.z + d.z * k + side.z * s); _o.m.rotation.set(0, ang, 0); _o.m.updateMatrix(); mesh.setMatrixAt(i, _o.m.matrix) }
  mesh.count = n; mesh.instanceMatrix.needsUpdate = true;
}
// ---------- 開蛋文件（律師函外框；知識島用書院框）----------
const LAW = ['Regret an online purchase? Generally you can return it within 7 days, with exceptions such as fresh food and custom items.｜Consumer Protection Act, Art. 19', 'A thick contract you’re afraid to sign? Businesses must give you a review period of up to 30 days, depending on the industry.｜Consumer Protection Act, Art. 11-1', 'Landlord asking for 3 months’ deposit? For residential leases, the cap is 2 months.｜Rental Housing Market Development and Regulation Act, Art. 7', 'Kept late after work? For the initial 2 hours of overtime, pay is at least one third more.｜Labor Standards Act, Art. 24', 'Six months into a new job? You get 3 days of annual leave.｜Labor Standards Act, Art. 38', 'Found a wallet on the street? Keeping it may be the crime of misappropriating lost property.｜Criminal Code, Art. 337', 'Driving after drinking? A breath test of 0.25 may be a public endangerment crime, and lower readings can still bring a fine.｜Criminal Code, Art. 185-3; Road Traffic Management and Penalty Act, Art. 35', 'Lent money with no IOU? LINE chats and transfer records can serve as evidence.｜Code of Civil Procedure, Art. 222', 'Borrower says waiting long enough cancels the debt? Loan claims generally last 15 years.｜Civil Code, Art. 125', 'Deliberately insulting someone online? It may be public insult.｜Criminal Code, Art. 309', 'A home bought before marriage: split in a divorce? Generally no, but mortgage paid from marital earnings may count.｜Civil Code, Arts. 1030-1 and 1030-2', 'Writing your own will? Handwrite all of it, date it and sign it yourself.｜Civil Code, Art. 1190', 'Happy 18th birthday! From today you’re an adult and can sign contracts on your own.｜Civil Code, Art. 12', 'Walking your pet? Someone aged 7 or older must accompany it, and aggressive pets need an adult and proper safety gear.｜Animal Protection Act, Art. 20', 'Lost your attendance bonus for taking wedding or maternity leave? Employers can’t do that.｜Rules for Labor Leave, Art. 9; Gender Equality in Employment Act, Art. 21'];
export const LAW_TIPS = LAW;
const ISLE = { castle: 'Wei & Yang Castle Store', lit: 'Resolution Island', med: 'Care Island', fam: 'Harmony Island', biz: 'Venture Island', know: 'Law Quest Island' };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function roc() { const d = new Date(); return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) }
function docBody(k, who, item) {
  const w = `<span class="who">${who}</span>`, it = `“${item}”`;
  if (k === 'lit') return ['Petition', `<div class="row"><span class="k">Petitioner</span>${w}</div><div class="row sub"><span class="k">Relief sought</span></div><ol class="cn"><li><i>That petitioner ${who} be granted one ${it}.</i></li></ol>`];
  if (k === 'med') return ['Legal Opinion', `<div class="row"><span class="k">To</span>${w}</div><div class="row sub"><span class="k">Opinion</span></div><ol class="cn"><li><i>1. Upon review, one ${it} belongs to you.</i></li><li><i>2. Please keep it safe and treasure it.</i></li></ol>`];
  if (k === 'fam') return ['Agreement', `<div class="row"><span class="k">Party</span>${w}</div><div class="row sub"><span class="k">Terms</span></div><ol class="cn"><li><i>1. This island delivers one ${it} to ${who}.</i></li><li><i>2. ${who} agrees to treasure it, with no arguing and no grabbing toys.</i></li></ol>`];
  if (k === 'biz') return ['Contract', `<div class="row"><span class="k">Party A</span>Venture Island</div><div class="row"><span class="k">Party B</span>${w}</div><div class="row sub"><span class="k">Terms</span></div><ol class="cn"><li><i>Article 1　Party A delivers one ${it} to Party B.</i></li><li><i>Article 2　This contract takes effect when sealed.</i></li></ol>`];
  return ['Certificate of Collection', `<div class="row"><span class="k">Collector</span>${w}</div><div class="row sub"><span class="k">Certified</span></div><ol class="cn"><li><i>This certifies that ${who} won one ${it} at the Store, now part of the Wei & Yang collection.</i></li></ol>`];
}
const DOC_CSS = `#wyEggDoc{position:fixed;inset:0;z-index:2147482500;display:flex;align-items:center;justify-content:center;background:rgba(14,20,40,.42);font-family:WYRound,"Noto Sans TC",sans-serif;-webkit-tap-highlight-color:transparent}
#wyEggDoc .letter{position:relative;width:min(370px,92vw);box-sizing:border-box;background:#FFF8EC;border-radius:18px;padding:16px 15px 14px;box-shadow:0 0 0 3px #D9B56A,0 0 0 7px #ffffffaa,0 18px 40px #1A2B4C55;color:#1A2B4C;transform:scaleY(.02);transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
#wyEggDoc .letter.on{transform:none}
#wyEggDoc .fun{position:absolute;top:11px;right:11px;background:#F26D8E;color:#fff;font-size:11px;padding:2px 9px;border-radius:999px;letter-spacing:2px}
#wyEggDoc .hd{display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px;border-bottom:2px solid #D9B56A;padding-bottom:9px;margin-bottom:9px}
#wyEggDoc .hd img{width:92px;height:92px;margin:-12px 0 -10px}
#wyEggDoc .hd b{display:block;font-family:WYMing,"Noto Serif TC",serif;font-size:27px;letter-spacing:5px;margin-top:2px}
#wyEggDoc .hd small{font-size:13.5px;color:#8A6224;letter-spacing:3px;font-weight:700}
#wyEggDoc .row{font-size:15px;line-height:1.75}#wyEggDoc .row.sub{font-weight:700;color:#3B2A14}
#wyEggDoc .k{display:inline-block;min-width:4.6em;margin-right:.5em;color:#8A6224}#wyEggDoc .who{color:#C8342B;font-size:17px;font-weight:700}
#wyEggDoc ol.cn{list-style:none;padding:0;margin:6px 0 0;font-size:14.5px;line-height:1.7}#wyEggDoc ol.cn i{font-style:normal}
#wyEggDoc .tip{margin-top:8px;padding:7px 10px;border-radius:10px;background:#FFF1D2;border:1.5px dashed #D9B56A;font-size:12.5px;line-height:1.6;color:#6A4A14;opacity:0;transition:opacity .4s}
#wyEggDoc .sig{position:relative;margin-top:8px;min-height:84px;padding-right:80px}
#wyEggDoc .fm{display:block;font-family:WYMing,"Noto Serif TC",serif;font-size:16px;letter-spacing:2px;white-space:nowrap}
#wyEggDoc .isle{font-family:WYMing,"Noto Serif TC",serif;font-size:15px;letter-spacing:2px;font-weight:700}
#wyEggDoc .date{font-size:12px;color:#6B5A3E;margin-top:2px}
#wyEggDoc .seal{position:absolute;right:-4px;bottom:0;width:80px;height:80px;opacity:0;transform:scale(3) rotate(-24deg)}
#wyEggDoc .seal.down{animation:wyEdStamp .42s cubic-bezier(.5,0,.75,0) forwards}
@keyframes wyEdStamp{0%{opacity:0;transform:scale(3) rotate(-24deg)}70%{opacity:1;transform:scale(.92) rotate(-8deg)}100%{opacity:.92;transform:scale(1) rotate(-8deg)}}
#wyEggDoc .promo{margin-top:10px;padding:8px;border-radius:10px;background:#1A2B4C;color:#fff;text-align:center;font-size:17px;font-weight:800;letter-spacing:.5px}
#wyEggDoc .foot{margin-top:7px;font-size:11.5px;color:#8C7B63;text-align:center}
#wyEggDoc .note{position:absolute;left:50%;top:-30px;transform:translateX(-50%);padding:5px 16px;border-radius:999px;background:#C8342B;color:#fff;font:900 16px WYRound;letter-spacing:3px;opacity:0;transition:opacity .3s;white-space:nowrap}
#wyEggDoc .skip{position:absolute;right:14px;bottom:calc(16px + env(safe-area-inset-bottom));padding:7px 16px;border-radius:999px;border:2px solid #E6C27A;background:#1A2B4Ce6;color:#FFE7B0;font:800 14px WYRound}
#wyEggDoc .card{position:relative;width:min(370px,92vw);box-sizing:border-box;padding:34px 18px 14px;border-radius:26px;background:radial-gradient(#f3e3bf 1.6px,transparent 2px) 0 0/14px 14px,#fffaf0;border:4px solid #E2B847;box-shadow:0 0 0 3px #fff,0 0 0 5.5px #3C93B6,0 8px 16px #0004;transform:scaleY(.02);transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
#wyEggDoc .card.on{transform:none}
#wyEggDoc .card .note{top:-62px}
#wyEggDoc .card .ttl{position:absolute;top:-17px;left:50%;transform:translateX(-50%);white-space:nowrap;font-weight:900;font-size:15px;color:#fff;padding:4px 24px;background:linear-gradient(#5bb4d2,#2f7fa0);border-radius:6px;border:2px solid #F3D47C;box-shadow:0 2px 0 #1f5d78;letter-spacing:2px}
#wyEggDoc .card .lg{position:absolute;top:-24px;left:12px;width:42px;height:42px;border-radius:50%;background:#fff url(mg-seal.png) center/82% no-repeat;border:3px solid #E2B847}
#wyEggDoc .card .st{position:absolute;color:#E2B847;font-size:14px;bottom:10px}
#wyEggDoc .card h2{margin:4px 0 2px;text-align:center;font:900 30px WYRound;letter-spacing:8px;color:#1F5F78}
#wyEggDoc .card .sub{text-align:center;font:700 12.5px WYRound;color:#8A6224;letter-spacing:3px}
#wyEggDoc .card .ln{height:2px;background:linear-gradient(90deg,transparent,#3C93B6,transparent);margin:10px 0 12px}
#wyEggDoc .card .wh{text-align:center;font:700 15px WYRound;color:#4A3420}#wyEggDoc .card .wh b{color:#C8342B;font-size:17px}
#wyEggDoc .card .pz{margin:8px auto 4px;text-align:center;font:900 26px WYRound;color:#C9963C;text-shadow:0 2px 0 #fff}#wyEggDoc .card .pz small{display:block;font:700 12.5px WYRound;color:#6A5A40;margin-top:2px}
#wyEggDoc .card .help{margin-top:12px;background:#fff;border:2px solid #9CCFD8;border-radius:16px;padding:8px 12px 10px;font-size:13px;font-weight:700;color:#21364a;line-height:1.65;opacity:0;transition:opacity .4s}
#wyEggDoc .card .help h4{margin:0 0 4px;font-size:13px;color:#fff;display:inline-block;background:linear-gradient(#5bb4d2,#2f7fa0);padding:1px 12px;border-radius:10px;border:2px solid #F3D47C}
#wyEggDoc .card .fm,#wyEggDoc .card .isle{font-family:WYRound,"Noto Sans TC",sans-serif;font-weight:800}#wyEggDoc .card .isle{color:#1F5F78}
#wyEggDoc .card .promo{background:linear-gradient(#5bb4d2,#2f7fa0);border:2px solid #F3D47C;border-radius:12px}`;
// 顯示文件 → 蓋章 →「蓋章生效」→ 回呼；quick＝第二顆以後快速
export function showDoc(isle, who, item, quick) {
  return new Promise(res => {
    if (!document.getElementById('wyEggDocCss')) { const st = document.createElement('style'); st.id = 'wyEggDocCss'; st.textContent = DOC_CSS; document.head.appendChild(st) }
    const tip = LAW[Math.floor(Math.random() * LAW.length)]; who = esc(who || 'Lawlander'); item = esc(item);
    const sh = document.createElement('div'); sh.id = 'wyEggDoc';
    const seal = `<img class="seal" src="wy-seal-red.png" alt="">`;
    const sig = `<div class="sig"><b class="fm">Wei & Yang International Law Firm</b><div class="isle">${ISLE[isle] || ISLE.castle}</div><div class="date">${roc()}</div>${seal}</div><div class="promo">LINE @wylaw</div><div class="foot">For fun only. This document has no legal effect.</div>`;
    if (isle === 'know') sh.innerHTML = `<div class="card"><i class="lg"></i><div class="ttl">Hall of Wisdom</div><span class="st" style="left:14px">✦</span><span class="st" style="right:14px">✦</span><span class="fun">Just for fun</span><div class="note">Sealed!</div><h2>Certificate of Law</h2><div class="sub">Wei & Yang International Law Firm</div><div class="ln"></div><div class="wh">Today <b>${who}</b> opened on Law Quest Island</div><div class="pz">“${item}”<small>Added to the Hall of Wisdom collection</small></div><div class="help tip"><h4>Law Tip</h4><br>${tip}</div>${sig}</div>`;
    else { const [t, b] = docBody(isle, who, item); sh.innerHTML = `<div class="letter"><span class="fun">Just for fun</span><div class="note">Sealed!</div><div class="hd"><img src="office-logo-512.png" alt=""><b>${t}</b><small>Wei & Yang International Law Firm</small></div>${b}<div class="tip">Law tip: ${tip}</div>${sig}</div>` }
    let done = false; const fin = () => { if (done) return; done = true; sh.remove(); res() };
    if (window.__wyEggSkip) { const k = document.createElement('button'); k.type = 'button'; k.className = 'skip'; k.textContent = 'Skip'; k.onclick = e => { e.stopPropagation(); fin() }; sh.appendChild(k) }
    document.body.appendChild(sh); const box = sh.firstElementChild; const sfx = k => { try { window.wySfx && window.wySfx(k) } catch (e) { } };
    const q = quick ? .45 : 1;
    requestAnimationFrame(() => box.classList.add('on'));
    setTimeout(() => { const t = box.querySelector('.tip'); if (t) t.style.opacity = 1 }, 900 * q);
    setTimeout(() => { box.querySelector('.seal').classList.add('down'); sfx('pop') }, 1700 * q);
    setTimeout(() => { box.querySelector('.note').style.opacity = 1; sfx('shine') }, 2150 * q);
    setTimeout(fin, (quick ? 1500 : 3600));
    sh.addEventListener('click', e => { if (window.__wyEggSkip && !e.target.closest('.skip')) fin() });
  });
}
