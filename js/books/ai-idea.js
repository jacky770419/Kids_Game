/* 小葵的積木城堡：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 ai-idea-script.js。
   AI 系列第六本，角色跟《哪一張是AI畫的？》《小圓認識貓咪》同一組（大小照 ai-picture.js），但圖檔都是這本自己的。
   角色 id 一律 ai 開頭：小葵（aiKiki）、小圓（aiDot）、蠟筆畫（aiDrawing）、倒下來的積木（aiBlocks）、蓋好的積木城堡（aiCastle）。
   全書同一間小葵的房間 bg-room-day（白天）：左邊開著的房門 x 1–18；矮木凳 x 19–30（凳腳 y 65）；玩具箱 x 28–40；
   積木盒 x 28–42、y 55–72；蠟筆盒 x 42–50、y 58–69；床頭櫃 x 50–60；床 x 60–99（床尾 y 65）；粉紅圓地毯 x 63–90、y 64–77；
   地板 y 62 以下，中間和床前留空。小圓一直在左邊（矮凳、房門那邊），小葵在中間偏右，臉朝左看小圓或積木。
   大小：小葵站著 h 50，趴、跪、蹲、躺用 k 縮（h 不變）；小圓平常 h 28，p2–p4 螢幕上有城堡圖的時候靠前放大到 h 33（看得清楚螢幕）。
   小圓螢幕上的城堡一路接力：grey（灰石頭城堡＋拿劍士兵）→ pink（粉紅淺藍積木城堡）→ pudding（兔子騎士、彩虹滑梯、咖啡色布丁池）。
   p5 蠟筆畫在畫面中上方放大（aiDrawing big，頂端 y 約 14，避開頁點）；p6、p7 同一張畫小小的立在地毯旁邊當「照著畫蓋」。
   p7 城堡用 h 從很矮長到 h 24 演「一塊一塊蓋起來」。
   方向（原圖）：kiki-lie-dream 趴著頭在左、朝左；kiki-hips 正面、眼睛往左；kiki-tilt 眼睛往右（全書翻面看小圓）；
   kiki-roll-laugh 仰躺頭在左；kiki-draw-castle 跪坐朝左、紙在左邊；kiki-build-pout 蹲著朝左、手伸向左下；
   kiki-clap 正面；kiki-show-drawing 正面把畫舉過頭；小圓各張都是正面。 */
