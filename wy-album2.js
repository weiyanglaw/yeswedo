// v545 存證寫真館（相簿，12-04 定稿）
// 上方【照片】【相框】；開箱紀念照、相框照（以及島上相機拍的照片）都收進「照片」，照日期排（新的在前）
// 奶油底、一排三張方形縮圖、不寫標題日期；點開大圖有【分享】【返回相簿】，小字【刪除】要再確認
// 只存方形照片（每張約 30KB），留最近 30 張（約 1MB）；按分享時才合成完整紀念卡
// 相簿滿了：直接打開相簿，上方深藍提示條＋新照片小圖，最舊那張先圈好標「最舊」，點別張改圈；下方【換掉這張】【新的不存】
const KEY = 'wyAlbum2', OLD = 'wy507Album', MAX = 30;
const ISLN = { castle: '德威陽城堡', lit: '訴訟法律島', med: '醫療法律島', fam: '家庭生活島', biz: '企業商務島', know: '法律知識島' };
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch (e) { return [] } };
const store = L => { try { localStorage.setItem(KEY, JSON.stringify(L)); return true } catch (e) { return false } };
const oldCam = () => { try { const A = JSON.parse(localStorage.getItem(OLD) || '{}'); return Object.keys(ISLN).filter(k => A[k]).map(k => ({ id: 'cam-' + k, t: 0, kind: 'cam', isl: k, title: '島上相機・' + ISLN[k], img: A[k], old: 1 })) } catch (e) { return [] } };
const all = () => load().concat(oldCam());
const img = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s });
/* 任何圖（網址或畫布）→ 360×360 方形 JPEG（約 25～35KB） */
export async function toSquare(src, focusY = .45) {
  const im = typeof src === 'string' ? await img(src) : src; const w = im.width, h = im.height, s = Math.min(w, h);
  const c = document.createElement('canvas'); c.width = c.height = 360; const g = c.getContext('2d');
  const sx = (w - s) / 2, sy = Math.max(0, Math.min(h - s, h * focusY - s / 2)); g.drawImage(im, sx, sy, s, s, 0, 0, 360, 360);
  return c.toDataURL('image/jpeg', .76);
}
let el = null, mode = 'photo', pend = null, sel = -1, big = null, conf = false, onDone = null;
const css = `#wyAB2{position:fixed;inset:0;z-index:100001;display:none;flex-direction:column;background:#FFF9EC;font-family:WYRound,"Noto Sans TC",sans-serif;color:#1A2B4C}
#wyAB2 .hd{display:flex;align-items:center;gap:10px;padding:max(12px,env(safe-area-inset-top)) 14px 4px}
#wyAB2 .hd img{width:38px;height:38px;border-radius:50%;background:#fff;border:2px solid #E8C46A}
#wyAB2 .hd b{flex:1;font-size:21px;font-weight:900;letter-spacing:2px}
#wyAB2 .x{width:38px;height:38px;border-radius:50%;border:2px solid #E8C46A;background:#FFF3D6;color:#8A5F1E;font-size:22px;line-height:1}
#wyAB2 .tabs{display:flex;justify-content:center;gap:40px;margin:6px 0 10px}
#wyAB2 .tab{font-weight:900;font-size:17px;color:#B49A6A;padding:2px 4px 6px;border:0;background:none;font-family:inherit}
#wyAB2 .tab.on{color:#1A2B4C;border-bottom:4px solid #E6B24A}
#wyAB2 .bd{flex:1;overflow:auto;padding:0 10px 110px}
#wyAB2 .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
#wyAB2 .cell{position:relative;border:0;padding:0;background:none}
#wyAB2 .cell img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:8px;display:block}
#wyAB2 .cell.sel img{outline:4px solid #C8342B;outline-offset:-4px}
#wyAB2 .cell.sel.old:after{content:'最舊';position:absolute;left:6px;top:6px;background:#C8342B;color:#fff;font-size:11px;font-weight:900;padding:1px 7px;border-radius:8px}
#wyAB2 .fgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:0 4px}
#wyAB2 .f{aspect-ratio:4/5;border-radius:10px;background:linear-gradient(135deg,#22346B,#3F63B5);border:3px solid #E8C46A;display:flex;align-items:flex-end;justify-content:center;color:#FFE7B0;font-weight:900;font-size:13px;padding:0 4px 8px;box-sizing:border-box;font-family:inherit;text-align:center}
#wyAB2 .f.no{background:#E9E1CF;border-color:#E9E1CF;color:#B8A989}
#wyAB2 .tip{text-align:center;color:#8A6A40;font-size:13px;margin-top:12px}
#wyAB2 .bar{margin:0 0 10px;background:#1A2B4C;border:2px solid #E8C46A;border-radius:14px;display:flex;align-items:center;gap:10px;padding:8px 10px;color:#FFE7B0;font-weight:900;font-size:15px;line-height:1.4}
#wyAB2 .bar img{width:52px;height:52px;border-radius:8px;border:2px solid #E8C46A;object-fit:cover}
#wyAB2 .bar span{font-size:12px;color:#C9B27A;font-weight:800}
#wyAB2 .btns{position:fixed;left:0;right:0;bottom:max(18px,env(safe-area-inset-bottom));display:flex;gap:12px;justify-content:center}
#wyAB2 .b1{padding:10px 30px;border-radius:26px;background:linear-gradient(#FFE59A,#F4C552);border:3px solid #FFF3CF;box-shadow:0 4px 0 #A8782C;font-weight:900;color:#4A2E08;font-size:16px;font-family:inherit}
#wyAB2 .b2{padding:10px 22px;border-radius:26px;background:#F3E6C8;border:3px solid #E6C27A;font-weight:900;color:#8A5F1E;font-size:16px;font-family:inherit}
#wyAB2 .bigimg{width:100%;max-width:420px;display:block;margin:0 auto;border-radius:14px;border:4px solid #E8C46A;box-shadow:0 4px 0 #C99A45}
#wyAB2 .cap{text-align:center;margin-top:10px;font-weight:900;font-size:17px}
#wyAB2 .del{display:block;margin:16px auto 0;border:0;background:none;color:#A08A66;font-size:13px;text-decoration:underline;font-family:inherit}
#wyAB2 .del.c{color:#C8342B;font-weight:900}`;
function ensure() { if (el) return; const st = document.createElement('style'); st.textContent = css; document.head.append(st); el = document.createElement('div'); el.id = 'wyAB2'; document.body.append(el);
  el.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; act(b.dataset.a, b) }) }
