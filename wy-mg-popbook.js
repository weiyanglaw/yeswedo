import * as THREE from 'three';import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';import * as L from './wy-mg-lux.js?v=662';import * as POP from './wy-mg-popup.js?v=662';
const cvs=(w,h,f)=>globalThis.WYB?WYB.cvs(w,h,f):(c=>{c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c})(document.createElement('canvas'));const T=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),seg=(t,a,b)=>cl((t-a)/(b-a));
export function buildPopBook(name){
 const G=new THREE.Group();const PW=2.6,PH=3.3;
 const pageC=(title,sub)=>cvs(820,1040,(g,w,h)=>{g.fillStyle='#F3E5C4';g.fillRect(0,0,w,h);const gr=g.createRadialGradient(w/2,h/2,150,w/2,h/2,720);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(120,80,25,.32)');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<2500;i++){g.fillStyle=`rgba(120,80,30,${Math.random()*.05})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}
  g.strokeStyle='#B8863A';g.fillStyle='#B8863A';g.lineCap='round';g.lineWidth=10;g.strokeRect(34,34,w-68,h-68);g.lineWidth=3;g.strokeRect(54,54,w-108,h-108);
  for(const [x,y,sx,sy] of[[54,54,1,1],[w-54,54,-1,1],[54,h-54,1,-1],[w-54,h-54,-1,-1]]){g.save();g.translate(x,y);g.scale(sx,sy);g.lineWidth=5;g.beginPath();g.moveTo(10,120);g.bezierCurveTo(10,40,40,10,120,10);g.stroke();L.scroll(g,60,60,.7,5,1);L.star4(g,28,28,14);g.restore()}
  for(let x=140;x<w-120;x+=90){L.scroll(g,x,34,.45,4,1);L.scroll(g,x,h-34,.45,4,-1)}
  if(title){// ribbon banner
   g.save();g.translate(w/2,h*.16);g.fillStyle='#7A1E2E';g.beginPath();g.moveTo(-300,-48);g.lineTo(300,-48);g.lineTo(340,0);g.lineTo(300,48);g.lineTo(-300,48);g.lineTo(-340,0);g.closePath();g.fill();g.strokeStyle='#F0C46A';g.lineWidth=5;g.stroke();
   g.fillStyle='#F6D98A';g.font='900 64px WYRound,"Noto Serif CJK TC"';g.textAlign='center';g.textBaseline='middle';g.fillText(title,0,4);g.restore();
   if(sub){g.fillStyle='#6A4418';g.font='700 40px WYRound,"Noto Serif CJK TC"';g.textAlign='center';g.fillText(sub,w/2,h*.9)}}});
 const pageMat=(t,s)=>new THREE.MeshStandardMaterial({map:T(pageC(t,s)),roughness:.85,side:THREE.DoubleSide});
 const cover=L.coverMaps('#145059','#062A30');
 // back cover + page blocks
 const back=new THREE.Mesh(new RoundedBoxGeometry(PW*2+.35,PH+.35,.14,3,.05),cover);back.position.z=-.16;G.add(back);
 for(const sx of[-1,1]){const blk=new THREE.Mesh(new THREE.BoxGeometry(PW,PH,.12),[L.gildEdge,L.gildEdge,L.gildEdge,L.gildEdge,new THREE.MeshStandardMaterial({color:'#F3E5C4'}),L.gildEdge]);blk.position.set(sx*PW/2,0,-.04);G.add(blk);
  for(const sy of[-1,1]){const c=new THREE.Mesh(new THREE.BoxGeometry(.4,.4,.2),L.GOLD);c.position.set(sx*(PW+.05),sy*(PH/2+.05),-.12);G.add(c)}}
 const spine=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,PH+.35,24,1,true,Math.PI,Math.PI),cover);spine.position.z=-.16;G.add(spine);
 // spreads
 const scenes=[['魔法森林',POP.forestPop()],['星軌樓梯',POP.stairPop()],['魔法書房',POP.studyPop()]];
 const leftG=new THREE.Mesh(new THREE.PlaneGeometry(PW,PH).translate(-PW/2,0,0),pageMat(null));leftG.position.z=.025;G.add(leftG);
 const rightMats=scenes.map(([t])=>pageMat(t,name+' 的冒險'));
 const right=new THREE.Mesh(new THREE.PlaneGeometry(PW,PH).translate(PW/2,0,0),rightMats[0]);right.position.z=.025;G.add(right);
 // flipping leaf
 const leafGeo=new THREE.PlaneGeometry(PW,PH,12,1).translate(PW/2,0,0);const leaf=new THREE.Mesh(leafGeo,rightMats[0]);leaf.position.z=.03;G.add(leaf);
 // pops placed on spread center (stand along page normal)
 const POPS=scenes.map(([,p],i)=>{const hold=new THREE.Group();hold.rotation.x=Math.PI/2;hold.position.set(0,-.65,.03);G.add(hold);p.scale.setScalar(1.05);hold.add(p);return hold});
 // front cover (opens)
 const fc=new THREE.Group();G.add(fc);{const geo=new RoundedBoxGeometry(PW+.18,PH+.35,.14,3,.05);geo.translate((PW+.18)/2,0,0);const m=new THREE.Mesh(geo,cover);fc.add(m);
  const plate=new THREE.Mesh(new RoundedBoxGeometry(1.9,.62,.06,2,.03),L.GOLD);plate.position.set((PW+.18)/2,-.95,.09);fc.add(plate);
  const nt=T(cvs(760,248,(g,w,h)=>{g.fillStyle='#E9C062';g.fillRect(0,0,w,h);g.strokeStyle='#8A5A14';g.lineWidth=8;g.strokeRect(10,10,w-20,h-20);g.fillStyle='#5A3408';g.font='900 72px WYRound,"Noto Serif CJK TC"';g.textAlign='center';g.textBaseline='middle';g.fillText(name+'的',w/2,h*.33);g.font='900 66px WYRound,"Noto Serif CJK TC"';g.fillText('魔法冒險',w/2,h*.72)}));
  const ntm=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.58),new THREE.MeshStandardMaterial({map:nt,metalness:.6,roughness:.3}));ntm.position.set((PW+.18)/2,-.95,.125);fc.add(ntm);
  const gem=L.ornateCrystal(.22);gem.position.set((PW+.18)/2,.55,.2);fc.add(gem);fc.userData.gem=gem;const lin=new THREE.Mesh(new THREE.PlaneGeometry(PW,PH),pageMat(null));lin.position.set((PW+.18)/2,0,-.08);lin.rotation.y=Math.PI;fc.add(lin)}
 fc.position.z=.05;
 G.userData.step=(t)=>{// t local: 0 open start
  const op=ease(seg(t,0,.9));fc.rotation.y=-Math.PI*op*.999;fc.visible=true;
  // spread index by time: 0 until 2.6 flip->1 until 4.6 flip->2
  const f1=seg(t,2.4,3.2),f2=seg(t,4.6,5.4);
  const idx=t<3.2?0:(t<5.4?1:2);
  right.material=rightMats[t<2.8?0:(t<5.0?1:2)];
  // leaf flips showing previous page
  const fl=t>=2.4&&t<3.2?f1:(t>=4.6&&t<5.4?f2:-1);leaf.visible=fl>=0;if(fl>=0){leaf.material=rightMats[t<3.2?0:1];leaf.rotation.y=-Math.PI*ease(fl);const P=leafGeo.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i);P.setZ(i,Math.sin(x/PW*Math.PI)*.25*Math.sin(fl*Math.PI))}P.needsUpdate=true}
  POPS.forEach((h,i)=>{const up=i===0?ease(seg(t,.7,1.5))*(1-ease(seg(t,2.2,2.6))):i===1?ease(seg(t,3.0,3.8))*(1-ease(seg(t,4.4,4.8))):ease(seg(t,5.2,6.0))*(1-ease(seg(t,7.0,7.4)));h.rotation.x=Math.PI/2*up;h.visible=up>.01;h.scale.setScalar(Math.max(.001,up))});
  // close at 7.4-8.2
  const close=ease(seg(t,7.4,8.2));if(t>7.4){fc.rotation.y=-Math.PI*(1-close)*.999}
  if(POPS[1].children[0].userData.oc)POPS[1].children[0].userData.oc.rotation.y=t;fc.userData.gem.rotation.y=t*.8};
 return G}
