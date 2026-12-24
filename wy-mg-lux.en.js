import * as THREE from 'three';import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
/* v563 同樣尺寸的球、圓環只做一份大家共用（形狀完全相同），進知識島時少產生大量暫時記憶體 */const _CG=new Map();const _cg=(C,...a)=>{const k=C.name+'|'+a.join(',');let g=_CG.get(k);if(!g){g=new C(...a);_CG.set(k,g)}return g};
export const cvs=(w,h,f)=>globalThis.WYB?WYB.cvs(w,h,f):(c=>{c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c})(document.createElement('canvas'));
export const T=(c,srgb=true)=>{const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
let rs=7;export const rn=()=>(rs=(rs*16807)%2147483647)/2147483647;
let sc=null;export const setScene=s=>{sc=s};
const GOLD=new THREE.MeshStandardMaterial({color:'#F2C870',metalness:.72,roughness:.26,emissive:'#6A4808',emissiveIntensity:.35});
const GOLDD=new THREE.MeshStandardMaterial({color:'#C9963C',metalness:1,roughness:.3});
const add=(g,m,x=0,y=0,z=0,p=sc)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
const EM=(c,i)=>new THREE.MeshStandardMaterial({color:c,emissive:new THREE.Color(c),emissiveIntensity:i});
const marble=(base,vein)=>cvs(1024,1024,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<70;i++){g.strokeStyle=vein.replace('A',(.06+rn()*.2).toFixed(2));g.lineWidth=.6+rn()*2.5;g.beginPath();let x=rn()*w,y=rn()*h;g.moveTo(x,y);for(let k=0;k<8;k++){x+=(rn()-.5)*220;y+=(rn()-.5)*120;g.lineTo(x,y)}g.stroke()}});
function filigree(g,w,h,col,lw=1){g.strokeStyle=col;g.fillStyle=col;g.lineCap='round';g.lineJoin='round';
 const L=x=>g.lineWidth=x*lw;
 L(14);g.strokeRect(40,40,w-80,h-80);L(5);g.strokeRect(70,70,w-140,h-140);
 // corner scrolls
 for(const [x,y,sx,sy] of[[70,70,1,1],[w-70,70,-1,1],[70,h-70,1,-1],[w-70,h-70,-1,-1]]){g.save();g.translate(x,y);g.scale(sx,sy);
  L(9);g.beginPath();g.moveTo(10,190);g.bezierCurveTo(10,60,60,10,190,10);g.stroke();
  L(6);for(const s of[1,-1]){g.save();if(s<0){g.rotate(Math.PI/2);g.scale(1,-1)}g.beginPath();g.moveTo(30,150);g.bezierCurveTo(40,90,80,70,120,90);g.bezierCurveTo(150,105,140,140,115,138);g.bezierCurveTo(95,136,95,115,110,112);g.stroke();
   g.beginPath();g.ellipse(160,40,26,10,-.4,0,7);g.fill();g.restore()}
  g.beginPath();g.arc(62,62,26,0,7);L(6);g.stroke();g.beginPath();g.arc(62,62,10,0,7);g.fill();g.restore()}
 // central compass star
 g.save();g.translate(w/2,h/2);L(8);g.beginPath();g.arc(0,0,230,0,7);g.stroke();L(4);g.beginPath();g.arc(0,0,205,0,7);g.stroke();g.beginPath();g.arc(0,0,150,0,7);g.stroke();
 for(let k=0;k<72;k++){g.save();g.rotate(k*Math.PI/36);L(k%6?2:4);g.beginPath();g.moveTo(0,-205);g.lineTo(0,k%6?-218:-228);g.stroke();g.restore()}
 const star=(R,r0,n,rot)=>{g.beginPath();for(let k=0;k<n*2;k++){const a=k*Math.PI/n+rot;const rr=k%2?r0:R;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath()};
 L(5);star(300,46,4,-Math.PI/2);g.stroke();star(190,40,4,-Math.PI/2+Math.PI/4);g.stroke();L(3);star(120,30,8,-Math.PI/2);g.stroke();
 g.beginPath();g.arc(0,0,64,0,7);L(7);g.stroke();g.restore();
 L(4);for(const yy of[190,h-190]){g.beginPath();g.moveTo(200,yy);g.lineTo(w-200,yy);g.stroke();for(let k=0;k<5;k++){g.beginPath();g.arc(w/2+(k-2)*60,yy,6,0,7);g.fill()}}}
let _covS=null;function coverMaps(leatherA,leatherB){const w=1024,h=1360;
 const color=cvs(w,h,(g)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,leatherA);gr.addColorStop(1,leatherB);g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<5000;i++){g.fillStyle=`rgba(${rn()<.5?0:255},${rn()<.5?0:255},${rn()<.5?0:255},${rn()*.05})`;g.fillRect(rn()*w,rn()*h,2+rn()*3,2+rn()*3)}
  for(let i=0;i<40;i++){g.strokeStyle=`rgba(0,0,0,${rn()*.18})`;g.lineWidth=1+rn()*2;g.beginPath();let x=rn()*w,y=rn()*h;g.moveTo(x,y);for(let k=0;k<5;k++){x+=(rn()-.5)*120;y+=(rn()-.5)*120;g.lineTo(x,y)}g.stroke()}
  const gg=g.createLinearGradient(0,0,w,h);gg.addColorStop(0,'#FFE7A6');gg.addColorStop(.5,'#E2AE4E');gg.addColorStop(1,'#FFD889');filigree(g,w,h,gg)});
 /* 12-08：金屬、粗糙、凹凸三張只跟花紋有關、跟皮革顏色無關，所有書共用一份（原本每本書各畫各載一份），外觀不變 */
 if(!_covS){ const mask=cvs(w,h,(g)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);filigree(g,w,h,'#fff')});  const bump=cvs(w,h,(g)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.filter='blur(3px)';g.drawImage(mask,0,0)});  /* 12-07 晚：原本多畫一張沒有用到的圖（rough），拿掉，外觀不變 */  /* metalness: mask; roughness: leather .75 gold .25 */  const roughC=cvs(w,h,(g)=>{g.fillStyle='rgb(190,190,190)';g.fillRect(0,0,w,h);const m=mask.getContext('2d').getImageData(0,0,w,h);const id=g.getImageData(0,0,w,h);for(let i=0;i<w*h;i++){const v=m.data[i*4]/255;const R=190*(1-v)+55*v;id.data[i*4]=id.data[i*4+1]=id.data[i*4+2]=R}g.putImageData(id,0,0)});  _covS={m:T(mask,false),r:T(roughC,false),b:T(bump,false)}}
 return new THREE.MeshPhysicalMaterial({map:T(color),metalnessMap:_covS.m,metalness:1,roughnessMap:_covS.r,roughness:1,bumpMap:_covS.b,bumpScale:8,clearcoat:.1,clearcoatRoughness:.6,envMapIntensity:.45})}
