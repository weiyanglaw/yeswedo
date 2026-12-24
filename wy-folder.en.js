// v528 選單「Share Folder」：可以分享的東西都在這裡（Lawlander ID、Lawgic Score Card），只存參數，點開再畫
import {sharedToday,shareDays} from './wy-share.en.js?v=944e';
export function openFolder(){
 const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:99980;background:rgba(14,20,40,.6);display:flex;align-items:center;justify-content:center;padding:16px';
 const card=document.createElement('div');card.style.cssText='width:min(360px,92vw);background:#FFF8EA;border-radius:22px;border:3px solid #D9B56A;box-shadow:0 12px 40px rgba(0,0,0,.4);padding:16px;color:#4A3420';
 let mg=null;try{mg=JSON.parse(localStorage.getItem('wyMgResult')||'null')}catch(e){}let nd=[];try{nd=JSON.parse(localStorage.getItem('wyNewsDone')||'[]')}catch(e){}
 const item=(k,t,s,on)=>`<button type="button" data-k="${k}" ${on?'':'disabled'} style="display:flex;align-items:center;gap:12px;width:100%;margin:8px 0 0;padding:12px;border:0;border-radius:16px;background:${on?'#F4ECDD':'#EEE7DA'};box-shadow:0 3px 0 #D9C9A8;text-align:left;cursor:pointer;opacity:${on?1:.55}"><i style="width:40px;height:40px;border-radius:12px;background:${k==='idcard'?'#3A5BB8':'#22A8BC'};flex:none;display:grid;place-items:center"><span style="width:26px;height:26px;background:#fff;-webkit-mask:url(wy-logo-mask.png) center/contain no-repeat;mask:url(wy-logo-mask.png) center/contain no-repeat"></span></i><span><b style="font-size:15px;color:#1A2750">${t}</b><br><small style="color:#7A6A50">${s}</small></span></button>`;
 card.innerHTML=`<div style="display:flex;align-items:center;justify-content:space-between"><b style="font-size:18px;color:#1A2750;letter-spacing:1px">Share Folder</b><button type="button" data-k="x" style="border:0;background:#2A3A66;color:#FFE7B0;border-radius:999px;padding:6px 14px;font-weight:900">Close</button></div>
 <div style="margin-top:8px;padding:8px 10px;border-radius:12px;background:#FFF3D6;border:1.5px dashed #D9B56A;font-size:12.5px">${sharedToday()?'You’ve earned today’s gold share stamp':'Share once a day to earn a gold share stamp'}(Total:  ${shareDays()} )</div>
 ${item('idcard','Lawlander ID','Your character, title and YES, WE DO! stamps',true)}
 ${item('magic','Lawgic Score Card',mg?'Latest: '+(mg.score||0)+' pts':'Appears after you clear the Hall of Wisdom on Law Quest Island',!!mg)}
 ${item('news','Wei & Yang Gazette',nd.length?'Issues: '+nd.length+'':'Published when you reach a milestone',!!nd.length)}
 ${String(window.wyFest||'').split(',').includes('cny')?item('cny','New Year Card','Lunar New Year only',true):''}`;
 ov.appendChild(card);document.body.appendChild(ov);
 const close=()=>ov.remove();ov.addEventListener('click',e=>{if(e.target===ov)close()});
 card.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;try{window.wySfx&&window.wySfx('tap')}catch(err){}const k=b.dataset.k;close();
  if(k==='idcard')window.wyIdCard&&window.wyIdCard.open();
  else if(k==='magic')import('./wy-mg-card.en.js?v=944e').then(m=>m.openResultCard(mg)).catch(err=>console.error(err));
  else if(k==='news'&&window.wyNews)window.wyNews.openNews(nd[nd.length-1],nd.length);
  else if(k==='cny'&&window.wyNews)window.wyNews.openCny()});
}
