// 1F 迎賓大廳趣味互動：拉花占卜（茶點區）＋《有法度日報》（沙發茶几）
// 用法：import {openLatte,openPaper} from './wy-lobby-fun.en.js';
const LINE='LINE: @wylaw　｜　Web: weiandyang.com';
const LOGO='./office-logo-transparent.png';

// 拉花：[名稱, 圖案key, [[今日運勢, 小提醒, 德威陽怎麼幫您, 繼承類?], ×3]]
const LATTE=[['Heart Latte', 'heart', [['Your social luck is high and relationships warm up.', 'Important promises feel safer written down than kept in your head.', 'We draft prenuptial and marital property agreements that protect both love and security.']]], ['Wheat Latte', 'wheat', [['Your career luck is ripe. Hard work pays off.', 'When a deal comes together, write the roles and pay into the contract.', 'We review partnership contracts and check profit-sharing and liability clauses.']]], ['Little House Latte', 'house', [['Home luck is calm and steady.', 'When you move into a rental, photograph the place first.', 'We review leases and assess deposit and repair terms.']]], ['Star Latte', 'star', [['Inspiration shines today.', 'Before sharing a great idea, consider whether you need an NDA.', 'We draft NDAs that define exactly what’s protected.']]], ['Globe Latte', 'globe', [['Luck from afar. A good day for cross-border connections.', 'With overseas clients, settle the currency and payment terms up front.', 'We review cross-border deal documents and compare both sides’ terms.']]]];
// 日報：[頭條, 記者觀察, 德威陽怎麼幫您, 副標, 繼承類?]
const NEWS=[['Shock! Man Reads Contract Before Signing, Crowd Gives Standing Ovation', 'Reading every clause before you sign saves far more effort than arguing later.', 'We review contracts clause by clause and flag points to negotiate.', 'Signing went so smoothly both sides joked they won’t need a second meeting.'], ['Woman Photographs Apartment Before Moving In, Moves Out Stress-Free', 'Keep the date on your move-in photos.', 'We review leases and assess deposit and repair disputes.', 'The landlord nodded at the photos. Handover took ten minutes.'], ['Boss Announces Raise. Staff: This Time It’s in Writing', 'Important promises are safest on paper.', 'We review employment terms and put agreements in writing.', 'Coworkers are jealous. HR is already drafting the new contracts.'], ['Friends Write an IOU for a Loan, Friendship Grows Stronger', 'Amount, repayment date and both signatures: don’t skip any.', 'We draft loan documents and plan how to secure repayment.', 'They’ve agreed to celebrate with dinner on repayment day.'], ['Cross-Border Order Sets Payment Terms Early, Money Arrives on Time', 'With overseas clients, settle currency and payment deadlines up front.', 'We review cross-border documents and compare both sides’ terms.', 'Sales says that for once, nobody had to chase payments all month.']];
// 節日版：[節日key, 頭條, 記者觀察, 德威陽怎麼幫您, 副標]
const NEWS_FEST={'cny': ['Back to Work for Lunar New Year, Firms Check Annual Contracts', 'A new year: review contracts that are expiring.', 'We review annual contracts and flag renewals and changes.', 'The boss laughs: red envelopes handed out, contracts read through.'], 'lantern': ['Crowds Pack the Lantern Festival for Riddles', 'In crowds, keep an eye on your belongings.', 'We assess consumer and event disputes and plan recovery.', 'One visitor solved ten riddles in a row and couldn’t stop smiling.'], 'qingming': ['Families Head Home Early for Tomb Sweeping Day', 'Mountain roads are slippery. Drive slowly and park within the lines.', 'We assess traffic accident liability and plan settlement or claims.', 'Families say the best part is going together.'], 'dragon': ['Dragon Boat Races Draw Crowds, Rice Dumplings Fill the Air', 'Before joining an event, check the registration and insurance rules.', 'We review event contracts and assess organizer and participant liability.', 'One team says the best part of racing is the dumplings after.'], 'qixi': ['Couples Celebrate Qixi, Taiwan’s Valentine’s Day', 'Ordering gifts online? Keep the order and payment records.', 'We organize transaction records and assess consumer disputes.', 'The florist says roses are flying off the shelves today.'], 'midautumn': ['Mid-Autumn Barbecues Bring Neighbors Together', 'Grill safely and be considerate of the neighbors.', 'We assess neighbor disputes and plan how to resolve them.', 'The community chair says this year’s moon is especially round.'], 'mother': ['Mother’s Day Brings Full Restaurant Bookings', 'Check the cancellation policy when you book.', 'We review consumer contracts and assess refunds and claims.', 'Many say the best gift is a good meal with Mom.'], 'father': ['Father’s Day Brings Smiles All Around', 'Keep the order records for gifts bought online.', 'We organize transaction records and assess consumer disputes.', 'One child made a card by hand and Dad was lost for words.'], 'xmas': ['Office Gift Exchange Fills the Room with Laughter', 'For group buys and gift exchanges, agree on budget and rules first.', 'We assess consumer and group-buying disputes and plan recovery.', 'One coworker drew the gift they wanted most and jumped for joy.'], 'newyear': ['New Year Fireworks Light Up the Sky with Fresh Wishes', 'New plans for a new year: write down the important promises.', 'We plan your legal matters for the year ahead and list what needs doing.', 'Many people’s wish: a safe, smooth year.']};
// 節日日期（農曆每年不同，依官方行事曆；每年年底跟陳老闆確認隔年日期）
const FEST_DAYS={
 '2027':{cny:['02-05','02-11'],lantern:['02-20','02-20'],qingming:['04-02','04-05'],dragon:['06-09','06-09'],qixi:['08-08','08-08'],midautumn:['09-15','09-15']},
 '2028':{cny:['01-25','01-31'],lantern:['02-09','02-09'],qingming:['04-01','04-04'],dragon:['05-28','05-28'],qixi:['08-26','08-26'],midautumn:['10-03','10-03']}
};
function festToday(d=new Date()){
 const y=String(d.getFullYear()),md=String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 const t=FEST_DAYS[y]||{};for(const k in t){if(md>=t[k][0]&&md<=t[k][1])return k}
 if(md==='08-08')return 'father';if(md>='12-24'&&md<='12-25')return 'xmas';if(md==='12-31'||md==='01-01')return 'newyear';
 if(d.getMonth()===4&&d.getDay()===0&&d.getDate()>=8&&d.getDate()<=14)return 'mother';
 return null;
}
const MOTTO=['Coffee comes with refills. Legal deadlines don’t come with extensions.', 'Cookies can be shared. A client’s secrets can’t.', 'A lawyer’s coffee may go cold, but a case deadline must never be forgotten.', 'Coffee can be enjoyed slowly. A court notice can’t.', 'Some contracts are more bitter than black coffee. Read them before you sign.'];
let box,lastM=-1,lastL=-1,lastN=-1;
function pick(n,last){if(n<2)return 0;let i;do{i=Math.floor(Math.random()*n)}while(i===last);return i}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}

