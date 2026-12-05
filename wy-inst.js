// 測試用：同樣的花草，改成「一個形狀畫很多次」(InstancedMesh)，外觀不變
export function instancify(T, list, parent, min = 3) {
  parent.updateMatrixWorld(true); const inv = new T.Matrix4().copy(parent.matrixWorld).invert();
  const G = new Map();
  for (const o of list) { if (!o.parent) continue; let hid = false; for (let q = o; q; q = q.parent) if (q.visible === false) { hid = true; break } if (hid) continue; const g = o.geometry; const k = g.type + JSON.stringify(g.parameters || g.uuid) + '|' + o.material.uuid; if (!G.has(k)) G.set(k, []); G.get(k).push(o) }
  let n0 = 0, made = 0; const m = new T.Matrix4();
  for (const [, L] of G) { if (L.length < min) continue; const im = new T.InstancedMesh(L[0].geometry, L[0].material, L.length);
    L.forEach((o, i) => { o.updateWorldMatrix(true, false); m.multiplyMatrices(inv, o.matrixWorld); im.setMatrixAt(i, m) });
    im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.userData.veg = 1; im.castShadow = L[0].castShadow; im.receiveShadow = L[0].receiveShadow; parent.add(im);
    L.forEach((o, i) => { o.parent.remove(o); if (i) o.geometry.dispose() }); n0 += L.length; made++ }
  return [n0, made];
}
