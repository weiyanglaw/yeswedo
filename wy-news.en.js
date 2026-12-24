// v530 德威陽日報里程碑＋節日賀卡（照 11-26 定稿：分享機制定案、x_news／x_cny／x_cny2）
// 日報：每個里程碑一輩子出刊一次；賀卡：只在春節期間，第一次進站跳一次；每次造訪最多跳一次提示（日報 > 節日 > 島民證）
import {shareCanvas,saveCanvas,folderAdd} from './wy-share.en.js?v=944e';
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const nm=()=>{try{return (JSON.parse(localStorage.getItem('weiyangVisitorProfile')||'{}').name||'').trim()||'Lawlander'}catch(e){return 'Lawlander'}};
const ML={
 isles:{h1:n=>n+' Tours All Six Islands in One Day',h2:'Staff checked the footage: no body double',l1:'A new Lawlander',l2:'with fast feet.',body:n=>'Leaving the castle in the morning, '+n+' was waving at the Law Quest Island gate by evening. Attorney Pochun Lin messaged from New York: “Seriously?” All six islands testify: the visit is on record.',cap:n=>'▲ '+n+' at the castle (Gazette photo)',quote:'Taipei or New York, we’re here around the clock.'},
 cams:{h1:n=>'Six Cameras on Record: '+n+' Is Photogenic',h2:'Every shot complete. Staff: start tomorrow',l1:'A Lawlander',l2:'made for camera.',body:n=>'Six islands, six cameras, not one missed. Clear time, clear place, '+n+' in frame: good evidence by the firm’s standards. Prince Hamlet went quiet, then took his own poster back to redo.',cap:n=>'▲ '+n+' with island staff (Gazette photo)',quote:'Good photos, like good evidence, need every piece.'},
 outfit:{h1:n=>'New Capsule Outfit Takes Effect Island-Wide',h2:'Professor Dream took 30 photos',l1:'A stylish',l2:'new face.',body:n=>'One click of the capsule machine and the outfit was won. '+n+' changed on the spot and strolled past the castle. Captain Payday checked her calculator: “Heads turned: 100 percent.”',cap:n=>'▲ '+n+' in the new outfit (Gazette photo)',quote:'Clothes should fit. So should contracts.'},
 magic:{h1:n=>'Lawgic Cleared: '+n+' Says YES, WE DO!',h2:'Signed by Attorney Pochun Lin. The Hall lit up.',l1:'A Lawlander',l2:'who knows law.',body:n=>'From stage one to the grand final, '+n+' thought every question through. With the final stroke, every star in the Hall lit up. Attorney Pochun Lin: “Ask the right questions and you won’t panic.”',cap:n=>'▲ '+n+' after clearing Lawgic (Gazette photo)',quote:'The law isn’t hard. Knowing where to start is.'}
};
const ORDER=['isles','cams','outfit','magic'];
function reached(k){if(k==='isles')return LS.get('wy-isles6',[]).length>=6;if(k==='cams')return Object.keys(LS.get('wy507Album',{})).length>=6;if(k==='outfit')return !!LS.get('wyOutfit1',0);if(k==='magic')return !!localStorage.getItem('wyMgCleared');if(k==='main13')return (+LS.get('wyMainN',0))>=13;return false}
function tpe(){const d=new Date(Date.now()+8*3600e3);return {y:d.getUTCFullYear(),m:d.getUTCMonth()+1,d:d.getUTCDate(),w:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d.getUTCDay()]}}
function nwData(k,issue,n){const M=ML[k],t=tpe();return {issue:'No. '+issue,md:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][t.m-1]+' '+t.d,yw:t.y+'　'+t.w,h1:M.h1(n),h2:M.h2,l1:M.l1,l2:M.l2,body:M.body(n),cap:M.cap(n),quote:M.quote}}
async function photo(){try{const li=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
 const [bg,im]=await Promise.all([li('idc-castle.jpg?v=530'),window.wyPhotoShot?window.wyPhotoShot({row:1}).then(li):null]);
 const c=document.createElement('canvas');c.width=1000;c.height=780;const x=c.getContext('2d');x.fillStyle='#CFE9FA';x.fillRect(0,0,1000,780);
 if(bg)x.drawImage(bg,40,0,720,560,0,0,1000,778);
 if(im){const h=700,w=im.width*h/im.height;x.drawImage(im,(1000-w)/2,780-h+30,w,h)}
 return c.toDataURL('image/jpeg',.9)}catch(e){return ''}}
