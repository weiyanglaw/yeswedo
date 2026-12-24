// v542 左上 Logo 選單（陳老闆 12-03 22:54 定稿）：點左上名牌旁的 Logo 圓章，下面展開Lawlander ID／Score Card／Wei & Yang Gazette／New Year Card
// 新卡片（Score Card、日報、賀卡）拿到時，小光點飛進 Logo＋紅點；Lawlander ID核發的飛入動畫在 wy-idcard.en.js
(function(){
 const st=document.createElement('style');st.textContent=`
 .guBadge .guEm{pointer-events:auto!important;cursor:pointer;box-shadow:0 0 0 3px #D9B56A,0 0 0 6px #FFE59Acc,0 5px 0 3px var(--d),0 9px 14px #0004!important}
 .guBadge .guEm.wyBump{animation:wyLmBump .5s cubic-bezier(.3,1.6,.5,1)}
 @keyframes wyLmBump{0%{transform:scale(1)}40%{transform:scale(1.25)}100%{transform:scale(1)}}
 body.wyLmDot .guBadge .guEm::before{content:'';position:absolute;right:-2px;top:-2px;width:14px;height:14px;border-radius:50%;background:#E0393E;border:2.5px solid #fff;box-shadow:0 1px 4px #0006;box-sizing:border-box;z-index:3}
 #wyLmMenu{position:fixed;z-index:9990;width:212px;padding:10px;border-radius:22px;background:#FFF8EA;border:4px solid #E2B847;box-shadow:0 0 0 3px #fff,0 10px 24px #0005;font-family:WYRound,"Noto Sans TC",sans-serif;transform-origin:22px -10px;animation:wyLmIn .22s cubic-bezier(.3,1.4,.5,1)}
 @keyframes wyLmIn{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}
 #wyLmMenu:before{content:'';position:absolute;left:18px;top:-15px;border:10px solid transparent;border-bottom:12px solid #E2B847}
 #wyLmMenu button{display:flex;align-items:center;gap:10px;width:100%;margin:4px 0;padding:11px 12px;border-radius:14px;font:900 16.5px WYRound,"Noto Sans TC",sans-serif;color:#6B3E12;background:#FFFDF6;border:1.5px solid #F0DDB0;cursor:pointer;text-align:left}
 #wyLmMenu button:first-of-type{background:linear-gradient(#FFE59A,#E8B64A);border-color:#E8B64A;box-shadow:0 2px 0 #B88A3E}
 #wyLmMenu button:active{transform:translateY(2px)}
 #wyLmFly{position:fixed;z-index:9991;width:14px;height:14px;border-radius:50%;background:#FFD24A;border:2px solid #fff;box-shadow:0 0 14px #E0A020;pointer-events:none}`;
 document.head.appendChild(st);
 const SUN='<svg width="22" height="22" viewBox="-14 -14 28 28" style="flex:none">'+[0,45,90,135,180,225,270,315].map(a=>'<path d="M0 -8 Q2 -11 0 -13 Q-2 -11 0 -8Z" fill="#FFB53A" transform="rotate('+a+')"/>').join('')+'<circle r="6.5" fill="#FFC94A" stroke="#D88A1A"/></svg>';
 const J=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||d)}catch(e){return JSON.parse(d)}};
 const em=()=>document.querySelector('.guBadge .guEm');
 try{if(localStorage.getItem('wyLmDot'))document.body.classList.add('wyLmDot')}catch(e){}
 const close=()=>{const m=document.getElementById('wyLmMenu');if(m)m.remove()};
 function items(){const L=[['idcard','Lawlander ID'],['collection','My Collection']];/* 12:3x 陳老闆核准：2F 玻璃罩擺飾拿掉，My Collection入口放在左上 Logo 選單Lawlander ID下面（同一種按鈕） */if(J('wyMgResult','null'))L.push(['magic','Score Card']);if(J('wyNewsDone','[]').length)L.push(['news','Wei & Yang Gazette']);if(String(window.wyFest||'').split(',').includes('cny'))L.push(['cny','New Year Card']);return L}
 function go(k){close();try{window.wySfx&&window.wySfx('tap')}catch(e){}
  if(k==='idcard')window.wyIdCard&&window.wyIdCard.open();
  else if(k==='collection'){try{window.wyOpenDome?window.wyOpenDome():window.wyGachaOpen&&window.wyGachaOpen('collection')}catch(e){}}/* 同主選單「My Collection」 */
  else if(k==='magic')import('./wy-mg-card.en.js?v=944e').then(m=>m.openResultCard(J('wyMgResult','null'))).catch(e=>console.error(e));
  else if(k==='news'&&window.wyNews){const nd=J('wyNewsDone','[]');window.wyNews.openNews(nd[nd.length-1],nd.length)}
  else if(k==='cny'&&window.wyNews)window.wyNews.openCny()}
 function open(force){if(document.getElementById('wyLmMenu')){close();return}
  /* 一次一件事：在玩時先問要不要離開；換場景時等到了再開 */
  try{if(!force&&window.wyOneBusy&&window.wyOneBusy('Menu',()=>open(true)))return}catch(e){}
  const e=em();if(!e)return;const r=e.getBoundingClientRect();const m=document.createElement('div');m.id='wyLmMenu';m.style.left=(r.left-2)+'px';m.style.top=(r.bottom+14)+'px';
  m.innerHTML=items().map(([k,l])=>'<button type="button" data-k="'+k+'">'+SUN+l+'</button>').join('');document.body.appendChild(m);
  m.addEventListener('click',ev=>{const b=ev.target.closest('button');if(b)go(b.dataset.k)});
  document.body.classList.remove('wyLmDot');try{localStorage.removeItem('wyLmDot')}catch(err){}
  try{window.wySfx&&window.wySfx('tap')}catch(err){}}
 document.addEventListener('click',ev=>{const t=ev.target;if(t.closest&&t.closest('.guBadge .guEm')){ev.stopPropagation();open();return}if(t.closest&&!t.closest('#wyLmMenu'))close()},true);
 /* 新卡片飛進 Logo＋紅點 */
 window.wyLogoNotify=function(){const e=em();try{localStorage.setItem('wyLmDot','1')}catch(err){}
  if(!e||!e.getBoundingClientRect().width){document.body.classList.add('wyLmDot');return}
  const r=e.getBoundingClientRect(),x0=innerWidth/2,y0=innerHeight/2,x1=r.left+r.width/2,y1=r.top+r.height/2;const d=document.createElement('i');d.id='wyLmFly';document.body.appendChild(d);const t0=performance.now();
  const step=()=>{const k=Math.min(1,(performance.now()-t0)/700),e2=1-Math.pow(1-k,3),cx=x1+40,cy=y0-80,u=1-e2;d.style.left=(u*u*x0+2*u*e2*cx+e2*e2*x1-7)+'px';d.style.top=(u*u*y0+2*u*e2*cy+e2*e2*y1-7)+'px';if(k<1)requestAnimationFrame(step);else{d.remove();document.body.classList.add('wyLmDot');e.classList.remove('wyBump');void e.offsetWidth;e.classList.add('wyBump')}};requestAnimationFrame(step)};
})();
