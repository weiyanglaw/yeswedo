// v530 德威陽日報里程碑、節日賀卡（照 11-26 定稿版 share2.html 畫法，背景用德威陽島版）

const C=document.createElement('canvas');C.width=1;C.height=1;const g=C.getContext('2d',{willReadFrequently:true})/* 12-10 B：顆粒效果會分段讀回很多次，標明常讀回（瀏覽器不再警告、讀回不用等顯示晶片） */,W=1080,H=1350;
const IM={};const load=(k,s)=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r()};i.src=s});
const SERIF='WYRound,"Noto Serif CJK TC",WYMing,"Songti TC",serif',SANS='WYRound,"Noto Sans CJK TC",WYRound,"PingFang TC",sans-serif';
const NAVY='#1A2750';
let seed=7;const R=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rr=(x,y,w,h,r,c=g)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
function T(t,x,y,font,col,al='left',c=g){c.font=font;c.fillStyle=col;c.textAlign=al;c.textBaseline='alphabetic';c.fillText(t,x,y)}
function foil(c,x0,y0,x1,y1){const gr=c.createLinearGradient(x0,y0,x1,y1);[['#7A4E16',0],['#E8C877',.18],['#FFF3C9',.3],['#C79A3E',.48],['#F6DC92',.66],['#8F6020',.84],['#E1BC66',1]].forEach(([k,s])=>gr.addColorStop(s,k));return gr}
function emb(t,x,y,font,fill,al='left',d=2,c=g){c.font=font;c.textAlign=al;c.textBaseline='alphabetic';c.fillStyle='rgba(0,0,0,.38)';c.fillText(t,x+d*.6,y+d);c.fillStyle='rgba(255,255,255,.55)';c.fillText(t,x-d*.4,y-d*.5);c.fillStyle=fill;c.fillText(t,x,y)}
function foilText(t,x,y,font,al='left',d=2){g.font=font;const w=g.measureText(t).width,sz=parseInt(font.match(/(\d+)px/)[1]);const x0=al==='center'?x-w/2:al==='right'?x-w:x;emb(t,x,y,font,foil(g,x0,y-sz,x0+w,y),al,d)}
let MASK;function mkMask(){const c=document.createElement('canvas');c.width=IM.logo.width;c.height=IM.logo.height;const x=c.getContext('2d');x.drawImage(IM.logo,0,0);const d=x.getImageData(0,0,c.width,c.height),a=d.data;for(let i=0;i<a.length;i+=4){const l=(a[i]+a[i+1]+a[i+2])/3,s=Math.max(a[i],a[i+1],a[i+2])-Math.min(a[i],a[i+1],a[i+2]);a[i+3]=255*Math.min(1,Math.max(0,(235-l)/70+s/90))}x.putImageData(d,0,0);MASK=c}
/* v564 節日記憶體：同一張圖裡同一個顏色的 Logo 只做一次（原本每畫一個小 Logo 就新開一張大畫布，賀卡一張就開上百張），畫完這張圖就放掉；畫出來完全一樣 */let TC=null;function tint(fill){const k=typeof fill==='function'?'f:'+fill.toString():'c:'+fill;if(!TC){TC=new Map();setTimeout(()=>{TC=null},0)}const h=TC.get(k);if(h)return h;const c=tint0(fill);TC.set(k,c);return c}
function tint0(fill){const c=document.createElement('canvas');c.width=MASK.width;c.height=MASK.height;const x=c.getContext('2d');x.drawImage(MASK,0,0);x.globalCompositeOperation='source-in';x.fillStyle=typeof fill==='function'?fill(x,c.width,c.height):fill;x.fillRect(0,0,c.width,c.height);return c}
function foilLogo(x,y,w,dep=2,col){const h=w*MASK.height/MASK.width;const gl=col?tint(col):tint((c,ww,hh)=>foil(c,0,0,ww,hh));g.save();g.globalAlpha=.45;g.drawImage(tint('#000'),x+dep*.6,y+dep,w,h);g.globalAlpha=.5;g.drawImage(tint('#FFF'),x-dep*.4,y-dep*.5,w,h);g.globalAlpha=1;g.drawImage(gl,x,y,w,h);g.restore();return h}
/* m2 12-10 省記憶體：顆粒分段處理（每段 ≤64KB、同樣由上而下、亂數順序不變），不再一次拿整張 5.6MB 像素；結果逐點相同 */function grain(amt=12){if(BRAND===1)return;const rows=Math.max(1,Math.floor(16384/W));for(let y=0;y<H;y+=rows){const sh=Math.min(rows,H-y);const d=g.getImageData(0,y,W,sh),a=d.data;for(let i=0;i<a.length;i+=4){const n=(R()-.5)*amt;a[i]+=n;a[i+1]+=n;a[i+2]+=n}g.putImageData(d,0,y)}}
function fibers(x,y,w,h,n,col){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.strokeStyle=col;g.lineWidth=.8;for(let k=0;k<n;k++){const px=x+R()*w,py=y+R()*h,a=R()*6.3,l=6+R()*18;g.globalAlpha=.05+R()*.08;g.beginPath();g.moveTo(px,py);g.quadraticCurveTo(px+Math.cos(a+.6)*l*.6,py+Math.sin(a+.6)*l*.6,px+Math.cos(a)*l,py+Math.sin(a)*l);g.stroke()}g.restore()}
function marble(){if(BRAND)return;g.fillStyle='#ECE9E4';g.fillRect(0,0,W,H);const gr=g.createRadialGradient(W*.4,H*.3,100,W/2,H/2,H*.8);gr.addColorStop(0,'rgba(255,255,255,.7)');gr.addColorStop(1,'rgba(150,145,140,.25)');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.save();g.filter='blur(1.4px)';for(let k=0;k<16;k++){let x=R()*W-200,y=R()*H;g.strokeStyle=k%4?'rgba(120,118,125,.16)':'rgba(170,140,90,.22)';g.lineWidth=.8+R()*2.6;g.beginPath();g.moveTo(x,y);for(let s=0;s<9;s++){x+=60+R()*110;y+=(R()-.45)*120;g.lineTo(x,y)}g.stroke()}g.filter='none';g.restore()}
function velvet(c1,c2){if(BRAND)return;const gr=g.createRadialGradient(W*.5,H*.38,60,W*.5,H*.5,H*.85);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fillRect(0,0,W,H);fibers(0,0,W,H,5000,'#FFF')}
function shadowed(fn,blur=50,oy=24,a=.38){g.save();g.shadowColor=`rgba(20,15,10,${a})`;g.shadowBlur=blur;g.shadowOffsetY=oy;fn();g.restore()}
function guilloche(cx,cy,R0,amp,n,k,col,lw=.7){g.save();g.strokeStyle=col;g.lineWidth=lw;for(let i=0;i<n;i++){const ph=i/n*Math.PI*2/k;g.beginPath();for(let t=0;t<=Math.PI*2+.01;t+=.01){const r=R0+i*1.2+amp*Math.sin(k*t+ph)+amp*.4*Math.sin((k*3+1)*t);g.lineTo(cx+Math.cos(t)*r,cy+Math.sin(t)*r*.62)}g.stroke()}g.restore()}
function waves(x,y,w,h,col,n=40){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.strokeStyle=col;g.lineWidth=.6;for(let i=0;i<n;i++){g.beginPath();for(let px=x;px<=x+w;px+=4){const py=y+i*(h/n)+Math.sin(px/38+i*.5)*7+Math.sin(px/13+i)*2;px===x?g.moveTo(px,py):g.lineTo(px,py)}g.stroke()}g.restore()}
function holo(cx,cy,r){g.save();g.beginPath();g.arc(cx,cy,r,0,7);g.clip();const cg=g.createConicGradient(.7,cx,cy);['#FFD6EC','#CFF3FF','#E8FFD2','#FFF3C4','#E2D4FF','#FFD6EC'].forEach((c,i)=>cg.addColorStop(i/5,c));g.fillStyle=cg;g.fillRect(cx-r,cy-r,r*2,r*2);for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){g.globalAlpha=.18;g.drawImage(tint('#5A6A8A'),cx+i*r*.42-r*.12,cy+j*r*.48-r*.15,r*.24,r*.24*MASK.height/MASK.width)}g.globalAlpha=1;const sh=g.createLinearGradient(cx-r,cy-r,cx+r,cy+r);sh.addColorStop(.35,'rgba(255,255,255,0)');sh.addColorStop(.5,'rgba(255,255,255,.75)');sh.addColorStop(.65,'rgba(255,255,255,0)');g.fillStyle=sh;g.fillRect(cx-r,cy-r,r*2,r*2);g.globalAlpha=.9;g.drawImage(tint('#6A5A8A'),cx-r*.42,cy-r*.52,r*.84,r*.84*MASK.height/MASK.width);g.restore();g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;g.beginPath();g.arc(cx,cy,r,0,7);g.stroke()}
function inkStamp(cx,cy,r,lines,col='#B8202C',rot=-.12,ring='WEI & YANG INTERNATIONAL LAW FIRM'){const c=document.createElement('canvas');c.width=c.height=r*2+20;const x=c.getContext('2d');x.translate(r+10,r+10);x.strokeStyle=col;x.fillStyle=col;x.lineWidth=r*.07;x.beginPath();x.arc(0,0,r*.95,0,7);x.stroke();x.lineWidth=r*.025;x.beginPath();x.arc(0,0,r*.8,0,7);x.stroke();
 if(ring){x.font=`900 ${r*.15}px ${SERIF}`;x.textAlign='center';const chars=[...ring],span=Math.PI*1.25;chars.forEach((ch,i)=>{const a=-Math.PI/2-span/2+span*i/(chars.length-1);x.save();x.rotate(a+Math.PI/2);x.fillText(ch,0,-r*.84+r*.02+r*.13);x.restore()})}
 lines.forEach(([t,s,dy])=>{x.font=`900 ${r*s}px ${SERIF}`;x.textAlign='center';x.fillText(t,0,r*dy)});
 x.globalCompositeOperation='destination-out';for(let k=0;k<900;k++){x.globalAlpha=.3+R()*.7;x.beginPath();x.arc((R()-.5)*r*2.2,(R()-.5)*r*2.2,R()*r*.025+.5,0,7);x.fill()}x.globalAlpha=.35;for(let k=0;k<5;k++){x.beginPath();x.ellipse((R()-.5)*r*1.6,(R()-.5)*r*1.6,r*.4*R()+10,r*.12,R()*3,0,7);x.fill()}
 g.save();g.globalCompositeOperation='multiply';g.globalAlpha=.88;g.translate(cx,cy);g.rotate(rot);g.drawImage(c,-r-10,-r-10);g.restore()}
function contain(img,x,y,w,h){const s=Math.min(w/img.width,h/img.height);g.drawImage(img,x+(w-img.width*s)/2,y+(h-img.height*s)/2,img.width*s,img.height*s)}
function cover(img,x,y,w,h,filter){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();if(filter)g.filter=filter;const s=Math.max(w/img.width,h/img.height);g.drawImage(img,x+(w-img.width*s)/2,y+(h-img.height*s)/2,img.width*s,img.height*s);g.restore()}
function wrap(t,x,y,w,lh,font,col,max=99){g.font=font;g.fillStyle=col;g.textAlign='left';const L=[];let line='';for(const wd of String(t).split(' ')){const n=line?line+' '+wd:wd;if(g.measureText(n).width>w&&line){L.push(line);line=wd}else line=n}if(line)L.push(line);L.slice(0,max).forEach((l,i)=>g.fillText(l,x,y+i*lh));return L.length}
function deckle(x,y,w,h,j=4){g.beginPath();const P=[];for(let t=0;t<=w;t+=7)P.push([x+t,y+(R()-.5)*j]);for(let t=0;t<=h;t+=7)P.push([x+w+(R()-.5)*j,y+t]);for(let t=w;t>=0;t-=7)P.push([x+t,y+h+(R()-.5)*j]);for(let t=h;t>=0;t-=7)P.push([x+(R()-.5)*j,y+t]);P.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath()}
function footer(y,dark){if(BRAND)return;const c=dark?'#E9D9A8':'#5A4A2A';g.save();g.globalAlpha=.9;foilLogo(W/2-150,y-28,46,1.5);T('德威陽・有法度',W/2-92,y+4,'900 30px '+SERIF,c);T('yeswedo.weiandyang.com',W/2-92,y+34,'600 20px '+SANS,dark?'#B9B2A0':'#7A6A4A');g.restore()}

let BRAND=0,IDS='v4',QV=0;
function cloudShape(x,y,s){g.save();g.translate(x,y);g.scale(s,s);const P=[[0,0,60],[55,-25,70],[120,-5,58],[165,15,42],[-50,15,42],[40,25,55],[100,28,50]];shadowed(()=>{g.beginPath();P.forEach(([a,b,r])=>{g.moveTo(a+r,b);g.arc(a,b,r,0,7)});const cg=g.createLinearGradient(0,-95,0,80);cg.addColorStop(0,'#FFFFFF');cg.addColorStop(.6,'#F2F5FC');cg.addColorStop(1,'#C9D3EA');g.fillStyle=cg;g.fill()},30,14,.35);g.restore()}
function hydrangea(x,y,s,hue){g.save();g.translate(x,y);g.scale(s,s);[[-70,40,-.6],[70,40,.6],[0,60,0],[-40,70,-.3],[45,72,.3]].forEach(([a,b,r])=>{g.save();g.translate(a,b);g.rotate(r);const lg=g.createLinearGradient(0,-30,0,30);lg.addColorStop(0,'#5FBF6A');lg.addColorStop(1,'#2E7A3E');g.fillStyle=lg;g.beginPath();g.ellipse(0,0,46,24,0,0,7);g.fill();g.restore()});
 const cols=hue?['#C9B8F2','#A890E8','#E8B8E0','#B8C8F8','#F0C8E8']:['#9FB8F2','#C0A8F0','#F2B8D8','#B8E0F8','#D8C8F8'];for(let k=0;k<70;k++){const a=R()*6.28,rr2=Math.sqrt(R())*78;const fx=Math.cos(a)*rr2,fy=Math.sin(a)*rr2*.8-10;const c=cols[k%cols.length];for(let p=0;p<4;p++){const pa=p*Math.PI/2+.4;const gr=g.createRadialGradient(fx+Math.cos(pa)*7-2,fy+Math.sin(pa)*7-2,1,fx+Math.cos(pa)*7,fy+Math.sin(pa)*7,9);gr.addColorStop(0,'#FFFFFF');gr.addColorStop(.5,c);gr.addColorStop(1,c);g.fillStyle=gr;g.beginPath();g.arc(fx+Math.cos(pa)*7,fy+Math.sin(pa)*7,8,0,7);g.fill()}g.fillStyle='#FFF4C8';g.beginPath();g.arc(fx,fy,2.4,0,7);g.fill()}
 const pot=g.createLinearGradient(-90,80,90,80);pot.addColorStop(0,'#E8E0D0');pot.addColorStop(.5,'#FFFFFF');pot.addColorStop(1,'#D8CDB8');g.fillStyle=pot;g.beginPath();g.moveTo(-100,70);g.lineTo(100,70);g.lineTo(80,150);g.lineTo(-80,150);g.closePath();g.fill();g.fillStyle=foil(g,-100,66,100,78);g.fillRect(-104,64,208,12);g.restore()}
