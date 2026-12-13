// 德威陽｜有法度 — 各島指南介紹人（v482）
// 指南第一次跳出（或按指南按鈕再打開）時，介紹人從指南框後面偷偷探頭、跳出來揮手，雲朵講一句宣傳台詞（名字在雲朵裡）。
// 律師資格一律寫林律師個人；健保只寫「經驗豐富」；不寫律師費。
const NAMEC=['#1A2B4C','#A8476F','#2B6A8A','#8A5A12'];
const NAMES=['林律師','夢奇奇飼養者','哈姆太郎','薪水掌門人'];
export const WY_HOST_LINES={
 lit:['咦？林律師是台灣律師，也是紐約州律師？對！','跨國官司兩邊跑？林律師看得懂兩國規則。','收到英文律師函別慌，先拍照傳德威陽 LINE @wylaw。','美國客戶、台灣工廠，德威陽兩邊的合約都顧到。','中文、英文、日文，林律師三種語言都能談案子！','美國法院來信？期限很短，先問清楚再回。','哇，海外投資、跨國併購，也是德威陽的日常。','台美兩邊的法律差在哪？問林律師最快。','出國做生意前，合約先讓德威陽看一眼。','跨國糾紛不用分頭找，德威陽一次處理。','英文合約、日文契約，林律師直接看原文，不用等翻譯。','外國當事人來台灣打官司，林律師中英日都能直接溝通。'],
 med:['醫療糾紛先別急著吵，病歷先申請、先整理。','手術結果不如預期，不一定是疏失，要看過程和證據。','醫療鑑定怎麼送、問什麼問題，影響很大。','醫藥費、看護費、薪資損失，每一筆都要留單據。','和解金額怎麼算？損失清單先列清楚再談。','醫療爭議也能先調解，不一定要直接上法院。','病歷有沒有被改過？時間紀錄會說話。','醫療院所遇到病人申訴，也需要專業的法律意見。','健保案件，林律師經驗豐富。','賠償算清楚，心裡才踏實。歡迎 LINE @wylaw 聯繫我們。','外籍人士在台灣就醫發生爭議，英文、日文都能直接談。'],
 fam:['離婚協議跟軟體一樣，條款沒寫到就會出 bug。','孩子跟誰住、怎麼探視，協議要寫到可以執行。','扶養費幾號付、付多少，寫清楚就少吵一半。','夫妻財產要分，先把雙方的財產清單備份好。','遺囑格式不對可能無效，寫之前先問律師。','遇到家暴，保護令可以先聲請，安全最重要。','繼承前先查債務，拋棄繼承有期限。','家事調解，可以讓談判少一點情緒。','對話紀錄、轉帳截圖，在家事案件裡也是證據。','家裡的事不好開口？LINE @wylaw 私訊就好。','跨國婚姻、外籍配偶的離婚與扶養，英文、日文都能溝通。','在國外的家人要辦繼承？英文、日文文件直接處理。'],
 biz:['我當過上市公司法務長，合約裡的數字都看得懂。','契約到期、續約、終止，日期跟條件都要盯緊。','合約簽下去之前修，比打官司之後補省事多了。','公司治理、股東會、董事會，程序走對才安心。','常年法律顧問，就像公司的法務部門外包。','付款條件、違約金、驗收標準，這三個地方常常出事。','打官司也要算成本：值不值得告，先評估再決定。','員工離職、資遣、競業，勞資問題先問清楚。','營業秘密沒做保護措施，出事時很難主張。','我有美國法律、管理會計雙碩士，法律和數字一起看。','日本客戶、美國客戶，用他們的語言談合約。','跨國會議，中文、英文、日文都能上場。','原始碼、客戶名單、製程參數，有做好保密措施，才受營業秘密法保護。','商標先申請註冊再上市，不然品牌可能被別人搶先申請。']
};
export const WY_INDUSTRY_LINES={
 '法律／司法':'跨國案件、美國訴訟需要合作？林律師具備紐約州律師資格。',
 '醫療／照護':'醫病爭議、病歷調閱、醫療糾紛調解，德威陽處理過。',
 '科技／半導體／資訊':'營業秘密、跨國技術授權，林律師英文、日文原文直接看。',
 '製造／工業':'OEM／ODM 合約、供應鏈違約、產品責任，德威陽簽約前先看過。',
 '金融／保險／會計':'法遵、契約審閱、跨國交易，林律師數字和法律一起看。',
 '商業／貿易／企業經營':'德威陽常年法律顧問、跨國貿易合約，林律師中英日三語都能處理。',
 '教育／研究':'校園爭議、研究成果歸屬、聘約問題，先問清楚權益。',
 '公務／軍警消':'行政處分、懲處申訴、職務上的法律問題，可以先諮詢。',
 '不動產／營建':'買賣、租賃、工程款、鄰損糾紛，合約與證據先整理。',
 '餐飲／旅宿／觀光':'外國旅客的消費爭議，林律師英文、日文都能溝通。',
 '零售／電商／服務業':'消費糾紛、平台規範、品牌商標，德威陽一站處理。',
 '設計／媒體／行銷':'著作權、肖像權、合作合約，作品要先保護好。',
 '運輸／物流':'貨損、運送契約、跨國運輸責任，條款決定誰賠。',
 '學生':'租屋、打工、消費糾紛，先知道自己的權益。',
 '家管／退休':'繼承、遺囑、家事安排，越早規劃越安心。',
 '自由工作者／自營業':'接案合約、收款糾紛、著作權，合約是最好的保障。'
};
const GENERIC='有任何法律問題，歡迎 LINE @wylaw 與德威陽聯繫。';
export function setupGuideHosts(THREE,buildChibi,STAFF,list){
 const css=document.createElement('style');css.textContent=`
 .wyGH{position:fixed;width:150px;height:165px;pointer-events:none;overflow:hidden;display:none}
 .wyGH .fig{position:absolute;left:0;top:0;width:150px;height:165px;transform:translateY(170px);transition:transform .45s cubic-bezier(.3,1.5,.5,1)}
 .wyGH canvas{width:150px!important;height:165px!important;display:block}
 .wyGH.peek .fig{transform:translateY(62px) rotate(-12deg);transition-duration:.35s}
 .wyGH.peek2 .fig{transform:translateY(58px) rotate(10deg);transition-duration:.3s}
 .wyGH.duck .fig{transform:translateY(110px)}
 .wyGH.up .fig{transform:translateY(0)}
 .wyGH.out .fig{transform:translateY(170px);transition:transform .45s ease-in}
 .wyGHCloud{position:fixed;max-width:188px;padding:9px 13px;background:#fff;border-radius:24px;font:800 14px/1.45 WYRound,-apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC",sans-serif;color:#3c2a20;filter:drop-shadow(0 3px 0 #0000001a) drop-shadow(0 6px 10px #0002);opacity:0;transform:scale(.3);transform-origin:0% 100%;transition:all .4s cubic-bezier(.2,1.6,.5,1);pointer-events:none;display:none}
 .wyGHCloud:before,.wyGHCloud:after{content:"";position:absolute;background:#fff;border-radius:50%}
 .wyGHCloud:before{width:34px;height:34px;left:16px;top:-12px;box-shadow:30px -4px 0 4px #fff,64px 2px 0 -2px #fff}
 .wyGHCloud:after{width:12px;height:12px;left:-10px;bottom:-4px;box-shadow:-12px 10px 0 -3px #fff}
 .wyGHCloud small{position:relative;display:block;font-size:11.5px;font-weight:900;letter-spacing:1px}
 .wyGHCloud span{position:relative;display:block}
 .wyGHCloud.on{opacity:1;transform:scale(1)}`;document.head.appendChild(css);
 const host=document.createElement('div');host.className='wyGH';host.innerHTML='<div class="fig"></div>';document.body.appendChild(host);
 const cloud=document.createElement('div');cloud.className='wyGHCloud';cloud.innerHTML='<small></small><span></span>';document.body.appendChild(cloud);
 let renderer=null,scene=null,cam=null,chibi=null,curHost=-1,timers=[],running=false,state='hide',lastBeat=0,active=null,industryShown=false;
 const bags={};
 /* 12-11 三線（陳老闆核准）：第一次進館（指南自動出現的那一次），該館駐點同仁趴在指南卡上緣探頭，提醒點跳動的小太陽；跟著指南一起關。
    駐點：訴訟館＝夢奇奇飼養者、醫療館＝薪水掌門人、家事館＝哈姆太郎、企業館＝林律師。頭像用現有 Q 版圖 ph-lit-staff0~3.png（0 林律師、1 夢奇奇飼養者、2 哈姆太郎、3 薪水掌門人）。
    對話框沿用全站同仁對話框（wy-staffbox.js 對 .wyGHCloud 的金框奶油底、寶藍緞帶名牌、兩側小太陽），字型 WYRound。這一次不跑原本的宣傳介紹人，避免兩個人搶同一塊位置；之後再按指南按鈕打開，照舊是宣傳介紹人。 */
 const TIP_KEY={lit:'wy-guide-litigation-v482',med:'wy-guide-medical-v165',fam:'wy-guide-family-v165',biz:'wy-guide-business-v413',castle:'wy-guide-castle-v196',c2:'wy-guide-2f-v1',c3:'wy-guide-3f-v1',ctea:'wy-guide-tea-v1'};/* 12-11 陳老闆：城堡指南卡（wyMainGuide）由夢奇奇飼養者探頭，台詞相同；12-11 一線：城堡 2F（含茶水間）、3F 指南卡（index 的 wyFloorGuide2／wyFloorGuide3）同樣由夢奇奇飼養者探頭 */
 const TIP_WHO={lit:1,med:3,fam:2,biz:0,castle:1,c2:1,c3:1};const TIP_LINE='要互動的話，<br>記得點跳動的<span style="white-space:nowrap">小太陽喔！</span>';/* 12-11 陳老闆：分兩行固定斷在逗號後，「小太陽喔！」不拆開 */
 const tipPending={};for(const k in TIP_KEY){let seen=false;try{seen=localStorage.getItem(TIP_KEY[k])==='yes'}catch(e){}tipPending[k]=!seen}
 const tcss=document.createElement('style');tcss.textContent=`
 .wyGT{position:fixed;pointer-events:none;overflow:hidden;display:none}
 .wyGT img{position:absolute;left:0;top:0;width:100%;height:auto;transform:translateY(var(--gtH,140px));transform-origin:50% 100%;transition:transform .5s cubic-bezier(.3,1.5,.5,1)}
 .wyGT.peek img{transform:translateY(calc(var(--gtH,140px) * .35)) rotate(-6deg)}
 .wyGT.up img{transform:translateY(0) rotate(0deg)}
 .wyGT.out img{transform:translateY(var(--gtH,140px));transition:transform .4s ease-in}
 .wyGHCloud.wyGTCloud{max-width:220px}
 .wyGHCloud.wyGTCloud span{font-size:14.5px;line-height:1.45;font-weight:800}
 body.wyEggOn .wyGT{visibility:hidden!important}`;document.head.appendChild(tcss);
 const tipFig=document.createElement('div');tipFig.className='wyGT';tipFig.innerHTML='<img alt="">';document.body.appendChild(tipFig);
 const tipCloud=document.createElement('div');tipCloud.className='wyGHCloud wyGTCloud';tipCloud.innerHTML='<small></small><span></span>';document.body.appendChild(tipCloud);
 let tipCfg=null,tipTimers=[];
/* 12-11 二線：指南卡讓位（探頭提醒、宣傳介紹人共用）。wy-cards.js 樣式表有 .wyc{overflow:visible!important;max-height:none!important}，行內一般值蓋不過，這裡一律行內 !important。
   步驟：還原原本行內值→量卡片自然高度→可用高度＝視窗高−保留區−底部留白（含瀏海／Home 條安全區）→超過才設 max-height＋卡片內部捲動（橫向 hidden，避免右上光暈造成橫捲）→以設完後的實際高度重算 top，讓卡片頂端落在保留區下方、底端不出畫面。卡片收起時（unfitCard）還原。 */
 const FIT_P=['top','max-height','overflow','overflow-x','overflow-y','overscroll-behavior','-webkit-overflow-scrolling','box-sizing'],FIT_BOTTOM=10,FIT_MIN=200;
 let fitProbe=null;function fitSafe(){if(!fitProbe){fitProbe=document.createElement('div');fitProbe.style.cssText='position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)';document.body.appendChild(fitProbe)}const c=getComputedStyle(fitProbe);return [parseFloat(c.paddingTop)||0,parseFloat(c.paddingBottom)||0]}
 function fitRestore(el){const S=el.style;for(const [p,v,pr] of el.__wyFit){if(v)S.setProperty(p,v,pr);else S.removeProperty(p)}}
 function fitCard(el,reserve){const S=el.style,[st,sb]=fitSafe(),vh=window.innerHeight,top0=Math.ceil(reserve+st),avail=Math.floor(vh-top0-FIT_BOTTOM-sb),key=top0+'|'+avail+'|'+window.innerWidth;
  if(avail<FIT_MIN)return false;/* 畫面太矮（橫放手機等）放不下，交給呼叫端略過 */
  if(el.__wyFit&&el.__wyFitKey===key)return true;/* 同一畫面、同一保留區已算過，不重算（避免捲動位置被重設） */
  if(!el.__wyFit)el.__wyFit=FIT_P.map(p=>[p,S.getPropertyValue(p),S.getPropertyPriority(p)]);else fitRestore(el);
  S.setProperty('box-sizing','border-box','important');S.setProperty('max-height','none','important');
  const nat=el.offsetHeight;
  if(nat>avail){S.setProperty('max-height',avail+'px','important');S.setProperty('overflow-x','hidden','important');S.setProperty('overflow-y','auto','important');S.setProperty('overscroll-behavior','contain','important');S.setProperty('-webkit-overflow-scrolling','touch','important')}
  const r=el.getBoundingClientRect();/* 移位後實際高度（已套 max-height） */
  if(r.top<top0){const t=parseFloat(getComputedStyle(el).top)||vh/2;S.setProperty('top',(t+top0-r.top).toFixed(1)+'px','important')}
  el.__wyFitKey=key;return true}
 function unfitCard(el){if(!el||!el.__wyFit)return;fitRestore(el);el.__wyFit=null;el.__wyFitKey=null}
 function tipReserve(){const r=tipCfg.el.getBoundingClientRect(),d=gtDims(),cl=r.left+16+d.w+6,cw=Math.max(140,Math.min(220,gtRight()-cl));tipCloud.style.width=cw+'px';const h=tipCloud.offsetHeight||84;return Math.max(d.h-d.sink,48+h+22)+8+gtHudBottom()/* 探頭高度、對話框（卡片上方 48px＋高 h＋緞帶名牌與小太陽 22px）取大者，再加 8px；從頂端 HUD 下緣起算 */}
 function tipFit(){return tipCfg?fitCard(tipCfg.el,tipReserve()):true}
 /* 12-11 陳老闆：探頭不得切頭。A＝頭與雙手趴在卡片上緣（手壓在卡緣上，身體藏在卡片後）；B＝整個人站在卡片上緣。?peek=a|b 或 window.__wyPeekStyle 切換；陳老闆定 B（預設）。
    HAND＝各頭像手掌下緣在圖高中的比例（0 林律師、1 夢奇奇飼養者、2 哈姆太郎、3 薪水掌門人）；IMH＝104px 寬時的圖高。 */
 const GT_HAND=[.88,.92,.88,.9],GT_W=[89,110,105,81],GT_H=[108,110,105,121];/* 12-11 陳老闆：四人臉一樣大（臉寬約 80px，依各圖膚色範圍量臉寬換算）；統一寬或統一高都會讓方圖或有髮髻的薪水掌門人顯得小隻 */
 function gtStyle(){try{const q=new URLSearchParams(location.search).get('peek');if(q)return q.toLowerCase()==='a'?'a':'b'}catch(e){}return window.__wyPeekStyle==='a'?'a':'b'}
 function gtDims(){const i=TIP_WHO[tipCfg.key],w=GT_W[i];const H=GT_H[i];return gtStyle()==='b'?{h:H,w,sink:4}:{h:Math.ceil(H*GT_HAND[i]),w,sink:12}}
 /* 上方 HUD（回島上、樓層名牌、Logo 等固定在畫面頂端的元件）最下緣，對話框不得蓋到 */
 /* 12-11 陳老闆：探頭的人和對話框不得蓋到畫面上的按鈕、館名牌。gtFixed＝畫面上固定的小元件（按鈕、名牌；排除指南卡本身和探頭）；
    gtRight＝畫面右側按鈕列的左緣（對話框右緣不得超過）；gtHudBottom＝探頭區（人的左緣到 gtRight）上方元件的最下緣（卡片頂端讓到它下面） */
 function gtFixed(){const L=[];for(const e of document.body.querySelectorAll('body > *, body > * > *')){if(e===tipFig||e===tipCloud||e.contains(tipFig)||e.contains(tipCloud)||(tipCfg&&(e===tipCfg.el||e.contains(tipCfg.el)||tipCfg.el.contains(e))))continue;let cs;try{cs=getComputedStyle(e)}catch(x){continue}if(cs.position!=='fixed'||cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<.05)continue;const r=e.getBoundingClientRect();if(r.width<8||r.height<8||r.width>innerWidth*.85||r.height>200)continue;L.push(r)}return L}
 function gtRight(){const r=tipCfg.el.getBoundingClientRect();let x=r.right-10;for(const b of gtFixed())if(b.left>innerWidth*.6&&b.top<r.top+20&&b.left-8<x)x=b.left-8;return x}
 function gtHudBottom(){const r=tipCfg.el.getBoundingClientRect(),x0=r.left+10,x1=gtRight();let b=0;for(const e of gtFixed()){if(e.left>innerWidth*.6&&e.left-8>=x1-1)continue;/* 右側按鈕列已由 gtRight 讓開 */if(e.right<x0||e.left>x1||e.top>innerHeight*.45)continue;b=Math.max(b,e.bottom)}return b}
 function gtTop(el,r){const c=el.querySelector('.wyc-crest');if(c){const q=c.getBoundingClientRect();if(q.height>10)return q.top+q.height/2}return r.top}/* 卡片外框上緣＝頂端圓徽中線（卡片元素本身上方還有透明留白，不能用它的 top） */
 function tipPlace(){if(!tipCfg)return;const r0=tipCfg.el.getBoundingClientRect(),d=gtDims(),r={left:r0.left,right:r0.right,top:gtTop(tipCfg.el,r0)};const fx=r.left+16;tipFig.style.left=fx+'px';tipFig.style.width=d.w+'px';tipFig.style.height=d.h+'px';tipFig.style.setProperty('--gtH',d.h+'px');tipFig.style.top=(r.top+d.sink-d.h)+'px';
  const cl=fx+d.w+6,cw=Math.max(140,Math.min(220,gtRight()-cl));tipCloud.style.left=cl+'px';tipCloud.style.width=cw+'px';tipCloud.style.top='0px';const h=tipCloud.offsetHeight||84;tipCloud.style.top=(r.top-48-h)+'px'/* 對話框放在指南卡頂端圓徽（高出卡片 42px）上方，不蓋圓徽 */}
 function tipShow(cfg){const k=cfg.key;if(!tipPending[k])return false;const el=cfg.el;if(el.getBoundingClientRect().width<10)return false;
  /* 指南卡上方要留出探頭和對話框的位置：先放好台詞量對話框實際高度，再由 fitCard 讓卡片下移、太高就卡片內捲動（12-11 二線） */
  tipTimers.forEach(clearTimeout);tipTimers=[];tipCfg=cfg;
  const im=tipFig.querySelector('img');im.src='ph-lit-staff'+TIP_WHO[k]+'.png';
  tipCloud.querySelector('small').textContent=NAMES[TIP_WHO[k]];tipCloud.querySelector('span').innerHTML=TIP_LINE;
  tipFig.className='wyGT';tipCloud.classList.remove('on');tipCloud.style.display='block';
  if(!tipFit()){tipCfg=null;tipCloud.style.display='none';return false}/* 畫面太矮放不下：這次不探頭，保留到下次 */
  tipPending[k]=false;
  const z=parseInt(getComputedStyle(el).zIndex)||95;tipFig.style.zIndex=z+1;tipCloud.style.zIndex=z+1;
  tipFig.style.display='block';tipPlace();
  /* 12-11 陳老闆：指南卡有進場動畫、之後還會被 fitCard 移位；探頭每格跟著卡片實際位置走，確保一直站在卡片上緣（卡片收起即停） */
  {const cfg0=cfg;let last='';const follow=()=>{if(tipCfg!==cfg0)return;const r=cfg0.el.getBoundingClientRect(),k=r.left+'|'+r.top+'|'+r.width;if(k!==last){last=k;tipPlace()}requestAnimationFrame(follow)};requestAnimationFrame(follow)}
  tipTimers.push(setTimeout(()=>tipFig.classList.add('peek'),350));
  tipTimers.push(setTimeout(()=>{tipFig.classList.remove('peek');tipFig.classList.add('up')},850));
  tipTimers.push(setTimeout(()=>{tipFit();tipPlace();tipCloud.classList.add('on')},1100));/* 字型載入後對話框高度若變，重算 */
  return true}
 function tipHide(cfg){if(!tipCfg||(cfg&&tipCfg!==cfg))return;tipTimers.forEach(clearTimeout);tipTimers=[];tipCfg=null;tipCloud.classList.remove('on');tipFig.classList.remove('peek','up');tipFig.classList.add('out');
  tipTimers.push(setTimeout(()=>{tipFig.style.display='none';tipCloud.style.display='none'},450))}
 function pick(k){if(!bags[k]||!bags[k].length)bags[k]=[...WY_HOST_LINES[k]].sort(()=>Math.random()-.5);return bags[k].shift()}
 function init(){if(renderer)return;renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});if(window.__wyMFGuard)window.__wyMFGuard(renderer);else(window.__wyMFReg=window.__wyMFReg||[]).push(renderer);renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.setSize(150,165);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.setClearColor(0,0);
  scene=new THREE.Scene();scene.add(new THREE.HemisphereLight(0xfff4ee,0xd9c4b8,1.6));const d=new THREE.DirectionalLight(0xffeedd,2.2);d.position.set(2,4,3);scene.add(d);const f=new THREE.DirectionalLight(0xffe8e0,.6);f.position.set(-3,2,2);scene.add(f);
  cam=new THREE.PerspectiveCamera(24,150/165,.1,50);cam.position.set(0,1.0,7.0);cam.lookAt(0,.95,0);host.querySelector('.fig').appendChild(renderer.domElement)}
 /* 12-09 陳老闆：進知識島時這個小畫面看不到，整個收掉（顯示晶片與人物資料一起放掉），回島後要用時再建 */ (window.__wyGHFree=window.__wyGHFree||[]).push(()=>{if(!renderer)return;if(active)return;running=false;try{const R=window.__wyMFReg;if(R){const i=R.indexOf(renderer);if(i>=0)R.splice(i,1)}renderer.dispose();renderer.forceContextLoss&&renderer.forceContextLoss();renderer.domElement.remove()}catch(e){}renderer=null;scene=null;cam=null;chibi=null;curHost=-1;for(const k in chibiCache)delete chibiCache[k]});
 function loop(now){if(!running)return;requestAnimationFrame(loop);if(!chibi)return;const g=chibi.group;
  if(state==='talk'){g.rotation.y+=((0.35)-g.rotation.y)*0.05;const k=(now-lastBeat)/1000;if(k>4.5){lastBeat=now;g.userData.alt=!g.userData.alt;if(g.userData.alt)chibi.wave();else g.userData.jump=now}
   if(g.userData.jump){const jt=(now-g.userData.jump)/450;if(jt>=1){g.userData.jump=0;g.position.y=0}else g.position.y=Math.sin(jt*Math.PI)*0.35}}
  else if(state==='leave'){g.rotation.y+=(0-g.rotation.y)*0.12}
  chibi.tick(now);renderer.render(scene,cam)}
 function clear(){timers.forEach(clearTimeout);timers=[]}
 /* v514 不卡頓：第一次進館時才建立小畫面與人物會停頓約 1 秒，改成載入時先在背景建好，之後重複使用 */
 const chibiCache={};function getChibi(h){return chibiCache[h]||(chibiCache[h]=buildChibi(THREE,{...STAFF[h]}))}
 window.wyGuideWarm=()=>{try{init();for(const h of [1,2,3]){const c=getChibi(h);scene.add(c.group);renderer.setSize(150,165,false);renderer.render(scene,cam);scene.remove(c.group)}}catch(e){console.error('guide warm',e)}};
 function show(cfg){if(tipShow(cfg))return;if(!WY_HOST_LINES[cfg.key])return;/* 城堡只有探頭提醒，沒有宣傳介紹人 */init();clear();active=cfg;const el=cfg.el;let r=el.getBoundingClientRect();if(r.width<10)return;
  if(!fitCard(el,190)){active=null;return}r=el.getBoundingClientRect();/* 12-11 二線：同 fitCard（行內 !important、以實際高度重算） */
  const z=parseInt(getComputedStyle(el).zIndex)||95;host.style.zIndex=z-1;cloud.style.zIndex=z+1;
  host.style.left=(r.left+14)+'px';host.style.top=(r.top-163)+'px';cloud.style.left=Math.min(r.left+150,window.innerWidth-200)+'px';cloud.style.top=(r.top-162)+'px';
  host.className='wyGH';host.style.display='block';cloud.style.display='block';cloud.classList.remove('on');
  if(curHost!==cfg.host){if(chibi)scene.remove(chibi.group);chibi=getChibi(cfg.host);scene.add(chibi.group);curHost=cfg.host}
  chibi.group.rotation.y=0;chibi.group.position.y=0;
  let line=pick(cfg.key);const ind=(window.wyAvatarProfile&&window.wyAvatarProfile.industry)||'';
  if(!industryShown&&ind){industryShown=true;line=WY_INDUSTRY_LINES[ind]||GENERIC}
  cloud.querySelector('small').textContent=NAMES[cfg.host];cloud.querySelector('small').style.color=NAMEC[cfg.host];cloud.querySelector('span').textContent=line;
  if(!running){running=true;requestAnimationFrame(loop)}state='hide';
  const at=(ms,f)=>timers.push(setTimeout(f,ms));
  at(400,()=>host.classList.add('peek'));
  at(900,()=>{host.classList.remove('peek');host.classList.add('peek2')});
  at(1350,()=>{host.classList.remove('peek2');host.classList.add('duck')});
  at(1650,()=>{host.classList.remove('duck');host.classList.add('up');state='talk';lastBeat=performance.now()+600;chibi.wave()});
  at(2050,()=>cloud.classList.add('on'));
 }
 function hide(){if(!active)return;clear();active=null;state='leave';if(chibi)chibi.wave();cloud.classList.remove('on');host.classList.remove('peek','peek2','duck','up');host.classList.add('out');
  timers.push(setTimeout(()=>{host.style.display='none';cloud.style.display='none';running=false},650))}
 for(const cfg of list){if(!cfg.el)continue;let vis=false;
  const check=()=>{const v=cfg.el.style.display!=='none'&&cfg.el.isConnected&&getComputedStyle(cfg.el).display!=='none';if(v&&!vis){vis=true;requestAnimationFrame(()=>show(cfg))}else if(!v&&vis){vis=false;tipHide(cfg);if(active===cfg)hide();unfitCard(cfg.el)}};/* 卡片收起：還原原本置中與樣式，下次打開重新計算 */
  new MutationObserver(check).observe(cfg.el,{attributes:true,attributeFilter:['style','class']});}
 window.addEventListener('resize',()=>{tipFit();tipPlace();if(active){fitCard(active.el,190);const r=active.el.getBoundingClientRect();host.style.left=(r.left+14)+'px';host.style.top=(r.top-163)+'px';cloud.style.left=Math.min(r.left+150,window.innerWidth-200)+'px';cloud.style.top=(r.top-162)+'px'}});
 window.wyGuideHostHide=hide;
}

