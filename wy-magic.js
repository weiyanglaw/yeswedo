// v526 魔法律有法度（法律知識島室內）第一版
// 一次只開一頁場景（iframe），換頁時先等新頁畫好再淡入、舊頁立刻釋放；島上畫面暫停不畫
// 流程：開場（哈姆太郎三句）→ 星空轉盤 → 4 個魔法場景答題（中間樓梯轉場＋肖像畫）→ 最後一題（羽毛筆）→ 星空大廳結尾
const SHORT = { forest: '花間小徑', beach: 'Sunset', ice: '冰晶城堡', cake: '蛋糕市集', rainbow: '彩虹瀑布', gear: '齒輪鐘塔', undersea: '海底書庫', potion: '藥水實驗室', observ: '天文觀星台', skytower: '雲上大廈', western: '西部小鎮', ruins: '竹林秘境', train: '星空列車', toyshop: '玩具王國', mirror: '魔鏡之間', balloon: '熱氣球港', fcny: '春節', fval: '情人節', fduan: '端午', fqixi: '七夕', fmoon: '中秋', fxmas: '聖誕' };
const SCENES = {
  forest: '花間小徑', beach: 'Sunset', ice: '冰晶城堡', cake: '蛋糕市集', rainbow: '彩虹瀑布峽谷',
  gear: '齒輪鐘塔', undersea: '海底書庫', potion: '魔法藥水實驗室', observ: '天文觀星塔頂',
  skytower: '雲上大廈', western: '西部牛仔鎮', ruins: '竹林秘境', train: '星空列車月台', toyshop: '發條玩具工坊', mirror: '魔鏡之間', balloon: '熱氣球港',
  fcny: '春節', fval: '情人節', fduan: '端午', fqixi: '七夕', fmoon: '中秋', fxmas: '聖誕',
};
/* 11-30 v532：節慶場景只在節日期間出現（跟 wy-fest.js 同一套日期：window.wyFest） */
const FEST = { fcny: 'cny', fval: 'val', fduan: 'duan', fqixi: 'qixi', fmoon: 'moon', fxmas: 'xmas' };
const QKEY = { skytower: 'tower', western: 'west', toyshop: 'toy', fcny: 'cny', fval: 'val', fduan: 'dragon', fqixi: 'qixi', fmoon: 'moon', fxmas: 'xmas' };
const festOn = () => { const L = String(window.wyFest || '').split(',').filter(Boolean); return Object.keys(FEST).filter(k => L.includes(FEST[k])) };
// 題庫：q 題目、o 三個選項、a 正確答案、x 說明（法條已查證）
const QB = {
  forest: [
    { q: '朋友說手機送你，後來又說只是借你，算送還是借？', o: ['他說送就是送，不能反悔', '要看雙方當時怎麼約定', '東西在誰手上就是誰的'], a: 1, x: '贈與還是借用，要看雙方當時的意思；有爭議時由主張的一方舉證，訊息紀錄、證人都能幫忙證明。' },
    { q: '答應要送朋友東西，還沒交給對方前，可以反悔嗎？', o: ['原則上可以撤銷贈與', '不行，說出口就一定要給', '只有寫了契約才算數'], a: 0, x: '民法第 408 條：贈與物的權利還沒移轉前，贈與人原則上可以撤銷；但經過公證或履行道德上義務的贈與不行。' },
  ],
  beach: [
    { q: '網購收到的東西跟照片差很多，七天內能不能退貨？', o: ['可以，網購有七天猶豫期', '不行，拆封過就不能退', '要看賣家願不願意退'], a: 0, x: '消費者保護法第 19 條：通訊交易收到商品後 7 天內，可以退回商品或書面通知解除契約，不必說明理由，也不用負擔任何費用。' },
    { q: '網購的衣服拆封試穿後，還能在七天內退貨嗎？', o: ['不行，拆封就不能退', '可以，為了檢查商品拆封不影響', '只能換貨不能退貨'], a: 1, x: '為了檢查商品而拆封、試穿，仍可在 7 天內解除契約；易腐敗、客製化、已拆封的個人衛生用品等，才是法定的例外。' },
  ],
  ice: [
    { q: '冷氣壞了房東一直不修，可以自己找人修再扣房租嗎？', o: ['不行，一定要房東同意才能修', '可以，先催告房東再自己修', '只能提前解約搬走'], a: 1, x: '民法第 430 條：房東應修繕卻不修，房客可定相當期限催告；期限內仍不修，可以自己修再請房東償還，或從租金中扣除。' },
    { q: '退租時，牆壁有正常使用留下的小痕跡，房東可以扣押金嗎？', o: ['可以，有痕跡就能扣', '押金本來就一律不退', '不行，正常使用的耗損不用賠'], a: 2, x: '民法第 432 條：依約定方法或依物的性質正常使用，造成租賃物變更或毀損，房客不負責任。' },
  ],
  cake: [
    { q: '在市集買到已經過期的蛋糕，可以要求店家退貨退錢嗎？', o: ['可以，店家應負瑕疵擔保責任', '不行，買了就不能退', '只能換一個新的'], a: 0, x: '民法第 359 條：買賣的東西有瑕疵，買方可以解除契約或請求減少價金；過期食品本來就不能販售。' },
    { q: '買到有問題的食品，跟店家談不攏，可以向哪裡申訴？', o: ['只能直接告上法院', '沒有地方可以申訴', '消費者服務中心或消保官'], a: 2, x: '消費者保護法第 43 條：可以向企業經營者、消費者保護團體或消費者服務中心申訴；沒有妥適處理，還能向各地政府的消費者保護官申訴。' },
  ],
  rainbow: [
    { q: '出國行程跟旅行社說的不一樣，回國後還能要求退錢嗎？', o: ['不行，人都已經玩回來了', '可以，依旅遊契約請求賠償', '只能上網留負評提醒別人'], a: 1, x: '民法第 514 條之 7：旅遊服務不具備約定品質，可以請求改善；沒有改善可請求減少費用，可歸責於旅行社時還能請求損害賠償。' },
    { q: '出發前臨時有事，可以把旅遊名額轉給朋友嗎？', o: ['可以，旅行社沒有正當理由不能拒絕', '不行，一律不能轉讓', '可以，旅行社一定要無條件接受'], a: 0, x: '民法第 514 條之 4：旅遊開始前，旅客可以變更由第三人參加；旅行社非有正當理由不得拒絕，因此增加的費用可以請求旅客支付。' },
  ],
  gear: [
    { q: '朋友十年前跟你借錢一直沒還，現在去討還來得及嗎？', o: ['來不及，超過十年就過期了', '要看當初有沒有寫借據', '來得及，借款請求權有十五年'], a: 2, x: '民法第 125 條：一般請求權的消滅時效是 15 年，借款返還請求權也適用。' },
    { q: '欠款的時效已經過了，對方還是主動還錢，事後可以要回去嗎？', o: ['不行，已經還了就不能要回', '可以，時效過了就該退', '要看還了多少錢'], a: 0, x: '民法第 144 條：時效消滅後，債務人仍然清償的，不能用不知道時效為理由請求返還。' },
  ],
  undersea: [
    { q: '把網路上別人拍的照片拿來當網拍商品圖，會有問題嗎？', o: ['不會，網路公開的都能用', '會，可能侵害著作權', '有註明出處就沒問題'], a: 1, x: '照片受著作權法保護，未經同意重製、公開傳輸可能侵害著作權；註明出處不等於取得授權。' },
    { q: '買了一本書，可以掃描成電子檔放上網分享給大家嗎？', o: ['可以，書是我買的', '只要不收錢就可以', '不行，這是未經授權的重製與公開傳輸'], a: 2, x: '買書取得的是那一本書的所有權，不是著作權；整本掃描上網需要著作權人同意。' },
  ],
  potion: [
    { q: '藥局拿錯藥，吃了身體不舒服，可以要求藥局賠償嗎？', o: ['可以，藥局拿錯藥有過失', '不行，自己沒看清楚藥袋', '只能找開藥的醫生負責'], a: 0, x: '調劑錯誤屬於過失，可以依民法第 184 條侵權行為請求損害賠償。' },
    { q: '看病後想拿自己的病歷影本，醫院可以拒絕嗎？', o: ['可以，病歷是醫院的財產', '不能無故拒絕，病人可以申請複製本', '只有打官司才拿得到'], a: 1, x: '醫療法第 71 條：醫療機構應依病人要求提供病歷複製本，不得無故拖延或拒絕；費用由病人負擔。' },
  ],
  observ: [
    { q: '用望遠鏡偷看鄰居家裡，還拍照存下來，會有法律問題嗎？', o: ['不會，只是看看而已', '沒有傳給別人就沒事', '會，可能觸犯妨害秘密罪'], a: 2, x: '刑法第 315 條之 1：無故利用工具窺視，或用照相、錄影竊錄他人非公開的活動，可能構成妨害秘密罪。' },
    { q: '自家門口裝監視器，可以把鏡頭對準鄰居家門內拍嗎？', o: ['不行，可能侵害鄰居隱私', '可以，裝在我家就沒問題', '只要沒錄音就可以'], a: 0, x: '拍到鄰居住家內部的非公開活動，可能構成竊錄或侵害隱私權；鏡頭應以自家範圍為主。' },
  ],
};
const FINAL = { q: '朋友借錢沒寫借據，之後不還，錢還要得回來嗎？', o: ['A 要不回來，沒寫借據就沒有證據', 'B 要得回來，轉帳和對話也能證明', 'C 要看借多少錢才算數'], a: 1, x: '借貸不一定要寫借據；轉帳紀錄、訊息對話、證人都能證明借款事實。' };
const PORTRAITS = [[0, '林律師'], [1, '夢奇奇飼養者'], [3, '薪水掌門人']];
const SAY_OK = { 0: '答得好！法律就是要懂這個。', 1: '答對了！下一關在前面喔～', 3: '我算過了，這題滿分！' };
const SAY_NG = { 0: '沒關係，記住重點就好。', 1: '差一點點！下一關加油～', 3: '這題記起來，下次就賺到了！' };
const FOOT = '個案仍需依具體事實評估｜LINE @wylaw';

