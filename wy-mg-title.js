/* v631 知識島關卡名稱（陳老闆 12-11 定案：亮版魔法陣徽章＋魔法感）
   全部是網頁元素：不進 3D、不另載大圖；動畫只動位置與透明度（不重畫），記憶體不到 0.1MB */
(function(){
 var t=document.getElementById('tag');if(!t||t.__wyt)return;t.__wyt=1;
 var name=(t.textContent||'').trim();
 var G='linear-gradient(180deg,#FFF1C0,#E9C46A 45%,#B8862E 75%,#F3D27A)';
 var css='html body #tag{position:absolute;top:66px;left:50%;right:auto;width:1000px;height:230px;margin-left:-500px;text-align:left;font-size:0;letter-spacing:0;-webkit-text-stroke:0;text-shadow:none;color:transparent;pointer-events:none}'
 +'#tag .wc{position:absolute;left:127px;top:30px;width:870px;height:166px;box-sizing:border-box;border-radius:83px;border:7px solid transparent;background:linear-gradient(180deg,rgba(91,75,184,.86),rgba(46,76,140,.8) 55%,rgba(29,58,110,.86)) padding-box,'+G+' border-box;box-shadow:0 8px 16px rgba(11,23,48,.42);overflow:hidden;transform:translateZ(0)}'
 +'#tag .wc:after{content:"";position:absolute;inset:7px;border-radius:70px;border:3px solid rgba(255,231,168,.35)}'
 +'#tag .ws{position:absolute;top:-20px;left:0;width:190px;height:210px;background:linear-gradient(90deg,rgba(255,246,208,0),rgba(255,246,208,.5),rgba(255,246,208,0));transform:translateX(-300px) skewX(-20deg);animation:wytS 5s ease-in-out .6s infinite;will-change:transform}'
 +'@keyframes wytS{0%{transform:translateX(-300px) skewX(-20deg)}32%,100%{transform:translateX(1100px) skewX(-20deg)}}'
 +'#tag .wn{position:absolute;left:222px;top:47px;/* 12-12 陳老闆：標籤裡的字偏上 → 往下 17px，上下置中（實測像素） */width:775px;height:166px;line-height:166px;text-align:center;white-space:nowrap;font:900 83px WYRound,sans-serif;letter-spacing:8px;color:#FFFBEE;-webkit-text-stroke:8px #1A2B4C;paint-order:stroke fill;text-shadow:0 0 20px rgba(140,230,255,.85)}'
 +'#tag .wd{position:absolute;left:0;top:2px;width:222px;height:222px;box-sizing:border-box;border-radius:50%;border:7px solid transparent;background:radial-gradient(circle at 50% 40%,#3C5FA8,#1D3A6E 70%) padding-box,'+G+' border-box;box-shadow:0 8px 16px rgba(11,23,48,.42)}'
 +'#tag .wr{position:absolute;left:-7px;top:-7px;width:222px;height:222px;animation:wytR 14s linear infinite;will-change:transform}#tag .wr2{animation-direction:reverse;animation-duration:20s}'
 +'@keyframes wytR{to{transform:rotate(360deg)}}'
 +'#tag .wl{position:absolute;left:78px;top:78px;width:66px;height:66px;margin:-7px 0 0 -7px;border-radius:50%;background:#FFF8E6 url(office-logo-64.png) center/56px no-repeat}'
 +'#tag .wt{position:absolute;width:40px;height:40px;animation:wytT 1.4s ease-in-out infinite;will-change:transform,opacity}'
 +'@keyframes wytT{0%,100%{opacity:.2;transform:scale(.6)}50%{opacity:1;transform:scale(1.2)}}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var S='<svg viewBox="-10 -10 20 20" width="40" height="40"><path d="M0-9 2-2 9 0 2 2 0 9-2 2-9 0-2-2Z" fill="#FFF3C4"/></svg>';
 var Q='<svg class="wr" viewBox="-111 -111 222 222"><g fill="none" stroke="#FFE7A8" stroke-width="3"><rect x="-53" y="-53" width="106" height="106"/><rect x="-53" y="-53" width="106" height="106" transform="rotate(45)"/></g></svg>'
  +'<svg class="wr wr2" viewBox="-111 -111 222 222"><circle r="89" fill="none" stroke="#FFE7A8" stroke-width="3" stroke-dasharray="9 9"/></svg>';
 t.textContent='';
 t.innerHTML='<div class="wc"><div class="ws"></div></div><div class="wd">'+Q+'<div class="wl"></div></div><div class="wn"></div>'
  +'<div class="wt" style="left:955px;top:8px">'+S+'</div><div class="wt" style="left:994px;top:152px;animation-delay:.7s">'+S+'</div><div class="wt" style="left:214px;top:22px;width:26px;height:26px;animation-delay:.35s">'+S.replace(/40/g,'26')+'</div>';
 t.querySelector('.wn').textContent=name;
 t.setAttribute('aria-label',name);
})();
