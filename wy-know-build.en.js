// v524 法律知識島新建築（陳老闆 11-24 22:35 定稿；由試做檔 kisle8 移植）
// 魔藥湖水青 #1E9AAE；寬弧形玻璃立面、立體書櫃與旋轉樓梯、懸浮拱石大門、Logo 圓徽（不被擋）、拱腳星圖刻線、右側圓頂高塔、魔法書與水晶球台座
// 不加點光源（全場景不重新編譯）、不加柔光；大部分零件不投影
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
// 靜態零件依材質合併（3900 個零件 → 約一百個），手機才畫得動
/* v563 省記憶體、畫面不變：材質沒貼圖就不留 uv；法線改 16 位元（誤差 1/32767） */
const __MAPS=['map','emissiveMap','normalMap','roughnessMap','metalnessMap','aoMap','bumpMap','alphaMap','lightMap','clearcoatMap','clearcoatNormalMap','clearcoatRoughnessMap','sheenColorMap','sheenRoughnessMap','transmissionMap','thicknessMap','specularIntensityMap','specularColorMap','iridescenceMap','iridescenceThicknessMap','anisotropyMap','displacementMap'];
function __slim(g,m){try{if(!__MAPS.some(k=>m[k])&&g.attributes.uv)g.deleteAttribute('uv');const n=g.attributes.normal;if(n&&n.array instanceof Float32Array){const a=n.array,b=new Int16Array(a.length);for(let i=0;i<a.length;i++)b[i]=Math.round(Math.max(-1,Math.min(1,a[i]))*32767);g.setAttribute('normal',new n.constructor(b,3,true))}}catch(e){}}
async function mergeStatic(THREE,P){P.updateMatrixWorld(true);const mk=m=>[m.type,m.color&&m.color.getHexString(),m.emissive&&m.emissive.getHexString(),m.emissiveIntensity,m.roughness,m.metalness,m.transparent,m.opacity,m.side,m.map&&m.map.uuid,m.emissiveMap&&m.emissiveMap.uuid,m.clearcoat,m.depthWrite,m.blending,m.wireframe,m.flatShading].join('|');
 const B=new Map(),rm=[],L0=[];P.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material)||o.userData.keep)return;L0.push(o)});let __c=0;for(const o of L0){if(++__c%250===0)await new Promise(r=>setTimeout(r,0));const g0=o.geometry;const g=g0.clone();for(const n of Object.keys(g.attributes))if(!['position','normal','uv'].includes(n))g.deleteAttribute(n);if(!g.attributes.normal)g.computeVertexNormals();if(!g.attributes.uv)g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));g.applyMatrix4(o.matrixWorld);const key=(g.index?'i':'n')+mk(o.material);if(!B.has(key))B.set(key,{m:o.material,l:[]});B.get(key).l.push(g);o.parent&&o.parent.remove(o);o.geometry.dispose();o.geometry=null}

 let __n=0;for(const {m,l} of B.values()){if(++__n%12===0)await new Promise(r=>setTimeout(r,0));try{const mg=mergeGeometries(l,false);if(mg){__slim(mg,m);const x=new THREE.Mesh(mg,m);x.castShadow=false;x.receiveShadow=false;P.add(x)}}catch(e){}l.forEach(g=>g.dispose());l.length=0}B.clear()}
export async function buildKnowledgeNew(THREE, target, opt = {}) {
const __y=()=>new Promise(r=>setTimeout(r,0));
const DAY = false; const P = new THREE.Group(); P.name = 'wyKnowNew';
const tex=(w,h,draw)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');draw(g,w,h);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.5,metalness:0},o));
const add=(geo,mat,x=0,y=0,z=0,p=P)=>{const m=new THREE.Mesh(geo,typeof mat==='string'?M(mat):mat);m.position.set(x,y,z);m.castShadow=false;m.receiveShadow=false;p.add(m);return m};
const RB=(w,h,d,rad,c,x,y,z,p)=>add(new RoundedBoxGeometry(w,h,d,4,rad),c,x,y,z,p);
const GLD=new THREE.MeshPhysicalMaterial({color:'#E8C068',metalness:.6,roughness:.25,clearcoat:.5,emissive:new THREE.Color('#5A4010'),emissiveIntensity:.25});
const hexRing2=(r,t)=>new THREE.Mesh(new THREE.TorusGeometry(r,t,6,6),new THREE.MeshPhysicalMaterial({color:'#E8C068',metalness:.6,roughness:.25,clearcoat:.5}));
const NEONG=M('#FFD27A',{emissive:new THREE.Color('#FFA826'),emissiveIntensity:DAY?.9:1.7});   // warm gold neon edges
const NEONB=M('#7FF2FF',{emissive:new THREE.Color('#14C8E8'),emissiveIntensity:DAY?1.0:2.0});   // cyan neon (replaces purple)
const marbleT=tex(512,256,(g,w,h)=>{g.fillStyle='#E9D9BF';g.fillRect(0,0,w,h);g.strokeStyle='rgba(120,95,65,.35)';g.lineWidth=2;for(let y=0;y<h;y+=85){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();for(let x=(y/85%2)*90;x<w;x+=180){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+85);g.stroke()}}});marbleT.wrapS=marbleT.wrapT=THREE.RepeatWrapping;
const MARB=(rx=4,ry=1,side=THREE.FrontSide)=>{const t=marbleT.clone();t.needsUpdate=true;t.repeat.set(rx,ry);return M('#fff',{map:t,roughness:.32,side})};
const SLATE=new THREE.MeshPhysicalMaterial({color:'#3D5F80',metalness:.55,roughness:.25,clearcoat:1,side:THREE.DoubleSide});
/* v525 玻璃質感：斜向反光條＋上下漸層，看得出是玻璃但不擋裡面的書 */
const glassT=tex(256,128,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(.45,'rgba(205,245,250,.18)');gr.addColorStop(1,'rgba(160,230,240,.35)');g.fillStyle=gr;g.fillRect(0,0,w,h);g.save();g.transform(1,0,-.55,1,0,0);for(const [x,ww,a] of[[40,26,.55],[78,8,.4],[170,34,.35],[214,6,.45],[300,14,.3]]){const lg=g.createLinearGradient(x,0,x+ww,0);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(.5,`rgba(255,255,255,${a})`);lg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=lg;g.fillRect(x,0,ww,h)}g.restore();g.fillStyle='rgba(255,255,255,.7)';g.fillRect(0,0,w,3)});glassT.wrapS=glassT.wrapT=THREE.RepeatWrapping;glassT.repeat.set(14,1);
const GLASS=new THREE.MeshPhysicalMaterial({color:'#E4F6FA',map:glassT,transparent:true,opacity:.42,roughness:.03,clearcoat:1,side:THREE.DoubleSide,depthWrite:false});
const libT=tex(512,512,(q,w,h)=>{q.fillStyle='#5A3A22';q.fillRect(0,0,w,h);const C=['#24365F','#8A2A38','#2A6650','#1E7A88','#9A6028','#3B4A80','#C09040','#E8D2A8'];for(let row=0;row<6;row++){const y0=row*h/6;q.fillStyle='#B88448';q.fillRect(0,y0+h/6-16,w,16);let x=0,i=row*3;while(x<w){const sw=20+(i*13)%4*7,sh=h/6-34-(i*7)%3*14;q.fillStyle=C[(i*5)%8];q.fillRect(x,y0+h/6-16-sh,sw,sh);q.fillStyle='#F0CC78';q.fillRect(x,y0+h/6-16-sh+9,sw,3);x+=sw+2;i++}}
 const gr=q.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,200,120,.35)');gr.addColorStop(1,'rgba(255,170,80,.15)');q.fillStyle=gr;q.fillRect(0,0,w,h)});libT.wrapS=libT.wrapT=THREE.RepeatWrapping;
const LIB=(rx=2,ry=1)=>{const t=libT.clone();t.needsUpdate=true;t.repeat.set(rx,ry);return M('#fff',{map:t,emissive:new THREE.Color('#fff'),emissiveMap:t,emissiveIntensity:DAY?.5:1.15,roughness:.7,side:THREE.DoubleSide})};
const WARM=(i=1)=>M('#FFC070',{emissive:new THREE.Color('#FFA040'),emissiveIntensity:(DAY?.6:1.5)*i,side:THREE.DoubleSide});

await __y();
// ===== 3D bookshelf unit (instanced books)
const BKC=['#24365F','#8A2A38','#2A6650','#1E7A88','#9A6028','#3B4A80','#C09040','#6B2A50','#2F5A3A','#B8483A','#E8D2A8'];
let bsSeed=3;const bsr=()=>(bsSeed=(bsSeed*16807)%2147483647)/2147483647;
const WOOD=M('#7A4A26',{roughness:.6,emissive:new THREE.Color('#3A1E0A'),emissiveIntensity:DAY?.2:.5}),WOODB=M('#4A2A14',{roughness:.8,emissive:new THREE.Color('#5A2E10'),emissiveIntensity:DAY?.3:.7}),BOOKM=new THREE.MeshBasicMaterial({color:DAY?'#E8D8C0':'#FFD9A8'});
const bookGeo=new THREE.BoxGeometry(1,1,1);
const shelfUnit=(w,h,rows,parent,x,y,z,ry,lit=1)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 add(new THREE.BoxGeometry(w,h,.08),WOODB,0,h/2,-.3,g);
 for(const sx of[-1,1])add(new THREE.BoxGeometry(.12,h,.7),WOOD,sx*w/2,h/2,0,g);
 const rh=h/rows;for(let r=0;r<=rows;r++)add(new THREE.BoxGeometry(w,.08,.7),WOOD,0,r*rh,0,g);
 add(new THREE.BoxGeometry(w+.1,.06,.06),GLD,0,h,.36,g);
 const list=[];for(let r=0;r<rows;r++){let bx=-w/2+.1;while(bx<w/2-.12){const bw=.07+bsr()*.09,bh=rh*(.55+bsr()*.35);list.push([bx+bw/2,r*rh+.04+bh/2,bw,bh,.45+bsr()*.1]);bx+=bw+.01;if(bsr()<.06)bx+=.12}}
 const im=new THREE.InstancedMesh(bookGeo,BOOKM,list.length);const m4=new THREE.Matrix4(),col=new THREE.Color();
 list.forEach(([bx,by,bw,bh,bd],i)=>{m4.makeScale(bw,bh,bd);m4.setPosition(bx,by,.02);im.setMatrixAt(i,m4);col.set(BKC[(i*7+r0(i))%BKC.length]);im.setColorAt(i,col)});im.castShadow=false;im.receiveShadow=true;g.add(im);
 // warm shelf lights
 if(lit){for(let r=1;r<=rows;r++)add(new THREE.BoxGeometry(w-.2,.03,.05),M('#FFE2A8',{emissive:new THREE.Color('#FFB860'),emissiveIntensity:DAY?.6:1.6}),0,r*rh-.06,.3,g)}
 return g};
const r0=(i)=>(i*13)%5;


const logoTex=(col='#F3D58E')=>{const c=document.createElement('canvas');c.width=c.height=512;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const im=new Image();im.onload=()=>{const g=c.getContext('2d');g.clearRect(0,0,512,512);const s=Math.min(512/im.width,512/im.height);const w=im.width*s,h=im.height*s;g.drawImage(im,(512-w)/2,(512-h)/2,w,h);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,512,512);t.needsUpdate=true};im.src='office-logo-512.png';return t};
const ISLE_COL='#1E9AAE';
const medal=(r,bg,x,y,z,p,rotY=0)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rotY;p.add(g);const rim=new THREE.Mesh(new THREE.CylinderGeometry(r+.22,r+.22,.22,56),GLD);rim.rotation.x=Math.PI/2;g.add(rim);
 const face=new THREE.Mesh(new THREE.CircleGeometry(r,56),new THREE.MeshStandardMaterial({color:bg,roughness:.4}));face.position.z=.12;g.add(face);
 const lg=new THREE.Mesh(new THREE.PlaneGeometry(r*2.15,r*2.15),new THREE.MeshBasicMaterial({map:logoTex(),transparent:true,depthWrite:false}));lg.position.set(0,0,.13);g.add(lg);return g};