let busy=false;const hasUI=()=>document.querySelector('.guBack.on')||window.__wyMagicOn||document.querySelector('.guMenu.on,#wcSheet.show,#wyOp,#wyIssue,#wyNews,#wyTut');/* 01:5x 一次一件事：新手引導還在就先不跳日報／賀卡 */
/* 12-12 陳老闆：日報／賀卡跳出前再檢查一次——人在館內、正在走大門／傳送門、知識島、全景、其他視窗開著時先不跳，等回到島上空下來再跳（不會不見） */
function isleFree(){try{const G=window.__wyGame;if(G&&G.inside&&G.inside())return false;if(window.__wyInDoor||window.__wyInDoorLock||window.__wyZeroLock||window.__wyMagicOn||window.__wyMagicBusy||window.__wyDomeOn||window.__wyIsleOff)return false;if(document.body.classList.contains('wyModal')||document.body.classList.contains('gu-guide')||document.body.classList.contains('wy-ipano'))return false;if(window.wyIsPlaying&&window.wyIsPlaying())return false;return !document.getElementById('wyNews')}catch(e){return true}}
function sheet(title,cv,fname,onShare){if(!isleFree()){setTimeout(()=>sheet(title,cv,fname,onShare),1000);return}const ov=document.createElement('div');ov.id='wyNews';ov.style.cssText='position:fixed;inset:0;z-index:99970;background:rgba(10,16,36,.72);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:14px;opacity:0;transition:opacity .3s';
 const im=document.createElement('img');im.src=cv.toDataURL('image/jpeg',.9);im.alt=title;im.style.cssText='width:min(92vw,58vh);border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.5)';
 const row=document.createElement('div');row.style.cssText='display:flex;gap:10px';const btn=(t,bg,fg)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.style.cssText=`border:2px solid #E6C27A;background:${bg};color:${fg};font-weight:900;font-size:15px;padding:10px 18px;border-radius:999px`;row.appendChild(b);return b};
 const bD=btn('Save','#1A2750','#FFE7B0'),bS=btn('Share','#C8302A','#FFF6DC'),bX=btn('Close','#FFF8EA','#1A2750');
 ov.append(im,row);document.body.appendChild(ov);requestAnimationFrame(()=>ov.style.opacity='1');
 const close=()=>{ov.style.opacity='0';setTimeout(()=>ov.remove(),320)};bX.onclick=()=>{try{window.wySfx&&window.wySfx('tap')}catch(e){}close()};
 bD.onclick=()=>saveCanvas(cv,fname);bS.onclick=()=>{try{onShare&&onShare()}catch(e){}shareCanvas(cv,fname,title)}}
export async function openNews(k,issue){if(!ML[k]){const d=LS.get('wyNewsDone',[]).filter(x=>ML[x]);k=d[d.length-1]||'isles';issue=Math.max(1,d.length)}const n=nm();const {drawNews}=await import('./wy-newsdraw.en.js?v=944e');const cv=await drawNews(nwData(k,issue,n),await photo(),n);sheet('Wei & Yang Gazette',cv,'Wei & Yang Gazette',()=>folderAdd('news',{k,issue}))}
function gz(y){return '甲乙丙丁戊己庚辛壬癸'[((y-4)%10+10)%10]+'子丑寅卯辰巳午未申酉戌亥'[((y-4)%12+12)%12]}
export async function openCny(kind){const n=nm(),t=tpe();const y=t.m>=10?t.y+1:t.y;const {drawCny}=await import('./wy-newsdraw.en.js?v=944e');let av='';try{av=window.wyHeadShot?await window.wyHeadShot('bust'):''}catch(e){}const cv=await drawCny(kind||(Math.random()<.5?'cny':'cny2'),av,n,gz(y));sheet('Wei & Yang New Year Card',cv,'Wei & Yang New Year Card',()=>folderAdd('cny',{}))}
window.wyNews={openNews,openCny};
function tick(){if(busy||!isleFree()||hasUI()||(window.wyIsPlaying&&window.wyIsPlaying())||!window.wyWorldReady||document.getElementById('guSplash')||window.wyOpeningOn)return;let shown=false;try{shown=!!sessionStorage.getItem('wyPrompt')}catch(e){}if(shown)return;
 const done=LS.get('wyNewsDone',[]);const k=ORDER.find(x=>!done.includes(x)&&reached(x));
 if(k){busy=true;done.push(k);LS.set('wyNewsDone',done);try{sessionStorage.setItem('wyPrompt','1')}catch(e){}setTimeout(()=>openNews(k,done.length).catch(e=>console.error('news',e)).finally(()=>{busy=false}),900);return}
 const f=String(window.wyFest||'');if(f.split(',').includes('cny')){const t=tpe(),y=t.m>=10?t.y+1:t.y;const key='wyCnyCard'+y;if(!localStorage.getItem(key)){busy=true;try{localStorage.setItem(key,'1');sessionStorage.setItem('wyPrompt','1')}catch(e){}setTimeout(()=>openCny().catch(e=>console.error('cny',e)).finally(()=>{busy=false}),900)}}}
setInterval(tick,3000);
