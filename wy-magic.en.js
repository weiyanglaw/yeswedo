// v526 魔法律有法度（法律知識島室內）第一版
// 一次只開一頁場景（iframe），換頁時先等新頁畫好再淡入、舊頁立刻釋放；島上畫面暫停不畫
// 流程：開場（Prince Hamlet三句）→ Star Wheel → 4 個魔法場景答題（中間樓梯轉場＋肖像畫）→ 最後一題（羽毛筆）→ 星空大廳結尾
const SHORT = { forest: 'Blossom Path', beach: 'Sunset', ice: 'Crystal Castle', cake: 'Cake Market', rainbow: 'Rainbow Falls', gear: 'Clockwork Tower', undersea: 'Undersea Library', potion: 'Potion Lab', observ: 'Star Observatory', skytower: 'Sky Tower', western: 'Wild West Town', ruins: 'Bamboo Sanctuary', train: 'Starlight Express', toyshop: 'Clockwork Toy Shop', mirror: 'Hall of Mirrors', balloon: 'Balloon Harbor', fcny: 'Lunar New Year', fval: 'Valentine’s Day', fduan: 'Dragon Boat Festival', fqixi: 'Qixi Festival', fmoon: 'Mid-Autumn Festival', fxmas: 'Christmas' };
const SCENES = {
  forest: 'Blossom Path', beach: 'Sunset', ice: 'Crystal Castle', cake: 'Cake Market', rainbow: 'Rainbow Falls',
  gear: 'Clockwork Tower', undersea: 'Undersea Library', potion: 'Potion Lab', observ: 'Star Observatory',
  skytower: 'Sky Tower', western: 'Wild West Town', ruins: 'Bamboo Sanctuary', train: 'Starlight Express', toyshop: 'Clockwork Toy Shop', mirror: 'Hall of Mirrors', balloon: 'Balloon Harbor',
  fcny: 'Lunar New Year', fval: 'Valentine’s Day', fduan: 'Dragon Boat Festival', fqixi: 'Qixi Festival', fmoon: 'Mid-Autumn Festival', fxmas: 'Christmas',
};
/* 11-30 v532：節慶場景只在節日期間出現（跟 wy-fest.en.js 同一套日期：window.wyFest） */
const FEST = { fcny: 'cny', fval: 'val', fduan: 'duan', fqixi: 'qixi', fmoon: 'moon', fxmas: 'xmas' };
const QKEY = { skytower: 'tower', western: 'west', toyshop: 'toy', fcny: 'cny', fval: 'val', fduan: 'dragon', fqixi: 'qixi', fmoon: 'moon', fxmas: 'xmas' };
const festOn = () => { const L = String(window.wyFest || '').split(',').filter(Boolean); return Object.keys(FEST).filter(k => L.includes(FEST[k])) };
// 題庫：q 題目、o 三個選項、a 正確答案、x 說明（法條已查證）
const QB = {}; const QB_ZH = {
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
const FINAL = { q: 'A friend borrowed money with no IOU and won’t repay. Can you get it back?', o: ['A No. Without an IOU there’s no proof', 'B Yes. Transfers and messages can prove it', 'C Only if the amount is large enough'], a: 1, x: 'A loan doesn’t need an IOU. Transfer records, messages and witnesses can all prove it.' };
const PORTRAITS = [[0, 'Attorney Pochun Lin'], [1, 'Professor Dream'], [3, 'Captain Payday']]; /* 12-09 陳老闆定案：樓梯門口台詞跟下一關有關，每關三人各一句（林律師／夢奇奇飼養者／薪水掌門人），依出場順序輪流 */ const NEXT_LINES = {"balloon": ["Next stop: the harbor, by balloon!", "We’re lifting off. Hold on tight!", "One balloon ride, every view included."], "beach": ["夕陽很美，慢慢欣賞再出發。", "夕陽在等您，記得拍照打卡！", "夕陽不用錢，看越久越划算。"], "cake": ["Cake Market到了，甜點挑一個。", "蛋糕好香，我先拍一張再吃！", "吃甜的會開心，這筆不算浪費。"], "fcny": ["Happy New Year! Red envelopes ahead!", "New Year! Let’s go wish everyone luck!", "New year, fresh page in the ledger."], "fduan": ["端午到了，記得吃粽子。", "龍舟要開了，快上船！", "粽子我包好了，一顆都沒少。"], "fmoon": ["月亮很圓，下一關好好賞月。", "中秋烤肉香，我聞到了！", "月圓了，月餅我請，帳我記。"], "forest": ["Take the blossom path slowly.", "So pretty. That’s my new wallpaper!", "Flowers all the way. Worth every step."], "fqixi": ["七夕到了，好的約定要守住。", "鵲橋搭好了，過去看看！", "七夕的心意，不用算成本。"], "fval": ["Valentine’s Day! Time to say thanks.", "Happy Valentine’s! A heart for you!", "The thought counts, not the price tag."], "fxmas": ["Santa says there’s a surprise tonight.", "The tree is so bright. Make a wish!", "Christmas gift list: checked twice."], "gear": ["鐘塔到了，時間是證據之一。", "齒輪轉起來了，跟上節奏！", "時間就是成本，我們準時出發。"], "ice": ["Crystal Castle ahead. It’s slippery!", "The ice sparkles like diamonds!", "It’s freezing in there. Scarves on!"], "mirror": ["鏡子不說謊，證據也一樣。", "魔鏡亮晶晶，我要照一下！", "鏡子照得清楚，帳也要清楚。"], "observ": ["Under the stars, everything gets clearer.", "Look up. The stars are out!", "Stars? Countless. Books? All counted."], "potion": ["實驗室到了，先看說明再動手。", "藥水會冒泡，好好玩喔！", "藥水別亂喝，先看成分表。"], "rainbow": ["Through the falls, the rainbow is waiting.", "A rainbow! I get three wishes!", "Seven colors, not one missing."], "ruins": ["Quiet bamboo grove. Good for thinking.", "So quiet in here. Shh, tiptoe.", "Bamboo grows notch by notch. So do profits."], "skytower": ["Sky Tower到了，視野很好。", "好高喔！我要拍雲朵自拍！", "Sky Tower，租金我先不問。"], "toyshop": ["Toy shop’s open. Bring your inner child!", "So many toys! I want to try them all!", "Toy shop. Budget set before we go in."], "train": ["列車準點，下一站星空。", "列車要出發了，車票拿好！", "車票我買好了，收據也留著。"], "undersea": ["The Undersea Library awaits!", "So pretty down here. A fish just swam by!", "Undersea Library. Take your time choosing."], "western": ["騎上馬，下一站Wild West Town！", "Wild West Town！我想戴牛仔帽！", "小鎮物價實在，我很喜歡。"]};
const SAY_OK = { 0: 'Well answered! That’s exactly the point.', 1: 'Correct! The next stage is just ahead~', 3: 'I did the math. Full marks!' };
const SAY_NG = { 0: 'No worries. Just remember the key point.', 1: 'So close! You’ve got the next one~', 3: 'Remember this one and you’re ahead next time!' };
const FOOT = 'Each case depends on its own facts｜LINE @wylaw';

let host, frameWrap, cur = null, raf = 0, sfx = null, running = false, runId = 0, onExitCb = null;
const $ = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };
const S = (n) => { try { sfx && sfx.play(n) } catch (e) { } };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function geom() {
  const W = innerWidth, H = innerHeight; let VW = 1080; let VH = Math.round(VW * H / W);
  let sc = W / VW, ox = 0;
  if (window.WY_DESK && W > H * 1.05 && window.__wyMgLand !== 0) { VH = 1350; VW = Math.round(1350 * W / H); sc = H / VH } /* 12-16 陳老闆：電腦版知識島改橫畫面（只電腦） */
  else if (VH < 1350) { VH = 1350; sc = H / VH; ox = (W - VW * sc) / 2 }
  const pr = Math.max(.5, Math.min(1, (devicePixelRatio || 1) * sc * .9)) * ((window.__wyMgPrK && !(window.__wyMgPrKeep || []).some(k => String(window.__wyMgCurUrl || '').includes('wy-mg-s-' + k + '.'))) ? window.__wyMgPrK : 1); /* v567 陳老闆 12-09：手機降解析度，看得出差別的關卡列在 __wyMgPrKeep 維持原畫質 */
  return { VW, VH, sc, ox, pr };
}
function place(el) { const g = geom(); Object.assign(el.style, { position: 'absolute', left: g.ox + 'px', top: '0', width: g.VW + 'px', height: g.VH + 'px', transform: `scale(${g.sc})`, transformOrigin: '0 0', border: '0' }) }

