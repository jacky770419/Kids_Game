/* 打雷不可怕：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 thunder-script.js。
   小琪、奶奶都是這本新畫的。四張背景同一間臥室、同一個構圖：
     左邊床頭小桌 x 16–30（桌面 y 約 55，左半邊是小夜燈，右半邊 x 24–30 空著放牛奶杯），
     床 x 31–81（床頭在左、枕頭 x 34–45；床墊上緣 y 約 53、前緣 y 約 65），窗戶在床的正上方 x 35–77、y 2–42。
   方向約定：小琪的紙偶都朝右（看奶奶）、躺姿頭在左；奶奶坐在床前緣中間偏右，紙偶都朝左（原圖就朝左，不用翻）。
   小琪坐在床上 h 32、底 y 64（被子球、躺姿用 k 縮），奶奶坐著 h 46（腳踩在床前的地板 y 80）。
   被子球（ball／peek／headout）算小琪的姿勢；grandma-hug-ball、grandma-ear-ball 連被子球一起畫，算奶奶的姿勢，
   用的時候小琪的紙偶藏起來。閃電頁（bg-room-flash）一開始用 tint night 蓋暗，閃電那一下切回 day＝房間一亮。
   熱牛奶：p2 端來放在小桌（thCup full）→p6 第 4 句奶奶端給她（小桌上的杯子藏起來）→p7、p8 小桌上是喝光的杯子（empty）。
   角色 id 一律 th 開頭。 */
