// v524 扭蛋機 3D（由試做檔 gacha.html 移植：b1 平常款雙色、lux 城堡本店珠寶向日葵＋水晶底座；發光照定稿）
// 模型建好後依材質合併成少數幾個網格，6 台共用材質，手機也順
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {ConvexGeometry} from 'three/addons/geometries/ConvexGeometry.js';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
let _logo=null;const LOGO_T=()=>{if(!_logo){const c=document.createElement('canvas');c.width=c.height=512;_logo=new THREE.CanvasTexture(c);_logo.colorSpace=THREE.SRGBColorSpace;_logo.anisotropy=8;const im=new Image();im.onload=()=>{/* v546 陳老闆：機台上的 Logo 要清楚：512px、裁掉原圖四周透明留白，Logo 填滿 */const S=im.width/2048;c.getContext('2d').drawImage(im,265*S,290*S,1520*S,1520*S,0,0,512,512);_logo.needsUpdate=true};im.src='office-logo-1280.png'}return _logo};/* 小張 Logo（256px），不另外佔 2048px 大圖 */
let _seed=7;const rnd=()=>(_seed=(_seed*16807)%2147483647)/2147483647;
export function buildMachine(params={}){
const Q={get:k=>params[k]??null};const k=params.k||'b1';const SZ=512;const IC=params.c||'#2FA37A';const ICL=params.l||'#BFE8D6';const IC2=params.c2||IC;const UP=params.u||ICL;
const Math2=Object.create(Math);Math2.random=rnd;
const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.42,metalness:0},o));
const GOLD=()=>M('#E6B94F',{metalness:.55,roughness:.28});
const S=(r,c,x=0,y=0,z=0,sx=1,sy=1,sz=1)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,r<.1?10:r<.25?14:r<.5?22:32,r<.1?7:r<.25?10:r<.5?14:20),typeof c==='string'?M(c):c);m.position.set(x,y,z);m.scale.set(sx,sy,sz);return m};
const tex=(w,h,draw)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');draw(g,w,h);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;return t};
const RB=(w,h,d,rad,c,x=0,y=0,z=0)=>{const m=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,3,rad),typeof c==='string'?M(c):c);m.position.set(x,y,z);return m};
const CY=(rt,rb,h,c,x=0,y=0,z=0,seg=48)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),typeof c==='string'?M(c):c);m.position.set(x,y,z);return m};
const TO=(R,t,c,x=0,y=0,z=0)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(R,t,10,48),typeof c==='string'?M(c):c);m.position.set(x,y,z);return m};
const G=new THREE.Group();const look=new THREE.Vector3(0,1.1,0);
const logoT=LOGO_T();
// 扭蛋（雙色）
const EGGC=['#F28CA6','#5BB4E5','#F2B544','#9B7FD9','#2FA37A','#F08A4B'];
const egg=(x,y,z,rr,c)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.set(rnd()*3,rnd()*3,0);const a=new THREE.Mesh(new THREE.SphereGeometry(rr,12,6,0,Math.PI*2,0,Math.PI/2),M(c,{roughness:.3}));const b=new THREE.Mesh(new THREE.SphereGeometry(rr,12,6,0,Math.PI*2,Math.PI/2,Math.PI/2),M('#FFF6E2',{roughness:.3}));g.add(a,b);g.add(TO(rr,.012,GOLD()).rotateX(Math.PI/2));return g};
const glassBall=(R,cy)=>{const gb=new THREE.Group();gb.position.y=cy;
 let n=0,tries=0;while(n<16&&tries<400){tries++;const x=(rnd()*2-1)*R*.7,y=-R*.55+rnd()*R*.75,z=(rnd()*2-1)*R*.7;if(Math.hypot(x,y,z)>R*.72)continue;gb.add(egg(x,y,z,R*.2,EGGC[n%6]));n++}
 const gl=new THREE.Mesh(new THREE.SphereGeometry(R,48,32),new THREE.MeshPhysicalMaterial({color:'#ffffff',transparent:true,opacity:.22,roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.05,depthWrite:false}));gb.add(gl);
 const hl=S(R*.18,new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.75}),-R*.42,R*.45,R*.62,1.3,.6,.3);gb.add(hl);return gb};
const sun=(R,nr=12,round=true,glow=.35)=>{const s=new THREE.Group();const sb=S(R,M('#FFC93C',{emissive:new THREE.Color('#FFB020'),emissiveIntensity:glow,metalness:.2,roughness:.3}));s.add(sb);
 for(let i=0;i<nr;i++){const a=i/nr*Math.PI*2;const ray=round?S(R*.32,M('#FFB020',{metalness:.3,roughness:.3}),Math.cos(a)*R*1.42,Math.sin(a)*R*1.42,0,1,1.45,.8):null;if(ray){ray.rotation.z=a-Math.PI/2;s.add(ray)}}return s};
const plate=(R)=>{const p=new THREE.Group();p.add(CY(R*1.12,R*1.12,.05,GOLD()).rotateX(Math.PI/2));const d=CY(R,R,.06,'#FFF8EA').rotateX(Math.PI/2);p.add(d);const lg=new THREE.Mesh(new THREE.PlaneGeometry(R*1.7,R*1.7),new THREE.MeshBasicMaterial({map:logoT,transparent:true}));lg.position.z=.036;p.add(lg);return p};
const knob=(R)=>{const kn=new THREE.Group();kn.add(CY(R,R,.12,GOLD()).rotateX(Math.PI/2));const h=RB(R*1.9,R*.5,.14,.06,GOLD());h.position.z=.08;kn.add(h);kn.add(S(R*.32,'#FFFFFF',0,0,.17));return kn};
const outlet=(w,h)=>{const o=new THREE.Group();o.add(RB(w,h,.1,.08,'#3A2E2A'));const f=RB(w*.86,h*.55,.04,.05,GOLD());f.position.set(0,h*.12,.05);f.rotation.x=-.35;o.add(f);return o};
if(k==='1a'){ // 經典圓球
 const base=CY(.6,.66,.95,IC,0,.48,0);G.add(base);G.add(TO(.62,.045,GOLD(),0,.9,0).rotateX(Math.PI/2));G.add(TO(.67,.045,GOLD(),0,.06,0).rotateX(Math.PI/2));
 G.add(CY(.5,.6,.12,GOLD(),0,1.0,0));G.add(glassBall(.66,1.62));
 G.add(CY(.22,.3,.12,GOLD(),0,2.28,0));G.add(S(.18,GOLD(),0,2.38,0,1,.6,1));const su=sun(.16);su.position.set(0,2.66,0);G.add(su);
 const kp=knob(.15);kp.position.set(-.2,.58,.64);G.add(kp);const pl=plate(.13);pl.position.set(.22,.62,.64);G.add(pl);const ou=outlet(.4,.22);ou.position.set(0,.25,.64);G.add(ou);
 look.set(0,1.32,0)}
if(k==='1b'){ // 甜點裙邊
 const pts=[];for(let i=0;i<=20;i++){const t=i/20;pts.push(new THREE.Vector2(.5+.22*Math.pow(1-t,1.6),t*1.0))}const bd=new THREE.Mesh(new THREE.LatheGeometry(pts,64),M(IC));G.add(bd);
 for(let i=0;i<20;i++){const a=i/20*Math.PI*2;G.add(S(.13,'#FFF4DE',Math.cos(a)*.7,.08,Math.sin(a)*.7,1,.8,1))}
 G.add(TO(.53,.05,GOLD(),0,1.0,0).rotateX(Math.PI/2));G.add(glassBall(.64,1.6));
 const cap=new THREE.Mesh(new THREE.SphereGeometry(.34,40,20,0,Math.PI*2,0,Math.PI/2),M(IC));cap.position.y=2.14;G.add(cap);
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;G.add(S(.07,'#FFF4DE',Math.cos(a)*.33,2.14,Math.sin(a)*.33))}
 const su=sun(.2);su.position.set(0,2.72,0);G.add(su);
 const kp=knob(.16);kp.position.set(0,.62,.62);G.add(kp);const pl=plate(.11);pl.position.set(.36,.45,.56);pl.rotation.y=.5;G.add(pl);const ou=outlet(.38,.2);ou.position.set(0,.28,.68);ou.rotation.x=-.2;G.add(ou);
 look.set(0,1.35,0)}
if(k==='1c'){ // 提燈拱門
 G.add(RB(1.15,1.0,1.0,.26,IC,0,.5,0));G.add(RB(1.25,.12,1.1,.06,GOLD(),0,1.02,0));G.add(RB(1.25,.1,1.1,.05,GOLD(),0,.05,0));
 G.add(glassBall(.62,1.68));
 const arch=new THREE.Mesh(new THREE.TorusGeometry(.8,.06,16,64,Math.PI),GOLD());arch.position.set(0,1.62,0);G.add(arch);
 const su=sun(.2);su.position.set(0,2.62,0);G.add(su);
 const kp=knob(.16);kp.position.set(-.24,.62,.51);G.add(kp);const pl=plate(.14);pl.position.set(.25,.64,.51);G.add(pl);const ou=outlet(.46,.22);ou.position.set(0,.26,.51);G.add(ou);
 look.set(0,1.3,0)}
if(k==='3a'){ // 太陽光圈環繞
 const base=CY(.42,.55,.7,IC,0,.35,0);G.add(base);G.add(TO(.45,.04,GOLD(),0,.68,0).rotateX(Math.PI/2));
 const ring=new THREE.Group();ring.position.set(0,1.5,0);G.add(ring);ring.add(TO(.72,.07,GOLD()));
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const ray=S(.12,M('#FFB020',{metalness:.3,roughness:.3,emissive:new THREE.Color('#FF9E00'),emissiveIntensity:.15}),Math.cos(a)*.93,Math.sin(a)*.93,0,1,1.6,.7);ray.rotation.z=a-Math.PI/2;ring.add(ray)}
 G.add(glassBall(.66,1.5));G.add(CY(.3,.4,.2,GOLD(),0,.8,0));
 const kp=knob(.14);kp.position.set(-.17,.42,.5);G.add(kp);const pl=plate(.11);pl.position.set(.2,.44,.5);G.add(pl);const ou=outlet(.3,.16);ou.position.set(0,.14,.53);G.add(ou);
 look.set(0,1.2,0)}
if(k==='3b'){ // 太陽光背板
 const back=new THREE.Group();back.position.set(0,1.55,-.35);G.add(back);back.add(CY(.95,.95,.12,M('#FFC93C',{metalness:.35,roughness:.3,emissive:new THREE.Color('#FFB020'),emissiveIntensity:.2})).rotateX(Math.PI/2));
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const ray=S(.17,M('#FFB020',{metalness:.35,roughness:.3}),Math.cos(a)*1.15,Math.sin(a)*1.15,0,1,1.5,.5);ray.rotation.z=a-Math.PI/2;back.add(ray)}
 G.add(RB(1.0,.85,.85,.24,IC,0,.43,0));G.add(RB(1.08,.1,.93,.05,GOLD(),0,.86,0));
 G.add(glassBall(.62,1.5));
 const kp=knob(.15);kp.position.set(-.22,.5,.43);G.add(kp);const pl=plate(.13);pl.position.set(.22,.52,.43);G.add(pl);const ou=outlet(.42,.2);ou.position.set(0,.2,.43);G.add(ou);
 look.set(0,1.25,0)}
