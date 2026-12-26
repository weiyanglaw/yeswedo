// v528 Lawgic Score Card（Share用圖片 1080×1350）：星空大廳＋星座、Logo 獎章、等級緞帶、剩下的圓章、各關小圖示、Pochun Lin簽名
import {shareCanvas,saveCanvas,folderAdd} from './wy-share.en.js?v=944e';
const L=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function star(g,x,y,r){g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,q=k%2?r*.4:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fill()}
const TC={3:['#FFF0B8','#E2B847','#B9862E','#5A3A0C'],2:['#F4F7FA','#C4CFDA','#8E9CAC','#2A3A50'],1:['#8FD7EA','#3C93B6','#1F5F78','#FFFFFF']};
export async function drawResult(d){const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const seal=await L('mg-seal.png');
 const bg=g.createRadialGradient(W/2,420,60,W/2,600,900);bg.addColorStop(0,'#2A3F8A');bg.addColorStop(.55,'#121C4A');bg.addColorStop(1,'#060A20');g.fillStyle=bg;g.fillRect(0,0,W,H);
 for(let k=0;k<260;k++){const x=(k*397)%W,y=(k*211)%H,r=(k%5)*.5+.6;g.fillStyle=`rgba(255,246,214,${.25+(k%4)*.18})`;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 // 星座（獎章後方）
 const P=[[300,250],[420,190],[560,230],[690,170],[800,260],[740,390],[340,400]];g.strokeStyle='rgba(243,212,124,.55)';g.lineWidth=2.5;g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.fillStyle='#FFE9A8';P.forEach(([x,y])=>star(g,x,y,11));
 // 外框（同一套：奶油圓點底、金框、孔雀藍外圈）
 g.save();rr(g,60,470,W-120,800,46);g.fillStyle='#FFFAF0';g.fill();g.clip();g.fillStyle='#F3E3BF';for(let y=480;y<1270;y+=28)for(let x=70;x<W-60;x+=28){g.beginPath();g.arc(x,y,3,0,7);g.fill()}g.restore();
 rr(g,60,470,W-120,800,46);g.lineWidth=8;g.strokeStyle='#E2B847';g.stroke();rr(g,46,456,W-92,828,56);g.lineWidth=7;g.strokeStyle='#3C93B6';g.stroke();
 // 緞帶標題
 g.font='900 34px WYRound,sans-serif';const rbW=Math.max(340,g.measureText('Wei & Yang Hall of Wisdom').width+60);/* 12-26 陳老闆：英文字超出 → 緞帶跟著字寬 */g.fillStyle='#2F7FA0';rr(g,W/2-rbW/2,438,rbW,64,12);g.fill();g.strokeStyle='#F3D47C';g.lineWidth=4;g.stroke();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText('Wei & Yang Hall of Wisdom',W/2,471);
 // Logo 獎章
 g.save();g.shadowColor='#FFD76A';g.shadowBlur=40;g.fillStyle='#fff';g.beginPath();g.arc(W/2,330,120,0,7);g.fill();g.restore();g.lineWidth=12;g.strokeStyle='#E2B847';g.beginPath();g.arc(W/2,330,120,0,7);g.stroke();if(seal){/* 12-18 陳老闆：Logo 圖是方的，四角露出來 → 裁成圓形貼合金框 */g.save();g.beginPath();g.arc(W/2,330,114,0,7);g.clip();g.fillStyle='#fff';g.fillRect(W/2-120,210,240,240);{const sh=184,sw=sh*seal.width/seal.height;g.drawImage(seal,W/2-sw/2,330-sh/2,sw,sh)}g.restore()}
 // 等級緞帶
 const t=TC[d.score]||TC[1];const gr=g.createLinearGradient(0,540,0,620);gr.addColorStop(0,t[0]);gr.addColorStop(.5,t[1]);gr.addColorStop(1,t[2]);g.fillStyle=gr;g.beginPath();g.moveTo(170,545);g.lineTo(W-170,545);g.lineTo(W-200,580);g.lineTo(W-170,615);g.lineTo(170,615);g.lineTo(200,580);g.closePath();g.fill();g.fillStyle=t[3];g.font='900 46px WYRound,sans-serif';g.fillText(d.tier,W/2,582);
 // 圓章
 for(let i=0;i<3;i++){const x=W/2-120+i*120,y=700;g.save();if(i>=d.score)g.globalAlpha=.35;g.fillStyle='#fff';g.beginPath();g.arc(x,y,46,0,7);g.fill();g.lineWidth=7;g.strokeStyle=i<d.score?'#E2B847':'#BBBBBB';g.stroke();if(seal){if(i>=d.score)g.filter='grayscale(1)';g.beginPath();g.arc(x,y,42,0,7);g.clip();{const sh=70,sw=sh*seal.width/seal.height;g.drawImage(seal,x-sw/2,y-sh/2,sw,sh)}}g.restore()}
 g.fillStyle='#1D2B3A';g.font='900 46px WYRound,sans-serif';g.fillText('Cleared all five stages of the',W/2,790);g.fillText('Wei & Yang Hall of Wisdom!',W/2,846);/* 12-26 陳老闆：英文一行超出卡片 → 分兩行 */
 // 各關小圖示
 const S=[...(d.scenes||[]),'Grand Final'];const sw=150,x0=W/2-(S.length-1)*sw/2;S.forEach((n,i)=>{const x=x0+i*sw,y=930;const cg=g.createRadialGradient(x-14,y-14,4,x,y,52);cg.addColorStop(0,'#8FD7EA');cg.addColorStop(.7,'#3C93B6');g.fillStyle=cg;g.beginPath();g.arc(x,y,50,0,7);g.fill();g.lineWidth=5;g.strokeStyle='#E2B847';g.stroke();g.fillStyle='#fff';g.font='900 30px WYRound,sans-serif';g.fillText(n.split(/\s+/).filter(w=>/^[A-Za-z]/.test(w)).slice(0,2).map(w=>w[0].toUpperCase()).join(''),x,y);g.fillStyle='#2F7FA0';g.font='800 20px WYRound,sans-serif';{/* 12-26：英文關卡名太長會和隔壁疊在一起 → 寬度 140 內換兩行 */const wd=n.split(' ');let a=n,b='';if(g.measureText(n).width>140&&wd.length>1){let bw=1e9;for(let k=1;k<wd.length;k++){const a1=wd.slice(0,k).join(' '),a2=wd.slice(k).join(' ');const m=Math.max(g.measureText(a1).width,g.measureText(a2).width);if(m<bw){bw=m;a=a1;b=a2}}}g.fillText(a,x,y+76);if(b)g.fillText(b,x,y+100)}});
 // 日期、簽名、LINE
 g.textAlign='left';g.fillStyle='#8A6424';g.font='800 26px WYRound,sans-serif';g.fillText(d.date||'',110,1120);g.fillText('LINE @wylaw',110,1165);g.font='600 22px WYRound,sans-serif';g.fillText('yeswedo.weiandyang.com',110,1205);
 g.textAlign='right';g.fillStyle='#1A2A66';g.font='64px WYHand,cursive';g.fillText('Pochun Lin',W-110,1150);g.fillStyle='#6B5A3A';g.font='22px WYHand,cursive';g.fillText('Wei & Yang International Law Firm',W-110,1200);
 g.textAlign='center';g.fillStyle='rgba(255,255,255,.55)';g.font='400 18px WYRound,sans-serif';g.fillText('A fun quiz with general explanations. Actual cases depend on their facts.',W/2,1318);
 return c}
export async function openResultCard(d,big){if(!d)return;try{await document.fonts.load('64px WYHand')}catch(e){}const cv=await drawResult(d);
 const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:99995;background:radial-gradient(ellipse at 50% 30%,#16224A,#060A20 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:12px';
 const hd=document.createElement('div');hd.textContent=big?'Congratulations, you made it!':'Lawgic Score Card';/* 12-15 陳老闆：恭喜只在這裡講一次；底色改不透明，不再看到後面那排按鈕 */hd.style.cssText='color:#FFE28A;font-weight:900;font-size:19px;letter-spacing:2px';
 cv.style.cssText='height:min(70vh,calc((100vw - 24px)*1.25));width:auto;border-radius:16px;box-shadow:0 10px 40px rgba(0,0,0,.5)';
 const row=document.createElement('div');row.style.cssText='display:flex;gap:10px';const bt=(t,bg,fg)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.style.cssText=`border:0;border-radius:999px;padding:11px 20px;font-weight:900;font-size:15px;background:${bg};color:${fg};box-shadow:0 4px 0 rgba(0,0,0,.25)`;row.appendChild(b);return b};
 const s=bt('Share','linear-gradient(#F6D98A,#D9A84E)','#3A2408'),v=bt('Save image','#F4ECDD','#4A3420'),x=bt('Close','#2A3A66','#FFE7B0');
 s.onclick=()=>{folderAdd('magic',d);shareCanvas(cv,'Lawgic Score Card','Wei & Yang Hall of Wisdom Score Card')};v.onclick=()=>saveCanvas(cv,'Lawgic Score Card');x.onclick=()=>ov.remove();
 ov.append(hd,cv,row);document.body.appendChild(ov)}
