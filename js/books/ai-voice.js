/* 小圓聽錯了：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 ai-voice-script.js。
   AI 系列，角色跟《哪一張是AI畫的？》《小圓認識貓咪》同一組（大小、位置照 ai-picture.js、ai-cat.js），但圖檔都是這本自己的。
   角色 id 一律 av 開頭：小葵（avKiki）、小圓（avDot）、黑貓煤球（avPepper）、牛奶杯（avMilk）、小圓螢幕的放大框（avScreen）。
   全書同一間客廳 bg-living：矮木桌 x 4–30、桌面 y 48–50（小圓一直站在桌上 x 17、y 49）；粉藍圓地毯 x 9–88、y 69–97；
   右邊沙發 x 55–88、座墊 y 約 55、右扶手頂 x 83–88、y 約 47；最右邊開著的房門 x 88–98（門外是走廊和廚房）。
   p3「廚房門口」不另畫背景：小葵站在最右邊房門前，跟桌上的小圓隔整個客廳；小圓螢幕上的紅帽子另外用放大框 avScreen 浮在中上方。
   牛奶杯：p3～p5 畫在小葵手上（kiki-milk-*），p6 放到矮桌上小圓右邊（avMilk x 27），p7、p8 一直在桌上。
   大小：小葵站著 h 50，坐、跪的姿勢用 k 縮（h 不變）；小圓 h 28；煤球 h 22～24。
   方向（原圖）：kiki-cookie-cheeks 側坐朝左往左上指；kiki-shout-laugh 跪坐往右指（全書翻面往左指小圓）；
   kiki-milk-whisper、milk-point、milk-ask 朝左；kiki-proud、speak-slow、bunny-dance 正面；
   pepper-awake 窩著往右上看（翻面看小圓）；pepper-sit 坐著歪頭朝左；pepper-sniff 伸長脖子往左上看；pepper-dance 正面；
   小圓各張都是正面。 */
