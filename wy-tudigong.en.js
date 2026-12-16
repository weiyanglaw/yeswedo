// 土地公廟（閩南紅磚小廟＋土地公坐像＋供桌）：知識島春節場景 wy-mg-s-fcny.html 與城堡島春節（wy-fest.js）共用同一份建構程式。
// 12-12 陳老闆：直接沿用 wy-mg-s-fcny.html 11-29 的土地公廟程式，原封不動搬來；只把外部依賴改成參數。
// o：{sc 父物件, AN 每格動畫陣列, add(geo,mat,x,y,z,parent=sc), T(canvas→貼圖), cvs(w,h,draw), RED 紅柱材質, txt(文字貼圖), lantern(x,y,z,s) 燈籠,
//     X,Y,Z,ry,s 位置／轉向／大小, glow 廟頂發光 Logo（知識島才有）, lights 廟內暖光（預設有；島上不加燈，避免全島材質重新編譯）, lanternLocal 燈籠跟著廟的轉向與大小放}
export function buildTudigong(THREE,o){const {sc,add,T,cvs,RED,txt,lantern}=o;
/* ===== 11-29 土地公廟（大街盡頭、牌樓正後方，鏡頭最後一段一眼看到）：閩南紅磚小廟、燕尾脊＋剪黏雙龍＋葫蘆、「福德正神」匾、龍柱對聯；神像：土地公坐像（黑色員外帽、白長鬍、紅金袍、右手金元寶、左手龍頭拐杖、笑臉）；供桌：桌裙、年糕、發粿、橘子塔、紅燭、香爐裊裊香煙、金爐 ===== */
const AN=o.AN,X=o.X,Y=o.Y,Z=o.Z;const g=new THREE.Group();g.position.set(X,Y,Z);g.rotation.y=o.ry;g.scale.setScalar(o.s);sc.add(g);
 const GD=new THREE.MeshPhysicalMaterial({color:'#F2C860',metalness:1,roughness:.2});
 const stone=new THREE.MeshStandardMaterial({color:'#E6E2DA',roughness:.7});
 const brickT=T(cvs(256,256,(q,w,h)=>{q.fillStyle='#E8D8C8';q.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let c=-1;c<9;c++){q.fillStyle=['#C8462E','#B83C28','#D45236'][(r+c)%3];q.fillRect(c*32+(r%2?16:0)+1,r*16+1,30,14)}}));brickT.wrapS=brickT.wrapT=THREE.RepeatWrapping;brickT.repeat.set(2,1.5);
 const brick=new THREE.MeshStandardMaterial({map:brickT,roughness:.75});
 const tileM=new THREE.MeshPhysicalMaterial({color:'#E8A630',roughness:.3,clearcoat:.8});
 // 台基＋台階
 add(new THREE.BoxGeometry(5.6,.5,4.4),stone,0,.25,0,g);for(let k=0;k<3;k++)add(new THREE.BoxGeometry(2.4,.17,.4),stone,0,.08+k*.17-.0,2.4+.4*(2-k)-.2,g);
 // 牆身（左右、後）
 add(new THREE.BoxGeometry(4.26,3.98,.3),brick,0,2.49,-1.8,g);for(const sx of[-1,1])add(new THREE.BoxGeometry(.3,4,3.52),brick,sx*2.15,2.5,-.02,g); /* 12-02 牆角面不重疊（原本兩面同位置互搶會閃） */
 // 前面左右小牆＋石雕窗
 for(const sx of[-1,1]){add(new THREE.BoxGeometry(1,4,.3),brick,sx*1.75,2.5,1.65,g);const w=add(new THREE.CircleGeometry(.32,24),new THREE.MeshStandardMaterial({color:'#2A6A4A',roughness:.5}),sx*1.75,2.3,1.84,g);add(new THREE.TorusGeometry(.34,.05,8,24),GD,sx*1.75,2.3,1.85,g);for(let k=0;k<3;k++)add(new THREE.BoxGeometry(.05,.6,.03),GD,sx*1.75+(k-1)*.16,2.3,1.87,g)}
 // 龍柱（紅柱纏金龍）＋對聯
 const coup=['福而有德千家敬','正則為神萬世尊'];[-1,1].forEach((sx,i)=>{const x=sx*1.05;add(new THREE.CylinderGeometry(.17,.19,4,20),RED,x,2.5,1.95,g);add(new THREE.CylinderGeometry(.26,.28,.3,20),stone,x,.65,1.95,g);const pts=[];for(let k=0;k<=60;k++){const u=k/60,a=u*Math.PI*6;pts.push(new THREE.Vector3(x+Math.cos(a)*.22,.9+u*3.4,1.95+Math.sin(a)*.22))}{const crv=new THREE.CatmullRomCurve3(pts);const scT=T(cvs(256,64,(q,w,h)=>{q.fillStyle='#C8901E';q.fillRect(0,0,w,h);for(let r=0;r<4;r++)for(let c=-1;c<17;c++){const cx=c*16+(r%2?8:0),cy=r*16+8;const gr=q.createRadialGradient(cx,cy-3,1,cx,cy,9);gr.addColorStop(0,'#FFF0A0');gr.addColorStop(.6,'#F2C048');gr.addColorStop(1,'#A06A10');q.fillStyle=gr;q.beginPath();q.arc(cx,cy,8,Math.PI,0);q.lineTo(cx+8,cy+4);q.lineTo(cx-8,cy+4);q.fill()}}));scT.wrapS=scT.wrapT=THREE.RepeatWrapping;scT.repeat.set(24,1);
  const dM=new THREE.MeshPhysicalMaterial({map:scT,metalness:.75,roughness:.25,clearcoat:.6});const tg=new THREE.TubeGeometry(crv,160,.075,10);{const P2=tg.attributes.position;}g.add(new THREE.Mesh(tg,dM));
  for(let k=2;k<40;k++){const u=k/40,p=crv.getPointAt(u),tn=crv.getTangentAt(u);const out=new THREE.Vector3(p.x-x,0,p.z-1.95).normalize();const sp=add(new THREE.ConeGeometry(.035,.14,6),GD,p.x+out.x*.06,p.y+.06,p.z+out.z*.06,g);sp.lookAt(p.x+out.x+0,p.y+1,p.z+out.z)}
  for(const u of[.25,.6]){const p=crv.getPointAt(u);const out=new THREE.Vector3(p.x-x,0,p.z-1.95).normalize();for(let k=0;k<3;k++){const c=add(new THREE.ConeGeometry(.02,.12,6),GD,p.x+out.x*.12,p.y-.08+k*.04,p.z+out.z*.12+(k-1)*.03,g);c.rotation.z=1.6}}
  const tp=crv.getPointAt(1),tt=crv.getTangentAt(1);const hd=new THREE.Group();hd.position.copy(tp).add(new THREE.Vector3(sx*.12,.05,.15));hd.scale.setScalar(2.3);g.add(hd);hd.lookAt(tp.x+sx*.6,tp.y+.3,tp.z+1);const hm=new THREE.MeshPhysicalMaterial({color:'#F2C048',metalness:.85,roughness:.2});
  add(new THREE.SphereGeometry(.13,16,12),hm,0,0,0,hd).scale.set(1,.85,1.2);const sn=add(new THREE.SphereGeometry(.09,14,10),hm,0,-.02,.15,hd);sn.scale.set(.9,.7,1.4);const jw=add(new THREE.SphereGeometry(.07,12,8),hm,0,-.09,.13,hd);jw.scale.set(.8,.4,1.4);
  for(const ex of[-1,1]){add(new THREE.SphereGeometry(.03,8,6),new THREE.MeshBasicMaterial({color:'#C8142A'}),ex*.07,.05,.1,hd);const ho=add(new THREE.ConeGeometry(.025,.22,6),hm,ex*.06,.15,-.05,hd);ho.rotation.x=-.8;ho.rotation.z=-ex*.3;const wk=[];for(let i=0;i<=6;i++)wk.push(new THREE.Vector3(ex*(.05+i*.04),-.03-Math.sin(i*.8)*.04,.24-i*.02));hd.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wk),12,.008,4),hm))}
  add(new THREE.SphereGeometry(.05,12,8),new THREE.MeshPhysicalMaterial({color:'#FFFFFF',roughness:.05,clearcoat:1,emissive:'#FFD880',emissiveIntensity:.4}),0,-.05,.32,hd)}
  add(new THREE.PlaneGeometry(.36,2.3),new THREE.MeshStandardMaterial({map:txt(coup[i],'#D8323E','#FFE29A',128,768,true,84),roughness:.5}),sx*1.75,1.9,1.82,g).visible=false;
  add(new THREE.PlaneGeometry(.34,2.2),new THREE.MeshStandardMaterial({map:txt(coup[i],'#D8323E','#FFE29A',128,768,true,84),roughness:.5}),x+sx*.0,2.4,2.17,g).position.x=x;});
 // 屋頂：兩坡金黃琉璃瓦＋瓦壟＋燕尾脊
 for(const sz of[-1,1]){const r=add(new THREE.BoxGeometry(5.8,.14,2.7),tileM,0,5.05,sz*1.05,g);r.rotation.x=sz*.42;for(let k=0;k<15;k++){const c=add(new THREE.CylinderGeometry(.06,.06,2.6,8),tileM,-2.65+k*.38,5.12,sz*1.05,g);c.rotation.x=Math.PI/2+sz*.42}}
 const ridge=new THREE.CatmullRomCurve3([new THREE.Vector3(-3.4,6.35,0),new THREE.Vector3(-2.8,5.75,0),new THREE.Vector3(-1.4,5.62,0),new THREE.Vector3(0,5.6,0),new THREE.Vector3(1.4,5.62,0),new THREE.Vector3(2.8,5.75,0),new THREE.Vector3(3.4,6.35,0)]);g.add(new THREE.Mesh(new THREE.TubeGeometry(ridge,80,.16,10),RED));
 for(const sx of[-1,1])for(const dz of[-.12,.12]){const t=new THREE.CatmullRomCurve3([new THREE.Vector3(sx*3.3,6.25,0),new THREE.Vector3(sx*3.6,6.65,dz),new THREE.Vector3(sx*3.75,6.9,dz*2.2)]);g.add(new THREE.Mesh(new THREE.TubeGeometry(t,16,.07,8),RED))}
 // 剪黏雙龍（彩色瓷片小龍面對葫蘆）＋葫蘆
 const jian=['#2AA86A','#2A6ED8','#F2C860','#E83A4A'];for(const sx of[-1,1]){const pts=[];for(let k=0;k<=30;k++){const u=k/30;pts.push(new THREE.Vector3(sx*(2.4-u*1.7),5.9+Math.sin(u*Math.PI*3)*.22+u*.1,0))}const body=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,.09,8),new THREE.MeshPhysicalMaterial({color:'#2AA86A',roughness:.2,clearcoat:1}));g.add(body);for(let k=0;k<14;k++){const p=pts[k*2];add(new THREE.SphereGeometry(.06,8,6),new THREE.MeshPhysicalMaterial({color:jian[k%4],roughness:.1,clearcoat:1}),p.x,p.y+.08,p.z,g)}const hd=add(new THREE.SphereGeometry(.14,12,10),new THREE.MeshPhysicalMaterial({color:'#2AA86A',roughness:.2,clearcoat:1}),sx*.68,6.05,0,g);hd.scale.set(1.4,1,1);add(new THREE.SphereGeometry(.04,8,6),GD,sx*.56,6.1,.08,g)}
 add(new THREE.SphereGeometry(.2,16,12),GD,0,5.95,0,g);add(new THREE.SphereGeometry(.14,16,12),GD,0,6.22,0,g);add(new THREE.CylinderGeometry(.02,.04,.18,8),GD,0,6.4,0,g);
 /* 11-30 陳老闆：廟頂上方加發光 Logo，最後停下來也看得到 */if(o.glow){g.updateMatrixWorld(true);const lp=g.localToWorld(new THREE.Vector3(0,9.6,.2)),lf=g.localToWorld(new THREE.Vector3(0,9.6,12));add(new THREE.CylinderGeometry(.045,.045,2.9,8),GD,0,7.75,0,g);{const LG=o.glow(THREE,sc,lp,lf,1.1);0}}
 // 匾額「福德正神」
 add(new THREE.BoxGeometry(1.9,.56,.1),GD,0,4.25,2.12,g);add(new THREE.PlaneGeometry(1.78,.46),new THREE.MeshStandardMaterial({map:txt('福德正神','#1E2A4A','#F2C860',512,128,false,90),roughness:.4}),0,4.25,2.21,g);
 // 廟內：神龕（金色雕花）
 add(new THREE.BoxGeometry(3,3,.2),new THREE.MeshStandardMaterial({color:'#8A1E1E',roughness:.5}),0,2.3,-1.6,g);
 const nicheG=new THREE.Group();nicheG.position.set(0,.5,-.9);g.add(nicheG);add(new THREE.BoxGeometry(2,1,1.1),new THREE.MeshPhysicalMaterial({color:'#B8202A',roughness:.3,clearcoat:.8}),0,.5,0,nicheG);for(const sx of[-1,1])add(new THREE.BoxGeometry(.1,2.5,.1),GD,sx*1.0,1.75,.6,nicheG); /* 12-02 金柱往外移，不和紅色神龕同一面（原本右下閃） */add(new THREE.BoxGeometry(2,.16,.12),GD,0,3.0,.5,nicheG);for(let k=0;k<7;k++)add(new THREE.SphereGeometry(.05,8,6),GD,-.84+k*.28,2.9,.56,nicheG);
 // 土地公神像（坐姿）
 const S=new THREE.Group();S.position.set(0,.55,.05);S.scale.setScalar(1.3);nicheG.add(S);
 const robe=new THREE.MeshPhysicalMaterial({color:'#C8202A',roughness:.35,clearcoat:.6}),robeG=new THREE.MeshPhysicalMaterial({color:'#F2C860',metalness:.8,roughness:.25}),skin=new THREE.MeshPhysicalMaterial({color:'#F2C8A0',roughness:.45,clearcoat:.3}),white=new THREE.MeshStandardMaterial({color:'#FFFFFF',roughness:.6}),black=new THREE.MeshPhysicalMaterial({color:'#2A2A30',roughness:.3,clearcoat:.8});
 add(new THREE.BoxGeometry(1.1,.5,.7),new THREE.MeshPhysicalMaterial({color:'#7A3A1A',roughness:.4,clearcoat:.6}),0,.25,-.05,S);add(new THREE.BoxGeometry(.9,.7,.08),new THREE.MeshPhysicalMaterial({color:'#7A3A1A',roughness:.4,clearcoat:.6}),0,.7,-.42,S);
 const torso=add(new THREE.CylinderGeometry(.3,.42,.8,24),robe,0,.85,-.1,S);const lap=add(new THREE.BoxGeometry(.8,.25,.55),robe,0,.55,.15,S);for(const sx of[-1,1])add(new THREE.BoxGeometry(.22,.45,.24),robe,sx*.2,.25,.38,S);
 add(new THREE.TorusGeometry(.3,.03,8,24),robeG,0,1.2,-.1,S).rotation.x=Math.PI/2;add(new THREE.BoxGeometry(.5,.06,.02),robeG,0,.75,.2,S);add(new THREE.BoxGeometry(.08,.5,.02),robeG,0,.95,.21,S);
 for(const sx of[-1,1]){const arm=add(new THREE.CapsuleGeometry(.11,.35,6,12),robe,sx*.38,.9,.05,S);arm.rotation.x=-.9;arm.rotation.z=sx*.25;add(new THREE.SphereGeometry(.075,12,10),skin,sx*.42,.78,.32,S)}
 const head=add(new THREE.SphereGeometry(.26,28,20),skin,0,1.48,-.05,S);for(const sx of[-1,1]){add(new THREE.SphereGeometry(.035,10,8),black,sx*.09,1.52,.18,S);const br=add(new THREE.CapsuleGeometry(.025,.08,4,8),white,sx*.1,1.6,.18,S);br.rotation.z=Math.PI/2+sx*.2;add(new THREE.SphereGeometry(.06,10,8),new THREE.MeshStandardMaterial({color:'#F2A090'}),sx*.15,1.42,.17,S)}
 add(new THREE.SphereGeometry(.05,10,8),skin,0,1.46,.24,S);const sm=add(new THREE.TorusGeometry(.06,.012,6,16,Math.PI),new THREE.MeshStandardMaterial({color:'#8A3A2A'}),0,1.39,.215,S);sm.rotation.z=Math.PI;
 // 白長鬍＋白鬢
 const bd=add(new THREE.ConeGeometry(.2,.75,20),white,0,1.05,.12,S);bd.rotation.x=Math.PI-.15;for(const sx of[-1,1]){const m=add(new THREE.CapsuleGeometry(.035,.18,4,8),white,sx*.07,1.36,.22,S);m.rotation.z=sx*1.1}for(const sx of[-1,1])add(new THREE.SphereGeometry(.08,10,8),white,sx*.24,1.45,-.02,S);
 // 員外帽（黑帽＋金飾＋兩側帽翅）
 add(new THREE.CylinderGeometry(.27,.26,.2,24),black,0,1.68,-.06,S);add(new THREE.SphereGeometry(.24,24,12,0,6.3,0,1.4),black,0,1.76,-.08,S).scale.y=.8;add(new THREE.SphereGeometry(.05,10,8),robeG,0,1.72,.2,S);add(new THREE.TorusGeometry(.27,.02,6,24),robeG,0,1.6,-.06,S).rotation.x=Math.PI/2;for(const sx of[-1,1]){const f=add(new THREE.BoxGeometry(.28,.07,.02),black,sx*.36,1.74,-.18,S);f.rotation.z=sx*.25}
 // 右手金元寶、左手龍頭拐杖
 {const yb=new THREE.Group();yb.position.set(-.42,.86,.36);S.add(yb);const ing=add(new THREE.SphereGeometry(.13,20,12),robeG,0,0,0,yb);ing.scale.set(1.3,.5,.8);add(new THREE.SphereGeometry(.07,14,10),robeG,0,.06,0,yb)}
 {const st=add(new THREE.CylinderGeometry(.03,.035,1.7,10),new THREE.MeshStandardMaterial({color:'#8A5A2A',roughness:.6}),.46,.95,.32,S);add(new THREE.SphereGeometry(.09,12,10),robeG,.46,1.82,.32,S);const hd2=add(new THREE.CapsuleGeometry(.05,.12,4,8),robeG,.52,1.86,.32,S);hd2.rotation.z=1.2}
 // 背光（金色圓光）
 add(new THREE.TorusGeometry(.42,.03,8,40),robeG,0,1.55,-.35,S);
 // 供桌（紅桌裙金邊）＋供品
 const tb=new THREE.Group();tb.position.set(0,.5,1.1);g.add(tb);add(new THREE.BoxGeometry(2.2,.1,.9),new THREE.MeshPhysicalMaterial({color:'#7A2A1A',roughness:.35,clearcoat:.8}),0,1,0,tb);const sk=add(new THREE.BoxGeometry(2.2,.95,.04),new THREE.MeshStandardMaterial({map:txt('福','#C8202A','#F2C860',256,128,false,90),roughness:.5}),0,.5,.46,tb);add(new THREE.BoxGeometry(2.24,.08,.06),GD,0,.94,.47,tb);
 for(const sx of[-1,1]){add(new THREE.CylinderGeometry(.04,.04,.4,10),new THREE.MeshPhysicalMaterial({color:'#D8202A',roughness:.3}),sx*.95,1.25,0,tb);add(new THREE.CylinderGeometry(.08,.1,.06,12),GD,sx*.95,1.07,0,tb);const fl=add(new THREE.SphereGeometry(.05,10,8),new THREE.MeshBasicMaterial({color:'#FFC040'}),sx*.95,1.5,0,tb);fl.scale.y=1.8;AN.push(t=>{fl.scale.y=1.7+Math.sin(t*5+sx)*.15})}
 // 橘子塔、年糕（紅棗）、發粿（粉紅裂口）
 for(const ox of[-.6,.6]){add(new THREE.CylinderGeometry(.22,.18,.05,20),GD,ox,1.07,-.15,tb);let n=0;for(const [lv,cnt,r] of[[0,6,.14],[1,3,.08],[2,1,0]])for(let k=0;k<cnt;k++){const a=k/cnt*Math.PI*2;add(new THREE.SphereGeometry(.075,14,10),new THREE.MeshPhysicalMaterial({color:'#FF9A1E',roughness:.3,clearcoat:.5}),ox+Math.cos(a)*r,1.15+lv*.12,-.15+Math.sin(a)*r,tb)}}
 add(new THREE.CylinderGeometry(.2,.2,.12,24),new THREE.MeshPhysicalMaterial({color:'#B8803A',roughness:.2,clearcoat:1}),-.28,1.11,.22,tb);add(new THREE.SphereGeometry(.04,8,6),new THREE.MeshStandardMaterial({color:'#B8202A'}),-.28,1.18,.22,tb);
 {const fg=new THREE.Group();fg.position.set(.28,1.05,.22);tb.add(fg);const pts=[];for(let i=0;i<=10;i++){const t=i/10;pts.push(new THREE.Vector2(.1+t*.06,t*.14))}add(new THREE.LatheGeometry(pts,20),new THREE.MeshStandardMaterial({color:'#FFFFFF',roughness:.6}),0,0,0,fg);for(let k=0;k<4;k++){const p=add(new THREE.SphereGeometry(.07,12,8,0,6.3,0,1.4),new THREE.MeshStandardMaterial({color:'#FF8AA8',roughness:.5}),Math.cos(k*1.57)*.05,.15,Math.sin(k*1.57)*.05,fg);p.rotation.z=Math.cos(k*1.57)*.6;p.rotation.x=-Math.sin(k*1.57)*.6}}
 // 香爐（銅色三足）＋香＋裊裊香煙
 {const hl=new THREE.Group();hl.position.set(0,1.05,.15);tb.add(hl);const brz=new THREE.MeshPhysicalMaterial({color:'#B8862E',metalness:.85,roughness:.25});add(new THREE.SphereGeometry(.2,24,14,0,6.3,Math.PI/2,Math.PI/2),brz,0,.2,0,hl);add(new THREE.TorusGeometry(.2,.025,8,24),brz,0,.2,0,hl).rotation.x=Math.PI/2;for(let k=0;k<3;k++){const a=k/3*Math.PI*2;add(new THREE.CylinderGeometry(.025,.02,.12,8),brz,Math.cos(a)*.13,.05,Math.sin(a)*.13,hl)}for(const sx of[-1,1])add(new THREE.TorusGeometry(.05,.015,6,12),brz,sx*.22,.24,0,hl).rotation.y=Math.PI/2;
  for(let k=0;k<3;k++){add(new THREE.CylinderGeometry(.008,.008,.45,6),new THREE.MeshStandardMaterial({color:'#C8402A'}),(k-1)*.05,.42,0,hl);add(new THREE.SphereGeometry(.012,6,4),new THREE.MeshBasicMaterial({color:'#FF6A2A'}),(k-1)*.05,.65,0,hl)}
  const smM=new THREE.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.35,depthWrite:false});const puffs=[];for(let k=0;k<14;k++){const p=add(new THREE.SphereGeometry(.06,10,8),smM.clone(),0,.7,0,hl);puffs.push(p)}AN.push(t=>{puffs.forEach((p,k)=>{const u=((t*.25+k/14)%1);p.position.set(Math.sin(u*9+k)*.08*u,.7+u*1.8,Math.cos(u*7+k)*.05*u);p.scale.setScalar(.6+u*2.2);p.material.opacity=.35*(1-u)})})}
 // 金爐（左前方）
 {const jl=new THREE.Group();jl.position.set(-3.1,.5,1.4);g.add(jl);const brz=new THREE.MeshPhysicalMaterial({color:'#D8A040',metalness:.9,roughness:.2});add(new THREE.CylinderGeometry(.45,.5,.9,8),brz,0,.45,0,jl);add(new THREE.ConeGeometry(.6,.5,8),RED,0,1.15,0,jl);add(new THREE.CylinderGeometry(.12,.15,.6,10),brz,0,1.6,0,jl);add(new THREE.CircleGeometry(.2,16),new THREE.MeshBasicMaterial({color:'#FF8A2A'}),0,.45,.46,jl)}
 // 屋簷下紅燈籠
 if(o.lanternLocal){g.updateMatrixWorld(true);const k=o.s/1.05;for(const sx of[-1,1]){const p=g.localToWorld(new THREE.Vector3(sx*1.6*1.25/1.05,4.4*1.25/1.05,2.3*1.25/1.05));lantern(p.x,p.y,p.z,.5*k)}}else{lantern(X-1.6*1.25,Y+4.4*1.25,Z+2.3*1.25,.5);lantern(X+1.6*1.25,Y+4.4*1.25,Z+2.3*1.25,.5);}
 // 廟內暖光
 if(o.lights!==false){const pl=new THREE.PointLight('#FFD8A0',14,8,1.6);pl.position.set(0,3.2,.9);g.add(pl)}
 return g}
