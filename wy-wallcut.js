// 12-10 陳老闆 100 分：室內牆「降下」——擋住鏡頭的那面牆 0.3 秒降到 30 公分高，留牆腳，上面一條 4 公分金邊（模擬市民做法）
// 做法：牆和貼牆裝潢的材質各自複製一份，加一個水平切面；切面高度從牆頂降到牆腳。影子照原本（切面不切影子），也不重新編譯畫面程式。
// 被切掉的部分點不到（射線自動略過）。
const DUR = .3, STUB = .3, CAP_H = .04;
let gold = null;
export function wallCut(T, renderer) {
  renderer.localClippingEnabled = true;
  if (!gold) gold = new T.MeshStandardMaterial({ color: 0xC9A86A, metalness: .55, roughness: .35 });
  // 降下時，牆上方看不見的部分點不到（不會擋到後面的家具）
  const wrapRay = o => { if (!o.isMesh || o.userData.wyCutRay) return; o.userData.wyCutRay = 1; const orig = o.raycast;
    o.raycast = function (rc, out) { const n = out.length; orig.call(this, rc, out); const w = this.userData.wyCutW; if (w && w.p > 0) { const pc = this.userData.wyCutPlane ? this.userData.wyCutPlane.constant : w.plane.constant; for (let i = out.length - 1; i >= n; i--) if (out[i].point.y > pc) out.splice(i, 1) } } };
  const clipMat = (o, plane) => {
    if (o.userData.wyCutPlane === plane) return;
    const src = o.userData.wyCutSrc || o.material; o.userData.wyCutSrc = src;
    const one = m => { if (!m || !m.isMaterial) return m; const c = m.clone(); c.clippingPlanes = [plane]; c.clipShadows = false; return c };
    o.material = Array.isArray(src) ? src.map(one) : one(src);
    o.userData.wyCutPlane = plane;
  };
  // 一面牆：meshes＝牆與貼牆裝潢；box＝牆的世界外框；ax＝牆的薄邊方向 'x' 或 'z'
  /* 12-11 B（陳老闆：醫療館俯角右側一條咖啡色斜槓）：彎的牆段（醫療館弧牆）金邊原本是直盒子（取整段兩端的弦、厚度＝拱高），在圓形邊緣斜著凸出來。
     改成沿弧彎曲的細條：圓心與半徑跟那段弧牆相同（與地板外緣金色圓環同心），內外緣＝牆面最內、最外再各加 3 公分（跟直牆金邊多 6 公分厚度相同），高 4 公分、擺在牆腳高度。 */
  const surfPts = (meshes, isSurf) => { const P = [], v = new T.Vector3(); for (const o of meshes) { if (!o.isMesh || !o.geometry || !isSurf(o)) continue; const pa = o.geometry.attributes && o.geometry.attributes.position; if (!pa) continue; o.updateMatrixWorld(true); const st = Math.max(1, Math.floor(pa.count / 3000)); for (let i = 0; i < pa.count; i += st) { v.fromBufferAttribute(pa, i).applyMatrix4(o.matrixWorld); P.push(v.x, v.z) } } return P };
  const circleFit = P => { /* 最小平方圓（Kåsa）：x²+z²+Dx+Ez+F=0 */ let sx = 0, sz = 0, sxx = 0, szz = 0, sxz = 0, sxr = 0, szr = 0, sr = 0; const n = P.length / 2; if (n < 6) return null;
    for (let i = 0; i < P.length; i += 2) { const x = P[i], z = P[i + 1], r = x * x + z * z; sx += x; sz += z; sxx += x * x; szz += z * z; sxz += x * z; sxr += x * r; szr += z * r; sr += r }
    const A = [[sxx, sxz, sx], [sxz, szz, sz], [sx, sz, n]], b = [-sxr, -szr, -sr]; const det = M => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
    const d = det(A); if (Math.abs(d) < 1e-9) return null; const col = (k) => A.map((row, i) => row.map((v, j) => j === k ? b[i] : v)); const D = det(col(0)) / d, E = det(col(1)) / d, F = det(col(2)) / d;
    const cx = -D / 2, cz = -E / 2, r2 = cx * cx + cz * cz - F; if (!(r2 > 0)) return null; return { x: cx, z: cz, r: Math.sqrt(r2) } };
  const arcCap = (P, C, y) => { if (!C || P.length < 4) return null; let ref = 0; { let mx = 0, mz = 0; for (let i = 0; i < P.length; i += 2) { mx += P[i] - C.x; mz += P[i + 1] - C.z } ref = Math.atan2(mz, mx) }
    let a0 = 1e9, a1 = -1e9, r0 = 1e9, r1 = 0; for (let i = 0; i < P.length; i += 2) { const dx = P[i] - C.x, dz = P[i + 1] - C.z, r = Math.hypot(dx, dz); let a = Math.atan2(dz, dx) - ref; while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; if (a < a0) a0 = a; if (a > a1) a1 = a; if (r < r0) r0 = r; if (r > r1) r1 = r }
    if (!(a1 > a0) || a1 - a0 > Math.PI) return null; r0 -= .03; r1 += .03; const seg = Math.max(4, Math.ceil((a1 - a0) * r1 / .25)), sh = new T.Shape();
    for (let k = 0; k <= seg; k++) { const a = ref + a0 + (a1 - a0) * k / seg; const px = r1 * Math.cos(a), py = -r1 * Math.sin(a); k ? sh.lineTo(px, py) : sh.moveTo(px, py) }
    for (let k = seg; k >= 0; k--) { const a = ref + a0 + (a1 - a0) * k / seg; sh.lineTo(r0 * Math.cos(a), -r0 * Math.sin(a)) }
    const g = new T.ExtrudeGeometry(sh, { depth: CAP_H, bevelEnabled: false, curveSegments: 1 }); g.rotateX(-Math.PI / 2); const m = new T.Mesh(g, gold); m.position.set(C.x, y, C.z); m.userData.wyArcCap = 1; return m };
  const make = (meshes, box, ax, parent, noStub, arc) => {   // arc：彎的牆段所在圓 {x,z}（醫療館弧牆由 wy-cam 傳入）   // noStub：整面降到地面、不留牆腳與金邊（醫療館圓弧裡面的直板）
    const y0 = box.min.y, top = box.max.y + .05, stubY = y0 + STUB;
    const plane = new T.Plane(new T.Vector3(0, -1, 0), top + 100);
    // 12-10：牆面本身降到 30 公分留牆腳；牆上的東西（書櫃、裝飾）整個降到地面，不會留下一截一截的鋸齒
    const plane2 = new T.Plane(new T.Vector3(0, -1, 0), top + 100);
    const H = box.max.y - box.min.y, Lw = Math.max(box.max.x - box.min.x, box.max.z - box.min.z);
    let W0 = null;   // 12-10：斜放的牆世界外框較厚，會被誤判成牆上裝飾而整面降到地板、沒有牆腳 → 一個牆面都認不出來時，第一個（醫療館傳進來的一定是牆本身）當牆面
    const isSurf = o => { if (o === W0) return true; const b = new T.Box3().setFromObject(o), sz = b.getSize(new T.Vector3()); return sz.y >= H * .75 && Math.max(sz.x, sz.z) >= Lw * .45 && Math.min(sz.x, sz.z) <= .7 };
    /* 18:22 第3線實測：醫療館斜放的弧牆段外框厚度超過 0.7，被當成裝飾，反而用書櫃側板做金邊（地上兩塊小金方片）→ 第一個物件只要夠高、夠長，就認定是牆面 */
    { const m0 = meshes[0]; if (m0 && m0.isMesh) { const b0 = new T.Box3().setFromObject(m0), z0 = b0.getSize(new T.Vector3()); if (!meshes.some(o => o.isMesh && isSurf(o)) || (z0.y >= H * .75 && Math.max(z0.x, z0.z) >= Lw * .45)) W0 = m0 } }
    for (const o of meshes) if (o.isMesh) clipMat(o, !noStub && isSurf(o) ? plane : plane2);
    const sx = box.max.x - box.min.x, sz = box.max.z - box.min.z;
    let cap = null; const c = box.getCenter(new T.Vector3());
    if (!noStub && arc) { try { cap = arcCap(surfPts(meshes.slice(0, 1), () => true), arc, stubY) } catch (e) { cap = null } }   /* 12-11 三線（醫療館地上金色寬片）：沿弧金邊只量弧牆段本身（meshes[0]，wy-cam 一定把牆放第一個）。原本連貼牆裝飾裡夠高夠寬、被當成牆面的（Logo 背板三片、Logo 點擊框）也算進去，中間那段金邊從牆往內長到 1.57 米寬（半徑 11.08～12.65）鋪在地上 */   /* 12-11 B：彎的牆段＝沿弧金邊 */
    // 12-10：斜放的牆（醫療館圓弧一段一段）金邊要順著那段牆的方向，不能是正方向的盒子
    const s0 = meshes.find(o => o.isMesh && o.geometry && isSurf(o));
    if (!cap && s0) { s0.updateMatrixWorld(true); const q = new T.Quaternion(), sc = new T.Vector3(), ps = new T.Vector3(); s0.matrixWorld.decompose(ps, q, sc); const yaw = new T.Euler().setFromQuaternion(q, 'YXZ').y, sn = Math.abs(Math.sin(yaw)), cs = Math.abs(Math.cos(yaw));
      if (sn > .02 && cs > .02) { if (!s0.geometry.boundingBox) s0.geometry.computeBoundingBox(); const gb = s0.geometry.boundingBox, lx = (gb.max.x - gb.min.x) * Math.abs(sc.x), lz = (gb.max.z - gb.min.z) * Math.abs(sc.z);
        cap = new T.Mesh(new T.BoxGeometry(lx < lz ? lx + .06 : lx, CAP_H, lz <= lx ? lz + .06 : lz), gold); const wc = gb.getCenter(new T.Vector3()).applyMatrix4(s0.matrixWorld);
        cap.position.set(wc.x, stubY + CAP_H / 2, wc.z); cap.quaternion.setFromEuler(new T.Euler(0, yaw, 0, 'YXZ')) } }
    // 12-10 第3線實測：牆合併後（形狀已是世界座標、沒有旋轉）斜放的那段讀不到方向，金邊變成橫跨地板的直條 → 直接從牆面頂點算出走向、長度、厚度
    if (!cap) { const P = [], v = new T.Vector3(); for (const o of meshes) { if (!o.isMesh || !o.geometry || !isSurf(o)) continue; const pa = o.geometry.attributes && o.geometry.attributes.position; if (!pa) continue; o.updateMatrixWorld(true); const st = Math.max(1, Math.floor(pa.count / 3000)); for (let i = 0; i < pa.count; i += st) { v.fromBufferAttribute(pa, i).applyMatrix4(o.matrixWorld); P.push(v.x, v.z) } }
      if (P.length >= 8) { let mx = 0, mz = 0; const n = P.length / 2; for (let i = 0; i < P.length; i += 2) { mx += P[i]; mz += P[i + 1] } mx /= n; mz /= n; let cxx = 0, czz = 0, cxz = 0; for (let i = 0; i < P.length; i += 2) { const dx = P[i] - mx, dz = P[i + 1] - mz; cxx += dx * dx; czz += dz * dz; cxz += dx * dz }
        const th = .5 * Math.atan2(2 * cxz, cxx - czz), ux = Math.cos(th), uz = Math.sin(th);
        const sn = Math.abs(uz), cs = Math.abs(ux);
        if (sn > .02 && cs > .02) { let t0 = 1e9, t1 = -1e9, n0 = 1e9, n1 = -1e9; for (let i = 0; i < P.length; i += 2) { const dx = P[i] - mx, dz = P[i + 1] - mz, t = dx * ux + dz * uz, m = -dx * uz + dz * ux; if (t < t0) t0 = t; if (t > t1) t1 = t; if (m < n0) n0 = m; if (m > n1) n1 = m }
          const tc = (t0 + t1) / 2, nc = (n0 + n1) / 2;
          /* 12-11 B：主軸擬合後厚度（拱高）遠大於牆厚＝彎的牆段（合併過、讀不到方向的弧牆）→ 改用擬合出的圓做沿弧金邊 */ if (n1 - n0 > .45) { try { const C = circleFit(P); if (C && C.r > 1 && C.r < 60) cap = arcCap(P, C, stubY) } catch (e) { cap = null } }
          if (!cap) {
          cap = new T.Mesh(new T.BoxGeometry(t1 - t0, CAP_H, (n1 - n0) + .06), gold);
          cap.position.set(mx + ux * tc - uz * nc, stubY + CAP_H / 2, mz + uz * tc + ux * nc); cap.rotation.set(0, -th, 0) } } } }
    if (!cap) { cap = new T.Mesh(new T.BoxGeometry(ax === 'x' ? sx + .06 : sx, CAP_H, ax === 'z' ? sz + .06 : sz), gold); cap.position.set(c.x, stubY + CAP_H / 2, c.z) }
    cap.visible = false; cap.castShadow = false; cap.receiveShadow = true;
    cap.userData.wyCutCap = 1; cap.raycast = () => { };
    if (parent) { parent.updateMatrixWorld(true); cap.updateMatrixWorld(true); parent.attach(cap) }   // 12-10：父層有旋轉／縮放（3F）時，金邊仍擺在世界座標正確位置，不會歪成斜條
    const W = { meshes, plane, plane2, isSurf: noStub ? (() => false) : isSurf, top, stubY, y0, cap, p: 0, want: 0, ax, box, noStub: !!noStub };
    for (const o of meshes) { o.userData.wyCutW = W; wrapRay(o) }
    return W;
  };
  const ease = x => 1 - Math.pow(1 - x, 3);   // 先快後慢
  const tick = (W, dt) => {
    if (W.p === W.want) return;
    W.p = W.want > W.p ? Math.min(1, W.p + dt / DUR) : Math.max(0, W.p - dt / DUR);
    const e = ease(W.p);
    W.plane.constant = W.p <= 0 ? W.top + 100 : W.top + (W.stubY - W.top) * e;
    W.plane2.constant = W.p <= 0 ? W.top + 100 : W.top + (W.y0 - .05 - W.top) * e;   // 12-10：牆上的東西整個收乾淨，地上不留 1 公分的薄片
    W.cap.visible = !W.noStub && W.p > .02;
  };
  const free = W => { try { W.cap.parent && W.cap.parent.remove(W.cap); W.cap.geometry.dispose() } catch (e) { } };
  const add = (W, meshes) => { for (const o of meshes) if (o.isMesh && !W.meshes.includes(o)) { clipMat(o, W.isSurf(o) ? W.plane : W.plane2); W.meshes.push(o); o.userData.wyCutW = W; wrapRay(o) } };
  return { make, tick, free, add };
}
