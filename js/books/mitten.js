/* 森林裡的大手套：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 mitten-script.js。
   角色都是這本自己畫的，id 一律 mn 開頭：小男孩（mnBoy）、小老鼠（mnMouse，深藍白條紋圍巾）、兔子（mnRabbit，黃耳罩）、
   狐狸（mnFox，紫領巾）、大熊（mnBear，紅毛線帽）、小甲蟲（mnBeetle）、奶奶（mnGrandma，不說話）；道具：紅手套 mnMitten、雪橇 mnSled、
   大樹 mnTree（動物畫在樹裡）。
   手套是一個會換姿勢的道具：空的 mitten → 老鼠鑽進去 in → 探頭 peek → 兩個 two → 三個 three → 大熊卡住 stuck → 塞滿 full → 撐大的空手套 big。
   手套口的群像在「誰說話」的那一句換成說話那個角色的同一張圖（同位置、同大小，換 actor 看不出來），說話時才會亮：
   mnMouse 有 peek／two／three，mnFox 有 three，mnBear 有 full；pop-fly、snow-laugh 也算大熊的姿勢（p8 他說「再來一次」）。
   方向：手套口朝右下，手套放在畫面中間偏左；新來的動物（shiver／wow／ask／knock／cold／beetle）都在右邊朝左；
   boy-happy 3/4 朝右、boy-pick 往左下彎、boy-search 往左跑（雪橇在他右後）、grandma 3/4 朝左；樹裡的動物往右看。
   背景：bg-forest-edge 地面 y 60 以下、小木屋 x 77–87、y 28–38、左下小樹枝 x 0–17；bg-snow 地面 y 61 以下、右後雪堆 x 84–100；
   bg-snow-dusk 地平線約 y 47、小路從右後 x 72、y 45 彎到右下 x 75–100。 */
