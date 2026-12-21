/* 小圓認識貓咪：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 ai-cat-script.js。
   AI 系列第四本，角色跟《哪一張是AI畫的？》《小圓很確定》同一組（大小、位置照 ai-picture.js），但圖檔都是這本自己的。
   角色 id 一律 ac 開頭：小葵（acKiki）、小圓（acDot）、爸爸（acDad）、黑貓煤球（acPepper）。
   客廳 bg-living（p1–10）／bg-living-night（p11）同一個構圖：矮木桌 x 4–30、桌面 y 48；粉藍圓地毯 x 9–88、y 69–97；
   右邊沙發 x 55–88、座墊 y 50–56；最右邊開著的房門 x 88–96（p3 黑尾巴從門邊探進來）；後牆空處在窗簾和立燈之間、燈罩上面。
   大小：小葵站著 h 50、爸爸站著 h 64、小圓 h 28（在地板上滾的時候 26～28）、煤球 h 24；坐、蹲、趴、躺的姿勢用 k 縮（h 不變）。
   這本沒有平常表情的小圓：lookup（抬頭微笑）當開心的臉；p1 小圓畫在爸爸手上（dad-box），那頁沒有單獨的小圓。
   方向：kiki-wow、book、giggle、nervous、cat-ears 朝左；draw-floor 趴著朝右；think、clap、hold-two 正面（hold-two 左手抱枕、右手橘子畫）；
   tape 側背朝左、回頭看右邊；dad-box 朝右；dad-sit、crouch-book、laugh、pat 朝左；dot-blink、sorry 朝左，excited、think 朝右，
   check、slipper、x、question 正面；pepper-lick、sit、stretch 朝左；tail-peek 根部切口在右下（放在畫面右緣外面）。 */
