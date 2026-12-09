/* 薑餅人：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 gingerbread-script.js。
   故事稿改過：狐狸沒有吃掉薑餅人，薑餅人拒絕陌生人、掉頭跑回家，全書沒有被吃的畫面。
   方向：薑餅人 run-back 往右跑、回頭笑；wave 往右跑、回頭揮手；run-home 往左跑；jump 往右上跳；refuse、worried 正面。
   老奶奶 startle 戴隔熱手套往左伸（對著左邊的烤箱）；chase 往右跑。老爺爺 chase 往右跑。小狗 chase 往右跑。
   母牛 cow-trot 圖是朝左（頭在左），第 4 頁要往右追，一律 flip。狐狸 sweet 往左伸爪；oops 抓頭；sit-sad 坐著往左看。
   合在一起的圖：home-hug（老奶奶抱薑餅人、老爺爺摸頭）算老奶奶的姿勢 gbGrandma hug；
   friends-wave（母牛和小狗一起揮手）另外一個角色 gbFriends。
   背景：bg-kitchen 左邊烤箱 x 0–35、烤盤 x 8–33 y 50–62，右邊桌子 x 57–98 y 40–60，地板 y 62 以下；
   bg-lane 左邊小木屋 x 0–27，泥土路 y 72 以下整條；bg-doghouse 狗屋 x 6–38（門口 x 20–30、y 55–74），路 y 75 以下；
   bg-meadow 草地 y 45 以下、小徑 y 60–65；bg-river 河 y 38–70，這一邊河岸 y 70 以下，右前方草叢 x 70–98 y 55–75；
   bg-lane-home 小路從右前方 x 50–100 往左後方彎，右後方遠處河岸 x 72–100 y 44–55；
   bg-cottage-dusk 小木屋 x 8–60（門 x 18–35），右邊籬笆 x 58–100 y 52–72，地面 y 72 以下。 */
