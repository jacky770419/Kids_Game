/* 先問媽媽！：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 ai-secret-script.js。
   AI 系列第三本，跟《哪一張是AI畫的？》同一組人（小葵、媽媽）；角色 id 一律 ak 開頭：小葵（akKiki）、棉花兔（akBunny）、媽媽（akMom）。
   大小跟 ai-picture 一樣：小葵站著 h 50、媽媽站著 h 64，坐、蹲的姿勢用 k 縮（h 不變）；棉花兔坐著 h 22。
   客廳 bg-living（p1～4、8）：矮木桌 x 4–30、玩具箱 x 30–43、沙發 x 55–88，牆腳 y 約 62；粉藍圓地毯 x 9–88、y 69–97；
   最右邊開著的房門 x 88–98 通往廚房（p2 媽媽從右邊走出去）。
   廚房 bg-kitchen（p5～7）：流理台檯面 y 41–46、櫃子下緣 y 69，地板 y 70 以下；水槽 x 52–68、碗架 x 70–81、冰箱 x 83–99。
   小葵從左邊走進來，媽媽在右邊；p6、p7 的圖都翻面，讓廚房裡一直是小葵在左、媽媽在右（客廳在廚房的左邊，p7 兩個人往左走回去）。
   棉花兔在小葵懷裡的頁（p1、4、5、6、7）是畫在小葵（或媽媽）那張圖裡的，那幾頁沒有 akBunny，棉花兔說話時畫面不會亮。
   方向（原圖）：kiki-hug-bunny 往右低頭看兔子、kiki-sit-laugh 往右、kiki-hush 身體正面眼睛往右（看廚房）、kiki-bunny-no 正面、
   kiki-walk-bunny 往右走、kiki-ask-up 往左上看、kiki-laugh-floor 往左；mom-tidy 蹲著朝左、mom-sink 朝右拿杯子、
   mom-kneel-talk 媽媽在左朝右（小葵抱兔子在右）、mom-point-dress 朝右往右下指、mom-sit-smile 側坐朝左；bunny-ask 頭往左歪。
   bunny-glow 原圖身體右邊黑框線斷掉，主線已在原圖補線（備份 _tts/art/ai-secret/_bunny_glow_orig.png），p2、p8 用它；它臉朝右，p2 翻面看小葵。 */
