/* 積木屋：從右邊盒子拿積木放到板子上，積木會往下掉、一層一層疊起來。
   兩種玩法共用同一個板面：
   - 自己搭：三個地方（草地、粉紅天空、星星夜晚），各自記住搭到哪裡；綠色勾勾＝搭好了，存進「我的作品」。
   - 照圖搭：12 關，上面一張小圖是要搭的樣子；搭得一模一樣（左右挪一點沒關係）就過關。

   跟其他頁一樣的硬規則：
   - 沒有計時、沒有分數、沒有失敗畫面、沒有確認對話框。全部清掉是一顆要按住的小垃圾桶。
   - 畫面下緣不放可以按的東西；盒子在右邊，直向也一樣。
   - 唸英文（顏色）只在 pointerup／click 裡呼叫（iOS 規定出聲要在手勢裡）。
   - 存檔是「格子座標」不是像素：直向、橫向、換裝置都還原成一樣。

   操作：
   - 盒子裡的積木點一下＝從板子中間上面掉下來；拖出來＝放在手指那一欄，放手就掉下去。
     拖到板子上時，會停在哪裡先用淡淡的影子畫出來。
   - 板子上的積木點一下＝跳一下、唸顏色；拖起來＝搬家（上面的會掉下來）；拖回盒子＝收掉。 */
