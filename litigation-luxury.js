// v460 訴訟島內裝質感升級（2026-11-14）
// 原則：家具、位置、走道、顏色全部不變；只把材質改為石材紋、木紋烤漆、絨布、拋光金屬，並加柔和陰影。
// 左前方正義女神像改為新雕塑（justice.js），位置與高度對齊原雕像，互動區域維持 'usa'。
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {createJustice} from './justice.js?v=510';
export function applyLitigationLuxury(root,THREE,renderer,scene,interior){
 /* ---------- 頂級版：程式繪製材質（非圖片、非 AI） ---------- */
 const pmrem=new THREE.PMREMGenerator(renderer);
 const envRT=pmrem.fromScene(new RoomEnvironment(),.04);const envTex=envRT.texture;pmrem.dispose();
 /* 12-09 陳老闆：知識島期間把這張反射圖（4MB）先收起來，回島時現場重算一份、照原樣放回同一張圖裡（金色不會變暗） */
 try{litEnvReg({rt:envRT,THREE,renderer,lit:1,mk:()=>{const p=new THREE.PMREMGenerator(renderer);const re=new RoomEnvironment();const n=p.fromScene(re,.04);p.dispose();try{re.dispose&&re.dispose()}catch(e){}return n}})}catch(e){console.error('litEnv',e)}/* 12-11 v604 C：離館放掉、進館重算（見檔尾 litEnvReg） */
 function rnd(seed){let s=seed;return()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0,((s^s>>>14)>>>0)/4294967296))}
 function canvasTex(draw,size=1024,repeat=1){const c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'),size);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(repeat,repeat);t.anisotropy=8;return t}
 function marble(base,veins,seed,veinAlpha=.35){return canvasTex((g,S)=>{const r=rnd(seed);g.fillStyle=base;g.fillRect(0,0,S,S);
  for(let i=0;i<2600;i++){g.fillStyle=`rgba(255,255,255,${r()*.05})`;g.fillRect(r()*S,r()*S,2+r()*30,2+r()*30)}
  for(let k=0;k<14;k++){let x=r()*S,y=r()*S,a=r()*Math.PI*2;g.strokeStyle=veins[k%veins.length];g.globalAlpha=veinAlpha*(.35+r()*.65);g.lineWidth=.6+r()*2.6;g.beginPath();g.moveTo(x,y);
   for(let j=0;j<60;j++){a+=(r()-.5)*.5;x+=Math.cos(a)*16;y+=Math.sin(a)*16;g.lineTo(x,y)}g.stroke();
   g.globalAlpha=veinAlpha*.25;g.lineWidth=6+r()*10;g.stroke()}
  g.globalAlpha=1},512,2)}
 function wood(base,dark,seed){return canvasTex((g,S)=>{const r=rnd(seed);g.fillStyle=base;g.fillRect(0,0,S,S);
  for(let x=0;x<S;x+=2){const w=Math.sin(x*.045+r()*.4)*.5+.5;g.fillStyle=dark;g.globalAlpha=.08+w*.22*r();g.fillRect(x,0,1+r()*2,S)}
  for(let k=0;k<26;k++){g.globalAlpha=.12+r()*.18;g.strokeStyle=dark;g.lineWidth=1+r()*3;const x0=r()*S;g.beginPath();for(let y=0;y<=S;y+=16){g.lineTo(x0+Math.sin(y*.012+k)*14,y)}g.stroke()}
  g.globalAlpha=1},512,2)}
 function velvetTex(base,seed){return canvasTex((g,S)=>{const r=rnd(seed);g.fillStyle=base;g.fillRect(0,0,S,S);for(let i=0;i<9000;i++){g.fillStyle=`rgba(0,0,0,${r()*.08})`;g.fillRect(r()*S,r()*S,2,2)}},512)}
 
 /* 紋理全部為白底淺紋，與原本顏色相乘，所以顏色維持不變，只增加質感 */
 const T={
  marble:marble('#ffffff',['#e4e1dc','#ece4d6'],11,.4),
  /* v545 陳老闆 12-05：地板改用牆面同一張大理石紋（共用一份，約省 5MB；顏色不變） */floor:null,
  wood:wood('#ffffff','#ddd0c4',71),
  velvet:velvetTex('#ffffff',97)
 };T.floor=T.marble.clone();
 const cache=new Map();
 function upgrade(m,isFloor){
  const id=m.uuid+(isFloor?'f':'');if(cache.has(id))return cache.get(id);
  const c=m.color.clone(),hsl={};c.getHSL(hsl);const hx='#'+c.getHexString().toUpperCase();
  const VEL=['#F5B6AD','#EBA17C','#995B57'],WOOD=['#F29A64','#DA8247','#BC683F','#C58B68','#263B57'],STONE=['#F9E4C2','#F8DFC0','#F5D6A9','#EAC69B'],METAL=['#E8BA60','#D3AE68','#B78A48','#81603B','#D6AA65'];
  const kind=METAL.includes(hx)||m.metalness>.3?'metal':isFloor?'floor':VEL.includes(hx)?'velvet':STONE.includes(hx)?'stone':WOOD.includes(hx)?'wood':hsl.l>.72?'stone':'wood';
  const base={color:c,envMap:envTex};let n;
  if(kind==='metal'){ // 金色金屬：保持原色，改為拋光金屬並有真實反射
   n=new THREE.MeshPhysicalMaterial({...base,metalness:Math.max(m.metalness,.6),roughness:.42,envMapIntensity:.45});
  }else if(kind==='floor'){ // 地坪：原色大理石紋＋亮面
   n=new THREE.MeshPhysicalMaterial({...base,map:T.floor,roughness:.45,clearcoat:.25,clearcoatRoughness:.45,envMapIntensity:.15});
  }else if(kind==='stone'){ // 牆面與象牙色檯面：原色石材紋
   n=new THREE.MeshPhysicalMaterial({...base,map:T.marble,roughness:.6,clearcoat:.12,clearcoatRoughness:.5,envMapIntensity:.1});
  }else if(kind==='velvet'){ // 粉紅、蜜桃色椅面：原色絨布光澤
   n=new THREE.MeshPhysicalMaterial({...base,map:T.velvet,roughness:.85,sheen:.5,sheenRoughness:.6,sheenColor:c.clone().offsetHSL(0,0,.06),envMapIntensity:.08});
  }else{ // 橘色、焦糖色家具：原色木紋＋鋼琴烤漆
   n=new THREE.MeshPhysicalMaterial({...base,map:T.wood,roughness:.55,clearcoat:.3,clearcoatRoughness:.4,envMapIntensity:.12});
  }
  cache.set(id,n);return n;
 }
 const swaps=[];
 root.traverse(o=>{
  if(!o.isMesh||!o.material||Array.isArray(o.material)||!o.material.isMeshStandardMaterial)return; // 官方 Logo 等貼圖保持原樣
  o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox;
  const isFloor=(bb.max.x-bb.min.x)*o.scale.x>18&&(bb.max.z-bb.min.z)*o.scale.z>15&&(bb.max.y-bb.min.y)*o.scale.y<1;
  swaps.push([o,o.material,upgrade(o.material,isFloor)]);
 });
 /* 正義女神像：移除舊雕像，換成新雕塑 */
 let oldStatue=null,best=0;
 for(const o of root.children){if(!o.isGroup)continue;let n=0,usa=false;o.traverse(c=>{if(c.isMesh){n++;if(c.userData.litigationZone==='usa')usa=true}});if(usa&&n>best){best=n;oldStatue=o}}
 const newStatue=createJustice(THREE);
 if(oldStatue){
  newStatue.position.copy(oldStatue.position);newStatue.rotation.copy(oldStatue.rotation);newStatue.rotation.y+=Math.PI/2+.84;/* 12-14 陳老闆：鏡頭改成跟人物左右轉後，人物轉向左牆時要看到正義女神正面 → 改面向館內（右方） */
  const hb=new THREE.Box3().setFromObject(oldStatue),nb=new THREE.Box3().setFromObject(newStatue);
  const k=(hb.max.y-hb.min.y)/(nb.max.y-nb.min.y);if(isFinite(k)&&k>0)newStatue.scale.setScalar(k*1.05);
  const oldMeshes=new Set();oldStatue.traverse(c=>{if(c.isMesh)oldMeshes.add(c)});
  if(interior&&interior.targets){for(let i=interior.targets.length-1;i>=0;i--)if(oldMeshes.has(interior.targets[i]))interior.targets.splice(i,1)}
  root.remove(oldStatue);
 }else newStatue.position.set(-11,1.78,12.3);
 newStatue.traverse(c=>{if(c.isMesh){c.userData.litigationZone='usa';if(interior&&interior.targets)interior.targets.push(c)}});
 root.add(newStatue);
 /* 12-15 15:2x 陳老闆：正義女神的星星台、右前方趣味接待櫃檯有一半卡在前牆外 → 整組縮小、往館內移（前牆內面約 z=14.3） */
 try{root.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert();const bb=new THREE.Box3(),c=new THREE.Vector3();
  const grab=(test)=>{const L=[];root.traverse(o=>{if(!o.isMesh||o.userData.wyNoMove)return;bb.setFromObject(o).applyMatrix4(inv);if(bb.isEmpty())return;if(test(bb))L.push(o)});return L};
  const move=(L,pivot,s,dz)=>{if(!L.length)return;const G=new THREE.Group();G.position.copy(pivot);root.add(G);G.updateMatrixWorld(true);for(const m of L)G.attach(m);G.scale.setScalar(s);G.position.z+=dz;G.updateMatrixWorld(true);return G};
  const WALL=14.3;
  /* 星星台＋正義女神：範圍 x -16.5～-5.5、z 8～18.6 */
  const star=grab(b=>b.min.x>-16.6&&b.max.x<-5.4&&b.min.z>8&&b.max.z<18.7&&b.max.y<9);
  if(star.length){const U=new THREE.Box3();for(const m of star)U.union(bb.setFromObject(m).applyMatrix4(inv));U.getCenter(c);const s=.55,half=(U.max.z-U.min.z)/2*s;move(star,new THREE.Vector3(c.x,0,c.z),s,(WALL-2.4-half)-c.z)}/* 12-16 陳老闆：離門口太近 → 再往館內 2 米 */
  /* 趣味接待櫃檯：範圍 x 6～15、z 12～16 */
  const desk=grab(b=>b.min.x>6&&b.max.x<15.2&&b.min.z>12&&b.max.z<16&&b.max.y<5);
  if(desk.length){const U=new THREE.Box3();for(const m of desk)U.union(bb.setFromObject(m).applyMatrix4(inv));U.getCenter(c);const s=.75,half=(U.max.z-U.min.z)/2*s;window.__wyLitRec=move(desk,new THREE.Vector3(c.x,0,c.z),s,(WALL-2.4-half)-c.z)}
  window.__wyLitFit={star:star.length,desk:desk.length};
  /* 12-16 陳老闆核定（訴訟館 100 分版＝方案二）：司法連連看拿掉中間矮欄杆，四塊審級牌（地檢署→第一審→第二審→第三審，順序不變）縮到七成、
     排成面向門口的淺弧形，中間空出走道直通審判席；審判席前兩張桌椅保留當擺設，只拿掉點了會跳出的舊說明卡；門口紅地毯延伸到審判席前（動森博物館帶路） */
  try{root.updateMatrixWorld(true);const T=interior&&interior.targets;const drop=o=>{if(T){const i=T.indexOf(o);if(i>=0)T.splice(i,1)}};
   const H=[];root.traverse(o=>{if(o.isMesh&&o.userData.litigationZone==='hierarchy')H.push(o)});
   const wb=new THREE.Box3(),wc=new THREE.Vector3();const fence=[],signs=[];
   for(const o of H){wb.setFromObject(o);const w=wb.max.x-wb.min.x;if((o.geometry.type==='ExtrudeGeometry'&&w>10)||(o.geometry.type==='BoxGeometry'&&wb.max.y<1.95))fence.push(o);else signs.push(o)}
   const FM={};for(const o of fence){if(o.geometry.type==='BoxGeometry'&&!FM.post&&o.geometry.parameters&&Math.abs(o.geometry.parameters.width-.24)<.05)FM.post=o;if(o.geometry.type!=='ExtrudeGeometry')continue;wb.setFromObject(o);FM[wb.max.y>1.8?'cap':wb.max.y>1.4?'mid':'low']=o.material}
   for(const o of fence){o.visible=false;drop(o);o.parent&&o.parent.remove(o)}
   /* 12-16 陳老闆：圓牌高度不動，只把圓牌下緣那截金色支柱拿掉 */
   for(let k=signs.length-1;k>=0;k--){const o=signs[k];if(o.geometry.type!=='CylinderGeometry')continue;wb.setFromObject(o);if(wb.max.x-wb.min.x<1.2&&wb.max.y<3){drop(o);o.parent&&o.parent.remove(o);signs.splice(k,1)}}
   const XS=[-6.8,-2.3,2.3,6.8],grp=[[],[],[],[]];for(const o of signs){wb.setFromObject(o).getCenter(wc);let k=0;for(let i=1;i<4;i++)if(Math.abs(wc.x-XS[i])<Math.abs(wc.x-XS[k]))k=i;grp[k].push(o)}
   /* 12-16 11:4x 陳老闆定：四塊牌排成圓弧，弧頂靠審判席、開口朝門口（世界座標：圓心 z 2.6、半徑 8.6），每塊面向圓心 */
   const ARC=[-160,-117,-63,-20].map(a=>{const r=a*Math.PI/180;return [8.6*Math.cos(r),2.6+8.6*Math.sin(r)]});
   const scn=root.parent||root;grp.forEach((L,i)=>{if(!L.length)return;const U=new THREE.Box3();for(const o of L)U.union(wb.setFromObject(o));U.getCenter(wc);const G=new THREE.Group();scn.add(G);G.position.set(wc.x,0,wc.z);G.updateMatrixWorld(true);for(const o of L)G.attach(o);const [x,z]=ARC[i];G.position.set(x,0,z);G.rotation.y=Math.atan2(0-x,2.6+4-z);G.scale.setScalar(.7);G.updateMatrixWorld(true);root.attach(G)});
   let civ=0;/* 審判席前兩張舊桌椅：已在 litigation-interior.js 不建立 */
   /* 書狀窗口搬到右牆，跟左牆繳費面對面（同高度、鏡像） */
   try{const sv=[];root.traverse(o=>{if(o.isMesh&&o.userData.litigationZone==='service'&&o.geometry&&o.geometry.type==='ExtrudeGeometry'&&Math.abs(o.position.y-.22)<.01)sv.push(o.parent)});const pvs=[...new Set(sv)].filter(Boolean);if(pvs.length===2){pvs.sort((a,b)=>a.position.z-b.position.z);const fee=pvs[0],fil=pvs[1];fee.userData.wyFiling=false;fil.userData.wyFiling=true;const fw=fee.getWorldPosition(new THREE.Vector3()),lw=fil.getWorldPosition(new THREE.Vector3());/* 書狀窗口旁不在同一組的零件（小凳、小牌）一起搬 */const ex=[];root.traverse(o=>{if(!o.isMesh||o.userData.litigationZone!=='service')return;let q=o;while(q&&q!==fil)q=q.parent;if(q===fil)return;const cw=new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3());if(Math.hypot(cw.x-lw.x,cw.z-lw.z)<3.6)ex.push(o)});if(ex.length){const EG=new THREE.Group();EG.position.set(lw.x,0,lw.z);(root.parent||root).add(EG);EG.updateMatrixWorld(true);for(const o of ex)EG.attach(o);EG.rotation.y=Math.PI;EG.position.set(-fw.x,0,fw.z);EG.updateMatrixWorld(true);root.attach(EG)}window.__wyLitFilEx=ex.length;const tw=new THREE.Vector3(-fw.x,lw.y,fw.z);fil.parent.worldToLocal(tw);fil.position.copy(tw);fil.rotation.y=fee.rotation.y+Math.PI;fil.scale.x=fee.scale.x;fil.updateMatrixWorld(true);window.__wyLitFiling=[+fw.x.toFixed(1),+fw.z.toFixed(1)]}}catch(e){console.error('lit filing',e)}
   let rc=null;root.traverse(o=>{if(!rc&&o.isMesh&&o.geometry&&o.geometry.type==='BoxGeometry'&&o.geometry.parameters&&Math.abs(o.geometry.parameters.width-2.7)<.01&&Math.abs(o.geometry.parameters.depth-8.9)<.01)rc=o});
   if(rc){wb.setFromObject(rc);const z1=wb.min.z,z0=-6.4,L=z1-z0;if(L>1){const gold=root.getObjectByProperty?null:null;const red=new THREE.Mesh(new THREE.BoxGeometry(2.7,.045,L),rc.material);const p=new THREE.Vector3(0,rc.getWorldPosition(new THREE.Vector3()).y,(z0+z1)/2);root.worldToLocal(p);red.position.copy(p);red.userData.wyNoOcc=1;red.castShadow=false;red.receiveShadow=true;root.add(red);
     let gm=null;rc.parent.traverse(o=>{if(!gm&&o.isMesh&&o.geometry&&o.geometry.parameters&&Math.abs(o.geometry.parameters.width-3.0)<.01&&Math.abs(o.geometry.parameters.depth-9)<.01)gm=o});if(gm){const b=new THREE.Mesh(new THREE.BoxGeometry(3.0,.03,L),gm.material);const q=new THREE.Vector3(0,gm.getWorldPosition(new THREE.Vector3()).y,(z0+z1)/2);root.worldToLocal(q);b.position.copy(q);b.userData.wyNoOcc=1;b.castShadow=false;root.add(b)}}}
   /* 12-16 11:4x 陳老闆定案（A＋對調）：接待櫃檯搬到圓弧中間、面向門口（動森服務處：一進門先看到櫃檯），紅地毯正好接到櫃檯前；
      調解圓桌縮到七成五，搬到右前方角落（美國法庭對面，左右平衡） */
   try{const RG=window.__wyLitRec;if(RG){const p=new THREE.Vector3(0,0,0.3);/* 12-16 陳老闆：再往後 3 米，不擋門口 */RG.parent.worldToLocal(p);RG.position.x=p.x;RG.position.z=p.z;RG.updateMatrixWorld(true)}
    const ML=[];root.traverse(o=>{if(o.isMesh&&o.userData.litigationZone==='mediation')ML.push(o)});
    if(ML.length){const U=new THREE.Box3();for(const o of ML)U.union(wb.setFromObject(o));U.getCenter(wc);const G=new THREE.Group();scn.add(G);G.position.set(wc.x,0,wc.z);G.updateMatrixWorld(true);for(const o of ML)G.attach(o);G.scale.setScalar(.75);G.position.set(11.2,0,9.4);G.updateMatrixWorld(true);root.attach(G);window.__wyLitMed=[+wc.x.toFixed(1),+wc.z.toFixed(1),+(U.max.x-U.min.x).toFixed(1),+(U.max.z-U.min.z).toFixed(1)]}
   }catch(e){console.error('lit swap',e)}
   /* 12-16 11:4x 陳老闆：圓弧不要只有牌子 → 照原本矮欄杆的顏色質感做成弧形「法庭欄杆」，四塊牌立在上面；
      弧頂正中間（第一審、第二審之間）留開口當欄杆門，直走到審判席；高度約 1 米，不擋審判席 */
   try{const R=8.6,CZ=2.6,Wd=.62;const seg=(a0,a1,r0,r1,y0,h,mat)=>{if(!mat)return;const sh=new THREE.Shape();const A=[];const n=28;for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180;A.push([Math.cos(a),-Math.sin(a)])}
      sh.moveTo(A[0][0]*r1,A[0][1]*r1);for(const q of A)sh.lineTo(q[0]*r1,q[1]*r1);for(let i=A.length-1;i>=0;i--)sh.lineTo(A[i][0]*r0,A[i][1]*r0);sh.closePath();
      const g=new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false,curveSegments:4});g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,mat);m.position.set(0,y0,CZ);m.castShadow=true;m.receiveShadow=true;m.userData.litigationZone='hierarchy';scn.add(m);m.updateMatrixWorld(true);root.attach(m);if(T)T.push(m)};
    for(const [a0,a1] of [[-172,-96.5],[-83.5,-8]]){seg(a0,a1,R-Wd/2,R+Wd/2,0,.3,FM.low||FM.mid);seg(a0,a1,R-Wd/2-.08,R+Wd/2+.08,.86,.13,FM.cap||FM.mid);
      /* 原本欄杆的橘白小柱子（同一份形狀與材質）沿弧排列 */
      if(FM.post){const P=FM.post,pg=P.geometry,pp=pg.parameters,hy=pp.height||.92;const n=Math.round((a1-a0)*Math.PI/180*R/.66);for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180;const m=new THREE.Mesh(pg,P.material);m.position.set(R*Math.cos(a),.3+.56/2,CZ+R*Math.sin(a));m.scale.set(1,.56/hy,1);m.rotation.y=-a;m.castShadow=true;scn.add(m);m.updateMatrixWorld(true);root.attach(m)}}}
    /* 12-16 陳老闆：開口兩邊各一根金色門柱＝欄杆門（看起來是一整圈，中間是門） */
    {const GM=new THREE.MeshStandardMaterial({color:'#D6B77B',roughness:.35,metalness:.5});const pg=new THREE.CylinderGeometry(.13,.15,1.25,16),bg=new THREE.SphereGeometry(.2,16,12);for(const a of [-96.5,-83.5]){const r=a*Math.PI/180,x=R*Math.cos(r),z=CZ+R*Math.sin(r);const p1=new THREE.Mesh(pg,GM);p1.position.set(x,.625,z);const b1=new THREE.Mesh(bg,GM);b1.position.set(x,1.4,z);for(const m of [p1,b1]){m.castShadow=true;m.userData.litigationZone='hierarchy';scn.add(m);m.updateMatrixWorld(true);root.attach(m);if(T)T.push(m)}}}
   }catch(e){console.error('lit rail',e)}
   window.__wyLitArc={fence:fence.length,signs:signs.length,civ,carpet:!!rc};
  }catch(e){console.error('lit arc',e)}
 }catch(e){console.error('lit fit',e)}
 /* 套用新材質與陰影 */
 root.traverse(o=>{
  if(!o.isMesh||!o.material||Array.isArray(o.material)||!o.material.isMeshStandardMaterial)return; // 官方 Logo 等貼圖保持原樣
  o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox;
  const isFloor=(bb.max.x-bb.min.x)*o.scale.x>18&&(bb.max.z-bb.min.z)*o.scale.z>15&&(bb.max.y-bb.min.y)*o.scale.y<1;
  o.material=upgrade(o.material,isFloor);o.castShadow=true;o.receiveShadow=true;
 });
 /* 12-14 22:0x 陳老闆：入口內側補一面牆（照抄側牆顏色、中間關著的大門）；只朝館內一面，館外鏡頭看不到 */
 {const W=new THREE.Group();W.name='wyEntryWall';const zf=14.45;/* 22:1x 陳老闆：材質一律共用館內同顏色那一份（不另建），沒有才建一份並共用 */const MC=new Map();root.traverse(o=>{if(o.isMesh&&o.material&&!Array.isArray(o.material)&&o.material.color&&!o.material.map&&!o.material.transparent){const k=o.material.color.getHexString();if(!MC.has(k))MC.set(k,o.material)}});let SWM=null;{const b=new THREE.Box3();root.updateMatrixWorld(true);root.traverse(o=>{if(SWM||!o.isMesh||!o.material||Array.isArray(o.material))return;b.setFromObject(o);if(b.max.x-b.min.x<1.4&&b.max.z-b.min.z>24&&b.max.y-b.min.y>8&&Math.abs(b.min.x)>15)SWM=o.material})}/* 側牆本身那一份材質（含牆面紋理），入口牆與加高段共用 */const MAT=c=>{if(c==='#f5d6a9'&&SWM)return SWM;const k=c.replace('#','').toLowerCase();if(!MC.has(k))MC.set(k,new THREE.MeshStandardMaterial({color:c,roughness:.85,metalness:0}));return MC.get(k)};
  const P=(w,h,x,y,z,c,r,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),MAT(c));m.position.set(x,y,z);m.rotation.y=ry===undefined?Math.PI:ry;m.userData.wyNoOcc=1;m.castShadow=false;m.receiveShadow=true;W.add(m);return m};
  P(35.4,17.2,0,8.6,zf,'#f5d6a9');/* 入口牆正對主光會比側牆亮，顏色壓到跟側牆看起來一樣 */
  /* 22:1x 天花板＋兩側牆加高到天花板：四面牆＋天花板圍成完整房間，往哪裡看都是牆或天花板（背景 0）；不擋燈、不產生陰影 */
  {const CH=17.2;for(const s of [-1,1]){const m=P(29.6,CH-9.3,s*16.74,9.3+(CH-9.3)/2,0,'#f5d6a9',0,-s*Math.PI/2)}
   const c=new THREE.Mesh(new THREE.PlaneGeometry(35.4,30.2),new THREE.MeshBasicMaterial({color:'#f5e5c4'}));/* 天花板不受燈光影響，固定跟牆同色調 */c.rotation.x=Math.PI/2;c.position.set(0,CH,-.4);c.userData.wyNoOcc=1;c.castShadow=false;c.receiveShadow=false;c.name='wyCeil';W.add(c)}
  for(const sx of [-1,1]){P(13.1,2.3,sx*11.15,1.15,zf-.02,'#eac69b');P(13.1,.12,sx*11.15,2.32,zf-.03,'#e8ba60',.4)}/* 踢腳板在門口斷開 */
  P(35.4,.35,0,8.9,zf-.02,'#e8ba60',.4);
  const ph=[P(6.4,7.6,0,3.8,zf-.04,'#e8ba60',.35),P(5.8,7.2,0,3.6,zf-.06,'#8C3B2E',.6),P(.08,7.2,0,3.6,zf-.08,'#e8ba60',.35)];
  for(const x of [-.45,.45])ph.push(P(.18,.9,x,3.4,zf-.09,'#e8ba60',.3));
  root.add(W);
  {let S=root;while(S.parent)S=S.parent;const prev=S.onBeforeRender;const v=new THREE.Vector3();S.onBeforeRender=function(r,s,c){try{if(prev)prev.apply(this,arguments)}catch(e){}try{v.copy(c.position);root.worldToLocal(v);W.visible=v.z<zf-.15}catch(e){}}}/* 23:4x 鏡頭在入口外時整組不畫，不擋人物 */
  /* 23:1x 陳老闆定案：柱頂黃銅壁燈、門前紅地毯 */{const Mb=new THREE.MeshStandardMaterial({color:'#C9A04E',roughness:.35,metalness:.55}),Ml=new THREE.MeshBasicMaterial({color:'#FFE3A8'}),Mr=new THREE.MeshStandardMaterial({color:'#9E2B2B',roughness:.9}),Mg=new THREE.MeshStandardMaterial({color:'#D6B77B',roughness:.35,metalness:.5});const A=(g,m,x,y,z)=>{const k=new THREE.Mesh(g,m);k.position.set(x,y,z);k.userData.wyNoOcc=1;k.castShadow=false;W.add(k)};
   A(new THREE.BoxGeometry(35.4,.18,.1),Mg,0,7.5,zf-.06);/* 23:3x 門頂金色橫飾條；壁燈拿掉 */
   A(new THREE.BoxGeometry(3.0,.03,9),Mg,0,.015,zf-4.8);A(new THREE.BoxGeometry(2.7,.045,8.9),Mr,0,.03,zf-4.8);
   const lp=new THREE.Mesh(new THREE.PlaneGeometry(3.4,3.2),new THREE.MeshBasicMaterial({color:'#FFF2C8',transparent:true,opacity:.16,depthWrite:false}));lp.rotation.x=-Math.PI/2;lp.position.set(0,.06,zf-1.9);W.add(lp)}
  /* 22:1x 陳老闆：館內的門要跟島上訴訟館外面那扇門長得一樣 → 直接用島上那扇門的零件（同一份形狀與材質，不另佔記憶體），放大到館內門的大小 */
  let tries=0;const iv=setInterval(()=>{try{const D=window.wyDoors&&window.wyDoors.doors&&window.wyDoors.doors[1];if(!D){if(++tries>240)clearInterval(iv);return}clearInterval(iv);
   const s=1,Fi=D.F.clone().invert();root.updateMatrixWorld(true);const Ri=root.matrixWorld.clone().invert();
   const Tm=new THREE.Matrix4().compose(new THREE.Vector3(0,0,zf-.1),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),Math.PI),new THREE.Vector3(s,s,s));
   const G=new THREE.Group();G.name='wyEntryDoor';W.add(G);
   /* 22:2x 陳老闆：外面那扇門整組照原大小複製（門、金框、門楣、兩旁柱子），只有玻璃改透明 */
   const glassM=D.parts.find(o=>o.userData&&o.userData.wyDoor);let B=glassM||D.parts[0];while(B.parent&&B.parent.parent)B=B.parent;B.updateMatrixWorld(true);
   const SRC=[],bx=new THREE.Box3(),m4=new THREE.Matrix4();B.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!o.geometry||!o.visible)return;if(o.material&&o.material.visible===false)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();bx.copy(o.geometry.boundingBox).applyMatrix4(m4.copy(Fi).multiply(o.matrixWorld));
    if(bx.min.x>-4.35&&bx.max.x<4.35&&bx.min.y>-.2&&bx.max.y<D.H+1.6&&bx.min.z>-.7&&bx.max.z<1.7)SRC.push(o)});
   const SX=1.36,TmW=Tm.clone().multiply(new THREE.Matrix4().makeScale(SX,1,1));for(const o of SRC){if(!o.isMesh||!o.geometry)continue;o.updateMatrixWorld(true);{if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const bq=o.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().copy(Fi).multiply(o.matrixWorld));o.userData.__wide=Math.abs((bq.min.x+bq.max.x)/2)<D.W/2+.15&&bq.max.x-bq.min.x<D.W+.5}const m=new THREE.Mesh(o.geometry,o.material);m.matrixAutoUpdate=false;m.matrix.copy(W.matrixWorld).invert().multiply(root.matrixWorld).multiply(o.userData.__wide?TmW:Tm).multiply(Fi).multiply(o.matrixWorld);m.userData.wyNoOcc=1;m.userData.wyNoMerge=1;G.add(m)}
   if(G.children.length)for(const m of ph)m.visible=false;
   /* 22:2x 陳老闆：看起來像玻璃就要透明 → 門的玻璃改半透明，後面貼一張「從島上這扇門往外看」的小圖（256x440，約 0.4MB，只拍一次） */
   try{let gl=null;G.children.forEach((m,i)=>{const o=SRC[i];if(o&&o.userData&&o.userData.wyDoor)gl=m});if(gl){const gm=gl.material.clone();gm.transparent=true;gm.opacity=.38;gm.depthWrite=false;gl.material=gm;gl.renderOrder=2;
     /* 12-15 08:3x 陳老闆（閃退、記憶體上限 1MB）：門外景改成預先畫好的小圖檔，不在遊戲裡拍整座島 */const pic=new THREE.Mesh(new THREE.PlaneGeometry(D.W*s*1.36,D.H*s),new THREE.MeshBasicMaterial({color:'#cfe6f2'}));pic.position.set(0,D.H*s/2,zf-.045);pic.rotation.y=Math.PI;pic.userData.wyNoOcc=1;W.add(pic);new THREE.TextureLoader().load('wy-door-lit.jpg',t=>{t.colorSpace=THREE.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;pic.material.color.set('#ffffff');pic.material.map=t;pic.material.needsUpdate=true});}}catch(e){console.error('entryPic',e)}
  }catch(e){console.error('entryDoor',e)}},500)}
 /* 沿用原本燈光，只讓主光投下柔和陰影 */
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
 scene.traverse(l=>{if(l.isDirectionalLight){l.castShadow=true;l.shadow.mapSize.set((()=>{try{return !!(window.__wyLow||(window.parent&&window.parent.__wyLow))}catch(e){return !!window.__wyLow}})()?1024:2048,(()=>{try{return !!(window.__wyLow||(window.parent&&window.parent.__wyLow))}catch(e){return !!window.__wyLow}})()?1024:2048);Object.assign(l.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:80});l.shadow.camera.updateProjectionMatrix();l.shadow.bias=-.0004;l.shadow.normalBias=.04;l.shadow.radius=8;}});
 return {version:'v460',statue:newStatue};
}
/* 12-11 v604 C（陳老闆同意）：訴訟館反光圖（768×1024 半精度，約 6MB）離館 2.5 秒後放掉（同 leaveOffice 放館內貼圖的時間點）；
   進館時在大門轉場裡（柔光蓋滿、切進館內那一刻）現場重算，照原樣放回同一張圖（同知識島 wy-world.js __wyEnvRT 的 off／mk 做法），
   算完才進館、館內第一個畫面才畫、柔光才淡開；畫面與現在完全一樣。放掉期間從 __wyEnvRT 清單拿掉，知識島來回不會替它白算一份。
   拆館重蓋（wy-rebuild）：館已拆（__wyGone）時不重算，新館建構時登記新的一份，舊的一併放掉；統計 window.__wyLitEnv = { parks, ups, ms } */
