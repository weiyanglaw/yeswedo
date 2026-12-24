// v530 跨年煙火（陳老闆 11-28 定稿）：台北場＝台北 12/31 午夜；紐約場＝紐約午夜（台北 1/1 13:00）
// 錯過就錯過，不做重播；正在網站上的人到點自動全螢幕播放，晚進來的人從當下秒數接著看，放完自動關
(function(){
 const SH=[{k:'tp',src:'wy-fw-taipei.mp4',zero:11,len:60,at:y=>Date.UTC(y,11,31,16,0,0)},{k:'ny',src:'wy-fw-ny.mp4',zero:14,len:62,at:y=>Date.UTC(y+1,0,1,5,0,0)}];
 const soundOn=()=>{try{return localStorage.getItem('wy-sound')!=='off'&&localStorage.getItem('wy-sound')!=='0'}catch(e){return true}};
 let on=false;
 function play(s,off){if(on)return;on=true;
  const ov=document.createElement('div');ov.id='wyFw';ov.style.cssText='position:fixed;inset:0;z-index:99990;background:#000;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .6s';
  const v=document.createElement('video');v.src=s.src+'?v=530';v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.style.cssText='width:100%;height:100%;object-fit:contain';
  const x=document.createElement('button');x.type='button';x.setAttribute('aria-label','關閉');x.textContent='×';x.style.cssText='position:absolute;top:calc(12px + env(safe-area-inset-top,0px));right:12px;width:40px;height:40px;border-radius:50%;border:2px solid #E6C27A;background:rgba(26,39,80,.75);color:#FFE7B0;font-size:24px;line-height:1';
  ov.append(v,x);document.body.appendChild(ov);requestAnimationFrame(()=>ov.style.opacity='1');
  const close=()=>{ov.style.opacity='0';setTimeout(()=>{try{v.pause();v.removeAttribute('src');v.load()}catch(e){}ov.remove();on=false},600)};
  x.onclick=close;v.onended=close;
  v.addEventListener('loadedmetadata',()=>{if(off>0.5)try{v.currentTime=Math.min(off,v.duration-1)}catch(e){}},{once:true});
  v.muted=!soundOn();v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})});
 }
 function tick(){if(on)return;const now=Date.now(),y=new Date(now+8*3600e3).getUTCFullYear();
  for(const yy of [y-1,y])for(const s of SH){const st=s.at(yy)-s.zero*1000,el=(now-st)/1000;if(el>=0&&el<s.len-3){play(s,el);return}}}
 try{const q=new URLSearchParams(location.search).get('fwtest');if(q){const s=SH.find(z=>z.k===q);if(s)setTimeout(()=>play(s,0),4000)}}catch(e){}
 setInterval(tick,1000);
})();
