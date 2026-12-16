// 德威陽｜有法度 — 訴訟島「收狀處｜The Right Filing, Every Time」（2026-11-15 第一版）
// 點書狀 → 蓋收文章 → 小卡：用途、遞到哪裡、期限提醒、德威陽怎麼幫您。沒有對錯。
// 全域只暴露 window.wyFilingOpen；CSS 全部限定在 #wyFiling 內。
(function(){
 const OR='#e8803f';
 const LINE='LINE: @wylaw　｜　Web: weiandyang.com';
 const DOCS=[
  ['Complaint','Civil','Starts a civil lawsuit, stating what you claim and why.','The court with jurisdiction','Claims have time limits. Miss them and you may not recover. For a tort claim: 2 years from when you learn of the harm and who caused it.','We list your claims and evidence, calculate amounts and deadlines, and draft a complaint that lets the judge see the issues at once.'],
  ['Answer','Civil','The defendant responds to the claims with rebuttals and evidence.','The court hearing the case','File before the hearing as the court directs. Delay can cost you the chance to explain.','We go through the complaint paragraph by paragraph, organize rebuttals and evidence, and draft your answer and hearing plan.'],
  ['Notice of Appeal','Civil & Criminal','Asks a higher court to review a judgment you disagree with.','The court that issued the judgment','Within 20 days of receiving the judgment, civil or criminal. After that the judgment is final.','We pinpoint flaws in the reasoning, weigh the scope and cost of appeal, and draft the grounds on time.'],
  ['Criminal Complaint','Criminal','A victim asks the prosecutor to pursue criminal liability.','The district prosecutors office or police','For offenses that need the victim’s complaint, such as simple assault or property damage, you have 6 months from learning who did it.','We organize the facts and evidence, assess the charges and timing, draft the complaint and attend your statement with you.'],
  ['Request for Reconsideration','Criminal','The complainant challenges a decision not to prosecute, asking a higher prosecutors office to review it.','The district prosecutors office that issued the decision','Within 10 days of receiving the non-prosecution decision. After that it becomes final.','We review the decision, find facts and evidence the investigation missed and draft the request on time.'],
  ['Administrative Appeal','Administrative','Asks a higher authority to revoke or change a government decision.','The agency that made the decision','Within 30 days from the day after you receive the decision. After that it becomes final.','We review the decision and the rules applied, identify errors, draft the appeal and plan any later lawsuit.']
 ];
 const SIT=["I want money or property back", "I received a complaint from the court", "I disagree with the judgment", "I was cheated or hurt and want accountability", "The prosecutor declined to prosecute", "I disagree with a government fine or decision"];
 let box,pick=-1,seen=new Set();
 function css(){return '<style>'+
  '#wyFiling{position:fixed;z-index:131;left:50%;top:50%;transform:translate(-50%,-50%);width:min(94vw,430px);max-height:95dvh;overflow:auto;background:#fff5e5;border:3px solid #d6a65e;border-radius:18px;box-shadow:0 14px 44px #0007;color:#442a22;font-size:15.5px;line-height:1.5;display:none;font-family:WYRound,-apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC",sans-serif;-webkit-overflow-scrolling:touch}'+
  '#wyFiling *{box-sizing:border-box}'+
  '#wyFiling .fi-brand{display:flex;align-items:center;gap:10px;padding:6px 10px;background:#fffaf1;border-bottom:1px solid #ecd3a8}'+
  '#wyFiling .fi-brand img{width:34px;height:34px;object-fit:contain;flex:none;background:#fff;border:2px solid #d3aa67;border-radius:9px}'+
  '#wyFiling .fi-brand div{flex:1}#wyFiling .fi-brand b{display:block;font-size:17px;color:#3c2a20}#wyFiling .fi-brand small{display:block;font-size:11.5px;color:#9a7d56}'+
  '#wyFiling .fi-x{border:0;background:none;font-size:24px;color:#8a6040;padding:0 4px;cursor:pointer}'+
  '#wyFiling .fi-title{background:'+OR+';color:#fff;padding:6px 12px;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}#wyFiling .fi-title h1{margin:0;font-size:20px;letter-spacing:1px}#wyFiling .fi-title p{margin:0;font-size:12.5px}'+
  '#wyFiling .fi-body{padding:10px}'+
  '#wyFiling .fi-intro{font-size:14.5px;color:#5a3a22;background:#fffaf1;border:1px solid #ecd3a8;border-radius:10px;padding:6px 9px;margin-bottom:8px;line-height:1.5}'+
  '#wyFiling .fi-desk{background:linear-gradient(#8A4B2A,#5E2C14);border-radius:14px;padding:10px 8px 12px;box-shadow:inset 0 0 0 2px #C99A4B,0 6px 14px #3a22104d}'+
  '#wyFiling .fi-hint{color:#F3D9A4;font-size:14px;text-align:center;margin-bottom:7px}'+
  '#wyFiling .fi-docs{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}'+
  '#wyFiling .fi-doc{position:relative;border:0;background:linear-gradient(#FFFDF7,#F3E7D2);border-radius:4px 14px 4px 4px;padding:8px 6px 10px 5px;min-height:64px;display:flex;align-items:center;justify-content:center;text-align:center;cursor:pointer;box-shadow:0 3px 0 #00000040;color:#3c2a20;transition:transform .15s}'+
  '#wyFiling .fi-doc:active{transform:translateY(2px)}'+
  '#wyFiling .fi-doc b{display:block;font-size:15px;font-weight:800;line-height:1.35;letter-spacing:-.4px}'+
  '#wyFiling .fi-doc small{display:block;font-size:12.5px;color:#b35a22;font-weight:800;margin-top:3px}'+
  '#wyFiling .fi-doc i{position:absolute;inset:3px 3px auto auto;width:9px;height:9px;border-radius:50%;background:#e8803f;animation:fiPulse 1.4s infinite}'+
  '#wyFiling .fi-doc.seen i{display:none}'+
  '#wyFiling .fi-doc.on{outline:3px solid #F3D58B}'+
  '#wyFiling .fi-stamp{position:absolute;right:-9px;bottom:-11px;width:30px;height:30px;border:2px solid #B23A3A;border-radius:50%;color:#B23A3A;font-size:10.5px;font-weight:900;display:grid;place-items:center;transform:rotate(-14deg);opacity:.95;background:#FFF5DC}'+
  '#wyFiling .fi-stamp img{width:20px;height:20px;object-fit:contain}'+
  '#wyFiling .fi-stamp.hit{animation:fiStamp .45s cubic-bezier(.2,1.6,.5,1)}'+
  '@keyframes fiStamp{0%{transform:rotate(-14deg) scale(2.4);opacity:0}100%{transform:rotate(-14deg) scale(1);opacity:.95}}'+
  '@keyframes fiPulse{50%{box-shadow:0 0 0 5px #e8803f33}}'+
  '#wyFiling .fi-card{margin-top:9px;background:#fffdf8;border:1px solid #ecd3a8;border-radius:12px;padding:8px 11px;animation:fiIn .3s}'+
  '#wyFiling .fi-card h3{margin:0 0 3px;font-size:18.5px;color:#b35a22}#wyFiling .fi-card h3 span{font-size:12px;color:#fff;background:#1A2B4C;border-radius:8px;padding:1px 7px;margin-left:6px;vertical-align:2px}'+
  '#wyFiling .fi-card p{margin:2px 0;font-size:15px}#wyFiling .fi-card p b{color:#8a6040;margin-right:4px}'+
  '#wyFiling .fi-due{display:inline-block;margin-top:3px!important;background:#FFF0E0;border:1px solid #F0C9A0;color:#9A4A1C;border-radius:8px;padding:2px 8px;font-size:14px!important;font-weight:700}'+
  '#wyFiling .fi-done{margin-top:7px;background:linear-gradient(135deg,#1A2B4C,#22385F);color:#F3D9A4;border-radius:12px;padding:7px 11px;font-size:15px;box-shadow:inset 0 0 0 1.5px #C99A4B;animation:fiIn .4s}#wyFiling .fi-done b{display:block;font-size:18px;color:#fff;margin-bottom:2px}'+
  '#wyFiling .fi-doc-name{color:#7a5236}#wyFiling .fi-doc-name b{color:#1A2B4C;font-size:16px}'+
  '#wyFiling .fi-hintcard{margin-top:9px;color:#9a7d56;font-size:15px;text-align:center;padding:14px 0}'+
  '#wyFiling .fi-wy{margin-top:8px;background:#FDE3C8;border:1px solid #E9B98A;border-left:5px solid #C6A25D;border-radius:10px;padding:9px 10px;color:#5A3216;font-weight:600;font-size:15px;line-height:1.5;animation:fiIn .35s}'+
  '#wyFiling .fi-wy>b{display:block;font-size:18.5px;font-weight:800;margin-bottom:3px;color:#8A3D10}'+
  '#wyFiling .fi-wy:after{content:"'+LINE+'";display:block;margin-top:5px;padding-top:4px;border-top:1px dashed currentColor;white-space:nowrap;font-size:13px;font-weight:700;color:#8A3D10}'+
  '#wyFiling .fi-small{font-size:11px;color:#9a7d56;text-align:center;padding:0 8px 7px}'+
  '@keyframes fiIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}'+
  '</style>'}
 function render(stamp){
  const docs=box.querySelector('#fiDocs');
  docs.innerHTML=DOCS.map((d,i)=>'<button type="button" class="fi-doc'+(seen.has(i)?' seen':'')+(i===pick?' on':'')+'" data-i="'+i+'"><i></i><b>'+SIT[i]+'</b>'+(seen.has(i)?'<span class="fi-stamp'+(stamp&&i===pick?' hit':'')+'">Filed</span>':'')+'</button>').join('');
  docs.querySelectorAll('.fi-doc').forEach(b=>b.onclick=()=>{pick=Number(b.dataset.i);seen.add(pick);render(true);if(seen.size===DOCS.length)try{window.wySeenDone&&window.wySeenDone('filing')}catch(e){}});
  const c=box.querySelector('#fiCard');
  if(pick<0){c.innerHTML='<div class="fi-hintcard">Tap a situation to see which filing you need</div>';return}
  const d=DOCS[pick];
  c.innerHTML='<div class="fi-card"><h3>'+SIT[pick]+'</h3><p class="fi-doc-name">Filing needed　<b>'+d[0]+'</b></p><p class="fi-due">Deadline｜'+d[4]+'</p></div><div class="fi-wy"><b>How Wei & Yang Can Help</b>'+d[5]+'</div>'+(seen.size===DOCS.length?'<div class="fi-done"><b>Once filed, a document can’t be taken back</b>Deadlines come once. A wrong argument is hard to fix, and missing evidence may never get in. Let Wei & Yang guard every filing.</div>':'');
 }
 function build(){
  box=document.createElement('div');box.id='wyFiling';
  box.innerHTML=css()+'<div class="fi-brand"><img alt="Wei & Yang International Law Firm" src="./office-logo-256.png"><div><b>Wei & Yang International Law Firm</b><small>YES, WE DO!</small></div><button class="fi-x" data-close="1" aria-label="Close">×</button></div>'+
   '<div class="fi-title"><h1>The Right Filing, Every Time</h1><p>Resolution Island｜Filing Desk</p></div>'+
   '<div class="fi-body"><div class="fi-intro">Filings are the formal documents you use to make your case to a court, prosecutor or agency. Each has its own purpose, and the wrong one or a late one can hurt your rights.</div><div class="fi-desk"><div class="fi-hint">Filing desk｜What’s your situation?</div><div class="fi-docs" id="fiDocs"></div></div><div id="fiCard"></div></div>'+
   '<div class="fi-small">Deadlines may vary by case type and service. Each case needs its own assessment.</div>';
  document.body.appendChild(box);
  box.addEventListener('click',e=>{if(e.target.closest('[data-close]'))box.style.display='none'});
 }
 window.wyFilingOpen=function(){if(!box)build();pick=-1;seen=new Set();box.style.display='block';render(false);const old=document.getElementById('wyLitigationInfo433');if(old)old.style.display='none'};
})();
