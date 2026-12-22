/* 狐狸和葡萄：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 fox-grapes-script.js。
   狐狸（fgFox）沿用《薑餅人》的橘狐狸（綠色毛線圍巾），fox-sit-sad 直接沿用；小黃鳥（fgBird）、小松鼠（fgSquirrel，紅蝴蝶結）這本新畫。
   角色 id 一律 fg 開頭。大小（站姿 h）：狐狸 42、小松鼠 27、小鳥 14。
   合在一起的圖：pat-pair（第 8 頁小松鼠拍拍狐狸）、friends-feast（第 8 頁三個一起吃）都算狐狸的姿勢。
   方向：狐狸 hot／want／proud／jump／notcount／bump／taste 朝右（want、jump 往右上看）；hmph 頭撇向左（第 3 頁 flip 成撇向右、背對小鳥）；
   sit-sad 原圖朝左（第 4 頁 flip 朝右，吐的氣在右邊）；peek-back 身體往左走、頭回頭看右上；shock 朝右上；refuse、shy 正面；
   小鳥 giggle／offer 朝右（offer 往右伸翅膀）、flap 正面、fly 往右飛；小松鼠 climb 頭朝上、eat 朝左下、give 朝左遞葡萄。
   背景：bg-trellis 最大那串葡萄 x 55–66、y 12–31；左邊矮籬笆 x 0–35，最上面那根橫木 y 60.5（小鳥站 x 18、腳 y 61.5）；
   右邊纏藤木柱 x 80–87；棚架橫樑 y 7–12、18.5–21、24.5–27（小松鼠 eat 坐在柱子右邊最下面那根橫樑 x 93、y 26.5）；草地 y 69 以下。
   bg-orchard 棚架在右（x 46–94），左邊小路和籬笆，狐狸從左邊走進來；bg-sunset 籬笆 x 0–25，葉子桌布 x 16–80、y 71–97，柱子 x 86–93。 */
