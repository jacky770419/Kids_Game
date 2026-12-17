/* 積木屋的資料：顏色、自己搭的三個地方、照圖搭的 12 關。

   關卡怎麼寫：bricks 是搭好的樣子，{ s: 形狀, c: 顏色, x: 最左邊那格, y: 第幾層（0＝地面）}。
   形狀見 js/blocks-state.js 的 SHAPES。每一關都要「照規則搭得出來」（放下去不會再掉），
   tools/check_blocks.js 會逐關檢查。
   ghost 是板面上的提示：'color'＝彩色的影子照著填、'line'＝只剩虛線框、''＝只看上面那張小圖。
   照塊數排：塊數越多越後面（選關畫面上看到的就是要搭的東西，大的自然就是難的）。 */
(function (global) {
  'use strict';

  /* 顏色：跟全站房間色同一個家族；word 是放下去時唸的英文（跟著色頁唸顏色同一套字）。 */
  var COLORS = [
    { id: 'pink', hex: '#FF8FC0', word: 'pink' },
    { id: 'red', hex: '#FF5C5C', word: 'red' },
    { id: 'orange', hex: '#FFA228', word: 'orange' },
    { id: 'yellow', hex: '#FFD84D', word: 'yellow' },
    { id: 'green', hex: '#5CC46B', word: 'green' },
    { id: 'blue', hex: '#4AA8EE', word: 'blue' },
    { id: 'purple', hex: '#9A7BF5', word: 'purple' },
    { id: 'white', hex: '#FFFFFF', word: 'white' },
    { id: 'brown', hex: '#B07A4F', word: 'brown' }
  ];

  /* 自己搭的地方：背景是 js/blocks-draw.js 現場畫的（不是圖檔），name 只給讀螢幕用 */
  var PLACES = [
    { id: 'grass', name: '草地' },
    { id: 'candy', name: '粉紅天空' },
    { id: 'night', name: '星星夜晚' }
  ];

  function B(s, c, x, y) { return { s: s, c: c, x: x, y: y }; }

  var LEVELS = [
    // ---- 彩色影子：照著顏色填 ----
    { id: 'tower', name: '三色塔', ghost: 'color', bricks: [
      B('b2', 'pink', 5, 0), B('b2', 'blue', 5, 1), B('b2', 'yellow', 5, 2)
    ] },
    { id: 'stairs', name: '樓梯', ghost: 'color', bricks: [
      B('b3', 'red', 4, 0), B('b2', 'orange', 4, 1), B('b1', 'yellow', 4, 2)
    ] },
    { id: 'tree', name: '小樹', ghost: 'color', bricks: [
      B('b1', 'brown', 5, 0), B('b1', 'brown', 5, 1), B('b3', 'green', 4, 2), B('dome', 'green', 5, 3)
    ] },
    { id: 'house', name: '小房子', ghost: 'color', bricks: [
      B('b1', 'white', 4, 0), B('b1', 'brown', 5, 0), B('b2', 'white', 6, 0),
      B('b4', 'white', 4, 1),
      B('roofL', 'red', 4, 2), B('roofR', 'red', 6, 2)
    ] },
    // ---- 虛線框：位置有提示，顏色看小圖 ----
    { id: 'flower', name: '小花', ghost: 'line', bricks: [
      B('b1', 'green', 5, 0), B('b2', 'green', 5, 1), B('b3', 'pink', 4, 2),
      B('dome', 'pink', 4, 3), B('dome', 'yellow', 5, 3), B('dome', 'pink', 6, 3)
    ] },
    { id: 'robot', name: '機器人', ghost: 'line', bricks: [
      B('b1', 'blue', 4, 0), B('b1', 'blue', 6, 0), B('b3', 'blue', 4, 1),
      B('b4', 'purple', 3, 2), B('b1', 'white', 5, 3), B('dome', 'red', 5, 4)
    ] },
    { id: 'rocket', name: '火箭', ghost: 'line', bricks: [
      B('b1', 'red', 4, 0), B('b1', 'orange', 5, 0), B('b1', 'red', 6, 0),
      B('b3', 'white', 4, 1), B('b1', 'white', 5, 2), B('b1', 'blue', 5, 3), B('dome', 'red', 5, 4)
    ] },
    { id: 'gate', name: '城門', ghost: 'line', bricks: [
      B('b1', 'purple', 4, 0), B('b1', 'purple', 7, 0), B('b4', 'purple', 4, 1),
      B('b1', 'pink', 4, 2), B('b1', 'pink', 7, 2), B('dome', 'pink', 4, 3), B('dome', 'pink', 7, 3)
    ] },
    // ---- 只看小圖 ----
    { id: 'arch', name: '彩虹拱門', ghost: '', bricks: [
      B('b1', 'blue', 3, 0), B('b1', 'blue', 8, 0),
      B('b2', 'green', 3, 1), B('b2', 'green', 7, 1),
      B('b2', 'yellow', 4, 2), B('b2', 'yellow', 6, 2),
      B('b4', 'red', 4, 3)
    ] },
    { id: 'train', name: '小火車', ghost: '', bricks: [
      B('b4', 'red', 2, 0), B('b2', 'blue', 2, 1), B('b1', 'brown', 5, 1), B('b2', 'red', 2, 2),
      B('b3', 'yellow', 7, 0), B('dome', 'orange', 7, 1), B('dome', 'pink', 8, 1), B('dome', 'green', 9, 1)
    ] },
    { id: 'house2', name: '兩層樓', ghost: '', bricks: [
      B('b1', 'white', 4, 0), B('b1', 'brown', 5, 0), B('b2', 'white', 6, 0),
      B('b4', 'white', 4, 1),
      B('b1', 'white', 4, 2), B('b1', 'blue', 5, 2), B('b1', 'blue', 6, 2), B('b1', 'white', 7, 2),
      B('b4', 'white', 4, 3),
      B('roofL', 'blue', 4, 4), B('roofR', 'blue', 6, 4)
    ] },
    { id: 'castle', name: '公主城堡', ghost: '', bricks: [
      B('b3', 'pink', 3, 0), B('b2', 'brown', 6, 0), B('b3', 'pink', 8, 0),
      B('b4', 'pink', 3, 1), B('b4', 'pink', 7, 1),
      B('b1', 'purple', 3, 2), B('b2', 'white', 6, 2), B('b1', 'purple', 10, 2),
      B('b1', 'purple', 3, 3), B('b1', 'purple', 10, 3),
      B('dome', 'blue', 3, 4), B('dome', 'blue', 10, 4)
    ] }
  ];

  function color(id) {
    for (var i = 0; i < COLORS.length; i++) if (COLORS[i].id === id) return COLORS[i];
    return COLORS[0];
  }

  var api = { COLORS: COLORS, PLACES: PLACES, LEVELS: LEVELS, color: color };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.BlocksData = api;
})(typeof window !== 'undefined' ? window : this);