// v483: 角落小人物（主動提醒 LINE、離開館揮手）。從畫面左下角探頭，雲朵附「LINE 聯繫我們」按鈕。
const ROOM={1:{key:'lit',host:1},2:{key:'med',host:3},3:{key:'fam',host:2},4:{key:'biz',host:3}};
export const WY_REMIND={lit:['要打官司還是先調解？德威陽 LINE 先評估。','美國的官司，林律師具備紐約州律師資格，LINE 先聊。','跨國訴訟，林律師中英日三語都能直接談。'],med:['醫療爭議越早整理病歷越有利，LINE 先約諮詢。','健保案件，經驗豐富。LINE 先約諮詢。','外籍病患與家屬，中英日三語都能直接談。'],fam:['離婚、扶養、遺囑的安排，LINE 先約個諮詢。','跨國婚姻與海外財產，中英日三語都能直接談。'],biz:['合約審閱、公司治理、營業秘密，LINE 聊聊您的公司。','英文、日文合約，林律師可以直接審閱。','跨國合作，中英日三語都能直接談。']};
export const WY_LEAVE={lit:['法院的事，德威陽天天在跑。','台灣、美國的官司，下次一起看。'],med:['醫療糾紛，有專業的人陪著談。','中英日三語，隨時等您回來。'],fam:['家裡的事，也能好好處理。','跨國的家事，也能好好處理。'],biz:['生意的事，合約先顧好。','English、日本語的合約，也交給德威陽。']};
const wyPick=a=>Array.isArray(a)?a[Math.floor(Math.random()*a.length)]:a;
export function setupCornerHost(THREE,buildChibi,STAFF){
 const css=document.createElement('style');css.textContent=`
 .wyCH{position:fixed;left:6px;bottom:0;z-index:140;width:130px;height:150px;pointer-events:none;overflow:hidden;display:none}
 .wyCH .fig{position:absolute;left:0;top:0;width:130px;height:150px;transform:translateY(155px);transition:transform .45s cubic-bezier(.3,1.5,.5,1)}
 .wyCH canvas{width:130px!important;height:150px!important;display:block}
 .wyCH.peek .fig{transform:translateY(60px) rotate(-10deg);transition-duration:.35s}
 .wyCH.up .fig{transform:translateY(8px)}
 .wyCH.out .fig{transform:translateY(155px);transition:transform .4s ease-in}
 .wyCHCloud{position:fixed;left:128px;bottom:96px;z-index:141;max-width:min(250px,calc(100vw - 140px));padding:10px 14px 11px;background:#fff;border-radius:22px;font:800 16px/1.5 WYRound,-apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC",sans-serif;color:#3c2a20;filter:drop-shadow(0 3px 0 #0000001a) drop-shadow(0 6px 10px #0003);opacity:0;transform:scale(.3);transform-origin:0% 100%;transition:all .4s cubic-bezier(.2,1.6,.5,1);display:none}
 .wyCHCloud:after{content:"";position:absolute;width:12px;height:12px;left:-9px;bottom:6px;background:#fff;border-radius:50%;box-shadow:-11px 9px 0 -3px #fff}
 .wyCHCloud small{display:inline-block;margin:0 0 5px;padding:3px 11px;border-radius:999px;font-size:13px;line-height:1.3;font-weight:900;letter-spacing:1px;color:#fff!important;box-shadow:0 0 0 2px #fff,0 0 0 3.5px #E6C27A}/* v553 陳老闆：字放大、名字做成名牌 */
 .wyCHCloud a{display:inline-block;margin-top:6px;padding:5px 11px;border-radius:999px;background:#06C755;color:#fff;font-size:12.5px;font-weight:800;text-decoration:none}
 .wyCHCloud .x{position:absolute;right:7px;top:4px;border:0;background:none;font-size:15px;color:#9a8466;cursor:pointer}
 .wyCHCloud.on{opacity:1;transform:scale(1)}
 .wyCH.nod canvas{animation:wyCHnod .38s ease-in-out 3}
 .wyCH.tilt canvas{animation:wyCHtilt .7s ease-in-out 2;transform-origin:50% 90%}
 .wyCH.jump canvas{animation:wyCHjump .42s ease-out 3}
 @keyframes wyCHnod{0%,100%{transform:none}50%{transform:translateY(7px)}}
 @keyframes wyCHtilt{0%,100%{transform:none}30%{transform:rotate(-9deg)}70%{transform:rotate(7deg)}}
 @keyframes wyCHjump{0%,100%{transform:none}45%{transform:translateY(-16px)}}`;document.head.appendChild(css);
 const host=document.createElement('div');host.className='wyCH';host.innerHTML='<div class="fig"></div>';document.body.appendChild(host);
 const cloud=document.createElement('div');cloud.className='wyCHCloud';cloud.innerHTML='<button class="x" aria-label="關閉">×</button><small></small><span></span><br><a href="https://line.me/R/ti/p/@wylaw" target="_blank" rel="noopener">LINE 聯繫我們</a>';document.body.appendChild(cloud);
 let r=null,sc=null,cam=null,ch=null,cur=-1,timers=[],run=false;
 function init(){if(r)return;r=new THREE.WebGLRenderer({antialias:true,alpha:true});if(window.__wyMFGuard)window.__wyMFGuard(r);else(window.__wyMFReg=window.__wyMFReg||[]).push(r);r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));r.setSize(130,150);r.outputColorSpace=THREE.SRGBColorSpace;r.setClearColor(0,0);
  sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff4ee,0xd9c4b8,1.6));const d=new THREE.DirectionalLight(0xffeedd,2.2);d.position.set(2,4,3);sc.add(d);
  cam=new THREE.PerspectiveCamera(24,130/150,.1,50);cam.position.set(0,1.0,7.0);cam.lookAt(0,.95,0);host.querySelector('.fig').appendChild(r.domElement)}
 (window.__wyGHFree=window.__wyGHFree||[]).push(()=>{if(!r||run)return;try{const R=window.__wyMFReg;if(R){const i=R.indexOf(r);if(i>=0)R.splice(i,1)}r.dispose();r.forceContextLoss&&r.forceContextLoss();r.domElement.remove()}catch(e){}r=null;sc=null;cam=null;ch=null;cur=-1});
 function loop(now){if(!run)return;requestAnimationFrame(loop);if(ch){ch.group.rotation.y+=(0.3-ch.group.rotation.y)*.05;ch.tick(now);r.render(sc,cam)}}
 function clear(){timers.forEach(clearTimeout);timers=[]}
 function hide(){clear();cloud.classList.remove('on');host.classList.remove('peek','up');host.classList.add('out');timers.push(setTimeout(()=>{host.style.display='none';cloud.style.display='none';run=false},500))}
 cloud.querySelector('.x').onclick=hide;
 function say(room,text,ms){const R=ROOM[room];if(!R)return;init();clear();
  if(cur!==R.host){if(ch)sc.remove(ch.group);ch=buildChibi(THREE,{...STAFF[R.host]});sc.add(ch.group);cur=R.host}
  cloud.querySelector('small').textContent=NAMES[R.host];cloud.querySelector('small').style.color=NAMEC[R.host];cloud.querySelector('span').textContent=text;try{if(/哈姆/.test(NAMES[cur]))window.wySpeak&&window.wySpeak(NAMES[cur],text)}catch(e){}
  host.className='wyCH';host.style.display='block';cloud.style.display='block';cloud.classList.remove('on');if(!run){run=true;requestAnimationFrame(loop)}
  const at=(t,f)=>timers.push(setTimeout(f,t));at(60,()=>host.classList.add('peek'));at(450,()=>{host.classList.remove('peek');host.classList.add('up');ch.wave()});at(750,()=>cloud.classList.add('on'));if(ms)at(ms,hide);}
 function sayHost(hostIdx,text,ms){init();clear();if(cur!==hostIdx){if(ch)sc.remove(ch.group);ch=buildChibi(THREE,{...STAFF[hostIdx]});sc.add(ch.group);cur=hostIdx}
  cloud.querySelector('small').textContent=NAMES[hostIdx];cloud.querySelector('small').style.background=NAMEC[hostIdx];cloud.querySelector('span').textContent=text;try{if(/哈姆/.test(NAMES[cur]))window.wySpeak&&window.wySpeak(NAMES[cur],text)}catch(e){}
  host.className='wyCH';host.style.display='block';cloud.style.display='block';cloud.classList.remove('on');if(!run){run=true;requestAnimationFrame(loop)}
  const at=(t,f)=>timers.push(setTimeout(f,t));at(60,()=>host.classList.add('peek'));at(450,()=>{host.classList.remove('peek');host.classList.add('up');ch.wave()});at(750,()=>cloud.classList.add('on'));if(ms)at(ms,hide)}
 window.wyCornerSay=(hostIdx,text,ms)=>sayHost(hostIdx,text,ms);
 window.wyCornerRemind=room=>{const R=ROOM[room];if(R)say(room,wyPick(WY_REMIND[R.key]),0)};
 window.wyCornerLeave=room=>{const R=ROOM[room];if(!R)return;/* v545 陳老闆：離開館時，推薦還沒去過的島 */let v=[];try{v=JSON.parse(localStorage.getItem('wyVisited')||'[]')}catch(e){}const N=['德威陽城堡','訴訟法律島','醫療法律島','家庭生活島','企業商務島','法律知識島'];const nx=[1,2,3,4,5,0].find(i=>i!==room&&!v.includes(i));say(room,nx!==undefined?N[nx]+'還沒去過，去逛逛吧！':wyPick(WY_LEAVE[R.key]),3200)};
 window.wyCornerHide=hide;
 // v484：不出雲朵的短暫探頭（「德威陽怎麼幫您？」框、結尾慶祝），動作輪流：揮手、點頭、歪頭
 let pk=0,busy=0;
 function peek(room,kind,ms){const R=ROOM[room];if(!R)return;if(cloud.classList.contains('on'))return;if(kind!=='cheer'&&Date.now()<busy)return;if(kind==='cheer')busy=Date.now()+(ms||1500);init();clear();
  if(cur!==R.host){if(ch)sc.remove(ch.group);ch=buildChibi(THREE,{...STAFF[R.host]});sc.add(ch.group);cur=R.host}
  host.className='wyCH';host.style.display='block';cloud.style.display='none';if(!run){run=true;requestAnimationFrame(loop)}
  const at=(t,f)=>timers.push(setTimeout(f,t));at(40,()=>host.classList.add('peek'));
  at(380,()=>{host.classList.remove('peek');host.classList.add('up');if(kind==='cheer'){host.classList.add('jump');ch.wave()}else{const k=pk++%3;if(k===0)ch.wave();else host.classList.add(k===1?'nod':'tilt')}});
  at(ms||1500,hide)}
 window.wyCornerPeek=room=>peek(room,'point',1500);
 window.wyCornerCheer=room=>peek(room,'cheer',1900);
 const WY_OUT={1:'逛了好幾座島，打官司的事歡迎 LINE 聯繫我們。',2:'逛了好幾座島，醫療爭議歡迎 LINE 聯繫我們。',3:'逛了好幾座島，家裡的事歡迎 LINE 聯繫我們。',4:'逛了好幾座島，公司的事歡迎 LINE 聯繫我們。'};
 window.wyCornerOutdoor=room=>{if(ROOM[room])say(room,WY_OUT[room],7000)};/* v545：7 秒後自己收起，走到別的島不會還掛著這座島的話 */
 // 同一次進館玩到第三個互動、關掉之後，主動提醒一次。
 const IDS=['wyMediation','wyFee','wyFiling','wyBench','wyJusticeLink','wyJustice','wyRC','wyMedicalExperience','wyFamilyExperience','wy410BusinessPanel'];
 let count=0,shown=false,lastRoom=0,openNow=new Set();
 const tick=()=>{const room=window.wyActiveRoom||0;if(room!==lastRoom){lastRoom=room;count=0;shown=false;openNow.clear()}if(!room)return;
  for(const id of IDS){const e=document.getElementById(id);const v=!!e&&e.style.display!=='none'&&getComputedStyle(e).display!=='none';if(v&&!openNow.has(id)){openNow.add(id);count++}else if(!v&&openNow.has(id)){openNow.delete(id);if(count>=3&&!shown&&!openNow.size){shown=true;setTimeout(()=>{if((window.wyActiveRoom||0)===room)window.wyCornerRemind(room)},600)}}}};
 setInterval(tick,400);
}

