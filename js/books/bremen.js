/* 不來梅樂隊：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 bremen-script.js。
   四隻老動物這本新畫：驢子（bmDonkey，紅圍巾）、獵狗（bmDog，藍項圈）、貓（bmCat，黃蝴蝶結）、公雞（bmRooster）；
   帶頭的強盜（bmRobber，紅白頭巾），另外兩個強盜只出現在群像裡（robbers-feast／flee 算帶頭的姿勢，robbers-shiver 是 bmGang）。
   角色 id 一律 bm 開頭。大小（站姿 h）：驢子 40～44、狗 24、貓坐 18～21、公雞 15～20、強盜 34～44。
   群像算說最多話的那個角色的姿勢：trio-look（p4）算貓；band-sing、peek-four、huddle、tower、tower-shout、animals-feast、
   rest-pair、donkey-rooster-sing 都算驢子。兔子 bmRabbits、小鳥 bmBirds、松鼠小鹿 bmFans、音符 bmNotes 是道具。
   p9 先用單隻的圖一隻一隻疊上去（狗 wag、貓 sing、公雞 proud 都朝左；驢子 dream 要 flip），公雞說「我是最高的」才換成整張 tower。
   兩個程式做的道具（_tts/art/_work/shots/bremen/make_props.py 產生，build_books 不會刪）：
     tower-shadow-soft.png  tower-shadow 半透明版，p9 疊在窗戶和牆上（月亮在右邊，影子落在左邊），p11 改用不透明的 tower-shadow 小小的出現在屋裡看出去的側窗
     window-closed.png      從 bg-window-night 剪下來的關著的窗戶（照窗框外圍黑線剪），p10 先蓋在打開的窗戶上，「震開了」才拿掉
   方向：驢子 dream／walk／bray／sing 朝右（p9 dream flip 朝左）、peek-four 驢子頭朝左；狗 lie／wag／sleep 朝左、paw／yelp 朝右；
   貓 sad／sing（cat-sill）／jump 朝左、branch 朝右、glow 原圖朝右（p13 flip 朝左對著強盜）；公雞 crow／sad／proud 朝左、spot 朝右；
   強盜 blow 朝右、tell 朝右、trip 往右撲；robbers-flee 往左跑；robbers-shiver 朝左。
   背景：bg-mill 磨坊門 x 20–36、麵粉袋 x 4–24、路面 y 70 以下；bg-tree-road 大樹 x 60–95、路 y 60–82；
   bg-road 大石頭 x 70–95、頂 y 49；bg-fence 籬笆最上面橫木 y 55.5（x 33–63）、窗台鬧鐘 x 82 y 44；
   bg-forest-night 大樹低樹枝 x 33–65 上緣 y 41、遠處小燈 x 92 y 45；bg-cabin-eve 後門 x 5–17、長桌 x 17–47、火爐 x 46–58、
   右側牆方窗 x 64–70 y 37–56、屋外院子 x 72 以後；bg-cabin-night 後門 x 5–17、火爐 x 46–62（爐前地板 y 62–72）、
   屋簷右端 x 76 y 25、院子稻草堆 x 84–98；bg-window-night／open 窗戶 x 11–41 y 19–60、牆腳 y 70；
   bg-cabin-morning 木門 x 46–61、窗台 x 64–83 上緣 y 56.5。 */
