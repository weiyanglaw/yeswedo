// 歐式雕版插畫：羊皮紙卷軸＋巴洛克放大鏡（畫在 512×512，單色 col）
export function engrave(g, col) {
  g.save(); g.strokeStyle = g.fillStyle = col; g.lineCap = 'round'; g.lineJoin = 'round';
  const L = (w, f) => { g.lineWidth = w * 1.35; g.beginPath(); f(); g.stroke() };
  // ---------- 卷軸 ----------
  g.save(); g.translate(236, 250); g.rotate(-0.2);
  const W = 230, H = 300, x0 = -W / 2, y0 = -H / 2;
  // 紙身外形（左右微波浪邊）
  const sheet = () => { g.beginPath(); g.moveTo(x0, y0 + 18); for (let y = y0 + 18; y <= y0 + H - 22; y += 10) g.lineTo(x0 + Math.sin(y / 16) * 2.2, y); g.lineTo(x0 + W, y0 + H - 22); for (let y = y0 + H - 22; y >= y0 + 18; y -= 10) g.lineTo(x0 + W + Math.sin(y / 14) * 2.2, y); g.closePath() };
  g.save(); sheet(); g.globalAlpha = .16; g.fill(); g.restore(); L(4.5, () => { sheet() });
  // 上捲筒
  const roll = (y, up) => {
    g.save(); g.beginPath(); g.ellipse(0, y, W / 2 + 10, 17, 0, 0, 7); g.globalAlpha = .35; g.fill(); g.restore();
    L(4.5, () => g.ellipse(0, y, W / 2 + 10, 17, 0, 0, 7));
    // 捲筒兩端渦卷
    for (const s of [-1, 1]) { L(4, () => { g.ellipse(s * (W / 2 + 10), y, 9, 17, 0, 0, 7) }); L(3, () => g.arc(s * (W / 2 + 10), y, 6, 0, 5)); g.beginPath(); g.arc(s * (W / 2 + 10), y, 2.8, 0, 7); g.fill() }
    // 筒身陰影細線
    g.save(); g.lineWidth = 1.6; for (let i = -W / 2; i <= W / 2; i += 7) { g.beginPath(); g.moveTo(i, y + (up ? 3 : 4)); g.lineTo(i + 3, y + 13); g.stroke() } g.restore();
  };
  roll(y0 + 14, true); roll(y0 + H - 18, false);
  // 標題花體線＋文字行
  L(4, () => { g.moveTo(-62, y0 + 58); g.bezierCurveTo(-30, y0 + 44, 30, y0 + 72, 62, y0 + 58) });
  g.beginPath(); g.arc(0, y0 + 58, 5, 0, 7); g.fill();
  g.lineWidth = 3; const lines = [[-88, 88], [-88, 82], [-88, 88], [-88, 60], [-88, 86], [-88, 78], [-88, 40]];
  lines.forEach(([a, b], i) => { const y = y0 + 92 + i * 22; g.beginPath(); for (let x = a; x <= b; x += 4) { const w = Math.sin(x * .9 + i * 3) * 1.1; x === a ? g.moveTo(x, y + w) : g.lineTo(x, y + w) } g.stroke() });
  // 簽名花體
  L(3.2, () => { g.moveTo(-80, y0 + 262); g.bezierCurveTo(-60, y0 + 238, -40, y0 + 280, -22, y0 + 255); g.bezierCurveTo(-10, y0 + 240, 0, y0 + 270, 20, y0 + 258) });
  // 紙右下角陰影細線
  g.save(); g.lineWidth = 1.4; for (let i = 0; i < 16; i++) { g.beginPath(); g.moveTo(x0 + W - 4 - i * 6, y0 + H - 32); g.lineTo(x0 + W - 4, y0 + H - 32 - i * 7); g.stroke() } g.restore();
  // 緞帶＋蠟封（左下）
  g.save(); g.translate(x0 + 52, y0 + H - 44);
  g.beginPath(); g.moveTo(-6, 8); g.lineTo(-22, 58); g.lineTo(-10, 50); g.lineTo(-4, 62); g.lineTo(4, 12); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(6, 8); g.lineTo(26, 54); g.lineTo(14, 48); g.lineTo(10, 60); g.lineTo(-2, 12); g.closePath(); g.fill();
  g.beginPath(); for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2, r = k % 2 ? 22 : 25; g.lineTo(Math.cos(a) * r, Math.sin(a) * r) } g.closePath(); g.fill();
  g.globalCompositeOperation = 'destination-out'; g.lineWidth = 2.2; g.beginPath(); g.arc(0, 0, 15, 0, 7); g.stroke(); g.globalCompositeOperation = 'source-over';
  g.restore();
  g.restore();
  // ---------- 巴洛克放大鏡 ----------
  g.save(); g.translate(292, 214); g.rotate(-0.62);
  const RO = 74, RI = 58;
  // 先清出鏡片底（讓卷軸線條不穿過鏡框）
  g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(0, 0, RO + 10, 0, 7); g.fill(); g.restore();
  // 鏡片：看得到放大的文字線
  g.save(); g.beginPath(); g.arc(0, 0, RI, 0, 7); g.clip(); g.globalAlpha = .12; g.fillRect(-RI, -RI, RI * 2, RI * 2); g.globalAlpha = 1; g.rotate(-0.2 + 0.62); g.lineWidth = 4.2; for (let i = -2; i <= 2; i++) { g.beginPath(); for (let x = -54; x <= (i === 2 ? 8 : 50); x += 4) { const w = Math.sin(x * .45 + i * 3) * 1.6; x === -54 ? g.moveTo(x, i * 21 + w) : g.lineTo(x, i * 21 + w) } g.stroke() } g.restore();
  // 高光月牙
  g.save(); g.lineWidth = 6; g.beginPath(); g.arc(0, 0, RI - 12, Math.PI * 1.05, Math.PI * 1.45); g.stroke(); g.lineWidth = 3.5; g.beginPath(); g.arc(0, 0, RI - 24, Math.PI * 1.1, Math.PI * 1.32); g.stroke(); g.restore();
  // 鏡框：雙圈＋珠飾＋陰影細線
  L(7, () => g.arc(0, 0, RO, 0, 7)); L(4, () => g.arc(0, 0, RI, 0, 7));
  for (let k = 0; k < 28; k++) { const a = k / 28 * Math.PI * 2; g.beginPath(); g.arc(Math.cos(a) * (RI + 8), Math.sin(a) * (RI + 8), 3.6, 0, 7); g.fill() }
  g.save(); g.lineWidth = 1.6; for (let k = 0; k < 40; k++) { const a = Math.PI * .1 + k / 40 * Math.PI * .8; g.beginPath(); g.moveTo(Math.cos(a) * (RO + 3), Math.sin(a) * (RO + 3)); g.lineTo(Math.cos(a) * (RO + 11), Math.sin(a) * (RO + 11)); g.stroke() } g.restore();
  L(3, () => g.arc(0, 0, RO + 12, Math.PI * .08, Math.PI * .92));
  // 握把（車花）：沿 +y 方向
  g.save(); g.translate(0, RO + 4);
  const seg = (y, h, w) => { g.beginPath(); g.moveTo(-w, y); g.quadraticCurveTo(-w - 2, y + h / 2, -w, y + h); g.lineTo(w, y + h); g.quadraticCurveTo(w + 2, y + h / 2, w, y); g.closePath(); g.fill() };
  seg(0, 14, 11); // 頸
  g.beginPath(); g.ellipse(0, 22, 15, 7, 0, 0, 7); g.fill(); // 環
  seg(28, 10, 9);
  g.beginPath(); g.ellipse(0, 58, 17, 22, 0, 0, 7); g.fill(); // 球節
  g.save(); g.globalCompositeOperation = 'destination-out'; g.lineWidth = 2; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 6, 40); g.quadraticCurveTo(i * 7.5, 58, i * 6, 76); g.stroke() } g.restore();
  seg(80, 10, 8);
  g.beginPath(); g.ellipse(0, 96, 12, 6, 0, 0, 7); g.fill();
  // 長柄（漸寬）＋螺旋刻紋
  g.beginPath(); g.moveTo(-9, 100); g.lineTo(-12, 166); g.quadraticCurveTo(0, 172, 12, 166); g.lineTo(9, 100); g.closePath(); g.fill();
  g.save(); g.globalCompositeOperation = 'destination-out'; g.lineWidth = 2.2; for (let y = 106; y < 164; y += 9) { g.beginPath(); g.moveTo(-11, y); g.lineTo(11, y + 6); g.stroke() } g.restore();
  g.beginPath(); g.ellipse(0, 172, 16, 7, 0, 0, 7); g.fill();
  g.beginPath(); g.arc(0, 188, 13, 0, 7); g.fill(); // 末端珠
  g.beginPath(); g.moveTo(-5, 198); g.lineTo(0, 212); g.lineTo(5, 198); g.closePath(); g.fill();
  g.restore();
  g.restore();
  g.restore();
}