if(k==='3c'){ // 太陽花瓣
 const pts=[];for(let i=0;i<=16;i++){const t=i/16;pts.push(new THREE.Vector2(.42+.18*t,t*.8))}G.add(new THREE.Mesh(new THREE.LatheGeometry(pts,64),M(IC)));G.add(TO(.6,.05,GOLD(),0,.8,0).rotateX(Math.PI/2));
 const fl=new THREE.Group();fl.position.set(0,1.5,0);G.add(fl);
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const pe=S(.22,M(i%2?ICL:'#FFC93C',{roughness:.35,metalness:i%2?0:.2}),Math.cos(a)*.86,Math.sin(a)*.86,-.05,1,1.55,.45);pe.rotation.z=a-Math.PI/2;fl.add(pe)}
 G.add(glassBall(.64,1.5));
 const kp=knob(.14);kp.position.set(-.18,.45,.5);G.add(kp);const pl=plate(.11);pl.position.set(.2,.47,.5);G.add(pl);const ou=outlet(.3,.16);ou.position.set(0,.16,.52);G.add(ou);
 look.set(0,1.2,0)}

const scal=(R,y,n,rr,c,sy=.8)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2;G.add(S(rr,c,Math.cos(a)*R,y,Math.sin(a)*R,1,sy,1))}};
const lathe=(pts,c,y=0)=>{const m=new THREE.Mesh(new THREE.LatheGeometry(pts.map(([a,b])=>new THREE.Vector2(a,b)),64),M(c));m.position.y=y;G.add(m);return m};
const front=(y,z,ks=.16,ps=.12)=>{const kp=knob(ks);kp.position.set(-.2,y+.18,z);G.add(kp);const pl=plate(ps);pl.position.set(.22,y+.2,z);G.add(pl);const ou=outlet(.36,.19);ou.position.set(0,y-.12,z+.03);G.add(ou)};
if(k==='b1'){ // 1B 加大太陽＋球座也圍圓邊
 const pts=[];for(let i=0;i<=20;i++){const t=i/20;pts.push([.5+.22*Math.pow(1-t,1.6),t])}lathe(pts,IC);scal(.7,.08,20,.13,'#FFF4DE');
 scal(.52,1.02,16,.08,'#FFF4DE');G.add(glassBall(.64,1.62));
 const cap=new THREE.Mesh(new THREE.SphereGeometry(.34,40,20,0,Math.PI*2,0,Math.PI/2),M(IC2));cap.position.y=2.16;G.add(cap);scal(.33,2.16,10,.07,'#FFF4DE');G.add(TO(.53,.06,M(IC2),0,.98,0).rotateX(Math.PI/2));
 const su=sun(.24,12);su.position.set(0,2.8,0);G.add(su);front(.48,.6,.16,.15);look.set(0,1.38,0);if(Q.get('st')){const mk=(sz)=>{const sh=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?sz*.45:sz,a=Math.PI/2+i*Math.PI/5;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}const g=new THREE.ExtrudeGeometry(sh,{depth:sz*.3,bevelEnabled:true,bevelSize:sz*.12,bevelThickness:sz*.1,bevelSegments:2});g.center();return g};const gm=M('#FFD45A',{metalness:.5,roughness:.3,emissive:new THREE.Color('#FFB800'),emissiveIntensity:.45});[[1.3,.5,.1],[0.5,.3,.08],[2.1,.28,.08],[1.75,.95,.075],[3.3,.45,.09],[5.6,.45,.09]].forEach(([a,el,sz])=>{const r=.345;const v=new THREE.Vector3(Math.cos(a)*Math.cos(el)*r,Math.sin(el)*r,Math.sin(a)*Math.cos(el)*r);const m=new THREE.Mesh(mk(sz),gm);m.position.set(v.x,2.16+v.y,v.z);m.lookAt(v.x*3,2.16+v.y*3,v.z*3);G.add(m)});[[-.86,2.0,.2,.09],[.9,1.4,.25,.07],[-.78,1.05,.35,.055],[.66,2.3,.1,.05]].forEach(([x,y,z,sz])=>{const m=new THREE.Mesh(mk(sz),M('#FFC23A',{metalness:.45,emissive:new THREE.Color('#E89A00'),emissiveIntensity:.5,roughness:.3}));m.position.set(x,y,z);m.rotation.z=x*.4;G.add(m)})}}
if(k==='b2'){ // 雙層蛋糕
 lathe([[.78,0],[.78,.42],[0,.42]],IC);scal(.8,.05,22,.12,'#FFF4DE');scal(.78,.42,22,.09,'#FFF4DE',.7);
 lathe([[.56,0],[.56,.5],[0,.5]],UP,.42);scal(.57,.92,18,.08,'#FFF4DE',.7);
 const ballG=glassBall(.62,1.55);G.add(ballG);G.userData.ball=ballG;const capG=new THREE.Group();G.add(capG);const cap=new THREE.Mesh(new THREE.SphereGeometry(.3,40,20,0,Math.PI*2,0,Math.PI/2),M(Q.get('u')?IC2:ICL));cap.position.y=2.07;capG.add(cap);for(let i=0;i<10;i++){const a=i/10*Math.PI*2;capG.add(S(.065,'#FFF4DE',Math.cos(a)*.3,2.07,Math.sin(a)*.3,1,.8,1))}
 const su=sun(.2);su.position.set(0,2.62,0);G.add(su);G.userData.cap=capG;G.userData.sun=su;
 const kp=knob(.15);kp.position.set(-.18,.66,.57);G.add(kp);const pl=plate(.12);pl.position.set(.2,.68,.57);G.add(pl);const ou=outlet(.36,.18);ou.position.set(0,.2,.79);G.add(ou);look.set(0,1.3,0)}
if(k==='b3'){ // 杯子蛋糕
 const pl2=new THREE.Group();G.add(pl2);const n=24;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;const rib=RB(.16,.85,.1,.05,i%2?IC:ICL,Math.cos(a)*.58,.43,Math.sin(a)*.58);rib.rotation.y=-a+Math.PI/2;rib.rotation.z=0;G.add(rib)}
 G.add(CY(.56,.48,.85,IC,0,.43,0));
 const fr=new THREE.Mesh(new THREE.TorusGeometry(.6,.13,20,64),M('#FFF4DE'));fr.rotation.x=Math.PI/2;fr.position.y=.92;G.add(fr);
 G.add(glassBall(.64,1.6));const cap=new THREE.Mesh(new THREE.SphereGeometry(.34,40,20,0,Math.PI*2,0,Math.PI/2),M('#FFF4DE'));cap.position.y=2.14;G.add(cap);G.add(S(.11,'#E0453A',0,2.5,0));
 const su=sun(.2);su.position.set(0,2.85,0);G.add(su);front(.45,.62,.15,.13);look.set(0,1.4,0)}
if(k==='b4'){ // 遮陽棚裙邊
 lathe([[.62,0],[.6,.9],[0,.9]],IC);G.add(TO(.63,.04,GOLD(),0,.03,0).rotateX(Math.PI/2));
 for(let i=0;i<18;i++){const a=i/18*Math.PI*2;const sc2=S(.15,M(i%2?'#FFF4DE':ICL),Math.cos(a)*.7,.92,Math.sin(a)*.7,1,1.15,.35);sc2.rotation.y=-a+Math.PI/2;G.add(sc2)}
 G.add(CY(.74,.74,.12,'#FFF4DE',0,1.02,0));G.add(glassBall(.62,1.62));
 const cap=new THREE.Mesh(new THREE.SphereGeometry(.34,40,20,0,Math.PI*2,0,Math.PI/2),M(IC));cap.position.y=2.15;G.add(cap);scal(.33,2.15,10,.07,'#FFF4DE');
 const su=sun(.2);su.position.set(0,2.75,0);G.add(su);front(.45,.6,.15,.14);look.set(0,1.38,0)}
if(k==='c1'){ // 3C 大花瓣 8 片＋花盆圓邊
 lathe([[.42,0],[.6,.8],[0,.8]],IC);scal(.6,.82,18,.09,'#FFF4DE');
 const fl=new THREE.Group();fl.position.set(0,1.55,0);G.add(fl);
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2+Math.PI/8;const pe=S(.3,M(i%2?ICL:'#FFC93C',{roughness:.35,metalness:i%2?0:.2}),Math.cos(a)*.9,Math.sin(a)*.9,-.08,1,1.35,.4);pe.rotation.z=a-Math.PI/2;fl.add(pe)}
 G.add(glassBall(.62,1.55));front(.32,.55,.14,.12);look.set(0,1.25,0)}
if(k==='c2'){ // 雙層雛菊
 lathe([[.42,0],[.58,.78],[0,.78]],IC);G.add(TO(.58,.05,GOLD(),0,.78,0).rotateX(Math.PI/2));
 const fl=new THREE.Group();fl.position.set(0,1.52,0);G.add(fl);
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const pe=S(.24,M(ICL,{roughness:.35}),Math.cos(a)*1.0,Math.sin(a)*1.0,-.15,1,1.6,.35);pe.rotation.z=a-Math.PI/2;fl.add(pe)}
 for(let i=0;i<12;i++){const a=(i+.5)/12*Math.PI*2;const pe=S(.16,M('#FFC93C',{roughness:.3,metalness:.25}),Math.cos(a)*.82,Math.sin(a)*.82,-.02,1,1.5,.4);pe.rotation.z=a-Math.PI/2;fl.add(pe)}
 G.add(glassBall(.62,1.52));front(.32,.54,.14,.12);look.set(0,1.25,0)}
if(k==='c3'){ // 皇冠扇形：花瓣只在上半
 lathe([[.46,0],[.62,.95],[0,.95]],IC);scal(.62,.97,18,.09,'#FFF4DE');
 const fl=new THREE.Group();fl.position.set(0,1.62,0);G.add(fl);
 for(let i=0;i<9;i++){const a=Math.PI*(-.08+i/8*1.16);const pe=S(.24,M(i%2?ICL:'#FFC93C',{roughness:.35,metalness:i%2?0:.2}),Math.cos(a)*.86,Math.sin(a)*.86,-.08,1,1.5,.4);pe.rotation.z=a-Math.PI/2;fl.add(pe)}
 G.add(glassBall(.62,1.62));
 [-1,1].forEach(sx=>{const lf=S(.22,M('#4CAF6E'),sx*.72,.55,.1,1.6,.55,.5);lf.rotation.z=sx*.5;G.add(lf)});
 front(.42,.6,.15,.13);look.set(0,1.3,0)}
