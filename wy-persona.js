import {jbCss,JB_HEAD,JB_SPARK} from './wy-jbox.js?v=662';
// v528 法律人格鑑定（陳老闆 11-26／11-27 定稿）：城堡 3F 書櫃；三本神祕書＋卷軸開場；60 題隨機抽 8 題；21 種人格；鑑定書兩行；做完自動更新島民證並跳一次分享提示
import {PQ} from './wy-persona-q.js?v=528';
const MAIN=['證據收藏家','冷靜談判王','合約顯微鏡','風險預言家','正義行動派','策略布局師'];
// 21 種：0-5 主人格；其餘依兩兩組合（證據＋談判、證據＋合約……正義＋策略）
const P21=[
['證據收藏家','善於保留紀錄、釐清事實。','紀錄留了一大堆，要用時不知道哪份算數？替您挑出關鍵，整理成站得住的證據。'],
['冷靜談判王','善於傾聽與協商，尋找共識。','太好說話，一讓再讓？先替您畫好底線，談判桌上替您開口。'],
['合約顯微鏡','重視文字細節與權利義務。','看出條款怪怪的，卻不知道怎麼改？林律師以中英日三語，替您逐條修改、陪您談。'],
['風險預言家','會先想到後果，預防損失。','想到的風險很多，卻不知道先防哪一個？替您排出輕重，把預防寫進制度與合約。'],
['正義行動派','遇到不公平，願意挺身而出。','想討回公道，卻不知道從哪裡開始？替您選對程序，從發函到開庭陪您走完。'],
['策略布局師','擅長安排步驟與長遠計畫。','計畫想得很遠，寫成文件卻總少一塊？林律師以前上市公司法務長的經驗，替您寫成規章與契約。'],
['籌碼鑑定師','先把證據備齊，再從容上談判桌。','手上有證據，卻不確定夠不夠力？替您評估證據份量，帶著籌碼上談判桌。'],
['細節鑑識官','文字和紀錄，一個細節都不放過。','差一個字，對方就是不認帳？替您比對合約與紀錄，寫成有力的書狀。'],
['紀錄守望者','平時留好紀錄，提早築起防線。','存了很多，卻怕關鍵時刻不被採信？替您判斷保存方式，必要時聲請證據保全。'],
['真相追蹤者','拿著證據，一路追到真相。','想追究到底，卻不知道怎麼提告？替您撰寫告訴狀、陪您出庭。'],
['案情拼圖師','把零散線索拼成完整布局。','線索一大堆，不知道先走哪一步？替您排出順序，規劃每一步怎麼走。'],
['共識起草人','談出共識，再一字一句寫下來。','口頭談好了，又怕對方事後反悔？替您把共識寫成雙方都簽得下去的協議。'],
['穩健調停者','先看風險，再找雙方都能接受的出口。','想和平解決，又怕讓太多吃虧？替您算清每個選項的代價，陪您出席調解。'],
['溫和捍衛者','堅持立場，也願意好好說。','不想撕破臉，又不想委屈自己？替您溫和而堅定地守住該有的權益。'],
['談判策士','懂得布局，也懂得在桌上進退。','對方是外國公司，談判節奏抓不準？林律師以中英日三語，替您上談判桌。'],
['條款守門人','每個漏洞都補好，才肯簽名。','合約厚厚一本，怕漏看哪一條？替您逐條把關違約、責任與保密條款。'],
['公平守約人','說好的事做到，也要求對方做到。','對方說好的事，遲遲不做到？以律師名義替您發函求償，必要時代為起訴。'],
['藍圖建築師','把長遠計畫寫進每一條約定。','合作要走很久，怕將來說不清楚？替您擬好股東協議與合作契約。'],
['防線守護者','先看見危險，再挺身擋在前面。','覺得事情不對勁，卻說不出哪裡怪？第一時間替您評估風險，擬好應變對策。'],
['未來棋手','想得比別人遠，每一步都算好。','生意要跨出台灣，規則卻完全不同？林律師具台灣與美國律師資格，替您布好跨境的每一步。'],
['正義謀略家','熱血之外，更懂得步步為營。','一心想贏，又怕衝太快反而吃虧？替您把堅持化為一步步可執行的策略。']];
const PAIR={};{let k=6;for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)PAIR[a+','+b]=k++}
export function judge(sc){const r=[0,1,2,3,4,5].sort((a,b)=>sc[b]-sc[a]||Math.random()-.5);const a=r[0],b=r[1];if(sc[a]-sc[b]>=2)return a;return PAIR[Math.min(a,b)+','+Math.max(a,b)]}
// v534 朋友互測（陳老闆 12-01 定）：分享碼、朋友直接鑑定、兩人組合一句、分享夾
const SITE='https://yeswedo.weiandyang.com/';
const COMBO={'0,0':'兩個人的紀錄加起來，連一張收據都不會少。','0,1':'一個備好籌碼，一個負責開口。','0,2':'一個留紀錄，一個看條款，白紙黑字最安心。','0,3':'一個看見危險，一個留下證據，出事前就準備好了。','0,4':'一個衝第一，一個帶著證據跟上。','0,5':'一個收集材料，一個排好步驟，每一步都有憑據。','1,1':'兩個都好說話，記得先講好底線。','1,2':'一個談出共識，一個寫成條款。','1,3':'一個想好退路，一個談出出口。','1,4':'一個衝鋒，一個收場，軟硬兼施。','1,5':'一個布局，一個上桌，進退都有分寸。','2,2':'合約交給你們，連標點符號都會被檢查兩次。','2,3':'一個預見問題，一個把它寫進條款。','2,4':'一個講公道，一個講條文，對方很難反駁。','2,5':'一個畫藍圖，一個把藍圖寫成約定。','3,3':'想到的風險加倍，記得也要排出先後。','3,4':'一個想挺身而出，一個先看清楚代價。','3,5':'一個看見危險，一個算好下一步，很難被打亂。','4,4':'遇到不公平一起出頭，記得先把證據備好。','4,5':'熱血加上計畫，衝得快也走得穩。','5,5':'兩位都想得很遠，記得把計畫寫下來。'};
export const combo=(a,b)=>COMBO[Math.min(a,b)+','+Math.max(a,b)]||'';
const mainOf=sc=>{let m=0;for(let i=1;i<6;i++)if(sc[i]>sc[m])m=i;return m};
const escH=t=>String(t||'').replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const myName=()=>{try{return (JSON.parse(localStorage.getItem('weiyangVisitorProfile')||'{}').name||'').slice(0,12)}catch(e){return ''}};
let friend=null,visited=false;
const track=(e,p)=>{try{window.wyTrack&&window.wyTrack(e,p)}catch(err){}};
// 分享：有小雲端就帶分享碼（朋友測完會出現在分享夾）；臉書、LINE 會抓 p/<人格>.html 的預覽圖
async function shareMine(btn){
 let st=null;try{st=JSON.parse(localStorage.getItem('wyPersona')||'null')}catch(e){}if(!st)return;
 const k=st.k|0,main=st.main??(k<6?k:0);let url=SITE+k+'.html';
 try{if(window.wyCloud&&window.wyCloud.on){btn&&(btn.textContent='準備中…');const code=await window.wyCloud.shareCode(myName()||'島民',main,st.name);url+='?c='+code}}catch(e){}
 const text='我是「'+st.name+'」，你是哪一種法律人格？8 個生活情境，來測測我們合不合';
 track('persona_share',{persona:st.name});try{(window.wyShareFolder||(()=>{}))('persona',{})}catch(e){}
 if(btn)btn.textContent='分享給朋友測';
 try{if(navigator.share){await navigator.share({title:'德威陽，有法度｜法律人格鑑定',text,url});return}}catch(e){if(e&&e.name==='AbortError')return}
 location.href='https://line.me/R/share?text='+encodeURIComponent(text+'\n'+url);
}
async function sendVisit(nm){if(visited||!friend||!window.wyCloud)return;visited=true;let st=null;try{st=JSON.parse(localStorage.getItem('wyPersona')||'null')}catch(e){}if(!st)return;window.wyCloud.visit(friend.code,(nm||'').trim().slice(0,12)||'一位朋友',st.main??0,st.name);track('persona_friend_done',{persona:st.name})}
// 朋友從分享連結進來：直接開始鑑定（不用先建角色、不用走到 3F）
export async function openFriend(code){
 try{friend=window.wyCloud&&window.wyCloud.on?{code,...await window.wyCloud.shareInfo(code)}:null}catch(e){friend=null}
 track('persona_friend_open',{});
 const who=friend?escH(friend.name):'朋友';
 shell(PSX.replace('data-a="qx"','data-a="x"')+`<h2>${who}邀請您做法律人格鑑定</h2>${friend?`<div class="cert" style="margin:10px 0"><small>${who}的法律人格</small><h3>${escH(friend.pname)}</h3></div>`:''}<p>回答 8 個生活情境，看看您是哪一種，<br>跟${who}合不合。</p><div class="row"><button class="bt a" data-a="start">開始鑑定</button></div><p class="fine">趣味分類，非正式心理測驗或法律意見。</p>`,1);
}
const CSS=`#wyPs{position:fixed;inset:0;z-index:99970;background:rgba(14,20,40,.72);display:flex;align-items:center;justify-content:center;padding:14px}
#wyPs .pc{width:min(380px,94vw);max-height:90vh;overflow:auto;background:linear-gradient(#FFF9EC,#F6EBD3);border:3px solid #C9A66B;border-radius:22px;box-shadow:0 14px 44px rgba(0,0,0,.45);padding:18px 16px 16px;color:#3A2E22;text-align:center}
#wyPs h2{margin:2px 0 6px;color:#1A2750;font-size:20px;letter-spacing:1px}#wyPs p{margin:6px 0;font-size:14.5px;line-height:1.75}
#wyPs .bk{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:16px 2px 22px}/* v553 陳老闆：神祕書改成陳老闆給的參考圖樣式（皮革精裝古書、書口頁面、燙金雙框、金幣 Logo、銘牌、紅緞帶）；全部 CSS 畫，不加圖片、不加記憶體；外框照全站信紙 */
#wyPs .bk button{--c:#7A4A22;--d:#45250E;border:0;padding:0;height:152px;border-radius:9px 7px 7px 9px;cursor:pointer;position:relative;overflow:visible;font-family:inherit;
 background:radial-gradient(90% 60% at 65% 30%,rgba(255,255,255,.16),transparent 60%),radial-gradient(circle at 30% 70%,rgba(0,0,0,.12),transparent 50%),linear-gradient(90deg,var(--d) 0,var(--c) 5%,var(--d) 14%,rgba(0,0,0,.35) 15.5%,var(--c) 17%,var(--c) 100%);
 box-shadow:inset 0 0 0 1px rgba(0,0,0,.35),inset -2px 0 0 rgba(255,255,255,.08),2px 3px 0 -1px #F4E6C6,3px 5px 0 -1px #E3CFA2,4px 7px 0 -1px var(--d),0 10px 14px rgba(0,0,0,.28)}
#wyPs .bk button:before{content:'';position:absolute;left:calc(17% + 6px);right:6px;top:6px;bottom:6px;border:1.5px solid #D9B45E;border-radius:2px;box-shadow:inset 0 0 0 3px var(--c),inset 0 0 0 4px #C9A24E;pointer-events:none}
#wyPs .bk button:after{content:'';position:absolute;left:0;top:10px;bottom:10px;width:15%;border-radius:6px 0 0 6px;background:repeating-linear-gradient(180deg,transparent 0 20px,#7A5A1E 20px 21px,#F2D488 21px 23px,#B88A35 23px 25px,transparent 25px 30px);pointer-events:none}
#wyPs .bk button:active{transform:translateY(3px)}
#wyPs .bk .co{position:absolute;width:12px;height:12px;border-top:1.5px solid #E9C56E;border-left:1.5px solid #E9C56E;border-radius:6px 0 0 0;pointer-events:none}
#wyPs .bk .co:after{content:'';position:absolute;left:3px;top:3px;width:3px;height:3px;border-radius:50%;background:#E9C56E}
#wyPs .bk .co.k1{left:calc(17% + 13px);top:13px}#wyPs .bk .co.k2{right:13px;top:13px;transform:scaleX(-1)}#wyPs .bk .co.k3{left:calc(17% + 13px);bottom:13px;transform:scaleY(-1)}#wyPs .bk .co.k4{right:13px;bottom:13px;transform:scale(-1)}
#wyPs .bk i{position:absolute;left:58%;top:24px;width:40px;height:40px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFF4C8,#E8C060 50%,#B8862E);box-shadow:0 0 0 1.5px #7A5A1E,0 0 0 3px #E9C56E,0 3px 4px rgba(0,0,0,.35)}
#wyPs .bk i:after{content:'';position:absolute;inset:5px;background:#5A3A10;-webkit-mask:url(wy-logo-mask.png) center/contain no-repeat;mask:url(wy-logo-mask.png) center/contain no-repeat}
#wyPs .bk b{position:absolute;left:58%;bottom:28px;transform:translateX(-50%);padding:4px 7px;border-radius:9px;background:linear-gradient(#FFF4CC,#EBCB7A 55%,#C99A45);color:var(--d);font-size:11.5px;font-weight:900;letter-spacing:0;white-space:nowrap;box-shadow:inset 0 0 0 1.5px #8A6424,inset 0 0 0 3px rgba(255,244,204,.7),0 2px 3px rgba(0,0,0,.35)}
#wyPs .bk u{position:absolute;right:18%;bottom:-16px;width:10px;height:26px;background:linear-gradient(90deg,#8E1B15,#D63A2E,#8E1B15);clip-path:polygon(0 0,100% 0,100% 100%,50% 80%,0 100%)}
#wyPs .scr{margin:14px auto;width:86%;padding:18px 14px;background:linear-gradient(#FBF3DF,#F1E2BF);border-radius:6px;box-shadow:0 0 0 3px #C9A66B,0 8px 16px rgba(0,0,0,.2);position:relative;animation:wyPsOpen .9s cubic-bezier(.2,.8,.2,1) both;transform-origin:50% 0}
#wyPs .scr:before,#wyPs .scr:after{content:'';position:absolute;left:-12px;right:-12px;height:14px;border-radius:8px;background:linear-gradient(#8A5A1C,#D9AE55,#8A5A1C)}#wyPs .scr:before{top:-10px}#wyPs .scr:after{bottom:-10px}
@keyframes wyPsOpen{from{transform:scaleY(.05);opacity:0}to{transform:none;opacity:1}}
#wyPs .q{font-size:16px;font-weight:800;color:#1A2750;margin:10px 0 12px;line-height:1.6;text-align:left}
#wyPs .op{display:block;width:100%;margin:8px 0;padding:12px 14px;border:0;border-radius:16px;background:linear-gradient(#FFFFFF,#F3E6CB);box-shadow:0 4px 0 #D9C29A,inset 0 0 0 2px #E7D3A8;color:#3A2E22;font-size:15px;font-weight:700;text-align:left;cursor:pointer}
#wyPs .op:active{transform:translateY(3px);box-shadow:0 1px 0 #D9C29A,inset 0 0 0 2px #E7D3A8}
#wyPs .bar{height:8px;border-radius:9px;background:#E6DCC8;overflow:hidden;margin:6px 0 2px}#wyPs .bar u{display:block;height:100%;background:linear-gradient(90deg,#C9A66B,#F2D488)}
#wyPs .cert{margin:12px 0;padding:18px 14px;border-radius:14px;background:#1A2750;color:#F5E7CA;box-shadow:0 0 0 3px #C9A66B inset,0 6px 16px rgba(0,0,0,.25)}
#wyPs .cert small{color:#D9BE7C;letter-spacing:2px}#wyPs .cert h3{margin:6px 0;font-size:28px;color:#F2D488;letter-spacing:2px}#wyPs .cert .wy{margin-top:12px;padding-top:12px;border-top:1px solid rgba(217,190,124,.45);text-align:left;font-size:14px;line-height:1.75}#wyPs .cert .wy b{color:#F2D488}
#wyPs .row{display:flex;gap:8px;justify-content:center;margin-top:10px}#wyPs .bt{border:0;border-radius:999px;padding:11px 18px;font-weight:900;font-size:15px;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.2)}#wyPs .a{background:linear-gradient(#F6D98A,#D9A84E);color:#3A2408}#wyPs .b{background:#2A3A66;color:#FFE7B0}
#wyPs .fine{font-size:11.5px;color:#8A7A62}#wyPs .psStamp{position:absolute;right:8px;top:8px;width:66px;height:66px;opacity:0;transform:scale(2.2) rotate(-18deg);animation:wyPsStamp .8s cubic-bezier(.5,1.6,.5,1) .15s forwards;pointer-events:none}@keyframes wyPsStamp{60%{opacity:1;transform:scale(.92) rotate(-12deg)}100%{opacity:.92;transform:scale(1) rotate(-12deg)}}`+jbCss('#wyPs .pc.jbA')+`#wyPs .jbA .cert{background:#FFF8E8!important;color:#3A2E22!important;box-shadow:0 0 0 2px #D4A657 inset,0 6px 16px rgba(0,0,0,.25)!important}#wyPs .jbA .cert small{color:#8A7A60!important}#wyPs .jbA .cert h3{color:#8E1B15!important}#wyPs .jbA .cert h3:after{display:none}#wyPs .jbA .cert p{color:#3A2E22!important}#wyPs .jbA .cert .wy{border-top-color:#E2C27F}#wyPs .jbA .cert .wy b{color:#9A6A22}#wyPs .jbA .bt.a{background:linear-gradient(#F2D488,#C9963C);color:#1A2750;box-shadow:0 0 0 2px #FFF1C4 inset,0 4px 0 rgba(0,0,0,.3)}#wyPs .jbA .bt.b{background:transparent;color:#F7DFA0;box-shadow:0 0 0 2px #D4A657 inset}#wyPs .jbA .fine{color:#C9B27A!important}#wyPs .jbA input{background:#FFF8E8!important}`;
let ov=null,qs=[],ix=0,sc=[];
const tap=()=>{try{window.wySfx&&window.wySfx('tap')}catch(e){}};
function shell(html,A){if(!ov){if(!document.getElementById('wyPsCss')){const st=document.createElement('style');st.id='wyPsCss';st.textContent=CSS;document.head.appendChild(st)}ov=document.createElement('div');ov.id='wyPs';ov.addEventListener('click',onClick);document.body.appendChild(ov)}ov.innerHTML=A?'<div class="pc jbA">'+JB_HEAD+html+JB_SPARK+'</div>':'<div class="pc">'+html+'</div>'}
function close(){if(ov){ov.remove();ov=null}if(WARM){try{WARM.f.src='about:blank';WARM.o.remove()}catch(e){}WARM=null}/* 12-18 沒做完就關掉：背景預載的鑑定書一起收掉，不佔記憶體 */}
function books(){shell(PSX.replace('data-a="qx"','data-a="x"')+`<h2>神祕書本出現了</h2><p>書櫃深處多了三本沒有書名的書。<br>挑一本打開吧。</p><div class="bk wyl-keep">${[['金色神祕書','#8A5A2B','#4A2A12'],['深藍神祕書','#263E66','#121F3A'],['酒紅神祕書','#7E2432','#45101A']].map(([t,c,d])=>`<button data-a="book" aria-label="${t}" style="--c:${c};--d:${d}"><span class="co k1"></span><span class="co k2"></span><span class="co k3"></span><span class="co k4"></span><i></i><b>${t}</b><u></u></button>`).join('')}</div><div class="row"><button class="bt b" data-a="x">無法度</button></div>`)}
function scroll(){shell(`<button type="button" data-a="x" aria-label="關閉" style="position:absolute;right:8px;top:8px;z-index:5;width:44px;height:44px;border-radius:50%;border:3px solid #fff;background:linear-gradient(#F6DC9A,#C9963C);color:#4A3420;font:900 22px/1 WYRound,sans-serif;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 8px #0006;padding:0">×</button><h2>書櫃的暗格打開了</h2><div class="scr"><p style="font-weight:900;color:#7A4A10;letter-spacing:2px">德威陽的神祕卷軸</p><p>您是哪一種法律人格？<br>回答 8 個生活情境，<br>卷軸會為您核發鑑定書。</p></div><div class="row">${psLoad()?`<button class="bt a" data-a="cont">從第 ${psLoad().ix+1} 題繼續</button><button class="bt b" data-a="start">重新開始</button>`:`<button class="bt a" data-a="start">展開卷軸</button>`}</div><p class="fine">趣味分類，沒有標準答案，也不是正式的心理測驗或法律意見。</p>`)}
/* 12-10 陳老闆（100 分）：答題中也能離開；離開前先問，並記住答到第幾題，下次可以接著答 */
const PSK='wyPsProg';let qidx=[];const psSave=()=>{try{localStorage.setItem(PSK,JSON.stringify({q:qidx,ix,sc}))}catch(e){}};const psLoad=()=>{try{const o=JSON.parse(localStorage.getItem(PSK)||'null');if(o&&Array.isArray(o.q)&&o.q.length===8&&o.ix>0&&o.ix<8&&o.q.every(i=>PQ[i]))return o}catch(e){}return null};const psClear=()=>{try{localStorage.removeItem(PSK)}catch(e){}};
const PSX='<button type="button" data-a="qx" aria-label="關閉" style="position:absolute;right:8px;top:8px;z-index:5;width:44px;height:44px;border-radius:50%;border:3px solid #fff;background:linear-gradient(#F6DC9A,#C9963C);color:#4A3420;font:900 22px/1 WYRound,sans-serif;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 8px #0006;padding:0">×</button>';
function start(){const idx=[...PQ.keys()].sort(()=>Math.random()-.5).slice(0,8);qidx=idx;qs=idx.map(i=>PQ[i]);ix=0;sc=Array(6).fill(0);psClear();ask()}
function cont(){const o=psLoad();if(!o)return start();qidx=o.q;qs=o.q.map(i=>PQ[i]);ix=o.ix;sc=o.sc;ask()}
function ask(){if(!fromCard)warmCert();const [q,op]=qs[ix];shell(PSX+`<p class="fine">第 ${ix+1} ／ 8 題</p><div class="bar"><u style="width:${ix/8*100}%"></u></div><div class="q">${q}</div>${op.map((t,i)=>`<button class="op" data-a="ans" data-i="${i}">${'ABC'[i]}．${t}</button>`).join('')}`)}

