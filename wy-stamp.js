// 有法度印章（定稿外型 12-03）：金色印頭＋酒紅直紋瓶形握柄＋金色歐式花紋。同材質合併以減少畫的次數。
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
function drawOrn(x,u,h){x.save();x.fillStyle=x.strokeStyle='#fff';x.lineCap='round';x.lineJoin='round';
 const leaf=(px,py,ang,L,W)=>{x.save();x.translate(px,py);x.rotate(ang);x.beginPath();x.moveTo(0,0);x.bezierCurveTo(L*.3,-W,L*.75,-W*.8,L,0);x.bezierCurveTo(L*.7,W*.35,L*.3,W*.5,0,0);x.fill();x.restore()};
 const spiral=(cx,cy,R,dir,a0,turns,lw)=>{x.lineWidth=lw;x.beginPath();for(let t=0;t<=1.0001;t+=.01){const a=a0+dir*t*Math.PI*2*turns,rr=R*(1-t*.85);t?x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr):x.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}x.stroke();const a=a0+dir*Math.PI*2*turns;x.beginPath();x.arc(cx+Math.cos(a)*R*.15,cy+Math.sin(a)*R*.15,lw*.9,0,7);x.fill()};
 const cy=h/2,lw=u*.028;
 for(const sd of[-1,1]){const X=v=>u/2+sd*v;
  x.lineWidth=lw*1.3;x.beginPath();x.moveTo(X(u*.04),cy+h*.22);x.bezierCurveTo(X(u*.2),cy+h*.32,X(u*.36),cy+h*.05,X(u*.32),cy-h*.16);x.stroke();
  spiral(X(u*.24),cy-h*.12,u*.085,-sd,sd>0?0:Math.PI,1.25,lw*1.1);
  x.lineWidth=lw;x.beginPath();x.moveTo(X(u*.3),cy+h*.06);x.bezierCurveTo(X(u*.4),cy+h*.2,X(u*.48),cy+h*.05,X(u*.46),cy-h*.08);x.stroke();
  spiral(X(u*.41),cy-h*.06,u*.05,sd,sd>0?0:Math.PI,1.1,lw*.85);
  leaf(X(u*.12),cy+h*.24,sd>0?-1.1:Math.PI+1.1,u*.12,u*.04);leaf(X(u*.2),cy+h*.2,sd>0?-.3:Math.PI+.3,u*.11,u*.035);
  leaf(X(u*.3),cy+h*.06,sd>0?-2.2:Math.PI+2.2,u*.1,u*.032);leaf(X(u*.33),cy+h*.12,sd>0?.4:Math.PI-.4,u*.1,u*.032);leaf(X(u*.38),cy+h*.16,sd>0?-1.4:Math.PI+1.4,u*.08,u*.026)}
 x.save();x.translate(u/2,cy+h*.04);const k=u*.0028;x.scale(k,k);x.beginPath();x.moveTo(0,-55);x.bezierCurveTo(22,-30,22,0,0,20);x.bezierCurveTo(-22,0,-22,-30,0,-55);x.fill();
 for(const s of[-1,1]){x.beginPath();x.moveTo(s*6,5);x.bezierCurveTo(s*30,-35,s*70,-15,s*52,10);x.bezierCurveTo(s*44,-5,s*30,0,s*14,18);x.fill()}
 x.fillRect(-34,14,68,10);x.beginPath();x.moveTo(-12,24);x.lineTo(12,24);x.lineTo(0,52);x.fill();x.restore();
 x.fillRect(0,h*.02,u,h*.035);x.fillRect(0,h*.945,u,h*.035);for(let i=0;i<10;i++){x.beginPath();x.arc((i+.5)*u/10,h*.11,u*.012,0,7);x.fill();x.beginPath();x.arc((i+.5)*u/10,h*.89,u*.012,0,7);x.fill()}
 x.restore()}
