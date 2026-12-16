// v528 分享（陳老闆 11-26 分享機制定案）：圖片＋網址＋預覽卡；每天第一次分享得金色分享章；選單「分享夾」
const URL0='https://yeswedo.weiandyang.com/';
const TXT='I got this on the Wei & Yang Islands. Come explore:';
const TAG='#MyWeiYangIsland';/* v545 固定標籤（12-04 定稿） */
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function stampState(){try{return JSON.parse(localStorage.getItem('wyShareStamp')||'{}')}catch(e){return{}}}
function grantStamp(){const s=stampState();if(s.last===today())return false;s.last=today();s.n=(s.n||0)+1;try{localStorage.setItem('wyShareStamp',JSON.stringify(s))}catch(e){}try{window.wySyncStamps&&window.wySyncStamps()}catch(e){}return true}
function tip(t){const d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;left:50%;bottom:16%;transform:translateX(-50%);z-index:100000;background:#1A2750;color:#FFE7B0;border:2px solid #D9B56A;border-radius:16px;padding:10px 18px;font-size:14px;font-weight:700;box-shadow:0 6px 18px rgba(0,0,0,.35);max-width:86vw;text-align:center';document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
/* v545 平台尺寸（12-04 定稿）：分享前自動排成社群常用尺寸，原圖不裁切、置中；直長圖→限時動態 1080×1920，其他→貼文 1080×1350，橫圖→1200×630；底部加網址與標籤 */
function fitPlatform(src){try{const w=src.width,h=src.height;if(!w||!h)return src;const r=h/w;const [W,H]=r>=1.6?[1080,1920]:r>=.9?[1080,1350]:[1200,630];if(Math.abs(W/H-w/h)<.01&&w>=W*.9)return src;
 const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createLinearGradient(0,0,0,H);g.addColorStop(0,'#FFF8EC');g.addColorStop(1,'#F3E3BF');q.fillStyle=g;q.fillRect(0,0,W,H);
 q.strokeStyle='#C99A45';q.lineWidth=Math.round(W*.008);q.strokeRect(q.lineWidth,q.lineWidth,W-q.lineWidth*2,H-q.lineWidth*2);
 const foot=Math.round(H*(H>W?.075:.1));const pad=Math.round(W*.04);const s=Math.min((W-pad*2)/w,(H-foot-pad*2)/h);const dw=w*s,dh=h*s;q.drawImage(src,(W-dw)/2,pad+(H-foot-pad*2-dh)/2,dw,dh);
 q.fillStyle='#1A2A66';q.textAlign='center';q.textBaseline='middle';q.font='900 '+Math.round(foot*.34)+'px WYRound, sans-serif';q.fillText(TAG,W/2,H-foot*.62);q.font='800 '+Math.round(foot*.24)+'px WYRound, sans-serif';q.fillStyle='#8A6424';q.fillText('yeswedo.weiandyang.com',W/2,H-foot*.25);return c}catch(e){return src}}
export async function shareCanvas(canvas,fname,title){
 canvas=fitPlatform(canvas);
 const blob=await new Promise(r=>canvas.toBlob(r,'image/jpeg',.9));if(!blob)return;
 const file=new File([blob],fname+'.jpg',{type:'image/jpeg'});let ok=false;
 try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:title||'Wei & Yang Islands',text:TXT+URL0+' '+TAG});ok=true}}catch(e){if(e&&e.name==='AbortError')return}
 if(!ok){try{if(navigator.share){await navigator.share({title:title||'Wei & Yang Islands',text:TXT+' '+TAG,url:URL0});ok=true}}catch(e){if(e&&e.name==='AbortError')return}}
 if(!ok){saveCanvas(canvas,fname,blob);ok=true}
 if(grantStamp())tip('Today’s gold share stamp is yours');
}
export function saveCanvas(canvas,fname,blob0){if(!blob0)canvas=fitPlatform(canvas);const go=b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fname+'.jpg';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)};if(blob0)go(blob0);else canvas.toBlob(b=>b&&go(b),'image/jpeg',.92)}
export function sharedToday(){return stampState().last===today()}
export function shareDays(){return stampState().n||0}
// 分享夾：只記參數，要看再重畫，不存圖（省空間）
export function folderAdd(kind,data){let L0=null;try{L0=JSON.parse(localStorage.getItem('wyShareFolder')||'[]')}catch(e){}try{const L=JSON.parse(localStorage.getItem('wyShareFolder')||'[]').filter(x=>x.kind!==kind||kind!=='idcard');L.unshift({kind,data,at:Date.now()});localStorage.setItem('wyShareFolder',JSON.stringify(L.slice(0,12)))}catch(e){}try{if(kind!=='idcard'&&!(L0||[]).some(x=>x.kind===kind)&&window.wyLogoNotify)window.wyLogoNotify()}catch(e){}}
export function folderList(){try{return JSON.parse(localStorage.getItem('wyShareFolder')||'[]')}catch(e){return[]}}
window.wyShare={shareCanvas,saveCanvas,sharedToday,shareDays,folderAdd,folderList};
