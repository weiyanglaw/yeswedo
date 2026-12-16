// v535 扭蛋小物 3D 模型（取自 12-01 定稿預覽 /home/claude/prev/items/items.html，畫法完全不變）
import * as THREE from 'three';
const sc = {}, r = {}, K = ''; const W = 1, H = 1;
let view = 'item', fitK = 1, floorY = 0; const camDir = { set() { return camDir } }; const pending = [];
const M = (c, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color: c, roughness: .45, metalness: 0 }, o));
const GOLD = M('#F4CC62', { metalness: .45, roughness: .28, clearcoat: 1, emissive: '#6A4A00', emissiveIntensity: .12 });
const ROYAL = M('#3F63B5', { roughness: .3, clearcoat: .8 });
const add = (g, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o };
const tex = (src) => { const t = new THREE.TextureLoader().load('./' + src); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t };
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t };


// ---------- 珠寶材質與工具（本店用） ----------
const GEM = (c, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color: c, roughness: 0, metalness: 0, transmission: .82, thickness: .25, ior: 2.1, clearcoat: 1, iridescence: .25, flatShading: true, envMapIntensity: 1.6 }, o));
const RUBY = GEM('#E0263F'), SAPH = GEM('#2F5BD8'), EMER = GEM('#18A86B'), DIAM = GEM('#DDEFFF', { ior: 2.4, iridescence: .9, transmission: .55, emissive: '#9FC8F0', emissiveIntensity: .15 }), CITR = GEM('#FFC23A'), AQUA = GEM('#6FD3E8');
const PEARL = M('#FFF8EE', { roughness: .12, clearcoat: 1, sheen: 1, sheenColor: '#FFE6F0', iridescence: .7, iridescenceIOR: 1.5 });
const GOLD2 = M('#FFD873', { metalness: .45, roughness: .2, clearcoat: 1, emissive: '#7A5200', emissiveIntensity: .22 });
const ROSEG = M('#F4BFA6', { metalness: .5, roughness: .22, clearcoat: 1, emissive: '#5A2A10', emissiveIntensity: .08 });
const ENAMEL = (c) => M(c, { roughness: .08, clearcoat: 1, clearcoatRoughness: .02 });
const gem = (g, m, x, y, z, s = .06, cut = 'oct') => { const geo = cut === 'oct' ? new THREE.OctahedronGeometry(s, 0) : cut === 'round' ? new THREE.IcosahedronGeometry(s, 1) : new THREE.CylinderGeometry(s, s * .45, s * .9, 8, 1); const o = add(g, geo, m, x, y, z); if (cut === 'oct') o.scale.set(1, .7, 1); const bez = add(g, new THREE.TorusGeometry(s * 1.02, s * .15, 6, 16), GOLD2, x, y, z); bez.lookAt(new THREE.Vector3(x, y, z).multiplyScalar(2)); return o };
const pearlRow = (g, curve, n, r = .03) => { for (let i = 0; i < n; i++) { const p = curve.getPoint(i / (n - 1)); add(g, new THREE.SphereGeometry(r, 14, 10), PEARL, p.x, p.y, p.z) } };
const filigree = (g, R, y, n = 12, rad = .012) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const c = add(g, new THREE.TorusGeometry(R * .18, rad, 6, 18, Math.PI * 1.6), GOLD2, Math.cos(a) * R, y, Math.sin(a) * R); c.rotation.set(Math.PI / 2, 0, a) } };

// ---------------- items ----------------
const B = {};
B.cocoa = g => { // 熱可可（德威陽 Logo 馬克杯）
  const mug = new THREE.Group(); g.add(mug);
  const body = new THREE.LatheGeometry([[0, 0], [.42, 0], [.46, .04], [.48, .2], [.5, .9], [.5, .98], [.46, .98], [.45, .2], [.0, .2]].map(p => new THREE.Vector2(p[0], p[1])), 48);
  add(mug, body, M('#FFFDF6', { roughness: .18, clearcoat: 1 }));
  add(mug, new THREE.TorusGeometry(.49, .022, 10, 48), GOLD, 0, .97, 0).rotation.x = Math.PI / 2;
  add(mug, new THREE.TorusGeometry(.47, .016, 10, 48), GOLD, 0, .06, 0).rotation.x = Math.PI / 2;
  const band = add(mug, new THREE.CylinderGeometry(.505, .505, .1, 48, 1, true), ROYAL, 0, .82, 0);
  const lt = tex('logo-cup.png'); const lg = new THREE.CylinderGeometry(.503, .503, .5, 48, 1, true, -0.62, 1.24);
  add(mug, lg, new THREE.MeshPhysicalMaterial({ map: lt, transparent: true, roughness: .3, metalness: .6, alphaTest: .05 }), 0, .46, 0);
  const h = add(mug, new THREE.TorusGeometry(.2, .055, 14, 32, Math.PI * 1.25), M('#FFFDF6', { roughness: .18, clearcoat: 1 }), .52, .55, 0); h.rotation.z = -Math.PI * .62;
  add(mug, new THREE.CylinderGeometry(.455, .455, .02, 40), M('#5A3221', { roughness: .25, clearcoat: .6 }), 0, .9, 0);
  const cream = M('#FFF7EC', { roughness: .55, sheen: 1, sheenColor: '#FFFFFF' });
  for (let i = 0; i < 4; i++) add(mug, new THREE.TorusGeometry(.28 - i * .065, .085 - i * .012, 12, 30), cream, 0, .96 + i * .07, 0).rotation.x = Math.PI / 2;
  add(mug, new THREE.ConeGeometry(.07, .14, 16), cream, 0, 1.25, 0);
  const mm = [M('#FFE3EC', { roughness: .7 }), M('#FFFFFF', { roughness: .7 })];
  [[.28, .05], [-.25, .14], [.06, -.3], [-.1, .3]].forEach(([x, z], i) => { const b = add(mug, new THREE.BoxGeometry(.11, .09, .11), mm[i % 2], x, .99, z); b.rotation.set(.3 * i, .7 * i, .2) });
  add(mug, new THREE.CylinderGeometry(.018, .018, .5, 8), M('#6A3B22'), .18, 1.2, -.08).rotation.z = -.35;
  add(mug, new THREE.SphereGeometry(.03, 10, 8), M('#E9BE5C', { metalness: .4 }), -.05, 1.3, .05);
  mug.rotation.y = -.15;
};
B.dandelion = g => { // 蒲公英
  const curve = new THREE.CatmullRomCurve3([[0, 0, 0], [.05, .5, 0], [-.02, 1.0, .02], [.04, 1.5, 0]].map(p => new THREE.Vector3(...p)));
  add(g, new THREE.TubeGeometry(curve, 30, .025, 8), M('#6FA65A', { roughness: .6 }));
  const leafS = new THREE.Shape(); leafS.moveTo(0, 0); for (let i = 0; i <= 8; i++) { const t = i / 8; leafS.lineTo(.12 * Math.sin(t * Math.PI) + (i % 2 ? .05 : 0), t * .7) } for (let i = 8; i >= 0; i--) { const t = i / 8; leafS.lineTo(-.12 * Math.sin(t * Math.PI) - (i % 2 ? .05 : 0), t * .7) }
  for (const s of [-1, 1]) { const l = add(g, new THREE.ExtrudeGeometry(leafS, { depth: .01, bevelEnabled: false }), M('#79B464', { side: 2 }), 0, .02, 0); l.rotation.set(-.3, s > 0 ? .3 : 2.6, s * .9) }
  add(g, new THREE.SphereGeometry(.07, 16, 12), M('#C9B98A', { roughness: .8 }), .04, 1.5, 0);
  const head = new THREE.Group(); head.position.set(.04, 1.5, 0); g.add(head);
  const sm = M('#FFFFFF', { roughness: .4, transmission: .2, sheen: 1 }), stalk = M('#F4EEDC', { roughness: .6 });
  const N = 110; for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, rr = Math.sqrt(1 - y * y), th = i * 2.399963; const d = new THREE.Vector3(Math.cos(th) * rr, y, Math.sin(th) * rr); if (d.y < -.55) continue;
    const s = new THREE.Mesh(new THREE.CylinderGeometry(.004, .004, .3, 4), stalk); s.position.copy(d.clone().multiplyScalar(.2)); s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); head.add(s);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(.035, 8, 6), sm); tip.scale.set(1, .45, 1); tip.position.copy(d.clone().multiplyScalar(.36)); tip.quaternion.copy(s.quaternion); head.add(tip) }
  for (const [x, y, z] of [[.55, 1.95, .1], [.8, 2.2, -.1], [.38, 2.3, .2]]) { const f = new THREE.Group(); f.position.set(x, y, z); f.rotation.z = -.5; g.add(f); add(f, new THREE.CylinderGeometry(.004, .004, .16, 4), stalk, 0, -.08, 0); add(f, new THREE.SphereGeometry(.035, 8, 6), sm).scale.set(1, .45, 1); }
};
const trail = (g, make, n = 7) => { view = 'trail'; camDir.set(.1, 1.1, 1); fitK = .78;
  add(g, new THREE.PlaneGeometry(4.2, 1.9), M('#E6D6B2', { roughness: .9 }), 0, -.001, 0).rotation.x = -Math.PI / 2;
  for (let i = 0; i < n; i++) { const o = make(i); const s = i % 2 ? 1 : -1; o.position.set(-1.75 + i * .58, .012, s * .28); o.scale.multiplyScalar(1.6); o.rotation.y = (s * .4) + i * .3; o.scale.multiplyScalar(1 - (n - 1 - i) * 0 ); o.userData.fade = (n - 1 - i) / n; g.add(o) } };
B.ginkgo = g => trail(g, i => { const S = new THREE.Shape(); S.moveTo(0, 0); S.lineTo(-.03, .12); S.absarc(0, .12, .26, Math.PI * .95, Math.PI * .05, true); S.lineTo(.03, .12); S.lineTo(0, 0);
  const o = new THREE.Group(); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .015, bevelEnabled: true, bevelSize: .008, bevelThickness: .005 }), M(i % 3 ? '#F2C14E' : '#E9A93A', { roughness: .5, sheen: .5, transparent: true, opacity: .7 + .3 * i / 6 })); m.rotation.x = -Math.PI / 2; o.add(m);
  const notch = new THREE.Mesh(new THREE.BoxGeometry(.012, .02, .1), M('#EADCBC')); notch.position.set(0, .015, -.36); o.add(notch); o.scale.setScalar(.95); return o });
B.snowfx = g => trail(g, i => { const o = new THREE.Group(); const m = M('#FFFFFF', { roughness: .2, clearcoat: 1, color: '#BFDDF7', emissive: '#9CC8F0', emissiveIntensity: .25, transparent: true, opacity: .75 + .25 * i / 6 });
  for (let k = 0; k < 6; k++) { const a = new THREE.Group(); a.rotation.y = k * Math.PI / 3; o.add(a); const arm = new THREE.Mesh(new THREE.BoxGeometry(.4, .02, .045), m); arm.position.x = .2; a.add(arm);
    for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.13, .02, .035), m); b.position.set(.26, 0, s * .05); b.rotation.y = s * .8; a.add(b) } }
  o.add(new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .025, 6), m)); o.scale.setScalar(.5); return o });
B.moneytree = g => { // 搖錢樹（手持小盆）
  add(g, new THREE.LatheGeometry([[0, 0], [.32, 0], [.4, .32], [.44, .36], [0, .36]].map(p => new THREE.Vector2(...p)), 40), M('#C2272D', { roughness: .3, clearcoat: 1 }));
  add(g, new THREE.TorusGeometry(.42, .03, 8, 40), GOLD, 0, .35, 0).rotation.x = Math.PI / 2;
  const ft = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#C2272D'; c.fillRect(0, 0, w, h); c.fillStyle = '#F6CE6B'; c.font = 'bold 84px WYRound,serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LUCK', w / 2, h / 2 + 4) });
  add(g, new THREE.CylinderGeometry(.385, .345, .2, 40, 1, true, -0.5, 1.0), M('#fff', { map: ft, roughness: .3 }), 0, .17, 0).rotation.y = Math.PI;
  const trunk = M('#7A4A2A', { roughness: .7 });
  const T = new THREE.CatmullRomCurve3([[0, .3, 0], [.04, .7, 0], [-.03, 1.05, 0]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(T, 12, .06, 8), trunk);
  const leaf = M('#3E9A4E', { roughness: .45, clearcoat: .4 }); const coin = M('#F2C14E', { metalness: .9, roughness: .22 }); const red = M('#D7262E', { roughness: .5 });
  const cl = [[0, 1.25, 0, .42], [-.32, 1.1, .1, .3], [.32, 1.12, -.05, .32], [0, 1.5, .05, .28]];
  cl.forEach(([x, y, z, s]) => add(g, new THREE.IcosahedronGeometry(s, 3), leaf, x, y, z));
  const coinG = new THREE.CylinderGeometry(.12, .12, .025, 28);
  const sq = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#FFD45A'; c.fillRect(0, 0, w, h); c.strokeStyle = '#E0A93A'; c.lineWidth = 8; c.beginPath(); c.arc(64, 64, 56, 0, 7); c.stroke(); c.fillStyle = '#C8202A'; c.fillRect(48, 48, 32, 32) });
  const cm = M('#fff', { map: sq, metalness: .35, roughness: .3, clearcoat: 1, emissive: '#5A3A00', emissiveIntensity: .15 });
  for (let i = 0; i < 14; i++) { const th = -1.2 + (i % 7) * .45, yy = .92 + Math.floor(i / 7) * .32 + (i % 2) * .08; const rr = .58; const x = Math.cos(th) * rr, z = Math.sin(th) * rr * .2 + .45;
    add(g, new THREE.CylinderGeometry(.004, .004, .14, 4), red, x, yy + .06, z); const c = add(g, coinG, cm, x, yy - .06, z); c.rotation.set(Math.PI / 2, 0, 0); }
};
B.couplet = g => { // 春聯捲軸（手持）
  const t = canvasTex(256, 1024, (c, w, h) => { c.fillStyle = '#C8202A'; c.fillRect(0, 0, w, h); c.strokeStyle = '#F2C14E'; c.lineWidth = 14; c.strokeRect(18, 18, w - 36, h - 36); c.lineWidth = 4; c.strokeRect(34, 34, w - 68, h - 68);
    c.fillStyle = '#F6CE6B'; c.font = 'bold 150px WYRound,"Noto Serif CJK TC", "Noto Sans CJK TC", serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; ['新', '春', '有', '法', '度'].forEach((ch, i) => c.fillText(ch, w / 2, 150 + i * 182)); });
  const paper = add(g, new THREE.PlaneGeometry(.62, 2.3, 1, 1), M('#fff', { map: t, roughness: .55, side: 2 }), 0, 0, 0);
  for (const y of [1.18, -1.18]) { add(g, new THREE.CylinderGeometry(.045, .045, .78, 20), GOLD, 0, y, .02).rotation.z = Math.PI / 2; for (const s of [-1, 1]) add(g, new THREE.SphereGeometry(.06, 16, 12), GOLD, s * .42, y, .02) }
  const tas = M('#C8202A', { roughness: .6 }); for (const s of [-1, 1]) { add(g, new THREE.SphereGeometry(.045, 12, 10), GOLD, s * .42, -1.29, .02); add(g, new THREE.ConeGeometry(.05, .26, 12), tas, s * .42, -1.46, .02).rotation.x = Math.PI }
  g.rotation.set(0, -.35, .06);
};
B.lantern = g => { // 生肖燈籠（2027 羊年）
  add(g, new THREE.CylinderGeometry(.02, .02, 1.6, 8), GOLD, .02, 1.45, 0).rotation.z = .5;
  add(g, new THREE.CylinderGeometry(.008, .008, .35, 6), M('#C8202A'), 0, .82, 0);
  const wool = M('#FFF6E4', { roughness: .85, sheen: 1, sheenColor: '#FFFFFF', emissive: '#FFD9A0', emissiveIntensity: .18 });
  const body = new THREE.Group(); body.position.y = .3; g.add(body);
  for (let i = 0; i < 34; i++) { const y = 1 - 2 * (i + .5) / 34, rr = Math.sqrt(1 - y * y), th = i * 2.4; add(body, new THREE.SphereGeometry(.17, 14, 10), wool, Math.cos(th) * rr * .38, y * .3, Math.sin(th) * rr * .3) }
  add(body, new THREE.SphereGeometry(.36, 24, 18), wool).scale.set(1.05, .8, .85);
  const face = M('#F3D7B8', { roughness: .6 }); const hd = add(body, new THREE.SphereGeometry(.2, 24, 18), face, .1, .05, .3); hd.scale.set(1, .92, .9);
  for (const s of [-1, 1]) { add(body, new THREE.SphereGeometry(.028, 10, 8), M('#2B2321'), .1 + s * .075, .09, .48); add(body, new THREE.SphereGeometry(.03, 10, 8), M('#F7A8B6', { roughness: .8 }), .1 + s * .12, 0, .46).scale.set(1, .6, .4);
    const horn = new THREE.Mesh(new THREE.TorusGeometry(.07, .03, 10, 20, Math.PI * 1.5), M('#E7C27A', { metalness: .3, roughness: .4 })); horn.position.set(.1 + s * .16, .2, .26); horn.rotation.set(0, s * .5, s > 0 ? 0 : Math.PI); body.add(horn);
    const ear = add(body, new THREE.SphereGeometry(.07, 12, 8), face, .1 + s * .24, .08, .24); ear.scale.set(1.4, .5, .7) }
  for (let i = 0; i < 4; i++) add(body, new THREE.SphereGeometry(.05, 10, 8), wool, .1 + (i - 1.5) * .06, .22, .33);
  add(body, new THREE.TorusGeometry(.12, .02, 8, 24), GOLD, .1, -.12, .24).rotation.x = Math.PI / 2.4;
  add(body, new THREE.SphereGeometry(.04, 12, 10), GOLD, .1, -.2, .33);
  const tag = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#C8202A'; c.beginPath(); c.arc(128, 128, 120, 0, 7); c.fill(); c.strokeStyle = '#F2C14E'; c.lineWidth = 10; c.stroke(); c.fillStyle = '#F6CE6B'; c.font = 'bold 120px WYRound,serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('羊', 128, 136) });
  add(body, new THREE.CircleGeometry(.11, 30), M('#fff', { map: tag, roughness: .4 }), -.3, -.02, .22).rotation.y = -.5;
  add(g, new THREE.CylinderGeometry(.08, .1, .06, 20), GOLD, 0, -.02, 0); add(g, new THREE.ConeGeometry(.07, .32, 16), M('#C8202A', { roughness: .6 }), 0, -.22, 0).rotation.x = Math.PI;
  add(g, new THREE.CylinderGeometry(.08, .1, .06, 20), GOLD, 0, .62, 0);
};
B.heartballoon = g => { // 愛心氣球
  const S = new THREE.Shape(); S.moveTo(0, -.55); S.bezierCurveTo(.1, -.35, .6, -.1, .55, .22); S.bezierCurveTo(.5, .52, .12, .55, 0, .3); S.bezierCurveTo(-.12, .55, -.5, .52, -.55, .22); S.bezierCurveTo(-.6, -.1, -.1, -.35, 0, -.55);
  const geo = new THREE.ExtrudeGeometry(S, { depth: .2, bevelEnabled: true, bevelSize: .14, bevelThickness: .18, bevelSegments: 10, curveSegments: 32 }); geo.center();
  add(g, geo, M('#F2577A', { roughness: .12, clearcoat: 1, clearcoatRoughness: .05, sheen: .3 }), 0, 1.7, 0).rotation.y = .25;
  add(g, new THREE.ConeGeometry(.05, .08, 12), M('#E14466', { roughness: .2 }), 0, 1.1, 0).rotation.x = Math.PI;
  const lt = tex('logo-cup.png'); add(g, new THREE.PlaneGeometry(.36, .44), new THREE.MeshPhysicalMaterial({ map: lt, transparent: true, metalness: .7, roughness: .25, alphaTest: .05 }), .1, 1.72, .43).rotation.y = .25;
  const C = new THREE.CatmullRomCurve3([[0, 1.07, 0], [.06, .75, 0], [-.05, .4, .02], [.03, 0, 0]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(C, 30, .006, 6), M('#FFFFFF'));
  add(g, new THREE.TorusGeometry(.06, .012, 8, 20), GOLD, .03, 0, 0);
};
B.liegg = g => { // 立蛋（端午蛋兜）
  const egg = add(g, new THREE.LatheGeometry(Array.from({ length: 25 }, (_, i) => { const t = i / 24, a = t * Math.PI; return new THREE.Vector2(Math.sin(a) * .26 * (1 - .18 * t), -Math.cos(a) * .36) }), 40), M('#FBF3E4', { roughness: .35, clearcoat: .6 }), 0, .4, 0);
  const net = M('#D7262E', { roughness: .5 });
  for (let i = 0; i < 8; i++) { const c = new THREE.Mesh(new THREE.TorusGeometry(.27, .012, 6, 40, Math.PI), net); c.position.y = .38; c.rotation.set(0, i * Math.PI / 8, Math.PI / 2); g.add(c) }
  add(g, new THREE.TorusGeometry(.24, .015, 6, 40), net, 0, .48, 0).rotation.x = Math.PI / 2;
  add(g, new THREE.TorusGeometry(.2, .015, 6, 40), net, 0, .22, 0).rotation.x = Math.PI / 2;
  add(g, new THREE.CylinderGeometry(.008, .008, .7, 6), net, 0, 1.08, 0);
  add(g, new THREE.SphereGeometry(.05, 12, 10), GOLD, 0, .76, 0);
  for (const s of [-1, 1]) { add(g, new THREE.SphereGeometry(.035, 10, 8), GOLD, s * .05, .02, 0); add(g, new THREE.ConeGeometry(.035, .2, 10), M('#2E8B57', { roughness: .6 }), s * .05, -.1, 0).rotation.x = Math.PI }
  add(g, new THREE.TorusGeometry(.07, .02, 8, 20), GOLD, 0, 1.44, 0);
};
B.sparkler = g => { // 仙女棒
  add(g, new THREE.CylinderGeometry(.012, .012, 1.6, 8), M('#8A8F98', { metalness: .6, roughness: .4 }), 0, .8, 0);
  add(g, new THREE.CylinderGeometry(.03, .03, .7, 10), M('#4A4A50', { roughness: .8 }), 0, 1.25, 0);
  add(g, new THREE.CylinderGeometry(.035, .035, .25, 12), GOLD, 0, .12, 0);
  const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? .4 : 1; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; i ? star.lineTo(x, y) : star.moveTo(x, y) }
  const sg = new THREE.ExtrudeGeometry(star, { depth: .2, bevelEnabled: true, bevelSize: .1, bevelThickness: .1 }); sg.center();
  const cols = ['#FFE07A', '#FFF4C8', '#FFC94D', '#FFFFFF'];
  for (let i = 0; i < 26; i++) { const th = i * 2.4, ph = Math.acos(1 - 2 * ((i + .5) / 26)); const d = new THREE.Vector3(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th)); const rr = .22 + (i % 4) * .1;
    const s = add(g, sg, M(cols[i % 4], { emissive: cols[i % 4], emissiveIntensity: .7, roughness: .3 }), d.x * rr, 1.6 + d.y * rr, d.z * rr); s.scale.setScalar(.03 + (i % 3) * .012); s.rotation.set(i, i * 2, i * 3);
    if (i % 2) { const ln = add(g, new THREE.CylinderGeometry(.005, .005, rr * .8, 4), M('#FFE9A0', { emissive: '#FFD860', emissiveIntensity: .8 }), d.x * rr * .5, 1.6 + d.y * rr * .5, d.z * rr * .5); ln.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d) } }
  add(g, new THREE.SphereGeometry(.06, 16, 12), M('#FFF6D0', { emissive: '#FFE27A', emissiveIntensity: 1 }), 0, 1.6, 0);
};


B.sakura = g => { // 櫻花枝
  const br = M('#7B4B3A', { roughness: .6 });
  const C = new THREE.CatmullRomCurve3([[0, 0, 0], [.03, .6, 0], [-.05, 1.2, .02], [.06, 1.75, 0]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(C, 24, .03, 8), br);
  for (const [a, y, l] of [[.9, .8, .45], [-1.0, 1.15, .4], [.8, 1.45, .32]]) { const C2 = new THREE.CatmullRomCurve3([[0, y, 0], [Math.sin(a) * l * .5, y + l * .35, 0], [Math.sin(a) * l, y + l * .5, .03]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(C2, 12, .018, 6), br) }
  const pet = new THREE.Shape(); pet.moveTo(0, 0); pet.bezierCurveTo(.07, .04, .08, .13, .03, .16); pet.lineTo(0, .14); pet.lineTo(-.03, .16); pet.bezierCurveTo(-.08, .13, -.07, .04, 0, 0);
  const pg = new THREE.ExtrudeGeometry(pet, { depth: .01, bevelEnabled: true, bevelSize: .008, bevelThickness: .006 });
  const pm1 = M('#FFC6D6', { roughness: .45, sheen: 1, sheenColor: '#FFFFFF' }), pm2 = M('#FF9DB8', { roughness: .45 });
  const flower = (x, y, z, s) => { const f = new THREE.Group(); f.position.set(x, y, z); f.scale.setScalar(s); f.rotation.set(Math.random() - .3, Math.random() * 6, Math.random() - .5); g.add(f); for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(pg, i % 2 ? pm1 : pm2); p.rotation.set(-.35, 0, i * Math.PI * 2 / 5); p.castShadow = true; f.add(p) } const c = new THREE.Mesh(new THREE.SphereGeometry(.03, 10, 8), M('#F2C14E')); f.add(c) };
  [[.06, 1.78, 0, 1.3], [-.08, 1.62, .06, 1.1], [.38, 1.18, .02, 1.2], [.32, 1.0, .05, 1], [-.38, 1.4, .03, 1.2], [-.3, 1.28, -.03, 1], [.3, 1.62, .03, 1.1], [.12, 1.45, .08, 1], [-.05, 1.0, .05, .9], [.22, 1.85, -.02, .9]].forEach(a => flower(...a));
  for (const [x, y, z] of [[.6, 1.6, .2], [.75, 1.25, -.1], [.5, .9, .25]]) { const p = add(g, pg, pm1, x, y, z); p.rotation.set(1, .5, 2) }
  const rb = add(g, new THREE.TorusGeometry(.05, .02, 8, 16), GOLD, .02, .35, 0); rb.rotation.x = Math.PI / 2;
};
B.ramune = g => { // 彈珠汽水
  const glass = new THREE.MeshPhysicalMaterial({ color: '#7FD3E0', roughness: .05, transmission: .85, thickness: .3, ior: 1.45, clearcoat: 1, transparent: true, opacity: .9 });
  const pts = [[0, 0], [.28, 0], [.3, .05], [.3, .7], [.2, .88], [.14, .95], [.15, 1.02], [.12, 1.1], [.12, 1.28], [.14, 1.32], [0, 1.32]].map(p => new THREE.Vector2(...p));
  add(g, new THREE.LatheGeometry(pts, 40), glass);
  add(g, new THREE.CylinderGeometry(.27, .27, .55, 32), M('#BDEFF5', { roughness: .1, transmission: .6, transparent: true, opacity: .55 }), 0, .32, 0);
  add(g, new THREE.SphereGeometry(.1, 20, 16), M('#9FE7F2', { roughness: .02, transmission: .9, thickness: .2, clearcoat: 1 }), 0, .96, 0);
  add(g, new THREE.CylinderGeometry(.13, .13, .14, 24), ROYAL, 0, 1.36, 0);
  add(g, new THREE.TorusGeometry(.135, .015, 8, 24), GOLD, 0, 1.3, 0).rotation.x = Math.PI / 2;
  const lab = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#FFFDF6'; c.fillRect(0, 0, w, h); c.fillStyle = '#3F63B5'; c.fillRect(0, 0, w, 36); c.fillRect(0, h - 36, w, 36); c.strokeStyle = '#E9BE5C'; c.lineWidth = 6; c.strokeRect(0, 38, w, h - 76); c.fillStyle = '#3F63B5'; c.font = 'bold 64px WYRound,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('YES, WE DO!', w / 2 + 50, h / 2 - 14); c.font = 'bold 28px WYRound,sans-serif'; c.fillStyle = '#C99A44'; c.fillText('YES, WE DO! Ramune', w / 2 + 50, h / 2 + 42) });
  add(g, new THREE.CylinderGeometry(.302, .302, .32, 40, 1, true, -1.2, 2.4), M('#fff', { map: lab, roughness: .35 }), 0, .36, 0);
  const lt = tex('logo-cup.png'); add(g, new THREE.CylinderGeometry(.305, .305, .26, 40, 1, true, -1.05, .5), new THREE.MeshPhysicalMaterial({ map: lt, transparent: true, metalness: .6, roughness: .3, alphaTest: .05 }), 0, .36, 0);
  for (let i = 0; i < 6; i++) add(g, new THREE.SphereGeometry(.02, 8, 6), M('#FFFFFF', { transmission: .8, roughness: 0, transparent: true, opacity: .8 }), Math.sin(i * 2) * .15, .15 + i * .1, .24);
};
B.turtle = g => { // 小海龜跟班
  const shell = add(g, new THREE.SphereGeometry(.5, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2), M('#4FAE7C', { roughness: .35, clearcoat: .8 }), 0, .14, 0); shell.scale.set(1, .72, 1.15);
  const sc2 = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#4FAE7C'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2F8A5C'; c.lineWidth = 10; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; c.beginPath(); c.moveTo(256 + Math.cos(a) * 90, 256 + Math.sin(a) * 90); c.lineTo(256 + Math.cos(a) * 250, 256 + Math.sin(a) * 250); c.stroke() } c.beginPath(); for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI * 2; c.lineTo(256 + Math.cos(a) * 90, 256 + Math.sin(a) * 90) } c.stroke(); c.fillStyle = '#6CC596'; c.beginPath(); for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI * 2; c.lineTo(256 + Math.cos(a) * 82, 256 + Math.sin(a) * 82) } c.fill() });
  shell.material.map = sc2; shell.material.color.set('#ffffff'); sc2.wrapS = THREE.RepeatWrapping;
  add(g, new THREE.TorusGeometry(.5, .035, 10, 48), GOLD, 0, .14, 0).scale.set(1, 1.15, 1); g.children[g.children.length - 1].rotation.x = Math.PI / 2;
  add(g, new THREE.CylinderGeometry(.5, .46, .1, 40), M('#F5E3B0', { roughness: .5 }), 0, .1, 0).scale.set(1, 1, 1.15);
  const skin = M('#8ED3A6', { roughness: .45 });
  const head = add(g, new THREE.SphereGeometry(.24, 24, 18), skin, 0, .28, .66); head.scale.set(1, .9, 1);
  for (const s of [-1, 1]) { add(g, new THREE.SphereGeometry(.045, 12, 10), M('#2B2321'), s * .1, .34, .86); add(g, new THREE.SphereGeometry(.016, 8, 6), M('#FFFFFF', { emissive: '#fff', emissiveIntensity: .5 }), s * .1 + .015, .36, .9); add(g, new THREE.SphereGeometry(.04, 10, 8), M('#FFB3C1', { roughness: .8 }), s * .16, .24, .84).scale.set(1, .6, .4) }
  const mouth = add(g, new THREE.TorusGeometry(.04, .01, 6, 16, Math.PI), M('#3A2A20'), 0, .26, .89); mouth.rotation.z = Math.PI;
  for (const [x, z, ry] of [[.42, .38, .6], [-.42, .38, -.6], [.38, -.42, 2.4], [-.38, -.42, -2.4]]) { const f = add(g, new THREE.SphereGeometry(.16, 16, 12), skin, x, .08, z); f.scale.set(1.3, .45, .8); f.rotation.y = ry }
  add(g, new THREE.ConeGeometry(.07, .18, 12), skin, 0, .1, -.62).rotation.x = -Math.PI / 2;
  const lt = tex('logo-cup.png'); const lg = add(g, new THREE.PlaneGeometry(.22, .27), new THREE.MeshPhysicalMaterial({ map: lt, transparent: true, metalness: .7, roughness: .25, alphaTest: .05 }), 0, .5, .05); lg.rotation.x = -1.2;
  camDir.set(.6, .55, 1);
};
B.pumpkin = g => { // 小南瓜燈籠
  add(g, new THREE.CylinderGeometry(.02, .02, 1.2, 8), GOLD, 0, 1.05, 0);
  add(g, new THREE.TorusGeometry(.07, .015, 8, 20), GOLD, 0, 1.68, 0);
  const pm = M('#F28C28', { roughness: .4, clearcoat: .5, emissive: '#FF8A1E', emissiveIntensity: .12 });
  const pk = new THREE.Group(); g.add(pk); pk.position.y = .2;
  for (let i = 0; i < 8; i++) { const s = add(pk, new THREE.SphereGeometry(.3, 24, 18), pm, Math.cos(i * Math.PI / 4) * .17, 0, Math.sin(i * Math.PI / 4) * .17); s.scale.set(.7, .9, .7) }
  add(pk, new THREE.CylinderGeometry(.05, .07, .16, 10), M('#4E8A3A', { roughness: .6 }), 0, .32, 0);
  const leaf = add(pk, new THREE.SphereGeometry(.1, 12, 8), M('#5FA548'), .1, .34, 0); leaf.scale.set(1.4, .2, .8);
  const face = M('#FFE38A', { emissive: '#FFC84A', emissiveIntensity: 1.2 });
  for (const s of [-1, 1]) { const e = add(pk, new THREE.ConeGeometry(.06, .08, 3), face, s * .12, .07, .44); e.rotation.x = Math.PI / 2; }
  const m = add(pk, new THREE.TorusGeometry(.12, .025, 6, 20, Math.PI), face, 0, -.06, .43); m.rotation.z = Math.PI;
  add(pk, new THREE.CylinderGeometry(.008, .008, .48, 6), GOLD, 0, .6, 0);
};
B.pomelo = g => { // 文旦柚子
  const peel = M('#C9D86A', { roughness: .55, clearcoat: .3 });
  const pts = Array.from({ length: 30 }, (_, i) => { const t = i / 29, a = t * Math.PI; const rr = Math.sin(a) * (.42 + .1 * Math.pow(1 - t, 2)) * (1 - .25 * t * t); return new THREE.Vector2(rr, -Math.cos(a) * .5 + (t > .8 ? (t - .8) * .4 : 0)) });
  add(g, new THREE.LatheGeometry(pts, 40), peel, 0, .5, 0);
  add(g, new THREE.CylinderGeometry(.02, .03, .12, 8), M('#6A4A2A'), 0, 1.08, 0);
  for (const [r, s] of [[.6, 1], [-.6, -1]]) { const l = add(g, new THREE.SphereGeometry(.16, 16, 10), M('#4E9A3E', { roughness: .4, clearcoat: .6 }), s * .14, 1.08, 0); l.scale.set(1.3, .18, .6); l.rotation.z = r }
  const tag = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#C8202A'; c.beginPath(); c.arc(128, 128, 118, 0, 7); c.fill(); c.strokeStyle = '#F2C14E'; c.lineWidth = 10; c.stroke(); c.fillStyle = '#F6CE6B'; c.font = 'bold 66px WYRound,serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Moon', 128, 96); c.font = 'bold 44px WYRound,serif'; c.fillText('YES, WE DO!', 128, 166) });
  const t = add(g, new THREE.CircleGeometry(.14, 32), M('#fff', { map: tag, roughness: .4, side: 2 }), .2, .6, .4); t.rotation.y = .4;
  add(g, new THREE.CylinderGeometry(.005, .005, .5, 4), M('#C8202A'), .1, .85, .2).rotation.z = .6;
};
B.candycane = g => { // 拐杖糖
  const C = new THREE.CurvePath(); const L = new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1.3, 0)); C.add(L);
  const arc = new THREE.Curve(); arc.getPoint = t => new THREE.Vector3(-.25 + Math.cos(Math.PI * t) * .25, 1.3 + Math.sin(Math.PI * t) * .25, 0); C.add(arc);
  const stripes = canvasTex(64, 512, (c, w, h) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); c.fillStyle = '#D7262E'; for (let i = -4; i < 40; i++) { c.beginPath(); c.moveTo(0, i * 26); c.lineTo(w, i * 26 - 26); c.lineTo(w, i * 26 - 12); c.lineTo(0, i * 26 + 14); c.fill() } });
  stripes.wrapS = stripes.wrapT = THREE.RepeatWrapping; stripes.repeat.set(1, 3);
  add(g, new THREE.TubeGeometry(C, 120, .09, 20), M('#fff', { map: stripes, roughness: .15, clearcoat: 1 }));
  add(g, new THREE.SphereGeometry(.09, 16, 12), M('#FFFFFF', { roughness: .15, clearcoat: 1 }), 0, 0, 0);
  const bow = M('#2E8B57', { roughness: .4, clearcoat: .6 });
  for (const s of [-1, 1]) { const l = add(g, new THREE.SphereGeometry(.12, 16, 12), bow, s * .12, 1.0, .08); l.scale.set(1.2, .5, .4); l.rotation.z = s * .5 }
  add(g, new THREE.SphereGeometry(.05, 12, 10), GOLD, 0, 1.0, .1);
  for (const s of [-1, 1]) add(g, new THREE.SphereGeometry(.035, 10, 8), M('#D7262E', { clearcoat: 1 }), s * .05, .9, .11);
};
B.lion = g => { // 金色小獅子跟班（本店）
  const fur = M('#F4CC62', { metalness: .4, roughness: .3, clearcoat: 1, emissive: '#6A4A00', emissiveIntensity: .12 }), mane = M('#E9AE4A', { metalness: .4, roughness: .32, clearcoat: 1 });
  add(g, new THREE.SphereGeometry(.36, 28, 20), fur, 0, .35, -.1).scale.set(1, .85, 1.15);
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; add(g, new THREE.SphereGeometry(.13, 14, 10), mane, Math.cos(a) * .3, .82 + Math.sin(a) * .3, .18) }
  const head = add(g, new THREE.SphereGeometry(.3, 28, 20), fur, 0, .82, .25);
  for (const s of [-1, 1]) { add(g, new THREE.SphereGeometry(.05, 12, 10), M('#2B2321'), s * .11, .88, .52); add(g, new THREE.SphereGeometry(.018, 8, 6), M('#fff', { emissive: '#fff', emissiveIntensity: .5 }), s * .11 + .015, .9, .56); add(g, new THREE.SphereGeometry(.05, 10, 8), M('#FFB3A1', { roughness: .8 }), s * .17, .76, .5).scale.set(1, .6, .4); add(g, new THREE.SphereGeometry(.08, 12, 10), fur, s * .2, 1.07, .25) }
  add(g, new THREE.SphereGeometry(.1, 16, 12), M('#FFF2D6', { roughness: .5 }), 0, .76, .5).scale.set(1.2, .8, .7);
  add(g, new THREE.SphereGeometry(.035, 10, 8), M('#7A4A2A'), 0, .8, .58);
  for (const [x, z] of [[.18, .15], [-.18, .15], [.18, -.3], [-.18, -.3]]) add(g, new THREE.CylinderGeometry(.08, .09, .22, 14), fur, x, .1, z);
  const tail = new THREE.CatmullRomCurve3([[0, .4, -.5], [0, .6, -.75], [.1, .85, -.7]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(tail, 12, .03, 8), fur); add(g, new THREE.SphereGeometry(.07, 12, 10), mane, .1, .88, -.7);
  const crown = new THREE.Group(); crown.position.set(0, 1.14, .22); crown.rotation.x = -.2; g.add(crown);
  add(crown, new THREE.CylinderGeometry(.14, .15, .08, 24, 1, true), ROYAL);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; add(crown, new THREE.ConeGeometry(.035, .1, 8), GOLD, Math.cos(a) * .14, .08, Math.sin(a) * .14); add(crown, new THREE.SphereGeometry(.02, 8, 6), GOLD, Math.cos(a) * .14, .14, Math.sin(a) * .14) }
  add(crown, new THREE.TorusGeometry(.15, .015, 8, 24), GOLD, 0, -.04, 0).rotation.x = Math.PI / 2;
  const lt = tex('logo-cup.png'); add(g, new THREE.PlaneGeometry(.14, .17), new THREE.MeshPhysicalMaterial({ map: lt, transparent: true, metalness: .3, roughness: .3, alphaTest: .05 }), 0, .45, .3);
  add(g, new THREE.CircleGeometry(.1, 24), ROYAL, 0, .45, .295);
  camDir.set(.5, .35, 1);
};
B.crystalrose = g => { // 水晶玫瑰
  add(g, new THREE.CylinderGeometry(.02, .025, 1.3, 10), GOLD, 0, .65, 0);
  for (const [y, s] of [[.55, 1], [.85, -1]]) { const l = add(g, new THREE.SphereGeometry(.12, 16, 10), M('#5FB98A', { roughness: .15, transmission: .5, clearcoat: 1, thickness: .1 }), s * .12, y, 0); l.scale.set(1.3, .2, .6); l.rotation.z = s * -.5 }
  const glass = new THREE.MeshPhysicalMaterial({ color: '#FFB6CC', roughness: .02, transmission: .75, thickness: .35, ior: 1.6, clearcoat: 1, iridescence: .3, side: THREE.DoubleSide });
  const head = new THREE.Group(); head.position.y = 1.42; g.add(head);
  add(head, new THREE.SphereGeometry(.09, 16, 12), glass, 0, .02, 0).scale.set(1, 1.3, 1);
  for (let ring = 0; ring < 3; ring++) { const n = 5 + ring * 2; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + ring; const p = add(head, new THREE.SphereGeometry(.12 + ring * .03, 16, 10, 0, Math.PI), glass, Math.cos(a) * (.06 + ring * .05), -.02 + ring * .0, Math.sin(a) * (.06 + ring * .05)); p.scale.set(1, 1.1 - ring * .1, .25); p.rotation.set(-.2 - ring * .25, -a + Math.PI / 2, 0) } }
  add(head, new THREE.ConeGeometry(.1, .1, 12), GOLD, 0, -.12, 0).rotation.x = Math.PI;
  for (let i = 0; i < 3; i++) add(head, new THREE.SphereGeometry(.018, 8, 6), M('#FFFFFF', { emissive: '#FFFFFF', emissiveIntensity: .8 }), Math.cos(i * 2) * .25, .1 + i * .07, Math.sin(i * 2) * .22);
  add(g, new THREE.TorusGeometry(.04, .015, 8, 16), GOLD, 0, .25, 0).rotation.x = Math.PI / 2;
};

