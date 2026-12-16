// Business island: 六區、VIP 會客室改由 wy-biz-play.js（新版題庫）開啟；本檔只保留Attorney Pochun Lin對話與面板。
/* v595 二線：舊六區故事 DATA、舊 VIP 會客室、舊接待櫃檯題庫等已無入口的資料移除（接待櫃檯由 reception-card.js 處理） */
export function createBusinessExperience(){
 const SALARY_TALKS=["Welcome to Venture Island! I’m Attorney Pochun Lin. From forming a company to cross-border deals, let’s talk it through.", "The most expensive sentence in business is often “we’ll do the paperwork later.”", "Seven versions of the contract? No problem. I’ll date them and line them up.", "Which clause do I check in a cross-border contract? Governing law and jurisdiction. Pick where you’d argue before you argue.", "In an English contract, “shall” usually means must and “may” means can. One wrong word can change who is liable.", "A New York client says “a handshake is enough.” I smile and hand over the draft contract.", "The upside of time zones? When New York replies, Taipei has just finished reading the clauses.", "Come see me again! Deals can take their time. Deadlines, we’ll watch early together."];
 let salaryIndex=0;
 const panel=document.createElement('aside');panel.id='wy410BusinessPanel';
 panel.style.cssText='display:none;position:fixed;z-index:110;left:50%;bottom:max(74px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(94vw,430px);max-height:calc(100dvh - 205px);overflow-y:auto;box-sizing:border-box;background:#fffcf6;color:#263b57;border:1.5px solid #c9a76b;border-radius:15px;padding:11px 12px;box-shadow:0 9px 27px #15223966;font:13px/1.5 WYRound,system-ui,sans-serif';
 document.body.append(panel);
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const brand=`<div class="wy414Brand"><img src="office-logo-256.png" alt="Wei & Yang official logo"><div style="flex:1;min-width:0"><b>Wei & Yang International Law Firm</b><small>WEI &amp; YANG INTERNATIONAL LAW FIRM</small></div><button data-act="close" aria-label="Close" style="border:0;background:transparent;color:#50366b;font-size:22px">×</button></div>`;
 // Keep the same lower-screen, content-sized dialog behavior as the other islands.
 function fit(){
  panel.style.top='auto';
  panel.style.bottom='max(78px,env(safe-area-inset-bottom))';
  panel.style.height='auto';
  panel.style.maxHeight='calc(100dvh - 145px)';
  panel.style.overflowY='auto';
  const inner=panel.querySelector('.wy416Fit');
  if(inner){while(inner.firstChild)panel.insertBefore(inner.firstChild,inner);inner.remove();}
 }
 function render(){
 panel.innerHTML=`${brand}<div class="wy420Service"><div class="wy416Overline">Attorney Pochun Lin</div><p class="wy420StaffTalk">${escape(SALARY_TALKS[salaryIndex%SALARY_TALKS.length])}</p><div class="wy420Footer"><button data-act="salaryNext">Hear another from Attorney Pochun Lin</button><button data-act="close">Back</button></div></div>`;fit();
 }
 panel.addEventListener('click',e=>{const b=e.target.closest('button[data-act]');if(!b)return;const a=b.dataset.act;if(a==='close'){panel.style.display='none';return;}if(a==='salaryNext'){salaryIndex=(salaryIndex+1)%SALARY_TALKS.length;render();return;}});
 const PLAY=['gov','intl','dispute','labor','ip','comply'];
 return {open(i){/* v595：六區（0-5）與 VIP（8）走新版 wy-biz-play.js；未載入或出錯時安全地不顯示。9＝Attorney Pochun Lin對話 */if((i>=0&&i<=5)||i===8){panel.style.display='none';if(typeof window.wyBizPlayOpen==='function'){try{window.wyBizPlayOpen(i===8?'vip':PLAY[i])}catch(e){console.error('biz play',e)}}return}if(i!==9){panel.style.display='none';return}render();panel.style.display='block';fit()},hide(){panel.style.display='none'}};
}
