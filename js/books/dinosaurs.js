/* 恐龍去哪裡了：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 dinosaurs-script.js。
   合在一起的圖都算博士爺爺的姿勢（爺爺說話比較多）：duo-eyes-closed（第 2 頁兩人閉眼，小安在左）、
   duo-hide（第 4 頁小安躲在爺爺身後）、duo-comfort（第 7 頁小安抱著爺爺的手臂）＝dnGrandpa eyes／hide／comfort。
   合照裡爺爺比單人圖矮一點，所以合照的 h 比爺爺單人小一些，小安才不會忽大忽小。
   蹲著的姿勢（小安 three／clap、爺爺 crouch）和彎腰的（bend、shh）在 sprites 用 k 縮小，h 照站姿寫。
   第 3 頁腕龍很高：用分鏡把腕龍放大（tall 幾乎整個畫面高），小安和爺爺縮小站在左下、只到牠的腳；
   「歡迎你們」換 blink（脖子彎下來、頭往左下伸）。
   方向：人類多半在左邊朝右，恐龍在右邊朝左；小安的圖都朝右；爺爺 bend、shh 朝左（shh 另一手往右指窗外），
   其他朝右；暴龍 roar、itch 朝左，look-up 朝右；三角龍 chew、cold 朝左，look-up 朝右；腕龍、麻雀、挖化石的阿姨朝左。
   第 10 頁腳印模型在窗台左邊，所以小安翻成朝左（上面那隻手指樹枝上的麻雀、下面那隻手指腳印），爺爺翻成朝左站右邊。
   背景：bg-museum 展示台到 y 75，地板 y 75 以下，右邊落地窗 x 82–100；bg-museum-case 玻璃櫃 x 52–97、y 22–77，左半是地板；
   bg-jurassic 右邊高樹 x 68–100，左下平地；bg-plain／dusk／gray 地面左半到中間，小河 x 58–100、y 40–80，流星在右上 x 72–95、y 3–12；
   bg-dig 地面線 y 42（上面是地上），坑 x 57–77、y 32–42，化石 x 18–73、y 65–97；
   bg-window 樹枝從左上樹幹往右橫過 y 22–38，窗台 y 63–72（腳印模型 x 5–25、y 38–67），地板 y 72 以下；
   bg-park-dusk 博物館門口 x 0–45（台階前緣 y 67），步道 y 60 以下。
   頁點蓋住畫面最上面約 7%。 */