/* v535 口頭禪（陳老闆 12-01 18:52 定）與鑑定書中間圖（各人格對應的島） */
export const QUOTE={"證據收藏家": "吵架可以，先讓我開相簿。", "冷靜談判王": "你先吃飽，我們再來吵。", "合約顯微鏡": "這個『得』字是誰加的？", "風險預言家": "你說『應該沒事』，我就開始擔心了。", "正義行動派": "誰在電影院講電話？我已經轉頭了。", "策略布局師": "這一步，十年前就想好了。", "籌碼鑑定師": "先別回他，已讀三小時再說。", "細節鑑識官": "你剛剛那句，標點不對。", "紀錄守望者": "2019 年 3 月 5 日，你說過。", "真相追蹤者": "那天晚上，你的不在場證明呢？", "案情拼圖師": "你說沒偷吃，那嘴角是什麼？", "共識起草人": "這句很好，我打字一下。", "穩健調停者": "吵完了嗎？雞排要涼了。", "溫和捍衛者": "我人很好，除非你動我的布丁。", "談判策士": "算便宜一點嘛，我常來。（第一次來）", "條款守門人": "簽名前，我先讀到附件七。", "公平守約人": "說好的事，我會截圖提醒。", "藍圖建築師": "我的人生有甘特圖。", "防線守護者": "別人踩你底線，我先踩他的腳。", "未來棋手": "玩大富翁，第一圈我就知道你會破產。", "正義謀略家": "我不罵人，我寄存證信函。"};
const CERT_ART={"正義行動派": "wy-cert-art_lit2.png", "真相追蹤者": "wy-cert-art_lit2.png", "正義謀略家": "wy-cert-art_lit2.png", "溫和捍衛者": "wy-cert-art_lit2.png", "風險預言家": "wy-cert-art_med.png", "防線守護者": "wy-cert-art_med.png", "紀錄守望者": "wy-cert-art_med.png", "細節鑑識官": "wy-cert-castle_engr.png", "冷靜談判王": "wy-cert-art_fam2.png", "穩健調停者": "wy-cert-art_fam2.png", "公平守約人": "wy-cert-art_fam2.png", "共識起草人": "wy-cert-art_fam2.png", "策略布局師": "wy-cert-art_biz.png", "藍圖建築師": "wy-cert-art_biz.png", "未來棋手": "wy-cert-art_biz.png", "談判策士": "wy-cert-art_biz.png", "合約顯微鏡": "wy-cert-castle_engr.png", "條款守門人": "wy-cert-art_castle_nomag.png", "籌碼鑑定師": "wy-cert-art_castle_nomag.png", "證據收藏家": "wy-cert-art_know.png", "案情拼圖師": "wy-cert-art_know.png"};
/* 12-18 陳老闆（做完鑑定後黑畫面等 3 秒才出現蓋章鑑定書）：題目一開始就在背景把鑑定書場景載好（看不到、不能點）；
   做完把結果送進去，組好才把畫面切過去並開始播，中間題目畫面不先關，不會再看到黑畫面等待 */