const flag=(col,x,y,z,p)=>{add(new THREE.CylinderGeometry(.07,.07,4.2,10),GLD,x,y+2.1,z,p);add(new THREE.SphereGeometry(.16,12,8),GLD,x,y+4.3,z,p);
 const c=document.createElement('canvas');c.width=384;c.height=256;const g=c.getContext('2d');g.fillStyle=col;g.fillRect(0,0,384,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const im=new Image();im.onload=()=>{g.drawImage(im,132,34,120,120);g.fillStyle='#F6DC9A';g.font='700 40px WYRound,Georgia,serif';g.textAlign='center';g.fillText('WEIYANG',192,205);t.needsUpdate=true};im.src='office-logo-512.png';
 return add(new THREE.PlaneGeometry(2.1,1.4),new THREE.MeshStandardMaterial({map:t,side:THREE.DoubleSide,roughness:.6}),x+1.1,y+3.55,z,p)};

const arch=(w,h)=>{const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2,h-w/2);s.absarc(0,h-w/2,w/2,Math.PI,0,true);s.lineTo(w/2,0);s.lineTo(-w/2,0);return s};
const tube=(pts,rad,mat,p=P,closed=false)=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,closed),Math.max(24,Math.round(pts.length*1.5)),rad,6,closed),mat,0,0,0,p);
const arcPts=(R,y,a0,a1,n=80)=>{const p=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;p.push(new THREE.Vector3(Math.sin(a)*R,y,Math.cos(a)*R))}return p};
const D=Math.PI/180;
const plazaT=tex(512,512,(g,w0,h0)=>{g.scale(.5,.5);const w=1024,h=1024;g.fillStyle='#CFC6BC';g.fillRect(0,0,w,h);g.strokeStyle='rgba(90,80,70,.35)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,h);g.stroke();g.beginPath();g.moveTo(0,i*128);g.lineTo(w,i*128);g.stroke()}});plazaT.wrapS=plazaT.wrapT=THREE.RepeatWrapping;plazaT.repeat.set(7,7);
add(new THREE.CylinderGeometry(26,26,.2,96),M('#fff',{map:plazaT,roughness:.12,metalness:.2}),0,.9,0);
var mcT;/* v545 陳老闆：魔法陣改用線條形狀畫（原本 1024 大圖約 5.3MB），近看更銳利、不糊不鋸齒；外圈文字用一條窄圖 */const wySigil=(()=>{const S=1/1024,PX=v=>v*S;const pos=[],col=[],idx=[];const C={g:new THREE.Color('#FFD27A'),c:new THREE.Color('#5FE6F5'),w:new THREE.Color('#FFE6A8')};
 const quad=(ax,ay,bx,by,cx_,cy_,dx,dy,k)=>{const b=pos.length/3;for(const [x,y] of[[ax,ay],[bx,by],[cx_,cy_],[dx,dy]]){pos.push(x,0,y);col.push(k.r,k.g,k.b)}idx.push(b,b+1,b+2,b,b+2,b+3)};
 const ring=(r,lw,k,n=160)=>{const r0=PX(r-lw/2),r1=PX(r+lw/2);for(let i=0;i<n;i++){const a0=i/n*Math.PI*2,a1=(i+1)/n*Math.PI*2;quad(Math.cos(a0)*r0,Math.sin(a0)*r0,Math.cos(a0)*r1,Math.sin(a0)*r1,Math.cos(a1)*r1,Math.sin(a1)*r1,Math.cos(a1)*r0,Math.sin(a1)*r0,k)}};
 const seg=(x0,y0,x1,y1,lw,k)=>{const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L*lw/2,ny=dx/L*lw/2,ex=dx/L*lw/2,ey=dy/L*lw/2;x0-=ex;y0-=ey;x1+=ex;y1+=ey;quad(PX(x0+nx),PX(y0+ny),PX(x1+nx),PX(y1+ny),PX(x1-nx),PX(y1-ny),PX(x0-nx),PX(y0-ny),k)};
 const poly=(pts,lw,k)=>{for(let i=0;i<pts.length-1;i++)seg(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],lw,k)};
 ring(500,10,C.g);ring(470,4,C.c);ring(380,6,C.g);ring(300,3,C.c);ring(150,6,C.g);
 for(let i=0;i<48;i++){const a=i/48*Math.PI*2,r2=i%4?445:420;seg(Math.cos(a)*470,Math.sin(a)*470,Math.cos(a)*r2,Math.sin(a)*r2,3,C.c)}
 {const P=[];for(let i=0;i<=16;i++){const a=-Math.PI/2+i*Math.PI/8,r=i%2?160:370;P.push([Math.cos(a)*r,Math.sin(a)*r])}poly(P,5,C.g)}
 for(const off of[0,Math.PI/6]){const P=[];for(let i=0;i<=6;i++){const a=off+i*Math.PI/3;P.push([Math.cos(a)*300,Math.sin(a)*300])}poly(P,4,C.c)}
 const qc=(x0,y0,qx,qy,x1,y1,n=14)=>{const P=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;P.push([u*u*x0+2*u*t*qx+t*t*x1,u*u*y0+2*u*t*qy+t*t*y1])}return P};
 for(const sx of[-1,1]){const P=[...qc(0,40,sx*45,20,sx*90,40),[sx*90,-40],...qc(sx*90,-40,sx*45,-60,0,-40),[0,40]];poly(P,6,C.w)}
 const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));lg.setAttribute('color',new THREE.Float32BufferAttribute(col,3));lg.setIndex(idx);lg.computeBoundingSphere();
 const tT=tex(1280,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#FFE6A8';g.font='bold 44px WYRound,serif';g.textAlign='center';g.textBaseline='middle';const txt='YES, WE DO ・ WEI & YANG ・ ';for(let i=0;i<txt.length;i++)g.fillText(txt[i],(i+.5)/txt.length*w,h/2)});tT.wrapS=THREE.RepeatWrapping;tT.repeat.x=2;
 const tg=(()=>{const n=180,r0=PX(425-32),r1=PX(425+32),P=[],U=[],I=[];const L=28;for(let i=0;i<=n;i++){const a=-Math.PI/2+(i/n)*Math.PI*2-(.5/L)*Math.PI*2;P.push(Math.cos(a)*r1,0,Math.sin(a)*r1,Math.cos(a)*r0,0,Math.sin(a)*r0);U.push(i/n,1,i/n,0);if(i<n){const b=i*2;I.push(b,b+1,b+3,b,b+3,b+2)}}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));G.setIndex(I);G.computeBoundingSphere();return G})();
 return (size,o={})=>{const G=new THREE.Group();const k=size;const lm=new THREE.Mesh(lg,new THREE.MeshBasicMaterial(Object.assign({vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide},o)));const tm=new THREE.Mesh(tg,new THREE.MeshBasicMaterial(Object.assign({map:tT,transparent:true,depthWrite:false,side:THREE.DoubleSide},o)));for(const m of[lm,tm]){m.scale.set(k,1,k);m.userData.keep=true;G.add(m)}return G}})();
 {const c=new THREE.Group();c.position.set(0,1.02,24.5);P.add(c);
 add(new THREE.CylinderGeometry(5.6,5.6,.02,96),M('#E9E1D6',{roughness:.15,metalness:.2}),0,-.005,0,c);
 const mc=wySigil(11);mc.position.y=.03;c.add(mc);
 for(const [rr,t,m] of[[5.55,.07,GLD],[4.25,.05,GLD]]){const g=add(new THREE.TorusGeometry(rr,t,8,72),m,0,.04,0,c);g.rotation.x=Math.PI/2}
 let q=31;const rq=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<30;i++){const a=rq()*6.28,rr=1+rq()*4.2;add(new THREE.SphereGeometry(.05,8,6),i%2?NEONB:NEONG,Math.cos(a)*rr,.3+rq()*2.2,Math.sin(a)*rr,c).castShadow=false}}

const Y0=1.0;const B=new THREE.Group();P.add(B);
const R1=16;const A0=-24*D,A1=24*D;const RG=new THREE.Group();RG.position.z=-26;B.add(RG);   // building wraps front 236°
await __y();
// ---- ground floor colonnade (R=15), glass + library behind
const RR1=42;
add(new THREE.CylinderGeometry(RR1-4.6,RR1-4.6,10.5,64,1,true,A0,A1-A0),M('#6A3E1E',{roughness:.8,side:THREE.DoubleSide,emissive:new THREE.Color('#7A4418'),emissiveIntensity:DAY?.35:.8}),0,Y0+5.2,0,RG);
for(let k=0;k<26;k++){const a=A0+(A1-A0)*(k+.5)/26;if(Math.abs(a)<7*D)continue;const rr=RR1-4.1;shelfUnit(3.0,3.2,4,RG,Math.sin(a)*rr,Y0+.15,Math.cos(a)*rr,a);shelfUnit(3.0,3.2,4,RG,Math.sin(a)*rr,Y0+3.55,Math.cos(a)*rr,a)}
for(const yy of[3.4,6.8]){add(new THREE.CylinderGeometry(RR1-.3,RR1-.3,.18,64,1,false,A0,A1-A0),M('#5A3A22',{roughness:.5}),0,Y0+yy,0,RG);tube(arcPts(RR1-.35,Y0+yy+.6,A0,A1),.03,GLD,RG)}
{const CCs=['#24365F','#8A2A38','#2A6650','#1E7A88','#9A6028','#3B4A80'];for(let k=0;k<6;k++){const a=A0+(A1-A0)*(k+.5)/6;if(Math.abs(a)<9.5*D)continue;const cx=Math.sin(a)*(RR1-1.8),cz=Math.cos(a)*(RR1-1.8);
 add(new THREE.CylinderGeometry(.1,.1,10,12),GLD,cx,Y0+5,cz,RG);for(let i=0;i<30;i++){const t=i*.5,yy=Y0+.3+i*.33;const st=new THREE.Group();st.position.set(cx,yy,cz);st.rotation.y=t;RG.add(st);add(new THREE.BoxGeometry(1.1,.12,.42),M(CCs[i%6]),.55,0,0,st);add(new THREE.BoxGeometry(1.0,.06,.38),M('#F4E6C8'),.55,.08,0,st)}
 const rail=[];for(let i=0;i<=60;i++){const t=i*.25;rail.push(new THREE.Vector3(cx+Math.cos(t)*1.12,Y0+.9+i*.165,cz-Math.sin(t)*1.12))}tube(rail,.03,GLD,RG);
 }}
add(new THREE.CylinderGeometry(RR1,RR1,6.6,64,1,true,A0,A1-A0),GLASS,0,Y0+3.3,0,RG);
for(let i=0;i<=24;i++){const a=A0+(A1-A0)*i/24;if(Math.abs(a)<9.5*D)continue;const big=i%3==0;
 add(new THREE.BoxGeometry(big?1.1:.18,6.6,big?.8:.18),big?MARB(.3,1):GLD,Math.sin(a)*(RR1+.1),Y0+3.3,Math.cos(a)*(RR1+.1),RG).rotation.y=a;
 if(big)add(new THREE.SphereGeometry(.16,12,10),NEONG,Math.sin(a)*(RR1+.6),Y0+4.6,Math.cos(a)*(RR1+.6),RG)}
await __y();
// mid ring slab (big white canopy) with neon edges
for(const [b0,b1] of[[A0-2*D,-9.5*D],[9.5*D,A1+2*D]]){add(new THREE.CylinderGeometry(RR1+1.0,RR1+1.0,1.0,64,1,false,b0,b1-b0),MARB(5,.3),0,Y0+7.1,0,RG);
 tube(arcPts(RR1+1.05,Y0+7.62,b0,b1,40),.07,NEONG,RG);tube(arcPts(RR1+1.05,Y0+6.6,b0,b1,40),.06,NEONB,RG)}
await __y();
// neon text ribbon just below/around slab (left & right)
/* v563 只畫一段（900px 一個循環），重複貼滿＝原 4096 寬同一畫面 */const ribT=tex(900,160,(g,w,h)=>{g.clearRect(0,0,w,h);const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(80,225,240,.08)');gr.addColorStop(.5,'rgba(80,225,240,.32)');gr.addColorStop(1,'rgba(80,225,240,.08)');g.fillStyle=gr;g.fillRect(0,0,w,h);
 g.fillStyle='rgba(220,253,255,.95)';g.fillRect(0,4,w,5);g.fillRect(0,h-9,w,5);g.font='bold 78px WYRound,serif';g.textBaseline='middle';let x=30;while(x<w){g.fillText('YES, WE DO',x,h/2+4);x+=560;g.fillText('YES, WE DO!',x,h/2+4);x+=340}});ribT.wrapS=THREE.RepeatWrapping;ribT.repeat.x=4096/900;