StoryData.addBook('mitten', {
  color: '#FF8A8A',
  cover: { bg: 'bg-snow.jpg', actor: 'mnMitten', pose: 'full' },
  voices: {
    '小男孩': { actor: 'mnBoy', color: '#FFD966' },
    '小老鼠': { actor: 'mnMouse', color: '#B9B4D6' },
    '兔子': { actor: 'mnRabbit', color: '#FFB3C7' },
    '狐狸': { actor: 'mnFox', color: '#FFB27A' },
    '大熊': { actor: 'mnBear', color: '#C9A27E' },
    '小甲蟲': { actor: 'mnBeetle', color: '#FF8F8F' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉，單獨一個、臉清楚的放第一個
    mnBoy: {
      happy: { src: 'boy-happy.png' },              // 3/4 朝右，舉右手的紅手套給大家看
      pick: { src: 'boy-pick.png' },                // 往左下彎腰撿樹枝，口袋的手套正在掉（畫在圖的右下）
      search: { src: 'boy-search.png' },            // 往左小跑、手擋額頭找，拉著空雪橇
      big: { src: 'boy-bigmitten.png' }             // 正面，左手戴著撐大的手套高高舉起
    },
    mnMouse: {
      wow: { src: 'mouse-wow.png' },                // 眼睛閃星星「哇」
      shiver: { src: 'mouse-shiver.png' },          // 抱肩發抖，3/4 朝左
      peek: { src: 'm-mouse-peek.png' },            // 手套口探頭
      two: { src: 'm-two.png' },                    // 老鼠＋兔子
      three: { src: 'm-three.png' }                 // 老鼠＋兔子＋狐狸
    },
    mnRabbit: { ask: { src: 'rabbit-ask.png' } },   // 歪頭問，3/4 朝左
    mnFox: {
      knock: { src: 'fox-knock.png' },              // 彎腰敲敲，朝左
      three: { src: 'm-three.png' }
    },
    mnBear: {
      cold: { src: 'bear-cold.png' },               // 抱肚子發抖、低頭，3/4 朝左
      full: { src: 'm-full.png' },
      fly: { src: 'pop-fly.png' },                  // 大家像爆米花一樣飛起來
      laugh: { src: 'snow-laugh.png' }              // 掉進雪堆笑成一團
    },
    mnBeetle: { ask: { src: 'beetle-ask.png' } },   // 舉手問，朝左上
    mnGrandma: { lantern: { src: 'grandma-lantern.png' } },   // 提燈籠摀嘴笑，3/4 朝左
    mnMitten: {
      empty: { src: 'mitten.png' },
      in: { src: 'm-mouse-in.png' },                // 老鼠鑽進去，屁股和尾巴在外面
      two: { src: 'm-two.png' },
      three: { src: 'm-three.png' },
      stuck: { src: 'm-bear-stuck.png' },           // 大熊頭進去、屁股卡在外面
      full: { src: 'm-full.png' },
      big: { src: 'mitten-big.png' }                // 撐大的空手套
    },
    mnSled: { sled: { src: 'sled.png' } },          // 雪橇頭朝左；flip 後朝右
    mnTree: {
      hide: { src: 'tree-hide.png' },               // 動物從樹幹右邊探頭偷看
      giggle: { src: 'tree-giggle.png' }            // 摀嘴偷笑
    }
  },
  taps: {
    mnBoy: ['hop', 'sparkle'],
    mnMouse: ['hop', 'hearts'],
    mnRabbit: ['hop', 'hearts'],
    mnFox: ['nod', 'sparkle'],
    mnBear: ['wiggle', 'hearts'],
    mnBeetle: ['hop', 'sparkle'],
    mnGrandma: ['nod', 'hearts'],
    mnMitten: ['wiggle', 'sparkle'],
    mnSled: ['wiggle', 'sparkle'],
    mnTree: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 森林邊：小男孩舉起奶奶織的紅手套；彎腰撿樹枝時，口袋裡的手套掉了；他拉著雪橇往小木屋走回家
      bg: 'bg-forest-edge.jpg',
      actors: [
        { id: 'mnSled', pose: 'sled', flip: true, x: 24, y: 92, h: 17, loop: 'still' },
        { id: 'mnMitten', pose: 'empty', x: 58, y: 94, h: 7, loop: 'still', hidden: true },
        { id: 'mnBoy', pose: 'happy', x: 48, y: 95, h: 52 }
      ],
      cues: [
        { l: 0, at: 1.4, fx: 'sparkle', x: 43, y: 52 },               // 「紅色的毛線手套」
        { l: 0, at: 1.6, id: 'mnBoy', anim: 'nod' },
        { l: 1, at: 0.4, fx: 'hearts', x: 84, y: 26 },                // 「奶奶織給他的」（小木屋）
        { l: 1, at: 2.0, fx: 'hearts', id: 'mnBoy' },                 // 「好溫暖」
        { l: 2, id: 'mnBoy', anim: 'hop' },                            // 「我一點也不會冷！」
        { l: 2, at: 1.8, id: 'mnBoy', anim: 'hop' },
        { l: 3, at: 1.0, id: 'mnBoy', pose: 'pick', x: 44, y: 95, h: 45 },   // 「撿樹枝時」
        { l: 3, at: 2.9, fx: 'sparkle', x: 57, y: 74 },               // 「掉了一隻手套」
        { l: 4, id: 'mnMitten', show: true },                          // 「小男孩沒有發現」
        { l: 4, id: 'mnBoy', pose: 'happy', x: 44, y: 95, h: 52 },
        { l: 4, at: 0.5, id: 'mnBoy', x: 78, y: 64, h: 18, dur: 1.9 }, // 「就回家了」往小木屋走
        { l: 4, at: 0.6, id: 'mnSled', x: 69, y: 63, h: 6, dur: 1.9 },
        { l: 4, at: 2.4, id: 'mnBoy', hide: true },
        { l: 4, at: 2.4, id: 'mnSled', hide: true },
        { l: 4, at: 2.2, fx: 'sparkle', id: 'mnMitten' }
      ]
    },
    { // 2 雪地：小老鼠冷得發抖走過來，看到紅手套眼睛一亮，鑽進手套裡
      bg: 'bg-snow.jpg',
      actors: [
        { id: 'mnMitten', pose: 'empty', x: 36, y: 91, h: 24, loop: 'still' },
        { id: 'mnMouse', pose: 'shiver', x: 112, y: 94, h: 25 }
      ],
      cues: [
        { id: 'mnMouse', x: 72, dur: 1.6 },                            // 「一隻小老鼠」
        { l: 0, at: 1.8, id: 'mnMouse', anim: 'wiggle' },              // 「冷到一直發抖」
        { l: 0, at: 2.4, id: 'mnMouse', anim: 'wiggle' },
        { l: 1, at: 0.6, id: 'mnMouse', pose: 'wow' },                 // 「她看到雪地上的紅手套」
        { l: 1, at: 1.4, fx: 'sparkle', id: 'mnMitten' },
        { l: 1, at: 2.2, fx: 'sparkle', id: 'mnMouse' },               // 「眼睛一亮」
        { l: 2, id: 'mnMouse', anim: 'hop' },                          // 「哇，一間紅色的小房子！」
        { l: 2, at: 1.2, id: 'mnMouse', anim: 'hop' },
        { l: 3, at: 0.2, id: 'mnMouse', x: 52, y: 92, h: 22, dur: 0.9 },   // 「鑽進手套裡」
        { l: 3, at: 1.1, id: 'mnMouse', hide: true },
        { l: 3, at: 1.1, id: 'mnMitten', pose: 'in', x: 39, h: 27 },
        { l: 3, at: 1.2, id: 'mnMitten', anim: 'wiggle' },
        { l: 3, at: 2.0, id: 'mnMitten', pose: 'empty', x: 36, h: 24 },
        { l: 3, at: 2.1, fx: 'hearts', id: 'mnMitten' }                // 「好溫暖喔！」
      ]
    },
    { // 3 雪地：兔子蹦蹦蹦跳過來問；小老鼠從手套口探頭回答；兔子鑽進去，手套變胖
      bg: 'bg-snow.jpg',
      actors: [
        { id: 'mnMitten', pose: 'empty', x: 36, y: 91, h: 24, loop: 'still' },
        { id: 'mnMouse', pose: 'peek', x: 37, y: 91, h: 25, hidden: true },
        { id: 'mnRabbit', pose: 'ask', x: 112, y: 94, h: 34 }
      ],
      cues: [
        { id: 'mnRabbit', x: 100, dur: 0.5 },                          // 「蹦」
        { at: 0.2, id: 'mnRabbit', anim: 'hop' },
        { at: 0.7, id: 'mnRabbit', x: 86, dur: 0.5 },                  // 「蹦」
        { at: 0.9, id: 'mnRabbit', anim: 'hop' },
        { at: 1.4, id: 'mnRabbit', x: 72, dur: 0.5 },                  // 「蹦」
        { at: 1.6, id: 'mnRabbit', anim: 'hop' },
        { l: 1, id: 'mnRabbit', anim: 'nod' },                          // 「手套裡住著誰呀？」
        { l: 1, at: 2.6, id: 'mnRabbit', anim: 'wiggle' },             // 「我可以進來嗎？」
        { l: 2, at: 0.4, id: 'mnMitten', anim: 'wiggle' },             // 「手套裡，傳出小老鼠的聲音」
        { l: 2, at: 1.4, id: 'mnMitten', hide: true },
        { l: 2, at: 1.4, id: 'mnMouse', show: true },
        { l: 2, at: 1.5, id: 'mnMouse', anim: 'hop' },
        { l: 3, at: 1.6, id: 'mnMouse', anim: 'nod' },                 // 「擠一擠，進來吧！」
        { l: 3, at: 2.0, fx: 'hearts', id: 'mnMouse' },
        { l: 4, id: 'mnRabbit', x: 54, y: 92, h: 30, dur: 0.8 },       // 「兔子鑽進去」
        { l: 4, at: 0.8, id: 'mnRabbit', hide: true },
        { l: 4, at: 0.8, id: 'mnMouse', hide: true },
        { l: 4, at: 0.8, id: 'mnMitten', pose: 'two', x: 37, h: 24, show: true },
        { l: 4, at: 0.9, id: 'mnMitten', anim: 'wiggle' },
        { l: 4, at: 1.6, id: 'mnMitten', h: 29, dur: 0.8 },            // 「手套變胖了一點」
        { l: 4, at: 1.9, fx: 'sparkle', id: 'mnMitten' }
      ]
    },
    { // 4 雪地：狐狸走過來，彎腰很有禮貌地敲敲手套；老鼠和兔子一起點頭；狐狸也鑽進去，手套變好胖
      bg: 'bg-snow.jpg',
      actors: [
        { id: 'mnMitten', pose: 'two', x: 37, y: 91, h: 29, loop: 'still' },
        { id: 'mnMouse', pose: 'two', x: 37, y: 91, h: 29, hidden: true },
        { id: 'mnFox', pose: 'knock', x: 115, y: 95, h: 44 }
      ],
      cues: [
        { at: 0.5, id: 'mnFox', x: 72, dur: 1.6 },                     // 「一隻狐狸走了過來」
        { l: 1, id: 'mnFox', anim: 'nod' },                            // 「手套裡住著誰呀？」敲敲
        { l: 1, at: 0.5, fx: 'sparkle', x: 55, y: 70 },
        { l: 1, at: 2.6, id: 'mnFox', anim: 'nod' },                   // 「我可以進來嗎？」
        { l: 2, at: 0.8, id: 'mnMitten', anim: 'wiggle' },             // 「想一想」
        { l: 2, at: 1.9, id: 'mnMitten', anim: 'nod' },                // 「一起點頭」
        { l: 2, at: 2.4, id: 'mnMitten', anim: 'nod' },
        { l: 3, id: 'mnMitten', hide: true },                          // 小老鼠「擠一擠，進來吧！」
        { l: 3, id: 'mnMouse', show: true },
        { l: 3, at: 0.2, id: 'mnMouse', anim: 'hop' },
        { l: 4, id: 'mnFox', x: 56, y: 92, h: 38, dur: 0.8 },          // 「狐狸也鑽進去」
        { l: 4, at: 0.8, id: 'mnFox', hide: true },
        { l: 4, at: 0.8, id: 'mnMouse', hide: true },
        { l: 4, at: 0.8, id: 'mnMitten', pose: 'three', x: 38, h: 30, show: true },
        { l: 4, at: 0.9, id: 'mnMitten', anim: 'wiggle' },
        { l: 4, at: 1.7, id: 'mnMitten', h: 36, dur: 0.8 },            // 「手套變好胖」
        { l: 4, at: 2.0, fx: 'sparkle', id: 'mnMitten' }
      ]
    },
    { // 5 雪地：大熊咚咚咚走過來，抱著自己發抖；手套口的三張臉睜大眼睛看他，狐狸說進不來
      bg: 'bg-snow.jpg',
      actors: [
        { id: 'mnMitten', pose: 'three', x: 36, y: 91, h: 36, loop: 'still' },
        { id: 'mnFox', pose: 'three', x: 36, y: 91, h: 36, hidden: true },
        { id: 'mnBear', pose: 'cold', x: 118, y: 97, h: 62 }
      ],
      cues: [
        { at: 0.3, id: 'mnBear', x: 106, dur: 0.6 },                   // 「咚」
        { at: 0.9, id: 'mnBear', x: 94, dur: 0.6 },                    // 「咚」
        { at: 1.5, id: 'mnBear', x: 76, dur: 1.2 },                    // 「咚，一隻大熊走了過來」
        { at: 2.9, id: 'mnMitten', anim: 'hop' },
        { l: 1, id: 'mnBear', anim: 'wiggle' },                        // 「我好冷喔」
        { l: 1, at: 0.6, id: 'mnBear', anim: 'wiggle' },
        { l: 1, at: 2.6, id: 'mnBear', anim: 'nod' },                  // 「我可以進來嗎？」
        { l: 2, id: 'mnMitten', hide: true },                          // 狐狸「你這麼大，進不來啦！」
        { l: 2, id: 'mnFox', show: true },
        { l: 2, at: 0.2, id: 'mnFox', anim: 'wiggle' }
      ]
    },
    { // 6 雪地：大熊低頭好傷心；小老鼠說再擠一擠；大熊頭塞進去、屁股卡在外面亂踢；一、二、三，擠進去了
      bg: 'bg-snow.jpg',
      actors: [
        { id: 'mnMitten', pose: 'three', x: 36, y: 91, h: 36, loop: 'still' },
        { id: 'mnMouse', pose: 'three', x: 36, y: 91, h: 36, hidden: true },
        { id: 'mnBear', pose: 'cold', x: 76, y: 97, h: 62 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'mnBear', anim: 'nod' },                  // 「大熊低著頭」
        { l: 0, at: 1.6, id: 'mnBear', anim: 'nod' },                  // 「好傷心」
        { l: 1, id: 'mnMitten', hide: true },                          // 小老鼠「大家再擠一擠，讓大熊進來吧！」
        { l: 1, id: 'mnMouse', show: true },
        { l: 1, at: 0.2, id: 'mnMouse', anim: 'hop' },
        { l: 1, at: 2.0, fx: 'hearts', x: 30, y: 56 },
        { l: 2, at: 0.2, id: 'mnBear', x: 58, y: 95, dur: 0.8 },      // 「大熊把頭伸進去」
        { l: 2, at: 1.0, id: 'mnBear', hide: true },
        { l: 2, at: 1.0, id: 'mnMouse', hide: true },
        { l: 2, at: 1.0, id: 'mnMitten', pose: 'stuck', x: 44, y: 93, h: 46, show: true },
        { l: 2, at: 1.9, id: 'mnMitten', anim: 'wiggle' },             // 「可是屁股進不去」
        { l: 2, at: 2.6, id: 'mnMitten', anim: 'wiggle' },
        { l: 3, at: 0.1, id: 'mnMitten', anim: 'hop' },                // 「一」
        { l: 3, at: 0.6, id: 'mnMitten', anim: 'hop' },                // 「二」
        { l: 3, at: 1.1, id: 'mnMitten', anim: 'hop' },                // 「三」
        { l: 3, at: 1.6, fx: 'puff', x: 60, y: 82 },                   // 「用力！」
        { l: 3, at: 2.5, id: 'mnMitten', pose: 'full', x: 38, y: 92, h: 46 },   // 「大熊擠進去了！」
        { l: 3, at: 2.6, id: 'mnMitten', anim: 'hop' },
        { l: 3, at: 2.7, fx: 'sparkle', x: 38, y: 60 },
        { l: 4, id: 'mnMitten', hide: true },                          // 大熊「好溫暖喔，謝謝大家！」
        { l: 4, id: 'mnBear', pose: 'full', x: 38, y: 92, h: 46, show: true },
        { l: 4, at: 0.6, fx: 'hearts', id: 'mnBear' }
      ]
    },
    { // 7 雪地：手套胖得圓滾滾；好小好小的小甲蟲在雪地上舉手問；大熊笑著叫她進來，她爬呀爬鑽進手套
      bg: 'bg-snow.jpg',
      actors: [
        { id: 'mnMitten', pose: 'full', x: 38, y: 92, h: 46, loop: 'still' },
        { id: 'mnBear', pose: 'full', x: 38, y: 92, h: 46, hidden: true },
        { id: 'mnBeetle', pose: 'ask', x: 70, y: 94, h: 10 }
      ],
      cues: [
        { l: 0, at: 1.4, fx: 'sparkle', id: 'mnBeetle' },             // 「一個好小的聲音問」
        { l: 1, id: 'mnBeetle', anim: 'hop' },                         // 「手套裡住著誰呀？」
        { l: 1, at: 2.8, id: 'mnBeetle', anim: 'hop' },                // 「我可以進來嗎？」
        { l: 2, id: 'mnMitten', hide: true },                          // 大熊「你這麼小，擠一擠，進來吧！」
        { l: 2, id: 'mnBear', show: true },
        { l: 2, at: 0.3, id: 'mnBear', anim: 'wiggle' },
        { l: 3, id: 'mnBear', hide: true },                            // 「小甲蟲爬呀爬」
        { l: 3, id: 'mnMitten', show: true },
        { l: 3, at: 0.1, id: 'mnBeetle', x: 54, y: 92, dur: 1.8 },
        { l: 3, at: 2.0, id: 'mnBeetle', hide: true },                 // 「鑽進了手套」
        { l: 3, at: 2.0, id: 'mnMitten', anim: 'wiggle' },
        { l: 3, at: 2.2, fx: 'sparkle', x: 52, y: 78 }
      ]
    },
    { // 8 雪地：手套越撐越大，碰！大家像爆米花一樣彈出來飛上天，掉進右邊的雪堆笑成一團；撐大的空手套躺在雪地上
      bg: 'bg-snow.jpg',
      actors: [
        { id: 'mnMitten', pose: 'full', x: 38, y: 92, h: 46, loop: 'still' },
        { id: 'mnBear', pose: 'fly', x: 56, y: 76, h: 40, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'mnMitten', h: 50, dur: 0.8 },            // 「手套撐呀撐」
        { l: 0, at: 0.5, id: 'mnMitten', anim: 'wiggle' },
        { l: 0, at: 1.4, id: 'mnMitten', h: 55, dur: 1.0 },            // 「越撐越大」
        { l: 0, at: 1.6, id: 'mnMitten', anim: 'wiggle' },
        { l: 1, id: 'mnMitten', pose: 'big', x: 33, y: 93, h: 46 },   // 「碰！」
        { l: 1, id: 'mnBear', show: true },
        { l: 1, at: 0.05, fx: 'puff', x: 48, y: 72 },
        { l: 1, at: 0.05, id: 'mnBear', x: 62, y: 72, h: 54, dur: 0.6 },
        { l: 1, at: 0.7, id: 'mnBear', anim: 'hop' },
        { l: 1, at: 1.2, fx: 'sparkle', x: 46, y: 30 },               // 「像爆米花一樣」
        { l: 1, at: 1.6, fx: 'sparkle', x: 70, y: 26 },
        { l: 1, at: 2.4, id: 'mnBear', anim: 'hop' },                  // 「彈了出來！」
        { l: 2, at: 0.2, id: 'mnBear', y: 67, dur: 0.8 },              // 「大家飛到半空中」
        { l: 2, at: 1.3, id: 'mnBear', x: 76, y: 92, h: 40, dur: 0.6 },// 「掉進好軟的雪堆裡」
        { l: 2, at: 1.9, id: 'mnBear', pose: 'laugh', x: 76, y: 98, h: 46 },
        { l: 2, at: 1.95, fx: 'puff', x: 64, y: 84 },
        { l: 3, id: 'mnBear', anim: 'wiggle' },                        // 大熊「真好玩！再來一次！」
        { l: 3, at: 0.9, id: 'mnBear', anim: 'hop' },
        { l: 3, at: 1.0, fx: 'hearts', id: 'mnBear' }
      ]
    },
    { // 9 傍晚：動物們躲到左邊大樹後面探頭；撐大的手套躺在雪地中間；小男孩拉著雪橇從右後小路跑回來找，奶奶提燈籠跟在後面
      bg: 'bg-snow-dusk.jpg',
      actors: [
        { id: 'mnTree', pose: 'hide', x: 18, y: 99, h: 84 },
        { id: 'mnMitten', pose: 'big', x: 41, y: 80, h: 20, loop: 'still' },
        { id: 'mnGrandma', pose: 'lantern', x: 80, y: 52, h: 14, hidden: true },
        { id: 'mnBoy', pose: 'search', x: 82, y: 54, h: 12, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.6, fx: 'sparkle', x: 82, y: 46 },               // 「有人來了！」
        { l: 0, at: 2.6, id: 'mnTree', anim: 'wiggle' },               // 「趕快躲到大樹後面」
        { l: 0, at: 3.8, id: 'mnTree', anim: 'nod' },
        { l: 1, at: 0.3, id: 'mnBoy', show: true },                    // 「是小男孩跑回來找手套」
        { l: 1, at: 0.4, id: 'mnBoy', x: 67, y: 93, h: 42, dur: 2.4 },
        { l: 1, at: 1.6, id: 'mnGrandma', show: true },
        { l: 1, at: 1.7, id: 'mnGrandma', x: 91, y: 80, h: 40, dur: 2.4 },
        { l: 2, id: 'mnBoy', anim: 'nod' },                            // 「他低著頭，在雪地裡找呀找」
        { l: 2, at: 1.2, id: 'mnBoy', anim: 'nod' },
        { l: 2, at: 1.6, id: 'mnTree', anim: 'wiggle' },
        { l: 3, id: 'mnBoy', anim: 'wiggle' },                         // 「我的手套呢？」
        { l: 3, at: 1.6, id: 'mnBoy', anim: 'wiggle' }                 // 「我的手套去哪裡了？」
      ]
    },
    { // 10 傍晚：小男孩撿起手套戴上，手套大到蓋住手肘；奶奶提燈籠笑；大樹後面的動物摀嘴偷笑
      bg: 'bg-snow-dusk.jpg',
      actors: [
        { id: 'mnTree', pose: 'hide', x: 18, y: 99, h: 84 },
        { id: 'mnMitten', pose: 'big', x: 42, y: 92, h: 20, loop: 'still' },
        { id: 'mnBoy', pose: 'happy', x: 56, y: 95, h: 52 },
        { id: 'mnGrandma', pose: 'lantern', x: 82, y: 92, h: 54 }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'sparkle', id: 'mnMitten' },             // 「小男孩找到手套」
        { l: 0, at: 1.4, id: 'mnMitten', hide: true },                 // 「開心地戴上」
        { l: 0, at: 1.4, id: 'mnBoy', anim: 'hop' },
        { l: 1, id: 'mnBoy', pose: 'big', x: 54, y: 95, h: 54 },       // 「咦？我的手套，怎麼變這麼大？」
        { l: 1, at: 0.1, id: 'mnBoy', anim: 'hop' },
        { l: 1, at: 0.3, fx: 'sparkle', x: 60, y: 42 },
        { l: 1, at: 2.0, id: 'mnBoy', anim: 'wiggle' },
        { l: 1, at: 2.2, id: 'mnGrandma', anim: 'nod' },
        { l: 2, id: 'mnTree', pose: 'giggle' },                        // 「大樹後面，動物們都笑了起來」
        { l: 2, at: 0.6, id: 'mnTree', anim: 'wiggle' },
        { l: 2, at: 1.6, id: 'mnTree', anim: 'wiggle' },
        { l: 2, at: 1.8, fx: 'notes', x: 34, y: 38 },
        { l: 3, at: 0.6, fx: 'sparkle', x: 30, y: 30 },               // 「這個祕密」
        { l: 3, at: 1.6, id: 'mnGrandma', anim: 'nod' },
        { l: 3, at: 2.0, fx: 'hearts', x: 30, y: 46 }                  // 「森林裡的動物都知道喔！」
      ]
    }
  ]
});