const pageSide=T(cvs(64,512,(g,w,h)=>{g.fillStyle='#EBDDBE';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=3){g.fillStyle=`rgba(120,90,50,${.15+rn()*.2})`;g.fillRect(0,y,w,1)}}));
const pageEdge=new THREE.MeshStandardMaterial({map:pageSide,roughness:.8});
const gildEdge=new THREE.MeshStandardMaterial({color:'#F2DDA8',metalness:.45,roughness:.4,map:pageSide});
const ribbonT=T(cvs(256,900,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#0E5C66');gr.addColorStop(.5,'#2AA3B0');gr.addColorStop(1,'#0E5C66');g.fillStyle=gr;g.fillRect(0,0,w,h);g.strokeStyle='#F0C46A';g.lineWidth=8;g.strokeRect(14,0,w-28,h-60);
 g.fillStyle='#000';g.globalCompositeOperation='destination-out';g.beginPath();g.moveTo(0,h);g.lineTo(w/2,h-90);g.lineTo(w,h);g.fill();g.globalCompositeOperation='source-over';
 g.fillStyle='#F6D58A';g.font='900 92px WYRound,serif';g.textAlign='center';g.fillText('WY',w/2,h-250);g.strokeStyle='#F6D58A';g.lineWidth=5;for(const s of[-1,1]){for(let k=0;k<7;k++){const a=Math.PI/2+s*(.4+k*.27);const x=w/2+Math.cos(a)*95,y=h-280+Math.sin(a)*-95;g.beginPath();g.ellipse(x,y,15,7,a,0,7);g.stroke()}}}));
const _cov={};function grimoire(leatherA,leatherB,gemC){const B=new THREE.Group();const W2=3.0,D2=4.0,TH=1.15;
 const cov=_cov[leatherA]||(_cov[leatherA]=coverMaps(leatherA,leatherB));const side=new THREE.MeshStandardMaterial({color:leatherB,roughness:.75,envMapIntensity:.35});
 // covers
 add(new RoundedBoxGeometry(W2+.18,.14,D2+.18,4,.05),[side,side,cov,side,side,side],0,TH-.07,0,B);
 add(new RoundedBoxGeometry(W2+.18,.14,D2+.18,4,.05),[side,side,side,cov,side,side],0,.07,0,B);
 // page block
 add(new THREE.BoxGeometry(W2-.08,TH-.26,D2-.1),[gildEdge,pageEdge,pageEdge,pageEdge,gildEdge,gildEdge],.03,TH/2,0,B);
 // spine
 const sp=add(new THREE.CylinderGeometry(TH/2+.02,TH/2+.02,D2+.18,40),side,-W2/2+.05,TH/2,0,B);sp.rotation.x=Math.PI/2;
 for(const zz of[-1.45,-.5,.5,1.45]){const t=add(_cg(THREE.TorusGeometry,TH/2+.04,.045,10,40),GOLD,-W2/2+.05,TH/2,zz,B)}
 // 3D corner protectors
 const cs=new THREE.Shape();cs.moveTo(0,0);cs.lineTo(.62,0);cs.quadraticCurveTo(.35,.12,.2,.2);cs.quadraticCurveTo(.12,.35,0,.62);cs.closePath();
 const cg=new THREE.ExtrudeGeometry(cs,{depth:.04,bevelEnabled:true,bevelSize:.025,bevelThickness:.02,bevelSegments:3});
 
 // gem
 const gem=add(new THREE.OctahedronGeometry(.32,0),new THREE.MeshPhysicalMaterial({color:gemC,metalness:0,roughness:0,transmission:.85,thickness:.6,ior:2.2,iridescence:1,clearcoat:1,emissive:new THREE.Color(gemC),emissiveIntensity:.25}),0,TH+.1,0,B);gem.scale.set(1,.45,1);gem.rotation.y=.4;
 add(_cg(THREE.TorusGeometry,.36,.05,10,40),GOLD,0,TH+.03,0,B).rotation.x=Math.PI/2;
 // ribbon
 const rg=new THREE.PlaneGeometry(.48,1.8,1,24);const P=rg.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i);P.setZ(i,Math.max(0,-y)*Math.max(0,-y)*.25)}rg.computeVertexNormals();
 const rb=add(rg,new THREE.MeshPhysicalMaterial({map:ribbonT,transparent:true,side:THREE.DoubleSide,roughness:.35,sheen:1,sheenColor:new THREE.Color('#9FF0F5')}),.35,TH/2-.6,D2/2+.12,B);rb.rotation.x=-.25;
 return B}



const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.5},o));

