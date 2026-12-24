// 德威陽｜有法度 v488 — 島上氛圍：天空依台灣時間變化（白天／黃昏／夜晚，可手動切換）、星星月亮、夜燈、
// 飄雲、花瓣與光點、走路小灰塵、點家具小彈跳。只加東西、不改原本模型與互動。
export function setupWorld(T, c){
 const {scene,renderer,camera,hemi,sun}=c;
 const base={bg:new T.Color(scene.background||'#c8eafb'),fog:scene.fog?scene.fog.color.clone():null,hI:hemi.intensity,hC:hemi.color.clone(),hG:hemi.groundColor.clone(),sI:sun.intensity,sC:sun.color.clone()};
 const P={
  day:{bg:'#c8eafb',fog:'#c8eafb',h:1,hc:'#ffffff',s:1,sc:'#ffffff',stars:0,glow:0,cloud:'#ffffff',mote:0},
  dusk:{bg:'#f6c9a6',fog:'#f3c3a8',h:.82,hc:'#ffe2c8',s:.75,sc:'#ffb37a',stars:.25,glow:.55,cloud:'#ffe0d0',mote:.5},
  night:{bg:'#34508F',fog:'#34508F',h:1.02,hc:'#e2e8ff',s:.86,sc:'#dbe2ff',stars:1,glow:1,cloud:'#93a2d6',mote:1}};
 let mode='auto';/* v546 陳老闆：每次進島一律從自動（照台北時間）開始；遊戲裡手動切只在這次有效 */try{localStorage.removeItem('wy-sky')}catch(e){}
 function taipeiHour(){try{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Taipei',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());const h=+p.find(x=>x.type==='hour').value,m=+p.find(x=>x.type==='minute').value;return (h%24)+m/60}catch(e){const d=new Date();return d.getHours()+d.getMinutes()/60}}
 function phaseNow(){if(mode==='day')return 'day';if(mode==='night')return 'night';const h=taipeiHour();if(h>=6&&h<16.5)return 'day';if(h>=16.5&&h<18.5)return 'dusk';if(h>=5.3&&h<6)return 'dusk';return 'night'}
  try{window.__wyPhaseNow=phaseNow}catch(e){}/* 12-16 背景音樂照同一套白天／傍晚／晚上判斷換歌（含遊戲裡手動切換） */

 /* 星星 */
 const sg=new T.BufferGeometry();const N=700,pos=new Float32Array(N*3);for(let i=0;i<N;i++){const u=Math.random()*Math.PI*2,v=Math.random()*.42+.06,r=420;pos[i*3]=Math.cos(u)*Math.cos(v)*r;pos[i*3+1]=Math.sin(v)*r+40;pos[i*3+2]=Math.sin(u)*Math.cos(v)*r}
 sg.setAttribute('position',new T.BufferAttribute(pos,3));
 const dot=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d');const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,240,200,.9)');g.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=g;x.fillRect(0,0,64,64);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;return t})();
 const stars=new T.Points(sg,new T.PointsMaterial({size:3.2,map:dot,transparent:true,depthWrite:false,opacity:0,color:'#fff7e0',sizeAttenuation:true,fog:false}));stars.renderOrder=-1;scene.add(stars);
 /* 月亮 */
 const moonTex=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');const g=x.createRadialGradient(128,128,40,128,128,128);g.addColorStop(0,'rgba(255,248,220,.55)');g.addColorStop(1,'rgba(255,248,220,0)');x.fillStyle=g;x.fillRect(0,0,256,256);x.fillStyle='#FFF6D8';x.beginPath();x.arc(128,128,48,0,7);x.fill();x.fillStyle='rgba(225,210,170,.5)';[[112,116,9],[142,140,7],[124,150,5]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()});/* v499：月亮依真實農曆日期顯示月相 */try{const f=new Intl.DateTimeFormat('en-u-ca-chinese',{day:'numeric',timeZone:'Asia/Taipei'});const d=parseInt(f.formatToParts(new Date()).find(q=>q.type==='day').value,10);const k=((d-1)%30)/29.5;if(Math.abs(k-.5)>.04){const R=50;const dx=k<.5?-2*R*(k/.5):2*R*((1-k)/.5);x.globalCompositeOperation='destination-out';x.beginPath();x.arc(128+dx,128,R,0,7);x.fill();x.globalCompositeOperation='source-over'}}catch(e){}const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;return t})();
 const moon=new T.Sprite(new T.SpriteMaterial({map:moonTex,transparent:true,depthWrite:false,fog:false,opacity:0}));moon.scale.set(70,70,1);moon.position.set(-160,190,-300);scene.add(moon);

 /* 夜燈：原本會發光的材質（路燈燈泡等）夜晚加亮；窗戶玻璃夜晚透出暖光 */
 const glowMats=new Map(),winMats=new Map();
 const _gb=new T.Box3();
 let winClone=null;
 function collectGlow(){const bigUse=new Set();scene.traverse(o=>{if(!o.isMesh||!o.material)return;
  /* 城堡窗戶玻璃與屋頂共用同一個材質：窗戶另外複製一份材質，夜晚才能單獨亮燈 */
  if(!Array.isArray(o.material)&&o.material.color&&o.material.color.getHexString()==='557895'&&!/Cone|Cylinder|Lathe/.test(o.geometry.type)){if(!winClone){winClone=o.material.clone();winMats.set(winClone,{e:winClone.emissive.clone(),i:winClone.emissiveIntensity||1})}o.material=winClone;return}
const ms=Array.isArray(o.material)?o.material:[o.material];let size=-1;for(const m of ms){if(!m||!m.emissive||glowMats.has(m))continue;if(winMats.has(m)){if(m===winClone)continue;if(size<0){_gb.setFromObject(o);size=Math.max(_gb.max.x-_gb.min.x,_gb.max.y-_gb.min.y,_gb.max.z-_gb.min.z)}if(size>=2.6)bigUse.add(m);continue}
   const e=m.emissive;if(e.r+e.g+e.b>.15&&(m.emissiveIntensity||1)>0){glowMats.set(m,m.emissiveIntensity||1);continue}
   const col=m.color;if(!col)continue;if(m.transparent||m.opacity<1||m.transmission>0)continue;/* v497：玻璃（例如醫療館圓頂）晚上不要變成暖黃色 */const lum=.3*col.r+.59*col.g+.11*col.b;if(!(col.b>col.r+.06&&col.g>col.r&&lum>.55))continue;
   if(size<0){_gb.setFromObject(o);size=Math.max(_gb.max.x-_gb.min.x,_gb.max.y-_gb.min.y,_gb.max.z-_gb.min.z)}if(size<2.6)winMats.set(m,{e:m.emissive.clone(),i:m.emissiveIntensity||1});else bigUse.add(m)}});for(const m of bigUse)winMats.delete(m)}
 const warm=new T.Color('#ffcf7a');

 /* 飄雲 */
 const cloudTex=(()=>{const cv=document.createElement('canvas');cv.width=256;cv.height=128;const x=cv.getContext('2d');x.fillStyle='#fff';[[70,78,40],[118,62,52],[170,76,40],[120,86,46],[200,88,26],[44,92,24]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()});const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;return t})();
 const clouds=[];for(let i=0;i<9;i++){const s=new T.Sprite(new T.SpriteMaterial({map:cloudTex,transparent:true,depthWrite:false,opacity:.85,fog:false}));const k=24+Math.random()*22;s.scale.set(k,k/2,1);/* v497：雲只在遠方高空，不會從鏡頭前穿過 */s.position.set(-220+i*50+Math.random()*20,62+Math.random()*26,-170-Math.random()*130);s.userData.sp=.6+Math.random()*.8;clouds.push(s);scene.add(s)}

 /* 花瓣（白天）與光點（夜晚） */
 const M=140,mp=new Float32Array(M*3),mv=[];for(let i=0;i<M;i++){mp[i*3]=(Math.random()-.5)*70;mp[i*3+1]=2+Math.random()*18;mp[i*3+2]=(Math.random()-.5)*70;mv.push([(Math.random()-.5)*.6,-.25-Math.random()*.35,(Math.random()-.5)*.6,Math.random()*6.28])}
 const mg=new T.BufferGeometry();mg.setAttribute('position',new T.BufferAttribute(mp,3));
 const WY_MONTH=(()=>{try{return +new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Taipei',month:'numeric'}).format(new Date())}catch(e){return new Date().getMonth()+1}})();const WY_SEASON=WY_MONTH>=3&&WY_MONTH<=5?'spring':WY_MONTH>=6&&WY_MONTH<=8?'summer':WY_MONTH>=9&&WY_MONTH<=11?'autumn':'winter';window.wySeason=WY_SEASON;
 /* v499：依真實季節換飄落物：春櫻花、秋楓葉、冬小雪；夏天白天不飄（改多風箏熱氣球） */
 const petalTex=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d');x.translate(32,32);x.rotate(.6);
  if(WY_SEASON==='autumn'){x.fillStyle=['#E8692E','#D9482B','#F2A23A'][Math.floor(Math.random()*3)];x.beginPath();for(let k=0;k<10;k++){const a=k/10*Math.PI*2,r=k%2?9:22;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.fill();x.strokeStyle='rgba(120,40,10,.6)';x.lineWidth=2;x.beginPath();x.moveTo(0,0);x.lineTo(0,24);x.stroke()}
  else if(WY_SEASON==='winter'){const g=x.createRadialGradient(0,0,0,0,0,14);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,14,0,7);x.fill()}
  else{x.fillStyle='#F7B6C8';x.beginPath();x.ellipse(0,0,13,22,0,0,7);x.fill();x.fillStyle='#FCD9E3';x.beginPath();x.ellipse(-3,-4,5,10,0,0,7);x.fill()}const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;return t})();
 const motes=new T.Points(mg,new T.PointsMaterial({size:.55,map:petalTex,transparent:true,depthWrite:false,opacity:.9,sizeAttenuation:true}));scene.add(motes);
 let moteNight=false;

 /* 走路小灰塵 */
 const dustTex=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d');const g=x.createRadialGradient(32,32,0,32,32,30);g.addColorStop(0,'rgba(255,248,236,.95)');g.addColorStop(1,'rgba(255,248,236,0)');x.fillStyle=g;x.fillRect(0,0,64,64);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;return t})();
 const dust=[];for(let i=0;i<14;i++){const s=new T.Sprite(new T.SpriteMaterial({map:dustTex,transparent:true,depthWrite:false,opacity:0}));s.visible=false;s.userData.t=9;dust.push(s);scene.add(s)}
 let dustCd=0,lastA=null,di=0;

 /* 套用天空 */
 let cur=null,target=null,mix=1,from=null,mixT0=0;
 const lerpC=(a,b,t)=>a.clone().lerp(b,t);
 function snapshot(){return {bg:scene.background.clone(),fog:scene.fog?scene.fog.color.clone():null,h:hemi.intensity/base.hI,hc:hemi.color.clone(),s:sun.intensity/base.sI,sc:sun.color.clone(),stars:stars.material.opacity,glow:cur?P[cur].glow:0,cloud:clouds[0].material.color.clone(),mote:moteNight?1:0}}
 function goTo(ph,instant){if(ph===cur&&!instant)return;from=snapshot();target=ph;mix=instant?1:0;mixT0=performance.now();cur=ph;if(instant)apply(1)}
 function apply(t){const p=P[target];const k=t*t*(3-2*t);
  scene.background=lerpC(from.bg,new T.Color(p.bg),k);if(scene.fog)scene.fog.color.copy(lerpC(from.fog||new T.Color(p.fog),new T.Color(p.fog),k));
  hemi.intensity=base.hI*(from.h+(p.h-from.h)*k);hemi.color.copy(lerpC(from.hc,new T.Color(p.hc),k));
  sun.intensity=base.sI*(from.s+(p.s-from.s)*k);sun.color.copy(lerpC(from.sc,new T.Color(p.sc),k));
  stars.material.opacity=from.stars+(p.stars-from.stars)*k;stars.visible=stars.material.opacity>.02;moon.material.opacity=stars.material.opacity;moon.visible=stars.visible;
  const g=from.glow+(p.glow-from.glow)*k;for(const [m,i0] of glowMats)m.emissiveIntensity=i0*(1+g*1.6);
  for(const [m,o] of winMats){m.emissive.copy(o.e).lerp(warm,g*.85);m.emissiveIntensity=Math.max(o.i,g*.9)}
  for(const s of clouds)s.material.color.copy(lerpC(from.cloud,new T.Color(p.cloud),k));
  const night=p.mote>.6;if(snow&&t>=1&&!motes.userData.snow){motes.userData.snow=1;motes.material.map=dot;motes.material.size=.6;motes.material.color.set('#ffffff');motes.material.blending=T.NormalBlending;motes.material.needsUpdate=true}if(!snow&&t>=1&&night!==moteNight){moteNight=night;motes.material.map=night?dot:petalTex;motes.material.size=night?.7:.55;motes.material.blending=night?T.AdditiveBlending:T.NormalBlending;motes.material.needsUpdate=true}}

 /* 點家具小彈跳（四館） */
 const hops=[];
 function hop(objs){const t0=performance.now();for(const o of objs){if(o.userData.wyHop)continue;o.userData.wyHop={t0,y:o.position.y};hops.push(o)}}
 const ray=new T.Raycaster(),ptr=new T.Vector2(),bb=new T.Box3(),bb2=new T.Box3();
 let pdown=null;renderer.domElement.addEventListener('pointerdown',e=>{pdown={x:e.clientX,y:e.clientY}},{passive:true});
 renderer.domElement.addEventListener('pointerup',e=>{if(!pdown||Math.hypot(e.clientX-pdown.x,e.clientY-pdown.y)>8)return;pdown=null;
  const room=c.room&&c.room();if(!(room>=1&&room<=4))return;const r=c.rooms()[room];if(!r)return;
  const tg=[];if(r.litigationInterior&&r.litigationInterior.targets)tg.push(...r.litigationInterior.targets);if(r.medicalRoom&&r.medicalRoom.interactionTargets)tg.push(...r.medicalRoom.interactionTargets);if(r.familyRoom&&r.familyRoom.targets)tg.push(...r.familyRoom.targets);
  if(room===4)r.scene.traverse(o=>{if(o.userData&&(o.userData.businessZone||o.userData.businessAbout))tg.push(o)});
  ptr.set(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1);ray.setFromCamera(ptr,r.camera);const hit=ray.intersectObjects(tg,true)[0];if(!hit)return;
  let o=hit.object;if(o.isSprite)return;const vis=m=>{const ms=Array.isArray(m.material)?m.material:[m.material];return ms.some(x=>x&&x.visible!==false&&!(x.transparent&&x.opacity<.08))};
  if(vis(o)){hop([o.parent&&o.parent!==r.scene&&o.parent.children.length<40?o.parent:o]);return}
  bb.setFromObject(o).expandByScalar(.25);const list=[];r.scene.traverse(m=>{if(!m.isMesh||m===o||list.length>24)return;if(m.userData&&m.userData.chibi)return;for(let q=m;q;q=q.parent){if(q.userData&&q.userData.chibi)return}if(!vis(m))return;bb2.setFromObject(m);if(bb2.isEmpty())return;const cx=(bb2.min.x+bb2.max.x)/2,cy=(bb2.min.y+bb2.max.y)/2,cz=(bb2.min.z+bb2.max.z)/2;if(bb.containsPoint(new T.Vector3(cx,cy,cz))&&(bb2.max.x-bb2.min.x)<6&&(bb2.max.z-bb2.min.z)<6)list.push(m)});hop(list)},{passive:true});


 /* ---------- v493 節日裝飾：主體在 wy-fest.js，這裡只提供天空、月亮、飄落物的控制 ---------- */
 let snow=false;let festTickFn=null;
 const festApi={moon,dot,glow:(m,i)=>glowMats.set(m,i),phase:()=>cur,
  setSnow(){snow=true;motes.userData.snow=1;motes.material.map=dot;motes.material.size=.95;motes.material.color.set('#ffffff');motes.material.blending=T.NormalBlending;motes.material.opacity=.95;motes.material.needsUpdate=true},
  tintMotes(col){motes.userData.tint=col;motes.material.color.set(col);motes.material.needsUpdate=true}};
 let festObjs=[];import('./wy-fest.en.js?v=944e').then(m=>{try{const before=new Set(scene.children);festTickFn=m.setupFest(T,c,festApi);festObjs=scene.children.filter(o=>!before.has(o))}catch(e){console.error('fest',e)}}).catch(e=>console.error('fest load',e));
 /* v564 安全版 B：進知識島時（島上看不到），節日裝飾的東西都不拆，只把它們在顯示晶片上的圖片、形狀、材質畫法暫時放掉；
    出知識島、島上畫面露出來之前，先全部送回顯示晶片、準備好畫法，所以不會空一下。已放掉程式備份的圖與形狀一律不動（不然畫不回來） */
 let FR=null;
 window.__wyFestRelease=()=>{try{if(FR||IR||!festObjs.length||!window.__wyMagicOn||!window.__wyMgShare)return;const kept=g=>{for(const n in g.attributes){const x=g.attributes[n];if(x.__mfQueued||!x.array||!x.array.length)return true}if(g.index&&(g.index.__mfQueued||!g.index.array||!g.index.array.length))return true;return false};
  FR={geo:new Set(),tex:new Set(),mat:new Set()};for(const r of festObjs)r.traverse(o=>{if(o.userData&&o.userData.wySil)return;const g=o.geometry;if(g&&g.dispose&&!o.isInstancedMesh&&!kept(g))FR.geo.add(g);const ms=o.material?[].concat(o.material):[];for(const mt of ms){if(!mt)continue;FR.mat.add(mt);for(const k in mt){const t=mt[k];if(t&&t.isTexture&&!t.isVideoTexture&&!t.isRenderTargetTexture&&!t.isCubeTexture){const d=t.source&&t.source.data;if(d&&!d.__mfStub&&!t.source.__mfBusy)FR.tex.add(t)}}}});
  FR.geo.forEach(g=>g.dispose());FR.tex.forEach(t=>t.dispose());FR.mat.forEach(m=>m.dispose())}catch(e){console.error('festRelease',e)}};
 window.__wyFestRestore=()=>{const f=FR;FR=null;if(!f)return;try{f.tex.forEach(t=>{try{renderer.initTexture(t)}catch(e){}});for(const r of festObjs){try{renderer.compile(r,camera,scene)}catch(e){}}}catch(e){console.error('festRestore',e)}};
 /* v565 卸島（A）：進知識島時，雲霧蓋住畫面、知識島還沒開始蓋之前，把整座島在顯示晶片上的圖片、形狀、畫法暫時放掉；
    島上的東西一個都不拆、不改。回島上時雲霧等全部圖片讀回來、送回顯示晶片、畫法準備好才散開，所以不會空一下、不會少東西、顏色畫質一樣。 */
 let IR=null;
 /* v566 進知識島時，島上的形狀資料（已從顯示晶片放掉、留在程式裡等回來用的那份）先存到手機儲存空間（IndexedDB），程式記憶體放掉；回島時讀回來，形狀完全一樣 */
 const wyIDB=()=>new Promise((res,rej)=>{try{const q=indexedDB.open('wyPark',1);q.onupgradeneeded=()=>{try{q.result.createObjectStore('p')}catch(e){}};q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}});
 function wyPark(R){const list=[],seen=new Map(),slots=[];const take=(holder,key)=>{const a=holder[key];if(!a||!a.length||!a.buffer)return;let i=seen.get(a);if(i===undefined){i=list.length;seen.set(a,i);list.push(a)}slots.push([holder,key,i])};
  R.geo.forEach(g=>{for(const n in g.attributes){const x=g.attributes[n];if(x.isInterleavedBufferAttribute)take(x.data,'array');else take(x,'array')}for(const n in (g.morphAttributes||{}))for(const x of g.morphAttributes[n]||[])take(x,'array');if(g.index)take(g.index,'array')});
  window.__wyParkDbg={geo:R.geo.size,n:list.length};if(!list.length)return null;let bytes=0;for(const a of list)bytes+=a.byteLength;window.__wyParkDbg.MB=+(bytes/1048576).toFixed(1);
  /* 12-09 陳老闆最高峰：收島那一瞬間資料同時有兩份（程式裡＋正在存）→ 改成一批約 6MB 存好、馬上放掉，再存下一批 */
  const CH=[];{let cur=[],cb=0;list.forEach((a,i)=>{cur.push(i);cb+=a.byteLength;if(cb>=6*1048576){CH.push(cur);cur=[];cb=0}});if(cur.length)CH.push(cur)}
  const P={slots,n:list.length,bytes,done:false,db:null,nch:CH.length};
  P.p=wyIDB().then(async db=>{P.db=db;for(let c=0;c<CH.length;c++){if(IR!==R||!window.__wyIsleOff)return;const part=CH[c].map(i=>list[i]);await new Promise((res,rej)=>{const tx=db.transaction('p','readwrite');tx.objectStore('p').put(part,'isle'+c);tx.oncomplete=()=>res();tx.onerror=tx.onabort=()=>rej(tx.error)});for(const i of CH[c]){const a=list[i];for(const sl of slots)if(sl[2]===i)sl[0][sl[1]]=new a.constructor(0);list[i]=null}await new Promise(r=>setTimeout(r,0))}}).then(()=>{if(IR!==R||!window.__wyIsleOff)return;P.done=true;P.map=CH;list.length=0;}).catch(e=>{window.__wyParkDbg&&(window.__wyParkDbg.err=String(e&&e.message||e).slice(0,80));console.warn('park',e)});
  return P}
 async function wyUnpark(P){if(!P)return;try{await P.p}catch(e){}if(!P.done)return;let arr=null;try{const db=P.db||await wyIDB();arr=new Array(P.n);const st=db.transaction('p','readonly').objectStore('p');await Promise.all((P.map||[]).map((ids,c)=>new Promise((res,rej)=>{const q=st.get('isle'+c);q.onsuccess=()=>{const v=q.result||[];ids.forEach((id,j)=>{arr[id]=v[j]});res()};q.onerror=()=>rej(q.error)})))}catch(e){console.error('unpark',e)}
  if(!arr||arr.length!==P.n||arr.some(x=>!x)){console.error('unpark missing');return}for(const [h,k,i] of P.slots)h[k]=arr[i];P.done=false;try{const db=P.db;if(db){const st=db.transaction('p','readwrite').objectStore('p');for(let c=0;c<(P.nch||0);c++)st.delete('isle'+c)}}catch(e){}}
  /* v566 陳老闆：知識島＋節慶要在 300MB 內 → 島上招牌、貼圖的原稿畫布在知識島期間先壓成 PNG 收起來（無損，畫面一模一樣），畫布縮成 1×1；回島前畫回原尺寸再送進顯示晶片 */
 function wyCvPark(R){const L=[],seen=new Set();const cand=[];const addT=t=>{const S=t.source;if(!S)return;cand.push(S.data);try{const o=S.__wyOrigW&&S.__wyOrigW.deref();if(o)cand.push(o)}catch(e){}};R.tex.forEach(addT);R.skip.forEach(addT);try{for(const w of (window.__wyCvReg||[])){const c=w.deref();if(c&&c.__wyPreMg)cand.push(c)}}catch(e){}R.mat.forEach(mt=>{try{for(const k in mt){const t=mt[k];if(t&&t.isTexture&&!t.isVideoTexture&&!t.isRenderTargetTexture)addT(t)}const U=mt.uniforms;if(U)for(const k in U){const v=U[k]&&U[k].value;if(v&&v.isTexture&&!v.isVideoTexture&&!v.isRenderTargetTexture)addT(v)}}catch(e){}});cand.forEach(c=>{if(!c||seen.has(c)||!(c instanceof HTMLCanvasElement)||c.ownerDocument!==document||c.isConnected)return;const w=c.width,h=c.height;if(w*h<128*128)return;let g=null;try{g=c.getContext('2d')}catch(e){}if(!g)return;seen.add(c);const P={c,w,h,b:null,done:false};P.p=new Promise(res=>{try{c.toBlob(b=>{P.b=b;if(b&&IR===R&&window.__wyIsleOff&&c.width===w&&c.height===h){c.width=1;c.height=1;P.done=true}res()},'image/png')}catch(e){res()}});L.push(P)});return L}
 async function wyCvUnpark(L){if(!L||!L.length)return;await Promise.all(L.map(P=>P.p.catch(()=>{})));await Promise.all(L.map(async P=>{if(!P.done||!P.b)return;try{const bm=await createImageBitmap(P.b);P.c.width=P.w;P.c.height=P.h;const g=P.c.getContext('2d');g.drawImage(bm,0,0);try{bm.close()}catch(e){}}catch(e){console.error('cvUnpark',e)}P.done=false;P.b=null}))}
 window.__wyIsleRelease=()=>{try{if(IR||!window.__wyMagicOn)return 0;try{for(const e of window.__wyEnvRT||[]){if(!e.off){e.rt.dispose();e.off=1}}}catch(e){}try{for(const f of window.__wyGHFree||[])f()}catch(e){}/* v566 陳老闆 300MB：已被省記憶體程式放掉原稿的形狀（只剩顯示晶片上那一份），進知識島時從顯示晶片讀回來，才能跟其他形狀一起收起來、放掉顯示晶片那份；回島時照常送回，畫面一樣 */const RBA=renderer.__wyAttrs,RGL=renderer.getContext(),RG2=typeof WebGL2RenderingContext!=='undefined'&&RGL instanceof WebGL2RenderingContext;const RBT={5126:Float32Array,5123:Uint16Array,5125:Uint32Array,5122:Int16Array,5121:Uint8Array,5120:Int8Array,5124:Int32Array,5131:Uint16Array};let rbN=0,rbB=0;const readBack=x=>{if(!RG2||!RBA||!x||x.__mfQueued||x.isInterleavedBufferAttribute)return false;if(x.array&&x.array.length)return true;const d=RBA.get(x);if(!d||!d.buffer||!d.size)return false;const C=RBT[d.type];if(!C)return false;try{const dst=new C(d.size/(d.bytesPerElement||C.BYTES_PER_ELEMENT));RGL.bindBuffer(RGL.COPY_READ_BUFFER,d.buffer);RGL.getBufferSubData(RGL.COPY_READ_BUFFER,0,dst);RGL.bindBuffer(RGL.COPY_READ_BUFFER,null);x.array=dst;rbN++;rbB+=dst.byteLength;return true}catch(e){try{RGL.bindBuffer(RGL.COPY_READ_BUFFER,null)}catch(e2){}return false}};const unq=x=>{if(x&&x.__mfQueued&&x.array&&x.array.length){x.onUploadCallback=function(){};x.__mfQueued=0}};/* 省記憶體程式排隊中（原稿還在）的形狀：取消排隊，一起收起來 */const kept=g=>{for(const n in g.attributes){const x=g.attributes[n];unq(x);if(x&&!x.__mfQueued&&x.array&&!x.array.length)readBack(x)}if(g.index)unq(g.index);if(g.index&&!g.index.__mfQueued&&g.index.array&&!g.index.array.length)readBack(g.index);for(const n in g.attributes){const x=g.attributes[n];if(x.__mfQueued||!x.array||!x.array.length)return true}if(g.index&&(g.index.__mfQueued||!g.index.array||!g.index.array.length))return true;return false};
  IR={geo:new Set(),tex:new Set(),stub:new Set(),mat:new Set(),skip:new Set(),scs:null};
  const SCS=[scene];try{for(const x of (window.__wyIsleScenes?window.__wyIsleScenes():[]))if(x&&!SCS.includes(x))SCS.push(x)}catch(e){}
  IR.scs=SCS;for(const S0 of SCS)S0.traverse(o=>{if(o.userData&&(o.userData.wyActor||o.userData.wySil))return;const g=o.geometry;if(g&&g.dispose&&!o.isInstancedMesh&&!kept(g))IR.geo.add(g);const ms=o.material?[].concat(o.material):[];for(const mt of ms){if(!mt)continue;IR.mat.add(mt);for(const k in mt){const t=mt[k];if(t&&t.isTexture&&!t.isVideoTexture&&!t.isRenderTargetTexture&&!t.isCubeTexture&&!(t.isCompressedTexture&&!(t.mipmaps&&t.mipmaps.length&&t.mipmaps[0].data))){/* v566 手機壓縮圖（壓縮資料留在程式裡）也一起放掉，回來再送回，iPhone 進知識島時才真的省下 */ /* 環境反射圖（金屬、金色的光澤來源）不放：它的反射資料是第一次用時從原稿算出來存著的，放掉後原稿已收起來會算成黑的，金色會變暗 */if(t.mapping!==300||k==='envMap'){continue}const sr=t.source;if(!sr||sr.__mfBusy)continue;const d=sr.data;if(!d)continue;if(IR.tex.has(t)||IR.skip.has(t))continue;/* 原本就在顯示晶片上的才放掉、回來時才送回；原本還沒用到的不動（回來後不會比原本多佔） */if(!renderer.properties.get(t).__webglTexture){IR.skip.add(t);continue}if(d.__mfStub)IR.stub.add(t);IR.tex.add(t)}}}});
  IR.geo.forEach(g=>g.dispose());IR.tex.forEach(t=>t.dispose());IR.mat.forEach(m=>m.dispose());try{IR.park=wyPark(IR)}catch(e){window.__wyParkDbg={thrown:String(e&&e.message||e).slice(0,80)}}try{IR.cv=wyCvPark(IR)}catch(e){}/* 12-09 陳老闆最高峰：讓知識島等島上真的收完（存好、放掉）才開始蓋第一頁 */window.__wyIsleParking=Promise.all([IR.park&&IR.park.p,...((IR.cv||[]).map(x=>x&&x.p))].map(x=>Promise.resolve(x).catch(()=>{})));return IR.tex.size}catch(e){console.error('isleRelease',e);return 0}};
 const wyIsleRestore0=async()=>{const f=IR;if(!f)return;try{await wyUnpark(f.park);await wyCvUnpark(f.cv);/* v570 陳老闆 12-09：回島途中又進知識島，也要把回島做完（原本中途停下，島上資料留在記憶體、下次進知識島收不掉，多佔 30～60MB）；知識島會等回島做完再收一次 */
  /* 原稿已收起來的圖：從備份（或原網址）讀回來，等讀完 */
  /* v565 依原本送進顯示晶片的那一張讀回（尺寸、畫質完全一樣）：縮一半的圖優先讀它自己的備份檔，不從原圖重算；送回去之後再收回成空殼，跟進知識島之前一模一樣 */
  const back0=new Map(),srcDone=new Set();
  await Promise.all([...f.stub].map(t=>new Promise(res=>{const src=t.source,d=src.data;if(!d||!d.__mfStub||srcDone.has(src))return res();srcDone.add(src);back0.set(src,d);
   const put=x=>{src.data=x;src.version++};
   const H=!!src.__wyHalf,back=src.__mfRef&&src.__mfRef.deref();
   if(back&&!H){put(back);return res()}
   const url=d.blob?URL.createObjectURL(d.blob):d.src;
   const fromBack=()=>{if(!back||!back.width)return false;const c=document.createElement('canvas');c.width=d.width;c.height=d.height;const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(back,0,0,c.width,c.height);put(c);return true};
   if(!url){fromBack();return res()}
   const im=new Image();if(!d.blob)im.crossOrigin='anonymous';let ok=0;const fin=()=>{if(ok)return;ok=1;res()};
   im.onload=()=>{(im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(()=>{put(im);if(d.blob)setTimeout(()=>URL.revokeObjectURL(url),1000);fin()})};im.onerror=()=>{fromBack();fin()};setTimeout(()=>{if(!ok){fromBack();fin()}},15000);im.src=url})));
  f.stub.forEach(t=>{if(back0.has(t.source))t.version++});
  /* 讀回來的這段時間又進了知識島（例如「再玩一次」）：先不送回顯示晶片，保持放掉的狀態 */
  let ne=0,nu=0,err='';f.tex.forEach(t=>{try{renderer.initTexture(t)}catch(e){ne++;if(!err)err=String(e&&e.message||e).slice(0,120)}if(renderer.properties.get(t).__webglTexture)nu++});
  /* 送回顯示晶片之後，程式這邊的圖再收回成原本的空殼（不多佔記憶體） */
  back0.forEach((d,src)=>{if(!src.data||src.data.__mfStub)return;let up=true;for(const t of f.stub)if(t.source===src&&!renderer.properties.get(t).__webglTexture){up=false;break}if(up)src.data=d});
  try{renderer.compile(scene,camera)}catch(e){}
  /* 城堡與各館室內：回到島上後，趁空檔一館一館準備好畫法（不擋住回島的畫面，進館時不會卡一下） */
  {const R2=(f.scs||[]).filter(x=>x!==scene);const nx=()=>{const S0=R2.shift();if(!S0)return;(window.wyIdle||(g=>setTimeout(g,300)))(()=>{if(window.__wyMagicOn||window.__wyIsleOff){R2.unshift(S0);setTimeout(nx,1500);return}try{renderer.compile(S0,camera)}catch(e){}setTimeout(nx,400)})};setTimeout(nx,1200)}
 }catch(e){console.error('isleRestore',e)}try{for(const e of window.__wyEnvRT||[]){if(e.off){e.off=0;const T=e.THREE,R=e.renderer;const n=e.mk();const m=new T.ShaderMaterial({uniforms:{s:{value:n.texture}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D s;varying vec2 v;void main(){gl_FragColor=texture2D(s,v);}',depthTest:false,depthWrite:false,blending:T.NoBlending,toneMapped:false});const q=new T.Mesh(new T.PlaneGeometry(2,2),m);q.frustumCulled=false;const sc0=new T.Scene();sc0.add(q);const cam0=new T.OrthographicCamera(-1,1,1,-1,0,1);const pv=R.getRenderTarget(),ac=R.autoClear;R.autoClear=true;R.setRenderTarget(e.rt);R.render(sc0,cam0);R.setRenderTarget(pv);R.autoClear=ac;n.dispose();m.dispose();q.geometry.dispose()}}}catch(e){console.error('envRestore',e)}IR=null};window.__wyIsleRestore=()=>{if(window.__wyIsleRestoring)return window.__wyIsleRestoring;const p=wyIsleRestore0();window.__wyIsleRestoring=p;p.then(()=>{if(window.__wyIsleRestoring===p)window.__wyIsleRestoring=null},()=>{if(window.__wyIsleRestoring===p)window.__wyIsleRestoring=null});return p};
 window.__wyIsleReleased=()=>!!IR;
 let skyTickFn=null;import('./wy-sky.en.js?v=892').then(m=>{try{skyTickFn=m.setupSky(T,c,festApi)}catch(e){console.error('sky',e)}}).catch(e=>console.error('sky load',e));
 let fwTickFn=null;import('./wy-fireworks.en.js?v=892').then(m=>{try{fwTickFn=m.setupFireworks(T,c,festApi)}catch(e){console.error('fw',e)}}).catch(e=>console.error('fw load',e));
 function festTick(dt,now){if(festTickFn)festTickFn(dt,now);if(fwTickFn)try{fwTickFn(dt)}catch(e){}if(skyTickFn)try{skyTickFn(dt)}catch(e){}if(WY_SEASON==='summer'&&!snow)motes.visible=moteNight}
 /* ---------- v489 流暢度：依實際幀率自動調整解析度 ---------- */
 const prCap=Math.min(window.devicePixelRatio||1,window.__wyPRCap||2),prMin=Math.min(prCap,1.75);/* 12-11 v605 A：依幀率自動調解析度的上限跟 index __wyPRCap（手機 1.75＝上下限同為 1.75，不再自動往上調回 2；電腦維持原本上限 2、下限 1.75） */let prNow=renderer.getPixelRatio(),pfN=0,pfT=performance.now(),pfGood=0;
 window.wyPerf={get pr(){return prNow},fps:0};
 function perfTick(now){if(document.hidden){pfT=now;pfN=0;return}pfN++;const span=now-pfT;if(span<2000)return;const fps=pfN*1000/span;pfN=0;pfT=now;window.wyPerf.fps=Math.round(fps);
  if(fps<40&&prNow>prMin){prNow=Math.max(prMin,+(prNow-.25).toFixed(2));renderer.setPixelRatio(prNow);pfGood=0}
  else if(fps>57){if(++pfGood>=4&&prNow<prCap){prNow=Math.min(prCap,+(prNow+.25).toFixed(2));renderer.setPixelRatio(prNow);pfGood=0}}else pfGood=0}
 /* 每格更新 */
 let started=false,last=performance.now(),checkT=0;
 function tick(){requestAnimationFrame(tick);const now=performance.now();const dt=Math.min(.05,(now-last)/1000);last=now;
  /* v564 知識島蓋住整個畫面時，島上的雲、光點、節日動畫（煙火火花、元寶掉落等）先不算：看不到，原本每格都在算、還會一直產生新物件；出來後接著動 */if((window.__wyMagicOn&&!window.__wyMagicLoading)||window.__wyIsleOff)return;
  if(!started){started=true;collectGlow();setTimeout(collectGlow,4000);setTimeout(collectGlow,12000);goTo(phaseNow(),true)}
  checkT-=dt;if(checkT<=0){checkT=20;const ph=phaseNow();if(ph!==cur)goTo(ph,false)}
  if(mix<1){mix=Math.min(1,(now-mixT0)/2200);apply(mix)}
  try{festTick(dt,now)}catch(e){}
  try{perfTick(performance.now())}catch(e){}
  const inside=c.inside&&c.inside();
  for(const s of clouds){s.position.x+=s.userData.sp*dt;if(s.position.x>200)s.position.x=-200}
  const a=c.actor&&c.actor();const ax=a?a.position.x:0,az=a?a.position.z:0;
  motes.visible=!inside;if(!inside){const arr=mg.attributes.position.array;for(let i=0;i<M;i++){const v=mv[i];v[3]+=dt;let x=arr[i*3]+(v[0]+Math.sin(v[3])*.4)*dt*(moteNight?.6:1),y=arr[i*3+1]+v[1]*dt*(snow?2.2:(moteNight?.15:1))+(moteNight?Math.sin(v[3]*1.3)*.01:0),z=arr[i*3+2]+(v[2]+Math.cos(v[3]*.8)*.4)*dt*(moteNight?.6:1);
    if(y<.5)y=18;if(y>20)y=2;if(x-ax>35)x-=70;if(x-ax<-35)x+=70;if(z-az>35)z-=70;if(z-az<-35)z+=70;arr[i*3]=x;arr[i*3+1]=y;arr[i*3+2]=z}mg.attributes.position.needsUpdate=true}
  /* 小灰塵 */
  if(a&&!inside){if(lastA){const sp=Math.hypot(ax-lastA[0],az-lastA[1])/Math.max(dt,.001);dustCd-=dt;const autoW=(window.__wyAutoWalking&&window.__wyAutoWalking())||window.__wyDoorBusy;/* v508 灰塵：小一點、淡一點、短一點，自動走路時不出 */if(!autoW&&sp>2.6&&dustCd<=0){dustCd=.22;const s=dust[di++%dust.length];s.visible=true;s.userData.t=0;s.position.set(ax+(Math.random()-.5)*.4,a.position.y+.25,az+(Math.random()-.5)*.4)}}lastA=[ax,az]}
  for(const s of dust){if(!s.visible)continue;s.userData.t+=dt;const t=s.userData.t/.35;if(t>=1){s.visible=false;continue}const k=.28+t*.55;s.scale.set(k,k,1);s.position.y+=dt*.45;s.material.opacity=.38*(1-t)}
  /* 家具彈跳 */
  for(let i=hops.length-1;i>=0;i--){const o=hops[i],h=o.userData.wyHop,t=(now-h.t0)/380;if(t>=1){o.position.y=h.y;delete o.userData.wyHop;hops.splice(i,1);continue}o.position.y=h.y+Math.sin(t*Math.PI)*.22*(1-t*.3)}
 }
 requestAnimationFrame(tick);
 window.wySky={get mode(){return mode},set(m){mode=m;goTo(phaseNow(),false)},phase:()=>cur};
}
