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
const LAW = ['網購後悔了？7 天內原則上可以退貨，生鮮、客製化商品等例外。｜消保法第 19 條', '合約厚厚一疊，不敢簽？業者要先給您審閱期，最長 30 天，天數依行業而定。｜消保法第 11 條之 1', '房東押金收 3 個月？住宅租屋最多只能收 2 個月。｜租賃住宅市場發展及管理條例第 7 條', '下班又被留下來？加班前 2 小時，加班費至少多給 1/3。｜勞基法第 24 條', '新工作做滿半年？您有 3 天特休。｜勞基法第 38 條', '路上撿到錢包？占為己有，可能觸犯侵占遺失物罪。｜刑法第 337 條', '喝了酒還開車？酒測達 0.25 就可能構成公共危險罪，未達標準也可能被罰鍰。｜刑法第 185 條之 3、道路交通管理處罰條例第 35 條', '朋友借錢沒寫借據？LINE 對話、轉帳紀錄也能當證據。｜民事訴訟法第 222 條', '欠錢的人說拖久就不用還？借款請求權原則上有 15 年。｜民法第 125 條', '在網路上故意貶損別人名譽？可能構成公然侮辱。｜刑法第 309 條', '婚前買的房子，離婚要分嗎？原則上不用分，但婚後用薪水繳的房貸可能要算進去。｜民法第 1030 條之 1、之 2', '想自己寫遺囑？要全文親筆、寫日期、親自簽名。｜民法第 1190 條', '18 歲生日快樂！從今天起，您就是成年人，可以自己簽約了。｜民法第 12 條', '帶毛小孩出門？要有 7 歲以上的人陪同，具攻擊性的寵物還要成年人陪同並做好防護。｜動物保護法第 20 條', '請婚假、產假被扣全勤？公司不可以這樣做。｜勞工請假規則第 9 條、性別平等工作法第 21 條'];
export const LAW_TIPS = LAW;
const ISLE = { castle: '德威陽城堡　本店', lit: '訴訟法律島', med: '醫療法律島', fam: '家庭生活島', biz: '企業商務島', know: '法律知識島' };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function roc() { const d = new Date(); return `中華民國 ${d.getFullYear() - 1911} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日` }
function docBody(k, who, item) {
  const w = `<span class="who">${who}</span>`, it = `「${item}」`;
  if (k === 'lit') return ['聲請狀', `<div class="row"><span class="k">聲請人</span>${w}</div><div class="row sub"><span class="k">聲請事項</span></div><ol class="cn"><li><i>請准聲請人${who}，獲得${it}一件。</i></li></ol>`];
  if (k === 'med') return ['法律意見書', `<div class="row"><span class="k">受文者</span>${w} 台端</div><div class="row sub"><span class="k">意見</span></div><ol class="cn"><li><i>一、經審閱，${it}一件確屬台端所有。</i></li><li><i>二、請台端妥善保管，好好珍藏。</i></li></ol>`];
  if (k === 'fam') return ['協議書', `<div class="row"><span class="k">立協議書人</span>${w}</div><div class="row sub"><span class="k">協議內容</span></div><ol class="cn"><li><i>一、本島將${it}一件交付${who}。</i></li><li><i>二、${who}同意好好珍藏，不吵架、不搶玩具。</i></li></ol>`];
  if (k === 'biz') return ['合約書', `<div class="row"><span class="k">甲方</span>德威陽企業商務島</div><div class="row"><span class="k">乙方</span>${w}</div><div class="row sub"><span class="k">約定事項</span></div><ol class="cn"><li><i>第一條　甲方交付${it}一件予乙方。</i></li><li><i>第二條　本約自蓋章時生效。</i></li></ol>`];
  return ['收藏證書', `<div class="row"><span class="k">收藏人</span>${w}</div><div class="row sub"><span class="k">證明事項</span></div><ol class="cn"><li><i>茲證明${who}於本店扭到${it}一件，列入德威陽珍藏。</i></li></ol>`];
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
    const tip = LAW[Math.floor(Math.random() * LAW.length)]; who = esc(who || '島民'); item = esc(item);
    const sh = document.createElement('div'); sh.id = 'wyEggDoc';
    const seal = `<img class="seal" src="wy-seal-red.png" alt="">`;
    const sig = `<div class="sig"><b class="fm">德威陽國際法律事務所</b><div class="isle">${ISLE[isle] || ISLE.castle}</div><div class="date">${roc()}</div>${seal}</div><div class="promo">LINE @wylaw</div><div class="foot">本文件為網站遊戲趣味內容，不具任何法律效力</div>`;
    if (isle === 'know') sh.innerHTML = `<div class="card"><i class="lg"></i><div class="ttl">德威陽智慧殿堂</div><span class="st" style="left:14px">✦</span><span class="st" style="right:14px">✦</span><span class="fun">趣味</span><div class="note">蓋章生效</div><h2>法學典章</h2><div class="sub">德威陽國際法律事務所</div><div class="ln"></div><div class="wh"><b>${who}</b> 今日於法律知識島開到</div><div class="pz">「${item}」<small>收入德威陽智慧殿堂典藏</small></div><div class="help tip"><h4>法律小知識</h4><br>${tip}</div>${sig}</div>`;
    else { const [t, b] = docBody(isle, who, item); sh.innerHTML = `<div class="letter"><span class="fun">趣味</span><div class="note">蓋章生效</div><div class="hd"><img src="office-logo-512.png" alt=""><b>${t}</b><small>德威陽國際法律事務所</small></div>${b}<div class="tip">法律小提醒：${tip}</div>${sig}</div>` }
    let done = false; const fin = () => { if (done) return; done = true; sh.remove(); res() };
    if (window.__wyEggSkip) { const k = document.createElement('button'); k.type = 'button'; k.className = 'skip'; k.textContent = '跳過'; k.onclick = e => { e.stopPropagation(); fin() }; sh.appendChild(k) }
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
