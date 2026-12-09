/* 米達斯國王的金手指：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 midas-script.js。
   國王 mdKing、小玫 mdRosie、老精靈 mdElf。合在一起的圖算國王的姿勢：hem（king-rosie-hem，小玫在左、國王在右）、
   hug（king-rosie-hug）、bread（king-rosie-bread，兩人坐椅子、國王在左）；用到時把小玫藏起來。
   方向：國王 coins、proud 臉朝右（proud 第 2、3 頁翻成朝左對著精靈）；offer 彎腰往左遞盤子；touch-rose 花瓶在左、另一手往右伸；
   bite 坐金椅子朝右；cry 跪坐、膝蓋朝左；sprinkle 往右灑水；wash 金色光帶往右流；cup、look、glow 大致朝前。
   小玫 rose、jump、hug-run 臉朝右（rose 第 1 頁翻成朝左看國王）；gold-rose、hem 朝左。
   精靈 hungry、worried、wave 朝右；appear 往左下看（第 9 頁翻成往右下看國王）。
   背景：bg-treasure 左右靠牆金幣箱，門在 x 63–80、門檻 y 68，中間偏左地板留空；
   bg-garden／garden-gold 石頭桌 x 75–92、y 42–58，前景草地 y 62 以下全空；bg-bedroom 窗在左，桌椅 x 68–100、y 45–75；
   bg-dining 系列 窗 x 22–72、y 5–55，餐桌從右邊伸進來（左緣 y 50 時 x 66、y 100 時 x 90），地板 y 58 以下；
   bg-river 左前方草地 x 0–45，河從右後彎到前方中間偏右。
   變金子的桌椅、玫瑰花、麵包：背景不能中途換，改用 sparkle 點在那個東西上。 */
