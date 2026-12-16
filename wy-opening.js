// v492 開場：白雲 → 有法度律師函 → 訪客蓋事務所印章 → 雲散開、群島出現 → 鏡頭落到人物背後
export function setupOpening(T, c){
 /* 12-16 陳老闆：律師函蓋章後停 4～5 秒才開始播影片 → 根因：iPhone 不會預先下載影片，要等蓋章那一下才開始緩衝。改為選角時第一次點畫面就建好影片、開始緩衝（靜音試播立刻暫停），蓋章時已經緩衝好 */
 try{if(!window.__wyOpVid){const pv=document.createElement('video');pv.setAttribute('playsinline','');pv.setAttribute('webkit-playsinline','');pv.preload='auto';pv.muted=true;pv.src='wy-opening.mp4?v=892';window.__wyOpVid=pv;const warm=()=>{removeEventListener('pointerdown',warm,true);try{pv.load();const q=pv.play();if(q&&q.then)q.then(()=>{if(!window.__wyVidGo){pv.pause();pv.currentTime=0}}).catch(()=>{})}catch(e){}};addEventListener('pointerdown',warm,true)}}catch(e){}
 const F='WYRound,Huninn,"PingFang TC","Noto Sans TC",sans-serif',S='WYMing,"Noto Serif TC","Songti TC",serif';
 const st=document.createElement('style');st.textContent=`
 body.wy-opening #joy,body.wy-opening #interact,body.wy-opening #home,body.wy-opening .gu,body.wy-opening #wyWalkUI,body.wy-opening #where,body.wy-opening #wyGestures,body.wy-opening #wyWX,body.wy-opening #wyWxChip,body.wy-opening #wyWXr,body.wy-opening a[href*="guide.html"]{visibility:hidden!important}
 #wyOp{position:fixed;inset:0;z-index:2147482000;font-family:${F};color:#1A2B4C;overflow:hidden;-webkit-tap-highlight-color:transparent}
 #wyOp .sky{position:absolute;inset:0;background:linear-gradient(180deg,#BFE3FF,#EAF6FF 60%,#FFF4E6);transition:opacity 1.2s}
 #wyOp .cl{position:absolute;border-radius:50%;background:radial-gradient(closest-side,#fff 60%,#ffffffd8 76%,#fff0);transition:transform 1.5s cubic-bezier(.5,0,.3,1),opacity 1.5s}
 #wyOp .letter{position:absolute;left:50%;top:50%;width:min(370px,92vw);box-sizing:border-box;transform:translate(-50%,-50%);background:#FFF8EC;border-radius:18px;padding:16px 15px 14px;box-shadow:0 0 0 3px #D9B56A,0 0 0 7px #ffffffaa,0 18px 40px #1A2B4C55;animation:wyOpIn .8s cubic-bezier(.3,1.5,.5,1) .5s both;transition:transform .9s cubic-bezier(.6,0,.3,1),opacity .9s}
 @keyframes wyOpIn{0%{transform:translate(-50%,-160%) rotate(-8deg);opacity:0}100%{transform:translate(-50%,-50%);opacity:1}}
 #wyOp .letter.shk{animation:wyOpShk .35s}
 @keyframes wyOpShk{0%,100%{transform:translate(-50%,-50%)}25%{transform:translate(calc(-50% - 4px),calc(-50% + 3px)) rotate(-.6deg)}50%{transform:translate(calc(-50% + 4px),calc(-50% - 2px)) rotate(.5deg)}}
 #wyOp .letter.away{transform:translate(40vw,-62vh) scale(.08) rotate(20deg);opacity:0}
 #wyOp .fun{position:absolute;top:11px;right:11px;background:#F26D8E;color:#fff;font-size:11px;padding:2px 9px;border-radius:999px;letter-spacing:2px}
 #wyOp .hd{display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px;border-bottom:2px solid #D9B56A;padding-bottom:9px;margin-bottom:9px}
 #wyOp .hd img{width:92px;height:92px;margin:-12px 0 -10px;filter:drop-shadow(0 2px 4px #8A622433)}#wyOp .hd b{display:block;font-family:${S};font-size:27px;letter-spacing:5px;color:#1A2B4C;margin-top:2px}#wyOp .hd small{display:block;font-size:13.5px;color:#8A6224;letter-spacing:3px;font-weight:700}
 #wyOp .hd small.hd2{margin-top:3px;font-size:12.5px;line-height:1.5;letter-spacing:.5px;color:#6B5A3E;font-weight:500}
 #wyOp .promo{margin-top:10px;padding:8px 8px;border-radius:10px;background:#1A2B4C;color:#FFE7B0;text-align:center;font-size:17px;letter-spacing:1px;letter-spacing:.5px;line-height:1.5}#wyOp .promo b{color:#fff;font-weight:800}
 #wyOp .row{font-size:15px;line-height:1.75}#wyOp .row.sub{font-size:15px;font-weight:700;color:#3B2A14}#wyOp ol.cn{list-style:none;padding-left:0;margin:6px 0 0;font-size:14.5px;line-height:1.7}#wyOp ol.cn li{display:flex;gap:2px}#wyOp ol.cn .cl2{font-style:normal}#wyOp ol.cn .cl2>i{font-style:normal;display:inline-block}#wyOp .row,#wyOp ol.cn li>span+*{text-wrap:pretty}#wyOp ol.cn li span{flex:none;color:#8A6224}#wyOp .sig .fm{display:block;font-size:16px;color:#1A2B4C;letter-spacing:2px;white-space:nowrap;margin-bottom:3px}#wyOp .sig .tt{font-size:11.5px;color:#8A6224}#wyOp .sig .nm{font-size:15px;color:#1A2B4C;letter-spacing:2px}#wyOp .sig .cr{font-size:11.5px;color:#6B5A3E;white-space:normal}#wyOp .k{display:inline-block;min-width:4.2em;color:#8A6224}#wyOp .who{color:#C8342B;font-size:17px;font-weight:700}
 #wyOp ol{margin:2px 0 0;padding-left:1.5em;font-size:13px;line-height:1.65}
 #wyOp ol li,#wyOp .row{word-break:normal;overflow-wrap:anywhere;line-break:strict;text-wrap:pretty}
 #wyOp .sig{position:relative;display:flex;align-items:flex-end;margin-top:8px;min-height:84px}
 #wyOp .sig>div:first-child{flex:1;min-width:0;padding-right:76px}#wyOp .sig .cr{line-height:1.4}#wyOp .sig .cr i{font-style:normal;display:inline-block;white-space:nowrap}#wyOp .sig .lin{display:flex;align-items:center;gap:6px;font-size:13px;line-height:1.45}#wyOp .sig .lin img{width:48px;height:48px}#wyOp .sig .date{font-size:12px;color:#6B5A3E;margin-top:2px}
 #wyOp .slot{position:absolute;right:-4px;bottom:0;width:74px;height:74px;border:2px dashed #C8342B66;border-radius:50%;display:grid;place-items:center;color:#C8342B99;font-size:11px}
 #wyOp .seal{position:absolute;right:-4px;bottom:0;width:74px;height:74px;border-radius:50%;color:#C8342B;display:block;background:center/100% 100% no-repeat;opacity:0;transform:scale(3) rotate(-24deg)}
 #wyOp .seal.down{animation:wyOpStamp .42s cubic-bezier(.5,0,.75,0) forwards}
 @keyframes wyOpStamp{0%{opacity:0;transform:scale(3) rotate(-24deg)}70%{opacity:1;transform:scale(.92) rotate(-8deg)}100%{opacity:.92;transform:scale(1) rotate(-8deg)}}
 #wyOp .sign{font-family:${S};font-size:20px;color:#233a6a;display:inline-block;clip-path:inset(0 100% 0 0);transition:clip-path 1s ease-out}#wyOp .sign.on{clip-path:inset(0)}
 #wyOp .ln{display:inline-block;min-width:8.5em;border-bottom:1.5px solid #8A6224;padding:0 4px}
 #wyOp .foot{margin-top:7px;font-size:11.5px;color:#8C7B63;text-align:center}#wyOp .wait{position:absolute;left:50%;bottom:calc(9% + 10px + env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:999px;background:#1A2B4Cd9;color:#FFE7B0;font-size:14px;letter-spacing:.5px;white-space:nowrap;max-width:94vw;overflow:hidden;text-overflow:clip;opacity:0;transition:opacity .4s;z-index:4}#wyOp .wait.on{opacity:1}
 #wyOp .go{position:absolute;left:50%;bottom:calc(9% + env(safe-area-inset-bottom));transform:translateX(-50%);border:none;border-radius:999px;padding:13px 26px;font:inherit;font-size:17px;letter-spacing:2px;white-space:nowrap;background:linear-gradient(180deg,#FFE7A8,#D9A84E);color:#4A2E08;box-shadow:0 0 0 3px #fff,0 6px 0 3px #8A6224,0 12px 22px #0004;animation:wyOpBtn .5s 1.2s both;transition:opacity .4s}
 #wyOp .go.nudge{animation:wyOpNudge 1s infinite}
 @keyframes wyOpBtn{0%{opacity:0;transform:translate(-50%,20px)}100%{opacity:1;transform:translateX(-50%)}}
 @keyframes wyOpNudge{0%,100%{transform:translateX(-50%) scale(1);box-shadow:0 0 0 3px #fff,0 6px 0 3px #8A6224,0 0 0 0 #FFE7A8}50%{transform:translateX(-50%) scale(1.08);box-shadow:0 0 0 3px #fff,0 6px 0 3px #8A6224,0 0 26px 8px #FFE7A8}}
 #wyOp .point{position:absolute;left:50%;bottom:calc(9% + 62px + env(safe-area-inset-bottom));width:64px;height:64px;margin-left:-150px;opacity:0;transition:opacity .4s}
 #wyOp .point,#wyOp .point.on{display:none}/* v546 陳老闆：律師函後面露出半個人頭像（提示用），拿掉 */
 @keyframes wyOpPt{50%{transform:translate(10px,8px)}}
 #wyOp .point img{width:64px;height:64px;filter:drop-shadow(0 3px 4px #0004)}
 #wyOp .point i{position:absolute;right:-16px;bottom:2px;width:0;height:0;border:9px solid transparent;border-left:14px solid #D9A84E}
 #wyOp .sw{position:absolute;left:50%;top:calc(10px + env(safe-area-inset-top));transform:translateX(-50%);border:1.5px solid #D9B56A;background:#1A2B4Ccc;color:#FFE7B0;border-radius:999px;padding:6px 14px;font:inherit;font-size:12.5px;white-space:nowrap}
 #wyOp .vid{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#BFE3FF;opacity:0;transition:opacity .4s}#wyOp .vid.on{opacity:1}#wyOp .vskip{position:absolute;right:14px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:5;border:2px solid #E6C27A;background:#1A2B4Cd0;color:#FFE7B0;border-radius:999px;padding:7px 16px;font:inherit;font-size:14px;font-weight:800;display:none}#wyOp .vskip.on{display:block}
#wyOp .skip{position:absolute;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));border:none;background:#1A2B4C88;color:#fff;border-radius:999px;padding:6px 13px;font:inherit;font-size:12.5px}
 #wyOp .yes{position:absolute;z-index:3;left:50%;top:30%;transform:translate(-50%,-50%) scale(.2);opacity:0;pointer-events:none}
 #wyOp .yes b{display:block;padding:10px 26px;border-radius:999px;background:linear-gradient(180deg,#FFE7A8,#D9A84E);color:#4A2E08;font-size:27px;letter-spacing:3px;box-shadow:0 0 0 4px #fff,0 7px 0 4px #8A6224;white-space:nowrap}
 #wyOp .yes.go2{animation:wyOpYes 1.8s cubic-bezier(.3,1.6,.5,1) forwards}
 @keyframes wyOpYes{0%{opacity:0;transform:translate(-50%,-50%) scale(.2)}22%{opacity:1;transform:translate(-50%,-50%) scale(1.1)}32%{transform:translate(-50%,-50%) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-62%)}}
 #wyOp .heads{position:absolute;left:50%;width:min(350px,90vw);transform:translateX(-50%);height:124px;display:flex;justify-content:space-evenly;align-items:flex-end;pointer-events:none;overflow:hidden;z-index:1}
 #wyOp .letter{z-index:2}
 #wyOp .heads img{width:86px;height:86px;filter:drop-shadow(0 3px 4px #0004);transform:translateY(100px);transform-origin:50% 100%}
 #wyOp .heads img.on{animation:wyOpPeek 1.5s cubic-bezier(.3,1.4,.5,1) forwards}
 @keyframes wyOpPeek{0%{transform:translateY(100px)}28%{transform:translateY(-34px)}40%{transform:translateY(2px) scale(1.06,.94)}50%{transform:translateY(-2px)}60%{transform:translateY(-2px) rotate(-9deg)}70%{transform:translateY(-2px) rotate(9deg)}80%{transform:translateY(-2px) rotate(-5deg)}90%,100%{transform:translateY(-2px) rotate(0)}}
 #wyOp .heads.out,#wyOp .hands.out{transition:opacity .4s;opacity:0}
 #wyOp .hands{position:absolute;left:50%;width:min(350px,90vw);transform:translateX(-50%);height:20px;pointer-events:none;z-index:3}
 #wyOp .hands i{position:absolute;top:-9px;width:19px;height:17px;border-radius:50% 50% 45% 45%;border:2px solid #fff;box-shadow:0 2px 3px #0003;opacity:0;transform:translateY(-14px) scale(.4)}
 #wyOp .hands i.on{animation:wyOpHand .35s cubic-bezier(.3,1.7,.5,1) forwards}
 @keyframes wyOpHand{100%{opacity:1;transform:none}}
 #wyOp .go.gone{display:none!important}
 .wyOpCf{position:fixed;width:9px;height:14px;top:-20px;z-index:2147482100;pointer-events:none;border-radius:2px}
 #wyLetterView{position:fixed;inset:0;z-index:2147482500;background:#0b1424d9;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;font-family:${F}}
 #wyLetterView img{max-width:100%;max-height:76vh;border-radius:12px;box-shadow:0 10px 40px #000}
 #wyLetterView p{color:#fff;margin:0;font-size:14px}#wyLetterView button{border:2px solid #D9B56A;background:#1A2B4C;color:#FFE7B0;border-radius:999px;padding:9px 22px;font:inherit}`;
 document.head.appendChild(st);
 const LOGO='office-logo-1280.png';
 const kind='letter';
 const today=()=>{const d=new Date();return (d.getFullYear()-1911)+' 年 '+(d.getMonth()+1)+' 月 '+d.getDate()+' 日'};
 const esc=s=>String(s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
 const name0=()=>{const iv=document.getElementById('visitorName');if(iv&&iv.value.trim())return iv.value.trim();try{return (JSON.parse(localStorage.getItem('weiyangVisitorProfile')||'{}').name)||'法律探險家'}catch(e){return '法律探險家'}};const name=()=>{const n=name0();return window.wyCleanName?window.wyCleanName(n):n};
 const heads=()=>{let H={};try{H=window.wyGetStickers?window.wyGetStickers():(window.wyGetHeads?window.wyGetHeads():{})}catch(e){}return ['林律師','夢奇奇飼養者','哈姆太郎','薪水掌門人'].map(n=>H[n]||'')};
 let AC=null;function thud(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(localStorage.getItem('wy-sound')==='off')return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.connect(g);g.connect(AC.destination);o.type='sine';o.frequency.setValueAtTime(180,t);o.frequency.exponentialRampToValueAtTime(55,t+.25);g.gain.setValueAtTime(.7,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.start(t);o.stop(t+.32)}catch(e){}}
 const sfx=k=>{try{window.wySfx&&window.wySfx(k)}catch(e){}};
 function confetti(){const cols=['#FFD36E','#F26D8E','#7FC8F8','#B8E986','#FFFFFF','#D9A84E'];for(let i=0;i<70;i++){const d=document.createElement('div');d.className='wyOpCf';d.style.left=Math.random()*100+'vw';d.style.background=cols[i%cols.length];document.body.appendChild(d);const dx=(Math.random()-.5)*160,rot=Math.random()*720;d.animate([{transform:'translate(0,0) rotate(0)'},{transform:`translate(${dx}px,${innerHeight+60}px) rotate(${rot}deg)`}],{duration:1400+Math.random()*1200,delay:Math.random()*250,easing:'cubic-bezier(.2,.6,.4,1)'}).onfinish=()=>d.remove()}}
 // v514 有法度印：外圈直接用事務所 Logo 的麥穗與雙圓環，染成印泥紅，中間清空放「有法度」
 let RING=null;const ringP=new Promise(res=>{const im=new Image();im.onload=()=>{try{const s=480,cv=document.createElement('canvas');cv.width=cv.height=s;const g=cv.getContext('2d');const k=im.naturalWidth/2048;g.drawImage(im,439*k,333*k,1200*k,1200*k,0,0,s,s);g.globalCompositeOperation='destination-out';g.beginPath();g.arc(s/2,s/2,s*.333,0,Math.PI*2);g.fill();g.globalCompositeOperation='source-in';g.fillStyle='#C8342B';g.fillRect(0,0,s,s);RING=cv;res(cv)}catch(e){res(null)}};im.onerror=()=>res(null);im.src=LOGO});
 const paintRing=()=>ringP.then(cv=>{if(!cv||!ov)return;const s=ov.querySelector('.seal');if(s)s.style.backgroundImage='url('+cv.toDataURL()+')'});
 function letterHTML(H){const n=esc(name());const seal='<div class="seal"><svg viewBox="0 0 80 80" width="80" height="80"><text x="40" y="40.0" text-anchor="middle" fill="#C8342B" stroke="none" font-size="13" font-weight="900" textLength="37" lengthAdjust="spacingAndGlyphs" font-family="Noto Serif TC,Songti TC,serif">有法度</text><text x="40" y="48.0" text-anchor="middle" fill="#C8342B" stroke="none" font-size="5.2" font-weight="700" textLength="31" lengthAdjust="spacingAndGlyphs" font-family="Arial,sans-serif">YES, WE DO!</text></svg></div>';
  if(kind==='letter')return `<span class="fun">趣味</span><div class="hd"><img src="office-logo-512.png" alt=""><b>有法度律師函</b><small>德威陽國際法律事務所</small></div>
   <div class="row"><span class="k">受文者</span><span class="who">${n}</span> 台端</div><div class="row sub"><span class="k">主旨</span>恭喜台端正式成為有法度島民。</div>
   <ol class="cn"><li><span>一、</span><i class="cl2"><i>德威陽城堡與訴訟、醫療、家庭、</i><i>企業、知識五座主題島，</i><i>隨時歡迎探索。</i></i></li><li><span>二、</span><i class="cl2"><i>台端如玩得太開心而忘記時間，</i><i>本所概不負責。</i></i></li></ol>
   <div class="sig"><div><b class="fm">德威陽國際法律事務所</b><div class="lin">${H[0]?`<img src="${H[0]}" alt="">`:''}<div><span class="tt">主持律師</span> <b class="nm">林柏均</b><br><span class="cr"><i>台灣・美國紐約州律師</i><br><i>前上市公司法務長</i><br><i>中英日三語</i></span></div></div><div class="date">中華民國 ${today()}</div></div><div class="slot">蓋章處</div>${seal}</div><div class="promo"><b>LINE @wylaw</b></div><div class="foot">本函為網站遊戲趣味內容，不具任何法律效力</div>`;
  return ''}
 // 鏡頭路徑：雲上 → 俯衝群島 → 人物背後
 let path=null;
 function camTick(now){if(!path)return;const k=Math.max(0,Math.min(1,(now-path.t0)/path.dur));const e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
  const cam=c.camera,orb=c.orbit;cam.position.copy(path.cp.getPoint(e));orb.target.copy(path.ct.getPoint(e));cam.lookAt(orb.target);
  if(k>=1){path=null;try{orb.update()}catch(err){}c.follow();done()}else requestAnimationFrame(camTick)}
 /* v520 陳老闆：第一次起飛就要順：看律師函時（畫面被蓋住、靜止），照飛行路線先在後面偷畫幾張，材質和圖片先送進顯示晶片 */
 function prewarm(){try{const R=c.renderer,S=c.scene&&c.scene();if(!R||!S||window.__wyPrewarmed)return;window.__wyPrewarmed=1;const a=c.actor().position,V=(x,y,z)=>new T.Vector3(x,y,z);
  const cp=new T.CatmullRomCurve3([V(0,165,140),V(0,120,95),V(-6,48,62),V(a.x+14,20,a.z+30),V(a.x+6,11,a.z+19)],false,'centripetal');
  const ct=new T.CatmullRomCurve3([V(0,0,-56),V(0,0,-56),V(0,2,-30),V(a.x,2,a.z),V(a.x,a.y+1.3,a.z)],false,'centripetal');
  const cam=c.camera.clone();const ts=[0,.35,.6,.8,.92,1];let i=0;
  /* 12:0x 主線（陳老闆 11:44：第一次進站蓋章按很久蓋不下去）：原本看信時每 0.35 秒同步畫整個場景一次（共 6 次），第一次進站沒有著色器快取，每次卡住主執行緒約 0.8～1 秒，按「蓋章」要等卡完才有反應（實測長任務 820、1035 毫秒，第二次進站有快取才正常）。改成：還沒蓋章前只用不卡畫面的 compileAsync 先準備畫法（不畫），蓋章後只在影片不能播（要走 3D 起飛）時才照原本在背後畫那幾張；沒有 compileAsync 的瀏覽器蓋章前不做 */const one=()=>{if(!window.__wyLetterCover||i>=ts.length)return;if(!stamped){if(R.compileAsync&&!one.ca){one.ca=1;try{R.compileAsync(S,cam).catch(()=>{})}catch(e){}}setTimeout(one,350);return}{const vv=ov&&ov.querySelector('.vid');if(vv&&!vv.error&&vv.readyState>=2)return}/* 蓋章後正常會接開場影片（3D 暫停、影片結束時白雲蓋著再準備），不必再在慶祝動畫時偷畫；影片壞掉要走 3D 起飛才畫 */const t=ts[i++];cam.position.copy(cp.getPoint(t));cam.lookAt(ct.getPoint(t));cam.updateMatrixWorld(true);try{R.render(S,cam)}catch(e){}setTimeout(one,350)};one()}catch(e){}}
 function flyDown(){const a=c.actor().position,V=(x,y,z)=>new T.Vector3(x,y,z);
  const cp=new T.CatmullRomCurve3([V(0,165,140),V(0,120,95),V(-6,48,62),V(a.x+14,20,a.z+30),V(a.x+6,11,a.z+19)],false,'centripetal');
  const ct=new T.CatmullRomCurve3([V(0,0,-56),V(0,0,-56),V(0,2,-30),V(a.x,2,a.z),V(a.x,a.y+1.3,a.z)],false,'centripetal');
  path={cp,ct,t0:performance.now(),dur:5200};try{window.wyFieldPlay&&window.wyFieldPlay()}catch(e){}requestAnimationFrame(camTick)}
 let ov=null,stamped=false,nudgeT=0;
 function done(){window.__wyLetterCover=false;window.__wyQuietUntil=performance.now()+5000;window.wyOpeningOn=false;document.body.classList.remove('wy-opening');if(ov){ov.remove();ov=null}clearTimeout(nudgeT);try{localStorage.setItem('wy-opened','1')}catch(e){}addMenu()}
 function skip(){if(path){window.__wyQuietUntil=performance.now()+5000;path.dur=1;return}/* v516 陳老闆：按「跳過」也要進去很順：島還沒整理好時，改成直接幫您蓋章、播 YES, WE DO!，等島好了再起飛 */if(ov&&(!window.wyWorldReady||window.wyPropReady===false)){if(!stamped){const sk=ov.querySelector('.skip');if(sk)sk.style.display='none';stamp()}return}window.__wyLetterCover=false;window.__wyQuietUntil=performance.now()+5000;if(ov){ov.remove();ov=null}window.wyOpeningOn=false;document.body.classList.remove('wy-opening');const a=c.actor().position;c.camera.position.set(a.x+6,11,a.z+19);c.orbit.target.set(a.x,a.y+1.3,a.z);try{c.orbit.update()}catch(e){}c.follow();done()}
 /* v545 開場影片（12-04 定稿）：每次進站都播（約 15 秒：白天→白雲轉場→夕陽→夜晚→落地），下方【跳過】；
    播放時 3D 暫停不畫；播完或跳過，用白雲蓋上再打開接回遊戲；影片播完立刻從記憶體清掉 */
 function vidPlay(){const v=ov&&ov.querySelector('.vid');if(!v||v.error||v.readyState<2)return false;window.__wyVidGo=1;
  const a=c.actor().position;c.camera.position.set(a.x+6,11,a.z+19);c.orbit.target.set(a.x,a.y+1.3,a.z);try{c.orbit.update()}catch(e){}
  window.__wyPause3D=true;v.classList.add('on');try{v.currentTime=0}catch(e){}const p=v.play();if(p&&p.catch)p.catch(()=>{v.muted=true;v.play().catch(()=>end())});
  const sk=ov.querySelector('.vskip');sk.classList.add('on');let ended=false;
  const end=()=>{if(ended||!ov)return;ended=true;sk.classList.remove('on');window.__wyQuietUntil=performance.now()+5000;
   const C=[...ov.querySelectorAll('.cl')];C.forEach(el=>{el.style.transition='transform .7s cubic-bezier(.3,0,.3,1),opacity .5s';el.style.transform='none';el.style.opacity='1'});
   setTimeout(()=>{if(!ov)return;try{v.pause();v.removeAttribute('src');v.load()}catch(e){}v.remove();window.__wyPause3D=false;/* v554 白雲還蓋著時，把影子重拍一次（看不到、不會頓），確保後來移位的東西影子也對 */try{window.wyLight&&window.wyLight.refresh()}catch(e){}window.__wyVidGo=0;try{c.follow()}catch(e){}
    /* v546 陳老闆：雲散開接到訪客畫面那一段會卡：白雲還蓋著時，先把畫面要用的東西準備好，等畫面順了（連續幾張都快）才打開白雲；最多等 3 秒 */
    const open=()=>{if(!ov)return;C.forEach(el=>{const dx=+el.dataset.dx,dy=+el.dataset.dy;el.style.transition='';el.style.transform=`translate(${dx}vw,${dy}vh) scale(1.6)`;el.style.opacity='0'});setTimeout(done,1300)};
    const T0=performance.now();let pre=Promise.resolve();try{const R=c.renderer,S=c.scene&&c.scene();if(R&&S&&R.compileAsync)pre=R.compileAsync(S,c.camera)}catch(e){}
    Promise.race([pre.catch(()=>{}),new Promise(r=>setTimeout(r,1500))]).then(()=>{let last=performance.now(),good=0;const chk=t=>{if(!ov)return;const dt=t-last;last=t;good=dt<40?good+1:0;if(good>=4||t-T0>3000){window.__wyQuietUntil=performance.now()+5000;open();return}requestAnimationFrame(chk)};requestAnimationFrame(chk)})},800)};
  v.onended=end;sk.onclick=end;/* 12-15 21:1x 試玩回報（從 LINE 打開：開場影片播放中夢奇奇提早出來講話；Safari 不會）：LINE 內建瀏覽器的影片常常慢好幾秒才開始，原本 4 秒還沒開始就當作播不了、直接結束開場（新手引導隨即出來，影片卻接著播）。改成：影片只要還在載入、沒有錯誤，最多等 10 秒；開始播了就一路播完（播放上限改成從真正開始播起算 20 秒）；真的播不了才結束。Safari 一般 1 秒內就開始，時間點完全不變 */let started=false;const T1=performance.now();const mark=()=>{if(started)return;if(!v.paused&&v.currentTime>.05){started=true;setTimeout(end,20000)}};v.addEventListener('playing',()=>setTimeout(mark,60));v.addEventListener('timeupdate',mark);const wd=()=>{if(ended||!ov)return;mark();if(started)return;const t=performance.now()-T1;if(v.error||t>10000){end();return}if(t>4000&&v.paused){try{v.muted=true;const q=v.play();q&&q.catch&&q.catch(()=>{})}catch(e){}}setTimeout(wd,400)};setTimeout(wd,4000);setTimeout(()=>{if(!started)end()},35000);return true}
 function stamp(){if(stamped)return;stamped=true;/* v545 開場影片：蓋章這一下先解鎖影片播放（手機需要手指點過才能有聲音播放） */try{const v=ov.querySelector('.vid');if(v){let off=false;try{off=localStorage.getItem('wy-sound')==='off'}catch(e){}v.muted=off;const p=v.play();if(p&&p.then)p.then(()=>{if(!window.__wyVidGo){v.pause();v.currentTime=0}}).catch(()=>{v.muted=true})}}catch(e){}clearTimeout(nudgeT);{const sk=ov.querySelector('.skip');if(sk)sk.style.display='none'}const L=ov.querySelector('.letter'),s=L.querySelector('.seal');L.querySelector('.slot').style.opacity=0;s.classList.add('down');ov.querySelector('.point').classList.remove('on');const go=ov.querySelector('.go');go.classList.add('gone');
  setTimeout(()=>{thud();sfx('done');L.classList.add('shk');confetti();
   const hd=ov.querySelector('.heads');try{ov.__fit&&ov.__fit()}catch(e){}/* v553 陳老闆：手機矮的時候，上面一定要留 200px 給「YES, WE DO!」和四個小人：量實際位置，不夠就再縮小、往下移 */try{const NEED=Math.min(250,Math.max(210,innerHeight*.27));for(let it=0;it<3;it++){const r=L.getBoundingClientRect();if(r.top>=NEED-1)break;const av=innerHeight*.97-NEED;const k0=parseFloat(L.style.scale)||1;if(r.height>av)L.style.scale=String(k0*av/r.height);const r2=L.getBoundingClientRect();L.style.top=((parseFloat(L.style.top)||(innerHeight/2))+(NEED-r2.top))+'px'}}catch(e){}const rc=L.getBoundingClientRect();hd.style.top=(rc.top-116)+'px';ov.querySelector('.yes').style.top=Math.max(64,rc.top-150)+'px'/* v553 陳老闆：手機上方有網址列／返回列，YES, WE DO! 往下留空間，最後只輕輕上浮淡出，不會被切 */;let WV={};try{WV=window.wyGetWaveStickers?window.wyGetWaveStickers():{}}catch(e){}const NM=['林律師','夢奇奇飼養者','哈姆太郎','薪水掌門人'];
   heads().forEach((src,i)=>{if(!src)return;const im=document.createElement('img');im.src=src;hd.appendChild(im);const fr=WV[NM[i]]||null;
    setTimeout(()=>{im.classList.add('on');sfx('pop');if(fr&&fr[0]){let k=0;setTimeout(()=>{im.src=fr[0];const iv=setInterval(()=>{if(!ov){clearInterval(iv);return}k++;im.src=fr[k%2]},190);setTimeout(()=>clearInterval(iv),1900)},420)}},250+i*180)});setTimeout(()=>{if(!ov)return;ov.querySelector('.yes').classList.add('go2');/* v514 陳老闆：蓋章後播本人錄的 Yes, we do!（和大字同時出現；大門照舊每次都播） */try{window.wyVoice&&window.wyVoice('yes')}catch(e){}},900);
   /* v515 陳老闆：島上準備好才起飛，進島後才不會卡（最多等 15 秒） */const T0=performance.now();const fly=()=>{if(!ov)return;if(false)/* v519 陳老闆：蓋完章就起飛，不再等；島上的整理工作提前到選角、律師函時做，並拆小、延後到沒操作時 */{let w=ov.querySelector('.wait');if(!w){w=document.createElement('div');w.className='wait';const WL=['夢奇奇飼養者：六座島的招牌擦亮中…','哈姆太郎：乖乖放好了，馬上出發！','薪水掌門人：島上的燈全開了，電費我來算。','林律師：我會中英日三語，德威陽 LINE @wylaw 找得到我。'];let wi=0;w.textContent=WL[0];const iv=setInterval(()=>{if(!w.isConnected){clearInterval(iv);return}wi=(wi+1)%WL.length;w.textContent=WL[wi]},2200);ov.appendChild(w)}if(performance.now()-T0>2600)w.classList.add('on');setTimeout(fly,200);return}const w=ov.querySelector('.wait');if(w)w.remove();window.__wyLetterCover=false;L.classList.add('away');sfx('flip');
    ov.querySelectorAll('.cl').forEach(el=>{const dx=+el.dataset.dx,dy=+el.dataset.dy;el.style.transform=`translate(${dx}vw,${dy}vh) scale(1.6)`;el.style.opacity='0'});ov.querySelector('.sky').style.opacity='0';hd.classList.add('out');if(!vidPlay())flyDown()};setTimeout(fly,2200)},330)}
 function play(){if(ov)return;window.wyOpeningOn=true;window.__wyLetterCover=true;document.body.classList.add('wy-opening');ov=document.createElement('div');ov.id='wyOp';
  let cl='';const B=[[-8,8,120,-60,-30],[46,4,130,40,-40],[100,14,120,70,-30],[-4,44,140,-70,0],[56,40,150,0,-70],[104,52,130,70,10],[6,84,140,-60,40],[60,92,150,10,70],[100,88,120,70,40],[30,24,110,-20,-60],[76,70,120,50,50],[20,64,120,-50,30]];
  B.forEach(([x,y,sz,dx,dy])=>{cl+=`<div class="cl" data-dx="${dx}" data-dy="${dy}" style="left:${x}%;top:${y}%;width:${sz*2.6}px;height:${sz*1.9}px;margin:-${sz*.95}px 0 0 -${sz*1.3}px"></div>`});
  const H=heads();
  ov.innerHTML=`<video class="vid" playsinline webkit-playsinline preload="auto" src="wy-opening.mp4?v=892"></video><div class="sky"></div>${cl}<button class="vskip" type="button">跳過</button><div class="letter">${letterHTML(H)}</div><div class="yes"><b>YES, WE DO!</b></div><div class="heads"></div>
   <div class="point">${H[0]?`<img src="${H[0]}" alt="">`:''}<i></i></div><button class="go" type="button">${kind==='letter'?'點一下　蓋上有法度印章':'點一下　簽上您的名字'}</button>`;try{const pv=window.__wyOpVid;const old=ov.querySelector('.vid');if(pv&&old){pv.className='vid';old.replaceWith(pv)}}catch(e){}/* 12-16 換成選角時就先緩衝的那支影片 */
  document.body.appendChild(ov);paintRing();
  const a=c.actor().position;c.camera.position.set(0,165,140);c.orbit.target.set(0,0,-56);try{c.orbit.update()}catch(e){}
  let signed=kind==='letter';const go=ov.querySelector('.go');
  const arm=()=>{clearTimeout(nudgeT);nudgeT=setTimeout(()=>{if(stamped||!ov)return;go.classList.add('nudge');ov.querySelector('.point').classList.add('on')},3000)};arm();
  go.onclick=()=>{go.classList.remove('nudge');ov.querySelector('.point').classList.remove('on');if(!signed){signed=true;sfx('tap');ov.querySelector('.sign').classList.add('on');go.textContent='請林律師　蓋上有法度印章';arm();return}stamp()};
  /* v515 陳老闆：律師函不能壓到「蓋章」按鈕：放在按鈕上方的空間置中，太高就整張等比例縮小 */
  const fit=()=>{if(!ov)return;const L=ov.querySelector('.letter');if(!L||L.classList.contains('away'))return;const gone=go.classList.contains('gone');const gTop=innerHeight-(parseFloat(getComputedStyle(go).bottom)||innerHeight*.09)-(go.offsetHeight||52);const top=Math.max(gone?200:70,innerHeight*.1)/* v553 陳老闆：蓋章後上面要留位置給「YES, WE DO!」和四個小人，手機矮的時候不能被切掉 */,bot=(gone?innerHeight*.9:gTop)-16,av=Math.max(200,bot-top),h=L.offsetHeight;const k=Math.min(1,av/h);L.style.scale=k<1?String(k):'';L.style.transformOrigin='0 0'/* v553 陳老闆：縮小時要以卡片中心縮（原本以未位移的框縮，整張往右偏，手機右邊被切） */;L.style.top=(h*k<=av?Math.min(innerHeight/2,bot-h*k/2):top+av/2)+'px'};
  setTimeout(()=>{try{window.wyGetWaveStickers&&window.wyGetWaveStickers()}catch(e){}},1600);setTimeout(prewarm,2600);/* v516：四人揮手貼圖趁看律師函時先畫好，蓋章那一下才不會頓 */fit();requestAnimationFrame(fit);setTimeout(fit,350);setTimeout(fit,900);setTimeout(fit,1800);try{document.fonts&&document.fonts.ready.then(fit)}catch(e){}addEventListener('resize',fit);ov.__fit=fit;
}
 // 選單：我的律師函（存圖分享）
 function addMenu(){const card=document.querySelector('.guMenu .guCard');if(!card||card.querySelector('[data-m="letter"]'))return;const it=document.createElement('div');it.className='guMi';it.dataset.m='letter';it.innerHTML=`<b>我的律師函</b><small>存圖分享</small>`;it.onclick=e=>{e.stopPropagation();openLetter()};card.insertBefore(it,card.children[1]||null)}
 function load(src){return new Promise(r=>{if(!src)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src})}
 async function openLetter(){let v=document.getElementById('wyLetterView');if(!v){v=document.createElement('div');v.id='wyLetterView';v.innerHTML='<img alt="分享圖"><p>長按圖片即可儲存或分享</p><button type="button">回到島上</button>';document.body.appendChild(v);v.querySelector('button').onclick=()=>{v.style.display='none';/* 12-11 一線 v601：關掉就放掉分享圖（1080×1350 解碼約 5.6MB），下次打開照原本重畫 */v.querySelector('img').removeAttribute('src')}}
  const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
  const bg=g.createRadialGradient(540,400,50,540,500,900);bg.addColorStop(0,'#2E4A7A');bg.addColorStop(1,'#0E1A31');g.fillStyle=bg;g.fillRect(0,0,W,H);
  const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
  g.fillStyle='#D9B56A';rr(54,54,972,1060,40);g.fill();g.fillStyle='#FFF8EC';rr(64,64,952,1040,34);g.fill();
  const HS=heads();const [logo,...hs]=await Promise.all([load(LOGO),...HS.map(load)]);
  if(logo)g.drawImage(logo,104,100,110,110);g.textBaseline='middle';g.fillStyle='#1A2B4C';g.font='900 60px '+S;g.fillText('有法度律師函',236,140);
  g.fillStyle='#8A6224';g.font='28px '+F;g.fillText('德威陽國際法律事務所',238,190);g.fillStyle='#F26D8E';rr(860,96,120,52,26);g.fill();g.fillStyle='#fff';g.textAlign='center';g.fillText('趣味',920,123);g.textAlign='left';
  g.fillStyle='#D9B56A';g.fillRect(104,256,872,5);
  let y=320;const n=name();const ln=(k,v,col)=>{g.fillStyle='#8A6224';g.font='36px '+F;g.fillText(k,110,y);g.fillStyle=col||'#1A2B4C';g.fillText(v,290,y);y+=72};
  const wrap=(t,x,mw,lh)=>{/* v514 只在標點後換行（同網頁上的律師函），太長的片段才逐字換 */const seg=t.match(/[^，。、；：！？]*[，。、；：！？]?/g).filter(Boolean);let s='';const out=()=>{g.fillText(s,x,y);y+=lh;s=''};for(const p of seg){if(g.measureText(s+p).width<=mw){s+=p;continue}if(s)out();if(g.measureText(p).width<=mw){s=p;continue}for(const ch of p){if(g.measureText(s+ch).width>mw)out();s+=ch}}if(s)out()};
  if(kind==='letter'){ln('受文者',n+'　台端','#C8342B');g.fillStyle='#8A6224';g.font='36px '+F;g.fillText('主旨',110,y);g.fillStyle='#1A2B4C';wrap('恭喜台端正式成為有法度島民。',290,690,58);y+=14;g.font='36px '+F;['一、德威陽城堡與訴訟、醫療、家庭、企業、知識五座主題島，隨時歡迎探索。','二、台端如玩得太開心而忘記時間，本所概不負責。'].forEach(t=>{wrap(t,110,860,58);y+=10})}

  const hy=Math.min(Math.max(y+10,600),660);const roomH=y+10<=hy;if(roomH)hs.forEach((im,i)=>{if(im)g.drawImage(im,170+i*190,hy,150,150)});if(roomH){g.fillStyle='#8A6224';g.font='28px '+F;g.textAlign='center';g.fillText('四位成員歡迎您入島',540,hy+178)}g.textAlign='left';
  if(hs[0])g.drawImage(hs[0],104,880,150,150);g.fillStyle='#1A2B4C';g.font='700 36px '+F;g.fillText('德威陽國際法律事務所',266,900);g.fillStyle='#8A6224';g.font='26px '+F;g.fillText('主持律師',266,948);g.fillStyle='#1A2B4C';g.font='700 34px '+F;g.fillText('林柏均',382,948);g.fillStyle='#6B5A3E';g.font='26px '+F;g.fillText('台灣・美國紐約州律師｜中英日三語',266,990);g.fillText('前上市公司法務長',266,1026);g.fillStyle='#888';g.font='24px '+F;g.fillText('中華民國 '+today(),266,1058);
  g.save();g.translate(860,960);g.rotate(-8*Math.PI/180);g.globalAlpha=.9;g.fillStyle='#C8342B';const RG=RING||await ringP;if(RG)g.drawImage(RG,-104,-104,208,208);g.textAlign='center';g.textBaseline='middle';/* v522 印章字鎖在圓圈內、上下置中（與網頁版同比例） */const fit=(t,f,w,y)=>{g.font=f;const m=g.measureText(t).width||w;g.save();g.translate(0,y);g.scale(w/m,1);g.fillText(t,0,0);g.restore()};fit('有法度','900 34px '+S,96,-15);fit('YES, WE DO!','700 13.5px Arial,sans-serif',81,14);g.restore();g.textBaseline='middle';
  g.textAlign='center';g.fillStyle='#aaa';g.font='21px '+F;g.fillText('本函為網站遊戲趣味內容，不具任何法律效力',540,1088);
  g.fillStyle='#FFE7B0';g.font='40px '+F;g.fillText('我在德威陽，有法度！',540,1172);g.fillStyle='#C9D4EA';g.font='28px '+F;g.fillText('LINE @wylaw　｜　Google 搜尋「德威陽 有法度」',540,1236);g.fillStyle='#D9B56A';g.font='24px '+F;g.fillText('weiandyang.com',540,1288);
  v.querySelector('img').src=cv.toDataURL('image/jpeg',.9);v.style.display='flex';try{document.querySelector('.guMenu')?.classList.remove('on')}catch(e){}}
 window.wyOpening={play,skip,openLetter};
 const btn=document.getElementById('startExplore');
 if(btn)btn.addEventListener('click',()=>{if(btn.disabled)return;window.__wyStartT=performance.now();
  let seen=false;try{/* v510 陳老闆：律師函開場每次進站都播（可按「跳過」）；只有測試程式會略過 */seen=localStorage.getItem('wy-test-skip')==='1'}catch(e){}/* 13:4x 主線（記住進度／重新選角色）：同分頁重新載入回原位、或選單「重新選角色」回來，不重播律師函與開場（旗標只在這個分頁） */try{if(sessionStorage.getItem('wyNoOp')==='1'){sessionStorage.removeItem('wyNoOp');seen=true}}catch(e){}
  if(seen){setTimeout(addMenu,30);return}
  play();setTimeout(()=>{if(!document.getElementById('creator')?.classList.contains('finished')){if(ov){ov.remove();ov=null}window.__wyLetterCover=false;window.wyOpeningOn=false;document.body.classList.remove('wy-opening');return}const cam=c.camera;cam.position.set(0,165,140);c.orbit.target.set(0,0,-56);try{c.orbit.update()}catch(e){}},30)},true);
}
