// v542 相框與相機拆開（陳老闆 12-03 15:18）：存證寫真館點「放上我的角色」，用訪客當下的服裝把角色放進相框
// 背景（12-03 15:37 定）：訪客在哪裡就是哪裡＋跟著台灣時間變（白天／傍晚／晚上）＋聖誕飄雪＋小機率驚喜入鏡＋登船證解鎖的城市
// 記憶體：用到才載入；城市、天色、驚喜都用程式畫，不另放大圖；做完立刻釋放
let busy = false;
const nm = () => { try { const p = JSON.parse(localStorage.getItem('weiyangVisitorProfile') || '{}'); return p.name || 'Lawlander' } catch (e) { return 'Lawlander' } };
const img = s => new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = s });
const BG = ['ph-fb-0.jpg?v=542', 'ph-fb-1.jpg?v=542', 'ph-fb-2.jpg?v=542', 'ph-fb-3.jpg?v=542', 'ph-fb-4.jpg?v=542', 'ph-fb-5.jpg?v=542'];/* v542 從 3D 島重拍的乾淨背景（低角度地標照、沒有員工、Logo 在上方、地面入鏡）；知識島等新建築蓋好後拍 */
const FOCUS = [[.55, .33], [.49, .36], [.5, .47], [.49, .27], [.5, .62], [.55, .33]];/* 各背景建築 Logo 的位置：Logo 對到角色頭上方 */
const HIDE = [[], [[.7, .185, .44]], [], [[.28, .21, .46]], [[.5, .015, .62]], []];/* 背景照片裡別座島的名牌，用白雲蓋掉 */
function cloud(g, x, y, w) { const h = w * .32; g.save(); g.shadowColor = 'rgba(120,150,190,.25)'; g.shadowBlur = h * .25; g.fillStyle = '#FFFFFF'; for (const [a, b, r] of [[-.36, .12, .22], [-.14, -.08, .3], [.12, -.14, .34], [.36, .06, .24], [0, .16, .3]]) { g.beginPath(); g.arc(x + a * w, y + b * h * 1.6, r * w * .55, 0, 7); g.fill() } g.restore() }
const CITY = { TPE: 'Taipei', NYC: 'New York', TYO: 'Tokyo' };
function place() { try { const g = window.__wyGame; if (!g) return 0; if (g.inside()) { const r = g.room(); return typeof r === 'number' && r >= 1 && r <= 4 ? r : 0 } const a = g.actor(); if (!a) return 0; let best = 0, bd = 1e9; g.xy.forEach(([x, z], i) => { const d = Math.hypot(a.position.x - x, a.position.z - z); if (d < (i === 0 ? 24 : 19) && d < bd) { bd = d; best = i } }); return best } catch (e) { return 0 } }
function tw() { const d = new Date(Date.now() + 8 * 3600e3); return { h: window.__wyFrH != null ? window.__wyFrH : d.getUTCHours() + d.getUTCMinutes() / 60, m: d.getUTCMonth() + 1, d: d.getUTCDate() } }
function cities() { try { return JSON.parse(localStorage.getItem('wyCities') || '[]').filter(k => CITY[k]) } catch (e) { return [] } }