if(k==='lux'){ // 珠寶向日葵：景泰藍花盆＋玫瑰金／黃金花瓣＋珍珠＋祖母綠葉＋鑽石切面玻璃
 const GOLDP=M('#FFCF4D',{metalness:.55,roughness:.22,emissive:new THREE.Color('#B07800'),emissiveIntensity:.12});const ROSE=M('#F7B79A',{metalness:.45,roughness:.22,emissive:new THREE.Color('#A0583A'),emissiveIntensity:.08});
 const MB=M('#F6F3EC',{roughness:.18,metalness:.05});
 const BV=Q.get('base')||'m';
 if(BV==='m'){G.add(CY(.9,.96,.16,MB,0,.08,0));G.add(TO(.93,.025,GOLDP,0,.16,0).rotateX(Math.PI/2));G.add(CY(.74,.8,.14,MB,0,.23,0));G.add(TO(.77,.025,GOLDP,0,.3,0).rotateX(Math.PI/2));}
 if(BV==='v'){const vel=new THREE.MeshPhysicalMaterial({color:'#24439E',roughness:.85,sheen:1,sheenColor:new THREE.Color('#6F8FE8'),sheenRoughness:.4});const cu=S(.9,vel,0,.17,0,1,.2,1);G.add(cu);G.add(TO(.86,.03,GOLDP,0,.2,0).rotateX(Math.PI/2));
  for(let i=0;i<4;i++){const a=i/4*Math.PI*2+Math.PI/4;const t=new THREE.Group();t.position.set(Math.cos(a)*.86,.16,Math.sin(a)*.86);G.add(t);t.add(S(.05,GOLDP));for(let j=0;j<6;j++)t.add(CY(.008,.004,.18,GOLDP,(j-2.5)*.012,-.12,0))}
  for(let i=0;i<24;i++){const a=i/24*Math.PI*2;G.add(S(.03,GOLDP,Math.cos(a)*.62,.32,Math.sin(a)*.62))}}
 if(BV==='g'){G.add(CY(.72,.78,.12,GOLDP,0,.3,0));G.add(TO(.75,.04,GOLDP,0,.36,0).rotateX(Math.PI/2));for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const sc=new THREE.Mesh(new THREE.TorusGeometry(.07,.018,8,20,Math.PI),GOLDP);sc.position.set(Math.cos(a)*.76,.24,Math.sin(a)*.76);sc.rotation.set(0,-a+Math.PI/2,Math.PI);G.add(sc)}
  for(let i=0;i<3;i++){const a=i/3*Math.PI*2+Math.PI/2;const lg=new THREE.CatmullRomCurve3([new THREE.Vector3(Math.cos(a)*.55,.26,Math.sin(a)*.55),new THREE.Vector3(Math.cos(a)*.72,.12,Math.sin(a)*.72),new THREE.Vector3(Math.cos(a)*.66,.02,Math.sin(a)*.66)]);G.add(new THREE.Mesh(new THREE.TubeGeometry(lg,16,.04,8),GOLDP));G.add(S(.06,GOLDP,Math.cos(a)*.66,.03,Math.sin(a)*.66))}}
 if(BV==='c'){const cr=new THREE.MeshPhysicalMaterial({color:'#E3F3FF',transparent:true,opacity:.5,roughness:.0,clearcoat:1,clearcoatRoughness:0,metalness:.1,flatShading:true,emissive:new THREE.Color('#BFE6FF'),emissiveIntensity:.25});
  const g1=new THREE.CylinderGeometry(.78,.94,.26,8);const g2=new THREE.CylinderGeometry(.94,.7,.12,8);const g3=new THREE.CylinderGeometry(.62,.78,.12,8);
  [[g1,.19],[g2,.0],[g3,.38]].forEach(([g,y])=>{const m=new THREE.Mesh(g,cr);m.position.y=y+.06;m.rotation.y=Math.PI/8;G.add(m);const e2=new THREE.LineSegments(new THREE.EdgesGeometry(g),new THREE.LineBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.9}));e2.position.y=y+.06;e2.rotation.y=Math.PI/8;G.add(e2)});
  G.add(TO(.62,.022,GOLDP,0,.5,0).rotateX(Math.PI/2));
  {const RC2=['#FF6B6B','#FFB84D','#FFE84D','#6BE38A','#5BB4FF','#A88CFF'];for(let i=0;i<6;i++){const a=-.6+i*.12;const f=new THREE.Mesh(new THREE.PlaneGeometry(.035,.12),new THREE.MeshBasicMaterial({color:RC2[i],transparent:true,opacity:.9,depthWrite:false,side:2}));f.position.set(-.55+i*.04,.25,.75);f.rotation.z=.3;G.add(f)}}
  const RC=['#FF6B6B','#FFB84D','#FFE84D','#6BE38A','#5BB4FF','#A88CFF'];for(let i=0;i<12;i++){const a=i/12*Math.PI*2+.1;const sp=new THREE.Mesh(new THREE.CircleGeometry(.08+(i%3)*.025,20),new THREE.MeshBasicMaterial({color:RC[i%6],transparent:true,opacity:.85,depthWrite:false}));sp.rotation.x=-Math.PI/2;sp.position.set(Math.cos(a)*(1.1+(i%2)*.18),.005,Math.sin(a)*(1.1+(i%2)*.18));G.add(sp)}
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2+Math.PI/8;const gl=new THREE.Mesh(new THREE.PlaneGeometry(.03,.22),new THREE.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.75,depthWrite:false,blending:THREE.AdditiveBlending}));gl.position.set(Math.cos(a)*.86,.25,Math.sin(a)*.86);gl.rotation.y=-a;gl.rotation.z=.4;G.add(gl)}}
 const ct=tex(1024,256,(g,w,h)=>{g.fillStyle='#1F3F9E';g.fillRect(0,0,w,h);g.strokeStyle='#F2C14E';g.lineWidth=5;
  for(let x=0;x<w;x+=128){g.beginPath();for(let t=0;t<=1;t+=.02){const xx=x+t*128,yy=h/2+Math.sin(t*Math.PI*2)*50;t?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke();
   const fx=x+64,fy=h/2+(Math.sin(Math.PI)*50);[[0,'#E0453A'],[1,'#F2C14E'],[2,'#FFFFFF']].forEach(()=>{});
   for(let p2=0;p2<5;p2++){const a=p2/5*Math.PI*2;g.fillStyle=p2%2?'#E86A8A':'#E0453A';g.beginPath();g.ellipse(x+64+Math.cos(a)*14,h/2-50+Math.sin(a)*14,10,6,a,0,Math.PI*2);g.fill();g.stroke()}
   g.fillStyle='#FFD34B';g.beginPath();g.arc(x+64,h/2-50,7,0,Math.PI*2);g.fill();
   for(let p2=0;p2<5;p2++){const a=p2/5*Math.PI*2;g.fillStyle='#3FB8C9';g.beginPath();g.ellipse(x+20+Math.cos(a)*10,h/2+55+Math.sin(a)*10,8,5,a,0,Math.PI*2);g.fill();g.stroke()}}
  g.fillStyle='#F2C14E';g.fillRect(0,0,w,14);g.fillRect(0,h-14,w,14)});
 const PY=.3;const pot=new THREE.Mesh(new THREE.LatheGeometry([[.4,0],[.47,.2],[.56,.62],[.6,.75]].map(([a,b])=>new THREE.Vector2(a,b)),64),new THREE.MeshPhysicalMaterial({map:ct,roughness:.18,clearcoat:1,clearcoatRoughness:.05}));pot.position.y=PY;G.add(pot);
 G.add(TO(.6,.05,GOLDP,0,PY+.75,0).rotateX(Math.PI/2));G.add(TO(.41,.04,GOLDP,0,PY+.01,0).rotateX(Math.PI/2));
 const EM=new THREE.MeshPhysicalMaterial({color:'#16A06A',roughness:.05,metalness:.1,clearcoat:1,transparent:true,opacity:.92});
 G.add(CY(.045,.045,.35,GOLDP,0,PY+.92,-.05));[-1,1].forEach(sx=>{const lf=S(.2,EM,sx*.42,PY+1.0,0,1.7,.45,.6);lf.rotation.z=sx*-.35;G.add(lf);const ed=new THREE.Mesh(new THREE.TorusGeometry(.2,.012,8,40),GOLDP);ed.position.copy(lf.position);ed.scale.set(1.7,.45,1);ed.rotation.z=lf.rotation.z;G.add(ed)});
 const FY=PY+1.7;const fl=new THREE.Group();fl.position.set(0,FY,0);G.add(fl);
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const pe=S(.2,i%2?ROSE:GOLDP,Math.cos(a)*.88,Math.sin(a)*.88,-.06,1,1.6,.38);pe.rotation.z=a-Math.PI/2;fl.add(pe)}
 for(let i=0;i<14;i++){const a=(i+.5)/14*Math.PI*2;const pe=S(.12,GOLDP,Math.cos(a)*.74,Math.sin(a)*.74,-.1,1,1.4,.3);pe.rotation.z=a-Math.PI/2;fl.add(pe)}
 for(let i=0;i<30;i++){const a=i/30*Math.PI*2;fl.add(S(.042,M('#FFFDF6',{roughness:.08,metalness:.1,emissive:new THREE.Color('#FFF4E0'),emissiveIntensity:.15}),Math.cos(a)*.68,Math.sin(a)*.68,.04))}
 const gb=new THREE.Group();gb.position.y=FY;G.add(gb);let n=0,tries=0;const EGGC2=['#F28CA6','#5BB4E5','#F2B544','#9B7FD9','#2FA37A','#F08A4B'];
 while(n<14&&tries<300){tries++;const x=(rnd()*2-1)*.42,y=-.36+rnd()*.5,z=(rnd()*2-1)*.42;if(Math.hypot(x,y,z)>.44)continue;const eg=new THREE.Group();eg.position.set(x,y,z);eg.rotation.set(rnd()*3,rnd()*3,0);eg.add(new THREE.Mesh(new THREE.SphereGeometry(.12,20,10,0,Math.PI*2,0,Math.PI/2),M(EGGC2[n%6],{roughness:.3})));eg.add(new THREE.Mesh(new THREE.SphereGeometry(.12,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2),M('#FFF6E2',{roughness:.3})));gb.add(eg);n++}
 const fg=new THREE.IcosahedronGeometry(.62,1);gb.add(new THREE.Mesh(fg,new THREE.MeshPhysicalMaterial({color:'#ffffff',transparent:true,opacity:.2,roughness:.02,clearcoat:1,flatShading:true,depthWrite:false})));
 gb.add(new THREE.LineSegments(new THREE.EdgesGeometry(fg),new THREE.LineBasicMaterial({color:'#F2C14E'})));
 G.add(TO(.65,.05,GOLDP,0,FY,0));
 const su=sun(.26,12,true,.45);su.position.set(1.0,FY+1.72,.1);G.add(su);
 {const src=new THREE.Vector3(.88,FY+1.5,.2);const rays=[[-.18,FY+.95,.12,.7],[.12,FY+.88,.16,.55],[.42,FY+.82,.11,.6],[.66,FY+.72,.09,.5]];
  rays.forEach(([tx,ty,w,op],i)=>{const tgt=new THREE.Vector3(tx,ty,.42);const dir=tgt.clone().sub(src);const L=dir.length();
   const sh=new THREE.Shape();const w0=w*.35,w1=w;sh.moveTo(-w0,0);sh.lineTo(-w1,-L+w1);sh.absarc(0,-L+w1,w1,Math.PI,0,false);sh.lineTo(w0,0);sh.absarc(0,0,w0,0,Math.PI,false);
   const m=new THREE.Mesh(new THREE.ShapeGeometry(sh,16),new THREE.MeshBasicMaterial({color:i%2?'#FFF3C4':'#FFE38A',transparent:true,opacity:op*.55,depthWrite:false,side:2}));
   m.position.copy(src);m.position.z=.35;m.rotation.z=Math.atan2(dir.x,-dir.y);G.add(m)});
  const sp4=(sz)=>{const sh=new THREE.Shape();for(let i=0;i<8;i++){const r=i%2?sz*.3:sz,a=Math.PI/2+i*Math.PI/4;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}return new THREE.ShapeGeometry(sh)};
  const smt=new THREE.MeshBasicMaterial({color:'#FFFBE6',transparent:true,opacity:.95,depthWrite:false,side:2});[[-.3,FY+1.05,.09],[.3,FY+1.12,.07],[.6,FY+.9,.06]].forEach(([x,y,z2])=>{const m=new THREE.Mesh(sp4(z2*1.4),smt);m.position.set(x,y,.5);G.add(m)})}
 const rb=new THREE.Mesh(new THREE.PlaneGeometry(1.15,.25),new THREE.MeshStandardMaterial({map:tex(600,130,(g,w,h)=>{g.fillStyle='#1F3F9E';g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w-30,h/2);g.lineTo(w,h);g.lineTo(0,h);g.lineTo(30,h/2);g.fill();g.strokeStyle='#F2C14E';g.lineWidth=6;g.strokeRect(38,10,w-76,h-20);g.fillStyle='#FFE08A';g.font='900 64px WYRound,"Noto Serif CJK TC",serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Wei & Yang Main Store',w/2,h/2+3)}),transparent:true,side:2}));rb.position.set(0,.36,1.02);rb.rotation.x=-.15;G.add(rb);
 const kp=knob(.12);kp.position.set(-.17,PY+.5,.53);G.add(kp);const pl=plate(.1);pl.position.set(.19,PY+.52,.53);G.add(pl);const ou=outlet(.26,.14);ou.position.set(0,PY+.18,.48);G.add(ou);
 look.set(0,1.95,0)}