function close() { if (el) el.style.display = 'none'; big = null; conf = false; const f = onDone; onDone = null; pend = null; if (f) try { f() } catch (e) { } }
function frames() { try { const d = (window.wyDomeData ? window.wyDomeData() : []).find(c => c.k === 'frame'); return d ? d.items.map(x => ({ n: x[0], own: !!x[2], id: x[4] })) : [] } catch (e) { return [] } }
function render() {
  const L = all(); let body = '';
  if (big) { const p = L.find(x => x.id === big); if (!p) { big = null; return render() }
    body = `<img class="bigimg" src="${p.img}" alt=""><div class="cap">${p.title || ''}</div><div class="btns"><button type="button" class="b1" data-a="share">分享</button><button type="button" class="b2" data-a="back">返回相簿</button></div>${p.old ? '' : `<button type="button" class="del ${conf ? 'c' : ''}" data-a="del">${conf ? '確定刪除這張？再按一次' : '刪除'}</button>`}` }
  else if (mode === 'frame') { const F = frames(); body = `<div class="fgrid">${F.map(f => `<button type="button" class="f ${f.own ? '' : 'no'}" data-a="fr" data-id="${f.id}">${f.n}</button>`).join('')}</div><div class="tip">${F.some(f => f.own) ? '點相框，把角色放進去拍一張' : '扭蛋開到相框，就能把角色放進去拍照'}</div>` }
  else { const own = load(); if (pend && sel < 0) sel = own.length - 1;
    body = (pend ? `<div class="bar"><img src="${pend.img}" alt=""><div>相簿滿了（${MAX}張）<br><span>點一張舊的換成新的，最舊的已先圈好</span></div></div>` : '') +
      (L.length ? `<div class="grid">${(pend ? own : L).map((p, i) => `<button type="button" class="cell ${pend && i === sel ? 'sel' + (i === own.length - 1 ? ' old' : '') : ''}" data-a="${pend ? 'pick' : 'open'}" data-i="${i}" data-id="${p.id}"><img src="${p.img}" alt=""></button>`).join('')}</div>` : '<div class="tip">開蛋的紀念照、相框照都會收在這裡</div>') +
      (pend ? '<div class="btns"><button type="button" class="b1" data-a="swap">換掉這張</button><button type="button" class="b2" data-a="skip">新的不存</button></div>' : `<div class="btns"><button type="button" class="b2" data-a="close">關閉</button></div>`) }
  el.innerHTML = `<div class="hd"><img src="office-logo-256.png" alt=""><b>存證寫真館</b><button type="button" class="x" data-a="close" aria-label="關閉">×</button></div>${big || pend ? '' : `<div class="tabs"><button type="button" class="tab ${mode === 'photo' ? 'on' : ''}" data-a="tp">照片</button><button type="button" class="tab ${mode === 'frame' ? 'on' : ''}" data-a="tf">相框</button></div>`}<div class="bd">${body}</div>`;
  el.style.display = 'flex' }
