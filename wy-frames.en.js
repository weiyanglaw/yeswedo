const _TD=new Date(Date.now()+8*3600e3),_Y=_TD.getUTCFullYear(),_M=_TD.getUTCMonth()+1,_D=_TD.getUTCDate();
const _CN=n=>{const d='〇一二三四五六七八九';if(n<10)return d[n];if(n<20)return '十'+(n%10?d[n%10]:'');return d[Math.floor(n/10)]+'十'+(n%10?d[n%10]:'')};const _CY=String(_Y-1911).split('').map(c=>'〇一二三四五六七八九'[+c]).join('');

const C=document.createElement('canvas');C.width=1080;C.height=1350;const g=C.getContext('2d'),W=1080,H=1350;const _ENDATE=new Date(_Y,_M-1,_D).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});/* EN fit: English never wider than the Chinese it replaces (x1.2), and never off the canvas */const _ZH={"WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・": "德威陽・有法度・YES WE DO・德威陽・有法度・YES WE DO・德威陽・有法度・YES WE DO・德威陽・有法度・YES WE DO・", "WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・": "德威陽・有法度・YES WE DO・德威陽・有法度・YES WE DO・德威陽・有法度・YES WE DO・", "WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・": "德威陽・有法度・YES WE DO・德威陽・有法度・YES WE DO・", "・WEI & YANG・YES WE DO・WEI & YANG・YES WE DO": "・有法度・YES WE DO・有法度・YES WE DO", "Wei & Yang": "德威陽島", "Wei & Yang Islands: A Magic Page": "德威陽島　魔法的一頁", "Chapter One": "第一章", "Welcome to the Islands": "來到德威陽島", "From this page on,": "從這一頁開始", "YES, YOU DO!": "你也有法度了", "The Islands’ Book of Magic": "德威陽島的魔法書", "Wei & Yang Islands": "德威陽島　留念", "TO: Lawlander ": "TO：島民 ", "FROM: Wei & Yang International Law Firm": "FROM：德威陽國際法律事務所", "A Letter from the Islands": "一封來自德威陽島的信", "Mirror, mirror, who knows the law?": "魔鏡魔鏡　誰最懂法律？", "The mirror says: ": "魔鏡說：當然是　", " stepped through the Star Gate": "　穿過了星光門", "Welcome to the Wei & Yang Islands": "歡迎來到德威陽島", "Weighed fairly on the scales:": "經天秤公正秤量", " is way over the cuteness limit": "的可愛　嚴重超重", "Wei & Yang Lawlander Certificate": "德威陽島　島民認證", "This certifies that ": "茲證明　", "visited the Wei & Yang Islands. Photo proof, no take-backs.": "確實到過德威陽島　照片為證　賴不掉", "Valid on every island, forever. Come back anytime.": "本認證效力及於全島　永久有效　歡迎常回來", "CERTIFICATE": "獎　　狀", "Lawlander ": "島民　", "": "　君", "for outstanding play in the Lawgic Challenge": "在德威陽島魔法律挑戰中　表現優異", "is hereby awarded this certificate": "特頒此狀　以資鼓勵", "Gacha Certificate No. LUCKY": "扭蛋字第　好運　號", "One turn of the gacha, heart and soul": "扭蛋機前　一扭入魂", "wins the Luckiest Hand of the Day award": "榮獲「今日手氣最旺」獎", "Luck duly recorded. See you tomorrow!": "好運已依法存證　歡迎明天再來", "Presented by": "頒獎人", "GACHA": "扭蛋", "OK": "認證", "Valid on every island. Show it off as often as you like.": "本狀全島通用　可向親朋好友炫耀　次數不限", "The Islands’ Treasure Chest": "德威陽島的寶箱", "YES, WE DO! Moment": "有法度時刻", ": Island Visit》": "　登島紀念》", "《Island Visit》": "《登島紀念》", "Wei & Yang Museum Collection | Priceless": "德威陽美術館　典藏　｜　無價", "WEI & YANG ISLAND WEEKLY　|　WINTER 2026　|　SPECIAL ISSUE": "WEI & YANG ISLAND WEEKLY　｜　2026 冬季號　｜　有法度特刊", "COVER STAR": "本期封面人物", "EXCLUSIVE": "獨家", ": I came to look around and fell in love": "：我只是來逛逛，卻愛上了這座島", "SIX ISLANDS": "六島走透透", "How to see all six in one day": "一天之內踏遍六座島的秘訣", "Most Law-Savvy": "今年最懂法律", "Lawlander of the Year": "的島民", "YES, WE DO! Cup": "有法度盃", "Champion Lawlander ": "冠軍島民　", "GOLDEN CODE": "六 法 金 典", "Island Treasure": "鎮島之寶", "　Digital oil": "　數位油彩", "Wei & Yang Museum　Permanent Collection": "德威陽美術館　永久典藏", "Wei & Yang Museum": "德威陽美術館", "Permanent Collection": "永久典藏", "YES WE DO": "有法度", "WEI & YANG　THE MOVIE": "YES, WE DO!　THE MOVIE", " in a leading role": "　領銜主演", "Now showing on every island": "德威陽島　全島熱映中", "Produced by Wei & Yang International Law Firm　Camera: Six Island Cams　Thanks: every Lawlander": "出品｜德威陽國際法律事務所　　攝影｜六島相機　　特別感謝｜每一位島民", "YES, WE DO!": "開卷有法度", "MINE": "收藏", "Special": "特別版", "Wei & Yang Lawlander Passport": "德威陽島　島民護照", "HOLDER": "持照人　HOLDER", "Wei & Yang TV": "德威陽電視台", "LIVE": "連線", "Attorney Pochun Lin, Wei & Yang": "德威陽 林柏均律師", "Premiere": "首播紀念", "Wei & Yang Lawlander ": "德威陽島民　", " made the news!": "　登上新聞了！", "Reporting live from the Wei & Yang Islands": "本台記者　德威陽群島現場報導", "Leave legal problems to the pros. YES, WE DO!": "法律問題交給專業，生活就能「有法度」", "NEWS": "快訊", "Exclusive": "本店限定", "Wei & Yang International Law Firm": "德威陽國際法律事務所", "Lawlander": "島民"};{const _f=g.fillText.bind(g),_s=g.strokeText.bind(g);const fit=(t,x,m)=>{if(m!==undefined)return m;t=String(t);let w=1e9;const z=_ZH[t];if(z)w=Math.max(g.measureText(z).width*1.2,60);const a=g.textAlign,c=C.width;let e;if(a==='center')e=2*Math.min(x,c-x)-24;else if(a==='right'||a==='end')e=x-12;else e=c-x-12;const tr=g.getTransform();if(tr.a!==1||tr.b!==0||tr.e!==0||tr.f!==0)e=1e9;w=Math.min(w,e);return g.measureText(t).width>w?w:undefined};g.fillText=(t,x,y,m)=>{m=fit(t,x,m);m===undefined?_f(t,x,y):_f(t,x,y,m)};g.strokeText=(t,x,y,m)=>{m=fit(t,x,m);m===undefined?_s(t,x,y):_s(t,x,y,m)}}let NM='Lawlander',DT='';
const IM={};const load=(k,s)=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r()};i.src=s});
const SERIF='WYRound,"Noto Serif CJK TC",serif',SANS='WYRound,"Noto Sans CJK TC",sans-serif',NAVY='#1A2750';
const GOLD=[['#7A4E14',0],['#E9C878',.18],['#FFF6D6',.32],['#C99A44',.48],['#FBE3A0',.64],['#9A6A22',.82],['#E6C068',1]];
const SILVER=[['#6E7890',0],['#DDE5F0',.22],['#FFFFFF',.36],['#AEB9CC',.52],['#F0F4FA',.7],['#7E889C',1]];
const ROSE=[['#9C5866',0],['#F2C6CC',.22],['#FFF0EE',.36],['#D9909A',.52],['#F7D6D6',.7],['#94505E',1]];
const IRI=[['#9FE8FF',0],['#E6D2FF',.2],['#FFFFFF',.35],['#FFD6EC',.5],['#C8F6FF',.68],['#D7C2FF',.85],['#AEEBFF',1]];
const ICOL=['#4A73C9','#E08A34','#2FA866','#C9507A','#8A55C4','#22A8BC'];
function grad(x0,y0,x1,y1,st){const gr=g.createLinearGradient(x0,y0,x1,y1);st.forEach(([k,s])=>gr.addColorStop(s,k));return gr}
function shade(hex,amt){const n=parseInt(hex.slice(1),16);let r=n>>16,gg=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(amt>0?v+(255-v)*amt:v*(1+amt))));return `rgb(${f(r)},${f(gg)},${f(b)})`}
let MASK;function mkMask(){const c=document.createElement('canvas');c.width=IM.logo.width;c.height=IM.logo.height;const x=c.getContext('2d');x.drawImage(IM.logo,0,0);const d=x.getImageData(0,0,c.width,c.height),a=d.data;for(let i=0;i<a.length;i+=4){const l=(a[i]+a[i+1]+a[i+2])/3,s=Math.max(a[i],a[i+1],a[i+2])-Math.min(a[i],a[i+1],a[i+2]);a[i+3]=255*Math.min(1,Math.max(0,(235-l)/70+s/90))}x.putImageData(d,0,0);MASK=c}
const TC={};function tint(st,key){if(TC[key])return TC[key];const fc=document.createElement('canvas');fc.width=MASK.width;fc.height=MASK.height;const x=fc.getContext('2d');x.drawImage(MASK,0,0);x.globalCompositeOperation='source-in';const gr=x.createLinearGradient(0,0,fc.width,fc.height);st.forEach(([k,s])=>gr.addColorStop(s,k));x.fillStyle=gr;x.fillRect(0,0,fc.width,fc.height);return TC[key]=fc}
function logoAt(cx,cy,w,st=GOLD,key='g'){const h=w*MASK.height/MASK.width;g.drawImage(tint(st,key),cx-w/2,cy-h/2,w,h)}
const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
function T(t,x,y,font,col,al='center'){g.font=font;g.fillStyle=col;g.textAlign=al;g.fillText(t,x,y)}
function foilT(t,x,y,font,st=GOLD,al='center',sh='rgba(10,20,40,.45)'){g.font=font;g.textAlign=al;const w=g.measureText(t).width,sz=parseInt(font.match(/(\d+)px/)[1]);const x0=al==='center'?x-w/2:x;if(sh){g.fillStyle=sh;g.fillText(t,x+2,y+3)}g.fillStyle=grad(x0,y-sz,x0+w,y,st);g.fillText(t,x,y)}
let sd=5;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;
let PX=112,PY=112,PW=856,PH=964;
function photo(r=26,shape){g.save();g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=26;g.shadowOffsetY=10;(shape||(()=>rr(PX,PY,PW,PH,r)))();g.fillStyle='#000';g.fill();g.restore();g.save();(shape||(()=>rr(PX,PY,PW,PH,r)))();g.clip();const p=IM.photo,s=Math.max(PW/p.width,PH/p.height);g.drawImage(p,PX+(PW-p.width*s)/2,PY+(PH-p.height*s)/2,p.width*s,p.height*s);g.restore()}
function band(x,y,w,h,r,t,st=GOLD){g.save();g.lineWidth=t+4;g.strokeStyle='rgba(30,18,4,.45)';rr(x+1,y+3,w,h,r);g.stroke();g.lineWidth=t;g.strokeStyle=grad(x,y,x+w,y+h,st);rr(x,y,w,h,r);g.stroke();g.lineWidth=1.6;g.strokeStyle='rgba(255,255,255,.85)';rr(x-t/2+1.5,y-t/2+1.5,w+t-3,h+t-3,r+t/2-1.5);g.stroke();g.strokeStyle='rgba(70,40,5,.55)';rr(x+t/2-1,y+t/2-1,w-t+2,h-t+2,Math.max(2,r-t/2));g.stroke();g.restore()}
// 刻紋帶：金帶上的細密斜紋（讓邊框不只是線）
function knurl(x,y,w,h,r,t,st=GOLD){band(x,y,w,h,r,t,st);g.save();g.lineWidth=t-4;g.strokeStyle='rgba(0,0,0,0)';rr(x,y,w,h,r);g.save();g.lineWidth=t-4;g.globalCompositeOperation='source-atop';g.restore();g.restore();
 g.save();g.setLineDash([2,5]);g.lineWidth=t*.55;g.strokeStyle='rgba(90,55,10,.35)';rr(x,y,w,h,r);g.stroke();g.restore()}
function gem(x,y,r,c,bez=GOLD){g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=8;g.shadowOffsetY=3;g.beginPath();g.arc(x,y,r+4.5,0,7);g.fillStyle=grad(x-r,y-r,x+r,y+r,bez);g.fill();g.restore();
 for(let k=0;k<8;k++){const a0=k/8*Math.PI*2+Math.PI/8,a1=a0+Math.PI/4;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a0)*r,y+Math.sin(a0)*r);g.lineTo(x+Math.cos(a1)*r,y+Math.sin(a1)*r);g.closePath();g.fillStyle=shade(c,[.35,.15,-.1,-.35,-.25,-.05,.2,.45][k]);g.fill()}
 g.beginPath();for(let k=0;k<8;k++){const a=k/8*Math.PI*2+Math.PI/8;g.lineTo(x+Math.cos(a)*r*.52,y+Math.sin(a)*r*.52)}g.closePath();g.fillStyle=shade(c,.2);g.fill();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1;g.stroke();
 g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.ellipse(x-r*.32,y-r*.38,r*.22,r*.12,-.6,0,7);g.fill();g.restore()}
