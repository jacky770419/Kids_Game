/* 小熊在市場走丟了：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 bear-lost-script.js。
   小熊、熊媽媽跟《小熊不想睡覺》《小熊生氣了》同一套，大小照那幾本：小熊站著 h 46、熊媽媽 h 61～63；
   猴子阿姨比熊媽媽矮一點 h 56，蹲著用 k 縮到跟小熊差不多高。角色 id 一律 bl 開頭。
   兩隻熊畫在一起的圖（duo-market、duo-hug、duo-exit）小熊、熊媽媽各登記一份同一張圖，兩份疊在同一個位置，
   誰說話就亮誰那份（新的先出現、舊的 0.35 秒後才藏）。上面那份＝actors 裡排後面的。
   想像泡泡 bubble-one／two 登記成熊媽媽的姿勢（泡泡裡是媽媽在叮嚀，她說話時亮的就是泡泡）；
   泡泡的小圓圈在左下，要放在小熊頭的右上方，不能 flip。
   方向：bear-bubble／ask／breathe 朝右；bear-lost 身體朝右、頭回頭往左；bear-three 朝左（第 6 頁 flip 成朝右）；
   duo-market 往右走（媽媽左、小熊右）；duo-exit 往左走（小熊左、媽媽右）；duo-hug 媽媽左、小熊右；
   mama-pay 朝左；monkey（設定圖，吹泡泡、拿泡泡棒）朝左；monkey-mic 朝左；monkey-squat 朝右（第 6 頁 flip 成朝左，
   猴子阿姨整本都在小熊右邊，跟第 5 頁一樣）。
   背景：bg-market 入口拱門柱子 x 18–25、x 74–81，前面石板廣場 y 75 以下；
   bg-fruit 左邊水果攤 x 1–57（檯子底 y 70），右邊玩具攤 x 74–100，石板地 y 70 以下；
   bg-aisle 左右兩邊是大動物的腳（左 x 0–36、右 x 72–100），中間 x 36–70 空著；
   bg-toy-stall 右邊玩具攤：風車架 x 38–58、檯子 x 57–97（檯面 y 57、底 y 73），喇叭在右上 x 88–98、y 20–32；
     左邊到中間石板地 y 58 以下留空。 */