StoryData.addBook('ai-idea', {
  color: '#9CCBF2',
  cover: { bg: 'bg-room-day.jpg', actor: 'aiKiki', pose: 'showDrawing' },
  voices: {
    '小葵': { actor: 'aiKiki', color: '#F7B8CB' },
    '小圓': { actor: 'aiDot', color: '#8EC2F5' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    aiKiki: {
      tilt: { src: 'kiki-tilt.png' },                        // 站著歪頭、手指放下巴，眼睛往右
      lieDream: { src: 'kiki-lie-dream.png', k: 0.68 },      // 趴在地上、雙手在空中比劃（頭旁邊有小星點），朝左
      hips: { src: 'kiki-hips.png' },                        // 雙手叉腰、嘟嘴，眼睛往左
      rollLaugh: { src: 'kiki-roll-laugh.png', k: 0.64 },    // 仰躺抱肚子、腳往上踢
      draw: { src: 'kiki-draw-castle.png', k: 0.7 },         // 跪坐朝左，用蠟筆在地上的圖畫紙畫城堡（連紙）
      build: { src: 'kiki-build-pout.png', k: 0.72 },         // 蹲著朝左、嘟嘴，一手撿粉紅積木、一手拿淺藍積木
      clap: { src: 'kiki-clap.png' },                        // 站著拍手歡呼，正面
      showDrawing: { src: 'kiki-show-drawing.png', k: 1.4 }  // 站著把城堡蠟筆畫舉過頭、大笑（k 放大：畫在頭上）
    },
    aiDot: {
      happy: { src: 'dot-happy.png' },                       // 彎彎笑臉
      grey: { src: 'dot-castle-grey.png' },                  // 螢幕：灰色石頭城堡＋門口拿劍的士兵
      pink: { src: 'dot-castle-pink.png' },                  // 螢幕：粉紅淺藍積木城堡＋同一個士兵
      pudding: { src: 'dot-castle-pudding.png' },            // 螢幕：兔子騎士、彩虹滑梯、咖啡色巧克力布丁池
      qeyes: { src: 'dot-qeyes.png' },                       // 螢幕：點點排成的兩個小問號眼、波浪嘴
      wow: { src: 'dot-wow.png' }                            // 螢幕：點點排成的大驚嘆號，天線旁冒星點
    },
    aiDrawing: {
      paper: { src: 'castle-drawing.png' }                   // 小葵的城堡蠟筆畫（橫的白紙）
    },
    aiBlocks: {
      fallen: { src: 'blocks-fallen.png' }                   // 倒下來的粉紅淺藍積木塔，左邊剩一小截底座
    },
    aiCastle: {
      done: { src: 'castle-done.png' }                       // 蓋好的積木城堡：塔、旗子、彩虹滑梯、粉紅小池、門口兔子布偶
    }
  },
  taps: {
    aiKiki: ['hop', 'hearts'],
    aiDot: ['hop', 'sparkle'],
    aiDrawing: ['nod', 'sparkle'],
    aiBlocks: ['wiggle', 'sparkle'],
    aiCastle: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 白天的房間：小葵趴在地上、雙手在空中比劃城堡；小圓停在矮凳旁的地板上
      bg: 'bg-room-day.jpg',
      actors: [
        { id: 'aiDot', pose: 'happy', x: 15, y: 84, h: 28 },
        { id: 'aiKiki', pose: 'lieDream', x: 52, y: 97, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.3, fx: 'sparkle', id: 'aiDot' },                   // 「小圓是人工智慧」
        { l: 0, at: 0.6, id: 'aiDot', anim: 'nod' },
        { l: 0, at: 2.9, fx: 'sparkle', id: 'aiDot' },                   // 「AI」
        { l: 0, at: 3.0, id: 'aiDot', anim: 'hop' },
        { l: 0, at: 4.5, id: 'aiDot', anim: 'wiggle' },                  // 「小圓會畫圖」
        { l: 0, at: 4.7, fx: 'sparkle', id: 'aiDot' },
        { l: 1, id: 'aiKiki', anim: 'hop' },                             // 「小圓，」
        { l: 1, at: 1.0, id: 'aiKiki', anim: 'wiggle' },                 // 「我想到一個城堡！」
        { l: 1, at: 1.5, fx: 'sparkle', x: 46, y: 58 },
        { l: 2, id: 'aiKiki', anim: 'nod' },                             // 「你可以畫給我看嗎？」
        { l: 2, at: 0.9, id: 'aiKiki', anim: 'hop' },
        { l: 3, id: 'aiDot', anim: 'wiggle' },                           // 「叮！」
        { l: 3, at: 0.6, id: 'aiDot', anim: 'nod' },                     // 「好的。」
        { l: 3, at: 1.6, fx: 'sparkle', id: 'aiDot' },                   // 「畫一個城堡。」
        { l: 3, at: 2.0, id: 'aiDot', anim: 'hop' }
      ]
    },
    { // 2 小圓的螢幕上出現灰色石頭城堡、門口拿劍的士兵；小葵搖頭、雙手叉腰
      bg: 'bg-room-day.jpg',
      actors: [
        { id: 'aiDot', pose: 'happy', x: 19, y: 97, h: 33 },
        { id: 'aiKiki', pose: 'tilt', flip: true, x: 64, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.9, id: 'aiDot', pose: 'grey', anim: 'hop' },       // 「出現」
        { l: 0, at: 1.0, fx: 'sparkle', id: 'aiDot' },
        { l: 0, at: 2.2, fx: 'sparkle', x: 19, y: 79 },                  // 「石頭城堡」
        { l: 0, at: 2.6, id: 'aiKiki', anim: 'nod' },
        { l: 0, at: 3.9, fx: 'sparkle', x: 19, y: 82 },                  // 「門口站著士兵」
        { l: 1, id: 'aiKiki', pose: 'hips', flip: false, anim: 'wiggle' }, // 「不對，不對！」
        { l: 1, at: 0.4, id: 'aiKiki', anim: 'wiggle' },
        { l: 1, at: 1.2, id: 'aiKiki', anim: 'nod' },                    // 「我的城堡」
        { l: 1, at: 2.4, fx: 'sparkle', x: 35, y: 62 },                  // 「是用積木蓋的」（積木盒）
        { l: 2, id: 'aiKiki', anim: 'hop' },                             // 「粉紅色」
        { l: 2, at: 0.1, fx: 'sparkle', x: 32, y: 61 },
        { l: 2, at: 1.0, fx: 'sparkle', x: 38, y: 61 },                  // 「淺藍色」
        { l: 2, at: 1.8, fx: 'hearts', id: 'aiKiki' }                    // 「的積木！」
      ]
    },
    { // 3 小圓的螢幕換成粉紅淺藍的積木城堡，門口還是拿劍的士兵；小葵歪著頭
      bg: 'bg-room-day.jpg',
      actors: [
        { id: 'aiDot', pose: 'grey', x: 19, y: 97, h: 33 },
        { id: 'aiKiki', pose: 'hips', x: 64, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, id: 'aiDot', anim: 'wiggle' },                           // 「叮！」
        { l: 0, at: 0.7, id: 'aiDot', pose: 'pink', anim: 'hop' },       // 「畫好了。」
        { l: 0, at: 0.8, fx: 'sparkle', id: 'aiDot' },
        { l: 1, id: 'aiKiki', pose: 'tilt', flip: true, anim: 'wiggle' }, // 「不對，不對！」
        { l: 1, at: 0.4, id: 'aiKiki', anim: 'wiggle' },
        { l: 1, at: 1.2, fx: 'sparkle', x: 19, y: 82 },                  // 「守門的」
        { l: 1, at: 2.6, id: 'aiKiki', anim: 'hop' },                    // 「一隻兔子騎士」
        { l: 1, at: 2.8, fx: 'hearts', id: 'aiKiki' },
        { l: 2, id: 'aiKiki', anim: 'nod' },                             // 「牠拿的不是劍」
        { l: 2, at: 1.0, id: 'aiDot', anim: 'nod' },
        { l: 2, at: 1.0, fx: 'sparkle', x: 19, y: 82 },
        { l: 2, at: 1.8, id: 'aiKiki', anim: 'hop' },                    // 「是一根紅蘿蔔！」
        { l: 2, at: 2.2, id: 'aiKiki', anim: 'wiggle' }
      ]
    },
    { // 4 小葵趴著比劃彩虹滑梯；小圓畫出兔子騎士、彩虹滑梯和咖啡色布丁池；小葵笑倒在地上
      bg: 'bg-room-day.jpg',
      actors: [
        { id: 'aiDot', pose: 'pink', x: 19, y: 97, h: 33 },
        { id: 'aiKiki', pose: 'lieDream', x: 56, y: 97, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.1, id: 'aiKiki', anim: 'hop' },                    // 「塔上有一條彩虹滑梯」
        { l: 0, at: 1.0, fx: 'sparkle', x: 48, y: 60 },
        { l: 0, at: 2.1, id: 'aiKiki', anim: 'wiggle' },                 // 「滑下去」
        { l: 0, at: 3.1, fx: 'sparkle', x: 52, y: 62 },                  // 「布丁游泳池！」
        { l: 0, at: 3.3, id: 'aiKiki', anim: 'hop' },
        { l: 1, id: 'aiDot', anim: 'wiggle' },                           // 「小圓畫了」
        { l: 1, at: 1.0, id: 'aiDot', pose: 'pudding', anim: 'hop' },    // 「一個布丁游泳池」
        { l: 1, at: 1.1, fx: 'sparkle', id: 'aiDot' },
        { l: 1, at: 2.5, fx: 'sparkle', x: 25, y: 81 },                  // 「是咖啡色的」
        { l: 1, at: 2.6, id: 'aiKiki', anim: 'nod' },
        { l: 2, id: 'aiKiki', pose: 'rollLaugh', anim: 'hop' },          // 「不對，不對！」
        { l: 2, at: 0.5, id: 'aiKiki', anim: 'wiggle' },
        { l: 2, at: 1.4, id: 'aiKiki', anim: 'wiggle' },                 // 「是草莓布丁」
        { l: 2, at: 2.6, fx: 'hearts', id: 'aiKiki' }                    // 「粉紅色的！」
      ]
    },
    { // 5 小圓螢幕眼睛變成兩個小問號；小葵跪坐在地上，用蠟筆畫自己的城堡；畫放大給她看
      bg: 'bg-room-day.jpg',
      actors: [
        { id: 'aiDrawing', pose: 'paper', x: 50, y: 56, h: 42, loop: 'still', hidden: true },
        { id: 'aiDot', pose: 'pudding', x: 18, y: 93, h: 30 },
        { id: 'aiKiki', pose: 'tilt', flip: true, x: 62, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, id: 'aiDot', anim: 'wiggle' },                           // 「叮！」
        { l: 0, at: 0.4, id: 'aiDot', pose: 'qeyes', anim: 'nod' },      // 「我是AI」
        { l: 0, at: 1.8, id: 'aiKiki', anim: 'nod' },                    // 「可是小葵腦袋裡的城堡」
        { l: 0, at: 2.4, fx: 'sparkle', x: 62, y: 46 },
        { l: 0, at: 3.8, id: 'aiDot', anim: 'wiggle' },                  // 「我看不見」
        { l: 1, id: 'aiKiki', anim: 'hop' },                             // 「那我自己畫！」
        { l: 1, at: 0.3, fx: 'sparkle', id: 'aiKiki' },
        { l: 2, at: 0.3, id: 'aiKiki', pose: 'draw', flip: false, x: 60, y: 96 }, // 「拿起蠟筆」
        { l: 2, at: 0.6, fx: 'sparkle', x: 51, y: 82 },
        { l: 2, at: 1.3, id: 'aiKiki', anim: 'nod' },                    // 「畫了起來」
        { l: 3, id: 'aiDrawing', show: true },                           // 畫放大
        { l: 3, at: 0.1, fx: 'sparkle', x: 37, y: 28 },                  // 「粉紅色的塔」
        { l: 3, at: 1.3, fx: 'sparkle', x: 40, y: 47 },                  // 「淺藍色的門」
        { l: 3, at: 1.4, id: 'aiKiki', anim: 'nod' },
        { l: 3, at: 2.6, fx: 'sparkle', x: 40, y: 42 },                  // 「拿紅蘿蔔的兔子騎士」
        { l: 3, at: 3.7, id: 'aiKiki', anim: 'nod' },
        { l: 4, at: 0.4, fx: 'sparkle', x: 52, y: 33 },                  // 「彩虹滑梯」
        { l: 4, at: 1.9, fx: 'sparkle', x: 59, y: 47 },                  // 「草莓布丁游泳池！」
        { l: 4, at: 2.2, id: 'aiKiki', anim: 'hop' },
        { l: 4, at: 2.4, id: 'aiDot', anim: 'hop' }
      ]
    },
    { // 6 小葵照著自己的畫用積木蓋城堡；塔倒了，積木散在地上，小葵嘟嘴，又撿起積木
      bg: 'bg-room-day.jpg',
      actors: [
        { id: 'aiDrawing', pose: 'paper', x: 85, y: 92, h: 14, loop: 'still' },
        { id: 'aiBlocks', pose: 'fallen', x: 36, y: 96, h: 23, loop: 'still', hidden: true },
        { id: 'aiDot', pose: 'happy', x: 11, y: 84, h: 26 },
        { id: 'aiKiki', pose: 'draw', x: 60, y: 96, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.3, fx: 'sparkle', id: 'aiDrawing' },               // 「畫好了」
        { l: 0, at: 1.1, id: 'aiKiki', pose: 'build', x: 58, anim: 'hop' }, // 「小葵拿出積木」
        { l: 0, at: 1.5, fx: 'sparkle', x: 35, y: 62 },
        { l: 0, at: 2.3, id: 'aiKiki', anim: 'nod' },                    // 「一塊又一塊」
        { l: 0, at: 3.0, id: 'aiKiki', anim: 'nod' },
        { l: 0, at: 3.6, id: 'aiKiki', anim: 'nod' },                    // 「蓋起來」
        { l: 1, id: 'aiBlocks', show: true, anim: 'wiggle' },            // 「咚！」
        { l: 1, at: 0.1, fx: 'puff', x: 29, y: 86 },
        { l: 1, at: 0.2, id: 'aiDot', anim: 'hop' },
        { l: 1, at: 1.0, id: 'aiKiki', anim: 'wiggle' },                 // 「塔倒了」
        { l: 2, id: 'aiKiki', anim: 'nod' },                             // 「沒關係」
        { l: 2, at: 0.8, id: 'aiKiki', anim: 'hop' },                    // 「再蓋一次！」
        { l: 2, at: 1.0, fx: 'sparkle', id: 'aiKiki' }
      ]
    },
    { // 7 小葵很小心地蓋，積木城堡一層一層長高；蓋好了，小葵拍手
      bg: 'bg-room-day.jpg',
      actors: [
        { id: 'aiDrawing', pose: 'paper', x: 85, y: 92, h: 14, loop: 'still' },
        { id: 'aiCastle', pose: 'done', x: 35, y: 96, h: 3, loop: 'still', hidden: true },
        { id: 'aiDot', pose: 'happy', x: 11, y: 84, h: 26 },
        { id: 'aiKiki', pose: 'build', x: 58, y: 96, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'aiCastle', show: true },                   // 「這一次」
        { l: 0, at: 0.3, id: 'aiCastle', h: 24, dur: 2.5 },              // 一層一層長高
        { l: 0, at: 1.3, id: 'aiKiki', anim: 'nod' },                    // 「很小心地」
        { l: 0, at: 2.2, id: 'aiKiki', anim: 'nod' },                    // 「蓋」
        { l: 1, id: 'aiKiki', pose: 'clap', x: 62, y: 95, anim: 'hop' }, // 「蓋好了！」
        { l: 1, at: 0.1, fx: 'sparkle', id: 'aiCastle' },
        { l: 1, at: 0.3, fx: 'hearts', id: 'aiKiki' },
        { l: 1, at: 0.4, id: 'aiDot', anim: 'hop' }
      ]
    },
    { // 8 小葵站在城堡旁，把自己的畫高高舉起來；小圓滾到城堡前面，螢幕上大大的驚嘆號
      bg: 'bg-room-day.jpg',
      actors: [
        { id: 'aiCastle', pose: 'done', x: 38, y: 93, h: 24, loop: 'still' },
        { id: 'aiDot', pose: 'happy', x: 11, y: 84, h: 26 },
        { id: 'aiKiki', pose: 'showDrawing', x: 66, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, id: 'aiDot', x: 22, y: 98, h: 28, dur: 1.2 },            // 滾到城堡前面
        { l: 0, at: 0.4, id: 'aiDot', pose: 'wow' },                     // 「叮！」
        { l: 0, at: 0.5, fx: 'sparkle', id: 'aiDot' },
        { l: 0, at: 1.4, fx: 'sparkle', id: 'aiCastle' },                // 「這就是小葵的城堡！」
        { l: 0, at: 1.8, id: 'aiDot', anim: 'hop' },
        { l: 1, id: 'aiKiki', anim: 'hop' },                             // 「對！」
        { l: 1, at: 0.8, id: 'aiKiki', anim: 'nod' },                    // 「是我自己想出來的！」
        { l: 1, at: 1.6, fx: 'sparkle', x: 66, y: 30 },
        { l: 1, at: 2.0, fx: 'hearts', id: 'aiKiki' },
        { l: 2, id: 'aiDot', pose: 'happy', anim: 'wiggle' },            // 「叮！」
        { l: 2, at: 1.4, id: 'aiDot', anim: 'nod' },                     // 「妳來畫」
        { l: 2, at: 1.5, fx: 'sparkle', x: 66, y: 30 },
        { l: 2, at: 2.2, id: 'aiDot', anim: 'nod' },                     // 「我來看」
        { l: 2, at: 2.5, fx: 'hearts', id: 'aiDot' }
      ]
    }
  ]
});