StoryData.addBook('gingerbread', {
  color: '#E0A05A',
  cover: { bg: 'bg-kitchen.jpg', actor: 'gbMan', pose: 'jump' },
  voices: {
    '薑餅人': { actor: 'gbMan', color: '#E0A05A' },
    '老奶奶': { actor: 'gbGrandma', color: '#8FB4F0' },
    '老爺爺': { actor: 'gbGrandpa', color: '#F2CF6B' },
    '小狗': { actor: 'gbDog', color: '#C9A27E' },
    '母牛': { actor: 'gbCow', color: '#F7A8C4' },
    '狐狸': { actor: 'gbFox', color: '#F5944A' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    gbMan: {
      wave: { src: 'gman-wave.png' },
      jump: { src: 'gman-jump.png' },
      runBack: { src: 'gman-run-back.png' },
      worried: { src: 'gman-worried.png' },
      refuse: { src: 'gman-refuse.png' },
      runHome: { src: 'gman-run-home.png' }
    },
    gbGrandma: {
      startle: { src: 'grandma-startle.png' },
      chase: { src: 'grandma-chase.png' },
      hug: { src: 'home-hug.png' }                  // 老奶奶抱薑餅人、老爺爺在右邊摸頭
    },
    gbGrandpa: { chase: { src: 'grandpa-chase.png' } },
    gbDog: { chase: { src: 'dog-chase.png' } },
    gbCow: { trot: { src: 'cow-trot.png' } },        // 圖朝左
    gbFox: {
      sweet: { src: 'fox-sweet.png' },
      oops: { src: 'fox-oops.png' },
      sad: { src: 'fox-sit-sad.png' }
    },
    gbFriends: { wave: { src: 'friends-wave.png' } }  // 母牛（左）和小狗（右）一起揮手
  },
  taps: {
    gbMan: ['hop', 'sparkle'],
    gbGrandma: ['nod', 'hearts'],
    gbGrandpa: ['nod', 'notes'],
    gbDog: ['hop', 'hearts'],
    gbCow: ['wiggle', 'notes'],
    gbFox: ['wiggle', 'sparkle'],
    gbFriends: ['hop', 'hearts']
  },
  pages: [
    { // 1 廚房：老奶奶打開烤箱嚇一跳；薑餅人從烤盤上跳出來，跑呀跑
      bg: 'bg-kitchen.jpg',
      actors: [
        { id: 'gbGrandma', pose: 'startle', x: 46, y: 95, h: 54 },
        { id: 'gbMan', pose: 'jump', x: 21, y: 58, h: 16, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.8, id: 'gbGrandma', anim: 'nod' },              // 「老奶奶」
        { l: 0, at: 1.6, fx: 'sparkle', x: 21, y: 48 },               // 「烤了一個薑餅人」
        { l: 1, at: 0.6, id: 'gbGrandma', anim: 'wiggle' },           // 「烤箱一打開」
        { l: 1, at: 1.3, id: 'gbMan', show: true, anim: 'hop' },      // 「薑餅人就跳了出來！」
        { l: 1, at: 1.4, id: 'gbMan', x: 62, y: 66, h: 26, dur: 0.6 },
        { l: 1, at: 2.0, id: 'gbMan', x: 72, y: 90, h: 30, dur: 0.5 },
        { l: 1, at: 2.5, fx: 'puff', x: 70, y: 86 },
        { l: 2, id: 'gbMan', pose: 'runBack', anim: 'hop' },          // 「跑呀跑，跑呀跑」
        { l: 2, at: 0.2, id: 'gbMan', x: 80, dur: 1.4 },
        { l: 2, at: 1.6, id: 'gbMan', anim: 'hop' },
        { l: 2, at: 2.4, id: 'gbGrandma', anim: 'wiggle' },           // 「你追不到我」
        { l: 2, at: 3.2, fx: 'sparkle', id: 'gbMan' }                 // 「我是薑餅人！」
      ]
    },
    { // 2 小木屋門口的小路：老奶奶、老爺爺伸長手追；薑餅人在前面跑，回頭笑
      bg: 'bg-lane.jpg',
      actors: [
        { id: 'gbGrandma', pose: 'chase', x: 16, y: 94, h: 44 },
        { id: 'gbGrandpa', pose: 'chase', x: 46, y: 96, h: 46 },
        { id: 'gbMan', pose: 'runBack', x: 78, y: 95, h: 28 }
      ],
      cues: [
        { l: 0, id: 'gbGrandma', anim: 'hop' },                       // 「薑餅人，停下來！」
        { l: 0, at: 0.4, id: 'gbGrandma', x: 20, dur: 1.2 },
        { l: 1, id: 'gbGrandpa', anim: 'wiggle' },                    // 「等一等」
        { l: 1, at: 0.2, id: 'gbGrandpa', x: 50, dur: 1.4 },
        { l: 1, at: 1.4, fx: 'puff', x: 40, y: 60 },                  // 「別跑呀！」喘氣
        { l: 2, id: 'gbMan', anim: 'hop' },                           // 「跑呀跑，跑呀跑」
        { l: 2, at: 0.2, id: 'gbMan', x: 86, dur: 1.6 },
        { l: 2, at: 1.8, id: 'gbMan', anim: 'hop' },
        { l: 2, at: 3.2, fx: 'sparkle', id: 'gbMan' },                // 「我是薑餅人！」
        { l: 3, at: 0.6, id: 'gbGrandma', anim: 'wiggle' },           // 「老奶奶和老爺爺」
        { l: 3, at: 1.2, id: 'gbGrandpa', anim: 'wiggle' },
        { l: 3, at: 1.8, id: 'gbMan', x: 116, dur: 1.4 }              // 「都追不到他」
      ]
    },
    { // 3 狗屋旁的小路：小狗從狗屋衝出來追；薑餅人邊跑邊回頭揮手
      bg: 'bg-doghouse.jpg',
      actors: [
        { id: 'gbDog', pose: 'chase', x: 25, y: 74, h: 16, hidden: true },
        { id: 'gbMan', pose: 'wave', x: 76, y: 94, h: 30 }
      ],
      cues: [
        { l: 0, id: 'gbDog', show: true, anim: 'hop' },               // 「汪汪！」
        { l: 0, at: 0.2, id: 'gbDog', x: 40, y: 93, h: 28, dur: 0.9 },
        { l: 0, at: 1.2, id: 'gbDog', anim: 'hop' },                  // 「好香的餅乾」
        { l: 0, at: 1.4, fx: 'hearts', id: 'gbDog' },
        { l: 0, at: 2.0, id: 'gbDog', x: 46, dur: 0.8 },              // 「等等我！」
        { l: 1, id: 'gbMan', anim: 'hop' },                           // 「跑呀跑，跑呀跑」
        { l: 1, at: 0.2, id: 'gbMan', x: 84, dur: 1.6 },
        { l: 1, at: 1.8, id: 'gbMan', anim: 'hop' },
        { l: 1, at: 2.0, id: 'gbDog', x: 54, dur: 1.4 },
        { l: 1, at: 3.4, fx: 'sparkle', id: 'gbMan' }                 // 「我是薑餅人！」
      ]
    },
    { // 4 草地：排成一長串追——老奶奶、老爺爺、小狗、母牛，薑餅人跑在最前面
      bg: 'bg-meadow.jpg',
      actors: [
        { id: 'gbGrandma', pose: 'chase', x: 8, y: 86, h: 32 },
        { id: 'gbGrandpa', pose: 'chase', x: 27, y: 92, h: 36 },
        { id: 'gbDog', pose: 'chase', x: 46, y: 95, h: 24 },
        { id: 'gbCow', pose: 'trot', flip: true, x: 64, y: 92, h: 34 },
        { id: 'gbMan', pose: 'runBack', x: 85, y: 94, h: 24 }
      ],
      cues: [
        { l: 0, id: 'gbCow', anim: 'hop' },                           // 「小餅乾，別跑！」
        { l: 0, at: 1.4, id: 'gbCow', anim: 'nod' },                  // 「停下來！」
        { l: 1, at: 0.3, id: 'gbCow', anim: 'hop' },                  // 「母牛也追」
        { l: 1, at: 1.2, id: 'gbDog', anim: 'hop' },                  // 「小狗也追」
        { l: 1, at: 2.0, id: 'gbGrandma', x: 11, dur: 1.2 },          // 「大家一起追」
        { l: 1, at: 2.0, id: 'gbGrandpa', x: 31, dur: 1.2 },
        { l: 1, at: 2.0, id: 'gbDog', x: 50, dur: 1.2 },
        { l: 1, at: 2.0, id: 'gbCow', x: 68, dur: 1.2 },
        { l: 2, id: 'gbMan', anim: 'hop' },                           // 「跑呀跑，跑呀跑」
        { l: 2, at: 0.2, id: 'gbMan', x: 90, dur: 1.4 },
        { l: 2, at: 1.6, id: 'gbMan', anim: 'hop' },
        { l: 2, at: 3.2, fx: 'sparkle', id: 'gbMan' }                 // 「我是薑餅人！」
      ]
    },
    { // 5 大河邊：薑餅人跑到河邊停住，好著急；狐狸從草叢走出來，彎腰笑咪咪地伸爪
      bg: 'bg-river.jpg',
      actors: [
        { id: 'gbMan', pose: 'runBack', x: -10, y: 94, h: 30 },
        { id: 'gbFox', pose: 'sweet', x: 112, y: 95, h: 42 }
      ],
      cues: [
        { l: 0, id: 'gbMan', x: 32, dur: 1.6 },                       // 「薑餅人跑到一條大河邊」
        { l: 0, at: 1.7, id: 'gbMan', pose: 'worried', anim: 'hop' },
        { l: 1, id: 'gbMan', anim: 'wiggle' },                        // 「哎呀，有河！」
        { l: 1, at: 0.4, fx: 'spout', x: 50, y: 52 },
        { l: 1, at: 1.4, id: 'gbMan', anim: 'wiggle' },               // 「我過不去！」
        { l: 2, id: 'gbFox', x: 74, dur: 1.0 },                       // 「小餅乾，跟我走」
        { l: 2, at: 1.2, id: 'gbFox', anim: 'nod' },
        { l: 2, at: 2.0, id: 'gbFox', anim: 'nod' }                   // 「我帶你過河」
      ]
    },
    { // 6 大河邊：薑餅人退一步、叉腰搖頭；狐狸尷尬抓頭；薑餅人掉頭往回跑
      bg: 'bg-river.jpg',
      actors: [
        { id: 'gbMan', pose: 'refuse', x: 36, y: 94, h: 30 },
        { id: 'gbFox', pose: 'sweet', x: 74, y: 95, h: 42 }
      ],
      cues: [
        { l: 0, id: 'gbMan', x: 30, dur: 0.5 },                       // 「我不認識你」退一步
        { l: 0, at: 0.6, id: 'gbMan', anim: 'wiggle' },
        { l: 0, at: 1.4, id: 'gbMan', anim: 'wiggle' },               // 「我不跟陌生人走！」
        { l: 1, id: 'gbFox', pose: 'oops', anim: 'hop' },             // 「哎呀，被你發現了！」
        { l: 1, at: 0.8, id: 'gbFox', anim: 'wiggle' },
        { l: 2, at: 0.6, id: 'gbMan', pose: 'runHome', anim: 'hop' }, // 「薑餅人掉頭」
        { l: 2, at: 1.0, id: 'gbMan', x: -15, dur: 1.2 }              // 「往回跑」
      ]
    },
    { // 7 回家的小路：薑餅人沿著小路往小木屋跑；遠遠的河邊，狐狸坐下來嘆氣
      bg: 'bg-lane-home.jpg',
      actors: [
        { id: 'gbMan', pose: 'runHome', x: 92, y: 96, h: 32 },
        { id: 'gbFox', pose: 'sad', x: 90, y: 55, h: 9 }
      ],
      cues: [
        { l: 0, id: 'gbMan', x: 68, y: 88, h: 26, dur: 2.2 },         // 「跑過草地，跑過小路！」
        { l: 1, id: 'gbMan', x: 44, y: 76, h: 18, dur: 1.6 },         // 「他要回家找老奶奶」
        { l: 1, at: 1.6, id: 'gbMan', x: 26, y: 62, h: 10, dur: 1.4 },
        { l: 2, id: 'gbFox', anim: 'nod' },                           // 「唉」
        { l: 2, at: 0.3, fx: 'puff', x: 86, y: 46 },
        { l: 2, at: 1.2, id: 'gbFox', anim: 'wiggle' }                // 「我抓不到他了」
      ]
    },
    { // 8 傍晚的小木屋：薑餅人說對不起；老奶奶蹲下來抱住他、老爺爺摸摸頭；小狗和母牛在籬笆邊揮手
      bg: 'bg-cottage-dusk.jpg',
      actors: [
        { id: 'gbMan', pose: 'worried', x: 44, y: 94, h: 28 },
        { id: 'gbGrandma', pose: 'hug', x: 32, y: 96, h: 50, hidden: true },
        { id: 'gbFriends', pose: 'wave', x: 80, y: 84, h: 30 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'gbMan', anim: 'nod' },                  // 「奶奶，對不起」
        { l: 0, at: 1.8, id: 'gbMan', anim: 'nod' },                  // 「我不該亂跑」
        { l: 1, id: 'gbMan', hide: true },                            // 「你回來了！」抱在一起
        { l: 1, id: 'gbGrandma', show: true, anim: 'hop' },
        { l: 1, at: 0.3, fx: 'hearts', id: 'gbGrandma' },
        { l: 1, at: 1.6, fx: 'sparkle', x: 36, y: 60 },               // 「你真聰明！」
        { l: 2, id: 'gbGrandma', anim: 'nod' },                       // 「我記住了」
        { l: 2, at: 1.2, fx: 'sparkle', x: 36, y: 56 },               // 「不跟陌生人走！」
        { l: 3, at: 0.6, fx: 'hearts', x: 32, y: 44 },                // 「從此，薑餅人就住在老奶奶家」
        { l: 3, at: 1.6, id: 'gbFriends', anim: 'hop' },
        { l: 3, at: 2.0, fx: 'hearts', id: 'gbFriends' },
        { l: 4, at: 0.4, id: 'gbFriends', anim: 'hop' },              // 「小朋友，跟著說」
        { l: 4, at: 1.4, id: 'gbGrandma', anim: 'nod' },              // 「不跟陌生人走！」
        { l: 4, at: 1.6, fx: 'sparkle', x: 50, y: 40 }
      ]
    }
  ]
});
