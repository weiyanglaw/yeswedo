import * as THREE from 'three';import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';import * as L from './wy-mg-lux.en.js?v=944e';
const cvs=(w,h,f)=>globalThis.WYB?WYB.cvs(w,h,f):(c=>{c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c})(document.createElement('canvas'));const T=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
let rs=9;const rn=()=>(rs=(rs*16807)%2147483647)/2147483647;const add=L.add,M=L.M,GOLD=L.GOLD;
let FOR=null;
const leafT=T(cvs(512,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3FD29A');gr.addColorStop(1,'#0E6A4E');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<1800;i++){const c=rn();g.fillStyle=c<.3?'#5AE8A8':c<.6?'#13825E':c<.85?'#8AF5C0':'#26B07A';g.save();g.translate(rn()*w,rn()*h);g.rotate(rn()*6.28);g.beginPath();g.moveTo(-10,0);g.quadraticCurveTo(0,-7,10,0);g.quadraticCurveTo(0,7,-10,0);g.fill();g.restore()}for(let i=0;i<90;i++){const x=rn()*w,y=rn()*h;g.fillStyle=i%3?'#FFD6E4':'#FFF4D0';for(let p=0;p<5;p++){g.beginPath();g.arc(x+Math.cos(p*1.26)*5,y+Math.sin(p*1.26)*5,4,0,7);g.fill()}g.fillStyle='#F0C46A';g.beginPath();g.arc(x,y,3,0,7);g.fill()}}));
const leafM=new THREE.MeshStandardMaterial({map:leafT,color:'#8FCFA6',roughness:.75,emissive:new THREE.Color('#0E4A38'),emissiveIntensity:.05});const barkM=new THREE.MeshStandardMaterial({color:'#6B4A34',roughness:.75});
const glowM=new THREE.MeshStandardMaterial({color:'#FFF4C8',emissive:new THREE.Color('#FFD27A'),emissiveIntensity:1.6});const glowB=new THREE.MeshStandardMaterial({color:'#D8FBFF',emissive:new THREE.Color('#7FE6F0'),emissiveIntensity:1.6});
const TREES=[];function tree(x,z,s,seed){rs=seed*7+1;const g=new THREE.Group();g.position.set(x,0,z);FOR.add(g);
 // twisted trunk of 3 strands
 for(let st=0;st<3;st++){const pts=[];for(let i=0;i<=12;i++){const t=i/12;const a=st*2.1+t*3.2;pts.push(new THREE.Vector3(Math.cos(a)*.28*(1.4-t)+Math.sin(t*3+seed)*.3*t,t*5.2,Math.sin(a)*.28*(1.4-t)))}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),28,.2*(1-.0),8),barkM,0,0,0,g)}
 // roots
 for(let k=0;k<5;k++){const a=k/5*6.28+seed;const pts=[new THREE.Vector3(0,.8,0),new THREE.Vector3(Math.cos(a)*.7,.25,Math.sin(a)*.7),new THREE.Vector3(Math.cos(a)*1.3,0,Math.sin(a)*1.3)];add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),10,.12,6),barkM,0,0,0,g)}
 // gold spiral band
 {const pts=[];for(let i=0;i<=40;i++){const t=i/40;const a=t*12;pts.push(new THREE.Vector3(Math.cos(a)*.52,.6+t*4,Math.sin(a)*.52))}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),80,.035,6),GOLD,0,0,0,g)}
 // canopy: tiers of clustered puffs
 for(let tier=0;tier<3;tier++){const n=7-tier*2,R=2.3-tier*.7,Y=5+tier*1.25;for(let i=0;i<n;i++){const a=i/n*6.28+tier;const b=add(new THREE.SphereGeometry(1.05-tier*.15+rn()*.25,18,12),leafM,Math.cos(a)*R,Y+rn()*.4,Math.sin(a)*R,g);b.scale.y=.72}}
 add(new THREE.SphereGeometry(.9,18,12),leafM,0,8.6,0,g).scale.y=.8;
 // hanging glowing vines + fruit orbs
 for(let v=0;v<7;v++){const a=v/7*6.28+rn();const R=1.6+rn()*1.2;const len=4+((rn()*4)|0);for(let k=0;k<len;k++){add(new THREE.SphereGeometry(.05+(k===len-1?.07:0),8,6),v%2?glowM:glowB,Math.cos(a)*R,4.6-k*.32,Math.sin(a)*R,g)}}
 for(let i=0;i<2;i++){const a=rn()*6.28;const ln=L.crystalLantern(i%2?'#FFE7A0':'#BFF6FF');ln.position.set(Math.cos(a)*2.6,4.0+rn(),Math.sin(a)*2.6);g.add(ln)}
 g.scale.setScalar(s);g.userData.s=s;TREES.push(g)}