let WARM=null;
function warmCert(){if(WARM)return;try{const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:100000;background:#1A2750;display:flex;align-items:center;justify-content:center;visibility:hidden;pointer-events:none';
 const f=document.createElement('iframe');f.allow='autoplay';f.style.cssText='border:0;width:min(100vw,56.25vh);height:min(177.8vw,100vh);background:#1A2750';
 f.src='wy-cert.html?v=920&play=1&wait=1';o.appendChild(f);document.body.appendChild(o);WARM={o,f,warm:false};const W=WARM;addEventListener('message',e=>{if(e.source===f.contentWindow&&e.data&&e.data.wyCert==='warm')W.warm=true})}catch(e){WARM=null}}
function certAnimWarm(p){const W=WARM;WARM=null;return new Promise(res=>{const {o,f}=W;let shown=false;
 const bt=document.createElement('button');bt.textContent='收下鑑定書';bt.style.cssText='position:absolute;left:50%;bottom:max(22px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:13px 30px;border-radius:26px;border:2px solid #E2C27F;background:linear-gradient(#F2D488,#C9963C);color:#1A2750;font:800 17px WYRound,sans-serif;opacity:0;transition:opacity .4s;pointer-events:none';o.appendChild(bt);
 const show=()=>{if(shown)return;shown=true;o.style.visibility='';o.style.pointerEvents='';try{f.contentWindow.postMessage({wyCertPlay:1},'*')}catch(e){}};
 const done=()=>{bt.style.opacity='1';bt.style.pointerEvents='auto'};
 const onm=e=>{if(e.source!==f.contentWindow||!e.data)return;if(e.data.wyCert==='ready')show();else if(e.data.wyCert==='done')done()};addEventListener('message',onm);
 const send=()=>{try{f.contentWindow.postMessage({wyCertGo:{n:p[0],d:p[1],q:QUOTE[p[0]]||'',art:CERT_ART[p[0]]||'wy-cert-castle_engr.png'}},'*')}catch(e){}};
 if(W.warm)send();else{const w=e=>{if(e.source===f.contentWindow&&e.data&&e.data.wyCert==='warm'){removeEventListener('message',w);send()}};addEventListener('message',w)}
 const t1=setTimeout(show,6000),tm=setTimeout(done,14000);
 bt.onclick=()=>{clearTimeout(tm);clearTimeout(t1);removeEventListener('message',onm);try{f.src='about:blank'}catch(e){}o.remove();res()};
})}
function certAnim(p){return new Promise(res=>{const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:100000;background:#1A2750;display:flex;align-items:center;justify-content:center';
 const f=document.createElement('iframe');f.allow='autoplay';f.style.cssText='border:0;width:min(100vw,56.25vh);height:min(177.8vw,100vh);background:#1A2750';
 f.src='wy-cert.html?v=895&play=1&n='+encodeURIComponent(p[0])+'&d='+encodeURIComponent(p[1])+'&q='+encodeURIComponent(QUOTE[p[0]]||'')+'&art='+encodeURIComponent(CERT_ART[p[0]]||'wy-cert-castle_engr.png');
 const bt=document.createElement('button');bt.textContent='收下鑑定書';bt.style.cssText='position:absolute;left:50%;bottom:max(22px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:13px 30px;border-radius:26px;border:2px solid #E2C27F;background:linear-gradient(#F2D488,#C9963C);color:#1A2750;font:800 17px WYRound,sans-serif;opacity:0;transition:opacity .4s;pointer-events:none';
 const done=()=>{bt.style.opacity='1';bt.style.pointerEvents='auto'};const onm=e=>{if(e.data&&e.data.wyCert==='done')done()};addEventListener('message',onm);const tm=setTimeout(done,9000);
 bt.onclick=()=>{clearTimeout(tm);removeEventListener('message',onm);try{f.src='about:blank'}catch(e){}o.remove();res()};o.append(f,bt);document.body.appendChild(o)})}