// ---------- gold-embroidered material ----------
function goldMat(w,h,base,draw,opt={}){
 const color=cvs(w,h,(g)=>{base(g,w,h);const gg=g.createLinearGradient(0,0,w,h);gg.addColorStop(0,'#FFE7A6');gg.addColorStop(.5,'#E2AE4E');gg.addColorStop(1,'#FFD889');draw(g,w,h,gg)});
 const mask=cvs(w,h,(g)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);draw(g,w,h,'#fff')});
 const rough=cvs(w,h,(g)=>{g.drawImage(mask,0,0);const id=g.getImageData(0,0,w,h);for(let i=0;i<w*h;i++){const v=id.data[i*4]/255;const R=(opt.r0||200)*(1-v)+60*v;id.data[i*4]=id.data[i*4+1]=id.data[i*4+2]=R}g.putImageData(id,0,0)});
 const bump=cvs(w,h,(g)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.filter='blur(2px)';g.drawImage(mask,0,0)});
 return new THREE.MeshPhysicalMaterial(Object.assign({map:T(color),metalnessMap:T(mask,false),metalness:1,roughnessMap:T(rough,false),roughness:1,bumpMap:T(bump,false),bumpScale:2,sheen:.6,sheenColor:new THREE.Color('#7FE0E8'),envMapIntensity:.6},opt.mat||{}))}
const scroll=(g,x,y,s,lw,flip=1)=>{g.save();g.translate(x,y);g.scale(s*flip,s);g.lineWidth=lw/s;g.beginPath();g.moveTo(-40,0);g.bezierCurveTo(-30,-26,-6,-30,4,-14);g.bezierCurveTo(12,-2,0,8,-8,2);g.stroke();g.beginPath();g.moveTo(-40,0);g.bezierCurveTo(-30,24,0,30,14,16);g.bezierCurveTo(26,4,40,6,44,-4);g.stroke();g.beginPath();g.ellipse(26,-18,9,4,-.5,0,7);g.fill();g.beginPath();g.ellipse(-14,22,8,3.5,.4,0,7);g.fill();g.restore()};
const star4=(g,x,y,R)=>{g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,r=k%2?R*.28:R;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.closePath();g.fill()};
const vine=(g,x0,y0,y1,lw)=>{g.lineWidth=lw;g.beginPath();for(let y=y0;y<=y1;y+=4)g.lineTo(x0+Math.sin(y/22)*14,y);g.stroke();for(let y=y0+20;y<y1;y+=44){const sd=(Math.floor(y/44)%2)?1:-1;scroll(g,x0+sd*20,y,.55,lw,sd)}};
// ---------- ornate bookcase (3F-level luxury) ----------
const bookT=(seed,h=1024)=>{rs=seed;return T(cvs(256,h,(g,w,H)=>{g.fillStyle='#2A160E';g.fillRect(0,0,w,H);const C=['#8A2A3C','#2A6B52','#2F4C8E','#663384','#1C7480','#9A5E26','#A83636','#3E7C66','#C9963C'];
 for(let y=12;y<H-10;y+=96){g.fillStyle='#1A0D07';g.fillRect(0,y,w,90);let x=8;while(x<w-12){const bw=11+rn()*15,bh=56+rn()*26;const c=C[(rn()*C.length)|0];g.fillStyle=c;g.fillRect(x,y+84-bh,bw,bh);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+bw-3,y+84-bh,3,bh);
  g.fillStyle='rgba(236,198,110,.9)';g.fillRect(x+2,y+84-bh+8,bw-4,2);g.fillRect(x+2,y+80,bw-4,2);if(rn()<.5){g.fillRect(x+3,y+84-bh+20,bw-6,6)}x+=bw+1+(rn()<.06?14:0)}
  const gg=g.createLinearGradient(0,y+84,0,y+96);gg.addColorStop(0,'#F0C46A');gg.addColorStop(1,'#8A5A14');g.fillStyle=gg;g.fillRect(0,y+84,w,10)}}))};
let _bcM=null;const bcMats=()=>{if(_bcM)return _bcM;const wood=new THREE.MeshStandardMaterial({color:'#6A3C22',roughness:.38,metalness:.05});
 const arch=goldMat(512,512,(g,w,h)=>{const gr=g.createRadialGradient(w/2,h,20,w/2,h,h);gr.addColorStop(0,'#1F6F7A');gr.addColorStop(1,'#0B2F3A');g.fillStyle=gr;g.fillRect(0,0,w,h)},(g,w,h,c)=>{g.strokeStyle=c;g.fillStyle=c;g.lineCap='round';g.save();g.translate(w/2,h);for(const r of[120,200,300,420]){g.lineWidth=r===420?10:5;g.beginPath();g.arc(0,0,r,Math.PI,0);g.stroke()}for(let k=0;k<17;k++){const a=Math.PI+k/16*Math.PI;g.lineWidth=k%2?3:6;g.beginPath();g.moveTo(Math.cos(a)*120,Math.sin(a)*120);g.lineTo(Math.cos(a)*(k%2?290:410),Math.sin(a)*(k%2?290:410));g.stroke()}for(let k=0;k<9;k++){const a=Math.PI+(k+.5)/9*Math.PI;star4(g,Math.cos(a)*250,Math.sin(a)*250,14)}g.restore();for(let x=60;x<w;x+=130){scroll(g,x,h-30,.9,6,1)}},{mat:{sheen:0}});
 const pil=goldMat(128,1024,(g,w,h)=>{g.fillStyle='#5A311B';g.fillRect(0,0,w,h)},(g,w,h,c)=>{g.strokeStyle=c;g.fillStyle=c;g.lineCap='round';g.lineWidth=8;g.strokeRect(10,10,w-20,h-20);vine(g,w/2,40,h-40,6)},{mat:{sheen:0}});
 const frieze=goldMat(1024,64,(g,w,h)=>{g.fillStyle='#4A2614';g.fillRect(0,0,w,h)},(g,w,h,c)=>{g.strokeStyle=c;g.fillStyle=c;g.lineWidth=5;g.beginPath();g.moveTo(0,6);g.lineTo(w,6);g.moveTo(0,h-6);g.lineTo(w,h-6);g.stroke();for(let x=30;x<w;x+=64){scroll(g,x,h/2,.45,5,1)}},{mat:{sheen:0}});
 /* 12-09 陳老闆：書櫃省記憶體：原本同一張書本圖畫兩次（顏色圖、發光圖各一張），改成同一張共用，畫面不變 */const bks=[1,2,3,4].map(sd=>{const bt=bookT(sd);return new THREE.MeshStandardMaterial({map:bt,roughness:.6,emissive:new THREE.Color('#FFD9A0'),emissiveMap:bt,emissiveIntensity:.12})});
 return _bcM={wood,arch,pil,frieze,bks,dark:new THREE.MeshStandardMaterial({color:'#3A1F10',roughness:.5})}};
