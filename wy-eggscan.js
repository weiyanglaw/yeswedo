// 12-13 館內開蛋掃描動作（三線）：店員說完第 2 句後、第 3 句前由 wy-gacha.js 呼叫
// 順序：鏡頭置中店員（350ms）→ 蛋拋物線跳到店員面前並放大 1.6 倍（0.5s）→ 中段依 opt.method（tablet 掃描線兩次｜calc 數字牌 1 2 3＋叮｜laptop 三條程式碼行｜pen 簽名＋小圓章咚）→ 左右抖三下（0.6s）
// resolve 值為留在店員面前的蛋物件（自建蛋 userData.scanOwn=1，留在 scene，由呼叫端處理）；任何錯誤都 resolve，總時長上限 3 秒保險；不新增 DOM
let AC = null;
function __wyK(k,ms){try{const W=(window.parent&&window.parent.wySfx)?window.parent:window;if(!W.wySfx)return false;const Q=__wyR.q||(__wyR.q={n:[],t:0,mute:0});W.wySfx(k);Q.mute=performance.now()+(ms||0);return true}catch(e){return false}}function __wyOn(){try{return !!((window.parent&&window.parent.wySfx)||window.wySfx)}catch(e){return false}}function __wyR(f){/* 12-16 陳老闆：小遊戲音效統一成全站 6 種（點擊、答錯、得到、完成…）；同一瞬間的幾個音合成一個判斷；沒有主網站時照原聲 */try{const W=(window.parent&&window.parent.wySfx)?window.parent:window;if(!W.wySfx)return false;const Q=__wyR.q||(__wyR.q={n:[],t:0,mute:0});const now=performance.now();if(now<Q.mute)return true;const fs=Array.isArray(f)?f:[f];if(!Q.n.length){Q.t=now;setTimeout(()=>{const n=Q.n;Q.n=[];const fr=n.filter(x=>x>0);let k='tap';if(fr.length){const lo=Math.min(...fr),hi=Math.max(...fr),asc=fr.length>1&&fr[fr.length-1]>fr[0],desc=fr.length>1&&fr[fr.length-1]<fr[0];if(desc&&fr.length>=2||(hi<=330))k='wrong';else if(fr.length>=3&&asc)k='done';else if(fr.length===2||hi>=1150)k='ding'}try{W.wySfx(k)}catch(e){}},0)}for(const x of fs)Q.n.push(+x||0);return true}catch(e){return false}}function tone(...a){if(!__wyR(a[1]))return tone0(...a)}function tone0(type, f, dur, vol = .08) {
  try { if (localStorage.getItem('wy-sound') === 'off') return } catch (e) { }
  try {
    if (!AC || AC.state === 'closed') AC = new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .005); g.gain.setValueAtTime(vol, t + Math.max(.006, dur - .01)); g.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + dur + .01);
  } catch (e) { }
}
const beep = () => tone('square', 1200, .08);
const SND = { key: () => tone('square', 900, .05), ding: () => tone('sine', 1500, .15, .12), type: () => { tone('square', 700, .03, .06); setTimeout(() => tone('square', 700, .03, .06), 60) }, dong: () => tone('sine', 300, .12, .18) };
const kill = (scene, o) => { try { if (!o) return; scene.remove(o); o.traverse(m => { try { m.geometry && m.geometry.dispose(); if (m.material) { m.material.map && m.material.map.dispose(); m.material.dispose() } } catch (e) { } }) } catch (e) { } };
const wait = ms => new Promise(r => setTimeout(r, ms));
const tween = (ms, fn) => new Promise(res => {
  const t0 = performance.now();
  const f = () => { let k = Math.min(1, (performance.now() - t0) / ms); try { fn(k) } catch (e) { k = 1 } if (k < 1) requestAnimationFrame(f); else res() };
  requestAnimationFrame(f);
});

