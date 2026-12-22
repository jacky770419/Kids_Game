/* 小熊上幼兒園：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 bear-school-script.js。
   小熊、熊媽媽跟《小熊不想睡覺》《小熊在市場走丟了》同一套，大小照那幾本：小熊站著 h 46、熊媽媽 h 61～63；
   綿羊老師跟熊媽媽差不多高 h 60；小兔跟小熊差不多 h 46（耳朵算在裡面）。角色 id 一律 bs 開頭。
   兩隻以上畫在一起的圖（duo-cling／hide／count／nap／under／walk-wave／walk-talk）登記成每個角色各一份同一張圖，
   疊在同一個位置，誰說話就亮誰那份（新的先出現、舊的 0.35 秒後才藏）。上面那份＝actors 裡排後面的。
   方向：duo-cling 媽媽左、小熊右（抱腿）；duo-hide 媽媽正面、小熊從她右邊（畫面右邊）探頭；
   duo-count 媽媽蹲左朝右、小熊右朝左；duo-walk-* 往右走（小熊左、媽媽右），第 11 頁 flip 成往左走回家；
   duo-nap 小熊左、小兔右；duo-under 小熊左、小兔右；bear-one、bear-corner 朝右；bear-two 朝左（第 6 頁 flip）；
   bear-count、bear-gasp 正面坐著（沿用《小熊生氣了》）；bunny-wave 朝右、bunny-clap 朝左、bunny-peek 朝左；
   sheep（設定圖兼紙偶，揮手）、sheep-lift 朝右；sheep-giggle、sheep-pancakes 朝左；mama-call 朝右（第 9 頁 flip）。
   背景：bg-home-door 左邊小屋 x 0–43，小路與草地 y 70 以下全空；
   bg-school-gate 圍籬 y 50–70、小木門 x 20–32，前面石板地 y 72 以下；
   bg-classroom 左邊牆角 x 0–6，後面小朋友在 x 64–92、y 45–62，地墊 y 60 以下；
   bg-yard 左前沙坑 x 0–33（y 52–73），後面院子門 x 83–97（地面 y 52），中間草地與前面石板地留空；
   bg-snack 小圓桌 x 28–72（桌面 y 60–68），右邊那盤有紅蘿蔔＝小兔的；bg-nap 後面一排小床 y 55–67，前面中間空著。
   第 10、11 頁沿用白天的背景，加 tint: sunset 變傍晚。 */
