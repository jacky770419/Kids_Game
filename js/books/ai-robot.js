/* 機器人都有AI嗎？：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 ai-robot-script.js。
   AI 系列，角色跟《哪一張是AI畫的？》《小圓認識貓咪》同一組（大小照 ai-picture.js、ai-cat.js），但圖檔都是這本自己的。
   角色 id 一律 ar 開頭：小葵（arKiki）、小圓（arDot）、爸爸（arDad）、積木機器人小方（arFang）、綠色玩具機器人（arToy）。
   全書同一間客廳 bg-living：矮木桌 x 4–30、桌腳 y 64；粉藍圓地毯 x 9–88、y 69–97；右邊沙發 x 55–88；地板 y 62 以下。
   大小：小葵站著 h 50、爸爸站著 h 64，坐、跪、趴的姿勢用 k 縮（h 不變）；小圓 h 27～28；小方 h 19（到小葵膝蓋上一點，
   跟 kiki-hold-fang 裡抱著的大小一致）；玩具機器人 h 13（大人手掌大）。
   小方是積木玩具，不會動：loop still，分鏡裡從來不給它 anim（點它才會抖一下）。
   方向（原圖）：kiki-sit-talk 跪坐往左上指；kiki-hips 正面；kiki-squint 跪坐往右湊；kiki-lie-watch 趴著頭在右、朝右；
   kiki-count8 踮腳往右上指；kiki-point-screen 跪坐往左指、頭轉右；kiki-hold-fang 跪坐朝右舉小方；kiki-walk-fang 彎腰往右走；
   dad-point-head 盤腿坐、往左下指、一手點太陽穴；dad-pat 彎腰往左下伸手；dad-phone 盤腿坐、手機在右手邊（這本翻面，手機靠小葵）；
   dad-sit 盤腿坐朝左；dad-laugh 站著大笑朝左；dot-watch 眼睛往右；dot-happy 正面；dot-excited 朝右；toy-robot 朝右走（這本翻面往左走向小葵）。 */