B.jsun = g => { // 珠寶向日葵（手持）
  add(g, new THREE.CylinderGeometry(.025, .03, 1.3, 10), M('#3E9A5E', { roughness: .3, clearcoat: .8 }), 0, .65, 0);
  const em = M('#2FA36B', { roughness: .1, transmission: .4, thickness: .1, clearcoat: 1, metalness: .1 });
  for (const [y, s] of [[.5, 1], [.8, -1]]) { const l = add(g, new THREE.SphereGeometry(.16, 18, 10), em, s * .15, y, 0); l.scale.set(1.3, .15, .6); l.rotation.z = s * -.5; }
  const head = new THREE.Group(); head.position.y = 1.42; head.rotation.x = .25; g.add(head);
  const rg = M('#F2B8A0', { metalness: .45, roughness: .28, clearcoat: 1 });
  const pet = new THREE.SphereGeometry(.14, 16, 10); 
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const p = add(head, pet, i % 2 ? GOLD : rg, Math.cos(a) * .3, Math.sin(a) * .3, 0); p.scale.set(.42, 1, .14); p.rotation.z = a - Math.PI / 2 }
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + .2; const p = add(head, pet, GOLD, Math.cos(a) * .2, Math.sin(a) * .2, .03); p.scale.set(.3, .6, .1); p.rotation.z = a - Math.PI / 2 }
  const pearl = M('#FFF8EE', { roughness: .15, clearcoat: 1, sheen: 1, iridescence: .6 });
  for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; add(head, new THREE.SphereGeometry(.028, 12, 8), pearl, Math.cos(a) * .17, Math.sin(a) * .17, .06) }
  add(head, new THREE.IcosahedronGeometry(.15, 1), new THREE.MeshPhysicalMaterial({ color: '#FFE9A8', roughness: 0, transmission: .7, thickness: .3, ior: 2.2, clearcoat: 1, flatShading: true }), 0, 0, .05).scale.set(1, 1, .5);
  add(head, new THREE.TorusGeometry(.15, .01, 6, 30), GOLD, 0, 0, .1);
};
B.sunfx = g => trail(g, i => { const o = new THREE.Group(); const m = i % 2 ? GOLD : M('#F2B8A0', { metalness: .45, roughness: .28, clearcoat: 1 });
  for (let k = 0; k < 10; k++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 6), m); const a = k / 10 * Math.PI * 2; p.position.set(Math.cos(a) * .12, 0, Math.sin(a) * .12); p.scale.set(.6, .15, 1.2); p.rotation.y = -a; o.add(p) }
  o.add(new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .03, 20), M('#8A5A1E', { roughness: .6 }))); o.scale.setScalar(.75); return o });
B.scepter = g => { // 水晶雪花權杖
  add(g, new THREE.CylinderGeometry(.03, .035, 1.5, 12), M('#DDE8F5', { metalness: .9, roughness: .15 }), 0, .75, 0);
  for (const y of [.2, .7, 1.2]) add(g, new THREE.TorusGeometry(.04, .012, 8, 20), GOLD, 0, y, 0).rotation.x = Math.PI / 2;
  const ice = new THREE.MeshPhysicalMaterial({ color: '#CFEAFF', roughness: .02, transmission: .85, thickness: .3, ior: 1.7, clearcoat: 1, iridescence: .4 });
  const head = new THREE.Group(); head.position.y = 1.75; g.add(head);
  for (let k = 0; k < 6; k++) { const a = new THREE.Group(); a.rotation.z = k * Math.PI / 3; head.add(a); add(a, new THREE.BoxGeometry(.05, .42, .04), ice, 0, .21, 0); for (const s of [-1, 1]) { const b = add(a, new THREE.BoxGeometry(.035, .14, .03), ice, s * .05, .3, 0); b.rotation.z = -s * .8 } add(a, new THREE.OctahedronGeometry(.04), ice, 0, .44, 0) }
  add(head, new THREE.OctahedronGeometry(.11, 0), ice).scale.set(1, 1.3, .7);
  add(head, new THREE.TorusGeometry(.13, .012, 8, 30), GOLD);
};
B.icefx = g => trail(g, i => { const o = new THREE.Group(); const ice = new THREE.MeshPhysicalMaterial({ color: '#BFE4FF', roughness: .02, transmission: .6, thickness: .2, ior: 2, clearcoat: 1, iridescence: .5, emissive: '#8FC6F0', emissiveIntensity: .15 });
  const d = new THREE.Mesh(new THREE.OctahedronGeometry(.13, 0), ice); d.scale.set(1, .6, 1); d.position.y = .06; o.add(d);
  for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.OctahedronGeometry(.05, 0), ice); c.position.set(Math.cos(k * 1.6) * .2, .03, Math.sin(k * 1.6) * .2); o.add(c) } return o });
B.hummingbird = g => { // 金色小蜂鳥跟班
  const gm = M('#F4CC62', { metalness: .45, roughness: .25, clearcoat: 1, emissive: '#6A4A00', emissiveIntensity: .12 }), em = M('#2FA36B', { metalness: .3, roughness: .2, clearcoat: 1 });
  const b = add(g, new THREE.SphereGeometry(.22, 24, 16), gm, 0, 1, 0); b.scale.set(1.5, .9, .9); b.rotation.z = .3;
  add(g, new THREE.SphereGeometry(.16, 20, 14), em, .28, 1.13, 0);
  add(g, new THREE.ConeGeometry(.018, .32, 8), M('#3A2A20'), .55, 1.2, 0).rotation.z = -Math.PI / 2 - .2;
  for (const s of [-1, 1]) add(g, new THREE.SphereGeometry(.03, 10, 8), M('#2B2321'), .36, 1.18, s * .11);
  const wing = new THREE.Shape(); wing.moveTo(0, 0); wing.bezierCurveTo(.15, .25, .45, .55, .2, .6); wing.bezierCurveTo(.05, .45, -.05, .2, 0, 0);
  for (const s of [-1, 1]) { const w = add(g, new THREE.ExtrudeGeometry(wing, { depth: .01, bevelEnabled: true, bevelSize: .01, bevelThickness: .005 }), new THREE.MeshPhysicalMaterial({ color: '#FFF8E4', metalness: .1, roughness: .15, transparent: true, opacity: .75, iridescence: 1, side: 2 }), -.05, 1.1, s * .08); w.rotation.set(s * .9, s > 0 ? 0 : Math.PI, -.3) }
  for (let i = 0; i < 3; i++) { const t = add(g, new THREE.ConeGeometry(.06, .3, 10), gm, -.42, .92, (i - 1) * .07); t.rotation.z = Math.PI / 2 + .3 + (i - 1) * .1 }
  add(g, new THREE.SphereGeometry(.03, 10, 8), M('#C8202A', { clearcoat: 1 }), .3, 1.02, .12);
  camDir.set(.2, .3, 1);
};
B.telescope = g => { // 金色望遠鏡
  const t = new THREE.Group(); t.rotation.z = .45; t.position.y = .7; g.add(t);
  add(t, new THREE.CylinderGeometry(.13, .15, .7, 28), ROYAL, .35, 0, 0).rotation.z = Math.PI / 2;
  add(t, new THREE.CylinderGeometry(.1, .11, .5, 28), GOLD, -.2, 0, 0).rotation.z = Math.PI / 2;
  add(t, new THREE.CylinderGeometry(.075, .085, .35, 24), GOLD, -.6, 0, 0).rotation.z = Math.PI / 2;
  for (const x of [.0, .7, -.45]) add(t, new THREE.TorusGeometry(x > .5 ? .155 : x < -.3 ? .11 : .15, .02, 8, 30), GOLD, x, 0, 0).rotation.y = Math.PI / 2;
  add(t, new THREE.CircleGeometry(.13, 30), new THREE.MeshPhysicalMaterial({ color: '#BFE4FF', roughness: 0, transmission: .6, iridescence: .5 }), .705, 0, 0).rotation.y = Math.PI / 2;
  const lt = tex('logo-cup.png'); add(t, new THREE.PlaneGeometry(.16, .2), new THREE.MeshPhysicalMaterial({ map: lt, transparent: true, metalness: .7, roughness: .25, alphaTest: .05 }), .35, 0, .155);
  for (const a of [0, 2.1, 4.2]) { const l = add(g, new THREE.CylinderGeometry(.015, .02, .75, 8), GOLD, Math.cos(a) * .18, .35, Math.sin(a) * .18); l.rotation.set(Math.sin(a) * .25, 0, -Math.cos(a) * .25) }
};
B.wavefx = g => trail(g, i => { const o = new THREE.Group(); const m = i % 2 ? GOLD : M('#7EC8E3', { roughness: .1, clearcoat: 1, transmission: .3 });
  const S = new THREE.Shape(); S.moveTo(-.2, 0); S.bezierCurveTo(-.15, .18, .05, .25, .12, .12); S.bezierCurveTo(.05, .14, .0, .06, .06, 0); S.lineTo(-.2, 0);
  const w = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .025, bevelEnabled: true, bevelSize: .012, bevelThickness: .01 }), m); w.rotation.x = -Math.PI / 2; o.add(w); o.scale.setScalar(1.3); return o });
B.quill = g => { // 金色羽毛筆
  const S = new THREE.Shape(); S.moveTo(0, 0); S.bezierCurveTo(.12, .3, .2, .9, .05, 1.4); S.bezierCurveTo(-.05, 1.0, -.16, .5, 0, 0);
  const f = add(g, new THREE.ExtrudeGeometry(S, { depth: .005, bevelEnabled: true, bevelSize: .01, bevelThickness: .006, curveSegments: 24 }), M('#FFF6E2', { roughness: .5, sheen: 1, side: 2 }), 0, .4, 0); f.rotation.z = -.25;
  const rib = new THREE.CatmullRomCurve3([[0, 0, .01], [.08, .7, .01], [.05, 1.4, .01]].map(p => new THREE.Vector3(...p)));
  const rb = add(g, new THREE.TubeGeometry(rib, 20, .012, 6), GOLD, 0, .4, 0); rb.rotation.z = -.25;
  { const e = add(g, new THREE.ExtrudeGeometry(S, { depth: .002, bevelEnabled: true, bevelSize: .025, bevelThickness: .003, curveSegments: 24 }), GOLD, 0, .4, -.012); e.rotation.z = -.25 }
  add(g, new THREE.ConeGeometry(.03, .35, 12), GOLD, -.04, .2, 0).rotation.z = Math.PI + .25;
  add(g, new THREE.CylinderGeometry(.035, .035, .1, 12), ROYAL, -.0, .42, 0).rotation.z = -.25;
};
B.squirrel = g => { // 金色小松鼠跟班
  const gm = M('#F4CC62', { metalness: .45, roughness: .25, clearcoat: 1, emissive: '#6A4A00', emissiveIntensity: .12 }), cr = M('#FFF2D6', { roughness: .5 });
  add(g, new THREE.SphereGeometry(.26, 24, 18), gm, 0, .35, 0).scale.set(.9, 1.1, .85);
  add(g, new THREE.SphereGeometry(.15, 16, 12), cr, 0, .33, .16).scale.set(.9, 1.1, .5);
  const head = add(g, new THREE.SphereGeometry(.22, 24, 18), gm, 0, .76, .05);
  for (const s of [-1, 1]) { add(g, new THREE.ConeGeometry(.07, .18, 12), gm, s * .13, .97, .02).rotation.z = -s * .3; add(g, new THREE.SphereGeometry(.04, 12, 10), M('#2B2321'), s * .08, .8, .24); add(g, new THREE.SphereGeometry(.015, 8, 6), M('#fff', { emissive: '#fff', emissiveIntensity: .5 }), s * .08 + .012, .82, .27); add(g, new THREE.SphereGeometry(.04, 10, 8), M('#FFB3A1', { roughness: .8 }), s * .14, .7, .2).scale.set(1, .6, .4) }
  add(g, new THREE.SphereGeometry(.08, 14, 10), cr, 0, .7, .2).scale.set(1.2, .8, .7);
  const T = new THREE.CatmullRomCurve3([[0, .2, -.2], [0, .5, -.55], [0, .95, -.5], [0, 1.1, -.25]].map(p => new THREE.Vector3(...p)));
  const tg = new THREE.TubeGeometry(T, 30, .17, 16); const pos = tg.attributes.position; add(g, tg, gm);
  const acorn = new THREE.Group(); acorn.position.set(0, .48, .28); g.add(acorn); add(acorn, new THREE.SphereGeometry(.08, 16, 12), M('#C89A5A', { roughness: .4, clearcoat: .6 })).scale.set(1, 1.2, 1); add(acorn, new THREE.SphereGeometry(.085, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M('#8A5A1E', { roughness: .8 }), 0, .04, 0);
  for (const s of [-1, 1]) add(g, new THREE.SphereGeometry(.05, 10, 8), gm, s * .09, .46, .26);
  camDir.set(.75, .35, 1);
};

B.gavel = g => { const w = M('#8A5A2B', { roughness: .4, clearcoat: .6 }); add(g, new THREE.CylinderGeometry(.04, .045, 1.0, 14), w, 0, .5, 0); const h = add(g, new THREE.CylinderGeometry(.15, .15, .5, 24), w, 0, 1.05, 0); h.rotation.z = Math.PI / 2; for (const s of [-1, 1]) add(g, new THREE.TorusGeometry(.15, .02, 8, 24), GOLD, s * .2, 1.05, 0).rotation.y = Math.PI / 2; };
B.wand = g => { add(g, new THREE.CylinderGeometry(.025, .035, 1.2, 12), M('#2A2F5C', { roughness: .3, clearcoat: 1 }), 0, .6, 0); for (const y of [.15, .3]) add(g, new THREE.TorusGeometry(.038, .012, 8, 20), GOLD, 0, y, 0).rotation.x = Math.PI / 2;
  const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? .1 : .24; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; i ? star.lineTo(x, y) : star.moveTo(x, y) } const sg = new THREE.ExtrudeGeometry(star, { depth: .05, bevelEnabled: true, bevelSize: .025, bevelThickness: .025 }); sg.center(); add(g, sg, GOLD, 0, 1.32, 0);
  for (let i = 0; i < 5; i++) { const a = i * 1.3; add(g, new THREE.OctahedronGeometry(.03), M('#FFF2B0', { emissive: '#FFE27A', emissiveIntensity: .8 }), Math.cos(a) * .32, 1.3 + Math.sin(a) * .25, .05) } };
B.stetho = g => { const tube = M('#3F63B5', { roughness: .3, clearcoat: 1 });
  const C = new THREE.CatmullRomCurve3([[-.25, 1.3, 0], [-.3, .9, .05], [-.1, .55, .05], [0, .35, 0]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(C, 30, .03, 10), tube);
  const C2 = new THREE.CatmullRomCurve3([[.25, 1.3, 0], [.3, .9, .05], [.1, .55, .05], [0, .35, 0]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(C2, 30, .03, 10), tube);
  for (const s of [-1, 1]) { add(g, new THREE.SphereGeometry(.05, 12, 10), M('#2B2B30'), s * .25, 1.33, 0) }
  const C3 = new THREE.CatmullRomCurve3([[0, .35, 0], [.05, .2, .1], [.2, .12, .2]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(C3, 16, .03, 10), tube);
  const head = add(g, new THREE.CylinderGeometry(.13, .13, .07, 30), GOLD, .25, .1, .22); head.rotation.x = .3; const lt = tex('logo-cup.png'); add(g, new THREE.CircleGeometry(.1, 30), new THREE.MeshPhysicalMaterial({ map: lt, transparent: true, metalness: .6, roughness: .3 }), .25, .14, .25).rotation.x = -Math.PI / 2 + .3; };
B.bouquet = g => { add(g, new THREE.ConeGeometry(.22, .7, 24, 1, true), M('#FFFDF6', { roughness: .5, side: 2 }), 0, .4, 0).rotation.x = Math.PI; add(g, new THREE.TorusGeometry(.14, .03, 8, 24), ROYAL, 0, .5, 0).rotation.x = Math.PI / 2;
  const cols = ['#FF9DB8', '#FFFFFF', '#FFC6D6', '#F4CC62', '#FF9DB8', '#FFFFFF', '#FFC6D6'];
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const r0 = i ? .16 : 0; const f = new THREE.Group(); f.position.set(Math.cos(a) * r0, .88 + (i ? 0 : .06), Math.sin(a) * r0); g.add(f); for (let k = 0; k < 6; k++) { const p = add(f, new THREE.SphereGeometry(.07, 12, 8), M(cols[i], { roughness: .45, sheen: 1 }), Math.cos(k) * .05, 0, Math.sin(k) * .05); p.scale.set(1, .85, 1) } add(f, new THREE.SphereGeometry(.035, 8, 6), M('#F4CC62'), 0, .05, 0) }
  for (let i = 0; i < 5; i++) { const a = i * 1.25 + .3; const l = add(g, new THREE.SphereGeometry(.08, 10, 8), M('#5FA548'), Math.cos(a) * .25, .78, Math.sin(a) * .25); l.scale.set(1.5, .2, .6); l.rotation.y = -a } };
B.potion = g => { const glass = new THREE.MeshPhysicalMaterial({ color: '#F2FAFF', roughness: .02, clearcoat: 1, transparent: true, opacity: .28, depthWrite: false });
  add(g, new THREE.SphereGeometry(.3, 32, 24), glass, 0, .3, 0); add(g, new THREE.CylinderGeometry(.09, .1, .25, 20), glass, 0, .66, 0);
  add(g, new THREE.SphereGeometry(.27, 32, 24, 0, Math.PI * 2, Math.PI * .35, Math.PI * .65), M('#2FB6A6', { roughness: .15, clearcoat: 1, emissive: '#1E9AAE', emissiveIntensity: .35 }), 0, .3, 0);
  add(g, new THREE.CylinderGeometry(.08, .1, .1, 16), GOLD, 0, .82, 0); add(g, new THREE.SphereGeometry(.06, 16, 12), GOLD, 0, .9, 0);
  for (let i = 0; i < 4; i++) add(g, new THREE.SphereGeometry(.025 + i * .006, 10, 8), M('#BFF5EC', { transparent: true, opacity: .8, roughness: 0 }), Math.sin(i) * .08, .2 + i * .1, .1);
  const tag = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#FFF6E2'; c.fillRect(0, 0, w, h); c.strokeStyle = '#C99A44'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); c.fillStyle = '#3F63B5'; c.font = 'bold 46px WYRound,serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('YES, WE DO!', w / 2, h / 2) });
  add(g, new THREE.PlaneGeometry(.26, .13), M('#fff', { map: tag, side: 2 }), 0, .33, .31) };
B.briefcase = g => { const lea = M('#3F63B5', { roughness: .35, clearcoat: .8 }); const b = add(g, new THREE.BoxGeometry(.9, .62, .24), lea, 0, .32, 0);
  add(g, new THREE.BoxGeometry(.92, .03, .26), GOLD, 0, .5, 0); for (const s of [-1, 1]) { add(g, new THREE.BoxGeometry(.08, .1, .03), GOLD, s * .25, .5, .13) }
  const h = add(g, new THREE.TorusGeometry(.13, .03, 10, 24, Math.PI), M('#2A3F7A', { roughness: .4 }), 0, .63, 0);
  const lt = tex('logo-cup.png'); add(g, new THREE.PlaneGeometry(.2, .25), new THREE.MeshPhysicalMaterial({ map: lt, transparent: true, metalness: .6, roughness: .3, alphaTest: .05 }), 0, .28, .122) };
B.globe = g => { const W2 = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#6EC1E4'; c.fillRect(0, 0, w, h); c.fillStyle = '#7CC27A'; for (const [x, y, rw, rh] of [[90, 80, 70, 50], [120, 150, 40, 60], [250, 70, 60, 40], [270, 130, 50, 70], [380, 90, 80, 50], [420, 180, 40, 30]]) { c.beginPath(); c.ellipse(x, y, rw, rh, .3, 0, 7); c.fill() } });
  add(g, new THREE.SphereGeometry(.35, 40, 30), M('#fff', { map: W2, roughness: .3, clearcoat: 1 }), 0, .7, 0).rotation.z = .4;
  const ring = add(g, new THREE.TorusGeometry(.42, .02, 10, 48, Math.PI * 1.3), GOLD, 0, .7, 0); ring.rotation.set(0, Math.PI / 2, .4 - 1.9);
  add(g, new THREE.CylinderGeometry(.03, .04, .3, 12), GOLD, 0, .2, 0); add(g, new THREE.CylinderGeometry(.2, .24, .07, 30), ROYAL, 0, .04, 0); add(g, new THREE.TorusGeometry(.22, .015, 8, 30), GOLD, 0, .08, 0).rotation.x = Math.PI / 2 };
B.scale = g => { add(g, new THREE.CylinderGeometry(.03, .03, 1.0, 12), GOLD, 0, .55, 0); add(g, new THREE.CylinderGeometry(.18, .22, .08, 30), ROYAL, 0, .04, 0);
  add(g, new THREE.SphereGeometry(.06, 16, 12), GOLD, 0, 1.08, 0); add(g, new THREE.BoxGeometry(.9, .035, .035), GOLD, 0, .98, 0);
  for (const s of [-1, 1]) { for (const k of [-1, 1]) { const l = add(g, new THREE.CylinderGeometry(.005, .005, .4, 4), GOLD, s * .45 + k * .06, .78, 0); l.rotation.z = k * .15 } add(g, new THREE.SphereGeometry(.15, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), GOLD, s * .45, .6, 0) }
  const lt = tex('logo-cup.png'); add(g, new THREE.CircleGeometry(.09, 30), M('#FFFDF6'), 0, .4, .035); add(g, new THREE.PlaneGeometry(.12, .15), new THREE.MeshPhysicalMaterial({ map: lt, transparent: true, metalness: .5, roughness: .3, alphaTest: .05 }), 0, .4, .04) };
B.flowerfx = g => trail(g, i => { const o = new THREE.Group(); const c = ['#FF9DB8', '#FFFFFF', '#F4CC62'][i % 3]; for (let k = 0; k < 5; k++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.08, 12, 8), M(c, { roughness: .4, sheen: 1 })); const a = k / 5 * Math.PI * 2; p.position.set(Math.cos(a) * .08, .01, Math.sin(a) * .08); p.scale.set(1, .25, 1); o.add(p) } o.add(new THREE.Mesh(new THREE.SphereGeometry(.04, 10, 8), M('#F2A93B'))); return o });
B.starfx = g => trail(g, i => { const st = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + Math.PI / 2, rr = k % 2 ? .07 : .17; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; k ? st.lineTo(x, y) : st.moveTo(x, y) } const m = new THREE.Mesh(new THREE.ExtrudeGeometry(st, { depth: .02, bevelEnabled: true, bevelSize: .02, bevelThickness: .015 }), i % 2 ? GOLD : M('#FFF2B0', { emissive: '#FFE27A', emissiveIntensity: .4 })); m.rotation.x = -Math.PI / 2; const o = new THREE.Group(); o.add(m); return o });
B.heartfx = g => trail(g, i => { const S = new THREE.Shape(); S.moveTo(0, -.15); S.bezierCurveTo(.03, -.1, .17, -.03, .15, .06); S.bezierCurveTo(.14, .15, .03, .15, 0, .08); S.bezierCurveTo(-.03, .15, -.14, .15, -.15, .06); S.bezierCurveTo(-.17, -.03, -.03, -.1, 0, -.15);
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .02, bevelEnabled: true, bevelSize: .02, bevelThickness: .015 }), M(i % 2 ? '#F2577A' : '#FF9DB8', { roughness: .2, clearcoat: 1 })); m.rotation.x = -Math.PI / 2; const o = new THREE.Group(); o.add(m); return o });
B.leaffx = g => trail(g, i => { const S = new THREE.Shape(); S.moveTo(0, -.18); S.bezierCurveTo(.13, -.08, .12, .1, 0, .18); S.bezierCurveTo(-.12, .1, -.13, -.08, 0, -.18);
  const o = new THREE.Group(); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .015, bevelEnabled: true, bevelSize: .012, bevelThickness: .008 }), M(i % 2 ? '#5FA548' : '#8CCB6E', { roughness: .4, clearcoat: .5 })); m.rotation.x = -Math.PI / 2; o.add(m); const v = new THREE.Mesh(new THREE.BoxGeometry(.008, .01, .3), M('#3E7A30')); v.position.y = .03; o.add(v); return o });

