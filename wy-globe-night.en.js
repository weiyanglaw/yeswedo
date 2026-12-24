// v545 德威陽環球之夜（12-04 定稿）：企業商務島中央大樓正面，每晚 21:00 一場、約 50 秒，不閃、顏色慢慢變
// 流程（畫面在 wy-globe-show.js）：窗戶由下往上亮 → 左台北、右當天城市 → 兩個時鐘＋當地語言晚安＋城市招牌時刻 → 合成太陽 Logo → 今晚的貴賓＋訪客揮手 → YES, WE DO! → 紀念卡
// 只當世界時鐘與晚安問候，不寫當地有據點或提供服務（律師倫理）
// 負擔：演出時才產生一張 600×900 畫布貼在大樓正面（多 1 次畫的次數、約 2～3MB），每秒更新 20 次；演完全部放掉
import * as THREE from 'three';
import { CITIES, DUR, draw } from './wy-globe-show.en.js?v=892';
let run = null;
const img = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s });
const tpNow = () => { try { const d = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Taipei' })); return d } catch (e) { return new Date() } };
function towerBox(scene) {
  const nb = scene.getObjectByName('wyBizNew'); if (!nb) return null; nb.updateMatrixWorld(true); let best = null, bh = 0; const b = new THREE.Box3();
  nb.traverse(o => { if (!o.isMesh || !o.visible) return; b.setFromObject(o); const w = b.max.x - b.min.x, h = b.max.y - b.min.y; if (w > 4 && w < 14 && h > bh && Math.abs((b.min.x + b.max.x) / 2 - 42) < 5) { bh = h; best = b.clone() } });
  return best;
}
// o: { scene, sec:()=>演出秒數（不在時段回 -1）, inside:()=>是否在室內, isle:()=>所在島 }
export function start(o) {
  if (run) return; const bx = towerBox(o.scene); if (!bx) return;
  const city = CITIES[tpNow().getDay()]; const W = 600, H = 900; const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, fog: false });
  const w = (bx.max.x - bx.min.x) * .86, h = Math.min((bx.max.y - bx.min.y) * .78, w * 1.6);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); mesh.position.set((bx.min.x + bx.max.x) / 2, bx.max.y - h / 2 - (bx.max.y - bx.min.y) * .08, bx.max.z + .06); mesh.renderOrder = 3; mesh.name = 'wyGlobeNight'; o.scene.add(mesh);
  let logo = null, guest = null, audio = null, cam = false, start0 = null, watched = false, photo = null, last = -1, alive = true;
  img('office-logo-512.png').then(i => logo = i).catch(() => { });
  const nm = (() => { try { const d = window.wyIdCard && window.wyIdCard.cardData && window.wyIdCard.cardData(); return (d && d.name) || '' } catch (e) { return '' } })();
  if (nm) import('./wy-memo.en.js?v=944e').then(m => m.guestShot()).then(c => { guest = { name: nm, img: c } }).catch(() => { guest = { name: nm } });
  const here = () => { try { const G = window.__wyGame, a = G && G.actor(); if (!a || o.inside()) return false; const [x, z] = (G.xy && G.xy[4]) || [42, -82]; return Math.hypot(a.position.x - x, a.position.z - z) < 34 && !(window.wyIsPlaying && window.wyIsPlaying()) } catch (e) { return false } };
  const sound = () => { try { return localStorage.getItem('wy-sound') !== 'off' } catch (e) { return true } };
  const stop = () => { if (!alive) return; alive = false; try { audio && audio.pause() } catch (e) { } audio = null; if (cam) { try { window.wyCamBack && window.wyCamBack() } catch (e) { } cam = false }
    window.__wyAfterRender = null; o.scene.remove(mesh); mesh.geometry.dispose(); mat.dispose(); tex.dispose(); run = null;
    if (watched) setTimeout(() => card(city, nm, photo, cv), 600) };
  const tick = () => { if (!alive) return; const s = o.sec(); if (s < 0 || s >= DUR) { stop(); return } requestAnimationFrame(tick);
    mesh.visible = !o.inside();
    if (s - last >= .05 || s < last) { last = s; try { draw(g, W, H, s, city, logo, Date.now(), guest); tex.needsUpdate = true } catch (e) { } }
    const h0 = here(); if (h0 && s > 2 && s < DUR - 6) watched = watched || s > 37;
    // 音樂：在企業島外面才放，對準演出秒數
    if (h0 && sound()) { if (!audio) { audio = new Audio('wy-globe-music.mp3?v=545'); audio.volume = .8; try { audio.currentTime = s } catch (e) { } audio.play().catch(() => { }) } } else if (audio) { try { audio.pause() } catch (e) { } audio = null }
    // 鏡頭自動推近大樓；訪客自己走動就還給訪客
    if (h0 && !cam && s < DUR - 8) { const a = window.__wyGame && window.__wyGame.actor(); start0 = a ? a.position.clone() : null; cam = true; try { window.wyCamTo([mesh.position.x, mesh.position.y - 1, mesh.position.z + 26], [mesh.position.x, mesh.position.y + 1, mesh.position.z], 2200) } catch (e) { } }
    if (cam) { const a = window.__wyGame && window.__wyGame.actor(); if (!h0 || s >= DUR - 4 || (a && start0 && a.position.distanceTo(start0) > 1.4)) { try { window.wyCamBack && window.wyCamBack() } catch (e) { } cam = false; start0 = null } }
    // 紀念照：貴賓出場那一刻拍一張畫面
    if (!photo && h0 && s > 40.2 && s < 42) window.__wyAfterRender = r => { window.__wyAfterRender = null; try { photo = r.domElement.toDataURL('image/jpeg', .85) } catch (e) { } };
  };
  run = { stop }; requestAnimationFrame(tick);
}
/* 紀念卡：Logo、德威陽環球之夜、日期、今晚城市、照片、今晚的貴賓、我的收藏小島在德威陽、#標籤、網址 */
async function card(city, nm, photo, cv) {
  const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const bg = g.createRadialGradient(W / 2, 400, 40, W / 2, 600, 1100); bg.addColorStop(0, '#3A3A8A'); bg.addColorStop(.55, '#1B2350'); bg.addColorStop(1, '#0E1230'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.fillStyle = '#FFF4C8'; for (let i = 0; i < 60; i++) { g.globalAlpha = .4 + (i % 3) * .2; g.beginPath(); g.arc((i * 97) % 1040 + 20, (i * 53) % 380 + 30, 3, 0, 7); g.fill() } g.globalAlpha = 1;
  g.lineWidth = 6; g.strokeStyle = '#E8C46A'; g.beginPath(); g.roundRect(26, 26, W - 52, H - 52, 34); g.stroke();
  try { const lg = await img('office-logo-512.png'); g.fillStyle = '#FFF8E8'; g.beginPath(); g.arc(W / 2, 125, 55, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = '#E8C46A'; g.stroke(); g.drawImage(lg, W / 2 - 46, 79, 92, 92) } catch (e) { }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#FFE7B0'; g.font = '900 60px WYRound'; g.fillText('Wei & Yang Global Night', W / 2, 238);
  const d = tpNow(); g.fillStyle = '#F4D27C'; g.font = '800 30px WYRound'; g.fillText(`${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}　Tonight: ${city.en}`, W / 2, 300);
  const px = 140, py = 360, pw = 800, ph = 600; g.fillStyle = '#FFF6E0'; g.beginPath(); g.roundRect(px - 10, py - 10, pw + 20, ph + 20, 30); g.fill(); g.save(); g.beginPath(); g.roundRect(px, py, pw, ph, 22); g.clip();
  try { if (photo) { const p = await img(photo); const s = Math.max(pw / p.width, ph / p.height); g.drawImage(p, px + (pw - p.width * s) / 2, py + (ph - p.height * s) * .46, p.width * s, p.height * s) } else { g.fillStyle = '#1B2350'; g.fillRect(px, py, pw, ph); const s = Math.min(pw / cv.width, ph / cv.height); g.drawImage(cv, px + (pw - cv.width * s) / 2, py, cv.width * s, cv.height * s) } } catch (e) { } g.restore();
  if (nm) { g.fillStyle = '#FFE7B0'; g.font = '900 34px WYRound'; g.fillText('Tonight’s guest　' + nm, W / 2, 1020, W - 80) }
  g.fillStyle = '#F4D27C'; g.font = '900 32px WYRound'; g.fillText('My collection island at Wei & Yang', W / 2, 1090); g.fillStyle = '#C9B27A'; g.font = '800 24px WYRound'; g.fillText('#MyWeiYangIsland', W / 2, 1136);
  const pl = g.createLinearGradient(0, H - 154, 0, H - 74); pl.addColorStop(0, '#FFE59A'); pl.addColorStop(.6, '#E8B84A'); pl.addColorStop(1, '#C99A3A'); g.fillStyle = pl; g.beginPath(); g.roundRect(80, H - 154, W - 160, 80, 40); g.fill(); g.fillStyle = '#4A2E08'; g.font = '900 25px WYRound'; g.fillText('Wei & Yang　yeswedo.weiandyang.com　YES, WE DO!', W / 2, H - 113);
  const url = c.toDataURL('image/jpeg', .9);
  const d2 = document.createElement('div'); d2.id = 'wyNightCard'; d2.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(10,16,40,.62);display:flex;align-items:center;justify-content:center;padding:12px;font-family:WYRound,"Noto Sans TC",sans-serif';
  d2.innerHTML = `<div style="position:relative;width:min(360px,92vw);background:#FFF8EC;border-radius:22px;padding:14px 14px 12px;display:flex;flex-direction:column;align-items:center;gap:8px;border:3px solid #E6C27A"><b style="font-size:19px;color:#1A2B4C">Tonight’s keepsake card</b><img src="${url}" alt="" style="max-width:100%;max-height:56vh;border-radius:10px;border:3px solid #E6C27A"><div style="display:flex;gap:10px"><button type="button" data-a="share" style="padding:9px 22px;border-radius:999px;border:2px solid #A8782C;background:linear-gradient(#FFE59A,#F4C552);font:900 15px WYRound;color:#4A2E08">Share</button><button type="button" data-a="close" style="padding:9px 22px;border-radius:999px;border:2px solid #E6C27A;background:#F3E6C8;font:900 15px WYRound;color:#8A5F1E">Keep it</button></div></div>`;
  d2.addEventListener('click', e => { const a = e.target.closest('[data-a]'); if (!a && e.target !== d2) return; if (a && a.dataset.a === 'share') { import('./wy-share.en.js?v=944e').then(S => S.shareCanvas(c, 'Wei & Yang Global Night', 'Wei & Yang Global Night')); return } d2.remove() });
  document.body.appendChild(d2);
}