function bookcase(w=4.6,h=16,seed=1){const G=new THREE.Group();const Mt=bcMats();const wood=Mt.wood,dark=Mt.dark;
 add(new THREE.BoxGeometry(w,h,.9),[wood,wood,wood,wood,Mt.bks[(seed-1)%4],wood],0,h/2,0,G);
 const cs=new THREE.Shape();cs.moveTo(-w/2-.3,0);cs.lineTo(w/2+.3,0);cs.lineTo(w/2+.3,.6);cs.absarc(0,.6,w/2+.3,0,Math.PI,false);cs.closePath();add(new THREE.ExtrudeGeometry(cs,{depth:1.1,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:2,curveSegments:24}),wood,0,h,-.55,G);
 const ca=new THREE.Shape();ca.moveTo(-w/2+.1,0);ca.lineTo(w/2-.1,0);ca.lineTo(w/2-.1,.6);ca.absarc(0,.6,w/2-.1,0,Math.PI,false);ca.closePath();const cag=new THREE.ShapeGeometry(ca,24);{const P=cag.attributes.position,U=cag.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,(P.getX(i)+(w/2-.1))/(w-.2),P.getY(i)/(w/2+.5))}add(cag,Mt.arch,0,h+.02,.62,G);
 add(_cg(THREE.TorusGeometry,w/2-.05,.08,10,48,Math.PI),GOLD,0,h+.62,.62,G);add(_cg(THREE.TorusGeometry,w/2+.32,.1,10,48,Math.PI),GOLD,0,h+.6,.6,G);
 for(let k=0;k<13;k++){const a=k/12*Math.PI;add(_cg(THREE.SphereGeometry,.06,8,6),GOLD,Math.cos(a)*(w/2+.32),h+.6+Math.sin(a)*(w/2+.32),.72,G)}
 add(_cg(THREE.SphereGeometry,.3,24,16),new THREE.MeshPhysicalMaterial({color:'#7FE6F0',roughness:0,clearcoat:1,emissive:new THREE.Color('#3FC6D6'),emissiveIntensity:.5}),0,h+.68,.66,G);add(_cg(THREE.TorusGeometry,.36,.05,8,32),GOLD,0,h+.68,.66,G);
 // crown finial
 add(_cg(THREE.SphereGeometry,.22,16,12),GOLD,0,h+w/2+1.0,0,G);add(new THREE.ConeGeometry(.12,.6,12),GOLD,0,h+w/2+1.45,0,G);
 // frieze band + shelf gold lips
 const fz=add(new THREE.PlaneGeometry(w+.6,.45),Mt.frieze,0,h-.05,.47,G);
 for(const sx of[-1,1]){add(new THREE.BoxGeometry(.46,h,.3),Mt.pil,sx*(w/2+.14),h/2,.42,G);for(const yy of[.4,h-.4])add(new THREE.BoxGeometry(.66,.34,.46),GOLD,sx*(w/2+.14),yy,.45,G);add(_cg(THREE.SphereGeometry,.22,16,12),GOLD,sx*(w/2+.14),h+.32,.5,G);
  const lamp=add(_cg(THREE.SphereGeometry,.14,14,10),new THREE.MeshStandardMaterial({color:'#FFE7A0',emissive:new THREE.Color('#FFC86A'),emissiveIntensity:1.3}),sx*(w/2+.14),h*.62,.78,G);add(_cg(THREE.TorusGeometry,.18,.025,6,20),GOLD,sx*(w/2+.14),h*.62,.78,G)}
 add(new THREE.BoxGeometry(w+.9,.5,1.3),dark,0,.25,0,G);add(new THREE.BoxGeometry(w+1,.08,1.35),GOLD,0,.52,0,G);
 return G}
