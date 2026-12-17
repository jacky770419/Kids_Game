#!/usr/bin/env node
/* 離線可玩性的對帳測試（零依賴，Node 直跑）。
   為什麼要這支：service worker 的 PRECACHE 是一份「手抄的清單」，
   而真正會被載入的資產散在六個 HTML、幾支資料檔與 JSON 裡。
   兩邊只要有一邊改了、另一邊忘了跟，離線就會缺圖缺音，而且在有網路的
   開發機上完全看不出來——所以用機器做雙向對帳，不靠人眼。

   檢查項目：
     A. PRECACHE 裡的每個路徑，磁碟上都要真的存在
     B. 掃描到的每個執行期資產，都要在 PRECACHE 裡
     C. 六個 HTML 不得再外連 fonts.googleapis.com（外連＝離線就沒字型）
     D. 六個 HTML 都要註冊 service worker

   跑法：node tools/check_precache.js  → 全綠 exit 0，任一項失敗 exit 1。 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const HTML_PAGES = ['index.html', 'coloring.html', 'puzzle.html', 'words.html', 'stickers.html', 'cake.html', 'story.html', 'logic.html', 'blocks.html'];

const problems = [];   // 逐筆缺漏，最後一次印出
function fail(msg) { problems.push(msg); }

function readFile(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function exists(rel) {
  try { return fs.statSync(path.join(ROOT, rel)).isFile(); } catch (e) { return false; }
}

/* 把 JS/CSS 的註解剝掉再抽路徑。
   為什麼：pictures-data.js 的檔頭註解裡就有一個範例路徑
   assets/pictures/family.jpg，那個檔並不存在；不剝註解會製造假紅燈。 */
function stripComments(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, '')          // 區塊註解
    .replace(/(^|[\s;{}])\/\/[^\n]*/g, '$1');  // 行註解（前面要求空白或標點，避免砍到 https://）
}

/* 把相對於某個檔案的路徑，正規化成相對於 repo 根目錄的路徑 */
function resolveFrom(baseDir, href) {
  const abs = path.resolve(ROOT, baseDir, href);
  return path.relative(ROOT, abs).split(path.sep).join('/');
}

// ---------- 1. 抽出 sw.js 的 PRECACHE ----------

let precache = null;
if (!exists('sw.js')) {
  fail('sw.js 不存在（service worker 還沒建立，離線完全不成立）');
} else {
  const swSrc = readFile('sw.js');
  const m = swSrc.match(/const\s+PRECACHE\s*=\s*\[([\s\S]*?)\]\s*;/);
  if (!m) {
    fail('sw.js 裡找不到 `const PRECACHE = [ ... ];` 陣列');
  } else {
    const body = stripComments(m[1]);
    precache = (body.match(/['"]([^'"]+)['"]/g) || []).map(s => s.slice(1, -1));
    if (precache.length === 0) fail('sw.js 的 PRECACHE 是空陣列');
  }
}

// ---------- 2. 掃描真正會被載入的資產 ----------