for(const [a0,a1] of[[A0-3*D,-9*D],[9*D,A1+3*D]]){const m=add(new THREE.CylinderGeometry(RR1+2.1,RR1+2.1,1.6,64,1,true,a0,a1-a0),new THREE.MeshStandardMaterial({map:ribT,transparent:true,emissive:new THREE.Color('#9FF6FF'),emissiveMap:ribT,emissiveIntensity:DAY?.8:1.4,side:THREE.DoubleSide,depthWrite:false}),0,Y0+5.6,0,RG);m.castShadow=false;m.rotation.x=.03}
await __y();
// ---- second floor glass band (R=11) set back
const R2=38;
add(new THREE.CylinderGeometry(R2-1.6,R2-1.6,3.8,64,1,true,A0,A1-A0),M('#8A5228',{roughness:.8,side:THREE.DoubleSide,emissive:new THREE.Color('#E07A2A'),emissiveIntensity:DAY?.45:1.05}),0,Y0+9.6,0,RG);
/* v525 二樓暖光：天花板燈帶＋地面暖光，夜裡看得到二樓一圈暖黃 */
tube(arcPts(R2-.5,Y0+11.35,A0,A1,48),.14,WARM(1.5),RG);tube(arcPts(R2-1.0,Y0+11.2,A0,A1,48),.05,WARM(1.0),RG);
add(new THREE.CylinderGeometry(R2-.3,R2-.3,.12,64,1,false,A0,A1-A0),M('#C88A4A',{emissive:new THREE.Color('#FFB060'),emissiveIntensity:DAY?.3:.75}),0,Y0+7.78,0,RG);
for(let k=0;k<24;k++){const a=A0+(A1-A0)*(k+.5)/24;const rr=R2-1.2;shelfUnit(2.9,3.5,4,RG,Math.sin(a)*rr,Y0+7.75,Math.cos(a)*rr,a)}
/* v525 二樓玻璃帶一點暖色，夜裡透出暖黃光 */add(new THREE.CylinderGeometry(R2,R2,3.8,64,1,true,A0,A1-A0),new THREE.MeshPhysicalMaterial({color:'#FFE6C0',map:glassT,transparent:true,opacity:.34,roughness:.03,clearcoat:1,side:THREE.DoubleSide,depthWrite:false,emissive:new THREE.Color('#FFA040'),emissiveIntensity:DAY?.25:.55}),0,Y0+9.6,0,RG);
for(let i=0;i<=40;i++){const a=A0+(A1-A0)*i/40;add(new THREE.BoxGeometry(.1,3.8,.1),GLD,Math.sin(a)*(R2+.02),Y0+9.6,Math.cos(a)*(R2+.02),RG)}
tube(arcPts(R2+.05,Y0+8.4,A0,A1),.05,GLD,RG);
await __y();
// upper ring roof (slate) with neon edge
add(new THREE.CylinderGeometry(R2+1.6,R2+.6,.7,64,1,false,A0-3*D,A1-A0+6*D),SLATE,0,Y0+11.85,0,RG);
tube(arcPts(R2+1.62,Y0+12.2,A0-3*D,A1+3*D),.07,NEONG,RG);tube(arcPts(R2+1.1,Y0+11.5,A0-3*D,A1+3*D),.05,NEONB,RG);
for(const a of[A0-2*D,A1+2*D]){const x=Math.sin(a)*42,z=Math.cos(a)*42-26;add(new RoundedBoxGeometry(2.4,7.6,6,3,.2),MARB(1,1.5),x,Y0+3.8,z-2,B).rotation.y=a}
await __y();
// ---- top rotunda glass (R=7)
const R3=7.2;
add(new THREE.CylinderGeometry(R3-.6,R3-.6,3.4,96,1,true),WARM(.9),0,Y0+14.0,-1,B);
add(new THREE.CylinderGeometry(R3,R3,3.4,96,1,true),GLASS,0,Y0+14.0,-1,B);
for(let i=0;i<36;i++){const a=i/36*Math.PI*2;add(new THREE.BoxGeometry(.1,3.4,.1),GLD,Math.sin(a)*R3,Y0+14.0,Math.cos(a)*R3-1,B)}
add(new THREE.CylinderGeometry(R3+1.0,R3+.4,.6,96),SLATE,0,Y0+16.0,-1,B);{const t=add(new THREE.TorusGeometry(R3+1.0,.07,8,160),NEONG,0,Y0+16.3,-1,B);t.rotation.x=Math.PI/2}
add(new THREE.CylinderGeometry(R3-1.5,R3-.6,1.0,96),M('#F4EADB',{roughness:.3}),0,Y0+16.8,-1,B);
await __y();
// ---- upper-left "bow" volume: slate prow pointing left-front
{const g=new THREE.Group();B.add(g);const ang=-58*D;g.rotation.y=ang;
 // body: wedge from r=7 to r=17 (tip), along local +z
 const sh=new THREE.Shape();sh.moveTo(-4.2,7);sh.lineTo(4.2,7);sh.lineTo(3.0,14.5);sh.lineTo(0,17.5);sh.lineTo(-3.0,14.5);sh.lineTo(-4.2,7);
 const body=new THREE.ExtrudeGeometry(sh,{depth:3.2,bevelEnabled:false});body.rotateX(Math.PI/2);body.translate(0,Y0+12.0,0);add(body,MARB(2,1),0,0,0,g);
 // glass band on its sides
 const gb=new THREE.ExtrudeGeometry(sh,{depth:1.6,bevelEnabled:false});gb.rotateX(Math.PI/2);gb.translate(0,Y0+10.4,0);const gm=add(gb,WARM(.8),0,0,0,g);gm.scale.set(.97,1,.98);
 // slate roof sloping up to prow tip
 const rs=new THREE.Shape();rs.moveTo(-4.8,6.2);rs.lineTo(4.8,6.2);rs.lineTo(3.4,14.8);rs.lineTo(0,18.6);rs.lineTo(-3.4,14.8);rs.lineTo(-4.8,6.2);
 const roof=new THREE.ExtrudeGeometry(rs,{depth:.45,bevelEnabled:false});roof.rotateX(Math.PI/2);const pp=roof.attributes.position;for(let i=0;i<pp.count;i++){const z=pp.getZ(i);pp.setY(i,pp.getY(i)+Y0+12.4+Math.max(0,z-8)*.32)}roof.computeVertexNormals();add(roof,SLATE,0,0,0,g);
 const rp=[[-4.8,6.2],[-3.4,14.8],[0,18.6],[3.4,14.8],[4.8,6.2]].map(([x,z])=>new THREE.Vector3(x,Y0+12.45+Math.max(0,z-8)*.32,z));tube(rp,.07,NEONG,g);
 for(let i=0;i<9;i++){const x=-3.6+i*.9;add(new THREE.BoxGeometry(.08,1.6,.08),GLD,x,Y0+9.6,7+(Math.abs(x)<3?0:0),g)}}