const CSS=`
#wyLF{position:fixed;inset:0;z-index:130;display:none;align-items:center;justify-content:center;padding:12px;background:#0b1f2fcc;font-family:WYRound,system-ui,'Noto Sans TC',sans-serif}
#wyLF .lf-card{width:min(94vw,420px);max-height:90dvh;overflow:auto;background:#fff;border:2px solid #d3aa67;border-radius:18px;box-shadow:0 18px 55px #0008;box-sizing:border-box}
#wyLF .lf-brand{display:flex;align-items:center;gap:10px;padding:8px 12px;background:#fff;border-bottom:1px solid #ecd3a8;position:sticky;top:0;z-index:2}
#wyLF .lf-brand img{width:34px;height:34px;object-fit:contain;flex:none;background:#fff;border:2px solid #d3aa67;border-radius:9px}
#wyLF .lf-brand div{flex:1}#wyLF .lf-brand b{display:block;font-size:15px;color:#1F2E5C}#wyLF .lf-brand small{display:block;font-size:10.5px;color:#a07d45}
#wyLF .lf-x{border:0;background:#e9f3ee;color:#3E5FAE;font-size:20px;width:36px;height:36px;border-radius:10px;font-weight:700}
#wyLF .lf-body{padding:12px 14px 14px}
#wyLF h3{margin:2px 0 8px;font:800 20px WYRound,'Noto Serif TC','Songti TC','PMingLiU',serif;color:#3E5FAE;text-align:center}
#wyLF .lf-stage{position:relative;height:236px;display:flex;align-items:center;justify-content:center}
#wyLF .lf-stage svg{width:200px;height:236px}
#wyLF .lf-stage svg *{transform-box:fill-box}
#wyLF .lf-jug{transform-origin:80% 30%;transform:translate(30px,-30px) rotate(0);opacity:0}
#wyLF .lf-stream{transform-origin:50% 0;transform:scaleY(0)}
#wyLF .lf-blob{transform-origin:50% 50%;transform:scale(0)}
#wyLF .lf-wig{transform-origin:50% 50%}
#wyLF .lf-ring{transform-origin:50% 50%;opacity:0}
#wyLF .lf-swirl{transform-origin:50% 50%;opacity:0}
#wyLF .lf-mk{transform-origin:50% 50%;transform:scale(0)}
#wyLF .lf-art{transform-origin:50% 50%;transform:scale(.7)}
#wyLF.lf-go .lf-jug{animation:lfJug 2.5s ease-in-out forwards}
#wyLF.lf-go .lf-stream{animation:lfStream 2.5s ease-in-out forwards}
#wyLF.lf-go .lf-blob{animation:lfBlob 2.5s ease-out forwards}
#wyLF.lf-go .lf-wig{animation:lfWig .32s ease-in-out .6s 4 alternate}
#wyLF.lf-go .lf-ring{animation:lfRing 2.5s ease-out forwards}
#wyLF.lf-go .lf-swirl{animation:lfSwirl 2.5s ease-out forwards}
#wyLF.lf-go .lf-mk{animation:lfMk 2.5s ease-out forwards}
#wyLF.lf-go .lf-art{animation:lfArt 2.5s cubic-bezier(.3,1.3,.5,1) forwards}
@keyframes lfJug{0%{opacity:0;transform:translate(30px,-30px) rotate(0)}12%{opacity:1;transform:translate(0,0) rotate(0)}22%,70%{opacity:1;transform:translate(0,0) rotate(-28deg)}84%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:0;transform:translate(30px,-30px) rotate(0)}}
@keyframes lfStream{0%,20%{transform:scaleY(0)}28%,66%{transform:scaleY(1)}74%,100%{transform:scaleY(0)}}
@keyframes lfBlob{0%,26%{transform:scale(0);opacity:1}55%{transform:scale(1.35);opacity:1}78%{transform:scale(1.6);opacity:0}100%{transform:scale(1.6);opacity:0}}
@keyframes lfWig{from{transform:translateX(-5px)}to{transform:translateX(5px)}}
@keyframes lfRing{0%,60%{opacity:0;transform:scale(.8)}70%{opacity:.7}100%{opacity:0;transform:scale(1.9)}}
@keyframes lfSwirl{0%,25%{opacity:0;transform:rotate(0)}45%{opacity:1}100%{opacity:.35;transform:rotate(200deg)}}
@keyframes lfMk{0%,45%{transform:scale(0)}80%,100%{transform:scale(1)}}
@keyframes lfArt{0%,45%{transform:scale(.6)}85%,100%{transform:scale(1)}}
#wyLF .lf-res{opacity:0;transform:translateY(8px);transition:all .45s ease 2.3s}
#wyLF.lf-go .lf-res,#wyLF.lf-np .lf-res{opacity:1;transform:none}
#wyLF.lf-np .lf-res{transition-delay:.3s}
#wyLF .lf-name{text-align:center;font:800 17px WYRound,'Noto Serif TC',serif;color:#b0832f;margin:0 0 6px}
#wyLF .lf-luck{background:#e8f6ef;border:1.5px solid #8fcdb0;border-radius:12px;padding:10px 12px;margin:6px 0;text-align:center}
#wyLF .lf-luck b{display:block;font-size:12px;color:#5277CC;letter-spacing:.15em;margin-bottom:2px}
#wyLF .lf-luck span{font-size:17px;font-weight:800;color:#17402f;line-height:1.55}
#wyLF .lf-tip{font-size:14px;line-height:1.65;color:#2d3b36;margin:8px 2px}
#wyLF .lf-wy{margin-top:6px;background:#FDE3C8;border:1px solid #E9B98A;border-left:5px solid #C6A25D;border-radius:10px;padding:7px 10px;color:#5A3216;font-weight:600;font-size:13px;line-height:1.4}
#wyLF .lf-wy>b{display:block;font-size:16px;font-weight:800;margin-bottom:3px;color:#8A3D10}
#wyLF .lf-wy:after{content:"${LINE}";display:block;margin-top:5px;padding-top:4px;border-top:1px dashed currentColor;font-size:13px;font-weight:700;color:#8A3D10}
#wyLF .lf-row{display:flex;gap:9px;margin-top:11px}
#wyLF .lf-row button{flex:1;min-width:0;padding:12px 6px;border-radius:11px;font-weight:800;font-size:15px;border:1.5px solid #c6a25d;touch-action:manipulation}
#wyLF .lf-a{background:#5277CC;color:#fff3d6}#wyLF .lf-b{background:#fff;color:#3E5FAE}
/* 報紙 */
#wyLF .np{background:#fff;border:1.5px solid #cfe3d9;border-radius:6px;box-shadow:0 6px 18px #3E5FAE26;transform-origin:50% 0;animation:npOpen .6s cubic-bezier(.3,1.25,.5,1)}
@keyframes npOpen{0%{transform:perspective(600px) rotateX(-88deg);opacity:.3}100%{transform:none;opacity:1}}
#wyLF .np-head{background:#5277CC;color:#f3d48c;text-align:center;padding:9px 6px 7px;border-radius:5px 5px 0 0}
#wyLF .np-head b{display:block;font:900 23px WYRound,'Noto Serif TC','Songti TC','PMingLiU',serif;letter-spacing:.06em;white-space:nowrap}
#wyLF .np-head small{display:block;font-size:10px;letter-spacing:.3em;color:#e8cf95}
#wyLF .np-date{display:flex;justify-content:space-between;font-size:11.5px;color:#3E5FAE;font-weight:700;padding:5px 9px;border-bottom:2px solid #5277CC}
#wyLF .np-main{padding:10px 11px 12px}/* 英文：日報跟中文同大小（陳老闆 12-20 18:27） */.lf-np .np-main{padding:8px 10px 9px}.lf-np .np-h{line-height:1.3!important;margin-bottom:6px}.lf-np .np-sub{margin-bottom:5px}.lf-np .np-motto{margin-top:6px;padding:6px 8px}.lf-np .lf-wy{padding:6px 9px;margin-top:5px}.lf-np .np-head{padding:6px 6px 5px!important}.lf-np .np-head img{width:44px!important;height:44px!important}.lf-np .np-date{padding:4px 9px}.lf-np .np-s{line-height:1.35}
#wyLF .np-tag{display:inline-block;background:#e0503f;color:#fff;font-size:11px;font-weight:800;padding:2px 7px;border-radius:4px;margin-bottom:5px}
#wyLF .np-h{font:900 22px/1.3 WYRound,'Noto Serif TC','Songti TC','PMingLiU',serif;color:#14201b;margin:0 0 7px}
#wyLF .np-cols{display:flex;gap:10px;align-items:flex-start}
#wyLF .np-pic{flex:none;width:86px;height:70px;border-radius:5px;background:linear-gradient(160deg,#bfe9d6,#7ccbaa);display:flex;align-items:center;justify-content:center;font:900 26px WYRound,'Noto Serif TC',serif;color:#fff;text-shadow:0 2px 0 #5277CC66}
#wyLF .np-s{font-size:14px;line-height:1.45;color:#2d3b36;margin:0}
#wyLF .np-s b{color:#5277CC}
#wyLF .np-sub{font-size:14.5px;font-weight:700;color:#3E5FAE;line-height:1.4;margin:0 0 7px;padding-left:9px;border-left:4px solid #c6a25d}
#wyLF .np-motto{margin-top:8px;padding:7px 9px;border:1.5px dashed #8fcdb0;border-radius:8px;background:#f2faf6;font:700 15px/1.4 WYRound,'Noto Serif TC','Songti TC',serif;color:#17402f}
#wyLF .np-motto b{display:block;font:800 12px WYRound,system-ui,'Noto Sans TC',sans-serif;color:#5277CC;letter-spacing:.15em;margin-bottom:2px}
`;

