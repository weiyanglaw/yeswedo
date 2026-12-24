import * as THREE from 'three';import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';import * as L from './wy-mg-lux.en.js?v=944e';import * as POP from './wy-mg-popup.en.js?v=944e';
const cvs=(w,h,f)=>globalThis.WYB?WYB.cvs(w,h,f):(c=>{c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c})(document.createElement('canvas'));const T=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),seg=(t,a,b)=>cl((t-a)/(b-a));
export function buildPopBook(name){
 const G=new THREE.Group();const PW=2.6,PH=3.3;
 const pageBase=(g,w,h,title,sub)=>{g.fillStyle='#F3E5C4';g.fillRect(0,0,w,h);const gr=g.createRadialGradient(w/2,h/2,150,w/2,h/2,720);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(120,80,25,.32)');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<2500;i++){g.fillStyle=`rgba(120,80,30,${Math.random()*.05})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}
  g.strokeStyle='#B8863A';g.fillStyle='#B8863A';g.lineCap='round';g.lineWidth=10;g.strokeRect(34,34,w-68,h-68);g.lineWidth=3;g.strokeRect(54,54,w-108,h-108);
  for(const [x,y,sx,sy] of[[54,54,1,1],[w-54,54,-1,1],[54,h-54,1,-1],[w-54,h-54,-1,-1]]){g.save();g.translate(x,y);g.scale(sx,sy);g.lineWidth=5;g.beginPath();g.moveTo(10,120);g.bezierCurveTo(10,40,40,10,120,10);g.stroke();L.scroll(g,60,60,.7,5,1);L.star4(g,28,28,14);g.restore()}
  for(let x=140;x<w-120;x+=90){L.scroll(g,x,34,.45,4,1);L.scroll(g,x,h-34,.45,4,-1)}
  if(title){// ribbon banner
   g.save();g.translate(w/2,h*.16);g.fillStyle='#7A1E2E';g.beginPath();g.moveTo(-300,-48);g.lineTo(300,-48);g.lineTo(340,0);g.lineTo(300,48);g.lineTo(-300,48);g.lineTo(-340,0);g.closePath();g.fill();g.strokeStyle='#F0C46A';g.lineWidth=5;g.stroke();
   g.fillStyle='#F6D98A';{let fz=TFZ||64;g.font='900 '+fz+'px WYRound,"Noto Serif CJK TC"';while(fz>34&&g.measureText(title).width>560){fz-=2;g.font='900 '+fz+'px WYRound,"Noto Serif CJK TC"'}}g.textAlign='center';g.textBaseline='middle';g.fillText(title,0,4,560);g.restore();
   if(sub){g.fillStyle='#6A4418';g.font='700 40px WYRound,"Noto Serif CJK TC"';g.textAlign='center';g.fillText(sub,w/2,h*.9)}}};
 const pageC=(title,sub)=>cvs(820,1040,(g,w,h)=>pageBase(g,w,h,title,sub));
 /* 12-15 陳老闆 100 分版：故事書＝這位遊客自己的闖關日記（每頁一關：關名、該關金色圓章、學到的一句法律重點、答對金星／答錯「下次就會了」；最後一頁冒險總結）。字畫在原本的書頁上，不加圖 */
 const wrap=(g,t,maxW)=>{const out=[];let cur='';for(const w of String(t).split(' ')){const n=cur?cur+' '+w:w;if(g.measureText(n).width>maxW&&cur){out.push(cur);cur=w}else cur=n}if(cur)out.push(cur);return out};
 /* v930 12-20：故事書每頁寫這位遊客自己的闖關紀錄 → 現場畫成 180×228 小圖（不用 WYB 預先畫好的預設內容）；每頁先空跑一次 WYB 讓後面編號不變 */let TFZ=0;const liveCvs=(w,h,f)=>{try{globalThis.WYB&&WYB.cvs(1,1,()=>{})}catch(x){}const k=228/h,c=document.createElement('canvas');c.width=Math.round(w*k);c.height=228;const g=c.getContext('2d');g.scale(k,k);f(g,w,h);return c};
 const pageE=(e)=>liveCvs(820,1040,(g,w,h)=>{pageBase(g,w,h,e.t,null);g.textAlign='center';g.textBaseline='middle';
  if(e.sum){g.fillStyle='#5A3408';g.font='900 78px WYRound,"Noto Serif CJK TC"';g.fillText(e.l1,w/2,h*.38);g.fillStyle='#C9902A';g.font='900 110px WYRound,"Noto Serif CJK TC"';g.fillText(e.l2,w/2,h*.52);g.fillStyle='#5A3408';g.font='800 64px WYRound,"Noto Serif CJK TC"';g.fillText(e.l3,w/2,h*.72);return}
  /* 金色圓章（關名前兩字） */g.save();g.translate(w/2,h*.34);const gr=g.createRadialGradient(-25,-25,8,0,0,95);gr.addColorStop(0,'#FFF1C0');gr.addColorStop(.55,'#E9C46A');gr.addColorStop(1,'#B8862E');g.fillStyle=gr;g.beginPath();g.arc(0,0,92,0,7);g.fill();g.lineWidth=7;g.strokeStyle='#8C6420';g.stroke();g.lineWidth=3;g.beginPath();g.arc(0,0,75,0,7);g.stroke();g.fillStyle='#5A3408';g.font='900 56px WYRound,"Noto Serif CJK TC"';g.fillText((String(e.s||'').split(' ').filter(Boolean).map(x=>x[0].toUpperCase()).join('').slice(0,3)||'★'),0,4);g.restore();
  g.fillStyle='#3A2A14';g.font='800 56px WYRound,"Noto Serif CJK TC"';const L2=wrap(g,e.x,w-150).slice(0,5);L2.forEach((ln,i)=>g.fillText(ln,w/2,h*.6+i*84-(L2.length-1)*42));
  g.font='900 66px WYRound,"Noto Serif CJK TC"';g.fillStyle=e.ok?'#C9902A':'#7A6A55';g.fillText(e.ok?'★ Correct':'Next time!',w/2,h*.86)});
 const pageMat=(t,s)=>new THREE.MeshStandardMaterial({map:T(pageC(t,s)),roughness:.85,side:THREE.DoubleSide});
 const cover=L.coverMaps('#145059','#062A30');
 // back cover + page blocks
 const back=new THREE.Mesh(new RoundedBoxGeometry(PW*2+.35,PH+.35,.14,3,.05),cover);back.position.z=-.16;G.add(back);
 for(const sx of[-1,1]){const blk=new THREE.Mesh(new THREE.BoxGeometry(PW,PH,.12),[L.gildEdge,L.gildEdge,L.gildEdge,L.gildEdge,new THREE.MeshStandardMaterial({color:'#F3E5C4'}),L.gildEdge]);blk.position.set(sx*PW/2,0,-.04);G.add(blk);
  for(const sy of[-1,1]){const c=new THREE.Mesh(new THREE.BoxGeometry(.4,.4,.2),L.GOLD);c.position.set(sx*(PW+.05),sy*(PH/2+.05),-.12);G.add(c)}}
 const spine=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,PH+.35,24,1,true,Math.PI,Math.PI),cover);spine.position.z=-.16;G.add(spine);
 // spreads
 const QS=new URLSearchParams(location.search);let LOG=[];try{LOG=JSON.parse(QS.get('st')||'[]')}catch(e){LOG=[]}
 const short=x=>{x=String(x||'').replace(/\s+/g,' ').trim();const i=x.indexOf('. ');return (i>6?x.slice(0,i+1):x).slice(0,110)};
 const ENT=[];LOG.slice(0,5).forEach((o,i)=>{const fin=o[0]==='Grand final';ENT.push({t:fin?'Grand final':`Stage ${i+1} | ${o[0]}`,s:fin?'Final round':o[0],x:short(o[1])||'Law is part of everyday life.',ok:!!o[2]})});
 while(ENT.length<5)ENT.push({t:`Stage ${ENT.length+1}`,s:'Lawgic',x:'Law is part of everyday life.',ok:true});
 const okN=LOG.filter(o=>o[2]).length,sc=Math.max(0,Math.min(3,+(QS.get('sc')||0)));
 ENT.push({t:'Summary',sum:1,l1:`${LOG.length?okN:5} / ${LOG.length||5} correct`,l2:'★'.repeat(sc)+'☆'.repeat(3-sc),l3:'See you soon!'});
 const scenes=[[0],[1],[2]];
 {try{const q=document.createElement('canvas').getContext('2d');let fz=64;const fit=()=>{q.font='900 '+fz+'px WYRound,"Noto Serif CJK TC"';return ENT.every(e=>q.measureText(e.t).width<=560)};while(fz>34&&!fit())fz-=2;TFZ=fz}catch(x){TFZ=0}}
 const eMat=e=>new THREE.MeshStandardMaterial({map:T(pageE(e)),roughness:.85,side:THREE.DoubleSide});const leftMats=[0,2,4].map(i=>eMat(ENT[i]));const leftG=new THREE.Mesh(new THREE.PlaneGeometry(PW,PH).translate(-PW/2,0,0),leftMats[0]);leftG.position.z=.025;G.add(leftG);
 const rightMats=[1,3,5].map(i=>eMat(ENT[i]));
 const right=new THREE.Mesh(new THREE.PlaneGeometry(PW,PH).translate(PW/2,0,0),rightMats[0]);right.position.z=.025;G.add(right);
 // flipping leaf
 const leafGeo=new THREE.PlaneGeometry(PW,PH,12,1).translate(PW/2,0,0);const leaf=new THREE.Mesh(leafGeo,rightMats[0]);leaf.position.z=.03;G.add(leaf);
 // pops placed on spread center (stand along page normal)
 const POPS=[];/* 12-15：紙雕拿掉（改書頁上的關卡圓章，省記憶體） */
 // front cover (opens)
 const fc=new THREE.Group();G.add(fc);{const geo=new RoundedBoxGeometry(PW+.18,PH+.35,.14,3,.05);geo.translate((PW+.18)/2,0,0);const m=new THREE.Mesh(geo,cover);fc.add(m);
  const plate=new THREE.Mesh(new RoundedBoxGeometry(1.9,.62,.06,2,.03),L.GOLD);plate.position.set((PW+.18)/2,-.95,.09);fc.add(plate);
  const nt=T(cvs(760,248,(g,w,h)=>{g.fillStyle='#E9C062';g.fillRect(0,0,w,h);g.strokeStyle='#8A5A14';g.lineWidth=8;g.strokeRect(10,10,w-20,h-20);g.fillStyle='#5A3408';g.font='900 72px WYRound,"Noto Serif CJK TC"';g.textAlign='center';g.textBaseline='middle';g.fillText(name+'’s',w/2,h*.33,w-80);g.font='900 66px WYRound,"Noto Serif CJK TC"';g.fillText('Lawgic Adventure',w/2,h*.72,w-80)}));
  const ntm=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.58),new THREE.MeshStandardMaterial({map:nt,metalness:.6,roughness:.3}));ntm.position.set((PW+.18)/2,-.95,.125);fc.add(ntm);
  const gem=L.ornateCrystal(.22);gem.position.set((PW+.18)/2,.55,.2);fc.add(gem);fc.userData.gem=gem;const lin=new THREE.Mesh(new THREE.PlaneGeometry(PW,PH),pageMat(null));lin.position.set((PW+.18)/2,0,-.08);lin.rotation.y=Math.PI;fc.add(lin);fc.userData.lin=lin}
 fc.position.z=.05;
 G.userData.step=(t)=>{// t local: 0 open start
  const op=ease(seg(t,0,.9));fc.rotation.y=-Math.PI*op*.999;fc.visible=true;
  // spread index by time: 0 until 2.6 flip->1 until 4.6 flip->2
  const f1=seg(t,3.4,4.2),f2=seg(t,7.0,7.8);/* 12-15：每個跨頁停約 3.5 秒，看得完 */
  const idx=t<3.2?0:(t<5.4?1:2);
  right.material=rightMats[t<3.8?0:(t<7.4?1:2)];leftG.material=leftMats[t<4.0?0:(t<7.6?1:2)];if(t>.9&&t<11.0)fc.userData.lin.material=leftG.material;/* 封面內頁蓋在左頁上：左頁內容畫在封面內頁 */
  // leaf flips showing previous page
  const fl=t>=3.4&&t<4.2?f1:(t>=7.0&&t<7.8?f2:-1);leaf.visible=fl>=0;if(fl>=0){leaf.material=rightMats[t<4.2?0:1];leaf.rotation.y=-Math.PI*ease(fl);const P=leafGeo.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i);P.setZ(i,Math.sin(x/PW*Math.PI)*.25*Math.sin(fl*Math.PI))}P.needsUpdate=true}

  // close at 7.4-8.2
  const close=ease(seg(t,11.0,11.8));if(t>11.0){fc.rotation.y=-Math.PI*(1-close)*.999}
fc.userData.gem.rotation.y=t*.8};
 return G}
