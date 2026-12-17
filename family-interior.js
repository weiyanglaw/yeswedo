// WEIYANG Family Island v63 — intentionally simple, mobile-friendly low-poly scene.
export function createFamilyInterior(scene, THREE, makeStaffChibi){
 const root=new THREE.Group();root.name='FamilyOpenPlan';scene.add(root);
 const mat=(c)=>new THREE.MeshStandardMaterial({color:c,roughness:.82});
 const cream=mat('#F7F0E5'),pink=mat('#D9B6B9'),blush=mat('#F4DFE4'),wine=mat('#773D49'),gold=mat('#D5B77A'),wood=mat('#B89B80'),walnut=mat('#9C7557'),white=mat('#FFF8F7'),sage=mat('#B7C7B2');
 const targets=[];
 function box(w,h,d,x,y,z,m,action){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);root.add(o);if(action){o.userData.familyAction=action;targets.push(o);}return o;}
 function cyl(r,h,x,y,z,m){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,16),m);o.position.set(x,y,z);root.add(o);return o;}
 function sphere(r,x,y,z,m){const o=new THREE.Mesh(new THREE.SphereGeometry(r,12,8),m);o.position.set(x,y,z);root.add(o);return o;}
 // Flat, uninterrupted floor. NO stairs, slopes, inner rooms or partitions.
 box(23.5,.2,19.9,0,-.12,0.7,mat('#D9C4A8'));/* 12-13 地板近端延長 floorext（陳老闆 06:23）：家事館地板近端 z+ 外推 1.4 米 */
 // Simple window frames along existing outer walls.
 for(const x of [-8,8]){box(2.5,3,.1,x,5,-8.9,wood);box(2.25,2.7,.13,x,5,-8.82,mat('#DCEAF0'));box(.09,2.7,.16,x,5,-8.72,cream);box(2.25,.09,.16,x,5,-8.72,cream);}
 for(const z of [-4.5,4.5]){for(const x of [-11.65,11.65]){box(.12,2.9,2.1,x,4.8,z,wood);box(.14,2.6,1.9,x,4.8,z,mat('#DCEAF0'));}}
 // Burgundy branded feature is attached directly to the EXISTING rear wall, no new partition.
 box(6.2,5.2,.14,0,5.35,-8.94,wine);box(6.35,.10,.22,0,7.96,-8.83,gold);box(6.35,.10,.22,0,2.75,-8.83,gold);
 // Exact original logo texture loaded from bundled file; not redrawn.
 const loader=new THREE.TextureLoader();loader.load('./office-logo-1280.png',tex=>{tex.colorSpace=THREE.SRGBColorSpace;const p=new THREE.Mesh(new THREE.PlaneGeometry(3.7,3.7),new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide,depthWrite:false}));p.position.set(0,5.3,-8.82);p.renderOrder=1;/* 12-07 陳老闆：第二次進館 Logo 被後面板子蓋掉 → Logo 固定最後畫，永遠在板子前面 */p.userData.familyAction='logo';targets.push(p);root.add(p);});
 // v94: same light-background / dark-text '認識德威陽' brand sign as Medical Island.
 const aboutCanvas=document.createElement('canvas');aboutCanvas.width=960;aboutCanvas.height=180;
 const ac=aboutCanvas.getContext('2d');ac.fillStyle='#FFF8ED';ac.beginPath();ac.roundRect(7,7,946,166,25);ac.fill();ac.strokeStyle='#D5B77A';ac.lineWidth=10;ac.stroke();
 ac.fillStyle='#214A4B';ac.font='bold 85px WYRound,sans-serif';ac.textAlign='center';ac.textBaseline='middle';ac.fillText('認識德威陽',480,92);
 const aboutTexture=new THREE.CanvasTexture(aboutCanvas);aboutTexture.colorSpace=THREE.SRGBColorSpace;
 const aboutSign=new THREE.Sprite(new THREE.SpriteMaterial({map:aboutTexture,transparent:true,depthTest:false,depthWrite:false}));
 aboutSign.position.set(0,10.20,-8.45);aboutSign.scale.set(5.5,1.03,1);aboutSign.renderOrder=100;aboutSign.userData.familyAction='logo';root.add(aboutSign);targets.push(aboutSign);
 // Marriage kitchen, left rear.
 box(8,.25,1.5,-7.0,.9,-7.8,cream);for(const x of [-10,-8,-6,-4.4])box(1.7,2.3,1,-x+(-14),2.4,-8.1,cream);
 box(5.4,1.45,2.35,-6.6,.73,-3.7,pink,'kitchen');box(5.7,.18,2.55,-6.6,1.54,-3.7,white,'kitchen');
 /* 12-16 陳老闆：吧台高腳椅跟沙發尾端之間太窄走不過去 → 椅子往吧台靠 0.35 米，留出走道 */for(const x of [-8,-6.6,-5.2]){cyl(.43,.4,x,.55,-2.05,wood);box(.85,.12,.75,x,.84,-2.05,white);box(.85,.85,.12,x,1.22,-1.71,cream);}
 // Sink and hob make the kitchen recognisable.
 box(1.2,.035,.7,-7.9,1.66,-3.7,wood);cyl(.12,.35,-8.1,1.9,-3.8,gold);
 for(const x of [-5.7,-5.1])cyl(.24,.035,x,1.66,-3.7,walnut);
 for(const x of [-9.6,-7.9,-6.2,-4.5])box(.08,.4,.08,x,2.35,-7.5,gold);
 // Children: simple toy box, rug and blocks.
 box(6.5,.06,5.1,7.2,.04,-4.6,blush);box(2.9,1.65,2.15,6.9,.85,-4.8,pink,'child');box(3.1,.19,2.35,6.9,1.76,-4.8,cream,'child');
 for(const [x,z,m] of [[5.5,-2.9,gold],[8.8,-3.3,sage],[8.4,-6.4,wood]])box(.65,.65,.65,x,.4,z,m);
 // Toy-chest handle and large teddy bear.
 box(.85,.14,.09,6.9,1.25,-3.59,gold);
 sphere(.7,9.15,1.15,-6.1,wood);sphere(.54,9.15,2.03,-6.1,wood);
 sphere(.22,8.77,2.47,-6.12,wood);sphere(.22,9.53,2.47,-6.12,wood);
 sphere(.11,9.0,2.09,-5.62,walnut);sphere(.11,9.32,2.09,-5.62,walnut);
 // v67: tall inheritance library and adjacent writing desk, replacing the low console.
 const libraryWood=mat('#74505B'),bookPaper=mat('#F1E5D7'),bookNavy=mat('#344D68');
  // v73: bookshelf against LEFT wall when facing rear WEIYANG logo; books face into room.
  // Local bookshelf is rotated +90 degrees around Y, placing its visible front toward +X.
  const heritageShelf=new THREE.Group();heritageShelf.position.set(-10.80,0,6.15);heritageShelf.rotation.y=Math.PI/2;root.add(heritageShelf);
  const shelfBox=(w,h,d,x,y,z,m,action)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);heritageShelf.add(o);if(action){o.userData.familyAction=action;targets.push(o);}return o;};
  shelfBox(4.9,5.25,.85,0,2.66,0,libraryWood,'heritage');
  for(const y of [.50,1.65,2.8,3.95,5.05])shelfBox(4.75,.13,1.03,0,y,.04,gold,'heritage');
  for(let shelf=0;shelf<4;shelf++)for(let i=0;i<9;i++){
    const x=-2.0+i*.48,yy=.76+shelf*1.13;
    shelfBox(.28,.68+(i%3)*.11,.66,x,yy,.24,i%3===0?wine:i%3===1?bookPaper:bookNavy,'heritage');
    shelfBox(.04,.50,.69,x+.07,yy,.25,gold);
  }
  heritageShelf.traverse(o=>{if(o.isMesh){o.userData.wyNoOcc=1;const p=o.geometry.parameters;if(p&&p.width>4)o.userData.wyNoMerge=1}});/* 12-17 15:4x 陳老闆（家庭島走路時書櫃一下深色一下變成空架子）：書櫃本體跟房間其他同色家具被合成一大塊，鏡頭轉動時整塊被「擋住人物就變淡」誤判 → 書櫃本體與層板不合併、不參與變淡（書櫃靠牆，不會擋到人） */
 // v408: refined heirloom writing desk, preserving the original location and interaction.
 const brass=mat('#D9B982'),ivory=mat('#FFF7ED'),burgundy=mat('#813E50'),rosewood=mat('#6D3949');
 function roundedSlab(w,d,r,thickness,x,y,z,m,action){
   const sh=new THREE.Shape();sh.moveTo(-w/2+r,-d/2);sh.lineTo(w/2-r,-d/2);sh.quadraticCurveTo(w/2,-d/2,w/2,-d/2+r);sh.lineTo(w/2,d/2-r);sh.quadraticCurveTo(w/2,d/2,w/2-r,d/2);sh.lineTo(-w/2+r,d/2);sh.quadraticCurveTo(-w/2,d/2,-w/2,d/2-r);sh.lineTo(-w/2,-d/2+r);sh.quadraticCurveTo(-w/2,-d/2,-w/2+r,-d/2);
   const mesh=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:thickness,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.035,bevelThickness:.025,curveSegments:5}),m);
   mesh.rotation.x=-Math.PI/2;mesh.position.set(x,y,z);root.add(mesh);if(action){mesh.userData.familyAction=action;targets.push(mesh);}return mesh;
 }
 roundedSlab(3.55,1.80,.22,.14,-6.05,1.34,5.35,brass,'familyFun');
 roundedSlab(3.40,1.66,.21,.13,-6.05,1.47,5.35,ivory,'familyFun');
 for(const x of [-7.48,-4.62])for(const z of [4.76,5.94]){box(.16,1.28,.16,x,.65,z,rosewood);box(.21,.055,.21,x,1.13,z,brass);}
 // A recognizable writing surface: large document, fountain pen and warm brass desk lamp.
 roundedSlab(1.20,.80,.06,.026,-6.45,1.66,5.28,bookPaper,'familyFun');
 for(let j=0;j<4;j++)box(.82,.013,.025,-6.45,1.71,5.08+j*.15,libraryWood);
 const pen=box(.055,.05,.83,-5.25,1.72,5.19,bookNavy);pen.rotation.y=-.22;
 box(.08,.04,.14,-5.35,1.72,4.83,brass);
 // Upholstered reading chair faces the desk rather than the outer wall.
 roundedSlab(1.35,1.10,.20,.16,-5.90,.66,3.65,burgundy,'familyFun');
 for(const x of [-6.37,-5.43])for(const z of [3.22,4.08])box(.11,.59,.11,x,.29,z,rosewood);
 box(1.32,1.35,.23,-5.90,1.37,3.15,burgundy,'familyFun');
 box(1.15,.16,.20,-5.90,1.92,3.28,brass);
 // v426: keep visitor-facing (+Z) upholstered chair and approved luxury desk; add premium inset.
 box(1.05,.92,.035,-5.90,1.37,3.285,mat('#A75F73'),'familyFun');
 // v416: luxury desk architectural face, drawer fronts, fluted side panels and champagne handles.
 const deskLuxury=mat('#67404A'),deskIvory=mat('#FFF5E9'),deskGold=mat('#D4AD71');
 box(3.12,.54,.15,-6.05,1.02,6.13,deskLuxury,'familyFun');
 for(const x of [-6.93,-6.05,-5.17]){
   box(.76,.34,.055,x,1.02,6.23,deskIvory,'familyFun');
   box(.39,.038,.075,x,1.03,6.28,deskGold,'familyFun');
 }
 for(const x of [-7.48,-4.62]){
   box(.25,1.02,.12,x,.64,6.02,deskGold,'familyFun');
   for(let k=0;k<3;k++)box(.055,.73,.085,x+(k-1)*.065,.64,6.12,deskLuxury,'familyFun');
 }
 roundedSlab(1.28,.73,.11,.045,-6.42,1.74,5.35,burgundy,'familyFun');
 // Visitor-facing luxury front: layered champagne trim and raised central relief.
 box(3.25,.10,.10,-6.05,1.28,6.27,deskGold,'familyFun');
 box(3.20,.10,.10,-6.05,.72,6.27,deskGold,'familyFun');
 box(1.00,.32,.085,-6.05,1.03,6.33,deskLuxury,'familyFun');
 box(.92,.045,.09,-6.05,1.19,6.39,deskGold,'familyFun');
 for(const x of [-7.42,-4.68])box(.11,1.06,.11,x,.71,6.17,deskGold,'familyFun');
 // Leather desk pad with a gold accent; desk stays in its approved location.
 // v67: oversized legible rotary telephone, with receiver and dial facing the visitor.
 box(3.6,1.14,2.8,8.1,.57,4.9,cream,'protect');
 box(2.7,.20,2.0,8.1,1.23,4.9,white,'protect');
 const phoneShell=box(2.40,.72,1.48,8.1,1.66,4.75,wine,'protect');
 box(2.05,.14,1.28,8.1,2.04,4.75,mat('#A65C70'),'protect');
 // Dial disk stands vertically at the front, with ten contrasting finger holes.
 const dial=cyl(.64,.09,8.1,1.72,3.93,bookPaper);dial.rotation.x=Math.PI/2;dial.userData.familyAction='protect';targets.push(dial);
 const dialCore=cyl(.22,.11,8.1,1.72,3.86,gold);dialCore.rotation.x=Math.PI/2;
 for(let k=0;k<10;k++){const a=k*Math.PI*2/10;
   sphere(.088,8.1+Math.cos(a)*.43,1.72+Math.sin(a)*.43,3.82,wine);
 }
 // Curved handset built from a segmented 3D tube, not an unrecognisable rectangular bar.
 const pts=[];for(let i=0;i<=12;i++){const t=i/12;pts.push(new THREE.Vector3(7.0+2.2*t,2.60+.35*Math.sin(Math.PI*t),4.65));}
 const handset=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),20,.16,9,false),wine);root.add(handset);handset.userData.familyAction='protect';targets.push(handset);
 for(const x of [7.0,9.2]){const cup=cyl(.33,.38,x,2.47,4.65,wine);cup.userData.familyAction='protect';targets.push(cup);}
 // v408: luxurious family-room L sofa, facing an elevated oval coffee table.
 // Keep the original footprint, central aisle and 'sofa' interaction intact.
 box(8.8,.06,6.3,0,.06,1.7,blush);
 // Deep upholstered seats and generously padded back cushions.
 roundedSlab(6.85,1.78,.28,.23,-.70,1.18,.75,ivory,'sofa');
 roundedSlab(1.80,4.35,.27,.23,3.37,1.18,2.05,ivory,'sofa');
 box(6.85,1.23,.48,-.70,1.50,-.12,burgundy,'sofa');
 box(.48,1.23,4.35,4.13,1.50,2.05,burgundy,'sofa');
 // Cushioned burgundy armrests at the exposed ends.
 box(.50,1.02,1.90,-4.22,1.22,.76,burgundy,'sofa');
 box(1.78,1.02,.50,3.38,1.22,4.26,burgundy,'sofa');
 for(const x of [-2.94,-1.30,.34,1.98]){
   const cushion=box(1.47,.34,1.43,x,1.43,.72,ivory,'sofa');
   const back=box(1.45,.88,.29,x,1.98,-.01,cream,'sofa');back.rotation.x=-.10;
 }
 for(const z of [1.45,2.83,3.55])box(.30,.83,1.06,3.97,1.93,z,cream,'sofa');
 // Accent cushions: burgundy and dusty rose, intentionally restrained.
 for(const [x,z,m] of [[-2.9,.55,burgundy],[-.9,.57,pink],[3.35,2.7,burgundy]]){
   const pillow=box(.72,.46,.20,x,1.83,z,m,'sofa');pillow.rotation.z=.12;
 }
 // Raised oval champagne-gold rimmed coffee table, clearly above floor level.
 const tableBase=cyl(.53,.55,-.40,.38,3.23,rosewood);
 const tableFoot=cyl(.85,.10,-.40,.10,3.23,brass);
 const tableTop=cyl(1.28,.13,-.40,.75,3.23,brass);tableTop.scale.set(1.25,1,.82);tableTop.userData.familyAction='sofa';targets.push(tableTop);
 const tableSurface=cyl(1.20,.055,-.40,.86,3.23,ivory);tableSurface.scale.set(1.25,1,.82);
 // EXACT same shared character constructor as the main office, black T-shirt.
 let walkingNpc=null;
 if(makeStaffChibi){const npc=makeStaffChibi({name:'哈姆太郎',kind:'short',skin:'#E9B79D',hair:'#3C302D',top:'#22242A',bottom:'#32333A'});npc.root.position.set(5.4,.05,1.1);root.add(npc.root);walkingNpc=npc.root;npc.root.traverse(o=>{if(o.isMesh){o.userData.familyAction='staff';targets.push(o);}});}
 const boyHit=box(1.7,3.5,1.6,5.4,1.75,1.1,new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),'staff');
 // Floating labels match the medical island canvas resolution, font and dimensions.
 // v66: furniture details intentionally made from light-weight low-poly shapes.
 // Visible stove, hood, utensils and wall cabinets.
 box(2.1,.16,1.2,-5.6,1.67,-3.8,walnut);
 for(const x of [-6.2,-5.0])for(const z of [-4.2,-3.4]){cyl(.26,.025,x,1.77,z,wine);cyl(.16,.03,x,1.80,z,gold);}
 box(2.6,.32,1.25,-6.2,6.1,-8.1,cream);box(2.3,.18,1.1,-6.2,5.75,-8.1,gold);
 for(const x of [-9.4,-7.4,-5.4]){box(1.75,1.4,.65,x,4.25,-8.3,cream);box(.13,.48,.08,x+.62,4.2,-7.92,gold);}
 // Faucet arches over inset dark sink, with a distinct spout.
 box(1.2,.045,.82,-8.15,1.7,-3.75,mat('#899FA1'));
 const faucet=cyl(.055,.72,-8.4,2.02,-3.85,gold);box(.5,.09,.09,-8.2,2.38,-3.85,gold);
 // v67 play zone: recognisable stuffed bunny, teddy, train and toy car.
 const toyBrown=mat('#C6A08B'),toyPink=mat('#F0BFC8'),toyBlue=mat('#7FA9C8');
 function plush(x,z,m,bunny=false){
  sphere(.48,x,.68,z,m);sphere(.42,x,1.42,z,m);
  for(const dx of [-.31,.31]){
   sphere(.20,x+dx,1.77,z,m);sphere(.22,x+dx,.30,z+.08,m);
   sphere(.18,x+dx*.96,.94,z+.05,m);
   sphere(.055,x+dx*.65,1.48,z+.36,walnut);
  }
  sphere(.10,x,1.30,z+.40,walnut);
  if(bunny)for(const dx of [-.25,.25]){const ear=box(.23,.75,.24,x+dx,2.13,z,m);ear.rotation.z=dx>0?-.17:.17;}
 }
 plush(9.1,-6.15,toyBrown);plush(5.3,-6.45,toyPink,true);
 // Car body, windscreen and four clearly visible wheels.
 box(1.32,.38,.76,8.8,.35,-2.65,toyBlue);
 box(.70,.34,.63,8.73,.66,-2.65,white);
 for(const x of [8.32,9.25])for(const z of [-2.22,-3.08]){
  const w=cyl(.23,.14,x,.23,z,walnut);w.rotation.x=Math.PI/2;
 }
 // Three-wagon train with wheels and a distinct locomotive smokestack.
 for(let i=0;i<3;i++){
  const x=5.6+i*.85;
  box(.69,.43,.72,x,.35,-2.55,i===0?wine: i===1?gold:toyBlue);
  for(const z of [-2.16,-2.94]){const w=cyl(.15,.11,x,.17,z,walnut);w.rotation.x=Math.PI/2;}
 }
 cyl(.13,.46,5.6,.82,-2.55,walnut);
 for(const [x,z,m] of [[6.0,-7.5,gold],[6.6,-7.5,sage],[7.2,-7.5,pink]])box(.52,.52,.52,x,.27,z,m);
 // Inheritance writing desk lamp, next to the bookcase.
 const lampStem=cyl(.055,.67,-4.2,1.85,5.25,gold);
 const shade=cyl(.34,.22,-4.2,2.24,5.25,white);
 // v408 upholstery and raised table details are created with the sofa above.
 const labels=[];
 function hint(text,x,y,z,action){
  const canvas=document.createElement('canvas');canvas.width=480;canvas.height=112;
  const c=canvas.getContext('2d');c.fillStyle='rgba(119,61,73,.97)';c.beginPath();c.roundRect(5,5,470,102,36);c.fill();
  c.strokeStyle='#D5B77A';c.lineWidth=6;c.stroke();c.fillStyle='#FFF8F7';c.textAlign='center';c.textBaseline='middle';c.font='bold 39px WYRound,sans-serif';c.fillText(text,240,56,448);
  const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
  const label=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false}));label.position.set(x,y,z);label.scale.set(4.35,1.02,1);label.renderOrder=80;label.userData.familyAction=action;label.userData.baseY=y;root.add(label);targets.push(label);labels.push(label);
 }
 hint('婚姻家事',-6.6,3.0,-3.7,'kitchen');
 hint('親權扶養',7.0,3.25,-4.8,'child');
 hint('遺囑繼承',-9.85,5.9,6.15,'heritage');
 hint('家事保護',8.0,3.7,4.6,'protect');
 hint('趣味接待櫃檯',-6.05,3.20,6.25,'familyFun');
 hint('家庭會議',0,3.15,1.7,'sofa');
 const staffLabelText='哈姆太郎';hint(staffLabelText,4.9,3.45,1.1,'staff');
 // Large invisible tap areas improve mobile touch targeting.
 const invisible=new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false});
 box(7,3.4,3.4,-6.6,1.7,-3.7,invisible,'kitchen');box(4.6,3.1,4.2,7,1.5,-4.8,invisible,'child');box(1.35,5.3,4.6,-10.3,2.65,6.15,invisible,'heritage');box(4.1,3.3,3.1,8,1.7,4.6,invisible,'protect');box(9.5,3.1,6.5,0,1.6,1.7,invisible,'sofa');
 // v67 waypoint walk: traverse clear corridor and stop to work, not spin in place.
 const staffLabel=labels[labels.length-1];
 const route=[[5.4,1.1],[5.4,3.0],[5.0,5.3],[2.0,5.4],[-2.1,5.1],[-2.3,3.6],[.7,3.7],[1.2,5.3],[5.0,5.3],[5.4,3.0]];/* 12-15 06:4x 陳老闆：哈姆太郎走路的頭會穿過沙發椅背（椅背在 x 4.4、z 4.2）→ 路線離沙發 1 米，從椅背外側繞 */
 let nextPoint=1,lastTime=null,pause=0,walkPhase=0;
 function animation(time){
  if(!walkingNpc)return;
  const dt=lastTime===null?0:Math.min(.05,Math.max(0,(time-lastTime)/1000));lastTime=time;
  if(pause>0){pause-=dt;walkingNpc.position.y=.05;}
  else{
   const target=route[nextPoint],dx=target[0]-walkingNpc.position.x,dz=target[1]-walkingNpc.position.z;
   const dist=Math.hypot(dx,dz);
   if(dist<.12){nextPoint=(nextPoint+1)%route.length;pause=1.3;}
   else{
    const step=Math.min(dist,dt*1.1),vx=dx/dist,vz=dz/dist;
    walkingNpc.position.x+=vx*step;walkingNpc.position.z+=vz*step;
    walkingNpc.rotation.y=Math.atan2(vx,vz);walkPhase+=dt*10;
    walkingNpc.position.y=.05+Math.abs(Math.sin(walkPhase))*.055;
   }
  }
  boyHit.position.x=walkingNpc.position.x;boyHit.position.z=walkingNpc.position.z;
  staffLabel.position.x=walkingNpc.position.x;staffLabel.position.z=walkingNpc.position.z;
  staffLabel.position.y=3.45+Math.sin(time*.0018)*.06;
 }
 return {targets,root,labels,animation};
}