// 載入一頁；等它第一次畫好才淡入，舊頁立刻釋放
// v538（陳老闆 12-02）：換場不再定格。上一個畫面慢慢變暗、背後載下一場；載好、準備好才從暗慢慢變亮。
const VEIL_CSS = `#wyMagic .wymg-veil{position:absolute;inset:0;overflow:hidden;background:#060A20;z-index:4;pointer-events:none}
#wyMagic .wymg-veil img{position:absolute}
#wyMagic .wymg-veil .dk{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 42%,rgba(20,26,70,.55),rgba(4,6,20,.96) 70%);opacity:0;transition:opacity .6s ease-in-out}
#wyMagic .wymg-veil .lb{position:absolute;left:0;right:0;top:46%;text-align:center;font:800 17px WYRound,'Noto Sans TC',sans-serif;color:#FFE9A8;letter-spacing:4px;text-shadow:0 0 12px #F3C96A99;opacity:0;transition:opacity .45s ease .2s}
#wyMagic .wymg-veil .lb small{display:block;font-size:12px;letter-spacing:6px;color:#F3D27Acc;margin-bottom:6px}
#wyMagic .wymg-veil .sp{position:absolute;width:6px;height:6px;border-radius:50%;background:#FFE9A8;box-shadow:0 0 10px 3px #F3C96A;opacity:0;animation:wymgTw 2.4s ease-in-out infinite}
@keyframes wymgTw{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:.9;transform:scale(1)}}`;
let veilCss = false;
/* v567 預抓下一關：只把檔案下載進瀏覽器快取（不建場景、不送顯示卡，記憶體不增加），等本關淡入完才開始抓 */
const frameUrl = (url) => { const g = geom(); return url + (url.includes('?') ? '&' : '?') + `w=${g.VW}&h=${g.VH}&pr=${g.pr.toFixed(2)}&hold=1` };
const PF = new Set();
let pfPend = 0; /* 12-14：下一關還在下載的檔案數；0＝準備好 */
/* 12-27 陳老闆（抽到齒輪鐘塔後變暗等 5、6 秒）：根因＝這一頁要用的預畫圖（齒輪鐘塔約 1.5MB）到進場那一刻才開始下載。預先下載某一頁時，連同它要用的預畫圖一起先抓 */
function wybPre(u) { try { const m = /(wy-mg-[^/?]+?)\.html/.exec(u); if (!m) return; const j = 'wyb-' + m[1] + '.json?v=958'; if (PF.has(j)) return; PF.add(j); fetch(j, { credentials: 'same-origin' }).then(r => r.ok ? r.json() : null).then(M => { if (!M) return; prefetch(Object.values(M).filter(v => typeof v === 'string' && v[0] === '@' && v.indexOf('.') > 0).map(v => 'wybi-' + v.slice(1)), 0) }).catch(() => { }) } catch (e) { } }
function prefetch(list, delay = 2500) { pfPend++; setTimeout(() => { try { for (const u of list) { if (!u || PF.has(u) || /^(https?:)?\/\//.test(u)) continue; PF.add(u); pfPend++; try { fetch(u, { credentials: 'same-origin' }).finally(() => { pfPend = Math.max(0, pfPend - 1) }).then(r => { if (!r.ok) return; if (/\.html(\?|$)/.test(u)) return r.text().then(t => { const refs = new Set(); t.replace(/(?:src|href)=["']([^"'#:]+\.(?:js|jpg|png|webp|css|json)(?:\?[^"']*)?)["']|from\s*["'](\.\/[^"']+)["']|import\(\s*["'](\.\/[^"']+)["']\s*\)/g, (m, a, b, c) => { refs.add((a || b || c).replace(/^\.\//, '')); return m }); prefetch([...refs], 0); wybPre(u) }); return r.arrayBuffer() }).catch(() => { }) } catch (e) { pfPend = Math.max(0, pfPend - 1) } } } finally { pfPend = Math.max(0, pfPend - 1) } }, delay) }
function veil(snapSrc, label, zin) {
  if (!veilCss) { veilCss = true; const st = document.createElement('style'); st.textContent = VEIL_CSS; host.appendChild(st) }
  const v = document.createElement('div'); v.className = 'wymg-veil';
  if (snapSrc) { /* 12-02 修正：上一個畫面的截圖原本縮放中心算錯，手機上會跑到右下角露出一塊；改成外面包一層，裡面照原位置擺 */ const zw = document.createElement('div'); zw.style.cssText = zin ? 'position:absolute;inset:0;transform-origin:50% 40%;transition:transform 4s cubic-bezier(.45,0,.2,1)' : 'position:absolute;inset:0;transform-origin:50% 45%;transition:transform 9s cubic-bezier(.2,.6,.3,1)'; const im = new Image(); im.src = snapSrc; place(im); im.style.transition = 'none'; zw.appendChild(im); v.appendChild(zw); requestAnimationFrame(() => requestAnimationFrame(() => { zw.style.transform = zin ? 'scale(1.6)' : 'scale(1.06)' })) }
  const dk = document.createElement('div'); dk.className = 'dk'; v.appendChild(dk);
  const shNo = !snapSrc && window.__wyMgShare; /* 共用畫布拍不到時：島上畫布會停在上一個畫面，蓋一層慢慢變暗，跟有截圖時一樣，不出現Loading */
  if (shNo) v.style.background = 'transparent';
  else if (!snapSrc) dk.style.transition = 'none', dk.style.opacity = '1';
  if (zin) dk.style.transition = 'opacity 3.2s ease-in .6s';
  const lb = document.createElement('div'); lb.className = 'lb'; if (label || (!snapSrc && !shNo)) { lb.innerHTML = '<small>Hall of Wisdom</small>' + esc(label || 'Loading'); v.appendChild(lb) }
  for (let i = 0; i < 9; i++) { const sp = document.createElement('i'); sp.className = 'sp'; sp.style.left = (12 + Math.random() * 76) + '%'; sp.style.top = (18 + Math.random() * 60) + '%'; sp.style.animationDelay = (i * .31).toFixed(2) + 's'; v.appendChild(sp) }
  frameWrap.appendChild(v);
  requestAnimationFrame(() => requestAnimationFrame(() => { dk.style.opacity = '1'; lb.style.opacity = '1' }));
  return v;
}
// 載入一頁：上一頁慢慢變暗（至少 dimMs），新的一頁在背後載好、先準備好（不會一進去就卡），再慢慢變亮
async function load(url, { label = '', drv = false, dimMs = 700, inMs = 600, door = null } = {}) { /* v567 陳老闆 12-09：關卡之間的深色等待縮短（最少 0.7 秒＋淡出 0.6 秒；其餘只等真正需要的載入與準備） */ const my = runId; /* 12-02：每一局有自己的編號，舊的一局不會跑出來搶畫面（原本重新開始時，上一局可能還在跑，會跳出兩個題目） */
  /* v535 記憶體：先關上一場再載下一場，手機不會同時撐兩個 3D 場景 */
  let snapSrc = null;
  if (cur) { const o = cur; cur = null;
    if (window.__wyMgShare) snapSrc = await shareSnap(o);
    else try { const c = o.contentDocument && o.contentDocument.querySelector('canvas'); if (c) snapSrc = c.toDataURL('image/jpeg', .82) } catch (e) { snapSrc = null }
    if (window.__wyMgShare) window.__wyMgActive = null;
    kill(o) }
  /* v555 陳老闆：進知識島跟其他建築一樣，不要變暗、縮小、Loading。第一頁在背後準備時，島上畫面照常在動，準備好直接淡入 */
  const first = !snapSrc && !!window.__wyMagicLoading; let zin = false;
  /* 12-09 陳老闆：樓梯到門口後由門邊角色接手（講話、推門、光），上一頁在講話時關掉、清完才建下一關 */ const dv = (door && snapSrc) ? doorTalk(snapSrc, door) : null; if (dv) { dimMs = 0; window.__wyDoorT = { arrive: door.at || performance.now(), talk: performance.now() }; await sleep(window.__wySeqMs || 600); await new Promise(r => (window.requestIdleCallback || setTimeout)(r, { timeout: 400 })); await dv.typed(); (window.__wyBC||(()=>{}))('door typed'); window.__wyDoorT.build = performance.now(); /* 12-10 陳老闆：不要等太久 → 台詞一打完（角色做動作、等開門那約 2 秒）就在背後開始建下一關（原本：門開了才開始建下一關：講話、點一下、按住的反應都不受建場景影響；推門、鏡頭、光都在顯示晶片上跑，建場景時照樣在動 */ if (!(running && my === runId)) { dv.el.remove(); return null } }
  const t0 = performance.now(); const vl = dv ? dv.el : first ? (() => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;pointer-events:none'; frameWrap.appendChild(d); return d })() : veil(snapSrc, label, zin);
  if (first) { dimMs = 0; try { host.style.background = 'transparent' } catch (e) { } }
  /* 12-07 陳老闆：知識島各頁的圖縮一半（最大 256）；有細線圓盤、書架的頁維持 512 */
  window.__wyMgCap = 512; /* 12-07：顯示晶片上限維持 512；各頁的圖在 wy-three-cap 逐張決定縮成 256 或保留 512 */
  try { const R = MR(); if (R && SH && SH.on) R.capabilities.maxTextureSize = Math.min(SH.mt, window.__wyMgCap) } catch (e) { }
  window.__wyMgCurUrl = url; const g = geom(); const f = document.createElement('iframe');
  f.src = frameUrl(url); (window.__wyBC||(()=>{}))('load ' + url.split('?')[0].replace('wy-mg-', '') + ' ' + g.VW + 'x' + g.VH + ' pr' + g.pr.toFixed(2));
  f.setAttribute('allow', 'autoplay'); place(f); f.style.pointerEvents = 'none'; /* 13:4x 主線（陳老闆 iPhone：進月台後鏡頭運鏡完全沒有、直接定住）：根因＝新的一頁在載入畫面底下準備時（透明但在最上層），手指點一下就會觸發該頁的「點一下跳過運鏡」，等很久時一定會點 → 運鏡直接跳到終點。準備期間不接手指，輪到它顯示時才接 */ f.style.opacity = '0'; f.style.position = 'absolute'; f.style.zIndex = '3'; f.style.transition = 'none'; frameWrap.appendChild(f); /* 12-02 新的一頁放在黑幕下面準備（手機有時會讓還沒顯示的畫面露出一角），要開始時改成黑幕慢慢淡掉 */
  await new Promise((res) => { const t1 = performance.now(); const ck = () => { try { if (f.contentWindow && f.contentWindow.__done) return res() } catch (e) { } if (performance.now() - t1 > 60000) return res(); setTimeout(ck, 120) }; f.addEventListener('load', () => { (window.__wyBC||(()=>{}))('html in'); ck() }, { once: true }) });
  if (!(running && my === runId)) { kill(f); vl.remove(); return null }
  (window.__wyBC||(()=>{}))('loaded'); try { const T = f.contentWindow.__mgT; if (T) (window.__wyBC||(()=>{}))('  頁內：開始 ' + (T.t0 / 1000).toFixed(1) + ' 秒｜準備畫法 ' + (T.cMs / 1000).toFixed(1) + ' 秒／' + T.cN + ' 次（最長 ' + (T.cMax / 1000).toFixed(1) + '）｜共 ' + (f.contentWindow.performance.now() / 1000).toFixed(1) + ' 秒') } catch (e) { }
  // 背後先暖機：自己會動的場景讓它畫幾格，跟著時間走的頁由這裡推幾格（時間停住，畫面不會先跑掉）
  try { const w = f.contentWindow; if (drv && typeof w.__frame === 'function') { for (let i = 0; i < 14 && (running && my === runId); i++) { try { w.__frame(i < 8 ? (w.__wyWarmT || 0) : 0) } catch (e) { } await sleep(16) } /* 12-02 花徑：先用最後的樣子合併，整段都少畫很多次 */ } else { const tw = performance.now(); while ((running && my === runId) && performance.now() - tw < 1500 && !w.__wyInstInfo) await sleep(60) } const tc = performance.now(); const tick = async () => { if (drv && typeof w.__frame === 'function') { try { w.__frame(0) } catch (e) { } await sleep(40) } else await sleep(60) }; /* 12-02：跟著時間走的頁（樓梯、Final stage、結尾、花徑）也要等畫法和圖片準備好才開始，原本沒等到，一開始會停一下 */ while ((running && my === runId) && performance.now() - tc < 2500 && w.__wyWarmDone === false) await tick(); const tu = performance.now(); while ((running && my === runId) && performance.now() - tu < 5000 && w.__wyHold && !w.__wyUpDone && w.__wyInstInfo) await tick() } catch (e) { }
  const left = dimMs - (performance.now() - t0); if (left > 0) await sleep(left);
  if (dv && (running && my === runId)) { try { window.__wyDoorT.loaded = performance.now() } catch (e) { } (window.__wyBC||(()=>{}))('door wait'); await dv.ready(); (window.__wyBC||(()=>{}))('door open'); try { await dv.burst() } catch (e) { } (window.__wyBC||(()=>{}))('door burst'); inMs = 1000 } /* 門口：角色講完、門開成一片光、下一關也準備好，光才淡成下一關 */
  if (!(running && my === runId)) { kill(f); vl.remove(); return null }
  cur = f; (window.__wyBC||(()=>{}))('active');
  let isl = null;
  /* v565 YES:ZERO：「0」畫滿才張開 */ if (first && ICV && ICV.__full) { try { await ICV.__full() } catch (e) { } }
  if (!(running && my === runId)) { cur = null; kill(f); vl.remove(); return null }
  let ws = 0; { const tw = Date.now(); try { while ((running && my === runId) && (f.contentWindow.__wyTexPend || 0) > 0 && Date.now() - tw < 8000) await sleep(50) } catch (e) { } ws = Date.now() - tw; if (ws > 30) (window.__wyBC||(()=>{}))('tex wait ' + (ws / 1000).toFixed(1) + 's' + ((f.contentWindow && f.contentWindow.__wyTexPend) ? ' 仍缺' + f.contentWindow.__wyTexPend : '')) } if (ws > 30) { try { const n = f.contentWindow.__wyTexRefresh && f.contentWindow.__wyTexRefresh(); if (n) (window.__wyBC||(()=>{}))('tex up ' + n) } catch (e) { } } /* 12-26 陳老闆（冰晶城堡一開始 Logo 是黑的）：場景裡的 Logo 等圖檔都載好才露出，不會先黑一下；最多等 8 秒（用 Date.now，不受關卡暫停時間影響） */
  /* 12-26 陳老闆（第一關冰晶城堡：鏡頭沒先帶到 Logo、直接就定位）：原本在「0」還沒畫滿前就放行，運鏡在 0 底下先跑完，等 0 時手指一點也會直接跳到終點 → 0 畫滿、真的要顯示時才放行 */
  if (!(running && my === runId)) { cur = null; kill(f); vl.remove(); return null }
  try { f.contentWindow.__wyHold = false } catch (e) { } /* 12-26：光／0 還在淡出時的點擊不算「跳過運鏡」，淡完才接手指 */ setTimeout(() => { try { if (cur === f) f.style.pointerEvents = '' } catch (e) { } }, Math.max(inMs, 700) + 200);
  if (window.__wyMgShare) { if (first) isl = await islandCover(); if (!(running && my === runId)) { try { isl && isl.remove() } catch (e) { } cur = null; kill(f); vl.remove(); return null } window.__wyMgActive = f.contentWindow; shareOn(); try { const w = f.contentWindow; if (typeof w.__frame === 'function') w.__frame(0) } catch (e) { } if (first) window.__wyMagicLoading = false } /* 輪到這一頁時馬上畫第一格，畫面不會空一下 */
  if (first && !isl && ICV) { isl = ICV; ICV = null }
  if (first) { f.style.transition = 'opacity 700ms ease-out'; requestAnimationFrame(() => { f.style.opacity = '1'; if (isl) { if (isl.__reveal) isl.__reveal(); else { isl.style.transition = 'opacity 700ms ease-out'; isl.style.opacity = '0' } } }); setTimeout(() => { try { isl && isl.remove() } catch (e) { } try { if (!window.__wyMgShare) host.style.background = '' } catch (e) { } window.__wyMagicLoading = false; window.__wyMagicCovered = true; /* v564 安全版 B：知識島完全蓋住島上之後，才放掉節日裝飾在顯示晶片上的東西 */ try { window.__wyFestRelease && window.__wyFestRelease() } catch (e) { } }, 800) }
  else f.style.opacity = '1';
  requestAnimationFrame(() => { vl.style.transition = `opacity ${inMs}ms ease-out`; vl.style.opacity = '0' });
  setTimeout(() => { try { dv && dv.stopPrism() } catch (e) { } try { vl.remove() } catch (e) { } }, inMs + 150);
  if (dv) { try { window.__wyDoorT.fade = performance.now() } catch (e) { } await sleep(inMs); try { window.__wyDoorT.shown = performance.now() } catch (e) { } } /* 光淡完，場景名稱才浮出來 */
  return f;
}
/* 12-09 陳老闆：樓梯走到門口 → Q 版角色（全身、會眨眼點頭）站在門邊，用知識島原本的對話框講一句（打字）
   → 角色轉身推門，門裡只有光（不放預覽照片）→ 鏡頭慢慢穿過門口進光裡 → 下一關準備好，光淡成場景 → 場景名稱浮出
   上一頁（樓梯）在角色講話時就關掉、清完，才開始建下一關（兩頁不同時佔記憶體） */
const DOOR_CSS = `#wyMagic .wymg-door{position:absolute;inset:0;overflow:hidden;background:#060A20;z-index:4;pointer-events:none;will-change:opacity}/* 12-18 陳老闆（光稜最後定住 5～6 秒）：光淡成下一關交給顯示晶片做，下一關開始時手機再忙也照樣淡出，不會停在最後一格 */
#wyMagic .wymg-door .stg{position:absolute;overflow:hidden}
#wyMagic .wymg-door .zw{position:absolute;inset:0}
#wyMagic .wymg-door .bg{position:absolute;left:0;top:0;width:100%;height:100%}
#wyMagic .wymg-door .op{position:absolute;overflow:hidden;perspective:1400px;background:radial-gradient(ellipse at 50% 62%,#FFFFFF 0,#FFF8E2 30%,#FFE6A6 62%,#F2C86E 100%)}
#wyMagic .wymg-door .op .lf{position:absolute;top:0;height:100%;width:50%;background-repeat:no-repeat;backface-visibility:hidden;transition:transform .8s cubic-bezier(.4,0,.3,1),filter .8s}
#wyMagic .wymg-door .op .lf.l{left:0;transform-origin:0 50%}#wyMagic .wymg-door .op .lf.r{right:0;transform-origin:100% 50%}
#wyMagic .wymg-door .op.open .lf.l{transform:rotateY(78deg);filter:brightness(.55)}#wyMagic .wymg-door .op.open .lf.r{transform:rotateY(-78deg);filter:brightness(.55)}
#wyMagic .wymg-door .op .rays{position:absolute;inset:-20%;background:repeating-conic-gradient(from 0deg at 50% 70%,rgba(255,255,255,.0) 0 7deg,rgba(255,255,255,.55) 9deg,rgba(255,255,255,0) 12deg);opacity:0;transition:opacity .6s;animation:wydSpin 9s linear infinite}
#wyMagic .wymg-door .op.open .rays{opacity:.8}
@keyframes wydSpin{to{transform:rotate(360deg)}}
#wyMagic .wymg-door .ch{position:absolute;background-repeat:no-repeat;background-size:400% 600%;transform-origin:37.5% 89%;transition:left .55s cubic-bezier(.4,0,.3,1)}
#wyMagic .wymg-door .chb{position:absolute;inset:0;transform-origin:37.5% 89%;animation:wydIn .45s cubic-bezier(.3,1.5,.5,1) both}
#wyMagic .wymg-door .chb>i{position:absolute;inset:0;background-repeat:no-repeat;background-size:400% 600%;animation:wydBob 1.5s ease-in-out infinite alternate}
@keyframes wydIn{from{transform:scale(.2);opacity:0}to{transform:none;opacity:1}}
@keyframes wydBob{from{transform:translateY(0) scaleY(1)}to{transform:translateY(-1.8%) scaleY(1.012)}}
#wyMagic .wymg-door .sh{position:absolute;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.38),rgba(0,0,0,0));animation:wydSh .45s ease-out both}
@keyframes wydSh{from{opacity:0;transform:scale(.3)}}
#wyMagic .wymg-door .flood{position:absolute;inset:-10%;opacity:0;transition:opacity .45s ease-in .35s;background:radial-gradient(circle at var(--x,50%) var(--y,55%),#FFFFFF 0,#FFF9E8 28%,#FFEDBE 58%,#F7D894 100%)}
#wyMagic .wymg-door .flood:before,#wyMagic .wymg-door .flood:after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 30% 40%,rgba(255,255,255,.9),rgba(255,255,255,0) 45%),radial-gradient(ellipse at 72% 62%,rgba(255,236,180,.8),rgba(255,236,180,0) 42%);animation:wydFlow 3.2s ease-in-out infinite alternate}
#wyMagic .wymg-door .flood:after{animation-duration:4.4s;animation-direction:alternate-reverse;opacity:.7}
#wyMagic .wymg-door .flood .flg{position:absolute;left:50%;top:var(--y,55%);width:min(34vw,150px);height:auto;transform:translate(-50%,-50%);opacity:0;filter:brightness(1.25) drop-shadow(0 0 30px rgba(255,220,140,.95));will-change:transform,opacity;animation:wydLg 2.2s cubic-bezier(.3,.1,.3,1) .45s both,wydZm 14s linear 2.65s forwards;z-index:2}
#wyMagic .wymg-door .flood .fhl{position:absolute;left:50%;top:var(--y,55%);width:min(34vw,150px);aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);border-radius:0;box-shadow:none;overflow:hidden;width:min(45vw,200px);z-index:3;opacity:1;-webkit-mask:radial-gradient(circle,#000 55%,transparent 72%);mask:radial-gradient(circle,#000 55%,transparent 72%)}#wyMagic .wymg-door .flood .fhl:before{content:'';position:absolute;top:-20%;bottom:-20%;width:38%;left:-60%;background:linear-gradient(100deg,rgba(255,255,255,0),rgba(255,250,225,.85),rgba(255,255,255,0));transform:skewX(-18deg);animation:wydSw 1.9s ease-in-out 2.4s infinite}@keyframes wydSw{0%{left:-60%}100%{left:130%}}@keyframes wydZm{0%{transform:translate(-50%,-50%) scale(1.3)}100%{transform:translate(-50%,-50%) scale(3.2)}}/* 12-17 08:3x 陳老闆：換關黃色畫面的 Logo 不要停在那邊，也不要一大一小，改成一直慢慢放大到下一關出現（最多 14 秒）*/@keyframes wydGl{0%,100%{transform:translate(-50%,-50%) scale(1.3)}50%{transform:translate(-50%,-50%) scale(1.48)}}/* 12-17 陳老闆（換關 Logo 畫面看起來停住）：等下一關準備時 Logo 一直慢慢放大縮小；只動大小（手機另一條線處理，主程式忙也不會停） *//* 12-15 15:2x 陳老闆：不管等幾秒都要在動 → Logo 長到最大後持續發光呼吸＋一道金光從 Logo 上一直掃過 */
@keyframes wydLg{0%{opacity:0;transform:translate(-50%,-50%) scale(.55)}100%{opacity:1;transform:translate(-50%,-50%) scale(1.3)}}/* 12-15 15:1x 陳老闆：Logo 慢慢變大變亮（一次到底，不來回），接著直接進下一關 */
@keyframes wydRing{0%{opacity:.9;transform:translate(-50%,-50%) scale(.9)}100%{opacity:0;transform:translate(-50%,-50%) scale(2.4)}}
@keyframes wydFlow{from{transform:translate(-6%,4%) scale(1)}to{transform:translate(6%,-5%) scale(1.15)}}
#wyMagic .wymg-door .dsp{position:absolute;width:14px;height:14px;border-radius:50%;background:#FFF3C8;box-shadow:0 0 18px 6px #F3C96A;opacity:0;animation:wymgTw 1.8s ease-in-out infinite}
#wyMagic .wymg-door .tap{position:absolute;inset:0;pointer-events:auto;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none}
#wyMagic .bub.dup:after{top:-17px;bottom:auto;left:var(--tx,50%);border:10px solid transparent;border-bottom:14px solid #E2B847}
#wyMagic .bub.dup.notail:after{display:none}
#wyMagic .bub.dr:after{display:none}
#wyMagic .bub .dh{display:block;text-align:right;margin:2px 12px -4px 0;font-size:10.5px;font-weight:800;color:#A07A30;letter-spacing:.5px;line-height:1.3}
#wyMagic .bub.dr .tx{display:block;white-space:normal;font-size:16px;line-height:1.45}/* 12-25 陳老闆：英文句子長，原本中文的一行不換行會超出框 → 自動換行 */
#wyMagic .bub .nx{position:absolute;right:11px;bottom:4px;font-size:11px;line-height:1;color:#C9962E;opacity:0;pointer-events:none}
#wyMagic .bub.fin .nx{animation:wydNx .9s ease-in-out infinite}
@keyframes wydNx{0%,100%{opacity:1;transform:translateY(0)}50%{opacity:.25;transform:translateY(2px)}}`;
let doorCss = false;
/* 門口台詞：一句、第一人稱、16 字以內（含標點，手機上一行放得下），依上一題的情況（一次答對／看了提示／只剩最後一個圓章）挑 */
const DOOR_LINES = {
  first: [['Nicely done. Next up: the facts.', 'Sharp call. I’ll get the next door.'],
    ['Correct! The next one is yours too~', 'Amazing! Sharing this on LINE~'],
    ['First try, zero cost. Next one’s yours!', 'Full marks, clean books. Door’s mine!']],
  hint: [['Hint first? Like checking the statute.', 'Research, then decide. Just like me.'],
    ['A hint still counts. I’ll get the door~', 'Peeked at the hint? Your secret’s safe~'],
    ['A hint’s an investment. You paid it off!', 'Hint’s on me. Get it right, we’re even!']],
  last: [['Final stage. Check twice, then close it.', 'Final stage. Stay steady. I’m at the door.'],
    ['Final stage! Phone on silent, I’m here~', 'Last seal. I’m cheering you on!'],
    ['Last seal. I’ll open the door with you.', 'Final stage. Too nervous to count!']] };
let doorUsed = new Set();
function doorLine(kind, pk) { const L = DOOR_LINES[kind][pk]; const free = L.filter(t => !doorUsed.has(t)); const pool = free.length ? free : L; const t = pool[Math.floor(Math.random() * pool.length)]; doorUsed.add(t); return t }
/* 角色圖：同一個 Q 版 3D 角色模型預先算好的 12 格（0-3 點頭、4 眨眼、5-9 轉身抬手、10-11 推門），4 欄 × 3 列 */
/* 12-10 陳老闆定案：加 3 列小動作（每列 4 格）：列 3、4＝該角色兩種招牌動作（每次隨機一種），列 5＝節日跳舞；格子加寬 4/3，手旁的特效不會被切 */
const chFrame = (el, i) => { el.style.backgroundPosition = `${(i % 4) / 3 * 100}% ${Math.floor(i / 4) / 5 * 100}%` };
/* 12-17 16:3x 陳老闆定案「有法度光稜 YES, WE DO! PRISM」（取代換關光裡的 Logo 放大）：
   門開成一片光 → 光沉成深藍，德威陽 Logo 沉進立體玻璃光稜；上方白光注入，外圈德威陽麥穗一粒粒亮金＝下一關準備進度；
   手指左右滑可轉光稜，色光跟著轉向（不滑也會自己晃）；下一關準備好：和弦＋色光炸開（兩側德威陽金、中間是這一關的代表色），
   三道光各帶「有法度／YES, WE DO!／できます」飛出（林律師中英日三語），字完全消失後才淡成下一關。只用一張畫布，用完即丟 */
const PRISM_PAL = { forest: ['#FF9EC4', '#FFC2D8', '#9ADB8F'], beach: ['#FFB36B', '#FF8A80', '#7FD3FF'], ice: ['#BFEFFF', '#8FD4FF', '#E2D9FF'], cake: ['#FF9EB8', '#FFD39A', '#FFF1A8'], rainbow: ['#FF7A7A', '#FFD36B', '#7FD3FF'], gear: ['#E0A96B', '#C98B4E', '#9FD3C7'], undersea: ['#4FB3E8', '#2E7FD0', '#7FE0D6'], potion: ['#B08CFF', '#7FE0A8', '#FF9EDB'], observ: ['#8FA8FF', '#C3A6FF', '#FFE08A'], skytower: ['#9FD8FF', '#FFFFFF', '#FFC9A6'], western: ['#E8A56B', '#D27C4A', '#F3D08A'], ruins: ['#8EDB8F', '#5FBF7A', '#D9F2A6'], train: ['#7F9CFF', '#B8A6FF', '#FFE08A'], toyshop: ['#FF8FB1', '#FFB86B', '#7FD3FF'], mirror: ['#D9C6FF', '#A6D8FF', '#FFD6EC'], balloon: ['#FF9A7A', '#FFD36B', '#8FD4FF'], fcny: ['#FF5A5A', '#FFD36B', '#FF8A5A'], fval: ['#FF7AA8', '#FFB3CC', '#FF5A8A'], fduan: ['#7FD38F', '#FFD36B', '#5FB3A0'], fqixi: ['#B38CFF', '#FF9EDB', '#8FA8FF'], fmoon: ['#FFE08A', '#FFB86B', '#FFF4C2'], fxmas: ['#5FBF7A', '#FF6B6B', '#FFE08A'] };
function prismFx(fl, key) {
  const GOLD = '#E9C46A', p3 = PRISM_PAL[key] || ['#FF8FB1', '#FFB86B', '#7FD3FF'], PAL = [GOLD, p3[0], p3[1], '#FFF3C8', p3[2], p3[0], GOLD];
  const ki = Math.max(0, Object.keys(PRISM_PAL).indexOf(key)), base = [523.25, 587.33, 659.25, 698.46, 783.99][ki % 5], CHORD = [base, base * 1.25, base * 1.5, base * 2];
  const cv = document.createElement('canvas'); cv.className = 'wyPrism'; cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:5;opacity:0;transition:opacity .5s ease-out';
  fl.appendChild(cv); const g = cv.getContext('2d'); const logo = new Image(); logo.src = 'office-logo-512.png';
  let W = 0, H = 0; const D = Math.min(2, window.devicePixelRatio || 1); const rs = () => { W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D; g.setTransform(D, 0, 0, D, 0, 0) }; rs();
  const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x), eo = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3);
  let t0 = 0, fill = 0, ang = -.35, angV = 0, drag = null, doneT = 0, ready = false, dead = false, resolveDone = null;
  const MOTE = Array.from({ length: 30 }, () => ({ x: Math.random(), y: Math.random(), s: Math.random() * .6 + .2, v: Math.random() * .02 + .005 }));
  let AC = null, hum = null; const ac = () => { try { AC = AC || (window.__wyACShared && window.__wyACShared()) } catch (e) { } return AC };
  const snd = () => { try { return localStorage.getItem('wy-sound') !== 'off' } catch (e) { return true } };
  const humOn = () => { const a = ac(); if (!a || hum || !snd()) return; try { const o = a.createOscillator(), o2 = a.createOscillator(), gg = a.createGain(); o.frequency.value = 220; o2.frequency.value = 221.5; gg.gain.value = 0; o.connect(gg); o2.connect(gg); gg.connect(a.destination); o.start(); o2.start(); hum = { o, o2, gg } } catch (e) { } };
  const humSet = (p, on) => { if (!hum) return; try { const t = AC.currentTime; hum.o.frequency.setTargetAtTime(220 + p * 220, t, .1); hum.o2.frequency.setTargetAtTime(221.5 + p * 221, t, .1); hum.gg.gain.setTargetAtTime(on ? .02 + p * .025 : 0, t, .15) } catch (e) { } };
  const humOff = () => { if (!hum) return; const h = hum; hum = null; try { h.gg.gain.setTargetAtTime(0, AC.currentTime, .05); setTimeout(() => { try { h.o.stop(); h.o2.stop() } catch (e) { } }, 300) } catch (e) { } };
  const chord = () => { const a = ac(); if (!a || !snd()) return; try { CHORD.forEach((f, i) => { const t = a.currentTime + i * .06; for (const m of [1, 2]) { const o = a.createOscillator(), gg = a.createGain(); o.type = m === 1 ? 'triangle' : 'sine'; o.frequency.value = f * m; gg.gain.setValueAtTime(.0001, t); gg.gain.exponentialRampToValueAtTime(m === 1 ? .1 : .035, t + .015); gg.gain.exponentialRampToValueAtTime(.0005, t + 1.6); o.connect(gg); gg.connect(a.destination); o.start(t); o.stop(t + 1.7) } }) } catch (e) { } };
  const pts = (cx, cy, R, a) => [0, 1, 2].map(k => { const t = a - Math.PI / 2 + k * 2 * Math.PI / 3; return [cx + Math.cos(t) * R, cy + Math.sin(t) * R] });
  const W3 = ['有法度', 'YES, WE DO!', 'できます'];
  function frame(now) { if (dead) return; if (!cv.isConnected) { dead = true; humOff(); return } const t = now - t0; g.clearRect(0, 0, W, H);
    const bg = g.createRadialGradient(W / 2, H * .45, 0, W / 2, H * .45, Math.max(W, H) * .8); bg.addColorStop(0, '#16224A'); bg.addColorStop(1, '#060A1C'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (const m of MOTE) { m.y -= m.v * .016; if (m.y < -.05) m.y = 1.05; g.fillStyle = 'rgba(233,217,176,' + (.12 + .1 * Math.sin(now / 700 + m.x * 9)).toFixed(3) + ')'; g.beginPath(); g.arc(m.x * W, m.y * H, m.s * 2.2, 0, 7); g.fill() }
    const cx = W / 2, cy = H * .46, R = Math.min(W, H) * .2, intro = eo(t / 650);
    const target = ready ? 1 : .9 * (1 - Math.exp(-t / 1800)); fill += (target - fill) * (ready ? .12 : .05); if (ready && fill > .995) fill = 1;
    if (!doneT && !drag) { angV *= .94; ang += angV + Math.sin(now / 1400) * .0025 }
    if (fill >= 1 && t > 650 && !doneT) { doneT = now; humSet(1, false); humOff(); chord() }
    const d = doneT ? now - doneT : 0, burst = eo(d / 900), wash = ease((d - 350) / 900);
    if (doneT && d > 1850 && resolveDone) { const r = resolveDone; resolveDone = null; r() }
    if (intro > .5) { const bw = R * (.12 + .18 * fill), gr = g.createLinearGradient(0, 0, 0, cy); gr.addColorStop(0, 'rgba(255,250,235,0)'); gr.addColorStop(1, 'rgba(255,250,235,' + (.15 + .75 * fill) * (1 - burst * .9) + ')'); g.fillStyle = gr; g.fillRect(cx - bw / 2, 0, bw, cy - R * .62) }
    const dir = ang + Math.PI * .5, spread = .18 + burst * 1.9, len = Math.max(W, H) * (.35 + fill * .35 + burst * 1.2);
    g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < PAL.length; i++) { const a0 = dir - spread / 2 + spread * i / PAL.length, a1 = a0 + spread / PAL.length * 1.15; g.fillStyle = PAL[i]; g.globalAlpha = (.1 + .5 * fill) * (intro > .5 ? 1 : 0); g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, len, a0, a1); g.closePath(); g.fill() } g.restore();
    if (wash > 0) { g.save(); g.globalAlpha = wash * .5; const cg = g.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H)); PAL.forEach((c, i) => cg.addColorStop(i / (PAL.length - 1), c)); g.fillStyle = cg; g.fillRect(0, 0, W, H); g.restore() }
    const pr = 1 - ease((d - 1500) / 400);
    if (pr > 0) { const RR = R * (.55 + .45 * intro) * (1 + burst * .25), P = pts(cx, cy, RR, ang);
      const NG = 30; for (let k = 0; k < NG; k++) { const u = k / NG, on = u < fill, a = -Math.PI / 2 + u * 2 * Math.PI, rr = RR * 1.36; g.save(); g.globalAlpha = pr * intro; g.translate(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); g.rotate(a + Math.PI / 2 + .45); g.fillStyle = on ? '#F6D27A' : 'rgba(246,210,122,.16)'; if (on) { g.shadowColor = '#FFD36B'; g.shadowBlur = 8 } g.beginPath(); g.ellipse(0, 0, RR * .035, RR * .085, 0, 0, 7); g.fill(); g.restore() }
      g.save(); const dep = RR * .32, dx = Math.cos(ang + 2.2) * dep, dy = -Math.abs(Math.sin(ang + 2.2)) * dep * .6 - dep * .35, bk = P.map(p => [p[0] + dx, p[1] + dy]);
      const face = (Q, c0, c1) => { const gg = g.createLinearGradient(Q[0][0], Q[0][1], Q[2][0], Q[2][1]); gg.addColorStop(0, c0); gg.addColorStop(1, c1); g.globalAlpha = pr * intro; g.fillStyle = gg; g.beginPath(); g.moveTo(...Q[0]); for (let k = 1; k < Q.length; k++) g.lineTo(...Q[k]); g.closePath(); g.fill() };
      const sides = [[0, 1], [1, 2], [2, 0]].map(([a, b]) => ({ Q: [P[a], P[b], bk[b], bk[a]], z: (bk[a][1] + bk[b][1]) / 2 })); sides.sort((p, q) => q.z - p.z);
      for (const sd of sides.slice(1)) { face(sd.Q, 'rgba(60,90,150,.55)', 'rgba(233,217,176,.35)'); g.strokeStyle = 'rgba(232,200,119,.28)'; g.lineWidth = 1; g.stroke() }
      face(P, 'rgba(200,220,255,.55)', 'rgba(26,43,76,.35)');
      const ig = g.createRadialGradient(cx, cy, 0, cx, cy, RR); ig.addColorStop(0, 'rgba(255,250,230,' + (.15 + .6 * fill) + ')'); ig.addColorStop(1, 'rgba(255,250,230,0)'); g.fillStyle = ig; g.beginPath(); g.moveTo(...P[0]); g.lineTo(...P[1]); g.lineTo(...P[2]); g.closePath(); g.fill();
      g.save(); g.clip(); const sw = (now / 1600) % 1, hx = P[1][0] + (P[2][0] - P[1][0]) * sw, hg = g.createLinearGradient(hx - RR * .25, 0, hx + RR * .25, 0); hg.addColorStop(0, 'rgba(255,255,255,0)'); hg.addColorStop(.5, 'rgba(255,255,255,.35)'); hg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = hg; g.fillRect(cx - RR * 2, cy - RR * 2, RR * 4, RR * 4); g.restore();
      g.strokeStyle = '#E8C877'; g.lineWidth = 2.4; g.lineJoin = 'round'; g.beginPath(); g.moveTo(...P[0]); g.lineTo(...P[1]); g.lineTo(...P[2]); g.closePath(); g.stroke(); g.restore();
      if (logo.complete && logo.naturalWidth) { const ls = R * (1.3 - .55 * intro); g.save(); g.globalAlpha = pr * (1 - intro * .3); g.translate(cx, cy + R * .08 * intro); g.drawImage(logo, -ls / 2, -ls / 2, ls, ls); if (fill > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = pr * fill * .55; g.drawImage(logo, -ls / 2, -ls / 2, ls, ls) } g.restore() } }
    if (d > 120 && d < 1850) for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + (i - 1) * .9, k = eo((d - 120) / 700), r = R * (.6 + k * 1.25); g.save(); g.globalAlpha = Math.min(1, (d - 120) / 250) * (1 - ease((d - 1500) / 330)); g.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#FFF6DC'; g.shadowColor = '#FFD36B'; g.shadowBlur = 14; g.font = '900 ' + Math.round(Math.min(W, H) * (i === 1 ? .05 : .058)) + 'px WYRound,"PingFang TC","Noto Sans TC",sans-serif'; g.fillText(W3[i], 0, 0); g.restore() }
    humSet(fill, !doneT);
    requestAnimationFrame(frame) }
  const down = e => { if (doneT) return; drag = { x: e.clientX, a: ang, lx: e.clientX }; humOn() }, move = e => { if (!drag || doneT) return; const nx = e.clientX; ang = drag.a + (nx - drag.x) / W * 3.2; angV = (nx - drag.lx) / W * .25; drag.lx = nx }, up = () => { drag = null };
  return {
    start(tap) { t0 = performance.now(); cv.style.opacity = '1'; requestAnimationFrame(frame); if (tap) { tap.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up) } },
    done() { ready = true; return new Promise(r => { if (dead) return r(); resolveDone = r; setTimeout(() => { if (resolveDone === r) { resolveDone = null; r() } }, 6000) }) },
    stop() { dead = true; humOff(); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); try { cv.width = cv.height = 1; cv.remove() } catch (e) { } }
  };
}

