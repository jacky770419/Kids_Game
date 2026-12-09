/* 月亮為什麼會變形：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 moon-phases-script.js。
   角色：小兔 mpBunny、貓頭鷹爺爺 mpOwl、兔媽媽 mpMama。
   合在一起的圖：mama-pat-bunny（媽媽蹲著摸小兔的頭）、mama-bunny-circle／aha（媽媽抱小兔坐著）都算兔媽媽的姿勢。
   月亮 mpMoon（crescent／half／full）：書裡的月亮都不畫臉；傍晚的細月亮亮面朝右下、上弦月亮面朝右；
   第 4 頁清晨的下弦月和細月亮是同兩張圖左右翻（亮面朝左）。
   第 7 頁的對照小圖示：mpSun（太陽＝手電筒）、mpMoonIcon（月亮＝白球，用滿月那張）、mpEarth（地球＝小兔）。
   第 9 頁的 mpView 是「小兔眼睛看到的球」：dark → crescent → half → full 四張同大小、同位置輪流換。
   方向：小兔 look／half／wave 朝右往右上看，jump、pjRub、pjWorry、search、ballMe、proud 往左（上）看；
   ballUp 正側面朝左把球舉在臉前（球左半亮）、ballFull 朝右把球舉在右上（背對手電筒）；
   貓頭鷹 smile／wink／nod 朝右往右下看、point 往右上指；媽媽 flashPoint／flashOn 朝右、circle／aha 稍微朝左。
   背景：bg-hill-*（傍晚、晚上、滿月三張同構圖）左邊大樹，橫樹枝 x 13–36、上緣 y 47；草地 y 78 以下；
   傍晚右邊橘色天空 x 70–90、y 40–60 留給細月亮；滿月那張 x 30–42、y 20–42 一圈淡淡的光留給滿月。
   bg-home-morning 右邊樹根小屋（門 x 55–75、台階 y 68–75），門前草地 y 80 以下，左邊朝霞 x 5–25、y 35–50，上方中間天空空著。
   bg-room-*（檯燈亮、暗、手電筒光三張同構圖）：左邊圓桌 x 10–30、桌面 y 48–52（檯燈在 x 20），右邊小床 x 67–95，
   中間圓地毯 x 25–72、y 66–90；bg-room-beam 的光束從 x 19、y 54 往右射到窗戶和床上（兔媽媽 flashOn 的燈頭對齊那裡）。 */