// v483: 接待櫃檯說話人物頭像（各人物頭部快照，第一次開啟接待櫃檯時產生）
export function setupHeads(THREE,buildChibi,STAFF){
 const NAMES=['林律師','夢奇奇飼養者','哈姆太郎','薪水掌門人'];let cache=null;
 setTimeout(()=>{try{window.wyGetHeads()}catch(e){}},7000);

 // v491/v492：貼紙式頭像（正面、拍大一點，馬尾與包子頭完整露出）；另有揮手兩格
 const stickerCache={};
 function renderStickers(wave){const key=wave?'w':'n';if(stickerCache[key])return stickerCache[key];const out={};stickerCache[key]=out;
  try{const S=128,r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});if(window.__wyMFGuard)window.__wyMFGuard(r);else(window.__wyMFReg=window.__wyMFReg||[]).push(r);r.setPixelRatio(2);r.setSize(S,S);r.outputColorSpace=THREE.SRGBColorSpace;r.setClearColor(0,0);
   const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff4ee,0xd9c4b8,1.7));const d=new THREE.DirectionalLight(0xffeedd,2.2);d.position.set(2,4,4);sc.add(d);const cam=new THREE.PerspectiveCamera(22,1,.1,50);
   const snap=()=>{const cv=document.createElement('canvas');cv.width=cv.height=S*2;const g=cv.getContext('2d');for(let a=0;a<16;a++){g.save();g.translate(Math.cos(a/16*Math.PI*2)*6,Math.sin(a/16*Math.PI*2)*6);g.drawImage(r.domElement,0,0);g.restore()}
    g.globalCompositeOperation='source-in';g.fillStyle='#fff';g.fillRect(0,0,S*2,S*2);g.globalCompositeOperation='source-over';g.drawImage(r.domElement,0,0);return cv.toDataURL('image/png')};
   NAMES.forEach((n,i)=>{const c=buildChibi(THREE,{...STAFF[i]});sc.add(c.group);c.group.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(c.group);const h=b.max.y-b.min.y,cy=b.max.y-h*.40;
    cam.position.set(0,cy,h*(wave?3.4:3.1));cam.lookAt(0,cy,0);
    if(!wave){r.render(sc,cam);out[n]=snap()}
    else{const fr=[];let sh=null;c.group.traverse(o=>{if(!sh&&o.type==='Group'&&Math.abs(o.position.y-.57)<.01&&o.position.x>.15)sh=o});try{c.tick(100)}catch(e){}if(sh){sh.scale.setScalar(1.55)}for(const a of [.8,1.2]){if(sh)sh.rotation.z=a;c.group.updateMatrixWorld(true);r.render(sc,cam);fr.push(snap())}out[n]=fr}
    sc.remove(c.group)});
   r.dispose();r.forceContextLoss&&r.forceContextLoss()}catch(e){console.error('stickers',e)}return out}
 window.wyGetStickers=()=>renderStickers(false);
 window.wyGetWaveStickers=()=>renderStickers(true);
 window.wyGetHeads=function(){if(cache)return cache;cache={};
  try{const S=96,r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});if(window.__wyMFGuard)window.__wyMFGuard(r);else(window.__wyMFReg=window.__wyMFReg||[]).push(r);r.setPixelRatio(2);r.setSize(S,S);r.outputColorSpace=THREE.SRGBColorSpace;r.setClearColor(0,0);
   const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff4ee,0xd9c4b8,1.7));const d=new THREE.DirectionalLight(0xffeedd,2.2);d.position.set(2,4,4);sc.add(d);
   const cam=new THREE.PerspectiveCamera(22,1,.1,50);
   NAMES.forEach((n,i)=>{const c=buildChibi(THREE,{...STAFF[i]});sc.add(c.group);c.group.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(c.group);const h=b.max.y-b.min.y,cy=b.max.y-h*.47;
    cam.position.set(0,cy,h*1.95);cam.lookAt(0,cy,0);r.render(sc,cam);cache[n]=r.domElement.toDataURL('image/png');sc.remove(c.group)});
   r.dispose();r.forceContextLoss&&r.forceContextLoss();}catch(e){console.error('heads',e)}
  return cache};
 // v484：人物趣味對話視窗（醫療薪水掌門人、家庭哈姆太郎、企業薪水掌門人）標題旁加頭像
 const st=document.createElement('style');st.textContent='.wyStaffHead{display:block;width:46px;height:46px;border-radius:50%;background:#fff center/112% no-repeat;border:2.5px solid var(--c);margin:2px 0 6px;animation:wyHeadPop .35s cubic-bezier(.3,1.6,.5,1) both}@keyframes wyHeadPop{0%{transform:translateY(10px) scale(.4);opacity:0}100%{transform:none;opacity:1}}';document.head.appendChild(st);
 const C={'林律師':'#1A2B4C','夢奇奇飼養者':'#A8476F','哈姆太郎':'#2B6A8A','薪水掌門人':'#8A5A12'};
 const put=(anchor,name)=>{if(!anchor||anchor.offsetParent===null)return;const prev=anchor.previousElementSibling;if(prev&&prev.classList.contains('wyStaffHead'))return;const H=window.wyGetHeads();if(!H[name])return;const i=document.createElement('i');i.className='wyStaffHead';i.style.setProperty('--c',C[name]);i.style.backgroundImage='url('+H[name]+')';anchor.parentNode.insertBefore(i,anchor)};
 const drop=sel=>{for(const e of document.querySelectorAll(sel))e.remove()};
 setInterval(()=>{try{
  const m=document.getElementById('wyMedicalExperience');if(m){if(m.classList.contains('wyStaffCompact')&&getComputedStyle(m).display!=='none')put(document.getElementById('wyMedTitle'),'薪水掌門人');else drop('#wyMedicalExperience .wyStaffHead')}
  const f=document.getElementById('wyFamilyExperience');if(f){if(f.classList.contains('wyStaffCompact')&&getComputedStyle(f).display!=='none')put(document.getElementById('wyFamilyTitle'),'哈姆太郎');else drop('#wyFamilyExperience .wyStaffHead')}
  const b=document.querySelector('.wy420StaffTalk');if(b)put(b,'薪水掌門人');
 }catch(e){}},400);
}