B.lion2 = g => { // 金色小獅子跟班（珠寶款）
  const fur = GOLD2, belly = M('#FFF1D2', { roughness: .35, clearcoat: 1 });
  add(g, new THREE.SphereGeometry(.36, 32, 24), fur, 0, .36, -.12).scale.set(1, .86, 1.18);
  add(g, new THREE.SphereGeometry(.2, 24, 16), belly, 0, .33, .14).scale.set(1, 1.1, .6);
  const mane = new THREE.Group(); mane.position.set(0, .84, .18); g.add(mane);
  for (let ring = 0; ring < 2; ring++) { const n = ring ? 16 : 12, R = ring ? .36 : .27; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + ring * .2; const p = add(mane, new THREE.SphereGeometry(.12, 16, 12), ring ? ROSEG : fur, Math.cos(a) * R, Math.sin(a) * R, -ring * .05); p.scale.set(.75, 1.05, .5); p.rotation.z = a - Math.PI / 2; if (ring) gem(mane, i % 2 ? CITR : RUBY, Math.cos(a) * (R + .085), Math.sin(a) * (R + .085), .02, .028, 'round') } }
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; add(mane, new THREE.SphereGeometry(.022, 10, 8), PEARL, Math.cos(a) * .2, Math.sin(a) * .2, .07) }
  add(g, new THREE.SphereGeometry(.28, 32, 24), fur, 0, .84, .26);
  for (const s of [-1, 1]) { add(g, new THREE.SphereGeometry(.055, 16, 12), M('#1E2A4A', { roughness: .05, clearcoat: 1 }), s * .11, .9, .52); add(g, new THREE.SphereGeometry(.02, 8, 6), M('#fff', { emissive: '#fff', emissiveIntensity: .6 }), s * .11 + .018, .925, .565); add(g, new THREE.SphereGeometry(.05, 12, 10), M('#FFB3A1', { roughness: .7 }), s * .17, .78, .5).scale.set(1, .6, .4); const ear = add(g, new THREE.SphereGeometry(.08, 16, 12), fur, s * .2, 1.08, .26); add(g, new THREE.SphereGeometry(.045, 12, 10), ROSEG, s * .2, 1.08, .31).scale.set(1, 1, .4) }
  add(g, new THREE.SphereGeometry(.1, 18, 14), belly, 0, .78, .5).scale.set(1.25, .8, .7);
  gem(g, RUBY, 0, .82, .59, .03, 'round');
  const col = add(g, new THREE.TorusGeometry(.2, .035, 12, 40), ENAMEL('#3F63B5'), 0, .6, .16); col.rotation.x = Math.PI / 2 - .35;
  for (let i = 0; i < 9; i++) { const a = -1.2 + i * .3; add(g, new THREE.SphereGeometry(.018, 8, 6), PEARL, Math.sin(a) * .21, .6 - Math.cos(a) * .02 + .03, .16 + Math.cos(a) * .19) }
  const med = new THREE.Group(); med.position.set(0, .42, .42); g.add(med); add(med, new THREE.CylinderGeometry(.17, .17, .03, 40), GOLD2).rotation.x = Math.PI / 2; add(med, new THREE.CircleGeometry(.15, 40), ENAMEL('#FFFDF6'), 0, 0, .016); const lt = tex('logo-cup.png'); add(med, new THREE.PlaneGeometry(.2, .245), new THREE.MeshPhysicalMaterial({ map: lt, transparent: true, metalness: .5, roughness: .25, alphaTest: .05 }), 0, -.005, .02); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; add(med, new THREE.SphereGeometry(.016, 8, 6), i % 2 ? PEARL : DIAM, Math.cos(a) * .18, Math.sin(a) * .18, .012) }
  for (const [x, z] of [[.18, .17], [-.18, .17], [.18, -.32], [-.18, -.32]]) { add(g, new THREE.CylinderGeometry(.085, .095, .22, 18), fur, x, .1, z); add(g, new THREE.SphereGeometry(.095, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), fur, x, -.01, z + .02).scale.set(1, .5, 1.15); gem(g, DIAM, x, .02, z + .12, .02, 'round') }
  const tail = new THREE.CatmullRomCurve3([[0, .4, -.52], [0, .62, -.8], [.12, .9, -.75]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(tail, 16, .032, 10), fur);
  const tuft = new THREE.Group(); tuft.position.set(.12, .95, -.74); g.add(tuft); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add(tuft, new THREE.SphereGeometry(.05, 12, 10), ROSEG, Math.cos(a) * .05, Math.sin(a) * .05 + .02, 0) } gem(tuft, RUBY, 0, .03, .04, .04, 'round');
  const crown = new THREE.Group(); crown.position.set(0, 1.15, .22); crown.rotation.x = -.18; g.add(crown);
  add(crown, new THREE.CylinderGeometry(.15, .16, .09, 32, 1, true), GOLD2); add(crown, new THREE.CylinderGeometry(.148, .158, .07, 32, 1, true), ENAMEL('#3F63B5'), 0, 0, 0).scale.setScalar(1.01);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + Math.PI / 2; const x = Math.cos(a) * .155, z = Math.sin(a) * .155; const sp = add(crown, new THREE.ConeGeometry(.04, .13, 4), GOLD2, x, .1, z); sp.rotation.y = -a; add(crown, new THREE.SphereGeometry(.025, 12, 10), PEARL, x, .18, z); gem(crown, [RUBY, SAPH, EMER, RUBY, SAPH][i], x * 1.02, .0, z * 1.02, .025, 'round') }
  add(crown, new THREE.TorusGeometry(.16, .014, 8, 36), GOLD2, 0, -.045, 0).rotation.x = Math.PI / 2; add(crown, new THREE.TorusGeometry(.155, .012, 8, 36), GOLD2, 0, .045, 0).rotation.x = Math.PI / 2;
  camDir.set(.5, .35, 1);
};
B.squirrel2 = g => { // 金色小松鼠跟班（珠寶款）
  const gm = GOLD2, cr = M('#FFF2D6', { roughness: .3, clearcoat: 1 });
  add(g, new THREE.SphereGeometry(.26, 28, 20), gm, 0, .35, 0).scale.set(.9, 1.1, .85);
  add(g, new THREE.SphereGeometry(.15, 18, 14), cr, 0, .33, .16).scale.set(.9, 1.1, .5);
  add(g, new THREE.SphereGeometry(.22, 28, 20), gm, 0, .76, .05);
  for (const s of [-1, 1]) { const e = add(g, new THREE.ConeGeometry(.07, .2, 16), gm, s * .13, .98, .02); e.rotation.z = -s * .3; add(g, new THREE.ConeGeometry(.04, .12, 12), ROSEG, s * .13, .97, .05).rotation.z = -s * .3; add(g, new THREE.SphereGeometry(.018, 8, 6), PEARL, s * .17, 1.09, .02); add(g, new THREE.SphereGeometry(.042, 14, 10), M('#1E2A4A', { roughness: .05, clearcoat: 1 }), s * .08, .8, .24); add(g, new THREE.SphereGeometry(.015, 8, 6), M('#fff', { emissive: '#fff', emissiveIntensity: .6 }), s * .08 + .013, .82, .27); add(g, new THREE.SphereGeometry(.04, 10, 8), M('#FFB3A1', { roughness: .7 }), s * .14, .7, .2).scale.set(1, .6, .4) }
  add(g, new THREE.SphereGeometry(.08, 16, 12), cr, 0, .7, .2).scale.set(1.2, .8, .7); gem(g, RUBY, 0, .72, .27, .02, 'round');
  // 尾巴：金片鱗＋珍珠邊＋祖母綠
  const T = new THREE.CatmullRomCurve3([[0, .2, -.2], [0, .45, -.55], [0, .85, -.6], [0, 1.1, -.35], [0, 1.12, -.15]].map(p => new THREE.Vector3(...p)));
  for (let i = 0; i < 26; i++) { const t = i / 25, p = T.getPoint(t), w = .1 + Math.sin(t * Math.PI) * .1; for (const s of [-1, 1, 0]) { const sc = add(g, new THREE.SphereGeometry(.07, 12, 10), (i + (s + 1)) % 3 ? gm : ROSEG, p.x + s * w * .7, p.y, p.z); sc.scale.set(.9, .55, 1.1) } }
  for (let i = 1; i < 12; i++) { const p = T.getPoint(i / 12); add(g, new THREE.SphereGeometry(.022, 10, 8), PEARL, p.x + .2, p.y, p.z); add(g, new THREE.SphereGeometry(.022, 10, 8), PEARL, p.x - .2, p.y, p.z) }
  for (const t of [.3, .55, .8]) { const p = T.getPoint(t); gem(g, EMER, p.x, p.y + .04, p.z + .05, .03, 'round') }
  const acorn = new THREE.Group(); acorn.position.set(0, .48, .3); g.add(acorn); add(acorn, new THREE.IcosahedronGeometry(.075, 1), CITR).scale.set(1, 1.25, 1); const cap = add(acorn, new THREE.SphereGeometry(.082, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), gm, 0, .045, 0); add(acorn, new THREE.CylinderGeometry(.01, .012, .05, 8), gm, 0, .13, 0); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; add(acorn, new THREE.SphereGeometry(.012, 8, 6), PEARL, Math.cos(a) * .072, .05, Math.sin(a) * .072) }
  for (const s of [-1, 1]) add(g, new THREE.SphereGeometry(.05, 12, 10), gm, s * .09, .46, .27);
  camDir.set(.75, .35, 1);
};
B.hummingbird2 = g => { // 金色小蜂鳥跟班（珠寶款）
  const b = add(g, new THREE.SphereGeometry(.22, 28, 20), GOLD2, 0, 1, 0); b.scale.set(1.5, .9, .9); b.rotation.z = .3;
  for (let i = 0; i < 18; i++) { const t = i / 18; const x = -.18 + t * .36, y = .98 + Math.sin(i * 1.3) * .06; gem(g, i % 3 ? SAPH : EMER, x, y + .1, .17 + Math.cos(i) * .02, .022, 'round') }
  const hd = add(g, new THREE.SphereGeometry(.16, 24, 18), ENAMEL('#14936A'), .28, 1.13, 0);
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; add(g, new THREE.OctahedronGeometry(.012), DIAM, .28 + Math.cos(a) * .1, 1.13 + Math.sin(a) * .1, .12) }
  add(g, new THREE.ConeGeometry(.018, .34, 10), GOLD2, .56, 1.2, 0).rotation.z = -Math.PI / 2 - .2;
  for (const s of [-1, 1]) { add(g, new THREE.SphereGeometry(.032, 12, 10), M('#1E2A4A', { roughness: .05, clearcoat: 1 }), .37, 1.18, s * .11); add(g, new THREE.SphereGeometry(.012, 8, 6), M('#fff', { emissive: '#fff', emissiveIntensity: .6 }), .385, 1.195, s * .135) }
  gem(g, RUBY, .3, 1.02, .13, .035, 'round');
  const wing = new THREE.Shape(); wing.moveTo(0, 0); wing.bezierCurveTo(.15, .25, .45, .55, .2, .62); wing.bezierCurveTo(.05, .45, -.05, .2, 0, 0);
  for (const s of [-1, 1]) { const wg = new THREE.Group(); wg.position.set(-.05, 1.1, s * .08); wg.rotation.set(s * .9, s > 0 ? 0 : Math.PI, -.3); g.add(wg);
    add(wg, new THREE.ExtrudeGeometry(wing, { depth: .008, bevelEnabled: true, bevelSize: .008, bevelThickness: .004 }), new THREE.MeshPhysicalMaterial({ color: '#E8F6FF', roughness: 0, transmission: .7, thickness: .05, iridescence: 1, clearcoat: 1, side: 2 }));
    { const pts = wing.getPoints(40).map(p => new THREE.Vector3(p.x, p.y, .006)); const ec = new THREE.CatmullRomCurve3(pts, true); wg.add(new THREE.Mesh(new THREE.TubeGeometry(ec, 80, .008, 6, true), GOLD2)) }
    for (let k = 0; k < 4; k++) { const v = new THREE.Mesh(new THREE.CylinderGeometry(.005, .005, .45 - k * .06, 4), GOLD2); v.position.set(.06 + k * .04, .22, .012); v.rotation.z = -.4 + k * .12; wg.add(v) } }
  for (let i = 0; i < 3; i++) { const t = add(g, new THREE.ConeGeometry(.05, .34, 10), i === 1 ? GOLD2 : ROSEG, -.44, .92, (i - 1) * .08); t.rotation.z = Math.PI / 2 + .3 + (i - 1) * .1; gem(g, RUBY, -.6, .87 - (i - 1) * .02, (i - 1) * .1, .022, 'round') }
  camDir.set(.2, .3, 1);
};
B.jsun2 = g => { // 珠寶向日葵（本店手持）
  add(g, new THREE.CylinderGeometry(.025, .03, 1.3, 12), GOLD2, 0, .65, 0);
  const vine = new THREE.CatmullRomCurve3(Array.from({ length: 30 }, (_, i) => new THREE.Vector3(Math.cos(i * .7) * .035, .1 + i * .04, Math.sin(i * .7) * .035))); add(g, new THREE.TubeGeometry(vine, 120, .01, 6), ENAMEL('#18A86B'));
  const leafS = new THREE.Shape(); leafS.moveTo(0, 0); leafS.bezierCurveTo(.12, .05, .2, .18, .32, .02); leafS.bezierCurveTo(.2, -.12, .1, -.08, 0, 0);
  for (const [y, s] of [[.5, 1], [.82, -1]]) { const l = new THREE.Group(); l.position.set(0, y, 0); l.rotation.set(0, s > 0 ? 0 : Math.PI, .4); g.add(l); add(l, new THREE.ExtrudeGeometry(leafS, { depth: .015, bevelEnabled: true, bevelSize: .012, bevelThickness: .008 }), ENAMEL('#18A86B')); const e = add(l, new THREE.ExtrudeGeometry(leafS, { depth: .004, bevelEnabled: true, bevelSize: .022, bevelThickness: .002 }), GOLD2, 0, 0, -.006); add(l, new THREE.BoxGeometry(.3, .008, .03), GOLD2, .15, .01, .01).rotation.z = .05; for (let k = 0; k < 3; k++) gem(l, DIAM, .08 + k * .08, .02, .03, .012, 'round') }
  const head = new THREE.Group(); head.position.y = 1.45; head.rotation.x = .2; g.add(head);
  const pet = new THREE.SphereGeometry(.15, 18, 12);
  for (let ring = 0; ring < 2; ring++) { const n = ring ? 14 : 18, R = ring ? .23 : .33; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + ring * .17; const p = add(head, pet, ring ? ROSEG : GOLD2, Math.cos(a) * R, Math.sin(a) * R, ring * .03); p.scale.set(.4, 1, .12); p.rotation.z = a - Math.PI / 2; if (!ring) add(head, new THREE.OctahedronGeometry(.016), DIAM, Math.cos(a) * (R + .06), Math.sin(a) * (R + .06), .03) } }
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; add(head, new THREE.SphereGeometry(.026, 12, 10), PEARL, Math.cos(a) * .165, Math.sin(a) * .165, .07) }
  const c = add(head, new THREE.CylinderGeometry(.13, .1, .1, 16, 1), CITR, 0, 0, .06); c.rotation.x = Math.PI / 2;
  add(head, new THREE.TorusGeometry(.135, .015, 8, 40), GOLD2, 0, 0, .1);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; add(head, new THREE.OctahedronGeometry(.018), RUBY, Math.cos(a) * .07, Math.sin(a) * .07, .12) }
};
B.sunfx2 = g => trail(g, i => { // 寶石向日葵腳印
  const o = new THREE.Group(); const pet = new THREE.SphereGeometry(.07, 12, 8);
  for (let ring = 0; ring < 2; ring++) { const n = ring ? 8 : 12, R = ring ? .09 : .13; for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 + ring * .2; const p = new THREE.Mesh(pet, ring ? ROSEG : GOLD2); p.position.set(Math.cos(a) * R, .01 + ring * .01, Math.sin(a) * R); p.scale.set(.45, .12, 1); p.rotation.y = -a + Math.PI / 2; o.add(p) } }
  const c = new THREE.Mesh(new THREE.CylinderGeometry(.065, .05, .04, 12), CITR); c.position.y = .03; o.add(c);
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; const pr = new THREE.Mesh(new THREE.SphereGeometry(.012, 8, 6), PEARL); pr.position.set(Math.cos(a) * .072, .035, Math.sin(a) * .072); o.add(pr) } o.scale.setScalar(.85); return o });
B.scepter2 = g => { // 水晶雪花權杖（珠寶款）
  const plat = M('#EEF3FA', { metalness: .6, roughness: .12, clearcoat: 1 });
  add(g, new THREE.CylinderGeometry(.03, .036, 1.5, 16), plat, 0, .75, 0);
  const sp = new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => new THREE.Vector3(Math.cos(i * .6) * .04, .2 + i * .028, Math.sin(i * .6) * .04)));
  for (let i = 0; i < 40; i++) { const p = sp.getPoint(i / 39); add(g, new THREE.SphereGeometry(.014, 8, 6), PEARL, p.x, p.y, p.z) }
  for (const y of [.12, .2, 1.3]) { add(g, new THREE.TorusGeometry(.05, .016, 10, 28), GOLD2, 0, y, 0).rotation.x = Math.PI / 2; filigree(g, .052, y, 8, .006) }
  gem(g, SAPH, 0, .02, 0, .05, 'round');
  const head = new THREE.Group(); head.position.y = 1.78; g.add(head);
  for (let k = 0; k < 6; k++) { const a = new THREE.Group(); a.rotation.z = k * Math.PI / 3; head.add(a); add(a, new THREE.BoxGeometry(.045, .42, .035), DIAM, 0, .22, 0); add(a, new THREE.BoxGeometry(.012, .4, .04), GOLD2, 0, .22, 0);
    for (const s of [-1, 1]) for (const yy of [.2, .32]) { const b = add(a, new THREE.BoxGeometry(.03, .13, .028), DIAM, s * .05, yy, 0); b.rotation.z = -s * .8 }
    add(a, new THREE.OctahedronGeometry(.045), SAPH, 0, .46, 0).scale.set(.8, 1.3, .8); add(a, new THREE.SphereGeometry(.02, 10, 8), PEARL, 0, .12, .03) }
  add(head, new THREE.IcosahedronGeometry(.11, 1), AQUA); add(head, new THREE.TorusGeometry(.13, .016, 10, 40), GOLD2); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; add(head, new THREE.OctahedronGeometry(.01), DIAM, Math.cos(a) * .13, Math.sin(a) * .13, .02) }
};
B.telescope2 = g => { // 金色望遠鏡（珠寶款）
  const t = new THREE.Group(); t.rotation.z = .45; t.position.y = .78; g.add(t);
  add(t, new THREE.CylinderGeometry(.14, .16, .72, 36), ENAMEL('#2F4FA8'), .36, 0, 0).rotation.z = Math.PI / 2;
  add(t, new THREE.CylinderGeometry(.105, .115, .5, 32), GOLD2, -.2, 0, 0).rotation.z = Math.PI / 2;
  add(t, new THREE.CylinderGeometry(.08, .09, .36, 28), ROSEG, -.6, 0, 0).rotation.z = Math.PI / 2;
  for (const [x, r] of [[.0, .155], [.24, .152], [.48, .158], [.72, .165], [-.45, .118], [-.78, .092]]) { add(t, new THREE.TorusGeometry(r, .022, 10, 40), GOLD2, x, 0, 0).rotation.y = Math.PI / 2; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; add(t, new THREE.SphereGeometry(.013, 8, 6), PEARL, x, Math.cos(a) * (r + .015), Math.sin(a) * (r + .015)) } }
  for (let i = 0; i < 7; i++) if (Math.abs(.08 + i * .08 - .36) > .17) gem(t, i % 2 ? RUBY : DIAM, .08 + i * .08, .0, .16, .02, 'round');
  add(t, new THREE.CircleGeometry(.14, 36), new THREE.MeshPhysicalMaterial({ color: '#BFE4FF', roughness: 0, transmission: .6, iridescence: .7, clearcoat: 1 }), .725, 0, 0).rotation.y = Math.PI / 2;
  const lt = tex('logo-cup.png'); add(t, new THREE.CircleGeometry(.15, 36), ENAMEL('#FFFDF6'), .36, 0, .157); add(t, new THREE.TorusGeometry(.15, .014, 8, 36), GOLD2, .36, 0, .158); add(t, new THREE.PlaneGeometry(.2, .245), new THREE.MeshPhysicalMaterial({ map: lt, transparent: true, metalness: .5, roughness: .25, alphaTest: .05 }), .36, -.005, .162);
  const hub = add(g, new THREE.SphereGeometry(.06, 16, 12), GOLD2, 0, .7, 0);
  for (const a of [0, 2.1, 4.2]) { const l = add(g, new THREE.CylinderGeometry(.016, .022, .8, 10), GOLD2, Math.cos(a) * .2, .35, Math.sin(a) * .2); l.rotation.set(Math.sin(a) * .27, 0, -Math.cos(a) * .27); add(g, new THREE.SphereGeometry(.04, 14, 10), PEARL, Math.cos(a) * .4, .02, Math.sin(a) * .4) }
};
B.wavefx2 = g => trail(g, i => { // 金色浪花腳印（珠寶款）
  const o = new THREE.Group(); const S = new THREE.Shape(); S.moveTo(-.2, 0); S.bezierCurveTo(-.16, .2, .08, .26, .14, .1); S.bezierCurveTo(.05, .14, -.01, .05, .06, 0); S.lineTo(-.2, 0);
  const w = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .03, bevelEnabled: true, bevelSize: .012, bevelThickness: .01 }), i % 2 ? SAPH : AQUA); w.rotation.x = -Math.PI / 2; o.add(w);
  const e = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .006, bevelEnabled: true, bevelSize: .022, bevelThickness: .003 }), GOLD2); e.rotation.x = -Math.PI / 2; e.position.y = -.004; o.add(e);
  for (let k = 0; k < 5; k++) { const pr = new THREE.Mesh(new THREE.SphereGeometry(.018, 8, 6), PEARL); pr.position.set(-.12 + k * .055, .04, -.16 + Math.sin(k * .8) * .04); o.add(pr) } o.scale.setScalar(1.3); return o });
B.icefx2 = g => trail(g, i => { const o = new THREE.Group(); const d = new THREE.Mesh(new THREE.OctahedronGeometry(.12, 0), GEM('#A8D8F8', { transmission: .35, iridescence: 1, emissive: '#6FB0E0', emissiveIntensity: .25 })); d.scale.set(1, .7, 1); d.position.y = .07; o.add(d); const bz = new THREE.Mesh(new THREE.TorusGeometry(.12, .012, 8, 24), GOLD2); bz.rotation.x = Math.PI / 2; bz.position.y = .07; o.add(bz);
  for (let k = 0; k < 5; k++) { const c = new THREE.Mesh(new THREE.OctahedronGeometry(.045, 0), k % 2 ? AQUA : DIAM); c.position.set(Math.cos(k * 1.26) * .21, .03, Math.sin(k * 1.26) * .21); o.add(c) } return o });
B.quill2 = g => { // 金色羽毛筆（珠寶款）
  const S = new THREE.Shape(); S.moveTo(0, 0); S.bezierCurveTo(.14, .3, .24, .9, .05, 1.45); S.bezierCurveTo(-.06, 1.0, -.18, .5, 0, 0);
  const fg = new THREE.Group(); fg.position.y = .45; fg.rotation.z = -.25; g.add(fg);
  add(fg, new THREE.ExtrudeGeometry(S, { depth: .004, bevelEnabled: true, bevelSize: .01, bevelThickness: .005, curveSegments: 30 }), M('#FFFBF2', { roughness: .4, sheen: 1, sheenColor: '#FFF0C8', side: 2 }));
  add(fg, new THREE.ExtrudeGeometry(S, { depth: .002, bevelEnabled: true, bevelSize: .03, bevelThickness: .002, curveSegments: 30 }), GOLD2, 0, 0, -.008);
  const rib = new THREE.CatmullRomCurve3([[0, 0, .01], [.08, .7, .012], [.05, 1.45, .01]].map(p => new THREE.Vector3(...p))); add(fg, new THREE.TubeGeometry(rib, 30, .014, 8), GOLD2);
  for (let i = 0; i < 14; i++) { const t = .08 + i * .063; const p = rib.getPoint(t); for (const s of [-1, 1]) { const len = .07 + Math.sin(t * Math.PI) * .1; const l = add(fg, new THREE.CylinderGeometry(.004, .004, len, 4), GOLD2, p.x + s * len * .45, p.y + .03, .012); l.rotation.z = s * -1.1 } }
  for (const t of [.25, .5, .75]) { const p = rib.getPoint(t); gem(fg, [SAPH, RUBY, EMER][t * 4 - 1 | 0] || SAPH, p.x, p.y, .03, .025, 'round') }
  add(g, new THREE.CylinderGeometry(.04, .04, .14, 16), ENAMEL('#2F4FA8'), -.02, .43, 0).rotation.z = -.25;
  for (const y of [.37, .49]) add(g, new THREE.TorusGeometry(.042, .01, 8, 20), GOLD2, -.02 + (y - .43) * .25, y, 0).rotation.set(Math.PI / 2, .25, 0);
  const nib = add(g, new THREE.ConeGeometry(.035, .36, 16), GOLD2, -.07, .2, 0); nib.rotation.z = Math.PI + .25;
  add(g, new THREE.SphereGeometry(.03, 12, 10), PEARL, -.1, .07, .0);
};
B.birdcage = g => { // 金色鳥籠花燈（換水晶玫瑰）
  const N = 14, R = .34;
  for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; const C = new THREE.CatmullRomCurve3([[Math.cos(a) * R, .12, Math.sin(a) * R], [Math.cos(a) * R * 1.02, .6, Math.sin(a) * R * 1.02], [Math.cos(a) * R * .75, .92, Math.sin(a) * R * .75], [Math.cos(a) * .05, 1.08, Math.sin(a) * .05]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(C, 24, .009, 6), GOLD2) }
  for (const [y, r] of [[.12, R], [.4, R * 1.01], [.7, R * .98]]) { add(g, new THREE.TorusGeometry(r, .016, 8, 48), GOLD2, 0, y, 0).rotation.x = Math.PI / 2; for (let i = 0; i < 14; i++) { const a = (i + .5) / 14 * Math.PI * 2; add(g, new THREE.SphereGeometry(.014, 8, 6), PEARL, Math.cos(a) * r, y, Math.sin(a) * r) } }
  add(g, new THREE.CylinderGeometry(R + .05, R + .08, .1, 48), ENAMEL('#2F4FA8'), 0, .05, 0); add(g, new THREE.TorusGeometry(R + .08, .02, 8, 48), GOLD2, 0, 0, 0).rotation.x = Math.PI / 2; add(g, new THREE.TorusGeometry(R + .05, .016, 8, 48), GOLD2, 0, .1, 0).rotation.x = Math.PI / 2;
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; gem(g, i % 2 ? RUBY : EMER, Math.cos(a) * (R + .085), .05, Math.sin(a) * (R + .085), .022, 'round') }
  add(g, new THREE.SphereGeometry(.06, 16, 12), GOLD2, 0, 1.1, 0); add(g, new THREE.TorusGeometry(.08, .016, 8, 24), GOLD2, 0, 1.22, 0); add(g, new THREE.SphereGeometry(.03, 12, 10), PEARL, 0, 1.31, 0);
  // 裡面：寶石小花
  const fl = (x, y, z, m, s) => { const f = new THREE.Group(); f.position.set(x, y, z); f.scale.setScalar(s); g.add(f); for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; const p = add(f, new THREE.SphereGeometry(.05, 12, 8), m, Math.cos(a) * .045, 0, Math.sin(a) * .045); p.scale.set(1, .45, 1) } add(f, new THREE.SphereGeometry(.025, 10, 8), PEARL, 0, .02, 0); add(f, new THREE.CylinderGeometry(.006, .006, y - .1, 4), ENAMEL('#18A86B'), 0, -(y - .1) / 2, 0) };
  fl(0, .42, 0, GEM('#FF8FB1'), 1.3); fl(.14, .32, .06, RUBY, 1); fl(-.13, .34, -.05, GEM('#FFC6D6'), 1.1); fl(.05, .28, -.14, CITR, .9); fl(-.08, .27, .13, GEM('#B79CFF'), .9);
  const bird = new THREE.Group(); bird.position.set(0, .62, 0); g.add(bird); add(bird, new THREE.SphereGeometry(.07, 16, 12), GOLD2).scale.set(1.3, .9, .9); add(bird, new THREE.SphereGeometry(.05, 14, 10), GOLD2, .08, .05, 0); add(bird, new THREE.ConeGeometry(.012, .06, 8), ROSEG, .14, .05, 0).rotation.z = -Math.PI / 2; gem(bird, SAPH, .1, .07, .04, .012, 'round'); add(bird, new THREE.ConeGeometry(.035, .12, 8), ROSEG, -.12, .02, 0).rotation.z = Math.PI / 2 + .3;
  add(g, new THREE.CylinderGeometry(.006, .006, R * 2, 6), GOLD2, 0, .58, 0).rotation.x = Math.PI / 2;
};

const logoMat = () => new THREE.MeshPhysicalMaterial({ map: tex('logo-cup.png'), transparent: true, metalness: .45, roughness: .22, alphaTest: .05, emissive: '#5A3A00', emissiveIntensity: .1 });
const bigLogo = (g, x, y, z, s = .4, ry = 0, bg = '#FFFDF6') => { const o = new THREE.Group(); o.position.set(x, y, z); o.rotation.y = ry; g.add(o); add(o, new THREE.CylinderGeometry(s * .62, s * .62, .04, 48), GOLD2).rotation.x = Math.PI / 2; add(o, new THREE.CircleGeometry(s * .55, 48), ENAMEL(bg), 0, 0, .021); add(o, new THREE.PlaneGeometry(s * .78, s * .95), logoMat(), 0, -s * .02, .025); for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; add(o, new THREE.SphereGeometry(s * .035, 8, 6), PEARL, Math.cos(a) * s * .62, Math.sin(a) * s * .62, .02) } return o };
B.cocoa2 = g => { // 熱可可（大 Logo）
  const mug = new THREE.Group(); g.add(mug); const cer = M('#FFFDF6', { roughness: .15, clearcoat: 1 });
  add(mug, new THREE.LatheGeometry([[0, 0], [.42, 0], [.47, .05], [.5, .2], [.52, .92], [.52, 1.0], [.48, 1.0], [.47, .2], [0, .2]].map(p => new THREE.Vector2(p[0], p[1])), 64), cer);
  add(mug, new THREE.TorusGeometry(.51, .025, 10, 64), GOLD2, 0, .99, 0).rotation.x = Math.PI / 2; add(mug, new THREE.TorusGeometry(.48, .02, 10, 64), GOLD2, 0, .05, 0).rotation.x = Math.PI / 2;
  add(mug, new THREE.CylinderGeometry(.525, .525, .09, 64, 1, true), ENAMEL('#3F63B5'), 0, .86, 0); add(mug, new THREE.CylinderGeometry(.505, .48, .08, 64, 1, true), ENAMEL('#3F63B5'), 0, .1, 0);
  bigLogo(mug, 0, .48, .52, .62);
  const h = add(mug, new THREE.TorusGeometry(.21, .06, 16, 40, Math.PI * 1.25), cer, .55, .55, 0); h.rotation.z = -Math.PI * .62; const hg = add(mug, new THREE.TorusGeometry(.21, .015, 8, 40, Math.PI * 1.25), GOLD2, .55, .55, .06); hg.rotation.z = -Math.PI * .62;
  add(mug, new THREE.CylinderGeometry(.475, .475, .02, 48), M('#5A3221', { roughness: .2, clearcoat: .8 }), 0, .93, 0);
  const cream = M('#FFF8EE', { roughness: .45, sheen: 1, sheenColor: '#FFFFFF' });
  for (let i = 0; i < 5; i++) add(mug, new THREE.TorusGeometry(.3 - i * .06, .09 - i * .012, 14, 36), cream, 0, .99 + i * .075, 0).rotation.x = Math.PI / 2;
  add(mug, new THREE.ConeGeometry(.06, .14, 16), cream, 0, 1.36, 0);
  const coin = new THREE.Group(); coin.position.set(.12, 1.38, .1); coin.rotation.set(-.3, .2, -.4); mug.add(coin); add(coin, new THREE.CylinderGeometry(.13, .13, .025, 36), GOLD2).rotation.x = Math.PI / 2; add(coin, new THREE.PlaneGeometry(.16, .2), logoMat(), 0, 0, .015);
  [[.3, .08], [-.27, .16], [.06, -.32], [-.12, .3], [.22, -.2]].forEach(([x, z], i) => { const b = add(mug, new THREE.BoxGeometry(.1, .08, .1), M(i % 2 ? '#FFE3EC' : '#FFFFFF', { roughness: .6 }), x, 1.02, z); b.rotation.set(.3 * i, .7 * i, .2) });
  for (let i = 0; i < 14; i++) add(mug, new THREE.SphereGeometry(.014, 6, 4), M(['#F2577A', '#3F63B5', '#F4CC62', '#5FB98A'][i % 4]), Math.cos(i * 2.4) * .18, 1.1 + (i % 4) * .05, Math.sin(i * 2.4) * .18);
  mug.rotation.y = -.1;
};
B.heartballoon2 = g => { // 愛心氣球（放大＋大 Logo）
  const S = new THREE.Shape(); S.moveTo(0, -.55); S.bezierCurveTo(.1, -.35, .6, -.1, .55, .22); S.bezierCurveTo(.5, .52, .12, .55, 0, .3); S.bezierCurveTo(-.12, .55, -.5, .52, -.55, .22); S.bezierCurveTo(-.6, -.1, -.1, -.35, 0, -.55);
  const geo = new THREE.ExtrudeGeometry(S, { depth: .25, bevelEnabled: true, bevelSize: .16, bevelThickness: .22, bevelSegments: 12, curveSegments: 40 }); geo.center(); geo.scale(1.45, 1.45, 1.3);
  add(g, geo, M('#F2577A', { roughness: .08, clearcoat: 1, clearcoatRoughness: .03, sheen: .3 }), 0, 2.0, 0);
  add(g, new THREE.ConeGeometry(.06, .1, 12), M('#E14466', { roughness: .2 }), 0, 1.2, 0).rotation.x = Math.PI;
  bigLogo(g, 0, 2.05, .45, .62, 0, '#FFF3F6');
  const rib = M('#F4CC62', { roughness: .3, clearcoat: 1 });
  for (const s of [-1, 1]) { const b = add(g, new THREE.SphereGeometry(.12, 16, 12), rib, s * .12, 1.12, 0); b.scale.set(1.3, .6, .4); b.rotation.z = s * .5 } add(g, new THREE.SphereGeometry(.05, 12, 10), rib, 0, 1.12, .02);
  const C = new THREE.CatmullRomCurve3([[0, 1.1, 0], [.08, .75, 0], [-.06, .4, .02], [.03, 0, 0]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(C, 30, .008, 6), M('#FFFFFF'));
  add(g, new THREE.TorusGeometry(.07, .014, 8, 20), GOLD2, .03, 0, 0);
  camDir.set(.15, .2, 1);
};
B.ramune2 = g => { // 彈珠汽水（照實際 Codd 瓶）
  const glass = new THREE.MeshPhysicalMaterial({ color: '#BFEFF2', roughness: .03, transmission: .92, thickness: .5, ior: 1.5, clearcoat: 1, attenuationColor: '#7FD8DC', attenuationDistance: 1.2 });
  const P = [[0, 0], [.2, 0], [.225, .03], [.23, .08], [.23, .7], [.225, .76], [.2, .82], [.15, .88], [.12, .92], [.105, .95], [.14, 1.0], [.15, 1.06], [.14, 1.12], [.105, 1.17], [.09, 1.2], [.09, 1.34], [.1, 1.38], [.0, 1.38]].map(p => new THREE.Vector2(...p));
  const bottle = add(g, new THREE.LatheGeometry(P, 48), glass);
  // 瓶頸兩側壓凹（卡彈珠的地方）
  for (const s of [-1, 1]) { const d = add(g, new THREE.SphereGeometry(.045, 16, 12), M('#9ADFE6', { roughness: .05, transmission: .6, thickness: .2, clearcoat: 1 }), s * .1, .94, 0); d.scale.set(.45, 1, 1) }
  add(g, new THREE.SphereGeometry(.09, 24, 18), M('#D6F6FF', { roughness: 0, transmission: .7, thickness: .18, ior: 1.52, clearcoat: 1, iridescence: .6, emissive: '#9FE0F0', emissiveIntensity: .1 }), 0, 1.06, 0);
  const liquid = add(g, new THREE.CylinderGeometry(.215, .215, .66, 40), M('#E2FBFF', { roughness: .05, transmission: .7, transparent: true, opacity: .55 }), 0, .34, 0);
  for (let i = 0; i < 14; i++) add(g, new THREE.SphereGeometry(.012 + (i % 3) * .005, 8, 6), M('#FFFFFF', { roughness: 0, transmission: .6, transparent: true, opacity: .85 }), Math.sin(i * 2.2) * .14, .08 + i * .045, Math.cos(i * 2.2) * .14);
  // 藍色塑膠瓶口蓋＋開瓶器
  add(g, new THREE.CylinderGeometry(.115, .115, .16, 32), M('#2F6BD8', { roughness: .2, clearcoat: .8 }), 0, 1.36, 0);
  add(g, new THREE.CylinderGeometry(.09, .115, .03, 32), M('#2F6BD8', { roughness: .2 }), 0, 1.455, 0);
  add(g, new THREE.CylinderGeometry(.06, .06, .05, 24), M('#FFFFFF', { roughness: .3 }), 0, 1.48, 0);
  add(g, new THREE.TorusGeometry(.117, .012, 8, 32), GOLD2, 0, 1.29, 0).rotation.x = Math.PI / 2;
  // 標籤：日式彈珠汽水＋大 Logo
  const lab = canvasTex(1024, 320, (c, w, h) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); c.fillStyle = '#2F6BD8'; for (let i = 0; i < 24; i++) { c.beginPath(); c.arc(i * 46 + 20, 18, 14, 0, 7); c.fill(); c.beginPath(); c.arc(i * 46 + 43, h - 18, 14, 0, 7); c.fill() } c.fillStyle = '#E0263F'; c.font = 'bold 120px WYRound,"Noto Sans CJK TC"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('YES, WE DO!', w * .5, h / 2 - 22); c.fillStyle = '#2F6BD8'; c.font = 'bold 46px WYRound,"Noto Sans CJK TC"'; c.fillText('Ramune YES, WE DO!', w * .5, h / 2 + 70) });
  add(g, new THREE.CylinderGeometry(.233, .233, .36, 48, 1, true, -1.8, 3.6), M('#fff', { map: lab, roughness: .3 }), 0, .4, 0);
  bigLogo(g, 0, .82, .27, .42, 0);
  g.scale.setScalar(1.45); camDir.set(.15, .15, 1);
};
B.turtle2 = g => { B.turtle(g); g.children.forEach(c => { if (c.geometry && c.geometry.type === 'PlaneGeometry') c.visible = false }); const lg = bigLogo(g, 0, .56, .12, .4, 0); lg.rotation.x = -.95; };
B.pinwheel = g => { // 彩色風車（精緻版）
  const stick = canvasTex(64, 512, (c, w, h) => { c.fillStyle = '#FFFDF6'; c.fillRect(0, 0, w, h); c.fillStyle = '#3F63B5'; for (let i = -4; i < 30; i++) { c.beginPath(); c.moveTo(0, i * 30); c.lineTo(w, i * 30 - 30); c.lineTo(w, i * 30 - 16); c.lineTo(0, i * 30 + 14); c.fill() } }); stick.wrapS = stick.wrapT = THREE.RepeatWrapping; stick.repeat.set(1, 3);
  add(g, new THREE.CylinderGeometry(.03, .035, 1.5, 16), M('#fff', { map: stick, roughness: .25, clearcoat: 1 }), 0, .75, 0); add(g, new THREE.SphereGeometry(.045, 16, 12), GOLD2, 0, 0, 0);
  const rib = new THREE.Group(); rib.position.set(0, 1.25, .04); g.add(rib); for (const s of [-1, 1]) { const r1 = add(rib, new THREE.SphereGeometry(.07, 16, 12), M('#F2577A', { roughness: .3, clearcoat: 1 }), s * .08, 0, 0); r1.scale.set(1.3, .6, .35); r1.rotation.z = s * .4; const tl = add(rib, new THREE.BoxGeometry(.04, .26, .008), M('#F2577A', { roughness: .3 }), s * .05, -.14, 0); tl.rotation.z = s * .25 } add(rib, new THREE.SphereGeometry(.03, 12, 10), GOLD2);
  const head = new THREE.Group(); head.position.set(0, 1.58, .07); g.add(head);
  const front = ['#F2577A', '#3F63B5', '#FFC94D', '#2FB38A'], back = ['#FFE3EC', '#E3ECFF', '#FFF4D0', '#DFF6EC'];
  for (let i = 0; i < 4; i++) { const bl = new THREE.Group(); bl.rotation.z = i * Math.PI / 2; head.add(bl);
    // 每片：方形紙對角折起的捲片（兩面不同色＋圓點）
    const S = new THREE.Shape(); S.moveTo(.04, .0); S.lineTo(.56, .0); S.lineTo(.56, .56); S.quadraticCurveTo(.3, .3, .04, .0);
    const geo = new THREE.ShapeGeometry(S, 24); const pa = geo.attributes.position; for (let k = 0; k < pa.count; k++) { const x = pa.getX(k), y = pa.getY(k); const curl = Math.pow(Math.max(0, (x + y) / 1.12), 2); pa.setZ(k, curl * .38 - y * .1) } geo.computeVertexNormals();
    const dots = canvasTex(256, 256, (c, w, h) => { c.fillStyle = front[i]; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.6)'; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2 === 0) { c.beginPath(); c.arc(x * 32 + 16, y * 32 + 16, 6, 0, 7); c.fill() } });
    const fm = new THREE.Mesh(geo, M('#fff', { map: dots, roughness: .35, clearcoat: .6, side: THREE.FrontSide })); fm.castShadow = true; bl.add(fm);
    const bm = new THREE.Mesh(geo, M(back[i], { roughness: .4, side: THREE.BackSide })); bl.add(bm);
    const ep = S.getPoints(40).map(p => { const curl = Math.pow(Math.max(0, (p.x + p.y) / 1.12), 2); return new THREE.Vector3(p.x, p.y, curl * .38 - p.y * .1 + .004) }); bl.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ep, true), 120, .007, 6, true), GOLD2));
    const tipS = add(bl, new THREE.SphereGeometry(.03, 12, 10), PEARL, .56, .56, .27) }
  bigLogo(head, 0, 0, .1, .3);
  add(head, new THREE.CylinderGeometry(.02, .02, .2, 10), GOLD2, 0, 0, -.02).rotation.x = Math.PI / 2;
  camDir.set(.25, .1, 1);
};
B.penguinfx = g => trail(g, i => { // 小企鵝腳印（換小雪花）
  const o = new THREE.Group(); const m = M(i % 2 ? '#2F4FA8' : '#3F63B5', { roughness: .25, clearcoat: 1 });
  const pad = new THREE.Mesh(new THREE.SphereGeometry(.05, 16, 10), m); pad.scale.set(1.1, .2, .8); pad.position.z = .05; o.add(pad);
  for (const a of [-.6, 0, .6]) { const toe = new THREE.Mesh(new THREE.CapsuleGeometry(.028, .16, 6, 12), m); toe.rotation.x = Math.PI / 2; toe.rotation.z = a; const len = a ? .12 : .14; toe.position.set(Math.sin(a) * len, 0, .03 - Math.cos(a) * len); toe.scale.set(1, 1, .35); o.add(toe); const tip = new THREE.Mesh(new THREE.ConeGeometry(.02, .05, 8), M('#FFFFFF')); tip.rotation.x = -Math.PI / 2; tip.rotation.y = 0; tip.position.set(Math.sin(a) * (len + .1), .01, .03 - Math.cos(a) * (len + .1)); o.add(tip) }
  const sn = new THREE.Mesh(new THREE.OctahedronGeometry(.025), M('#FFFFFF', { emissive: '#CFE6FF', emissiveIntensity: .4 })); sn.position.set(.13, .03, .1); o.add(sn); o.scale.setScalar(1.15); return o });
B.sachet = g => { // 端午香包（粽子形錦緞香包，換立蛋）
  const brocade = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#1E8A6A'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,214,110,.55)'; c.lineWidth = 4; for (let y = 0; y < h; y += 48) for (let x = 0; x < w; x += 48) { c.beginPath(); c.arc(x + 24, y + 24, 14, 0, 7); c.stroke(); c.beginPath(); c.moveTo(x + 24, y + 6); c.lineTo(x + 24, y + 42); c.moveTo(x + 6, y + 24); c.lineTo(x + 42, y + 24); c.stroke() } });
  // 粽子形：四面體圓角
  const geo = new THREE.TetrahedronGeometry(.62, 0); geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(-1, -1, -1).normalize(), new THREE.Vector3(0, 0, 1))); geo.computeVertexNormals();
  const z = add(g, geo, M('#fff', { map: brocade, roughness: .35, sheen: 1, sheenColor: '#FFF0B0', clearcoat: .4 }), 0, .95, 0); z.rotation.z = .0;
  { const ed = new THREE.EdgesGeometry(geo); const pos = ed.attributes.position; for (let k = 0; k < pos.count; k += 2) { const a1 = new THREE.Vector3().fromBufferAttribute(pos, k), b1 = new THREE.Vector3().fromBufferAttribute(pos, k + 1); add(g, new THREE.TubeGeometry(new THREE.LineCurve3(a1, b1), 8, .02, 8), GOLD2, 0, .95, 0) } }
  // 五彩繩綁兩圈
  const five = ['#C8202A', '#F4CC62', '#3F63B5', '#FFFFFF', '#1E1E1E'];
  bigLogo(g, 0, .93, .23, .38, 0, '#FFF6E2');
  add(g, new THREE.CylinderGeometry(.008, .008, .5, 6), M('#C8202A'), 0, 1.55, 0); add(g, new THREE.TorusGeometry(.07, .015, 8, 20), GOLD2, 0, 1.82, 0);
  for (let k = 0; k < 3; k++) add(g, new THREE.SphereGeometry(.035, 12, 10), [GOLD2, PEARL, GOLD2][k], 0, 1.34 + k * .08, 0);
  add(g, new THREE.SphereGeometry(.05, 14, 10), GOLD2, 0, .46, 0); add(g, new THREE.CylinderGeometry(.04, .05, .06, 16), GOLD2, 0, .42, 0);
  for (let i = 0; i < 20; i++) { const a = (i / 20 - .5) * 1.1; const t = add(g, new THREE.CylinderGeometry(.008, .006, .45, 4), M(five[i % 5], { roughness: .5, sheen: 1 }), Math.sin(a) * .1, .2, Math.cos(i) * .02); t.rotation.z = a * .3 }
};

const CLAY = (c, o = {}) => M(c, Object.assign({ roughness: .55, sheen: .25, sheenColor: '#FFE8D0', clearcoat: .2, clearcoatRoughness: .45, envMapIntensity: .6 }, o));
const eyes = (g, x, y, z, r, sep, ry = 0) => { for (const s of [-1, 1]) { const e = add(g, new THREE.SphereGeometry(r, 32, 24), M('#2A1712', { roughness: .08, clearcoat: 1 }), x + s * sep, y, z); e.scale.set(.9, 1.05, .55); add(g, new THREE.SphereGeometry(r * .3, 16, 12), M('#FFFFFF', { emissive: '#FFFFFF', emissiveIntensity: .8 }), x + s * sep + r * .28, y + r * .35, z + r * .45); add(g, new THREE.SphereGeometry(r * .12, 10, 8), M('#FFFFFF', { emissive: '#FFFFFF', emissiveIntensity: .6 }), x + s * sep - r * .3, y - r * .35, z + r * .5) } };
const smile = (g, x, y, z, w, teeth) => { const S = new THREE.Shape(); S.moveTo(-w, 0); S.quadraticCurveTo(0, -w * .25, w, 0); S.quadraticCurveTo(w * .8, -w * 1.25, 0, -w * 1.3); S.quadraticCurveTo(-w * .8, -w * 1.25, -w, 0);
  const m = add(g, new THREE.ExtrudeGeometry(S, { depth: .01, bevelEnabled: true, bevelSize: w * .12, bevelThickness: w * .1, curveSegments: 20 }), M('#B8384A', { roughness: .4 }), x, y, z);
  const T = new THREE.Shape(); T.moveTo(-w * .55, -w * .75); T.quadraticCurveTo(0, -w * 1.25, w * .55, -w * .75); T.quadraticCurveTo(0, -w * .45, -w * .55, -w * .75); add(g, new THREE.ExtrudeGeometry(T, { depth: .01, bevelEnabled: true, bevelSize: w * .1, bevelThickness: w * .06 }), M('#F28C98', { roughness: .5 }), x, y, z + w * .12);
  if (teeth) for (const s of [-1, 1]) add(g, new THREE.BoxGeometry(w * .42, w * .55, w * .14), M('#FFFFFF', { roughness: .3, clearcoat: .6 }), x + s * w * .2, y - w * .12, z + w * .15) };