if(k.startsWith('s')&&k.length===2){ // 城堡本店：回到向日葵，s1/s2/s3 三種加法
 const V=k[1];const MB=M('#F4F1EA',{roughness:.25,metalness:.05});
 G.add(CY(.8,.86,.2,MB,0,.1,0));G.add(TO(.82,.03,GOLD(),0,.2,0).rotateX(Math.PI/2));G.add(TO(.86,.03,GOLD(),0,.01,0).rotateX(Math.PI/2));
 const PY=.2;lathe([[.4,0],[.56,.75],[0,.75]],IC,PY);G.add(TO(.57,.05,GOLD(),0,PY+.75,0).rotateX(Math.PI/2));G.add(TO(.47,.035,GOLD(),0,PY+.28,0).rotateX(Math.PI/2));
 G.add(CY(.05,.05,.35,'#4CAF6E',0,PY+.9,-.05));[-1,1].forEach(sx=>{const lf=S(.2,M('#4CAF6E'),sx*.42,PY+.98,0,1.7,.5,.6);lf.rotation.z=sx*-.35;G.add(lf)});
 const FY=PY+1.68;const fl=new THREE.Group();fl.position.set(0,FY,0);G.add(fl);
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const pe=S(.2,M(i%2?'#FFB020':'#FFC93C',{roughness:.3,metalness:.25}),Math.cos(a)*.86,Math.sin(a)*.86,-.06,1,1.55,.4);pe.rotation.z=a-Math.PI/2;fl.add(pe);
  if(V==='3'){const ed=S(.2,GOLD(),Math.cos(a)*.86,Math.sin(a)*.86,-.09,1.08,1.63,.3);ed.rotation.z=a-Math.PI/2;fl.add(ed)}}
 G.add(TO(.66,.06,GOLD(),0,FY,0));G.add(glassBall(.62,FY));
 if(V==='2'||V==='3'){const cr=new THREE.Group();cr.position.set(0,FY+1.12,0);cr.scale.setScalar(.85);G.add(cr);cr.add(CY(.2,.22,.12,GOLD()));for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const sp=new THREE.Mesh(new THREE.ConeGeometry(.05,.18,10),GOLD());sp.position.set(Math.cos(a)*.19,.13,Math.sin(a)*.19);cr.add(sp);cr.add(S(.035,M(i%2?'#2F6FD0':'#E0453A',{metalness:.3,roughness:.2}),Math.cos(a)*.19,.24,Math.sin(a)*.19))}}
 if(V==='3'){for(let i=0;i<12;i++){const a=i/12*Math.PI*2;G.add(S(.04,M(i%2?'#2F6FD0':'#E0453A',{metalness:.4,roughness:.15}),Math.cos(a)*.52,PY+.52,Math.sin(a)*.52))}}
 const rb=new THREE.Mesh(new THREE.PlaneGeometry(1.15,.25),new THREE.MeshStandardMaterial({map:tex(600,130,(g,w,h)=>{g.fillStyle='#3E63B8';g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w-30,h/2);g.lineTo(w,h);g.lineTo(0,h);g.lineTo(30,h/2);g.fill();g.strokeStyle='#F2C14E';g.lineWidth=6;g.strokeRect(38,10,w-76,h-20);g.fillStyle='#FFE08A';g.font='900 64px WYRound,"Noto Serif CJK TC",serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Wei & Yang Main Store',w/2,h/2+3)}),transparent:true,side:2}));rb.position.set(0,PY+.08,.82);rb.rotation.x=-.2;G.add(rb);
 const kp=knob(.13);kp.position.set(-.17,PY+.55,.54);G.add(kp);const pl=plate(.11);pl.position.set(.19,PY+.57,.54);G.add(pl);const ou=outlet(.28,.15);ou.position.set(0,PY+.22,.5);G.add(ou);
 look.set(0,1.4,0)}
if(k==='c5'){ // 城堡本店豪華版：向日葵＋大理石台座＋皇冠＋緞帶＋紅龍柱
 const MB=M('#F4F1EA',{roughness:.25,metalness:.05});
 G.add(CY(.95,1.0,.22,MB,0,.11,0));G.add(TO(.97,.035,GOLD(),0,.22,0).rotateX(Math.PI/2));G.add(TO(1.0,.035,GOLD(),0,.01,0).rotateX(Math.PI/2));
 const POT=0.22;lathe([[.4,0],[.56,.75],[0,.75]],IC,POT);G.add(TO(.57,.05,GOLD(),0,POT+.75,0).rotateX(Math.PI/2));G.add(TO(.47,.035,GOLD(),0,POT+.3,0).rotateX(Math.PI/2));
 G.add(CY(.05,.05,.35,'#4CAF6E',0,POT+.9,-.05));[-1,1].forEach(sx=>{const lf=S(.2,M('#4CAF6E'),sx*.42,POT+.98,0,1.7,.5,.6);lf.rotation.z=sx*-.35;G.add(lf)});
 const FY=POT+1.68;const fl=new THREE.Group();fl.position.set(0,FY,0);G.add(fl);
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const pe=S(.2,M(i%2?'#FFB020':'#FFD24A',{roughness:.28,metalness:.35}),Math.cos(a)*.9,Math.sin(a)*.9,-.08,1,1.6,.4);pe.rotation.z=a-Math.PI/2;fl.add(pe)}
 for(let i=0;i<16;i++){const a=(i+.5)/16*Math.PI*2;const pe=S(.13,M('#FFF1B8',{roughness:.3,metalness:.2}),Math.cos(a)*.78,Math.sin(a)*.78,-.02,1,1.4,.35);pe.rotation.z=a-Math.PI/2;fl.add(pe)}
 G.add(TO(.68,.06,GOLD(),0,FY,0));G.add(glassBall(.64,FY));
 // 皇冠
 const cr=new THREE.Group();cr.position.set(0,FY+1.05,0);G.add(cr);cr.add(CY(.2,.22,.12,GOLD()));for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const sp=new THREE.Mesh(new THREE.ConeGeometry(.05,.18,10),GOLD());sp.position.set(Math.cos(a)*.19,.13,Math.sin(a)*.19);cr.add(sp);cr.add(S(.035,M(i%2?'#2F6FD0':'#E0453A',{metalness:.3,roughness:.2}),Math.cos(a)*.19,.24,Math.sin(a)*.19))}cr.add(S(.05,M('#E0453A',{metalness:.3,roughness:.2}),0,.03,.21));
 // 寶藍緞帶招牌
 const rb=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.26),new THREE.MeshStandardMaterial({map:tex(600,130,(g,w,h)=>{g.fillStyle='#3E63B8';g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w-30,h/2);g.lineTo(w,h);g.lineTo(0,h);g.lineTo(30,h/2);g.fill();g.strokeStyle='#F2C14E';g.lineWidth=6;g.strokeRect(38,10,w-76,h-20);g.fillStyle='#FFE08A';g.font='900 64px WYRound,"Noto Serif CJK TC",serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Wei & Yang Main Store',w/2,h/2+3)}),transparent:true,side:2}));rb.position.set(0,POT+.42,.62);rb.rotation.x=-.12;G.add(rb);
 // 豪華細節：花盆珠寶金飾、珍珠串、台座金太陽徽章、花瓣金邊
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const r=.5+.0;G.add(S(.045,M(i%2?'#2F6FD0':'#E0453A',{metalness:.4,roughness:.15}),Math.cos(a)*.52,POT+.52,Math.sin(a)*.52))}
 for(let i=0;i<28;i++){const a=i/28*Math.PI*2;G.add(S(.028,M('#FFF8EC',{metalness:.2,roughness:.1}),Math.cos(a)*.565,POT+.68,Math.sin(a)*.565))}
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2+Math.PI/8;const md=new THREE.Group();md.position.set(Math.cos(a)*.97,.11,Math.sin(a)*.97);md.rotation.y=-a+Math.PI/2;G.add(md);md.add(CY(.075,.075,.02,GOLD()).rotateX(Math.PI/2));for(let j=0;j<8;j++){const aa=j/8*Math.PI*2;md.add(S(.022,GOLD(),Math.cos(aa)*.095,Math.sin(aa)*.095,0))}}
 const ring2=new THREE.Mesh(new THREE.TorusGeometry(1.12,.025,10,96),new THREE.MeshStandardMaterial({color:'#FFE08A',metalness:.6,roughness:.2,emissive:new THREE.Color('#E0A800'),emissiveIntensity:.4}));ring2.position.y=FY;G.add(ring2);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;G.add(S(.04,M(i%3===0?'#E0453A':i%3===1?'#2F6FD0':'#FFFFFF',{metalness:.4,roughness:.1,emissive:new THREE.Color(i%3===0?'#E0453A':i%3===1?'#2F6FD0':'#FFFFFF'),emissiveIntensity:.25}),Math.cos(a)*1.12,FY+Math.sin(a)*1.12,0))}
 const kp=knob(.13);kp.position.set(-.17,POT+.62,.54);G.add(kp);const pl=plate(.11);pl.position.set(.19,POT+.64,.54);G.add(pl);const ou=outlet(.28,.15);ou.position.set(0,POT+.18,.5);G.add(ou);
 look.set(0,1.45,0)}
if(k==='c4'){ // 向日葵：花瓣＋兩片葉子＋小太陽在盆
 lathe([[.4,0],[.56,.75],[0,.75]],IC);G.add(TO(.57,.05,GOLD(),0,.75,0).rotateX(Math.PI/2));
 G.add(CY(.05,.05,.35,'#4CAF6E',0,.9,-.05));[-1,1].forEach(sx=>{const lf=S(.2,M('#4CAF6E'),sx*.42,.98,0,1.7,.5,.6);lf.rotation.z=sx*-.35;G.add(lf)});
 const fl=new THREE.Group();fl.position.set(0,1.68,0);G.add(fl);
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const pe=S(.2,M(i%2?'#FFB020':'#FFC93C',{roughness:.3,metalness:.25}),Math.cos(a)*.86,Math.sin(a)*.86,-.06,1,1.55,.4);pe.rotation.z=a-Math.PI/2;fl.add(pe)}
 G.add(TO(.66,.05,GOLD(),0,1.68,0));G.add(glassBall(.62,1.68));front(.3,.52,.13,.11);look.set(0,1.3,0)}