export function createFamilyExperience(){
  /* v595 二線：舊題庫 scenarios、WY_FAM_OPT、家庭會議沙發 SOFA、舊接待櫃檯 familyFunLines 已無入口，移除（四區與沙發由 wy-fam-play.js、接待櫃檯由 reception-card.js 處理）；保留哈姆太郎對話 */
 const el=document.createElement('section');el.id='wyFamilyExperience';el.style.cssText='display:none;position:fixed;left:50%;transform:translateX(-50%);bottom:78px;z-index:85;width:min(92vw,440px);max-height:68dvh;overflow-y:auto;background:#F4DFE4;color:#713F4C;border:2px solid #D2AD77;border-radius:18px;padding:14px;box-shadow:0 15px 38px #33212b66;font:14px/1.6 WYRound,system-ui,sans-serif';
 el.innerHTML='<div class="wy415Brand"><img src="office-logo-256.png" alt="德威陽國際法律事務所官方 Logo"><div><strong>德威陽國際法律事務所</strong><small>WEI &amp; YANG INTERNATIONAL LAW FIRM</small></div></div><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b id="wyFamilyTitle"></b><button id="wyFamilyClose" aria-label="關閉">✕</button></div><p id="wyFamilyBody" style="margin:12px 0"></p><div id="wyFamSvc" style="display:none;margin:0 0 10px;padding:9px 10px;background:#F3D3DC;border:1px solid #D9A3B2;border-left:5px solid #C6A25D;border-radius:10px"><strong style="display:block;font-size:16px;margin-bottom:3px;color:#5A1F30">德威陽怎麼幫您？</strong><span style="display:block;font-size:13px;font-weight:600;line-height:1.5;color:#6B2A3C"></span></div><div id="wyFamilyChoices" style="display:grid;gap:7px"></div><small style="display:block;margin-top:10px;color:#8C6872">德威陽｜有法度・一般法律資訊，個案仍需評估</small>';
 document.body.append(el);const title=el.querySelector('#wyFamilyTitle'),body=el.querySelector('#wyFamilyBody'),choices=el.querySelector('#wyFamilyChoices');
 const wySvcBox=el.querySelector('#wyFamSvc');
  function wySvc(){wySvcBox.style.display='none'}
el.querySelector('#wyFamilyClose').onclick=()=>el.style.display='none';
 function button(label,fn){const b=document.createElement('button');b.textContent=label;b.style.cssText='width:100%;text-align:left;background:#FFF8F7;border:1px solid #DBB8C0;border-radius:10px;padding:10px 12px;color:#713F4C;font-weight:650;cursor:pointer';b.onclick=fn;choices.append(b);}
 const staffLines=[["哈姆太郎｜家庭島趣味對話", "離婚協議說只差簽名，孩子跟誰住卻還沒談？這不是最後一步，是第一關吧！"], ["哈姆太郎｜家庭島趣味對話", "扶養費說好每月支付，卻沒寫日期。難道要等對方心情好才發薪水？"], ["哈姆太郎｜家庭島趣味對話", "有人說結婚十年，所有財產都要對半分。我說先別急著拿計算機！"], ["哈姆太郎｜家庭島趣味對話", "探視時間只寫「有空再約」，這比約同事聚餐還難敲時間！"], ["哈姆太郎｜家庭島趣味對話", "離婚協議不是願望清單，寫得越清楚，日後越不容易吵架。"], ["哈姆太郎｜家庭島趣味對話", "遺囑不是寫一句「全部給我最愛的人」就能直接過關喔！"], ["哈姆太郎｜家庭島趣味對話", "有人問口頭答應送房子算不算？房子可不是傳訊息按個愛心就送出去了。"], ["哈姆太郎｜家庭島趣味對話", "孩子的事情不是大人猜拳決定，還得考慮孩子的最佳利益。"], ["哈姆太郎｜家庭島趣味對話", "扶養費忘了約定支付方式？這題比忘記銀行密碼還麻煩！"], ["哈姆太郎｜家庭島趣味對話", "遺產清單一打開，大家突然都變成超級會算數的人。"], ["哈姆太郎｜家庭島趣味對話", "繼承不是先搶先贏，法律可沒有百貨公司周年慶。"], ["哈姆太郎｜家庭島趣味對話", "有人說分居就自動離婚？婚姻不是手機放著不管就會登出。"], ["哈姆太郎｜家庭島趣味對話", "婚前婚後的財產怎麼算？先把時間軸排好，不是看誰聲音比較大。"], ["哈姆太郎｜家庭島趣味對話", "探視安排寫「雙方自行協調」，結果每次協調都變成辯論賽。"], ["哈姆太郎｜家庭島趣味對話", "遺囑要注意法定形式，不是字寫得漂亮就保證有效。"], ["哈姆太郎｜家庭島趣味對話", "孩子的扶養費不是零用錢，別用「想到再給」來處理。"], ["哈姆太郎｜家庭島趣味對話", "離婚協議最怕四個字：「應該沒事」。後來通常事情很多。"], ["哈姆太郎｜家庭島趣味對話", "家庭法律題目沒有搶答鈴，先看清楚條件再選答案！"], ["哈姆太郎｜家庭島趣味對話", "有人問共同親權是不是什麼都要兩個人同時簽？先看具體約定啦！"], ["哈姆太郎｜家庭島趣味對話", "遺產還沒盤點完，就開始討論怎麼分，這不是先切蛋糕再數人數嗎？"], ["哈姆太郎｜家庭島趣味對話", "親子關係不是靠一張對話截圖就能說清楚，證據要好好整理。"], ["哈姆太郎｜家庭島趣味對話", "離婚協議少寫一條，日後可能多開好多次家庭會議。"], ["哈姆太郎｜家庭島趣味對話", "有人說不想繼承債務，先別慌，期限與程序可要看清楚！"], ["哈姆太郎｜家庭島趣味對話", "財產分配不能只看誰買的，還得確認適用的夫妻財產制度。"], ["哈姆太郎｜家庭島趣味對話", "探視時間要寫得像行事曆，不要寫得像天氣預報。"], ["哈姆太郎｜家庭島趣味對話", "家庭島的婚姻廚房，食譜第一步：把雙方權利義務寫清楚。"], ["哈姆太郎｜家庭島趣味對話", "親權不是獎盃，重點是孩子的生活和照顧安排。"], ["哈姆太郎｜家庭島趣味對話", "有人把遺囑放在神祕抽屜，結果全家先玩尋寶遊戲。"], ["哈姆太郎｜家庭島趣味對話", "扶養費金額談妥很棒，記得連支付日期與方式一起談！"], ["哈姆太郎｜家庭島趣味對話", "哈姆太郎今日提醒：家事問題別只說「我們有共識」，要確認共識是什麼。"]];;let staffIndex=0;
 function staffShow(){el.classList.add('wyStaffCompact');const i=(staffIndex+staffLines.length)%staffLines.length;title.textContent=staffLines[i][0];body.textContent=staffLines[i][1];choices.replaceChildren();button('← 上一則',()=>{staffIndex--;staffShow()});button('下一則 →',()=>{staffIndex++;staffShow()});button('返回',()=>el.style.display='none');}
  function open(action){wySvc();if(action!=='staff'){el.style.display='none';return}el.classList.add('wyStaffCompact');el.style.display='block';staffShow();}
  return {open,hide:()=>el.style.display='none'};
}
