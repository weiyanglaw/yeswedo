// v513 背景先下載（陳老闆 11-22 同意）：選完角色、開始在島上走之後，才一個一個把「點了才打開」的遊戲檔先存進手機。
// 只下載、不打開，不佔記憶體；畫面有一點忙（有一格畫超過 40 毫秒）就先暫停，等順了再繼續；開場、選角完全不碰。
/* 12-26 陳老闆（進知識島停在「0」很久）：知識島第一頁要用的大檔（共用模型 9MB、開場場景、程式）排最前面先存進手機，進知識島時不用再下載 */
const LIST = ["wyb-wy-mg-open.en.json?v=958", "wybi-f0aaeb0f25162b3b.png", "wybi-44f316d80fa2757c.png", "wybi-8d101312927f6221.png", "wybi-65fb7d71e6280ae2.png", "wybi-357d21cd666f0b15.png", "wybi-5b885fe2a78088ce.png", "wybi-348d7941ad5bad01.png", "wybi-ad21e235f14ac35c.png", "wybi-47ee9248f75efd6e.png", "wybi-2438cd938d449767.png", "wybi-c6a001c81c5320df.png", "wybi-a07b6de9762fc824.png", "wybi-354d6ee697ce7680.png", "wybi-9468f2d1bf602d85.png", "wybi-797e814d964fb12a.png", "wybi-38aaa35618ccdf1b.png", "wybi-b8bf272c2f2741d8.png", "wybi-2c9e392a8af2ad1b.png", "wybi-e359f337da736b1e.png", "wybi-6b4850a45df5dc32.png", "wybi-69a00770c220b437.png", "wybi-2ec4fcc94bdc91c3.png", "wybi-9fe910ed1807bde4.png", "wybi-c2f4c4fffd4be553.png", "wybi-1d0670abd2ee648a.png", "wybi-b697630c9dcd926a.png", "wybi-324a2788ba91bcf5.png", "wybi-5b179ddfb40ffee2.png", "wybi-f79096875ae0659c.png", "wybi-2b4962f4ac02b934.png", "wybi-7b6b5cb36cc84dcc.png", "wybi-1f304386602359da.png", "wybi-24ea41ee6036e8d7.png", "wybi-092fdcef1fa013e3.png", "wybi-91082ee3b3f00606.png", "wybi-770b82c42b95ac40.png", "wybi-ea0e50662ff6120f.png", "wybi-8e4ce09c71a379a9.png", "wybi-296d154f7a2cb147.png", "wybi-928a7e5bf8047a7f.png", "wybi-d57d52d388fdb318.png", "wybi-9616c6385a3be918.png", "wybi-7e08b56cc64501f9.png", "wybi-63074cbaed31cbbc.png", "wybi-3058cdb20805247a.png", "wy-mg-inst.js?v=895", "wy-mg-lux.en.js?v=944e", "wy-three-cap.js?v=961", "wy-mg-slim.js?v=895", "wy-three-base.js?v=895", "three-addon-RoundedBoxGeometry.js?v=895", "three-addon-RoomEnvironment.js?v=895", "chibi-avatar.en.js?v=944e", "wy-desk.en.js?v=944e", "weiyang-logo-tight-v102h.png", "wy-mg-sfx.js?v=906", "wy-mg-qbank.en.js?v=944e", "wy-2f-games.en.html?v=963e", "wy-2f-printer.en.html?v=963e", "wy-tea-games.en.html?v=963e", "wy-tea-gossip.en.html?v=963e", "ph-castle.en.html?v=944e", "ph-lit.en.html?v=944e", "ph-med.en.html?v=944e", "ph-fam.en.html?v=944e", "ph-biz.en.html?v=944e", "ph-biz-bg.jpg?v=931", "ph-biz-logo.png", "ph-biz-seat-you.png", "ph-biz-staff0.png", "ph-biz-staff1.png", "ph-biz-staff2.png", "ph-biz-staff3.png", "ph-castle-bg_castle.jpg?v=931", "ph-castle-logo.png", "ph-castle-seat-you.png", "ph-castle-seat-youM.png", "ph-fam-bg.jpg?v=931", "ph-fam-logo.png", "ph-fam-seat-you.png", "ph-fam-staff0.png", "ph-fam-staff1.png", "ph-fam-staff2.png", "ph-fam-staff3.png", "ph-lit-bg.jpg?v=931", "ph-lit-judge.png", "ph-lit-logo.png", "ph-lit-mq_ref.png", "ph-lit-seat-you.png", "ph-lit-staff0.png", "ph-lit-staff1.png", "ph-lit-staff2.png", "ph-lit-staff3.png", "ph-lit-tpl_foot.png", "ph-lit-tpl_head.png", "ph-med-bg.jpg", "ph-med-logo.png", "ph-med-seat-you.png", "wy-3f-media.en.js?v=944e"];
let started = false;
export function setupPrefetch() {
  if (started || window.__pfOff) return; started = true;
  let lastLong = performance.now(), prev = performance.now();
  const watch = t => { if (t - prev > 40) lastLong = t; prev = t; requestAnimationFrame(watch) }; requestAnimationFrame(watch);
  const ready = () => { if (window.__wyVidGo === 1 && !document.hidden) return true; /* 12-17 08:2x 陳老闆：開場影片播放的這十幾秒（3D 暫停不畫）就開始在背景下載後面要用的檔案 */ const c = document.getElementById('creator'); return (!c || getComputedStyle(c).display === 'none') && !window.wyOpeningOn && !document.body.classList.contains('wy-opening') && !document.hidden };
  const calm = () => window.__pfForce || performance.now() - lastLong > 1500; // __pfForce 只給測試機用（測試機沒有顯示晶片，每格都很慢）
  let i = 0, okSince = 0;
  const tick = async () => {
    if (i >= LIST.length) return;
    if (!ready() || !calm()) { okSince = 0; return setTimeout(tick, 1000) }
    if (!okSince) okSince = performance.now();
    if (performance.now() - okSince < 8000) return setTimeout(tick, 1000); // 開始逛之後先等 8 秒
    const u = LIST[i++];
    try { const r = await fetch(u, { priority: 'low', cache: 'force-cache' }); await r.blob() } catch (e) { }
    setTimeout(tick, 400);
  };
  setTimeout(tick, 3000);
}
