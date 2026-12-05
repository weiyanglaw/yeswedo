// v524 動森式人物對話（先用在夢奇奇，之後其他人物可共用）
// 對話框在畫面下方、左上角名字標籤（城堡寶藍＋金邊）、字一個一個出、點一下換句、中英日選項在對話框右上
const CSS = `#wyTalk{position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:min(94vw,460px);z-index:9400;font-family:'PingFang TC','Noto Sans TC','Hiragino Sans',system-ui;animation:wtIn .3s cubic-bezier(.3,1.4,.5,1)}
@keyframes wtIn{0%{transform:translate(-50%,30px);opacity:0}100%{transform:translateX(-50%);opacity:1}}
#wyTalk .bx{position:relative;min-height:118px;padding:26px 20px 20px;border-radius:34px;background:#FFF8EA;border:4px solid #EBCB82;box-shadow:inset 0 0 0 2px #fff,0 6px 0 #C99A45,0 12px 22px rgba(0,0,0,.3);font:800 17px/1.6 inherit;color:#4A3420;cursor:pointer;box-sizing:border-box}
#wyTalk .nm{position:absolute;left:18px;top:-18px;padding:5px 16px;border-radius:999px;background:linear-gradient(#6C8FDB,#5277CC 55%,#3E5FAE);color:#FFF8EA;font:900 15px/1.2 inherit;border:2.5px solid #fff;box-shadow:0 0 0 2.5px #E6C27A,0 4px 0 2.5px #C99A45;transform:rotate(-3deg);letter-spacing:1px}
#wyTalk .lg{position:absolute;right:16px;top:-16px;display:flex;gap:4px}
#wyTalk .lg button{min-width:38px;height:30px;padding:0 8px;border-radius:999px;border:2.5px solid #fff;background:#FFF3D2;color:#8A6424;font:900 13px/1 inherit;box-shadow:0 0 0 2px #E6C27A,0 3px 0 2px #D2A955;cursor:pointer}
#wyTalk .lg button.on{background:radial-gradient(circle at 50% 30%,#A7BEEB,#5277CC 60%,#3E5FAE);color:#fff}
#wyTalk .nx{position:absolute;right:20px;bottom:10px;width:0;height:0;border-left:9px solid transparent;border-right:9px solid transparent;border-top:12px solid #E6A94A;animation:wtB .8s ease-in-out infinite;opacity:0}#wyTalk .nx.on{opacity:1}
@keyframes wtB{50%{transform:translateY(4px)}}
#wyTalk .x{position:absolute;right:-6px;bottom:-14px;width:34px;height:34px;border-radius:50%;background:#fff;border:3px solid #F0C96A;box-shadow:0 3px 0 #E0A94A;color:#8A6424;font:900 18px/27px system-ui;text-align:center;padding:0;cursor:pointer;display:none}`;
let el = null, cur = null;
export function openTalk({ name, lines, lang = 'zh', onEnd }) {
  if (!document.getElementById('wyTalkCss')) { const s = document.createElement('style'); s.id = 'wyTalkCss'; s.textContent = CSS; document.head.appendChild(s); }
  closeTalk(true);
  const L = { zh: '中', en: 'EN', ja: '日' };
  el = document.createElement('div'); el.id = 'wyTalk';
  el.innerHTML = `<div class="bx"><div class="nm"></div><div class="lg">${Object.keys(lines).map(k => `<button type="button" data-l="${k}">${L[k] || k}</button>`).join('')}</div><div class="tx"></div><i class="nx"></i></div>`;
  el.querySelector('.nm').textContent = name; document.body.appendChild(el);
  cur = { i: 0, lang: lines[lang] ? lang : Object.keys(lines)[0], lines, onEnd, t: null, full: false };
  const tx = el.querySelector('.tx'), nx = el.querySelector('.nx');
  const setLang = () => el.querySelectorAll('.lg button').forEach(b => b.classList.toggle('on', b.dataset.l === cur.lang));
  const type = () => { clearInterval(cur.t); const s = [...cur.lines[cur.lang][cur.i]]; let k = 0; tx.textContent = ''; cur.full = false; nx.classList.remove('on');
    cur.t = setInterval(() => { k++; tx.textContent = s.slice(0, k).join(''); if (/哈姆/.test(name) ? k % 2 === 1 : k % 3 === 1) { try { if (window.wyVoice && /哈姆/.test(name)) window.wyVoice(name, s[k - 1]); else if (window.wySfx) window.wySfx('tap') } catch (e) { } } if (k >= s.length) { clearInterval(cur.t); cur.full = true; nx.classList.add('on') } }, 38); };
  setLang(); type();
  el.querySelector('.lg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); cur.lang = b.dataset.l; setLang(); type(); });
  el.querySelector('.bx').addEventListener('click', () => {
    if (!cur) return; if (!cur.full) { clearInterval(cur.t); tx.textContent = cur.lines[cur.lang][cur.i]; cur.full = true; nx.classList.add('on'); return }
    cur.i++; if (cur.i >= cur.lines[cur.lang].length) { closeTalk(); return } type();
  });
}
export function closeTalk(silent) { if (!el) return; clearInterval(cur && cur.t); const f = cur && cur.onEnd; el.remove(); el = null; cur = null; if (!silent && f) f(); }
export const MQ_LINES = {
  zh: ['歡迎來到有法度！我是德威陽的客戶窗口。', '走過彩虹橋，就能到訴訟、醫療、家庭、企業和知識五座島。', '每座島都有情境題，選一選，就知道德威陽可以怎麼幫您。', '林律師是台灣律師，也是美國紐約州律師，中文、英文、日文都能直接談。', '有事想先問問看？LINE @wylaw，我幫您安排。', '祝您逛得開心，有法度！'],
  en: ["Welcome to YES, WE DO! I'm the client liaison at Wei & Yang.", 'Cross the rainbow bridges to visit five islands: Litigation, Medical, Family, Business, and Knowledge.', 'Each island has short scenarios. Pick an answer to see how Wei & Yang can help.', 'Attorney Lin is licensed in Taiwan and New York, and works in Chinese, English, and Japanese.', "Have a question? Message us on LINE @wylaw and I'll set things up.", 'Enjoy your visit. YES, WE DO!'],
  ja: ['「有法度」へようこそ！德威陽の窓口担当です。', '虹の橋を渡ると、訴訟・医療・家庭・企業・知識の五つの島へ行けます。', '各島のシナリオを選ぶと、德威陽のサポート内容が分かります。', '林弁護士は台湾とニューヨーク州の弁護士資格を持ち、中国語・英語・日本語で対応できます。', 'ご相談は LINE @wylaw へ。私がご案内いたします。', 'どうぞ楽しんでください。YES, WE DO!'],
};