await __y();
// ---- entrance: big shell arch protruding front
const F=new THREE.Group();F.name='wyKnowArch';/* v565 只加名字，給零之法陣量拱門位置，畫面不變 */F.position.set(-.8,Y0,R1+1.2);B.add(F);
{const AW=8.4,AH=8.0;
 {const yC=AH-AW/2+.2,rI=AW/2+.05,rO=6.0,N=9,gap=.035;
  const TGLW=new THREE.MeshPhysicalMaterial({color:'#5FD0DE',transparent:true,opacity:.82,roughness:.05,clearcoat:1,emissive:new THREE.Color('#1FB6CC'),emissiveIntensity:DAY?.35:.8});
  // legs (marble) with vertical light channel
  for(const sx of[-1,1]){const lg=new THREE.Shape();lg.moveTo(sx*rI,0);lg.lineTo(sx*rO,0);lg.lineTo(sx*rO,yC);lg.lineTo(sx*rI,yC);lg.lineTo(sx*rI,0);
   add(new THREE.ExtrudeGeometry(lg,{depth:3.6,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:2}),MARB(1,1.5),0,0,-2.6,F);
   const cx=sx*(rI+rO)/2;const nh=yC-.9;
   {const LEG=2;const W=256,H=680;const lt=tex(W,H,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0B3440');gr.addColorStop(1,'#12505E');g.fillStyle=gr;g.fillRect(0,0,w,h);
     g.strokeStyle='#E8C468';g.fillStyle='#E8C468';g.lineCap='round';g.lineJoin='round';
     g.lineWidth=4;g.strokeRect(10,10,w-20,h-20);g.lineWidth=1.5;g.strokeRect(20,20,w-40,h-40);
     if(LEG==1){// golden vine with book pages
      g.lineWidth=5;g.beginPath();for(let y=h-30;y>30;y-=4){const x=w/2+Math.sin(y/60)*38;y==h-30?g.moveTo(x,y):g.lineTo(x,y)}g.stroke();
      for(let i=0;i<9;i++){const y=h-70-i*66,x0=w/2+Math.sin(y/60)*38,d=i%2?1:-1;g.lineWidth=3;g.beginPath();g.moveTo(x0,y);g.bezierCurveTo(x0+d*35,y-10,x0+d*70,y-30,x0+d*58,y-52);g.stroke();
       g.beginPath();g.arc(x0+d*50,y-50,9,0,Math.PI*1.6*(d>0?1:-1),d<0);g.stroke();
       // leaf
       g.beginPath();g.ellipse(x0+d*28,y-4,13,6,d*.5,0,7);g.fill();
       // tiny open book
       if(i%2==0){const bx=x0-d*48,by=y-26;g.strokeStyle='#8FF4FF';g.lineWidth=2.5;g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo(bx-12,by-6,bx-22,by-2);g.lineTo(bx-22,by+12);g.quadraticCurveTo(bx-12,by+8,bx,by+14);g.quadraticCurveTo(bx+12,by+8,bx+22,by+12);g.lineTo(bx+22,by-2);g.quadraticCurveTo(bx+12,by-6,bx,by);g.lineTo(bx,by+14);g.stroke();g.strokeStyle='#E8C468'}}
      g.beginPath();g.arc(w/2,40,8,0,7);g.fill()}
     else if(LEG==2){// star chart
      let q=7;const r=()=>(q=(q*16807)%2147483647)/2147483647;const P=[];for(let i=0;i<22;i++)P.push([40+r()*(w-80),45+i*(h-90)/21+(r()-.5)*20]);
      g.strokeStyle='rgba(150,246,255,1)';g.lineWidth=4.2;g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();
      g.strokeStyle='rgba(240,206,120,1)';for(let i=0;i<20;i+=3){g.beginPath();g.moveTo(...P[i]);g.lineTo(...P[i+2]);g.stroke()}
      g.strokeStyle='rgba(232,196,104,.6)';g.lineWidth=2.6;for(const [cy,rr] of[[170,70],[500,80]]){g.beginPath();g.arc(w/2,cy,rr,0,7);g.stroke();g.setLineDash([4,6]);g.beginPath();g.arc(w/2,cy,rr-14,0,7);g.stroke();g.setLineDash([])}
      P.forEach(([x,y],i)=>{const s=i%4==0?13:8;g.fillStyle=i%3?'#FFE6A8':'#BFF8FF';g.beginPath();for(let k=0;k<8;k++){const a=k/8*Math.PI*2,rr=k%2?s*.4:s;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.fill()});
      g.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<46;i++){g.beginPath();g.arc(25+r()*(w-50),25+r()*(h-50),r()*2.2+.8,0,7);g.fill()}}
     else{// art deco
      const cx2=w/2;g.lineWidth=2.5;for(let k=0;k<7;k++){g.beginPath();g.arc(cx2,170,20+k*16,Math.PI,0);g.stroke()}
      for(let k=0;k<13;k++){const a=Math.PI+k/12*Math.PI;g.beginPath();g.moveTo(cx2,170);g.lineTo(cx2+Math.cos(a)*118,170+Math.sin(a)*118);g.stroke()}
      g.beginPath();g.moveTo(30,172);g.lineTo(w-30,172);g.stroke();
      for(let i=0;i<3;i++){const x=cx2+(i-1)*34;g.lineWidth=i==1?5:3;g.beginPath();g.moveTo(x,190);g.lineTo(x,h-40);g.stroke()}
      for(let y=240;y<h-60;y+=70){g.lineWidth=3;g.beginPath();g.moveTo(40,y);g.lineTo(cx2,y-30);g.lineTo(w-40,y);g.stroke();g.strokeStyle='#8FF4FF';g.lineWidth=2;g.beginPath();g.moveTo(60,y+14);g.lineTo(cx2,y-12);g.lineTo(w-60,y+14);g.stroke();g.strokeStyle='#E8C468'}
      for(const yy of[h-40,40]){g.fillRect(30,yy-3,w-60,6)}
      g.beginPath();g.moveTo(cx2,h-110);g.lineTo(cx2+22,h-80);g.lineTo(cx2,h-50);g.lineTo(cx2-22,h-80);g.closePath();g.fill()}});
    const pm=new THREE.MeshPhysicalMaterial({map:lt,emissive:new THREE.Color('#ffffff'),emissiveMap:lt,emissiveIntensity:DAY?.35:.7,roughness:.08,metalness:.2,clearcoat:1});
    add(new THREE.PlaneGeometry(1.4,3.72),pm,cx,2.05,1.25,F);
    {const fr=[[-.74,.17],[.74,.17],[.74,3.93],[-.74,3.93]].map(([x,y])=>new THREE.Vector3(cx+x,y,1.27));tube(fr,.045,GLD,F,true)}}
}
  // floating voussoirs (alternating marble / glowing glass) with light gaps
  for(let k=0;k<N;k++){const a0=k/N*Math.PI+gap,a1=(k+1)/N*Math.PI-gap;const sh=new THREE.Shape();sh.absarc(0,yC,rO,a0,a1,false);sh.absarc(0,yC,rI,a1,a0,true);
   const mat=k%2?TGLW:MARB(1,1);add(new THREE.ExtrudeGeometry(sh,{depth:3.6,bevelEnabled:true,bevelSize:.08,bevelThickness:.1,bevelSegments:2,curveSegments:16}),mat,0,0,-2.6,F);
   const eo=[],ei=[];for(let q=0;q<=12;q++){const a=a0+(a1-a0)*q/12;eo.push(new THREE.Vector3(Math.cos(a)*(rO-.05),yC+Math.sin(a)*(rO-.05),1.2));ei.push(new THREE.Vector3(Math.cos(a)*(rI+.05),yC+Math.sin(a)*(rI+.05),1.2))}
   tube(eo,.045,k%2?NEONG:NEONB,F);tube(ei,.035,k%2?NEONB:NEONG,F);
   // outer gold blade segment
   const bl=new THREE.Shape();bl.absarc(0,yC,rO+.75,a0+.01,a1-.01,false);bl.absarc(0,yC,rO+.25,a1-.01,a0+.01,true);add(new THREE.ExtrudeGeometry(bl,{depth:.35,bevelEnabled:false,curveSegments:12}),GLD,0,0,.6,F)}
  // glowing gaps
  for(let k=1;k<N;k++){const a=k/N*Math.PI;const m=add(new THREE.BoxGeometry(rO-rI,.09,3.2),M('#BFF8FF',{emissive:new THREE.Color('#33D6EE'),emissiveIntensity:DAY?1.2:2.4}),Math.cos(a)*(rI+rO)/2,yC+Math.sin(a)*(rI+rO)/2,-1.0,F);m.rotation.z=a;m.castShadow=false}
 }
 // neon arch outlines
 const ap=(w,h,z)=>{const p=arch(w,h).getPoints(100).map(v=>new THREE.Vector3(v.x,v.y,z));return p.slice(0,p.length-1)};
 tube(ap(AW+.25,AH+.12,1.15),.09,NEONG,F);tube(ap(AW-.4,AH-.25,-.4),.05,NEONG,F);
 const hp=[];for(let i=0;i<=80;i++){const a=Math.PI*i/80;hp.push(new THREE.Vector3(Math.cos(a)*6.62,AH-AW/2+.2+Math.sin(a)*6.62,1.15))}tube(hp,.08,NEONG,F);
 // glass doors: 3 panels each side, gold frames
 // ---- portal depth: nested receding arches with neon edges
 for(let k=1;k<=3;k++){const w=AW-.0-k*.0,dz=-k*.35;const ow=AW+.6-k*.0;const sh=arch(AW+.9-k*.05,AH+.45-k*.03);sh.holes.push(new THREE.Path(arch(AW-k*.02,AH-k*.01).getPoints(80).map(p=>new THREE.Vector2(p.x,p.y))));}
 for(let k=0;k<4;k++){const sc2=1-k*.06,z=.9-k*.55;const ow=AW*sc2+.5,oh=AH*sc2+.25,iw=AW*sc2,ih=AH*sc2;const sh=arch(ow,oh);sh.holes.push(new THREE.Path(arch(iw,ih).getPoints(80).map(p=>new THREE.Vector2(p.x,p.y))));
  add(new THREE.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:false,curveSegments:64}),k%2?MARB(1,1):new THREE.MeshPhysicalMaterial({color:'#2A93A6',metalness:.4,roughness:.22,clearcoat:.9}),0,0,z-.3,F);
  const pp=arch(iw+.02,ih+.01).getPoints(100).map(v=>new THREE.Vector3(v.x,v.y,z+.02));pp.pop();tube(pp,.035,k%2?NEONG:NEONB,F)}
 // logo medal (island colour)
 medal(1.9,ISLE_COL,0,AH+1.7,3.1,F);
 // floating holographic half ring in front
 for(const [s0,s1] of[[0,.36],[.64,1]]){const pts=[];for(let i=0;i<=40;i++){const a=(s0+(s1-s0)*i/40)*Math.PI;pts.push(new THREE.Vector3(Math.cos(a)*(AW/2+1.9),AH-AW/2+Math.sin(a)*(AW/2+1.9),2.6))}tube(pts,.05,NEONB,F);
  const p2=pts.map(v=>new THREE.Vector3(v.x*1.04,(v.y-(AH-AW/2))*1.04+(AH-AW/2),2.75));tube(p2,.025,NEONG,F)}
 // side light pylons
 for(const sx of[-1,1]){const x=sx*(AW/2+2.3);add(new RoundedBoxGeometry(.7,8.6,.7,3,.2),new THREE.MeshPhysicalMaterial({color:'#5FC9D8',transparent:true,opacity:.75,roughness:.05,clearcoat:1,emissive:new THREE.Color('#1FA8BC'),emissiveIntensity:DAY?.3:.7}),x,4.3,1.9,F);
  add(new THREE.BoxGeometry(.06,8.0,.06),NEONB,x,4.3,2.27,F);add(new THREE.ConeGeometry(.38,1.0,4),GLD,x,9.1,1.9,F).rotation.y=Math.PI/4;add(new RoundedBoxGeometry(1.0,.4,1.0,3,.1),GLD,x,.2,1.9,F)}
 // ---- grand magic glass door (leaves slide into walls when opening)
 {const DZ=-1.15,yS=AH-AW/2,R=AW/2;const dpT=tex(256,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0E3A48');gr.addColorStop(1,'#145868');g.fillStyle=gr;g.fillRect(0,0,w,h);
   g.strokeStyle='rgba(255,210,120,.9)';g.lineWidth=3;let q=3;const rq=()=>(q=(q*16807)%2147483647)/2147483647;const P=[];for(let i=0;i<14;i++)P.push([20+rq()*(w-40),20+rq()*(h-40)]);for(let i=0;i<13;i++){g.beginPath();g.moveTo(...P[i]);g.lineTo(...P[i+1]);g.stroke()}g.fillStyle='#FFE6A8';P.forEach(([x,y])=>{g.beginPath();g.arc(x,y,5,0,7);g.fill()});
   g.strokeStyle='rgba(95,230,245,.85)';g.lineWidth=2;for(const [r,yy] of[[70,h*.35],[45,h*.35],[90,h*.72]]){g.beginPath();g.arc(w/2,yy,r,0,7);g.stroke()}
   for(let i=0;i<6;i++){const a=i/6*Math.PI*2;g.beginPath();g.moveTo(w/2,h*.35);g.lineTo(w/2+Math.cos(a)*70,h*.35+Math.sin(a)*70);g.stroke()}
   g.strokeStyle='rgba(255,210,120,.7)';g.lineWidth=2;for(let y=40;y<h;y+=120){g.beginPath();g.moveTo(10,y);g.lineTo(30,y);g.lineTo(40,y+10);g.stroke();g.beginPath();g.moveTo(w-10,y+60);g.lineTo(w-30,y+60);g.lineTo(w-40,y+70);g.stroke()}});
  const DG=new THREE.MeshPhysicalMaterial({map:dpT,emissive:new THREE.Color('#ffffff'),emissiveMap:dpT,emissiveIntensity:DAY?.45:.85,transparent:true,opacity:.92,roughness:.05,clearcoat:1,side:THREE.DoubleSide});
  // transom fan
  const fan=new THREE.Shape();fan.absarc(0,yS,R,0,Math.PI,false);fan.lineTo(R,yS);add(new THREE.ShapeGeometry(fan,48),DG,0,0,DZ,F);
  for(let i=0;i<=12;i++){const a=i/12*Math.PI;const p1=new THREE.Vector3(Math.cos(a)*1.25,yS+Math.sin(a)*1.25,DZ+.05),p2=new THREE.Vector3(Math.cos(a)*(R-.05),yS+Math.sin(a)*(R-.05),DZ+.05);tube([p1,p2],.035,GLD,F)}
  for(const rr of[1.2,2.6]){const pts=[];for(let i=0;i<=40;i++){const a=i/40*Math.PI;pts.push(new THREE.Vector3(Math.cos(a)*rr,yS+Math.sin(a)*rr,DZ+.06))}tube(pts,.05,GLD,F)}
  {const sun=add(new THREE.CircleGeometry(.6,32,0,Math.PI),M('#FFE6A8',{emissive:new THREE.Color('#FFB840'),emissiveIntensity:DAY?.6:1.3}),0,yS,DZ+.07,F)}
  add(new THREE.BoxGeometry(AW,.16,.14),GLD,0,yS,DZ+.05,F);
  // two leaves
  const leaf=(sx)=>{const g=new THREE.Group();g.position.set(sx*R/2,0,DZ);F.add(g);const w=R-.12,h=yS-.1;
   add(new THREE.PlaneGeometry(w,h),DG,0,h/2,0,g);
   const fr=[[-w/2,0],[w/2,0],[w/2,h],[-w/2,h],[-w/2,0]].map(([x,y])=>new THREE.Vector3(x,y,.05));tube(fr,.07,GLD,g);
   const ins=[[-w/2+.25,.25],[w/2-.25,.25],[w/2-.25,h-.25],[-w/2+.25,h-.25],[-w/2+.25,.25]].map(([x,y])=>new THREE.Vector3(x,y,.06));tube(ins,.025,NEONG,g);
   // diamond lattice clipped to inner rect
   const x0=-w/2+.25,x1=w/2-.25,y0=.25,y1=h-.25;const seg=(c,sgn)=>{const P=[];for(const x of[x0,x1]){const y=sgn*x+c;if(y>=y0-1e-6&&y<=y1+1e-6)P.push(new THREE.Vector3(x,y,.06))}for(const y of[y0,y1]){const x=(y-c)*sgn;if(x>=x0-1e-6&&x<=x1+1e-6)P.push(new THREE.Vector3(x,y,.06))}return P.length>=2?[P[0],P[1]]:null};
   add(new THREE.BoxGeometry(.09,1.5,.09),GLD,-sx*(w/2-.28),1.9,.14,g);add(new THREE.SphereGeometry(.09,10,8),GLD,-sx*(w/2-.28),2.68,.14,g);add(new THREE.SphereGeometry(.09,10,8),GLD,-sx*(w/2-.28),1.12,.14,g);
   return g};leaf(-1);leaf(1);
  // light seam + leak + floating sigil
  add(new THREE.BoxGeometry(.06,yS-.1,.05),M('#FFE6A8',{emissive:new THREE.Color('#FFC060'),emissiveIntensity:2.2}),0,(yS-.1)/2,DZ+.08,F);
  add(new THREE.BoxGeometry(AW-.3,.06,.05),M('#FFE6A8',{emissive:new THREE.Color('#FFC060'),emissiveIntensity:2.0}),0,.06,DZ+.08,F);
  {const sg=wySigil(3.4,{blending:THREE.AdditiveBlending,color:'#BFF8FF'});sg.rotation.x=Math.PI/2;sg.position.set(0,2.2,DZ+.45);F.add(sg);
   const r1=add(new THREE.TorusGeometry(1.85,.03,8,96),NEONB,0,2.2,DZ+.5,F);const r2=add(new THREE.TorusGeometry(1.95,.02,8,96),NEONG,0,2.2,DZ+.52,F)}
  // glowing threshold
  tube([new THREE.Vector3(-R,.04,DZ+.2),new THREE.Vector3(R,.04,DZ+.2)],.05,NEONB,F)}
 // interior visible: library hall, central desk, floating book with rings
 add(new THREE.PlaneGeometry(16,12),M('#6A3E1E',{emissive:new THREE.Color('#7A4418'),emissiveIntensity:DAY?.35:.8}),0,6,-9.3,F);
 for(const x of[-5.4,-2.7,2.7,5.4])for(const y of[0,3.6,7.2])shelfUnit(2.6,3.5,4,F,x,y,-8.9,0);
 for(const sx of[-1,1])for(const zz of[-3.2,-6])for(const y of[0,3.6])shelfUnit(2.6,3.5,4,F,sx*6.2,y,zz,-sx*Math.PI/2);
 {const stepM=M('#F2E6D2',{roughness:.3}),run=M('#1E8796',{roughness:.6});for(let i=0;i<10;i++){add(new THREE.BoxGeometry(3.4,.24,.55),stepM,0,.12+i*.24,-2.0-i*.55,F);add(new THREE.BoxGeometry(1.5,.26,.55),run,0,.13+i*.24,-2.0-i*.55,F)}
  add(new THREE.BoxGeometry(6.0,.3,1.6),stepM,0,2.5,-8.0,F);
  for(const sx of[-1,1]){for(let i=0;i<9;i++){add(new THREE.BoxGeometry(1.6,.24,.55),stepM,sx*(2.2+i*.42),2.7+i*.26,-8.0+i*.0,F)}
   tube([new THREE.Vector3(sx*.9,1.1,-1.8),new THREE.Vector3(sx*.9,3.4,-7.2),new THREE.Vector3(sx*2.3,3.6,-7.6),new THREE.Vector3(sx*5.8,5.9,-7.7)],.05,GLD,F)}}
 add(new THREE.PlaneGeometry(14,8),M('#F2DDB8',{roughness:.2,metalness:.15,emissive:new THREE.Color('#5A3A1A'),emissiveIntensity:.2}),0,.05,-5,F).rotation.x=-Math.PI/2;


 ;
 // wall sconces + planters at arch feet
 for(const s of[-1,1]){add(new THREE.SphereGeometry(.2,12,10),NEONG,s*5.4,4.6,1.3,F)}
}
await __y();
// big swooping slate band: from arch top-left sweeping up-right to tower
{const pts=[];for(let i=0;i<=40;i++){const t=i/40;pts.push(new THREE.Vector3(-6.8+t*11.0,Y0+8.4+t*5.8+Math.sin(t*Math.PI)*.8,R1+1.4-t*5.6))}
 const geo=new THREE.BufferGeometry();const pos=[],idx=[];const wdt=2.0;
 pts.forEach((p,i)=>{pos.push(p.x,p.y,p.z, p.x,p.y-wdt,p.z+.15)});for(let i=0;i<pts.length-1;i++){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}
 geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();add(geo,SLATE,0,0,0,B);
 tube(pts,.07,NEONG,B);tube(pts.map(p=>new THREE.Vector3(p.x,p.y-wdt,p.z+.15)),.05,NEONB,B)}