function litEnvReg(E){
 const L=window.__wyEnvRT||(window.__wyEnvRT=[]);
 const C=window.__wyLitEnv||(window.__wyLitEnv=litEnvCtl());
 for(let k=L.length-1;k>=0;k--)if(L[k].lit&&L[k]!==E){try{L[k].rt.dispose()}catch(e){}L.splice(k,1)}
 if(C.e&&C.e!==E){try{C.e.rt.dispose()}catch(e){}}
 C.e=E;C.outT=0;L.push(E);
}
function litEnvCtl(){
 const C={e:null,outT:0,parks:0,ups:0,ms:0};let cp=null;
 const list=()=>window.__wyEnvRT||(window.__wyEnvRT=[]);
 const gone=()=>{try{const r=window.__wyRooms&&window.__wyRooms[1];return !!(r&&r.__wyGone)}catch(e){return false}};
 const inLit=()=>{try{const G=window.__wyGame;return !!(G&&G.inside()&&+G.room()===1)}catch(e){return false}};
 C.park=()=>{const e=C.e;if(!e||e.park)return;if(!e.off){try{e.rt.dispose()}catch(x){}e.off=1}e.park=1;const A=list(),k=A.indexOf(e);if(k>=0)A.splice(k,1);C.parks++};
 C.up=()=>{const e=C.e;if(!e||!e.park||gone())return;const t0=performance.now();const R=e.renderer,T=e.THREE,SM=R.shadowMap,nu=SM.needsUpdate;
  try{if(e.off){const n=e.mk();
    if(!cp){const m=new T.ShaderMaterial({uniforms:{s:{value:null}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D s;varying vec2 v;void main(){gl_FragColor=texture2D(s,v);}',depthTest:false,depthWrite:false,blending:T.NoBlending,toneMapped:false});const q=new T.Mesh(new T.PlaneGeometry(2,2),m);q.frustumCulled=false;const s=new T.Scene();s.add(q);cp={m,s,c:new T.OrthographicCamera(-1,1,1,-1,0,1)}}
    cp.m.uniforms.s.value=n.texture;const pv=R.getRenderTarget(),ac=R.autoClear;R.autoClear=true;R.setRenderTarget(e.rt);R.render(cp.s,cp.c);R.setRenderTarget(pv);R.autoClear=ac;cp.m.uniforms.s.value=null;n.dispose();e.off=0}
   e.park=0;if(!list().includes(e))list().push(e);C.ups++;C.ms=+(performance.now()-t0).toFixed(1)}
  finally{SM.needsUpdate=nu/* 重算用的兩次 render 不吃掉島上待更新的影子 */}};
 /* 進館：真的切進館內（大門轉場已走到柔光蓋滿 __wyInDoor，或沒有大門流程）那一刻同步重算，原本的進館接著做；進館後再確認一次（任何路徑進來都不會用到放掉的圖） */
 const hook=()=>{const H=window.__wyHallHooks;if(!H||!H.wrapEnter)return false;H.wrapEnter((o,self,a)=>{const i=+a[0];if(i===1&&(window.__wyInDoor||!window.wyDoors))try{C.up()}catch(x){console.error('litEnv up',x)}const r=o.apply(self,a);if(i===1&&inLit())try{C.up()}catch(x){console.error('litEnv up',x)}return r});return true};
 if(!hook()){const t=setInterval(()=>{if(hook())clearInterval(t)},500)}
 /* 離館：不在訴訟館滿 2.5 秒、而且不在大門轉場中才放（離館淡出、進別館途中都不碰） */
 setInterval(()=>{try{const e=C.e;if(!e||e.park)return;if(inLit()||window.__wyInDoor||window.__wyDoorBusy||!window.__wyGame){C.outT=0;return}const n=performance.now();if(!C.outT){C.outT=n;return}if(n-C.outT>=2500)C.park()}catch(x){}},500);
 return C;
}