const capT=T(cvs(256,256,(g,w,h)=>{g.fillStyle='#E8556E';g.fillRect(0,0,w,h);g.fillStyle='#FFF4E0';for(let i=0;i<14;i++){g.beginPath();g.arc(rn()*w,rn()*h*.7,8+rn()*12,0,7);g.fill()}}));

const RH=7;const marb=new THREE.MeshStandardMaterial({color:'#F3EEE4',roughness:.25});const glowE=new THREE.MeshStandardMaterial({color:'#FFE7A0',emissive:new THREE.Color('#FFC86A'),emissiveIntensity:2.2});
function flight(span,rise,nSteps=9){const G=new THREE.Group();// local: starts at angle 0 height 0 around origin radius RH
 for(let k=0;k<nSteps;k++){const u=(k+.5)/nSteps;const a=u*span,h=u*rise;const g=new THREE.Group();g.position.set(Math.sin(a)*RH,h,-Math.cos(a)*RH);g.rotation.y=-a;G.add(g);
  add(new RoundedBoxGeometry(1.0,.18,2.4,2,.05),marb,0,0,0,g);add(new THREE.BoxGeometry(1.04,.05,2.46),GOLD,0,-.11,0,g);add(new THREE.BoxGeometry(.06,.035,2.3),glowE,.5,.1,0,g);add(new THREE.BoxGeometry(1.0,.035,.06),glowE,0,.1,1.18,g);add(new THREE.BoxGeometry(1.0,.035,.06),glowE,0,.1,-1.18,g);
  for(const sz of[-1.15,1.15]){add(new THREE.CylinderGeometry(.03,.03,1.0,8),GOLD,0,.5,sz,g);add(new THREE.SphereGeometry(.055,10,8),GOLD,0,1.02,sz,g)}}
 for(const rr of[RH-1.15,RH+1.15]){const rp=[];for(let i=0;i<=24;i++){const u=i/24;rp.push(new THREE.Vector3(Math.sin(u*span)*rr,u*rise+1.02,-Math.cos(u*span)*rr))}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rp),48,.04,8),GOLD,0,0,0,G);
  const bp=[];for(let i=0;i<=24;i++){const u=i/24;bp.push(new THREE.Vector3(Math.sin(u*span)*rr,u*rise-.25,-Math.cos(u*span)*rr))}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bp),48,.05,8),GOLD,0,0,0,G)}
 // underside gold arc ornament
 {const bp=[];for(let i=0;i<=24;i++){const u=i/24;bp.push(new THREE.Vector3(Math.sin(u*span)*RH,u*rise-.55-Math.sin(u*Math.PI)*.6,-Math.cos(u*span)*RH))}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bp),48,.08,8),GOLD,0,0,0,G)}
 // crystal lanterns at ends
 for(const u of[0,1]){const ln=L.crystalLantern(u?'#FFE7A0':'#BFF6FF');ln.position.set(Math.sin(u*span)*(RH+1.3),u*rise+1.4,-Math.cos(u*span)*(RH+1.3));ln.scale.setScalar(1.3);G.add(ln)}
 return G}

