// 12-11 一線（陳老闆 07:31 定案；07:45 改成跳動小太陽）：四館館內互動提示。網址 ?hint=0 可關（預設開）。
// ‧每次進館（傳送門／門口柔光結束、館內歡迎指南關掉之後）：0～3 秒所有互動名牌照原樣顯示，每組互動傢俱正上方一顆跳動小太陽。
// ‧3 秒後：名牌淡出 0.4 秒後隱藏（隱藏時不能點、不擋點擊），只留太陽繼續跳。
// ‧太陽位置（07:59）：該組看得到的零件在畫面上的外框右上角、往外偏 6px，像角落小徽章；不壓 Logo 圖案、名牌、人物頭部，相鄰至少 48px（衝突只往上方小幅移）。
// ‧太陽：畫法同人物名牌右下角的小太陽，全部共用一張 128×128 貼圖、一個材質；固定螢幕大小約 38px、永遠在最前面；上下跳 9px、1.2 秒一次，落地壓扁一點。
// ‧點太陽＝點那件傢俱（把這次點擊改到那件傢俱的位置，交給原本的點擊程式）；太陽本身不參與點擊判定，不擋其他點擊。
// ‧離館時太陽全部移除、名牌恢復。統計：window.__wyHint（suns 太陽數、pairs 各館配對、sunTaps 點太陽次數）
// ‧配對：名牌與傢俱用各館既有的互動記號配對（wyLitAct／litigationZone、medicalAction、familyAction、businessZone 等）；記號常掛在看不見的點擊框上，
//   太陽位置用「點擊框＋範圍內看得到的零件」的頂端；名牌沒有記號的，配名牌正下方 3 公尺內最近、有互動記號的那一組。
export function setupHint(THREE) {
  if (/[?&]hint=0/.test(location.search)) return null;
  const KEYS = ['wyLitAct', 'litigationZone', 'medicalAction', 'familyAction', 'businessZone', 'businessAbout', 'businessReception', 'businessLounge', 'businessTopics', 'businessAction', 'wyKind', 'action',
    'lobbyAction', 'officeZone', 'wy3Action', 'wy337'];   /* 12-11 三線（陳老闆核准）：城堡 1F／2F／茶水間／3F，順序同 wy-seen.js 第 12～14 行 */
  /* 城堡不放太陽、也不攔點擊的：電梯、牆面、3F 出口、辦公室門、茶水間咖啡機、薄荷糖（照原本直接點就開） */
  const SKIP = { lobbyAction: ['elevator'], wy3Action: ['elevator', 'wall', 'exit3f', 'officeDoor'], wy337: ['coffee', 'mint'] };
  const ST = window.__wyHint = { on: true, pairs: {}, cloneKB: 0, shows: 0, err: '' };
  /* 12-11 A：記號值是物件／陣列的不算（企業館整個館的 root 掛著 businessTopics 主題清單，原本讓全館零件都被當成同一組、點擊框裡的家具全被排除） */
  /* 12-11 三線：2F 兩間會議室（開講有法度／防詐有法度）的影片螢幕與看板只有 wyVideoRoom 這個記號；只給太陽用、不放進 KEYS（KEYS 跟 wy-seen 同一組） */
  const XKEYS = ['wyVideoRoom'];
  /* 12-13 fix_about（陳老闆 05:27）：「Meet Wei & Yang」三館統一——招牌拿掉，Logo 本身就是點擊範圍；太陽在 Logo 右上角；進館 0～3 秒太陽旁有互動標示「Meet Wei & Yang」 */
  const ABOUT = ['medicalAction=logo', 'familyAction=logo', 'businessAbout=true', 'officeZone=0', 'litigationZone=about'], ABOUT_IN = { 1: 'lit', 2: 'med', 3: 'fam', 4: 'biz', c2: 'castle' }, TIP_T = 3,
    ABOUT_COL = { med: { bg: '#D7F2E6', fg: '#25725A' }, fam: { bg: '#F6DDE3', fg: '#8A2C46' }, castle: { bg: '#DCE6F7', fg: '#1A2C66' }, biz: { bg: '#563C8C', fg: '#FFFFFF' } };   /* 05:57：企業館固定深紫底白字（右上背後是淺紫牆） */   /* 05:34 陳老闆：同模板，只換色——底＝該館寶石色淺一階、字＝該館深色 */
  const keyRaw = o => { for (let q = o, d = 0; q && d < 4; q = q.parent, d++) { const u = q.userData; if (!u) continue; for (const k of KEYS) { const v = u[k]; if (v != null && v !== '' && typeof v !== 'object' && typeof v !== 'function' && !(k === 'litigationZone' && v === 'label')) { const kk = k === 'wyLitAct' ? 'litigationZone' : k; /* 17:1x 主線（陳老闆：訴訟館左側兩座拱門都要有小太陽）：兩座拱門（書狀、裁判費）原本同一個記號 service，被當成一組只放一顆太陽 → 依前後位置拆成兩組（跟 index.html 點擊判斷同一條件：所在群組 z>1 為前面那座） */ if (kk === 'litigationZone' && String(v) === 'service') { let z = 0; try { z = (q.parent || q).position.z } catch (e) { } return [kk, z > 1 ? 'serviceF' : 'serviceB'] } return [kk, String(v)] } } for (const k of XKEYS) { const v = u[k]; if (v != null && v !== '' && typeof v !== 'object' && typeof v !== 'function') return [k, String(v)] } } return null };
  const skipped = k => !!(k && SKIP[k[0]] && SKIP[k[0]].includes(k[1]));
  const keyOf = o => { const k = keyRaw(o); return k && !skipped(k) ? k : null };
  /* 12-11 三線：場景與鏡頭。四館＝window.__wyRooms[1～4]；城堡各層（'c1' 1F、'c2' 2F、'tea' 茶水間、'c3' 3F）＝index 的 window.__wyCastleView()（目前樓層的場景、鏡頭、鏡頭控制、點擊清單） */
  const view = i => { if (typeof i === 'number') { const R = window.__wyRooms && window.__wyRooms[i]; return R ? { scene: R.scene, camera: R.camera, orbit: R.orbit, R } : null }
    const V = window.__wyCastleView && window.__wyCastleView(); if (!V || !V.scene) return null; return { scene: V.scene, camera: V.camera, orbit: V.orbit, R: null, targets: (V.targets || []).concat(V.floor === 2 && !V.tea ? (window.wyVideoScreens || []) : []) } };
  const camOf = i => { const v = view(i); return (v && v.camera) || (cur && cur.cam) };
  const isLabel = o => { const m = o.material; if (!m || Array.isArray(m)) return false; if (o.userData && o.userData.wyLitAct) return true; const t = m.map; return !!(t && t.userData && t.userData.wyLabel === 'action') };
  const visChain = (o, sc) => { for (let q = o; q; q = q.parent) { if (!q.visible) return false; if (q === sc) return true } return false };
  /* 一館的名牌與傢俱配對。互動記號常掛在「看不見的點擊框」（透明度 0）上，真正看得到的傢俱零件沒有記號：
     所以先用記號找到那一組（含點擊框）的範圍，再把範圍內、看得到的零件當成要發光的傢俱（牆、地板這種比範圍大很多的不算） */
  const logoSrc = m => { const t = m && m.map; if (!t) return false; const s = (t.name || '') + ' ' + ((t.source && t.source.data && (t.source.data.src || t.source.data.currentSrc)) || '') + ' ' + ((t.source && (t.source.__wyiSrc || t.source.__wyUrl)) || ''); return /logo/i.test(s) };
  const seen = m => !!m && m.visible !== false && m.colorWrite !== false && !(m.transparent && m.opacity < .05);
  function collect(i) {
    const VW = view(i), R = VW && VW.R; const sc = VW && VW.scene; if (!sc) return null;
    /* 12-11 三線：城堡各層的點擊程式只認該層點擊清單、不看顯示與否（3F 書桌的點擊板本身是隱藏的，照樣點得到）→ 清單裡的物件即使本身隱藏（上層看得到）也算該組 */
    const CS = typeof i !== 'number', TG = new Set(CS ? VW.targets : []);
    const inTG = o => { for (let q = o, d = 0; q && d < 4; q = q.parent, d++) if (TG.has(q)) return true; return false };
    sc.updateMatrixWorld(true);
    const labels = [], furn = new Map(), meshes = [], plaques = [];
    sc.traverse(o => { if (!(o.isMesh || o.isSprite)) return; if (!visChain(o, sc) && !(CS && o.isMesh && !isLabel(o) && o.parent && visChain(o.parent, sc) && inTG(o))) return;
      if (isLabel(o)) { if (CS) { const k = keyRaw(o); if (!k || skipped(k)) return }   /* 12-11 三線：城堡電梯／出口名牌照原樣（不縮、不消失、不放太陽）；沒有互動記號的（2F 林律師桌上名牌）是擺設，不動 */
        labels.push(o); return }
      if (o.userData && o.userData.businessLounge && o.geometry && o.geometry.type === 'PlaneGeometry') { plaques.push(o); return }   /* 12-11 陳老闆：VIP Lounge看板跟名牌一樣 5 秒後消失 */
      if (!o.isMesh) return; for (let q = o; q && q !== sc; q = q.parent) if (q.userData && (q.userData.chibi || q.userData.wyNoHint || q.userData.businessStaff)) return;   /* 人物（館內員工、玩家）不發光 */
      meshes.push(o); const k = keyOf(o); if (!k) return; const id = k.join('='); let L = furn.get(id); if (!L) furn.set(id, L = []); L.push(o) });
    const B = new THREE.Box3(), P = new THREE.Vector3(), C = new THREE.Vector3(), S = new THREE.Vector3(), S2 = new THREE.Vector3();
    const groupBox = new Map(); for (const [id, L] of furn) { const b = new THREE.Box3(); for (const o of L) b.union(new THREE.Box3().setFromObject(o)); groupBox.set(id, b) }
    /* 12-11 陳老闆 08:03：每組只認「實際的傢俱／設備」——帶互動記號的物件本身與它的子物件裡看得到的零件；
       記號掛在看不見的點擊框上時，只算「整個落在點擊框裡面」的看得到零件（牆、背板、整座書櫃這種只是靠近、沒被框住的不算） */
    const keyless = o => !keyOf(o);
    const partsOf = objs => { const out = new Set(), bx = [];
      for (const o of objs) { const ms = [].concat(o.material); if (CS && !visChain(o, sc) && ms.some(seen)) continue;   /* 12-11 三線：城堡點擊清單裡被藏起來的舊家具（1F 舊沙發區、3F 桌上收起來的擺設）不當零件、也不當範圍 */ if (ms.some(seen)) out.add(o); o.traverse(q => { if (q !== o && q.isMesh && [].concat(q.material).some(seen) && visChain(q, sc)) out.add(q) }); if (!ms.some(seen)) { const b = new THREE.Box3().setFromObject(o); if (!b.isEmpty()) { b.getSize(S); /* 12-11 A：薄的點擊板（Logo 前那片 5.9 米透明板）厚度方向放寬 0.35 米，Logo 圖案在板後 0.2 米也算 */ const e = [S.x, S.y, S.z].map(v => v < .3 ? .35 : .08); b.min.x -= e[0]; b.min.y -= e[1]; b.min.z -= e[2]; b.max.x += e[0]; b.max.y += e[1]; b.max.z += e[2]; bx.push(b) } } }
      if (bx.length) for (const o of meshes) { if (out.has(o) || !keyless(o)) continue; if (![].concat(o.material).some(seen)) continue; B.setFromObject(o); if (B.isEmpty()) continue; if (bx.some(b => b.containsBox(B))) out.add(o) }
      return [...out] };
    const boxOf = L => { const b = new THREE.Box3(); for (const o of L) b.union(new THREE.Box3().setFromObject(o)); return b };
    /* 12-11 A（陳老闆 08:20：太陽要在「該互動物件本身」右上角）：
       (1) 整組設備：記號只掛在螢幕上（立式 X 光、心電圖），同一個小群組裡的支架、底座、金框沒有記號 → 群組不大（對角線 ≤8 米、≤ 有記號零件的 2 倍）就一起算進來；
       (2) 同一記號底下分散在不同地方的東西（醫療權益：書櫃上的舊書＋搬過去的白色圓環 MRI；醫療鑑定：床頭櫃＋X 光立式螢幕）→ 依互相貼著（間隙 ≤0.12 米）分成幾塊，只留名牌正下方（水平最近）那一塊，再加上整個落在那塊範圍內的小東西 */
    const assy = objs => { const out = new Set(objs), gs = new Set(); for (const o of objs) { const G = o.parent; if (G && G !== sc && !G.isScene && G.parent) gs.add(G) }
      for (const G of gs) { const mine = objs.filter(o => o.parent === G), add = []; G.traverse(q => { if (q.isMesh && !out.has(q) && [].concat(q.material).some(seen) && visChain(q, sc) && !isLabel(q)) { const k = keyOf(q); if (!k || mine.some(o => { const k2 = keyOf(o); return k2 && k2.join() === k.join() })) add.push(q) } }); if (!add.length) continue;
        const d0 = boxOf(mine).getSize(S).length(), d1 = boxOf([...mine, ...add]).getSize(S2).length(); if (d1 <= 8 && d1 <= 2 * Math.max(d0, .5)) for (const q of add) out.add(q) }
      return [...out] };
    const near = (objs, P) => { if (objs.length < 2) return objs; const bs = objs.map(o => new THREE.Box3().setFromObject(o)), n = objs.length, par = objs.map((_, k) => k), fd = k => { while (par[k] !== k) k = par[k] = par[par[k]]; return k };
      /* 貼著：高度範圍重疊時，左右前後間隙 ≤0.1 米；上下疊放時（間隙 ≤0.12 米），上下兩件的平面投影要重疊至少較小那件的 20%（立式螢幕底座只擦到床頭櫃一角不算） */
      const touch = (a, b) => { const gx = Math.max(a.min.x - b.max.x, b.min.x - a.max.x), gz = Math.max(a.min.z - b.max.z, b.min.z - a.max.z), gy = Math.max(a.min.y - b.max.y, b.min.y - a.max.y);
        if (gy <= 0) return Math.max(gx, gz) <= .1; if (gy > .12 || gx > 0 || gz > 0) return false;
        const ov = (Math.min(a.max.x, b.max.x) - Math.max(a.min.x, b.min.x)) * (Math.min(a.max.z, b.max.z) - Math.max(a.min.z, b.min.z)), ar = Math.min((a.max.x - a.min.x) * (a.max.z - a.min.z), (b.max.x - b.min.x) * (b.max.z - b.min.z));
        return ov >= .2 * ar };
      for (let a = 0; a < n; a++) if (!bs[a].isEmpty()) for (let b = a + 1; b < n; b++) if (!bs[b].isEmpty() && touch(bs[a], bs[b])) par[fd(a)] = fd(b);
      const comp = new Map(); for (let k = 0; k < n; k++) { if (bs[k].isEmpty()) continue; const r = fd(k); let c = comp.get(r); if (!c) comp.set(r, c = { ks: [], b: new THREE.Box3() }); c.ks.push(k); c.b.union(bs[k]) }
      if (comp.size < 2) return objs; let md = 1e9; for (const c of comp.values()) { c.d = hdist(c.b, P); md = Math.min(md, c.d) }
      const pick = [...comp.values()].filter(c => c.d <= md + .05), pb = new THREE.Box3(); for (const c of pick) pb.union(c.b); const pe = pb.clone().expandByScalar(.3);
      const keep = new Set(); for (const c of comp.values()) if (pick.includes(c) || pe.containsBox(c.b)) for (const k of c.ks) keep.add(k);
      return objs.filter((_, k) => keep.has(k)) };
    /* 各館互動清單（點擊程式用的那幾份）：標籤被搬到別處（例如醫療權益搬到白色圓環 MRI）時，用標籤正下方的互動物件 */
    const tgts = []; try { for (const L of R ? [R.medicalRoom && R.medicalRoom.interactionTargets, R.familyRoom && R.familyRoom.targets, R.litigationInterior && R.litigationInterior.targets] : [VW.targets]) if (L) for (const o of L) if (o && o.isObject3D && !isLabel(o) && visChain(o, sc)) tgts.push(o) } catch (e) { }   /* 城堡：該層原本的點擊清單 */
    const hdist = (b, p) => Math.hypot(Math.max(0, b.min.x - p.x, p.x - b.max.x), Math.max(0, b.min.z - p.z, p.z - b.max.z));
    const pairs = [];
    for (const lb of labels) {
      lb.getWorldPosition(P);
      let k = keyOf(lb), id = k && k.join('='), lk = id, viaLabel = false;
      /* 12-11 三線：城堡名牌一律有記號。3F 名牌記號 wy260:xxx、家具記號 xxx 開的是同一個（wy3Interact：fitness＝wy260:fitness）；
         完全沒有家具的（3F 人格有法度：點的就是那塊牌子）→ 太陽放在牌子本身的右上角，點太陽時轉送到牌子 */
      if (CS && id && !furn.get(id)) { const a = id.replace('=wy260:', '='); if (a !== id && furn.get(a)) id = a; else viaLabel = true }
      if (!viaLabel && id && !furn.get(id)) id = null;
      if (!id) {   /* 沒有記號、或記號找不到傢俱：配正下方 3 公尺內最近、有互動記號的那一組 */
        let bd = 3; for (const [fid, L] of furn) { const b = boxOf(L); if (b.isEmpty()) continue; const d = hdist(b, P); if (d < bd && b.max.y < P.y + .5) { bd = d; id = fid } }
      }
      let objs = id && !viaLabel ? partsOf(furn.get(id)) : [], src = viaLabel ? 'label' : 'key';
      /* 標籤離那組實際物件太遠（水平 2.5 公尺以上）：改用標籤正下方的互動物件 */
      const ob = boxOf(objs); if (!CS && (!objs.length || ob.isEmpty() || hdist(ob, P) > 2.5)) {   /* 城堡不用這條：記號都對得上；看得到的零件一件都沒有時（3F 書櫃、書桌），太陽用該組點擊範圍定位 */ let best = null, bd = 2.5; for (const o of tgts) { const pp = partsOf([o]); if (!pp.length) continue; const b = boxOf(pp); if (b.isEmpty() || b.max.y > P.y + .5) continue; const d = hdist(b, P); if (d < bd) { bd = d; best = pp } } if (best) { objs = best; src = 'below' } }
      if (objs.length) { objs = near(assy(objs), P); if (objs.length > 1) objs = objs.filter(o => !/LogoRing$/.test(o.name || '')) }   /* Logo：只框 Logo 圖案本身，不含外圈金環 */
      const txt = (lb.material.map && lb.material.map.userData && lb.material.map.userData.wyText) || (lb.userData && lb.userData.wyLitAct) || lb.name || '';
      pairs.push({ pos: P.clone(), label: lb, text: txt, id: id || (src === 'below' ? 'below:' + txt : ''), objs, hit: viaLabel ? [lb] : (id && furn.get(id) || []), box: viaLabel ? new THREE.Box3().setFromObject(lb) : boxOf(objs), src, viaLabel, lk: CS ? lk : null });
    }
    /* 12-11 09:56 陳老闆：企業館中央 VIP Lounge（牌子是平面看板、沒有浮空名牌）也要有太陽 */
    for (const id of ['businessZone=8']) { const L = furn.get(id) || []; if (pairs.some(p => p.id === id)) continue; let objs = []; sc.traverse(o => { if (objs.length) return; if (o.userData && o.userData.wyVipSalon) { const A = []; o.traverse(q => { if (q.isMesh && [].concat(q.material).some(seen)) A.push(q) }); objs = A } }); if (!objs.length) objs = partsOf(L); if (!objs.length) continue; const b = boxOf(objs); pairs.push({ pos: b.getCenter(new THREE.Vector3()), label: objs[0], text: 'VIP Lounge', id, objs, hit: L, box: L.length ? boxOf(L) : b, src: 'zone' })   /* 點太陽＝點 VIP 看板（看板淡出後仍可點） */ }
    /* 12-13 18:5x 陳老闆：城堡 3F 螢幕（Pro Bono: YES, WE DO!影片，沒有浮空名牌）也要有太陽 */
    for (const id of ['wy3Action=video']) { const L = furn.get(id) || []; if (!L.length || pairs.some(p => p.id === id)) continue; const objs = partsOf(L); if (!objs.length) continue; const b = boxOf(objs); if (b.isEmpty()) continue; pairs.push({ pos: b.getCenter(new THREE.Vector3()), label: objs[0], text: 'Pro Bono: YES, WE DO!', id, objs, hit: L, box: b, src: 'key' }) }
    /* 12-13 fix_about：Logo 圖案本身（醫療館圖案記號 wyAboutLogo；家庭館、2F 圖案本身帶記號；或在點擊範圍內、貼圖是 logo 的）→ 一顆太陽 */
    if (ABOUT_IN[i]) for (const id of ABOUT) { const L = furn.get(id) || []; if (!L.length || pairs.some(p => p.id === id)) continue; const HB = boxOf(L).expandByScalar(.4), objs = [];
      sc.traverse(o => { if (!o.isMesh || !visChain(o, sc)) return; const m = [].concat(o.material)[0]; if (!seen(m) || !m.map || /ring/i.test(o.name || '')) return; const k = keyRaw(o); if ((o.userData && o.userData.wyAboutLogo) || (k && k.join('=') === id) || (logoSrc(m) && HB.containsBox(B.setFromObject(o)))) objs.push(o) });
      if (!objs.length) continue; const b = boxOf(objs); pairs.push({ pos: b.getCenter(new THREE.Vector3()), label: objs[0], text: 'Meet Wei & Yang', id, objs, hit: L, box: b, src: 'about', about: 1 }) }
    /* 12-11 A：幾個名牌配到同一組、而且零件連成一片分不開（訴訟館審級台：地檢署／第一審／第二審／第三審四塊圓牌＋整座台「一路連連有法度」）：
       每個名牌只留「在它正下方、且不在同組其他名牌正下方」的零件（各自那塊圓牌）；一件都沒有的（整座台的總名牌）維持整組 */
    const same = new Map(); for (const p of pairs) if (p.id && p.objs.length) { const k = p.id + '|' + p.box.min.toArray().map(v => v.toFixed(2)) + p.box.max.toArray().map(v => v.toFixed(2)); let L = same.get(k); if (!L) same.set(k, L = []); L.push(p) }
    for (const L of same.values()) { if (L.length < 2) continue; const bs = new Map(L[0].objs.map(o => [o, new THREE.Box3().setFromObject(o)]));
      const own = L.map(p => p.objs.filter(o => { const b = bs.get(o); return hdist(b, p.pos) <= .3 && L.every(q => q === p || hdist(b, q.pos) > .3) }));
      L.forEach((p, k) => { if (own[k].length) { p.objs = own[k]; p.box = boxOf(own[k]) } }) }
    ST.pairs[i] = pairs.map(p => ({ text: p.text, key: p.id, by: p.src, parts: p.objs.length, names: [...new Set(p.objs.map(o => o.name || (o.geometry && o.geometry.type) || o.type))].slice(0, 6), vb: p.box.isEmpty() ? null : [...p.box.min.toArray(), ...p.box.max.toArray()].map(v => +v.toFixed(2)), hb: p.objs.length || !p.hit.length ? undefined : (b => b.isEmpty() ? null : [...b.min.toArray(), ...b.max.toArray()].map(v => +v.toFixed(2)))(boxOf(p.hit)) }));   /* hb：沒有看得到的零件時，太陽用的點擊範圍 */
    /* 12-11 陳老闆：家庭館「家庭會議」太陽放在中間面對鏡頭那張沙發的右上角（不含右邊 L 形那一段） */
    for (const p of pairs) if (p.id === 'familyAction=sofa') { const f = p.objs.filter(o => { const b = new THREE.Box3().setFromObject(o); return (b.min.x + b.max.x) / 2 < 2.9 }); if (f.length) { p.objs = f; p.box = boxOf(f) } }
    return { sc, labels: labels.concat(plaques), pairs, inTG: CS ? inTG : () => false };
  }
  /* 12-11 陳老闆 07:45：傢俱發光拿掉，改成每組互動傢俱正上方一顆「跳動小太陽」。
     太陽的畫法跟人物名牌右下角那顆一樣（wy-labels.js 的 sun()：12 道光芒＋漸層圓＋亮點），畫一次到一張 128×128 小畫布，
     所有太陽共用這一張貼圖與同一個材質（約 85KB 含縮圖層）；固定螢幕大小、永遠在最前面、上下跳＋一點縮放彈跳。 */
  let SUNMAT = null, FADEMAT = null, ABMAT = null, ABFADE = null;
  const abMat = sn => { if (!SUNMAT) return null; if (!ABMAT) { ABMAT = SUNMAT.clone(); ABMAT.map = SUNMAT.map; ABMAT.opacity = 1; ABFADE = SUNMAT.clone(); ABFADE.map = SUNMAT.map; ABFADE.opacity = .6 } return sn ? ABFADE : ABMAT };
  /* fix_about3：畫面上看得到的介面（標題列、館名翻牌、選單／回島上、提示列等）——body 底下固定位置的介面全部量，容器透明無框就量子元素；每 0.3 秒量一次 */
  let TU = { t: -1e9, r: [] };
  const topUI = () => { const n = performance.now(); if (n - TU.t < 300) return TU.r; const r = [], W = innerWidth, H = innerHeight; const cv = window.__wyMain && window.__wyMain.renderer && window.__wyMain.renderer.domElement;
    const bare = cs => { const bg = cs.backgroundColor; return (!bg || bg === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(bg)) && (!cs.backgroundImage || cs.backgroundImage === 'none') && !(parseFloat(cs.borderTopWidth) > 0) && (!cs.boxShadow || cs.boxShadow === 'none') };
    const walk = (e, d) => { if (e === TIP.el || e === cv || (cv && e.contains && e.contains(cv)) || /^(SCRIPT|STYLE|LINK|META|TEMPLATE|CANVAS)$/.test(e.tagName)) return; const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .05) return;
      const b = e.getBoundingClientRect(); if (b.width < 2 || b.height < 2 || b.right < 0 || b.bottom < 0 || b.left > W || b.top > H) return; if (b.width * b.height > W * H * .35) return;
      if (d < 3 && e.children.length && bare(cs)) { for (const k of e.children) walk(k, d + 1); return } r.push([b.left, b.top, b.right, b.bottom]) };
    try { for (const e of document.body.children) { if (e === TIP.el || /^(SCRIPT|STYLE|LINK|META|TEMPLATE)$/.test(e.tagName)) continue; const p = getComputedStyle(e).position; if (p !== 'fixed' && p !== 'absolute') { for (const k of e.children) { const pk = getComputedStyle(k).position; if (pk === 'fixed') walk(k, 0) } continue } walk(e, 0) }   /* 一般容器裡面的固定位置介面也量 */ } catch (e) { }
    TU = { t: n, r }; ST.ui = r.length; return r };
  /* fix_about：太陽旁的「Meet Wei & Yang」互動標示（wy-labels actionCanvas，同全站互動標示；高 38px＝館內名牌 0～5 秒的 75% 大小），不接點擊 */
  const TIP = { el: null, cv: {}, pl: null, on: 0 };
  const tipHide = () => { if (TIP.el) { TIP.el.style.opacity = '0'; TIP.el.style.display = 'none' } TIP.on = 0; TIP.last = null };
  function aboutTip(t, cam, off) {
    const s = cur && cur.suns.find(q => q.about), pl = cur && ABOUT_IN[cur.i]; if (!s || !pl || t >= SHOW + FADE) { tipHide(); return }   /* 跟其他標籤同時——0～5 秒顯示、5～5.5 秒淡出換太陽 */
    const LB = window.wyLabels; if (!LB || !LB.actionCanvas) return;
    if (!TIP.el) { const d = document.createElement('div'); d.id = 'wyAboutTip'; d.style.cssText = 'position:fixed;left:0;top:0;z-index:59;pointer-events:none;display:none;opacity:0'; d.setAttribute('data-wy3d', ''); document.body.appendChild(d); TIP.el = d }
    if (TIP.pl !== pl) { let c = TIP.cv[pl]; if (!c) { const m = LB.actionCanvas('Meet Wei & Yang', pl, undefined, ABOUT_COL[pl]); m.bind(null); c = TIP.cv[pl] = m.canvas; c.style.cssText = 'display:block;height:38px;width:' + Math.round(38 * m.aspect) + 'px' } TIP.el.replaceChildren(c); TIP.pl = pl }
    if (s.off || !s.scr || document.body.classList.contains('gu-guide')) { tipHide(); return }   /* Logo 不在畫面內（或可見部分全被擋）：不顯示，等 Logo 進畫面 */
    /* 08:3x 主線（家庭館實拍：標籤蓋住小太陽，帶一圈中實際位置比計算右移 56px）：
       原因＝標籤位置在提示的每格計算（鏡頭還沒被帶一圈／跟隨移動）時算好，畫面卻在鏡頭移動後才畫出，太陽已經移走、標籤還在舊位置（帶一圈回人物那段每格移動數十 px）。
       改成：每格先記下太陽的畫面位移（place() 的結果），真正畫畫面那一刻（場景 onBeforeRender，用當下的鏡頭）重算太陽位置與標籤位置；
       寬度一律用當下標籤實際寬度（量不到才用貼圖比例），標籤右緣固定在太陽左緣左邊 4px，永不覆蓋太陽 */
    TIP.s = s; TIP.o = (off && off.get(s)) || [0, 0]; TIP.t = t;
    if (!TIP.hook) hookTip();
    placeTip(cam);
  }
  /* 11:3x：Logo 貼圖不透明範圍（左右留白比例、上緣、下緣比例；讀一次貼圖、存在貼圖上）；讀不到用官方 Logo 實測值 */
  const LOGOFR = [.21, .16, .87];
  function logoFr(s) { try { const o = s.aobjs && s.aobjs[0], m = o && [].concat(o.material)[0], t = m && m.map; if (!t) return LOGOFR; const U = t.userData || (t.userData = {}); if (U.__wyAF) return U.__wyAF; const im = t.image || (t.source && t.source.data); if (!im || !(im.width > 0)) return LOGOFR;
      const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, 64, 64); const d = g.getImageData(0, 0, 64, 64).data; let x0 = 64, y0 = 64, x1 = -1, y1 = -1; for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (d[(y * 64 + x) * 4 + 3] > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
      if (x1 < 0) return LOGOFR; const fl = t.flipY === false; return U.__wyAF = [Math.max(0, Math.min(x0, 63 - x1) / 64), fl ? 1 - (y1 + 1) / 64 : y0 / 64, fl ? 1 - y0 / 64 : (y1 + 1) / 64] } catch (e) { return LOGOFR } }
  function placeTip(cam) {
    const s = TIP.s; if (!cur || !s || !cam || !TIP.el || TIP.t == null) return;
    if (s.off || !s.scr) { tipHide(); return }
    const W = innerWidth, H = innerHeight, R = PX / 2, V = new THREE.Vector3(); s.sp.getWorldPosition(V).project(cam); if (V.z > 1) { tipHide(); return }
    const sx = (V.x + 1) / 2 * W + TIP.o[0], sy = (1 - V.y) / 2 * H - TIP.o[1];
    const cv = TIP.el.firstChild, w = (cv && cv.getBoundingClientRect().width) || (cv && parseFloat(cv.style.width)) || Math.round(38 * 3.125), h = (cv && cv.getBoundingClientRect().height) || 38, U = topUI();
    /* 11:1x 主線（醫療館標籤壓在 Logo 上）：Logo 圖案本身的畫面外框（含 4px 間距）也不能壓——標籤放在 Logo 右上、小太陽左邊：
       緊貼太陽左邊那個高度會壓到 Logo 時，往上移到 Logo 上緣之上（右緣仍貼太陽左邊 4px） */
    let LR = null; { const bx = s.vbox || s.box; if (bx && !bx.isEmpty()) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, n = 0; for (let k = 0; k < 8; k++) { const q = V.set(k & 1 ? bx.max.x : bx.min.x, k & 2 ? bx.max.y : bx.min.y, k & 4 ? bx.max.z : bx.min.z).project(cam); if (q.z > 1) continue; n++; const X = (q.x + 1) / 2 * W, Y = (1 - q.y) / 2 * H; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y) } if (n) { /* 11:3x：Logo 貼圖四周是透明留白（官方 Logo 圖案約佔寬 21～79%、高 16～87%）：外框縮到貼圖實際不透明範圍，只避開看得到的 Logo 本身 */ const f = logoFr(s); const cx = (x0 + x1) / 2, hw = (x1 - x0) / 2 * (1 - 2 * f[0]), yt = y0 + (y1 - y0) * f[1], yb = y0 + (y1 - y0) * f[2]; LR = [cx - hw - 4, yt - 4, cx + hw + 4, yb + 4] } } }
    const onLogo = (x, y) => !!LR && x < LR[2] && x + w > LR[0] && y < LR[3] && y + h > LR[1];
    const ok = (x, y) => x >= 4 && y >= 4 && x + w <= W - 4 && y + h <= H - 4 && !onLogo(x, y) && !U.some(r => x < r[2] && x + w > r[0] && y < r[3] && y + h > r[1]);
    /* 05:57 陳老闆定案：緊貼太陽左邊；被館名／按鈕擋到（或出畫面）才移到太陽下方、右緣對齊太陽 */
    const xl = sx - R - 4 - w, yl = sy - h / 2, yUp = LR && onLogo(xl, yl) ? Math.min(yl, LR[1] - h) : yl;
    let got = null; for (const c of [[xl, yUp, 'l'], [sx + R - w, sy + R + 6, 'b']]) if (ok(c[0], c[1])) { got = c; break }
    /* 11:3x 主線（醫療館、訴訟館標籤沒出現）：太陽在館名牌正下方、Logo 右上角時，左邊（會壓館名或 Logo）與下方（會壓 Logo）都放不下，標籤整段不出現。
       兩個都放不下 → 在太陽周圍 140px 內找離「太陽左邊」最近、不壓 Logo、不壓介面、不出畫面的位置（標籤不蓋太陽）；上一格的位置優先（不跳） */
    if (!got) { let bs = 1e9; const P = TIP.lastXY; for (let y = sy - 140; y <= sy + 140; y += 6) for (let x = sx - 140 - w; x <= sx + 140; x += 6) { if (x < sx + R + 2 && x + w > sx - R - 2 && y < sy + R + 2 && y + h > sy - R - 2) continue; if (!ok(x, y)) continue; const c = Math.hypot(x - xl, y - yl) + (P ? .5 * Math.hypot(x - P[0], y - P[1]) : 0); if (c < bs) { bs = c; got = [x, y, 'n'] } } }
    if (!got) { tipHide(); return } TIP.lastXY = [got[0], got[1]];
    const el = TIP.el; el.style.left = got[0].toFixed(1) + 'px'; el.style.top = got[1].toFixed(1) + 'px';
    if (el.style.display === 'none') el.style.display = 'block';
    const t = TIP.t, op = t < SHOW ? 1 : Math.max(0, 1 - (t - SHOW) / FADE); el.style.opacity = op.toFixed(3); TIP.on = op > 0 ? 1 : 0; ST.aboutTip = [Math.round(got[0]), Math.round(got[1]), got[2], +op.toFixed(2)]; ST.aboutSunR = [Math.round(sx), Math.round(sy)];
  }
  /* 畫面真正畫出前（用畫這一格的鏡頭）重算標籤位置；離館時還原 */
  function hookTip() { if (!cur || !cur.c || !cur.c.sc) return; const sc = cur.c.sc, prev = Object.prototype.hasOwnProperty.call(sc, 'onBeforeRender') ? sc.onBeforeRender : undefined;
    sc.onBeforeRender = function (r, scn, cm) { try { if (prev) prev.apply(this, arguments) } catch (e) { } try { if (TIP.s && TIP.on !== -1 && TIP.el && TIP.el.style.display !== 'none') placeTip(cm) } catch (e) { } };
    TIP.hook = { sc, prev } }
  function unhookTip() { const k = TIP.hook; if (!k) return; try { if (k.prev === undefined) delete k.sc.onBeforeRender; else k.sc.onBeforeRender = k.prev } catch (e) { } TIP.hook = null; TIP.s = null; TIP.t = null }
  /* 12-11 陳老闆：看完才變淡（互動出現「德威陽可以幫您」等看完的那一刻，各互動送出 wy:seen）；變淡到 60%，照樣可以點 */
  const SEEN = new Set(); try { for (const k of JSON.parse(localStorage.getItem('wyHintSeen') || '[]')) SEEN.add(k) } catch (e) { }
  addEventListener('wy:seen', e => { try { const k = e.detail && e.detail.key; if (!k || SEEN.has(k)) return; SEEN.add(k); localStorage.setItem('wyHintSeen', JSON.stringify([...SEEN])) } catch (er) { } });
  const sunMat = () => {
    if (SUNMAT) return SUNMAT;
    const c = document.createElement('canvas'); c.width = c.height = 128;
    let rays = ''; for (let k = 0; k < 12; k++) rays += `<path d="M0 -15 Q3.2 -20 0 -24 Q-3.2 -20 0 -15Z" fill="url(#ray)" transform="rotate(${k * 30})"/>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="-32 -32 64 64"><defs><radialGradient id="sunG" cx=".38" cy=".32"><stop offset="0" stop-color="#FFF4B8"/><stop offset=".6" stop-color="#FFC94A"/><stop offset="1" stop-color="#F2A324"/></radialGradient><linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB53A"/><stop offset="1" stop-color="#FFE38A"/></linearGradient></defs><g transform="scale(1.3)">${rays}<circle r="13" fill="url(#sunG)" stroke="#D88A1A" stroke-width="1.2"/><ellipse cx="-4" cy="-6" rx="4.5" ry="2" fill="#fff" opacity=".55"/></g></svg>`;
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const img = new Image(); img.onload = () => { const g = c.getContext('2d'); g.clearRect(0, 0, 128, 128); g.drawImage(img, 0, 0, 128, 128); tex.needsUpdate = true }; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    SUNMAT = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, sizeAttenuation: false, toneMapped: false });
    FADEMAT = SUNMAT.clone(); FADEMAT.map = SUNMAT.map;
    return SUNMAT;
  };
  const PX = 53 /* 13:2x 陳老闆核准：小太陽放大約 1.4 倍（38→53px），點擊區 60px */, BOUNCE = 12, PERIOD = 1.2, LS = .75, SHOW = 5, FADE = .5;   /* 08:03：名牌顯示 5 秒，再 0.5 秒淡出 */
  /* 名牌互相錯開（同 wy-labels 的做法，但用 75% 的大小）：每一格算一次，回傳每個名牌往下挪幾 px */
  const DC = { f: -1, m: new Map() };
  function declut(r, scn, cam, H, tn) {
    const f = r.info && r.info.render ? r.info.render.frame : -2; if (f === DC.f) return DC.m; DC.f = f; DC.m = new Map(); if (!cur) return DC.m;
    const Wd = (r.domElement && r.domElement.clientWidth) || innerWidth, V = new THREE.Vector3(), V2 = new THREE.Vector3(), list = [], placed = [];
    for (const [lb] of cur.lab) { if (!lb.visible || !lb.parent || !(lb.userData && lb.userData.wyFixedLabel)) continue; lb.getWorldPosition(V).project(cam); if (V.z > 1 || V.z < -1) continue; const px = 50 * LS; list.push({ o: lb, x: (V.x + 1) / 2 * Wd, y: (1 - V.y) / 2 * H, w: px * (lb.userData.wyAsp || 3) * .86, h: px * .7 }) }
    scn.traverse(o => { if (!o.isSprite || !o.visible || !(o.userData && o.userData.wyPersonLabel)) return; o.getWorldPosition(V); const sy = o.getWorldScale(V2).y; const a = V.clone().project(cam), b = V.clone().add({ x: 0, y: sy / 2, z: 0 }).project(cam); if (a.z > 1 || a.z < -1) return; const hh = Math.abs(b.y - a.y) * H; placed.push({ x: (a.x + 1) / 2 * Wd, y: (1 - a.y) / 2 * H, w: hh * 2 * (o.userData.wyAsp || 2.2) * .8, h: hh * 2 * .55 }) });
    list.sort((a, b) => a.y - b.y);
    for (const L of list) { let dy = 0; for (let t = 0; t < 4; t++) { const y = L.y + dy; const hit = placed.find(P => Math.abs(P.x - L.x) < (P.w + L.w) / 2 && Math.abs(P.y - y) < (P.h + L.h) / 2); if (!hit) break; dy = hit.y + (hit.h + L.h) / 2 + 2 - L.y } DC.m.set(L.o, dy); placed.push({ x: L.x, y: L.y + dy, w: L.w, h: L.h }) }
    return DC.m;
  }
  let cur = null;
  /* 12-11 陳老闆 19:27：指南卡（館內歡迎指南、城堡各層指南與開場視窗）開著的時候，背景互動名牌先藏起來，避免跟探頭對話框疊在一起；
     指南關掉、begin() 開始時照原本流程出現（先還原再記錄原本狀態），離館也還原 */
  let pre = null, preTry = 0;
  const preHide = i => { if (pre || performance.now() - preTry < 800) return; preTry = performance.now(); let c = null; try { c = collect(i) } catch (e) { } if (!c || !c.labels || !c.labels.length) return; pre = c.labels.map(lb => [lb, lb.visible]); for (const [lb] of pre) lb.visible = false };
  const preShow = () => { if (!pre) return; for (const [lb, v] of pre) { try { lb.visible = v } catch (e) { } } pre = null };
  function begin(i) {
    preShow();
    const c = collect(i); ST.lastCollect = [i, c ? (c.labels || []).length : null]; if (!c) return; ST.shows++; ST.beginAt = performance.now();   /* 拍照、測試用：這一次提示從頁面時間幾毫秒開始 */
    const VW = view(i), cam = VW.camera, tg = VW.orbit && VW.orbit.target ? VW.orbit.target : new THREE.Vector3();
    const yaw = Math.atan2(cam.position.x - tg.x, cam.position.z - tg.z), right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    const lab = new Map(), suns = [], done = new Set();
    /* 不可以被太陽蓋住的東西：Logo（品牌牆裝飾、名稱或貼圖含 logo 的）、人物（看頭部）；名牌在每一格另外算 */
    const logoBoxes = [], heads = [];
    c.sc.traverse(o => { if (!(o.isMesh || o.isSprite) || !visChain(o, c.sc)) return; const m = [].concat(o.material)[0]; const t = m && m.map; const src = t ? ((t.name || '') + ' ' + ((t.source && t.source.data && (t.source.data.src || t.source.data.currentSrc)) || '') + ' ' + ((t.source && (t.source.__wyiSrc || t.source.__wyUrl)) || '')) : '';
      /* 只算 Logo 圖案本身（貼圖是 logo、或名稱是 Logo／金環），不算整塊背板：太陽可以壓在背板的外角上 */
      if ((/logo/i.test(src) || /logo(?!board)|seal|ring/i.test(o.name || '')) && !/board/i.test(o.name || '')) { const b = new THREE.Box3().setFromObject(o); if (!b.isEmpty()) logoBoxes.push(b) } });
    c.sc.traverse(o => { if (o.userData && o.userData.chibi && !heads.includes(o)) heads.push(o) });
    const tags = []; c.sc.traverse(o => { if (o.isSprite && o.userData && (o.userData.wyFixedLabel || o.userData.wyPersonLabel || o.userData.wyLitAct)) tags.push(o) });   /* 名牌（每一格只看這些，不再整館找） */
    /* 12-11 A（陳老闆 08:20／08:25）：每個互動名牌各一顆太陽，一個都不少；太陽在「該互動物件本身」畫面外框的右上角。
       外框用每個零件自己的立體外框 8 個角（跟著零件旋轉，斜放的 X 光、心電圖螢幕不會被放大成一個大方盒），每一格投到畫面上取外框 */
    const ptsOf = L => { const out = []; for (const o of L) { o.updateWorldMatrix(true, false); const g = o.geometry; let b;
        if (o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && g) { if (!g.boundingBox) g.computeBoundingBox(); b = g.boundingBox; if (!b || b.isEmpty()) continue; for (let k = 0; k < 8; k++) out.push(new THREE.Vector3(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z).applyMatrix4(o.matrixWorld)) }
        else { b = new THREE.Box3().setFromObject(o); if (b.isEmpty()) continue; for (let k = 0; k < 8; k++) out.push(new THREE.Vector3(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z)) } } return out };
    const W0 = innerWidth, H0 = innerHeight; cam.updateMatrixWorld(); const V0 = new THREE.Vector3();
    const mk = p => {
      /* 物件：看得到的零件；萬一一個都沒有，退回那一組的點擊範圍；再沒有，就用名牌本身的位置（保證每個名牌都有一顆） */
      if (p.id && suns.some(q => q.id === p.id && !(q.box && p.box && !q.box.isEmpty() && !p.box.isEmpty() && q.box.getCenter(new THREE.Vector3()).distanceTo(p.box.getCenter(new THREE.Vector3())) > 4))) return;/* 12-16 同一種互動分在兩處（訴訟館繳費／書狀左右對面）→ 各放一顆 */ for (let q = p.label; q; q = q.parent) if (q.userData && q.userData.wyNoSun) return;/* 12-15 陳老闆：3F 走廊、電梯不放太陽 */   /* 12-11：同一件家具有兩個名牌（例：企業館 林律師／國際商務），只放一顆太陽 */
      if (/一路連連/.test(p.text || '')) { const ap = []; const cc = new THREE.Vector3(); c.sc.traverse(o => { if (o.isMesh && o.userData && o.userData.litigationZone === 'hierarchy' && o.visible) { new THREE.Box3().setFromObject(o).getCenter(cc); if (Math.abs(cc.x) < 5.5 && cc.z < -3 && cc.y > 1.6) ap.push(o) } }); if (ap.length) p.objs = ap }   /* 12-16 陳老闆：連連看改圓弧後，太陽放在弧頂（第一審、第二審）上，一看就知道是這組 */
      if (/一槌|Be the Judge/.test(p.text || '')) { const gv = []; c.sc.traverse(o => { if (o.isMesh && o.userData && o.userData.wyGavel) gv.push(o) }); if (gv.length) p.objs = gv }   /* 12-11 陳老闆：法槌上放太陽 */
      /* 12-12 陳老闆：員工名牌（企業館林律師等）→ 太陽貼在員工本人身上、跟著員工走；點太陽等於點員工 */
      let follow = null; { const u = p.label.userData || {}; if (u.businessStaff || u.medicalAction === 'staff' || u.familyAction === 'staff' || u.litigationZone === 'staff') { const lp = p.label.getWorldPosition(new THREE.Vector3()); let bd = 4; c.sc.traverse(o => { if (!o.userData || !o.userData.chibi) return; for (let q = o.parent; q; q = q.parent) if (q.userData && q.userData.chibi) return; const w = o.getWorldPosition(new THREE.Vector3()); const d = Math.hypot(w.x - lp.x, w.z - lp.z); if (d < bd) { bd = d; follow = o } }); if (follow) { p.objs = [follow]; p.hit = [follow] } } }
      let src = p.objs.length ? p.objs : (p.hit || []); let pts = ptsOf(src); if (!pts.length) { const q = p.label.getWorldPosition(new THREE.Vector3()); pts = [q] }
      /* 12-25 陳老闆：茶水間飲料櫃（Pinball）的太陽在櫃子最頂端，太高常點不到、會被東西擋 → 太陽降到櫃子中段偏上（櫃高 55% 處） */
      if (/(^|=)fridge$/.test(p.id || '') && pts.length > 1) { const B = new THREE.Box3().setFromPoints(pts), yT = B.min.y + (B.max.y - B.min.y) * .55; pts = pts.map(q => q.y > yT ? new THREE.Vector3(q.x, yT, q.z) : q) }
      /* 12-11 陳老闆：家庭館「家庭會議」只算中間面對鏡頭那張長沙發（沙發是合併成一塊的，不能分零件，直接用長沙發的範圍：x −4.1～2.8、z −0.3～1.5；高度照原本） */
      if (p.id === 'familyAction=sofa' && pts.length) { const B = new THREE.Box3().setFromPoints(pts), L = c.sc.children.length ? null : null; const y0 = B.min.y, y1 = B.max.y; pts = []; for (let k = 0; k < 8; k++) pts.push(new THREE.Vector3(k & 1 ? 2.8 : -4.1, k & 2 ? y1 : y0, k & 4 ? 1.5 : -0.3)) }
      /* 太陽的世界位置：從目前鏡頭看，最靠畫面右上角的那一個角（畫面位置每一格在 place() 再對齊到外框右上角） */
      let best = pts[0], bs = -1e9; for (const q of pts) { V0.copy(q).project(cam); if (V0.z > 1) continue; const sc0 = (V0.x + 1) / 2 * W0 - (1 - V0.y) / 2 * H0; if (sc0 > bs) { bs = sc0; best = q } }
      /* 12-13 一線 v703（醫療館 Logo 太陽）：牆面「降下」（wy-wallcut：牆與貼牆裝潢用水平切面切掉上半）時，Logo 等貼牆物件其實看不見，但太陽的位置是進館那一刻記下的立體外框，照樣算在畫面內 →
         太陽浮在空中（Logo 不見、太陽還在），反過來牆升回時用的也是舊外框。改成記下每個零件的世界高度範圍，每一格依切面高度裁掉看不見的部分；整件都被切掉就不畫太陽 */
      const cutL = []; for (const o of src) if (o && o.isMesh) { const b = new THREE.Box3().setFromObject(o); if (!b.isEmpty()) cutL.push([o, b.min.y]) }
      const vb = new THREE.Box3().setFromPoints(pts); const hpts = typeof i === 'number' ? null : ptsOf((p.hit || []).slice(0, 40));   /* 12-11 三線：城堡轉送點擊時，也在整組點擊範圍裡找點得到的位置 */
      const sp = new THREE.Sprite(sunMat()); sp.position.copy(best); sp.renderOrder = 999; sp.frustumCulled = false; sp.raycast = () => { }; sp.userData.wyNoHint = 1; sp.userData.wyHintSun = p.id || ('label:' + p.text); sp.userData.wyHintLabel = p.text;
      c.sc.add(sp); suns.push({ sp, hitObjs: (p.hit && p.hit.length ? p.hit : p.objs).slice(0, 40), id: p.id || ('label:' + p.text), lk: p.lk, hpts, viaLabel: p.viaLabel ? p.label : null, follow, text: p.text, box: p.box && !p.box.isEmpty() ? p.box : vb, vbox: vb, pts, cutL, ph: suns.length * .37, about: !!p.about, aobjs: p.about ? p.objs : null });
    };
    for (const p of c.pairs) mk(p);
    const addLab = lb => { lab.set(lb, { op: lb.material.opacity, vis: lb.visible, rc: Object.prototype.hasOwnProperty.call(lb, 'raycast') ? lb.raycast : undefined, tr: lb.material.transparent, obr: lb.onBeforeRender, own: Object.prototype.hasOwnProperty.call(lb, 'onBeforeRender'), sc: lb.scale.clone(), cy: lb.center ? lb.center.y : .5 });
    /* 12-11 陳老闆 07:55：0～3 秒名牌在原位置、大小 75%。固定螢幕大小的名牌：wy-labels 算完大小後再乘 0.75（包一層 onBeforeRender），
       名牌互相錯開也改用 75% 的大小重算；其他名牌（牆上平牌、訴訟館浮空牌）直接把大小乘 0.75。離館全部還原 */
    const s0 = lab.get(lb);
      if (lb.userData && lb.userData.wyFixedLabel && typeof s0.obr === 'function') { const orig = s0.obr; lb.onBeforeRender = function (r, scn, cm) { orig.apply(this, arguments); try { const h = (r.domElement && r.domElement.clientHeight) || innerHeight, tn = 2 * Math.tan(((cm && cm.fov) || 50) * Math.PI / 360); const px = this.scale.y * h / tn; this.scale.x *= LS; this.scale.y *= LS; const d = declut(r, scn, cm, h, tn).get(this); if (d !== undefined) this.center.y = .5 + d / (px * LS) } catch (e) { } } }
      else if (!(lb.userData && lb.userData.businessLounge)) lb.scale.set(s0.sc.x * LS, s0.sc.y * LS, s0.sc.z) };
    for (const lb of c.labels) addLab(lb);
    ST.suns = suns.length;
    cur = { i, c, lab, suns, cam, logoBoxes, heads, tags, t0: performance.now(), phase: 0, mk, addLab, ls: 0 };
    tick();
  }
  /* 12-12 陳老闆：館內裝潢、員工名牌是進館後才陸續加上的（例：企業館林律師、醫療館Meet Wei & Yang），開始換太陽那一刻還沒準備好的名牌會一直是文字。
     開始後 12 秒內每秒補一次：有新出現的互動名牌就補上太陽；已經過了名牌顯示時間的，直接收起來 */
  function late() {
    if (!cur) return; let any = false; try { cur.c.sc.traverse(o => { if (!any && (o.isMesh || o.isSprite) && isLabel(o) && !cur.lab.has(o) && !(cur.seen && cur.seen.has(o)) && visChain(o, cur.c.sc)) any = true }) } catch (e) { } if (!any) return;   /* 先便宜地看有沒有新名牌，有才完整整理 */
    let c = null; try { c = collect(cur.i) } catch (e) { return } if (!c) return;
    cur.seen = cur.seen || new Set(); cur.c.sc.traverse(o => { if ((o.isMesh || o.isSprite) && isLabel(o) && !c.labels.includes(o)) cur.seen.add(o) });   /* 刻意不換太陽的名牌（電梯、出口）記下來，不再重複整理 */
    const fresh = c.labels.filter(lb => !cur.lab.has(lb)); if (!fresh.length) return;
    for (const p of c.pairs) if (fresh.includes(p.label)) cur.mk(p);
    for (const lb of fresh) { cur.addLab(lb); if (cur.phase >= 2) { lb.visible = false; if (!(lb.userData && lb.userData.businessLounge)) lb.raycast = NOP } }
    ST.suns = cur.suns.length; ST.late = (ST.late || 0) + fresh.length;
  }
  function end() {
    preShow(); preTry = 0;
    if (!cur) return; const { lab, suns } = cur;
    for (const s of suns) { try { if (s.sp.parent) s.sp.parent.remove(s.sp) } catch (e) { } }
    for (const [lb, s] of lab) { try { lb.material.opacity = s.op; lb.material.transparent = s.tr; lb.visible = lb.userData && lb.userData.wyMeetingPlaque && cur.cam ? cur.cam.position.z > lb.position.z + .12 : s.vis;   /* 12-11 三線：2F 會議室看板的顯示由 index 依鏡頭位置決定 */ if (s.rc === undefined) delete lb.raycast; else lb.raycast = s.rc; if (s.own) lb.onBeforeRender = s.obr; else delete lb.onBeforeRender; lb.scale.copy(s.sc); if (lb.center) lb.center.y = s.cy } catch (e) { } }
    cur = null; ST.suns = 0; ST.aboutSun = null; DC.f = -1; tipHide(); unhookTip();   /* v703：離館清掉，免得讀到上一館的 Logo 太陽位置 */
  }
  const NOP = () => { };
  let tickErr = 0;   /* v593：tick 出錯只記一次，不每格刷錯 */
  function tick() {
    if (!cur) return; requestAnimationFrame(tick);
    try {
    { /* 22:0x 主線（陳老闆：滑全貌 5 秒看名牌，鏡頭回到人物那一刻名牌淡出、小太陽出現）：全貌還在跑就把名牌停在顯示中 */ let pan = false; try { const R = typeof cur.i === 'number' ? (window.__wyRooms || [])[cur.i] : null; pan = !!(R ? ((R._wyPan && R._wyPan.ov && !R._wyPan.done) || R._wyYS) : (window.__wyAF && window.__wyAF.sw)) } catch (e) { } if (pan) { const nw = performance.now(); cur.t0 = nw - (SHOW - .05) * 1000; if (cur.phase > 0) { for (const [lb, st] of cur.lab) { lb.visible = true; lb.material.opacity = st.op; if (lb.raycast === NOP) delete lb.raycast } cur.phase = 0 } } }  /* 全貌期間名牌一直顯示；全貌一結束（鏡頭回到人物）立刻開始淡出、小太陽出現 */
    const t = (performance.now() - cur.t0) / 1000;
    /* 名牌：0～3 秒照原樣；3～3.4 秒淡出；之後隱藏、不能點 */
    if (t >= SHOW && cur.phase < 2) { const k = Math.min(1, (t - SHOW) / FADE); for (const [lb, s] of cur.lab) { lb.material.transparent = true; lb.material.opacity = s.op * (1 - k) } if (k >= 1) { for (const [lb] of cur.lab) { lb.visible = false; if (!(lb.userData && lb.userData.businessLounge)) lb.raycast = NOP } cur.phase = 2 } else cur.phase = 1 }
    /* 太陽：固定 38px；上下跳 9px、1.2 秒一次（落地時壓扁、彈起時拉長一點） */
    const cam = camOf(cur.i); const h = innerHeight || 800; const unit = 2 * Math.tan(((cam && cam.fov) || 50) * Math.PI / 360) / h;
    const off = place(cam);
    /* 12-11 09:17 陳老闆：名牌 5 秒＋淡出 0.5 秒，名牌消失時太陽才出現（不重疊）；太陽在名牌淡出的同時淡入 */
    { const k = (window.__wyRideOn ? 0 : 1) * Math.min(1, Math.max(0, t) / FADE);/* 12-26 陳老闆（全島統一）：介紹卡一關、名牌和小太陽同時出現，名牌 3 秒後照樣淡出，小太陽一直在；位置照原本規則避開名牌 *//* 12-15 搭電梯（走出側門起）不出太陽 */ if (SUNMAT) SUNMAT.opacity = k; if (FADEMAT) FADEMAT.opacity = k * .6; for (const s2 of cur.suns) { const sn = SEEN.has(s2.id) || (s2.lk && SEEN.has(s2.lk)); const want = sn ? FADEMAT : SUNMAT; if (want && s2.sp.material !== want) s2.sp.material = want } for (const s of cur.suns) s.sp.visible = k > 0 && !s.off }   /* 05:35 陳老闆：Logo 太陽跟其他太陽同一時間出現 */
    aboutTip(t, cam, off);
    for (const s of cur.suns) {
      const ph = ((t + s.ph) % PERIOD) / PERIOD, up = Math.abs(Math.sin(ph * Math.PI)), land = Math.max(0, 1 - up * 4);
      const sx = 1 + .12 * land - .04 * up, sy = 1 - .12 * land + .06 * up, px = PX; const o = off.get(s) || [0, 0];
      const pu = s.pulse ? Math.max(0, 1 - (performance.now() - s.pulse) / 220) : 0;   /* 點中：太陽縮一下 */
      const pk = 1 - .28 * Math.sin(pu * Math.PI);
      s.sp.scale.set(unit * px * sx * pk, unit * px * sy * pk, 1);
      /* center 往大＝圖往左／往下；o[0] 往右 px、o[1] 往上 px */
      s.sp.center.set(.5 - o[0] / (px * sx), .5 - (o[1] + BOUNCE * up) / (px * sy));
    }
    } catch (e) { if (!tickErr) { tickErr = 1; try { console.error('wy-hint tick', e) } catch (e2) { } } }
  }
  /* 每一格在畫面上排太陽：不壓到 Logo、名牌、人物頭部；相鄰太陽中心至少 48px。壓到就依序試：往上 22/44/66px、左右 ±44/±88px、斜上；
     回傳每顆太陽的畫面位移（px）。太陽跳動的範圍（往上 9px）也算進去 */
  const SC = new THREE.Vector3(), BX = new THREE.Box3();
  const rectOfBox = (b, cam, W, H) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, ok = false; for (let k = 0; k < 8; k++) { SC.set(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z).project(cam); if (SC.z > 1) continue; ok = true; const x = (SC.x + 1) / 2 * W, y = (1 - SC.y) / 2 * H; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) } return ok ? [x0, y0, x1, y1] : null };
  /* 12-11 A：物件外框＝零件立體外框的角投到畫面（在鏡頭後面的角不算） */
  const rectOfPts = (P, cam, W, H) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, ok = false; for (const q of P) { SC.copy(q).project(cam); if (SC.z > 1) continue; ok = true; const x = (SC.x + 1) / 2 * W, y = (1 - SC.y) / 2 * H; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y } return ok ? [x0, y0, x1, y1] : null };
  /* v703：零件被牆面切面切到的高度上限（看得到的是切面以下）；沒被切＝Infinity */
  const cutTop = o => { const u = o.userData, w = u && u.wyCutW, pl = u && u.wyCutPlane; if (!w || !(w.p > 0) || !pl || !(pl.normal.y < -.5)) return Infinity; return pl.constant / -pl.normal.y };
  /* 這顆太陽目前看得到的外框點：全部零件都被切到 → 點的高度裁到切面；整件切光 → null（不畫） */
  const ptsNow = s => { const L = s.cutL; if (!L || !L.length || s.follow) return s.pts; let cap = -Infinity, all = true;
    for (const [o, y0] of L) { const t = cutTop(o); if (t === Infinity) { all = false; break } if (t > y0 + .02) cap = Math.max(cap, t) }
    if (!all) return s.pts; if (cap === -Infinity) return null; return s.pts.map(q => q.y > cap ? new THREE.Vector3(q.x, cap, q.z) : q) };
  function place(cam) {
    const res = new Map(); if (!cur || !cam) return res; const W = innerWidth, H = innerHeight, obs = [];
    for (const b of cur.logoBoxes) { const r = rectOfBox(b, cam, W, H); if (r) obs.push(r) }
    { const nowU = performance.now(); if (!place.ui || nowU - place.ui.t > 1000) { const L = []; try { for (const e of document.body.children) { const cs = getComputedStyle(e); if (cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .3 || cs.pointerEvents === 'none') continue; const b = e.getBoundingClientRect(); if (b.width < 20 || b.height < 20 || b.width * b.height > W * H * .3 || b.top > 140) continue; L.push([b.left, b.top, b.right, b.bottom]) } } catch (e) { } place.ui = { t: nowU, L } } for (const r of place.ui.L) obs.push(r) }   /* 04:2x：上方標題牌、右上按鈕也算障礙——太陽被標題牌蓋住時點不到（醫療館右轉書櫃那顆），往下讓開 */
    /* 12-11 08:46：人物會走動，不再當障礙（太陽一律貼家具） */
    /* 12-11 陳老闆：太陽一律貼家具右上角，不再為名牌讓位（名牌 5 秒後就消失） */
    const R = PX / 2 + 2, placed = [];
    const hitR = (x, y) => obs.some(r => x + R > r[0] && x - R < r[2] && y + R > r[1] - BOUNCE && y - R < r[3]);
    const hitS = (x, y) => placed.some(q => Math.hypot(q[0] - x, q[1] - y) < 64);
    /* 12-11 陳老闆 07:59：太陽一律在「該組看得到的零件」畫面外框的右上角，中心往外偏 6px，像角落小徽章；衝突時只沿右上→上方小幅移動 */
    /* 12-11 A：避讓只做小幅（最多約 30px），一律還貼著物件右上角；都避不開就留在右上角原位 */
    const C = [[0, 0], [8, -8], [0, -14], [14, -14], [-14, -14], [-16, 0], [0, -24], [18, -22], [-28, 0], [-28, -14], [0, 16], [-16, 16], [0, 32], [-30, 30], [0, 48]];
    for (const s of cur.suns) if (s.follow) { try { const b = new THREE.Box3().setFromObject(s.follow); if (!b.isEmpty()) { const pp = []; for (let k = 0; k < 8; k++) pp.push(new THREE.Vector3(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z)); s.pts = pp; s.box = b; s.vbox = b; if (s.sp.parent) s.sp.parent.worldToLocal(s.sp.position.copy(b.max)) } } catch (e) { } }   /* 跟著員工走 */
    const L = []; for (const s of cur.suns) { if (s.about) continue;   /* fix_about3：Logo 太陽在下面另外排 */ const SP = ptsNow(s); if (!SP) { s.off = true; continue }   /* v703：整件被牆面切掉 */ s.sp.getWorldPosition(SC).project(cam); if (SC.z > 1) continue; const bx = (SC.x + 1) / 2 * W, by = (1 - SC.y) / 2 * H; const r = rectOfPts(SP, cam, W, H); if (!r) continue;
      /* 12-11 09:03：錨點＝家具本身的點（不是外框角落）：右上＝畫面上 x−y 最大的頂點，左上＝−x−y 最大的頂點；太陽中心壓在家具角上往外 8px */
      let tr = null, tl = null, a = -1e9, b = -1e9, inV = 0; for (const q of SP) { SC.copy(q).project(cam); if (SC.z > 1) continue; const x = (SC.x + 1) / 2 * W, y = (1 - SC.y) / 2 * H; if (x >= 0 && x <= W && y >= 0 && y <= H) inV++; if (x - y > a) { a = x - y; tr = [x, y] } if (-x - y > b) { b = -x - y; tl = [x, y] } }
      /* 12-11 09:56：右上角＝家具在畫面上「最右邊那一側的最上緣」：各零件立體外框的 8 個角與 12 條邊，切到畫面右緣內；
         先找最右的 x，再在離最右 25px 以內的點取最上面那一點（家具超出畫面右邊時，就是貼在畫面右緣的頂端輪廓） */
      { const XM = W - 24, P2 = [], E = [[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
        for (let m = 0; m + 7 < SP.length; m += 8) { const g = []; for (let k = 0; k < 8; k++) { SC.copy(SP[m + k]).project(cam); g.push(SC.z > 1 ? null : [(SC.x + 1) / 2 * W, (1 - SC.y) / 2 * H]) }
          for (const q of g) if (q && q[0] <= XM && q[1] >= 0) P2.push(q);
          for (const [u, v] of E) { const A = g[u], B = g[v]; if (!A || !B) continue; if ((A[0] - XM) * (B[0] - XM) < 0) { const t = (XM - A[0]) / (B[0] - A[0]); P2.push([XM, A[1] + (B[1] - A[1]) * t]) } } }
        if (P2.length) { let mx = -1e9; for (const q of P2) if (q[0] > mx) mx = q[0]; let best = null; for (const q of P2) if (q[0] >= mx - 25 && (!best || q[1] < best[1])) best = q; tr = [mx, best[1]] } }
      /* 12-11：家具大部分不在畫面內就不畫它的太陽（避免太陽浮在地板上） */ s.off = !tr || inV < SP.length * .3; if (s.off) continue; L.push([s, bx, by, tr[0] - 4, tr[1] + 4, tl[0] + 4, tl[1] + 4]) }
    L.sort((a, b) => a[4] - b[4]);
    /* 12-11 08:36 陳老闆：太陽不能疊在一起。每顆先試物件右上角（小幅避讓），不行再試左上角；
       有一顆排不下就把它排到最前面重排（最多 8 次），都排不下才留右上角原位 */
    const CL = C.map(([dx, dy]) => [-dx, dy]);
    const tryOrder = ord => { const pl = [], out = new Map(); let fail = -1;
      for (let n = 0; n < ord.length; n++) { const [s, bx, by, x, y, xl, yl] = ord[n]; let got = null;
        for (const [ax, ay, set] of [[Math.min(x, W - R - 2), Math.max(y, R + 2), C]])   /* 家具右上角在畫面外：貼齊畫面右緣（仍在該家具上） */   /* 12-11 09:16 陳老闆：一律右上角，不混用左上 */ { for (const [dx, dy] of set) { const X = ax + dx, Y = ay + dy; if (X < R || X > W - R) continue; if (!hitR(X, Y) && !pl.some(q => Math.hypot(q[0] - X, q[1] - Y) < 48)) { got = [X, Y]; break } } if (got) break }
        if (!got) { if (fail < 0) fail = n; got = [Math.min(x, W - R - 2), Math.max(y, R + 2)] } pl.push(got); out.set(s, [got[0] - bx, by - got[1]]) }
      return [fail, out] };
    let ord = L.slice(), best = null;
    for (let k = 0; k < 8; k++) { const [f, out] = tryOrder(ord); if (!best || f < 0) best = out; if (f < 0) break; const it = ord.splice(f, 1)[0]; ord.unshift(it) }
    if (best) for (const [s, v] of best) res.set(s, v);
    /* fix_about3：Logo 太陽——Logo 圖案畫面外框裁到畫面內；先試右上角，被擋就沿可見範圍右側由上往下、再一欄一欄往左找；不碰介面、離其他太陽 ≥48px；找不到就不顯示 */
    { const A = cur.suns.find(s => s.about); if (A) { A.scr = null; let got = null; const U = topUI(), oth = [];
        for (const s of cur.suns) { if (s === A || s.off || !res.has(s)) continue; s.sp.getWorldPosition(SC).project(cam); if (SC.z > 1) continue; const v = res.get(s); oth.push([(SC.x + 1) / 2 * W + v[0], (1 - SC.y) / 2 * H - v[1]]) }
        const AP = ptsNow(A), r = AP ? rectOfPts(AP, cam, W, H) : null;   /* v703：Logo 所在的牆降下時只算還看得到的部分；整個切掉就不畫 */
        if (r) { const x0 = Math.max(r[0], R + 2), x1 = Math.min(r[2], W - R - 2), y0 = Math.max(r[1], R + BOUNCE + 2), y1 = Math.min(r[3], H - R - 2);
          const free = (X, Y) => !U.some(q => X + R > q[0] && X - R < q[2] && Y + R > q[1] && Y - R - BOUNCE < q[3]) && !oth.some(q => Math.hypot(q[0] - X, q[1] - Y) < 64);
          if (x1 >= x0 && y1 >= y0) for (let X = x1; X >= x0 - .01 && !got; X -= 8) for (let Y = y0; Y <= y1 + .01; Y += 4) if (free(X, Y)) { got = [X, Y]; break } }
        A.off = !got;
        if (got) { const c = new THREE.Vector3(); A.vbox.getCenter(c); if (A.sp.parent) A.sp.parent.worldToLocal(A.sp.position.copy(c)); A.sp.updateMatrixWorld(); A.sp.getWorldPosition(SC).project(cam);
          if (SC.z > 1) A.off = true; else { const bx = (SC.x + 1) / 2 * W, by = (1 - SC.y) / 2 * H; res.set(A, [got[0] - bx, by - got[1]]); A.scr = got } }
        ST.aboutSun = got && !A.off ? [Math.round(got[0]), Math.round(got[1])] : null } }   /* v703：不畫時不回報位置（原本 got 有值但鏡頭後方時仍回報，看起來像「算出位置卻沒畫」） */
    return res;
  }
  /* 點太陽＝點那件傢俱：在畫布上先接到點擊（比原本的點擊程式早），點到太陽就把這次點擊改成點在那件傢俱的位置，交給原本的點擊程式開對應內容；沒點到太陽就什麼都不做（不擋其他點擊） */
  let tap = null, fake = false;
  window.__wyHint.sunXY = () => { try { if (!cur) return []; const cam = camOf(cur.i); const V = new THREE.Vector3(); const off = place(cam); return cur.suns.filter(s => s.sp.visible).map(s => { V.copy(s.sp.position).project(cam); const o = off.get(s) || [0, 0]; return [s.id, Math.round((V.x + 1) / 2 * innerWidth + o[0]), Math.round((1 - V.y) / 2 * innerHeight - o[1] - BOUNCE / 2), V.z < 1] }) } catch (e) { return [] } };   /* 12-14 測試用：每顆太陽畫面上的實際位置（含避開按鈕的偏移） */
  /* 12-14：找出小太陽綁定的那件家具上、真正帶著互動記號的零件（互動程式靠這個記號決定開哪個視窗） */
  const sunObj = s => { const L = (window.wyTapList && window.wyTapList()) || []; const inL = q => { for (let a = q, d = 0; a && d < 12; a = a.parent, d++) if (L.includes(a)) return true; return false };
    if (s.viaLabel) return s.viaLabel; const id = String(s.id || s.lk || ''); const i = id.indexOf('='); if (i < 0) return (s.hitObjs && s.hitObjs[0]) || null; const k = id.slice(0, i), v = id.slice(i + 1);
    const has = q => q && q.userData && q.userData[k] != null && String(q.userData[k]) === v; const ok = q => (has(q) || has(q.parent)) && inL(q);
    let best = null; const pick = root => root && root.traverse(q => { if (!best && ok(q)) best = q });
    for (const h of (s.hitObjs || [])) pick(h); if (!best && cur) pick(cur.c.sc);   /* 先在小太陽那件家具裡找，找不到再在整館找；一律要在可點清單內、帶同一個互動記號（醫療館書櫃上的裝飾書、企業館 1 號旁的人物都不會被挑到） */
    if (!best) for (const q of L) { let hit = false; q.traverse(x => { if (has(x)) hit = true }); if (hit || has(q)) { best = q; break } }
    return best || (s.hitObjs && s.hitObjs[0]) || null };
  const sunFire = s => { let LV = null; try { const o = sunObj(s); if (s.viaLabel) { LV = [s.viaLabel, s.viaLabel.visible]; s.viaLabel.visible = true } if (!o || !window.wyTapDirect || !window.wyTapDirect(o)) ST.err = 'sun-direct-miss:' + s.id } catch (e) { ST.err = 'sun-direct:' + e.message } finally { if (LV) LV[0].visible = LV[1] } ST.sunTaps = (ST.sunTaps || 0) + 1 };
  ST.fire = id => { const s = cur && cur.suns.find(q => q.id === id); if (!s) return 'nosun'; ST.err = ''; sunFire(s); return ST.err || 'ok' };   /* 測試用：照小太陽同一段程式直接觸發 */
  ST.ids = () => cur ? cur.suns.map(q => q.id) : [];
  ST.obj = id => { const s = cur && cur.suns.find(q => q.id === id); return s ? sunObj(s) : null };
  const sunAt = (x, y) => { if (!cur) return null; const cam = camOf(cur.i); const V = new THREE.Vector3(); let best = null, bd = 30;   /* 12-11：每顆太陽的感應範圍＝直徑 44px 的圓，太陽中心至少相隔 48px，所以範圍互不重疊 */
    const off = place(cam);
    for (const s of cur.suns) { if (!s.sp.visible) continue; V.copy(s.sp.position).project(cam); if (V.z > 1) continue; const o = off.get(s) || [0, 0]; const sx = (V.x + 1) / 2 * innerWidth + o[0], sy = (1 - V.y) / 2 * innerHeight - o[1] - BOUNCE / 2; const d = Math.hypot(sx - x, sy - y); if (d < bd) { bd = d; best = s } } return best };
  const hookCanvas = () => { const M = window.__wyMain; const cv = M && M.renderer && M.renderer.domElement; if (!cv || cv.__wyHintTap) return !!(cv && cv.__wyHintTap); cv.__wyHintTap = 1;
    /* 12-11 陳老闆：只認太陽——館內點家具本身不再開互動（名牌顯示那 5 秒，點名牌照樣可以開）；點到家具時，它的太陽縮一下提示 */
    const RC = new THREE.Raycaster(), NDC = new THREE.Vector2();
    const furnHit = (x, y) => { if (!cur) return null; const cam = camOf(cur.i); NDC.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); RC.setFromCamera(NDC, cam); RC.camera = cam;
      const hits = RC.intersectObject(cur.c.sc, true), CS = typeof cur.i !== 'number'; for (const h of hits) { const o = h.object; if (o.userData && o.userData.wyHintSun) continue; if (CS && !visChain(o, cur.c.sc) && !cur.c.inTG(o)) continue;   /* 12-11 三線：城堡 2F 與茶水間在同一個場景，另一區藏起來的家具不算（該層點擊清單裡的隱藏點擊板照算，跟原本點擊程式一樣） */ if (isLabel(o) && (!CS || cur.lab.has(o))) { if (cur.phase < 2) return null }   /* 名牌顯示中可直接點名牌；5 秒後還看得到的牌子（訴訟館審級圓牌）跟家具一樣只認太陽 */ const k0 = keyRaw(o); if (skipped(k0)) return null; /* 城堡電梯、牆、門、咖啡機、薄荷糖：照原本直接開，不攔 */ const k = keyOf(o); if (k) { const id = k.join('='); if (ABOUT_IN[cur.i] && ABOUT.includes(id)) return null;   /* fix_about：直接點 Logo＝照原本程式開事務所介紹（不攔） */ if (CS && !cur.suns.some(s => s.id === id)) return null; return id } } return null };   /* 城堡：沒有太陽的互動（3F 電視、2F 沒名牌的那一區等）照原本直接點 */   /* 跟館內點擊程式一樣：沿射線第一個有互動記號的物件（前面不帶記號的零件不算擋住） */
    /* 12-11 三線（四館室內「拖曳慣性」「兩指縮放」❌ 的根因）：原本手指一按到太陽或互動傢俱，就在按下那一刻 stopImmediatePropagation，
       鏡頭控制（OrbitControls 兩指縮放、wy-grab 拖曳＋慣性、wy-cam 手動模式）根本收不到這根手指：兩指有一指落在傢俱上就縮放不了、從傢俱上開始拖就不動；
       更糟的是一指在地板、一指在傢俱時，地板那根手指放開也被吃掉（blocked 還留著），各鏡頭程式以為那根手指一直按著，之後單指拖曳都被當成兩指，拖曳、慣性全壞到重新整理為止。
       改成：按下一律放行（只記下位置與按到什麼）；放開時確定是「單指、沒移動（12px 內）」的點擊，才攔下這次放開，並補送一個 pointercancel 讓各鏡頭程式把這根手指正常收掉；
       拖曳、兩指手勢一律不攔。點太陽、點傢俱（太陽縮一下）的效果與原本相同。 */
    let blocked = null;
    const P = new Map(); let multi = false;
    const block = e => { if (blocked && !fake) { blocked = null; e.stopImmediatePropagation(); e.preventDefault() } };
    const release = e => { try { cv.dispatchEvent(new PointerEvent('pointercancel', { pointerId: e.pointerId, pointerType: e.pointerType, isPrimary: e.isPrimary, clientX: e.clientX, clientY: e.clientY, bubbles: true })) } catch (er) { } };
    cv.addEventListener('pointerdown', e => { if (fake) return; if (!P.size) { blocked = null; multi = false } else multi = true;
      const sun = !!sunAt(e.clientX, e.clientY); P.set(e.pointerId, { x: e.clientX, y: e.clientY, sun, k: sun ? null : furnHit(e.clientX, e.clientY) }) }, { capture: true });
    cv.addEventListener('pointercancel', e => { if (fake) return; P.delete(e.pointerId); if (!P.size) multi = false }, { capture: true });
    cv.addEventListener('click', block, { capture: true });
    cv.addEventListener('pointerup', e => { if (fake) return; const r = P.get(e.pointerId); P.delete(e.pointerId); const wasMulti = multi; if (!P.size) multi = false;
      if (!r || wasMulti || Math.hypot(e.clientX - r.x, e.clientY - r.y) >= 12) return;   /* 拖曳、兩指：照常交給鏡頭 */
      if (!r.sun) { if (!r.k) return; blocked = r.k; e.stopImmediatePropagation(); release(e); const s0 = cur && cur.suns.find(q => q.id === r.k); if (s0) s0.pulse = performance.now(); ST.blocked = (ST.blocked || 0) + 1; return }
      const s = sunAt(e.clientX, e.clientY); if (!s) return; e.stopImmediatePropagation(); release(e); s.pulse = performance.now();
      /* 12-14 陳老闆：點小太陽直接進行互動——不再在畫面上找點、不再假裝點家具；小太陽把它綁定的那件家具直接交給互動程式（index.html wyTapDirect） */
      setTimeout(() => { blocked = null; sunFire(s) }, 160) }, { capture: true });   /* 太陽先縮一下（0.16 秒）再開 */
    return true };
  const hc = setInterval(() => { if (hookCanvas()) clearInterval(hc) }, 1000);
  /* 進館偵測：人在館內、傳送門與門口柔光已結束、館內歡迎指南已關掉 */
  const guideOpen = () => { for (const e of document.querySelectorAll('aside,[id*="uide"]')) { const cs = getComputedStyle(e); if (cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .2) continue; const r = e.getBoundingClientRect(); if (r.width < 200 || r.height < 120) continue; if (/歡迎來到|Welcome to/.test((e.innerText || '').slice(0, 40))) return true } return false };
  const veil = () => { const v = document.getElementById('wyRoomWaitVeil'); return !!(v && getComputedStyle(v).display !== 'none' && +getComputedStyle(v).opacity > .05) };
  /* 12-11 三線：城堡各層另外要等：電梯（wyRide）、到站／3F 揭幕／2F 打招呼動畫結束（__wyCastleView().busy）、淡出淡入（#wyFade）、
     城堡指南與 3F「老闆今天在嗎」等開場視窗關掉 */
  const fadeOn = () => { for (const id of ['wyFade', 'wyLiftFade']) { const f = document.getElementById(id); if (f && +getComputedStyle(f).opacity > .05) return true } return false };
  const castleModal = () => { for (const id of ['wyMainGuide', 'wyFloorGuide2', 'wyFloorGuide3', 'wyTeaGuide', 'wy3Intro', 'wy345Intro', 'wy507Short', 'wyRideShade', 'wyLobbyDialog', 'dialog']) { const e = document.getElementById(id); if (!e) continue; const cs = getComputedStyle(e); if (cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > .2) return true } return false };
  let inRoom = 0, armed = 0, enterAt = 0, roomAt = 0;
  setInterval(() => {
    try {
      const G = window.__wyGame; if (!G) return; let inside = false, room = 0; try { inside = !!G.inside(); room = +G.room() || 0 } catch (e) { }
      let r = inside && room >= 1 && room <= 4 ? room : 0, busy = false;
      if (inside && !room && window.__wyCastleView) { const V = window.__wyCastleView(); if (V) { r = V.floor === 1 ? 'c1' : V.floor === 2 ? (V.tea ? 'tea' : 'c2') : V.floor === 3 ? 'c3' : 0; busy = !!V.busy || fadeOn() || castleModal() } }   /* 12-11 三線：城堡各層 */
      if (r !== inRoom) { end(); inRoom = r; armed = r ? 1 : 0; enterAt = performance.now(); roomAt = enterAt }
      /* 進館後至少等 1.2 秒（歡迎指南是進館後才跳出來的），再確認門口光、指南都沒有了才開始；城堡另外等電梯、轉場、開場視窗結束（還在轉場就重新計時） */
      ST.loop = [r, armed, busy, !!window.__wyInDoor, veil(), guideOpen(), typeof r !== 'number' && castleModal(), fadeOn()];   /* 測試用：提示狀態 */
      if (r && armed && busy) enterAt = performance.now();
      if (r && armed && (guideOpen() || (typeof r !== 'number' && castleModal()))) preHide(r);
      const c2S = r === 'c2' && window.__wy2SwCalled >= roomAt && window.__wy2Sw && window.__wy2Sw(), c2Go = !!(c2S && performance.now() >= c2S.t0);   /* 05:59：2F 帶一圈一開始就起算，不再等進館 1.2 秒 */
      const hpR = typeof r === 'number' && window.__wyRooms && window.__wyRooms[r] && window.__wyRooms[r]._wyPan, hpGo = !!((hpR && hpR.ov && hpR.rec && !hpR.done) || (typeof r === 'number' && window.__wyRooms[r] && window.__wyRooms[r]._wyYS && window.__wyRooms[r]._wyYS.rec));   /* 22:1x 主線：館內全貌已經開始滑 → 名牌立刻跟著出現（不再等其他條件，否則全貌滑完名牌才出來） */
      if (r && armed && !busy && (hpGo || ((performance.now() - enterAt > 1200 || c2Go) && !window.__wyInDoor && !veil() && !guideOpen()))) {
        /* 05:59 陳老闆：2F 標籤從介紹卡關掉、開始帶一圈那一刻起算（第二次進 2F 不帶一圈就照原本） */
        let go = true, t0 = 0; if (r === 'c2') { const n = performance.now(), cl = window.__wy2SwCalled, S = window.__wy2Sw && window.__wy2Sw(), SW = window.__wySwept;
          if (cl && cl >= roomAt) { if (S) { if (n < S.t0) go = false; else t0 = S.t0 } }
          else if (!cl && !(SW && SW.has('c2')) && n - roomAt < 15000) go = false }
        /* 08:1x 主線：四館同 2F——第一次進館有帶一圈時，標籤從帶一圈開始那一刻起算（指南卡開著時帶一圈還沒開始，標籤也等） */
        else if (typeof r === 'number') { const R = window.__wyRooms && window.__wyRooms[r], P = R && R._wyPan, n = performance.now(); if (P && !P.done) { if (!P.rec || n < P.t0) go = false; else t0 = P.t0 } }
        if (go) { armed = 0; begin(r); if (t0 && cur) { cur.t0 = t0; ST.beginAt = t0; if (r === 'c2') ST.c2Sweep = 1; else ST.hallSweep = r } } }
      if (cur && cur.i === r) { const n = performance.now(); if (n - cur.t0 < 12000) late() /* 每 0.2 秒看一次：新名牌一出現，0.2 秒內就換成太陽 */ }
    } catch (e) { ST.err = String(e && e.message || e).slice(0, 120) }
  }, 200);
  return { stat: () => ST };
}