function pearl(x,y,r,c1='#FFFFFF',c2='#EADFCF'){const gr=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);gr.addColorStop(0,c1);gr.addColorStop(.6,c2);gr.addColorStop(1,'rgba(110,90,70,.95)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function spark(x,y,r,c='#FFF6D6'){g.fillStyle=c;g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x+r*.1,y-r*.1,x+r,y);g.quadraticCurveTo(x+r*.1,y+r*.1,x,y+r);g.quadraticCurveTo(x-r*.1,y+r*.1,x-r,y);g.quadraticCurveTo(x-r*.1,y-r*.1,x,y-r);g.fill()}
function dust(n,c,area){for(let i=0;i<n;i++){const x=rnd()*W,y=rnd()*H;if(area&&x>PX+20&&x<PX+PW-20&&y>PY+20&&y<PY+PH-20)continue;const r=rnd();if(r<.12)spark(x,y,5+rnd()*8,c);else{g.fillStyle=c;g.globalAlpha=.5+rnd()*.5;g.beginPath();g.arc(x,y,.8+rnd()*2.2,0,7);g.fill();g.globalAlpha=1}}}
function bubble(x,y,r){g.save();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.8;g.beginPath();g.arc(x,y,r,0,7);g.stroke();const gr=g.createRadialGradient(x-r*.3,y-r*.3,1,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.35)');gr.addColorStop(.7,'rgba(255,255,255,.04)');gr.addColorStop(1,'rgba(190,240,255,.3)');g.fillStyle=gr;g.fill();g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.ellipse(x-r*.4,y-r*.42,r*.22,r*.12,-.7,0,7);g.fill();g.restore()}
function medal(x,y,r,disc=NAVY,st=GOLD,key='g'){g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=12;g.shadowOffsetY=4;g.beginPath();g.arc(x,y,r+7,0,7);g.fillStyle=grad(x-r,y-r,x+r,y+r,st);g.fill();g.restore();
 g.beginPath();g.arc(x,y,r,0,7);const dg=g.createRadialGradient(x-r*.3,y-r*.3,1,x,y,r);dg.addColorStop(0,shade(disc,.25));dg.addColorStop(1,disc);g.fillStyle=dg;g.fill();
 g.strokeStyle=grad(x-r,y-r,x+r,y+r,st);g.lineWidth=1.5;g.beginPath();g.arc(x,y,r-6,0,7);g.stroke();for(let k=0;k<24;k++){const a=k/24*Math.PI*2;g.fillStyle=grad(x-r,y-r,x+r,y+r,st);g.beginPath();g.arc(x+Math.cos(a)*(r+3.5),y+Math.sin(a)*(r+3.5),1.6,0,7);g.fill()}
 logoAt(x,y+1,r*1.3,st,key)}
function scroll(x,y,sx,sy,s,st=GOLD){g.save();g.translate(x,y);g.scale(sx*s,sy*s);g.lineCap='round';const gs=grad(0,0,150,150,st);
 const P=(lw,f)=>{g.strokeStyle='rgba(40,22,4,.4)';g.lineWidth=lw+3;g.save();g.translate(1.5,2.5);f();g.stroke();g.restore();g.strokeStyle=gs;g.lineWidth=lw;f();g.stroke()};
 P(9,()=>{g.beginPath();g.moveTo(0,160);g.bezierCurveTo(0,64,64,0,160,0)});
 P(5,()=>{g.beginPath();g.moveTo(34,128);g.bezierCurveTo(30,72,72,30,128,34)});
 P(5,()=>{g.beginPath();g.arc(56,56,20,Math.PI*.1,Math.PI*1.9)});
 P(4,()=>{g.beginPath();g.moveTo(74,46);g.bezierCurveTo(102,24,132,50,108,70);g.bezierCurveTo(98,78,88,68,96,62)});
 P(4,()=>{g.beginPath();g.moveTo(46,74);g.bezierCurveTo(24,102,50,132,70,108);g.bezierCurveTo(78,98,68,88,62,96)});
 P(3,()=>{g.beginPath();g.moveTo(130,10);g.quadraticCurveTo(150,22,176,12)});P(3,()=>{g.beginPath();g.moveTo(10,130);g.quadraticCurveTo(22,150,12,176)});
 g.restore()}
// 品牌牌匾
function plaque(y,o={}){const st=o.st||GOLD,w=o.w||640,h=96,x=W/2-w/2;
 g.save();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=16;g.shadowOffsetY=6;g.beginPath();g.moveTo(x+40,y-h/2);g.lineTo(x+w-40,y-h/2);g.quadraticCurveTo(x+w,y-h/2,x+w+18,y);g.quadraticCurveTo(x+w,y+h/2,x+w-40,y+h/2);g.lineTo(x+40,y+h/2);g.quadraticCurveTo(x,y+h/2,x-18,y);g.quadraticCurveTo(x,y-h/2,x+40,y-h/2);g.closePath();
 const pg=g.createLinearGradient(0,y-h/2,0,y+h/2);pg.addColorStop(0,o.bg1||'#25356E');pg.addColorStop(1,o.bg2||'#121B44');g.fillStyle=pg;g.fill();g.restore();g.lineWidth=4;g.strokeStyle=grad(x,y-h/2,x+w,y+h/2,st);g.stroke();
 medal(x+30,y,44,o.disc||NAVY,st,o.key||'g');
 foilT('Wei & Yang',x+96,y+2,'900 46px '+SERIF,o.tst||GOLD,'left','rgba(0,0,0,.4)');
 T('yeswedo.weiandyang.com',x+98,y+36,'700 22px '+SANS,o.sub||'#E9D7A8','left');
 T('YES, WE DO!',x+w-20,y+36,'italic 700 20px '+SERIF,o.sub||'#E9D7A8','right')}
// 可愛小物
function book(x,y,s,rot,c){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle=shade(c,-.3);rr(-34,-24,68,48,4);g.fill();g.fillStyle='#FFF8E6';g.beginPath();g.moveTo(0,-20);g.quadraticCurveTo(-16,-28,-30,-20);g.lineTo(-30,18);g.quadraticCurveTo(-16,10,0,18);g.quadraticCurveTo(16,10,30,18);g.lineTo(30,-20);g.quadraticCurveTo(16,-28,0,-20);g.fill();g.strokeStyle='#D8C9A8';g.lineWidth=1;for(let k=0;k<4;k++){g.beginPath();g.moveTo(-24,-10+k*7);g.lineTo(-6,-10+k*7);g.moveTo(6,-10+k*7);g.lineTo(24,-10+k*7);g.stroke()}g.fillStyle=grad(-4,-24,4,24,GOLD);g.fillRect(-1.5,-20,3,38);g.restore()}
function bottle(x,y,s,c,shape=0){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(255,255,255,.35)';g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=2.5;g.beginPath();if(shape==0){g.moveTo(-8,-40);g.lineTo(-8,-18);g.bezierCurveTo(-34,-8,-34,34,0,36);g.bezierCurveTo(34,34,34,-8,8,-18);g.lineTo(8,-40)}else{g.moveTo(-7,-44);g.lineTo(-7,-22);g.lineTo(-24,30);g.quadraticCurveTo(0,40,24,30);g.lineTo(7,-22);g.lineTo(7,-44)}g.closePath();g.fill();g.stroke();
 g.save();g.clip();const lg=g.createLinearGradient(0,0,0,36);lg.addColorStop(0,shade(c,.35));lg.addColorStop(1,shade(c,-.25));g.fillStyle=lg;g.fillRect(-40,2,80,40);g.fillStyle='rgba(255,255,255,.6)';[[-8,12,3],[6,20,2.4],[2,6,1.8]].forEach(([a,b,r])=>{g.beginPath();g.arc(a,b,r,0,7);g.fill()});g.restore();
 g.fillStyle=grad(-10,-50,10,-40,GOLD);rr(-10,-52,20,12,3);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.ellipse(-12,0,3,10,.2,0,7);g.fill();g.restore()}
function cloud(x,y,s,c='#FFFFFF'){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.shadowColor='rgba(120,80,120,.25)';g.shadowOffsetY=6;g.shadowBlur=10;g.beginPath();g.arc(-40,8,26,0,7);g.arc(-10,-8,34,0,7);g.arc(28,2,28,0,7);g.arc(52,14,18,0,7);g.rect(-60,10,118,24);g.fill();g.restore()}
function balloon(x,y,s,c1,c2){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(0,40);g.bezierCurveTo(-46,10,-40,-46,0,-46);g.bezierCurveTo(40,-46,46,10,0,40);g.save();g.clip();for(let k=-3;k<3;k++){g.fillStyle=k%2?c1:c2;g.beginPath();g.ellipse(0,-4,Math.abs(k+.5)*14,48,0,0,7);g.fill()}g.restore();g.strokeStyle=grad(-40,-40,40,40,GOLD);g.lineWidth=2;g.beginPath();g.moveTo(0,40);g.bezierCurveTo(-46,10,-40,-46,0,-46);g.bezierCurveTo(40,-46,46,10,0,40);g.stroke();g.strokeStyle='#8A6A2A';g.lineWidth=1.2;g.beginPath();g.moveTo(-8,38);g.lineTo(-8,52);g.moveTo(8,38);g.lineTo(8,52);g.stroke();g.fillStyle=grad(-10,50,10,64,GOLD);rr(-10,52,20,13,3);g.fill();g.restore()}
function bird(x,y,s,c='#FFFFFF'){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.beginPath();g.ellipse(0,0,14,10,0,0,7);g.fill();g.beginPath();g.moveTo(-4,-2);g.quadraticCurveTo(-10,-22,6,-18);g.quadraticCurveTo(4,-8,6,-2);g.fill();g.fillStyle='#F2B84B';g.beginPath();g.moveTo(13,-2);g.lineTo(21,1);g.lineTo(13,4);g.fill();g.fillStyle='#222';g.beginPath();g.arc(7,-3,1.8,0,7);g.fill();g.fillStyle='rgba(255,140,150,.6)';g.beginPath();g.arc(6,2,2.2,0,7);g.fill();g.restore()}
function sakura(x,y,r,rot){g.save();g.translate(x,y);g.rotate(rot);for(let k=0;k<5;k++){g.save();g.rotate(k/5*Math.PI*2);const gr=g.createLinearGradient(0,0,0,-r);gr.addColorStop(0,'#F17E9E');gr.addColorStop(1,'#FFE6EE');g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(r*.58,-r*.25,r*.52,-r*.92,r*.14,-r);g.lineTo(0,-r*.84);g.lineTo(-r*.14,-r);g.bezierCurveTo(-r*.52,-r*.92,-r*.58,-r*.25,0,0);g.fill();g.restore()}g.fillStyle=grad(-r*.2,-r*.2,r*.2,r*.2,GOLD);g.beginPath();g.arc(0,0,r*.18,0,7);g.fill();g.restore()}
function crystal(x,y,h,rot,st=IRI){g.save();g.translate(x,y);g.rotate(rot);const w=h*.32;g.beginPath();g.moveTo(0,-h);g.lineTo(w,-h*.55);g.lineTo(w,h*.2);g.lineTo(0,h*.45);g.lineTo(-w,h*.2);g.lineTo(-w,-h*.55);g.closePath();g.fillStyle=grad(-w,-h,w,h,st);g.globalAlpha=.92;g.fill();g.globalAlpha=1;g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1.5;g.stroke();g.beginPath();g.moveTo(0,-h);g.lineTo(0,h*.45);g.moveTo(-w,-h*.55);g.lineTo(0,-h*.3);g.lineTo(w,-h*.55);g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1;g.stroke();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.moveTo(-w,-h*.55);g.lineTo(0,-h);g.lineTo(0,-h*.3);g.closePath();g.fill();g.restore()}
function runeRing(cx,cy,R,txt,col,size=22){g.font='700 '+size+'px '+SERIF;g.fillStyle=col;g.textAlign='center';const ch=[...txt];ch.forEach((c,i)=>{const a=i/ch.length*Math.PI*2-Math.PI/2;g.save();g.translate(cx+Math.cos(a)*R,cy+Math.sin(a)*R);g.rotate(a+Math.PI/2);g.fillText(c,0,size*.35);g.restore()})}
function cake(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFD9E2';rr(-34,-6,68,34,8);g.fill();g.fillStyle='#FFFFFF';g.beginPath();g.moveTo(-34,0);for(let k=0;k<=8;k++)g.quadraticCurveTo(-34+k*8.5-4,10,-34+k*8.5,0);g.lineTo(34,-10);g.lineTo(-34,-10);g.fill();g.fillStyle='#FFF3E8';rr(-34,-22,68,16,8);g.fill();g.fillStyle='#E8445E';g.beginPath();g.arc(0,-30,9,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-3,-33,2.5,0,7);g.fill();g.fillStyle='#3FA65A';g.beginPath();g.ellipse(4,-40,5,2.5,-.5,0,7);g.fill();g.restore()}
function macaron(x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.beginPath();g.ellipse(0,-8,22,11,0,0,7);g.fill();g.beginPath();g.ellipse(0,8,22,11,0,0,7);g.fill();g.fillStyle='#FFF7EE';rr(-20,-3,40,6,3);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(-8,-12,8,3,0,0,7);g.fill();g.restore()}
function tower(x,y,s,roof='#3E4FA8'){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#FFF6E8';rr(-30,-70,60,110,4);g.fill();g.fillStyle=grad(-30,0,30,0,[['#E4D6C0',0],['#FFFFFF',.4],['#E4D6C0',1]]);rr(-30,-70,60,110,4);g.fill();g.fillStyle=roof;g.beginPath();g.moveTo(-38,-68);g.lineTo(0,-150);g.lineTo(38,-68);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.moveTo(0,-150);g.lineTo(-10,-68);g.lineTo(-38,-68);g.fill();g.strokeStyle=grad(-38,-70,38,-60,GOLD);g.lineWidth=5;g.beginPath();g.moveTo(-40,-68);g.lineTo(40,-68);g.stroke();
 g.fillStyle='#F7D36A';rr(-9,-48,18,26,9);g.fill();g.strokeStyle='#8A6A2A';g.lineWidth=2;g.stroke();g.strokeStyle='#8A6A2A';g.lineWidth=2;g.beginPath();g.moveTo(0,-150);g.lineTo(0,-180);g.stroke();g.fillStyle='#D8342E';g.beginPath();g.moveTo(0,-180);g.lineTo(26,-172);g.lineTo(0,-164);g.fill();g.restore()}
function scales(cx,cy,s,st=GOLD){g.save();g.translate(cx,cy);g.scale(s,s);const gs=grad(-50,-50,50,50,st);g.strokeStyle=gs;g.fillStyle=gs;g.lineCap='round';g.lineWidth=4;g.beginPath();g.moveTo(0,-36);g.lineTo(0,30);g.stroke();g.lineWidth=7;g.beginPath();g.moveTo(-20,34);g.lineTo(20,34);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(-40,-24);g.quadraticCurveTo(0,-30,40,-24);g.stroke();g.beginPath();g.arc(0,-40,6,0,7);g.fill();[-1,1].forEach(d=>{const px=d*40;g.lineWidth=1.6;g.beginPath();g.moveTo(px,-24);g.lineTo(px-15,6);g.moveTo(px,-24);g.lineTo(px+15,6);g.stroke();g.beginPath();g.moveTo(px-18,6);g.quadraticCurveTo(px,22,px+18,6);g.closePath();g.fill()});g.restore()}
function wheat(x,y,s,flip,st=GOLD,rot=0){g.save();g.translate(x,y);g.scale(s*(flip?-1:1),s);g.rotate(rot);g.strokeStyle=grad(0,-60,40,60,st);g.lineWidth=2.5;g.beginPath();g.moveTo(0,60);g.quadraticCurveTo(8,0,30,-62);g.stroke();for(let k=0;k<8;k++){const t=k/8,px=t*27+2,py=58-t*118;g.fillStyle=grad(px-10,py-10,px+10,py+10,st);[-1,1].forEach(d=>{g.save();g.translate(px,py);g.rotate(d*-.55+.25);g.beginPath();g.ellipse(d*7,-4,5,10,0,0,7);g.fill();g.restore()})}g.restore()}
const __SEAL=new Image();__SEAL.src='wy-seal-red.png';/* v535 紅印統一：照搬律師函那顆 */
function seal(x,y,r){if(__SEAL.complete&&__SEAL.naturalWidth){g.save();g.translate(x,y);const k=r*2.3;g.drawImage(__SEAL,-k/2,-k/2,k,k);g.restore();return}g.save();g.translate(x,y);g.rotate(-.18);g.fillStyle='#B8302C';g.beginPath();for(let k=0;k<20;k++){const a=k/20*Math.PI*2,rr2=r*(k%2?0.94:1.04);g.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2)}g.closePath();g.fill();const sg=g.createRadialGradient(-r*.3,-r*.3,1,0,0,r);sg.addColorStop(0,'rgba(255,255,255,.35)');sg.addColorStop(1,'rgba(0,0,0,.15)');g.fillStyle=sg;g.fill();g.strokeStyle='rgba(255,230,220,.7)';g.lineWidth=1.5;g.beginPath();g.arc(0,0,r*.74,0,7);g.stroke();g.fillStyle='#FFF0E8';g.textAlign='center';g.font='900 '+(r*.42)+'px '+SERIF;g.fillText('YES WE DO',0,r*.12);g.font='700 '+(r*.15)+'px WYRound,Arial';g.fillText('YES, WE DO!',0,r*.38);g.restore()}
function islandBadge(x,y,r,c,i){g.save();g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=10;g.beginPath();g.arc(x,y,r+6,0,7);g.fillStyle=grad(x-r,y-r,x+r,y+r,GOLD);g.fill();g.restore();g.beginPath();g.arc(x,y,r,0,7);const gg=g.createRadialGradient(x-r*.3,y-r*.35,1,x,y,r);gg.addColorStop(0,shade(c,.55));gg.addColorStop(.5,c);gg.addColorStop(1,shade(c,-.35));g.fillStyle=gg;g.fill();logoAt(x,y+1,r*1.25,GOLD,'g');g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(x,y-r*.6,r*.9,r*.45,0,0,7);g.fill();g.restore()}
function lace(x0,y0,x1,y1,n,r=22,c='#FFFFFF',hole='#F3DDE3'){for(let i=0;i<n;i++){const t=(i+.5)/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;g.fillStyle=c;g.beginPath();for(let k=0;k<12;k++){const a=k/12*Math.PI*2;g.arc(x+Math.cos(a)*r*.78,y+Math.sin(a)*r*.78,r*.3,0,7)}g.fill();g.beginPath();g.arc(x,y,r*.82,0,7);g.fill();g.fillStyle=hole;for(let k=0;k<6;k++){const a=k/6*Math.PI*2;g.beginPath();g.arc(x+Math.cos(a)*r*.48,y+Math.sin(a)*r*.48,r*.13,0,7);g.fill()}g.beginPath();g.arc(x,y,r*.17,0,7);g.fill()}}
function cornersMedal(st=GOLD,disc=NAVY,r=34,key='g'){[[PX,PY],[PX+PW,PY],[PX,PY+PH],[PX+PW,PY+PH]].forEach(([x,y])=>medal(x,y,r,disc,st,key))}

function cloud3(x,y,s,tint='#F6E8FF'){g.save();g.translate(x,y);g.scale(s,s);const bl=[[-58,10,30],[-26,-14,40],[14,-22,44],[50,-4,34],[76,14,24],[-80,22,20]];
 g.save();g.shadowColor='rgba(120,90,150,.28)';g.shadowBlur=14;g.shadowOffsetY=8;g.fillStyle='#FFFFFF';g.beginPath();bl.forEach(([a,b,r])=>{g.moveTo(a+r,b);g.arc(a,b,r,0,7)});g.rect(-90,12,190,26);g.fill();g.restore();
 bl.forEach(([a,b,r])=>{const gr=g.createRadialGradient(a-r*.3,b-r*.45,r*.1,a,b,r);gr.addColorStop(0,'#FFFFFF');gr.addColorStop(.7,'#FFFFFF');gr.addColorStop(1,tint);g.fillStyle=gr;g.beginPath();g.arc(a,b,r,0,7);g.fill()});
 const bg=g.createLinearGradient(0,10,0,38);bg.addColorStop(0,'#FFFFFF');bg.addColorStop(1,tint);g.fillStyle=bg;rr(-90,12,190,26,13);g.fill();
 g.strokeStyle=grad(-90,-60,100,40,GOLD);g.lineWidth=2.2;g.globalAlpha=.9;g.beginPath();g.moveTo(-88,38);g.lineTo(98,38);g.stroke();g.globalAlpha=1;g.restore()}
function hotair(x,y,s,cols){g.save();g.translate(x,y);g.scale(s,s);
 const env=()=>{g.beginPath();g.moveTo(-16,52);g.bezierCurveTo(-44,30,-56,-6,-56,-28);g.bezierCurveTo(-56,-62,-30,-80,0,-80);g.bezierCurveTo(30,-80,56,-62,56,-28);g.bezierCurveTo(56,-6,44,30,16,52);g.closePath()};
 g.save();g.shadowColor='rgba(60,30,60,.3)';g.shadowBlur=12;g.shadowOffsetY=6;env();g.fillStyle=cols[0];g.fill();g.restore();
 g.save();env();g.clip();const n=8;for(let k=0;k<n;k++){const x0=-56+k*14;g.fillStyle=cols[k%cols.length];g.beginPath();g.moveTo(0,-82);g.bezierCurveTo((x0)*1.3,-60,(x0)*1.2,20,x0*.3,54);g.lineTo((x0+14)*.3,54);g.bezierCurveTo((x0+14)*1.2,20,(x0+14)*1.3,-60,0,-82);g.fill()}
 const sh=g.createLinearGradient(-56,0,56,0);sh.addColorStop(0,'rgba(0,0,0,.28)');sh.addColorStop(.35,'rgba(255,255,255,.18)');sh.addColorStop(.5,'rgba(255,255,255,0)');sh.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=sh;g.fillRect(-60,-90,120,150);
 g.strokeStyle=grad(-56,0,56,0,GOLD);g.lineWidth=3;g.beginPath();g.ellipse(0,-6,55,9,0,0,Math.PI);g.stroke();g.lineWidth=2;g.beginPath();g.ellipse(0,24,38,6,0,0,Math.PI);g.stroke();for(let k=0;k<7;k++){const a=k/6*Math.PI;g.fillStyle=grad(-5,-5,5,5,GOLD);g.beginPath();g.arc(Math.cos(Math.PI-a)*52,-4+Math.sin(a)*7,3,0,7);g.fill()}g.restore();
 env();g.strokeStyle=grad(-56,-80,56,52,GOLD);g.lineWidth=2.4;g.stroke();
 g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(-28,-50,8,18,-.5,0,7);g.fill();
 g.strokeStyle='#8A6A2A';g.lineWidth=1.4;g.beginPath();g.moveTo(-15,52);g.lineTo(-12,72);g.moveTo(15,52);g.lineTo(12,72);g.moveTo(0,54);g.lineTo(0,72);g.stroke();
 g.fillStyle=grad(-14,70,14,90,GOLD);g.beginPath();g.moveTo(-15,72);g.lineTo(15,72);g.lineTo(12,90);g.quadraticCurveTo(0,94,-12,90);g.closePath();g.fill();g.strokeStyle='rgba(90,55,10,.6)';g.lineWidth=1;g.stroke();g.fillStyle=cols[1];g.fillRect(-15,75,30,3);
 g.fillStyle='#F7D36A';g.beginPath();g.arc(0,62,4,0,7);g.fill();g.restore()}
function turret(x,y,s,roof,h=520){g.save();g.translate(x,y);g.scale(s,s);const w=70;
 const bd=g.createLinearGradient(-w,0,w,0);bd.addColorStop(0,'#CBBBA6');bd.addColorStop(.35,'#FFF9EE');bd.addColorStop(.6,'#F1E6D4');bd.addColorStop(1,'#B9A68C');g.fillStyle=bd;g.fillRect(-w,0,w*2,h);
 g.strokeStyle='rgba(140,115,85,.35)';g.lineWidth=1.2;for(let yy=20;yy<h;yy+=26){g.beginPath();g.moveTo(-w,yy);g.lineTo(w,yy);g.stroke();for(let xx=-w+((yy/26)%2)*18;xx<w;xx+=36){g.beginPath();g.moveTo(xx,yy);g.lineTo(xx,yy+26);g.stroke()}}
 for(let k=0;k<3;k++){g.strokeStyle=grad(-w,0,w,0,GOLD);g.lineWidth=k?4:8;g.beginPath();g.moveTo(-w-4,k*h*.42+2);g.lineTo(w+4,k*h*.42+2);g.stroke()}
 [[0,70],[0,250]].forEach(([wx,wy])=>{g.fillStyle=NAVY;rr(wx-18,wy,36,58,18);g.fill();const wg=g.createLinearGradient(0,wy,0,wy+58);wg.addColorStop(0,'#FFE9A0');wg.addColorStop(1,'#F2B84B');g.fillStyle=wg;rr(wx-13,wy+5,26,50,13);g.fill();g.strokeStyle=grad(wx-18,wy,wx+18,wy+58,GOLD);g.lineWidth=3;rr(wx-18,wy,36,58,18);g.stroke();g.strokeStyle='rgba(120,70,10,.6)';g.lineWidth=1.5;g.beginPath();g.moveTo(wx,wy+5);g.lineTo(wx,wy+55);g.moveTo(wx-13,wy+28);g.lineTo(wx+13,wy+28);g.stroke()});
 // 屋頂
 g.save();g.shadowColor='rgba(0,0,0,.3)';g.shadowBlur=10;g.beginPath();g.moveTo(-w-16,4);g.quadraticCurveTo(-w*.4,-60,0,-190);g.quadraticCurveTo(w*.4,-60,w+16,4);g.closePath();const rf=g.createLinearGradient(-w,0,w,0);rf.addColorStop(0,shade(roof,-.35));rf.addColorStop(.4,shade(roof,.25));rf.addColorStop(1,shade(roof,-.4));g.fillStyle=rf;g.fill();g.restore();
 g.save();g.clip();g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=1.5;for(let k=-8;k<=8;k++){g.beginPath();g.moveTo(0,-190);g.lineTo(k*12,6);g.stroke()}for(let yy=-150;yy<0;yy+=24){g.beginPath();g.moveTo(-w-20,yy);g.lineTo(w+20,yy);g.stroke()}g.restore();
 g.beginPath();g.moveTo(-w-16,4);g.quadraticCurveTo(-w*.4,-60,0,-190);g.quadraticCurveTo(w*.4,-60,w+16,4);g.strokeStyle=grad(-w,-190,w,0,GOLD);g.lineWidth=4;g.stroke();
 for(let k=0;k<9;k++){const t=k/8;pearl(-w-16+t*(2*w+32),6,5,'#FFF6D6','#E9C878')}
 g.strokeStyle=grad(-4,-250,4,-190,GOLD);g.lineWidth=4;g.beginPath();g.moveTo(0,-190);g.lineTo(0,-250);g.stroke();gem(0,-200,9,'#4A73C9');
 g.fillStyle='#D8455A';g.beginPath();g.moveTo(0,-250);g.quadraticCurveTo(24,-258,46,-244);g.quadraticCurveTo(24,-236,0,-226);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(0,-250);g.quadraticCurveTo(20,-254,40,-246);g.lineTo(0,-244);g.fill();
 g.fillStyle=grad(-6,-262,6,-250,GOLD);g.beginPath();g.arc(0,-254,6,0,7);g.fill();g.restore()}

const BOTY=1218;


// 照片任意形狀
function photoIn(shape,bx,by,bw,bh){g.save();shape();g.clip();const p=IM.photo,s=Math.max(bw/p.width,bh/p.height);g.drawImage(p,bx+(bw-p.width*s)/2,by+(bh-p.height*s)/2,p.width*s,p.height*s);g.restore()}
function navyBg(){const bg=g.createRadialGradient(W/2,H*.42,80,W/2,H/2,950);bg.addColorStop(0,'#33468E');bg.addColorStop(.6,'#18214E');bg.addColorStop(1,'#0A0F2A');g.fillStyle=bg;g.fillRect(0,0,W,H);
 [['rgba(190,110,230,.35)',150,260,380],['rgba(80,210,220,.28)',950,520,360],['rgba(255,150,200,.25)',140,1150,380]].forEach(([c,cx,cy,r])=>{const gr=g.createRadialGradient(cx,cy,0,cx,cy,r);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H)});
 sd=41;for(let i=0;i<200;i++){g.fillStyle=`rgba(255,${220+rnd()*35|0},170,${.3+rnd()*.7})`;g.beginPath();g.arc(rnd()*W,rnd()*H,.5+rnd()*1.8,0,7);g.fill()}}
function hand(t,x,y,size,col,al='left'){T(t,x,y,'700 '+size+'px WYRound,"Noto Serif CJK TC",serif',col,al)}

function premium(tt){
 // 外圈寶石邊
 g.lineWidth=10;g.strokeStyle=grad(0,0,W,H,GOLD);g.strokeRect(8,8,W-16,H-16);let k=0;for(let x=40;x<W-20;x+=64){gem(x,10,8,ICOL[k++%6]);gem(x,H-10,8,ICOL[k%6])}for(let y=74;y<H-40;y+=64){gem(10,y,8,ICOL[k++%6]);gem(W-10,y,8,ICOL[k%6])}
 // 金色斜帶
 g.save();g.translate(W-150,150);g.rotate(Math.PI/4);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=10;g.fillStyle=grad(-220,-30,220,30,GOLD);g.fillRect(-260,-30,520,60);g.restore();g.save();g.translate(W-150,150);g.rotate(Math.PI/4);g.strokeStyle='rgba(120,70,10,.6)';g.lineWidth=1.5;g.strokeRect(-260,-24,520,48);T('Exclusive',0,11,'900 30px '+SERIF,'#5A2E08','center');g.restore();
 // 掃光（每 3 秒）
 const ph=(tt%3)/3;if(ph<.45){const u=ph/.45,x=-400+u*(W+800);g.save();g.globalCompositeOperation='lighter';const sw=g.createLinearGradient(x-160,0,x+160,0);sw.addColorStop(0,'rgba(255,255,255,0)');sw.addColorStop(.5,'rgba(255,240,200,.35)');sw.addColorStop(1,'rgba(255,255,255,0)');g.translate(x,H/2);g.rotate(.35);g.translate(-x,-H/2);g.fillStyle=sw;g.fillRect(x-160,-400,320,H+800);g.restore()}
 // 閃爍星光
 sd=77;for(let i=0;i<26;i++){const x=rnd()*W,y=rnd()*1200,p=rnd()*6.28,a=.5+.5*Math.sin(tt*3+p);if(a>.15)spark(x,y,(4+rnd()*9)*a,`rgba(255,246,214,${a})`)}
 // 飄落金粉
 sd=91;for(let i=0;i<50;i++){const x0=rnd()*W,sp=40+rnd()*60,y=(rnd()*H+tt*sp)%H,x=x0+Math.sin(tt+i)*10;g.fillStyle=`rgba(255,${210+rnd()*40|0},140,${.5+rnd()*.5})`;g.beginPath();g.arc(x,y,1+rnd()*1.8,0,7);g.fill()}
}

function magicCircle(cx,cy,R,alpha=.55){g.save();g.strokeStyle=`rgba(242,212,136,${alpha})`;g.lineWidth=2;[R,R-40,R-130].forEach(r=>{g.beginPath();g.arc(cx,cy,r,0,7);g.stroke()});for(let k=0;k<8;k++){const a=k/8*Math.PI*2,b2=a+Math.PI*3/4;g.beginPath();g.moveTo(cx+Math.cos(a)*(R-40),cy+Math.sin(a)*(R-40));g.lineTo(cx+Math.cos(b2)*(R-40),cy+Math.sin(b2)*(R-40));g.stroke()}g.restore();runeRing(cx,cy,R-20,'WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・',`rgba(255,233,168,${Math.min(1,alpha+.35)})`,20)}
function floatPage(x,y,s,r){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.fillStyle='#FFF8E6';g.beginPath();g.moveTo(-30,-40);g.quadraticCurveTo(0,-46,30,-40);g.lineTo(30,40);g.quadraticCurveTo(0,34,-30,40);g.closePath();g.fill();g.strokeStyle='rgba(150,120,70,.6)';g.lineWidth=1;for(let k=0;k<6;k++){g.beginPath();g.moveTo(-20,-24+k*10);g.lineTo(20,-24+k*10);g.stroke()}g.restore()}
function column(x,y0,y1,w){const cg=g.createLinearGradient(x-w/2,0,x+w/2,0);cg.addColorStop(0,'#CFC6B8');cg.addColorStop(.35,'#FFFFFF');cg.addColorStop(.7,'#E8E1D6');cg.addColorStop(1,'#B8AE9E');g.fillStyle=cg;g.fillRect(x-w/2,y0,w,y1-y0);g.strokeStyle='rgba(120,100,70,.35)';g.lineWidth=1.5;for(let k=1;k<5;k++){g.beginPath();g.moveTo(x-w/2+k*w/5,y0+10);g.lineTo(x-w/2+k*w/5,y1-10);g.stroke()}
 g.fillStyle=grad(x-w,y0-40,x+w,y0,GOLD);g.fillRect(x-w/2-12,y0-26,w+24,26);scroll(x-w/2-8,y0-30,1,-1,.25);scroll(x+w/2+8,y0-30,-1,-1,.25);g.fillRect(x-w/2-16,y1,w+32,24);gem(x,y0-13,9,'#A8201E')}
function swag(side){const x0=side<0?0:W,dx=side<0?1:-1;g.save();const cg=g.createLinearGradient(0,0,0,300);cg.addColorStop(0,'#7A1020');cg.addColorStop(1,'#B02238');g.fillStyle=cg;g.beginPath();g.moveTo(x0,0);g.lineTo(x0+dx*330,0);g.quadraticCurveTo(x0+dx*250,140,x0+dx*60,330);g.lineTo(x0,360);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;for(let k=1;k<5;k++){g.beginPath();g.moveTo(x0+dx*k*60,0);g.quadraticCurveTo(x0+dx*k*45,120,x0+dx*(k*10+10),300);g.stroke()}
 g.strokeStyle=grad(0,0,W,300,GOLD);g.lineWidth=6;g.beginPath();g.moveTo(x0+dx*330,0);g.quadraticCurveTo(x0+dx*250,140,x0+dx*60,330);g.stroke();for(let k=0;k<16;k++){const t=k/15;const px=x0+dx*(330-270*t)-dx*20*Math.sin(t*3),py=0+330*t;g.fillStyle=grad(px-3,py,px+3,py+14,GOLD);g.fillRect(px-2,py,4,14)}
 const tx=x0+dx*60,ty=330;g.fillStyle=grad(tx-14,ty,tx+14,ty+70,GOLD);g.beginPath();g.arc(tx,ty+8,12,0,7);g.fill();g.beginPath();g.moveTo(tx-14,ty+16);g.lineTo(tx+14,ty+16);g.lineTo(tx+20,ty+72);g.lineTo(tx-20,ty+72);g.closePath();g.fill();g.restore()}
const D={
 book(){ navyBg();
  // 書本
  const bx=60,by=170,bw=W-120,bh=900,mid=W/2;
  g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=40;g.shadowOffsetY=20;g.fillStyle='#5A1E2E';rr(bx-20,by-16,bw+40,bh+40,22);g.fill();g.restore();
  g.strokeStyle=grad(bx,by,bx+bw,by+bh,GOLD);g.lineWidth=5;rr(bx-12,by-8,bw+24,bh+24,18);g.stroke();
  // 書頁（左右，微彎）
  const page=(x0,x1,left)=>{g.beginPath();g.moveTo(x0,by+12);g.quadraticCurveTo((x0+x1)/2,by-8,x1,by+12);g.lineTo(x1,by+bh-6);g.quadraticCurveTo((x0+x1)/2,by+bh-24,x0,by+bh-6);g.closePath()};
  [[bx+6,mid,1],[mid,bx+bw-6,0]].forEach(([a,b,l])=>{page(a,b,l);const pg=g.createLinearGradient(a,0,b,0);if(l){pg.addColorStop(0,'#F6ECD6');pg.addColorStop(.85,'#FFF9EC');pg.addColorStop(1,'#D9C8A6')}else{pg.addColorStop(0,'#D9C8A6');pg.addColorStop(.15,'#FFF9EC');pg.addColorStop(1,'#F6ECD6')}g.fillStyle=pg;g.fill()});
  // 書頁厚度線
  for(let k=1;k<6;k++){g.strokeStyle='rgba(150,120,80,.35)';g.lineWidth=1;g.beginPath();g.moveTo(bx+6-k*2,by+16+k);g.lineTo(bx+6-k*2,by+bh-8-k);g.stroke();g.beginPath();g.moveTo(bx+bw-6+k*2,by+16+k);g.lineTo(bx+bw-6+k*2,by+bh-8-k);g.stroke()}
  // 右頁：照片
  const px=mid+22,py=by+36,pw=bw/2-52,ph=bh-120;
  g.save();g.translate(px+pw/2,py+ph/2);g.rotate(.02);g.translate(-(px+pw/2),-(py+ph/2));g.save();g.shadowColor='rgba(80,50,20,.35)';g.shadowBlur=14;g.shadowOffsetY=6;g.fillStyle='#FFFFFF';rr(px-10,py-10,pw+20,ph+20,6);g.fill();g.restore();photoIn(()=>rr(px,py,pw,ph,4),px,py,pw,ph);
  [[px-6,py-6,-.6],[px+pw+6,py-6,.6]].forEach(([x,y,r])=>{g.save();g.translate(x,y);g.rotate(r);g.fillStyle='rgba(230,200,140,.75)';g.fillRect(-26,-10,52,20);g.restore()});g.restore();
  hand('Wei & Yang Islands: A Magic Page',mid+bw/4,by+bh-44,22,'#8A6A2A','center');
  // 左頁：文字
  const lx=bx+70,lcx=bx+(mid-bx)/2;
  foilT('YES, WE DO!',lcx,by+100,'italic 900 30px '+SERIF,GOLD,'center',null);
  g.fillStyle=grad(lcx-150,0,lcx+150,0,GOLD);g.fillRect(lcx-150,by+118,300,2);
  hand('Chapter One',lcx,by+180,28,'#8A6A2A','center');hand('Welcome to the Islands',lcx,by+236,42,NAVY,'center');
  // 魔法陣
  {const mx=lcx,my=by+450,R=112;g.save();g.strokeStyle='rgba(138,106,42,.85)';g.lineWidth=2;[R,R-14,R-60].forEach(r=>{g.beginPath();g.arc(mx,my,r,0,7);g.stroke()});
   for(let k=0;k<6;k++){const a=k/6*Math.PI*2-Math.PI/2,b2=a+Math.PI*2/3;g.beginPath();g.moveTo(mx+Math.cos(a)*(R-14),my+Math.sin(a)*(R-14));g.lineTo(mx+Math.cos(b2)*(R-14),my+Math.sin(b2)*(R-14));g.stroke()}
   runeRing(mx,my,R-7,'WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・','#8A6A2A',11);g.restore();
   for(let k=0;k<6;k++){const a=k/6*Math.PI*2-Math.PI/2;gem(mx+Math.cos(a)*(R-14),my+Math.sin(a)*(R-14),9,ICOL[k])}
   logoAt(mx,my+4,80,GOLD,'g')}
  hand('From this page on,',lcx,by+640,26,'#3A3A4A','center');hand('YES, YOU DO!',lcx,by+678,26,'#3A3A4A','center');
  seal(lx+60,by+bh-110,50);
  hand('Wei & Yang International Law Firm',lcx+50,by+bh-60,18,'#8A6A2A','center');
  // 書籤緞帶與書角
  g.fillStyle='#B33A4A';g.beginPath();g.moveTo(mid-60,by+bh-10);g.lineTo(mid-36,by+bh-10);g.lineTo(mid-36,by+bh+60);g.lineTo(mid-48,by+bh+48);g.lineTo(mid-60,by+bh+60);g.closePath();g.fill();g.strokeStyle='rgba(120,90,50,.5)';g.lineWidth=3;g.beginPath();g.moveTo(mid,by+6);g.lineTo(mid,by+bh-4);g.stroke();
  [[bx-12,by-8,0],[bx+bw+12,by-8,1],[bx-12,by+bh+16,2],[bx+bw+12,by+bh+16,3]].forEach(([x,y,k])=>{g.save();g.translate(x,y);g.rotate(k*Math.PI/2*(k==3?1:1));g.fillStyle=grad(-40,-40,40,40,GOLD);g.beginPath();const sx=k%2?-1:1,sy=k>1?-1:1;g.moveTo(0,0);g.lineTo(70*sx,0);g.quadraticCurveTo(20*sx,20*sy,0,70*sy);g.closePath();g.restore();g.save();g.fillStyle=grad(x-40,y-40,x+40,y+40,GOLD);g.beginPath();g.moveTo(x,y);g.lineTo(x+70*sx,y);g.quadraticCurveTo(x+20*sx,y+20*sy,x,y+70*sy);g.closePath();g.fill();gem(x+18*sx,y+18*sy,10,ICOL[k]);g.restore()});
  // 書頁飄出的星光
  sd=4;for(let i=0;i<26;i++){const t=rnd();spark(mid+(rnd()-.5)*500*t,by-20-t*120,3+rnd()*9,'#FFF2C0')}
  foilT('The Islands’ Book of Magic',W/2,110,'900 54px '+SERIF);plaque(1225,{});
 },
 letter(){ navyBg();
  // 信封
  const ex=110,ey=640,ew=W-220,eh=520;
  // 照片（從信封抽出，稍微傾斜）
  g.save();g.translate(W/2,560);g.rotate(-.04);const pw=680,ph=760;g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=30;g.shadowOffsetY=12;g.fillStyle='#FFFDF6';rr(-pw/2-22,-ph/2-22,pw+44,ph+90,10);g.fill();g.restore();
  photoIn(()=>rr(-pw/2,-ph/2,pw,ph,4),-pw/2,-ph/2,pw,ph);g.strokeStyle=grad(-pw/2,-ph/2,pw/2,ph/2,GOLD);g.lineWidth=3;rr(-pw/2-10,-ph/2-10,pw+20,ph+66,8);g.stroke();
  T('Wei & Yang Islands',0,ph/2+44,'900 30px '+SERIF,'#8A6A2A');g.restore();
  // 信封前片
  g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=30;g.shadowOffsetY=-6;const eg=g.createLinearGradient(0,ey,0,ey+eh);eg.addColorStop(0,'#25356E');eg.addColorStop(1,'#121B44');g.fillStyle=eg;g.beginPath();g.moveTo(ex,ey);g.lineTo(W/2,ey+230);g.lineTo(ex+ew,ey);g.lineTo(ex+ew,ey+eh);g.lineTo(ex,ey+eh);g.closePath();g.fill();g.restore();
  g.strokeStyle=grad(ex,ey,ex+ew,ey+eh,GOLD);g.lineWidth=4;g.beginPath();g.moveTo(ex,ey);g.lineTo(W/2,ey+230);g.lineTo(ex+ew,ey);g.stroke();g.lineWidth=5;rr(ex,ey,ew,eh,6);g.save();g.beginPath();g.rect(0,0,W,H);{const pw=680,ph=760,a=-.04,c=Math.cos(a),sn=Math.sin(a),pts=[[-pw/2-22,-ph/2-22],[pw/2+22,-ph/2-22],[pw/2+22,ph/2+68],[-pw/2-22,ph/2+68]].map(([x,y])=>[W/2+x*c-y*sn,560+x*sn+y*c]);g.moveTo(...pts[0]);pts.slice(1).forEach(p=>g.lineTo(...p));g.closePath()}g.clip('evenodd');rr(ex,ey,ew,eh,6);g.stroke();g.restore();
  g.globalAlpha=.08;for(let y=ey+260;y<ey+eh;y+=56)for(let x=ex+30;x<ex+ew;x+=56)logoAt(x,y,34);g.globalAlpha=1;
  // 蠟封
  seal(W/2,ey+232,96);
  T('TO: Lawlander '+NM+'',ex+50,ey+eh-110,'700 28px '+SERIF,'#F6E2A8','left');
  T('FROM: Wei & Yang International Law Firm',ex+50,ey+eh-66,'700 24px '+SERIF,'#D9BE7C','left');
  // 郵票：Logo
  const sx=ex+ew-150,sy=ey+eh-190;g.save();g.translate(sx,sy);g.rotate(.06);g.fillStyle='#FFF8E6';g.beginPath();for(let k=0;k<=12;k++){g.arc(k*10,0,4,0,Math.PI,true)}g.lineTo(120,140);for(let k=12;k>=0;k--){g.arc(k*10,140,4,0,Math.PI)}g.closePath();g.fill();g.fillStyle='#FFFFFF';g.fillRect(10,12,100,116);g.strokeStyle=grad(10,12,110,128,GOLD);g.lineWidth=4;g.strokeRect(16,18,88,104);g.lineWidth=1;g.strokeRect(21,23,78,94);logoAt(60,56,60,[['#6A3E0C',0],['#B07A26',.3],['#E2B865',.5],['#9A6418',.75],['#6A3E0C',1]],'dg');T('YES WE DO',60,112,'900 17px '+SERIF,'#A8201E');g.restore();
  {const px0=ex+ew-300,py0=ey+eh-150;g.save();g.globalAlpha=.75;g.strokeStyle='#F2D488';g.lineWidth=3;g.beginPath();g.arc(px0,py0,56,0,7);g.stroke();g.lineWidth=1.5;g.beginPath();g.arc(px0,py0,46,0,7);g.stroke();T('Wei & Yang',px0,py0-6,'900 18px '+SERIF,'#F2D488');T(DT,px0,py0+18,'700 14px WYRound,monospace','#F2D488');for(let k=0;k<4;k++){g.beginPath();for(let x=0;x<=150;x+=6)g.lineTo(px0+60+x,py0-24+k*16+Math.sin(x/12)*4);g.stroke()}g.restore()}
  sd=8;dust(60,'#FFE9A8',0);foilT('A Letter from the Islands',W/2,96,'900 50px '+SERIF);plaque(1240,{});
 },
 mirror(){ navyBg();
  const cx=W/2,cy=570,rx=290,ry=360;
  // 鏡框外圈
  g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=40;g.beginPath();g.ellipse(cx,cy,rx+60,ry+60,0,0,7);g.fillStyle=grad(cx-rx,cy-ry,cx+rx,cy+ry,GOLD);g.fill();g.restore();
  g.beginPath();g.ellipse(cx,cy,rx+40,ry+40,0,0,7);g.fillStyle=NAVY;g.fill();
  for(let k=0;k<48;k++){const a=k/48*Math.PI*2;pearl(cx+Math.cos(a)*(rx+50),cy+Math.sin(a)*(ry+50),6,'#FFF6D6','#E9C878')}
  g.lineWidth=8;g.strokeStyle=grad(cx-rx,cy-ry,cx+rx,cy+ry,GOLD);g.beginPath();g.ellipse(cx,cy,rx+12,ry+12,0,0,7);g.stroke();
  runeRing(cx,cy,1,'',''); // noop
  // 鏡面照片 + 鏡面反光
  photoIn(()=>{g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,7)},cx-rx,cy-ry,rx*2,ry*2);
  g.save();g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,7);g.clip();const sh=g.createLinearGradient(cx-rx,cy-ry,cx+rx,cy+ry);sh.addColorStop(0,'rgba(255,255,255,.28)');sh.addColorStop(.25,'rgba(255,255,255,0)');sh.addColorStop(.7,'rgba(255,255,255,0)');sh.addColorStop(.78,'rgba(255,255,255,.18)');sh.addColorStop(.82,'rgba(255,255,255,0)');g.fillStyle=sh;g.fillRect(cx-rx,cy-ry,rx*2,ry*2);g.restore();
  crystal(cx-rx-70,cy+40,70,-.3);crystal(cx+rx+70,cy-60,80,.25);crystal(cx+rx+40,cy+220,46,.5);crystal(cx-rx-40,cy-240,44,-.5);
  // 六島寶石
  for(let k=0;k<6;k++){const a=-Math.PI/2+k/6*Math.PI*2;gem(cx+Math.cos(a)*(rx+30),cy+Math.sin(a)*(ry+30),26,ICOL[k])}
  // 頂冠：Logo 圓章 + 渦卷
  scroll(cx-30,cy-ry-30,-1,1,.7);scroll(cx+30,cy-ry-30,1,1,.7);medal(cx,cy-ry-70,62);
  // 底座
  g.fillStyle=grad(cx-200,cy+ry+60,cx+200,cy+ry+150,GOLD);g.beginPath();g.moveTo(cx-60,cy+ry+56);g.lineTo(cx+60,cy+ry+56);g.lineTo(cx+90,cy+ry+120);g.lineTo(cx+200,cy+ry+150);g.lineTo(cx-200,cy+ry+150);g.lineTo(cx-90,cy+ry+120);g.closePath();g.fill();
  foilT('Mirror, mirror, who knows the law?',cx,cy+ry+196,'900 38px '+SERIF);foilT('The mirror says: '+NM+'',cx,cy+ry+246,'900 38px '+SERIF);
  sd=12;for(let i=0;i<30;i++){const a=rnd()*Math.PI*2,r=1.1+rnd()*.25;spark(cx+Math.cos(a)*rx*r,cy+Math.sin(a)*ry*r,3+rnd()*9,'#FFF6D6')}
  plaque(1280,{});
 },
 portal(){ navyBg();
  const cx=W/2,cy=560,R=380;
  // 外圈魔法陣
  g.save();g.strokeStyle='rgba(242,212,136,.8)';g.lineWidth=2;[R+110,R+80,R+40].forEach(r=>{g.beginPath();g.arc(cx,cy,r,0,7);g.stroke()});g.restore();
  runeRing(cx,cy,R+60,'WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・','#FFE9A8',24);
  for(let k=0;k<12;k++){const a=k/12*Math.PI*2;spark(cx+Math.cos(a)*(R+95),cy+Math.sin(a)*(R+95),k%3?7:13,'#FFF2C0')}
  // 六角星線
  g.save();g.strokeStyle='rgba(242,212,136,.5)';g.lineWidth=1.5;for(let k=0;k<6;k++){const a=k/6*Math.PI*2-Math.PI/2,b=a+Math.PI*2/3;g.beginPath();g.moveTo(cx+Math.cos(a)*(R+40),cy+Math.sin(a)*(R+40));g.lineTo(cx+Math.cos(b)*(R+40),cy+Math.sin(b)*(R+40));g.stroke()}g.restore();
  // 門框
  g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=30;g.beginPath();g.arc(cx,cy,R+24,0,7);g.fillStyle=grad(cx-R,cy-R,cx+R,cy+R,GOLD);g.fill();g.restore();
  g.beginPath();g.arc(cx,cy,R+8,0,7);g.fillStyle=grad(cx-R,cy-R,cx+R,cy+R,IRI);g.fill();
  photoIn(()=>{g.beginPath();g.arc(cx,cy,R,0,7)},cx-R,cy-R,R*2,R*2);
  // 門內光環漩渦（細線）
  g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();g.strokeStyle='rgba(200,240,255,.5)';g.lineWidth=2;for(let k=0;k<5;k++){g.beginPath();g.arc(cx,cy,R-10-k*8,k,k+1.2);g.stroke()}g.restore();
  for(let k=0;k<6;k++){const a=-Math.PI/2+k/6*Math.PI*2;islandBadge(cx+Math.cos(a)*(R+16),cy+Math.sin(a)*(R+16),30,ICOL[k],k)}
  crystal(80,cy-260,60,-.3);crystal(W-80,cy+300,70,.3);crystal(W-110,cy-330,40,.5);crystal(110,cy+330,44,-.4);foilT(''+NM+' stepped through the Star Gate',cx,cy+R+168,'900 46px '+SERIF);foilT('Welcome to the Wei & Yang Islands',cx,cy+R+228,'900 46px '+SERIF);
  plaque(1262,{});
 },

 scale(){ navyBg();
  const cx=W/2;
  // 支柱與底座
  g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=20;g.fillStyle=grad(cx-20,0,cx+20,0,GOLD);g.fillRect(cx-14,170,28,890);g.restore();
  g.fillStyle=grad(cx-260,1030,cx+260,1160,GOLD);g.beginPath();g.moveTo(cx-60,1030);g.lineTo(cx+60,1030);g.lineTo(cx+110,1080);g.lineTo(cx+250,1110);g.lineTo(cx-250,1110);g.lineTo(cx-110,1080);g.closePath();g.fill();
  // 橫樑
  const by=190;g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=14;g.strokeStyle=grad(cx-460,by,cx+460,by,GOLD);g.lineWidth=16;g.lineCap='round';g.beginPath();g.moveTo(cx-450,by+20);g.quadraticCurveTo(cx,by-30,cx+450,by+20);g.stroke();g.restore();
  for(let k=-4;k<=4;k++){if(!k)continue;pearl(cx+k*100,by+Math.abs(k)*3.6-4,6,'#FFF6D6','#E9C878')}
  medal(cx,by-20,62);
  // 兩側秤盤
  const pan=(x,item)=>{g.strokeStyle=grad(x-60,by,x+60,by+300,GOLD);g.lineWidth=2.5;[-1,0,1].forEach(d=>{g.beginPath();g.moveTo(x,by+24);g.lineTo(x+d*92,by+250);g.stroke()});gem(x,by+24,14,'#4A73C9');
   item(x,by+240);g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=14;g.beginPath();g.moveTo(x-100,by+250);g.quadraticCurveTo(x,by+320,x+100,by+250);g.closePath();g.fillStyle=grad(x-100,by+250,x+100,by+300,GOLD);g.fill();g.restore();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.5;g.beginPath();g.moveTo(x-96,by+252);g.lineTo(x+96,by+252);g.stroke()};
  pan(cx-450,(x,y)=>{book(x-10,y-20,1.3,-.08,'#3E4FA8');book(x+14,y-52,1.15,.06,'#B33A4A')});
  pan(cx+450,(x,y)=>{seal(x,y-50,58)});
  // 中間大照片（拱形，掛在支柱上）
  const pw=600,ph=700,px=cx-pw/2,py=330;
  const arch=()=>{g.beginPath();g.moveTo(px,py+ph);g.lineTo(px,py+pw/2);g.arc(cx,py+pw/2,pw/2,Math.PI,0);g.lineTo(px+pw,py+ph);g.closePath()};
  g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=36;g.shadowOffsetY=14;arch();g.fillStyle='#000';g.fill();g.restore();
  photoIn(arch,px,py,pw,ph);g.lineWidth=14;g.strokeStyle=grad(px,py,px+pw,py+ph,GOLD);arch();g.stroke();g.lineWidth=2;g.strokeStyle='rgba(255,255,255,.8)';arch();g.stroke();
  for(let i=0;i<=24;i++){const a=Math.PI+i/24*Math.PI;pearl(cx+Math.cos(a)*(pw/2+18),py+pw/2+Math.sin(a)*(pw/2+18),6,'#FFF6D6','#E9C878')}
    // 標語
  foilT('Weighed fairly on the scales:',cx,1160,'900 38px '+SERIF);foilT(''+NM+' is way over the cuteness limit',cx,1210,'900 38px '+SERIF);
  sd=19;dust(70,'#FFE9A8',0);plaque(1290,{});
 },
 scroll2(){ navyBg();
  // 卷軸證書
  const x0=110,x1=W-110,y0=150,y1=1150;
  g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=36;g.shadowOffsetY=14;const pg=g.createLinearGradient(x0,0,x1,0);pg.addColorStop(0,'#EADCBC');pg.addColorStop(.1,'#FFF8E8');pg.addColorStop(.9,'#FFF8E8');pg.addColorStop(1,'#EADCBC');g.fillStyle=pg;g.fillRect(x0,y0,x1-x0,y1-y0);g.restore();
  const rod=(y)=>{g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=12;const rg=g.createLinearGradient(0,y-26,0,y+26);rg.addColorStop(0,'#5A1E2E');rg.addColorStop(.5,'#9A3A4E');rg.addColorStop(1,'#4A1626');g.fillStyle=rg;rr(x0-40,y-26,x1-x0+80,52,26);g.fill();g.restore();[x0-50,x1+50].forEach(x=>{g.fillStyle=grad(x-24,y-24,x+24,y+24,GOLD);g.beginPath();g.arc(x,y,26,0,7);g.fill();gem(x,y,12,'#4A73C9')})};
  rod(y0);rod(y1);
  g.strokeStyle=grad(x0,y0,x1,y1,GOLD);g.lineWidth=3;g.strokeRect(x0+30,y0+50,x1-x0-60,y1-y0-100);g.lineWidth=1;g.strokeRect(x0+40,y0+60,x1-x0-80,y1-y0-120);
  T('Wei & Yang Lawlander Certificate',W/2,y0+130,'900 46px '+SERIF,NAVY);T('CERTIFIED ISLANDER',W/2,y0+168,'700 18px '+SERIF,'#8A6A2A');
  const px=x0+110,py=y0+196,pw=x1-x0-220,ph=500;g.save();g.shadowColor='rgba(80,50,20,.3)';g.shadowBlur=12;g.fillStyle='#FFF';rr(px-12,py-12,pw+24,ph+24,4);g.fill();g.restore();photoIn(()=>rr(px,py,pw,ph,2),px,py,pw,ph);
  T('This certifies that '+NM+'',W/2,py+ph+58,'900 36px '+SERIF,NAVY);T('visited the Wei & Yang Islands. Photo proof, no take-backs.',W/2,py+ph+104,'700 26px '+SERIF,'#3A3A4A');T('Valid on every island, forever. Come back anytime.',W/2,py+ph+144,'700 26px '+SERIF,'#A8201E');T(_ENDATE,W/2,py+ph+184,'700 20px '+SERIF,'#6A5A40');
  scales(x0+130,y1-100,.9);seal(x1-130,y1-100,56);
  sd=7;dust(50,'#FFE9A8',0);plaque(1262,{});
 },

 award(){ navyBg();
  const x0=70,y0=70,x1=W-70,y1=1170,cw=x1-x0,ch=y1-y0,cx=W/2;
  g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=40;g.shadowOffsetY=16;const pg=g.createRadialGradient(cx,620,100,cx,620,800);pg.addColorStop(0,'#FFFBF0');pg.addColorStop(1,'#F1E4C6');g.fillStyle=pg;g.fillRect(x0,y0,cw,ch);g.restore();
  // 扭索紋（guilloche）外框帶
  g.save();g.beginPath();g.rect(x0,y0,cw,ch);g.rect(x0+56,y0+56,cw-112,ch-112);g.clip('evenodd');const bg2=g.createLinearGradient(x0,y0,x1,y1);bg2.addColorStop(0,'#1E2C66');bg2.addColorStop(1,'#13204E');g.fillStyle=bg2;g.fillRect(x0,y0,cw,ch);
   g.strokeStyle='rgba(242,212,136,.55)';g.lineWidth=1.1;const wave=(len,fn)=>{for(let k=0;k<4;k++){g.beginPath();for(let t=0;t<=len;t+=4)fn(t,k);g.stroke()}};
   wave(cw,(t,k)=>{const y=y0+28+Math.sin(t/14+k*1.6)*16;t?g.lineTo(x0+t,y):g.moveTo(x0+t,y)});wave(cw,(t,k)=>{const y=y1-28+Math.sin(t/14+k*1.6)*16;t?g.lineTo(x0+t,y):g.moveTo(x0+t,y)});
   wave(ch,(t,k)=>{const x=x0+28+Math.sin(t/14+k*1.6)*16;t?g.lineTo(x,y0+t):g.moveTo(x,y0+t)});wave(ch,(t,k)=>{const x=x1-28+Math.sin(t/14+k*1.6)*16;t?g.lineTo(x,y0+t):g.moveTo(x,y0+t)});g.restore();
  band(x0,y0,cw,ch,4,8);band(x0+56,y0+56,cw-112,ch-112,2,5);band(x0+70,y0+70,cw-140,ch-140,2,2);
  // 四角寶石圓章
  [[x0+28,y0+28],[x1-28,y0+28],[x0+28,y1-28],[x1-28,y1-28]].forEach(([x,y],i)=>gem(x,y,20,ICOL[i]));
  // 頂部：Logo 徽章＋完整麥穗花環
  const my=y0+160;
  const wreath=(dir)=>{for(let k=0;k<13;k++){const a=Math.PI*(.62+k*.06),r=118;const x=cx+dir*Math.cos(a)*r*-1,y=my+Math.sin(a)*r*.95-10;g.save();g.translate(x,y);g.rotate(dir*(a-Math.PI/2)*-1+(dir>0?0:0));g.fillStyle=grad(-10,-10,10,10,GOLD);[-1,1].forEach(d=>{g.save();g.rotate(d*.5);g.beginPath();g.ellipse(d*6,-4,5,11,0,0,7);g.fill();g.restore()});g.restore()}
   g.strokeStyle=grad(cx-120,my,cx+120,my+120,GOLD);g.lineWidth=3;g.beginPath();g.arc(cx,my-10,118,Math.PI*(dir>0?.12:.88-.0),Math.PI*(dir>0?.5:.88),dir<0);g.stroke()};
  // 花環：左右各一弧
  for(const dir of [-1,1]){for(let k=0;k<12;k++){const a=Math.PI/2+dir*(0.25+k*0.11);const x=cx+Math.cos(a)*120,y=my-6+Math.sin(a)*120;g.save();g.translate(x,y);g.rotate(a+(dir>0?Math.PI:0));g.fillStyle=grad(-12,-12,12,12,GOLD);[-1,1].forEach(d=>{g.save();g.rotate(d*.55);g.beginPath();g.ellipse(0,d*9,5,12,0,0,7);g.fill();g.restore()});g.restore()}
   g.strokeStyle=grad(cx-120,my,cx+120,my+120,GOLD);g.lineWidth=3;g.beginPath();if(dir<0)g.arc(cx,my-6,120,Math.PI/2+.2,Math.PI/2+.25+11*.11+.1);else g.arc(cx,my-6,120,Math.PI/2-.25-11*.11-.1,Math.PI/2-.2);g.stroke()}
  medal(cx,my-6,78);
  // 標題
  g.save();g.font='900 108px '+SERIF;g.textAlign='center';g.fillStyle='rgba(90,20,20,.25)';g.fillText('CERTIFICATE',cx+3,my+206);const tg=g.createLinearGradient(0,my+150,0,my+206);tg.addColorStop(0,'#D8453E');tg.addColorStop(.5,'#A8201E');tg.addColorStop(1,'#7A1414');g.fillStyle=tg;g.fillText('CERTIFICATE',cx,my+202);g.lineWidth=2;g.strokeStyle=grad(cx-200,my+110,cx+200,my+210,GOLD);g.strokeText('CERTIFICATE',cx,my+202);g.restore();
  T('CERTIFICATE OF HONOR',cx,my+240,'700 20px '+SERIF,'#8A6A2A');
  // 照片（橢圓金框）
  const pcy=my+430,prx=210,pry=160;g.save();g.shadowColor='rgba(80,50,20,.35)';g.shadowBlur=16;g.beginPath();g.ellipse(cx,pcy,prx+16,pry+16,0,0,7);g.fillStyle=grad(cx-prx,pcy-pry,cx+prx,pcy+pry,GOLD);g.fill();g.restore();
  photoIn(()=>{g.beginPath();g.ellipse(cx,pcy,prx,pry,0,0,7)},cx-prx,pcy-pry,prx*2,pry*2);
  for(let k=0;k<36;k++){const a=k/36*Math.PI*2;pearl(cx+Math.cos(a)*(prx+26),pcy+Math.sin(a)*(pry+26),5,'#FFF6D6','#E9C878')}
  // 獎詞
  const ty=pcy+pry+86;T('Lawlander '+NM+'',cx,ty,'900 46px '+SERIF,NAVY);
  T('for outstanding play in the Lawgic Challenge',cx,ty+56,'700 30px '+SERIF,'#3A3A4A');
  T('is hereby awarded this certificate',cx,ty+100,'700 30px '+SERIF,'#3A3A4A');
  T('Wei & Yang International Law Firm',x0+100,y1-110,'700 24px '+SERIF,'#6A5A40','left');T(_ENDATE,x0+100,y1-78,'700 22px '+SERIF,'#6A5A40','left');
  seal(x1-160,y1-130,62);
  sd=23;dust(40,'#FFE9A8',0);plaque(1262,{});
 },

 award2(){ navyBg();
  const x0=60,y0=50,x1=W-60,y1=1180,cw=x1-x0,ch=y1-y0,cx=W/2;
  g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=40;g.shadowOffsetY=16;const pg=g.createRadialGradient(cx,600,100,cx,600,820);pg.addColorStop(0,'#FFFCF2');pg.addColorStop(1,'#F3E6C8');g.fillStyle=pg;g.fillRect(x0,y0,cw,ch);g.restore();
  // 紙紋
  g.save();g.globalAlpha=.05;sd=50;for(let i=0;i<1200;i++){g.fillStyle='#8A6A2A';g.fillRect(x0+rnd()*cw,y0+rnd()*ch,1,1)}g.restore();
  // 回紋外框（紅底金紋）
  const bw=46;g.save();g.beginPath();g.rect(x0,y0,cw,ch);g.rect(x0+bw,y0+bw,cw-2*bw,ch-2*bw);g.clip('evenodd');const rg=g.createLinearGradient(x0,y0,x1,y1);rg.addColorStop(0,'#A8201E');rg.addColorStop(1,'#7A1414');g.fillStyle=rg;g.fillRect(x0,y0,cw,ch);
   g.strokeStyle=grad(x0,y0,x1,y1,GOLD);g.lineWidth=3;const key=(x,y,s,r)=>{g.save();g.translate(x,y);g.rotate(r);g.beginPath();g.moveTo(-s/2,s/2);g.lineTo(-s/2,-s/2);g.lineTo(s/2,-s/2);g.lineTo(s/2,s/4);g.lineTo(-s/4,s/4);g.lineTo(-s/4,-s/4);g.lineTo(s/4,-s/4);g.stroke();g.restore()};
   for(let x=x0+bw;x<x1-bw;x+=34){key(x+17,y0+bw/2,22,0);key(x+17,y1-bw/2,22,Math.PI)}for(let y=y0+bw;y<y1-bw;y+=34){key(x0+bw/2,y+17,22,-Math.PI/2);key(x1-bw/2,y+17,22,Math.PI/2)}g.restore();
  band(x0,y0,cw,ch,2,6);band(x0+bw,y0+bw,cw-2*bw,ch-2*bw,2,4);g.strokeStyle=grad(x0,y0,x1,y1,GOLD);g.lineWidth=1.2;g.strokeRect(x0+bw+12,y0+bw+12,cw-2*bw-24,ch-2*bw-24);
  // 四角：金色雲紋角花＋寶石
  [[x0+bw+12,y0+bw+12,1,1],[x1-bw-12,y0+bw+12,-1,1],[x0+bw+12,y1-bw-12,1,-1],[x1-bw-12,y1-bw-12,-1,-1]].forEach(([x,y,sx,sy],i)=>{scroll(x,y,sx,sy,.55);gem(x0+bw/2+(sx<0?cw-bw:0),y0+bw/2+(sy<0?ch-bw:0),17,ICOL[i])});
  // 字號
  T('Gacha Certificate No. LUCKY',x0+bw+40,y0+bw+56,'700 22px '+SERIF,'#6A5A40','left');
  // 頂部 Logo + 麥穗花環
  const my=y0+150;
  [-1,1].forEach(dir=>{g.strokeStyle=grad(cx-110,my,cx+110,my+100,GOLD);g.lineWidth=3;g.beginPath();for(let k=0;k<=20;k++){const a=Math.PI/2+dir*(0.35+k*0.075);const x=cx+Math.cos(a)*96,y=my+Math.sin(a)*88;k?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
   for(let k=1;k<=19;k++){const a=Math.PI/2+dir*(0.35+k*0.075);const x=cx+Math.cos(a)*96,y=my+Math.sin(a)*88;const tang=a+dir*Math.PI/2;[-1,1].forEach(d=>{g.save();g.translate(x,y);g.rotate(tang+d*.6*dir);g.fillStyle=grad(-8,-8,8,8,GOLD);g.beginPath();g.ellipse(9,0,9,4,0,0,7);g.fill();g.restore()})}});
  medal(cx,my,62);
  // 標題
  g.save();g.font='900 96px '+SERIF;g.textAlign='center';g.fillStyle='rgba(90,20,20,.22)';g.fillText('CERTIFICATE',cx+3,my+186);const tg=g.createLinearGradient(0,my+100,0,my+184);tg.addColorStop(0,'#D8453E');tg.addColorStop(.55,'#A8201E');tg.addColorStop(1,'#701010');g.fillStyle=tg;g.fillText('CERTIFICATE',cx,my+182);g.lineWidth=2;g.strokeStyle=grad(cx-220,my+100,cx+220,my+184,GOLD);g.strokeText('CERTIFICATE',cx,my+182);g.restore();
  // 得獎留影（相片角）
  const pw=470,ph=300,px=cx-pw/2,py=my+208;g.save();g.translate(cx,py+ph/2);g.rotate(-.015);g.translate(-cx,-(py+ph/2));g.save();g.shadowColor='rgba(80,50,20,.35)';g.shadowBlur=14;g.shadowOffsetY=5;g.fillStyle='#FFFFFF';g.fillRect(px-12,py-12,pw+24,ph+24);g.restore();photoIn(()=>{g.beginPath();g.rect(px,py,pw,ph)},px,py,pw,ph);
   [[px-12,py-12,0],[px+pw+12,py-12,1],[px+pw+12,py+ph+12,2],[px-12,py+ph+12,3]].forEach(([x,y,k])=>{g.save();g.translate(x,y);g.rotate(k*Math.PI/2);g.fillStyle=grad(0,0,46,46,GOLD);g.beginPath();g.moveTo(0,0);g.lineTo(52,0);g.lineTo(0,52);g.closePath();g.fill();g.restore()});g.restore();
  
  // 獎詞
  let ty=py+ph+62;const L=(t,sz=23,c='#2E2A28')=>{T(t,cx,ty,'700 '+sz+'px '+SERIF,c);ty+=sz+11};
  T('Lawlander '+NM+'',cx,ty,'900 36px '+SERIF,NAVY);ty+=44;
  L('One turn of the gacha, heart and soul');L('wins the Luckiest Hand of the Day award');L('Luck duly recorded. See you tomorrow!');L('is hereby awarded this certificate',25,'#A8201E');
  // 署名＋職章
  const sy=ty+80;T('Presented by',x0+bw+70,sy,'700 24px '+SERIF,'#6A5A40','left');T('Wei & Yang International Law Firm',x0+bw+160,sy,'900 28px '+SERIF,'#2E2A28','left');seal(x1-bw-160,sy+12,50);
  // 金箔認證貼紙（扇貝邊）
  {const gx=x1-bw-112,gy=my+150,R=58;g.save();g.shadowColor='rgba(0,0,0,.3)';g.shadowBlur=10;g.beginPath();for(let k=0;k<32;k++){const a=k/32*Math.PI*2;g.arc(gx+Math.cos(a)*R,gy+Math.sin(a)*R,9,a-Math.PI/2,a+Math.PI/2)}g.closePath();g.fillStyle=grad(gx-R,gy-R,gx+R,gy+R,GOLD);g.fill();g.restore();g.strokeStyle='rgba(120,80,20,.6)';g.lineWidth=1.5;g.beginPath();g.arc(gx,gy,R-14,0,7);g.stroke();g.beginPath();g.arc(gx,gy,R-20,0,7);g.stroke();
   runeRing(gx,gy,R-32,'・WEI & YANG・YES WE DO・WEI & YANG・YES WE DO','#7A4E14',9);T('GACHA',gx,gy-2,'900 19px '+SERIF,'#7A1414');T('OK',gx,gy+20,'900 19px '+SERIF,'#7A1414')}
  
  // 分隔線（標題下、日期上）
  const divider=(y,w)=>{g.strokeStyle=grad(cx-w,y,cx+w,y,GOLD);g.lineWidth=2;g.beginPath();g.moveTo(cx-w,y);g.lineTo(cx-18,y);g.moveTo(cx+18,y);g.lineTo(cx+w,y);g.stroke();g.save();g.translate(cx,y);g.rotate(Math.PI/4);g.fillStyle=grad(-8,-8,8,8,GOLD);g.fillRect(-7,-7,14,14);g.restore();[-1,1].forEach(d=>{g.beginPath();g.arc(cx+d*(w+8),y,4,0,7);g.fillStyle=grad(0,0,8,8,GOLD);g.fill()})};
  divider(ty-6,250);
  // 底部：六島寶石列＋兩側麥穗
  const gy2=ty+118;for(let k=0;k<6;k++)islandBadge(cx-125+k*50,gy2,14,ICOL[k],k);
  // 日期（國字）
  T(_ENDATE,cx,ty+32,'700 22px '+SERIF,'#2E2A28');
  T('Valid on every island. Show it off as often as you like.',cx,gy2+44,'700 16px '+SANS,'#8A6A2A');
  sd=23;dust(40,'#FFE9A8',0);plaque(1268,{});
 },

 chest(){ navyBg();
  const cx=W/2,lx0=130,lx1=W-130,ly0=120,ly1=800;
  // 開啟的箱蓋（內側放照片）
  const lid=()=>{g.beginPath();g.moveTo(lx0,ly1);g.lineTo(lx0,ly0+150);g.quadraticCurveTo(lx0,ly0,cx,ly0);g.quadraticCurveTo(lx1,ly0,lx1,ly0+150);g.lineTo(lx1,ly1);g.closePath()};
  g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=40;lid();const lg=g.createLinearGradient(lx0,0,lx1,0);lg.addColorStop(0,'#5A1E2E');lg.addColorStop(.5,'#8A2E44');lg.addColorStop(1,'#4A1626');g.fillStyle=lg;g.fill();g.restore();
  g.lineWidth=16;g.strokeStyle=grad(lx0,ly0,lx1,ly1,GOLD);lid();g.stroke();
  // 箱蓋金色鉚釘
  for(let i=0;i<=22;i++){const t=i/22;let x,y;if(t<.18){x=lx0;y=ly1-(ly1-ly0-150)*(t/.18)}else if(t>.82){x=lx1;y=ly0+150+(ly1-ly0-150)*((t-.82)/.18)}else{const u=(t-.18)/.64;const a=Math.PI+u*Math.PI;x=cx+Math.cos(a)*(cx-lx0);y=ly0+150+Math.sin(a)*150}pearl(x,y,5.5,'#FFF6D6','#E9C878')}
  // 照片（箱蓋內側）
  const ix0=lx0+40,ix1=lx1-40,iy0=ly0+40,iy1=ly1-30;const inner=()=>{g.beginPath();g.moveTo(ix0,iy1);g.lineTo(ix0,iy0+120);g.quadraticCurveTo(ix0,iy0,cx,iy0);g.quadraticCurveTo(ix1,iy0,ix1,iy0+120);g.lineTo(ix1,iy1);g.closePath()};
  photoIn(inner,ix0,iy0,ix1-ix0,iy1-iy0);g.lineWidth=5;g.strokeStyle=grad(ix0,iy0,ix1,iy1,GOLD);inner();g.stroke();
  // 箱身
  const by0=790,by1=1140;g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=30;g.shadowOffsetY=10;g.beginPath();g.moveTo(lx0-30,by0);g.lineTo(lx1+30,by0);g.lineTo(lx1+10,by1);g.lineTo(lx0-10,by1);g.closePath();const bg2=g.createLinearGradient(0,by0,0,by1);bg2.addColorStop(0,'#8A2E44');bg2.addColorStop(1,'#4A1626');g.fillStyle=bg2;g.fill();g.restore();
  // 寶物溢出（寶石、珍珠、水晶）在箱口
  sd=33;for(let i=0;i<26;i++){const x=lx0+20+rnd()*(lx1-lx0-40),y=by0-6+rnd()*26;if(rnd()<.5)gem(x,y,9+rnd()*8,ICOL[(rnd()*6)|0]);else pearl(x,y,7+rnd()*5)}
  crystal(lx0+60,by0-20,44,-.3);crystal(lx1-70,by0-24,50,.3);
  // 金色箍帶
  g.fillStyle=grad(lx0,by0,lx1,by0+30,GOLD);g.fillRect(lx0-30,by0+10,lx1-lx0+60,26);g.fillRect(lx0-22,by1-50,lx1-lx0+44,24);
  [lx0+60,lx1-60].forEach(x=>{g.fillStyle=grad(x-18,by0,x+18,by1,GOLD);g.fillRect(x-16,by0+10,32,by1-by0-10)});
  for(let i=0;i<14;i++){pearl(lx0-14+i*(lx1-lx0+28)/13,by0+23,4.5,'#FFF6D6','#E9C878')}
  // 鎖：Logo 圓章＋本店限定
  medal(cx,by0+120,58);
  {g.save();g.font='900 30px '+SERIF;const w=g.measureText('Exclusive').width+60;g.restore();rr(cx-w/2,by0+200,w,50,25);g.fillStyle=NAVY;g.fill();g.strokeStyle=grad(cx-w/2,0,cx+w/2,0,GOLD);g.lineWidth=3;g.stroke();foilT('Exclusive',cx,by0+236,'900 30px '+SERIF,GOLD,'center',null)}
  for(let k=0;k<6;k++)gem(lx0+140+k*((lx1-lx0-280)/5),by1-38,10,ICOL[k]);
  sd=12;for(let i=0;i<40;i++){spark(rnd()*W,rnd()*700,3+rnd()*9,'#FFF2C0')}
  foilT('The Islands’ Treasure Chest',cx,92,'900 50px '+SERIF);plaque(1262,{});
 },

 chest2(){ navyBg();
  const cx=W/2,lx0=120,lx1=W-120,ly0=130,ly1=780;
  const lid=()=>{g.beginPath();g.moveTo(lx0,ly1);g.lineTo(lx0,ly0+150);g.quadraticCurveTo(lx0,ly0,cx,ly0);g.quadraticCurveTo(lx1,ly0,lx1,ly0+150);g.lineTo(lx1,ly1);g.closePath()};
  g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40;lid();g.fillStyle=grad(lx0,ly0,lx1,ly1,GOLD);g.fill();g.restore();
  // 雕花：箱蓋外框渦卷
  [[lx0+10,ly1-10,1,-1],[lx1-10,ly1-10,-1,-1]].forEach(a=>scroll(...a,.8,[['#6A3E0C',0],['#9A6418',.5],['#6A3E0C',1]]));
  const ix0=lx0+34,ix1=lx1-34,iy0=ly0+34,iy1=ly1-24;const inner=()=>{g.beginPath();g.moveTo(ix0,iy1);g.lineTo(ix0,iy0+124);g.quadraticCurveTo(ix0,iy0,cx,iy0);g.quadraticCurveTo(ix1,iy0,ix1,iy0+124);g.lineTo(ix1,iy1);g.closePath()};
  // 絲絨內襯
  g.save();inner();g.fillStyle='#5A1E3E';g.fill();g.restore();
  const px0=ix0+26,px1=ix1-26,py0=iy0+26,py1=iy1-20;const ph=()=>{g.beginPath();g.moveTo(px0,py1);g.lineTo(px0,py0+110);g.quadraticCurveTo(px0,py0,cx,py0);g.quadraticCurveTo(px1,py0,px1,py0+110);g.lineTo(px1,py1);g.closePath()};
  photoIn(ph,px0,py0,px1-px0,py1-py0);g.lineWidth=4;g.strokeStyle=grad(px0,py0,px1,py1,GOLD);ph();g.stroke();
  for(let i=0;i<=30;i++){const t=i/30;const a=Math.PI+t*Math.PI;pearl(cx+Math.cos(a)*(cx-ix0-6),iy0+124+Math.sin(a)*118,5,'#FFFFFF','#EADFCF')}
  gem(cx,ly0+2,22,'#C9507A');gem(lx0+40,ly0+150,15,'#4A73C9');gem(lx1-40,ly0+150,15,'#2FA866');
  // 箱身（金＋紅絲絨面板）
  const by0=770,by1=1150;g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=30;g.beginPath();g.moveTo(lx0-34,by0);g.lineTo(lx1+34,by0);g.lineTo(lx1+12,by1);g.lineTo(lx0-12,by1);g.closePath();g.fillStyle=grad(lx0,by0,lx1,by1,GOLD);g.fill();g.restore();
  g.beginPath();g.moveTo(lx0+10,by0+44);g.lineTo(lx1-10,by0+44);g.lineTo(lx1-22,by1-40);g.lineTo(lx0+22,by1-40);g.closePath();const vg=g.createLinearGradient(0,by0,0,by1);vg.addColorStop(0,'#8A2E44');vg.addColorStop(1,'#4A1626');g.fillStyle=vg;g.fill();g.strokeStyle='rgba(255,240,200,.6)';g.lineWidth=1.5;g.stroke();
  // 面板雕花
  [[lx0+30,by0+60,1,1],[lx1-30,by0+60,-1,1],[lx0+40,by1-56,1,-1],[lx1-40,by1-56,-1,-1]].forEach(a=>scroll(...a,.5));
  // 寶物堆
  sd=44;for(let i=0;i<70;i++){const x=lx0-10+rnd()*(lx1-lx0+20),y=by0-30+rnd()*46-Math.sin((x-lx0)/(lx1-lx0)*Math.PI)*30;const r=rnd();if(r<.45)gem(x,y,8+rnd()*10,ICOL[(rnd()*6)|0]);else if(r<.85)pearl(x,y,6+rnd()*6);else crystal(x,y,20+rnd()*18,(rnd()-.5)*.8)}
  for(let k=0;k<3;k++){g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1;g.beginPath();for(let i=0;i<=20;i++){const x=lx0+40+k*200+i*14,y=by0+4+Math.sin(i/20*Math.PI)*40;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();for(let i=0;i<=20;i++){const x=lx0+40+k*200+i*14,y=by0+4+Math.sin(i/20*Math.PI)*40;pearl(x,y,4,'#FFFFFF','#EADFCF')}}
  medal(cx,by0+150,62);
  {g.save();g.font='900 30px '+SERIF;const w=g.measureText('Exclusive').width+60;g.restore();rr(cx-w/2,by0+232,w,50,25);g.fillStyle=NAVY;g.fill();g.strokeStyle=grad(cx-w/2,0,cx+w/2,0,GOLD);g.lineWidth=3;g.stroke();foilT('Exclusive',cx,by0+268,'900 30px '+SERIF,GOLD,'center',null)}
  sd=12;for(let i=0;i<46;i++){spark(rnd()*W,rnd()*760,3+rnd()*10,'#FFF2C0')}
  foilT('The Islands’ Treasure Chest',cx,96,'900 50px '+SERIF);plaque(1262,{});
 },
 ball(){ navyBg();
  const cx=W/2,cy=540,R=360;
  // 底座
  const sy=cy+R-40;g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=30;g.beginPath();g.moveTo(cx-170,sy);g.bezierCurveTo(cx-150,sy+80,cx-260,sy+170,cx-300,sy+260);g.lineTo(cx+300,sy+260);g.bezierCurveTo(cx+260,sy+170,cx+150,sy+80,cx+170,sy);g.closePath();g.fillStyle=grad(cx-300,sy,cx+300,sy+260,GOLD);g.fill();g.restore();
  [[cx-250,sy+230,1,-1],[cx+250,sy+230,-1,-1]].forEach(a=>scroll(...a,.7,[['#6A3E0C',0],['#9A6418',.5],['#6A3E0C',1]]));
  for(let k=0;k<6;k++)gem(cx-200+k*80,sy+200,14,ICOL[k]);
  medal(cx,sy+110,52);
  // 托爪
  [-1,1].forEach(d=>{g.strokeStyle=grad(cx-200,sy-100,cx+200,sy,GOLD);g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(cx+d*120,sy+20);g.quadraticCurveTo(cx+d*(R+10),sy-20,cx+d*(R-40),cy+80);g.stroke()});
  // 球
  photoIn(()=>{g.beginPath();g.arc(cx,cy,R,0,7)},cx-R,cy-R,R*2,R*2);
  g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();const sh=g.createRadialGradient(cx-R*.35,cy-R*.4,10,cx,cy,R);sh.addColorStop(0,'rgba(255,255,255,.35)');sh.addColorStop(.35,'rgba(255,255,255,0)');sh.addColorStop(.85,'rgba(120,180,255,.05)');sh.addColorStop(1,'rgba(60,40,140,.55)');g.fillStyle=sh;g.fillRect(cx-R,cy-R,2*R,2*R);
   // 金粉漩渦
   sd=71;for(let i=0;i<160;i++){const a=rnd()*Math.PI*2,r=R*(.55+rnd()*.42);const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.9;g.fillStyle=`rgba(255,${220+rnd()*35|0},150,${.5+rnd()*.5})`;g.beginPath();g.arc(x,y,1+rnd()*2.4,0,7);g.fill()}g.restore();
  g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.ellipse(cx-R*.45,cy-R*.55,R*.18,R*.07,-.7,0,7);g.fill();
  g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=3;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke();
  runeRing(cx,cy,R+30,'WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・','#FFE9A8',22);
  sd=5;for(let i=0;i<30;i++){spark(rnd()*W,rnd()*H*.8,3+rnd()*9,'#FFF2C0')}
  crystal(90,300,60,-.3);crystal(W-90,420,70,.3);
  {g.save();g.font='900 30px '+SERIF;const w=g.measureText('Exclusive').width+60;g.restore();rr(cx-w/2,40,w,50,25);g.fillStyle=NAVY;g.fill();g.strokeStyle=grad(cx-w/2,0,cx+w/2,0,GOLD);g.lineWidth=3;g.stroke();foilT('Exclusive',cx,76,'900 30px '+SERIF,GOLD,'center',null)}
  plaque(1262,{});
 },
 watch(){ navyBg();
  const cx=W/2,cy=640,R=360;
  // 鍊子
  g.strokeStyle=grad(cx-60,0,cx+60,200,GOLD);g.lineWidth=5;for(let i=0;i<14;i++){const y=40+i*16;g.beginPath();g.ellipse(cx+Math.sin(i)*6,y,9,6,i%2?0:Math.PI/2,0,7);g.stroke()}
  // 錶冠
  g.fillStyle=grad(cx-30,cy-R-90,cx+30,cy-R,GOLD);rr(cx-26,cy-R-70,52,50,10);g.fill();g.beginPath();g.arc(cx,cy-R-82,22,0,7);g.strokeStyle=grad(cx-22,0,cx+22,0,GOLD);g.lineWidth=8;g.stroke();
  // 打開的錶蓋（左側，透視）
  g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=30;g.beginPath();g.ellipse(cx-R-60,cy,90,R+20,0,0,7);g.fillStyle=grad(cx-R-150,cy-R,cx-R+30,cy+R,GOLD);g.fill();g.restore();
  g.save();g.beginPath();g.ellipse(cx-R-60,cy,70,R-10,0,0,7);g.clip();g.strokeStyle='rgba(120,70,10,.45)';g.lineWidth=1.5;for(let k=-30;k<30;k++){g.beginPath();g.moveTo(cx-R-160,cy+k*26);g.lineTo(cx-R+40,cy+k*26+60);g.stroke()}g.restore();
  // 錶身
  g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40;g.beginPath();g.arc(cx,cy,R+30,0,7);g.fillStyle=grad(cx-R,cy-R,cx+R,cy+R,GOLD);g.fill();g.restore();
  for(let k=0;k<60;k++){const a=k/60*Math.PI*2;g.fillStyle=k%5?'rgba(90,55,10,.5)':'rgba(90,55,10,.9)';g.save();g.translate(cx+Math.cos(a)*(R+16),cy+Math.sin(a)*(R+16));g.rotate(a);g.fillRect(-1.5,-5,3,10);g.restore()}
  photoIn(()=>{g.beginPath();g.arc(cx,cy,R,0,7)},cx-R,cy-R,R*2,R*2);
  g.lineWidth=6;g.strokeStyle=grad(cx-R,cy-R,cx+R,cy+R,GOLD);g.beginPath();g.arc(cx,cy,R,0,7);g.stroke();
  // 12 刻度寶石（六島色重複）
  for(let k=0;k<12;k++){const a=-Math.PI/2+k/12*Math.PI*2;gem(cx+Math.cos(a)*(R-26),cy+Math.sin(a)*(R-26),k%3?10:16,ICOL[k%6])}

  g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.ellipse(cx-R*.35,cy-R*.5,R*.4,R*.12,-.6,0,7);g.fill();
  T('YES, WE DO! Moment',cx,cy+R+96,'900 40px '+SERIF,'#FFF2C0');
  {g.save();g.font='900 26px '+SERIF;const w=g.measureText('Exclusive').width+50;g.restore();rr(cx+R-40,cy-R-60,w,44,22);g.fillStyle=NAVY;g.fill();g.strokeStyle=grad(0,0,200,0,GOLD);g.lineWidth=3;g.stroke();foilT('Exclusive',cx+R-40+w/2,cy-R-30,'900 26px '+SERIF,GOLD,'center',null)}
  sd=9;for(let i=0;i<30;i++){spark(rnd()*W,rnd()*H*.85,3+rnd()*9,'#FFF2C0')}
  plaque(1262,{});
 },
 stage(){ navyBg();
  const x0=60,x1=W-60,y0=70,y1=1150,cx=W/2;
  // 金色舞台框（拱）
  const arch=(i)=>{g.beginPath();g.moveTo(x0+i,y1-i);g.lineTo(x0+i,y0+220);g.quadraticCurveTo(x0+i,y0+i,cx,y0+i);g.quadraticCurveTo(x1-i,y0+i,x1-i,y0+220);g.lineTo(x1-i,y1-i);g.closePath()};
  g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40;arch(0);g.fillStyle=grad(x0,y0,x1,y1,GOLD);g.fill();g.restore();
  arch(36);g.fillStyle='#2A0E1A';g.fill();
  // 舞台（照片）
  const px0=x0+130,px1=x1-130,py0=y0+190,py1=y1-190;photoIn(()=>{g.beginPath();g.rect(px0,py0,px1-px0,py1-py0)},px0,py0,px1-px0,py1-py0);
  // 布幕
  const curtain=(side)=>{const xs=side<0?x0+36:x1-36,xe=side<0?px0+60:px1-60;g.save();arch(36);g.clip();const n=7;for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n;const a=xs+(xe-xs)*t0,b=xs+(xe-xs)*t1;const cg=g.createLinearGradient(a,0,b,0);cg.addColorStop(0,'#5A0E1E');cg.addColorStop(.5,'#C02840');cg.addColorStop(1,'#5A0E1E');g.fillStyle=cg;g.beginPath();g.moveTo(a,y0);g.lineTo(b,y0);g.quadraticCurveTo(b+(xe>xs?-10:10),py1-200,(a+b)/2+(xs<xe?-40:40)*(1-t0),y1-40);g.lineTo(a+(xs<xe?-30:30),y1-40);g.closePath();g.fill()}g.restore();
   // 金流蘇綁帶
   const tx=side<0?px0-20:px1+20,ty=py0+520;g.strokeStyle=grad(tx-40,ty,tx+40,ty,GOLD);g.lineWidth=10;g.beginPath();g.moveTo(side<0?x0+40:x1-40,ty-40);g.quadraticCurveTo(tx,ty+20,tx+(side<0?20:-20),ty);g.stroke();g.fillStyle=grad(tx-10,ty,tx+10,ty+60,GOLD);g.beginPath();g.moveTo(tx-12,ty+4);g.lineTo(tx+12,ty+4);g.lineTo(tx+18,ty+60);g.lineTo(tx-18,ty+60);g.closePath();g.fill();gem(tx,ty+2,10,'#4A73C9')};
  curtain(-1);curtain(1);
  // 上方垂幕
  g.save();arch(36);g.clip();for(let k=0;k<9;k++){const a=x0+36+k*(x1-x0-72)/9,b=a+(x1-x0-72)/9;const cg=g.createLinearGradient(0,y0,0,py0+40);cg.addColorStop(0,'#5A0E1E');cg.addColorStop(1,'#B02238');g.fillStyle=cg;g.beginPath();g.moveTo(a,y0);g.lineTo(b,y0);g.lineTo(b,py0);g.quadraticCurveTo((a+b)/2,py0+50,a,py0);g.closePath();g.fill();g.strokeStyle=grad(a,0,b,0,GOLD);g.lineWidth=3;g.beginPath();g.moveTo(b,py0);g.quadraticCurveTo((a+b)/2,py0+50,a,py0);g.stroke()}g.restore();
  // 舞台地板邊＋腳燈
  g.fillStyle=grad(px0-80,py1,px1+80,py1+60,GOLD);g.fillRect(x0+36,py1,x1-x0-72,26);for(let k=0;k<9;k++){const x=px0-40+k*((px1-px0+80)/8);g.fillStyle='#FFE9A0';g.beginPath();g.ellipse(x,py1+40,14,8,0,0,7);g.fill();g.fillStyle=grad(x-14,py1+40,x+14,py1+60,GOLD);g.fillRect(x-14,py1+40,28,12)}
  // 頂部徽章＋本店限定
  medal(cx,y0+60,58);
  {g.save();g.font='900 28px '+SERIF;const w=g.measureText('Exclusive').width+56;g.restore();rr(cx-w/2,y1-150,w,48,24);g.fillStyle=NAVY;g.fill();g.strokeStyle=grad(cx-w/2,0,cx+w/2,0,GOLD);g.lineWidth=3;g.stroke();foilT('Exclusive',cx,y1-116,'900 28px '+SERIF,GOLD,'center',null)}
  for(let k=0;k<6;k++)gem(x0+18,y0+300+k*130,12,ICOL[k]),gem(x1-18,y0+300+k*130,12,ICOL[k]);
  plaque(1262,{});
 },

 museum(){ // 美術館典藏
  const wg=g.createLinearGradient(0,0,0,H);wg.addColorStop(0,'#3A1424');wg.addColorStop(1,'#22101A');g.fillStyle=wg;g.fillRect(0,0,W,H);
  // 牆面錦緞紋
  g.save();g.globalAlpha=.12;for(let y=30;y<1000;y+=90)for(let x=(y/90%2)*60;x<W;x+=120){logoAt(x,y,44)}g.restore();
  // 護牆板
  g.fillStyle='#1A0A12';g.fillRect(0,1000,W,350);g.strokeStyle=grad(0,0,W,0,GOLD);g.lineWidth=4;g.beginPath();g.moveTo(0,1000);g.lineTo(W,1000);g.stroke();
  // 聚光燈
  g.save();const sp=g.createLinearGradient(0,0,0,900);sp.addColorStop(0,'rgba(255,236,190,.35)');sp.addColorStop(1,'rgba(255,236,190,0)');g.fillStyle=sp;g.beginPath();g.moveTo(W/2-40,0);g.lineTo(W/2+40,0);g.lineTo(W/2+420,900);g.lineTo(W/2-420,900);g.closePath();g.fill();g.restore();
  g.fillStyle=grad(W/2-60,0,W/2+60,40,GOLD);rr(W/2-70,-10,140,46,12);g.fill();
  // 巴洛克金框
  const fx=170,fy=110,fw=W-340,fh=820;
  g.save();g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=40;g.shadowOffsetY=20;g.fillStyle=grad(fx-60,fy-60,fx+fw+60,fy+fh+60,GOLD);rr(fx-70,fy-70,fw+140,fh+140,18);g.fill();g.restore();
  g.save();g.strokeStyle='rgba(90,55,10,.5)';g.lineWidth=2;for(let k=0;k<6;k++){rr(fx-60+k*10,fy-60+k*10,fw+120-k*20,fh+120-k*20,14);g.stroke()}g.restore();
  for(let i=0;i<=40;i++){pearl(fx-34+i*(fw+68)/40,fy-34,4.5,'#FFF6D6','#C99A44');pearl(fx-34+i*(fw+68)/40,fy+fh+34,4.5,'#FFF6D6','#C99A44')}
  [[fx-70,fy-70,1,1],[fx+fw+70,fy-70,-1,1],[fx-70,fy+fh+70,1,-1],[fx+fw+70,fy+fh+70,-1,-1]].forEach(a=>scroll(...a,.9,[['#5A3410',0],['#C99A44',.4],['#FFF0C0',.5],['#8A5A1C',1]]));
  g.fillStyle='#2A1408';g.fillRect(fx-12,fy-12,fw+24,fh+24);
  photoIn(()=>{g.beginPath();g.rect(fx,fy,fw,fh)},fx,fy,fw,fh);
  // 油畫筆觸質感
  g.save();g.globalAlpha=.07;sd=9;for(let i=0;i<900;i++){g.strokeStyle=rnd()<.5?'#000':'#fff';g.lineWidth=1+rnd()*2;const x=fx+rnd()*fw,y=fy+rnd()*fh;g.beginPath();g.moveTo(x,y);g.lineTo(x+8+rnd()*14,y+(rnd()-.5)*4);g.stroke()}g.restore();
  gem(W/2,fy-70,24,'#C9507A');
  // 紅絲絨圍欄
  [140,W-140].forEach(x=>{g.fillStyle=grad(x-14,1040,x+14,1240,GOLD);rr(x-10,1050,20,170,6);g.fill();g.beginPath();g.arc(x,1046,16,0,7);g.fill();g.fillRect(x-36,1218,72,16)});
  g.strokeStyle='#A8201E';g.lineWidth=16;g.lineCap='round';g.beginPath();g.moveTo(140,1070);g.quadraticCurveTo(W/2,1170,W-140,1070);g.stroke();g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=4;g.beginPath();g.moveTo(140,1064);g.quadraticCurveTo(W/2,1162,W-140,1064);g.stroke();
  // 銅牌
  const bx=W/2-230,by=1010;g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=10;g.fillStyle=grad(bx,by,bx+460,by+96,GOLD);rr(bx,by,460,96,8);g.fill();g.restore();
  T('《'+NM+': Island Visit》',W/2,by+42,'900 30px '+SERIF,'#3A2408');T('Wei & Yang Museum Collection | Priceless',W/2,by+78,'700 20px '+SERIF,'#5A3A10');
  plaque(1272,{});
 },
 magazine(){ // 雜誌封面
  photoIn(()=>{g.beginPath();g.rect(0,0,W,H)},0,0,W,H);
  const tg=g.createLinearGradient(0,0,0,H);tg.addColorStop(0,'rgba(10,15,40,.55)');tg.addColorStop(.25,'rgba(10,15,40,0)');tg.addColorStop(.62,'rgba(10,15,40,0)');tg.addColorStop(1,'rgba(10,15,40,.85)');g.fillStyle=tg;g.fillRect(0,0,W,H);
  // 刊頭
  g.save();g.font='900 118px '+SERIF;g.textAlign='center';g.fillStyle='rgba(0,0,0,.35)';g.fillText('Wei & Yang',W/2+4,184);g.fillStyle=grad(0,40,0,190,[['#FFF6D6',0],['#F2D488',.4],['#C99A44',1]]);g.fillText('Wei & Yang',W/2,180);g.restore();
  T('WEI & YANG ISLAND WEEKLY　|　WINTER 2026　|　SPECIAL ISSUE',W/2,224,'700 24px '+SANS,'#FFF2C0');
  g.fillStyle='#A8201E';rr(60,250,260,52,6);g.fill();T('COVER STAR',190,286,'900 28px '+SERIF,'#FFFFFF');
  // 左側標題群
  const L=(t1,t2,y)=>{T(t1,64,y,'900 40px '+SERIF,'#FFFFFF','left');T(t2,64,y+38,'700 24px '+SANS,'#F6E2A8','left')};
  L('EXCLUSIVE',''+NM+': I came to look around and fell in love',380);
  L('SIX ISLANDS','How to see all six in one day',500);
  // 右下角大標
  g.save();g.font='900 78px '+SERIF;g.textAlign='right';g.fillStyle='rgba(0,0,0,.4)';g.fillText('Most Law-Savvy',W-56,1018);g.fillStyle='#FFFFFF';g.fillText('Most Law-Savvy',W-60,1014);g.font='900 78px '+SERIF;g.fillStyle='rgba(0,0,0,.55)';g.fillText('Lawlander of the Year',W-56,1104);g.fillStyle='#FFD86A';g.fillText('Lawlander of the Year',W-60,1100);g.restore();
  
  // 條碼＋Logo 圓章＋價格
  g.fillStyle='#FFFFFF';rr(60,1060,190,110,8);g.fill();sd=6;for(let x=72;x<238;x+=3){if(rnd()<.6){g.fillStyle='#111';g.fillRect(x,1072,rnd()<.3?3:1.5,64)}}T('YES WE DO',155,1160,'700 16px WYRound,monospace','#111');
  medal(W-120,360,62);
  premium(window.__t||0);plaque(1272,{});
 },
 cup(){ navyBg();
  const cx=W/2;
  // 杯身
  const cy0=150,cy1=760;g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40;g.beginPath();g.moveTo(cx-380,cy0);g.lineTo(cx+380,cy0);g.bezierCurveTo(cx+380,cy1-120,cx+200,cy1,cx+80,cy1+20);g.lineTo(cx-80,cy1+20);g.bezierCurveTo(cx-200,cy1,cx-380,cy1-120,cx-380,cy0);g.closePath();g.fillStyle=grad(cx-380,cy0,cx+380,cy1,GOLD);g.fill();g.restore();
  // 杯口
  g.beginPath();g.ellipse(cx,cy0,380,40,0,0,7);g.fillStyle=grad(cx-380,cy0-40,cx+380,cy0+40,GOLD);g.fill();g.beginPath();g.ellipse(cx,cy0,350,28,0,0,7);g.fillStyle='#7A4E14';g.fill();
  for(let i=0;i<=36;i++){const a=i/36*Math.PI;pearl(cx-Math.cos(a)*372,cy0+Math.sin(a)*38+6,5.5,'#FFF6D6','#E9C878')}
  // 把手
  [-1,1].forEach(d=>{g.strokeStyle=grad(cx+d*380,cy0,cx+d*520,cy1,GOLD);g.lineWidth=36;g.lineCap='round';g.beginPath();g.moveTo(cx+d*370,cy0+80);g.bezierCurveTo(cx+d*540,cy0+60,cx+d*540,cy0+420,cx+d*300,cy0+470);g.stroke();g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=6;g.beginPath();g.moveTo(cx+d*380,cy0+76);g.bezierCurveTo(cx+d*520,cy0+60,cx+d*522,cy0+400,cx+d*310,cy0+452);g.stroke()});
  // 杯身照片（盾形）
  const sx0=cx-260,sx1=cx+260,sy0=cy0+60,sy1=cy1-80;const shield=()=>{g.beginPath();g.moveTo(sx0,sy0);g.lineTo(sx1,sy0);g.lineTo(sx1,sy0+300);g.quadraticCurveTo(sx1,sy1-40,cx,sy1);g.quadraticCurveTo(sx0,sy1-40,sx0,sy0+300);g.closePath()};
  photoIn(shield,sx0,sy0,sx1-sx0,sy1-sy0);g.lineWidth=10;g.strokeStyle=grad(sx0,sy0,sx1,sy1,[['#6A3E0C',0],['#FFF0C0',.4],['#9A6418',1]]);shield();g.stroke();
  // 高光
  g.save();g.globalAlpha=.25;g.fillStyle='#FFFFFF';g.beginPath();g.ellipse(cx-330,cy0+200,16,140,.1,0,7);g.fill();g.restore();
  // 杯腳＋底座
  g.fillStyle=grad(cx-60,cy1,cx+60,cy1+120,GOLD);g.beginPath();g.moveTo(cx-70,cy1+10);g.lineTo(cx+70,cy1+10);g.lineTo(cx+40,cy1+120);g.lineTo(cx-40,cy1+120);g.closePath();g.fill();
  g.beginPath();g.ellipse(cx,cy1+120,90,22,0,0,7);g.fill();
  g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=20;g.fillStyle='#1A2750';rr(cx-300,cy1+140,600,190,16);g.fill();g.restore();g.strokeStyle=grad(cx-300,0,cx+300,0,GOLD);g.lineWidth=5;rr(cx-300,cy1+140,600,190,16);g.stroke();
  foilT('YES, WE DO! Cup',cx,cy1+214,'900 56px '+SERIF);T('Champion Lawlander '+NM+'',cx,cy1+262,'700 26px '+SERIF,'#F6E2A8');for(let k=0;k<6;k++)gem(cx-200+k*80,cy1+302,11,ICOL[k]);
  gem(cx,cy0+30,0.1,'#000');medal(cx,cy0-6,40);
  sd=31;for(let i=0;i<40;i++){spark(rnd()*W,rnd()*H*.75,3+rnd()*10,'#FFF2C0')}
  premium(window.__t||0);plaque(1272,{});
 },
 locket(){ navyBg();
  const cx=W/2,cy=640,rx=330,ry=420;
  // 珍珠鍊
  for(let i=0;i<40;i++){const t=i/39;const x=cx+(t-.5)*560,y=20+Math.sin(t*Math.PI)*160;pearl(x,y,8,'#FFFFFF','#EADFCF')}
  g.strokeStyle=grad(cx-20,170,cx+20,220,GOLD);g.lineWidth=10;g.beginPath();g.arc(cx,cy-ry-40,24,0,7);g.stroke();
  // 打開的蓋子（左，鑲寶石）
  g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=30;g.beginPath();g.ellipse(cx-rx-70,cy,110,ry+20,0,0,7);g.fillStyle=grad(cx-rx-180,cy-ry,cx-rx+40,cy+ry,GOLD);g.fill();g.restore();
  for(let k=0;k<14;k++){const a=k/14*Math.PI*2;gem(cx-rx-70+Math.cos(a)*80,cy+Math.sin(a)*(ry-20),9,ICOL[k%6])}gem(cx-rx-70,cy,24,'#C9507A');
  // 墜身
  g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40;g.beginPath();g.ellipse(cx,cy,rx+44,ry+44,0,0,7);g.fillStyle=grad(cx-rx,cy-ry,cx+rx,cy+ry,GOLD);g.fill();g.restore();
  for(let k=0;k<40;k++){const a=k/40*Math.PI*2;gem(cx+Math.cos(a)*(rx+24),cy+Math.sin(a)*(ry+24),k%5?7:11,k%5?'#E6F2FF':ICOL[(k/5)%6|0])}
  photoIn(()=>{g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,7)},cx-rx,cy-ry,rx*2,ry*2);g.lineWidth=5;g.strokeStyle=grad(cx-rx,cy-ry,cx+rx,cy+ry,GOLD);g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,7);g.stroke();
  // 底部垂墜寶石
  g.strokeStyle=grad(cx-5,cy+ry+40,cx+5,cy+ry+110,GOLD);g.lineWidth=3;g.beginPath();g.moveTo(cx,cy+ry+44);g.lineTo(cx,cy+ry+80);g.stroke();crystal(cx,cy+ry+124,48,0,[['#FFC2D8',0],['#FFFFFF',.35],['#E06A94',1]]);
  medal(cx,cy-ry-44,38);
  {g.save();g.font='900 26px '+SERIF;const w=g.measureText('Exclusive').width+50;g.restore();rr(cx+rx-20,cy+ry-10,w,44,22);g.fillStyle=NAVY;g.fill();g.strokeStyle=grad(0,0,200,0,GOLD);g.lineWidth=3;g.stroke();foilT('Exclusive',cx+rx-20+w/2,cy+ry+20,'900 26px '+SERIF,GOLD,'center',null)}
  sd=17;for(let i=0;i<40;i++){spark(rnd()*W,rnd()*H*.85,3+rnd()*9,'#FFF2C0')}
  plaque(1272,{});
 },
 codex(){ navyBg();
  const bx=120,by=90,bw=W-240,bh=1080,cx=W/2;
  // 書背厚度
  g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40;g.shadowOffsetY=16;g.fillStyle='#E9DCC0';rr(bx+14,by+14,bw,bh,14);g.fill();g.restore();for(let k=0;k<8;k++){g.strokeStyle='rgba(120,90,50,.3)';g.beginPath();g.moveTo(bx+bw+2+k*1.5,by+20);g.lineTo(bx+bw+2+k*1.5,by+bh+10);g.stroke()}
  // 封面（深藍皮革＋金邊）
  const cg=g.createLinearGradient(bx,by,bx+bw,by+bh);cg.addColorStop(0,'#26377A');cg.addColorStop(1,'#121B44');g.fillStyle=cg;rr(bx,by,bw,bh,14);g.fill();
  g.save();g.globalAlpha=.06;sd=3;for(let i=0;i<3000;i++){g.fillStyle='#fff';g.fillRect(bx+rnd()*bw,by+rnd()*bh,1,1)}g.restore();
  band(bx+30,by+30,bw-60,bh-60,10,10);band(bx+56,by+56,bw-112,bh-112,6,3);
  // 金屬護角
  [[bx,by,0],[bx+bw,by,1],[bx+bw,by+bh,2],[bx,by+bh,3]].forEach(([x,y,k])=>{g.save();g.translate(x,y);g.rotate(k*Math.PI/2);g.fillStyle=grad(0,0,120,120,GOLD);g.beginPath();g.moveTo(0,0);g.lineTo(130,0);g.quadraticCurveTo(60,20,30,60);g.quadraticCurveTo(20,90,0,130);g.closePath();g.fill();g.restore();gem(x+(k==1||k==2?-40:40),y+(k>1?-40:40),16,ICOL[k])});
  // 標題
  foilT('GOLDEN CODE',cx,by+170,'900 72px '+SERIF);T('THE GOLDEN CODEX OF WEI & YANG ISLAND',cx,by+214,'700 20px '+SERIF,'#D9BE7C');
  // 照片（嵌入，拱形＋珍珠）
  const pw=580,ph=600,px=cx-pw/2,py=by+260;const ar=()=>{g.beginPath();g.moveTo(px,py+ph);g.lineTo(px,py+pw/2);g.arc(cx,py+pw/2,pw/2,Math.PI,0);g.lineTo(px+pw,py+ph);g.closePath()};
  g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=20;ar();g.fillStyle='#000';g.fill();g.restore();photoIn(ar,px,py,pw,ph);g.lineWidth=12;g.strokeStyle=grad(px,py,px+pw,py+ph,GOLD);ar();g.stroke();
  for(let i=0;i<=26;i++){const a=Math.PI+i/26*Math.PI;pearl(cx+Math.cos(a)*(pw/2+18),py+pw/2+Math.sin(a)*(pw/2+18),6,'#FFF6D6','#E9C878')}
  [[px-18,py+pw/2],[px+pw+18,py+pw/2],[px-18,py+ph],[px+pw+18,py+ph]].forEach(([x,y],k)=>gem(x,y,14,ICOL[k+2]));
  medal(cx,py+ph+80,52);T('Island Treasure',cx,py+ph+166,'900 30px '+SERIF,'#F6E2A8');
  // 金扣帶
  g.fillStyle=grad(bx+bw-40,cx,bx+bw+40,cx+60,GOLD);rr(bx+bw-30,by+bh/2-60,70,120,10);g.fill();gem(bx+bw+4,by+bh/2,16,'#C9507A');
  premium(window.__t||0);plaque(1272,{});
 },

 museum2(){ // 美術館典藏（寫實版）
  const fx=180,fy=280,fw=560,fh=600;
  const wg=g.createLinearGradient(0,0,0,H);wg.addColorStop(0,'#4A1626');wg.addColorStop(1,'#2E0E18');g.fillStyle=wg;g.fillRect(0,0,W,H);
  // 錦緞壁紙紋
  g.save();g.globalAlpha=.09;g.strokeStyle='#F2D488';g.lineWidth=1.4;for(let y=0;y<980;y+=70)for(let x=(y/70%2)*45;x<W;x+=90){g.beginPath();g.moveTo(x,y-26);g.bezierCurveTo(x+22,y-10,x+22,y+10,x,y+26);g.bezierCurveTo(x-22,y+10,x-22,y-10,x,y-26);g.stroke()}g.restore();
  // 軌道投射燈＋光照在牆上
  g.fillStyle='#1A1A1A';g.fillRect(0,0,W,22);[fx+fw/2-220,fx+fw/2+220].forEach(x=>{g.fillStyle='#222';rr(x-26,14,52,70,10);g.fill();g.fillStyle='#FFF3D0';g.beginPath();g.ellipse(x,84,22,7,0,0,7);g.fill()});
  g.save();g.globalCompositeOperation='lighter';[fx+fw/2-220,fx+fw/2+220].forEach(x=>{const lg=g.createRadialGradient(W/2,520,40,W/2,520,620);lg.addColorStop(0,'rgba(255,220,160,.20)');lg.addColorStop(1,'rgba(255,220,160,0)');g.fillStyle=lg;g.beginPath();g.moveTo(x-20,86);g.lineTo(x+20,86);g.lineTo(fx+fw/2+(x>W/2?460:-100),1000);g.lineTo(fx+fw/2+(x>W/2?100:-460),1000);g.closePath();g.fill()});g.restore();
  // 護牆板＋大理石地
  g.fillStyle='#1E0A12';g.fillRect(0,990,W,40);g.strokeStyle=grad(0,0,W,0,GOLD);g.lineWidth=3;g.beginPath();g.moveTo(0,990);g.lineTo(W,990);g.stroke();
  const fl=g.createLinearGradient(0,1030,0,H);fl.addColorStop(0,'#D9D2C6');fl.addColorStop(1,'#B9B0A2');g.fillStyle=fl;g.fillRect(0,1030,W,H-1030);g.save();g.globalAlpha=.25;g.strokeStyle='#8A8070';g.lineWidth=1;sd=3;for(let i=0;i<14;i++){g.beginPath();let x=rnd()*W,y=1040+rnd()*300;g.moveTo(x,y);for(let k=0;k<6;k++){x+=40+rnd()*60;y+=(rnd()-.5)*30;g.lineTo(x,y)}g.stroke()}g.restore();
  // 寫實雕花金框：多層斜面
  
  g.save();g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=50;g.shadowOffsetX=14;g.shadowOffsetY=24;g.fillStyle='#8A5A1C';g.fillRect(fx-96,fy-96,fw+192,fh+192);g.restore();
  const bands=[[96,[['#5A3410',0],['#E9C878',.3],['#FFF3C8',.45],['#B07A26',.7],['#5A3410',1]]],[78,[['#3A2008',0],['#9A6A22',.5],['#3A2008',1]]],[66,[['#7A4E14',0],['#F2D488',.35],['#FFF6D6',.5],['#C99A44',.75],['#7A4E14',1]]],[44,[['#4A2C0C',0],['#B07A26',.5],['#4A2C0C',1]]],[34,[['#9A6A22',0],['#FBE6A8',.4],['#9A6A22',1]]],[20,[['#5A3410',0],['#C99A44',.5],['#5A3410',1]]]];
  bands.forEach(([o,st])=>{g.fillStyle=grad(fx-o,fy-o,fx+fw+o,fy+fh+o,st);g.fillRect(fx-o,fy-o,fw+2*o,fh+2*o)});
  // 珠飾線＋葉紋
  for(let i=0;i<=46;i++){const x=fx-56+i*(fw+112)/46;pearl(x,fy-56,4,'#FFF6D6','#B07A26');pearl(x,fy+fh+56,4,'#FFF6D6','#B07A26')}for(let i=0;i<=40;i++){const y=fy-56+i*(fh+112)/40;pearl(fx-56,y,4,'#FFF6D6','#B07A26');pearl(fx+fw+56,y,4,'#FFF6D6','#B07A26')}
  const leaf=(x,y,r,sx,sy)=>{g.save();g.translate(x,y);g.scale(sx,sy);for(let k=0;k<5;k++){g.save();g.rotate(-.9+k*.45);g.fillStyle=grad(0,-r,10,0,[['#FFF3C8',0],['#C99A44',.5],['#6A3E0C',1]]);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(r*.35,-r*.5,0,-r);g.quadraticCurveTo(-r*.35,-r*.5,0,0);g.fill();g.restore()}g.restore()};
  [[fx-96,fy-96,1,1],[fx+fw+96,fy-96,-1,1],[fx-96,fy+fh+96,1,-1],[fx+fw+96,fy+fh+96,-1,-1]].forEach(([x,y,sx,sy])=>{leaf(x+sx*40,y+sy*40,70,sx,sy);g.save();g.translate(x+sx*40,y+sy*40);g.beginPath();g.arc(0,0,20,0,7);g.fillStyle=grad(-20,-20,20,20,GOLD);g.fill();g.restore()});
  gem(fx+fw/2,fy-82,16,'#A8201E');leaf(fx+fw/2,fy+fh+96,60,1,-1);
  // 亞麻襯邊
  g.fillStyle='#EFE6D2';g.fillRect(fx-14,fy-14,fw+28,fh+28);g.strokeStyle='rgba(120,90,50,.5)';g.lineWidth=2;g.strokeRect(fx-4,fy-4,fw+8,fh+8);
  photoIn(()=>{g.beginPath();g.rect(fx,fy,fw,fh)},fx,fy,fw,fh);
  // 油畫質感與清漆反光
  g.save();g.beginPath();g.rect(fx,fy,fw,fh);g.clip();g.globalAlpha=.08;sd=9;for(let i=0;i<1400;i++){g.strokeStyle=rnd()<.5?'#000':'#fff';g.lineWidth=1+rnd()*2.5;const x=fx+rnd()*fw,y=fy+rnd()*fh;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+6,y-3,x+10+rnd()*12,y+(rnd()-.5)*5);g.stroke()}g.globalAlpha=1;const vg=g.createLinearGradient(fx,fy,fx+fw,fy+fh);vg.addColorStop(0,'rgba(255,240,210,.14)');vg.addColorStop(.4,'rgba(255,240,210,0)');vg.addColorStop(1,'rgba(40,20,0,.18)');g.fillStyle=vg;g.fillRect(fx,fy,fw,fh);g.restore();
  // 牆上說明卡
  const lx=fx+fw+112,ly=fy+fh-160;g.save();g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=8;g.fillStyle='#FAF7F0';g.fillRect(lx,ly,0,0);g.restore();
  {const cx2=W-110,cy2=fy+fh+150;}
  // 圍欄
  [150,W-150].forEach(x=>{g.fillStyle=grad(x-14,1060,x+14,1240,GOLD);rr(x-9,1070,18,160,6);g.fill();g.beginPath();g.arc(x,1064,15,0,7);g.fill();g.beginPath();g.ellipse(x,1236,40,12,0,0,7);g.fill()});
  g.strokeStyle='#8A1424';g.lineWidth=18;g.lineCap='round';g.beginPath();g.moveTo(150,1090);g.quadraticCurveTo(W/2,1200,W-150,1090);g.stroke();g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=4;g.beginPath();g.moveTo(150,1083);g.quadraticCurveTo(W/2,1192,W-150,1083);g.stroke();
  // 說明卡（掛在牆上右下，白卡）
  const cX=870,cY=fy+fh-150;g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=10;g.shadowOffsetY=4;g.fillStyle='#FBF8F1';g.fillRect(cX,cY,180,150);g.restore();
  T(''+NM+'',cX+14,cY+30,'900 20px '+SERIF,'#222','left');T('《Island Visit》',cX+14,cY+56,'italic 700 17px '+SERIF,'#333','left');T(_Y+'　Digital oil',cX+14,cY+80,'500 14px '+SANS,'#555','left');T('Wei & Yang Museum',cX+14,cY+106,'700 14px '+SANS,'#8A1424','left');T('Permanent Collection',cX+14,cY+128,'700 14px '+SANS,'#8A1424','left');foilT('Exclusive',cX+90,cY-30,'900 26px '+SERIF,GOLD,'center',null);
  // 頂部館名
  T('WEI & YANG MUSEUM OF ART',W/2,60,'700 22px '+SERIF,'#E9C878');foilT('Wei & Yang Museum',W/2,116,'900 44px '+SERIF);
  plaque(1280,{});
 },
 premiere(){ // 首映會看板
  navyBg();
  const x0=90,y0=100,x1=W-90,y1=1110,cx=W/2;
  // 外框＋燈泡
  g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40;g.fillStyle=grad(x0,y0,x1,y1,GOLD);rr(x0,y0,x1-x0,y1-y0,26);g.fill();g.restore();
  g.fillStyle='#4A0E1C';rr(x0+28,y0+28,x1-x0-56,y1-y0-56,16);g.fill();
  const bulb=(x,y)=>{g.fillStyle='rgba(255,230,150,.35)';g.beginPath();g.arc(x,y,13,0,7);g.fill();const bg2=g.createRadialGradient(x-3,y-3,1,x,y,9);bg2.addColorStop(0,'#FFFFFF');bg2.addColorStop(.5,'#FFF0B0');bg2.addColorStop(1,'#F2B84B');g.fillStyle=bg2;g.beginPath();g.arc(x,y,9,0,7);g.fill()};
  for(let i=0;i<=22;i++){bulb(x0+14+i*(x1-x0-28)/22,y0+14);bulb(x0+14+i*(x1-x0-28)/22,y1-14)}for(let i=1;i<28;i++){bulb(x0+14,y0+14+i*(y1-y0-28)/28);bulb(x1-14,y0+14+i*(y1-y0-28)/28)}
  // 片名橫幅
  g.save();g.font='900 96px '+SERIF;g.textAlign='center';g.fillStyle='rgba(0,0,0,.4)';g.fillText('YES WE DO',cx+4,y0+150);g.fillStyle=grad(0,y0+60,0,y0+150,[['#FFF6D6',0],['#F2D488',.45],['#C99A44',1]]);g.fillText('YES WE DO',cx,y0+146);g.restore();
  T('WEI & YANG　THE MOVIE',cx,y0+190,'700 24px '+SERIF,'#F6E2A8');
  // 海報照片
  const px=x0+70,py=y0+220,pw=x1-x0-140,ph=620;g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=20;g.fillStyle='#000';g.fillRect(px,py,pw,ph);g.restore();photoIn(()=>{g.beginPath();g.rect(px,py,pw,ph)},px,py,pw,ph);
  const pg=g.createLinearGradient(0,py+ph-200,0,py+ph);pg.addColorStop(0,'rgba(0,0,0,0)');pg.addColorStop(1,'rgba(0,0,0,.75)');g.fillStyle=pg;g.fillRect(px,py+ph-200,pw,200);
  T('Lawlander '+NM+' in a leading role',cx,py+ph-70,'900 40px '+SERIF,'#FFFFFF');T('Now showing on every island',cx,py+ph-24,'700 26px '+SERIF,'#F6E2A8');
  g.strokeStyle=grad(px,py,px+pw,py+ph,GOLD);g.lineWidth=6;g.strokeRect(px,py,pw,ph);
  // 底部演職員表＋本店限定
  T('Produced by Wei & Yang　Camera: Six Island Cams　Thanks: every Lawlander',cx,py+ph+56,'700 20px '+SANS,'#E9D7A8');
  medal(cx-120,py+ph+124,40);seal(cx+120,py+ph+124,44);
  // 紅毯
  g.fillStyle='#A8201E';g.beginPath();g.moveTo(cx-120,y1+6);g.lineTo(cx+120,y1+6);g.lineTo(cx+260,H);g.lineTo(cx-260,H);g.closePath();g.fill();
  sd=15;for(let i=0;i<30;i++){spark(rnd()*W,rnd()*90+5,3+rnd()*8,'#FFF2C0')}
  premium(window.__t||0);plaque(1272,{});
 },

 museum3(){ // 美術館（重做：沉穩高級）
  // 牆：深墨綠，牆板金線
  const wg=g.createLinearGradient(0,0,0,H);wg.addColorStop(0,'#16302C');wg.addColorStop(1,'#0E201E');g.fillStyle=wg;g.fillRect(0,0,W,H);
  g.strokeStyle='rgba(217,190,124,.35)';g.lineWidth=2;g.strokeRect(40,40,W-80,1110);g.lineWidth=1;g.strokeRect(54,54,W-108,1082);
  // 聚光：上方柔和光暈落在畫上
  const sp=g.createRadialGradient(W/2,520,60,W/2,520,620);sp.addColorStop(0,'rgba(255,236,200,.28)');sp.addColorStop(.6,'rgba(255,236,200,.08)');sp.addColorStop(1,'rgba(255,236,200,0)');g.fillStyle=sp;g.fillRect(0,0,W,H);
  // 畫燈（黃銅）
  {const cx=W/2,cy=110;g.strokeStyle=grad(cx-4,0,cx+4,60,GOLD);g.lineWidth=4;g.beginPath();g.moveTo(cx,0);g.lineTo(cx,cy-40);g.stroke();
 for(let k=-3;k<=3;k++){const ax=cx+k*48,ay=cy+Math.abs(k)*-4;g.strokeStyle=grad(cx-150,cy,cx+150,cy+40,GOLD);g.lineWidth=5;g.beginPath();g.moveTo(cx,cy-20);g.quadraticCurveTo((cx+ax)/2,cy+40,ax,ay+10);g.stroke();g.fillStyle=grad(ax-10,ay,ax+10,ay+20,GOLD);rr(ax-9,ay-6,18,16,4);g.fill();g.fillStyle='#FFF3D0';g.beginPath();g.ellipse(ax,ay-14,6,10,0,0,7);g.fill();
  for(let j=0;j<3;j++)crystal(ax,ay+34+j*26,10-j*1.5,0,IRI);}
 g.fillStyle=grad(cx-30,cy-50,cx+30,cy+10,GOLD);g.beginPath();g.ellipse(cx,cy-16,34,26,0,0,7);g.fill();gem(cx,cy-16,12,'#A8201E');
 for(let k=0;k<9;k++){const x=cx-130+k*32.5,y=cy+60+Math.sin(k/8*Math.PI)*36;pearl(x,y,4,'#FFFFFF','#EADFCF')}crystal(cx,cy+120,22,0,IRI);}
  // 畫框：細緻金框（外凸弧面＋珠飾＋內斜面）
  const fx=180,fy=250,fw=W-360,fh=680;
  g.save();g.shadowColor='rgba(0,0,0,.65)';g.shadowBlur=36;g.shadowOffsetY=18;g.fillStyle='#000';g.fillRect(fx-60,fy-60,fw+120,fh+120);g.restore();
  const ring=(o,t,st)=>{g.lineWidth=t;g.strokeStyle=grad(fx-o,fy-o,fx+fw+o,fy+fh+o,st);g.strokeRect(fx-o+t/2,fy-o+t/2,fw+2*o-t,fh+2*o-t)};
  ring(60,22,[['#6A3E0C',0],['#E9C878',.25],['#FFF6D6',.4],['#C99A44',.6],['#7A4E14',1]]);
  ring(38,10,[['#4A2C0C',0],['#B07A26',.5],['#4A2C0C',1]]);
  ring(28,16,[['#8A5A1C',0],['#F2D488',.35],['#FFF6D6',.5],['#C99A44',.7],['#8A5A1C',1]]);
  ring(12,12,[['#5A3410',0],['#C99A44',.5],['#5A3410',1]]);
  for(let i=0;i<=50;i++){const x=fx-33+i*(fw+66)/50;pearl(x,fy-33,3.6,'#FFF6D6','#B07A26');pearl(x,fy+fh+33,3.6,'#FFF6D6','#B07A26')}for(let i=0;i<=56;i++){const y=fy-33+i*(fh+66)/56;pearl(fx-33,y,3.6,'#FFF6D6','#B07A26');pearl(fx+fw+33,y,3.6,'#FFF6D6','#B07A26')}
  // 角花（渦卷，細緻）
  [[fx-60,fy-60,1,1],[fx+fw+60,fy-60,-1,1],[fx-60,fy+fh+60,1,-1],[fx+fw+60,fy+fh+60,-1,-1]].forEach(a=>scroll(...a,.62));
  [[fx-49,fy-49],[fx+fw+49,fy-49],[fx-49,fy+fh+49],[fx+fw+49,fy+fh+49]].forEach(([x,y],k)=>gem(x,y,20,ICOL[k]));[[W/2,fy+fh+49],[fx-49,fy+fh/2],[fx+fw+49,fy+fh/2]].forEach(([x,y],k)=>gem(x,y,16,ICOL[k+3]));
  medal(W/2,fy-60,34);
  // 畫布
  photoIn(()=>{g.beginPath();g.rect(fx,fy,fw,fh)},fx,fy,fw,fh);
  g.save();g.beginPath();g.rect(fx,fy,fw,fh);g.clip();g.globalAlpha=.06;sd=9;for(let i=0;i<1200;i++){g.strokeStyle=rnd()<.5?'#000':'#fff';g.lineWidth=1+rnd()*2;const x=fx+rnd()*fw,y=fy+rnd()*fh;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+6,y-3,x+10+rnd()*12,y+(rnd()-.5)*5);g.stroke()}g.globalAlpha=1;const vg=g.createLinearGradient(fx,fy,fx,fy+fh);vg.addColorStop(0,'rgba(255,240,210,.12)');vg.addColorStop(1,'rgba(20,10,0,.15)');g.fillStyle=vg;g.fillRect(fx,fy,fw,fh);g.restore();
  // 黃銅銘牌
  const py=fy+fh+96;g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=10;g.fillStyle=grad(W/2-220,py,W/2+220,py+86,GOLD);rr(W/2-220,py,440,86,6);g.fill();g.restore();g.strokeStyle='rgba(90,55,10,.6)';g.lineWidth=1.5;rr(W/2-212,py+8,424,70,4);g.stroke();
  [[W/2-206,py+14],[W/2+206,py+14],[W/2-206,py+72],[W/2+206,py+72]].forEach(([x,y])=>{g.fillStyle='#7A4E14';g.beginPath();g.arc(x,y,3,0,7);g.fill()});
  T('《'+NM+': Island Visit》',W/2,py+38,'900 28px '+SERIF,'#3A2408');T('Wei & Yang Museum　Permanent Collection',W/2,py+68,'700 20px '+SERIF,'#5A3A10');
  // 館名
  
  
  premium(window.__t||0);
  plaque(1240,{});
 },

 codex2(){ navyBg();
  const cx=W/2,cy=620;
  // 背後魔法陣（大）
  g.save();g.strokeStyle='rgba(242,212,136,.55)';g.lineWidth=2;[600,560,470].forEach(r=>{g.beginPath();g.arc(cx,cy,r,0,7);g.stroke()});
  for(let k=0;k<8;k++){const a=k/8*Math.PI*2,b2=a+Math.PI*3/4;g.beginPath();g.moveTo(cx+Math.cos(a)*560,cy+Math.sin(a)*560);g.lineTo(cx+Math.cos(b2)*560,cy+Math.sin(b2)*560);g.stroke()}g.restore();
  runeRing(cx,cy,580,'WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・','rgba(255,233,168,.95)',20);
  // 漂浮書頁與水晶
  const page=(x,y,s,r)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.fillStyle='#FFF8E6';g.beginPath();g.moveTo(-30,-40);g.quadraticCurveTo(0,-46,30,-40);g.lineTo(30,40);g.quadraticCurveTo(0,34,-30,40);g.closePath();g.fill();g.strokeStyle='rgba(150,120,70,.6)';g.lineWidth=1;for(let k=0;k<6;k++){g.beginPath();g.moveTo(-20,-24+k*10);g.lineTo(20,-24+k*10);g.stroke()}g.restore()};
  page(80,260,1.1,-.4);page(W-80,330,1,.35);page(90,900,.9,.3);page(W-70,960,1.1,-.3);
  crystal(70,560,64,-.25);crystal(W-70,640,72,.25);crystal(120,1110,40,.4);crystal(W-120,1110,44,-.4);
  // 書：厚度＋燙金書口
  const bx=170,by=120,bw=W-340,bh=1000;
  g.save();g.shadowColor='rgba(0,0,0,.65)';g.shadowBlur=50;g.shadowOffsetY=20;g.fillStyle=grad(bx,by,bx+bw,by+bh,GOLD);rr(bx+18,by+16,bw,bh,16);g.fill();g.restore();
  for(let k=0;k<10;k++){g.strokeStyle=k%2?'rgba(120,80,20,.5)':'rgba(255,240,200,.6)';g.lineWidth=1;g.beginPath();g.moveTo(bx+bw+4+k*1.4,by+24);g.lineTo(bx+bw+4+k*1.4,by+bh+10);g.stroke();g.beginPath();g.moveTo(bx+20,by+bh+4+k*1.2);g.lineTo(bx+bw+12,by+bh+4+k*1.2);g.stroke()}
  // 封面：深藍皮革
  const cg=g.createLinearGradient(bx,by,bx+bw,by+bh);cg.addColorStop(0,'#2E4290');cg.addColorStop(.5,'#1E2C66');cg.addColorStop(1,'#0E1640');g.fillStyle=cg;rr(bx,by,bw,bh,16);g.fill();
  g.save();g.globalAlpha=.07;sd=3;for(let i=0;i<3500;i++){g.fillStyle='#fff';g.fillRect(bx+rnd()*bw,by+rnd()*bh,1,1)}g.restore();
  // 燙金邊框（雙層＋扭索紋）
  band(bx+26,by+26,bw-52,bh-52,10,8);band(bx+60,by+60,bw-120,bh-120,6,3);
  g.save();g.beginPath();g.rect(bx+30,by+30,bw-60,bh-60);g.rect(bx+56,by+56,bw-112,bh-112);g.clip('evenodd');g.strokeStyle='rgba(242,212,136,.55)';g.lineWidth=1;for(let k=0;k<3;k++){g.beginPath();for(let t=0;t<=bw-60;t+=4)g.lineTo(bx+30+t,by+43+Math.sin(t/10+k*2)*7);g.stroke();g.beginPath();for(let t=0;t<=bw-60;t+=4)g.lineTo(bx+30+t,by+bh-43+Math.sin(t/10+k*2)*7);g.stroke();g.beginPath();for(let t=0;t<=bh-60;t+=4)g.lineTo(bx+43+Math.sin(t/10+k*2)*7,by+30+t);g.stroke();g.beginPath();for(let t=0;t<=bh-60;t+=4)g.lineTo(bx+bw-43+Math.sin(t/10+k*2)*7,by+30+t);g.stroke()}g.restore();
  for(let i=0;i<14;i++){gem(bx+43+(i+.5)*(bw-86)/14,by+43,5.5,ICOL[i%6]);gem(bx+43+(i+.5)*(bw-86)/14,by+bh-43,5.5,ICOL[(i+3)%6])}
  // 金屬護角＋渦卷
  [[bx,by,0],[bx+bw,by,1],[bx+bw,by+bh,2],[bx,by+bh,3]].forEach(([x,y,k])=>{g.save();g.translate(x,y);g.rotate(k*Math.PI/2);g.fillStyle=grad(0,0,140,140,GOLD);g.beginPath();g.moveTo(-6,-6);g.lineTo(150,-6);g.quadraticCurveTo(80,24,40,64);g.quadraticCurveTo(22,100,-6,150);g.closePath();g.fill();g.strokeStyle='rgba(90,55,10,.5)';g.lineWidth=1.5;g.stroke();g.restore();const sx=k==1||k==2?-1:1,sy=k>1?-1:1;gem(x+sx*44,y+sy*44,18,ICOL[k]);scroll(x+sx*64,y+sy*64,sx,sy,.42)});
  // 標題
  foilT('GOLDEN CODE',cx,by+170,'900 76px '+SERIF);g.fillStyle=grad(cx-200,0,cx+200,0,GOLD);g.fillRect(cx-200,by+192,150,2);g.fillRect(cx+50,by+192,150,2);g.save();g.translate(cx,by+193);g.rotate(Math.PI/4);g.fillRect(-7,-7,14,14);g.restore();
  T('THE GOLDEN CODEX OF WEI & YANG ISLAND',cx,by+228,'700 18px '+SERIF,'#D9BE7C');
  // 照片：拱窗＋金柱
  const pw=490,ph=500,px=cx-pw/2,py=by+286;const ar=()=>{g.beginPath();g.moveTo(px,py+ph);g.lineTo(px,py+pw/2);g.arc(cx,py+pw/2,pw/2,Math.PI,0);g.lineTo(px+pw,py+ph);g.closePath()};
  [-1,1].forEach(d=>{const x=d<0?px-46:px+pw+20;g.fillStyle=grad(x,0,x+26,0,[['#8A5A1C',0],['#FFF0C0',.45],['#9A6418',1]]);g.fillRect(x,py+120,26,ph-110);g.fillRect(x-8,py+110,42,14);g.fillRect(x-8,py+ph,42,14);for(let k=0;k<5;k++){g.strokeStyle='rgba(90,55,10,.4)';g.beginPath();g.moveTo(x+5+k*4,py+126);g.lineTo(x+5+k*4,py+ph);g.stroke()}crystal(x+13,py+90,24,0,IRI)});
  g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=20;ar();g.fillStyle='#000';g.fill();g.restore();photoIn(ar,px,py,pw,ph);
  g.lineWidth=12;g.strokeStyle=grad(px,py,px+pw,py+ph,GOLD);ar();g.stroke();g.lineWidth=2;g.strokeStyle='rgba(180,240,255,.8)';ar();g.stroke();
  for(let i=0;i<=26;i++){const a=Math.PI+i/26*Math.PI;pearl(cx+Math.cos(a)*(pw/2+18),py+pw/2+Math.sin(a)*(pw/2+18),6,'#FFF6D6','#E9C878')}
  gem(cx,py-12,17,'#A8201E');
  // 下方：Logo 圓章＋鎮島之寶
  {const yy=py+ph+92;g.save();g.font='900 34px '+SERIF;const w=g.measureText('YES, WE DO!').width+150;g.restore();rr(cx-w/2+20,yy-30,w,60,30);g.fillStyle='#0E1640';g.fill();g.strokeStyle=grad(cx-w/2,0,cx+w/2,0,GOLD);g.lineWidth=3;g.stroke();medal(cx-w/2+34,yy,40);foilT('YES, WE DO!',cx+44,yy+12,'900 34px '+SERIF,GOLD,'center',null);[-1,1].forEach(d=>{wheat(cx+d*(w/2+60),yy+4,.75,d<0,GOLD,-1.2)})}
  // 金扣帶（兩條）
  [by+bh*.3,by+bh*.7].forEach(y=>{g.fillStyle=grad(bx+bw-40,y-30,bx+bw+50,y+30,GOLD);rr(bx+bw-36,y-28,84,56,10);g.fill();gem(bx+bw+12,y,13,'#C9507A')});
  // 書上方魔法光點
  sd=55;for(let i=0;i<40;i++){const a=rnd()*Math.PI*2,r=480+rnd()*140;spark(cx+Math.cos(a)*r,cy+Math.sin(a)*r,3+rnd()*9,'#FFF2C0')}
  premium(window.__t||0);plaque(1272,{});
 },
 museum4(){ // 美術館（重做：沉穩高級）
  // 牆：深墨綠，牆板金線
  const wg=g.createLinearGradient(0,0,0,H);wg.addColorStop(0,'#16302C');wg.addColorStop(1,'#0E201E');g.fillStyle=wg;g.fillRect(0,0,W,H);
  g.strokeStyle='rgba(217,190,124,.35)';g.lineWidth=2;g.strokeRect(40,40,W-80,1110);g.lineWidth=1;g.strokeRect(54,54,W-108,1082);
  // 聚光：上方柔和光暈落在畫上
  const sp=g.createRadialGradient(W/2,520,60,W/2,520,620);sp.addColorStop(0,'rgba(255,236,200,.28)');sp.addColorStop(.6,'rgba(255,236,200,.08)');sp.addColorStop(1,'rgba(255,236,200,0)');g.fillStyle=sp;g.fillRect(0,0,W,H);
  magicCircle(W/2,560,520,.35);column(70,170,1060,64);column(W-70,170,1060,64);swag(-1);swag(1);
  // 畫燈（黃銅）
  {const cx=W/2,cy=110;g.strokeStyle=grad(cx-4,0,cx+4,60,GOLD);g.lineWidth=4;g.beginPath();g.moveTo(cx,0);g.lineTo(cx,cy-40);g.stroke();
 for(let k=-3;k<=3;k++){const ax=cx+k*48,ay=cy+Math.abs(k)*-4;g.strokeStyle=grad(cx-150,cy,cx+150,cy+40,GOLD);g.lineWidth=5;g.beginPath();g.moveTo(cx,cy-20);g.quadraticCurveTo((cx+ax)/2,cy+40,ax,ay+10);g.stroke();g.fillStyle=grad(ax-10,ay,ax+10,ay+20,GOLD);rr(ax-9,ay-6,18,16,4);g.fill();g.fillStyle='#FFF3D0';g.beginPath();g.ellipse(ax,ay-14,6,10,0,0,7);g.fill();
  for(let j=0;j<3;j++)crystal(ax,ay+34+j*26,10-j*1.5,0,IRI);}
 g.fillStyle=grad(cx-30,cy-50,cx+30,cy+10,GOLD);g.beginPath();g.ellipse(cx,cy-16,34,26,0,0,7);g.fill();gem(cx,cy-16,12,'#A8201E');
 for(let k=0;k<9;k++){const x=cx-130+k*32.5,y=cy+60+Math.sin(k/8*Math.PI)*36;pearl(x,y,4,'#FFFFFF','#EADFCF')}crystal(cx,cy+120,22,0,IRI);}
  // 畫框：細緻金框（外凸弧面＋珠飾＋內斜面）
  const fx=180,fy=250,fw=W-360,fh=680;
  g.save();g.shadowColor='rgba(0,0,0,.65)';g.shadowBlur=36;g.shadowOffsetY=18;g.fillStyle='#000';g.fillRect(fx-60,fy-60,fw+120,fh+120);g.restore();
  const ring=(o,t,st)=>{g.lineWidth=t;g.strokeStyle=grad(fx-o,fy-o,fx+fw+o,fy+fh+o,st);g.strokeRect(fx-o+t/2,fy-o+t/2,fw+2*o-t,fh+2*o-t)};
  ring(60,22,[['#6A3E0C',0],['#E9C878',.25],['#FFF6D6',.4],['#C99A44',.6],['#7A4E14',1]]);
  ring(38,10,[['#4A2C0C',0],['#B07A26',.5],['#4A2C0C',1]]);
  ring(28,16,[['#8A5A1C',0],['#F2D488',.35],['#FFF6D6',.5],['#C99A44',.7],['#8A5A1C',1]]);
  ring(12,12,[['#5A3410',0],['#C99A44',.5],['#5A3410',1]]);
  for(let i=0;i<=50;i++){const x=fx-33+i*(fw+66)/50;pearl(x,fy-33,3.6,'#FFF6D6','#B07A26');pearl(x,fy+fh+33,3.6,'#FFF6D6','#B07A26')}for(let i=0;i<=56;i++){const y=fy-33+i*(fh+66)/56;pearl(fx-33,y,3.6,'#FFF6D6','#B07A26');pearl(fx+fw+33,y,3.6,'#FFF6D6','#B07A26')}
  // 角花（渦卷，細緻）
  [[fx-60,fy-60,1,1],[fx+fw+60,fy-60,-1,1],[fx-60,fy+fh+60,1,-1],[fx+fw+60,fy+fh+60,-1,-1]].forEach(a=>scroll(...a,.62));
  [[fx-49,fy-49],[fx+fw+49,fy-49],[fx-49,fy+fh+49],[fx+fw+49,fy+fh+49]].forEach(([x,y],k)=>gem(x,y,20,ICOL[k]));[[W/2,fy+fh+49],[fx-49,fy+fh/2],[fx+fw+49,fy+fh/2]].forEach(([x,y],k)=>gem(x,y,16,ICOL[k+3]));
  medal(W/2,fy-60,34);
  // 畫布
  photoIn(()=>{g.beginPath();g.rect(fx,fy,fw,fh)},fx,fy,fw,fh);
  g.save();g.beginPath();g.rect(fx,fy,fw,fh);g.clip();g.globalAlpha=.06;sd=9;for(let i=0;i<1200;i++){g.strokeStyle=rnd()<.5?'#000':'#fff';g.lineWidth=1+rnd()*2;const x=fx+rnd()*fw,y=fy+rnd()*fh;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+6,y-3,x+10+rnd()*12,y+(rnd()-.5)*5);g.stroke()}g.globalAlpha=1;const vg=g.createLinearGradient(fx,fy,fx,fy+fh);vg.addColorStop(0,'rgba(255,240,210,.12)');vg.addColorStop(1,'rgba(20,10,0,.15)');g.fillStyle=vg;g.fillRect(fx,fy,fw,fh);g.restore();
  // 黃銅銘牌
  const py=fy+fh+96;g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=10;g.fillStyle=grad(W/2-220,py,W/2+220,py+86,GOLD);rr(W/2-220,py,440,86,6);g.fill();g.restore();g.strokeStyle='rgba(90,55,10,.6)';g.lineWidth=1.5;rr(W/2-212,py+8,424,70,4);g.stroke();
  [[W/2-206,py+14],[W/2+206,py+14],[W/2-206,py+72],[W/2+206,py+72]].forEach(([x,y])=>{g.fillStyle='#7A4E14';g.beginPath();g.arc(x,y,3,0,7);g.fill()});
  T('《'+NM+': Island Visit》',W/2,py+38,'900 28px '+SERIF,'#3A2408');T('Wei & Yang Museum　Permanent Collection',W/2,py+68,'700 20px '+SERIF,'#5A3A10');gem(W/2-238,py+43,14,ICOL[0]);gem(W/2+238,py+43,14,ICOL[3]);crystal(150,1130,40,-.3);crystal(W-150,1130,44,.3);
  // 館名
  
  
  premium(window.__t||0);
  plaque(1240,{});
 },
 magazine2(){ // 雜誌封面
  photoIn(()=>{g.beginPath();g.rect(0,0,W,H)},0,0,W,H);
  const tg=g.createLinearGradient(0,0,0,H);tg.addColorStop(0,'rgba(10,15,40,.55)');tg.addColorStop(.25,'rgba(10,15,40,0)');tg.addColorStop(.62,'rgba(10,15,40,0)');tg.addColorStop(1,'rgba(10,15,40,.85)');g.fillStyle=tg;g.fillRect(0,0,W,H);
  // 刊頭
  g.save();g.font='900 118px '+SERIF;g.textAlign='center';g.fillStyle='rgba(0,0,0,.35)';g.fillText('Wei & Yang',W/2+4,184);g.fillStyle=grad(0,40,0,190,[['#FFF6D6',0],['#F2D488',.4],['#C99A44',1]]);g.fillText('Wei & Yang',W/2,180);g.restore();
  T('WEI & YANG ISLAND WEEKLY　|　WINTER 2026　|　SPECIAL ISSUE',W/2,224,'700 24px '+SANS,'#FFF2C0');
  g.fillStyle='#A8201E';rr(60,250,260,52,6);g.fill();T('COVER STAR',190,286,'900 28px '+SERIF,'#FFFFFF');
  // 內框燙金細線＋四角渦卷
  g.strokeStyle=grad(0,0,W,H,GOLD);g.lineWidth=3;g.strokeRect(36,36,W-72,H-72);g.lineWidth=1;g.strokeRect(46,46,W-92,H-92);[[46,46,1,1],[W-46,46,-1,1],[46,H-46,1,-1],[W-46,H-46,-1,-1]].forEach(a=>scroll(...a,.55));
  for(let k=0;k<4;k++)gem(W/2-240+k*160,240,8,ICOL[k]);
  // 收藏特別版全像貼紙
  {const sx=200,sy=930,R=78;g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=12;g.beginPath();for(let k=0;k<28;k++){const a=k/28*Math.PI*2;g.arc(sx+Math.cos(a)*R,sy+Math.sin(a)*R,10,a-Math.PI/2,a+Math.PI/2)}g.closePath();g.fillStyle=grad(sx-R,sy-R,sx+R,sy+R,IRI);g.fill();g.restore();g.strokeStyle='rgba(120,90,180,.6)';g.lineWidth=1.5;g.beginPath();g.arc(sx,sy,R-14,0,7);g.stroke();T('MINE',sx,sy-4,'900 28px '+SERIF,'#3A2A6A');T('Special',sx,sy+28,'900 24px '+SERIF,'#3A2A6A')}
  crystal(W-70,520,56,.25);crystal(70,700,48,-.25);
  // 左側標題群
  const L=(t1,t2,y)=>{T(t1,64,y,'900 40px '+SERIF,'#FFFFFF','left');T(t2,64,y+38,'700 24px '+SANS,'#F6E2A8','left')};
  L('EXCLUSIVE',''+NM+': I came to look around and fell in love',380);
  L('SIX ISLANDS','How to see all six in one day',500);
  // 右下角大標
  g.save();g.font='900 78px '+SERIF;g.textAlign='right';g.fillStyle='rgba(0,0,0,.4)';g.fillText('Most Law-Savvy',W-56,1018);g.fillStyle='#FFFFFF';g.fillText('Most Law-Savvy',W-60,1014);g.font='900 78px '+SERIF;g.fillStyle='rgba(0,0,0,.55)';g.fillText('Lawlander of the Year',W-56,1104);g.fillStyle='#FFD86A';g.fillText('Lawlander of the Year',W-60,1100);g.restore();
  
  // 條碼＋Logo 圓章＋價格
  g.fillStyle='#FFFFFF';rr(60,1060,190,110,8);g.fill();sd=6;for(let x=72;x<238;x+=3){if(rnd()<.6){g.fillStyle='#111';g.fillRect(x,1072,rnd()<.3?3:1.5,64)}}T('YES WE DO',155,1160,'700 16px WYRound,monospace','#111');
  medal(W-120,360,62);
  premium(window.__t||0);plaque(1272,{});
 },
 premiere2(){ // 首映會看板
  navyBg();
  const x0=110,y0=110,x1=W-110,y1=1110,cx=W/2;
  // 背景：交叉探照光＋魔法陣
  g.save();g.globalCompositeOperation='lighter';[[120,1350,-.32],[W-120,1350,.32]].forEach(([bx2,by2,a])=>{g.save();g.translate(bx2,by2);g.rotate(a);const lg=g.createLinearGradient(0,0,0,-1300);lg.addColorStop(0,'rgba(255,236,190,.28)');lg.addColorStop(1,'rgba(255,236,190,0)');g.fillStyle=lg;g.beginPath();g.moveTo(-30,0);g.lineTo(30,0);g.lineTo(170,-1300);g.lineTo(-170,-1300);g.closePath();g.fill();g.restore()});g.restore();
  magicCircle(cx,620,560,.4);
  column(48,240,1080,44);column(W-48,240,1080,44);
  // 外框＋燈泡
  g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40;g.fillStyle=grad(x0,y0,x1,y1,GOLD);rr(x0,y0,x1-x0,y1-y0,26);g.fill();g.restore();
  g.fillStyle='#4A0E1C';rr(x0+28,y0+28,x1-x0-56,y1-y0-56,16);g.fill();
  const bulb=(x,y)=>{g.fillStyle='rgba(255,230,150,.35)';g.beginPath();g.arc(x,y,13,0,7);g.fill();const bg2=g.createRadialGradient(x-3,y-3,1,x,y,9);bg2.addColorStop(0,'#FFFFFF');bg2.addColorStop(.5,'#FFF0B0');bg2.addColorStop(1,'#F2B84B');g.fillStyle=bg2;g.beginPath();g.arc(x,y,9,0,7);g.fill()};
  for(let i=0;i<=22;i++){bulb(x0+14+i*(x1-x0-28)/22,y0+14);bulb(x0+14+i*(x1-x0-28)/22,y1-14)}for(let i=1;i<28;i++){bulb(x0+14,y0+14+i*(y1-y0-28)/28);bulb(x1-14,y0+14+i*(y1-y0-28)/28)}
  // 片名橫幅
  g.save();g.font='900 96px '+SERIF;g.textAlign='center';g.fillStyle='rgba(0,0,0,.4)';g.fillText('YES WE DO',cx+4,y0+150);g.fillStyle=grad(0,y0+60,0,y0+150,[['#FFF6D6',0],['#F2D488',.45],['#C99A44',1]]);g.fillText('YES WE DO',cx,y0+146);g.restore();
  T('WEI & YANG　THE MOVIE',cx,y0+190,'700 24px '+SERIF,'#F6E2A8');
  // 海報照片
  const px=x0+70,py=y0+220,pw=x1-x0-140,ph=620;g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=20;g.fillStyle='#000';g.fillRect(px,py,pw,ph);g.restore();photoIn(()=>{g.beginPath();g.rect(px,py,pw,ph)},px,py,pw,ph);
  const pg=g.createLinearGradient(0,py+ph-200,0,py+ph);pg.addColorStop(0,'rgba(0,0,0,0)');pg.addColorStop(1,'rgba(0,0,0,.75)');g.fillStyle=pg;g.fillRect(px,py+ph-200,pw,200);
  T('Lawlander '+NM+' in a leading role',cx,py+ph-70,'900 40px '+SERIF,'#FFFFFF');T('Now showing on every island',cx,py+ph-24,'700 26px '+SERIF,'#F6E2A8');
  g.strokeStyle=grad(px,py,px+pw,py+ph,GOLD);g.lineWidth=6;g.strokeRect(px,py,pw,ph);
  // 底部演職員表＋本店限定
  T('Produced by Wei & Yang　Camera: Six Island Cams　Thanks: every Lawlander',cx,py+ph+56,'700 20px '+SANS,'#E9D7A8');
  medal(cx-120,py+ph+124,40);seal(cx+120,py+ph+124,44);
  crystal(60,180,44,-.3);crystal(W-60,180,48,.3);
  // 紅毯
  g.fillStyle='#A8201E';g.beginPath();g.moveTo(cx-120,y1+6);g.lineTo(cx+120,y1+6);g.lineTo(cx+260,H);g.lineTo(cx-260,H);g.closePath();g.fill();for(let k=0;k<4;k++){const yy=y1+40+k*50,ww=130+k*35;spark(cx-ww*.45,yy,10,'#F2D488');spark(cx+ww*.45,yy,10,'#F2D488')}
  sd=15;for(let i=0;i<30;i++){spark(rnd()*W,rnd()*90+5,3+rnd()*8,'#FFF2C0')}
  premium(window.__t||0);plaque(1272,{});
 },
 cup2(){ navyBg();
  const cx=W/2;magicCircle(cx,470,520,.45);
  floatPage(90,300,1,-.4);floatPage(W-90,340,1,.35);crystal(80,720,60,-.25);crystal(W-80,700,66,.25);
  // 杯身
  const cy0=150,cy1=760;g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40;g.beginPath();g.moveTo(cx-380,cy0);g.lineTo(cx+380,cy0);g.bezierCurveTo(cx+380,cy1-120,cx+200,cy1,cx+80,cy1+20);g.lineTo(cx-80,cy1+20);g.bezierCurveTo(cx-200,cy1,cx-380,cy1-120,cx-380,cy0);g.closePath();g.fillStyle=grad(cx-380,cy0,cx+380,cy1,GOLD);g.fill();g.restore();
  // 杯口
  g.beginPath();g.ellipse(cx,cy0,380,40,0,0,7);g.fillStyle=grad(cx-380,cy0-40,cx+380,cy0+40,GOLD);g.fill();g.beginPath();g.ellipse(cx,cy0,350,28,0,0,7);g.fillStyle='#7A4E14';g.fill();
  for(let i=0;i<=36;i++){const a=i/36*Math.PI;pearl(cx-Math.cos(a)*372,cy0+Math.sin(a)*38+6,5.5,'#FFF6D6','#E9C878')}
  // 把手
  [-1,1].forEach(d=>{g.strokeStyle=grad(cx+d*380,cy0,cx+d*520,cy1,GOLD);g.lineWidth=36;g.lineCap='round';g.beginPath();g.moveTo(cx+d*370,cy0+80);g.bezierCurveTo(cx+d*540,cy0+60,cx+d*540,cy0+420,cx+d*300,cy0+470);g.stroke();g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=6;g.beginPath();g.moveTo(cx+d*380,cy0+76);g.bezierCurveTo(cx+d*520,cy0+60,cx+d*522,cy0+400,cx+d*310,cy0+452);g.stroke()});
  // 杯身寶石帶
  for(let i=0;i<=16;i++){const t2=i/16;const x=cx-360+t2*720;gem(x,cy0+44+Math.sin(t2*Math.PI)*16,7,ICOL[i%6])}
  // 麥穗花環
  [-1,1].forEach(d=>{for(let k=0;k<3;k++)wheat(cx+d*(430+k*24),cy0+260+k*90,1.1,d<0,GOLD,d<0?-.3-k*.2:-.3-k*.2)});
  // 杯身照片（盾形）
  const sx0=cx-260,sx1=cx+260,sy0=cy0+60,sy1=cy1-80;const shield=()=>{g.beginPath();g.moveTo(sx0,sy0);g.lineTo(sx1,sy0);g.lineTo(sx1,sy0+300);g.quadraticCurveTo(sx1,sy1-40,cx,sy1);g.quadraticCurveTo(sx0,sy1-40,sx0,sy0+300);g.closePath()};
  photoIn(shield,sx0,sy0,sx1-sx0,sy1-sy0);g.lineWidth=10;g.strokeStyle=grad(sx0,sy0,sx1,sy1,[['#6A3E0C',0],['#FFF0C0',.4],['#9A6418',1]]);shield();g.stroke();
  // 高光
  g.save();g.globalAlpha=.25;g.fillStyle='#FFFFFF';g.beginPath();g.ellipse(cx-330,cy0+200,16,140,.1,0,7);g.fill();g.restore();
  // 杯腳＋底座
  g.fillStyle=grad(cx-60,cy1,cx+60,cy1+120,GOLD);g.beginPath();g.moveTo(cx-70,cy1+10);g.lineTo(cx+70,cy1+10);g.lineTo(cx+40,cy1+120);g.lineTo(cx-40,cy1+120);g.closePath();g.fill();
  g.beginPath();g.ellipse(cx,cy1+120,90,22,0,0,7);g.fill();
  g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=20;g.fillStyle='#1A2750';rr(cx-300,cy1+140,600,190,16);g.fill();g.restore();g.strokeStyle=grad(cx-300,0,cx+300,0,GOLD);g.lineWidth=5;rr(cx-300,cy1+140,600,190,16);g.stroke();
  foilT('YES, WE DO! Cup',cx,cy1+214,'900 56px '+SERIF);scroll(cx-300,cy1+140,1,1,.45);scroll(cx+300,cy1+140,-1,1,.45);scroll(cx-300,cy1+330,1,-1,.45);scroll(cx+300,cy1+330,-1,-1,.45);T('Champion Lawlander '+NM+'',cx,cy1+262,'700 26px '+SERIF,'#F6E2A8');for(let k=0;k<6;k++)gem(cx-200+k*80,cy1+302,11,ICOL[k]);
  gem(cx,cy0+30,0.1,'#000');medal(cx,cy0-6,40);
  sd=31;for(let i=0;i<40;i++){spark(rnd()*W,rnd()*H*.75,3+rnd()*10,'#FFF2C0')}
  premium(window.__t||0);plaque(1272,{});
 },
 passport(){ 
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#1A2750');bg.addColorStop(1,'#0E1634');g.fillStyle=bg;g.fillRect(0,0,W,H);
  // 護照內頁（攤開）
  const bx=70,by=90,bw=W-140,bh=1060;
  g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=40;g.fillStyle='#1E2F66';rr(bx-14,by-14,bw+28,bh+28,24);g.fill();g.restore();
  g.save();g.fillStyle='#22336E';rr(bx-24,by-6,40,bh+12,8);g.fill();g.restore();for(let y=by+30;y<by+bh;y+=60){logoAt(bx-4,y,22)}
  const pg=g.createLinearGradient(0,by,0,by+bh);pg.addColorStop(0,'#FBF5E6');pg.addColorStop(1,'#F1E6CC');g.fillStyle=pg;rr(bx,by,bw,bh,14);g.fill();
  // 防偽底紋
  g.save();rr(bx,by,bw,bh,14);g.clip();g.strokeStyle='rgba(74,115,201,.12)';g.lineWidth=1;for(let k=0;k<70;k++){g.beginPath();for(let x=bx;x<=bx+bw;x+=8)g.lineTo(x,by+k*16+Math.sin(x/40+k*.5)*8);g.stroke()}g.globalAlpha=.07;logoAt(W/2,by+bh/2,520);g.globalAlpha=1;g.restore();
  T('Wei & Yang Lawlander Passport',bx+40,by+62,'900 34px '+SERIF,NAVY,'left');T('WEI & YANG ISLAND PASSPORT',bx+40,by+92,'700 16px '+SERIF,'#8A6A2A','left');T('VISAS',bx+bw-40,by+70,'900 30px '+SERIF,'#B33A4A','right');
  // 照片（貼上）
  const px=bx+60,py=by+130,pw=560,ph=650;g.save();g.translate(px+pw/2,py+ph/2);g.rotate(-.025);g.translate(-px-pw/2,-py-ph/2);g.save();g.shadowColor='rgba(60,40,20,.35)';g.shadowBlur=12;g.shadowOffsetY=5;g.fillStyle='#FFFFFF';rr(px-14,py-14,pw+28,ph+28,4);g.fill();g.restore();photoIn(()=>rr(px,py,pw,ph,2),px,py,pw,ph);g.restore();
  T('HOLDER',px,py+ph+64,'700 18px '+SERIF,'#8A6A2A','left');T(''+NM+'',px+170,py+ph+66,'900 34px '+SERIF,NAVY,'left');
  // 入境章（六島）
  const stamp=(x,y,r,c,name,date,rot,shape)=>{g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha=.88;g.strokeStyle=c;g.fillStyle=c;g.lineWidth=4;if(shape==0){g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.lineWidth=1.5;g.beginPath();g.arc(0,0,r-9,0,7);g.stroke()}else{rr(-r*1.2,-r*.8,r*2.4,r*1.6,10);g.stroke();g.lineWidth=1.5;rr(-r*1.2+7,-r*.8+7,r*2.4-14,r*1.6-14,6);g.stroke()}
   g.save();g.globalAlpha=.85;logoAt(0,-r*.22,r*.7,[[c,0],[c,1]],'c'+c);g.restore();g.font='900 '+(r*.3)+'px '+SERIF;g.textAlign='center';g.fillText(name,0,r*.34);g.font='700 '+(r*.17)+'px WYRound,monospace';g.fillText(date,0,r*.58);g.restore()};
  const NMS=['Castle','Harmony','Venture','Care','Resolution','Law Quest'];
  [[bx+bw-170,by+220,80,0,-.2,0],[bx+bw-180,by+420,72,1,.15,1],[bx+bw-160,by+620,78,2,-.1,0],[bx+bw-190,by+810,70,3,.2,1],[bx+180,by+930,70,4,-.12,1],[bx+460,by+950,74,5,.1,0]].forEach(([x,y,r,i,rot,sh])=>stamp(x,y,r,ICOL[i],NMS[i],DT,rot,sh));
  seal(bx+bw-120,by+bh-110,70);
  // 底部機讀列
  T('P<WEIYANG<<ISLAND<<YES<WE<DO<<<<<<<<<<<<<<',W/2,by+bh-26,'700 22px WYRound,monospace','#4A5A80');
  sd=3;dust(40,'#F6E2A8',0);plaque(1240,{});
 },
};

