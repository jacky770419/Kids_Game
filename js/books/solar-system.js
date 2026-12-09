/* 太陽系一家人：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 solar-system-script.js。
   小米和小鐵合在一張圖（戴頭盔的 duo-helmet、火箭窗戶裡的 rocket-*、duo-count、床上的 mimi-bed-hug）：
   兩個人都會說話，所以同一張圖同時給 ssMimi 和 ssTinbo（姿勢名一樣），兩個疊在同一個位置、一次只亮一個，
   誰說話就 show 誰（新的先出現、舊的 0.35 秒後才消失，交叉淡入時才不會透明一下）——說話的那個才會「動嘴」跳。
   下面的 duo()／both()／say() 就是做這件事：位置、姿勢、翻面、小動作一律兩個一起下。
   ssMimi 的第一個姿勢是 point、ssTinbo 是 wag（字幕圓框的臉）。
   換背景：引擎不能在一頁中間換背景，所以第 2、14 頁用 ssBg（整張背景圖當紙偶，h 100、y 100 剛好蓋滿舞台，loop still）。
   角色的前後是照 y 排的（z＝y×10），ssBg 在 y 100，要站在它前面的角色 y 要 ≥ 100.5（腳底貼著畫面下緣）。
     第 2 頁：書頁背景是晚上的院子，第 4 句「來到黑色的宇宙」ssBg（bg-space）出現，火箭 y 100.5 從左邊飛進來。
     第 14 頁：書頁背景是有月亮的太空，第 3 句「咚！」ssBg（bg-yard-morning）出現，火箭、小米、小鐵都 y 100.5。
   方向：火箭紙偶都是機頭朝右（窗戶裡小米在左、小鐵在右），第 3～7、9～12、14 頁翻面（flip）讓窗戶裡的人朝左看行星／太陽；
   第 8 頁火箭往右飛過小行星帶不翻。小米 point 往左上指（牆上海報）、hooray 正面偏右、bedHug 往右上看窗外；
   小鐵 wag／jump 朝左；水星左半邊被太陽照亮；火星、海王星往右吹（吹向火箭）；天王星側躺。
   背景：bg-bedroom-night／dark 海報 x 7–51、y 22–50（太陽 x 7–14、行星 x 16–50），床 x 2–42、y 52–80，窗戶 x 58–90、y 18–58，
   地板 y 75 以下，右下角 x 90–97 是玩具火箭；bg-bedroom-dark 窗外的金星亮點在 x 77、y 54。
   bg-yard-night／morning 房子 x 65–100、y 45–75，左邊樹 x 0–25，草地 y 72 以下。
   bg-space-sun 左邊三分之一是金黃光暈；bg-space-earth 月亮在 x 74–82、y 12–25；
   bg-asteroids 石頭在左上 y 5–30、下方 y 64–85，中間一條橫的空帶；bg-space-far 幾乎全黑、看不到遠方的太陽，
   所以第 11、12 頁的「遠方的太陽」是 ssSun 縮成 h 7 放在左邊 x 9、y 34。
   第 13 頁 planets-family 一排八顆（圖寬的中心：水 .045、金 .14、地 .25、火 .36、木 .495、土 .67、天 .82、海 .94），
   放 x 64、y 56、h 21（寬 67，左緣 30.4），行星中心 y 約 46。 */
