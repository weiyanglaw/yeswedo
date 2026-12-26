// v528 島民證：第一次逛完一座島回到島上時出現一次，之後放在選單「島民證」
import {prep,drawCard,disposeSpin,releaseImgs} from './wy-idcard-draw.en.js?v=968e';
import {shareCanvas,saveCanvas,folderAdd} from './wy-share.en.js?v=944e';
const KIND={'學生':'Student Lawlander','家管／退休':'Home Lawlander','自由工作者／自營業':'Boss Lawlander','商業／貿易／企業經營':'Boss Lawlander','其他':'Mystery Lawlander','不願透露':'Mystery Lawlander','':'Mystery Lawlander','Student':'Student Lawlander','Homemaker / Retired':'Home Lawlander','Freelancer / Self-employed':'Boss Lawlander','Business / Trade':'Boss Lawlander','Other':'Mystery Lawlander','Prefer not to say':'Mystery Lawlander'};
function prof(){try{return JSON.parse(localStorage.getItem('weiyangVisitorProfile')||'{}')}catch(e){return{}}}
function visited(){try{return JSON.parse(localStorage.getItem('wy-isles6')||'[]')}catch(e){return[]}}
function persona(){try{const p=JSON.parse(localStorage.getItem('wyPersona')||'null');if(p&&p.name)return p}catch(e){}return{name:'Pending',desc:'Take the test at the castle 3F bookshelf'}}
function titleOf(n){return n>=6?'Six-Island Explorer':n>=4?'YES, WE DO! Pro':n>=2?'Island Adventurer':'New Lawlander'}
function firstDate(){let d=localStorage.getItem('wyIdDate');if(!d){const t=new Date();d=t.getFullYear()+'.'+String(t.getMonth()+1).padStart(2,'0')+'.'+String(t.getDate()).padStart(2,'0');try{localStorage.setItem('wyIdDate',d)}catch(e){}}return d}
export function cardData(){const p=prof();const V=visited();const pe=persona();return{name:(p.name||'Lawlander').slice(0,14),kind:KIND[p.industry]||'Lawlander',title:titleOf(V.length),date:firstDate(),done:V.length,persona:pe.name,pdesc:pe.desc}}
function opts(d,t){return{pc:'x',bb:[0,0,1,1],bg:'cd',night:false,badges:'panel',spin:true,fantasy:true,t,...d}}
let busy=false;
function hint(){/* v534：島民證「待鑑定」點了直接開始鑑定，不用走到 3F（陳老闆 12-01 同意） */import('./wy-persona.en.js?v=944e').then(m=>m.openPersona({fromCard:true})).catch(e=>console.error(e))}
export async function openIdCard(first){if(busy)return;busy=true;
 const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:99990;background:rgba(14,20,40,.82);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:12px;opacity:0;transition:opacity .35s';
 const hd=document.createElement('div');hd.textContent=first?'Congratulations! Your Lawlander ID is issued':'My Lawlander ID';hd.style.cssText='color:#FFE7B0;font-weight:900;font-size:18px;letter-spacing:2px;text-shadow:0 2px 6px rgba(0,0,0,.5)';
 const box=document.createElement('div');box.style.cssText='height:min(72vh,calc((100vw - 24px)*1.25));aspect-ratio:1080/1350;border-radius:18px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.5);background:#1A2750;display:grid;place-items:center;color:#D9BE7C;font-size:14px';box.textContent='Making your Lawlander ID…';
 const row=document.createElement('div');row.style.cssText='display:flex;gap:10px';
 const bt=(t,bg,fg)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.style.cssText=`border:0;border-radius:999px;padding:11px 20px;font-weight:900;font-size:15px;background:${bg};color:${fg};box-shadow:0 4px 0 rgba(0,0,0,.25);cursor:pointer`;row.appendChild(b);return b};
 const bS=bt('Share','linear-gradient(#F6D98A,#D9A84E)','#3A2408'),bD=bt('Save','#F4ECDD','#4A3420'),bX=bt('Close','#2A3A66','#FFE7B0');
 ov.append(hd,box,row);document.body.appendChild(ov);requestAnimationFrame(()=>ov.style.opacity='1');
 let alive=true,cv=null;const close=()=>{alive=false;ov.style.opacity='0';setTimeout(()=>{ov.remove();disposeSpin();try{releaseImgs()}catch(e){}busy=false},350)};
 bX.onclick=()=>{try{window.wySfx&&window.wySfx('tap')}catch(e){}close()};
 try{await prep();const d=cardData();
  // 角色旋轉從天而降，停在水晶台上（2.6 秒），之後定格，不一直耗電
  const t0=performance.now();cv=drawCard(opts(d,0));cv.style.cssText='width:100%;height:100%;display:block';box.textContent='';box.appendChild(cv);
  await new Promise(res=>{const step=()=>{if(!alive)return res();const t=(performance.now()-t0)/1000;drawCard(opts(d,Math.min(t,2.6)));if(t<2.6)requestAnimationFrame(step);else res()};requestAnimationFrame(step)});
  if(alive){drawCard(opts(d,4));disposeSpin()}
  bS.onclick=()=>{folderAdd('idcard',{});shareCanvas(cv,'Wei & Yang Lawlander ID','Wei & Yang Lawlander ID')};
  bD.onclick=()=>saveCanvas(cv,'Wei & Yang Lawlander ID');
  /* 12-18 陳老闆：還沒鑑定 → 法律人格欄下方出現扭蛋同款白手套（右手、指向欄位）；點欄位在島民證上直接跳出詢問視窗（後面不能點），〔有法度〕才關島民證去鑑定，〔無法度〕回島民證；不再等關掉島民證才問 */
  /* 12-18 09:48 陳老闆：不限次數，測過也一直有手指、可以重測 */if(alive){const PN=[...String(d.persona||'')].length||3;const GL=`<svg viewBox="0 0 80 90" width="30" height="34" style="overflow:visible;filter:drop-shadow(0 3px 2px rgba(20,30,60,.3))"><g stroke="#C99A45" stroke-width="3.2" stroke-linejoin="round" fill="#fff"><path d="M58 40c0-4 3-6.5 6.5-6.5S71 36 71 40v12"/><path d="M46 37c0-4 3-6.5 6.5-6.5S59 33 59 37v8"/><path d="M34 35c0-4 3-6.5 6.5-6.5S47 31 47 35v8"/><rect x="18" y="4" width="15" height="42" rx="7.5"/><path d="M14 46c0-5 3.5-8 8-8h42c5 0 8 4 8 9v8c0 12-8 20-20 20H32c-11 0-18-8-18-18z"/><path d="M14 52c-6-2-10 1-10 6 0 4 3 7 8 8l6 1"/></g><path d="M36 44v7M48 44v6M60 46v6" stroke="#E6C27A" stroke-width="2.2" stroke-linecap="round"/><circle cx="56" cy="60" r="4.2" fill="#FFB8C8"/><path d="M20 74h44l2 6c1 4-2 8-6 8H24c-4 0-7-4-6-8z" fill="#F7D27A" stroke="#C99A45" stroke-width="3"/></svg>`;
   if(!document.getElementById('wyIdGlSt')){const t=document.createElement('style');t.id='wyIdGlSt';t.textContent='@keyframes wyIdGl{0%,100%{transform:rotate(180deg) translateY(4px)}45%,60%{transform:rotate(180deg) translateY(-4px) scale(.95)}}.wyIdGl{position:absolute;pointer-events:none;z-index:3;animation:wyIdGl 1s ease-in-out infinite}.wyIdAsk{position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;background:rgba(14,22,48,.55);pointer-events:auto}.wyIdAsk .bx{width:min(84%,330px);background:#FFF9EC;border:3px solid #D9B56A;border-radius:22px;padding:20px 18px 16px;box-shadow:0 10px 30px #0006;text-align:center;font-family:WYRound,"Noto Sans TC",sans-serif}.wyIdAsk p{margin:0 0 16px;font-size:17px;line-height:1.6;font-weight:800;color:#2A3A66}.wyIdAsk .r{display:flex;gap:12px;justify-content:center}.wyIdAsk button{flex:1;max-width:130px;height:46px;border-radius:23px;border:0;font:900 17px WYRound,"Noto Sans TC",sans-serif;cursor:pointer}.wyIdAsk .y{background:linear-gradient(#F6D98A,#D9A84E);color:#3A2408;box-shadow:0 4px 0 #A8782E}.wyIdAsk .n{background:#F4ECDD;color:#4A3420;box-shadow:0 4px 0 #C9B48E}';document.head.appendChild(t)}
   const host=cv.parentElement;if(host&&getComputedStyle(host).position==='static')host.style.position='relative';
   const gl=document.createElement('div');gl.className='wyIdGl';gl.innerHTML=GL;host&&host.appendChild(gl);
   const place=()=>{try{const r=cv.getBoundingClientRect(),h=host.getBoundingClientRect();gl.style.left=(r.left-h.left+r.width*(566/1080))+'px';gl.style.top=(r.top-h.top+r.height*(898/1350))+'px'}catch(e){}};place();setTimeout(place,300);window.addEventListener('resize',place);
   const ask=()=>{/* 12-18 陳老闆：用全站統一的「有法度／無法度」確認框（wyAskBox） */const yes=()=>{close();setTimeout(hint,420)};if(window.wyAskBox)window.wyAskBox(1,d.persona==='Pending'?'Introvert or extrovert?<br>YES, WE DO! asks something better:<br>which Legal Persona are you?':'Attorney Lin remembers you as “'+String(d.persona).replace(/[<>&]/g,'')+'”.<br>Disagree? Take the assessment again!',()=>{},yes,{bgNone:1,stay:'Assess Me Now'});else yes()};
   cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*1080,y=(e.clientY-r.top)/r.height*1350;if(x>440&&x<840&&y>1010&&y<1170)ask()})}
 }catch(e){console.error('idcard',e);box.textContent='Lawlander ID unavailable right now'}
}
// 記錄去過的島（城堡0、四島1-4、法律知識島5）
export function markIsle(i){try{const V=visited();if(!V.includes(i)){V.push(i);localStorage.setItem('wy-isles6',JSON.stringify(V))}}catch(e){}}
// 第一次逛完一座島、回到島上（沒有任何視窗開著）時出現一次
function watch(){setInterval(()=>{if(localStorage.getItem('wyIdShown'))return;if(!visited().length)return;if(!window.wyWorldReady||document.getElementById('guSplash')||window.wyOpeningOn)return;if(document.querySelector('.guBack.on')||entering()||busy)return;if(document.querySelector('.guMenu.on,#wcSheet.show,#wyOp,#wyNews'))return;
 try{localStorage.setItem('wyIdShown','1');localStorage.setItem('wyIdDot','1')}catch(e){}setTimeout(issueNotice,1200)},2500)}