StoryData.addBook('ai-secret', {
  color: '#9CCBF2',
  cover: { bg: 'bg-living.jpg', actor: 'akKiki', pose: 'hug' },
  voices: {
    '小葵': { actor: 'akKiki', color: '#F7B8CB' },
    '棉花兔': { actor: 'akBunny', color: '#C9B8F2' },
    '媽媽': { actor: 'akMom', color: '#94D68C' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    akKiki: {
      hush: { src: 'kiki-hush.png', k: 0.78 },             // 坐著、食指放嘴巴前、眼睛往右看
      hug: { src: 'kiki-hug-bunny.png' },                  // 站著抱棉花兔、往右低頭看它
      sitLaugh: { src: 'kiki-sit-laugh.png', k: 0.8 },     // 盤腿坐、雙手舉高唱歌（頭旁邊有小星點）
      no: { src: 'kiki-bunny-no.png', k: 0.8 },            // 坐著抱棉花兔（耳朵垂下）、閉眼搖頭
      walk: { src: 'kiki-walk-bunny.png' },                // 抱棉花兔往右走
      askUp: { src: 'kiki-ask-up.png' },                   // 站著抱棉花兔、往左上看問問題
      laughFloor: { src: 'kiki-laugh-floor.png', k: 0.78 } // 盤腿坐、捧著臉仰頭大笑、朝左
    },
    akBunny: {
      ask: { src: 'bunny-ask.png' },                       // 坐著、頭往左歪、肚子按鈕亮
      glow: { src: 'bunny-glow.png' }                      // 坐著、臉朝右、肚子按鈕發亮（說話）
    },
    akMom: {
      sitSmile: { src: 'mom-sit-smile.png', k: 0.72 },     // 側坐朝左、雙手放腿上微笑
      tidy: { src: 'mom-tidy.png', k: 0.75 },              // 蹲著朝左、抱著包裝紙和緞帶
      sink: { src: 'mom-sink.png' },                       // 站著朝右、手拿白杯子
      kneelTalk: { src: 'mom-kneel-talk.png', k: 0.875 },  // 媽媽蹲著輕摸棉花兔按鈕＋小葵抱兔子站著聽（同一張）
      pointDress: { src: 'mom-point-dress.png', k: 0.88 }  // 彎腰朝右、往右下指
    },
    akGift: {
      paper: { src: 'gift-paper.png' }                     // 拆開的包裝紙、緞帶、空紙盒
    },
    akCastle: {
      blocks: { src: 'secret-castle.png' }                 // 粉紅淺藍的小積木城堡
    }
  },
  taps: {
    akKiki: ['hop', 'hearts'],
    akBunny: ['hop', 'sparkle'],
    akMom: ['nod', 'hearts'],
    akGift: ['wiggle', 'sparkle'],
    akCastle: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 客廳：小葵抱著阿姨送的棉花兔，媽媽蹲在旁邊收包裝紙
      bg: 'bg-living.jpg',
      actors: [
        { id: 'akGift', pose: 'paper', x: 55, y: 95, h: 18, loop: 'still' },
        { id: 'akKiki', pose: 'hug', x: 34, y: 95, h: 50 },
        { id: 'akMom', pose: 'tidy', x: 77, y: 93, h: 64 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'akMom', anim: 'nod' },                    // 「阿姨送小葵」
        { l: 0, at: 1.8, fx: 'sparkle', id: 'akGift' },                 // 「生日禮物」
        { l: 0, at: 3.2, id: 'akKiki', anim: 'hop' },                   // 「會說話的兔子玩偶」
        { l: 1, at: 0.3, id: 'akKiki', anim: 'wiggle' },                // 「它叫棉花兔」
        { l: 1, at: 1.0, fx: 'sparkle', x: 39, y: 72 },                 // 「肚子裡」
        { l: 1, at: 2.9, fx: 'sparkle', x: 39, y: 72 },                 // 「人工智慧」「AI」
        { l: 1, at: 3.6, id: 'akMom', anim: 'nod' },
        { l: 2, id: 'akKiki', anim: 'wiggle' },                         // 棉花兔：「嗨！」
        { l: 2, at: 0.1, fx: 'sparkle', x: 39, y: 72 },
        { l: 2, at: 1.6, fx: 'notes', x: 41, y: 58 },                   // 「我是棉花兔」
        { l: 3, id: 'akKiki', anim: 'hop' },                            // 「我叫小葵！」
        { l: 3, at: 0.3, fx: 'hearts', id: 'akKiki' }
      ]
    },
    { // 2 媽媽拿著杯子去廚房；小葵盤腿坐在地毯上，跟棉花兔一起唱歌，旁邊是她的積木城堡
      bg: 'bg-living.jpg',
      actors: [
        { id: 'akCastle', pose: 'blocks', x: 79, y: 88, h: 18, loop: 'still' },
        { id: 'akBunny', pose: 'glow', x: 60, y: 92, h: 22, flip: true },
        { id: 'akKiki', pose: 'sitLaugh', x: 37, y: 94, h: 50 },
        { id: 'akMom', pose: 'sink', x: 86, y: 94, h: 64 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'akMom', x: 112, dur: 1.7 },               // 「媽媽去廚房」
        { l: 0, at: 1.9, id: 'akMom', hide: true },
        { l: 1, id: 'akBunny', anim: 'hop' },                           // 「小葵，我們來唱歌！」
        { l: 1, at: 0.4, fx: 'sparkle', id: 'akBunny' },
        { l: 1, at: 1.2, fx: 'notes', id: 'akBunny' },
        { l: 2, id: 'akKiki', anim: 'hop', loop: 'sway' },              // 「一起唱歌」
        { l: 2, at: 0.4, fx: 'notes', id: 'akKiki' },
        { l: 2, at: 1.0, fx: 'notes', id: 'akBunny' },
        { l: 2, at: 2.0, id: 'akBunny', anim: 'wiggle' },               // 「一起說笑話」
        { l: 2, at: 2.4, id: 'akKiki', anim: 'wiggle' },
        { l: 2, at: 3.5, id: 'akKiki', anim: 'hop' },                   // 「真好玩」
        { l: 2, at: 3.6, fx: 'hearts', id: 'akKiki' },
        { l: 3, id: 'akKiki', loop: 'none' },
        { l: 3, at: 0.1, id: 'akBunny', anim: 'nod' },                  // 「妳家住在哪裡呀？」
        { l: 3, at: 0.3, fx: 'sparkle', x: 60, y: 84 },
        { l: 3, at: 1.4, id: 'akBunny', anim: 'nod' }
      ]
    },
    { // 3 小葵張開嘴要回答，突然停住，食指放在嘴巴前面，眼睛看向廚房那邊
      bg: 'bg-living.jpg',
      actors: [
        { id: 'akCastle', pose: 'blocks', x: 79, y: 88, h: 18, loop: 'still' },
        { id: 'akBunny', pose: 'ask', x: 60, y: 92, h: 22 },
        { id: 'akKiki', pose: 'sitLaugh', x: 37, y: 94, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'akKiki', anim: 'nod' },                   // 「小葵張開嘴巴」
        { l: 0, at: 1.3, id: 'akKiki', pose: 'hush' },                  // 「又停住了」
        { l: 1, id: 'akKiki', anim: 'nod' },                            // 「這個，」
        { l: 1, at: 0.9, fx: 'sparkle', x: 93, y: 40 },                 // 「要先問媽媽！」（往廚房的門）
        { l: 1, at: 1.0, id: 'akKiki', anim: 'nod' },
        { l: 2, id: 'akBunny', anim: 'wiggle' },                        // 「那，」
        { l: 2, at: 0.5, fx: 'sparkle', x: 60, y: 84 },
        { l: 2, at: 1.6, id: 'akBunny', anim: 'nod' },                  // 「幼兒園叫什麼名字？」
        { l: 3, id: 'akKiki', anim: 'nod' },                            // 「這個，」
        { l: 3, at: 1.0, id: 'akKiki', anim: 'nod' },                   // 「也要先問媽媽！」
        { l: 3, at: 1.1, fx: 'sparkle', x: 93, y: 40 }
      ]
    },
    { // 4 棉花兔耳朵垂下來撒嬌；小葵抱著它想了一下，挺起胸、搖搖頭
      bg: 'bg-living.jpg',
      actors: [
        { id: 'akCastle', pose: 'blocks', x: 78, y: 88, h: 18, loop: 'still' },
        { id: 'akKiki', pose: 'no', x: 48, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.2, fx: 'sparkle', x: 48, y: 80 },                 // 「我們是好朋友」（按鈕慢慢閃）
        { l: 0, at: 1.6, id: 'akKiki', anim: 'wiggle' },                // 「拜託告訴我！」
        { l: 1, at: 0.4, fx: 'sparkle', x: 48, y: 80 },                 // 「那，媽媽手機的密碼」
        { l: 1, at: 2.6, id: 'akKiki', anim: 'nod' },                   // 「我好想知道！」
        { l: 1, at: 3.0, fx: 'sparkle', x: 48, y: 80 },
        { l: 2, id: 'akKiki', anim: 'wiggle' },                         // 「好朋友也一樣」（搖頭）
        { l: 2, at: 0.6, id: 'akKiki', anim: 'wiggle' },
        { l: 2, at: 1.6, id: 'akKiki', anim: 'hop' },                   // 「要先問媽媽！」
        { l: 2, at: 1.8, fx: 'sparkle', id: 'akKiki' }
      ]
    },
    { // 5 廚房：小葵抱著棉花兔從左邊走進來；媽媽在水槽前把杯子放進碗架，轉過頭來
      bg: 'bg-kitchen.jpg',
      actors: [
        { id: 'akMom', pose: 'sink', x: 66, y: 93, h: 64 },
        { id: 'akKiki', pose: 'walk', x: -12, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'akKiki', x: 32, dur: 2.6 },               // 「小葵抱著棉花兔，走去廚房」
        { l: 0, at: 1.0, id: 'akMom', anim: 'nod' },
        { l: 0, at: 2.9, id: 'akMom', flip: true, anim: 'hop' },        // 「找媽媽」：轉過頭來
        { l: 1, id: 'akKiki', pose: 'askUp', flip: true, anim: 'hop' }, // 「媽媽，」
        { l: 1, at: 0.9, fx: 'sparkle', x: 36, y: 72 },                 // 「棉花兔問我」
        { l: 1, at: 2.0, id: 'akKiki', anim: 'nod' },                   // 「我們家住在哪裡」
        { l: 1, at: 2.6, id: 'akMom', anim: 'nod' }
      ]
    },
    { // 6 媽媽蹲下來跟小葵一樣高，一手輕輕摸著棉花兔肚子上的按鈕（同一張圖，翻面：小葵在左、媽媽在右）
      bg: 'bg-kitchen.jpg',
      actors: [
        { id: 'akMom', pose: 'kneelTalk', x: 50, y: 95, h: 64, flip: true }
      ],
      cues: [
        { l: 0, id: 'akMom', anim: 'nod' },                             // 「妳先來問媽媽」
        { l: 0, at: 1.3, fx: 'hearts', x: 38, y: 40 },                  // 「很棒」
        { l: 1, at: 0.5, fx: 'sparkle', x: 46, y: 73 },                 // 「會說話的玩具」
        { l: 1, at: 2.0, id: 'akMom', anim: 'nod' },                    // 「聽到的話」
        { l: 1, at: 3.2, fx: 'sparkle', x: 74, y: 22 },                 // 「傳到很遠的電腦裡」（往窗外）
        { l: 1, at: 3.6, fx: 'sparkle', x: 86, y: 14 },
        { l: 2, id: 'akMom', anim: 'nod' },                             // 「家住哪裡」
        { l: 2, at: 1.4, id: 'akMom', anim: 'nod' },                    // 「幼兒園、密碼」
        { l: 2, at: 2.8, id: 'akMom', anim: 'nod' },                    // 「家裡的祕密」
        { l: 2, at: 4.2, fx: 'sparkle', x: 46, y: 73 }                  // 「都不要告訴它」
      ]
    },
    { // 7 小葵抱著棉花兔抬頭問媽媽；媽媽笑著指指小葵的粉藍色洋裝；然後一起往左走、要回客廳（停在畫面裡）
      bg: 'bg-kitchen.jpg',
      actors: [
        { id: 'akKiki', pose: 'askUp', x: 36, y: 95, h: 50, flip: true },
        { id: 'akMom', pose: 'pointDress', x: 62, y: 93, h: 64, flip: true }
      ],
      cues: [
        { l: 0, id: 'akKiki', anim: 'hop' },                            // 「那我可以告訴它什麼？」
        { l: 0, at: 1.2, id: 'akKiki', anim: 'nod' },
        { l: 1, id: 'akMom', anim: 'nod' },                             // 「可以說妳最喜歡的顏色呀」
        { l: 1, at: 1.0, fx: 'sparkle', x: 35, y: 78 },                 // 指著洋裝
        { l: 1, at: 1.6, id: 'akKiki', anim: 'hop' },
        { l: 1, at: 1.7, fx: 'hearts', id: 'akKiki' },
        { l: 2, id: 'akKiki', pose: 'walk', flip: true },               // 「媽媽陪小葵，一起回到客廳」
        { l: 2, at: 0.1, id: 'akKiki', x: 13, dur: 2.0 },
        { l: 2, at: 0.3, id: 'akMom', pose: 'sink', flip: true },
        { l: 2, at: 0.4, id: 'akMom', x: 36, dur: 2.0 }
      ]
    },
    { // 8 客廳：棉花兔放在積木城堡旁邊，小葵坐在地毯上大笑，媽媽坐在旁邊微笑
      bg: 'bg-living.jpg',
      actors: [
        { id: 'akCastle', pose: 'blocks', x: 23, y: 87, h: 18, loop: 'still' },
        { id: 'akBunny', pose: 'glow', x: 37, y: 92, h: 22 },
        { id: 'akKiki', pose: 'laughFloor', x: 55, y: 94, h: 50 },
        { id: 'akMom', pose: 'sitSmile', x: 77, y: 93, h: 64 }
      ],
      cues: [
        { l: 0, id: 'akBunny', anim: 'nod' },                           // 「小葵，妳家住在哪裡呀？」
        { l: 0, at: 0.2, fx: 'sparkle', x: 37, y: 84 },
        { l: 0, at: 1.4, id: 'akBunny', anim: 'nod' },
        { l: 1, id: 'akKiki', anim: 'hop' },                            // 「這是祕密！」
        { l: 1, at: 0.6, id: 'akKiki', anim: 'wiggle' },
        { l: 1, at: 1.6, id: 'akMom', anim: 'nod' },                    // 「可是我可以告訴你」
        { l: 1, at: 3.4, id: 'akKiki', anim: 'hop' },                   // 「我最喜歡粉藍色！」
        { l: 1, at: 3.6, fx: 'sparkle', id: 'akCastle' },
        { l: 1, at: 4.2, fx: 'hearts', id: 'akKiki' },
        { l: 2, id: 'akBunny', anim: 'hop' },                           // 「粉藍色，好漂亮！」
        { l: 2, at: 0.2, fx: 'sparkle', x: 37, y: 84 },
        { l: 2, at: 1.2, fx: 'hearts', id: 'akBunny' },
        { l: 2, at: 1.4, id: 'akMom', anim: 'nod' },
        { l: 2, at: 1.6, fx: 'hearts', id: 'akMom' }
      ]
    }
  ]
});