function svgLatte(key){
 const F='#fffaf0';// 奶泡白
 const art={
  heart:`<path d="M95 128 C60 104 58 74 78 68 C88 65 95 73 95 80 C95 73 102 65 112 68 C132 74 130 104 95 128Z" fill="${F}"/>`,
  wheat:`<path d="M95 132 L95 62" stroke="${F}" stroke-width="5" stroke-linecap="round"/>`+[0,1,2,3].map(i=>`<ellipse cx="85" cy="${74+i*13}" rx="9" ry="5" transform="rotate(-35 85 ${74+i*13})" fill="${F}"/><ellipse cx="105" cy="${74+i*13}" rx="9" ry="5" transform="rotate(35 105 ${74+i*13})" fill="${F}"/>`).join('')+`<ellipse cx="95" cy="62" rx="5" ry="8" fill="${F}"/>`,
  house:`<path d="M66 96 L95 70 L124 96Z" fill="${F}"/><rect x="73" y="95" width="44" height="34" rx="5" fill="${F}"/><rect x="89" y="108" width="12" height="21" rx="3" fill="#a8693c"/>`,
  star:`<path d="M95 62 L104 86 L130 87 L110 103 L117 128 L95 114 L73 128 L80 103 L60 87 L86 86Z" fill="${F}" stroke="${F}" stroke-width="4" stroke-linejoin="round"/>`,
  swan:`<path d="M68 112 C70 126 118 132 126 110 C112 116 96 112 92 104 C88 92 104 86 100 72 C97 63 84 64 84 72 C84 78 90 78 92 82 C82 92 80 104 68 112Z" fill="${F}"/><circle cx="88" cy="70" r="2.5" fill="#7a4a28"/>`,
  sun:`<circle cx="95" cy="97" r="19" fill="${F}"/>`+[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,x=95+Math.cos(a)*31,y=97+Math.sin(a)*31;return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="${F}"/>`}).join(''),
  cloud:`<path d="M66 114 C54 114 54 96 68 95 C68 80 88 76 95 88 C102 74 126 78 124 96 C138 96 138 114 124 114Z" fill="${F}"/>`,
  bear:`<circle cx="74" cy="76" r="10" fill="${F}"/><circle cx="116" cy="76" r="10" fill="${F}"/><circle cx="95" cy="100" r="28" fill="${F}"/><circle cx="85" cy="95" r="3" fill="#7a4a28"/><circle cx="105" cy="95" r="3" fill="#7a4a28"/><ellipse cx="95" cy="108" rx="8" ry="5.5" fill="#d9b38c"/><circle cx="95" cy="106" r="2.5" fill="#7a4a28"/>`,
  tulip:`<path d="M95 132 L95 102" stroke="${F}" stroke-width="5" stroke-linecap="round"/><path d="M76 74 L84 86 L95 70 L106 86 L114 74 C118 96 110 108 95 108 C80 108 72 96 76 74Z" fill="${F}"/><ellipse cx="82" cy="122" rx="11" ry="5" transform="rotate(-30 82 122)" fill="${F}"/>`,
  moon:`<path d="M108 64 C84 66 70 84 72 104 C74 124 92 136 112 132 C96 126 86 112 88 96 C90 80 98 70 108 64Z" fill="${F}"/><circle cx="118" cy="80" r="4" fill="${F}"/><circle cx="124" cy="100" r="3" fill="${F}"/>`,
  balloon:`<path d="M88 106 C70 92 70 72 82 68 C88 66 92 70 92 74 C92 70 96 66 102 68 C114 72 112 92 92 106Z" fill="${F}"/><path d="M108 96 C96 86 96 72 104 70 C108 69 110 72 110 74 C110 72 112 69 116 70 C124 72 122 86 108 96Z" fill="${F}"/><path d="M90 106 Q92 120 96 132 M108 96 Q104 116 98 132" stroke="${F}" stroke-width="2.5" fill="none"/>`,
  globe:`<circle cx="95" cy="98" r="30" fill="none" stroke="${F}" stroke-width="5"/><ellipse cx="95" cy="98" rx="13" ry="30" fill="none" stroke="${F}" stroke-width="4"/><path d="M66 98 H124 M70 84 H120 M70 112 H120" stroke="${F}" stroke-width="4"/>`
 }[key];
 // 俯視杯＋側面拉花鋼杯：倒奶 → 奶泡擴散左右擺動 → 圖案浮現 → 收杯
 return `<svg viewBox="0 0 200 236" overflow="visible"><defs>
 <radialGradient id="lfCrema" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#c98c57"/><stop offset=".7" stop-color="#a8693c"/><stop offset="1" stop-color="#7c4525"/></radialGradient>
 <mask id="lfMask" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="236"><circle class="lf-mk" cx="100" cy="140" r="62" fill="#fff"/></mask>
 <clipPath id="lfCup"><circle cx="100" cy="140" r="59"/></clipPath></defs>
 <circle cx="100" cy="140" r="88" fill="#e9f6ef" stroke="#c6a25d" stroke-width="3"/>
 <rect x="155" y="129" width="34" height="22" rx="11" fill="#23946a"/>
 <circle cx="100" cy="140" r="70" fill="#23946a"/><circle cx="100" cy="140" r="64" fill="#c6a25d"/>
 <circle cx="100" cy="140" r="59" fill="url(#lfCrema)"/>
 <g clip-path="url(#lfCup)">
  <g class="lf-swirl"><path d="M100 140 m-40 0 a40 40 0 1 1 80 0 a32 32 0 1 1 -64 0 a24 24 0 1 1 48 0" fill="none" stroke="#d9a370" stroke-width="3" opacity=".55"/></g>
  <g class="lf-wig"><ellipse class="lf-blob" cx="100" cy="140" rx="24" ry="20" fill="#fffaf0"/></g>
  <circle class="lf-ring" cx="100" cy="140" r="30" fill="none" stroke="#fffaf0" stroke-width="3"/>
  <g mask="url(#lfMask)"><g transform="translate(5 43)"><g class="lf-art">${art}</g></g></g>
 </g>
 <g class="lf-pit"><rect class="lf-stream" x="97" y="34" width="6" height="104" rx="3" fill="#fffaf0"/>
  <g class="lf-jug"><path d="M86 6 L134 6 L130 40 Q129 48 120 48 L100 48 Q92 48 90 40 Z" fill="#dfe9ee" stroke="#9fb3bf" stroke-width="2"/><path d="M90 40 L80 32 L88 26" fill="#dfe9ee" stroke="#9fb3bf" stroke-width="2" stroke-linejoin="round"/><path d="M134 12 Q150 14 146 30 Q143 38 131 36" fill="none" stroke="#9fb3bf" stroke-width="5" stroke-linecap="round"/></g></g>
 </svg>`;
}

function ensure(){
 if(box)return;
 const st=document.createElement('style');st.textContent=CSS;document.head.append(st);
 box=document.createElement('div');box.id='wyLF';document.body.append(box);
 box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.lf==='close'){box.style.display='none';box.className=''}
  if(b.dataset.lf==='latte')openLatte();if(b.dataset.lf==='paper')openPaper();});
}
function shell(title,inner,again,againLabel){
 return `<div class="lf-card"><div class="lf-brand"><img alt="Wei & Yang International Law Firm" src="./office-logo-256.png"><div><b>Wei &amp; Yang International Law Firm</b><small>YES, WE DO!</small></div><button class="lf-x" data-lf="close" aria-label="Close">×</button></div><div class="lf-body"><h3>${title}</h3>${inner}<div class="lf-row"><button class="lf-a" data-lf="${again}">${againLabel}</button><button class="lf-b" data-lf="close">Back to the lobby</button></div></div></div>`;
}
export function openLatte(){
 ensure();const fest=festToday();lastL=pick(LATTE.length,lastL);const p=LATTE[lastL];
 const sets=p[2].filter(x=>!(fest&&x[3]));const f=sets[Math.floor(Math.random()*sets.length)];
 box.className='';
 box.innerHTML=shell('Latte Fortune｜Legal Luck',
  `<div class="lf-stage">${svgLatte(p[1])}</div>
  <div class="lf-res"><p class="lf-name">${esc(p[0])}</p>
  <div class="lf-luck"><b>Today’s Fortune</b><span>${esc(f[0])}</span></div>
  <p class="lf-tip">${esc(f[1])}</p>
  <div class="lf-wy"><b>How Wei & Yang Can Help</b>${esc(f[2])}</div></div>`,'latte','Another cup');
 box.style.display='flex';
 box.offsetWidth;requestAnimationFrame(()=>box.classList.add('lf-go'));
}
let festShown=false;
export function openPaper(){
 ensure();const fest=festToday();lastM=pick(MOTTO.length,lastM);let d,tag='Headline';
 if(fest&&!festShown){festShown=true;const F=NEWS_FEST[fest];d=[F[0],F[1],F[2],F[3]];tag='Holiday Edition'}
 else{do{lastN=pick(NEWS.length,lastN)}while(fest&&NEWS[lastN][4]);d=NEWS[lastN]}
 const now=new Date();
 const date=now.toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
 /* v515：日報一天一期，從網站上線日（2026/11/24）算第 1 期 */const issue=Math.max(1,Math.floor((new Date(now.getFullYear(),now.getMonth(),now.getDate())-new Date(2026,10,24))/864e5)+1);
 box.className='lf-np';
 box.innerHTML=shell('Today’s Headlines',
  `<div class="np"><div class="np-head wyl-keep" style="display:flex;align-items:center;justify-content:center;gap:10px"><img src="./office-logo-256.png" alt="" style="width:54px;height:54px;object-fit:contain;filter:brightness(1.5) saturate(.7);flex:none"><div style="text-align:center"><b>YES, WE DO! Daily</b><small>FROM THE LOBBY</small><small style="display:block;margin-top:3px;letter-spacing:1px;opacity:.95">Published by Wei & Yang International Law Firm</small></div></div>
  <div class="np-date"><span>${date}</span><span>No. ${issue}｜Not for sale</span></div>
  <div class="np-main"><span class="np-tag">${tag}</span><p class="np-h">${esc(d[0])}</p>
  <p class="np-sub">${esc(d[3])}</p>
  <p class="np-s"><b>Reporter’s note: </b>${esc(d[1])}</p>
  <div class="np-motto"><b>From the editor</b>${esc(MOTTO[lastM])}</div></div>
  <div style="margin-top:8px;padding-top:6px;border-top:1.5px solid #2E6B4F;display:flex;justify-content:space-between;gap:6px;font:700 11px/1.4 WYRound,sans-serif;color:#2E6B4F;flex-wrap:wrap"><span>Wei & Yang International Law Firm</span><span>LINE @wylaw</span></div></div>
  <div class="lf-res"><div class="lf-wy"><b>How Wei & Yang Can Help</b>${esc(d[2])}</div></div>`,'paper','Next page');
 box.style.display='flex';
}
