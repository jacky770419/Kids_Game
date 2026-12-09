/* 蒲公英的小傘兵：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 dandelion-script.js。
   小傘兵（dlSeed）從種子到長成蒲公英都是同一個角色，這樣「小傘兵」說話時亮的一直是她：
   hi／curious／flyWave／wheee／fall（帶著白色小傘飛）→ wet（落地淋濕）→ sprout（發芽）→ bloom（長成蒲公英）。
   蒲公英媽媽（dlMom）：sun（黃花上是臉）→ bud（花苞）→ puff（白毛球，臉在花莖上）→ wave（毛球快被吹光）。
   seeds-fly 是一串兄弟姊妹（dlSeeds，不說話），bee 是第 1 頁的小配角。
   字幕圓框用第一個姿勢的頂端：小傘兵的飛行姿勢頂端都是白色小傘、臉在下半，看不到臉，所以第一個放 sprout（臉在上半）。
   方向：媽媽 sun／puff 臉往右上仰、bud 往右低頭、wave 往右揮葉子；小傘兵 hi 正面、curious 往左下看、
   flyWave 往右上飛回頭往左揮、wheee 往右飛、fall 往右下看；seeds-fly 從左下往右上排；
   風哥哥 blow／push 朝右（第 8 頁 push 翻成朝左看她）；蜜蜂朝左。
   背景：bg-meadow-*（早上、傍晚、起風）同一個構圖：地平線 y 約 70，蒲公英放 x 34–38；早上的太陽在右上 x 90、y 11；
   bg-sky-view 天空 y 35 以上，菜園旁的褐土 x 51–77、y 72–92；
   bg-soil-two 兩格：左格 x 1–49（下雨）、右格 x 51–99（出太陽），土地 y 62 以下；
   bg-garden-spring 太陽在左上、右上天空空著，地面 y 66 以下。 */