(function () {
  'use strict';
  // 換人說話：先亮 on 那份、0.35 秒後再藏 off 那份
  const say = (l, on, off, at) => [
    { l: l, at: at || 0, id: on, show: true },
    { l: l, at: (at || 0) + 0.35, id: off, hide: true }
  ];

  StoryData.addBook('bear-lost', {
    color: '#F7B8CB',
    cover: { bg: 'bg-fruit.jpg', actor: 'blBear', pose: 'bubble' },
    voices: {
      '小熊': { actor: 'blBear', color: '#E9B98A' },
      '熊媽媽': { actor: 'blMama', color: '#F7B8CB' },
      '猴子阿姨': { actor: 'blMonkey', color: '#B5E07A' }
    },
    sprites: {
      // 字幕圓框用第一個姿勢的臉
      blBear: {
        bubble: { src: 'bear-bubble.png' },             // 往右走、伸手抓泡泡
        lost: { src: 'bear-lost.png' },                 // 回頭往左看、快哭了
        breathe: { src: 'bear-breathe-stand.png' },     // 站好、手放肚子吐氣，朝右
        ask: { src: 'bear-ask.png' },                   // 抬頭往右上看、手指碰手指
        three: { src: 'bear-three.png' },               // 比三根手指、另一手往左伸，朝左
        duo: { src: 'duo-market.png' },                 // ↓ 合照，blMama 也有一份
        hug: { src: 'duo-hug.png' },
        exit: { src: 'duo-exit.png' }
      },
      blMama: {
        pay: { src: 'mama-pay.png' },                   // 低頭打開錢包，朝左
        think1: { src: 'bubble-one.png' },              // 想像泡泡：媽媽比一根手指
        think2: { src: 'bubble-two.png' },              // 想像泡泡：媽媽比兩根手指
        duo: { src: 'duo-market.png' },                 // 媽媽（左）牽小熊（右）往右走
        hug: { src: 'duo-hug.png' },                    // 媽媽（左）跪著抱小熊（右）
        exit: { src: 'duo-exit.png' }                   // 小熊（左）牽媽媽（右）往左走
      },
      blMonkey: {
        squat: { src: 'monkey-squat.png', k: 0.8 },     // 蹲著往右伸手
        blow: { src: 'monkey.png' },                    // 設定圖：拿泡泡棒吹泡泡、揮手，朝左
        mic: { src: 'monkey-mic.png' }                  // 拿麥克風說話，朝左
      },
      // 道具：一群彩色泡泡
      blBubbles: {
        float: { src: 'bubbles.png' }
      }
    },
    taps: {
      blBear: ['hop', 'hearts'],
      blMama: ['nod', 'hearts'],
      blMonkey: ['wiggle', 'sparkle'],
      blBubbles: ['wiggle', 'sparkle']
    },
    pages: [
      { // 1 市場入口：熊媽媽牽著小熊往右走進市場，小熊東張西望
        bg: 'bg-market.jpg',
        actors: [
          { id: 'blMama', pose: 'duo', x: 24, y: 97, h: 63, hidden: true },
          { id: 'blBear', pose: 'duo', x: 24, y: 97, h: 63 }
        ],
        cues: [
          { l: 0, at: 0.2, id: 'blBear', x: 46, dur: 1.9 },                    // 「小熊跟媽媽去市場」
          { l: 0, at: 0.2, id: 'blMama', x: 46, dur: 1.9 },
          { l: 0, at: 1.6, fx: 'sparkle', x: 50, y: 50 },
          ...say(1, 'blMama', 'blBear'),                                        // 「人好多，要牽好媽媽的手喔」
          { l: 1, at: 0.2, id: 'blMama', anim: 'nod' },
          { l: 1, at: 1.9, id: 'blMama', anim: 'nod' },                       // 「牽好媽媽的手」
          ...say(2, 'blBear', 'blMama'),                                        // 「好，我牽好了！」
          { l: 2, at: 0.1, id: 'blBear', anim: 'hop' },
          { l: 2, at: 0.8, fx: 'hearts', x: 52, y: 52 }
        ]
      },
      { // 2 水果攤：媽媽低頭拿錢買蘋果；泡泡從右邊玩具攤飄過來，小熊數泡泡、追著走
        bg: 'bg-fruit.jpg',
        actors: [
          { id: 'blMama', pose: 'pay', x: 30, y: 96, h: 61 },
          { id: 'blBear', pose: 'bubble', x: 52, y: 96, h: 46 },
          { id: 'blBubbles', pose: 'float', x: 88, y: 50, h: 24, hidden: true, loop: 'float' }
        ],
        cues: [
          { l: 0, at: 0.4, id: 'blMama', anim: 'nod' },                       // 「放開手」
          { l: 0, at: 1.3, id: 'blMama', anim: 'wiggle' },                    // 「拿錢」
          { l: 1, at: 0.4, id: 'blBubbles', show: true },                     // 「好多泡泡飄過來」
          { l: 1, at: 0.4, id: 'blBubbles', x: 68, y: 46, dur: 1.6 },
          { l: 2, id: 'blBear', anim: 'hop' },                                  // 「哇！」
          { l: 2, at: 0.64, id: 'blBear', anim: 'nod' },                      // 「一個」
          { l: 2, at: 0.64, fx: 'sparkle', x: 63, y: 34 },
          { l: 2, at: 1.28, id: 'blBear', anim: 'nod' },                      // 「兩個」
          { l: 2, at: 1.28, fx: 'sparkle', x: 72, y: 40 },
          { l: 2, at: 1.92, id: 'blBear', anim: 'nod' },                      // 「三個」
          { l: 2, at: 1.92, fx: 'sparkle', x: 66, y: 46 },
          { l: 3, at: 0.3, id: 'blBubbles', x: 96, y: 40, dur: 2.2 },        // 「追著泡泡，走呀走」
          { l: 3, at: 0.4, id: 'blBear', x: 80, dur: 1.9 }
        ]
      },
      { // 3 市場走道中間（小熊的高度）：泡泡破了，回頭一看媽媽不見了，好想哭
        bg: 'bg-aisle.jpg',
        actors: [
          { id: 'blBear', pose: 'bubble', x: 52, y: 95, h: 50 },
          { id: 'blBubbles', pose: 'float', x: 66, y: 44, h: 18, loop: 'float' }
        ],
        cues: [
          { l: 0, at: 0.45, id: 'blBubbles', hide: true },                    // 「泡泡破了」
          { l: 0, at: 0.45, fx: 'puff', x: 62, y: 34 },
          { l: 0, at: 1.7, id: 'blBear', pose: 'lost', anim: 'wiggle' },      // 「回頭一看」
          { l: 1, id: 'blBear', anim: 'wiggle' },                               // 「媽媽呢？」
          { l: 1, at: 1.0, id: 'blBear', anim: 'hop' },                       // 「媽媽不見了！」
          { l: 2, at: 0.72, id: 'blBear', h: 52, dur: 0.12 },                 // 「咚」
          { l: 2, at: 0.86, id: 'blBear', h: 50, dur: 0.12 },
          { l: 2, at: 0.96, id: 'blBear', h: 52, dur: 0.12 },                 // 「咚」
          { l: 2, at: 1.1, id: 'blBear', h: 50, dur: 0.12 },
          { l: 2, at: 2.0, id: 'blBear', anim: 'wiggle' },                    // 「好想哭」
          { l: 2, at: 3.0, id: 'blBear', anim: 'wiggle' }                     // 「好想跑」
        ]
      },
      { // 4 玩具攤旁的走道：小熊想起媽媽說的第一件事（想像泡泡），站好深呼吸
        bg: 'bg-toy-stall.jpg',
        actors: [
          { id: 'blBear', pose: 'lost', x: 24, y: 95, h: 46 },
          { id: 'blMama', pose: 'think1', x: 45, y: 54, h: 40, hidden: true, loop: 'float' }
        ],
        cues: [
          { l: 0, at: 0.5, id: 'blMama', show: true, anim: 'hop' },          // 「小熊想起」
          { l: 0, at: 2.0, id: 'blBear', anim: 'nod' },                       // 「三件事」
          { l: 1, id: 'blMama', anim: 'nod' },                                  // 「第一」
          { l: 1, at: 0.9, id: 'blBear', pose: 'breathe' },                   // 「站在原地」
          { l: 1, at: 2.0, id: 'blMama', anim: 'nod' },                       // 「不要跑」
          { l: 2, at: 0.3, id: 'blBear', anim: 'nod' },                       // 「小熊站好」
          { l: 2, at: 1.2, id: 'blBear', h: 49, dur: 0.9 },                   // 「吸一口氣」
          { l: 2, at: 2.4, id: 'blBear', h: 46, dur: 0.9 },                   // 「吐一口氣」
          { l: 2, at: 2.4, fx: 'puff', x: 32, y: 60 },
          { l: 3, id: 'blMama', hide: true },
          { l: 3, at: 0.1, id: 'blBear', anim: 'nod' },                       // 「我不跑」
          { l: 3, at: 1.4, id: 'blBear', anim: 'nod' },                       // 「我站在這裡等」
          { l: 3, at: 1.6, fx: 'sparkle', id: 'blBear' }
        ]
      },
      { // 5 玩具攤：想起第二件事（泡泡裡媽媽比兩根手指）；猴子阿姨在攤子前吹泡泡；小熊抬頭小小聲問
        bg: 'bg-toy-stall.jpg',
        actors: [
          { id: 'blMonkey', pose: 'blow', x: 72, y: 96, h: 56 },
          { id: 'blBear', pose: 'breathe', x: 24, y: 95, h: 46 },
          { id: 'blMama', pose: 'think2', x: 45, y: 54, h: 40, hidden: true, loop: 'float' }
        ],
        cues: [
          { l: 0, at: 0.6, id: 'blMama', show: true, anim: 'hop' },          // 「又想起」
          { l: 1, id: 'blMama', anim: 'nod' },                                  // 「第二」
          { l: 1, at: 1.0, id: 'blMama', anim: 'nod' },                       // 「找店員或穿制服的人」
          { l: 1, at: 2.2, fx: 'sparkle', id: 'blMonkey' },
          { l: 2, id: 'blMama', hide: true },
          { l: 2, at: 0.1, id: 'blBear', pose: 'ask' },                       // 「猴子阿姨是……店員」
          { l: 2, at: 0.3, id: 'blMonkey', anim: 'wiggle' },
          { l: 2, at: 2.0, fx: 'sparkle', x: 66, y: 50 },
          { l: 3, at: 0.2, id: 'blBear', anim: 'nod' },                       // 「阿姨，我找不到媽媽了」
          { l: 3, at: 1.5, id: 'blBear', anim: 'nod' },
          { l: 4, id: 'blMonkey', anim: 'nod' },                                // 「別怕，阿姨陪你」
          { l: 4, at: 1.0, fx: 'hearts', x: 60, y: 42 }
        ]
      },
      { // 6 玩具攤：猴子阿姨蹲下來牽小熊的手；小熊比三根手指說出媽媽的名字；阿姨拿麥克風廣播
        bg: 'bg-toy-stall.jpg',
        actors: [
          { id: 'blBear', pose: 'ask', x: 30, y: 95, h: 46 },
          { id: 'blMonkey', pose: 'squat', x: 53, y: 96, h: 56, flip: true }
        ],
        cues: [
          { l: 0, id: 'blMonkey', anim: 'nod' },                                // 「你媽媽叫什麼名字？」
          { l: 1, id: 'blBear', pose: 'three', flip: true, anim: 'hop' },      // 「第三」
          { l: 1, at: 0.2, fx: 'sparkle', id: 'blBear' },
          { l: 1, at: 0.9, id: 'blBear', anim: 'nod' },                       // 「說出媽媽的名字！」
          { l: 1, at: 2.5, id: 'blBear', anim: 'hop' },                       // 「我媽媽叫熊小花！」
          { l: 1, at: 3.4, fx: 'hearts', id: 'blBear' },
          { l: 2, at: 0.7, id: 'blMonkey', pose: 'mic', flip: false, x: 56 }, // 「拿起麥克風」
          { l: 3, id: 'blMonkey', anim: 'nod' },                                // 「熊小花小姐……」
          { l: 3, at: 0.1, fx: 'notes', x: 92, y: 28 },
          { l: 3, at: 1.3, fx: 'notes', x: 92, y: 28 },
          { l: 3, at: 1.6, id: 'blMonkey', anim: 'nod' },
          { l: 3, at: 2.5, fx: 'notes', x: 92, y: 28 }
        ]
      },
      { // 7 玩具攤前：熊媽媽跑來抱住小熊；猴子阿姨拿著泡泡棒笑；彩色泡泡在空中飄
        bg: 'bg-toy-stall.jpg',
        actors: [
          { id: 'blBubbles', pose: 'float', x: 52, y: 36, h: 20, loop: 'float' },
          { id: 'blMonkey', pose: 'blow', x: 76, y: 96, h: 56 },
          { id: 'blBear', pose: 'lost', x: 36, y: 95, h: 46 },
          { id: 'blMama', pose: 'hug', x: 34, y: 96, h: 55, hidden: true }
        ],
        cues: [
          { l: 0, at: 0.8, id: 'blMama', show: true, anim: 'hop' },          // 「媽媽在這裡！」跑來抱住
          { l: 0, at: 0.8, id: 'blBear', hide: true },
          { l: 0, at: 0.9, id: 'blBear', pose: 'hug', x: 34, y: 96, h: 55, dur: 0.05 },  // 換成合照、藏在媽媽那份底下
          { l: 0, at: 1.0, fx: 'hearts', x: 34, y: 44 },
          ...say(1, 'blBear', 'blMama'),                                       // 「媽媽！我站在這裡等妳！」
          { l: 1, at: 0.1, id: 'blBear', anim: 'hop' },
          { l: 1, at: 1.1, fx: 'hearts', x: 40, y: 42 },
          ...say(2, 'blMama', 'blBear'),                                       // 「你好勇敢！」
          { l: 2, at: 0.3, id: 'blMama', anim: 'nod' },
          { l: 2, at: 1.3, id: 'blMonkey', anim: 'nod' },                     // 「謝謝猴子阿姨」
          { l: 3, id: 'blMonkey', anim: 'hop' },                                // 「不客氣！」
          { l: 3, at: 1.2, fx: 'sparkle', x: 66, y: 60 },                     // 「這個泡泡棒送你」
          { l: 4, id: 'blMama', anim: 'nod' },                                  // 「下次想追泡泡」
          { l: 4, at: 0.7, id: 'blBubbles', anim: 'wiggle' },
          { l: 4, at: 1.6, id: 'blMama', anim: 'nod' }                        // 「先跟媽媽說喔」
        ]
      },
      { // 8 市場出口：小熊拿著泡泡棒、牽著媽媽往左走回家，一根一根比手指再說一次
        bg: 'bg-market.jpg',
        actors: [
          { id: 'blBear', pose: 'exit', x: 64, y: 97, h: 61, hidden: true },
          { id: 'blMama', pose: 'exit', x: 64, y: 97, h: 61 }
        ],
        cues: [
          { l: 0, id: 'blMama', anim: 'nod' },                                  // 「我們再說一次吧！」
          ...say(1, 'blBear', 'blMama'),
          { l: 1, at: 0.1, id: 'blBear', x: 50, dur: 4.2 },                   // 一邊走一邊說
          { l: 1, at: 0.1, id: 'blMama', x: 50, dur: 4.2 },
          { l: 1, at: 0.1, fx: 'sparkle', x: 37, y: 52 },                     // 「站在原地」
          { l: 1, at: 1.0, fx: 'sparkle', x: 36, y: 52 },                     // 「找店員或穿制服的人」
          { l: 1, at: 2.9, fx: 'sparkle', x: 35, y: 52 },                     // 「說出媽媽的名字」
          { l: 1, at: 3.4, id: 'blBear', anim: 'hop' },
          { l: 2, at: 0.3, fx: 'hearts', x: 50, y: 40 },                      // 「你也跟小熊一起說吧！」
          { l: 2, at: 0.6, id: 'blBear', anim: 'nod' }
        ]
      }
    ]
  });
})();
