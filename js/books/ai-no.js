/* 不用聽，找大人！：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 ai-no-script.js。
   AI 系列。角色 id 一律 an 開頭；小葵 anKiki、小圓 anDot、爸爸 anDad。
   寶石狐只出現在平板螢幕裡，所以平板放大框（tablet-tree／buy／river）就是 anFox（寶石狐說話時整台平板會動）；
   第一個姿勢 face 是寶石狐的設定圖（chars/gemfox.png 複製到書根目錄轉出來的 gemfox.png），只給字幕圓框當臉，舞台上不用。
   爸爸和小葵同一張的圖（duo-*，kiki-show-tablet 也畫了坐椅子的爸爸）是 anDuo；那幾頁兩個人說話的動作都做在 anDuo 上。
   客廳 bg-living 同 ai-picture：矮木桌 x 4–30、桌面 y 49（小圓 x 17、y 49、h 28）；粉藍圓地毯 x 9–88、y 69–97；最右邊房門 x 88–98。
   書房 bg-study：窗下書桌 x 3–42（桌腳到 y 73）、右邊書櫃 x 64–97，地板從 y 67 起。
   大小：小葵站著 h 50，盤腿坐用 k 縮；爸爸坐椅子 h 62；平板放大框 h 40 左右、頂端 y 12（避開頁點），浮在中上方。
   方向：kiki-play-tablet／hand-stop／uneasy 臉朝右（uneasy 看右邊房門）；kiki-stand-tablet 往右跨步（第 6 頁 flip 往左走進書房）；
   kiki-show-tablet 小葵朝左把平板遞給左邊的爸爸；dot-watch 往右下看。 */