B.squirrel3 = g => { // 小松鼠（照老闆參考圖）
  const fur = CLAY('#A9501E'), cream = CLAY('#F2CB95'), pink = CLAY('#EE8C86');
  // 尾巴：大螺旋捲尾＋奶油色條紋
  const tail = new THREE.Group(); tail.name = 'swayTail'; tail.position.set(-.28, .5, -.3); tail.rotation.y = .5; g.add(tail);
  const T = new THREE.CatmullRomCurve3([[.15, -.45, 0], [-.35, -.35, -.05], [-.62, .05, -.05], [-.55, .55, 0], [-.18, .8, .05], [.12, .62, .05], [.05, .38, .08], [-.15, .4, .1]].map(p => new THREE.Vector3(...p)));
  const tg = new THREE.TubeGeometry(T, 120, 1, 32); const pa = tg.attributes.position; const base = T.getSpacedPoints(120);
  for (let k = 0; k < pa.count; k++) { const seg = Math.floor(k / 33); const t = seg / 120; const c = base[Math.min(seg, 120)]; const v = new THREE.Vector3(pa.getX(k), pa.getY(k), pa.getZ(k)).sub(c); const rr = .26 * Math.sin(Math.min(1, t * 1.15) * Math.PI * .92 + .15) + .04; v.multiplyScalar(rr); v.z *= .7; pa.setXYZ(k, c.x + v.x, c.y + v.y, c.z + v.z) } tg.computeVertexNormals(); add(tail, tg, fur);
  const T2 = new THREE.CatmullRomCurve3([[-.05, -.3, .26], [-.42, -.15, .24], [-.53, .25, .26], [-.4, .6, .27], [-.12, .7, .28], [.06, .55, .3]].map(p => new THREE.Vector3(...p))); add(tail, new THREE.TubeGeometry(T2, 80, .07, 12), cream).scale.set(1, 1, .6);
  // 身體
  add(g, new THREE.SphereGeometry(.34, 40, 30), fur, 0, .38, 0).scale.set(1, 1.12, .9);
  add(g, new THREE.SphereGeometry(.24, 32, 24), cream, 0, .34, .16).scale.set(.95, 1.15, .6);
  for (const s of [-1, 1]) { const f = add(g, new THREE.SphereGeometry(.12, 24, 16), fur, s * .16, .05, .12); f.scale.set(1, .55, 1.25) }
  // 頭
  const head = new THREE.Group(); head.position.set(0, 1.0, .05); g.add(head);
  add(head, new THREE.SphereGeometry(.42, 48, 36), fur).scale.set(1.12, .98, .95);
  for (const s of [-1, 1]) { const ck = add(head, new THREE.SphereGeometry(.27, 32, 24), cream, s * .17, -.1, .2); ck.scale.set(1, .9, .75) }
  add(head, new THREE.SphereGeometry(.2, 32, 24), cream, 0, -.17, .26).scale.set(1.2, .8, .8);
  for (const s2 of [-1, 0, 1]) add(head, new THREE.CapsuleGeometry(.025, .14, 6, 12), CLAY('#8E3F15'), s2 * .07, .3, .3).rotation.x = -.5;
  for (const s of [-1, 1]) { const ear = new THREE.Group(); ear.position.set(s * .3, .38, -.02); ear.rotation.z = -s * .25; head.add(ear); add(ear, new THREE.SphereGeometry(.15, 24, 16), fur).scale.set(.75, 1.15, .45); add(ear, new THREE.SphereGeometry(.1, 20, 14), pink, 0, -.01, .04).scale.set(.6, 1, .25);
    add(head, new THREE.SphereGeometry(.07, 16, 12), CLAY('#F7A9A6', { roughness: .8 }), s * .32, -.14, .3).scale.set(1.1, .75, .3) }
  eyes(head, 0, .02, .36, .085, .2);
  add(head, new THREE.SphereGeometry(.05, 20, 14), M('#5A2A18', { roughness: .25, clearcoat: .8 }), 0, -.08, .44).scale.set(1.3, .8, .8);
  smile(head, 0, -.15, .43, .075, true);
  // 手抱橡實
  const ac = new THREE.Group(); ac.position.set(.08, .48, .36); ac.rotation.z = -.25; g.add(ac);
  add(ac, new THREE.SphereGeometry(.15, 32, 24), CLAY('#D9822E', { roughness: .35, clearcoat: .6 }), 0, -.04, 0).scale.set(1, 1.15, 1);
  const cap = add(ac, new THREE.SphereGeometry(.165, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), CLAY('#B07A45', { roughness: .8 }), 0, .04, 0); cap.scale.set(1, .75, 1);
  const hatch = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#B07A45'; c.fillRect(0, 0, w, h); c.strokeStyle = '#7A4E28'; c.lineWidth = 6; for (let i = -8; i < 16; i++) { c.beginPath(); c.moveTo(i * 24, 0); c.lineTo(i * 24 + 140, h); c.stroke(); c.beginPath(); c.moveTo(i * 24 + 140, 0); c.lineTo(i * 24, h); c.stroke() } }); hatch.wrapS = hatch.wrapT = THREE.RepeatWrapping; hatch.repeat.set(3, 1); cap.material.map = hatch; cap.material.color.set('#ffffff');
  add(ac, new THREE.CylinderGeometry(.022, .03, .1, 12), CLAY('#7A4E28'), .02, .19, 0).rotation.z = -.3;
  for (const s of [-1, 1]) { const hnd = add(g, new THREE.SphereGeometry(.085, 20, 14), fur, s * .17, .5, .4); hnd.scale.set(.85, 1.05, .8); }
  camDir.set(.35, .15, 1);
};
B.lion3 = g => { // 小獅子（照老闆參考圖，四腳站地、背上披風）
  const body = CLAY('#F2AE2A'), mane = CLAY('#BF4E1A'), cream = CLAY('#F8DDB0'), pink = CLAY('#EE8C86');
  // 身體橫躺（四腳著地）
  add(g, new THREE.SphereGeometry(.3, 40, 30), body, 0, .42, -.18).scale.set(.95, .9, 1.35);
  add(g, new THREE.SphereGeometry(.2, 28, 20), cream, 0, .34, .02).scale.set(.9, .8, 1.1);
  for (const [x, z] of [[.17, .1], [-.17, .1], [.17, -.45], [-.17, -.45]]) { add(g, new THREE.CapsuleGeometry(.09, .16, 8, 16), body, x, .17, z); const paw = add(g, new THREE.SphereGeometry(.105, 24, 16), cream, x, .05, z + .04); paw.scale.set(1, .6, 1.15); for (const k of [-1, 0, 1]) add(g, new THREE.BoxGeometry(.006, .03, .02), CLAY('#D8B58A'), x + k * .03, .07, z + .15) }
  // 尾巴（從後面翹起）
  const tl = new THREE.CatmullRomCurve3([[0, .5, -.55], [0, .65, -.75], [.05, .88, -.8], [.08, 1.02, -.72]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(tl, 30, .04, 12), body);
  const tuft = add(g, new THREE.SphereGeometry(.11, 24, 16), mane, .08, 1.06, -.7); tuft.scale.set(1, 1.15, .9);
  // 背上紅披風（從脖子往後蓋到背上，金邊）
  { const TL = 1.3, R = .315, SC = [1.02, .98, 1.4], C0 = new THREE.Vector3(0, .44, -.2);
    const cg = new THREE.SphereGeometry(R, 64, 24, 0, Math.PI * 2, 0, TL); const pa = cg.attributes.position; for (let k = 0; k < pa.count; k++) { const x = pa.getX(k), y = pa.getY(k), z = pa.getZ(k); const th = Math.acos(Math.min(1, y / R)); const ph = Math.atan2(z, x); const sc = 1 + Math.max(0, th - .9) * .25 * (1 + .25 * Math.sin(ph * 10)); pa.setXYZ(k, x * sc, y, z * sc) } cg.computeVertexNormals();
    const cape = add(g, cg, CLAY('#A3242C', { roughness: .42, side: 2, sheen: .7, sheenColor: '#FF8A8A' }), C0.x, C0.y, C0.z); cape.scale.set(...SC);
    const pts = Array.from({ length: 121 }, (_, k) => { const ph = k / 120 * Math.PI * 2; const sc = 1 + (TL - .9) * .25 * (1 + .25 * Math.sin(ph * 10)); return new THREE.Vector3(Math.cos(ph) * Math.sin(TL) * R * sc * SC[0], Math.cos(TL) * R * SC[1], Math.sin(ph) * Math.sin(TL) * R * sc * SC[2]).add(C0) });
    add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 240, .02, 8, true), GOLD2);
    for (let k = 0; k < 10; k++) { const p = pts[k * 12]; add(g, new THREE.SphereGeometry(.022, 10, 8), GOLD2, p.x, p.y - .02, p.z) } }
  // 頭（前方）＋鬃毛
  const head = new THREE.Group(); head.position.set(0, .82, .2); g.add(head);
  for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2 + Math.PI / 2; const l = add(head, new THREE.SphereGeometry(.22, 32, 24), mane, Math.cos(a) * .37, Math.sin(a) * .35, -.12); l.scale.set(1, 1, .7) }
  add(head, new THREE.SphereGeometry(.37, 40, 30), mane, 0, 0, -.2).scale.set(1.1, 1.05, .7);
  add(head, new THREE.SphereGeometry(.37, 48, 36), body, 0, 0, .05).scale.set(1.05, .95, .9);
  add(head, new THREE.SphereGeometry(.25, 32, 24), cream, 0, -.13, .2).scale.set(1.25, .8, .8);
  for (const s of [-1, 1]) { const ear = new THREE.Group(); ear.position.set(s * .28, .3, .05); head.add(ear); add(ear, new THREE.SphereGeometry(.11, 24, 16), body).scale.set(1, 1, .55); add(ear, new THREE.SphereGeometry(.065, 20, 14), pink, 0, -.01, .04).scale.set(1, 1, .3);
    add(head, new THREE.SphereGeometry(.075, 16, 12), CLAY('#F7B2A0', { roughness: .8 }), s * .25, -.12, .28).scale.set(1.1, .75, .3);
    const br = add(head, new THREE.TorusGeometry(.045, .011, 8, 16, Math.PI * .8), CLAY('#B5622A'), s * .16, .19, .33); br.rotation.z = Math.PI * .1 }
  eyes(head, 0, .03, .33, .07, .16);
  add(head, new THREE.SphereGeometry(.05, 20, 14), M('#7A3B22', { roughness: .25, clearcoat: .8 }), 0, -.06, .41).scale.set(1.3, .8, .8);
  smile(head, 0, -.13, .4, .085, false);
  // 脖子前面：披風綁結＋金色星星胸章
  const med = new THREE.Group(); med.position.set(0, .5, .28); med.rotation.x = -.3; med.scale.setScalar(1.3); g.add(med); add(med, new THREE.CylinderGeometry(.075, .075, .03, 36), GOLD2).rotation.x = Math.PI / 2; add(med, new THREE.TorusGeometry(.075, .01, 8, 36), GOLD2);
  const st = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? .022 : .05; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; i ? st.lineTo(x, y) : st.moveTo(x, y) } add(med, new THREE.ExtrudeGeometry(st, { depth: .01, bevelEnabled: true, bevelSize: .006, bevelThickness: .006 }), M('#FFE27A', { metalness: .4, roughness: .25, clearcoat: 1 }), 0, 0, .016);
  for (const s of [-1, 1]) { const band = add(g, new THREE.CapsuleGeometry(.03, .22, 6, 12), CLAY('#A3242C'), s * .13, .52, .16); band.rotation.set(.3, 0, s * 1.1) }
  camDir.set(1.1, .45, .55);
};

// ===== 12-01 09:02 老闆參考圖版（一模一樣） =====
const logoTexRound = (bg = '#FFFDF6', laurel = true) => canvasTex(512, 512, (c, w, h) => { c.fillStyle = bg; c.beginPath(); c.arc(256, 256, 250, 0, 7); c.fill(); const im = new Image(); im.src = 'logo-cup.png'; c.strokeStyle = '#C99A44'; c.lineWidth = 12; c.beginPath(); c.arc(256, 256, 236, 0, 7); c.stroke(); });
const logoDisc = (g, x, y, z, r, ry = 0, rx = 0, bg = '#FFFDF6') => { const o = new THREE.Group(); o.position.set(x, y, z); o.rotation.set(rx, ry, 0); g.add(o); add(o, new THREE.CylinderGeometry(r, r, .03, 48), GOLD2).rotation.x = Math.PI / 2; add(o, new THREE.TorusGeometry(r, r * .07, 10, 48), GOLD2, 0, 0, .012); add(o, new THREE.CircleGeometry(r * .9, 48), ENAMEL(bg), 0, 0, .017); add(o, new THREE.PlaneGeometry(r * 1.25, r * 1.52), logoMat(), 0, -r * .03, .02); return o };
B.cocoa4 = g => { const cer = M('#FFFDF8', { roughness: .12, clearcoat: 1 });
  add(g, new THREE.CylinderGeometry(.5, .5, 1.0, 64, 1, true), cer, 0, .5, 0); add(g, new THREE.CircleGeometry(.5, 64), cer, 0, .001, 0).rotation.x = -Math.PI / 2;
  for (const [y, h] of [[.96, .1], [.04, .1]]) add(g, new THREE.CylinderGeometry(.515, .515, h, 64, 1, true), GOLD2, 0, y, 0);
  for (const y of [.84, .16]) add(g, new THREE.CylinderGeometry(.508, .508, .07, 64, 1, true), ENAMEL('#2F4FA8'), 0, y, 0);
  add(g, new THREE.TorusGeometry(.505, .03, 12, 64), GOLD2, 0, 1.0, 0).rotation.x = Math.PI / 2; add(g, new THREE.TorusGeometry(.505, .025, 12, 64), GOLD2, 0, 0, 0).rotation.x = Math.PI / 2;
  add(g, new THREE.CylinderGeometry(.514, .514, .56, 64, 1, true, -.55, 1.1), logoMat(), 0, .49, 0);
  const H = new THREE.CatmullRomCurve3([[.48, .82, 0], [.75, .82, 0], [.8, .5, 0], [.7, .25, 0], [.48, .22, 0]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(H, 40, .055, 14), GOLD2); add(g, new THREE.TubeGeometry(H, 40, .035, 10), cer).scale.set(.98, 1, 1.6);
  add(g, new THREE.CylinderGeometry(.48, .48, .02, 48), M('#5A3221', { roughness: .2, clearcoat: .8 }), 0, .97, 0);
  const cream = M('#FFFFFF', { roughness: .35, clearcoat: .3, sheen: .5 });
  const sw = new THREE.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => { const t = i / 59, a = t * Math.PI * 5.2, r = .36 * (1 - t * .85); return new THREE.Vector3(Math.cos(a) * r, 1.02 + t * .42, Math.sin(a) * r) }));
  const tg = new THREE.TubeGeometry(sw, 200, 1, 20); const pa = tg.attributes.position; const base = sw.getSpacedPoints(200); for (let k = 0; k < pa.count; k++) { const seg = Math.floor(k / 21), t = seg / 200, c = base[Math.min(seg, 200)]; const v = new THREE.Vector3(pa.getX(k), pa.getY(k), pa.getZ(k)).sub(c).multiplyScalar(.13 * (1 - t * .7)); pa.setXYZ(k, c.x + v.x, c.y + v.y, c.z + v.z) } tg.computeVertexNormals(); add(g, tg, cream);
  const tip = new THREE.CatmullRomCurve3([[0, 1.44, 0], [.06, 1.55, .02], [.16, 1.52, .04], [.18, 1.45, .06]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(tip, 20, .045, 12), cream);
  camDir.set(.3, .35, 1); };
B.heart4 = g => { const S = new THREE.Shape(); S.moveTo(0, -.55); S.bezierCurveTo(.1, -.35, .6, -.1, .55, .22); S.bezierCurveTo(.5, .52, .12, .55, 0, .3); S.bezierCurveTo(-.12, .55, -.5, .52, -.55, .22); S.bezierCurveTo(-.6, -.1, -.1, -.35, 0, -.55);
  const geo = new THREE.ExtrudeGeometry(S, { depth: .25, bevelEnabled: true, bevelSize: .17, bevelThickness: .24, bevelSegments: 14, curveSegments: 48 }); geo.center(); geo.scale(1.5, 1.45, 1.2);
  add(g, geo, M('#EE4F78', { roughness: .1, clearcoat: 1, clearcoatRoughness: .04 }), 0, 1.6, 0);
  logoDisc(g, 0, 1.65, .47, .42, 0, 0);
  add(g, new THREE.ConeGeometry(.07, .1, 16), M('#E13A66', { roughness: .2, clearcoat: 1 }), 0, .82, 0).rotation.x = Math.PI; add(g, new THREE.TorusGeometry(.05, .02, 8, 20), GOLD2, 0, .76, 0).rotation.x = Math.PI / 2;
  const C = new THREE.CatmullRomCurve3([[0, .76, 0], [0, .6, 0], [.02, .45, 0], [.1, .38, 0], [.13, .46, 0], [.07, .5, 0]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(C, 40, .014, 8), GOLD2);
  camDir.set(.1, .1, 1); };
B.ramune4 = g => { const glass = new THREE.MeshPhysicalMaterial({ color: '#AEEBEE', roughness: .03, transmission: .9, thickness: .5, ior: 1.5, clearcoat: 1, attenuationColor: '#6FD0D6', attenuationDistance: .9 });
  const P = [[0, 0], [.27, 0], [.3, .04], [.3, .7], [.27, .8], [.2, .88], [.15, .93], [.13, .97], [.18, 1.05], [.19, 1.12], [.16, 1.2], [.13, 1.26], [.13, 1.42], [.0, 1.42]].map(p => new THREE.Vector2(...p));
  add(g, new THREE.LatheGeometry(P, 64), glass);
  for (const s of [-1, 1]) { const d = add(g, new THREE.SphereGeometry(.05, 16, 12), M('#8FDCE3', { roughness: .05, transmission: .5, clearcoat: 1 }), s * .12, .97, 0); d.scale.set(.5, 1.1, 1) }
  add(g, new THREE.SphereGeometry(.105, 32, 24), M('#F0FCFF', { roughness: 0, transmission: .5, thickness: .2, ior: 1.52, clearcoat: 1, iridescence: .7, emissive: '#C8F2F8', emissiveIntensity: .15 }), 0, 1.11, 0);
  add(g, new THREE.CylinderGeometry(.145, .145, .2, 40), M('#1F4FB8', { roughness: .2, clearcoat: 1 }), 0, 1.52, 0); for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; add(g, new THREE.BoxGeometry(.012, .17, .01), M('#2A5CC8'), Math.cos(a) * .147, 1.52, Math.sin(a) * .147).rotation.y = -a }
  add(g, new THREE.CylinderGeometry(.13, .145, .04, 40), M('#1F4FB8', { roughness: .2 }), 0, 1.64, 0); add(g, new THREE.TorusGeometry(.14, .012, 8, 40), M('#E6EEF8', { metalness: .6, roughness: .2 }), 0, 1.42, 0).rotation.x = Math.PI / 2;
  const lab = canvasTex(1024, 512, (c, w, h) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); c.fillStyle = '#1F4FB8'; c.fillRect(0, h - 96, w, 96); c.fillStyle = '#FFFFFF'; for (let i = 0; i < 22; i++) { const x = i * 48 + 24, y = h - 48; c.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 7 : 16; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r) } c.fill() }
    for (let i = 0; i < 52; i++) { c.fillStyle = i % 2 ? '#E0263F' : '#1F4FB8'; c.beginPath(); c.arc(i * 20 + 10, 22, 6, 0, 7); c.fill() } c.fillStyle = '#E0263F'; c.font = 'bold 150px WYRound,"Noto Sans CJK TC"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('YES, WE DO!', w / 2, 170); c.fillStyle = '#1F4FB8'; c.font = 'bold 96px WYRound,"Noto Sans CJK TC"'; c.fillText('WEIYANG', w / 2, 315) });
  add(g, new THREE.CylinderGeometry(.305, .305, .44, 64, 1, true, -1.6, 3.2), M('#fff', { map: lab, roughness: .3 }), 0, .4, 0);
  for (let i = 0; i < 10; i++) add(g, new THREE.SphereGeometry(.012 + (i % 3) * .005, 8, 6), M('#FFFFFF', { roughness: 0, transmission: .5, transparent: true, opacity: .8 }), Math.sin(i * 2.2) * .2, .66 + (i % 4) * .03, Math.cos(i * 2.2) * .2);
  g.scale.setScalar(1.3); camDir.set(.15, .12, 1); };
B.turtle4 = g => { const shellTex = canvasTex(1024, 512, (c, w, h) => { c.fillStyle = '#1F8A4A'; c.fillRect(0, 0, w, h); c.strokeStyle = '#E9C25A'; c.lineWidth = 14; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(i * 128, 140); c.lineTo(i * 128, 512); c.stroke() } c.beginPath(); c.moveTo(0, 140); c.lineTo(w, 140); c.stroke(); c.beginPath(); c.moveTo(0, 330); c.lineTo(w, 330); c.stroke(); for (let i = 0; i < 8; i++) { const g2 = c.createRadialGradient(i * 128 + 64, 240, 10, i * 128 + 64, 240, 90); g2.addColorStop(0, 'rgba(120,210,140,.5)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(i * 128, 140, 128, 190) } });
  const shell = add(g, new THREE.SphereGeometry(.5, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2), M('#fff', { map: shellTex, roughness: .25, clearcoat: 1 }), 0, .16, 0); shell.scale.set(1, .72, 1.18);
  add(g, new THREE.TorusGeometry(.5, .05, 12, 64), GOLD2, 0, .16, 0).scale.set(1, 1.18, 1); g.children[g.children.length - 1].rotation.x = Math.PI / 2;
  add(g, new THREE.CylinderGeometry(.53, .5, .08, 64), CLAY('#8FCB80'), 0, .1, 0).scale.set(1, 1, 1.16);
  const skin = CLAY('#B6DDA0');
  const head = add(g, new THREE.SphereGeometry(.27, 32, 24), skin, 0, .26, .7); head.scale.set(1.05, .9, 1);
  for (const s of [-1, 1]) { add(g, new THREE.SphereGeometry(.05, 16, 12), M('#151515', { roughness: .05, clearcoat: 1 }), s * .13, .32, .93); add(g, new THREE.SphereGeometry(.016, 8, 6), M('#fff', { emissive: '#fff', emissiveIntensity: .6 }), s * .13 + .016, .345, .975); add(g, new THREE.SphereGeometry(.045, 10, 8), CLAY('#F4B5A8'), s * .19, .22, .9).scale.set(1, .6, .4) }
  const sm = add(g, new THREE.TorusGeometry(.05, .008, 6, 20, Math.PI * .8), M('#3A2A20'), 0, .24, .96); sm.rotation.z = Math.PI * 1.1;
  for (const [x, z, ry] of [[.44, .4, .6], [-.44, .4, -.6], [.4, -.44, 2.4], [-.4, -.44, -2.4]]) { const f = add(g, new THREE.SphereGeometry(.17, 20, 14), skin, x, .08, z); f.scale.set(1.35, .45, .85); f.rotation.y = ry }
  add(g, new THREE.ConeGeometry(.07, .18, 14), skin, 0, .1, -.64).rotation.x = -Math.PI / 2;
  const badge = new THREE.Group(); badge.position.set(0, .53, .2); badge.rotation.x = -.9; g.add(badge); add(badge, new THREE.CylinderGeometry(.2, .2, .04, 48), GOLD2).scale.set(1.2, 1, 1); badge.children[0].rotation.x = Math.PI / 2; add(badge, new THREE.CircleGeometry(.18, 48), ENAMEL('#FFFDF6'), 0, 0, .022).scale.set(1.2, 1, 1); add(badge, new THREE.PlaneGeometry(.25, .3), logoMat(), 0, -.005, .026);
  camDir.set(.6, .5, 1); };
B.pinwheel4 = g => { add(g, new THREE.CylinderGeometry(.2, .22, .05, 48), GOLD2, 0, .025, 0); add(g, new THREE.CylinderGeometry(.03, .035, 1.25, 20), GOLD2, 0, .65, 0); add(g, new THREE.SphereGeometry(.05, 16, 12), GOLD2, 0, .07, 0);
  const head = new THREE.Group(); head.position.set(0, 1.32, .08); head.rotation.y = -.25; g.add(head);
  const cols = ['#1F4FB8', '#E0364E', '#5DB36A', '#F6EBD2'];
  for (let i = 0; i < 4; i++) { const bl = new THREE.Group(); bl.rotation.z = i * Math.PI / 2 + .3; head.add(bl);
    const S = new THREE.Shape(); S.moveTo(.05, 0); S.lineTo(.6, .02); S.quadraticCurveTo(.56, .32, .34, .44); S.quadraticCurveTo(.16, .2, .05, 0);
    const geo = new THREE.ExtrudeGeometry(S, { depth: .006, bevelEnabled: true, bevelSize: .008, bevelThickness: .004, curveSegments: 20 }); const pa = geo.attributes.position; for (let k = 0; k < pa.count; k++) { const x = pa.getX(k), y = pa.getY(k); pa.setZ(k, pa.getZ(k) + Math.pow(Math.max(0, y) / .44, 1.6) * .3) } geo.computeVertexNormals();
    add(bl, geo, M(cols[i], { roughness: .25, clearcoat: 1, side: 2 }));
    const back = add(bl, geo, M(['#E6EEFF', '#FFE3E8', '#E6F6E6', '#FFFFFF'][i], { roughness: .35, side: THREE.BackSide })); back.scale.setScalar(.995);
    const ep = S.getPoints(40).map(p => new THREE.Vector3(p.x, p.y, Math.pow(Math.max(0, p.y) / .44, 1.6) * .3 + .006)); add(bl, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ep, true), 120, .01, 6, true), GOLD2) }
  logoDisc(head, 0, 0, .06, .16);
  camDir.set(.15, .2, 1); };
const toeprint = (blue, rim) => { const o = new THREE.Group();
  const toe = (m, w, l, a, y) => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(w, l, 8, 16), m); c.rotation.x = Math.PI / 2; c.rotation.z = 0; const piv = new THREE.Group(); piv.rotation.y = a; piv.position.y = y; c.position.z = -(l / 2 + .02); c.scale.set(1, 1, .32); piv.add(c); o.add(piv) };
  for (const [m, d, y] of [[rim, .022, 0], [blue, 0, .012]]) { for (const a of [-.55, 0, .55]) toe(m, .045 + d, a ? .16 : .19, a, y); const h = new THREE.Mesh(new THREE.SphereGeometry(.06 + d, 20, 12), m); h.scale.set(1, .16, .9); h.position.set(0, y, .02); o.add(h) }
  return o };
B.penguin4 = g => { view = 'trail'; camDir.set(.15, 1.2, 1); fitK = .72; const board = new THREE.Shape(); const W = 1.9, Hh = 1.2, rr = .08; board.moveTo(-W / 2 + rr, -Hh / 2); board.lineTo(W / 2 - rr, -Hh / 2); board.quadraticCurveTo(W / 2, -Hh / 2, W / 2, -Hh / 2 + rr); board.lineTo(W / 2, Hh / 2 - rr); board.quadraticCurveTo(W / 2, Hh / 2, W / 2 - rr, Hh / 2); board.lineTo(-W / 2 + rr, Hh / 2); board.quadraticCurveTo(-W / 2, Hh / 2, -W / 2, Hh / 2 - rr); board.lineTo(-W / 2, -Hh / 2 + rr); board.quadraticCurveTo(-W / 2, -Hh / 2, -W / 2 + rr, -Hh / 2);
  const bd = add(g, new THREE.ExtrudeGeometry(board, { depth: .08, bevelEnabled: true, bevelSize: .02, bevelThickness: .02 }), M('#F3E6CB', { roughness: .6 }), 0, -.08, 0); bd.rotation.x = -Math.PI / 2;
  const blue = M('#2350B5', { roughness: .25, clearcoat: 1 }), rim = M('#FFFFFF', { roughness: .4 });
  [[-.62, .2, .3], [-.12, -.28, -.2], [.25, .15, .5], [.4, -.3, -.1], [.75, .1, .35]].forEach(([x, z, r2]) => { const t = toeprint(blue, rim); t.position.set(x, .02, z); t.rotation.y = r2; t.scale.setScalar(1.3); g.add(t) }); };
