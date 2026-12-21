/* 桃太郎：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 momotaro-script.js。
   大小：桃太郎站著 h 40（第 4 頁一開始還小，邊說「一天比一天大」邊長到 40）、老爺爺 h 44、老奶奶 h 42、
   小狗 h 18～19、猴子 h 22、大紅鬼扛東西 h 58。taro-lift 木柴在頭上，用 k 放大讓人跟別的姿勢一樣高。
   合在一起的圖：elders-proud／elders-startle／elders-sendoff／hug-taro 算老爺爺的姿勢（mtGrandpa），老奶奶說話時加 nod；
   taro-oni-share 算桃太郎的姿勢（share，第 12 頁最後一句）；taro-pheasant 算山雞的姿勢（perch，第 9 頁山雞停到肩膀上後，
   桃太郎先藏起來）；tickle-scene 算大紅鬼的姿勢（tickle，第 11 頁，猴子和山雞都在圖裡）；boat-crew（桃太郎、小狗、猴子坐船）
   和 friends-jump（三個朋友一起跳）是 mtBoat、mtFriends，船上小狗、猴子說話時船跳一下。
   方向：grandpa-go、grandma-tub、grandma-reach、taro-lift、dog-run、monkey-vine、oni-carry 原圖朝左；其他朝右或正面。
   第 1 頁老爺爺翻面往右走上山，說「我上山囉」時轉回來朝左揮手；第 4、6 頁 taro-hips 翻面看左邊的爺爺奶奶；
   第 7 頁小狗從遠處小路跑過來（朝左），坐下時 dog-wag 翻面看桃太郎；第 9 頁山雞翻面往左飛下來，停到肩膀上時換 perch。
   背景：bg-house 院子 y 70–95；bg-room 矮桌桌面約 y 57（x 29–71）；bg-woods 橫樹枝 x 15–75、y 42–53；
   bg-river 右下大石頭 x 58–98、頂約 y 68；bg-sea 島 x 40–98、海面 y 60 以下；bg-castle 地板 y 52 以下；
   bg-village-dusk 左邊房子、地面 y 66 以下。
   第 11 頁沒有大紅鬼站著吼的姿勢（plan.json：只畫搔癢那一刻），整頁都用 tickle，吼的那句只抖一抖。
   角色 id 一律 mt 開頭。 */