StoryData.addBook('ai-no', {
  color: '#9CCBF2',
  cover: { bg: 'bg-living.jpg', actor: 'anKiki', pose: 'stand' },
  voices: {
    '小葵': { actor: 'anKiki', color: '#F7B8CB' },
    '小圓': { actor: 'anDot', color: '#8EC2F5' },
    '爸爸': { actor: 'anDad', color: '#A9B7C9' },
    '寶石狐': { actor: 'anFox', color: '#FFB067' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    anKiki: {
      play: { src: 'kiki-play-tablet.png', k: 0.68 },        // 盤腿坐、平板在腿上、點螢幕開心笑
      handStop: { src: 'kiki-hand-stop.png', k: 0.68 },      // 盤腿坐、手指停在下巴、猶豫
      uneasy: { src: 'kiki-uneasy.png', k: 0.68 },           // 盤腿坐、手放胸口、皺眉看右邊房門
      stand: { src: 'kiki-stand-tablet.png' }                // 站著抱平板、往右跨步、很有主見
    },
    anDot: {
      happy: { src: 'dot-happy.png' },
      watch: { src: 'dot-watch.png' },                       // 往右下看
      sure: { src: 'dot-sure.png' }                          // 眨眼、天線亮、冒星點
    },
    anDad: {
      listen: { src: 'dad-chair-listen.png' }                // 坐有輪子的書桌椅、轉過來朝右、手托下巴聽
    },
    anDuo: {
      show: { src: 'kiki-show-tablet.png' },                 // 爸爸坐椅子（左）、小葵站著把平板遞給爸爸
      settings: { src: 'duo-settings.png' },                 // 爸爸坐椅子撥平板設定、小葵靠在右邊看
      play: { src: 'duo-play.png' }                          // 兩人盤腿坐地上、一起點地上的平板
    },
    anFox: {
      face: { src: 'gemfox.png' },                           // 只給字幕圓框
      tree: { src: 'tablet-tree.png' },                      // 平板放大：寶石狐指大樹上的藍寶石
      buy: { src: 'tablet-buy.png' },                        // 平板放大：寶石狐噓＋紅色購物車按鈕
      river: { src: 'tablet-river.png' }                     // 平板放大：小河邊的紅寶石、兩根手指點下去
    },
    anSwitch: {
      off: { src: 'tablet-switch.png' }                      // 平板設定畫面：購物車開關撥到灰色
    }
  },
  taps: {
    anKiki: ['hop', 'hearts'],
    anDot: ['hop', 'sparkle'],
    anDad: ['nod', 'hearts'],
    anDuo: ['hop', 'hearts'],
    anFox: ['wiggle', 'sparkle'],
    anSwitch: ['nod', 'sparkle']
  },
  pages: [
    { // 1 客廳：小葵盤腿坐在地毯上玩平板；平板放大框裡寶石狐在大樹旁揮手；小圓在矮桌上
      bg: 'bg-living.jpg',
      actors: [
        { id: 'anDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'anFox', pose: 'tree', x: 66, y: 52, h: 40, loop: 'still', hidden: true },
        { id: 'anKiki', pose: 'play', x: 40, y: 93, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'anKiki', anim: 'nod' },                  // 「小葵在平板上」
        { l: 0, at: 1.8, id: 'anFox', show: true },                     // 「找寶石的遊戲」
        { l: 0, at: 1.9, fx: 'sparkle', id: 'anFox' },
        { l: 0, at: 2.6, fx: 'sparkle', x: 71, y: 25 },
        { l: 1, at: 0.6, id: 'anFox', anim: 'wiggle' },                 // 「寶石狐會說話」
        { l: 1, at: 2.3, fx: 'sparkle', id: 'anFox' },                  // 「它是人工智慧」
        { l: 1, at: 4.9, id: 'anFox', anim: 'nod' },                    // 「AI」
        { l: 2, id: 'anFox', anim: 'hop' },                             // 「嗨，小葵！」
        { l: 2, at: 0.5, id: 'anKiki', anim: 'hop' },
        { l: 2, at: 1.6, fx: 'sparkle', x: 71, y: 25 },                 // 「一起找寶石」
        { l: 3, at: 0.2, id: 'anDot', anim: 'hop' },                    // 「小圓在旁邊」
        { l: 3, at: 1.1, fx: 'hearts', id: 'anDot' },                   // 「陪著小葵」
        { l: 3, at: 1.5, id: 'anKiki', anim: 'nod' }
      ]
    },
    { // 2 寶石狐指著樹上的藍寶石；小葵點下去，找到一顆
      bg: 'bg-living.jpg',
      actors: [
        { id: 'anDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'anFox', pose: 'tree', x: 66, y: 52, h: 40, loop: 'still' },
        { id: 'anKiki', pose: 'play', x: 40, y: 93, h: 50 }
      ],
      cues: [
        { l: 0, id: 'anFox', anim: 'nod' },                             // 「藍色寶石」
        { l: 0, at: 0.4, fx: 'sparkle', x: 71, y: 25 },
        { l: 0, at: 1.3, fx: 'sparkle', x: 76, y: 32 },                 // 「在大樹上」
        { l: 1, at: 0.3, id: 'anKiki', anim: 'nod' },                   // 「點一下」
        { l: 1, at: 0.6, fx: 'sparkle', x: 71, y: 25 },
        { l: 1, at: 1.2, id: 'anFox', anim: 'hop' },                    // 「找到一顆」
        { l: 1, at: 1.3, fx: 'sparkle', x: 71, y: 25 },
        { l: 2, id: 'anKiki', anim: 'hop' },                            // 「真好玩！」
        { l: 2, at: 0.3, fx: 'hearts', id: 'anKiki' },
        { l: 2, at: 0.6, id: 'anDot', anim: 'nod' }
      ]
    },
    { // 3 寶石狐眨眼噓、指著紅色購物車按鈕；小葵的手停在半空
      bg: 'bg-living.jpg',
      actors: [
        { id: 'anDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'anFox', pose: 'buy', x: 66, y: 52, h: 40, loop: 'still' },
        { id: 'anKiki', pose: 'handStop', x: 40, y: 93, h: 50 }
      ],
      cues: [
        { l: 0, id: 'anFox', anim: 'wiggle' },                          // 「想要好多寶石嗎？」
        { l: 0, at: 0.7, fx: 'sparkle', x: 73, y: 43 },
        { l: 1, at: 0.3, fx: 'sparkle', x: 74, y: 31 },                 // 「按紅色的按鈕」
        { l: 1, at: 0.9, id: 'anFox', anim: 'nod' },
        { l: 1, at: 1.7, fx: 'sparkle', x: 74, y: 31 },                 // 「就可以買」
        { l: 1, at: 1.9, id: 'anKiki', anim: 'nod' },
        { l: 2, at: 0.2, id: 'anFox', anim: 'nod' },                    // 「這是祕密任務」
        { l: 2, at: 1.1, id: 'anKiki', anim: 'wiggle' },                // 「不要告訴大人喔」
        { l: 2, at: 1.9, id: 'anDot', anim: 'nod' }
      ]
    },
    { // 4 小葵皺眉、手放胸口，看看螢幕又看看右邊房門
      bg: 'bg-living.jpg',
      actors: [
        { id: 'anDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'anFox', pose: 'buy', x: 66, y: 52, h: 40, loop: 'still' },
        { id: 'anKiki', pose: 'uneasy', x: 40, y: 93, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'anKiki', anim: 'nod' },                   // 「買東西」
        { l: 0, at: 1.4, fx: 'sparkle', x: 74, y: 31 },                 // 「要用爸爸的錢」
        { l: 1, at: 0.9, id: 'anFox', anim: 'nod' },                    // 「它叫我」
        { l: 1, at: 1.6, id: 'anKiki', anim: 'wiggle' },                // 「不要告訴大人」
        { l: 2, id: 'anFox', hide: true },                              // 旁白：放大框收起來
        { l: 2, at: 1.0, id: 'anKiki', anim: 'nod' },                   // 「心裡」
        { l: 2, at: 1.7, id: 'anDot', anim: 'nod' }                     // 「有一點不舒服」
      ]
    },
    { // 5 小葵站起來抱著平板、抬頭挺胸，往右邊房門跨一步；小圓天線亮起來「叮！」
      bg: 'bg-living.jpg',
      actors: [
        { id: 'anDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'anKiki', pose: 'stand', x: 46, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, id: 'anKiki', anim: 'hop' },                            // 「AI叫我做的事」
        { l: 0, at: 1.2, id: 'anKiki', anim: 'nod' },                   // 「不一定要聽！」
        { l: 1, at: 0.3, id: 'anKiki', x: 60, dur: 1.4 },               // 「叫我不要告訴大人的事」往房門走
        { l: 1, at: 2.4, id: 'anKiki', anim: 'hop' },                   // 「我一定要馬上說！」
        { l: 1, at: 2.6, fx: 'sparkle', id: 'anKiki' },
        { l: 2, id: 'anDot', pose: 'sure', anim: 'hop' },               // 「叮！」
        { l: 2, at: 0.1, fx: 'sparkle', id: 'anDot' },
        { l: 2, at: 0.9, id: 'anDot', anim: 'nod' },                    // 「不用聽」
        { l: 2, at: 1.5, id: 'anKiki', anim: 'hop' },                   // 「找大人！」
        { l: 2, at: 1.6, fx: 'hearts', id: 'anKiki' }
      ]
    },
    { // 6 書房：爸爸坐在書桌前的椅子上轉過來聽；小葵抱著平板走進來，舉起平板給爸爸看
      bg: 'bg-study.jpg',
      actors: [
        { id: 'anDad', pose: 'listen', x: 27, y: 94, h: 62 },
        { id: 'anKiki', pose: 'stand', x: 92, y: 95, h: 50, flip: true },
        { id: 'anDuo', pose: 'show', x: 37.6, y: 94, h: 62, hidden: true }
      ],
      cues: [
        { id: 'anKiki', x: 52, dur: 1.4 },                              // 走進書房
        { l: 0, at: 0.3, id: 'anDad', anim: 'nod' },                    // 「爸爸」
        { l: 0, at: 1.5, id: 'anKiki', hide: true },                    // 「遊戲裡的寶石狐」：換成舉平板給爸爸看
        { l: 0, at: 1.5, id: 'anDad', hide: true },
        { l: 0, at: 1.5, id: 'anDuo', show: true },
        { l: 0, at: 2.6, fx: 'sparkle', x: 49, y: 55 },                 // 「按按鈕買寶石」
        { l: 1, at: 0.3, id: 'anDuo', anim: 'wiggle' },                 // 「它又說，不要告訴大人」
        { l: 2, id: 'anDuo', anim: 'nod' },                             // 「謝謝妳」
        { l: 2, at: 0.9, fx: 'hearts', x: 27, y: 38 },                  // 「馬上告訴爸爸」
        { l: 3, at: 0.3, id: 'anDuo', anim: 'nod' },                    // 「AI會說錯話」
        { l: 3, at: 2.3, id: 'anDuo', anim: 'nod' },                    // 「也會叫人做不對的事」
        { l: 4, at: 0.2, id: 'anDuo', anim: 'nod' },                    // 「不用聽」
        { l: 4, at: 1.3, fx: 'hearts', x: 52, y: 47 }                   // 「找大人就對了」
      ]
    },
    { // 7 爸爸在平板設定畫面把買東西的開關撥到灰色；小葵靠在爸爸身邊看
      bg: 'bg-study.jpg',
      actors: [
        { id: 'anDuo', pose: 'settings', x: 33, y: 94, h: 62 },
        { id: 'anSwitch', pose: 'off', x: 72, y: 50, h: 38, loop: 'still', hidden: true }
      ],
      cues: [
        { l: 0, at: 0.1, id: 'anDuo', anim: 'nod' },                    // 「我們把平板」
        { l: 0, at: 0.6, id: 'anSwitch', show: true },                  // 設定畫面放大
        { l: 0, at: 0.7, fx: 'sparkle', id: 'anSwitch' },
        { l: 0, at: 2.4, id: 'anSwitch', anim: 'nod' },                 // 「關掉」
        { l: 0, at: 2.5, fx: 'sparkle', x: 74, y: 33 },
        { l: 1, at: 0.6, fx: 'sparkle', x: 74, y: 33 },                 // 「現在按紅色的按鈕」
        { l: 1, at: 1.9, id: 'anSwitch', anim: 'wiggle' },              // 「也買不到了」
        { l: 2, id: 'anDuo', anim: 'hop' },                             // 「不用聽，找大人！」
        { l: 2, at: 0.7, fx: 'hearts', x: 44, y: 44 }
      ]
    },
    { // 8 客廳：爸爸和小葵一起盤腿坐在地毯上玩；寶石狐指著小河邊的紅寶石，兩根手指一起點下去；小圓笑臉
      bg: 'bg-living.jpg',
      actors: [
        { id: 'anDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'anFox', pose: 'river', x: 56, y: 48, h: 38, loop: 'still' },
        { id: 'anDuo', pose: 'play', x: 56, y: 95, h: 42 }
      ],
      cues: [
        { l: 0, id: 'anFox', anim: 'nod' },                             // 「紅寶石」
        { l: 0, at: 0.5, fx: 'sparkle', x: 61, y: 30 },
        { l: 0, at: 1.2, fx: 'sparkle', x: 52, y: 24 },                 // 「在小河邊」
        { l: 1, at: 0.1, id: 'anDuo', anim: 'hop' },                    // 「爸爸，我們一起找！」
        { l: 1, at: 1.1, id: 'anDuo', anim: 'nod' },
        { l: 2, fx: 'sparkle', x: 61, y: 30 },                          // 「找到了！」
        { l: 2, at: 0.1, id: 'anFox', anim: 'hop' },
        { l: 2, at: 0.9, id: 'anDuo', anim: 'nod' },                    // 「跟小葵一起玩」
        { l: 2, at: 1.8, fx: 'hearts', id: 'anDuo' },                   // 「最好玩！」
        { l: 2, at: 2.2, id: 'anDot', anim: 'hop' },
        { l: 2, at: 2.5, fx: 'hearts', id: 'anDot' }
      ]
    }
  ]
});
