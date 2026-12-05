// WEIYANG medical island — standalone exterior and interior module.
// All medical geometry and interaction live here; castle.js is untouched.
export function createMedicalExterior(group, THREE){
 const ivory=new THREE.MeshStandardMaterial({color:0xfff9ee,roughness:.62});
 const blue=new THREE.MeshStandardMaterial({color:0x5c9ccf,metalness:.18,roughness:.33});
 const gold=new THREE.MeshPhysicalMaterial({color:0xfff0cb,metalness:.24,roughness:.15,clearcoat:1,clearcoatRoughness:.07,emissive:0x000000,emissiveIntensity:0});
 const glass=new THREE.MeshPhysicalMaterial({color:0xc9f1fb,transparent:true,opacity:.91,roughness:.25,metalness:.04,clearcoat:.75,clearcoatRoughness:.1});
 const pink=new THREE.MeshStandardMaterial({color:0xf6d4e3,roughness:.7});
 const add=(geo,mat,x,y,z,parent=group)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);parent.add(o);return o};
 // Modern high-end healthcare pavilion: rounded glass towers, luminous dome, no pagoda roof.
 const silver=new THREE.MeshStandardMaterial({color:0xf8fcff,roughness:.32,metalness:.12});
 const champagne=new THREE.MeshPhysicalMaterial({color:0xffefc9,roughness:.13,metalness:.27,clearcoat:1,clearcoatRoughness:.055,emissive:0x000000,emissiveIntensity:0});
 const teal=new THREE.MeshStandardMaterial({color:0x52b4c4,emissive:0x174a63,emissiveIntensity:.14,roughness:.25});
 const cylinder=(r,h,x,y,z,mat=glass)=>add(new THREE.CylinderGeometry(r,r,h,48),mat,x,y,z);
 cylinder(15.2,.32,0,.19,0,ivory);
 add(new THREE.BoxGeometry(17.5,7.8,11.7),silver,0,4,-1.8);
 add(new THREE.BoxGeometry(18.4,.23,12.3),champagne,0,8,-1.8);
 // Glass drum and elegant transparent hemispherical dome.
 cylinder(5.9,3.7,0,9.95,-1.8);
 add(new THREE.SphereGeometry(5.9,40,24,0,Math.PI*2,0,Math.PI/2),glass,0,11.75,-1.8);
 cylinder(6.08,.24,0,8.1,-1.8,champagne);
 for(let k=0;k<12;k++){const a=k*Math.PI/6;cylinder(.065,3.8,5.88*Math.sin(a),9.95,-1.8+5.88*Math.cos(a),champagne);}
 // Twin contemporary glazed rotundas, intentionally not historic towers.
 for(const side of [-1,1]){
  cylinder(3.05,10.2,side*9.15,5.3,-2.1);
  cylinder(3.22,.22,side*9.15,10.55,-2.1,champagne);
  for(let k=0;k<10;k++){const a=k*Math.PI/5;cylinder(.06,9.6,side*9.15+3.05*Math.sin(a),5.3,-2.1+3.05*Math.cos(a),champagne);}
  // v31: Removed both projecting side entrance slabs (left and right).
 }
 for(const x of [-6.4,-4.1,4.1,6.4]){
  add(new THREE.BoxGeometry(1.75,4.5,.12),glass,x,4.45,4.13);
  add(new THREE.BoxGeometry(.09,4.7,.2),champagne,x-.9,4.45,4.23);
 }
 // v32: Luxury contemporary medical architecture — facade-only details.
 // These accents stay above ground level, outside the entrance and do not add side platforms.
 const darkBlue=new THREE.MeshStandardMaterial({color:0x183c55,metalness:.38,roughness:.32});
 const pearl=new THREE.MeshStandardMaterial({color:0xfdf8f0,metalness:.18,roughness:.3});
 const led=new THREE.MeshPhysicalMaterial({color:0xf3dfb2,metalness:.34,roughness:.27,clearcoat:.6});
 // Layered champagne-gold parapet and warm light line make the silhouette more architectural.
 for(const y of [7.77,8.16]){
  add(new THREE.BoxGeometry(18.6,.075,.12),y===7.77?gold:led,0,y,4.09);
  add(new THREE.BoxGeometry(.12,.075,12.3),y===7.77?gold:led,-9.12,y,-1.8);
  add(new THREE.BoxGeometry(.12,.075,12.3),y===7.77?gold:led,9.12,y,-1.8);
 }
 // Vertical bronze fins, flush with the upper front facade and away from the central door/logo.
 for(const side of [-1,1]){
  for(let j=0;j<4;j++){
   const x=side*(6.65+j*.57);
   add(new THREE.BoxGeometry(.075,2.15,.20),champagne,x,6.85,4.22);
  }
  // Elegant navy feature panels above the left/right window bays.
  add(new THREE.BoxGeometry(2.45,.45,.09),darkBlue,side*5.25,7.44,4.20);
  add(new THREE.BoxGeometry(2.22,.045,.12),led,side*5.25,7.13,4.27);
 }
 // A thin floating entry canopy, high above the pedestrian path (no support columns).
 add(new THREE.BoxGeometry(6.95,.17,1.25),pearl,0,6.35,4.83);
 add(new THREE.BoxGeometry(7.15,.075,1.34),champagne,0,6.48,4.83);
 add(new THREE.BoxGeometry(6.35,.045,.09),led,0,6.23,5.47);
 // Additional concentric crown bands and tiny lights on both glazed rotundas.
 for(const side of [-1,1]){
  const cx=side*9.15;
  for(const y of [9.68,10.35]){
   const ring=add(new THREE.TorusGeometry(3.13,.052,8,56),champagne,cx,y,-2.1);
   ring.rotation.x=Math.PI/2;
  }
  for(let k=0;k<8;k++){
   const a=k*Math.PI/4;
   add(new THREE.SphereGeometry(.095,8,6),led,cx+3.12*Math.sin(a),10.15,-2.1+3.12*Math.cos(a));
  }
 }
 // Luminous glass dome ribs and a restrained crown, preserving the original dome geometry.
 add(new THREE.CylinderGeometry(.64,.79,.25,32),champagne,0,17.62,-1.8);
 add(new THREE.SphereGeometry(.23,12,8),led,0,17.88,-1.8);
 // v33: Refined WEIYANG signature facade — intentionally simple low-poly geometry
 // rather than simulated cinematic reflections. These are decorative, not collision objects.
 const warmIvory=new THREE.MeshStandardMaterial({color:0xfff5e6,metalness:.06,roughness:.54});
 const bronze=new THREE.MeshPhysicalMaterial({color:0xffe8bb,metalness:.28,roughness:.16,clearcoat:1,clearcoatRoughness:.07,emissive:0x000000,emissiveIntensity:0});
 const coolGlass=new THREE.MeshPhysicalMaterial({color:0xb9ecf6,transparent:true,opacity:.86,roughness:.23,metalness:.04,clearcoat:.7,clearcoatRoughness:.09,depthWrite:false});
 const softLight=new THREE.MeshPhysicalMaterial({color:0xf2e5ca,metalness:.26,roughness:.28,clearcoat:.65});
 // True dome meridians: arched ribs hugging the existing hemisphere, not straight posts.
 for(let k=0;k<12;k++){
  const a=k*Math.PI/6,pts=[];
  for(let j=0;j<=18;j++){
   const t=(j/18)*Math.PI/2;
   pts.push(new THREE.Vector3(5.96*Math.sin(t)*Math.sin(a),11.75+5.96*Math.cos(t),-1.8+5.96*Math.sin(t)*Math.cos(a)));
  }
  const rib=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,.075,6,false),bronze);
  group.add(rib);
 }
 // v34: subtle directional highlight along select dome ribs. These thin ivory-gold
 // highlights remain visible on mobile even without an environment reflection map.
 const goldGlint=new THREE.MeshBasicMaterial({color:0xfff5d7,transparent:true,opacity:.65,depthWrite:false});
 for(const k of [1,3,5,7,9,11]){
  const a=k*Math.PI/6,pts=[];
  for(let j=0;j<=18;j++){
   const t=j/18*Math.PI/2;
   pts.push(new THREE.Vector3(5.99*Math.sin(t)*Math.sin(a),11.75+5.99*Math.cos(t),-1.8+5.99*Math.sin(t)*Math.cos(a)));
  }
  group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,.018,5,false),goldGlint));
 }
 // v35: stronger, controlled highlight strips that are visible in the existing
 // pastel Three.js renderer even without an HDR environment map. These are
 // thin decorative meshes, not additional obstacles or structural geometry.
 const brightHighlight=new THREE.MeshBasicMaterial({color:0xfff8df,transparent:true,opacity:.88,depthWrite:false,side:THREE.DoubleSide});
 const softHighlight=new THREE.MeshBasicMaterial({color:0xffe6ae,transparent:true,opacity:.52,depthWrite:false,side:THREE.DoubleSide});
 // More prominent glints along the sun-facing half of the dome ribs.
 for(const k of [0,2,4,6,8,10]){
  const a=k*Math.PI/6,pts=[];
  for(let j=0;j<=22;j++){
   const t=j/22*Math.PI/2;
   pts.push(new THREE.Vector3(6.065*Math.sin(t)*Math.sin(a),11.75+6.065*Math.cos(t),-1.8+6.065*Math.sin(t)*Math.cos(a)));
  }
  group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),30,.031,5,false),brightHighlight));
 }
 // Slim reflective vertical edges on the glass towers; no extra platforms.
 for(const side of [-1,1]){
  const cx=side*9.15;
  for(const a of [.42,1.46,2.62]){
   const x=cx+3.085*Math.sin(a),z=-2.1+3.085*Math.cos(a);
   add(new THREE.CylinderGeometry(.025,.025,8.8,7),brightHighlight,x,5.3,z);
  }
  for(const y of [10.59,10.76]){
   const ring=add(new THREE.TorusGeometry(3.23,.036,6,64),brightHighlight,cx,y,-2.1);
   ring.rotation.x=Math.PI/2;
  }
 }
 // A subtle front-facing reflection line on the entrance canopy.
 add(new THREE.BoxGeometry(7.3,.037,.045),brightHighlight,0,6.72,5.56);
 // A pair of broad, translucent vertical reflection panels on the glass drum.
 for(const x of [-2.0,2.0]){
  const pane=add(new THREE.BoxGeometry(.22,2.5,.035),softHighlight,x,9.9,4.02);
  pane.renderOrder=2;
 }
 // Delicate crown rings, horizontal detail at glass dome base.
 for(const [r,y] of [[6.02,11.75],[5.73,12.85]]){
  const ring=add(new THREE.TorusGeometry(r,.075,8,64),champagne,0,y,-1.8);
  ring.rotation.x=Math.PI/2;
 }
 // Layered, well-defined facade with dark inset reveals and ivory/gold trims.
 for(const side of [-1,1]){
  const x=side*7.45;
  add(new THREE.BoxGeometry(2.8,5.2,.15),warmIvory,x,4.85,4.18);
  add(new THREE.BoxGeometry(2.32,4.55,.17),coolGlass,x,4.9,4.30);
  for(const sx of [-1,1])add(new THREE.BoxGeometry(.085,4.65,.18),bronze,x+sx*1.19,4.88,4.43);
  add(new THREE.BoxGeometry(2.6,.12,.18),bronze,x,7.3,4.42);
  add(new THREE.BoxGeometry(2.4,.065,.19),softLight,x,2.65,4.43);
 }
 // Extra fine horizontal rings give the twin towers a finished architectural crown.
 for(const side of [-1,1]){
  const cx=side*9.15;
  const r=add(new THREE.TorusGeometry(3.20,.09,8,64),bronze,cx,10.72,-2.1);
  r.rotation.x=Math.PI/2;
  add(new THREE.CylinderGeometry(2.96,2.96,.11,48),warmIvory,cx,10.78,-2.1);
  add(new THREE.CylinderGeometry(2.55,2.55,.065,48),bronze,cx,10.86,-2.1);
 }
 // A clear floating entry canopy with a subtle inset, no ground-level supports.
 add(new THREE.BoxGeometry(7.65,.11,1.45),warmIvory,0,6.57,4.83);
 add(new THREE.BoxGeometry(7.75,.07,1.53),bronze,0,6.66,4.83);
 add(new THREE.BoxGeometry(6.85,.045,.12),softLight,0,6.43,5.53);
 // Slim fluted pilasters flank the main doorway; keep the 5.7-wide door unobstructed.
 for(const side of [-1,1]){
  for(let j=0;j<3;j++){
   const x=side*(3.25+j*.23);
   add(new THREE.BoxGeometry(.10,4.8,.18),j===0?bronze:champagne,x,3.1,4.52);
  }
  add(new THREE.BoxGeometry(.65,.16,.4),bronze,side*3.5,5.59,4.52);
 }
 // Soft golden detail bands across facade, never across the circular logo.
 for(const x of [-5.2,5.2]){
  add(new THREE.BoxGeometry(2.05,.08,.14),bronze,x,6.25,4.35);
  add(new THREE.BoxGeometry(1.95,.045,.16),softLight,x,6.10,4.37);
 }
 // Broad glazed doorway, unmistakably accessible from the rainbow bridge.
 const door=add(new THREE.BoxGeometry(5.7,5.45,.2),glass,0,2.85,4.24);
 door.userData.medicalDoor=true;
 for(const x of [-2.9,0,2.9])add(new THREE.BoxGeometry(.12,5.6,.26),champagne,x,2.85,4.4);
 add(new THREE.BoxGeometry(6.1,.17,.33),champagne,0,5.69,4.4);
 const cross=(x,y,z,scale)=>{
  add(new THREE.CircleGeometry(.9*scale,32),glass,x,y,z);
  add(new THREE.BoxGeometry(.29*scale,1.1*scale,.12),teal,x,y,z+.12);
  add(new THREE.BoxGeometry(1.1*scale,.29*scale,.12),teal,x,y,z+.12);
 };
 cross(-5.6,7.15,4.25,.9);cross(5.6,7.15,4.25,.9);
 // Flat, unobstructed pedestrian forecourt, no fence across the approach.
 add(new THREE.BoxGeometry(8.5,.14,12),ivory,0,.35,10.2);
 // The medical forecourt has no posts or railings crossing its approach.
 // v26: A single unmistakable round flower garden on the CENTER of the ivory forecourt.
 // The center of the door (x=0, z=4.24) and its walking aisle stay open.
 // All former crescent/parenthesis-shaped planters are removed.
 const foliage=new THREE.MeshStandardMaterial({color:0x47865d,roughness:.85});
 const soil=new THREE.MeshStandardMaterial({color:0x604a3a,roughness:1});
 const blossom=[0xf6a9c8,0xfff9ee,0xe6a7ca,0xf9dce8,0xf7b7b4].map(color=>new THREE.MeshStandardMaterial({color,roughness:.75}));
 const gardenX=7.5,gardenZ=12.4,gardenRadius=2.25;
 // Raised round ivory rim, gold lip and green flower-filled planting surface.
 add(new THREE.CylinderGeometry(gardenRadius,gardenRadius+.15,.52,64),ivory,gardenX,.67,gardenZ);
 add(new THREE.CylinderGeometry(gardenRadius-.19,gardenRadius-.19,.06,64),soil,gardenX,.975,gardenZ);
 add(new THREE.TorusGeometry(gardenRadius,.115,12,72),gold,gardenX,.955,gardenZ).rotation.x=Math.PI/2;
 // A dense carpet of roses, not two thin decorative arcs.
 for(let row=-8;row<=8;row++){
  for(let col=-8;col<=8;col++){
   const dx=col*.285+((row&1)? .142:0),dz=row*.285;
   if(dx*dx+dz*dz>2.04*2.04)continue;
   const n=(row+8)*17+col+8;
   const x=gardenX+dx,z=gardenZ+dz;
   add(new THREE.SphereGeometry(.23,9,7),foliage,x,1.13,z);
   add(new THREE.SphereGeometry(.22,12,9),blossom[((n*7)%5+5)%5],x,1.36+(n%3)*.025,z);
  }
 }
 // Original, unchanged WEIYANG image faces the approach (+Z), in front of facade.
 const tex=new THREE.TextureLoader().load('official-logo.png');tex.colorSpace=THREE.SRGBColorSpace;
 const logoBacking=add(new THREE.CircleGeometry(1.91,64),new THREE.MeshStandardMaterial({color:'#21483F',roughness:.7,side:THREE.DoubleSide,depthTest:true,depthWrite:true}),0,7.3,5.65);
 const crest=add(new THREE.CircleGeometry(1.73,64),new THREE.MeshBasicMaterial({map:new THREE.TextureLoader().load('office-logo-transparent.png'),transparent:true,side:THREE.DoubleSide,depthTest:true,depthWrite:false}),0,7.3,5.70);
 const rim=add(new THREE.TorusGeometry(1.87,.10,12,64),gold,0,7.3,5.66);
 // v127 luxury upgrade: original dome, towers, entry, flower bed, emblem, and collisions preserved.
 // Non-emissive champagne metal with stable pale edge highlights (no glow or brown wash).
 const v127Gold=new THREE.MeshPhysicalMaterial({color:0xdac08a,metalness:.42,roughness:.23,clearcoat:.75,clearcoatRoughness:.15});
 const v127Bright=new THREE.MeshBasicMaterial({color:0xfff4d9});
 const v127Pearl=new THREE.MeshStandardMaterial({color:0xfffbf4,roughness:.38,metalness:.07});
 const v127Blue=new THREE.MeshStandardMaterial({color:0x2468c9,roughness:.57});
 const v127Ice=new THREE.MeshStandardMaterial({color:0x8bcff6,roughness:.52});
 const v127White=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.57});
 const v127Dark=new THREE.MeshStandardMaterial({color:0x135d74,roughness:.48});
 const v127Ring=(r,t,x,y,z,mat=v127Gold)=>{const m=add(new THREE.TorusGeometry(r,t,12,72),mat,x,y,z);m.rotation.x=Math.PI/2;return m;};
 // Dome: stronger metal meridians laid over existing glass; no dome replacement.
 for(let k=0;k<12;k++){
  const a=k*Math.PI/6,pts=[];
  for(let j=0;j<=24;j++){
   const t=j/24*Math.PI/2;
   pts.push(new THREE.Vector3(6.105*Math.sin(t)*Math.sin(a),11.75+6.105*Math.cos(t),-1.8+6.105*Math.sin(t)*Math.cos(a)));
  }
  group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),36,.104,8,false),v127Gold));
 }
 v127Ring(6.13,.135,0,11.76,-1.8);
 // Clear crown silhouette: five large metal petals, not tiny floral noise.
 add(new THREE.CylinderGeometry(.72,.88,.30,24),v127Gold,0,17.72,-1.8);
 for(let k=0;k<5;k++){
  const a=k*Math.PI*2/5;
  const petal=add(new THREE.ConeGeometry(.26,1.15,4),v127Gold,.47*Math.sin(a),18.25,-1.8+.47*Math.cos(a));
  petal.rotation.y=a;
 }
 add(new THREE.SphereGeometry(.19,12,10),v127Bright,0,18.85,-1.8);
 // Bold upper/lower rotunda collars and pearly pilasters: no new towers.
 for(const side of [-1,1]){
  const cx=side*9.15;
  v127Ring(3.28,.16,cx,10.52,-2.1);
  v127Ring(3.22,.11,cx,9.95,-2.1);
  v127Ring(3.14,.12,cx,.65,-2.1);
  for(const a of [0,.92,1.84,2.76,3.68,4.60,5.52]){
   const x=cx+3.08*Math.sin(a),z=-2.1+3.08*Math.cos(a);
   add(new THREE.CylinderGeometry(.115,.115,8.75,10),v127Pearl,x,5.15,z);
   add(new THREE.CylinderGeometry(.045,.045,8.4,8),v127Gold,x+.105,5.15,z+.03);
  }
 }
 // v128: remove the projecting arch entirely: it crossed the original round WEIYANG emblem in oblique views.
 // Preserve the existing emblem, its gold rim and the original doorway.
 // Add luxury only at the flanks, safely outside the emblem's projected silhouette.
 for(const side of [-1,1]){
  // Decorative facade panels are elevated, outside the walking corridor.
  add(new THREE.BoxGeometry(.28,4.55,.26),v127Pearl,side*3.55,3.20,4.59);
  add(new THREE.BoxGeometry(.095,4.34,.30),v127Gold,side*3.73,3.2,4.62);
  add(new THREE.BoxGeometry(.68,.21,.39),v127Gold,side*3.55,5.52,4.60);
 }
 // Two oversized, high-contrast cobalt/ice-blue flower urns to the SIDES of the entry.
 // No trees, bushes, tiny foliage clumps or additional center obstacles.
 for(const side of [-1,1]){
  const x=side*7.75,z=7.95; // v128: symmetrical front-of-building urns, away from bridge landing and central doorway
  add(new THREE.CylinderGeometry(.94,1.16,.24,28),v127Gold,x,.49,z);
  add(new THREE.CylinderGeometry(.51,.65,.49,28),v127Pearl,x,.80,z);
  add(new THREE.CylinderGeometry(1.43,.77,1.30,36),v127Pearl,x,1.53,z);
  v127Ring(1.43,.12,x,2.20,z);
  add(new THREE.SphereGeometry(1.13,20,12),v127Dark,x,2.38,z);
  for(let k=0;k<9;k++){
   const a=k*Math.PI*2/9,r=k%2?.82:1.02;
   const fx=x+r*Math.cos(a),fz=z+r*Math.sin(a);
   const flowerMat=k%3===0?v127Ice:k%3===1?v127Blue:v127White;
   for(let pet=0;pet<5;pet++){
    const pa=pet*Math.PI*2/5;
    add(new THREE.SphereGeometry(.27,12,10),flowerMat,fx+.23*Math.cos(pa),2.95+(k%2)*.24+.23*Math.sin(pa),fz+.12);
   }
   add(new THREE.SphereGeometry(.115,12,10),v127Gold,fx,2.95+(k%2)*.24,fz+.31);
  }
  add(new THREE.SphereGeometry(.57,14,10),v127Blue,x,3.40,z);
 }
 // v128: extra architectural depth WITHOUT light emission or any arch in front of the crest.
 // Broad polished dome-base collar, double stepped tower crowns and ivory-gold flank accents.
 v127Ring(6.23,.23,0,11.61,-1.8);
 v127Ring(6.23,.085,0,11.86,-1.8,v127Bright);
 for(const side of [-1,1]){
   const cx=side*9.15;
   v127Ring(3.34,.19,cx,10.86,-2.1);
   v127Ring(3.35,.075,cx,11.09,-2.1,v127Bright);
   add(new THREE.BoxGeometry(.45,4.7,.27),v127Pearl,side*5.05,4.2,4.47);
   add(new THREE.BoxGeometry(.13,4.48,.30),v127Gold,side*5.34,4.2,4.49);
 }
 // A rigid, premium green banner mounted at the dome apex, with the ACTUAL supplied logo texture.
 // Fixed flat flag: logo remains undistorted; double-sided for view changes.
 const flagPole=add(new THREE.CylinderGeometry(.075,.085,4.3,12),v127Gold,0,20.20,-1.8);
 add(new THREE.SphereGeometry(.20,12,10),v127Gold,0,22.40,-1.8);
 const flagFrame=add(new THREE.BoxGeometry(4.65,2.72,.09),v127Gold,2.35,21.08,-1.8);
 const flagField=add(new THREE.PlaneGeometry(4.35,2.42),new THREE.MeshBasicMaterial({color:0x087b66,side:THREE.DoubleSide}),2.35,21.08,-1.72);
 const flagLogo=add(new THREE.PlaneGeometry(2.18,2.18),new THREE.MeshBasicMaterial({map:new THREE.TextureLoader().load('office-logo-transparent.png'),transparent:true,side:THREE.DoubleSide,depthWrite:false}),2.35,21.08,-1.65);
 flagPole.userData.decorative=true;flagFrame.userData.decorative=true;flagField.userData.decorative=true;flagLogo.userData.decorative=true;
 // Non-emissive metallic rim for the existing logo, preserving both logo image meshes.
 add(new THREE.TorusGeometry(2.05,.11,12,64),v127Gold,0,7.3,5.655);
 // All exterior emblems respect building occlusion; never draw on top of other islands.
 return {door,crest};
}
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
 const curvedWall=material(0xE6E7E0,0,.78),curvedGlass=new THREE.MeshPhysicalMaterial({color:0xD6E9E9,transparent:true,opacity:.28,depthWrite:false,side:THREE.DoubleSide});
 for(let k=0;k<42;k++){
  const a0=-Math.PI*.02+k*(Math.PI*1.87/42),a1=-Math.PI*.02+(k+1)*(Math.PI*1.87/42);
  const mid=(a0+a1)/2;
  // Three.js: angle 0 points toward +Z; leave the front-central door approach open.
  const theta=mid+Math.PI*.57;
  const x=12.5*Math.sin(theta),z=12.5*Math.cos(theta);
  if(z>8.8 && Math.abs(x)<9.0)continue; // v85: wider front opening, shorten both transparent glass arcs and gold trim together
  const arcLen=12.5*(a1-a0)+.055;
  const panel=box(arcLen,7.35,.17,curvedGlass,x,4.0,z);panel.rotation.y=theta;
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
 box(9.2,7.35,.24,material(0x214A4B),0,4.58,-8.90);
 box(8.82,6.97,.10,gold,0,4.58,-8.70);
 box(8.64,6.79,.11,material(0x214A4B),0,4.58,-8.60);
 const tex=new THREE.TextureLoader().load('office-logo-transparent.png');tex.colorSpace=THREE.SRGBColorSpace;
 const seal=add(new THREE.PlaneGeometry(5.3,5.3),new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide,depthWrite:false,depthTest:true}),0,4.85,-8.45);
 seal.renderOrder=15;
 for(const x of [-5.1,5.1]){
  box(.10,6.9,.18,gold,x,4.58,-8.75);
  for(const y of [2.15,4.6,7.05]){
   box(3.7,.09,.18,gold,x<0?-8.0:8.0,y,-8.76);
  }
  if(x<0)box(3.35,5.8,.12,velvet,-8.0,4.65,-8.65);
 }
 // Warm boutique sconces, ceiling coves, and decorative architectural wall ribs.
 for(const x of [-6.2,6.2]){
  box(.24,1.55,.28,gold,x,5.65,-8.35);
  box(.65,.75,.28,lightGold,x,5.65,-8.08);
  const glow=new THREE.PointLight(0xffd9a1,.55,9);glow.position.set(x,5.7,-7.5);root.add(glow);
 }
 for(const x of [-10.9,10.9]){
  box(.075,7.6,.10,gold,x,4.2,-8.98);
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

 for(const x of [-6.4,6.4]){
  const lamp=box(.12,.85,.2,gold,x,5.35,-8.38);
  box(.20,.50,.22,warm,x,5.35,-8.21);
 }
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
 for(const x of [-10.2,10.2]){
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
  c.fillStyle='#e8c78c';c.textAlign='center';c.font='bold 46px sans-serif';c.fillText(title,384,165);
  c.fillStyle='#f8f0e1';c.font='29px sans-serif';c.fillText('輕觸開啟法律探索',384,235);
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;
  const panel=add(new THREE.PlaneGeometry(w-.14,2.0),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}),x,3.15,z+.24);
  register(panel,title==='醫療爭議'?'computer':'computer');
 };
 // v47: more dimensional wall-attached medical evidence cabinet with distinct doors and drawers.
 const evidenceBody=box(2.85,1.95,6.65,material(0xB8D1CA,0,.8),9.75,1.20,-1.65);
 const evidenceTop=box(3.03,.20,6.94,stone,9.75,2.25,-1.65);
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
 const anatomy=cyl(.32,.28,1.30,mint,-9.25,1.80,-3.95);register(anatomy,'forensics');
 add(new THREE.SphereGeometry(.29,16,12),paper,-9.25,2.65,-3.95);
 const xray=box(3.28,2.86,.14,navy,-5.0,2.70,-6.12);register(xray,'forensics');
 // v132: remove small glass overlays so the enlarged X-ray animation is unobstructed.
  // v130: animated radiology scan displayed on the EXISTING X-ray panel.
  const wyXrayCanvas=document.createElement('canvas');wyXrayCanvas.width=384;wyXrayCanvas.height=320;
  const wyXrayCtx=wyXrayCanvas.getContext('2d');
  const wyXrayTex=new THREE.CanvasTexture(wyXrayCanvas);wyXrayTex.colorSpace=THREE.SRGBColorSpace;
  const wyXrayFace=add(new THREE.PlaneGeometry(3.08,2.65),new THREE.MeshBasicMaterial({map:wyXrayTex,side:THREE.DoubleSide,transparent:false}),-5,2.70,-6.025);
  register(wyXrayFace,'forensics');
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
    c.fillStyle='#b4f1ff';c.font='bold 17px sans-serif';c.fillText('WEIYANG  X-RAY',14,22);
    c.font='12px sans-serif';c.fillText('醫療鑑定 · 法律探索',14,307);wyXrayTex.needsUpdate=true;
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
 for(const [x,z] of [[-10.3,7.8],[10.4,7.8],[-10.7,-6.4],[10.8,-6.4]]){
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
 box(4.78,2.56,.14,gold,8.0,4.3,-8.36);
 box(4.62,2.40,.15,navy,8.0,4.3,-8.24);
 const wavePanel=add(new THREE.PlaneGeometry(4.43,2.18),new THREE.MeshBasicMaterial({map:waveTex,side:THREE.DoubleSide}),8,4.3,-7.80);
 register(wavePanel,'ecg');
 // Clickable props and restrained, legible floating hints.
 const deskHit=box(6.25,.25,1.85,new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),7.1,1.65,5.75);register(deskHit,'computer');
 const bookHit=box(4.45,6.65,.40,new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),-8.05,4.1,-6.17);register(bookHit,'booksdeco');register(caseFile,'case');register(evidenceBody,'evidence');register(evidenceTop,'evidence');
 const logoHit=add(new THREE.PlaneGeometry(5.9,5.9),new THREE.MeshBasicMaterial({transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}),0,4.85,-8.32);register(logoHit,'logo');
 // v360: raised floating '認識德威陽' sign above the existing rear logo; same logo interaction.
 const wyAboutCanvas=document.createElement('canvas');wyAboutCanvas.width=960;wyAboutCanvas.height=184;
 const wyAboutCtx=wyAboutCanvas.getContext('2d');
 wyAboutCtx.fillStyle='#FFF8ED';wyAboutCtx.beginPath();wyAboutCtx.roundRect(8,8,944,168,46);wyAboutCtx.fill();
 wyAboutCtx.strokeStyle='#D9B779';wyAboutCtx.lineWidth=10;wyAboutCtx.stroke();
 wyAboutCtx.fillStyle='#214A4B';wyAboutCtx.font='bold 85px sans-serif';wyAboutCtx.textAlign='center';wyAboutCtx.textBaseline='middle';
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
  const measure=document.createElement('canvas').getContext('2d');measure.font='900 '+fontSize+'px sans-serif';
  const textWidth=Math.ceil(measure.measureText(text).width);
  const width=Math.max(180,textWidth+100);canvas.width=width;canvas.height=176;
  const c=canvas.getContext('2d');c.fillStyle='rgba(29,113,87,.98)';
  c.beginPath();c.roundRect(8,8,width-16,160,44);c.fill();
  c.strokeStyle='#d9b779';c.lineWidth=8;c.stroke();
  c.fillStyle='#fff9ec';c.textAlign='center';c.textBaseline='middle';c.font='900 '+fontSize+'px sans-serif';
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
  nc.font='900 55px sans-serif';nc.fillText('薪水掌門人',240,56,448);
  const nameTexture=new THREE.CanvasTexture(nameCanvas);nameTexture.colorSpace=THREE.SRGBColorSpace;
  staffNameLabel=new THREE.Sprite(new THREE.SpriteMaterial({map:nameTexture,transparent:true,depthTest:false}));
  staffNameLabel.scale.set(5.3,1.24,1);staffNameLabel.renderOrder=80;
  staffNameLabel.position.set(guide.position.x,guide.position.y+3.6,guide.position.z);root.add(staffNameLabel);register(staffNameLabel,'staff');
 }
 // v133: five interaction labels plus one non-interactive staff nameplate.
 hint('醫療糾紛協商',-7.7,2.75,-.35,'mediation');
 hint('病歷證據探索',5.0,4.0,-3.8,'records');
 hint('X光醫療鑑定',-5.0,4.55,-6.02,'forensics');hint('醫療權益',-8.05,7.25,-5.95,'books');
 hint('心電圖事件回放',4.8,6.70,-7.60,'ecg');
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
  ctx.fillStyle='#b6f3dc';ctx.font='bold 26px sans-serif';ctx.fillText('HR 72 BPM',20,36);
  ctx.strokeStyle='#67edaf';ctx.lineWidth=3;ctx.beginPath();
  for(let x=0;x<640;x+=2){const y=165-spike(x/185-time*.0002)*74;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke();
  ctx.fillStyle='#a9d9d1';ctx.font='16px sans-serif';ctx.fillText('WEIYANG | 醫療法律探索展示',20,235);waveTex.needsUpdate=true;
 };
 const spot=new THREE.SpotLight(0xffdfab,1.6,18,Math.PI/4,.6);spot.position.set(0,8,0);spot.target.position.set(0,4.7,-8.5);root.add(spot,spot.target);
 for(const x of [-8,8]){const l=new THREE.PointLight(0xffe5c3,.65,11);l.position.set(x,6.8,-4);root.add(l)}
 // v41: refined real-time 3D medical-law interior; keep all exhibits and guide interactive.
 const v41Ivory=material(0xfffaf1,.08,.34),v41Brass=material(0xf4d49b,.56,.22),v41Deep=material(0x152a43,.18,.4);
 const v41Glow=new THREE.MeshBasicMaterial({color:0xffedca});
 // Architectural wall framing, kept away from original medical logo and ECG screen.
 for(const x of [-10.65,-6.15,6.15,10.65]){
  box(.07,6.5,.11,v41Brass,x,4.3,-8.92);
  box(1.8,.06,.13,v41Brass,x,7.56,-8.86);
 }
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
 const scenes={
  staff:{name:'薪水掌門人',icon:'',intro:'歡迎來到德威陽！我是薪水掌門人～今天想聊法律，還是偷偷看看辦公室？',options:[
   ['醫療糾紛怎麼辦？','先保存病歷、收據和相關紀錄，別急著下結論。','也可以依日期整理經過，讓律師更容易了解問題。'],
   ['你們律師擅長什麼？','林柏均律師具臺灣及紐約州律師資格，處理商務、訴訟及醫療法律等案件。','想進一步了解？歡迎透過 LINE｜@wylaw 聯繫德威陽。'],
   ['為什麼叫薪水掌門人？','法律問題找律師，薪水問題嘛……先確認老闆有沒有在旁邊！','我最希望大家來這裡，都能帶走一點有用的法律知識。']]},
  books:{name:'法律書櫃',icon:'',intro:'書要整理，證據更要整理！發生醫療爭議，你會先做什麼？',options:[
   ['整理病歷和收據','好主意！病歷、同意書及收據，都是釐清事情的重要資料。','檢查報告、對話紀錄，也可以依日期分類保存。'],
   ['先發到網路上','先別急！公開指控可能衍生名譽或個資爭議。','先確認事實、保存資料，再評估適當處理方式。'],
   ['我不知道怎麼開始','就像整理書架，先分類，再按日期排列就好！','可以先寫下事件時間線，必要時請律師協助分析。']]},
  ecg:{name:'心電圖螢幕',icon:'',intro:'嗶、嗶、嗶～心跳要監測，醫療爭議也要看紀錄！',options:[
   ['結果不好就是醫療疏失？','不一定！治療結果不如預期，不代表必然有醫療過失。','仍須評估診療過程、注意義務、損害與因果關係。'],
   ['病歷可以申請嗎？','可以依法申請相關病歷資料，及早保存更安心。','記得確認資料是否完整，再整理檢查與治療經過。']]},
  computer:{name:'接待桌電腦',icon:'',intro:'叮！德威陽法律小幫手上線。你想了解哪一件事？',options:[
   ['醫療糾紛一定要提告？','不一定！可先整理資料，評估溝通、調解或法律程序。','律師可以協助檢視證據、法律爭點及處理策略。'],
   ['健保爭議怎麼處理？','先確認通知或行政處分內容，尤其要留意救濟期限。','不同程序期限可能不同，建議儘早確認文件及法定期間。'],
   ['我想找德威陽諮詢','歡迎先說明案件類型，由本所協助安排諮詢。','LINE｜@wylaw　官網｜weiandyang.com']]},
  case:{name:'醫療糾紛案例區',icon:'',intro:'一位病患在手術後出現併發症，家屬認為醫院一定有錯。你會建議先做什麼？',options:[
   ['A．先申請完整病歷','先保存病歷、檢查報告及同意書，有助於釐清診療過程。','可依時間建立事件紀錄，再由專業人士評估醫療常規、過失與因果關係。'],
   ['B．立刻在網路指控醫師','情緒可以理解，但公開未經查證的指控，可能衍生名譽與個資風險。','建議先保存資料、列出具體疑點，再評估溝通、調解或法律途徑。'],
   ['C．直接要求醫院賠償','提出請求前，應先確認損害、可能的注意義務違反及因果關係。','醫療結果不理想不等於必然有過失；必要時可尋求醫療及法律專業評估。']]},
  evidence:{name:'病歷與證據展示櫃',icon:'',intro:'醫療爭議常需要比對多種證據。請選擇想查看的資料：',options:[
   ['病歷與醫囑','病歷可協助確認診斷、用藥、處置及事件時間線。','申請資料時可一併確認護理紀錄、檢查結果及影像是否齊全。'],
   ['手術與治療同意書','同意書有助於了解告知與同意的內容，但簽名不代表醫療機構當然免責。','仍應依個案判斷告知義務、診療處置與實際損害。'],
   ['檢查報告及收據','檢查報告可輔助判讀病況變化，收據可作為部分費用損害的證明。','建議保留原件或完整副本，並依日期整理；個案證據價值仍需具體評估。']]},
  contact:{name:'聯絡我們｜德威陽國際法律事務所',icon:'',intro:'歡迎聯絡德威陽國際法律事務所。您可以透過下列方式了解服務或洽詢諮詢安排。',options:[['LINE 官方帳號｜@wylaw','LINE ID：@wylaw，可搜尋官方帳號聯繫。','如需諮詢，建議先整理案件類型、時間及相關文件。'],['官方網站｜weiandyang.com','官方網站：https://weiandyang.com','可查看本所法律服務及相關資訊。'],['Facebook｜weiandyang','Facebook：https://www.facebook.com/weiandyang','可瀏覽本所公開資訊與法律內容。'],['Instagram｜weiyang_ceo','Instagram：https://www.instagram.com/weiyang_ceo/','可瀏覽德威陽公開分享內容。']]},
  logo:{name:'WEIYANG 形象牆' ,icon:'',intro:'歡迎來到德威陽國際法律事務所！想認識我們的哪一面？',options:[
   ['認識林柏均律師','林律師具臺灣及紐約州律師資格，擁有 Emory LL.M. 與 ULV MBA 學位。','服務領域包含跨國商務、契約、訴訟及醫療法律等。'],
   ['了解法律服務','德威陽提供商務契約、公司治理、智慧財產及民刑事爭議等法律服務。','想進一步了解？LINE｜@wylaw　weiandyang.com']]}
 };
 const ecgTree={
 patient:{title:'病患／家屬',intro:'先確認診療經過、病歷與實際損害，再選擇合適的處理方式。您最想先了解哪一項？',options:[
  {q:'如何申請與整理病歷？',a:'先向醫療機構申請病歷複製本、檢查報告、影像及相關同意書，並保存申請紀錄。',next:[['資料不齊怎麼辦？','逐項列出缺漏資料及日期，向醫療機構確認申請範圍；必要時諮詢專業人員協助。'],['病歷拿到後做什麼？','按日期整理診斷、處置、用藥、檢查與症狀變化，建立客觀時間軸，避免自行改寫原始紀錄。']]},
  {q:'懷疑醫療疏失怎麼判斷？',a:'治療結果不如預期，不等於必然有過失。應評估診療時的醫療常規、注意義務、損害與因果關係。',next:[['需要哪些證據？','保留病歷、檢驗與影像資料、收據、工作損失資料及醫病溝通紀錄；爭點可請專業人士協助分析。'],['可以先與醫院溝通嗎？','可以。建議列出具體疑問、保留書面往來，必要時了解醫療爭議調解程序及其適用條件。']]},
  {q:'賠償、調解與訴訟怎麼選？',a:'可先盤點醫療費、照護支出、工作損失等實際損害，再比較協商、調解及法律程序的時間、證據與成本。',next:[['調解前要準備什麼？','整理事件時間軸、醫療文件、支出證明及希望釐清的爭點，並確認法定程序及時效問題。'],['何時需要律師？','若涉及重大損害、證據爭議或程序期限，可帶齊資料向德威陽預約諮詢，評估個案處理策略。']]}]},
 provider:{title:'醫師／院方',intro:'醫療團隊應優先確保照護與完整紀錄，再評估溝通及爭議處理。您目前關注哪一方面？',options:[
  {q:'如何保存病歷與診療紀錄？',a:'依法完整保存原始病歷、醫囑、同意書、檢驗影像及交班紀錄；如需補充應依規範註明時間與原因，不可倒填或變造。',next:[['內部資料怎麼整理？','依時間順序彙整相關照護流程、交班及溝通紀錄，並注意病人個資與資料存取權限。'],['發現紀錄缺漏呢？','依醫療機構規範處理補記，保留可追溯性；若已發生爭議，應及早尋求法遵或法律協助。']]},
  {q:'如何評估醫療常規與風險？',a:'應根據當時可得資訊、臨床判斷與相關醫療指引，分析診療決策、告知同意及後續照護，而非只以結果倒推。',next:[['要不要做內部檢討？','可以依院內程序進行客觀檢討，保留事實紀錄並釐清改善措施，避免未經查證就下結論。'],['如何準備專業說明？','整理當時的醫療資訊、決策依據、告知內容及時間軸，讓專業與法律團隊分別檢視。']]},
  {q:'病患申訴與調解如何應對？',a:'先保持溝通窗口一致、妥善回應疑問，保護病人隱私並依法配合適用的醫療爭議處理程序。',next:[['回覆時要注意什麼？','以可核實的事實與程序資訊說明，避免情緒性指責或未經授權公開病人資料。'],['什麼時候尋求法律協助？','收到正式申訴、調解通知或訴訟文件時，應確認期限，讓德威陽等專業法律團隊協助盤點風險與答辯資料。']]}]}
 };
 const el=document.createElement('section');el.id='wyMedicalExperience';
 el.style.cssText='display:none;position:fixed;left:50%;transform:translateX(-50%);bottom:78px;z-index:80;width:min(92vw,440px);background:#FFF9F0;color:#28524D;border:2px solid #C5A875;border-radius:18px;padding:14px;box-shadow:0 14px 36px #14283b66;font:14px/1.6 system-ui,sans-serif;max-height:65dvh;overflow-y:auto';
 el.innerHTML='<div class="wy415Brand"><img src="office-logo-transparent.png" alt="德威陽國際法律事務所官方 Logo"><div><strong>德威陽國際法律事務所</strong><small>WEI &amp; YANG INTERNATIONAL LAW FIRM</small></div></div><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b id="wyMedTitle"></b><button id="wyMedClose" type="button" aria-label="關閉">✕</button></div><p id="wyMedText" style="margin:12px 0"></p><div id="wyMedSvc" style="display:none;margin:0 0 10px;padding:9px 10px;background:#D9EBE1;border:1px solid #9FC1AE;border-left:5px solid #C6A25D;border-radius:10px"><strong style="display:block;font-size:16px;margin-bottom:3px;color:#173F35">德威陽怎麼幫您？</strong><span style="display:block;font-size:13px;font-weight:600;line-height:1.5;color:#1F4A3F"></span></div><div id="wyMedChoices" style="display:grid;gap:7px"></div><small style="display:block;color:#89755b;margin-top:10px">德威陽｜有法度 · 一般法律資訊，個案仍需評估</small>';
 document.body.append(el);
 const title=el.querySelector('#wyMedTitle'),body=el.querySelector('#wyMedText'),choices=el.querySelector('#wyMedChoices');body.style.whiteSpace='pre-line';
 // v467：每個互動都標示「德威陽可以做什麼？」（趣味接待櫃檯、薪水掌門人、聯絡與形象牆除外）
 const wySvcBox=el.querySelector('#wyMedSvc');
 const wyEsc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function wyViewRender(pick,view){/* v522 結果與依據分開排版 */const k=String(view).indexOf('\n\n依據：');const main=k>=0?view.slice(0,k):view,basis=k>=0?view.slice(k+2):'';const nw=t=>{t=wyEsc(t);const n=Math.min(5,Math.max(0,t.length-1));return n?t.slice(0,-n)+'<span style="white-space:nowrap">'+t.slice(-n)+'</span>':t};/* 不留一兩個字的孤行 */body.innerHTML='<b>你的選擇：</b>'+nw(pick)+'<br><br><b>結果｜</b>'+nw(main)+(basis?'<div style="margin-top:8px;font-size:12px;color:#8A7A5E">'+wyEsc(basis)+'</div>':'');}

 const WY_MED_SVC={
  mediation:'德威陽先替您算清楚醫療費、照護、工作損失與慰撫金，陪同出席醫療爭議調解，把金額、付款期限與放棄範圍逐條寫清楚。',
  records:'德威陽協助您依法申請完整病歷、護理與檢驗影像資料，建立診療時間軸，標出需要院方說明的關鍵時段。',
  forensics:'德威陽逐段檢視鑑定意見的依據與漏洞，替您擬定補充鑑定問題，向法院具體指出矛盾所在。',
  ecg:'德威陽把監測紀錄、醫囑與護理交班對照成時間軸，找出處置是否及時的關鍵證據。',
  liability:'德威陽從告知、病歷、因果三個面向盤點證據，評估責任成立的可能性，再決定協商、調解或訴訟。',
  consent:'德威陽檢視同意書內容與實際說明過程，判斷告知是否充分，作為求償或答辯的重點。',
  standards:'德威陽結合醫療專業意見與判決實務，分析當時的醫療常規與注意義務，不讓結果論決定對錯。',
  timeline:'德威陽把就診、治療、術後每一段串成完整時間軸，讓調解委員與法官一眼看懂爭點。',
  case:'德威陽代理病患與家屬求償，也協助醫療院所因應申訴與訴訟，從證據整理到調解、訴訟一路處理。',
  books:'有疑問時，德威陽先用一次諮詢替您釐清：要不要追究、證據夠不夠、時效還剩多久。',
  evidence:'德威陽交叉比對病歷、護理與檢查紀錄，把模糊的懷疑整理成可以具體提出的疑點。'
 };
 const wyIsNav=l=>/^(↩|✕|←|下一|換一|再翻|返回|重新|重設|再聽|聽薪水|認識德威陽)/.test(String(l).trim());
 let wyCurOpt=null;
 const WY_MED_LBL={"看同意書": "對照同意書內容與實際說明，檢視告知是否一致，並標出說明內容與簽署文件之間的落差。", "看告知過程": "從紀錄與記憶還原當時說明的風險與替代方案，並整理成時間順序的書面紀錄。", "看事件時間軸": "串連就診到術後的時間與紀錄，聚焦爭點，讓雙方討論時有共同的事實基礎。", "診療當時資訊": "回溯當時可得的症狀與檢查，客觀評估醫療判斷，避免以事後的結果回頭判斷當時的決定。", "鑑定意見": "逐段檢視鑑定意見的依據與限制，並整理需要補充詢問的疑點。", "結果與過失": "重新整理過程中的每個醫療決定，與結果分開評估，讓結果的嚴重程度不會掩蓋過程的判斷。", "就診與檢查": "將症狀出現到檢查完成的時點整理成清單，並標出各時點之間的時間差距。", "治療與告知": "聚焦治療決策與告知內容，逐項核對，並整理仍需院方說明的地方。", "術後與追蹤": "檢視術後病情變化與追蹤安排的紀錄，並確認追蹤安排與病情變化是否相符。", "病歷紀錄": "以診療經過與記載時間為基準，進行比對，並標出記載時間與實際經過不一致之處。", "護理紀錄": "調閱觀察、通報與交班內容，補足病歷未載之處，並標出觀察與通報的關鍵時點。", "檢查報告": "對照檢查時間、結果與後續處置，並確認異常結果出現後的處理時間。", "查看調查結果": "將紀錄間的落差整理成具體疑點，作為與院方溝通或後續程序的依據。", "告知與同意": "檢視告知內容與當時情況，不以簽名為唯一判斷，並整理說明內容與實際風險的對照。", "病歷是否完整": "盤點診療、護理與檢驗資料是否齊備，並列出仍需補充調閱的項目。", "損害因果關係": "安排專業評估損害與特定處置之間的關聯，並整理評估時需要使用的病歷資料。"};
 const WY_MED_STORY={"手術後神經損傷": "依時間串連術前告知、手術紀錄與術後症狀，並標出症狀出現與處置之間的時間。", "急診延誤診斷": "調閱到院時間、分流等級與各次評估紀錄，並整理各次評估之間的時間差距。", "癌症檢查延誤": "逐步確認異常結果出現後的追蹤與通知流程，並確認每一個環節由誰負責。", "一場改善生活的手術，卻帶來意外困擾": "檢視自費手術的術前說明與風險告知，並比對實際結果與術前的說明內容。", "麻醉後併發症": "分析麻醉紀錄與監測數據，還原處置經過，並標出監測數據出現變化的關鍵時點。", "產科醫療爭議": "逐一整理生產過程中的各個決策時點，並整理每個時點可取得的資訊。", "用藥錯誤爭議": "比對醫囑、給藥紀錄與不良反應的時間，並整理成時間軸，呈現事件經過。", "住院跌倒受傷": "檢視防護措施與照護安排的相關紀錄，並確認跌倒風險評估與實際措施是否相符。", "術後感染爭議": "一併調閱感染控制措施與術後追蹤紀錄，並標出感染徵兆出現與處置的時間。", "病歷記載爭議": "以完整病歷為基準，比對記憶與紀錄的差異，並整理差異之處，作為詢問院方的依據。", "手術風險與求償": "彙整告知文件與診療紀錄，研擬院方回應，並說明風險說明與處置經過的重點。", "急診分流爭議": "整理分流依據與當時的候診狀況，並說明分流等級與後續評估的時間安排。", "檢查報告通知爭議": "彙整追蹤與聯繫紀錄，回應相關質疑，並說明異常結果的通知流程與時間。", "醫療契約與效果爭議": "審閱契約內容與術前說明，檢視療程期待，並整理雙方對療程效果的不同理解。", "麻醉監測爭議": "完整核對監測時序與處置紀錄，並說明監測數據與處置之間的關聯。", "產科緊急處置爭議": "將緊急狀況下的判斷依據整理成時間軸，並說明每個時點的判斷理由。", "處方與給藥爭議": "核對醫囑與執行紀錄是否一致，並標出不一致之處與發生原因。", "住院照護責任": "逐項檢視照護流程與防護措施的落實情形，並整理照護人力與排班的相關資料。", "院內感染爭議": "整理感染控制規範與實際執行紀錄，並說明規範與執行之間的對應。", "病歷保存與調閱": "彙整保存與調閱的程序紀錄，並說明資料交付的範圍與時間。"};
 const WY_MED_BOOK={"知情同意": "審視告知的內容與方式，不僅止於同意書上的簽名，並檢視說明時是否提到替代方案。", "醫療風險": "區分併發症與疏失，需要專業的醫療與法律判斷，並整理需要專業意見的疑點。", "申請病歷": "規劃病歷申請的項目與範圍，避免申請後才發現缺漏而需要補件。", "病歷時間軸": "將檢查、診斷與處置排成時間軸，呈現爭點，讓各方討論時有共同的事實基礎。", "醫療調解": "調解前整理事實與訴求，確立協商方向，讓調解時的討論能聚焦在重點。", "患者隱私": "評估醫療資訊公開或轉傳前的法律風險，避免公開後衍生其他爭議。", "醫療費用": "依日期整理醫療支出的收據與明細，作為主張醫療費用時的佐證。", "術前說明": "確認非緊急手術的目的、替代方案與風險說明，並保存相關的說明文件。", "醫療紀錄": "從護理紀錄、醫囑與檢驗資料中尋找關鍵線索，並標出可能影響判斷的時點。", "醫病溝通": "保存書面溝通紀錄，作為事實的依據，並標示每份紀錄的時間與來源。", "檢驗報告": "對照檢驗日期、結果與後續處置，並標出異常結果出現後的處理時間。", "醫療影像": "核對影像拍攝時間與報告版本是否一致，並標出版本不同之處。", "麻醉紀錄": "透過麻醉紀錄還原手術中的監測與處置，並標出關鍵時段的數據變化。", "急診分流": "檢視分流等級與評估時間，並確認候診期間的再評估紀錄。", "轉診流程": "釐清轉診的原因、時間與交接方式，並整理轉診前後的病情變化。", "用藥安全": "完整記錄用藥的時間、劑量與反應，並保存相關的處方與藥袋。", "處方紀錄": "比對處方與實際給藥內容，並標出劑量或時間不一致之處。", "護理交班": "調閱交班內容，補足病歷未載的細節，讓病情變化的經過更完整。", "手術紀錄": "將手術紀錄與麻醉紀錄相互對照，並標出兩者記載不一致的地方。", "術後追蹤": "整理術後追蹤安排與回診紀錄，並確認是否依照安排回診。", "診斷告知": "確認診斷告知的方式與時點，並整理當時說明的內容與方式。", "醫療常規": "以當時的醫療常規作為評估判斷的參考，並整理相關的醫學文獻。", "因果關係": "安排專業評估損害與處置之間的關聯，並整理所需的專業評估資料。", "損害證明": "以單據與紀錄佐證損害的項目與金額，並依類別整理成清單。", "照護紀錄": "透過照護紀錄呈現住院期間的實際狀況，並標出照護措施的執行時間。", "院內感染": "調閱感染控制的措施與紀錄，並對照術後實際執行的照護情形。", "醫療契約": "審閱醫療契約，作為檢視自費療程的起點，並保存相關的說明資料。", "自費項目": "保存自費項目的說明與收費明細，並與實際療程內容相互對照。", "療程期待": "回溯療程預期效果的原始說明內容，並與實際結果相互比對。", "告知文件": "完整保存告知文件的版本與簽署時間，並確認是否有修改紀錄。", "醫師說明": "即時記錄醫師說明的內容，並註明記錄的日期、地點與在場人員。", "申訴管道": "比較不同申訴管道的程序與效果，並評估適合本件的途徑。", "資料保存": "規劃重要資料的保存方式，並將備份存放在不同的地方，避免資料遺失。", "紀錄補記": "檢視補記的時間與方式，評估紀錄完整性，並保存不同版本的紀錄。", "個資保護": "審慎處理醫療資料的使用與分享，避免衍生其他法律責任。", "調解準備": "調解前列清損失與訴求，聚焦討論，讓調解時的討論更有效率。", "訴訟時效": "及早確認個案的時間限制，並將相關期限記入時程表，定期檢查進度。", "醫療鑑定": "精準設計鑑定問題，影響所得答案，並依爭點逐項擬定問題。", "醫院回應": "保存並逐點檢視院方的書面回應，並整理需要回應的事項。", "專業評估": "及早安排專業評估，保留更多選擇，讓後續的處理更有方向。"};
 const WY_MED_OPT={"m0": ["依病歷與復健計畫，試算後續可能支出的醫療與照護費用，作為協商時提出金額的依據。", "擬定分項協商的條款，將已發生與未來可能發生的費用分開載明，避免日後各自解讀。", "審閱分期付款條款，增訂違約與加速到期的約定，讓對方中斷付款時有明確的處理方式。"], "m1": ["逐字審閱協議中的放棄條款，界定效力涵蓋的範圍，避免簽下後失去仍可主張的權利。", "草擬限縮後的條款文字，具體列出已經解決的項目，讓雙方對結案範圍有一致的理解。", "對照病歷與協議草案，標出仍在進行的治療與相關風險，評估未來可能新增的支出。"], "m2": ["將院方的口頭承諾轉為書面，擬定精準的確認內容，並請對方簽名或回信確認。", "審閱確認信的措辭，補足金額、期間與付款方式，讓書面內容與當時的共識一致。", "依固定格式整理每次會議紀錄，標出待回覆事項，讓下次會議從已有的共識處接續。"], "m3": ["評估其他損害是否仍有請求空間，估算各項可提出的金額，再決定是否接受院方方案。", "規劃薪資損失的計算方式，備齊薪資單、扣繳憑單與請假紀錄等佐證文件。", "將各項損害化為具體數字並附上單據，作為向院方提高賠償總額時的依據。"], "m4": ["釐清協議簽署權限的歸屬，確認協議生效的前提，避免由沒有權限的家屬代為簽署。", "設計能具體寫入本人意願的條款，並在簽署前與本人逐條確認內容是否相符。", "利用暫緩簽署的期間，研擬下一步的溝通策略，並整理需要再向院方確認的條款。"], "m5": ["評估分期付款的擔保與違約處理機制，試算分期期間的風險，再決定是否同意分期。", "比較不同的分期條款寫法與保障程度，標出各種寫法對收款可能造成的影響。", "依對方的財務狀況，權衡一次付清與分期付款的利弊，並預擬對方反建議時的回應。"], "m6": ["審閱協議中的保密條款，評估對日後就醫與諮詢的影響，標出限制過寬的文字。", "擬定醫療例外的條款文字，界定適用範圍，讓日後就醫、轉診與諮詢不受條款限制。", "沙盤推演刪除保密條款後對方可能提出的替代條件，預先擬好可以接受的版本。"], "m7": ["研析撤回申訴或告訴的時點與效果，列出撤回前應完成的事項，再決定是否同意。", "設計付款與撤回同步履行的流程與順序，讓款項入帳與撤回在同一時點完成。", "將收款與撤回的條件寫成可執行的條款，避免一方履行後另一方遲遲不配合。"], "m8": ["結合醫師意見與實際花費，評估未來照護的需求，估算可能的照護期間與費用。", "將照護期間、內容與必要性整理成冊，作為向院方主張照護費用的佐證資料。", "於條款中明定固定金額是否涵蓋未來照護，避免日後照護費增加時無從主張。"], "m9": ["逐項檢視結案條款涵蓋的費用範圍，標出尚未確定、需要另外保留的損失項目。", "設計條款，分別處理已發生與尚未確定的損失，讓日後才確定的損失仍有處理空間。", "在等待治療穩定的期間，同步規劃權利保全的方式，並留意相關期限的進行。"], "m10": ["面對院方突然提出的新條件，先暫停並徵詢專業意見，避免在壓力下倉促接受。", "比對新舊條件的差異，標出每一處變動，評估新條件對整體賠償的實際影響。", "安排專業人士在場逐條詢問，讓問題更聚焦，也讓院方的回答被具體記錄下來。"], "m11": ["評估道歉之外的請求是否保留，整理仍希望院方說明的事項，再決定如何回應。", "建立說明與賠償分開協商的談判架構，讓事實說明與金額討論互不干擾。", "檢視院方書面說明是否回應核心疑問，並列出仍未獲得具體回應的問題。"], "m12": ["整體分析多家醫院的處置經過與責任分布，作為決定協商對象與順序的基礎。", "規劃與多家醫院共同協商的進行方式、出席人員與議題順序，避免各說各話。", "依轉診資料，逐一分析各院在各時點的處置環節，整理需要各院說明的疑點。"], "m13": ["從契約角度評估以療程折抵是否符合利益，比較退款與折抵的實際價值。", "整理醫療契約與實際提供的服務內容，研擬退款主張，作為協商時的依據。", "分別就醫療處置的適切性與契約條件進行評估，讓後續主張的方向更清楚。"], "m14": ["確認院方新窗口的權限與原承諾的效力，避免換人之後先前的承諾被推翻。", "分析雙方往來紀錄的法律意義，整理院方曾經承諾的內容，作為溝通的依據。", "簽約前核對簽約主體，確認負擔賠償義務的對象，避免協議簽了卻找不到負責方。"], "m15": ["釐清院方保險理賠程序與自身權利期限的關係，避免等待理賠而錯過期限。", "以書面向院方提出處理時程的要求並留存紀錄，請院方在期限內具體回覆。", "規劃與醫院續談的協商節奏，排定每次會議要處理的議題與需要準備的資料。"], "m16": ["確認家屬代為受領賠償的權限，要求完整的授權文件，避免款項匯給無權受領的人。", "擬定授權文件的格式與內容，載明授權範圍與期間，讓代理與收款都有書面依據。", "將收款帳戶與受領人明確寫入協議條款，避免款項入帳後家屬之間發生爭議。"], "m17": ["逐項確認院方提出的總額涵蓋哪些損害項目，避免日後才發現有損害未被計入。", "分類列舉醫療費、看護費、薪資損失等各項損失，完整呈現請求的範圍。", "建立有架構、附佐證的損失計算表，讓協商時的每一個數字都有清楚來源。"], "m18": ["會議前與院方約定書面紀錄的確認流程，讓會議結論在會後就能固定下來。", "事先評估錄音的告知方式與日後使用的範圍，並在會議開始前向對方說明。", "研議由第三方擔任會議紀錄的人選與進行方式，讓會議內容有中立的紀錄。"], "m19": ["審慎評估刪除網路貼文承諾的範圍與後果，避免接受後衍生無法預期的義務。", "具體擬定刪除範圍的文字，限定在特定貼文與期間，避免義務被無限擴張。", "將是否接受刪文與賠償綁定納入整體談判策略，衡量讓步換來的實際條件。"], "m20": ["排定談判議題的優先順序，善用有限的會議時間，讓最重要的議題先得到回應。", "會前整理並排序核心爭點，為每一個爭點準備對應的病歷與單據資料。", "記錄會議中尚待確認的事項，作為續會的議程，讓下一次會議從未決事項接續。"], "m21": ["依各項損害試算合理的請求範圍，作為與院方討論賠償金額時的參考。", "建立損失明細的完整架構，逐項附上對應的單據與紀錄，避免遺漏任何項目。", "對照自身的損失資料，評估院方提出的方案，並列出方案中未涵蓋的項目。"], "m22": ["從契約角度評估院方提出的折價方案是否划算，比較折價與退款的實際價值。", "整理主張部分退款的依據，包括契約內容、未提供的服務與實際支出。", "要求院方說明折價的計算方式與使用限制，評估方案是否符合實際的需要。"], "m23": ["簽署前補正協議中付款期限的缺漏，避免日後雙方對付款時間產生爭議。", "參考常見寫法，擬定付款日期與遲延處理條款，讓逾期付款時有清楚的依據。", "檢視條款本身是否完整，不以院方事後的付款紀錄替代書面約定。"], "m24": ["權衡往返交通的負擔與當面溝通的效果，選擇合適的出席方式並準備發言重點。", "向承辦單位確認遠距參與的可行性與連線方式，並安排資料提前寄送。", "評估委任律師代理出席的安排，說明代理權限的範圍，讓會議照常進行。"], "m25": ["會議開始時即釐清院方代表的權限，避免談了半天才發現對方無權決定。", "以書面確認院方代表的授權範圍，並保留確認文件，作為日後協議的依據。", "需要另約時間時，一併安排議程與回覆期限，讓下一次會議能有具體進展。"], "m26": ["分析雙方往來訊息的內容，判斷協議是否已經成立，以及成立的範圍。", "評估所保存訊息與附件的法律效果，並將原始訊息與附件完整備份。", "逐一列出尚未定案的條款，再次與對方確認，避免以為談妥卻還有條款未定。"], "m27": ["特別審閱協議中涉及病歷申請的限制條款，避免簽署後影響日後調閱病歷。", "提出刪除不合理限制的具體理由，並準備院方不同意時可以接受的替代文字。", "精準擬定合理界線的條款文字，讓條款兼顧院方疑慮，也不影響當事人的權益。"], "m28": ["依爭議金額衡量鑑定、交通與其他費用的負擔是否合理，並估算各項實際金額。", "將各項費用的分擔比例寫入書面協議，避免事後對費用負擔產生爭議。", "正式向院方提出費用細項的確認，並保留院方回覆的書面紀錄。"], "m29": ["簽署前全面校對協議正式文本，確認內容與協商結果一致，沒有遺漏或誤植。", "逐項核對修正後的版本，標出與前一版本不同的地方，確認每處修改都經同意。", "完整留存協議的各個版本，建立版本紀錄，讓日後需要時可以追溯修改經過。"], "r0": ["評估病歷缺漏的時段是否需要進一步調查，列出需要補充調閱的資料。", "具體列明申請範圍，調閱完整的病歷與護理紀錄，避免漏掉關鍵的時段。", "交叉比對通話紀錄與病歷內容，標出兩者在時間與內容上不一致的地方。"], "r1": ["結合法律與醫療專業，檢視兩份病歷摘要的差異，整理差異可能涉及的爭點。", "申請調閱病歷的製作日期與修訂紀錄，了解摘要在何時、由誰修改過。", "擬定正式且具體的說明要求送交院方，並保留送件與院方回覆的紀錄。"], "r2": ["研判檢驗流程中時間落差的意義，評估落差對當時病情判斷可能造成的影響。", "將採檢、送檢與報告等時間點製成核對表，標示每一段落差，作為詢問依據。", "規劃檢驗結果通知紀錄的調閱與保存，避免相關紀錄在調閱前遺失。"], "r3": ["同步進行病歷缺頁的申請與核對，讓病歷資料儘快補齊，不影響後續進度。", "擬定缺頁申請書，具體寫明缺少的頁碼與日期，減少院方往返詢問的時間。", "比對不同副本之間的差異並加以標示，整理成書面供後續程序使用。"], "r4": ["從醫療與法律兩個面向分析紀錄中的時間矛盾，整理需要釐清的時間點。", "以書面正式向院方提出時間來源的詢問，並保留院方回覆的紀錄。", "確認交班紀錄的調閱範圍，並列出需要與交班紀錄對照的病歷內容。"], "r5": ["在公開病歷或相關文件前，先行評估可能的法律風險，避免衍生其他爭議。", "以書面詢問院方不同病歷版本的使用與變更歷程，並保留院方的回覆。", "完整備份病歷原件與掃描檔，並另外存放一份在安全的地方。"], "r6": ["規劃與院方溝通影像資料取得的方式，約定交付的時間、格式與份數。", "以書面申請可以讀取的完整影像副本，讓影像能交由專業人員判讀。", "妥善保存每次影像交付的紀錄與內容，便於日後追查資料是否完整。"], "r7": ["結合醫療資料，分析病歷補記內容的意義，評估補記對案件爭點的影響。", "核對補記的系統追溯紀錄，判斷補記的時間與真實性，並保留核對過程。", "將補記前後的版本差異製成對照表，讓不同之處一目了然。"], "r8": ["規劃紀錄落差的調查方向，列出可能補足落差的其他資料與取得方式。", "建立事件時間軸，整理每個時段的具體經過，作為向院方詢問時的依據。", "盤點監視器、通話與交接等其他客觀資料的蒐集範圍，並安排調閱的順序。"], "r9": ["逐步查明院方提供資料與申請範圍不符的原因，並向院方確認遺漏的理由。", "逐項核對申請項目與收到的資料，找出遺漏之處，整理需要補件的清單。", "一次規劃完整的補申請項目，減少多次申請的往返時間與延誤。"], "r10": ["評估病歷資料銷毀對案件的影響，並確認銷毀的時間、經過與負責單位。", "查明病歷資料適用的保存期限與規範，作為詢問院方銷毀原因的依據。", "規劃替代資料的蒐集方向，整理其他可以佐證診療經過的紀錄。"], "r11": ["整體比對兩家醫院的紀錄，讓資料能相互印證，避免只依賴單一文件。", "同時申請調閱兩院的相關紀錄，並安排調閱的時程，避免資料取得有落差。", "事先列出轉院交接流程的查詢重點，讓調閱後能快速比對關鍵內容。"], "r12": ["逐項釐清就診與付款日期不一致的原因，評估差異對事實認定的影響。", "製作就診日期與付款日期的對照表，標出不一致的地方，作為詢問的依據。", "規劃信用卡與帳戶交易明細的保存與運用，作為佐證就診時間的資料。"], "r13": ["依案件爭點評估病歷影本的使用方式，判斷是否需要另行調閱原本。", "正式向院方確認複製本的完整性，並保留院方確認的書面紀錄。", "一併備份病歷申請紀錄與影本，讓資料在需要時能夠完整提出。"], "r14": ["事先評估就診錄音的使用時機與方式，以及使用時可能涉及的風險。", "妥善保存錄音原始檔並另外備份，不做剪輯或轉檔，維持錄音的可信度。", "整理錄音的時間、地點與在場人員等情境說明，讓錄音內容能被正確理解。"], "r15": ["循正式程序向院方申請更正紀錄錯誤，並保留申請與院方回覆的紀錄。", "準備更正申請的具體理由與佐證資料，讓院方能夠清楚了解錯誤所在。", "留存原記載版本與更正過程，保持紀錄脈絡完整，日後仍能追溯原本內容。"], "r16": ["向院方查詢病歷資料的歸屬，釐清疑問，並確認收到資料的完整性。", "逐項核對病歷上的姓名、病歷號與日期等識別資訊，標出有疑問的頁面。", "審慎處理可能誤附的他人病歷資料，不另行使用或轉傳，並通知院方更正。"], "r17": ["結合手術、麻醉與護理紀錄，解讀手術時間的落差，列出需要說明的時段。", "將進入手術室到離開恢復室的各階段時間整理成時間軸，呈現手術經過。", "確認麻醉紀錄的調閱範圍，並安排與手術紀錄逐段相互對照。"], "r18": ["依爭點判斷是否需要病歷摘要以外的完整資料，避免調閱內容不足以釐清爭點。", "完整列明病歷申請項目，減少往返補件的次數，並保留申請的書面紀錄。", "逐項核對院方交付清單，確認收到的資料與申請項目一致、沒有缺漏。"], "r19": ["評估螢幕截圖在使用上的可信度，了解截圖的取得方式、時間與來源。", "依固定做法保存並標示現有截圖，記錄截取的時間與裝置，方便日後查證。", "規劃截圖的備份方式，並搜尋是否能從其他管道取得原始資料。"], "r20": ["結合資訊與醫療專業，解讀病歷系統中的時間紀錄，整理需要釐清的差異。", "設計具體的問題，詢問院方系統時間的紀錄方式，讓院方的回覆明確可用。", "比對醫囑執行紀錄，整理系統時間與實際執行時間的差異說明。"], "r21": ["請醫療專業人員說明病歷縮寫的正確意義，避免誤解縮寫而影響事實判斷。", "安排專業解釋的取得方式，並將說明內容整理成書面，供後續程序參考。", "依案件爭點排序整理病歷疑問清單，讓詢問專業人員時能把握重點。"], "r22": ["研判醫師口頭說明與書面報告之間差異的意義，評估差異對案件的影響。", "設計詢問方式，確認醫師當時口頭說明的內容，並整理成書面紀錄。", "一併申請調閱後續追蹤紀錄，比對追蹤內容與報告記載是否一致。"], "r23": ["逐一查明兩次調閱病歷頁數差異的原因，確認是否有資料遺漏或增加。", "製作兩次申請範圍的對照表，標出前後內容不同的頁面與項目。", "將逐頁比對的結果整理成書面說明，作為向院方詢問差異時的依據。"], "r24": ["綜合醫療與法律觀點，分析急診分級變化的合理性與對處置的影響。", "正式調閱分級與再評估的時間紀錄，整理每次分級的依據與時點。", "了解急診現場紀錄的保存方式，並確認相關紀錄可以取得的範圍。"], "r25": ["釐清電子病歷效力的常見誤解，讓後續申請資料的方向正確。", "向院方查詢電子簽章與系統追溯紀錄，確認病歷修改的時間與人員。", "以書面詢問電子病歷的交付格式，讓收到的資料便於後續閱讀與比對。"], "r26": ["規劃醫療影像與判讀報告的整合方式，讓影像與報告能夠相互對照。", "設計影像編號對照表的格式，方便日後快速找到對應的影像與報告。", "安排影像判讀與法律整理的分工，讓醫療判讀與法律分析能夠銜接。"], "r27": ["從醫事機構登記資料著手，追查已歇業醫院病歷的保存去向與保管單位。", "確認原診療醫療機構的正確名稱與資料，作為提出病歷申請的前提。", "運用舊收據、藥袋等單據佐證就診事實，作為申請病歷時的輔助資料。"], "r28": ["保留家屬對事件經過不同說法的原貌，不刻意統一，讓每個人的記憶都被完整記錄。", "依實用格式記錄每位家屬各自的記憶，並註明回想的時間與當時情境。", "比對病歷等客觀紀錄，釐清家屬說法之間的差異所在，作為整理事實的基礎。"], "r29": ["評估病歷寄錯可能涉及的個資外洩疑慮，以及需要通知的對象與後續處理。", "正式向院方查詢病歷寄送與簽收紀錄，確認資料的去向並保留查詢紀錄。", "以書面要求院方說明已採取的處理與改善措施，並記錄院方的回覆內容。"], "f0": ["綜合評估鑑定結果對整體案件的影響，並據此規劃下一步的主張方向。", "將鑑定意見中的疑點具體化，附上病歷頁碼與理由，提高書面意見的說服力。", "規劃鑑定意見與病歷、證人等其他證據的搭配運用，讓整體主張更加完整。"], "f1": ["分析鑑定漏看的資料對結論的影響，撰寫書狀請求鑑定機關補充說明。", "逐一標示鑑定漏看資料的頁碼與內容，方便法院與對方核對。", "依漏看資料的分量與重要性，評估聲請補充鑑定的必要性並說明理由。"], "f2": ["逐項比較兩份鑑定意見，找出關鍵的差異，並整理對案件較有利的部分。", "製作兩份鑑定理由與依據的對照表，讓法院能清楚看出差異所在。", "設計針對兩份鑑定矛盾之處的提問方式，讓疑點能在補充詢問中釐清。"], "f3": ["評估鑑定未回答部分對案件的影響，並規劃補充詢問的具體內容。", "將未獲回答的問題與案件爭點連結，撰寫書狀，讓法院注意到其重要性。", "依個案情形評估聲請鑑定專家到庭說明的必要性，並預先準備提問。"], "f4": ["分析鑑定意見中的日期錯誤是否影響推論，並整理正確的時間資料。", "附上原始病歷資料，具體指出日期錯誤所在，方便法院與鑑定機關核對。", "依錯誤的重要程度，評估整份鑑定意見的可信度，並撰寫具體的書面意見。"], "f5": ["正確解讀鑑定「難以判斷」在訴訟中的意義，避免誤以為等同沒有過失。", "重新規劃病歷以外其他證據的蒐集方向，讓主張不只依賴單一鑑定。", "釐清鑑定無法判斷的原因，再決定補充鑑定、補充詢問或另尋其他證據。"], "f6": ["建立過失與因果關係的完整論述架構，讓每一個環節都有證據支持。", "分別整理過失與因果關係的論證，讓書狀結構清楚，方便法院掌握重點。", "設計補充鑑定的具體問題，並說明需要補充鑑定的理由與必要性。"], "f7": ["比對分析不同年份醫療指引版本的適用性，評估對鑑定結論的影響。", "從醫學文獻與指引整理事發當時的醫療標準，作為檢視鑑定意見的基礎。", "具體說明指引版本差異對鑑定結論的影響，撰寫書面意見提出法院。"], "f8": ["斟酌如何回應只有一句結論、沒有說明理由的鑑定，規劃補充詢問的方式。", "撰寫請求鑑定機關說明理由的書狀，指出鑑定意見中推論不足的地方。", "逐項列出鑑定未說明的處置與資料，作為補充詢問時的具體內容。"], "f9": ["釐清不同專科鑑定意見各自涵蓋的範圍，整理各意見之間的關係。", "核對鑑定醫師的專長與案件爭點是否對應，並說明不對應之處的影響。", "依爭點性質判斷是否需要跨科評估，並提出具體的聲請理由。"], "f10": ["分析鑑定所依據資料的爭議與鑑定結論之間的關係，整理需要釐清的資料。", "以病歷與單據等具體證據提出資料爭議，讓法院了解鑑定基礎事實的問題。", "透過提問釐清鑑定採用的事實前提，讓鑑定意見的基礎更加明確。"], "f11": ["研析併發症與醫療責任之間的關係，區分可預見、可避免與無法避免的情形。", "從告知、處置與術後照護等面向檢視注意義務，讓責任的論證更加完整。", "設計具體的處置過程提問，請鑑定機關說明各時點的處置是否妥適。"], "f12": ["查明鑑定意見引用頁碼錯誤的原因，再判斷錯誤是否影響鑑定結論。", "比對卷證版本，確認鑑定引用的正確性，並標出引用錯誤的部分。", "正式向法院提出引用資料的確認請求，並保留查詢的書面紀錄。"], "f13": ["規劃私人醫師意見在訴訟中的運用方式，並評估其證據力與限制。", "具體呈現私人醫師意見的依據與資料來源，讓法院了解意見的基礎。", "撰寫補充調查的聲請，說明必要性，並列出需要法院調查的事項。"], "f14": ["審慎解讀鑑定中「可能」二字的意義，避免過度解讀，也不輕易忽略。", "逐段分析鑑定的完整推論，找出推論中對案件結論影響最大的環節。", "同步規劃其他證據的補強方向，讓主張不只依賴鑑定中的這一句話。"], "f15": ["界定鑑定意見與法律判斷的分際，整理哪些部分屬於法院的判斷範圍。", "分別整理鑑定的醫療專業判斷與法律評價，讓書狀論點更加清楚。", "具體說明鑑定意見超出範圍的異議理由，撰寫書面意見提出法院。"], "f16": ["衡量鑑定費用與爭點的關聯，並估算整體程序成本，再決定是否聲請鑑定。", "向法院確認鑑定的預估費用與鑑定爭點，並了解費用的負擔方式。", "研議鑑定以外其他可行的調查方式，比較各方式的成本與可能效果。"], "f17": ["檢視鑑定全文脈絡，避免斷章取義，找出前後一致的完整推論。", "整理鑑定前後用語差異的對照表，讓矛盾之處能夠清楚呈現。", "提出具體精簡的矛盾問題，讓鑑定機關容易針對重點具體回答。"], "f18": ["研判院方未採行的替代方案是否構成爭點，以及對鑑定結論的影響。", "以醫學文獻與資料支持替代方案的可行性，作為補充詢問的依據。", "聚焦關鍵處擬定補問事項，讓鑑定機關能針對替代方案明確回應。"], "f19": ["循法院管道處理送鑑資料版本不一的程序問題，並保留相關書面紀錄。", "附上兩份文件的對照，具體提出版本差異，讓法院能夠逐一核對。", "說明版本差異是否影響鑑定所依據的事實，撰寫具體的書面意見。"], "f20": ["區分醫療結果與處置過程，聚焦醫療責任判斷的核心，避免以結果反推過失。", "具體提出依當時資訊進行分析的要求，讓鑑定回到事發當下的情況判斷。", "分別整理損害與過失的論證，讓法院清楚理解兩者之間的關係。"], "f21": ["評估鑑定資料不足時其他可行的路徑，並比較各路徑的可行性。", "聲請法院調取不足的資料，列明保管機關與資料內容，說明與爭點的關聯。", "調整鑑定問題的設計，聚焦可以回答的部分，讓鑑定機關能夠具體回答。"], "f22": ["區分一般醫療風險與本案個別情形，研擬回應鑑定意見的方向。", "具體呈現個案的時間線與症狀變化，讓個案的特殊性清楚可見。", "針對鑑定未回答之處擬定補充問題，讓鑑定回應個案的關鍵疑點。"], "f23": ["整體評估相互衝突的證據，找出各項證據之間的關聯與可信度。", "並列整理兩種證據的差異，製成對照表，方便法院比較與判斷。", "先釐清案件的事實前提，作為評估鑑定意見的基礎，讓論證更穩固。"], "f24": ["審慎評估院方對鑑定的說法，不照單全收，並整理需要另行釐清的事項。", "確認訴訟程序目前的進度，掌握可以採取的行動與相關的時程。", "撰寫書面意見，正式向法院表達對鑑定的立場，並保留送出的紀錄。"], "f25": ["安排醫療專業人員進行影像判讀，整理判讀結果中與爭點相關的重點。", "查詢送鑑資料是否包含原始影像檔，而不只是報告或截圖。", "聚焦原始影像的必要性擬定補充詢問，讓鑑定機關針對影像具體說明。"], "f26": ["衡量繼續追問鑑定的成本與效益，再決定是否繼續提出補充詢問。", "精簡爭點，讓提問更容易得到明確回應，避免問題過多而失焦。", "評估現有其他證據是否足以支持主張，並規劃後續的主張方向。"], "f27": ["發現送鑑資料錯置時立即提出，並保留向法院陳報的書面紀錄。", "具體列舉送鑑資料中身分與內容的錯誤，並附上正確的資料供法院核對。", "正式向法院查詢送鑑流程，了解資料錯置發生的原因與後續處理方式。"], "f28": ["分別分析醫師、護理師等各醫療人員的角色與責任，讓責任分析更加精確。", "製作各醫療人員職責的對照表，讓每個人在事件中的角色清楚呈現。", "具體提出交班過程的問題，並整理相關的交班紀錄作為補充依據。"], "f29": ["把握言詞辯論終結前補充意見的時機，讓重要論點能被法院納入考量。", "在法院指定期限內完成鑑定疑點的書面整理，並排序各疑點的重要性。", "及早確認判決前剩餘的程序選擇，並規劃判決後可能採取的步驟。"], "e0": ["依個案情形具體確認期限的計算方式，避免因誤算而錯過期限。", "整理就診、發現與通知等相關日期，研判期限的起算點並記入時程表。", "分別確認申訴與其他程序的時程，安排各程序進行的先後順序。"], "e1": ["將期限管理納入調解期間的規劃，避免調解期間錯過其他程序的期限。", "在調解開始前及早確認時效狀況，並把可能的屆滿日標記清楚。", "與調解同步進行正式程序的準備，讓調解不成立時能夠順利銜接。"], "e2": ["判斷法院通知的輕重緩急，並安排優先處理的事項與負責的人。", "核對法院文件的送達日期，作為計算各項期限的基礎，並記入時程表。", "以書面紀錄與承辦單位的每次聯繫，保留聯繫的時間與內容。"], "e3": ["規劃等待院方回覆期間的權利管理，避免因等待而影響自身的權利。", "建立完整的往來日期紀錄，包括寄出、收到與回覆的時間，作為日後依據。", "另行查明法律期限並定期檢查，不因等待院方回覆而延後處理。"], "e4": ["全面評估文件日期錯誤對案件的影響，並整理正確的日期資料。", "附上可以核對的原始文件，修正時間線，並讓後續文件改用正確的日期。", "具體確認日期錯誤是否影響相關期限，並安排必要的處理時程。"], "e5": ["比較繼續談判與申請調解各自的利弊，評估適合本件的處理方式。", "事先了解調解程序的內容、效果與所需準備的資料，再決定是否申請。", "規劃談判與調解並行時的時程與資料管理，安排兩者的資料分工。"], "e6": ["研判知悉損害的時點對期限計算的影響，並整理相關的時間證據。", "詳細記錄發現損害的經過並註明日期，作為日後主張期限起算的依據。", "具體確認期限是否已經屆滿，並依結果安排後續的處理時程。"], "e7": ["規劃存證信函寄出後的後續步驟，並準備對方不回應時的方案。", "研析存證信函在法律上的效果，並保留寄送與送達的完整紀錄。", "一併安排存證信函後續措施的時程，讓後續程序能夠順利進行。"], "e8": ["逐一確認開庭或程序延期對各項期限的影響，並更新時程表。", "保存延期通知原件，作為日後主張的依據，並歸入案件資料夾。", "另行核對其他程序的期限，避免因單一程序延期而遺漏其他期限。"], "e9": ["院方窗口變動後加強進度追蹤，避免案件因換人而停滯不前。", "以書面要求院方確認目前的處理進度，並保留每次查詢的紀錄。", "一併評估等待期間可能的時效風險，並安排必要的因應措施。"], "e10": ["規劃取得調解不成立文件後的步驟，排定起訴前各項準備的時程。", "收到調解不成立的文件後，第一時間確認後續期限並記入時程表。", "整理案件爭點與證據，準備進入訴訟程序所需的書狀與資料。"], "e11": ["仔細核對法院改期通知的內容，避免因誤讀而錯過開庭。", "逐項確認新通知的日期、時間與法庭地點，並記入行事曆。", "對通知內容有疑問時正式向法院查詢，並保留查詢的時間與結果。"], "e12": ["判斷補件期限內各項資料的優先順序，並安排資料的補充時程。", "先行回覆現有資料，說明尚缺的部分與預計補齊的時間。", "正式向法院詢問展延補件期限的可能性，並保留詢問的紀錄。"], "e13": ["分析雙方往來內容，判斷協議是否已經成立，以及已確認的範圍。", "分別整理雙方已確認與尚未確認的內容，標出仍待討論的條款。", "協商期間持續管理其他程序的期限，避免因協商而錯過期限。"], "e14": ["事先釐清申訴程序與其他程序之間的關係，安排各程序的先後順序。", "分別確認申訴、調解與訴訟各程序的規定與期限，並記入時程表。", "完整保存申訴的紀錄與回覆，供後續其他程序參考使用。"], "e15": ["立即掌握判決書送達後的各項時程，並將相關期限記入時程表。", "收到判決後首先確認上訴期限，避免因整理資料而錯過上訴時間。", "分析判決理由與認定的事實，評估是否上訴以及上訴的重點。"], "e16": ["對照協議條款，研擬院方逾期付款的處理方式，並保留逾期紀錄。", "擬定正式且具體的催告內容，載明付款期限與逾期後的處理方式。", "檢視協議中的違約條款，評估下一步可以採取的程序與時程。"], "e17": ["逐一確認每位家屬收到文件的送達日期，避免計算期限時出錯。", "分別保存每位家屬的送達紀錄，並依各自日期計算相關期限。", "對送達或期限有疑問時，向法院確認程序上的問題並保留紀錄。"], "e18": ["審慎判斷對方的口頭承諾能否延長期限，避免因誤信而錯過期限。", "以書面確認延長的內容與期間，並請對方簽名或以回信確認。", "另行查明實際期限，不依賴對方的說法，並將期限記入時程表。"], "e19": ["分析取得病歷的時點與期限起算之間的關係，作為計算期限的依據。", "完整記錄病歷申請與收件的日期，並保存相關的收件憑證。", "依具體事實確認時效的起算點，並將可能的屆滿日標記清楚。"], "e20": ["留意案件移轉時的程序銜接，避免移轉期間錯過任何期限。", "仔細核對移送通知的內容，確認新的承辦單位與聯絡方式。", "保存原案的文件與紀錄，整理成案件資料夾，便於後續程序使用。"], "e21": ["向承辦單位查詢申請是否已經受理，避免以為已送出卻未受理。", "追蹤收件狀態並保留查詢紀錄，將受理日期記入案件時程表。", "了解程序受理後的具體法律效果，並安排後續的處理步驟。"], "e22": ["事先評估撤回申訴可能造成的影響，避免撤回後才發現影響權益。", "在決定前確認撤回的法律效果，並評估交換條件是否值得。", "將對方提出的交換條件以書面呈現，並請對方簽名確認。"], "e23": ["期限將至時判斷緊急處理的方式，安排資料準備的先後順序。", "優先確認最近的法律期限，並依期限排出必須完成的工作。", "備齊資料再進行諮詢，讓諮詢時間能聚焦在關鍵問題上。"], "e24": ["評估對方不回應時可以採取的下一步，並準備後續程序所需資料。", "保存信函送達的回執，作為日後主張的依據，並記下送達日期。", "依期限規劃後續可以進行的程序，並安排資料準備與提出的順序。"], "e25": ["分別了解刑事與民事程序的期限規定，並比較兩者的差異。", "逐一確認刑事與民事兩種程序的規定與期限，並分別記入時程表。", "整理知悉事件時間的紀錄，供刑事與民事兩種程序一致使用。"], "e26": ["評估病歷缺頁對紀錄效力的影響，並確認缺頁的內容與頁碼。", "正式向院方提出病歷缺頁的補正請求，並保留申請與回覆的書面紀錄。", "完整保存每次收到的病歷版本，並在封面標示收件日期與總頁數。"], "e27": ["配合訴訟進度，研擬新增醫療費用的主張方式，整理費用與損害的關聯。", "按時間排列新增的醫療單據並製作明細表，方便法院核對費用。", "及早確認追加請求的程序與期限，避免錯過提出的時點。"], "e28": ["專業評估收到的律師函應如何回應，並了解對方的主要訴求。", "辨認律師函的性質與要求，標出需要回應的事項與期限。", "審慎規劃回覆的策略與時機，避免回覆內容對日後程序不利。"], "e29": ["專業評估判決確定後仍可考慮的選項，並整理判決的重點。", "以原判決處理的範圍作為判斷起點，了解程序上的限制。", "依具體情形評估救濟的可能性，並說明可能的時程與成本。"]};
 function wySvcHide(){wySvcBox.style.display='none';wyCurOpt=null}
 function wySvcShow(){const t=wyCurOpt||WY_MED_SVC[current];if(!t||(current==='computer')){wySvcHide();return}wySvcBox.querySelector('span').textContent=t;wySvcBox.style.display='block'}

 el.querySelector('#wyMedClose').onclick=()=>el.style.display='none';

 const patientTopics=[['手術後神經損傷','患者術後持續不適，想了解手術風險是否充分告知。'],['急診延誤診斷','家屬質疑急診評估與後續處置是否及時。'],['癌症檢查延誤','檢查結果異常，患者質疑追蹤通知的流程。'],['一場改善生活的手術，卻帶來意外困擾','一名患者接受非緊急性的自費手術後，出現持續不適，影響日常生活，也開始質疑術前風險是否充分告知。'],['麻醉後併發症','患者在麻醉後出現異常，家屬希望釐清監測與應對。'],['產科醫療爭議','生產過程發生緊急狀況，家屬想確認醫療決策。'],['用藥錯誤爭議','患者用藥後出現不良反應，想確認醫囑與給藥紀錄。'],['住院跌倒受傷','患者住院期間跌倒，家屬質疑防護與照護安排。'],['術後感染爭議','術後發生感染，患者想了解感染控制及追蹤措施。'],['病歷記載爭議','患者發現病歷記載與記憶不同，想核對完整資料。']];
 const providerTopics=[['手術風險與求償','患者術後提出求償，院方需要整理告知及診療紀錄。'],['急診分流爭議','家屬質疑候診時間，院方需要釐清分流依據。'],['檢查報告通知爭議','患者稱未收到通知，院方需確認追蹤及聯繫紀錄。'],['醫療契約與效果爭議','患者對自費療程成果不滿，院方需要檢視契約與說明。'],['麻醉監測爭議','家屬質疑監測處置，院方需要核對完整時序。'],['產科緊急處置爭議','緊急處置引發爭議，院方需要整理當時判斷依據。'],['處方與給藥爭議','患者主張用藥受損，院方需要確認醫囑及執行紀錄。'],['住院照護責任','患者住院發生意外，院方需要釐清照護與防護流程。'],['院內感染爭議','患者質疑感染控制，院方需檢視相關措施與紀錄。'],['病歷保存與調閱','病歷完整性受到質疑，院方需確認保存與調閱程序。']];
 const facts=[
 ['知情同意','簽署同意書不代表醫療院所當然免責，仍須依具體情況檢視告知與處置。'],['醫療風險','發生併發症不必然代表醫療疏失，仍要檢視當時的醫療判斷。'],['申請病歷','可依適用規定向醫療機構申請病歷複製本，並確認所需範圍。'],['病歷時間軸','將檢查、診斷、用藥與處置按日期排列，有助於釐清爭點。'],['醫療調解','醫療爭議可以評估適用的調解程序，並事先整理事實與資料。'],['患者隱私','醫療資訊涉及個人隱私，公開或轉傳前應注意合法性。'],['醫療費用','醫療支出應保留收據及明細，以利評估可能的損害。'],['術前說明','非緊急手術也要重視治療目的、替代方案及相關風險說明。'],['醫療紀錄','護理紀錄、醫囑及檢驗資料都可能是釐清爭議的重要線索。'],['醫病溝通','爭議發生時，盡量保留客觀、完整的書面溝通紀錄。']];
 const factTitles=['檢驗報告','醫療影像','麻醉紀錄','急診分流','轉診流程','用藥安全','處方紀錄','護理交班','手術紀錄','術後追蹤','診斷告知','醫療常規','因果關係','損害證明','照護紀錄','院內感染','醫療契約','自費項目','療程期待','告知文件','醫師說明','申訴管道','資料保存','紀錄補記','個資保護','調解準備','訴訟時效','醫療鑑定','醫院回應','專業評估'];
 factTitles.forEach(t=>facts.push([t,'遇到'+t+'相關疑問，應先保存完整資料，依個案事實及適用規範進一步評估。']));
 const detectiveTitles=['消失的30分鐘','交班紀錄疑點','檢驗報告日期','手術同意書版本','麻醉紀錄缺頁','醫囑與給藥時間','急診分流紀錄','護理觀察落差','術後追蹤通知','影像報告差異','感染監測紀錄','轉診交接資訊','住院跌倒紀錄','補記病歷時間','收據與療程紀錄'];
 const ecgTitles=['術後心率逐漸加快','術後疑似出血','胸痛患者病情變化','昏厥患者的心律異常','麻醉期間血氧下降','麻醉恢復期呼吸異常','心房顫動','心跳過慢','危險性心室心律異常','嚴重感染與生命徵象變化','用藥後疑似嚴重過敏','患者突然意識不清','夜間監測警報','急救前後的監測變化','儀器雜訊與真正異常'];
 let factIndex=0,detectiveIndex=0,ecgIndex=0,storyIndex=0,storyRole='patient';
 function storyChoose(){title.textContent='雙人沙發｜醫療故事';body.textContent='從哪個角度聽故事？';choices.replaceChildren();button('患者／家屬',()=>storyShow('patient',0));button('醫療院所',()=>storyShow('provider',0));}
 function storyShow(role,i){storyRole=role;storyIndex=i;const d=(role==='patient'?patientTopics:providerTopics)[i];title.textContent=d[0];body.textContent=d[1];choices.replaceChildren();wyCurOpt=WY_MED_STORY[d[0]]||null;wySvcShow();button('下一個故事',()=>storyShow(role,(i+1)%10));button('返回身分選擇',storyChoose);}
 function bookShow(){const d=facts[factIndex++%facts.length];title.textContent='大書櫃｜'+d[0];body.textContent=d[1];choices.replaceChildren();button('再翻一本',bookShow);wyCurOpt=WY_MED_BOOK[d[0]]||null;wySvcShow();}
 function detectiveShow(){const t=detectiveTitles[detectiveIndex++%detectiveTitles.length];title.textContent='醫療偵探｜'+t;body.textContent='調查任務：比較三份紀錄，找出需要進一步核對的線索。';choices.replaceChildren();[['病歷紀錄','先確認診療經過與記載時間。'],['護理紀錄','核對觀察、通知及交班內容。'],['檢查報告','比對檢查時間、結果及後續處置。']].forEach(([a,b])=>button(a,()=>{body.textContent=b;}));button('查看調查結果',()=>{body.textContent='關鍵是比對不同資料的時間、內容與完整性；單一差異不能直接認定疏失，仍須進一步查證。';});button('下一個案件',detectiveShow);}
 function ecgShow(){const t=ecgTitles[ecgIndex++%ecgTitles.length];title.textContent='心電圖監測｜'+t;body.textContent='監測畫面出現變化，什麼時候應提醒醫療團隊評估？';choices.replaceChildren();['發現異常變化時即依臨床情況評估','等到下一次例行巡房','只看單一數字，不確認患者狀況'].forEach((a,i)=>button(a,()=>{body.textContent=i===0?'答對了！應結合病人狀況、監測趨勢與臨床規範及時評估。':'不建議只等待或只看單一數字；應依患者情況與監測趨勢及時評估。';}));button('下一個監測事件',ecgShow);}
 function deskHome(){title.textContent='接待櫃檯｜德威陽';body.textContent='歡迎來到德威陽，想先了解什麼？';choices.replaceChildren();button('患者／家屬法律需求',()=>{body.textContent='可先整理病歷、醫療經過及相關損害資料，再評估法律諮詢。';});button('醫療院所法律需求',()=>{body.textContent='可協助醫療機構檢視診療紀錄、風險、申訴及爭議處理。';});button('諮詢與委任流程',()=>{body.textContent='可先聯繫本所說明案件類型，安排諮詢後再確認委任範圍。';});button('聯絡資訊與複製',contactHome);}
 function contactHome(){title.textContent='德威陽｜聯絡資訊';body.textContent='點擊即可複製聯絡資料。';choices.replaceChildren();[['LINE','@wylaw'],['官網','weiandyang.com'],['Facebook','weiandyang'],['Instagram','weiyang_ceo']].forEach(([k,v])=>button(k+'｜'+v,()=>{if(k==='LINE'){try{window.wyTrack&&window.wyTrack('line_click',{where:'medical-island'})}catch(e){}window.open('https://line.me/R/ti/p/@wylaw','_blank','noopener,noreferrer');return}navigator.clipboard?.writeText(v);body.textContent='已選取：'+v+'（可複製使用）';}));button('返回接待櫃檯',deskHome);}
 const liabilityState={notice:false,records:false,causation:false};
 const customMedical={
  mediation:[' 醫療爭議協商桌','雙方對手術結果有不同看法。先選一個協商步驟。',[
   ['先核對爭議事實','整理診療時間線、病歷與雙方疑問，確認需要釐清的事項。'],
   ['討論調解方案','依醫療爭議處理程序評估調解，記錄雙方提出的條件。'],
   ['協商未成怎麼辦','保留往來紀錄，請專業人士評估後續法律途徑及期限。']]],
  consent:['手術告知展示桌','簽了同意書，醫師就一定免責嗎？',[
   ['看同意書','簽名只是證據之一，仍需確認告知內容及當時情況。'],
   ['看告知過程','比較風險、替代方案與患者提問是否得到適當說明。'],
   ['看事件時間軸','從就診檢查、治療告知到術後追蹤，逐段核對紀錄與時間。']]],
  standards:['醫療常規展示','人體模型與診療資料，哪個才是判斷醫療責任的依據？',[
   ['診療當時資訊','應考量當時可得的症狀、檢查與臨床資訊。'],
   ['鑑定意見','專業鑑定可協助分析醫療常規，但仍須結合其他證據。'],
   ['結果與過失','治療結果不佳，並不自動等於醫療疏失。']]],
  forensics:[' 醫療影像證據中心','三份模擬資料，請選擇你要先比對的線索。',[
   ['影像拍攝時間','確認影像日期與症狀變化，避免把不同時點混在一起。'],
   ['影像報告版本','核對原始影像、報告與補充紀錄是否一致。'],
   ['醫療常規與鑑定','結合當時臨床資訊、影像與鑑定意見，分析注意義務及因果關係。']]],
  timeline:['醫療事件時間軸','醫療爭議往往發生在不同時間點，先看哪一段？',[
   ['就診與檢查','核對症狀、分流、檢驗時間及相關紀錄。'],
   ['治療與告知','確認治療決策、風險告知與同意過程。'],
   ['術後與追蹤','核對病情變化、醫囑、交班與追蹤安排。']]],
  records:[' 病歷證據閱覽台','病歷資料不只一張紙，請選擇查看項目。',[
   ['醫囑與護理紀錄','核對給藥、觀察與交班時間，保存完整副本。'],
   ['檢驗與影像','比對報告日期、原始資料與臨床處置。'],
   ['同意書與收據','確認告知文件、支出憑證及事件時間線。']]]
 };
 function customHome(action){const d=customMedical[action];title.textContent=d[0];body.textContent=d[1];choices.replaceChildren();d[2].forEach(([q,a])=>button(q,()=>{body.textContent=a;choices.replaceChildren();button('↩ 查看其他項目',()=>customHome(action));button('✕ 繼續探索',()=>el.style.display='none');}));}
 function liabilityHome(){title.textContent=' 醫療責任條件分析';choices.replaceChildren();const {notice,records,causation}=liabilityState;
 const notes=[];
 notes.push(notice?'告知：已有告知資料，仍要檢視內容是否充分及是否符合當時情況。':'告知：尚缺告知內容與同意過程資料，不能只憑有無簽名判斷。');
 notes.push(records?'病歷：已有相關紀錄，需核對時間、完整性與實際處置。':'病歷：紀錄仍不完整，宜先依法取得並保存診療、護理與檢驗資料。');
 notes.push(causation?'因果：已有損害與因果資料，仍須專業評估其證明力。':'因果：尚未釐清損害是否與特定診療處置相關，不能直接認定責任。');
 body.textContent='請切換三個條件（已勾選＝有初步資料）：\n\n'+notes.join('\n')+'\n\n以上僅是證據盤點；是否成立責任仍須綜合醫療常規、注意義務、損害與個案證據。';[
 ['notice','告知與同意'],['records','病歷是否完整'],['causation','損害因果關係']].forEach(([key,label])=>button((liabilityState[key]?'☑ ':'□ ')+label,()=>{liabilityState[key]=!liabilityState[key];liabilityHome()}));button('重設條件',()=>{Object.keys(liabilityState).forEach(k=>liabilityState[k]=false);liabilityHome()});button('✕ 繼續探索',()=>el.style.display='none');}

  // v130: 150 dedicated medical interactions; original geometry and unrelated hotspots remain intact.
  const wyZoneData={"mediation":[["45萬元的和解","王先生膝關節手術後仍需復健，醫院否認疏失但提出45萬元和解。未來費用還不確定。","接受45萬元，一次解決","先談目前損失，保留後續協商空間","同意金額，但要求分期付款保障","想早點結束爭議可以理解，但最好先了解復健情況，別急著決定。","可以把已發生與可能新增的費用分開談，並寫清楚協商範圍。","付款方式也重要，應約定各期金額、日期及遲延處理。"],["和解書的那一句","醫院願意賠償，草案卻寫「放棄一切相關請求」。病患還在追蹤治療。","照原文簽署","要求限縮放棄範圍","先請律師看條款","簽署前要了解這句可能涵蓋哪些未來請求。","可以具體列出已解決事項，避免範圍含糊。","帶上病歷及草案一起評估，才能知道條款風險。"],["口頭答應的賠償","協商會上院方說願意負擔復健費，會後卻沒有書面紀錄。","先相信口頭承諾","寄信確認內容","等下次會議再談","口頭承諾日後容易有認知差異，付款條件仍宜確認。","把金額、期間和付款方式寫明，請對方回覆確認。","下次會議前可先整理雙方說法，避免重新談起。"],["醫院只願付醫療費","病患因治療爭議請假三個月，醫院只願補償醫療支出。","接受現有項目","提出薪資損失證明","要求一次提高總額","先確認接受是否代表其餘損害一併結清。","可整理請假、薪資及收入資料，具體說明損失。","總額仍須有計算依據，避免只剩立場拉鋸。"],["家屬與病患意見不同","病患想和解，家屬認為金額太低，雙方在會議前爭執。","由家屬主導","先確認病患意願","暫緩簽署","要先確認誰有權決定及簽署，家屬意見不能直接取代本人。","把本人重視的條件列出來，協商方向會更清楚。","尚未取得共識時先不要匆忙簽字。"],["分期付款的風險","醫院同意賠償80萬元，但希望分八期付清。","同意八期","要求逾期條款","改談一次付款","要確認每期日期與實際支付能力。","可約定逾期處理、剩餘款項及履約保障。","一次付款較單純，但仍要看對方能否接受及履行。"],["保密條款太廣","院方提出保密條款，連向其他醫師詢問後續治療都可能受限制。","照單全收","要求醫療例外","刪除整條","先辨認條款是否妨礙必要醫療、法律諮詢。","可明列就醫、依法申報及專業諮詢等必要例外。","可談刪除，但也應預想對方可能提出的替代條件。"],["醫院要求先撤告","雙方談妥金額，院方要求病患先撤回程序才付款。","先撤回","要求同步履行","先收款再撤回","先撤回可能減少後續談判保障，須確認程序效果。","可以協商付款與撤回的先後或同步安排。","先收款較有保障，但仍須以雙方可執行的條件寫清楚。"],["賠償包含看護嗎","患者出院後需家人照顧，院方認為沒有聘僱看護就不該列入。","不再主張","提出照護明細","折衷談固定金額","先確認實際照護需求與相關證明，不必只看有無聘人。","可整理照護期間、內容及必要性供協商參考。","折衷金額可以談，但須確認是否包含未來照護。"],["復健尚未結束","雙方快談妥，但醫師仍無法確定還要復健多久。","現在結案","先談已發生費用","等治療穩定再談","應先理解結案條款是否會涵蓋後續費用。","可區分確定與未確定損失，討論處理方式。","等待可能有助估算，但要留意權利期限。"],["調解時突然加碼","院方在會議中提出新條件，要求當天簽署。","當場接受","帶回審閱","請對方逐條說明","時間壓力下更要確認新條件是否改變原本約定。","可以要求合理審閱時間，不必當場決定。","逐條確認金額、付款及權利放棄範圍，留下紀錄。"],["只願意道歉","病患希望獲得補償，醫院願道歉卻不談費用。","接受道歉","分開談道歉與金額","要求書面說明","道歉可能有意義，但不等於其他爭議已解決。","可以分別列出希望取得的說明與實際損失。","書面說明有助釐清立場，內容仍須核實。"],["兩家醫院互推責任","病患先後在兩院治療，協商時雙方都說問題出在另一家。","只找第一家談","邀請兩家釐清","先整理轉診資料","單找一家可能漏掉關鍵診療環節。","可分別列出兩院處置及爭議，再評估共同協商可能。","整理轉診時間及資料，有助讓討論聚焦。"],["醫院提議折抵療程","院方不願退款，改提供等值的後續療程。","接受療程","改談現金退款","先確認療程風險","先看療程是否符合實際需要，不宜只比較標價。","可比較契約內容、未完成服務及退款依據。","如仍有醫療疑慮，先確認適切性再決定。"],["診所突然換負責人","談到一半診所換經營者，新窗口說先前承諾不算。","重新談起","拿出往來紀錄","直接要求簽約","要先確認原承諾主體及新窗口權限。","整理信件、訊息與會議紀錄，確認承諾內容。","簽約前要確認真正負擔義務的是誰。"],["保險公司加入協商","醫院說賠償要等責任保險審核，病患擔心拖太久。","等保險結果","要求處理時程","直接與醫院續談","保險審核與當事人權利並非完全相同，須留意期限。","可請對方提供預計回覆日期及聯絡窗口。","可持續釐清院方立場，不必把協商全交給保險公司。"],["和解金匯給誰","院方願付款，但家屬要求匯入自己的帳戶，病患並未明確同意。","照家屬要求","確認病患授權","改由病患收款","未確認受款權限，可能衍生付款爭議。","建議核對本人意思與授權文件。","由有權受領者收款較清楚，帳戶資訊仍須核實。"],["醫院只給總額","院方報出60萬元，卻不願說明包含哪些費用。","接受總額","要求列出項目","自行提出計算表","接受前應確認是否連精神慰撫金等項目都已結清。","列出各項損失與給付範圍，可減少後續爭議。","自行估算有助談判，但應附可查證的資料。"],["會議錄音爭議","雙方對上次協商內容各說各話，這次有人想全程錄音。","不錄音","事先討論紀錄方式","請第三方製作紀錄","不錄音也可要求書面紀錄及會後確認。","錄音涉及情境與法律風險，宜先釐清方式及告知問題。","第三方紀錄可降低歧見，仍應核對內容。"],["醫院要求刪文","院方願提高賠償，但要求病患刪除先前社群貼文。","同意刪文","確認具體範圍","拒絕綁定","先評估貼文內容與承諾的法律效果。","可以明確約定哪些內容及何時處理，避免無限擴張。","拒絕是談判選項，但要留意公開指控本身的風險。"],["協商只有十分鐘","院方安排很短的會議，病患擔心重要問題講不完。","先談金額","先談爭點","要求續會","直接談金額前宜先確認損害與付款範圍。","可預先列三項核心問題，讓會議有效率。","時間不足可請求續會並留下待確認事項。"],["醫院要病患自行估價","院方說「你們開個價」，家屬不知道怎麼算。","憑感覺開價","整理損失明細","先問對方方案","金額最好有支出及損害依據，避免失去協商焦點。","可分類醫療、照護、收入及其他損害，逐項估算。","詢問院方方案可以，但仍要掌握自己的損失資料。"],["院方只願給折價券","自費治療有爭議，診所只願提供下次療程折價。","接受折價","談部分退款","要求說明計算","折價券是否有實際用途，要看是否仍願意接受療程。","可依契約、已提供服務及爭議內容談退款。","先釐清折價金額與使用限制，避免名義補償落空。"],["和解書沒有付款日","雙方同意金額，草案卻只寫「儘速支付」。","先簽再說","補明確日期","要求付款證明","沒有明確期限容易產生履約爭議。","建議寫清付款日期、方式與遲延處理。","付款完成後保存憑證，仍不能替代事前條款。"],["跨縣市調解","病患住南部、醫院在北部，往返調解成本很高。","每次親自到場","詢問遠距可能","委託代理出席","親自參與可直接溝通，但須評估交通與身體負擔。","可向承辦單位確認是否有合法適用的遠距方式。","代理需確認程序規則及授權範圍。"],["院方臨時換代表","調解當天醫院代表說沒有決定賠償金額的權限。","照常談細節","要求確認授權","另約有權人到場","可以先釐清事實，但不宜把未授權承諾當成定案。","請對方確認授權範圍及內部核決流程。","另約會議有助提高效率，也要留意期限。"],["談妥後又反悔","雙方用訊息確認金額，院方隔天表示要重新評估。","直接認定已和解","保存訊息核對","再約一次確認","是否已成立協議須看雙方意思及條件是否確定。","完整保存訊息、附件及時間，方便評估法律效果。","可釐清尚未定案的是哪些條款，不必全部重談。"],["賠償附帶不再就醫","醫院願退款，卻要求病患不得再向院方要求後續診療資料。","接受條件","刪除資料限制","改談合理界線","先確認是否妨礙依法申請病歷及後續醫療需求。","可要求刪除不合理限制，保留合法資料權利。","協商界線時要把可執行範圍寫清楚。"],["調解費用誰出","雙方同意請專業人士協助，但對費用分攤沒有共識。","自己全部負擔","各付一半","請先確認費用","先衡量費用與爭議金額是否相稱。","平均分擔是選項，仍須雙方同意。","先確認費用項目、付款時間及誰負擔。"],["結案前最後確認","病患準備簽和解書，發現姓名、病歷日期與案件編號有錯。","先簽後改","要求修正再簽","拍照留下版本","重要資訊錯誤可能影響履行與爭議範圍。","建議核對當事人、日期、金額及條款後再簽。","保存版本有幫助，但仍要確保正式文本正確。"]],"records":[["七個工作日", "【病患方】父親手術後過世，家屬申請病歷，醫院說病歷室很忙，要一個月後才能給。", "等一個月", "每天打電話催", "直接到衛生局檢舉", "發生醫療爭議時，醫院應在 7 個工作日內提供。多等一個月，等於讓證據多一個月的變數。\n\n依據：醫療事故預防及爭議處理法第 10 條", "口頭催促沒有紀錄，日後很難證明醫院有拖延。\n\n依據：醫療事故預防及爭議處理法第 10 條", "可以促使醫院提供，但雙方關係可能立刻緊繃，影響之後的說明與調解。\n\n依據：醫療事故預防及爭議處理法第 10 條"], ["只給一頁摘要", "【病患方】醫院只給一頁病歷摘要，說完整病歷是內部文件，不能外流。", "有摘要就夠了", "要求完整複製本", "要求當場閱覽", "摘要是醫院整理過的版本，關鍵的時間點、醫囑和護理觀察，往往不在裡面。\n\n依據：醫療法第 71 條、個人資料保護法第 3 條、第 10 條", "病人有權要求病歷複製本，醫院不得無故拒絕；但哪些資料算在病歷裡，常常有爭執。\n\n依據：醫療法第 71 條、個人資料保護法第 3 條、第 10 條", "閱覽和複製本是兩種不同的權利，醫院不能用「已給複製本」拒絕閱覽，反之亦然。\n\n依據：醫療法第 71 條、個人資料保護法第 3 條、第 10 條"], ["被塗掉的一段", "【病患方】病歷影本上有一段被塗黑，旁邊沒有簽名，也沒有日期。", "應該只是筆誤", "馬上打給醫師質問", "先保存影本", "病歷修改必須畫線、簽名並註明日期，不得塗燬。不合規定的修改，本身就是爭點。\n\n依據：醫療法第 68 條", "對方可能因此提高戒心，之後取得其他資料反而更困難。\n\n依據：醫療法第 68 條", "影本有保存價值，但常看不出原件的修改痕跡；原件和影本的差異，往往才是爭點所在。\n\n依據：醫療法第 68 條"], ["兩個版本", "【病患方】第一次和第二次申請拿到的病歷不一樣，第二份多了幾行護理紀錄。", "以新版本為準", "以舊版本為準", "兩份都留著", "補寫的時間點，可能正好在爭議發生之後，兩份的差異本身就是證據。", "舊版不一定完整，只主張舊版，容易被說是挑對自己有利的內容。", "兩份都要保存，但差異代表什麼，需要對照醫療常規和時間軸判讀。"], ["兩年前的授權書", "【醫院方】保險理賠員拿著病人兩年前簽的授權書，要調整本病歷，授權範圍寫「所有醫療資料」。", "照授權書全部給", "只給和理賠有關的部分", "拒絕，要求法院公文", "病歷屬於特種個資。授權太久、範圍太廣，病人事後可以主張超出必要範圍，診所可能有洩密責任。\n\n依據：個人資料保護法第 6 條、醫療法第 72 條", "風險較低，但有關的範圍怎麼劃，要看授權書寫法和理賠項目，劃錯一樣有責任。\n\n依據：個人資料保護法第 6 條、醫療法第 72 條", "法律上不一定需要法院公文，硬擋可能讓病人理賠延誤，反過來投訴診所。\n\n依據：個人資料保護法第 6 條、醫療法第 72 條"], ["檢察官來函", "【醫院方】檢察官發函，要調一位病人的病歷，這位病人是刑事案件的被告。", "照公文全部給", "先徵求病人同意", "以醫病保密為由拒絕", "依法令提供，不算無故洩漏；但公文寫的期間和範圍要核對，多給的部分仍有風險。\n\n依據：醫療法第 72 條", "檢察官依法調取，不以病人同意為前提，拖延可能被認為不配合偵查。\n\n依據：醫療法第 72 條", "保密義務不能對抗合法的調取，院所反而可能面臨其他處分。\n\n依據：醫療法第 72 條"], ["前夫要孩子的病歷", "【醫院方】孩子的父親來電，說正在打監護權官司，要調孩子的病歷。", "他是爸爸，就給", "一律拒絕", "請他提出證明文件", "父母是否都能代理，要看親權如何分配。給錯人，醫院要負洩密責任。\n\n依據：醫療法第 71 條、第 72 條", "如果他仍是法定代理人，拒絕可能違反提供病歷的義務。\n\n依據：醫療法第 71 條、第 72 條", "要求文件有其依據，但哪些文件足以證明代理權，例如法院裁定、離婚協議，要看親權如何約定。\n\n依據：醫療法第 71 條、第 72 條"], ["兄弟意見不同", "【醫院方】病人過世，長子申請病歷，次子打電話說他反對，不准醫院給。", "給長子", "等兄弟談好再說", "兩個人都不給", "法律規定繼承人可以申請病歷複製本，並未要求全體繼承人同意。\n\n依據：醫療事故預防及爭議處理法第 10 條", "法律沒有這個要件，拖延可能違反 7 個工作日的提供義務。\n\n依據：醫療事故預防及爭議處理法第 10 條", "可能同時遭到雙方投訴，也違反提供病歷的義務。\n\n依據：醫療事故預防及爭議處理法第 10 條"], ["要求刪掉一句話", "【醫院方】病人看到病歷寫他「長期飲酒」，覺得很難看，要求醫院刪掉。", "照病人意思刪除", "直接拒絕", "加註病人的說明", "病歷不得塗燬。刪掉可能違規，日後也失去證明治療過程的紀錄。\n\n依據：醫療法第 68 條、個人資料保護法第 11 條", "可以，但如果記載確實有誤，病人可以依個資法請求更正。\n\n依據：醫療法第 68 條、個人資料保護法第 11 條", "加註可以保留病人的說法，但加註的方式仍受病歷增刪規定的限制。\n\n依據：醫療法第 68 條、個人資料保護法第 11 條"], ["十年前的病歷", "【醫院方】診所要搬家，想把十年前的病歷全部銷毀。", "超過 7 年就全部銷毀", "全部保留", "交給回收公司處理", "一般病歷至少保存 7 年，但未成年人的病歷，要保存到成年後再 7 年。\n\n依據：醫療法第 70 條、個人資料保護法第 6 條", "不會違反保存期限，但儲存成本高，個資保護責任也一併延長。\n\n依據：醫療法第 70 條、個人資料保護法第 6 條", "病歷是特種個資，銷毀過程外洩，診所要負責。\n\n依據：醫療法第 70 條、個人資料保護法第 6 條"], ["診所關門了", "【病患方】看了多年的診所突然歇業，病人需要過去的病歷做後續治療。", "算了，重新檢查", "找原本的醫師要", "先問衛生局", "診所歇業不代表病歷消失，有承接者時必須繼續保存。\n\n依據：醫療法第 70 條第 2 項", "依法負責保存病歷的，不一定是醫師本人，找錯對象常常拖延時間。\n\n依據：醫療法第 70 條第 2 項", "衛生局可以協助查詢病歷去向；依法沒有承接者時，病人可以要求交付自己的病歷。\n\n依據：醫療法第 70 條第 2 項"], ["風險欄位是空白的", "【病患方】病歷裡的手術同意書，併發症和風險的欄位一個都沒打勾。", "簽了名就算同意", "認定醫院一定有錯", "請當時在場的家屬回想", "簽名不等於說明充分，空白的欄位反而可能證明說明不完整。\n\n依據：醫療法第 63 條", "說明不足不等於醫療過失，兩件事要分開評估。\n\n依據：醫療法第 63 條", "有幫助，但口頭回憶容易被質疑，需要搭配其他證據。\n\n依據：醫療法第 63 條"], ["進手術室前才簽", "【病患方】進手術室前十分鐘，護理師拿同意書請病人簽名，醫師沒有出現說明。", "反正都簽了", "主張同意書無效", "只追究手術結果", "衛福部明白表示，臨上手術台才簽同意書，告知過程顯然不妥。\n\n依據：醫療法第 63 條", "不一定無效，還要看事前是否另有說明。\n\n依據：醫療法第 63 條", "忽略告知問題，可能少了一個重要的主張。\n\n依據：醫療法第 63 條"], ["找不到麻醉同意書", "【病患方】病歷裡只有手術同意書，找不到麻醉同意書。", "沒差，都是同一個手術", "認定醫院沒做告知", "等打官司再提", "手術同意書和麻醉同意書是兩份，法律都有要求。\n\n依據：醫療法第 63 條", "可能只是沒有歸檔，也可能真的沒有簽，兩種情況的法律效果不同。\n\n依據：醫療法第 63 條", "越晚提出，醫院越有時間補文件，事實越難釐清。\n\n依據：醫療法第 63 條"], ["主任的道歉", "【病患方】醫院主任在說明會上誠懇道歉說「是我們疏忽」，家屬想錄音留作證據。", "偷偷錄下來", "請主任寫成書面", "不錄，先申請病歷", "錄音是否合法、能不能用，要看錄音的場合和方式；說明會上的道歉內容，法律另有限制，除雙方同意外，不能在訴訟中當作證據。\n\n依據：醫療事故預防及爭議處理法第 6 條、第 7 條", "主任多半不會簽，就算簽了，同樣受到不能當證據的限制。\n\n依據：醫療事故預防及爭議處理法第 6 條、第 7 條", "真正能證明疏失的，通常是病歷和各項紀錄。\n\n依據：醫療事故預防及爭議處理法第 6 條、第 7 條"], ["被刪掉的 LINE", "【病患方】醫師術後用 LINE 回覆病人問題，後來帳號刪除，對話不見了。", "有截圖就夠", "請醫師恢復對話", "以為病歷裡會有", "截圖可能被質疑不完整或被編輯過，證明力有限。", "對方不一定配合，也可能因此警覺。", "LINE 對話通常不在病歷裡，病歷以外的證據，保存方式和時機會影響日後能不能用。"], ["「病人無不適」", "【病患方】護理紀錄寫「病人無不適」，但家屬記得那天晚上病人一直喊痛。", "相信紀錄", "認定紀錄造假", "找同病房的人作證", "護理紀錄是重要證據，但不一定反映全部事實。", "沒有其他證據支持，貿然指控可能反被追究。", "有幫助，但證人記憶和可信度會被檢驗。"], ["走廊的監視器", "【病患方】母親在病房走廊跌倒受傷，家屬想看監視器畫面。", "過幾天再去調", "直接要求醫院給", "報警處理", "監視器畫面通常只保存一段時間，晚了就被覆蓋。", "畫面裡有其他病人，醫院常以個資為由拒絕提供。", "不一定構成刑事案件，報警未必能調到畫面。"], ["想帶走原始影像", "【病患方】病人想把 MRI 原始檔帶去別家醫院，醫院只願意給書面報告。", "有報告就好", "要求原始檔", "到別家重拍", "報告是判讀結果，其他醫師或鑑定時，常需要原始影像。", "影像屬於病歷資料的一部分，但複製方式與費用常有爭執。", "時間不同，影像已經無法還原當時的狀況。"], ["全部都是英文", "【病患方】拿到的病歷全是英文縮寫，家屬完全看不懂。", "上網自己查", "要求中文病歷摘要", "直接放棄追究", "醫學縮寫一詞多義，自己解讀很容易誤判。\n\n依據：醫療法第 71 條", "醫院在必要時應提供中文病歷摘要，但摘要內容仍由醫院整理。\n\n依據：醫療法第 71 條", "看不懂不代表沒有問題，可能錯失主張機會。\n\n依據：醫療法第 71 條"], ["收據不見了", "【病患方】準備求償時才發現，大部分醫療收據都弄丟了。", "沒收據就算了", "估一個金額主張", "請醫院補開", "沒有收據，不代表費用就無法證明，但證明方式和可採的程度，要看個案資料。\n\n依據：醫療法第 22 條", "沒有根據的金額，很難被法院採納。\n\n依據：醫療法第 22 條", "醫院有開立收據的義務，補開的方式和內容要確認。\n\n依據：醫療法第 22 條"], ["記者打來了", "【醫院方】醫療事故上了新聞，記者打電話到醫院，詢問病人目前的狀況。", "簡單說明病況", "一句「不予回應」", "請醫師自己回應", "醫院和人員因業務知悉的病情，不得無故洩漏。\n\n依據：醫療法第 72 條", "符合保密義務，但完全不回應，也可能讓外界的解讀對醫院不利。\n\n依據：醫療法第 72 條", "醫師個人發言同樣受到保密義務的限制。\n\n依據：醫療法第 72 條"], ["群組裡的照片", "【醫院方】護理師在工作 LINE 群組討論個案，貼了病人傷口和病歷的照片。", "工作群組沒關係", "請大家刪除照片", "處分這位護理師", "群組成員和手機都可能外流，病歷屬於特種個資，醫院要負管理責任。\n\n依據：個人資料保護法第 6 條、醫療法第 72 條", "刪除前可能已經轉傳，後續仍有風險。\n\n依據：個人資料保護法第 6 條、醫療法第 72 條", "只處分個人，不改善制度，同樣的事還會發生。\n\n依據：個人資料保護法第 6 條、醫療法第 72 條"], ["說明會的紀錄", "【病患方】事故後醫院開過說明會，家屬想要當天的紀錄。", "沒有書面就算了", "憑記憶整理", "要求醫院提供", "醫院辦理說明、溝通與關懷，依法要製作紀錄並保存至少 3 年。\n\n依據：醫療事故預防及爭議處理法第 6 條、第 7 條", "自己的整理可以參考，但證明力有限。\n\n依據：醫療事故預防及爭議處理法第 6 條、第 7 條", "依法可以申請，但紀錄裡的道歉、讓步等內容，在訴訟上的用途有一定限制。\n\n依據：醫療事故預防及爭議處理法第 6 條、第 7 條"], ["律師函要病歷", "【醫院方】病人的律師寄來律師函，要求醫院在 3 天內提供病人完整病歷。", "3 天內照給", "置之不理", "改請病人本人來申請", "律師是否取得病人的委任與授權，會決定醫院能不能提供；沒有授權就提供，可能違反保密義務。\n\n依據：醫療法第 71 條、第 72 條", "如果授權完整，拖延可能構成無故拒絕提供。\n\n依據：醫療法第 71 條、第 72 條", "可以要求確認身分，但不能藉此刁難。\n\n依據：醫療法第 71 條、第 72 條"], ["警察來要資料", "【醫院方】車禍傷者送進急診，警察到醫院要傷者的病歷和診斷。", "當場給警察", "一律要求檢察官公文", "請家屬決定", "能不能提供，要看警察是否有依法調取的依據，單憑口頭要求不一定足夠。\n\n依據：醫療法第 72 條", "不同程序有不同依據，過度要求可能延誤偵查。\n\n依據：醫療法第 72 條", "病人本人才是資料的主體，家屬未必有權決定。\n\n依據：醫療法第 72 條"], ["實習生帶走資料", "【醫院方】實習醫學生把病例資料拷貝回家寫報告，筆電後來遺失。", "沒有寫名字就沒事", "由學校負責", "通知病人", "只要能間接識別出病人，仍然屬於個資。\n\n依據：個人資料保護法第 6 條、第 12 條", "資料是醫院保有的，醫院同樣要負管理責任。\n\n依據：個人資料保護法第 6 條、第 12 條", "個資外洩依法要通知當事人，但通知內容和時機要謹慎。\n\n依據：個人資料保護法第 6 條、第 12 條"], ["電子病歷的修改紀錄", "【病患方】醫院說病歷都是電子化，不可能被改，家屬卻懷疑內容被動過。", "電子的就不會被改", "請醫院列印給我", "放棄懷疑", "電子病歷一樣可以修改，差別在於系統通常會留下紀錄。", "列印出來的只是最後版本，看不出改過什麼。", "懷疑有沒有根據，要比對其他證據才知道。"], ["先簽和解才給病歷", "【病患方】醫院說，家屬先簽「不再追究同意書」，才會把病歷給家屬。", "先簽再說", "拒絕簽，也拿不到病歷", "簽名但寫上保留", "簽了可能等於放棄日後的請求，而病歷本來就是家屬有權申請的資料。\n\n依據：醫療法第 71 條、醫療事故預防及爭議處理法第 10 條", "醫院不得無故拒絕提供病歷，用簽署文件作為交換條件，本身就有問題。\n\n依據：醫療法第 71 條、醫療事故預防及爭議處理法第 10 條", "保留文字的效力常有爭議，不一定能保護到自己。\n\n依據：醫療法第 71 條、醫療事故預防及爭議處理法第 10 條"], ["一年後才申請", "【病患方】手術後一年，病人才想到要申請病歷，擔心是不是太晚了。", "一年了，應該來不及", "慢慢準備", "直接起訴", "病歷至少保存 7 年，資料原則上還在；真正要注意的，是求償的期限。\n\n依據：醫療法第 70 條、民法第 197 條、醫療事故預防及爭議處理法第 15 條", "民事求償原則上要在知道損害和賠償對象後 2 年內提出，時間不一定充裕。\n\n依據：醫療法第 70 條、民法第 197 條、醫療事故預防及爭議處理法第 15 條", "醫療爭議起訴前原則上要先經過調解，跳過會被移付調解。\n\n依據：醫療法第 70 條、民法第 197 條、醫療事故預防及爭議處理法第 15 條"]],"forensics":[["鑑定說沒有疏失就一定輸嗎","陳先生術後行動受限，法院鑑定認為處置沒有明顯不當。陳先生以為官司已沒希望。","法院就一定判輸嗎","可以質疑鑑定嗎","法院必須照鑑定判嗎","不一定。鑑定重要，但法院仍須綜合其他證據。","可具體列出疑點或矛盾，請法院評估補充說明。","法院負責事實認定與法律判斷，並非機械照抄鑑定。"],["鑑定漏看一份報告","鑑定意見沒有提到術前關鍵檢查，當事人擔心結論失準。","直接否定全部","指出漏看資料","請求補充鑑定","漏看資料是否影響結論，需具體說明關聯。","可標明報告頁碼與鑑定問題，向法院提出。","可請法院評估補充鑑定必要性，並非當然重做。"],["兩次鑑定互相矛盾","同案兩份鑑定對診療是否符合常規有不同結論。","選有利的一份","比較理由與依據","請法院釐清矛盾","不能只看結論，還要看各自依據。","逐項比較資料、假設及推論，找出真正歧異。","可就矛盾處提出具體問題供法院調查。"],["鑑定只回答一半","法院問了三個問題，鑑定只回答其中兩個。","當作全案完成","列出未答問題","要求專家到庭","未回答部分可能影響證明程度，先確認其重要性。","可把未答事項與爭點連結，請法院處理。","專家到庭是否必要，須由法院依個案判斷。"],["鑑定使用錯誤日期","意見書把術後檢查寫成術前檢查。","忽略筆誤","指出日期錯置","主張結論全無效","日期錯置可能影響推論，不能一概當小錯。","可附原始資料指出錯誤及對結論的影響。","是否影響整份意見，仍要看錯誤的重要性。"],["鑑定結論寫「難以判斷」","報告沒有明確支持任何一方，病患不知道下一步。","當成醫院勝訴","尋找其他證據","釐清無法判斷原因","不確定結論不等於直接認定醫院無責。","可評估其他證據是否能補足爭點。","先看是資料不足還是專業上無法判定。"],["鑑定沒有談因果關係","報告說處置有疑點，卻沒有回答損害是否由該處置造成。","直接認定勝訴","區分過失與因果","請求補充問題","處置疑點不等於損害因果已證明。","可把注意義務與因果關係分別整理。","請法院評估是否需補充因果相關鑑定問題。"],["醫療指引版本不同","鑑定引用新指引，爭議治療卻發生在多年前。","直接說鑑定錯","核對當時標準","比較指引差異","新指引不必然不能參考，重點是適用性。","可提出當時可得的醫療資訊及指引。","說明版本差異是否真正影響結論。"],["鑑定只有一句結論","意見書只寫「符合醫療常規」，缺乏具體分析。","接受結論","請求說明理由","提出具體疑點","簡短結論仍要看是否足以回應爭點。","可請法院評估要求說明判斷依據。","列出未說明的處置與資料，避免空泛反對。"],["不同專科不同看法","外科與復健專業對後遺症成因有不同判斷。","只選熟悉醫師","確認鑑定專業範圍","要求跨科評估","應先看意見是否涵蓋真正爭點。","可核對鑑定者專長與受託問題。","必要時可請法院評估其他專業意見。"],["鑑定以病歷為前提","病患主張病歷漏記，鑑定卻完全依現有病歷推論。","否定所有鑑定","先釐清資料爭議","要求列明假設","資料基礎有爭議時，結論的適用範圍也需檢視。","可先提出具體缺漏與其他證據。","請法院釐清鑑定採用哪些前提及其限制。"],["鑑定說結果屬併發症","院方主張只要是併發症就沒有責任，病患感到困惑。","接受免責說法","看有無注意義務問題","請求釐清處置過程","併發症不當然排除法律責任。","仍須看告知、處置及後續照護等爭點。","可就特定診療決策提出補充問題。"],["鑑定意見引用不存在頁碼","意見書引用病歷第250頁，但卷內只有200頁。","認定故意造假","核對卷證版本","請求確認引用資料","頁碼錯誤須查明，不能直接推定故意。","可比對送鑑資料與法院卷宗版本。","請法院確認鑑定實際參考文件。"],["法院不採私人醫師意見","病患有另一位醫師的書面意見，但法院似乎較重視正式鑑定。","認定法院偏頗","說明私人意見依據","申請補充調查","不同意見證明力須看形成過程與內容。","可具體指出私人意見引用的客觀資料。","可請法院評估是否有必要進一步調查。"],["鑑定提到「可能」","報告寫損害「可能與處置有關」，當事人以為已證明因果。","直接主張已證明","看完整推論","補強其他證據","可能性與法律上因果認定並不完全相同。","須看報告對機率、替代原因與限制的說明。","可結合其他證據，由法院整體判斷。"],["鑑定超出委託問題","法院只問診療常規，鑑定卻寫「醫院無須賠償」。","照單接受","區分專業與法律結論","提出範圍異議","法律責任最終由法院判斷。","可指出哪些屬專業判斷、哪些屬法律評價。","具體說明超出委託事項的部分及影響。"],["鑑定費用太高","法院表示追加鑑定需預繳費用，病患擔心負擔。","直接放棄","詢問必要性與費用","評估替代調查","不做鑑定可能影響舉證，須先評估。","可確認預估費用、爭點及法院安排。","可與律師討論其他證據及程序選擇。"],["鑑定意見前後用語不同","同一份報告前段寫「不宜」，結論卻寫「尚屬合理」。","只引用有利句","核對全文脈絡","提出矛盾問題","片段引用容易失真，應看完整分析。","可比較兩段所指的不同處置與條件。","若確有矛盾，可請法院要求說明。"],["鑑定沒有說明替代方案","病患主張有其他治療選擇，鑑定只討論實際採用方式。","認定鑑定無效","提出具體替代方案","請法院補問","是否需要評估替代方案，取決於本案爭點。","可說明替代方案在當時是否可行及相關資料。","可請法院釐清替代方案與注意義務的關係。"],["鑑定資料送錯版本","送鑑時附上的是初稿病歷，正式版本另有補充。","自行寄給鑑定人","通知法院差異","先核對影響","私自送件可能不符程序，應循法院管道。","可提出版本差異並請法院處理。","先說明差異是否影響鑑定所據事實。"],["鑑定只看醫療結果","意見書大量描述病患後遺症，卻少談當時診療決策。","直接接受","要求分析當時資訊","分清損害與過失","後遺症存在不代表診療一定有過失。","可要求釐清當時資訊與醫療判斷依據。","把損害、注意義務與因果關係分開整理。"],["鑑定認為資料不足","鑑定機關表示缺少麻醉紀錄，無法完整回答。","放棄爭點","請法院調取資料","改問可回答的部分","資料不足不必然代表主張失敗。","可具體列出缺漏資料及保管機關。","可評估哪些問題仍能由現有資料回答。"],["鑑定只提一般風險","報告詳述手術常見風險，卻沒有回應病患的特定症狀。","認為已回答","指出個案差異","請求補充問題","一般風險說明不能直接取代個案分析。","可指出個案時間線與症狀特徵。","將未回答的具體問題整理供法院評估。"],["鑑定與證人說法衝突","鑑定依病歷認為有告知，證人卻說當時沒有說明。","只信證人","整理兩種證據","請法院釐清事實前提","證人記憶與病歷均須評估可信度。","可分別列出兩者所支持的具體事實。","先釐清告知事實，再評估鑑定前提。"],["醫院說鑑定是最後答案","院方在法庭外說鑑定結果已經決定勝負。","相信院方","確認法院程序","提出具體書面意見","院方說法不等於法院判決。","應依案件進度確認是否仍可提出意見。","可針對鑑定依據與未答事項提出具體問題。"],["鑑定人未看原始影像","意見書只引用影像報告，沒有說明是否檢視原始影像。","要求律師自己判片","確認鑑定資料","提出補充詢問","律師不應代替醫師判讀影像。","可確認送鑑資料是否包含原始影像。","可詢問原始影像對專業結論有無必要。"],["補充鑑定仍不明確","補充意見只是重述原結論，沒有回答當事人提出的矛盾。","不再追問","精簡爭點","評估其他證據","是否再追問要衡量必要性及程序成本。","可用簡短具體問題指出仍未釐清之處。","可評估其他證據是否足以支持主張。"],["鑑定採用不同病人資料","報告中的年齡與手術部位都與本案不符。","直接認定惡意","立即提出資料錯置","請法院確認送鑑流程","明顯不符值得立即釐清，但故意與否仍須查證。","可具體列出身分及資料錯誤。","請法院確認送鑑資料與鑑定意見的對應。"],["鑑定只回答醫師行為","病患主張護理交班也有問題，鑑定只討論主治醫師。","當成全案無責","區分各角色行為","請求補充交班問題","不同醫療人員的行為不能混為一談。","可整理各人員的職責、時間與爭點。","請法院評估交班問題是否需要專業說明。"],["法院準備辯論終結","鑑定有一處重要疑點，當事人擔心來不及提出。","等判決再說","儘速整理書面疑點","與律師確認程序","拖延可能失去適時提出的機會。","可立即標明爭點、頁碼與影響，循程序提出。","確認法院進度及可採取的程序行動。"]],"ecg":[["三年後才想提告","李小姐三年前手術，最近才懷疑當年處置有問題，擔心不能求償。","三年就一定過期嗎","從手術當天算嗎","申訴會暫停時效嗎","不一定，要看請求依據、知悉損害及責任人的時間。","不同請求權起算規定可能不同，先整理重要日期。","不能認定申訴必然停止時效，須另行確認期限。"],["調解還在進行","病患與醫院談了半年，擔心協商拖過求償期限。","繼續等醫院回覆","確認時效","改走正式程序","一般私下協商不當然中斷時效；法定醫療爭議調解另有特別規定，須確認程序類型。","可依請求權基礎與重要日期評估時效。","醫療爭議法定調解與一般協商的時效效果不同，應依適用法律及程序核對。"],["收到法院通知","病患收到法院要求補正資料的通知，卻不知道何時到期。","先擱著","確認送達日期","立即詢問承辦","忽略補正期限可能影響程序權益。","可核對送達、起算與通知載明的期間。","可確認補正事項及是否有合法展延可能。"],["醫院回信隔了兩個月","病患寄出申訴後，醫院兩個月才回覆，擔心權利受影響。","等下一封信","保留往來日期","先查法律期限","等待不一定讓權利期限延長。","保存寄送、收件與回覆日期，建立時序。","應分開確認申訴流程與求償時效。"],["事故日期記錯","病患起初把治療日期記成六月，病歷顯示其實是五月。","照原日期主張","修正時間線","查是否影響期限","日期錯誤可能影響時效及證據判斷。","以可核對文件修正，保留更正原因。","重要起算點須依法律依據重新評估。"],["先談判還是先調解","醫院願意私下談，病患也收到正式調解資訊。","只私下談","了解調解程序","兩邊都安排","私下談較彈性，但不應忽略法定期限。","可確認正式調解的程序及法律效果。","避免重複承諾，並分別記錄每個程序的進度。"],["知道損害的時間","病患術後多年才經其他醫師發現可能的永久傷害。","一律從手術日算","記下發現經過","立即認定未過期","起算不一定等於手術日，仍要看請求權。","可保留新診斷及何時知悉可能責任人的資料。","是否逾期不能單憑發現較晚就下結論。"],["寄存證信函","病患想用存證信函催醫院回覆，並以為寄出就永遠不會過期。","只寄函不追蹤","確認法律效果","另評估後續措施","存證信函不會讓權利無限期保留。","民事請求的催告若符合規定，仍須留意民法第130條六個月內起訴等後續要件。","可同步評估調解、訴訟等程序及期限。"],["調解日期延期","正式調解因颱風延期，病患擔心錯過其他程序期限。","認為全部順延","保存延期通知","查其他期限","單一會議延期不代表所有法定期限都延長。","保存機關通知及新的日期。","應分別核對各程序的期限與效果。"],["醫院換了聯絡人","協商中窗口換人，新的承辦說要重新等審核。","重新從頭等","要求確認進度","確認時效風險","窗口變動通常不會自動延長法律期限。","可要求書面確認已提交的資料與協商進度。","先確認可採取的權利保全措施。"],["收到調解不成立證明","雙方調解沒有共識，病患拿到證明卻不知道下一步。","把文件收起來","確認後續期限","整理爭點與證據","不成立後仍要注意後續救濟與時效。","應確認程序效果及有無應採取的下一步。","把未解決爭點整理，方便評估訴訟。"],["法院通知開庭改期","當事人收到改期通知，原先已請假的日期不適用了。","照舊日期到場","核對新通知","向法院確認","應以正式通知與最新程序資訊為準。","核對日期、時間、法庭與案號。","通知不清楚時可向承辦單位查詢。"],["補件只剩三天","病患接到補件通知，部分醫療資料還沒拿到。","等資料齊再說","先回覆現有資料","詢問展延可能","逾期可能產生程序效果，不能只等醫院。","可先依通知說明現有資料及缺漏情況。","是否可展延須依程序規定與法院決定。"],["談好金額卻遲未簽約","雙方口頭談妥，院方一個月都沒寄和解書。","認定已結案","確認是否成立協議","留意其他期限","口頭談妥不等於所有條件已確定。","可整理雙方確認內容及尚缺條款。","協議未明前仍應注意求償時效。"],["先申訴衛生局","病患已向衛生局申訴，以為之後不用管法院期限。","只等申訴結果","分開確認程序","保存申訴紀錄","向衛生局陳情、申訴與依法申請醫療爭議調解未必相同，不能混為一談。","須分別確認申訴、法定調解與民事求償的期限及法律效果。","保存申訴日期與回覆，可供後續整理。"],["收到判決書","病患收到一審判決，想先休息幾週再決定是否上訴。","過一個月再看","立即確認上訴期限","請律師評估理由","上訴期間可能很短，延後處理有風險。","應依送達日及適用程序確認期間。","可及早評估判決理由與上訴可行性。"],["和解付款日已過","醫院約定月底付款，現在過了一週仍未入帳。","再無限期等待","保存催告紀錄","檢查違約條款","延遲付款應依協議條款評估，不宜一直放任。","可書面確認到期日及催告內容。","看是否約定遲延效果與可採取措施。"],["不同家屬收到不同日期","同案兩位家屬各收到法院文件，送達日期不相同。","用最晚日期","分別核對送達","請承辦確認","不同當事人的期間未必相同。","應分別記錄各自的送達日期與身分。","程序疑問可向法院確認，避免自行推定。"],["醫院口頭承諾延長期限","院方說「放心慢慢談，不會讓你過期」。","完全相信","要求書面確認","查法定期限","對方口頭說法不一定能改變法定時效。","書面紀錄有助證明溝通，但仍須確認法律效果。","應獨立核對時效與必要程序。"],["跨年才拿到病歷","病患十二月申請病歷，一月才收到，擔心求償期限。","以收到病歷日為準","整理申請與收件日","確認時效起算","收到病歷日不一定是法定起算點。","這些日期可作為知悉經過的參考資料。","須依請求權與具體事實確認期限。"],["案件移轉法院","原法院通知案件移到另一法院，當事人擔心要重新起訴。","自行再提一件","確認移送通知","保留原案文件","不宜未查明就重複起訴。","可確認案號、承辦法院及後續通知。","原先文件與送達資料仍應妥善保存。"],["調解申請尚未受理","病患寄出調解申請，但還沒收到受理通知。","認定已完成","查收件狀態","確認法律效果","寄出不必然代表已符合所有程序要件。","可保存寄件證明並查詢是否收件。","程序對時效的影響須依規定具體判斷。"],["對方要求先撤回申訴","醫院說撤回申訴才繼續協商，病患怕影響其他權利。","立即撤回","先查撤回效果","要求書面條件","撤回可能影響既有程序，先別匆忙。","可確認撤回是否可重提及對其他程序的影響。","將交換條件寫清楚，再評估是否接受。"],["時效快到了","病患發現可能只剩兩週，醫院卻說下個月才有空談。","等下個月","先確認法律期限","尋求緊急協助","協商安排不應取代期限管理。","應立即確認請求權、起算點及保全方式。","可儘速帶資料諮詢，評估可採取的程序。"],["醫院收到催告卻不回","病患已寄函要求處理，對方沒有回覆。","認定對方默認","保留送達證明","評估下一步","不回覆不等於承認責任。","送達與內容紀錄可能影響後續主張。","可依期限評估調解或訴訟，不必無限等待。"],["刑事與民事時間不同","家屬聽說刑事告訴期限與民事求償期限不同。","當成同一期限","分別確認規定","整理知悉時間","刑事告訴期間僅適用告訴乃論之罪；刑事追訴權時效與民事請求權時效另須分別確認。","先確認是否屬告訴乃論、適用追訴權時效，以及民事請求權的依據。","知悉人、事與損害的時間可能有不同意義。"],["調解紀錄少一頁","當事人收到調解紀錄，發現缺少最後一頁。","直接當作無效","立即請求補正","保存收到版本","文件缺頁要先確認是否影響正式紀錄。","可向承辦機關反映並索取完整版本。","保存原件與補正過程，以免日後爭議。"],["訴訟中又發生新費用","病患起訴後新增復健費，擔心無法再主張。","等判決再說","整理新增單據","確認追加程序","新增損害是否能主張，須看訴訟階段與規則。","可按日期保存費用及必要性證明。","及早與律師確認是否需要補充或變更聲明。"],["對方寄來律師函","醫院律師函要求七天內回覆，病患以為這就是法院期限。","把七天當法定期限","辨認文件性質","及早評估回覆","私人函件期限不必然等同法院法定期間。","先確認發文者、要求內容與是否另有程序。","可及早評估回覆策略及其他真正的法定期限。"],["判決確定後才發現收據","病患在判決確定後找到一張舊醫療收據，想重新主張。","直接重提同案","確認判決範圍","評估救濟可能","判決確定後通常有既判力等限制，不可逕行重訴。","可先核對原判決處理的請求及事實。","是否有特別救濟須依嚴格法定要件評估。"]],"computer":[["病歷怎麼在這裡","哈姆太郎","咦？這份病歷怎麼放在接待櫃檯？","夢奇奇飼養者","林律師明天要開庭啊！不然放這裡當裝飾嗎？"],["第一冊而已","夢奇奇飼養者","這次病歷怎麼這麼厚？","哈姆太郎","這只是第一冊，後面還有五冊等妳！"],["開庭資料","薪水掌門人","林律師，明天開庭資料都準備好了嗎？","林律師","準備好了，就差有人幫忙搬上車。"],["醫療鑑定","哈姆太郎","鑑定書怎麼看三遍還沒看完？","夢奇奇飼養者","因為你每次看到一半就去泡咖啡！"],["影印機加班","夢奇奇飼養者","影印機今天怎麼一直叫？","薪水掌門人","它印完這八本病歷，可能想申請職災。"],["資料夾顏色","哈姆太郎","為什麼病歷都分不同顏色？","夢奇奇飼養者","怕你把明天的案子帶成上週的！"],["律師的咖啡","夢奇奇飼養者","林律師，咖啡怎麼還沒喝？","林律師","病歷看到第六冊，咖啡已經進入冷藏模式。"],["診所回函","薪水掌門人","醫院的回函收到了嗎？","哈姆太郎","收到了，附件比正文還像一本小說。"],["病歷頁碼","哈姆太郎","第九頁後面怎麼是第十一頁？","夢奇奇飼養者","先別演推理劇，看看第十頁是不是黏在後面！"],["便利貼","夢奇奇飼養者","誰把整本病歷貼滿便利貼？","林律師","每一張都是明天要問的重點。"],["紙箱數量","薪水掌門人","這三箱是誰的快遞？","哈姆太郎","不是快遞，是明天開庭的病歷。"],["會議室預約","哈姆太郎","今天會議室又被誰訂走了？","夢奇奇飼養者","病歷、病歷，還有更多病歷。"],["掃描檔名","夢奇奇飼養者","誰把檔案命名成「最終版真的最終版」？","哈姆太郎","因為上一個最終版不是最終版啊！"],["診斷書","哈姆太郎","這張診斷書要放哪裡？","薪水掌門人","先放對案件，拜託不要再夾進午餐菜單。"],["影像光碟","夢奇奇飼養者","這一疊光碟要怎麼整理？","哈姆太郎","先別拿來當杯墊，林律師會看到。"],["調解通知","薪水掌門人","明天是開庭還是調解？","夢奇奇飼養者","看行事曆！不要靠你今天的直覺。"],["文件裝訂","哈姆太郎","訂書機怎麼又沒針了？","夢奇奇飼養者","因為你剛剛訂了一整本醫療百科。"],["病歷字跡","夢奇奇飼養者","這個字到底寫什麼？","林律師","先核對電子病歷，別用猜的辦案。"],["開庭鬧鐘","哈姆太郎","為什麼手機設了五個鬧鐘？","夢奇奇飼養者","怕你明天把開庭當成休假。"],["資料袋","薪水掌門人","這袋子怎麼這麼重？","哈姆太郎","裡面裝的是法律人的核心訓練。"],["筆記太多","夢奇奇飼養者","林律師，這些筆記都要帶嗎？","林律師","帶重點就好，其他留給書櫃加班。"],["收據分類","哈姆太郎","這些收據為什麼要按月份排？","薪水掌門人","因為你上次把去年和今年排成時光旅行。"],["案件編號","夢奇奇飼養者","你又把案件編號貼錯了？","哈姆太郎","我只是想測試大家的注意力！"],["醫院來電","哈姆太郎","醫院剛剛又打來了！","夢奇奇飼養者","先記下對方說什麼，不要只記得他聲音很好聽。"],["開庭西裝","薪水掌門人","林律師，西裝準備好了嗎？","林律師","準備好了，現在只差病歷不要比行李重。"],["掃描進度","夢奇奇飼養者","掃描到哪一頁了？","哈姆太郎","進度百分之九十九，剩下的百分之一有兩百頁。"],["印表機墨水","哈姆太郎","黑色墨水怎麼又沒了？","薪水掌門人","因為今天的醫療案件比你的人生規劃還長。"],["桌上三杯水","夢奇奇飼養者","接待桌怎麼有三杯水？","哈姆太郎","一杯給我，一杯給病歷，另一杯給影印機降溫。"],["午餐去哪了","薪水掌門人","誰把便當放在病歷旁邊？","哈姆太郎","我想一邊吃一邊研究，結果先研究了醬汁。"],["下班前一分鐘","哈姆太郎","現在可以下班了吧？","夢奇奇飼養者","林律師剛說：「明天開庭資料最後再核對一次。」"]]};
  const wyZoneIndex={mediation:0,records:0,forensics:0,ecg:0,computer:0};/* v522 每次打開順序打亂 */{const A=wyZoneData.records,S=[["代理家屬申請病歷，追蹤醫院依法提供。", "以書面代為提出申請，留下完整紀錄。", "評估檢舉與協商的時機，兼顧取得資料與後續談判。"], ["代理申請完整病歷與相關紀錄。", "界定應提供的資料範圍，代為向醫院主張。", "依個案選擇閱覽、複製或兩者並行。"], ["審閱病歷修改是否符合法定方式。", "規劃取得資料的順序，再決定何時與醫院溝通。", "代理聲請調閱病歷原件比對。"], ["比對不同版本，整理差異作為主張依據。", "評估各版本在訴訟上的證明力。", "結合病歷與醫療常規，判斷差異的意義。"], ["審閱授權書效力，協助院所決定提供範圍。", "為院所訂定病歷調閱流程與授權書範本。", "評估拒絕的法律依據與後續風險。"], ["審查公文效力與範圍，協助院所回函。", "說明院所在刑事程序中的義務與界線。", "評估是否有正當理由可以陳報說明。"], ["協助院所判斷申請人資格。", "評估拒絕提供的法律風險。", "審閱家事文件，確認代理權限。"], ["協助院所確認申請人身分與文件。", "評估延後提供的違規風險。", "處理家屬爭議中的院所應對。"], ["說明病歷修改的法定界線。", "評估記載是否正確及更正的必要。", "協助院所處理病人的更正請求。"], ["檢視病歷保存與銷毀流程。", "規劃病歷保存與個資管理制度。", "審閱委外銷毀契約與個資條款。"], ["協助查明病歷的保管單位。", "代為聯繫並依法申請。", "代理申請交付病歷。"], ["審查告知過程是否符合法定要求。", "分別評估告知責任與醫療過失責任。", "整理證人說法與書面證據。"], ["評估告知不足的主張空間。", "調查實際說明過程與相關紀錄。", "從告知、病歷、因果關係全面盤點。"], ["檢視病歷是否齊全。", "代為要求醫院補提供或說明。", "在適當時機提出要求並保全證據。"], ["評估哪些證據在法院上真正有用。", "協助家屬在說明會中確認事實與後續安排。", "代理申請病歷與相關紀錄。"], ["評估電子證據的保全方式。", "規劃證據保全的順序。", "整合病歷與病歷以外的證據。"], ["對照各項紀錄，找出矛盾之處。", "評估主張的證據基礎。", "評估證人證詞的價值。"], ["第一時間代為通知醫院保全畫面。", "依法主張調閱，必要時聲請保全證據。", "評估民事、刑事程序哪一個較合適。"], ["代理申請完整影像資料。", "處理資料提供範圍與費用爭議。", "評估當時影像對案件的重要性。"], ["協助解讀病歷中的法律重點。", "代為申請並核對摘要與原始病歷。", "評估案件是否值得進一步處理。"], ["整理可替代的費用證明。", "依實際支出計算求償金額。", "代為向醫院請求補開或證明。"], ["協助院所擬定對外說明口徑。", "兼顧保密義務與危機溝通。", "為院所與醫師提供媒體應對建議。"], ["檢視院所個資管理制度。", "處理個資外洩後的應變與通報。", "協助制定院內個資規範與教育訓練。"], ["代理申請相關紀錄。", "比對紀錄與家屬記憶的差異。", "評估紀錄在後續程序中的用途。"], ["審閱委任文件，協助院所回覆。", "評估回覆期限與法律效果。", "協助院所建立代理申請的審核流程。"], ["協助院所判斷調取程序是否合法。", "說明各類調取程序的差異。", "處理院所在刑事程序中的配合事項。"], ["評估外洩範圍與通報義務。", "檢視院校之間的合作契約與責任分配。", "協助擬定外洩通知與後續處理。"], ["評估是否需要調取系統修改紀錄。", "代為聲請調閱修改軌跡。", "交叉比對病歷與其他紀錄。"], ["審閱文件，避免簽下不利條款。", "代理家屬依法申請病歷。", "審閱並修改文件內容。"], ["計算請求權時效與刑事告訴期間。", "排定期限，安排後續程序。", "評估先調解或其他程序的安排。"]],O={};A.forEach((it,n)=>O[it[0]]=S[n]);for(let n=A.length-1;n>0;n--){const m=Math.random()*(n+1)|0;[A[n],A[m]]=[A[m],A[n]]}A.forEach((it,n)=>WY_MED_OPT['r'+n]=O[it[0]])}
  function wyZoneHome(action){
    const arr=wyZoneData[action];
    const i=action==="computer"?(wyZoneIndex[action]=(wyZoneIndex[action]+1+Math.floor(Math.random()*(arr.length-1)))%arr.length):wyZoneIndex[action]++%arr.length;
    const item=arr[i];
    const zoneNames={mediation:" 醫療糾紛協商區",records:" 病歷證據有法度",forensics:" X光醫療鑑定區",ecg:" 心電圖事件回放區",computer:" 接待櫃檯｜事務所今天又怎麼了？"};
    title.textContent=zoneNames[action]+"｜"+item[0];choices.replaceChildren();
    if(action==="computer"){
      body.textContent=item[1]+"：『"+item[2]+"』\n"+item[3]+"：『"+item[4]+"』";
      button(" 再聽一組趣味對話",()=>wyZoneHome(action));return;
    }
    body.textContent=item[1]+"\n\n如果遇到這種情況，你會怎麼選？";
    [2,3,4].forEach((n,j)=>button("ABC"[j]+"．"+item[n],()=>{
      wyCurOpt=(WY_MED_OPT[action[0]+wyZoneData[action].indexOf(item)]||[])[j];wyViewRender(item[n],item[5+j]);
      choices.replaceChildren();button("↩ 看其他選擇",()=>wyZoneShowSame(action,item));
      button(" 下一個情境",()=>wyZoneHome(action));
    }));
    button(" 換一個情境",()=>wyZoneHome(action));
  }
  function wyZoneShowSame(action,item){
    const zoneNames={mediation:" 醫療糾紛協商區",records:" 病歷證據有法度",forensics:" X光醫療鑑定區",ecg:" 心電圖事件回放區"};
    title.textContent=zoneNames[action]+"｜"+item[0];body.textContent=item[1]+"\n\n如果遇到這種情況，你會怎麼選？";choices.replaceChildren();
    [2,3,4].forEach((n,j)=>button("ABC"[j]+"．"+item[n],()=>{wyCurOpt=(WY_MED_OPT[action[0]+wyZoneData[action].indexOf(item)]||[])[j];wyViewRender(item[n],item[5+j]);choices.replaceChildren();button("↩ 看其他選擇",()=>wyZoneShowSame(action,item));button(" 下一個情境",()=>wyZoneHome(action));}));
    button(" 下一個情境",()=>wyZoneHome(action));
  }
 let current='staff';
 function button(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='width:100%;text-align:left;background:#F0F3EC;border:1px solid #BAC9B9;border-radius:10px;padding:10px 12px;color:#28524D;font-weight:600;cursor:pointer';b.onclick=()=>{wySvcHide();fn();const lk=String(label).replace(/^[☑□]\s*/,'').trim();if(!wyCurOpt&&WY_MED_LBL[lk])wyCurOpt=WY_MED_LBL[lk];if(!wyIsNav(label))wySvcShow();};choices.append(b);}
 function ecgHome(){title.textContent=' 心電圖螢幕｜醫療法律互動';body.textContent='請選擇您的立場，進入不同的醫療爭議法律情境：';choices.replaceChildren();button('A．病患／家屬',()=>ecgRole('patient'));button('B．醫師／院方',()=>ecgRole('provider'));}
 function ecgRole(role){const t=ecgTree[role];title.textContent=' '+t.title;body.textContent=t.intro;choices.replaceChildren();t.options.forEach((o,i)=>button(String.fromCharCode(65+i)+'．'+o.q,()=>ecgQuestion(role,i)));button('↩ 重新選擇身分',ecgHome);}
 function ecgQuestion(role,i){const t=ecgTree[role],o=t.options[i];title.textContent=' '+t.title+'｜'+o.q;body.textContent=o.a;choices.replaceChildren();o.next.forEach((n,j)=>button(String.fromCharCode(65+j)+'．'+n[0],()=>{body.textContent=n[1];choices.replaceChildren();button('↩ 回到這個問題',()=>ecgQuestion(role,i));button('↩ 回到'+t.title+'選單',()=>ecgRole(role));button('✕ 繼續探索',()=>el.style.display='none')}));button('↩ 回到'+t.title+'選單',()=>ecgRole(role));}
 const staffStories=[["薪水掌門人｜醫療島趣味對話", "病歷、收據、同意書我都分類好了！醫療爭議最怕的不是資料多，是資料突然找不到。"], ["薪水掌門人｜醫療島趣味對話", "有人說簽了同意書醫院就一定沒責任？那我簽加薪單，薪水也會自動變多嗎？"], ["薪水掌門人｜醫療島趣味對話", "醫療時間軸排好之後，我的強迫症終於可以休息五分鐘。"], ["薪水掌門人｜醫療島趣味對話", "收據一張都別亂丟！薪水掌門人最怕報帳少一張，醫療爭議也一樣。"], ["薪水掌門人｜醫療島趣味對話", "病歷不是偵探小說，關鍵日期和處置內容最好一頁一頁核對。"], ["薪水掌門人｜醫療島趣味對話", "醫師說明聽不懂？先問清楚再決定，這不是考試不能發問！"], ["薪水掌門人｜醫療島趣味對話", "醫療同意書不是魔法護身符，簽了也不代表所有問題都解決。"], ["薪水掌門人｜醫療島趣味對話", "有人說檢查報告看不懂，我說先留著，別把重要證據當廢紙！"], ["薪水掌門人｜醫療島趣味對話", "醫療糾紛協商最怕雙方只記得情緒，忘記把事情經過寫清楚。"], ["薪水掌門人｜醫療島趣味對話", "病歷申請有流程，別急著說資料不見了，先確認申請與交付紀錄。"], ["薪水掌門人｜醫療島趣味對話", "醫療鑑定不是按一下按鈕就出結果，資料完整才比較有得討論。"], ["薪水掌門人｜醫療島趣味對話", "有人問我醫療糾紛要先做什麼？先整理文件，不是先整理怒氣。"], ["薪水掌門人｜醫療島趣味對話", "心電圖事件回放看得我緊張，幸好今天不用核對三十張發票。"], ["薪水掌門人｜醫療島趣味對話", "治療前後的照片有日期嗎？證據也需要自己的時間表。"], ["薪水掌門人｜醫療島趣味對話", "病歷上寫的時間和記憶不同？先查證，不要直接猜結論。"], ["薪水掌門人｜醫療島趣味對話", "同意書字很多沒錯，但不能像月底帳單一樣直接滑到底。"], ["薪水掌門人｜醫療島趣味對話", "醫療爭議不是誰聲音大誰就贏，資料和專業判斷才重要。"], ["薪水掌門人｜醫療島趣味對話", "檢查報告請收好，這可是醫療島的尋寶線索！"], ["薪水掌門人｜醫療島趣味對話", "醫療費用明細我最會看，但醫療責任還是要交給專業判斷。"], ["薪水掌門人｜醫療島趣味對話", "有人問病歷能不能只拍一張？我說完整資料比較不容易漏重點。"], ["薪水掌門人｜醫療島趣味對話", "手術前說明和術後紀錄要分開整理，不然我這個掌門人會眼花。"], ["薪水掌門人｜醫療島趣味對話", "遇到醫療問題，先記下日期、症狀與溝通內容，別只靠回憶。"], ["薪水掌門人｜醫療島趣味對話", "醫療島的X光區不是照出誰在說謊，是幫大家理解鑑定問題。"], ["薪水掌門人｜醫療島趣味對話", "協商前把訴求寫清楚，才不會談了半天還不知道要談什麼。"], ["薪水掌門人｜醫療島趣味對話", "有人說沒有收據沒關係，我的報帳雷達立刻響起來了！"], ["薪水掌門人｜醫療島趣味對話", "病歷影本要保管好，原始紀錄與取得日期也要留意。"], ["薪水掌門人｜醫療島趣味對話", "告知同意不是簽名比賽，重點還包括實際說明了什麼。"], ["薪水掌門人｜醫療島趣味對話", "醫療法律遊戲選錯可以重來，真實決定可要先問清楚。"], ["薪水掌門人｜醫療島趣味對話", "病歷、檢查、費用、溝通四大類，我的資料夾終於整整齊齊！"], ["薪水掌門人｜醫療島趣味對話", "薪水掌門人提醒：醫療爭議先留證據，再討論怎麼處理。"]];;let staffStoryIndex=0;
 function staffStory(){el.classList.add('wyStaffCompact');const i=(staffStoryIndex+staffStories.length)%staffStories.length;title.textContent=staffStories[i][0];body.textContent=staffStories[i][1];choices.replaceChildren();button('← 上一則',()=>{staffStoryIndex--;staffStory()});button('下一則 →',()=>{staffStoryIndex++;staffStory()});button('返回',()=>el.style.display='none');}
 function staffHome(){title.textContent='薪水掌門人｜醫療島導覽';body.textContent='今天想聽辦公室趣事，還是一起學醫療法律？';choices.replaceChildren();button('聽薪水掌門人趣味對話',staffStory);button('醫療糾紛怎麼辦？',()=>answer(0,0));button('認識德威陽',()=>answer(1,0));button('✕ 繼續探索',()=>el.style.display='none');}
 function home(){if(current==='staff'){staffStory();return;}if(wyZoneData[current]){wyZoneHome(current);return;}if(current==='liability'){liabilityHome();return;}if(customMedical[current]){customHome(current);return;}if(current==='case'){storyChoose();return;}if(current==='books'){bookShow();return;}if(current==='evidence'){detectiveShow();return;}if(current==='computer'){deskHome();return;}if(current==='ecg'){ecgHome();return;}if(current==='contact'){title.textContent='聯絡我們｜德威陽國際法律事務所';body.textContent='請選擇聯絡方式：';choices.replaceChildren();[['LINE｜@wylaw','https://line.me/R/ti/p/@wylaw'],['官方網站','https://weiandyang.com'],['Facebook','https://www.facebook.com/weiandyang'],['Instagram','https://www.instagram.com/weiyang_ceo/']].forEach(([label,url])=>button(label,()=>window.open(url,'_blank','noopener,noreferrer')));button('複製 LINE ID：@wylaw',()=>{navigator.clipboard?.writeText('@wylaw');body.textContent='LINE ID：@wylaw';});return;}const s=scenes[current];title.textContent=(s.icon?s.icon+' ':'')+s.name;body.textContent=s.intro;choices.replaceChildren();s.options.forEach((o,i)=>button(String.fromCharCode(65+i)+'．'+o[0],()=>answer(i,0)));}
 function answer(i,level){const s=scenes[current],o=s.options[i];body.textContent=o[level+1];choices.replaceChildren();if(level===0)button('再了解一點',()=>answer(i,1));button('↩ 換一個問題',home);button('✕ 繼續逛辦公室',()=>el.style.display='none');}
 return {show(){el.style.display='none'},open(action='staff'){el.classList.toggle('wyStaffCompact',action==='staff');wySvcHide();current=(scenes[action]||customMedical[action]||action==='liability')?action:'staff';home();el.style.display='block'},hide(){el.style.display='none'}};
}
