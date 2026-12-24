// v545 開箱紀念照（12-04 定稿）：揭曉那一刻就是紀念照
// 背景是那座島的建築（Logo 完整露出），訪客與幫忙開蛋的同仁站兩側；寶物由角色手拿，拿不了的（相框、動作…）放在身旁小金台
// 有法度章在右上角；等圖全部載入才拍；照片是方形，收進存證寫真館；分享時才合成完整紀念卡（本店限定為金色＋斜帶）
import * as THREE from 'three';
import { buildChibi } from './chibi-avatar.en.js?v=944e';
import { CHIBI_STAFF } from './staff.en.js?v=510';
const IX = { castle: 0, lit: 1, med: 2, fam: 3, biz: 4, know: 5 };
const HOST = { castle: 1, lit: 1, med: 3, fam: 2, biz: 0, know: 2 };   // 跟扭蛋開蛋的同仁一樣
const img = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s });
function plate(text) { const c = document.createElement('canvas'); c.width = 256; c.height = 72; const q = c.getContext('2d'); q.fillStyle = '#1A2A66'; q.beginPath(); q.roundRect(4, 6, 248, 60, 18); q.fill(); q.lineWidth = 4; q.strokeStyle = '#E8C46A'; q.stroke(); q.fillStyle = '#FFE7B0'; q.font = '900 30px WYRound'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(String(text).slice(0, 7), 128, 38); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t }
/* island：島代號；hold(inner)：把寶物放到角色手上（可回傳 Promise）；stand：拿不了的寶物名稱（放小金台） */
export async function memoShot({ island = 'castle', hold = null, stand = '' } = {}) {
  const N = 900; const bg = await img('ph-fb-' + (IX[island] ?? 0) + '.jpg?v=542'); const seal = await img('wy-seal-red.png').catch(() => null);
  try { await document.fonts.ready } catch (e) { }
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(N, N, false); R.outputColorSpace = THREE.SRGBColorSpace; R.setClearColor(0, 0);
  const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight('#FFFFFF', '#C8B8A0', 2.2)); const dl = new THREE.DirectionalLight('#FFF4E0', 1.8); dl.position.set(3, 6, 5); sc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 100); cam.position.set(0, 1.1, 11.2); cam.lookAt(0, 1.5, 0);
  const out = document.createElement('canvas'); out.width = out.height = N; const g = out.getContext('2d');
  const disp = [];
  try {
    const me = buildChibi(THREE, Object.assign({}, window.wyAvatarProfile || {})); me.group.position.set(-1.5, 0, 0); me.group.rotation.y = .3; sc.add(me.group); me.tick(1000);
    const st = buildChibi(THREE, Object.assign({}, CHIBI_STAFF[HOST[island] ?? 1])); st.group.position.set(1.55, 0, -.2); st.group.rotation.y = -.35; sc.add(st.group); st.tick(1000);
    sc.updateMatrixWorld(true);
    if (hold) { try { await hold(me.group.children[0] || me.group) } catch (e) { console.warn('memo hold', e) } }
    if (stand) { const p = new THREE.Group(); p.position.set(-2.55, 0, .5); sc.add(p); const GM = new THREE.MeshStandardMaterial({ color: '#E8C072', metalness: .55, roughness: .3 });
      const a = new THREE.Mesh(new THREE.CylinderGeometry(.34, .4, .5, 24), GM); a.position.y = .25; p.add(a); const b = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .06, 24), GM); b.position.y = .53; p.add(b);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: plate(stand), transparent: true })); sp.scale.set(.95, .27, 1); sp.position.y = .82; p.add(sp); disp.push(sp.material.map) }
    me.tick(1016); st.tick(1016); R.render(sc, cam);
    // 背景：島的建築照，取上半部讓 Logo 完整露出
    const s = N / bg.width; g.drawImage(bg, 0, -bg.height * s * .06, N, bg.height * s);
    g.fillStyle = 'rgba(0,0,0,.16)'; for (const [x, z, w] of [[-1.5, 0, N * .11], [1.55, -.2, N * .1]]) { const v = new THREE.Vector3(x, 0, z).project(cam); g.beginPath(); g.ellipse((v.x * .5 + .5) * N, (-v.y * .5 + .5) * N, w, N * .02, 0, 0, 7); g.fill() }
    g.drawImage(R.domElement, 0, 0);
    if (seal) { g.save(); g.translate(N * .86, N * .13); g.rotate(-.24); g.drawImage(seal, -N * .1, -N * .1, N * .2, N * .2); g.restore() }
  } finally { try { sc.traverse(o => { if (o.geometry) o.geometry.dispose() }); disp.forEach(t => t.dispose()); R.dispose(); R.forceContextLoss && R.forceContextLoss() } catch (e) { } }
  return out;
}
/* v545 環球之夜「今晚的貴賓」：訪客角色揮手（透明背景） */
export async function guestShot() {
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(480, 600, false); R.outputColorSpace = THREE.SRGBColorSpace; R.setClearColor(0, 0);
  const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight('#FFFFFF', '#C8B8A0', 2.4)); const dl = new THREE.DirectionalLight('#FFF4E0', 1.6); dl.position.set(3, 6, 5); sc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 480 / 600, .1, 100); cam.position.set(0, 1.3, 8.4); cam.lookAt(0, .95, 0);
  const c = document.createElement('canvas'); c.width = 480; c.height = 600;
  try { const ch = buildChibi(THREE, Object.assign({}, window.wyAvatarProfile || {})); ch.group.rotation.y = .15; sc.add(ch.group); ch.tick(1000);
    if (ch.gesture) { const prev = window.__wyCamRef; window.__wyCamRef = cam; ch.gesture('wave', { side: 1 }); for (let i = 1; i <= 50; i++) ch.tick(1000 + i * 16); window.__wyCamRef = prev }
    R.render(sc, cam); c.getContext('2d').drawImage(R.domElement, 0, 0) } catch (e) { console.warn('guest', e) }
  finally { try { sc.traverse(o => { if (o.geometry) o.geometry.dispose() }); R.dispose(); R.forceContextLoss && R.forceContextLoss() } catch (e) { } }
  return c;
}