await __y();
// ---- tower with long banner (right of arch)
const T=new THREE.Group();T.position.set(4.6,Y0,R1-3.4);T.scale.setScalar(1.25);B.add(T);
await __y();
// magic-academy x future glass tower: lancet windows, spiral stair inside, slender spire with pinnacles + crystal tip
const TH=19;
const TGL=new THREE.MeshPhysicalMaterial({color:'#D8F6FA',transparent:true,opacity:.14,roughness:.03,clearcoat:1,side:THREE.DoubleSide,depthWrite:false});
add(new THREE.CylinderGeometry(2.05,2.05,TH,32,1,true),M('#F2D9A8',{side:THREE.DoubleSide,emissive:new THREE.Color('#FFC878'),emissiveIntensity:DAY?.35:.8}),0,TH/2,-.2,T);
for(let k=0;k<8;k+=2){const a=k/8*Math.PI*2+Math.PI/8;for(const y of[.2,4.8,9.4,14.0])shelfUnit(1.5,4.4,5,T,Math.sin(a)*2.1,y,Math.cos(a)*2.1-.2,a,0)}
add(new THREE.CylinderGeometry(.12,.12,TH,12),GLD,0,TH/2,-.2,T);
const CCs=['#24365F','#8A2A38','#2A6650','#1E7A88','#9A6028','#3B4A80'];
for(let i=0;i<64;i++){const t=i*.42,yy=.3+i*.28;const st=new THREE.Group();st.position.set(0,yy,-.2);st.rotation.y=t;T.add(st);add(new THREE.BoxGeometry(1.7,.12,.5),M(CCs[i%6]),.85,0,0,st);add(new THREE.BoxGeometry(1.6,.06,.45),M('#F4E6C8'),.85,.08,0,st)}
{const rail=[];for(let i=0;i<=160;i++){const t=i*.168;rail.push(new THREE.Vector3(Math.cos(t)*1.72,.9+i*.112,-.2-Math.sin(t)*1.72))}tube(rail,.035,GLD,T)}
;
await __y();
// glass shell (octagonal) with lancet window frames
add(new THREE.CylinderGeometry(2.45,2.45,TH,8,1,true),TGL,0,TH/2,-.2,T).rotation.y=Math.PI/8;
const lancet=(w,h)=>{const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2,h-w*.9);s.quadraticCurveTo(-w/2,h-w*.2,0,h);s.quadraticCurveTo(w/2,h-w*.2,w/2,h-w*.9);s.lineTo(w/2,0);s.lineTo(-w/2,0);return s};
for(let k=0;k<8;k++){const a=k/8*Math.PI*2;const g=new THREE.Group();g.position.set(Math.sin(a)*2.46,0,Math.cos(a)*2.46-.2);g.rotation.y=a;T.add(g);
 const SG=['#2EC4D6','#F5B83D','#F08A6C','#7FD8B0','#5B9CF0','#F7D46A','#3FBFA8','#F29FB0'];const sgM=new THREE.MeshStandardMaterial({color:SG[k%8],transparent:true,opacity:.72,emissive:new THREE.Color(SG[k%8]),emissiveIntensity:DAY?.45:.9,side:THREE.DoubleSide,depthWrite:false});
 for(const [y0,h] of[[1.2,5.6],[7.4,5.6],[13.6,4.6]]){const sh=lancet(1.15,h);const mm=add(new THREE.ShapeGeometry(sh,16),sgM,0,y0,.02,g);mm.castShadow=false;const pts=sh.getPoints(40).map(v=>new THREE.Vector3(v.x,y0+v.y,.04));tube(pts,.035,GLD,g,true)}}
for(const y of[7.6,14.0])add(new THREE.CylinderGeometry(2.55,2.55,.22,8),GLD,0,y,-.2,T).rotation.y=Math.PI/8;
await __y();
// side tapered marble fins with cyan neon
for(const s of[-1,1]){const fin=new THREE.Shape();fin.moveTo(0,0);fin.lineTo(.9,0);fin.lineTo(.5,TH+1.2);fin.lineTo(0,TH+2.4);fin.lineTo(0,0);const fg=new THREE.ExtrudeGeometry(fin,{depth:3.4,bevelEnabled:false});const m=add(fg,MARB(.4,4),s*2.5,0,-1.9,T);if(s<0)m.scale.x=-1;
 add(new THREE.BoxGeometry(.07,TH,.07),NEONB,s*2.95,TH/2+.4,1.55,T)}
await __y();
// cornice + slender spire with 4 pinnacles
add(new THREE.CylinderGeometry(2.8,2.6,.5,8),MARB(1,.2),0,TH+.25,-.2,T).rotation.y=Math.PI/8;
{const r=add(new THREE.TorusGeometry(2.8,.06,6,8),NEONG,0,TH+.52,-.2,T);r.rotation.x=Math.PI/2;r.rotation.z=Math.PI/8}
{// drum with colonnade
 add(new THREE.CylinderGeometry(2.7,2.7,2.2,32,1,true),new THREE.MeshPhysicalMaterial({color:'#FFE2B0',emissive:new THREE.Color('#FFB868'),emissiveIntensity:DAY?.35:.8,transparent:true,opacity:.85,side:THREE.DoubleSide}),0,TH+1.6,-.2,T);
 for(let k=0;k<16;k++){const a=k/16*Math.PI*2;add(new THREE.CylinderGeometry(.09,.09,2.2,10),GLD,Math.sin(a)*2.82,TH+1.6,Math.cos(a)*2.82-.2,T)}
 add(new THREE.CylinderGeometry(3.2,3.0,.35,48),MARB(2,.2),0,TH+2.85,-.2,T);{const t=add(new THREE.TorusGeometry(3.2,.06,8,96),NEONG,0,TH+3.03,-.2,T);t.rotation.x=Math.PI/2}
 // big tall ribbed dome
 const dm=add(new THREE.SphereGeometry(3.0,40,20,0,Math.PI*2,0,Math.PI/2),new THREE.MeshPhysicalMaterial({color:'#4FCFDD',transparent:true,opacity:.78,roughness:.06,clearcoat:1,emissive:new THREE.Color('#1FA8BC'),emissiveIntensity:DAY?.3:.7,side:THREE.DoubleSide}),0,TH+3.0,-.2,T);dm.scale.y=1.45;
 for(let k=0;k<16;k++){const a=k/16*Math.PI*2;const pts=[];for(let i=0;i<=20;i++){const t=i/20*Math.PI/2;pts.push(new THREE.Vector3(Math.sin(a)*Math.cos(t)*3.04,TH+3.0+Math.sin(t)*3.0*1.45,Math.cos(a)*Math.cos(t)*3.04-.2))}tube(pts,k%2?.04:.07,GLD,T)}
 {const h=add(new THREE.TorusGeometry(4.0,.06,8,72),NEONB,0,TH+5.0,-.2,T);h.rotation.set(Math.PI/2+.18,0,-.1);h.castShadow=false}
 // lantern
 add(new THREE.CylinderGeometry(.75,.75,1.0,16,1,true),new THREE.MeshPhysicalMaterial({color:'#FFE6B8',emissive:new THREE.Color('#FFB860'),emissiveIntensity:DAY?.4:1.0,side:THREE.DoubleSide}),0,TH+7.8,-.2,T);
 for(let k=0;k<8;k++){const a=k/8*Math.PI*2;add(new THREE.CylinderGeometry(.05,.05,1.0,8),GLD,Math.sin(a)*.8,TH+7.8,Math.cos(a)*.8-.2,T)}
 const ld=add(new THREE.SphereGeometry(.9,24,12,0,Math.PI*2,0,Math.PI/2),GLD,0,TH+8.3,-.2,T);ld.scale.y=1.1}
flag(ISLE_COL,0,TH+9.0,-.2,T);
await __y();
// mid balcony ring
{const yb=11.2;add(new THREE.CylinderGeometry(3.3,3.0,.35,48),MARB(2,.2),0,yb,-.2,T);{const t=add(new THREE.TorusGeometry(3.3,.06,8,96),NEONG,0,yb+.2,-.2,T);t.rotation.x=Math.PI/2}
 for(let k=0;k<24;k++){const a=k/24*Math.PI*2;add(new THREE.CylinderGeometry(.03,.03,.8,6),GLD,Math.sin(a)*3.2,yb+.6,Math.cos(a)*3.2-.2,T)}
 {const t=add(new THREE.TorusGeometry(3.2,.05,8,96),NEONB,0,yb+1.0,-.2,T);t.rotation.x=Math.PI/2}}
await __y();
// flying buttresses
for(const a of[Math.PI*.5,Math.PI*.83,Math.PI*1.17,Math.PI*1.5]){const pts=[];for(let i=0;i<=24;i++){const t=i/24;const r=5.6-4.0*t*t*.9-t*.3;pts.push(new THREE.Vector3(Math.sin(a)*r,t*10.5,Math.cos(a)*r-.2))}
 tube(pts,.32,MARB(1,2),T);tube(pts.map(v=>new THREE.Vector3(v.x*1.02,v.y+.3,v.z*1.02-.004)),.05,NEONG,T);add(new RoundedBoxGeometry(1.0,.8,1.0,3,.15),MARB(1,.3),Math.sin(a)*5.6,.4,Math.cos(a)*5.6-.2,T)}
await __y();
// books orbiting tower
for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const b=new THREE.Group();b.position.set(Math.cos(a)*4.2,9+Math.sin(a*2)*2.5+i*.4,Math.sin(a)*4.2-.2);b.rotation.set(.3,-a,.25);T.add(b);RB(.7,.9,.18,.04,CCs[i%6],0,0,0,b);add(new THREE.BoxGeometry(.64,.82,.2),M('#F4E6C8'),.04,0,0,b);add(new THREE.BoxGeometry(.04,.9,.19),GLD,-.33,0,0,b)}
await __y();
// banners
const bannerT=tex(256,800,(g,w,h)=>{g.fillStyle='#1A7D8E';g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w,h);g.lineTo(w/2,h-110);g.lineTo(0,h);g.closePath();g.fill();
 const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(0,0,0,.15)');gr.addColorStop(.5,'rgba(255,255,255,.08)');gr.addColorStop(1,'rgba(0,0,0,.15)');g.fillStyle=gr;g.fillRect(0,0,w,h);
 g.strokeStyle='#E8C068';g.lineWidth=8;g.beginPath();g.moveTo(14,14);g.lineTo(w-14,14);g.lineTo(w-14,h-24);g.lineTo(w/2,h-128);g.lineTo(14,h-24);g.closePath();g.stroke();
 g.strokeStyle='#E8C068';g.fillStyle='#E8C068';g.lineWidth=6;const cx=w/2,cy=260;
 g.beginPath();g.moveTo(cx,cy+40);g.quadraticCurveTo(cx-40,cy+22,cx-82,cy+40);g.lineTo(cx-82,cy-32);g.quadraticCurveTo(cx-40,cy-52,cx,cy-32);g.closePath();g.stroke();
 g.beginPath();g.moveTo(cx,cy+40);g.quadraticCurveTo(cx+40,cy+22,cx+82,cy+40);g.lineTo(cx+82,cy-32);g.quadraticCurveTo(cx+40,cy-52,cx,cy-32);g.closePath();g.stroke();
 for(let i=0;i<3;i++){g.beginPath();g.moveTo(cx-68,cy-14+i*16);g.lineTo(cx-14,cy-20+i*16);g.stroke();g.beginPath();g.moveTo(cx+14,cy-20+i*16);g.lineTo(cx+68,cy-14+i*16);g.stroke()}
 g.beginPath();for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4,rr=i%2?8:22;g.lineTo(cx+Math.cos(a)*rr,cy-90+Math.sin(a)*rr)}g.closePath();g.fill();
 g.font='bold 56px WYRound,serif';g.textAlign='center';g.fillText('YES, WE DO!',cx,cy+160)});