StoryData.addBook('momotaro', {
  color: '#F7A8B8',
  cover: { bg: 'bg-house.jpg', actor: 'mtTaro', pose: 'depart' },
  voices: {
    '桃太郎': { actor: 'mtTaro', color: '#F7A8B8' },
    '老爺爺': { actor: 'mtGrandpa', color: '#D9AE7E' },
    '老奶奶': { actor: 'mtGrandma', color: '#8FB4EC' },
    '小狗': { actor: 'mtDog', color: '#FFE7A8' },
    '猴子': { actor: 'mtMonkey', color: '#FFD45C' },
    '山雞': { actor: 'mtPheasant', color: '#8EDB8A' },
    '大紅鬼': { actor: 'mtOni', color: '#FF8F80' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉，表情平常的放第一個
    mtTaro: {
      fist: { src: 'taro-fist.png' },                // 雙手握拳，往右前方看
      hips: { src: 'taro-hips.png' },                // 叉腰，往右看
      lift: { src: 'taro-lift.png', k: 1.3, left: true },  // 單手舉木柴，朝左前方
      depart: { src: 'taro-depart.png' },            // 背包袱、拿小白旗揮手，朝右
      offer: { src: 'taro-offer.png' },              // 雙手捧飯糰往右遞
      share: { src: 'taro-oni-share.png' }           // 連大紅鬼（在右邊、彎腰接飯糰）
    },
    mtGrandpa: {
      go: { src: 'grandpa-go.png', left: true },     // 背木頭背架、揮手，原圖朝左
      worry: { src: 'grandpa-worry.png' },
      proud: { src: 'elders-proud.png' },            // 連老奶奶（右邊），兩個都看右邊
      startle: { src: 'elders-startle.png' },        // 兩個嚇得往後坐，看右邊
      sendoff: { src: 'elders-sendoff.png' },        // 老奶奶往右遞布包袱、老爺爺揮手
      hug: { src: 'hug-taro.png' }                   // 兩個從兩邊抱住桃太郎
    },
    mtGrandma: {
      tub: { src: 'grandma-tub.png', left: true },   // 抱洗衣盆往左走
      reach: { src: 'grandma-reach.png', left: true }// 蹲著往左伸手撈
    },
    mtPeach: {
      float: { src: 'peach-float.png' },
      open: { src: 'peach-open.png' }                // 裂成兩半，小寶寶坐在中間揮手
    },
    mtDog: {
      bark: { src: 'dog-bark.png' },                 // 四腳站穩往右叫
      run: { src: 'dog-run.png', left: true },       // 往左跑
      wag: { src: 'dog-wag.png' }                    // 坐著抬頭往右上看
    },
    mtMonkey: {
      lookup: { src: 'monkey-lookup.png' },          // 手遮額頭往右上看
      vine: { src: 'monkey-vine.png', left: true }   // 坐著抓藤蔓、往左下聞
    },
    mtPheasant: {
      fly: { src: 'pheasant-fly.png' },              // 往右飛
      perch: { src: 'taro-pheasant.png' }            // 停在桃太郎肩膀上（連桃太郎）
    },
    mtOni: {
      carry: { src: 'oni-carry.png', left: true },   // 扛米袋、提雞籠、抱寶箱往左走，不好意思
      tickle: { src: 'tickle-scene.png' }            // 躺著被搔癢大笑（連猴子在右、山雞在左上）
    },
    mtVillagers: {
      sad: { src: 'villagers-sad.png' },             // 三個村民，阿姨往右指
      cheer: { src: 'villagers-cheer.png' }
    },
    mtBoat: {
      crew: { src: 'boat-crew.png' }                 // 小船船頭朝右：猴子船尾、桃太郎划槳、小狗船頭
    },
    mtFriends: {
      jump: { src: 'friends-jump.png' }              // 小狗、猴子、山雞一起跳
    }
  },
  taps: {
    mtTaro: ['hop', 'sparkle'],
    mtGrandpa: ['nod', 'hearts'],
    mtGrandma: ['nod', 'hearts'],
    mtPeach: ['wiggle', 'sparkle'],
    mtDog: ['hop', 'hearts'],
    mtMonkey: ['hop', 'notes'],
    mtPheasant: ['hop', 'sparkle'],
    mtOni: ['wiggle', 'hearts'],
    mtVillagers: ['hop', 'hearts'],
    mtBoat: ['wiggle', 'sparkle'],
    mtFriends: ['hop', 'sparkle']
  },
  pages: [
    { // 1 早上的小房子：老爺爺往右上山、老奶奶抱洗衣盆往左去河邊
      bg: 'bg-house.jpg',
      actors: [
        { id: 'mtGrandma', pose: 'tub', x: 36, y: 90, h: 42 },
        { id: 'mtGrandpa', pose: 'go', x: 56, y: 88, h: 44, flip: true }
      ],
      cues: [
        { l: 0, at: 1.9, id: 'mtGrandpa', anim: 'nod' },                   // 「老爺爺」
        { l: 0, at: 2.8, id: 'mtGrandma', anim: 'nod' },                   // 「老奶奶」
        { l: 1, at: 0.4, id: 'mtGrandpa', x: 80, y: 79, h: 39, dur: 1.6 }, // 「上山砍柴」
        { l: 1, at: 1.8, id: 'mtGrandma', x: 20, y: 92, dur: 1.4 },        // 「到河邊洗衣服」
        { l: 2, id: 'mtGrandpa', flip: false, anim: 'hop' },               // 轉回來揮手「我上山囉！」
        { l: 3, id: 'mtGrandma', anim: 'hop' },                             // 「我去洗衣服囉！」
        { l: 3, at: 0.8, id: 'mtGrandpa', anim: 'nod' }
      ]
    },
    { // 2 河邊：大桃子從上游漂過來，老奶奶蹲在大石頭上伸手撈
      bg: 'bg-river.jpg',
      actors: [
        { id: 'mtGrandma', pose: 'reach', x: 77, y: 75, h: 34 },
        { id: 'mtPeach', pose: 'float', x: 14, y: 46, h: 9, loop: 'float', hidden: true }
      ],
      cues: [
        { l: 0, at: 0.9, id: 'mtPeach', show: true },                      // 「河上漂來」
        { l: 0, at: 1.0, id: 'mtPeach', x: 42, y: 74, h: 24, dur: 2.2 },
        { l: 0, at: 2.6, fx: 'sparkle', x: 42, y: 58 },                    // 「好大的桃子」
        { l: 1, id: 'mtGrandma', anim: 'hop' },                             // 「哇！」
        { l: 1, at: 1.0, id: 'mtPeach', anim: 'wiggle' },
        { l: 2, id: 'mtGrandma', anim: 'nod' },                             // 「帶回家」
        { l: 3, at: 0.6, id: 'mtPeach', x: 63, y: 78, h: 22, dur: 1.0 },  // 「用力把桃子抱回家」
        { l: 3, at: 1.6, id: 'mtGrandma', anim: 'hop' },
        { l: 3, at: 1.7, fx: 'hearts', id: 'mtGrandma' }
      ]
    },
    { // 3 屋裡：桃子放在矮桌上，啪一聲打開，裡面坐著小寶寶；爺爺奶奶嚇得往後坐
      bg: 'bg-room.jpg',
      actors: [
        { id: 'mtPeach', pose: 'float', x: 50, y: 57, h: 24 },
        { id: 'mtGrandpa', pose: 'proud', x: 16, y: 92, h: 44 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'mtGrandpa', anim: 'nod' },                   // 「拿起刀子」
        { l: 0, at: 1.9, id: 'mtPeach', anim: 'wiggle' },                  // 「正要切」
        { l: 1, id: 'mtPeach', pose: 'open', h: 30, anim: 'hop' },         // 「啪！」
        { l: 1, at: 0.05, fx: 'sparkle', x: 50, y: 40 },
        { l: 1, at: 0.1, id: 'mtGrandpa', pose: 'startle', x: 17, y: 94, h: 32, dur: 0.2, anim: 'hop' },
        { l: 2, at: 1.3, fx: 'hearts', id: 'mtPeach' },                    // 「可愛的小寶寶」
        { l: 2, at: 1.4, id: 'mtPeach', anim: 'nod' },
        { l: 3, at: 1.0, id: 'mtGrandpa', anim: 'nod' },                   // 「就叫你」
        { l: 3, at: 1.8, fx: 'sparkle', id: 'mtPeach' },                   // 「桃太郎吧！」
        { l: 3, at: 1.9, id: 'mtPeach', anim: 'hop' }
      ]
    },
    { // 4 幾年後的院子：桃太郎一天天長大，一隻手舉起大綑木柴；爺爺奶奶在左邊看著好驕傲
      bg: 'bg-house.jpg',
      actors: [
        { id: 'mtGrandpa', pose: 'proud', x: 28, y: 93, h: 44 },
        { id: 'mtTaro', pose: 'hips', x: 66, y: 92, h: 30, flip: true }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'mtTaro', anim: 'nod' },                      // 「吃好多飯」
        { l: 0, at: 1.8, id: 'mtTaro', h: 35, dur: 0.8 },                  // 「一天」
        { l: 0, at: 2.9, id: 'mtTaro', h: 40, dur: 0.8 },                  // 「比一天大」
        { l: 1, at: 0.1, id: 'mtTaro', pose: 'lift', flip: false, anim: 'hop' }, // 「力氣好大」
        { l: 1, at: 0.9, fx: 'sparkle', id: 'mtTaro' },
        { l: 2, id: 'mtGrandpa', anim: 'nod' },                             // 老奶奶「我們的桃太郎」
        { l: 2, at: 1.4, id: 'mtGrandpa', anim: 'hop' },                   // 「真能幹！」
        { l: 2, at: 1.5, fx: 'hearts', x: 33, y: 52 },
        { l: 3, id: 'mtTaro', anim: 'hop' },                                // 「我來幫忙搬木柴！」
        { l: 3, at: 1.2, id: 'mtTaro', anim: 'nod' }
      ]
    },
    { // 5 海邊村子：米桶倒了、雞籠空了，村民好難過，阿姨指著海上的鬼島；老爺爺擔心，桃太郎握拳
      bg: 'bg-village.jpg',
      actors: [
        { id: 'mtVillagers', pose: 'sad', x: 38, y: 88, h: 42 },
        { id: 'mtGrandpa', pose: 'worry', x: 63, y: 92, h: 44 },
        { id: 'mtTaro', pose: 'fist', x: 79, y: 92, h: 40 }
      ],
      cues: [
        { l: 0, at: 1.0, fx: 'sparkle', x: 89, y: 30 },                    // 「鬼島」
        { l: 0, at: 2.1, id: 'mtVillagers', anim: 'wiggle' },              // 「跑來村子」
        { l: 1, at: 1.0, fx: 'sparkle', x: 9, y: 76 },                     // 「米」
        { l: 1, at: 1.5, fx: 'sparkle', x: 14, y: 60 },                    // 「雞」
        { l: 2, id: 'mtVillagers', anim: 'nod' },                           // 「都好難過」
        { l: 2, at: 1.3, id: 'mtVillagers', anim: 'wiggle' },
        { l: 3, at: 0.4, id: 'mtGrandpa', anim: 'wiggle' },                // 「鬼島好遠」
        { l: 4, id: 'mtTaro', anim: 'hop' },                                // 「我要去鬼島」
        { l: 4, at: 1.0, fx: 'sparkle', id: 'mtTaro' }
      ]
    },
    { // 6 早上門口：奶奶遞飯糰包袱、爺爺叮嚀；桃太郎背起包袱、拿小白旗，往右邊小路出發
      bg: 'bg-house.jpg',
      actors: [
        { id: 'mtGrandpa', pose: 'sendoff', x: 33, y: 92, h: 44 },
        { id: 'mtTaro', pose: 'hips', x: 64, y: 91, h: 40, flip: true }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'mtGrandpa', anim: 'nod' },                   // 奶奶「帶著飯糰」
        { l: 0, at: 2.6, id: 'mtTaro', pose: 'depart', anim: 'hop' },      // 背起包袱（還朝左）
        { l: 1, at: 0.3, id: 'mtGrandpa', anim: 'nod' },                   // 「路上小心喔！」
        { l: 2, id: 'mtTaro', anim: 'hop' },                                // 「謝謝爺爺、奶奶！」
        { l: 2, at: 0.6, fx: 'hearts', id: 'mtGrandpa' },
        { l: 2, at: 1.4, id: 'mtTaro', flip: false, x: 84, y: 79, h: 35, dur: 1.4 } // 「我出發了！」
      ]
    },
    { // 7 稻田小路：白色小狗從遠遠的小路跑過來，桃太郎請牠吃飯糰
      bg: 'bg-ricefield.jpg',
      actors: [
        { id: 'mtTaro', pose: 'depart', x: 30, y: 93, h: 40 },
        { id: 'mtDog', pose: 'run', x: 80, y: 62, h: 9, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.4, id: 'mtDog', show: true },                        // 「跑來一隻白色小狗」
        { l: 0, at: 1.5, id: 'mtDog', x: 54, y: 93, h: 19, dur: 1.6 },
        { l: 1, id: 'mtDog', pose: 'wag', flip: true, anim: 'hop' },       // 「汪汪！」坐下看桃太郎
        { l: 1, at: 1.4, id: 'mtTaro', anim: 'nod' },
        { l: 2, at: 1.3, id: 'mtTaro', pose: 'offer', anim: 'nod' },       // 「請你吃飯糰！」
        { l: 3, id: 'mtDog', anim: 'hop' },                                 // 「真好吃！」
        { l: 3, at: 0.4, fx: 'hearts', id: 'mtDog' },
        { l: 3, at: 1.2, id: 'mtDog', anim: 'hop' }                        // 「我跟你一起去！」
      ]
    },
    { // 8 樹林：猴子坐在橫樹枝上抓藤蔓聞香味，桃太郎遞飯糰，小狗在旁邊抬頭看
      bg: 'bg-woods.jpg',
      actors: [
        { id: 'mtMonkey', pose: 'vine', x: 46, y: 50, h: 22 },
        { id: 'mtTaro', pose: 'offer', x: 22, y: 93, h: 40 },
        { id: 'mtDog', pose: 'wag', x: 37, y: 95, h: 17 }
      ],
      cues: [
        { l: 0, at: 2.2, id: 'mtMonkey', anim: 'hop' },                    // 「一隻猴子」
        { l: 1, at: 0.4, fx: 'sparkle', x: 36, y: 46 },                    // 「好香喔！」
        { l: 2, at: 0.7, id: 'mtTaro', anim: 'nod' },                      // 「也送牠」
        { l: 2, at: 1.4, fx: 'sparkle', x: 32, y: 60 },                    // 「飯糰」
        { l: 3, id: 'mtMonkey', anim: 'hop' },                              // 「謝謝！」
        { l: 3, at: 1.0, id: 'mtMonkey', anim: 'wiggle' },                 // 「我會爬樹」
        { l: 3, at: 1.8, id: 'mtDog', anim: 'hop' }                        // 「我也去！」
      ]
    },
    { // 9 山坡：山雞從右上飛下來，小狗和猴子抬頭看；山雞停到桃太郎肩膀上要飯糰
      bg: 'bg-hill.jpg',
      actors: [
        { id: 'mtTaro', pose: 'hips', x: 28, y: 93, h: 40 },
        { id: 'mtDog', pose: 'wag', x: 48, y: 94, h: 18 },
        { id: 'mtMonkey', pose: 'lookup', x: 63, y: 93, h: 22 },
        { id: 'mtPheasant', pose: 'fly', x: 104, y: 14, h: 18, flip: true, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.1, id: 'mtPheasant', x: 80, y: 30, dur: 1.6 },       // 「飛來一隻山雞」
        { l: 0, at: 1.8, id: 'mtMonkey', anim: 'hop' },
        { l: 0, at: 2.2, fx: 'sparkle', x: 78, y: 26 },                    // 「尾巴好漂亮」
        { l: 1, id: 'mtPheasant', x: 34, y: 54, h: 15, dur: 0.8 },         // 飛到桃太郎肩膀上
        { l: 1, at: 0.8, id: 'mtTaro', hide: true },
        { l: 1, at: 0.8, id: 'mtPheasant', pose: 'perch', flip: false, loop: 'none', x: 28, y: 93, h: 42, dur: 0.01 },
        { l: 1, at: 0.8, id: 'mtDog', flip: true },                        // 小狗、猴子轉過來看
        { l: 1, at: 0.8, id: 'mtMonkey', flip: true },
        { l: 2, id: 'mtPheasant', anim: 'nod' },                            // 桃太郎「好，請你吃飯糰！」
        { l: 2, at: 1.0, fx: 'sparkle', x: 31, y: 62 },
        { l: 3, id: 'mtPheasant', anim: 'hop' },                            // 「我會飛」
        { l: 4, at: 1.4, id: 'mtDog', anim: 'hop' },                       // 「三個好朋友了！」
        { l: 4, at: 1.6, id: 'mtMonkey', anim: 'hop' },
        { l: 4, at: 1.8, id: 'mtPheasant', anim: 'hop' },
        { l: 4, at: 1.9, fx: 'hearts', x: 46, y: 56 }
      ]
    },
    { // 10 大海：桃太郎划船、小狗站船頭、猴子坐船尾，山雞飛在前面指著鬼島的大門
      bg: 'bg-sea.jpg',
      waves: 88,
      actors: [
        { id: 'mtBoat', pose: 'crew', x: 10, y: 95, h: 40, loop: 'float' },
        { id: 'mtPheasant', pose: 'fly', x: 30, y: 40, h: 15, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'mtBoat', x: 28, dur: 3.2 },                  // 「划呀划」
        { l: 0, at: 0.3, id: 'mtPheasant', x: 52, y: 36, dur: 3.2 },
        { l: 1, id: 'mtPheasant', anim: 'hop' },                            // 「大門在那裡！」
        { l: 1, at: 0.2, fx: 'sparkle', x: 70, y: 48 },
        { l: 2, id: 'mtBoat', anim: 'hop' },                                // 小狗「汪汪！我們不怕！」
        { l: 3, id: 'mtBoat', anim: 'wiggle' },                             // 猴子「我爬上去」
        { l: 3, at: 1.6, fx: 'sparkle', x: 70, y: 48 }                     // 「開門」
      ]
    },
    { // 11 城堡大廳：大紅鬼被猴子搔腳底、山雞搔鼻子，笑到打滾；桃太郎叉腰、小狗汪汪叫
      bg: 'bg-castle.jpg',
      actors: [
        { id: 'mtOni', pose: 'tickle', x: 63, y: 96, h: 56, loop: 'still' },
        { id: 'mtTaro', pose: 'hips', x: 17, y: 94, h: 40 },
        { id: 'mtDog', pose: 'bark', x: 32, y: 95, h: 19 }
      ],
      cues: [
        { l: 0, id: 'mtOni', anim: 'wiggle' },                              // 「吼！」
        { l: 0, at: 0.8, id: 'mtOni', anim: 'wiggle' },                    // 「是誰來了？」
        { l: 1, at: 0.2, id: 'mtDog', anim: 'hop' },                       // 「大紅鬼！」
        { l: 1, at: 1.4, id: 'mtTaro', anim: 'nod' },                      // 「送回去」
        { l: 2, at: 1.0, id: 'mtOni', loop: 'sway' },                      // 「衝過去」
        { l: 2, at: 1.7, id: 'mtOni', anim: 'wiggle' },                    // 「搔他的癢」
        { l: 2, at: 1.7, fx: 'sparkle', x: 79, y: 74 },
        { l: 3, id: 'mtOni', anim: 'hop' },                                 // 「哈哈！」
        { l: 3, at: 0.3, fx: 'sparkle', x: 52, y: 60 },
        { l: 3, at: 1.2, id: 'mtOni', anim: 'wiggle' },                    // 「我輸了！」
        { l: 3, at: 1.5, id: 'mtDog', anim: 'hop' }
      ]
    },
    { // 12 傍晚村子：大紅鬼扛著東西回來道歉，村民歡呼，爺爺奶奶抱住桃太郎，最後桃太郎請大紅鬼吃飯糰
      bg: 'bg-village-dusk.jpg',
      actors: [
        { id: 'mtVillagers', pose: 'sad', x: 14, y: 76, h: 31 },
        { id: 'mtGrandpa', pose: 'proud', x: 33, y: 96, h: 42 },
        { id: 'mtTaro', pose: 'hips', x: 52, y: 95, h: 38 },
        { id: 'mtFriends', pose: 'jump', x: 52, y: 57, h: 27, loop: 'float', hidden: true },
        { id: 'mtOni', pose: 'carry', x: 112, y: 92, h: 58 }
      ],
      cues: [
        { l: 0, id: 'mtOni', x: 79, dur: 1.4 },                             // 扛著東西走進來
        { l: 0, at: 1.1, id: 'mtOni', anim: 'nod' },                       // 「拿別人的東西」
        { l: 0, at: 2.6, id: 'mtOni', anim: 'nod' },                       // 「是不對的」
        { l: 1, at: 1.3, id: 'mtVillagers', pose: 'cheer', anim: 'hop' },  // 「送回村子了」
        { l: 1, at: 1.4, id: 'mtFriends', show: true, anim: 'hop' },
        { l: 1, at: 1.6, fx: 'sparkle', x: 79, y: 52 },
        { l: 2, id: 'mtTaro', hide: true },                                 // 奶奶「你回來了！」抱住
        { l: 2, id: 'mtGrandpa', pose: 'hug', x: 38, h: 44, dur: 0.3, anim: 'hop' },
        { l: 2, at: 0.6, fx: 'hearts', id: 'mtGrandpa' },
        { l: 3, id: 'mtGrandpa', anim: 'nod' },                             // 爺爺「你真勇敢！」
        { l: 3, at: 1.3, fx: 'hearts', id: 'mtGrandpa' },
        { l: 4, id: 'mtGrandpa', pose: 'proud', x: 31, h: 42, dur: 0.3 },   // 「大家一起來吃飯糰吧！」
        { l: 4, id: 'mtOni', hide: true },
        { l: 4, id: 'mtTaro', show: true, pose: 'share', x: 67, y: 95, h: 64, dur: 0.01 },
        { l: 4, at: 0.6, fx: 'hearts', x: 62, y: 52 },
        { l: 4, at: 0.9, id: 'mtFriends', anim: 'hop' },
        { l: 4, at: 1.0, id: 'mtVillagers', anim: 'hop' }
      ]
    }
  ]
});