// v530 定稿（簡化版）：島民證從中間彈出＋夢奇奇飼養者說「您的島民證核發好了！」，卡片飛進右上選單；之後選單只留紅點，打開選單後消失
(function(){const st=document.createElement('style');st.textContent=`
#wyIssue{position:fixed;inset:0;z-index:900;pointer-events:none;font-family:WYRound,"Noto Sans TC",sans-serif}
#wyIssue .ray{position:absolute;left:50%;top:50%;width:260px;height:260px;margin:-130px 0 0 -130px;border-radius:50%;background:radial-gradient(#FFF3B0aa,#FFD76A44 45%,transparent 70%);opacity:0}
#wyIssue .mc{position:absolute;left:50%;top:50%;width:212px;height:96px;margin:-48px 0 0 -106px;border-radius:12px;background:linear-gradient(135deg,#2A3F7A,#16214A);border:3px solid #F3D27A;box-shadow:0 0 26px #FFD76A,0 6px 14px #0006;box-sizing:border-box;opacity:0}
#wyIssue .mc i{position:absolute;left:12px;top:18px;width:56px;height:56px;border-radius:50%;background:#FFF6E0 center 35%/96% no-repeat;border:2px solid #F3D27A;box-sizing:border-box}
#wyIssue .mc b{position:absolute;left:82px;top:20px;color:#F6DC9A;font-size:16px;letter-spacing:.5px;white-space:nowrap}/* 12-26 陳老闆：英文「Lawlander ID」超出小卡 → 小卡加寬、字距收小 */
#wyIssue .mc small{position:absolute;left:82px;top:48px;color:#fff;font-size:11px;line-height:1.35}
#wyIssue .host{position:absolute;left:12px;top:22%;width:110px;height:134px;background:url(ph-fam-staff1.png) center/contain no-repeat;filter:drop-shadow(0 4px 8px #0006);opacity:0}
#wyIssue .bub{position:absolute;left:122px;top:calc(22% + 18px);background:#FFFBF0;border:3px solid #E6C27A;border-radius:18px;padding:9px 13px;font-size:15px;font-weight:900;color:#1A2750;line-height:1.5;box-shadow:0 6px 14px #0004;opacity:0;transform-origin:left center}
#wyIssue .bub:before{content:'';position:absolute;left:-14px;top:22px;border:8px solid transparent;border-right:12px solid #E6C27A}
#wyIssue .trail{position:absolute;width:10px;height:10px;border-radius:50%;background:#FFD24A;border:2px solid #fff;box-shadow:0 0 12px #E0A020;opacity:0}
body.wyIdDot .guBadge .guEm::after{content:'';position:absolute;right:-2px;top:-2px;width:14px;height:14px;border-radius:50%;background:#E0393E;border:2.5px solid #fff;box-shadow:0 1px 4px #0006;box-sizing:border-box}`;document.head.appendChild(st);
 try{if(localStorage.getItem('wyIdDot'))document.body.classList.add('wyIdDot')}catch(e){}
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.guBadge .guEm')&&document.body.classList.contains('wyIdDot')){document.body.classList.remove('wyIdDot');try{localStorage.removeItem('wyIdDot')}catch(err){}}},true)})();
/* v555 陳老闆：島民證不能跟進建築撞在一起（第一次按知識島時跳出島民證）。正要進門、正在進知識島或在館內時先等，等回到島上、沒有在進門才發 */
const entering=()=>!!(window.__wyMagicOn||window.__wyMagicLoading||window.__wyMagicBusy||window.__wyDoorBusy||window.__wyInDoor||(window.__wyGame&&window.__wyGame.inside&&window.__wyGame.inside()));
async function issueNotice(){if(entering()){setTimeout(issueNotice,3000);return}if(window.wyIsPlaying&&window.wyIsPlaying()){setTimeout(issueNotice,5000);return}if(busy)return;busy=true;try{sessionStorage.setItem('wyPrompt','1')}catch(e){}
 let head='';try{head=window.wyHeadShot?await window.wyHeadShot():''}catch(e){}
 const ov=document.createElement('div');ov.id='wyIssue';ov.innerHTML='<div class="ray"></div><div class="tr"></div><div class="mc"><i></i><b>Lawlander ID</b><small>Wei & Yang<br>RESIDENT</small></div><div class="host"></div><div class="bub"><b class="nmr">Professor Dream</b>Your Lawlander ID<br>is ready!<br><small style="font-size:13px;color:#8A6424">It’s kept in the logo at top left. Tap it anytime!</small></div>';document.body.appendChild(ov);
 const q=c=>ov.querySelector(c),mc=q('.mc'),ray=q('.ray'),host=q('.host'),bub=q('.bub'),tr=q('.tr');if(head)mc.querySelector('i').style.backgroundImage='url('+head+')';
 for(let i=0;i<6;i++){const d=document.createElement('i');d.className='trail';tr.appendChild(d)}
 const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sg=(t,a,b)=>cl((t-a)/(b-a)),eo=k=>1-Math.pow(1-k,3),bk=k=>{const c=1.7;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
 const W=innerWidth,H=innerHeight,x0=W/2,y0=H/2;let x1=W-28,y1=34;try{const mb=document.querySelector('.guBadge .guEm')||document.querySelector('.guRB[data-act="menu"] .guRnd');if(mb){const r=mb.getBoundingClientRect();if(r.width){x1=r.left+r.width/2;y1=r.top+r.height/2}}}catch(e){}
 const cx=x1-30,cy=y0-60,path=k=>{const u=1-k;return[u*u*x0+2*u*k*cx+k*k*x1,u*u*y0+2*u*k*cy+k*k*y1]};
 let spoke=false;const t0=performance.now();
 await new Promise(res=>{const step=()=>{const t=(performance.now()-t0)/1000+.5;const pop=sg(t,.6,1.05),fly=sg(t,2.4,3.05);
  if(t<2.4){mc.style.opacity=pop>0?1:0;mc.style.transform=`scale(${1.35*(pop<1?bk(pop):1)})`}else{const k=eo(fly),[x,y]=path(k);mc.style.left=x+'px';mc.style.top=y+'px';mc.style.transform=`scale(${1.35-1.2*k}) rotate(${-k*12}deg)`;mc.style.opacity=fly<1?1:0}
  ray.style.opacity=pop*(1-sg(t,2.3,2.6));ray.style.transform=`scale(${.6+.4*eo(pop)}) rotate(${t*30}deg)`;
  [...tr.children].forEach((d,i)=>{const k=eo(cl(fly-i*.06)),[x,y]=path(k);d.style.left=(x-5)+'px';d.style.top=(y-5)+'px';d.style.opacity=(fly>0&&fly<1)?(.85-i*.12):0});
  host.style.opacity=sg(t,.65,1)*(1-sg(t,5.0,5.4));host.style.transform=`translateY(${(1-eo(sg(t,.65,1)))*30}px)`;
  const bu=sg(t,.9,1.15)*(1-sg(t,5.0,5.3));bub.style.opacity=bu;bub.style.transform=`scale(${bu>0?(.7+.3*bk(sg(t,.9,1.15))):.7})`;
  if(!spoke&&t>.95){spoke=true;try{window.wySpeak&&window.wySpeak('Professor Dream','Your Lawlander ID is ready! It’s kept in the logo at top left. Tap it anytime!')}catch(e){}}
  if(t>3.4&&!document.body.classList.contains('wyIdDot')){try{if(localStorage.getItem('wyIdDot'))document.body.classList.add('wyIdDot')}catch(e){}}
  if(t<5.5)requestAnimationFrame(step);else res()};requestAnimationFrame(step)});
 ov.remove();busy=false}
window.wyIdCard={open:()=>openIdCard(false),markIsle,cardData};
watch();
