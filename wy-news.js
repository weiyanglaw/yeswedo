// v530 德威陽日報里程碑＋節日賀卡（照 11-26 定稿：分享機制定案、x_news／x_cny／x_cny2）
// 日報：每個里程碑一輩子出刊一次；賀卡：只在春節期間，第一次進站跳一次；每次造訪最多跳一次提示（日報 > 節日 > 島民證）
import {shareCanvas,saveCanvas,folderAdd} from './wy-share.js?v=922';
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const nm=()=>{try{return (JSON.parse(localStorage.getItem('weiyangVisitorProfile')||'{}').name||'').trim()||'島民'}catch(e){return '島民'}};
const ML={
 isles:{h1:n=>n+'一日踏遍六島　腳程依法存證',h2:'同仁連夜調閱相機畫面　確認不是分身',l1:'威陽島今天迎來一位',l2:'腳程驚人的新島民。',body:n=>'上午從城堡出發，傍晚已在知識島門口揮手。人在紐約的林律師也傳訊息來問：「真的假的？」訴訟島同仁表示，沒見過逛島比準備開庭還有效率的人。六島一致作證：確實來過，賴不掉。',cap:n=>'▲ '+n+'在城堡前留下紀念合影（本報攝）',quote:'逛完台北換紐約？我們二十四小時都在。'},
 cams:{h1:n=>'六台相機全數存證　'+n+'確實很上鏡',h2:'時間地點人物一張不缺　同仁：明天來上班',l1:'威陽島今天出現一位',l2:'鏡頭感一流的島民。',body:n=>'六座島、六台相機，一台都沒放過。每張時間清楚、地點明確、本人入鏡，完全符合本所對好證據的要求。哈姆太郎看完沉默三秒，默默把自己的海報拿回去重做。',cap:n=>'▲ '+n+'與島上同仁合影（本報攝）',quote:'好照片跟好證據一樣，缺一不可。'},
 outfit:{h1:n=>'扭蛋新裝即日生效　效力及於全島',h2:'夢奇奇飼養者連拍三十張　哈姆太郎：就用這套',l1:'威陽島今天出現一位',l2:'造型亮眼的新面孔。',body:n=>'扭蛋機喀啦一聲，第一套服裝到手，'+n+'當場換上，在城堡前走一圈，全島同仁同時停下手邊工作。薪水掌門人推了推計算機：「回頭率我算過了，百分之百。」',cap:n=>'▲ '+n+'穿上新裝與同仁合影（本報攝）',quote:'衣服要合身，合約也一樣。'},
 magic:{h1:n=>'魔法律全數過關　'+n+'今天開始有法度',h2:'主考官林律師親筆簽名　殿堂星光一夜全亮',l1:'威陽島今天誕生一位',l2:'有法度的新島民。',body:n=>'從第一關一路闖到總決賽，題目越來越刁，'+n+'每題想清楚才作答。最後一筆落下，整座殿堂星光同時亮起。主考官林律師：「先問對問題的人，遇事就不慌。」本次過關全島認證，永久有效。',cap:n=>'▲ '+n+'過關後與同仁合影（本報攝）',quote:'法律不難，難在不知道從哪裡問起。'}
};
const ORDER=['isles','cams','outfit','magic'];
function reached(k){if(k==='isles')return LS.get('wy-isles6',[]).length>=6;if(k==='cams')return Object.keys(LS.get('wy507Album',{})).length>=6;if(k==='outfit')return !!LS.get('wyOutfit1',0);if(k==='magic')return !!localStorage.getItem('wyMgCleared');if(k==='main13')return (+LS.get('wyMainN',0))>=13;return false}
function tpe(){const d=new Date(Date.now()+8*3600e3);return {y:d.getUTCFullYear(),m:d.getUTCMonth()+1,d:d.getUTCDate(),w:'日一二三四五六'[d.getUTCDay()]}}
function nwData(k,issue,n){const M=ML[k],t=tpe();return {issue:'第 '+issue+' 期',md:t.m+'.'+String(t.d).padStart(2,'0'),yw:t.y+'　星期'+t.w,h1:M.h1(n),h2:M.h2,l1:M.l1,l2:M.l2,body:M.body(n),cap:M.cap(n),quote:M.quote}}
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
 const bD=btn('存到手機','#1A2750','#FFE7B0'),bS=btn('分享','#C8302A','#FFF6DC'),bX=btn('關閉','#FFF8EA','#1A2750');
 ov.append(im,row);document.body.appendChild(ov);requestAnimationFrame(()=>ov.style.opacity='1');
 const close=()=>{ov.style.opacity='0';setTimeout(()=>ov.remove(),320)};bX.onclick=()=>{try{window.wySfx&&window.wySfx('tap')}catch(e){}close()};
 bD.onclick=()=>saveCanvas(cv,fname);bS.onclick=()=>{try{onShare&&onShare()}catch(e){}shareCanvas(cv,fname,title)}}
export async function openNews(k,issue){if(!ML[k]){const d=LS.get('wyNewsDone',[]).filter(x=>ML[x]);k=d[d.length-1]||'isles';issue=Math.max(1,d.length)}const n=nm();const {drawNews}=await import('./wy-newsdraw.js?v=662');const cv=await drawNews(nwData(k,issue,n),await photo(),n);sheet('德威陽日報',cv,'德威陽日報',()=>folderAdd('news',{k,issue}))}
function gz(y){return '甲乙丙丁戊己庚辛壬癸'[((y-4)%10+10)%10]+'子丑寅卯辰巳午未申酉戌亥'[((y-4)%12+12)%12]}
export async function openCny(kind){const n=nm(),t=tpe();const y=t.m>=10?t.y+1:t.y;const {drawCny}=await import('./wy-newsdraw.js?v=662');let av='';try{av=window.wyHeadShot?await window.wyHeadShot('bust'):''}catch(e){}const cv=await drawCny(kind||(Math.random()<.5?'cny':'cny2'),av,n,gz(y));sheet('德威陽新春賀卡',cv,'德威陽新春賀卡',()=>folderAdd('cny',{}))}
window.wyNews={openNews,openCny};
function tick(){if(busy||!isleFree()||hasUI()||(window.wyIsPlaying&&window.wyIsPlaying())||!window.wyWorldReady||document.getElementById('guSplash')||window.wyOpeningOn)return;let shown=false;try{shown=!!sessionStorage.getItem('wyPrompt')}catch(e){}if(shown)return;
 const done=LS.get('wyNewsDone',[]);const k=ORDER.find(x=>!done.includes(x)&&reached(x));
 if(k){busy=true;done.push(k);LS.set('wyNewsDone',done);try{sessionStorage.setItem('wyPrompt','1')}catch(e){}setTimeout(()=>openNews(k,done.length).catch(e=>console.error('news',e)).finally(()=>{busy=false}),900);return}
 const f=String(window.wyFest||'');if(f.split(',').includes('cny')){const t=tpe(),y=t.m>=10?t.y+1:t.y;const key='wyCnyCard'+y;if(!localStorage.getItem(key)){busy=true;try{localStorage.setItem(key,'1');sessionStorage.setItem('wyPrompt','1')}catch(e){}setTimeout(()=>openCny().catch(e=>console.error('cny',e)).finally(()=>{busy=false}),900)}}}
setInterval(tick,3000);
