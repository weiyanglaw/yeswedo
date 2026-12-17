// 魔法律有法度 16 種音效（程式即時合成，沒有音效檔）
let ac,mst,rev,dry;const loops={};
const init=()=>{if(ac&&ac.state!=='closed')return;ac=new (window.AudioContext||window.webkitAudioContext)();mst=ac.createGain();mst.gain.value=.7;mst.connect(ac.destination);
 const len=ac.sampleRate*3.4,ir=ac.createBuffer(2,len,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
 rev=ac.createConvolver();rev.buffer=ir;const rg=ac.createGain();rg.gain.value=.55;rev.connect(rg);rg.connect(mst);dry=ac.createGain();dry.connect(mst)};
const out=(wet=.5)=>{const g=ac.createGain(),w=ac.createGain(),d=ac.createGain();w.gain.value=wet;d.gain.value=1-wet*.4;g.connect(w);g.connect(d);w.connect(rev);d.connect(dry);return g};
const env=(g,t,a,peak,dec)=>{g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec)};
const osc=(type,f,t,dur,peak,dest,a=.005)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.connect(g);g.connect(dest);env(g,t,a,peak,dur);o.start(t);o.stop(t+a+dur+.05);return o};
let nb;const noise=()=>{if(!nb){nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const s=ac.createBufferSource();s.buffer=nb;s.loop=true;return s};
const nz=(t,dur,peak,type,f,q,dest,a=.01)=>{const s=noise(),fl=ac.createBiquadFilter(),g=ac.createGain();fl.type=type;fl.frequency.setValueAtTime(f,t);fl.Q.value=q;s.connect(fl);fl.connect(g);g.connect(dest);env(g,t,a,peak,dur);s.start(t,Math.random());s.stop(t+a+dur+.05);return fl};
const bell=(f,t,peak,dest,dur=2.4)=>{[[1,1],[2.76,.45],[5.4,.22],[8.93,.1]].forEach(([m,a])=>osc('sine',f*m,t,dur/m**.4,peak*a,dest,.002))};
const N=n=>440*Math.pow(2,(n-69)/12);
const P={
1(t){const o=out(.7);
 // 恐怖與神祕各半：不和諧低鳴貫穿整段，魔法泛音在吱嘎聲還沒結束時就慢慢疊進來
 const d1=osc('sine',N(33),t,4.2,.45,o,.6),d2=osc('sawtooth',N(33.15),t,4,.035,o,.9),d3=osc('triangle',N(39),t+.4,3.6,.07,o,.9);
 const s=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();s.type='sawtooth';s.frequency.setValueAtTime(92,t+.15);for(let i=0;i<22;i++)s.frequency.linearRampToValueAtTime(72+Math.random()*100+i*3,t+.25+i*.075);f.type='bandpass';f.frequency.value=1000;f.Q.value=6.5;s.connect(f);f.connect(g);g.connect(o);env(g,t+.15,.25,.26,1.7);s.start(t+.15);s.stop(t+2.3);
 // 泛音用小調加一個減音程，奇幻但仍帶不安；從 0.9 秒就淡入，和吱嘎聲重疊
 [57,60,64,63,67,70,75].forEach((n,k)=>{osc('sine',N(n+12),t+.9+k*.22,1.8,.045+k*.004,o,.25);osc('triangle',N(n+24),t+1.0+k*.22,1.2,.014,o,.2)});
 nz(t+.8,3,.035,'highpass',5500,.7,o,1.4);
 osc('sine',N(45),t+2.2,2.2,.12,o,.8)},
2(t){const o=out(.6);const f=nz(t,1.6,.5,'bandpass',200,3,o,.4);f.frequency.exponentialRampToValueAtTime(4200,t+1.8);[0,3,7,10,12,15,19].forEach((n,i)=>bell(N(81+n),t+.3+i*.12,.06,o,1.2))},
3(t){const o=out(.3);const s=osc('sine',120,t,.45,.9,o,.003);s.frequency.exponentialRampToValueAtTime(42,t+.35);nz(t,.5,.12,'lowpass',700,.7,o,.01)},
4(t){if(loops[4])return stopLoop(4);const o=out(.55);const parts=[];const fire=noise(),lp=ac.createBiquadFilter(),fg=ac.createGain();lp.type='lowpass';lp.frequency.value=420;fire.connect(lp);lp.connect(fg);fg.gain.value=.12;fg.connect(o);fire.start();parts.push(fire);
 const tick=()=>{const n=ac.currentTime;for(let i=0;i<5;i++)nz(n+Math.random()*1.5,.03,.08+Math.random()*.1,'highpass',2500,1,o,.002);if(Math.random()<.35){const f=nz(n+Math.random(),.35,.12,'bandpass',3200,2,o,.05);}if(Math.random()<.18){bell(N(57),n+.5,.06,o,4)}};tick();const iv=setInterval(tick,1500);loops[4]={stop(){clearInterval(iv);parts.forEach(p=>{try{p.stop()}catch(e){}})}}},
5(t){if(loops[5])return stopLoop(5);const o=out(.55);const mel=[69,72,76,75,72,69,68,71,74,72,71,68,69,64,65,68];const bass=[45,45,41,40];let i=0;const dr=ac.createOscillator(),dg=ac.createGain();dr.type='triangle';dr.frequency.value=N(33);dg.gain.value=.05;dr.connect(dg);dg.connect(o);dr.start();
 const step=()=>{const n=ac.currentTime+.05;const m=mel[i%mel.length];osc('triangle',N(m+12),n,1.1,.12,o,.003);osc('sine',N(m+24),n,.6,.04,o,.003);if(i%4===0)osc('sine',N(bass[(i/4|0)%4]),n,2,.12,o,.02);if(i%8===6)osc('sine',N(m+13),n+.18,.8,.03,o,.003);i++};step();const iv=setInterval(step,420);loops[5]={stop(){clearInterval(iv);try{dr.stop()}catch(e){}}}},
6(t){const o=out(.35);const s=osc('sine',900,t,.12,.6,o,.002);s.frequency.exponentialRampToValueAtTime(260,t+.1);[96,100,103,108].forEach((n,i)=>osc('sine',N(n),t+.12+i*.06,.35,.08,o,.002))},
7(t){const o=out(.15);for(let i=0;i<10;i++){const f=N(84+[0,2,4,2,5,4,2,0,2,4][i]);osc('square',f,t+i*.085,.035,.04,o,.001)}},
8(t){const o=out(.5);const s=noise(),f=ac.createBiquadFilter(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();f.type='lowpass';f.frequency.value=380;f.Q.value=4;l.frequency.value=7;lg.gain.value=180;l.connect(lg);lg.connect(f.frequency);s.connect(f);f.connect(g);g.connect(o);env(g,t,.2,.45,1.6);s.start(t);l.start(t);s.stop(t+2);l.stop(t+2);
 osc('sawtooth',N(28),t,1.6,.06,o,.2);for(let i=0;i<12;i++)nz(t+.1+i*.12,.02,.15,'bandpass',1800+(i%2)*400,8,o,.001);osc('sine',N(52),t+1.75,1.2,.25,o,.005);osc('sine',N(59),t+1.75,1.2,.12,o,.005)},
9(t){const o=out(.3);const pan=ac.createStereoPanner?ac.createStereoPanner():null;const dst=pan||o;if(pan){pan.connect(o);pan.pan.setValueAtTime(-1,t);pan.pan.linearRampToValueAtTime(1,t+1.1)}for(let i=0;i<16;i++)nz(t+i*.065,.04,.18*(1-Math.abs(i-8)/10),'bandpass',1400+Math.random()*900,1.2,dst,.004)},
10(t){const o=out(.6);for(let i=0;i<5;i++)nz(t+i*.05,.03,.12,'bandpass',600,5,o,.002);const s=noise(),f1=ac.createBiquadFilter(),f2=ac.createBiquadFilter(),g=ac.createGain();f1.type='bandpass';f1.Q.value=9;f2.type='bandpass';f2.Q.value=9;f1.frequency.setValueAtTime(500,t+.4);f1.frequency.linearRampToValueAtTime(800,t+1.1);f2.frequency.setValueAtTime(1400,t+.4);f2.frequency.linearRampToValueAtTime(2300,t+1.1);s.connect(f1);s.connect(f2);f1.connect(g);f2.connect(g);g.connect(o);env(g,t+.4,.15,.5,.8);s.start(t+.4);s.stop(t+1.5);
 const v=osc('sine',N(62),t+.45,.9,.05,o,.1);v.frequency.linearRampToValueAtTime(N(66),t+1.1)},
11(t){const o=out(.7);bell(N(88),t,.18,o,4);bell(N(95.1),t+.01,.06,o,3.5)},
12(t){const o=out(.5);[72,76,79].forEach(n=>bell(N(n),t,.12,o,2.2));[84,88,91,96,100].forEach((n,i)=>osc('sine',N(n),t+.15+i*.07,.4,.07,o,.002))},
13(t){const o=out(.28);
 // 動森風答錯：兩聲「嘟嘟」，用相差半音的低音木琴疊在一起，一聽就知道不對，但仍然可愛
 const mar=(n,T,pk)=>{osc('sine',N(n),T,.28,pk,o,.003);osc('sine',N(n)*4,T,.05,pk*.2,o,.001);osc('triangle',N(n-12),T,.22,pk*.4,o,.003)};
 for(const T of[t,t+.2]){mar(60,T,.3);mar(61,T,.26)}
 mar(55,t+.48,.32);mar(56,t+.48,.2)},
14(t){const o=out(.65);[45,52,57,60,64,69].forEach((n,i)=>{[-6,6].forEach(dt=>{const s=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();s.type='sawtooth';s.frequency.value=N(n);s.detune.value=dt;f.type='lowpass';f.frequency.setValueAtTime(300,t);f.frequency.linearRampToValueAtTime(1600,t+2.5);s.connect(f);f.connect(g);g.connect(o);g.gain.setValueAtTime(0.0001,t+i*.15);g.gain.exponentialRampToValueAtTime(.035,t+1.8+i*.1);g.gain.exponentialRampToValueAtTime(.0001,t+5);s.start(t);s.stop(t+5.1)})});bell(N(81),t+1.8,.07,o,3)},
15(t){const o=out(.4);for(let i=0;i<7;i++){nz(t+i*.16,.12,.22,'bandpass',2200+Math.random()*1200,1.5,o,.01);nz(t+i*.16+.06,.06,.1,'highpass',5000,1,o,.004)}[88,91,95,100].forEach((n,i)=>osc('sine',N(n),t+1.1+i*.08,.6,.05,o,.002))},
16(t){if(loops[16])return stopLoop(16);const o=out(.45);let k=0;const tk=()=>{const n=ac.currentTime+.02;const f=k%2?1900:2500;nz(n,.025,.35,'bandpass',f,14,o,.001);osc('sine',k%2?880:1175,n,.06,.03,o,.001);k++};tk();const iv=setInterval(tk,500);loops[16]={stop(){clearInterval(iv)}}}};

const stopLoop=n=>{loops[n]&&loops[n].stop();delete loops[n]};
export function play(n){try{if(window.localStorage&&localStorage.getItem('wy-sound')==='off')return;init();ac.resume();if(loops[n])return;P[n](ac.currentTime+.03)}catch(e){}}
export function stop(n){try{stopLoop(n)}catch(e){}}
export function stopAll(){try{Object.keys(loops).forEach(k=>stopLoop(+k))}catch(e){}try{MUS.stop()}catch(e){}}
export function close(){stopAll();try{mst&&mst.disconnect()}catch(e){}try{ac&&ac.close();ac=null}catch(e){}}

// ---------- v535 22 個場景各自的音樂（陳老闆 12-01 22:08：照試聽版；程式即時合成，沒有音樂檔） ----------
const MUS=(()=>{
let ac=null,mst=null,rev=null,cur=null,timer=null,nb=null;
const N=n=>440*Math.pow(2,(n-69)/12);
function init(){if(ac&&ac.state!=='closed')return;ac=new (window.AudioContext||window.webkitAudioContext)();mst=ac.createGain();mst.gain.value=.6;
 const cmp=ac.createDynamicsCompressor();mst.connect(cmp);cmp.connect(ac.destination);
 const len=ac.sampleRate*2.6,ir=ac.createBuffer(2,len,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}
 rev=ac.createConvolver();rev.buffer=ir;const rg=ac.createGain();rg.gain.value=.32;rev.connect(rg);rg.connect(mst)}
function bus(){const g=ac.createGain();g.connect(mst);const s=ac.createGain();s.gain.value=1;g.connect(rev);return g}
function env(g,t,a,p,d){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function tone(type,f,t,d,p,o,a=.005,lp){const s=ac.createOscillator(),g=ac.createGain();s.type=type;s.frequency.setValueAtTime(f,t);let x=s;if(lp){const fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.value=lp;s.connect(fl);x=fl}x.connect(g);g.connect(o);env(g,t,a,p,d);s.start(t);s.stop(t+a+d+.05);return s}
function noise(){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const s=ac.createBufferSource();s.buffer=nb;s.loop=true;return s}
function nz(t,d,p,type,f,q,o,a=.005){const s=noise(),fl=ac.createBiquadFilter(),g=ac.createGain();fl.type=type;fl.frequency.value=f;fl.Q.value=q;s.connect(fl);fl.connect(g);g.connect(o);env(g,t,a,p,d);s.start(t,Math.random());s.stop(t+a+d+.05)}
// 樂器
const I={
 pluck:(n,t,o,v=1)=>{tone('triangle',N(n),t,.9,.22*v,o,.003,2600);tone('sine',N(n+12),t,.3,.05*v,o,.002)},
 guitar:(n,t,o,v=1)=>{tone('sawtooth',N(n),t,.7,.07*v,o,.003,1800);tone('triangle',N(n),t,1.1,.14*v,o,.003)},
 uke:(n,t,o,v=1)=>{tone('triangle',N(n),t,.45,.2*v,o,.002,3200);tone('square',N(n),t,.12,.03*v,o,.002,2200)},
 flute:(n,t,o,v=1,d=.5)=>{const s=ac.createOscillator(),g=ac.createGain(),vb=ac.createOscillator(),vg=ac.createGain();s.type='sine';s.frequency.value=N(n);vb.frequency.value=5.2;vg.gain.value=N(n)*.006;vb.connect(vg);vg.connect(s.frequency);s.connect(g);g.connect(o);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16*v,t+.06);g.gain.setValueAtTime(.16*v,t+d*.8);g.gain.exponentialRampToValueAtTime(.0001,t+d+.1);s.start(t);vb.start(t);s.stop(t+d+.15);vb.stop(t+d+.15);nz(t,.08,.02*v,'bandpass',N(n)*2,2,o,.01)},
 bell:(n,t,o,v=1,d=1.6)=>{[[1,1],[2.76,.4],[5.4,.18]].forEach(([m,a])=>tone('sine',N(n)*m,t,d/m**.4,.12*v*a,o,.002))},
 box:(n,t,o,v=1)=>{tone('sine',N(n),t,1.2,.13*v,o,.002);tone('sine',N(n)*4.02,t,.25,.03*v,o,.001)},
 harp:(n,t,o,v=1)=>{tone('triangle',N(n),t,1.6,.15*v,o,.002,3000);tone('sine',N(n)*2,t,.6,.04*v,o,.002)},
 epiano:(n,t,o,v=1)=>{tone('sine',N(n),t,1.3,.15*v,o,.004);tone('sine',N(n)*7.01,t,.18,.02*v,o,.002)},
 piano:(n,t,o,v=1)=>{tone('triangle',N(n),t,1.4,.15*v,o,.003,2400);tone('sine',N(n)*2,t,.7,.04*v,o,.003)},
 harpsi:(n,t,o,v=1)=>{tone('sawtooth',N(n),t,.5,.06*v,o,.001,4200);tone('square',N(n)*2,t,.22,.02*v,o,.001,5000)},
 acc:(n,t,o,v=1,d=.4)=>{[-5,5].forEach(c=>{const s=tone('sawtooth',N(n),t,d,.035*v,o,.03,2200);s.detune.value=c});tone('square',N(n-12),t,d,.025*v,o,.03,900)},
 brass:(n,t,o,v=1,d=.4)=>{const s=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();s.type='sawtooth';s.frequency.value=N(n);f.type='lowpass';f.frequency.setValueAtTime(400,t);f.frequency.linearRampToValueAtTime(2200,t+.06);f.frequency.linearRampToValueAtTime(1200,t+d);s.connect(f);f.connect(g);g.connect(o);env(g,t,.03,.09*v,d);s.start(t);s.stop(t+d+.1)},
 bassoon:(n,t,o,v=1,d=.3)=>{tone('sawtooth',N(n),t,d,.09*v,o,.02,700)},
 bass:(n,t,o,v=1)=>{tone('sine',N(n),t,.5,.3*v,o,.005);tone('triangle',N(n),t,.25,.08*v,o,.005,900)},
 whistle:(n,t,o,v=1,d=.35)=>{const s=ac.createOscillator(),g=ac.createGain();s.type='sine';s.frequency.setValueAtTime(N(n)*.94,t);s.frequency.exponentialRampToValueAtTime(N(n),t+.05);s.connect(g);g.connect(o);env(g,t,.03,.12*v,d);s.start(t);s.stop(t+d+.1)},
 koto:(n,t,o,v=1)=>{const s=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();s.type='sawtooth';s.frequency.setValueAtTime(N(n),t);s.frequency.setValueAtTime(N(n),t+.25);s.frequency.linearRampToValueAtTime(N(n)*1.012,t+.5);f.type='lowpass';f.frequency.setValueAtTime(3500,t);f.frequency.exponentialRampToValueAtTime(600,t+.6);s.connect(f);f.connect(g);g.connect(o);env(g,t,.002,.13*v,1.2);s.start(t);s.stop(t+1.3)},
 erhu:(n,t,o,v=1,d=.6,from)=>{const s=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter(),vb=ac.createOscillator(),vg=ac.createGain();s.type='sawtooth';s.frequency.setValueAtTime(N(from??n),t);s.frequency.linearRampToValueAtTime(N(n),t+.12);vb.frequency.value=5.5;vg.gain.value=N(n)*.012;vb.connect(vg);vg.connect(s.frequency);f.type='bandpass';f.frequency.value=N(n)*2;f.Q.value=.8;s.connect(f);f.connect(g);g.connect(o);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.2*v,t+.1);g.gain.setValueAtTime(.2*v,t+d*.8);g.gain.exponentialRampToValueAtTime(.0001,t+d+.12);s.start(t);vb.start(t);s.stop(t+d+.2);vb.stop(t+d+.2)},
 dizi:(n,t,o,v=1,d=.35)=>{I.flute(n,t,o,v*1.1,d);nz(t,.05,.03*v,'bandpass',N(n)*3,3,o,.005)},
 xylo:(n,t,o,v=1)=>{tone('sine',N(n),t,.35,.18*v,o,.001);tone('sine',N(n)*3.9,t,.08,.05*v,o,.001)},
 pad:(ns,t,o,d,v=1)=>{ns.forEach(n=>[-7,7].forEach(c=>{const s=tone('sawtooth',N(n),t,d,.018*v,o,d*.4,1400);s.detune.value=c}))},
 strings:(ns,t,o,d,v=1)=>{ns.forEach(n=>[-6,6].forEach(c=>{const s=tone('sawtooth',N(n),t,d,.022*v,o,d*.3,2000);s.detune.value=c}))},
};
const D={
 kick:(t,o,v=1)=>{const s=tone('sine',120,t,.3,.55*v,o,.002);s.frequency.exponentialRampToValueAtTime(45,t+.2)},
 snare:(t,o,v=1)=>{nz(t,.16,.18*v,'bandpass',1800,.8,o);tone('triangle',200,t,.08,.08*v,o)},
 hat:(t,o,v=1)=>nz(t,.04,.06*v,'highpass',7000,.7,o),
 brush:(t,o,v=1)=>nz(t,.18,.05*v,'bandpass',4000,.6,o,.03),
 shaker:(t,o,v=1)=>nz(t,.06,.05*v,'highpass',5000,.5,o,.01),
 wood:(t,o,v=1,f=900)=>{tone('sine',f,t,.06,.25*v,o,.001);nz(t,.02,.06*v,'bandpass',f*2,6,o)},
 tick:(t,o,v=1)=>{nz(t,.02,.25*v,'bandpass',2600,12,o,.001)},
 gong:(t,o,v=1)=>{[1,1.48,2.1,2.9].forEach((m,i)=>{const s=tone('sine',110*m,t,2.4/(1+i*.4),.12*v/(1+i),o,.004);s.frequency.exponentialRampToValueAtTime(104*m,t+1.5)});nz(t,1.2,.05*v,'bandpass',900,1,o,.01)},
 cymbal:(t,o,v=1)=>{nz(t,.6,.08*v,'highpass',5000,.4,o,.002);nz(t,.3,.05*v,'bandpass',3200,2,o,.002)},
 bigdrum:(t,o,v=1)=>{const s=tone('sine',90,t,.5,.6*v,o,.003);s.frequency.exponentialRampToValueAtTime(55,t+.3);nz(t,.1,.12*v,'lowpass',400,1,o)},
 hoof:(t,o,v=1)=>{D.wood(t,o,.7*v,700);D.wood(t+.07,o,.5*v,820)},
 sleigh:(t,o,v=1)=>{for(let i=0;i<4;i++)tone('sine',4200+Math.random()*1800,t+i*.012,.12,.03*v,o,.001)},
};
const FX={
 bird:(t,o)=>{const s=ac.createOscillator(),g=ac.createGain();s.type='sine';const b=2600+Math.random()*900;s.frequency.setValueAtTime(b,t);for(let i=0;i<4;i++){s.frequency.linearRampToValueAtTime(b*1.25,t+i*.09+.04);s.frequency.linearRampToValueAtTime(b,t+i*.09+.08)}s.connect(g);g.connect(o);env(g,t,.01,.04,.36);s.start(t);s.stop(t+.45)},
 magpie:(t,o)=>{for(let i=0;i<3;i++)nz(t+i*.11,.06,.07,'bandpass',2400,4,o,.003)},
 wave:(t,o,d=3.5)=>{const s=noise(),f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.setValueAtTime(400,t);f.frequency.linearRampToValueAtTime(1400,t+d*.45);f.frequency.linearRampToValueAtTime(300,t+d);s.connect(f);f.connect(g);g.connect(o);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+d*.45);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.start(t);s.stop(t+d+.1)},
 wind:(t,o,d=4)=>{const s=noise(),f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(500,t);f.frequency.linearRampToValueAtTime(900,t+d/2);f.frequency.linearRampToValueAtTime(450,t+d);s.connect(f);f.connect(g);g.connect(o);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.05,t+d/2);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.start(t);s.stop(t+d+.1)},
 water:(t,o,d=4)=>{for(let i=0;i<26;i++){const tt=t+Math.random()*d;const s=tone('sine',900+Math.random()*1500,tt,.05,.025,o,.002);s.frequency.exponentialRampToValueAtTime(1800+Math.random()*1200,tt+.04)}nz(t,d,.025,'bandpass',2500,.5,o,.4)},
 bubble:(t,o)=>{const s=tone('sine',400+Math.random()*300,t,.12,.08,o,.003);s.frequency.exponentialRampToValueAtTime(1200+Math.random()*600,t+.1)},
 chime:(t,o)=>{for(let i=0;i<5;i++)I.bell(96+[0,2,4,7,9][Math.floor(Math.random()*5)],t+i*.09+Math.random()*.05,o,.35,1.2)},
 bamboo:(t,o)=>{for(let i=0;i<4;i++)D.wood(t+i*.13+Math.random()*.05,o,.4,500+Math.random()*400)},
 windup:(t,o)=>{for(let i=0;i<9;i++)D.tick(t+i*.06,o,.5)},
 whistleTrain:(t,o)=>{[[74,78,81]].forEach(ch=>ch.forEach(n=>{const s=tone('square',N(n),t,1.1,.025,o,.08,1800)}))},
 cricket:(t,o)=>{for(let i=0;i<6;i++)tone('sine',4600,t+i*.05,.025,.03,o,.002)},
 firecracker:(t,o)=>{for(let i=0;i<8;i++)nz(t+i*.07+Math.random()*.04,.05,.18,'highpass',1500,.5,o,.001)},
};
// 每個場景：bpm、拍數、loop(i,t,o) 每一拍呼叫
const C=(...a)=>a;
const SONG={
 forest:{bpm:92,len:32,f(i,t,o,b){const ch=[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]][Math.floor(i/8)%4];if(i%2===0)I.guitar(ch[(i/2)%4],t,o,.7);const mel=[72,null,74,76,null,79,76,null,74,null,72,74,null,69,null,null,72,null,74,76,null,81,79,null,76,null,74,72,null,null,null,null];if(mel[i])I.flute(mel[i],t,o,.9,b*1.6);if(i%2===1)D.shaker(t,o,.6);if(i===12||i===27)FX.bird(t,o)}},
 beach:{bpm:104,len:32,f(i,t,o,b){const ch=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]][Math.floor(i/8)%4];[0,2,3,5,6].includes(i%8)&&ch.forEach((n,k)=>I.uke(n+12,t+k*.012,o,.6));if(i%4===0)I.bass(ch[0]-12,t,o,.6);const mel=[76,null,79,null,77,76,null,74,72,null,null,74,76,null,null,null,77,null,76,74,null,72,null,69,72,null,74,null,72,null,null,null];if(mel[i])I.whistle(mel[i],t,o,.7,b*1.4);if(i===0)FX.wave(t,o,4.5);if(i===16)FX.wave(t,o,4.5)}},
 ice:{bpm:76,len:32,f(i,t,o,b){const mel=[84,null,88,91,null,88,86,null,84,null,83,84,null,79,null,null,81,null,84,88,null,86,84,null,83,null,81,79,null,null,null,null];if(mel[i])I.box(mel[i],t,o,1);if(i%4===0)I.box([60,57,53,55][Math.floor(i/8)%4],t,o,.7);if(i%8===4)D.sleigh(t,o,.5);if(i===0)FX.wind(t,o,6)}},
 cake:{bpm:150,len:24,f(i,t,o,b){const bars=[[48,64,67],[43,62,65],[45,64,67],[41,60,65]];const ch=bars[Math.floor(i/6)%4];if(i%3===0)I.bass(ch[0],t,o,.6);else I.acc(ch[1],t,o,.6,b*.8),I.acc(ch[2],t,o,.6,b*.8);const mel=[76,null,79,77,null,76,74,null,77,76,null,74,72,null,76,74,null,72,71,null,72,74,null,null];if(mel[i])I.acc(mel[i]+12,t,o,.9,b*.9)}},
 rainbow:{bpm:84,len:32,f(i,t,o,b){const ch=[[55,62,67,71,74],[52,59,64,67,71],[48,55,60,64,67],[50,57,62,66,69]][Math.floor(i/8)%4];I.harp(ch[i%5]+(i%10>4?12:0),t,o,.8);const mel=[83,null,null,81,79,null,null,null,76,null,79,null,81,null,null,null,83,null,86,null,83,81,null,null,79,null,76,null,74,null,null,null];if(mel[i])I.flute(mel[i],t,o,.6,b*2);if(i===0)FX.water(t,o,9)}},
 gear:{bpm:96,len:32,f(i,t,o,b){D.tick(t,o,i%2?.35:.6);if(i%2===0)I.bass([45,45,41,43][Math.floor(i/8)%4]+(i%4===2?7:0),t,o,.7);const mel=[69,null,72,null,76,null,74,72,null,71,null,69,null,null,null,null,69,null,72,null,77,null,76,74,null,72,null,76,null,null,null,null];if(mel[i])I.harpsi(mel[i],t,o,.8);if(i%16===0)I.bell(57,t,o,1.3,3)}},
 undersea:{bpm:72,len:32,f(i,t,o,b){const ch=[[57,60,64,67],[53,57,60,64],[50,53,57,60],[52,55,59,64]][Math.floor(i/8)%4];if(i%8===0)ch.forEach(n=>I.epiano(n,t,o,.55));const mel=[76,null,null,74,72,null,69,null,72,null,null,null,74,null,76,null,77,null,null,76,74,null,72,null,71,null,null,null,null,null,null,null];if(mel[i])I.epiano(mel[i]+12,t,o,.7);if(Math.random()<.3)FX.bubble(t+Math.random()*b,o)}},
 potion:{bpm:120,len:32,f(i,t,o,b){const bl=[45,null,48,null,47,null,45,52,null,51,50,null,45,null,null,null,45,null,48,null,49,null,50,null,53,52,51,null,45,null,null,null];if(bl[i])I.bassoon(bl[i],t,o,1,b*.8);if(i%4===2)D.wood(t,o,.5,1200);if(i%8===5)FX.bubble(t,o);if(i%8===7)FX.bubble(t+.05,o);if(i===14||i===30)I.xylo(81,t,o,.6),I.xylo(88,t+.08,o,.5)}},
 observ:{bpm:66,len:32,f(i,t,o,b){if(i%16===0)I.pad([[57,64,69,72],[53,60,65,69]][Math.floor(i/16)%2],t,o,b*16,1);const s=[88,91,95,93,88,86,84,86];if(i%2===0)I.bell(s[(i/2)%8],t,o,.4,2);if(i%8===3)I.bell(100,t,o,.25,2.5)}},
 skytower:{bpm:112,len:32,f(i,t,o,b){const ch=[[62,65,69,72],[55,59,62,65],[60,64,67,71],[57,60,64,67]][Math.floor(i/8)%4];if(i%8===0||i%8===5)ch.forEach(n=>I.piano(n,t,o,.45));I.bass([50,43,48,45][Math.floor(i/8)%4]+[0,7,12,7][i%4]*0+[0,0,7,5][i%4],t,o,i%2?.4:.6);D.brush(t,o,.7);if(i%4===2)D.snare(t,o,.25);const mel=[77,null,76,74,null,72,null,69,71,null,72,74,null,null,null,null,76,null,77,79,null,77,76,null,74,null,72,null,null,null,null,null];if(mel[i])I.piano(mel[i]+12,t,o,.6)}},
 western:{bpm:108,len:32,f(i,t,o,b){if(i%2===0)D.hoof(t,o,.8);if(i%4===0)I.bass([45,45,40,45][Math.floor(i/8)%4],t,o,.6);if(i%4===2)I.guitar([57,57,52,57][Math.floor(i/8)%4]+7,t,o,.5);const mel=[69,null,null,72,76,null,null,74,72,null,69,null,67,null,null,null,69,null,72,null,77,null,76,74,72,null,null,71,69,null,null,null];if(mel[i])I.whistle(mel[i]+12,t,o,.9,b*1.8)}},
 ruins:{bpm:80,len:32,f(i,t,o,b){const mel=[74,null,76,79,null,81,79,null,76,null,74,null,71,null,null,null,74,null,79,81,null,83,81,null,79,null,76,74,null,null,null,null];if(mel[i])I.koto(mel[i],t,o,.9);if(i%8===0)I.koto(50,t,o,.6),I.koto(57,t+.1,o,.5);if(i===6||i===22)FX.bamboo(t,o);if(i%16===10)FX.chime(t,o)}},
 train:{bpm:126,len:32,f(i,t,o,b){D.hat(t,o,.6);if(i%4===0)D.kick(t,o,.5);if(i%4===2)D.snare(t,o,.3);if(i%2===1)nz(t,.08,.05,'bandpass',900,2,o,.01);if(i%4===0)I.bass([48,45,41,43][Math.floor(i/8)%4],t,o,.6);const mel=[79,null,81,83,null,84,83,81,79,null,76,null,79,null,null,null,81,null,83,84,null,86,84,83,81,null,79,null,77,null,null,null];if(mel[i])I.bell(mel[i],t,o,.55,1.2);if(i===0)FX.whistleTrain(t,o)}},
 toyshop:{bpm:110,len:32,f(i,t,o,b){const mel=[79,81,83,84,83,81,79,null,76,null,79,null,72,null,null,null,77,79,81,83,81,79,77,null,76,null,74,null,72,null,null,null];if(mel[i])I.box(mel[i]+12,t,o,.9);if(i%2===0)I.xylo([60,64,67,64,59,62,67,62,57,60,64,60,55,59,62,59][(i/2)%16],t,o,.6);if(i===15)FX.windup(t,o)}},
 mirror:{bpm:100,len:32,f(i,t,o,b){const ch=[[50,57,62,65],[45,52,57,61],[46,53,58,62],[45,52,57,61]][Math.floor(i/8)%4];I.harpsi(ch[i%4]+(i%8>3?12:0),t,o,.6);const mel=[74,null,73,74,76,null,77,null,76,null,74,73,74,null,null,null,77,null,76,77,79,null,81,null,79,77,76,null,73,null,null,null];if(mel[i])I.harpsi(mel[i]+12,t,o,.8)}},
 balloon:{bpm:100,len:32,f(i,t,o,b){const ch=[[60,64,67],[65,69,72],[67,71,74],[60,64,67]][Math.floor(i/8)%4];if(i%4===0)ch.forEach(n=>I.brass(n,t,o,.5,b*1.6));if(i%2===0)I.bass(ch[0]-12,t,o,.5);const mel=[72,null,76,null,79,null,77,76,74,null,77,null,79,null,null,null,81,null,79,77,76,null,74,null,72,null,74,76,72,null,null,null];if(mel[i])I.brass(mel[i]+12,t,o,.6,b*.9);if(i===0)FX.wind(t,o,8)}},
 fcny:{bpm:132,len:32,f(i,t,o,b){if(i%4===0)D.bigdrum(t,o,.8);if(i%4===2)D.bigdrum(t,o,.5);if(i%2===1)D.cymbal(t,o,.35);if(i%2===0)D.wood(t,o,.35,1400);if(i===0||i===16)D.gong(t,o,.8);const mel=[74,null,76,null,79,null,81,79,76,null,74,null,72,null,74,null,76,null,79,81,84,null,81,79,76,null,74,76,74,null,null,null];if(mel[i])I.dizi(mel[i]+12,t,o,.9,b*.9);if(i===28)FX.firecracker(t,o)}},
 fval:{bpm:80,len:32,f(i,t,o,b){const ch=[[53,60,64,69],[52,59,64,67],[50,57,62,65],[55,59,62,67]][Math.floor(i/8)%4];if(i%8===0)I.strings(ch,t,o,b*8,.9);if(i%2===0)I.piano(ch[(i/2)%4]+12,t,o,.4);const mel=[76,null,null,77,79,null,77,76,74,null,null,null,72,null,null,null,74,null,null,76,77,null,79,null,81,null,79,null,77,null,null,null];if(mel[i])I.piano(mel[i]+12,t,o,.75)}},
 fduan:{bpm:120,len:32,f(i,t,o,b){if(i%2===0)D.bigdrum(t,o,i%4===0?.9:.55);if(i%4===3)D.wood(t,o,.5,1100);if(i%8===6)D.cymbal(t,o,.3);const mel=[69,null,72,74,76,null,74,72,69,null,67,null,69,null,null,null,72,null,74,76,79,null,76,74,72,null,74,null,69,null,null,null];if(mel[i])I.dizi(mel[i]+12,t,o,.85,b*.9)}},
 fqixi:{bpm:76,len:32,f(i,t,o,b){const mel=[76,null,79,null,81,null,84,null,81,79,null,76,74,null,null,null,76,null,79,81,null,79,76,null,74,null,72,null,74,null,null,null];if(mel[i])I.koto(mel[i],t,o,.9);if(i%8===0)I.koto(52,t,o,.5),I.koto(59,t+.12,o,.45);if(i%4===2)I.harp(88,t,o,.25);if(i===10||i===26)FX.magpie(t,o)}},
 fmoon:{bpm:72,len:32,f(i,t,o,b){const mel=[[74,8,72],null,null,null,null,null,null,null,[76,4],null,null,null,[79,4,81],null,null,null,[76,6],null,null,null,null,null,[74,2],null,[72,8],null,null,null,null,null,null,null];const m=mel[i];if(m)I.erhu(m[0],t,o,.8,b*m[1]*.95,m[2]);if(i%8===0)I.koto([50,45,43,45][Math.floor(i/8)%4],t,o,.4);if(i%4===1)FX.cricket(t,o)}},
 fxmas:{bpm:96,len:32,f(i,t,o,b){D.sleigh(t,o,.7);if(i%4===0)I.bass([48,53,55,48][Math.floor(i/8)%4],t,o,.5);const ch=[[60,64,67],[65,69,72],[67,71,74],[60,64,67]][Math.floor(i/8)%4];if(i%8===0)I.strings(ch,t,o,b*8,.6);const mel=[79,null,79,77,76,null,74,null,72,null,74,76,77,null,null,null,79,null,81,79,77,null,76,null,74,null,72,74,72,null,null,null];if(mel[i])I.bell(mel[i]+12,t,o,.6,1.4)}},
};
function play(key){stop();if(!SONG[key])return;init();ac.resume();const S=SONG[key],o=bus(),b=60/S.bpm/2;let i=0,next=ac.currentTime+.08;o.gain.setValueAtTime(.0001,ac.currentTime);o.gain.exponentialRampToValueAtTime(.55,ac.currentTime+1.2);cur={key,o};
 timer=setInterval(()=>{while(next<ac.currentTime+.25){try{S.f(i%S.len,next,o,b)}catch(e){}i++;next+=b}},40)}
function stop(){if(timer)clearInterval(timer);timer=null;if(cur){const {o}=cur;try{o.gain.setTargetAtTime(0,ac.currentTime,.25);setTimeout(()=>o.disconnect(),1500)}catch(e){}cur=null}}

return {play,stop}})();
export function scene(key){try{if(window.localStorage&&localStorage.getItem('wy-sound')==='off')return;MUS.play(key)}catch(e){}}
export function sceneStop(){try{MUS.stop()}catch(e){}}