// ---------- Hamtaro wizard ----------
import {buildChibi} from './chibi-avatar.en.js?v=944e';
function hamtaro(){const H=new THREE.Group();const ch=buildChibi(THREE,{name:'Prince Hamlet',gender:'male',skinHex:'#F6D3BC',hairHex:'#1F1A1C',hair:'bowl',noAhoge:true,face:{eyeType:'bean',eyeW:1.55,eyeH:1.05,browThick:0.022,browTilt:0.02,browY:0.0,mouth:'fang',lashes:false,browColor:'#1F1A1C'},fit:{top:'#16656F',bottom:'#16656F',shoes:'#3A2414',logo:'#D4AF5A'}}).group;H.add(ch);
 const trim=GOLD;const teal=(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0E4E58');gr.addColorStop(1,'#167380');g.fillStyle=gr;g.fillRect(0,0,w,h);};
 const robeM=goldMat(1024,1024,teal,(g,w,h,c)=>{g.strokeStyle=c;g.fillStyle=c;g.lineCap='round';
  // hem band (canvas top = hem)
  g.lineWidth=10;g.beginPath();g.moveTo(0,22);g.lineTo(w,22);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(0,44);g.lineTo(w,44);g.stroke();g.beginPath();g.moveTo(0,150);g.lineTo(w,150);g.stroke();g.lineWidth=7;g.beginPath();g.moveTo(0,166);g.lineTo(w,166);g.stroke();
  for(let x=30;x<w;x+=110){scroll(g,x,96,1.1,8,1);scroll(g,x+55,96,1.1,8,-1);star4(g,x+27,96,16)}
  for(let x=0;x<w;x+=43){g.beginPath();g.arc(x,186,4,0,7);g.fill()}
  // constellations + sprinkled stars body
  g.lineWidth=4;for(let k=0;k<9;k++){const cx=40+rn()*(w-80),cy=260+rn()*560;let px=cx,py=cy;g.beginPath();g.moveTo(px,py);const pts=[[px,py]];for(let n=0;n<4;n++){px+=(rn()-.5)*90;py+=(rn()-.5)*70;g.lineTo(px,py);pts.push([px,py])}g.stroke();pts.forEach(([x,y],n)=>star4(g,x,y,n?10:16))}
  for(let i=0;i<50;i++){g.beginPath();g.arc(rn()*w,240+rn()*620,3+rn()*2,0,7);g.fill()}
  // front opening bands with vine
  for(const x0 of[26,w-26]){g.lineWidth=6;g.beginPath();g.moveTo(x0+(x0<w/2?24:-24),0);g.lineTo(x0+(x0<w/2?24:-24),h);g.stroke();vine(g,x0,170,h-60,7)}
  // side panels
  for(const x0 of[w*.25,w*.5,w*.75]){vine(g,x0,200,h-220,5.5)}
  // collar band (canvas bottom = neck)
  g.lineWidth=8;g.beginPath();g.moveTo(0,h-40);g.lineTo(w,h-40);g.stroke();for(let x=20;x<w;x+=60)star4(g,x,h-70,10)},{mat:{side:THREE.DoubleSide}});
 // floor-length robe bell (body y 0..0.76, head from 0.47)
 const prof=[new THREE.Vector2(.001,.74)];for(let i=0;i<=24;i++){const t=i/24;prof.push(new THREE.Vector2(.24+t*t*.22+Math.sin(t*14)*.004,.74-t*.73))}prof.push(new THREE.Vector2(.001,.01));add(new THREE.LatheGeometry(prof,48),robeM,0,0,0,H);
 add(_cg(THREE.TorusGeometry,.46,.022,8,48),trim,0,.02,0,H).rotation.x=Math.PI/2;add(_cg(THREE.TorusGeometry,.43,.01,8,48),trim,0,.08,0,H).rotation.x=Math.PI/2;
 // embroidered stars on hem
 // front panel gold band + buttons
 const band=add(new THREE.BoxGeometry(.05,.62,.012),trim,0,.38,.33,H);band.rotation.x=-.3;for(let k=0;k<4;k++)add(_cg(THREE.SphereGeometry,.024,10,8),trim,0,.62-k*.13,.27+k*.035,H);
 // sleeves with gold cuffs
 for(const sx of[-1,1]){const sl=add(new THREE.CylinderGeometry(.08,.13,.3,16,1,true),robeM,sx*.3,.48,0,H);sl.rotation.z=sx*.55;add(_cg(THREE.TorusGeometry,.125,.015,8,24),trim,sx*.37,.36,0,H).rotation.set(Math.PI/2,0,sx*.55)}
 // short capelet with champagne lining + gold edge
 const capeM=goldMat(1024,512,(g,w,h)=>{g.fillStyle='#0B434C';g.fillRect(0,0,w,h)},(g,w,h,c)=>{g.strokeStyle=c;g.fillStyle=c;g.lineCap='round';g.lineWidth=12;g.beginPath();g.moveTo(0,h-14);g.lineTo(w,h-14);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(0,h-40);g.lineTo(w,h-40);g.stroke();g.beginPath();g.moveTo(0,h-150);g.lineTo(w,h-150);g.stroke();
  for(let x=20;x<w;x+=64){scroll(g,x,h-95,.75,4,1);scroll(g,x+32,h-95,.75,4,-1)}for(let x=0;x<w;x+=32){g.beginPath();g.moveTo(x,h-14);g.lineTo(x+16,h);g.lineTo(x+32,h-14);g.fill()}
  for(let i=0;i<60;i++)star4(g,rn()*w,20+rn()*(h-200),4+rn()*6)});
 const cp=add(_cg(THREE.SphereGeometry,.4,48,12,0,Math.PI*2,Math.PI*.38,Math.PI*.22),capeM,0,.78,0,H);
 const cpIn=add(_cg(THREE.SphereGeometry,.395,40,12,0,Math.PI*2,Math.PI*.38,Math.PI*.22),new THREE.MeshStandardMaterial({color:'#EAD2A0',roughness:.4,metalness:.3,side:THREE.BackSide}),0,.78,0,H);
 const yE=.78+.4*Math.cos(Math.PI*.6),rE=.4*Math.sin(Math.PI*.6);add(_cg(THREE.TorusGeometry,rE,.018,8,48),trim,0,yE,0,H).rotation.x=Math.PI/2;
 for(let k=0;k<11;k++){const a=-.9+k*.18;const yy=.62-Math.cos(a*1.6)*-.0-.06*(1-Math.abs(a)/0.9);add(_cg(THREE.TorusGeometry,.016,.006,6,12),GOLD,Math.sin(a)*.33,.58+Math.abs(a)*.04-.04,Math.cos(a)*.33,H).rotation.y=a+(k%2)*Math.PI/2}
 for(const sx of[-1,1]){add(_cg(THREE.SphereGeometry,.045,14,10),GOLD,sx*.3,.6,.18,H);for(let k=0;k<5;k++){const tg=add(new THREE.CylinderGeometry(.006,.006,.1,5),GOLD,sx*(.3+(k-2)*.012),.53,.19,H)}}
 // high collar + star brooch
 add(new THREE.CylinderGeometry(.24,.2,.1,28,1,true),trim,0,.58,0,H);
 add(new THREE.OctahedronGeometry(.05),new THREE.MeshPhysicalMaterial({color:'#7FE6F0',roughness:0,clearcoat:1,emissive:new THREE.Color('#3FC6D6'),emissiveIntensity:.4}),0,.6,.27,H);
 // beret on hair
 const BG=new THREE.Group();BG.position.set(.04,1.6,-.12);BG.rotation.z=-.14;BG.rotation.x=-.12;H.add(BG);
 const ber=add(_cg(THREE.SphereGeometry,.64,36,14,0,Math.PI*2,0,Math.PI/2),new THREE.MeshPhysicalMaterial({color:'#0E4C55',roughness:.6,sheen:1,sheenColor:new THREE.Color('#5FD6E0')}),0,0,0,BG);ber.scale.set(1.12,.78,1.12);
 add(_cg(THREE.TorusGeometry,.71,.035,10,56),trim,0,.01,0,BG).rotation.x=Math.PI/2;add(_cg(THREE.SphereGeometry,.06,12,8),trim,0,.5,0,BG);
 add(_cg(THREE.TorusGeometry,.66,.012,6,56),GOLD,0,.06,0,BG).rotation.x=Math.PI/2;
 for(let k=0;k<16;k++){const a=k/16*Math.PI*2;add(_cg(THREE.SphereGeometry,.018,8,6),GOLD,Math.cos(a)*.71,.012,Math.sin(a)*.71,BG)}
 // hanging charm from left brim
 const CH=new THREE.Group();CH.position.set(-.3,.2,.78);CH.rotation.set(-.35,-.38,0);BG.add(CH);
 const SUN=new THREE.Group();SUN.position.set(0,0,.03);SUN.scale.setScalar(2.1);CH.add(SUN);
 const sh=new THREE.Shape();for(let k=0;k<24;k++){const a=k*Math.PI/12-Math.PI/2,r=k%2?.05:.085;sh[k?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}sh.closePath();
 add(new THREE.ExtrudeGeometry(sh,{depth:.014,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:1}),GOLD,0,0,-.007,SUN);
 add(new THREE.CylinderGeometry(.045,.045,.03,20),GOLD,0,0,0,SUN).rotation.x=Math.PI/2;
 const sg=add(_cg(THREE.SphereGeometry,.032,16,12),new THREE.MeshPhysicalMaterial({color:'#FFB347',roughness:0,clearcoat:1,emissive:new THREE.Color('#FF9A2E'),emissiveIntensity:.4}),0,0,.02,SUN);sg.scale.z=.6;
 // quill wand
 const q=new THREE.Group();q.position.set(.44,.5,.2);q.rotation.z=-.4;q.scale.setScalar(.7);H.add(q);add(new THREE.CylinderGeometry(.015,.03,.75,8),GOLD,0,.2,0,q);const fe=add(_cg(THREE.SphereGeometry,.18,12,8),M('#FFF6E0',{roughness:.7}),0,.6,0,q);fe.scale.set(.35,1.5,.15);
 H.userData.chibi=ch;return H}
// ---------- star disk (layered, ornate) ----------
const diskTex=(seed,mode)=>{rs=seed;return T(cvs(1024,1024,(g,w,h)=>{g.clearRect(0,0,w,h);g.translate(w/2,h/2);const G='#F0C46A',G2='rgba(240,196,106,.7)',C='#7FE6F0';
 const ring=(r,lw,c=G)=>{g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.arc(0,0,r,0,7);g.stroke()};
 if(mode===0){ring(505,10);ring(490,2);ring(440,4);ring(425,1.5);for(let k=0;k<360;k++){g.save();g.rotate(k*Math.PI/180);g.strokeStyle=G2;g.lineWidth=k%10?1:3;g.beginPath();g.moveTo(0,-440);g.lineTo(0,k%10?-450:-470);g.stroke();g.restore()}
  g.fillStyle=G;g.font='700 34px WYRound,serif';g.textAlign='center';const R=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];const RU='ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';for(let k=0;k<48;k++){g.save();g.rotate(k*Math.PI/24);g.fillText(RU[k%RU.length],0,-477);g.restore()}
  ring(330,3);ring(300,1.5);for(let k=0;k<12;k++){g.save();g.rotate(k*Math.PI/6);g.strokeStyle=G;g.lineWidth=2;g.beginPath();g.moveTo(0,-300);g.lineTo(0,-425);g.stroke();g.beginPath();g.arc(0,-362,26,0,7);g.stroke();g.restore()}}
 if(mode===1){ring(290,6,C);ring(270,1.5,C);const star=(R,r0,n,rot)=>{g.beginPath();for(let k=0;k<n*2;k++){const a=k*Math.PI/n+rot;const rr=k%2?r0:R;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.stroke()};g.strokeStyle=C;g.lineWidth=4;star(270,60,8,0);g.strokeStyle=G;g.lineWidth=2.5;star(240,50,8,Math.PI/8);
  g.strokeStyle=G2;g.lineWidth=1.2;for(let k=0;k<40;k++){const a=rn()*6.28,b=a+rn()*.6,r1=150+rn()*110,r2=150+rn()*110;g.beginPath();g.moveTo(Math.cos(a)*r1,Math.sin(a)*r1);g.lineTo(Math.cos(b)*r2,Math.sin(b)*r2);g.stroke();g.fillStyle='#FFF3C4';g.beginPath();g.arc(Math.cos(a)*r1,Math.sin(a)*r1,3,0,7);g.fill()}}
 if(mode===2){ring(160,5);ring(140,2);for(let k=0;k<6;k++){g.save();g.rotate(k*Math.PI/3);g.strokeStyle=G;g.lineWidth=3;g.beginPath();g.moveTo(0,-140);g.lineTo(121,70);g.stroke();g.restore()}ring(80,3,C)}}))};
function gemGeo(r=.5,h=1.6,n=10){const P=[new THREE.Vector2(0,-h*.55),new THREE.Vector2(r*.55,-h*.3),new THREE.Vector2(r,0),new THREE.Vector2(r*.92,h*.12),new THREE.Vector2(r*.5,h*.38),new THREE.Vector2(0,h*.45)];const g=new THREE.LatheGeometry(P,n);return g.toNonIndexed()}
const gemMat=(c='#9FE8FF',e='#3FC6D6')=>{const m=new THREE.MeshPhysicalMaterial({color:c,roughness:.02,metalness:.1,clearcoat:1,iridescence:.6,iridescenceIOR:1.4,emissive:new THREE.Color(e),emissiveIntensity:.35,flatShading:true});return m};
function ornateCrystal(s=1){const G=new THREE.Group();const gg=gemGeo(.5,1.7,10);gg.computeVertexNormals();add(gg,gemMat(),0,0,0,G);
 // gold caps with filigree spikes
 const cap=(y,dir)=>{const c=new THREE.Group();c.position.y=y;c.scale.y=dir;G.add(c);add(new THREE.ConeGeometry(.2,.32,10),GOLD,0,.16,0,c);add(_cg(THREE.TorusGeometry,.22,.035,8,24),GOLD,0,0,0,c).rotation.x=Math.PI/2;for(let k=0;k<8;k++){const a=k/8*Math.PI*2;const sp=add(new THREE.ConeGeometry(.03,.22,6),GOLD,Math.cos(a)*.24,.06,Math.sin(a)*.24,c);sp.rotation.set(Math.sin(a)*.9,0,-Math.cos(a)*.9)}add(_cg(THREE.SphereGeometry,.06,12,8),GOLD,0,.36,0,c);add(new THREE.ConeGeometry(.035,.3,8),GOLD,0,.55,0,c)};
 cap(.78,1);cap(-.94,-1);
 // armillary rings
 const R=[];for(const [r,tx,tz] of[[.95,.3,0],[1.1,-.5,.6],[1.25,1.2,-.3]]){const rg=new THREE.Group();rg.rotation.set(tx,0,tz);G.add(rg);add(_cg(THREE.TorusGeometry,r,.03,10,96),GOLD,0,0,0,rg);add(_cg(THREE.TorusGeometry,r,.008,6,96),GOLD,0,.045,0,rg).scale.set(1,1,1);for(let k=0;k<4;k++){const a=k*Math.PI/2;const b=add(new THREE.OctahedronGeometry(.055),gemMat(k%2?'#FFE7A0':'#9FE8FF','#C9963C'),Math.cos(a)*r,Math.sin(a)*r,0,rg)}for(let k=0;k<24;k++){const a=k/24*Math.PI*2;add(new THREE.BoxGeometry(.012,.06,.02),GOLD,Math.cos(a)*(r+.04),Math.sin(a)*(r+.04),0,rg).rotation.z=a+Math.PI/2}R.push(rg)}
 G.userData.rings=R;G.scale.setScalar(s);return G}
function crystalLantern(c){const G=new THREE.Group();const lg=gemGeo(.13,.42,8);lg.computeVertexNormals();add(lg,gemMat(c,c),0,0,0,G);for(let k=0;k<4;k++){const t=add(_cg(THREE.TorusGeometry,.2,.012,6,32),GOLD,0,0,0,G);t.rotation.y=k*Math.PI/4}add(_cg(THREE.TorusGeometry,.2,.014,6,32),GOLD,0,0,0,G).rotation.x=Math.PI/2;add(_cg(THREE.SphereGeometry,.03,8,6),GOLD,0,.22,0,G);add(new THREE.ConeGeometry(.02,.14,6),GOLD,0,.32,0,G);add(_cg(THREE.SphereGeometry,.03,8,6),GOLD,0,-.22,0,G);add(new THREE.ConeGeometry(.02,.12,6),GOLD,0,-.3,0,G).rotation.x=Math.PI;return G}
function starDisk(){const D=new THREE.Group();const base=add(new THREE.CylinderGeometry(6.2,5.6,.6,96),[M('#132A36',{roughness:.35,metalness:.3}),new THREE.MeshStandardMaterial({color:'#071420',roughness:.7,metalness:0,envMapIntensity:0}),M('#132A36')],0,-.3,0,D);
 add(_cg(THREE.TorusGeometry,6.2,.14,12,128),GOLD,0,0,0,D).rotation.x=Math.PI/2;add(_cg(THREE.TorusGeometry,5.6,.08,10,128),GOLD,0,-.6,0,D).rotation.x=Math.PI/2;
 const L=[];[[6.0,0,.02],[4.0,1,.06],[2.0,2,.1]].forEach(([r,m,y],i)=>{const dTx=diskTex(11+i,m);/* 12-08：顏色圖與發光圖是同一張，共用一份 */const disc=add(new THREE.CircleGeometry(r,96),new THREE.MeshStandardMaterial({map:dTx,transparent:true,metalness:.15,roughness:.5,envMapIntensity:.3,emissive:new THREE.Color(m===1?'#2FB6C6':'#C9963C'),emissiveMap:dTx,emissiveIntensity:.55,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1-i,polygonOffsetUnits:-1-i}),0,y,0,D);disc.rotation.x=-Math.PI/2;L.push(disc);if(i>0){add(_cg(THREE.TorusGeometry,r,.05,8,96),GOLD,0,y,0,D).rotation.x=Math.PI/2}});
 const core=ornateCrystal(1.1);core.position.y=4.2;D.add(core);
 const S=[];for(let k=0;k<8;k++){const a=k/8*Math.PI*2;const s=crystalLantern(k%2?'#FFE7A0':'#9FE8FF');s.position.set(Math.cos(a)*6.9,.8,Math.sin(a)*6.9);s.scale.setScalar(1.3);D.add(s);S.push([s,a])}
 D.userData.layers=L;D.userData.core=core;D.userData.stones=S;return D}
function starSnow(n=600,R=22,H=24){const P=[],C=[];for(let i=0;i<n;i++){P.push((rn()-.5)*2*R,rn()*H,(rn()-.5)*2*R);const c=new THREE.Color(rn()<.7?'#FFE9B0':'#BFF6FF');C.push(c.r,c.g,c.b)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
 const st=T(cvs(64,64,(q,w,h)=>{q.fillStyle='#fff';q.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,r=k%2?6:30;q.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r)}q.closePath();q.fill()}));
 const pts=new THREE.Points(g,new THREE.PointsMaterial({size:.28,map:st,vertexColors:true,transparent:true,depthWrite:false,alphaTest:.1}));pts.userData.H=H;pts.userData.base=Float32Array.from(P);return pts}
const snowStep=(pts,t)=>{const P=pts.geometry.attributes.position,B=pts.userData.base,H=pts.userData.H;for(let i=0;i<P.count;i++){let y=B[i*3+1]-t*.8;y=((y%H)+H)%H;P.setXYZ(i,B[i*3]+Math.sin(t*.6+i)*.4,y,B[i*3+2]+Math.cos(t*.5+i)*.4)}P.needsUpdate=true};
export {ornateCrystal,crystalLantern,goldMat,scroll,star4,vine,GOLD,GOLDD,add,EM,M,grimoire,coverMaps,marble,pageEdge,gildEdge,bookcase,hamtaro,starDisk,starSnow,snowStep};

// ---------- sky FX: twinkling stars, shooting stars, nebula ----------
function skyFX(R=70,n=900){const G=new THREE.Group();
 const P=[],C=[],S=[],PH=[];for(let i=0;i<n;i++){const v=new THREE.Vector3(rn()-.5,rn()*.9-.15,rn()-.5).normalize().multiplyScalar(R*(.8+rn()*.2));P.push(v.x,v.y,v.z);const c=new THREE.Color(rn()<.6?'#FFE9B0':rn()<.6?'#BFF6FF':'#FFFFFF');C.push(c.r,c.g,c.b);S.push(rn()<.08?10:3+rn()*4);PH.push(rn()*6.28)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('sz',new THREE.Float32BufferAttribute(S,1));g.setAttribute('ph',new THREE.Float32BufferAttribute(PH,1));
 const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:{value:0},uPR:{value:1.5}},vertexShader:`attribute float sz;attribute float ph;attribute vec3 color;varying vec3 vC;varying float vA;uniform float uT;uniform float uPR;void main(){vC=color;float tw=.55+.45*sin(uT*(1.5+fract(ph*3.7)*2.5)+ph);vA=tw;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=sz*uPR*(.7+.5*tw);gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`varying vec3 vC;varying float vA;void main(){vec2 p=gl_PointCoord-.5;float d=abs(p.x)+abs(p.y);float core=smoothstep(.5,.0,length(p)*2.2);float cross=max(smoothstep(.06,0.,abs(p.x))*smoothstep(.5,.0,abs(p.y)),smoothstep(.06,0.,abs(p.y))*smoothstep(.5,.0,abs(p.x)));float a=max(core,cross*.9);if(a<.02)discard;gl_FragColor=vec4(vC,a*vA);}`});
 const pts=new THREE.Points(g,mat);pts.frustumCulled=false;G.add(pts);
 // nebula
 const nb=(c1,c2)=>T(cvs(512,512,(q,w,h)=>{for(let i=0;i<26;i++){const x=w/2+(rn()-.5)*w*.36,y=h/2+(rn()-.5)*h*.2,r=50+rn()*100;const gr=q.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,i%2?c1:c2);gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(0,0,w,h)}}));
 const NB=[];[['rgba(40,150,170,.22)','rgba(110,70,170,.18)',0,.25],['rgba(120,70,170,.2)','rgba(40,120,170,.18)',2.2,.1],['rgba(40,150,170,.18)','rgba(200,150,80,.1)',4.1,.35],['rgba(60,130,190,.18)','rgba(140,80,170,.15)',3.14,.15]].forEach(([a,b,ang,el])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(R*1.1,R*.6),new THREE.MeshBasicMaterial({map:nb(a,b),transparent:true,depthWrite:false,fog:false}));m.position.set(Math.sin(ang)*R*.95,R*el,Math.cos(ang)*R*.95);m.lookAt(0,R*el*.5,0);G.add(m);NB.push(m)});
 // shooting stars
 const tailT=T(cvs(256,16,(q,w,h)=>{const gr=q.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(255,240,200,0)');gr.addColorStop(.85,'rgba(255,240,200,.7)');gr.addColorStop(1,'rgba(255,255,255,1)');q.fillStyle=gr;q.beginPath();q.moveTo(0,h/2);q.lineTo(w,h/2-3);q.lineTo(w,h/2+3);q.closePath();q.fill()}));
 const SS=[];for(let k=0;k<4;k++){const m=new THREE.Mesh(new THREE.PlaneGeometry(9,.22),new THREE.MeshBasicMaterial({map:tailT,transparent:true,depthWrite:false,fog:false,side:THREE.DoubleSide}));m.visible=false;G.add(m);SS.push({m,period:3.2+k*.9,off:k*1.7,ang:rn()*6.28,el:.25+rn()*.3})}
 G.userData.step=(t,cam)=>{mat.uniforms.uT.value=t;SS.forEach(s=>{const lt=((t+s.off)%s.period)/1.1;s.m.visible=lt<1;if(lt>=1)return;const n=Math.floor((t+s.off)/s.period);const a=s.ang+n*2.3;const base=new THREE.Vector3(Math.sin(a)*R*.85,R*(s.el+.15*Math.sin(n)),Math.cos(a)*R*.85);const dir=new THREE.Vector3(Math.cos(a),-.45,-Math.sin(a)).normalize();s.m.position.copy(base).addScaledVector(dir,lt*R*.5);if(cam){s.m.lookAt(cam.position)}const ax=new THREE.Vector3().copy(dir);s.m.quaternion.setFromUnitVectors(new THREE.Vector3(1,0,0),ax);s.m.material.opacity=Math.sin(lt*Math.PI)})};
 return G}
export {skyFX};
