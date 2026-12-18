// 12-18 陳老闆：島上、各館、城堡裡點四位同仁（林律師、夢奇奇、薪水掌門人、哈姆太郎）都要有反應——
// 同仁轉身面向訪客、輕跳一下，角落講一句話（用全站同一個角落說話框）。知識島裡面不做。
// 獨立一支：只讀點擊位置、不攔截任何點擊、不改場景裡的東西（只轉同仁方向、跳一下會回原位）。
import * as THREE from 'three';
const NAMES = { '林柏均律師': 0, '林律師': 0, '夢奇奇飼養者': 1, '哈姆太郎': 2, '薪水掌門人': 3 };
const LINES = [
  ['有法度，我們一起想辦法！', '台灣、美國的事，都可以找我。', '先把事情講清楚，答案就近了。', '別急，一步一步來。'],
  ['嗨！今天想逛哪一座島？', '有問題就說，我都記下來了！', '扭蛋機在等你喔！', '逛累了？城堡 1F 有咖啡。'],
  ['嗨！知識島的題目你闖過了嗎？', '我在研究新的法律小知識！', '答對題目會有驚喜喔！', '有法度，Yes, we do！'],
  ['合約要看清楚，簽了再後悔就晚了。', '薪水的事，我最清楚。', '數字不會騙人，條款也是。', '老闆，今天加薪嗎？']
];
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
let down = null, lastAt = 0;
const busy = new WeakSet();
function nameOf(o) { for (let q = o; q; q = q.parent) { const l = q.userData && q.userData.label; if (l && NAMES[l] !== undefined) return l } return null }
function staffRootOf(o) { let r = null; for (let q = o; q; q = q.parent) if (q.userData && q.userData.chibi) r = q; return r }
function view() {
  const G = window.__wyGame; if (!G) return null;
  if (window.__wyMagicOn || window.__wyIsleOff || window.__wyDomeOn) return null;
  try {
    if (G.inside()) {
      const rm = G.room();
      if (rm === 5) return null;               // 知識島裡面不做
      if (rm) { const rv = G.roomView(); return rv ? { scene: rv.scene, camera: rv.camera } : null }
      const c = G.cams(); return c && c.roomRoot && c.officeCam ? { scene: c.roomRoot, camera: c.officeCam } : null
    }
    const c = G.cams(); let root = G.actor(); while (root && root.parent) root = root.parent;
    return root && c.camera ? { scene: root, camera: c.camera } : null
  } catch (e) { return null }
}
function react(root, nm) {
  const G = window.__wyGame; const idx = NAMES[nm];
  // 角落說話
  try { const L = LINES[idx]; window.wyCornerSay && window.wyCornerSay(idx, L[Math.floor(Math.random() * L.length)], 3200) } catch (e) { }
  if (busy.has(root)) return; busy.add(root);
  // 轉身面向訪客＋輕跳一下（0.5 秒轉、跳 0.35 秒，跳完回原高度）
  let target = null;
  try { const a = G.actor(); const me = root.getWorldPosition(tmp); const you = (window.__wyRoomWalk && window.__wyRoomWalk.actor && G.inside() && G.room()) ? window.__wyRoomWalk.actor.getWorldPosition(tmp2) : (a && a.getWorldPosition(tmp2)); if (you) { const yaw = Math.atan2(you.x - me.x, you.z - me.z); const pw = new THREE.Quaternion(); if (root.parent) root.parent.getWorldQuaternion(pw); const pe = new THREE.Euler().setFromQuaternion(pw, 'YXZ'); target = yaw - pe.y } } catch (e) { }
  const y0 = root.position.y, r0 = root.rotation.y; let d = target === null ? 0 : ((target - r0 + Math.PI * 3) % (Math.PI * 2)) - Math.PI; const t0 = performance.now();
  const step = () => {
    const t = (performance.now() - t0) / 1000;
    const k = Math.min(1, t / .5), e = 1 - Math.pow(1 - k, 3);
    root.rotation.y = r0 + d * e;
    const h = t < .35 ? Math.sin(t / .35 * Math.PI) * .18 : 0; root.position.y = y0 + h;
    if (t < .6) requestAnimationFrame(step); else { root.position.y = y0; setTimeout(() => busy.delete(root), 1500) }
  };
  requestAnimationFrame(step);
}
function onUp(e) {
  if (!down) return; const d = down; down = null;
  if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 10 || performance.now() - d.t > 450) return;
  if (!(e.target && e.target.tagName === 'CANVAS')) return;
  if (window.wyModalOpen && window.wyModalOpen()) return;
  if (performance.now() - lastAt < 600) return;
  const V = view(); if (!V) return;
  const cv = e.target.getBoundingClientRect();
  v2.set((e.clientX - cv.left) / cv.width * 2 - 1, -(e.clientY - cv.top) / cv.height * 2 + 1);
  const list = [];
  V.scene.traverse(o => { if (o.userData && o.userData.chibi && o.visible !== false && nameOf(o)) list.push(o) });
  if (!list.length) return;
  ray.setFromCamera(v2, V.camera);
  const hit = ray.intersectObjects(list, true).find(h => h.object.visible !== false);
  if (!hit) return;
  const nm = nameOf(hit.object), root = staffRootOf(hit.object); if (!nm || !root) return;
  lastAt = performance.now(); react(root, nm);
}
export function setupStaffTap() {
  if (window.__wyStaffTap) return; window.__wyStaffTap = 1;
  addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() } }, { passive: true, capture: true });
  addEventListener('pointerup', e => { try { onUp(e) } catch (err) { } }, { passive: true, capture: true });
}
setupStaffTap();
