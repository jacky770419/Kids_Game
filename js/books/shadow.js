/* 影子跟著我：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 shadow-script.js。
   影子的做法：引擎只能左右翻、不能調透明或變形，所以公園裡的影子一律跟人畫在同一張紙偶上（深灰黑剪影、連著鞋底）。
   早上（p1～4）太陽在左邊，紙偶都是人朝左、影子往右拉長：這幾張絕對不能 flip（影子會跑到太陽那一邊）。
   中午（p5）影子只剩腳下一小團；傍晚（p6）太陽在右，duo-dusk 兩個人站右邊、影子往左。
   人加影子的紙偶很寬、腳底不在圖的正中：x 是整張圖的中心，下面每頁註解寫的是「腳在哪」，x＝腳 −（腳在圖中的比例 − 0.5）× 圖寬，
   圖寬（舞台寬的 %）＝ h × 圖的寬高比 × 2/3。腳在圖中的比例：surprise 0.15、wave 0.15、jump 0.20、hand 0.17、run 0.18、
   mom walk 0.13、point 0.17、crouch 0.25、duo-dusk 兩人腳的中間約 0.73。
   合在一起的圖：duo-hat（媽媽幫小傑戴帽子）算媽媽的姿勢 sdMom hat；duo-dusk（傍晚牽手）算小傑的姿勢 sdJie dusk（第 6 頁媽媽說話時沒有人亮）。
   牆上的手影 sdDog（open／close）、sdBird（up／down）是單獨的純黑剪影，貼在 bg-bedroom-lamp 那一圈亮光裡，交替換姿勢做動畫。
   房間裡（p7、8）沒有影子連在身上，可以翻：小傑坐在右邊床上，pj／bird 翻成朝左看牆；sleep 翻成頭枕右邊的枕頭、手往左上揮。
   背景：公園三張同構圖，草地 y 55 以下全空；早上太陽在左上 x 3–12、y 25–35；中午太陽在正上方 x 47–55、y 3–12（被頁點蓋住一半）；
   傍晚太陽在右 x 88–97、y 26–38。房間：檯燈 x 3–17、y 48–68，床頭櫃 x 1–14、y 66–85；牆上亮圈 x 27–83、y 3–75；
   床 x 72–98，床墊頂 y 62–70，枕頭在右邊 x 86–97；床左邊、檯燈右邊的地板 y 82 以下給媽媽站。 */
