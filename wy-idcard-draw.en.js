// v528 島民證（陳老闆 11-27 10:44 定稿；版型來自 share3）：訪客自己的 3D 角色旋轉降落水晶台
import * as THREE from 'three';import {buildChibi} from './chibi-avatar.en.js?v=944e';
let RQ=null;
function getSpin(yaw){if(!RQ){const R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setSize(600,750,false);R.setPixelRatio(1);R.outputColorSpace=THREE.SRGBColorSpace;R.setClearColor(0,0);
 const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight('#FFFFFF','#C8B8A0',2.2));const dl=new THREE.DirectionalLight('#FFF4E0',1.8);dl.position.set(3,6,5);sc.add(dl);const cam=new THREE.PerspectiveCamera(30,1200/1500,.1,100);cam.position.set(0,1.3,8.4);cam.lookAt(0,.95,0);
 let ch=null;try{ch=buildChibi(THREE,Object.assign({},window.wyAvatarProfile||{}));sc.add(ch.group);ch.tick(1000)}catch(e){console.error('idcard chibi',e)}RQ={R,sc,cam,ch}}
 if(RQ.ch){RQ.ch.group.rotation.y=yaw;RQ.ch.tick(1000)}RQ.R.render(RQ.sc,RQ.cam);return RQ.R.domElement}
function disposeSpin(){if(!RQ)return;try{RQ.sc.traverse(o=>{if(o.geometry)o.geometry.dispose();const m=o.material;(Array.isArray(m)?m:m?[m]:[]).forEach(x=>{for(const k in x){const v=x[k];if(v&&v.isTexture)v.dispose()}x.dispose()})});RQ.R.dispose();RQ.R.forceContextLoss()}catch(e){}RQ=null}

/* 12-07 省記憶體：島民證畫布平常只留 1 點大，打開島民證時才放大到 1080×1350，關掉就縮回（原本一進站就佔 13.5MB） */const C=document.createElement('canvas');C.width=1;C.height=1;const g=C.getContext('2d'),W=1080,H=1350;
const IM={};const load=(k,s)=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r()};i.src=s});
const SERIF='WYRound,"Noto Serif CJK TC",serif',SANS='WYRound,"Noto Sans CJK TC",sans-serif',NAVY='#1A2750';
function foil(x0,y0,x1,y1){const gr=g.createLinearGradient(x0,y0,x1,y1);[['#8A5A1C',0],['#F2D488',.2],['#FFF6D6',.34],['#D9AE55',.5],['#FBE6A8',.68],['#A87528',.86],['#EBC874',1]].forEach(([k,s])=>gr.addColorStop(s,k));return gr}
let MASK;function mkMask(){const c=document.createElement('canvas');c.width=IM.logo.width;c.height=IM.logo.height;const x=c.getContext('2d');x.drawImage(IM.logo,0,0);const d=x.getImageData(0,0,c.width,c.height),a=d.data;for(let i=0;i<a.length;i+=4){const l=(a[i]+a[i+1]+a[i+2])/3,s=Math.max(a[i],a[i+1],a[i+2])-Math.min(a[i],a[i+1],a[i+2]);a[i+3]=255*Math.min(1,Math.max(0,(235-l)/70+s/90))}x.putImageData(d,0,0);MASK=c}
function tintG(){const fc=document.createElement('canvas');fc.width=MASK.width;fc.height=MASK.height;const x=fc.getContext('2d');x.drawImage(MASK,0,0);x.globalCompositeOperation='source-in';const gr=x.createLinearGradient(0,0,fc.width,fc.height);[['#8A5A1C',0],['#F2D488',.2],['#FFF6D6',.34],['#D9AE55',.5],['#FBE6A8',.68],['#A87528',.86],['#EBC874',1]].forEach(([k,s])=>gr.addColorStop(s,k));x.fillStyle=gr;x.fillRect(0,0,fc.width,fc.height);return fc}
function foilLogo(cx,cy,w){const h=w*MASK.height/MASK.width;g.drawImage(tintG(),cx-w/2,cy-h/2,w,h)}
function T(t,x,y,font,col,al='left'){g.font=font;g.fillStyle=col;g.textAlign=al;g.fillText(t,x,y)}
function foilT(t,x,y,font,al='left'){g.font=font;g.textAlign=al;const w=g.measureText(t).width,sz=parseInt(font.match(/(\d+)px/)[1]);const x0=al==='center'?x-w/2:al==='right'?x-w:x;g.fillStyle='rgba(10,20,40,.55)';g.fillText(t,x+2,y+3);g.fillStyle=foil(x0,y-sz,x0+w,y);g.fillText(t,x,y)}
function sh(fn,c='rgba(0,0,0,.35)',b=20,oy=8){g.save();g.shadowColor=c;g.shadowBlur=b;g.shadowOffsetY=oy;fn();g.restore()}
const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
function cover(img,x,y,w,h){const s=Math.max(w/img.width,h/img.height);g.drawImage(img,x+(w-img.width*s)/2,y+(h-img.height*s)/2,img.width*s,img.height*s)}
let seed=5;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
function shade(hex,amt){const n=parseInt(hex.slice(1),16);let r=n>>16,gg=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(amt>0?v+(255-v)*amt:v*(1+amt))));return `rgb(${f(r)},${f(gg)},${f(b)})`}
const ICOL=['#4A73C9','#E08A34','#2FA866','#C9507A','#8A55C4','#22A8BC'];
function badge(x,y,r,c,done){g.save();g.shadowColor=done?c:'rgba(0,0,0,.4)';g.shadowBlur=done?14:6;g.beginPath();g.arc(x,y,r+4,0,7);g.fillStyle=foil(x-r,y-r,x+r,y+r);g.fill();g.restore();g.beginPath();g.arc(x,y,r,0,7);const gg=g.createRadialGradient(x-r*.3,y-r*.35,1,x,y,r);gg.addColorStop(0,'#FFF');gg.addColorStop(.3,c);gg.addColorStop(1,c);g.fillStyle=gg;g.fill();if(!done){g.fillStyle='rgba(20,28,50,.6)';g.fill()}foilLogo(x,y+1,r*1.25);g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();const gl=g.createLinearGradient(0,y-r,0,y);gl.addColorStop(0,'rgba(255,255,255,.5)');gl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(x-r,y-r,r*2,r*.9);g.restore()}
function armill(cx,cy,R0,half){const rings=[[R0,R0*.3,-.3],[R0*.94,R0*.36,.42]];rings.forEach(([rx,ry,rot],ri)=>{g.save();g.translate(cx,cy);g.rotate(rot);const a0=0,a1=Math.PI*2;
  g.lineCap='round';g.strokeStyle='rgba(60,40,10,.35)';g.lineWidth=11;g.beginPath();g.ellipse(2,3,rx,ry,0,a0,a1);g.stroke();g.strokeStyle=foil(-rx,-ry,rx,ry);g.lineWidth=8;g.beginPath();g.ellipse(0,0,rx,ry,0,a0,a1);g.stroke();g.strokeStyle='rgba(150,240,255,.9)';g.lineWidth=1.6;g.beginPath();g.ellipse(0,0,rx-1,ry-1,0,a0,a1);g.stroke();
  for(let k=0;k<96;k++){const a=a0+k/96*Math.PI*2;const x=Math.cos(a)*rx,y=Math.sin(a)*ry;const nx=Math.cos(a)*(rx+10),ny=Math.sin(a)*(ry+10*(ry/rx));g.strokeStyle='rgba(242,212,136,.8)';g.lineWidth=k%4?1:2;g.beginPath();g.moveTo(x,y);g.lineTo(x+(nx-x)*(k%4?.6:1),y+(ny-y)*(k%4?.6:1));g.stroke()}
  const pa=Math.PI*(1.25+ri*.5);const px=Math.cos(pa)*rx,py=Math.sin(pa)*ry;const pg=g.createRadialGradient(px-5,py-6,1,px,py,15);pg.addColorStop(0,'#FFFBE8');pg.addColorStop(.45,'#F2CF7A');pg.addColorStop(1,'#9A6A24');g.fillStyle=pg;g.beginPath();g.arc(px,py,14,0,7);g.fill();g.restore()})}