StoryData.addBook('bremen', {
  color: '#F2A65A',
  cover: { bg: 'bg-window-night.jpg', actor: 'bmDonkey', pose: 'tower' },
  voices: {
    '驢子': { actor: 'bmDonkey', color: '#A7B6C8' },
    '狗': { actor: 'bmDog', color: '#D9955A' },
    '貓': { actor: 'bmCat', color: '#F5C842' },
    '公雞': { actor: 'bmRooster', color: '#FF7A66' },
    '強盜': { actor: 'bmRobber', color: '#C9A0DC' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉，單獨一隻、臉清楚的放第一個
    bmDonkey: {
      dream: { src: 'donkey-dream.png' },           // 抬頭望右上、得意（p9 flip 朝左當塔底）
      walk: { src: 'donkey-walk.png' },             // 往右走、笑著說話
      sleep: { src: 'donkey-sleep.png' },           // 側躺打哈欠
      bray: { src: 'donkey-bray.png' },             // 趴著仰頭大叫，朝右
      band: { src: 'band-sing.png' },               // 四隻排一排往右走邊唱（群像）
      rest: { src: 'rest-pair.png' },               // 驢子和狗一起躺著休息（群像）
      peek: { src: 'peek-four.png' },               // 四隻擠在一起往左偷看（群像）
      huddle: { src: 'huddle.png' },                // 四隻圍一圈商量（群像）
      tower: { src: 'tower.png' },                  // 疊羅漢，朝左（群像）
      shout: { src: 'tower-shout.png' },            // 疊羅漢一起大叫（群像）
      feast: { src: 'animals-feast.png' },          // 四隻吃大餐（群像）
      sing: { src: 'donkey-rooster-sing.png' }      // 驢子唱歌、公雞站在頭上（兩隻一張圖）
    },
    bmDog: {
      paw: { src: 'dog-paw.png' },                  // 站著往右伸前腳邀請
      lie: { src: 'dog-lie.png' },                  // 趴著沒精神，朝左
      wag: { src: 'dog-wag.png' },                  // 站起來搖尾巴，朝左
      sleep: { src: 'dog-sleep.png' },              // 捲成一團睡，朝左
      yelp: { src: 'dog-yelp.png' }                 // 被踩尾巴跳起來，朝右
    },
    bmCat: {
      sing: { src: 'cat-sill.png' },                // 坐著閉眼唱歌、舉前腳打拍子，朝左
      sad: { src: 'cat-sad.png' },                  // 蹲坐難過，朝左
      trio: { src: 'trio-look.png' },               // 驢子、狗、貓抬頭往右上看，貓揮手（群像）
      branch: { src: 'cat-branch.png' },            // 趴在樹枝上，朝右
      curl: { src: 'cat-curl.png' },                // 捲成球睡覺
      glow: { src: 'cat-glow.png' },                // 黑暗裡眼睛發綠光，原圖朝右
      jump: { src: 'cat-jump.png' }                 // 嚇一跳弓背跳起來，朝左
    },
    bmRooster: {
      proud: { src: 'rooster-proud.png' },          // 挺胸拍翅膀，朝左
      crow: { src: 'rooster-crow.png' },            // 仰頭大叫，朝左
      sad: { src: 'rooster-sad.png' },              // 垂頭、翅膀往右指鬧鐘
      spot: { src: 'rooster-spot.png' }             // 踮腳往右指遠處
    },
    bmRobber: {
      tell: { src: 'robber-tell.png' },             // 慌張比手畫腳（p14 嚇一跳往後退也用這張）
      feast: { src: 'robbers-feast.png' },          // 三個強盜大吃大喝（群像）
      flee: { src: 'robbers-flee.png' },            // 三個嚇得往左逃（群像）
      blow: { src: 'robber-blow.png' },             // 彎腰往右吹氣
      trip: { src: 'robber-trip.png' }              // 往右撲倒
    },
    bmGang: {
      shiver: { src: 'robbers-shiver.png' }         // 另外兩個強盜抱在一起發抖，朝左
    },
    bmBirds: {
      fly: { src: 'birds-fly.png' }                 // 三隻小鳥嚇得往左上飛
    },
    bmRabbits: {
      cover: { src: 'rabbits-cover.png' },          // 兩隻兔子捂耳朵皺眉
      laugh: { src: 'rabbits-laugh.png' }           // 捂耳朵哈哈笑
    },
    bmFans: {
      listen: { src: 'fans.png' }                   // 小松鼠和小鹿來聽，朝左
    },
    bmNotes: {
      wobbly: { src: 'notes-wobbly.png' }           // 歪七扭八的音符
    },
    bmShadow: {
      soft: { src: 'tower-shadow-soft.png' },       // 疊羅漢的影子（半透明，程式做），p9 照在牆上
      dark: { src: 'tower-shadow.png' }             // 不透明的影子，p11 小小的在側窗（半透明太小看不清）
    },
    bmWindow: {
      closed: { src: 'window-closed.png' }          // 關著的窗戶（從背景剪下，程式做）
    }
  },
  taps: {
    bmDonkey: ['hop', 'notes'],
    bmDog: ['wiggle', 'hearts'],
    bmCat: ['hop', 'hearts'],
    bmRooster: ['hop', 'notes'],
    bmRobber: ['wiggle', 'puff'],
    bmGang: ['wiggle', 'sparkle'],
    bmBirds: ['wiggle', 'notes'],
    bmRabbits: ['hop', 'hearts'],
    bmFans: ['hop', 'hearts'],
    bmNotes: ['wiggle', 'notes'],
    bmShadow: ['wiggle', 'sparkle'],
    bmWindow: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 秋天的磨坊：老驢子搬不動麵粉了，農夫不要他；驢子抬頭望著遠方的路，想到好主意
      bg: 'bg-mill.jpg',
      actors: [
        { id: 'bmDonkey', pose: 'dream', x: 47, y: 93, h: 44 }
      ],
      cues: [
        { l: 0, at: 1.5, id: 'bmDonkey', anim: 'nod' },                 // 「老驢子」
        { l: 0, at: 2.9, fx: 'sparkle', x: 13, y: 66 },                  // 「搬了好多年的麵粉」
        { l: 1, at: 1.4, id: 'bmDonkey', anim: 'wiggle' },              // 「搬不動了」
        { l: 1, at: 2.5, fx: 'sparkle', x: 54, y: 44 },                  // 「農夫」在門口揮手
        { l: 2, at: 1.6, id: 'bmDonkey', anim: 'hop' },                 // 「他想到」
        { l: 2, at: 2.3, fx: 'sparkle', id: 'bmDonkey' },               // 「一個好主意」
        { l: 3, id: 'bmDonkey', anim: 'nod' },                          // 「我的嗓門最大」
        { l: 3, at: 1.6, id: 'bmDonkey', x: 54, dur: 1.2 },             // 「我要去不來梅」往右邊的路走
        { l: 3, at: 3.2, fx: 'notes', id: 'bmDonkey' }                  // 「當音樂家！」
      ]
    },
    { // 2 大樹下：驢子從左邊走來，看到老狗趴在路邊；老狗站起來搖尾巴
      bg: 'bg-tree-road.jpg',
      actors: [
        { id: 'bmDog', pose: 'lie', x: 70, y: 85, h: 16 },
        { id: 'bmDonkey', pose: 'walk', x: -12, y: 92, h: 40 }
      ],
      cues: [
        { l: 0, at: 0.1, id: 'bmDonkey', x: 32, dur: 2.0 },             // 「走了一段路」
        { l: 0, at: 2.9, id: 'bmDog', anim: 'wiggle' },                 // 「一隻老狗趴在路邊」
        { l: 1, id: 'bmDog', anim: 'nod' },                             // 「唉」
        { l: 1, at: 0.4, fx: 'puff', id: 'bmDog' },
        { l: 2, id: 'bmDonkey', anim: 'hop' },                          // 「跟我去不來梅」
        { l: 2, at: 1.4, fx: 'notes', id: 'bmDonkey' },                 // 「當音樂家吧！」
        { l: 3, id: 'bmDog', pose: 'wag', x: 69, y: 87, h: 27, anim: 'hop' },  // 「好啊！」站起來
        { l: 3, at: 0.6, fx: 'hearts', id: 'bmDog' },                   // 「汪，汪！」
        { l: 3, at: 1.1, id: 'bmDog', anim: 'hop' }
      ]
    },
    { // 3 路邊大石頭：老貓坐在石頭上很難過；狗伸出前腳邀請，貓跳下石頭
      bg: 'bg-road.jpg',
      actors: [
        { id: 'bmCat', pose: 'sad', x: 82, y: 53, h: 23 },
        { id: 'bmDonkey', pose: 'walk', x: -14, y: 93, h: 38 },
        { id: 'bmDog', pose: 'paw', x: -2, y: 94, h: 25 }
      ],
      cues: [
        { l: 0, at: 0.1, id: 'bmDonkey', x: 24, dur: 1.8 },             // 「他們又走了一會兒」
        { l: 0, at: 0.1, id: 'bmDog', x: 47, dur: 1.8 },
        { l: 0, at: 2.4, fx: 'sparkle', id: 'bmCat' },                  // 「遇到一隻老貓」
        { l: 1, at: 1.0, id: 'bmCat', anim: 'nod' },                    // 「坐在石頭上」
        { l: 1, at: 2.2, id: 'bmCat', anim: 'wiggle' },                 // 「好難過」
        { l: 2, at: 2.0, id: 'bmCat', anim: 'wiggle' },                 // 「抓不到老鼠」
        { l: 3, id: 'bmDog', anim: 'hop' },                             // 「跟我們去不來梅」
        { l: 3, at: 0.8, id: 'bmDog', x: 52, dur: 0.5 },                // 伸出前腳
        { l: 3, at: 1.3, fx: 'hearts', id: 'bmDog' },
        { l: 4, id: 'bmCat', pose: 'sing', x: 71, y: 94, h: 23, dur: 0.5, anim: 'hop' },  // 「好啊！」跳下石頭
        { l: 4, at: 0.6, fx: 'notes', id: 'bmCat' }                     // 「喵！」
      ]
    },
    { // 4 農家籬笆：公雞站在籬笆上大叫，垂頭指著窗台的新鬧鐘；驢子、狗、貓在下面抬頭看，貓揮手
      bg: 'bg-fence.jpg',
      actors: [
        { id: 'bmCat', pose: 'trio', x: 22, y: 95, h: 44 },
        { id: 'bmRooster', pose: 'crow', x: 57, y: 56.5, h: 26 }
      ],
      cues: [
        { l: 0, at: 1.6, id: 'bmRooster', anim: 'nod' },                // 「籬笆上」
        { l: 0, at: 2.9, fx: 'sparkle', id: 'bmRooster' },              // 「老公雞」
        { l: 1, id: 'bmRooster', anim: 'hop' },                         // 「喔喔喔！」
        { l: 1, at: 0.1, fx: 'notes', id: 'bmRooster' },
        { l: 2, id: 'bmRooster', pose: 'sad', h: 25 },                  // 垂頭
        { l: 2, at: 1.0, fx: 'sparkle', x: 82, y: 42 },                  // 「新鬧鐘」
        { l: 2, at: 1.8, id: 'bmRooster', anim: 'wiggle' },             // 「不要我叫他起床了」
        { l: 3, id: 'bmCat', anim: 'nod' },                             // 貓揮手「跟我們去不來梅」
        { l: 3, at: 1.4, fx: 'hearts', x: 32, y: 64 },
        { l: 4, id: 'bmRooster', pose: 'crow', h: 26, anim: 'hop' },    // 「好啊！」
        { l: 4, at: 0.6, fx: 'notes', id: 'bmRooster' }                 // 「喔喔喔！」
      ]
    },
    { // 5 路上：四隻排成一排往右走，驢子、狗、貓、公雞輪流唱，空中都是歪七扭八的音符
      bg: 'bg-road.jpg',
      actors: [
        { id: 'bmNotes', pose: 'wobbly', x: 52, y: 50, h: 26, loop: 'float', hidden: true },
        { id: 'bmDonkey', pose: 'band', x: 28, y: 93, h: 34 }
      ],
      cues: [
        { l: 0, at: 0.1, id: 'bmDonkey', x: 42, dur: 3.8 },             // 「一邊走，一邊唱歌」
        { l: 0, at: 3.2, id: 'bmDonkey', anim: 'nod' },                 // 「驢子先唱」
        { l: 1, id: 'bmNotes', show: true },                            // 「咿啊，咿啊！」
        { l: 1, id: 'bmDonkey', anim: 'hop' },
        { l: 1, at: 0.1, fx: 'notes', x: 62, y: 58 },
        { l: 2, id: 'bmDonkey', anim: 'wiggle' },                       // 狗「汪，汪！」
        { l: 2, at: 0.1, fx: 'notes', x: 46, y: 66 },
        { l: 3, id: 'bmDonkey', anim: 'nod' },                          // 貓「喵！」
        { l: 3, at: 0.1, fx: 'notes', x: 34, y: 68 },
        { l: 4, id: 'bmDonkey', anim: 'hop' },                          // 公雞「喔喔喔！」
        { l: 4, at: 0.1, fx: 'notes', x: 22, y: 62 },
        { l: 4, at: 0.2, id: 'bmNotes', anim: 'wiggle' }
      ]
    },
    { // 6 森林邊：小鳥嚇飛、兔子捂耳朵，驢子很得意；天黑了，驢子和狗在大樹下休息，貓窩在樹枝上，公雞飛上樹頂看到燈光
      bg: 'bg-forest-night.jpg',
      actors: [
        { id: 'bmBirds', pose: 'fly', x: 46, y: 40, h: 15 },
        { id: 'bmRabbits', pose: 'cover', x: 46, y: 95, h: 19 },
        { id: 'bmDonkey', pose: 'dream', x: 24, y: 93, h: 40 },
        { id: 'bmCat', pose: 'branch', x: 47, y: 47.5, h: 14, hidden: true },
        { id: 'bmRooster', pose: 'spot', x: 46, y: 88, h: 15, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'bmBirds', x: 12, y: 20, dur: 1.4 },       // 「小鳥全飛走了」
        { l: 0, at: 1.9, id: 'bmBirds', hide: true },
        { l: 0, at: 2.4, id: 'bmRabbits', anim: 'hop' },                // 「兔子」
        { l: 0, at: 3.0, id: 'bmRabbits', anim: 'wiggle' },             // 「遮住了耳朵」
        { l: 1, id: 'bmDonkey', anim: 'hop' },                          // 「我們的歌」
        { l: 1, at: 1.0, fx: 'sparkle', id: 'bmDonkey' },               // 「真好聽！」
        { l: 1, at: 1.5, id: 'bmRabbits', anim: 'wiggle' },
        { l: 2, at: 0.2, id: 'bmRabbits', hide: true },                 // 「天黑了」
        { l: 2, at: 0.4, id: 'bmDonkey', hide: true },
        { l: 2, at: 1.0, id: 'bmDonkey', pose: 'rest', x: 50, y: 92, h: 29, dur: 0.1 },  // 「在大樹下休息」
        { l: 2, at: 1.1, id: 'bmDonkey', show: true },
        { l: 2, at: 2.0, id: 'bmCat', show: true },                     // 貓窩在樹枝上
        { l: 2, at: 2.8, fx: 'zzz', id: 'bmDonkey' },
        { l: 3, id: 'bmRooster', show: true },                          // 「公雞飛到樹頂」
        { l: 3, at: 0.1, id: 'bmRooster', x: 63, y: 29, h: 17, dur: 1.0 },
        { l: 3, at: 2.1, id: 'bmRooster', anim: 'nod' },                // 「往遠處一看」
        { l: 4, id: 'bmRooster', anim: 'hop' },                         // 「那邊有燈光」
        { l: 4, at: 0.4, fx: 'sparkle', x: 92, y: 45 },
        { l: 4, at: 1.5, fx: 'sparkle', x: 92, y: 45 }                  // 「有一間小屋！」
      ]
    },
    { // 7 小木屋（剖面）：三個強盜在屋裡大吃大喝；四隻動物走到屋外，驢子從側窗往裡偷看
      bg: 'bg-cabin-eve.jpg',
      actors: [
        { id: 'bmRobber', pose: 'feast', x: 31, y: 97, h: 36 },
        { id: 'bmDonkey', pose: 'peek', x: 104, y: 94, h: 46 }
      ],
      cues: [
        { l: 0, at: 1.0, fx: 'sparkle', x: 51, y: 46 },                  // 「也許那裡有火爐」
        { l: 1, at: 0.1, id: 'bmDonkey', x: 82, dur: 1.3 },             // 「他們走到小屋旁」
        { l: 1, at: 2.1, id: 'bmDonkey', anim: 'nod' },                 // 「驢子最高」
        { l: 1, at: 3.4, fx: 'sparkle', x: 67, y: 46 },                  // 「從窗戶往裡看」
        { l: 2, at: 1.0, id: 'bmRobber', anim: 'nod' },                 // 「三個強盜」
        { l: 2, at: 2.2, fx: 'sparkle', x: 30, y: 52 },                  // 「正在吃大餐」
        { l: 3, id: 'bmRobber', anim: 'hop' },                          // 「嘿」
        { l: 3, at: 0.7, fx: 'sparkle', x: 44, y: 54 },                  // 「金幣真多」
        { l: 3, at: 2.2, id: 'bmRobber', anim: 'wiggle' },              // 「大家快吃，快吃！」
        { l: 4, id: 'bmDonkey', anim: 'wiggle' },                       // 狗「好香喔」
        { l: 4, at: 1.6, fx: 'hearts', x: 78, y: 72 }                    // 「我的肚子好餓」
      ]
    },
    { // 8 窗戶下面：四隻圍成一圈小聲商量
      bg: 'bg-window-night.jpg',
      actors: [
        { id: 'bmDonkey', pose: 'huddle', x: 36, y: 97, h: 47 }
      ],
      cues: [
        { l: 0, at: 1.3, fx: 'sparkle', x: 26, y: 36 },                  // 「在窗戶下面」
        { l: 0, at: 2.3, id: 'bmDonkey', anim: 'nod' },                 // 「小聲商量」
        { l: 1, id: 'bmDonkey', anim: 'wiggle' },                       // 貓「怎麼把強盜趕走呢？」
        { l: 2, id: 'bmDonkey', anim: 'nod' },                          // 「我有辦法！」
        { l: 2, at: 1.9, fx: 'notes', id: 'bmDonkey' },                 // 「一起唱歌」
        { l: 2, at: 2.6, id: 'bmDonkey', anim: 'hop' },                 // 「嚇他們一跳！」
        { l: 3, id: 'bmDonkey', anim: 'hop' },                          // 狗「好主意！」
        { l: 3, at: 1.5, id: 'bmDonkey', anim: 'wiggle' },              // 「我最會大叫了」
        { l: 4, at: 0.3, id: 'bmDonkey', anim: 'hop' },                 // 貓「我們疊起來」
        { l: 4, at: 1.0, fx: 'sparkle', x: 34, y: 50 }                   // 「越高越好！」
      ]
    },
    { // 9 窗戶前疊羅漢：狗跳上驢子、貓爬上狗頭、公雞飛上貓頭；月光把影子照在窗戶和牆上，像四個頭的大怪物
      bg: 'bg-window-night.jpg',
      actors: [
        { id: 'bmShadow', pose: 'soft', x: 27, y: 70, h: 56, loop: 'still', hidden: true },
        { id: 'bmDonkey', pose: 'dream', flip: true, x: 56, y: 96, h: 36 },
        { id: 'bmDog', pose: 'wag', x: 76, y: 96, h: 22, z: 200 },
        { id: 'bmCat', pose: 'sing', x: 87, y: 96.5, h: 18, z: 400 },
        { id: 'bmRooster', pose: 'proud', x: 95, y: 97, h: 15, z: 600 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'bmDog', x: 61, y: 80, dur: 0.5, anim: 'hop' },     // 「狗跳到驢子身上」
        { l: 1, at: 0.3, id: 'bmCat', x: 57, y: 63, dur: 0.6, anim: 'hop' },     // 「貓爬到狗的頭上」
        { l: 2, at: 0.4, id: 'bmRooster', x: 57, y: 47, dur: 0.5, anim: 'hop' }, // 「公雞飛到貓的頭上」
        { l: 3, id: 'bmDog', hide: true },                                       // 「哇，我是最高的！」換成整座塔
        { l: 3, id: 'bmCat', hide: true },
        { l: 3, id: 'bmRooster', hide: true },
        { l: 3, id: 'bmDonkey', pose: 'tower', flip: false, x: 56, y: 96, h: 86, dur: 0.05, anim: 'hop' },
        { l: 3, at: 0.2, fx: 'sparkle', x: 57, y: 15 },
        { l: 3, at: 0.6, id: 'bmShadow', show: true },                           // 影子照在窗戶上
        { l: 4, id: 'bmDonkey', anim: 'nod' },                                   // 「準備好了嗎？」
        { l: 4, at: 1.4, id: 'bmDonkey', anim: 'nod' },                          // 「一」
        { l: 4, at: 2.1, id: 'bmDonkey', anim: 'nod' },                          // 「二」
        { l: 4, at: 2.6, id: 'bmDonkey', anim: 'hop' }                           // 「三！」
      ]
    },
    { // 10 窗戶前：疊羅漢一起大叫，音符滿天飛；驢子叫最大聲，把窗戶震開、杯子跳起來
      bg: 'bg-window-open.jpg',
      actors: [
        { id: 'bmWindow', pose: 'closed', x: 25.98, y: 59.47, h: 40.04, loop: 'still' },
        { id: 'bmNotes', pose: 'wobbly', x: 87, y: 52, h: 26, loop: 'float', hidden: true },
        { id: 'bmDonkey', pose: 'shout', x: 56, y: 96, h: 86 }
      ],
      cues: [
        { l: 0, id: 'bmDonkey', anim: 'wiggle' },                       // 狗「汪，汪！」
        { l: 0, at: 0.1, fx: 'notes', x: 52, y: 40 },
        { l: 1, id: 'bmDonkey', anim: 'wiggle' },                       // 貓「喵！」
        { l: 1, at: 0.1, fx: 'notes', x: 58, y: 28 },
        { l: 2, id: 'bmDonkey', anim: 'hop' },                          // 公雞「喔喔喔！」
        { l: 2, at: 0.1, fx: 'notes', x: 56, y: 14 },
        { l: 3, id: 'bmNotes', show: true },                            // 驢子「咿啊，咿啊！」
        { l: 3, id: 'bmDonkey', anim: 'hop' },
        { l: 3, at: 0.1, fx: 'notes', x: 44, y: 66 },
        { l: 3, at: 0.6, id: 'bmWindow', anim: 'wiggle' },
        { l: 4, at: 0.6, id: 'bmWindow', anim: 'wiggle' },              // 「叫聲最大」
        { l: 4, at: 2.3, id: 'bmWindow', hide: true },                  // 「把窗戶都震開了！」
        { l: 4, at: 2.3, fx: 'sparkle', x: 26, y: 38 },
        { l: 4, at: 2.4, id: 'bmNotes', anim: 'wiggle' }
      ]
    },
    { // 11 小木屋裡：強盜看到窗外四個頭的怪物影子，嚇得從後門逃走、靴子都掉了；四個好朋友進屋吃大餐
      bg: 'bg-cabin-eve.jpg',
      actors: [
        { id: 'bmShadow', pose: 'dark', x: 67.3, y: 56, h: 18, loop: 'still', hidden: true },
        { id: 'bmRobber', pose: 'flee', x: 37, y: 97, h: 40 },
        { id: 'bmDonkey', pose: 'feast', x: 32, y: 97, h: 40, hidden: true }
      ],
      cues: [
        { l: 0, id: 'bmRobber', anim: 'hop' },                          // 「哇！」
        { l: 0, at: 0.6, id: 'bmShadow', show: true },                  // 「窗外有一個四個頭的大怪物！」
        { l: 0, at: 1.4, fx: 'sparkle', x: 67, y: 44 },
        { l: 0, at: 2.0, id: 'bmRobber', anim: 'wiggle' },
        { l: 1, at: 0.5, id: 'bmRobber', anim: 'hop' },                 // 「跳起來」
        { l: 1, at: 1.3, id: 'bmRobber', x: 14, dur: 1.0 },             // 「從後門逃進森林」
        { l: 2, at: 0.3, id: 'bmRobber', x: 6, dur: 1.4 },              // 「拚命跑」
        { l: 2, at: 1.4, id: 'bmRobber', anim: 'wiggle' },              // 「連鞋子都跑掉了」
        { l: 2, at: 2.4, id: 'bmRobber', hide: true },
        { l: 2, at: 2.4, fx: 'puff', x: 8, y: 70 },
        { l: 3, id: 'bmShadow', hide: true },                           // 「四個好朋友跳進屋裡」
        { l: 3, at: 0.8, id: 'bmDonkey', show: true, anim: 'hop' },
        { l: 3, at: 1.9, fx: 'hearts', id: 'bmDonkey' },                // 「吃了一頓大餐」
        { l: 4, id: 'bmDonkey', anim: 'nod' },                          // 「嗯，好吃！」
        { l: 4, at: 1.6, fx: 'notes', id: 'bmDonkey' },                 // 「我們的歌真有用！」
        { l: 4, at: 2.4, id: 'bmDonkey', anim: 'hop' }
      ]
    },
    { // 12 深夜的小木屋（剖面）：驢子睡院子、狗睡後門邊、貓捲在火爐邊、公雞站在屋簷上挺胸
      bg: 'bg-cabin-night.jpg',
      actors: [
        { id: 'bmDog', pose: 'sleep', x: 14, y: 77, h: 13, hidden: true },
        { id: 'bmCat', pose: 'curl', x: 54, y: 71, h: 12, hidden: true },
        { id: 'bmDonkey', pose: 'sleep', x: 88, y: 76, h: 19, hidden: true },
        { id: 'bmRooster', pose: 'proud', x: 79, y: 26, h: 16, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.3, fx: 'puff', x: 28, y: 40 },                     // 「吹熄蠟燭」
        { l: 1, id: 'bmDonkey', show: true },                           // 「驢子睡在院子裡」
        { l: 1, at: 1.7, id: 'bmDog', show: true },                     // 「狗睡在門後面」
        { l: 2, id: 'bmCat', show: true },                              // 「貓睡在火爐邊」
        { l: 2, at: 1.7, id: 'bmRooster', show: true },                 // 「公雞睡在屋頂上」
        { l: 3, id: 'bmRooster', anim: 'hop' },                         // 「明天早上」
        { l: 3, at: 0.9, fx: 'sparkle', id: 'bmRooster' },              // 「我叫大家起床！」
        { l: 4, id: 'bmDonkey', anim: 'wiggle' },                       // 「這裡真舒服」打哈欠
        { l: 4, at: 1.8, fx: 'zzz', id: 'bmDonkey' },                   // 「晚安！」
        { l: 4, at: 2.1, fx: 'zzz', id: 'bmDog' },
        { l: 4, at: 2.3, fx: 'zzz', id: 'bmCat' }
      ]
    },
    { // 13 半夜：帶頭的強盜從後門溜進來，火爐邊兩個綠亮點；他以為是炭火，彎腰一吹，吹到貓的鼻子
      bg: 'bg-cabin-night.jpg',
      actors: [
        { id: 'bmDog', pose: 'sleep', x: 14, y: 77, h: 13 },
        { id: 'bmCat', pose: 'glow', flip: true, x: 55, y: 71, h: 12 },
        { id: 'bmDonkey', pose: 'sleep', x: 88, y: 76, h: 19 },
        { id: 'bmRobber', pose: 'blow', x: 10, y: 80, h: 32, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.3, fx: 'zzz', id: 'bmDonkey' },                   // 「半夜」
        { l: 0, at: 1.4, fx: 'sparkle', x: 42, y: 48 },                  // 「想拿回金幣」
        { l: 0, at: 3.3, id: 'bmRobber', show: true },                  // 「一個人回到小屋」
        { l: 0, at: 3.4, id: 'bmRobber', x: 22, dur: 1.2 },
        { l: 1, at: 0.2, id: 'bmRobber', x: 32, dur: 1.4 },             // 「屋裡好黑」
        { l: 1, at: 2.5, fx: 'sparkle', x: 52, y: 66 },                  // 「兩個綠色的亮點」
        { l: 2, id: 'bmRobber', anim: 'nod' },                          // 「咦？是炭火嗎？」
        { l: 2, at: 1.8, id: 'bmRobber', x: 37, dur: 0.8 },             // 「我吹一吹」
        { l: 3, fx: 'puff', id: 'bmRobber' },                           // 「呼！」
        { l: 3, at: 1.6, fx: 'puff', id: 'bmRobber' },                  // 「吹到了貓咪的鼻子」
        { l: 3, at: 2.5, id: 'bmCat', anim: 'wiggle' },
        { l: 4, id: 'bmCat', pose: 'jump', flip: false, y: 73, h: 18, anim: 'hop' }  // 「喵！」
      ]
    },
    { // 14 半夜的小木屋和院子：貓跳起來，強盜往後退踩到狗尾巴，狗跳起來叫；強盜逃到院子絆到驢子，驢子大叫；屋頂的公雞啼叫
      bg: 'bg-cabin-night.jpg',
      actors: [
        { id: 'bmDog', pose: 'sleep', x: 14, y: 77, h: 13 },
        { id: 'bmCat', pose: 'jump', x: 55, y: 73, h: 18 },
        { id: 'bmDonkey', pose: 'sleep', x: 88, y: 76, h: 19 },
        { id: 'bmRobber', pose: 'tell', x: 37, y: 80, h: 34 },
        { id: 'bmRooster', pose: 'crow', x: 79, y: 26, h: 17, hidden: true }
      ],
      cues: [
        { l: 0, id: 'bmCat', anim: 'hop' },
        { l: 0, at: 0.5, id: 'bmRobber', anim: 'wiggle' },              // 「強盜嚇一跳」
        { l: 0, at: 1.3, id: 'bmRobber', x: 25, dur: 0.8 },             // 「往後一退」
        { l: 0, at: 2.4, fx: 'sparkle', x: 18, y: 72 },                  // 「踩到了狗的尾巴」
        { l: 1, id: 'bmDog', pose: 'yelp', y: 78, h: 22, anim: 'hop' }, // 「汪！」
        { l: 2, at: 0.1, id: 'bmRobber', x: 70, dur: 1.0 },             // 「他逃到院子」
        { l: 2, at: 1.2, id: 'bmRobber', pose: 'trip', x: 75, y: 82, h: 32 },  // 「絆到了驢子」
        { l: 2, at: 1.3, fx: 'sparkle', x: 82, y: 72 },
        { l: 3, id: 'bmDonkey', pose: 'bray', y: 78, h: 27, anim: 'hop' },     // 「咿啊，咿啊！」
        { l: 3, at: 0.1, fx: 'notes', id: 'bmDonkey' },
        { l: 4, id: 'bmRooster', show: true, anim: 'hop' },             // 「喔喔喔！」
        { l: 4, at: 0.1, fx: 'notes', id: 'bmRooster' }
      ]
    },
    { // 15 森林深處的大樹下：帶頭的強盜慌張地比手畫腳，兩個強盜抱在一起發抖
      bg: 'bg-forest-night.jpg',
      actors: [
        { id: 'bmGang', pose: 'shiver', x: 70, y: 94, h: 42, loop: 'sway' },
        { id: 'bmRobber', pose: 'tell', x: -12, y: 93, h: 44 }
      ],
      cues: [
        { l: 0, at: 0.1, id: 'bmRobber', x: 30, dur: 1.3 },             // 「強盜逃回森林」
        { l: 0, at: 1.7, id: 'bmGang', anim: 'wiggle' },                // 「跟其他強盜說」
        { l: 1, id: 'bmRobber', anim: 'wiggle' },                       // 「屋、屋裡有一個巫婆」
        { l: 1, at: 1.0, id: 'bmGang', anim: 'wiggle' },
        { l: 1, at: 1.8, fx: 'sparkle', x: 46, y: 36 },                  // 「眼睛會發光！」
        { l: 2, id: 'bmRobber', anim: 'hop' },                          // 「門後有東西大叫」
        { l: 2, at: 1.6, id: 'bmGang', anim: 'wiggle' },                // 「院子裡有大怪物！」
        { l: 2, at: 2.4, id: 'bmRobber', anim: 'wiggle' },
        { l: 3, id: 'bmRobber', anim: 'nod' },                          // 「屋頂上」
        { l: 3, at: 1.8, id: 'bmRobber', anim: 'hop' },                 // 「抓小偷！」
        { l: 3, at: 2.0, id: 'bmGang', anim: 'wiggle' },
        { l: 4, at: 1.0, fx: 'notes', x: 92, y: 42 }                     // 「其實，那是公雞在叫啦」
      ]
    },
    { // 16 第二天早上的小木屋前：四隻動物開音樂會，公雞站在驢子頭上、貓坐窗台；松鼠和小鹿來聽，兔子捂著耳朵笑
      bg: 'bg-cabin-morning.jpg',
      actors: [
        { id: 'bmNotes', pose: 'wobbly', x: 42, y: 42, h: 24, loop: 'float', hidden: true },
        { id: 'bmCat', pose: 'sing', x: 73, y: 57.5, h: 17 },
        { id: 'bmDonkey', pose: 'sing', x: 19, y: 93, h: 50 },
        { id: 'bmDog', pose: 'wag', x: 41, y: 94, h: 24 },
        { id: 'bmFans', pose: 'listen', x: 90, y: 96, h: 25 },
        { id: 'bmRabbits', pose: 'laugh', x: 61, y: 99, h: 20 }
      ],
      cues: [
        { l: 0, at: 1.2, fx: 'sparkle', x: 53, y: 50 },                  // 「強盜們再也不敢回來了」
        { l: 1, id: 'bmDonkey', anim: 'nod' },                          // 「不來梅好遠」
        { l: 1, at: 1.4, id: 'bmDonkey', anim: 'hop' },                 // 「我們就住在這裡吧！」
        { l: 1, at: 1.6, fx: 'hearts', id: 'bmDonkey' },
        { l: 2, at: 0.7, id: 'bmNotes', show: true },                   // 「四個好朋友」
        { l: 2, at: 2.4, id: 'bmFans', anim: 'hop' },                   // 「森林小屋」
        { l: 2, at: 3.3, id: 'bmDonkey', anim: 'hop' },                 // 「每天都開音樂會」
        { l: 2, at: 3.4, id: 'bmDog', anim: 'hop' },
        { l: 2, at: 3.5, id: 'bmCat', anim: 'nod' },
        { l: 2, at: 3.6, fx: 'notes', id: 'bmDonkey' },
        { l: 3, at: 0.5, id: 'bmRabbits', anim: 'hop' },                // 「不過兔子聽到了」
        { l: 3, at: 1.6, id: 'bmRabbits', anim: 'wiggle' },             // 「一樣會遮住耳朵！」
        { l: 3, at: 2.0, fx: 'hearts', id: 'bmRabbits' }
      ]
    }
  ]
});
