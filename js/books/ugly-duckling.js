/* 醜小鴨：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 ugly-duckling-script.js。
   醜小鴨（udDuck）從灰色小鴨一路長成小天鵝都是同一個角色，「醜小鴨」說話時亮的一直是他：
   hatch（剛出殼）→ sad（第 3 頁水上低頭）→ leave（往右走、回頭往左看、掉淚）→ lookUp（秋天坐著往右上看）
   → shiver（縮成一團發抖）→ basket（窩在籃子裡）→ fly（大半變白、往右上飛）→ swan（站著的白天鵝，朝左）
   → back（背影低頭看水）→ look（浮在水上往右下看）→ happy（朝左、翅膀微張開心笑）。
   合在一起的圖：momduck-nest（媽媽坐在草窩上、窩裡五顆蛋）算鴨媽媽的 nest；mom-hug-hero（媽媽在左抱小天鵝）算鴨媽媽的 hug。
   小鴨們（udChicks）四隻一張：hatch 朝左上叫媽媽、laugh 朝左回頭笑、play 圍圈圈、sorry 朝右低頭。
   天鵝三隻：說話的那隻 udSwan（swim／bow，朝左），另外兩隻 udSwanB、udSwanC 用同一張 swan-swim；第 9、11 頁用三隻一張的 udSwans。
   第 10 頁水裡的倒影（udReflect）：引擎不能上下翻、不能調透明，所以用預先做好的 hero-reflect.png
   （hero-look 上下翻、半透明、往下越淡、帶一點藍）。
   方向：鴨媽媽 nest／surprised／guard 都朝右（guard 翅膀往左張開護著後面）；爺爺 squat 朝左伸手、wave 朝右上揮手；
   flock-fly 一群往右上飛；young-fly 往右上飛。
   背景：bg-pond-spring 水面 y 40–66，左邊蘆葦 x 0–20，下方草地 y 68 以下；bg-pond-summer 水面 y 40–75；
   bg-pond-dusk-path 池塘在左後 x 0–50、y 42–55，小路從左下彎到右後；bg-lake-autumn 左邊蘆葦 x 0–25，落葉地 y 76 以下；
   bg-lake-winter 冰面 y 45–72、雪堆 x 33、y 57；bg-cabin-night 左邊火爐 x 0–38、地板 y 70 以下、右邊搖椅 x 75–98；
   bg-cabin-spring 小屋 x 0–45、門口台階 x 17–40、y 67–80；bg-pond-close 幾乎全是水面。 */