const F=Q.get('f');
if(F){const red='#E0453A';const B2=k==='b2';const SY=B2?2.62:2.8,SR=B2?.2:.24,CYp=B2?2.07:2.16,BY=B2?1.55:1.62,BR=.63,UY=B2?.92:1.02,UR=B2?.57:.55;
 const lant=(x,y,z,sc)=>{const L=new THREE.Group();L.position.set(x,y,z);L.scale.setScalar(sc);G.add(L);L.add(S(.17,M(red,{emissive:new THREE.Color('#ff3020'),emissiveIntensity:.3}),0,0,0,1,.85,1));L.add(CY(.08,.08,.05,GOLD(),0,.15,0));L.add(CY(.08,.08,.05,GOLD(),0,-.15,0));L.add(CY(.012,.012,.25,GOLD(),0,.3,0));L.add(CY(.035,.012,.2,'#F2C14E',0,-.28,0))};
 if(F==='cny'){
  const plaque=(sx,t)=>{const x=sx*.98;const m=new THREE.Mesh(new THREE.PlaneGeometry(.44,1.06),new THREE.MeshStandardMaterial({map:tex(200,480,(g,w,h)=>{g.fillStyle=red;g.beginPath();g.roundRect(0,0,w,h,30);g.fill();g.strokeStyle='#FFD36B';g.lineWidth=10;g.beginPath();g.roundRect(10,10,w-20,h-20,22);g.stroke();g.fillStyle='#FFE08A';g.strokeStyle='#8A1F14';g.lineWidth=6;g.textAlign='center';g.textBaseline='middle';
    g.font='900 150px WYRound,"Noto Serif CJK TC",serif';g.save();g.translate(w/2,h*.2);g.rotate(Math.PI);g.strokeText(t,0,-6);g.fillText(t,0,-6);g.restore();g.font='900 120px WYRound,"Noto Serif CJK TC",serif';g.strokeText('多',w/2,h*.53);g.fillText('多',w/2,h*.53);g.strokeText('多',w/2,h*.81);g.fillText('多',w/2,h*.81)}),transparent:true,roughness:.6,side:2}));m.position.set(x,1.5,.32);m.rotation.y=-sx*.25;G.add(m);
   G.add(S(.06,GOLD(),x,2.06,.32));
   for(let j=0;j<4;j++){const y=.66-j*.17;const fc=new THREE.Group();fc.position.set(x+(j%2?.06:-.06),y,.32);fc.rotation.z=(j%2?-.35:.35);G.add(fc);
    const bd=new THREE.Mesh(new THREE.CapsuleGeometry(.08,.12,8,20),M(red,{roughness:.35,emissive:new THREE.Color('#ff2010'),emissiveIntensity:.12}));fc.add(bd);
    fc.add(CY(.083,.083,.035,GOLD(),0,.09,0));fc.add(CY(.083,.083,.035,GOLD(),0,-.09,0));fc.add(CY(.011,.011,.06,'#5A3A1A',0,.17,0));fc.add(S(.018,'#FFD36B',0,.21,0))}
   G.add(CY(.016,.016,.3,M(red),x,.78,.3));
    const kn=new THREE.Group();kn.position.set(x,.84,.33);G.add(kn);kn.add(RB(.13,.13,.04,.03,M(red),0,0,0).rotateZ(Math.PI/4));[[-1,0],[1,0],[0,1],[0,-1]].forEach(([a,b])=>kn.add(S(.045,M(red),a*.1,b*.1,0)));kn.add(S(.03,GOLD(),0,0,.03));
    const ts=new THREE.Group();ts.position.set(x,.02,.3);G.add(ts);ts.add(S(.04,GOLD(),0,.05,0));for(let q=0;q<5;q++){const f=CY(.008,.008,.22,M(red),(q-2)*.012,-.07,0);ts.add(f)}};
  plaque(-1,'錢');plaque(1,'福');{const pk=CYp+.33;const arc=new THREE.CatmullRomCurve3([new THREE.Vector3(-.98,2.06,.32),new THREE.Vector3(-.78,2.28,.26),new THREE.Vector3(-.42,pk-.02,.16),new THREE.Vector3(0,pk,.12),new THREE.Vector3(.42,pk-.02,.16),new THREE.Vector3(.78,2.28,.26),new THREE.Vector3(.98,2.06,.32)]);G.add(new THREE.Mesh(new THREE.TubeGeometry(arc,64,.032,8),M(red)));for(let q=1;q<12;q++)if(q!==6)G.add(S(.038,GOLD(),...arc.getPoint(q/12).toArray()));
  const kn2=new THREE.Group();kn2.position.set(0,pk,.16);G.add(kn2);kn2.add(RB(.12,.12,.04,.03,M(red)).rotateZ(Math.PI/4));[[-1,0],[1,0],[0,-1]].forEach(([a,b])=>kn2.add(S(.04,M(red),a*.09,b*.09,0)));kn2.add(S(.03,GOLD(),0,0,.03));}
  if(B2){G.add(TO(.82,.055,M(red),0,.3,0).rotateX(Math.PI/2));
   const pine=()=>{const g=new THREE.Group();const pt=tex(128,128,(gg,w,h)=>{gg.fillStyle='#F7B82B';gg.fillRect(0,0,w,h);gg.strokeStyle='#C77A12';gg.lineWidth=5;for(let i=-4;i<8;i++){gg.beginPath();gg.moveTo(i*22,0);gg.lineTo(i*22+w,h);gg.stroke();gg.beginPath();gg.moveTo(i*22+w,0);gg.lineTo(i*22,h);gg.stroke()}gg.fillStyle='#8A4E0A';for(let x=11;x<w;x+=22)for(let y=11;y<h;y+=22){gg.beginPath();gg.arc(x,y,2.5,0,Math.PI*2);gg.fill()}});pt.wrapS=pt.wrapT=THREE.RepeatWrapping;pt.repeat.set(2,1);
    g.add(S(.15,new THREE.MeshStandardMaterial({map:pt,roughness:.5}),0,0,0,1,1.3,1));
    for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const lf=new THREE.Mesh(new THREE.ConeGeometry(.035,.24,6),M(i%2?'#2E9E48':'#46B85E'));lf.position.set(Math.cos(a)*.04,.27,Math.sin(a)*.04);lf.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);g.add(lf)}
    g.add(new THREE.Mesh(new THREE.ConeGeometry(.03,.3,6),M('#2E9E48')).translateY(.32));return g};
   const orange=()=>{const g=new THREE.Group();g.add(S(.15,M('#FF9A1F',{roughness:.4}),0,0,0,1,.9,1));g.add(S(.025,new THREE.MeshBasicMaterial({color:'#FFE1B0'}),-.06,.06,.12));const lf=S(.07,M('#2FA34A'),.06,.14,0,1.7,.35,.8);lf.rotation.z=-.45;g.add(lf);const lf2=S(.06,M('#3DB85A'),-.05,.14,.02,1.5,.35,.8);lf2.rotation.z=.5;g.add(lf2);g.add(CY(.014,.014,.05,'#5A3A1A',0,.14,0));return g};
   const hongbao=()=>{const g=new THREE.Group();g.add(RB(.22,.3,.035,.03,M('#E8322A')));const f=new THREE.Mesh(new THREE.PlaneGeometry(.2,.28),new THREE.MeshStandardMaterial({map:tex(100,140,(gg,w,h)=>{gg.fillStyle='#E8322A';gg.fillRect(0,0,w,h);gg.fillStyle='#FFD36B';gg.beginPath();gg.moveTo(0,0);gg.lineTo(w/2,38);gg.lineTo(w,0);gg.fill();gg.beginPath();gg.arc(w/2,82,30,0,Math.PI*2);gg.fill();gg.fillStyle='#B3261E';gg.font='900 40px WYRound,serif';gg.textAlign='center';gg.textBaseline='middle';gg.fillText('福',w/2,84)}),transparent:true}));f.position.z=.022;g.add(f);return g};
   const place=(o,a,R,y,sc)=>{o.position.set(Math.cos(a)*R,y,Math.sin(a)*R);o.rotation.y=-a+Math.PI/2;o.scale.setScalar(sc);G.add(o)};
   place(pine(),2.2,.92,.58,1.05);place(orange(),.92,.92,.5,.95);place(orange(),.66,.9,.48,.85);}}
 if(F==='lantern'){const bl=G.userData.ball;if(bl)bl.traverse(o=>{if(o.isMesh&&o.material&&o.material.transparent&&o.material.opacity<.3){o.material=new THREE.MeshPhysicalMaterial({color:'#FFF9F2',transparent:true,opacity:.8,roughness:.25,clearcoat:.8,sheen:1,sheenColor:new THREE.Color('#FFE6EE'),depthWrite:false})}});
  {G.add(TO(.82,.055,M('#E0453A'),0,.3,0).rotateX(Math.PI/2));const LC2=['#E0453A','#FF8FAB','#F2B544'];for(let i=0;i<8;i++){const a=Math.PI/2+.62+i/7*(Math.PI*2-1.24);const L=new THREE.Group();L.position.set(Math.cos(a)*.92,.5,Math.sin(a)*.92);G.add(L);L.add(S(.12,M(LC2[i%3],{emissive:new THREE.Color(LC2[i%3]),emissiveIntensity:.35}),0,0,0,1,.85,1));L.add(CY(.06,.06,.04,GOLD(),0,.11,0));L.add(CY(.06,.06,.04,GOLD(),0,-.11,0));L.add(CY(.03,.01,.12,'#F2C14E',0,-.19,0));}
   for(let i=0;i<6;i++){const a=(i+.5)/6*Math.PI*2+.2;const tg2=new THREE.Mesh(new THREE.PlaneGeometry(.12,.26),new THREE.MeshStandardMaterial({map:tex(64,140,(g,w,h)=>{g.fillStyle=i%2?'#F2C14E':'#E0453A';g.fillRect(0,0,w,h);g.fillStyle=i%2?'#B23A2A':'#FFE08A';g.font='900 44px WYRound,serif';g.textAlign='center';g.fillText('猜',w/2,60);g.fillText('謎',w/2,115)}),side:2}));tg2.position.set(Math.cos(a)*.86,.16,Math.sin(a)*.86);tg2.lookAt(Math.cos(a)*3,.16,Math.sin(a)*3);G.add(tg2)}}
  const by=.72;const bowl=new THREE.Mesh(new THREE.LatheGeometry([[.3,0],[.62,.05],[1.0,.3],[1.18,.6],[1.22,.66]].map(([a,b])=>new THREE.Vector2(a,b)),64),M('#FFFFFF',{side:2,roughness:.2}));bowl.position.y=by;G.add(bowl);
  G.add(TO(1.21,.055,M(red),0,by+.66,0).rotateX(Math.PI/2));G.add(TO(1.12,.04,M('#2F6FD0'),0,by+.5,0).rotateX(Math.PI/2));
  for(let ring=0;ring<2;ring++){const n=ring?20:14,R=ring?1.0:.76;for(let i=0;i<n;i++){const a=(i+ring*.5)/n*Math.PI*2;const y=by+.6+(ring?-.04:.06);const e=S(ring?.14:.16,M('#FFFFFF',{roughness:.22}),Math.cos(a)*R,y,Math.sin(a)*R,1,.9,1);G.add(e);if(ring===1&&i===5){G.add(S(.07,M('#2A2524',{roughness:.5}),Math.cos(a)*R*1.1,y+.03,Math.sin(a)*R*1.1,1,.85,.4))}}}
  const sh=new THREE.Shape();const BR=[.3,.21];sh.moveTo(.86,.06);sh.lineTo(.5,.075);for(let i=0;i<=48;i++){const t=.32+i/48*(2*Math.PI-.64);sh.lineTo(Math.cos(t)*BR[0],Math.sin(t)*BR[1])}sh.lineTo(.5,-.075);sh.lineTo(.86,-.06);sh.quadraticCurveTo(.95,0,.86,.06);
  const sgeo=new THREE.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:3,curveSegments:24});
  const stx=tex(1200,400,(g,w,h)=>{const X=x=>(x+.3)/1.25*w,Y=y=>h-(y+.2)/.4*h;g.fillStyle='#FBFAF6';g.fillRect(0,0,w,h);
   g.fillStyle='#C2185B';g.beginPath();g.ellipse(X(0),Y(0),.27/1.25*w,.18/.4*h,0,0,Math.PI*2);g.fill();g.beginPath();g.moveTo(X(.22),Y(.05));g.lineTo(X(.86),Y(.045));g.lineTo(X(.86),Y(-.045));g.lineTo(X(.22),Y(-.05));g.fill();
   g.strokeStyle='#F4D03F';g.lineWidth=26;g.beginPath();g.ellipse(X(0),Y(0),.23/1.25*w,.15/.4*h,0,0,Math.PI*2);g.stroke();
   g.strokeStyle='#2E8B57';g.lineWidth=6;for(let i=0;i<22;i++){const a=i/22*Math.PI*2,cx=X(0)+Math.cos(a)*.23/1.25*w,cy=Y(0)+Math.sin(a)*.15/.4*h;g.strokeRect(cx-7,cy-7,14,14)}
   g.fillStyle='#FFFFFF';g.beginPath();g.arc(X(0),Y(0),62,0,Math.PI*2);g.fill();g.fillStyle='#C62828';g.font='900 92px WYRound,"Noto Serif CJK TC",serif';g.textAlign='center';g.textBaseline='middle';g.fillText('福',X(0),Y(0)+4);
   g.strokeStyle='#E9C46A';g.lineWidth=5;for(let i=0;i<9;i++)for(let r2=-1;r2<=1;r2+=2){const x=X(.34+i*.06),y=Y(r2*.025);g.beginPath();g.arc(x-6,y,7,Math.PI*1.1,Math.PI*2.1);g.stroke();g.beginPath();g.arc(x+6,y,7,Math.PI*1.1,Math.PI*2.1);g.stroke()}
   g.fillStyle='#FFFFFF';for(let q=0;q<8;q++){const a=q/8*Math.PI*2;g.beginPath();g.ellipse(X(.25)+Math.cos(a)*14,Y(0)+Math.sin(a)*14,9,5,a,0,Math.PI*2);g.fill()}g.fillStyle='#F4D03F';g.beginPath();g.arc(X(.25),Y(0),6,0,Math.PI*2);g.fill();});
  stx.repeat.set(1/1.25,1/.4);stx.offset.set(.3/1.25,.2/.4);stx.wrapS=stx.wrapT=THREE.ClampToEdgeWrapping;
  const smat=[new THREE.MeshStandardMaterial({map:stx,roughness:.18}),M('#FBFAF6',{roughness:.18})];
  const spm=new THREE.Mesh(sgeo,smat);const SPN=new THREE.Group();SPN.add(spm);SPN.position.set(.95,by+.8,.3);SPN.rotation.order='YXZ';SPN.rotation.set(-.35,-1.0,.55);SPN.scale.setScalar(1.2);SPN.scale.setScalar(1.25);G.add(SPN);
  {const sm=new THREE.MeshStandardMaterial({color:'#FFFFFF',transparent:true,opacity:.62,roughness:.9,depthWrite:false,emissive:new THREE.Color('#FFF2E6'),emissiveIntensity:.35});[[-1.02,0,1],[-1.32,1.6,.8]].forEach(([x0,ph,sc])=>{for(let i=0;i<9;i++){const t=i/8;const x=x0+Math.sin(t*Math.PI*2+ph)*.18,y=by+.75+t*1.75;G.add(S((.16-t*.05)*sc,sm,x,y,.3,1.1,.85,.8));G.add(S((.11-t*.03)*sc,sm,x+.1,y+.08,.32,1,.8,.8))}});}}
 if(F==='val'){const ring=(R,y,n,sc)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2;const h=new THREE.Group();h.position.set(Math.cos(a)*R,y,Math.sin(a)*R);h.rotation.y=-a+Math.PI/2;h.scale.setScalar(sc);G.add(h);const c=i%2?'#FF6F91':'#E0453A';h.add(S(.05,c,-.035,.02,0));h.add(S(.05,c,.035,.02,0));const cn=new THREE.Mesh(new THREE.ConeGeometry(.068,.1,20),M(c));cn.rotation.z=Math.PI;cn.position.y=-.04;h.add(cn)}};
  if(B2)ring(.84,.45,12,2.4);else ring(UR+.05,UY+.08,12,2.2);const bh=new THREE.Group();bh.position.set(-.55,SY-.05,.2);bh.scale.setScalar(4);G.add(bh);bh.add(S(.05,'#E0453A',-.035,.02,0));bh.add(S(.05,'#E0453A',.035,.02,0));const cn=new THREE.Mesh(new THREE.ConeGeometry(.068,.1,20),M('#E0453A'));cn.rotation.z=Math.PI;cn.position.y=-.04;bh.add(cn)}
 if(F==='dragon'){const Z=new THREE.Group();Z.position.set(0,SY+.3+.46*1.3,0);Z.rotation.set(0,0,0);Z.scale.setScalar(1.3);G.add(Z);
  const lt=tex(256,256,(g,w,h)=>{g.fillStyle='#5FA445';g.fillRect(0,0,w,h);for(let i=0;i<14;i++){g.strokeStyle=i%2?'#4C8A35':'#7DBE5C';g.lineWidth=i%2?6:3;g.beginPath();g.moveTo(i*20,0);g.lineTo(i*20-60,h);g.stroke()}});
  const vt=[[0,.62,0],[.62,-.3,.36],[-.62,-.3,.36],[0,-.3,-.72]].map(a=>new THREE.Vector3(...a));const pts=[];const sg=new THREE.SphereGeometry(.16,16,12);const sp2=sg.attributes.position;vt.forEach(c=>{for(let i=0;i<sp2.count;i++)pts.push(new THREE.Vector3().fromBufferAttribute(sp2,i).add(c))});
  const tg=new ConvexGeometry(pts);tg.computeVertexNormals();
  const uv=[];const pp=tg.attributes.position;for(let i=0;i<pp.count;i++){uv.push(pp.getX(i)*.8+.5,pp.getY(i)*.8+.5+pp.getZ(i)*.3)}tg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  const zm=new THREE.Mesh(tg,new THREE.MeshStandardMaterial({map:lt,roughness:.55}));zm.rotation.y=Math.PI/3;Z.add(zm);
  const rope=M('#C8A15A');
  const tie=new THREE.CatmullRomCurve3([new THREE.Vector3(-.5,-.25,.2),new THREE.Vector3(-.25,-.18,.36),new THREE.Vector3(0,-.15,.42),new THREE.Vector3(.25,-.18,.36),new THREE.Vector3(.5,-.25,.2)]);Z.add(new THREE.Mesh(new THREE.TubeGeometry(tie,40,.035,8),rope));
  const bowM=M('#E0453A',{roughness:.35});const bow=new THREE.Group();bow.position.set(0,-.06,.76);bow.rotation.set(-.6,0,0);bow.scale.setScalar(1.7);Z.add(bow);[-1,1].forEach(sx=>{const lp=new THREE.Mesh(new THREE.TorusGeometry(.12,.055,12,28),bowM);lp.position.set(sx*.15,0,0);lp.scale.set(1.35,.8,.6);bow.add(lp);const tl=RB(.07,.26,.03,.015,bowM,sx*.09,-.17,0);tl.rotation.z=sx*.4;bow.add(tl)});bow.add(S(.07,bowM,0,0,.02));
  [[-.42,SY+.25],[.42,SY+.3]].forEach(([x,y])=>G.add(S(.06,'#7FD3FF',x,y,.3,.7,1.1,.7)))}
 if(F==='qixi'){const star=(sz,c,x,y,z)=>{const sh=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?sz*.45:sz,a=Math.PI/2+i*Math.PI/5;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:sz*.35,bevelEnabled:true,bevelSize:sz*.12,bevelThickness:sz*.12,bevelSegments:3}),M(c,{emissive:new THREE.Color(c),emissiveIntensity:.55,roughness:.3}));m.position.set(x,y,z);G.add(m);return m};
  const cy=BY+.05,R=.98;for(let i=1;i<14;i++){const a=i/14*Math.PI;star(.055,i%2?'#FFF2B0':'#C9B6FF',Math.cos(a)*R,cy+Math.sin(a)*R,.1)}
  star(.17,'#FFE070',R,cy,.12);star(.17,'#FFB6E0',-R,cy,.12);
  const band=new THREE.Mesh(new THREE.TorusGeometry(R,.035,8,64,Math.PI),new THREE.MeshBasicMaterial({color:'#D9CCFF',transparent:true,opacity:.6}));band.position.set(0,cy,.06);G.add(band)}
 if(F==='moon'){[-1,1].forEach(sx=>{const ear=S(.13,'#FFFFFF',sx*.17,SY+SR+.3,0,.7,2.4,.6);ear.rotation.z=-sx*.25;G.add(ear);const inn=S(.08,'#FFB6C9',sx*.17,SY+SR+.3,.07,.6,2.1,.3);inn.rotation.z=-sx*.25;G.add(inn)});
  G.add(S(.32,M('#FFE7A0',{emissive:new THREE.Color('#FFD060'),emissiveIntensity:.4}),-.85,SY-.35,.1))}
 if(F==='xmas'){const hat=new THREE.Mesh(new THREE.ConeGeometry(.3,.55,32),M(red));hat.position.set(.06,SY+SR+.3,0);hat.rotation.z=-.3;G.add(hat);const tr=TO(.27,.08,'#FFFFFF',0,SY+SR+.06,0);tr.rotation.x=Math.PI/2;tr.rotation.y=-.3;G.add(tr);G.add(S(.1,'#FFFFFF',.22,SY+SR+.58,0));
  const LC=['#FF4B4B','#FFD34B','#4BD37A','#4BA6FF'];const lr=(R,y,n)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2;G.add(S(.075,M(LC[i%4],{emissive:new THREE.Color(LC[i%4]),emissiveIntensity:.7}),Math.cos(a)*R,y+Math.sin(a*3)*.04,Math.sin(a)*R))}};lr(UR+.06,UY+.05,18);if(B2)lr(.84,.42,22)}
  if(B2&&F==='xmas'){const W=M('#FFFFFF',{roughness:.6});
   // 糖霜雪蓋
   G.add(TO(.57,.06,W,0,.93,0).rotateX(Math.PI/2));G.add(TO(.79,.06,W,0,.43,0).rotateX(Math.PI/2));
   for(let i=0;i<18;i++){const a=i/18*Math.PI*2;if(Math.abs(Math.sin(a)-1)<.08)continue;G.add(S(.05,W,Math.cos(a)*.57,.86-(i%3)*.04,Math.sin(a)*.57,1,1.6,1))}
   // 雪景球：球裡飄雪
   for(let i=0;i<40;i++){const r0=rnd()*.55,t=rnd()*Math.PI*2,y=(rnd()-.4)*.9;if(Math.hypot(r0,y)>.58)continue;G.add(S(.018,new THREE.MeshBasicMaterial({color:'#FFFFFF'}),Math.cos(t)*r0,1.55+y,Math.sin(t)*r0))}
   // 拐杖糖
   const ct=tex(64,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#E0453A';for(let y=-64;y<h;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(w,y+24);g.lineTo(w,y+40);g.lineTo(0,y+16);g.fill()}});ct.wrapS=ct.wrapT=THREE.RepeatWrapping;ct.repeat.set(1,3);
   const cane=(a)=>{const c=new THREE.CatmullRomCurve3([new THREE.Vector3(0,0,0),new THREE.Vector3(0,.32,0),new THREE.Vector3(.03,.42,0),new THREE.Vector3(.1,.45,0),new THREE.Vector3(.15,.38,0)]);const m=new THREE.Mesh(new THREE.TubeGeometry(c,30,.03,10),new THREE.MeshStandardMaterial({map:ct,roughness:.35}));m.position.set(Math.cos(a)*.86,.42,Math.sin(a)*.86);m.rotation.y=-a;G.add(m)};
   [2.35,2.75,.4,.8].forEach(cane);
   // 雪人（左）
   const sm=new THREE.Group();sm.position.set(-1.05,.0,.45);sm.scale.setScalar(1.15);G.add(sm);sm.add(S(.2,W,0,.2,0));sm.add(S(.14,W,0,.48,0));sm.add(S(.022,'#222',-.05,.52,.13));sm.add(S(.022,'#222',.05,.52,.13));const nose=new THREE.Mesh(new THREE.ConeGeometry(.025,.12,10),M('#F08A24'));nose.rotation.x=Math.PI/2;nose.position.set(0,.48,.18);sm.add(nose);
   sm.add(TO(.12,.035,M('#E0453A'),0,.38,0).rotateX(Math.PI/2));const tail2=RB(.06,.14,.03,.01,M('#E0453A'),.08,.3,.1);sm.add(tail2);const hat2=CY(.09,.09,.12,'#2B2F3A',0,.66,0);sm.add(hat2);sm.add(CY(.14,.14,.02,'#2B2F3A',0,.6,0));sm.add(S(.04,'#E0453A',.07,.63,.08));
   // 禮物（右）
   [[.88,.12,.68,'#E0453A','#F2C14E',.22],[1.12,.08,.55,'#2F6FD0','#FFFFFF',.16]].forEach(([x,y,z,c1,c2,sz])=>{G.add(RB(sz,sz,sz,.03,M(c1),x,y+sz/2-.06,z));G.add(RB(sz*.22,sz+.01,sz+.01,.01,M(c2),x,y+sz/2-.06,z));G.add(RB(sz+.01,sz+.01,sz*.22,.01,M(c2),x,y+sz/2-.06,z));G.add(S(sz*.2,M(c2),x,y+sz-.04,z,1.4,.6,1))});
   {const tr=new THREE.Group();tr.position.set(1.15,0,.05);tr.scale.setScalar(1.1);G.add(tr);tr.add(CY(.05,.06,.14,'#8A5A34',0,.07,0));[[.3,.3,.18],[.24,.28,.4],[.17,.24,.6]].forEach(([r,h,y])=>{const c=new THREE.Mesh(new THREE.ConeGeometry(r,h,20),M('#2E8B4A'));c.position.y=y;tr.add(c)});
    const st=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?.04:.09,a=Math.PI/2+i*Math.PI/5;i?st.lineTo(Math.cos(a)*r,Math.sin(a)*r):st.moveTo(Math.cos(a)*r,Math.sin(a)*r)}const sm2=new THREE.Mesh(new THREE.ExtrudeGeometry(st,{depth:.03,bevelEnabled:true,bevelSize:.01,bevelThickness:.01}),M('#FFD34B',{emissive:new THREE.Color('#FFC020'),emissiveIntensity:.6}));sm2.position.set(0,.8,0);tr.add(sm2);
    const OC=['#E0453A','#F2C14E','#4BA6FF','#FFFFFF'];for(let i=0;i<10;i++){const a=i*2.3,y=.15+i*.055,r=.27-y*.32;tr.add(S(.03,M(OC[i%4],{emissive:new THREE.Color(OC[i%4]),emissiveIntensity:.3}),Math.cos(a)*r,y+.05,Math.sin(a)*r))}}
   // 冬青葉
   [[-.45,.95,.35],[.45,.95,.35]].forEach(([x,y,z])=>{[-1,1].forEach(sx=>{const lf=S(.07,M('#1E7A3C'),x+sx*.06,y,z,1.6,.4,.8);lf.rotation.z=sx*.4;G.add(lf)});[[0,.03],[.04,.0],[-.04,.0]].forEach(([dx,dy])=>G.add(S(.03,M('#D7262E'),x+dx,y+dy+.02,z+.04)))});
   // 帽頂小星
  }
}
if(Q.get('g')){const GC=new THREE.Color(Q.get('gc')||'#FFD27A');const GS=+(Q.get('gs')||1);const rgb=`${Math.round(GC.r*255)},${Math.round(GC.g*255)},${Math.round(GC.b*255)}`;const gt=tex(256,256,(g,w,h)=>{const gr=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);gr.addColorStop(0,`rgba(${rgb},${.95*GS})`);gr.addColorStop(.45,`rgba(${rgb},${.45*GS})`);gr.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const sp=new THREE.Mesh(new THREE.PlaneGeometry(3.4,3.8),new THREE.MeshBasicMaterial({map:gt,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));sp.position.set(0,1.55,-.9);G.add(sp);
 const gd=new THREE.Mesh(new THREE.CircleGeometry(1.3,64),new THREE.MeshBasicMaterial({map:gt,transparent:true,depthWrite:false}));gd.rotation.x=-Math.PI/2;gd.position.y=.01;G.add(gd);
 const PT=Q.get('pt')||'spark';const pc=GC.clone().lerp(new THREE.Color('#fff'),.35);const pm=new THREE.MeshBasicMaterial({color:pc,side:2});
 const mkShape=()=>{const sh=new THREE.Shape();
  if(PT==='spark'){for(let i=0;i<8;i++){const r=i%2?.03:.11,a=Math.PI/2+i*Math.PI/4;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}}
  else if(PT==='star'){for(let i=0;i<10;i++){const r=i%2?.04:.1,a=Math.PI/2+i*Math.PI/5;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}}
  else if(PT==='heart'){sh.moveTo(0,-.08);sh.bezierCurveTo(-.12,0,-.1,.1,0,.05);sh.bezierCurveTo(.1,.1,.12,0,0,-.08)}
  else if(PT==='drop'){sh.moveTo(0,.1);sh.quadraticCurveTo(.08,-.02,0,-.07);sh.quadraticCurveTo(-.08,-.02,0,.1)}
  else if(PT==='coin'){sh.absarc(0,0,.08,0,Math.PI*2,false);const h=new THREE.Path();h.moveTo(-.025,-.025);h.lineTo(.025,-.025);h.lineTo(.025,.025);h.lineTo(-.025,.025);h.lineTo(-.025,-.025);sh.holes.push(h)}
  else if(PT==='flower'){for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,r=.05+.035*Math.abs(Math.cos(a*2));i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}}
  return sh};
 const BX=(w,h,d,rad,c)=>new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='string'?M(c):c);const snow=()=>{const g=new THREE.Group();for(let i=0;i<3;i++){const b=BX(.2,.022,.01,.005,pm);b.rotation.z=i*Math.PI/3;g.add(b);[-1,1].forEach(sd=>{const t=BX(.06,.016,.01,.004,pm);t.position.set(sd*.06*Math.cos(i*Math.PI/3),sd*.06*Math.sin(i*Math.PI/3),0);t.rotation.z=i*Math.PI/3+Math.PI/3;g.add(t)})}return g};
 if(PT==='coin'){const cg=new THREE.ExtrudeGeometry(mkShape(),{depth:.03,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2});const cm=M('#FFC93C',{metalness:.6,roughness:.25,emissive:new THREE.Color('#E0A000'),emissiveIntensity:.35});
  for(let i=0;i<18;i++){const side=i%2?1:-1;const x=side*(1.42+((i*37)%7)/7*.4),y=.35+((i*53)%18)/18*2.7,z=-.1+((i*29)%5)/5*.4;const o=new THREE.Mesh(cg,cm);o.position.set(x,y,z);o.rotation.set(((i*17)%10)/10*1.2-.6,((i*31)%10)/10*1.4-.7,((i*13)%10)/10);o.scale.setScalar(1.7);G.add(o)}}
 else if(PT!=='none'){const geo=PT==='snow'?null:new THREE.ExtrudeGeometry(mkShape(),{depth:.015,bevelEnabled:false});
  const pos=[[-1.05,1.2],[1.05,1.35],[-.95,1.9],[.98,2.05],[-1.12,2.5],[1.1,2.6],[-.85,.85],[.88,.95]];
  pos.forEach(([x,y],i)=>{const o=geo?new THREE.Mesh(geo,pm):snow();o.position.set(x,y,.25);o.rotation.z=(i%3-1)*.3;o.scale.setScalar(1.25);G.add(o)})}}