function portal(cx,cy,R0){g.save();
  g.save();g.filter='blur(30px)';g.fillStyle='rgba(120,220,255,.55)';g.beginPath();g.arc(cx,cy,R0+30,0,7);g.fill();g.filter='none';g.restore();
  g.beginPath();g.arc(cx,cy,R0,0,7);g.save();g.clip();const in1=g.createRadialGradient(cx,cy,0,cx,cy,R0);in1.addColorStop(0,'#E8FBFF');in1.addColorStop(.12,'#8FE6FF');in1.addColorStop(.35,'#5A5FD8');in1.addColorStop(.7,'#2A1E6E');in1.addColorStop(1,'#140E3A');g.fillStyle=in1;g.fillRect(cx-R0,cy-R0,R0*2,R0*2);
  g.save();g.filter='blur(5px)';for(let arm=0;arm<6;arm++){g.beginPath();for(let k=0;k<=80;k++){const t=k/80;const a=arm*Math.PI/3+t*Math.PI*1.6;const r=R0*(.15+t*.85);const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;k?g.lineTo(x,y):g.moveTo(x,y)}g.strokeStyle=arm%2?'rgba(190,150,255,.55)':'rgba(130,235,255,.6)';g.lineWidth=26;g.stroke()}g.filter='none';g.restore();
  g.save();for(let arm=0;arm<6;arm++){g.beginPath();for(let k=0;k<=80;k++){const t=k/80;const a=arm*Math.PI/3+t*Math.PI*1.6+.08;const r=R0*(.15+t*.85);k?g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r):g.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2;g.stroke()}g.restore();
  for(let arm=0;arm<4;arm++)for(let k=0;k<160;k++){const t=k/160;const a=arm*Math.PI/2+t*Math.PI*2.4;const r=t*R0*.98;const x=cx+Math.cos(a)*r+(Math.random()-.5)*18*t,y=cy+Math.sin(a)*r+(Math.random()-.5)*18*t;const c=arm%2?'200,170,255':'170,240,255';g.fillStyle=`rgba(${c},${(1-t)*.9})`;g.beginPath();g.arc(x,y,1+(1-t)*2.4,0,7);g.fill()}
  for(let k=0;k<120;k++){const a=Math.random()*6.28,r=Math.random()*R0;g.fillStyle=`rgba(255,250,235,${.3+Math.random()*.6})`;g.beginPath();g.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,Math.random()*1.6+.3,0,7);g.fill()}
  g.restore();
  g.lineWidth=16;g.strokeStyle='rgba(40,25,5,.45)';g.beginPath();g.arc(cx+3,cy+4,R0+8,0,7);g.stroke();g.strokeStyle=foil(cx-R0,cy-R0,cx+R0,cy+R0);g.beginPath();g.arc(cx,cy,R0+8,0,7);g.stroke();
  g.save();g.shadowColor='#8FF3FF';g.shadowBlur=20;g.strokeStyle='rgba(170,248,255,.95)';g.lineWidth=3;g.beginPath();g.arc(cx,cy,R0-2,0,7);g.stroke();g.restore();
  g.lineWidth=2;g.strokeStyle=foil(cx-R0,cy-R0,cx+R0,cy+R0);g.beginPath();g.arc(cx,cy,R0+30,0,7);g.stroke();
  g.font='700 22px '+SERIF;g.fillStyle='#F6E2A8';g.textAlign='center';const rune='WEI & YANG・YES WE DO・WEI & YANG・YES WE DO・';const chars=[...rune];chars.forEach((ch,i)=>{const a=i/chars.length*Math.PI*2-Math.PI/2;g.save();g.translate(cx+Math.cos(a)*(R0+20),cy+Math.sin(a)*(R0+20));g.rotate(a+Math.PI/2);g.fillText(ch,0,8);g.restore()});
  for(let k=0;k<6;k++){const a=k/6*Math.PI*2-Math.PI/2;const x=cx+Math.cos(a)*(R0+8),y=cy+Math.sin(a)*(R0+8);const pg=g.createRadialGradient(x-4,y-5,1,x,y,14);pg.addColorStop(0,'#FFFFFF');pg.addColorStop(.4,ICOL[k]);pg.addColorStop(1,shade(ICOL[k],-.3));g.fillStyle=pg;g.beginPath();g.arc(x,y,13,0,7);g.fill();g.strokeStyle=foil(x-13,y-13,x+13,y+13);g.lineWidth=3;g.stroke()}
  g.restore()}