let host, frameWrap, cur = null, raf = 0, sfx = null, running = false, runId = 0, onExitCb = null;
const $ = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };
const S = (n) => { try { sfx && sfx.play(n) } catch (e) { } };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function geom() {
  const W = innerWidth, H = innerHeight; const VW = 1080; let VH = Math.round(VW * H / W);
  let sc = W / VW, ox = 0;
  if (VH < 1350) { VH = 1350; sc = H / VH; ox = (W - VW * sc) / 2 }
  const pr = Math.max(.5, Math.min(1, (devicePixelRatio || 1) * sc * .9));
  return { VW, VH, sc, ox, pr };
}
function place(el) { const g = geom(); Object.assign(el.style, { position: 'absolute', left: g.ox + 'px', top: '0', width: g.VW + 'px', height: g.VH + 'px', transform: `scale(${g.sc})`, transformOrigin: '0 0', border: '0' }) }

// 載入一頁；等它第一次畫好才淡入，舊頁立刻釋放
// v538（陳老闆 12-02）：換場不再定格。上一個畫面慢慢變暗、背後載下一場；載好、準備好才從暗慢慢變亮。
const VEIL_CSS = `#wyMagic .wymg-veil{position:absolute;inset:0;overflow:hidden;background:#060A20;z-index:4;pointer-events:none}
#wyMagic .wymg-veil img{position:absolute}
#wyMagic .wymg-veil .dk{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 42%,rgba(20,26,70,.55),rgba(4,6,20,.96) 70%);opacity:0;transition:opacity 2s ease-in-out}
#wyMagic .wymg-veil .lb{position:absolute;left:0;right:0;top:46%;text-align:center;font:800 17px WYRound,'Noto Sans TC',sans-serif;color:#FFE9A8;letter-spacing:4px;text-shadow:0 0 12px #F3C96A99;opacity:0;transition:opacity 1.2s ease .9s}
#wyMagic .wymg-veil .lb small{display:block;font-size:12px;letter-spacing:6px;color:#F3D27Acc;margin-bottom:6px}
#wyMagic .wymg-veil .sp{position:absolute;width:6px;height:6px;border-radius:50%;background:#FFE9A8;box-shadow:0 0 10px 3px #F3C96A;opacity:0;animation:wymgTw 2.4s ease-in-out infinite}
@keyframes wymgTw{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:.9;transform:scale(1)}}`;
let veilCss = false;
function veil(snapSrc, label, zin) {
  if (!veilCss) { veilCss = true; const st = document.createElement('style'); st.textContent = VEIL_CSS; host.appendChild(st) }
  const v = document.createElement('div'); v.className = 'wymg-veil';
  if (snapSrc) { /* 12-02 修正：上一個畫面的截圖原本縮放中心算錯，手機上會跑到右下角露出一塊；改成外面包一層，裡面照原位置擺 */ const zw = document.createElement('div'); zw.style.cssText = zin ? 'position:absolute;inset:0;transform-origin:50% 40%;transition:transform 4s cubic-bezier(.45,0,.2,1)' : 'position:absolute;inset:0;transform-origin:50% 45%;transition:transform 9s cubic-bezier(.2,.6,.3,1)'; const im = new Image(); im.src = snapSrc; place(im); im.style.transition = 'none'; zw.appendChild(im); v.appendChild(zw); requestAnimationFrame(() => requestAnimationFrame(() => { zw.style.transform = zin ? 'scale(1.6)' : 'scale(1.06)' })) }
  const dk = document.createElement('div'); dk.className = 'dk'; v.appendChild(dk);
  const shNo = !snapSrc && window.__wyMgShare; /* 共用畫布拍不到時：島上畫布會停在上一個畫面，蓋一層慢慢變暗，跟有截圖時一樣，不出現準備中 */
  if (shNo) v.style.background = 'transparent';
  else if (!snapSrc) dk.style.transition = 'none', dk.style.opacity = '1';
  if (zin) dk.style.transition = 'opacity 3.2s ease-in .6s';
  const lb = document.createElement('div'); lb.className = 'lb'; if (label || (!snapSrc && !shNo)) { lb.innerHTML = '<small>德威陽智慧殿堂</small>' + esc(label || '準備中'); v.appendChild(lb) }
  for (let i = 0; i < 9; i++) { const sp = document.createElement('i'); sp.className = 'sp'; sp.style.left = (12 + Math.random() * 76) + '%'; sp.style.top = (18 + Math.random() * 60) + '%'; sp.style.animationDelay = (i * .31).toFixed(2) + 's'; v.appendChild(sp) }
  frameWrap.appendChild(v);
  requestAnimationFrame(() => requestAnimationFrame(() => { dk.style.opacity = '1'; lb.style.opacity = '1' }));
  return v;
}
// 載入一頁：上一頁慢慢變暗（至少 dimMs），新的一頁在背後載好、先準備好（不會一進去就卡），再慢慢變亮
async function load(url, { label = '', drv = false, dimMs = 2000, inMs = 1400 } = {}) { const my = runId; /* 12-02：每一局有自己的編號，舊的一局不會跑出來搶畫面（原本重新開始時，上一局可能還在跑，會跳出兩個題目） */
  /* v535 記憶體：先關上一場再載下一場，手機不會同時撐兩個 3D 場景 */
  let snapSrc = null;
  if (cur) { const o = cur; cur = null;
    if (window.__wyMgShare) snapSrc = await shareSnap(o);
    else try { const c = o.contentDocument && o.contentDocument.querySelector('canvas'); if (c) snapSrc = c.toDataURL('image/jpeg', .82) } catch (e) { snapSrc = null }
    if (window.__wyMgShare) window.__wyMgActive = null;
    kill(o) }
  /* v555 陳老闆：進知識島跟其他建築一樣，不要變暗、縮小、準備中。第一頁在背後準備時，島上畫面照常在動，準備好直接淡入 */
  const first = !snapSrc && !!window.__wyMagicLoading; let zin = false;
  const t0 = performance.now(); const vl = first ? (() => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;pointer-events:none'; frameWrap.appendChild(d); return d })() : veil(snapSrc, label, zin);
  if (first) { dimMs = 0; try { host.style.background = 'transparent' } catch (e) { } }
  /* 12-07 陳老闆：知識島各頁的圖縮一半（最大 256）；有細線圓盤、書架的頁維持 512 */
  window.__wyMgCap = 512; /* 12-07：顯示晶片上限維持 512；各頁的圖在 wy-three-cap 逐張決定縮成 256 或保留 512 */
  try { const R = MR(); if (R && SH && SH.on) R.capabilities.maxTextureSize = Math.min(SH.mt, window.__wyMgCap) } catch (e) { }
  const g = geom(); const f = document.createElement('iframe');
  f.src = url + (url.includes('?') ? '&' : '?') + `w=${g.VW}&h=${g.VH}&pr=${g.pr.toFixed(2)}&hold=1`; (window.__wyBC||(()=>{}))('load ' + url.split('?')[0].replace('wy-mg-', '') + ' ' + g.VW + 'x' + g.VH + ' pr' + g.pr.toFixed(2));
  f.setAttribute('allow', 'autoplay'); place(f); f.style.opacity = '0'; f.style.position = 'absolute'; f.style.zIndex = '3'; f.style.transition = 'none'; frameWrap.appendChild(f); /* 12-02 新的一頁放在黑幕下面準備（手機有時會讓還沒顯示的畫面露出一角），要開始時改成黑幕慢慢淡掉 */
  await new Promise((res) => { const t1 = performance.now(); const ck = () => { try { if (f.contentWindow && f.contentWindow.__done) return res() } catch (e) { } if (performance.now() - t1 > 60000) return res(); setTimeout(ck, 120) }; f.addEventListener('load', ck, { once: true }) });
  if (!(running && my === runId)) { kill(f); vl.remove(); return null }
  (window.__wyBC||(()=>{}))('loaded');
  // 背後先暖機：自己會動的場景讓它畫幾格，跟著時間走的頁由這裡推幾格（時間停住，畫面不會先跑掉）
  try { const w = f.contentWindow; if (drv && typeof w.__frame === 'function') { for (let i = 0; i < 14 && (running && my === runId); i++) { try { w.__frame(i < 8 ? (w.__wyWarmT || 0) : 0) } catch (e) { } await sleep(16) } /* 12-02 花徑：先用最後的樣子合併，整段都少畫很多次 */ } else { const tw = performance.now(); while ((running && my === runId) && performance.now() - tw < 1500 && !w.__wyInstInfo) await sleep(60) } const tc = performance.now(); const tick = async () => { if (drv && typeof w.__frame === 'function') { try { w.__frame(0) } catch (e) { } await sleep(40) } else await sleep(60) }; /* 12-02：跟著時間走的頁（樓梯、最後一關、結尾、花徑）也要等畫法和圖片準備好才開始，原本沒等到，一開始會停一下 */ while ((running && my === runId) && performance.now() - tc < 2500 && w.__wyWarmDone === false) await tick(); const tu = performance.now(); while ((running && my === runId) && performance.now() - tu < 5000 && w.__wyHold && !w.__wyUpDone && w.__wyInstInfo) await tick() } catch (e) { }
  const left = dimMs - (performance.now() - t0); if (left > 0) await sleep(left);
  if (!(running && my === runId)) { kill(f); vl.remove(); return null }
  try { f.contentWindow.__wyHold = false } catch (e) { }
  cur = f; (window.__wyBC||(()=>{}))('active');
  let isl = null;
  /* v565 YES:ZERO：「0」畫滿才張開 */ if (first && ICV && ICV.__full) { try { await ICV.__full() } catch (e) { } }
  if (window.__wyMgShare) { if (first) isl = await islandCover(); if (!(running && my === runId)) { try { isl && isl.remove() } catch (e) { } cur = null; kill(f); vl.remove(); return null } window.__wyMgActive = f.contentWindow; shareOn(); try { const w = f.contentWindow; if (typeof w.__frame === 'function') w.__frame(0) } catch (e) { } if (first) window.__wyMagicLoading = false } /* 輪到這一頁時馬上畫第一格，畫面不會空一下 */
  if (first && !isl && ICV) { isl = ICV; ICV = null }
  if (first) { f.style.transition = 'opacity 700ms ease-out'; requestAnimationFrame(() => { f.style.opacity = '1'; if (isl) { if (isl.__reveal) isl.__reveal(); else { isl.style.transition = 'opacity 700ms ease-out'; isl.style.opacity = '0' } } }); setTimeout(() => { try { isl && isl.remove() } catch (e) { } try { if (!window.__wyMgShare) host.style.background = '' } catch (e) { } window.__wyMagicLoading = false; window.__wyMagicCovered = true; /* v564 安全版 B：知識島完全蓋住島上之後，才放掉節日裝飾在顯示晶片上的東西 */ try { window.__wyFestRelease && window.__wyFestRelease() } catch (e) { } }, 800) }
  else f.style.opacity = '1';
  requestAnimationFrame(() => { vl.style.transition = `opacity ${inMs}ms ease-out`; vl.style.opacity = '0' });
  setTimeout(() => { try { vl.remove() } catch (e) { } }, inMs + 150);
  return f;
}
// 等場景自己的時間走到 sec 秒（手機慢的時候也照場景的節奏，不會題目先跳出來）
function waitScene(f, sec) { const my = runId; return new Promise(res => { let w = null; try { w = f.contentWindow } catch (e) { } const p0 = w && w.performance ? w.performance.now() : 0; const r0 = performance.now(); const ck = () => { if (!(running && my === runId)) return res(); let v = 0; try { v = (w.performance.now() - p0) / 1000 } catch (e) { v = (performance.now() - r0) / 1000 } if (v >= sec || performance.now() - r0 > sec * 3000) return res(); setTimeout(ck, 80) }; ck() }) }
// v538 記憶體：關掉一頁時，先把它的形狀、材質、圖片從顯示卡清掉，再關（手機才會馬上把記憶體還回來，連續玩很多場不會閃退）
function freeFrame(w) { try { const sc = w.__wySc, R = w.__wyR; const T = new Set(); if (sc) sc.traverse(o => { const g = o.__g !== undefined ? o.__g : o.geometry; if (g && g.dispose) g.dispose(); const ms = [].concat((o.__m !== undefined ? o.__m : o.material) || []); for (const m of ms) { if (!m) continue; for (const k in m) { const t = m[k]; if (t && t.isTexture) T.add(t) } if (m.dispose) m.dispose() } }); if (sc && sc.background && sc.background.isTexture) T.add(sc.background); if (sc && sc.environment) T.add(sc.environment); T.forEach(t => { try { t.dispose() } catch (e) { } }); if (R) { try { R.renderLists.dispose() } catch (e) { } try { R.dispose() } catch (e) { } try { R.forceContextLoss() } catch (e) { } } } catch (e) { } }
function kill(f) { try { f.contentWindow.__mgStop = true } catch (e) { } try { freeFrame(f.contentWindow) } catch (e) { } try { ownFree(f.contentWindow) } catch (e) { } if (!window.__wyMgShare) try { const c = f.contentDocument && f.contentDocument.querySelector('canvas'); const gl = c && (c.getContext('webgl2') || c.getContext('webgl')); gl && gl.getExtension('WEBGL_lose_context') && gl.getExtension('WEBGL_lose_context').loseContext() } catch (e) { } try { f.src = 'about:blank' } catch (e) { } f.remove() }

// 依時間播放有時間軸的頁（開場、樓梯、羽毛筆、結尾）；可略過
function drive(f, t0, t1, { hold = false, skip = true, rate = 1 } = {}) { const my = runId;
  return new Promise((res) => {
    const w = f.contentWindow; let done = false; let sk = null;
    const end = () => { if (done) return; done = true; cancelAnimationFrame(raf); if (sk) sk.remove(); res() };
    if (skip) { sk = $(`<button type="button" class="wymg-skip">略過 ›</button>`); sk.onclick = () => { try { w.__frame(t1) } catch (e) { } end() }; host.appendChild(sk) }
    let t = t0, last = performance.now();
    /* v538：手機慢的那一格不跳一大段（每格最多算 1/20 秒），畫面不會前快後慢 */
    const step = () => { if (done || !(running && my === runId)) return; const now = performance.now(); t += Math.min(.05, (now - last) / 1000) * rate; last = now; if ((t | 0) !== (step.k | 0)) { step.k = t; (window.__wyBC || (() => { }))('drive t' + (t | 0)) } try { w.__frame(Math.min(t, t1)) } catch (e) { } if (t >= t1 && !hold) return end(); raf = requestAnimationFrame(step) };
    step();
  });
}

function ui() {
  const css = `#wyMagic{position:fixed;inset:0;z-index:8800;background:#060A20;overflow:hidden;touch-action:manipulation}
#wyMagic .wymg-skip{position:absolute;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:5;font:800 14px 'Noto Sans TC','PingFang TC',sans-serif;color:#FFE9A8;background:rgba(20,16,40,.55);border:1.5px solid rgba(233,196,106,.8);border-radius:999px;padding:7px 14px}
#wyMagic .wymg-x{position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top));z-index:6;width:38px;height:38px;border-radius:50%;border:2px solid #8A6424;background:linear-gradient(#FFEFB8,#E9C46A);font:900 20px/1 sans-serif;color:#4A3420}
#wyMagic .wymg-wheel{position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 40%,rgba(30,40,110,.55),rgba(6,10,32,.92));font-family:'Noto Sans TC','PingFang TC',sans-serif}
#wyMagic .wymg-wheel h2{margin:0 0 14px;font:900 26px 'Noto Serif TC','Songti TC',serif;color:#FFE08A;letter-spacing:3px;text-shadow:0 2px 0 #3A2008}
#wyMagic .wymg-disk{position:relative;width:min(78vw,340px);aspect-ratio:1}
#wyMagic .wymg-disk svg{width:100%;height:100%;transition:transform 3.4s cubic-bezier(.12,.7,.12,1)}
#wyMagic .wymg-ptr{position:absolute;left:50%;top:-6px;transform:translateX(-50%);width:0;height:0;border-left:14px solid transparent;border-right:14px solid transparent;border-top:26px solid #FFE08A;filter:drop-shadow(0 2px 0 #8A6424)}
#wyMagic .wymg-go{margin-top:20px;font:900 20px 'Noto Sans TC','PingFang TC',sans-serif;padding:12px 34px;border-radius:999px;border:3px solid #8A6424;background:linear-gradient(#FFEFB8,#E9C46A 50%,#C08A2E);color:#4A3420;box-shadow:0 4px 0 #8A6424}
#wyMagic .wymg-res{margin-top:16px;min-height:30px;font:900 22px 'Noto Sans TC','PingFang TC',sans-serif;color:#FFF3D0}
#wyMagic .wymg-end{position:absolute;left:0;right:0;bottom:calc(22px + env(safe-area-inset-bottom));z-index:5;display:flex;gap:12px;justify-content:center}
#wyMagic .wymg-end button{font:900 17px 'Noto Sans TC','PingFang TC',sans-serif;padding:11px 22px;border-radius:999px;border:3px solid #8A6424;background:linear-gradient(#FFEFB8,#E9C46A 50%,#C08A2E);color:#4A3420;box-shadow:0 4px 0 #8A6424}`;
  host = document.createElement('aside'); host.id = 'wyMagic'; host.innerHTML = `<style>${css}</style>`; if (window.__wyMagicLoading || window.__wyMgShare) host.style.background = 'transparent';
  frameWrap = document.createElement('div'); frameWrap.style.cssText = 'position:absolute;inset:0'; host.appendChild(frameWrap);
  const x = $(`<button type="button" class="wymg-x" aria-label="離開">×</button>`); x.onclick = () => exit(); host.appendChild(x);
  document.body.appendChild(host);
}

// 星空轉盤：9 個魔法場景，轉到哪就從哪開始
/* v565 魔法卷宗（陳老闆 12-08 定案，取代星空轉盤）：卷軸從空中飄下 → 按「展開卷宗」→ 兩軸拉開 → 中間法陣轉、光帶繞 → 光匯中心彈出你的案子。
   用一張預先縮好的卷軸圖（2D 畫面，不佔 3D 顯示記憶體）；原本的轉盤程式保留但不再使用。 */
function scrollPick(first) {
  return new Promise((res) => {
    const RM = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches } catch (e) { return false } })();
    const css = `.wymg-scr{position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 42%,rgba(40,28,14,.86),rgba(10,8,6,.95));font-family:'Noto Sans TC','PingFang TC',sans-serif;overflow:hidden}
.wymg-scr h2{margin:0 0 6px;font:900 26px 'Noto Serif TC','Songti TC',serif;color:#FFE08A;letter-spacing:3px;text-shadow:0 2px 0 #3A2008}
.wymg-scr .sc-sub{color:#F6E7C4;font-weight:700;font-size:15px;margin-bottom:14px;text-align:center;padding:0 16px}
.wymg-scr .sc-box{position:relative;width:min(92vw,520px);aspect-ratio:2/1}
.wymg-scr .sc-pc{position:absolute;top:0;height:100%;background:url(wy-mg-scroll.webp) no-repeat;background-size:auto 100%}
.wymg-scr .sc-glow{position:absolute;left:50%;top:48%;width:46%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(255,240,190,.95),rgba(255,210,120,.35) 45%,transparent 70%);opacity:0;pointer-events:none}
.wymg-scr .sc-ring{position:absolute;left:50%;top:48%;width:30%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:3px dashed rgba(170,240,255,.85);box-shadow:0 0 18px rgba(120,220,255,.8),inset 0 0 18px rgba(120,220,255,.6);opacity:0;pointer-events:none}
.wymg-scr .sc-res{margin-top:16px;min-height:74px;display:flex;align-items:center;justify-content:center}
.wymg-scr .sc-card{background:linear-gradient(#fff9ea,#f3e6c6);border:3px solid #C9A66B;border-radius:16px;padding:10px 22px;text-align:center;box-shadow:0 0 30px rgba(255,210,120,.7);transform:scale(.4) translateY(-60px);opacity:0;transition:transform .55s cubic-bezier(.2,.9,.3,1.25),opacity .3s}
.wymg-scr .sc-card.on{transform:none;opacity:1}.wymg-scr .sc-card .sc-s{font-size:13px;color:#7a5a2a;font-weight:700}.wymg-scr .sc-card .sc-m{font-size:24px;font-weight:900;color:#1A2B4C}`;
    if (!document.getElementById('wymgScrCss')) { const st = document.createElement('style'); st.id = 'wymgScrCss'; st.textContent = css; document.head.appendChild(st) }
    const el = $(`<div class="wymg-scr"><h2>魔法卷宗</h2><div class="sc-sub">每個人來這裡，都有一件屬於自己的案子。</div><div class="sc-box"><div class="sc-glow"></div><div class="sc-pc sc-pp"></div><div class="sc-pc sc-pl"></div><div class="sc-pc sc-pr"></div><div class="sc-ring"></div></div><button type="button" class="wymg-go">展開卷宗</button><div class="sc-res"><div class="sc-card"><div class="sc-s">魔法卷宗為你抽出的案子是</div><div class="sc-m"></div></div></div></div>`);
    host.appendChild(el); S(11);
    const box = el.querySelector('.sc-box'), pl = el.querySelector('.sc-pl'), pr = el.querySelector('.sc-pr'), pp = el.querySelector('.sc-pp'), glow = el.querySelector('.sc-glow'), ring = el.querySelector('.sc-ring');
    // 圖寬 900、高 450：左軸 0～218、紙 218～684、右軸 684～900（依原圖比例）
    const L = 218 / 900, Rr = 684 / 900;
    let W = 0, H = 0, open = 0, t0 = performance.now(), raf2 = 0, state = 0, ts = 0;
    const lay = () => { W = box.clientWidth; H = box.clientHeight; const bw = H * 2; for (const [e, x0, x1] of [[pl, 0, L], [pr, Rr, 1], [pp, L, Rr]]) { e.style.width = (x1 - x0) * bw + 'px'; e.style.backgroundPosition = (-x0 * bw) + 'px 0' } };
    lay();
    const draw = () => {
      const now = performance.now(), t = (now - t0) / 1000; if (!el.isConnected) return; if (box.clientWidth !== W) lay();
      const bw = H * 2, mid = W / 2, half = (Rr - L) * bw / 2;
      const drop = RM ? 1 : Math.min(1, t / .9), e = 1 - Math.pow(1 - drop, 3); box.style.transform = `translateY(${(1 - e) * -120}px)`; box.style.opacity = String(Math.min(1, drop * 1.6));
      const k = open < 1 ? open : 1; const vis = k * half;
      pl.style.left = (mid - half - L * bw + (half - vis)) + 'px'; pr.style.left = (mid + vis) + 'px'; pp.style.left = (mid - half) + 'px'; pp.style.clipPath = `inset(0 ${half - vis}px 0 ${half - vis}px)`;
      if (!RM && state === 0) pl.style.transform = `rotate(${Math.sin(t * 3) * 1.2}deg)`; else pl.style.transform = 'none';
      if (state >= 1) { const u = (now - ts) / 1000; open = Math.min(1, u / (RM ? .4 : 1.2)); const sp = Math.max(0, u - 1.2); ring.style.opacity = RM ? '0' : String(Math.min(1, sp * 2) * (state === 2 ? Math.max(0, 1 - (u - 3.2) * 3) : 1)); ring.style.transform = `translate(-50%,-50%) rotate(${u * 110}deg) scale(${1 + .08 * Math.sin(u * 6)})`; glow.style.opacity = String(Math.min(1, sp * 1.4) * (.55 + .45 * Math.sin(u * 5)) + (state === 2 ? Math.max(0, 1 - Math.abs(u - 3.2) * 2.5) : 0)) }
      raf2 = requestAnimationFrame(draw);
    };
    raf2 = requestAnimationFrame(draw);
    const go = el.querySelector('.wymg-go');
    go.onclick = () => {
      go.disabled = true; go.style.transition = 'opacity .3s'; go.style.opacity = '0'; go.style.pointerEvents = 'none'; S(8); state = 1; ts = performance.now();
      const tot = RM ? 1200 : 3200;
      setTimeout(() => { state = 2; S(12); const c = el.querySelector('.sc-card'); c.querySelector('.sc-m').textContent = SCENES[first] + '！'; c.classList.add('on'); setTimeout(() => { cancelAnimationFrame(raf2); el.remove(); res() }, 1500) }, tot);
    };
  });
}
function wheel(keys, first) {
  return new Promise((res) => {
    const n = keys.length, R = 150, C = 160;
    let seg = ''; keys.forEach((k, i) => {
      const a0 = (i / n) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2, am = (a0 + a1) / 2;
      const p = (a, r) => `${C + Math.cos(a) * r},${C + Math.sin(a) * r}`;
      seg += `<path d="M${C},${C} L${p(a0, R)} A${R},${R} 0 0 1 ${p(a1, R)} Z" fill="${i % 2 ? '#24307A' : '#1A2560'}" stroke="#E9C46A" stroke-width="1.5"/>`;
      const tx = C + Math.cos(am) * 92, ty = C + Math.sin(am) * 92;
      seg += `<text x="${tx}" y="${ty}" fill="#FFF3D0" font-size="13" font-weight="800" text-anchor="middle" dominant-baseline="middle" transform="rotate(${am * 180 / Math.PI + 90} ${tx} ${ty})" font-family="Noto Sans TC,PingFang TC,sans-serif">${SHORT[k]}</text>`;
      seg += `<path transform="translate(${C + Math.cos(am) * 136} ${C + Math.sin(am) * 136})" d="M0,-6 Q0,0 6,0 Q0,0 0,6 Q0,0 -6,0 Q0,0 0,-6Z" fill="#FFE08A"/>`;
    });
    const el = $(`<div class="wymg-wheel"><h2>星空轉盤</h2><div class="wymg-disk"><svg viewBox="0 0 320 320"><circle cx="160" cy="160" r="156" fill="#0E1640" stroke="#E9C46A" stroke-width="6"/>${seg}<circle cx="160" cy="160" r="40" fill="#0E1640" stroke="#E9C46A" stroke-width="4"/><path d="M160,128 L168,152 L192,160 L168,168 L160,192 L152,168 L128,160 L152,152Z" fill="#FFE08A"/></svg><div class="wymg-ptr"></div></div><button type="button" class="wymg-go">轉一下</button><div class="wymg-res"></div></div>`);
    host.appendChild(el); S(11);
    const go = el.querySelector('.wymg-go');
    go.onclick = () => {
      go.disabled = true; go.style.opacity = '.5'; S(8);
      const i = keys.indexOf(first); const target = 360 * 5 + (360 - ((i + .5) / n) * 360);
      el.querySelector('svg').style.transform = `rotate(${target}deg)`;
      setTimeout(() => { S(12); el.querySelector('.wymg-res').textContent = `前往：${SCENES[first]}`; setTimeout(() => { el.remove(); res() }, 1100) }, 3500);
    };
  });
}

