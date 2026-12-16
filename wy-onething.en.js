// v542 一次一件事（陳老闆 12-03 17:51～19:11 定）：同一時間只做一件事，最不容易卡、不閃退
// 正在玩時點了要跳去的事 → 信紙視窗「Leave now?」；換場景（電梯、進出建築、回城堡）2～3 秒內按鈕變淡；自動出現的東西延後
(function(){
 const GAMES=['wy2fOv','wyLF','wy3B','wy3F','wy3L','wy3P','wy3U','wyPs','wyBench','wyJustice','wyJusticeLink','wy-lit-games','wyFee','wyFiling','wyMediation','wyMedicalExperience','wyMedRecords','wyFamPlay','wyBizPlay','wyFamilyExperience','wy410BusinessPanel','wyRC'];
 const STAFF={castle:'Professor Dream',lit:'Professor Dream',med:'Captain Payday',fam:'Prince Hamlet',biz:'Attorney Pochun Lin',know:'Prince Hamlet'};
 const vis=e=>{if(!e||!e.isConnected)return false;const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden'||+s.opacity<.05||s.pointerEvents==='none')return false;const r=e.getBoundingClientRect();if(!(r.width>40&&r.height>40))return false;/* 完全在畫面外不算 */return !(r.right<=0||r.bottom<=0||r.left>=innerWidth||r.top>=innerHeight)};
 function playing(){if(window.__wyMagicOn)return{magic:1};for(const id of GAMES){const e=document.getElementById(id);if(vis(e))return{el:e,id}}return null}
 window.wyIsPlaying=()=>!!playing()||document.body.classList.contains('wyMoving')||['wyGacha','wyEggDoc','wyTalk','wyOneAsk','wyDomeFr','wyBlimpOv'].some(id=>document.getElementById(id));
 function isleNow(){try{const g=window.__wyGame;const r=g&&g.room?g.room():null;const n=typeof r==='number'?r:(g&&g.inside?g.inside():-1);return({1:'lit',2:'med',3:'fam',4:'biz',5:'know'})[n]||'castle'}catch(e){return'castle'}}
 function closeGame(p){if(!p)return;if(p.magic){try{const b=[...document.querySelectorAll('#wyMagic button')].find(x=>/回到島上|Leave|關閉|Close|Back to the island/.test(x.textContent));if(b)b.click();else if(window.wyMagicExit)window.wyMagicExit()}catch(e){}return}
  const el=p.el;const b=[...el.querySelectorAll('button,[role=button],.x,.close')].find(x=>/^(關閉|Close|Leave|Back to the islands?|Back to the castle|回到島上|回到城堡|回島上|×|✕|X)$/.test((x.textContent||'').trim())||x.classList.contains('x')||x.classList.contains('close'));
  if(b){b.click();setTimeout(()=>{if(vis(el)){try{el.style.display='none'}catch(e){}}},300)}else{try{el.style.display='none'}catch(e){}}}
 let open=false;
 function ask(label,go){if(open)return;open=true;const p=playing();const k=isleNow();
  const sh=document.createElement('div');sh.id='wyOneAsk';sh.style.cssText='position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(14,20,40,.45);font-family:WYRound,"Noto Sans TC",sans-serif';
  const c=document.createElement('div');c.style.cssText='width:min(86vw,360px);padding:18px 18px 16px;text-align:center';
  c.innerHTML='<h3 class="wyl-title" style="margin:2px 0 10px;font:900 22px WYRound">Leave now?</h3><p style="margin:0 0 14px;font:800 16.5px/1.6 WYRound;color:#4A3420">'+STAFF[k]+': If you leave now, this game starts over. Go to '+label+'?</p><div style="display:flex;gap:10px;justify-content:center"><button type="button" data-a="stay" style="flex:1;max-width:140px;padding:11px 0;border-radius:999px;font:900 17px WYRound;border:0">Keep playing</button><button type="button" data-a="go" style="flex:1;max-width:140px;padding:11px 0;border-radius:999px;font:900 17px WYRound;border:0">Leave</button></div>';
  sh.appendChild(c);document.body.appendChild(sh);try{window.wyLetterDress&&window.wyLetterDress(c,k)}catch(e){}
  sh.addEventListener('click',e=>{const b=e.target.closest('button');if(!b&&e.target!==sh)return;const a=b?b.dataset.a:'stay';sh.remove();open=false;try{window.wySfx&&window.wySfx('tap')}catch(err){}
   if(a==='go'){closeGame(p);setTimeout(()=>{try{go&&go()}catch(err){console.error(err)}},350)}})}
 /* 換場景時：等它跑完 */
 let mvT=0;function moving(ms){document.body.classList.add('wyMoving');clearTimeout(mvT);mvT=setTimeout(()=>document.body.classList.remove('wyMoving'),ms||2600)}
 window.wyMoving=moving;
 /* 12-10 陳老闆定案（100 分）：畫面分層——只要有視窗、遊戲、對話框蓋在畫面上，搖桿、電梯、右側浮動按鈕自動藏起來，關掉才回來（按鈕不再互相蓋住） */
 const HUD='#joy,#wyJoyBase,#wyJoyKnob,#wyFloorButton,#wyLiftPrompt,#wyLiftFab,#wyMenuBtn,#wyLanternBtn,.guRB';
 const isHud=e=>{try{return e.matches(HUD)||!!e.closest(HUD)||(e.id&&/^(gu|wyJoy|joy)/.test(e.id))||e.tagName==='CANVAS'}catch(x){return false}};
 const tagOf=e=>e?(e.id?'#'+e.id:(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/).join('.'):e.tagName)):'';
 const by=(e,x)=>{window.__wyModalBy=x||tagOf(e);return true};
 function modalOn(){const p=playing();if(p){return by(p.el,p.magic?'magic':'')}/* 12-11：#dialog 與其他元素同一標準（顯示且可見才算） */const d=document.getElementById('dialog');if(vis(d))return by(d);/* 12-11：教學（看 .dim）、Photo視窗開著也算蓋板 */const tu=document.getElementById('wyTut');if(tu&&vis(tu.querySelector('.dim')))return by(tu,'#wyTut .dim');const ph=document.getElementById('guPhoto');if(vis(ph))return by(ph);const W=innerWidth,H=innerHeight;for(const e of document.body.children){if(e.tagName==='SCRIPT'||e.tagName==='STYLE'||e.tagName==='CANVAS'||isHud(e))continue;const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden'||+s.opacity<.05||s.position!=='fixed'&&s.position!=='absolute')continue;if(s.pointerEvents==='none')continue;const r=e.getBoundingClientRect();if(!(r.width>=W*.6&&r.height>=H*.35))continue;if(r.right<=0||r.bottom<=0||r.left>=W||r.top>=H)continue;const bg=s.backgroundColor||'';const m=bg.match(/rgba?\(([^)]+)\)/);const al=m?(m[1].split(',').length>3?+m[1].split(',')[3]:1):0;/* 只算有底色或底圖的蓋板（容器、透明外框不算，例如城堡的 #officeUI） */if(al>.05||(s.backgroundImage&&s.backgroundImage!=='none')){return by(e)}if(e.querySelector('iframe')&&e.getBoundingClientRect().width>=W*.6){return by(e)}}window.__wyModalBy='';return false}
 setInterval(()=>{try{document.body.classList.toggle('wyModal',modalOn())}catch(e){}},250);
 /* 12-10 陳老闆定案（100 分）：一次只出一件事——開蛋、說話對話框還在時，進館導覽卡、角落人物泡泡先等著，結束才出現 */
 setInterval(()=>{try{const on=!!window.__wyEggOpening||['wyTalk','wyEggDoc','wyGacha'].some(id=>{const e=document.getElementById(id);return e&&getComputedStyle(e).display!=='none'});document.body.classList.toggle('wyEggOn',on)}catch(e){}},150);
 const st=document.createElement('style');st.textContent='body.wyEggOn .wy175Guide,body.wyEggOn #wyMedicalGuide,body.wyEggOn #wyFamilyGuide,body.wyEggOn #wyMainGuide,body.wyEggOn .wyGH,body.wyEggOn .wyGHCloud{visibility:hidden!important;pointer-events:none!important}body.wyModal #joy,body.wyModal #wyJoyBase,body.wyModal #wyJoyKnob,body.wyModal #wyFloorButton,body.wyModal #wyLiftPrompt,body.wyModal #wyLiftFab,body.wyModal #wyMenuBtn,body.wyModal #wyLanternBtn,body.wyModal .guRB{opacity:0!important;pointer-events:none!important;transition:opacity .15s}body.wyMoving .guRB,body.wyMoving .guBadge .guEm{opacity:.45!important;transition:opacity .2s}#wyOneToast{position:fixed;left:50%;top:120px;transform:translateX(-50%);z-index:2147483001;padding:8px 16px;border-radius:999px;background:#1A2B4Ce6;color:#FFE7B0;border:2px solid #E6C27A;font:800 15px WYRound,"Noto Sans TC",sans-serif;pointer-events:none}';document.head.appendChild(st);
 function toast(t){let d=document.getElementById('wyOneToast');if(!d){d=document.createElement('div');d.id='wyOneToast';document.body.appendChild(d)}d.textContent=t;d.style.opacity=1;clearTimeout(d._t);d._t=setTimeout(()=>d.remove(),1600)}
 /* 對外：要跳去做某件事前先問 */
 window.wyOneBusy=function(label,go){if(document.body.classList.contains('wyMoving')){toast('Open it once you arrive');return true}if(!playing())return false;ask(typeof label==='string'&&label.length<10?label:'there',go);return true};
 /* 選單、Logo、律師函、島民證、My Collection：在玩的時候點了先問 */
 const LBL={guide:'the Guide',letter:'your Attorney Letter',idcard:'your Lawlander ID',collection:'My Collection',lightshow:'the Light Show',sky:'',view:'',sound:'',help:''};
 document.addEventListener('click',e=>{if(e.__wyOk)return;const t=e.target.closest&&e.target.closest('.guTile,.guMi');if(!t)return;const k=t.dataset.t||t.dataset.m;if(!LBL[k])return;
  if(document.body.classList.contains('wyMoving')){e.stopImmediatePropagation();e.preventDefault();toast('Open it once you arrive');return}
  if(!playing())return;e.stopImmediatePropagation();e.preventDefault();ask(LBL[k],()=>{const ev=new MouseEvent('click',{bubbles:true});ev.__wyOk=1;t.dispatchEvent(ev)})},true);
 /* 包裝：Gacha、玻璃罩小島、相機 */
 const wrap=(name,label)=>{const f=window[name];if(typeof f!=='function'||f.__wyOne)return false;const g=function(...a){if(window.wyOneBusy(label,()=>f.apply(this,a)))return;return f.apply(this,a)};g.__wyOne=1;window[name]=g;return true};
 let tries=0;const iv=setInterval(()=>{tries++;wrap('wyGachaOpen','Gacha');wrap('wyOpenDome','My Collection');wrap('wyOpenPhoto','Photo');
  const G=window.__wyGame;if(G&&!G.__wyOne){G.__wyOne=1;for(const k of['enter','leave','setFloor']){const f=G[k];if(typeof f==='function')G[k]=function(...a){moving(2600);return f.apply(this,a)}}}
  if(tries>120)clearInterval(iv)},1000);
})();
