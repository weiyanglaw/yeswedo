/* v509 2 樓四個遊戲（陳老闆 11-21 定稿）：夢奇奇桌＝LINE 秒回、薪水掌門人桌＝三點半、哈姆太郎桌＝海報、德威陽漫畫＝紀錄片放映廳。
   遊戲放在獨立頁，點了才載入；關閉就整個移除，記憶體立刻還回去。
   v514：同一套外框也用在 2 樓影印機（wy-2f-printer.html）、茶水間彈珠台／貪食蛇（wy-tea-games.html）、八卦沙發（wy-tea-gossip.html）。 */
(function(){
 let ov=null;
 function close(){if(!ov)return;try{window.wyComicBadgeRefresh&&window.wyComicBadgeRefresh()}catch(e){}const f=ov.querySelector('iframe');try{f.src='about:blank'}catch(e){}ov.remove();ov=null;if(window.__wy2fPaused){window.__wy2fPaused=0;window.__wyPause3D=false}try{window.wySfx&&window.wySfx('tap')}catch(e){}}
 function open(src,title){if(ov)close();ov=document.createElement('div');ov.id='wy2fOv';
  ov.style.cssText='position:fixed;inset:0;z-index:9000;background:rgba(11,31,47,.55);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .2s';
  const f=document.createElement('iframe');/* 12-11 三線 v591：遊戲頁（60～130 萬字的單檔）跟城堡同一條主執行緒解析，原本一建框就開始讀，讀完前一格都畫不出來，點了要 1～2 秒以上才看得到視窗；改成外框先畫出來、淡入交給合成器，下一格才開始讀遊戲頁 */const my=ov;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(ov===my)f.src=src})); /* v513：參數放在 # 後面，網址固定，背景先下載的檔案才用得到 */f.allow='autoplay';f.title=title||'Wei & Yang Interactive';
  f.style.cssText='border:0;background:transparent;width:min(440px,96vw);height:min(calc(86dvh),800px);color-scheme:normal;opacity:0;transform:scale(.96);transition:opacity .2s ease,transform .2s ease';/* 12-26 陳老闆（全島統一）：互動視窗一律在正中間淡入＋輕微放大 0.2 秒；頁面讀好、字型與版面定位後才出現，不會先在上面或下面再跳到定位 */let shown=0;const show=()=>{if(shown||ov!==my)return;shown=1;f.style.opacity='1';f.style.transform='none'};f.addEventListener('load',()=>{if(!f.src||f.src==='about:blank'||shown)return;try{const d=f.contentDocument;if(d&&d.head){const st=d.createElement('style');st.textContent='#wyGos{animation:none!important}';d.head.appendChild(st)}const fr=d&&d.fonts&&d.fonts.ready;(fr||Promise.resolve()).then(()=>requestAnimationFrame(()=>requestAnimationFrame(show)),show)}catch(e){show()}});setTimeout(show,2500);
  ov.appendChild(f);ov.addEventListener('click',e=>{if(e.target===ov)close()});document.body.appendChild(ov);requestAnimationFrame(()=>ov.style.opacity='1');/* 12-10 陳老闆：遊戲／漫畫全螢幕開著時，後面的城堡暫停不畫（省手機顯示晶片與電力；城堡加漫畫同時畫，測試時會當掉），關掉馬上恢復 */setTimeout(()=>{if(ov&&!window.__wyPause3D){window.__wyPause3D=true;window.__wy2fPaused=1}},260);
  try{window.wySfx&&window.wySfx('tap')}catch(e){}}
 window.wy2fOpen=function(g){open('wy-2f-games.en.html?v=963e#embed=1&g='+g,'Wei & Yang 2F Games')};
 window.wyPageOpen=function(page,g){/* 12-11 二線 v601：內容改過的頁面用各自的新版本號（同一頁全站只用一種版本號），其餘照舊 577 */const U=['wy-2f-printer.en.html?v=963e','wy-tea-games.en.html?v=963e','wy-tea-gossip.en.html?v=963e','wy-comic.en.html?v=963e'].find(u=>u.split('?')[0]===page);open((U||page+'?v=577')+'#embed=1'+(g!=null?'&g='+g:''),'Wei & Yang Interactive')};
 window.addEventListener('message',e=>{if(e.data==='wy2fClose')close();if(e.data==='wyComicProgress'){try{window.wyComicBadgeRefresh&&window.wyComicBadgeRefresh()}catch(err){}}});
 window.wy2fClose=close;
})();