// ===== v528 新題目框（德威陽智慧殿堂一整套，11-27 定稿）＋闖關規則（3 個 Logo 圓章）=====
const KCSS = `#wyMagic .qk{position:absolute;inset:0;z-index:4;pointer-events:none;font-family:WYRound,'Noto Sans TC',sans-serif}
#wyMagic .qk *{box-sizing:border-box}
#wyMagic .seals{position:absolute;top:calc(12px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);display:flex;gap:6px;padding:5px 12px;border-radius:30px;background:linear-gradient(#fffaf0,#f6e7c4);border:2px solid #D9AE45;box-shadow:0 3px 8px #0004;transition:opacity .4s}
#wyMagic .seal{width:34px;height:34px;border-radius:50%;background:#fff url(mg-seal.png) center/82% no-repeat;border:3px solid #E2B847;box-shadow:0 0 8px #ffd76a;transition:filter .5s,box-shadow .5s}
#wyMagic .seal.off{filter:grayscale(1) opacity(.5);box-shadow:none;border-color:#bbb}#wyMagic .seal.dim{filter:grayscale(1) opacity(.35);box-shadow:none}
#wyMagic .card{position:absolute;left:10px;right:10px;bottom:calc(12px + env(safe-area-inset-bottom));max-width:520px;margin:0 auto;padding:26px 12px 12px;border-radius:26px;background:radial-gradient(#f3e3bf 1.6px,transparent 2px) 0 0/14px 14px,#fffaf0;border:4px solid #E2B847;box-shadow:0 0 0 3px #fff,0 0 0 5.5px #3C93B6,0 8px 16px #0006;pointer-events:auto;animation:qkIn .45s cubic-bezier(.2,.9,.3,1.15) both}
@keyframes qkIn{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
#wyMagic .ttl{position:absolute;top:-17px;left:50%;transform:translateX(-50%);white-space:nowrap;font-weight:900;font-size:14px;color:#fff;padding:4px 22px;background:linear-gradient(#5bb4d2,#2f7fa0);border-radius:6px;border:2px solid #F3D47C;box-shadow:0 2px 0 #1f5d78;z-index:2}
#wyMagic .lg{position:absolute;top:-22px;left:12px;width:38px;height:38px;border-radius:50%;background:#fff url(mg-seal.png) center/82% no-repeat;border:3px solid #E2B847;box-shadow:0 2px 6px #0004}
#wyMagic .st{position:absolute;color:#E2B847;font-size:13px}
#wyMagic .q{font-size:15.5px;font-weight:900;color:#1d2b3a;line-height:1.5}
#wyMagic .opt{position:relative;display:flex;width:100%;align-items:center;gap:8px;margin-top:7px;padding:8px 10px;border-radius:16px;font:700 14.5px WYRound,sans-serif;color:#21364a;text-align:left;background:linear-gradient(#ffffff,#eaf6f8);border:2px solid #8fcbd6;box-shadow:0 3px 0 #6fb3c0,inset 0 2px 0 #fff;cursor:pointer}
#wyMagic .opt:active{transform:translateY(2px);box-shadow:0 1px 0 #6fb3c0}
#wyMagic .opt b{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:13px;background:radial-gradient(circle at 35% 30%,#8fd7ea,#3C93B6 70%);box-shadow:inset 0 -2px 0 #2a6f8a}
#wyMagic .opt.ng{background:#eee;color:#aaa;border-color:#d4d4d4;box-shadow:0 3px 0 #ccc;pointer-events:none}#wyMagic .opt.ng b{background:#bbb;box-shadow:none}
#wyMagic .opt.ng:after{content:"";position:absolute;left:40px;right:14px;top:50%;height:2px;background:#bbb}
#wyMagic .opt.ok{background:linear-gradient(#fffbe8,#ffeeb0);border-color:#E2B847;box-shadow:0 3px 0 #C99A45}#wyMagic .opt.ok b{background:radial-gradient(circle at 35% 30%,#ffe9a0,#E2B847 70%)}
#wyMagic .okt{text-align:center;font:900 22px WYRound,sans-serif;color:#C9963C;text-shadow:0 2px 0 #fff;margin:2px 0 6px}
#wyMagic .help{background:#fff;border:2px solid #9CCFD8;border-radius:16px;padding:8px 12px 10px;font-size:13.5px;font-weight:700;color:#21364a;line-height:1.65}
#wyMagic .help h4{margin:0 0 4px;font-size:14px;color:#fff;display:inline-block;background:linear-gradient(#5bb4d2,#2f7fa0);padding:1px 12px;border-radius:10px;border:2px solid #F3D47C}
#wyMagic .help p{margin:0 0 4px}
#wyMagic .go{display:block;width:100%;margin-top:10px;text-align:center;padding:10px;border-radius:999px;color:#fff;font:900 16px WYRound,sans-serif;background:radial-gradient(circle at 50% 28%,#8fd7ea,#3C93B6 55%,#1F5F78);border:3px solid #fff;box-shadow:0 0 0 3px #E6C27A,0 4px 0 3px #C99A45;cursor:pointer}
#wyMagic .go.g2{background:linear-gradient(#FFF6DA,#F3D47C);color:#5A3A0C}
#wyMagic .row2{display:flex;gap:8px}#wyMagic .row2 .go{flex:1}
#wyMagic .fine{margin-top:8px;text-align:center;font-size:11.5px;font-weight:800;color:#8A6424}
#wyMagic .bub{position:absolute;left:50%;top:22%;transform:translateX(-50%);width:min(84vw,350px);background:#FFF6DA;border:3px solid #E2B847;border-radius:20px;padding:14px 14px 10px;font-size:17px;white-space:pre-line;font-weight:800;color:#3a2a10;line-height:1.55;box-shadow:0 0 0 3px #fff,0 5px 12px #0005;animation:qkPop .35s cubic-bezier(.2,.9,.3,1.3) both}
#wyMagic .bub:after{content:"";position:absolute;left:50%;bottom:-17px;border:10px solid transparent;border-top:14px solid #E2B847;transform:translateX(-50%)}
@keyframes qkPop{from{transform:translateX(-50%) scale(.4);opacity:0}to{transform:translateX(-50%) scale(1);opacity:1}}
#wyMagic .nmt{position:absolute;top:-14px;left:10px;font-weight:900;font-size:12px;color:#fff;padding:1px 10px;border-radius:10px;background:linear-gradient(#5bb4d2,#2f7fa0);border:2px solid #F3D47C}
#wyMagic .nmt:before{content:"★ ";color:#FFE28A}#wyMagic .tg{position:absolute;top:-13px;left:104px;font-weight:900;font-size:11px;color:#8A6424;background:#FFE9A8;border-radius:8px;padding:1px 7px}
#wyMagic .sname{position:absolute;left:0;right:0;top:24%;text-align:center;animation:snIn 2.4s ease both;pointer-events:none}
@keyframes snIn{0%{opacity:0;transform:translateY(14px)}18%{opacity:1;transform:none}75%{opacity:1}100%{opacity:0;transform:translateY(-8px)}}
#wyMagic .sname small{display:block;color:#FFE28A;font-size:13px;font-weight:900;letter-spacing:4px;text-shadow:0 1px 3px #000a}
#wyMagic .sname b{display:block;font:900 40px WYRound,sans-serif;letter-spacing:6px;background:linear-gradient(#FFF6C8,#F3D27A 45%,#C99A45);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 0 #1F5F78) drop-shadow(0 0 10px #8fd7ea)}
#wyMagic .sname i{display:flex;align-items:center;justify-content:center;gap:8px;color:#FFE28A;font-style:normal;font-size:12px;font-weight:900;letter-spacing:3px;text-shadow:0 1px 3px #000a}
#wyMagic .sname i:before,#wyMagic .sname i:after{content:"";width:60px;height:2px;background:linear-gradient(90deg,transparent,#F3D27A)}#wyMagic .sname i:after{transform:scaleX(-1)}
#wyMagic .dark{position:absolute;inset:0;z-index:3;background:radial-gradient(ellipse at 50% 35%,rgba(30,40,90,.78),rgba(4,6,20,.95));animation:qkFade .6s both}
@keyframes qkFade{from{opacity:0}to{opacity:1}}
#wyMagic .rib{display:inline-block;margin:6px auto 2px;padding:5px 22px;border-radius:6px;font:900 17px WYRound,sans-serif;color:#fff;letter-spacing:2px}
#wyMagic .ico{display:flex;justify-content:center;gap:6px;margin:6px 0}#wyMagic .ico span{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:900;color:#fff;background:radial-gradient(circle at 35% 30%,#8fd7ea,#3C93B6 70%);border:2px solid #E2B847}
#wyMagic .sig{text-align:right;font-family:WYHand,cursive;font-size:22px;color:#1A2A66;margin-top:2px}`;
const EN = { forest: 'BLOSSOM PATH', beach: 'SUNSET BEACH', ice: 'CRYSTAL CASTLE', cake: 'CAKE MARKET', rainbow: 'RAINBOW FALLS', gear: 'CLOCKWORK TOWER', undersea: 'UNDERSEA LIBRARY', potion: 'POTION LAB', observ: 'STAR OBSERVATORY', skytower: 'SKY TOWER', western: 'WILD WEST TOWN', ruins: 'BAMBOO SANCTUARY', train: 'STARLIGHT EXPRESS', toyshop: 'CLOCKWORK TOY SHOP', mirror: 'HALL OF MIRRORS', balloon: 'BALLOON HARBOR', fcny: 'LUNAR NEW YEAR', fval: 'VALENTINE', fduan: 'DRAGON BOAT FESTIVAL', fqixi: 'QIXI FESTIVAL', fmoon: 'MID-AUTUMN FESTIVAL', fxmas: 'CHRISTMAS' };
const OPEN_LINES = ['歡迎來到德威陽智慧殿堂！今天由我來考您，\n林律師說不能放水。', '一共 5 關，上面 3 個德威陽圓章是您的機會，答錯一次少一個。', '答錯了我只能偷偷給提示，講太多會被林律師唸。', '全部一次答對，最後還有小驚喜喔。準備好了嗎？'];
const PORT_LINES = { /* 12-02 陳老闆定稿：每人每種情況 4 句輪流，同一局不重複 */
  first: [['這題答得比我的咖啡還提神。', '這種架勢，可以直接幫我出庭了。', '答這麼快，我都想請您來事務所上班了。', '這題答對，比我寫完一份書狀還有成就感。'],
    ['這麼厲害，我馬上傳 LINE 跟大家說！', '一次答對！我要把您加進事務所的高手群組！', '好強！以後客人的問題都轉給您～', '答這麼快，我珍奶的吸管都還沒插好！'],
    ['一次答對，連圓章都省下來，我喜歡！', '一次答對，零成本，帳面超漂亮！', '滿分！比月底對帳一次就平還爽快。', '這麼會答，我要考慮把您列進年終名單了。']],
  hint: [['提示只是推一把，答案是您自己想到的。', '看提示不丟臉，我開庭前也會把重點抄在手心。', '提示就是證據，會用證據，就有當律師的天分。', '沒關係，法庭上也會給您補充陳述的機會。'],
    ['有提示沒關係，我回 LINE 也會先看一下前情提要～', '我回 LINE 也是先偷看林律師怎麼回的～', '提示是我偷偷塞給您的，不要跟林律師說喔～', '有提示就答對，跟我找卷宗一樣，翻一下就找到！'],
    ['圓章少一個，帳上記一筆，下一關賺回來！', '看提示是投資，不是浪費，報酬率很高。', '提示費我先幫您墊，答對就不用還了。', '提示我幫您記在公帳，答對就沖銷了！']],
  last: [['最後一個了。不急，我出庭前也會把卷宗再翻一遍。', '最後一個了，這是最後言詞辯論，穩住！', '最後一題，答完就跟結案一樣，可以收工了。', '只剩一個圓章，我比等判決還緊張。'],
    ['最後一個！八卦先放一邊，這題要專心！', '最後一個了！我把手機調靜音，陪您一起緊張！', '最後一題！答對我就去買雞排慶祝～', '只剩一個圓章，我在旁邊幫您集氣！'],
    ['最後一個圓章是壓箱寶，花之前想三遍！', '最後一題，答錯要從我薪水扣，拜託答對！', '最後一關，答對年終加碼，答錯我幫您保密。', '只剩一個圓章，我的計算機都不敢按了。']] };