StoryData.addBook('ugly-duckling', {
  color: '#9FB8D8',
  cover: { bg: 'bg-pond-spring.jpg', actor: 'udDuck', pose: 'lookUp' },
  voices: {
    '醜小鴨': { actor: 'udDuck', color: '#A9B4C2' },
    '鴨媽媽': { actor: 'udMom', color: '#8FC8F0' },
    '小鴨們': { actor: 'udChicks', color: '#FFD84D' },
    '農夫爺爺': { actor: 'udFarmer', color: '#E07A5F' },
    '天鵝': { actor: 'udSwan', color: '#C9B8F0' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    udDuck: {
      lookUp: { src: 'duckling-look-up.png' },
      hatch: { src: 'duckling-hatch.png' },          // 站在裂開的大蛋殼中間
      sad: { src: 'duckling-sad-swim.png' },
      leave: { src: 'duckling-leave.png' },
      shiver: { src: 'duckling-shiver.png' },
      basket: { src: 'duckling-basket.png' },        // 連籃子
      fly: { src: 'young-fly.png' },
      swan: { src: 'swan-hero.png' },
      back: { src: 'hero-back.png' },
      look: { src: 'hero-look.png' },
      happy: { src: 'hero-happy.png' }
    },
    udMom: {
      surprised: { src: 'momduck-surprised.png' },
      nest: { src: 'momduck-nest.png' },             // 連草窩和蛋
      guard: { src: 'momduck-guard.png' },
      hug: { src: 'mom-hug-hero.png' }               // 媽媽（左）抱小天鵝（右）
    },
    udChicks: {
      hatch: { src: 'chicks-hatch.png' },
      laugh: { src: 'chicks-laugh.png' },
      play: { src: 'chicks-play.png' },
      sorry: { src: 'chicks-sorry.png' }
    },
    udFarmer: {
      wave: { src: 'farmer-wave.png' },
      squat: { src: 'farmer-squat.png' }
    },
    udSwan: {
      swim: { src: 'swan-swim.png' },
      bow: { src: 'swan-bow.png' }
    },
    udSwanB: { swim: { src: 'swan-swim.png' } },
    udSwanC: { swim: { src: 'swan-swim.png' } },
    udSwans: { three: { src: 'swans-three.png' } },
    udFlock: { fly: { src: 'flock-fly.png' } },
    udNest: { hatched: { src: 'nest-hatched.png' } },
    udReflect: { look: { src: 'hero-reflect.png' } }
  },
  taps: {
    udDuck: ['hop', 'hearts'],
    udMom: ['nod', 'hearts'],
    udChicks: ['hop', 'notes'],
    udFarmer: ['nod', 'hearts'],
    udSwan: ['nod', 'sparkle'],
    udSwanB: ['wiggle', 'sparkle'],
    udSwanC: ['wiggle', 'sparkle'],
    udSwans: ['wiggle', 'sparkle'],
    udFlock: ['wiggle', 'sparkle'],
    udNest: ['wiggle', 'sparkle'],
    udReflect: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 春天的池塘：鴨媽媽坐在蘆葦前的草窩上，窩裡五顆蛋，最前面一顆特別大的灰蛋
      bg: 'bg-pond-spring.jpg',
      actors: [
        { id: 'udMom', pose: 'nest', x: 24, y: 92, h: 42 }
      ],
      cues: [
        { l: 0, at: 1.9, fx: 'sparkle', x: 70, y: 80 },               // 「開滿了小花」
        { l: 0, at: 2.6, fx: 'sparkle', x: 88, y: 88 },
        { l: 1, at: 0.6, id: 'udMom', anim: 'nod' },                  // 「鴨媽媽坐在窩裡」
        { l: 1, at: 1.7, id: 'udMom', anim: 'wiggle' },               // 「等寶寶出來」
        { l: 2, at: 0.4, fx: 'sparkle', x: 26, y: 78 },               // 「有一顆蛋」
        { l: 2, at: 1.3, id: 'udMom', anim: 'wiggle' },               // 「特別大」
        { l: 2, at: 1.5, fx: 'sparkle', x: 26, y: 78 },
        { l: 3, id: 'udMom', anim: 'nod' },                           // 「小寶寶，快出來吧！」
        { l: 3, at: 1.2, fx: 'hearts', id: 'udMom' }
      ]
    },
    { // 2 同一個草窩：媽媽站起來，四隻小黃鴨一隻一隻冒出來；最後大蛋裡鑽出灰色小鴨；媽媽歪頭好驚訝
      bg: 'bg-pond-spring.jpg',
      actors: [
        { id: 'udNest', pose: 'hatched', x: 26, y: 92, h: 21, hidden: true },
        { id: 'udMom', pose: 'nest', x: 24, y: 92, h: 42 },
        { id: 'udChicks', pose: 'hatch', x: 47, y: 93, h: 34, hidden: true },
        { id: 'udDuck', pose: 'hatch', x: 76, y: 94, h: 34, hidden: true }
      ],
      cues: [
        { at: 0.1, id: 'udNest', show: true },                        // 媽媽站起來，窩裡只剩蛋殼
        { at: 0.1, id: 'udMom', pose: 'surprised', x: 12, y: 84, h: 38, anim: 'hop' },
        { l: 0, at: 0.2, id: 'udChicks', show: true, anim: 'hop' },   // 「一個」
        { l: 0, at: 0.2, fx: 'puff', x: 40, y: 72 },
        { l: 0, at: 0.6, id: 'udChicks', anim: 'hop' },               // 「兩個」
        { l: 0, at: 1.4, id: 'udChicks', anim: 'hop' },               // 「三個」
        { l: 0, at: 2.0, id: 'udChicks', anim: 'hop' },               // 「四個」
        { l: 0, at: 3.1, fx: 'sparkle', id: 'udChicks' },             // 「小黃鴨出來了！」
        { l: 1, id: 'udChicks', anim: 'wiggle' },                     // 「媽媽好！」
        { l: 1, at: 0.3, fx: 'notes', id: 'udChicks' },
        { l: 2, at: 0.7, id: 'udNest', anim: 'wiggle' },              // 「最後一顆大蛋裡」
        { l: 2, at: 1.5, id: 'udDuck', show: true, anim: 'hop' },     // 「出來一隻」
        { l: 2, at: 1.6, fx: 'puff', x: 72, y: 74 },
        { l: 2, at: 2.3, fx: 'sparkle', id: 'udDuck' },               // 「灰色的小鴨」
        { l: 3, id: 'udDuck', anim: 'nod' },                          // 「媽媽好。」
        { l: 4, id: 'udMom', anim: 'wiggle' },                        // 「咦」歪頭
        { l: 4, at: 1.0, id: 'udMom', anim: 'nod' }                   // 「跟大家不一樣呢」
      ]
    },
    { // 3 夏天的池塘：媽媽在最前面游，小黃鴨排一排回頭笑；灰色小鴨落在最後低頭；媽媽游回來張開翅膀護著他
      bg: 'bg-pond-summer.jpg',
      actors: [
        { id: 'udDuck', pose: 'sad', x: 15, y: 74, h: 22, loop: 'float' },
        { id: 'udChicks', pose: 'laugh', x: 50, y: 71, h: 15, loop: 'float' },
        { id: 'udMom', pose: 'guard', x: 82, y: 70, h: 28, loop: 'float' }
      ],
      cues: [
        { at: 0.4, id: 'udMom', x: 84, dur: 2.0 },                    // 「鴨媽媽帶大家去游泳」
        { at: 0.4, id: 'udChicks', x: 54, dur: 2.0 },
        { l: 0, at: 2.5, fx: 'sparkle', x: 50, y: 58 },               // 「游泳」
        { l: 1, id: 'udChicks', anim: 'wiggle' },                     // 「你好醜喔！」
        { l: 1, at: 0.6, id: 'udChicks', anim: 'hop' },
        { l: 1, at: 1.4, id: 'udChicks', anim: 'wiggle' },            // 「灰色的」
        { l: 1, at: 2.4, id: 'udChicks', anim: 'hop' },               // 「大腳丫！」
        { l: 2, at: 0.6, id: 'udDuck', anim: 'nod' },                 // 「低下頭」
        { l: 2, at: 1.7, id: 'udDuck', anim: 'wiggle' },              // 「好傷心」
        { l: 3, id: 'udDuck', anim: 'nod' },                          // 「我真的很醜嗎？」
        { l: 4, id: 'udMom', x: 31, y: 71, dur: 0.8 },                // 媽媽游回來，翅膀護著醜小鴨
        { l: 4, at: 0.8, id: 'udMom', anim: 'nod' },                  // 「不要笑他」
        { l: 4, at: 1.6, id: 'udDuck', anim: 'hop' },                 // 「他最會游泳了！」
        { l: 4, at: 1.8, fx: 'sparkle', id: 'udDuck' },
        { l: 4, at: 2.2, fx: 'hearts', id: 'udMom' }
      ]
    },
    { // 4 夏天傍晚：小黃鴨在遠遠的池塘邊圍圈圈玩；醜小鴨一個人沿著小路往右後方走，一邊回頭一邊掉眼淚
      bg: 'bg-pond-dusk-path.jpg',
      actors: [
        { id: 'udChicks', pose: 'play', x: 24, y: 60, h: 15 },
        { id: 'udDuck', pose: 'leave', x: 34, y: 82, h: 26 }
      ],
      cues: [
        { l: 0, at: 1.2, id: 'udChicks', anim: 'hop' },               // 「小鴨們」
        { l: 0, at: 2.0, fx: 'notes', id: 'udChicks' },
        { l: 0, at: 3.1, id: 'udChicks', anim: 'wiggle' },            // 「不跟他玩」
        { l: 1, id: 'udDuck', anim: 'nod' },                          // 「沒有人喜歡我。」
        { l: 1, at: 1.9, id: 'udDuck', anim: 'wiggle' },              // 「我去別的地方吧。」
        { l: 2, at: 0.5, id: 'udDuck', x: 52, y: 67, h: 19, dur: 1.8 },  // 「離開池塘」
        { l: 2, at: 2.4, id: 'udDuck', x: 77, y: 53, h: 13, dur: 1.6 },  // 「走了好遠，好遠」
        { l: 3, id: 'udDuck', x: 88, y: 39, h: 8, dur: 2.2 },         // 「一邊走，一邊掉眼淚」
        { l: 3, at: 2.2, id: 'udDuck', hide: true }
      ]
    },
    { // 5 秋天的湖邊：醜小鴨躲在蘆葦叢前，抬頭看一群白色大鳥往右上飛過去
      bg: 'bg-lake-autumn.jpg',
      actors: [
        { id: 'udDuck', pose: 'lookUp', x: 26, y: 95, h: 34 },
        { id: 'udFlock', pose: 'fly', x: 36, y: 62, h: 32, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.7, fx: 'sparkle', x: 60, y: 76 },               // 「樹葉變黃」
        { l: 0, at: 2.7, fx: 'puff', x: 70, y: 84 },                  // 「掉了滿地」
        { l: 1, at: 0.4, id: 'udDuck', anim: 'nod' },                 // 「醜小鴨一個人」
        { l: 1, at: 1.5, id: 'udDuck', anim: 'wiggle' },              // 「躲在蘆葦裡」
        { l: 2, at: 1.2, id: 'udFlock', show: true },                 // 「天上飛過一群白色的大鳥」
        { l: 2, at: 1.3, id: 'udFlock', x: 56, y: 50, dur: 2.4 },
        { l: 2, at: 2.2, fx: 'sparkle', x: 56, y: 30 },
        { l: 3, id: 'udDuck', anim: 'hop' },                          // 「哇，好美的鳥！」
        { l: 3, at: 0.1, id: 'udFlock', x: 70, y: 44, dur: 2.2 },
        { l: 3, at: 1.0, fx: 'sparkle', id: 'udDuck' },
        { l: 3, at: 2.2, id: 'udDuck', anim: 'hop' },                 // 「我也好想飛！」
        { l: 3, at: 2.5, id: 'udFlock', x: 116, y: 22, dur: 1.4 }
      ]
    },
    { // 6 冬天的湖：結冰、下雪；醜小鴨縮成一團，在雪堆旁的冰上發抖
      bg: 'bg-lake-winter.jpg',
      actors: [
        { id: 'udDuck', pose: 'shiver', x: 47, y: 77, h: 35 }
      ],
      cues: [
        { l: 0, at: 1.2, id: 'udDuck', anim: 'wiggle' },              // 「好冷」
        { l: 0, at: 1.9, id: 'udDuck', anim: 'wiggle' },              // 「好冷」
        { l: 1, at: 0.6, fx: 'sparkle', x: 70, y: 60 },               // 「結冰了」
        { l: 1, at: 2.0, fx: 'sparkle', x: 30, y: 30 },               // 「雪一直下」
        { l: 1, at: 2.6, fx: 'sparkle', x: 75, y: 24 },
        { l: 2, at: 0.2, id: 'udDuck', h: 32, dur: 0.6 },             // 「縮成一團」
        { l: 2, at: 1.8, id: 'udDuck', anim: 'wiggle' },              // 「一直發抖」
        { l: 2, at: 2.2, id: 'udDuck', anim: 'wiggle' },
        { l: 3, id: 'udDuck', anim: 'wiggle' },                       // 「好冷喔」
        { l: 3, at: 1.6, id: 'udDuck', anim: 'nod' },                 // 「我好餓」
        { l: 3, at: 2.8, id: 'udDuck', anim: 'nod' }                  // 「好想媽媽」
      ]
    },
    { // 7 爺爺家的小木屋，晚上：火爐前一個稻草籃，醜小鴨窩在裡面；爺爺蹲著伸手摸摸他
      bg: 'bg-cabin-night.jpg',
      actors: [
        { id: 'udDuck', pose: 'basket', x: 38, y: 92, h: 32 },
        { id: 'udFarmer', pose: 'squat', x: 65, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.7, id: 'udFarmer', anim: 'nod' },               // 「農夫爺爺」
        { l: 0, at: 2.1, fx: 'hearts', id: 'udDuck' },                // 「把他抱回家」
        { l: 1, id: 'udFarmer', anim: 'nod' },                        // 「小傢伙，別怕。」
        { l: 1, at: 2.3, fx: 'sparkle', x: 16, y: 56 },               // 「火爐邊」
        { l: 1, at: 3.0, id: 'udFarmer', anim: 'nod' },               // 「取暖吧」
        { l: 2, id: 'udDuck', anim: 'wiggle' },                       // 「好溫暖！」
        { l: 2, at: 1.0, fx: 'hearts', id: 'udDuck' },                // 「謝謝爺爺！」
        { l: 2, at: 1.2, id: 'udDuck', anim: 'hop' },
        { l: 3, at: 1.6, fx: 'zzz', id: 'udDuck' }                    // 「過完了冬天」
      ]
    },
    { // 8 春天，爺爺家門口：長大變白的醜小鴨張開翅膀用力一拍，飛起來了；爺爺在門口揮手
      bg: 'bg-cabin-spring.jpg',
      actors: [
        { id: 'udFarmer', pose: 'wave', x: 40, y: 90, h: 48 },
        { id: 'udDuck', pose: 'fly', x: 66, y: 90, h: 30 }
      ],
      cues: [
        { l: 0, at: 1.6, fx: 'sparkle', x: 18, y: 86 },               // 「冰化了」
        { l: 0, at: 2.6, fx: 'sparkle', x: 92, y: 40 },               // 「花開了」
        { l: 1, at: 0.9, id: 'udDuck', anim: 'wiggle' },              // 「張開翅膀」
        { l: 1, at: 1.8, id: 'udDuck', anim: 'hop' },                 // 「用力一拍」
        { l: 1, at: 1.9, fx: 'puff', x: 62, y: 86 },
        { l: 2, id: 'udDuck', x: 70, y: 66, h: 32, dur: 1.0 },        // 「咦？我會飛了！」
        { l: 2, at: 1.8, id: 'udDuck', x: 76, y: 48, dur: 1.0 },      // 「我飛起來了！」
        { l: 2, at: 2.0, fx: 'sparkle', id: 'udDuck' },
        { l: 3, id: 'udFarmer', anim: 'hop' },                        // 「去吧，小傢伙！」
        { l: 3, at: 0.6, id: 'udDuck', x: 118, y: 14, h: 22, dur: 2.0 },  // 「去找你的家！」
        { l: 3, at: 1.6, fx: 'hearts', id: 'udFarmer' }
      ]
    },
    { // 9 小時候的池塘：他飛回來落在岸邊；池塘裡三隻白天鵝；他擔心地背過身，低頭看水
      bg: 'bg-pond-spring.jpg',
      actors: [
        { id: 'udSwans', pose: 'three', x: 72, y: 64, h: 28, loop: 'float', hidden: true },
        { id: 'udDuck', pose: 'fly', x: -12, y: 20, h: 24 }
      ],
      cues: [
        { l: 0, id: 'udDuck', x: 22, y: 50, dur: 1.4 },               // 「他飛呀飛」
        { l: 0, at: 1.4, id: 'udDuck', x: 32, y: 90, h: 30, dur: 1.2 },  // 「飛回了小時候的池塘」
        { l: 0, at: 2.6, id: 'udDuck', pose: 'swan', flip: true, h: 42, anim: 'hop' },
        { l: 0, at: 2.7, fx: 'puff', x: 34, y: 86 },
        { l: 1, at: 0.8, id: 'udSwans', show: true },                 // 「有三隻白天鵝」
        { l: 1, at: 0.9, fx: 'sparkle', id: 'udSwans' },
        { l: 1, at: 1.8, id: 'udSwans', anim: 'wiggle' },
        { l: 2, id: 'udDuck', anim: 'wiggle' },                       // 「我這麼醜」
        { l: 2, at: 1.6, id: 'udDuck', anim: 'nod' },                 // 「他們會不會笑我？」
        { l: 3, at: 0.2, id: 'udDuck', pose: 'back', flip: false, x: 36, y: 84, h: 40 },  // 「他低下頭」
        { l: 3, at: 1.5, fx: 'sparkle', x: 34, y: 60 }                // 「看到水裡的自己」
      ]
    },
    { // 10 近看水面：水裡的倒影是一隻雪白的天鵝；三隻天鵝從右邊游過來，帶頭的低頭打招呼
      bg: 'bg-pond-close.jpg',
      actors: [
        { id: 'udDuck', pose: 'look', x: 32, y: 56, h: 34, loop: 'float' },
        { id: 'udReflect', pose: 'look', x: 32, y: 90, h: 34, loop: 'sway' },
        { id: 'udSwan', pose: 'swim', x: 118, y: 62, h: 30, loop: 'float' },
        { id: 'udSwanB', pose: 'swim', x: 132, y: 54, h: 24, loop: 'float' },
        { id: 'udSwanC', pose: 'swim', x: 140, y: 72, h: 30, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.2, fx: 'sparkle', x: 32, y: 74 },               // 「水裡」
        { l: 0, at: 1.6, id: 'udReflect', anim: 'wiggle' },           // 「白色的大鳥」
        { l: 0, at: 2.6, fx: 'sparkle', x: 28, y: 80 },               // 「又美又亮」
        { l: 0, at: 3.0, fx: 'sparkle', x: 38, y: 70 },
        { l: 1, id: 'udDuck', anim: 'nod' },                          // 「這是我嗎？」
        { l: 1, at: 1.2, id: 'udDuck', anim: 'hop' },                 // 「我變成天鵝了！」
        { l: 1, at: 1.4, fx: 'sparkle', id: 'udDuck' },
        { l: 2, id: 'udSwan', x: 58, y: 64, dur: 1.6 },                      // 「三隻天鵝游過來」
        { l: 2, id: 'udSwanB', x: 74, y: 52, dur: 1.6 },
        { l: 2, id: 'udSwanC', x: 89, y: 74, dur: 1.6 },
        { l: 2, at: 1.6, id: 'udDuck', pose: 'happy', flip: true },   // 轉過來看天鵝
        { l: 2, at: 1.6, id: 'udReflect', hide: true },
        { l: 2, at: 1.7, id: 'udSwan', pose: 'bow', h: 21 },          // 「低頭向他打招呼」
        { l: 3, id: 'udSwan', anim: 'nod' },                          // 「你好，新朋友！」
        { l: 3, at: 0.6, fx: 'hearts', id: 'udDuck' },
        { l: 3, at: 1.3, id: 'udSwanB', anim: 'wiggle' },             // 「一起來游泳吧！」
        { l: 3, at: 1.5, id: 'udSwanC', anim: 'wiggle' }
      ]
    },
    { // 11 春天的池塘：雪白的小天鵝和三隻天鵝；鴨媽媽和小鴨們游過來，媽媽抱住他，小鴨們低頭道歉
      bg: 'bg-pond-spring.jpg',
      actors: [
        { id: 'udSwans', pose: 'three', x: 88, y: 60, h: 26, loop: 'float' },
        { id: 'udDuck', pose: 'happy', x: 67, y: 66, h: 34, loop: 'float' },
        { id: 'udMom', pose: 'guard', x: -10, y: 64, h: 24, loop: 'float' },
        { id: 'udChicks', pose: 'sorry', x: -14, y: 70, h: 10, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 1.4, fx: 'sparkle', id: 'udDuck' },               // 「是一隻小天鵝」
        { l: 0, at: 2.2, id: 'udDuck', anim: 'hop' },
        { l: 1, id: 'udMom', x: 36, dur: 2.0 },                       // 「鴨媽媽和小鴨們，也游過來了」
        { l: 1, at: 0.6, id: 'udChicks', x: 47, dur: 2.0 },
        { l: 2, id: 'udDuck', hide: true },                           // 「孩子，歡迎回家！」抱在一起
        { l: 2, id: 'udMom', pose: 'hug', x: 60, y: 67, h: 40 },
        { l: 2, at: 0.3, fx: 'hearts', id: 'udMom' },
        { l: 3, id: 'udChicks', anim: 'nod' },                        // 「對不起」
        { l: 3, at: 1.4, id: 'udChicks', anim: 'nod' },               // 「我們不該笑你」
        { l: 4, id: 'udMom', pose: 'guard', x: 36, y: 64, h: 24 },    // 「沒關係！」
        { l: 4, id: 'udDuck', show: true, anim: 'hop' },
        { l: 4, at: 0.9, fx: 'hearts', id: 'udDuck' },                // 「大家一起玩吧！」
        { l: 4, at: 1.2, id: 'udChicks', anim: 'hop' },
        { l: 4, at: 1.4, id: 'udSwans', anim: 'wiggle' }
      ]
    }
  ]
});
