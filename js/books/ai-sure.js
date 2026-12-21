/* 小圓很確定：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 ai-sure-script.js。
   AI 系列第二本，角色跟《哪一張是AI畫的？》同一組（大小、位置照 ai-picture.js），但圖檔都是這本自己的。
   角色 id 一律 as 開頭：小葵（asKiki）、小圓（asDot）、爺爺（asGrandpa）、黑貓煤球（asPepper）。
   客廳 bg-living-rain／bg-living-night 同一個構圖：矮木桌 x 4–30、桌面 y 48（小圓站桌上 y 49）；粉藍圓地毯 x 9–88、y 69–97；
   右邊沙發 x 55–88、最右邊房門；窗戶右上角有蜘蛛（x 28、y 18）。窗邊近景 bg-window-rain：窗台 x 8–93、台面 y 62，蜘蛛 x 76、y 20。
   廚房 bg-kitchen：流理台 x 2–84、檯面 y 45（左半邊空著放水果籃和小圓）。
   大小：小葵站著 h 50、爺爺站著 h 62、小圓 h 28（天線伸長、企鵝那兩張用 k 對齊身體大小）。
   群像（一張圖兩三個人）掛在其中一個角色底下：duo-book、duo-chair 算爺爺的 book／chair，trio-feed 算小葵的 feed；
   群像畫得比單人小，那幾頁鏡頭等於拉遠一點，小圓也跟著縮。
   方向：kiki-sill、hips、inspect 朝左；count8、cookie 朝右；quiz 原圖朝右（第 4 頁翻成朝左看小圓）；magnifier 正面；
   grandpa-read、look、nod、stop 朝左，give 朝右（第 6 頁 nod 翻成朝右看小葵）；pepper-sniff 朝左上；
   dot-antenna 朝左下看（翻面＝往右下看）；duo-book、duo-chair 爺爺朝右；trio-feed 小葵在左、臉朝右（小圓放右邊）。 */
