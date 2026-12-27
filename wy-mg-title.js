/* v631 知識島關卡名稱（陳老闆 12-11 定案：亮版魔法陣徽章＋魔法感）
   12-26 陳老闆核可質感版：事務所深藍＋細金框、Logo 放大、Logo 後金色勳章光芒（固定不動）、中文版中文名下加英文小字、英文版只放英文名（太長自動縮小，不超出框）；
   拿掉一直轉的兩層魔法陣和掃光，記憶體比原本更少。全部是網頁元素，不進 3D */
(function(){
 var t=document.getElementById('tag');if(!t||t.__wyt)return;t.__wyt=1;
 var name=(t.textContent||'').trim();var pg=(location.pathname.split('/').pop()||'');var isEN=/\.en\.html$/.test(pg);var k=(pg.match(/wy-mg-s-([a-z]+)/)||[])[1]||'';var EN={forest:'BLOSSOM PATH',beach:'SUNSET BEACH',ice:'CRYSTAL CASTLE',cake:'CAKE MARKET',rainbow:'RAINBOW FALLS',gear:'CLOCKWORK TOWER',undersea:'UNDERSEA LIBRARY',potion:'POTION LAB',observ:'STAR OBSERVATORY',skytower:'SKY TOWER',western:'WILD WEST TOWN',ruins:'BAMBOO SANCTUARY',train:'STARLIGHT EXPRESS',toyshop:'CLOCKWORK TOY SHOP',mirror:'HALL OF MIRRORS',balloon:'BALLOON HARBOR',fcny:'LUNAR NEW YEAR',fval:'VALENTINE',fduan:'DRAGON BOAT FESTIVAL',fqixi:'QIXI FESTIVAL',fmoon:'MID-AUTUMN FESTIVAL',fxmas:'CHRISTMAS'};var CJK=/[\u3400-\u9fff]/;var tc=function(x){return x.toLowerCase().replace(/(^|[\s-])([a-z])/g,function(m,p,c){return p+c.toUpperCase()})};if(isEN&&CJK.test(name)&&EN[k])name=tc(EN[k]);/* 英文版頁面若名稱還是中文，用英文名 */var en=(isEN||!CJK.test(name))?'':(EN[k]||'');/* 中文名下才加英文小字；名稱本身是英文（例如 Sunset）就不重複 */
 var G='linear-gradient(180deg,#FFF1C0,#E9C46A 45%,#B8862E 75%,#F3D27A)';
 var css='html body #tag{position:absolute;top:66px;left:50%;right:auto;width:1000px;height:230px;margin-left:-500px;font-size:0;letter-spacing:0;-webkit-text-stroke:0;text-shadow:none;color:transparent;pointer-events:none}'
 +'#tag .wc{position:absolute;left:127px;top:30px;width:870px;height:166px;box-sizing:border-box;border-radius:83px;border:5px solid transparent;background:linear-gradient(180deg,rgba(36,58,100,.95),rgba(26,43,76,.95) 55%,rgba(18,31,58,.96)) padding-box,'+G+' border-box;box-shadow:0 8px 16px rgba(11,23,48,.42)}'
 +'#tag .wc:after{content:"";position:absolute;inset:8px;border-radius:72px;border:2px solid rgba(233,196,106,.7)}'
 +'#tag .wn{position:absolute;left:222px;top:30px;width:765px;height:166px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;white-space:nowrap}'
 +'#tag .wn b{display:inline-block;font:900 70px/1 WYRound,sans-serif;letter-spacing:12px;margin-right:-12px;color:#FFF6DC;text-shadow:0 2px 0 #0E1A33,0 0 16px rgba(233,196,106,.5)}'
 +'#tag .wn i{font:800 22px/1 WYRound,sans-serif;font-style:normal;letter-spacing:9px;margin-right:-9px;color:#E9C46A}'
 +'#tag .wd{position:absolute;left:0;top:2px;width:222px;height:222px;box-sizing:border-box;border-radius:50%;border:5px solid transparent;background:radial-gradient(circle at 50% 40%,#2E4C8C,#1A2B4C 72%) padding-box,'+G+' border-box;box-shadow:0 8px 16px rgba(11,23,48,.42)}'
 +'#tag .wm{position:absolute;left:0;top:0;width:212px;height:212px}'
 +'#tag .wl{position:absolute;left:50%;top:50%;width:146px;height:146px;margin:-73px 0 0 -73px;border-radius:50%;background:#FFF8E6 url(office-logo-256.png) center/134px no-repeat;box-shadow:0 0 0 3px #E9C46A,0 0 0 6px #1A2B4C,0 0 0 8px rgba(233,196,106,.8),0 0 22px rgba(255,215,120,.55)}'
 +'#tag .wt{position:absolute;width:34px;height:34px;animation:wytT 1.6s ease-in-out infinite}'
 +'@keyframes wytT{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1.1)}}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var S='<svg viewBox="-10 -10 20 20" width="34" height="34"><path d="M0-9 2-2 9 0 2 2 0 9-2 2-9 0-2-2Z" fill="#F3D27A"/></svg>';
 t.textContent='';
 t.innerHTML='<div class="wc"></div><div class="wd"><svg class="wm" viewBox="-106 -106 212 212"><defs><linearGradient id="wg" x1="0" y1="-1" x2="0" y2="1"><stop offset="0" stop-color="#FFF1C0"/><stop offset=".45" stop-color="#E9C46A"/><stop offset=".8" stop-color="#B8862E"/><stop offset="1" stop-color="#F3D27A"/></linearGradient></defs><polygon points="0.0,-99.0 15.6,-78.5 34.4,-83.1 44.4,-66.5 70.0,-70.0 66.5,-44.4 83.1,-34.4 78.5,-15.6 99.0,-0.0 78.5,15.6 83.1,34.4 66.5,44.4 70.0,70.0 44.4,66.5 34.4,83.1 15.6,78.5 0.0,99.0 -15.6,78.5 -34.4,83.1 -44.4,66.5 -70.0,70.0 -66.5,44.4 -83.1,34.4 -78.5,15.6 -99.0,0.0 -78.5,-15.6 -83.1,-34.4 -66.5,-44.4 -70.0,-70.0 -44.4,-66.5 -34.4,-83.1 -15.6,-78.5" fill="url(#wg)" stroke="#8A6424" stroke-width="1"/><circle r="84" fill="#1A2B4C"/></svg><div class="wl"></div></div><div class="wn"><b></b>'+(en?'<i></i>':'')+'</div>'
  +'<div class="wt" style="left:958px;top:12px">'+S+'</div><div class="wt" style="left:990px;top:156px;animation-delay:.8s">'+S+'</div>';
 t.querySelector('.wn b').textContent=name;if(en)t.querySelector('.wn i').textContent=en;
 if(isEN){t.classList.add('en');var B=t.querySelector('.wn b');B.style.fontSize='62px';B.style.letterSpacing='4px';B.style.marginRight='-4px';var fs=62;var fit=function(){while(B.scrollWidth>680&&fs>34){fs-=2;B.style.fontSize=fs+'px'}};fit();try{(document.fonts&&document.fonts.ready||Promise.resolve()).then(function(){fs=62;B.style.fontSize='62px';fit()})}catch(e){}}
 t.setAttribute('aria-label',name);
})();