if(Q.get('g')&&k==='b1'){const hr=new THREE.Mesh(new THREE.TorusGeometry(.74,.035,12,64),new THREE.MeshStandardMaterial({color:'#FFE08A',emissive:new THREE.Color('#FFC83A'),emissiveIntensity:1.2,metalness:.3,roughness:.3}));hr.position.y=1.62;G.add(hr);const hr2=hr.clone();hr2.scale.setScalar(.82);hr2.rotation.x=Math.PI/2;hr2.position.y=1.02;G.add(hr2);G.traverse(o=>{if(o.material&&o.material.emissive&&o.material.color&&o.material.color.getHexString()==='ffc93c'){o.material.emissiveIntensity=.9}})}
G.userData.look=look;return G;}
// 依材質合併（減少繪製次數）
export function mergeByMaterial(G){G.updateMatrixWorld(true);const buckets=new Map();const keep=[];
 const lb=new Map();G.traverse(o=>{if(o.isLine&&!o.isMesh&&!Array.isArray(o.material)&&o.material.type==='LineBasicMaterial'){/* v542 線條也依參數合併 */const m=o.material;const g0=o.geometry;const P=g0.attributes.position;const idx=g0.index?g0.index.array:null;const n=idx?idx.length:P.count;const seq=[];const at=i=>idx?idx[i]:i;if(o.isLineSegments){for(let i=0;i<n;i++)seq.push(at(i))}else{for(let i=0;i<n-1;i++)seq.push(at(i),at(i+1));if(o.isLineLoop&&n>2)seq.push(at(n-1),at(0))}const a=new Float32Array(seq.length*3);const v=new THREE.Vector3();seq.forEach((j,k)=>{v.fromBufferAttribute(P,j).applyMatrix4(o.matrixWorld);a[k*3]=v.x;a[k*3+1]=v.y;a[k*3+2]=v.z});const key=[m.color.getHexString(),m.transparent,m.opacity,m.depthWrite].join('|');if(!lb.has(key))lb.set(key,{m,list:[]});lb.get(key).list.push(a);o.userData.__lm=1;return}if((o.isLine||o.isPoints)&&!o.isMesh){keep.push(o);return}if(!o.isMesh||o.isInstancedMesh)return;const m=o.material;if(Array.isArray(m)||m.map&&m.transparent&&o.geometry.type==='PlaneGeometry'){keep.push(o);return}
  const g=o.geometry.clone();for(const n of Object.keys(g.attributes))if(!['position','normal','uv'].includes(n))g.deleteAttribute(n);if(!g.attributes.uv){const c=g.attributes.position.count;g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(c*2),2))}if(!g.attributes.normal)g.computeVertexNormals();g.applyMatrix4(o.matrixWorld);
  const key=(g.index?'i':'n')+'#'+(m.type==='MeshBasicMaterial'&&!m.map&&!m.alphaMap?'B|'+[m.color.getHexString(),m.transparent,m.opacity,m.side,m.depthWrite,m.toneMapped].join('|'):m.map||m.type!=='MeshStandardMaterial'?m.uuid:[m.color.getHexString(),m.metalness,m.roughness,m.emissive.getHexString(),m.emissiveIntensity,m.transparent,m.opacity,m.side].join('|'));if(!buckets.has(key))buckets.set(key,{m,list:[]});buckets.get(key).list.push(g)});
 const out=new THREE.Group();for(const {m,list} of buckets.values()){try{const mg=mergeGeometries(list,false);if(mg){const mesh=new THREE.Mesh(mg,m);out.add(mesh)}}catch(e){}list.forEach(g=>g.dispose())}
 for(const {m,list} of lb.values()){let L=0;list.forEach(a=>L+=a.length);const A=new Float32Array(L);let off=0;list.forEach(a=>{A.set(a,off);off+=a.length});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(A,3));out.add(new THREE.LineSegments(g,m))}
 for(const o of keep){const c=o.clone();o.getWorldPosition(c.position);o.getWorldQuaternion(c.quaternion);o.getWorldScale(c.scale);out.add(c)}
 G.traverse(o=>{if((o.isMesh||o.userData.__lm)&&!keep.includes(o))o.geometry.dispose()});out.userData.look=G.userData.look;return out}

