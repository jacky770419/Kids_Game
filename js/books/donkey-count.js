/* 阿凡提的五隻驢子：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 donkey-count-script.js。
   圖是畫成「大鬍子大叔」（提示詞避開原名），故事裡一律叫阿凡提。
   驢子一隻一張紙偶（dkRed／dkYellow／dkGreen／dkBlue／dkPurple，正側面朝右、同大小；dkBaby 白毯子小驢子），由分鏡排成一排，
   每頁隻數和顏色順序一定對（隻數是這本的謎題）。排隊方向：頭朝右，紅色最前面（最右）、紫色最後面（最左），小驢子 p9 起加在最後。
   騎驢的大叔畫成連驢子一起的圖，算阿凡提的姿勢（purple*／red*），那一頁就不放同色的單獨驢子；redQuiz 連白毯子小驢子一起（p9 不放 dkBaby）。
   騎驢的圖裡驢子比單獨的驢子畫得小一點，所以騎驢姿勢 k 1.25（騎的那隻跟旁邊的驢子差不多大），站著的 k 1.1（大人比驢子高一點），
   這樣阿凡提的 h 跟那一頁的驢子一樣就好；search 跪著 k 0.75。
   第 11 頁六隻一起叫用兩張三隻一組的群像：dkBrayA（由右到左紅黃綠）、dkBrayB（藍紫、最後面小驢子），叫之前先站單隻的，「咿啊」時換成群像。
   方向：大叔 count 往右上指（第 3、11 頁翻面往左指）、mount 朝右、wink 朝右；騎驢 purplePoint 往右前指、redBack／redPat 回頭往左後指；
   小女孩全部 3/4 朝左（站在右邊看左邊的大叔）。第 5 頁前面四隻回頭看用 flip。
   背景：bg-road／bg-sunset 路面 y 58 以下；bg-tree 大樹在左邊 x 0–33；bg-wall 土牆在 x 0–74（上緣 y 47、下緣 y 65），右邊 x 75 以後是空地；
   bg-market 攤子 y 20–60，地面 y 60 以下。 */