StoryData.addBook('dandelion', {
  color: '#FFD54A',
  cover: { bg: 'bg-meadow-morning.jpg', actor: 'dlSeed', pose: 'hi' },
  voices: {
    '蒲公英媽媽': { actor: 'dlMom', color: '#FFD45C' },
    '小傘兵': { actor: 'dlSeed', color: '#F7A8C8' },
    '風哥哥': { actor: 'dlWind', color: '#8FCBF5' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉（見上面說明）
    dlSeed: {
      sprout: { src: 'seed-sprout.png' },           // 發芽：根往下、頭頂兩片葉、小傘掉在右下
      hi: { src: 'seed-hi.png' },
      curious: { src: 'seed-curious.png' },
      flyWave: { src: 'seed-fly-wave.png' },
      wheee: { src: 'seed-wheee.png' },
      fall: { src: 'seed-fall.png' },
      wet: { src: 'seed-wet.png' },                 // 側躺（很扁：寬是高的 2 倍）
      bloom: { src: 'seed-bloom.png' }              // 長成蒲公英，花上綁粉紅蝴蝶結
    },
    dlMom: {
      sun: { src: 'mom-sun.png' },
      bud: { src: 'mom-bud.png' },
      puff: { src: 'mom-puff.png' },
      wave: { src: 'mom-wave.png' }
    },
    dlWind: {
      blow: { src: 'wind-blow.png' },
      push: { src: 'wind-push.png' },
      yawn: { src: 'wind-yawn.png' }
    },
    dlSeeds: { fly: { src: 'seeds-fly.png' } },
    dlBee: { fly: { src: 'bee.png' } }
  },
  taps: {
    dlSeed: ['hop', 'sparkle'],
    dlMom: ['nod', 'hearts'],
    dlWind: ['spin', 'notes'],
    dlSeeds: ['hop', 'sparkle'],
    dlBee: ['wiggle', 'hearts']
  },
  pages: [
    { // 1 春天早上的草地：蒲公英媽媽仰著黃花臉曬右上角的太陽；小蜜蜂從右邊飛過來
      bg: 'bg-meadow-morning.jpg',
      actors: [
        { id: 'dlMom', pose: 'sun', x: 36, y: 97, h: 68 },
        { id: 'dlBee', pose: 'fly', x: 112, y: 40, h: 12, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'dlBee', x: 76, y: 46, dur: 2.6 },        // 蜜蜂飛進來
        { l: 0, at: 2.6, fx: 'sparkle', x: 36, y: 36 },                 // 「黃色的蒲公英」
        { l: 1, id: 'dlMom', anim: 'nod' },                              // 「太陽好暖」
        { l: 1, at: 1.4, id: 'dlMom', anim: 'wiggle' },                 // 「我好開心！」
        { l: 1, at: 1.6, fx: 'hearts', id: 'dlMom' },
        { l: 2, at: 0.2, id: 'dlBee', x: 66, y: 36, dur: 1.4 },
        { l: 2, at: 1.2, fx: 'sparkle', x: 36, y: 38 },                 // 「像一個小太陽」
        { l: 2, at: 1.6, id: 'dlBee', anim: 'hop' }
      ]
    },
    { // 2 幾天後的傍晚：黃花合起來變成綠色花苞，媽媽閉眼「噓」
      bg: 'bg-meadow-dusk.jpg',
      actors: [
        { id: 'dlMom', pose: 'sun', x: 36, y: 97, h: 68 }
      ],
      cues: [
        { l: 0, at: 1.6, id: 'dlMom', anim: 'wiggle' },                 // 「黃色的花」
        { l: 0, at: 2.2, id: 'dlMom', pose: 'bud' },                    // 「合起來了」
        { l: 0, at: 2.2, fx: 'puff', x: 30, y: 40 },
        { l: 1, id: 'dlMom', anim: 'nod' },                              // 「噓」
        { l: 1, at: 1.4, fx: 'sparkle', x: 44, y: 34 }                  // 「寶寶們正在裡面變大」
      ]
    },
    { // 3 早上：花苞打開變成白毛球；小傘兵從毛球右上方冒出來揮手
      bg: 'bg-meadow-morning.jpg',
      actors: [
        { id: 'dlMom', pose: 'bud', x: 36, y: 97, h: 68 },
        { id: 'dlSeed', pose: 'hi', x: 46, y: 44, h: 10, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.4, id: 'dlMom', anim: 'wiggle' },                 // 「花又打開了」
        { l: 1, at: 0.4, id: 'dlMom', pose: 'puff', anim: 'hop' },     // 「它變成一顆白色的毛球！」
        { l: 1, at: 0.5, fx: 'sparkle', x: 36, y: 40 },
        { l: 2, id: 'dlSeed', show: true },                              // 「嗨！我是小傘兵！」
        { l: 2, at: 0.05, id: 'dlSeed', x: 63, y: 68, h: 38, dur: 0.9 },
        { l: 2, at: 1.0, id: 'dlSeed', anim: 'hop', loop: 'float' },
        { l: 3, at: 0.8, fx: 'sparkle', x: 30, y: 34 },                 // 「每一把白色小傘的下面」
        { l: 3, at: 2.2, fx: 'sparkle', id: 'dlSeed' }                  // 「都有一顆種子」
      ]
    },
    { // 4 起風了：小傘兵在毛球右上方，低頭往左下看媽媽；媽媽抬頭溫柔地回答
      bg: 'bg-meadow-wind.jpg',
      actors: [
        { id: 'dlMom', pose: 'puff', x: 36, y: 97, h: 68 },
        { id: 'dlSeed', pose: 'curious', x: 61, y: 56, h: 37, loop: 'float' }
      ],
      cues: [
        { l: 0, id: 'dlMom', anim: 'nod' },                              // 「孩子們」
        { l: 0, at: 1.0, fx: 'puff', x: 8, y: 40 },                     // 「風來了」
        { l: 0, at: 2.2, id: 'dlMom', anim: 'nod' },                    // 「就要出發囉」
        { l: 1, id: 'dlSeed', anim: 'wiggle' },                          // 「媽媽，我們要去哪裡？」
        { l: 1, at: 1.2, id: 'dlSeed', anim: 'nod' },
        { l: 2, at: 0.2, id: 'dlMom', anim: 'nod' },                    // 「去找新的土地」
        { l: 2, at: 0.8, fx: 'sparkle', x: 78, y: 84 },
        { l: 2, at: 2.0, fx: 'hearts', id: 'dlSeed' }                   // 「在那裡發芽」
      ]
    },
    { // 5 風哥哥在左上方往右吹；兄弟姊妹一串飛走，小傘兵也飛起來回頭揮手；媽媽揮葉子
      bg: 'bg-meadow-wind.jpg',
      actors: [
        { id: 'dlMom', pose: 'puff', x: 38, y: 97, h: 68 },
        { id: 'dlWind', pose: 'blow', x: -16, y: 38, h: 28, loop: 'float' },
        { id: 'dlSeeds', pose: 'fly', x: 52, y: 48, h: 12, hidden: true },
        { id: 'dlSeed', pose: 'flyWave', x: 50, y: 42, h: 10, hidden: true }
      ],
      cues: [
        { l: 0, id: 'dlWind', x: 12, dur: 0.8 },                         // 「呼呼！我來囉！」
        { l: 0, at: 0.9, fx: 'puff', x: 28, y: 26 },
        { l: 0, at: 1.4, id: 'dlWind', anim: 'hop' },
        { l: 0, at: 2.2, fx: 'puff', x: 28, y: 30 },                     // 「抓緊你們的小傘！」
        { l: 1, at: 0.3, fx: 'puff', x: 28, y: 28 },                     // 「風一吹」
        { l: 1, at: 0.4, id: 'dlMom', pose: 'wave' },
        { l: 1, at: 0.4, id: 'dlSeeds', show: true },
        { l: 1, at: 0.45, id: 'dlSeeds', x: 80, y: 50, h: 40, dur: 2.4 }, // 「一個接一個飛起來」
        { l: 2, id: 'dlSeeds', x: 112, y: 30, dur: 2.0 },
        { l: 2, at: 0.1, id: 'dlSeed', show: true },                     // 「我飛起來了！」
        { l: 2, at: 0.15, id: 'dlSeed', x: 66, y: 52, h: 32, dur: 1.0 },
        { l: 2, at: 1.2, id: 'dlSeed', anim: 'hop', loop: 'float' },
        { l: 2, at: 1.6, fx: 'puff', x: 28, y: 30 },
        { l: 2, at: 2.0, id: 'dlSeeds', hide: true },
        { l: 3, id: 'dlMom', anim: 'nod' },                              // 「再見」
        { l: 3, at: 0.4, id: 'dlSeed', x: 76, y: 46, h: 28, dur: 1.6 },
        { l: 3, at: 1.0, fx: 'hearts', id: 'dlMom' }                    // 「要勇敢喔！」
      ]
    },
    { // 6 天上往下看：風哥哥在後面推，小傘兵往右飛過小河和籬笆；風哥哥打哈欠飄走，小傘兵往右下飄到褐色土地
      bg: 'bg-sky-view.jpg',
      actors: [
        { id: 'dlSeed', pose: 'wheee', x: 30, y: 42, h: 30, loop: 'float' },
        { id: 'dlWind', pose: 'push', x: 10, y: 44, h: 24, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'dlSeed', x: 50, dur: 2.8 },               // 「飛過小河，飛過籬笆」
        { l: 0, at: 0.2, id: 'dlWind', x: 28, dur: 2.8 },
        { l: 1, id: 'dlSeed', anim: 'hop' },                             // 「哇，好高喔！」
        { l: 1, at: 1.4, fx: 'sparkle', id: 'dlSeed' },                 // 「真好玩！」
        { l: 1, at: 1.5, id: 'dlSeed', anim: 'hop' },
        { l: 2, id: 'dlWind', pose: 'yawn', h: 30 },                     // 「我想休息了」
        { l: 2, at: 0.3, fx: 'zzz', id: 'dlWind' },
        { l: 2, at: 1.6, id: 'dlWind', x: -18, y: 50, dur: 1.4 },       // 「再見囉！」
        { l: 2, at: 3.0, id: 'dlWind', hide: true },
        { l: 3, id: 'dlSeed', pose: 'fall' },                            // 「風停了」
        { l: 3, at: 0.6, id: 'dlSeed', x: 64, y: 84, h: 18, dur: 2.6 }, // 「掉在一塊土地上」
        { l: 3, at: 3.2, fx: 'sparkle', x: 64, y: 80 }
      ]
    },
    { // 7 兩格：左格下雨，種子淋濕變胖；右格出太陽，種子長根、冒出兩片小葉子
      bg: 'bg-soil-two.jpg',
      actors: [
        { id: 'dlSeed', pose: 'wet', x: 25, y: 85, h: 17 }
      ],
      cues: [
        { l: 0, at: 0.4, fx: 'spout', x: 25, y: 74 },                   // 「下雨了」
        { l: 0, at: 1.4, id: 'dlSeed', anim: 'wiggle' },                // 「種子喝到雨水」
        { l: 0, at: 1.6, id: 'dlSeed', h: 20, dur: 1.0 },
        { l: 1, id: 'dlSeed', hide: true },                              // 「太陽出來了」換到右格
        { l: 1, at: 0.05, id: 'dlSeed', x: 75, dur: 0.05 },
        { l: 1, at: 0.3, id: 'dlSeed', show: true },
        { l: 1, at: 0.4, fx: 'sparkle', x: 88, y: 20 },
        { l: 1, at: 1.6, fx: 'hearts', id: 'dlSeed' },                  // 「土地好溫暖」
        { l: 2, at: 0.6, id: 'dlSeed', anim: 'wiggle' },                // 「種子伸出小根」
        { l: 2, at: 1.2, id: 'dlSeed', pose: 'sprout', y: 95, h: 40, anim: 'hop', dur: 0.4 },
        { l: 2, at: 2.4, fx: 'sparkle', x: 75, y: 62 },                 // 「綠色的小葉子」
        { l: 3, id: 'dlSeed', anim: 'hop' },                             // 「我發芽了！」
        { l: 3, at: 0.3, fx: 'hearts', id: 'dlSeed' }
      ]
    },
    { // 8 又是春天的菜園旁：小芽長大，開出黃花，小傘兵變成蒲公英；風哥哥從右上方飄回來朝她笑
      bg: 'bg-garden-spring.jpg',
      actors: [
        { id: 'dlSeed', pose: 'sprout', x: 36, y: 92, h: 26 },
        { id: 'dlWind', pose: 'push', flip: true, x: 114, y: 46, h: 30, loop: 'float', hidden: true }
      ],
      cues: [
        { l: 0, at: 1.0, id: 'dlSeed', h: 34, y: 94, dur: 2.4 },        // 「過了好久，好久」
        { l: 0, at: 2.6, fx: 'sparkle', x: 36, y: 66 },                 // 「葉子變多了」
        { l: 1, id: 'dlSeed', pose: 'bloom', y: 97, h: 64, anim: 'hop', dur: 0.4 },  // 「中間開出一朵黃色的花！」
        { l: 1, at: 0.4, fx: 'sparkle', x: 36, y: 40 },
        { l: 2, id: 'dlSeed', anim: 'hop' },                             // 「我也變成蒲公英媽媽了！」
        { l: 2, at: 1.0, fx: 'hearts', id: 'dlSeed' },
        { l: 2, at: 1.2, id: 'dlWind', show: true },
        { l: 2, at: 1.25, id: 'dlWind', x: 80, dur: 1.2 },
        { l: 3, id: 'dlWind', anim: 'spin' },                            // 「等你變成白毛球」
        { l: 3, at: 1.4, fx: 'notes', id: 'dlWind' },                   // 「我再來找你！」
        { l: 3, at: 1.8, id: 'dlSeed', anim: 'nod' }
      ]
    }
  ]
});