B.sachet4 = g => { const brocade = canvasTex(1024, 1024, (c, w, h) => { c.fillStyle = '#17693A'; c.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(${40 + (i % 3) * 10},${130 + (i % 4) * 8},70,.5)`; c.fillRect(Math.random() * w, Math.random() * h, 3, 3) }
    c.strokeStyle = '#E8C25A'; c.fillStyle = 'rgba(232,194,90,.85)'; c.lineWidth = 5; for (const [x, y, a, l] of [[200, 700, -.6, 260], [420, 650, -.3, 300], [650, 720, .5, 280], [820, 600, .2, 240], [300, 400, -.8, 220], [700, 380, .7, 220], [520, 300, 0, 200]]) { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * .15, -l * .5, 0, -l); c.quadraticCurveTo(-l * .15, -l * .5, 0, 0); c.fill(); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -l); c.strokeStyle = '#B89030'; c.stroke(); c.restore() } });
  const geo = new THREE.SphereGeometry(.5, 96, 64); { const N = [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]].map(v => new THREE.Vector3(...v).normalize().multiplyScalar(-1)); const pa = geo.attributes.position; for (let k = 0; k < pa.count; k++) { const d = new THREE.Vector3(pa.getX(k), pa.getY(k), pa.getZ(k)).normalize(); let f = 0; for (const n of N) f = Math.max(f, d.dot(n)); const r = .3 / Math.pow(Math.max(.34, f), .9); d.multiplyScalar(Math.min(.75, r)); pa.setXYZ(k, d.x, d.y, d.z) } geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 1, 1).normalize(), new THREE.Vector3(0, 1, 0))); geo.computeVertexNormals() }
  const zz = add(g, geo, M('#fff', { map: brocade, roughness: .4, clearcoat: .5, envMapIntensity: .5 }), 0, .55, 0); zz.scale.set(1.25, 1.0, 1.0); zz.rotation.y = Math.PI / 3;
  const cord = M('#F0C24E', { metalness: .4, roughness: .3, clearcoat: 1 });
  const loop = new THREE.CatmullRomCurve3([[0, 1.05, 0], [-.12, 1.3, 0], [0, 1.48, 0], [.12, 1.3, 0], [0, 1.05, 0]].map(p => new THREE.Vector3(...p)), true); add(g, new THREE.TubeGeometry(loop, 60, .025, 10, true), cord);
  for (const s of [-1, 1]) { const b = new THREE.CatmullRomCurve3([[0, 1.0, .05], [s * .2, 1.08, .05], [s * .3, .98, .05], [s * .18, .92, .05], [0, 1.0, .05]].map(p => new THREE.Vector3(...p)), true); add(g, new THREE.TubeGeometry(b, 50, .022, 10, true), cord); const t = new THREE.CatmullRomCurve3([[0, .98, .06], [s * .1, .88, .06], [s * .2, .82, .06]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(t, 20, .02, 8), cord) }
  add(g, new THREE.SphereGeometry(.05, 16, 12), cord, 0, 1.0, .07);
  const tag = new THREE.Group(); tag.position.set(0, .6, .5); g.add(tag); add(tag, new THREE.CylinderGeometry(.2, .2, .04, 6), GOLD2).rotation.x = Math.PI / 2; tag.children[0].scale.set(1.1, 1, .75); add(tag, new THREE.CylinderGeometry(.18, .18, .01, 6), ENAMEL('#FFFDF6'), 0, 0, .02).rotation.x = Math.PI / 2; tag.children[1].scale.set(1.08, 1, .72); add(tag, new THREE.PlaneGeometry(.22, .26), logoMat(), 0, -.01, .03);
  add(g, new THREE.CylinderGeometry(.008, .008, .3, 6), cord, 0, .88, .42).rotation.x = -.5;
  add(g, new THREE.SphereGeometry(.06, 16, 12), GOLD2, 0, .14, .1); add(g, new THREE.CylinderGeometry(.05, .07, .1, 20), GOLD2, 0, .06, .1);
  for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2; const t = add(g, new THREE.CylinderGeometry(.018, .014, .5, 6), M('#2A9A55', { roughness: .4, clearcoat: .6 }), Math.cos(a) * .045, -.22, .1 + Math.sin(a) * .045); t.rotation.set(Math.sin(a) * .15, 0, -Math.cos(a) * .15) }
  camDir.set(.1, .15, 1); };
B.basket4 = g => { const wick = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#C9A04A'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 32) { const odd = ((x + y) / 32) % 2; const gr = c.createLinearGradient(x, y, odd ? x + 32 : x, odd ? y : y + 32); gr.addColorStop(0, '#E9C76A'); gr.addColorStop(.5, '#F7DE92'); gr.addColorStop(1, '#C99A44'); c.fillStyle = gr; c.fillRect(x + 2, y + 2, 28, 28) } });
  wick.wrapS = wick.wrapT = THREE.RepeatWrapping; wick.repeat.set(4, 2);
  add(g, new THREE.LatheGeometry([[0, 0], [.36, 0], [.42, .08], [.5, .5], [0, .5]].map(p => new THREE.Vector2(...p)), 64), M('#fff', { map: wick, roughness: .5, clearcoat: .3, metalness: .2 }));
  add(g, new THREE.TorusGeometry(.5, .045, 12, 64), M('#E9C76A', { roughness: .35, metalness: .3, clearcoat: 1 }), 0, .5, 0).rotation.x = Math.PI / 2; add(g, new THREE.TorusGeometry(.37, .035, 12, 64), M('#E9C76A', { roughness: .35, metalness: .3 }), 0, .02, 0).rotation.x = Math.PI / 2;
  const hc = new THREE.CatmullRomCurve3(Array.from({ length: 21 }, (_, i) => { const t = i / 20; return new THREE.Vector3(-.46 + t * .92, .5 + Math.sin(t * Math.PI) * .85, 0) })); for (const tw of [0, 1]) { const pts = hc.getPoints(80).map((p, k) => p.clone().add(new THREE.Vector3(0, Math.sin(k * .6 + tw * Math.PI) * .02, Math.cos(k * .6 + tw * Math.PI) * .025))); add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, .028, 8), M('#EBC870', { roughness: .35, metalness: .3, clearcoat: 1 })) }
  const bow = new THREE.Group(); bow.position.set(0, 1.36, .03); g.add(bow); const sat = M('#1F3F9A', { roughness: .2, clearcoat: 1, sheen: 1, sheenColor: '#8FA8FF' });
  for (const s of [-1, 1]) { const L = add(bow, new THREE.TorusGeometry(.12, .05, 12, 30), sat, s * .14, .02, 0); L.scale.set(1.2, .8, .6); const T = add(bow, new THREE.BoxGeometry(.06, .3, .015), sat, s * .07, -.2, .02); T.rotation.z = s * .3 } add(bow, new THREE.CylinderGeometry(.05, .05, .08, 16), GOLD2).rotation.x = Math.PI / 2;
  const C0 = new THREE.Vector3(0, .42, 0); const pet = new THREE.SphereGeometry(.06, 18, 12);
  const fl = (dir, c, sz) => { const f = new THREE.Group(); const pos = C0.clone().add(dir.clone().multiplyScalar(.42)); f.position.copy(pos); f.lookAt(pos.clone().add(dir)); f.scale.setScalar(sz); g.add(f); const m = M(c, { roughness: .35, sheen: 1, sheenColor: '#FFFFFF', clearcoat: .5 });
    for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; const p = new THREE.Mesh(pet, m); p.position.set(Math.cos(a) * .06, Math.sin(a) * .06, 0); p.scale.set(.85, 1.25, .28); p.rotation.z = a - Math.PI / 2; p.castShadow = true; f.add(p) }
    const ctr = new THREE.Mesh(new THREE.SphereGeometry(.025, 12, 10), M('#F4CC62')); ctr.position.z = .02; f.add(ctr) };
  for (let i = 0; i < 14; i++) { const y = .22 + (i / 14) * .78, th = i * 2.399; const r = Math.sqrt(1 - y * y); const dir = new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r).normalize(); const blueZone = Math.cos(th) > .45 && dir.y < .8; fl(dir, blueZone ? (i % 2 ? '#3F63D8' : '#5A7BE0') : (i % 3 ? '#F59AB8' : '#FBC2D2'), 2.1) }
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const l = add(g, new THREE.SphereGeometry(.1, 14, 10), M('#3E9A4E', { roughness: .35, clearcoat: .6 }), Math.cos(a) * .4, .55, Math.sin(a) * .4); l.scale.set(1.5, .25, .7); l.rotation.y = -a; l.rotation.z = .5 }
  add(g, new THREE.SphereGeometry(.41, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M('#3E9A4E', { roughness: .5 }), 0, .42, 0);
  logoDisc(g, 0, .27, .47, .17, 0, -.12);
  camDir.set(.15, .35, 1); };
B.wave4 = g => { B.penguin4(g); g.children.slice(1).forEach(c => c.visible = false);
  const blue = M('#2A6FD0', { roughness: .2, clearcoat: 1 }), lb = M('#7FB8EE', { roughness: .2, clearcoat: 1 }), foam = M('#FFFFFF', { roughness: .3, clearcoat: .6 });
  const wave = (x, z, s, flip) => { const o = new THREE.Group(); o.position.set(x, .02, z); o.scale.set(flip ? -s : s, s, s); g.add(o);
    const S = new THREE.Shape(); S.moveTo(-.4, 0); S.bezierCurveTo(-.3, .1, -.1, .35, .12, .38); S.bezierCurveTo(.3, .38, .36, .22, .26, .14); S.bezierCurveTo(.2, .1, .12, .16, .16, .22); S.bezierCurveTo(.06, .2, .04, .08, .14, .02); S.lineTo(.3, 0); S.lineTo(-.4, 0);
    const w = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .14, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, curveSegments: 24 }), blue); w.position.z = -.07; o.add(w);
    for (let k = 0; k < 3; k++) { const s2 = new THREE.Shape(); s2.moveTo(-.35 + k * .08, .02); s2.bezierCurveTo(-.25 + k * .08, .1, -.1 + k * .06, .25 - k * .05, .08, .3 - k * .06); s2.lineTo(.08, .27 - k * .06); s2.bezierCurveTo(-.1 + k * .06, .21 - k * .05, -.25 + k * .08, .07, -.32 + k * .08, .02); const st = new THREE.Mesh(new THREE.ExtrudeGeometry(s2, { depth: .01, bevelEnabled: false }), k % 2 ? foam : lb); st.position.z = .085; o.add(st) }
    for (let k = 0; k < 5; k++) { const c = new THREE.Mesh(new THREE.TorusGeometry(.035 - k * .003, .016, 8, 18, Math.PI * 1.5), foam); c.position.set(.02 + k * .06, .38 - k * .02, .06); c.rotation.z = -1 - k * .2; o.add(c) }
    const sp = []; for (let k = 0; k <= 40; k++) { const t = k / 40, a = t * Math.PI * 3, r = .07 * (1 - t * .8); sp.push(new THREE.Vector3(.21 + Math.cos(a) * r, .2 + Math.sin(a) * r, .08)) } o.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp), 80, .014, 6), foam)); return o };
  wave(-.6, .05, 1.15, false); wave(.65, .05, 1.0, true);
  const blue2 = M('#2350B5', { roughness: .25, clearcoat: 1 });
  [[-.15, -.15, .2], [.15, .2, -.2], [.05, -.35, .4]].forEach(([x, z, r2]) => { const t = toeprint(blue2, foam); t.position.set(x, .02, z); t.rotation.y = r2; t.scale.setScalar(1.1); g.add(t); for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.TorusGeometry(.03, .012, 6, 14, Math.PI * 1.4), foam); c.position.set(x + (k - 1) * .13, .07, z - .28); c.rotation.x = -Math.PI / 2; g.add(c) } });
  camDir.set(.1, .55, 1); fitK = .8; };

B.sachet5 = g => { // 端午香包（線條明顯＋金繩大蝴蝶結）
  const brocade = canvasTex(1024, 1024, (c, w, h) => { c.fillStyle = '#156B38'; c.fillRect(0, 0, w, h);
    for (const [x, y, a, l] of [[180, 760, -.7, 330], [420, 700, -.25, 380], [660, 760, .45, 340], [860, 640, .2, 300], [300, 440, -.9, 280], [720, 420, .8, 280], [520, 330, 0, 260], [120, 380, -1.2, 240], [900, 300, 1.1, 220]]) { c.save(); c.translate(x, y); c.rotate(a);
      c.fillStyle = '#F0C24E'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * .2, -l * .5, 0, -l); c.quadraticCurveTo(-l * .2, -l * .5, 0, 0); c.fill(); c.strokeStyle = '#8A5A10'; c.lineWidth = 7; c.stroke(); c.beginPath(); c.moveTo(0, -10); c.lineTo(0, -l + 10); c.lineWidth = 6; c.stroke();
      for (let k = 1; k < 6; k++) { c.beginPath(); c.moveTo(0, -k * l / 6); c.lineTo(l * .1, -k * l / 6 - 25); c.moveTo(0, -k * l / 6); c.lineTo(-l * .1, -k * l / 6 - 25); c.lineWidth = 3; c.stroke() } c.restore() } });
  const geo = new THREE.SphereGeometry(.5, 96, 64); { const N = [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]].map(v => new THREE.Vector3(...v).normalize().multiplyScalar(-1)); const pa = geo.attributes.position; for (let k = 0; k < pa.count; k++) { const d = new THREE.Vector3(pa.getX(k), pa.getY(k), pa.getZ(k)).normalize(); let f = 0; for (const n of N) f = Math.max(f, d.dot(n)); const r = .3 / Math.pow(Math.max(.34, f), .9); d.multiplyScalar(Math.min(.75, r)); pa.setXYZ(k, d.x, d.y, d.z) } geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 1, 1).normalize(), new THREE.Vector3(0, 1, 0))); geo.computeVertexNormals() }
  const zz = add(g, geo, M('#fff', { map: brocade, roughness: .4, clearcoat: .6, envMapIntensity: .5 }), 0, .55, 0); zz.scale.set(1.25, 1.0, 1.0); zz.rotation.y = Math.PI / 3;
  // 三條金色稜線
  { const ed = new THREE.EdgesGeometry(geo, 40); }
  const cord = M('#F3C850', { metalness: .45, roughness: .25, clearcoat: 1, emissive: '#7A5200', emissiveIntensity: .15 });
  const twist = (pts, r) => { const C = new THREE.CatmullRomCurve3(pts); for (const ph of [0, Math.PI]) { const P = C.getPoints(120).map((p, k) => { const t = C.getTangent(k / 120); const nrm = new THREE.Vector3(0, 0, 1).cross(t).normalize(); return p.clone().add(nrm.multiplyScalar(Math.sin(k * .7 + ph) * r * .8)).add(new THREE.Vector3(0, 0, Math.cos(k * .7 + ph) * r * .8)) }); add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 240, r, 8), cord) } };
  twist([[0, 1.02, .02], [-.16, 1.35, .02], [0, 1.6, .02], [.16, 1.35, .02], [0, 1.02, .02]].map(p => new THREE.Vector3(...p)), .022);
  for (const s of [-1, 1]) { twist([[0, .98, .1], [s * .2, 1.1, .1], [s * .38, 1.02, .1], [s * .3, .88, .1], [s * .1, .92, .1], [0, .98, .1]].map(p => new THREE.Vector3(...p)), .024); twist([[s * .02, .94, .12], [s * .14, .78, .14], [s * .24, .64, .16]].map(p => new THREE.Vector3(...p)), .022); add(g, new THREE.SphereGeometry(.035, 12, 10), cord, s * .25, .62, .16) }
  add(g, new THREE.SphereGeometry(.07, 20, 14), cord, 0, .97, .12);
  const tag = new THREE.Group(); tag.position.set(0, .56, .52); g.add(tag); const hx = add(tag, new THREE.CylinderGeometry(.22, .22, .04, 6), GOLD2); hx.rotation.x = Math.PI / 2; hx.scale.set(1.1, 1, .78); const hi = add(tag, new THREE.CylinderGeometry(.195, .195, .01, 6), ENAMEL('#FFFDF6'), 0, 0, .022); hi.rotation.x = Math.PI / 2; hi.scale.set(1.08, 1, .75); add(tag, new THREE.PlaneGeometry(.25, .3), logoMat(), 0, -.01, .03);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; add(tag, new THREE.SphereGeometry(.014, 8, 6), PEARL, Math.cos(a) * .24, Math.sin(a) * .17, .02) }
  add(g, new THREE.SphereGeometry(.065, 16, 12), cord, 0, .12, .12); add(g, new THREE.CylinderGeometry(.055, .075, .12, 20), GOLD2, 0, .04, .12); for (const y of [.0, .08]) add(g, new THREE.TorusGeometry(.07, .012, 8, 24), cord, 0, y, .12).rotation.x = Math.PI / 2;
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; const t = add(g, new THREE.CylinderGeometry(.018, .012, .55, 6), M(i % 4 ? '#22984F' : '#F3C850', { roughness: .4, clearcoat: .6 }), Math.cos(a) * .05, -.27, .12 + Math.sin(a) * .05); t.rotation.set(Math.sin(a) * .18, 0, -Math.cos(a) * .18) }
  camDir.set(.1, .15, 1); };
B.pinwheel5 = g => { // 彩色風車（豪華誇張版）
  add(g, new THREE.CylinderGeometry(.24, .28, .06, 48), GOLD2, 0, .03, 0); add(g, new THREE.CylinderGeometry(.2, .24, .05, 48), ENAMEL('#2F4FA8'), 0, .08, 0); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; add(g, new THREE.SphereGeometry(.016, 8, 6), PEARL, Math.cos(a) * .25, .06, Math.sin(a) * .25) }
  add(g, new THREE.CylinderGeometry(.03, .038, 1.3, 20), GOLD2, 0, .72, 0); for (const y of [.2, .5, .8, 1.1]) add(g, new THREE.TorusGeometry(.04, .012, 8, 20), GOLD2, 0, y, 0).rotation.x = Math.PI / 2;
  const head = new THREE.Group(); head.position.set(0, 1.42, .1); head.rotation.y = -.15; head.scale.setScalar(1.3); g.add(head);
  const cols = ['#1F4FB8', '#E0364E', '#2FA36B', '#F4CC62'], gemM = [SAPH, RUBY, EMER, CITR];
  for (let i = 0; i < 4; i++) { const bl = new THREE.Group(); bl.rotation.z = i * Math.PI / 2 + .3; head.add(bl);
    // 方形紙一角折到中心：外側大三角＋捲起的尖端
    const S = new THREE.Shape(); S.moveTo(.06, .02); S.lineTo(.56, .02); S.lineTo(.56, .56); S.quadraticCurveTo(.34, .2, .06, .02);
    const geo = new THREE.ShapeGeometry(S, 32); const pa = geo.attributes.position; const curl = (x, y) => { const t = Math.max(0, (y - .05) / .51); return [x - Math.sin(t * 1.6) * .12 * t, y - t * t * .1, Math.sin(t * Math.PI * .55) * .32] };
    for (let k = 0; k < pa.count; k++) { const [x, y, z] = curl(pa.getX(k), pa.getY(k)); pa.setXYZ(k, x, y, z) } geo.computeVertexNormals();
    const fm = new THREE.Mesh(geo, M(cols[i], { roughness: .2, clearcoat: 1, side: THREE.DoubleSide, sheen: .4 })); fm.castShadow = true; bl.add(fm);
    const ep = S.getPoints(60).map(p => new THREE.Vector3(...curl(p.x, p.y))); bl.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ep, true), 200, .016, 8, true), GOLD2));
    const tip = curl(.56, .56); gem(bl, gemM[i], tip[0], tip[1], tip[2] + .02, .045, 'round'); add(bl, new THREE.SphereGeometry(.03, 12, 10), PEARL, ...curl(.5, .03));
    for (let k = 1; k < 5; k++) add(bl, new THREE.SphereGeometry(.014, 8, 6), PEARL, ...curl(.56, .02 + k * .1)) }
  const c = logoDisc(head, 0, 0, .08, .19); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; add(head, new THREE.OctahedronGeometry(.016), DIAM, Math.cos(a) * .22, Math.sin(a) * .22, .1) }
  camDir.set(.18, .18, 1); };
B.pinwheel6 = g => { // 彩色風車（豪華誇張版）
  add(g, new THREE.CylinderGeometry(.03, .038, 1.3, 20), GOLD2, 0, .72, 0); add(g, new THREE.SphereGeometry(.05, 16, 12), PEARL, 0, .07, 0); for (const y of [.2, .5, .8, 1.1]) add(g, new THREE.TorusGeometry(.04, .012, 8, 20), GOLD2, 0, y, 0).rotation.x = Math.PI / 2;
  const head = new THREE.Group(); head.userData.spin = 1; head.position.set(0, 1.42, .1); head.rotation.y = -.15; head.scale.setScalar(1.3); g.add(head);
  const cols = ['#1F4FB8', '#E0364E', '#2FA36B', '#F4CC62'], gemM = [SAPH, RUBY, EMER, CITR];
  for (let i = 0; i < 4; i++) { const bl = new THREE.Group(); bl.rotation.z = i * Math.PI / 2 + .3; head.add(bl);
    // 方形紙一角折到中心：外側大三角＋捲起的尖端
    const S = new THREE.Shape(); S.moveTo(.06, .02); S.lineTo(.56, .02); S.lineTo(.56, .56); S.quadraticCurveTo(.34, .2, .06, .02);
    const geo = new THREE.ShapeGeometry(S, 32); const pa = geo.attributes.position; const curl = (x, y) => { const t = Math.max(0, (y - .05) / .51); return [x - Math.sin(t * 1.6) * .12 * t, y - t * t * .1, Math.sin(t * Math.PI * .55) * .32] };
    for (let k = 0; k < pa.count; k++) { const [x, y, z] = curl(pa.getX(k), pa.getY(k)); pa.setXYZ(k, x, y, z) } geo.computeVertexNormals();
    const fm = new THREE.Mesh(geo, M(cols[i], { roughness: .2, clearcoat: 1, side: THREE.DoubleSide, sheen: .4 })); fm.castShadow = true; bl.add(fm);
    const ep = S.getPoints(60).map(p => new THREE.Vector3(...curl(p.x, p.y))); bl.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ep, true), 200, .016, 8, true), GOLD2));
    const tip = curl(.56, .56); gem(bl, gemM[i], tip[0], tip[1], tip[2] + .02, .045, 'round'); add(bl, new THREE.SphereGeometry(.03, 12, 10), PEARL, ...curl(.5, .03));
    for (let k = 1; k < 5; k++) add(bl, new THREE.SphereGeometry(.014, 8, 6), PEARL, ...curl(.56, .02 + k * .1)) }
  const c = logoDisc(head, 0, 0, .08, .19); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; add(head, new THREE.OctahedronGeometry(.016), DIAM, Math.cos(a) * .22, Math.sin(a) * .22, .1) }
  camDir.set(.18, .18, 1); };
B.sakuraBig = g => { // 身後一朵大發光櫻花
  const pet = new THREE.Shape(); pet.moveTo(0, 0); pet.bezierCurveTo(.42, .2, .52, .72, .22, .92); pet.lineTo(0, .8); pet.lineTo(-.22, .92); pet.bezierCurveTo(-.52, .72, -.42, .2, 0, 0);
  const geo = new THREE.ExtrudeGeometry(pet, { depth: .03, bevelEnabled: true, bevelSize: .03, bevelThickness: .02, curveSegments: 24 });
  const cols = ['#FFC2D4', '#FFB0C8']; for (let i = 0; i < 5; i++) { const m = add(g, geo, M(cols[i % 2], { emissive: '#FF9DBA', emissiveIntensity: .6, roughness: .35, sheen: 1, transparent: true, opacity: .92 }), 0, 0, 0); m.rotation.z = i * Math.PI * 2 / 5 }
  add(g, new THREE.CircleGeometry(.2, 32), M('#FF7AA2', { emissive: '#FF6A95', emissiveIntensity: .6 }), 0, 0, .06);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; add(g, new THREE.CylinderGeometry(.008, .008, .22, 6), M('#FFE08A', { emissive: '#FFC84A', emissiveIntensity: .8 }), Math.cos(a) * .12, Math.sin(a) * .12, .1).rotation.set(Math.PI / 2, 0, 0); add(g, new THREE.SphereGeometry(.03, 10, 8), M('#FFE08A', { emissive: '#FFD45A', emissiveIntensity: 1 }), Math.cos(a) * .2, Math.sin(a) * .2, .12) }
  const gl = canvasTex(256, 256, (c, w, h) => { const gr = c.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(255,190,215,.85)'); gr.addColorStop(1, 'rgba(255,190,215,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h) });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: gl, transparent: true, depthWrite: false })); sp.scale.setScalar(2.6); sp.position.z = -.1; g.add(sp); camDir.set(0, .1, 1) };

B.wave5 = g => { // 浪花腳印（每一步是一朵捲浪，跟企鵝腳印區分）
  view = 'trail'; camDir.set(.1, .9, 1); fitK = .72; const board = new THREE.Shape(); const W = 1.9, Hh = 1.2, rr = .08; board.moveTo(-W / 2 + rr, -Hh / 2); board.lineTo(W / 2 - rr, -Hh / 2); board.quadraticCurveTo(W / 2, -Hh / 2, W / 2, -Hh / 2 + rr); board.lineTo(W / 2, Hh / 2 - rr); board.quadraticCurveTo(W / 2, Hh / 2, W / 2 - rr, Hh / 2); board.lineTo(-W / 2 + rr, Hh / 2); board.quadraticCurveTo(-W / 2, Hh / 2, -W / 2, Hh / 2 - rr); board.lineTo(-W / 2, -Hh / 2 + rr); board.quadraticCurveTo(-W / 2, -Hh / 2, -W / 2 + rr, -Hh / 2);
  const bd = add(g, new THREE.ExtrudeGeometry(board, { depth: .08, bevelEnabled: true, bevelSize: .02, bevelThickness: .02 }), M('#F3E6CB', { roughness: .6 }), 0, -.08, 0); bd.rotation.x = -Math.PI / 2;
  const blue = M('#2A6FD0', { roughness: .2, clearcoat: 1 }), lb = M('#8CC4F2', { roughness: .2, clearcoat: 1 }), foam = M('#FFFFFF', { roughness: .3, clearcoat: .6 });
  const print = (x, z, rot, s) => { const o = new THREE.Group(); o.position.set(x, .02, z); o.rotation.y = rot; o.scale.setScalar(s); g.add(o);
    // 平放的捲浪圖案：外形是一個帶螺旋浪頭的浪，周圍白色描邊
    const S = new THREE.Shape(); S.moveTo(-.22, -.06); S.bezierCurveTo(-.2, .06, -.06, .18, .08, .18); S.bezierCurveTo(.2, .18, .25, .06, .18, .0); S.bezierCurveTo(.13, -.04, .07, .01, .1, .05); S.bezierCurveTo(.04, .04, .03, -.04, .1, -.06); S.lineTo(-.22, -.06);
    const rim = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .02, bevelEnabled: true, bevelSize: .025, bevelThickness: .01 }), foam); rim.rotation.x = -Math.PI / 2; o.add(rim);
    const w = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .035, bevelEnabled: true, bevelSize: .006, bevelThickness: .008, curveSegments: 24 }), blue); w.rotation.x = -Math.PI / 2; w.position.y = .01; o.add(w);
    for (let k = 0; k < 2; k++) { const pts = []; for (let q = 0; q <= 20; q++) { const t = q / 20; pts.push(new THREE.Vector3(-.18 + t * .24, .05, -(-.03 + k * .05 + Math.sin(t * Math.PI) * .06))) } o.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .01, 6), lb)) }
    const sp = []; for (let k = 0; k <= 50; k++) { const t = k / 50, a = t * Math.PI * 3, r = .07 * (1 - t * .85); sp.push(new THREE.Vector3(.14 + Math.cos(a + 1.5) * r, .05, -(.07 + Math.sin(a + 1.5) * r))) } o.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp), 100, .013, 6), foam));
    for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.TorusGeometry(.022, .009, 6, 14, Math.PI * 1.4), foam); c.rotation.x = -Math.PI / 2; c.position.set(-.05 + k * .055, .05, -(.19 - k * .01)); o.add(c) } };
  [[-.62, .2, .3], [-.12, -.25, -.2], [.25, .18, .5], [.45, -.28, -.1], [.78, .12, .35]].forEach(([x, z, r2]) => print(x, z, r2, 1.05)); };

B.wave6 = g => { const blue = M('#2A6FD0', { roughness: .2, clearcoat: 1 }), lb = M('#8CC4F2', { roughness: .2, clearcoat: 1 }), foam = M('#FFFFFF', { roughness: .3, clearcoat: .6 }); trail(g, i => { const o = new THREE.Group(); 
    // 平放的捲浪圖案：外形是一個帶螺旋浪頭的浪，周圍白色描邊
    const S = new THREE.Shape(); S.moveTo(-.22, -.06); S.bezierCurveTo(-.2, .06, -.06, .18, .08, .18); S.bezierCurveTo(.2, .18, .25, .06, .18, .0); S.bezierCurveTo(.13, -.04, .07, .01, .1, .05); S.bezierCurveTo(.04, .04, .03, -.04, .1, -.06); S.lineTo(-.22, -.06);
    const rim = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .02, bevelEnabled: true, bevelSize: .025, bevelThickness: .01 }), foam); rim.rotation.x = -Math.PI / 2; o.add(rim);
    const w = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .035, bevelEnabled: true, bevelSize: .006, bevelThickness: .008, curveSegments: 24 }), blue); w.rotation.x = -Math.PI / 2; w.position.y = .01; o.add(w);
    for (let k = 0; k < 2; k++) { const pts = []; for (let q = 0; q <= 20; q++) { const t = q / 20; pts.push(new THREE.Vector3(-.18 + t * .24, .05, -(-.03 + k * .05 + Math.sin(t * Math.PI) * .06))) } o.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .01, 6), lb)) }
    const sp = []; for (let k = 0; k <= 50; k++) { const t = k / 50, a = t * Math.PI * 3, r = .07 * (1 - t * .85); sp.push(new THREE.Vector3(.14 + Math.cos(a + 1.5) * r, .05, -(.07 + Math.sin(a + 1.5) * r))) } o.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp), 100, .013, 6), foam));
    for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.TorusGeometry(.022, .009, 6, 14, Math.PI * 1.4), foam); c.rotation.x = -Math.PI / 2; c.position.set(-.05 + k * .055, .05, -(.19 - k * .01)); o.add(c)  } o.scale.setScalar(1.05); return o }) };
B.penguin5 = g => { const blue = M('#2350B5', { roughness: .25, clearcoat: 1 }), rim = M('#FFFFFF', { roughness: .4 }); trail(g, i => { const t = toeprint(blue, rim); t.scale.multiplyScalar(1.3); return t }) };
B.hummingbird3 = g => { B.hummingbird2(g); const sp = M('#FFE27A', { emissive: '#FFD45A', emissiveIntensity: 1 }); const box = new THREE.Box3().setFromObject(g); const c = box.getCenter(new THREE.Vector3()), sz = box.getSize(new THREE.Vector3());
  for (let i = 0; i < 9; i++) { const st = new THREE.Shape(); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, r = k % 2 ? .015 : .05; k ? st.lineTo(Math.cos(a) * r, Math.sin(a) * r) : st.moveTo(Math.cos(a) * r, Math.sin(a) * r) } const m = add(g, new THREE.ShapeGeometry(st), Object.assign(sp.clone(), { side: 2 }), c.x - sz.x * (.6 + i * .12), c.y + Math.sin(i * 1.3) * sz.y * .3, c.z + Math.cos(i * 1.7) * .05); m.scale.setScalar(1.6 - i * .12) } };
B.stetho3 = g => { // 醫生聽診器（真實款）
  const CH = M('#F4F6FA', { metalness: .85, roughness: .22 }), TB = M('#1F3F8F', { roughness: .35, clearcoat: .6 }), BK = M('#222831', { roughness: .5 });
  // 雙耳金屬管＋耳塞
  for (const s of [-1, 1]) { const C = new THREE.CatmullRomCurve3([[s * .05, 1.02, 0], [s * .2, 1.25, 0], [s * .26, 1.55, 0], [s * .2, 1.78, .04], [s * .14, 1.84, .06]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(C, 40, .018, 10), CH);
    const tip = add(g, new THREE.SphereGeometry(.045, 16, 12), BK, s * .13, 1.86, .07); tip.scale.set(1, .8, 1.2) }
  // 彈簧片
  add(g, new THREE.TorusGeometry(.17, .012, 8, 30, Math.PI), CH, 0, 1.3, 0).rotation.z = Math.PI;
  // Y 形接頭
  add(g, new THREE.CylinderGeometry(.035, .03, .12, 14), CH, 0, .98, 0);
  for (const s of [-1, 1]) add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[s * .05, 1.04, 0], [s * .02, .98, 0], [0, .92, 0]].map(p => new THREE.Vector3(...p))), 10, .028, 10), TB);
  // 長管：下垂繞一個彎到聽頭
  const C2 = new THREE.CatmullRomCurve3([[0, .92, 0], [0, .7, .02], [.08, .45, .05], [.3, .3, .05], [.48, .42, .03], [.5, .62, 0], [.42, .72, 0]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(C2, 80, .03, 12), TB);
  // 聽頭：銀色雙面（鈴面＋膜面），膜面放大 Logo
  const hd = new THREE.Group(); hd.position.set(.42, .82, .02); g.add(hd);
  add(hd, new THREE.CylinderGeometry(.03, .03, .12, 12), CH, 0, -.06, 0);
  add(hd, new THREE.CylinderGeometry(.2, .2, .09, 48), CH, 0, .06, 0).rotation.x = Math.PI / 2;
  add(hd, new THREE.TorusGeometry(.2, .02, 10, 48), CH, 0, .06, .045);
  add(hd, new THREE.CylinderGeometry(.11, .08, .1, 32), CH, 0, .06, -.08).rotation.x = Math.PI / 2;
  logoDisc(hd, 0, .06, .05, .17);
  camDir.set(.1, .1, 1) };
B.bouquet3 = g => { // 精緻捧花
  const wrapW = M('#FFFDF6', { roughness: .45, side: 2, sheen: .6 }), wrapN = Object.assign(ENAMEL('#2F4FA8'), { side: 2 });
  const w1 = add(g, new THREE.ConeGeometry(.42, 1.0, 40, 1, true), wrapN, 0, .55, 0); w1.rotation.x = Math.PI;
  const w2 = add(g, new THREE.ConeGeometry(.36, .95, 40, 1, true, -.9, 4.4), wrapW, 0, .58, .03); w2.rotation.x = Math.PI;
  add(g, new THREE.TorusGeometry(.42, .015, 8, 48), GOLD2, 0, 1.05, 0).rotation.x = Math.PI / 2;
  // 玫瑰（多層花瓣）
  const rose = (x, y, z, c, s) => { const f = new THREE.Group(); f.position.set(x, y, z); f.scale.setScalar(s); f.rotation.set(x * -.6 + .25, 0, -x * .9); g.add(f); const m = M(c, { roughness: .42, sheen: 1, sheenColor: '#FFFFFF', side: 2 });
    add(f, new THREE.SphereGeometry(.035, 14, 10), m, 0, .02, 0);
    for (let r = 0; r < 4; r++) { const n = 3 + r * 2, R = .045 + r * .03; for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 + r * .9; const pg = new THREE.SphereGeometry(R, 16, 10, 0, Math.PI * .62, 0, Math.PI * .45); const p = new THREE.Mesh(pg, m); p.rotation.y = a; const w = new THREE.Group(); w.add(p); w.rotation.y = 0; w.rotation.x = 0; p.rotation.z = 0; const holder = new THREE.Group(); holder.rotation.y = a; holder.add(p); p.rotation.set(0, 0, 0); p.position.set(0, -r * .012, 0); p.scale.set(1, 1.1 - r * .12, 1); const tilt = new THREE.Group(); tilt.add(holder); tilt.rotation.z = 0; holder.rotation.x = .15 + r * .32; f.add(tilt); tilt.rotation.y = a } } };
  const P = [[0, 1.2, 0, '#E8435E', 1.25], [-.2, 1.14, .1, '#FFC2D0', 1.1], [.2, 1.13, .08, '#FFFFFF', 1.1], [-.12, 1.12, -.18, '#F7A0B5', 1.05], [.14, 1.12, -.17, '#E8435E', 1.05], [.0, 1.1, .22, '#FFD6A5', 1], [-.27, 1.05, -.02, '#FFFFFF', .9], [.28, 1.05, -.02, '#FFC2D0', .9]];
  for (const [x, y, z, c, s] of P) rose(x, y, z, c, s);
  // 滿天星
  for (let i = 0; i < 40; i++) { const a = i * 2.39, r = .2 + (i % 5) * .05; add(g, new THREE.SphereGeometry(.014, 8, 6), M('#FFFFFF', { roughness: .4 }), Math.cos(a) * r, 1.1 + (i % 4) * .045, Math.sin(a) * r) }
  // 尤加利葉
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; for (let k = 0; k < 3; k++) { const l = add(g, new THREE.SphereGeometry(.045, 12, 8), M('#7FA88A', { roughness: .5 }), Math.cos(a) * (.34 + k * .04), 1.0 + k * .04, Math.sin(a) * (.34 + k * .04)); l.scale.set(1, .25, 1) } }
  // 金色緞帶蝴蝶結＋Logo 吊牌
  for (const s of [-1, 1]) { const lp = add(g, new THREE.TorusGeometry(.09, .03, 10, 24), GOLD2, s * .1, .42, .2); lp.scale.set(1.3, .8, .5); lp.rotation.z = s * .4; const tl = add(g, new THREE.BoxGeometry(.06, .34, .012), GOLD2, s * .07, .22, .21); tl.rotation.z = s * .25 }
  add(g, new THREE.SphereGeometry(.045, 14, 10), GOLD2, 0, .42, .22);
  logoDisc(g, 0, .2, .25, .12);
  camDir.set(.1, .55, 1) };
B.cocoa5 = g => { B.cocoa4(g);
  for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2; add(g, new THREE.SphereGeometry(.016, 8, 6), PEARL, Math.cos(a) * .54, .935, Math.sin(a) * .54) }
  const ms = [M('#FFFFFF', { roughness: .6, sheen: .5 }), M('#FFC8D8', { roughness: .6, sheen: .5 })];
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + .3; const m = add(g, new THREE.BoxGeometry(.1, .08, .1), ms[i % 2], Math.cos(a) * .4, 1.04, Math.sin(a) * .4); m.rotation.set(i, i * 2, i * .5) }
  for (let i = 0; i < 40; i++) { const t = i / 40, a = t * Math.PI * 9, r = .32 * (1 - t * .8); add(g, new THREE.SphereGeometry(.008, 6, 4), M('#7A4A2A'), Math.cos(a) * r, 1.06 + t * .4, Math.sin(a) * r) }
  { const c = add(g, new THREE.CylinderGeometry(.03, .03, .55, 12), M('#9A5A30', { roughness: .7 }), -.3, 1.15, -.1); c.rotation.z = .5; for (let k = 0; k < 4; k++) add(g, new THREE.TorusGeometry(.03, .004, 6, 14), M('#7A4020'), -.3 - Math.sin(.5) * (-.2 + k * .13), 1.15 + Math.cos(.5) * (-.2 + k * .13), -.1).rotation.set(Math.PI / 2, 0, .5) }
  { const S = new THREE.Shape(); S.moveTo(0, -.07); S.bezierCurveTo(.02, -.04, .1, -.01, .09, .04); S.bezierCurveTo(.08, .09, .02, .09, 0, .05); S.bezierCurveTo(-.02, .09, -.08, .09, -.09, .04); S.bezierCurveTo(-.1, -.01, -.02, -.04, 0, -.07); const h = add(g, new THREE.ExtrudeGeometry(S, { depth: .03, bevelEnabled: true, bevelSize: .015, bevelThickness: .015 }), M('#5A2E1A', { roughness: .25, clearcoat: 1 }), .1, 1.5, .05); h.rotation.set(-.3, .3, -.2) }
  add(g, new THREE.CylinderGeometry(.78, .72, .05, 64), GOLD2, 0, -.03, 0); add(g, new THREE.CylinderGeometry(.7, .7, .052, 64), M('#FFFDF8', { roughness: .12, clearcoat: 1 }), 0, -.025, 0);
  for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; add(g, new THREE.SphereGeometry(.018, 8, 6), PEARL, Math.cos(a) * .76, 0, Math.sin(a) * .76) }
};
B.ramune5 = g => { B.ramune4(g);
  add(g, new THREE.TorusGeometry(.2, .02, 10, 40), GOLD2, 0, .86, 0).rotation.x = Math.PI / 2;
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; add(g, new THREE.SphereGeometry(.014, 8, 6), PEARL, Math.cos(a) * .2, .89, Math.sin(a) * .2) }
  add(g, new THREE.TorusGeometry(.31, .015, 8, 48), GOLD2, 0, .62, 0).rotation.x = Math.PI / 2; add(g, new THREE.TorusGeometry(.31, .015, 8, 48), GOLD2, 0, .18, 0).rotation.x = Math.PI / 2;
  { const st = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + Math.PI / 2, r = k % 2 ? .035 : .08; const x = Math.cos(a) * r, y = Math.sin(a) * r; k ? st.lineTo(x, y) : st.moveTo(x, y) } const s = add(g, new THREE.ExtrudeGeometry(st, { depth: .02, bevelEnabled: true, bevelSize: .01, bevelThickness: .01 }), GOLD2, 0, 1.67, 0); s.rotation.x = -Math.PI / 2 }
};
B.couplet6 = g => { B.couplet5(g); const r = g.rotation.clone(); g.rotation.set(0, 0, 0);
  // 金色雲紋邊框（立體）
  const cloud = (x, y, s) => { const o = new THREE.Group(); o.position.set(x, y, .025); o.scale.setScalar(s); g.add(o); for (const [cx, cy, rr] of [[-.04, 0, .035], [0, .02, .045], [.045, 0, .035]]) add(o, new THREE.TorusGeometry(rr, .008, 6, 18, Math.PI * 1.5), GOLD2, cx, cy, 0).rotation.z = Math.PI * .25 };
  for (let i = 0; i < 6; i++) { cloud(-.38, -1.0 + i * .4, .9); cloud(.38, -1.0 + i * .4, .9) }
  for (const y of [1.12, -1.12]) for (let i = 0; i < 9; i++) add(g, new THREE.SphereGeometry(.014, 8, 6), PEARL, -.24 + i * .06, y, .025);
  // 頂部吉祥結＋金鈴
  const kn = new THREE.Group(); kn.position.set(0, 1.5, .03); g.add(kn); const red = M('#C8202A', { roughness: .45 });
  for (let k = 0; k < 4; k++) { const l = add(kn, new THREE.TorusGeometry(.06, .016, 8, 20), red, Math.cos(k * Math.PI / 2) * .07, Math.sin(k * Math.PI / 2) * .07, 0) } add(kn, new THREE.SphereGeometry(.035, 12, 10), GOLD2);
  for (const s of [-1, 1]) { add(g, new THREE.SphereGeometry(.045, 14, 10), GOLD2, s * .3, 1.35, .04); add(g, new THREE.CylinderGeometry(.004, .004, .1, 4), GOLD2, s * .3, 1.42, .04) }
  g.rotation.copy(r) };
B.moneytree6 = g => { B.moneytree5(g);
  // 紅繩吊金元寶與金幣串
  const red = M('#C8202A', { roughness: .45 });
  for (const [x, z, y] of [[-.45, .2, 1.2], [.48, .15, 1.15], [.1, .45, 1.05], [-.2, .42, 1.3], [.35, .35, 1.45]]) { add(g, new THREE.CylinderGeometry(.006, .006, .18, 4), red, x, y - .09, z); const ing = new THREE.Group(); ing.position.set(x, y - .22, z); g.add(ing); add(ing, new THREE.SphereGeometry(.06, 20, 12), GOLD2).scale.set(1.5, .55, .9); add(ing, new THREE.SphereGeometry(.035, 14, 10), GOLD2, 0, .03, 0); add(g, new THREE.SphereGeometry(.02, 8, 6), red, x, y - .3, z) }
  // 金色葉尖點綴
  for (let i = 0; i < 30; i++) { const y = 1 - 2 * (i + .5) / 30, r = Math.sqrt(1 - y * y), th = i * 2.4 + .5; if (y < -.4) continue; add(g, new THREE.SphereGeometry(.03, 10, 8), GOLD2, Math.cos(th) * r * .6, 1.35 + y * .42, Math.sin(th) * r * .5) }
  // 底座金盤
  add(g, new THREE.CylinderGeometry(.6, .62, .05, 64), GOLD2, 0, -.025, 0); for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; add(g, new THREE.SphereGeometry(.016, 8, 6), PEARL, Math.cos(a) * .61, 0, Math.sin(a) * .61) } };
const bowAt = (g, x, y, z, s, col = '#C8202A') => { const o = new THREE.Group(); o.position.set(x, y, z); o.scale.setScalar(s); g.add(o); const m = M(col, { roughness: .35, sheen: 1, clearcoat: .5 });
  for (const sd of [-1, 1]) { const lp = add(o, new THREE.TorusGeometry(.08, .028, 10, 24), m, sd * .085, 0, 0); lp.scale.set(1.3, .8, .55); lp.rotation.z = sd * .35; const tl = add(o, new THREE.BoxGeometry(.05, .2, .015), m, sd * .05, -.12, 0); tl.rotation.z = sd * .3 } add(o, new THREE.SphereGeometry(.04, 14, 10), GOLD2); return o };
B.candycane6 = g => { B.candycane5(g);
  for (const [x, y] of [[-.07, .98], [.07, .98]]) { add(g, new THREE.SphereGeometry(.05, 16, 12), GOLD2, x, y, .14); add(g, new THREE.TorusGeometry(.05, .008, 6, 16), GOLD2, x, y - .01, .14).rotation.x = Math.PI / 2; add(g, new THREE.SphereGeometry(.012, 8, 6), M('#7A4A10'), x, y - .045, .14) }
  const hl = M('#1F7A3A', { roughness: .3, clearcoat: .8 }); for (const sd of [-1, 1]) { const S = new THREE.Shape(); S.moveTo(0, 0); S.bezierCurveTo(.04, .03, .03, .06, .06, .08); S.bezierCurveTo(.08, .12, .05, .16, .02, .2); S.bezierCurveTo(-.02, .16, -.05, .12, -.03, .08); S.bezierCurveTo(-.02, .05, -.04, .03, 0, 0); const l = add(g, new THREE.ExtrudeGeometry(S, { depth: .01, bevelEnabled: true, bevelSize: .006, bevelThickness: .004 }), hl, sd * .05, 1.2, .1); l.rotation.z = -sd * 1.1 }
  for (let i = 0; i < 3; i++) add(g, new THREE.SphereGeometry(.025, 12, 10), M('#D7262E', { roughness: .15, clearcoat: 1 }), -.02 + i * .025, 1.27, .13);
  for (let i = 0; i < 24; i++) { const t = i / 24; add(g, new THREE.SphereGeometry(.008, 6, 4), M('#FFFFFF', { emissive: '#FFFFFF', emissiveIntensity: .4 }), Math.sin(i * 7) * .12, .1 + t * 1.2, .11 + Math.cos(i * 5) * .02) } };
B.pomelo6 = g => { B.pomelo5(g);
  bowAt(g, 0, 1.08, .08, .9, '#C8202A');
  for (let i = 0; i < 3; i++) { const S = new THREE.Shape(); S.moveTo(0, 0); S.bezierCurveTo(.08, .04, .16, .1, .26, .02); S.bezierCurveTo(.16, -.06, .08, -.04, 0, 0); const l = add(g, new THREE.ExtrudeGeometry(S, { depth: .008, bevelEnabled: true, bevelSize: .006, bevelThickness: .004 }), M('#2F7A32', { roughness: .3, clearcoat: .8, side: 2 }), 0, 1.16, 0); l.rotation.set(.3, i * 2.1 + .5, .5); for (let k = 0; k < 4; k++) { const v = add(l, new THREE.BoxGeometry(.04, .004, .004), M('#7ABF5A'), .05 + k * .05, .005, .012); v.rotation.z = .3 } }
  for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; add(g, new THREE.SphereGeometry(.012, 8, 6), PEARL, Math.cos(a) * .225, .55 + Math.sin(a) * .225, .48) }
  add(g, new THREE.CylinderGeometry(.62, .64, .05, 64), GOLD2, 0, -.025, 0); for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; add(g, new THREE.SphereGeometry(.016, 8, 6), PEARL, Math.cos(a) * .63, 0, Math.sin(a) * .63) } };
B.scale3 = g => { B.scale2(g); const bb = new THREE.Box3().setFromObject(g), c = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3());
  for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2; add(g, new THREE.SphereGeometry(.014, 8, 6), PEARL, c.x + Math.cos(a) * sz.x * .24, bb.min.y + .1, c.z + Math.sin(a) * sz.x * .24) }
 };
const bigMesh = (g, type) => { let best = null, bv = 0; g.updateMatrixWorld(true); g.traverse(o => { if (o.isMesh && o.geometry.type === type) { const p = o.geometry.parameters; const v = type === 'SphereGeometry' ? p.radius * Math.max(o.scale.x, o.scale.y) : p.width * p.height * p.depth; if (v > bv) { bv = v; best = o } } }); return best };
B.globe3 = g => { B.globe2(g); const s = bigMesh(g, 'SphereGeometry'); if (!s) return; const R = s.geometry.parameters.radius * s.scale.x; const c = s.getWorldPosition(new THREE.Vector3()); const gr = new THREE.Group(); gr.position.copy(c); gr.rotation.z = .41; g.add(gr);
  for (let i = 0; i < 4; i++) { const t = add(gr, new THREE.TorusGeometry(R * 1.003, R * .008, 6, 64), GOLD2); t.rotation.y = i * Math.PI / 4 }
  for (const y of [-.5, 0, .5]) { const rr = Math.sqrt(1 - y * y) * R * 1.003; const t = add(gr, new THREE.TorusGeometry(rr, R * .008, 6, 64), GOLD2, 0, y * R, 0); t.rotation.x = Math.PI / 2 }
  add(gr, new THREE.SphereGeometry(R * .06, 12, 10), RUBY, 0, R * 1.02, 0); add(gr, new THREE.SphereGeometry(R * .06, 12, 10), SAPH, 0, -R * 1.02, 0) };
B.briefcase3 = g => { B.briefcase2(g); const b = bigMesh(g, 'BoxGeometry'); if (!b) return; const p = b.geometry.parameters, W = p.width * b.scale.x, H = p.height * b.scale.y, D = p.depth * b.scale.z, c = b.position;
  for (const sx of [-1, 1]) { gem(g, sx > 0 ? SAPH : RUBY, c.x + sx * W * .3, c.y + H * .36, c.z + D / 2 + .05, W * .025, 'round') } };
B.potion3 = g => { B.potion2(g); const s = bigMesh(g, 'SphereGeometry'); if (!s) return; const R = s.geometry.parameters.radius * Math.max(s.scale.x, s.scale.y); const c = s.getWorldPosition(new THREE.Vector3());
  const bm = new THREE.MeshPhysicalMaterial({ color: '#FFFFFF', roughness: 0, transmission: .6, transparent: true, opacity: .85, clearcoat: 1 });
  for (let i = 0; i < 18; i++) { const a = i * 2.39, r = R * (.2 + (i % 4) * .15), y = -R * .4 + (i * .37 % 1) * R * .7; add(g, new THREE.SphereGeometry(R * (.04 + (i % 3) * .025), 10, 8), bm, c.x + Math.cos(a) * r, c.y + y, c.z + Math.sin(a) * r) }
  for (let i = 0; i < 12; i++) { const a = i * .9; add(g, new THREE.OctahedronGeometry(R * .05), M('#FFF6C0', { emissive: '#FFE27A', emissiveIntensity: .9 }), c.x + Math.cos(a) * R * 1.35, c.y + R * .3 + Math.sin(i * 1.7) * R * .5, c.z + Math.sin(a) * R * .5) }
  add(g, new THREE.TorusGeometry(R * 1.01, R * .025, 8, 48), GOLD2, c.x, c.y, c.z).rotation.x = Math.PI / 2; for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; add(g, new THREE.SphereGeometry(R * .03, 8, 6), PEARL, c.x + Math.cos(a) * R * 1.04, c.y - R * .05, c.z + Math.sin(a) * R * 1.04) } };
B.globe4 = g => { // 真實桌上型地球儀：23.5 度傾斜、半圓子午環、金色立柱底座
  const LAND = [[[-168,65],[-140,70],[-95,72],[-75,62],[-60,50],[-70,43],[-80,30],[-82,25],[-97,26],[-105,20],[-92,16],[-83,9],[-79,8],[-88,14],[-105,21],[-117,32],[-125,48],[-135,58],[-150,60],[-165,60]],
    [[-80,10],[-60,8],[-50,0],[-35,-6],[-40,-22],[-48,-28],[-58,-38],[-66,-46],[-70,-55],[-75,-45],[-72,-30],[-71,-15],[-78,-8],[-81,-4]],
    [[-10,36],[-9,43],[-2,48],[3,51],[8,55],[12,57],[20,60],[25,70],[45,68],[60,70],[80,73],[100,77],[120,73],[140,72],[160,70],[180,68],[178,63],[160,60],[155,55],[142,50],[135,45],[130,42],[122,38],[121,31],[118,24],[110,20],[108,12],[104,9],[100,13],[98,17],[92,22],[88,22],[80,15],[78,8],[73,17],[68,24],[60,25],[57,26],[52,24],[56,18],[50,13],[44,13],[38,20],[34,28],[35,36],[28,41],[25,38],[20,40],[15,38],[12,44],[8,44],[3,43]],
    [[-17,15],[-17,21],[-10,30],[-5,35],[10,37],[20,32],[32,31],[34,28],[39,16],[43,12],[51,11],[45,2],[40,-5],[40,-15],[35,-25],[28,-33],[20,-35],[15,-28],[12,-18],[13,-6],[9,4],[-3,5],[-8,5],[-13,8]],
    [[114,-22],[122,-18],[130,-12],[137,-12],[142,-11],[145,-15],[153,-27],[150,-37],[146,-39],[140,-38],[135,-35],[128,-32],[115,-34]],
    [[-50,60],[-42,60],[-20,70],[-18,77],[-25,82],[-45,83],[-60,82],[-70,77],[-55,70]],
    [[44,-12],[50,-15],[49,-25],[44,-24]], [[130,31],[133,34],[140,36],[142,41],[141,45],[139,39],[135,34],[130,33]], [[-6,50],[0,51],[1,53],[-3,58],[-6,56],[-5,52]], [[96,5],[106,-6],[115,-8],[118,-3],[109,2],[100,2]], [[166,-46],[174,-41],[178,-38],[172,-34],[170,-44]]];
  const T = canvasTex(2048, 1024, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3C70B8'); gr.addColorStop(.5, '#2F64B0'); gr.addColorStop(1, '#3C70B8'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    const X = lo => (lo + 180) / 360 * w, Y = la => (90 - la) / 180 * h;
    c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 2; for (let lo = -180; lo <= 180; lo += 30) { c.beginPath(); c.moveTo(X(lo), 0); c.lineTo(X(lo), h); c.stroke() } for (let la = -60; la <= 60; la += 30) { c.beginPath(); c.moveTo(0, Y(la)); c.lineTo(w, Y(la)); c.stroke() }
    c.strokeStyle = 'rgba(242,193,78,.8)'; c.lineWidth = 4; c.setLineDash([16, 10]); c.beginPath(); c.moveTo(0, Y(0)); c.lineTo(w, Y(0)); c.stroke(); for (const la of [23.5, -23.5]) { c.beginPath(); c.moveTo(0, Y(la)); c.lineTo(w, Y(la)); c.stroke() } c.setLineDash([]);
    for (const poly of LAND) { c.beginPath(); poly.forEach(([lo, la], i) => i ? c.lineTo(X(lo), Y(la)) : c.moveTo(X(lo), Y(la))); c.closePath(); c.fillStyle = '#EBDDB0'; c.fill(); c.strokeStyle = '#C99A44'; c.lineWidth = 4; c.stroke() }
    c.fillStyle = '#F4F1EA'; c.fillRect(0, Y(-68), w, h - Y(-68)); c.fillRect(0, 0, w, Y(84));
    c.fillStyle = '#EBDDB0'; c.beginPath(); c.ellipse(X(121), Y(23.7), 5, 9, 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.55)'; c.font = 'italic 36px WYRound,serif'; c.textAlign = 'center'; c.fillText('PACIFIC OCEAN', X(-150), Y(5)); c.fillText('ATLANTIC OCEAN', X(-35), Y(25)); c.fillText('INDIAN OCEAN', X(78), Y(-22)) });
  const R = .55, tilt = THREE.MathUtils.degToRad(23.5), C = new THREE.Vector3(0, 1.0, 0);
  const axis = new THREE.Group(); axis.position.copy(C); axis.rotation.z = -tilt; g.add(axis);
  const ball = add(axis, new THREE.SphereGeometry(R, 96, 64), M('#fff', { map: T, roughness: .3, clearcoat: 1, clearcoatRoughness: .1 }));
  // 台北、紐約金星
  const star = (lo, la) => { const st = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + Math.PI / 2, r = k % 2 ? .018 : .045; const x = Math.cos(a) * r, y = Math.sin(a) * r; k ? st.lineTo(x, y) : st.moveTo(x, y) } const m = new THREE.Mesh(new THREE.ExtrudeGeometry(st, { depth: .01, bevelEnabled: true, bevelSize: .006, bevelThickness: .006 }), M('#FFD873', { metalness: .5, roughness: .2, emissive: '#C8901A', emissiveIntensity: .4 }));
    const phi = THREE.MathUtils.degToRad(90 - la), th = THREE.MathUtils.degToRad(lo + 180); const p = new THREE.Vector3(-R * 1.01 * Math.sin(phi) * Math.cos(th), R * 1.01 * Math.cos(phi), R * 1.01 * Math.sin(phi) * Math.sin(th)); m.position.copy(p); m.lookAt(p.clone().multiplyScalar(2)); ball.add(m) };
  star(121.5, 25); star(-74, 40.7);
  ball.rotation.y = 2.3;
  // 半圓子午環（刻度）＋極軸
  const ring = new THREE.Group(); axis.add(ring); ring.rotation.y = -.75;
  add(ring, new THREE.TorusGeometry(R + .06, .022, 12, 96, Math.PI), GOLD2).rotation.z = -Math.PI / 2;
  add(ring, new THREE.TorusGeometry(R + .085, .008, 8, 96, Math.PI), GOLD2).rotation.z = -Math.PI / 2;
  for (let i = 0; i <= 36; i++) { const a = -Math.PI / 2 + i / 36 * Math.PI; const tk = add(ring, new THREE.BoxGeometry(.004, i % 3 ? .02 : .035, .03), M('#7A5A10'), Math.cos(a) * (R + .06), Math.sin(a) * (R + .06), 0); tk.rotation.z = a }
  for (const s of [-1, 1]) { add(axis, new THREE.CylinderGeometry(.012, .012, .1, 10), GOLD2, 0, s * (R + .03), 0); add(axis, new THREE.SphereGeometry(.03, 14, 10), GOLD2, 0, s * (R + .08), 0) }
  // 連接臂＋立柱＋底座
  const bottom = new THREE.Vector3(0, -(R + .06), 0).applyAxisAngle(new THREE.Vector3(0, 0, 1), -tilt).add(C);
  add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([bottom, new THREE.Vector3(bottom.x * .5, .36, 0), new THREE.Vector3(0, .3, 0)]), 20, .025, 10), GOLD2);
  add(g, new THREE.LatheGeometry([[0, 0], [.08, .02], [.06, .08], [.045, .16], [.07, .2], [.04, .26], [.035, .3], [0, .3]].map(p => new THREE.Vector2(...p)), 48), GOLD2, 0, .0, 0);
  add(g, new THREE.CylinderGeometry(.42, .46, .07, 64), ENAMEL('#1F3F8F'), 0, -.03, 0);
  for (const [y, r] of [[.005, .425], [-.065, .465]]) add(g, new THREE.TorusGeometry(r, .016, 10, 64), GOLD2, 0, y, 0).rotation.x = Math.PI / 2;
  for (let i = 0; i < 44; i++) { const a = i / 44 * Math.PI * 2; add(g, new THREE.SphereGeometry(.013, 8, 6), PEARL, Math.cos(a) * .44, -.03, Math.sin(a) * .44) }
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4; add(g, new THREE.SphereGeometry(.05, 14, 10), GOLD2, Math.cos(a) * .38, -.08, Math.sin(a) * .38) }
  logoDisc(g, 0, -.03, .465, .09, 0, 0);
  camDir.set(.25, .2, 1) };
B.sachet6 = g => { B.sachet5(g); g.updateMatrixWorld(true); const pouch = bigMesh(g, 'SphereGeometry'); const pb = new THREE.Box3().setFromObject(pouch); const pc = pb.getCenter(new THREE.Vector3());
  g.traverse(o => { if (o.isMesh && o !== pouch) { const b = new THREE.Box3().setFromObject(o); if (b.max.y < pb.min.y + .12 && b.min.y < pb.min.y) o.visible = false } });
  const bb = new THREE.Box3(pb.min.clone(), pb.max.clone()); bb.min.x = pc.x; const sz = pb.getSize(new THREE.Vector3()); const u = sz.x * 1.25;
  const jade = M('#3FA36A', { roughness: .15, clearcoat: 1 }), red = M('#C8202A', { roughness: .4 });
  const top = (() => { const pa = pouch.geometry.attributes.position, v = new THREE.Vector3(); let low = null; for (let k = 0; k < pa.count; k++) { v.fromBufferAttribute(pa, k).applyMatrix4(pouch.matrixWorld); if (!low || v.y < low.y) low = v.clone() } const cx = (pb.min.x + pb.max.x) / 2, cz = (pb.min.z + pb.max.z) / 2; return new THREE.Vector3(cx - u * .1, low.y + u * .02, cz) })();
  add(g, new THREE.SphereGeometry(u * .04, 14, 10), GOLD2, top.x, top.y - u * .03, 0);
  for (const a of [-.45, 0, .45]) { const dir = new THREE.Vector3(Math.sin(a), -Math.cos(a), 0); const L = u * (a ? .15 : .18); const p0 = top.clone().add(new THREE.Vector3(0, -u * .05, 0)); const p1 = p0.clone().add(dir.clone().multiplyScalar(L));
    add(g, new THREE.TubeGeometry(new THREE.LineCurve3(p0, p1), 4, u * .006, 6), red);
    for (let k = 1; k <= 2; k++) { const q = p0.clone().add(dir.clone().multiplyScalar(L * k / 3)); add(g, new THREE.SphereGeometry(u * (k === 1 ? .022 : .028), 12, 10), k === 1 ? PEARL : jade, q.x, q.y, q.z) }
    for (let k = 0; k < 8; k++) { const b2 = k / 8 * Math.PI * 2; const t = add(g, new THREE.CylinderGeometry(u * .005, u * .003, u * .1, 4), red, p1.x + Math.cos(b2) * u * .012, p1.y - u * .05, p1.z + Math.sin(b2) * u * .012); t.rotation.z = a * .6 }
    add(g, new THREE.SphereGeometry(u * .018, 10, 8), GOLD2, p1.x, p1.y, p1.z) } };
B.turtle5 = g => { B.turtle4(g); { const bd = g.children.find(o => o.isGroup && Math.abs(o.position.y - .53) < .01 && Math.abs(o.position.z - .2) < .01); if (bd) { bd.position.set(0, .74, .26); bd.rotation.x = -.45; add(g, new THREE.CylinderGeometry(.025, .04, .22, 12), GOLD2, 0, .6, .2).rotation.x = -.3; add(g, new THREE.SphereGeometry(.045, 14, 10), GOLD2, 0, .5, .17) } } const s = bigMesh(g, 'SphereGeometry'); if (!s) return; const c = s.getWorldPosition(new THREE.Vector3()); const p = s.geometry.parameters; const rx = p.radius * s.scale.x, ry = p.radius * s.scale.y, rz = p.radius * s.scale.z;
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; add(g, new THREE.SphereGeometry(rx * .05, 10, 8), PEARL, c.x + Math.cos(a) * rx * 1.02, c.y + ry * .12, c.z + Math.sin(a) * rz * 1.0) }
  const gm = [RUBY, SAPH, EMER]; for (let i = 0; i < 3; i++) { const a = -.8 + i * .8; const x = c.x + Math.cos(a) * rx * .78, z = c.z + Math.sin(a) * rz * .78; const y = c.y + ry * Math.sqrt(Math.max(0, 1 - .78 * .78)) + .01; gem(g, gm[i], x, y, z, rx * .12, 'round') } };
const shaftDeco = (g, ys, r = .045) => { const gm = [RUBY, SAPH, EMER]; ys.forEach((y, i) => { add(g, new THREE.TorusGeometry(r, r * .25, 10, 32), GOLD2, 0, y, 0).rotation.x = Math.PI / 2; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; add(g, new THREE.SphereGeometry(r * .18, 8, 6), PEARL, Math.cos(a) * r * 1.1, y + r * .35, Math.sin(a) * r * 1.1) } gem(g, gm[i % 3], 0, y - r * .5, r * 1.05, r * .35, 'round') }) };
const ribbons = (g, x, y, z, cols, len = .5) => { cols.forEach((c, i) => { const pts = []; for (let k = 0; k <= 12; k++) { const t = k / 12; pts.push(new THREE.Vector3(x + Math.sin(t * 6 + i) * .09 + (i - 1) * .07, y - t * len, z + Math.cos(t * 5 + i) * .04)) } const C = new THREE.CatmullRomCurve3(pts); const geo = new THREE.TubeGeometry(C, 40, .03, 8); const m = add(g, geo, M(c, { roughness: .35, sheen: 1, clearcoat: .5 })); m.scale.set(1, 1, .45) }) };
B.scepter3 = g => { B.scepter2(g); const bb = new THREE.Box3().setFromObject(g), h = bb.max.y - bb.min.y; shaftDeco(g, [bb.min.y + h * .2, bb.min.y + h * .45], .05); ribbons(g, 0, bb.min.y + h * .7, 0, ['#4FA8E8', '#FFFFFF', '#B8E2FF'], h * .3) };
B.wand3 = g => { B.wand2(g); const bb = new THREE.Box3().setFromObject(g), h = bb.max.y - bb.min.y; shaftDeco(g, [bb.min.y + h * .25, bb.min.y + h * .5], .04); ribbons(g, 0, bb.min.y + h * .72, 0, ['#F7A8C0', '#FFD45A', '#B89AE0'], h * .3);
  for (let i = 0; i < 14; i++) { const a = i * 2.4, r = .25 + (i % 3) * .06; add(g, new THREE.OctahedronGeometry(.02 + (i % 2) * .012), M('#FFF2B0', { emissive: '#FFD45A', emissiveIntensity: .9 }), Math.cos(a) * r, bb.max.y - h * .12 + Math.sin(i * 1.3) * .15, Math.sin(a) * r * .5) } };
B.pinwheel7 = g => { B.pinwheel6(g); const bb = new THREE.Box3().setFromObject(g), h = bb.max.y - bb.min.y; for (let i = 0; i < 9; i++) add(g, new THREE.SphereGeometry(.022, 10, 8), PEARL, 0, bb.min.y + .12 + i * h * .05, .035); ribbons(g, 0, bb.min.y + h * .66, .05, ['#E8435E', '#2F4FA8', '#F2C14E'], h * .28) };
B.quill3 = g => { B.quill2(g); const bb = new THREE.Box3().setFromObject(g); add(g, new THREE.CylinderGeometry(.16, .2, .22, 40), GOLD2, .3, bb.min.y + .11, 0); add(g, new THREE.CylinderGeometry(.15, .15, .04, 40), M('#1F2E5C', { roughness: .1, clearcoat: 1 }), .3, bb.min.y + .23, 0); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; add(g, new THREE.SphereGeometry(.014, 8, 6), PEARL, .3 + Math.cos(a) * .18, bb.min.y + .12, Math.sin(a) * .18) } logoDisc(g, .3, bb.min.y + .11, .2, .07) };
B.telescope3 = g => { B.telescope2(g); g.updateMatrixWorld(true); g.traverse(o => { if (o.isMesh && o.material === PEARL && o.geometry.type === 'SphereGeometry') { const v = o.getWorldPosition(new THREE.Vector3()); if (v.y < .15) o.visible = false } }); const bb = new THREE.Box3().setFromObject(g); g.traverse(o => { if (o.isMesh && o.geometry.type === 'CylinderGeometry') { const p = o.geometry.parameters; if (p.height > .3 && p.radiusTop > .05) { o.updateMatrixWorld(); for (const f of [.15, .85]) { const r = new THREE.Mesh(new THREE.TorusGeometry(p.radiusTop * 1.06, p.radiusTop * .12, 8, 32), GOLD2); r.position.set(0, (f - .5) * p.height, 0); r.rotation.x = Math.PI / 2; o.add(r); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; const pr = new THREE.Mesh(new THREE.SphereGeometry(p.radiusTop * .1, 8, 6), PEARL); pr.position.set(Math.cos(a) * p.radiusTop * 1.12, (f - .5) * p.height, Math.sin(a) * p.radiusTop * 1.12); o.add(pr) } } } } }); };
B.moneytree5 = g => { // 搖錢樹（精緻版）
  const pot = add(g, new THREE.LatheGeometry([[0, 0], [.34, 0], [.38, .04], [.44, .36], [.48, .4], [.48, .44], [0, .44]].map(p => new THREE.Vector2(...p)), 64), M('#C2202A', { roughness: .2, clearcoat: 1 }));
  for (const y of [.04, .4, .44]) add(g, new THREE.TorusGeometry(y > .4 ? .48 : y > .1 ? .46 : .37, .025, 10, 64), GOLD2, 0, y, 0).rotation.x = Math.PI / 2;
  const ft = canvasTex(512, 192, (c, w, h) => { c.fillStyle = '#C2202A'; c.fillRect(0, 0, w, h); c.fillStyle = '#F6CE6B'; c.font = 'bold 120px WYRound,"Noto Serif CJK TC", serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Good Fortune', w / 2, h / 2 + 6) });
  add(g, new THREE.CylinderGeometry(.43, .385, .24, 64, 1, true, -.75, 1.5), M('#fff', { map: ft, roughness: .25, clearcoat: 1 }), 0, .2, 0);
  add(g, new THREE.CylinderGeometry(.44, .44, .02, 48), M('#5A3221', { roughness: .8 }), 0, .43, 0);
  for (let i = 0; i < 6; i++) { const a = i * 1.05; const ing = new THREE.Group(); ing.position.set(Math.cos(a) * .3, .47, Math.sin(a) * .3); ing.rotation.y = -a; g.add(ing); add(ing, new THREE.SphereGeometry(.07, 20, 12), GOLD2).scale.set(1.5, .5, .9); add(ing, new THREE.SphereGeometry(.04, 14, 10), GOLD2, 0, .03, 0) }
  const trunk = M('#7A4A2A', { roughness: .6 });
  const T = new THREE.CatmullRomCurve3([[0, .44, 0], [.05, .8, 0], [-.04, 1.1, 0], [0, 1.25, 0]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(T, 20, .07, 10), trunk);
  for (const [a, y] of [[.9, .9], [-1, 1.0], [.4, 1.15]]) { const B2 = new THREE.CatmullRomCurve3([[0, y, 0], [Math.sin(a) * .25, y + .15, .05], [Math.sin(a) * .42, y + .2, .05]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(B2, 12, .035, 8), trunk) }
  const leaf = M('#2E9A4E', { roughness: .35, clearcoat: .6 }); const lg = new THREE.SphereGeometry(.07, 12, 8);
  for (let i = 0; i < 90; i++) { const y = 1 - 2 * (i + .5) / 90, r = Math.sqrt(1 - y * y), th = i * 2.4; if (y < -.5) continue; const l = add(g, lg, leaf, Math.cos(th) * r * .55, 1.35 + y * .38, Math.sin(th) * r * .45); l.scale.set(1.4, .35, .7); l.lookAt(new THREE.Vector3(0, 1.35, 0)); }
  const coinT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#FFD45A'; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill(); c.strokeStyle = '#D9A030'; c.lineWidth = 12; c.stroke(); c.fillStyle = '#B8202A'; c.fillRect(100, 100, 56, 56); c.fillStyle = '#A06A10'; c.font = 'bold 46px WYRound,serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('福', 128, 52); c.fillText('財', 128, 206); c.fillText('有', 52, 128); c.fillText('法', 204, 128) });
  const cm = M('#fff', { map: coinT, metalness: .35, roughness: .25, clearcoat: 1, emissive: '#5A3A00', emissiveIntensity: .15 });
  for (let i = 0; i < 16; i++) { const th = -1.3 + (i % 8) * .37, row = Math.floor(i / 8); const x = Math.cos(th) * .58, z = Math.sin(th) * .25 + .38, yy = 1.12 + row * .38 + (i % 2) * .06;
    add(g, new THREE.CylinderGeometry(.005, .005, .16, 4), M('#D7262E'), x, yy + .08, z); const c = add(g, new THREE.CylinderGeometry(.13, .13, .03, 32), cm, x, yy - .05, z); c.rotation.set(Math.PI / 2, 0, 0); for (const s2 of [-1, 1]) add(g, new THREE.SphereGeometry(.012, 6, 4), M('#D7262E'), x, yy + .17, z + s2 * .01) }
  camDir.set(.2, .25, 1); };
B.couplet5 = g => { // 春聯捲軸（精緻版）
  const t = canvasTex(512, 2048, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#B0161F'); gr.addColorStop(.5, '#D52630'); gr.addColorStop(1, '#B0161F'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.globalAlpha = .18; c.fillStyle = '#FFD45A'; for (let y = 0; y < h; y += 80) for (let x = 0; x < w; x += 80) { c.beginPath(); c.arc(x + 40, y + 40, 18, 0, 7); c.fill() } c.globalAlpha = 1;
    c.strokeStyle = '#F2C14E'; c.lineWidth = 22; c.strokeRect(26, 26, w - 52, h - 52); c.lineWidth = 6; c.strokeRect(58, 58, w - 116, h - 116);
    for (const [x, y] of [[58, 58], [w - 58, 58], [58, h - 58], [w - 58, h - 58]]) { c.fillStyle = '#F2C14E'; c.beginPath(); c.arc(x, y, 26, 0, 7); c.fill() }
    c.fillStyle = '#FFD970'; c.strokeStyle = '#8A5A10'; c.lineWidth = 6; c.font = 'bold 300px WYRound,"Noto Serif CJK TC", serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; ['新', '春', '有', '法', '度'].forEach((ch, i) => { c.strokeText(ch, w / 2, 250 + i * 375); c.fillText(ch, w / 2, 250 + i * 375) }); });
  add(g, new THREE.PlaneGeometry(.66, 2.4, 1, 24), M('#fff', { map: t, roughness: .45, side: 2, clearcoat: .3 }), 0, 0, 0);
  for (const y of [1.24, -1.24]) { const rod = add(g, new THREE.CylinderGeometry(.06, .06, .82, 28), GOLD2, 0, y, .03); rod.rotation.z = Math.PI / 2; for (const s of [-1, 1]) { add(g, new THREE.SphereGeometry(.08, 20, 16), GOLD2, s * .45, y, .03); gem(g, RUBY, s * .53, y, .03, .03, 'round') } }
  const tas = M('#C8202A', { roughness: .5 });
  for (const s of [-1, 1]) { add(g, new THREE.CylinderGeometry(.005, .005, .14, 4), GOLD2, s * .45, -1.38, .03); add(g, new THREE.SphereGeometry(.05, 14, 10), GOLD2, s * .45, -1.46, .03); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; const tt = add(g, new THREE.CylinderGeometry(.008, .006, .3, 4), tas, s * .45 + Math.cos(a) * .025, -1.64, .03 + Math.sin(a) * .025); tt.rotation.set(Math.sin(a) * .12, 0, -Math.cos(a) * .12) } }
  add(g, new THREE.TorusGeometry(.07, .015, 8, 20), GOLD2, 0, 1.38, .03);
  g.rotation.set(0, -.3, .05); camDir.set(.15, .1, 1); };
B.lantern5 = g => { // 生肖燈籠（羊年，精緻版）
  { const A0 = new THREE.Vector3(-.02, 1.08, 0), B0 = new THREE.Vector3(.75, 2.1, 0); add(g, new THREE.TubeGeometry(new THREE.LineCurve3(A0, B0), 4, .024, 12), GOLD2); add(g, new THREE.SphereGeometry(.045, 12, 10), PEARL, B0.x, B0.y, 0); add(g, new THREE.TorusGeometry(.04, .012, 8, 16), GOLD2, A0.x, A0.y - .02, 0) }
  add(g, new THREE.CylinderGeometry(.008, .008, .3, 6), M('#C8202A'), 0, .92, 0);
  const wool = M('#FFF8EC', { roughness: .8, sheen: 1, sheenColor: '#FFFFFF', emissive: '#FFD6A0', emissiveIntensity: .28 });
  const body = new THREE.Group(); body.position.y = .4; g.add(body);
  add(body, new THREE.SphereGeometry(.4, 40, 30), wool).scale.set(1.1, .85, .9);
  for (let i = 0; i < 60; i++) { const y = 1 - 2 * (i + .5) / 60, rr = Math.sqrt(1 - y * y), th = i * 2.4; if (rr * Math.cos(th) > .7 && y > -.3) continue; add(body, new THREE.SphereGeometry(.12, 14, 10), wool, Math.cos(th) * rr * .43, y * .34, Math.sin(th) * rr * .36) }
  const face = M('#F6DCC0', { roughness: .55 }); const hd = new THREE.Group(); hd.position.set(.0, .06, .34); body.add(hd); add(hd, new THREE.SphereGeometry(.22, 32, 24), face).scale.set(1, .92, .85);
  for (let i = 0; i < 7; i++) add(hd, new THREE.SphereGeometry(.06, 12, 10), wool, (i - 3) * .05, .2 - Math.abs(i - 3) * .012, -.02);
  for (const s of [-1, 1]) { add(hd, new THREE.SphereGeometry(.035, 14, 10), M('#2A1712', { roughness: .05, clearcoat: 1 }), s * .08, .03, .17); add(hd, new THREE.SphereGeometry(.012, 8, 6), M('#fff', { emissive: '#fff', emissiveIntensity: .6 }), s * .08 + .012, .045, .2); add(hd, new THREE.SphereGeometry(.035, 10, 8), M('#F7A8B6', { roughness: .8 }), s * .13, -.05, .15).scale.set(1, .6, .4);
    const horn = []; for (let k = 0; k <= 30; k++) { const t = k / 30, a = t * Math.PI * 1.6; horn.push(new THREE.Vector3(s * (.17 + Math.cos(a) * .06 * (1 - t * .3)), .14 + Math.sin(a) * .06 * (1 - t * .3), -.04 + t * .06)) } add(hd, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(horn), 40, .028, 10), GOLD2);
    const ear = add(hd, new THREE.SphereGeometry(.07, 14, 10), face, s * .22, .02, -.03); ear.scale.set(1.5, .5, .7) }
  const sm = add(hd, new THREE.TorusGeometry(.03, .007, 6, 16, Math.PI), M('#5A3221'), 0, -.06, .19); sm.rotation.z = Math.PI;
  const bell = new THREE.Group(); bell.position.set(0, -.18, .3); body.add(bell); add(bell, new THREE.TorusGeometry(.12, .02, 8, 30), M('#C8202A', { roughness: .4 })).rotation.x = Math.PI / 2.4; add(bell, new THREE.SphereGeometry(.05, 16, 12), GOLD2, 0, -.04, .08);
  const tag = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#C8202A'; c.beginPath(); c.arc(128, 128, 120, 0, 7); c.fill(); c.strokeStyle = '#F2C14E'; c.lineWidth = 12; c.stroke(); c.fillStyle = '#F6CE6B'; c.font = 'bold 130px WYRound,serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('羊', 128, 136) });
  add(body, new THREE.CircleGeometry(.12, 32), M('#fff', { map: tag, roughness: .3 }), -.38, .0, .2).rotation.y = -.7;
  add(g, new THREE.CylinderGeometry(.1, .13, .07, 24), GOLD2, 0, .76, 0); add(g, new THREE.CylinderGeometry(.1, .13, .07, 24), GOLD2, 0, .05, 0);
  for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; const tt = add(g, new THREE.CylinderGeometry(.008, .006, .34, 4), M('#C8202A', { roughness: .5 }), Math.cos(a) * .05, -.16, Math.sin(a) * .05); tt.rotation.set(Math.sin(a) * .15, 0, -Math.cos(a) * .15) }
  camDir.set(.25, .15, 1); };
B.lantern6 = g => { // 生肖燈籠（羊年，精緻版）
  { const A0 = new THREE.Vector3(-.02, 1.08, 0), B0 = new THREE.Vector3(-.02, 1.38, 0); add(g, new THREE.TubeGeometry(new THREE.LineCurve3(A0, B0), 4, .01, 8), GOLD2); add(g, new THREE.SphereGeometry(.045, 12, 10), PEARL, B0.x, B0.y, 0); add(g, new THREE.TorusGeometry(.04, .012, 8, 16), GOLD2, A0.x, A0.y - .02, 0) }
  add(g, new THREE.CylinderGeometry(.008, .008, .3, 6), M('#C8202A'), 0, .92, 0);
  const wool = M('#FFF8EC', { roughness: .8, sheen: 1, sheenColor: '#FFFFFF', emissive: '#FFD6A0', emissiveIntensity: .28 });
  const body = new THREE.Group(); body.position.y = .4; g.add(body);
  add(body, new THREE.SphereGeometry(.4, 40, 30), wool).scale.set(1.1, .85, .9);
  for (let i = 0; i < 60; i++) { const y = 1 - 2 * (i + .5) / 60, rr = Math.sqrt(1 - y * y), th = i * 2.4; if (rr * Math.cos(th) > .7 && y > -.3) continue; add(body, new THREE.SphereGeometry(.12, 14, 10), wool, Math.cos(th) * rr * .43, y * .34, Math.sin(th) * rr * .36) }
  const face = M('#F6DCC0', { roughness: .55 }); const hd = new THREE.Group(); hd.position.set(.0, .06, .34); body.add(hd); add(hd, new THREE.SphereGeometry(.22, 32, 24), face).scale.set(1, .92, .85);
  for (let i = 0; i < 7; i++) add(hd, new THREE.SphereGeometry(.06, 12, 10), wool, (i - 3) * .05, .2 - Math.abs(i - 3) * .012, -.02);
  for (const s of [-1, 1]) { add(hd, new THREE.SphereGeometry(.035, 14, 10), M('#2A1712', { roughness: .05, clearcoat: 1 }), s * .08, .03, .17); add(hd, new THREE.SphereGeometry(.012, 8, 6), M('#fff', { emissive: '#fff', emissiveIntensity: .6 }), s * .08 + .012, .045, .2); add(hd, new THREE.SphereGeometry(.035, 10, 8), M('#F7A8B6', { roughness: .8 }), s * .13, -.05, .15).scale.set(1, .6, .4);
    const horn = []; for (let k = 0; k <= 30; k++) { const t = k / 30, a = t * Math.PI * 1.6; horn.push(new THREE.Vector3(s * (.17 + Math.cos(a) * .06 * (1 - t * .3)), .14 + Math.sin(a) * .06 * (1 - t * .3), -.04 + t * .06)) } add(hd, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(horn), 40, .028, 10), GOLD2);
    const ear = add(hd, new THREE.SphereGeometry(.07, 14, 10), face, s * .22, .02, -.03); ear.scale.set(1.5, .5, .7) }
  const sm = add(hd, new THREE.TorusGeometry(.03, .007, 6, 16, Math.PI), M('#5A3221'), 0, -.06, .19); sm.rotation.z = Math.PI;
  const bell = new THREE.Group(); bell.position.set(0, -.18, .3); body.add(bell); add(bell, new THREE.TorusGeometry(.12, .02, 8, 30), M('#C8202A', { roughness: .4 })).rotation.x = Math.PI / 2.4; add(bell, new THREE.SphereGeometry(.05, 16, 12), GOLD2, 0, -.04, .08);
  const tag = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#C8202A'; c.beginPath(); c.arc(128, 128, 120, 0, 7); c.fill(); c.strokeStyle = '#F2C14E'; c.lineWidth = 12; c.stroke(); c.fillStyle = '#F6CE6B'; c.font = 'bold 130px WYRound,serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('羊', 128, 136) });
  add(body, new THREE.CircleGeometry(.12, 32), M('#fff', { map: tag, roughness: .3 }), -.38, .0, .2).rotation.y = -.7;
  add(g, new THREE.CylinderGeometry(.1, .13, .07, 24), GOLD2, 0, .76, 0); add(g, new THREE.CylinderGeometry(.1, .13, .07, 24), GOLD2, 0, .05, 0);
  for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; const tt = add(g, new THREE.CylinderGeometry(.008, .006, .34, 4), M('#C8202A', { roughness: .5 }), Math.cos(a) * .05, -.16, Math.sin(a) * .05); tt.rotation.set(Math.sin(a) * .15, 0, -Math.cos(a) * .15) }
  camDir.set(.25, .15, 1); };
B.sparkler5 = g => { // 仙女棒（精緻版）
  add(g, new THREE.CylinderGeometry(.014, .014, 1.6, 8), M('#B8BEC8', { metalness: .7, roughness: .3 }), 0, .8, 0);
  add(g, new THREE.CylinderGeometry(.035, .035, .75, 14), M('#5A5560', { roughness: .85 }), 0, 1.24, 0);
  add(g, new THREE.CylinderGeometry(.04, .04, .28, 14), ENAMEL('#2F4FA8'), 0, .14, 0); for (const y of [.02, .28]) add(g, new THREE.TorusGeometry(.042, .01, 8, 20), GOLD2, 0, y, 0).rotation.x = Math.PI / 2;
  const core = add(g, new THREE.SphereGeometry(.08, 20, 16), M('#FFF8D8', { emissive: '#FFE27A', emissiveIntensity: 1.3 }), 0, 1.62, 0);
  const cols = ['#FF5A7A', '#FFB13B', '#FFE45A', '#5FE08A', '#4FC3FF', '#8F7BFF', '#FF7AE0'];
  for (let i = 0; i < 46; i++) { const th = i * 2.4, ph = Math.acos(1 - 2 * ((i + .5) / 46)); const d = new THREE.Vector3(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th)); const len = .25 + (i % 5) * .08;
    const P = [0, .35, .7, 1].map(t => d.clone().multiplyScalar(len * t).add(new THREE.Vector3(0, 1.62, 0)).add(new THREE.Vector3(Math.sin(i * 7 + t * 9) * .03 * t, -t * t * .05, Math.cos(i * 5 + t * 7) * .03 * t)));
    add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 12, .009, 5), M(cols[i % 7], { emissive: cols[i % 7], emissiveIntensity: 1.6 })); add(g, new THREE.SphereGeometry(.022, 10, 8), M(cols[(i + 3) % 7], { emissive: cols[(i + 3) % 7], emissiveIntensity: 2 }), P[3].x, P[3].y, P[3].z);
    if (i % 3 === 0) { const st = new THREE.Shape(); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, r = k % 2 ? .012 : .035; k ? st.lineTo(Math.cos(a) * r, Math.sin(a) * r) : st.moveTo(Math.cos(a) * r, Math.sin(a) * r) } const sm = add(g, new THREE.ShapeGeometry(st), M(cols[i % 7], { emissive: cols[i % 7], emissiveIntensity: 2, side: 2 }), P[2].x, P[2].y, P[2].z); sm.scale.setScalar(1.4) } }
  for (let i = 0; i < 3; i++) add(g, new THREE.SphereGeometry(.2 + i * .12, 24, 16), new THREE.MeshBasicMaterial({ color: ['#FFF1A8', '#FFC6E8', '#BFE6FF'][i], transparent: true, opacity: .12 - i * .03, depthWrite: false }), 0, 1.62, 0);
  camDir.set(.15, .15, 1); };
const spk = (g, colorful) => { // 仙女棒（真實版）：鐵絲握柄＋灰色顆粒藥劑＋燃燒點＋分岔火花
  const TOP = 1.75, BURN = 1.42;
  // 鐵絲：裸露握柄 + 燒完變黑的頂端
  add(g, new THREE.CylinderGeometry(.011, .011, .62, 8), M('#9AA0A8', { metalness: .85, roughness: .35 }), 0, .31, 0);
  { const C = new THREE.CatmullRomCurve3([[0, BURN, 0], [.006, BURN + .08, 0], [.02, BURN + .16, .01]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(C, 12, .01, 6), M('#2A2420', { roughness: .9 })) }
  // 灰色藥劑（顆粒感、粗糙）
  const coatT = canvasTex(256, 512, (c, w, h) => { c.fillStyle = '#6E6A66'; c.fillRect(0, 0, w, h); for (let i = 0; i < 6000; i++) { const v = 70 + Math.random() * 80; c.fillStyle = `rgb(${v},${v - 4},${v - 8})`; c.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 2, 2 + Math.random() * 2) } for (let i = 0; i < 500; i++) { c.fillStyle = 'rgba(220,225,230,.7)'; c.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5) } });
  const cg = new THREE.CylinderGeometry(.036, .04, BURN - .62, 18, 40); { const p = cg.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k), z = p.getZ(k), n = 1 + (Math.random() - .5) * .22; p.setX(k, x * n); p.setZ(k, z * n) } cg.computeVertexNormals() }
  add(g, cg, M('#fff', { map: coatT, roughness: .95, metalness: .15 }), 0, .62 + (BURN - .62) / 2, 0);
  // 底端藥劑收尖
  add(g, new THREE.ConeGeometry(.038, .06, 18), M('#6E6A66', { roughness: .95 }), 0, .6, 0).rotation.x = Math.PI;
  // 燃燒點：橘紅餘燼 + 白熱核心
  const ADD = (col, op) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  add(g, new THREE.CylinderGeometry(.042, .038, .05, 18), new THREE.MeshBasicMaterial({ color: '#FF6A1A', toneMapped: false }), 0, BURN - .02, 0);
  add(g, new THREE.SphereGeometry(.05, 20, 16), new THREE.MeshBasicMaterial({ color: '#FFFFFF', toneMapped: false }), 0, BURN + .01, 0);
  // 光暈
  const glowT = canvasTex(256, 256, (c, w, h) => { const gr = c.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(255,255,240,1)'); gr.addColorStop(.15, 'rgba(255,236,170,.9)'); gr.addColorStop(.45, 'rgba(255,190,80,.35)'); gr.addColorStop(1, 'rgba(255,160,40,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h) });
  for (const [s, o] of [[.3, 1], [.6, .5]]) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); sp.scale.setScalar(s); sp.position.set(0, BURN + .01, 0); g.add(sp) }
  // 火花：直線射出，末端分岔成小星爆
  const cols = colorful ? ['#FF5A7A', '#FFB13B', '#FFF08A', '#5FE08A', '#4FC3FF', '#B08BFF', '#FF7AE0'] : ['#FFB000', '#FFC52E', '#FF9A00', '#FFD84A'];
  const O = new THREE.Vector3(0, BURN + .01, 0);
  const SOL = c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); const streak = (a, b, col, r) => { const d = b.clone().sub(a), L = d.length(); const m = new THREE.Mesh(new THREE.CylinderGeometry(r * .4, r, L, 6), SOL(col)); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); g.add(m) };
  const N = 70; let seed = 7; const R = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < N; i++) {
    const th = i * 2.39996, ph = Math.acos(1 - 2 * ((i + .5) / N)); const d = new THREE.Vector3(Math.sin(ph) * Math.cos(th), Math.cos(ph) * .9, Math.sin(ph) * Math.sin(th)).normalize();
    const L = .28 + R() * .38, col = cols[i % cols.length];
    const P1 = O.clone().add(d.clone().multiplyScalar(.06)), P2 = O.clone().add(d.clone().multiplyScalar(L)); P2.y -= L * L * .12;
    streak(P1, P2, col, .013);
    // 分岔：2~4 支短枝
    const nb = 2 + Math.floor(R() * 3);
    for (let k = 0; k < nb; k++) { const bd = d.clone().add(new THREE.Vector3(R() - .5, R() - .5, R() - .5).multiplyScalar(1.6)).normalize(); const bl = .06 + R() * .1; const P3 = P2.clone().add(bd.multiplyScalar(bl)); P3.y -= .01; streak(P2, P3, col, .008);
      if (R() < .5) { const bd2 = bd.clone().add(new THREE.Vector3(R() - .5, R() - .5, R() - .5)).normalize(); streak(P3, P3.clone().add(bd2.multiplyScalar(.04 + R() * .04)), col, .005) } }
    // 末端小亮點
    add(g, new THREE.SphereGeometry(.02, 8, 6), SOL(colorful ? cols[(i + 2) % cols.length] : '#FFF6D0'), P2.x, P2.y, P2.z);
  }
  // 零星飄落的小火星
  for (let i = 0; i < 40; i++) { const a = R() * 6.28, r = .2 + R() * .7; add(g, new THREE.SphereGeometry(.006 + R() * .006, 6, 4), SOL(cols[i % cols.length]), Math.cos(a) * r, BURN - .1 - R() * .5, Math.sin(a) * r) }
  camDir.set(.15, .1, 1); };
B.sparkler6 = g => spk(g, false);
B.sparkler6c = g => spk(g, true);

B.ginkgo5 = g => trail(g, i => { const o = new THREE.Group(); const S = new THREE.Shape(); S.moveTo(0, 0); S.bezierCurveTo(-.05, .06, -.2, .14, -.26, .24); S.bezierCurveTo(-.18, .34, -.06, .36, -.015, .3); S.lineTo(0, .24); S.lineTo(.015, .3); S.bezierCurveTo(.06, .36, .18, .34, .26, .24); S.bezierCurveTo(.2, .14, .05, .06, 0, 0);
  const col = ['#F2C14E', '#E9A93A', '#F6D36A'][i % 3]; const m = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .012, bevelEnabled: true, bevelSize: .01, bevelThickness: .006, curveSegments: 24 }), M(col, { roughness: .35, clearcoat: .6, sheen: .5 })); m.rotation.x = -Math.PI / 2; o.add(m);
  for (let k = -5; k <= 5; k++) { const a = k * .13; const v = new THREE.Mesh(new THREE.BoxGeometry(.004, .004, .26), M('#C98A20')); v.position.set(Math.sin(a) * .13, .022, -Math.cos(a) * .13); v.rotation.y = -a; o.add(v) }
  const st = new THREE.Mesh(new THREE.CylinderGeometry(.008, .01, .14, 6), M('#B88A30')); st.rotation.x = Math.PI / 2; st.position.set(0, .015, .07); o.add(st); o.scale.setScalar(1.05); return o });

B.sakura5 = g => { // 櫻花枝（精緻版）
  const br = M('#6E3F30', { roughness: .55, clearcoat: .2 });
  const C = new THREE.CatmullRomCurve3([[0, 0, 0], [.04, .6, 0], [-.06, 1.2, .03], [.07, 1.8, 0]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(C, 30, .035, 10), br);
  const bs = [[.9, .7, .5], [-1.0, 1.05, .45], [.8, 1.35, .38], [-.7, 1.55, .3]]; for (const [a, y, l] of bs) { const C2 = new THREE.CatmullRomCurve3([[0, y, 0], [Math.sin(a) * l * .5, y + l * .3, .02], [Math.sin(a) * l, y + l * .45, .04]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(C2, 14, .02, 8), br) }
  const pet = new THREE.Shape(); pet.moveTo(0, 0); pet.bezierCurveTo(.08, .04, .1, .14, .045, .18); pet.lineTo(0, .155); pet.lineTo(-.045, .18); pet.bezierCurveTo(-.1, .14, -.08, .04, 0, 0);
  const pg = new THREE.ExtrudeGeometry(pet, { depth: .008, bevelEnabled: true, bevelSize: .008, bevelThickness: .006, curveSegments: 12 }); { const pa = pg.attributes.position; for (let k = 0; k < pa.count; k++) pa.setZ(k, pa.getZ(k) + pa.getY(k) * pa.getY(k) * 1.2); pg.computeVertexNormals() }
  const pm = [M('#FFC2D4', { roughness: .4, sheen: 1, sheenColor: '#FFFFFF', side: 2 }), M('#FF9DBA', { roughness: .4, sheen: 1, side: 2 }), M('#FFE3EC', { roughness: .4, sheen: 1, side: 2 })];
  const flower = (x, y, z, s, k) => { const f = new THREE.Group(); f.position.set(x, y, z); f.scale.setScalar(s); f.rotation.set(-.4 + Math.sin(k) * .5, k, Math.cos(k) * .5); g.add(f); for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(pg, pm[k % 3]); p.rotation.set(-.45, 0, i * Math.PI * 2 / 5); p.castShadow = true; f.add(p) } add(f, new THREE.SphereGeometry(.025, 10, 8), M('#F06A8A'), 0, 0, .02); for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; add(f, new THREE.CylinderGeometry(.003, .003, .07, 4), M('#F4CC62'), Math.cos(a) * .02, Math.sin(a) * .02, .05).rotation.x = Math.PI / 2; add(f, new THREE.SphereGeometry(.008, 6, 4), M('#F4CC62'), Math.cos(a) * .028, Math.sin(a) * .028, .085) } };
  const spots = [[.07, 1.85, 0, 1.4], [-.1, 1.66, .06, 1.2], [.42, 1.0, .03, 1.3], [.35, .82, .06, 1], [-.42, 1.3, .04, 1.3], [-.35, 1.16, -.03, 1.1], [.36, 1.55, .04, 1.2], [.15, 1.46, .1, 1], [-.08, 1.02, .07, 1], [.25, 1.9, -.02, 1], [-.32, 1.7, .05, 1.1], [.5, 1.2, .0, .9], [-.5, 1.48, .0, .9], [.0, 1.3, -.08, .9]];
  spots.forEach((a, k) => flower(a[0], a[1], a[2], a[3], k));
  for (const [x, y] of [[.2, 1.7], [-.25, 1.4], [.5, 1.35]]) { const b = add(g, new THREE.SphereGeometry(.03, 12, 10), M('#FF9DBA'), x, y, .05); b.scale.set(1, 1.4, 1) }
  for (const [x, y, z] of [[.65, 1.55, .25], [.8, 1.2, -.1], [.55, .85, .25], [-.7, 1.0, .2]]) { const p = add(g, pg, pm[0], x, y, z); p.rotation.set(1, .5, 2) }
  add(g, new THREE.TorusGeometry(.05, .02, 8, 16), GOLD2, .01, .3, 0).rotation.x = Math.PI / 2; const rb = new THREE.Group(); rb.position.set(.01, .28, .05); g.add(rb); for (const s2 of [-1, 1]) { const l = add(rb, new THREE.SphereGeometry(.06, 14, 10), M('#FF9DBA', { roughness: .3, clearcoat: 1 }), s2 * .07, 0, 0); l.scale.set(1.3, .6, .4) }
  camDir.set(.2, .15, 1); };
B.pumpkin5 = g => { // 小南瓜燈籠（精緻版）
  { const A0 = new THREE.Vector3(0, .62, 0), B0 = new THREE.Vector3(.5, 1.6, 0); add(g, new THREE.TubeGeometry(new THREE.LineCurve3(A0, B0), 4, .022, 12), GOLD2); add(g, new THREE.SphereGeometry(.04, 12, 10), PEARL, B0.x, B0.y, 0) }
  const pm = M('#F27D1E', { roughness: .35, clearcoat: .7, emissive: '#FF7A10', emissiveIntensity: .12 });
  const pk = new THREE.Group(); pk.position.y = .22; g.add(pk);
  for (let i = 0; i < 10; i++) { const s = add(pk, new THREE.SphereGeometry(.26, 28, 20), pm, Math.cos(i * Math.PI / 5) * .17, 0, Math.sin(i * Math.PI / 5) * .17); s.scale.set(.62, .88, .62) }
  const stem = new THREE.CatmullRomCurve3([[0, .2, 0], [.02, .32, 0], [.08, .38, 0]].map(p => new THREE.Vector3(...p))); add(pk, new THREE.TubeGeometry(stem, 10, .045, 10), M('#4E8A3A', { roughness: .5 }));
  const vine = new THREE.CatmullRomCurve3(Array.from({ length: 20 }, (_, i) => new THREE.Vector3(-.05 - i * .012, .26 + Math.sin(i * .9) * .04, Math.cos(i * .9) * .04))); add(pk, new THREE.TubeGeometry(vine, 40, .008, 6), M('#5FA548'));
  const leaf = add(pk, new THREE.SphereGeometry(.11, 14, 8), M('#5FA548', { roughness: .4, clearcoat: .5 }), .14, .3, 0); leaf.scale.set(1.5, .2, .9); leaf.rotation.z = -.3;
  const glow = M('#FFE38A', { emissive: '#FFC84A', emissiveIntensity: 1.5 });
  for (const s of [-1, 1]) { const S = new THREE.Shape(); S.moveTo(-.05, -.03); S.lineTo(.05, -.03); S.lineTo(0, .05); S.lineTo(-.05, -.03); add(pk, new THREE.ExtrudeGeometry(S, { depth: .02, bevelEnabled: false }), glow, s * .1, .05, .41) }
  { const S = new THREE.Shape(); S.moveTo(-.14, 0); for (let k = 0; k <= 8; k++) { const x = -.14 + k * .035; S.lineTo(x, k % 2 ? -.02 : .0) } S.quadraticCurveTo(.08, -.12, 0, -.12); S.quadraticCurveTo(-.08, -.12, -.14, 0); add(pk, new THREE.ExtrudeGeometry(S, { depth: .02, bevelEnabled: false }), glow, 0, -.04, .4) }
  add(g, new THREE.CylinderGeometry(.006, .006, .16, 6), GOLD2, 0, .54, 0);
  camDir.set(.2, .2, 1); };
B.pumpkin6 = g => { // 小南瓜燈籠（精緻版）
  { const A0 = new THREE.Vector3(0, .62, 0), B0 = new THREE.Vector3(0, .9, 0); add(g, new THREE.TubeGeometry(new THREE.LineCurve3(A0, B0), 4, .01, 8), GOLD2); add(g, new THREE.SphereGeometry(.04, 12, 10), PEARL, B0.x, B0.y, 0) }
  const pm = M('#F27D1E', { roughness: .35, clearcoat: .7, emissive: '#FF7A10', emissiveIntensity: .12 });
  const pk = new THREE.Group(); pk.position.y = .22; g.add(pk);
  for (let i = 0; i < 10; i++) { const s = add(pk, new THREE.SphereGeometry(.26, 28, 20), pm, Math.cos(i * Math.PI / 5) * .17, 0, Math.sin(i * Math.PI / 5) * .17); s.scale.set(.62, .88, .62) }
  const stem = new THREE.CatmullRomCurve3([[0, .2, 0], [.02, .32, 0], [.08, .38, 0]].map(p => new THREE.Vector3(...p))); add(pk, new THREE.TubeGeometry(stem, 10, .045, 10), M('#4E8A3A', { roughness: .5 }));
  const vine = new THREE.CatmullRomCurve3(Array.from({ length: 20 }, (_, i) => new THREE.Vector3(-.05 - i * .012, .26 + Math.sin(i * .9) * .04, Math.cos(i * .9) * .04))); add(pk, new THREE.TubeGeometry(vine, 40, .008, 6), M('#5FA548'));
  const leaf = add(pk, new THREE.SphereGeometry(.11, 14, 8), M('#5FA548', { roughness: .4, clearcoat: .5 }), .14, .3, 0); leaf.scale.set(1.5, .2, .9); leaf.rotation.z = -.3;
  const glow = M('#FFE38A', { emissive: '#FFC84A', emissiveIntensity: 1.5 });
  for (const s of [-1, 1]) { const S = new THREE.Shape(); S.moveTo(-.05, -.03); S.lineTo(.05, -.03); S.lineTo(0, .05); S.lineTo(-.05, -.03); add(pk, new THREE.ExtrudeGeometry(S, { depth: .02, bevelEnabled: false }), glow, s * .1, .05, .41) }
  { const S = new THREE.Shape(); S.moveTo(-.14, 0); for (let k = 0; k <= 8; k++) { const x = -.14 + k * .035; S.lineTo(x, k % 2 ? -.02 : .0) } S.quadraticCurveTo(.08, -.12, 0, -.12); S.quadraticCurveTo(-.08, -.12, -.14, 0); add(pk, new THREE.ExtrudeGeometry(S, { depth: .02, bevelEnabled: false }), glow, 0, -.04, .4) }
  add(g, new THREE.CylinderGeometry(.006, .006, .16, 6), GOLD2, 0, .54, 0);
  camDir.set(.2, .2, 1); };
B.pomelo5 = g => { // 文旦柚子（精緻版）
  const peelT = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#C6D964'; c.fillRect(0, 0, w, h); for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(${150 + Math.random() * 40},${180 + Math.random() * 30},70,.35)`; c.fillRect(Math.random() * w, Math.random() * h, 2, 2) } });
  const pts = Array.from({ length: 40 }, (_, i) => { const t = i / 39, a = t * Math.PI; const rr = Math.sin(a) * (.44 + .12 * Math.pow(1 - t, 2)) * (1 - .3 * t * t); return new THREE.Vector2(rr, -Math.cos(a) * .52 + (t > .78 ? (t - .78) * .5 : 0)) });
  add(g, new THREE.LatheGeometry(pts, 64), M('#fff', { map: peelT, roughness: .5, clearcoat: .5 }), 0, .52, 0);
  add(g, new THREE.CylinderGeometry(.022, .035, .14, 10), M('#6A4A2A'), 0, 1.13, 0);
  for (const s of [-1, 1]) { const S = new THREE.Shape(); S.moveTo(0, 0); S.bezierCurveTo(.1, .05, .2, .12, .3, .02); S.bezierCurveTo(.2, -.08, .1, -.05, 0, 0); const l = add(g, new THREE.ExtrudeGeometry(S, { depth: .01, bevelEnabled: true, bevelSize: .008, bevelThickness: .005 }), M('#3E8A3A', { roughness: .35, clearcoat: .7, side: 2 }), 0, 1.15, 0); l.rotation.set(0, s > 0 ? 0 : Math.PI, .4); }
  // Moon紅標籤＋紅繩
  const tag = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#C8202A'; c.beginPath(); c.arc(256, 256, 240, 0, 7); c.fill(); c.strokeStyle = '#F2C14E'; c.lineWidth = 18; c.stroke(); c.lineWidth = 6; c.beginPath(); c.arc(256, 256, 205, 0, 7); c.stroke(); c.fillStyle = '#F6CE6B'; c.font = 'bold 140px WYRound,"Noto Serif CJK TC", serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Moon', 256, 190); c.font = 'bold 92px WYRound,"Noto Serif CJK TC", serif'; c.fillText('YES, WE DO!', 256, 330) });
  add(g, new THREE.CylinderGeometry(.2, .2, .025, 48), M('#C8202A', { roughness: .3 }), 0, .55, .465).rotation.x = Math.PI / 2; add(g, new THREE.CircleGeometry(.2, 48), M('#fff', { map: tag, roughness: .3, clearcoat: 1 }), 0, .55, .479);
  add(g, new THREE.TorusGeometry(.2, .015, 8, 48), GOLD2, 0, .55, .485);
  const rope = new THREE.CatmullRomCurve3([[0, 1.1, .05], [.06, .95, .3], [.0, .76, .45]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(rope, 20, .012, 6), M('#C8202A'));
  const moon = add(g, new THREE.SphereGeometry(.08, 20, 16), M('#FFE9A8', { emissive: '#FFD45A', emissiveIntensity: .5 }), .45, 1.1, .1);
  camDir.set(.15, .15, 1); };
