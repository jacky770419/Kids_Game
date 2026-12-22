/* 黑熊的月亮項鍊：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 formosan-bear-script.js。
   角色全是這本新畫的台灣黑熊（跟小熊系列的咖啡色小熊無關），id 一律 fb 開頭：
     小黑熊 fbCub、黑熊媽媽 fbMama、白耳畫眉 fbSibia；遠處兩隻陌生大熊 fbHoney（坐著舔蜂蜜）、fbDrink（低頭喝水）不說話。
   兩隻熊一張的圖：mama-cub-walk（牽手往右走）、peek-bush（躲在樹叢後面、媽媽噓）算媽媽的姿勢（那頁媽媽說話）；
     mama-sniff-cub（媽媽蹲著聞小熊頭頂）、bears-cuddle／bears-sleepy（靠樹抱著）算小黑熊的姿勢（那幾頁小黑熊說得多）。
   水坑倒影 fbCubReflect：引擎不能上下翻、不能調透明，用 _tts/art/_work/shots/formosan-bear/make_reflect.py
     從 cub-puddle.png 只取頭、上下翻、半透明、帶藍做成 cub-puddle-reflect.png（build_books 重轉後要重跑）。
   高度：小黑熊站著 h 36（坐著、躺著直接給 h），媽媽站著 h 58；畫眉站著 h 12～13。
   方向：小黑熊 pat／proud 正面偏右、pout 抬頭往右上、droop 低頭朝右、gape 身體朝右頭往左後看、call 往右上喊、
     rub 坐著正面、roll 四腳朝天、puddle 趴著往左下看；媽媽 point 朝左（左手往左伸）；
     畫眉 laugh／sorry 朝左、wow／fly 朝右；fbDrink 朝左低頭。
   背景：bg-mist-puddle 水坑 x 10–51、y 70–92，右邊 x 50–90、y 66–92 是空的泥土地；
     bg-meadow 草地 y 58 以下全空（左下、右下角有花叢）；
     bg-bigtree 大樹 x 0–45（樹根到 y 75），低樹枝從 x 30、y 22–35 往右伸到 x 80、y 13–20，右下 y 70 以下全空、右後方小路；
     bg-stream 遠處大樹（樹洞蜂巢 x 25、y 30）樹下空地 x 18–38、y 48–52；對岸石頭灘 x 50–75、y 50–58；
       溪從中間斜到右下（左緣 y 70 在 x 62、y 90 在 x 85），近處草地左下到中下 y 60 以下空；
     bg-night 大樹 x 0–35（樹根到 y 78），低樹枝 x 25–55、y 36–48，彎月 x 75–88、y 20–33，草地 y 72 以下。
   頁點蓋住畫面最上面約 7%：樹枝上的畫眉頭頂都在 y 9 以下。 */