export async function buildStamp(opt={}){
 const G=new THREE.Group();
 // textures: one 512 ornament tile (repeat) + 512 face (seal relief) + 512 face height
 const oc=document.createElement('canvas');oc.width=oc.height=256;drawOrn(oc.getContext("2d"),256,256);
 const mkT=(c,rep)=>{const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.repeat.set(rep,1);return t};
 const seal=new Image();seal.src=opt.seal||'wy-seal-red.png';await seal.decode();
 const N=256,fc=document.createElement('canvas');fc.width=fc.height=N;const g=fc.getContext('2d');
 const tint=col=>{const t=document.createElement('canvas');t.width=t.height=N;const x=t.getContext('2d');const m=N*.04;x.drawImage(seal,m,m,N-2*m,N-2*m);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,N,N);return t};
 const rg=g.createRadialGradient(N*.4,N*.35,25,N/2,N/2,N/2);rg.addColorStop(0,'#B88E44');rg.addColorStop(1,'#7A5622');g.fillStyle=rg;g.fillRect(0,0,N,N);
 const lg=g.createLinearGradient(0,0,N,N);lg.addColorStop(0,'#FFE7A0');lg.addColorStop(.5,'#E8BC58');lg.addColorStop(1,'#B8862E');
 g.drawImage(tint('#3E2A0E'),3,3);g.drawImage(tint('#FFF2C0'),-1,-1);g.drawImage(tint(lg),0,0);
 const ft=new THREE.CanvasTexture(fc);ft.colorSpace=THREE.SRGBColorSpace;ft.center.set(.5,.5);ft.rotation=Math.PI/2;
 const gold=new THREE.MeshPhysicalMaterial({color:0xFFD27A,metalness:1,roughness:.16,clearcoat:.5,envMapIntensity:2.6,emissive:0x5A3A00,emissiveIntensity:.35});
 const wood=new THREE.MeshPhysicalMaterial({color:0x3A0307,roughness:.12,clearcoat:1,clearcoatRoughness:.05});
 const faceM=new THREE.MeshPhysicalMaterial({map:ft,metalness:.55,roughness:.3,envMapIntensity:1.4});
 const OT=mkT(oc,1);const ornMat=new THREE.MeshPhysicalMaterial({color:0xFFDC86,metalness:1,roughness:.12,envMapIntensity:3,emissive:0x6A4400,emissiveIntensity:.5,alphaMap:OT,alphaTest:.5,side:THREE.DoubleSide});const ornM=()=>ornMat;
 const repU=(geo,r)=>{const u=geo.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*r);return geo};
 const GG=[],WG=[];const put=(arr,geo,fn)=>{const m=new THREE.Mesh(geo);if(fn)fn(m);m.updateMatrix();geo.applyMatrix4(m.matrix);for(const k of Object.keys(geo.attributes))if(!['position','normal','uv'].includes(k))geo.deleteAttribute(k);arr.push(geo)};
 const lathe=(pts,seg=64,flute=0,nf=12)=>{const geo=new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),seg);if(flute){const P=geo.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i),a=Math.atan2(z,x),k=1+flute*Math.pow(Math.abs(Math.cos(a*nf/2)),.6);P.setX(i,x*k);P.setZ(i,z*k)}geo.computeVertexNormals()}return geo};
 const ring=(r,t,y)=>put(GG,new THREE.TorusGeometry(r,t,8,64),m=>{m.rotation.x=Math.PI/2;m.position.y=y});
 put(GG,lathe([[0,0],[.94,0],[1,.04],[1,.36],[.96,.4],[.9,.42],[.9,.48],[.66,.52],[0,.52]]));
 ring(.99,.02,.12);ring(.99,.02,.28);ring(1,.028,.02);ring(1,.028,.37);
 put(GG,lathe([[0,.5],[.42,.5],[.42,.6],[.38,.64],[.5,.7],[.55,.8],[.55,.98],[.48,1.04],[0,1.04]]));
 const bead=(x,y,z,r)=>put(GG,new THREE.SphereGeometry(r,8,6),m=>m.position.set(x,y,z));
 for(let k=0;k<40;k++){const a=k/40*Math.PI*2;bead(Math.cos(a)*.56,.72,Math.sin(a)*.56,.022);bead(Math.cos(a)*.56,1.0,Math.sin(a)*.56,.022)}
 for(let k=0;k<10;k++){const a=k/10*Math.PI*2;put(GG,new THREE.SphereGeometry(.06,16,10),m=>{m.scale.set(1,1.4,.5);m.position.set(Math.cos(a)*.55,.86,Math.sin(a)*.55);m.lookAt(Math.cos(a)*5,.86,Math.sin(a)*5)})}
 put(WG,lathe([[0,1.02],[.46,1.02],[.4,1.2],[.32,1.5],[.3,1.75],[.36,2.0],[.52,2.35],[.62,2.7],[.62,3.0],[.55,3.25],[.4,3.42],[0,3.46]],96,.07,12));
 put(WG,new THREE.CylinderGeometry(1.004,1.004,.28,64,1,true),m=>m.position.y=.2);
 ring(.47,.035,1.04);ring(.47,.03,1.1);
 put(GG,lathe([[.6,2.84],[.69,2.86],[.7,2.95],[.69,3.05],[.65,3.2],[.55,3.34],[.42,3.44],[.22,3.52],[0,3.54]],64,.04,8));ring(.69,.032,2.86);ring(.68,.022,2.63);
 for(let k=0;k<8;k++){const a=(k+.5)/8*Math.PI*2;bead(Math.cos(a)*.69,2.86,Math.sin(a)*.69,.042)}
 put(GG,new THREE.SphereGeometry(.09,16,12),m=>m.position.set(Math.cos(.5)*.6,.86,Math.sin(.5)*.6));
 put(GG,new THREE.SphereGeometry(.1,16,12),m=>m.position.y=3.56);
 G.add(new THREE.Mesh(mergeGeometries(GG),gold),new THREE.Mesh(mergeGeometries(WG),wood));
 const face=new THREE.Mesh(new THREE.CircleGeometry(.93,64),faceM);face.rotation.x=Math.PI/2;face.position.y=-.002;G.add(face);
 // ornaments (head band ×8, handle ×4, cap ×8) — 3 meshes
 const ob=new THREE.Mesh(repU(new THREE.CylinderGeometry(1.012,1.012,.28,96,1,true),8),ornM());ob.position.y=.2;G.add(ob);
 G.add(new THREE.Mesh(repU(new THREE.LatheGeometry([[.47,1.1],[.41,1.25],[.34,1.5],[.32,1.75],[.38,2.0],[.54,2.35],[.65,2.62]].map(p=>new THREE.Vector2(p[0]*1.1+.005,p[1])),96),4),ornM()));
 G.add(new THREE.Mesh(repU(new THREE.LatheGeometry([[.68,2.86],[.66,2.74],[.62,2.62]].map(p=>new THREE.Vector2(p[0]*1.08+.01,p[1])),96),8),ornM()));
 return G}