B.candycane5 = g => { // 拐杖糖（精緻版）
  const C = new THREE.CurvePath(); C.add(new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1.35, 0))); const arc = new THREE.Curve(); arc.getPoint = t => new THREE.Vector3(-.27 + Math.cos(Math.PI * t) * .27, 1.35 + Math.sin(Math.PI * t) * .27, 0); C.add(arc); const end = new THREE.LineCurve3(new THREE.Vector3(-.54, 1.35, 0), new THREE.Vector3(-.54, 1.2, 0)); C.add(end);
  const tube = new THREE.TubeGeometry(C, 200, .1, 24);
  const stripes = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); const band = (col, wd, off) => { c.fillStyle = col; for (let i = -4; i < 12; i++) { const x = i * 64 + off; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + wd, 0); c.lineTo(x + wd + 128, h); c.lineTo(x + 128, h); c.fill() } }; band('#D7262E', 26, 0); band('#2E8B57', 8, 38) });
  stripes.wrapS = stripes.wrapT = THREE.RepeatWrapping; stripes.repeat.set(4, 1);
  add(g, tube, M('#fff', { map: stripes, roughness: .1, clearcoat: 1, clearcoatRoughness: .02 }));
  add(g, new THREE.SphereGeometry(.1, 20, 14), M('#FFFFFF', { roughness: .1, clearcoat: 1 }), 0, 0, 0); add(g, new THREE.SphereGeometry(.1, 20, 14), M('#FFFFFF', { roughness: .1, clearcoat: 1 }), -.54, 1.2, 0);
  const bow = new THREE.Group(); bow.position.set(0, 1.0, .1); g.add(bow); const rm = M('#2E8B57', { roughness: .2, clearcoat: 1, sheen: .6 });
  for (const s of [-1, 1]) { const l = add(bow, new THREE.TorusGeometry(.09, .035, 10, 24), rm, s * .1, .02, 0); l.scale.set(1.3, .8, .5); const t2 = add(bow, new THREE.BoxGeometry(.05, .24, .012), rm, s * .05, -.15, 0); t2.rotation.z = s * .3 } add(bow, new THREE.SphereGeometry(.045, 14, 10), GOLD2);
  for (const [x, y] of [[-.05, -.07], [.05, -.07], [0, -.01]]) { add(bow, new THREE.SphereGeometry(.035, 12, 10), M('#D7262E', { clearcoat: 1 }), x, y, .04) } for (const s of [-1, 1]) { const l = add(bow, new THREE.SphereGeometry(.06, 12, 8), M('#2E7A3E', { roughness: .4, clearcoat: .6 }), s * .07, -.02, .02); l.scale.set(1.5, .5, .3); l.rotation.z = s * .4 }
  camDir.set(.15, .12, 1); };