const bannerM=new THREE.MeshStandardMaterial({map:bannerT,transparent:true,side:THREE.DoubleSide,roughness:.55,emissive:new THREE.Color('#0A3A44'),emissiveIntensity:.25});
const banner=(x,y,z,s,ry=0,p=B)=>{const m=add(new THREE.PlaneGeometry(1.9*s,5.9*s),bannerM,x,y,z,p);m.rotation.y=ry;const rod=add(new THREE.CylinderGeometry(.06,.06,2.2*s,12),GLD,x,y+2.95*s+.05,z,p);rod.rotation.z=Math.PI/2;rod.rotation.y=ry};
{const hb=add(new THREE.PlaneGeometry(2.6,8.0),new THREE.MeshStandardMaterial({map:bannerT,transparent:true,opacity:.95,emissive:new THREE.Color('#ffffff'),emissiveMap:bannerT,emissiveIntensity:DAY?.4:.75,side:THREE.DoubleSide}),4.6,Y0+4.6,R1-.25);hb.castShadow=false;hb.scale.set(.85,.62,1);
 }
banner(-8.6,Y0+3.9,R1+1.05,.82);banner(9.8,Y0+3.9,R1+.4,.82,.55);
await __y();
// steps
for(let i=0;i<5;i++)add(new RoundedBoxGeometry(13-i*.5,.22,1.1,3,.06),MARB(5,.2),-.8,Y0+.11+i*.22,R1+4.6-i*.6,B);
await __y();
// planters flanking steps + flowers (cyan/blue/white)
const FL=['#8FE3F0','#C7F3F8','#FFFFFF','#5FBEDD','#A9D6FF','#7FD0E8'];
const bed=(x,z,w,d,ry=0)=>{const g=new THREE.Group();g.position.set(x,Y0,z);g.rotation.y=ry;P.add(g);add(new RoundedBoxGeometry(w,1.0,d,3,.12),M('#9AA3AE',{metalness:.4,roughness:.3}),0,.5,0,g);add(new THREE.BoxGeometry(w+.05,.06,d+.05),GLD,0,1.0,0,g);let k=0;for(let i=0;i<w*2.4;i++)for(let j=0;j<d*2.2;j++){const fx=-w/2+.3+i*.42+(j%2)*.2,fz=-d/2+.3+j*.45;if(fx>w/2-.25)continue;add(new THREE.IcosahedronGeometry(.24,0),M(FL[(k++)%6],{roughness:.6,flatShading:true,emissive:new THREE.Color(FL[k%6]),emissiveIntensity:DAY?0:.12}),fx,1.25+((i+j)%3)*.09,fz,g).castShadow=false}};
bed(-9.5,R1+4.5,4.6,1.6);bed(9.5,R1+4.5,4.6,1.6);bed(-13.5,R1+3.2,4.6,2,.25);bed(13.5,R1+3.2,4.6,2,-.25);
await __y();
// floating crystal orb beside the book (no pedestal)
{const SL=new THREE.MeshPhysicalMaterial({color:'#2FA6B8',metalness:.4,roughness:.25,clearcoat:.9});const pb=new THREE.Group();pb.position.set(21,Y0,16.5);pb.rotation.y=-.5;P.add(pb);
 add(new THREE.CylinderGeometry(2.2,2.5,.5,8),MARB(1.5,.3),0,.25,0,pb);add(new THREE.CylinderGeometry(1.8,2.0,1.2,8),SL,0,1.1,0,pb);add(new THREE.CylinderGeometry(1.95,1.95,.08,8),GLD,0,1.72,0,pb);
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2+Math.PI/8;add(new THREE.BoxGeometry(.9,.6,.05),GLD,Math.sin(a)*1.86,1.1,Math.cos(a)*1.86,pb).rotation.y=a}
 add(new THREE.CylinderGeometry(.5,.9,.7,24),GLD,0,2.1,0,pb);{const t=add(new THREE.TorusGeometry(.9,.05,8,48),NEONB,0,1.8,0,pb);t.rotation.x=Math.PI/2}
 for(let k=0;k<3;k++){const a=k/3*Math.PI*2+.3;const pts=[];for(let i=0;i<=24;i++){const t=i/24;const ang=-Math.PI/2+t*Math.PI*.82;const r=2.55;pts.push(new THREE.Vector3(Math.cos(a)*Math.cos(ang)*r*(t<.05?.6:1),5.0+Math.sin(ang)*r,Math.sin(a)*Math.cos(ang)*r*(t<.05?.6:1)))}pts[0]=new THREE.Vector3(Math.cos(a)*.6,2.3,Math.sin(a)*.6);tube(pts,.09,GLD,pb);const e=pts[pts.length-1];add(new THREE.SphereGeometry(.16,12,10),NEONG,e.x,e.y,e.z,pb)}}
{const g=new THREE.Group();g.position.set(21,Y0+5.0,16.5);P.add(g);
 const orb=add(new THREE.SphereGeometry(2.0,48,32),new THREE.MeshPhysicalMaterial({color:'#EAFBFF',transparent:true,opacity:.22,roughness:.02,clearcoat:1,depthWrite:false}),0,0,0,g);orb.castShadow=false;
 add(new THREE.SphereGeometry(2.02,32,20),new THREE.MeshBasicMaterial({color:'#9FEFF8',wireframe:true,transparent:true,opacity:.12}),0,0,0,g);
 add(new THREE.IcosahedronGeometry(.42,0),M('#fff',{emissive:new THREE.Color('#8FF0FA'),emissiveIntensity:2,flatShading:true}),0,0,0,g);
 let s=5;const rn=()=>(s=(s*16807)%2147483647)/2147483647;const st=[];for(let i=0;i<16;i++){const th=rn()*6.283,ph=Math.acos(2*rn()-1);st.push(new THREE.Vector3(Math.sin(ph)*Math.cos(th)*1.75,Math.cos(ph)*1.75,Math.sin(ph)*Math.sin(th)*1.75));add(new THREE.SphereGeometry(.06,8,6),NEONG,st[i].x,st[i].y,st[i].z,g)}
 for(let i=0;i<15;i++)tube([st[i],st[i+1]],.018,NEONG,g);
 for(const [r,rx,rz,m] of[[2.6,.3,.25,NEONG],[2.9,-.5,-.4,NEONB],[3.2,1.2,.1,NEONG]]){const t=add(new THREE.TorusGeometry(r,.045,8,72),m,0,0,0,g);t.rotation.set(Math.PI/2+rx,0,rz);t.castShadow=false}
 for(let i=0;i<5;i++){const a=i/5*6.283;add(new THREE.SphereGeometry(.12,10,8),NEONB,Math.cos(a)*2.9,Math.sin(a)*.6,Math.sin(a)*2.9,g)}
 }
await __y();
// big gold orbit rings + floating crystals
for(const [rr,y,rx,rz,x,z] of[[15.5,Y0+16.5,.22,-.12,1.5,-1],[12,Y0+18.2,-.15,.14,1,-1]]){const t=add(new THREE.TorusGeometry(rr,.08,8,72),NEONG,x,y,z,P);t.rotation.set(Math.PI/2+rx,0,rz);t.castShadow=false}
const hexRing=(r,t,mat)=>new THREE.Mesh(new THREE.TorusGeometry(r,t,6,6),mat);
const crystal=(x,y,z,s)=>{const g=new THREE.Group();g.position.set(x,y,z);P.add(g);
 const core=add(new THREE.OctahedronGeometry(s,1),new THREE.MeshPhysicalMaterial({color:'#D9FCFF',emissive:new THREE.Color('#22CDE4'),emissiveIntensity:DAY?.6:1.3,roughness:.03,clearcoat:1,flatShading:true,transparent:true,opacity:.9}),0,0,0,g);core.scale.set(.8,1.7,.8);core.castShadow=false;
 add(new THREE.SphereGeometry(s*.32,16,12),M('#fff',{emissive:new THREE.Color('#BFFAFF'),emissiveIntensity:2.2}),0,0,0,g).castShadow=false;
 [[s*1.45,.04,0,0,0],[s*1.75,.035,Math.PI/2,0,.5],[s*2.05,.03,1.0,.7,0]].forEach(([r,t,rx,ry,rz])=>{const m=hexRing(r,t*s*1.5+.02,GLD);m.rotation.set(rx,ry,rz);g.add(m)});
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const sh=add(new THREE.OctahedronGeometry(s*.16,0),M('#BFF8FF',{emissive:new THREE.Color('#33D6EE'),emissiveIntensity:1.6,flatShading:true}),Math.cos(a)*s*2.5,Math.sin(a*2)*s*.4,Math.sin(a)*s*2.5,g);sh.scale.y=1.8;sh.castShadow=false}
 const h=add(new THREE.TorusGeometry(s*1.2,.03,8,64),NEONB,0,-s*2.3,0,g);h.rotation.x=Math.PI/2;h.castShadow=false;
 };
crystal(-6.5,Y0+21.5,6,.85);crystal(17,Y0+17,4,.75);
await __y();
// trees: blue-white blossom (replacing purple), lamps
let rs=9;const rn=()=>(rs=(rs*16807)%2147483647)/2147483647;
/* v526 星光樹（省記憶體版，約 690 點／棵）：S 形紫樹幹金紋、樹冠星點金線連成星座、金色光環、飄浮光點 */
const NIGHT=!DAY;
const stCv=document.createElement('canvas');stCv.width=stCv.height=64;{const g=stCv.getContext('2d');g.fillStyle='#FFFFFF';g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4-Math.PI/2,r2=k%2?7:30;g.lineTo(32+Math.cos(a)*r2,32+Math.sin(a)*r2)}g.closePath();g.fill()}
const starT=new THREE.CanvasTexture(stCv);
const stGeo=new THREE.SphereGeometry(1,12,9);{const ca=new THREE.Color('#2FA6BA'),cb=new THREE.Color('#F4FDFF');const col=[];const P=stGeo.attributes.position;for(let i=0;i<P.count;i++){const t=(P.getY(i)+1)/2;const c=ca.clone().lerp(cb,Math.pow(t,.8));col.push(c.r,c.g,c.b)}stGeo.setAttribute('color',new THREE.Float32BufferAttribute(col,3))}
const stCanopy=M('#ffffff',{vertexColors:true,roughness:.85,emissive:new THREE.Color('#3FB8CC'),emissiveIntensity:NIGHT?.4:0});
const stTrunkM=M('#5B4060',{roughness:.7}),stVeinM=M('#F2C863',{emissive:new THREE.Color('#FFB940'),emissiveIntensity:NIGHT?1.4:.3,metalness:.6}),stRingM=M('#F2C863',{emissive:new THREE.Color('#FFC94A'),emissiveIntensity:NIGHT?1.2:.2,metalness:.6});
const stPtsM=new THREE.PointsMaterial({map:starT,size:NIGHT?1.05:.7,transparent:true,depthWrite:false,color:NIGHT?'#FFF1C4':'#FFE28A',alphaTest:.3});
const stLineM=new THREE.LineBasicMaterial({color:NIGHT?'#FFE08A':'#B8862E',transparent:true,opacity:.9});
const stFlyM=new THREE.PointsMaterial({map:starT,size:NIGHT?.6:.35,transparent:true,depthWrite:false,color:'#BFF6FF',alphaTest:.3});
const btree=(x,z,s=1)=>{const T=new THREE.Group();T.position.set(x,Y0,z);T.scale.setScalar(s);P.add(T);
 const cu=new THREE.CatmullRomCurve3([new THREE.Vector3(0,0,0),new THREE.Vector3(.25,1.6,.1),new THREE.Vector3(-.15,3.2,-.05),new THREE.Vector3(.05,4.4,0)]);
 T.add(new THREE.Mesh(new THREE.TubeGeometry(cu,8,.32,6),stTrunkM));
 T.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cu.getPoints(12).map((p,i)=>new THREE.Vector3(p.x+Math.cos(i*.9)*.31,p.y,p.z+Math.sin(i*.9)*.31))),16,.035,3),stVeinM));
 const CL=[[0,5.9,0,1.95],[1.55,5.2,.3,1.4],[-1.55,5.1,.2,1.45]];
 for(const [cx,cy,cz,rr] of CL){const m=new THREE.Mesh(stGeo,stCanopy);m.position.set(cx,cy,cz);m.scale.set(rr,rr*.85,rr);T.add(m)}
 const pts=[];for(let i=0;i<11;i++){const c=CL[i%3];const th=rn()*Math.PI*2,ph=.3+rn()*1.5;pts.push(new THREE.Vector3(c[0]+Math.sin(ph)*Math.cos(th)*c[3]*1.12,c[1]+Math.cos(ph)*c[3]*.95,c[2]+Math.abs(Math.sin(ph)*Math.sin(th))*c[3]*1.12+.15))}
 pts.sort((a,b)=>a.x-b.x);T.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(pts),stPtsM));
 const seg=[];for(let i=0;i<pts.length-1;i++){if(i===4)continue;seg.push(pts[i],pts[i+1])}seg.push(pts[1],pts[5],pts[7],pts[9]);T.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(seg),stLineM));
 const ring=new THREE.Mesh(new THREE.TorusGeometry(2.7,.025,3,32),stRingM);ring.position.set(0,5.6,0);ring.rotation.set(1.25,.35,0);T.add(ring);
 const ff=[];for(let i=0;i<7;i++){const a=rn()*6.28,r2=2+rn()*1.6;ff.push(new THREE.Vector3(Math.cos(a)*r2,2.2+rn()*4.5,Math.sin(a)*r2))}T.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(ff),stFlyM));
 T.traverse(o=>{o.castShadow=false})};
