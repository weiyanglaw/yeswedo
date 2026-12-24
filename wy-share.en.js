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
 if(!ok){/* 12-18 玩家回報：按分享只會存圖、傳不到 LINE。原因：手機上圖片處理完時，「這次是使用者按的」那個許可已經過期（或 LINE／IG 內建瀏覽器沒有分享功能），系統直接拒絕 → 只剩存圖。
   改成：跳出分享選單，讓玩家再按一下（重新取得許可），可選分享圖片、傳到 LINE、存到手機 */sharePick(canvas,fname,blob,file,title);return}
 if(grantStamp())tip('Today’s gold share stamp is yours');
}
function sharePick(canvas,fname,blob,file,title){try{const old=document.getElementById('wySharePick');if(old)old.remove();
 /* 12-20 陳老闆：分享視窗用全站同一張信紙（花邊、郵票、叉叉右上），不另外設計 */
 const can=!!(navigator.canShare&&navigator.canShare({files:[file]}));const txt=TXT+URL0+' '+TAG;
 const o=document.createElement('div');o.id='wySharePick';o.style.cssText='position:fixed;inset:0;z-index:2147482000;background:rgba(14,22,48,.55);display:flex;align-items:center;justify-content:center;padding:14px';
 const B='display:block;width:100%;min-height:50px;margin-top:12px;border-radius:999px;font:900 17px WYRound,-apple-system,sans-serif;cursor:pointer;';
 let pv='';try{pv=blob?URL.createObjectURL(blob):canvas.toDataURL('image/jpeg',.85)}catch(e){}
 /* 12-20 陳老闆選 A：照 Pokémon GO 拍照分享——先看到要分享的那張圖，再選怎麼分享；不另放取消鈕，右上叉叉關閉 */
 o.innerHTML='<div style="position:relative;width:min(360px,92vw);padding:4px 14px 6px;text-align:center"><button type="button" data-k="x" aria-label="Close">×</button><h3 style="margin:0">Share YES, WE DO!</h3>'+
  (pv?'<div style="margin:8px auto 4px;width:88%;background:#fff;padding:7px;border-radius:10px;box-shadow:0 0 0 2.5px #E6C27A,0 6px 12px rgba(0,0,0,.2);transform:rotate(-1.5deg)"><img src="'+pv+'" alt="" style="display:block;width:100%;max-height:38vh;object-fit:contain;border-radius:4px"></div>':'')+
  (can?'<button type="button" data-k="img" style="'+B+'background:#1A2C66;color:#fff">Share Image (LINE, IG, FB...)</button>':'')+
  '<div style="display:flex;gap:10px"><button type="button" data-k="line" class="wyl-keep" style="'+B+'flex:1;border:3px solid #fff;background:radial-gradient(circle at 50% 30%,#8BE08E,#33B54A 60%,#1E9437);color:#fff;box-shadow:0 0 0 3px #E6C27A,0 5px 0 3px #C99A45">Send to LINE</button>'+
  '<button type="button" data-k="save" style="'+B+'flex:1;background:#fff;color:#4A3420">Save to Phone</button></div></div>';
 const done=()=>{o.remove();try{if(pv&&pv.startsWith('blob:'))URL.revokeObjectURL(pv)}catch(e){}};
 o.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b&&e.target!==o)return;const k=b?b.dataset.k:'x';
  if(k==='img'){try{await navigator.share({files:[file],title:title||'Wei & Yang Islands',text:txt});done();if(grantStamp())tip('Today’s gold share stamp is on!')}catch(err){if(!(err&&err.name==='AbortError')){saveCanvas(canvas,fname,blob);done()}}return}
  if(k==='line'){try{window.open('https://line.me/R/share?text='+encodeURIComponent(txt),'_blank')||(location.href='https://line.me/R/share?text='+encodeURIComponent(txt))}catch(err){}done();if(grantStamp())tip('Today’s gold share stamp is on!');return}
  if(k==='save'){saveCanvas(canvas,fname,blob);done();return}
  done()});
 document.body.appendChild(o);try{window.wyLetterDress&&window.wyLetterDress(o)}catch(e){}}catch(e){saveCanvas(canvas,fname,blob)}}
export function saveCanvas(canvas,fname,blob0){if(!blob0)canvas=fitPlatform(canvas);const go=b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fname+'.jpg';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)};if(blob0)go(blob0);else canvas.toBlob(b=>b&&go(b),'image/jpeg',.92)}
export function sharedToday(){return stampState().last===today()}
export function shareDays(){return stampState().n||0}
// 分享夾：只記參數，要看再重畫，不存圖（省空間）
export function folderAdd(kind,data){let L0=null;try{L0=JSON.parse(localStorage.getItem('wyShareFolder')||'[]')}catch(e){}try{const L=JSON.parse(localStorage.getItem('wyShareFolder')||'[]').filter(x=>x.kind!==kind||kind!=='idcard');L.unshift({kind,data,at:Date.now()});localStorage.setItem('wyShareFolder',JSON.stringify(L.slice(0,12)))}catch(e){}try{if(kind!=='idcard'&&!(L0||[]).some(x=>x.kind===kind)&&window.wyLogoNotify)window.wyLogoNotify()}catch(e){}}
export function folderList(){try{return JSON.parse(localStorage.getItem('wyShareFolder')||'[]')}catch(e){return[]}}
window.wyShare={shareCanvas,saveCanvas,sharedToday,shareDays,folderAdd,folderList};
try{window.wySharePick=sharePick}catch(e){}