StoryData.addBook('ai-cat', {
  color: '#9CCBF2',
  cover: { bg: 'bg-living.jpg', actor: 'acKiki', pose: 'catEars' },
  voices: {
    '小葵': { actor: 'acKiki', color: '#F7B8CB' },
    '小圓': { actor: 'acDot', color: '#8EC2F5' },
    '爸爸': { actor: 'acDad', color: '#F2C97E' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    acKiki: {
      wow: { src: 'kiki-wow.png' },                          // 站著雙手貼臉頰、嘴巴 O 形，朝左
      book: { src: 'kiki-book.png', k: 0.74 },               // 盤腿坐、把圖畫書舉給左邊看
      clap: { src: 'kiki-clap.png' },                        // 站著拍手歡呼，正面
      giggle: { src: 'kiki-giggle.png', k: 0.74 },           // 蹲著摀嘴忍笑，朝左
      rollLaugh: { src: 'kiki-roll-laugh.png', k: 0.56 },    // 仰躺抱肚子、腳往上踢
      think: { src: 'kiki-think.png' },                      // 站著手指放下巴、往上看
      draw: { src: 'kiki-draw-floor.png', k: 0.62 },         // 趴著朝右畫灰條紋貓（連圖畫紙）
      hold: { src: 'kiki-hold-two.png' },                    // 左手抱枕、右手橘子畫，閉眼搖頭
      nervous: { src: 'kiki-nervous.png', k: 0.74 },         // 蹲著雙手握拳在下巴前，朝左
      catEars: { src: 'kiki-cat-ears.png' },                 // 戴貓耳髮箍、貓爪、抬一隻腳，朝左
      tape: { src: 'kiki-tape.png' }                         // 踮腳把白貓畫按在牆上、回頭看右邊
    },
    acDot: {
      lookup: { src: 'dot-lookup.png' },                     // 往上看、微笑（當開心的臉）
      blink: { src: 'dot-blink.png' },                       // 專心往左下看、天線一閃一閃
      check: { src: 'dot-check.png' },                       // 螢幕綠色打勾
      slipper: { src: 'dot-slipper.png' },                   // 自信彎眼＋黑拖鞋小圖
      excited: { src: 'dot-excited.png' },                   // 星星眼往右前傾
      sorry: { src: 'dot-sorry.png' },                       // 低頭不好意思、冒汗珠
      x: { src: 'dot-x.png' },                               // 螢幕紅色叉叉
      think: { src: 'dot-think.png' },                       // 往右、一眼眨一眼睜、波浪嘴
      question: { src: 'dot-question.png' }                  // 螢幕點點排成的大問號
    },
    acDad: {
      sit: { src: 'dad-sit.png', k: 0.62 },                  // 盤腿坐、雙手放膝蓋，朝左
      box: { src: 'dad-box.png' },                           // 站著把小圓捧在胸前，朝右
      crouchBook: { src: 'dad-crouch-book.png', k: 0.68 },   // 蹲著拿圖畫書指橘貓，朝左
      laugh: { src: 'dad-laugh.png' },                       // 摸肚子仰頭大笑，朝左
      pat: { src: 'dad-pat.png', k: 0.9 }                    // 彎腰往左下伸手摸頭
    },
    acPepper: {
      lick: { src: 'pepper-lick.png' },                      // 坐著舔爪子，朝左
      sit: { src: 'pepper-sit.png' },                        // 坐著歪頭半瞇眼，朝左
      stretch: { src: 'pepper-stretch.png', k: 1.15 },        // 伸懶腰打呵欠，朝左
      sleep: { src: 'pepper-sleep.png', k: 0.85 }            // 縮成一團睡覺（頭上小泡泡）
    },
    acTail: {
      peek: { src: 'tail-peek.png' }                         // 只有一條黑尾巴，根部切口在右下
    },
    acBox: {
      open: { src: 'open-box.png' }                          // 打開的紙箱
    },
    acBook: {
      open: { src: 'cat-book.png' }                          // 攤開的圖畫書：三隻橘貓（放大框）
    },
    acCushion: {
      orange: { src: 'cushion.png' }                         // 橘色抱枕，兩個角像貓耳朵
    },
    acDrawings: {
      row: { src: 'cat-drawings.png' }                       // 五張蠟筆貓排成一排
    }
  },
  taps: {
    acKiki: ['hop', 'hearts'],
    acDot: ['hop', 'sparkle'],
    acDad: ['nod', 'hearts'],
    acPepper: ['wiggle', 'hearts'],
    acTail: ['wiggle', 'sparkle'],
    acBox: ['wiggle', 'sparkle'],
    acBook: ['nod', 'sparkle'],
    acCushion: ['wiggle', 'sparkle'],
    acDrawings: ['nod', 'sparkle']
  },
  pages: [
    { // 1 客廳：矮桌上打開的紙箱；爸爸捧著小圓朝右；小葵雙手貼臉頰、眼睛睜好大
      bg: 'bg-living.jpg',
      actors: [
        { id: 'acBox', pose: 'open', x: 18, y: 50, h: 15, loop: 'still' },
        { id: 'acDad', pose: 'box', x: 40, y: 93, h: 64 },
        { id: 'acKiki', pose: 'wow', x: 66, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'acDad', anim: 'nod' },                     // 「小葵的爸爸」
        { l: 0, at: 1.4, fx: 'sparkle', id: 'acBox' },                   // 「帶回家」
        { l: 0, at: 2.1, fx: 'sparkle', x: 45, y: 50 },                  // 「一個小機器人」
        { l: 0, at: 2.4, id: 'acKiki', anim: 'hop' },
        { l: 1, id: 'acDad', anim: 'wiggle' },                           // 「叮！」
        { l: 1, at: 0.1, fx: 'sparkle', x: 45, y: 48 },
        { l: 1, at: 1.0, fx: 'sparkle', x: 45, y: 50 },                  // 「我是小圓」
        { l: 1, at: 2.1, fx: 'sparkle', x: 45, y: 48 },                  // 「AI機器人」
        { l: 2, id: 'acKiki', anim: 'hop' },                             // 「AI是什麼呀？」
        { l: 2, at: 0.9, id: 'acKiki', anim: 'wiggle' },
        { l: 3, id: 'acDad', anim: 'nod' },                              // 「人做出來」
        { l: 3, at: 1.4, id: 'acDad', anim: 'nod' },                     // 「會學東西的電腦」
        { l: 3, at: 3.6, fx: 'sparkle', x: 45, y: 48 },                  // 「人工智慧」
        { l: 3, at: 6.8, fx: 'sparkle', x: 45, y: 48 },                  // 「AI」
        { l: 3, at: 7.0, id: 'acKiki', anim: 'nod' },
        { l: 4, id: 'acDad', anim: 'nod' },                              // 「它看好多例子」
        { l: 4, at: 1.9, fx: 'sparkle', x: 45, y: 48 },                  // 「學會新東西」
        { l: 4, at: 2.5, id: 'acKiki', anim: 'hop' },
        { l: 4, at: 2.6, fx: 'hearts', id: 'acKiki' }
      ]
    },
    { // 2 小葵盤腿坐在地毯上，把圖畫書舉給左邊的小圓看；小圓滾到書前面；爸爸坐在旁邊；書上三隻橘貓放大
      bg: 'bg-living.jpg',
      actors: [
        { id: 'acDot', pose: 'blink', flip: true, x: 8, y: 88, h: 27 },
        { id: 'acBook', pose: 'open', x: 50, y: 53, h: 37, loop: 'still', hidden: true },
        { id: 'acKiki', pose: 'book', x: 46, y: 95, h: 50 },
        { id: 'acDad', pose: 'sit', x: 76, y: 93, h: 64 }
      ],
      cues: [
        { l: 0, id: 'acKiki', anim: 'hop' },                             // 「我們來教小圓認識貓！」
        { l: 0, at: 0.3, id: 'acDot', x: 24, y: 92, dur: 1.6 },          // 小圓滾到書前面
        { l: 0, at: 1.5, fx: 'hearts', id: 'acKiki' },
        { l: 1, at: 0.4, id: 'acBook', show: true },                     // 「翻開圖畫書」：書放大
        { l: 1, at: 0.5, fx: 'sparkle', id: 'acBook' },
        { l: 1, at: 2.2, fx: 'sparkle', x: 40, y: 34 },                  // 「一隻橘色的貓」
        { l: 1, at: 2.3, id: 'acDot', anim: 'nod' },
        { l: 1, at: 3.7, fx: 'sparkle', x: 57, y: 26 },                  // 「又一隻橘色的貓」
        { l: 1, at: 3.8, id: 'acDot', anim: 'nod' },
        { l: 1, at: 5.3, fx: 'sparkle', x: 57, y: 41 },                  // 「再一隻橘色的貓」
        { l: 1, at: 5.4, id: 'acDot', anim: 'nod' },
        { l: 2, at: 0.2, id: 'acBook', hide: true },
        { l: 2, at: 0.6, id: 'acDot', anim: 'nod' },                     // 「認真看著圖畫」
        { l: 2, at: 2.1, fx: 'sparkle', x: 22, y: 64 },                  // 「天線閃著藍光」
        { l: 2, at: 2.6, fx: 'sparkle', x: 22, y: 64 },
        { l: 3, id: 'acDot', anim: 'wiggle' },                           // 「叮！」
        { l: 3, at: 0.8, id: 'acDot', pose: 'lookup', flip: false, anim: 'hop' },   // 「我學會了」
        { l: 3, at: 1.8, fx: 'sparkle', id: 'acDot' },                   // 「這是貓！」
        { l: 3, at: 2.0, id: 'acDad', anim: 'nod' }
      ]
    },
    { // 3 小葵指著書考小圓，小圓螢幕綠色打勾；小葵站起來拍手；右邊門口探進一條黑尾巴
      bg: 'bg-living.jpg',
      actors: [
        { id: 'acDot', pose: 'blink', flip: true, x: 24, y: 92, h: 27 },
        { id: 'acKiki', pose: 'book', x: 46, y: 95, h: 50 },
        { id: 'acTail', pose: 'peek', x: 108, y: 70, h: 24, hidden: true }
      ],
      cues: [
        { l: 0, id: 'acKiki', anim: 'nod' },                             // 「小圓」
        { l: 0, at: 0.9, id: 'acKiki', anim: 'hop' },                    // 「這是什麼？」
        { l: 1, id: 'acDot', anim: 'wiggle' },                           // 「叮！」
        { l: 1, at: 0.6, id: 'acDot', pose: 'check', flip: false, anim: 'hop' },    // 「這是貓！」
        { l: 1, at: 0.7, fx: 'sparkle', id: 'acDot' },
        { l: 2, id: 'acKiki', pose: 'clap', x: 48, anim: 'hop' },        // 「答對了！」
        { l: 2, at: 0.3, fx: 'hearts', id: 'acKiki' },
        { l: 3, at: 0.7, id: 'acTail', show: true },                     // 「有一個黑色的東西」
        { l: 3, at: 0.7, id: 'acTail', x: 95, dur: 1.6 },                //   從門邊探進來
        { l: 3, at: 2.4, id: 'acTail', anim: 'wiggle' },                 // 「走進了客廳」
        { l: 3, at: 2.5, id: 'acKiki', anim: 'nod' }
      ]
    },
    { // 4 黑貓煤球坐在小圓前面舔爪子；小圓螢幕上一隻黑拖鞋、自信彎眼；小葵蹲在旁邊忍笑
      bg: 'bg-living.jpg',
      actors: [
        { id: 'acDot', pose: 'blink', flip: true, x: 26, y: 91, h: 27 },
        { id: 'acPepper', pose: 'lick', x: 49, y: 93, h: 24 },
        { id: 'acKiki', pose: 'giggle', x: 73, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.7, id: 'acPepper', anim: 'nod' },                  // 「黑貓」
        { l: 0, at: 1.6, id: 'acPepper', anim: 'wiggle' },               // 「煤球」
        { l: 0, at: 1.7, fx: 'hearts', id: 'acPepper' },
        { l: 1, id: 'acKiki', anim: 'nod' },                             // 「小圓」
        { l: 1, at: 0.8, id: 'acKiki', anim: 'hop' },                    // 「這是什麼？」
        { l: 2, id: 'acDot', anim: 'wiggle' },                           // 「叮！」
        { l: 2, at: 0.7, id: 'acDot', anim: 'nod' },                     // 「這不是貓」
        { l: 2, at: 1.9, id: 'acDot', pose: 'slipper', flip: false, anim: 'hop' },  // 「這是一隻黑色的拖鞋」
        { l: 2, at: 2.0, fx: 'sparkle', id: 'acDot' },
        { l: 2, at: 3.4, id: 'acKiki', anim: 'wiggle' },
        { l: 3, id: 'acKiki', anim: 'hop' },                             // 「拖鞋會走路嗎？」
        { l: 3, at: 0.9, id: 'acKiki', anim: 'wiggle' },
        { l: 4, id: 'acDot', anim: 'wiggle' },                           // 「叮！那」
        { l: 4, at: 1.4, id: 'acDot', anim: 'nod' },                     // 「這是一顆」
        { l: 4, at: 2.3, id: 'acPepper', anim: 'nod' },                  // 「會走路的」
        { l: 4, at: 3.3, fx: 'sparkle', id: 'acDot' },                   // 「黑色毛球」
        { l: 4, at: 3.6, id: 'acKiki', anim: 'wiggle' }
      ]
    },
    { // 5 小圓滾到沙發旁，對著沙發上的橘色抱枕星星眼；小葵笑倒在地毯上；煤球坐在一邊看
      bg: 'bg-living.jpg',
      actors: [
        { id: 'acCushion', pose: 'orange', x: 71, y: 55, h: 16, loop: 'still' },
        { id: 'acDot', pose: 'blink', flip: true, x: 26, y: 91, h: 27 },
        { id: 'acPepper', pose: 'sit', x: 87, y: 92, h: 24 },
        { id: 'acKiki', pose: 'giggle', x: 30, y: 96, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'acDot', x: 53, y: 78, h: 25, dur: 2.2 },  // 「滾呀滾，滾到沙發旁邊」
        { l: 1, id: 'acDot', pose: 'excited', flip: false, anim: 'hop' },  // 「叮！」
        { l: 1, at: 0.2, fx: 'sparkle', id: 'acDot' },
        { l: 1, at: 1.0, fx: 'sparkle', id: 'acCushion' },               // 「這是貓！」
        { l: 1, at: 1.9, id: 'acDot', anim: 'hop' },                     // 「一隻好大的貓！」
        { l: 1, at: 2.3, fx: 'sparkle', id: 'acCushion' },
        { l: 1, at: 2.4, id: 'acPepper', anim: 'nod' },
        { l: 2, id: 'acKiki', pose: 'rollLaugh', x: 29, anim: 'hop' },   // 「那是橘色的抱枕啦！」
        { l: 2, at: 0.5, id: 'acKiki', anim: 'wiggle' },
        { l: 2, at: 1.1, fx: 'sparkle', id: 'acCushion' },
        { l: 2, at: 1.5, id: 'acKiki', anim: 'wiggle' },
        { l: 2, at: 1.6, id: 'acPepper', anim: 'wiggle' }
      ]
    },
    { // 6 爸爸蹲著拿圖畫書指三隻橘貓；小葵歪頭手指放下巴；小圓停在沙發旁的抱枕邊、不好意思
      bg: 'bg-living.jpg',
      actors: [
        { id: 'acCushion', pose: 'orange', x: 71, y: 55, h: 16, loop: 'still' },
        { id: 'acDot', pose: 'sorry', x: 62, y: 78, h: 25 },
        { id: 'acKiki', pose: 'think', x: 17, y: 95, h: 50 },
        { id: 'acDad', pose: 'crouchBook', x: 43, y: 94, h: 64 }
      ],
      cues: [
        { l: 0, id: 'acKiki', anim: 'nod' },                             // 「小圓怎麼會認錯呢？」
        { l: 0, at: 1.4, id: 'acKiki', anim: 'wiggle' },
        { l: 1, id: 'acDad', anim: 'nod' },                              // 「我們給小圓看的貓」
        { l: 1, at: 1.2, fx: 'sparkle', x: 33, y: 68 },
        { l: 1, at: 2.5, fx: 'sparkle', x: 40, y: 70 },                  // 「全都是橘色的」
        { l: 2, id: 'acDad', anim: 'nod' },                              // 「AI」
        { l: 2, at: 0.2, fx: 'sparkle', id: 'acDot' },
        { l: 2, at: 1.4, id: 'acDad', anim: 'nod' },                     // 「照它看過的例子」
        { l: 2, at: 2.6, id: 'acDot', anim: 'nod' },                     // 「來猜的」
        { l: 3, id: 'acDad', anim: 'nod' },                              // 「所以它以為」
        { l: 3, at: 1.4, fx: 'sparkle', id: 'acCushion' },               // 「橘色的東西」
        { l: 3, at: 2.7, id: 'acDot', anim: 'nod' },                     // 「就是貓」
        { l: 4, id: 'acKiki', pose: 'wow', flip: true, anim: 'hop' },    // 「原來」
        { l: 4, at: 1.4, id: 'acKiki', anim: 'nod' },                    // 「不能只給它看」
        { l: 4, at: 2.0, fx: 'sparkle', x: 36, y: 69 }                   // 「橘色的貓！」
      ]
    },
    { // 7 小葵趴在地上用蠟筆畫貓，旁邊排著她畫的五隻貓；小圓天線亮著、認真看
      bg: 'bg-living.jpg',
      actors: [
        { id: 'acDrawings', pose: 'row', x: 58, y: 94, h: 12, loop: 'still', hidden: true },
        { id: 'acKiki', pose: 'draw', x: 27, y: 95, h: 50 },
        { id: 'acDot', pose: 'blink', x: 82, y: 90, h: 27 }
      ],
      cues: [
        { l: 0, id: 'acKiki', anim: 'hop' },                             // 「我來畫好多貓」
        { l: 0, at: 1.4, id: 'acDot', anim: 'nod' },                     // 「給小圓看！」
        { l: 1, id: 'acDrawings', show: true },                          // 旁白：一張一張排出來
        { l: 1, at: 0.1, fx: 'sparkle', x: 47, y: 87 },                  // 「白色的貓」
        { l: 1, at: 1.0, fx: 'sparkle', x: 52, y: 87 },                  // 「灰色的貓」
        { l: 1, at: 2.2, fx: 'sparkle', x: 58, y: 87 },                  // 「有斑點的貓」
        { l: 1, at: 3.3, fx: 'sparkle', x: 64, y: 87 },                  // 「毛很蓬鬆的貓」
        { l: 1, at: 3.5, id: 'acKiki', anim: 'nod' },
        { l: 2, id: 'acDot', anim: 'wiggle' },                           // 「叮！」
        { l: 2, at: 1.0, id: 'acDot', anim: 'nod' },                     // 「這也是貓」
        { l: 2, at: 1.1, fx: 'sparkle', x: 47, y: 87 },
        { l: 2, at: 2.8, id: 'acDot', anim: 'nod' },                     // 「也是貓」
        { l: 2, at: 2.9, fx: 'sparkle', x: 69, y: 88 },
        { l: 3, id: 'acDot', pose: 'excited', flip: true, anim: 'hop' }, // 「叮！原來」
        { l: 3, at: 0.2, fx: 'sparkle', id: 'acDot' },
        { l: 3, at: 1.5, fx: 'sparkle', id: 'acDrawings' },              // 「貓有好多顏色！」
        { l: 3, at: 2.0, id: 'acKiki', anim: 'hop' },
        { l: 3, at: 2.1, fx: 'hearts', id: 'acKiki' }
      ]
    },
    { // 8 小葵一手舉抱枕、一手舉橘子畫，搖搖頭；小圓螢幕紅色打叉
      bg: 'bg-living.jpg',
      actors: [
        { id: 'acCushion', pose: 'orange', x: 71, y: 55, h: 16, loop: 'still' },
        { id: 'acDot', pose: 'lookup', x: 22, y: 92, h: 28 },
        { id: 'acKiki', pose: 'think', x: 50, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, id: 'acKiki', anim: 'nod' },                             // 「我們也要告訴小圓」
        { l: 0, at: 1.7, id: 'acKiki', anim: 'nod' },                    // 「什麼不是貓」
        { l: 0, at: 2.2, id: 'acDot', anim: 'nod' },
        { l: 1, at: 0.4, id: 'acCushion', hide: true },                  // 「舉起抱枕」
        { l: 1, at: 0.4, id: 'acKiki', pose: 'hold', anim: 'hop' },
        { l: 1, at: 0.6, fx: 'sparkle', x: 39, y: 70 },
        { l: 1, at: 2.2, fx: 'sparkle', x: 61, y: 73 },                  // 「一張橘子的畫」
        { l: 2, id: 'acDot', anim: 'wiggle' },                           // 「叮！」
        { l: 2, at: 0.9, id: 'acDot', pose: 'x', anim: 'hop' },          // 「抱枕不是貓」
        { l: 2, at: 1.0, id: 'acKiki', anim: 'wiggle' },
        { l: 2, at: 1.0, fx: 'sparkle', x: 39, y: 70 },
        { l: 2, at: 2.5, id: 'acDot', anim: 'nod' },                     // 「橘子也不是貓」
        { l: 2, at: 2.6, id: 'acKiki', anim: 'wiggle' },
        { l: 2, at: 2.6, fx: 'sparkle', x: 61, y: 73 }
      ]
    },
    { // 9 煤球走回來在地毯上伸懶腰；小圓慢慢靠近、眨眼在想；小葵蹲著握拳緊張地等，答對了站起來拍手
      bg: 'bg-living.jpg',
      actors: [
        { id: 'acDot', pose: 'think', x: 14, y: 90, h: 27 },
        { id: 'acPepper', pose: 'stretch', x: 112, y: 92, h: 24 },
        { id: 'acKiki', pose: 'nervous', x: 77, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'acPepper', x: 52, dur: 1.5 },              // 「煤球又走過來」
        { l: 0, at: 1.8, id: 'acPepper', anim: 'wiggle' },               // 「伸了一個大懶腰」
        { l: 0, at: 2.6, id: 'acPepper', anim: 'nod' },
        { l: 1, id: 'acKiki', anim: 'nod' },                             // 「小圓」
        { l: 1, at: 0.7, id: 'acKiki', anim: 'hop' },                    // 「這是什麼？」
        { l: 2, id: 'acDot', anim: 'wiggle' },                           // 「叮」
        { l: 2, at: 0.6, id: 'acDot', x: 30, y: 92, dur: 1.6 },          // 慢慢靠近
        { l: 2, at: 1.3, fx: 'sparkle', id: 'acDot' },                   // 「想一想」
        { l: 2, at: 1.7, id: 'acKiki', anim: 'wiggle' },
        { l: 3, id: 'acDot', pose: 'check', anim: 'hop' },               // 「這是貓！」
        { l: 3, at: 0.1, fx: 'sparkle', id: 'acDot' },
        { l: 3, at: 1.2, id: 'acDot', anim: 'nod' },                     // 「一隻黑色的貓！」
        { l: 3, at: 1.9, id: 'acKiki', pose: 'clap', anim: 'hop' },
        { l: 3, at: 2.0, fx: 'hearts', id: 'acKiki' },
        { l: 4, at: 0.2, id: 'acPepper', anim: 'nod' },                  // 「煤球說」
        { l: 4, at: 1.3, id: 'acPepper', anim: 'hop' },                  // 「喵！」
        { l: 4, at: 1.4, fx: 'hearts', id: 'acPepper' }
      ]
    },
    { // 10 小葵戴貓耳髮箍、學貓爪對小圓喵喵叫；小圓螢幕一個大問號；爸爸在旁邊哈哈笑
      bg: 'bg-living.jpg',
      actors: [
        { id: 'acDot', pose: 'lookup', x: 22, y: 92, h: 28 },
        { id: 'acKiki', pose: 'catEars', x: 47, y: 95, h: 50 },
        { id: 'acDad', pose: 'laugh', x: 78, y: 93, h: 64 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'acKiki', anim: 'hop' },                    // 「戴上貓耳朵」
        { l: 0, at: 0.8, fx: 'sparkle', x: 46, y: 49 },
        { l: 0, at: 1.9, id: 'acKiki', anim: 'wiggle' },                 // 「學貓叫」
        { l: 1, id: 'acKiki', anim: 'hop' },                             // 「喵！」
        { l: 1, at: 0.1, fx: 'notes', id: 'acKiki' },
        { l: 1, at: 1.7, id: 'acKiki', anim: 'nod' },                    // 「這是什麼？」
        { l: 2, id: 'acDot', pose: 'question', anim: 'wiggle' },         // 「叮！」
        { l: 2, at: 1.1, id: 'acDot', anim: 'nod' },                     // 「這是」
        { l: 2, at: 2.1, id: 'acDot', anim: 'nod' },                     // 「一隻好大的貓？」
        { l: 3, id: 'acKiki', anim: 'hop' },                             // 「不對！」
        { l: 3, at: 1.0, id: 'acKiki', anim: 'wiggle' },                 // 「是小葵啦！」
        { l: 3, at: 1.4, fx: 'hearts', id: 'acKiki' },
        { l: 3, at: 1.6, id: 'acDot', pose: 'sorry', anim: 'nod' },
        { l: 4, id: 'acDad', anim: 'hop' },                              // 「貓耳朵」
        { l: 4, at: 0.2, fx: 'sparkle', x: 46, y: 49 },
        { l: 4, at: 1.0, id: 'acDad', anim: 'wiggle' },                  // 「騙到小圓了！」
        { l: 4, at: 1.8, fx: 'hearts', id: 'acDad' }
      ]
    },
    { // 11 晚上的客廳：牆上貼著一排小葵畫的貓；小葵踮腳貼最後一張；小圓抬頭看；煤球睡在畫下面；爸爸摸摸小葵的頭
      bg: 'bg-living-night.jpg',
      actors: [
        { id: 'acDrawings', pose: 'row', x: 50, y: 20.5, h: 8, loop: 'still' },
        { id: 'acPepper', pose: 'sleep', x: 22, y: 90, h: 24 },
        { id: 'acDot', pose: 'lookup', x: 8, y: 88, h: 26 },
        { id: 'acKiki', pose: 'tape', x: 46, y: 95, h: 50 },
        { id: 'acDad', pose: 'pat', x: 62, y: 79, h: 62 }
      ],
      cues: [
        { l: 0, id: 'acDad', anim: 'nod' },                              // 「小圓看的貓」
        { l: 0, at: 0.8, fx: 'sparkle', id: 'acDrawings' },
        { l: 0, at: 1.3, fx: 'sparkle', x: 43, y: 16 },                  // 「越多種」
        { l: 0, at: 1.5, fx: 'sparkle', x: 57, y: 16 },
        { l: 0, at: 2.3, id: 'acDad', anim: 'nod' },                     // 「就會學得越好」
        { l: 0, at: 2.4, id: 'acDot', anim: 'nod' },
        { l: 1, id: 'acKiki', anim: 'hop' },                             // 「那我明天」
        { l: 1, at: 1.2, id: 'acKiki', anim: 'nod' },                    // 「畫小狗給它看！」
        { l: 1, at: 1.4, fx: 'hearts', id: 'acKiki' },
        { l: 2, id: 'acDot', anim: 'hop' },                              // 「叮！」
        { l: 2, at: 0.2, fx: 'sparkle', id: 'acDot' },
        { l: 2, at: 0.8, id: 'acDot', anim: 'nod' },                     // 「我準備好了！」
        { l: 2, at: 1.2, fx: 'hearts', id: 'acDot' }
      ]
    }
  ]
});