function act(a, b) {
  if (a === 'close' || a === 'skip') return close();
  if (a === 'tp') { mode = 'photo'; return render() } if (a === 'tf') { mode = 'frame'; return render() }
  if (a === 'open') { big = b.dataset.id; conf = false; return render() } if (a === 'back') { big = null; conf = false; return render() }
  if (a === 'pick') { sel = +b.dataset.i; return render() }
  if (a === 'swap') { const L = load(); if (pend && sel >= 0 && sel < L.length) { L.splice(sel, 1); L.unshift(pend); store(L) } pend = null; return close() }
  if (a === 'del') { if (!conf) { conf = true; return render() } const L = load().filter(x => x.id !== big); store(L); big = null; conf = false; return render() }
  if (a === 'fr') { const F = frames().find(f => f.id === b.dataset.id); if (!F || !F.own) return; close(); try { window.wyFrameMe && window.wyFrameMe(F.id) } catch (e) { } return }
  if (a === 'share') { const p = all().find(x => x.id === big); if (p) shareCard(p) }
}
export function openAlbum(tab) { /* 12-10 陳老闆：相簿打開時先把選單收起來，選單的 × 不會疊在相簿的 × 上（只留一個 ×） */ try { document.querySelectorAll('.guMenu.on').forEach(x => x.classList.remove('on')) } catch (e) { }  ensure(); mode = tab === 'frame' ? 'frame' : 'photo'; big = null; pend = null; sel = -1; render() }
/* 加一張照片：沒滿直接存；滿了打開相簿讓訪客選要換掉哪張（只在剛拍完相框照或開蛋結束時呼叫） */
export async function addPhoto(src, meta = {}, done) {
  let sq; try { sq = await toSquare(src, meta.focusY ?? .45) } catch (e) { if (done) done(); return }
  const p = Object.assign({ id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), t: Date.now(), img: sq }, meta); delete p.focusY;
  const L = load(); if (L.length < MAX) { L.unshift(p); if (!store(L)) { L.pop(); L.pop(); store(L) } if (done) done(); return }
  ensure(); mode = 'photo'; big = null; pend = p; sel = L.length - 1; onDone = done || null; render();
}
/* 分享時才合成完整紀念卡（1080×1350）：Logo、事務所名、標題、照片、有法度章、網址 */
async function shareCard(p) {
  const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); const gold = !!p.rare;
  const bg = g.createRadialGradient(W / 2, 240, 40, W / 2, 500, 1100); if (gold) { bg.addColorStop(0, '#FFF3C4'); bg.addColorStop(.4, '#F4C552'); bg.addColorStop(1, '#B8862E') } else { bg.addColorStop(0, '#2B4B8F'); bg.addColorStop(.45, '#17295A'); bg.addColorStop(1, '#0E1A3B') } g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.lineWidth = 6; g.strokeStyle = gold ? '#FFF6DD' : '#E8C46A'; g.beginPath(); g.roundRect(26, 26, W - 52, H - 52, 34); g.stroke();
  try { const lg = await img('office-logo-512.png'); g.fillStyle = '#FFF8E8'; g.beginPath(); g.arc(W / 2, 140, 60, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = '#E8C46A'; g.stroke(); g.drawImage(lg, W / 2 - 50, 90, 100, 100) } catch (e) { }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = gold ? '#4A2E08' : '#FFE7B0'; g.font = '900 52px WYRound'; g.fillText('德威陽國際法律事務所', W / 2, 250);
  g.fillStyle = gold ? '#6B4410' : '#F4D27C'; g.font = '800 30px WYRound'; g.fillText(p.title || '存證寫真館', W / 2, 308);
  const nm = (() => { try { const d = window.wyIdCard && window.wyIdCard.cardData && window.wyIdCard.cardData(); return (d && d.name) || '' } catch (e) { return '' } })();
  if (nm) { g.fillStyle = gold ? '#3A5AA8' : '#E8743B'; g.beginPath(); g.roundRect(W / 2 - 260, 350, 520, 72, 14); g.fill(); g.fillStyle = '#FFF8EA'; g.font = '900 40px WYRound'; g.fillText(nm + ' 的' + (p.kind === 'memo' ? '開箱紀念' : '紀念照'), W / 2, 388) }
  try { const ph = await img(p.img); const s = 700, x = (W - s) / 2, y = 452; g.fillStyle = '#FFF6E0'; g.beginPath(); g.roundRect(x - 12, y - 12, s + 24, s + 24, 30); g.fill(); g.save(); g.beginPath(); g.roundRect(x, y, s, s, 22); g.clip(); g.drawImage(ph, x, y, s, s); g.restore() } catch (e) { }
  if (p.items && p.items.length) { g.fillStyle = gold ? '#4A2E08' : '#FFE7B0'; g.font = '900 32px WYRound'; g.fillText(p.items.slice(0, 3).join('・'), W / 2, 1200) }
  try { const se = await img('wy-seal-red.png'); g.save(); g.translate(W - 170, 470); g.rotate(-.24); g.drawImage(se, -85, -85, 170, 170); g.restore() } catch (e) { }
  if (gold) { g.save(); g.translate(150, 150); g.rotate(-.66); g.fillStyle = '#C8342B'; g.fillRect(-190, -26, 380, 52); g.fillStyle = '#FFE7B0'; g.font = '900 30px WYRound'; g.fillText('本店限定', 0, 2); g.restore() }
  g.fillStyle = gold ? '#4A2E08' : '#F4D27C'; g.font = '800 26px WYRound'; g.fillText('yeswedo.weiandyang.com　LINE @wylaw', W / 2, 1272);
  try { const S = window.wyShare || (await import('./wy-share.js?v=922')); await S.shareCanvas(c, '德威陽存證寫真館', '德威陽存證寫真館') } catch (e) { console.error('album share', e) }
}
export { shareCard };
window.wyAlbum2 = { openAlbum, addPhoto, toSquare, shareCard, close: () => { if (el && el.style.display !== 'none') close() } };   // 12-10：拍相框照前先收相簿（一次一件事）
