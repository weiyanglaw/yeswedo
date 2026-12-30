// Wei & Yang | YES, WE DO! v485 — 遊戲介面（島上名牌、Menu、搖桿、情境按鈕、四館名牌、轉場、Sound）
// 只改外觀與排列；原本按鈕的功能全部沿用（新按鈕一律轉按原本的按鈕或呼叫原本的函式）。
// Castle室內維持原本介面（Castle之後大改版）。
(function(){
 const $=id=>document.getElementById(id);
 const F='WYRound,"Huninn","PingFang TC","Noto Sans TC",sans-serif';
 const THEME={0:['#2E4A7A','#1A2B4C','#0E1A31'],1:['#E07A3A','#B4511C','#7A3410'],2:['#2F8A6A','#1B6149','#0C3A2B'],3:['#B44A6A','#85304B','#5A1C30'],4:['#7A55A8','#553878','#2E1D45'],5:['#3E9A8A','#2A7468','#164840']};
 const OUT_HINT={0:'Walk to the front door to enter',1:'Walk to the front door to enter',2:'Walk to the front door to enter',3:'Walk to the front door to enter',4:'Walk to the front door to enter',5:'Walk to the front door to enter'};
 const SLOGAN={1:'In court, YES, WE DO!',2:'Records in hand, YES, WE DO!',3:'Family first, YES, WE DO!',4:'Grow big, YES, WE DO!'};
 const IC={
  menu:'<svg viewBox="0 0 24 24" stroke="#fff" stroke-width="2.8" stroke-linecap="round" fill="none"><path d="M5 7h14M5 12h14M5 17h14"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"><path d="M4 5.5C6 4.5 9 4.5 12 6c3-1.5 6-1.5 8-.5V19c-2-1-5-1-8 .5-3-1.5-6-1.5-8-.5z"/><path d="M12 6v13.5"/></svg>',
  door:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M14 4H6v16h8M10 12h10M17 9l3 3-3 3"/></svg>'};

 /* ---------- 樣式 ---------- */
 const css=document.createElement('style');css.id='wyGameUI';css.textContent=`
 .gu{font-family:${F};-webkit-user-select:none;user-select:none}
 .guBadge{position:fixed;z-index:60;top:calc(12px + env(safe-area-inset-top,0px));left:12px;display:flex;align-items:center;transition:opacity .3s,transform .3s;pointer-events:none}
 .guEm{position:relative;z-index:2;flex:none;width:52px;height:52px;border-radius:50%;background:#fff;border:3px solid #fff;box-shadow:0 0 0 3px #D9B56A,0 5px 0 3px var(--d),0 9px 14px #0004;display:grid;place-items:center}
 .guEm img{width:41px;height:41px;object-fit:contain}
 .guTab{position:relative;overflow:hidden;margin-left:-13px;padding:6px 15px 6px 20px;border-radius:0 15px 15px 0;background:linear-gradient(180deg,var(--c1),var(--c2));color:#fff;box-shadow:inset 0 2px 0 #ffffff40,0 4px 0 var(--d),0 8px 12px #0003;border:2px solid #fff;white-space:nowrap;max-width:calc(100vw - 150px)}
 .guTab b{display:block;font-size:16px;font-weight:400;letter-spacing:2px;line-height:1.2;text-shadow:0 2px 0 #0003}
 .guTab span{display:block;font-size:11px;color:#FFE7B0;letter-spacing:1.2px;margin-top:1px;overflow:hidden;text-overflow:ellipsis}
 .guShine:after{content:"";position:absolute;top:-20%;bottom:-20%;width:30%;left:-40%;background:linear-gradient(100deg,transparent,#fff9 45%,#fff 50%,#fff9 55%,transparent);transform:skewX(-18deg);animation:guShine .9s ease-out forwards}
 @keyframes guShine{to{left:130%}}
 .guFlip{animation:guFlip .6s cubic-bezier(.3,1.4,.5,1)}
 @keyframes guFlip{0%{transform:perspective(400px) rotateX(0)}45%{transform:perspective(400px) rotateX(90deg)}55%{transform:perspective(400px) rotateX(-90deg)}100%{transform:perspective(400px) rotateX(0)}}
 .guPop{animation:guPop .6s cubic-bezier(.3,1.6,.5,1)}
 @keyframes guPop{0%{transform:scale(.55) rotate(-20deg)}100%{transform:none}}
 .guTR{position:fixed;z-index:60;top:calc(14px + env(safe-area-inset-top,0px));right:12px;display:flex;gap:10px;transition:opacity .3s}
 .guRB{text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
 .guRnd{width:48px;height:48px;border-radius:50%;border:3px solid #fff;display:grid;place-items:center;box-shadow:0 0 0 2px #D9B56A,0 5px 0 2px var(--d),0 9px 14px #0003;background:linear-gradient(180deg,var(--c1),var(--c2));transition:transform .1s,box-shadow .1s}
 .guRnd svg{width:22px;height:22px}
 .guLbl{display:inline-block;margin-top:8px;padding:1px 7px;border-radius:99px;background:#1A2B4Cd9;border:1px solid #D9B56A;font-size:11px;color:#FFE7B0;letter-spacing:1px;white-space:nowrap}
 .guRB.down .guRnd{transform:translateY(4px);box-shadow:0 0 0 2px #D9B56A,0 1px 0 2px var(--d),0 4px 8px #0003}
 .guMenu{position:fixed;z-index:200;inset:0;background:#0E1A3166;display:none;justify-content:flex-end;align-items:flex-start;padding:calc(84px + env(safe-area-inset-top,0px)) 12px 0}
 .guMenu.on{display:flex}
 .guCard{width:min(250px,80vw);max-height:calc(100dvh - 96px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:10px;border-radius:20px;background:#FFFBF2;border:3px solid #fff;box-shadow:0 0 0 3px #D9B56A,0 6px 0 3px #B88A3E,0 16px 28px #0006;animation:guCardIn .3s cubic-bezier(.3,1.5,.5,1)}
 @keyframes guCardIn{0%{transform:scale(.75);opacity:0}100%{transform:none;opacity:1}}
 .guMi{display:flex;align-items:center;gap:8px;padding:9px 11px;margin:5px 0;border-radius:13px;background:#F4ECDD;box-shadow:0 3px 0 #D9C9A8;color:#1A2B4C;text-decoration:none;cursor:pointer}
 .guMi b{flex:1;font-size:15px;font-weight:400;letter-spacing:0}
 /* 12-17 英文版選單：英文字距拿掉、說明字縮小靠右、整張卡最高到螢幕底並可捲動（原本太長拉不到底） */.guMi small{font-size:11px;line-height:1.25;color:#8A6A34;text-align:right;max-width:48%}
 .guMi.line{background:linear-gradient(180deg,#22D46B,#06B04A);box-shadow:0 3px 0 #04843a}.guMi.line b,.guMi.line small{color:#fff}
 .guMi.down{transform:translateY(2px);box-shadow:0 1px 0 #D9C9A8}
 .guSeg{display:flex;border-radius:10px;overflow:hidden;border:1.5px solid #D9B56A}
 .guSeg span{padding:3px 9px;font-size:12px;color:#8A6A34;background:#fff}
 .guSeg span.on{background:linear-gradient(180deg,#FFE7A8,#D9A84E);color:#4A2E08}
 .guHelp{display:none;margin:2px 4px 6px;padding:8px 10px;border-radius:11px;background:#fff;font-size:12.5px;line-height:1.7;color:#4a3f35}
 .guHelp.on{display:block}
 .guToast{position:fixed;z-index:55;left:50%;top:calc(86px + env(safe-area-inset-top,0px));transform:translateX(-50%);white-space:nowrap;padding:7px 17px;border-radius:99px;background:#FFFBF2;border:3px solid #fff;box-shadow:0 0 0 2px #D9B56A,0 4px 0 2px #B88A3E,0 10px 16px #0003;font-size:13.5px;color:var(--d);letter-spacing:1px;transition:opacity .5s,transform .5s;pointer-events:none}
 .guToast.gone{opacity:0;transform:translate(-50%,-10px)}
 .guRipple{position:fixed;z-index:30;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;border:3px solid #FFE29A;box-shadow:0 0 10px #FFD36E;pointer-events:none;animation:guRip .6s ease-out forwards}
 @keyframes guRip{0%{transform:scale(.4);opacity:1}100%{transform:scale(3.2);opacity:0}}
 .guIris{position:fixed;z-index:500;left:50%;top:50%;width:0;height:0;border-radius:50%;pointer-events:none;display:none}
 .guIris i{position:absolute;left:50%;top:50%;width:var(--s);height:var(--s);transform:translate(-50%,-50%);border-radius:50%;box-shadow:0 0 0 250vmax #1A2B4C}
 .guIris img{position:absolute;left:50%;top:50%;width:84px;height:84px;margin:-42px;border-radius:50%;background:#fff;padding:8px;box-shadow:0 0 0 4px #D9B56A;opacity:0;transform:scale(.4);transition:opacity .18s,transform .3s cubic-bezier(.3,1.6,.5,1)}
 .guIris.logo img{opacity:1;transform:none}
 /* 原本的島上元件：收起或換裝 */
 body.gu-out #top,body.gu-out #hud,body.gu-out #hint,body.gu-out #wyEntryGuide,body.gu-out #wyGestures{display:none!important}
 body.gu-out #wyDoorPrompt{opacity:0!important;pointer-events:none!important}
 body.gu-play #joy{left:22px!important;bottom:calc(28px + env(safe-area-inset-bottom,0px))!important;width:118px!important;height:118px!important;background:radial-gradient(circle,#1A2B4C55,#1A2B4Ccc 72%)!important;border:3px solid #fff!important;box-shadow:0 0 0 2.5px #D9B56A,0 5px 0 2.5px #0E1A31,0 10px 16px #0004!important}
 body.gu-play #joy:before{content:"";position:absolute;inset:12px;border-radius:50%;border:1.5px dashed #D9B56A88;pointer-events:none}
 body.gu-play #knob{width:52px!important;height:52px!important;background:radial-gradient(circle at 40% 30%,#FFF4D2,#F2CF7E 45%,#C9963F)!important;border:3px solid #fff;box-shadow:0 0 0 2px #B88A3E,0 4px 0 2px #8A6224,0 8px 12px #0004!important}
 body.gu-play #controls{right:16px!important;bottom:calc(26px + env(safe-area-inset-bottom,0px))!important;width:150px;height:140px;flex-direction:row!important}
 body.gu-play #controls button{position:absolute;padding:0!important;font-family:${F}!important;font-weight:400!important;cursor:pointer;transition:transform .1s,box-shadow .1s,filter .3s,opacity .3s}
 body.gu-play #interact{right:0;top:0;width:86px;height:86px;border-radius:50%!important;border:4px solid #fff!important;background:radial-gradient(circle at 40% 30%,#FFF4D2,#F2CF7E 45%,#C9963F)!important;box-shadow:0 0 0 3px #B88A3E,0 7px 0 3px #8A6224,0 14px 20px #0004!important;color:#4A2E08!important;font-size:19px!important;letter-spacing:3px}
 body.gu-play #interact.wyNoEnter{visibility:hidden!important;pointer-events:none!important}
 body.gu-play #interact.glow{animation:guBreathe 2.2s ease-in-out infinite}
 body.gu-play #interact.dim{filter:grayscale(.6) brightness(.95);opacity:.6;animation:none}
 @keyframes guBreathe{0%,100%{filter:drop-shadow(0 0 0 #FFE29A00)}50%{filter:drop-shadow(0 0 12px #FFE29Aee)}}
 body.gu-play #home{left:0;bottom:0;width:60px;height:60px;border-radius:50%!important;border:3px solid #fff!important;background:linear-gradient(180deg,#2E4A7A,#1A2B4C)!important;box-shadow:0 0 0 2px #B88A3E,0 5px 0 2px #0E1A31,0 10px 14px #0004!important;color:#FFE7B0!important;font-size:12.5px!important}
 body.gu-play #interact.down{transform:translateY(6px);box-shadow:0 0 0 3px #B88A3E,0 1px 0 3px #8A6224,0 6px 10px #0004!important}
 body.gu-play #home.down{transform:translateY(4px);box-shadow:0 0 0 2px #B88A3E,0 1px 0 2px #0E1A31,0 5px 8px #0004!important}
 body.gu-play #wyWalkUI{left:22px!important;bottom:calc(28px + env(safe-area-inset-bottom,0px))!important;width:118px!important;height:118px!important}
 body.gu-play #wyJoyBase{width:118px!important;height:118px!important;box-sizing:border-box;background:radial-gradient(circle,#1A2B4C55,#1A2B4Ccc 72%)!important;border:3px solid #fff!important;box-shadow:0 0 0 2.5px #D9B56A,0 5px 0 2.5px #0E1A31,0 10px 16px #0004!important}
 body.gu-play #wyJoyBase:before{content:"";position:absolute;inset:10px;border-radius:50%;border:1.5px dashed #D9B56A88;pointer-events:none}
 body.gu-play #wyJoyKnob{left:30px!important;top:30px!important;width:52px!important;height:52px!important;background:radial-gradient(circle at 40% 30%,#FFF4D2,#F2CF7E 45%,#C9963F)!important;border:3px solid #fff!important;box-shadow:0 0 0 2px #B88A3E,0 4px 0 2px #8A6224,0 8px 12px #0004!important}
 /* 四館：原本的標題列與按鈕收起 */
 body.gu-room #officeUI>div:first-child,body.gu-room #wyV151Controls,body.gu-room #hint{visibility:hidden!important}
 /* 12-11 三線：舊島上提示 #hint 遊戲中一律不顯示。原本只靠 gu-out（島上）、gu-room（四館）藏，Castle setCastle()／搭電梯 setHidden() 會拿掉 gu-out，
    寬度 >420px 時它就跑出來疊在Castle底部膠囊提示後面 */
 body.gu-play #hint{display:none!important}body.gu-play:not(.gu-out) #wyFootLinks{display:none!important}
 body.gu-room #officeUI span{visibility:hidden}
 /* Guide打開時，名牌與按鈕讓位 */
 .guSnd{position:fixed;z-index:60;top:calc(98px + env(safe-area-inset-top,0px));right:18px;width:42px;height:42px;border-radius:50%;border:2.5px solid #D9B56A;background:#1A2B4C;display:grid;place-items:center;box-shadow:0 4px 0 #0E1A31,0 6px 14px #0005;transition:opacity .3s,transform .15s;-webkit-tap-highlight-color:transparent}
 .guSnd:active{transform:translateY(3px);box-shadow:0 1px 0 #0E1A31}
 .guSnd svg{width:22px;height:22px}
 .guSnd.off{background:#5B6577;border-color:#9AA3B2}
 body.gu-guide .guSnd,body.wy-opening .guSnd{opacity:0!important;pointer-events:none!important}
 body.gu-guide .guBadge,body.gu-guide .guTR,body.gu-guide .guToast{opacity:0!important;pointer-events:none!important}
 /* 島上時左下角人物從搖桿上方探頭 */
 body.gu-out .wyCH{bottom:150px!important}
 body.gu-out .wyCHCloud{bottom:246px!important}
 /* 圓體字 */
 .wyGHCloud,.wyCHCloud,#wyRC .rc-band b,#wyRC .rc-n,.wy175Guide h3,#wyMedicalGuide h3,#wyFamilyGuide h3,#wyMainGuide h3{font-family:${F}!important;font-weight:400!important}
 @media (max-height:760px){.wy175Guide,#wyMedicalGuide,#wyFamilyGuide,#wyMainGuide{padding:15px 18px 13px!important}.wy175Guide p,#wyMedicalGuide p,#wyFamilyGuide p,#wyMainGuide p{margin:0 0 7px!important}.wy175Guide h3,#wyMedicalGuide h3,#wyFamilyGuide h3,#wyMainGuide h3{margin:8px 0 9px!important}.wy175Guide button,#wyMedicalGuide button,#wyFamilyGuide button,#wyMainGuide button{margin-top:10px!important;min-height:42px!important}}
 
 /* v515 右上按鈕：動森風圓胖泡泡，小一點、排一直排貼右邊，不擋畫面 */
 .gu.guTR{flex-direction:column!important;align-items:flex-end!important;gap:10px!important;right:8px!important}
 .guTR .guRB{display:flex;flex-direction:column;align-items:center}
 .guTR .guRB .guRnd{width:40px!important;height:40px!important;border-width:2.5px!important}
 .guTR .guRB .guRnd svg{width:19px!important;height:19px!important}
 .guTR .guRB .guLbl{position:relative;z-index:2;font-size:10px!important;padding:0 6px!important;margin-top:6px!important;line-height:1.5!important}
 .guTR .guRB:active .guRnd{transform:scale(.9) translateY(2px)}
 .guTR .guSW .guSnd{position:static!important;width:40px!important;height:40px!important;border-width:2.5px!important;margin:0!important;right:auto!important;top:auto!important}
 .guTR .guSW .guSnd svg{width:19px!important;height:19px!important}
 .gu.guToast{top:auto!important;bottom:calc(150px + env(safe-area-inset-bottom,0px))!important}

 /* v516 陳老闆定案（推薦一）：左上返回鍵＋右上一顆Menu（可愛手機面板），右邊不再一排按鈕 */
 .guSW{display:none!important}
 .gu.guSnd{display:none!important}
 .guCard .guMi b{white-space:nowrap}
 .gu.guBack{position:fixed;z-index:61;left:calc(12px + env(safe-area-inset-left,0px));top:calc(96px + env(safe-area-inset-top,0px));display:none;flex-direction:column;align-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
 .guBack.on{display:flex}
 .guBack i{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:#1A2B4C;border:2.5px solid #fff;box-shadow:0 0 0 2px #E9C46A,0 3px 0 2px #0E1A31,0 6px 10px #0003;transition:transform .1s}
 .guBack:active i{transform:scale(.9) translateY(2px)}
 .guBack i svg{width:20px;height:20px}
 .guBack span{margin-top:6px;font-size:10px;line-height:1.5;padding:0 6px;border-radius:99px;background:#1A2B4Cd9;border:1px solid #D9B56A;color:#FFE7B0;letter-spacing:1px;white-space:nowrap}
 .guTiles{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:2px 0 8px}
 .guTile{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 0 6px;border-radius:14px;background:#F4ECDD;box-shadow:0 3px 0 #D9C9A8;cursor:pointer;font-size:11px;line-height:1.2;text-align:center;color:#4A3420;letter-spacing:0}
 .guTile i{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;border:2px solid #fff;box-shadow:0 0 0 1.5px #D9B56A}
 .guTile i svg{width:18px;height:18px}
 .guTile.off{opacity:.45;pointer-events:none}
 .guTile:active{transform:translateY(2px);box-shadow:0 1px 0 #D9C9A8}
 .guStamps{display:flex;align-items:center;gap:6px;padding:8px 10px;margin:0 0 6px;border-radius:13px;background:#FFF3D6;border:1.5px dashed #D9B56A;font-size:12.5px;color:#6B4A1E}
 .guStamps b{flex:1;font-weight:700;letter-spacing:1px}
 .guStamps em{font-style:normal;width:21px;height:21px;flex:none;border-radius:50%;display:grid;place-items:center;font-size:10px;color:#fff;border:2px dashed #CBB89A;background:transparent;color:#B9A787}
 .guStamps em.on{border:2px solid #fff;box-shadow:0 0 0 1.5px #D9B56A;color:#fff}.guStamps em i{width:15px;height:15px;background:#CBB89A;-webkit-mask:url(wy-logo-mask.png) center/contain no-repeat;mask:url(wy-logo-mask.png) center/contain no-repeat}.guStamps em.on i{background:#fff}.guStamps em.gold{border-color:#E9C46A}.guStamps em.gold.on{background:linear-gradient(135deg,#8A5A1C,#F2D488 35%,#FFF6D6 50%,#D9AE55 70%,#A87528)}.guStamps em.gold.on i{background:#5A3A0C}.guStamps{gap:4px;flex-wrap:wrap;justify-content:center}.guStamps b{flex:0 0 100%;text-align:center;white-space:nowrap}
 .guCard>.guMi[data-m="sound"],.guCard>.guMi[data-m="photo"],.guCard>.guMi[data-m="letter"]{display:none!important}
`;document.head.appendChild(css);


 /* ---------- v487 載入畫面品牌動畫 ---------- */
 (function(){
  const st=document.createElement('style');st.textContent=`
  #guSplash{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:radial-gradient(120% 80% at 50% 38%,#2E4A7A 0%,#1A2B4C 55%,#0E1A31 100%);font-family:${F};color:#FFF3D6;overflow:hidden;transition:opacity .45s,transform .45s}
  #guSplash.out{opacity:0;transform:scale(1.06);pointer-events:none}
  #guSplash .sp{position:absolute;width:6px;height:6px;border-radius:50%;background:#FFE7A8;box-shadow:0 0 10px #FFD36E;opacity:0;animation:guTw 2.6s ease-in-out infinite}
  @keyframes guTw{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:.9;transform:scale(1)}}
  #guSplash .lg{width:118px;height:118px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 0 0 5px #D9B56A,0 0 0 9px #ffffff22,0 12px 40px #0008;animation:guLg .9s cubic-bezier(.3,1.6,.5,1) both}
  #guSplash .lg img{width:92px;height:92px;object-fit:contain}
  @keyframes guLg{0%{transform:scale(.2) rotate(-30deg);opacity:0}100%{transform:none;opacity:1}}
  #guSplash .fm{font-size:13px;letter-spacing:4px;color:#E9C989;opacity:0;animation:guUp .6s .5s both}
  #guSplash .tt{position:relative;overflow:hidden;padding:7px 26px;border-radius:999px;background:linear-gradient(180deg,#FFE7A8,#D9A84E);color:#4A2E08;font-size:21px;letter-spacing:3px;box-shadow:0 0 0 3px #fff,0 6px 0 3px #8A6224,0 12px 22px #0006;opacity:0;animation:guUp .6s .75s both}
  #guSplash .tt:after{content:"";position:absolute;top:-20%;bottom:-20%;width:30%;left:-40%;background:linear-gradient(100deg,transparent,#fffa 50%,transparent);transform:skewX(-18deg);animation:guShine 1s 1.3s ease-out forwards}
  @keyframes guUp{0%{opacity:0;transform:translateY(12px)}100%{opacity:1;transform:none}}
  #guSplash .hd{display:flex;gap:4px;margin-top:8px;min-height:90px}
  #guSplash .hd div{width:72px;text-align:center;opacity:0;transform:translateY(16px) scale(.5)}
  #guSplash .hd div.on{animation:guHd .5s cubic-bezier(.3,1.6,.5,1) forwards}
  @keyframes guHd{100%{opacity:1;transform:none}}
  #guSplash .hd i{display:block;width:70px;height:70px;margin:0 auto;background:center/contain no-repeat;filter:drop-shadow(0 4px 6px #0006)}
  #guSplash .hd span{display:block;margin-top:5px;font-size:10px;line-height:1.25;color:#FFE7B0;white-space:normal;letter-spacing:.3px}
  #guSplash .bar{width:min(230px,62vw);height:10px;border-radius:99px;background:#ffffff1f;border:1.5px solid #D9B56A88;overflow:hidden;margin-top:6px}
  #guSplash .bar b{display:block;height:100%;width:100%;border-radius:99px;background:linear-gradient(90deg,#D9A84E,#FFE7A8);transform-origin:0 50%;transform:scaleX(0);transition:transform .4s}#guSplash .barw{position:relative;margin-top:6px}#guSplash .barw .bar{margin-top:0}#guSplash .pw{position:absolute;left:0;bottom:6px;width:100%;height:0;transform:translateX(0);opacity:0;transition:opacity .25s;pointer-events:none}#guSplash.push .pw{opacity:1;animation:guPushX 4s cubic-bezier(.2,.7,.3,1) forwards}#guSplash.push .bar b{transition:none;animation:guPushB 4s cubic-bezier(.2,.7,.3,1) forwards}#guSplash.pushed .pw{animation:none;transform:translateX(100%);transition:transform .25s ease-out,opacity .25s}#guSplash.pushed .bar b{animation:none;transform:scaleX(1);transition:transform .25s ease-out}#guSplash .pw .row{position:absolute;right:100%;bottom:0;display:flex;gap:1px;padding-right:2px}#guSplash .pw .row i{display:block;width:30px;height:30px;background:center/contain no-repeat;filter:drop-shadow(0 2px 3px #0007);animation:guShove .45s ease-in-out infinite alternate}#guSplash .pw .row i:nth-child(2){animation-delay:.11s}#guSplash .pw .row i:nth-child(3){animation-delay:.22s}#guSplash .pw .row i:nth-child(4){animation-delay:.33s}#guSplash.pushed .pw .row i{animation:guYay .5s cubic-bezier(.3,1.7,.5,1) 2}@keyframes guShove{0%{transform:translate(-2px,0) rotate(-8deg)}100%{transform:translate(3px,-3px) rotate(6deg)}}@keyframes guYay{0%{transform:translateY(0)}50%{transform:translateY(-14px)}100%{transform:translateY(0)}}@keyframes guPushB{0%{transform:scaleX(var(--p0,.6))}25%{transform:scaleX(.72)}30%{transform:scaleX(.72)}55%{transform:scaleX(.83)}60%{transform:scaleX(.83)}85%{transform:scaleX(.92)}100%{transform:scaleX(.96)}}@keyframes guPushX{0%{transform:translateX(calc(var(--p0,.6)*100%))}25%{transform:translateX(72%)}30%{transform:translateX(72%)}55%{transform:translateX(83%)}60%{transform:translateX(83%)}85%{transform:translateX(92%)}100%{transform:translateX(96%)}}#guSplash .say3 .pl{position:absolute;left:50%;top:4px;white-space:nowrap;font-size:15px;font-weight:800;color:#1A2B4C;background:#FFF8EC;border:3.5px solid #1A2B4C;border-radius:22px;padding:8px 16px;box-shadow:0 6px 14px #0005;opacity:0;transform:translateX(-50%) scale(.6)}#guSplash .say3 .pl small{display:block;font-size:10px;color:#B07A2A;font-weight:700;letter-spacing:1px;text-align:center}#guSplash.push .say3 .pl{animation:guLine 3s infinite}#guSplash.push .say3 .pl:nth-child(2){animation-delay:1s}#guSplash.push .say3 .pl:nth-child(3){animation-delay:2s}#guSplash.push .say3 .pl.fin{animation:none;opacity:0}#guSplash.pushed .say3 .pl{animation:none;opacity:0}#guSplash.pushed .say3 .pl.fin{opacity:1;transform:translateX(-50%) scale(1);transition:transform .3s cubic-bezier(.3,1.7,.5,1),opacity .15s}@keyframes guLine{0%{opacity:0;transform:translateX(-50%) scale(.6)}6%{opacity:1;transform:translateX(-50%) scale(1.06)}10%,30%{opacity:1;transform:translateX(-50%) scale(1)}33.3%,100%{opacity:0;transform:translateX(-50%) scale(1)}}
  #guSplash .tip{font-size:11.5px;color:#C9D4EA;letter-spacing:1px}/* 12-11 一線（v588 陳老闆核准）：載入畫面小提示，一行不換行，窄畫面字Auto縮 */#guSplash .tip2{margin-top:-6px;max-width:calc(100vw - 32px);white-space:normal;line-height:1.5;text-align:center;font-size:12.5px;color:#C9D4EA;letter-spacing:.3px;pointer-events:none}.tip2 b{display:block}/* 英文較長：標題一行、內容一行，不截字 */#guSplash .tip2 b{color:#FFE7B0;font-weight:700}
#guSplash .dev{position:absolute;left:18px;right:18px;bottom:calc(16px + env(safe-area-inset-bottom));text-align:center;font-size:10px;line-height:1.55;color:#AFBCD6}#guSplash .dev b{display:block;color:#FFE7B0;font-weight:700;margin-bottom:4px}
  #guSplash .hd div{transition:filter .3s}#guSplash .hd div.on i{transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
  #guSplash .hd.talking div.on:not(.talk){filter:brightness(.62) saturate(.8)}
  #guSplash .hd div.talk i{transform:translateY(-6px) scale(1.14)}
  #guSplash .hd div.talk span{color:#FFE7A8;font-weight:700}
  #guSplash .say{position:relative;min-height:38px;max-width:min(300px,84vw);padding:8px 16px;border-radius:16px;background:#FFF8EC;color:#1A2B4C;font-size:14px;font-weight:700;letter-spacing:1px;box-shadow:0 0 0 2.5px #D9B56A,0 8px 18px #0006;display:flex;align-items:center;justify-content:center;white-space:nowrap;opacity:0;transition:opacity .25s}
  #guSplash .say.on{opacity:1}
  #guSplash .say:before{content:"";position:absolute;top:-9px;left:var(--ax,50%);margin-left:-9px;border:9px solid transparent;border-top:0;border-bottom-color:#D9B56A}
  #guSplash .say:after{content:"";position:absolute;top:-6px;left:var(--ax,50%);margin-left:-7px;border:7px solid transparent;border-top:0;border-bottom-color:#FFF8EC}
  #guSplash .say b{display:inline-block;transition:opacity .2s}
  #guSplash .say2{display:flex;flex-direction:column;align-items:center;gap:6px;min-height:132px;margin-top:2px}
  #guSplash .say2 .ln{display:flex;align-items:center;gap:7px;padding:5px 13px 5px 6px;border-radius:999px;background:#FFF8EC;color:#1A2B4C;font-size:14px;font-weight:700;letter-spacing:.5px;white-space:nowrap;box-shadow:0 0 0 2px #E9C46A,0 4px 10px #0004;opacity:0;transform:translateY(8px) scale(.85);transition:opacity .25s,transform .35s cubic-bezier(.3,1.6,.5,1)}
  #guSplash .say2 .ln.on{opacity:1;transform:none}
  #guSplash .say2 .ln em{font-style:normal;font-size:11px;color:#FFF3D6;padding:2px 8px;border-radius:999px;letter-spacing:1px}
  /* v522 陳老闆定稿：一次一顆泡泡，在講話的人頭下彈出；奶油底深藍圓邊細金線、左上插畫太陽、右下葉片形雙層閃光 */
  #guSplash .say3{position:relative;height:74px;margin-top:4px}
  #guSplash .say3 .w{position:absolute;top:16px;left:0;transform:scale(0)}
  #guSplash .say3 .w.go{animation:guSq .5s cubic-bezier(.3,1.6,.5,1) forwards}
  @keyframes guSq{0%{transform:scale(0)}45%{transform:scale(1.14,.86)}70%{transform:scale(.95,1.06)}100%{transform:scale(1)}}
  #guSplash .say3 .bb{position:relative;z-index:2;white-space:nowrap;font-size:15px;font-weight:800;letter-spacing:.5px;color:#1A2B4C;background:#FFF8EC;border:3.5px solid #1A2B4C;border-radius:22px;padding:9px 17px;box-shadow:0 6px 14px #0005}
  #guSplash .say3 .bb:after{content:"";position:absolute;inset:4px;border:1.5px solid #E9C46A;border-radius:16px;pointer-events:none}
  #guSplash .say3 .sun{position:absolute;left:-19px;top:-21px;width:38px;height:38px;z-index:3;animation:guSw 2.4s ease-in-out infinite}
  @keyframes guSw{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}
  #guSplash .say3 .fan{position:absolute;right:-1px;bottom:-1px;width:0;height:0;z-index:3}
  #guSplash .say3 .fan svg{position:absolute;left:0;top:-4px;height:8px;transform-origin:-5px 4px;transform:rotate(var(--a)) translateX(5px) scale(0)}
  #guSplash .say3 .w.go .fan svg{animation:guPp .4s cubic-bezier(.3,1.8,.5,1) var(--d) forwards,guTk 1.3s ease-in-out calc(var(--d) + .4s) infinite}
  @keyframes guPp{to{transform:rotate(var(--a)) translateX(5px) scale(1)}}
  @keyframes guTk{0%,100%{transform:rotate(var(--a)) translateX(5px) scale(1)}50%{transform:rotate(var(--a)) translateX(7px) scale(.82)}}
  @media (prefers-reduced-motion:reduce){#guSplash .say3 .sun,#guSplash .say3 .w.go .fan svg{animation:none}#guSplash .say3 .fan svg{transform:rotate(var(--a)) translateX(5px)}}`;
  document.head.appendChild(st);
  const sp=document.createElement('div');sp.id='guSplash';
  let stars='';for(let i=0;i<22;i++)stars+='<i class="sp" style="left:'+(Math.random()*100)+'%;top:'+(Math.random()*100)+'%;animation-delay:'+(Math.random()*2.6).toFixed(2)+'s"></i>';
  const NM=['Attorney Pochun Lin','Professor Dream','Prince Hamlet','Captain Payday'],KEY=['林律師','夢奇奇飼養者','哈姆太郎','薪水掌門人']/* 12-17 英文載入畫面四人頭像不見：頭像圖是用中文名當索引（wyGetStickers），英文版這裡誤翻成英文名就對不到 → 索引用回中文名（畫面不顯示），名字顯示照 NM 英文 */;
  sp.innerHTML=stars+'<div class="lg"><img src="office-logo-512.png" alt="Wei & Yang"></div><div class="fm">Wei & Yang International Law Firm</div><div class="tt">YES, WE DO!</div><div class="hd">'+NM.map(n=>'<div><i></i><span>'+n+'</span></div>').join('')+'</div><div class="say"><b></b></div><div class="barw"><div class="bar"><b></b></div><div class="pw"><div class="row"><i></i><i></i><i></i><i></i></div></div></div><div class="tip">Preparing the islands…</div>'+(()=>{/* 12-11 一線（v588）：每次載入輪播一句，第一次載入固定第一句，之後依序 */const T=[['Tip from Attorney Pochun Lin:','Turn off Low Power Mode for a smoother trip!'],['Tip from Professor Dream:','See a bouncing little sun? Tap it!'],['Tip from Captain Payday:','New capsules every day. Come back soon!']];let n=0;try{n=+localStorage.getItem('wy-splash-tip')||0;localStorage.setItem('wy-splash-tip',String(n+1))}catch(e){}let t=T[((n%3)+3)%3];/* 12-20 陳老闆 A：在 LINE／FB／IG 裡開，小提示這一行改成建議用瀏覽器開（同位置、同字體大小，不多加東西） */try{if(/\bLine\/|FBAN|FBAV|FB_IAB|Instagram/i.test(navigator.userAgent||''))t=['Tip from Attorney Pochun Lin:','Open in Safari or Chrome for a smoother trip!']}catch(e){}return '<div class="tip2"><b>'+t[0]+'</b> '+t[1]+'</div>'})()+'<div class="dev">'+((navigator.deviceMemory&&navigator.deviceMemory<4)?'<b>Phones with less memory may run slower. Close other apps for a smoother visit.</b>':'')+'Best on iPhone 11 or newer, or Android 11+ with 6GB RAM, using the latest Safari or Chrome.<br>These are estimates; actual performance depends on your phone.</div>';
  document.body.appendChild(sp);
  /* v490：移除開頁瞬間就顯示的靜態遮罩，改由動畫載入畫面接手 */
  requestAnimationFrame(()=>{const pre=document.getElementById('guPre');if(pre)pre.remove()});
  const t0=performance.now();let prog=0,done=false,headsOn=false,pushT=0;const bar=sp.querySelector('.bar b');
  const step=setInterval(()=>{if(done)return;if(!pushT){prog=Math.min(60,prog+(60-prog)*.06+.3);bar.style.transform='scaleX('+(prog/100)+')'}
   if(!headsOn&&(window.wyGetStickers||window.wyGetHeads)){headsOn=true;let H={};try{H=window.wyGetStickers?window.wyGetStickers():window.wyGetHeads()}catch(e){}const ds=sp.querySelectorAll('.hd div');ds.forEach((d,i)=>{const img=H[KEY[i]];if(img){d.querySelector('i').style.backgroundImage='url('+img+')';const pi=sp.querySelectorAll('.pw .row i')[i];if(pi)pi.style.backgroundImage='url('+img+')'}setTimeout(()=>d.classList.add('on'),i*180)})
    /* v514 陪選預覽：四位成員輪流說一句，Intro等一下要做什麼（不延長載入時間，載完就照常進下一步） */
    /* v522 陳老闆定稿：一次一顆泡泡，輪到誰就在誰頭下彈出，每人約 0.9 秒，四句約 3.6 秒（這段時間手機在後面準備島） */
    {const SAY=[[0,'Welcome to YES, WE DO!'],[1,'Leave the check-in to me!'],[2,'Snacks in place. Islands opening!'],[3,'All lights on. I’ll cover the bill.']];const hd=sp.querySelector('.hd');const box=sp.querySelector('.say');box.className='say3';
     /* v522 定稿：插畫太陽（沒有臉）＋右下三片葉片形雙層閃光；純 SVG／CSS，不用圖片 */
     const SUN='<svg class="sun" viewBox="0 0 48 48" aria-hidden="true"><g fill="#E9C46A" stroke="#1A2B4C" stroke-width="1.8" stroke-linejoin="round">'+[0,90,180,270].map(a=>'<path transform="rotate('+a+' 24 24)" d="M24 1.8C26.4 5.4 26.4 8.2 24 10.4C21.6 8.2 21.6 5.4 24 1.8Z"/>').join('')+[45,135,225,315].map(a=>'<path transform="rotate('+a+' 24 24)" d="M24 5.2C25.9 7.8 25.9 9.8 24 11.4C22.1 9.8 22.1 7.8 24 5.2Z"/>').join('')+'</g><circle cx="24.6" cy="24.8" r="10.6" fill="#1A2B4C"/><circle cx="24" cy="24" r="10.2" fill="#E9C46A" stroke="#1A2B4C" stroke-width="1.6"/><path d="M18.2 21.2A7 7 0 0 1 22.4 17.6" stroke="#FFF6D6" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="17.6" cy="24.6" r="1.1" fill="#FFF6D6"/></svg>';
     const LEAF=(a,l,d)=>'<svg viewBox="0 0 20 8" style="--a:'+a+'deg;--d:'+d+'s;width:'+l+'px" aria-hidden="true"><path d="M1.2 4C5 .6 13 .4 18.8 4C13 7.6 5 7.4 1.2 4Z" fill="#E9C46A" stroke="#1A2B4C" stroke-width="1.6" stroke-linejoin="round"/></svg>';
     box.innerHTML='<div class="w">'+SUN+'<div class="bb"></div><div class="fan">'+LEAF(-12,15,.35)+LEAF(38,19,.42)+LEAF(88,14,.49)+'</div></div>';
     const w=box.querySelector('.w'),bb=box.querySelector('.bb');let k=0;
     const next=()=>{if(!sp.isConnected)return;if(k>=SAY.length){if(window.__wyResumeHold&&window.__guHold&&window.wyRejoinAsk){try{window.wyRejoinAsk(sp,ds,hd,box,w,bb)}catch(e){}}setTimeout(()=>{window.__guSayDone=1},200);return}const [n,t]=SAY[k++];ds.forEach(d=>d.classList.remove('talk'));ds[n].classList.add('talk');hd.classList.add('talking');
      box.style.width=hd.offsetWidth+'px';w.classList.remove('go');bb.textContent=t;const W=hd.offsetWidth,hb=hd.getBoundingClientRect(),db=ds[n].getBoundingClientRect(),x=db.left+db.width/2-hb.left,bw=bb.offsetWidth;const l=Math.max(18,Math.min(W-bw-22,x-bw/2));
      w.style.left=l+'px';w.style.transformOrigin=Math.max(10,Math.min(bw-10,x-l))+'px 0';void w.offsetWidth;w.classList.add('go');setTimeout(next,1000)/* v546：每句 1 秒，看得完 */};
     setTimeout(next,4*180-160)/* v546 陳老闆：開始講前的空等縮短 */}}
   const cr=document.getElementById('creator');const ready=!!window.__wyGame||(cr&&cr.style.display&&cr.style.display!=='none');
   /* v546 陳老闆：四人講完不留空白，一起把進度條推到滿（推的動作全用畫面通道跑，背景再忙也不停）；推至少 1.2 秒，背景好了最後一推、夢奇奇喊開島；推的時候背景最重的工作先停 */if(headsOn&&window.__guSayDone&&!pushT&&!window.__guHold&&!window.__wyRjWait){pushT=performance.now();window.__guPushing=1;const s3=sp.querySelector('.say3');if(s3){s3.innerHTML='<div class="pl"><small>Attorney Pochun Lin</small>Everyone, push!</div><div class="pl"><small>Prince Hamlet</small>Heave! Ho!</div><div class="pl"><small>Captain Payday</small>Almost there!</div><div class="pl fin"><small>Professor Dream</small>Islands open!</div>'}sp.style.setProperty('--p0',String(prog/100));bar.style.transform='';sp.querySelectorAll('.hd div').forEach(d=>d.classList.remove('talk'));sp.querySelector('.hd').classList.remove('talking');sp.classList.add('push')}if(pushT&&!done&&!window.__guHold&&!window.__wyRjWait&&((ready&&performance.now()-pushT>1200)||performance.now()-pushT>8000)){done=true;sp.classList.add('pushed');try{window.wySfx&&window.wySfx('pop')}catch(e){}setTimeout(()=>{sp.classList.add('out');window.__guPushing=0;setTimeout(()=>{sp.remove();clearInterval(step)},450)},750)}
   if(performance.now()-t0>20000&&!done&&!pushT&&!window.__guHold){done=true;window.__guPushing=0;sp.classList.add('out');setTimeout(()=>{sp.remove();clearInterval(step)},650)}},120);
 })();
 /* ---------- 元件 ---------- */
 const badge=document.createElement('div');badge.className='gu guBadge';badge.style.display='none';
 badge.innerHTML='<div class="guEm"><img src="office-logo-256.png" alt="Wei & Yang"></div><div class="guTab"><b></b><span></span></div>';
 const tr=document.createElement('div');tr.className='gu guTR';tr.style.display='none';
 /* v492：Sound on/off獨立成一顆按鈕，放在Menu下方，一眼找得到 */
 const snd=document.createElement('button');snd.type='button';snd.className='gu guSnd';snd.style.display='none';snd.setAttribute('aria-label','Sound on/off');
 const menu=document.createElement('div');menu.className='gu guMenu';
 menu.innerHTML='<div class="guCard">'+
  '<div class="guMi" data-m="view"><b>View</b><div class="guSeg"><span data-v="overview">Overview</span><span data-v="follow">Follow</span></div></div>'+
  '<div class="guMi" data-m="sky"><b>Sky</b><div class="guSeg"><span data-k="auto">Auto</span><span data-k="day">Day</span><span data-k="night">Night</span></div></div>'+
  '<div class="guMi" data-m="help"><b>How to play</b><small>Joystick, tap, turn</small></div>'+
  '<div class="guMi" data-m="rechar"><b>Change character</b><small>Back to setup</small></div>'+/* 13:4x 主線：Change character（沿用Menu項目樣式） */
  '<div class="guHelp">Use the joystick at bottom left, or tap the ground to walk there.<br>Drag with one finger to turn the view.<br>At a front door, tap the gold button to go inside.</div>'+
  /* EN: no text guide */
  '<div class="guMi wyLangSw"><b>Language</b><div class="guSeg" style="white-space:nowrap;flex:none"><span data-lang="zh" style="white-space:nowrap">中文</span><span data-lang="en" class="on" style="white-space:nowrap">English</span></div></div>'+'<a class="guMi line" href="https://line.me/R/ti/p/@wylaw" target="_blank" rel="noopener"><b>Contact on LINE</b><small>@wylaw</small></a>'+
  
  '<div class="guMi" data-m="collection"><b>My collection</b><small>Glass domes</small></div>'+
  /* 12-23 中文 v941 同步：選單「我的律師函」「今日法顧證書」（英文名稱 12-23 10:00 陳老闆授權 Claude 定） */'<div class="guMi" data-m="myletter"><b>My Official Notice</b><small>Day one</small></div>'+
  '<div class="guMi" data-m="mycert"><b>Today\'s Certificate</b><small>Fresh ink</small></div>'+
  '<div class="guMi" data-m="album"><b>Photo album</b><small>Keepsake photos</small></div>'+
  '<div class="guMi" data-m="sound"><b>Sound</b><div class="guSeg"><span data-s="on">On</span><span data-s="off">Off</span></div></div>'+'</div>';
 const toast=document.createElement('div');toast.className='gu guToast gone';toast.textContent='Joystick to walk · tap signs to interact';
 const iris=document.createElement('div');iris.className='guIris';iris.innerHTML='<i></i><img src="office-logo-256.png" alt="">';
 const back=document.createElement('div');back.className='gu guBack';back.innerHTML='<i><svg viewBox="0 0 24 24" fill="none" stroke="#FFE7B0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></i><span>Islands</span>';
 const ICO={guide:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"><path d="M4 5.5C6 4.5 9 4.5 12 6c3-1.5 6-1.5 8-.5V19c-2-1-5-1-8 .5C9 18 6 18 4 19z"/><path d="M12 6v13.5"/></svg>',snd:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>',sndOff:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff"/><path d="M16 9l6 6M22 9l-6 6"/></svg>',cam:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"><path d="M4 8h3.5L9 6h6l1.5 2H20v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',letter:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"><path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/></svg>'};
 const tiles=document.createElement('div');tiles.className='guTiles';tiles.innerHTML='<div class="guTile" data-t="guide"><i style="background:#2F8A6A">'+ICO.guide+'</i>Guide</div><div class="guTile" data-t="sound"><i style="background:#1A2B4C">'+ICO.snd+'</i>Sound</div><div class="guTile" data-t="idcard"><i style="background:#3A5BB8"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="11" r="2.3"/><path d="M5.8 16.2c.8-1.6 1.9-2.3 3.2-2.3s2.4.7 3.2 2.3M14 10h4M14 13.5h4"/></svg></i>Lawlander ID</div>';
 const stamps=document.createElement('div');stamps.className='guStamps';
 const ISL=[[1,'R','#E8803F'],[2,'C','#3FA57F'],[3,'H','#D46F84'],[4,'V','#8E72C8']];
 const visited=()=>{try{return JSON.parse(localStorage.getItem('wy-isles')||'[]')}catch(e){return[]}};
 window.wySyncStamps=()=>{try{syncTiles()}catch(e){}};function syncTiles(){const V6=(()=>{try{return JSON.parse(localStorage.getItem('wy-isles6')||'[]')}catch(e){return[]}})();const V=visited();const ICL=['#4A73C9','#E08A34','#2FA866','#C9507A','#8A55C4','#22A8BC'],INM=['Castle','Resolution','Care','Harmony','Venture','Law Quest'];const has=k=>V6.includes(k)||(k>=1&&k<=4&&V.includes(k));const n=[0,1,2,3,4,5].filter(has).length;let sh=false;try{const s=JSON.parse(localStorage.getItem('wyShareStamp')||'{}');const d=new Date();sh=s.last===d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}catch(e){}
  stamps.innerHTML='<b>'+(n>=6?'All six islands visited!':'YES, WE DO! stamps '+n+'／6')+'</b>'+ICL.map((c,k)=>'<em title="'+INM[k]+'"'+(has(k)?' class="on" style="background:'+c+'"':'')+'><i></i></em>').join('')+'<em title="Shared today" class="gold'+(sh?' on':'')+'"><i></i></em>';
  tiles.querySelector('[data-t="guide"]').classList.toggle('off',!(curRoom>=1&&curRoom<=4));const st=tiles.querySelector('[data-t="sound"]');st.querySelector('i').innerHTML=soundOn?ICO.snd:ICO.sndOff;st.querySelector('i').style.background=soundOn?'#1A2B4C':'#8A93A6';st.lastChild.textContent=soundOn?'Sound on':'Sound off'}
 {const card=menu.querySelector('.guCard');card.prepend(stamps);card.prepend(tiles)}
 tiles.addEventListener('click',e=>{const t=e.target.closest('.guTile');if(!t)return;e.stopPropagation();press(t);const k=t.dataset.t;
  if(k==='sound'){soundOn=!soundOn;try{localStorage.setItem('wy-sound',soundOn?'on':'off')}catch(err){}syncSnd();syncMenu();syncTiles();if(soundOn)window.wySfx('tap');return}
  window.wySfx('tap');menu.classList.remove('on');
  if(k==='guide'){const g=G();g&&g.openGuide(curRoom)}else if(k==='photo'){takePhoto()}else if(k==='idcard'){try{window.wyIdCard&&window.wyIdCard.open()}catch(err){}}else if(k==='folder'){import('./wy-folder.en.js?v=968e').then(m=>m.openFolder()).catch(err=>console.error(err))}});
 /* 12-14 陳老闆：四館、Castle的「Back to the islands」跟Law Quest島一樣先問一次（避免按錯；出去後才能提早放掉記憶體）。樣式＝同仁對話框（金框奶油底、寶藍緞帶名牌）＋兩顆按鈕 */
  const askCss=()=>{if(!document.getElementById('wyLeaveAskCss')){const st=document.createElement('style');st.id='wyLeaveAskCss';st.textContent=`#wyLeaveAsk{position:fixed;inset:0;z-index:2147482900;background:rgba(10,14,30,.42);display:flex;align-items:center;justify-content:center;font-family:WYRound,'Noto Sans TC',sans-serif}
#wyLeaveAsk .bx{position:relative;width:min(300px,84vw);box-sizing:border-box;padding:34px 18px 16px;text-align:center;background:radial-gradient(circle at 12px 12px,#F3E2BC 1.4px,transparent 1.6px) 0 0/18px 18px,#FFF9EC;border:4px solid #E6C27A;border-radius:28px;box-shadow:inset 0 0 0 2px #fff,inset 0 0 0 4px #F3DDA6,0 6px 0 #C99A45,0 12px 22px rgba(0,0,0,.28);color:#4A3420;animation:wyLaIn .35s cubic-bezier(.3,1.4,.5,1)}
@keyframes wyLaIn{0%{transform:scale(.7);opacity:0}100%{transform:none;opacity:1}}
#wyLeaveAsk .nm{position:absolute;left:50%;top:-20px;transform:translateX(-50%);padding:6px 30px;background:linear-gradient(#6C8FDB,#4F72C4 55%,#3A5AA8);color:#FFF8EA;font:900 15px/1.2 WYRound,'Noto Sans TC',sans-serif;letter-spacing:1px;border:2.5px solid #fff;box-shadow:0 0 0 2.5px #E6C27A,0 4px 0 2.5px #C99A45;clip-path:polygon(0 0,100% 0,94% 50%,100% 100%,0 100%,6% 50%);white-space:nowrap}
#wyLeaveAsk .q{font:800 17px/1.55 WYRound,'Noto Sans TC',sans-serif;margin:0 0 14px}
#wyLeaveAsk button{display:block;width:100%;margin:8px 0 0;padding:10px 0;border-radius:999px;font:900 16px WYRound,'Noto Sans TC',sans-serif;cursor:pointer}
#wyLeaveAsk .stay{border:3px solid #8A6424;background:linear-gradient(#FFEFB8,#E9C46A 50%,#C08A2E);color:#4A3420;box-shadow:0 4px 0 #8A6424}
#wyLeaveAsk .bye{border:2px solid #C99A45;background:#FFFDF6;color:#4A3420}`;document.head.appendChild(st)}};
  const leaveAsk=window.__wyLeaveAsk=(go,castle)=>{if(document.getElementById('wyLeaveAsk'))return;
   const WHO=castle?1:({1:1,2:3,3:2,4:0}[curRoom]??1);
   window.wyAskBox(WHO,castle?'Tea not finished, capsules not opened,<br>stay a little longer?':({1:'Leaving before the verdict?<br>stay for the ruling?',2:'Still more to see about medical disputes,<br>stay a little longer?',3:'The family talk isn’t over,<br>stay and sit a while?',4:'Leaving before the deal is signed?<br>stay and talk a bit more?'}[curRoom]||'stay a little longer?'),go)};
  /* 12-14 19:1x 陳老闆：全站「有法度／Not now」確認框共用一個（四館、Castle、Law Quest島），A 型人物 */
  window.wyAskBox=(WHO,q,go,stay,L)=>{L=L||{};askCss();if(document.getElementById('wyLeaveAsk'))return;const WN=['Attorney Pochun Lin','Professor Dream','Prince Hamlet','Captain Payday'][WHO];
   const w=document.createElement('div');w.id='wyLeaveAsk';w.innerHTML=`<div class="bx"><b class="nm">${WN}</b><div class="q">${q}</div><button type="button" class="stay">${L.stay||'Keep playing'}</button><button type="button" class="bye">${L.bye||'Not now'}</button></div>`;
   window.wyFigA&&window.wyFigA(w.querySelector('.bx'),WHO);const tap=()=>{try{window.wySfx('tap')}catch(e){}};
   w.querySelector('.stay').onclick=()=>{tap();w.remove();stay&&stay()};w.querySelector('.bye').onclick=()=>{tap();w.remove();go()};w.addEventListener('click',e=>{if(e.target===w){w.remove();if(!L.bgNone)stay&&stay()}});document.body.appendChild(w)};
  back.addEventListener('click',()=>{window.wySfx('tap');if(back.dataset.act==='leave'){const g=G();if(g)leaveAsk(()=>window.wyIris(()=>g.leave()),false)}else if(back.dataset.act==='leaveCastle'){if(window.wyLeaveCastle)leaveAsk(()=>{if(g0()===1)window.wyIris(()=>window.wyLeaveCastle(),'castle');else window.wyLeaveCastle()},true)}});
 document.body.append(badge,tr,snd,menu,toast,iris,back);
 const tab=badge.querySelector('.guTab'),em=badge.querySelector('.guEm');

 /* ---------- Sound（超可愛版，即時合成） ---------- */
 let AC=null,soundOn=true;try{soundOn=localStorage.getItem('wy-sound')!=='off'}catch(e){}
 const SND_ON='<svg viewBox="0 0 24 24" fill="none" stroke="#FFE7B0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#FFE7B0"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
 const SND_OFF='<svg viewBox="0 0 24 24" fill="none" stroke="#E7EAF0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#E7EAF0"/><path d="M16 9l6 6M22 9l-6 6"/></svg>';
 function syncSnd(){snd.innerHTML=soundOn?SND_ON:SND_OFF;snd.classList.toggle('off',!soundOn);snd.setAttribute('aria-pressed',String(soundOn))}
 snd.addEventListener('click',e=>{e.stopPropagation();soundOn=!soundOn;try{localStorage.setItem('wy-sound',soundOn?'on':'off')}catch(err){}syncSnd();try{syncMenu()}catch(err){}if(soundOn)window.wySfx('tap')});syncSnd();
 const ac=()=>{if (!AC || AC.state === 'closed'){try{AC=new (window.AudioContext||window.webkitAudioContext)();REV=null/* 12-17 換新聲音通道時，舊通道上的迴音一起丟掉，不然音效接不上、整個不出聲 */}catch(e){}}return AC};window.__wyAC=ac;/* 12-16 背景音樂與音效共用同一個聲音通道（iPhone 兩個通道會互相打斷，導致 YES, WE DO! 沒聲、關了再開全靜音） *//* 12-15 11:1x 陳老闆：進島的 YES, WE DO! 有時沒聲音 → 手機每次手指點畫面時就把Sound喚醒（iPhone 只在手指點的當下准許恢復聲音），傳送門 2 秒後播時才不會被擋 */addEventListener('pointerdown',()=>{try{if(soundOn&&AC&&AC.state!=='running')AC.resume()}catch(e){}},{capture:true,passive:true});
 const env=(g,t,a,v,d)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0006,t+d)};
 function squeak(f,at,vol=.15,dur=.13){const a=ac();if(!a)return;const t=a.currentTime+at;const o=a.createOscillator(),g=a.createGain(),v=a.createOscillator(),vg=a.createGain();o.type='sine';o.frequency.setValueAtTime(f*.8,t);o.frequency.exponentialRampToValueAtTime(f*1.5,t+dur*.45);o.frequency.exponentialRampToValueAtTime(f*1.15,t+dur);v.frequency.value=34;vg.gain.value=f*.04;v.connect(vg);vg.connect(o.frequency);env(g,t,.005,vol,dur);o.connect(g);g.connect(a.destination);o.start(t);v.start(t);o.stop(t+dur+.03);v.stop(t+dur+.03)}
 function puyo(at,vol=.17){const a=ac();if(!a)return;const t=a.currentTime+at;const o=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();o.type='triangle';o.frequency.setValueAtTime(620,t);o.frequency.exponentialRampToValueAtTime(260,t+.07);o.frequency.exponentialRampToValueAtTime(900,t+.2);f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.exponentialRampToValueAtTime(3200,t+.2);f.Q.value=8;env(g,t,.01,vol,.26);o.connect(f);f.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.3)}
 function mbox(fr,at,vol=.12,dur=.7){const a=ac();if(!a)return;const t=a.currentTime+at;[[1,1],[3.01,.35],[5.4,.12]].forEach(([m,w])=>{/* 12-10 B：泛音超過取樣上限（sampleRate/2）就不發聲：原本會被瀏覽器夾到上限並警告，那個頻率人耳本來就聽不到，聽感不變 */if(fr*m>=a.sampleRate/2)return;const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=fr*m;env(g,t,.003,vol*w,dur/(m>1?2.2:1));o.connect(g);g.connect(SFXD||a.destination);o.start(t);o.stop(t+dur+.05)})}
 function sparkle(at,n=6,vol=.05){for(let i=0;i<n;i++)mbox(2000+Math.random()*2600,at+i*.045+Math.random()*.02,vol,.25)}
 function babble(at,base=520,n=4,vol=.1){const a=ac();if(!a)return;for(let i=0;i<n;i++){const t=a.currentTime+at+i*.075,f0=base*(1+((i*7)%5)*.12)*(.9+Math.random()*.25);const o=a.createOscillator(),g=a.createGain(),bp=a.createBiquadFilter();o.type='square';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f0*1.25,t+.05);bp.type='bandpass';bp.frequency.value=1400+Math.random()*900;bp.Q.value=5;env(g,t,.004,vol,.065);o.connect(bp);bp.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.08)}}
 const SFX={
  tap(){squeak(1100,0,.12,.11)},
  flip(){puyo(0,.14);sparkle(.14,3,.035)},
  shine(){[1047,1319,1568,2093].forEach((f,i)=>mbox(f,i*.07,.1,.6));sparkle(.3,6,.04)},
  pop(){babble(0,560,4,.08);squeak(1300,.33,.1,.14)},
  open(){squeak(900,0,.1,.09);squeak(1250,.08,.1,.1);mbox(1568,.17,.08,.5)},
  ding(){mbox(1319,0,.28,.55);mbox(1047,.24,.4,.55);sparkle(.1,4,.03)},
  spin(){[784,988,1175,1568].forEach((f,i)=>squeak(f,i*.09,.09,.11));sparkle(.36,5,.04);mbox(2093,.42,.1,.45)},
  done(){[1047,1319,1568,2093,1568,2093,2637].forEach((f,i)=>mbox(f,i*.085,.1,.55));sparkle(.62,8,.045);squeak(1500,.62,.1,.15)},
  wrong(){squeak(520,0,.11,.1);squeak(392,.12,.16,.1)}};
 /* 12-16 陳老闆定案：全站Sound統一 6 種（點擊 tap、打開 open、腳步、答錯 wrong、得到 ding、完成 done）；舊名稱一律對到這 6 種，電梯叮咚、Law Quest島、同仁說話聲不在此列 */ const SFXA={flip:'tap',pop:'tap',door:'open',shine:'ding',spin:'done',get:'ding',click:'tap'};
 let lastSfx={};
 /* 12-10 22:01 陳老闆：傳送門進館柔光亮起時補一個輕的進門Sound（shine），音量可調；靜音時照樣不播 */let SFXD=null;window.wySfxVol=(k,v)=>{k=SFXA[k]||k;if(!soundOn||!SFX[k])return;try{const a=ac();if(!a)return;if(a.state==='suspended')a.resume();const g=a.createGain();g.gain.value=v;g.connect(a.destination);SFXD=g;try{SFX[k]()}finally{SFXD=null}}catch(e){}};
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#creator button,#creator .chip,#creator [role="button"]');if(b){try{window.wySfx('tap')}catch(err){}}},true);/* 12-17 19:2x 陳老闆（選角時第一個選項有聲音、第二個以後沒聲音）：選角畫面每一個選項都要有點擊聲 */
 window.wySfx=k=>{window.__wyFxN=(window.__wyFxN||0)+1;k=SFXA[k]||k;if(!soundOn||!SFX[k])return;const now=performance.now();if(lastSfx[k]&&now-lastSfx[k]<120)return;lastSfx[k]=now;try{const a=ac();if(a&&a.state!=='running')a.resume();SFX[k]()}catch(e){}};
 document.addEventListener('pointerdown',()=>{const a=AC;if(a&&a.state==='suspended')a.resume()},{passive:true});
 /* 12-12 跑步腳步聲（動森式）：草地沙沙、沙地沙沙、橋面／石頭路／廣場輕敲、急停煞車；四個極小音檔（WAV，各 3～12KB，用現成的 wavBuf 直接解，不經過解碼延遲，落地那一格就響），
    第一次跑步時才載入；每步音高、左右聲道略變化（左腳偏左、右腳偏右）；靜音時不播 */
 const STEPF={grass:'wy-step-grass.wav',sand:'wy-step-sand.wav',tap:'wy-step-tap.wav',skid:'wy-skid.wav'},STEPB={};
 const stepLoad=a=>{for(const k in STEPF)if(STEPB[k]===undefined){STEPB[k]=null;fetch(STEPF[k]+'?v=1').then(r=>r.arrayBuffer()).then(ab=>{STEPB[k]=wavBuf(a,ab)}).catch(()=>{})}};
 window.wyStepSfx=(k,pan=0)=>{if(!soundOn||!STEPF[k])return;try{const a=ac();if(!a)return;if(a.state==='suspended')a.resume();const b=STEPB[k];if(!b){stepLoad(a);return}
  const s=a.createBufferSource();s.buffer=b;s.playbackRate.value=k==='skid'?1:.94+Math.random()*.12;const g=a.createGain();g.gain.value=k==='skid'?.32:k==='tap'?.2:.26;s.connect(g);
  if(a.createStereoPanner&&pan){const p=a.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(a.destination)}else g.connect(a.destination);s.start()}catch(e){}};
 window.wyStepLoad=()=>{if(!soundOn)return;try{const a=ac();if(a)stepLoad(a)}catch(e){}};
 /* v508 聲音設計（陳老闆定案）：
    大門＝陳老闆本人錄的「Yes, we do!」（全站唯一真人聲）
    電梯到站＝「Yes, we do」節奏的音樂盒旋律（有回音、悠揚）
    四位成員說話＝音樂盒音色但乾淨、短、沒回音，每人三個音、各有個性 */
 const VO={},VURL={yes:'yes-we-do.wav?v=510'};
 const wavBuf=(a,ab)=>{const dv=new DataView(ab);let p=12,off=0,len=0,rate=22050;while(p<dv.byteLength-8){const id=String.fromCharCode(dv.getUint8(p),dv.getUint8(p+1),dv.getUint8(p+2),dv.getUint8(p+3)),sz=dv.getUint32(p+4,true);if(id==='fmt ')rate=dv.getUint32(p+12,true);if(id==='data'){off=p+8;len=sz;break}p+=8+sz}const n=len>>1,b=a.createBuffer(1,n,rate),ch=b.getChannelData(0);for(let i=0;i<n;i++)ch[i]=dv.getInt16(off+i*2,true)/32768;return b};
 const voLoad=k=>{if(VO[k])return VO[k].p;const a=ac();if(!a)return Promise.reject();VO[k]={p:fetch(VURL[k]).then(r=>r.arrayBuffer()).then(ab=>(VO[k].buf=wavBuf(a,ab)))};return VO[k].p};
 window.wyVoice=k=>{if(!soundOn||!VURL[k])return;try{const a=ac();if(!a)return;const play=buf=>{const s=a.createBufferSource();s.buffer=buf;const g=a.createGain();g.gain.value=1;s.connect(g);g.connect(a.destination);s.start()};/* 12-14 陳老闆：YES 有時晚、有時沒聲音 → 手機Sound暫停時先恢復再播；還沒載好就等最多 0.6 秒，超過就不播（不晚播） */const t0=performance.now();const go=buf=>{if(performance.now()-t0>600)return;if(a.state==='suspended'){a.resume().then(()=>play(buf)).catch(()=>{})}else play(buf)};if(VO[k]&&VO[k].buf)go(VO[k].buf);else voLoad(k).then(go).catch(()=>{})}catch(e){}};
 document.addEventListener('pointerdown',()=>{try{voLoad('yes').catch(()=>{})}catch(e){}},{once:true,passive:true});document.addEventListener('visibilitychange',()=>{try{if(!document.hidden){const a=ac();a&&a.state==='suspended'&&a.resume()}}catch(e){}});
 let REV=null;const rev=()=>{const a=ac();if(REV)return REV;const len=Math.floor(a.sampleRate*1.6),b=a.createBuffer(2,len,a.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.2)}const cv=a.createConvolver();cv.buffer=b;const w=a.createGain();w.gain.value=.22;cv.connect(w);w.connect(a.destination);REV=cv;return cv};
 const partials=(f,t0,vol,dur,P,wet)=>{const a=ac(),t=a.currentTime+t0,out=a.createGain();out.gain.value=vol;out.connect(a.destination);if(wet)out.connect(rev());P.forEach(([r,amp,dk])=>{if(f*r>15000)return;const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=f*r;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+dur*dk);o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.1)})};
 const mbx=(f,t0,vol,dur)=>partials(f,t0,vol,dur,[[1,1,1],[3.98,.25,.35],[2,.2,.6],[6.1,.06,.15]],true);
 const mbxDry=(f,t0,vol,dur)=>partials(f,t0,vol,dur,[[1,1,1],[3.98,.3,.25],[2,.15,.5]],false);
 const bell=(f,t0,vol,dur)=>partials(f,t0,vol,dur,[[1,1,1],[2,.45,.7],[3.01,.18,.45],[4.17,.08,.3],[5.43,.05,.22]],true);
 window.wyChime=()=>{if(!soundOn)return;try{const a=ac();if(!a)return;if(a.state==='suspended')a.resume();mbx(1175,0,.12,.9);mbx(1319,.17,.12,.9);mbx(1568,.42,.14,1.8);bell(784,.42,.05,2.2);for(let i=0;i<6;i++)mbx(2637+i*300,.62+i*.035,.025,.4)}catch(e){}};
 const MBV={
  lin:{root:587,vol:.1,len:.7,st:[[1,0],[1.26,.2],[1,.42]],q:[[1,0],[1.122,.2],[1.335,.42]],ex:[[1,0],[1.26,.2],[1.5,.42]]},
  mq:{root:1568,vol:.05,len:.38,st:[[1,0],[1.26,.12],[1.122,.25]],q:[[1,0],[1.122,.12],[1.335,.25]],ex:[[1.26,0],[1.5,.12],[2,.25]]},
  pay:{root:1047,vol:.065,len:.4,st:[[1,0],[1,.14],[.891,.28]],q:[[1,0],[1,.14],[1.122,.28]],ex:[[1.122,0],[1.122,.14],[1.335,.28]]},
  ham:{root:880,vol:.075,len:.32,st:[[1,0],[1.5,.17],[1.26,.27]],q:[[1,0],[1.26,.17],[1.682,.27]],ex:[[1.335,0],[1,.17],[2,.27]]}};
 const whoKey=n=>{n=String(n||'');if(/林|律師|Lin|Attorney/.test(n))return 'lin';if(/夢奇奇|飼養|Dream/.test(n))return 'mq';if(/薪水|掌門|Payday/.test(n))return 'pay';if(/哈姆|Hamlet/.test(n))return 'ham';return null};
 let lastSpeak=0;
 /* v530 動森式嘰哩咕嚕說話聲（用真人錄音切成音節，依角色調音高） */
 let VB=null,VBL=0,lastV=0;const VPIT={ham:1.2,mq:1.02,pay:.9,lin:.72};
 const vbLoad=a=>{if(VBL)return;VBL=1;fetch('wy-babble.mp3').then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>a.decodeAudioData(b,ok,no))).then(d=>{VB=d}).catch(()=>{VBL=0})};
 const vGrain=(a,t,p,vol)=>{const s=a.createBufferSource(),g=a.createGain();s.buffer=VB;s.playbackRate.value=p;g.gain.value=vol;s.connect(g).connect(a.destination);s.start(t,Math.floor(Math.random()*40)*.15,.1)};
 setTimeout(()=>{try{const a=ac();if(a)vbLoad(a)}catch(e){}},1500);
 const wyVoiceClip=window.wyVoice;/* v552 陳老闆：開門的 YES, WE DO! 被說話聲覆蓋掉了，這裡接回來 */
 window.wyVoice=(who,ch)=>{if(ch===undefined&&VURL[who]){wyVoiceClip(who);return}window.__wyVoN=(window.__wyVoN||0)+1;if(!soundOn)return;if(whoKey(who)!=='ham'&&who!=='ham'){if(window.wySfx)window.wySfx('tap');return}if(ch&&/[\s，。、！？!?,.…：:「」『』（）()～~—-]/.test(ch))return;const a=ac();if(!a)return;if(a.state==='suspended')a.resume();if(!VB){vbLoad(a);return}const now=performance.now();if(now-lastV<65)return;lastV=now;const k=MBV[who]?who:whoKey(who);const p=(VPIT[k]||1.4)*(.93+Math.random()*.14);try{vGrain(a,a.currentTime,p,.55);window.__wyVoOk=(window.__wyVoOk||0)+1}catch(e){}};
 window.wySpeak=(who,text)=>{if(!soundOn)return;const k=MBV[who]?who:whoKey(who);if(!k)return;const now=performance.now();if(now-lastSpeak<250)return;lastSpeak=now;try{const a=ac();if(!a)return;if(a.state==='suspended')a.resume();if(!VB)vbLoad(a);if(VB){/* 12-15 15:1x 陳老闆：四位同仁講話都要有動森式說話聲（同一份錄音，依角色調音高 VPIT） */const t=String(text||'').replace(/[\s，。、！？!?,.…：:「」『』（）()～~—-]/g,'');const n=Math.max(3,Math.min(9,Math.round(t.length/2.4)));const T0=String(text||'');const q=/[？?]\s*$/.test(T0),ex=/[！!]/.test(T0);const base=VPIT[k]||1.4;let tt=0;for(let i=0;i<n;i++){const ph=i/(n-1||1);const shape=q?(i>=n-2?1.14:1):ex?(i<2?1.1:1):(i===n-1?.9:1);const r=base*(.9+Math.random()*.18)*shape*(1+.05*Math.sin(ph*3+Math.random()));vGrain(a,a.currentTime+tt,r,(ex&&i<2?.62:.5)*(.85+Math.random()*.3)*({ham:1,mq:1,pay:1.12,lin:1.3}[k]||1))/* 12-15：以Prince Hamlet為標準；聲音越低，手機小喇叭聽起來越小聲 → Captain Payday ×1.12、Attorney Pochun Lin ×1.3 補到聽起來一樣大 */;tt+=.07+Math.random()*.035+(i%4===3?.06:0)}return}const M=MBV[k],t=String(text||''),q=/[？?]\s*$/.test(t),ex=/[！!]/.test(t);M[q?'q':ex?'ex':'st'].forEach(([r,tt])=>mbxDry(M.root*r,tt,M.vol,M.len))}catch(e){}};

 /* ---------- 狀態 ---------- */
 const G=()=>window.__wyGame;
 let started=false;{const se=$('startExplore');if(se)se.addEventListener('click',()=>{started=true;try{const a=ac();a&&a.resume()}catch(e){}})}
 let atDoor=-1,introUntil=0;
 let playing=false,mode='',area=-1,curRoom=0,toastT=0,firstShown=false;
 function paint(c,t1,t2){tab.style.visibility='';badge.style.setProperty('--c1',c[0]);badge.style.setProperty('--c2',c[1]);badge.style.setProperty('--d',c[2]);tab.querySelector('b').textContent=t1;tab.querySelector('span').textContent=t2;toast.style.setProperty('--d',c[2])}
 function shine(){tab.classList.remove('guShine');void tab.offsetWidth;tab.classList.add('guShine')}
 function flipTo(c,t1,t2,sound=true){tab.classList.remove('guFlip');void tab.offsetWidth;tab.classList.add('guFlip');setTimeout(()=>paint(c,t1,t2),300);setTimeout(shine,420);if(sound)window.wySfx('flip')}
 function rbtn(ic,lb,c,act){return '<div class="guRB" data-act="'+act+'" style="--c1:'+c[0]+';--c2:'+c[1]+';--d:'+c[2]+'"><div class="guRnd">'+IC[ic]+'</div><span class="guLbl">'+lb+'</span></div>'}
 function setOut(){mode='out';if(!tab.querySelector('b').textContent)tab.style.visibility='hidden';snd.style.display='grid';document.body.classList.add('gu-out');document.body.classList.remove('gu-room');badge.style.display='flex';tr.style.display='flex';tr.innerHTML=rbtn('menu','Menu',THEME[0],'menu');back.classList.remove('on');toast.classList.add('gone')}
 function setRoom(i){mode='room';snd.style.display='grid';curRoom=i;document.body.classList.remove('gu-out');document.body.classList.add('gu-room');badge.style.display='flex';tr.style.display='flex';
  const c=THEME[i];tr.innerHTML='';tr.style.display='none';back.dataset.act='leave';back.classList.add('on');try{const V=JSON.parse(localStorage.getItem('wy-isles')||'[]');if(!V.includes(i)){V.push(i);localStorage.setItem('wy-isles',JSON.stringify(V))}}catch(e){}
  flipTo(c,['','Resolution Island','Care Island','Harmony Island','Venture Island'][i],SLOGAN[i],!(performance.now()-(window.__wyDoorEnterT||-1e9)<2500))/* 12-10 B：從傳送門走進門進館時，館名翻牌照翻、不出聲（進門只有 YES） */;
  clearTimeout(toastT);toast.textContent='Joystick to walk · tap signs to interact';toast.classList.remove('gone');toastT=setTimeout(()=>toast.classList.add('gone'),3500)}
 window.wyOpenPhoneMenu=()=>{syncMenu();syncTiles();menu.classList.add('on')};const g0=()=>{try{const g=G();return g&&g.floor?g.floor():1}catch(e){return 1}};
 /* v515 陳老闆：Castle也有「Back to the islands」，按鈕全島統一（一直排、貼右邊、Sound在最下面） */
 function setCastle(){mode='castle';document.body.classList.remove('gu-out','gu-room');badge.style.display='none';tr.style.display='none';tr.innerHTML='';back.dataset.act='leaveCastle';back.classList.add('on');toast.classList.add('gone')}
 function addSnd(){let w=tr.querySelector('.guSW');if(!w){w=document.createElement('div');w.className='guRB guSW';w.innerHTML='<span class="guLbl">Sound</span>'}w.prepend(snd);tr.append(w)}
 function setHidden(){mode='hidden';back.classList.remove('on');snd.style.display='none';document.body.classList.remove('gu-out','gu-room');badge.style.display='none';tr.style.display='none';toast.classList.add('gone');menu.classList.remove('on')}

 /* ---------- 轉場（圓圈收合，中心停一下 Logo） ---------- */
 let irisBusy=false;
 /* 12-09 陳老闆：進出館改成「短而亮的島色光圈＋Logo」（不變暗、0.6 秒內）；Resolution橘、Care綠、Harmony莓紅、Venture紫、Castle金 */
 const IRC={1:'#F2A866',2:'#74C9A0',3:'#EC8FA4',4:'#AE94E6',castle:'#E6C77F'};
 window.wyIris=function(cb,k){if(irisBusy||!playing){return cb()}irisBusy=true;/* 12-09 23:40 進出館前後 4 秒背景整理先停，避免進館那幾格卡頓 */try{window.__wyQuietUntil=Math.max(window.__wyQuietUntil||0,performance.now()+4000)}catch(e){}if(k==null){try{k=window.__wyGame&&window.__wyGame.inside&&window.__wyGame.inside()?(window.__wyGame.room&&window.__wyGame.room()):null}catch(e){}}const col=IRC[k]||IRC.castle;const R=Math.hypot(innerWidth,innerHeight)*1.1;const ring=iris.querySelector('i');
  ring.style.boxShadow='0 0 0 250vmax '+col;iris.style.display='block';iris.classList.remove('logo');ring.style.transition='none';ring.style.setProperty('--s',R+'px');void ring.offsetWidth;
  ring.style.transition='width .22s cubic-bezier(.5,0,.9,.6),height .22s cubic-bezier(.5,0,.9,.6)';ring.style.setProperty('--s','0px');window.wySfx('shine');
  setTimeout(()=>{iris.classList.add('logo');let r;try{r=cb()}catch(e){console.error(e)}
   setTimeout(()=>{iris.classList.remove('logo');ring.style.transition='width .26s cubic-bezier(.2,.6,.3,1),height .26s cubic-bezier(.2,.6,.3,1)';ring.style.setProperty('--s',R+'px');
    setTimeout(()=>{iris.style.display='none';irisBusy=false},280)},120)},230)};

 /* ---------- 按鈕與Menu ---------- */
 function press(el){el.classList.add('down');setTimeout(()=>el.classList.remove('down'),140)}
 tr.addEventListener('click',e=>{const b=e.target.closest('.guRB');if(!b)return;press(b);window.wySfx('tap');const a=b.dataset.act;
  if(a==='menu'){syncMenu();syncTiles();setTimeout(()=>menu.classList.add('on'),90)}
  else if(a==='guide'){const g=G();g&&g.openGuide(curRoom)}
  else if(a==='leave'){const g=G();if(g)(window.__wyLeaveAsk||((f)=>f()))(()=>{const go=()=>window.wyIris(()=>g.leave());/* 12-15 06:01 陳老闆：選有法度 → 館內的門先打開再出館 */window.__wyDoorOpen?window.__wyDoorOpen(go):go()},false)}
  else if(a==='leaveCastle'){if(window.wyLeaveCastle)(window.__wyLeaveAsk||((f)=>f()))(()=>{if(g0()===1)window.wyIris(()=>window.wyLeaveCastle(),'castle');else window.wyLeaveCastle()},true)}});/* 12-14 Menu的Back to the islands也先問 */
 function syncMenu(){const ov=window.__wyGame&&window.__wyGame.overview?window.__wyGame.overview():true;menu.querySelectorAll('[data-v]').forEach(s=>s.classList.toggle('on',(s.dataset.v==='overview')===!!ov));menu.querySelectorAll('[data-s]').forEach(s=>s.classList.toggle('on',(s.dataset.s==='on')===soundOn));const sk=window.wySky?window.wySky.mode:'auto';menu.querySelectorAll('[data-k]').forEach(s=>s.classList.toggle('on',s.dataset.k===sk))}