StoryData.addBook('thunder', {
  color: '#A9C8F5',
  cover: { bg: 'bg-room-flash.jpg', actor: 'thQi', pose: 'headout' },
  voices: {
    '小女孩': { actor: 'thQi', color: '#F7B8CB' },
    '奶奶': { actor: 'thNai', color: '#C9B3EC' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉，表情平常的放第一個
    thQi: {
      tummy: { src: 'qi-tummy.png' },                     // 坐在床上，摸肚子哈哈笑
      startle: { src: 'qi-startle.png' },                 // 坐起來抱小熊大喊
      ball: { src: 'blanket-ball.png', k: 0.85 },         // 鑽進被子變圓球，左上露一隻小熊耳朵
      peek: { src: 'blanket-peek.png', k: 0.85 },         // 被子縫露出一隻眼睛往右看
      headout: { src: 'qi-head-out.png', k: 1.05 },       // 從被子球伸出頭來
      one: { src: 'qi-count-one.png' },                   // 豎一根手指要算，被雷嚇到
      count: { src: 'qi-milk-count.png' },                // 牛奶鬍子，扳手指算
      whisper: { src: 'qi-whisper.png', k: 0.9 },         // 躺著（頭在左），跟小熊說悄悄話
      asleep: { src: 'qi-asleep.png', k: 0.9 }            // 躺著睡著
    },
    thNai: {
      watch: { src: 'grandma-watch.png' },                // 坐著，雙手交握，笑咪咪往左看
      pat: { src: 'grandma-sit-pat.png' },                // 坐著往左伸手拍拍
      secret: { src: 'grandma-secret.png' },              // 坐著豎一根食指說祕密
      count: { src: 'grandma-count.png' },                // 坐著比六根手指
      hug: { src: 'grandma-hug-ball.png' },               // 連被子球（球在左）
      ear: { src: 'grandma-ear-ball.png' },               // 連被子球（球在左），耳朵貼上去
      milk: { src: 'grandma-give-milk.png' },             // 捧著熱牛奶往左遞
      tuck: { src: 'grandma-tuck.png', k: 1.12 }          // 站著彎腰往左蓋被子
    },
    // 道具：熱牛奶杯（放在床頭小桌右半邊）
    thCup: {
      full: { src: 'milk-cup.png' },
      empty: { src: 'milk-empty.png', k: 0.62 }
    }
  },
  taps: {
    thQi: ['hop', 'hearts'],
    thNai: ['nod', 'hearts'],
    thCup: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 下大雨的晚上：小琪抱著小熊睡覺（房間暗暗的）→窗外一亮（切回亮的）→轟隆，坐起來大喊→鑽進被子變圓球
      bg: 'bg-room-flash.jpg',
      tint: 'night',
      actors: [
        { id: 'thQi', pose: 'asleep', x: 48, y: 64, h: 32 }
      ],
      cues: [
        { l: 0, at: 2.0, id: 'thQi', anim: 'nod' },                          // 「抱著小熊睡覺」
        { l: 1, at: 0.56, tint: 'day' },                                     // 「一亮」
        { l: 1, at: 0.6, fx: 'sparkle', x: 56, y: 14 },
        { l: 1, at: 2.08, id: 'thQi', pose: 'startle', anim: 'hop' }, // 「轟隆！」
        { l: 2, id: 'thQi', anim: 'wiggle' },                                // 「奶奶！好可怕！」
        { l: 2, at: 1.0, id: 'thQi', anim: 'wiggle' },
        { l: 3, at: 0.32, id: 'thQi', pose: 'ball', anim: 'hop' },           // 「鑽進被子裡」
        { l: 3, at: 1.6, id: 'thQi', anim: 'wiggle' }                        // 「變成一顆圓球」
      ]
    },
    { // 2 奶奶端來熱牛奶放在小桌上，坐在床邊拍拍被子圓球；圓球縮得更緊
      bg: 'bg-room-rain.jpg',
      actors: [
        { id: 'thCup', pose: 'full', x: 27, y: 55.5, h: 9, loop: 'still', hidden: true },
        { id: 'thQi', pose: 'ball', x: 50, y: 64, h: 32 },
        { id: 'thNai', pose: 'pat', x: 67, y: 80, h: 46 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'thCup', show: true, anim: 'hop' },             // 「端來熱牛奶」
        { l: 0, at: 0.5, id: 'thNai', anim: 'nod' },
        { l: 0, at: 1.76, id: 'thNai', anim: 'nod' },                        // 「輕輕摸著圓球」
        { l: 0, at: 2.3, id: 'thNai', anim: 'nod' },
        { l: 0, at: 2.4, id: 'thQi', anim: 'wiggle' },
        { l: 1, id: 'thNai', anim: 'nod' },                                  // 「我們來玩遊戲，好不好？」
        { l: 1, at: 1.2, id: 'thNai', anim: 'nod' },
        { l: 2, id: 'thQi', h: 30, dur: 0.5, anim: 'wiggle' },               // 「我不要出來」：縮得更緊
        { l: 3, id: 'thNai', anim: 'nod' },                                  // 「妳在被子裡聽就好」
        { l: 3, at: 1.2, fx: 'hearts', id: 'thNai' }
      ]
    },
    { // 3 奶奶豎一根手指說祕密；被子掀開一條縫，露出一隻眼睛
      bg: 'bg-room-rain.jpg',
      actors: [
        { id: 'thCup', pose: 'full', x: 27, y: 55.5, h: 9, loop: 'still' },
        { id: 'thQi', pose: 'ball', x: 50, y: 64, h: 30 },
        { id: 'thNai', pose: 'secret', x: 68, y: 80, h: 46 }
      ],
      cues: [
        { l: 0, id: 'thNai', anim: 'nod' },                                  // 「閃電跑得比轟隆快」
        { l: 0, at: 1.6, id: 'thNai', anim: 'nod' },
        { l: 0, at: 3.5, fx: 'sparkle', x: 56, y: 14 },                      // 「先看到閃電」
        { l: 0, at: 4.96, id: 'thQi', anim: 'wiggle' },                      // 「再聽到轟隆」
        { l: 1, id: 'thNai', anim: 'nod' },                                  // 「閃電一亮，就一起算到轟隆」
        { l: 1, at: 1.7, id: 'thNai', anim: 'nod' },
        { l: 2, at: 0.5, id: 'thQi', pose: 'peek', h: 32, anim: 'hop' },     // 「露出一隻眼睛」
        { l: 2, at: 1.3, fx: 'sparkle', x: 56, y: 42 }
      ]
    },
    { // 4 閃電一亮：奶奶比手指算到六；小琪從被子裡伸出頭，跟著算
      bg: 'bg-room-flash.jpg',
      actors: [
        { id: 'thCup', pose: 'full', x: 27, y: 55.5, h: 9, loop: 'still' },
        { id: 'thQi', pose: 'headout', x: 49, y: 64, h: 32 },
        { id: 'thNai', pose: 'count', x: 67, y: 80, h: 46 }
      ],
      cues: [
        { l: 0, fx: 'sparkle', x: 56, y: 14 },                               // 「閃電來了！」
        { l: 0, at: 0.2, id: 'thQi', anim: 'hop' },
        { l: 1, id: 'thNai', anim: 'nod' },                                  // 一
        { l: 1, at: 0.64, id: 'thNai', anim: 'nod' },                        // 二
        { l: 1, at: 0.64, id: 'thQi', anim: 'nod' },
        { l: 1, at: 1.28, id: 'thNai', anim: 'nod' },                        // 三
        { l: 1, at: 1.92, id: 'thNai', anim: 'nod' },                        // 四
        { l: 1, at: 1.92, id: 'thQi', anim: 'nod' },
        { l: 1, at: 2.56, id: 'thNai', anim: 'nod' },                        // 五
        { l: 1, at: 3.04, id: 'thNai', anim: 'nod' },                        // 六
        { l: 1, at: 3.04, id: 'thQi', anim: 'nod' },
        { l: 2, at: 0.1, id: 'thQi', anim: 'wiggle' },                       // 「轟隆。雷聲好小。」
        { l: 3, id: 'thQi', anim: 'hop' },                                   // 「算到六，雷很遠嗎？」
        { l: 4, id: 'thNai', anim: 'nod' },                                  // 「對呀。算越久，雷就越遠。」
        { l: 4, at: 1.6, id: 'thNai', anim: 'nod' },
        { l: 4, at: 2.0, fx: 'sparkle', id: 'thQi' }
      ]
    },
    { // 5 小琪剛坐起來豎一根手指要算，閃電一亮、轟隆好大，又鑽回被子；奶奶張開雙手抱住被子圓球
      bg: 'bg-room-flash.jpg',
      tint: 'night',
      actors: [
        { id: 'thCup', pose: 'full', x: 27, y: 55.5, h: 9, loop: 'still' },
        { id: 'thQi', pose: 'one', x: 48, y: 64, h: 32 },
        { id: 'thNai', pose: 'count', x: 67, y: 80, h: 46 }
      ],
      cues: [
        { l: 0, at: 0.8, tint: 'day' },                                      // 「又一亮」
        { l: 0, at: 0.85, fx: 'sparkle', x: 56, y: 14 },
        { l: 0, at: 1.76, id: 'thQi', anim: 'nod' },                         // 「才算到一」
        { l: 0, at: 2.64, id: 'thQi', anim: 'hop' },                         // 「轟隆！」
        { l: 0, at: 2.7, id: 'thNai', anim: 'wiggle' },
        { l: 1, at: 0.68, id: 'thQi', hide: true },                          // 「又鑽回被子裡了」
        { l: 1, at: 0.68, id: 'thNai', pose: 'hug', x: 62, y: 78, dur: 0.2, anim: 'hop' },
        { l: 2, id: 'thNai', anim: 'wiggle' },                               // 「雷好近！它會不會跑進來？」
        { l: 2, at: 1.4, id: 'thNai', anim: 'wiggle' },
        { l: 3, id: 'thNai', anim: 'nod' },                                  // 「我們在家裡」
        { l: 3, at: 2.0, fx: 'hearts', x: 58, y: 40 }
      ]
    },
    { // 6 咕嚕！奶奶把耳朵貼在被子球上假裝驚訝→小琪掀開被子摸肚子笑→奶奶把熱牛奶端給她
      bg: 'bg-room-rain.jpg',
      actors: [
        { id: 'thCup', pose: 'full', x: 27, y: 55.5, h: 9, loop: 'still' },
        { id: 'thQi', pose: 'tummy', x: 46, y: 64, h: 32, hidden: true },
        { id: 'thNai', pose: 'ear', x: 61, y: 76, h: 46 }
      ],
      cues: [
        { l: 0, at: 0.1, id: 'thNai', anim: 'wiggle' },                      // 「咕嚕！」
        { l: 0, at: 0.2, fx: 'notes', x: 55, y: 62 },
        { l: 1, id: 'thNai', anim: 'nod' },                                  // 「咦？被子裡也在打雷嗎？」
        { l: 1, at: 1.4, id: 'thNai', anim: 'nod' },
        { l: 2, id: 'thQi', show: true, anim: 'hop' },                       // 「不是啦，我肚子餓了！」
        { l: 2, id: 'thNai', pose: 'watch', x: 68, y: 80, dur: 0.2 },
        { l: 2, at: 1.4, id: 'thQi', anim: 'wiggle' },
        { l: 3, id: 'thCup', hide: true },                                   // 「喝杯熱牛奶」
        { l: 3, id: 'thNai', pose: 'milk', x: 66, dur: 0.2, anim: 'nod' },
        { l: 3, at: 2.0, fx: 'hearts', x: 56, y: 44 }                        // 「咕嚕就跑走了」
      ]
    },
    { // 7 喝光牛奶、嘴邊牛奶鬍子，小琪自己算到八；窗外遠遠一道小閃電；奶奶笑咪咪看著
      bg: 'bg-room-far.jpg',
      actors: [
        { id: 'thCup', pose: 'empty', x: 27, y: 55.5, h: 9, loop: 'still' },
        { id: 'thQi', pose: 'count', x: 46, y: 64, h: 32 },
        { id: 'thNai', pose: 'watch', x: 68, y: 80, h: 46 }
      ],
      cues: [
        { l: 0, id: 'thQi', anim: 'hop' },                                   // 「咕嚕跑走了！」
        { l: 0, at: 1.8, id: 'thQi', anim: 'nod' },                          // 「我自己算！」
        { l: 1, id: 'thQi', anim: 'nod' },                                   // 一
        { l: 1, at: 0.64, id: 'thQi', anim: 'nod' },                         // 二
        { l: 1, at: 1.28, id: 'thQi', anim: 'nod' },                         // 三
        { l: 1, at: 1.92, id: 'thQi', anim: 'nod' },                         // 四
        { l: 1, at: 2.48, id: 'thQi', anim: 'nod' },                         // 五
        { l: 1, at: 3.12, id: 'thQi', anim: 'nod' },                         // 六
        { l: 1, at: 3.68, id: 'thQi', anim: 'nod' },                         // 七
        { l: 1, at: 4.08, id: 'thQi', anim: 'nod' },                         // 八
        { l: 1, at: 2.0, id: 'thNai', anim: 'nod' },
        { l: 2, at: 0.2, id: 'thQi', anim: 'wiggle' },                       // 「轟隆。雷聲好小」
        { l: 2, at: 1.8, fx: 'zzz', x: 50, y: 22 },                          // 「像小貓在打呼」
        { l: 3, id: 'thQi', anim: 'hop' },                                   // 「算到八！雷跑遠了！」
        { l: 3, at: 0.3, fx: 'sparkle', id: 'thQi' },
        { l: 3, at: 1.0, id: 'thNai', anim: 'nod' },
        { l: 3, at: 1.2, fx: 'hearts', id: 'thNai' }
      ]
    },
    { // 8 雨快停了：小琪躺好跟小熊說悄悄話，奶奶站著彎腰蓋被子→小琪笑著睡著了
      bg: 'bg-room-calm.jpg',
      actors: [
        { id: 'thCup', pose: 'empty', x: 27, y: 55.5, h: 9, loop: 'still' },
        { id: 'thQi', pose: 'whisper', x: 48, y: 64, h: 32 },
        { id: 'thNai', pose: 'tuck', x: 64, y: 82, h: 46 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'thNai', anim: 'nod' },                         // 「雨變小了」
        { l: 1, id: 'thQi', anim: 'nod' },                                   // 「小熊別怕」
        { l: 1, at: 2.4, id: 'thQi', anim: 'nod' },                          // 「先看到閃電，再聽到轟隆」
        { l: 1, at: 3.2, id: 'thNai', anim: 'nod' },
        { l: 2, id: 'thQi', anim: 'nod' },                                   // 「奶奶晚安」
        { l: 2, at: 0.5, fx: 'hearts', id: 'thNai' },
        { l: 2, at: 2.4, id: 'thQi', pose: 'asleep' },                       // 「轟隆，也晚安」
        { l: 3, at: 0.6, fx: 'zzz', id: 'thQi' },                            // 「小琪笑著睡著了」
        { l: 3, at: 1.0, id: 'thNai', anim: 'nod' }
      ]
    }
  ]
});