// paper pop-up backdrop: arched parchment cutout with gold edge
const paperT=T(cvs(512,512,(g,w,h)=>{g.fillStyle='#F2E4C2';g.fillRect(0,0,w,h);for(let i=0;i<2500;i++){g.fillStyle=`rgba(120,80,30,${Math.random()*.05})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}}));
const paperM=new THREE.MeshStandardMaterial({map:paperT,roughness:.85,side:THREE.DoubleSide});
function arch(w,h,col){const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h-w/2);s.absarc(0,h-w/2,w/2,0,Math.PI,false);s.closePath();const G=new THREE.Group();const g=new THREE.ShapeGeometry(s,32);{const P=g.attributes.position,U=g.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,(P.getX(i)+w/2)/w,P.getY(i)/h)}
 const bg=T(cvs(512,640,(q,W,H)=>{const gr=q.createLinearGradient(0,0,0,H);gr.addColorStop(0,col[0]);gr.addColorStop(1,col[1]);q.fillStyle=gr;q.fillRect(0,0,W,H);for(let i=0;i<120;i++){q.fillStyle=`rgba(255,244,208,${.3+Math.random()*.7})`;q.beginPath();q.arc(Math.random()*W,Math.random()*H*.6,1+Math.random()*2,0,7);q.fill()}}));
 G.add(new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:bg,roughness:.8,side:THREE.DoubleSide})));
 const pts=[];for(let i=0;i<=60;i++){const u=i/60;let x,y;if(u<.25){x=-w/2;y=u/.25*(h-w/2)}else if(u<.75){const a=Math.PI-(u-.25)/.5*Math.PI;x=Math.cos(a)*w/2;y=h-w/2+Math.sin(a)*w/2}else{x=w/2;y=(1-(u-.75)/.25)*(h-w/2)}pts.push(new THREE.Vector3(x,y,.01))}
 G.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),120,.035,8),GOLD));return G}
export function forestPop(){FOR=new THREE.Group();const G=FOR;const bd=arch(2.4,2.6,['#1A2A5A','#2A5A6A']);bd.position.set(0,0,-.75);G.add(bd);
 tree(-.55,-.35,.2,3);tree(.6,-.4,.17,5);tree(0,-.55,.24,4);
 for(let k=0;k<7;k++){const m=new THREE.Group();m.position.set(-.9+k*.3,0,.25+Math.sin(k)*.15);G.add(m);add(new THREE.CylinderGeometry(.025,.035,.1,10),M('#FFF4E0'),0,.05,0,m);const c=add(new THREE.SphereGeometry(.08,16,10,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({map:capT,roughness:.5,emissive:new THREE.Color(k%2?'#FF6A8A':'#5FE0F0'),emissiveIntensity:.25}),0,.1,0,m);c.scale.y=.75}
 const cols=['#7FB8FF','#FF8FC8','#FFE27A','#C79BFF'];for(let k=0;k<26;k++){const x=(Math.random()-.5)*2,z=Math.random()*.5-.1;add(new THREE.CylinderGeometry(.006,.006,.12,4),M('#2E8A3E'),x,.06,z,G);add(new THREE.SphereGeometry(.03,8,6),new THREE.MeshStandardMaterial({color:cols[k%4],emissive:new THREE.Color(cols[k%4]),emissiveIntensity:.5}),x,.13,z,G)}
 const gr=new THREE.Mesh(new THREE.CircleGeometry(1.25,40,0,Math.PI),new THREE.MeshStandardMaterial({color:'#2E8B4A',roughness:.9,side:THREE.DoubleSide}));gr.rotation.x=-Math.PI/2;gr.position.z=-.75;gr.scale.y=1.0;G.add(gr);
 FOR=null;return G}
export function stairPop(){const G=new THREE.Group();const bd=arch(2.4,2.6,['#0A1030','#24205A']);bd.position.set(0,0,-.75);G.add(bd);
 const P=new THREE.Group();P.scale.setScalar(.11);P.position.set(0,.05,-.3);G.add(P);for(let i=0;i<3;i++){const f=flight(1.6,2.8,8);f.rotation.y=-i*1.6;f.position.y=i*2.8;P.add(f)}
 const oc=L.ornateCrystal(.32);oc.position.set(0,1.3,-.35);G.add(oc);G.userData.oc=oc;
 const disk=new THREE.Mesh(new THREE.CylinderGeometry(.55,.5,.05,48),new THREE.MeshStandardMaterial({color:'#0C1E2A',roughness:.5}));disk.position.set(0,.03,-.3);G.add(disk);add(new THREE.TorusGeometry(.55,.02,8,48),GOLD,0,.06,-.3,G).rotation.x=Math.PI/2;
 const pf=new THREE.Group();pf.position.set(.8,.9,-.55);G.add(pf);add(new THREE.BoxGeometry(.42,.56,.04),L.GOLD,0,0,0,pf);add(new THREE.PlaneGeometry(.32,.46),new THREE.MeshStandardMaterial({color:'#2E5E8A'}),0,0,.025,pf);add(new THREE.SphereGeometry(.09,16,12),M('#F6D3BC'),0,.04,.04,pf);add(new THREE.SphereGeometry(.095,16,10,0,Math.PI*2,0,Math.PI/2),M('#3A2A22'),0,.07,.04,pf);
 return G}
export function studyPop(){const G=new THREE.Group();const bd=arch(2.4,2.6,['#2A1A10','#5A3A1C']);bd.position.set(0,0,-.75);G.add(bd);
 for(const sx of[-.75,.75]){const bc=L.bookcase(4.6,13,sx>0?2:3);bc.scale.setScalar(.12);bc.position.set(sx,0,-.65);G.add(bc)}
 const wood=new THREE.MeshStandardMaterial({color:'#5A321C',roughness:.4});const lec=new THREE.Group();lec.position.set(0,0,-.1);G.add(lec);
 const prof=[];for(let i=0;i<=16;i++){const t=i/16;prof.push(new THREE.Vector2(.1+Math.sin(t*Math.PI)*.03-t*.03+(t<.08?.07:0),t*.55))}add(new THREE.LatheGeometry(prof,24),wood,0,0,0,lec);add(new THREE.TorusGeometry(.12,.012,8,24),GOLD,0,.02,0,lec).rotation.x=Math.PI/2;
 const top=add(new RoundedBoxGeometry(.9,.05,.6,2,.02),wood,0,.6,0,lec);top.rotation.x=.5;
 const bk=L.grimoire('#145059','#062A30','#9FE8FF');bk.scale.setScalar(.12);bk.position.set(0,.66,.02);bk.rotation.x=.5-Math.PI/2;lec.add(bk);
 const ink=new THREE.Group();ink.position.set(-.55,0,.2);G.add(ink);{const pr=[[0,0],[.08,0],[.1,.02],[.11,.07],[.1,.14],[.06,.17],[.04,.19],[.04,.22],[0,.22]].map(([x,y])=>new THREE.Vector2(x,y));add(new THREE.LatheGeometry(pr,8),new THREE.MeshPhysicalMaterial({color:'#BFEFFF',roughness:.02,transmission:.8,thickness:.1,clearcoat:1,flatShading:true}),0,0,0,ink);add(new THREE.CylinderGeometry(.045,.04,.04,12),GOLD,0,.23,0,ink)}
 const q=new THREE.Group();q.position.set(.5,.15,.2);q.rotation.z=-.5;G.add(q);add(new THREE.CylinderGeometry(.006,.01,.3,8),GOLD,0,.1,0,q);const fe=add(new THREE.SphereGeometry(.08,12,8),new THREE.MeshStandardMaterial({color:'#2FB6A8',roughness:.5}),0,.35,0,q);fe.scale.set(.35,1.8,.12);
 return G}
