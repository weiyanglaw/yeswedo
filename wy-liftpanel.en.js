// v524 電梯按鈕面板（定稿「電梯面板A1修正」，陳老闆 11-24）：信紙外框的例外，不加郵票
const B = '#5277CC';
const ICON = {
  sofa: '<svg viewBox="0 0 24 24"><path d="M4 11c0-2 1-3 3-3h10c2 0 3 1 3 3v1H4z" fill="#5277CC"/><rect x="2.5" y="11" width="19" height="6" rx="2.5" fill="#5277CC"/><rect x="4" y="17" width="2" height="2.5" rx="1" fill="#1A2C66"/><rect x="18" y="17" width="2" height="2.5" rx="1" fill="#1A2C66"/></svg>',
  case: '<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="12" rx="2.5" fill="#5277CC"/><path d="M9 8V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2" stroke="#1A2C66" stroke-width="2" fill="none"/><rect x="10.5" y="12" width="3" height="2.5" rx=".6" fill="#FFD24D"/></svg>',
  crown: '<svg viewBox="0 0 24 24"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="#F0B43A" stroke="#B9822A" stroke-width="1"/><circle cx="12" cy="15" r="1.6" fill="#E25D7A"/></svg>',
};
const SUN = '<svg viewBox="0 0 24 24" width="26" height="26"><g fill="#F6B92B"><circle cx="12" cy="12" r="5.6" fill="#FFD24D" stroke="#F0A81E" stroke-width="1"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M12 1.2 L13.6 4.6 L10.4 4.6Z" transform="rotate(${a} 12 12)"/>`).join('') + '</g></svg>';
const STAR = '<svg viewBox="0 0 20 20" width="14" height="14"><path d="M10 1l2.4 6.2L19 8l-5 4.3 1.6 6.7L10 15.4 4.4 19 6 12.3 1 8l6.6-.8z" fill="#F3CD6A"/></svg>';
const CSS = `#wyLiftPanel{position:fixed;inset:0;z-index:9500;display:flex;align-items:center;justify-content:center;background:rgba(15,25,55,.42)}
#wyLiftPanel .lp{position:relative;width:min(92vw,380px);padding:40px 16px 20px;border-radius:34px;background:radial-gradient(circle,#F1E2C0 1.4px,transparent 1.8px) 0 0/16px 16px,#FFF8EA;border:6px solid #EBCB82;box-shadow:inset 0 0 0 2px #fff,0 7px 0 #C99A45,0 14px 26px rgba(0,0,0,.35);animation:lpPop .38s cubic-bezier(.3,1.4,.5,1);font-family:WYRound,'PingFang TC','Noto Sans TC',system-ui}
@keyframes lpPop{0%{transform:scale(.8);opacity:0}60%{transform:scale(1.04);opacity:1}100%{transform:none}}
#wyLiftPanel .rib{position:absolute;left:50%;top:-22px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;white-space:nowrap;padding:8px 22px;border-radius:999px;background:linear-gradient(#6C8FDB,#5277CC 55%,#3E5FAE);border:3px solid #fff;box-shadow:0 0 0 3px #E6C27A,0 5px 0 3px #C99A45;color:#FFF8EA;font:900 19px/1 WYRound,'PingFang TC','Noto Sans TC',system-ui;letter-spacing:2px;text-shadow:0 2px 0 #1A2C66}
#wyLiftPanel .st{position:absolute}#wyLiftPanel .st.a{left:14px;top:14px}#wyLiftPanel .st.b{right:58px;top:12px}#wyLiftPanel .st.c{left:16px;bottom:12px}#wyLiftPanel .st.d{right:16px;bottom:14px}
#wyLiftPanel .x{position:absolute;right:12px;top:12px;width:38px;height:38px;border-radius:50%;background:#fff;border:3.5px solid #F0C96A;box-shadow:0 4px 0 #E0A94A;color:#8A6424;font:900 21px/31px WYRound,system-ui;text-align:center;padding:0;cursor:pointer}
#wyLiftPanel .row{display:flex;justify-content:space-around;gap:6px;margin-top:10px}
#wyLiftPanel .fl{flex:1;display:flex;flex-direction:column;align-items:center;gap:8px;background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
#wyLiftPanel .bt{position:relative;width:82px;height:82px;border-radius:50%;background:radial-gradient(circle at 50% 28%,#A7BEEB,#5277CC 55%,#2E4A96);border:4px solid #fff;box-shadow:0 0 0 3.5px #E6C27A,0 7px 0 3.5px #C99A45;color:#fff;font:900 28px/74px WYRound,system-ui;text-shadow:0 2px 0 #1A2C66;transition:transform .1s,box-shadow .1s}
#wyLiftPanel .bt:before{content:"";position:absolute;left:18px;top:8px;width:30px;height:12px;border-radius:50%;background:rgba(255,255,255,.55);transform:rotate(-18deg)}
#wyLiftPanel .bt i{position:absolute;right:-6px;bottom:-4px;width:30px;height:30px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px #E6C27A,0 2px 0 2px #C99A45;display:flex;align-items:center;justify-content:center}#wyLiftPanel .bt i svg{width:20px;height:20px}
#wyLiftPanel .fl.here .bt{background:radial-gradient(circle at 50% 28%,#FFF1B8,#F2C34E 55%,#C98F1F);transform:translateY(-6px);box-shadow:0 0 0 3.5px #E6C27A,0 0 0 9px #FFB3C6,0 0 18px 10px rgba(255,214,92,.75),0 7px 0 3.5px #C99A45;text-shadow:0 2px 0 #8A5A10}
#wyLiftPanel .fl.press .bt{transform:translateY(5px);box-shadow:0 0 0 3.5px #E6C27A,0 2px 0 3.5px #C99A45,0 0 22px 10px rgba(255,236,150,.9)}
#wyLiftPanel .nm{font:900 15px/1.2 WYRound,'PingFang TC','Noto Sans TC',system-ui;color:#1A2C66;text-align:center}#wyLiftPanel .nm small{display:block;font:700 11px/1.35 WYRound,'PingFang TC','Noto Sans TC',system-ui;color:#8A6424;margin-top:3px}
#wyLiftPanel .tag{margin-top:-2px;padding:2px 10px;border-radius:999px;background:#FF8FAB;color:#fff;font:900 11px/1.5 WYRound,system-ui;border:2px solid #fff;box-shadow:0 2px 0 #E06A88;visibility:hidden}#wyLiftPanel .fl.here .tag{visibility:visible}`;
let el = null;
export function openLiftPanel(cur, go) {
  if (!document.getElementById('wyLiftCss')) { const s = document.createElement('style'); s.id = 'wyLiftCss'; s.textContent = CSS; document.head.appendChild(s); }
  if (el) el.remove();
  const F = [[1, 'Lobby', 'Coffee・Lounge', 'sofa'], [2, 'Office', 'Staff Office・Tea Room', 'case'], [3, 'Boss’s Office', 'Is the boss in?', 'crown']];
  el = document.createElement('div'); el.id = 'wyLiftPanel';
  el.innerHTML = `<div class="lp"><div class="rib">${SUN}Wei & Yang Lift${SUN}</div><span class="st a">${STAR}</span><span class="st b">${STAR}</span><span class="st c">${STAR}</span><span class="st d">${STAR}</span><button class="x" type="button" aria-label="Close">×</button><div class="row">${F.map(([n, a, b, ic]) => `<button class="fl${n === cur ? ' here' : ''}" type="button" data-f="${n}"><span class="bt">${n}F<i>${ICON[ic]}</i></span><span class="nm">${a}<small>${b}</small></span><span class="tag">You are here</span></button>`).join('')}</div></div>`;
  document.body.appendChild(el);
  const sfx = k => { try { window.wySfx && window.wySfx(k) } catch (e) { } };
  sfx('pop');
  const close = () => { if (el) { el.remove(); el = null } };
  el.addEventListener('click', e => {
    if (e.target === el || e.target.closest('.x')) { sfx('tap'); close(); return }
    const b = e.target.closest('.fl'); if (!b) return; const n = +b.dataset.f;
    if (n === cur) { sfx('tap'); return }
    b.classList.add('press'); sfx('ding');
    setTimeout(() => { b.classList.remove('press'); setTimeout(() => { close(); go(n) }, 120) }, 200);
  });
}