StoryData.addBook('ai-voice', {
  color: '#9CCBF2',
  cover: { bg: 'bg-living.jpg', actor: 'avKiki', pose: 'bunnyDance' },
  voices: {
    '小葵': { actor: 'avKiki', color: '#F7B8CB' },
    '小圓': { actor: 'avDot', color: '#8EC2F5' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    avKiki: {
      proud: { src: 'kiki-proud.png' },                      // 站著抬頭挺胸、雙手插腰，正面
      cookie: { src: 'kiki-cookie-cheeks.png', k: 0.74 },    // 側坐、嘴裡塞滿餅乾鼓臉頰、往左上指
      shoutLaugh: { src: 'kiki-shout-laugh.png', k: 0.76 },  // 跪坐往後仰、往右指大笑
      whisper: { src: 'kiki-milk-whisper.png' },             // 捧牛奶、一手掩嘴小聲說，朝左
      point: { src: 'kiki-milk-point.png' },                 // 拿牛奶、往左用力指，跨一步
      ask: { src: 'kiki-milk-ask.png' },                     // 雙手捧牛奶、歪頭發問
      speakSlow: { src: 'kiki-speak-slow.png' },             // 手比小喇叭、一個字一個字慢慢說
      bunnyDance: { src: 'kiki-bunny-dance.png' }            // 手指豎在頭上當兔耳朵、抬腳跳舞
    },
    avDot: {
      happy: { src: 'dot-happy.png' },                       // 彎彎笑臉、天線亮
      tummy: { src: 'dot-tummy.png' },                       // 螢幕：圓肚子上的笑臉＋音符
      hat: { src: 'dot-hat.png' },                           // 螢幕：大紅帽子（白緞帶）
      sorry: { src: 'dot-sorry.png' },                       // 低頭不好意思、冒汗珠
      wave: { src: 'dot-wave.png' },                         // 螢幕：聲音波浪 → 方塊短線 → 點點問號
      lookup: { src: 'dot-lookup.png' },                     // 往上看、微笑
      cat: { src: 'dot-cat.png' },                           // 螢幕：坐著的黑貓
      bunny: { src: 'dot-bunny.png' }                        // 螢幕：跳舞的小白兔＋彩色音符
    },
    avPepper: {
      awake: { src: 'pepper-awake.png', k: 0.8 },            // 窩成一團、抬頭往右上看
      sit: { src: 'pepper-sit.png' },                        // 坐著歪頭半瞇眼，朝左
      sniff: { src: 'pepper-sniff.png' },                    // 坐著伸長脖子往左上看
      dance: { src: 'pepper-dance.png' }                     // 後腳站起來跳舞
    },
    avMilk: {
      cup: { src: 'milk-cup.png' }                           // 白色馬克杯裝牛奶（淺藍小圓點）
    },
    avScreen: {
      hat: { src: 'screen-hat.png' }                         // 小圓螢幕的放大框：大紅帽子
    }
  },
  taps: {
    avKiki: ['hop', 'hearts'],
    avDot: ['hop', 'sparkle'],
    avPepper: ['wiggle', 'hearts'],
    avMilk: ['wiggle', 'sparkle'],
    avScreen: ['nod', 'sparkle']
  },
  pages: [
    { // 1 客廳：小圓在矮桌上；小葵側坐在地毯上，嘴裡塞滿餅乾、往左指著小圓；煤球窩在沙發上
      bg: 'bg-living.jpg',
      actors: [
        { id: 'avDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'avPepper', pose: 'awake', flip: true, x: 71, y: 56, h: 22 },
        { id: 'avKiki', pose: 'cookie', x: 46, y: 93, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'avDot', anim: 'nod' },                     // 「小圓的身體裡」
        { l: 0, at: 1.6, fx: 'sparkle', id: 'avDot' },                   // 「人工智慧」
        { l: 0, at: 3.7, fx: 'sparkle', id: 'avDot' },                   // 「AI」
        { l: 0, at: 3.8, id: 'avDot', anim: 'hop' },
        { l: 0, at: 4.9, id: 'avDot', anim: 'nod' },                     // 「它會聽人說話」
        { l: 0, at: 5.1, fx: 'sparkle', x: 17, y: 20 },
        { l: 1, id: 'avKiki', anim: 'hop' },                             // 「小圓，」
        { l: 1, at: 0.9, id: 'avKiki', anim: 'wiggle' },                 // 「放兔子的歌！」
        { l: 1, at: 1.1, fx: 'notes', x: 34, y: 50 },
        { l: 2, at: 0.6, id: 'avDot', anim: 'nod' },                     // 「可是」
        { l: 2, at: 1.4, id: 'avKiki', anim: 'wiggle' },                 // 「小葵的嘴巴裡」
        { l: 2, at: 2.3, id: 'avKiki', anim: 'wiggle' },                 // 「塞滿了餅乾」
        { l: 2, at: 2.5, fx: 'sparkle', x: 44, y: 62 }
      ]
    },
    { // 2 小圓螢幕上出現圓圓的大肚子；小葵吞下餅乾，往後仰、指著螢幕大笑
      bg: 'bg-living.jpg',
      actors: [
        { id: 'avDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'avPepper', pose: 'awake', flip: true, x: 71, y: 56, h: 22 },
        { id: 'avKiki', pose: 'cookie', x: 46, y: 93, h: 50 }
      ],
      cues: [
        { l: 0, id: 'avDot', anim: 'wiggle' },                           // 「叮！」
        { l: 0, at: 0.8, id: 'avDot', anim: 'nod' },                     // 「好的。」
        { l: 0, at: 1.8, id: 'avDot', pose: 'tummy', anim: 'hop' },      // 「播放，肚子的歌」
        { l: 0, at: 1.9, fx: 'sparkle', id: 'avDot' },
        { l: 0, at: 2.6, fx: 'notes', id: 'avDot' },
        { l: 1, at: 0.4, fx: 'notes', id: 'avDot' },                     // 「小圓唱」
        { l: 1, at: 1.3, id: 'avDot', anim: 'wiggle' },                  // 「咕嚕」
        { l: 1, at: 1.8, id: 'avDot', anim: 'wiggle' },                  // 「咕嚕」
        { l: 1, at: 2.6, fx: 'notes', id: 'avDot' },                     // 「肚子餓了」
        { l: 1, at: 2.8, id: 'avPepper', anim: 'nod' },
        { l: 2, at: 0.2, id: 'avKiki', anim: 'nod' },                    // 「嚼完餅乾」
        { l: 2, at: 0.9, id: 'avKiki', anim: 'nod' },
        { l: 2, at: 1.6, id: 'avKiki', anim: 'hop' },                    // 「吞下去」
        { l: 3, id: 'avKiki', pose: 'shoutLaugh', flip: true, anim: 'hop' }, // 「不對啦！」
        { l: 3, at: 1.4, id: 'avKiki', anim: 'wiggle' },                 // 「是兔子」
        { l: 3, at: 1.5, fx: 'hearts', id: 'avKiki' },
        { l: 3, at: 2.6, fx: 'sparkle', id: 'avDot' },                   // 「不是肚子！」
        { l: 3, at: 2.7, id: 'avKiki', anim: 'wiggle' }
      ]
    },
    { // 3 小葵拿著牛奶站在最右邊的房門口（廚房門口），掩著嘴小聲說；煤球在她腳邊；遠處小圓的螢幕出現紅帽子，放大框浮在中上方
      bg: 'bg-living.jpg',
      actors: [
        { id: 'avDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'avScreen', pose: 'hat', x: 40, y: 41, h: 25, loop: 'still', hidden: true },
        { id: 'avPepper', pose: 'sit', x: 81, y: 80, h: 20 },
        { id: 'avKiki', pose: 'whisper', x: 108, y: 76, h: 46 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'avKiki', x: 89, dur: 1.4 },                // 「小葵跑去廚房拿牛奶」：從門外走回門口
        { l: 0, at: 2.3, fx: 'sparkle', x: 93, y: 40 },                  // 「在門口」
        { l: 0, at: 2.8, id: 'avKiki', anim: 'nod' },                    // 「小聲地說」
        { l: 0, at: 3.0, id: 'avPepper', anim: 'nod' },
        { l: 1, id: 'avKiki', anim: 'nod' },                             // 「小圓，」
        { l: 1, at: 0.8, id: 'avKiki', anim: 'nod' },                    // 「給我看一隻貓。」
        { l: 1, at: 1.8, id: 'avKiki', anim: 'nod' },
        { l: 2, id: 'avDot', anim: 'wiggle' },                           // 「叮！」
        { l: 2, at: 0.6, id: 'avDot', anim: 'nod' },                     // 「好的。」
        { l: 2, at: 1.5, id: 'avDot', pose: 'hat', anim: 'hop' },        // 「這是一頂帽子」
        { l: 2, at: 1.6, id: 'avScreen', show: true },
        { l: 2, at: 1.7, fx: 'sparkle', id: 'avScreen' },
        { l: 2, at: 2.4, id: 'avPepper', anim: 'wiggle' }
      ]
    },
    { // 4 小葵跑回客廳，指著螢幕上的紅帽子；煤球跳上沙發扶手、歪著頭看帽子；小圓低頭說對不起
      bg: 'bg-living.jpg',
      actors: [
        { id: 'avDot', pose: 'hat', x: 17, y: 49, h: 28 },
        { id: 'avPepper', pose: 'sit', x: 80, y: 83, h: 22 },
        { id: 'avKiki', pose: 'point', x: 72, y: 93, h: 50 }
      ],
      cues: [
        { l: 0, id: 'avKiki', x: 54, dur: 0.6 },                         // 跑回客廳
        { l: 0, at: 0.1, id: 'avKiki', anim: 'hop' },                    // 「帽子？」
        { l: 0, at: 0.2, fx: 'sparkle', id: 'avDot' },
        { l: 0, at: 1.5, id: 'avKiki', anim: 'wiggle' },                 // 「我說的是貓！」
        { l: 1, at: 0.4, id: 'avPepper', anim: 'nod' },                  // 「家裡的黑貓煤球」
        { l: 1, at: 1.3, id: 'avPepper', x: 84, y: 48, dur: 0.5, anim: 'hop' }, // 「跳上沙發」
        { l: 1, at: 2.4, id: 'avPepper', anim: 'nod' },                  // 「歪著頭看帽子」
        { l: 1, at: 3.2, fx: 'sparkle', id: 'avDot' },
        { l: 2, id: 'avDot', anim: 'wiggle' },                           // 「叮！」
        { l: 2, at: 0.8, id: 'avDot', pose: 'sorry', anim: 'nod' },      // 「對不起」
        { l: 2, at: 1.6, id: 'avDot', anim: 'nod' },                     // 「我聽錯了」
        { l: 2, at: 1.9, id: 'avKiki', anim: 'nod' }
      ]
    },
    { // 5 小葵站在地毯另一頭捧著牛奶發問；小圓螢幕上畫聲音變成一排方塊短線、旁邊一個問號
      bg: 'bg-living.jpg',
      actors: [
        { id: 'avDot', pose: 'sorry', x: 17, y: 49, h: 28 },
        { id: 'avPepper', pose: 'sit', x: 84, y: 48, h: 22 },
        { id: 'avKiki', pose: 'ask', x: 72, y: 93, h: 50 }
      ],
      cues: [
        { l: 0, id: 'avKiki', anim: 'nod' },                             // 「小圓，」
        { l: 0, at: 1.4, id: 'avKiki', anim: 'wiggle' },                 // 「你的耳朵壞掉了嗎？」
        { l: 1, id: 'avDot', pose: 'happy', anim: 'wiggle' },            // 「叮！」
        { l: 1, at: 1.3, id: 'avDot', pose: 'wave', anim: 'hop' },       // 「我先把聲音變成字」
        { l: 1, at: 1.4, fx: 'sparkle', x: 13, y: 33 },
        { l: 1, at: 2.1, fx: 'sparkle', x: 19, y: 33 },
        { l: 1, at: 2.6, id: 'avDot', anim: 'nod' },                     // 「再猜妳的意思」
        { l: 1, at: 3.0, fx: 'sparkle', x: 22, y: 31 },
        { l: 2, id: 'avDot', anim: 'nod' },                              // 「嘴裡有東西」
        { l: 2, at: 1.6, id: 'avDot', anim: 'nod' },                     // 「或離我太遠」
        { l: 2, at: 2.7, id: 'avDot', anim: 'nod' },                     // 「太小聲」
        { l: 2, at: 3.7, id: 'avDot', anim: 'wiggle' },                  // 「我就可能猜錯」
        { l: 2, at: 4.0, id: 'avPepper', anim: 'nod' },
        { l: 3, id: 'avKiki', anim: 'hop' },                             // 「原來，」
        { l: 3, at: 1.5, fx: 'sparkle', id: 'avDot' },                   // 「照聽到的聲音猜的！」
        { l: 3, at: 2.0, id: 'avKiki', anim: 'nod' }
      ]
    },
    { // 6 小葵把牛奶放在矮桌上，走到小圓正前面，抬頭挺胸
      bg: 'bg-living.jpg',
      actors: [
        { id: 'avMilk', pose: 'cup', x: 27, y: 49, h: 8, loop: 'still', hidden: true },
        { id: 'avDot', pose: 'wave', x: 17, y: 49, h: 28 },
        { id: 'avPepper', pose: 'sit', x: 84, y: 48, h: 22 },
        { id: 'avKiki', pose: 'ask', x: 72, y: 93, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'avKiki', x: 42, y: 93, dur: 1.1 },         // 「小葵放下牛奶」：走到桌邊
        { l: 0, at: 1.3, id: 'avMilk', show: true },                     // 牛奶放到桌上
        { l: 0, at: 1.3, id: 'avKiki', pose: 'proud' },
        { l: 0, at: 1.4, fx: 'sparkle', id: 'avMilk' },
        { l: 0, at: 1.8, id: 'avDot', pose: 'lookup', anim: 'hop' },     // 「走到小圓前面」
        { l: 1, at: 0.2, id: 'avKiki', anim: 'nod' },                    // 「這次」
        { l: 1, at: 1.1, id: 'avKiki', anim: 'hop' },                    // 「我要靠近」
        { l: 1, at: 2.0, id: 'avKiki', anim: 'nod' },                    // 「說慢一點」
        { l: 1, at: 3.0, id: 'avKiki', anim: 'hop' },                    // 「說清楚！」
        { l: 1, at: 3.1, fx: 'sparkle', id: 'avKiki' },
        { l: 1, at: 3.3, id: 'avDot', anim: 'nod' }
      ]
    },
    { // 7 小葵張大嘴巴一個字一個字慢慢說；小圓螢幕出現黑貓；煤球從沙發上探頭盯著螢幕、喵一聲
      bg: 'bg-living.jpg',
      actors: [
        { id: 'avMilk', pose: 'cup', x: 27, y: 49, h: 8, loop: 'still' },
        { id: 'avDot', pose: 'lookup', x: 17, y: 49, h: 28 },
        { id: 'avPepper', pose: 'sniff', x: 68, y: 55, h: 24 },
        { id: 'avKiki', pose: 'speakSlow', x: 42, y: 93, h: 50 }
      ],
      cues: [
        { l: 0, id: 'avKiki', anim: 'nod' },                             // 「小圓，」
        { l: 0, at: 0.8, id: 'avKiki', anim: 'nod' },                    // 「請，」
        { l: 0, at: 1.4, id: 'avKiki', anim: 'nod' },                    // 「給我看，」
        { l: 0, at: 2.2, id: 'avKiki', anim: 'nod' },                    // 「一隻，」
        { l: 0, at: 3.0, id: 'avKiki', anim: 'nod' },                    // 「貓。」
        { l: 1, id: 'avDot', anim: 'wiggle' },                           // 「叮！」
        { l: 1, at: 0.6, id: 'avDot', anim: 'nod' },                     // 「好的。」
        { l: 1, at: 1.3, id: 'avDot', pose: 'cat', anim: 'hop' },        // 「這是一隻貓！」
        { l: 1, at: 1.4, fx: 'sparkle', id: 'avDot' },
        { l: 1, at: 2.0, id: 'avKiki', anim: 'hop' },
        { l: 2, id: 'avPepper', anim: 'nod' },                           // 「煤球看到螢幕上的貓」
        { l: 2, at: 1.0, fx: 'sparkle', id: 'avDot' },
        { l: 2, at: 1.8, id: 'avPepper', anim: 'hop' },                  // 「喵了一聲」
        { l: 2, at: 1.9, fx: 'hearts', id: 'avPepper' }
      ]
    },
    { // 8 小圓螢幕上小白兔在跳舞；小葵和煤球在地毯上一起跳舞，小葵豎起手指當兔耳朵
      bg: 'bg-living.jpg',
      actors: [
        { id: 'avMilk', pose: 'cup', x: 27, y: 49, h: 8, loop: 'still' },
        { id: 'avDot', pose: 'cat', x: 17, y: 49, h: 28 },
        { id: 'avPepper', pose: 'sniff', x: 68, y: 55, h: 24 },
        { id: 'avKiki', pose: 'speakSlow', x: 42, y: 93, h: 50 }
      ],
      cues: [
        { l: 0, id: 'avKiki', anim: 'nod' },                             // 「小圓，」
        { l: 0, at: 0.7, id: 'avKiki', anim: 'nod' },                    // 「放，」
        { l: 0, at: 1.2, id: 'avKiki', anim: 'hop' },                    // 「兔子的歌！」
        { l: 1, id: 'avDot', pose: 'happy', anim: 'wiggle' },            // 「叮！」
        { l: 1, at: 0.8, id: 'avDot', anim: 'nod' },                     // 「這次我聽清楚了」
        { l: 1, at: 2.1, id: 'avDot', pose: 'bunny', anim: 'hop' },      // 「播放，兔子的歌！」
        { l: 1, at: 2.2, fx: 'notes', id: 'avDot' },
        { l: 1, at: 2.6, id: 'avKiki', pose: 'bunnyDance', x: 46, anim: 'hop' },
        { l: 1, at: 2.6, id: 'avPepper', pose: 'dance', x: 70, y: 92, h: 26, dur: 0.6 },
        { l: 1, at: 3.2, fx: 'notes', x: 58, y: 50 },
        { l: 2, id: 'avKiki', anim: 'wiggle' },                          // 「小葵和煤球」
        { l: 2, at: 0.6, id: 'avPepper', anim: 'wiggle' },
        { l: 2, at: 1.3, fx: 'notes', id: 'avDot' },                     // 「跟著兔子的歌」
        { l: 2, at: 1.6, id: 'avKiki', anim: 'hop' },
        { l: 2, at: 1.9, id: 'avPepper', anim: 'hop' },
        { l: 2, at: 2.6, id: 'avKiki', anim: 'spin' },                   // 「一起跳舞」
        { l: 2, at: 2.7, id: 'avPepper', anim: 'spin' },
        { l: 2, at: 2.9, fx: 'hearts', x: 58, y: 48 }
      ]
    }
  ]
});