StoryData.addBook('shadow', {
  color: '#8FB8F0',
  cover: { bg: 'bg-park-morning.jpg', actor: 'sdJie', pose: 'wave' },
  voices: {
    '小傑': { actor: 'sdJie', color: '#8EC2F5' },
    '媽媽': { actor: 'sdMom', color: '#FFD27A' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉（圖的上緣、寬度撐滿），所以放窄長、臉在最上面的
    sdJie: {
      laugh: { src: 'jie-pj-laugh.png' },            // 睡衣盤腿坐、拍手大笑（朝右）
      surprise: { src: 'jie-surprise.png' },         // 朝左走、回頭看右邊細長的影子
      jump: { src: 'jie-jump.png' },                 // 跳在半空，影子在下面分開
      wave: { src: 'jie-wave.png' },
      hand: { src: 'jie-hand.png' },
      run: { src: 'jie-run.png' },                   // 往左跑，影子拖在右後方
      noon: { src: 'jie-noon.png' },                 // 黃帽子、彎腰看腳下一小團影子
      dusk: { src: 'duo-dusk.png' },                 // 傍晚牽著媽媽（人在右、影子往左）
      bird: { src: 'jie-bird-hands.png' },           // 睡衣盤腿坐、手往右上比小鳥
      sleep: { src: 'jie-sleep.png' }                // 蓋被子側躺，頭在左、手往右上揮
    },
    sdMom: {
      switch: { src: 'mom-switch.png' },             // 朝左、手往左下按開關，回頭往右看
      walk: { src: 'mom-walk.png' },
      point: { src: 'mom-point.png' },
      crouch: { src: 'mom-crouch.png' },             // 蹲著朝右指地上
      bottle: { src: 'mom-bottle.png' },
      hat: { src: 'duo-hat.png' },                   // 媽媽（左）幫小傑（右）戴帽子
      dog: { src: 'mom-dog-hands.png' }              // 3/4 背面，手往右上比小狗
    },
    sdDog: {
      open: { src: 'dog-shadow-open.png' },
      close: { src: 'dog-shadow-close.png' }
    },
    sdBird: {
      up: { src: 'bird-shadow-up.png' },
      down: { src: 'bird-shadow-down.png' }
    }
  },
  taps: {
    sdJie: ['hop', 'hearts'],
    sdMom: ['nod', 'hearts'],
    sdDog: ['wiggle', 'notes'],
    sdBird: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 早上的公園：小傑和媽媽從右邊往左（往太陽）走進來；小傑回頭看到地上又細又長的影子，嚇一跳
      // 小傑腳 x 16、y 92（影子拉到 x 57）；媽媽在後面，腳 x 54、y 76（影子拉到 x 94）
      bg: 'bg-park-morning.jpg',
      actors: [
        { id: 'sdJie', pose: 'surprise', x: 45, y: 92, h: 38 },
        { id: 'sdMom', pose: 'walk', x: 81, y: 76, h: 46 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'sdJie', x: 33, dur: 2.4 },               // 「去公園玩」走進來
        { l: 0, at: 0.3, id: 'sdMom', x: 71, dur: 2.4 },
        { l: 1, at: 0.4, fx: 'sparkle', x: 42, y: 88 },                // 「草地上」影子
        { l: 1, at: 1.8, id: 'sdJie', anim: 'wiggle' },                // 「好大、好高」
        { l: 1, at: 3.2, fx: 'sparkle', x: 52, y: 86 },                // 「怪東西」
        { l: 2, id: 'sdJie', anim: 'hop' },                            // 「媽媽！」
        { l: 2, at: 1.3, id: 'sdJie', anim: 'wiggle' },                // 「大巨人跟著我」
        { l: 2, at: 1.6, id: 'sdMom', anim: 'nod' }
      ]
    },
    { // 2 媽媽笑著指影子；小傑跳一下、揮揮手，影子學他
      // 小傑腳 x 16、y 92；媽媽在後面，腳 x 60、y 78
      bg: 'bg-park-morning.jpg',
      actors: [
        { id: 'sdJie', pose: 'surprise', x: 33, y: 92, h: 38 },
        { id: 'sdMom', pose: 'point', x: 71, y: 78, h: 46 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'sdMom', anim: 'nod' },                   // 「那是你的影子呀！」
        { l: 0, at: 1.2, fx: 'sparkle', x: 44, y: 88 },
        { l: 1, at: 0.2, id: 'sdJie', pose: 'jump', x: 26.5, h: 42, dur: 0.1 },  // 「小傑跳一下」
        { l: 1, at: 0.3, id: 'sdJie', anim: 'hop' },
        { l: 1, at: 1.8, id: 'sdJie', anim: 'hop' },                   // 「影子也跳一下」
        { l: 1, at: 1.9, fx: 'sparkle', x: 42, y: 86 },
        { l: 2, id: 'sdJie', pose: 'wave', x: 29, h: 38, dur: 0.1 },   // 「小傑揮揮手」
        { l: 2, at: 0.3, id: 'sdJie', anim: 'wiggle' },
        { l: 2, at: 1.7, id: 'sdJie', anim: 'wiggle' },                // 「影子也揮揮手」
        { l: 2, at: 1.8, fx: 'sparkle', x: 46, y: 84 },
        { l: 3, id: 'sdJie', pose: 'jump', x: 26.5, h: 42, dur: 0.1 }, // 「影子在學我耶！」
        { l: 3, at: 0.1, id: 'sdJie', anim: 'hop' },
        { l: 3, at: 0.5, id: 'sdMom', anim: 'nod' }
      ]
    },
    { // 3 媽媽蹲下來（左）跟小傑說：陽光被身體擋住，照不到的地方就是影子；小傑舉手看影子上的手
      // 媽媽腳 x 14、y 90；小傑腳 x 40、y 92（影子拉到 x 67）
      bg: 'bg-park-morning.jpg',
      actors: [
        { id: 'sdMom', pose: 'crouch', x: 20, y: 90, h: 40 },
        { id: 'sdJie', pose: 'hand', x: 51, y: 92, h: 38 }
      ],
      cues: [
        { l: 0, id: 'sdJie', anim: 'nod' },                            // 「影子是怎麼來的呀？」
        { l: 1, at: 0.2, fx: 'sparkle', x: 9, y: 30 },                 // 「陽光照過來」
        { l: 1, at: 1.0, id: 'sdMom', anim: 'nod' },
        { l: 1, at: 2.2, id: 'sdJie', anim: 'wiggle' },                // 「被你的身體擋住了」
        { l: 2, at: 0.6, fx: 'sparkle', x: 60, y: 86 },                // 「光照不到的地方」
        { l: 2, at: 2.0, id: 'sdMom', anim: 'nod' },                   // 「就是影子」
        { l: 2, at: 2.1, fx: 'sparkle', x: 64, y: 88 }
      ]
    },
    { // 4 小傑往左（往太陽）用力跑，影子一直拖在後面；媽媽在右後方笑
      // 小傑腳從 x 52 跑到 30 再到 14、y 92；媽媽腳 x 74、y 76
      bg: 'bg-park-morning.jpg',
      actors: [
        { id: 'sdJie', pose: 'run', x: 68, y: 92, h: 34 },
        { id: 'sdMom', pose: 'point', x: 82, y: 76, h: 44 }
      ],
      cues: [
        { l: 0, at: 1.8, id: 'sdJie', x: 46, dur: 1.6 },               // 「往太陽跑過去」
        { l: 1, at: 0.5, id: 'sdJie', x: 30, dur: 1.8 },               // 「影子一直跟在他後面」
        { l: 1, at: 1.2, fx: 'sparkle', x: 62, y: 88 },
        { l: 2, at: 0.2, id: 'sdMom', anim: 'nod' },                   // 「太陽在前面」
        { l: 2, at: 0.3, fx: 'sparkle', x: 9, y: 30 },
        { l: 2, at: 1.7, fx: 'sparkle', x: 46, y: 88 },                // 「影子就在後面」
        { l: 3, id: 'sdJie', anim: 'hop' },                            // 「我跑不掉啦！」
        { l: 3, at: 0.7, id: 'sdJie', anim: 'wiggle' }
      ]
    },
    { // 5 中午：太陽在頭頂；媽媽先幫小傑戴上黃帽子（duo-hat），然後分開：小傑低頭看腳下一小團影子，媽媽拿水壺指天上
      bg: 'bg-park-noon.jpg',
      actors: [
        { id: 'sdMom', pose: 'hat', x: 50, y: 90, h: 46 },
        { id: 'sdJie', pose: 'noon', x: 58, y: 90, h: 40, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.0, fx: 'sparkle', x: 51, y: 12 },                // 「太陽爬到頭頂」
        { l: 0, at: 1.8, id: 'sdMom', anim: 'nod' },
        { l: 1, id: 'sdMom', pose: 'bottle', x: 42, h: 54, dur: 0.1 }, // 分開：媽媽往左一點
        { l: 1, id: 'sdJie', show: true },
        { l: 1, at: 0.1, id: 'sdJie', x: 62, dur: 0.5 },
        { l: 1, at: 0.2, id: 'sdJie', anim: 'hop' },                   // 「咦？」
        { l: 1, at: 1.4, fx: 'sparkle', x: 62, y: 90 },                // 「影子變小了」
        { l: 2, at: 0.3, id: 'sdMom', anim: 'nod' },                   // 「太陽在頭上」
        { l: 2, at: 0.5, fx: 'sparkle', x: 51, y: 12 },
        { l: 2, at: 2.0, fx: 'sparkle', x: 42, y: 90 }                 // 「影子就好小」
      ]
    },
    { // 6 傍晚：太陽在右邊快下山；小傑（戴帽子）牽著媽媽站右邊、一手舉高裝巨人，兩個長長的影子往左手牽手
      // 兩人腳約 x 72、y 90（影子拉到 x 40）
      bg: 'bg-park-dusk.jpg',
      actors: [
        { id: 'sdJie', pose: 'dusk', x: 62, y: 90, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'sparkle', x: 93, y: 32 },                // 「太陽要下山了」
        { l: 0, at: 2.2, fx: 'sparkle', x: 93, y: 32 },                // 「又變低了」
        { l: 1, id: 'sdJie', anim: 'hop' },                            // 「哇」
        { l: 1, at: 1.6, fx: 'sparkle', x: 46, y: 84 },                // 「大巨人」
        { l: 1, at: 1.8, id: 'sdJie', anim: 'wiggle' },
        { l: 2, at: 0.6, fx: 'sparkle', x: 93, y: 32 },                // 「太陽越低」
        { l: 2, at: 2.2, fx: 'sparkle', x: 48, y: 86 },                // 「影子就越大」
        { l: 2, at: 2.4, id: 'sdJie', anim: 'nod' }
      ]
    },
    { // 7 晚上的房間：一開始暗暗的，媽媽按開檯燈（tint night→day），在牆上比小狗；小狗嘴巴一開一合，小傑坐在床上笑
      bg: 'bg-bedroom-lamp.jpg',
      tint: 'night',
      actors: [
        { id: 'sdMom', pose: 'switch', x: 27, y: 97, h: 62 },
        { id: 'sdJie', pose: 'laugh', flip: true, x: 85, y: 74, h: 30 },
        { id: 'sdDog', pose: 'close', x: 55, y: 60, h: 44, loop: 'still', hidden: true }
      ],
      cues: [
        { l: 0, at: 1.2, id: 'sdMom', anim: 'nod' },                   // 「打開檯燈」
        { l: 0, at: 1.4, tint: 'day' },
        { l: 0, at: 1.5, fx: 'sparkle', x: 11, y: 52 },
        { l: 1, id: 'sdMom', pose: 'dog', x: 29, dur: 0.1 },           // 「燈光也可以做影子喔」
        { l: 1, at: 0.3, id: 'sdMom', anim: 'nod' },
        { l: 1, at: 1.8, id: 'sdJie', anim: 'nod' },                   // 「你看！」
        { l: 2, at: 0.3, id: 'sdDog', show: true },                    // 「媽媽的手，在牆上變成一隻小狗」
        { l: 2, at: 1.7, id: 'sdDog', pose: 'open' },
        { l: 2, at: 2.0, id: 'sdDog', pose: 'close' },
        { l: 2, at: 2.3, id: 'sdDog', pose: 'open' },
        { l: 2, at: 2.6, id: 'sdDog', pose: 'close' },
        { l: 3, at: 0.0, id: 'sdDog', pose: 'open' },                  // 「汪」
        { l: 3, at: 0.15, id: 'sdDog', pose: 'close' },
        { l: 3, at: 0.2, id: 'sdDog', anim: 'nod' },
        { l: 3, at: 0.2, fx: 'notes', x: 70, y: 26 },
        { l: 3, at: 0.25, id: 'sdDog', pose: 'open' },                 // 「汪」
        { l: 3, at: 0.45, id: 'sdDog', pose: 'close' },
        { l: 3, at: 0.9, id: 'sdJie', anim: 'hop' },                   // 「小狗好可愛！」
        { l: 3, at: 1.2, fx: 'hearts', id: 'sdJie' },
        { l: 3, at: 1.4, id: 'sdDog', pose: 'open' }
      ]
    },
    { // 8 小傑比小鳥，翅膀一上一下拍；媽媽說要關燈，燈一關（tint night）小鳥不見，小傑躺進被子說晚安
      bg: 'bg-bedroom-lamp.jpg',
      actors: [
        { id: 'sdMom', pose: 'switch', x: 27, y: 97, h: 62 },
        { id: 'sdJie', pose: 'bird', flip: true, x: 85, y: 74, h: 34 },
        { id: 'sdBird', pose: 'up', x: 55, y: 58, h: 40, loop: 'still', hidden: true }
      ],
      cues: [
        { l: 0, at: 0.7, id: 'sdJie', anim: 'nod' },                   // 「伸出手」
        { l: 0, at: 1.8, id: 'sdBird', show: true },                   // 「做出一隻小鳥」
        { l: 0, at: 2.1, fx: 'sparkle', x: 55, y: 30 },
        { l: 1, at: 0.2, id: 'sdBird', pose: 'down' },                 // 「看，我的小鳥在飛！」
        { l: 1, at: 0.6, id: 'sdBird', pose: 'up' },
        { l: 1, at: 1.0, id: 'sdBird', pose: 'down' },
        { l: 1, at: 1.4, id: 'sdBird', pose: 'up' },
        { l: 1, at: 1.5, id: 'sdBird', y: 52, dur: 0.6 },
        { l: 1, at: 1.8, id: 'sdBird', pose: 'down' },
        { l: 1, at: 2.2, id: 'sdBird', pose: 'up' },
        { l: 1, at: 2.2, id: 'sdBird', y: 58, dur: 0.6 },
        { l: 2, at: 0.2, id: 'sdMom', anim: 'nod' },                   // 「好晚了，我們要關燈囉」
        { l: 2, at: 0.6, id: 'sdBird', pose: 'down' },
        { l: 2, at: 1.2, id: 'sdBird', pose: 'up' },
        { l: 3, at: 0.2, tint: 'night' },                              // 「燈一關」
        { l: 3, at: 0.3, id: 'sdBird', hide: true },
        { l: 3, at: 0.5, id: 'sdJie', pose: 'sleep', x: 85, y: 75, h: 21, dur: 0.1 },
        { l: 4, at: 0.2, id: 'sdJie', anim: 'wiggle' },                // 「晚安，影子」
        { l: 4, at: 1.6, fx: 'zzz', id: 'sdJie' }                      // 「明天見」
      ]
    }
  ]
});