/* v542 扭蛋機出口定稿（陳老闆 12-03 晚）：一般機＝扇貝門＋珍珠＋海星；本店＝蚌殼台；太陽 Logo。新零件沿用機器既有材質參數，合併後不多畫 */
export function slimUp(G,LUX){const SC=LUX?1.5:1.35;
const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.42,metalness:0},o));
const GOLD2=M('#F2CC6E',{metalness:.5,roughness:.22});
const PEARL=M('#FFF6EA',{roughness:.18,metalness:.15});
const scallop=(r)=>{const g=new THREE.BufferGeometry();const P=[],I=[],NA=24,NR=6;for(let i=0;i<=NR;i++)for(let j=0;j<=NA;j++){const rr=i/NR*r,a=.12+j/NA*(Math.PI-.24);const rib=Math.pow(Math.abs(Math.cos(a*7.5)),.6);P.push(Math.cos(a)*rr,Math.sin(a)*rr-r*.15,(.022*rib+.06*(1-Math.pow(i/NR,2)))*(i/NR+.3))}
 for(let i=0;i<NR;i++)for(let j=0;j<NA;j++){const a=i*(NA+1)+j,b=a+NA+1;I.push(a,b,a+1,b,b+1,a+1)}g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
 const hinge=new THREE.BoxGeometry(r*.5,r*.14,.05);hinge.translate(0,-r*.2,0.01);const h2=hinge.toNonIndexed();h2.deleteAttribute("uv");return mergeGeometries([g.toNonIndexed(),h2])};