async function result(){try{window.wySeenDone&&window.wySeenDone('3f-persona')}catch(e){}const k=judge(sc);const p=P21[k];const main=mainOf(sc);try{localStorage.setItem('wyPersona',JSON.stringify({name:p[0],desc:p[1].replace(/。$/,''),k,main,at:Date.now()}))}catch(e){}
 if(!fromCard){try{if(WARM){await certAnimWarm(p)}else{close&&ov&&(ov.style.visibility='hidden');await certAnim(p)}}catch(e){console.warn('cert',e)}finally{try{ov&&(ov.style.visibility='')}catch(e){}}}
 const first=!localStorage.getItem('wyPersonaTip');try{localStorage.setItem('wyPersonaTip','1')}catch(e){}
 const cert=`<h2>法律人格鑑定書</h2><div class="cert" style="position:relative">${fromCard?'<img class="psStamp" src="wy-seal-red.png" alt="">':''}<small>您的法律人格</small><h3>${p[0]}</h3>${QUOTE[p[0]]?`<p style="font-weight:800;color:#9A6A22">「${QUOTE[p[0]]}」</p>`:''}<p>${p[1]}</p><div class="wy"><b>德威陽最懂您：</b>${p[2]}</div></div>`;
 if(friend){const fn=escH(friend.name);
  shell(`${cert}<div class="cert" style="background:linear-gradient(#FFF3D6,#F7E2B2);color:#1A2750;box-shadow:0 0 0 2px #E2C27F inset"><small style="color:#8A6424">您和${fn}的組合</small><p style="margin:6px 0 2px;font-weight:800">您：${p[0]}　✦　${fn}：${escH(friend.pname)}</p><h3 style="font-size:19px;color:#1A2750;letter-spacing:0">${combo(main,friend.ptype)}</h3></div>
  <p style="font-size:13px;margin:4px 0">留個名字給${fn}（可不填）</p><input id="wyPsNm" maxlength="12" placeholder="例如：小明" style="width:70%;padding:9px 12px;border-radius:12px;border:2px solid #E2C27F;font-size:15px;text-align:center;background:#FFFDF6">
  <div class="row"><button class="bt a" data-a="enter">進島領你的島民證</button></div><div class="row"><button class="bt b" data-a="fshare">分享我的結果</button></div><p class="fine">趣味分類，非正式心理測驗或法律意見。</p>`,1);return}
 shell(`${cert}<p style="color:#1A2750;font-weight:800">${first?'島民證已經更新了！找朋友來測，看看你們合不合？':'島民證已經更新了'}</p><div class="row"><button class="bt a" data-a="share">分享給朋友測</button><button class="bt b" data-a="card">看島民證</button></div><div class="row"><button class="bt b" data-a="again">再鑑定一次</button><button class="bt b" data-a="x" style="background:#F4ECDD;color:#4A3420">${fromCard?'關閉':'回到沙發區'}</button></div><p class="fine">趣味分類，非正式心理測驗或法律意見。</p>`)}
