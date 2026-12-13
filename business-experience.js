// Business island: 六區、VIP 會客室改由 wy-biz-play.js（新版題庫）開啟；本檔只保留林律師對話與面板。
/* v595 二線：舊六區故事 DATA、舊 VIP 會客室、舊接待櫃檯題庫等已無入口的資料移除（接待櫃檯由 reception-card.js 處理） */
export function createBusinessExperience(){
 const SALARY_TALKS=["歡迎來企業島！我是林律師。公司從設立到跨國合作的大小事，都可以先來聊聊。", "公司最貴的一句話，常常是「這個我們之後再補文件」。", "合約改了七個版本？沒關係，我先幫它們標好日期再排隊。", "董事會開完別急著散會，議事錄寫清楚、簽好名，之後才有憑有據。", "公司大小章誰保管、什麼時候能用，寫清楚比相信默契可靠。", "跨國合約我最先看哪一條？準據法和管轄法院，吵架的地點要先選好。", "英文合約裡，shall 通常是「一定要做」，may 是「可以選擇做」，一個字放錯，責任就可能不一樣。", "股東之間感情好的時候，最適合把「怎麼分開」先談好。", "保密協議簽了，資料還是要分級管理，不能只靠一張紙守門。", "美國客戶說「握手就算數」，我會微笑遞上合約草稿。", "工作規則要報主管機關核備、公開揭示，主管自己也要照著做。", "商標早一步申請，品牌就少一場爭議。", "收到對方的「最終版」合約，我會先跟上一版逐字比對。", "投資條件書只有兩頁，但每一行都可能變成之後的二十頁。", "時差的好處？紐約那邊回信時，台北這邊剛好把條文看完。", "開會前我只問三件事：誰簽約、誰付款、出事找誰。", "違約金寫太高、太低都麻煩，剛好的數字要算過才知道。", "公司長大了，法務也要跟著長大，不然會議室會比法院還熱鬧。", "咖啡涼了沒關係，附件沒看完才是真的冷。", "下次再來找我！生意可以慢慢談，期限我們一起提早顧。"];
 let salaryIndex=0;
 const panel=document.createElement('aside');panel.id='wy410BusinessPanel';
 panel.style.cssText='display:none;position:fixed;z-index:110;left:50%;bottom:max(74px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(94vw,430px);max-height:calc(100dvh - 205px);overflow-y:auto;box-sizing:border-box;background:#fffcf6;color:#263b57;border:1.5px solid #c9a76b;border-radius:15px;padding:11px 12px;box-shadow:0 9px 27px #15223966;font:13px/1.5 WYRound,system-ui,sans-serif';
 document.body.append(panel);
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const brand=`<div class="wy414Brand"><img src="office-logo-256.png" alt="德威陽官方原始Logo"><div style="flex:1;min-width:0"><b>德威陽國際法律事務所</b><small>WEI &amp; YANG INTERNATIONAL LAW FIRM</small></div><button data-act="close" aria-label="關閉" style="border:0;background:transparent;color:#50366b;font-size:22px">×</button></div>`;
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
 panel.innerHTML=`${brand}<div class="wy420Service"><div class="wy416Overline">林律師</div><p class="wy420StaffTalk">${escape(SALARY_TALKS[salaryIndex%SALARY_TALKS.length])}</p><div class="wy420Footer"><button data-act="salaryNext">再聽林律師說一則</button><button data-act="close">返回</button></div></div>`;fit();
 }
 panel.addEventListener('click',e=>{const b=e.target.closest('button[data-act]');if(!b)return;const a=b.dataset.act;if(a==='close'){panel.style.display='none';return;}if(a==='salaryNext'){salaryIndex=(salaryIndex+1)%SALARY_TALKS.length;render();return;}});
 const PLAY=['gov','intl','dispute','labor','ip','comply'];
 return {open(i){/* v595：六區（0-5）與 VIP（8）走新版 wy-biz-play.js；未載入或出錯時安全地不顯示。9＝林律師對話 */if((i>=0&&i<=5)||i===8){panel.style.display='none';if(typeof window.wyBizPlayOpen==='function'){try{window.wyBizPlayOpen(i===8?'vip':PLAY[i])}catch(e){console.error('biz play',e)}}return}if(i!==9){panel.style.display='none';return}render();panel.style.display='block';fit()},hide(){panel.style.display='none'}};
}