(() => {
  'use strict';

  const St = window.BlocksState;
  const Draw = window.BlocksDraw;
  const Data = window.BlocksData;

  const selectScreen = document.getElementById('selectScreen');
  const gameScreen = document.getElementById('gameScreen');
  const freeGrid = document.getElementById('freeGrid');
  const levelGrid = document.getElementById('levelGrid');
  const board = document.getElementById('board');
  const canvas = document.getElementById('boardCanvas');
  const g = canvas.getContext('2d');
  const tray = document.getElementById('tray');
  const colorRow = document.getElementById('colorRow');
  const trayScroll = document.getElementById('trayScroll');
  const floater = document.getElementById('floater');
  const fg = floater.getContext('2d');
  const targetCard = document.getElementById('targetCard');
  const targetCanvas = document.getElementById('targetCanvas');

  const backBtn = document.getElementById('backBtn');
  const undoBtn = document.getElementById('undoBtn');
  const clearBtn = document.getElementById('clearBtn');
  const doneBtn = document.getElementById('doneBtn');
  const doneOverlay = document.getElementById('doneOverlay');
  const donePic = document.getElementById('donePic');
  const againBtn = document.getElementById('againBtn');
  const nextBtn = document.getElementById('nextBtn');

  const ARTWORK_MAX = 60;          // 跟著色頁、貼紙同一個上限，共用同一個 store
  const TAP_SLOP = 8;
  const CLEAR_HOLD_MS = 1000;
  const GRAVITY = 46;              // 層／秒²：從最上面掉到地面約 0.6 秒
  const HOP = 5.2;                 // 點一下跳起來的初速（層／秒）
  const VALID_COLORS = new Set(Data.COLORS.map((c) => c.id));
  const colorOf = (id) => Data.color(id).hex;

  /* 這一頁自己的圖示：一塊積木（完成畫面的「繼續搭」）。ui.js 載入時已經換完 data-ic，所以自己填。 */
  UI.icons.brick = '<rect x="3.5" y="10" width="17" height="9.5" rx="1.8"/><path d="M6.5 10V7h3.5v3M14 10V7h3.5v3"/>';

  const guideEl = document.getElementById('guide');
  const guide = (guideEl && guideEl.__uiGuide) || { set() {} };
  const LINE_PICK = '要ㄧㄠˋ 搭ㄉㄚ 什ㄕㄣˊ 麼˙ㄇㄜ';
  const LINE_FREE = '搭ㄉㄚ 積ㄐㄧ 木ㄇㄨˋ';
  const LINE_LEVEL = '照ㄓㄠˋ 著˙ㄓㄜ 搭ㄉㄚ';
  const said = { free: false, level: false };

  let mode = '';                   // 'free'｜'level'
  let place = null;                // 自己搭的地方（Data.PLACES 的一筆）
  let level = null;                // 照圖搭的那一關
  let bricks = [];                 // 板子上的積木，順序＝放上去的先後（上一步從尾巴收）
  let curColor = 'pink';
  let drag = null;                 // 正在拖的那一塊
  let preview = null;              // 拖到板子上時，會停在哪裡（淡淡的影子）
  let levelRec = { done: [], cur: '', bricks: [] };   // 照圖搭的存檔：過了哪幾關、最後一關搭到哪
  let celebrating = false;
  let finishing = false;
  let restored = Promise.resolve();

  /* ===== 存檔 =====
     key 用 'b:' 開頭，跟著色（v:／r:）、貼紙（s:）、甜點店（k:）不會撞。
     照圖搭全部 12 關只用一筆（'b:levels'），不要一關一筆：著色頁會在 progress 超過 40 筆時
     照 updatedAt 刪最舊的，一關一筆會把她過關的星星擠掉。updatedAt 一定要寫，理由同上。 */
  function save() {
    refreshTools();
    if (!window.KidsStore) return;
    if (mode === 'free' && place) {
      KidsStore.put('progress', { key: 'b:free:' + place.id, updatedAt: Date.now(), bricks: St.serialize(bricks) });
    } else if (mode === 'level' && level) {
      levelRec.cur = level.id;
      levelRec.bricks = St.serialize(bricks);
      saveLevels();
    }
  }
  function saveLevels() {
    if (!window.KidsStore) return;
    KidsStore.put('progress', {
      key: 'b:levels', updatedAt: Date.now(),
      done: levelRec.done.slice(), cur: levelRec.cur, bricks: levelRec.bricks
    });
  }

  function refreshTools() {
    const empty = bricks.length === 0;
    undoBtn.disabled = empty;
    clearBtn.classList.toggle('off', empty);
  }

  /* ===== 選擇畫面：上面「自己搭」三個地方，下面「照圖搭」12 關 ===== */
  const freeThumbs = new Map();
  const levelCards = new Map();

  function thumbCanvas() {
    const c = document.createElement('canvas');
    c.width = 480;
    c.height = 360;
    return c;
  }

  function paintFreeThumb(p, list) {
    const c = freeThumbs.get(p.id);
    if (!c) return;
    const tg = c.getContext('2d');
    tg.clearRect(0, 0, c.width, c.height);
    Draw.scene(tg, c.width / Draw.W, 0, 0, p.id, list, colorOf);
  }

  function paintLevelCard(lv) {
    const card = levelCards.get(lv.id);
    if (!card) return;
    card.classList.toggle('starred', levelRec.done.indexOf(lv.id) >= 0);
  }

  function buildSelect() {
    freeGrid.innerHTML = '';
    Data.PLACES.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pic-thumb';
      btn.setAttribute('aria-label', p.name);
      const c = thumbCanvas();
      c.className = 'scene';
      btn.appendChild(c);
      btn.addEventListener('click', () => { Sound.click(); openFree(p); });
      freeGrid.appendChild(btn);
      freeThumbs.set(p.id, c);
      paintFreeThumb(p, []);
      if (window.KidsStore) {
        KidsStore.get('progress', 'b:free:' + p.id).then((rec) => {
          if (rec) paintFreeThumb(p, St.deserialize(rec.bricks, VALID_COLORS));
        });
      }
    });

    levelGrid.innerHTML = '';
    Data.LEVELS.forEach((lv) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pic-thumb lv';
      btn.setAttribute('aria-label', lv.name);
      const c = thumbCanvas();
      c.className = 'scene';
      const tg = c.getContext('2d');
      tg.fillStyle = '#F4F1FA';
      tg.fillRect(0, 0, c.width, c.height);
      Draw.figure(tg, c.width, c.height, lv.bricks, colorOf, 0.12);
      btn.appendChild(c);
      btn.addEventListener('click', () => { Sound.click(); openLevel(lv); });
      levelGrid.appendChild(btn);
      levelCards.set(lv.id, btn);
    });
  }

  function showSelect() {
    if (mode === 'free' && place) paintFreeThumb(place, bricks);
    Data.LEVELS.forEach(paintLevelCard);
    mode = '';
    selectScreen.hidden = false;
    gameScreen.hidden = true;
    doneOverlay.hidden = true;
    backBtn.hidden = true;
    clearBtn.hidden = true;
    targetCard.hidden = true;
    document.body.classList.remove('playing');
    guide.set(LINE_PICK);
    if (window.Speech) Speech.cancel();
  }

  function enterGame(line, key) {
    selectScreen.hidden = true;
    gameScreen.hidden = false;
    doneOverlay.hidden = true;
    backBtn.hidden = false;
    clearBtn.hidden = false;
    document.body.classList.add('playing');
    // 第一次進來小熊唸一次（這一下是她點卡片的手勢，iPad 才准出聲）；之後想聽再點泡泡
    guide.set(line, !said[key]);
    said[key] = true;
    bricks = [];
    preview = null;
    celebrating = false;
    buildTray();
    refreshTools();
    resize();
  }

  function openFree(p) {
    mode = 'free';
    place = p;
    level = null;
    doneBtn.hidden = false;
    targetCard.hidden = true;
    board.setAttribute('aria-label', p.name);
    enterGame(LINE_FREE, 'free');
    restored = Promise.resolve();
    if (window.KidsStore) {
      restored = KidsStore.get('progress', 'b:free:' + p.id).then((rec) => {
        if (!rec || mode !== 'free' || place !== p) return;
        bricks = St.deserialize(rec.bricks, VALID_COLORS);
        refreshTools();
        render();
      });
    }
  }

  function openLevel(lv) {
    mode = 'level';
    level = lv;
    place = null;
    doneBtn.hidden = true;          // 照圖搭不用按完成：搭對了自己會過關
    targetCard.hidden = false;
    board.setAttribute('aria-label', lv.name);
    enterGame(LINE_LEVEL, 'level');
    paintTarget();
    // 上次搭到一半的是這一關就接著搭
    if (levelRec.cur === lv.id && levelRec.bricks && levelRec.bricks.length) {
      bricks = St.deserialize(levelRec.bricks, VALID_COLORS);
      refreshTools();
      render();
    } else {
      levelRec.cur = lv.id;
      levelRec.bricks = [];
    }
  }

  /* 上方那張「照這樣搭」的小圖（平的，不能按） */
  function paintTarget() {
    const r = targetCanvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    targetCanvas.width = Math.max(1, Math.round((r.width || 150) * dpr));
    targetCanvas.height = Math.max(1, Math.round((r.height || 96) * dpr));
    const tg = targetCanvas.getContext('2d');
    tg.clearRect(0, 0, targetCanvas.width, targetCanvas.height);
    if (level) Draw.figure(tg, targetCanvas.width, targetCanvas.height, level.bricks, colorOf, 0.08);
  }

  /* ===== 右邊的盒子：顏色＋形狀 ===== */
  function buildTray() {
    colorRow.innerHTML = '';
    Data.COLORS.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn sm swatch' + (c.id === curColor ? ' sel' : '');
      b.dataset.color = c.id;
      b.setAttribute('aria-label', c.word);
      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.style.background = c.hex;
      dot.style.borderColor = c.id === 'white' ? '#B9B2D3' : Draw.shade(c.hex, -0.32);
      b.appendChild(dot);
      b.addEventListener('click', () => {
        Sound.click();
        if (window.Speech) Speech.say(c.word);
        curColor = c.id;
        colorRow.querySelectorAll('.swatch').forEach((x) => x.classList.toggle('sel', x.dataset.color === c.id));
        paintTrayItems();
      });
      colorRow.appendChild(b);
    });
    trayScroll.innerHTML = '';
    St.SHAPE_ORDER.forEach((s) => {
      const cell = document.createElement('div');
      cell.className = 'tray-item' + (St.width(s) >= 3 ? ' wide' : '');
      cell.dataset.shape = s;
      const c = document.createElement('canvas');
      cell.appendChild(c);
      cell.addEventListener('pointerdown', (e) => startFromTray(e, s));
      trayScroll.appendChild(cell);
    });
    requestAnimationFrame(paintTrayItems);
  }

  function paintTrayItems() {
    const dpr = window.devicePixelRatio || 1;
    trayScroll.querySelectorAll('.tray-item').forEach((cell) => {
      const c = cell.querySelector('canvas');
      const r = c.getBoundingClientRect();
      if (!r.width) return;
      c.width = Math.round(r.width * dpr);
      c.height = Math.round(r.height * dpr);
      const tg = c.getContext('2d');
      tg.clearRect(0, 0, c.width, c.height);
      // 每格用同一個比例畫（不是各自撐滿）：她看得出 1 格、2 格、4 格哪個長
      const u = Math.min(c.width / 4.4, c.height / 1.6);
      const w = St.width(cell.dataset.shape);
      const ox = (c.width - w * u) / 2;
      const oy = (c.height - (Draw.ROW_H - Draw.STUD_H) * u) / 2 - Draw.rowTop(0) * u;
      Draw.brick(tg, u, ox, oy, { s: cell.dataset.shape, c: curColor, x: 0, y: 0 }, colorOf(curColor));
    });
  }

  /* ===== 板面：大小、畫、動畫 ===== */
  let unitCss = 1;                 // 一單位幾個 CSS px

  function resize() {
    if (gameScreen.hidden) return;
    const r = board.getBoundingClientRect();
    if (!r.width) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    unitCss = r.width / Draw.W;
    render();
    if (mode === 'level') paintTarget();
    paintTrayItems();
  }
  if (window.ResizeObserver) new ResizeObserver(resize).observe(board);
  window.addEventListener('resize', resize);

  function render() {
    if (gameScreen.hidden) return;
    const u = canvas.width / Draw.W;
    g.clearRect(0, 0, canvas.width, canvas.height);
    const bg = mode === 'free' && place ? place.id : 'plain';
    const opt = mode === 'level' && level && level.ghost ? { ghost: level.ghost, target: level.bricks } : null;
    Draw.scene(g, u, 0, 0, bg, bricks, colorOf, opt);
    if (preview) Draw.brick(g, u, 0, 0, preview, colorOf(preview.c), { alpha: 0.35 });
  }

  let animating = false;
  let lastT = 0;
  function kick() {
    if (animating) return;
    animating = true;
    lastT = performance.now();
    requestAnimationFrame(step);
  }
  function step(t) {
    const dt = Math.min(0.05, (t - lastT) / 1000);
    lastT = t;
    let busy = false;
    let landed = false;
    bricks.forEach((b) => {
      if (typeof b.ay !== 'number' || (b.ay === b.y && !b.v)) return;
      b.v = (b.v || 0) + GRAVITY * dt;
      b.ay -= b.v * dt;
      if (b.ay <= b.y) {
        if (b.v > 3) landed = true;
        b.ay = b.y;
        b.v = 0;
      } else {
        busy = true;
      }
    });
    if (landed) Sound.snap();
    render();
    if (busy) { requestAnimationFrame(step); return; }
    animating = false;
    checkLevel();
  }

  /* ===== 照圖搭：搭對了就過關 ===== */
  function checkLevel() {
    if (mode !== 'level' || !level || celebrating || drag) return;
    if (!St.matches(bricks, level.bricks)) return;
    celebrating = true;
    const lv = level;
    if (levelRec.done.indexOf(lv.id) < 0) levelRec.done.push(lv.id);
    levelRec.cur = '';
    levelRec.bricks = [];
    saveLevels();
    setTimeout(() => {
      if (level !== lv || gameScreen.hidden) return;
      showDone(compose());
    }, 350);
  }

  /* ===== 放上去、拿起來 ===== */
  function addBrick(s, c, x, fromRow) {
    const xx = St.clampX(s, x);
    if (!St.fits(bricks, s, xx)) return null;
    const b = { s: s, c: c, x: xx, y: St.restRow(bricks, s, xx) };
    b.ay = Math.max(b.y, typeof fromRow === 'number' ? fromRow : b.y);
    b.v = 0;
    bricks.push(b);
    save();
    kick();
    return b;
  }

  /* 點一下盒子裡的積木：從板子正中間上面掉下來。中間滿了就找最近放得下的那一欄。 */
  function placeFromTap(s) {
    const w = St.width(s);
    const mid = Math.round((St.COLS - w) / 2);
    for (let d = 0; d <= St.COLS; d++) {
      for (const x of [mid - d, mid + d]) {
        if (x < 0 || x > St.COLS - w) continue;
        if (St.fits(bricks, s, x)) return addBrick(s, curColor, x, St.ROWS + 0.4);
      }
    }
    return null;
  }

  function removeBrick(b) {
    const i = bricks.indexOf(b);
    if (i >= 0) bricks.splice(i, 1);
    bricks.forEach((o) => { if (typeof o.ay !== 'number') o.ay = o.y; });
    St.settle(bricks);   // 改的是 y；ay 還停在原來的地方，動畫會把它們一塊塊掉下來
    kick();
  }

  function sayColor(c) {
    if (window.Speech) Speech.say(Data.color(c).word);
  }

  /* 手指在板面上的哪裡（單位） */
  function toUnits(cx, cy) {
    const r = board.getBoundingClientRect();
    return {
      x: (cx - r.left) / r.width * Draw.W,
      y: (cy - r.top) / r.height * Draw.H,
      inBoard: cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom
    };
  }
  function overTray(cx, cy) {
    const r = tray.getBoundingClientRect();
    return cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom;
  }

  function hitBrick(ux, uy) {
    const list = bricks.slice().sort((a, b) => (b.ay ?? b.y) - (a.ay ?? a.y));
    for (const b of list) {
      const t = Draw.rowTop(b.ay ?? b.y);
      if (ux >= b.x && ux <= b.x + St.width(b.s) && uy >= t - Draw.STUD_H && uy <= t + Draw.ROW_H) return b;
    }
    return null;
  }

  /* 拖著走的那一塊：畫在一張蓋在最上面的小 canvas 上，跟板面同樣大小 */
  function showFloater(s, c) {
    const dpr = window.devicePixelRatio || 1;
    const wCss = St.width(s) * unitCss;
    const hCss = (Draw.ROW_H + Draw.STUD_H + 0.1) * unitCss;
    floater.style.width = wCss + 'px';
    floater.style.height = hCss + 'px';
    floater.width = Math.round(wCss * dpr);
    floater.height = Math.round(hCss * dpr);
    const u = unitCss * dpr;
    fg.clearRect(0, 0, floater.width, floater.height);
    Draw.brick(fg, u, 0, 0, { s: s, c: c, x: 0, y: 0 }, colorOf(c), { top: Draw.STUD_H });
    floater.hidden = false;
  }
  function moveFloater(cx, cy) {
    floater.style.left = (cx - drag.offX * unitCss) + 'px';
    floater.style.top = (cy - (drag.offY + Draw.STUD_H) * unitCss) + 'px';
  }

  function updatePreview(cx, cy) {
    const p = toUnits(cx, cy);
    preview = null;
    if (p.inBoard) {
      const x = St.clampX(drag.s, p.x - drag.offX);
      if (St.fits(bricks, drag.s, x)) preview = { s: drag.s, c: drag.c, x: x, y: St.restRow(bricks, drag.s, x) };
    }
    tray.classList.toggle('drop', drag.fromBoard && overTray(cx, cy));
    render();
  }

  /* 放手：在盒子上＝收掉；在板子上＝放在那一欄掉下去；
     其他地方：從盒子拿的就算了，從板子拿起來的放回最近的那一欄（不會因為手滑出去就不見） */
  function drop(cx, cy) {
    const p = toUnits(cx, cy);
    const d = drag;
    drag = null;
    preview = null;
    floater.hidden = true;
    tray.classList.remove('drop');
    if (d.fromBoard && overTray(cx, cy)) {
      Sound.click();
      save();
      render();
      checkLevel();
      return;
    }
    if (!p.inBoard && !d.fromBoard) { render(); return; }
    const x = St.clampX(d.s, p.x - d.offX);
    const b = addBrick(d.s, d.c, x, Draw.rowFromTop(p.y - d.offY));
    if (b) {
      Sound.pop();
      sayColor(d.c);
    } else {
      save();
      render();
    }
  }

  function startFromTray(e, s) {
    if (e.button !== undefined && e.button !== 0) return;
    if (drag) return;
    e.preventDefault();
    const cell = e.currentTarget;
    try { cell.setPointerCapture(e.pointerId); } catch (err) { /* 舊瀏覽器沒有就算了 */ }
    cell.classList.add('pressed');

    /* 上下滑＝捲盒子、往旁邊拖＝拖積木（跟貼紙頁同一套：iPad Safari 不吃 touch-action: pan-y，方向自己判斷） */
    const LOCK_PX = 8;
    const x0 = e.clientX, y0 = e.clientY;
    const st0 = trayScroll.scrollTop;
    let how = '';
    const move = (ev) => {
      const dx = ev.clientX - x0, dy = ev.clientY - y0;
      if (!how) {
        if (Math.abs(dx) + Math.abs(dy) < LOCK_PX) return;
        how = Math.abs(dy) > Math.abs(dx) * 1.2 && trayScroll.scrollHeight > trayScroll.clientHeight + 4 ? 'scroll' : 'drag';
        cell.classList.remove('pressed');
        if (how === 'drag') {
          drag = { s: s, c: curColor, offX: St.width(s) / 2, offY: Draw.ROW_H / 2, fromBoard: false };
          showFloater(s, curColor);
        }
      }
      if (how === 'scroll') { trayScroll.scrollTop = st0 - dy; return; }
      moveFloater(ev.clientX, ev.clientY);
      updatePreview(ev.clientX, ev.clientY);
    };
    const up = (ev) => {
      cell.removeEventListener('pointermove', move);
      cell.removeEventListener('pointerup', up);
      cell.removeEventListener('pointercancel', up);
      cell.classList.remove('pressed');
      if (how === 'scroll') return;
      if (how === '') {
        if (ev.type === 'pointercancel') return;
        if (placeFromTap(s)) { Sound.pop(); sayColor(curColor); }
        return;
      }
      if (ev.type === 'pointercancel') {
        drag = null; preview = null; floater.hidden = true; render();
        return;
      }
      drop(ev.clientX, ev.clientY);
    };
    cell.addEventListener('pointermove', move);
    cell.addEventListener('pointerup', up);
    cell.addEventListener('pointercancel', up);
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (drag || celebrating) return;
    const p = toUnits(e.clientX, e.clientY);
    const b = hitBrick(p.x, p.y);
    if (!b) return;
    e.preventDefault();
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* 略過 */ }
    const x0 = e.clientX, y0 = e.clientY;
    let lifted = false;
    const offX = p.x - b.x;
    const offY = p.y - Draw.rowTop(b.ay ?? b.y);
    const move = (ev) => {
      if (!lifted) {
        if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < TAP_SLOP) return;
        lifted = true;
        drag = { s: b.s, c: b.c, offX: offX, offY: offY, fromBoard: true };
        removeBrick(b);
        showFloater(b.s, b.c);
      }
      moveFloater(ev.clientX, ev.clientY);
      updatePreview(ev.clientX, ev.clientY);
    };
    const up = (ev) => {
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
      if (!lifted) {
        if (ev.type === 'pointercancel') return;
        // 點一下：跳一下、唸顏色
        b.ay = b.ay ?? b.y;
        b.v = -HOP;
        b.ay = b.y + 0.001;
        Sound.click();
        sayColor(b.c);
        kick();
        return;
      }
      drop(ev.clientX, ev.clientY);
    };
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
  });

  /* ===== 工具 ===== */
  backBtn.addEventListener('click', () => { Sound.click(); showSelect(); });

  undoBtn.addEventListener('click', () => {
    Sound.click();
    if (!bricks.length || celebrating) return;
    removeBrick(bricks[bricks.length - 1]);
    save();
  });

  function clearAll() {
    if (!bricks.length || celebrating) return;
    Sound.click();
    bricks = [];
    save();
    render();
  }
  UI.hold(clearBtn, CLEAR_HOLD_MS, clearAll);

  /* ===== 合成 PNG：跟板面同一套畫法，不用載任何圖，所以不會有 iPad SVG 畫成空白的問題 ===== */
  const OUT_W = 1600;
  const OUT_H = 1200;
  function compose() {
    const c = document.createElement('canvas');
    c.width = OUT_W;
    c.height = OUT_H;
    const cg = c.getContext('2d');
    const list = bricks.map((b) => ({ s: b.s, c: b.c, x: b.x, y: b.y }));
    let u = OUT_W / Draw.W;
    let ox = 0;
    let oy = 0;
    /* 搭的東西常常只佔板子中間一小塊：鏡頭拉近對準它（最多 2.2 倍），地面還是貼著下緣，
       左右不露出板子外面。搭滿整片的時候倍數就是 1，等於整塊板子。 */
    if (list.length) {
      let minX = Infinity, maxX = -Infinity, top = 0;
      list.forEach((b) => {
        minX = Math.min(minX, b.x);
        maxX = Math.max(maxX, b.x + St.width(b.s));
        top = Math.max(top, b.y + 1);
      });
      const zW = (Draw.W * 0.6) / (maxX - minX);
      const zH = Draw.H / (Draw.GROUND + top * Draw.ROW_H + 0.8);
      const z = Math.max(1, Math.min(2.2, zW, zH));
      u = OUT_W / Draw.W * z;
      ox = OUT_W / 2 - (minX + maxX) / 2 * u;
      ox = Math.min(0, Math.max(OUT_W - Draw.W * u, ox));
      oy = OUT_H - Draw.H * u;
    }
    Draw.scene(cg, u, ox, oy, mode === 'free' && place ? place.id : 'plain', list, colorOf);
    return c.toDataURL('image/png');
  }

  /* 收一張作品：記錄形狀跟著色頁、貼紙頁一模一樣（著色頁的「我的作品」直接讀） */
  function addArtwork(dataUrl) {
    if (!window.KidsStore) return Promise.resolve();
    const name = (place ? place.name : '') + '積木';
    return KidsStore.estimate().then((est) => {
      if (!est || !est.quota || !(est.usage / est.quota > 0.8)) return;
      const keep = Math.max(1, ARTWORK_MAX - 5);
      return KidsStore.all('artworks').then((list) => Promise.all(
        sortArtworks(list).slice(keep).map((a) => KidsStore.del('artworks', a.id))
      ));
    }).then(() => KidsStore.put('artworks', {
      name: name, png: dataUrl, w: OUT_W, h: OUT_H, createdAt: Date.now()
    })).then(() => KidsStore.all('artworks')).then((list) => {
      sortArtworks(list).slice(ARTWORK_MAX).forEach((a) => KidsStore.del('artworks', a.id));
    });
  }
  function sortArtworks(list) {
    return list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0) || (b.id || 0) - (a.id || 0));
  }

  /* ===== 完成畫面 =====
     自己搭：[繼續搭這個][換一個]；照圖搭：[選別關][下一關]（最後一關的「下一關」回選關畫面） */
  function showDone(src) {
    donePic.src = src;
    if (mode === 'free') {
      againBtn.innerHTML = UI.icon('brick');
      againBtn.setAttribute('aria-label', '繼續搭');
      nextBtn.innerHTML = UI.icon('grid');
      nextBtn.setAttribute('aria-label', '換一個');
    } else {
      againBtn.innerHTML = UI.icon('grid');
      againBtn.setAttribute('aria-label', '選別關');
      const last = Data.LEVELS.indexOf(level) === Data.LEVELS.length - 1;
      nextBtn.innerHTML = UI.icon(last ? 'grid' : 'next');
      nextBtn.setAttribute('aria-label', last ? '選別關' : '下一關');
    }
    doneOverlay.hidden = false;
    backBtn.hidden = true;
    Sound.win();
    launchConfetti();
  }

  doneBtn.addEventListener('click', () => {
    Sound.click();
    if (mode !== 'free' || !place || finishing) return;
    finishing = true;
    const p = place;
    restored.then(() => {
      if (place !== p || gameScreen.hidden) return;
      const url = compose();
      showDone(url);
      return addArtwork(url);
    }).catch(() => { /* 收作品失敗不吵她 */ }).then(() => { finishing = false; });
  });

  againBtn.addEventListener('click', () => {
    Sound.click();
    if (mode === 'free') {
      doneOverlay.hidden = true;
      backBtn.hidden = false;
    } else {
      showSelect();
    }
  });
  nextBtn.addEventListener('click', () => {
    Sound.click();
    if (mode === 'level') {
      const i = Data.LEVELS.indexOf(level);
      if (i >= 0 && i < Data.LEVELS.length - 1) { openLevel(Data.LEVELS[i + 1]); return; }
    }
    showSelect();
  });

  /* --- 彩帶（跟拼圖、貼紙同一套） --- */
  const confetti = document.getElementById('confettiCanvas');
  const cctx = confetti.getContext('2d');
  function launchConfetti() {
    confetti.width = window.innerWidth;
    confetti.height = window.innerHeight;
    const colors = ['#FF5C5C', '#FFD84D', '#22C3B6', '#9A7BF5', '#FFA228', '#4AA8EE', '#FF7FB0'];
    const parts = [];
    for (let i = 0; i < 130; i++) {
      parts.push({
        x: Math.random() * confetti.width,
        y: -20 - Math.random() * confetti.height * 0.5,
        w: 8 + Math.random() * 8,
        h: 6 + Math.random() * 6,
        vy: 2 + Math.random() * 3.5,
        vx: (Math.random() - 0.5) * 2,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.2,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    const start = performance.now();
    function frame(t) {
      cctx.clearRect(0, 0, confetti.width, confetti.height);
      parts.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        cctx.save();
        cctx.translate(p.x, p.y);
        cctx.rotate(p.rot);
        cctx.fillStyle = p.color;
        cctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        cctx.restore();
      });
      if (t - start < 3500) requestAnimationFrame(frame);
      else cctx.clearRect(0, 0, confetti.width, confetti.height);
    }
    requestAnimationFrame(frame);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && mode) save();
  });

  buildSelect();
  showSelect();
  if (window.KidsStore) {
    KidsStore.get('progress', 'b:levels').then((rec) => {
      if (!rec) return;
      levelRec = {
        done: Array.isArray(rec.done) ? rec.done.filter((id) => Data.LEVELS.some((l) => l.id === id)) : [],
        cur: typeof rec.cur === 'string' ? rec.cur : '',
        bricks: Array.isArray(rec.bricks) ? rec.bricks : []
      };
      Data.LEVELS.forEach(paintLevelCard);
    });
  }
})();