StoryData.addBook('ai-robot', {
  color: '#9CCBF2',
  cover: { bg: 'bg-living.jpg', actor: 'arKiki', pose: 'holdFang' },
  voices: {
    '小葵': { actor: 'arKiki', color: '#F7B8CB' },
    '小圓': { actor: 'arDot', color: '#8EC2F5' },
    '爸爸': { actor: 'arDad', color: '#F2C97E' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    arKiki: {
      sitTalk: { src: 'kiki-sit-talk.png', k: 0.76 },        // 跪坐、往左上指、開心說話
      hips: { src: 'kiki-hips.png' },                        // 雙手叉腰、嘟嘴，正面
      squint: { src: 'kiki-squint.png', k: 0.74 },           // 跪坐往右湊、認真看
      lieWatch: { src: 'kiki-lie-watch.png', k: 0.62 },      // 趴著、雙手撐下巴，頭在右、朝右看
      count8: { src: 'kiki-count8.png', k: 0.98 },           // 踮腳往右上指
      pointScreen: { src: 'kiki-point-screen.png', k: 0.76 }, // 跪坐往左指、頭轉右
      holdFang: { src: 'kiki-hold-fang.png', k: 0.76 },      // 跪坐朝右，雙手把小方舉在面前
      walkFang: { src: 'kiki-walk-fang.png', k: 0.85 }       // 彎腰往右走，扶著小方一步一步走
    },
    arDot: {
      happy: { src: 'dot-happy.png' },                       // 彎彎笑臉、天線亮
      watch: { src: 'dot-watch.png' },                       // 好奇地看，眼睛往右
      excited: { src: 'dot-excited.png' }                    // 星星眼往右衝
    },
    arDad: {
      sit: { src: 'dad-sit.png', k: 0.62 },                  // 盤腿坐、雙手放膝蓋，朝左
      pointHead: { src: 'dad-point-head.png', k: 0.62 },     // 盤腿坐、往左下指、一手點太陽穴
      pat: { src: 'dad-pat.png', k: 0.9 },                   // 彎腰往左下伸手（剛把玩具放到地上）
      laugh: { src: 'dad-laugh.png' },                       // 站著摸肚子仰頭大笑，朝左
      phone: { src: 'dad-phone.png', k: 0.64 }               // 盤腿坐、舉手機（螢幕上對話泡泡三個點）
    },
    arFang: {
      stand: { src: 'fang-stand.png' }                       // 積木機器人小方，正面站好、一動也不動
    },
    arToy: {
      walk: { src: 'toy-robot.png' }                         // 綠色上發條玩具機器人，朝右走
    }
  },
  taps: {
    arKiki: ['hop', 'hearts'],
    arDot: ['hop', 'sparkle'],
    arDad: ['nod', 'hearts'],
    arFang: ['wiggle', 'sparkle'],
    arToy: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 小葵跪坐在地毯上，對著積木機器人小方下指令；小圓在地毯上、矮桌旁好奇地看
      bg: 'bg-living.jpg',
      actors: [
        { id: 'arDot', pose: 'watch', x: 15, y: 85, h: 27 },
        { id: 'arFang', pose: 'stand', x: 38, y: 89, h: 19, loop: 'still' },
        { id: 'arKiki', pose: 'sitTalk', x: 62, y: 94, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'arKiki', anim: 'nod' },                    // 「小葵用積木」
        { l: 0, at: 0.9, fx: 'sparkle', id: 'arFang' },
        { l: 0, at: 2.1, fx: 'sparkle', id: 'arFang' },                  // 「做了一個機器人」
        { l: 0, at: 2.3, id: 'arKiki', anim: 'hop' },
        { l: 1, id: 'arKiki', anim: 'hop' },                             // 「它叫小方」
        { l: 1, at: 0.5, fx: 'sparkle', id: 'arFang' },
        { l: 1, at: 1.3, id: 'arKiki', anim: 'nod' },                    // 「小方，」
        { l: 1, at: 2.0, id: 'arKiki', anim: 'wiggle' },                 // 「走路！」
        { l: 2, at: 0.7, id: 'arDot', anim: 'nod' },                     // 「一動也不動」（小方真的不動）
        { l: 2, at: 1.5, id: 'arKiki', anim: 'nod' }
      ]
    },
    { // 2 小葵叉腰嘟嘴看小方；小圓滾到小方旁邊，笑著說話
      bg: 'bg-living.jpg',
      actors: [
        { id: 'arDot', pose: 'watch', x: 15, y: 85, h: 27 },
        { id: 'arFang', pose: 'stand', x: 38, y: 89, h: 19, loop: 'still' },
        { id: 'arKiki', pose: 'hips', x: 64, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, id: 'arKiki', anim: 'nod' },                             // 「小方，」
        { l: 0, at: 0.8, id: 'arKiki', anim: 'hop' },                    // 「舉手！」
        { l: 1, at: 0.4, id: 'arDot', x: 23, y: 91, dur: 1.4 },          // 「小圓會動」：滾到小方旁邊
        { l: 1, at: 1.7, id: 'arDot', pose: 'happy', anim: 'hop' },      // 「也會說話」
        { l: 1, at: 1.8, fx: 'sparkle', id: 'arDot' },
        { l: 1, at: 3.2, id: 'arKiki', anim: 'wiggle' },                 // 「小方怎麼不會？」
        { l: 1, at: 4.0, id: 'arKiki', anim: 'nod' },
        { l: 2, id: 'arDot', anim: 'wiggle' },                           // 「叮！」
        { l: 2, at: 0.1, fx: 'sparkle', id: 'arDot' },
        { l: 2, at: 0.9, fx: 'sparkle', id: 'arFang' },                  // 「小方不會自己動」
        { l: 2, at: 1.6, id: 'arDot', anim: 'nod' },
        { l: 2, at: 2.7, id: 'arDot', anim: 'nod' },                     // 「也沒有會學的腦袋」
        { l: 2, at: 3.3, id: 'arKiki', anim: 'nod' }
      ]
    },
    { // 3 爸爸坐到旁邊，一手指著小方、一手點自己的頭；小葵往前湊、認真看
      bg: 'bg-living.jpg',
      actors: [
        { id: 'arKiki', pose: 'squint', x: 18, y: 95, h: 50 },
        { id: 'arFang', pose: 'stand', x: 38, y: 89, h: 19, loop: 'still' },
        { id: 'arDad', pose: 'pointHead', x: 64, y: 93, h: 64 }
      ],
      cues: [
        { l: 0, id: 'arDad', anim: 'nod' },                              // 「機器人」
        { l: 0, at: 0.2, fx: 'sparkle', id: 'arFang' },
        { l: 0, at: 1.3, id: 'arDad', anim: 'nod' },                     // 「會自己動」
        { l: 0, at: 2.3, fx: 'sparkle', id: 'arFang' },                  // 「機器身體」
        { l: 0, at: 2.9, id: 'arKiki', anim: 'nod' },
        { l: 1, id: 'arDad', anim: 'nod' },                              // 「電腦會學、會猜」
        { l: 1, at: 0.6, fx: 'sparkle', id: 'arDad' },
        { l: 1, at: 1.4, fx: 'sparkle', id: 'arDad' },
        { l: 1, at: 3.0, id: 'arDad', anim: 'nod' },                     // 「人工智慧」
        { l: 1, at: 3.3, fx: 'sparkle', id: 'arDad' },
        { l: 1, at: 4.0, id: 'arKiki', anim: 'nod' },
        { l: 1, at: 5.7, fx: 'sparkle', id: 'arDad' },                   // 「AI」
        { l: 1, at: 5.9, id: 'arKiki', anim: 'hop' },
        { l: 2, id: 'arDad', anim: 'nod' },                              // 「AI就像」
        { l: 2, at: 1.6, fx: 'sparkle', id: 'arDad' },                   // 「機器的腦袋」
        { l: 2, at: 1.9, id: 'arKiki', anim: 'nod' }
      ]
    },
    { // 4 爸爸彎腰把綠色玩具機器人放到地上，按一下，它一直往前走（走向小葵）；小葵趴著看；答對了爸爸大笑
      bg: 'bg-living.jpg',
      actors: [
        { id: 'arKiki', pose: 'lieWatch', x: 26, y: 96, h: 50 },
        { id: 'arToy', pose: 'walk', flip: true, x: 66, y: 92, h: 13, loop: 'still', hidden: true },
        { id: 'arDad', pose: 'pat', x: 80, y: 93, h: 64 }
      ],
      cues: [
        { l: 0, id: 'arDad', anim: 'nod' },                              // 「猜一猜」
        { l: 0, at: 1.3, id: 'arToy', show: true },                      // 「這個玩具機器人」
        { l: 0, at: 1.4, fx: 'sparkle', id: 'arToy' },
        { l: 0, at: 2.9, id: 'arToy', anim: 'nod' },                     // 「按一下」
        { l: 0, at: 3.5, id: 'arToy', x: 58, dur: 1.4 },                 // 「就往前走」
        { l: 0, at: 4.0, id: 'arKiki', anim: 'nod' },
        { l: 0, at: 5.2, fx: 'sparkle', id: 'arToy' },                   // 「它有AI嗎？」
        { l: 0, at: 5.4, id: 'arDad', anim: 'nod' },
        { l: 1, id: 'arKiki', anim: 'nod' },                             // 「它只會照設定」
        { l: 1, at: 1.2, id: 'arToy', x: 50, dur: 1.4 },                 // 「一直往前走」
        { l: 2, id: 'arKiki', anim: 'hop' },                             // 「沒有AI！」
        { l: 2, at: 0.4, fx: 'sparkle', id: 'arKiki' },
        { l: 3, id: 'arDad', pose: 'laugh', anim: 'hop' },               // 「答對了！」
        { l: 3, at: 0.3, fx: 'hearts', id: 'arDad' },
        { l: 3, at: 1.5, id: 'arToy', anim: 'wiggle' },                  // 「這個玩具機器人」
        { l: 3, at: 2.8, id: 'arDad', anim: 'nod' },                     // 「沒有AI」
        { l: 3, at: 3.0, id: 'arKiki', anim: 'nod' }
      ]
    },
    { // 5 爸爸坐著舉起手機，螢幕上一個對話小泡泡；小葵踮腳指著手機、眼睛發亮
      bg: 'bg-living.jpg',
      actors: [
        { id: 'arKiki', pose: 'count8', x: 36, y: 96, h: 50 },
        { id: 'arDad', pose: 'phone', flip: true, x: 64, y: 93, h: 64 }
      ],
      cues: [
        { l: 0, id: 'arDad', anim: 'nod' },                              // 「那爸爸的手機呢？」
        { l: 0, at: 0.9, fx: 'sparkle', id: 'arDad' },
        { l: 0, at: 1.9, id: 'arDad', anim: 'wiggle' },                  // 「它不會走路」
        { l: 1, id: 'arKiki', anim: 'hop' },                             // 「手機會回答問題！」
        { l: 1, at: 0.3, fx: 'sparkle', id: 'arDad' },
        { l: 1, at: 1.7, id: 'arKiki', anim: 'nod' },                    // 「裡面有AI！」
        { l: 1, at: 2.1, fx: 'sparkle', id: 'arDad' },
        { l: 1, at: 2.4, id: 'arKiki', anim: 'hop' },
        { l: 2, id: 'arDad', anim: 'nod' },                              // 「對！」
        { l: 2, at: 1.0, fx: 'sparkle', id: 'arDad' },                   // 「有的AI沒有身體」
        { l: 2, at: 2.9, id: 'arDad', anim: 'nod' },                     // 「住在手機和電腦裡」
        { l: 2, at: 3.3, fx: 'sparkle', id: 'arDad' },
        { l: 2, at: 4.4, id: 'arKiki', anim: 'nod' }
      ]
    },
    { // 6 小葵指著左邊的小圓、轉頭跟爸爸說；小圓轉一圈、天線一閃，笑臉
      bg: 'bg-living.jpg',
      actors: [
        { id: 'arDot', pose: 'happy', x: 17, y: 90, h: 28 },
        { id: 'arKiki', pose: 'pointScreen', x: 46, y: 94, h: 50 },
        { id: 'arDad', pose: 'sit', x: 77, y: 93, h: 64 }
      ],
      cues: [
        { l: 0, id: 'arKiki', anim: 'nod' },                             // 「小圓」
        { l: 0, at: 0.6, id: 'arDot', anim: 'hop' },                     // 「會動」
        { l: 0, at: 1.4, id: 'arDot', anim: 'nod' },                     // 「也會聽我說話」
        { l: 1, id: 'arDot', anim: 'wiggle' },                           // 「叮！」
        { l: 1, at: 0.4, id: 'arDot', anim: 'spin' },                    // 轉一圈
        { l: 1, at: 0.7, fx: 'sparkle', id: 'arDot' },                   //   天線一閃
        { l: 1, at: 1.6, id: 'arDot', anim: 'nod' },                     // 「機器人的身體」
        { l: 1, at: 2.4, id: 'arDot', anim: 'hop' },                     // 「也有AI」
        { l: 1, at: 2.5, fx: 'sparkle', id: 'arDot' },
        { l: 1, at: 2.6, id: 'arDad', anim: 'nod' },
        { l: 2, id: 'arKiki', anim: 'hop' },                             // 「所以，」
        { l: 2, at: 1.0, id: 'arKiki', anim: 'nod' },                    // 「小圓是有AI的機器人！」
        { l: 2, at: 1.7, fx: 'sparkle', id: 'arDot' },
        { l: 2, at: 2.3, id: 'arDot', anim: 'hop' },
        { l: 2, at: 2.7, fx: 'hearts', id: 'arKiki' }
      ]
    },
    { // 7 小葵把小方舉在面前看它的圓點眼睛，笑了；爸爸盤腿坐著說明
      bg: 'bg-living.jpg',
      actors: [
        { id: 'arKiki', pose: 'holdFang', x: 36, y: 94, h: 50 },
        { id: 'arDad', pose: 'sit', x: 72, y: 93, h: 64 }
      ],
      cues: [
        { l: 0, id: 'arKiki', anim: 'nod' },                             // 「那小方呢？」
        { l: 0, at: 0.5, fx: 'sparkle', x: 43, y: 66 },
        { l: 1, id: 'arDad', anim: 'nod' },                              // 「小方是積木玩具」
        { l: 1, at: 0.8, fx: 'sparkle', x: 43, y: 66 },
        { l: 1, at: 2.2, id: 'arDad', anim: 'nod' },                     // 「不會自己動」
        { l: 1, at: 3.6, id: 'arDad', anim: 'nod' },                     // 「也沒有AI」
        { l: 1, at: 3.9, id: 'arKiki', anim: 'nod' },
        { l: 2, id: 'arDad', anim: 'nod' },                              // 「所以，機器人不一定有AI」
        { l: 2, at: 1.5, id: 'arDad', anim: 'nod' },
        { l: 2, at: 3.1, id: 'arDad', anim: 'nod' },                     // 「AI也不一定有身體」
        { l: 2, at: 4.5, id: 'arKiki', anim: 'nod' },
        { l: 3, id: 'arKiki', anim: 'hop' },                             // 「沒關係」
        { l: 3, at: 1.0, id: 'arKiki', anim: 'wiggle' },                 // 「我來當小方的腦袋！」
        { l: 3, at: 2.1, fx: 'hearts', id: 'arKiki' },
        { l: 3, at: 2.3, id: 'arDad', anim: 'nod' }
      ]
    },
    { // 8 小葵扶著小方一步一步走過地毯、學機器人說話；小圓星星眼跟在後面滾；爸爸站著大笑
      bg: 'bg-living.jpg',
      actors: [
        { id: 'arDot', pose: 'excited', x: -8, y: 91, h: 27 },
        { id: 'arKiki', pose: 'walkFang', x: 24, y: 95, h: 50 },
        { id: 'arDad', pose: 'laugh', x: 86, y: 93, h: 64 }
      ],
      cues: [
        { l: 0, at: 0.5, id: 'arKiki', anim: 'nod' },                    // 「拿起小方」
        { l: 0, at: 1.8, id: 'arKiki', x: 31, dur: 0.45, anim: 'hop' },  // 「一步」
        { l: 0, at: 1.9, id: 'arDot', x: 5, dur: 0.8 },
        { l: 0, at: 2.4, id: 'arKiki', x: 38, dur: 0.45, anim: 'hop' },  // 「一步」
        { l: 0, at: 2.6, id: 'arDot', x: 12, dur: 0.8 },
        { l: 0, at: 3.0, id: 'arKiki', x: 48, dur: 1.0 },                // 「走過地毯」
        { l: 0, at: 3.1, id: 'arDot', x: 22, dur: 1.1 },
        { l: 1, id: 'arKiki', anim: 'wiggle' },                          // 「我是小方」
        { l: 1, at: 0.4, fx: 'sparkle', id: 'arKiki' },
        { l: 1, at: 1.3, id: 'arKiki', x: 55, dur: 0.6, anim: 'hop' },   // 「小葵就是我的腦袋！」
        { l: 1, at: 1.4, id: 'arDot', x: 30, dur: 0.7 },
        { l: 1, at: 2.1, id: 'arDot', anim: 'hop' },
        { l: 1, at: 2.4, id: 'arKiki', anim: 'nod' },
        { l: 1, at: 2.6, fx: 'hearts', id: 'arKiki' },
        { l: 2, id: 'arDad', anim: 'hop' },                              // 「真好玩的機器人！」
        { l: 2, at: 0.2, fx: 'hearts', id: 'arDad' },
        { l: 2, at: 0.9, id: 'arDad', anim: 'wiggle' },
        { l: 2, at: 1.0, fx: 'sparkle', id: 'arDot' }
      ]
    }
  ]
});