(function () {
  'use strict';
  // 換人說話：先亮 on 那份、0.35 秒後再藏 off 那份
  const say = (l, on, off, at) => [
    { l: l, at: at || 0, id: on, show: true },
    { l: l, at: (at || 0) + 0.35, id: off, hide: true }
  ];

  StoryData.addBook('bear-school', {
    color: '#BFE3F7',
    cover: { bg: 'bg-yard.jpg', actor: 'bsBear', pose: 'under' },
    voices: {
      '小熊': { actor: 'bsBear', color: '#E9B98A' },
      '熊媽媽': { actor: 'bsMama', color: '#F7B8CB' },
      '綿羊老師': { actor: 'bsSheep', color: '#C8E89A' },
      '小兔': { actor: 'bsBunny', color: '#FFE27A' }
    },
    sprites: {
      // 字幕圓框用第一個姿勢的臉
      bsBear: {
        one: { src: 'bear-one.png', k: 0.82 },          // 蹲著、比一根手指，朝右
        two: { src: 'bear-two.png' },                   // 站著舔嘴巴、比 V，朝左
        corner: { src: 'bear-corner.png', k: 0.82 },    // 坐著抱書包、快哭了，朝右
        count: { src: 'bear-count.png', k: 0.8 },       // 坐著比三根手指（正面）
        gasp: { src: 'bear-gasp.png', k: 0.8 },         // 坐著張大嘴、兩手在臉旁（正面）
        cling: { src: 'duo-cling.png' },                // ↓ 合照，別的角色也有一份
        hide: { src: 'duo-hide.png' },
        count3: { src: 'duo-count.png' },
        nap: { src: 'duo-nap.png' },
        under: { src: 'duo-under.png' },
        walkwave: { src: 'duo-walk-wave.png' },
        walktalk: { src: 'duo-walk-talk.png' }
      },
      bsMama: {
        call: { src: 'mama-call.png' },                 // 站著揮手，朝右
        cling: { src: 'duo-cling.png' },                // 媽媽（左）摸頭、小熊（右）抱腿
        hide: { src: 'duo-hide.png' },                  // 小熊躲在媽媽後面（畫面右邊）探頭
        count3: { src: 'duo-count.png' },               // 媽媽蹲著比三根手指（左）、小熊跟著比（右）
        walkwave: { src: 'duo-walk-wave.png' },         // 手牽手往右走，小熊回頭揮手
        walktalk: { src: 'duo-walk-talk.png' }          // 手牽手往右走，小熊比三根手指說個不停
      },
      bsSheep: {
        wave: { src: 'sheep.png' },                     // 設定圖：彎腰揮手，朝右
        pancakes: { src: 'sheep-pancakes.png' },        // 端一大盤鬆餅，朝左
        lift: { src: 'sheep-lift.png' },                // 雙手舉高抓彩虹傘的邊，朝右
        giggle: { src: 'sheep-giggle.png' }             // 掩著嘴笑，朝左
      },
      bsBunny: {
        wave: { src: 'bunny-wave.png' },                // 蹦蹦跳、揮手，朝右
        clap: { src: 'bunny-clap.png', k: 0.8 },        // 跪坐拍手，朝左
        peek: { src: 'bunny-peek.png', k: 0.95 },       // 兩手合在胸前、好奇地看，朝左
        nap: { src: 'duo-nap.png' },                    // 合照：小熊（左）和小兔（右）牽手午睡
        under: { src: 'duo-under.png' }                 // 合照：兩個蹲在彩虹傘下哈哈笑
      },
      // 道具
      bsCastle: {
        sand: { src: 'sandcastle.png' }                 // 三個尖塔的大沙堡
      },
      bsChute: {
        lift: { src: 'parachute.png' }                  // 彩虹傘＋小鴨、小豬、小狗抓著邊
      }
    },
    taps: {
      bsBear: ['hop', 'hearts'],
      bsMama: ['nod', 'hearts'],
      bsSheep: ['wiggle', 'sparkle'],
      bsBunny: ['hop', 'hearts'],
      bsCastle: ['wiggle', 'sparkle'],
      bsChute: ['wiggle', 'sparkle']
    },
    pages: [
      { // 1 早上，小熊家門口：小熊背著黃色書包、抱著媽媽的腿不肯放；媽媽摸摸他的頭
        bg: 'bg-home-door.jpg',
        actors: [
          { id: 'bsMama', pose: 'cling', x: 60, y: 97, h: 63, hidden: true },
          { id: 'bsBear', pose: 'cling', x: 60, y: 97, h: 63 }
        ],
        cues: [
          { l: 0, at: 1.4, fx: 'sparkle', x: 66, y: 50 },                     // 「第一天上幼兒園」
          { l: 1, at: 0.4, id: 'bsBear', anim: 'wiggle' },                    // 「抱著媽媽的腿」
          { l: 1, at: 1.9, id: 'bsBear', anim: 'wiggle' },                    // 「不肯放開」
          { l: 2, at: 1.0, id: 'bsBear', anim: 'hop' },                       // 「小無尾熊」
          { l: 2, at: 1.2, fx: 'hearts', x: 70, y: 52 },
          { l: 3, at: 0.2, id: 'bsBear', anim: 'wiggle' },                    // 「我可以不要去嗎？」
          { l: 3, at: 1.8, id: 'bsBear', anim: 'wiggle' },
          ...say(4, 'bsMama', 'bsBear'),                                       // 「去看一下嘛」
          { l: 4, at: 0.2, id: 'bsMama', anim: 'nod' },
          { l: 4, at: 2.3, id: 'bsMama', anim: 'nod' },                       // 「很好玩喔」
          { l: 4, at: 2.4, fx: 'sparkle', x: 52, y: 30 }
        ]
      },
      { // 2 幼兒園門口：綿羊老師在小木門前揮手；小熊躲在媽媽後面探出半張臉
        bg: 'bg-school-gate.jpg',
        actors: [
          { id: 'bsSheep', pose: 'wave', x: 22, y: 97, h: 60 },
          { id: 'bsBear', pose: 'hide', x: 92, y: 97, h: 62, hidden: true },
          { id: 'bsMama', pose: 'hide', x: 92, y: 97, h: 62 }
        ],
        cues: [
          { l: 0, at: 0.2, id: 'bsMama', x: 68, dur: 1.8 },                   // 媽媽帶小熊走到門口
          { l: 0, at: 0.2, id: 'bsBear', x: 68, dur: 1.8 },
          { l: 0, at: 2.0, id: 'bsSheep', anim: 'nod' },                      // 「綿羊老師」
          { l: 1, at: 0.1, id: 'bsSheep', anim: 'hop' },                      // 「你好，小熊！」
          { l: 1, at: 1.3, fx: 'sparkle', x: 30, y: 40 },                     // 「歡迎你來」
          { l: 1, at: 1.4, id: 'bsSheep', anim: 'wiggle' },
          ...say(2, 'bsBear', 'bsMama', 0.4),                                  // 「小熊躲到媽媽後面」
          { l: 2, at: 0.5, id: 'bsBear', anim: 'wiggle' },
          { l: 3, at: 0.1, id: 'bsBear', anim: 'nod' },                       // 「妳什麼時候來接我？」
          { l: 3, at: 1.8, id: 'bsBear', anim: 'wiggle' }
        ]
      },
      { // 3 幼兒園門口：媽媽蹲下來比三根手指，小熊跟著比；最後抱一下、揮手說再見
        bg: 'bg-school-gate.jpg',
        actors: [
          { id: 'bsSheep', pose: 'wave', x: 20, y: 97, h: 60 },
          { id: 'bsBear', pose: 'count3', x: 64, y: 97, h: 60, hidden: true },
          { id: 'bsMama', pose: 'count3', x: 64, y: 97, h: 60 }
        ],
        cues: [
          { l: 0, at: 0.3, id: 'bsMama', anim: 'nod' },                       // 「玩一玩」
          { l: 0, at: 0.3, fx: 'sparkle', x: 60, y: 42 },
          { l: 0, at: 1.4, id: 'bsMama', anim: 'nod' },                       // 「吃點心」
          { l: 0, at: 1.4, fx: 'sparkle', x: 62, y: 40 },
          { l: 0, at: 2.6, id: 'bsMama', anim: 'nod' },                       // 「睡午睡」
          { l: 0, at: 2.6, fx: 'sparkle', x: 64, y: 38 },
          { l: 1, at: 0.9, id: 'bsMama', anim: 'nod' },                       // 「再玩一下」
          { l: 1, at: 2.1, fx: 'hearts', x: 58, y: 40 },                      // 「媽媽就來接你」
          ...say(2, 'bsBear', 'bsMama'),                                       // 「玩一玩，吃點心，睡午睡」
          { l: 2, at: 0.1, id: 'bsBear', anim: 'nod' },
          { l: 2, at: 0.1, fx: 'sparkle', x: 82, y: 50 },
          { l: 2, at: 1.0, id: 'bsBear', anim: 'nod' },
          { l: 2, at: 1.0, fx: 'sparkle', x: 82, y: 48 },
          { l: 2, at: 2.0, id: 'bsBear', anim: 'nod' },
          { l: 2, at: 2.0, fx: 'sparkle', x: 82, y: 46 },
          { l: 2, at: 2.0, id: 'bsSheep', anim: 'nod' },
          ...say(3, 'bsMama', 'bsBear'),                                       // 「媽媽抱了小熊一下」
          { l: 3, at: 0.3, id: 'bsMama', pose: 'cling', x: 60, h: 63 },
          { l: 3, at: 0.3, id: 'bsBear', pose: 'cling', x: 60, h: 63 },
          { l: 3, at: 0.5, fx: 'hearts', x: 62, y: 40 },
          { l: 3, at: 1.6, id: 'bsMama', pose: 'count3', x: 64, h: 60 },      // 「揮手說再見」：蹲回來舉手揮一揮
          { l: 3, at: 1.6, id: 'bsBear', pose: 'count3', x: 64, h: 60 },
          { l: 3, at: 1.7, id: 'bsMama', anim: 'wiggle' },
          { l: 3, at: 2.5, id: 'bsMama', anim: 'wiggle' },                    // 「再見」
          { l: 3, at: 2.6, fx: 'hearts', x: 58, y: 40 }
        ]
      },
      { // 4 教室：小熊一個人抱著書包坐在牆角，眼睛紅紅的；小兔蹦蹦跳跳過來找他
        bg: 'bg-classroom.jpg',
        actors: [
          { id: 'bsBear', pose: 'corner', x: 15, y: 90, h: 46 },
          { id: 'bsBunny', pose: 'wave', x: 112, y: 95, h: 46, flip: true }
        ],
        cues: [
          { l: 0, at: 1.0, fx: 'notes', x: 78, y: 40 },                       // 「教室裡好熱鬧」
          { l: 0, at: 3.2, id: 'bsBear', anim: 'wiggle' },                    // 「一個人坐在牆邊」
          { l: 1, at: 0.3, id: 'bsBear', anim: 'wiggle' },                    // 「好想媽媽」
          { l: 1, at: 2.2, id: 'bsBear', anim: 'nod' },                       // 「眼睛都紅了」
          { l: 2, at: 1.2, id: 'bsBunny', x: 42, dur: 1.2 },                  // 「小兔跳了過來」
          { l: 2, at: 1.3, id: 'bsBunny', anim: 'hop' },
          { l: 2, at: 1.9, id: 'bsBunny', anim: 'hop' },
          { l: 3, at: 0.1, id: 'bsBunny', anim: 'hop' },                      // 「你好，我叫小兔」
          { l: 3, at: 2.0, id: 'bsBunny', anim: 'nod' },                      // 「一起玩沙？」
          { l: 3, at: 2.6, id: 'bsBear', anim: 'nod' },
          { l: 3, at: 3.0, fx: 'sparkle', x: 30, y: 50 }
        ]
      },
      { // 5 院子的沙坑：小熊和小兔堆出一座大沙堡；小熊偷偷比一根手指
        bg: 'bg-yard.jpg',
        actors: [
          { id: 'bsCastle', pose: 'sand', x: 26, y: 74, h: 6, loop: 'still', hidden: true },
          { id: 'bsBear', pose: 'one', x: 9, y: 82, h: 44 },
          { id: 'bsBunny', pose: 'clap', x: 41, y: 83, h: 44 }
        ],
        cues: [
          { l: 0, at: 0.1, id: 'bsBear', anim: 'nod' },                       // 「嗯」
          { l: 0, at: 1.0, id: 'bsBear', anim: 'nod' },                       // 「好」
          { l: 0, at: 1.1, id: 'bsBunny', anim: 'hop' },
          { l: 1, at: 1.2, id: 'bsCastle', show: true },                      // 「堆了一座好大的城堡」
          { l: 1, at: 1.2, id: 'bsCastle', h: 28, dur: 1.8 },
          { l: 1, at: 1.2, fx: 'puff', x: 20, y: 64 },
          { l: 1, at: 3.0, fx: 'sparkle', id: 'bsCastle' },
          { l: 2, at: 0.0, id: 'bsBunny', anim: 'hop' },                      // 「哇」
          { l: 2, at: 1.7, fx: 'sparkle', x: 26, y: 46 },                     // 「最漂亮」
          { l: 2, at: 1.8, id: 'bsCastle', anim: 'wiggle' },
          { l: 3, at: 0.1, id: 'bsBear', anim: 'hop' },                       // 「玩一玩，做到了！」
          { l: 3, at: 0.9, fx: 'sparkle', x: 14, y: 56 },
          { l: 3, at: 1.0, fx: 'hearts', id: 'bsBear' }
        ]
      },
      { // 6 點心時間：綿羊老師端來蜂蜜鬆餅；小熊兩眼發亮、比兩根手指；小兔站在有紅蘿蔔的那盤旁邊
        bg: 'bg-snack.jpg',
        actors: [
          { id: 'bsBear', pose: 'two', x: 15, y: 97, h: 46, flip: true },
          { id: 'bsBunny', pose: 'peek', x: 66, y: 96, h: 46 },
          { id: 'bsSheep', pose: 'pancakes', x: 112, y: 97, h: 58 }
        ],
        cues: [
          { l: 0, at: 0.0, id: 'bsSheep', x: 88, dur: 1.1 },                  // 「吃點心囉！」老師端進來
          { l: 0, at: 1.3, id: 'bsSheep', anim: 'nod' },
          { l: 1, at: 1.4, fx: 'sparkle', x: 37, y: 58 },                     // 「蜂蜜鬆餅」
          { l: 1, at: 1.6, fx: 'sparkle', x: 50, y: 56 },
          { l: 1, at: 1.8, fx: 'sparkle', x: 62, y: 60 },
          { l: 1, at: 1.9, id: 'bsBunny', anim: 'nod' },
          { l: 2, at: 0.1, id: 'bsBear', anim: 'hop' },                       // 「是蜂蜜！」
          { l: 2, at: 0.8, fx: 'hearts', id: 'bsBear' },                      // 「我最愛蜂蜜了」
          { l: 3, at: 0.1, id: 'bsBear', anim: 'nod' },                       // 「吃點心，也做到了！」
          { l: 3, at: 1.0, id: 'bsBear', anim: 'hop' },
          { l: 3, at: 1.0, fx: 'sparkle', x: 9, y: 62 }
        ]
      },
      { // 7 午睡：小熊躺著睜大眼睛擔心；小兔翻身牽住他的手；最後睡著了
        bg: 'bg-nap.jpg',
        actors: [
          { id: 'bsBunny', pose: 'nap', x: 50, y: 98, h: 50, hidden: true },
          { id: 'bsBear', pose: 'nap', x: 50, y: 98, h: 50 }
        ],
        cues: [
          { l: 0, at: 0.6, fx: 'zzz', x: 24, y: 50 },                         // 「午睡的時間到了」（後面的小朋友睡著）
          { l: 1, at: 2.2, id: 'bsBear', anim: 'wiggle' },                    // 「又想起了媽媽」
          { l: 2, at: 0.1, id: 'bsBear', anim: 'wiggle' },                    // 「媽媽會不會忘了來接我？」
          { l: 2, at: 1.6, id: 'bsBear', anim: 'nod' },
          ...say(3, 'bsBunny', 'bsBear'),                                      // 「不會的」
          { l: 3, at: 0.2, id: 'bsBunny', anim: 'nod' },
          { l: 3, at: 1.4, fx: 'hearts', x: 50, y: 66 },                      // 「牽著手睡」
          { l: 4, at: 0.5, fx: 'hearts', x: 50, y: 64 },                      // 「好溫暖」
          { l: 4, at: 3.0, fx: 'zzz', x: 42, y: 52 },                         // 「安心地睡著了」
          { l: 4, at: 3.3, fx: 'zzz', x: 58, y: 52 }
        ]
      },
      { // 8 院子：午睡醒來比第三根手指；綿羊老師拿出彩虹傘，一、二、三舉起來，小熊和小兔鑽到傘下面
        bg: 'bg-yard.jpg',
        actors: [
          { id: 'bsChute', pose: 'lift', x: 62, y: 86, h: 40, loop: 'still', hidden: true },
          { id: 'bsSheep', pose: 'lift', x: -12, y: 97, h: 60 },
          { id: 'bsBear', pose: 'count', x: 50, y: 95, h: 46 }
        ],
        cues: [
          { l: 0, at: 0.1, id: 'bsBear', anim: 'hop' },                       // 「睡午睡，也做到了！」
          { l: 0, at: 1.2, fx: 'sparkle', x: 56, y: 60 },
          { l: 0, at: 1.3, fx: 'hearts', id: 'bsBear' },
          { l: 1, at: 0.3, id: 'bsBear', hide: true },                        // 「接著」小熊跑去排隊
          { l: 1, at: 0.6, id: 'bsSheep', x: 17, dur: 1.2 },                  // 「綿羊老師拿出」
          { l: 1, at: 1.5, id: 'bsChute', show: true },                       // 「一把好大的彩虹傘」
          { l: 1, at: 2.2, fx: 'sparkle', id: 'bsChute' },
          { l: 2, at: 0.1, id: 'bsSheep', anim: 'nod' },                      // 「大家拉好」
          { l: 2, at: 1.1, id: 'bsChute', anim: 'hop' },                      // 「一」
          { l: 2, at: 1.7, id: 'bsChute', anim: 'hop' },                      // 「二」
          { l: 2, at: 2.2, id: 'bsChute', anim: 'hop' },                      // 「三」
          { l: 2, at: 2.6, id: 'bsChute', y: 82, h: 70, dur: 0.8 },           // 「往上舉！」
          { l: 2, at: 2.6, id: 'bsSheep', anim: 'hop' },
          { l: 2, at: 3.1, fx: 'sparkle', x: 62, y: 20 },
          { l: 3, at: 0.6, id: 'bsChute', loop: 'float' },                    // 「彩虹傘飛起來了」
          { l: 3, at: 2.0, id: 'bsBear', pose: 'under', x: 62, y: 96, h: 40, show: true },  // 「大家鑽到傘下面」
          { l: 3, at: 2.1, id: 'bsBear', anim: 'hop' },
          { l: 4, at: 0.1, id: 'bsBear', anim: 'hop' },                       // 「像一朵大花」
          { l: 4, at: 0.8, fx: 'sparkle', x: 62, y: 24 },
          { l: 4, at: 1.9, id: 'bsBear', anim: 'hop' },                       // 「真好玩！」
          { l: 4, at: 2.0, fx: 'notes', x: 62, y: 50 }
        ]
      },
      { // 9 院子：媽媽在院子門口叫；小熊從彩虹傘下鑽出頭嚇一跳；綿羊老師掩嘴笑
        bg: 'bg-yard.jpg',
        actors: [
          { id: 'bsCastle', pose: 'sand', x: 13, y: 71, h: 22, loop: 'still' },
          { id: 'bsChute', pose: 'lift', x: 44, y: 82, h: 68, loop: 'float' },
          { id: 'bsMama', pose: 'call', x: 92, y: 57, h: 32, flip: true, hidden: true },
          { id: 'bsSheep', pose: 'giggle', x: 79, y: 97, h: 60 },
          { id: 'bsBear', pose: 'gasp', x: 44, y: 96, h: 46, hidden: true }
        ],
        cues: [
          { l: 0, at: 0.9, id: 'bsMama', show: true },                        // 「門口有人在叫」
          { l: 0, at: 1.0, id: 'bsMama', anim: 'hop' },
          { l: 1, at: 0.1, id: 'bsMama', anim: 'wiggle' },                    // 「小熊，媽媽來接你囉！」
          { l: 1, at: 1.0, id: 'bsMama', anim: 'wiggle' },
          { l: 2, at: 0.0, id: 'bsBear', show: true, anim: 'hop' },           // 「咦？」從傘下鑽出頭
          { l: 2, at: 0.1, fx: 'sparkle', x: 44, y: 54 },
          { l: 2, at: 1.5, id: 'bsBear', anim: 'wiggle' },                    // 「怎麼這麼快就來了？」
          { l: 3, at: 0.4, id: 'bsMama', anim: 'nod' },                       // 「媽媽笑了」
          { l: 3, at: 0.5, fx: 'hearts', x: 92, y: 34 },
          { l: 3, at: 2.2, id: 'bsSheep', anim: 'wiggle' },                   // 「綿羊老師也笑了」
          { l: 3, at: 2.3, fx: 'notes', x: 76, y: 36 }
        ]
      },
      { // 10 傍晚的幼兒園門口：小熊牽著媽媽往右走、回頭揮手；小兔在綿羊老師旁邊跳起來揮手
        bg: 'bg-school-gate.jpg',
        tint: 'sunset',
        actors: [
          { id: 'bsSheep', pose: 'wave', x: 13, y: 97, h: 60 },
          { id: 'bsBunny', pose: 'wave', x: 32, y: 96, h: 46 },
          { id: 'bsMama', pose: 'walkwave', x: 68, y: 97, h: 62, hidden: true },
          { id: 'bsBear', pose: 'walkwave', x: 68, y: 97, h: 62 }
        ],
        cues: [
          { l: 0, at: 0.0, id: 'bsBunny', anim: 'hop' },                      // 「小熊，明天見！」
          { l: 0, at: 0.9, id: 'bsBunny', anim: 'hop' },
          { l: 0, at: 1.0, fx: 'hearts', id: 'bsBunny' },
          { l: 1, at: 0.1, id: 'bsBear', anim: 'hop' },                       // 「小兔，明天見！」
          { l: 1, at: 0.9, fx: 'hearts', x: 58, y: 42 },
          { l: 2, at: 0.2, id: 'bsSheep', anim: 'nod' },                      // 「你今天好勇敢喔！」
          { l: 2, at: 1.4, fx: 'sparkle', x: 58, y: 46 },
          { l: 2, at: 1.5, id: 'bsSheep', anim: 'wiggle' },
          { l: 3, at: 0.3, id: 'bsBear', x: 92, dur: 2.4 },                   // 「回家的路上」
          { l: 3, at: 0.3, id: 'bsMama', x: 92, dur: 2.4 },
          { l: 3, at: 1.0, id: 'bsBunny', anim: 'hop' }
        ]
      },
      { // 11 傍晚的回家小路：往左走回家，小熊比三根手指說個不停；媽媽低頭笑咪咪地聽
        bg: 'bg-home-door.jpg',
        tint: 'sunset',
        actors: [
          { id: 'bsMama', pose: 'walktalk', x: 96, y: 97, h: 63, flip: true, hidden: true },
          { id: 'bsBear', pose: 'walktalk', x: 96, y: 97, h: 63, flip: true }
        ],
        cues: [
          { l: 0, at: 0.0, id: 'bsBear', x: 64, dur: 3.8 },                   // 一邊走一邊說
          { l: 0, at: 0.0, id: 'bsMama', x: 64, dur: 3.8 },
          { l: 0, at: 0.6, fx: 'sparkle', x: 80, y: 40 },                     // 「玩了沙子」
          { l: 0, at: 1.5, fx: 'sparkle', x: 74, y: 40 },                     // 「吃了蜂蜜鬆餅」
          { l: 0, at: 3.1, fx: 'hearts', x: 70, y: 40 },                      // 「交到新朋友了」
          ...say(1, 'bsMama', 'bsBear'),                                       // 「那明天，你想去嗎？」
          { l: 1, at: 0.2, id: 'bsMama', anim: 'nod' },
          { l: 1, at: 1.4, id: 'bsMama', anim: 'nod' },
          ...say(2, 'bsBear', 'bsMama'),                                       // 「想！我明天也要去！」
          { l: 2, at: 0.0, id: 'bsBear', anim: 'hop' },
          { l: 2, at: 0.9, id: 'bsBear', anim: 'hop' },
          { l: 2, at: 1.0, fx: 'hearts', x: 74, y: 42 },
          { l: 3, at: 0.2, fx: 'sparkle', x: 74, y: 30 },                     // 「玩一玩」
          { l: 3, at: 0.8, fx: 'sparkle', x: 78, y: 30 },                     // 「吃點心」
          { l: 3, at: 1.8, fx: 'sparkle', x: 82, y: 30 },                     // 「睡午睡」
          { l: 3, at: 2.6, id: 'bsBear', anim: 'hop' },                       // 「幼兒園真好玩！」
          { l: 3, at: 3.0, fx: 'hearts', x: 64, y: 36 }
        ]
      }
    ]
  });
})();