async function shootMe(pose) {
  const THREE = await import('three'); const { buildChibi } = await import('./chibi-avatar.en.js?v=944e');
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(720, 900, false); R.outputColorSpace = THREE.SRGBColorSpace; R.setClearColor(0, 0);
  const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight('#FFFFFF', '#C8B8A0', 2.2)); const dl = new THREE.DirectionalLight('#FFF4E0', 1.8); dl.position.set(3, 6, 5); sc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 720 / 900, .1, 100); cam.position.set(0, 1.3, 8.4); cam.lookAt(0, .95, 0);
  let out = null;
  try { const ch = buildChibi(THREE, Object.assign({}, window.wyAvatarProfile || {})); ch.group.rotation.y = .3; sc.add(ch.group); ch.tick(1000);
    /* v542 互動 C 拍照擺姿勢：做到動作最漂亮的那一刻再拍（跟 12-03 預覽一樣，大手、愛心、星光一起入鏡） */
    if (pose && ch.gesture && ['wave', 'thumb', 'heart', 'clap', 'dance'].includes(pose)) { const prev = window.__wyCamRef; window.__wyCamRef = cam; ch.gesture(pose, { side: 1 }); const n = Math.round((pose === 'dance' ? 2200 : 1700) * .55 / 16); for (let i = 1; i <= n; i++) ch.tick(1000 + i * 16); window.__wyCamRef = prev }
    else if (pose === 'hop' && ch.hop) { ch.hop(); for (let i = 1; i <= 18; i++) ch.tick(1000 + i * 16) } else if (pose === 'bow') ch.group.rotation.x = .35; else if (pose === 'spin') ch.group.rotation.y = 1.1;
    R.render(sc, cam);
    const c = R.domElement, t = document.createElement('canvas'); t.width = c.width; t.height = c.height; const tg = t.getContext('2d'); tg.drawImage(c, 0, 0); const D = tg.getImageData(0, 0, t.width, t.height).data; let x0 = t.width, y0 = t.height, x1 = 0, y1 = 0;
    for (let y = 0; y < t.height; y++) for (let x = 0; x < t.width; x++) if (D[(y * t.width + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
    const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1; o.getContext('2d').drawImage(t, x0, y0, o.width, o.height, 0, 0, o.width, o.height); out = o; t.width = t.height = 1 }
  finally { try { sc.traverse(o => { if (o.geometry) o.geometry.dispose(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach(x => { for (const k in x) { const v = x[k]; if (v && v.isTexture) v.dispose() } x.dispose() }) }); R.dispose(); R.forceContextLoss() } catch (e) { } }
  return out;
}

function cityScene(g,code,x,y,w,h){const sky={TPE:['#FF9FB0','#FFD3A0','#FFF0D0'],NYC:['#3B5FA8','#9DB8E6','#F7DDBA'],TYO:['#F3A6BE','#FCDCE5','#FFF6F4']}[code];
  const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,sky[0]);gr.addColorStop(.62,sky[1]);gr.addColorStop(1,sky[2]);g.fillStyle=gr;g.fillRect(x,y,w,h);
  const base=y+h*.8,lw=v=>{g.lineWidth=v};
  if(code==='TPE'){ // 象山稜線＋城市＋101
    g.fillStyle='rgba(96,140,120,.55)';g.beginPath();g.moveTo(x,base-h*.05);g.bezierCurveTo(x+w*.15,base-h*.25,x+w*.3,base-h*.2,x+w*.42,base-h*.1);g.bezierCurveTo(x+w*.55,base-h*.02,x+w*.62,base-h*.3,x+w*.98,base-h*.12);g.lineTo(x+w,base);g.lineTo(x,base);g.fill();
    g.fillStyle='rgba(70,100,95,.55)';for(let k=0;k<12;k++){const bw=w*.07,bh=h*(.06+((k*41)%7)*.018);g.fillRect(x+k*w*.085,base-bh,bw,bh)}
    const cx=x+w*.73,S=h/430;const seg=(yb,bw,tw,hh)=>{const gg=g.createLinearGradient(cx-tw,0,cx+tw,0);gg.addColorStop(0,'#2F6E6A');gg.addColorStop(.5,'#6FB2AA');gg.addColorStop(1,'#2F6E6A');g.fillStyle=gg;g.beginPath();g.moveTo(cx-bw,yb);g.lineTo(cx+bw,yb);g.lineTo(cx+tw,yb-hh);g.lineTo(cx-tw,yb-hh);g.closePath();g.fill();g.strokeStyle='rgba(220,255,245,.55)';lw(1);for(let r=1;r<4;r++){const yy=yb-hh*r/4,ww=bw+(tw-bw)*r/4;g.beginPath();g.moveTo(cx-ww,yy);g.lineTo(cx+ww,yy);g.stroke()}g.strokeStyle='#235450';lw(1.5);g.beginPath();g.moveTo(cx,yb);g.lineTo(cx,yb-hh);g.stroke()};
    // 基座（裙樓）
    g.fillStyle='#3E7F79';g.beginPath();g.moveTo(cx-34*S,base);g.lineTo(cx+34*S,base);g.lineTo(cx+22*S,base-46*S);g.lineTo(cx-22*S,base-46*S);g.fill();
    let yb=base-46*S;for(let k=0;k<8;k++){seg(yb,17*S,24*S,26*S);yb-=26*S;g.fillStyle='#E9D59A';g.fillRect(cx-25*S,yb-1,50*S,2.5*S)}
    seg(yb,13*S,16*S,14*S);yb-=14*S;seg(yb,9*S,11*S,10*S);yb-=10*S;g.fillStyle='#2F6E6A';g.fillRect(cx-3*S,yb-40*S,6*S,40*S);g.fillStyle='#E9D59A';g.beginPath();g.arc(cx,yb-14*S,4*S,0,7);g.fill();g.beginPath();g.arc(cx,yb-26*S,3*S,0,7);g.fill();
    // 如意紋圓形裝飾
    g.strokeStyle='#E9D59A';lw(2);g.beginPath();g.arc(cx,base-60*S,6*S,0,7);g.stroke()}
  if(code==='NYC'){ // 曼哈頓天際線＋自由女神
    g.fillStyle='rgba(50,70,120,.5)';for(let k=0;k<14;k++){const bw=w*.06,bh=h*(.1+((k*53)%9)*.028);g.fillRect(x+k*w*.07,base-bh,bw,bh);g.fillStyle='rgba(255,236,190,.5)';for(let r=0;r<bh/12;r++)g.fillRect(x+k*w*.07+4,base-bh+6+r*12,bw-8,3);g.fillStyle='rgba(50,70,120,.5)'}
    { const ex=x+w*.2;g.fillStyle='rgba(40,60,110,.65)';g.fillRect(ex-14,base-h*.5,28,h*.5);g.fillRect(ex-9,base-h*.6,18,h*.1);g.fillRect(ex-5,base-h*.66,10,h*.06);g.fillRect(ex-1.5,base-h*.76,3,h*.1)}
    g.fillStyle='rgba(120,160,200,.5)';g.fillRect(x,base,w,h*.03);
    const cx=x+w*.74,S=h/430,G1='#5E9E8E',G2='#3F7A6C',G3='#8CC2B2';
    // 底座（星形堡＋石座）
    g.fillStyle='#BFAE92';g.beginPath();g.moveTo(cx-48*S,base);g.lineTo(cx+48*S,base);g.lineTo(cx+40*S,base-14*S);g.lineTo(cx-40*S,base-14*S);g.fill();
    g.fillStyle='#D3C3A6';g.beginPath();g.moveTo(cx-30*S,base-14*S);g.lineTo(cx+30*S,base-14*S);g.lineTo(cx+24*S,base-84*S);g.lineTo(cx-24*S,base-84*S);g.fill();g.fillStyle='#B8A586';g.fillRect(cx-27*S,base-90*S,54*S,8*S);g.fillStyle='#C2B091';for(let k=0;k<3;k++)g.fillRect(cx-16*S+k*12*S,base-70*S,7*S,22*S);
    // 長袍身體
    const fy=base-90*S;const rg=g.createLinearGradient(cx-24*S,0,cx+24*S,0);rg.addColorStop(0,G2);rg.addColorStop(.45,G3);rg.addColorStop(1,G2);g.fillStyle=rg;
    g.beginPath();g.moveTo(cx-24*S,fy);g.quadraticCurveTo(cx-20*S,fy-60*S,cx-13*S,fy-108*S);g.lineTo(cx+12*S,fy-108*S);g.quadraticCurveTo(cx+20*S,fy-60*S,cx+24*S,fy);g.closePath();g.fill();
    g.strokeStyle=G2;lw(1.5*S);for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(cx+k*7*S,fy);g.quadraticCurveTo(cx+k*5*S,fy-50*S,cx+k*3*S,fy-100*S);g.stroke()}
    // 左手抱法典
    g.fillStyle=G1;g.beginPath();g.moveTo(cx-12*S,fy-100*S);g.lineTo(cx-22*S,fy-70*S);g.lineTo(cx-14*S,fy-66*S);g.lineTo(cx-6*S,fy-92*S);g.fill();g.fillStyle=G3;g.save();g.translate(cx-20*S,fy-82*S);g.rotate(-.25);g.fillRect(-8*S,-14*S,14*S,26*S);g.restore();
    // 右手高舉火炬
    g.fillStyle=G1;g.beginPath();g.moveTo(cx+8*S,fy-104*S);g.lineTo(cx+16*S,fy-112*S);g.lineTo(cx+20*S,fy-160*S);g.lineTo(cx+12*S,fy-160*S);g.lineTo(cx+4*S,fy-116*S);g.fill();
    g.fillStyle=G2;g.fillRect(cx+12*S,fy-172*S,9*S,14*S);g.fillStyle=G1;g.fillRect(cx+10*S,fy-176*S,13*S,5*S);
    const fl=g.createRadialGradient(cx+16*S,fy-186*S,0,cx+16*S,fy-186*S,18*S);fl.addColorStop(0,'#FFF3B0');fl.addColorStop(.5,'#F6C85A');fl.addColorStop(1,'rgba(246,200,90,0)');g.fillStyle=fl;g.beginPath();g.arc(cx+16*S,fy-186*S,18*S,0,7);g.fill();
    g.fillStyle='#F2B23A';g.beginPath();g.moveTo(cx+10*S,fy-176*S);g.quadraticCurveTo(cx+12*S,fy-196*S,cx+17*S,fy-204*S);g.quadraticCurveTo(cx+24*S,fy-192*S,cx+22*S,fy-176*S);g.fill();
    // 頭與冠（七道光芒）
    g.fillStyle=G3;g.beginPath();g.arc(cx,fy-118*S,10*S,0,7);g.fill();g.fillStyle=G1;g.fillRect(cx-11*S,fy-127*S,22*S,6*S);
    for(let k=0;k<7;k++){const a=-Math.PI/2+(k-3)*.32;g.beginPath();g.moveTo(cx+Math.cos(a-.08)*10*S,fy-124*S+Math.sin(a-.08)*6*S);g.lineTo(cx+Math.cos(a)*24*S,fy-124*S+Math.sin(a)*20*S);g.lineTo(cx+Math.cos(a+.08)*10*S,fy-124*S+Math.sin(a+.08)*6*S);g.fill()}}
  if(code==='TYO'){ // 富士山＋櫻花＋東京鐵塔
    g.fillStyle='rgba(110,130,180,.75)';g.beginPath();g.moveTo(x-w*.05,base);g.lineTo(x+w*.24,base-h*.3);g.quadraticCurveTo(x+w*.3,base-h*.34,x+w*.36,base-h*.3);g.lineTo(x+w*.66,base);g.fill();
    g.fillStyle='#FFFFFF';g.beginPath();g.moveTo(x+w*.2,base-h*.255);g.lineTo(x+w*.24,base-h*.3);g.quadraticCurveTo(x+w*.3,base-h*.34,x+w*.36,base-h*.3);g.lineTo(x+w*.4,base-h*.255);g.lineTo(x+w*.36,base-h*.24);g.lineTo(x+w*.33,base-h*.265);g.lineTo(x+w*.3,base-h*.235);g.lineTo(x+w*.27,base-h*.265);g.lineTo(x+w*.24,base-h*.24);g.fill();
    g.fillStyle='rgba(90,100,140,.45)';for(let k=0;k<12;k++){const bw=w*.07,bh=h*(.04+((k*29)%6)*.014);g.fillRect(x+k*w*.085,base-bh,bw,bh)}
    const cx=x+w*.74,S=h/430,RED='#E6492E',WH='#FFFFFF';const half=yy=>{const t=(base-yy)/(290*S);return 44*S*Math.pow(1-t,1.6)+3*S};
    const band=(y0,y1,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(cx-half(y0),y0);g.lineTo(cx+half(y0),y0);g.lineTo(cx+half(y1),y1);g.lineTo(cx-half(y1),y1);g.closePath();g.fill()};
    const bands=[[0,40,RED],[40,70,WH],[70,110,RED],[110,135,WH],[135,170,RED],[170,190,WH],[190,220,RED],[220,236,WH],[236,262,RED],[262,272,WH],[272,290,RED]];
    for(const [a,b,c] of bands)band(base-a*S,base-b*S,c);
    // 拱腳鏤空
    g.fillStyle=sky[2];g.beginPath();g.moveTo(cx-30*S,base);g.quadraticCurveTo(cx,base-56*S,cx+30*S,base);g.fill();
    // 桁架交叉線
    g.strokeStyle='rgba(120,20,10,.55)';lw(1.2);for(let yy=base-60*S;yy>base-280*S;yy-=14*S){const a=half(yy),b=half(yy-14*S);g.beginPath();g.moveTo(cx-a,yy);g.lineTo(cx+b,yy-14*S);g.moveTo(cx+a,yy);g.lineTo(cx-b,yy-14*S);g.stroke()}
    // 大展望台、特別展望台、天線
    for(const [yy,hw,hh] of [[base-120*S,30*S,14*S],[base-232*S,14*S,9*S]]){g.fillStyle=WH;g.fillRect(cx-hw,yy-hh,hw*2,hh);g.fillStyle='#8FB8E6';g.fillRect(cx-hw+3,yy-hh+3,hw*2-6,hh-7);g.fillStyle=RED;g.fillRect(cx-hw-2,yy-hh-3,hw*2+4,4)}
    g.fillStyle=WH;g.fillRect(cx-2*S,base-330*S,4*S,42*S);g.fillStyle=RED;for(let k=0;k<4;k++)g.fillRect(cx-2*S,base-330*S+k*11*S,4*S,5*S);
    // 櫻花樹＋花瓣
    for(const [tx,r] of [[x+w*.08,46],[x+w*.42,36]]){g.fillStyle='#8A5A44';g.fillRect(tx-3,base-h*.12,6,h*.12);g.fillStyle='#F7B7C9';for(const [a,b,c] of [[0,0,1],[-.6,.3,.75],[.6,.25,.8],[0,-.5,.7]]){g.beginPath();g.arc(tx+a*r,base-h*.16+b*r,r*c*.7,0,7);g.fill()}}
    g.fillStyle='#F9C5D5';for(let k=0;k<26;k++){g.beginPath();g.ellipse(x+((k*71)%w),y+((k*113)%(h*.7)),4,2.5,k,0,7);g.fill()}}
  g.fillStyle='rgba(255,255,255,.78)';g.fillRect(x,base,w,h-base+y);}



function sky(g, W, H, h) { // 傍晚、晚上：天空換色＋星星；白天不動
  if (h >= 6 && h < 16.5) return 'day';
  const eve = h >= 16.5 && h < 18.5;
  g.save(); g.globalCompositeOperation = 'multiply'; const gr = g.createLinearGradient(0, 0, 0, H);
  if (eve) { gr.addColorStop(0, '#FF9A6A'); gr.addColorStop(.45, '#FFC890'); gr.addColorStop(1, '#FFE8D0') } else { gr.addColorStop(0, '#1A2A6A'); gr.addColorStop(.5, '#4A5A9A'); gr.addColorStop(1, '#8A90B8') }
  g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  if (!eve) { g.save(); for (let k = 0; k < 70; k++) { const x = (k * 137.5) % W, y = (k * 71.3) % (H * .32), r = .8 + (k % 4) * .5; g.fillStyle = `rgba(255,246,214,${.5 + (k % 3) * .2})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill() } g.restore() }
  else { g.save(); g.globalCompositeOperation = 'screen'; const s = g.createRadialGradient(W * .82, H * .2, 0, W * .82, H * .2, W * .5); s.addColorStop(0, 'rgba(255,214,150,.55)'); s.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = s; g.fillRect(0, 0, W, H); g.restore() }
  return eve ? 'eve' : 'night';
}
function snow(g, W, H) { g.save(); for (let k = 0; k < 120; k++) { const x = (k * 97.3 + (k % 7) * 31) % W, y = (k * 53.7) % H, r = 2 + (k % 5) * 1.3; g.fillStyle = `rgba(255,255,255,${.55 + (k % 3) * .15})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill() } g.restore() }

async function surprise(g, W, H, kind) {
  if (kind === 'ship') { const s = await img('ph-blimp.webp?v=542'); const w = W * .46; g.drawImage(s, W * .06, H * .07, w, w * s.height / s.width); return 'You caught the Wei & Yang blimp in this one!' }
  if (kind === 'star') { g.save(); g.translate(W * .72, H * .3); g.rotate(.5); const gr = g.createLinearGradient(-W * .5, 0, 0, 0); gr.addColorStop(0, 'rgba(255,246,214,0)'); gr.addColorStop(1, 'rgba(255,246,214,.95)'); g.fillStyle = gr; g.fillRect(-W * .5, -3, W * .5, 6); g.fillStyle = '#FFF6D6'; g.beginPath(); g.arc(0, 0, 8, 0, 7); g.fill(); g.restore(); return 'You caught a shooting star in this one!' }
  const p = await img('ph-lit-staff1.png'); const w = W * .26; g.drawImage(p, W * .04, H * .78 - w * p.height / p.width * .9, w, w * p.height / p.width); return 'You caught Professor Dream in this one!';
}

async function photo(me, src, luck) {
  const W = 900, H = 1125, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); const T = tw();
  if (CITY[src]) cityScene(g, src, 0, 0, W, H);
  else { const bg = await img(BG[src] || BG[0]); const s = Math.max(W / bg.width, H / bg.height); g.drawImage(bg, (W - bg.width * s) / 2, (H - bg.height * s) / 2, bg.width * s, bg.height * s) }
  const tone = sky(g, W, H, T.h);
  let msg = ''; if (luck) msg = await surprise(g, W, H, luck === 'star' && tone === 'day' ? 'ship' : luck);
  // 角色放在中間偏下，各款相框的照片窗都看得到全身
  const mh = H * .33, mw = mh * me.width / me.height, my = H * .82 - mh, cx = CITY[src] ? W * .3 : W * .5;/* 島與城堡：角色站中間、Logo 在頭上方露出；城市背景的地標在右邊，角色站左邊 */
  g.save(); g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.ellipse(cx, H * .82 - mh * .015, mw * .36, mh * .035, 0, 0, 7); g.fill(); g.restore();
  if (tone === 'night') g.filter = 'brightness(.9)'; g.drawImage(me, cx - mw / 2, my, mw, mh);/* 站在建築右前方，讓建築上的 Logo 露出來（陳老闆 12-03 15:42） */ g.filter = 'none';
  if (T.m === 12 && T.d <= 25) snow(g, W, H);
  return { p: await img(c.toDataURL('image/jpeg', .92)), msg };
}

function sheet(o) {
  const d = document.createElement('div'); d.id = 'wyFrMe';
  /* v542 相框照視窗改信紙外框（所在島顏色），內容不變 */
  d.innerHTML = `<style>#wyFrMe{position:fixed;inset:0;z-index:100000;background:rgba(10,16,40,.62);display:flex;align-items:center;justify-content:center;padding:12px;font-family:WYRound,"Noto Sans TC",sans-serif}
#wyFrMe .fc{position:relative;width:min(380px,94vw);max-height:94vh;box-sizing:border-box;background:#FFF8EC;border-radius:22px;padding:16px 14px 12px;display:flex;flex-direction:column;align-items:center;gap:8px;overflow:auto}
#wyFrMe h2{margin:0;font:900 20px WYRound;color:#1A2B4C;align-self:flex-start}
#wyFrMe img.ph{max-width:100%;max-height:52vh;border-radius:10px;border:3px solid #E6C27A;box-shadow:0 6px 16px rgba(0,0,0,.25)}
#wyFrMe .r{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}#wyFrMe .r button{padding:9px 14px;border-radius:999px;font:800 15px WYRound}
#wyFrMe small{color:#8A6424;font-size:12.5px}#wyFrMe .lk{color:#C8342B;font-weight:800;font-size:14.5px;min-height:1em}
#wyFrMe .gx{position:absolute;right:10px;top:10px}</style><div class="fc"><h2>Framed Photo</h2><div class="lk"></div><img class="ph" alt="Framed photo"><small>On a phone, press and hold the image to save</small><div class="r">${o.more ? '<button type="button" data-a="bg">New background</button>' : ''}<button type="button" data-a="save">Save</button><button type="button" data-a="share">Share</button></div><button type="button" class="gx" data-a="close" aria-label="Close">×</button></div>`;
  const im = d.querySelector('img.ph'), lk = d.querySelector('.lk'); const show = (u, m) => { im.src = u; lk.textContent = m || '' }; show(o.url, o.msg); document.body.append(d); try { const G = window.__wyGame; const r = G && G.inside && G.inside() ? (G.room && G.room()) : -1; window.wyLetterDress && window.wyLetterDress(d, ['castle', 'lit', 'med', 'fam', 'biz', 'know'][r > 0 ? r : 0]) } catch (e) { }
  d.onclick = async e => {
    const t = e.target.closest && e.target.closest('[data-a]'); const a = t && t.dataset.a; if (!a) { if (e.target === d) { d.remove(); o.done() } return }
    if (a === 'close') { d.remove(); o.done(); return }
    if (a === 'bg') { const r = await o.next(); if (r) show(r.url, r.msg); return }
    if (a === 'save') { const l = document.createElement('a'); l.href = im.src; l.download = 'WeiYang-framed-photo.jpg'; document.body.append(l); l.click(); l.remove(); return }
    if (a === 'share') { try { const b = await (await fetch(im.src)).blob(); const f = new File([b], 'WeiYang-framed-photo.jpg', { type: b.type }); const t = 'I made a framed photo on the Wei & Yang 3D islands! https://yeswedo.weiandyang.com/en.html'; if (navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ files: [f], title: 'Wei & Yang | YES, WE DO!', text: t }); else if (navigator.share) await navigator.share({ title: 'Wei & Yang | YES, WE DO!', text: t, url: 'https://yeswedo.weiandyang.com/' }) } catch (e) { } }
  };
}