function draw(o){seed=7;const card=()=>rr(30,30,W-60,H-60,48);
 g.fillStyle='#0E1530';g.fillRect(0,0,W,H);
 g.save();card();g.clip();
 // background: castle, blurred (portrait bokeh)
 g.filter='blur(6px) saturate(1.12)';cover(IM[o.bg],-40,-20,W+80,H*.92);g.filter='none';
 const tone=g.createLinearGradient(0,0,0,H);tone.addColorStop(0,'rgba(0,0,0,0)');tone.addColorStop(.65,'rgba(0,0,0,0)');tone.addColorStop(1,'rgba(15,20,45,.6)');g.fillStyle=tone;g.fillRect(0,0,W,H);
 if(o.fantasy){g.save();g.globalCompositeOperation='soft-light';const fg=g.createLinearGradient(0,0,W,H);fg.addColorStop(0,'#7A4FE0');fg.addColorStop(.45,'#F07AC0');fg.addColorStop(1,'#2FC8D8');g.fillStyle=fg;g.fillRect(0,0,W,H);g.globalCompositeOperation='multiply';g.globalAlpha=.25;const fg2=g.createLinearGradient(0,0,0,H);fg2.addColorStop(0,'#5A48C8');fg2.addColorStop(1,'#2A3A8A');g.fillStyle=fg2;g.fillRect(0,0,W,H);g.restore();
  {const t=o.t||0;for(let k=0;k<90;k++){const x=(k*131)%W+Math.sin(t*.7+k)*10,y=((k*71)%960+t*(12+k%7*4))%960;const tw=.4+.6*Math.abs(Math.sin(t*2.2+k));g.fillStyle=`rgba(255,${210+(k%3)*15},${120+(k%4)*20},${tw})`;g.fillRect(x,y,2+(k%3),2+(k%3))}}}
 if(o.fantasy){const t=o.t||0;g.save();g.globalCompositeOperation='screen';
  [[200,300,'255,170,220'],[860,260,'160,220,255'],[540,140,'255,220,150'],[780,640,'200,170,255'],[260,700,'150,240,230']].forEach(([x,y,c],k)=>{const yy=y+Math.sin(t*0.8+k)*30,xx=x+Math.cos(t*0.6+k*2)*30;const vg=g.createRadialGradient(xx,yy,0,xx,yy,260);vg.addColorStop(0,`rgba(${c},.35)`);vg.addColorStop(1,`rgba(${c},0)`);g.fillStyle=vg;g.beginPath();g.arc(xx,yy,260,0,7);g.fill()});
  for(let k=0;k<26;k++){const x0=(k*173)%W,y0=(k*311)%900,r=18+(k*13)%46;const x=x0+Math.sin(t*0.5+k)*24,y=(y0-t*(10+k%5*6)+900)%900;const c=['255,200,230','190,230,255','255,235,180','220,200,255'][k%4];const bg2=g.createRadialGradient(x,y,0,x,y,r);bg2.addColorStop(0,`rgba(${c},.0)`);bg2.addColorStop(.75,`rgba(${c},.22)`);bg2.addColorStop(.92,`rgba(${c},.42)`);bg2.addColorStop(1,`rgba(${c},0)`);g.fillStyle=bg2;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  for(let k=0;k<70;k++){const x=(k*97)%W,y=(k*53)%820;const tw=.5+.5*Math.sin(t*3+k*1.7);g.fillStyle=`rgba(255,250,235,${tw*.9})`;g.beginPath();g.arc(x,y,1+(k%3)*.7,0,7);g.fill()}
  g.restore()}

 if(o.night){g.save();g.filter='blur(18px)';[['rgba(111,243,255,.35)',120],['rgba(200,140,255,.3)',200],['rgba(255,200,140,.18)',280]].forEach(([c,y0])=>{g.strokeStyle=c;g.lineWidth=60;g.beginPath();for(let x=-50;x<=W+50;x+=20){const y=y0+Math.sin(x/140)*40;x===-50?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()});g.filter='none';g.restore()}
 // character big
 let P=IM[o.pc],[bx,by,bx2,by2]=o.bb;let drop=0,scl=1,landT=-1;if(o.spin){const t=o.t||0;let yaw;const D=2.0;if(t<D){const u=t/D;const e=1-Math.pow(1-u,2.2);drop=-(1-e)*760;scl=.6+.4*e;yaw=0.3+Math.PI*2*(1-e)}else{landT=t-D;yaw=0.3}{const idx=((Math.round(yaw/(Math.PI*2)*72)%72)+72)%72;P=getSpin(yaw);[bx,by,bx2,by2]=[167.5,207,432.5,535.5]}}const bw=bx2-bx,bh=by2-by;const ch=(o.chs||(o.spin?650:(o.bb[1]<300?720:640)))*scl,cw=ch*bw/bh,cx=W/2-cw/2,cy=850-ch-6-(landT>=0?Math.sin(landT*Math.PI*2/2.5)*8:0)+drop;

 {const mx=W/2,my=850,pr=230;const hexP=(rx,ry,dy)=>{g.beginPath();for(let k=0;k<6;k++){const a=k/6*Math.PI*2;g.lineTo(mx+Math.cos(a)*rx,my+dy+Math.sin(a)*ry)}g.closePath()};
  g.save();g.filter='blur(22px)';g.fillStyle='rgba(150,220,255,.45)';g.beginPath();g.ellipse(mx,my+70,pr*1.1,50,0,0,7);g.fill();g.filter='none';g.restore();
  hexP(pr,pr*.3,40);const sg=g.createLinearGradient(0,my,0,my+80);sg.addColorStop(0,'rgba(200,235,255,.75)');sg.addColorStop(1,'rgba(120,170,230,.35)');g.fillStyle=sg;g.fill();
  g.beginPath();for(let k=0;k<=3;k++){const a=k/6*Math.PI*2;g.lineTo(mx+Math.cos(a)*pr,my+Math.sin(a)*pr*.3)}for(let k=3;k>=0;k--){const a=k/6*Math.PI*2;g.lineTo(mx+Math.cos(a)*pr,my+40+Math.sin(a)*pr*.3)}g.closePath();const side=g.createLinearGradient(mx-pr,0,mx+pr,0);['rgba(180,220,255,.7)','rgba(255,255,255,.85)','rgba(200,170,255,.6)','rgba(255,240,200,.75)','rgba(170,230,255,.7)'].forEach((c,i)=>side.addColorStop(i/4,c));g.fillStyle=side;g.fill();
  hexP(pr,pr*.3,0);const tg=g.createRadialGradient(mx-40,my-20,10,mx,my,pr);tg.addColorStop(0,'rgba(255,255,255,.95)');tg.addColorStop(.6,'rgba(220,240,255,.8)');tg.addColorStop(1,'rgba(180,210,250,.7)');g.fillStyle=tg;g.fill();g.strokeStyle=foil(mx-pr,my,mx+pr,my);g.lineWidth=5;g.stroke();hexP(pr*.8,pr*.24,0);g.strokeStyle='rgba(201,150,60,.6)';g.lineWidth=2;g.stroke();
  }
 for(let k=0;k<18;k++){const x=W/2-160+Math.random()*0+k*19,y=930+((k*37)%40);g.fillStyle=`rgba(200,240,255,${.3+(k%3)*.2})`;g.beginPath();g.arc(x,y,1.5+(k%3),0,7);g.fill()}
 if(o.badges==='platform'){const mx=W/2,my=850;for(let i=0;i<6;i++){const x=mx-175+i*70;const t=Math.max(-1,Math.min(1,(x-mx)/230));const yy=my+Math.sqrt(1-t*t)*69+22;badge(x,yy,23,ICOL[i],i<o.done)}}
 g.save();g.fillStyle='rgba(0,0,0,.35)';g.filter='blur(14px)';g.beginPath();g.ellipse(W/2,980,Math.min(cw,420)*.42,30,0,0,7);g.fill();g.restore();

 if(o.spin){const t=o.t||0;const D=2.0;
  if(t<D+.3){for(let k=0;k<60;k++){const tt=t-k*0.012;if(tt<0||tt>D)continue;const u=tt/D,e=1-Math.pow(1-u,2.2);const yy=850-320-(1-e)*760;const a=tt*Math.PI*2*1.5+k*.3;const rad=140*(1-e)+60;const x=W/2+Math.cos(a)*rad,y=yy+Math.sin(a)*rad*.35;const al=(1-k/60)*(t<D?1:Math.max(0,1-(t-D)/.3));g.fillStyle=k%2?`rgba(255,222,140,${al})`:`rgba(255,250,230,${al})`;g.beginPath();g.arc(x,y,4-k*.05,0,7);g.fill()}}
  const L=window.__land;if(L>=0&&L<1.2){const u=L/1.2;for(let q=0;q<3;q++){const uu=u-q*.12;if(uu<0)continue;g.save();g.globalAlpha=Math.max(0,1-uu)*.9;g.strokeStyle=foil(W/2-300,850,W/2+300,850);g.lineWidth=5*(1-uu)+1;g.beginPath();g.ellipse(W/2,852,120+uu*330,(120+uu*330)*.3,0,0,7);g.stroke();g.restore()}
   for(let k=0;k<40;k++){const a=k/40*Math.PI*2;const d=60+u*360*(.6+(k%5)*.1);const x=W/2+Math.cos(a)*d,y=840+Math.sin(a)*d*.3-Math.sin(u*Math.PI)*60*(k%3)+u*u*80;g.fillStyle=`rgba(255,${200+(k%3)*20},${120+(k%4)*30},${1-u})`;g.beginPath();g.arc(x,y,3.5*(1-u)+1,0,7);g.fill()}}}
 g.drawImage(P,bx,by,bw,bh,cx,cy,cw,ch);
 {const t=o.t||0;
  // rising magic motes
  for(let k=0;k<46;k++){let bx2=120+((k*197)%840);if(Math.abs(bx2-W/2)<280)bx2=bx2<W/2?bx2-300:bx2+300;bx2=Math.max(80,Math.min(W-80,bx2));const _=0,sp=40+(k*37)%60,ph=(k*0.137)%1;const y=900-((t*sp+ph*700)%700);const x=bx2+Math.sin(t*1.3+k)*14;const life=1-((t*sp+ph*700)%700)/700;const r=1.6+(k%4);const c=k%3===0?'255,226,150':(k%3===1?'170,240,255':'230,200,255');g.save();g.globalAlpha=Math.min(1,life*1.6)*.9;const mg=g.createRadialGradient(x,y,0,x,y,r*3);mg.addColorStop(0,`rgba(${c},1)`);mg.addColorStop(.35,`rgba(${c},.6)`);mg.addColorStop(1,`rgba(${c},0)`);g.fillStyle=mg;g.beginPath();g.arc(x,y,r*3,0,7);g.fill();g.restore()}
  // orbiting light motes around character
  for(let k=0;k<3;k++){const a=t*Math.PI*2/3.5+k*2.09;const x=W/2+Math.cos(a)*290,y=820+Math.sin(a)*70;const front=Math.sin(a)>0;g.save();g.globalAlpha=front?1:.5;const mg=g.createRadialGradient(x,y,0,x,y,22);mg.addColorStop(0,'rgba(255,250,225,1)');mg.addColorStop(.3,'rgba(255,220,140,.8)');mg.addColorStop(1,'rgba(255,220,140,0)');g.fillStyle=mg;g.beginPath();g.arc(x,y,22,0,7);g.fill();g.restore();for(let q=1;q<10;q++){const a2=a-q*.07;g.fillStyle=`rgba(255,230,170,${.5-q*.05})`;g.beginPath();g.arc(W/2+Math.cos(a2)*290,820+Math.sin(a2)*70,3.5-q*.3,0,7);g.fill()}}
 }
 // sparkles near character
 for(let k=0;k<28;k++){const a=R()*6.28,d=300+R()*180;const x=W/2+30+Math.cos(a)*d*.9,y=cy+ch*.45+Math.sin(a)*d;const r=1.5+R()*3;g.fillStyle=`rgba(255,240,200,${.5+R()*.5})`;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 { // bottom info: luxury ID panel
 const py=1000,ph=292,PX=66,PW=W-132;g.save();rr(PX,py,PW,ph,30);g.clip();g.filter='blur(16px)';g.drawImage(C,0,0);g.filter='none';const pgr=g.createLinearGradient(0,py,0,py+ph);pgr.addColorStop(0,'rgba(22,38,84,.88)');pgr.addColorStop(1,'rgba(12,22,52,.94)');g.fillStyle=pgr;g.fillRect(PX,py,PW,ph);
 g.globalAlpha=.06;for(let a=0;a<16;a++)for(let b=0;b<5;b++){const x=PX+a*64+(b%2)*32,y=py+10+b*62;const h=26*MASK.height/MASK.width;g.drawImage(tintG(),x,y,26,h)}g.globalAlpha=1;
 const sw=g.createLinearGradient(PX,py,PX+PW,py+ph);sw.addColorStop(.3,'rgba(255,255,255,0)');sw.addColorStop(.42,'rgba(255,255,255,.08)');sw.addColorStop(.5,'rgba(255,255,255,0)');g.fillStyle=sw;g.fillRect(PX,py,PW,ph);g.restore();
 g.strokeStyle=foil(PX,py,PX+PW,py+ph);g.lineWidth=4;rr(PX,py,PW,ph,30);g.stroke();g.lineWidth=1.2;rr(PX+10,py+10,PW-20,ph-20,22);g.stroke();
 // left: name + title
 const nx=PX+42;T(o.nameLab||'NAME',nx,py+52,'700 18px '+SANS,'#D9BE7C');{const fs=Math.min(78,Math.floor(300/Math.max(1,[...o.name].length)));foilT(o.name,nx-2,py+132-(78-fs)*.3,'900 '+fs+'px '+SERIF)};if(o.kind){g.font='900 22px '+SERIF;const kw=g.measureText(o.kind).width+64;const kx=nx-10,ky=py-24;g.save();g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=8;rr(kx,ky,kw,44,22);const kg=g.createLinearGradient(0,ky,0,ky+44);kg.addColorStop(0,'#F7E2A6');kg.addColorStop(1,'#C9963C');g.fillStyle=kg;g.fill();g.restore();{const sx=kx+22,sy=ky+21,r=19;const sh=()=>{g.beginPath();g.moveTo(sx-r,sy-r*.8);g.quadraticCurveTo(sx,sy-r*1.15,sx+r,sy-r*.8);g.lineTo(sx+r,sy+r*.1);g.quadraticCurveTo(sx+r*.8,sy+r*.9,sx,sy+r*1.25);g.quadraticCurveTo(sx-r*.8,sy+r*.9,sx-r,sy+r*.1);g.closePath()};sh();const cg2=g.createLinearGradient(sx,sy-r,sx,sy+r);cg2.addColorStop(0,o.kindC2||'#F2A65A');cg2.addColorStop(1,o.kindC||'#E08A34');g.fillStyle=cg2;g.fill();g.lineWidth=2.5;g.strokeStyle='#7A4E14';sh();g.stroke();foilLogo(sx,sy+2,r*1.35)}T(o.kind,kx+44,ky+30,'900 22px '+SERIF,'#3A2408','left')}
 g.fillStyle=foil(nx,py+150,nx+300,py+152);g.fillRect(nx,py+150,300,2);
 T(o.titleLab||'TITLE',nx,py+186,'700 18px '+SANS,'#D9BE7C');g.font='900 30px '+SERIF;const tw=g.measureText(o.title).width+56;const ty=py+202;g.save();g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=8;g.shadowOffsetY=3;rr(nx,ty,tw,52,26);const tg=g.createLinearGradient(0,ty,0,ty+52);tg.addColorStop(0,'#3DB874');tg.addColorStop(1,'#1E7A4A');g.fillStyle=tg;g.fill();g.restore();g.strokeStyle=foil(nx,ty,nx+tw,ty+52);g.lineWidth=2.5;rr(nx,ty,tw,52,26);g.stroke();foilT(o.title,nx+28,ty+37,'900 30px '+SERIF);
 // vertical gold divider
 g.fillStyle=foil(0,py+30,2,py+ph-30);g.fillRect(PX+372,py+34,2,ph-68);
 // middle fields
 const mx2=PX+400;const row=(lab,val,y)=>{T(lab,mx2,y,'700 18px '+SANS,'#D9BE7C');T(val,mx2,y+38,'700 30px WYRound,"Noto Sans Mono CJK TC",monospace','#FFF6DE')};
 if(o.mode==='magic'){T('SCORE',mx2,py+52,'700 18px '+SANS,'#D9BE7C');foilT(o.score,mx2,py+100,'900 40px '+SERIF);g.fillStyle='rgba(217,190,124,.45)';g.fillRect(mx2,py+118,300,1.2);
  T('SCENES',mx2,py+150,'700 18px '+SANS,'#D9BE7C');o.scenes.forEach((k,i)=>{const x=mx2+i*76,y=py+166,w=66,h=82;g.save();rr(x,y,w,h,10);g.clip();cover(IM[k],x,y,w,h);g.restore();g.strokeStyle=foil(x,y,x+w,y+h);g.lineWidth=2.5;rr(x,y,w,h,10);g.stroke()});
 }else{T('LEGAL PERSONA',mx2,py+52,'700 18px '+SANS,'#D9BE7C');{/* 12-26 陳老闆：紅印不可壓到字 → 紅印移到日期右邊（縮小，陳老闆 12-26 22:12 核可），人格名稱與說明可用到 QR 前；英文說明較長，放不下自動換兩行 */const MW=PX+PW-190-mx2;let pf=38;g.font='900 38px '+SERIF;const pw=g.measureText(o.persona).width;if(pw>MW)pf=Math.max(26,Math.floor(38*MW/pw));foilT(o.persona,mx2,py+98,'900 '+pf+'px '+SERIF);const dz=String(o.pdesc||'');g.font='500 17px '+SANS;if(g.measureText(dz).width<=MW){T(dz,mx2,py+128,'500 17px '+SANS,'#E9DDBE')}else{g.font='500 15px '+SANS;const wd=dz.split(' ');let l1=dz,l2='',bw=1e9;for(let k=1;k<wd.length;k++){const a1=wd.slice(0,k).join(' '),a2=wd.slice(k).join(' ');const m=Math.max(g.measureText(a1).width,g.measureText(a2).width);if(m<bw){bw=m;l1=a1;l2=a2}}/* 兩行盡量等長 */while(l2&&g.measureText(l2).width>MW)l2=l2.replace(/\s*\S+$/,'…').replace(/\s+…$/,'…');T(l1,mx2,py+120,'500 15px '+SANS,'#E9DDBE');T(l2,mx2,py+139,'500 15px '+SANS,'#E9DDBE')}}g.fillStyle='rgba(217,190,124,.45)';g.fillRect(mx2,py+150,300,1.2);
  T('ARRIVED',mx2,py+176,'700 18px '+SANS,'#D9BE7C');T(o.date,mx2+170,py+176,'700 22px WYRound,"Noto Sans Mono CJK TC",monospace','#FFF6DE');
  T('ISLANDS',mx2,py+218,'700 18px '+SANS,'#D9BE7C');for(let i=0;i<6;i++)badge(mx2+20+i*48,py+252,19,ICOL[i],i<o.done);}
 // seal
 {/* v535 紅印統一：照搬律師函那顆 */const sx=PX+PW-212,sy=py+212,r=42;g.save();g.translate(sx,sy);g.drawImage(IM.sealR,-r,-r,r*2,r*2);g.restore()}
 // QR
 const q=120,qx=PX+PW-40-q,qy=py+34;rr(qx-10,qy-10,q+20,q+20,12);g.fillStyle='#FFF';g.fill();g.strokeStyle=foil(qx-10,qy-10,qx+q+10,qy+q+10);g.lineWidth=2.5;g.stroke();const n=QRL.length,cs=q/n;g.fillStyle='#1A2750';QRL.forEach((row,r)=>row.forEach((v,c)=>{if(v)g.fillRect(qx+c*cs,qy+r*cs,cs+.3,cs+.3)}));rr(qx+q/2-62,qy+q+16,124,28,14);g.fillStyle='#06C755';g.fill();T('LINE @wylaw',qx+q/2,qy+q+36,'900 17px '+SANS,'#FFF','center');
 T('Issued by Wei & Yang',PX+PW-40,py+ph-26,'700 16px '+SANS,'#D9BE7C','right');
 }
 g.restore();
 // card frame
 g.lineWidth=10;g.strokeStyle=foil(30,30,W-30,H-30);card();g.stroke();g.lineWidth=2;g.strokeStyle='rgba(255,245,210,.7)';rr(46,46,W-92,H-92,36);g.stroke();
 {const orn=(x,y,sx,sy)=>{g.save();g.translate(x,y);g.scale(sx*.62,sy*.62);g.strokeStyle=foil(0,0,120,120);g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(0,120);g.bezierCurveTo(0,45,45,0,120,0);g.stroke();g.lineWidth=2;g.beginPath();g.arc(42,42,16,Math.PI*.2,Math.PI*1.9);g.stroke();g.beginPath();g.moveTo(58,34);g.bezierCurveTo(78,22,96,40,82,52);g.bezierCurveTo(74,58,66,50,72,46);g.stroke();g.beginPath();g.moveTo(34,58);g.bezierCurveTo(22,78,40,96,52,82);g.bezierCurveTo(58,74,50,66,46,72);g.stroke();g.fillStyle=foil(0,0,20,20);g.beginPath();g.arc(42,42,5,0,7);g.fill();g.restore()};orn(52,52,1,1);orn(W-52,52,-1,1);orn(52,H-52,1,-1);orn(W-52,H-52,-1,-1)}
 {const hb=g.createLinearGradient(0,30,0,300);hb.addColorStop(0,'rgba(14,22,56,.55)');hb.addColorStop(1,'rgba(14,22,56,0)');g.save();rr(30,30,W-60,H-60,48);g.clip();g.fillStyle=hb;g.fillRect(0,30,W,270);g.restore()}
 // header: logo disc + navy pill (game UI)
 const lx=150,ly=130;sh(()=>{rr(lx,ly-44,560,88,44);const pg=g.createLinearGradient(0,ly-44,0,ly+44);pg.addColorStop(0,'#FFFDF6');pg.addColorStop(1,'#F1E6CC');g.fillStyle=pg;g.fill()},'rgba(0,0,0,.4)',16,6);g.strokeStyle=foil(lx,ly-44,lx+560,ly+44);g.lineWidth=4;rr(lx,ly-44,560,88,44);g.stroke();{/* 12-26 陳老闆：英文標題超出膠囊 → 量字寬，放不下就縮字 */const hd=o.head||'Wei & Yang Lawlander ID';let fs=44;g.font='900 44px '+SERIF;const tw=g.measureText(hd).width,mx=560-90-34;if(tw>mx)fs=Math.floor(44*mx/tw);T(hd,lx+90,ly+14-(44-fs)*.25,'900 '+fs+'px '+SERIF,'#1A2750')}T(o.headEn||'WEI & YANG ISLAND RESIDENT CARD',lx+92,ly+36,'700 14px '+SERIF,'#8A6A2A');
 sh(()=>{g.beginPath();g.arc(lx,ly,62,0,7);const dg=g.createRadialGradient(lx-18,ly-22,6,lx,ly,62);dg.addColorStop(0,'#2E4E8A');dg.addColorStop(1,'#101B40');g.fillStyle=dg;g.fill()},'rgba(0,0,0,.4)',14,5);g.strokeStyle=foil(lx-62,ly-62,lx+62,ly+62);g.lineWidth=10;g.beginPath();g.arc(lx,ly,57,0,7);g.stroke();foilLogo(lx,ly,78);
 {const t=o.t||0;
  if(o.badges==='platform'){const mx=W/2,my=850;const k=Math.floor(t/0.6)%6,ph=(t%0.6)/0.6;if(k<o.done){const x=mx-175+k*70;const tt=Math.max(-1,Math.min(1,(x-mx)/230));const yy=my+Math.sqrt(1-tt*tt)*69+22;const s2=Math.sin(ph*Math.PI);g.save();g.globalAlpha=s2;g.fillStyle='#FFFFFF';g.beginPath();for(let q=0;q<8;q++){const a=q*Math.PI/4,r=q%2?3:14*s2+4;g.lineTo(x+10+Math.cos(a)*r,yy-10+Math.sin(a)*r)}g.closePath();g.fill();g.restore()}}
  // crystal platform shimmer
  {const mx=W/2,my=850;const px2=mx-260+((t%2.5)/2.5)*520;g.save();g.beginPath();for(let k=0;k<=3;k++){const a=k/6*Math.PI*2;g.lineTo(mx+Math.cos(a)*230,my+Math.sin(a)*69)}for(let k=3;k>=0;k--){const a=k/6*Math.PI*2;g.lineTo(mx+Math.cos(a)*230,my+40+Math.sin(a)*69)}g.closePath();g.clip();const sg=g.createLinearGradient(px2-60,0,px2+60,0);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.5,'rgba(255,255,255,.7)');sg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=sg;g.fillRect(px2-60,my-80,120,160);g.restore()}
  // foil light sweep across card frame & title
  {const u=(t%3)/3;const sx=-400+u*(W+800);g.save();rr(30,30,W-60,H-60,48);g.clip();g.globalCompositeOperation='overlay';const sw=g.createLinearGradient(sx-120,0,sx+120,H*.3);sw.addColorStop(0,'rgba(255,255,255,0)');sw.addColorStop(.5,'rgba(255,255,255,.55)');sw.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=sw;g.fillRect(0,0,W,H);g.restore()}
 }
 if(o.shiny){const cg=g.createLinearGradient(0,0,W,H);['#FF9AD8','#9AE8FF','#FFF0A0','#C8A8FF','#9AE8FF','#FF9AD8'].forEach((c,i)=>cg.addColorStop(i/5,c));g.lineWidth=7;g.strokeStyle=cg;card();g.stroke();g.save();rr(70,1010,W-140,280,32);g.clip();g.globalAlpha=.18;g.fillStyle=cg;g.fillRect(70,1010,W-140,280);g.restore();g.save();card();g.clip();const st=g.createLinearGradient(0,0,W,H);st.addColorStop(.42,'rgba(255,255,255,0)');st.addColorStop(.47,'rgba(255,255,255,.22)');st.addColorStop(.5,'rgba(255,255,255,0)');g.fillStyle=st;g.fillRect(0,0,W,H);g.restore();T('SPECIAL',W-90,140,'900 22px '+SERIF,'#FFF2C0','right')}
}

const SC=document.createElement('canvas');SC.width=1;SC.height=1;/* v532：限動圖畫布只在背景畫圖，不顯示在畫面上（原本會蓋住島內室內畫面） */SC.style.cssText='position:fixed;left:-30000px;top:0;width:10px;height:10px;opacity:0;pointer-events:none';SC.setAttribute('aria-hidden','true');document.body.appendChild(SC);
window.story=o=>{if(SC.width!==1080||SC.height!==1920){SC.width=1080;SC.height=1920}render(o);const x=SC.getContext('2d'),SW=1080,SH=1920;
 x.save();x.filter='blur(28px) saturate(1.2)';const im=IM[o.bg];const s=Math.max(SW/im.width,SH/im.height)*1.15;x.drawImage(im,(SW-im.width*s)/2,(SH-im.height*s)/2,im.width*s,im.height*s);x.restore();
 x.fillStyle='rgba(12,18,48,.62)';x.fillRect(0,0,SW,SH);
 [['rgba(190,110,230,.45)',180,300,380],['rgba(80,210,220,.38)',900,520,360],['rgba(255,150,200,.32)',150,1500,420],['rgba(120,140,255,.38)',930,1650,380]].forEach(([c,cx,cy,r])=>{const gr=x.createRadialGradient(cx,cy,0,cx,cy,r);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,SW,SH)});
 let sd=11;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;
 for(let i=0;i<14;i++){const cx=rnd()*SW,cy=rnd()*SH,r=18+rnd()*46;x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=2;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();const hg=x.createRadialGradient(cx-r*.35,cy-r*.4,1,cx,cy,r);hg.addColorStop(0,'rgba(255,255,255,.35)');hg.addColorStop(.5,'rgba(255,255,255,.04)');hg.addColorStop(1,'rgba(180,220,255,.12)');x.fillStyle=hg;x.fill()}
 for(let i=0;i<120;i++){const cx=rnd()*SW,cy=rnd()*SH,r=.8+rnd()*2.4;x.fillStyle=`rgba(255,${210+rnd()*40|0},140,${.4+rnd()*.6})`;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
 // top line
 x.textAlign='center';x.fillStyle='#F6E2A8';x.font='700 30px '+SANS;x.fillText(o.top1,SW/2,150);
 const tg=x.createLinearGradient(0,170,0,240);tg.addColorStop(0,'#FFF6D6');tg.addColorStop(.5,'#F2D488');tg.addColorStop(1,'#C9963C');x.fillStyle=tg;x.font='900 64px '+SERIF;x.fillText(o.top2,SW/2,232);
 // card
 const cw=960,ch=cw*1350/1080,cx=(SW-cw)/2,cy=300;x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=50;x.shadowOffsetY=20;const k=cw/1080;x.beginPath();x.roundRect(cx+30*k,cy+30*k,cw-60*k,ch-60*k,48*k);x.fill();x.restore();x.save();x.beginPath();x.roundRect(cx+25*k,cy+25*k,cw-50*k,ch-50*k,52*k);x.clip();x.drawImage(C,cx,cy,cw,ch);x.restore();
 // bottom invite
 const by=cy+ch+110;x.fillStyle='#FFF6DE';x.font='900 44px '+SERIF;x.fillText(o.inv,SW/2,by);
 x.fillStyle='#D9BE7C';x.font='700 30px '+SANS;x.fillText('yeswedo.weiandyang.com',SW/2,by+60);
 x.font='700 22px '+SANS;x.fillStyle='rgba(233,221,190,.75)';x.fillText('Wei & Yang International Law Firm',SW/2,by+110);
 return SC.toDataURL('image/jpeg',.92)};

const BASE=new URL('.',import.meta.url).href;let ready=null;
function prep(){if(ready)return ready;ready=Promise.all([['logoT','wy-idc-seal.png'],['sealR','wy-seal-red.png'],['logo','logo_c.png'],['cd','idc-castle.jpg']].map(([k,s])=>load(k,BASE+s))).then(()=>fetch(BASE+'qr_line.json').then(r=>r.json()).then(j=>{window.QRL=j})).then(()=>{mkMask()});return ready}
/* v529 省記憶體：島民證關掉就放掉圖片，下次打開再載入（約省 18MB） */
function releaseImgs(){try{C.width=1;C.height=1;SC.width=1;SC.height=1}catch(e){}for(const k in IM){try{IM[k].src=''}catch(e){}delete IM[k]}ready=null}
export {prep,disposeSpin,releaseImgs};
export function drawCard(o){if(C.width!==W||C.height!==H){C.width=W;C.height=H}g.clearRect(0,0,W,H);draw(o);return C}
