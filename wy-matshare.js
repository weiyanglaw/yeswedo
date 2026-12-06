// v554 閃退根本修正：一模一樣的材質（顏色、亮度、質感、貼圖、彎曲效果全部相同）只留一份共用。
// 手機每多一個材質就要多存一份設定，全站原本 3,739 個材質裡只有約 1,483 種不同，重複的合成一份，畫面不變。
// 跟「合併零件」用同一套安全規則：能點、會動、有名字、透明、節慶裝飾、人物、門等一律不動。
const OK_KEYS = new Set(['wyZfix', 'wyZ509', 'officeZone', 'wyTess', 'wyLux', 'wyOR', 'wyCB', 'wyBS', 'wyBG', 'wyFit', 'wyKuaiDone', 'wyGB', 'wyNoLux', 'wyIsleLux', 'wyFtn', 'wyMainFountain', 'dy', 'island', 'wyExtLux', 'wyMerged']);
const MAT_KEYS = ['type', 'visible', 'side', 'flatShading', 'vertexColors', 'transparent', 'opacity', 'alphaTest', 'depthWrite', 'depthTest', 'colorWrite',
  'polygonOffset', 'polygonOffsetFactor', 'polygonOffsetUnits', 'blending', 'toneMapped', 'fog', 'wireframe',
  'roughness', 'metalness', 'emissiveIntensity', 'envMapIntensity', 'clearcoat', 'clearcoatRoughness', 'sheen', 'sheenRoughness', 'transmission', 'thickness', 'ior',
  'reflectivity', 'shininess', 'specularIntensity', 'iridescence', 'aoMapIntensity', 'lightMapIntensity', 'bumpScale', 'normalMapType', 'displacementScale', 'sizeAttenuation', 'dithering', 'premultipliedAlpha', 'shadowSide'];
const MAP_KEYS = ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'alphaMap', 'aoMap', 'lightMap', 'bumpMap', 'envMap', 'specularMap', 'displacementMap', 'clearcoatMap', 'clearcoatNormalMap', 'clearcoatRoughnessMap', 'transmissionMap', 'thicknessMap', 'sheenColorMap', 'sheenRoughnessMap', 'specularColorMap', 'specularIntensityMap', 'iridescenceMap', 'gradientMap', 'matcap'];
const COL_KEYS = ['color', 'emissive', 'specular', 'sheenColor', 'specularColor', 'attenuationColor'];
const UD_OK = new Set(['wyBend', 'wyHoleU', 'wyNoBend']);

function key(T, m) {
  for (const k of Object.keys(m.userData || {})) if (!UD_OK.has(k)) return null;   // 有自己記號的材質（會被程式找來改）不合
  const bent = !!m.userData.wyBend;
  if (!bent && m.onBeforeCompile !== T.Material.prototype.onBeforeCompile) return null;   // 其他自訂效果不合
  if (m.clippingPlanes && m.clippingPlanes.length) return null;
  if (m.isShaderMaterial) return null;
  const a = [bent ? 'B' : '', m.userData.wyNoBend ? 'N' : '', m.userData.wyHoleU ? m.userData.wyHoleU.value : '', m.customProgramCacheKey ? m.customProgramCacheKey() : ''];
  a.push(m.defines ? JSON.stringify(m.defines) : '');
  for (const k of MAT_KEYS) a.push(m[k]);
  for (const k of COL_KEYS) a.push(m[k] && m[k].isColor ? m[k].getHexString() : '');
  for (const k of MAP_KEYS) a.push(m[k] ? m[k].uuid : '');
  if (m.normalScale) a.push(m.normalScale.x, m.normalScale.y);
  if (m.clearcoatNormalScale) a.push(m.clearcoatNormalScale.x, m.clearcoatNormalScale.y);
  return a.join('|');
}

export function shareMaterials(T, roots) {
  const canon = new Map(); let before = new Set(), changed = 0;
  for (const root of [].concat(roots)) {
    if (!root) continue;
    const blocked = new Set();
    root.traverse(o => {
      if (o === root) return; const ud = o.userData || {}; let bad = false;
      for (const k of Object.keys(ud)) if (!OK_KEYS.has(k)) { bad = true; break }
      if (o.isSkinnedMesh || o.isSprite || o.isPoints || o.isLine || o.isLight || o.isCamera || o.onBeforeRender !== T.Object3D.prototype.onBeforeRender) bad = true;
      if (/^wyFest/.test(o.name || '')) bad = true;
      if (bad) o.traverse(x => blocked.add(x));
    });
    root.traverse(o => {
      if (!o.isMesh || blocked.has(o) || o.isInstancedMesh) return;
      if (o.name && o.name !== 'wyMerged') return;   // 有名字的可能被程式用名字找
      const m = o.material; if (!m || Array.isArray(m) || m.transparent) return;
      before.add(m);
      const k = key(T, m); if (k == null) return;
      const c = canon.get(k);
      if (!c) { canon.set(k, m); return }
      if (c === m) return;
      o.material = c; o.userData.wyBS = c; changed++;
    });
  }
  return { mats: before.size, kinds: canon.size, changed };
}
