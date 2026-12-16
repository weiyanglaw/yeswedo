// A 寶藍絲絨珠寶盒（陳老闆 12-01 22:30 選定）：小雲端四個視窗共用外框。
const SP='<svg viewBox="0 0 20 20"><path d="M10 0C11 7 13 9 20 10C13 11 11 13 10 20C9 13 7 11 0 10C7 9 9 7 10 0Z" fill="#FFF1C4"/></svg>';
const SPS=[[3.9,18.9,14],[4.7,22.3,10],[4.1,39.1,10],[96,13.4,10],[98.5,3.6,10],[60.4,97.7,18],[86.6,97.2,18],[91.5,98.1,14],[6,70,16]];
export const JB_HEAD='<div class="jbHd"><img src="office-logo-256.png" alt=""><div class="jbFn">Wei & Yang International Law Firm</div><div class="jbFe">Wei &amp; Yang International Law Firm</div></div>';
export const JB_SPARK=SPS.map(([x,y,w])=>`<i class="jbSp" style="left:${x}%;top:${y}%;width:${w}px">${SP}</i>`).join('');
export function jbCss(sel){return `
${sel}{position:relative;border:0!important;border-radius:22px!important;background:radial-gradient(ellipse at 50% 30%,#2A4596,#16265E 60%,#0E1A44)!important;box-shadow:0 0 0 3px #D4A657,0 0 0 7px #16265E,0 0 0 9px #D4A657,0 20px 40px rgba(0,0,0,.65)!important;color:#E8E0CC!important;padding:30px 20px 30px!important;overflow:visible!important}
${sel}:before,${sel}:after{content:"";position:absolute;left:14px;right:14px;height:10px;pointer-events:none;background:radial-gradient(circle at 40% 35%,#fff 0 1.2px,#E9E3D6 2.6px,#B9AE9A 4.2px,transparent 4.6px) repeat-x;background-size:12px 10px}
${sel}:before{top:11px}${sel}:after{bottom:11px}
${sel} .jbHd img{width:52px;filter:brightness(1.6) sepia(1) saturate(2)}${sel} .jbFn{color:#F7DFA0;font-weight:800;font-size:17px;letter-spacing:3px;margin-top:2px}${sel} .jbFe{color:#C9B27A;font-size:10px;letter-spacing:1px;margin:2px 0 10px}
${sel} h2,${sel} h3{color:#FFE7A8!important}${sel} h2:after,${sel}>h3:after{content:"";display:block;width:170px;height:2px;margin:10px auto 2px;background:linear-gradient(90deg,transparent,#D4A657,transparent)}
${sel} p{color:#E8E0CC!important}${sel} small{color:#C9B27A!important}
${sel} .jbSp{position:absolute;transform:translate(-50%,-50%);pointer-events:none;display:block;line-height:0}${sel} .jbSp svg{width:100%}
`}