StoryData.addBook('formosan-bear', {
  color: '#9BD08A',
  cover: { bg: 'bg-bigtree.jpg', actor: 'fbCub', pose: 'pat' },
  voices: {
    '小黑熊': { actor: 'fbCub', color: '#FFD27A' },
    '黑熊媽媽': { actor: 'fbMama', color: '#C7A5E8' },
    '白耳畫眉': { actor: 'fbSibia', color: '#8EC2F5' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    fbCub: {
      pat: { src: 'cub-pat.png' },                     // 站著拍拍胸前的 V 字、笑彎了眼
      puddle: { src: 'cub-puddle.png' },               // 趴著撐起前半身、往左下看、嘴巴 O
      rub: { src: 'cub-rub.png' },                     // 坐著拿葉子擦胸前、皺眉
      roll: { src: 'cub-roll.png' },                   // 四腳朝天打滾、沾滿草屑
      call: { src: 'cub-call.png' },                   // 坐著雙手舉高、往右上大喊、一滴淚
      proud: { src: 'cub-proud.png' },                 // 叉腰挺胸
      pout: { src: 'cub-pout.png' },                   // 抬頭往右上看、嘟嘴
      droop: { src: 'cub-droop.png' },                 // 低頭看胸前、耳朵垂下來
      gape: { src: 'cub-gape.png' },                   // 身體朝右、回頭往左後看、嘴巴張大
      sniff: { src: 'mama-sniff-cub.png' },            // 媽媽（左）蹲著聞小熊（右）頭頂
      cuddle: { src: 'bears-cuddle.png' },             // 媽媽靠坐抱著小熊、小熊指右上
      sleepy: { src: 'bears-sleepy.png' }              // 同上，小熊打呵欠拍胸口
    },
    fbMama: {
      point: { src: 'mama-point-chest.png' },          // 指著自己胸前的大月牙、左手往左伸（拍草屑）
      walk: { src: 'mama-cub-walk.png' },              // 牽著小熊往右走（媽媽在右）
      peek: { src: 'peek-bush.png' }                   // 躲在樹叢後面探頭，媽媽噓
    },
    fbSibia: {
      wow: { src: 'sibia-wow.png' },                   // 站著往右伸頭、嘴巴張開
      laugh: { src: 'sibia-laugh.png' },               // 朝左張翅膀哈哈笑
      fly: { src: 'sibia-fly.png' },                   // 往右飛
      sorry: { src: 'sibia-sorry.png' },               // 朝左低頭抓頭
      sleep: { src: 'sibia-sleep.png' }                // 縮成一團睡覺、尾巴垂下
    },
    fbHoney: { honey: { src: 'bear-honey.png' } },     // 遠處大熊：坐著舔蜂蜜，胸前 V 字又寬又大
    fbDrink: { drink: { src: 'bear-drink.png' } },     // 對岸大熊：四腳站、朝左低頭喝水，V 字像小翅膀
    fbCubReflect: { puddle: { src: 'cub-puddle-reflect.png' } }
  },
  taps: {
    fbCub: ['hop', 'hearts'],
    fbMama: ['nod', 'hearts'],
    fbSibia: ['hop', 'notes'],
    fbHoney: ['nod', 'sparkle'],
    fbDrink: ['nod', 'sparkle'],
    fbCubReflect: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 清晨的深山森林：小黑熊趴在水坑邊，看到水裡的自己——胸前有一塊白毛
      bg: 'bg-mist-puddle.jpg',
      actors: [
        { id: 'fbCub', pose: 'puddle', x: 63, y: 90, h: 32 },
        { id: 'fbCubReflect', pose: 'puddle', x: 38, y: 90, h: 18, loop: 'still', hidden: true }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'sparkle', x: 58, y: 36 },               // 「台灣的深山裡」
        { l: 0, at: 2.0, fx: 'sparkle', x: 30, y: 24 },               // 「一大片森林」
        { l: 1, at: 0.9, fx: 'sparkle', x: 26, y: 80 },               // 「在水坑裡」
        { l: 1, at: 1.6, id: 'fbCubReflect', show: true },            // 「看到自己的影子」
        { l: 1, at: 1.7, id: 'fbCub', anim: 'nod' },
        { l: 2, id: 'fbCub', anim: 'hop' },                            // 「咦？」
        { l: 2, at: 0.1, id: 'fbCubReflect', anim: 'wiggle' },
        { l: 2, at: 1.2, fx: 'sparkle', x: 38, y: 76 },               // 「我的胸前」
        { l: 2, at: 2.6, fx: 'sparkle', x: 66, y: 78 },               // 「一塊白毛」
        { l: 2, at: 2.6, id: 'fbCub', anim: 'wiggle' }
      ]
    },
    { // 2 森林草地：小黑熊拿葉子擦胸前、在草地上打滾，白毛就是擦不掉，大喊媽媽
      bg: 'bg-meadow.jpg',
      actors: [
        { id: 'fbCub', pose: 'rub', x: 50, y: 93, h: 36 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'fbCub', anim: 'nod' },                  // 「是不是沾到東西了？」
        { l: 1, at: 0.7, id: 'fbCub', anim: 'wiggle' },               // 「擦一擦」
        { l: 1, at: 1.1, id: 'fbCub', anim: 'wiggle' },
        { l: 1, at: 1.6, id: 'fbCub', pose: 'roll', h: 34, y: 94 },   // 「又在草地上滾一滾」
        { l: 1, at: 1.7, id: 'fbCub', x: 40, dur: 0.9 },
        { l: 1, at: 2.6, id: 'fbCub', x: 54, dur: 0.9 },
        { l: 1, at: 2.7, id: 'fbCub', anim: 'wiggle' },
        { l: 2, at: 0.7, fx: 'sparkle', x: 54, y: 78 },               // 「白毛就是擦不掉！」
        { l: 2, at: 1.6, id: 'fbCub', anim: 'nod' },
        { l: 3, id: 'fbCub', pose: 'call', h: 36, y: 93, x: 52 },     // 「媽媽，救命啊！」
        { l: 3, at: 0.1, id: 'fbCub', anim: 'hop' },
        { l: 3, at: 1.0, id: 'fbCub', anim: 'wiggle' }
      ]
    },
    { // 3 大樹下：黑熊媽媽笑著走過來，指著自己胸前的大月牙；小黑熊拍拍胸口——我的月亮在這裡！
      bg: 'bg-bigtree.jpg',
      actors: [
        { id: 'fbCub', pose: 'call', x: 36, y: 94, h: 36 },
        { id: 'fbMama', pose: 'point', x: 120, y: 95, h: 58 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'fbMama', x: 68, dur: 1.8 },             // 「黑熊媽媽笑著走過來」
        { l: 0, at: 1.2, id: 'fbCub', pose: 'gape', flip: true, h: 36, x: 38 },
        { l: 1, id: 'fbMama', anim: 'nod' },                           // 「傻孩子」
        { l: 1, at: 1.7, fx: 'sparkle', x: 38, y: 72 },               // 「月亮項鍊」
        { l: 2, at: 0.6, id: 'fbMama', anim: 'nod' },                 // 「台灣黑熊的胸前」
        { l: 2, at: 0.9, fx: 'sparkle', x: 69, y: 64 },
        { l: 2, at: 2.4, fx: 'sparkle', x: 66, y: 66 },               // 「一個彎月亮」
        { l: 3, id: 'fbCub', pose: 'pat', flip: false, anim: 'hop' }, // 「拍一拍」
        { l: 3, at: 0.3, id: 'fbCub', anim: 'hop' },
        { l: 3, at: 1.1, fx: 'sparkle', x: 37, y: 75 },               // 「我的月亮在這裡！」
        { l: 3, at: 1.4, fx: 'hearts', id: 'fbMama' }
      ]
    },
    { // 4 同一棵大樹下：白耳畫眉飛來停在低樹枝上；小黑熊挺胸炫耀，畫眉哈哈笑：你的月亮好小！小黑熊嘟起嘴
      bg: 'bg-bigtree.jpg',
      actors: [
        { id: 'fbCub', pose: 'pat', x: 52, y: 94, h: 36 },
        { id: 'fbSibia', pose: 'fly', x: 118, y: 34, h: 11, flip: true }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'fbSibia', x: 33, y: 28, dur: 2.0 },     // 「白耳畫眉飛來了」
        { l: 0, at: 2.2, id: 'fbSibia', pose: 'wow', flip: false, h: 13, x: 31, y: 27.5 },
        { l: 0, at: 2.3, id: 'fbSibia', anim: 'hop' },
        { l: 1, id: 'fbCub', pose: 'proud', anim: 'hop' },             // 「畫眉你看」
        { l: 1, at: 1.2, fx: 'sparkle', x: 53, y: 75 },               // 「我有月亮項鍊！」
        { l: 2, id: 'fbSibia', pose: 'laugh', flip: true, h: 14, anim: 'hop' },  // 「哈」
        { l: 2, at: 1.0, fx: 'notes', id: 'fbSibia' },
        { l: 2, at: 1.6, id: 'fbCub', pose: 'pout', flip: true, anim: 'nod' },    // 「好小」
        { l: 2, at: 2.8, id: 'fbSibia', anim: 'wiggle' }              // 「像一根小羽毛！」
      ]
    },
    { // 5 大樹下：小黑熊看看自己、又看看媽媽，難過地說月亮好小；媽媽牽著他往小溪走，畫眉也飛過去
      bg: 'bg-bigtree.jpg',
      actors: [
        { id: 'fbCub', pose: 'droop', x: 36, y: 94, h: 36 },
        { id: 'fbMama', pose: 'point', x: 68, y: 95, h: 58 },
        { id: 'fbSibia', pose: 'wow', x: 31, y: 27.5, h: 13 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'fbCub', anim: 'nod' },                  // 「小黑熊看著自己」
        { l: 0, at: 2.2, id: 'fbMama', anim: 'nod' },                 // 「又看著媽媽」
        { l: 0, at: 2.3, fx: 'sparkle', x: 69, y: 64 },
        { l: 1, at: 0.4, id: 'fbCub', anim: 'wiggle' },               // 「我的月亮好小喔」
        { l: 2, at: 0.1, id: 'fbCub', hide: true },                   // 「走」：媽媽牽著小熊往右走
        { l: 2, at: 0.1, id: 'fbMama', pose: 'walk', x: 52, h: 56, y: 95 },
        { l: 2, at: 0.4, id: 'fbMama', x: 124, y: 88, h: 46, dur: 3.2 },
        { l: 3, id: 'fbSibia', pose: 'fly', h: 11, anim: 'hop' },  // 「我也要去！」
        { l: 3, at: 0.2, id: 'fbSibia', x: 120, y: 30, dur: 1.6 }
      ]
    },
    { // 6 森林深處的小溪：母子躲在樹叢後面偷看；遠處大樹下有隻熊在舔蜂蜜（大月亮），溪對岸那隻在喝水（像小翅膀）
      bg: 'bg-stream.jpg',
      actors: [
        { id: 'fbHoney', pose: 'honey', x: 27, y: 52, h: 12 },
        { id: 'fbDrink', pose: 'drink', x: 63, y: 57.5, h: 10.5 },
        { id: 'fbMama', pose: 'peek', x: 17, y: 101, h: 42 },
        { id: 'fbSibia', pose: 'wow', x: 44, y: 60, h: 11 }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'sparkle', x: 27, y: 36 },               // 「遠處的大樹下」
        { l: 0, at: 2.6, id: 'fbHoney', anim: 'nod' },                // 「在舔蜂蜜」
        { l: 0, at: 3.9, fx: 'sparkle', x: 27, y: 46 },               // 「月亮好大」
        { l: 1, id: 'fbMama', anim: 'nod' },                           // 「噓」
        { l: 1, at: 1.9, id: 'fbMama', anim: 'nod' },                 // 「別靠近喔」
        { l: 2, at: 0.3, id: 'fbDrink', anim: 'nod' },                // 「溪對岸那隻」
        { l: 2, at: 1.6, fx: 'sparkle', x: 62, y: 53 },               // 「像張開的小翅膀」
        { l: 3, id: 'fbSibia', anim: 'hop' },                          // 「咦」
        { l: 3, at: 0.9, fx: 'sparkle', x: 27, y: 46 },               // 「每一個月亮都不一樣耶！」
        { l: 3, at: 1.2, fx: 'sparkle', x: 62, y: 53 }
      ]
    },
    { // 7 同一條小溪：小黑熊回頭看遠處兩隻熊；媽媽蹲下來聞聞他的頭頂；畫眉說對不起；拍一拍，我的月亮在這裡
      bg: 'bg-stream.jpg',
      actors: [
        { id: 'fbHoney', pose: 'honey', x: 27, y: 52, h: 12 },
        { id: 'fbDrink', pose: 'drink', x: 63, y: 57.5, h: 10.5 },
        { id: 'fbCub', pose: 'gape', x: 46, y: 94, h: 36 },
        { id: 'fbSibia', pose: 'sorry', x: 72, y: 88, h: 13 }
      ],
      cues: [
        { l: 0, id: 'fbCub', anim: 'hop' },                            // 「真的耶！」
        { l: 0, at: 1.0, fx: 'sparkle', x: 27, y: 46 },               // 「沒有一個一樣的！」
        { l: 0, at: 1.4, fx: 'sparkle', x: 62, y: 53 },
        { l: 1, id: 'fbCub', pose: 'sniff', x: 44, y: 95, h: 48 },    // 「媽媽聞一聞」
        { l: 1, at: 0.4, id: 'fbCub', anim: 'nod' },
        { l: 1, at: 1.8, fx: 'sparkle', x: 53, y: 81 },               // 「再看看小月亮」
        { l: 1, at: 2.8, fx: 'hearts', x: 40, y: 50 },                // 「就知道是你」
        { l: 2, id: 'fbSibia', anim: 'nod' },                          // 「對不起」
        { l: 2, at: 1.2, id: 'fbSibia', anim: 'hop' },                // 「你的月亮很好看」
        { l: 3, id: 'fbCub', anim: 'hop' },                            // 「拍一拍」
        { l: 3, at: 0.3, id: 'fbCub', anim: 'hop' },
        { l: 3, at: 1.2, fx: 'sparkle', x: 53, y: 81 },               // 「我的月亮在這裡！」
        { l: 3, at: 1.6, fx: 'hearts', id: 'fbSibia' }
      ]
    },
    { // 8 晚上，同一棵大樹下：天上一彎月亮；媽媽靠著樹抱著小黑熊，小黑熊指著月亮；畫眉在樹枝上睡著了；拍一拍，晚安
      bg: 'bg-night.jpg',
      actors: [
        { id: 'fbCub', pose: 'cuddle', x: 27, y: 95, h: 50 },
        { id: 'fbSibia', pose: 'sleep', x: 38, y: 46.5, h: 13 }
      ],
      cues: [
        { l: 0, at: 0.9, fx: 'sparkle', x: 82, y: 26 },               // 「天上掛著」
        { l: 0, at: 2.0, fx: 'sparkle', x: 80, y: 30 },               // 「一個彎月亮」
        { l: 1, at: 0.3, fx: 'sparkle', x: 82, y: 26 },               // 「天上一個月亮」
        { l: 1, at: 1.5, fx: 'sparkle', x: 25, y: 66 },               // 「媽媽一個」
        { l: 1, at: 2.6, fx: 'sparkle', x: 28, y: 81 },               // 「我也有一個！」
        { l: 1, at: 2.7, id: 'fbCub', anim: 'nod' },
        { l: 2, id: 'fbCub', pose: 'sleepy' },                         // 「拍一拍，小月亮」
        { l: 2, at: 1.3, fx: 'sparkle', x: 28, y: 81 },
        { l: 2, at: 2.4, fx: 'zzz', id: 'fbCub' },                    // 「晚安」
        { l: 2, at: 2.6, fx: 'zzz', id: 'fbSibia' }
      ]
    }
  ]
});