StoryData.addBook('moon-phases', {
  color: '#7B8CDE',
  cover: { bg: 'bg-hill-moonlit.jpg', actor: 'mpBunny', pose: 'jump' },
  voices: {
    '小兔': { actor: 'mpBunny', color: '#FFD84D' },
    '貓頭鷹爺爺': { actor: 'mpOwl', color: '#C08B5C' },
    '兔媽媽': { actor: 'mpMama', color: '#C7A8F0' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    mpBunny: {
      wave: { src: 'bunny-wave.png' },
      look: { src: 'bunny-look-up.png' },              // 坐在地上，歪頭往右上看
      half: { src: 'bunny-half-hands.png' },           // 兩手在胸前比半個圓
      jump: { src: 'bunny-jump.png' },
      pjRub: { src: 'bunny-pj-rub.png' },              // 睡衣、揉眼睛
      pjWorry: { src: 'bunny-pj-worry.png' },          // 睡衣、耳朵垂下來
      search: { src: 'bunny-search.png' },             // 手遮額頭往左邊張望
      ballMe: { src: 'bunny-ball-me.png' },            // 夾著白球、指自己
      ballUp: { src: 'bunny-ball-up.png' },            // 正側面朝左把球舉在臉前
      ballFull: { src: 'bunny-ball-full.png' },        // 朝右把球舉在右上
      proud: { src: 'bunny-proud.png' }
    },
    mpOwl: {
      smile: { src: 'owl-smile.png' },
      wink: { src: 'owl-wink.png' },
      point: { src: 'owl-point.png' },                 // 張開翅膀往右上指
      nod: { src: 'owl-nod.png' }
    },
    mpMama: {
      flashPoint: { src: 'mama-flash-point.png' },     // 拿著關著的手電筒、往右指（字幕臉用這張）
      pat: { src: 'mama-pat-bunny.png' },              // 蹲著摸小兔的頭（小兔在右）
      flashOn: { src: 'mama-flash-on.png' },           // 兩手拿手電筒往右照
      circle: { src: 'mama-bunny-circle.png' },        // 抱小兔坐著、在左上畫虛線大圓
      aha: { src: 'mama-bunny-aha.png' }               // 抱小兔坐著、小兔恍然大悟
    },
    mpMoon: {
      crescent: { src: 'moon-crescent.png' },
      half: { src: 'moon-half.png' },
      full: { src: 'moon-full.png' }
    },
    mpProp: { table: { src: 'prop-flash-ball.png' } }, // 桌上的手電筒和白球
    mpSun: { icon: { src: 'sun-icon.png' } },
    mpMoonIcon: { icon: { src: 'moon-full.png' } },
    mpEarth: { icon: { src: 'earth-icon.png' } },
    mpView: {
      dark: { src: 'ball-dark.png' },
      crescent: { src: 'ball-crescent.png' },
      half: { src: 'ball-half.png' },
      full: { src: 'ball-full.png' }                   // 四周多幾條小光芒，圖比較扁
    }
  },
  taps: {
    mpBunny: ['hop', 'hearts'],
    mpOwl: ['nod', 'notes'],
    mpMama: ['nod', 'hearts'],
    mpMoon: ['wiggle', 'sparkle'],
    mpProp: ['wiggle', 'sparkle'],
    mpSun: ['wiggle', 'sparkle'],
    mpMoonIcon: ['wiggle', 'sparkle'],
    mpEarth: ['wiggle', 'sparkle'],
    mpView: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 傍晚的山坡：小兔坐在草地上抬頭看右邊的細月亮；貓頭鷹爺爺站在樹枝上笑咪咪地低頭看
      bg: 'bg-hill-dusk.jpg',
      actors: [
        { id: 'mpMoon', pose: 'crescent', x: 80, y: 56, h: 14, loop: 'still' },
        { id: 'mpOwl', pose: 'smile', x: 27, y: 48.5, h: 22 },
        { id: 'mpBunny', pose: 'look', x: 58, y: 93, h: 34 }
      ],
      cues: [
        { l: 0, at: 1.6, id: 'mpBunny', anim: 'nod' },                 // 「最喜歡晚上看月亮」
        { l: 0, at: 1.9, fx: 'sparkle', id: 'mpMoon' },
        { l: 1, at: 1.6, id: 'mpMoon', anim: 'wiggle' },               // 「像一根香蕉」
        { l: 2, id: 'mpBunny', anim: 'hop' },                          // 「月亮被誰咬了一口嗎？」
        { l: 2, at: 1.2, id: 'mpBunny', anim: 'wiggle' },
        { l: 3, id: 'mpOwl', anim: 'nod' },                            // 「呵呵」
        { l: 3, at: 0.3, id: 'mpOwl', anim: 'nod' },
        { l: 3, at: 1.4, fx: 'notes', id: 'mpOwl' }                    // 「每天晚上都來看看吧！」
      ]
    },
    { // 2 過了幾天的晚上：天上半個月亮；小兔兩手比半圓對照；貓頭鷹爺爺在樹枝上眨眼
      bg: 'bg-hill-night.jpg',
      actors: [
        { id: 'mpMoon', pose: 'half', x: 62, y: 30, h: 18, loop: 'still' },
        { id: 'mpOwl', pose: 'wink', x: 27, y: 48.5, h: 22 },
        { id: 'mpBunny', pose: 'half', x: 46, y: 92, h: 38 }
      ],
      cues: [
        { l: 0, at: 1.6, id: 'mpMoon', anim: 'wiggle' },               // 「月亮變胖了」
        { l: 1, at: 0.6, fx: 'sparkle', id: 'mpMoon' },                // 「半個圓」
        { l: 1, at: 0.8, id: 'mpBunny', anim: 'nod' },
        { l: 2, id: 'mpBunny', anim: 'hop' },                          // 「月亮吃了好多東西嗎？」
        { l: 2, at: 1.2, id: 'mpBunny', anim: 'wiggle' },
        { l: 3, id: 'mpOwl', anim: 'nod' },                            // 「再看幾天吧！」
        { l: 3, at: 0.8, fx: 'sparkle', id: 'mpOwl' }
      ]
    },
    { // 3 滿月照亮山坡：小兔跳起來往左上看；貓頭鷹爺爺張開翅膀指著月亮
      bg: 'bg-hill-moonlit.jpg',
      actors: [
        { id: 'mpMoon', pose: 'full', x: 36, y: 42, h: 20, loop: 'still' },
        { id: 'mpOwl', pose: 'point', x: 22, y: 48.5, h: 19 },
        { id: 'mpBunny', pose: 'jump', x: 64, y: 88, h: 36 }
      ],
      cues: [
        { l: 0, at: 1.8, id: 'mpMoon', anim: 'wiggle' },               // 「變成一整個圓！」
        { l: 0, at: 2.2, fx: 'sparkle', id: 'mpMoon' },
        { l: 1, at: 0.8, fx: 'sparkle', x: 60, y: 84 },                // 「把草地照亮了」
        { l: 1, at: 1.2, fx: 'sparkle', x: 84, y: 88 },
        { l: 2, id: 'mpBunny', anim: 'hop' },                          // 「哇！」
        { l: 2, at: 1.6, id: 'mpBunny', anim: 'hop' },                 // 「好圓，好亮」
        { l: 2, at: 3.0, fx: 'hearts', id: 'mpBunny' },                // 「大月餅」
        { l: 3, id: 'mpOwl', anim: 'nod' },                            // 「這叫做滿月」
        { l: 3, at: 0.9, fx: 'sparkle', id: 'mpMoon' }
      ]
    },
    { // 4 清晨的家門口：小兔穿睡衣揉眼睛，抬頭看上面的半個月亮（亮面朝左）；再過幾天變回細細的香蕉月亮，小兔好擔心
      bg: 'bg-home-morning.jpg',
      actors: [
        { id: 'mpMoon', pose: 'half', flip: true, x: 42, y: 30, h: 17, loop: 'still', hidden: true },
        { id: 'mpBunny', pose: 'pjRub', x: 62, y: 93, h: 38 }
      ],
      cues: [
        { l: 0, at: 2.4, id: 'mpBunny', anim: 'wiggle' },              // 「月亮又變瘦了」
        { l: 1, at: 0.6, id: 'mpMoon', show: true },                   // 「早上起床」
        { l: 1, at: 2.2, fx: 'sparkle', id: 'mpMoon' },                // 「半個月亮」
        { l: 1, at: 2.4, id: 'mpBunny', anim: 'nod' },
        { l: 2, at: 0.6, id: 'mpMoon', hide: true },                   // 「再過幾天」
        { l: 2, at: 1.1, id: 'mpMoon', pose: 'crescent', x: 16, y: 50, h: 12, dur: 0.05 },
        { l: 2, at: 1.4, id: 'mpMoon', show: true },                   // 「又變回香蕉月亮」
        { l: 2, at: 2.0, fx: 'sparkle', id: 'mpMoon' },
        { l: 3, id: 'mpBunny', pose: 'pjWorry', anim: 'wiggle' },      // 「是不是生病了？」
        { l: 3, at: 2.0, id: 'mpBunny', anim: 'wiggle' }
      ]
    },
    { // 5 晚上的山坡，天上沒有月亮：小兔耳朵豎高高、手遮額頭東張西望，最後跑回家
      bg: 'bg-hill-night.jpg',
      actors: [
        { id: 'mpBunny', pose: 'search', x: 62, y: 92, h: 40 }
      ],
      cues: [
        { l: 0, at: 1.4, id: 'mpBunny', anim: 'wiggle' },              // 「晚上找月亮」
        { l: 0, at: 2.6, id: 'mpBunny', flip: true, anim: 'hop' },     // 「早上也找」往右看
        { l: 1, id: 'mpBunny', flip: false, anim: 'hop' },             // 「月亮！」
        { l: 1, at: 1.0, id: 'mpBunny', x: 54, dur: 0.8 },
        { l: 1, at: 1.6, id: 'mpBunny', flip: true, anim: 'hop' },     // 「你去哪裡了？」
        { l: 2, at: 0.6, id: 'mpBunny', x: 116, y: 94, dur: 1.4 }      // 「小兔跑回家」
      ]
    },
    { // 6 家裡、檯燈開著：媽媽蹲下來摸摸小兔的頭；桌上的手電筒和白球
      bg: 'bg-room-lamp.jpg',
      actors: [
        { id: 'mpProp', pose: 'table', x: 21, y: 52, h: 6.5, loop: 'still' },
        { id: 'mpMama', pose: 'pat', x: 50, y: 90, h: 52 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'mpMama', anim: 'nod' },                  // 「別擔心」
        { l: 0, at: 1.4, fx: 'hearts', x: 58, y: 52 },                 // 「月亮沒有不見」
        { l: 1, at: 0.6, id: 'mpMama', anim: 'hop' },                  // 「我們來玩一個遊戲」
        { l: 2, at: 2.0, id: 'mpProp', anim: 'hop' },                  // 「拿出手電筒」
        { l: 2, at: 2.2, fx: 'sparkle', x: 18, y: 44 },
        { l: 2, at: 3.0, fx: 'sparkle', x: 24, y: 44 }                 // 「白色的球」
      ]
    },
    { // 7 燈關了：媽媽拿著手電筒指小兔手上的白球；旁邊小圖示：手電筒＝太陽、白球＝月亮、小兔＝地球
      bg: 'bg-room-dark.jpg',
      actors: [
        { id: 'mpSun', pose: 'icon', x: 47, y: 60, h: 11, loop: 'still', hidden: true },
        { id: 'mpMoonIcon', pose: 'icon', x: 81, y: 80, h: 10, loop: 'still', hidden: true },
        { id: 'mpEarth', pose: 'icon', x: 81, y: 60, h: 13, loop: 'still', hidden: true },
        { id: 'mpMama', pose: 'flashPoint', x: 30, y: 92, h: 54 },
        { id: 'mpBunny', pose: 'ballMe', x: 66, y: 93, h: 44 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'mpMama', anim: 'nod' },                  // 「月亮自己不會發光」
        { l: 1, at: 0.2, id: 'mpSun', show: true, anim: 'hop' },       // 「是太陽」
        { l: 1, at: 1.4, id: 'mpMoonIcon', show: true, anim: 'hop' },  // 「照著月亮」
        { l: 1, at: 2.6, fx: 'sparkle', id: 'mpMoonIcon' },            // 「月亮才會亮」
        { l: 2, at: 0.2, id: 'mpSun', anim: 'wiggle' },                // 「手電筒是太陽」
        { l: 2, at: 0.4, fx: 'sparkle', x: 44, y: 64 },
        { l: 2, at: 1.8, id: 'mpMoonIcon', anim: 'wiggle' },           // 「這顆球是月亮」
        { l: 2, at: 2.0, fx: 'sparkle', x: 71, y: 78 },
        { l: 3, id: 'mpBunny', anim: 'hop' },                          // 「那我呢？」
        { l: 4, at: 0.3, id: 'mpMama', anim: 'nod' },                  // 「你就是」
        { l: 4, at: 1.0, id: 'mpEarth', show: true, anim: 'hop' },     // 「我們住的地球」
        { l: 4, at: 1.6, fx: 'sparkle', id: 'mpEarth' }
      ]
    },
    { // 8 手電筒的光照著小兔舉在臉前的白球：一半亮、一半暗；小兔在原地慢慢繞圈
      bg: 'bg-room-beam.jpg',
      actors: [
        { id: 'mpMama', pose: 'flashOn', x: 10, y: 77, h: 52 },
        { id: 'mpBunny', pose: 'ballUp', x: 64, y: 82, h: 52 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'mpMama', anim: 'nod' },                  // 「媽媽打開手電筒」
        { l: 0, at: 0.8, fx: 'sparkle', x: 20, y: 52 },
        { l: 0, at: 2.6, fx: 'sparkle', x: 52, y: 50 },                // 「照著小兔手上的球」
        { l: 1, at: 0.6, id: 'mpBunny', anim: 'nod' },                 // 「球的一半亮了」
        { l: 2, at: 0.3, id: 'mpMama', anim: 'nod' },                  // 「月亮也一樣」
        { l: 2, at: 2.4, fx: 'sparkle', x: 52, y: 50 },                // 「一顆圓球喔」
        { l: 3, at: 1.4, id: 'mpBunny', x: 67, y: 81, dur: 1.0 },      // 「在原地慢慢繞一圈」
        { l: 3, at: 2.4, id: 'mpBunny', x: 64, y: 82, dur: 1.0 }
      ]
    },
    { // 9 小兔往左轉著走：右上方的大球是「小兔眼睛看到的球」，暗 → 細細一彎 → 一半 → 整顆都亮
      bg: 'bg-room-beam.jpg',
      actors: [
        { id: 'mpMama', pose: 'flashOn', x: 10, y: 77, h: 52 },
        { id: 'mpBunny', pose: 'ballUp', x: 62, y: 82, h: 52 },
        { id: 'mpView', pose: 'dark', x: 88, y: 46, h: 28, loop: 'still', hidden: true }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'mpView', show: true },                   // 「球在我和手電筒中間」
        { l: 0, at: 2.2, id: 'mpView', anim: 'wiggle' },               // 「看不到亮的地方！」
        { l: 1, at: 0.2, id: 'mpBunny', x: 63.5, y: 81.5, dur: 0.8 },      // 「再走一點」
        { l: 1, at: 0.9, id: 'mpView', pose: 'crescent', anim: 'hop' },  // 「香蕉月亮！」
        { l: 1, at: 1.2, fx: 'sparkle', x: 96, y: 32 },
        { l: 2, at: 0.2, id: 'mpBunny', x: 65, y: 81, dur: 0.8 },      // 「再走」
        { l: 2, at: 0.9, id: 'mpView', pose: 'half', anim: 'hop' },    // 「變成半個圓！」
        { l: 3, id: 'mpBunny', pose: 'ballFull', x: 55, y: 83, h: 52, dur: 0.6 },  // 「走到這裡」背對手電筒
        { l: 3, at: 1.0, id: 'mpView', pose: 'full', h: 29, y: 46.4, anim: 'hop' },  // 「整個球都亮了」
        { l: 3, at: 1.2, fx: 'sparkle', id: 'mpView' },
        { l: 3, at: 2.4, id: 'mpBunny', anim: 'hop' },                 // 「是滿月！」
        { l: 4, at: 0.4, id: 'mpMama', anim: 'nod' }                   // 「看不到月亮，是亮的那一面沒對著我們」
      ]
    },
    { // 10 檯燈又開了：媽媽抱小兔坐在床邊，用手指在空中畫一大圈；小兔恍然大悟
      bg: 'bg-room-lamp.jpg',
      actors: [
        { id: 'mpMama', pose: 'circle', x: 76, y: 94, h: 58 }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'sparkle', x: 67, y: 46 },                // 「月亮繞著地球」
        { l: 0, at: 2.2, id: 'mpMama', anim: 'nod' },                  // 「慢慢走一大圈」
        { l: 1, at: 1.4, fx: 'sparkle', x: 67, y: 46 },                // 「大約要一個月」
        { l: 2, at: 1.0, id: 'mpMama', anim: 'nod' },                  // 「亮的地方多」
        { l: 3, at: 1.0, id: 'mpMama', anim: 'nod' },                  // 「亮的地方少」
        { l: 4, id: 'mpMama', pose: 'aha', anim: 'hop' },              // 「原來月亮沒有生病」
        { l: 4, at: 1.8, fx: 'hearts', x: 72, y: 50 }                  // 「它在繞著我們走路！」
      ]
    },
    { // 11 傍晚的山坡又看到細細的月亮：小兔揮手說歡迎回來，轉向貓頭鷹爺爺得意地回答；爺爺點點頭
      bg: 'bg-hill-dusk.jpg',
      actors: [
        { id: 'mpMoon', pose: 'crescent', x: 80, y: 56, h: 14, loop: 'still' },
        { id: 'mpOwl', pose: 'smile', x: 27, y: 48.5, h: 22 },
        { id: 'mpBunny', pose: 'wave', x: 58, y: 92, h: 38 }
      ],
      cues: [
        { l: 0, at: 2.0, fx: 'sparkle', id: 'mpMoon' },                // 「又看到香蕉月亮」
        { l: 1, id: 'mpBunny', anim: 'hop' },                          // 「月亮，歡迎回來！」
        { l: 1, at: 0.6, fx: 'hearts', id: 'mpBunny' },
        { l: 2, at: 0.3, id: 'mpOwl', anim: 'nod' },                   // 「小兔，你知道……」
        { l: 3, id: 'mpBunny', pose: 'proud', x: 52, anim: 'hop' },    // 「知道！」
        { l: 3, at: 1.4, fx: 'sparkle', id: 'mpMoon' },                // 「太陽照著它」
        { l: 3, at: 3.0, id: 'mpBunny', anim: 'nod' },                 // 「繞著地球走一圈！」
        { l: 4, id: 'mpOwl', pose: 'nod', anim: 'nod' },               // 「晚安，月亮」
        { l: 4, at: 1.6, fx: 'zzz', x: 60, y: 56 }                     // 「晚安，小兔」
      ]
    }
  ]
});