// v483: 「德威陽怎麼幫您？」框第一次出現時，金色箭頭指向並微微發光（每題一次，約 2 秒）
export function setupServicePointer(){
 if(window.__wySP)return;window.__wySP=1;
 const st=document.createElement('style');st.textContent='@keyframes wySPglow{0%,100%{box-shadow:0 0 0 0 #C6A25D00}40%{box-shadow:0 0 0 4px #C6A25D88,0 0 16px #C6A25Daa}}@keyframes wySPbob{0%,100%{transform:translateX(6px)}50%{transform:translateX(-2px)}}.wySPon{animation:wySPglow .9s ease-in-out 2!important}.wySParrow{display:inline-block!important;vertical-align:middle;margin:0 0 2px 8px!important;width:0!important;height:0!important;padding:0!important;border-top:9px solid transparent;border-bottom:9px solid transparent;border-right:13px solid #C6A25D;filter:drop-shadow(0 1px 1px #0004);animation:wySPbob .45s ease-in-out 4;pointer-events:none;z-index:5;transition:opacity .3s}';document.head.appendChild(st);
 const seen=new Set();
 setInterval(()=>{for(const t of document.querySelectorAll('b,strong')){const s=t.textContent.trim();if(!s.startsWith('德威陽怎麼幫您'))continue;const box=t.parentElement;if(!box||box.offsetParent===null)continue;const key=box.textContent.trim().slice(0,80);if(seen.has(key)||box.__wySP)continue;if(!box.__wySPc){box.__wySPc=1;continue}seen.add(key);box.__wySP=1;
  const rm=window.wyActiveRoom||0;let a=null;if(rm>=1&&rm<=4&&window.wyCornerPeek){window.wyCornerPeek(rm)}else{a=document.createElement('span');a.className='wySParrow';t.appendChild(a)}box.classList.add('wySPon');
  setTimeout(()=>{if(a)a.style.opacity='0'},1900);setTimeout(()=>{if(a)a.remove();box.classList.remove('wySPon')},2300)}},450);
}

