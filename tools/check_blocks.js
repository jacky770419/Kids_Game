#!/usr/bin/env node
/* 積木屋的純邏輯檢查（零依賴，Node 直跑）：node tools/check_blocks.js → 全綠 exit 0。

   A. 每一關的目標都照規則搭得出來（放下去不會再掉、沒有重疊、在板子裡），顏色都認得
   B. 往下掉：放在空地上落地、疊在別塊上面、伸出去一截也站得住
   C. 抽掉底下那塊，上面的掉下來（包括一塊踩在兩根柱子上、抽掉一根還站得住）
   D. 比對：左右平移算對、上下不行、多一塊不行、換顏色不行、兩塊 1 格＝一塊 2 格
   E. 存檔往返：壞資料丟掉、重疊與懸空自動修好、超出板子的夾回來 */
'use strict';

const St = require('../js/blocks-state.js');
const Data = require('../js/blocks-data.js');

let failures = 0;
function ok(cond, msg) {
  if (cond) return;
  failures++;
  console.log('  ✗ ' + msg);
}
const B = (s, c, x, y) => ({ s, c, x, y });

// ---- A. 關卡資料 ----
const colorIds = new Set(Data.COLORS.map((c) => c.id));
const ids = new Set();
Data.LEVELS.forEach((lv) => {
  ok(!ids.has(lv.id), '關卡 id 重複：' + lv.id);
  ids.add(lv.id);
  ok(['color', 'line', ''].includes(lv.ghost), lv.id + ' 的 ghost 不認得：' + lv.ghost);
  ok(St.isStable(lv.bricks), lv.id + ' 照規則搭不出來（會掉、重疊或超出板子）');
  lv.bricks.forEach((b) => {
    ok(St.isShape(b.s), lv.id + ' 有不認得的形狀 ' + b.s);
    ok(colorIds.has(b.c), lv.id + ' 有不認得的顏色 ' + b.c);
  });
});
// 照塊數排（越後面越大）
for (let i = 1; i < Data.LEVELS.length; i++) {
  ok(Data.LEVELS[i].bricks.length >= Data.LEVELS[i - 1].bricks.length,
    '關卡沒有照塊數排：' + Data.LEVELS[i - 1].id + ' → ' + Data.LEVELS[i].id);
}

// ---- B. 往下掉 ----
{
  const list = [];
  ok(St.restRow(list, 'b2', 3) === 0, '空地上應該落在第 0 層');
  list.push(B('b2', 'red', 3, 0));
  ok(St.restRow(list, 'b1', 4) === 1, '疊在 b2 上面應該是第 1 層');
  ok(St.restRow(list, 'b3', 4) === 1, 'b3 只踩到一格也站得住（第 1 層）');
  ok(St.restRow(list, 'b1', 6) === 0, '旁邊沒東西的欄應該落地');
  ok(St.clampX('b4', 11) === 8 && St.clampX('b4', -3) === 0, 'clampX 沒把 b4 夾進板子');
  const tall = [];
  for (let y = 0; y < St.ROWS; y++) tall.push(B('b1', 'red', 0, y));
  ok(!St.fits(tall, 'b1', 0), '滿到頂的那一欄不應該放得下');
  ok(St.fits(tall, 'b1', 1), '旁邊那一欄應該放得下');
}

// ---- C. 抽掉之後掉下來 ----
{
  const a = B('b1', 'red', 2, 0), b = B('b1', 'red', 2, 1), c = B('b1', 'red', 2, 2);
  const list = [a, b, c];
  list.splice(list.indexOf(a), 1);
  const moved = St.settle(list);
  ok(b.y === 0 && c.y === 1, '抽掉最底下，上面兩塊應該各掉一層（' + b.y + ',' + c.y + '）');
  ok(moved.length === 2, 'settle 應該回報兩塊有掉');

  const l = B('b1', 'red', 0, 0), r = B('b1', 'red', 3, 0), top = B('b4', 'blue', 0, 1);
  const bridge = [l, r, top];
  bridge.splice(bridge.indexOf(l), 1);
  St.settle(bridge);
  ok(top.y === 1, '橋抽掉一根柱子還踩著另一根，應該站得住');
  bridge.splice(bridge.indexOf(r), 1);
  St.settle(bridge);
  ok(top.y === 0, '兩根都抽掉，橋應該落地');
}

// ---- D. 比對 ----
{
  const target = [B('b2', 'pink', 5, 0), B('b2', 'blue', 5, 1)];
  ok(St.matches([B('b2', 'pink', 1, 0), B('b2', 'blue', 1, 1)], target), '左右平移應該算對');
  ok(!St.matches([B('b2', 'pink', 5, 1), B('b2', 'blue', 5, 2)], target), '上下移不應該算對');
  ok(!St.matches([B('b2', 'pink', 5, 0), B('b2', 'blue', 5, 1), B('b1', 'red', 0, 0)], target), '多一塊不應該算對');
  ok(!St.matches([B('b2', 'red', 5, 0), B('b2', 'blue', 5, 1)], target), '換顏色不應該算對');
  ok(St.matches([B('b1', 'pink', 5, 0), B('b1', 'pink', 6, 0), B('b2', 'blue', 5, 1)], target), '兩塊 1 格應該等於一塊 2 格');
  ok(!St.matches([], target), '空的不應該算對');
  ok(!St.matches([B('b2', 'red', 4, 0)], [B('roofL', 'red', 4, 0)]), '屋頂跟方塊不應該算一樣');
  Data.LEVELS.forEach((lv) => {
    const shifted = lv.bricks.map((b) => B(b.s, b.c, b.x, b.y));
    ok(St.matches(shifted, lv.bricks), lv.id + ' 照原樣搭應該過關');
  });
}

// ---- E. 存檔往返 ----
{
  const valid = colorIds;
  const out = St.deserialize([
    B('b2', 'pink', 3, 0), { s: 'zzz', c: 'pink', x: 0, y: 0 }, B('b1', 'nope', 0, 0), null, 'x',
    B('b1', 'blue', 3, 5),          // 懸空 → 掉到 b2 上面
    B('b1', 'red', 3, 0),           // 跟 b2 重疊 → 往上放
    B('b4', 'green', 20, 0)         // 超出右邊 → 夾回來
  ], valid);
  ok(out.length === 4, '應該留下 4 塊（' + out.length + '）');
  const sig = St.signature(out);
  ok(St.isStable(out), '讀回來的應該站得住');
  ok(out.some((b) => b.s === 'b4' && b.x === 8), 'b4 應該被夾到 x=8');
  ok(St.signature(St.deserialize(St.serialize(out), valid)) === sig, '存了再讀應該一樣');
  ok(St.deserialize('壞掉', valid).length === 0, '不是陣列應該回空的');
}

if (failures) {
  console.log('check_blocks：' + failures + ' 項失敗');
  process.exit(1);
}
console.log('check_blocks：全部通過（' + Data.LEVELS.length + ' 關）');
