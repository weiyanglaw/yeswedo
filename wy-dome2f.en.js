// v528 收藏展示（陳老闆 11-27 定稿）：城堡 2F 一座小玻璃罩擺飾＋選單「我的收藏」，點了打開全螢幕玻璃罩小島（wy-dome.html）
import {actionTexture} from './wy-labels.en.js?v=963e';
// 省記憶體：全螢幕小島放在獨立頁面裡，打開才建立，離開就整個釋放；開著時後面的島嶼暫停不畫
(function(){const st=document.createElement('style');st.textContent='body.wyDomeOpen>*:not(canvas):not(#wyDomeFr):not(script):not(style):not(#wyGacha):not(#wyFrMe):not(#wyCd):not([data-wyl-body]){visibility:hidden!important}body.wyDomeOpen #wyFrMe,body.wyDomeOpen #wyCd{z-index:2147483000!important}body.wyDomeOpen [data-wyl-body]{z-index:2147483001!important}body.wyDomeOpen #wyGacha{z-index:2147483000!important}';document.head.appendChild(st)})();
export function openDome(){if(document.getElementById('wyDomeFr'))return;window.__wyDomeOn=1;document.body.classList.add('wyDomeOpen');
 const f=document.createElement('iframe');f.id='wyDomeFr';f.src='wy-dome.en.html?v=944e';f.setAttribute('allow','fullscreen');f.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:99960;background:transparent';f.setAttribute('allowtransparency','true');document.body.appendChild(f);
 try{document.querySelector('.guMenu')&&document.querySelector('.guMenu').classList.remove('on')}catch(e){}}
export function closeDome(){try{window.__wyDomeCleanup&&window.__wyDomeCleanup()}catch(e){}window.__wyDomeCleanup=null;const f=document.getElementById('wyDomeFr');if(f)f.remove();window.__wyDomeOn=0;document.body.classList.remove('wyDomeOpen')}
window.wyOpenDome=openDome;window.wyCloseDome=closeDome;/* 12-17 陳老闆（收藏小島「準備中」要等 3 秒）：遊戲開始 20 秒後、畫面空閒時，先把收藏小島要用的檔案下載進快取（只下載不執行，約 150KB）；打開時不用再等網路 */setTimeout(function pfw(){const c=document.getElementById('creator');if((c&&getComputedStyle(c).display!=='none')||window.wyOpeningOn||document.body.classList.contains('wy-opening')){setTimeout(pfw,3000);return}/* 12-17 08:2x 陳老闆：選角、律師函、開場影片期間網路全部讓給開場影片，這些等開場結束才下載 */const go=()=>{try{for(const u of ['wy-dome.en.html?v=944e','chibi-avatar.en.js?v=944e','wy-mg-inst.js?v=895','wy-mg-slim.js?v=895','wy-room-env-r164.js?v=670','three-r164.module.js?v=564']){const l=document.createElement('link');l.rel='prefetch';l.href=u;document.head.appendChild(l)}}catch(e){}};(window.requestIdleCallback||(f=>setTimeout(f,1)))(go)},20000);
export function buildMiniDome({THREE:T,parent,pos,ry=0,scale=1,canvas,camNow}){
 const G=new T.Group();G.position.set(...pos);G.rotation.y=ry;G.scale.setScalar(scale);G.userData.wyNoMerge=1;parent.add(G);
 const M=(c,x={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.4},x));const GOLD=M('#E8BC52',{metalness:.7,roughness:.25});
 const add=(g,m,x=0,y=0,z=0)=>{const k=new T.Mesh(g,m);k.position.set(x,y,z);G.add(k);return k};
 add(new T.CylinderGeometry(.62,.7,.9,40),M('#F8F4EE',{roughness:.3}),0,.45,0);add(new T.TorusGeometry(.7,.035,8,48),GOLD,0,.02,0).rotation.x=Math.PI/2;add(new T.TorusGeometry(.62,.03,8,48),GOLD,0,.9,0).rotation.x=Math.PI/2;
 add(new T.CylinderGeometry(.58,.6,.1,40),M('#1A2A66',{roughness:.3}),0,.95,0);
 add(new T.CylinderGeometry(.5,.52,.06,40),M('#5FD3CF',{roughness:.2}),0,1.02,0);add(new T.CylinderGeometry(.32,.36,.1,32),M('#F3E2B8',{roughness:.8}),0,1.08,0);
 const ft=add(new T.CylinderGeometry(.05,.08,.32,16),M('#FFFFFF'),0,1.28,0);add(new T.SphereGeometry(.06,16,12),M('#FFF6E8',{metalness:.3,roughness:.15}),0,1.5,0);
 ['#3F63B5','#E07A2E','#2E9A5A','#1E9AAE','#7A4AB8','#C8507A'].forEach((c,i)=>{const a=i/6*Math.PI*2;add(new T.BoxGeometry(.07,.09,.07),M(c),Math.cos(a)*.24,1.17,Math.sin(a)*.24)});
 const glass=add(new T.SphereGeometry(.56,32,16,0,Math.PI*2,0,Math.PI/2),new T.MeshPhysicalMaterial({color:'#E8FAFF',roughness:.05,transmission:0,transparent:true,opacity:.22,depthWrite:false}),0,1,0);
 add(new T.SphereGeometry(.07,12,10),GOLD,0,1.58,0);
 /* 12-11 A1：改用 wy-labels 互動標示（波浪金框、城堡寶石藍、右下金麥穗）；補名牌記號 __wyNoWyi/__wyTxt（同 index mkNo），預存圖不誤套；尺寸同 applyLabels 城堡互動標示（寬×.84、高照新比例） */
 const tx=actionTexture(T,'My Collection','castle');tx.userData.wyText='My Collection';tx.generateMipmaps=true;tx.minFilter=T.LinearMipmapLinearFilter;try{const im=tx.image;im.__wyNoWyi=1;im.__wyTxt='action:我的收藏'}catch(e){}
 const sp=new T.Sprite(new T.SpriteMaterial({map:tx,depthTest:false}));sp.scale.set(.84,.84/tx.userData.aspect,1);sp.position.y=1.95;sp.renderOrder=40;G.add(sp);
 const ray=new T.Raycaster(),v=new T.Vector2();let dn=null;
 canvas.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY]});
 canvas.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>10)return;const cam=camNow&&camNow();if(!cam||!G.visible)return;const r=canvas.getBoundingClientRect();v.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(v,cam);if(ray.intersectObject(G,true).length){try{window.wySfx&&window.wySfx('tap')}catch(err){}openDome()}});
 return {group:G,refresh(){}};
}
