/* 再看一個就好：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 ai-video-script.js。
   AI 系列，角色跟《哪一張是AI畫的？》《小圓認識貓咪》同一組（大小、位置照 ai-picture.js、ai-voice.js），但圖檔都是這本自己的。
   角色 id 一律 vd 開頭：小葵（vdKiki）、小圓（vdDot）、黑貓煤球（vdPepper）、小葵和煤球一起（vdDuo，p6 煤球推球進她手心）、
   粉紅小球（vdBall）、關掉的平板（vdTablet，p8 放在矮桌上）、平板畫面的放大框（vdScreen，p1、p2 浮在中上方）。
   三張背景同一個構圖，照時間換：p1–2 下午 bg-living、p3–7 傍晚 bg-living-sunset、p8 晚上 bg-living-night。
   矮木桌 x 4–30、桌面 y 48–50（小圓一直站在桌上 x 17、y 49）；粉藍圓地毯 x 9–88、y 69–97；
   右邊沙發 x 55–88、座墊 y 約 56、沙發腳 y 62；窗戶 x 8–38（p3 夕陽 x 27、y 34；p8 月亮 x 27、y 15）。
   小葵 p1–7 坐在沙發右半邊（x 74、y 56），坐在後面離得遠，h 縮成 44（站著在地毯上 h 50）；坐姿用 k 縮。
   煤球在沙發前的地板上 h 19、跳上沙發 h 17、在地毯上 h 22。
   方向（原圖）：kiki-sofa-tablet、sofa-laugh、sofa-rub 坐著腳往左伸、低頭看平板；kiki-tablet-off 站著幾乎正面；
   kiki-roll-ball 坐在地上朝左、雙手往前推；duo-ball 煤球在左、小葵在右朝左伸手；
   pepper-ball 坐著朝右咬球；pepper-sit 坐著歪頭朝左（翻面看小葵）；pepper-sniff 伸長脖子往左上看（翻面看沙發上的小葵）；
   pepper-meow 站著朝左；pepper-pounce 往右撲、球畫在前腳前面；dot-watch 往右下看；dot-lookup 往上看；dot-happy、videos 正面。 */
