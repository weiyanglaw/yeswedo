// v526 2F 收藏櫃：扭到的服裝變成小公仔擺在格子裡，沒拿到是灰色剪影＋「？」名牌
// 上三層：15 套主服裝；最下兩層：季節與節日服裝
// 省記憶體：公仔不放真的 3D 人物，而是進 2F 時用同一個畫面引擎把每套服裝拍成小立牌，全部放在一張圖裡（約 5MB）
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export function buildCabinet(o) {
  const { THREE: T, renderer, parent, pos, ry = 0, scale = 1, items, buildChibi, owned } = o;
  const G = new T.Group(); G.position.set(...pos); G.rotation.y = ry; G.scale.setScalar(scale); G.userData.wyNoMerge = 1; parent.add(G);
  const M = (c, x = {}) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .4, metalness: 0 }, x));
  const GOLD = M('#E6B94F', { metalness: .6, roughness: .28 }), BODY = M('#1F2E6E', { roughness: .35 }), BACK = M('#2A7F93', { roughness: .55 });
  const add = (g, m, x = 0, y = 0, z = 0, p = G) => { const k = new T.Mesh(g, m); k.position.set(x, y, z); p.add(k); return k };
  const RB = (w, h, d, r, m, x, y, z) => add(new RoundedBoxGeometry(w, h, d, 3, r), m, x, y, z);
  const txt = (s, op = {}) => { const cv = document.createElement('canvas'); cv.width = op.w || 256; cv.height = op.h || 64; const g = cv.getContext('2d'); if (op.bg) { g.fillStyle = op.bg; g.beginPath(); g.roundRect(3, 3, cv.width - 6, cv.height - 6, (cv.height - 6) / 2); g.fill(); g.strokeStyle = op.bd || '#C9963C'; g.lineWidth = 4; g.stroke() } g.fillStyle = op.c || '#3A2A18'; g.font = `800 ${op.fs || 30}px "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, cv.width / 2, cv.height / 2 + 2); const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; return t };
  const CW = 3.6, CH = 4.6, CD = .75, COLS = 8, CWp = 128, CHp = 176;
  // 櫃體：寶藍亮漆＋金色線條、湖水青背板、圓弧頂（不用木頭）
  RB(CW, CH, .1, .04, BODY, 0, CH / 2, -CD / 2 + .05); add(new T.PlaneGeometry(CW - .3, CH - .4), BACK, 0, CH / 2, -CD / 2 + .11);
  for (const sx of [-1, 1]) { RB(.16, CH, CD, .05, BODY, sx * (CW / 2 - .08), CH / 2, 0); RB(.07, CH + .1, .07, .03, GOLD, sx * (CW / 2 + .01), CH / 2, CD / 2) }
  RB(CW + .16, .22, CD + .16, .06, BODY, 0, .11, 0); RB(CW + .2, .06, CD + .2, .03, GOLD, 0, .23, 0); RB(CW + .1, .12, CD + .1, .04, BODY, 0, CH, 0); RB(CW + .14, .04, CD + .14, .02, GOLD, 0, CH + .07, 0);
  { const sh = new T.Shape(); sh.moveTo(-CW / 2, 0); sh.lineTo(CW / 2, 0); sh.lineTo(CW / 2, .18); sh.quadraticCurveTo(0, .95, -CW / 2, .18); sh.lineTo(-CW / 2, 0); const eg = new T.ExtrudeGeometry(sh, { depth: CD * .8, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2 }); eg.translate(0, 0, -CD * .4); add(eg, BODY, 0, CH + .06, 0);
    const arc = []; for (let i = 0; i <= 24; i++) { const t = i / 24, x = -CW / 2 + CW * t; arc.push(new T.Vector3(x, CH + .06 + .18 + (1 - Math.pow(2 * t - 1, 2)) * .58, CD * .42)) } add(new T.TubeGeometry(new T.CatmullRomCurve3(arc), 40, .025, 6), GOLD) }
  const plq = add(new T.PlaneGeometry(1.5, .38), new T.MeshBasicMaterial({ map: txt('我的收藏櫃', { bg: '#1F2E5C', c: '#F6E3B0', fs: 34 }), transparent: true }), 0, CH + .38, CD * .43);
  const seal = add(new T.CircleGeometry(.24, 32), new T.MeshBasicMaterial({ map: txt('有法度', { w: 128, h: 128, fs: 30, c: '#FFF6E0', bg: '#B8282E', bd: '#E6B94F' }), transparent: true }), CW / 2 - .32, CH + .32, CD * .45); seal.visible = false;
  // 格子：上三層 5/4/4 主服裝；下兩層季節與節日
  const main = items.filter(x => x.grp === 'main'), more = items.filter(x => x.grp !== 'main');
  const rows = [main.slice(0, 5), main.slice(5, 10), main.slice(10, 15), more.slice(0, 6), more.slice(6, 12)];
  const rh = (CH - .5) / rows.length; const slots = [];
  rows.forEach((L, ri) => {
    const y = CH - .3 - (ri + 1) * rh; RB(CW - .3, .05, CD - .1, .02, GOLD, 0, y, 0);
    if (ri === 3) add(new T.PlaneGeometry(1.1, .2), new T.MeshBasicMaterial({ map: txt('季節與節日', { bg: '#FFF6E0', c: '#5A3A18', fs: 30 }), transparent: true }), 0, y + rh - .06, -CD / 2 + .13);
    const n = Math.max(L.length, 4), sp = (CW - .45) / n;
    L.forEach((it, k) => { const x = -(CW - .45) / 2 + sp * (k + .5) + (n - L.length) * sp / 2; add(new T.CylinderGeometry(.16, .18, .05, 24), GOLD, x, y + .05, .05); slots.push({ it, x, y: y + .07, w: Math.min(sp * .95, (rh - .12) * CWp / CHp), h: rh * .78 }) });
  });
  { const gl = add(new T.PlaneGeometry(CW - .3, CH - .3), new T.MeshPhysicalMaterial({ color: '#EAF6FA', transparent: true, opacity: .08, roughness: .05, clearcoat: 1, depthWrite: false }), 0, CH / 2, CD / 2 + .01); gl.renderOrder = 9 }
  // 公仔立牌圖（8 欄 × 4 列，每格 128×256）
  const ROWS = Math.ceil(slots.length / COLS);
  const rt = new T.WebGLRenderTarget(COLS * CWp, ROWS * CHp, { samples: 0 }); rt.texture.colorSpace = T.SRGBColorSpace;
  const mOwn = new T.MeshBasicMaterial({ map: rt.texture, transparent: true, alphaTest: .4, toneMapped: false });
  const mLock = new T.MeshBasicMaterial({ map: rt.texture, transparent: true, alphaTest: .4, color: '#9A9AA3' });
  mLock.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb = vec3(.60,.61,.66);') };
  const cards = slots.map((s, i) => {
    const c = i % COLS, r = Math.floor(i / COLS); const geo = new T.PlaneGeometry(s.w, s.w * CHp / CWp); const uv = geo.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setXY(k, (c + uv.getX(k)) / COLS, 1 - (r + 1 - uv.getY(k)) / ROWS);
    const m = add(geo, mLock, s.x, s.y + s.w * CHp / CWp / 2, .05); const lb = add(new T.PlaneGeometry(.5, .12), new T.MeshBasicMaterial({ transparent: true }), s.x, s.y - .05, CD / 2 - .03); return { m, lb, s, own: null };
  });
  let drawn = false;
  const shoot = async () => { // 每套服裝拍一張小立牌（拍完立刻釋放 3D 人物）
    const sc = new T.Scene(); sc.add(new T.HemisphereLight('#ffffff', '#e8d8c0', 1.4)); const dl = new T.DirectionalLight('#ffffff', 1.6); dl.position.set(2, 4, 6); sc.add(dl);
    const cam = new T.PerspectiveCamera(30, CWp / CHp, .1, 50); cam.position.set(0, 1.0, 6.2); cam.lookAt(0, .95, 0);
    const prev = renderer.getRenderTarget(), pc = new T.Color(), pa = renderer.getClearAlpha(); renderer.getClearColor(pc);
    rt.scissorTest = false; rt.viewport.set(0, 0, rt.width, rt.height); renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.clear();
    for (let i = 0; i < slots.length; i++) {
      const it = slots[i].it; let ch; try { ch = buildChibi(T, { gender: i % 2 ? 'female' : 'male', hair: i % 2 ? 'bob' : 'short', hairColor: ['brown', 'black', 'chestnut'][i % 3], skin: 'fair', fit: (i % 2 && it.fitB) ? it.fitB : it.fit }).group } catch (e) { continue }
      ch.updateMatrixWorld(true); const bb = new T.Box3().setFromObject(ch), bc = bb.getCenter(new T.Vector3()), bs = bb.getSize(new T.Vector3()); const fit = Math.max(bs.y / 2 / Math.tan(15 * Math.PI / 180), bs.x / 2 / Math.tan(15 * Math.PI / 180) / cam.aspect) * 1.06 + bs.z / 2; cam.position.set(bc.x, bc.y + bs.y * .04, bc.z + fit); cam.lookAt(bc.x, bc.y, bc.z);
      sc.add(ch); const c = i % COLS, r = Math.floor(i / COLS); const x = c * CWp, y = (ROWS - 1 - r) * CHp;
      rt.viewport.set(x, y, CWp, CHp); rt.scissor.set(x, y, CWp, CHp); rt.scissorTest = true; renderer.setRenderTarget(rt); renderer.render(sc, cam);
      sc.remove(ch); ch.traverse(q => { if (q.geometry) q.geometry.dispose(); if (q.material) (Array.isArray(q.material) ? q.material : [q.material]).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) m[k].dispose(); m.dispose() }) });
      if (i % 3 === 2) { renderer.setRenderTarget(prev); await new Promise(r => setTimeout(r, 0)); }
    }
    rt.scissorTest = false; renderer.setRenderTarget(prev); renderer.setClearColor(pc, pa); drawn = true;
  };
  const refresh = () => {
    const own = owned(); let allMain = true;
    cards.forEach(c => { const o = own.has(c.s.it.id); if (c.s.it.grp === 'main' && !o) allMain = false; if (c.own === o) return; c.own = o; c.m.material = o ? mOwn : mLock; const old = c.lb.material.map; c.lb.material.map = txt(o ? c.s.it.name : '？', { bg: o ? '#FFF6E0' : '#D9D9DF', c: o ? '#5A3A18' : '#7A7A84', fs: c.s.it.name.length > 5 && o ? 22 : 28, bd: o ? '#C9963C' : '#A8A8B0' }); c.lb.material.needsUpdate = true; if (old) old.dispose() });
    seal.visible = allMain; plq.material.map.dispose(); plq.material.map = txt(allMain ? '收藏櫃・全部收齊' : '我的收藏櫃', { bg: allMain ? '#E8C072' : '#1F2E5C', c: allMain ? '#1F2E5C' : '#F6E3B0', fs: 32 }); plq.material.needsUpdate = true;
  };
  return { group: G, rt, renderer, async show() { if (!drawn) await shoot(); refresh() }, refresh };
}