btree(-25,-6,1.5);btree(-22,-14,1.3);btree(25,-6,1.3);btree(21,-9,1.2);btree(-18,-13,1.2);btree(17,-14,1.2);
const lamp=(x,z,h=4.6)=>{const K=M('#1E2433',{metalness:.5,roughness:.3});add(new THREE.CylinderGeometry(.12,.18,h,12),K,x,Y0+h/2,z);add(new THREE.BoxGeometry(.75,.12,.75),K,x,Y0+h+.95,z);add(new THREE.BoxGeometry(.75,.1,.75),K,x,Y0+h+.05,z);add(new THREE.ConeGeometry(.55,.45,4),K,x,Y0+h+1.22,z).rotation.y=Math.PI/4;add(new THREE.BoxGeometry(.55,.85,.55),NEONG,x,Y0+h+.5,z)};
lamp(12.5,R1+7.5,2.2);lamp(-12.5,R1+7.5,2.2);lamp(-17.5,R1+9.5,1.2);lamp(16,R1+13,1.0);
if(!DAY){}

await __y();
// magic particles
{const spT=tex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,245,210,1)');gr.addColorStop(.35,'rgba(255,215,130,1)');gr.addColorStop(.45,'rgba(255,200,110,0)');gr.addColorStop(1,'rgba(255,180,80,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const N=260,pos=new Float32Array(N*3);let q=21;const rr=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<N;i++){pos[i*3]=(rr()-.5)*34;pos[i*3+1]=Y0+1.5+rr()*18;pos[i*3+2]=4+rr()*20}
 const gm=new THREE.BufferGeometry();gm.setAttribute('position',new THREE.BufferAttribute(pos,3));P.add(new THREE.Points(gm,new THREE.PointsMaterial({map:spT,size:.22,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:'#FFE2A0'})));
 const pos2=new Float32Array(140*3);for(let i=0;i<140;i++){pos2[i*3]=(rr()-.5)*46;pos2[i*3+1]=Y0+1.5+rr()*22;pos2[i*3+2]=-8+rr()*36}const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.BufferAttribute(pos2,3));P.add(new THREE.Points(g2,new THREE.PointsMaterial({map:spT,size:.18,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:'#8FF4FF'})));
 // ground mist
 const mT=tex(256,128,(g,w,h)=>{const gr=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);gr.addColorStop(0,'rgba(200,240,255,.55)');gr.addColorStop(1,'rgba(200,240,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 for(const [x,z,sw] of[]){const m=new THREE.Mesh(new THREE.PlaneGeometry(sw,3.2),new THREE.MeshBasicMaterial({map:mT,transparent:true,opacity:DAY?.15:.35,depthWrite:false}));m.position.set(x,Y0+1.1,z);P.add(m)}}

const PZ=new THREE.Group();PZ.position.set(-17.5,Y0,42);PZ.rotation.y=.35;P.add(PZ);/* v566 陳老闆 12-09：六法移到左前草地（從橋上看不被名牌擋、不蓋名牌柱腳、不擋走道） */
{const SL=new THREE.MeshPhysicalMaterial({color:'#2FA6B8',metalness:.4,roughness:.25,clearcoat:.9});
 add(new THREE.CylinderGeometry(2.6,2.9,.5,48),MARB(2,.3),0,.25,0,PZ);add(new THREE.CylinderGeometry(2.2,2.4,.9,48),SL,0,.95,0,PZ);
 {const t=add(new THREE.TorusGeometry(2.42,.07,8,64),GLD,0,.5,0,PZ);t.rotation.x=Math.PI/2;const t2=add(new THREE.TorusGeometry(2.25,.06,8,64),GLD,0,1.4,0,PZ);t2.rotation.x=Math.PI/2}
 add(new THREE.CylinderGeometry(1.7,2.0,.35,48),MARB(1,.2),0,1.57,0,PZ);{const t=add(new THREE.TorusGeometry(1.25,.06,8,64),NEONB,0,1.76,0,PZ);t.rotation.x=Math.PI/2}
 for(const a of[20*D,160*D,200*D,340*D]){const pts=[];for(let i=0;i<=20;i++){const t=i/20;const r=1.85+Math.sin(t*Math.PI*.6)*2.3;pts.push(new THREE.Vector3(Math.cos(a)*r,1.6+t*5.6,Math.sin(a)*r))}tube(pts,.11,GLD,PZ);
  const e=pts[pts.length-1];add(new THREE.SphereGeometry(.2,14,10),NEONG,e.x,e.y,e.z,PZ)}
}

 {const bk=new THREE.Group();bk.position.set(0,6.4,0);bk.rotation.x=.5;bk.scale.setScalar(1.5);PZ.add(bk);
 /* v525 書頁紋路：一行行文字線、章節小標、頁緣淡金 */
 const pgT=tex(256,320,(g,w,h)=>{g.fillStyle='#FFF8E8';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(200,160,90,.25)');gr.addColorStop(.12,'rgba(200,160,90,0)');gr.addColorStop(.88,'rgba(200,160,90,0)');gr.addColorStop(1,'rgba(200,160,90,.25)');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='#C9A050';g.fillRect(28,26,70,9);g.fillStyle='#1E8A9A';g.beginPath();g.arc(w-40,32,9,0,7);g.fill();let y=56,q=3;while(y<h-24){q=(q*37+11)%97;const ln=w-56-(q%5==0?80:q%7)*1;g.fillStyle=y%120<12?'rgba(30,138,154,.55)':'rgba(90,70,50,.45)';g.fillRect(28,y,ln,4);y+=y%120<12?18:13}
  g.strokeStyle='rgba(201,160,80,.8)';g.lineWidth=2;g.strokeRect(14,14,w-28,h-28)});
 const cover=M('#1E8A9A',{roughness:.35}),pgM=M('#FFF8E8',{map:pgT,emissive:new THREE.Color('#FFE6B8'),emissiveMap:pgT,emissiveIntensity:.9,side:THREE.DoubleSide});
 for(const s of[-1,1]){const pg=new THREE.Group();pg.rotation.z=s*.18;bk.add(pg);add(new RoundedBoxGeometry(1.9,.1,2.5,3,.04),cover,s*.95,0,0,pg);add(new THREE.BoxGeometry(1.8,.16,2.35),pgM,s*.92,.1,0,pg)}
 // turning pages fanned
 for(let k=0;k<5;k++){const ang=-.25+k*.55;const pv=new THREE.Group();pv.rotation.z=Math.PI/2-ang;pv.position.y=.2;bk.add(pv);
  const geo=new THREE.PlaneGeometry(1.8,2.3,10,1);geo.rotateX(Math.PI/2);const pp=geo.attributes.position;for(let q=0;q<pp.count;q++){const x=pp.getX(q)+.9;pp.setX(q,x);pp.setY(q,Math.sin(x/1.8*Math.PI)*.18)}geo.computeVertexNormals();add(geo,pgM,0,0,0,pv)}
 /* v526 Compendium of Laws：書一頁一頁翻；每翻一頁，書往上打湖水青光束（停在字下緣散成光點），上方浮出鏤空光點雷射字（C2 星塵版） */
 {const NAMES=['Constitution','Civil Code','Criminal Code','Commercial Law','Admin. Law','Wei & Yang','YES, WE DO!'];
  const fg=new THREE.PlaneGeometry(1.8,2.3,10,1);fg.rotateX(Math.PI/2);{const pp=fg.attributes.position;for(let q=0;q<pp.count;q++){const x=pp.getX(q)+.9;pp.setX(q,x);pp.setY(q,Math.sin(x/1.8*Math.PI)*.18)}fg.computeVertexNormals()}
  const fpv=new THREE.Group();fpv.position.y=.24;bk.add(fpv);const fpm=new THREE.Mesh(fg,pgM);fpm.userData.keep=1;fpm.frustumCulled=false;fpv.add(fpm);
  const F='WYRound,"PingFang TC","Noto Sans CJK TC","Noto Sans TC","Microsoft JhengHei",sans-serif',PX=240;
  const cv=document.createElement('canvas');cv.width=512;cv.height=512;const cx=cv.getContext('2d');const nt=new THREE.CanvasTexture(cv);nt.colorSpace=THREE.SRGBColorSpace;
  const G={};const glyph=t=>{if(G[t])return G[t];const W=Math.ceil(PX*t.length*1.05)+30,H=Math.ceil(PX*1.25);const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true})/* 12-10 B：下面分段讀回多次 */;g.fillStyle='#000';g.fillRect(0,0,W,H);g.font=`500 ${PX}px ${F}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(t,W/2,H/2);
   /* m2 12-10 省記憶體：像素分段讀（每段 ≤64KB，很快就回收），讀完暫用畫布立刻縮成 1×1 放掉；取到的點完全一樣 */const A=new Uint8Array(W*H);{const rows=Math.max(1,Math.floor(16384/W));for(let y0=0;y0<H;y0+=rows){const sh=Math.min(rows,H-y0);const d=g.getImageData(0,y0,W,sh).data;const o=y0*W;for(let i=0;i<W*sh;i++)A[o+i]=d[i*4]>127?1:0}}c.width=c.height=1;const E=[];for(let y=1;y<H-1;y+=2)for(let x=1;x<W-1;x+=1){const k=y*W+x;if(A[k]&&(!A[k-1]||!A[k+1]||!A[k-W]||!A[k+W]))E.push([x-W/2,y-H/2])}
   const sc=Math.min(118/PX,430/(PX*t.length));const dd=9.5/sc;const P=[];const cell=new Map();for(const [x,y] of E){const ax=Math.floor(x/dd),ay=Math.floor(y/dd);let ok=true;for(let a=-1;a<=1&&ok;a++)for(let b=-1;b<=1&&ok;b++){const L=cell.get((ax+a)+','+(ay+b));if(L)for(const [u,v] of L)if((u-x)**2+(v-y)**2<dd*dd){ok=false;break}}if(ok){P.push([x,y]);const k=ax+','+ay;if(!cell.has(k))cell.set(k,[]);cell.get(k).push([x,y])}}
   P.sort((a,b)=>a[0]-b[0]);
   /* 12-25 陳老闆：英文版手機卡頓根本原因修正。英文書名比中文長很多（Commercial Law 14 個字母，中文 3 個字），同樣塞進 430 寬，字的外框點在畫面上擠到每 0.13 點就一個，幾千個發光圓點疊在一起，手機每次重畫都要算很久，再送進顯示晶片時就要等它畫完，所以一頓一頓。
      做法：外框點照中文版的密度留（畫面上每 0.49×0.98 點留一個，中文版本來就是這個密度），點的大小、光暈、顏色都不變，疊在一起的點本來就看不出差別，畫面一樣；浮出的亮點 P 先用完整外框算好，不受影響。 */
   if(sc<118/PX){const gx=(118/PX)/sc,gy=2*(118/PX)/sc,seen=new Set();const K=E.filter(([x,y])=>{const k=Math.floor(x/gx)+','+Math.floor(y/gy);if(seen.has(k))return false;seen.add(k);return true});E.length=0;for(const q of K)E.push(q)}
   return G[t]={E,P,sc}};
  const dots=(L,sc,x0,y0,r,col,blur)=>{cx.save();cx.shadowColor=col;cx.shadowBlur=blur;cx.fillStyle=col;cx.beginPath();for(const [x,y] of L){cx.moveTo(x0+x*sc+r,y0+y*sc);cx.arc(x0+x*sc,y0+y*sc,r,0,7)}cx.fill();cx.restore()};
  const star=(x,y,r,col)=>{cx.save();cx.shadowColor=col;cx.shadowBlur=8;cx.fillStyle=col;cx.beginPath();cx.moveTo(x,y-r);cx.quadraticCurveTo(x,y,x+r,y);cx.quadraticCurveTo(x,y,x,y+r);cx.quadraticCurveTo(x,y,x-r,y);cx.quadraticCurveTo(x,y,x,y-r);cx.fill();cx.restore()};
  const beam=(x0,y0,night,a)=>{const H=512;cx.save();cx.globalAlpha=a;const top=y0+70,bot=H;const g=cx.createLinearGradient(0,bot,0,top);g.addColorStop(0,night?'rgba(80,220,235,.5)':'rgba(14,92,122,.55)');g.addColorStop(.35,night?'rgba(80,210,230,.34)':'rgba(14,80,118,.72)');g.addColorStop(.75,night?'rgba(80,200,225,.26)':'rgba(14,76,116,.66)');g.addColorStop(1,'rgba(14,76,116,0)');
   cx.fillStyle=g;cx.beginPath();cx.moveTo(x0-22,bot);cx.lineTo(x0-185,top);cx.lineTo(x0+185,top);cx.lineTo(x0+22,bot);cx.closePath();cx.fill();
   let q=9;const rn=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<40;i++){const xx=x0+(rn()*2-1)*175,yy=top-rn()*60;cx.fillStyle=rn()<.5?'rgba(255,230,160,.9)':(night?'rgba(200,250,255,.9)':'rgba(40,150,180,.9)');cx.beginPath();cx.arc(xx,yy,.8+rn()*1.5,0,7);cx.fill()}
   q=5;for(let i=0;i<70;i++){const yy=top+rn()*(bot-top);const xx=x0+(rn()*2-1)*(150-(150-22)*(yy-top)/(bot-top));cx.fillStyle=rn()<.5?'rgba(255,240,190,.85)':'rgba(200,250,255,.85)';cx.beginPath();cx.arc(xx,yy,.8+rn()*1.6,0,7);cx.fill()}cx.restore()};
  const draw=(i,rv,ph)=>{const t=NAMES[i];const night=(()=>{try{return window.wySky&&window.wySky.phase()!=='day'}catch(e){return true}})();cx.clearRect(0,0,512,512);
   const solo=t==='Wei & Yang'||t==='YES, WE DO!';const x0=256,y0=solo?210:240;
   beam(x0,y0,night,Math.min(1,rv*3));
   if(!solo){cx.save();cx.textAlign='center';cx.textBaseline='middle';cx.font='700 44px '+F;cx.shadowColor='rgba(255,214,120,.7)';cx.shadowBlur=8;cx.lineWidth=3;cx.strokeStyle='#6A4410';cx.strokeText('Wei & Yang YES, WE DO!',x0,118);cx.fillStyle='#FFE6A0';cx.fillText('Wei & Yang YES, WE DO!',x0,118);cx.restore()}
   const g=glyph(t);const sc=g.sc;const n=Math.ceil(g.P.length*rv),L=g.P.slice(0,n);
   dots(g.E,sc,x0,y0,night?2.6:2.8,night?'rgba(120,220,235,.35)':'rgba(30,140,160,.35)',night?10:6);
   const gr=cx.createLinearGradient(x0-140,y0-60,x0+140,y0+60);gr.addColorStop(0,night?'#7FE6F0':'#1E9AAE');gr.addColorStop(1,night?'#C8B4FF':'#8C7CD8');
   cx.save();cx.shadowColor=night?'#7FE6F0':'rgba(30,154,174,.6)';cx.shadowBlur=night?8:3;cx.fillStyle=gr;cx.beginPath();for(const [x,y] of g.E){cx.moveTo(x0+x*sc+1.2,y0+y*sc);cx.arc(x0+x*sc,y0+y*sc,1.2,0,7)}cx.fill();cx.restore();
   if(!night)dots(L,sc,x0,y0,3.6,'#2A8FA0',2);dots(L,sc,x0,y0,night?3.3:3.4,night?'rgba(230,250,255,.65)':'rgba(255,255,255,.85)',night?14:8);dots(L,sc,x0,y0,night?2.2:2.4,'#FFFFFF',night?6:3);dots(L,sc,x0,y0,1.1,night?'#FFF8E6':'#FFFDF6',0);
   let k=0;for(const [x,y] of L){if((k++)%7===(3+ph)%7)star(x0+x*sc,y0+y*sc,night?8:7,'#FFFFFF')}
   let q=11+ph;const rn=()=>(q=(q*16807)%2147483647)/2147483647;for(let j=0;j<14;j++){const a=rn()*6.28,rr=60+rn()*70;star(x0+Math.cos(a)*rr*1.6,y0-20+Math.sin(a)*rr*.55,2+rn()*4,rn()<.5?'#FFE9A8':'#DFF8FF')}
   nt.needsUpdate=true};
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:nt,transparent:true,depthWrite:false,opacity:0}));sp.renderOrder=20;sp.position.set(0,9.6,0);PZ.add(sp);
  let last='';const T0=performance.now(),CYC=3600;
  fpm.onBeforeRender=()=>{const now=window.__lawT??(performance.now()-T0);const t=now%CYC,c=Math.floor(now/CYC);const f=Math.min(1,t/1100);const e=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;fpv.rotation.z=.25+e*(Math.PI-.5);
   const u=Math.max(0,(t-700)/2700);const rv=Math.min(1,u/.3);const ph=Math.floor(u*8)%7;const key=c+'|'+Math.round(rv*20)+'|'+ph;if(key!==last){last=key;draw(c%NAMES.length,rv,ph)}
   const k=5.6;sp.scale.set(k,k,1);sp.material.opacity=u<=0?0:u<.75?1:Math.max(0,1-(u-.75)/.25);sp.position.y=9.0+u*.6};
  bk.traverse(o=>{if(o.isMesh){o.userData.wyLawBook=1;o.userData.keep=1}});
  window.__lawBook={sp,fpv,bk}}
 add(new THREE.CylinderGeometry(.08,.08,2.5,12),GLD,0,0,0,bk).rotation.x=Math.PI/2;
 // light column from pedestal to book
 const lcT=tex(16,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,230,170,0)');gr.addColorStop(.5,'rgba(255,220,150,.25)');gr.addColorStop(1,'rgba(255,235,180,.55)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const lc=add(new THREE.CylinderGeometry(1.4,1.0,4.0,32,1,true),new THREE.MeshBasicMaterial({map:lcT,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}),0,3.75,0,PZ);for(const rr of[.18,.32]){const b2=add(new THREE.CylinderGeometry(rr*2,rr*2,4.0,16,1,true),new THREE.MeshBasicMaterial({map:lcT,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}),0,3.75,0,PZ);b2.castShadow=false}lc.castShadow=false;
 
 for(const [rr,tx,tz] of[[3.6,.3,.15],[2.9,-.4,-.25]]){const h=add(new THREE.TorusGeometry(rr,.035,8,72),NEONG,0,6.6,0,PZ);h.rotation.set(Math.PI/2+tx,0,tz)}
 let q2=7;const r2=()=>(q2=(q2*16807)%2147483647)/2147483647;for(let k=0;k<26;k++){const a=r2()*6.28,rr=.8+r2()*3;add(new THREE.SphereGeometry(.07,8,6),NEONG,Math.cos(a)*rr,1.5+r2()*7,Math.sin(a)*rr*.8,PZ).castShadow=false}}
await mergeStatic(THREE,P);P.traverse(o=>{if(o.isMesh){o.receiveShadow=false;o.castShadow=false}});
/* v525 白天亮度：開發光量照夜晚建，白天自動降到約四成五，黃昏七成五，漸變不跳 */
{const L=[];P.traverse(o=>{if(!o.isMesh)return;const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms){if(m.__wyK)continue;m.__wyK=1;if(m.emissive&&m.emissiveIntensity>0)L.push([m,'e',m.emissiveIntensity]);else if(m.isMeshBasicMaterial&&m.blending===THREE.AdditiveBlending)L.push([m,'o',m.opacity]);else if(m.isMeshBasicMaterial&&m.color)L.push([m,'c',m.color.clone()])}});
 const want=()=>{let ph='night';try{ph=window.wySky?window.wySky.phase():(window.wyIsNight===false?'day':'night')}catch(e){}return ph==='day'?.45:ph==='dusk'?.75:1};let k=want();const ap=()=>{for(const [m,t,b] of L){if(t==='e')m.emissiveIntensity=b*k;else if(t==='o')m.opacity=b*(.4+.6*k);else m.color.copy(b).multiplyScalar(.82+.18*k)}};ap();
 let t0=performance.now();setInterval(()=>{const n=performance.now(),dt=Math.min(3,(n-t0)/1000);t0=n;const w=want();if(Math.abs(w-k)<.005)return;k+=Math.sign(w-k)*Math.min(dt*.5,Math.abs(w-k));ap()},150)}
/* v526 點Compendium of Laws → 知識島信紙小視窗 */
if(opt.canvas&&window.__lawBook){const bkG=window.__lawBook.bk;const ray=new THREE.Raycaster(),v=new THREE.Vector2();let d0=null;
 opt.canvas.addEventListener('pointerdown',e=>{d0=[e.clientX,e.clientY,performance.now()]},{passive:true});
 opt.canvas.addEventListener('pointerup',e=>{if(!d0||Math.hypot(e.clientX-d0[0],e.clientY-d0[1])>10||performance.now()-d0[2]>600)return;if(document.getElementById('wyLawBookWin'))return;const cam=opt.camNow&&opt.camNow();if(!cam||!P.visible)return;let vis=true;for(let q=P;q;q=q.parent)if(q.visible===false){vis=false;break}if(!vis)return;
  const r=opt.canvas.getBoundingClientRect();v.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(v,cam);const hit=ray.intersectObject(bkG,true)[0];if(!hit||hit.distance>90)return;e.stopPropagation();openLawWin()},true);
 const openLawWin=()=>{const ov=document.createElement('div');ov.id='wyLawBookWin';ov.dataset.isle='know';ov.style.cssText='position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;background:rgba(10,20,40,.35)';
  ov.innerHTML=`<div class="wylb-p" style="width:min(88vw,380px);max-height:80vh;overflow:auto;padding:18px 20px;font-family:WYRound,'Noto Sans TC','PingFang TC',sans-serif;position:relative"><h3 style="margin:0 0 10px;font-size:22px;color:#1F5F78;text-align:center">Compendium of Laws</h3>
  <p style="font-size:16px;line-height:1.7;margin:0 0 12px">Looking for a statute? Taiwan’s Laws & Regulations Database, run by the Ministry of Justice, covers the Constitution, Civil Code, Criminal Code and administrative rules, with English versions of many laws and the latest amendment dates.</p>
  <div style="text-align:center;margin:6px 0 14px"><button type="button" class="wylb-go" style="font-size:17px;font-weight:800;padding:10px 22px;border-radius:999px;border:2px solid #8A6424;background:linear-gradient(#FFEFB8,#E9C46A 50%,#C08A2E);color:#4A3420">Search the database</button></div>
  <div style="border:2px dashed #3C93B6;border-radius:16px;padding:12px 14px;font-size:15px;line-height:1.7;color:#1F5F78"><b>Wei & Yang International Law Firm</b><br>Licensed in Taiwan and the US · Chinese, English, Japanese<br>Civil, criminal, family, corporate and cross-border matters. YES, WE DO!</div>
  <button type="button" class="wylb-x" aria-label="Close" style="position:absolute;right:10px;top:8px;width:34px;height:34px;border-radius:50%;border:2px solid #8A6424;background:linear-gradient(#FFEFB8,#E9C46A);font-size:20px;line-height:1;color:#4A3420">×</button></div>`;
  document.body.appendChild(ov);const close=()=>ov.remove();ov.querySelector('.wylb-x').onclick=close;ov.addEventListener('click',e=>{if(e.target===ov)close()});ov.querySelector('.wylb-go').onclick=()=>{window.open('https://law.moj.gov.tw/','_blank','noopener')};
  try{window.wyLetterDress&&window.wyLetterDress(ov,'know')}catch(e){}};
 window.__lawOpen=openLawWin}
const S = opt.scale ?? .42; P.scale.setScalar(S); P.position.set(opt.x ?? 0, opt.y ?? 0, opt.z ?? 0); P.rotation.y = opt.ry ?? 0; target.add(P);
return P;
}