/* 13:4x 主線（陳老闆）：右上主Menu「Change character」——信紙確認視窗（wy-letter 外框，Castle色）問一次；OK後同分頁重新載入、停在選角畫面（角色、名字、行業照舊填好），不重播Attorney’s letter與開場；收藏不受影響 */
 function wyRecharAsk(){if(document.getElementById('wyRecharAsk'))return;const o=document.createElement('div');o.id='wyRecharAsk';o.style.cssText='position:fixed;inset:0;z-index:2147482500;background:#0E1A3199;display:flex;align-items:center;justify-content:center;padding:18px';
  o.innerHTML='<div class="c" style="position:relative;width:min(340px,92vw);box-sizing:border-box;background:#FFF8EC;border-radius:18px;padding:18px 16px 16px;text-align:center;color:#1A2B4C;font-family:WYRound,Huninn,\'PingFang TC\',\'Noto Sans TC\',sans-serif"><h3 style="margin:2px 0 8px;font-size:19px;font-weight:900">Change character</h3><p style="margin:0 0 14px;font-size:15px;line-height:1.6">Go back and pick a new character?<br>Everything you’ve collected stays with you.</p><div style="display:flex;gap:10px"><button type="button" data-a="no" style="flex:1;min-height:46px;border-radius:23px;border:2px solid #E2C88C;background:#FFF8EA;color:#8A6424;font:900 16px WYRound,sans-serif">Not now</button><button type="button" data-a="ok" style="flex:1;min-height:46px;border-radius:23px;border:0;background:linear-gradient(#FFEFB8,#E9C46A 50%,#C9963C);color:#4A3420;font:900 16px WYRound,sans-serif;box-shadow:0 4px 0 #A47729">OK</button></div></div>';
  document.body.appendChild(o);try{window.wyLetterDress&&window.wyLetterDress(o,'castle')}catch(e){}
  o.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(e.target===o||(b&&b.dataset.a==='no')){o.remove();return}if(!b||b.dataset.a!=='ok')return;try{window.wySfx&&window.wySfx('tap')}catch(er){}
   window.__wyPlaceOff=1;try{const pf=JSON.parse(localStorage.getItem('weiyangVisitorProfile')||'null');sessionStorage.setItem('wyPlace',JSON.stringify({v:1,t:Date.now(),mode:'rechar',pf}));sessionStorage.setItem('wyNoOp','1')}catch(er){}location.reload()})}
 menu.addEventListener('click',e=>{if(e.target===menu){menu.classList.remove('on');return}
  const mi=e.target.closest('.guMi');if(!mi)return;press(mi);window.wySfx('tap');const m=mi.dataset.m;
  if(m==='view'){const v=e.target.closest('[data-v]');const id=v?v.dataset.v:(menu.querySelector('[data-v="overview"]').classList.contains('on')?'follow':'overview');const b=$(id);if(b)b.click();setTimeout(syncMenu,60)}
  else if(m==='sky'){const k=e.target.closest('[data-k]');if(k&&window.wySky){window.wySky.set(k.dataset.k);syncMenu()}}
  else if(m==='help'){menu.querySelector('.guHelp').classList.toggle('on')}else if(m==='rechar'){menu.classList.remove('on');wyRecharAsk()}
  else if(m==='sound'){const s=e.target.closest('[data-s]');soundOn=s?s.dataset.s==='on':!soundOn;try{localStorage.setItem('wy-sound',soundOn?'on':'off')}catch(err){}syncMenu();syncSnd();if(soundOn)window.wySfx('tap')}
  else if(m==='home'){menu.classList.remove('on');const h=$('home');if(h)h.click()}
  else if(m==='photo'){menu.classList.remove('on');takePhoto()}
  else if(m==='album'){menu.classList.remove('on');try{window.wyOpenAlbum&&window.wyOpenAlbum()}catch(err){}}else if(m==='collection'){menu.classList.remove('on');try{window.wyOpenDome?window.wyOpenDome():window.wyGachaOpen('collection')}catch(err){}}else if(m==='myletter'||m==='mycert'){menu.classList.remove('on');try{window.wyShowMyCard&&window.wyShowMyCard(m==='mycert'?'cert':'letter')}catch(err){}}else if(m==='wardrobe'){menu.classList.remove('on');try{window.wyGachaOpen&&window.wyGachaOpen(m)}catch(err){}}});
 /* 主按鈕：大門前改為「進入」 */
 document.addEventListener('click',e=>{const it=e.target.closest&&e.target.closest('#interact');if(!it||!playing)return;press(it);window.wySfx('tap');
  if(mode==='out'&&atDoor>=0){e.stopImmediatePropagation();e.preventDefault();const g=G();g&&g.enter(atDoor)}
  else if(mode==='out'&&window.wyNearAction){e.stopImmediatePropagation();e.preventDefault();try{window.wyNearAction.fn()}catch(err){}}},true);
 document.addEventListener('click',e=>{const h=e.target.closest&&e.target.closest('#home');if(h&&playing){press(h);window.wySfx('tap')}},true);
 /* 原本的「返回探索島」也套轉場 */
 document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('#officeExit');if(!x||!playing||x.dataset.guPass)return;e.stopImmediatePropagation();e.preventDefault();window.wyIris(()=>{x.dataset.guPass='1';x.click();delete x.dataset.guPass})},true);
 /* 點地面的金色漣漪 */
 let pd=null;document.addEventListener('pointerdown',e=>{if(mode!=='out'||e.target.tagName!=='CANVAS')return;pd={x:e.clientX,y:e.clientY,t:performance.now()}},{passive:true});
 document.addEventListener('pointerup',e=>{if(!pd||mode!=='out'||e.target.tagName!=='CANVAS'){pd=null;return}if(Math.hypot(e.clientX-pd.x,e.clientY-pd.y)<8&&performance.now()-pd.t<300){const r=document.createElement('div');r.className='guRipple';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.appendChild(r);setTimeout(()=>r.remove(),650)}pd=null},{passive:true});


 /* ---------- v487 合照 ---------- */
 const phCss=document.createElement('style');phCss.textContent=`
 #guPhoto{position:fixed;inset:0;z-index:600;background:#0E1A31e6;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;font-family:${F}}
 #guPhoto.on{display:flex}
 #guPhoto img{max-width:min(92vw,430px);max-height:68dvh;border-radius:14px;box-shadow:0 0 0 3px #D9B56A,0 16px 36px #0008;-webkit-touch-callout:default;user-select:auto;animation:guCardIn .45s cubic-bezier(.3,1.5,.5,1)}
 #guPhoto .ph{color:#FFE7B0;font-size:13.5px;letter-spacing:1px;text-align:center}
 #guPhoto .bt{display:flex;gap:10px}
 #guPhoto button{border:3px solid #fff;border-radius:14px;padding:10px 18px;font-family:${F};font-size:15px;cursor:pointer}
 #guPhoto .again{background:linear-gradient(180deg,#FFE7A8,#D9A84E);color:#4A2E08;box-shadow:0 0 0 2px #B88A3E,0 4px 0 2px #8A6224}
 #guPhoto .close{background:linear-gradient(180deg,#2E4A7A,#1A2B4C);color:#FFE7B0;box-shadow:0 0 0 2px #B88A3E,0 4px 0 2px #0E1A31}
 #guPhoto .flash{position:fixed;inset:0;background:#fff;opacity:0;pointer-events:none}
 #guPhoto .flash.go{animation:guFlash .5s ease-out}
 @keyframes guFlash{0%{opacity:.95}100%{opacity:0}}
 #guPhoto .wait{color:#FFE7B0;font-size:15px}`;document.head.appendChild(phCss);
 const ph=document.createElement('div');ph.id='guPhoto';ph.innerHTML='<div class="wait">Taking photo…</div><img alt="Wei & Yang group photo" style="display:none"><div class="ph" style="display:none">Press and hold to save, or share to LINE or Instagram</div><div class="bt"><button class="again">Take another</button><button class="close">Back to the islands</button></div><div class="flash"></div>';document.body.appendChild(ph);
 ph.querySelector('.close').onclick=()=>{window.wySfx('tap');ph.classList.remove('on')};
 ph.querySelector('.again').onclick=()=>{window.wySfx('tap');takePhoto()};
 function rr(x,a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r)}
 async function compose(shotUrl){try{await document.fonts.load('64px WYRound,"Huninn"')}catch(e){}
  const FN='WYRound,"Huninn","PingFang TC","Noto Sans TC",sans-serif';const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');
  const img=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
  const [shot,logo]=await Promise.all([img(shotUrl),img('office-logo-512.png')]);
  x.fillStyle='#FFFBF2';x.fillRect(0,0,1080,1350);x.lineWidth=10;x.strokeStyle='#D9B56A';x.strokeRect(18,18,1044,1314);x.lineWidth=3;x.strokeRect(34,34,1012,1282);
  /* 照片區 */
  x.save();rr(x,60,60,960,826,40);x.clip();const g=x.createLinearGradient(0,60,0,886);g.addColorStop(0,'#BFE3FA');g.addColorStop(.62,'#EAF6FD');g.addColorStop(1,'#FFF1DC');x.fillStyle=g;x.fillRect(60,60,960,826);
  for(let i=0;i<26;i++){const px=80+Math.random()*920,py=80+Math.random()*420,r=2+Math.random()*4;x.fillStyle='rgba(255,231,168,'+(.35+Math.random()*.5)+')';x.beginPath();x.arc(px,py,r,0,7);x.fill()}
  x.fillStyle='rgba(255,255,255,.75)';[[190,210,70],[260,190,90],[330,215,62],[760,170,64],[830,150,84],[900,178,58]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()});
  if(shot)x.drawImage(shot,60+(960-shot.width*.96)/2,96,shot.width*.96,shot.height*.96);x.restore();
  x.lineWidth=6;x.strokeStyle='#fff';rr(x,60,60,960,826,40);x.stroke();
  /* 左上名牌 */
  x.fillStyle='#1A2B4C';rr(x,86,86,330,74,37);x.fill();x.strokeStyle='#D9B56A';x.lineWidth=4;x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(123,123,30,0,7);x.fill();if(logo)x.drawImage(logo,99,99,48,48);
  x.fillStyle='#FFE7B0';x.font='34px '+FN;x.textBaseline='middle';x.fillText('Wei & Yang | YES, WE DO!',166,124);
  /* 文字 */
  x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle='#1A2B4C';x.font='70px '+FN;x.fillText('I’m at Wei & Yang. YES, WE DO!',540,990);
  x.fillStyle='#9A6A22';x.font='38px '+FN;x.fillText('Attorney Pochun Lin: Taiwan & New York | Chinese, English, Japanese',540,1052);
  x.fillStyle='#5d5045';x.font='32px '+FN;x.fillText('Search “Wei & Yang YES, WE DO”  #WeiAndYang',540,1108);
  /* 底部 */
  const by=1150;const bg=x.createLinearGradient(0,by,0,by+150);bg.addColorStop(0,'#2E4A7A');bg.addColorStop(1,'#1A2B4C');x.fillStyle=bg;rr(x,60,by,960,140,30);x.fill();x.strokeStyle='#D9B56A';x.lineWidth=4;x.stroke();
  x.fillStyle='#fff';x.beginPath();x.arc(140,by+70,46,0,7);x.fill();if(logo)x.drawImage(logo,104,by+34,72,72);
  x.textAlign='left';x.fillStyle='#FFF3D6';x.font='40px '+FN;x.fillText('Wei & Yang International Law Firm',212,by+62);
  x.fillStyle='#E9C989';x.font='30px '+FN;x.fillText('LINE @wylaw  |  weiandyang.com',212,by+110);
  return c.toDataURL('image/jpeg',.92)}
 let shooting=false;
 async function takePhoto(){if(shooting)return;shooting=true;ph.classList.add('on');const im=ph.querySelector('img'),wt=ph.querySelector('.wait'),tip=ph.querySelector('.ph');im.style.display='none';tip.style.display='none';wt.style.display='block';
  try{const shot=window.wyPhotoShot?await window.wyPhotoShot():'';const url=await compose(shot);im.src=url;im.style.display='block';tip.style.display='block';wt.style.display='none';const fl=ph.querySelector('.flash');fl.classList.remove('go');void fl.offsetWidth;fl.classList.add('go');window.wySfx('done')}
  catch(e){console.error(e);wt.textContent='Photo failed. Please try again'}shooting=false}
 /* ---------- 每 0.3 秒同步狀態 ---------- */
 const POP=['wyMediation','wyFee','wyFiling','wyBench','wyJusticeLink','wyJustice','wyRC','wyMedicalExperience','wyFamilyExperience','wy410BusinessPanel','wyInfo','dialog','wyLitigationInfo433'];
 const popVis={};let ghVis=false,chVis=false;
 const vis=el=>!!el&&el.style.display!=='none'&&getComputedStyle(el).display!=='none';
 function tick(){const g=G();if(!g)return;
  if(!playing){if(started){playing=true;document.body.classList.add('gu-play')}else return}
  const inside=g.inside(),room=g.room();
  if(!inside){if(mode!=='out'){setOut();area=-1}
   var a=g.actor();if(a){let best=-1,bd=1e9;g.xy.forEach(([x,z],i)=>{const d=Math.hypot(a.position.x-x,a.position.z-z);if(d<(i===0?24:19)&&d<bd){bd=d;best=i}});
    if(best>=0&&best!==area){const firstTime=area===-1&&!firstShown;area=best;
     if(firstTime){firstShown=true;/* v545 陳老闆：第一次落地，同仁提醒一次「為什麼要再來」 *//* 12-17 39項：律師函／開場影片還在時不講，等開場全部結束再 4 秒才講 */(()=>{const t0=performance.now();const busy=()=>!!(document.getElementById('wyOp')||document.getElementById('creator')&&!document.getElementById('creator').classList.contains('finished')||document.body.dataset.wyVideoOpen==='1');let free=0;const w=setInterval(()=>{if(busy()){free=0}else free+=500;if(free>=4000||performance.now()-t0>180000){clearInterval(w);if(free<4000)return;try{if(!localStorage.getItem('wyTipDaily')&&window.wyCornerSay){localStorage.setItem('wyTipDaily','1');window.wyCornerSay(1,'New capsules daily, and a light show on Venture Island at 9 pm!',5200)}}catch(_){}}},500)})();introUntil=performance.now()+2400;em.classList.remove('guPop');void em.offsetWidth;em.classList.add('guPop');paint(THEME[0],'Wei & Yang | YES, WE DO!',window.wyFestGreeting?('YES, WE DO!　'+window.wyFestGreeting):'YES, WE DO!');setTimeout(shine,350);window.wySfx('shine');
      setTimeout(()=>{if(mode==='out')flipTo(THEME[area],g.names[area],OUT_HINT[area])},1900)}
     else flipTo(THEME[best],g.names[best],OUT_HINT[best],!window.__wyInDoorLock)/* 12-10 B：傳送門進館途中（鎖定中）被傳到另一座島門口時，島名翻牌照翻、不出聲（陳老闆：傳送門只留道具Sound、進門只有 YES） */}}
   const it=$('interact');atDoor=-1;if(a&&area>=0&&area<=5){const [x,z]=g.xy[area];/* v497：要真的走到大門前約 5 步才切換；v545 Law Quest島殿堂大門也能按「進入」玩魔法律有法度 */const DZ=area===0?7*(window.WY_CASTLE_S||1):area===5?8.4:8.5;if(Math.hypot(a.position.x-x,a.position.z-(z+DZ))<6)atDoor=area}const dp=$('wyDoorPrompt');if(dp&&dp.style.display!=='none'&&atDoor<0)atDoor=2;
   const NA=atDoor<0?window.wyNearAction:null;/* v498：節慶Play（例如春節求籤）也用金色按鈕 */
   if(it){/* 12-12 19:37 陳老闆：拿掉「進入」鈕——走進大門就Auto進館；門口時這顆鈕不出現 */it.classList.toggle('wyNoEnter',atDoor>=0);const lb=NA?NA.label:'Intro';if(it.textContent!==lb)it.textContent=lb;it.classList.toggle('glow',!!NA);it.classList.remove('dim')}
   if(performance.now()<introUntil){}else if(NA&&area>=0){const s=tab.querySelector('span');if(s.textContent!==NA.hint)s.textContent=NA.hint}
   else if(area>=0){const s=tab.querySelector('span');if(s.textContent==='Tap the gold button to go inside'||/^按金色按鈕(?!進入)/.test(s.textContent))s.textContent=OUT_HINT[area]}}
  else if(room>=1&&room<=4){if(mode!=='room'||curRoom!==room)setRoom(room)}
  else{if(window.wyCastleCanLeave&&window.wyCastleCanLeave()){if(mode!=='castle')setCastle()}else if(mode!=='hidden')setHidden();const it=$('interact'),f=g.floor();if(it){const lb=f===3?'Play':'Talk';if(it.textContent!==lb)it.textContent=lb;it.classList.toggle('dim',f===3);it.classList.remove('glow')}}
  /* Guide打開時讓位 */
  const guideOpen=[...document.querySelectorAll('.wy175Guide,#wyMedicalGuide,#wyFamilyGuide,#wyMainGuide,#wyFloorGuide2,#wyFloorGuide3,#wyTeaGuide')].some(vis);/* 12-11 一線：Castle 2F、3F Guide卡 */document.body.classList.toggle('gu-guide',guideOpen);
  /* 左下角人物出現時，下方提示先讓開 */
  const ch=document.querySelector('.wyCH');const chOn=!!ch&&ch.style.display==='block';if(chOn&&!toast.classList.contains('gone'))toast.classList.add('gone');
  /* Sound：視窗打開、人物探頭 */
  for(const id of POP){const v=vis($(id));if(v&&!popVis[id])window.wySfx('open');popVis[id]=v}
  const gh=document.querySelector('.wyGH');const ghOn=!!gh&&gh.style.display==='block';if(ghOn&&!ghVis&&!window.__wyInDoorLock)window.wySfx('pop');ghVis=ghOn;
  if(chOn&&!chVis&&!window.__wyInDoorLock)window.wySfx('pop');/* 同上：鎖定中人物探頭不出聲 */chVis=chOn;
 }
 setInterval(tick,300);
 /* v553 陳老闆：新手引導（A 信紙對話框，第一次進來才出現，不放略過）：1 搖桿走路 → 2 左上 Logo Menu → 3 走到大門口就進去 */
 (()=>{let k0=0,shown=false,done=false;try{done=localStorage.getItem('wyTut')==='1'}catch(e){}/* 12-15 12:2x：看過也可從右邊「新手提示」鈕重看 */
  const STEPS=[{sel:'#wyJoyBase,#joy',t:'Push gently to stroll,<br>push all the way to dash!'},{sel:'.guBadge .guEm',t:'Tap the logo at top left:<br>ID, collection and sound<br>are all here!'},{sel:null,t:'Walk to the door to go in!<span class="pz"><i></i><i></i></span>'}];
  const busy=()=>!document.body.classList.contains('gu-play')||document.getElementById('wyOp')||document.getElementById('wyIssue')||document.getElementById('wyNews')||document.getElementById('wyTalk')||document.getElementById('wyGacha')||document.getElementById('wyEggLock')||document.body.classList.contains('wyl-open')||(window.__wyGame&&window.__wyGame.inside&&window.__wyGame.inside())||window.__wyMagicOn||window.__wyMagicBusy||window.__wyIsleOff||window.__wyZeroLock||window.__wyDomeOn||window.__wyInDoorLock||(window.wyModalOpen&&window.wyModalOpen());/* 12-17：知識島、傳送門、收藏小島進行中，新手導覽不跳出來蓋住畫面 */
  const tutCss=()=>{if(!document.getElementById('wyTutCss')){const st=document.createElement('style');st.id='wyTutCss';st.textContent=`#wyTut{position:fixed;inset:0;z-index:2147482300;font-family:WYRound,"Noto Sans TC",sans-serif;-webkit-user-select:none;user-select:none}
#wyTut .dim{position:fixed;inset:0;background:rgba(14,22,44,.42);transition:opacity .3s}
#wyTut .ring{position:fixed;border-radius:50%;box-shadow:0 0 0 4px #FFE7A8,0 0 0 8px #D9A84E,0 0 0 9999px rgba(14,22,44,.42);animation:wyTutP 1.3s ease-in-out infinite;transition:all .35s cubic-bezier(.3,1.3,.5,1)}
@keyframes wyTutP{50%{box-shadow:0 0 0 6px #FFE7A8,0 0 0 11px #D9A84E,0 0 0 9999px rgba(14,22,44,.42)}}
#wyTut .box{position:fixed;left:50%;width:min(300px,84vw);transform:translateX(-50%);box-sizing:border-box;padding:28px 20px 14px;text-align:center;color:#4A3420;font:800 16px/1.6 WYRound,"Noto Sans TC",sans-serif;background:radial-gradient(circle at 12px 12px,#F3E2BC 1.4px,transparent 1.6px) 0 0/18px 18px,#FFF9EC;border:4px solid #E6C27A;border-radius:28px;box-shadow:inset 0 0 0 2px #fff,inset 0 0 0 4px #F3DDA6,0 6px 0 #C99A45,0 12px 22px rgba(0,0,0,.28);animation:wyTutIn .35s cubic-bezier(.3,1.4,.5,1)}/* v553 陳老闆：用全站統一的同仁對話框（與「帶蛋給我開」同款），不另做新樣式 */
@keyframes wyTutIn{from{transform:translateX(-50%) scale(.85);opacity:0}}
#wyTut .nm{position:absolute;left:50%;top:-18px;transform:translateX(-50%);padding:5px 28px;background:linear-gradient(var(--wyRibA,#6C8FDB),var(--wyRibB,#4F72C4) 55%,var(--wyRibC,#3A5AA8));color:#FFF8EA;font:900 15px/1.2 WYRound,sans-serif;letter-spacing:1px;border:2.5px solid #fff;box-shadow:0 0 0 2.5px #E6C27A,0 4px 0 2.5px #C99A45;clip-path:polygon(0 0,100% 0,94% 50%,100% 100%,0 100%,6% 50%);white-space:nowrap}
#wyTut .pg{position:absolute;right:14px;bottom:8px;font-size:12.5px;color:#B08A48}
#wyTut .tap{display:block;margin-top:6px;font-size:12.5px;color:#B08A48;font-weight:700}
#wyTut .pz{display:block;position:relative;width:96px;height:24px;margin:8px auto 0}
#wyTut .pz i{position:absolute;top:4px;left:40px;width:16px;height:16px;border-radius:50%;background:#D9A84E;box-shadow:0 0 0 3px #FFE7A8;animation:wyPzL 1.4s ease-in-out infinite}
#wyTut .pz i+i{animation-name:wyPzR}
@keyframes wyPzL{50%{transform:translateX(-32px)}}
@keyframes wyPzR{50%{transform:translateX(32px)}}
#wyTut img.mq{position:fixed;width:96px;height:96px;object-fit:contain;filter:drop-shadow(0 4px 6px #0005);pointer-events:none}`;document.head.appendChild(st)}};/* 12-24 v943 同步：CSS 抽成一段，跨年煙火提示共用同一款 */
  const show=()=>{shown=true;tutCss();
   const ov=document.createElement('div');ov.id='wyTut';ov.innerHTML='<div class="dim"></div><div class="ring"></div><div class="box"><b class="nm">Professor Dream</b><span class="tx"></span><span class="tap">Tap to continue</span><span class="pg"></span></div>';document.body.appendChild(ov);
   let mq=null;/* 12-14 陳老闆：A 型，Professor Dream全身站在框右上角 */try{window.wyFigA&&window.wyFigA(ov.querySelector('.box'),1)}catch(e){}
   let i=0;const put=()=>{const S=STEPS[i],ring=ov.querySelector('.ring'),dim=ov.querySelector('.dim'),box=ov.querySelector('.box');ov.querySelector('.tx').innerHTML=S.t;ov.querySelector('.pg').textContent='';/* 12-12 陳老闆：不顯示頁碼 */ov.querySelector('.tap').textContent=i<STEPS.length-1?'Tap to continue':'Tap to start exploring!';box.style.animation='none';void box.offsetWidth;box.style.animation='';
    let r=null;if(S.sel)for(const el of document.querySelectorAll(S.sel)){const q=el.getBoundingClientRect();if(q.width>4&&q.height>4&&getComputedStyle(el).visibility!=='hidden'){r=q;break}}
    if(r&&r.width){const R=Math.max(r.width,r.height)/2+10,cx=r.left+r.width/2,cy=r.top+r.height/2;ring.style.display='block';dim.style.opacity=0;Object.assign(ring.style,{left:(cx-R)+'px',top:(cy-R)+'px',width:2*R+'px',height:2*R+'px'});
     if(cy>innerHeight/2){box.style.top='';box.style.bottom=(innerHeight-cy+R+28)+'px'}else{box.style.bottom='';box.style.top=(cy+R+30)+'px'}}
    else{ring.style.display='none';dim.style.opacity=1;box.style.bottom='';box.style.top=(innerHeight*.38)+'px'}
    if(mq){requestAnimationFrame(()=>{const b=box.getBoundingClientRect();mq.style.left=Math.min(innerWidth-100,b.right-70)+'px';mq.style.top=(b.bottom-14)+'px';if(b.bottom+90>innerHeight){mq.style.top=(b.top-92)+'px'}})}};
   put();try{window.wySfx&&window.wySfx('pop')}catch(e){}
   ov.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation()},true);
   ov.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();try{window.wySfx&&window.wySfx('tap')}catch(_){}i++;if(i>=STEPS.length){try{localStorage.setItem('wyTut','1')}catch(_){}ov.remove();return}put()},true);
   addEventListener('resize',()=>{if(ov.isConnected)put()});
   /* 12-17 12:3x 陳老闆（新手提示和館內歡迎卡疊在一起）：提示還沒看完就進了館／城堡，提示先收起來（不算看過），回到島上沒有其他視窗時再從頭出現，一次一個 */const wv=setInterval(()=>{if(!ov.isConnected){clearInterval(wv);return}const G=window.__wyGame;if(G&&G.inside&&G.inside()){clearInterval(wv);ov.remove();shown=false;k0=0;const iv2=setInterval(()=>{if(shown){clearInterval(iv2);return}try{if(localStorage.getItem('wyTut')==='1'){clearInterval(iv2);return}}catch(e){}if(busy()){k0=0;return}if(!k0)k0=performance.now();if(performance.now()-k0>2500){clearInterval(iv2);show()}},400)}},300)};
  /* 12-24 陳老闆（重新整理、10 分鐘內回來，停在「燈全關了」卡 7 秒）：四句講完，夢奇奇飼養者講一句、下面一顆「回島上」。
     按下去馬上播開場影片（有聲音：iPhone 規定要訪客點的那一下才准出聲），影片播放時島在後面建好；影片播完、島也好了，直接回到原位。
     影片檔在載入畫面時就先下載成一份（跟第一次來的人同一支、同一種做法），播完立刻放掉。 */
  let rjU=null,rjP=null;const rjGet=()=>{if(rjP)return rjP;window.__rjT0=performance.now();rjP=fetch((window.__wyOpSrc||'wy-opening-en.mp4?v=944e')).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{rjU=URL.createObjectURL(b);window.__rjTB=performance.now();return rjU}).catch(()=>null);return rjP};
  {const pre=setInterval(()=>{if(window.__wyResumeHold){clearInterval(pre);rjGet()}else if(!document.getElementById('guSplash'))clearInterval(pre)},200)}
  const rjSnd=()=>{try{return localStorage.getItem('wy-sound')!=='off'&&localStorage.getItem('wy-sound')!=='0'}catch(e){return true}};
  window.wyRejoinAsk=(sp,ds,hd,box,w,bb)=>{if(sp.querySelector('.rjGo'))return;
   ds.forEach(d=>d.classList.remove('talk'));if(ds[1])ds[1].classList.add('talk');hd.classList.add('talking');
   const W=hd.offsetWidth,hb=hd.getBoundingClientRect(),db=ds[1].getBoundingClientRect();box.style.width=W+'px';w.classList.remove('go');bb.style.whiteSpace='normal';bb.style.maxWidth=(W-16)+'px';bb.textContent='All clear: you just stepped away. You didn’t run away from home!';/* 英文較長，可換行 */
   const x=db.left+db.width/2-hb.left,bw=bb.offsetWidth,l=Math.max(8,Math.min(W-bw-8,x-bw/2));w.style.left=l+'px';w.style.transformOrigin=Math.max(10,Math.min(bw-10,x-l))+'px 0';void w.offsetWidth;w.classList.add('go');
   const st=document.createElement('style');st.textContent='#guSplash .rjGo{margin-top:6px;border:none;border-radius:999px;padding:13px 30px;font:inherit;font-size:17px;font-weight:800;letter-spacing:.5px;white-space:nowrap;background:linear-gradient(180deg,#FFE7A8,#D9A84E);color:#4A2E08;box-shadow:0 0 0 3px #fff,0 6px 0 3px #8A6224,0 12px 22px #0004;cursor:pointer;animation:guUp .45s both;-webkit-tap-highlight-color:transparent}#guSplash .rjGo:active{transform:translateY(3px)}#wyRj{position:fixed;inset:0;z-index:2147483100;background:transparent;pointer-events:none}#wyRj.on{pointer-events:auto}#wyRj video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .25s}#wyRj.out{opacity:0;transition:opacity .6s}';document.head.appendChild(st);
   window.__wyRjWait=1;/* 按鈕出現後，等訪客按才繼續 */const g=document.createElement('button');g.type='button';g.className='rjGo';g.textContent='Back to the island';
   const bar=sp.querySelector('.bar');(bar&&bar.parentNode===sp?bar:box).insertAdjacentElement('afterend',g);
   g.addEventListener('click',()=>{if(g.disabled)return;g.disabled=true;/* 12-26 陳老闆（重新進站按回島上後卡 5～6 秒才出聲音、播影片）：計時——按下時影片下載好了沒、幾秒後真的開始播，?log 顯示 */const rjR={at:new Date().toISOString(),dl0:window.__rjT0?+((performance.now()-window.__rjT0)/1000).toFixed(1):null,ready:!!rjU,readyAgo:window.__rjTB?+((performance.now()-window.__rjTB)/1000).toFixed(1):null,t0:performance.now()};const rjW=()=>{try{localStorage.setItem('wyRJT',JSON.stringify(rjR))}catch(e){}};rjW();/* 12-24 陳老闆（按「回島上」後有 1 秒藍色空白）：影片真的開始播之前，載入畫面留著、影片層透明；播出第一格才淡入蓋上 */try{window.wySfx&&window.wySfx('tap')}catch(e){}
    const ov=document.createElement('div');ov.id='wyRj';const v=document.createElement('video');v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.preload='auto';ov.appendChild(v);document.body.appendChild(ov);
    v.src=rjU||(window.__wyOpSrc||'wy-opening-en.mp4?v=944e');v.muted=!rjSnd();/* 要在點的這一下就呼叫播放，才有聲音 */const p=v.play();if(p&&p.catch)p.catch(()=>{v.muted=true;v.play().catch(()=>{})});
    if(!rjU&&rjP)rjP.then(u=>{if(u&&v.currentTime<.3&&!v.ended){const t=v.currentTime;v.src=u;try{v.currentTime=t}catch(e){}v.play().catch(()=>{})}});
    let shown=false;const show=()=>{if(shown)return;shown=true;try{rjR.play=+((performance.now()-rjR.t0)/1000).toFixed(1);if(!rjR.ready&&window.__rjTB)rjR.blobAt=+((window.__rjTB-rjR.t0)/1000).toFixed(1);rjW()}catch(e){}ov.classList.add('on');v.style.opacity='1';setTimeout(()=>{window.__wyRjWait=0;window.__wyPause3D=true/* 影片蓋滿畫面後島先不畫，手機力氣給影片和建島 */},450)};v.addEventListener('playing',show,{once:true});v.addEventListener('timeupdate',function tu(){if(v.currentTime>.05){v.removeEventListener('timeupdate',tu);show()}});try{v.requestVideoFrameCallback&&v.requestVideoFrameCallback(()=>show())}catch(e){}/* 第一格畫出來就蓋上（三種方式哪個先到用哪個） */const sf=setTimeout(show,8000);
    let fin=false;const end=()=>{if(fin)return;fin=true;clearTimeout(sf);show();const wait=setInterval(()=>{if(document.getElementById('guSplash'))return;/* 島還沒好：影片停在最後一格等 */clearInterval(wait);window.__wyPause3D=false;requestAnimationFrame(()=>requestAnimationFrame(()=>{ov.classList.add('out');setTimeout(()=>{try{v.pause();v.removeAttribute('src');v.load()}catch(e){}ov.remove();try{rjU&&URL.revokeObjectURL(rjU)}catch(e){}rjU=null;rjP=null},650)}))},200)};
    v.addEventListener('ended',end);v.addEventListener('error',end);setTimeout(end,30000)})};
  /* 12-24 v943 同步（跨年煙火提醒照新手提示同一款：金圈圈住按鈕、夢奇奇飼養者講一句、點一下就關） */
  window.wyTutOne=(sel,html,tapTxt)=>{try{if(document.getElementById('wyTut'))return false;const el=document.querySelector(sel);if(!el)return false;const r=el.getBoundingClientRect();if(r.width<4)return false;tutCss();
   const ov=document.createElement('div');ov.id='wyTut';ov.dataset.one='1';ov.innerHTML='<div class="dim" style="opacity:0"></div><div class="ring"></div><div class="box"><b class="nm">Professor Dream</b><span class="tx"></span><span class="tap"></span></div>';ov.querySelector('.tx').innerHTML=html;ov.querySelector('.tap').textContent=tapTxt;document.body.appendChild(ov);try{window.wyFigA&&window.wyFigA(ov.querySelector('.box'),1)}catch(e){}
   const ring=ov.querySelector('.ring'),box=ov.querySelector('.box'),R=Math.max(r.width,r.height)/2+10,cx=r.left+r.width/2,cy=r.top+r.height/2;Object.assign(ring.style,{left:(cx-R)+'px',top:(cy-R)+'px',width:2*R+'px',height:2*R+'px'});let fh=100;try{fh=window.wyFigSize?window.wyFigSize(1).h:100}catch(e){}box.style.top=(cy+R+fh+14)+'px';
   try{window.wySfx&&window.wySfx('pop')}catch(e){}
   ov.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation()},true);
   ov.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();try{window.wySfx&&window.wySfx('tap')}catch(_){}ov.remove()},true);return true}catch(e){return false}};
  window.wyTutReplay=()=>{if(!document.getElementById('wyTut'))show()};if(done)return;
  const iv=setInterval(()=>{if(shown){clearInterval(iv);return}if(busy()){k0=0;return}if(!k0)k0=performance.now();if(performance.now()-k0>2500){clearInterval(iv);show()}},400)})();
 /* v553 陳老闆：已經在Castle島上，「回Castle」按鈕就藏起來；在其他島、橋上、館內才出現 */
 setInterval(()=>{try{const h=$('home');const G=window.__wyGame;if(!h||!G)return;const A=G.actor&&G.actor();const inside=G.inside&&G.inside();const onC=!inside&&A&&Math.hypot(A.position.x,A.position.z-3.5)<24;h.style.visibility=onC?'hidden':''}catch(e){}},300);
})();

