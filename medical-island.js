// WEIYANG medical island — standalone exterior and interior module.
// All medical geometry and interaction live here; castle.js is untouched.
// 12-11 C：舊醫療島外觀 createMedicalExterior（已被 wy-isle-build.js 的 wyMedicalNew 取代、一直隱形）不再建立，整段移除；館內 createMedicalInterior 以下完全未動。
export function createMedicalInterior(room,THREE,staffFactory,GLTFLoader){
 const root=room.scene;
 const material=(hex,metalness=0,roughness=.46)=>new THREE.MeshStandardMaterial({color:hex,metalness,roughness});
 const cream=material(0xf7f1e7),stone=material(0xf0e8dc,.10,.27),gold=material(0xc8a66b,.78,.24),navy=material(0x142638,.24,.4),walnut=material(0x5b4138),velvet=material(0x233f60,.12,.65),lightGold=material(0xf3dfb3,.4,.3);
 const glass=new THREE.MeshPhysicalMaterial({color:0xa8dce4,transparent:true,opacity:.37,metalness:.08,roughness:.12,depthWrite:false});
 const add=(geo,mat,x,y,z,parent=root)=>{const mesh=new THREE.Mesh(geo,mat);mesh.position.set(x,y,z);parent.add(mesh);return mesh};
 const box=(w,h,d,mat,x,y,z)=>add(new THREE.BoxGeometry(w,h,d),mat,x,y,z);
 const cyl=(rt,rb,h,mat,x,y,z)=>add(new THREE.CylinderGeometry(rt,rb,h,40),mat,x,y,z);
 // Purpose-built boutique reception: marble floor, gold inlays and uninterrupted central aisle.
 // v82: circular boutique interior with a front opening, not a rectangular room.
 // The exterior medical pavilion, logo wall, existing people and entrance remain unchanged.
 const roundFloor=cyl(13.35,13.35,.12,material(0xD6D2C8,0,.85),0,.02,0);
 const floorRing=add(new THREE.TorusGeometry(12.45,.085,10,96),gold,0,.09,0);
 floorRing.rotation.x=Math.PI/2;
 // Curved segmented interior perimeter, open toward the entrance at +Z.
 const curvedWall=material(0xE6E7E0,0,.78),curvedGlass=new THREE.MeshStandardMaterial({color:0xCDD9E0,transparent:true,opacity:1,depthWrite:true,roughness:.35,metalness:.06});/* 19:5x 一線（陳老闆核准 A）：玻璃牆改霧面不透明——館外背景不再透進來（左右轉頭背景 0%）；顏色取原本 28% 玻璃疊在館底色上的實際色；留 transparent 旗標（opacity 1＝不透明）是為了 wy-med-cozy 不把它當白牆換成壁紙 *//* 12-10 陳老闆：改一般玻璃（單面、不加亮膜），外觀幾乎一樣、畫得較快 */
 const brandWall=material(0xDCE9E1,0,.8);
 for(let k=0;k<45;k++){/* 20:4x 一線（醫療館右轉露背景 7%）：原本 42 段只繞 1.87π，右側（x≈+12.5、z≈0）留一道約 24 度、寬約 5 米的缺口（不是門，館外背景直接露出來）→ 同一步距多補 3 段玻璃（第 42～44 段），把圓補滿；原本 0～41 段位置不變 */
  const a0=-Math.PI*.02+k*(Math.PI*1.87/42),a1=-Math.PI*.02+(k+1)*(Math.PI*1.87/42);
  const mid=(a0+a1)/2;
  // Three.js: angle 0 points toward +Z; leave the front-central door approach open.
  const theta=mid+Math.PI*.57;
  const x=12.5*Math.sin(theta),z=12.5*Math.cos(theta);
  if(z>8.8 && Math.abs(x)<9.0)continue; // v85: wider front opening, shorten both transparent glass arcs and gold trim together
  const arcLen=12.5*(a1-a0)+.055;
  /* 12-10 陳老闆 100 分：後方約 1/3 圈改成不透明的弧形品牌主牆（Logo、書櫃、資訊板貼在上面），兩側到前方維持玻璃 */const brand=z<0&&Math.abs(x)<10.9;
  const panel=box(arcLen,7.675,.17,brand?brandWall:curvedGlass,x,3.8375,z);/* 12-12 背景 0%：牆板原本離地 0.325 米、底下有縫（近看看得到房外），改成從地面起、頂不變 */panel.rotation.y=theta;panel.name=brand?'wyMedBrand':'wyMedGlass';/* 有名字＝不被合併，鏡頭才能把它當牆一段一段處理 */
  const foot=box(arcLen,.11,.24,gold,x,.32,z);foot.rotation.y=theta;
  const crown=box(arcLen,.12,.22,gold,x,7.85,z);crown.rotation.y=theta;
 }
 // Round inset medallion and a gentle curved lounge rug.
 const rug=cyl(3.6,3.6,.025,material(0xE6E5DC,0,.9),0,.11,1.2);
 const rugRing=add(new THREE.TorusGeometry(3.58,.055,8,72),gold,0,.14,1.2);rugRing.rotation.x=Math.PI/2;
 // Removed thin floor grid lines: they appeared as dirt at mobile zoom.
 // Retain only the broad outer stone perimeter.
 box(23.5,.20,.35,material(0xD8E8E6),0,8.45,-9.05);
 box(23.2,.13,.3,gold,0,8.24,-9.01);
 // Full-height navy identity wall with original logo, well ahead of back wall at z=-9.2.
 box(9.2,7.35,.24,material(0x214A4B),0,3.68,-8.90);/* 21:0x 主線（陳老闆核准）：Logo 牆整組下移 0.9 米，頂 8.26→7.36 低於弧牆頂 7.675，正面 Logo 完整不被標題牌蓋 */
 box(8.82,6.97,.10,gold,0,3.68,-8.70);
 box(8.64,6.79,.11,material(0x214A4B),0,3.68,-8.60);
 const tex=new THREE.TextureLoader().load('office-logo-1280.png');tex.colorSpace=THREE.SRGBColorSpace;
 const seal=add(new THREE.PlaneGeometry(5.3,5.3),new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide,depthWrite:false,depthTest:true}),0,3.95,-8.45);
 seal.renderOrder=15;
 for(const x of [-5.1,5.1]){
  box(.10,6.9,.18,gold,x,3.68,-8.75);
  /* 12-11 B（陳老闆 08:32：線上版那裡是平整的牆）：舊直牆上的框條／壁燈／架子，改成弧牆後會被搬上弧牆浮在玻璃前、書櫃旁（T 字金桿、梯子狀金線）→ 不建立 */
  if(x<0)box(3.35,5.8,.12,velvet,-8.0,4.65,-8.65);
 }
 // Warm boutique sconces, ceiling coves, and decorative architectural wall ribs.
 for(const x of [-6.2,6.2]){
  /* 12-11 B（陳老闆 08:32：線上版那裡是平整的牆）：舊直牆上的框條／壁燈／架子，改成弧牆後會被搬上弧牆浮在玻璃前、書櫃旁（T 字金桿、梯子狀金線）→ 不建立 */
  const glow=new THREE.PointLight(0xffd9a1,.55,9);glow.position.set(x,5.7,-7.5);root.add(glow);
 }
 for(const x of [-10.9,10.9]){
  /* 12-11 B（陳老闆 08:32：線上版那裡是平整的牆）：舊直牆上的框條／壁燈／架子，改成弧牆後會被搬上弧牆浮在玻璃前、書櫃旁（T 字金桿、梯子狀金線）→ 不建立 */
  box(.075,7.6,.10,gold,x,4.2,8.75);
 }
 box(22.9,.12,.14,gold,0,8.35,-8.6); // Back wall cornice only; no front crossbar
 // Curved wall cornices replace the former straight side beams.
 // v45: wide, straight medical reception on the right-front side, clear of the entrance aisle.
 // Keep a single solid counter rather than an open semicircle or detached brass rods.
 const desk=new THREE.Group();root.add(desk);desk.position.set(7.1,0,5.75);
 add(new THREE.BoxGeometry(5.45,1.35,1.38),material(0xD8E8E6,0,.78),0,.78,0,desk);
 add(new THREE.BoxGeometry(5.7,.16,1.58),material(0xC9D8D2,0,.64),0,1.52,0,desk);
 add(new THREE.BoxGeometry(4.65,.47,.07),material(0x214A4B,0,.7),0,.85,.73,desk);
 // v42: no isolated gold posts in front of reception desk. 
 // Boutique details: marble veining, coves, ceiling lines, sconces and wall art.
 const marbleLine=material(0xd5c9bb,.15,.6), warm=new THREE.MeshBasicMaterial({color:0xffedc7});
 // v44: no tiny marble veins: they read as dirty streaks at mobile size.
 // The sidewall ribs are now supplied by the circular perimeter above.
 // Removed overhead transverse bars: they crossed the logo and ECG in mobile view.

 /* 12-11 B（陳老闆 08:32：線上版那裡是平整的牆）：舊直牆上的框條／壁燈／架子，改成弧牆後會被搬上弧牆浮在玻璃前、書櫃旁（T 字金桿、梯子狀金線）→ 不建立 */

 // Desk accessories; intentionally small enough not to obscure the WEIYANG wall.
 const laptop=box(.82,.55,.055,navy,6.2,1.87,5.55);laptop.rotation.x=-.19;
 box(.90,.045,.58,stone,6.2,1.64,5.9);
 cyl(.16,.13,.27,cream,7.2,1.75,5.55);
 box(.75,.10,.46,walnut,8.15,1.67,5.55);
 box(.70,.04,.43,cream,8.15,1.75,5.55);
 cyl(.16,.19,.30,stone,9.0,1.78,5.55);
 // v45: remove the duplicated front waiting lounge. Left-side case sofa is the sole seating zone.
 // v47: deep architectural bookcase, every shelf visibly full of three-dimensional books.
 const bookGroup=new THREE.Group();root.add(bookGroup);
 const bookX=-8.05;
 // Back, sides and top are BEHIND the book spines in the visitor-facing (+Z) direction.
 box(4.85,7.20,.30,walnut,bookX,4.08,-8.55);
 for(const side of [-1,1])box(.34,7.20,2.10,walnut,bookX+side*2.28,4.08,-7.54);
 box(4.86,.28,2.14,gold,bookX,7.72,-7.52);
 box(4.86,.28,2.14,walnut,bookX,.51,-7.52);
 for(let row=0;row<5;row++){
  const shelfY=1.22+row*1.29;
  box(4.42,.20,1.98,gold,bookX,shelfY,-7.54);
  // 17 tightly packed books per row, with staggered heights and contrasting spines.
  for(let k=0;k<17;k++){
   const palette=[navy,velvet,cream,walnut,material(0x446b70),material(0x9b7850)];
   const bh=.87+((k*3+row)%5)*.055;
   const bx=bookX-1.95+k*.243;
   const book=box(.225,bh,1.12,palette[(k+row)%palette.length],bx,shelfY+.11+bh/2,-6.93);
   if(k===8&&row===2){book.userData.medicalAction='books';book.userData.book=true;}
   // Narrow gold spine stamp, visible from the room.
   box(.12,.035,.018,lightGold,bx,shelfY+.24,-6.36);
  }
 }
 // Raised front corner pillars emphasize thickness without blocking the book rows.
 for(const side of [-1,1])box(.17,7.00,.20,gold,bookX+side*2.15,4.08,-6.49);
 // Two framed artwork panels on side walls, adding depth without extra thematic zones.
 for(const x of [-11.65,11.65]){
  box(.13,2.4,2.3,gold,x,4.3,1.2);
  box(.16,2.17,2.05,navy,x,4.3,1.2);
  const line=box(.18,.08,1.25,lightGold,x+(x>0?-.10:.10),4.2,1.2);line.rotation.x=.32;
 }
 // Boutique office embellishments: warm recessed shelving, brass accents, sculptural wall lights.
 for(const side of [-1,1]){
   const xx=side*11.45;
   for(const zz of [-5.3,-1.7,4.1]){
     box(.10,3.0,1.55,gold,xx,4.4,zz);
     box(.13,2.82,1.37,cream,xx-side*.04,4.4,zz);
     box(.14,.09,1.06,lightGold,xx-side*.12,5.42,zz);
   }
 }
 // Restrained brass wall lights frame the official emblem without covering it.
 for(const x of [-5.5,5.5]){
   box(.16,1.35,.20,gold,x,5.3,-8.40);
   box(.22,.78,.24,lightGold,x,5.3,-8.22);
 }
 // Exactly one person: reuse the main island's actual STAFF generator, not the avatar creator.
 let guide=null;
 if(staffFactory){
  const result=staffFactory({name:'薪水掌門人',kind:'bun',skin:'#f4c9a6',hair:'#503529',top:'#e7a8bf',bottom:'#5b6b85'});
  guide=result.root||result;guide.position.set(7.2,0,3.55);guide.rotation.y=-.35;root.add(guide);
   // v474：薪水掌門人使用定稿 Q 版造型（自帶識別證與計算機），不再另加名牌

 }
 // Keep the original interactive chibi staff. No GLB replacement.
 // v134: clean, recognisable two-seat sofa: continuous base, padded back, two seat cushions and symmetrical arms.
 // Keep the original sofa footprint and consultation clearance unchanged.
 /* v510 陳老闆：醫療島沙發做成圓滾滾的動森風（薄荷綠為主＋奶油白坐墊＋香檳金腳），位置、大小、互動不變 */
 const sofaFrame=material(0x7CC8AE,0,.7),sofaCushion=material(0xFFF6E3,0,.85),sofaPipe=material(0xD8B46A,.45,.35),sofaPillow=material(0xF3B7A6,0,.85);
 const SX=-7.7,SZ=-.35;
 const cap=(r,len,mat,x,y,z,axis)=>{const m=add(new THREE.CapsuleGeometry(r,len,8,20),mat,x,y,z);if(axis==='x')m.rotation.z=Math.PI/2;if(axis==='z')m.rotation.x=Math.PI/2;return m};
 cap(.42,3.7,sofaFrame,SX,.62,SZ+.35,'x');cap(.42,3.7,sofaFrame,SX,.62,SZ-.45,'x');     // 圓胖底座（兩條圓柱併成）
 box(4.4,.5,1.2,sofaFrame,SX,.6,SZ-.05);
 for(const dx of [-1.08,1.08]){const c=cap(.26,1.62,sofaCushion,SX+dx,1.0,SZ+.1,'x');c.scale.set(1,1,3.0)}   // 鼓鼓的坐墊
 cap(.46,3.5,sofaFrame,SX,1.55,SZ-.88,'x');                                            // 圓滾滾椅背
 for(const dx of [-1.08,1.08]){const b=cap(.24,1.5,sofaCushion,SX+dx,1.5,SZ-.5,'x');b.scale.set(1,1.55,1)}  // 靠墊
 for(const dx of [-2.25,2.25]){cap(.4,1.2,sofaFrame,SX+dx,1.0,SZ-.05,'z');const t=add(new THREE.SphereGeometry(.18,20,14),sofaPipe,SX+dx,1.0,SZ+1.02);t.scale.set(1,1,.35)}   // 圓扶手＋金色釦
 for(const dx of [-1.9,1.9])for(const dz of [-.65,.75]){const l=add(new THREE.SphereGeometry(.13,16,12),sofaPipe,SX+dx,.17,SZ+dz);l.scale.set(1,1.2,1)}   // 圓金腳
 for(const dx of [-1.55,1.55]){const pl=cap(.2,.36,sofaPillow,SX+dx,1.45,SZ-.3,'x');pl.scale.set(1,1.4,.6);pl.rotation.y=dx<0?.25:-.25}   // 珊瑚粉小抱枕
 box(2.85,.18,1.55,stone,-7.7,.86,1.55);
 for(const dx of [-1.08,1.08])for(const dz of [-.52,.52])box(.18,.72,.18,walnut,-7.7+dx,.44,1.55+dz);
 // v46: one substantial consultation chair facing the case sofa, not a waiting area.
 /* v510：單人諮詢椅改成同款圓滾滾扶手椅（薄荷綠＋奶油白），位置與點擊範圍不變 */
 {const fr=material(0x7CC8AE,0,.7),cu=material(0xFFF6E3,0,.85),gd=material(0xD8B46A,.45,.35);
  const cp=(r,len,mat,x,y,z,axis)=>{const m=add(new THREE.CapsuleGeometry(r,len,8,20),mat,x,y,z);if(axis==='x')m.rotation.z=Math.PI/2;if(axis==='z')m.rotation.x=Math.PI/2;return m};
  box(1.4,.5,1.3,fr,-3.55,.58,1.20);
  {const c=cp(.24,.8,cu,-3.65,.98,1.20,'z');c.scale.set(2.4,1,1)}
  cp(.4,1.0,fr,-2.98,1.45,1.20,'z');
  for(const dz of [-.66,.66])cp(.3,.9,fr,-3.55,1.0,1.20+dz,'x');
  for(const dx of [-.55,.55])for(const dz of [-.55,.55]){const g=add(new THREE.SphereGeometry(.11,14,10),gd,-3.55+dx,.14,1.20+dz);g.scale.set(1,1.2,1)}}
 // Contact hotspot is attached to the SINGLE consultation chair, not a screen-top button.
 const contactChairHit=box(1.85,1.9,1.85,new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),-3.55,1.20,1.20);
 // Case file: a visible, clickable object on the table.
 const caseFile=box(.95,.10,.67,material(0xE6E0D3),-7.7,.87,1.5);
 if(false)/* 12-17 陳老闆（醫療館牆上兩團綠色）：這兩盆樹早就決定拿掉，盆子、枝幹已不在，葉子還留在牆上 → 整組不建立 */for(const x of [-10.2,10.2]){
  cyl(.42,.49,.5,cream,x,.29,-2.0);
  cyl(.055,.055,1.7,gold,x,1.35,-2.0);
  for(let k=0;k<7;k++){
   const a=k*Math.PI*2/7;
   const leaf=add(new THREE.SphereGeometry(.35,12,10),material(0x668c73),x+Math.cos(a)*.45,2.0+(k%3)*.15,-2+Math.sin(a)*.43);
   leaf.scale.set(.7,1.5,.7);
  }
 }
 // Display zones: gold-edged touch panels at accessible height, not covering the emblem.
 const interactionTargets=[];
 const interactionMap=new Map();
 /* v522 陳老闆：醫療島互動全部拿掉，等重新規劃（家具、器材、動畫保留；薪水掌門人照常走動，點了不開對話） */const register=(object,action)=>{if(!['records','computer','ecg','mediation','forensics','books','logo','staff'].includes(action))return object;if(!['mediation','records','forensics','ecg','computer','logo','staff','books'].includes(action))return object;object.userData.medicalAction=action;interactionTargets.push(object);interactionMap.set(object.uuid,action);return object};
 const display=(x,z,w,title)=>{
  box(w+0.2,2.35,.18,gold,x,3.15,z);
  box(w,2.17,.20,navy,x,3.15,z+.12);
  const cv=document.createElement('canvas');cv.width=768;cv.height=400;
  const c=cv.getContext('2d');c.fillStyle='#142638';c.fillRect(0,0,768,400);
  c.fillStyle='#e8c78c';c.textAlign='center';c.font='bold 46px WYRound,sans-serif';c.fillText(title,384,165);
  c.fillStyle='#f8f0e1';c.font='29px WYRound,sans-serif';c.fillText('輕觸開啟法律探索',384,235);
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;
  const panel=add(new THREE.PlaneGeometry(w-.14,2.0),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}),x,3.15,z+.24);
  register(panel,title==='醫療爭議'?'computer':'computer');
 };
 // v47: more dimensional wall-attached medical evidence cabinet with distinct doors and drawers.
 const evidenceBody=box(2.85,1.95,6.65,material(0xB8D1CA,0,.8),9.75,1.20,-1.65);
 const evidenceTop=box(3.03,.20,6.94,stone,9.75,2.25,-1.65);evidenceBody.userData.medicalAction='records';evidenceTop.userData.medicalAction='records';/* 12-11 陳老闆：病歷證據的提示太陽貼在整座病歷櫃 */
 // Exposed front-facing (-X) drawer fronts, handles and raised file holders.
 for(const zz of [-3.78,-2.35,-.92,.51]){
  box(.075,1.35,1.30,cream,8.28,1.24,zz);
  box(.095,.085,.56,gold,8.20,1.30,zz);
 }
 for(const zz of [-3.25,-1.65,-.05]){
  box(.32,.98,1.13,cream,9.30,2.83,zz);
  box(.34,.10,.85,navy,9.12,2.89,zz);
  box(.04,.60,.07,gold,9.11,2.55,zz);
 }
 // v73: physical medical-legal investigation station, placed along the right wall.
 // It is a real 3D workstation rather than only a dialog option; central corridor stays clear.
 const labBase=box(1.55,1.38,3.35,stone,9.30,.76,2.05);
 box(1.80,.17,3.55,cream,9.30,1.54,2.05);
 const labPanel=box(.20,2.05,2.95,navy,9.28,2.75,2.05);
 for(const zz of [.98,2.02,3.06]){
   box(.24,.55,.72,cream,9.12,2.80,zz);
   box(.27,.09,.60,gold,8.97,2.72,zz);
 }
 // Four color-coded document trays: case chronology, consent, records and causation.
 for(let j=0;j<4;j++){
   box(.75,.09,.46,j%2?gold:navy,8.72,1.73,1.0+j*.66);
   box(.63,.025,.38,cream,8.72,1.79,1.0+j*.66);
 }
 register(labPanel,'evidence');register(labBase,'evidence');
 // v82: five integrated interactive stations, with non-interactive furniture between them.
 const mint=material(0xA7C6BB),paper=material(0xFFF8E8),teal=material(0x2E6668);
 const exhibit=(x,z,w,d,action)=>{const base=box(w,.86,d,cream,x,.53,z);box(w+.10,.10,d+.10,gold,x,1.01,z);register(base,action);return base;};
 // 1: mediation and medical-dispute scenarios, left-front.
 /* v515 陳老闆：前面的協商圓桌和兩張方塊椅拿掉，「醫療糾紛協商」改成點後面的薄荷綠沙發 */
 const sofaHit=box(4.9,2.2,2.3,new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),-7.7,1.1,-.35);register(sofaHit,'mediation');
 // 2: records reader integrated with the original evidence cabinet, right wall.
 const fileReader=box(.16,1.20,1.40,teal,8.25,2.80,-3.80);register(fileReader,'records');
 for(let i=0;i<3;i++)box(.18,.12,.94,paper,8.10,3.19-i*.33,-3.80);
 // 3: standards + radiology in one anatomical/imagery display, left rear.
 exhibit(-9.25,-3.95,1.65,2.05,'forensics');
 /* 12-11 陳老闆：床頭檯燈（薄荷燈座＋白燈球）拿掉，原位改放 X 光立式監視器（見下） */
 /* 12-11 陳老闆：立式監視器（螢幕＋支柱＋底座），X 光與心電圖共用同一組形狀；朝房間中央；沿用原本的動畫畫布與點擊互動 */
 const wyStandG={base:new THREE.CylinderGeometry(.34,.4,.06,16),pole:new THREE.CylinderGeometry(.045,.045,1,8),back:new THREE.BoxGeometry(1,1,1)};
 /* 12-11 第二版：落地、直立（不後仰），朝房間中央偏前（對著 (0,6)，正面預設鏡頭看得到整片螢幕） */const wyStand=(x,y0,z,sw,sh,poleH,faceMat,action,k=1)=>{/* 12-11 第三版：k＝底座與支柱粗細倍數（螢幕放大時等比） */const G=new THREE.Group();G.position.set(x,y0,z);G.rotation.y=Math.atan2(0-x,6-z);root.add(G);
  const b=new THREE.Mesh(wyStandG.base,gold);b.scale.set(k,1,k);b.position.y=.03;G.add(b);const pl=new THREE.Mesh(wyStandG.pole,gold);pl.scale.set(k,poleH,k);pl.position.y=.06+poleH/2;G.add(pl);
  const cy=.06+poleH+sh/2+.04;const bk=new THREE.Mesh(wyStandG.back,navy);bk.scale.set(sw+.14,sh+.14,.08);bk.position.set(0,cy,-.05);G.add(bk);register(bk,action);
  const fr=new THREE.Mesh(wyStandG.back,gold);fr.scale.set(sw+.2,sh+.2,.04);fr.position.set(0,cy,-.1);G.add(fr);
  const f=new THREE.Mesh(new THREE.PlaneGeometry(sw,sh),faceMat);f.position.set(0,cy,.001);G.add(f);register(f,action);return f};
 // v132: remove small glass overlays so the enlarged X-ray animation is unobstructed.
  // v130: animated radiology scan displayed on the EXISTING X-ray panel.
  const wyXrayCanvas=document.createElement('canvas');wyXrayCanvas.width=384;wyXrayCanvas.height=320;
  const wyXrayCtx=wyXrayCanvas.getContext('2d');
  const wyXrayTex=new THREE.CanvasTexture(wyXrayCanvas);wyXrayTex.colorSpace=THREE.SRGBColorSpace;
    /* 12-11 第三版（陳老闆 08:04：再大 1.4 倍、更明顯）：落地立式，床頭櫃前側旁的地上（-8.2,-2.2；放大後往前挪，少擋書櫃），螢幕下緣離地 1.5 米、3.08×2.56（畫布 384×320 同比例），底座與支柱粗 1.4 倍 */const wyXrayFace=wyStand(-8.2,0,-2.2,3.08,2.56,1.40,new THREE.MeshBasicMaterial({map:wyXrayTex,side:THREE.DoubleSide,transparent:false}),'forensics',1.4);
  function wyDrawXray(t){
    const c=wyXrayCtx,w=384,h=320;c.fillStyle='#071a2b';c.fillRect(0,0,w,h);
    c.strokeStyle='rgba(75,159,190,.20)';c.lineWidth=1;
    for(let x=0;x<w;x+=24){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}
    for(let y=0;y<h;y+=24){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
    c.save();c.shadowColor='#a8e9ff';c.shadowBlur=13;c.lineCap='round';
    for(const x of [138,245]){
      c.strokeStyle='rgba(190,235,250,.72)';c.lineWidth=21;c.beginPath();c.moveTo(x,42);c.lineTo(x+6,115);c.lineTo(x-5,165);c.stroke();
      c.strokeStyle='rgba(230,249,255,.92)';c.lineWidth=9;c.beginPath();c.moveTo(x,42);c.lineTo(x+6,115);c.lineTo(x-5,165);c.stroke();
      c.strokeStyle='rgba(195,235,255,.78)';c.lineWidth=10;c.beginPath();c.ellipse(x,173,29,18,0,0,Math.PI*2);c.stroke();
      c.strokeStyle='rgba(195,235,255,.75)';c.lineWidth=18;c.beginPath();c.moveTo(x,194);c.lineTo(x-5,280);c.stroke();
      c.strokeStyle='rgba(235,249,255,.94)';c.lineWidth=7;c.beginPath();c.moveTo(x,194);c.lineTo(x-5,280);c.stroke();
    }
    c.restore();
    const y=(t*.085)%(h+55)-27;const gradient=c.createLinearGradient(0,y-25,0,y+25);
    gradient.addColorStop(0,'rgba(40,218,255,0)');gradient.addColorStop(.5,'rgba(56,224,255,.27)');gradient.addColorStop(1,'rgba(40,218,255,0)');
    c.fillStyle=gradient;c.fillRect(0,y-25,w,50);c.strokeStyle='#5fe8ff';c.lineWidth=2;c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();
    c.fillStyle='#b4f1ff';c.font='bold 17px WYRound,sans-serif';c.fillText('WEIYANG  X-RAY',14,22);
    c.font='12px WYRound,sans-serif';c.fillText('醫療鑑定 · 法律探索',14,307);wyXrayTex.needsUpdate=true;
  }
 // 4: consent document + timeline are a single workbench, left side.
 exhibit(-9.45,5.30,2.75,1.24,'consent');
 const consentPaper=box(.84,.055,.65,paper,-9.4,1.12,5.24);register(consentPaper,'consent');
 const pen=box(.06,.06,.62,navy,-8.84,1.16,5.27);register(pen,'consent');
 /* v515 陳老闆：沙發旁的黑色板子拿掉 */
 // 5: liability desk with three decision switches, right side.
 const liability=box(.25,1.10,2.60,teal,8.95,2.76,2.05);register(liability,'liability');
 for(const zz of [1.34,2.05,2.76])register(box(.27,.25,.44,gold,8.78,2.81,zz),'liability');
 // Interior styling: low sideboards, books, vases, tall plants, warm lamps and lounge seating.
 const leaf=material(0x52846C),pot=material(0xE4D6BF),rose=material(0xDABBC1),softSeat=material(0xD5E6E0);
 for(const [x,z] of [[-10.3,7.8],[10.4,7.8]]){/* 12-11 陳老闆：後面兩盆（書櫃前、右側舊心電圖下方）拿掉 */
  cyl(.48,.36,.72,pot,x,.43,z);cyl(.09,.11,1.35,leaf,x,1.36,z);
  for(let j=0;j<7;j++){const a=j*Math.PI*2/7;const frond=add(new THREE.SphereGeometry(.47,9,7),leaf,x+Math.cos(a)*.42,2.0+(j%3)*.20,z+Math.sin(a)*.42);frond.scale.set(.75,1.3,.75);}
 }
 for(const [x,z] of [[-3.0,-6.8],[3.2,-6.8]]){
  box(2.1,1.05,.78,walnut,x,.55,z);box(2.2,.11,.88,gold,x,1.12,z);
  cyl(.20,.24,.52,pot,x-.55,1.45,z);add(new THREE.SphereGeometry(.32,10,8),rose,x-.55,1.88,z);
  for(let j=0;j<4;j++)box(.18,.48,.42,j%2?navy:mint,x+.15+j*.24,1.42,z);
 }
 for(const [x,z] of [[-6.8,7.6],[5.1,8.0]]){
  box(1.3,.43,1.0,softSeat,x,.52,z);box(1.3,.98,.20,softSeat,x,1.05,z-.42);
  cyl(.12,.18,1.45,gold,x+1.05,.85,z);add(new THREE.SphereGeometry(.38,12,8),lightGold,x+1.05,1.66,z);
 }
 // ECG screen integrated flush against the rear architectural wall, not floating in space.
 const canvas=document.createElement('canvas');canvas.width=640;canvas.height=256;const ctx=canvas.getContext('2d');
 const waveTex=new THREE.CanvasTexture(canvas);waveTex.colorSpace=THREE.SRGBColorSpace;
  /* 12-11 第三版（陳老闆 08:04：再大 1.4 倍）：牆上那台與後面的金框、深藍板拿掉，落地立式站在品牌牆右前方地上（6.6,-5.2；不進弧牆搬家範圍），螢幕下緣離地 1.6 米、4.2×2.07（同原比例），底座與支柱粗 1.4 倍 */const wavePanel=wyStand(6.6,0,-5.2,4.2,2.07,1.50,new THREE.MeshBasicMaterial({map:waveTex,side:THREE.DoubleSide}),'ecg',1.4);
 // Clickable props and restrained, legible floating hints.
 const deskHit=box(6.25,.25,1.85,new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),7.1,1.65,5.75);register(deskHit,'computer');
 const bookHit=box(4.45,6.65,.40,new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),-8.05,4.1,-6.17);register(bookHit,'booksdeco');register(caseFile,'case');register(evidenceBody,'records');register(evidenceTop,'records');
 const logoHit=add(new THREE.PlaneGeometry(5.9,5.9),new THREE.MeshBasicMaterial({transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}),0,4.85,-8.32);register(logoHit,'logo');
 // v360: raised floating '認識德威陽' sign above the existing rear logo; same logo interaction.
 const wyAboutCanvas=document.createElement('canvas');wyAboutCanvas.width=960;wyAboutCanvas.height=184;
 const wyAboutCtx=wyAboutCanvas.getContext('2d');
 wyAboutCtx.fillStyle='#FFF8ED';wyAboutCtx.beginPath();wyAboutCtx.roundRect(8,8,944,168,46);wyAboutCtx.fill();
 wyAboutCtx.strokeStyle='#D9B779';wyAboutCtx.lineWidth=10;wyAboutCtx.stroke();
 wyAboutCtx.fillStyle='#214A4B';wyAboutCtx.font='bold 85px WYRound,sans-serif';wyAboutCtx.textAlign='center';wyAboutCtx.textBaseline='middle';
 wyAboutCtx.fillText('認識德威陽',480,92);
 const wyAboutTex=new THREE.CanvasTexture(wyAboutCanvas);wyAboutTex.colorSpace=THREE.SRGBColorSpace;
 const wyAboutSign=new THREE.Sprite(new THREE.SpriteMaterial({map:wyAboutTex,transparent:true,depthTest:false,depthWrite:false}));
 wyAboutSign.position.set(0,10.20,-8.18);wyAboutSign.scale.set(5.5,1.06,1);wyAboutSign.renderOrder=100;
 root.add(wyAboutSign);register(wyAboutSign,'logo');

 if(guide){guide.traverse(o=>{if(o.isMesh)register(o,'staff')});const tapZone=new THREE.Mesh(new THREE.SphereGeometry(1.65,12,10),new THREE.MeshBasicMaterial({transparent:true,opacity:0.012,depthWrite:false}));tapZone.position.set(0,1.6,0);guide.add(tapZone);register(tapZone,'staff');}
 const labels=[];
 function hint(text,x,y,z,action){if(!['records','computer','ecg','mediation','forensics','books'].includes(action))return null;if(action==='forensics')text='醫療鑑定';if(action==='books')text='醫療權益';if(action==='records')text='病歷證據';if(action==='ecg')text='第一時間';if(action==='mediation')text='醫療調解';/* v523 家具標籤只放 4 字，視窗標題才是完整名稱 *//* v522 醫療島重做：目前只開放病歷證據有法度 */
  // v138: tightly fitted, Chinese-only green zone signs. No changes to question data.
  const canvas=document.createElement('canvas');const fontSize=76;
  const measure=document.createElement('canvas').getContext('2d');measure.font='900 '+fontSize+'px WYRound,sans-serif';
  const textWidth=Math.ceil(measure.measureText(text).width);
  const width=Math.max(180,textWidth+100);canvas.width=width;canvas.height=176;
  const c=canvas.getContext('2d');c.fillStyle='rgba(29,113,87,.98)';
  c.beginPath();c.roundRect(8,8,width-16,160,44);c.fill();
  c.strokeStyle='#d9b779';c.lineWidth=8;c.stroke();
  c.fillStyle='#fff9ec';c.textAlign='center';c.textBaseline='middle';c.font='900 '+fontSize+'px WYRound,sans-serif';
  c.fillText(text,width/2,88);
  const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;
  const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false,depthWrite:false}));
  sprite.center.set(.5,.5);sprite.position.set(x,y,z);sprite.scale.set(Math.min(6.1,width/176*1.12),1.12,1);
  sprite.renderOrder=80;sprite.userData.baseY=y;root.add(sprite);register(sprite,action);labels.push(sprite);return sprite;
 }
 // Staff identity sign only; not a sixth interaction zone.
 let staffNameLabel=null;
 if(guide){
  const nameCanvas=document.createElement('canvas');nameCanvas.width=480;nameCanvas.height=112;
  const nc=nameCanvas.getContext('2d');nc.fillStyle='rgba(29,113,87,.98)';nc.beginPath();nc.roundRect(5,5,470,102,36);nc.fill();
  nc.strokeStyle='#d9b779';nc.lineWidth=6;nc.stroke();nc.fillStyle='#fff9ec';nc.textAlign='center';nc.textBaseline='middle';
  nc.font='900 55px WYRound,sans-serif';nc.fillText('薪水掌門人',240,56,448);
  const nameTexture=new THREE.CanvasTexture(nameCanvas);nameTexture.colorSpace=THREE.SRGBColorSpace;
  staffNameLabel=new THREE.Sprite(new THREE.SpriteMaterial({map:nameTexture,transparent:true,depthTest:false}));
  staffNameLabel.scale.set(5.3,1.24,1);staffNameLabel.renderOrder=80;
  staffNameLabel.position.set(guide.position.x,guide.position.y+3.6,guide.position.z);root.add(staffNameLabel);register(staffNameLabel,'staff');
 }
 // v133: five interaction labels plus one non-interactive staff nameplate.
 hint('醫療糾紛協商',-7.7,.9,-.35,'mediation');/* 12-11：降低，不擋 X 光立式螢幕（第三版螢幕放大後再降） */
 hint('病歷證據探索',6.5,6.9,-3.8,'records');/* 12-11：移到右上，不擋心電圖立式螢幕、不擋 Logo */
 hint('X光醫療鑑定',-8.2,5.0,-2.2,'forensics');hint('醫療權益',-8.05,7.25,-5.95,'books');
 hint('心電圖事件回放',6.6,4.6,-5.2,'ecg');
 hint('趣味接待櫃檯',7.1,2.8,6.5,'computer');
 const spike=phase=>{let p=((phase%1)+1)%1;const points=[[0,0],[.16,0],[.21,.05],[.25,0],[.29,-.14],[.315,.84],[.335,-.33],[.38,0],[.53,0],[.62,.21],[.72,0],[1,0]];for(let j=1;j<points.length;j++)if(p<=points[j][0]){const a=points[j-1],b=points[j],r=(p-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*r}return 0};
 let last=0;
 const animation=(time)=>{
  if(guide){
   // v49: work-motivated routine: reception paperwork -> medical records -> book sorting -> reception.
   // Long pauses at each work station, not aimless constant pacing.
   const workStops=[
    {x:7.2,z:3.55,hold:6,task:'desk'},
    {x:6.0,z:1.2,hold:0},
    {x:6.0,z:-3.2,hold:0},
    {x:7.25,z:-3.3,hold:6,task:'records'},
    {x:5.5,z:-5.3,hold:0},
    {x:0,z:-5.3,hold:0},
    {x:-5.65,z:-5.3,hold:0},
    {x:-5.75,z:-5.4,hold:8,task:'books'},
    {x:-5.65,z:-5.3,hold:0},
    {x:0,z:-5.3,hold:0},
    {x:5.5,z:-5.3,hold:0},
    {x:6.0,z:-3.2,hold:0},
    {x:6.0,z:1.2,hold:0},
    {x:7.2,z:3.55,hold:5,task:'desk'}
   ];
   const legs=[];let duration=0;
   for(let i=0;i<workStops.length;i++){
    const p=workStops[i],next=workStops[i+1];
    if(p.hold){legs.push({a:p,b:p,start:duration,len:p.hold,task:p.task});duration+=p.hold;}
    if(next){const len=Math.hypot(next.x-p.x,next.z-p.z)/1.45;legs.push({a:p,b:next,start:duration,len});duration+=len;}
   }
   const elapsed=(time*.001)%duration;
   const leg=legs.find(l=>elapsed>=l.start&&elapsed<l.start+l.len)||legs[0];
   const u=Math.max(0,Math.min(1,(elapsed-leg.start)/leg.len));
   const moving=leg.a!==leg.b;
   const smooth=u*u*(3-2*u);
   guide.position.set(leg.a.x+(leg.b.x-leg.a.x)*smooth,moving?Math.abs(Math.sin(time*.009))*.025:0,leg.a.z+(leg.b.z-leg.a.z)*smooth);
   if(moving)guide.rotation.y=Math.atan2(leg.b.x-leg.a.x,leg.b.z-leg.a.z);
   else if(leg.task==='books')guide.rotation.y=Math.PI;
   else if(leg.task==='records')guide.rotation.y=Math.PI/2;
   else guide.rotation.y=-.35;
   // Working gestures: slight body lean/arm movements when organizing, never a teleport.
   if(!moving){guide.rotation.z=Math.sin(time*.003)*.028;}
   else guide.rotation.z=0;
   // Keep the staff's visible clickable label close as she moves.
   const staffLabel=labels.find(o=>o.userData.medicalAction==='staff');
   if(staffLabel){staffLabel.position.x=guide.position.x;staffLabel.position.z=guide.position.z+.1;}
   if(staffNameLabel){staffNameLabel.position.x=guide.position.x;staffNameLabel.position.y=guide.position.y+3.6;staffNameLabel.position.z=guide.position.z+.1;}

  }
  for(let k=0;k<labels.length;k++)labels[k].position.y=labels[k].userData.baseY+Math.sin(time*.0015+k)*.075;
   if(time-last<55)return;last=time;
   wyDrawXray(time);
  ctx.fillStyle='#071c29';ctx.fillRect(0,0,640,256);
  ctx.strokeStyle='rgba(80,178,151,.16)';ctx.lineWidth=1;
  for(let x=0;x<640;x+=32){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,256);ctx.stroke()}
  for(let y=0;y<256;y+=32){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(640,y);ctx.stroke()}
  ctx.fillStyle='#b6f3dc';ctx.font='bold 26px WYRound,sans-serif';ctx.fillText('HR 72 BPM',20,36);
  ctx.strokeStyle='#67edaf';ctx.lineWidth=3;ctx.beginPath();
  for(let x=0;x<640;x+=2){const y=165-spike(x/185-time*.0002)*74;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke();
  ctx.fillStyle='#a9d9d1';ctx.font='16px WYRound,sans-serif';ctx.fillText('WEIYANG | 醫療法律探索展示',20,235);waveTex.needsUpdate=true;
 };
 const spot=new THREE.SpotLight(0xffdfab,1.6,18,Math.PI/4,.6);spot.position.set(0,8,0);spot.target.position.set(0,4.7,-8.5);root.add(spot,spot.target);
 for(const x of [-8,8]){const l=new THREE.PointLight(0xffe5c3,.65,11);l.position.set(x,6.8,-4);root.add(l)}
 // v41: refined real-time 3D medical-law interior; keep all exhibits and guide interactive.
 const v41Ivory=material(0xfffaf1,.08,.34),v41Brass=material(0xf4d49b,.56,.22),v41Deep=material(0x152a43,.18,.4);
 const v41Glow=new THREE.MeshBasicMaterial({color:0xffedca});
 // Architectural wall framing, kept away from original medical logo and ECG screen.
 /* 12-11 B（陳老闆 08:32：線上版那裡是平整的牆）：舊直牆上的框條／壁燈／架子，改成弧牆後會被搬上弧牆浮在玻璃前、書櫃旁（T 字金桿、梯子狀金線）→ 不建立 */

 // No rectangular side-wall panels: circular architecture stays visible.
 // Layered brass and illuminated cornice: no crossbeam across the open-front view.
 box(22.8,.12,.13,v41Brass,0,8.18,-8.63);
 box(22.3,.04,.09,v41Glow,0,8.02,-8.55);
 // The circular crown replaces the former side beams.
 // v44: remove detached gold vertical strips in front of reception. Keep solid curved reception geometry.
 // Gold corner uplights are emissive meshes, not expensive additional realtime lights.
 for(const x of [-10.15,10.15]){
  box(.20,.9,.20,v41Brass,x,1.4,-7.6);
  box(.31,.38,.25,v41Glow,x,1.95,-7.6);
 }
 return {guide,interactionTargets,interactionMap,animation};
}
export function createMedicalExperience(){
  /* v595 二線：舊互動資料（wyZoneData、WY_MED_OPT、WY_MED_BOOK、ecgTree、案例／證據／責任／同意書／聯絡等）已無入口，移除；病歷等五區由 wy-med-records.js、接待櫃檯由 reception-card.js 處理；保留薪水掌門人對話 */
 const el=document.createElement('section');el.id='wyMedicalExperience';
 el.style.cssText='display:none;position:fixed;left:50%;transform:translateX(-50%);bottom:78px;z-index:80;width:min(92vw,440px);background:#FFF9F0;color:#28524D;border:2px solid #C5A875;border-radius:18px;padding:14px;box-shadow:0 14px 36px #14283b66;font:14px/1.6 WYRound,system-ui,sans-serif;max-height:65dvh;overflow-y:auto';
 el.innerHTML='<div class="wy415Brand"><img src="office-logo-256.png" alt="德威陽國際法律事務所官方 Logo"><div><strong>德威陽國際法律事務所</strong><small>WEI &amp; YANG INTERNATIONAL LAW FIRM</small></div></div><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b id="wyMedTitle"></b><button id="wyMedClose" type="button" aria-label="關閉">✕</button></div><p id="wyMedText" style="margin:12px 0"></p><div id="wyMedSvc" style="display:none;margin:0 0 10px;padding:9px 10px;background:#D9EBE1;border:1px solid #9FC1AE;border-left:5px solid #C6A25D;border-radius:10px"><strong style="display:block;font-size:16px;margin-bottom:3px;color:#173F35">德威陽怎麼幫您？</strong><span style="display:block;font-size:13px;font-weight:600;line-height:1.5;color:#1F4A3F"></span></div><div id="wyMedChoices" style="display:grid;gap:7px"></div><small style="display:block;color:#89755b;margin-top:10px">德威陽｜有法度 · 一般法律資訊，個案仍需評估</small>';
 document.body.append(el);
 const title=el.querySelector('#wyMedTitle'),body=el.querySelector('#wyMedText'),choices=el.querySelector('#wyMedChoices');body.style.whiteSpace='pre-line';
 const wySvcBox=el.querySelector('#wyMedSvc');
  function wySvcHide(){wySvcBox.style.display='none'}
 el.querySelector('#wyMedClose').onclick=()=>el.style.display='none';
 function button(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='width:100%;text-align:left;background:#F0F3EC;border:1px solid #BAC9B9;border-radius:10px;padding:10px 12px;color:#28524D;font-weight:600;cursor:pointer';b.onclick=()=>{wySvcHide();fn();};choices.append(b);}
 const staffStories=[["薪水掌門人｜醫療島趣味對話", "病歷、收據、同意書我都分類好了！醫療爭議最怕的不是資料多，是資料突然找不到。"], ["薪水掌門人｜醫療島趣味對話", "有人說簽了同意書醫院就一定沒責任？那我簽加薪單，薪水也會自動變多嗎？"], ["薪水掌門人｜醫療島趣味對話", "醫療時間軸排好之後，我的強迫症終於可以休息五分鐘。"], ["薪水掌門人｜醫療島趣味對話", "收據一張都別亂丟！薪水掌門人最怕報帳少一張，醫療爭議也一樣。"], ["薪水掌門人｜醫療島趣味對話", "病歷不是偵探小說，關鍵日期和處置內容最好一頁一頁核對。"], ["薪水掌門人｜醫療島趣味對話", "醫師說明聽不懂？先問清楚再決定，這不是考試不能發問！"], ["薪水掌門人｜醫療島趣味對話", "醫療同意書不是魔法護身符，簽了也不代表所有問題都解決。"], ["薪水掌門人｜醫療島趣味對話", "有人說檢查報告看不懂，我說先留著，別把重要證據當廢紙！"], ["薪水掌門人｜醫療島趣味對話", "醫療糾紛協商最怕雙方只記得情緒，忘記把事情經過寫清楚。"], ["薪水掌門人｜醫療島趣味對話", "病歷申請有流程，別急著說資料不見了，先確認申請與交付紀錄。"], ["薪水掌門人｜醫療島趣味對話", "醫療鑑定不是按一下按鈕就出結果，資料完整才比較有得討論。"], ["薪水掌門人｜醫療島趣味對話", "有人問我醫療糾紛要先做什麼？先整理文件，不是先整理怒氣。"], ["薪水掌門人｜醫療島趣味對話", "心電圖事件回放看得我緊張，幸好今天不用核對三十張發票。"], ["薪水掌門人｜醫療島趣味對話", "治療前後的照片有日期嗎？證據也需要自己的時間表。"], ["薪水掌門人｜醫療島趣味對話", "病歷上寫的時間和記憶不同？先查證，不要直接猜結論。"], ["薪水掌門人｜醫療島趣味對話", "同意書字很多沒錯，但不能像月底帳單一樣直接滑到底。"], ["薪水掌門人｜醫療島趣味對話", "醫療爭議不是誰聲音大誰就贏，資料和專業判斷才重要。"], ["薪水掌門人｜醫療島趣味對話", "檢查報告請收好，這可是醫療島的尋寶線索！"], ["薪水掌門人｜醫療島趣味對話", "醫療費用明細我最會看，但醫療責任還是要交給專業判斷。"], ["薪水掌門人｜醫療島趣味對話", "有人問病歷能不能只拍一張？我說完整資料比較不容易漏重點。"], ["薪水掌門人｜醫療島趣味對話", "手術前說明和術後紀錄要分開整理，不然我這個掌門人會眼花。"], ["薪水掌門人｜醫療島趣味對話", "遇到醫療問題，先記下日期、症狀與溝通內容，別只靠回憶。"], ["薪水掌門人｜醫療島趣味對話", "醫療島的X光區不是照出誰在說謊，是幫大家理解鑑定問題。"], ["薪水掌門人｜醫療島趣味對話", "協商前把訴求寫清楚，才不會談了半天還不知道要談什麼。"], ["薪水掌門人｜醫療島趣味對話", "有人說沒有收據沒關係，我的報帳雷達立刻響起來了！"], ["薪水掌門人｜醫療島趣味對話", "病歷影本要保管好，原始紀錄與取得日期也要留意。"], ["薪水掌門人｜醫療島趣味對話", "告知同意不是簽名比賽，重點還包括實際說明了什麼。"], ["薪水掌門人｜醫療島趣味對話", "醫療法律遊戲選錯可以重來，真實決定可要先問清楚。"], ["薪水掌門人｜醫療島趣味對話", "病歷、檢查、費用、溝通四大類，我的資料夾終於整整齊齊！"], ["薪水掌門人｜醫療島趣味對話", "薪水掌門人提醒：醫療爭議先留證據，再討論怎麼處理。"]];;let staffStoryIndex=0;
 function staffStory(){el.classList.add('wyStaffCompact');const i=(staffStoryIndex+staffStories.length)%staffStories.length;title.textContent=staffStories[i][0];body.textContent=staffStories[i][1];choices.replaceChildren();button('← 上一則',()=>{staffStoryIndex--;staffStory()});button('下一則 →',()=>{staffStoryIndex++;staffStory()});button('返回',()=>el.style.display='none');}
  return {show(){el.style.display='none'},open(action='staff'){wySvcHide();if(action!=='staff'){el.style.display='none';return}el.classList.add('wyStaffCompact');staffStory();el.style.display='block'},hide(){el.style.display='none'}};
}