StoryData.addBook('fox-grapes', {
  color: '#B892E8',
  cover: { bg: 'bg-trellis.jpg', actor: 'fgFox', pose: 'want' },
  voices: {
    '狐狸': { actor: 'fgFox', color: '#FF9F5A' },
    '小鳥': { actor: 'fgBird', color: '#FFD84D' },
    '小松鼠': { actor: 'fgSquirrel', color: '#C9A27E' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉，單獨一隻、臉清楚的放第一個
    fgFox: {
      proud: { src: 'fox-proud.png' },             // 拍胸口叉腰、得意，朝右
      hot: { src: 'fox-hot.png' },                 // 往右走、吐舌頭擦汗
      want: { src: 'fox-want.png' },               // 往右上看、星星眼流口水
      jump: { src: 'fox-jump.png' },               // 往右上跳、前爪伸直
      notcount: { src: 'fox-notcount.png' },       // 跺腳揮手「不算不算」，朝右
      bump: { src: 'fox-bump.png' },               // 跌坐、眼睛轉圈、頭上繞星星
      hmph: { src: 'fox-hmph.png' },               // 抱胸、鼻子抬高、頭撇向左
      sad: { src: 'fox-sit-sad.png' },             // 坐著喘氣（沿用薑餅人），原圖朝左
      peek: { src: 'fox-peek-back.png' },          // 往左走、回頭偷瞄右上
      shock: { src: 'fox-shock.png' },             // 耳朵豎直、嘴巴 O 形，往右上看
      refuse: { src: 'fox-refuse.png' },           // 抱胸、眼睛看旁邊、肚子咕嚕
      taste: { src: 'fox-taste.png' },             // 吃一顆葡萄、眼睛發亮
      shy: { src: 'fox-shy.png' },                 // 低頭臉紅、手指碰來碰去
      pat: { src: 'pat-pair.png' },                // 小松鼠拍拍狐狸，狐狸抓耳朵笑（兩個一張圖）
      feast: { src: 'friends-feast.png' }          // 三個坐著一起吃葡萄（三個一張圖）
    },
    fgBird: {
      offer: { src: 'bird-offer.png' },            // 歪頭往右伸翅膀（要幫忙）
      giggle: { src: 'bird-giggle.png' },          // 翅膀遮嘴偷笑
      flap: { src: 'bird-flap.png' },              // 笑到翅膀亂拍
      fly: { src: 'bird-fly.png' }                 // 往右飛
    },
    fgSquirrel: {
      give: { src: 'squirrel-give.png' },          // 捧一串葡萄往左遞
      climb: { src: 'squirrel-climb.png' },        // 抱著柱子往上爬
      eat: { src: 'squirrel-eat.png' }             // 坐著抱兩串葡萄啃
    }
  },
  taps: {
    fgFox: ['hop', 'hearts'],
    fgBird: ['wiggle', 'notes'],
    fgSquirrel: ['hop', 'sparkle']
  },
  pages: [
    { // 1 果園遠景：狐狸熱得吐舌頭擦汗，從左邊小路走進來；抬頭看到棚架上的大串葡萄，眼睛發亮流口水
      bg: 'bg-orchard.jpg',
      actors: [
        { id: 'fgFox', pose: 'hot', x: -14, y: 94, h: 40 }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'sparkle', x: 85, y: 12 },                // 「夏天好熱」太陽
        { l: 0, at: 1.5, id: 'fgFox', x: 30, y: 95, h: 41, dur: 2.2 }, // 「狐狸走進果園」
        { l: 0, at: 2.4, fx: 'spout', id: 'fgFox' },                   // 擦汗
        { l: 1, at: 0.2, fx: 'sparkle', x: 82, y: 46 },                // 「棚架上」
        { l: 1, at: 1.4, fx: 'sparkle', x: 64, y: 56 },                // 「一大串紫葡萄」
        { l: 1, at: 1.9, id: 'fgFox', pose: 'want', h: 42 },           // 抬頭看到葡萄
        { l: 2, id: 'fgFox', anim: 'hop' },                            // 「哇！」
        { l: 2, at: 0.9, fx: 'sparkle', x: 82, y: 46 },                // 「又大又圓」
        { l: 2, at: 2.6, fx: 'hearts', id: 'fgFox' }                   // 「一定好甜！」
      ]
    },
    { // 2 葡萄棚架下：狐狸拍胸口吹牛，用力一跳，離最高那串葡萄還好遠；籬笆上的小鳥遮著嘴偷笑
      bg: 'bg-trellis.jpg',
      actors: [
        { id: 'fgBird', pose: 'giggle', x: 18, y: 61.5, h: 16 },
        { id: 'fgFox', pose: 'proud', x: 44, y: 95, h: 42 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'fgFox', anim: 'nod' },                   // 「我是森林裡」
        { l: 0, at: 1.2, fx: 'sparkle', id: 'fgFox' },                 // 「跳最高的狐狸」
        { l: 0, at: 2.3, id: 'fgFox', anim: 'hop' },                   // 「看我的！」
        { l: 1, at: 0.6, id: 'fgFox', pose: 'jump', x: 49, y: 81, h: 44, dur: 0.35 },  // 「用力一跳」
        { l: 1, at: 1.1, fx: 'sparkle', x: 60, y: 24 },                // 葡萄還在好高的地方
        { l: 1, at: 1.3, id: 'fgFox', y: 95, dur: 0.35 },              // 落地
        { l: 1, at: 1.9, id: 'fgFox', pose: 'notcount', x: 46, h: 41 },// 「哎呀，沒碰到！」
        { l: 2, at: 0.2, id: 'fgBird', anim: 'nod' },                  // 「籬笆上的小鳥」
        { l: 2, at: 1.2, id: 'fgBird', anim: 'wiggle' },               // 「笑了出來」
        { l: 3, id: 'fgBird', anim: 'hop' },                           // 「嘻！」
        { l: 3, at: 0.2, fx: 'notes', id: 'fgBird' },
        { l: 3, at: 1.0, id: 'fgBird', anim: 'wiggle' }                // 「好遠喔！」
      ]
    },
    { // 3 棚架下：狐狸跺腳「不算」，退後衝過來連跳三次，咚一聲跌坐在地上；小鳥伸出翅膀要幫忙，狐狸抱胸把頭一撇
      bg: 'bg-trellis.jpg',
      actors: [
        { id: 'fgBird', pose: 'giggle', x: 18, y: 61.5, h: 16 },
        { id: 'fgFox', pose: 'notcount', x: 46, y: 95, h: 41 }
      ],
      cues: [
        { l: 0, id: 'fgFox', anim: 'wiggle' },                         // 「那一次不算！」
        { l: 0, at: 0.8, id: 'fgFox', anim: 'nod' },
        { l: 1, at: 0.1, id: 'fgFox', x: 36, dur: 0.4 },               // 「他衝過來」先退後
        { l: 1, at: 0.5, id: 'fgFox', x: 47, dur: 0.5 },               // 再衝過來
        { l: 1, at: 1.5, id: 'fgFox', pose: 'jump', x: 49, y: 82, h: 44, dur: 0.3 },  // 「一次」
        { l: 1, at: 1.85, id: 'fgFox', y: 95, dur: 0.3 },
        { l: 1, at: 2.2, id: 'fgFox', y: 82, dur: 0.3 },               // 「兩次」
        { l: 1, at: 2.55, id: 'fgFox', y: 95, dur: 0.3 },
        { l: 1, at: 2.95, id: 'fgFox', y: 80, dur: 0.3 },              // 「三次！」
        { l: 1, at: 3.3, id: 'fgFox', y: 95, dur: 0.3 },
        { l: 2, id: 'fgFox', pose: 'bump', x: 48, y: 96, h: 33 },      // 「咚！」跌坐
        { l: 2, at: 0.05, fx: 'puff', x: 40, y: 90 },
        { l: 2, at: 0.9, fx: 'sparkle', id: 'fgFox' },                 // 眼冒金星
        { l: 3, id: 'fgBird', pose: 'offer', anim: 'nod' },            // 「狐狸，要不要我幫你？」
        { l: 3, at: 1.0, fx: 'hearts', id: 'fgBird' },
        { l: 4, id: 'fgFox', pose: 'hmph', flip: true, x: 47, y: 95, h: 42, anim: 'hop' },  // 「不用！」把頭撇開
        { l: 4, at: 0.7, id: 'fgFox', anim: 'nod' }                    // 「我自己就可以！」
      ]
    },
    { // 4 棚架下：狐狸跳到腿軟、坐著喘氣；站起來抱胸抬鼻子「一定很酸」，往左走開，又偷偷回頭看葡萄；小鳥搖頭偷笑
      bg: 'bg-trellis.jpg',
      actors: [
        { id: 'fgBird', pose: 'giggle', x: 18, y: 61.5, h: 16 },
        { id: 'fgFox', pose: 'sad', flip: true, x: 50, y: 96, h: 33 }
      ],
      cues: [
        { l: 0, at: 0.9, id: 'fgFox', anim: 'wiggle' },                // 「跳到腿都軟了」
        { l: 0, at: 2.1, fx: 'puff', id: 'fgFox' },                    // 「喘個不停」
        { l: 0, at: 2.6, fx: 'puff', id: 'fgFox' },
        { l: 1, id: 'fgFox', pose: 'hmph', flip: false, x: 50, y: 95, h: 42, anim: 'hop' },  // 「哼！」
        { l: 1, at: 1.9, id: 'fgFox', anim: 'nod' },                   // 「一定很酸！」
        { l: 1, at: 2.9, id: 'fgFox', anim: 'wiggle' },                // 「我才不想吃呢！」
        { l: 2, at: 0.8, id: 'fgFox', pose: 'peek', x: 37, dur: 1.3 }, // 「走開」
        { l: 2, at: 1.0, id: 'fgBird', anim: 'wiggle' },               // 小鳥搖頭偷笑
        { l: 2, at: 2.0, id: 'fgFox', anim: 'nod' },                   // 「又回頭看了一眼」
        { l: 2, at: 2.2, fx: 'sparkle', x: 60, y: 22 }
      ]
    },
    { // 5 棚架下：小松鼠從右邊柱子一路爬上去，坐在橫樑上抱著兩串葡萄吃；狐狸停下來，耳朵豎起來張大嘴回頭看
      bg: 'bg-trellis.jpg',
      actors: [
        { id: 'fgBird', pose: 'giggle', x: 18, y: 61.5, h: 16 },
        { id: 'fgFox', pose: 'peek', x: 37, y: 95, h: 42 },
        { id: 'fgSquirrel', pose: 'climb', x: 83.5, y: 86, h: 26, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.9, id: 'fgSquirrel', show: true },               // 「小松鼠跑來了」
        { l: 0, at: 0.9, id: 'fgSquirrel', y: 75, dur: 0.8 },
        { l: 0, at: 1.5, fx: 'sparkle', id: 'fgSquirrel' },
        { l: 1, at: 0.1, id: 'fgSquirrel', y: 58, dur: 0.9 },          // 「沿著葡萄藤跑上去」
        { l: 1, at: 1.0, id: 'fgSquirrel', y: 42, dur: 0.8 },
        { l: 1, at: 1.9, id: 'fgSquirrel', pose: 'eat', x: 93, y: 26.5, h: 19, dur: 0.3 },  // 「摘下兩串葡萄」
        { l: 1, at: 2.3, fx: 'sparkle', x: 92, y: 18 },
        { l: 1, at: 2.4, id: 'fgFox', anim: 'nod' },                   // 狐狸停下腳步
        { l: 2, id: 'fgSquirrel', anim: 'wiggle' },                    // 「嗯，好甜喔！」
        { l: 2, at: 0.9, fx: 'hearts', id: 'fgSquirrel' },
        { l: 3, id: 'fgFox', pose: 'shock', anim: 'hop' },             // 「甜的？」
        { l: 3, at: 0.9, id: 'fgFox', anim: 'wiggle' }                 // 「怎麼可能！」
      ]
    },
    { // 6 棚架下的草地：小松鼠捧一串葡萄遞給狐狸；狐狸抱胸看旁邊，肚子卻咕嚕咕嚕叫；小鳥笑得翅膀亂拍
      bg: 'bg-trellis.jpg',
      actors: [
        { id: 'fgBird', pose: 'giggle', x: 18, y: 61.5, h: 16 },
        { id: 'fgFox', pose: 'refuse', x: 44, y: 95, h: 42 },
        { id: 'fgSquirrel', pose: 'give', x: 73, y: 95, h: 27 }
      ],
      cues: [
        { l: 0, id: 'fgSquirrel', anim: 'hop' },                       // 「狐狸哥哥」
        { l: 0, at: 0.9, fx: 'sparkle', x: 64, y: 77 },                // 「這一串給你！」
        { l: 1, id: 'fgFox', anim: 'wiggle' },                         // 「我、我不吃酸葡萄的」
        { l: 1, at: 1.0, id: 'fgFox', anim: 'nod' },
        { l: 2, id: 'fgFox', anim: 'wiggle' },                         // 「咕嚕，咕嚕！」
        { l: 2, at: 0.3, id: 'fgFox', anim: 'wiggle' },
        { l: 2, at: 1.5, fx: 'puff', x: 40, y: 78 },                   // 「肚子叫了起來」
        { l: 3, id: 'fgBird', pose: 'flap', anim: 'hop' },             // 「嘻！」
        { l: 3, at: 0.2, fx: 'notes', id: 'fgBird' },
        { l: 3, at: 1.3, id: 'fgBird', anim: 'wiggle' },               // 「你的肚子說」
        { l: 3, at: 2.3, id: 'fgBird', anim: 'hop' }                   // 「它想吃！」
      ]
    },
    { // 7 棚架下：狐狸吃了一顆，眼睛睜好大「好甜！」；接著臉紅低頭，小聲說出實話；小松鼠歪著頭聽
      bg: 'bg-trellis.jpg',
      actors: [
        { id: 'fgBird', pose: 'giggle', x: 18, y: 61.5, h: 16 },
        { id: 'fgFox', pose: 'taste', x: 44, y: 95, h: 42 },
        { id: 'fgSquirrel', pose: 'give', x: 73, y: 95, h: 27 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'fgFox', anim: 'nod' },                   // 「吃了一顆」
        { l: 0, at: 1.9, fx: 'sparkle', id: 'fgFox' },                 // 「眼睛睜大了」
        { l: 1, id: 'fgFox', anim: 'hop' },                            // 「好甜！」
        { l: 1, at: 1.3, fx: 'hearts', id: 'fgFox' },                  // 「跟蜂蜜一樣甜！」
        { l: 2, at: 0.6, id: 'fgFox', pose: 'shy', h: 40 },            // 「他的臉紅了」
        { l: 2, at: 1.6, id: 'fgSquirrel', anim: 'nod' },              // 「小聲地說」
        { l: 3, at: 0.9, id: 'fgFox', anim: 'nod' },                   // 「我是跳不到」
        { l: 3, at: 2.2, id: 'fgFox', anim: 'wiggle' },                // 「才說它酸的」
        { l: 3, at: 2.6, id: 'fgSquirrel', anim: 'nod' }
      ]
    },
    { // 8 太陽快下山：小松鼠拍拍狐狸，狐狸抓耳朵不好意思地笑；小鳥從左上飛下來；三個好朋友坐在葉子桌布上一起吃葡萄
      bg: 'bg-sunset.jpg',
      actors: [
        { id: 'fgFox', pose: 'pat', x: 48, y: 93, h: 46 },
        { id: 'fgBird', pose: 'fly', x: 6, y: 30, h: 13, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'fgFox', anim: 'nod' },                   // 「沒關係！」
        { l: 0, at: 0.6, fx: 'hearts', x: 56, y: 52 },
        { l: 1, id: 'fgFox', anim: 'hop' },                            // 「好！」
        { l: 1, at: 2.0, fx: 'sparkle', id: 'fgFox' },                 // 「請幫我一下！」
        { l: 2, id: 'fgBird', show: true },                            // 「那我也要吃一顆！」飛下來
        { l: 2, at: 0.05, id: 'fgBird', x: 25, y: 62, h: 14, dur: 1.0 },
        { l: 2, at: 1.1, id: 'fgBird', anim: 'hop' },
        { l: 3, id: 'fgBird', hide: true },                            // 「三個好朋友，一起吃葡萄」
        { l: 3, id: 'fgFox', pose: 'feast', x: 48, y: 93, h: 44 },
        { l: 3, at: 0.3, fx: 'hearts', id: 'fgFox' },
        { l: 3, at: 1.4, id: 'fgFox', anim: 'hop' },
        { l: 3, at: 1.6, fx: 'sparkle', x: 50, y: 84 }
      ]
    }
  ]
});
