// v542 飛艇新外型（德威陽號：寶藍船身、香檳金、粗金帶鑲寶石、羽毛筆尾翼、電視「獨家｜林律師上電視了！」）
// 德威陽｜有法度 v499 天空：德威陽小飛艇（常駐）、白天隨機驚喜（熱氣球、飛機拉布條、彩虹、風箏、紙飛機）、夜晚流星
// 同一時間最多一樣驚喜；夏天熱氣球與風箏出現機率較高。
export function setupSky(T, c, api){
 const scene=c.scene;const root=new T.Group();root.name='wySky';scene.add(root);/* v546 陳老闆：飛艇不能撞進建築。量一次島上高的建築（屋頂高度），飛艇經過時一定在屋頂上方；只存幾十組數字，不佔記憶體、不多畫 */let RB=null,RBb=0;const wyRoofBuild=()=>{if(RBb)return;RBb=1;setTimeout(()=>{try{const L=[],bb=new T.Box3();scene.updateMatrixWorld();scene.traverse(o=>{if(!o.isMesh||!o.geometry)return;for(let q=o;q;q=q.parent){if(q===root)return;const u=q.userData||{};if(u.chibi||u.wyActor)return}bb.setFromObject(o);if(bb.isEmpty()||bb.max.y<10||bb.max.y>140)return;if(bb.max.x-bb.min.x>70||bb.max.z-bb.min.z>70)return;L.push([bb.min.x,bb.max.x,bb.min.z,bb.max.z,bb.max.y])});RB=L}catch(e){RBb=0}},0)};const wyRoofAt=(x,z,r)=>{if(!RB){if(window.wyWorldReady)wyRoofBuild();return 0}let h=0;for(const b of RB)if(b[4]>h&&x>b[0]-r&&x<b[1]+r&&z>b[2]-r&&z<b[3]+r)h=b[4];return h};window.wyRoofAt=wyRoofAt;/* v546 陳老闆：天上會飛的東西（海鷗、熱氣球、飛機、風箏、紙飛機）也不能穿過建築或飛艇：碰到就慢慢往上或往下讓開 */const _aw=new T.Vector3(),_bw=new T.Vector3();let _bwT=-1;window.wyAvoid=(o,y,dt,r=9,clr=5)=>{try{const U=o.userData;_aw.set(o.position.x,y,o.position.z);if(o.parent)o.parent.localToWorld(_aw);const oy=_aw.y;let tg=Math.max(oy,wyRoofAt(_aw.x,_aw.z,r)+clr);if(o!==blimp&&blimp&&blimp.parent){const n=performance.now();if(n-_bwT>30){blimp.getWorldPosition(_bw);_bwT=n}if(Math.hypot(_aw.x-_bw.x,_aw.z-_bw.z)<17&&Math.abs(tg-_bw.y)<11){const dn=_bw.y-11,rf=wyRoofAt(_aw.x,_aw.z,r)+clr;tg=(tg<_bw.y&&dn>=rf)?dn:_bw.y+11}}const want=tg-oy;U.wyDy=U.wyDy==null?want:U.wyDy+(want-U.wyDy)*Math.min(1,(dt||.016)*2.5);return y+U.wyDy}catch(e){return y}};
 const MC=new Map();const M=(col,o)=>{const k=col+(o?JSON.stringify(o):'');if(!MC.has(k))MC.set(k,new T.MeshStandardMaterial({color:col,roughness:.5,...(o||{})}));return MC.get(k)};
 const sph=(r,m,sx=1,sy=1,sz=1,s=24)=>{const o=new T.Mesh(new T.SphereGeometry(r,s,Math.max(8,s*.7|0)),typeof m==='string'?M(m):m);o.scale.set(sx,sy,sz);return o};
 const cyl=(a,b,h,m,s=16)=>new T.Mesh(new T.CylinderGeometry(a,b,h,s),typeof m==='string'?M(m):m);
 const ctex=(w,h,fn)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;fn(cv.getContext('2d'),w,h);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;return t};
 const GOLD=M('#F2C14E',{metalness:.4,roughness:.3});const OX=0,OZ=-50;
 const summer=window.wySeason==='summer';
 /* v500：一律用事務所正式 Logo（金色麥穗徽章），不再用自畫的 WY */
 const LOGO=new T.TextureLoader().load('./office-logo-1280.png');LOGO.colorSpace=T.SRGBColorSpace;LOGO.anisotropy=4;
 const logoDisc=(r,bg)=>{const g=new T.Group();const b=new T.Mesh(new T.CircleGeometry(r,40),M(bg||'#1F3460'));g.add(b);const l=new T.Mesh(new T.PlaneGeometry(r*2.15,r*2.15),new T.MeshStandardMaterial({map:LOGO,transparent:true,alphaTest:.25,roughness:.45,metalness:.2}));l.position.z=.02;g.add(l);const rim=new T.Mesh(new T.TorusGeometry(r,.06*r,8,40),GOLD);g.add(rim);return g};
 const ban2=(geo,mat)=>{const g=new T.Group();const a=new T.Mesh(geo,mat);const b=new T.Mesh(geo,mat);b.rotation.y=Math.PI;b.position.z=-.02;g.add(a,b);return g};
 // ---------- 常駐：德威陽小飛艇 ----------
 const banner=ctex(1024,128,(x,w,h)=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h);x.strokeStyle='#F2C14E';x.lineWidth=10;x.strokeRect(5,5,w-10,h-10);x.fillStyle='#1F3460';x.font='bold 64px WYRound,"Noto Sans TC","PingFang TC",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('有法度 YES, WE DO!',w/2,h/2+4)});
 const banner2=ctex(1024,128,(x,w,h)=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h);x.strokeStyle='#F2C14E';x.lineWidth=10;x.strokeRect(5,5,w-10,h-10);x.fillStyle='#C8342B';x.font='900 66px WYRound,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('林律師上電視啦！',w/2,h/2+4)});
 const blimp=new T.Group();root.add(blimp);{/* v538 德威陽號：亮寶藍船身＋珍珠白上分片＋兩條粗金帶；機頭金色麥穗徽章；羽毛筆尾翼；少碎細節，手機看得清楚 */
  const BODY=new T.MeshPhysicalMaterial({color:'#2346B0',roughness:.22,metalness:.1,clearcoat:1,clearcoatRoughness:.06,sheen:.4,sheenColor:new T.Color('#9FC0FF')});
  const PRL=new T.MeshPhysicalMaterial({color:'#EBCB82',metalness:.75,roughness:.28,clearcoat:1,clearcoatRoughness:.15});
  const GOLDF=new T.MeshStandardMaterial({color:'#F2C14E',metalness:.8,roughness:.22,emissive:'#5a3c08',emissiveIntensity:.35});
  const body=sph(3,BODY,1,1,1.9,40);blimp.add(body);
  {const top=new T.Mesh(new T.SphereGeometry(3.03,40,20,0,Math.PI*2,0,Math.PI*.30),PRL);top.scale.set(1,1,1.9);blimp.add(top)}
  const rz=z=>3*Math.sqrt(Math.max(0,1-(z/5.7)**2));
  for(const z of[-2.6,2.6]){const ring=new T.Mesh(new T.TorusGeometry(rz(z)+.04,.2,12,72),GOLDF);ring.position.z=z;blimp.add(ring);const R=rz(z)+.26;for(let k=0;k<10;k++){const a=k/10*Math.PI*2+.31;const gm=new T.Mesh(new T.OctahedronGeometry(.2),new T.MeshPhysicalMaterial({color:k%2?'#D9263A':'#1E7BFF',roughness:.04,metalness:.1,clearcoat:1,emissive:k%2?'#4a0010':'#06205a',emissiveIntensity:.6}));gm.position.set(Math.cos(a)*R,Math.sin(a)*R,z);gm.lookAt(0,0,z);blimp.add(gm)}}
  {const md=new T.Group();md.position.z=5.62;blimp.add(md);const disc=logoDisc(.95,'#1B2F6B');md.add(disc);const rim=new T.Mesh(new T.TorusGeometry(1.0,.13,12,48),GOLDF);md.add(rim);
   const leafG=new T.SphereGeometry(.16,10,8);for(const s of[-1,1])for(let k=0;k<7;k++){const a=Math.PI*(.62+k*.1);const lf=new T.Mesh(leafG,GOLDF);lf.scale.set(.55,1.25,.35);lf.position.set(s*Math.cos(a)*1.28*-1,-Math.sin(a)*1.28+.35,0.02);lf.rotation.z=s*(a-Math.PI/2)*-1;md.add(lf)}}
  const tailc=sph(.45,GOLDF,1,1,.8,18);tailc.position.z=-5.5;blimp.add(tailc);
  {/* 金色光點環繞，豪華感 */const n=60,p=new Float32Array(n*3);for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,r=3.6+Math.random()*1.2,z=(Math.random()-.5)*11;p[i*3]=Math.cos(a)*r;p[i*3+1]=Math.sin(a)*r;p[i*3+2]=z}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));
   const st=ctex(64,64,(x,w,h)=>{const gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,240,190,1)');gr.addColorStop(.25,'rgba(255,200,80,.95)');gr.addColorStop(1,'rgba(230,160,30,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,246,210,1)';x.beginPath();x.moveTo(32,0);x.lineTo(36,28);x.lineTo(64,32);x.lineTo(36,36);x.lineTo(32,64);x.lineTo(28,36);x.lineTo(0,32);x.lineTo(28,28);x.closePath();x.fill()});
   const sp=new T.Points(g,new T.PointsMaterial({map:st,size:.7,transparent:true,depthWrite:false,alphaTest:.05,color:'#F2B93A'}));blimp.add(sp);blimp.userData.spk=sp}
  for(const e of[-1,1]){const l=logoDisc(1.45);l.position.set(e*2.99,.15,1.1);l.rotation.y=e*Math.PI/2;blimp.add(l)}
  {/* 羽毛筆尾翼：四片白羽毛＋金色羽軸 */const FE=new T.MeshStandardMaterial({color:'#F2C14E',metalness:.85,roughness:.25,emissive:'#5a3c08',emissiveIntensity:.3,side:T.DoubleSide});const SH=new T.MeshPhysicalMaterial({color:'#1B2F6B',roughness:.3,clearcoat:1});
   const fs=new T.Shape();fs.moveTo(0,0);fs.bezierCurveTo(.55,.25,1.0,1.1,.75,2.6);fs.bezierCurveTo(.55,2.9,.2,3.0,0,3.1);fs.bezierCurveTo(-.25,2.6,-.4,1.2,0,0);
   const fg=new T.ExtrudeGeometry(fs,{depth:.05,bevelEnabled:false,curveSegments:16});fg.translate(0,0,-.025);
   for(let k=0;k<4;k++){const g=new T.Group();g.position.z=-4.9;g.rotation.z=k*Math.PI/2+Math.PI/4;blimp.add(g);const f=new T.Mesh(fg,FE);f.rotation.x=-1.05;f.position.y=1.15;g.add(f);
    const sh=new T.Mesh(new T.CylinderGeometry(.04,.025,3.0,8),SH);sh.position.set(0,1.15,0);sh.rotation.x=-1.05;sh.translateY(1.5);g.add(sh)}}
  /* v535 吊籃改金框電視（媒體報導） */
 {const tvT=ctex(640,400,(x,w,h)=>{x.fillStyle='#10182e';x.fillRect(0,0,w,h);const im=new Image();im.onload=()=>{x.drawImage(im,0,0,w,h);x.fillStyle='#1F3460';x.fillRect(0,h-64,w,64);x.fillStyle='#F7DFA0';x.font='800 38px WYRound,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('媒體報導｜林律師上電視',w/2,h-31);tvT.needsUpdate=true};im.src='./news-ftv-thumb.jpg?v=542'});
  const tv=new T.Group();tv.position.set(0,-6.7,0);tv.scale.setScalar(2.3);blimp.add(tv);
  const fr=new T.Mesh(new T.BoxGeometry(.5,1.9,2.9),GOLD);tv.add(fr);
  const body=new T.Mesh(new T.BoxGeometry(.42,1.62,2.62),M('#1F3460'));tv.add(body);
  for(const e of[-1,1]){const sc=new T.Mesh(new T.PlaneGeometry(2.5,1.5),new T.MeshBasicMaterial({map:tvT,toneMapped:false}));sc.position.x=e*.27;sc.rotation.y=e*Math.PI/2;tv.add(sc)}
  for(const z of[-.9,.9]){const r=cyl(.035,.035,1.9,'#C9A04F',6);r.position.set(0,2.0,z);tv.add(r)}
  {/* v538 電視上方紅色標題條：獨家｜林律師上電視了！ */const ht=ctex(1024,192,(x,w,h)=>{x.fillStyle='#C8102E';x.fillRect(0,0,w,h);x.fillStyle='#F2C14E';x.fillRect(0,0,w,10);x.fillRect(0,h-10,w,10);
    x.fillStyle='#FFFFFF';x.fillRect(26,34,190,124);x.fillStyle='#C8102E';x.font='900 78px WYRound,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('獨家',121,100);
    x.fillStyle='#FFFFFF';x.font='900 96px WYRound,sans-serif';x.textAlign='left';x.fillText('林律師上電視了！',250,102)});
   const hb=new T.Mesh(new T.BoxGeometry(.3,.62,3.0),new T.MeshStandardMaterial({color:'#F2C14E',metalness:.8,roughness:.25}));hb.position.y=1.32;tv.add(hb);
   for(const e of[-1,1]){const p=new T.Mesh(new T.PlaneGeometry(2.86,.54),new T.MeshBasicMaterial({map:ht,toneMapped:false}));p.position.set(e*.16,1.32,0);p.rotation.y=e*Math.PI/2;tv.add(p)}}
  {/* 電視頂：小皇冠＋「德威陽號」名牌 */const cm=new T.MeshStandardMaterial({color:'#F2C14E',metalness:.8,roughness:.22,emissive:'#5a3c08',emissiveIntensity:.3});const cr=new T.Group();cr.position.set(0,-1.15,0);cr.scale.setScalar(.6);tv.add(cr);
   const base=new T.Mesh(new T.CylinderGeometry(.42,.46,.16,24),cm);cr.add(base);for(let k=0;k<5;k++){const a=k/5*Math.PI*2;const sp=new T.Mesh(new T.ConeGeometry(.08,.3,8),cm);sp.position.set(Math.cos(a)*.38,.2,Math.sin(a)*.38);cr.add(sp);const pb=sph(.05,cm,1,1,1,8);pb.position.set(Math.cos(a)*.38,.37,Math.sin(a)*.38);cr.add(pb)}
   const rg=sph(.09,new T.MeshPhysicalMaterial({color:'#D9263A',roughness:.05,clearcoat:1}),1,1,1,12);rg.position.y=.12;rg.position.x=.44;cr.add(rg);
   const nt=ctex(512,128,(x,w,h)=>{x.fillStyle='#1B2F6B';x.fillRect(0,0,w,h);x.strokeStyle='#F2C14E';x.lineWidth=10;x.strokeRect(5,5,w-10,h-10);x.fillStyle='#F7DFA0';x.font='900 72px WYRound,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('德威陽號',w/2,h/2+4)});
   cr.visible=false;for(const zz of[-.95,.95]){const c2=cr.clone();c2.visible=true;c2.position.set(0,-1.12,zz);c2.scale.setScalar(.5);tv.add(c2)}
   for(const e of[-1,1]){const pl=new T.Mesh(new T.PlaneGeometry(1.5,.38),new T.MeshStandardMaterial({map:nt,roughness:.5}));pl.position.set(e*.27,-1.15,0);pl.rotation.y=e*Math.PI/2;tv.add(pl)}}
 }
 /* v537 飛艇後方兩條燕尾緞帶（金邊、有字）：寶藍「有法度」、金色「YES, WE DO!」；正反兩面字都是正的 */
 {const rs=[];const ribTex=(bg,edge,txt,col,mirror)=>ctex(1024,96,(x,w,h)=>{x.clearRect(0,0,w,h);x.beginPath();x.moveTo(0,0);x.lineTo(w,0);x.lineTo(w,h);x.lineTo(0,h);x.lineTo(70,h/2);x.closePath();x.fillStyle=bg;x.fill();x.save();x.clip();x.fillStyle=edge;x.fillRect(0,0,w,9);x.fillRect(0,h-9,w,9);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(0,12,w,4);x.restore();
   x.save();if(mirror){x.translate(w,0);x.scale(-1,1)}x.fillStyle=col;x.font='900 54px WYRound,sans-serif';x.textAlign='center';x.textBaseline='middle';const xs=mirror?[w-560,w-180]:[560,180];for(const cx of xs){}x.fillText(txt+'   ✦   '+txt,mirror?w*.5-30:w*.5+30,h/2+3);x.restore()});
  for(const [x,bg,edge,txt,col] of [[-.95,'#2448A8','#F2C14E','有法度','#F7DFA0'],[.95,'#F2C14E','#FFF4D0','YES, WE DO!','#1B2F6B']]){const geo=new T.PlaneGeometry(11,.95,48,1);geo.translate(-5.5,0,0);
   const fm=new T.Mesh(geo,new T.MeshStandardMaterial({map:ribTex(bg,edge,txt,col,false),transparent:true,alphaTest:.4,roughness:.4,metalness:.2,side:T.FrontSide}));
   const bm=new T.Mesh(geo,new T.MeshStandardMaterial({map:ribTex(bg,edge,txt,col,true),transparent:true,alphaTest:.4,roughness:.4,metalness:.2,side:T.BackSide}));
   for(const m of[fm,bm]){m.rotation.y=-Math.PI/2;m.position.set(x,1.25,-5.9);blimp.add(m)}rs.push({m:fm,base:geo.attributes.position.array.slice(),ph:x})}blimp.userData.ribs=rs}
 /* v535 驚嘆號提醒 */
 {const ex=new T.Group();ex.position.set(0,4.6,0);blimp.add(ex);const exM=M('#F2C14E',{metalness:.3,roughness:.35,emissive:'#7a5a10',emissiveIntensity:.25});
  const bar=new T.Mesh(new T.CapsuleGeometry(.32,1.3,6,12),exM);bar.position.y=.9;ex.add(bar);const dot=sph(.36,exM);dot.position.y=-.45;ex.add(dot);blimp.userData.ex=ex}
const prop=new T.Group();prop.position.set(0,0,-6.1);blimp.add(prop);for(let k=0;k<3;k++){const b=new T.Mesh(new T.BoxGeometry(.18,1.6,.06),M('#333333'));b.rotation.z=k*Math.PI/1.5;prop.add(b)}blimp.userData.prop=prop;
  const bnG=new T.PlaneGeometry(14,1.75,16,1);const bnMat=new T.MeshStandardMaterial({map:banner,roughness:.6});blimp.userData.bnMat=bnMat;const bn=ban2(bnG,bnMat);bn.position.set(0,-4.6,-12);bn.rotation.y=Math.PI/2;bn.visible=false;/* v538 拿掉白布條 */blimp.add(bn);blimp.userData.bn={geometry:bnG};const rope=cyl(.03,.03,6,'#888888',4);rope.rotation.x=Math.PI/2.4;rope.position.set(0,-4.1,-7.5);rope.visible=false;blimp.add(rope)}
 blimp.scale.setScalar(2.2);const bnPos=blimp.userData.bn.geometry.attributes.position,bnBase=bnPos.array.slice();
 // ---------- 隨機驚喜 ----------
 const balloonTex=c2=>ctex(64,128,(x,w,h)=>{const cols=c2;for(let k=0;k<8;k++){x.fillStyle=cols[k%cols.length];x.fillRect(k*w/8,0,w/8+1,h)}});
 function mkBalloon(cols,logo){const g=new T.Group();const env=new T.Mesh(new T.SphereGeometry(3,24,18),new T.MeshStandardMaterial({map:balloonTex(cols),roughness:.5}));env.scale.y=1.15;env.position.y=4;g.add(env);if(logo){const l=logoDisc(1.25,'#1F3460');l.position.set(0,4,3.03);g.add(l)}
  const bask=new T.Mesh(new T.BoxGeometry(1.1,.8,1.1),M('#B07A4A'));bask.position.y=-.4;g.add(bask);for(const [x,z] of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]]){const r=cyl(.02,.02,1.8,'#7A5A3A',4);r.position.set(x,.6,z);g.add(r)}return g}
 function mkPlane(){const g=new T.Group();const body=sph(.9,'#FFFFFF',1,.8,2.6);g.add(body);const wing=new T.Mesh(new T.BoxGeometry(7,.18,1.2),M('#E23B2E'));wing.position.set(0,0,.3);g.add(wing);const tail=new T.Mesh(new T.BoxGeometry(2.4,.14,.7),M('#E23B2E'));tail.position.set(0,.2,-2.1);g.add(tail);const fin=new T.Mesh(new T.BoxGeometry(.14,1,.8),M('#1F3460'));fin.position.set(0,.6,-2.1);g.add(fin);const prop=new T.Mesh(new T.BoxGeometry(1.6,.12,.05),M('#333'));prop.position.z=2.4;g.add(prop);g.userData.prop=prop;
  const bt=ctex(1024,128,(x,w,h)=>{x.fillStyle='#FFF6D8';x.fillRect(0,0,w,h);x.strokeStyle='#E23B2E';x.lineWidth=8;x.strokeRect(4,4,w-8,h-8);x.fillStyle='#1F3460';x.font='bold 66px WYRound,"Noto Sans TC",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('德威陽 有法度',w/2,h/2+4)});const bG=new T.PlaneGeometry(12,1.6,16,1);const bn=ban2(bG,new T.MeshStandardMaterial({map:bt}));bn.position.set(0,0,-9.5);bn.rotation.y=Math.PI/2;g.add(bn);g.userData.bn={geometry:bG};return g}
 function mkKite(col){const g=new T.Group();g.scale.setScalar(1.5);const sh=new T.Shape();sh.moveTo(0,1.6);sh.lineTo(1.1,0);sh.lineTo(0,-1.9);sh.lineTo(-1.1,0);sh.closePath();const k=new T.Mesh(new T.ShapeGeometry(sh),M(col,{side:T.DoubleSide}));g.add(k);const x2=new T.Mesh(new T.BoxGeometry(2.2,.06,.06),M('#7A5A3A'));g.add(x2);const tails=[];for(let i=0;i<6;i++){const b=new T.Mesh(new T.PlaneGeometry(.35,.25),M(['#F2C14E','#1F3460','#FFFFFF'][i%3],{side:T.DoubleSide}));b.position.y=-2.2-i*.55;g.add(b);tails.push(b)}g.userData.tails=tails;return g}
 function mkPaper(){const g=new T.Group();const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([0,0,2.4, -1.6,.1,-1.4, 0,-.3,-1.2, 0,0,2.4, 1.6,.1,-1.4, 0,-.3,-1.2],3));geo.computeVertexNormals();g.add(new T.Mesh(geo,M('#FFFFFF',{side:T.DoubleSide})));const st=new T.Mesh(new T.BoxGeometry(.08,.1,3.2),M('#3B7DD8'));st.position.set(0,-.1,.4);g.add(st);g.scale.setScalar(1.8);return g}
 function mkRainbow(){const g=new T.Group();const cols=['#FF6B6B','#FFA94D','#FFE066','#8CE99A','#74C0FC','#B197FC'];cols.forEach((cl,i)=>{const r=new T.Mesh(new T.TorusGeometry(70-i*2.2,1.1,8,64,Math.PI),new T.MeshBasicMaterial({color:cl,transparent:true,opacity:0,depthWrite:false,fog:false}));g.add(r)});g.position.set(OX,-8,OZ-90);return g}
 let ev=null,evCd=40;const kinds=()=>{const base=['balloon','plane','rainbow','kite','paper'];return summer?base.concat(['balloon','kite']):base};
 function startEvent(k0){const k=k0||kinds()[Math.floor(Math.random()*kinds().length)];const g=new T.Group();root.add(g);const e={k,g,t:0,dur:40,items:[]};
  if(k==='balloon'){const sets=[[['#FFB3C6','#FFFFFF'],0],[['#BDE7FF','#FFFFFF'],1],[['#FFE08A','#FFFFFF'],0]];sets.forEach(([cl,lg],i)=>{const b=mkBalloon(cl,!!lg);b.userData.o=[i*16-16,30+i*4,-30-i*12];g.add(b);e.items.push(b)});e.dur=50}
  else if(k==='plane'){const p=mkPlane();g.add(p);e.items.push(p);e.dur=26}
  else if(k==='rainbow'){const r=mkRainbow();g.add(r);e.items.push(r);e.dur=32}
  else if(k==='kite'){for(let i=0;i<3;i++){const kt=mkKite(['#E23B2E','#3B7DD8','#F2C14E'][i]);kt.userData.o=[-22+i*20,26+i*3,30];g.add(kt);e.items.push(kt)}e.dur=45}
  else if(k==='paper'){const p=mkPaper();g.add(p);e.items.push(p);e.dur=22}
  ev=e}
 function endEvent(){root.remove(ev.g);ev.g.traverse(o=>{if(o.geometry)o.geometry.dispose()});ev=null;evCd=(summer?40:60)+Math.random()*40}
 // ---------- 夜晚流星 ----------
 const meteorM=new T.MeshBasicMaterial({color:'#FFF6D8',transparent:true,opacity:0,fog:false,depthWrite:false,blending:T.AdditiveBlending});const meteor=new T.Mesh(new T.CylinderGeometry(.05,.5,26,6),meteorM);root.add(meteor);let mCd=12,mT=-1,mFrom=new T.Vector3(),mDir=new T.Vector3();
 let tt=0;
 window.__wySky={start:k=>{if(ev)endEvent();startEvent(k);ev.t=ev.dur*.45},meteor:()=>{mCd=0},blimp,cur:()=>ev,meteorMesh:meteor};
 return function tick(dt){tt+=dt;const ins=c.inside&&c.inside();root.visible=!ins;if(ins)return;const ph=api.phase();const t=tt;
  // 飛艇
  {const a=t*.035;const OP=blimp.userData.orbit||(blimp.userData.orbit=new T.Vector3());{const ox=OX+Math.cos(a)*62,oz=OZ+Math.sin(a)*48,a2=a+.22,rf=Math.max(wyRoofAt(ox,oz,10),wyRoofAt(OX+Math.cos(a2)*62,OZ+Math.sin(a2)*48,10));const U0=blimp.userData;const tg=Math.max(33,rf+9);U0.oy=U0.oy==null?tg:U0.oy+(tg-U0.oy)*Math.min(1,dt*.9);OP.set(ox,U0.oy+Math.sin(t*.4)*1.2,oz)}blimp.userData.orbitRy=-a;/* v542 飛艇表演時由 wy-blimp.js 接手 */if(!blimp.userData.hold){blimp.position.copy(OP);blimp.rotation.y=-a}{const U=blimp.userData;U.bnMat.map=(Math.floor(t/6)%2?banner:banner2);if(U.ribs)for(const r of U.ribs){const ps=r.m.geometry.attributes.position;for(let i=0;i<ps.count;i++){const xx=r.base[i*3],d=-xx;ps.setY(i,r.base[i*3+1]+Math.sin(t*3.2-d*.55+r.ph)*.32*d/5-d*.06);ps.setZ(i,Math.sin(t*2.1-d*.4+r.ph*2)*.25*d/5)}ps.needsUpdate=true}if(U.ex){U.ex.position.y=4.6+Math.sin(t*2.4)*.35;U.ex.rotation.y=t*1.2}}if(!blimp.userData.hold)blimp.rotation.z=Math.sin(t*.4)*.03;blimp.userData.prop.rotation.z+=dt*8;for(let i=0;i<bnPos.count;i++){const xx=bnBase[i*3];bnPos.setZ(i,Math.sin(t*3+xx*.6)*.25)}bnPos.needsUpdate=true}
  // 白天驚喜
  if(ph!=='night'){if(!ev){evCd-=dt;if(evCd<=0)startEvent()}}
  if(ev){ev.t+=dt;const u=ev.t/ev.dur;const k=ev.k;
   if(k==='balloon')ev.items.forEach((b,i)=>{const o=b.userData.o;b.position.set(o[0]-60+u*130,o[1]+Math.sin(t*.5+i)*1.5,o[2]+OZ*0)});
   else if(k==='plane'){const p=ev.items[0];const a=-1+u*2;p.position.set(a*120,36,OZ-10+Math.sin(u*3)*10);p.rotation.y=Math.PI/2;p.userData.prop.rotation.z+=dt*25;const bp=p.userData.bn.geometry.attributes.position;for(let i=0;i<bp.count;i++)bp.setZ(i,Math.sin(t*5+bp.getX(i)*.7)*.3);bp.needsUpdate=true}
   else if(k==='rainbow'){const r=ev.items[0];const op=Math.min(1,Math.min(ev.t/4,(ev.dur-ev.t)/4))*.55;r.children.forEach(m=>m.material.opacity=Math.max(0,op))}
   else if(k==='kite')ev.items.forEach((kt,i)=>{const o=kt.userData.o;kt.position.set(o[0]+Math.sin(t*.4+i)*4,o[1]+Math.sin(t*.9+i)*2,o[2]);kt.rotation.z=Math.sin(t*1.3+i)*.3;kt.userData.tails.forEach((b,j)=>{b.position.x=Math.sin(t*3-j*.6)*.35*j})});
   else if(k==='paper'){const p=ev.items[0];const a=u*Math.PI*2;p.position.set(Math.cos(a)*30,22+Math.sin(a*2)*3,3.5+Math.sin(a)*24);p.rotation.y=-a;p.rotation.z=Math.sin(a*2)*.3}
   if(k!=='rainbow')for(const it of ev.items){if(it&&it.position)it.position.y=window.wyAvoid(it,it.position.y,dt)}
   if(ev.t>=ev.dur)endEvent()}
  // 流星
  if(ph==='night'){if(mT<0){mCd-=dt;if(mCd<=0){mT=0;mCd=18+Math.random()*25;mFrom.set(-80+Math.random()*160,95+Math.random()*25,-220-Math.random()*60);mDir.set(.6+Math.random()*.4,-.45,.1).normalize()}}}
  if(mT>=0){mT+=dt;const p=mFrom.clone().addScaledVector(mDir,mT*90);meteor.position.copy(p);meteor.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),mDir.clone().negate());meteorM.opacity=Math.max(0,1-mT/1.1)*.9;if(mT>1.1){mT=-1;meteorM.opacity=0}}
 };
}