let portUsed = new Set();
function portLine(kind, pk) { const L = PORT_LINES[kind][pk]; const free = L.filter(t => !portUsed.has(t)); const pool = free.length ? free : L; const t = pool[Math.floor(Math.random() * pool.length)]; portUsed.add(t); return t }
const TIER = [null, ['正在發芽的法律魂', 'linear-gradient(#5bb4d2,#2f7fa0)'], ['群組裡的法律擔當', 'linear-gradient(#E8EEF4,#A9B6C4)'], ['法律界天花板', 'linear-gradient(#FFF0B8,#E2B847 50%,#B9862E)']];
let QK = null, seals = 3, sealEl = null;
const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function kit() { if (QK) return QK; const st = document.createElement('style'); st.textContent = KCSS; host.appendChild(st); QK = document.createElement('div'); QK.className = 'qk'; host.appendChild(QK); return QK }
function showSeals(on = true) { kit(); if (!sealEl) { sealEl = $(`<div class="seals"><i class="seal"></i><i class="seal"></i><i class="seal"></i></div>`); QK.appendChild(sealEl) } sealEl.style.opacity = on ? '1' : '0'; [...sealEl.children].forEach((e, i) => e.classList.toggle('off', i >= seals)) }
function frameHTML(inner, title = '德威陽智慧殿堂') { return `<div class="card"><i class="lg"></i><div class="ttl">${title}</div><span class="st" style="right:14px;top:6px">✦</span><span class="st" style="left:56px;top:4px;font-size:9px">✦</span>${inner}</div>` }
function bubble(txt, tag) { kit(); const old = QK.querySelector('.bub'); if (old) old.remove(); if (!txt) return; try { window.wySpeak && window.wySpeak('哈姆太郎', txt) } catch (e) { } const b = $(`<div class="bub"><span class="nmt">哈姆太郎</span>${tag ? `<span class="tg">${tag}</span>` : ''}${esc(txt)}</div>`); QK.appendChild(b); return b }
function clearCard() { kit(); QK.querySelectorAll('.card,.sname').forEach(e => e.remove()) }
function sceneName(k) { kit(); const e = $(`<div class="sname"><small>德威陽智慧殿堂</small><b>${SCENES[k]}</b><i>${EN[k] || ''}</i></div>`); QK.appendChild(e); setTimeout(() => e.remove(), 2500) }
// 開場說明：四句台詞輪流從哈姆太郎頭上泡泡冒出；第二句時三顆圓章亮起；下方「開始闖關」＋免責小字
function intro() { return new Promise((res) => { kit(); seals = 3; showSeals(false); clearCard(); let k = 0; const say = () => { bubble(OPEN_LINES[k]); if (k === 1) { showSeals(true); [...sealEl.children].forEach((e, i) => { e.classList.add('dim'); setTimeout(() => e.classList.remove('dim'), 250 + i * 260) }); S(12) } };
  say(); const card = $(frameHTML(`<div class="q" style="text-align:center">準備好就開始吧！</div><button type="button" class="go">開始闖關</button><div class="fine">題目為一般說明，個案結果依實際情形判斷。</div>`)); QK.appendChild(card);
  const t = setInterval(() => { if (!running) return clearInterval(t); k = (k + 1) % OPEN_LINES.length; say() }, 2600);
  card.querySelector('.go').onclick = () => { clearInterval(t); S(11); bubble(''); card.remove(); res() } }) }