// v483: 遊戲結尾小慶祝（收狀處全部看完、正義女神走完、VIP 會客室第一次作答）：金色彩紙約 1.3 秒
export function setupCelebrate(){
 if(window.__wyCel)return;window.__wyCel=1;const done=new Set();
 function burst(el){const r=el.getBoundingClientRect();const L=document.createElement('div');L.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:400;overflow:hidden';document.body.appendChild(L);
  const C=['#C6A25D','#E8803F','#F3D9A4','#1A2B4C','#B85A22','#fff'],cx=r.left+r.width/2,cy=r.top+Math.min(30,r.height/2);
  for(let k=0;k<34;k++){const p=document.createElement('i');const w=5+Math.random()*5;p.style.cssText='position:absolute;left:'+cx+'px;top:'+cy+'px;width:'+w+'px;height:'+(w*1.6)+'px;background:'+C[k%C.length]+';border-radius:1.5px;box-shadow:0 0 0 .5px #0001';L.appendChild(p);
   const a=(Math.random()*Math.PI)+Math.PI,v=90+Math.random()*150,dx=Math.cos(a)*v*(1.3),dy=Math.sin(a)*v;
   p.animate([{transform:'translate(-50%,-50%) rotate(0)',opacity:1},{transform:'translate('+(dx*.7)+'px,'+(dy)+'px) rotate('+(Math.random()*360)+'deg)',opacity:1,offset:.45},{transform:'translate('+dx+'px,'+(dy+190)+'px) rotate('+(Math.random()*720)+'deg)',opacity:0}],{duration:1300+Math.random()*300,easing:'cubic-bezier(.2,.7,.4,1)',fill:'forwards'})}
  el.animate([{transform:'scale(1)'},{transform:'scale(1.035)'},{transform:'scale(1)'}],{duration:450,easing:'ease-out'});
  try{window.wySfx&&window.wySfx('done')}catch(e){}setTimeout(()=>L.remove(),1800);const rm=window.wyActiveRoom||0;if(rm>=1&&rm<=4&&window.wyCornerCheer)setTimeout(()=>window.wyCornerCheer(rm),250)}
 setInterval(()=>{
  for(const sel of ['.j-done','.fi-done','.md-done']){const e=document.querySelector(sel);if(e&&e.offsetParent!==null&&!done.has(sel)){done.add(sel);burst(e)}}
  if(!done.has('vip')){for(const o of document.querySelectorAll('.wy416Overline')){if(o.textContent.indexOf('VIP會客室')<0||o.offsetParent===null)continue;const s=o.parentElement&&o.parentElement.parentElement&&o.parentElement.parentElement.querySelector('.wy414Service');if(s&&s.offsetParent!==null){done.add('vip');burst(s)}}}
 },400);
}