/* 12-15 13:2x 陳老闆核定：Auto存檔提示（照動森新版／薩爾達做法）
   1. 每次拿到章、扭蛋、存相簿：右上角閃小金勾「Saved」1.5 秒（不擋畫面）
   2. 夢奇奇講兩句：第一次拿到東西講一次，之後一天最多一次（當天第一次拿到東西時） */
(()=>{try{
 const KEYS={'wy-isles6':1,'wyGacha':1,'wy507Album':1,'wyAlbum2':1,'wyShareStamp':1};
 const css=document.createElement('style');css.textContent=`#wySaved{position:fixed;z-index:2147482000;right:calc(84px + env(safe-area-inset-right,0px));top:calc(22px + env(safe-area-inset-top,0px));display:flex;align-items:center;gap:6px;padding:5px 12px 5px 6px;border-radius:99px;background:#FFF6E2;border:1.5px solid #D9B56A;color:#1A2B4C;font:800 12px/18px WYRound,'PingFang TC','Noto Sans TC',system-ui;letter-spacing:1px;box-shadow:0 3px 8px rgba(0,0,0,.2);opacity:0;transform:translateY(-6px);transition:opacity .25s,transform .25s;pointer-events:none}
#wySaved.on{opacity:1!important;transform:none!important}#wySaved i{width:18px;height:18px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#FFF1C0,#E9C46A 60%,#B8862E);box-shadow:0 0 0 1.5px #8C6420;display:flex;align-items:center;justify-content:center}#wySaved i:after{content:"";width:7px;height:4px;border:solid #1A2B4C;border-width:0 0 2.2px 2.2px;transform:translateY(-1px) rotate(-45deg)}`;document.head.appendChild(css);
 let el=null,tm=0;const flash=()=>{if(!el){el=document.createElement('div');el.id='wySaved';el.innerHTML='<i></i>Saved';document.body.appendChild(el)}void el.offsetWidth;setTimeout(()=>el.classList.add('on'),30);clearTimeout(tm);tm=setTimeout(()=>el.classList.remove('on'),1500)};
 const day=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
 const say=()=>{let last=null;try{last=localStorage.getItem('wySaveTipDay')}catch(e){}if(last===day())return;try{orig.call(localStorage,'wySaveTipDay',day())}catch(e){}setTimeout(()=>{try{window.wyCornerSay&&window.wyCornerSay(1,(()=>{try{return false/* 12-16 英文版雲端與 LINE 保存隱藏，只講第一句 */}catch(e){return false}})()?'<span style="white-space:nowrap">Collection auto-saved!</span><span style="white-space:nowrap">Tap “Save with LINE” in My Collection</span><span style="white-space:nowrap"> to keep it on any phone.</span>':'<span style="white-space:nowrap">Collection auto-saved!</span>',7500)/* 12-16 陳老闆統一用 A：講清楚按哪裡；雲端沒開時不提 LINE */}catch(e){}},1800)};
 const orig=Storage.prototype.setItem;/* 原生寫入（給 say 記日期用） */let mine=null;
 const wrap=()=>{const under=Storage.prototype.setItem;if(under===mine)return;mine=function(k,v){let grew=false;if(this===window.localStorage&&KEYS[k]){try{const o=this.getItem(k);grew=String(v).length>(o?o.length:0)}catch(e){}}under.call(this,k,v);if(grew){try{const cr=document.getElementById('creator');if(cr&&cr.offsetWidth>0){if(!window.__wySaveTipWait){window.__wySaveTipWait=setInterval(()=>{try{const g=window.__wyGame;if(cr.offsetWidth>0||!g||!g.inside||!g.inside())return;clearInterval(window.__wySaveTipWait);flash();say()}catch(e){}},2000)}return}/* 12-16 陳老闆：新訪客選角畫面建空白紀錄不算新收藏，不跳「Saved／收藏都Auto存好」 */flash();say()}catch(e){}}};Storage.prototype.setItem=mine};
 wrap();setInterval(wrap,2000);/* 別的程式（wy-stats）晚一點也包一層，被蓋掉就再包回最外層 */
}catch(e){console.error('saved tip',e)}})();
/* 12-16 中英文切換：點另一個語言 → 記住（cookie 兩版共用）→ 換頁 */
document.addEventListener('click',function(ev){var t=ev.target&&ev.target.closest&&ev.target.closest('.wyLangSw [data-lang]');if(!t||t.classList.contains('on'))return;var L=t.getAttribute('data-lang');ev.stopPropagation();var doGo=function(){try{document.cookie='wyLang='+L+';path=/;max-age=31536000'}catch(e){}try{sessionStorage.removeItem('wyEnterGuard')}catch(e){}/* 12-20：主動換語言不是進館閃退，不要被「進館 20 秒內重新載入＝閃退」判斷放回島上 */location.href=(L==='en'?'en.html':'index.html')+location.search};/* 12-17 09:2x 陳老闆：切換語言前先跳提醒（會重新載入、回到原地），以免遊客莫名其妙 */try{document.querySelector('.guMenu')&&document.querySelector('.guMenu').classList.remove('on')}catch(e){}if(window.wyAskBox)window.wyAskBox(0,'<b style="display:block;margin-bottom:6px">Switch language? Attorney Lin is a U.S. lawyer too. No problem!</b>The page will reload.<br>Attorney Lin remembers where you were.',function(){},doGo,{stay:'Leave it to Attorney Lin',bye:'Not now',bgNone:1})/* 12-17 10:2x 陳老闆定案文案 */;else doGo()},true);