// 一題：答錯不公布答案，只給提示、扣一個圓章、可以再答；答對出現「答對了！」＋「德威陽可以幫您」
function askQ(Q, last) { return new Promise((res) => { kit(); clearCard(); bubble(''); showSeals(true);
  const opts = shuffle(Q.o.map((t, i) => [t, i]));
  const card = $(frameHTML(`<div class="q">${esc(Q.q)}</div>${opts.map(([t, i], j) => `<button type="button" class="opt" data-i="${i}"><b>${'ABC'[j]}</b>${esc(t)}</button>`).join('')}`)); QK.appendChild(card); S(11);
  let miss = 0; card.querySelectorAll('.opt').forEach(o => o.onclick = () => { if (!running) return; const ok = +o.dataset.i === Q.a;
   if (!ok) { S(13); o.classList.add('ng'); miss++; seals--; showSeals(true); if (seals <= 0) { bubble(''); return setTimeout(() => res({ ok: false, miss, dead: true }), 700) } bubble(Q.h, '偷偷提示'); return }
   S(12); bubble(''); o.classList.add('ok'); setTimeout(() => { card.remove(); const c2 = $(frameHTML(`<div class="okt">✦ 答對了！ ✦</div><div class="help"><h4>德威陽可以幫您</h4><p>${esc(Q.x)}</p><p style="color:#2f7fa0">${esc(Q.y)}</p></div><button type="button" class="go">${last ? '往最後一關' : '往下一關'}</button><div class="fine">LINE @wylaw</div>`)); QK.appendChild(c2); c2.querySelector('.go').onclick = () => { S(11); c2.remove(); res({ ok: true, miss }) } }, 650) }) }) }
