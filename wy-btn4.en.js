/* 12-11 陳老闆定稿「方案四」：全站功能鈕統一為寶藍金框圓鈕＋內圈金線＋右上小太陽＋下方奶油小名牌；
   圖示為歐式城堡風金色浮雕（定稿 12-11 19:22）：選單＝德威陽 Logo（奶油底、右下選單小徽章）、全景＝環顧島嶼天際線、回島上＝金色小島＋返回箭頭、電梯＝半圓樓層指針錶、介紹＝歐式手寫合約（羊皮紙＋羽毛筆＋封蠟）。
   擺法：右上直排 選單→全景→回島上（左上留給館名牌），右下電梯／介紹；每顆圓心在同一條直線（距右緣 8＋32px）。只改外觀與位置，不動按鈕功能。 */
const SV = {"pano": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFF1C0\"/><stop offset=\".45\" stop-color=\"#E9C46A\"/><stop offset=\".75\" stop-color=\"#B8862E\"/><stop offset=\"1\" stop-color=\"#F3D27A\"/></linearGradient></defs><path d=\"M24 5.5a18.5 18.5 0 1 1-17.6 12.8\" fill=\"none\" stroke=\"url(#g)\" stroke-width=\"3.12\" stroke-linecap=\"round\"/><path d=\"M3.2 21.2l2.6-6.6 5.4 4.4z\" fill=\"url(#g)\" stroke=\"#5E3F12\" stroke-width=\"1.36\" stroke-linejoin=\"round\"/><g stroke=\"#5E3F12\" stroke-width=\"1.36\" stroke-linejoin=\"round\"><path d=\"M10.5 31c3-1.4 5.4-2 8-2 .3-2.6 1-4.6 2-6l.8-4.4.8 4.4c1.2 1.4 1.8 3.4 2 6 1.8 0 3.4.3 4.8.8.2-1.6.7-2.8 1.4-3.6l.6-2.6.6 2.6c.7.8 1.2 2 1.4 3.6 1.6.5 3.2 1 4.6 1.2-1.4 4.6-7 8.4-13.4 8.4S12 35.6 10.5 31z\" fill=\"url(#g)\"/></g><circle cx=\"24\" cy=\"24\" r=\"1.5\" fill=\"#FFD24D\"/></svg>", "home": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFF1C0\"/><stop offset=\".45\" stop-color=\"#E9C46A\"/><stop offset=\".75\" stop-color=\"#B8862E\"/><stop offset=\"1\" stop-color=\"#F3D27A\"/></linearGradient></defs><g stroke=\"#5E3F12\" stroke-width=\"1.53\" stroke-linejoin=\"round\"><path d=\"M6 36c4-5 12-7 18-7s14 2 18 7c-4 3-11 4-18 4s-14-1-18-4z\" fill=\"url(#g)\"/><path d=\"M26.5 30c.3-6 1.6-10.5 4-14l1.6.6c-2.2 3.4-3.4 7.8-3.6 13.4z\" fill=\"url(#g)\"/><path d=\"M31 16c-4.6-3.8-10.4-2.8-12.4 1 3.8-1 7.6 0 12.4-1zM31 16c3.8-4.6 9.4-4.6 11.4-1-3.8 0-7.6 0-11.4 1zM31 16c-1-4.6 1.8-8.4 5.6-9.4-1 3.8-2.8 6.6-5.6 9.4zM31 16c-5.6 0-8.4 3.8-8.4 7.6 2.8-3.8 5.6-5.6 8.4-7.6z\" fill=\"url(#g)\"/></g><path d=\"M4 41.5c3 1.6 6 1.6 9 0s6-1.6 9 0 6 1.6 9 0 6-1.6 9 0\" fill=\"none\" stroke=\"#E9C46A\" stroke-width=\"1.92\" stroke-linecap=\"round\"/><path d=\"M6.5 22a9.5 9.5 0 0 1 11.5-8.3\" fill=\"none\" stroke=\"url(#g)\" stroke-width=\"3.36\" stroke-linecap=\"round\"/><path d=\"M16 10l4.4 3.6-5 2.6z\" fill=\"url(#g)\" stroke=\"#5E3F12\" stroke-width=\"1.36\" stroke-linejoin=\"round\"/></svg>", "lift": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFF1C0\"/><stop offset=\".45\" stop-color=\"#E9C46A\"/><stop offset=\".75\" stop-color=\"#B8862E\"/><stop offset=\"1\" stop-color=\"#F3D27A\"/></linearGradient></defs><g stroke=\"#5E3F12\" stroke-width=\"1.53\" stroke-linejoin=\"round\"><path d=\"M5 27a19 19 0 0 1 38 0z\" fill=\"url(#g)\"/><path d=\"M10 27a14 14 0 0 1 28 0z\" fill=\"#1A2C66\"/></g><g stroke=\"#E9C46A\" stroke-width=\"1.68\" stroke-linecap=\"round\"><path d=\"M12.4 26.2l2 .2M14 19.6l1.8.9M18.4 14.6l1.2 1.6M24 12.8v2M29.6 14.6l-1.2 1.6M34 19.6l-1.8.9M35.6 26.2l-2 .2\"/></g><path d=\"M24 26.4l7.2-8.2\" stroke=\"#FFE7A8\" stroke-width=\"2.16\" stroke-linecap=\"round\"/><circle cx=\"24\" cy=\"26.4\" r=\"2.4\" fill=\"url(#g)\" stroke=\"#5E3F12\" stroke-width=\"1.36\"/><g stroke=\"#5E3F12\" stroke-width=\"1.36\" stroke-linejoin=\"round\"><path d=\"M15 31.5h18a3.5 3.5 0 0 1 0 7H15a3.5 3.5 0 0 1 0-7z\" fill=\"url(#g)\"/></g><path d=\"M17.4 37l2.6-3.6 2.6 3.6z\" fill=\"#1A2C66\"/><path d=\"M25.4 33.4l2.6 3.6 2.6-3.6z\" fill=\"#1A2C66\"/></svg>", "intro": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFF1C0\"/><stop offset=\".45\" stop-color=\"#E9C46A\"/><stop offset=\".75\" stop-color=\"#B8862E\"/><stop offset=\"1\" stop-color=\"#F3D27A\"/></linearGradient><linearGradient id=\"p\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFFBEF\"/><stop offset=\".6\" stop-color=\"#F6E7C3\"/><stop offset=\"1\" stop-color=\"#E4CC94\"/></linearGradient></defs><g transform=\"rotate(-8 24 24)\"><path d=\"M12 9c4-1.6 9 .8 13-.6s8-1 11 .8c-.8 6 .6 12-.2 18s.8 10-.4 13c-4 1.4-8-.6-12 .6s-9 1.2-12-.4c.8-5-.6-10 .2-15S11.4 14 12 9z\" fill=\"url(#p)\" stroke=\"#B48A45\" stroke-width=\"1.7\"/><path d=\"M12 9c-2.4.4-3.6 2.4-2.6 4.2 1 1.6 3 1.2 3.4-.4\" fill=\"#EBD5A0\" stroke=\"#B48A45\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><path d=\"M15.5 16c3 .4 6-.6 9-.2s5 .6 7.5-.2M15.5 20.5c3 .4 6-.6 9-.2s5 .6 7.5-.2M15.5 25c3 .4 6-.6 9-.2\" fill=\"none\" stroke=\"#B48A45\" stroke-width=\"1.87\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M16 32c1.6-1.6 3-1.2 4 0s2.2 1.4 3.6-.4\" fill=\"none\" stroke=\"#1A2C66\" stroke-width=\"1.87\" stroke-linecap=\"round\"/></g><path d=\"M30.5 33.5l-2.4 9 3.2-2 1.8 3 1-9.6\" fill=\"#B0302A\" stroke=\"#6E1A15\" stroke-width=\"1.02\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"32\" r=\"5.2\" fill=\"#B0302A\" stroke=\"#6E1A15\" stroke-width=\"1.36\"/><circle cx=\"32\" cy=\"32\" r=\"3.4\" fill=\"none\" stroke=\"#E7A49E\" stroke-width=\"1.36\"/><path d=\"M30.6 33.2l1.4-3 1.4 3\" fill=\"none\" stroke=\"#FFE0D6\" stroke-width=\"1.53\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g stroke=\"#5E3F12\" stroke-width=\"1.19\" stroke-linejoin=\"round\"><path d=\"M41.5 4.5c-6 2.5-11 8-14 15l1.6 1c3.6-6 8.4-11 12.4-16z\" fill=\"url(#g)\"/><path d=\"M27.5 19.5l-1.5 3.8 2.9-2.8z\" fill=\"#5E3F12\"/></g></svg>"};
const uri = s => 'data:image/svg+xml,' + encodeURIComponent(s);
const SUNSVG = uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5.6" fill="#FFD24D" stroke="#F0A81E" stroke-width="1"/>' + [0,45,90,135,180,225,270,315].map(a => `<path d="M12 1.2 L13.6 4.6 L10.4 4.6Z" fill="#F6B92B" transform="rotate(${a} 12 12)"/>`).join('') + '</svg>');
const MENUB = uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#1A2C66" stroke="#E9C46A" stroke-width="2"/><path d="M7 8.5h10M7 12h10M7 15.5h10" stroke="#FFE7A8" stroke-width="2" stroke-linecap="round"/></svg>');
SV.play = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1C0"/><stop offset=".45" stop-color="#E9C46A"/><stop offset=".75" stop-color="#B8862E"/><stop offset="1" stop-color="#F3D27A"/></linearGradient></defs><g stroke="#5E3F12" stroke-width="1.53" stroke-linejoin="round"><ellipse cx="24" cy="36" rx="15" ry="5.5" fill="url(#g)"/><path d="M21.6 35V19h4.8v16z" fill="url(#g)"/><circle cx="24" cy="15" r="7.4" fill="url(#g)"/></g><path d="M20.6 12.6a4 4 0 0 1 3.6-2.4" fill="none" stroke="#FFF8E0" stroke-width="1.6" stroke-linecap="round"/><path d="M8 25l-3 2.6L8 30M40 25l3 2.6L40 30" fill="none" stroke="#E9C46A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
SV.guide = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1C0"/><stop offset=".45" stop-color="#E9C46A"/><stop offset=".75" stop-color="#B8862E"/><stop offset="1" stop-color="#F3D27A"/></linearGradient></defs><g stroke="#5E3F12" stroke-width="1.53" stroke-linejoin="round"><path d="M24 15c-4-3-10-4-17-3v23c7-1 13 0 17 3z" fill="url(#g)"/><path d="M24 15c4-3 10-4 17-3v23c-7-1-13 0-17 3z" fill="url(#g)"/></g><path d="M11 17.5c3.4-.4 6.6 0 9 1.4M11 22c3.4-.4 6.6 0 9 1.4M11 26.5c3.4-.4 6.6 0 9 1.4M28 18.9c2.4-1.4 5.6-1.8 9-1.4M28 23.4c2.4-1.4 5.6-1.8 9-1.4M28 27.9c2.4-1.4 5.6-1.8 9-1.4" fill="none" stroke="#7A5418" stroke-width="1.2" stroke-linecap="round"/><path d="M24 15v23" stroke="#5E3F12" stroke-width="1.4"/><path d="M38 5l1.2 3 3 1.2-3 1.2L38 13.4l-1.2-3-3-1.2 3-1.2z" fill="#FFF1C0" stroke="#B8862E" stroke-width=".8"/></svg>';/* 12-15 12:2x 陳老闆：重看新手提示／導覽（右邊同一列往下排、同款圓鈕） */
const I = {}; for (const k in SV) I[k] = uri(SV[k]);
const D = 46, SLOT = 64;
const RC = w => `calc(${8 + (SLOT - w) / 2}px + env(safe-area-inset-right,0px))`;
const top = n => `calc(${14 + n * 76}px + env(safe-area-inset-top,0px))`;
const BLUE = 'radial-gradient(circle,transparent 0 19.4px,rgba(233,196,106,.8) 19.6px 20.4px,transparent 20.6px),radial-gradient(circle at 38% 30%,#5A7FD0,#1A2C66 72%)';
const RING = 'box-shadow:0 0 0 3px #E9C46A,0 0 0 4.5px #8C6420,0 4px 8px rgba(10,20,50,.35)!important';
const disc = (icon, w = D, sz = 38) => `width:${w}px!important;height:${w}px!important;border-radius:50%!important;border:0!important;background:url("${icon}") center/${sz}px no-repeat,${BLUE}!important;${RING}`;
const menuDisc = `width:${D}px!important;height:${D}px!important;border-radius:50%!important;border:0!important;background:url("office-logo-256.png") center/40px no-repeat,radial-gradient(circle at 38% 30%,#FFFDF5,#F1E2BC 75%)!important;${RING}`;
const pill = `white-space:nowrap!important;padding:0 8px!important;border-radius:99px!important;background:#FFF6E2!important;border:1.5px solid #D9B56A!important;color:#1A2B4C!important;font:800 11px/17px WYRound,'PingFang TC','Noto Sans TC',system-ui!important;letter-spacing:1px!important;box-shadow:0 2px 4px rgba(0,0,0,.18)!important`;
const sun = `content:""!important;position:absolute!important;width:18px!important;height:18px!important;background:url("${SUNSVG}") center/contain no-repeat!important;pointer-events:none!important;z-index:2!important`;
const badge = `content:""!important;position:absolute!important;right:-5px!important;bottom:-5px!important;width:18px!important;height:18px!important;background:url("${MENUB}") center/contain no-repeat!important;pointer-events:none!important`;
const SL = (SLOT - D) / 2;
const PANO = ['#wyIslePano', '#wyRoomPano', '#wyCastlePano', 'button[aria-label="Back to 3F office view"]'];
const each = (sel, rest) => PANO.map(x => 'html body ' + x + sel).join(',') + '{' + rest + '}';
const css = `
/* 選單：島上／館內（game-ui .guTR）與城堡（#wyMenuBtn） */
html body .gu.guTR{top:${top(0)}!important;right:${RC(SLOT)}!important;gap:12px!important}
html body .guTR .guRB{position:relative!important;width:${SLOT}px!important}
html body .guTR .guRB .guRnd{position:relative!important;${menuDisc}}
html body .guTR .guRB .guRnd svg{display:none!important}
html body .guTR .guRB .guRnd::after{${badge}}
html body .guTR .guRB .guLbl{margin-top:6px!important;${pill}}
html body .guTR .guRB::before{${sun};left:${SL + D - 11}px;top:-7px}
html body #wyMenuBtn{right:${RC(D)}!important;top:${top(0)}!important;${menuDisc};overflow:visible!important;padding:0!important}
html body #wyMenuBtn i{display:none!important}
html body #wyMenuBtn::after{content:"Menu"!important;position:absolute!important;left:50%!important;top:${D + 6}px!important;transform:translateX(-50%)!important;${pill}}
html body #wyMenuBtn::before{${sun};right:-7px;top:-7px}
html body #wyMenuBtn .b4b{position:absolute;right:-5px;bottom:-5px;width:18px;height:18px;background:url("${MENUB}") center/contain no-repeat;pointer-events:none}
/* 全景（四顆：島上、館內、城堡、3 樓辦公室；文字會在「全景／回人物」間切換，文字當名牌） */
${each('', `right:${RC(SLOT)}!important;top:${top(1)}!important;width:${SLOT}px!important;min-width:0!important;height:${D + 24}px!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;color:transparent!important;font-size:0!important;overflow:visible!important`)}
${each('::before', `content:""!important;position:absolute!important;left:${SL}px!important;top:0!important;${disc(I.pano, D, 42)}`)}
${each('::after', `${sun};left:${SL + D - 11}px;top:-7px`)}
${each(' .b4l', `position:absolute;left:50%;top:${D + 6}px;transform:translateX(-50%);${pill}`)}
/* 回島上（館內、城堡） */
html body .gu.guBack{left:auto!important;right:${RC(SLOT)}!important;top:${top(2)}!important;width:${SLOT}px!important}
html body .guBack i{${disc(I.home, D, 42)}}
html body .guBack i svg{display:none!important}
html body .guBack span{margin-top:6px!important;${pill}}
html body .guBack::before{${sun};left:${SL + D - 11}px;top:-7px}
/* 電梯（右下） */
html body #wyLiftFab{right:${RC(D)}!important;bottom:auto!important;${disc(I.lift, D, 42)};overflow:visible!important}
html body #wyLiftFab i{display:none!important}
html body #wyLiftFab::after{content:"Lift"!important;position:absolute!important;left:50%!important;top:${D + 6}px!important;transform:translateX(-50%)!important;${pill}}
html body #wyLiftFab::before{${sun};right:-7px;top:-7px}
/* 指南卡／開場視窗開著時，右下電梯、介紹先藏起來（不跟卡片疊在一起；卡片關掉就回來） */
html body.b4card #wyLiftFab,html body.b4card #interact.b4i{visibility:hidden!important;pointer-events:none!important}
/* 介紹（島上右下的動作鈕；顯示「介紹」時換成合約圖示，走到門口「進入」或節慶動作時維持原本金色大鈕提示） */
html body #interact.b4i{position:fixed!important;bottom:auto!important;left:auto!important;right:${RC(D)}!important;top:${top(2)}!important;${disc(I.intro, D, 42)};color:transparent!important;font-size:0!important;overflow:visible!important;animation:none!important}
html body #interact.b4i::after{content:"About"!important;position:absolute!important;left:50%!important;top:${D + 6}px!important;transform:translateX(-50%)!important;${pill}}
html body #interact.b4i::before{${sun};right:-7px;top:-7px}
/* 12-12 19:14 陳老闆：右下「進入／求籤」併入右側同一列：圓心與全站按鈕同一直線、方案四寶藍金框＋內圈金線＋右上小太陽；主動作鍵較大（64px）；不用柔光，提示改輕微放大 */
html body.gu-play #interact:not(.b4i){position:fixed!important;left:auto!important;top:auto!important;right:${RC(SLOT)}!important;bottom:calc(91px + env(safe-area-inset-bottom,0px))!important;width:${SLOT}px!important;height:${SLOT}px!important;border-radius:50%!important;border:0!important;background:radial-gradient(circle,transparent 0 27.4px,rgba(233,196,106,.85) 27.6px 28.6px,transparent 28.8px),radial-gradient(circle at 38% 30%,#5A7FD0,#1A2C66 72%)!important;${RING};color:#FFE7A8!important;font:400 17px/1 WYRound,'PingFang TC','Noto Sans TC',system-ui!important;letter-spacing:.5px!important;text-indent:0!important;font-size:15px!important;white-space:nowrap!important;overflow:visible!important;filter:none!important}
html body.gu-play #interact:not(.b4i)::before{${sun};right:-7px;top:-7px}
html body.gu-play #interact.glow:not(.b4i){animation:b4Pulse 2.2s ease-in-out infinite!important}
html body.gu-play #interact.down:not(.b4i){transform:scale(.94)!important}
@keyframes b4Pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
/* 12-12 陳老闆：島上不要「回城堡」；右邊三顆從上排下來：選單→全景→介紹 */
html body #home{display:none!important}
/* 12-15 12:2x 陳老闆：新手提示（島上）／導覽（館內、城堡）重看鈕：右邊同一列接在最後 */
html body #wyGuideFab{position:fixed!important;z-index:60;right:${RC(D)}!important;${disc(I.guide, D, 40)};overflow:visible!important;cursor:pointer;-webkit-tap-highlight-color:transparent}
html body #wyGuideFab::after{content:attr(data-l)!important;position:absolute!important;left:50%!important;top:${D + 6}px!important;transform:translateX(-50%)!important;${pill}}
html body #wyGuideFab::before{${sun};right:-7px;top:-7px}
html body #wyGuideFab.isl{${disc(I.play, D, 40)}}
html body.b4card #wyGuideFab{visibility:hidden!important;pointer-events:none!important}
`;
export function install() {
  const st = document.createElement('style'); st.id = 'wyBtn4CSS'; st.textContent = css; document.head.appendChild(st);
  const O = { childList: true, characterData: true, subtree: true };
  const panoOne = b => { if (b.__b4) return; b.__b4 = 1; let mo;
    const sync = () => { mo.disconnect(); let txt = ''; for (const n of b.childNodes) if (n.nodeType === 3) txt += n.nodeValue; txt = txt.trim();
      let l = b.querySelector('.b4l'); if (!l) { l = document.createElement('span'); l.className = 'b4l'; b.appendChild(l) } if (txt && l.textContent !== txt) l.textContent = txt; mo.observe(b, O) };
    mo = new MutationObserver(sync); sync() };
  const introOne = b => { if (b.__b4) return; b.__b4 = 1; const sync = () => b.classList.toggle('b4i', b.textContent.trim() === 'About'); new MutationObserver(sync).observe(b, O); sync() };
  const menuOne = b => { if (b.__b4) return; b.__b4 = 1; const s = document.createElement('span'); s.className = 'b4b'; b.appendChild(s) };
  const scan = () => { for (const b of document.querySelectorAll(PANO.join(','))) panoOne(b);
    const it = document.getElementById('interact'); if (it) introOne(it);
    const mb = document.getElementById('wyMenuBtn'); if (mb) menuOne(mb) };
  scan(); setInterval(scan, 2000);
  const CARDS = ['wyMainGuide', 'wyFloorGuide2', 'wyFloorGuide3', 'wyTeaGuide', 'wy3Intro', 'wy345Intro', 'wyMedicalGuide', 'wyFamilyGuide'];
  const cardOpen = () => { for (const id of CARDS) { const e = document.getElementById(id); if (!e) continue; const cs = getComputedStyle(e); if (cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > .2 && e.getBoundingClientRect().width > 150) return true }
    for (const e of document.querySelectorAll('.wy175Guide,.wyc')) { const cs = getComputedStyle(e); if (cs.position === 'fixed' && cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > .2 && e.getBoundingClientRect().width > 150) return true } return false };
  setInterval(() => { try { document.body.classList.toggle('b4card', cardOpen()) } catch (e) { } }, 250);
  /* 12-12 陳老闆：全站按鈕一律在右邊同一列由上往下接續排，沒有的按鈕就不佔位置（選單→全景→回島上→電梯→介紹） */
  const vis = e => { if (!e) return false; const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return false; const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 };
  const firstVis = sels => { for (const q of sels) for (const e of document.querySelectorAll(q)) if (vis(e)) return e; return null };
  const stack = () => { try {
    const gf = (() => { let b = document.getElementById('wyGuideFab'); if (!b) { b = document.createElement('div'); b.id = 'wyGuideFab'; b.setAttribute('role', 'button'); b.addEventListener('click', e => { e.stopPropagation(); try { window.wySfx && window.wySfx('tap') } catch (_) { } try { const G = window.__wyGame, ins = G && G.inside && G.inside(); if (ins) { window.__wyGuideReplay && window.__wyGuideReplay() } else { window.wyTutReplay && window.wyTutReplay() } } catch (_) { } }); document.body.appendChild(b) }
      let on = false, lb = ''; try { const G = window.__wyGame, ins = G && G.inside && G.inside(); if (ins) { on = !!(window.__wyGuideCan && window.__wyGuideCan()); lb = 'Guide' } else { on = document.body.classList.contains('gu-play') && !!window.wyTutReplay && !document.getElementById('wyTut'); lb = 'Help' }/* 12-15 12:5x 陳老闆核定：島上「玩法」（配搖桿圖示，玩法的法＝有法度的法），館內、城堡「導覽」（書本圖示） */ b.classList.toggle('isl', lb === 'Help'); } catch (_) { }
      if (b.dataset.l !== lb) b.dataset.l = lb; const d = on ? 'block' : 'none'; if (b.style.display !== d) b.style.display = d; return on ? b : null })();
    const order = [firstVis(['.gu.guTR', '#wyMenuBtn']), firstVis(PANO), firstVis(['.gu.guBack']), firstVis(['#wyLiftFab']), (() => { const it = document.getElementById('interact'); return it && it.classList.contains('b4i') && vis(it) ? it : null })(), gf];
    let n = 0; for (const e of order) { if (!e) continue; const t = top(n); if (e.style.getPropertyValue('top') !== t) { e.style.setProperty('top', t, 'important'); e.style.setProperty('bottom', 'auto', 'important') } n++ }
    const it = document.getElementById('interact'); if (it && !it.classList.contains('b4i') && it.style.getPropertyValue('top')) { it.style.removeProperty('top'); it.style.removeProperty('bottom') }
  } catch (e) { } };
  setInterval(stack, 250); stack();
}