function onClick(e){const b=e.target.closest('button');if(!b)return;tap();const a=b.dataset.a;
 if(a==='x')return close();if(a==='cont')return cont();if(a==='resume')return ask();
 if(a==='qx'){return shell(`<h2>要先離開嗎？</h2><p>已經答了 ${ix} ／ 8 題，<br>下次回來可以從第 ${ix+1} 題接著答。</p><div class="row"><button class="bt a" data-a="resume">繼續作答</button><button class="bt b" data-a="x">先離開</button></div>`)}if(a==='book')return scroll();if(a==='start'||a==='again')return start();
 if(a==='ans'){if(ix>=8||!qs[ix])return;/* v551 最後一題連點兩下不出錯 */const t=qs[ix][2][+b.dataset.i];sc[t]++;ix++;if(ix<8){psSave();return ask()}psClear();return result()}
 if(a==='card'){close();window.wyIdCard&&window.wyIdCard.open();return}
 if(a==='share'){shareMine(b);return}
 if(a==='fshare'||a==='enter'){const nm=(document.getElementById('wyPsNm')||{}).value||'';sendVisit(nm);if(nm.trim()){try{const pr=JSON.parse(localStorage.getItem('weiyangVisitorProfile')||'{}');if(!pr.name){window.__wyFriendName=nm.trim().slice(0,8)}}catch(e){}}if(a==='fshare'){shareMine(b);return}close();track('persona_friend_enter',{});window.__wyFriendEnter&&window.__wyFriendEnter();return}}
let fromCard=false;
/* v553 陳老闆：從島民證點「待鑑定」：夢奇奇先出來說一句，原地鑑定（不去 3 樓）；證書直接出現、0.8 秒蓋章；最後按鈕是「關閉」 */
export function openPersona(opt){fromCard=!!(opt&&opt.fromCard);if(fromCard){try{const im=new Image();im.src='wy-seal-red.png'}catch(e){}/* 12-18 陳老闆：島民證已經用確認框問過，不再出夢奇奇對話框，直接開始 */books();return}books()}
window.wyOpenPersona=openPersona;
