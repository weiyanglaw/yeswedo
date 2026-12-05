/* v528 全站字型：畫布（3D 招牌、立牌、分享圖等）一律改用 WYRound；已指定 WYMing／WYHand 的不動 */
(function(){
 try{
  var P=CanvasRenderingContext2D.prototype,d=Object.getOwnPropertyDescriptor(P,'font');
  if(d&&d.set&&!P.__wyFont){P.__wyFont=1;
   Object.defineProperty(P,'font',{configurable:true,get:function(){return d.get.call(this)},set:function(v){
    try{if(typeof v==='string'&&!/WYRound|WYMing|WYHand/.test(v)){v=v.replace(/^((?:[^,]*?\s)?\d+(?:\.\d+)?(?:px|pt|em|rem)(?:\/\S+)?\s+)/,'$1WYRound,')}}catch(e){}
    d.set.call(this,v)}})}
 }catch(e){}
 var ok=false;
 window.wyFontsReady=new Promise(function(res){
  var done=function(){if(!ok){ok=true;res()}};setTimeout(done,3500);
  try{Promise.all(['500 16px WYRound','800 16px WYRound'].map(function(f){return Promise.all([document.fonts.load(f,'德威陽有法度'),document.fonts.load(f,'丑丘丙亞亥偉傍兀勸匠卯君嘰嚕囍囪坊坑坤坨坩堝壟壬奢妃妝娃寅屈屑巳庚廄廈彗惶戊戌拴捆捍掀掠撒敦斑晰晷桔梨梭棋棗棧汽泉泊洛液渾溜灌炫烙焰煞煤燃燭牧犬獄獠獸琉琺瑯璧畔瘤癸盛碑碧磨礦禧穀穹箔篝簇簧粒粿糞綢綵缽羅翔腹舖艾芭芯苔苞茲莊菖菱葫蔔蕾薩蘆蘚蘿蝠蝦裊誼諒賀蹟躍輻轅轍辰迪酉酥醣鉗鉚鋒鑄閣閩陀隧鞍鞦韆頒駝鬼魟魷鯉鳳鳶鴉鵡鷹鸚黎龕')])})).then(done,done)}catch(e){done()}
 });
})();
