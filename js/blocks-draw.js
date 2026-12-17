/* 積木屋的畫法：背景、一塊積木、影子提示。全部畫在 canvas 上，板面、選關縮圖、盒子裡的積木、
   拖著走的那塊、存進「我的作品」的 PNG 都用這同一套——畫面看到什麼，存下來就是什麼。

   單位：板面寬 W＝12、高 H＝9（4:3），一格寬 1、一層高 ROW_H。呼叫端給「一單位幾像素」u
   和板面左上角在 canvas 上的位置 (ox, oy)。

   不用漸層：平塗＋半透明的亮邊、暗邊（跟甜點店同一個做法），整站都是平的貼紙風。 */
(function (global) {
  'use strict';

  var St = global.BlocksState;

  var W = 12;
  var H = 9;
  var ROW_H = 0.9;
  var GROUND = 1.1;            // 地面（底板）的高度
  var STUD_W = 0.5;
  var STUD_H = 0.17;
  var GAP = 0.035;             // 相鄰兩塊之間留一點縫，看得出是兩塊
  var INK = '#33274F';

  /* 第 y 層的上緣（單位，從板面上緣量） */
  function rowTop(y) { return H - GROUND - (y + 1) * ROW_H; }
  /* 上緣（單位）換回第幾層（可以是小數，拖著走的時候用） */
  function rowFromTop(t) { return (H - GROUND - t) / ROW_H - 1; }

  /* 顏色變深／變淺：amt 負的變深、正的變淺 */
  function shade(hex, amt) {
    var n = parseInt(String(hex).slice(1), 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    function f(v) {
      var o = amt < 0 ? v * (1 + amt) : v + (255 - v) * amt;
      return Math.max(0, Math.min(255, Math.round(o)));
    }
    return 'rgb(' + f(r) + ',' + f(g) + ',' + f(b) + ')';
  }
  /* 白色積木的邊要看得到：白色的「深色」用淡紫灰，不是灰白 */
  function edge(hex) { return hex.toUpperCase() === '#FFFFFF' ? '#B9B2D3' : shade(hex, -0.32); }
  function lip(hex) { return hex.toUpperCase() === '#FFFFFF' ? '#DCD7EC' : shade(hex, -0.18); }

  function rr(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.lineTo(x + w - r, y);
    g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r);
    g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    g.lineTo(x + r, y + h);
    g.quadraticCurveTo(x, y + h, x, y + h - r);
    g.lineTo(x, y + r);
    g.quadraticCurveTo(x, y, x + r, y);
    g.closePath();
  }

  /* 一塊積木的外形（單位座標，畫之前 g 已經 scale 過） */
  function outline(g, s, x, t) {
    var w = St.width(s);
    var L = x + GAP, R = x + w - GAP, T = t, B = t + ROW_H;
    if (s === 'roofL') {        // ◢ 右邊高
      g.beginPath();
      g.moveTo(L, B); g.lineTo(L, B - 0.22); g.lineTo(R - 0.42, T); g.lineTo(R, T); g.lineTo(R, B);
      g.closePath();
    } else if (s === 'roofR') { // ◣ 左邊高
      g.beginPath();
      g.moveTo(R, B); g.lineTo(R, B - 0.22); g.lineTo(L + 0.42, T); g.lineTo(L, T); g.lineTo(L, B);
      g.closePath();
    } else if (s === 'dome') {
      var cx = (L + R) / 2, rx = (R - L) / 2, base = B - 0.3;
      g.beginPath();
      g.moveTo(L, B);
      g.lineTo(L, base);
      g.ellipse(cx, base, rx, ROW_H - 0.3, 0, Math.PI, 0, false);
      g.lineTo(R, B);
      g.closePath();
    } else {
      rr(g, L, T, R - L, ROW_H, 0.07);
    }
  }

  /* 上面的凸點：方的每格一顆；屋頂只有高的那一端一顆；圓頂沒有 */
  function studCols(s) {
    if (s === 'roofL') return [1];
    if (s === 'roofR') return [0];
    if (s === 'dome') return [];
    var out = [];
    for (var i = 0; i < St.width(s); i++) out.push(i);
    return out;
  }

  function drawStud(g, cx, t, hex, lw) {
    var x = cx - STUD_W / 2, y = t - STUD_H;
    rr(g, x, y, STUD_W, STUD_H + 0.06, 0.05);
    g.fillStyle = hex;
    g.fill();
    g.lineWidth = lw;
    g.strokeStyle = edge(hex);
    g.stroke();
    g.fillStyle = 'rgba(255,255,255,.45)';
    g.fillRect(x + 0.07, y + 0.04, 0.1, STUD_H - 0.07);
  }

  /* 畫一塊積木。b = {s, c, x, y}；opt.row 可以給小數層（掉下來的動畫）、opt.top 直接給上緣（拖著走）；
     opt.alpha 半透明（落點預覽）；opt.ghost 'color'｜'line' 是關卡的影子提示。 */
  function brick(g, u, ox, oy, b, hex, opt) {
    var o = opt || {};
    var t = typeof o.top === 'number' ? o.top : rowTop(typeof o.row === 'number' ? o.row : b.y);
    g.save();
    g.translate(ox, oy);
    g.scale(u, u);
    var lw = 0.045;
    if (o.ghost) {
      outline(g, b.s, b.x, t);
      if (o.ghost === 'color') {
        g.globalAlpha = 0.32;
        g.fillStyle = hex;
        g.fill();
        g.globalAlpha = 1;
      } else {
        g.fillStyle = 'rgba(255,255,255,.35)';
        g.fill();
      }
      g.setLineDash([0.16, 0.12]);
      g.lineWidth = 0.06;
      g.strokeStyle = 'rgba(51,39,79,.55)';
      g.stroke();
      g.restore();
      return;
    }
    if (typeof o.alpha === 'number') g.globalAlpha = o.alpha;
    // 凸點先畫：上面再疊一塊時會蓋掉它，跟真的積木一樣
    studCols(b.s).forEach(function (k) { drawStud(g, b.x + k + 0.5, t, hex, lw); });
    outline(g, b.s, b.x, t);
    g.fillStyle = hex;
    g.fill();
    g.save();
    g.clip();
    // 下緣一條深一點的底邊、上緣一條亮線、右邊一條暗面：看起來是一塊立體的積木
    g.fillStyle = lip(hex);
    g.fillRect(b.x, t + ROW_H - 0.17, St.width(b.s), 0.17);
    g.fillStyle = 'rgba(255,255,255,.4)';
    if (b.s === 'roofL' || b.s === 'roofR' || b.s === 'dome') {
      g.fillRect(b.x + 0.1, t + ROW_H - 0.42, 0.08, 0.2);
    } else {
      g.fillRect(b.x + 0.12, t + 0.1, St.width(b.s) - 0.24, 0.08);
    }
    g.fillStyle = 'rgba(51,39,79,.08)';
    g.fillRect(b.x + St.width(b.s) - 0.2, t, 0.2, ROW_H);
    g.restore();
    outline(g, b.s, b.x, t);
    g.lineWidth = lw;
    g.strokeStyle = edge(hex);
    g.stroke();
    g.restore();
  }

  /* ===== 背景 ===== */
  var STARS = [[0.6, 0.7], [2.1, 1.6], [3.4, 0.5], [5.2, 1.3], [6.6, 0.6], [8.1, 1.7], [9.3, 0.8], [10.9, 1.5],
    [1.2, 2.9], [4.4, 2.6], [7.4, 2.9], [11.3, 3.1], [0.4, 4.4], [9.9, 4.2]];

  function cloud(g, x, y, s, col) {
    g.fillStyle = col;
    g.beginPath();
    g.ellipse(x, y, 0.9 * s, 0.32 * s, 0, 0, Math.PI * 2);
    g.ellipse(x - 0.35 * s, y - 0.18 * s, 0.38 * s, 0.32 * s, 0, 0, Math.PI * 2);
    g.ellipse(x + 0.25 * s, y - 0.28 * s, 0.45 * s, 0.4 * s, 0, 0, Math.PI * 2);
    g.fill();
  }

  function star(g, x, y, r) {
    g.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5;
      var rad = i % 2 ? r * 0.45 : r;
      g.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
    }
    g.closePath();
    g.fill();
  }

  var BGS = {
    grass: { sky: '#CDEBFF', ground: '#7BCB5C', groundLip: '#5BA83F' },
    candy: { sky: '#FFE3EE', ground: '#FF9EC6', groundLip: '#E57AA8' },
    night: { sky: '#2E3A6E', ground: '#6C7BB3', groundLip: '#505E96' },
    plain: { sky: '#E9F5FF', ground: '#A9D98F', groundLip: '#86BE6A' }
  };

  function background(g, u, ox, oy, id) {
    var p = BGS[id] || BGS.grass;
    g.save();
    g.translate(ox, oy);
    g.scale(u, u);
    g.fillStyle = p.sky;
    g.fillRect(0, 0, W, H);
    if (id === 'night') {
      g.fillStyle = '#FFE9A8';
      g.beginPath(); g.arc(10.2, 1.3, 0.6, 0, Math.PI * 2); g.fill();
      g.fillStyle = p.sky;
      g.beginPath(); g.arc(9.95, 1.15, 0.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#FFE9A8';
      STARS.forEach(function (s, i) { star(g, s[0], s[1], i % 3 ? 0.11 : 0.17); });
    } else if (id === 'candy') {
      g.fillStyle = '#FFD84D';
      g.beginPath(); g.arc(1.4, 1.3, 0.62, 0, Math.PI * 2); g.fill();
      cloud(g, 5.4, 1.4, 1.1, '#fff');
      cloud(g, 9.6, 2.3, 0.85, '#fff');
      g.fillStyle = 'rgba(255,127,176,.35)';
      [[3.1, 2.8], [7.6, 1.0], [11.2, 3.3]].forEach(function (h) {
        var x = h[0], y = h[1], r = 0.16;
        g.beginPath();
        g.arc(x - r, y, r, Math.PI, 0); g.arc(x + r, y, r, Math.PI, 0);
        g.lineTo(x, y + r * 2.3); g.closePath(); g.fill();
      });
    } else {
      cloud(g, 2.4, 1.3, 1, 'rgba(255,255,255,.9)');
      cloud(g, 8.6, 0.9, 0.8, 'rgba(255,255,255,.9)');
      if (id === 'grass') cloud(g, 6.0, 2.4, 0.6, 'rgba(255,255,255,.75)');
    }
    // 地面＝一片底板：上面一排凸點，積木就「插」在上面
    var gt = H - GROUND;
    g.fillStyle = p.ground;
    g.fillRect(0, gt, W, GROUND);
    g.fillStyle = p.groundLip;
    g.fillRect(0, H - 0.22, W, 0.22);
    for (var i = 0; i < W; i++) {
      rr(g, i + 0.5 - STUD_W / 2, gt - STUD_H, STUD_W, STUD_H + 0.06, 0.05);
      g.fillStyle = p.ground;
      g.fill();
      g.lineWidth = 0.04;
      g.strokeStyle = p.groundLip;
      g.stroke();
    }
    g.restore();
  }

  /* 一整個板面：背景＋影子提示＋積木（照層數由下往上畫，上面的蓋住下面的凸點） */
  function scene(g, u, ox, oy, bgId, bricks, colorOf, opt) {
    var o = opt || {};
    background(g, u, ox, oy, bgId);
    if (o.ghost && o.target) {
      o.target.forEach(function (b) { brick(g, u, ox, oy, b, colorOf(b.c), { ghost: o.ghost }); });
    }
    var list = (bricks || []).slice().sort(function (a, b) {
      var ay = typeof a.ay === 'number' ? a.ay : a.y;
      var by = typeof b.ay === 'number' ? b.ay : b.y;
      return ay - by;
    });
    list.forEach(function (b) {
      brick(g, u, ox, oy, b, colorOf(b.c), { row: typeof b.ay === 'number' ? b.ay : b.y });
    });
  }

  /* 只畫目標本身（裁掉空白，置中）：關卡上方那張「照這樣搭」的小圖 */
  function figure(g, cw, ch, bricks, colorOf, pad) {
    if (!bricks || !bricks.length) return;
    var minX = Infinity, maxX = -Infinity, maxY = 0;
    bricks.forEach(function (b) {
      minX = Math.min(minX, b.x);
      maxX = Math.max(maxX, b.x + St.width(b.s));
      maxY = Math.max(maxY, b.y + 1);
    });
    var bw = maxX - minX;
    var bh = maxY * ROW_H + STUD_H;
    var p = typeof pad === 'number' ? pad : 0.1;
    var u = Math.min(cw * (1 - 2 * p) / bw, ch * (1 - 2 * p) / bh);
    // 讓 rowTop(0) 的下緣落在畫布下方留白處
    var ox = (cw - bw * u) / 2 - minX * u;
    var oy = ch - ch * p - (H - GROUND) * u;
    bricks.slice().sort(function (a, b) { return a.y - b.y; }).forEach(function (b) {
      brick(g, u, ox, oy, b, colorOf(b.c));
    });
  }

  var api = {
    W: W, H: H, ROW_H: ROW_H, GROUND: GROUND, STUD_H: STUD_H,
    rowTop: rowTop, rowFromTop: rowFromTop,
    brick: brick, background: background, scene: scene, figure: figure, shade: shade
  };
  global.BlocksDraw = api;
})(typeof window !== 'undefined' ? window : this);
