/* 小圓會冷嗎？：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 ai-feel-script.js。
   AI 系列第五本，角色跟《哪一張是AI畫的？》《小圓很確定》同一組（大小、位置照 ai-picture.js），但圖檔都是這本自己的。
   角色 id 一律 af 開頭：小葵（afKiki）、小圓（afDot）、媽媽（afMom）、黑貓煤球（afPepper）。小葵全書穿星星睡衣、媽媽套米色毛衣。
   客廳 bg-living-night（p1～7）：矮木桌 x 4–30、桌面 y 48（小圓站桌上 x 17、y 49）；粉藍圓地毯 x 9–88、y 69–97；
   右邊沙發 x 57–88、座墊 y 50–56、椅腳 y 62；最右邊開著的房門 x 88–96（p5 媽媽從右邊走進來）。
   小葵的房間 bg-room-night（p8）：床在右邊 x 60–98、床墊 y 48–58；左邊開著的房門外走廊遠處有小圓的天線藍燈（x 14.5、y 43）。
   大小：小葵站著 h 50、媽媽站著 h 64、小圓 h 28、煤球 h 24；坐、跪、彎腰、窩著的姿勢用 k 縮（h 不變）。
   群像（一張圖兩個人）：kiki-hug-dot 算小葵的 hugDot（小圓包在裡面，那頁沒有單獨的小圓）、bed-hug 算小葵的 bed；
   mom-kiki-sofa 算媽媽的 sofa。那幾頁另一個人說話時畫面不會亮。
   方向（原圖）：kiki-quilt-walk、cookie-offer、puzzled、wave-quilt、hug-dot 朝左；kiki-pajama 身體朝左、眼睛往右（p1 翻面看小圓）；
   kiki-hug-knees 膝蓋朝左、眼睛往左（看桌上的小圓）；mom-door 往左走；mom-sweater 臉朝左（沒用上）；
   mom-kiki-sofa 媽媽朝右；bed-hug 小葵頭在左；pepper-awake 抬頭往右上看（p6 翻面看沙發上的兩個人）；pepper-sleep 頭在左。 */