function doorTalk(snapSrc, d) {
  kit(); if (!doorCss) { doorCss = true; const st = document.createElement('style'); st.textContent = DOOR_CSS; host.appendChild(st) }
  const g = geom(), R = d.rect || { l: g.VW * .36, r: g.VW * .64, t: g.VH * .3, s: g.VH * .4, b: g.VH * .62, ot: g.VH * .22, ol: g.VW * .3, or: g.VW * .7, fx: g.VW * .2, fy: g.VH * .66, W: g.VW, H: g.VH };
  const kx = g.VW / (R.W || g.VW), ky = g.VH / (R.H || g.VH); const L = R.l * kx, Rr = R.r * kx, T = R.t * ky, B = R.b * ky, SP = (R.s || (R.t + (R.r - R.l) / 2)) * ky, DW = Rr - L, DH = B - T;
  const el = document.createElement('div'); el.className = 'wymg-door';
  const stg = document.createElement('div'); stg.className = 'stg'; place(stg); el.appendChild(stg);
  const zw = document.createElement('div'); zw.className = 'zw'; const ox = (L + Rr) / 2, oy = T + DH * .55; zw.style.transformOrigin = `${ox}px ${oy}px`; stg.appendChild(zw);
  const bg = new Image(); bg.className = 'bg'; bg.src = snapSrc; zw.appendChild(bg);
  /* 門洞：裡面是光；兩扇門是同一張畫面切下來的，往裡推開 */
  const op = document.createElement('div'); op.className = 'op'; Object.assign(op.style, { left: L + 'px', top: T + 'px', width: DW + 'px', height: DH + 'px', borderRadius: `${DW / 2}px ${DW / 2}px 0 0 / ${Math.max(1, SP - T)}px ${Math.max(1, SP - T)}px 0 0` });
  op.innerHTML = '<i class="rays"></i>'; for (const sd of ['l', 'r']) { const lf = document.createElement('i'); lf.className = 'lf ' + sd; Object.assign(lf.style, { backgroundImage: `url(${snapSrc})`, backgroundSize: `${g.VW}px ${g.VH}px`, backgroundPosition: `${-(sd === 'l' ? L : L + DW / 2)}px ${-T}px` }); op.appendChild(lf) } zw.appendChild(op);
  for (let i = 0; i < 10; i++) { const sp = document.createElement('i'); sp.className = 'dsp'; sp.style.left = (L - DW * .25 + Math.random() * DW * 1.5) + 'px'; sp.style.top = (T - 60 + Math.random() * (DH + 60)) + 'px'; sp.style.animationDelay = (i * .17).toFixed(2) + 's'; zw.appendChild(sp) }
  /* 角色：站在門前平台的左側（手機畫面門兩旁沒有空位，改站在左扇門前），身高約門的 0.4（腳在畫格 89% 處） */
  const FH = DH * .4 / .675, FW = FH * .8; const feetY = Math.min(g.VH - 20, B + DH * .05); const cx = Math.max(FW * .36, L + DW * .2);
  const sh = document.createElement('i'); sh.className = 'sh'; Object.assign(sh.style, { left: (cx - FW * .26) + 'px', top: (feetY - FW * .05) + 'px', width: FW * .52 + 'px', height: FW * .1 + 'px' }); zw.appendChild(sh);
  const ch = document.createElement('div'); ch.className = 'ch'; Object.assign(ch.style, { left: (cx - FW / 2) + 'px', top: (feetY - FH * .89) + 'px', width: FW * 4 / 3 + 'px', height: FH + 'px' }); const GROW = FEST[d.nk] ? 5 : (Math.random() < .5 ? 3 : 4); let gAt = 0; const GSEQ = [0, 1, 2, 3, 3, 3, 2, 1, 0];
  const chb = document.createElement('div'); chb.className = 'chb'; const chi = document.createElement('i'); chi.style.backgroundImage = `url(wy-door-ch${d.pi | 0}.webp)`; chi.style.backgroundSize = '400% 600%'; chb.appendChild(chi); ch.appendChild(chb); zw.appendChild(ch); chFrame(chi, 0);
  const fl = document.createElement('div'); fl.className = 'flood'; el.appendChild(fl); const PZ = prismFx(fl, d.nk); el.__pz = PZ; /* 12-18 陳老闆：黃底 Logo 整個刪掉，門開的光直接接光稜 *//* 12-15 15:2x 陳老闆：換關那片光不要定住像卡住 → 光裡浮出德威陽 Logo 慢慢呼吸、外圈光暈一圈圈擴散（只用現有 Logo 小圖＋網頁動畫，記憶體幾乎 0） */
  const tap = document.createElement('div'); tap.className = 'tap'; el.appendChild(tap);
  frameWrap.appendChild(el);
  const css = (x, y) => [g.ox + x * g.sc, y * g.sc]; { const [fx, fy] = css(ox, oy); fl.style.setProperty('--x', (fx / innerWidth * 100).toFixed(1) + '%'); fl.style.setProperty('--y', (fy / innerHeight * 100).toFixed(1) + '%') }
  requestAnimationFrame(() => requestAnimationFrame(() => { zw.style.transition = 'transform 6s linear'; zw.style.transform = 'scale(1.03)' })); /* 講話時鏡頭也微微往前，不是定格 */
  /* 對話框：跟知識島Prince Hamlet同一個框（同位置）；若會蓋到門或角色，往下移到平台下方，框的尖角改朝上指向角色 */
  const line = String(d.line || ''); const who = d.who || 'Attorney Pochun Lin'; let hint = false; try { hint = !localStorage.getItem('wy-mg-dhint'); if (hint) localStorage.setItem('wy-mg-dhint', '1') } catch (e) { }
  let bub = null, chars = [], typed = 0, startAt = 0, fullAt = 0, doorAt = Infinity, holding = false, holdT = 0, opened = false, full = false, loaded = false, turnAt = 0; const TYPE = 45; /* 每秒約 22 字 */
  const say = () => { const old = QK.querySelector('.bub'); if (old) old.remove(); try { window.wySpeak && window.wySpeak(who, line) } catch (e) { }
    bub = $(`<div class="bub dr"><span class="nmt">${esc(who)}</span><span class="tx">${[...line].map(c => '<i style="font-style:normal;visibility:hidden">' + esc(c) + '</i>').join('')}</span><b class="nx">▼</b></div>`); QK.appendChild(bub);
    chars = [...bub.querySelectorAll('.tx i')];
    const H = innerHeight, bh = bub.offsetHeight, top0 = bub.offsetTop; const [, dTop] = css(0, T - DH * .5) /* 門頂上還有太陽飾，一起算 */, [, dBot] = css(0, feetY + FW * .05), [chX] = css(cx, 0);
    if (top0 < dBot && top0 + bh > dTop) { const nt = Math.min(H - bh - 14, dBot + 22); bub.style.top = nt + 'px'; bub.classList.add('dup'); const bl = bub.offsetLeft - bub.offsetWidth / 2; const nmt = bub.querySelector('.nmt'), nR = nmt ? nmt.offsetLeft + nmt.offsetWidth + 6 : 96; /* 12-26 陳老闆（尖角位置）：尖角正對角色中間（尖角寬 20，往左扣 10）；會碰到名牌（英文名牌較長，如 Attorney Pochun Lin）時不放尖角，避免掛在名牌旁邊 */ const want = chX - bl - 10; if (want < nR) bub.classList.add('notail'); bub.style.setProperty('--tx', Math.max(nR, Math.min(bub.offsetWidth - 30, want)) + 'px') }
    startAt = performance.now(); doorAt = startAt + 3000; /* 沒碰：打字加停頓共 3 秒自動開門（12-25 陳老闆：時間維持跟中文一樣，英文台詞縮短到 43 字內，3 秒內打得完） */ try { window.__wyDoorT.say = startAt } catch (e) { } };
  setTimeout(() => { if (el.isConnected) say() }, 320);
  /* 點一下（還在打字）＝整句馬上出來，1 秒後自動開門；整句已出來再點一下＝馬上開門（像動物森友會按第二下）
     按住＝暫停（角色照樣在動），放開後 1 秒開門；整句出來後框的右下角出現閃動的 ▼ */
  const showAll = (now) => { for (; typed < chars.length; typed++) chars[typed].style.visibility = 'visible'; if (!fullAt) { fullAt = now; try { bub.classList.add('fin') } catch (e) { } } };
  tap.addEventListener('pointerdown', (e) => { if (!bub || opened) return; e.preventDefault(); holdT = performance.now(); try { window.__wyDoorT.dn = holdT } catch (e) { } holding = false; tap.__w = !!fullAt; tap.__h = setTimeout(() => { holding = true; showAll(performance.now()) }, 260) });
  const up = () => { if (!bub || opened || !holdT) return; clearTimeout(tap.__h); const now = performance.now(); try { window.__wyDoorT.up = now; window.__wyDoorT.held = holding } catch (e) { } if (holding) doorAt = now + 1000; else if (tap.__w) { holding = false; holdT = 0; return open() } else { showAll(now); doorAt = now + 1000 } holding = false; holdT = 0 };
  tap.addEventListener('pointerup', up); tap.addEventListener('pointercancel', up); tap.addEventListener('contextmenu', e => e.preventDefault());
  /* 角色待機：點頭 0-1-2-3-2-1、約每 2.6 秒眨一次眼；整段不停 */
  const NOD = [0, 1, 2, 3, 2, 1];
  /* 開門：推門與鏡頭同時開始，共 0.8 秒（全部交給顯示晶片跑，下一關在背後建場景時也不會卡）；0.8 秒時整片是光；
     下一關還沒好：光繼續流動、鏡頭繼續慢慢往前 */
  const open = () => { if (opened) return; opened = true; const now = performance.now(); turnAt = now; try { window.__wyDoorT.open = now; window.__wyDoorT.full = fullAt; window.__wyDoorT.light = now + 800 } catch (e) { } try { bub && bub.remove() } catch (e) { } bub = null;
    S(10); op.classList.add('open'); fl.style.opacity = '1';
    let z0 = 1; try { const m = getComputedStyle(zw).transform.match(/matrix\(([^,]+)/); if (m) z0 = +m[1] || 1 } catch (e) { } const zA = g.VW / DW * 1.25; zw.style.transition = 'none'; zw.style.transform = `scale(${zA * 1.6})`;
    try { zw.animate([{ transform: `scale(${z0})`, easing: 'cubic-bezier(.45,0,.75,.55)' }, { transform: `scale(${zA})`, offset: .8 / 20.8, easing: 'linear' }, { transform: `scale(${zA * 1.6})` }], { duration: 20800, fill: 'forwards' }) } catch (e) { }
    ch.style.transition = 'transform .8s cubic-bezier(.5,0,.8,.4),opacity .45s ease-in .35s'; ch.style.transform = `translateX(${(-FW * 1.1).toFixed(0)}px) scale(1.25)`; ch.style.opacity = '0'; sh.style.transition = 'opacity .35s'; sh.style.opacity = '0';
    setTimeout(() => { full = true; try { const lg = fl.querySelector('.flg'), hl = fl.querySelector('.fhl'); lg && (lg.style.display = 'none'); hl && (hl.style.display = 'none'); tap.style.pointerEvents = 'auto'; PZ.start(tap) } catch (e) { } }, 800) };
  const tick = () => { if (!el.isConnected) return; const now = performance.now();
    if (!opened) { if (bub && !holding) { const n = Math.min(chars.length, Math.floor((now - startAt) / TYPE)); for (; typed < n; typed++) chars[typed].style.visibility = 'visible'; if (typed >= chars.length && !fullAt) showAll(now) }
      if (bub && !holding && !holdT && now >= doorAt) { if (typed < chars.length) { showAll(now); doorAt = now + 1000 } else open() } /* 手機太忙、時間到了字還沒打完：先整句出來，1 秒後開門 */
      if (fullAt && !gAt) gAt = now; const gk = gAt ? Math.floor((now - gAt) / 140) : -1;
      if (gk >= 0 && gk < GSEQ.length) chFrame(chi, GROW * 4 + GSEQ[gk]); else { const ph = now % 2600; chFrame(chi, ph < 130 ? 4 : NOD[Math.floor(now / 140) % 6]) } }
    else { const k = now - turnAt; chFrame(chi, k < 300 ? 5 + Math.min(4, Math.floor(k / 60)) : k < 500 ? 10 : 11) }
    requestAnimationFrame(tick) };
  requestAnimationFrame(tick);
  const raf2 = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  return { el, burst: () => PZ.done(), stopPrism: () => PZ.stop(), typed: () => new Promise(r => { const ck = () => { if (fullAt || opened || !el.isConnected) return r(); setTimeout(ck, 40) }; ck() }), opened: () => new Promise(r => { const ck = () => { if (opened || !el.isConnected) return raf2().then(r); setTimeout(ck, 40) }; ck() }), ready: () => new Promise(r => { const ck = () => { if (!el.isConnected || (opened && performance.now() >= turnAt + 800)) return r(); setTimeout(ck, 30) }; ck() }) };
}
// 等場景自己的時間走到 sec 秒（手機慢的時候也照場景的節奏，不會題目先跳出來）
function waitScene(f, sec) { const my = runId; return new Promise(res => { let w = null; try { w = f.contentWindow } catch (e) { } const p0 = w && w.performance ? w.performance.now() : 0; const r0 = performance.now(); const ck = () => { if (!(running && my === runId)) return res(); let v = 0; try { v = (w.performance.now() - p0) / 1000 } catch (e) { v = (performance.now() - r0) / 1000 } if (v >= sec || performance.now() - r0 > sec * 3000) return res(); setTimeout(ck, 80) }; ck() }) }
// v538 記憶體：關掉一頁時，先把它的形狀、材質、圖片從顯示卡清掉，再關（手機才會馬上把記憶體還回來，連續玩很多場不會閃退）
function freeFrame(w) { try { const RS = w.__wyRTs; if (RS) { for (const rt of RS) try { rt.dispose() } catch (e) { } RS.clear() } } catch (e) { } try { const sc = w.__wySc, R = w.__wyR; const T = new Set(); if (sc) sc.traverse(o => { /* v566 換頁時光影計算區也一起清掉（原本每頁留下約 3MB） */ if (o.isLight && o.shadow && o.shadow.map) { try { o.shadow.map.dispose() } catch (e) { } o.shadow.map = null } const g = o.__g !== undefined ? o.__g : o.geometry; if (g && g.dispose) g.dispose(); const ms = [].concat((o.__m !== undefined ? o.__m : o.material) || []); for (const m of ms) { if (!m) continue; for (const k in m) { const t = m[k]; if (t && t.isTexture) T.add(t) } if (m.dispose) m.dispose() } }); if (sc && sc.background && sc.background.isTexture) T.add(sc.background); if (sc && sc.environment) T.add(sc.environment); T.forEach(t => { try { t.dispose() } catch (e) { } }); if (R) { try { R.renderLists.dispose() } catch (e) { } try { R.dispose() } catch (e) { } try { R.forceContextLoss() } catch (e) { } } /* v566 陳老闆：離開一關時把那一關的場景整個拆光（物件、形狀、材質的連結全部清空），就算別處還抓著，抓到的也只剩空殼，記憶體放得掉；那一關已不在畫面上，畫面不變 */ if (sc) { const all = []; sc.traverse(o => all.push(o)); for (const o of all) { try { o.children.length = 0; o.parent = null; if (o.isMesh || o.isLine || o.isPoints || o.isSprite) { o.geometry = null; o.material = null } if ('__g' in o) o.__g = null; if ('__m' in o) o.__m = null; o.onBeforeRender = o.onAfterRender = function () { }; o.userData = {} } catch (e) { } } try { sc.background = null; sc.environment = null } catch (e) { } } try { w.__wySc = null; w.__wyCam = null; w.__wyR = null } catch (e) { } } catch (e) { } }
function kill(f) { try { f.contentWindow.__mgStop = true } catch (e) { } try { const h = window.__wySlimHook; if (h && h.w === f.contentWindow) { window.__wySlimHook = null; window.__wySlimIn = false } } catch (e) { } try { freeFrame(f.contentWindow) } catch (e) { } try { const fw = f.contentWindow; ownFree(fw); /* v566 關掉之後若又有東西記到這一頁名下，稍後再清一次，整頁才放得掉 */ setTimeout(() => { try { ownFree(fw) } catch (e) { } }, 1500); setTimeout(() => { try { ownFree(fw) } catch (e) { } }, 5000) } catch (e) { } if (!window.__wyMgShare) try { const c = f.contentDocument && f.contentDocument.querySelector('canvas'); const gl = c && (c.getContext('webgl2') || c.getContext('webgl')); gl && gl.getExtension('WEBGL_lose_context') && gl.getExtension('WEBGL_lose_context').loseContext() } catch (e) { } try { f.src = 'about:blank' } catch (e) { } f.remove(); /* v566 換頁時把上一頁留下的畫法（著色程式）一起丟掉，不再一頁一頁疊 */ if (window.__wyMgShare) try { const R = MR(); R && R.__wyFlushPrograms && R.__wyFlushPrograms() } catch (e) { } }

// 依時間播放有時間軸的頁（開場、樓梯、羽毛筆、結尾）；可略過
function drive(f, t0, t1, { hold = false, skip = true, rate = 1 } = {}) { const my = runId; skip = false;/* 12-17 陳老闆：知識島任何一段都不放「略過」（後面場景要靠這段時間準備，略過反而累格），比賽扣分也不放 */ /* 12-14 16:08 陳老闆：第一次進知識島全部看完；第二次以後開場、樓梯才有「略過」（下一關準備好才出現、按住 1 秒）；結尾永遠看完 */ drv++;
  return new Promise((res) => {
    const w = f.contentWindow; let done = false; let sk = null; let cnt = true; const unc = () => { if (cnt) { cnt = false; drv = Math.max(0, drv - 1) } };   /* 動畫播完（或停住等按鈕、或離開）就不算播放中 */
    const end = () => { if (done) return; done = true; unc(); cancelAnimationFrame(raf); if (sk) sk.remove(); res() };
    if (skip) { sk = $(`<button type="button" class="wymg-skip wait">Skip ›</button>`); let ht = null; const go = () => { try { w.__frame(t1) } catch (e) { } end() }; const st = e => { e.preventDefault(); if (sk.classList.contains('wait') || ht) return; sk.classList.add('hold'); ht = setTimeout(go, 1000) }; const cn = () => { clearTimeout(ht); ht = null; sk.classList.remove('hold') }; sk.addEventListener('pointerdown', st); for (const k of ['pointerup', 'pointerleave', 'pointercancel']) sk.addEventListener(k, cn); host.appendChild(sk) }
    let t = t0, last = performance.now();
    /* v538：手機慢的那一格不跳一大段（每格最多算 1/20 秒），畫面不會前快後慢 */
    const step = () => { if (done || !(running && my === runId)) { unc(); return } if (sk && sk.classList.contains('wait') && pfPend === 0 && t - t0 > 1.2) sk.classList.remove('wait'); const now = performance.now(); t += Math.min(.05, (now - last) / 1000) * rate; last = now; if ((t | 0) !== (step.k | 0)) { step.k = t; (window.__wyBC || (() => { }))('drive t' + (t | 0)) } try { w.__frame(Math.min(t, t1)) } catch (e) { } if (t >= t1) { unc(); if (!hold) return end() } raf = requestAnimationFrame(step) };
    step();
  });
}

function ui() {
  const css = `#wyMagic{position:fixed;inset:0;z-index:8800;background:#060A20;overflow:hidden;touch-action:manipulation}
#wyMagic .wymg-skip{position:absolute;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:5;font:800 14px WYRound,'Noto Sans TC','PingFang TC',sans-serif;color:#FFE9A8;background:rgba(20,16,40,.55);border:1.5px solid rgba(233,196,106,.8);border-radius:999px;padding:7px 14px}
#wyMagic .wymg-skip{transition:opacity .5s;touch-action:none;-webkit-user-select:none;user-select:none;background-image:linear-gradient(90deg,rgba(233,196,106,.55),rgba(233,196,106,.55));background-repeat:no-repeat;background-size:0 100%}
#wyMagic .wymg-skip.wait{opacity:0;pointer-events:none}
#wyMagic .wymg-skip.hold{background-size:100% 100%;transition:background-size 1s linear}
#wyMagic .wymg-x{position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top));z-index:6;width:38px;height:38px;border-radius:50%;border:2px solid #8A6424;background:linear-gradient(#FFEFB8,#E9C46A);font:900 20px/1 WYRound,sans-serif;color:#4A3420}
#wyMagic .wymg-wheel{position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 40%,rgba(30,40,110,.55),rgba(6,10,32,.92));font-family:WYRound,'Noto Sans TC','PingFang TC',sans-serif}
#wyMagic .wymg-wheel h2{margin:0 0 14px;font:900 26px WYRound,'Noto Serif TC','Songti TC',serif;color:#FFE08A;letter-spacing:3px;text-shadow:0 2px 0 #3A2008}
#wyMagic .wymg-disk{position:relative;width:min(78vw,340px);aspect-ratio:1}
#wyMagic .wymg-disk svg{width:100%;height:100%;transition:transform 3.4s cubic-bezier(.12,.7,.12,1)}
#wyMagic .wymg-ptr{position:absolute;left:50%;top:-6px;transform:translateX(-50%);width:0;height:0;border-left:14px solid transparent;border-right:14px solid transparent;border-top:26px solid #FFE08A;filter:drop-shadow(0 2px 0 #8A6424)}
#wyMagic .wymg-go{margin-top:20px;font:900 20px WYRound,'Noto Sans TC','PingFang TC',sans-serif;padding:12px 34px;border-radius:999px;border:3px solid #8A6424;background:linear-gradient(#FFEFB8,#E9C46A 50%,#C08A2E);color:#4A3420;box-shadow:0 4px 0 #8A6424}
#wyMagic .wymg-res{margin-top:16px;min-height:30px;font:900 22px WYRound,'Noto Sans TC','PingFang TC',sans-serif;color:#FFF3D0}
#wyMagic .wymg-end{position:absolute;left:0;right:0;bottom:calc(22px + env(safe-area-inset-bottom));z-index:5;display:flex;gap:12px;justify-content:center}
#wyMagic .wymg-end button{font:900 17px WYRound,'Noto Sans TC','PingFang TC',sans-serif;padding:11px 22px;border-radius:999px;border:3px solid #8A6424;background:linear-gradient(#FFEFB8,#E9C46A 50%,#C08A2E);color:#4A3420;box-shadow:0 4px 0 #8A6424}`;
  host = document.createElement('aside'); host.id = 'wyMagic'; host.innerHTML = `<style>${css}</style>`; if (window.__wyMagicLoading || window.__wyMgShare) host.style.background = 'transparent';
  frameWrap = document.createElement('div'); frameWrap.style.cssText = 'position:absolute;inset:0'; host.appendChild(frameWrap);
  /* 12-14 陳老闆：知識島影片、轉場、樓梯、結局都不放 ×，一定看完；只有停下來（Open the casebook、答題）時題目卡下方「Back to the island」 */
  { const st = document.createElement('style'); st.textContent = LV_CSS; host.appendChild(st) } wdStart();
  document.body.appendChild(host);
}

// Star Wheel：9 個魔法場景，轉到哪就從哪開始
/* v565 The Magic Casebook（陳老闆 12-08 定案，取代Star Wheel）：卷軸從空中飄下 → 按「Open the casebook」→ 兩軸拉開 → 中間法陣轉、光帶繞 → 光匯中心彈出你的案子。
   用一張預先縮好的卷軸圖（2D 畫面，不佔 3D 顯示記憶體）；原本的轉盤程式保留但不再使用。 */
/* 12-14 陳老闆（一百分寫法）：停下來時的離開鍵＋Prince Hamlet確認；防卡死：畫面上超過 40 秒沒有任何能按的鍵（最長的結局動畫約 30 秒＋10 秒），下方自動出現「Back to the island」 */
const LV_CSS = `#wyMagic .wymg-lv{display:block;margin:10px auto 0;padding:6px 14px;border:0;background:none;font:800 13px WYRound,'Noto Sans TC','PingFang TC',sans-serif;color:#8A6424;text-decoration:underline;text-underline-offset:3px;pointer-events:auto}
#wyMagic .wymg-scr .wymg-lv{color:#F6E7C4;margin-top:14px}
#wyMagic .wymg-ask{position:absolute;inset:0;z-index:8;background:rgba(10,14,30,.45)}
#wyMagic .wymg-rescue{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(26px + env(safe-area-inset-bottom));z-index:8;font:900 16px WYRound,'Noto Sans TC','PingFang TC',sans-serif;padding:11px 22px;border-radius:999px;border:3px solid #8A6424;background:linear-gradient(#FFEFB8,#E9C46A 50%,#C08A2E);color:#4A3420;box-shadow:0 4px 0 #8A6424;white-space:nowrap}`;
function leaveAsk(lastQ) { if (!host || host.querySelector('.wymg-ask')) return; S(11);
  /* 12-14 19:1x 陳老闆：改用全站共用確認框（A 型，Prince Hamlet） */
  const hid = [...(QK ? QK.querySelectorAll('.card') : [])]; hid.forEach(c => c.style.visibility = 'hidden');
  const back = () => hid.forEach(c => c.style.visibility = '');
  if (window.wyAskBox) window.wyAskBox(2, lastQ ? 'One question left.<br>Keep going and close the case?' : 'The case isn’t closed yet.<br>Keep going for one more stage?', () => { back(); exit() }, () => { S(11); back() });
  else { back(); exit() } }
const lvBtn = (lastQ) => { const b = $(`<button type="button" class="wymg-lv">Back to the island</button>`); b.onclick = (e) => { e.stopPropagation(); leaveAsk(lastQ) }; return b };
let wdT = 0, wdIv = 0;
let drv = 0; /* 12-14：動畫播放中的數量；播放時保護按鈕不計時 */
function wdStart() { clearInterval(wdIv); wdT = performance.now(); wdIv = setInterval(() => { if (!host || !host.isConnected) { clearInterval(wdIv); return }
  const can = [...host.querySelectorAll('button')].some(b => { if (b.classList.contains('wymg-rescue')) return false; const r = b.getBoundingClientRect(), cs = getComputedStyle(b); return r.width > 8 && r.height > 8 && cs.visibility !== 'hidden' && +cs.opacity > .2 && !b.disabled && cs.pointerEvents !== 'none' && !!b.offsetParent });
  const rb = host.querySelector('.wymg-rescue');
  if (can || drv > 0) { wdT = performance.now(); if (rb) rb.remove(); return }   /* 12-14 15:58：動畫播放中（結尾等）不出「Back to the island」 */
  if (!rb && performance.now() - wdT > 40000) { const r = $(`<button type="button" class="wymg-rescue">Back to the island</button>`); r.onclick = () => exit(); host.appendChild(r) } }, 1000) }
function scrollPick(first) {
  return new Promise((res) => {
    const RM = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches } catch (e) { return false } })();
    const css = `.wymg-scr{position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 42%,rgba(40,28,14,.86),rgba(10,8,6,.95));font-family:WYRound,'Noto Sans TC','PingFang TC',sans-serif;overflow:hidden}
.wymg-scr h2{margin:0 0 6px;font:900 26px WYRound,'Noto Serif TC','Songti TC',serif;color:#FFE08A;letter-spacing:3px;text-shadow:0 2px 0 #3A2008}
.wymg-scr .sc-sub{color:#F6E7C4;font-weight:700;font-size:15px;margin-bottom:14px;text-align:center;padding:0 16px}
.wymg-scr .sc-box{position:relative;width:min(92vw,520px);aspect-ratio:2/1}
.wymg-scr .sc-pc{position:absolute;top:0;height:100%;background:url(wy-mg-scroll.webp) no-repeat;background-size:auto 100%}
.wymg-scr .sc-glow{position:absolute;left:50%;top:48%;width:46%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(255,240,190,.95),rgba(255,210,120,.35) 45%,transparent 70%);opacity:0;pointer-events:none}
.wymg-scr .sc-ring{position:absolute;left:50%;top:48%;width:30%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:3px dashed rgba(170,240,255,.85);box-shadow:0 0 18px rgba(120,220,255,.8),inset 0 0 18px rgba(120,220,255,.6);opacity:0;pointer-events:none}
.wymg-scr .sc-res{margin-top:16px;min-height:74px;display:flex;align-items:center;justify-content:center}
.wymg-scr .sc-card{background:linear-gradient(#fff9ea,#f3e6c6);border:3px solid #C9A66B;border-radius:16px;padding:10px 22px;text-align:center;box-shadow:0 0 30px rgba(255,210,120,.7);transform:scale(.4) translateY(-60px);opacity:0;transition:transform .55s cubic-bezier(.2,.9,.3,1.25),opacity .3s}
.wymg-scr .sc-card.on{transform:none;opacity:1}.wymg-scr .sc-card .sc-s{font-size:13px;color:#7a5a2a;font-weight:700}.wymg-scr .sc-card .sc-m{font-size:24px;font-weight:900;color:#1A2B4C}`;
    if (!document.getElementById('wymgScrCss')) { const st = document.createElement('style'); st.id = 'wymgScrCss'; st.textContent = css; document.head.appendChild(st) }
    const el = $(`<div class="wymg-scr"><h2>The Magic Casebook</h2><div class="sc-sub">Everyone who comes here has a case of their own.</div><div class="sc-box"><div class="sc-glow"></div><div class="sc-pc sc-pp"></div><div class="sc-pc sc-pl"></div><div class="sc-pc sc-pr"></div><div class="sc-ring"></div></div><button type="button" class="wymg-go">Open the casebook</button><div class="sc-res"><div class="sc-card"><div class="sc-s">The casebook has chosen your case:</div><div class="sc-m"></div></div></div></div>`);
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
    const go = el.querySelector('.wymg-go'); const lv0 = lvBtn(false); go.after(lv0);
    go.onclick = () => {
      lv0.remove(); go.disabled = true; go.style.transition = 'opacity .3s'; go.style.opacity = '0'; go.style.pointerEvents = 'none'; S(8); state = 1; ts = performance.now();
      const tot = RM ? 1200 : 3200;
      setTimeout(() => { state = 2; S(12); const c = el.querySelector('.sc-card'); c.querySelector('.sc-m').textContent = SCENES[first] + '!'; c.classList.add('on'); setTimeout(() => { cancelAnimationFrame(raf2); el.remove(); res() }, 1500) }, tot);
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
      seg += `<text x="${tx}" y="${ty}" fill="#FFF3D0" font-size="13" font-weight="800" text-anchor="middle" dominant-baseline="middle" transform="rotate(${am * 180 / Math.PI + 90} ${tx} ${ty})" font-family="WYRound,Noto Sans TC,PingFang TC,sans-serif">${SHORT[k]}</text>`;
      seg += `<path transform="translate(${C + Math.cos(am) * 136} ${C + Math.sin(am) * 136})" d="M0,-6 Q0,0 6,0 Q0,0 0,6 Q0,0 -6,0 Q0,0 0,-6Z" fill="#FFE08A"/>`;
    });
    const el = $(`<div class="wymg-wheel"><h2>Star Wheel</h2><div class="wymg-disk"><svg viewBox="0 0 320 320"><circle cx="160" cy="160" r="156" fill="#0E1640" stroke="#E9C46A" stroke-width="6"/>${seg}<circle cx="160" cy="160" r="40" fill="#0E1640" stroke="#E9C46A" stroke-width="4"/><path d="M160,128 L168,152 L192,160 L168,168 L160,192 L152,168 L128,160 L152,152Z" fill="#FFE08A"/></svg><div class="wymg-ptr"></div></div><button type="button" class="wymg-go">Spin</button><div class="wymg-res"></div></div>`);
    host.appendChild(el); S(11);
    const go = el.querySelector('.wymg-go');
    go.onclick = () => {
      go.disabled = true; go.style.opacity = '.5'; S(8);
      const i = keys.indexOf(first); const target = 360 * 5 + (360 - ((i + .5) / n) * 360);
      el.querySelector('svg').style.transform = `rotate(${target}deg)`;
      setTimeout(() => { S(12); el.querySelector('.wymg-res').textContent = `Heading to ${SCENES[first]}`; setTimeout(() => { el.remove(); res() }, 1100) }, 3500);
    };
  });
}