if (/3$/.test(K)) { r.toneMappingExposure = .82; sc.environmentIntensity = .3 }
B.jbasket = g => { // 珠寶花籃（換鳥籠，春季本店）
  const bk = new THREE.LatheGeometry([[0, 0], [.22, 0], [.3, .05], [.38, .3], [.4, .34], [0, .34]].map(p => new THREE.Vector2(...p)), 48); add(g, bk, GOLD2);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const r = add(g, new THREE.TorusGeometry(.05, .012, 6, 16), GOLD2, Math.cos(a) * .34, .18, Math.sin(a) * .34); r.rotation.y = -a }
  add(g, new THREE.TorusGeometry(.4, .03, 10, 48), GOLD2, 0, .34, 0).rotation.x = Math.PI / 2;
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; add(g, new THREE.SphereGeometry(.022, 10, 8), PEARL, Math.cos(a) * .41, .37, Math.sin(a) * .41) }
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + .26; gem(g, [RUBY, SAPH, EMER][i % 3], Math.cos(a) * .36, .2, Math.sin(a) * .36, .035, 'round') }
  const handle = new THREE.CatmullRomCurve3(Array.from({ length: 21 }, (_, i) => { const t = i / 20; return new THREE.Vector3(-.38 + t * .76, .34 + Math.sin(t * Math.PI) * .75, 0) })); add(g, new THREE.TubeGeometry(handle, 60, .028, 10), GOLD2);
  for (let i = 1; i < 12; i++) { const p = handle.getPoint(i / 12); add(g, new THREE.SphereGeometry(.026, 10, 8), PEARL, p.x, p.y, .03) }
  const bow = new THREE.Group(); bow.position.set(0, 1.09, .02); g.add(bow); for (const s of [-1, 1]) { const l = add(bow, new THREE.SphereGeometry(.09, 16, 12), ENAMEL('#3F63B5'), s * .09, 0, 0); l.scale.set(1.3, .7, .4) } gem(bow, DIAM, 0, 0, .03, .03, 'round');
  const big = (x, y, z, m, s, rx = 0, rz = 0) => { const f = new THREE.Group(); f.position.set(x, y, z); f.scale.setScalar(s); f.rotation.set(rx, 0, rz); g.add(f);
    for (let ring = 0; ring < 2; ring++) { const n = ring ? 5 : 8; for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 + ring * .4; const R = ring ? .06 : .13; const p = add(f, new THREE.SphereGeometry(.075, 18, 12), m, Math.cos(a) * R, ring * .035 + (ring ? 0 : .0), Math.sin(a) * R); p.scale.set(.75, .3, 1.35); p.rotation.y = -a + Math.PI / 2; p.rotation.x = ring ? -.5 : -.15 } }
    add(f, new THREE.SphereGeometry(.045, 14, 10), PEARL, 0, .08, 0); for (let k = 0; k < 6; k++) add(f, new THREE.OctahedronGeometry(.012), DIAM, Math.cos(k) * .05, .09, Math.sin(k) * .05) };
  big(0, .52, .05, GEM('#FF7FA8', { transmission: .45 }), 1.25, .5); big(-.2, .46, -.05, RUBY, 1, .3, .3); big(.22, .46, -.02, CITR, 1, .3, -.3); big(.05, .46, -.2, GEM('#B79CFF', { transmission: .45 }), .9, -.3); big(-.1, .44, .2, GEM('#FFC6D6', { transmission: .45 }), .8, .8, .2); big(.18, .44, .18, SAPH, .75, .8, -.2);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const l = add(g, new THREE.SphereGeometry(.09, 14, 10), ENAMEL('#18A86B'), Math.cos(a) * .3, .4, Math.sin(a) * .3); l.scale.set(1.4, .2, .6); l.rotation.y = -a; l.rotation.z = .4 }
  camDir.set(.2, .5, 1);
};
B.wavefx3 = g => trail(g, i => { // 螺旋浪花腳印
  const o = new THREE.Group(); const blue = i % 2 ? SAPH : ENAMEL('#2F6BD8'), foam = ENAMEL('#FFFFFF');
  const S = new THREE.Shape(); S.moveTo(-.26, -.06); S.bezierCurveTo(-.24, .1, -.08, .22, .08, .2); S.bezierCurveTo(.2, .18, .24, .06, .16, .0); S.bezierCurveTo(.1, -.05, .04, .02, .07, .06); S.bezierCurveTo(.02, .05, .0, -.04, .08, -.06); S.lineTo(-.26, -.06);
  const w = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .03, bevelEnabled: true, bevelSize: .01, bevelThickness: .01, curveSegments: 24 }), blue); w.rotation.x = -Math.PI / 2; o.add(w);
  // 金色螺旋線（浪頭捲進去）
  const sp = []; for (let k = 0; k <= 60; k++) { const t = k / 60, a = t * Math.PI * 3.2, r = .1 * (1 - t * .85); sp.push(new THREE.Vector3(.12 + Math.cos(a + 1.2) * r, .045, -(.08 + Math.sin(a + 1.2) * r))) } o.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp), 120, .012, 6), GOLD2));
  // 浪身三條金色弧線
  for (let k = 0; k < 3; k++) { const pts = []; for (let q = 0; q <= 20; q++) { const t = q / 20; pts.push(new THREE.Vector3(-.22 + t * .3, .045, -(-.03 + k * .05 + Math.sin(t * Math.PI) * .07))) } o.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .008, 6), GOLD2)) }
  // 浪花指爪（白色小捲）
  for (let k = 0; k < 4; k++) { const f = new THREE.Mesh(new THREE.TorusGeometry(.025, .01, 6, 14, Math.PI * 1.4), foam); f.rotation.x = -Math.PI / 2; f.position.set(-.04 + k * .06, .05, -(.19 - k * .012)); o.add(f) }
  for (let k = 0; k < 3; k++) { const pr = new THREE.Mesh(new THREE.SphereGeometry(.016, 8, 6), PEARL); pr.position.set(.22 + k * .03, .04, -(.12 + k * .04)); o.add(pr) }
  o.scale.setScalar(.95); return o });

B.wand2 = g => { add(g, new THREE.CylinderGeometry(.028, .04, 1.2, 16), ENAMEL('#2A3F7A'), 0, .6, 0);
  const sp = new THREE.CatmullRomCurve3(Array.from({ length: 30 }, (_, i) => new THREE.Vector3(Math.cos(i * .8) * .038, .15 + i * .03, Math.sin(i * .8) * .038))); add(g, new THREE.TubeGeometry(sp, 120, .008, 6), GOLD2);
  for (const y of [.08, .14, 1.15]) add(g, new THREE.TorusGeometry(.045, .014, 8, 24), GOLD2, 0, y, 0).rotation.x = Math.PI / 2; add(g, new THREE.SphereGeometry(.05, 16, 12), GOLD2, 0, 0, 0);
  const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? .13 : .3; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; i ? star.lineTo(x, y) : star.moveTo(x, y) }
  const sg = new THREE.ExtrudeGeometry(star, { depth: .06, bevelEnabled: true, bevelSize: .035, bevelThickness: .03, bevelSegments: 4 }); sg.center(); add(g, sg, GOLD2, 0, 1.42, 0);
  bigLogo(g, 0, 1.42, .07, .3);
  for (let i = 0; i < 8; i++) { const a = i * .8; const st = add(g, sg, M('#FFF2B0', { emissive: '#FFE27A', emissiveIntensity: .7 }), Math.cos(a) * (.42 + (i % 2) * .1), 1.42 + Math.sin(a) * .35, .05); st.scale.setScalar(.12 + (i % 3) * .04) } };
B.stetho2 = g => { const tube = ENAMEL('#3F63B5');
  for (const s of [-1, 1]) { const C = new THREE.CatmullRomCurve3([[s * .22, 1.32, 0], [s * .3, 1.0, .05], [s * .12, .62, .05], [0, .42, 0]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(C, 40, .035, 12), tube); add(g, new THREE.CylinderGeometry(.018, .018, .16, 10), M('#DDE3EA', { metalness: .7, roughness: .2 }), s * .2, 1.4, 0).rotation.z = s * .5; add(g, new THREE.SphereGeometry(.05, 16, 12), M('#2B2B30', { roughness: .4 }), s * .17, 1.47, 0) }
  add(g, new THREE.TorusGeometry(.04, .012, 8, 20), GOLD2, 0, .44, 0).rotation.x = Math.PI / 2;
  const C3 = new THREE.CatmullRomCurve3([[0, .42, 0], [.05, .25, .1], [.25, .14, .22]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(C3, 20, .035, 12), tube);
  const head = new THREE.Group(); head.position.set(.3, .2, .3); head.rotation.x = 1.0; g.add(head); add(head, new THREE.CylinderGeometry(.2, .2, .08, 40), GOLD2); add(head, new THREE.TorusGeometry(.2, .02, 8, 40), M('#DDE3EA', { metalness: .7, roughness: .2 }), 0, .04, 0).rotation.x = Math.PI / 2;
  const lg = bigLogo(head, 0, .05, 0, .32); lg.rotation.x = -Math.PI / 2; };
B.potion2 = g => { const glass = new THREE.MeshPhysicalMaterial({ color: '#F2FAFF', roughness: .02, clearcoat: 1, transparent: true, opacity: .3, depthWrite: false });
  add(g, new THREE.SphereGeometry(.34, 40, 30), glass, 0, .34, 0); add(g, new THREE.CylinderGeometry(.1, .12, .3, 24), glass, 0, .74, 0);
  add(g, new THREE.SphereGeometry(.31, 40, 30, 0, Math.PI * 2, Math.PI * .3, Math.PI * .7), ENAMEL('#2FB6A6'), 0, .34, 0); add(g, new THREE.CircleGeometry(.29, 40), M('#7FE8D8', { emissive: '#2FB6A6', emissiveIntensity: .5 }), 0, .52, 0).rotation.x = -Math.PI / 2;
  for (let i = 0; i < 8; i++) add(g, new THREE.SphereGeometry(.02 + (i % 3) * .01, 10, 8), M('#D8FFF6', { emissive: '#9FF0E0', emissiveIntensity: .4, transparent: true, opacity: .85 }), Math.sin(i * 2) * .12, .58 + i * .06, Math.cos(i * 2) * .06);
  add(g, new THREE.CylinderGeometry(.1, .12, .12, 20), GOLD2, 0, .92, 0); add(g, new THREE.SphereGeometry(.08, 20, 14), GEM('#B79CFF'), 0, 1.02, 0); add(g, new THREE.TorusGeometry(.12, .015, 8, 24), GOLD2, 0, .87, 0).rotation.x = Math.PI / 2;
  const rb = new THREE.CatmullRomCurve3([[-.1, .82, .08], [-.18, .7, .14], [-.12, .55, .2]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(rb, 20, .012, 6), GOLD2);
  bigLogo(g, 0, .32, .35, .34); };
B.briefcase2 = g => { const lea = M('#2F4FA8', { roughness: .3, clearcoat: .8 });
  const box = new THREE.Shape(); const w = .46, h = .32, r = .06; box.moveTo(-w + r, -h); box.lineTo(w - r, -h); box.quadraticCurveTo(w, -h, w, -h + r); box.lineTo(w, h - r); box.quadraticCurveTo(w, h, w - r, h); box.lineTo(-w + r, h); box.quadraticCurveTo(-w, h, -w, h - r); box.lineTo(-w, -h + r); box.quadraticCurveTo(-w, -h, -w + r, -h);
  const bg = new THREE.ExtrudeGeometry(box, { depth: .2, bevelEnabled: true, bevelSize: .025, bevelThickness: .025, bevelSegments: 4 }); bg.translate(0, 0, -.1); add(g, bg, lea, 0, .34, 0);
  add(g, new THREE.BoxGeometry(.96, .035, .26), GOLD2, 0, .52, 0); for (const s of [-1, 1]) { add(g, new THREE.BoxGeometry(.1, .12, .04), GOLD2, s * .28, .52, .14); add(g, new THREE.BoxGeometry(.06, .06, .26), GOLD2, s * .44, .04, 0) }
  const hd = new THREE.CatmullRomCurve3([[-.16, .66, 0], [-.14, .82, 0], [.14, .82, 0], [.16, .66, 0]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(hd, 30, .035, 12), M('#22387A', { roughness: .4 }));
  for (let i = 0; i < 30; i++) { const t = i / 29; add(g, new THREE.BoxGeometry(.012, .004, .004), M('#F4CC62'), -.44 + t * .88, .045, .126) }
  bigLogo(g, 0, .28, .13, .36); };
B.globe2 = g => { const W2 = canvasTex(1024, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7FD0EE'); gr.addColorStop(1, '#4FA9DA'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#86C77A'; c.strokeStyle = '#4E9A4E'; c.lineWidth = 4;
    for (const [x, y, rw, rh] of [[180, 160, 120, 90], [230, 300, 60, 110], [500, 130, 110, 70], [530, 270, 80, 120], [760, 170, 150, 90], [840, 360, 70, 50]]) { c.beginPath(); c.ellipse(x, y, rw, rh, .3, 0, 7); c.fill(); c.stroke() } c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(0, i * h / 6); c.lineTo(w, i * h / 6); c.stroke() } for (let i = 1; i < 12; i++) { c.beginPath(); c.moveTo(i * w / 12, 0); c.lineTo(i * w / 12, h); c.stroke() }
    c.fillStyle = '#E0263F'; c.beginPath(); c.arc(845, 205, 10, 0, 7); c.fill(); c.fillStyle = '#E0263F'; c.beginPath(); c.arc(300, 175, 10, 0, 7); c.fill() });
  const gl = add(g, new THREE.SphereGeometry(.38, 48, 36), M('#fff', { map: W2, roughness: .25, clearcoat: 1 }), 0, .72, 0); gl.rotation.set(.2, -.8, .4);
  const ring = add(g, new THREE.TorusGeometry(.45, .022, 10, 60, Math.PI * 1.3), GOLD2, 0, .72, 0); ring.rotation.set(0, Math.PI / 2, -1.5);
  for (let i = 0; i < 9; i++) { const a = -.1 + i * .5; add(g, new THREE.BoxGeometry(.006, .04, .008), GOLD2, 0, .72 + Math.sin(a) * .45, Math.cos(a) * .45) }
  add(g, new THREE.CylinderGeometry(.03, .045, .3, 16), GOLD2, 0, .2, 0); add(g, new THREE.CylinderGeometry(.24, .28, .08, 40), ENAMEL('#2F4FA8'), 0, .04, 0); add(g, new THREE.TorusGeometry(.26, .015, 8, 40), GOLD2, 0, .08, 0).rotation.x = Math.PI / 2;
  const tag = add(g, new THREE.PlaneGeometry(.22, .06), M('#fff', { map: canvasTex(256, 64, (c, w, h) => { c.fillStyle = '#F4CC62'; c.fillRect(0, 0, w, h); c.fillStyle = '#2F4FA8'; c.font = 'bold 34px WYRound,"Noto Sans CJK TC"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Taipei・New York', w / 2, h / 2 + 2) }) }), 0, .05, .285); };
B.scale2 = g => { add(g, new THREE.CylinderGeometry(.03, .035, 1.0, 16), GOLD2, 0, .55, 0); add(g, new THREE.CylinderGeometry(.22, .26, .08, 40), ENAMEL('#2F4FA8'), 0, .04, 0); add(g, new THREE.TorusGeometry(.24, .015, 8, 40), GOLD2, 0, .08, 0).rotation.x = Math.PI / 2;
  add(g, new THREE.SphereGeometry(.07, 20, 14), GOLD2, 0, 1.1, 0); const st = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? .03 : .07; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; i ? st.lineTo(x, y) : st.moveTo(x, y) } add(g, new THREE.ExtrudeGeometry(st, { depth: .02, bevelEnabled: true, bevelSize: .01, bevelThickness: .01 }), GOLD2, 0, 1.22, -.015);
  const beam = new THREE.CatmullRomCurve3([[-.5, .96, 0], [-.25, 1.0, 0], [0, 1.02, 0], [.25, 1.0, 0], [.5, .96, 0]].map(p => new THREE.Vector3(...p))); add(g, new THREE.TubeGeometry(beam, 40, .022, 8), GOLD2);
  for (const s of [-1, 1]) { add(g, new THREE.SphereGeometry(.03, 12, 10), GOLD2, s * .5, .96, 0); const top = new THREE.Vector3(s * .5, .94, 0); add(g, new THREE.TorusGeometry(.03, .008, 8, 16), GOLD2, s * .5, .92, 0); for (const k of [0, 2.1, 4.2]) { const bot = new THREE.Vector3(s * .5 + Math.cos(k) * .16, .61, Math.sin(k) * .16); add(g, new THREE.TubeGeometry(new THREE.LineCurve3(top, bot), 4, .005, 6), GOLD2) } add(g, new THREE.SphereGeometry(.17, 32, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), GOLD2, s * .5, .6, 0); add(g, new THREE.TorusGeometry(.17, .012, 8, 32), GOLD2, s * .5, .6, 0).rotation.x = Math.PI / 2 }
  add(g, new THREE.BoxGeometry(.16, .06, .12), M('#C8202A', { roughness: .4 }), -.5, .63, 0); add(g, new THREE.SphereGeometry(.07, 16, 12), GEM('#FFD45A'), .5, .66, 0);
  bigLogo(g, 0, .45, .04, .3); };