StoryData.addBook('ai-video', {
  color: '#9CCBF2',
  cover: { bg: 'bg-living.jpg', actor: 'vdKiki', pose: 'laugh' },
  voices: {
    '小葵': { actor: 'vdKiki', color: '#F7B8CB' },
    '小圓': { actor: 'vdDot', color: '#8EC2F5' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    vdKiki: {
      tablet: { src: 'kiki-sofa-tablet.png', k: 0.72 },      // 坐著捧平板、低頭看得好入迷，腳往左伸
      laugh: { src: 'kiki-sofa-laugh.png', k: 0.72 },        // 同坐姿往後仰哈哈笑、腳往上翹
      rub: { src: 'kiki-sofa-rub.png', k: 0.72 },            // 同坐姿一手揉眼睛、有點累
      off: { src: 'kiki-tablet-off.png' },                   // 站著拿黑掉的平板、手指按側邊按鈕
      roll: { src: 'kiki-roll-ball.png', k: 0.72 }           // 坐在地上朝左、雙手往前推（剛把球滾出去）
    },
    vdDot: {
      happy: { src: 'dot-happy.png' },                       // 彎彎笑臉、天線亮
      watch: { src: 'dot-watch.png' },                       // 往右下看
      lookup: { src: 'dot-lookup.png' },                     // 往上看、微笑
      videos: { src: 'dot-videos.png' }                      // 螢幕：一長排影片方框一個接一個
    },
    vdPepper: {
      ball: { src: 'pepper-ball.png' },                      // 坐著咬粉紅小球，朝右
      sniff: { src: 'pepper-sniff.png' },                    // 坐著伸長脖子往左上看
      sit: { src: 'pepper-sit.png' },                        // 坐著歪頭，朝左
      meow: { src: 'pepper-meow.png' },                      // 站起來翹尾巴開心地喵，朝左
      pounce: { src: 'pepper-pounce.png', k: 0.8 }           // 往右撲球（球在圖裡）
    },
    vdDuo: {
      ball: { src: 'duo-ball.png', k: 0.72 }                 // 煤球用頭把球推進小葵手心（兩個一張）
    },
    vdBall: {
      pink: { src: 'ball-pink.png' }                         // 粉紅小軟球、白星星
    },
    vdTablet: {
      black: { src: 'tablet-black.png' }                     // 關掉的平板，螢幕全黑
    },
    vdScreen: {
      next: { src: 'tablet-next.png' },                      // 放大框：小狗停格＋右下角下一個影片的倒數圓環
      dogtail: { src: 'tablet-dogtail.png' }                 // 放大框：小狗轉圈追尾巴
    }
  },
  taps: {
    vdKiki: ['hop', 'hearts'],
    vdDot: ['hop', 'sparkle'],
    vdPepper: ['wiggle', 'hearts'],
    vdDuo: ['wiggle', 'hearts'],
    vdBall: ['spin', 'sparkle'],
    vdTablet: ['wiggle', 'sparkle'],
    vdScreen: ['nod', 'sparkle']
  },
  pages: [
    { // 1 下午的客廳：小葵坐在沙發上捧著平板看小狗影片；煤球咬著球坐在地毯上；小圓在矮桌上往右下看；影片畫面放大浮在中上方
      bg: 'bg-living.jpg',
      actors: [
        { id: 'vdDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'vdScreen', pose: 'next', x: 42, y: 44, h: 32, loop: 'still', hidden: true },
        { id: 'vdPepper', pose: 'ball', x: 44, y: 86, h: 22 },
        { id: 'vdKiki', pose: 'tablet', x: 74, y: 56, h: 44 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'vdKiki', anim: 'nod' },                    // 「小葵在平板上」
        { l: 0, at: 1.5, id: 'vdScreen', show: true },                   // 「看小狗的影片」
        { l: 0, at: 1.6, fx: 'sparkle', id: 'vdScreen' },
        { l: 0, at: 2.1, id: 'vdKiki', anim: 'nod' },
        { l: 1, at: 0.4, id: 'vdScreen', anim: 'nod' },                  // 「影片看完了」
        { l: 1, at: 1.8, fx: 'sparkle', x: 50, y: 36 },                  // 「螢幕上跳出」：右下角的下一個影片
        { l: 1, at: 2.0, id: 'vdPepper', anim: 'nod' },
        { l: 1, at: 4.0, fx: 'sparkle', x: 50, y: 36 },                  // 「三」
        { l: 1, at: 4.7, fx: 'sparkle', x: 50, y: 36 },                  // 「二」
        { l: 1, at: 5.4, fx: 'sparkle', x: 50, y: 36 },                  // 「一」
        { l: 1, at: 5.4, id: 'vdScreen', anim: 'hop' },
        { l: 2, id: 'vdKiki', anim: 'hop' },                             // 「再看一個就好！」
        { l: 2, at: 0.2, fx: 'sparkle', id: 'vdKiki' },
        { l: 2, at: 0.8, id: 'vdKiki', anim: 'wiggle' }
      ]
    },
    { // 2 平板上小狗轉圈追尾巴（放大框）；小葵往後仰哈哈笑；煤球咬著球坐到沙發前
      bg: 'bg-living.jpg',
      actors: [
        { id: 'vdDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'vdScreen', pose: 'dogtail', x: 42, y: 44, h: 32, loop: 'still' },
        { id: 'vdPepper', pose: 'ball', x: 50, y: 76, h: 20 },
        { id: 'vdKiki', pose: 'tablet', x: 74, y: 56, h: 44 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'vdScreen', anim: 'wiggle' },               // 「一隻小狗」
        { l: 0, at: 1.0, id: 'vdScreen', anim: 'wiggle' },               // 「在追自己的尾巴」
        { l: 0, at: 1.7, fx: 'sparkle', id: 'vdScreen' },
        { l: 0, at: 2.6, id: 'vdKiki', anim: 'nod' },                    // 「真好笑」
        { l: 1, id: 'vdKiki', pose: 'laugh', anim: 'hop' },              // 「小葵笑出聲來」
        { l: 1, at: 0.4, fx: 'hearts', id: 'vdKiki' },
        { l: 1, at: 0.9, id: 'vdKiki', anim: 'wiggle' },
        { l: 1, at: 1.0, id: 'vdPepper', anim: 'nod' },
        { l: 2, id: 'vdScreen', pose: 'next', anim: 'nod' },             // 「下一個影片」
        { l: 2, at: 0.3, fx: 'sparkle', x: 50, y: 36 },
        { l: 2, at: 1.2, fx: 'sparkle', x: 50, y: 36 },                  // 「三」
        { l: 2, at: 1.8, fx: 'sparkle', x: 50, y: 36 },                  // 「二」
        { l: 2, at: 2.5, fx: 'sparkle', x: 50, y: 36 },                  // 「一」
        { l: 2, at: 2.5, id: 'vdScreen', anim: 'hop' },
        { l: 3, id: 'vdKiki', anim: 'hop' },                             // 「再看一個就好！」
        { l: 3, at: 0.8, id: 'vdKiki', anim: 'wiggle' }
      ]
    },
    { // 3 傍晚：太陽快下山；煤球咬著球走到沙發前，把球放在小葵腳邊、抬頭喵；小葵還盯著平板
      bg: 'bg-living-sunset.jpg',
      actors: [
        { id: 'vdDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'vdBall', pose: 'pink', x: 64, y: 71, h: 6, loop: 'still', hidden: true },
        { id: 'vdPepper', pose: 'ball', x: 40, y: 86, h: 22 },
        { id: 'vdKiki', pose: 'tablet', x: 74, y: 56, h: 44 }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'sparkle', x: 27, y: 34 },                  // 「窗外的太陽」
        { l: 0, at: 1.8, fx: 'sparkle', x: 27, y: 36 },                  // 「下山了」
        { l: 1, at: 0.2, id: 'vdPepper', anim: 'nod' },                  // 「黑貓煤球」
        { l: 1, at: 0.6, id: 'vdPepper', x: 57, y: 71, h: 19, dur: 1.2 }, // 「把小球」：走到沙發前
        { l: 1, at: 1.9, id: 'vdPepper', pose: 'sniff', flip: true },    // 「放在小葵的腳邊」
        { l: 1, at: 1.9, id: 'vdBall', show: true },
        { l: 1, at: 2.0, fx: 'sparkle', id: 'vdBall' },
        { l: 1, at: 2.6, id: 'vdPepper', anim: 'nod' },
        { l: 2, at: 0.4, id: 'vdPepper', anim: 'nod' },                  // 「煤球小聲叫」
        { l: 2, at: 1.5, id: 'vdPepper', anim: 'hop' },                  // 「喵？」
        { l: 2, at: 1.6, fx: 'hearts', id: 'vdPepper' },
        { l: 3, at: 0.9, id: 'vdKiki', anim: 'nod' },                    // 「小葵的眼睛」
        { l: 3, at: 1.6, id: 'vdDot', anim: 'nod' },
        { l: 3, at: 2.3, id: 'vdKiki', anim: 'nod' },                    // 「一直看著平板」
        { l: 4, id: 'vdKiki', anim: 'wiggle' },                          // 「等一下」
        { l: 4, at: 0.9, id: 'vdKiki', anim: 'nod' },                    // 「再看一個就好！」
        { l: 4, at: 1.6, id: 'vdKiki', anim: 'hop' },
        { l: 4, at: 1.7, id: 'vdPepper', anim: 'nod' }
      ]
    },
    { // 4 小葵揉揉眼睛；小圓抬頭看她說話；煤球坐在沙發前歪頭看她
      bg: 'bg-living-sunset.jpg',
      actors: [
        { id: 'vdDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'vdBall', pose: 'pink', x: 64, y: 71, h: 6, loop: 'still' },
        { id: 'vdPepper', pose: 'sit', flip: true, x: 57, y: 71, h: 19 },
        { id: 'vdKiki', pose: 'rub', x: 74, y: 56, h: 44 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'vdKiki', anim: 'wiggle' },                 // 「我的眼睛」
        { l: 0, at: 1.4, id: 'vdKiki', anim: 'nod' },                    // 「好酸」
        { l: 0, at: 1.6, id: 'vdPepper', anim: 'nod' },
        { l: 1, id: 'vdDot', pose: 'lookup', anim: 'hop' },              // 「叮！」
        { l: 1, at: 0.1, fx: 'sparkle', id: 'vdDot' },
        { l: 1, at: 0.9, id: 'vdDot', anim: 'nod' },                     // 「小葵」
        { l: 1, at: 2.3, id: 'vdDot', anim: 'nod' },                     // 「好多個了」
        { l: 1, at: 2.6, id: 'vdPepper', anim: 'nod' },
        { l: 2, id: 'vdKiki', pose: 'tablet', anim: 'nod' },             // 「可是」
        { l: 2, at: 1.0, id: 'vdKiki', anim: 'wiggle' },                 // 「下一個」
        { l: 2, at: 1.8, id: 'vdKiki', anim: 'hop' }                     // 「一直跑出來呀！」
      ]
    },
    { // 5 小圓變大一點，螢幕上畫一長排影片一個接一個；小葵抱著平板認真聽
      bg: 'bg-living-sunset.jpg',
      actors: [
        { id: 'vdDot', pose: 'lookup', x: 17, y: 49, h: 28 },
        { id: 'vdBall', pose: 'pink', x: 64, y: 71, h: 6, loop: 'still' },
        { id: 'vdPepper', pose: 'sit', flip: true, x: 57, y: 71, h: 19 },
        { id: 'vdKiki', pose: 'tablet', x: 74, y: 56, h: 44 }
      ],
      cues: [
        { l: 0, id: 'vdDot', anim: 'wiggle' },                           // 「叮！」
        { l: 0, at: 0.7, id: 'vdDot', pose: 'videos', x: 18, h: 38, dur: 0.5 }, // 「影片網站裡」
        { l: 0, at: 0.9, fx: 'sparkle', id: 'vdDot' },
        { l: 0, at: 2.2, fx: 'sparkle', id: 'vdDot' },                   // 「人工智慧」
        { l: 0, at: 3.9, id: 'vdDot', anim: 'hop' },                     // 「AI」
        { l: 0, at: 4.0, fx: 'sparkle', id: 'vdDot' },
        { l: 0, at: 4.2, id: 'vdKiki', anim: 'nod' },
        { l: 1, at: 0.3, id: 'vdDot', anim: 'nod' },                     // 「會猜妳喜歡什麼」
        { l: 1, at: 0.7, id: 'vdKiki', anim: 'nod' },
        { l: 1, at: 1.8, id: 'vdDot', anim: 'nod' },                     // 「幫忙挑下一個影片」
        { l: 1, at: 2.2, fx: 'sparkle', x: 20, y: 29 },
        { l: 2, at: 0.5, fx: 'sparkle', x: 10, y: 29 },                  // 「一個接一個播」
        { l: 2, at: 0.9, fx: 'sparkle', x: 16, y: 29 },
        { l: 2, at: 1.3, fx: 'sparkle', x: 23, y: 29 },
        { l: 2, at: 1.8, id: 'vdKiki', anim: 'nod' },                    // 「讓妳一直看下去」
        { l: 2, at: 2.3, fx: 'sparkle', x: 30, y: 29 },
        { l: 2, at: 2.6, id: 'vdPepper', anim: 'nod' }
      ]
    },
    { // 6 小葵問誰決定什麼時候停；小圓說妳自己決定；煤球叼起球跳上沙發，用頭把球推進小葵手心
      bg: 'bg-living-sunset.jpg',
      actors: [
        { id: 'vdDot', pose: 'lookup', x: 17, y: 49, h: 28 },
        { id: 'vdBall', pose: 'pink', x: 64, y: 71, h: 6, loop: 'still' },
        { id: 'vdPepper', pose: 'sit', flip: true, x: 57, y: 71, h: 19 },
        { id: 'vdKiki', pose: 'tablet', x: 74, y: 56, h: 44 },
        { id: 'vdDuo', pose: 'ball', x: 70, y: 56, h: 44, hidden: true }
      ],
      cues: [
        { l: 0, id: 'vdKiki', anim: 'nod' },                             // 「那什麼時候停下來」
        { l: 0, at: 1.8, id: 'vdKiki', anim: 'wiggle' },                 // 「是誰決定的？」
        { l: 0, at: 2.3, id: 'vdPepper', anim: 'nod' },
        { l: 1, id: 'vdDot', anim: 'wiggle' },                           // 「叮！」
        { l: 1, at: 0.8, id: 'vdDot', anim: 'hop' },                     // 「是妳自己決定」
        { l: 1, at: 1.0, fx: 'sparkle', id: 'vdKiki' },
        { l: 1, at: 2.6, id: 'vdDot', anim: 'nod' },                     // 「也可以請大人幫忙」
        { l: 2, id: 'vdPepper', anim: 'nod' },                           // 「煤球」
        { l: 2, at: 0.3, id: 'vdBall', hide: true },                     // 叼起球
        { l: 2, at: 0.3, id: 'vdPepper', pose: 'ball', flip: false },
        { l: 2, at: 0.6, id: 'vdPepper', x: 62, y: 56, h: 17, dur: 0.5, anim: 'hop' }, // 跳上沙發
        { l: 2, at: 1.6, id: 'vdKiki', hide: true },                     // 「推到小葵手邊」
        { l: 2, at: 1.6, id: 'vdPepper', hide: true },
        { l: 2, at: 1.6, id: 'vdDuo', show: true },
        { l: 2, at: 1.7, fx: 'sparkle', x: 66, y: 42 },
        { l: 2, at: 2.4, id: 'vdDuo', anim: 'nod' },
        { l: 2, at: 2.6, fx: 'hearts', id: 'vdDuo' }
      ]
    },
    { // 7 小葵說「我決定，現在關掉！」，從沙發跳下來按下按鈕，螢幕黑了；煤球跳下沙發站起來開心地喵
      bg: 'bg-living-sunset.jpg',
      actors: [
        { id: 'vdDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'vdPepper', pose: 'sit', flip: true, x: 62, y: 56, h: 17 },
        { id: 'vdKiki', pose: 'tablet', x: 74, y: 56, h: 44 }
      ],
      cues: [
        { l: 0, id: 'vdKiki', anim: 'hop' },                             // 「我決定」
        { l: 0, at: 1.3, id: 'vdKiki', anim: 'nod' },                    // 「現在關掉！」
        { l: 0, at: 1.4, fx: 'sparkle', id: 'vdKiki' },
        { l: 1, at: 0.3, id: 'vdKiki', pose: 'off', x: 48, y: 90, h: 50, dur: 0.6 }, // 「按下按鈕」
        { l: 1, at: 1.0, id: 'vdKiki', anim: 'nod' },
        { l: 1, at: 1.9, fx: 'sparkle', x: 48, y: 66 },                  // 「螢幕黑了」
        { l: 1, at: 2.0, id: 'vdDot', anim: 'hop' },
        { l: 2, at: 0.3, id: 'vdPepper', anim: 'nod' },                  // 「煤球高興地」
        { l: 2, at: 1.0, id: 'vdPepper', pose: 'meow', flip: false, x: 70, y: 88, h: 22, dur: 0.5 }, // 「站起來」
        { l: 2, at: 1.8, id: 'vdPepper', anim: 'hop' },                  // 「喵了一聲」
        { l: 2, at: 1.9, fx: 'hearts', id: 'vdPepper' },
        { l: 2, at: 2.1, id: 'vdKiki', anim: 'wiggle' }
      ]
    },
    { // 8 晚上：關掉的平板放在矮桌上；小葵坐在地毯上把球滾給煤球，煤球撲過去；小圓笑臉
      bg: 'bg-living-night.jpg',
      actors: [
        { id: 'vdDot', pose: 'happy', x: 15, y: 49, h: 28 },
        { id: 'vdTablet', pose: 'black', x: 26, y: 49.5, h: 6, loop: 'still' },
        { id: 'vdPepper', pose: 'sit', flip: true, x: 28, y: 88, h: 22 },
        { id: 'vdBall', pose: 'pink', x: 58, y: 90, h: 6, loop: 'still', hidden: true },
        { id: 'vdKiki', pose: 'roll', x: 70, y: 93, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.4, fx: 'sparkle', x: 27, y: 15 },                  // 「窗外」：月亮
        { l: 0, at: 1.0, id: 'vdBall', show: true },                     // 把球滾出去
        { l: 0, at: 1.1, id: 'vdBall', x: 39, y: 89, dur: 0.9, anim: 'spin' },
        { l: 0, at: 1.1, id: 'vdKiki', anim: 'nod' },
        { l: 0, at: 1.5, fx: 'sparkle', x: 20, y: 29 },                  // 「天已經黑了」
        { l: 0, at: 2.0, id: 'vdBall', hide: true },                     // 煤球撲過去
        { l: 0, at: 2.0, id: 'vdPepper', pose: 'pounce', flip: false, x: 33, y: 89 },
        { l: 0, at: 2.0, id: 'vdPepper', anim: 'hop' },
        { l: 1, id: 'vdKiki', anim: 'wiggle' },                          // 「跟真的煤球玩」
        { l: 1, at: 0.7, id: 'vdPepper', anim: 'wiggle' },
        { l: 1, at: 1.4, id: 'vdKiki', anim: 'hop' },                    // 「真開心！」
        { l: 1, at: 1.5, fx: 'hearts', id: 'vdKiki' },
        { l: 2, id: 'vdDot', anim: 'hop' },                              // 「叮！」
        { l: 2, at: 0.2, fx: 'sparkle', id: 'vdDot' },
        { l: 2, at: 1.1, id: 'vdDot', anim: 'nod' },                     // 「下一個遊戲」
        { l: 2, at: 2.1, fx: 'sparkle', x: 50, y: 70 },                  // 「三」
        { l: 2, at: 2.6, fx: 'sparkle', x: 50, y: 70 },                  // 「二」
        { l: 2, at: 3.3, fx: 'sparkle', x: 50, y: 70 },                  // 「一」
        { l: 2, at: 3.3, id: 'vdPepper', anim: 'hop' },
        { l: 2, at: 3.3, id: 'vdKiki', anim: 'hop' },
        { l: 3, id: 'vdKiki', anim: 'nod' },                             // 「這個遊戲」
        { l: 3, at: 1.0, id: 'vdKiki', anim: 'wiggle' },                 // 「我要玩很久！」
        { l: 3, at: 1.3, fx: 'hearts', x: 50, y: 62 },
        { l: 3, at: 1.6, id: 'vdPepper', anim: 'wiggle' },
        { l: 3, at: 1.8, id: 'vdDot', anim: 'hop' }
      ]
    }
  ]
});