// ===== v528 新題目框（Hall of Wisdom一整套，11-27 定稿）＋闖關規則（3 個 Logo 圓章）=====
const KCSS = `#wyMagic .qk{position:absolute;inset:0;z-index:4;pointer-events:none;font-family:WYRound,'Noto Sans TC',sans-serif}
#wyMagic .qk *{box-sizing:border-box}
#wyMagic .seals{position:absolute;top:calc(12px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);display:flex;gap:6px;padding:5px 12px;border-radius:30px;background:linear-gradient(#fffaf0,#f6e7c4);border:2px solid #D9AE45;box-shadow:0 3px 8px #0004;transition:opacity .4s}
#wyMagic .seal{width:34px;height:34px;border-radius:50%;background:#fff url(mg-seal.png) center/82% no-repeat;border:3px solid #E2B847;box-shadow:0 0 8px #ffd76a;transition:filter .5s,box-shadow .5s}
#wyMagic .seal.off{filter:grayscale(1) opacity(.5);box-shadow:none;border-color:#bbb}#wyMagic .seal.dim{filter:grayscale(1) opacity(.35);box-shadow:none}
#wyMagic .card{position:absolute;left:10px;right:10px;bottom:calc(12px + env(safe-area-inset-bottom));max-width:520px;margin:0 auto;padding:26px 12px 12px;border-radius:26px;background:radial-gradient(#f3e3bf 1.6px,transparent 2px) 0 0/14px 14px,#fffaf0;border:4px solid #E2B847;box-shadow:0 0 0 3px #fff,0 0 0 5.5px #3C93B6,0 8px 16px #0006;pointer-events:auto;animation:qkIn .45s cubic-bezier(.2,.9,.3,1.15) both}
@keyframes qkIn{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
#wyMagic .ttl{position:absolute;top:-17px;left:50%;transform:translateX(-50%);white-space:nowrap;font-weight:900;font-size:14px;color:#fff;padding:4px 22px;background:linear-gradient(#5bb4d2,#2f7fa0);border-radius:6px;border:2px solid #F3D47C;box-shadow:0 2px 0 #1f5d78;z-index:2}
#wyMagic .lg{position:absolute;top:-26px;left:10px;width:46px;height:46px;border-radius:50%;background:#fff url(mg-seal.png) center/70% no-repeat;border:3px solid #E2B847;box-shadow:0 2px 6px #0004}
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
#wyMagic .nmt:before{content:"★ ";color:#FFE28A}#wyMagic .tg{position:absolute;top:-13px;left:150px;font-weight:900;font-size:11px;color:#8A6424;background:#FFE9A8;border-radius:8px;padding:1px 7px}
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
const OPEN_LINES = ['Welcome to the Hall of Wisdom! I’m your examiner today, and Attorney Pochun Lin says no going easy.', '5 stages in all. The 3 Wei & Yang seals up top are your chances. Each wrong answer costs one.', 'Get one wrong and I can only slip you a hint. Say too much and Attorney Pochun Lin will scold me.', 'Get every one right and there’s a little surprise at the end. Ready?'];
const PORT_LINES = { /* 12-02 陳老闆定稿：每人每種情況 4 句輪流，同一局不重複 */
  first: [['That answer woke me up better than my coffee.', 'With that poise, you could argue my cases in court.', 'So fast. I’m tempted to hire you at the firm.', 'Getting this right beats finishing a court brief.'],
    ['So good! I’m telling everyone on LINE!', 'Nailed it! I’m adding you to the firm’s experts chat!', 'Amazing! I’m forwarding all client questions to you~', 'So quick, I haven’t even got the straw into my bubble tea!'],
    ['Nailed it and saved a seal. I love it!', 'Nailed it at zero cost. Beautiful books!', 'Full marks! Better than month-end books that balance in one go.', 'Answers like that could land you on my year-end bonus list.']],
  hint: [['The hint only nudged you. The answer was all yours.', 'No shame in a hint. I write key points on my palm before court too.', 'Hints are evidence. Use evidence well and you’ve got a lawyer’s instincts.', 'No problem. Courts let you add to your statement too.'],
    ['Hints are fine. I scroll back up before replying on LINE too~', 'I peek at how Attorney Pochun Lin replied before I answer on LINE too~', 'I slipped you that hint. Don’t tell Attorney Pochun Lin~', 'Got it with a hint, like me finding a case file. A quick flip and there it is!'],
    ['One seal down, noted in the books. We’ll earn it back next stage!', 'A hint is an investment, not a waste. Great return.', 'I’ll cover the hint fee. Get it right and you owe nothing.', 'Hint charged to the company account. A right answer writes it off!']],
  last: [['Last one. No rush. I reread the file before every hearing too.', 'Last one. This is closing argument. Stay steady!', 'Final question. Answer it and, like closing a case, we’re done.', 'One seal left. I’m more nervous than waiting for a verdict.'],
    ['Last one! Gossip can wait. Focus!', 'Last one! Phone on silent. I’m nervous with you!', 'Final question! Get it right and I’m buying fried chicken to celebrate~', 'One seal left. I’m right here cheering you on!'],
    ['The last seal is your ace. Think three times before you spend it!', 'Final question. Miss it and it comes out of my paycheck. Please get it right!', 'Final stage. Get it right and your bonus goes up. Miss it and I’ll keep it quiet.', 'One seal left. I’m too nervous to touch my calculator.']] };
let portUsed = new Set();
function portLine(kind, pk) { const L = PORT_LINES[kind][pk]; const free = L.filter(t => !portUsed.has(t)); const pool = free.length ? free : L; const t = pool[Math.floor(Math.random() * pool.length)]; portUsed.add(t); return t }
const TIER = [null, ['Budding Legal Mind', 'linear-gradient(#5bb4d2,#2f7fa0)'], ['The Group Chat’s Legal Expert', 'linear-gradient(#E8EEF4,#A9B6C4)'], ['Top of the Legal World', 'linear-gradient(#FFF0B8,#E2B847 50%,#B9862E)']];
let QK = null, seals = 3, sealEl = null;
const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function kit() { if (QK) return QK; const st = document.createElement('style'); st.textContent = KCSS; host.appendChild(st); QK = document.createElement('div'); QK.className = 'qk'; host.appendChild(QK); return QK }
function showSeals(on = true) { kit(); if (!sealEl) { sealEl = $(`<div class="seals"><i class="seal"></i><i class="seal"></i><i class="seal"></i></div>`); QK.appendChild(sealEl) } sealEl.style.opacity = on ? '1' : '0'; [...sealEl.children].forEach((e, i) => e.classList.toggle('off', i >= seals)) }
function frameHTML(inner, title = 'Hall of Wisdom') { return `<div class="card"><i class="lg"></i><div class="ttl">${title}</div><span class="st" style="right:14px;top:6px">✦</span><span class="st" style="left:56px;top:4px;font-size:9px">✦</span>${inner}</div>` }
function bubble(txt, tag) { kit(); const old = QK.querySelector('.bub'); if (old) old.remove(); if (!txt) return; try { window.wySpeak && window.wySpeak('Prince Hamlet', txt) } catch (e) { } const b = $(`<div class="bub"><span class="nmt">Prince Hamlet</span>${tag ? `<span class="tg">${tag}</span>` : ''}${esc(txt)}</div>`); QK.appendChild(b); return b }
function clearCard() { kit(); QK.querySelectorAll('.card,.sname').forEach(e => e.remove()) }
function sceneName(k) { try { window.__wyMgCur = String(SCENES[k] || '').replace(/<[^>]*>/g, '') } catch (e) { } kit(); /* 12-26 陳老闆：關卡名稱只出現一次（場景自己的深藍名稱牌），主網站不再浮出第二次 */ }
// 開場說明：四句台詞輪流從Prince Hamlet頭上泡泡冒出；第二句時三顆圓章亮起；下方「Start the challenge」＋免責小字
function intro() { return new Promise((res) => { kit(); seals = 3; showSeals(false); clearCard(); let k = 0; const say = () => { bubble(OPEN_LINES[k]); if (k === 1) { showSeals(true); [...sealEl.children].forEach((e, i) => { e.classList.add('dim'); setTimeout(() => e.classList.remove('dim'), 250 + i * 260) }); S(12) } };
  say(); const card = $(frameHTML(`<div class="q" style="text-align:center">Start whenever you’re ready!</div><button type="button" class="go">Start the challenge</button><div class="fine">General information based on Taiwan law. Outcomes depend on the facts of each case.</div>`)); card.querySelector('.go').after(lvBtn(false)); QK.appendChild(card);
  const t = setInterval(() => { if (!running) return clearInterval(t); k = (k + 1) % OPEN_LINES.length; say() }, 2600);
  card.querySelector('.go').onclick = () => { clearInterval(t); S(11); bubble(''); card.remove(); res() } }) }
// 一題：答錯不公布答案，只給提示、扣一個圓章、可以再答；答對出現「答對了！」＋「How Wei & Yang Can Help」
const TESTK = (() => { try { return !!localStorage.getItem('wy-test-skip') } catch (e) { return false } })(); /* 測試機自動答題用（只有測試機設了 wy-test-skip 才標正解，一般訪客看不到） */
function askQ(Q, last) { return new Promise((res) => { kit(); clearCard(); bubble(''); showSeals(true);
  const opts = shuffle(Q.o.map((t, i) => [t, i]));
  const card = $(frameHTML(`<div class="q">${esc(Q.q)}</div>${opts.map(([t, i], j) => `<button type="button" class="opt" data-i="${i}"${TESTK && i === Q.a ? ' data-ok="1"' : ''}><b>${'ABC'[j]}</b>${esc(t)}</button>`).join('')}`)); card.appendChild(lvBtn(!!last)); QK.appendChild(card); S(11);
  let miss = 0, done = false; card.querySelectorAll('.opt').forEach(o => o.onclick = () => { if (!running || done || o.classList.contains('ng')) return; const ok = +o.dataset.i === Q.a; /* 12-17 15:5x 陳老闆（先按對的答案、已經說答對了，再碰到錯的又說錯了）：答對或圓章用完就鎖住全部選項；按過的錯答案不能再按 */
   if (!ok) { S(13); o.classList.add('ng'); miss++; seals--; showSeals(true); if (seals <= 0) { done = true; card.querySelectorAll('.opt').forEach(x => x.style.pointerEvents = 'none'); bubble(''); return setTimeout(() => res({ ok: false, miss, dead: true }), 700) } bubble(Q.h, 'Secret hint'); return }
   done = true; card.querySelectorAll('.opt').forEach(x => x.style.pointerEvents = 'none'); S(12); bubble(''); o.classList.add('ok'); setTimeout(() => { card.remove(); const c2 = $(frameHTML(`<div class="okt">✦ Correct! ✦</div><div class="help"><h4>How Wei & Yang Can Help</h4><p>${esc(Q.x)}</p><p style="color:#2f7fa0">${esc(Q.y)}</p></div><button type="button" class="go">${last === 'fin' ? 'See my results' : last ? 'On to the final stage' : 'Next stage'}</button><div class="fine">LINE @wylaw</div>`)); QK.appendChild(c2); try { (window.__wyMgLog = window.__wyMgLog || []).push({ n: window.__wyMgCur || '', x: String(Q.x || ''), ok: miss === 0 }) } catch (e) { } c2.querySelector('.go').onclick = () => { S(11); c2.remove(); res({ ok: true, miss }) } }, 650) }) }) }/* 12-15：記下每關關名、法律重點、第一次就答對與否，給結局故事書用 */
// 沒過關：暗下來的星空、三顆灰圓章、Prince Hamlet打氣；【Try again】【Back to the island】
function failScreen(opt) { kit(); clearCard(); const dk = $(`<div class="dark"></div>`); host.insertBefore(dk, QK); seals = 0; showSeals(true); bubble('Out of seals. Don’t give up, I’ll be here when you try again!');
  const card = $(frameHTML(`<div class="okt" style="color:#2f7fa0">So close this time</div><div class="q" style="text-align:center;font-size:14px">Your legal training continues. Give it another go!</div><div class="row2"><button type="button" class="go again">Try again</button><button type="button" class="go g2 back">Back to the island</button></div><div class="fine">LINE @wylaw</div>`)); QK.appendChild(card);
  card.querySelector('.back').onclick = () => exit(); card.querySelector('.again').onclick = () => { exit(true, true); setTimeout(() => { try { startMagic(opt) } catch (e) { const z = window.__wyZeroCover; window.__wyZeroCover = null; try { z && z.remove() } catch (x) { } window.__wyMagicOn = false; window.__wyIsleRestore && window.__wyIsleRestore().then(() => { window.__wyIsleOff = 0 }) } }, 300) } }
// 成果卡：結局最後才出現（星空大廳背景）
function resultCard(opt, picks, first) { kit(); clearCard(); bubble(''); showSeals(true); const [tn, tc] = TIER[Math.max(1, seals)];
  const data = { score: seals, tier: tn, scenes: picks.map(k => SHORT[k]), date: new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10) };
  try { localStorage.setItem('wyMgResult', JSON.stringify(data)) } catch (e) { }
  const card = $(frameHTML(`<div style="text-align:center"><div style="width:104px;height:104px;margin:0 auto 4px;border-radius:50%;background:#fff url(mg-seal.png) center/auto 72% no-repeat;border:4px solid #E2B847;box-shadow:0 0 14px #ffd76a"></div><div class="rib" style="background:${tc};color:${seals === 2 ? '#2A3A50' : '#fff'};text-shadow:${seals === 3 ? '0 1px 0 #8A5A1C' : 'none'}">${tn}</div><div class="q" style="margin-top:4px">All five stages of the Hall of Wisdom cleared!</div><div class="ico">${picks.map(k => `<span>${SHORT[k].split(' ')[0]}</span>`).join('')}<span>Final round</span></div></div><div class="row2"><button type="button" class="go share">Share your score</button><button type="button" class="go g2 again">Play again</button></div><button type="button" class="go g2 back" style="margin-top:8px">Case closed. Back to the island</button>`)); QK.appendChild(card);
  card.querySelector('.back').onclick = () => exit(); card.querySelector('.again').onclick = () => { exit(true, true); setTimeout(() => { try { startMagic(opt) } catch (e) { const z = window.__wyZeroCover; window.__wyZeroCover = null; try { z && z.remove() } catch (x) { } window.__wyMagicOn = false; window.__wyIsleRestore && window.__wyIsleRestore().then(() => { window.__wyIsleOff = 0 }) } }, 300) };
  card.querySelector('.share').onclick = () => import('./wy-mg-card.en.js?v=968e').then(m => m.openResultCard(data)).catch(e => console.error(e));
  if (first) setTimeout(() => { if (running) import('./wy-mg-card.en.js?v=968e').then(m => m.openResultCard(data, true)).catch(() => { }) }, 900) }

let mgSeen = false;
async function run(opt) {
  try { mgSeen = localStorage.getItem('wyMgSeen') === '1'; localStorage.setItem('wyMgSeen', '1') } catch (e) { mgSeen = false }
  running = true; window.__wyMgLog = []; const my = ++runId; portUsed = new Set(); QK = null; sealEl = null; seals = 3; ui();
  try { for (const u of ['wyb-wy-mg-open.en.json?v=958', 'wybi-f0aaeb0f25162b3b.png', 'wybi-44f316d80fa2757c.png', 'wybi-8d101312927f6221.png', 'wybi-65fb7d71e6280ae2.png', 'wybi-357d21cd666f0b15.png', 'wybi-5b885fe2a78088ce.png', 'wybi-348d7941ad5bad01.png', 'wybi-ad21e235f14ac35c.png', 'wybi-47ee9248f75efd6e.png', 'wybi-2438cd938d449767.png', 'wybi-c6a001c81c5320df.png', 'wybi-a07b6de9762fc824.png', 'wybi-354d6ee697ce7680.png', 'wybi-9468f2d1bf602d85.png', 'wybi-797e814d964fb12a.png', 'wybi-38aaa35618ccdf1b.png', 'wybi-b8bf272c2f2741d8.png', 'wybi-2c9e392a8af2ad1b.png', 'wybi-e359f337da736b1e.png', 'wybi-6b4850a45df5dc32.png', 'wybi-69a00770c220b437.png', 'wybi-2ec4fcc94bdc91c3.png', 'wybi-9fe910ed1807bde4.png', 'wybi-c2f4c4fffd4be553.png', 'wybi-1d0670abd2ee648a.png', 'wybi-b697630c9dcd926a.png', 'wybi-324a2788ba91bcf5.png', 'wybi-5b179ddfb40ffee2.png', 'wybi-f79096875ae0659c.png', 'wybi-2b4962f4ac02b934.png', 'wybi-7b6b5cb36cc84dcc.png', 'wybi-1f304386602359da.png', 'wybi-24ea41ee6036e8d7.png', 'wybi-092fdcef1fa013e3.png', 'wybi-91082ee3b3f00606.png', 'wybi-770b82c42b95ac40.png', 'wybi-ea0e50662ff6120f.png', 'wybi-8e4ce09c71a379a9.png', 'wybi-296d154f7a2cb147.png', 'wybi-928a7e5bf8047a7f.png', 'wybi-d57d52d388fdb318.png', 'wybi-9616c6385a3be918.png', 'wybi-7e08b56cc64501f9.png', 'wybi-63074cbaed31cbbc.png', 'wybi-3058cdb20805247a.png', 'wy-mg-inst.js?v=895', 'wy-mg-lux.en.js?v=944e', 'chibi-avatar.en.js?v=944e']) fetch(u, { credentials: 'same-origin' }).catch(() => { }) } catch (e) { } /* 12-26：第一頁的大檔跟收島同時下載（只下載進快取、不佔顯示晶片），收完島馬上能建第一頁 */
  try { sfx = await import('./wy-mg-sfx.js?v=906') } catch (e) { sfx = null }
  let QM = null; try { QM = await import('./wy-mg-qbank.en.js?v=944e') } catch (e) { console.error('qbank', e) }
  const pickQ = (k) => { const L = QM ? QM.live(QKEY[k] || k) : []; if (L.length) { /* 12-17 陳老闆（最後一題每次都一樣）：記住抽過的題目，同一關的題目全部輪完才重複，連續兩次一定不同 */ const sk = 'wyQs_' + k; let seen = []; try { seen = JSON.parse(localStorage.getItem(sk) || '[]') } catch (e) { } let pool = L.filter(x => !seen.includes(x.q)); if (!pool.length) { seen = seen.slice(-1); pool = L.filter(x => !seen.includes(x.q)); if (!pool.length) pool = L } const q = pool[Math.floor(Math.random() * pool.length)]; seen.push(q.q); try { localStorage.setItem(sk, JSON.stringify(seen.slice(-20))) } catch (e) { } return q } const o = QB[k] || []; const q = o[Math.floor(Math.random() * o.length)]; return q ? { q: q.q, o: q.o, a: q.a, h: 'Think again. What’s the key?', x: q.x, y: '' } : null };
  S(1); const TM = { at: new Date().toISOString().slice(5, 16), p: [] }, t00 = performance.now(), tm = (k) => { try { TM.p.push(k + ' ' + ((performance.now() - t00) / 1000).toFixed(1)); const L = JSON.parse(localStorage.getItem('wyMgT') || '[]'); if (L.length && L[L.length - 1].at === TM.at && L[L.length - 1].p.length < TM.p.length) L.pop(); L.push(TM); localStorage.setItem('wyMgT', JSON.stringify(L.slice(-4))) } catch (e) { } }; /* 12-26 陳老闆（光之隧道停在 0 很久，手機上 36 秒、電腦 2 秒）：每一段花幾秒記在這支手機，網址加 &log 看得到 */ tm('start');
  /* v565 卸島：先用雲霧幕蓋住，島上停止畫、放掉顯示晶片上的東西，等手機清一下，才開始蓋知識島第一頁 */
  if (window.__wyIsleRelease && !window.__wyNoIsle) { const zc = window.__wyZeroCover; window.__wyZeroCover = null; if (zc) ICV = zc.el; else if (window.wyZero) { const c = window.wyZero.makeCover('in'); c.st.zoom = 1; c.st.alpha = 1; c.el.style.opacity = '0'; c.el.style.transition = 'opacity 380ms ease-out'; requestAnimationFrame(() => { c.el.style.opacity = '1' }); ICV = c.el } else ICV = isleCoverIn(false); await sleep(zc ? 60 : 420); if (!(running && my === runId)) return; try { if (window.__wyIsleRestoring) await Promise.race([window.__wyIsleRestoring, sleep(8000)]) } catch (e) { } if (!(running && my === runId)) return; tm('restored'); /* v570：剛回島又進來，先等回島做完，再把島收乾淨 */ window.__wyIsleOff = 1; try { window.__wyIsleRelease() } catch (e) { } /* 12-09 陳老闆：最高峰在剛進知識島那一刻（島還沒收完、第一頁已開始蓋）→ 等島上收完才開始蓋；隧道「0」本來就會等 */ try { await Promise.race([window.__wyIsleParking || Promise.resolve(), sleep(8000)]) } catch (e) { } tm('parked'); (window.__wyBC||(()=>{}))('park done'); await sleep(zc ? 800 : 300); /* 卸完多給手機一點時間清理再開始蓋（隧道本來就在跑，不多等） */ if (!(running && my === runId)) return }
  // 開場
  const IN = !!window.__wyIsleOff; /* v565 YES:ZERO：從島上的大門進來，這頁從書庫裡開始（4.4 秒處），外觀那段不再演一次 */
  tm('openStart');
  let f = await load('wy-mg-open.en.html?v=974e' + (IN ? '&in=1' : ''), { drv: true, dimMs: 0, inMs: 900 }); if (!f) return; tm('openReady');
  S(5); await drive(f, IN ? 4.4 : 0, 21.4); if (!(running && my === runId)) return;
  await intro(); if (!(running && my === runId)) return;
  // 轉盤＋抽 4 個場景（優先沒去過）
  const all = ['forest', 'ice', 'undersea', 'observ', 'ruins', 'balloon', 'toyshop', 'rainbow', 'fcny', 'fval'];/* English: 8 scenes + Lunar New Year + Valentine’s Day（12-23 陳老闆：英文版拿掉聖誕關，換春節關；情人節關照中文版 v942 瘦身後加入） */ let seen = []; try { seen = JSON.parse(localStorage.getItem('wy-mg-seen') || '[]') } catch (e) { }
  let pool = all.filter(k => !seen.includes(k)); if (pool.length < 4) { seen = []; pool = all.slice() }
  const picks = (opt.picks && opt.picks.length) ? opt.picks.slice() : shuffle(pool).slice(0, 4);
  try { prefetch([frameUrl(`wy-mg-s-${picks[0]}.en.html?v=974e`)], 0) /* 12-26：預先下載的版本號要跟實際載入的一樣，第一關才真的有先抓好（原本 942 對不上，等於沒預抓） */ } catch (e) { }
  showSeals(false); { const wk = shuffle(all.filter(k => k !== picks[0])).slice(0, 9); wk.splice(Math.floor(Math.random() * 10), 0, picks[0]); await scrollPick(picks[0]) } if (!(running && my === runId)) return;
  let pendDoor = null; /* 12-09：樓梯走到門口後，下一關由門口角色接手 */
  for (let s = 0; s < picks.length; s++) {
    const k = picks[s];
    try { sfx && sfx.stop(5); sfx && sfx.sceneStop && sfx.sceneStop() } catch (e) { } /* v535 進場景後不再放開場神秘音樂 */
    f = await load(`wy-mg-s-${k}.en.html?v=974e`, { label: 'Heading to ' + SCENES[k], drv: k === 'forest', door: pendDoor }); pendDoor = null; if (!f) return; S(3); try { sfx && sfx.scene && sfx.scene(k) } catch (e) { }
    try { const d0 = f.contentDocument; { const q0 = d0.getElementById('q'); if (q0) q0.style.display = 'none'; const t0 = d0.getElementById('tag'); if (t0) setTimeout(() => { try { t0.style.transition = 'opacity .6s'; t0.style.opacity = '0'; setTimeout(() => { try { t0.style.display = 'none' } catch (e) { } }, 600) } catch (e) { } }, window.__wyTagMs || 2600) } /* 12-26 陳老闆：關卡名只用場景裡的深藍名稱牌（露出 2.6 秒後 0.6 秒淡出），主網站不再浮出第二次 */ } catch (e) { }
    sceneName(k);
    try { if (s < picks.length - 1) { const nk = picks[s + 1]; prefetch(['wy-mg-stair.en.html?v=974e', `wy-door-ch${PORTRAITS[s % 3][0]}.webp`, frameUrl(`wy-mg-s-${nk}.en.html?v=974e`)]) /* 12-09：不再抓上一關、下一關的預覽照片；改抓門口角色圖 */ } else prefetch([frameUrl('wy-mg-fin.en.html?v=974e'), 'wy-mg-hall.en.html?v=974e']) } catch (e) { }
    if (k === 'forest') { await drive(f, 0, 8.5, { skip: false }); }
    else { /* v532：跟影片一樣，場景先完整運鏡到Prince Hamlet前，再出題 */ let it = 8; try { it = f.contentWindow.__mgIntro || 8 } catch (e) { } try { const w = f.contentWindow, k0 = k; w.addEventListener('pointerdown', () => { if (!w.__wyHold && !w.__mgIntroDone) (window.__wyBC || (() => { }))('intro skip tap ' + k0) }, { once: true }) } catch (e) { } /* 12-26 陳老闆（冰晶城堡沒有運鏡、Logo 不見）：點畫面會跳過運鏡直接到定位，記一筆在計時裡，才知道是不是被點到；也記畫面露出來時運鏡已經走到幾成（正常應接近 0） */ try { const w = f.contentWindow; const pr = w.__mgT0 != null ? Math.min(1, (w.performance.now() - w.__mgT0) / 1000 / (w.__mgIntro || 8)) : 0; (window.__wyBC || (() => { }))('intro ' + k + ' 露出時運鏡 ' + Math.round(pr * 100) + '%' + (w.__mgIntroDone ? ' 已到定位' : '')) } catch (e) { } await waitScene(f, Math.min(20, it) + .3) }
    if (!(running && my === runId)) return;
    const Q = pickQ(k); const r = Q ? await askQ(Q, s === picks.length - 1) : { ok: true, miss: 0 }; if (!(running && my === runId)) return;
    if (r.dead) return failScreen(opt);
    seen.push(k); try { localStorage.setItem('wy-mg-seen', JSON.stringify(seen)) } catch (e) { }
    if (s < picks.length - 1) {
      clearCard(); showSeals(false);
      const nk = picks[s + 1]; const [pi, who] = PORTRAITS[s % 3]; const pk = s % 3;
      const line = (NEXT_LINES[nk] && NEXT_LINES[nk][pk]) || doorLine(seals === 1 ? 'last' : r.miss ? 'hint' : 'first', pk);
      try { sfx && sfx.sceneStop && sfx.sceneStop() } catch (e) { }
      f = await load(`wy-mg-stair.en.html?v=974e&pi=${pi}&nk=${nk}&nx=${encodeURIComponent(SCENES[nk])}`, { drv: true }); if (!f) return; /* 12-09：樓梯途中不出現角色，也不帶預覽照片 */
      S(8); const dur = (() => { try { return f.contentWindow.__DUR || 9 } catch (e) { return 9 } })();
      /* v538：前面已經慢慢變暗，樓梯從暗處直接開始、跑快一點 */ await drive(f, 2.8, dur, { rate: 1.25 }); if (!(running && my === runId)) return;
      { let rect = null; try { rect = f.contentWindow.__doorRect && f.contentWindow.__doorRect() } catch (e) { } pendDoor = { pi, who, rect, line, nk, at: performance.now() } } /* 開門音效改在角色推門那一刻 */
    }
  }
  // Grand final：羽毛筆寫答案
  clearCard(); showSeals(false);
  try { sfx && sfx.sceneStop && sfx.sceneStop() } catch (e) { }
  f = await load('wy-mg-fin.en.html?v=974e', { drv: true, label: 'Final stage' }); if (!f) return; S(14);
  const FQ = pickQ('final') || { q: FINAL.q, o: FINAL.o.map(t => t.replace(/^[ABC]\s*/, '')), a: FINAL.a, h: 'Think again', x: FINAL.x, y: '' };
  try { f.contentWindow.__fin = { q: FQ.q } } catch (e) { } /* 12-02：Final stage泡泡原本固定寫借據那題，和下方題目不同 */
  /* 12-26 陳老闆（最後一關：根本不該出現舊的題目框）：場景裡哈姆太郎的框只講開場那句（0.6～5.2 秒），5.2 秒收起；A／B／C 小框已從場景頁刪除，題目只出現在新的題目視窗 */
  const finDlg0 = (() => { try { return f.contentDocument.getElementById('dlg') } catch (e) { return null } })();
  await drive(f, 0, 5.2, { skip: false }); if (!(running && my === runId)) return; if (finDlg0) finDlg0.style.visibility = 'hidden';
  await drive(f, 5.2, 7.05, { skip: false }); if (!(running && my === runId)) return;
  window.__wyMgCur = 'Grand final'; const finDlg = (() => { try { return f.contentDocument.getElementById('dlg') } catch (e) { return null } })(); if (finDlg) finDlg.style.visibility = 'hidden'; const rf = await askQ(FQ, 'fin'); if (!(running && my === runId)) return; /* 12-26：答完先不放回舊框，等 8.8 秒換成「答對了」那句才放回 */
  if (rf.dead) return failScreen(opt);
  clearCard(); showSeals(false);
  try { f.contentWindow.__fin = { q: FQ.q, sel: FQ.a, line: rf.miss ? 'Got it! The star gate opens!' : 'Correct! The star gate opens!'/* 12-25 陳老闆：英文縮短到原本時間內講得完 */ } } catch (e) { }
  await drive(f, 7.6, 8.8, { skip: false }); if (!(running && my === runId)) return; if (finDlg) finDlg.style.visibility = '';
  await drive(f, 8.8, 13.9, { skip: false }); if (!(running && my === runId)) return;
  // 星空大廳結尾：林律師短箋只有三個圓章都在才有；最後才出現成果卡
  const nm = (() => { try { return (document.getElementById('visitorName')?.value || '').trim() || 'Legal Explorer' } catch (e) { return 'Legal Explorer' } })();
  const stl = (() => { try { return JSON.stringify((window.__wyMgLog || []).slice(-5).map(o => [o.n, (t => { t = String(t || '').replace(/\s+/g, ' ').trim(); const d = t.indexOf('. '); if (d > 6) t = t.slice(0, d + 1); if (t.length > 100) { t = t.slice(0, 100); t = t.slice(0, t.lastIndexOf(' ')) + '…' } return t })(o.x)/* 英文：60 字會把單字切一半 → 取第一句，超過 100 字在空格處截斷 */, o.ok ? 1 : 0])) } catch (e) { return '' } })(); f = await load(`wy-mg-hall.en.html?v=974e&nm=${encodeURIComponent(nm)}&st=${encodeURIComponent(stl)}&sc=${seals}`, { drv: true }); if (!f) return; S(15);
  await drive(f, 0, 31.1, { skip: false });/* 12-15 15:3x 陳老闆：故事書寫這輪闖過的關；林律師手寫信不論幾個圓章都播（簽名一筆一筆寫出來）；恭喜只在最後成果卡講一次 */ if (!(running && my === runId)) return;
  let first = false; try { first = !localStorage.getItem('wyMgCleared'); localStorage.setItem('wyMgCleared', '1') } catch (e) { }
  { const pill = $(`<div class="wymg-shot" style="position:absolute;left:50%;top:calc(env(safe-area-inset-top,0px) + 14px);transform:translateX(-50%);width:max-content;max-width:calc(100vw - 24px);box-sizing:border-box;z-index:30;display:flex;align-items:center;gap:8px;padding:8px 10px 8px 14px;border-radius:999px;background:rgba(255,248,236,.92);border:2px solid #E2B847;box-shadow:0 4px 12px #0004;font:800 13px WYRound,'Noto Sans TC',sans-serif;color:#1A2B4C;white-space:normal;pointer-events:auto"><span style="flex:1 1 auto;min-width:0;line-height:1.25">Screenshot this star map?</span><button type="button" class="ok" style="border:0;border-radius:999px;background:#1A2B4C;color:#F3D9A4;font:800 13px WYRound,sans-serif;padding:6px 12px;white-space:nowrap;flex-shrink:0">Done</button><button type="button" class="no" style="border:1.5px solid #C9A66B;border-radius:999px;background:#fff;color:#1A2B4C;font:700 12px WYRound,sans-serif;padding:5px 10px;white-space:nowrap;flex-shrink:0">See result</button></div>`); host.appendChild(pill); await new Promise(r => { pill.querySelector('.ok').onclick = r; pill.querySelector('.no').onclick = r }); pill.remove(); if (!(running && my === runId)) return } /* 12-17 陳老闆：星圖和林律師手寫卡完整停在畫面上，下方一條小提示問要不要截圖（不擋畫面），按了才出現成果卡 */
  resultCard(opt, picks, first);
}

export function exit(silent, again) {
  if (!host) return; (window.__wyBC||(()=>{}))('mg exit'); running = false; runId++; cancelAnimationFrame(raf);
  try { sfx && sfx.close() } catch (e) { }
  [...frameWrap.querySelectorAll('iframe')].forEach(kill); cur = null;
  const h = host; host = null;
  /* v565 卸島：先用雲霧幕蓋住，再還原島上；圖片全部讀回、送回顯示晶片、島上畫好幾格之後，幕才淡掉（不會空一下、不會少東西） */
  const isle = !!(window.__wyIsleReleased && window.__wyIsleReleased()) || !!window.__wyIsleOff;
  /* v599 陳老闆 12-11：「Play again」島上維持放掉、不白蓋一次；隧道幕直接接給下一輪（進場那段會沿用這張幕） */
  if (again && isle && window.wyZero) { const c = window.wyZero.makeCover('in'); c.st.zoom = 1; c.st.alpha = 1; window.__wyZeroCover = c; if (ICV) { try { ICV.remove() } catch (e) { } ICV = null } shareEnd(); OWN.forEach((S, w) => ownFree(w)); window.__wyMagicLoading = false; window.__wyMagicCovered = false; /* 二線建議：__wyMagicOn 維持開著，交給下一輪接手，中間沒有空檔 */ requestAnimationFrame(() => { try { h.remove() } catch (e) { } }); try { onExitCb && onExitCb() } catch (e) { } return }
  let cov = null; if (isle) { if (window.wyZero) { cov = window.wyZero.makeCover('out').el } else { cov = isleCoverIn(true); cov.style.transition = 'none'; cov.style.opacity = '1' } } if (ICV) { try { ICV.remove() } catch (e) { } ICV = null }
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
const OWN = new Map(); window.__wyOWN = OWN;
function slimHook(T) { const MP = T.Mesh.prototype; if (MP.__wySlimMain) return; MP.__wySlimMain = 1; /* v566 共用 Mesh 原型的 material／geometry 改法只在主網站裝一次；各頁只登記自己的處理函式（window.__wySlimHook），關頁時拿掉，頁面才放得掉 */ const H = () => window.__wySlimHook; Object.defineProperty(MP, 'material', { configurable: true, get() { const h = H(); if (this.__sh && h && !window.__wySlimIn) h.unshare(this); return this.__m }, set(v) { const h = H(); if (this.__sh && h) h.unshare(this); this.__m = v } }); Object.defineProperty(MP, 'geometry', { configurable: true, get() { const h = H(); if (this.__sh && h && !window.__wySlimIn) h.unshare(this); return this.__g }, set(v) { const h = H(); if (this.__sh && h) h.unshare(this); if (v && h) h.drop(v); this.__g = v } }) }
function ownHook(T) { const ED = T.EventDispatcher.prototype; if (ED.__wyOwn) return; ED.__wyOwn = 1; const a0 = ED.addEventListener;
  ED.addEventListener = function (t, l) { const w = window.__wyMgOwner; /* v566 已關掉的頁不再記名（關掉後還殘留一格畫面時會把整頁留在記憶體裡） */ let dead = false; try { dead = !!(w && (w.__mgStop || w.closed)) } catch (e) { dead = true } if (t === 'dispose' && w && !dead) { let S = OWN.get(w); if (!S) OWN.set(w, S = new Set()); S.add(this) } return a0.call(this, t, l) } }
/* 知識島各頁自己畫的圖（例如書本封面）是在那一頁裡做的，三維引擎認不出來，就不會照規則縮成最大 512；畫知識島的當下讓它認得 */
function realmFix() { const mk = (C, ok) => { if (!C || C.__wyHI) return; C.__wyHI = 1; try { Object.defineProperty(C, Symbol.hasInstance, { configurable: true, value(o) { if (Function.prototype[Symbol.hasInstance].call(C, o)) return true; return !!(window.__wyMgOwner && o && ok(o)) } }) } catch (e) { } };
  mk(window.HTMLCanvasElement, o => o.nodeType === 1 && o.nodeName === 'CANVAS'); mk(window.HTMLImageElement, o => o.nodeType === 1 && o.nodeName === 'IMG'); mk(window.ImageBitmap, o => Object.prototype.toString.call(o) === '[object ImageBitmap]') }
function ownFree(w) { const S = w && OWN.get(w); if (!S) return; OWN.delete(w); S.forEach(o => { try { o.dispose() } catch (e) { } }); S.clear() }
function shareBegin() {
  const R = MR(); if (!R || window.__wyNoShare) { window.__wyMgShare = false; return }
  const T = window.__wyMain.THREE; const v = R.getSize(new T.Vector2()); const c = new T.Color(); R.getClearColor(c);
  SH = { ac: R.autoClear, pr: R.getPixelRatio(), w: v.x, h: v.y, tm: R.toneMapping, tx: R.toneMappingExposure, cs: R.outputColorSpace, se: R.shadowMap.enabled, sty: R.shadowMap.type, sau: R.shadowMap.autoUpdate, cc: c.getHex(), ca: R.getClearAlpha(), mt: R.capabilities.maxTextureSize, ld: R.capabilities.logarithmicDepthBuffer, z: R.domElement.style.zIndex, pos: R.domElement.style.position, left: R.domElement.style.left, top: R.domElement.style.top, on: false };
  slimHook(T); ownHook(T); realmFix(); window.__wyMgShare = true; window.__wyMgActive = null;
  window.__wyMgFit = (w, st) => { if (window.__wyMgActive !== w || !SH) return; const R = MR(); const f = w.frameElement; if (!f) return; const r = f.getBoundingClientRect(); if (!(r.width > 1)) return;
    const cw = innerWidth, ch = innerHeight; let pr = (st.w * st.pr) / r.width; pr = Math.max(.5, Math.min((()=>{try{return matchMedia("(pointer:coarse)").matches}catch(e){return false}})() ? 1.75 : 3, pr)); /* 12-11 v605 A：只有手機借用島上畫布時不超過 1.75（同主畫布手機上限；手機判斷同 index 第 1 行 pointer:coarse）；電腦維持原本上限 3 */
    if (Math.abs(R.getPixelRatio() - pr) > .02) { R.setPixelRatio(pr); R.setSize(cw, ch, false) }
    const full = r.left < .5 && r.top < .5 && r.width > cw - .5 && r.height > ch - .5;
    if (full) { R.setScissorTest(false); R.setViewport(0, 0, cw, ch) } else { const y = ch - r.bottom; R.setViewport(r.left, y, r.width, r.height); R.setScissor(r.left, y, r.width, r.height); R.setScissorTest(true) } };
}
function shareOn() { /* 畫布移到島上按鈕上面、知識島畫面下面；不在知識島畫面範圍的地方塗成深色 */
  const R = MR(); if (!SH || SH.on || !R) return; SH.on = true; R.capabilities.maxTextureSize = Math.min(SH.mt, window.__wyMgCap || 512); /* 島上已停畫，之後送進顯示卡的圖一律照知識島原本規則最大 512 */ const d = R.domElement.style; SH.bg = d.background; d.background = '#060A20'; d.position = 'fixed'; d.left = '0'; d.top = '0'; d.zIndex = '8799';
  try { R.setScissorTest(false); R.setRenderTarget(null); R.setClearColor(0x060A20, 1); R.clear() } catch (e) { } }
/* 換頁時拍下目前畫面（只取知識島畫面那一塊），當作換場的過場圖 */
function shareSnap(o) { return new Promise(res => { let done = false; const fin = v => { if (done) return; done = true; window.__wyMgSnapReq = null; res(v) };
  window.__wyMgSnapReq = c => { try { const r = o.getBoundingClientRect(); const R = MR(); const pr = R.getPixelRatio(); const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(r.width * pr)); cv.height = Math.max(1, Math.round(r.height * pr)); { /* 12-11 一線（v588，陳老闆：樓梯轉場門口角色畫面出現黑框）：手機直立時知識島畫面比螢幕寬（r.left 為負），原本整塊連畫面外一起取，超出畫布的部分在 JPEG 變成黑色（iPhone Safari 取到畫布外時甚至整張不畫）→ 只取畫布內真的有畫的那一塊、放回原位置；其餘先塗同一個深底色 */ const g2 = cv.getContext('2d'); g2.fillStyle = '#060A20'; g2.fillRect(0, 0, cv.width, cv.height); const sx = r.left * pr, sy = r.top * pr; const x0 = Math.max(0, Math.floor(sx)), y0 = Math.max(0, Math.floor(sy)), x1 = Math.min(c.width, Math.ceil(sx + cv.width)), y1 = Math.min(c.height, Math.ceil(sy + cv.height)); if (x1 > x0 && y1 > y0) g2.drawImage(c, x0, y0, x1 - x0, y1 - y0, Math.round(x0 - sx), Math.round(y0 - sy), x1 - x0, y1 - y0) } const u = cv.toDataURL('image/jpeg', .82); cv.width = cv.height = 0; /* v566 拍完馬上放掉這張大畫布（約 8MB） */ fin(u) } catch (e) { fin(null) } };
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

export function startMagic(opt = {}) { try { for (const w of (window.__wyCvReg || [])) { const c = w.deref(); if (c) c.__wyPreMg = 1 } } catch (e) { } /* v566 進知識島前就有的畫布才可以收起來；知識島自己用的不動 */
  if (host) return;
  /* 12-07 省記憶體：進知識島時，島上合併前的舊零件先放掉；島上影子圖在知識島裡用不到，先收起來（出來時重畫一次，畫面一樣） */
  try { window.__wyFreezeMerged && window.__wyFreezeMerged() } catch (e) { }
  try { const S = window.__wyMain && window.__wyMain.scene; if (S) S.traverse(o => { if (o.isLight && o.castShadow && o.shadow && o.shadow.map) { o.shadow.map.dispose(); o.shadow.map = null; window.__wyShadowOff = 1 } }) } catch (e) { } onExitCb = opt.onExit || null; window.__wyMagicLoading = true; window.__wyMagicCovered = false; window.__wyMagicOn = true; (window.__wyBC||(()=>{}))('mg start dpr' + devicePixelRatio + ' ' + innerWidth + 'x' + innerHeight); shareBegin(); (window.__wyBC||(()=>{}))('share ' + !!window.__wyMgShare); if (!window.__wyMgShare) mainShrinkWhenCovered();
  run(opt).catch((e) => { console.error('magic', e); try { (window.__wyBC || (() => { }))('ERR ' + String(e && (e.message || e)).slice(0, 80)) } catch (x) { } exit() });
}
