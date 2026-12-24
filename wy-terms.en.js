// v514 使用說明與免責聲明（陳老闆 11-22 定：只放一處，在選角「開始探索」按鈕正下方，按下即表示同意）
// 全文可點開閱讀；條文內容改動請同步更新專案文件「有法度-免責聲明」。
const TERMS = [
  ['About this site', 'This interactive website by Wei & Yang International Law Firm is for display and general legal awareness only.'],
  ['Not legal advice', 'Nothing here is legal advice, and using the site does not create an attorney-client relationship. For a real legal matter, please consult a lawyer.'],
  ['Taiwan law', 'Content is based on Taiwan law and is simplified for play. Laws change, and outcomes depend on the facts of each case.'],
  ['Your privacy', 'This English version does not collect your name, phone number or email. Your settings stay on this device. We use an analytics service (PostHog) to record visits and activity on this site, including your IP address, to estimate your country and city. This is used only for statistics and to improve the site.'],
  ['Background music', 'Background music on this site comes from OpenTracks (formerly DOVA-SYNDROME) and Pixabay, and is used as background music under each site’s music license. Copyright in each track belongs to its composer; Wei & Yang International Law Firm claims no rights in the music. Tracks: “Sunahama wo Mezashite” by Noru, “Nichiyoubi no Daibouken” by Noru, “Ryukyu Odori” by Keisuke Ito, “Happy days” by Make a field Music, “Happy Christmas” by Edamame88, and “Jingle Bells” by ViacheslavStarostin. Users may not download, extract, copy, distribute or otherwise reuse the music on this site.'],
  ['Language', 'If the English and Chinese versions differ, the Chinese version prevails.']
];
const NUM = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
// 角色名稱過濾（陳老闆 11-22：不要擋太多，只擋不雅字詞；冒用、不法責任由使用者自負，見條款第十點）
const BLOCK = ['幹你', '幹妳', '靠北', '靠杯', '操你', '肏', '屌', '屁眼', '雞巴', '機掰', '雞掰', '王八蛋', '婊子', '賤人', '去死', '白痴', '智障', '腦殘', '妓女', '強姦', 'fuck', 'shit', 'bitch'];
export function cleanName(n) { n = String(n || '').trim(); const low = n.toLowerCase().replace(/\s+/g, ''); if (!n || BLOCK.some(w => low.includes(w))) return 'Law Explorer'; return n }
window.wyCleanName = cleanName;
export function setupTerms() {
  const btn = document.getElementById('startExplore'); if (!btn || document.getElementById('wyTermsNote')) return;
  const st = document.createElement('style'); st.textContent = `
  #wyTermsNote{flex:0 0 auto;margin:6px 0 0;text-align:center;font-size:11px;line-height:1.5;color:#8A6A3A;letter-spacing:.3px}
  #wyTermsNote a{color:#1A2B4C;font-weight:700;text-decoration:underline;text-underline-offset:2px;cursor:pointer}
  #wyTerms{position:fixed;inset:0;z-index:2147483300;display:none;align-items:center;justify-content:center;background:#1A2B4C99;padding:max(12px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom))}
  #wyTerms.on{display:flex}
  #wyTerms .card{width:min(440px,100%);max-height:100%;display:flex;flex-direction:column;background:#FFF8EC;border-radius:18px;box-shadow:0 0 0 3px #D9B56A,0 18px 40px #0006;overflow:hidden;font-family:WYRound,-apple-system,"PingFang TC","Noto Sans TC",sans-serif;color:#2D3142}
  #wyTerms .bar{display:flex;align-items:center;gap:9px;padding:10px 14px;background:#1A2B4C;color:#F3D9A4}
  #wyTerms .bar img{width:34px;height:34px;object-fit:contain;background:#fff;border-radius:50%;padding:2px}
  #wyTerms .bar b{display:block;font-size:14px;letter-spacing:1px}#wyTerms .bar small{display:block;font-size:10px;opacity:.85}
  #wyTerms h3{margin:12px 16px 4px;font-size:17px;color:#1A2B4C;text-align:center;letter-spacing:2px}
  #wyTerms .lead{margin:0 16px 6px;font-size:12px;color:#8A6224;text-align:center;text-wrap:balance}
  #wyTerms .body{overflow:auto;-webkit-overflow-scrolling:touch;padding:4px 16px 8px;border-top:1.5px solid #E8D5AE}
  #wyTerms .it{display:grid;grid-template-columns:2.4em 1fr;gap:0 2px;margin:9px 0;font-size:13px;line-height:1.7;text-align:justify;line-break:strict;text-wrap:pretty}
  #wyTerms .it>span{color:#8A6224;font-weight:700}#wyTerms .it b{display:block;color:#1A2B4C}
  #wyTerms .it ol{margin:4px 0 0;padding-left:1.6em}#wyTerms .it li{margin:2px 0}
  #wyTerms .ok{margin:8px 16px 14px;border:0;border-radius:13px;background:#1A2B4C;color:#F3D9A4;font:inherit;font-size:15px;font-weight:800;padding:11px;letter-spacing:1px}`;
  document.head.appendChild(st);
  const note = document.createElement('div'); note.id = 'wyTermsNote';
  note.innerHTML = 'By tapping Start, you agree to our <br><a role="button" tabindex="0">Terms &amp; Disclaimer</a>';
  (document.getElementById('wcLineGo') || btn).insertAdjacentElement('afterend', note); /* 12-20：選角畫面有〔用 LINE 保存並開始〕時，同意說明放在它下面 */
  const ov = document.createElement('div'); ov.id = 'wyTerms';
  ov.innerHTML = `<div class="card"><div class="bar"><img src="office-logo-256.png" alt="Wei &amp; Yang"><div><b>Wei &amp; Yang</b><small>International Law Firm</small></div></div>
   <h3>Terms &amp; Disclaimer</h3><p class="lead">Welcome to the YES, WE DO! islands.<br>By tapping Start, you agree to the following:</p>
   <div class="body">${TERMS.map(([t, s], i) => `<div class="it"><span>${NUM[i]}.&nbsp;</span><div><b>${t}</b>${s}</div></div>`).join('')}</div>
   <button class="ok" type="button">Got it</button></div>`;
  document.body.appendChild(ov);
  const open = () => { ov.classList.add('on'); ov.querySelector('.body').scrollTop = 0 };
  const a = note.querySelector('a'); a.onclick = open; a.onkeydown = e => { if (e.key === 'Enter') open() };
  ov.querySelector('.ok').onclick = () => ov.classList.remove('on');
  ov.onclick = e => { if (e.target === ov) ov.classList.remove('on') };
  window.wyTermsOpen = open;
}