StoryData.addBook('ai-feel', {
  color: '#9CCBF2',
  cover: { bg: 'bg-living-night.jpg', actor: 'afDot', pose: 'quiltHappy' },
  voices: {
    '小葵': { actor: 'afKiki', color: '#F7B8CB' },
    '小圓': { actor: 'afDot', color: '#8EC2F5' },
    '媽媽': { actor: 'afMom', color: '#94D68C' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉（小葵用 wave 的笑臉）
    afKiki: {
      wave: { src: 'kiki-wave-quilt.png' },                  // 站著抱被子、往左揮手
      pajama: { src: 'kiki-pajama.png' },                    // 站著、有點想睡地微笑（身體朝左、眼睛往右）
      quilt: { src: 'kiki-quilt-walk.png' },                 // 抱著粉藍小被子往左走、低頭看
      cookie: { src: 'kiki-cookie-offer.png', k: 0.95 },     // 彎腰往左遞餅乾
      knees: { src: 'kiki-hug-knees.png', k: 0.82 },          // 坐地上抱膝蓋、下巴靠膝蓋，朝左
      puzzled: { src: 'kiki-puzzled.png', k: 0.88 },         // 跪坐朝左、皺眉歪頭、一手攤開
      hugDot: { src: 'kiki-hug-dot.png', k: 0.8 },           // 群像：跪坐抱住包被子的小圓、愣住
      bed: { src: 'bed-hug.png', k: 0.94 }                   // 群像：小葵躺著蓋被子、媽媽坐床邊彎身抱她
    },
    afDot: {
      happy: { src: 'dot-happy.png' },                       // 笑臉、天線亮
      quilt: { src: 'dot-quilt.png' },                       // 包在粉藍小被子裡、平常的臉
      quiltHappy: { src: 'dot-quilt-happy.png' }             // 包在被子裡、眼睛笑成彎弧
    },
    afMom: {
      door: { src: 'mom-door.png' },                         // 往左走進來、一手往前伸（字幕圓框用這張）
      sweater: { src: 'mom-sweater.png' },                   // 站著雙手交握、微笑，臉朝左（頭髮偏黑，跟其他三張咖啡色不合，沒用上）
      sofa: { src: 'mom-kiki-sofa.png', k: 0.72 }            // 群像：坐沙發朝右、小葵側坐腿上貼著毛衣
    },
    afPepper: {
      sleep: { src: 'pepper-sleep.png', k: 0.7 },            // 縮成一團睡覺（頭上有 zzz 泡泡）
      awake: { src: 'pepper-awake.png', k: 0.8 }             // 窩著、抬頭往右上看
    }
  },
  taps: {
    afKiki: ['hop', 'hearts'],
    afDot: ['hop', 'sparkle'],
    afMom: ['nod', 'hearts'],
    afPepper: ['wiggle', 'hearts']
  },
  pages: [
    { // 1 冬天晚上的客廳：小葵抱著粉藍小被子走向桌上的小圓，把被子蓋在小圓身上；煤球睡在沙發上
      bg: 'bg-living-night.jpg',
      actors: [
        { id: 'afDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'afPepper', pose: 'sleep', x: 68, y: 55, h: 24 },
        { id: 'afKiki', pose: 'quilt', x: 54, y: 90, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.4, fx: 'sparkle', x: 27, y: 16 },                 // 「冬天的晚上」：窗外月亮
        { l: 0, at: 1.2, id: 'afKiki', x: 46, dur: 1.4 },               // 抱著被子走過去
        { l: 0, at: 1.8, id: 'afPepper', anim: 'nod' },                 // 「好冷」
        { l: 1, id: 'afKiki', anim: 'nod' },                            // 「小圓」
        { l: 1, at: 0.4, id: 'afDot', anim: 'nod' },
        { l: 1, at: 1.8, fx: 'sparkle', id: 'afDot' },                  // 「一個人在客廳」
        { l: 1, at: 2.8, id: 'afKiki', anim: 'wiggle' },                // 「會不會冷？」
        { l: 2, at: 0.3, id: 'afKiki', x: 39, dur: 0.8 },               // 「小葵把小被子」
        { l: 2, at: 1.4, id: 'afDot', pose: 'quilt', anim: 'wiggle' },  // 「蓋在小圓身上」
        { l: 2, at: 1.4, id: 'afKiki', pose: 'pajama', flip: true },
        { l: 2, at: 1.5, fx: 'sparkle', id: 'afDot' },
        { l: 2, at: 2.2, fx: 'hearts', id: 'afKiki' }
      ]
    },
    { // 2 小圓包在被子裡道謝；小葵彎腰遞餅乾
      bg: 'bg-living-night.jpg',
      actors: [
        { id: 'afDot', pose: 'quiltHappy', x: 17, y: 49, h: 28 },
        { id: 'afPepper', pose: 'sleep', x: 68, y: 55, h: 24 },
        { id: 'afKiki', pose: 'cookie', x: 45, y: 78, h: 50 }
      ],
      cues: [
        { l: 0, id: 'afDot', anim: 'wiggle' },                          // 「叮！」
        { l: 0, at: 0.1, fx: 'sparkle', id: 'afDot' },
        { l: 0, at: 0.9, id: 'afDot', anim: 'nod' },                    // 「謝謝小葵」
        { l: 0, at: 1.2, fx: 'hearts', id: 'afKiki' },
        { l: 0, at: 2.1, id: 'afDot', pose: 'quilt' },                  // 「可是，我不會冷」
        { l: 0, at: 3.0, id: 'afDot', anim: 'nod' },
        { l: 1, id: 'afKiki', anim: 'nod' },                            // 「那你會不會餓？」
        { l: 1, at: 1.7, id: 'afKiki', x: 39, y: 76, dur: 0.5 },               // 「請你吃餅乾」：遞過去
        { l: 1, at: 2.1, fx: 'sparkle', x: 30, y: 55 },
        { l: 2, id: 'afDot', anim: 'nod' },                             // 「我不會餓」
        { l: 2, at: 1.2, id: 'afDot', anim: 'nod' },                    // 「我不吃東西」
        { l: 2, at: 2.2, fx: 'sparkle', x: 17, y: 23 },                 // 「我用電」：天線亮
        { l: 2, at: 2.5, id: 'afDot', anim: 'hop' }
      ]
    },
    { // 3 小葵坐在地毯上抱著膝蓋看小圓；小圓還包在被子裡，眨眨眼
      bg: 'bg-living-night.jpg',
      actors: [
        { id: 'afDot', pose: 'quilt', x: 17, y: 49, h: 28 },
        { id: 'afPepper', pose: 'sleep', x: 68, y: 55, h: 24 },
        { id: 'afKiki', pose: 'knees', x: 42, y: 91, h: 50 }
      ],
      cues: [
        { l: 0, id: 'afKiki', anim: 'nod' },                            // 「那你一個人」
        { l: 0, at: 1.9, id: 'afKiki', anim: 'nod' },                   // 「會不會難過？」
        { l: 1, id: 'afDot', anim: 'nod' },                             // 「我不會難過」
        { l: 1, at: 1.4, id: 'afDot', anim: 'nod' },                    // 「也不會開心」
        { l: 2, at: 0.2, fx: 'sparkle', id: 'afDot' },                  // 「我是AI」
        { l: 2, at: 1.4, fx: 'sparkle', x: 17, y: 23 },                 // 「人工智慧」
        { l: 2, at: 1.6, id: 'afDot', anim: 'wiggle' },
        { l: 2, at: 3.0, id: 'afKiki', anim: 'nod' },                   // 「是人做出來的機器」
        { l: 2, at: 3.8, fx: 'sparkle', id: 'afDot' },
        { l: 3, id: 'afDot', anim: 'nod' },                             // 「我沒有感覺」：眨一眨
        { l: 3, at: 0.6, id: 'afKiki', anim: 'nod' }
      ]
    },
    { // 4 小葵跪坐著皺眉歪頭；小圓包在被子裡，天線燈一閃一閃
      bg: 'bg-living-night.jpg',
      actors: [
        { id: 'afDot', pose: 'quilt', x: 17, y: 49, h: 28 },
        { id: 'afPepper', pose: 'sleep', x: 68, y: 55, h: 24 },
        { id: 'afKiki', pose: 'puzzled', x: 43, y: 91, h: 50 }
      ],
      cues: [
        { l: 0, id: 'afKiki', anim: 'hop' },                            // 「可是」
        { l: 0, at: 1.5, fx: 'sparkle', id: 'afDot' },                  // 「你會說謝謝呀！」
        { l: 0, at: 1.8, id: 'afKiki', anim: 'nod' },
        { l: 1, fx: 'sparkle', x: 17, y: 23 },                          // 天線燈一閃一閃
        { l: 1, at: 0.1, id: 'afDot', anim: 'nod' },                    // 「那是我」
        { l: 1, at: 1.0, fx: 'sparkle', x: 17, y: 23 },                 // 「好多句子裡」
        { l: 1, at: 1.9, fx: 'sparkle', x: 17, y: 23 },                 // 「學來的話」
        { l: 1, at: 2.0, id: 'afDot', anim: 'nod' },
        { l: 2, id: 'afKiki', anim: 'nod' },                            // 「那你」
        { l: 2, at: 1.6, fx: 'hearts', id: 'afKiki' },                  // 「當我的好朋友嗎？」
        { l: 2, at: 2.2, fx: 'sparkle', x: 17, y: 23 }
      ]
    },
    { // 5 小葵跪著抱住包被子的小圓（硬硬的、愣住）；媽媽從右邊房門走進來
      bg: 'bg-living-night.jpg',
      actors: [
        { id: 'afPepper', pose: 'sleep', x: 68, y: 55, h: 24 },
        { id: 'afKiki', pose: 'hugDot', x: 38, y: 92, h: 50 },
        { id: 'afMom', pose: 'door', x: 114, y: 91, h: 64 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'afKiki', anim: 'nod' },                   // 「小葵抱住小圓」
        { l: 0, at: 3.2, id: 'afKiki', anim: 'wiggle' },                // 「好硬」
        { l: 0, at: 3.8, id: 'afKiki', anim: 'nod' },                   // 「不軟」
        { l: 0, at: 4.8, id: 'afKiki', anim: 'nod' },                   // 「也不暖」
        { l: 1, at: 0.7, id: 'afMom', x: 88, dur: 1.2 },                // 「媽媽走進來了」
        { l: 1, at: 1.0, id: 'afPepper', anim: 'nod' },
        { l: 2, id: 'afMom', anim: 'nod' },                             // 「小葵」
        { l: 2, at: 0.8, id: 'afKiki', anim: 'nod' },
        { l: 2, at: 1.1, id: 'afMom', anim: 'nod' },                    // 「該上床了喔」
        { l: 2, at: 1.2, fx: 'hearts', id: 'afMom' }
      ]
    },
    { // 6 媽媽坐在沙發上抱著小葵，小葵臉頰貼著媽媽的毛衣；煤球醒來窩在腳邊；小圓包著被子在桌上
      bg: 'bg-living-night.jpg',
      actors: [
        { id: 'afDot', pose: 'quilt', x: 17, y: 49, h: 28 },
        { id: 'afMom', pose: 'sofa', x: 69, y: 65, h: 64 },
        { id: 'afPepper', pose: 'awake', flip: true, x: 85, y: 75, h: 24 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'afPepper', anim: 'nod' },                 // 「媽媽」
        { l: 0, at: 0.8, fx: 'sparkle', id: 'afDot' },                  // 「小圓不會冷」
        { l: 0, at: 1.6, id: 'afMom', anim: 'nod' },
        { l: 0, at: 2.7, id: 'afDot', anim: 'nod' },                    // 「不會餓」
        { l: 0, at: 3.8, id: 'afMom', anim: 'nod' },                    // 「也不會難過」
        { l: 1, id: 'afMom', anim: 'nod' },                             // 「對呀」
        { l: 1, at: 1.0, fx: 'sparkle', id: 'afDot' },                  // 「小圓可以陪妳玩遊戲」
        { l: 1, at: 2.2, id: 'afDot', anim: 'hop' },
        { l: 1, at: 3.1, fx: 'sparkle', id: 'afDot' },                  // 「回答問題」
        { l: 2, id: 'afMom', anim: 'nod' },                             // 「可是好朋友」
        { l: 2, at: 1.8, fx: 'hearts', id: 'afMom' },                   // 「有自己的感覺」
        { l: 2, at: 3.4, id: 'afMom', anim: 'nod' },                    // 「會真的關心妳」
        { l: 2, at: 3.8, fx: 'hearts', id: 'afMom' },
        { l: 3, id: 'afMom', anim: 'wiggle' },                          // 「媽媽好軟」
        { l: 3, at: 0.3, fx: 'hearts', id: 'afMom' },
        { l: 3, at: 1.4, id: 'afPepper', anim: 'wiggle' },              // 「好暖喔！」
        { l: 3, at: 1.7, fx: 'hearts', id: 'afPepper' }
      ]
    },
    { // 7 小葵抱著拿下來的被子，對小圓揮手；小圓螢幕笑臉；媽媽站在門口等她
      bg: 'bg-living-night.jpg',
      actors: [
        { id: 'afDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'afPepper', pose: 'awake', x: 68, y: 56, h: 20 },
        { id: 'afKiki', pose: 'wave', x: 43, y: 90, h: 50 },
        { id: 'afMom', pose: 'door', x: 87, y: 90, h: 64 }
      ],
      cues: [
        { l: 0, id: 'afKiki', anim: 'nod' },                            // 「那我」
        { l: 0, at: 1.6, fx: 'sparkle', id: 'afDot' },                  // 「跟小圓說謝謝？」
        { l: 0, at: 2.2, id: 'afKiki', anim: 'nod' },
        { l: 1, id: 'afMom', anim: 'nod' },                             // 「要呀」
        { l: 1, at: 1.1, id: 'afMom', anim: 'nod' },                    // 「說謝謝」
        { l: 1, at: 2.2, fx: 'hearts', id: 'afKiki' },                  // 「小葵的好習慣」
        { l: 1, at: 3.6, id: 'afMom', anim: 'nod' },                    // 「對誰都一樣」
        { l: 2, id: 'afKiki', anim: 'hop' },                            // 「謝謝小圓」
        { l: 2, at: 0.4, id: 'afDot', anim: 'hop' },
        { l: 2, at: 0.5, fx: 'sparkle', id: 'afDot' },
        { l: 2, at: 1.0, id: 'afKiki', anim: 'wiggle' },                // 「晚安！」
        { l: 2, at: 1.0, id: 'afMom', anim: 'nod' },                    // 媽媽伸手叫她過來
        { l: 2, at: 1.3, fx: 'hearts', id: 'afDot' }
      ]
    },
    { // 8 小葵的房間：小葵蓋著被子躺在床上，媽媽坐床邊彎身抱住她；房門外走廊遠處亮著小圓的天線藍燈
      bg: 'bg-room-night.jpg',
      actors: [
        { id: 'afKiki', pose: 'bed', x: 80, y: 66, h: 50 }
      ],
      cues: [
        { l: 0, fx: 'sparkle', x: 14.5, y: 43 },                        // 「叮！」走廊的天線燈
        { l: 0, at: 0.8, fx: 'sparkle', x: 14.5, y: 43 },               // 「晚安，小葵」
        { l: 0, at: 1.9, fx: 'sparkle', x: 14.5, y: 43 },               // 「記得蓋被子」
        { l: 0, at: 2.3, id: 'afKiki', anim: 'nod' },
        { l: 0, at: 3.2, fx: 'sparkle', x: 14.5, y: 43 },               // 「人會冷，我不會」
        { l: 1, id: 'afKiki', anim: 'wiggle' },                         // 「我會冷，會餓」
        { l: 1, at: 1.8, fx: 'hearts', id: 'afKiki' },                  // 「會開心」
        { l: 1, at: 3.6, id: 'afKiki', anim: 'hop' },                   // 「因為我是活的！」
        { l: 1, at: 3.8, fx: 'hearts', id: 'afKiki' },
        { l: 2, id: 'afKiki', anim: 'nod' },                            // 「也會被媽媽抱抱」
        { l: 2, at: 1.0, fx: 'hearts', id: 'afKiki' }
      ]
    }
  ]
});
