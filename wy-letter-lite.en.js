/* v524 陳老闆 11-24 定稿「信紙動森花邊v2」：茶水間遊戲機、辦公室叛亂中（獨立頁）套同一款信紙（城堡寶藍） */
(function () {
  const M = '#5277CC', D = '#1A2C66', L = '#B4C6EC', L2 = '#D9E3F6', H = '#97B0E3';
  const SUN = '<svg viewBox="0 0 24 24" width="22" height="22" style="flex:none"><g fill="#F6B92B"><circle cx="12" cy="12" r="5.6" fill="#FFD24D" stroke="#F0A81E" stroke-width="1"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M12 1.2 L13.6 4.6 L10.4 4.6Z" transform="rotate(${a} 12 12)"/>`).join('') + '</g></svg>';
  const sc = t => t ? `linear-gradient(${L},${L}) 0 0/100% 7px no-repeat,repeating-linear-gradient(90deg,#fff 0 7px,transparent 7px 12px) 0 3px/100% 2px no-repeat,radial-gradient(circle at 10px 0,${L} 9.5px,transparent 10px) 0 6px/20px 12px repeat-x,radial-gradient(circle at 10px 0,${L2} 9.5px,transparent 10px) 0 9px/20px 12px repeat-x`
    : `linear-gradient(${L},${L}) 0 100%/100% 7px no-repeat,repeating-linear-gradient(90deg,#fff 0 7px,transparent 7px 12px) 0 calc(100% - 3px)/100% 2px no-repeat,radial-gradient(circle at 10px 12px,${L} 9.5px,transparent 10px) 0 calc(100% - 6px)/20px 12px repeat-x,radial-gradient(circle at 10px 12px,${L2} 9.5px,transparent 10px) 0 calc(100% - 9px)/20px 12px repeat-x`;
  const css = `@keyframes wylPop{0%{transform:scale(.86);opacity:0}60%{transform:scale(1.03);opacity:1}100%{transform:none}}
@keyframes wylSt{0%{transform:scale(1.9) rotate(-12deg);opacity:0}70%{transform:scale(.94) rotate(6deg);opacity:1}100%{transform:rotate(5deg)}}
.card{border-radius:36px!important;box-shadow:0 7px 0 #C99A45,0 14px 22px #0007!important;animation:wylPop .38s cubic-bezier(.3,1.4,.5,1)}
.card>.in{border-radius:28px!important;background:${sc(1)},${sc(0)},#FFFBF2!important;padding-top:26px!important;padding-bottom:24px!important}
.wyl-head{display:flex;align-items:center;gap:8px;padding-right:50px}.wyl-head img{width:58px;height:58px;object-fit:contain;margin:-6px -2px -6px -6px;filter:brightness(.72) saturate(1.2)}
.wyl-firm{font:900 17px/1.15 WYRound,'PingFang TC','Noto Sans TC',system-ui;color:#8A6424;letter-spacing:.5px;white-space:nowrap}.wyl-firm small{display:block;font:800 7.6px/1.3 WYRound,system-ui,sans-serif;color:#B08A4A;letter-spacing:.4px;margin-top:2px}
.card .rule{margin:8px 84px 6px 0!important}
.wyl-tw{display:flex;align-items:center;gap:6px;margin:4px 80px 8px 0}.wyl-tw b{font:900 20px/1.3 WYRound,'PingFang TC','Noto Sans TC',system-ui;color:${D};text-shadow:2px 0 0 #fff,-2px 0 0 #fff,0 2px 0 #fff,0 -2px 0 #fff,2px 2px 0 #fff,-2px 2px 0 #fff,2px -2px 0 #fff,-2px -2px 0 #fff,0 4px 0 ${L2}}
.wyl-stamp{position:absolute;right:16px;top:60px;width:56px;height:64px;z-index:3;pointer-events:none;filter:drop-shadow(0 2px 0 rgba(138,100,36,.45)) drop-shadow(0 3px 4px rgba(0,0,0,.25));animation:wylSt .45s .25s both cubic-bezier(.3,1.3,.5,1);transform:rotate(5deg)}
.wyl-si{--r:4px;width:100%;height:100%;background:${M};box-shadow:inset 0 0 0 5px ${M},inset 0 0 0 6.5px #FFF3D6;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#FFF3D6;font:900 13px/1.1 WYRound,'PingFang TC','Noto Sans TC',system-ui;-webkit-mask:radial-gradient(var(--r),#0000 97%,#000) round calc(-1.5*var(--r)) calc(-1.5*var(--r))/calc(3*var(--r)) calc(3*var(--r)),linear-gradient(#000 0 0) no-repeat 50%/calc(100% - 3*var(--r)) calc(100% - 3*var(--r));mask:radial-gradient(var(--r),#0000 97%,#000) round calc(-1.5*var(--r)) calc(-1.5*var(--r))/calc(3*var(--r)) calc(3*var(--r)),linear-gradient(#000 0 0) no-repeat 50%/calc(100% - 3*var(--r)) calc(100% - 3*var(--r))}
.wyl-si img{width:32px;height:32px;object-fit:contain;filter:brightness(1.7) saturate(.5)}
.card .foot{display:flex!important;align-items:center;justify-content:center;gap:6px;white-space:nowrap;margin:12px 3px 6px!important;padding:5px 6px!important;border-radius:999px!important;background:linear-gradient(#FFF3D2,#F6E2B0)!important;border:2.5px solid #fff;box-shadow:0 0 0 2.5px #E6C27A,0 4px 0 2.5px #D2A955;font:800 12.5px WYRound,'PingFang TC','Noto Sans TC',system-ui!important;color:#8A6424}
.card .foot svg{width:18px;height:18px}.card .foot{font:800 11px WYRound,system-ui,sans-serif!important;letter-spacing:0!important;gap:5px!important;max-width:100%;box-sizing:border-box}/* 12-23 英文事務所名比中文長，金條原本超出信紙（391px > 380px），字級改成跟其他英文視窗一樣 11px */.card .foot a{background:radial-gradient(circle at 50% 30%,#8BE08E,#33B54A 60%,#1E9437);color:#fff;text-decoration:none;border-radius:999px;padding:2px 9px;border:2px solid #fff;box-shadow:0 0 0 2px #E6C27A;font:900 12px WYRound,system-ui,sans-serif}
.card .big,.card .ov button{background:radial-gradient(circle at 50% 28%,${H},${M} 55%,${D})!important;color:#fff!important;border:3px solid #fff!important;border-radius:999px!important;box-shadow:0 0 0 3px #E6C27A,0 5px 0 3px #C99A45!important;font-weight:900!important;transition:transform .08s}
.card .big:active,.card .ov button:active{transform:translateY(4px);box-shadow:0 0 0 3px #E6C27A,0 1px 0 3px #C99A45!important}
.xcl,.xclose{width:40px!important;height:40px!important;border-radius:50%!important;background:#fff!important;border:3.5px solid #F0C96A!important;box-shadow:0 4px 0 #E0A94A,0 6px 8px rgba(42,26,5,.25)!important;color:#8A6424!important;font:900 22px/33px WYRound,'PingFang TC','Noto Sans TC',system-ui!important;padding:0!important;text-align:center;justify-content:center;align-items:center}/* 12-20 陳老闆：全站叉叉同一款（白底金圈），位置一律右上角 */
.card>.in>.stamp{display:none!important}
.wyl-x{position:absolute;right:14px;top:22px;width:40px;height:40px;border-radius:50%;background:#fff;border:3.5px solid #F0C96A;box-shadow:0 4px 0 #E0A94A;color:#8A6424;font:900 22px/33px WYRound,system-ui;text-align:center;z-index:9;padding:0}`;
  function go() {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const inn = document.querySelector('.card>.in'); if (!inn) return;
    const hd = inn.querySelector('.hd'); const title = hd ? (hd.querySelector('b') || {}).textContent || '' : '';
    if (hd) { const h = document.createElement('div'); h.className = 'wyl-head'; h.innerHTML = '<img src="office-logo-256.png" alt=""><div class="wyl-firm">Wei &amp; Yang<small>INTERNATIONAL LAW FIRM</small></div>'; hd.replaceWith(h);
      const rule = inn.querySelector('.rule'); const tw = document.createElement('div'); tw.className = 'wyl-tw'; tw.innerHTML = SUN + '<b></b>'; tw.querySelector('b').textContent = title; (rule || h).after(tw); }
    const sp = document.createElement('div'); sp.className = 'wyl-stamp'; sp.innerHTML = '<div class="wyl-si"><img src="office-logo-256.png" alt=""><span>FIRM</span></div>'; inn.appendChild(sp);
    const ft = inn.querySelector('.foot'); if (ft) ft.innerHTML = SUN + '<span>Wei & Yang International Law Firm</span><a href="https://line.me/R/ti/p/@wylaw" target="_blank" rel="noopener">LINE @wylaw</a>' + SUN;

  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