StoryData.addBook('midas', {
  color: '#F2B731',
  cover: { bg: 'bg-treasure.jpg', actor: 'mdKing', pose: 'coins' },
  voices: {
    '國王': { actor: 'mdKing', color: '#C08BE0' },
    '小玫': { actor: 'mdRosie', color: '#F48CB4' },
    '精靈': { actor: 'mdElf', color: '#7CC46B' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    mdKing: {
      proud: { src: 'king-proud.png' },
      coins: { src: 'king-coins.png' },              // 坐在金幣堆上（連金幣）
      offer: { src: 'king-offer.png' },              // 彎腰往左遞一盤麵包
      glow: { src: 'king-glow-hands.png' },
      rose: { src: 'king-touch-rose.png' },          // 連左邊的小高腳架和花瓶
      bite: { src: 'king-bite.png' },                // 坐在金椅子上（連椅子）
      cup: { src: 'king-cup.png' },
      hem: { src: 'king-rosie-hem.png' },            // 小玫在左、國王在右碰到她的裙角
      cry: { src: 'king-cry.png' },
      wash: { src: 'king-wash.png' },
      look: { src: 'king-look-hands.png' },
      sprinkle: { src: 'king-sprinkle.png' },
      hug: { src: 'king-rosie-hug.png' },
      bread: { src: 'king-rosie-bread.png' }         // 兩人坐椅子分麵包
    },
    mdRosie: {
      rose: { src: 'rosie-rose.png' },
      goldRose: { src: 'rosie-gold-rose.png' },
      run: { src: 'rosie-hug-run.png' },
      hem: { src: 'rosie-hem.png' },
      jump: { src: 'rosie-jump.png' }
    },
    mdElf: {
      hungry: { src: 'elf-hungry.png' },             // 盤腿坐
      worried: { src: 'elf-worried.png' },
      wave: { src: 'elf-wave.png' },                 // 飄起來往右揮手杖
      appear: { src: 'elf-appear.png' }              // 連一圈綠色光點
    }
  },
  taps: {
    mdKing: ['hop', 'sparkle'],
    mdRosie: ['hop', 'hearts'],
    mdElf: ['nod', 'sparkle']
  },
  pages: [
    { // 1 寶物室：國王坐在金幣堆上捧金幣哈哈笑；小玫拿著紅玫瑰出現在門口
      bg: 'bg-treasure.jpg',
      actors: [
        { id: 'mdKing', pose: 'coins', x: 36, y: 93, h: 56 },
        { id: 'mdRosie', pose: 'rose', flip: true, x: 72, y: 74, h: 36, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.4, fx: 'sparkle', id: 'mdKing' },               // 「米達斯國王」
        { l: 1, id: 'mdKing', anim: 'hop' },                          // 「金子，金子」
        { l: 1, at: 0.5, id: 'mdKing', anim: 'hop' },
        { l: 1, at: 1.7, fx: 'hearts', id: 'mdKing' },                // 「我最愛金子了！」
        { l: 2, at: 0.8, fx: 'sparkle', x: 12, y: 58 },               // 「好多金子」
        { l: 2, at: 1.1, fx: 'sparkle', x: 88, y: 60 },
        { l: 2, at: 3.0, id: 'mdKing', anim: 'wiggle' },              // 「想要再多一點」
        { l: 3, at: 1.6, id: 'mdRosie', show: true, anim: 'hop' },    // 「小女兒，叫做小玫」
        { l: 3, at: 1.8, fx: 'sparkle', id: 'mdRosie' },
        { l: 3, at: 2.2, id: 'mdKing', anim: 'nod' }
      ]
    },
    { // 2 花園：肚子餓的老精靈坐在花叢前；國王端著麵包走過來；精靈送他一個願望
      bg: 'bg-garden.jpg',
      actors: [
        { id: 'mdElf', pose: 'hungry', x: 20, y: 90, h: 32 },
        { id: 'mdKing', pose: 'offer', x: 116, y: 94, h: 54 }
      ],
      cues: [
        { l: 0, at: 1.5, fx: 'sparkle', id: 'mdElf' },                // 「來了一個」
        { l: 0, at: 2.6, id: 'mdElf', anim: 'wiggle' },               // 「肚子餓的老精靈」
        { l: 0, at: 2.8, id: 'mdKing', x: 52, dur: 1.6 },
        { l: 1, id: 'mdKing', anim: 'nod' },                          // 「別怕」
        { l: 1, at: 1.0, id: 'mdKing', anim: 'nod' },                 // 「先吃點東西吧」
        { l: 2, id: 'mdElf', anim: 'hop' },                           // 「謝謝你！」
        { l: 2, at: 0.3, fx: 'hearts', id: 'mdElf' },
        { l: 2, at: 1.7, fx: 'sparkle', x: 24, y: 50 },               // 「一個願望」
        { l: 3, id: 'mdKing', pose: 'proud', flip: true, h: 58, anim: 'hop' },  // 「我希望」
        { l: 3, at: 2.0, fx: 'sparkle', id: 'mdKing' }                // 「都變成金子！」
      ]
    },
    { // 3 花園：精靈皺眉抬頭問；國王說要；精靈揮手杖，國王的手被金色光點包住；精靈不見了
      bg: 'bg-garden.jpg',
      actors: [
        { id: 'mdElf', pose: 'worried', x: 24, y: 90, h: 38 },
        { id: 'mdKing', pose: 'proud', flip: true, x: 58, y: 94, h: 58 }
      ],
      cues: [
        { l: 0, id: 'mdElf', anim: 'nod' },                           // 「你真的要這個願望嗎？」
        { l: 0, at: 1.0, id: 'mdElf', anim: 'wiggle' },
        { l: 1, id: 'mdKing', anim: 'hop' },                          // 「對！」
        { l: 1, at: 1.2, fx: 'sparkle', id: 'mdKing' },               // 「好多金子！」
        { l: 2, id: 'mdElf', anim: 'nod' },                           // 「好吧」
        { l: 2, at: 0.6, id: 'mdElf', pose: 'wave', y: 80, h: 32, anim: 'hop', loop: 'float' },  // 揮手杖
        { l: 2, at: 0.9, fx: 'sparkle', x: 42, y: 50 },
        { l: 2, at: 1.2, id: 'mdKing', pose: 'glow', flip: false, anim: 'hop' },  // 「明天一早」手被光點包住
        { l: 2, at: 1.3, fx: 'sparkle', id: 'mdKing' },
        { l: 3, at: 0.4, id: 'mdElf', anim: 'spin' },                 // 「揮一揮手杖」
        { l: 3, at: 0.6, fx: 'sparkle', id: 'mdElf' },
        { l: 3, at: 1.7, id: 'mdElf', hide: true },                   // 「就不見了」
        { l: 3, at: 1.7, fx: 'sparkle', x: 24, y: 62 }
      ]
    },
    { // 4 臥室早上：國王一根手指碰玫瑰，玫瑰變金子；再摸桌子椅子
      bg: 'bg-bedroom.jpg',
      actors: [
        { id: 'mdKing', pose: 'rose', x: 43, y: 92, h: 58 }
      ],
      cues: [
        { l: 0, at: 1.6, id: 'mdKing', anim: 'nod' },                 // 「摸了一朵玫瑰花」
        { l: 1, fx: 'sparkle', x: 30, y: 48 },                        // 「叮！」
        { l: 1, at: 1.4, fx: 'sparkle', x: 30, y: 48 },               // 「變成了金子！」
        { l: 2, id: 'mdKing', anim: 'hop' },                          // 「哇！」
        { l: 2, at: 1.2, fx: 'sparkle', id: 'mdKing' },               // 「成真了！」
        { l: 3, at: 0.4, id: 'mdKing', anim: 'nod' },                 // 「摸摸桌子」
        { l: 3, at: 0.6, fx: 'sparkle', x: 78, y: 52 },
        { l: 3, at: 1.4, id: 'mdKing', anim: 'nod' },                 // 「摸摸椅子」
        { l: 3, at: 1.7, fx: 'sparkle', x: 92, y: 56 },
        { l: 3, at: 3.0, id: 'mdKing', anim: 'hop' }                  // 「都變成了金子」
      ]
    },
    { // 5 金色的花園：國王張開雙手好得意；小玫聞金玫瑰，變硬了、不香
      bg: 'bg-garden-gold.jpg',
      actors: [
        { id: 'mdKing', pose: 'proud', x: 40, y: 93, h: 58 },
        { id: 'mdRosie', pose: 'goldRose', x: 112, y: 93, h: 40 }
      ],
      cues: [
        { l: 0, at: 0.5, id: 'mdKing', anim: 'hop' },                 // 「國王把整個花園」
        { l: 0, at: 1.4, fx: 'sparkle', x: 14, y: 46 },
        { l: 0, at: 2.0, fx: 'sparkle', x: 60, y: 40 },
        { l: 0, at: 2.6, fx: 'sparkle', x: 88, y: 50 },               // 「都變成了金子」
        { l: 1, id: 'mdRosie', x: 72, dur: 1.0 },                     // 「爸爸」
        { l: 1, at: 1.6, id: 'mdRosie', anim: 'nod' },                // 「我的玫瑰花」
        { l: 1, at: 2.7, id: 'mdRosie', anim: 'wiggle' },             // 「怎麼變硬了？」
        { l: 2, at: 1.2, id: 'mdRosie', anim: 'nod' },                // 「一點也不香」
        { l: 3, id: 'mdKing', anim: 'hop' },                          // 「金色的花」
        { l: 3, at: 1.2, fx: 'sparkle', id: 'mdKing' }                // 「很漂亮呀！」
      ]
    },
    { // 6 餐廳：國王拿起麵包，叮！變成金子；坐在金椅子上咬，好硬
      bg: 'bg-dining.jpg',
      actors: [
        { id: 'mdKing', pose: 'look', x: 18, y: 92, h: 58 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'mdKing', x: 44, dur: 1.2 },             // 「國王餓了」
        { l: 0, at: 1.8, fx: 'sparkle', x: 74, y: 50 },               // 「拿起一個麵包」
        { l: 1, id: 'mdKing', pose: 'bite', h: 56, anim: 'hop' },     // 「叮！」
        { l: 1, at: 0.1, fx: 'sparkle', id: 'mdKing' },
        { l: 1, at: 1.9, fx: 'sparkle', x: 52, y: 52 },               // 「變成了金子」
        { l: 2, id: 'mdKing', anim: 'wiggle' },                       // 「哎喲」
        { l: 2, at: 0.8, id: 'mdKing', anim: 'wiggle' },              // 「好硬！」
        { l: 2, at: 1.6, id: 'mdKing', anim: 'wiggle' }               // 「我咬不下去！」
      ]
    },
    { // 7 餐廳（麵包全是金塊）：國王想喝水，杯子和水變成一整塊金子；不能吃也不能喝
      bg: 'bg-dining-gold.jpg',
      actors: [
        { id: 'mdKing', pose: 'cup', x: 42, y: 92, h: 58 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'mdKing', anim: 'nod' },                 // 「我好渴」
        { l: 0, at: 1.4, id: 'mdKing', anim: 'nod' },                 // 「喝一口水吧」
        { l: 1, fx: 'sparkle', x: 44, y: 62 },                        // 「叮！」
        { l: 1, at: 2.6, fx: 'sparkle', x: 44, y: 62 },               // 「變成了金子」
        { l: 2, at: 0.4, id: 'mdKing', anim: 'wiggle' },              // 「不能吃」
        { l: 2, at: 1.5, id: 'mdKing', anim: 'wiggle' },              // 「也不能喝」
        { l: 2, at: 2.6, id: 'mdKing', anim: 'nod' }                  // 「怎麼辦呀？」
      ]
    },
    { // 8 餐廳：小玫張開手跑來要抱抱；國王的指尖碰到她的裙角，趕快縮回手；裙角變成金子
      bg: 'bg-dining-gold.jpg',
      actors: [
        { id: 'mdKing', pose: 'cup', x: 56, y: 92, h: 58 },
        { id: 'mdRosie', pose: 'run', x: -14, y: 93, h: 40 }
      ],
      cues: [
        { l: 0, id: 'mdRosie', x: 28, dur: 1.4 },                     // 「爸爸，別難過」
        { l: 0, at: 1.9, id: 'mdRosie', anim: 'hop' },                // 「我抱抱你！」
        { l: 0, at: 2.2, fx: 'hearts', id: 'mdRosie' },
        { l: 1, id: 'mdRosie', hide: true },                          // 「等一下！」
        { l: 1, id: 'mdKing', pose: 'hem', x: 44, h: 56, anim: 'wiggle' },
        { l: 1, at: 0.8, id: 'mdKing', anim: 'wiggle' },              // 「別碰我的手！」
        { l: 2, at: 0.9, id: 'mdKing', anim: 'nod' },                 // 「把手縮回來」
        { l: 3, at: 1.5, fx: 'sparkle', x: 37, y: 84 },               // 「裙角」
        { l: 3, at: 2.6, fx: 'sparkle', x: 37, y: 84 }                // 「變成金子了」
      ]
    },
    { // 9 餐廳：國王跪著大哭；小玫摸摸金裙角；一道綠光，老精靈飄出來：去河邊洗手、拿河水灑
      bg: 'bg-dining-gold.jpg',
      actors: [
        { id: 'mdKing', pose: 'cry', x: 46, y: 93, h: 44 },
        { id: 'mdRosie', pose: 'hem', x: 66, y: 93, h: 40 },
        { id: 'mdElf', pose: 'appear', flip: true, x: 19, y: 70, h: 34, hidden: true, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'mdKing', anim: 'wiggle' },              // 「我不要金子了！」
        { l: 0, at: 2.2, id: 'mdKing', anim: 'wiggle' },              // 「我想抱抱小玫！」
        { l: 0, at: 2.9, id: 'mdRosie', anim: 'nod' },
        { l: 1, at: 0.2, fx: 'sparkle', x: 19, y: 52 },               // 「一道綠光」
        { l: 1, at: 1.2, id: 'mdElf', show: true, anim: 'hop' },      // 「老精靈又出現了」
        { l: 1, at: 1.3, fx: 'sparkle', id: 'mdElf' },
        { l: 2, id: 'mdKing', anim: 'nod' },                          // 「老精靈」
        { l: 2, at: 1.2, id: 'mdKing', anim: 'nod' },                 // 「請你幫幫我！」
        { l: 3, id: 'mdElf', anim: 'nod' },                           // 「去河邊」
        { l: 3, at: 1.6, id: 'mdElf', anim: 'nod' },                  // 「把手洗一洗吧」
        { l: 4, at: 0.3, id: 'mdElf', anim: 'nod' },                  // 「再拿河水」
        { l: 4, at: 1.6, fx: 'sparkle', id: 'mdRosie' }               // 「灑在變成金子的東西上」
      ]
    },
    { // 10 河邊：國王跑來把手放進河水，金光順著河水流走；手變回來了
      bg: 'bg-river.jpg',
      actors: [
        { id: 'mdKing', pose: 'look', x: -16, y: 92, h: 56 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'mdKing', x: 28, dur: 1.4 },             // 「國王跑到河邊」
        { l: 0, at: 1.9, id: 'mdKing', pose: 'wash', x: 37, y: 90, h: 46 },  // 「把手放進河水裡」
        { l: 1, at: 0.2, fx: 'sparkle', x: 54, y: 72 },               // 「金光」
        { l: 1, at: 0.8, fx: 'sparkle', x: 66, y: 84 },               // 「順著河水」
        { l: 1, at: 1.4, fx: 'sparkle', x: 82, y: 92 },               // 「流走了」
        { l: 2, id: 'mdKing', pose: 'look', x: 30, y: 92, h: 56, anim: 'hop' },  // 「我的手變回來了！」
        { l: 2, at: 0.4, fx: 'sparkle', id: 'mdKing' }
      ]
    },
    { // 11 餐廳（窗外花園變回來）：國王提水桶跑回來灑一灑；玫瑰香了、麵包軟了；小玫的裙角變回粉紅，跳起來要抱抱
      bg: 'bg-dining-fixed.jpg',
      actors: [
        { id: 'mdRosie', pose: 'hem', x: 15, y: 93, h: 40 },
        { id: 'mdKing', pose: 'sprinkle', x: 118, y: 92, h: 58 }
      ],
      cues: [
        { l: 0, at: 1.9, id: 'mdKing', x: 48, dur: 1.2 },             // 「跑回王宮」
        { l: 1, at: 0.1, id: 'mdKing', anim: 'nod' },                 // 「他灑一灑」
        { l: 1, at: 0.6, id: 'mdKing', anim: 'nod' },
        { l: 1, at: 1.3, fx: 'sparkle', x: 85, y: 38 },               // 「玫瑰花又香了」
        { l: 1, at: 2.1, fx: 'hearts', x: 85, y: 34 },
        { l: 1, at: 2.8, fx: 'sparkle', x: 74, y: 50 },               // 「麵包又軟了」
        { l: 2, at: 0.6, fx: 'sparkle', x: 12, y: 84 },               // 「小玫的裙角」
        { l: 2, at: 1.4, id: 'mdRosie', pose: 'jump', y: 90, h: 42, anim: 'hop' },  // 「也變回了粉紅色」
        { l: 2, at: 1.6, fx: 'sparkle', id: 'mdRosie' },
        { l: 3, id: 'mdRosie', hide: true },                          // 「爸爸，抱抱！」
        { l: 3, id: 'mdKing', pose: 'hug', x: 36, y: 93, h: 58, anim: 'hop' },
        { l: 3, at: 0.2, fx: 'hearts', id: 'mdKing' }
      ]
    },
    { // 12 晚上的餐廳：抱抱；國王和小玫坐著一起吃熱麵包，抱抱和熱麵包比金子好多了
      bg: 'bg-dining-night.jpg',
      actors: [
        { id: 'mdKing', pose: 'hug', x: 40, y: 93, h: 58 }
      ],
      cues: [
        { l: 0, at: 0.9, id: 'mdKing', anim: 'hop' },                 // 「來，抱抱！」
        { l: 0, at: 1.1, fx: 'hearts', id: 'mdKing' },
        { l: 1, at: 1.0, id: 'mdKing', pose: 'bread', h: 52 },        // 「國王和小玫，一起吃熱麵包」
        { l: 1, at: 2.6, fx: 'sparkle', x: 40, y: 58 },
        { l: 2, at: 0.9, id: 'mdKing', anim: 'nod' },                 // 「抱抱和熱麵包」
        { l: 2, at: 2.4, fx: 'hearts', x: 40, y: 42 },                // 「比金子好多了！」
        { l: 3, at: 0.2, id: 'mdKing', anim: 'hop' },                 // 「爸爸，我最愛你了！」
        { l: 3, at: 1.0, fx: 'hearts', x: 47, y: 46 }
      ]
    }
  ]
});
