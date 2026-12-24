// v530 跨年煙火（陳老闆 11-28 定稿）：台北場＝台北 12/31 午夜；紐約場＝紐約午夜（台北 1/1 13:00）
// 12-24 改：1/1～1/3 可重播（右上「跨年煙火」鈕）；正在網站上的人到點自動全螢幕播放，晚進來的人從當下秒數接著看，放完自動關
(function(){
 /* 12-24 陳老闆：煙火與按鈕只在「人在島上外面、沒在玩任何東西、沒開任何視窗」時出現——城堡 1～3 樓、四館館內、知識島關卡、扭蛋、相機、對話、任何信紙視窗都不會蓋上去 */
 const wyFree=()=>{try{/* 12-24 陳老闆（看完台北場按 × 後，畫面變成全島空拍、過一下人物才回來）：開場還沒跑完（律師函、法顧證書、開場影片、鏡頭降落）、載入畫面、重新進站的開場影片都還在時，不能播 */if(window.wyOpeningOn||window.__wyLetterCover||document.body.classList.contains('wy-opening')||document.getElementById('wyOp')||document.getElementById('guSplash')||document.getElementById('wyRj'))return false;if(window.__wyIsleFree&&!window.__wyIsleFree())return false;if(window.wyIsPlaying&&window.wyIsPlaying())return false;return true}catch(e){return false}};
 const SH=[{k:'tp',src:'wy-fw-taipei.mp4',zero:11,len:60,at:y=>Date.UTC(y,11,31,16,0,0)},{k:'ny',src:'wy-fw-ny.mp4',zero:14,len:62,at:y=>Date.UTC(y+1,0,1,5,0,0)}];
 const soundOn=()=>{try{return localStorage.getItem('wy-sound')!=='off'&&localStorage.getItem('wy-sound')!=='0'}catch(e){return true}};
 let on=false;
 const done=new Set();/* 12-24 修：按 × 關掉後，同一場不會一秒後又自己跳出來 */
 /* 12-24 陳老闆（直接播台北場沒有聲音）：手機瀏覽器規定「有聲音的影片」只能在訪客點畫面的那一下開始播；午夜煙火是時間到自己播，沒人點 → 被強制靜音。
    做法：訪客進島後第一次點畫面時，先讓煙火要用的那個影片框，用一段無聲的極短音「播一下就停」，取得出聲許可；時間到就用同一個框播煙火，就有聲音。
    （無聲、音量 0、不放進畫面，背景音樂不會被打斷；開場期間不做） */
 const PV=document.createElement('video');PV.playsInline=true;PV.setAttribute('playsinline','');PV.preload='auto';let pvOk=false,pvTry=false;
 const SIL='data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';
 const unlock=()=>{if(pvOk||pvTry||on)return;if(document.getElementById('wyOp')||!document.body.classList.contains('gu-play'))return;pvTry=true;try{PV.muted=false;PV.volume=0;PV.src=SIL;const p=PV.play();pvOk=true;/* 手機是在「點的那一下呼叫播放」時給許可，不用等播完 */const stop=()=>{try{PV.pause();PV.removeAttribute('src');PV.load()}catch(e){}PV.volume=1};setTimeout(()=>{if(PV.src===SIL||PV.currentSrc===SIL)stop()},300);if(p&&p.catch)p.catch(e=>{if(String(e&&e.name)==='NotAllowedError'){pvOk=false;pvTry=false}PV.volume=1})}catch(e){pvOk=false;pvTry=false;PV.volume=1}};
 window.__wyFwSnd=()=>pvOk; addEventListener('pointerdown',unlock,true);addEventListener('touchend',unlock,true);
 function play(s,off,again,id){if(on)return;if(id){if(done.has(id))return;done.add(id)}on=true;
  const ov=document.createElement('div');ov.id='wyFw';ov.style.cssText='position:fixed;inset:0;z-index:2147483600;background:#000;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .6s';
  const v=pvOk?PV:document.createElement('video');v.removeAttribute('style');v.volume=1;v.src=s.src+'?v=943';v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.style.cssText='width:100%;height:100%;object-fit:contain';
  const x=document.createElement('button');x.type='button';x.setAttribute('aria-label','關閉');x.textContent='×';x.style.cssText='position:absolute;top:calc(12px + env(safe-area-inset-top,0px));right:12px;width:40px;height:40px;border-radius:50%;border:2px solid #E6C27A;background:rgba(26,39,80,.75);color:#FFE7B0;font-size:24px;line-height:1';
  ov.append(v,x);document.body.appendChild(ov);/* 12-24 陳老闆（切過去不能空白、停住）：影片在背後準備好第一格才淡入，島照常動；準備不到 6 秒也照樣淡入 */ov.style.pointerEvents='none';let shown=false;const show=()=>{if(shown)return;shown=true;ov.style.pointerEvents='';window.__wyPause3D=true;requestAnimationFrame(()=>ov.style.opacity='1')};const sw=setTimeout(show,6000);const t0=performance.now();v.addEventListener('playing',()=>{clearTimeout(sw);/* 晚進來的人：影片真的開始播那一刻，再跟真實時間對一次 */if(off>0.5){const want=off+(performance.now()-t0)/1000;if(Math.abs(v.currentTime-want)>.8&&want<v.duration-1)try{v.currentTime=want}catch(e){}}show()},{once:true});/* 12-24 陳老闆（看煙火不能累格）：煙火蓋滿整個畫面時，後面的島先停畫，手機力氣全給影片；關掉前先恢復，島淡入時已經在動 */const p3=window.__wyPause3D;
  let closing=false;const close=()=>{if(closing)return;closing=true;clearTimeout(sw);/* 12-24 切回島上要順：①影片先淡成黑 ②放掉影片 ③島恢復畫、等島畫好兩格 ④黑幕再淡出，島一出現就是完整、會動的 */v.style.transition='opacity .25s';v.style.opacity='0';setTimeout(()=>{try{v.pause();v.removeAttribute('src');v.load()}catch(e){}window.__wyPause3D=p3;requestAnimationFrame(()=>requestAnimationFrame(()=>{ov.style.opacity='0';setTimeout(()=>{ov.remove();on=false},650)}))},260)};
  x.onclick=close;v.onended=close;ov.addEventListener('pointerdown',()=>{if(v.muted&&soundOn()){v.muted=false;v.play().catch(()=>{})}});/* 萬一還是被靜音：點一下畫面就有聲音 */
  v.addEventListener('loadedmetadata',()=>{if(off>0.5)try{v.currentTime=Math.min(off,v.duration-1)}catch(e){}},{once:true});
  v.muted=!soundOn();v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})});
 }
 function tick(){if(on)return;const now=Date.now(),y=new Date(now+8*3600e3).getUTCFullYear();
  for(const yy of [y-1,y])for(const s of SH){const st=s.at(yy)-s.zero*1000,el=(now-st)/1000;if(el>=0&&el<s.len-3){/* 12-24：正在知識島關卡、館內、小遊戲或開著視窗時先不蓋上去，回到戶外島上再從當下秒數接著看，記憶體不會疊在一起 */if(!wyFree())return;if(done.has(s.k+yy))continue;play(s,el,false,s.k+yy);return}}}
 try{const q=new URLSearchParams(location.search).get('fwtest');if(q){const s=SH.find(z=>z.k===q);if(s){const w=setInterval(()=>{if(on||!wyFree()||!document.body.classList.contains('gu-play')||document.getElementById('wyOp'))return;clearInterval(w);setTimeout(()=>play(s,0),2000)},500)}/* 測試用：等進島後才播（跟真的午夜一樣） */}}catch(e){}
 setInterval(tick,1000);
 /* 12-24 陳老闆：跨年限定「再看一次煙火」——只在跨年後幾天出現在右上角（聲音鈕正下方），只在戶外島上能按；
    兩場都播過才讓訪客選台北場／紐約場；一次只放一支、放完完整清掉。DAYS＝顯示天數（到 1/(1+DAYS-1) 晚上 12 點，台北時間） */
 if(!/^en/i.test(document.documentElement.lang||'')){/* 12-24：英文版也載這支檔案；跨年煙火按鈕、提醒、選場次視窗的字是中文，英文版先不出現，等英文版同步 */
 const DAYS=3;
 function aired(){const now=Date.now(),y=new Date(now+8*3600e3).getUTCFullYear();const out=[];
  for(const s of SH){for(const yy of [y-1,y]){const st=s.at(yy)-s.zero*1000,endShow=st+s.len*1000,until=Date.UTC(yy+1,0,DAYS,16,0,0);if(now>=endShow&&now<until){out.push(s);break}}}return out}
 let force=false;try{force=new URLSearchParams(location.search).get('fwreplay')==='1'}catch(e){}
 const rb=document.createElement('button');rb.type='button';rb.id='wyFwAgain';rb.setAttribute('aria-label','再看一次煙火');
 rb.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#FFE7B0" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="10" r="1.6" fill="#FFE7B0" stroke="none"/><path d="M12 6.2V3.5M12 13.8v2.7M8.2 10H5.5M15.8 10h2.7M9.3 7.3 7.4 5.4M14.7 12.7l1.9 1.9M14.7 7.3l1.9-1.9M9.3 12.7l-1.9 1.9"/><path d="M12 16.5v4" stroke-dasharray="1.2 1.6"/></svg><span>跨年煙火</span>';
 const css=document.createElement('style');css.textContent='#wyFwAgain{position:fixed;z-index:60;top:calc(176px + env(safe-area-inset-top,0px));right:calc(17px + env(safe-area-inset-right,0px));width:46px;height:46px;border-radius:50%;border:2.5px solid #D9B56A;background:#1A2B4C;display:none;place-items:center;box-shadow:0 3px 0 #0E1A31,0 5px 12px #0005;padding:0;-webkit-tap-highlight-color:transparent;cursor:pointer;animation:wyFwGlow 2.4s ease-in-out infinite}#wyFwAgain svg{width:25px;height:25px}#wyFwAgain:active{transform:translateY(3px);box-shadow:0 1px 0 #0E1A31}#wyFwAgain span{position:absolute;top:52px;left:50%;transform:translateX(-50%);white-space:nowrap;font:700 11px/1.5 WYRound,system-ui,sans-serif;color:#1A2B4C;background:#fff;border:2px solid #E5D3A8;border-radius:10px;padding:0 6px;box-shadow:0 2px 0 #D9B56A}@keyframes wyFwGlow{0%,100%{box-shadow:0 3px 0 #0E1A31,0 5px 12px #0005}50%{box-shadow:0 3px 0 #0E1A31,0 0 14px #FFD77A}}'+
 '#wyFwPick{position:fixed;inset:0;z-index:2147483500;background:#0E1A3166;display:flex;align-items:center;justify-content:center}#wyFwPick .c{width:min(280px,82vw);padding:16px 14px 14px;border-radius:20px;background:#FFFBF2;box-shadow:0 0 0 3px #D9B56A,0 6px 0 3px #B88A3E,0 16px 28px #0006;text-align:center;font-family:WYRound,system-ui,sans-serif}#wyFwPick h3{margin:0 0 4px;font-size:18px;color:#1A2B4C}#wyFwPick p{margin:0 0 12px;font-size:12px;color:#6B7280}#wyFwPick button{display:block;width:100%;margin:8px 0 0;padding:12px;border-radius:14px;border:2.5px solid #D9B56A;background:#1A2B4C;color:#FFE7B0;font:700 16px/1.2 WYRound,system-ui,sans-serif;box-shadow:0 3px 0 #0E1A31}#wyFwPick button.x{background:#fff;color:#1A2B4C;border-color:#E5D3A8;box-shadow:none;font-size:14px;padding:9px}';
 document.head.appendChild(css);document.body.appendChild(rb);
 function canShow(){if(on||document.getElementById('wyFwPick'))return false;{const tt=document.getElementById('wyTut');if(tt&&!tt.dataset.one)return false}/* 新手教學進行中先不出現 */const tr=document.querySelector('.guTR');if(!document.body.classList.contains('gu-out')||!tr||getComputedStyle(tr).display==='none'||+getComputedStyle(tr).opacity<.5)return false;if(!wyFree())return false;return force||aired().length>0}
 /* 12-24 陳老闆（不能蓋到任何東西）：右上那一排有選單、介紹、玩法，有時會多有時會少 → 每次量那一排最下面的東西（含底下的名牌），按鈕放在它下面 14px */
 let topY=-1;function place(){if(document.getElementById('wyTut'))return;/* 提示開著時按鈕不移位（玩法鈕這時會暫時藏起來） */let y=0;for(const s of ['.guTR','#interact','#wyGuideFab']){const e=document.querySelector(s);if(!e)continue;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<.3)continue;const r=e.getBoundingClientRect();if(r.width<8||r.left<innerWidth*.6)continue;if(r.top>y)y=r.top}y=Math.round(y+76);/* 跟介紹→玩法同一個間距（76px），對齊同一排 */if(y!==topY){topY=y;rb.style.top=y+'px';}}
 function sync(){const ok=canShow();if(ok)place();rb.style.display=ok?'grid':'none'}
 setInterval(sync,800);
 const NAME={tp:'台北場',ny:'紐約場'};
 rb.onclick=e=>{e.stopPropagation();try{window.wySfx&&window.wySfx('tap')}catch(_){}const list=force?SH:aired();if(!list.length)return;
  if(list.length===1){rb.style.display='none';play(list[0],0,true);return}
  /* 12-24 陳老闆：用全站固定的信紙視窗（花邊、郵票、叉叉右上），不另外設計 */
  const pk=document.createElement('div');pk.id='wyFwPick';pk.style.cssText='position:fixed;inset:0;z-index:2147482000;background:rgba(14,22,48,.55);display:flex;align-items:center;justify-content:center;padding:14px';
  const B='display:block;width:100%;min-height:50px;margin-top:12px;border-radius:999px;font:900 17px WYRound,-apple-system,sans-serif;cursor:pointer;';
  pk.innerHTML='<div style="position:relative;width:min(360px,92vw);padding:4px 14px 6px;text-align:center"><button type="button" data-k="x" aria-label="關閉">×</button><h3 style="margin:0">想看哪一場跨年煙火？</h3><p style="margin:8px 0 2px;font:800 16px/1.6 WYRound,sans-serif;color:#4A3420">跨年限定，只到 1/'+DAYS+'</p>'+list.map(s=>'<button type="button" data-k="'+s.k+'" style="'+B+'background:#1A2C66;color:#fff">'+NAME[s.k]+'</button>').join('')+'</div>';
  pk.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b&&ev.target!==pk)return;const k=b?b.dataset.k:'x';pk.remove();try{window.wySfx&&window.wySfx('tap')}catch(_){}if(k==='x')return;const s=SH.find(z=>z.k===k);if(s){rb.style.display='none';play(s,0,true)}});
  document.body.appendChild(pk);try{window.wyLetterDress&&window.wyLetterDress(pk)}catch(_){}};
 /* 12-24 陳老闆：1/1～1/3 進島提醒一次——小對話框貼在按鈕左邊、箭頭指向按鈕，5 秒自己消失；跟日報、賀卡共用「每次造訪最多一個提醒」 */
 const TIP='想看跨年煙火嗎？<br>限時重播到 1/'+DAYS+'，<br>點右上角就能看！';/* 照新手提示同一款（金圈圈住按鈕、夢奇奇飼養者講話、點一下關） */
 let tipDone=false,calm=0;
 setInterval(()=>{if(tipDone||rb.style.display!=='grid')return;let used=false;try{used=!force&&!!sessionStorage.getItem('wyPrompt')}catch(e){}if(used){tipDone=true;return}
  let tutOk=true;try{tutOk=localStorage.getItem('wyTut')==='1'}catch(e){}if(!tutOk||document.querySelector('#wyFB.talk,#wyTut,#wyPrompt,#wyFwPick')){calm=0;return}if(++calm<3)return;/* 第一次來的人先跑完教學；島上安靜 4.5 秒才出來，不跟任何對話框疊在一起 */
  tipDone=true;try{if(!force)sessionStorage.setItem('wyPrompt','1')}catch(e){}
  try{window.wyTutOne&&window.wyTutOne('#wyFwAgain',TIP,'點一下關閉')}catch(e){}},1500);
 }
 window.wyFwReplay=k=>{const s=SH.find(z=>z.k===k);if(s&&!on)play(s,0,true)};
})();