StoryData.addBook('donkey-count', {
  color: '#F2A65A',
  cover: { bg: 'bg-road.jpg', actor: 'dkHodja', pose: 'redThumb' },
  voices: {
    '阿凡提': { actor: 'dkHodja', color: '#6E9BE0' },
    '小女孩': { actor: 'dkGirl', color: '#F47C7C' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    dkHodja: {
      count: { src: 'hodja-count.png', k: 1.1 },                         // 站著往右上點
      search: { src: 'hodja-search.png', k: 0.75 },               // 跪著往右下看
      mount: { src: 'hodja-mount.png', k: 1.1 },                         // 張開雙手、一腳抬起
      wink: { src: 'hodja-wink.png', k: 1.1 },                           // 點自己胸口、往右眨眼
      purplePoint: { src: 'hodja-ride-purple-point.png', k: 1.25 },
      purpleAsk: { src: 'hodja-ride-purple-ask.png', k: 1.25 },
      purpleLook: { src: 'hodja-ride-purple-look.png', k: 1.25 },
      redBack: { src: 'hodja-ride-red-back.png', k: 1.25 },
      redLaugh: { src: 'hodja-ride-red-laugh.png', k: 1.25 },
      redPat: { src: 'hodja-ride-red-pat.png', k: 1.25 },
      redQuiz: { src: 'hodja-ride-red-quiz.png', k: 1.35 },      // 連牽著的白毯子小驢子（圖裡紅驢子畫得比較小）
      redThumb: { src: 'hodja-ride-red-thumb.png', k: 1.25 }
    },
    dkGirl: {
      count: { src: 'girl-count.png', left: true },
      giggle: { src: 'girl-giggle.png', left: true },
      point: { src: 'girl-point.png', left: true },
      cover: { src: 'girl-cover.png', left: true },
      teach: { src: 'girl-teach.png', left: true },
      think: { src: 'girl-think.png', left: true },
      laugh: { src: 'girl-laugh.png', left: true }
    },
    dkRed: { stand: { src: 'dk-red.png' } },
    dkYellow: { stand: { src: 'dk-yellow.png' } },
    dkGreen: { stand: { src: 'dk-green.png' } },
    dkBlue: { stand: { src: 'dk-blue.png' } },
    dkPurple: { stand: { src: 'dk-purple.png' } },
    dkBaby: { stand: { src: 'dk-baby.png' } },
    dkBrayA: { bray: { src: 'dk-bray-a.png' } },
    dkBrayB: { bray: { src: 'dk-bray-b.png' } }
  },
  taps: {
    dkHodja: ['hop', 'sparkle'],
    dkGirl: ['hop', 'hearts'],
    dkRed: ['hop', 'notes'],
    dkYellow: ['hop', 'notes'],
    dkGreen: ['hop', 'notes'],
    dkBlue: ['hop', 'notes'],
    dkPurple: ['hop', 'notes'],
    dkBaby: ['hop', 'hearts'],
    dkBrayA: ['hop', 'notes'],
    dkBrayB: ['hop', 'notes']
  },
  pages: [
    { // 1 黃土路：五隻驢子排一排（紫在最後、紅在最前），阿凡提站在地上一隻一隻點
      bg: 'bg-road.jpg',
      actors: [
        { id: 'dkHodja', pose: 'count', x: 9, y: 95, h: 31 },
        { id: 'dkPurple', pose: 'stand', x: 26, y: 93, h: 31 },
        { id: 'dkBlue', pose: 'stand', x: 40.3, y: 92.5, h: 31 },
        { id: 'dkGreen', pose: 'stand', x: 54.6, y: 92, h: 31 },
        { id: 'dkYellow', pose: 'stand', x: 68.9, y: 91.5, h: 31 },
        { id: 'dkRed', pose: 'stand', x: 83.2, y: 91, h: 31 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'dkHodja', anim: 'hop' },                // 「阿凡提」
        { l: 0, at: 1.5, id: 'dkHodja', anim: 'wiggle' },             // 「好笑的大叔」
        { l: 0, at: 3.1, fx: 'sparkle', x: 55, y: 50 },               // 「五隻驢子」
        { l: 1, at: 0.9, id: 'dkRed', anim: 'hop' },                  // 「紅色」
        { l: 1, at: 1.8, id: 'dkYellow', anim: 'hop' },               // 「黃色」
        { l: 1, at: 2.6, id: 'dkGreen', anim: 'hop' },                // 「綠色」
        { l: 1, at: 3.4, id: 'dkBlue', anim: 'hop' },                 // 「藍色」
        { l: 1, at: 4.3, id: 'dkPurple', anim: 'hop' },               // 「紫色」
        { l: 2, at: 0.9, id: 'dkHodja', anim: 'nod' },                // 「點一點」
        { l: 3, at: 0.6, id: 'dkPurple', anim: 'hop' },               // 「第一隻」
        { l: 3, at: 2.1, id: 'dkBlue', anim: 'hop' },                 // 「第二隻」
        { l: 3, at: 3.6, id: 'dkGreen', anim: 'hop' },                // 「第三隻」
        { l: 4, at: 0.3, id: 'dkYellow', anim: 'hop' },               // 「第四隻」
        { l: 4, at: 1.5, id: 'dkRed', anim: 'hop' },                  // 「第五隻」
        { l: 4, at: 2.5, id: 'dkHodja', anim: 'hop' },                // 「五隻，都在！」
        { l: 4, at: 2.6, fx: 'sparkle', x: 55, y: 50 }
      ]
    },
    { // 2 阿凡提騎在最後面的紫色那隻上，往前點四隻，手指停在半空中
      bg: 'bg-road.jpg',
      actors: [
        { id: 'dkHodja', pose: 'purplePoint', x: 14, y: 95, h: 31 },
        { id: 'dkBlue', pose: 'stand', x: 36, y: 93, h: 31 },
        { id: 'dkGreen', pose: 'stand', x: 50.3, y: 92.5, h: 31 },
        { id: 'dkYellow', pose: 'stand', x: 64.6, y: 92, h: 31 },
        { id: 'dkRed', pose: 'stand', x: 78.9, y: 91.5, h: 31 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'dkHodja', anim: 'hop' },                // 「騎上紫色毯子的那一隻」
        { l: 0, at: 2.6, id: 'dkHodja', anim: 'nod' },                // 「點前面的」
        { l: 1, at: 0.6, id: 'dkBlue', anim: 'hop' },                 // 「第一隻」
        { l: 1, at: 2.1, id: 'dkGreen', anim: 'hop' },                // 「第二隻」
        { l: 2, at: 0.6, id: 'dkYellow', anim: 'hop' },               // 「第三隻」
        { l: 2, at: 2.2, id: 'dkRed', anim: 'hop' },                  // 「第四隻」
        { l: 3, id: 'dkHodja', anim: 'wiggle' },                      // 「咦？」
        { l: 3, at: 0.8, id: 'dkHodja', anim: 'nod' }                 // 「怎麼少了一隻？」
      ]
    },
    { // 3 大樹旁：跳下來看樹後面、趴下來看驢子肚子下面；站起來再點，五隻都在；又走去騎紫色那隻
      bg: 'bg-tree.jpg',
      actors: [
        { id: 'dkHodja', pose: 'purplePoint', x: 39, y: 95, h: 29 },
        { id: 'dkPurple', pose: 'stand', x: 41, y: 93, h: 29, hidden: true },
        { id: 'dkBlue', pose: 'stand', x: 53.3, y: 92.5, h: 29 },
        { id: 'dkGreen', pose: 'stand', x: 65.6, y: 92, h: 29 },
        { id: 'dkYellow', pose: 'stand', x: 77.9, y: 91.5, h: 29 },
        { id: 'dkRed', pose: 'stand', x: 90.2, y: 91, h: 29 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'dkPurple', show: true },                // 「跳下來」
        { l: 0, at: 0.2, id: 'dkHodja', pose: 'count', flip: true, x: 23, y: 96, anim: 'hop', dur: 0.5 },
        { l: 0, at: 1.3, id: 'dkHodja', anim: 'nod' },                // 「看樹後面」
        { l: 0, at: 2.3, id: 'dkHodja', pose: 'search', flip: false, x: 26, y: 97 },   // 「看驢子肚子下面」
        { l: 0, at: 2.4, id: 'dkHodja', anim: 'wiggle' },
        { l: 1, id: 'dkHodja', pose: 'count', y: 96, anim: 'hop' },   // 「再站在地上點一次」
        { l: 1, at: 1.0, id: 'dkPurple', anim: 'hop' },
        { l: 1, at: 1.2, id: 'dkBlue', anim: 'hop' },
        { l: 1, at: 1.4, id: 'dkGreen', anim: 'hop' },
        { l: 1, at: 1.6, id: 'dkYellow', anim: 'hop' },
        { l: 1, at: 1.8, id: 'dkRed', anim: 'hop' },
        { l: 2, id: 'dkHodja', pose: 'mount', anim: 'hop' },          // 「第五隻回來了！」
        { l: 2, at: 0.2, fx: 'sparkle', x: 41, y: 56 },
        { l: 2, at: 1.6, id: 'dkHodja', anim: 'hop' },                // 「五隻，都在！」
        { l: 2, at: 1.7, fx: 'sparkle', x: 65, y: 54 },
        { l: 3, at: 0.3, id: 'dkHodja', x: 31, dur: 0.8 },            // 「又騎上紫色的那一隻」走過去、抬腳
        { l: 3, at: 1.2, id: 'dkHodja', anim: 'hop' }
      ]
    },
    { // 4 矮土牆旁：又是四隻，阿凡提急得問自己騎的紫色驢子；路邊的小女孩遮嘴偷笑、指著他坐的那隻
      bg: 'bg-wall.jpg',
      actors: [
        { id: 'dkHodja', pose: 'purpleAsk', x: 12, y: 95, h: 28 },
        { id: 'dkBlue', pose: 'stand', x: 32, y: 93, h: 28 },
        { id: 'dkGreen', pose: 'stand', x: 45.5, y: 92.5, h: 28 },
        { id: 'dkYellow', pose: 'stand', x: 59, y: 92, h: 28 },
        { id: 'dkRed', pose: 'stand', x: 72.5, y: 91.5, h: 28 },
        { id: 'dkGirl', pose: 'giggle', x: 90, y: 95, h: 26, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.7, id: 'dkHodja', anim: 'nod' },                // 「再點」
        { l: 0, at: 1.9, id: 'dkHodja', anim: 'wiggle' },             // 「又是四隻！」
        { l: 1, id: 'dkHodja', anim: 'nod' },                         // 「驢子，驢子」
        { l: 1, at: 1.6, id: 'dkHodja', anim: 'wiggle' },             // 「紫色朋友呢？」
        { l: 2, id: 'dkHodja', anim: 'hop' },                         // 「咿啊，咿啊！」
        { l: 2, at: 0.1, fx: 'notes', x: 20, y: 50 },
        { l: 2, at: 1.4, id: 'dkGirl', show: true },                  // 「路邊的小女孩」
        { l: 2, at: 2.6, id: 'dkGirl', anim: 'hop' },                 // 「笑了」
        { l: 3, at: 0.3, id: 'dkGirl', anim: 'nod' },                 // 「在地上是五隻」
        { l: 3, at: 2.0, id: 'dkHodja', anim: 'nod' },                // 「騎上去是四隻」
        { l: 4, id: 'dkGirl', anim: 'wiggle' },                       // 「猜一猜」
        { l: 4, at: 1.4, fx: 'sparkle', x: 11, y: 76 }                // 「少的那一隻」
      ]
    },
    { // 5 小女孩往左走一步，指著他屁股下面的紫色驢子；阿凡提低頭看，前面四隻回頭看
      bg: 'bg-wall.jpg',
      actors: [
        { id: 'dkHodja', pose: 'purpleAsk', x: 12, y: 95, h: 28 },
        { id: 'dkBlue', pose: 'stand', x: 32, y: 93, h: 28 },
        { id: 'dkGreen', pose: 'stand', x: 45.5, y: 92.5, h: 28 },
        { id: 'dkYellow', pose: 'stand', x: 59, y: 92, h: 28 },
        { id: 'dkRed', pose: 'stand', x: 72.5, y: 91.5, h: 28 },
        { id: 'dkGirl', pose: 'point', x: 91, y: 95, h: 26 }
      ],
      cues: [
        { l: 0, id: 'dkGirl', x: 87.5, dur: 0.8 },                      // 「大叔，」走一步
        { l: 0, at: 0.8, id: 'dkGirl', anim: 'hop' },                 // 「紫色的那一隻」
        { l: 0, at: 1.0, id: 'dkBlue', flip: true },                  // 前面四隻回頭看
        { l: 0, at: 1.2, id: 'dkGreen', flip: true },
        { l: 0, at: 1.4, id: 'dkYellow', flip: true },
        { l: 0, at: 1.6, id: 'dkRed', flip: true },
        { l: 0, at: 2.4, fx: 'sparkle', x: 11, y: 76 },               // 「在你的屁股下面！」
        { l: 1, at: 0.5, id: 'dkGirl', anim: 'nod' },                 // 「你坐在牠上面」
        { l: 1, at: 2.2, id: 'dkGirl', anim: 'nod' },                 // 「眼睛看不到牠」
        { l: 2, id: 'dkHodja', pose: 'purpleLook', anim: 'hop' },     // 「哎呀，」低頭看
        { l: 2, at: 1.2, id: 'dkHodja', anim: 'wiggle' },             // 「愛躲在我屁股下面」
        { l: 3, at: 0.4, id: 'dkHodja', anim: 'nod' },                // 「換一隻騎」
        { l: 3, at: 1.3, id: 'dkBlue', anim: 'hop' },                 // 「不讓牠躲！」
        { l: 3, at: 1.4, id: 'dkRed', anim: 'hop' }
      ]
    },
    { // 6 換騎最前面的紅色那隻，回頭點後面四隻（紫色排最後）；小女孩兩手遮嘴笑
      bg: 'bg-wall.jpg',
      actors: [
        { id: 'dkPurple', pose: 'stand', x: 11, y: 93, h: 28 },
        { id: 'dkBlue', pose: 'stand', x: 25, y: 92.5, h: 28 },
        { id: 'dkGreen', pose: 'stand', x: 39, y: 92, h: 28 },
        { id: 'dkYellow', pose: 'stand', x: 53, y: 91.5, h: 28 },
        { id: 'dkHodja', pose: 'redBack', x: 71, y: 95, h: 28 },
        { id: 'dkGirl', pose: 'cover', x: 91, y: 95, h: 26 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'dkHodja', anim: 'hop' },                // 「騎上紅色毯子的那一隻」
        { l: 0, at: 2.4, id: 'dkHodja', anim: 'nod' },                // 「回頭再點」
        { l: 1, id: 'dkPurple', anim: 'hop' },                        // 「紫色的回來了！」
        { l: 1, at: 0.1, fx: 'sparkle', id: 'dkPurple' },
        { l: 1, at: 1.2, id: 'dkHodja', anim: 'wiggle' },             // 「咦？」
        { l: 1, at: 2.3, id: 'dkHodja', anim: 'nod' },                // 「又是四隻？」
        { l: 2, id: 'dkGirl', anim: 'wiggle' },                       // 「猜一猜」
        { l: 2, at: 1.4, fx: 'sparkle', x: 70, y: 78 }                // 「少的是哪一隻」
      ]
    },
    { // 7 小女孩指著他坐的紅色驢子；阿凡提拍頭巾哈哈大笑
      bg: 'bg-wall.jpg',
      actors: [
        { id: 'dkPurple', pose: 'stand', x: 11, y: 93, h: 28 },
        { id: 'dkBlue', pose: 'stand', x: 25, y: 92.5, h: 28 },
        { id: 'dkGreen', pose: 'stand', x: 39, y: 92, h: 28 },
        { id: 'dkYellow', pose: 'stand', x: 53, y: 91.5, h: 28 },
        { id: 'dkHodja', pose: 'redBack', x: 71, y: 95, h: 28 },
        { id: 'dkGirl', pose: 'point', x: 91, y: 95, h: 26 }
      ],
      cues: [
        { l: 0, id: 'dkGirl', anim: 'hop' },                          // 「這次少的是」
        { l: 0, at: 1.4, fx: 'sparkle', x: 70, y: 78 },               // 「紅色的！」
        { l: 1, at: 1.2, id: 'dkGirl', anim: 'nod' },                 // 「坐在紅色的上面」
        { l: 2, at: 0.2, id: 'dkGirl', anim: 'nod' },                 // 「你騎哪一隻」
        { l: 2, at: 1.4, id: 'dkGirl', anim: 'nod' },                 // 「就少算哪一隻」
        { l: 3, id: 'dkHodja', pose: 'redLaugh', anim: 'hop' },       // 「哈！」
        { l: 3, at: 1.3, id: 'dkHodja', anim: 'wiggle' },             // 「忘了算我騎的這一隻」
        { l: 3, at: 1.4, fx: 'notes', id: 'dkHodja' }
      ]
    },
    { // 8 黃土路：小女孩像小老師教他；阿凡提先拍拍自己坐的紅色那隻，再回頭點，五隻都在
      bg: 'bg-road.jpg',
      actors: [
        { id: 'dkPurple', pose: 'stand', x: 11, y: 93, h: 28 },
        { id: 'dkBlue', pose: 'stand', x: 25, y: 92.5, h: 28 },
        { id: 'dkGreen', pose: 'stand', x: 39, y: 92, h: 28 },
        { id: 'dkYellow', pose: 'stand', x: 53, y: 91.5, h: 28 },
        { id: 'dkHodja', pose: 'redPat', x: 71, y: 95, h: 28 },
        { id: 'dkGirl', pose: 'teach', x: 93, y: 95, h: 26 }
      ],
      cues: [
        { l: 0, id: 'dkGirl', x: 91, dur: 0.6 },                      // 「站在地上點」
        { l: 0, at: 1.4, id: 'dkGirl', anim: 'nod' },                 // 「五隻都看得到」
        { l: 1, at: 0.7, id: 'dkGirl', anim: 'nod' },                 // 「騎在上面點」
        { l: 1, at: 1.6, id: 'dkGirl', anim: 'hop' },                 // 「先拍一拍」
        { l: 2, id: 'dkHodja', anim: 'wiggle' },                      // 「拍一拍，」
        { l: 2, at: 1.5, id: 'dkHodja', anim: 'hop' },                // 「這是第一隻！」
        { l: 2, at: 1.5, fx: 'sparkle', x: 72, y: 76 },
        { l: 2, at: 3.1, id: 'dkYellow', anim: 'hop' },               // 「第二隻」
        { l: 2, at: 4.7, id: 'dkGreen', anim: 'hop' },                // 「第三隻」
        { l: 3, at: 0.6, id: 'dkBlue', anim: 'hop' },                 // 「第四隻」
        { l: 3, at: 2.0, id: 'dkPurple', anim: 'hop' },               // 「第五隻」
        { l: 3, at: 3.0, id: 'dkHodja', anim: 'hop' },                // 「五隻，都在！」
        { l: 3, at: 3.1, fx: 'sparkle', x: 45, y: 52 }
      ]
    },
    { // 9 市場：又買了一隻小驢子（牽在紅色驢子右前方），阿凡提豎起一根手指出謎題；小女孩歪頭想
      bg: 'bg-market.jpg',
      actors: [
        { id: 'dkPurple', pose: 'stand', x: 9, y: 93, h: 28 },
        { id: 'dkBlue', pose: 'stand', x: 22.5, y: 92.5, h: 28 },
        { id: 'dkGreen', pose: 'stand', x: 36, y: 92, h: 28 },
        { id: 'dkYellow', pose: 'stand', x: 49.5, y: 91.5, h: 28 },
        { id: 'dkHodja', pose: 'redQuiz', x: 69, y: 95, h: 28 },
        { id: 'dkGirl', pose: 'think', x: 91, y: 95, h: 26 }
      ],
      cues: [
        { l: 0, at: 0.3, fx: 'sparkle', x: 50, y: 30 },               // 「到了市場」
        { l: 0, at: 2.4, id: 'dkHodja', anim: 'hop' },                // 「又買了一隻小驢子」
        { l: 0, at: 2.6, fx: 'hearts', x: 78, y: 75 },
        { l: 1, id: 'dkHodja', anim: 'nod' },                         // 「小妹妹，」
        { l: 1, at: 1.0, id: 'dkHodja', anim: 'wiggle' },             // 「換我考妳！」
        { l: 1, at: 1.8, id: 'dkGirl', anim: 'nod' },                 // 「我看得到幾隻？」
        { l: 2, at: 0.4, id: 'dkPurple', anim: 'hop' },               // 「原本五隻」
        { l: 2, at: 0.5, id: 'dkBlue', anim: 'hop' },
        { l: 2, at: 0.6, id: 'dkGreen', anim: 'hop' },
        { l: 2, at: 0.7, id: 'dkYellow', anim: 'hop' },
        { l: 2, at: 1.7, fx: 'sparkle', x: 79, y: 74 },               // 「又買了一隻」
        { l: 2, at: 2.5, id: 'dkHodja', anim: 'hop' },                // 「他騎著一隻」
        { l: 3, id: 'dkGirl', anim: 'wiggle' },                       // 「猜一猜」
        { l: 3, at: 1.3, id: 'dkGirl', anim: 'nod' }                  // 「看得到幾隻呢？」
      ]
    },
    { // 10 市場：小女孩一隻一隻點面前的五隻，再指他坐的紅色那隻；阿凡提拍拍驢子比大拇指，六隻都在
      bg: 'bg-market.jpg',
      actors: [
        { id: 'dkPurple', pose: 'stand', x: 8, y: 93, h: 28 },
        { id: 'dkBlue', pose: 'stand', x: 21, y: 92.5, h: 28 },
        { id: 'dkGreen', pose: 'stand', x: 34, y: 92, h: 28 },
        { id: 'dkYellow', pose: 'stand', x: 47, y: 91.5, h: 28 },
        { id: 'dkHodja', pose: 'redThumb', x: 64, y: 95, h: 28 },
        { id: 'dkBaby', pose: 'stand', x: 80, y: 94, h: 20 },
        { id: 'dkGirl', pose: 'count', x: 92, y: 95, h: 26 }
      ],
      cues: [
        { l: 0, id: 'dkPurple', anim: 'hop' },                        // 「五隻，」
        { l: 0, at: 0.15, id: 'dkBlue', anim: 'hop' },
        { l: 0, at: 0.3, id: 'dkGreen', anim: 'hop' },
        { l: 0, at: 0.45, id: 'dkYellow', anim: 'hop' },
        { l: 0, at: 0.6, id: 'dkBaby', anim: 'hop' },
        { l: 0, at: 1.0, id: 'dkHodja', anim: 'hop' },                // 「再加一隻」
        { l: 0, at: 1.1, fx: 'sparkle', x: 65, y: 76 },
        { l: 0, at: 2.1, fx: 'sparkle', x: 45, y: 52 },               // 「是六隻」
        { l: 1, at: 0.3, id: 'dkHodja', anim: 'nod' },                // 「你坐著一隻」
        { l: 1, at: 2.0, id: 'dkGirl', anim: 'hop' },                 // 「看得到五隻！」
        { l: 2, id: 'dkHodja', anim: 'hop' },                         // 「答對了！」
        { l: 2, at: 2.0, id: 'dkHodja', anim: 'wiggle' },             // 「我坐的這一隻」
        { l: 2, at: 3.0, fx: 'sparkle', x: 45, y: 52 },               // 「六隻，都在！」
        { l: 2, at: 3.9, id: 'dkBaby', anim: 'hop' }
      ]
    },
    { // 11 夕陽：阿凡提下來點六隻驢子，再點自己胸口說七隻、眨眼；小女孩笑彎腰；六隻驢子一起仰頭叫
      bg: 'bg-sunset.jpg',
      actors: [
        { id: 'dkBaby', pose: 'stand', x: 5.6, y: 85, h: 18 },
        { id: 'dkPurple', pose: 'stand', x: 13.8, y: 84.5, h: 26 },
        { id: 'dkBlue', pose: 'stand', x: 24.2, y: 84, h: 26 },
        { id: 'dkGreen', pose: 'stand', x: 35.5, y: 83.5, h: 26 },
        { id: 'dkYellow', pose: 'stand', x: 47.2, y: 83, h: 26 },
        { id: 'dkRed', pose: 'stand', x: 59, y: 82.5, h: 26 },
        { id: 'dkBrayB', pose: 'bray', x: 16, y: 85, h: 26, hidden: true },
        { id: 'dkBrayA', pose: 'bray', x: 48, y: 83.5, h: 26, hidden: true },
        { id: 'dkHodja', pose: 'count', flip: true, x: 75, y: 97, h: 30 },
        { id: 'dkGirl', pose: 'laugh', x: 90, y: 96, h: 26 }
      ],
      cues: [
        { l: 0, id: 'dkBaby', anim: 'hop' },                          // 「六隻驢子」
        { l: 0, at: 0.12, id: 'dkPurple', anim: 'hop' },
        { l: 0, at: 0.24, id: 'dkBlue', anim: 'hop' },
        { l: 0, at: 0.36, id: 'dkGreen', anim: 'hop' },
        { l: 0, at: 0.48, id: 'dkYellow', anim: 'hop' },
        { l: 0, at: 0.6, id: 'dkRed', anim: 'hop' },
        { l: 0, at: 1.2, id: 'dkHodja', pose: 'wink', flip: false, anim: 'nod' },   // 「加上我」點自己胸口
        { l: 0, at: 1.9, id: 'dkHodja', anim: 'hop' },                // 「七隻！」
        { l: 0, at: 2.0, fx: 'sparkle', id: 'dkHodja' },
        { l: 1, id: 'dkGirl', anim: 'wiggle' },                       // 「大叔，」
        { l: 1, at: 1.0, id: 'dkGirl', anim: 'wiggle' },              // 「你不是驢子啦！」
        { l: 2, id: 'dkHodja', anim: 'hop' },                         // 「哈，我知道！」
        { l: 2, at: 2.2, id: 'dkHodja', anim: 'wiggle' },             // 「故意逗妳笑的！」
        { l: 2, at: 2.3, fx: 'hearts', x: 82, y: 55 },
        { l: 3, id: 'dkBaby', hide: true },                           // 「咿啊，咿啊！」六隻一起叫
        { l: 3, id: 'dkPurple', hide: true },
        { l: 3, id: 'dkBlue', hide: true },
        { l: 3, id: 'dkGreen', hide: true },
        { l: 3, id: 'dkYellow', hide: true },
        { l: 3, id: 'dkRed', hide: true },
        { l: 3, id: 'dkBrayA', show: true, anim: 'hop' },
        { l: 3, id: 'dkBrayB', show: true, anim: 'hop' },
        { l: 3, at: 0.1, fx: 'notes', x: 20, y: 55 },
        { l: 3, at: 0.6, id: 'dkBrayA', anim: 'hop' },
        { l: 3, at: 0.6, id: 'dkBrayB', anim: 'hop' },
        { l: 3, at: 0.7, fx: 'notes', x: 50, y: 53 },
        { l: 3, at: 2.2, id: 'dkHodja', anim: 'hop' },                // 「驢子也笑了」
        { l: 3, at: 2.2, id: 'dkGirl', anim: 'hop' }
      ]
    }
  ]
});
