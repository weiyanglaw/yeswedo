/* 12-24 陳老闆：英文版落地後走路一頓一頓（中文不會），模擬機重現不出來 → 只給測試用的量測器。
   只有網址加 &perf=1 才載入（同一分頁會記住；一般訪客不會載入）。
   每一次畫面停超過 120 毫秒，就記下那段時間手機在做什麼：
   畫面特效準備（shader）、圖片送進顯示晶片（texture）、下載了哪些檔、哪支程式跑太久。
   結果顯示在畫面上方，截圖即可。 */
(function () {
  var T0 = performance.now(), land = 0;
  var cur = { sh: 0, shMs: 0, tx: 0, txMs: 0, txPx: 0, js: {}, net: [], big: [], dc: 0 };
  function reset() { cur = { sh: 0, shMs: 0, tx: 0, txMs: 0, txPx: 0, js: {}, net: [], big: [], dc: 0 } }
  function caller() { try { var s = (new Error().stack || '').split('\n'); for (var i = 2; i < s.length; i++) { var m = s[i].match(/\/([^\/?:#]+\.(?:js|html))[^:]*:(\d+)/); if (m && !/^three|wy-perf/.test(m[1])) return m[1] + ':' + m[2] } } catch (e) { } return '?' }
  var dcSum = 0, dcN = 0, glc = null, pidN = 0, thumbs = [], pidC = {}, tbox = null;
  function src() { try { var s = (new Error().stack || '').split('\n'); for (var i = 2; i < s.length; i++) { var m = s[i].match(/\/([^\/?:#]+\.(?:js|html))/); if (m && m[1] !== 'wy-perf.en.js') return m[1] } } catch (e) { } return '?' }
  function addJs(k, d) { if (d < 25) return; cur.js[k] = (cur.js[k] || 0) + d }
  /* 1. 顯示晶片：畫面特效準備、圖片上傳 */
  function wrapGL(gl) {
    if (!gl || gl.__wyPerf) return gl; gl.__wyPerf = 1;
    var P = Object.getPrototypeOf(gl);
    ['linkProgram', 'compileShader', 'getProgramParameter', 'getShaderParameter'].forEach(function (n) {
      var o = gl[n]; if (!o) return;
      gl[n] = function () { var t = performance.now(); try { return o.apply(gl, arguments) } finally { var d = performance.now() - t; if (n === 'linkProgram') cur.sh++; cur.shMs += d } };
    });
    ['texImage2D', 'texSubImage2D', 'compressedTexImage2D', 'texImage3D'].forEach(function (n) {
      var o = gl[n]; if (!o) return;
      gl[n] = function () { var t = performance.now(); try { return o.apply(gl, arguments) } finally { var d = performance.now() - t; cur.tx++; cur.txMs += d; try { var a = arguments, im = a[a.length - 1]; var w = (im && (im.width || im.videoWidth)) || a[3] || 0, h = (im && (im.height || im.videoHeight)) || a[4] || 0; if (typeof w === 'number' && typeof h === 'number') cur.txPx += w * h; if (d > 30) { var tg = im && im.tagName ? im.tagName.toLowerCase() : (im && im.constructor ? im.constructor.name : typeof im); var sr = (im && im.src) ? String(im.src).split('/').pop().split('?')[0].slice(0, 28) : ''; var pid = ''; if (im && im.tagName === 'CANVAS') { if (!im.__wyPid) { im.__wyPid = ++pidN; try { var tc = document.createElement('canvas'); tc.width = 64; tc.height = Math.max(8, Math.round(64 * h / (w || 1))); tc.getContext('2d').drawImage(im, 0, 0, tc.width, tc.height); thumbs.push([im.__wyPid, tc.toDataURL(), w + 'x' + h]) } catch (e) { } } pid = '#' + im.__wyPid; pidC[im.__wyPid] = (pidC[im.__wyPid] || 0) + 1 } var pre = ''; try { if (im && im.tagName === 'CANVAS') { var M = window.__wyiMan, th = window.__wyiTxtH ? window.__wyiTxtH(im) : ''; if (!M) pre = '預烤表未到'; else { var suf = '@' + w + 'x' + h, nS = 0, nT = 0; for (var kk in M) { if (kk.slice(-suf.length) === suf) { nS++; if (th && String(M[kk]).indexOf('|t' + th) > 0) nT++ } } pre = th ? (nT ? '有預烤' : '沒預烤(字)') : (nS ? '同尺寸預烤' + nS : '沒預烤') } } } catch (e) { } cur.big.push(pid + (pre ? '[' + pre + ']' : '') + ' ' + w + 'x' + h + tg + (sr ? ':' + sr : '') + ' ' + Math.round(d) + 'ms@' + caller()) } } catch (e) { } } };
    });
    ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced'].forEach(function (n) { var o = gl[n]; if (!o) return; gl[n] = function () { cur.dc++; if (gl.canvas !== glc && gl.canvas && gl.canvas.width > 300) glc = gl.canvas; return o.apply(gl, arguments) } });
    return gl;
  }
  var gc = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (t) { var c = gc.apply(this, arguments); if (c && /webgl/i.test(String(t))) wrapGL(c); return c };
  /* 2. 程式：哪一支跑太久 */
  ['setTimeout', 'setInterval'].forEach(function (n) {
    var o = window[n];
    window[n] = function (f, ms) { if (typeof f !== 'function') return o.apply(window, arguments); var k = src(), a = [].slice.call(arguments, 2); return o.call(window, function () { var t = performance.now(); try { return f.apply(this, arguments) } finally { addJs(k, performance.now() - t) } }, ms) };
  });
  var R = window.requestAnimationFrame;
  window.requestAnimationFrame = function (f) { var k = src(); return R.call(window, function (ts) { var t = performance.now(); try { return f(ts) } finally { addJs(k + '(畫面)', performance.now() - t) } }) };
  var ael = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (ty, f, o) {
    if (typeof f !== 'function' || !/^(pointer|touch|mouse|key|message|load|resize|scroll|visibility)/.test(ty)) return ael.call(this, ty, f, o);
    var k = src() + '(' + ty + ')', w = f.__wyPw || (f.__wyPw = function () { var t = performance.now(); try { return f.apply(this, arguments) } finally { addJs(k, performance.now() - t) } });
    return ael.call(this, ty, w, o);
  };
  var rel = EventTarget.prototype.removeEventListener;
  EventTarget.prototype.removeEventListener = function (ty, f, o) { return rel.call(this, ty, (f && f.__wyPw) || f, o) };
  /* 3. 下載 */
  try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { cur.net.push(e.name.split('/').pop().split('?')[0] + ' ' + Math.round((e.transferSize || e.encodedBodySize || 0) / 1024) + 'k') }) }).observe({ type: 'resource' }) } catch (e) { }
  /* 4. 記錄每次畫面停住 */
  var log = [], n = 0, worst = 0, tot = 0, frames = 0, prev = 0, box = null;
  function name(o) { var a = []; for (var k in o) a.push([k, o[k]]); a.sort(function (x, y) { return y[1] - x[1] }); return a.slice(0, 3).map(function (x) { return x[0] + ' ' + Math.round(x[1]) }).join('、') }
  function fmt(t) { return (land ? '落地後' + ((t - land) / 1000).toFixed(1) : ((t - T0) / 1000).toFixed(1)) + 's' }
  function tick(ts) {
    var now = performance.now();
    if (!land && document.body && document.body.classList.contains('gu-play') && !document.getElementById('wyOp')) { land = now; log.push('—— 落地 ——'); reset() }
    if (prev) {
      var d = now - prev; frames++;
      if (d > 120) {
        n++; tot += d; if (d > worst) worst = d;
        var s = fmt(now) + ' 停' + Math.round(d) + 'ms｜';
        var p = [];
        if (cur.sh) p.push('特效' + cur.sh + '個' + Math.round(cur.shMs) + 'ms');
        else if (cur.shMs > 20) p.push('特效' + Math.round(cur.shMs) + 'ms');
        if (cur.tx) p.push('圖' + cur.tx + '張' + Math.round(cur.txMs) + 'ms' + (cur.txPx > 4e6 ? '(' + (cur.txPx / 1e6).toFixed(0) + 'M)' : ''));
        if (cur.big.length) p.push(cur.big.slice(0, 2).join(' ; '));
        p.push('畫' + cur.dc + '次');
        var j = name(cur.js); if (j) p.push(j);
        if (cur.net.length) p.push('下載' + cur.net.length + ':' + cur.net.slice(0, 2).join(','));
        log.push(s + (p.join('｜') || '看不出來（顯示晶片在忙）'));
        if (log.length > 14) log.splice(1, 1);
      }
    }
    if (land && cur.dc) { dcSum += cur.dc; dcN++ } prev = now; reset();
    if (box && (frames % 15 === 0)) draw();
    R.call(window, tick);
  }
  function draw() {
    if (!box) return;
    var el = land ? (performance.now() - land) / 1000 : 0;
    if (tbox && thumbs.length) tbox.innerHTML = thumbs.slice(-6).map(function (t) { return '<span style="display:inline-block;margin:2px 4px;text-align:center;color:#FF9"><img src="' + t[1] + '" style="width:64px;background:#fff;display:block">#' + t[0] + ' ' + t[2] + ' 傳' + (pidC[t[0]] || 0) + '次</span>' }).join('');
    box.firstChild.textContent = '英文版量測器｜停住' + n + '次 最久' + Math.round(worst) + 'ms 共' + (tot / 1000).toFixed(1) + 's' + (land ? '｜落地' + el.toFixed(0) + 's' : '') + '\n畫面' + (glc ? glc.width + 'x' + glc.height : '?') + ' dpr' + devicePixelRatio + ' 每格平均畫' + (dcN ? Math.round(dcSum / dcN) : 0) + '次\n' + log.join('\n');
  }
  function mk() { if (box || !document.body) return; box = document.createElement('div'); box.id = 'wyPerfBox'; box.appendChild(document.createElement('pre')); box.firstChild.style.cssText = 'margin:0;font:inherit;white-space:pre-wrap'; tbox = document.createElement('div'); box.appendChild(tbox); box.style.cssText = 'position:fixed;left:4px;right:4px;top:4px;z-index:2147483647;margin:0;padding:6px 8px;background:rgba(0,0,0,.72);color:#9F9;font:11px/1.35 Menlo,monospace;white-space:pre-wrap;pointer-events:none;border-radius:8px;max-height:60vh;overflow:hidden'; document.body.appendChild(box); draw() }
  if (document.body) mk(); else document.addEventListener('DOMContentLoaded', mk);
  R.call(window, tick);
})();