StoryData.addBook('dinosaurs', {
  color: '#8CCB5E',
  cover: { bg: 'bg-plain.jpg', actor: 'dnTrex', pose: 'roar' },
  voices: {
    '小安': { actor: 'dnAn', color: '#FFD45C' },
    '博士爺爺': { actor: 'dnGrandpa', color: '#C79A6B' },
    '暴龍': { actor: 'dnTrex', color: '#9CC46A' },
    '三角龍': { actor: 'dnTrike', color: '#F5A05A' },
    '腕龍': { actor: 'dnBrachio', color: '#9FC7A8' },
    '小鳥': { actor: 'dnBird', color: '#D9A877' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    dnAn: {
      wow: { src: 'an-wow.png' },
      three: { src: 'an-three.png', k: 0.74 },       // 蹲著比三
      pointSky: { src: 'an-point-sky.png' },
      clap: { src: 'an-clap.png', k: 0.74 },         // 蹲著拍手
      sad: { src: 'an-sad.png' },
      lean: { src: 'an-lean.png' },                  // 往前趴、上下兩手往右指
      wave: { src: 'an-wave.png' }
    },
    dnGrandpa: {
      explain: { src: 'grandpa-explain.png' },
      bend: { src: 'grandpa-bend.png', k: 0.92 },    // 朝左彎腰打招呼
      pointUp: { src: 'grandpa-point-up.png' },
      crouch: { src: 'grandpa-crouch.png', k: 0.78 },
      shh: { src: 'grandpa-shh.png', k: 0.94 },      // 朝左比噓、另一手往右指
      wave: { src: 'grandpa-wave.png' },
      eyes: { src: 'duo-eyes-closed.png' },          // 兩人牽手閉眼（小安在左）
      hide: { src: 'duo-hide.png' },                 // 小安躲在爺爺身後（左）
      comfort: { src: 'duo-comfort.png' }            // 小安抱著爺爺的手臂（左）
    },
    dnBrachio: {
      blink: { src: 'brachio-blink.png' },           // 脖子彎下來、頭往左下伸（很扁）；放第一個，字幕圓框才看得到臉
      tall: { src: 'brachio-tall.png' }              // 脖子往上伸直、叼著葉子（很瘦長）
    },
    dnTrex: {
      roar: { src: 'trex-roar.png' },
      itch: { src: 'trex-itch.png' },
      lookUp: { src: 'trex-look-up.png' }
    },
    dnTrike: {
      chew: { src: 'trike-chew.png' },
      lookUp: { src: 'trike-look-up.png' },
      cold: { src: 'trike-cold.png' }
    },
    dnBabies: { play: { src: 'baby-trikes.png' } },
    dnDigger: { brush: { src: 'digger.png' } },
    dnBird: { tilt: { src: 'sparrow-tilt.png' } },
    dnFlock: { fly: { src: 'birds-flock.png' } }     // 五隻麻雀圍一圈，中間空的
  },
  taps: {
    dnAn: ['hop', 'hearts'],
    dnGrandpa: ['nod', 'hearts'],
    dnBrachio: ['nod', 'hearts'],
    dnTrex: ['wiggle', 'sparkle'],
    dnTrike: ['nod', 'sparkle'],
    dnBabies: ['hop', 'hearts'],
    dnDigger: ['nod', 'sparkle'],
    dnBird: ['hop', 'notes'],
    dnFlock: ['wiggle', 'notes']
  },
  pages: [
    { // 1 博物館大廳：小安走進來，抬頭看三副恐龍骨頭；博士爺爺走過來彎腰打招呼
      bg: 'bg-museum.jpg',
      actors: [
        { id: 'dnAn', pose: 'wow', x: -12, y: 96, h: 44 },
        { id: 'dnGrandpa', pose: 'bend', x: 114, y: 96, h: 60 }
      ],
      cues: [
        { l: 0, at: 1.0, id: 'dnAn', x: 30, dur: 1.6 },               // 「小安來到恐龍博物館」
        { l: 1, id: 'dnAn', anim: 'hop' },                            // 「哇！」
        { l: 1, at: 0.9, fx: 'sparkle', x: 30, y: 20 },               // 「好大的骨頭！」
        { l: 1, at: 1.2, fx: 'sparkle', x: 50, y: 38 },
        { l: 1, at: 1.5, fx: 'sparkle', x: 72, y: 42 },
        { l: 1, at: 0.6, id: 'dnGrandpa', x: 68, dur: 1.6 },          // 爺爺走過來
        { l: 2, id: 'dnGrandpa', anim: 'nod' },                       // 「小朋友好」
        { l: 2, at: 2.3, fx: 'sparkle', x: 50, y: 36 },               // 「化石」
        { l: 3, id: 'dnAn', anim: 'wiggle' },                         // 「化石是什麼呀？」
        { l: 3, at: 0.8, id: 'dnAn', anim: 'nod' }
      ]
    },
    { // 2 玻璃櫃前：爺爺指著櫃子裡的牙齒和骨頭化石；兩人牽手閉上眼睛，冒出綠色光點
      bg: 'bg-museum-case.jpg',
      actors: [
        { id: 'dnAn', pose: 'wow', x: 13, y: 96, h: 44 },
        { id: 'dnGrandpa', pose: 'explain', x: 37, y: 95, h: 60 }
      ],
      cues: [
        { l: 0, id: 'dnGrandpa', anim: 'nod' },                       // 「化石」
        { l: 0, at: 2.4, fx: 'sparkle', x: 64, y: 38 },               // 「恐龍骨頭」
        { l: 0, at: 2.6, fx: 'sparkle', x: 82, y: 36 },
        { l: 1, at: 0.8, fx: 'sparkle', x: 64, y: 38 },               // 「變成了石頭」
        { l: 1, at: 1.8, id: 'dnGrandpa', anim: 'nod' },              // 「好硬喔」
        { l: 2, id: 'dnAn', anim: 'hop' },                            // 「那恐龍現在在哪裡呢？」
        { l: 2, at: 1.3, id: 'dnAn', anim: 'wiggle' },
        { l: 3, at: 0.1, id: 'dnAn', hide: true },                    // 「閉上眼睛」
        { l: 3, at: 0.1, id: 'dnGrandpa', pose: 'eyes', x: 27, y: 96, h: 55 },
        { l: 3, at: 0.3, fx: 'sparkle', x: 27, y: 50 },
        { l: 3, at: 1.4, id: 'dnGrandpa', loop: 'float' },            // 「我們回到好久，好久以前」
        { l: 3, at: 2.0, fx: 'sparkle', x: 14, y: 60 },
        { l: 3, at: 2.6, fx: 'sparkle', x: 40, y: 56 },
        { l: 3, at: 3.2, fx: 'sparkle', x: 27, y: 44 }
      ]
    },
    { // 3 好久以前的大地：好高好高的腕龍在右邊吃樹頂的葉子；小安和爺爺小小的站在左下，只到牠的腳；腕龍低頭眨眼歡迎
      bg: 'bg-jurassic.jpg',
      actors: [
        { id: 'dnAn', pose: 'wow', x: 13, y: 95, h: 20 },
        { id: 'dnGrandpa', pose: 'pointUp', x: 25, y: 95, h: 28 },
        { id: 'dnBrachio', pose: 'tall', x: 64, y: 95, h: 86, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.8, fx: 'sparkle', x: 19, y: 64 },               // 「那時候」
        { l: 0, at: 2.1, id: 'dnAn', anim: 'wiggle' },                // 「一個人都沒有」
        { l: 1, at: 0.2, id: 'dnBrachio', show: true },               // 「這是腕龍」
        { l: 1, at: 0.3, fx: 'sparkle', x: 64, y: 60 },
        { l: 1, at: 1.6, id: 'dnGrandpa', anim: 'nod' },              // 「牠的頭」
        { l: 1, at: 1.9, fx: 'sparkle', x: 55, y: 22 },               // 「好高」
        { l: 1, at: 2.7, fx: 'sparkle', x: 55, y: 14 },               // 「好高」
        { l: 2, id: 'dnBrachio', anim: 'nod' },                       // 「嗨！」
        { l: 2, at: 1.2, id: 'dnBrachio', anim: 'wiggle' },           // 「我最愛吃」
        { l: 2, at: 2.8, fx: 'sparkle', x: 52, y: 20 },               // 「葉子」
        { l: 3, id: 'dnAn', anim: 'hop' },                            // 「哇！」
        { l: 3, at: 1.1, id: 'dnAn', anim: 'hop' },                   // 「四層樓一樣高」
        { l: 4, id: 'dnBrachio', pose: 'blink', x: 64, y: 95, h: 64 },  // 「歡迎你們」低頭眨眼
        { l: 4, at: 0.2, id: 'dnBrachio', anim: 'nod' },
        { l: 4, at: 1.0, fx: 'hearts', x: 30, y: 60 }                 // 「小客人」
      ]
    },
    { // 4 蕨類平原：暴龍從右邊走來吼（好笑不可怕）；小安躲在爺爺身後；暴龍手太短抓不到癢
      bg: 'bg-plain.jpg',
      actors: [
        { id: 'dnGrandpa', pose: 'hide', x: 24, y: 95, h: 54 },
        { id: 'dnTrex', pose: 'roar', x: 116, y: 93, h: 66 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'dnTrex', x: 72, dur: 2.0 },             // 「暴龍出現了」
        { l: 1, id: 'dnTrex', anim: 'hop' },                          // 「吼！」
        { l: 1, at: 1.0, id: 'dnTrex', anim: 'nod' },                 // 「我是暴龍！」
        { l: 1, at: 2.2, fx: 'sparkle', x: 64, y: 36 },               // 「牙齒」
        { l: 1, at: 2.9, id: 'dnTrex', anim: 'wiggle' },              // 「又大又尖」
        { l: 2, id: 'dnGrandpa', anim: 'wiggle' },                    // 「牠會吃我嗎？」
        { l: 3, id: 'dnGrandpa', anim: 'nod' },                       // 「別怕」
        { l: 3, at: 2.8, fx: 'hearts', x: 22, y: 50 },                // 「我們很安全」
        { l: 4, id: 'dnTrex', pose: 'itch', anim: 'wiggle' },         // 「唉」
        { l: 4, at: 1.0, id: 'dnTrex', anim: 'wiggle' },              // 「我的手好短」
        { l: 4, at: 2.1, id: 'dnTrex', anim: 'wiggle' },              // 「抓不到癢」
        { l: 4, at: 2.5, id: 'dnTrex', anim: 'wiggle' }
      ]
    },
    { // 5 蕨類平原：三角龍嚼著蕨類、轉頭對小安笑，河對岸有三隻寶寶；小安蹲下來比「三」
      bg: 'bg-plain.jpg',
      actors: [
        { id: 'dnGrandpa', pose: 'explain', x: 12, y: 95, h: 58 },
        { id: 'dnAn', pose: 'wow', x: 31, y: 96, h: 44 },
        { id: 'dnTrike', pose: 'chew', x: 64, y: 93, h: 50 },
        { id: 'dnBabies', pose: 'play', x: 89, y: 71, h: 20 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'dnTrike', anim: 'nod' },                // 「三角龍」
        { l: 0, at: 1.6, fx: 'sparkle', x: 52, y: 58 },               // 「三根角」
        { l: 1, at: 2.0, fx: 'sparkle', x: 62, y: 56 },               // 「像盾牌的骨頭」
        { l: 1, at: 2.3, id: 'dnGrandpa', anim: 'nod' },
        { l: 2, id: 'dnTrike', anim: 'nod' },                         // 「我喜歡吃草」
        { l: 2, at: 0.8, id: 'dnTrike', anim: 'wiggle' },
        { l: 2, at: 1.6, id: 'dnBabies', anim: 'hop' },               // 「不喜歡打架」
        { l: 3, id: 'dnAn', pose: 'three', anim: 'nod' },             // 「一」
        { l: 3, at: 0.3, id: 'dnAn', anim: 'nod' },                   // 「二」
        { l: 3, at: 0.7, id: 'dnAn', anim: 'nod' },                   // 「三！」
        { l: 3, at: 1.3, id: 'dnAn', anim: 'hop' },                   // 「你的角好酷！」
        { l: 3, at: 1.7, fx: 'sparkle', x: 52, y: 58 }
      ]
    },
    { // 6 傍晚的平原：大家都抬頭看右上方的天空，一顆大石頭拖著亮光飛向遠方的地平線
      bg: 'bg-plain-dusk.jpg',
      actors: [
        { id: 'dnGrandpa', pose: 'explain', x: 12, y: 95, h: 58 },
        { id: 'dnAn', pose: 'pointSky', x: 30, y: 96, h: 44 },
        { id: 'dnTrex', pose: 'lookUp', x: 54, y: 93, h: 54 },
        { id: 'dnTrike', pose: 'lookUp', x: 82, y: 94, h: 40 }
      ],
      cues: [
        { l: 0, at: 1.3, fx: 'sparkle', x: 92, y: 10 },               // 「天上飛來」
        { l: 0, at: 1.6, id: 'dnAn', anim: 'nod' },
        { l: 0, at: 2.4, fx: 'sparkle', x: 92, y: 10 },               // 「好大的石頭」
        { l: 1, id: 'dnTrex', anim: 'hop' },                          // 「咦？」
        { l: 1, at: 1.3, fx: 'sparkle', x: 92, y: 10 },               // 「好亮的」
        { l: 1, at: 2.0, id: 'dnTrex', anim: 'wiggle' },              // 「是什麼？」
        { l: 2, id: 'dnTrex', anim: 'hop' },                          // 「轟隆！」
        { l: 2, at: 0.05, id: 'dnTrike', anim: 'hop' },
        { l: 2, at: 0.1, id: 'dnAn', anim: 'hop' },
        { l: 2, at: 1.6, fx: 'sparkle', x: 93, y: 32 },               // 「掉在好遠的地方」
        { l: 3, id: 'dnGrandpa', anim: 'nod' },                       // 「從太空掉下來的大石頭」
        { l: 3, at: 2.6, id: 'dnGrandpa', anim: 'nod' },              // 「叫做隕石」
        { l: 3, at: 2.7, fx: 'sparkle', x: 90, y: 12 }
      ]
    },
    { // 7 灰灰的平原：天變冷、植物變黃；三角龍縮著身體找草吃；小安抱著爺爺的手臂；最後三角龍慢慢走遠不見
      bg: 'bg-plain-gray.jpg',
      actors: [
        { id: 'dnGrandpa', pose: 'comfort', x: 24, y: 95, h: 56 },
        { id: 'dnTrike', pose: 'cold', x: 69, y: 93, h: 40 }
      ],
      cues: [
        { l: 0, at: 1.0, fx: 'puff', x: 40, y: 20 },                  // 「灰塵飛上天」
        { l: 0, at: 2.6, fx: 'puff', x: 60, y: 14 },                  // 「把太陽遮住了」
        { l: 1, at: 0.5, id: 'dnTrike', anim: 'wiggle' },             // 「天氣變冷了」
        { l: 1, at: 0.9, id: 'dnTrike', anim: 'wiggle' },
        { l: 1, at: 2.0, id: 'dnGrandpa', anim: 'nod' },              // 「都變少了」
        { l: 2, id: 'dnTrike', anim: 'wiggle' },                      // 「好冷喔」
        { l: 2, at: 0.4, id: 'dnTrike', anim: 'wiggle' },
        { l: 2, at: 1.6, id: 'dnTrike', anim: 'nod' },                // 「我找不到草吃」
        { l: 3, id: 'dnGrandpa', anim: 'nod' },                       // 「後來」
        { l: 3, at: 0.4, id: 'dnTrike', flip: true },                 // 慢慢走遠
        { l: 3, at: 0.5, id: 'dnTrike', x: 122, dur: 1.4 },
        { l: 3, at: 1.9, id: 'dnTrike', hide: true }                  // 「恐龍就不見了」
      ]
    },
    { // 8 剖面：地底的恐龍化石被一層層泥土蓋住；地上，挖化石的阿姨刷出骨頭；小安和爺爺蹲在左邊看，小安拍手
      bg: 'bg-dig.jpg',
      actors: [
        { id: 'dnAn', pose: 'clap', x: 15, y: 43, h: 30 },
        { id: 'dnGrandpa', pose: 'crouch', x: 33, y: 43, h: 39 },
        { id: 'dnDigger', pose: 'brush', x: 87, y: 43, h: 34 }
      ],
      cues: [
        { l: 0, at: 0.4, fx: 'sparkle', x: 40, y: 78 },               // 「恐龍的骨頭」
        { l: 0, at: 1.5, fx: 'sparkle', x: 50, y: 56 },               // 「泥土」
        { l: 0, at: 2.2, fx: 'sparkle', x: 50, y: 64 },               // 「沙子」
        { l: 1, at: 2.4, fx: 'sparkle', x: 30, y: 82 },               // 「變成了化石」
        { l: 1, at: 2.6, fx: 'sparkle', x: 58, y: 80 },
        { l: 2, id: 'dnGrandpa', anim: 'nod' },                       // 「我們挖出化石」
        { l: 2, at: 0.3, id: 'dnDigger', anim: 'wiggle' },
        { l: 2, at: 0.8, id: 'dnDigger', anim: 'wiggle' },
        { l: 2, at: 1.0, fx: 'sparkle', x: 69, y: 38 },
        { l: 2, at: 1.9, id: 'dnGrandpa', anim: 'nod' },              // 「恐龍的樣子」
        { l: 3, id: 'dnAn', anim: 'hop' },                            // 「所以」
        { l: 3, at: 1.2, id: 'dnAn', anim: 'hop' },                   // 「看到恐龍！」
        { l: 3, at: 1.4, fx: 'hearts', id: 'dnAn' }
      ]
    },
    { // 9 回到博物館大廳：小安睜開眼睛有點捨不得；爺爺彎腰比「噓」，另一手指向右邊的落地窗
      bg: 'bg-museum.jpg',
      actors: [
        { id: 'dnAn', pose: 'sad', x: 30, y: 96, h: 44 },
        { id: 'dnGrandpa', pose: 'shh', x: 62, y: 96, h: 60 }
      ],
      cues: [
        { at: 0.1, fx: 'sparkle', x: 30, y: 52 },                     // 睜開眼睛
        { l: 0, at: 1.2, id: 'dnAn', anim: 'wiggle' },                // 「恐龍全部都不見了嗎？」
        { l: 1, id: 'dnGrandpa', anim: 'nod' },                       // 「沒有喔」
        { l: 1, at: 1.5, id: 'dnGrandpa', anim: 'nod' },              // 「親戚」
        { l: 1, at: 2.8, fx: 'sparkle', x: 91, y: 40 },               // 「窗外」
        { l: 2, id: 'dnAn', pose: 'wow', anim: 'hop' },               // 「真的嗎？」
        { l: 2, at: 0.8, id: 'dnAn', x: 36, dur: 0.6 }                // 「在哪裡？」
      ]
    },
    { // 10 落地窗前：樹枝上的小麻雀歪頭打招呼；窗台左邊是暴龍腳印模型；小安趴在窗邊，一手指小鳥、一手指腳印
      bg: 'bg-window.jpg',
      actors: [
        { id: 'dnBird', pose: 'tilt', x: 50, y: 34.5, h: 18, hidden: true },
        { id: 'dnAn', pose: 'lean', flip: true, x: 69, y: 97, h: 46 },
        { id: 'dnGrandpa', pose: 'explain', flip: true, x: 88, y: 95, h: 60 }
      ],
      cues: [
        { at: 0.05, id: 'dnBird', show: true, anim: 'hop' },          // 「嗨！」
        { at: 0.1, fx: 'notes', x: 50, y: 18 },
        { l: 0, at: 1.0, id: 'dnBird', anim: 'hop' },                 // 「恐龍的親戚喔！」
        { l: 1, id: 'dnGrandpa', anim: 'nod' },                       // 「在暴龍以前」
        { l: 1, at: 0.3, fx: 'sparkle', x: 15, y: 44 },
        { l: 1, at: 2.0, id: 'dnGrandpa', anim: 'nod' },              // 「小恐龍」
        { l: 1, at: 3.2, fx: 'sparkle', x: 50, y: 24 },               // 「羽毛」
        { l: 2, at: 0.9, id: 'dnBird', anim: 'wiggle' },              // 「變成了小鳥」
        { l: 2, at: 1.8, fx: 'sparkle', id: 'dnBird' },
        { l: 3, id: 'dnAn', anim: 'hop' },                            // 「小鳥的腳」
        { l: 3, at: 0.6, fx: 'sparkle', x: 51, y: 34 },
        { l: 3, at: 1.6, fx: 'sparkle', x: 15, y: 50 },               // 「暴龍的腳」
        { l: 3, at: 2.1, id: 'dnAn', anim: 'hop' }                    // 「好像！」
      ]
    },
    { // 11 傍晚的公園：小安背著背包往右走、對樹上的小鳥揮手；一群麻雀飛起來繞著她；爺爺在博物館門口揮手說再見
      bg: 'bg-park-dusk.jpg',
      actors: [
        { id: 'dnGrandpa', pose: 'wave', x: 30, y: 67, h: 40 },
        { id: 'dnAn', pose: 'wave', x: 40, y: 97, h: 44 },
        { id: 'dnBird', pose: 'tilt', x: 84, y: 64, h: 11 },
        { id: 'dnFlock', pose: 'fly', x: 58, y: 96, h: 66, hidden: true, loop: 'float' }  // y 比小安小＝在她後面，下面兩隻才不會擋住腳
      ],
      cues: [
        { l: 0, at: 0.4, id: 'dnAn', x: 58, dur: 1.6 },               // 「回家的路上」
        { l: 0, at: 0.6, id: 'dnGrandpa', anim: 'nod' },
        { l: 0, at: 2.4, fx: 'sparkle', x: 88, y: 16 },               // 「好多小鳥」
        { l: 1, id: 'dnAn', anim: 'hop' },                            // 「嗨！」
        { l: 1, at: 1.4, id: 'dnAn', anim: 'nod' },                   // 「你們好！」
        { l: 2, id: 'dnBird', anim: 'hop' },                          // 「嗨！小安」
        { l: 2, at: 0.2, fx: 'notes', id: 'dnBird' },
        { l: 2, at: 1.0, id: 'dnFlock', show: true },                 // 一群小鳥飛起來繞著她
        { l: 2, at: 1.1, fx: 'sparkle', x: 58, y: 70 },
        { l: 3, id: 'dnGrandpa', anim: 'nod' },                       // 「恐龍去哪裡了？」
        { l: 4, at: 1.4, fx: 'sparkle', x: 50, y: 80 },               // 「大恐龍變成化石」
        { l: 4, at: 2.2, id: 'dnAn', anim: 'hop' },                   // 「小鳥親戚在天上飛」
        { l: 4, at: 2.6, fx: 'hearts', x: 58, y: 40 },
        { l: 4, at: 3.4, fx: 'notes', x: 84, y: 50 }
      ]
    }
  ]
});