const BASE=new URL('.',import.meta.url).href;
let ready=null;
function prep(){if(ready)return ready;ready=load('logo',BASE+'logo_c.png').then(()=>{mkMask()});return ready}
// 扭蛋相框 id → 樣式
export const FRAME_KEY={'fr-tv':'tv','fr-book':'book','fr-letter':'letter','fr-mirror':'mirror','fr-portal':'portal','fr-passport':'passport','fr-scale':'scale','fr-scroll':'scroll2','fr-award':'award2','fr-codex':'codex2','fr-museum':'museum4','fr-magazine':'magazine2','fr-premiere':'premiere2','fr-cup':'cup2'};
export const PREMIUM=new Set(['fr-codex','fr-museum','fr-magazine','fr-premiere','fr-cup']);
// 回傳 1080×1350 畫布（t：本店款金光掃過的時間）

/* v542 德威陽電視台相框（飛艇看完採訪送；12-02 定稿 frame5：整座城堡背景、台標、現場直擊、連線視窗林律師、首播紀念、獨家標題條、快訊跑馬） */
D.tv=function(){const p=IM.photo,s=Math.max(W/p.width,H/p.height);g.drawImage(p,(W-p.width*s)/2,(H-p.height*s)/2,p.width*s,p.height*s);
 let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(8,14,40,.35)');gr.addColorStop(.35,'rgba(8,14,40,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
 const F=(w,sz)=>`${w} ${sz}px WYRound,${SANS}`;g.textBaseline='middle';
 g.save();g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=14;g.fillStyle='rgba(11,20,48,.94)';g.beginPath();g.roundRect(36,36,420,104,16);g.fill();g.restore();
 g.strokeStyle='#E8C46A';g.lineWidth=3;g.beginPath();g.roundRect(42,42,408,92,12);g.stroke();if(IM.logo)g.drawImage(IM.logo,54,46,84,84);g.fillStyle='#F2D488';g.font=F(900,42);g.textAlign='left';g.fillText('Wei & Yang TV',150,78);g.fillStyle='#BFD0F0';g.font=F(500,22);g.fillText('WEIYANG TV',152,114);
 g.fillStyle='#D9263A';g.beginPath();g.roundRect(W-262,48,222,68,12);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(W-226,82,11,0,7);g.fill();g.font=F(900,36);g.fillText('LIVE',W-204,84);
 if(IM.lin){const px=W-470,py=150,pw=430,ph=330;g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=24;g.fillStyle='#0B1430';g.fillRect(px-8,py-8,pw+16,ph+16+62);g.restore();g.drawImage(IM.lin,px,py,pw,ph);g.strokeStyle='#E8C46A';g.lineWidth=6;g.strokeRect(px-8,py-8,pw+16,ph+16+62);
  g.fillStyle='#D9263A';g.fillRect(px,py,118,44);g.fillStyle='#fff';g.font=F(900,28);g.textAlign='center';g.fillText('LIVE',px+59,py+24);g.fillStyle='rgba(11,20,48,.96)';g.fillRect(px,py+ph+8,pw,54);g.fillStyle='#F2D488';g.font=F(900,30);g.fillText('Attorney Pochun Lin, Wei & Yang',px+pw/2,py+ph+36);
  g.save();g.translate(px+pw-62,py+30);g.rotate(.45);g.fillStyle='#E8B44A';g.fillRect(-90,-18,180,36);g.fillStyle='#5A3A0E';g.font=F(900,22);g.fillText('Premiere',0,2);g.restore();g.textAlign='left'}
 const y0=H-310;g.fillStyle='#D9263A';g.fillRect(0,y0,190,80);g.fillStyle='#fff';g.font=F(900,46);g.textAlign='center';g.fillText('EXCLUSIVE',95,y0+42);
 gr=g.createLinearGradient(190,0,W,0);gr.addColorStop(0,'#FFF1C2');gr.addColorStop(.5,'#F2D488');gr.addColorStop(1,'#D9A845');g.fillStyle=gr;g.fillRect(190,y0,W-190,80);g.fillStyle='rgba(255,255,255,.45)';g.fillRect(190,y0+4,W-190,6);
 g.fillStyle='#1B2F6B';g.textAlign='left';let fs=46;const t1='Wei & Yang Lawlander '+NM+' made the news!';g.font=F(900,fs);while(g.measureText(t1).width>W-250&&fs>30){fs-=2;g.font=F(900,fs)}g.fillText(t1,222,y0+42);
 g.fillStyle='rgba(11,20,48,.95)';g.fillRect(0,y0+80,W,108);g.fillStyle='#FFFFFF';g.font=F(800,38);g.fillText('Reporting live from the Wei & Yang Islands',40,y0+118);g.fillStyle='#BFD0F0';g.font=F(500,30);g.fillText('Leave legal problems to the pros. YES, WE DO!',40,y0+164);
 g.fillStyle='#F2C14E';g.fillRect(0,H-122,W,62);g.fillStyle='#1B2F6B';g.fillRect(0,H-122,150,62);g.fillStyle='#F2D488';g.textAlign='center';g.font=F(900,30);g.fillText('NEWS',75,H-90);
 const TK=window.__wyTvTicker||(NM+' ▸ YES, WE DO!');g.fillStyle='#1B2F6B';g.textAlign='left';fs=30;g.font=F(800,fs);while(g.measureText(TK).width>W-190&&fs>20){fs--;g.font=F(800,fs)}g.fillText(TK,170,H-90);
 g.fillStyle='rgba(11,20,48,.96)';g.fillRect(0,H-60,W,60);g.fillStyle='#8FA0C8';g.font=F(500,24);g.textAlign='right';g.fillText(DT,W-110,H-29);g.textAlign='left';
 g.strokeStyle='#E8C46A';g.lineWidth=8;g.strokeRect(12,12,W-24,H-24);g.strokeStyle='rgba(232,196,106,.55)';g.lineWidth=2;g.strokeRect(26,26,W-52,H-52);
 for(const [cx,cy,sx,sy] of [[12,12,1,1],[W-12,12,-1,1],[12,H-12,1,-1],[W-12,H-12,-1,-1]]){g.save();g.translate(cx,cy);g.scale(sx,sy);g.fillStyle='#F2C14E';g.beginPath();g.moveTo(0,0);g.lineTo(70,0);g.quadraticCurveTo(26,10,14,26);g.quadraticCurveTo(10,40,0,70);g.closePath();g.fill();g.fillStyle='#D9263A';g.beginPath();g.arc(20,20,7,0,7);g.fill();g.restore()}
 g.textBaseline='alphabetic'};
export function releaseFrame(){IM.photo=null;IM.lin=null;C.width=1;C.height=1}/* v542 做完相框照就放掉大畫布 */
export async function renderFrame(id,photo,name,t){await prep();if(id==='fr-tv'&&!IM.lin)await load('lin','fr-tv-lin.jpg?v=542');if(C.width!==1080){C.width=1080;C.height=1350}IM.photo=photo;NM=String(name||'Lawlander').slice(0,14);const d=new Date(Date.now()+8*3600e3);DT=d.getUTCFullYear()+'.'+(d.getUTCMonth()+1)+'.'+d.getUTCDate();window.__t=t||0;g.clearRect(0,0,W,H);PX=112;PY=112;PW=856;PH=964;D[FRAME_KEY[id]]();return C}
