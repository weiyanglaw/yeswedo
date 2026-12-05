// v528 拍照選相框（陳老闆 11-27 定稿）：拍完可換成已擁有的相框；第一次拍照自動送「島民認證卷軸」
import {renderFrame,FRAME_KEY,PREMIUM} from './wy-frames.js?v=542';
const NAMES={'fr-book':'魔法書','fr-letter':'信封','fr-mirror':'魔鏡','fr-portal':'星光門','fr-passport':'島嶼護照','fr-scale':'天秤','fr-scroll':'島民認證','fr-award':'獎狀','fr-codex':'六法金典','fr-museum':'美術館','fr-magazine':'雜誌封面','fr-premiere':'首映會','fr-cup':'有法度金盃'};
const pass=document.getElementById('pass'),row=document.getElementById('wyAct');
const G=()=>{try{return JSON.parse(localStorage.getItem('wyGacha')||'null')||null}catch(e){return null}};
const setG=s=>{try{localStorage.setItem('wyGacha',JSON.stringify(s))}catch(e){}};
const nm=()=>{try{return (JSON.parse(localStorage.getItem('weiyangVisitorProfile')||'{}').name)||'島民'}catch(e){return '島民'}};
const css=document.createElement('style');css.textContent=`#wyFr{margin:8px 0 4px;width:100%}#wyFr .t{font:800 13px inherit;color:#8A6424;text-align:center;margin-bottom:6px}#wyFr .l{display:flex;gap:6px;overflow-x:auto;padding:2px 4px 6px;justify-content:flex-start;-webkit-overflow-scrolling:touch}
#wyFr button{flex:none;padding:6px 11px;border-radius:999px;border:2px solid #E6C27A;background:#FFF8EA;color:#4A3420;font:800 13px inherit;white-space:nowrap}#wyFr button.on{background:linear-gradient(#FFEFB8,#E9C46A);border-color:#C08A2E}#wyFr button.pm{border-color:#C08A2E}#wyFr button.pm:after{content:" 本店限定";font-size:10px;color:#A47729}
#wyFrTip{position:fixed;left:50%;bottom:22%;transform:translateX(-50%);z-index:50;width:max-content;max-width:86vw;background:#1A2750;color:#FFE7B0;border:2px solid #E6C27A;border-radius:16px;padding:10px 16px;font-size:14px;font-weight:800;text-align:center;box-shadow:0 6px 18px rgba(0,0,0,.35);transition:opacity .6s}`;document.head.append(css);
let orig=null,busy=false,cur='',img0=null,mine='';
async function apply(id){if(busy)return;busy=true;try{cur=id;if(!id){mine=orig;pass.src=orig}else{const c=await renderFrame(id,img0,nm(),1.1);mine=c.toDataURL('image/jpeg',.9);pass.src=mine}[...document.querySelectorAll('#wyFr button')].forEach(b=>b.classList.toggle('on',b.dataset.k===id))}catch(e){console.error('frame',e)}busy=false}
function build(){let box=document.getElementById('wyFr');if(box)box.remove();const s=G();const own=s&&s.own?Object.keys(s.own).filter(k=>FRAME_KEY[k]):[];
 box=document.createElement('div');box.id='wyFr';box.innerHTML='<div class="t">換相框</div><div class="l"></div>';const l=box.querySelector('.l');
 const add=(k,t)=>{const b=document.createElement('button');b.type='button';b.dataset.k=k;b.textContent=t;if(PREMIUM.has(k))b.classList.add('pm');b.onclick=()=>apply(k);l.append(b)};
 add('','原本的照片');own.forEach(k=>add(k,NAMES[k]));row.parentNode.insertBefore(box,row);if(!own.length)box.querySelector('.t').textContent='相框（扭蛋可以拿到更多款）'}
function tip(t){const d=document.createElement('div');d.id='wyFrTip';d.textContent=t;document.body.append(d);setTimeout(()=>{d.style.opacity=0;setTimeout(()=>d.remove(),600)},3600)}
new MutationObserver(async()=>{const s=pass.src||'';if(!s.startsWith('data:'))return;if(s===mine||s===orig)return;
 orig=s;cur='';img0=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=s});
 // 第一次拍照：送島民認證卷軸並自動套上
 let first=false;try{first=!localStorage.getItem('wyFirstShot');localStorage.setItem('wyFirstShot','1')}catch(e){}
 if(first){const g=G()||{v:1,day:'',used:[],st:0,stamps:[],own:{},cookies:[],eggs:[],pity:0,fc:0,eq:{},tip:0,store:0};g.own=g.own||{};g.own['fr-scroll']=1;setG(g)}
 build();if(first){await apply('fr-scroll');tip('送您一款相框：島民認證，之後拍照可以換別款')}
}).observe(pass,{attributes:true,attributeFilter:['src']});
