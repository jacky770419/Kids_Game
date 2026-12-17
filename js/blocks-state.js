/* 積木屋的純邏輯：形狀、往下掉、抽掉之後上面的掉下來、跟目標圖比對、存檔往返。

   為什麼要從 blocks.js 切出來：這幾件事都是「錯了畫面看起來還是正常」的類型——
   掉落算錯，積木會疊在半空中或重疊；比對寫太嚴，她搭對了卻不會過關；
   存檔沒驗，壞掉的舊存檔會讓整頁打不開。切成純函式才能在 Node 裡直接斷言（tools/check_blocks.js）。

   座標：板面寬 COLS 格、高 ROWS 層；x 是最左邊那格（0 起），y 是第幾層（0＝貼著地面）。
   一塊積木 = { s: 形狀, c: 顏色, x, y }。

   規則只有一條：積木一定會往下掉，掉到「它底下任何一格碰到東西」為止。
   只要有一格踩著就站得住（跟真的積木一樣可以伸出去一截），所以可以搭橋、搭拱門。
   不做「重心不穩會倒」：五歲搭的東西常常歪一邊，倒掉只會讓她覺得做錯了。 */
(function (global) {
  'use strict';

  var COLS = 12;
  var ROWS = 8;

  /* 形狀：w 是佔幾格寬，parts 是每一格的樣子（比對目標圖時看的就是這個）。
     r＝方的；roofL 是屋頂的左半邊（◢，右邊高），roofR 是右半邊（◣，左邊高），兩塊並排就是一個屋頂；
     dome 是圓頂（塔尖、花、樹梢）。斜面和圓頂上面一樣可以再疊——不做「放不上去」，免得她以為壞掉了。 */
  var SHAPES = {
    b1: { w: 1, parts: ['r'] },
    b2: { w: 2, parts: ['r', 'r'] },
    b3: { w: 3, parts: ['r', 'r', 'r'] },
    b4: { w: 4, parts: ['r', 'r', 'r', 'r'] },
    roofL: { w: 2, parts: ['L0', 'L1'] },
    roofR: { w: 2, parts: ['R0', 'R1'] },
    dome: { w: 1, parts: ['d'] }
  };
  var SHAPE_ORDER = ['b1', 'b2', 'b3', 'b4', 'roofL', 'roofR', 'dome'];

  function isShape(s) { return Object.prototype.hasOwnProperty.call(SHAPES, s); }
  function width(s) { return isShape(s) ? SHAPES[s].w : 1; }

  /* 放得下的最左邊位置：夾在 0..COLS-w */
  function clampX(s, x) {
    var n = Math.round(Number(x));
    if (!isFinite(n)) n = 0;
    var max = COLS - width(s);
    return n < 0 ? 0 : (n > max ? max : n);
  }

  /* 每一欄目前最高的那層（沒有東西＝-1）。skip 是正在被拿起來的那一塊，算的時候當它不在。 */
  function heights(bricks, skip) {
    var h = [];
    for (var i = 0; i < COLS; i++) h.push(-1);
    (bricks || []).forEach(function (b) {
      if (b === skip || !isShape(b.s)) return;
      for (var k = 0; k < width(b.s); k++) {
        var col = b.x + k;
        if (col >= 0 && col < COLS && b.y > h[col]) h[col] = b.y;
      }
    });
    return h;
  }

  /* 從上面放下來會停在第幾層：底下幾欄裡最高的那層再上去一層。 */
  function restRow(bricks, s, x, skip) {
    var h = heights(bricks, skip);
    var top = -1;
    for (var k = 0; k < width(s); k++) {
      var col = x + k;
      if (col >= 0 && col < COLS && h[col] > top) top = h[col];
    }
    return top + 1;
  }

  /* 放得下嗎（停下來的那層還在板子裡） */
  function fits(bricks, s, x, skip) {
    return restRow(bricks, s, x, skip) < ROWS;
  }

  /* 抽掉一塊之後，懸空的往下掉。由下往上一塊一塊處理：底下的先停好，上面的才知道要停在哪。
     直接改 b.y（呼叫端要的是同一批物件，動畫看的是它們），回傳有掉下來的那幾塊。 */
  function settle(bricks) {
    var list = (bricks || []).filter(function (b) { return isShape(b.s); });
    list.sort(function (a, b) { return a.y - b.y || a.x - b.x; });
    var h = [];
    for (var i = 0; i < COLS; i++) h.push(-1);
    var moved = [];
    list.forEach(function (b) {
      var top = -1;
      for (var k = 0; k < width(b.s); k++) {
        var col = b.x + k;
        if (col >= 0 && col < COLS && h[col] > top) top = h[col];
      }
      var ny = top + 1;
      if (ny !== b.y) { b.y = ny; moved.push(b); }
      for (var j = 0; j < width(b.s); j++) {
        var c2 = b.x + j;
        if (c2 >= 0 && c2 < COLS) h[c2] = b.y;
      }
    });
    return moved;
  }

  /* 比對用的樣子：每一格「在哪裡、什麼形狀的哪一部分、什麼顏色」。
     左右整個平移不算錯（她搭在旁邊一點也算對），上下不能移（都是從地面蓋起來的）。
     兩塊 1 格跟一塊 2 格看起來只差一條縫，算一樣——她照的是圖的樣子，不是零件表。
     例外是屋頂和圓頂：形狀不一樣，看得出來，所以算進去。 */
  function signature(bricks) {
    var cells = [];
    var minX = Infinity;
    (bricks || []).forEach(function (b) {
      if (!isShape(b.s)) return;
      if (b.x < minX) minX = b.x;
    });
    (bricks || []).forEach(function (b) {
      if (!isShape(b.s)) return;
      SHAPES[b.s].parts.forEach(function (p, k) {
        cells.push((b.x + k - minX) + ',' + b.y + ',' + p + ',' + b.c);
      });
    });
    cells.sort();
    return cells.join('|');
  }

  function matches(bricks, target) {
    if (!bricks || !bricks.length) return false;
    return signature(bricks) === signature(target);
  }

  /* 有幾格搭對了（目標用板面上的位置對，給「影子」關卡畫打勾用；不平移） */
  function cellKey(x, y) { return x + ',' + y; }

  /* 存檔用的最小形狀：只留 s/c/x/y（動畫用的 ay 之類不寫進 DB） */
  function serialize(bricks) {
    if (!Array.isArray(bricks)) return [];
    return bricks.filter(function (b) { return b && isShape(b.s); }).map(function (b) {
      return { s: b.s, c: b.c, x: b.x, y: b.y };
    });
  }

  /* 讀回存檔：形狀、顏色不認得的丟掉；位置夾進板子；最後整批重新掉一次，
     重疊或懸空的存檔也會變回站得住的樣子。超出最高層的丟掉。 */
  function deserialize(list, validColors) {
    if (!Array.isArray(list)) return [];
    var out = [];
    list.forEach(function (r) {
      if (!r || typeof r !== 'object' || !isShape(r.s)) return;
      if (validColors && !validColors.has(r.c)) return;
      var y = Math.round(Number(r.y));
      out.push({ s: r.s, c: r.c, x: clampX(r.s, r.x), y: isFinite(y) && y >= 0 ? y : 0 });
    });
    // 重疊的存檔：照原本的層數由下往上重新放一次
    var ordered = out.slice().sort(function (a, b) { return a.y - b.y; });
    var placed = [];
    ordered.forEach(function (b) {
      b.y = restRow(placed, b.s, b.x);
      if (b.y < ROWS) placed.push(b);
    });
    return out.filter(function (b) { return placed.indexOf(b) >= 0; });
  }

  /* 目標圖是不是「照規則搭得出來」：掉落之後不會變樣。給 check_blocks.js 檢查關卡資料用。 */
  function isStable(target) {
    var copy = serialize(target);
    var before = signature(copy);
    settle(copy);
    var overlap = false;
    var seen = {};
    copy.forEach(function (b) {
      for (var k = 0; k < width(b.s); k++) {
        var key = cellKey(b.x + k, b.y);
        if (seen[key]) overlap = true;
        seen[key] = true;
      }
    });
    return !overlap && signature(copy) === before && copy.every(function (b) {
      return b.x >= 0 && b.x + width(b.s) <= COLS && b.y < ROWS;
    });
  }

  var api = {
    COLS: COLS,
    ROWS: ROWS,
    SHAPES: SHAPES,
    SHAPE_ORDER: SHAPE_ORDER,
    isShape: isShape,
    width: width,
    clampX: clampX,
    heights: heights,
    restRow: restRow,
    fits: fits,
    settle: settle,
    signature: signature,
    matches: matches,
    serialize: serialize,
    deserialize: deserialize,
    isStable: isStable
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.BlocksState = api;
})(typeof window !== 'undefined' ? window : this);