const starG=(sz)=>{const sh=new THREE.Shape();for(let i=0;i<10;i++){const rr=i%2?sz*.42:sz,a=Math.PI/2+i*Math.PI/5;i?sh.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):sh.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}const g=new THREE.ExtrudeGeometry(sh,{depth:sz*.25,bevelEnabled:true,bevelSize:sz*.15,bevelThickness:sz*.12,bevelSegments:1});g.center();return g};
const coral=(h)=>{const gs=[];const br=(x,y,z,dx,dy,l,r,d)=>{const c=new THREE.CylinderGeometry(r*.7,r,l,6,1,true);c.translate(0,l/2,0);const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx,dy,0).normalize());c.applyQuaternion(q);c.translate(x,y,z);gs.push(c);const s=new THREE.SphereGeometry(r*.75,6,4);const e=new THREE.Vector3(dx,dy,0).normalize().multiplyScalar(l);s.translate(x+e.x,y+e.y,z);gs.push(s);if(d>0){br(x+e.x,y+e.y,z,dx-.5,1,l*.7,r*.75,d-1);br(x+e.x,y+e.y,z,dx+.5,1,l*.7,r*.75,d-1)}};br(0,0,0,0,1,h*.4,h*.07,2);return mergeGeometries(gs.map(x=>x.index?x.toNonIndexed():x))};

const P=LUX?{gold:['#FFCF4D',{metalness:.55,roughness:.22,emissive:new THREE.Color('#B07800'),emissiveIntensity:.12}],pearl:['#FFFDF6',{metalness:.1,roughness:.08,emissive:new THREE.Color('#FFF4E0'),emissiveIntensity:.15}],shell:['#F7B79A',{metalness:.45,roughness:.22,emissive:new THREE.Color('#A0583A'),emissiveIntensity:.08}],star:['#FFCF4D',{metalness:.55,roughness:.22,emissive:new THREE.Color('#B07800'),emissiveIntensity:.12}],cream:['#FFF8EA',{}]}
 :{gold:['#E6B94F',{metalness:.55,roughness:.28}],pearl:['#FFF4DE',{}],shell:['#F7C6B4',{metalness:.35,roughness:.25}],star:['#E8743B',{}],cream:['#FFF8EA',{}]};
const mat=k=>M(P[k][0],P[k][1]);
let op=null;const rm=[];G.updateMatrixWorld(true);G.traverse(o=>{if(o.isMesh&&o.material.color&&o.material.color.getHexString()==='3a2e2a'){op=o.parent.position.clone();rm.push(o.parent)}});rm.forEach(g=>g.parent.remove(g));
const IX=g=>g.index?g:mergeVertices(g,1e-5);const add=(geo,k)=>{const me=new THREE.Mesh(IX(geo),mat(k));G.add(me);return me};
const L=new THREE.Group();// 機器本地座標
const pearl=(x,y,z,r)=>{const g=new THREE.SphereGeometry(r,8,6);g.translate(x,y,z);return g};
let doorPiv;
if(!LUX){const s=1/SC;const OY=.36,OZ=.63+.09;// 本地
 const w=.3*s,h=.2*s,w2=.23*s,h2=.15*s;
 const sh=new THREE.Shape();sh.moveTo(-w,-h);sh.lineTo(w,-h);sh.lineTo(w,0);sh.absarc(0,0,w,0,Math.PI,false);sh.lineTo(-w,-h);const hole=new THREE.Path();hole.moveTo(-w2,-h2);hole.lineTo(w2,-h2);hole.lineTo(w2,0);hole.absarc(0,0,w2,0,Math.PI,false);hole.lineTo(-w2,-h2);sh.holes.push(hole);
 const fr=new THREE.ExtrudeGeometry(sh,{depth:.045,bevelEnabled:true,bevelSize:.01,bevelThickness:.01,bevelSegments:1,curveSegments:10});fr.translate(0,OY-.015,OZ);add(fr,'gold');
 const ish=new THREE.Shape();ish.moveTo(-w2,-h2);ish.lineTo(w2,-h2);ish.lineTo(w2,0);ish.absarc(0,0,w2,0,Math.PI,false);ish.lineTo(-w2,-h2);const ig=new THREE.ShapeGeometry(ish,10);ig.translate(0,OY-.015,OZ+.008);add(ig,'cream');
 const pp=[];for(let i=0;i<=10;i++){const a=i/10*Math.PI;pp.push(pearl(Math.cos(a)*.27*s,OY-.015+Math.sin(a)*.27*s,OZ+.065,.021))}for(const sx of[-1,1])for(let i=1;i<4;i++)pp.push(pearl(sx*.27*s,OY-.015-i*.041,OZ+.065,.021));
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2;pp.push(pearl(-.2+Math.cos(a)*.18,.66+Math.sin(a)*.18,.665,.018))}
 for(let i=0;i<10;i++){const tt=i/9;const a=Math.PI/2-1.05+tt*.62;const y=(1.22-tt*.55)/SC;const r=(.5+.22*Math.pow(1-(y),1.6))+.022;pp.push(pearl(Math.cos(a)*r,y,Math.sin(a)*r,.037))}
 add(mergeGeometries(pp),'pearl');
 const st=starG(.13*s);st.rotateZ(.3);st.translate(.4*s,OY-.015-.015,OZ+.045);add(st,'star');
 doorPiv=new THREE.Group();doorPiv.position.set(0,OY-.015+.27*s,OZ+.075);const door=new THREE.Mesh(scallop(.3*s),mat('shell'));door.material.side=THREE.DoubleSide;door.rotation.z=Math.PI;door.position.y=-.05*s;doorPiv.add(door);doorPiv.rotation.x=0}
else{const D=new THREE.Group();D.position.set(0,(.68)/SC,1.22/SC);D.rotation.x=.15;D.scale.setScalar(.9/SC);G.add(D);
 G.traverse(o=>{if(o.isMesh&&Math.abs(o.position.z-1.02)<.001&&Math.abs(o.position.y-.36)<.001){o.position.set(0,.11,1.0);o.rotation.x=0;o.scale.setScalar(.82)}});
 const lower=new THREE.Mesh(IX(scallop(.42)),mat('shell'));lower.rotation.x=-Math.PI/2;lower.rotation.z=Math.PI;D.add(lower);
 const pp=[];for(let i=0;i<=12;i++){const a=.15+i/12*(Math.PI-.3);pp.push(pearl(Math.cos(a)*.44,.03,Math.sin(a)*.44-.06,.026))}const pm=new THREE.Mesh(mergeGeometries(pp),mat('pearl'));D.add(pm);
 const st=starG(.13);st.rotateZ(.3);const sm=new THREE.Mesh(IX(st),mat('star'));sm.position.set(.38,.22,-.02);D.add(sm);
 doorPiv=new THREE.Group();doorPiv.position.set(0,.02,-.06);D.add(doorPiv);const upper=new THREE.Mesh(scallop(.42),mat('shell'));upper.material.side=THREE.DoubleSide;upper.position.y=.07;doorPiv.add(upper);doorPiv.rotation.x=-.45;D.remove(doorPiv)}
// 太陽 Logo：奶油圓盤＋金框併進原本材質；Logo 跟機身圓牌 Logo 合成同一個
let plateLogo=null;G.traverse(o=>{if(!plateLogo&&o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.material.map&&o.material.transparent&&o.parent&&o.parent.children.length===3)plateLogo=o});
const sunC=[];G.traverse(o=>{if(o.isMesh&&o.material.color&&o.material.color.getHexString()==='ffc93c'&&o.geometry.parameters&&o.geometry.parameters.radius>.15)sunC.push(o)});
G.updateMatrixWorld(true);
if(plateLogo&&sunC.length){const sb=sunC[0];const r=sb.geometry.parameters.radius;
 const disc=new THREE.Mesh(new THREE.CircleGeometry(r*.82,32),mat('cream'));disc.position.set(0,0,r*.98);sb.add(disc);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(r*.84,r*.07,8,32),mat('gold'));ring.position.z=r*.98;sb.add(ring);G.updateMatrixWorld(true);
 const lgA=plateLogo.geometry.clone().applyMatrix4(plateLogo.matrixWorld);const c=new THREE.CircleGeometry(r*.8,32);const tmp=new THREE.Object3D();tmp.position.set(0,0,r*.99+.004);sb.add(tmp);G.updateMatrixWorld(true);c.applyMatrix4(tmp.matrixWorld);
 const both=mergeGeometries([lgA.toNonIndexed(),c.toNonIndexed()]);const lm=new THREE.Mesh(both,plateLogo.material);plateLogo.parent.remove(plateLogo);G.add(lm)}

 const m1=mergeByMaterial(G);const root=new THREE.Group();root.scale.setScalar(SC);root.add(m1);
 if(LUX){const D2=new THREE.Group();D2.position.set(0,.68/SC,1.22/SC);D2.rotation.x=.15;D2.scale.setScalar(.9/SC);root.add(D2);D2.add(doorPiv)}else if(doorPiv)root.add(doorPiv);
 if(doorPiv)doorPiv.userData.rest=doorPiv.rotation.x;root.userData.door=doorPiv;root.userData.lux=LUX;return root}