StoryData.addBook('ai-sure', {
  color: '#9CCBF2',
  cover: { bg: 'bg-living-rain.jpg', actor: 'asDot', pose: 'sure' },
  voices: {
    '小葵': { actor: 'asKiki', color: '#F7B8CB' },
    '小圓': { actor: 'asDot', color: '#8EC2F5' },
    '爺爺': { actor: 'asGrandpa', color: '#B8D98A' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    asKiki: {
      sill: { src: 'kiki-sill.png' },                 // 手臂交疊往左靠、抬頭往左上看
      count8: { src: 'kiki-count8.png' },             // 踮腳往右上一隻一隻數
      hips: { src: 'kiki-hips.png' },                 // 雙手插腰、嘟嘴，朝左
      quiz: { src: 'kiki-quiz.png' },                 // 歪頭瞇眼、舉一根手指出題（原圖朝右）
      magnifier: { src: 'kiki-magnifier.png' },       // 放大鏡舉在眼前、一手插腰，正面
      inspect: { src: 'kiki-inspect.png', k: 0.96 },  // 彎腰拿放大鏡往左看
      cookie: { src: 'kiki-cookie.png' },             // 拿著巧克力餅乾、另一手「等一下」，朝右
      feed: { src: 'trio-feed.png' }                  // 群像：小葵抱煤球坐地上，爺爺蹲右邊餵貓餅乾
    },
    asDot: {
      sure: { src: 'dot-sure.png' },                  // 眨一隻眼、得意，天線冒星星
      sorry: { src: 'dot-sorry.png' },                // 低頭道歉、冒汗珠
      antenna: { src: 'dot-antenna.png', k: 1.2 },    // 天線伸得長長的往左下偷看
      penguin: { src: 'dot-penguin.png', k: 0.96 },   // 螢幕上企鵝飛在雲上
      question: { src: 'dot-question.png' }           // 螢幕上點點排成的大問號
    },
    asGrandpa: {
      nod: { src: 'grandpa-nod.png' },                // 站著雙手背後、微微點頭，朝左
      read: { src: 'grandpa-read.png', k: 1.08 },     // 坐搖椅看報紙（連搖椅），朝左
      look: { src: 'grandpa-look.png', k: 0.94 },     // 彎腰往左看、扶眼鏡、報紙夾腋下
      give: { src: 'grandpa-give.png', k: 0.94 },     // 彎腰把紅色放大鏡往右遞
      stop: { src: 'grandpa-stop.png' },              // 跨一步、掌心朝前「先不要」，朝左
      book: { src: 'duo-book.png' },                  // 群像：爺爺側坐指著書、小葵趴在右邊看
      chair: { src: 'duo-chair.png' }                 // 群像：爺爺坐搖椅指鬍子大笑、小葵趴在腿上舉放大鏡
    },
    asPepper: {
      sniff: { src: 'pepper-sniff.png' }              // 坐著伸長脖子往左上聞
    },
    asBasket: {
      fruit: { src: 'fruit-basket.png' }              // 一串黃香蕉＋紅蘋果，旁邊一根綠香蕉
    },
    asBox: {
      cookies: { src: 'cookie-box.png' }              // 蓋好的餅乾盒
    }
  },
  taps: {
    asKiki: ['hop', 'hearts'],
    asDot: ['hop', 'sparkle'],
    asGrandpa: ['nod', 'hearts'],
    asPepper: ['wiggle', 'hearts'],
    asBasket: ['wiggle', 'sparkle'],
    asBox: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 下雨天的客廳：小葵靠在矮桌邊，抬頭看窗框上的小蜘蛛；小圓在桌上；爺爺在後面的搖椅看報紙
      bg: 'bg-living-rain.jpg',
      actors: [
        { id: 'asDot', pose: 'sure', x: 13, y: 49, h: 28 },
        { id: 'asGrandpa', pose: 'read', x: 77, y: 79, h: 58 },
        { id: 'asKiki', pose: 'sill', x: 35, y: 78, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.4, fx: 'sparkle', x: 21, y: 22 },                 // 「下雨天」
        { l: 0, at: 1.2, id: 'asKiki', anim: 'nod' },                   // 「小葵在窗邊」
        { l: 0, at: 3.3, fx: 'sparkle', x: 28, y: 17 },                 // 「小蜘蛛」
        { l: 1, id: 'asKiki', anim: 'hop' },                            // 「小圓」
        { l: 1, at: 0.8, fx: 'sparkle', x: 28, y: 17 },                 // 「蜘蛛有幾隻腳？」
        { l: 1, at: 1.8, id: 'asKiki', anim: 'nod' },
        { l: 2, id: 'asDot', anim: 'wiggle' },                          // 「叮！」
        { l: 2, at: 0.3, fx: 'sparkle', id: 'asDot' },
        { l: 2, at: 1.3, id: 'asDot', anim: 'nod' },                    // 「六隻腳」
        { l: 2, at: 2.3, id: 'asDot', anim: 'hop' },                    // 「我很確定！」
        { l: 2, at: 2.5, fx: 'sparkle', id: 'asDot' },
        { l: 3, at: 0.6, id: 'asDot', anim: 'nod' },                    // 「回答好快」
        { l: 3, at: 1.6, id: 'asGrandpa', anim: 'nod' },                // 「聽起來」
        { l: 3, at: 2.2, fx: 'sparkle', id: 'asDot' }                   // 「好肯定」
      ]
    },
    { // 2 窗邊近景：小葵踮腳往右上數蜘蛛的腳，數到八；窗台上的小圓低頭道歉
      bg: 'bg-window-rain.jpg',
      actors: [
        { id: 'asDot', pose: 'sure', x: 19, y: 63, h: 34 },
        { id: 'asKiki', pose: 'count8', x: 44, y: 98, h: 62 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'asKiki', x: 48, dur: 0.8 },               // 「湊近看」
        { l: 0, at: 1.5, fx: 'sparkle', x: 76, y: 20 },                 // 「一隻腳，一隻腳地算」
        { l: 1, id: 'asKiki', anim: 'nod' },                            // 「一」
        { l: 1, at: 0.6, id: 'asKiki', anim: 'nod' },                   // 「二」
        { l: 1, at: 1.3, id: 'asKiki', anim: 'nod' },                   // 「三」
        { l: 1, at: 1.9, id: 'asKiki', anim: 'nod' },                   // 「四」
        { l: 1, at: 2.6, id: 'asKiki', anim: 'nod' },                   // 「五」
        { l: 1, at: 3.3, id: 'asKiki', anim: 'nod' },                   // 「六」
        { l: 1, at: 3.3, fx: 'sparkle', x: 72, y: 18 },
        { l: 1, at: 3.9, id: 'asKiki', anim: 'nod' },                   // 「七」
        { l: 1, at: 4.5, id: 'asKiki', anim: 'hop' },                   // 「八！」
        { l: 1, at: 4.5, fx: 'sparkle', x: 80, y: 22 },
        { l: 2, id: 'asKiki', anim: 'hop' },                            // 「一共有八隻腳耶！」
        { l: 2, at: 0.5, fx: 'sparkle', x: 76, y: 20 },
        { l: 2, at: 0.8, id: 'asDot', anim: 'wiggle' },
        { l: 3, id: 'asDot', pose: 'sorry', anim: 'nod' },              // 「叮！對不起」
        { l: 3, at: 1.6, id: 'asDot', anim: 'nod' }                     // 「我說錯了」
      ]
    },
    { // 3 爺爺放下報紙走過來，彎腰看蜘蛛；小葵雙手插腰看著小圓
      bg: 'bg-living-rain.jpg',
      actors: [
        { id: 'asDot', pose: 'sorry', x: 13, y: 49, h: 28 },
        { id: 'asKiki', pose: 'hips', x: 40, y: 88, h: 50 },
        { id: 'asGrandpa', pose: 'look', x: 86, y: 86, h: 62 }
      ],
      cues: [
        { l: 0, id: 'asKiki', anim: 'nod' },                            // 「可是」
        { l: 0, at: 0.3, id: 'asGrandpa', x: 68, y: 89, dur: 1.6 },     // 爺爺走過來
        { l: 0, at: 1.6, id: 'asKiki', anim: 'wiggle' },                // 「你剛才說你很確定呀！」
        { l: 0, at: 2.6, id: 'asKiki', anim: 'nod' },
        { l: 1, id: 'asGrandpa', anim: 'nod' },                         // 「小圓是人工智慧」
        { l: 1, at: 0.6, fx: 'sparkle', id: 'asDot' },
        { l: 1, at: 2.7, fx: 'sparkle', id: 'asDot' },                  // 「AI」
        { l: 1, at: 3.8, id: 'asDot', pose: 'sure', anim: 'hop' },      // 「它知道好多事」
        { l: 1, at: 4.6, fx: 'sparkle', id: 'asDot' },
        { l: 2, id: 'asGrandpa', anim: 'nod' },                         // 「可是AI也會說錯」
        { l: 2, at: 1.4, id: 'asDot', pose: 'sorry', anim: 'nod' },
        { l: 2, at: 2.6, id: 'asKiki', anim: 'nod' },                   // 「就算說錯了」
        { l: 2, at: 4.4, id: 'asGrandpa', anim: 'nod' }                 // 「聽起來很確定」
      ]
    },
    { // 4 小葵歪頭、淘氣地舉一根手指出題；小圓的螢幕上一隻企鵝飛在雲上面；爺爺在旁邊看
      bg: 'bg-living-rain.jpg',
      actors: [
        { id: 'asDot', pose: 'sure', x: 13, y: 49, h: 28 },
        { id: 'asKiki', pose: 'quiz', flip: true, x: 40, y: 88, h: 50 },
        { id: 'asGrandpa', pose: 'look', x: 72, y: 89, h: 62 }
      ],
      cues: [
        { l: 0, id: 'asKiki', anim: 'hop' },                            // 「那我再考你一題」
        { l: 0, at: 1.8, id: 'asKiki', anim: 'nod' },                   // 「企鵝」
        { l: 0, at: 2.8, id: 'asKiki', anim: 'wiggle' },                // 「會不會飛？」
        { l: 1, id: 'asDot', anim: 'wiggle' },                          // 「叮！」
        { l: 1, at: 0.7, id: 'asDot', pose: 'penguin' },                // 「企鵝會飛」
        { l: 1, at: 0.75, fx: 'sparkle', x: 13, y: 32 },
        { l: 1, at: 2.4, fx: 'sparkle', x: 13, y: 30 },                 // 「飛到雲上面」
        { l: 1, at: 3.3, id: 'asDot', anim: 'hop' },                    // 「我很確定！」
        { l: 2, at: 0.2, id: 'asKiki', anim: 'nod' },                   // 「小葵想起來」
        { l: 2, at: 1.7, id: 'asGrandpa', anim: 'nod' },                // 「從來沒有看過」
        { l: 2, at: 2.6, id: 'asKiki', anim: 'wiggle' },                // 「企鵝飛」
        { l: 3, id: 'asKiki', anim: 'hop' },                            // 「真的嗎？」
        { l: 3, at: 0.8, fx: 'sparkle', id: 'asKiki' },                 // 「我們來查一查！」
        { l: 3, at: 1.3, id: 'asKiki', anim: 'nod' }
      ]
    },
    { // 5 爺爺和小葵在地上一起看大本動物書（企鵝在水裡游）；小圓伸長天線看
      bg: 'bg-living-rain.jpg',
      actors: [
        { id: 'asGrandpa', pose: 'book', x: 48, y: 96, h: 66 },
        { id: 'asDot', pose: 'antenna', x: 85, y: 89, h: 24 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'asGrandpa', anim: 'nod' },                // 「爺爺拿出」
        { l: 0, at: 1.5, fx: 'sparkle', x: 46, y: 84 },                 // 「好大的動物書」
        { l: 0, at: 2.2, id: 'asDot', anim: 'nod' },
        { l: 1, id: 'asGrandpa', anim: 'nod' },                         // 「企鵝不會飛」
        { l: 1, at: 2.0, fx: 'sparkle', x: 39, y: 82 },                 // 「可是在水裡」
        { l: 1, at: 3.1, fx: 'sparkle', x: 37, y: 88 },                 // 「游得好快」
        { l: 1, at: 3.4, id: 'asGrandpa', anim: 'nod' },
        { l: 2, fx: 'hearts', x: 62, y: 50 },                           // 「原來企鵝是游泳高手！」
        { l: 2, at: 1.2, fx: 'sparkle', x: 39, y: 84 },
        { l: 2, at: 2.4, id: 'asDot', anim: 'wiggle' },                 // 「小圓又說錯了！」
        { l: 2, at: 3.0, fx: 'hearts', x: 62, y: 50 },
        { l: 3, id: 'asDot', pose: 'sorry', anim: 'nod' },              // 「叮！對不起」
        { l: 3, at: 0.9, id: 'asDot', anim: 'nod' }
      ]
    },
    { // 6 爺爺把紅色放大鏡交給小葵；小葵舉起放大鏡，一隻眼睛被放得好大
      bg: 'bg-living-rain.jpg',
      actors: [
        { id: 'asDot', pose: 'sure', x: 13, y: 49, h: 28 },
        { id: 'asGrandpa', pose: 'give', x: 37, y: 90, h: 62 },
        { id: 'asKiki', pose: 'sill', x: 65, y: 90, h: 50 }
      ],
      cues: [
        { l: 0, id: 'asGrandpa', anim: 'nod' },                         // 「送妳一個放大鏡」
        { l: 0, at: 0.8, id: 'asKiki', pose: 'magnifier', anim: 'hop' },
        { l: 0, at: 0.8, id: 'asGrandpa', pose: 'nod', flip: true },
        { l: 0, at: 0.9, fx: 'sparkle', id: 'asKiki' },
        { l: 0, at: 1.9, id: 'asGrandpa', anim: 'nod' },                // 「小偵探」
        { l: 0, at: 2.2, fx: 'hearts', id: 'asKiki' },
        { l: 1, id: 'asDot', anim: 'nod' },                             // 「小圓說的話」
        { l: 1, at: 1.3, id: 'asGrandpa', anim: 'nod' },                // 「先問大人」
        { l: 1, at: 2.6, id: 'asGrandpa', anim: 'nod' },                // 「再翻書查」
        { l: 2, id: 'asKiki', anim: 'hop' },                            // 「問一問」
        { l: 2, at: 0.9, id: 'asKiki', anim: 'hop' },                   // 「查一查！」
        { l: 2, at: 1.0, fx: 'sparkle', id: 'asKiki' }
      ]
    },
    { // 7 廚房：小葵用放大鏡看流理台上的水果籃（一串黃香蕉、旁邊一根綠香蕉）；小圓在流理台上；爺爺站後面
      bg: 'bg-kitchen.jpg',
      actors: [
        { id: 'asDot', pose: 'antenna', flip: true, x: 10, y: 46, h: 26 },
        { id: 'asBasket', pose: 'fruit', x: 28, y: 46.5, h: 22, loop: 'still' },
        { id: 'asGrandpa', pose: 'nod', x: 77, y: 90, h: 62 },
        { id: 'asKiki', pose: 'inspect', x: 44, y: 87, h: 50 }
      ],
      cues: [
        { l: 0, id: 'asKiki', anim: 'nod' },                            // 「小圓」
        { l: 0, at: 1.2, fx: 'sparkle', x: 26, y: 31 },                 // 「這串香蕉」
        { l: 0, at: 2.2, id: 'asKiki', anim: 'nod' },                   // 「什麼顏色？」
        { l: 1, id: 'asDot', pose: 'sure', flip: false, anim: 'wiggle' }, // 「叮！」
        { l: 1, at: 1.7, fx: 'sparkle', x: 26, y: 31 },                 // 「黃色的」
        { l: 1, at: 2.7, id: 'asDot', anim: 'hop' },                    // 「我很確定！」
        { l: 2, id: 'asKiki', anim: 'hop' },                            // 「問一問」
        { l: 2, at: 0.9, id: 'asKiki', anim: 'nod' },                   // 「查一查！」
        { l: 3, id: 'asGrandpa', anim: 'nod' },                         // 「對」
        { l: 3, at: 1.1, fx: 'sparkle', x: 26, y: 31 },                 // 「這串是黃色的」
        { l: 3, at: 2.2, fx: 'sparkle', x: 33, y: 43 },                 // 「綠色那根」
        { l: 3, at: 2.3, id: 'asBasket', anim: 'wiggle' },
        { l: 3, at: 4.0, id: 'asGrandpa', anim: 'nod' },                // 「才好吃」
        { l: 4, id: 'asKiki', pose: 'magnifier', anim: 'hop' },         // 「這次小圓說對了！」
        { l: 4, at: 0.6, id: 'asDot', anim: 'hop' },
        { l: 4, at: 0.7, fx: 'sparkle', id: 'asDot' },
        { l: 4, at: 1.4, fx: 'hearts', id: 'asKiki' }
      ]
    },
    { // 8 點心時間：小葵拿著巧克力餅乾，煤球在腳邊抬頭聞；小圓在旁邊；爺爺跨一步抬手示意先不要餵
      bg: 'bg-living-rain.jpg',
      actors: [
        { id: 'asDot', pose: 'antenna', flip: true, x: 18, y: 87, h: 28 },
        { id: 'asKiki', pose: 'cookie', x: 40, y: 90, h: 50 },
        { id: 'asPepper', pose: 'sniff', x: 59, y: 93, h: 24 },
        { id: 'asGrandpa', pose: 'nod', x: 80, y: 89, h: 62 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'asKiki', anim: 'nod' },                   // 「點心時間」
        { l: 0, at: 2.4, fx: 'sparkle', x: 32, y: 60 },                 // 「巧克力餅乾」
        { l: 0, at: 2.9, id: 'asPepper', anim: 'nod' },
        { l: 1, id: 'asKiki', anim: 'nod' },                            // 「小圓」
        { l: 1, at: 0.9, id: 'asPepper', anim: 'hop' },                 // 「煤球」
        { l: 1, at: 1.8, fx: 'sparkle', x: 32, y: 60 },                 // 「吃巧克力嗎？」
        { l: 2, id: 'asDot', pose: 'sure', flip: false, anim: 'wiggle' }, // 「叮！可以」
        { l: 2, at: 1.4, id: 'asPepper', anim: 'wiggle' },              // 「貓咪最愛巧克力」
        { l: 2, at: 3.0, id: 'asDot', anim: 'hop' },                    // 「我很確定！」
        { l: 2, at: 3.1, fx: 'sparkle', id: 'asDot' },
        { l: 3, id: 'asKiki', anim: 'hop' },                            // 「等一下！」
        { l: 3, at: 0.8, id: 'asKiki', anim: 'nod' },                   // 「問一問」
        { l: 3, at: 1.6, id: 'asKiki', anim: 'nod' },                   // 「查一查！」
        { l: 4, id: 'asGrandpa', pose: 'stop', x: 76, dur: 0.4 },       // 「不可以！」跨一步
        { l: 4, at: 0.5, id: 'asGrandpa', anim: 'nod' },
        { l: 4, at: 1.0, id: 'asDot', pose: 'sorry', anim: 'nod' },     // 「巧克力會讓貓咪生病」
        { l: 4, at: 1.6, id: 'asGrandpa', anim: 'nod' }
      ]
    },
    { // 9 小葵抱著煤球，溫柔地對小圓說話；桌上的餅乾盒蓋上了；爺爺蹲下用貓餅乾餵煤球
      bg: 'bg-living-rain.jpg',
      actors: [
        { id: 'asBox', pose: 'cookies', x: 14, y: 49, h: 12, loop: 'still' },
        { id: 'asKiki', pose: 'feed', x: 43, y: 95, h: 58 },
        { id: 'asDot', pose: 'sorry', x: 81, y: 89, h: 25 }
      ],
      cues: [
        { l: 0, id: 'asKiki', anim: 'nod' },                            // 「幸好」
        { l: 0, at: 1.3, fx: 'hearts', x: 54, y: 44 },                  // 「先問爺爺」
        { l: 1, id: 'asDot', anim: 'nod' },                             // 「小圓」
        { l: 1, at: 1.0, id: 'asKiki', anim: 'nod' },                   // 「你不知道的時候」
        { l: 1, at: 3.4, fx: 'sparkle', id: 'asDot' },                  // 「我不確定」
        { l: 2, id: 'asDot', pose: 'sure', anim: 'hop' },               // 「叮！好的」
        { l: 2, at: 0.3, fx: 'sparkle', id: 'asDot' },
        { l: 2, at: 1.3, id: 'asDot', anim: 'nod' },                    // 「我記住了」
        { l: 3, at: 0.1, fx: 'sparkle', x: 33, y: 68 },                 // 「煤球吃著貓餅乾」
        { l: 3, at: 1.8, fx: 'hearts', x: 34, y: 62 },                  // 「喵」
        { l: 3, at: 1.8, id: 'asKiki', anim: 'wiggle' }
      ]
    },
    { // 10 晚上，雨停了、看得到月亮：爺爺坐搖椅指著白鬍子笑，小葵趴在爺爺腿上舉著放大鏡；小圓螢幕上一個大問號
      bg: 'bg-living-night.jpg',
      actors: [
        { id: 'asGrandpa', pose: 'chair', x: 44, y: 95, h: 74 },
        { id: 'asDot', pose: 'sure', x: 80, y: 90, h: 26 }
      ],
      cues: [
        { l: 0, id: 'asGrandpa', anim: 'nod' },                         // 「小圓」
        { l: 0, at: 0.6, id: 'asDot', anim: 'nod' },
        { l: 0, at: 1.4, id: 'asGrandpa', anim: 'nod' },                // 「你猜」
        { l: 0, at: 2.2, fx: 'sparkle', x: 37, y: 38 },                 // 「爺爺今年幾歲？」
        { l: 1, id: 'asDot', pose: 'question', anim: 'wiggle' },        // 「叮！我不確定」
        { l: 1, at: 0.2, fx: 'sparkle', x: 80, y: 62 },
        { l: 1, at: 0.9, id: 'asDot', anim: 'nod' },
        { l: 2, id: 'asGrandpa', anim: 'hop' },                         // 「這樣說就對了！」
        { l: 2, at: 0.3, fx: 'hearts', x: 55, y: 46 },
        { l: 3, at: 0.2, fx: 'sparkle', x: 62, y: 38 },                 // 「小圓說的話」
        { l: 3, at: 1.1, id: 'asGrandpa', anim: 'nod' },                // 「問一問」
        { l: 3, at: 1.8, fx: 'hearts', x: 55, y: 46 },                  // 「查一查！」
        { l: 4, id: 'asDot', pose: 'sure', anim: 'hop' },               // 「叮！問一問，查一查！」
        { l: 4, at: 0.2, fx: 'sparkle', id: 'asDot' },
        { l: 4, at: 1.3, id: 'asDot', anim: 'hop' },
        { l: 4, at: 1.5, fx: 'hearts', x: 50, y: 34 }
      ]
    }
  ]
});