export async function eggScan(T, opt) {
  opt = opt || {};
  let done = false, out = null;
  const run = async () => {
    const { scene, camera, staffPos, actorPos } = opt;
    // 嗶聲：館內音效表（game-ui.js SFX）沒有 beep，預設用本檔 WebAudio 嗶；opt.sfxBeep 為 true 才改走 opt.sfx('beep')
    const doBeep = () => { try { if (opt.sfxBeep && typeof opt.sfx === 'function') opt.sfx('beep'); else beep() } catch (e) { } };
    if (!T || !scene || !staffPos) return;
    // 1) 鏡頭置中店員
    try { if (typeof opt.pan === 'function') { opt.pan(staffPos.x, staffPos.z); await wait(350) } } catch (e) { }
    if (done) return;
    // 蛋：沿用傳入的蛋；沒有就自建同款雙色橢圓蛋
    let egg = opt.egg, own = false;
    try {
      if (egg) {
        egg.userData.scanOrig = { parent: egg.parent, position: egg.position.clone(), scale: egg.scale.clone(), quaternion: egg.quaternion.clone() };
        scene.attach(egg);
      } else {
        own = true; const c = opt.colors || ['#3F63B5', '#E8743B'], R0 = .3;
        egg = new T.Group(); egg.userData.egg = 1; egg.userData.scanOwn = 1;
        const top = new T.Mesh(new T.SphereGeometry(R0, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), new T.MeshStandardMaterial({ color: c[0], roughness: .32 })); top.scale.y = 1.1;
        const bot = new T.Mesh(new T.SphereGeometry(R0, 24, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new T.MeshStandardMaterial({ color: c[1], roughness: .32 })); bot.scale.y = 1.15;
        egg.add(top, bot);
        const a = actorPos || staffPos; egg.position.set(a.x, a.y + 1, a.z);
        scene.add(egg);
      }
    } catch (e) { return }
    out = egg;
    // 2) 拋物線跳到店員面前（往玩家方向 0.9m、高 1.3m），同時放大 1.6 倍
    const from = egg.position.clone(), s0 = egg.scale.clone(), s1 = s0.clone().multiplyScalar(1.6);
    const to = new T.Vector3(staffPos.x, staffPos.y + 1.3, staffPos.z);
    try {
      const ap = actorPos || from; const d = new T.Vector3(ap.x - staffPos.x, 0, ap.z - staffPos.z);
      if (d.lengthSq() > 1e-6) { d.normalize(); to.x += d.x * .9; to.z += d.z * .9 }
    } catch (e) { }
    const peak = Math.max(from.y, to.y) + .6;
    await tween(500, k => {
      const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      egg.position.x = from.x + (to.x - from.x) * e; egg.position.z = from.z + (to.z - from.z) * e;
      egg.position.y = (1 - k) * (1 - k) * from.y + 2 * (1 - k) * k * (2 * peak - (from.y + to.y) / 2) + k * k * to.y;
      egg.scale.lerpVectors(s0, s1, e);
    });
    if (done) return;
    // 3) 依 method 換中段：tablet 掃描線（預設）｜calc 計算機數字牌｜laptop 筆電程式碼行｜pen 鋼筆簽名＋小圓章
    try {
      egg.updateMatrixWorld(true);
      const box = new T.Box3().setFromObject(egg), sz = box.getSize(new T.Vector3()), ct = box.getCenter(new T.Vector3());
      const w = Math.max(sz.x, sz.z), h = sz.y, rad = w / 2;
      const dir = new T.Vector3(0, 0, 1);
      if (camera) { camera.getWorldPosition(dir); dir.sub(ct); dir.y = 0; if (dir.lengthSq() < 1e-6) dir.set(0, 0, 1); dir.normalize() }
      const ry = Math.atan2(dir.x, dir.z), gold = () => new T.MeshBasicMaterial({ color: '#C9A66B' });
      // 蛋正面座標系：原點在蛋中心朝鏡頭的表面外 0.04m，x 橫向、y 向上、z 朝鏡頭
      const front = () => { const g = new T.Group(); g.position.set(ct.x + dir.x * (rad + .04), ct.y, ct.z + dir.z * (rad + .04)); g.rotation.y = ry; scene.add(g); return g };
      const m = ['tablet', 'calc', 'laptop', 'pen'].includes(opt.method) ? opt.method : 'tablet';
      if (m === 'tablet') {
        let line = null;
        try {
          line = new T.Mesh(new T.BoxGeometry(w * 1.3, .02, .02), gold()); line.rotation.y = ry;
          line.position.set(ct.x + dir.x * (rad + .04), box.max.y, ct.z + dir.z * (rad + .04)); scene.add(line);
          for (let i = 0; i < 2 && !done; i++) { doBeep(); await tween(350, k => { line.position.y = box.max.y + (box.min.y - box.max.y) * k }) }
        } finally { kill(scene, line) }
      } else if (m === 'calc') {
        const sp = [];
        try {
          const g = new T.Group(); g.position.set(ct.x, box.max.y + .12, ct.z); g.rotation.y = ry; scene.add(g); sp.push(g);
          const S = w * .38;
          for (let i = 0; i < 3; i++) {
            const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
            x.fillStyle = '#C9A66B'; x.beginPath(); if (x.roundRect) x.roundRect(8, 8, 112, 112, 24); else x.rect(8, 8, 112, 112); x.fill();
            x.fillStyle = '#1A2B4C'; x.font = 'bold 84px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(i + 1), 64, 68);
            const tx = new T.CanvasTexture(c); if (T.SRGBColorSpace) tx.colorSpace = T.SRGBColorSpace;
            const s = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: false, alphaTest: .5 })); s.position.set((i - 1) * S * 1.15, 0, 0); s.scale.setScalar(.001); s.visible = false; g.add(s);
          }
          const hit = [0, 0, 0]; let dg = 0;
          await tween(800, k => {
            const t = k * 800;
            for (let i = 0; i < 3; i++) {
              const s = g.children[i], t0 = i * 250; if (t < t0) continue;
              if (!hit[i]) { hit[i] = 1; s.visible = true; SND.key() }
              const u = (t - t0) / 1000, p = Math.min(1, u / .12);
              s.scale.setScalar(S * Math.max(.001, p < 1 ? p * 1.25 - .25 * Math.sin(p * Math.PI) : 1));
              s.position.y = Math.min(.2, u * .2 / .3);
            }
            if (t >= 700 && !dg) { dg = 1; SND.ding() }
          });
          if (!dg) SND.ding();
        } finally { sp.forEach(o => kill(scene, o)) }
      } else if (m === 'laptop') {
        let g = null;
        try {
          g = front(); const L = [.62, .4, .52];
          L.forEach((l, i) => { const b = new T.Mesh(new T.BoxGeometry(w * l, h * .055, .012), gold()); b.position.set(-w * .32 + w * l / 2, h * .16 - i * h * .13, 0); b.visible = false; g.add(b) });
          const on = [0, 0, 0];
          await tween(700, k => { const t = k * 700; for (let i = 0; i < 3; i++) if (t >= i * 200 && !on[i]) { on[i] = 1; g.children[i].visible = true; SND.type() } });
        } finally { kill(scene, g) }
      } else {
        let g = null;
        try {
          g = front(); const N = 18, x0 = -w * .38, x1 = w * .38, A = h * .07, yb = h * .05;
          const P = []; for (let i = 0; i <= N; i++) { const u = i / N; P.push(new T.Vector2(x0 + (x1 - x0) * u, yb + Math.sin(u * Math.PI * 3) * A * (1 - u * .4))) }
          const segs = [];
          for (let i = 0; i < N; i++) { const a = P[i], b = P[i + 1], d = b.clone().sub(a); const sg = new T.Mesh(new T.BoxGeometry(d.length() + .012, .018, .012), gold()); sg.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, 0); sg.rotation.z = Math.atan2(d.y, d.x); sg.visible = false; g.add(sg); segs.push(sg) }
          await tween(600, k => { const n = Math.ceil(k * N); for (let i = 0; i < n; i++) segs[i].visible = true });
          const r = w * .35 / 2, st = new T.Mesh(new T.CylinderGeometry(r, r, .03, 28), gold()); st.rotation.x = Math.PI / 2; st.position.set(w * .2, -h * .2, .35); g.add(st);
          let hitd = 0;
          await tween(280, k => {
            if (k < .5) { st.position.z = .35 * (1 - k * 2); st.scale.setScalar(1) }
            else { if (!hitd) { hitd = 1; SND.dong() } st.position.z = 0; const b = (k - .5) / .5; st.scale.set(1 + Math.sin(b * Math.PI) * .18, 1 - Math.sin(b * Math.PI) * .3, 1 + Math.sin(b * Math.PI) * .18) }
          });
          await wait(120);
        } finally { kill(scene, g) }
      }
    } catch (e) { }
    if (done) return;
    // 4) 左右抖三下（繞 z 軸 ±0.25 rad），回正
    const rz = egg.rotation.z;
    await tween(600, k => { egg.rotation.z = rz + (k < 1 ? Math.sin(k * Math.PI * 6) * .25 * (1 - k * .3) : 0) });
    try { egg.rotation.z = rz } catch (e) { }
  };
  return new Promise(res => {
    const fin = () => { if (!done) { done = true; res(out) } };
    const cap = setTimeout(fin, 3000);
    run().catch(() => { }).finally(() => { clearTimeout(cap); fin() });
  });
}