(function () {
  'use strict';
  const DUO = ['ssMimi', 'ssTinbo'];
  // 兩個一起擺：first＝一開始亮哪一個（'M'／'T'；不寫＝兩個都先藏著）
  const duo = (def, first) => [
    Object.assign({ id: 'ssMimi', hidden: first !== 'M' }, def),
    Object.assign({ id: 'ssTinbo', hidden: first !== 'T' }, def)
  ];
  // 兩個一起動（位置、姿勢、翻面、小動作、出現消失）
  const both = (c) => DUO.map((id) => Object.assign({ id: id }, c));
  // 換人說話：who 'M'／'T'
  const say = (l, who, at) => {
    const on = who === 'M' ? 'ssMimi' : 'ssTinbo';
    const off = who === 'M' ? 'ssTinbo' : 'ssMimi';
    return [{ l: l, at: at || 0, id: on, show: true }, { l: l, at: (at || 0) + 0.35, id: off, hide: true }];
  };

  StoryData.addBook('solar-system', {
    color: '#7FA8F0',
    cover: { bg: 'bg-space.jpg', actor: 'ssMimi', pose: 'wave' },
    voices: {
      '小米': { actor: 'ssMimi', color: '#FFD45C' },
      '小鐵': { actor: 'ssTinbo', color: '#B8C7D9' },
      '太陽公公': { actor: 'ssSun', color: '#FFB347' },
      '水星': { actor: 'ssMercury', color: '#B5B5C2' },
      '金星': { actor: 'ssVenus', color: '#F6E27A' },
      '地球': { actor: 'ssEarth', color: '#6FB7F0' },
      '火星': { actor: 'ssMars', color: '#E8794A' },
      '木星': { actor: 'ssJupiter', color: '#E0A060' },
      '土星': { actor: 'ssSaturn', color: '#F2D795' },
      '天王星': { actor: 'ssUranus', color: '#9FE3DA' },
      '海王星': { actor: 'ssNeptune', color: '#5B9BF0' }
    },
    sprites: {
      // 字幕圓框用第一個姿勢的臉
      ssMimi: {
        point: { src: 'mimi-point.png' },              // 往左上指
        hooray: { src: 'mimi-hooray.png' },
        helmet: { src: 'duo-helmet.png' },             // ↓ 以下是兩個人合在一起的圖，ssTinbo 也有一份
        launch: { src: 'rocket-launch.png' },          // 直直往上飛，下面一團火
        wow: { src: 'rocket-wow.png' },
        shades: { src: 'rocket-sunglasses.png' },
        sweat: { src: 'rocket-sweat.png' },
        stare: { src: 'rocket-stare.png' },
        wave: { src: 'rocket-wave.png' },
        laugh: { src: 'rocket-laugh.png' },
        lookup: { src: 'rocket-lookup.png' },
        dreamy: { src: 'rocket-dreamy.png' },
        tilt: { src: 'rocket-tilt.png' },
        press: { src: 'rocket-press.png' },
        count: { src: 'duo-count.png' },
        bedHug: { src: 'mimi-bed-hug.png' }
      },
      ssTinbo: {
        wag: { src: 'tinbo-wag.png' },
        jump: { src: 'tinbo-jump.png' },
        spin: { src: 'tinbo-spin.png' },
        helmet: { src: 'duo-helmet.png' },
        launch: { src: 'rocket-launch.png' },
        wow: { src: 'rocket-wow.png' },
        shades: { src: 'rocket-sunglasses.png' },
        sweat: { src: 'rocket-sweat.png' },
        stare: { src: 'rocket-stare.png' },
        wave: { src: 'rocket-wave.png' },
        laugh: { src: 'rocket-laugh.png' },
        lookup: { src: 'rocket-lookup.png' },
        dreamy: { src: 'rocket-dreamy.png' },
        tilt: { src: 'rocket-tilt.png' },
        press: { src: 'rocket-press.png' },
        bedHug: { src: 'mimi-bed-hug.png' }
      },
      ssRocket: {
        park: { src: 'rocket-park.png' },              // 空的、艙門開著
        landed: { src: 'rocket-landed.png' }           // 空的、艙門開著、底下冒煙
      },
      ssSun: {
        talk: { src: 'sun-talk.png' },
        laugh: { src: 'sun-laugh.png' }
      },
      ssMercury: { hot: { src: 'mercury-hot.png' } },
      ssVenus: { pose: { src: 'venus-pose.png' } },
      ssEarth: { welcome: { src: 'earth-welcome.png' } },
      ssMars: { blow: { src: 'mars-blow.png' } },
      ssRocks: { wave: { src: 'asteroids-wave.png' } },
      ssJupiter: { laugh: { src: 'jupiter-laugh.png' } },
      ssSaturn: { dance: { src: 'saturn-dance.png' } },
      ssUranus: { yawn: { src: 'uranus-yawn.png' } },
      ssNeptune: { blow: { src: 'neptune-blow.png' } },
      ssFamily: { row: { src: 'planets-family.png' } },
      ssBg: {                                          // 一頁中間換背景用
        space: { src: 'bg-space.jpg' },
        yard: { src: 'bg-yard-morning.jpg' }
      }
    },
    taps: {
      ssMimi: ['hop', 'hearts'],
      ssTinbo: ['hop', 'sparkle'],
      ssRocket: ['wiggle', 'sparkle'],
      ssSun: ['wiggle', 'sparkle'],
      ssMercury: ['wiggle', 'spout'],
      ssVenus: ['hop', 'sparkle'],
      ssEarth: ['hop', 'hearts'],
      ssMars: ['wiggle', 'puff'],
      ssRocks: ['hop', 'sparkle'],
      ssJupiter: ['wiggle', 'sparkle'],
      ssSaturn: ['spin', 'sparkle'],
      ssUranus: ['spin', 'zzz'],
      ssNeptune: ['wiggle', 'puff'],
      ssFamily: ['wiggle', 'sparkle'],
      ssBg: ['still', 'none']                          // 背景不動
    },
    pages: [
      { // 1 小米的房間（晚上）：小米指著牆上的太陽系海報，小鐵在旁邊搖尾巴；說要坐火箭去拜訪
        bg: 'bg-bedroom-night.jpg',
        actors: [
          { id: 'ssMimi', pose: 'point', x: 55, y: 95, h: 48 },
          { id: 'ssTinbo', pose: 'wag', x: 77, y: 96, h: 24 }
        ],
        cues: [
          { l: 0, at: 0.2, id: 'ssMimi', anim: 'nod' },                 // 「小米」
          { l: 0, at: 1.9, id: 'ssTinbo', anim: 'hop' },                // 「叫做小鐵」
          { l: 1, id: 'ssMimi', anim: 'nod' },                          // 「小鐵，你看」
          { l: 1, at: 1.4, fx: 'sparkle', x: 10, y: 37 },                // 「太陽」（海報左邊）
          { l: 1, at: 2.5, fx: 'sparkle', x: 34, y: 36 },               // 「八顆行星」
          { l: 2, at: 1.6, fx: 'hearts', x: 30, y: 26 },                // 「好像一家人」
          { l: 3, id: 'ssTinbo', pose: 'jump', anim: 'hop' },           // 「汪汪！」
          { l: 3, at: 1.2, id: 'ssTinbo', anim: 'hop' },                // 「坐火箭」
          { l: 4, id: 'ssMimi', pose: 'hooray', anim: 'hop' },          // 「好耶！」
          { l: 4, at: 0.7, id: 'ssTinbo', anim: 'hop' },
          { l: 4, at: 1.0, fx: 'sparkle', id: 'ssMimi' }                // 「出發！」
        ]
      },
      { // 2 院子（晚上）：戴好頭盔走進火箭；倒數、轟隆飛上天；換成黑色的宇宙，火箭從左邊飛進來
        bg: 'bg-yard-night.jpg',
        actors: [
          { id: 'ssRocket', pose: 'park', x: 26, y: 92, h: 62, loop: 'still' },
          ...duo({ pose: 'helmet', x: 62, y: 95, h: 44 }, 'M'),
          { id: 'ssBg', pose: 'space', x: 50, y: 100, h: 100, loop: 'still', hidden: true }
        ],
        cues: [
          ...both({ l: 0, at: 1.0, x: 40, dur: 1.2 }),                  // 「坐進火箭」
          ...both({ l: 0, at: 2.3, hide: true }),
          ...both({ l: 0, at: 2.6, pose: 'launch', x: 26, y: 101, h: 76, dur: 0.01 }),
          { l: 1, id: 'ssRocket', anim: 'wiggle' },                     // 「五」
          { l: 1, at: 0.7, id: 'ssRocket', anim: 'wiggle' },            // 「四」
          { l: 1, at: 1.4, id: 'ssRocket', anim: 'wiggle' },            // 「三」
          { l: 1, at: 2.0, id: 'ssRocket', anim: 'wiggle' },            // 「二」
          { l: 1, at: 2.6, id: 'ssRocket', anim: 'wiggle' },            // 「一」
          { l: 1, at: 3.1, id: 'ssTinbo', show: true },                 // 「出發！」點火
          { l: 1, at: 3.4, id: 'ssRocket', hide: true },
          { l: 1, at: 3.2, fx: 'sparkle', x: 26, y: 90 },
          ...both({ l: 2, anim: 'wiggle' }),                            // 「轟隆！」
          { l: 2, at: 0.3, fx: 'sparkle', x: 26, y: 88 },
          ...both({ l: 2, at: 1.0, y: 0, dur: 1.8 }),                   // 「飛上天了！」
          { l: 3, id: 'ssBg', show: true },                             // 「飛出地球，來到黑色的宇宙」
          { l: 3, id: 'ssTinbo', hide: true },
          ...both({ l: 3, at: 0.1, pose: 'wow', x: -25, y: 100.5, h: 40, dur: 0.01 }),
          { l: 3, at: 0.4, id: 'ssMimi', show: true },
          ...both({ l: 3, at: 0.5, x: 50, dur: 2.4 }),
          ...both({ l: 4, anim: 'hop' }),                               // 「哇」
          { l: 4, at: 0.8, fx: 'sparkle', x: 28, y: 24 },               // 「好多星星！」
          { l: 4, at: 1.2, fx: 'sparkle', x: 74, y: 30 }
        ]
      },
      { // 3 太陽：左邊很大的太陽公公，火箭停在右邊（翻面、窗戶朝太陽），小米戴墨鏡
        bg: 'bg-space-sun.jpg',
        actors: [
          { id: 'ssSun', pose: 'talk', x: 14, y: 92, h: 82 },
          ...duo({ pose: 'shades', flip: true, x: 118, y: 76, h: 32, loop: 'float' }, 'T')
        ],
        cues: [
          ...both({ x: 78, dur: 1.6 }),                                 // 「第一站，太陽！」
          { l: 1, at: 1.0, id: 'ssSun', h: 88, dur: 1.0 },              // 「好大的星星」
          { l: 1, at: 3.0, id: 'ssSun', anim: 'wiggle' },               // 「大火球」
          { l: 1, at: 3.1, fx: 'sparkle', x: 22, y: 30 },
          { l: 2, at: 0.2, id: 'ssSun', anim: 'nod' },                  // 「小朋友」
          ...both({ l: 2, at: 1.0, x: 82, dur: 0.8 }),                  // 「不要靠太近」火箭往後退
          { l: 2, at: 2.2, id: 'ssSun', anim: 'wiggle' },               // 「很燙喔！」
          { l: 3, id: 'ssSun', pose: 'laugh', anim: 'nod' },            // 「八顆行星」
          { l: 3, at: 2.2, id: 'ssSun', anim: 'spin' },                 // 「一圈又一圈」
          ...say(4, 'M'),
          ...both({ l: 4, at: 0.6, anim: 'hop' }),                      // 「太陽公公好！」
          { l: 4, at: 2.6, fx: 'hearts', x: 76, y: 46 }                 // 「你的家人！」
        ]
      },
      { // 4 水星：太陽公公只露一部分貼在左邊（太陽好大），小小的水星在中間滿頭大汗；跑最快
        bg: 'bg-space-sun.jpg',
        actors: [
          { id: 'ssSun', pose: 'talk', x: 6, y: 112, h: 120 },
          { id: 'ssMercury', pose: 'hot', x: 60, y: 56, h: 15, loop: 'float' },
          ...duo({ pose: 'sweat', flip: true, x: 116, y: 86, h: 28, loop: 'float' }, 'T')
        ],
        cues: [
          ...both({ x: 84, dur: 1.4 }),                                 // 「下一站，水星！」
          { l: 1, id: 'ssMercury', anim: 'hop' },                       // 「水星」
          { l: 1, at: 1.0, fx: 'sparkle', id: 'ssMercury' },            // 「最小的」
          { l: 1, at: 2.2, id: 'ssSun', anim: 'nod' },                  // 「離太陽最近」
          { l: 2, id: 'ssMercury', anim: 'hop' },                       // 「我是水星！」
          { l: 2, at: 1.4, fx: 'spout', id: 'ssMercury' },              // 「太陽照到的地方」
          { l: 2, at: 2.8, id: 'ssMercury', anim: 'wiggle' },           // 「好燙」
          { l: 2, at: 3.2, id: 'ssMercury', anim: 'wiggle' },           // 「好燙！」
          { l: 3, at: 0.4, id: 'ssMercury', x: 50, y: 70, dur: 0.35 },  // 「繞太陽一圈」
          { l: 3, at: 0.75, id: 'ssMercury', x: 64, y: 72, dur: 0.35 },
          { l: 3, at: 1.1, id: 'ssMercury', x: 68, y: 52, dur: 0.35 },
          { l: 3, at: 1.45, id: 'ssMercury', x: 60, y: 56, dur: 0.35 },
          { l: 3, at: 1.8, id: 'ssMercury', anim: 'hop' },              // 「跑最快！」
          ...say(4, 'M'),
          ...both({ l: 4, at: 1.1, anim: 'nod' }),                      // 「沒有河」
          ...both({ l: 4, at: 2.2, anim: 'nod' })                       // 「也沒有海呢」
        ]
      },
      { // 5 金星：亮晶晶擺姿勢的金星，火箭裡兩個看呆了
        bg: 'bg-space-sun.jpg',
        actors: [
          { id: 'ssVenus', pose: 'pose', x: 42, y: 74, h: 36, loop: 'float' },
          ...duo({ pose: 'stare', flip: true, x: 116, y: 84, h: 30, loop: 'float' }, 'T')
        ],
        cues: [
          ...both({ x: 82, dur: 1.4 }),                                 // 「下一站，金星！」
          { l: 1, id: 'ssVenus', anim: 'hop' },                         // 「我是金星！」
          { l: 1, at: 1.8, fx: 'sparkle', id: 'ssVenus' },              // 「最亮的行星」
          { l: 2, at: 1.0, id: 'ssVenus', anim: 'wiggle' },             // 「很厚的空氣」
          { l: 2, at: 3.0, id: 'ssVenus', anim: 'wiggle' },             // 「跑不出去」
          { l: 3, at: 1.3, id: 'ssVenus', anim: 'nod' },                // 「最熱的」
          { l: 3, at: 1.5, fx: 'sparkle', x: 42, y: 40 },
          ...say(4, 'M'),
          ...both({ l: 4, at: 0.3, anim: 'nod' }),                      // 「我在家裡」
          { l: 4, at: 2.1, fx: 'sparkle', x: 40, y: 36 }                // 「在天上閃！」
        ]
      },
      { // 6 地球：媽媽一樣張開手歡迎回家的地球，右上是月亮
        bg: 'bg-space-earth.jpg',
        actors: [
          { id: 'ssEarth', pose: 'welcome', x: 38, y: 82, h: 48, loop: 'float' },
          ...duo({ pose: 'wave', flip: true, x: 116, y: 88, h: 28, loop: 'float' }, 'T')
        ],
        cues: [
          ...both({ x: 80, dur: 1.4 }),                                 // 「下一站，地球！」
          { l: 1, id: 'ssEarth', anim: 'hop' },                         // 「我是地球」
          { l: 1, at: 2.2, fx: 'hearts', id: 'ssEarth' },               // 「你們的家喔！」
          { l: 2, at: 1.2, fx: 'spout', id: 'ssEarth' },                // 「好多水」
          { l: 2, at: 1.9, fx: 'sparkle', x: 30, y: 58 },               // 「花草樹木」
          ...both({ l: 2, at: 3.4, anim: 'hop' }),                      // 「也有我們」
          ...say(3, 'M'),
          { l: 3, at: 0.4, fx: 'hearts', x: 80, y: 60 },                // 「有爸爸、媽媽」
          ...both({ l: 3, at: 1.9, anim: 'hop' }),                      // 「也有我！」
          ...say(4, 'T'),
          ...both({ l: 4, anim: 'hop' }),                               // 「汪汪！」
          ...both({ l: 4, at: 1.0, anim: 'hop' })                       // 「也有我！」
        ]
      },
      { // 7 火星：紅色的火星眨眼往右吹紅沙，火箭在右邊，小米抱著肚子笑
        bg: 'bg-space.jpg',
        actors: [
          { id: 'ssMars', pose: 'blow', x: 30, y: 66, h: 36, loop: 'float' },
          ...duo({ pose: 'laugh', flip: true, x: 116, y: 82, h: 30, loop: 'float' }, 'T')
        ],
        cues: [
          ...both({ x: 79, dur: 1.4 }),                                 // 「下一站，火星！」
          { l: 1, at: 0.6, fx: 'sparkle', id: 'ssMars' },               // 「紅色的」
          { l: 1, at: 2.6, fx: 'puff', id: 'ssMars' },                  // 「紅色的沙」
          { l: 2, id: 'ssMars', anim: 'hop' },                          // 「我的沙子」
          { l: 2, at: 1.3, id: 'ssMars', anim: 'wiggle' },              // 「生鏽的鐵」
          { l: 2, at: 2.7, id: 'ssMars', anim: 'nod' },                 // 「紅色的！」
          ...say(3, 'M'),
          ...both({ l: 3, at: 0.6, anim: 'wiggle' }),                   // 「好像穿了一件紅衣服」
          ...both({ l: 3, at: 1.6, anim: 'hop' }),
          { l: 4, at: 1.1, id: 'ssMars', anim: 'wiggle' },              // 「很冷」
          { l: 4, at: 1.4, id: 'ssMars', anim: 'wiggle' },
          { l: 4, at: 2.3, id: 'ssMars', anim: 'nod' }                  // 「要穿外套喔！」
        ]
      },
      { // 8 小行星帶：火箭往右飛過中間的空帶，右上一群小石頭揮手
        bg: 'bg-asteroids.jpg',
        actors: [
          { id: 'ssRocks', pose: 'wave', x: 80, y: 46, h: 34, loop: 'float', hidden: true },
          ...duo({ pose: 'wave', x: -20, y: 68, h: 26, loop: 'float' }, 'M')
        ],
        cues: [
          ...both({ x: 18, dur: 3.0 }),                                 // 「火星和木星中間」
          { l: 0, at: 2.5, fx: 'sparkle', x: 22, y: 20 },               // 「大石頭」
          { l: 0, at: 3.4, fx: 'sparkle', x: 78, y: 74 },               // 「小石頭」
          { l: 1, id: 'ssRocks', show: true, anim: 'hop' },             // 「它們叫做小行星」
          ...both({ l: 1, at: 0.4, x: 40, dur: 2.2 }),                  // 「也繞著太陽走」
          ...say(2, 'T'),
          ...both({ l: 2, anim: 'hop' }),                               // 「汪！」
          { l: 2, at: 2.0, id: 'ssRocks', anim: 'wiggle' },             // 「家人！」
          ...say(3, 'M'),
          { l: 3, at: 0.6, id: 'ssRocks', anim: 'hop' },                // 「你們好！」
          { l: 3, at: 0.8, fx: 'hearts', id: 'ssRocks' }
        ]
      },
      { // 9 木星：大大的木星佔滿大半畫面，火箭小小的在右邊仰頭看
        bg: 'bg-space.jpg',
        actors: [
          { id: 'ssJupiter', pose: 'laugh', x: 40, y: 97, h: 88 },
          ...duo({ pose: 'lookup', flip: true, x: 112, y: 78, h: 20, loop: 'float' }, 'T')
        ],
        cues: [
          ...both({ x: 87, dur: 1.4 }),                                 // 「下一站，木星！」
          { l: 1, id: 'ssJupiter', anim: 'wiggle' },                    // 「哈哈！」
          { l: 1, at: 1.7, id: 'ssJupiter', anim: 'hop' },              // 「最大的行星！」
          { l: 2, at: 0.9, id: 'ssJupiter', anim: 'nod' },              // 「好大」
          { l: 2, at: 2.6, fx: 'sparkle', x: 30, y: 30 },               // 「一千多個地球」
          ...say(3, 'M'),
          { l: 3, at: 0.6, fx: 'sparkle', x: 47, y: 69 },               // 「紅色的大圓點」
          ...both({ l: 3, at: 1.8, anim: 'nod' }),                      // 「是什麼？」
          { l: 4, at: 1.4, id: 'ssJupiter', anim: 'wiggle' },           // 「好大的風暴」
          { l: 4, at: 1.5, fx: 'puff', x: 52, y: 66 },
          { l: 4, at: 2.7, id: 'ssJupiter', anim: 'nod' }               // 「比地球大喔！」
        ]
      },
      { // 10 土星：斜著光環跳舞的土星，小米托著下巴看得好入迷
        bg: 'bg-space.jpg',
        actors: [
          { id: 'ssSaturn', pose: 'dance', x: 38, y: 74, h: 46, loop: 'sway' },
          ...duo({ pose: 'dreamy', flip: true, x: 116, y: 84, h: 28, loop: 'float' }, 'T')
        ],
        cues: [
          ...both({ x: 82, dur: 1.4 }),                                 // 「下一站，土星！」
          { l: 1, id: 'ssSaturn', anim: 'hop' },                        // 「我是土星！」
          { l: 1, at: 2.4, fx: 'sparkle', id: 'ssSaturn' },             // 「漂亮的光環！」
          ...say(2, 'M'),
          ...both({ l: 2, at: 0.3, anim: 'nod' }),                      // 「光環是用什麼做的呀？」
          { l: 3, at: 0.6, fx: 'sparkle', x: 22, y: 58 },               // 「冰塊」
          { l: 3, at: 1.5, fx: 'sparkle', x: 54, y: 52 },               // 「小石頭」
          { l: 3, at: 2.4, id: 'ssSaturn', anim: 'spin' },              // 「一起繞著我跑！」
          ...say(4, 'T'),
          ...both({ l: 4, anim: 'hop' }),                               // 「汪汪！」
          { l: 4, at: 1.4, id: 'ssSaturn', anim: 'wiggle' },            // 「呼拉圈！」
          { l: 4, at: 1.8, id: 'ssSaturn', anim: 'wiggle' }
        ]
      },
      { // 11 天王星（很遠的外太空）：左邊小小的遠方太陽；躺著的天王星打哈欠，兩個一起歪頭
        bg: 'bg-space-far.jpg',
        actors: [
          { id: 'ssSun', pose: 'talk', x: 9, y: 34, h: 7 },
          { id: 'ssUranus', pose: 'yawn', x: 46, y: 80, h: 48, loop: 'float' },
          ...duo({ pose: 'tilt', flip: true, x: 116, y: 82, h: 28, loop: 'float' }, 'T')
        ],
        cues: [
          ...both({ x: 82, dur: 1.4 }),                                 // 「下一站，天王星！」
          ...both({ l: 1, anim: 'nod' }),                               // 「咦？」
          { l: 1, at: 1.5, id: 'ssUranus', anim: 'wiggle' },            // 「怎麼躺著呢？」
          { l: 2, fx: 'zzz', id: 'ssUranus' },                          // 「呵」打哈欠
          { l: 2, at: 2.7, id: 'ssUranus', anim: 'wiggle' },            // 「躺著」
          { l: 2, at: 3.1, id: 'ssUranus', anim: 'spin' },              // 「轉圈的」
          ...say(3, 'M'),
          { l: 3, at: 1.2, id: 'ssUranus', anim: 'spin' },              // 「在地上滾的球！」
          { l: 4, id: 'ssUranus', anim: 'nod' },                        // 「對呀」
          { l: 4, at: 2.2, id: 'ssUranus', anim: 'spin' },              // 「躺著繞太陽」
          { l: 4, at: 2.5, fx: 'sparkle', x: 9, y: 30 }
        ]
      },
      { // 12 海王星（很遠的外太空）：藍色的海王星往右吹大風，火箭靜靜停著；從這裡看，左邊的太陽好小
        bg: 'bg-space-far.jpg',
        actors: [
          { id: 'ssSun', pose: 'talk', x: 9, y: 34, h: 7 },
          { id: 'ssNeptune', pose: 'blow', x: 38, y: 70, h: 40, loop: 'float' },
          ...duo({ pose: 'press', flip: true, x: 116, y: 84, h: 28, loop: 'float' }, 'T')
        ],
        cues: [
          ...both({ x: 82, dur: 1.4 }),                                 // 「下一站，海王星！」
          { l: 1, id: 'ssNeptune', anim: 'hop' },                       // 「我是海王星！」
          { l: 1, at: 1.2, fx: 'puff', id: 'ssNeptune' },               // 「呼！」
          { l: 1, at: 1.6, fx: 'puff', id: 'ssNeptune' },               // 「呼！」
          { l: 1, at: 3.4, id: 'ssNeptune', anim: 'wiggle' },           // 「風最大！」
          { l: 1, at: 3.4, fx: 'puff', id: 'ssNeptune' },
          { l: 2, at: 0.7, fx: 'sparkle', id: 'ssNeptune' },            // 「藍色的」
          { l: 2, at: 2.0, fx: 'sparkle', x: 9, y: 30 },                // 「離太陽最遠」
          { l: 2, at: 3.4, id: 'ssNeptune', anim: 'wiggle' },           // 「好冷喔」
          ...say(3, 'T'),
          ...both({ l: 3, anim: 'hop' }),                               // 「汪！」
          { l: 3, at: 1.8, fx: 'puff', id: 'ssNeptune' },               // 「雲在跑！」
          ...say(4, 'M'),
          { l: 4, at: 1.1, fx: 'sparkle', x: 9, y: 30 },                // 「太陽」
          { l: 4, at: 1.2, id: 'ssSun', anim: 'hop' },
          ...both({ l: 4, at: 1.9, anim: 'nod' })                       // 「好小喔！」
        ]
      },
      { // 13 全家福：左邊露一半的太陽公公呵呵笑，八顆行星往右排一排，小米（飄著）在左下一顆一顆點過去
        bg: 'bg-space.jpg',
        actors: [
          { id: 'ssSun', pose: 'laugh', x: 2, y: 64, h: 62 },
          { id: 'ssFamily', pose: 'row', x: 64, y: 56, h: 21, loop: 'float' },
          { id: 'ssMimi', pose: 'count', x: 26, y: 99, h: 42, loop: 'float' }
        ],
        cues: [
          { l: 0, at: 1.0, id: 'ssFamily', anim: 'hop' },               // 「八顆行星」
          { l: 0, at: 2.2, id: 'ssMimi', anim: 'nod' },                 // 「一個接一個」
          { l: 1, fx: 'sparkle', x: 33.4, y: 45 },                      // 水星
          { l: 1, at: 1.0, fx: 'sparkle', x: 39.8, y: 45 },             // 金星
          { l: 1, at: 2.2, fx: 'sparkle', x: 47.2, y: 45 },             // 地球
          { l: 1, at: 3.2, fx: 'sparkle', x: 54.6, y: 45 },             // 火星
          { l: 1, at: 4.2, fx: 'sparkle', x: 63.7, y: 45 },             // 木星
          { l: 1, at: 5.0, fx: 'sparkle', x: 75.4, y: 45 },             // 土星
          { l: 1, at: 5.9, fx: 'sparkle', x: 85.5, y: 45 },             // 天王星
          { l: 1, at: 6.9, fx: 'sparkle', x: 93.6, y: 45 },             // 海王星
          { l: 1, at: 7.3, id: 'ssMimi', anim: 'hop' },
          { l: 2, id: 'ssFamily', anim: 'wiggle' },                     // 「一起念」
          { l: 2, at: 1.2, fx: 'notes', x: 33.4, y: 40 },               // 水
          { l: 2, at: 1.8, fx: 'notes', x: 39.8, y: 40 },               // 金
          { l: 2, at: 2.4, fx: 'notes', x: 47.2, y: 40 },               // 地
          { l: 2, at: 3.0, fx: 'notes', x: 54.6, y: 40 },               // 火
          { l: 2, at: 3.7, fx: 'notes', x: 63.7, y: 40 },               // 木
          { l: 2, at: 4.2, fx: 'notes', x: 75.4, y: 40 },               // 土
          { l: 2, at: 4.9, fx: 'notes', x: 85.5, y: 40 },               // 天
          { l: 2, at: 5.4, fx: 'notes', x: 93.6, y: 40 },               // 海
          { l: 3, id: 'ssSun', anim: 'hop' },                           // 「我們是太陽系一家人！」
          { l: 3, at: 0.8, id: 'ssFamily', anim: 'hop' },
          { l: 3, at: 1.2, id: 'ssMimi', anim: 'hop' },
          { l: 3, at: 1.4, fx: 'hearts', x: 64, y: 32 }
        ]
      },
      { // 14 飛回地球（太空）→「咚！」換成清晨的院子：火箭停好冒煙，小米跳起來、小鐵轉圈圈
        bg: 'bg-space-earth.jpg',
        actors: [
          { id: 'ssEarth', pose: 'welcome', x: 36, y: 80, h: 44, loop: 'float' },
          { id: 'ssBg', pose: 'yard', x: 50, y: 100, h: 100, loop: 'still', hidden: true },
          { id: 'ssRocket', pose: 'landed', x: 25, y: 100.5, h: 60, loop: 'still', hidden: true },
          ...duo({ pose: 'wave', flip: true, x: 114, y: 88, h: 26, loop: 'float' }, 'T')
        ],
        cues: [
          ...both({ x: 76, dur: 1.6 }),                                 // 「最後一站，地球！」
          ...both({ l: 0, at: 2.1, anim: 'hop' }),                      // 「我們回家囉！」
          { l: 1, at: 0.2, id: 'ssEarth', anim: 'hop' },                // 「火箭飛呀飛」
          ...both({ l: 1, at: 0.4, x: 52, y: 66, h: 15, dur: 1.5 }),
          ...both({ l: 1, at: 1.9, x: 40, y: 58, h: 5, dur: 0.6 }),     // 「飛回了地球」
          ...both({ l: 1, at: 2.4, hide: true }),
          { l: 2, id: 'ssBg', show: true },                             // 「咚！」院子
          { l: 2, id: 'ssRocket', show: true, anim: 'hop' },
          { l: 2, at: 0.3, fx: 'sparkle', x: 25, y: 92 },
          { l: 2, at: 1.2, id: 'ssRocket', anim: 'wiggle' },            // 「停在小米家的院子裡」
          { l: 2, at: 0.5, id: 'ssMimi', pose: 'hooray', flip: false, x: 56, y: 100.5, h: 46, loop: 'none', dur: 0.01 },
          { l: 2, at: 0.5, id: 'ssTinbo', pose: 'spin', flip: false, x: 77, y: 100.5, h: 24, loop: 'none', dur: 0.01 },
          { l: 3, id: 'ssMimi', show: true, anim: 'hop' },              // 「地球，我回來了！」
          { l: 3, at: 0.3, id: 'ssTinbo', show: true },
          { l: 3, at: 0.7, id: 'ssTinbo', anim: 'spin' },
          { l: 3, at: 1.2, fx: 'sparkle', id: 'ssMimi' },
          { l: 4, at: 0.6, id: 'ssMimi', anim: 'nod' },                 // 「跟媽媽說」
          { l: 4, at: 2.0, id: 'ssMimi', anim: 'hop' },                 // 「好遠的地方！」
          { l: 4, at: 2.2, id: 'ssTinbo', anim: 'spin' },
          { l: 4, at: 2.6, fx: 'hearts', id: 'ssMimi' }
        ]
      },
      { // 15 晚上的房間（關燈）：小米穿睡衣半躺在床上抱著小鐵，看著窗外那個好亮的光點（金星）
        bg: 'bg-bedroom-dark.jpg',
        actors: [
          ...duo({ pose: 'bedHug', x: 24, y: 79, h: 44 }, 'M')
        ],
        cues: [
          ...both({ l: 0, at: 2.4, anim: 'nod' }),                      // 「看著窗外」
          { l: 1, at: 1.0, fx: 'sparkle', x: 77, y: 52 },               // 「好亮的光點」
          ...say(2, 'T'),
          { l: 2, at: 1.0, fx: 'sparkle', x: 77, y: 52 },               // 「那是金星」
          ...both({ l: 2, at: 3.2, anim: 'nod' }),                      // 「晚安，金星。」
          ...say(3, 'M'),
          { l: 3, at: 1.4, fx: 'hearts', id: 'ssMimi' },                // 「再去宇宙玩」
          { l: 4, fx: 'zzz', id: 'ssMimi' }                             // 「晚安」
        ]
      }
    ]
  });
})();