/* v543 互動 C：姿勢在玻璃罩小島「律動舞台」挑（wy-dome.html），這裡只負責倒數與拍 */
function countdown() {
  return new Promise(res => {
    const d = document.createElement('div'); d.id = 'wyCd'; d.style.cssText = 'position:fixed;inset:0;z-index:100001;background:rgba(10,16,40,.35);display:flex;align-items:center;justify-content:center;pointer-events:none';
    const n = document.createElement('b'); n.style.cssText = 'font:900 120px WYRound,"Noto Sans TC",sans-serif;color:#FFE7B0;text-shadow:0 6px 0 #C99A45,0 12px 28px rgba(0,0,0,.4)'; d.append(n); document.body.append(d);
    let k = 3; const sfx = x => { try { window.wySfx && window.wySfx(x) } catch (e) { } };
    const step = () => { if (k > 0) { n.textContent = k; sfx('tap'); k--; setTimeout(step, 700) } else { n.textContent = ''; d.style.background = '#fff'; d.style.transition = 'background .35s'; sfx('shine'); setTimeout(() => { d.style.background = 'rgba(255,255,255,0)'; setTimeout(() => { d.remove(); res() }, 360) }, 60) } };
    step();
  });
}
export async function frameMe(id, opt = {}) {
  if (busy) return; busy = true;
  try { window.wyAlbum2 && window.wyAlbum2.close && window.wyAlbum2.close() } catch (e) { }   // 12-10：相簿開著時先收起來，不會兩個 × 疊在一起
  let pose = opt.pose || null; try { if (pose) await countdown() } catch (e) { }
  const w = document.createElement('div'); w.id = 'wyCd'; w.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(10,16,40,.6);display:flex;align-items:center;justify-content:center;color:#F6DC9A;font-weight:800;font-size:16px'; w.textContent = 'Putting you in the frame…'; document.body.append(w);
  let me = null;
  try {
    const { renderFrame, releaseFrame } = await import('./wy-frames.en.js?v=892'); me = await shootMe(pose);
    const list = [opt.place != null ? opt.place : place(), ...cities()]; let i = 0;
    const luck = opt.luck !== undefined ? opt.luck : (Math.random() < 1 / 8 ? ['ship', 'mqq', 'star'][Math.floor(Math.random() * 3)] : '');
    const make = async (src, lu) => { const { p, msg } = await photo(me, src, lu); const c = await renderFrame(id, p, nm(), 1.1); const url = c.toDataURL('image/jpeg', .9); releaseFrame(); return { url, msg } };
    const first = await make(list[0], luck); let lastUrl = first.url;
    /* v545 存證寫真館：關掉相框照視窗時，把最後看到的那張收進相簿（方形縮圖）；相簿滿了才問要換哪張 */
    const ISN = ['Wei & Yang Castle', 'Resolution Island', 'Care Island', 'Harmony Island', 'Venture Island', 'Law Quest Island'];
    sheet({ url: first.url, msg: first.msg, more: list.length > 1, next: async () => { i = (i + 1) % list.length; const r = await make(list[i], ''); lastUrl = r.url; return r }, done: () => { me = null; try { const s = list[i]; const isl = typeof s === 'number' ? s : 0; import('./wy-album2.en.js?v=944e').then(A => A.addPhoto(lastUrl, { kind: 'frame', title: 'Framed・' + (typeof s === 'number' ? ISN[s] || 'Wei & Yang Islands' : 'Around the World'), focusY: .5 })) } catch (e) { } } });
  } catch (e) { console.error('frameMe', e) }
  finally { w.remove(); busy = false }
}
window.wyFrameMe = frameMe;