// 沒過關：暗下來的星空、三顆灰圓章、哈姆太郎打氣；【再挑戰一次】【回到島上】
function failScreen(opt) { kit(); clearCard(); const dk = $(`<div class="dark"></div>`); host.insertBefore(dk, QK); seals = 0; showSeals(true); bubble('圓章用完了，別灰心，我在這裡等您再來挑戰！');
  const card = $(frameHTML(`<div class="okt" style="color:#2f7fa0">這次差一點點</div><div class="q" style="text-align:center;font-size:14px">法律之路還在修練中，再想想看吧！</div><div class="row2"><button type="button" class="go again">再挑戰一次</button><button type="button" class="go g2 back">回到島上</button></div><div class="fine">LINE @wylaw</div>`)); QK.appendChild(card);
  card.querySelector('.back').onclick = () => exit(); card.querySelector('.again').onclick = () => { exit(true); setTimeout(() => startMagic(opt), 300) } }
// 成果卡：結局最後才出現（星空大廳背景）
function resultCard(opt, picks, first) { kit(); clearCard(); bubble(''); showSeals(true); const [tn, tc] = TIER[Math.max(1, seals)];
  const data = { score: seals, tier: tn, scenes: picks.map(k => SHORT[k]), date: new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10) };
  try { localStorage.setItem('wyMgResult', JSON.stringify(data)) } catch (e) { }
  const card = $(frameHTML(`<div style="text-align:center"><div style="width:64px;height:64px;margin:0 auto;border-radius:50%;background:#fff url(mg-seal.png) center/80% no-repeat;border:4px solid #E2B847;box-shadow:0 0 14px #ffd76a"></div><div class="rib" style="background:${tc};color:${seals === 2 ? '#2A3A50' : '#fff'};text-shadow:${seals === 3 ? '0 1px 0 #8A5A1C' : 'none'}">${tn}</div><div class="q" style="margin-top:4px">德威陽智慧殿堂五關全部闖過！</div><div class="ico">${picks.map(k => `<span>${SHORT[k].slice(0, 2)}</span>`).join('')}<span>決賽</span></div></div><div class="sig">林柏均</div><div class="row2"><button type="button" class="go share">分享成績</button><button type="button" class="go g2 again">再玩一次</button></div><button type="button" class="go g2 back" style="margin-top:8px">回到島上</button>`)); QK.appendChild(card);
  card.querySelector('.back').onclick = () => exit(); card.querySelector('.again').onclick = () => { exit(true); setTimeout(() => startMagic(opt), 300) };
  card.querySelector('.share').onclick = () => import('./wy-mg-card.js?v=545').then(m => m.openResultCard(data)).catch(e => console.error(e));
  if (first) setTimeout(() => { if (running) import('./wy-mg-card.js?v=545').then(m => m.openResultCard(data, true)).catch(() => { }) }, 900) }