const needed = new Map();   // 路徑 → 是誰要用它（出問題時好回溯）
function need(p, why) {
  if (!p || /^(https?:)?\/\//.test(p) || p.startsWith('data:')) return;
  const clean = p.split('#')[0].split('?')[0];
  if (!clean) return;
  if (!needed.has(clean)) needed.set(clean, why);
}

// 2a. 六個 HTML 本身，以及它們的 <script src> 與本地 <link href>
for (const page of HTML_PAGES) {
  need(page, 'HTML 頁面本身');
  const html = readFile(page);
  for (const mm of html.matchAll(/<script[^>]+src=["']([^"']+)["']/gi)) need(mm[1], page + ' 的 <script>');
  for (const mm of html.matchAll(/<link[^>]+href=["']([^"']+)["']/gi)) need(mm[1], page + ' 的 <link>');
}

// 2b. 拼圖、點陣線稿（場景、動物、公主城堡）、蛋糕店客人的資料檔
for (const [file, why] of [['js/pictures-data.js', '拼圖圖片'], ['js/lineart-scenes.js', '場景線稿'], ['js/lineart-animals.js', '動物線稿'], ['js/lineart-fantasy.js', '公主城堡線稿'], ['js/lineart-data.js', '公主城堡線稿'], ['js/lineart-stories.js', '故事書角色線稿'], ['js/cake-data.js', '蛋糕店客人']]) {
  const src = stripComments(readFile(file));
  for (const mm of src.matchAll(/src\s*:\s*['"]([^'"]+)['"]/g)) need(mm[1], why);
}

// 2b-2. 故事書：分鏡資料裡的背景與角色圖、錄音產生的每頁音檔（都是完整路徑字面）
for (const [file, why] of [['js/story-data.js', '故事書的圖'], ['js/story-script.js', '故事書的配音']]) {
  const src = stripComments(readFile(file));
  for (const mm of src.matchAll(/['"](assets\/[^'"]+\.(?:png|jpg|mp3|svg))['"]/g)) need(mm[1], why);
}

// 2b-3. 動動腦：外殼與小屋程式裡的圖、已錄好的題目語音清單（js/logic-audio.js），都是完整路徑字面
for (const file of fs.readdirSync(path.join(ROOT, 'js')).filter((f) => /^logic.*\.js$/.test(f))) {
  const src = stripComments(readFile('js/' + file));
  for (const mm of src.matchAll(/['"](assets\/[^'"]+\.(?:png|jpg|mp3|svg))['"]/g)) need(mm[1], '動動腦（js/' + file + '）');
}

// 2c. words.json 的單字圖
{
  const words = JSON.parse(readFile('assets/data/words.json'));
  const walk = (node) => {
    if (Array.isArray(node)) node.forEach(walk);
    else if (node && typeof node === 'object') {
      if (typeof node.image === 'string') need(node.image, '單字卡圖片');
      Object.values(node).forEach(walk);
    }
  };
  walk(words);
}

// 2d. 背景音樂與音效（都是執行期才 fetch／new Audio，靜態掃描抓不到，靠路徑字面）
{
  const music = stripComments(readFile('js/music.js'));
  for (const mm of music.matchAll(/['"](assets\/music\/[^'"]+)['"]/g)) need(mm[1], '背景音樂');
  const sound = stripComments(readFile('js/sound.js'));
  for (const mm of sound.matchAll(/['"](assets\/sfx\/[^'"]+)['"]/g)) need(mm[1], '音效');
}

// 2e. manifest 的圖示（manifest 自己也要進快取）
{
  need('manifest.json', 'PWA manifest');
  const mf = JSON.parse(readFile('manifest.json'));
  (mf.icons || []).forEach(i => need(i.src, 'manifest 圖示'));
}

// 2f. CSS 裡的 url(...)（字型就是走這裡進來的）
{
  /* 新版一頁一支 CSS：HTML 掛了哪幾支就掃哪幾支（上面 2a 已經把 <link> 進來的 CSS 列入必備）。
     data: 的內嵌圖不是檔案；http(s) 的外連不是離線資產，另外在第 4 節擋。 */
  for (const file of fs.readdirSync(path.join(ROOT, 'css')).filter((f) => f.endsWith('.css'))) {
    const css = stripComments(readFile('css/' + file));
    for (const mm of css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
      if (/^(data:|https?:)/.test(mm[1])) continue;
      need(resolveFrom('css', mm[1]), 'css/' + file + ' 的 url()');
    }
    if (/fonts\.(googleapis|gstatic)\.com/.test(css)) {
      fail('css/' + file + ' 還在外連 Google Fonts（離線就沒字型，字型要裁成本地 woff2 收進 assets/fonts）');
    }
  }
}

// 2g. words.js 用 fetch 抓的 JSON
{
  const wjs = stripComments(readFile('js/words.js'));
  for (const mm of wjs.matchAll(/['"](assets\/data\/[^'"]+)['"]/g)) need(mm[1], 'words.js 的 fetch');
}

// ---------- 3. 雙向對帳 ----------

if (precache) {
  // A：清單裡的路徑，磁碟上要存在（'./' 代表首頁的 navigation，不對應實體檔）
  for (const p of precache) {
    if (p === './' || p === '.' || p === '/') continue;
    if (!exists(p)) fail('PRECACHE 列了但磁碟上沒有：' + p);
  }
  // B：掃到的資產都要在清單裡
  const set = new Set(precache);
  for (const [p, why] of needed) {
    if (!set.has(p)) fail('離線會缺這個資產（' + why + '）：' + p);
  }
}

// 磁碟檢查獨立於 sw.js 是否存在，掃到的路徑本身就該存在
for (const [p, why] of needed) {
  if (!exists(p)) fail('程式碼引用了不存在的檔案（' + why + '）：' + p);
}

// ---------- 4. HTML 的外連與 SW 註冊 ----------

/* JS 插進來的外連字型也算：js/ui.js 目前就是這樣拉 Google Fonts 的，
   字型收進 assets/fonts 之前這一項會一直是紅的（故意留著提醒）。 */
for (const file of fs.readdirSync(path.join(ROOT, 'js')).filter((f) => f.endsWith('.js'))) {
  if (/fonts\.(googleapis|gstatic)\.com/.test(stripComments(readFile('js/' + file)))) {
    fail('js/' + file + ' 還在外連 Google Fonts（離線就沒字型，字型要裁成本地 woff2 收進 assets/fonts）');
  }
}

for (const page of HTML_PAGES) {
  const html = readFile(page);
  if (html.includes('fonts.googleapis.com')) {
    fail(page + ' 還在外連 fonts.googleapis.com（離線就沒字型，字型要改成本地 woff2）');
  }
  if (!/serviceWorker\s*\.\s*register/.test(html)) {
    fail(page + ' 沒有註冊 service worker');
  }
}

// ---------- 5. 結果 ----------

if (problems.length) {
  console.error('離線對帳失敗，共 ' + problems.length + ' 項：');
  problems.forEach((p, i) => console.error('  ' + (i + 1) + '. ' + p));
  process.exit(1);
}

console.log('離線對帳通過：PRECACHE ' + precache.length + ' 筆，掃描到的執行期資產 ' + needed.size + ' 筆，' + HTML_PAGES.length + ' 個 HTML 皆已本地化字型並註冊 service worker。');