B.bouquet2 = g => { const wrap = new THREE.ConeGeometry(.26, .75, 32, 1, true); add(g, wrap, M('#FFFDF6', { roughness: .45, side: 2, sheen: .5 }), 0, .4, 0).rotation.x = Math.PI;
  const wrap2 = add(g, new THREE.ConeGeometry(.29, .55, 32, 1, true, 0, Math.PI), ENAMEL('#3F63B5'), 0, .52, 0); wrap2.rotation.x = Math.PI; wrap2.material.side = 2;
  for (const s of [-1, 1]) { const b = add(g, new THREE.SphereGeometry(.09, 16, 12), M('#F4CC62', { roughness: .3, clearcoat: 1 }), s * .1, .42, .2); b.scale.set(1.3, .6, .4); b.rotation.z = s * .5; const tl = add(g, new THREE.BoxGeometry(.05, .3, .01), M('#F4CC62', { roughness: .3 }), s * .06, .25, .21); tl.rotation.z = s * .2 } add(g, new THREE.SphereGeometry(.04, 12, 10), M('#F4CC62'), 0, .42, .23);
  const rose = (x, y, z, c, s) => { const f = new THREE.Group(); f.position.set(x, y, z); f.scale.setScalar(s); g.add(f); const m = M(c, { roughness: .4, sheen: 1, sheenColor: '#FFFFFF', side: 2 });
    add(f, new THREE.SphereGeometry(.05, 16, 12), m, 0, .02, 0); for (let r = 0; r < 3; r++) { const n = 4 + r * 2; for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 + r; const p = add(f, new THREE.SphereGeometry(.06 + r * .015, 16, 10, 0, Math.PI), m, Math.cos(a) * (.03 + r * .035), -r * .012, Math.sin(a) * (.03 + r * .035)); p.scale.set(1, 1.1, .3); p.rotation.set(-.3 - r * .3, -a + Math.PI / 2, 0) } } };
  rose(0, .86, 0, '#F2577A', 1.2); rose(-.16, .8, .06, '#FFC6D6', 1); rose(.16, .8, .05, '#FFFFFF', 1); rose(-.06, .78, -.15, '#FFC6D6', .9); rose(.1, .79, -.13, '#F2577A', .9);
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; const l = add(g, new THREE.SphereGeometry(.07, 12, 8), M('#5FA548', { roughness: .4, clearcoat: .4 }), Math.cos(a) * .26, .74, Math.sin(a) * .26); l.scale.set(1.5, .2, .6); l.rotation.y = -a; l.rotation.z = .5 }
  for (let i = 0; i < 12; i++) { const a = i * 2.3; add(g, new THREE.SphereGeometry(.018, 8, 6), M('#FFFFFF'), Math.cos(a) * .22, .82 + (i % 3) * .03, Math.sin(a) * .22) } };
B.flowerfx2 = g => trail(g, i => { const o = new THREE.Group(); const c = ['#FF9DB8', '#FFFFFF', '#FFD45A'][i % 3]; for (let k = 0; k < 5; k++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.08, 16, 10), M(c, { roughness: .35, sheen: 1, clearcoat: .4 })); const a = k / 5 * Math.PI * 2; p.position.set(Math.cos(a) * .085, .012, Math.sin(a) * .085); p.scale.set(.85, .22, 1.15); p.rotation.y = -a + Math.PI / 2; o.add(p); const v = new THREE.Mesh(new THREE.BoxGeometry(.004, .004, .07), M('#E8A0B0')); v.position.set(Math.cos(a) * .08, .03, Math.sin(a) * .08); v.rotation.y = -a + Math.PI / 2; o.add(v) } const ctr = new THREE.Mesh(new THREE.SphereGeometry(.045, 14, 10), M('#F2A93B', { roughness: .5 })); ctr.scale.y = .5; ctr.position.y = .02; o.add(ctr); for (let k = 0; k < 8; k++) { const d = new THREE.Mesh(new THREE.SphereGeometry(.008, 6, 4), M('#B86A1A')); d.position.set(Math.cos(k) * .025, .04, Math.sin(k) * .025); o.add(d) } return o });
B.starfx2 = g => trail(g, i => { const st = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + Math.PI / 2, rr = k % 2 ? .075 : .18; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; k ? st.lineTo(x, y) : st.moveTo(x, y) } const geo = new THREE.ExtrudeGeometry(st, { depth: .02, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 3 }); const o = new THREE.Group(); const m = new THREE.Mesh(geo, i % 2 ? GOLD2 : M('#FFF2B0', { emissive: '#FFE27A', emissiveIntensity: .35, clearcoat: 1 })); m.rotation.x = -Math.PI / 2; o.add(m); for (let k = 0; k < 3; k++) { const sp = new THREE.Mesh(new THREE.OctahedronGeometry(.02), M('#FFFFFF', { emissive: '#FFF6C0', emissiveIntensity: .8 })); sp.position.set(Math.cos(k * 2) * .25, .05 + k * .03, Math.sin(k * 2) * .25); o.add(sp) } return o });
B.heartfx2 = g => trail(g, i => { const S = new THREE.Shape(); S.moveTo(0, -.15); S.bezierCurveTo(.03, -.1, .17, -.03, .15, .06); S.bezierCurveTo(.14, .15, .03, .15, 0, .08); S.bezierCurveTo(-.03, .15, -.14, .15, -.15, .06); S.bezierCurveTo(-.17, -.03, -.03, -.1, 0, -.15);
  const o = new THREE.Group(); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .02, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 4, curveSegments: 24 }), M(i % 2 ? '#F2577A' : '#FF9DB8', { roughness: .1, clearcoat: 1 })); m.rotation.x = -Math.PI / 2; o.add(m); const hl = new THREE.Mesh(new THREE.SphereGeometry(.025, 10, 8), M('#FFFFFF', { emissive: '#fff', emissiveIntensity: .5 })); hl.scale.set(1.4, .4, .8); hl.position.set(-.06, .05, -.05); o.add(hl); return o });
B.leaffx2 = g => trail(g, i => { const S = new THREE.Shape(); S.moveTo(0, -.2); S.bezierCurveTo(.15, -.08, .14, .12, 0, .22); S.bezierCurveTo(-.14, .12, -.15, -.08, 0, -.2);
  const o = new THREE.Group(); const geo = new THREE.ExtrudeGeometry(S, { depth: .012, bevelEnabled: true, bevelSize: .012, bevelThickness: .008, curveSegments: 20 }); const pa = geo.attributes.position; for (let k = 0; k < pa.count; k++) pa.setZ(k, pa.getZ(k) + Math.abs(pa.getX(k)) * .3); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, M(i % 2 ? '#5FA548' : '#8CCB6E', { roughness: .35, clearcoat: .6 })); m.rotation.x = -Math.PI / 2; o.add(m); const v = new THREE.Mesh(new THREE.BoxGeometry(.008, .01, .36), M('#3E7A30')); v.position.y = .04; o.add(v);
  for (let k = 0; k < 4; k++) for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.005, .008, .09), M('#3E7A30')); b.position.set(s * .035, .04, -.1 + k * .06); b.rotation.y = s * .8; o.add(b) } return o });

const crown = (par, x, y, z, s, tilt = 0) => { // 華麗皇冠（R=1 尺度）
  const c = new THREE.Group(); c.position.set(x, y, z); c.scale.setScalar(s); c.rotation.x = tilt; par.add(c);
  const VEL = M('#A3122C', { roughness: .55, sheen: 1, sheenColor: '#FF6A80' });
  const cap = add(c, new THREE.SphereGeometry(.92, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2), VEL, 0, .35, 0); cap.scale.y = .75;
  // 金冠帶
  add(c, new THREE.CylinderGeometry(1, 1.04, .5, 64, 1, true), Object.assign(GOLD2.clone(), { side: 2 }), 0, .2, 0);
  for (const yy of [-.04, .44]) add(c, new THREE.TorusGeometry(1.03, .055, 12, 64), GOLD2, 0, yy, 0).rotation.x = Math.PI / 2;
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; add(c, new THREE.SphereGeometry(.035, 10, 8), PEARL, Math.cos(a) * 1.09, -.04, Math.sin(a) * 1.09) }
  const gm = [RUBY, SAPH, EMER, RUBY, SAPH, EMER, RUBY, SAPH];
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const o = gem(c, gm[i], Math.cos(a) * 1.06, .2, Math.sin(a) * 1.06, i % 2 ? .1 : .14, i % 2 ? 'round' : 'oct'); o.lookAt(0, .2, 0);
    for (const d of [-.17, .17]) add(c, new THREE.SphereGeometry(.03, 8, 6), DIAM, Math.cos(a + d) * 1.07, .2, Math.sin(a + d) * 1.07) }
  // 尖頂：大小交錯，十字花＋珍珠
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + Math.PI / 8, big = i % 2 === 0; const h = big ? .62 : .38; const px = Math.cos(a), pz = Math.sin(a);
    const S = new THREE.Shape(); S.moveTo(-.2, 0); S.quadraticCurveTo(-.05, h * .45, 0, h); S.quadraticCurveTo(.05, h * .45, .2, 0); S.lineTo(-.2, 0);
    const sp = add(c, new THREE.ExtrudeGeometry(S, { depth: .05, bevelEnabled: true, bevelSize: .025, bevelThickness: .02, curveSegments: 12 }), GOLD2, px * 1.0, .44, pz * 1.0); sp.lookAt(px * 3, .44, pz * 3); sp.rotateY(Math.PI);
    add(c, new THREE.SphereGeometry(big ? .075 : .055, 16, 12), PEARL, px * 1.02, .44 + h + .04, pz * 1.02);
    if (big) gem(c, DIAM, px * 1.06, .62, pz * 1.06, .06, 'round') }
  // 四道拱弧＋珍珠
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2; const arc = add(c, new THREE.TorusGeometry(.95, .05, 12, 48, Math.PI), GOLD2, 0, .44, 0); arc.rotation.y = a; arc.scale.y = .72;
    for (let k = 1; k < 10; k++) { const t = k / 10 * Math.PI; add(c, new THREE.SphereGeometry(.035, 10, 8), PEARL, Math.cos(t) * .95 * Math.cos(a), .44 + Math.sin(t) * .95 * .72 + .045, -Math.cos(t) * .95 * Math.sin(a)) } }
  // 頂端寶珠＋十字
  add(c, new THREE.SphereGeometry(.16, 32, 24), GOLD2, 0, 1.22, 0); add(c, new THREE.TorusGeometry(.165, .025, 8, 32), GOLD2, 0, 1.22, 0).rotation.x = Math.PI / 2;
  add(c, new THREE.BoxGeometry(.07, .34, .07), GOLD2, 0, 1.5, 0); add(c, new THREE.BoxGeometry(.24, .07, .07), GOLD2, 0, 1.53, 0); gem(c, RUBY, 0, 1.53, .05, .055, 'round');
  return c };
B.flowerfx3 = g => trail(g, i => { const o = new THREE.Group(); const c = ['#F2577A', '#FF8A3D', '#B86BE0'][i % 3]; for (let k = 0; k < 5; k++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.08, 16, 10), M(c, { roughness: .35, sheen: 1, clearcoat: .4 })); const a = k / 5 * Math.PI * 2; p.position.set(Math.cos(a) * .085, .012, Math.sin(a) * .085); p.scale.set(.85, .22, 1.15); p.rotation.y = -a + Math.PI / 2; o.add(p); const v = new THREE.Mesh(new THREE.BoxGeometry(.004, .004, .07), M('#E8A0B0')); v.position.set(Math.cos(a) * .08, .03, Math.sin(a) * .08); v.rotation.y = -a + Math.PI / 2; o.add(v) } const ctr = new THREE.Mesh(new THREE.SphereGeometry(.045, 14, 10), M('#F2A93B', { roughness: .5 })); ctr.scale.y = .5; ctr.position.y = .02; o.add(ctr); for (let k = 0; k < 8; k++) { const d = new THREE.Mesh(new THREE.SphereGeometry(.008, 6, 4), M('#B86A1A')); d.position.set(Math.cos(k) * .025, .04, Math.sin(k) * .025); o.add(d) } const rim = new THREE.Mesh(new THREE.TorusGeometry(.19, .014, 8, 32), GOLD2); rim.rotation.x = Math.PI / 2; rim.position.y = .006; o.add(rim); o.scale.multiplyScalar(1.1); return o });
B.leaffx3 = g => trail(g, i => { const S = new THREE.Shape(); S.moveTo(0, -.2); S.bezierCurveTo(.15, -.08, .14, .12, 0, .22); S.bezierCurveTo(-.14, .12, -.15, -.08, 0, -.2);
  const o = new THREE.Group(); const geo = new THREE.ExtrudeGeometry(S, { depth: .012, bevelEnabled: true, bevelSize: .012, bevelThickness: .008, curveSegments: 20 }); const pa = geo.attributes.position; for (let k = 0; k < pa.count; k++) pa.setZ(k, pa.getZ(k) + Math.abs(pa.getX(k)) * .3); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, M(i % 2 ? '#2E8B3E' : '#3FA34D', { roughness: .35, clearcoat: .6 })); m.rotation.x = -Math.PI / 2; o.add(m); const gm = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .004, bevelEnabled: true, bevelSize: .03, bevelThickness: .003, curveSegments: 20 }), GOLD2); gm.rotation.x = -Math.PI / 2; gm.position.y = -.006; o.add(gm); const v = new THREE.Mesh(new THREE.BoxGeometry(.008, .01, .36), M('#3E7A30')); v.position.y = .04; o.add(v);
  for (let k = 0; k < 4; k++) for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.005, .008, .09), M('#3E7A30')); b.position.set(s * .035, .04, -.1 + k * .06); b.rotation.y = s * .8; o.add(b) } return o });

B.icefx3 = g => trail(g, i => { const o = new THREE.Group(); const d = new THREE.Mesh(new THREE.OctahedronGeometry(.12, 0), GEM('#A8D8F8', { transmission: .35, iridescence: 1, emissive: '#6FB0E0', emissiveIntensity: .25 })); d.scale.set(1, .7, 1); d.position.y = .07; o.add(d); const bz = new THREE.Mesh(new THREE.TorusGeometry(.12, .012, 8, 24), GOLD2); bz.rotation.x = Math.PI / 2; bz.position.y = .07; o.add(bz);
  for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; const sp = new THREE.Mesh(new THREE.ConeGeometry(.022, .11, 4), DIAM); sp.position.set(Math.cos(a) * .19, .03, Math.sin(a) * .19); sp.rotation.set(0, 0, 0); sp.lookAt(Math.cos(a) * 2, .03, Math.sin(a) * 2); sp.rotateX(Math.PI / 2); o.add(sp) } return o });
B.sakura6 = g => { B.sakura5(g); g.traverse(o => { if (o.isMesh && o.material && o.material.color) { const c = o.material.color; if (c.r > .85 && c.g > .5 && c.b > .6) { o.material = o.material.clone(); o.material.emissive = c.clone(); o.material.emissiveIntensity = .55 } } });
  const gl = canvasTex(128, 128, (c, w, h) => { const gr = c.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,200,220,.9)'); gr.addColorStop(1, 'rgba(255,200,220,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h) });
  for (const [x, y] of [[.0, 1.75], [.4, 1.05], [-.42, 1.35], [.35, 1.55], [-.3, 1.7]]) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: gl, transparent: true, opacity: .7, depthWrite: false })); sp.scale.setScalar(.75); sp.position.set(x, y, .1); g.add(sp) } };
B.crown1 = g => { crown(g, 0, 0, 0, 1); camDir.set(.2, .35, 1) };
B.squirrel4 = g => { B.squirrel3(g); crown(g, 0, 1.36, .04, .22, -.12) };
B.lion4 = g => { B.lion3(g); crown(g, 0, 1.13, .24, .19, -.25) };

B.musicbox1 = g => { // 珠寶音樂盒
  const W = .9, D = .62, H = .42; const NAV = ENAMEL('#2F4FA8'); const VEL = M('#A3122C', { roughness: .6, sheen: 1, sheenColor: '#FF7A90' });
  const box = new THREE.Group(); box.position.y = .08; g.add(box);
  const rb = (w, h, d, r) => { const S = new THREE.Shape(); S.moveTo(-w / 2 + r, -d / 2); S.lineTo(w / 2 - r, -d / 2); S.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + r); S.lineTo(w / 2, d / 2 - r); S.quadraticCurveTo(w / 2, d / 2, w / 2 - r, d / 2); S.lineTo(-w / 2 + r, d / 2); S.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - r); S.lineTo(-w / 2, -d / 2 + r); S.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + r, -d / 2); const geo = new THREE.ExtrudeGeometry(S, { depth: h, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, curveSegments: 10 }); geo.rotateX(-Math.PI / 2); return geo };
  add(box, rb(W + .06, .06, D + .06, .06), GOLD2, 0, 0, 0);
  add(box, rb(W, H, D, .05), NAV, 0, .06, 0);
  for (const [x, z, w, d] of [[0, -D / 2, W + .06, .07], [0, D / 2, W + .06, .07], [-W / 2, 0, .07, D], [W / 2, 0, .07, D]]) add(box, new THREE.BoxGeometry(w, .04, d), GOLD2, x, .06 + H + .02, z);
  add(box, new THREE.BoxGeometry(W - .04, .02, D - .04), VEL, 0, .06 + H + .03, 0);
  // 金色邊框＋寶石裝飾
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { add(box, new THREE.CylinderGeometry(.03, .03, H + .04, 12), GOLD2, sx * W / 2, .06 + H / 2, sz * D / 2); add(box, new THREE.SphereGeometry(.06, 16, 12), GOLD2, sx * (W / 2 - .02), -.04, sz * (D / 2 - .02)) }
  for (const [x, m] of [[-.28, RUBY], [0, EMER], [.28, SAPH]]) { gem(box, m, x, .06 + H * .5, D / 2 + .03, x ? .045 : .065, x ? 'round' : 'oct') }
  { const C = new THREE.CatmullRomCurve3([[-W / 2 + .06, .1, D / 2 + .02], [W / 2 - .06, .1, D / 2 + .02]].map(p => new THREE.Vector3(...p))); pearlRow(box, C, 18, .018); const C2 = new THREE.CatmullRomCurve3([[-W / 2 + .06, .06 + H - .06, D / 2 + .02], [W / 2 - .06, .06 + H - .06, D / 2 + .02]].map(p => new THREE.Vector3(...p))); pearlRow(box, C2, 18, .018) }
  for (const sx of [-1, 1]) { const fl = new THREE.Group(); fl.position.set(sx * W / 2 + sx * .012, .06 + H / 2, 0); fl.rotation.y = sx * Math.PI / 2; box.add(fl); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; add(fl, new THREE.TorusGeometry(.07, .01, 6, 18, Math.PI * 1.5), GOLD2, Math.cos(a) * .08, Math.sin(a) * .08, 0).rotation.z = a } gem(fl, RUBY, 0, 0, .01, .04, 'round') }
  // 發條鑰匙
  { const kx = W / 2 + .05; add(box, new THREE.CylinderGeometry(.015, .015, .1, 8), GOLD2, kx + .04, .06 + H * .55, 0).rotation.z = Math.PI / 2; const kk = add(box, new THREE.TorusGeometry(.055, .018, 8, 20), GOLD2, kx + .12, .06 + H * .55, 0); kk.rotation.y = Math.PI / 2; const kk2 = add(box, new THREE.TorusGeometry(.055, .018, 8, 20), GOLD2, kx + .12, .06 + H * .55, 0); kk2.rotation.set(0, Math.PI / 2, Math.PI / 2) }
  // 打開的蓋子（內側：大 Logo）
  const lid = new THREE.Group(); lid.position.set(0, .06 + H + .02, -D / 2); lid.rotation.x = -1.95; box.add(lid);
  add(lid, rb(W + .04, .05, D + .04, .06), GOLD2, 0, 0, D / 2); add(lid, rb(W - .02, .03, D - .02, .05), NAV, 0, .05, D / 2);
  add(lid, rb(W - .1, .01, D - .1, .04), VEL, 0, -.01, D / 2);
  logoDisc(lid, 0, -.03, D / 2, .25, 0, Math.PI / 2);
  for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2; add(lid, new THREE.SphereGeometry(.016, 8, 6), PEARL, Math.cos(a) * .285, -.03, D / 2 + Math.sin(a) * .285) }
  // 盒內：旋轉台＋大顆愛心寶石
  const top = .06 + H; add(box, new THREE.CylinderGeometry(.1, .12, .05, 32), GOLD2, 0, top + .05, .2); add(box, new THREE.TorusGeometry(.11, .012, 8, 32), PEARL, 0, top + .075, .2).rotation.x = Math.PI / 2;
  add(box, new THREE.CylinderGeometry(.012, .012, .12, 8), GOLD2, 0, top + .12, .2);
  { const S = new THREE.Shape(); S.moveTo(0, -.12); S.bezierCurveTo(.03, -.07, .14, -.02, .13, .05); S.bezierCurveTo(.12, .13, .03, .13, 0, .06); S.bezierCurveTo(-.03, .13, -.12, .13, -.13, .05); S.bezierCurveTo(-.14, -.02, -.03, -.07, 0, -.12); const hg = new THREE.ExtrudeGeometry(S, { depth: .03, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2, curveSegments: 10 }); hg.center(); const hm = add(box, hg, GEM('#FF5C8A', { emissive: '#FF3D74', emissiveIntensity: .25 }), 0, top + .25, .2); hm.scale.setScalar(.7) }
  // 飄出的金色音符
  const note = (x, y, z, s) => { const n = new THREE.Group(); n.position.set(x, y, z); n.scale.setScalar(s); g.add(n); const hd = add(n, new THREE.SphereGeometry(.05, 16, 12), GOLD2); hd.scale.set(1.3, .9, .6); add(n, new THREE.CylinderGeometry(.01, .01, .22, 8), GOLD2, .055, .11, 0); const fl = add(n, new THREE.BoxGeometry(.08, .025, .015), GOLD2, .09, .2, 0); fl.rotation.z = -.5 };
  note(.38, 1.0, .1, 1); note(.55, 1.25, 0, .8); note(-.42, 1.15, .1, .9);
  camDir.set(.35, .45, 1) };

/* 12-10 陳老闆：真實透光玻璃一畫就多一塊 37MB 專用緩衝（實測），改成一般半透明（同櫃檯玻璃），玻璃感保留、省 37MB */
const noTrans = m => { if (!m || !m.isMaterial || !(m.transmission > 0)) return; const t = m.transmission; m.transmission = 0; m.transparent = true; m.opacity = Math.min(m.opacity ?? 1, 1 - t * .5); m.depthWrite = false; if (m.thickness) m.thickness = 0; m.needsUpdate = true };
export function buildItem(key) { const g = new THREE.Group(); if (!B[key]) return null; try { B[key](g) } catch (e) { console.warn('item', key, e) } g.traverse(o => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(noTrans) }); return g }
export const hasItem = k => !!B[k];

// ---------- v535 放到人物身上（跟預覽 items.html 同一套算法） ----------
const PLACE = {
  stetho3: { neck2: 1, cy: .23, hr2: .085 },
  wand3: { hand: .55, tilt: .35 }, quill3: { hand: .5, tilt: .3 }, scepter: { hand: .6, tilt: .3 },
  pinwheel7: { hand: .6, tilt: .45, out: .05, spin: 1 }, sparkler6: { hand: .6, tilt: .55 }, sparkler6c: { hand: .6, tilt: .55 },
  candycane6: { hand: .45, tilt: .2 }, couplet6: { hand: .55, tilt: .15 },
  lantern6: { hand: .32, hang: .32 }, pumpkin6: { hand: .3, hang: .3 },
  heart4: { flt: .5, at: [-.55, 1.05], str: 1 },
  moneytree6: { flt: .38, at: [-.62, .3] }, bouquet3: { flt: .32, at: [-.62, .3] }, potion3: { flt: .3, at: [-.62, .3] },
  briefcase3: { flt: .3, at: [-.62, .28] }, globe4: { flt: .34, at: [-.62, .3] }, scale3: { flt: .32, at: [-.62, .3] },
  cocoa5: { flt: .28, at: [-.6, .3] }, ramune5: { flt: .3, at: [-.6, .3] }, musicbox1: { flt: .3, at: [-.62, .3] },
  sachet6: { flt: .3, at: [-.6, .3] }, pomelo6: { flt: .28, at: [-.6, .3] }, jsun: { flt: .4, at: [-.62, .32] },
  telescope3: { flt: .55, at: [-.72, 0] },
  sakuraBig: { back: .9, petals: 1 },
};
/* v545 手拿小物統一規則也套用到程式做的小物（金色麥克風、法槌）：握柄下方約 22%、高度約角色六成、往外斜不擋臉 */
export function placeObjOnChibi(ag, item, long = true) {
  const out = new THREE.Group(); out.userData.key = 'obj'; ag.add(out);
  const ab = new THREE.Box3(); { ag.remove(out); ab.setFromObject(ag); ag.add(out) }
  const inv = new THREE.Matrix4().copy(ag.matrixWorld).invert(); ab.applyMatrix4(inv);
  const AH = ab.max.y - ab.min.y, base = ab.min.y, S = AH / 1.3;
  const holder = new THREE.Group(); out.add(holder); holder.add(item); item.updateMatrixWorld(true);
  const ib = new THREE.Box3().setFromObject(item); const ih = ib.max.y - ib.min.y || 1, iw = Math.max(ib.max.x - ib.min.x, ib.max.z - ib.min.z) || 1;
  const k2 = long ? .6 * AH / ih : .36 * AH / Math.max(ih, iw); item.scale.setScalar(k2);
  const gy = long ? ib.min.y + .22 * ih : ib.min.y;
  item.position.set(-((ib.min.x + ib.max.x) / 2) * k2, -gy * k2, -((ib.min.z + ib.max.z) / 2) * k2);
  const hx = -.36 * S, hy = base + .28 * S, hz = .18;
  holder.position.set(long ? hx - .1 * AH : hx - iw * k2 * .45, long ? hy : hy - .04 * AH, hz + .04 * AH);
  holder.rotation.set(long ? -.08 : 0, .3, long ? .42 : 0);
  return out;
}
export function placeOnChibi(ag, key) {
  const P = PLACE[key] || { flt: .3, at: [-.6, .3] }; const item = buildItem(key); if (!item) return null;
  const out = new THREE.Group(); out.userData.key = key; ag.add(out);
  const ab = new THREE.Box3(); { const saved = out.parent; ag.remove(out); ab.setFromObject(ag); ag.add(out) }
  const inv = new THREE.Matrix4().copy(ag.matrixWorld).invert(); ab.applyMatrix4(inv);
  const AH = ab.max.y - ab.min.y, base = ab.min.y, S = AH / 1.3;
  const holder = new THREE.Group(); out.add(holder); holder.add(item);
  const ib = new THREE.Box3().setFromObject(item); const ih = ib.max.y - ib.min.y || 1;
  const hk = P.hand || P.flt || P.back || .3; const k = hk * AH / ih; item.scale.setScalar(k);
  item.position.set(-((ib.min.x + ib.max.x) / 2) * k, -(ib.min.y + (P.grip || 0) * ih) * k, -((ib.min.z + ib.max.z) / 2) * k);
  const Y = y => base + y;
  /* v545 手拿小物統一規則（陳老闆 12-04）：長的握下方、短的托在掌心，大小照比例，不蓋臉 */
  const UNI = !P.neck2 && !P.back && !P.str && !P.hang;
  if (UNI) {
    const iw = Math.max(ib.max.x - ib.min.x, ib.max.z - ib.min.z) || 1, long = !!P.hand || key === 'jsun' || ih / iw >= 2.3;   // 有柄的（魔杖、權杖、仙女棒、向日葵…）一律握柄
    const k2 = long ? .6 * AH / ih : .36 * AH / Math.max(ih, iw); item.scale.setScalar(k2);
    const gy = long ? ib.min.y + .22 * ih : ib.min.y;
    item.position.set(-((ib.min.x + ib.max.x) / 2) * k2, -gy * k2, -((ib.min.z + ib.max.z) / 2) * k2);
    const hx = -.36 * S, hy = Y(.28 * S), hz = .18;
    holder.position.set(long ? hx - .1 * AH : hx - iw * k2 * .45, long ? hy : hy - .04 * AH, hz + .04 * AH);
    holder.rotation.set(long ? -.08 : 0, .3, long ? .42 : 0);   // 長的稍微往外斜，不擋臉；短的托在手心外側
  }
  else if (P.neck2) { holder.visible = false; const V = (x, y, z) => new THREE.Vector3(x * S, Y(y * S), z * S); const CHm = M('#F4F6FA', { metalness: .85, roughness: .22 }), TBm = M('#2346A8', { roughness: .35, clearcoat: .6 }), BKm = M('#222831', { roughness: .5 });
    const r0 = .03 * S, cy = P.cy, zf = .3, HR = P.hr2;
    const C = new THREE.CatmullRomCurve3([V(.17, .34, zf - .02), V(.2, .38, .05), V(0, .4, -.12), V(-.2, .38, .05), V(-.18, .32, zf), V(-.12, cy + .05, zf + .04), V(-.08, cy + HR * .9, zf + .05)]); out.add(new THREE.Mesh(new THREE.TubeGeometry(C, 60, r0, 10), TBm));
    const yj = new THREE.Mesh(new THREE.CylinderGeometry(r0 * 1.3, r0 * 1.1, .05 * S, 14), CHm); yj.position.copy(V(.17, .33, zf - .02)); out.add(yj);
    for (const s of [-1, 1]) { const C2 = new THREE.CatmullRomCurve3([V(.17, .35, zf - .02), V(.2 + s * .03, .3, zf + .02), V(.27 + s * .045, .27, zf + .03), V(.31 + s * .05, .31, zf + .02)]); out.add(new THREE.Mesh(new THREE.TubeGeometry(C2, 20, r0 * .55, 8), CHm)); const t = new THREE.Mesh(new THREE.SphereGeometry(r0 * 1.3, 12, 10), BKm); t.position.copy(V(.31 + s * .05, .315, zf + .02)); out.add(t) }
    const hd = new THREE.Group(); hd.position.copy(V(-.08, cy, zf + .07)); out.add(hd); const R = HR * S;
    { const dm = new THREE.Mesh(new THREE.CylinderGeometry(R, R, R * .42, 40), CHm); dm.rotation.x = Math.PI / 2; hd.add(dm) }
    { const bell = new THREE.Mesh(new THREE.CylinderGeometry(R * .55, R * .4, R * .4, 28), CHm); bell.rotation.x = Math.PI / 2; bell.position.z = -R * .35; hd.add(bell) }
    const tor = new THREE.Mesh(new THREE.TorusGeometry(R, R * .1, 10, 40), GOLD2); tor.position.z = R * .22; hd.add(tor);
    if (typeof logoDisc === 'function') logoDisc(hd, 0, 0, R * .23, R * .85);
  } else if (P.flt) { const [fx, fy] = P.at; holder.position.set(fx * AH, Y(fy * AH), .15); holder.rotation.y = .3; holder.rotation.z = P.tilt || 0; out.userData.bob = holder;
    if (P.str) { const hp = new THREE.Vector3(-.36 * S, Y(.28 * S), .18), bp = new THREE.Vector3(fx * AH, Y(fy * AH), .15); const C = new THREE.CatmullRomCurve3([hp, hp.clone().lerp(bp, .5).add(new THREE.Vector3(.05, 0, 0)), bp]); out.add(new THREE.Mesh(new THREE.TubeGeometry(C, 16, .006 * AH, 5), M('#FFFFFF'))) } }
  else if (P.back) { holder.position.set(0, Y(.3 * AH), -.45 * S);
    if (P.petals) { const pg = new THREE.CircleGeometry(.03 * AH, 5); const pmm = M('#FFC2D4', { emissive: '#FF9DBA', emissiveIntensity: .4, side: 2 }); const pet = new THREE.Group(); out.add(pet); out.userData.petals = pet; for (let i = 0; i < 26; i++) { const a = i * 2.4, rr = .35 * AH + (i % 5) * .06 * AH; const m = new THREE.Mesh(pg, pmm); m.position.set(Math.cos(a) * rr, Y((.05 + (i * .37 % 1) * 1.0) * AH), Math.sin(a) * rr * .6); m.rotation.set(i, i * 2, i * 3); m.scale.set(1, .6, 1); pet.add(m) } } }
  else if (P.hand) { holder.position.set(-.36 * S - (P.out || 0) * AH, Y(.28 * S), .18); holder.rotation.z = P.tilt || 0; holder.rotation.x = -(P.tilt || 0) * .25 + (P.fwd || 0);
    if (P.hang) { const hl = P.hang * AH; const hp = new THREE.Vector3(-.36 * S, Y(.28 * S), .18); const tp = hp.clone().add(new THREE.Vector3(-hl * .62, hl * .78, .12)); holder.position.copy(tp); holder.rotation.set(0, 0, 0);
      out.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(hp, tp), 4, .012 * AH, 8), GOLD2)); const kb = new THREE.Mesh(new THREE.SphereGeometry(.022 * AH, 12, 10), PEARL); kb.position.copy(tp); out.add(kb) } }
  if (P.spin) { let spinner = null; item.traverse(o => { if (!spinner && o.userData && o.userData.spin) spinner = o }); out.userData.spinner = spinner }
  out.traverse(o => { if (o.isMesh) o.castShadow = false });
  return out;
}
export function tickPlaced(out, t) { if (!out) return; const U = out.userData; if (U.bob) U.bob.position.y += Math.sin(t * 2) * .0008; if (U.spinner) U.spinner.rotation.z += .08; if (U.petals) U.petals.rotation.y = t * .25 }
// 跟班：世界高度 h
export function followerModel(key, h) { const g = buildItem(key); if (!g) return null; const b = new THREE.Box3().setFromObject(g); const k = h / ((b.max.y - b.min.y) || 1); g.scale.setScalar(k); g.position.y = -b.min.y * k; const o = new THREE.Group(); o.add(g); o.traverse(m => { if (m.isMesh) m.castShadow = false }); return o }
// 腳印：取預覽裡的單顆腳印當樣板，寬度約 w
export function printTemplates(key, w = .34) { const g = buildItem(key); if (!g) return []; return g.children.slice(1).map(c => { const b = new THREE.Box3().setFromObject(c); const k = w / Math.max(.001, b.max.x - b.min.x, b.max.z - b.min.z); const o = new THREE.Group(); const cc = c.clone(); cc.position.set(0, 0, 0); cc.rotation.y = 0; o.add(cc); o.scale.setScalar(k); return o }) }