async function run(opt) {
  running = true; const my = ++runId; portUsed = new Set(); QK = null; sealEl = null; seals = 3; ui();
  try { sfx = await import('./wy-mg-sfx.js?v=537') } catch (e) { sfx = null }
  let QM = null; try { QM = await import('./wy-mg-qbank.js?v=540') } catch (e) { console.error('qbank', e) }
  const pickQ = (k) => { const L = QM ? QM.live(QKEY[k] || k) : []; if (L.length) return L[Math.floor(Math.random() * L.length)]; const o = QB[k] || []; const q = o[Math.floor(Math.random() * o.length)]; return q ? { q: q.q, o: q.o, a: q.a, h: '再想想看，關鍵在哪裡？', x: q.x, y: '' } : null };
  S(1);
  /* v565 卸島：先用雲霧幕蓋住，島上停止畫、放掉顯示晶片上的東西，等手機清一下，才開始蓋知識島第一頁 */
  if (window.__wyIsleRelease && !window.__wyNoIsle) { const zc = window.__wyZeroCover; window.__wyZeroCover = null; if (zc) ICV = zc.el; else if (window.wyZero) { const c = window.wyZero.makeCover('in'); c.st.zoom = 1; c.st.alpha = 1; c.el.style.opacity = '0'; c.el.style.transition = 'opacity 380ms ease-out'; requestAnimationFrame(() => { c.el.style.opacity = '1' }); ICV = c.el } else ICV = isleCoverIn(false); await sleep(zc ? 60 : 420); if (!(running && my === runId)) return; window.__wyIsleOff = 1; try { window.__wyIsleRelease() } catch (e) { } await sleep(zc ? 800 : 300); /* 卸完多給手機一點時間清理再開始蓋（隧道本來就在跑，不多等） */ if (!(running && my === runId)) return }
  // 開場
  const IN = !!window.__wyIsleOff; /* v565 YES:ZERO：從島上的大門進來，這頁從書庫裡開始（4.4 秒處），外觀那段不再演一次 */
  let f = await load('wy-mg-open.html?v=565' + (IN ? '&in=1' : ''), { drv: true, dimMs: 0, inMs: 900 }); if (!f) return;
  S(5); await drive(f, IN ? 4.4 : 0, 21.4); if (!(running && my === runId)) return;
  await intro(); if (!(running && my === runId)) return;
  // 轉盤＋抽 4 個場景（優先沒去過）
  const all = Object.keys(SCENES).filter(k => !FEST[k]).concat(festOn()); let seen = []; try { seen = JSON.parse(localStorage.getItem('wy-mg-seen') || '[]') } catch (e) { }
  let pool = all.filter(k => !seen.includes(k)); if (pool.length < 4) { seen = []; pool = all.slice() }
  const picks = (opt.picks && opt.picks.length) ? opt.picks.slice() : shuffle(pool).slice(0, 4);
  showSeals(false); { const wk = shuffle(all.filter(k => k !== picks[0])).slice(0, 9); wk.splice(Math.floor(Math.random() * 10), 0, picks[0]); await scrollPick(picks[0]) } if (!(running && my === runId)) return;
  for (let s = 0; s < picks.length; s++) {
    const k = picks[s];
    try { sfx && sfx.stop(5); sfx && sfx.sceneStop && sfx.sceneStop() } catch (e) { } /* v535 進場景後不再放開場神秘音樂 */
    f = await load(`wy-mg-s-${k}.html?v=561`, { label: '前往 ' + SCENES[k], drv: k === 'forest' }); if (!f) return; S(3); try { sfx && sfx.scene && sfx.scene(k) } catch (e) { }
    try { const d0 = f.contentDocument; ['q', 'tag'].forEach(id => { const e = d0.getElementById(id); if (e) e.style.display = 'none' }) } catch (e) { }
    sceneName(k);
    if (k === 'forest') { await drive(f, 0, 8.5, { skip: false }); }
    else { /* v532：跟影片一樣，場景先完整運鏡到哈姆太郎前，再出題 */ let it = 8; try { it = f.contentWindow.__mgIntro || 8 } catch (e) { } await waitScene(f, Math.min(20, it) + .3) }
    if (!(running && my === runId)) return;
    const Q = pickQ(k); const r = Q ? await askQ(Q, s === picks.length - 1) : { ok: true, miss: 0 }; if (!(running && my === runId)) return;
    if (r.dead) return failScreen(opt);
    seen.push(k); try { localStorage.setItem('wy-mg-seen', JSON.stringify(seen)) } catch (e) { }
    if (s < picks.length - 1) {
      clearCard(); showSeals(false);
      const nk = picks[s + 1]; const [pi, who] = PORTRAITS[s % 3]; const pk = s % 3;
      const say = portLine(seals === 1 ? 'last' : r.miss ? 'hint' : 'first', pk);
      try { sfx && sfx.sceneStop && sfx.sceneStop() } catch (e) { }
      f = await load(`wy-mg-stair.html?v=561&pi=${pi}&who=${encodeURIComponent(who)}&say=${encodeURIComponent(say)}&nx=${encodeURIComponent(SCENES[nk])}&bg=wy-mg-p-${k}.jpg&port=wy-mg-p-${nk}.jpg`, { drv: true }); if (!f) return;
      S(8); const dur = (() => { try { return f.contentWindow.__DUR || 9 } catch (e) { return 9 } })();
      /* v538：前面已經慢慢變暗，樓梯從暗處直接開始、跑快一點 */ await drive(f, 2.8, dur, { rate: 1.25 }); if (!(running && my === runId)) return; S(10);
    }
  }
  // 總決賽：羽毛筆寫答案
  clearCard(); showSeals(false);
  try { sfx && sfx.sceneStop && sfx.sceneStop() } catch (e) { }
  f = await load('wy-mg-fin.html?v=561', { drv: true, label: '最後一關' }); if (!f) return; S(14);
  const FQ = pickQ('final') || { q: FINAL.q, o: FINAL.o.map(t => t.replace(/^[ABC]\s*/, '')), a: FINAL.a, h: '再想想看', x: FINAL.x, y: '' };
  try { f.contentWindow.__fin = { q: FQ.q } } catch (e) { } /* 12-02：最後一關泡泡原本固定寫借據那題，和下方題目不同 */
  await drive(f, 0, 7.05, { skip: false }); if (!(running && my === runId)) return;
  try { const d = f.contentDocument; [0, 1, 2].forEach(i => { const c = d.getElementById('c' + i); if (c) { c.style.pointerEvents = 'none'; c.textContent = 'ABC'[i] + ' ' + FQ.o[i] } }) } catch (e) { }
  const rf = await askQ(FQ, true); if (!(running && my === runId)) return;
  if (rf.dead) return failScreen(opt);
  clearCard(); showSeals(false);
  try { f.contentWindow.__fin = { q: FQ.q, sel: FQ.a, line: rf.miss ? '想通了！星圖畫好，星光門要打開囉！' : '答對了！星圖畫好，星光門要打開囉！' } } catch (e) { }
  await drive(f, 7.6, 13.9, { skip: false }); if (!(running && my === runId)) return;
  // 星空大廳結尾：林律師短箋只有三個圓章都在才有；最後才出現成果卡
  const nm = (() => { try { return (document.getElementById('visitorName')?.value || '').trim() || '法律探險家' } catch (e) { return '法律探險家' } })();
  f = await load(`wy-mg-hall.html?v=561&nm=${encodeURIComponent(nm)}`, { drv: true }); if (!f) return; S(15);
  await drive(f, 0, seals === 3 ? 27.5 : 22); if (!(running && my === runId)) return;
  let first = false; try { first = !localStorage.getItem('wyMgCleared'); localStorage.setItem('wyMgCleared', '1') } catch (e) { }
  resultCard(opt, picks, first);
}

export function exit(silent) {
  if (!host) return; running = false; runId++; cancelAnimationFrame(raf);
  try { sfx && sfx.close() } catch (e) { }
  [...frameWrap.querySelectorAll('iframe')].forEach(kill); cur = null;
  const h = host; host = null;
  /* v565 卸島：先用雲霧幕蓋住，再還原島上；圖片全部讀回、送回顯示晶片、島上畫好幾格之後，幕才淡掉（不會空一下、不會少東西） */
  const isle = !!(window.__wyIsleReleased && window.__wyIsleReleased()) || !!window.__wyIsleOff; let cov = null; if (isle) { if (window.wyZero) { cov = window.wyZero.makeCover('out').el } else { cov = isleCoverIn(true); cov.style.transition = 'none'; cov.style.opacity = '1' } } if (ICV) { try { ICV.remove() } catch (e) { } ICV = null }
  mainRestore(); shareEnd(); OWN.forEach((S, w) => ownFree(w)); window.__wyMagicLoading = false; window.__wyMagicCovered = false; window.__wyMagicOn = false;
  if (isle) { (async () => { try { await (window.__wyIsleRestore && window.__wyIsleRestore()) } catch (e) { } if (window.__wyMagicOn) { try { cov.__api ? cov.__api.remove() : cov.remove() } catch (e) { } return } window.__wyIsleOff = 0; for (let i = 0; i < 4; i++) await new Promise(r => requestAnimationFrame(r)); try { h.remove() } catch (e) { } if (cov.__full) { try { await cov.__full() } catch (e) { } cov.__reveal() } else { cov.style.transition = 'opacity 450ms ease-out'; cov.style.opacity = '0'; setTimeout(() => { try { cov.remove() } catch (e) { } }, 520) } })() }
  /* v555：島上畫布恢復後，等島上先畫好兩格，才拿掉知識島的畫面（不會閃一下空白） */
  else requestAnimationFrame(() => requestAnimationFrame(() => { try { h.remove() } catch (e) { } }));
  try { if (window.__wyShadowOff) { window.__wyShadowOff = 0; const R = MR(); if (R) R.shadowMap.needsUpdate = true; window.wyLight && window.wyLight.refresh() } } catch (e) { }
  try { onExitCb && onExitCb() } catch (e) { }
}
/* v555 知識島閃退修正：在知識島裡時，島上畫面被整個蓋住、也不畫，
   它那張全螢幕畫布先縮到最小，把顯示記憶體讓出來；離開時恢復原本大小。島上的東西都還在，不用重新載入。 */
/* v556 B：知識島跟島上共用同一張畫布（遊戲公司的做法：同一個畫面換場景，不另開第二個 3D 畫面）。
   進知識島時記下島上畫布原本的設定；輪到哪一頁就畫那一頁；離開時全部還原，島上的東西都還在，不用重新載入 */
let SH = null;
const MR = () => window.__wyMain && window.__wyMain.renderer;
const OWN = new Map();
function ownHook(T) { const ED = T.EventDispatcher.prototype; if (ED.__wyOwn) return; ED.__wyOwn = 1; const a0 = ED.addEventListener;
  ED.addEventListener = function (t, l) { const w = window.__wyMgOwner; if (t === 'dispose' && w) { let S = OWN.get(w); if (!S) OWN.set(w, S = new Set()); S.add(this) } return a0.call(this, t, l) } }