function railPost(x,y,h){const pg=g.createLinearGradient(x-7,0,x+7,0);pg.addColorStop(0,'#8A5E1E');pg.addColorStop(.5,'#F6DC92');pg.addColorStop(1,'#9A6A24');g.fillStyle=pg;g.fillRect(x-7,y-h,14,h);const pr=g.createRadialGradient(x-5,y-h-6,2,x,y-h,15);pr.addColorStop(0,'#FFFFFF');pr.addColorStop(1,'#D8D4CC');g.fillStyle=pr;g.beginPath();g.arc(x,y-h-4,14,0,7);g.fill()}
function brandBg(){const sk=g.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#0F1F55');sk.addColorStop(.55,'#1E3F95');sk.addColorStop(.62,'#2B6CC4');sk.addColorStop(1,'#1A57A8');g.fillStyle=sk;g.fillRect(0,0,W,H);
 for(let k=0;k<140;k++){const x=R()*W,y=R()*H*.55,r=R()*1.8+.4;g.fillStyle=`rgba(255,250,230,${.35+R()*.6})`;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 g.fillStyle='rgba(255,255,255,.18)';for(let k=0;k<26;k++){const y=H*.62+R()*H*.3;g.fillRect(R()*W,y,40+R()*120,2)}
 // pastel path with gold rail
 const st=['#F6C6D6','#D9C8F0','#C8EEDC','#FFF0C0','#F6C6D6','#D9C8F0'];g.save();g.translate(W/2,H+120);for(let i=0;i<st.length;i++){g.fillStyle=st[i];g.beginPath();g.ellipse(0,0,760-i*0,420-i*0,0,Math.PI+i*Math.PI/6,Math.PI+(i+1)*Math.PI/6);g.lineTo(0,0);g.fill()}g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(0,0,520,260,0,Math.PI,0);g.fill();g.restore();
 g.strokeStyle=foil(g,0,H-320,W,H-300);g.lineWidth=7;g.beginPath();g.ellipse(W/2,H+120,780,445,0,Math.PI*1.04,Math.PI*1.96);g.stroke();for(let k=0;k<=12;k++){const a=Math.PI*1.04+k*(Math.PI*.92/12);const x=W/2+Math.cos(a)*780,y=H+120+Math.sin(a)*445;railPost(x,y+30,44)}
 cloudShape(-40,H*.45,1.1);cloudShape(W-150,H*.5,1);cloudShape(W*.3,90,.6);cloudShape(W*.8,60,.5);
 hydrangea(110,H-150,1.05,0);hydrangea(W-110,H-150,1.05,1)}
function brandFooter(){const y=H-58;const w=470;const x=W/2-w/2+40;shadowed(()=>{rr(x,y-36,w,72,36);g.fillStyle='#1A2750';g.fill()},14,6,.45);g.strokeStyle=foil(g,x,y-36,x+w,y+36);g.lineWidth=4;rr(x,y-36,w,72,36);g.stroke();
 const lx=x-6,ly=y;shadowed(()=>{g.beginPath();g.arc(lx,ly,50,0,7);g.fillStyle='#FFFFFF';g.fill()},10,4,.4);g.strokeStyle=foil(g,lx-50,ly-50,lx+50,ly+50);g.lineWidth=7;g.beginPath();g.arc(lx,ly,47,0,7);g.stroke();foilLogo(lx-30,ly-37,60,1);
 foilText('Wei & Yang',x+64,y+2,'900 32px '+SERIF,'left',1);T('yeswedo.weiandyang.com',x+66,y+26,'600 17px '+SANS,'#C9D4EA')}
let today='',NM='小明',GZ='丁未',NW={};
const D={plaque(){contain(IM.plaque,-110,40,W+220,W+220)},
_arch(ax,ay,aw,ah){const ar=aw/2;g.beginPath();g.moveTo(ax,ay+ah);g.lineTo(ax,ay+ar);g.arc(ax+ar,ay+ar,ar,Math.PI,0);g.lineTo(ax+aw,ay+ah);g.closePath()},
_scene(ax,ay,aw,ah,clear){const ar=aw/2;g.save();D._arch(ax,ay,aw,ah);if(!clear){const sk=g.createLinearGradient(0,ay,0,ay+ah);sk.addColorStop(0,'#6FB6EC');sk.addColorStop(.6,'#CFE9FA');sk.addColorStop(.6,'#2B86D0');sk.addColorStop(1,'#5BB0E8');g.fillStyle=sk;g.fill()}g.clip();
 if(!clear)[[ax+40,ay+110,.32],[ax+190,ay+80,.28]].forEach(([x,y,s2])=>{g.save();g.translate(x,y);g.scale(s2,s2);g.fillStyle='#FFF';[[0,0,60],[55,-25,70],[120,-5,58],[-50,15,42]].forEach(([a,b,r2])=>{g.beginPath();g.arc(a,b,r2,0,7);g.fill()});g.restore()});
 ['#F6C6D6','#D9C8F0','#C8EEDC','#FFF0C0'].forEach((c,k)=>{g.fillStyle=c;g.beginPath();g.ellipse(ax+ar,ay+ah+40,190,110,0,Math.PI+k*Math.PI/4,Math.PI+(k+1)*Math.PI/4);g.lineTo(ax+ar,ay+ah+40);g.fill()});g.restore()},
_info(fx,top,right,opt={}){const lx=fx+40,ly=top+52;const pw2=440;shadowed(()=>{rr(lx,ly-42,pw2,84,42);g.fillStyle=NAVY;g.fill()},14,6,.4);g.strokeStyle=foil(g,lx,ly-42,lx+pw2,ly+42);g.lineWidth=4;rr(lx,ly-42,pw2,84,42);g.stroke();foilText('德威陽島　島民證',lx+80,ly+10,'900 40px '+SERIF,'left',1.2);T('WEI & YANG ISLAND RESIDENT CARD',lx+82,ly+32,'700 13px '+SERIF,'#C9D4EA');
 shadowed(()=>{g.beginPath();g.arc(lx+6,ly,56,0,7);g.fillStyle='#FFF';g.fill()},12,4,.35);g.strokeStyle=foil(g,lx-50,ly-56,lx+62,ly+56);g.lineWidth=9;g.beginPath();g.arc(lx+6,ly,52,0,7);g.stroke();foilLogo(lx-28,ly-42,68,1.2);
 const y0=top+162,lab=opt.lab||'#B07A2A',val=opt.val||NAVY;T('島民姓名',fx,y0,'700 18px '+SANS,lab);T('小明',fx,y0+56,'900 58px '+SERIF,val);T('入島日期',fx+290,y0,'700 18px '+SANS,lab);T('2026.11.26',fx+290,y0+48,'900 34px '+SERIF,val);
 g.strokeStyle='rgba(201,150,60,.6)';g.lineWidth=1.5;g.setLineDash([4,5]);g.beginPath();g.moveTo(fx,y0+78);g.lineTo(right,y0+78);g.stroke();g.setLineDash([]);
 T('稱號',fx,y0+118,'700 18px '+SANS,lab);g.font='900 30px '+SERIF;const tw=g.measureText('六島走透透').width+52;shadowed(()=>{rr(fx,y0+130,tw,52,26);g.fillStyle='#2E9B5A';g.fill()},6,2,.3);g.strokeStyle=foil(g,fx,y0+130,fx+tw,y0+182);g.lineWidth=2.5;rr(fx,y0+130,tw,52,26);g.stroke();foilText('六島走透透',fx+26,y0+167,'900 30px '+SERIF,'left',1);
 T('去過的島',fx,y0+226,'700 18px '+SANS,lab);for(let k=0;k<6;k++)D._badge(fx+30+k*70,y0+272,30,k,false);
 inkStamp(right-80,y0+144,62,[['有法度',.32,.12]],'#C8282E',-.22,'德威陽島島務所');T('德威陽島島務所　發',right,y0+330,'700 16px '+SANS,lab,'right')},
_crystal(pop){seed=12;const snap=document.createElement('canvas');snap.width=W;snap.height=H;snap.getContext('2d').drawImage(C,0,0);const cw=940,ch=600;g.save();g.translate(W/2,pop?720:650);g.transform(1,-.05,.04,1,0,0);g.translate(-cw/2,-ch/2);
 shadowed(()=>{rr(0,0,cw,ch,46);g.fillStyle='rgba(255,255,255,.01)';g.fill()},60,34,.35);
 g.save();rr(0,0,cw,ch,46);g.clip();g.setTransform(1,0,0,1,0,0);g.filter='blur(14px)';g.drawImage(snap,0,0);g.filter='none';g.restore();
 g.save();rr(0,0,cw,ch,46);g.clip();const fr=g.createLinearGradient(0,0,cw,ch);fr.addColorStop(0,'rgba(255,255,255,.9)');fr.addColorStop(.5,'rgba(245,250,255,.84)');fr.addColorStop(1,'rgba(255,255,255,.92)');g.fillStyle=fr;g.fillRect(0,0,cw,ch);
 const pe=g.createConicGradient(.5,cw*.7,ch*.4);['#FFD6EC','#CFF3FF','#E8FFD2','#FFF3C4','#E2D4FF','#FFD6EC'].forEach((c,i)=>pe.addColorStop(i/5,c));g.globalAlpha=.2;g.fillStyle=pe;g.fillRect(0,0,cw,ch);g.globalAlpha=1;g.restore();
 // crystal bevel: clear rim showing scene
 g.save();g.beginPath();g.roundRect(0,0,cw,ch,46);g.roundRect(26,26,cw-52,ch-52,30);g.clip('evenodd');g.setTransform(1,0,0,1,0,0);g.drawImage(snap,0,0);g.restore();
 g.save();g.beginPath();g.roundRect(0,0,cw,ch,46);g.roundRect(26,26,cw-52,ch-52,30);g.clip('evenodd');const bv=g.createLinearGradient(0,0,cw,ch);bv.addColorStop(0,'rgba(255,255,255,.55)');bv.addColorStop(.3,'rgba(200,230,255,.15)');bv.addColorStop(.55,'rgba(255,255,255,.5)');bv.addColorStop(1,'rgba(160,200,240,.2)');g.fillStyle=bv;g.fillRect(0,0,cw,ch);g.restore();
 g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=2.5;rr(1,1,cw-2,ch-2,45);g.stroke();g.strokeStyle=foil(g,0,0,cw,ch);g.lineWidth=3;rr(26,26,cw-52,ch-52,30);g.stroke();g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1;rr(30,30,cw-60,ch-60,27);g.stroke();
 // clear arch window with scene
 const ax=60,ay=60,aw=250,ah=430;g.save();D._arch(ax,ay,aw,ah);g.clip();g.setTransform(1,0,0,1,0,0);g.drawImage(snap,0,0);g.restore();g.save();D._arch(ax,ay,aw,ah);g.clip();g.fillStyle='rgba(180,220,255,.12)';g.fillRect(ax,ay,aw,ah);g.restore();D._scene(ax,ay,aw,ah,true);
 if(!pop){g.save();D._arch(ax,ay,aw,ah);g.clip();contain(IM.p_boy,ax-20,ay+110,aw+40,ah-100);g.restore()}
 g.strokeStyle=foil(g,ax,ay,ax+aw,ay+ah);g.lineWidth=7;D._arch(ax,ay,aw,ah);g.stroke();
 D._info(350,40,cw-60);
 // gloss
 g.save();rr(0,0,cw,ch,46);g.clip();const gl=g.createLinearGradient(0,0,cw,ch*.6);gl.addColorStop(.26,'rgba(255,255,255,0)');gl.addColorStop(.34,'rgba(255,255,255,.55)');gl.addColorStop(.38,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(0,0,cw,ch);g.restore();
 if(pop){const cx0=ax-110,cy0=ay+20,cw0=aw+220,ch0=ah+200;g.save();D._arch(ax,ay,aw,ah);g.clip();contain(IM.p_boy,cx0,cy0,cw0,ch0);g.restore();g.save();g.beginPath();g.rect(-300,ay+ah*.62,cw+600,900);g.clip();shadowed(()=>contain(IM.p_boy,cx0,cy0,cw0,ch0),22,14,.4);g.restore();g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(ax+aw/2,cy0+ch0-40,110,16,0,0,7);g.fill()}
 g.restore()},
crystal(){D._crystal(false)},
popout(){seed=13;const cw=940,ch=600;g.save();g.translate(W/2,600);g.transform(1,-.05,.04,1,0,0);g.translate(-cw/2,-ch/2);
 for(let k=10;k>0;k-=2){rr(k*.5,k,cw,ch,44);g.fillStyle=k>6?'#B8A27A':'#E8DCC2';g.fill()}shadowed(()=>{rr(0,0,cw,ch,44);g.fillStyle='#FFF';g.fill()},70,40,.45);
 g.save();rr(0,0,cw,ch,44);g.clip();const mb=g.createLinearGradient(0,0,cw,ch);mb.addColorStop(0,'#FFFFFF');mb.addColorStop(.5,'#F6F3EE');mb.addColorStop(1,'#FFFDF8');g.fillStyle=mb;g.fillRect(0,0,cw,ch);const pe=g.createConicGradient(.5,cw*.7,ch*.4);['#FFD6EC','#CFF3FF','#E8FFD2','#FFF3C4','#E2D4FF','#FFD6EC'].forEach((c,i)=>pe.addColorStop(i/5,c));g.globalAlpha=.16;g.fillStyle=pe;g.fillRect(0,0,cw,ch);g.globalAlpha=1;g.restore();
 g.strokeStyle=foil(g,0,0,cw,ch);g.lineWidth=6;rr(3,3,cw-6,ch-6,42);g.stroke();g.lineWidth=1.5;rr(18,18,cw-36,ch-36,30);g.stroke();
 const ax=50,ay=60,aw=260,ah=430;D._scene(ax,ay,aw,ah,false);g.strokeStyle=foil(g,ax,ay,ax+aw,ay+ah);g.lineWidth=8;D._arch(ax,ay,aw,ah);g.stroke();
 D._info(350,40,cw-50);
 g.save();rr(0,0,cw,ch,44);g.clip();const gl=g.createLinearGradient(0,0,cw,ch*.6);gl.addColorStop(.28,'rgba(255,255,255,0)');gl.addColorStop(.36,'rgba(255,255,255,.45)');gl.addColorStop(.42,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(0,0,cw,ch);g.restore();
 // character stepping out: inside part clipped to arch upper, then lower part over frame
 const cx0=ax-110,cy0=ay+20,cw0=aw+220,ch0=ah+200;g.save();D._arch(ax,ay,aw,ah);g.clip();contain(IM.p_boy,cx0,cy0,cw0,ch0);g.restore();
 g.save();g.beginPath();g.rect(-300,ay+ah*.62,cw+600,900);g.clip();shadowed(()=>contain(IM.p_boy,cx0,cy0,cw0,ch0),22,14,.4);g.restore();
 g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(ax+aw/2,cy0+ch0-40,110,16,0,0,7);g.fill();
 g.restore()},
castle(){seed=14;const cw=940,ch=700,top=150;g.save();g.translate(W/2,650);g.transform(1,-.04,.03,1,0,0);g.translate(-cw/2,-ch/2);
 const path=(ins)=>{const L=ins,Rr=cw-ins,B=ch-ins;g.beginPath();g.moveTo(L+30,B);g.quadraticCurveTo(L,B,L,B-30);g.lineTo(L,top+30);g.quadraticCurveTo(L,top,L+30,top);g.lineTo(150,top);g.lineTo(150,top-40+ins*.5);g.arc(210,top-40+ins*.5,60-ins,Math.PI,0);g.lineTo(270,top);g.lineTo(330,top);g.lineTo(330,top-50+ins*.5);g.lineTo(cw/2-130,top-50+ins*.5);g.arc(cw/2,top-50+ins*.5,130-ins,Math.PI,0);g.lineTo(cw-330,top-50+ins*.5);g.lineTo(cw-330,top);g.lineTo(cw-270,top);g.lineTo(cw-270,top-40+ins*.5);g.arc(cw-210,top-40+ins*.5,60-ins,Math.PI,0);g.lineTo(cw-150,top);g.lineTo(Rr-30,top);g.quadraticCurveTo(Rr,top,Rr,top+30);g.lineTo(Rr,B-30);g.quadraticCurveTo(Rr,B,Rr-30,B);g.closePath()};
 for(let k=10;k>0;k-=2){g.save();g.translate(k*.5,k);path(0);g.fillStyle=k>6?'#B8A27A':'#E8DCC2';g.fill();g.restore()}
 shadowed(()=>{path(0);g.fillStyle=foil(g,0,0,cw,ch);g.fill()},60,34,.45);path(8);const mb=g.createLinearGradient(0,0,cw,ch);mb.addColorStop(0,'#FFFFFF');mb.addColorStop(.5,'#F6F3EE');mb.addColorStop(1,'#FFFDF8');g.fillStyle=mb;g.fill();
 g.save();path(8);g.clip();const pe=g.createConicGradient(.5,cw*.7,ch*.5);['#FFD6EC','#CFF3FF','#E8FFD2','#FFF3C4','#E2D4FF','#FFD6EC'].forEach((c,i)=>pe.addColorStop(i/5,c));g.globalAlpha=.14;g.fillStyle=pe;g.fillRect(0,0,cw,ch);g.globalAlpha=1;
 // dome tiles in island colors
 const dome=(cx,cy,r,c)=>{const dg=g.createRadialGradient(cx-r*.3,cy-r*.5,4,cx,cy,r);dg.addColorStop(0,'#FFFFFF');dg.addColorStop(.3,c);dg.addColorStop(1,c);g.fillStyle=dg;g.beginPath();g.arc(cx,cy,r,Math.PI,0);g.fill();g.strokeStyle=foil(g,cx-r,cy-r,cx+r,cy);g.lineWidth=2;for(let k=-2;k<=2;k++){g.beginPath();g.ellipse(cx,cy,Math.abs(k)*r/3+.1,r,0,Math.PI,0);if(k)g.stroke()}};
 dome(210,top-36,52,'#2E9B5A');dome(cw-210,top-36,52,'#2E9B5A');dome(cw/2,top-46,122,'#2E9B5A');
 g.fillStyle=foil(g,0,top-10,cw,top);g.fillRect(8,top-4,cw-16,6);g.restore();
 g.strokeStyle=foil(g,0,0,cw,ch);g.lineWidth=1.5;g.save();g.translate(0,0);rr(22,top+16,cw-44,ch-top-38,24);g.stroke();g.restore();
 // flag
 g.strokeStyle=foil(g,cw/2,top-260,cw/2+4,top-170);g.lineWidth=5;g.beginPath();g.moveTo(cw/2,top-170);g.lineTo(cw/2,top-262);g.stroke();g.fillStyle='#2E9B5A';g.beginPath();g.moveTo(cw/2+2,top-262);g.quadraticCurveTo(cw/2+50,top-252,cw/2+96,top-262);g.lineTo(cw/2+96,top-212);g.quadraticCurveTo(cw/2+50,top-202,cw/2+2,top-212);g.closePath();g.fill();g.drawImage(tint('#F6DC92'),cw/2+34,top-256,32,32*MASK.height/MASK.width);
 foilLogo(cw/2-48,top-150,96,1.5);
 const ax=50,ay=top+40,aw=250,ah=ch-top-90;D._scene(ax,ay,aw,ah,false);g.save();D._arch(ax,ay,aw,ah);g.clip();contain(IM.p_boy,ax-20,ay+90,aw+40,ah-80);g.restore();g.strokeStyle=foil(g,ax,ay,ax+aw,ay+ah);g.lineWidth=7;D._arch(ax,ay,aw,ah);g.stroke();
 D._info(340,top+10,cw-50);
 g.restore()},
crystalPop(){D._crystal(true)},

idE(){seed=6;const cw=940,ch=592;g.save();g.translate(W/2,700);g.transform(1,-.06,.05,1,0,0);g.translate(-cw/2,-ch/2);
 // thickness edge
 for(let k=10;k>0;k-=2){rr(k*.5,k,cw,ch,44);g.fillStyle=k>6?'#B8A27A':'#E8DCC2';g.fill()}
 shadowed(()=>{rr(0,0,cw,ch,44);g.fillStyle='#FFF';g.fill()},70,40,.45);
 g.save();rr(0,0,cw,ch,44);g.clip();const mb=g.createLinearGradient(0,0,cw,ch);mb.addColorStop(0,'#FFFFFF');mb.addColorStop(.5,'#F6F3EE');mb.addColorStop(1,'#FFFDF8');g.fillStyle=mb;g.fillRect(0,0,cw,ch);
 g.filter='blur(1.2px)';for(let k=0;k<8;k++){let x=R()*cw-100,y=R()*ch;g.strokeStyle=k%3?'rgba(150,145,160,.12)':'rgba(201,160,90,.2)';g.lineWidth=1+R()*2;g.beginPath();g.moveTo(x,y);for(let q=0;q<7;q++){x+=60+R()*90;y+=(R()-.45)*80;g.lineTo(x,y)}g.stroke()}g.filter='none';
 const pe=g.createConicGradient(.5,cw*.7,ch*.4);['#FFD6EC','#CFF3FF','#E8FFD2','#FFF3C4','#E2D4FF','#FFD6EC'].forEach((c,i)=>pe.addColorStop(i/5,c));g.globalAlpha=.16;g.fillStyle=pe;g.fillRect(0,0,cw,ch);g.globalAlpha=.05;for(let a=0;a<10;a++)for(let b=0;b<6;b++)g.drawImage(tint('#B07A2A'),330+a*70+(b%2)*35,170+b*80,26,26*MASK.height/MASK.width);g.globalAlpha=1;
 // holo foil strip right edge
 const hx=cw-74;const hg=g.createLinearGradient(hx,0,hx+40,ch);['#FFD6EC','#CFF3FF','#FFF3C4','#E2D4FF','#CFF3FF','#FFD6EC'].forEach((c,i)=>hg.addColorStop(i/5,c));g.fillStyle=hg;g.fillRect(hx,0,40,ch);for(let k=0;k<8;k++){g.globalAlpha=.25;g.drawImage(tint('#6A5A8A'),hx+6,20+k*72,28,28*MASK.height/MASK.width)}g.globalAlpha=1;
 g.restore();g.strokeStyle=foil(g,0,0,cw,ch);g.lineWidth=6;rr(3,3,cw-6,ch-6,42);g.stroke();g.lineWidth=1.5;rr(18,18,cw-110,ch-36,30);g.stroke();
 // arched portrait window
 const ax=44,ay=44,aw=250,ah=420,ar=aw/2;g.save();g.beginPath();g.moveTo(ax,ay+ah);g.lineTo(ax,ay+ar);g.arc(ax+ar,ay+ar,ar,Math.PI,0);g.lineTo(ax+aw,ay+ah);g.closePath();const sk=g.createLinearGradient(0,ay,0,ay+ah);sk.addColorStop(0,'#6FB6EC');sk.addColorStop(.6,'#CFE9FA');sk.addColorStop(.6,'#2B86D0');sk.addColorStop(1,'#5BB0E8');g.fillStyle=sk;g.fill();g.clip();
 [[ax+40,ay+110,.32],[ax+190,ay+80,.28]].forEach(([x,y,s2])=>{g.save();g.translate(x,y);g.scale(s2,s2);g.fillStyle='#FFF';[[0,0,60],[55,-25,70],[120,-5,58],[-50,15,42]].forEach(([a,b,r2])=>{g.beginPath();g.arc(a,b,r2,0,7);g.fill()});g.restore()});
 ['#F6C6D6','#D9C8F0','#C8EEDC','#FFF0C0'].forEach((c,k)=>{g.fillStyle=c;g.beginPath();g.ellipse(ax+ar,ay+ah+40,190,110,0,Math.PI+k*Math.PI/4,Math.PI+(k+1)*Math.PI/4);g.lineTo(ax+ar,ay+ah+40);g.fill()});
 contain(IM.p_boy,ax-20,ay+100,aw+40,ah-90);g.restore();g.strokeStyle=foil(g,ax,ay,ax+aw,ay+ah);g.lineWidth=7;g.beginPath();g.moveTo(ax,ay+ah);g.lineTo(ax,ay+ar);g.arc(ax+ar,ay+ar,ar,Math.PI,0);g.lineTo(ax+aw,ay+ah);g.closePath();g.stroke();
 T('WY-000127',ax+ar,ay+ah+52,'700 22px WYRound,"Noto Sans Mono CJK TC",monospace',NAVY,'center');
 // game-UI header: logo disc + navy pill
 const lx=376,ly=96;const pw2=440;shadowed(()=>{rr(lx,ly-42,pw2,84,42);g.fillStyle=NAVY;g.fill()},14,6,.4);g.strokeStyle=foil(g,lx,ly-42,lx+pw2,ly+42);g.lineWidth=4;rr(lx,ly-42,pw2,84,42);g.stroke();foilText('德威陽島　島民證',lx+80,ly+10,'900 40px '+SERIF,'left',1.2);T('WEI & YANG ISLAND RESIDENT CARD',lx+82,ly+32,'700 13px '+SERIF,'#C9D4EA');
 shadowed(()=>{g.beginPath();g.arc(lx+6,ly,56,0,7);g.fillStyle='#FFF';g.fill()},12,4,.35);g.strokeStyle=foil(g,lx-50,ly-56,lx+62,ly+56);g.lineWidth=9;g.beginPath();g.arc(lx+6,ly,52,0,7);g.stroke();foilLogo(lx-28,ly-42,68,1.2);
 // fields
 const fx=336;T('島民姓名',fx,206,'700 18px '+SANS,'#B07A2A');T('小明',fx,262,'900 58px '+SERIF,NAVY);T('入島日期',fx+290,206,'700 18px '+SANS,'#B07A2A');T('2026.11.26',fx+290,254,'900 34px '+SERIF,NAVY);
 g.strokeStyle='rgba(201,150,60,.55)';g.lineWidth=1.5;g.setLineDash([4,5]);g.beginPath();g.moveTo(fx,284);g.lineTo(cw-110,284);g.stroke();g.setLineDash([]);
 T('稱號',fx,324,'700 18px '+SANS,'#B07A2A');g.font='900 30px '+SERIF;const tw=g.measureText('六島走透透').width+52;shadowed(()=>{rr(fx,336,tw,52,26);g.fillStyle='#2E9B5A';g.fill()},6,2,.3);g.strokeStyle=foil(g,fx,336,fx+tw,388);g.lineWidth=2.5;rr(fx,336,tw,52,26);g.stroke();foilText('六島走透透',fx+26,373,'900 30px '+SERIF,'left',1);
 T('去過的島',fx,432,'700 18px '+SANS,'#B07A2A');for(let k=0;k<6;k++)D._badge(fx+30+k*70,478,30,k,false);
 inkStamp(cw-190,350,62,[['有法度',.32,.12]],'#C8282E',-.22,'德威陽島島務所');T('德威陽島島務所　發',cw-110,ch-40,'700 16px '+SANS,'#8A6A2A','right');
 // gloss streak
 g.save();rr(0,0,cw,ch,44);g.clip();const gl=g.createLinearGradient(0,0,cw,ch*.6);gl.addColorStop(.28,'rgba(255,255,255,0)');gl.addColorStop(.36,'rgba(255,255,255,.45)');gl.addColorStop(.42,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(0,0,cw,ch);g.restore();
 g.restore()},

idD(){seed=4;const cw=640,ch=1010;D._env(250,1060,-.1);g.save();g.translate(W/2,600);g.rotate(-.025);g.translate(-cw/2,-ch/2);
 const shape=(ins)=>{const r=cw/2-ins;g.beginPath();g.moveTo(ins,ch-ins-26);g.lineTo(ins,r+ins);g.arc(cw/2,r+ins,r,Math.PI,0);g.lineTo(cw-ins,ch-ins-26);g.quadraticCurveTo(cw-ins,ch-ins,cw-ins-26,ch-ins);g.lineTo(ins+26,ch-ins);g.quadraticCurveTo(ins,ch-ins,ins,ch-ins-26);g.closePath()};
 shadowed(()=>{shape(0);g.fillStyle=foil(g,0,0,cw,ch);g.fill()},60,28,.5);
 shape(9);const mb=g.createLinearGradient(0,0,cw,ch);mb.addColorStop(0,'#FFFFFF');mb.addColorStop(.5,'#F7F4EE');mb.addColorStop(1,'#FFFDF8');g.fillStyle=mb;g.fill();
 g.save();shape(9);g.clip();g.filter='blur(1.2px)';for(let k=0;k<9;k++){let x=R()*cw-100,y=R()*ch;g.strokeStyle=k%3?'rgba(150,145,160,.13)':'rgba(201,160,90,.2)';g.lineWidth=1+R()*2;g.beginPath();g.moveTo(x,y);for(let q=0;q<7;q++){x+=50+R()*80;y+=(R()-.45)*90;g.lineTo(x,y)}g.stroke()}g.filter='none';
 g.globalAlpha=.05;for(let a=0;a<7;a++)for(let b=0;b<9;b++){g.drawImage(tint('#B07A2A'),a*100+(b%2)*50-10,b*104+460,30,30*MASK.height/MASK.width)}g.globalAlpha=1;g.restore();
 g.strokeStyle=foil(g,0,0,cw,ch);g.lineWidth=2;shape(24);g.stroke();
 // arched window with daylight sky + island
 const wi=46,wr=cw/2-wi,wy=440;g.save();g.beginPath();g.moveTo(wi,wy);g.lineTo(wi,wr+wi);g.arc(cw/2,wr+wi,wr,Math.PI,0);g.lineTo(cw-wi,wy);g.closePath();const sk=g.createLinearGradient(0,wi,0,wy);sk.addColorStop(0,'#6FB6EC');sk.addColorStop(.62,'#CFE9FA');sk.addColorStop(.62,'#2B86D0');sk.addColorStop(1,'#5BB0E8');g.fillStyle=sk;g.fill();g.clip();
 [[120,150,.5],[430,120,.42],[520,230,.36]].forEach(([x,y,s2])=>{g.save();g.translate(x,y);g.scale(s2,s2);g.fillStyle='#FFFFFF';[[0,0,60],[55,-25,70],[120,-5,58],[-50,15,42]].forEach(([a,b,r2])=>{g.beginPath();g.arc(a,b,r2,0,7);g.fill()});g.restore()});
 g.fillStyle='rgba(255,255,255,.35)';for(let k=0;k<14;k++)g.fillRect(wi+R()*(cw-2*wi),wy-100+R()*90,30+R()*60,2);
 const st=['#F6C6D6','#D9C8F0','#C8EEDC','#FFF0C0'];st.forEach((c,k)=>{g.fillStyle=c;g.beginPath();g.ellipse(cw/2,wy+60,330-k*0,150,0,Math.PI+k*Math.PI/4,Math.PI+(k+1)*Math.PI/4);g.lineTo(cw/2,wy+60);g.fill()});
 contain(IM.p_boy,cw/2-180,120,360,330);g.restore();
 g.strokeStyle=foil(g,wi,wi,cw-wi,wy);g.lineWidth=8;g.beginPath();g.moveTo(wi,wy);g.lineTo(wi,wr+wi);g.arc(cw/2,wr+wi,wr,Math.PI,0);g.lineTo(cw-wi,wy);g.stroke();
 // keystone logo disc
 const lx=cw/2,ly=40;shadowed(()=>{g.beginPath();g.arc(lx,ly,56,0,7);g.fillStyle='#FFFFFF';g.fill()},14,5,.4);g.strokeStyle=foil(g,lx-56,ly-56,lx+56,ly+56);g.lineWidth=9;g.beginPath();g.arc(lx,ly,52,0,7);g.stroke();foilLogo(lx-34,ly-42,68,1.2);
 // navy pill title (game UI style)
 const py=wy+12,pw2=500,ph2=92,px2=cw/2-pw2/2;shadowed(()=>{rr(px2,py,pw2,ph2,46);g.fillStyle=NAVY;g.fill()},16,6,.45);g.strokeStyle=foil(g,px2,py,px2+pw2,py+ph2);g.lineWidth=5;rr(px2,py,pw2,ph2,46);g.stroke();foilText('德威陽島　島民證',cw/2,py+54,'900 42px '+SERIF,'center',1.2);T('WEI & YANG ISLAND RESIDENT',cw/2,py+80,'700 15px '+SERIF,'#C9D4EA','center');
 // fields
 const fy=py+ph2+56;T('島民姓名',70,fy,'700 18px '+SANS,'#B07A2A');T('小明',70,fy+50,'900 52px '+SERIF,NAVY);
 T('島民編號',340,fy,'700 18px '+SANS,'#B07A2A');T('WY-000127',340,fy+40,'900 30px '+SERIF,NAVY);
 g.strokeStyle='rgba(201,150,60,.5)';g.lineWidth=1.5;g.setLineDash([4,5]);g.beginPath();g.moveTo(70,fy+72);g.lineTo(cw-70,fy+72);g.stroke();g.setLineDash([]);
 const f2=fy+112;T('入島日期',70,f2,'700 18px '+SANS,'#B07A2A');T('2026.11.26',70,f2+38,'900 30px '+SERIF,NAVY);
 T('稱號',340,f2,'700 18px '+SANS,'#B07A2A');g.font='900 28px '+SERIF;const tw=g.measureText('六島走透透').width+48;shadowed(()=>{rr(340,f2+8,tw,48,24);g.fillStyle='#2E9B5A';g.fill()},6,2,.3);g.strokeStyle=foil(g,340,f2+8,340+tw,f2+56);g.lineWidth=2.5;rr(340,f2+8,tw,48,24);g.stroke();foilText('六島走透透',364,f2+42,'900 28px '+SERIF,'left',1);
 // island logo badges
 const by=f2+106;for(let k=0;k<6;k++)D._badge(cw/2-200+k*80,by,32,k,false);
 inkStamp(cw-120,ch-108,60,[['有法度',.32,.12]],'#C8282E',-.2,'德威陽島島務所');
 holo(110,ch-100,44);T('德威陽島島務所　發',cw/2,ch-62,'700 17px '+SANS,'#8A6A2A','center');
 g.restore()},

idC(){seed=5;const cw=920,ch=580;g.save();g.translate(W/2,560);g.rotate(-.05);g.translate(-cw/2,-ch/2);
 shadowed(()=>{rr(0,0,cw,ch,40);g.fillStyle='#0E1530';g.fill()},70,34,.55);g.save();rr(0,0,cw,ch,40);g.clip();const bg=g.createLinearGradient(0,0,cw,ch);bg.addColorStop(0,'#0B1028');bg.addColorStop(.5,'#1C2A5C');bg.addColorStop(1,'#0E1634');g.fillStyle=bg;g.fillRect(0,0,cw,ch);
 g.strokeStyle='rgba(255,255,255,.035)';g.lineWidth=1;for(let y=0;y<ch;y+=3){g.beginPath();g.moveTo(0,y);g.lineTo(cw,y+(R()-.5)*2);g.stroke()}
 g.globalAlpha=.06;g.drawImage(tint('#F2D488'),cw-470,30,520,520*MASK.height/MASK.width);g.globalAlpha=1;
 const sh=g.createLinearGradient(0,0,cw,ch);sh.addColorStop(.25,'rgba(255,255,255,0)');sh.addColorStop(.4,'rgba(255,255,255,.10)');sh.addColorStop(.5,'rgba(255,255,255,0)');g.fillStyle=sh;g.fillRect(0,0,cw,ch);
 foilLogo(44,36,78,1.5);foilText('德威陽島',140,86,'900 50px '+SERIF,'left',1.5);T('R E S I D E N T　C A R D',142,118,'700 18px '+SERIF,'#C9B27A');
 T('ISLAND RESIDENT',cw-48,80,'700 18px '+SERIF,'#C9B27A','right');T('有法度',cw-48,112,'900 26px '+SERIF,'#E9D9A8','right');
 // portrait medallion
 const mx=cw-190,my=318,mr=128;shadowed(()=>{g.beginPath();g.arc(mx,my,mr+10,0,7);g.fillStyle=foil(g,mx-mr,my-mr,mx+mr,my+mr);g.fill()},20,8,.5);g.save();g.beginPath();g.arc(mx,my,mr,0,7);const pg=g.createLinearGradient(0,my-mr,0,my+mr);pg.addColorStop(0,'#2E4F86');pg.addColorStop(1,'#16305C');g.fillStyle=pg;g.fill();g.clip();for(let k=0;k<30;k++){g.fillStyle=`rgba(255,236,180,${.3+R()*.6})`;g.beginPath();g.arc(mx-mr+R()*mr*2,my-mr+R()*mr,R()*1.6+.5,0,7);g.fill()}contain(IM.p_boy,mx-mr,my-mr+20,mr*2,mr*2);g.restore();g.strokeStyle='rgba(255,245,210,.8)';g.lineWidth=2;g.beginPath();g.arc(mx,my,mr+4,0,7);g.stroke();
 // emboss number + name
 const embS=(t,x,y,font)=>{g.font=font;g.textAlign='left';g.fillStyle='rgba(0,0,0,.6)';g.fillText(t,x+2,y+3);g.fillStyle='rgba(255,255,255,.35)';g.fillText(t,x-1,y-1);g.fillStyle=foil(g,x,y-40,x+400,y);g.fillText(t,x,y)};
 embS('WY  0000  0127',48,236,'700 46px WYRound,"Noto Sans Mono CJK TC",monospace');
 T('島民姓名',50,300,'700 18px '+SANS,'#9AA8C8');embS('小　明',48,352,'900 50px '+SERIF);
 T('入島',330,300,'700 18px '+SANS,'#9AA8C8');embS('11 / 26',330,346,'700 36px WYRound,"Noto Sans Mono CJK TC",monospace');
 const tx=48,ty=418;g.font='900 30px '+SERIF;const tw=g.measureText('六島走透透').width+52;rr(tx,ty-38,tw,52,26);g.strokeStyle=foil(g,tx,ty-38,tx+tw,ty+14);g.lineWidth=2.5;g.stroke();foilText('六島走透透',tx+26,ty-1,'900 30px '+SERIF,'left',1);
 for(let k=0;k<6;k++)D._badge(70+k*64,ch-74,27,k,false);
 holo(cw-74,ch-70,40);
 g.restore();g.strokeStyle=foil(g,0,0,cw,ch);g.lineWidth=4;rr(2,2,cw-4,ch-4,38);g.stroke();g.lineWidth=1;g.strokeStyle='rgba(233,217,168,.35)';rr(14,14,cw-28,ch-28,30);g.stroke();g.restore()},
passport(){seed=8;const pw=440,ph=620,x0=W/2-pw,y0=250;
 shadowed(()=>{rr(x0-22,y0-18,pw*2+44,ph+36,22);g.fillStyle='#14204A';g.fill()},60,30,.55);g.fillStyle=foil(g,x0-22,y0-18,x0+pw*2,y0);rr(x0-14,y0-10,pw*2+28,ph+20,18);g.lineWidth=2;g.strokeStyle=foil(g,x0,y0,x0+pw*2,y0+ph);g.stroke();
 for(const side of[0,1]){const px=x0+side*pw;g.save();g.beginPath();g.rect(px,y0,pw,ph);g.clip();const pg=g.createLinearGradient(px,0,px+pw,0);if(side===0){pg.addColorStop(0,'#FBF6EA');pg.addColorStop(.9,'#F3EAD6');pg.addColorStop(1,'#D9CBAE')}else{pg.addColorStop(0,'#D9CBAE');pg.addColorStop(.08,'#F3EAD6');pg.addColorStop(1,'#FBF6EA')}g.fillStyle=pg;g.fillRect(px,y0,pw,ph);waves(px,y0,pw,ph,'rgba(46,90,150,.08)',60);g.globalAlpha=.07;g.drawImage(tint('#2A4A86'),px+pw/2-130,y0+ph/2-150,260,260*MASK.height/MASK.width);g.globalAlpha=1;g.restore()}
 // left: bio page
 const lx=x0+30;T('德威陽島 島民護照',lx,y0+56,'900 30px '+SERIF,NAVY);T('WEI & YANG ISLAND PASSPORT',lx,y0+84,'700 15px '+SERIF,'#8A6A2A');g.fillStyle=foil(g,lx,y0+96,lx+380,y0+98);g.fillRect(lx,y0+96,380,2);
 const ph2=y0+120;g.fillStyle='#DCE6F2';g.fillRect(lx,ph2,170,215);contain(IM.p_boy,lx-6,ph2+6,182,215);g.strokeStyle=foil(g,lx,ph2,lx+170,ph2+215);g.lineWidth=3;g.strokeRect(lx,ph2,170,215);
 const F=[['姓名 Name','小明'],['編號 No.','WY-000127'],['入島 Date','2026.11.26'],['稱號 Title','六島走透透']];F.forEach(([a,b],i)=>{T(a,lx+190,ph2+24+i*54,'700 14px '+SANS,'#8A6A2A');T(b,lx+190,ph2+50+i*54,'900 '+(i===0?30:22)+'px '+SERIF,NAVY)});
 inkStamp(lx+300,ph2+250,52,[['入島',.32,-.02],['許可',.32,.32]],'#C8282E',-.25,'德威陽島島務所');
 T('簽名',lx,ph2+300,'700 14px '+SANS,'#8A6A2A');g.save();g.translate(lx+50,ph2+302);g.transform(1,0,-.28,1,0,0);T('小明',0,0,'500 32px '+SERIF,'#1F2E6A');g.restore();
 g.fillStyle='rgba(26,39,80,.55)';g.font='500 15px WYRound,"Noto Sans Mono CJK TC",monospace';g.textAlign='left';g.fillText('P<WYI<<XIAOMING<<<<<<<<<<<<<<<<',lx,y0+ph-56);g.fillText('WY0001276<<YESWEDO<<20261126<<<',lx,y0+ph-32);
 // right: visa stamps
 const rx=x0+pw+24;T('入島紀錄 VISAS',rx+6,y0+56,'900 24px '+SERIF,NAVY);g.fillStyle=foil(g,rx,y0+70,rx+380,y0+72);g.fillRect(rx+6,y0+68,380,2);
 const st=[[rx+100,y0+160,-.2],[rx+290,y0+170,.15],[rx+110,y0+320,.12],[rx+290,y0+330,-.18],[rx+100,y0+480,-.08],[rx+290,y0+490,.22]];D._isl.forEach(([n,c],i)=>{const [x,y,r]=st[i];inkStamp(x,y,70,[[n+'島',.3,.02],['11.26',.2,.34]],c,r,'德威陽島入島許可');});
 // ribbon bookmark
 g.fillStyle='#B8202C';g.beginPath();g.moveTo(x0+pw*2-70,y0-10);g.lineTo(x0+pw*2-40,y0-10);g.lineTo(x0+pw*2-40,y0+ph+60);g.lineTo(x0+pw*2-55,y0+ph+44);g.lineTo(x0+pw*2-70,y0+ph+60);g.closePath();g.fill();
 // spine shadow
 const sp=g.createLinearGradient(x0+pw-24,0,x0+pw+24,0);sp.addColorStop(0,'rgba(0,0,0,0)');sp.addColorStop(.5,'rgba(60,40,10,.25)');sp.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sp;g.fillRect(x0+pw-24,y0,48,ph)},

_ruyiHead(x,y,s,rot=0,fill){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.beginPath();g.moveTo(0,32);g.bezierCurveTo(-34,32,-62,10,-56,-16);g.bezierCurveTo(-50,-42,-18,-46,-11,-27);g.bezierCurveTo(-8,-46,8,-46,11,-27);g.bezierCurveTo(18,-46,50,-42,56,-16);g.bezierCurveTo(62,10,34,32,0,32);g.closePath();shadowed(()=>{g.fillStyle=fill||foil(g,-56,-46,56,32);g.fill()},6,3,.35);
 g.strokeStyle='rgba(120,70,10,.75)';g.lineWidth=3;const sp=(cx,cy,r,d)=>{g.beginPath();for(let t=0;t<=Math.PI*2.1;t+=.1){const rr2=r*(1-t/(Math.PI*2.6));g.lineTo(cx+Math.cos(t*d+Math.PI)*rr2,cy+Math.sin(t*d+Math.PI)*rr2)}g.stroke()};sp(-32,-12,15,1);sp(32,-12,15,-1);g.beginPath();g.moveTo(-14,10);g.quadraticCurveTo(0,0,14,10);g.stroke();g.beginPath();g.arc(0,-18,5,0,7);g.stroke();g.restore()},
_ruyi(x,y,len,rot){g.save();g.translate(x,y);g.rotate(rot);g.lineCap='round';g.strokeStyle='rgba(80,40,5,.35)';g.lineWidth=20;g.beginPath();g.moveTo(40,4);g.bezierCurveTo(len*.35,-34,len*.65,34,len,4);g.stroke();g.strokeStyle=foil(g,0,-20,len,20);g.lineWidth=16;g.beginPath();g.moveTo(40,0);g.bezierCurveTo(len*.35,-38,len*.65,30,len,0);g.stroke();
 const jade=(px,py,r)=>{const jg=g.createRadialGradient(px-r*.3,py-r*.3,1,px,py,r);jg.addColorStop(0,'#D8F5E2');jg.addColorStop(.6,'#3FA06A');jg.addColorStop(1,'#1E6A40');g.fillStyle=jg;g.beginPath();g.arc(px,py,r,0,7);g.fill();g.strokeStyle=foil(g,px-r,py-r,px+r,py+r);g.lineWidth=3;g.stroke()};
 jade(len*.5,-2,20);D._ruyiHead(len+18,0,.42,Math.PI/2);D._ruyiHead(0,0,1.05,-Math.PI/2);jade(-4,-6,9);g.restore()},
_xiangyun(x,y,s,flip){g.save();g.translate(x,y);g.scale(flip?-s:s,s);g.beginPath();[[0,0,34],[44,-14,26],[80,2,20],[-36,8,22]].forEach(([a,b,r])=>{g.moveTo(a+r,b);g.arc(a,b,r,0,7)});g.moveTo(-50,26);g.quadraticCurveTo(20,40,110,22);g.quadraticCurveTo(40,30,-50,30);shadowed(()=>{g.fillStyle=foil(g,-60,-40,110,40);g.fill()},5,2,.3);
 g.strokeStyle='rgba(150,20,30,.85)';g.lineWidth=3;const sp=(cx,cy,r,d)=>{g.beginPath();for(let t=0;t<=Math.PI*2.2;t+=.1){const rr2=r*(1-t/(Math.PI*2.7));g.lineTo(cx+Math.cos(t*d)*rr2,cy+Math.sin(t*d)*rr2)}g.stroke()};sp(0,0,24,1);sp(44,-14,17,-1);sp(80,2,12,1);sp(-36,8,14,-1);g.restore()},

_paperCut(cx,cy,R1,R0){const S=R1*2+20;const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');x.translate(S/2,S/2);x.fillStyle=foil(x,-R1,-R1,R1,R1);x.beginPath();const n=28;for(let k=0;k<n;k++){const a=k/n*Math.PI*2;x.moveTo(Math.cos(a)*(R1-12)+12,Math.sin(a)*(R1-12));x.arc(Math.cos(a)*(R1-12),Math.sin(a)*(R1-12),14,0,7)}x.moveTo(R1-12,0);x.arc(0,0,R1-12,0,7);x.fill();
 x.globalCompositeOperation='destination-out';x.beginPath();x.arc(0,0,R0,0,7);x.fill();for(let k=0;k<n;k++){const a=k/n*Math.PI*2+Math.PI/n;const rm=(R0+R1-12)/2;x.save();x.translate(Math.cos(a)*rm,Math.sin(a)*rm);x.rotate(a);x.beginPath();x.ellipse(0,0,10,5,0,0,7);x.fill();x.restore();const a2=k/n*Math.PI*2;x.beginPath();x.arc(Math.cos(a2)*(R1-12),Math.sin(a2)*(R1-12),4,0,7);x.fill()}
 x.globalCompositeOperation='source-over';shadowed(()=>g.drawImage(c,cx-S/2,cy-S/2),10,4,.35)},
_ingot(x,y,s){g.save();g.translate(x,y);g.scale(s,s);shadowed(()=>{g.beginPath();g.moveTo(-60,-6);g.quadraticCurveTo(-70,-30,-44,-24);g.quadraticCurveTo(0,-8,44,-24);g.quadraticCurveTo(70,-30,60,-6);g.quadraticCurveTo(40,30,0,30);g.quadraticCurveTo(-40,30,-60,-6);g.closePath();g.fillStyle=foil(g,-60,-30,60,30);g.fill()},10,5,.4);g.beginPath();g.ellipse(0,-14,26,18,0,0,7);g.fillStyle=foil(g,20,-30,-20,4);g.fill();g.strokeStyle='rgba(120,80,20,.5)';g.lineWidth=1.5;g.stroke();g.restore()},
_couplet(x,y,t){const w=74,h=t.length*96+40;shadowed(()=>{g.fillStyle='#C21E2C';g.fillRect(x,y,w,h)},12,5,.4);fibers(x,y,w,h,200,'#FFD0C0');g.strokeStyle=foil(g,x,y,x+w,y+h);g.lineWidth=2.5;g.strokeRect(x+5,y+5,w-10,h-10);[...t].forEach((ch,i)=>foilText(ch,x+w/2,y+86+i*96,'900 58px '+SERIF,'center',1.5))},

_isl:[['城堡','#3F63B5'],['訴訟','#D9822B'],['醫療','#2E9B5A'],['家庭','#B8456A'],['企業','#7A4AB0'],['知識','#1E9AAE']],
_glyph(i,s,col){g.save();g.scale(s,s);g.fillStyle=col;g.strokeStyle=col;g.lineJoin='round';g.lineCap='round';
 if(i==0){g.beginPath();g.moveTo(-30,26);g.lineTo(-30,-14);g.lineTo(-38,-14);g.lineTo(-38,-26);g.lineTo(-32,-26);g.lineTo(-32,-20);g.lineTo(-27,-20);g.lineTo(-27,-26);g.lineTo(-21,-26);g.lineTo(-21,-20);g.lineTo(-16,-20);g.lineTo(-16,-26);g.lineTo(-10,-26);g.lineTo(-10,-14);g.lineTo(-14,-14);g.lineTo(-14,-2);g.lineTo(-8,-2);g.lineTo(-8,-30);g.lineTo(0,-42);g.lineTo(8,-30);g.lineTo(8,-2);g.lineTo(14,-2);g.lineTo(14,-14);g.lineTo(10,-14);g.lineTo(10,-26);g.lineTo(16,-26);g.lineTo(16,-20);g.lineTo(21,-20);g.lineTo(21,-26);g.lineTo(27,-26);g.lineTo(27,-20);g.lineTo(32,-20);g.lineTo(32,-26);g.lineTo(38,-26);g.lineTo(38,-14);g.lineTo(30,-14);g.lineTo(30,26);g.closePath();g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.moveTo(-8,26);g.lineTo(-8,12);g.arc(0,12,8,Math.PI,0);g.lineTo(8,26);g.fill();g.beginPath();g.arc(0,-16,4,0,7);g.fill();g.globalCompositeOperation='source-over'}
 else if(i==1){g.lineWidth=4;g.beginPath();g.moveTo(0,-34);g.lineTo(0,24);g.moveTo(-30,-22);g.lineTo(30,-22);g.moveTo(-16,26);g.lineTo(16,26);g.stroke();g.beginPath();g.arc(0,-36,5,0,7);g.fill();for(const sx of[-1,1]){g.lineWidth=2;g.beginPath();g.moveTo(sx*30,-22);g.lineTo(sx*20,4);g.moveTo(sx*30,-22);g.lineTo(sx*40,4);g.stroke();g.beginPath();g.moveTo(sx*18,4);g.lineTo(sx*42,4);g.arc(sx*30,4,12,0,Math.PI);g.fill()}}
 else if(i==2){g.lineWidth=5;g.beginPath();g.moveTo(-16,-34);g.lineTo(-16,-10);g.quadraticCurveTo(-16,12,4,12);g.quadraticCurveTo(22,12,22,-4);g.stroke();g.beginPath();g.moveTo(16,-34);g.lineTo(16,-10);g.quadraticCurveTo(16,6,4,12);g.stroke();g.beginPath();g.arc(-16,-36,4,0,7);g.arc(16,-36,4,0,7);g.fill();g.beginPath();g.moveTo(4,12);g.lineTo(4,22);g.stroke();g.beginPath();g.arc(4,30,10,0,7);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(4,30,4,0,7);g.fill();g.globalCompositeOperation='source-over'}
 else if(i==3){g.beginPath();g.moveTo(-34,-4);g.lineTo(0,-34);g.lineTo(34,-4);g.lineTo(26,-4);g.lineTo(26,26);g.lineTo(-26,26);g.lineTo(-26,-4);g.closePath();g.fill();g.fillRect(14,-30,8,16);g.globalCompositeOperation='destination-out';g.beginPath();g.moveTo(-7,26);g.lineTo(-7,10);g.arc(0,10,7,Math.PI,0);g.lineTo(7,26);g.fill();g.fillRect(-20,0,10,10);g.fillRect(12,0,10,10);g.globalCompositeOperation='source-over'}
 else if(i==4){g.beginPath();g.roundRect(-34,-16,68,44,8);g.fill();g.lineWidth=5;g.beginPath();g.roundRect(-12,-28,24,16,5);g.stroke();g.globalCompositeOperation='destination-out';g.fillRect(-34,0,68,4);g.globalCompositeOperation='source-over';g.beginPath();g.roundRect(-7,-4,14,12,3);g.fill()}
 else{g.beginPath();g.moveTo(-34,-20);g.quadraticCurveTo(-16,-28,0,-20);g.quadraticCurveTo(16,-28,34,-20);g.lineTo(34,24);g.quadraticCurveTo(16,16,0,24);g.quadraticCurveTo(-16,16,-34,24);g.closePath();g.fill();g.globalCompositeOperation='destination-out';g.lineWidth=2.5;g.beginPath();g.moveTo(0,-20);g.lineTo(0,24);g.stroke();for(const yy of[-10,0,10]){g.beginPath();g.moveTo(-28,yy);g.lineTo(-6,yy);g.moveTo(6,yy);g.lineTo(28,yy);g.stroke()}g.globalCompositeOperation='source-over';g.beginPath();g.arc(20,-34,3,0,7);g.fill();g.beginPath();g.arc(-24,-36,2,0,7);g.fill()}
 g.restore()},
_badge(x,y,r,i,label=true){g.save();g.translate(x,y);if(i===6){D._coin(0,0,r);g.restore();return}const c=D._isl[i][1];
 shadowed(()=>{g.beginPath();g.arc(0,0,r,0,7);g.fillStyle=foil(g,-r,-r,r,r);g.fill()},r*.25,r*.08,.45);g.fillStyle=foil(g,r,-r,-r,r);g.beginPath();g.arc(0,0,r*.92,0,7);g.fill();
 const eg=g.createRadialGradient(-r*.3,-r*.35,r*.05,0,0,r*.86);eg.addColorStop(0,'#FFFFFF');eg.addColorStop(.25,c);eg.addColorStop(1,c);g.fillStyle=eg;g.beginPath();g.arc(0,0,r*.85,0,7);g.fill();
 g.strokeStyle=foil(g,-r,-r,r,r);g.lineWidth=Math.max(1,r*.03);g.beginPath();g.arc(0,0,r*.74,0,7);g.stroke();
 if(label&&r>80){g.save();const chars=[...'德威陽・有法度・德威陽・有法度・'];const st=Math.PI*2/chars.length;g.font=`900 ${r*.085}px ${SERIF}`;g.textAlign='center';chars.forEach((ch,k)=>{g.save();g.rotate(k*st);g.fillStyle='#FFF4CF';g.fillText(ch,0,-r*.765);g.restore()});g.restore()}
 const lw=r*1.02,lh=lw*MASK.height/MASK.width;g.globalAlpha=.45;g.drawImage(tint('#000'),-lw/2+r*.02,-lh/2+r*.035,lw,lh);g.globalAlpha=.6;g.drawImage(tint('#FFF8DC'),-lw/2-r*.012,-lh/2-r*.012,lw,lh);g.globalAlpha=1;g.drawImage(tint((cc,w,h)=>foil(cc,0,0,w,h)),-lw/2,-lh/2,lw,lh);
 g.save();g.beginPath();g.arc(0,0,r*.85,0,7);g.clip();const gl=g.createLinearGradient(0,-r,0,0);gl.addColorStop(0,'rgba(255,255,255,.5)');gl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gl;g.beginPath();g.ellipse(-r*.1,-r*.5,r*.6,r*.28,-.2,0,7);g.fill();g.restore();g.restore()},
badges(){seed=61;velvet('#203666','#0B1430');foilText('有法度章',W/2,140,'900 76px '+SERIF,'center',2);T('都是德威陽 Logo，六島各一色，金色是分享章',W/2,200,'700 30px '+SANS,'#D8CCA8','center');
 [0,1,2,3,4,5,6].forEach((i,k)=>{const col=k%3,row=Math.floor(k/3);const x=k===6?W/2:200+col*340,y=k===6?1050:400+row*330;D._badge(x,y,k===6?150:130,i)});footer(1290,true);grain(9)},

_icon(i,x,y,c){g.save();g.translate(x,y);g.fillStyle=c;g.strokeStyle=c;g.lineWidth=3;g.lineJoin='round';
 if(i==0){g.beginPath();g.moveTo(-22,-14);g.quadraticCurveTo(-10,-20,0,-14);g.quadraticCurveTo(10,-20,22,-14);g.lineTo(22,16);g.quadraticCurveTo(10,10,0,16);g.quadraticCurveTo(-10,10,-22,16);g.closePath();g.stroke();g.beginPath();g.moveTo(0,-14);g.lineTo(0,16);g.stroke();for(const yy of[-6,1,8]){g.beginPath();g.moveTo(-17,yy);g.lineTo(-5,yy);g.moveTo(5,yy);g.lineTo(17,yy);g.lineWidth=1.6;g.stroke()}}
 else if(i==1){g.beginPath();g.ellipse(0,-8,17,19,0,0,7);g.fill();g.lineWidth=1.5;g.beginPath();g.moveTo(-12,6);g.lineTo(-6,16);g.moveTo(12,6);g.lineTo(6,16);g.stroke();g.fillRect(-7,15,14,9);g.strokeStyle='rgba(255,240,200,.6)';g.beginPath();g.ellipse(0,-8,6,19,0,0,7);g.stroke()}
 else if(i==2){g.beginPath();g.moveTo(-6,-22);g.lineTo(6,-22);g.lineTo(6,-8);g.lineTo(18,14);g.quadraticCurveTo(20,22,10,22);g.lineTo(-10,22);g.quadraticCurveTo(-20,22,-18,14);g.lineTo(-6,-8);g.closePath();g.stroke();g.beginPath();g.moveTo(-13,8);g.lineTo(13,8);g.lineTo(18,14);g.quadraticCurveTo(20,22,10,22);g.lineTo(-10,22);g.quadraticCurveTo(-20,22,-18,14);g.closePath();g.fill()}
 else{g.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?9:21;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill()}
 g.restore()},
_cornerOrn(x,y,sx,sy,sc=1){g.save();g.translate(x,y);g.scale(sx*sc,sy*sc);g.strokeStyle=foil(g,0,0,120,120);g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(0,110);g.bezierCurveTo(0,40,40,0,110,0);g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(18,110);g.bezierCurveTo(18,56,56,18,110,18);g.stroke();
 g.beginPath();g.arc(48,48,16,Math.PI*.2,Math.PI*1.9);g.stroke();g.beginPath();g.arc(48,48,7,0,7);g.stroke();g.beginPath();g.moveTo(62,40);g.bezierCurveTo(80,30,96,44,84,56);g.bezierCurveTo(76,62,70,54,76,50);g.stroke();g.beginPath();g.moveTo(40,62);g.bezierCurveTo(30,80,44,96,56,84);g.bezierCurveTo(62,76,54,70,50,76);g.stroke();g.restore()},

_coin(cx,cy,r){const ring=(rad,a,b,c)=>{const gr=g.createLinearGradient(cx-rad,cy-rad,cx+rad,cy+rad);gr.addColorStop(0,a);gr.addColorStop(.5,b);gr.addColorStop(1,c);g.fillStyle=gr;g.beginPath();g.arc(cx,cy,rad,0,7);g.fill()};
 shadowed(()=>ring(r,'#FFF1B8','#C9963C','#6E4612'),30,12,.55);ring(r*.96,'#7A4E16','#D8AE55','#FFF0C0');ring(r*.91,'#F7E1A0','#C08A30','#7A5018');const fr=r*.81;ring(fr*1.01,'#6E4612','#B8873A','#FFF0C0');
 g.save();g.beginPath();g.arc(cx,cy,fr,0,7);g.clip();const fg=g.createRadialGradient(cx-fr*.35,cy-fr*.45,10,cx,cy,fr);fg.addColorStop(0,'#FFF3CC');fg.addColorStop(.45,'#E2BA62');fg.addColorStop(1,'#9C6A24');g.fillStyle=fg;g.fillRect(cx-fr,cy-fr,fr*2,fr*2);g.strokeStyle='rgba(255,255,255,.06)';for(let k=0;k<120;k++){g.beginPath();g.arc(cx,cy,R()*fr,R()*6.3,R()*6.3+.6);g.stroke()}g.restore();
 g.save();g.translate(cx,cy);const chars=[...'德威陽・有法度・分享章・德威陽・有法度・分享章・'];const st=Math.PI*2/chars.length;g.font=`900 ${r*.09}px ${SERIF}`;g.textAlign='center';chars.forEach((ch,i)=>{g.save();g.rotate(i*st);g.fillStyle='rgba(60,35,5,.55)';g.fillText(ch,1,-r*.83+2);g.fillStyle='#FFF4CF';g.fillText(ch,0,-r*.83);g.restore()});g.restore();
 const lw=r*.9,lh=lw*MASK.height/MASK.width;g.save();g.globalAlpha=.55;g.drawImage(tint('#5A3A0A'),cx-lw/2+3,cy-lh/2+4,lw,lh);g.globalAlpha=.7;g.drawImage(tint('#FFF8DC'),cx-lw/2-2,cy-lh/2-2,lw,lh);g.globalAlpha=1;g.drawImage(tint((c,w,h)=>{const gg=c.createLinearGradient(0,0,w,h);gg.addColorStop(0,'#F3D488');gg.addColorStop(.5,'#B6822E');gg.addColorStop(1,'#E9C878');return gg}),cx-lw/2,cy-lh/2,lw,lh);g.restore();
 g.save();g.beginPath();g.arc(cx,cy,r,0,7);g.clip();const sh=g.createLinearGradient(cx-r,cy-r,cx+r*.4,cy+r*.4);sh.addColorStop(.3,'rgba(255,255,255,0)');sh.addColorStop(.45,'rgba(255,255,255,.22)');sh.addColorStop(.55,'rgba(255,255,255,0)');g.fillStyle=sh;g.fillRect(cx-r,cy-r,r*2,r*2);g.restore()},
_lantern(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle='#C9963C';g.lineWidth=3;g.beginPath();g.moveTo(0,-140);g.lineTo(0,-70);g.stroke();g.fillStyle=foil(g,-40,-80,40,-60);rr(-38,-78,76,18,4);g.fill();
 const lg=g.createRadialGradient(-20,-20,10,0,0,95);lg.addColorStop(0,'#FF5A4A');lg.addColorStop(.7,'#C81E2A');lg.addColorStop(1,'#7E0E18');g.fillStyle=lg;g.beginPath();g.ellipse(0,0,90,64,0,0,7);g.fill();g.strokeStyle='rgba(242,193,78,.65)';g.lineWidth=2;for(const k of[-.66,-.33,0,.33,.66]){g.beginPath();g.ellipse(0,0,90*Math.abs(k)+.1,62,0,0,7);if(k!==0)g.stroke()}g.beginPath();g.moveTo(0,-62);g.lineTo(0,62);g.stroke();
 foilText('福',0,18,'900 54px '+SERIF,'center',1);g.fillStyle=foil(g,-40,60,40,80);rr(-38,60,76,18,4);g.fill();g.strokeStyle='#C81E2A';g.lineWidth=2;for(let k=-14;k<=14;k+=4){g.beginPath();g.moveTo(k,78);g.lineTo(k*1.1,150);g.stroke()}g.fillStyle=foil(g,-10,76,10,92);g.beginPath();g.arc(0,84,9,0,7);g.fill();g.restore()},
_plum(x,y,s,flip){g.save();g.translate(x,y);g.scale(flip?-s:s,s);g.strokeStyle='#3A2018';g.lineCap='round';[[12,[0,0,90,-40,190,-30]],[7,[90,-40,120,-100,170,-130]],[6,[150,-32,200,10,260,0]]].forEach(([lw,[a,b,c,d,e,f]])=>{g.lineWidth=lw;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(c,d,e,f);g.stroke()});
 [[95,-42,1],[170,-130,.9],[190,-30,1.1],[260,0,.9],[130,-95,.7],[40,-18,.8]].forEach(([px,py,sz])=>{for(let k=0;k<5;k++){const a=k/5*Math.PI*2-Math.PI/2;g.fillStyle=k%2?'#FFE4EA':'#FFF4F6';g.beginPath();g.arc(px+Math.cos(a)*13*sz,py+Math.sin(a)*13*sz,11*sz,0,7);g.fill()}g.fillStyle='#E8455A';g.beginPath();g.arc(px,py,6*sz,0,7);g.fill();g.fillStyle='#F2C14E';g.beginPath();g.arc(px,py,3*sz,0,7);g.fill()});g.restore()},
_cash(x,y,r){const gg=g.createRadialGradient(x-r*.3,y-r*.4,1,x,y,r);gg.addColorStop(0,'#FFF4C8');gg.addColorStop(.5,'#E2B65A');gg.addColorStop(1,'#8A5E1E');shadowed(()=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=gg;g.fill()},6,3,.4);g.strokeStyle='rgba(120,80,20,.6)';g.lineWidth=r*.08;g.beginPath();g.arc(x,y,r*.78,0,7);g.stroke();g.fillStyle='#A8182A';g.fillRect(x-r*.22,y-r*.22,r*.44,r*.44)},
cny2(){seed=33;marble();const cw=840,ch=1150,ox=(W-cw)/2,oy=90;
 shadowed(()=>{g.fillStyle='#A8182A';g.fillRect(ox,oy,cw,ch)},50,26,.42);const rg=g.createLinearGradient(ox,oy,ox+cw,oy+ch);rg.addColorStop(0,'#BE2030');rg.addColorStop(1,'#8E1222');g.fillStyle=rg;g.fillRect(ox,oy,cw,ch);fibers(ox,oy,cw,ch,4000,'#FFD0C0');
 g.save();g.beginPath();g.rect(ox,oy,cw,ch);g.clip();g.globalAlpha=.16;for(let i=0;i<9;i++)for(let j=0;j<12;j++){const x=ox+40+i*100+(j%2)*50,y=oy+50+j*100;g.drawImage(tint('#F2C14E'),x-16,y-20,32,32*MASK.height/MASK.width)}g.restore();
 g.strokeStyle=foil(g,ox,oy,ox+cw,oy+ch);g.lineWidth=6;g.strokeRect(ox+30,oy+30,cw-60,ch-60);g.lineWidth=2;g.strokeRect(ox+46,oy+46,cw-92,ch-92);
 D._lantern(ox+130,oy+190,.95);D._lantern(ox+cw-130,oy+190,.95);
 foilText('恭賀新禧',W/2,oy+200,'900 104px '+SERIF,'center',2.5);foilText('Happy Lunar New Year',W/2,oy+268,'900 36px '+SERIF,'center',1);
 // spring diamond behind character
 const cx=W/2,cy=oy+600;g.save();g.translate(cx,cy);g.rotate(Math.PI/4);shadowed(()=>{g.fillStyle='#D42A34';g.fillRect(-200,-200,400,400)},20,8,.35);g.strokeStyle=foil(g,-200,-200,200,200);g.lineWidth=6;g.strokeRect(-186,-186,372,372);g.restore();
 g.save();g.beginPath();g.arc(cx,cy+10,220,0,7);g.fillStyle='#FBF1DC';g.fill();g.clip();fibers(cx-220,cy-210,440,440,600,'#A08050');contain(IM.av,cx-230,cy-180,460,420);g.restore();g.strokeStyle=foil(g,cx-220,cy-210,cx+220,cy+230);g.lineWidth=5;g.beginPath();g.arc(cx,cy+10,220,0,7);g.stroke();
 D._couplet(ox+62,oy+330,'法度保平安');D._couplet(ox+cw-136,oy+330,'家和萬事興');D._ingot(cx-215,oy+830,1);D._ingot(cx+215,oy+830,1);D._xiangyun(ox+200,oy+305,.55,false);D._xiangyun(ox+cw-200,oy+305,.55,true);[[cx-150,oy+870,18],[cx+150,oy+875,16],[cx-270,oy+860,14],[cx+275,oy+862,15]].forEach(([x,y,r])=>D._cash(x,y,r));
 D._plum(ox+56,oy+ch-52,.75,false);D._plum(ox+cw-56,oy+ch-52,.75,true);
 foilText('Good fortune. YES, WE DO!',W/2,oy+940,'900 52px '+SERIF,'center',1.5);T('With best wishes, '+NM,W/2,oy+995,'700 32px '+SERIF,'#F6DCA8','center');
 T('yeswedo.weiandyang.com',W/2,oy+ch-62,'600 20px '+SANS,'#F2C9A8','center');grain(10)},

_libra(x,y,s){const P=[[0,0],[60,-30],[120,-10],[150,60],[80,90],[20,70],[60,-30]];const L=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[1,4]];g.save();g.translate(x,y);g.scale(s,1);g.strokeStyle='rgba(233,217,168,.45)';g.lineWidth=1.2;L.forEach(([a,b])=>{g.beginPath();g.moveTo(...P[a]);g.lineTo(...P[b]);g.stroke()});P.slice(0,6).forEach(([a,b],i)=>{const r=i%2?3.2:4.5;const gr=g.createRadialGradient(a,b,0,a,b,r*3);gr.addColorStop(0,'rgba(255,245,210,1)');gr.addColorStop(.35,'rgba(255,230,170,.8)');gr.addColorStop(1,'rgba(255,230,170,0)');g.fillStyle=gr;g.beginPath();g.arc(a,b,r*3,0,7);g.fill()});g.restore()},
_ribbon(cx,cy,t){g.font='900 36px '+SERIF;const w=g.measureText(t).width+120,h=60;const x=cx-w/2,y=cy-h/2;
 [[-1],[1]].forEach(([d])=>{const ex=d<0?x-50:x+w+50,ix=d<0?x+16:x+w-16;g.fillStyle='#0E1B38';g.beginPath();g.moveTo(ix,y+14);g.lineTo(ex,y+14);g.lineTo(ex+(d<0?22:-22),y+14+h/2);g.lineTo(ex,y+14+h);g.lineTo(ix,y+14+h);g.closePath();g.fill();g.strokeStyle=foil(g,ex,y,ix,y+h);g.lineWidth=2;g.stroke()});
 shadowed(()=>{rr(x,y,w,h,4);const bg=g.createLinearGradient(0,y,0,y+h);bg.addColorStop(0,'#2A4A86');bg.addColorStop(1,'#16305C');g.fillStyle=bg;g.fill()},12,5,.5);g.strokeStyle=foil(g,x,y,x+w,y+h);g.lineWidth=3;rr(x,y,w,h,4);g.stroke();foilText(t,cx,cy+13,'900 36px '+SERIF,'center',1)},

_env(cx,cy,rot){const w=620,h=390;g.save();g.translate(cx,cy);g.rotate(rot);g.translate(-w/2,-h/2);shadowed(()=>{g.fillStyle='#F2EADB';g.fillRect(0,0,w,h)},30,14,.3);const eg=g.createLinearGradient(0,0,w,h);eg.addColorStop(0,'#F6EFE2');eg.addColorStop(1,'#E8DCC6');g.fillStyle=eg;g.fillRect(0,0,w,h);fibers(0,0,w,h,1200,'#8A7450');
 g.strokeStyle='rgba(120,100,70,.35)';g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(w/2,h*.42);g.lineTo(w,0);g.stroke();g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.moveTo(0,0);g.lineTo(w/2,h*.42);g.lineTo(w,0);g.fill();
 g.fillStyle=NAVY;g.fillRect(0,h-64,w,64);g.fillStyle=foil(g,0,h-64,w,h-60);g.fillRect(0,h-64,w,3);foilText('律 師 函',40,h-20,'900 34px '+SERIF,'left',1);T('德威陽國際法律事務所',w-36,h-24,'700 22px '+SERIF,'#E9D9A8','right');
 T('小明　島民　台啟',60,h-96,'900 34px '+SERIF,'#2A2420');
 const sx=w/2,sy=h*.42;shadowed(()=>{g.beginPath();for(let k=0;k<=40;k++){const a=k/40*Math.PI*2,r=52+Math.sin(k*2.7)*3+R()*2;g.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r)}g.closePath();const wg=g.createRadialGradient(sx-16,sy-18,4,sx,sy,56);wg.addColorStop(0,'#D8475A');wg.addColorStop(.6,'#8E1C2C');wg.addColorStop(1,'#5E0F1A');g.fillStyle=wg;g.fill()},10,4,.45);g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=3;g.beginPath();g.arc(sx,sy,36,0,7);g.stroke();foilLogo(sx-24,sy-30,48,1.2,'#6E1420');g.restore()},
_ticket(cx,cy,rot){const w=440,h=230;g.save();g.translate(cx,cy);g.rotate(rot);g.translate(-w/2,-h/2);shadowed(()=>{rr(0,0,w,h,14);g.fillStyle='#1A2750';g.fill()},24,10,.35);g.save();rr(0,0,w,h,14);g.clip();const tg=g.createLinearGradient(0,0,w,h);tg.addColorStop(0,'#24356B');tg.addColorStop(1,'#121C40');g.fillStyle=tg;g.fillRect(0,0,w,h);waves(0,0,w,h,'rgba(255,255,255,.05)',30);g.restore();
 g.strokeStyle=foil(g,0,0,w,h);g.lineWidth=2;rr(10,10,w-20,h-20,10);g.stroke();
 T('BOARDING PASS',30,50,'700 18px '+SERIF,'#C9B27A');foilText('城堡飛艇　登船證',30,96,'900 36px '+SERIF,'left',1);T('出發　城堡',30,140,'700 22px '+SANS,'#D8CCAA');T('目的地　六座島',30,172,'700 22px '+SANS,'#D8CCAA');T('座位　1A',30,204,'700 20px '+SANS,'#9AA8C8');
 g.fillStyle='rgba(201,178,122,.7)';for(let y=18;y<h-14;y+=12){g.beginPath();g.arc(w-120,y,2.4,0,7);g.fill()}foilLogo(w-98,46,76,1);T('NO. 0127',w-60,h-30,'700 16px WYRound,"Noto Sans Mono CJK TC",monospace','#C9B27A','center');g.restore()},
// ---------- 島民證 ----------
id(){seed=3;marble();D._env(290,860,-.08);D._ticket(805,960,.07);const cw=900,ch=568;g.save();g.translate(W/2,430);g.rotate(-.045);g.scale(1.07,1.07);g.translate(-cw/2,-ch/2);
 shadowed(()=>{rr(0,0,cw,ch,40);g.fillStyle='#FFF';g.fill()},60,30,.4);
 g.save();rr(0,0,cw,ch,40);g.clip();const bg=g.createLinearGradient(0,0,cw,ch);bg.addColorStop(0,'#FFF8EC');bg.addColorStop(1,'#FDEFF4');g.fillStyle=bg;g.fillRect(0,0,cw,ch);
 const st=['#F6C6D6','#D9C8F0','#C8E4F6','#C8EEDC','#FFF0C0','#FFD9B8'];if(IDS==='v4')st.forEach((c,k)=>{g.fillStyle=c;g.globalAlpha=.55;g.beginPath();g.moveTo(cw*.42+k*70,ch);g.lineTo(cw*.42+k*70+70,ch);g.lineTo(cw+k*70-120,ch-420);g.lineTo(cw+k*70-190,ch-420);g.closePath();g.fill()});g.globalAlpha=1;
 waves(0,130,cw,ch-130,'rgba(201,150,60,.10)',50);if(IDS==='lux'){g.globalAlpha=.07;}else g.globalAlpha=0;for(let a2=0;a2<10;a2++)for(let b2=0;b2<5;b2++){const xx=a2*96+(b2%2)*48,yy=150+b2*92;g.drawImage(tint('#B07A2A'),xx,yy,34,34*MASK.height/MASK.width)}g.globalAlpha=1;
 for(let k=0;k<30;k++){g.fillStyle=`rgba(201,150,60,${.25+R()*.4})`;g.beginPath();g.arc(R()*cw,140+R()*(ch-150),R()*2+.6,0,7);g.fill()}
 // header: sky with clouds, gold title
 const hb=g.createLinearGradient(0,0,cw,128);if(IDS==='lux'){hb.addColorStop(0,'#FBF3E0');hb.addColorStop(.5,'#F1DFB4');hb.addColorStop(1,'#FBF1DA')}else{hb.addColorStop(0,'#9FD0F5');hb.addColorStop(1,'#CFE8FA')}g.fillStyle=hb;g.fillRect(0,0,cw,128);if(IDS==='lux')waves(0,0,cw,128,'rgba(176,122,42,.12)',24);
 g.save();g.globalAlpha=IDS==='lux'?0:.95;[[60,110,.55],[300,120,.45],[560,108,.5],[820,115,.5]].forEach(([x,y,s2])=>{g.save();g.translate(x,y);g.scale(s2,s2);g.fillStyle='#FFFFFF';[[0,0,60],[55,-25,70],[120,-5,58],[-50,15,42]].forEach(([a,b,r2])=>{g.beginPath();g.arc(a,b,r2,0,7);g.fill()});g.restore()});g.restore();
 g.fillStyle=foil(g,0,124,cw,132);g.fillRect(0,124,cw,6);
 const lx=64,ly=62;shadowed(()=>{g.beginPath();g.arc(lx,ly,44,0,7);g.fillStyle='#FFF';g.fill()},8,3,.3);g.strokeStyle=foil(g,lx-44,ly-44,lx+44,ly+44);g.lineWidth=6;g.beginPath();g.arc(lx,ly,41,0,7);g.stroke();foilLogo(lx-26,ly-32,52,1);
 if(IDS==='lux'){g.font='900 56px '+SERIF;g.textAlign='left';g.fillStyle=NAVY;g.fillText('德威陽島 島民證',126,80);}else{g.font='900 54px '+SERIF;g.textAlign='left';g.lineJoin='round';g.strokeStyle='#FFFFFF';g.lineWidth=10;g.strokeText('德威陽島 島民證',126,80);g.fillStyle=NAVY;g.fillText('德威陽島 島民證',126,80);}T('WEI & YANG ISLAND ・ RESIDENT CARD',128,110,'700 18px '+SANS,'#2A4A86');
 g.font='700 22px WYRound,"Noto Sans Mono CJK TC",monospace';const no='No. WY-000127',nw=g.measureText(no).width+30;rr(cw-36-nw,40,nw,40,20);g.fillStyle=NAVY;g.fill();T(no,cw-36-nw/2,68,'700 22px WYRound,"Noto Sans Mono CJK TC",monospace','#F6DC92','center');
 // arched photo window
 const px=40,py=152,pw=262,ph=330;g.save();g.beginPath();g.moveTo(px,py+ph);g.lineTo(px,py+pw/2);g.arc(px+pw/2,py+pw/2,pw/2,Math.PI,0);g.lineTo(px+pw,py+ph);g.closePath();const pg=g.createLinearGradient(0,py,0,py+ph);if(IDS==='lux'){pg.addColorStop(0,'#24356B');pg.addColorStop(1,'#3E5A9A')}else{pg.addColorStop(0,'#BFE2FA');pg.addColorStop(.7,'#E8F4FC');pg.addColorStop(.7,'#F6C6D6');pg.addColorStop(1,'#F9D8E4')}g.fillStyle=pg;g.fill();g.clip();if(IDS==='lux'){for(let k=0;k<40;k++){g.fillStyle=`rgba(255,236,180,${.3+R()*.6})`;g.beginPath();g.arc(px+R()*pw,py+R()*ph*.7,R()*1.8+.5,0,7);g.fill()}}g.fillStyle=IDS==='lux'?'rgba(0,0,0,0)':'#FFF';[[px+60,py+90,26],[px+90,py+80,30],[px+200,py+120,22],[px+222,py+112,26]].forEach(([a,b,r2])=>{g.beginPath();g.arc(a,b,r2,0,7);g.fill()});contain(IM.p_boy,px-6,py+30,pw+12,ph-20);g.restore();
 g.strokeStyle=foil(g,px,py,px+pw,py+ph);g.lineWidth=7;g.beginPath();g.moveTo(px,py+ph);g.lineTo(px,py+pw/2);g.arc(px+pw/2,py+pw/2,pw/2,Math.PI,0);g.lineTo(px+pw,py+ph);g.closePath();g.stroke();
 // fields
 T('島民姓名',336,186,'700 20px '+SANS,'#B07A2A');T('小明',336,236,'900 50px '+SERIF,NAVY);T('入島日期',560,186,'700 20px '+SANS,'#B07A2A');T('2026.11.26',560,232,'900 36px '+SERIF,NAVY);
 g.strokeStyle='rgba(201,150,60,.5)';g.lineWidth=1.5;g.setLineDash([4,5]);g.beginPath();g.moveTo(336,256);g.lineTo(cw-40,256);g.stroke();g.setLineDash([]);
 T('稱號',336,300,'700 20px '+SANS,'#B07A2A');const tx=336,ty=352;g.font='900 34px '+SERIF;const tw=g.measureText('六島走透透').width+60;shadowed(()=>{rr(tx,ty-42,tw,58,29);const tg=g.createLinearGradient(tx,0,tx+tw,0);tg.addColorStop(0,'#2E9B5A');tg.addColorStop(1,'#1E7A4A');g.fillStyle=tg;g.fill()},8,3,.3);g.strokeStyle=foil(g,tx,ty-42,tx+tw,ty+16);g.lineWidth=3;rr(tx,ty-42,tw,58,29);g.stroke();foilText('六島走透透',tx+30,ty-1,'900 34px '+SERIF,'left',1);
 T('去過的島',336,412,'700 20px '+SANS,'#B07A2A');for(let k=0;k<6;k++)D._badge(366+k*66,462,30,k,false);
 holo(cw-90,ch-92,58);
 g.save();g.translate(cw-96,ch-112);g.restore();
 inkStamp(cw-112,338,58,[['入島',.3,-.02],['許可',.3,.32]],'#C8282E',.18,'德威陽島島務所');
 g.fillStyle='rgba(26,39,80,.35)';g.font='500 9px '+SANS;let s2='';for(let k=0;k<40;k++)s2+='YESWEDO 德威陽 ';g.fillText(s2,30,ch-14);
 const gl=g.createLinearGradient(0,0,cw,ch);gl.addColorStop(.2,'rgba(255,255,255,0)');gl.addColorStop(.36,'rgba(255,255,255,.35)');gl.addColorStop(.44,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(0,0,cw,ch);g.restore();
 g.strokeStyle=foil(g,0,0,cw,ch);g.lineWidth=IDS==='lux'?7:5;rr(3,3,cw-6,ch-6,38);g.stroke();if(IDS==='lux'){g.lineWidth=1.5;rr(16,140,cw-32,ch-156,24);g.stroke();D._cornerOrn(16,140,1,1,.55);D._cornerOrn(cw-16,140,-1,1,.55);D._cornerOrn(16,ch-16,1,-1,.55);D._cornerOrn(cw-16,ch-16,-1,-1,.55);for(let k=0;k<=36;k++){const px2=40+k*(cw-80)/36;const pg2=g.createRadialGradient(px2-1.5,ch-10,0.5,px2,ch-9,5);pg2.addColorStop(0,'#FFF');pg2.addColorStop(1,'#E2DACB');g.fillStyle=pg2;g.beginPath();g.arc(px2,ch-9,4,0,7);g.fill()}}g.restore();
 if(!BRAND){foilText('WELCOME TO WEI & YANG ISLAND',W/2,1135,'700 34px '+SERIF,'center',1);T('您正式成為德威陽島的島民',W/2,1185,'700 32px '+SANS,'#5A4A2A','center')}footer(1268);grain(10)},
// ---------- 日報 ----------
news(){seed=11;velvet('#3A332C','#16120F');const pw=980,ph=1260;g.save();g.translate(W/2,H/2);g.rotate(.01);g.translate(-pw/2,-ph/2);
 shadowed(()=>{g.fillStyle='#FBF7EE';g.fillRect(0,0,pw,ph)},50,22,.5);const pp=g.createLinearGradient(0,0,pw,ph);pp.addColorStop(0,'#FFFDF7');pp.addColorStop(1,'#F6EFDF');g.fillStyle=pp;g.fillRect(0,0,pw,ph);fibers(0,0,pw,ph,1500,'#B8A070');
 const ink='#16213F',red='#B8202C';
 // ornamental masthead
 g.fillStyle=red;g.fillRect(0,0,pw,14);g.fillStyle=foil(g,0,14,pw,18);g.fillRect(0,14,pw,4);
 T('THE WEI & YANG DAILY',pw/2,56,'700 22px '+SERIF,'#8A6A2A','center');
 g.strokeStyle=foil(g,0,60,pw,200);D._cornerOrn(170,100,-1,1,.8);D._cornerOrn(pw-170,100,1,1,.8);
 g.save();g.font='900 92px '+SERIF;g.textAlign='center';g.fillStyle='rgba(184,32,44,.18)';g.fillText('The Wei & Yang Gazette',pw/2+4,184,pw-380);g.fillStyle=ink;g.fillText('The Wei & Yang Gazette',pw/2,180,pw-380);g.restore();
 // side boxes
 const box=(x,a,b,c)=>{shadowed(()=>{rr(x,84,126,108,10);g.fillStyle=ink;g.fill()},6,2,.25);g.strokeStyle=foil(g,x,84,x+126,192);g.lineWidth=2;rr(x+5,89,116,98,8);g.stroke();T(a,x+63,118,'700 18px '+SANS,'#E9D9A8','center');T(b,x+63,156,'900 30px '+SERIF,'#FFFFFF','center');T(c,x+63,180,'600 14px '+SANS,'#C9D4EA','center')};
 box(40,NW.issue,NW.md,NW.yw);box(pw-166,'Weather','Sunny','Clear talk ahead');
 g.fillStyle=ink;g.fillRect(40,208,pw-80,5);g.fillStyle=foil(g,40,216,pw-40,220);g.fillRect(40,217,pw-80,3);
 // ticker
 rr(40,232,pw-80,40,20);g.fillStyle='#F1E6CC';g.fill();T('Today: All six islands open   |   New at the Castle 2F store   |   Lawgic awaits challengers',pw/2,259,'700 20px '+SANS,'#5A4A2A','center');
 // kicker ribbon
 g.fillStyle=red;g.beginPath();g.moveTo(40,292);g.lineTo(256,292);g.lineTo(242,312);g.lineTo(256,332);g.lineTo(40,332);g.closePath();g.fill();T('EXCLUSIVE',56,322,'900 28px '+SANS,'#FFFFFF');
 {let fs=72;g.font='900 72px '+SERIF;const mw=pw-80;const w0=g.measureText(NW.h1).width;if(w0>mw)fs=Math.floor(72*mw/w0);T(NW.h1,40,410,'900 '+fs+'px '+SERIF,ink)}T(NW.h2,42,458,'700 28px '+SERIF,'#8A6A2A');
 // photo full color with gold mat
 const ix=40,iy=486,iw=600,ih=470;shadowed(()=>{g.fillStyle='#FFFFFF';g.fillRect(ix-8,iy-8,iw+16,ih+16)},12,4,.25);cover(IM.photo,ix,iy,iw,ih);g.strokeStyle=foil(g,ix,iy,ix+iw,iy+ih);g.lineWidth=4;g.strokeRect(ix,iy,iw,ih);
 inkStamp(ix+iw-70,iy+70,68,[['EXTRA',.46,.15]],red,.22,'WY GAZETTE');
 T(NW.cap,40,992,'500 20px '+SANS,'#5A5A66');
 // article with drop cap
 const ax=672;g.fillStyle=foil(g,ax-14,486,ax-10,980);g.fillRect(ax-16,486,2,494);
 shadowed(()=>{rr(ax,486,74,74,8);g.fillStyle=ink;g.fill()},6,2,.25);foilText('W',ax+37,540,'900 52px '+SERIF,'center',1);
 T(NW.l1,ax+86,512,'500 22px '+SERIF,'#2A2A33');T(NW.l2,ax+86,546,'500 22px '+SERIF,'#2A2A33');
 wrap(NW.body,ax,600,268,36,'500 22px '+SERIF,'#2A2A33',11);
 g.fillStyle=ink;g.fillRect(40,1018,pw-80,3);g.fillStyle=foil(g,40,1024,pw-40,1026);g.fillRect(40,1025,pw-80,2);
 // ad box navy
 shadowed(()=>{rr(40,1046,580,172,12);g.fillStyle=ink;g.fill()},10,4,.3);g.strokeStyle=foil(g,40,1046,620,1218);g.lineWidth=2.5;rr(48,1054,564,156,8);g.stroke();
 g.beginPath();g.arc(110,1132,50,0,7);g.fillStyle='#FFF';g.fill();g.strokeStyle=foil(g,60,1082,160,1182);g.lineWidth=5;g.stroke();foilLogo(80,1096,60,1);
 foilText('Wei & Yang Law Firm',182,1094,'900 30px '+SERIF,'left',1);T('Managing Attorney Pochun Lin',184,1132,'900 24px '+SERIF,'#FFFFFF');T('Taiwan & New York Attorney',184,1164,'700 19px '+SANS,'#C9D4EA');T('LINE @wylaw   weiandyang.com',184,1194,'700 19px '+SANS,'#E9D9A8');
 // quote card
 rr(646,1046,294,172,12);g.fillStyle='#F1E6CC';g.fill();g.strokeStyle=foil(g,646,1046,940,1218);g.lineWidth=2;g.stroke();T('Attorney Lin says',668,1088,'900 28px '+SERIF,red);wrap(NW.quote,668,1130,250,36,'700 23px '+SERIF,ink);if(QV===1){g.save();g.translate(800,1204);g.transform(1,0,-.3,1,0,0);T('Pochun Lin',0,0,'500 30px '+SERIF,'#1F2E6A');g.restore();}
 if(QV===2){g.fillStyle='rgba(184,32,44,.12)';rr(660,1180,268,30,15);g.fill();T('Next issue: news from the capsules?',794,1202,'900 17px '+SANS,red,'center')}
 if(QV===3){g.strokeStyle='rgba(138,106,42,.4)';g.setLineDash([3,4]);g.beginPath();g.moveTo(668,1180);g.lineTo(918,1180);g.stroke();g.setLineDash([]);T('Tip: pause three seconds before signing',668,1206,'700 17px '+SANS,'#8A6A2A')}
 g.fillStyle=red;g.fillRect(0,ph-14,pw,14);T('yeswedo.weiandyang.com',pw-40,ph-26,'700 16px '+SANS,'#8A6A2A','right');
 g.restore();grain(8)},
// ---------- 魔法律成果 ----------
result(){seed=21;velvet('#1E3550','#0A1424');const cw=880,ch=1180,ox=(W-cw)/2,oy=70;
 shadowed(()=>{rr(ox,oy,cw,ch,18);g.fillStyle='#14284A';g.fill()},60,28,.55);g.save();rr(ox,oy,cw,ch,18);g.clip();const bg=g.createLinearGradient(0,oy,0,oy+ch);bg.addColorStop(0,'#1B3460');bg.addColorStop(1,'#0F1F3E');g.fillStyle=bg;g.fillRect(ox,oy,cw,ch);fibers(ox,oy,cw,ch,3000,'#9FB4E0');
 for(let k=0;k<90;k++){const x=ox+R()*cw,y=oy+R()*ch,r=R()*1.8+.4;g.fillStyle=`rgba(255,236,180,${.25+R()*.5})`;g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.restore();
 // foil frame with scroll corners
 g.strokeStyle=foil(g,ox,oy,ox+cw,oy+ch);g.lineWidth=5;rr(ox+30,oy+30,cw-60,ch-60,10);g.stroke();g.lineWidth=1.5;rr(ox+44,oy+44,cw-88,ch-88,6);g.stroke();
 const corner=(x,y,sx,sy)=>{g.save();g.translate(x,y);g.scale(sx,sy);g.lineWidth=3;g.beginPath();g.moveTo(0,70);g.bezierCurveTo(0,20,20,0,70,0);g.moveTo(14,70);g.bezierCurveTo(14,40,40,14,70,14);g.moveTo(30,30);g.bezierCurveTo(52,10,72,34,50,44);g.bezierCurveTo(36,50,34,36,44,34);g.stroke();g.restore()};
 g.strokeStyle=foil(g,ox,oy,ox+cw,oy+ch);corner(ox+44,oy+44,1,1);corner(ox+cw-44,oy+44,-1,1);corner(ox+44,oy+ch-44,1,-1);corner(ox+cw-44,oy+ch-44,-1,-1);
 foilText('魔法律有法度',W/2,oy+170,'900 86px '+SERIF,'center',2);T('CERTIFICATE OF CHALLENGE',W/2,oy+216,'700 22px '+SERIF,'#C9B27A','center');
 // arched window
 const ax=W/2-160,ay=oy+250,aw=320,ah=340;g.save();g.beginPath();g.moveTo(ax,ay+ah);g.lineTo(ax,ay+aw/2);g.arc(ax+aw/2,ay+aw/2,aw/2,Math.PI,0);g.lineTo(ax+aw,ay+ah);g.closePath();const wg=g.createLinearGradient(0,ay,0,ay+ah);wg.addColorStop(0,'#2E4F86');wg.addColorStop(1,'#16305C');g.fillStyle=wg;g.fill();g.clip();for(let k=0;k<40;k++){g.fillStyle='rgba(255,240,200,.6)';g.beginPath();g.arc(ax+R()*aw,ay+R()*ah*.6,R()*1.8+.5,0,7);g.fill()}contain(IM.p_boy_full,ax,ay+20,aw,ah-10);g.restore();
 g.strokeStyle=foil(g,ax,ay,ax+aw,ay+ah);g.lineWidth=5;g.beginPath();g.moveTo(ax,ay+ah);g.lineTo(ax,ay+aw/2);g.arc(ax+aw/2,ay+aw/2,aw/2,Math.PI,0);g.lineTo(ax+aw,ay+ah);g.closePath();g.stroke();
 for(let k=0;k<60;k++){const a=Math.PI*(1+R()),rr2=180+R()*40;const x=W/2+Math.cos(a)*rr2,y=oy+250+160+Math.sin(a)*rr2;g.fillStyle=`rgba(255,236,180,${.3+R()*.6})`;g.beginPath();g.arc(x,y,R()*2.4+.6,0,7);g.fill()}D._libra(ox+110,oy+300,1);D._libra(ox+cw-250,oy+330,-1);D._ribbon(W/2,ay+ah+4,'有法度學徒');T('茲證明',W/2,oy+670,'700 30px '+SERIF,'#C9B27A','center');foilText('小　明',W/2,oy+735,'900 64px '+SERIF,'center',1.5);T(today+'　完成四道魔法關卡挑戰',W/2,oy+782,'700 28px '+SERIF,'#E6DCC0','center');
 const res=[1,1,0,1],names=['海底書庫','熱氣球港','魔藥教室','星空月台'];res.forEach((r,i)=>{const x=W/2-285+i*190,y=oy+862;const mg=g.createRadialGradient(x-12,y-14,4,x,y,52);if(r){mg.addColorStop(0,'#FFF4C8');mg.addColorStop(.5,'#D8AE55');mg.addColorStop(1,'#8A5E1E')}else{mg.addColorStop(0,'#3A5585');mg.addColorStop(1,'#1A2F55')}shadowed(()=>{g.beginPath();g.arc(x,y,50,0,7);g.fillStyle=mg;g.fill()},10,4,.5);g.strokeStyle=r?'rgba(255,245,210,.8)':'rgba(201,178,122,.55)';g.lineWidth=2;g.beginPath();g.arc(x,y,42,0,7);g.stroke();
  D._icon(i,x,y,r?'#5A3A10':'#C9B27A');if(r){g.beginPath();g.arc(x+36,y-34,16,0,7);g.fillStyle='#2E7A4A';g.fill();g.strokeStyle='#FFF4C8';g.lineWidth=2.5;g.stroke();g.strokeStyle='#FFF';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(x+29,y-34);g.lineTo(x+34,y-28);g.lineTo(x+43,y-40);g.stroke()}T(names[i],x,y+82,'700 22px '+SANS,'#D8CCAA','center')});
 foilText('答對 3 / 4 關',W/2,oy+1020,'900 50px '+SERIF,'center',1.5);
 // wax seal
 const sx=ax+aw+6,sy=ay+ah-40;shadowed(()=>{g.beginPath();for(let k=0;k<=40;k++){const a=k/40*Math.PI*2,r=66+Math.sin(k*2.7)*4+R()*3;g.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r)}g.closePath();const wg2=g.createRadialGradient(sx-20,sy-24,6,sx,sy,72);wg2.addColorStop(0,'#D8475A');wg2.addColorStop(.6,'#8E1C2C');wg2.addColorStop(1,'#5E0F1A');g.fillStyle=wg2;g.fill()},14,6,.5);g.beginPath();g.arc(sx,sy,46,0,7);g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=4;g.stroke();g.strokeStyle='rgba(255,180,180,.3)';g.lineWidth=2;g.beginPath();g.arc(sx-1,sy-1,46,0,7);g.stroke();const lh=foilLogo(sx-30,sy-38,60,1.5,'#6E1420');
 T('題目不公開，換你來挑戰',W/2,oy+1066,'700 22px '+SANS,'#C9B27A','center');T('主考官',ox+130,oy+1112,'700 20px '+SANS,'#C9B27A');g.save();g.translate(ox+200,oy+1112);g.transform(1,0,-.28,1,0,0);T('林柏均',0,0,'500 36px '+SERIF,'#E9D9A8');g.restore();g.strokeStyle='rgba(201,178,122,.6)';g.lineWidth=1;g.beginPath();g.moveTo(ox+195,oy+1120);g.lineTo(ox+330,oy+1120);g.stroke();T('yeswedo.weiandyang.com',ox+cw-130,oy+1112,'600 19px '+SANS,'#9AA8C8','right');grain(10)},
// ---------- 新春賀卡 ----------
cny(){seed=31;marble();const cw=840,ch=1150,ox=(W-cw)/2,oy=90;
 shadowed(()=>{g.fillStyle='#A8182A';g.fillRect(ox,oy,cw,ch)},50,26,.42);const rg=g.createLinearGradient(ox,oy,ox+cw,oy+ch);rg.addColorStop(0,'#B71D2E');rg.addColorStop(1,'#8E1222');g.fillStyle=rg;g.fillRect(ox,oy,cw,ch);fibers(ox,oy,cw,ch,4000,'#FFD0C0');
 // blind-embossed clouds
 const cloud=(x,y,s)=>{g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.arc(0,0,30,Math.PI*.9,Math.PI*2.1);g.arc(46,-6,24,Math.PI,Math.PI*2.2);g.arc(84,4,18,Math.PI*1.1,Math.PI*2.3);g.moveTo(-28,8);g.bezierCurveTo(10,20,60,22,102,10);g.restore()};
 
 g.save();g.beginPath();g.rect(ox,oy,cw,ch);g.clip();g.globalAlpha=.08;for(let i=0;i<9;i++)for(let j=0;j<12;j++){const x=ox+40+i*100+(j%2)*50,y=oy+50+j*100;g.drawImage(tint('#F2C14E'),x-16,y-20,32,32*MASK.height/MASK.width)}g.restore();g.strokeStyle=foil(g,ox,oy,ox+cw,oy+ch);g.lineWidth=3;g.strokeRect(ox+36,oy+36,cw-72,ch-72);g.lineWidth=1.2;g.strokeRect(ox+48,oy+48,cw-96,ch-96);D._cornerOrn(ox+48,oy+48,1,1);D._cornerOrn(ox+cw-48,oy+48,-1,1);D._cornerOrn(ox+48,oy+ch-48,1,-1);D._cornerOrn(ox+cw-48,oy+ch-48,-1,-1);
 // vertical title
 ['恭','賀','新','禧'].forEach((ch2,i)=>foilText(ch2,ox+150,oy+200+i*150,'900 128px '+SERIF,'center',2.5));
 // character on cream circle
 const cx=ox+cw/2+90,cy=oy+470;D._paperCut(cx,cy,300,250);shadowed(()=>{g.beginPath();g.arc(cx,cy,250,0,7);g.fillStyle='#FBF1DC';g.fill()},20,8,.3);g.save();g.beginPath();g.arc(cx,cy,250,0,7);g.clip();fibers(cx-250,cy-250,500,500,800,'#A08050');contain(IM.av,cx-250,cy-215,500,470);g.restore();g.strokeStyle=foil(g,cx-250,cy-250,cx+250,cy+250);g.lineWidth=6;g.beginPath();g.arc(cx,cy,250,0,7);g.stroke();
 D._xiangyun(cx+170,oy+232,.8,false);D._xiangyun(cx-170,oy+700,.8,true);foilText('Happy Lunar New Year',cx,oy+858,'900 34px '+SERIF,'center',1);foilText('Good Fortune',cx,oy+940,'900 72px '+SERIF,'center',1.8);foilText('YES, WE DO!',cx,oy+1010,'900 48px '+SERIF,'center',1.3);
 T('With best wishes, '+NM,cx,oy+1056,'700 28px '+SERIF,'#F6DCA8','center');
 T('yeswedo.weiandyang.com',W/2,oy+ch-58,'600 20px '+SANS,'#F2C9A8','center');grain(10)},
// ---------- 契約書相框 ----------
contract(){seed=41;velvet('#22304F','#0E1528');const cw=900,ch=1210,ox=(W-cw)/2,oy=70;
 g.save();g.translate(W/2,oy+ch/2);g.rotate(-.01);g.translate(-W/2,-(oy+ch/2));shadowed(()=>{deckle(ox,oy,cw,ch,5);g.fillStyle='#F6F0E2';g.fill()},50,24,.55);g.save();deckle(ox,oy,cw,ch,5);g.clip();const pg=g.createRadialGradient(W/2,oy+ch*.4,100,W/2,oy+ch/2,ch*.75);pg.addColorStop(0,'#FBF7EC');pg.addColorStop(1,'#E6DAC0');g.fillStyle=pg;g.fillRect(ox,oy,cw,ch);fibers(ox,oy,cw,ch,4500,'#8A7450');
 g.globalAlpha=.07;g.drawImage(tint('#8A6A2A'),W/2-220,oy+380,440,440*MASK.height/MASK.width);g.globalAlpha=1;g.restore();
 g.strokeStyle='rgba(138,106,42,.6)';g.lineWidth=1.5;g.strokeRect(ox+40,oy+40,cw-80,ch-80);g.lineWidth=.8;g.strokeRect(ox+48,oy+48,cw-96,ch-96);
 T('CONTRACT OF FRIENDSHIP',W/2,oy+118,'700 22px '+SERIF,'#8A6A2A','center');emb('友 誼 契 約 書',W/2,oy+200,'900 74px '+SERIF,'#2A2420','center',1.2);
 // photo with gold corners
 const px=ox+110,py=oy+250,pw=cw-220,ph=460;shadowed(()=>{g.fillStyle='#FFF';g.fillRect(px-14,py-14,pw+28,ph+28)},16,6,.3);cover(IM.photo,px,py,pw,ph);
 [[px-14,py-14,1,1],[px+pw+14,py-14,-1,1],[px-14,py+ph+14,1,-1],[px+pw+14,py+ph+14,-1,-1]].forEach(([x,y,sx,sy])=>{g.save();g.translate(x,y);g.scale(sx,sy);shadowed(()=>{g.beginPath();g.moveTo(-4,-4);g.lineTo(78,-4);g.lineTo(-4,78);g.closePath();g.fillStyle=foil(g,0,0,78,78);g.fill()},6,2,.4);g.strokeStyle='rgba(255,250,220,.7)';g.lineWidth=1.5;g.beginPath();g.moveTo(8,62);g.lineTo(62,8);g.stroke();g.restore()});
 const cl=[['第一條','立約人小明與德威陽島，自即日起結為好友。'],['第二條','雙方約定有話好好說，說好的事寫下來。'],['第三條','本契約以此照片為證，永久有效。']];cl.forEach(([a,b],i)=>{T(a,ox+110,oy+800+i*58,'900 28px '+SERIF,'#8A6A2A');T(b,ox+215,oy+800+i*58,'500 28px '+SERIF,'#2A2420')});
 g.strokeStyle='#2A2420';g.lineWidth=1.2;g.beginPath();g.moveTo(ox+210,oy+1010);g.lineTo(ox+470,oy+1010);g.stroke();T('立約人',ox+110,oy+1005,'700 26px '+SERIF,'#2A2420');g.save();g.translate(ox+250,oy+1000);g.transform(1,0,-.25,1,0,0);T('小明',0,0,'500 50px '+SERIF,'#1F2E6A');g.restore();
 T('見證',ox+110,oy+1080,'700 26px '+SERIF,'#2A2420');T('德威陽島',ox+215,oy+1080,'700 30px '+SERIF,'#2A2420');T('中華民國一一五年十一月二十六日',ox+110,oy+1140,'500 24px '+SERIF,'#5A4A3A');
 inkStamp(ox+cw-210,oy+1050,92,[['有法度',.32,.12]],'#B8202C',-.2);
 T('yeswedo.weiandyang.com',ox+cw-80,oy+ch-60,'600 18px '+SANS,'#8A6A2A','right');g.restore();grain(11)},
// ---------- 金色分享章 ----------
stamp(){seed=51;velvet('#203666','#0B1430');const bx=110,bw=860;
 // lid (open, seen above)
 shadowed(()=>{rr(bx,70,bw,330,30);g.fillStyle='#14204A';g.fill()},30,10,.5);g.save();rr(bx+22,92,bw-44,286,20);g.clip();const sg=g.createLinearGradient(bx,92,bx+bw,378);sg.addColorStop(0,'#F4EEDF');sg.addColorStop(.45,'#FFFFFF');sg.addColorStop(.55,'#E8E0CE');sg.addColorStop(1,'#F8F2E4');g.fillStyle=sg;g.fillRect(bx,92,bw,286);g.strokeStyle='rgba(160,140,100,.12)';for(let k=0;k<40;k++){g.beginPath();g.moveTo(bx+k*24,92);g.quadraticCurveTo(bx+k*24+40,235,bx+k*24-10,378);g.stroke()}g.restore();
 foilLogo(W/2-60,118,120,1.5);foilText('德威陽・有法度',W/2,318,'900 40px '+SERIF,'center',1);T('WEI & YANG ISLAND ・ SHARE COLLECTION',W/2,356,'700 18px '+SERIF,'#A89060','center');T('有法度章　8 / 10',bx+bw-60,140,'900 24px '+SERIF,'#8A6A2A','right');
 // base tray
 shadowed(()=>{rr(bx,410,bw,640,30);g.fillStyle='#14204A';g.fill()},50,24,.6);g.fillStyle=foil(g,bx,404,bx+bw,412);g.fillRect(bx+20,404,bw-40,6);g.save();rr(bx+22,432,bw-44,596,20);g.clip();const vg=g.createRadialGradient(W/2,700,60,W/2,730,520);vg.addColorStop(0,'#2C4A8C');vg.addColorStop(1,'#0F1C42');g.fillStyle=vg;g.fillRect(bx,432,bw,596);fibers(bx,432,bw,596,4000,'#B8C8F0');
 const rec=g.createRadialGradient(W/2,690,200,W/2,700,268);rec.addColorStop(0,'rgba(0,0,0,.0)');rec.addColorStop(.85,'rgba(0,0,0,.45)');rec.addColorStop(1,'rgba(255,255,255,.08)');g.fillStyle=rec;g.beginPath();g.arc(W/2,700,268,0,7);g.fill();g.restore();
 D._coin(W/2,700,240);{const ord=[0,1,2,3,4,5,6,0,-1,-1];ord.forEach((b,i)=>{const x=i<5?bx+105:bx+bw-105,y=480+(i%5)*100;g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.arc(x,y,40,0,7);g.fill();if(b<0){T(String(i+1),x,y+10,'700 26px '+SERIF,'rgba(201,178,122,.4)','center');return}D._badge(x,y,b===6?36:38,b,false)})}
 // engraved plaque
 const px=W/2-200,py=962;shadowed(()=>{rr(px,py,400,56,8);g.fillStyle=foil(g,px,py,px+400,py+56);g.fill()},8,3,.45);g.strokeStyle='rgba(90,60,20,.5)';g.lineWidth=1.5;rr(px+6,py+6,388,44,6);g.stroke();emb('小明　第 8 枚　2026.11.26',W/2,py+38,'900 26px '+SERIF,'#5A3A10','center',1);
 if(!BRAND){foilText('金色分享章',W/2,1130,'900 64px '+SERIF,'center',2);T('分享一次得 1 枚・一天 1 枚・可當任何島色',W/2,1184,'700 28px '+SANS,'#D8CCA8','center');T('集滿 10 枚有法度章，到城堡 2F 本店扭一次',W/2,1224,'700 28px '+SANS,'#D8CCA8','center')}footer(1290,true);grain(9)}
};

const load2=(k,src)=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r()};i.onerror=()=>r();i.src=src});
let READY=null;function ready(){return READY||(READY=load2('logo','logo_c.png').then(()=>document.fonts.ready).then(()=>{mkMask()}))}
/* v564 節日記憶體：大畫布只在畫賀卡、日報的那一下用，畫完複製一份出去就縮回 1×1（原本一直佔約 5.6MB）；畫出來完全一樣 */function branded(k){if(C.width!==W||C.height!==H){C.width=W;C.height=H}g.setTransform(1,0,0,1,0,0);g.filter='none';g.globalAlpha=1;g.clearRect(0,0,W,H);seed=99;BRAND=0;brandBg();BRAND=1;g.save();g.translate(W/2,H/2-40);g.scale(.84,.84);g.translate(-W/2,-H/2);D[k]();g.restore();brandFooter();BRAND=0;grain(8);const o=document.createElement('canvas');o.width=W;o.height=H;o.getContext('2d').drawImage(C,0,0);C.width=1;C.height=1;return o}
export async function drawNews(nw,photoUrl,name){await ready();IM.photo=null;if(photoUrl)await load2('photo',photoUrl);if(!IM.photo){const c=document.createElement('canvas');c.width=600;c.height=470;const x=c.getContext('2d');const gr=x.createLinearGradient(0,0,0,470);gr.addColorStop(0,'#6FB6EC');gr.addColorStop(1,'#CFE9FA');x.fillStyle=gr;x.fillRect(0,0,600,470);IM.photo=c}NM=name||'Lawlander';NW=nw;return branded('news')}
export async function drawCny(kind,avUrl,name,gz){await ready();IM.av=null;if(avUrl)await load2('av',avUrl);if(!IM.av){IM.av=document.createElement('canvas')}NM=name||'Lawlander';GZ=gz;return branded(kind==='cny2'?'cny2':'cny')}