/* 知識島各頁自己畫的圖（例如書本封面）是在那一頁裡做的，三維引擎認不出來，就不會照規則縮成最大 512；畫知識島的當下讓它認得 */
function realmFix() { const mk = (C, ok) => { if (!C || C.__wyHI) return; C.__wyHI = 1; try { Object.defineProperty(C, Symbol.hasInstance, { configurable: true, value(o) { if (Function.prototype[Symbol.hasInstance].call(C, o)) return true; return !!(window.__wyMgOwner && o && ok(o)) } }) } catch (e) { } };
  mk(window.HTMLCanvasElement, o => o.nodeType === 1 && o.nodeName === 'CANVAS'); mk(window.HTMLImageElement, o => o.nodeType === 1 && o.nodeName === 'IMG'); mk(window.ImageBitmap, o => Object.prototype.toString.call(o) === '[object ImageBitmap]') }
function ownFree(w) { const S = w && OWN.get(w); if (!S) return; OWN.delete(w); S.forEach(o => { try { o.dispose() } catch (e) { } }); S.clear() }
function shareBegin() {
  const R = MR(); if (!R || window.__wyNoShare) { window.__wyMgShare = false; return }
  const T = window.__wyMain.THREE; const v = R.getSize(new T.Vector2()); const c = new T.Color(); R.getClearColor(c);
  SH = { ac: R.autoClear, pr: R.getPixelRatio(), w: v.x, h: v.y, tm: R.toneMapping, tx: R.toneMappingExposure, cs: R.outputColorSpace, se: R.shadowMap.enabled, sty: R.shadowMap.type, sau: R.shadowMap.autoUpdate, cc: c.getHex(), ca: R.getClearAlpha(), mt: R.capabilities.maxTextureSize, ld: R.capabilities.logarithmicDepthBuffer, z: R.domElement.style.zIndex, pos: R.domElement.style.position, left: R.domElement.style.left, top: R.domElement.style.top, on: false };
  ownHook(T); realmFix(); window.__wyMgShare = true; window.__wyMgActive = null;
  window.__wyMgFit = (w, st) => { if (window.__wyMgActive !== w || !SH) return; const R = MR(); const f = w.frameElement; if (!f) return; const r = f.getBoundingClientRect(); if (!(r.width > 1)) return;
    const cw = innerWidth, ch = innerHeight; let pr = (st.w * st.pr) / r.width; pr = Math.max(.5, Math.min(3, pr));
    if (Math.abs(R.getPixelRatio() - pr) > .02) { R.setPixelRatio(pr); R.setSize(cw, ch, false) }
    const full = r.left < .5 && r.top < .5 && r.width > cw - .5 && r.height > ch - .5;
    if (full) { R.setScissorTest(false); R.setViewport(0, 0, cw, ch) } else { const y = ch - r.bottom; R.setViewport(r.left, y, r.width, r.height); R.setScissor(r.left, y, r.width, r.height); R.setScissorTest(true) } };
}
function shareOn() { /* 畫布移到島上按鈕上面、知識島畫面下面；不在知識島畫面範圍的地方塗成深色 */
  const R = MR(); if (!SH || SH.on || !R) return; SH.on = true; R.capabilities.maxTextureSize = Math.min(SH.mt, window.__wyMgCap || 512); /* 島上已停畫，之後送進顯示卡的圖一律照知識島原本規則最大 512 */ const d = R.domElement.style; SH.bg = d.background; d.background = '#060A20'; d.position = 'fixed'; d.left = '0'; d.top = '0'; d.zIndex = '8799';
  try { R.setScissorTest(false); R.setRenderTarget(null); R.setClearColor(0x060A20, 1); R.clear() } catch (e) { } }
/* 換頁時拍下目前畫面（只取知識島畫面那一塊），當作換場的過場圖 */
function shareSnap(o) { return new Promise(res => { let done = false; const fin = v => { if (done) return; done = true; window.__wyMgSnapReq = null; res(v) };
  window.__wyMgSnapReq = c => { try { const r = o.getBoundingClientRect(); const R = MR(); const pr = R.getPixelRatio(); const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(r.width * pr)); cv.height = Math.max(1, Math.round(r.height * pr)); cv.getContext('2d').drawImage(c, Math.round(r.left * pr), Math.round(r.top * pr), cv.width, cv.height, 0, 0, cv.width, cv.height); fin(cv.toDataURL('image/jpeg', .82)) } catch (e) { fin(null) } };
  setTimeout(() => { if (!done) try { o.contentWindow.__wySnapNow && o.contentWindow.__wySnapNow() } catch (e) { } }, 60); setTimeout(() => fin(null), 600) }) }
/* 第一次進知識島：先蓋一張島上當下的畫面，再把同一張畫布換成知識島、這張慢慢淡掉（跟原本一樣是淡入，不變暗不縮小） */
/* v565 卸島：雲霧色的全畫面幕（之後換成 YES:ZERO 轉場），幕後放掉島上、準備知識島 */
const ISLE_BG = 'radial-gradient(circle at 50% 50%,#fff8e6,#fbe9c4 55%,#f0dcc0)';
let ICV = null;
function isleCoverIn(top) { const d = document.createElement('div'); d.style.cssText = `position:fixed;inset:0;z-index:${top ? 2147483000 : 8};pointer-events:${top ? 'auto' : 'none'};background:${ISLE_BG};opacity:0;transition:opacity 380ms ease-out`; (top ? document.body : (host || document.body)).appendChild(d); requestAnimationFrame(() => { d.style.opacity = '1' }); return d }
async function islandCover() { if (ICV) { const d = ICV; ICV = null; return d } try { (window.__wyBC || (() => { }))('cover snap'); const u = window.__wyMain.snap && await window.__wyMain.snap(); (window.__wyBC || (() => { }))('cover ' + (u ? Math.round(u.length / 1024) + 'KB' : 'none')); if (!u || !host) return null; const d = document.createElement('div'); d.style.cssText = `position:fixed;inset:0;z-index:8;pointer-events:none;background:url(${u}) center/100% 100% no-repeat`; host.appendChild(d); return d } catch (e) { return null } }
function shareEnd() {
  const R = MR(); /* v564 島上的設定（色調、圖片上限）全部還原之後，才把節日裝飾送回顯示晶片、準備好畫法，最後丟掉知識島留著的畫法 */ const fin = () => { try { window.__wyFestRestore && window.__wyFestRestore() } catch (e) { } try { R && R.__wyFlushPrograms && R.__wyFlushPrograms() } catch (e) { } }; window.__wyMgShare = false; window.__wyMgActive = null; window.__wyMgFit = null; if (!SH || !R) { SH = null; fin(); return } const s = SH; SH = null;
  try { R.setRenderTarget(null); R.setScissorTest(false); R.toneMapping = s.tm; R.toneMappingExposure = s.tx; R.outputColorSpace = s.cs; R.shadowMap.enabled = s.se; R.shadowMap.type = s.sty; R.shadowMap.autoUpdate = s.sau; R.setClearColor(s.cc, s.ca); R.autoClear = s.ac; R.capabilities.maxTextureSize = s.mt; R.capabilities.logarithmicDepthBuffer = s.ld; R.setPixelRatio(s.pr); R.setSize(s.w, s.h, false); R.setViewport(0, 0, s.w, s.h) } catch (e) { }
  const d = R.domElement.style; if (s.on) d.background = s.bg || ''; d.zIndex = s.z; d.position = s.pos; d.left = s.left; d.top = s.top; try { window.dispatchEvent(new Event('resize')) } catch (e) { } fin() }
let mainSaved = null, shrinkIv = 0;
function mainShrinkWhenCovered() {
  clearInterval(shrinkIv);
  shrinkIv = setInterval(() => {
    if (!host) { clearInterval(shrinkIv); return }
    const f = frameWrap && frameWrap.querySelector('iframe');
    if (!f || !window.__wyMagicCovered) return;
    clearInterval(shrinkIv);
    try { const R = window.__wyMain && window.__wyMain.renderer; if (!R || mainSaved) return; const T = window.__wyMain.THREE; const v = R.getSize(new T.Vector2()); mainSaved = { pr: R.getPixelRatio(), w: v.x, h: v.y }; R.setPixelRatio(1); R.setSize(1, 1, false) } catch (e) { mainSaved = null }
  }, 150);
}
function mainRestore() {
  clearInterval(shrinkIv);
  if (!mainSaved) return; const s = mainSaved; mainSaved = null;
  try { const R = window.__wyMain.renderer; R.setPixelRatio(s.pr); R.setSize(s.w, s.h, false); window.dispatchEvent(new Event('resize')) } catch (e) { }
}

export function startMagic(opt = {}) {
  if (host) return;
  /* 12-07 省記憶體：進知識島時，島上合併前的舊零件先放掉；島上影子圖在知識島裡用不到，先收起來（出來時重畫一次，畫面一樣） */
  try { window.__wyFreezeMerged && window.__wyFreezeMerged() } catch (e) { }
  try { const S = window.__wyMain && window.__wyMain.scene; if (S) S.traverse(o => { if (o.isLight && o.castShadow && o.shadow && o.shadow.map) { o.shadow.map.dispose(); o.shadow.map = null; window.__wyShadowOff = 1 } }) } catch (e) { } onExitCb = opt.onExit || null; window.__wyMagicLoading = true; window.__wyMagicCovered = false; window.__wyMagicOn = true; (window.__wyBC||(()=>{}))('mg start dpr' + devicePixelRatio + ' ' + innerWidth + 'x' + innerHeight); shareBegin(); (window.__wyBC||(()=>{}))('share ' + !!window.__wyMgShare); if (!window.__wyMgShare) mainShrinkWhenCovered();
  run(opt).catch((e) => { console.error('magic', e); try { (window.__wyBC || (() => { }))('ERR ' + String(e && (e.message || e)).slice(0, 80)) } catch (x) { } exit() });
}
