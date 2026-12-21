/* 五個好朋友：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 senses-script.js。
   小傑、媽媽、bg-park-noon／bg-park-dusk 沿用《影子跟著我》；這本小傑不戴帽子、紙偶都沒有地上影子，可以左右翻。
   高度：小傑站姿 h 40、媽媽 h 52（跟 shadow 差不多）；圖裡人不是撐滿整張的用 k 補：
     jie-hot 頭上有五顆小光球 k 1.16；坐著的 sit-cone／lick k 0.78；duo-home 媽媽撐滿、小傑只佔約 3/4，k 1.37（算小傑的姿勢）；
     mom-parasol 上面有陽傘 k 1.19。
   合在一起的圖：duo-armpit（鼻子湊到腋下聞）算小傑的姿勢 armpit，第 6 頁換上時把鼻子 seNose 藏起來；
     duo-home（傍晚牽手回家）算小傑的姿勢 home；friends-clap（四個拍手）、friends-wave（五個排一排揮手）是 seFriends，沒有人用它說話。
   方向：小傑 hot／wait／tiptoe／touch／cheer／sit-cone 朝右，look 身體朝左、頭和手往右指，shrug 正面眼睛往右；
     媽媽 parasol 朝左（第 9 頁在小傑左邊，翻成朝右）；眼睛 point 往右飛、往右指（第 8 頁翻成往左指那一小塊白色）；
     嘴巴 wide 朝左張大嘴；鼻子 sniff 朝左吸氣，dreamy 身體往左歪（第 7 頁翻成往右飄向樹叢）；耳朵 listen 朝右；
     小手 glow 手指往右伸；小女孩往右走；音符從右上往左下飄；香味線從右往左飄。duo-home 兩個人其實是往右走（不翻）。
   背景：park-noon 草地 y 52 以下全空，太陽 x 47–55、y 3–12（被頁點蓋住一半）；
     park-path 長椅＋路燈 x 3–27、y 43–62，右後方大樹 x 58–100、y 5–50，小路從左下彎到右後；
     bushes／bushes-peek 右邊大樹叢 x 40–100、y 10–70，前面草地 y 70 以下；peek 的那一小塊白色在 x 42、y 51（很小）；
     truck 冰淇淋車 x 47–86、y 18–70（車頂甜筒 x 54–75、y 18–40），左邊到中間 y 72 以下是草地；
     bench-truck 長椅 x 20–67、椅面約 y 62–68、椅腳到 y 79，右邊車尾 x 82–100；
     park-dusk 太陽 x 88–97、y 26–38，房子 x 0–33、y 28–47，草地 y 55 以下。 */
StoryData.addBook('senses', {
  color: '#FF9EC4',
  cover: { bg: 'bg-truck.jpg', actor: 'seJie', pose: 'cheer' },
  voices: {
    '小傑': { actor: 'seJie', color: '#8EC2F5' },
    '眼睛': { actor: 'seEyes', color: '#FF9EC4' },
    '耳朵': { actor: 'seEars', color: '#7FD6F0' },
    '鼻子': { actor: 'seNose', color: '#FFB36B' },
    '嘴巴': { actor: 'seMouth', color: '#FF8080' },
    '小手': { actor: 'seHand', color: '#FFD84D' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉（圖的上緣、寬度撐滿），所以放窄長、臉在最上面的
    seJie: {
      look: { src: 'jie-look.png' },                 // 身體朝左、轉頭往右看、手往右指
      hot: { src: 'jie-hot.png', k: 1.16 },          // 滿頭大汗搧風，頭上五顆小光球
      wait: { src: 'jie-wait.png' },                 // 朝右比「等一下」
      tiptoe: { src: 'jie-tiptoe.png' },             // 踮腳、手攏耳朵、往右伸
      shrug: { src: 'jie-shrug.png' },               // 兩手一攤
      armpit: { src: 'duo-armpit.png' },             // 舉手臂，鼻子在腋下聞（連鼻子）
      touch: { src: 'jie-touch.png' },               // 朝右用指尖碰
      cheer: { src: 'jie-cheer.png', k: 1.05 },      // 跳起來舉雙手「耶！」
      sit: { src: 'jie-sit-cone.png', k: 0.78 },     // 坐著拿草莓冰淇淋
      lick: { src: 'jie-lick.png', k: 0.78 },        // 坐著舔手指
      home: { src: 'duo-home.png', k: 1.37 }         // 傍晚牽著媽媽（媽媽在右）
    },
    seMom: {
      parasol: { src: 'mom-parasol.png', k: 1.19 }
    },
    seEyes: {
      giggle: { src: 'eyes-giggle.png' },            // 摀嘴偷笑
      point: { src: 'eyes-point.png' }               // 往右飛、往右指（說話的閃光線）
    },
    seEars: {
      listen: { src: 'ears-listen.png' },
      droop: { src: 'ears-droop.png' }
    },
    seNose: {
      dreamy: { src: 'nose-dreamy.png' },
      sniff: { src: 'nose-sniff.png' }
    },
    seMouth: {
      bounce: { src: 'mouth-bounce.png' },
      wide: { src: 'mouth-wide.png' },
      yum: { src: 'mouth-yum.png' }
    },
    seHand: {
      glow: { src: 'hand-glow.png' },
      sticky: { src: 'hand-sticky.png' }
    },
    seFriends: {
      clap: { src: 'friends-clap.png' },             // 眼睛、耳朵、鼻子、小手（沒有嘴巴）
      wave: { src: 'friends-wave.png' }              // 五個排一排：眼睛、耳朵、鼻子、小手、嘴巴（很扁：寬是高的 4.4 倍）
    },
    seGirl: {
      walk: { src: 'girl-icecream.png' }
    },
    seBalloon: {
      still: { src: 'prop-balloon.png' }             // 兩顆紅氣球＋兩隻黃蝴蝶
    },
    seNotes: {
      still: { src: 'prop-notes.png' }
    },
    seScent: {
      still: { src: 'prop-scent.png' }               // 粉紅香味線＋小草莓
    }
  },
  taps: {
    seJie: ['hop', 'hearts'],
    seMom: ['nod', 'hearts'],
    seEyes: ['hop', 'sparkle'],
    seEars: ['wiggle', 'notes'],
    seNose: ['wiggle', 'sparkle'],
    seMouth: ['hop', 'hearts'],
    seHand: ['wiggle', 'sparkle'],
    seFriends: ['hop', 'sparkle'],
    seGirl: ['hop', 'hearts'],
    seBalloon: ['wiggle', 'sparkle'],
    seNotes: ['wiggle', 'notes'],
    seScent: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 夏天中午的公園：小傑熱得吐舌頭搧風（頭上五顆小光球），媽媽在右邊撐陽傘
      bg: 'bg-park-noon.jpg',
      actors: [
        { id: 'seJie', pose: 'hot', x: 14, y: 92, h: 40 },
        { id: 'seMom', pose: 'parasol', x: 63, y: 91, h: 52 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'seJie', x: 30, dur: 2.0 },               // 「小傑和媽媽去公園」
        { l: 0, at: 0.8, fx: 'sparkle', x: 51, y: 14 },                // 太陽
        { l: 0, at: 3.0, id: 'seJie', anim: 'wiggle' },                // 「好熱」
        { l: 0, at: 3.8, id: 'seJie', anim: 'wiggle' },                // 「好熱！」
        { l: 1, at: 0.6, id: 'seMom', anim: 'nod' },                   // 「媽媽」
        { l: 1, at: 2.0, id: 'seJie', anim: 'hop' },                   // 「冰淇淋」
        { l: 2, at: 1.4, id: 'seJie', anim: 'wiggle' },                // 「在哪裡呢？」
        { l: 3, at: 1.7, fx: 'sparkle', id: 'seJie' },                 // 「五個好朋友」頭上的小光球
        { l: 3, at: 2.4, id: 'seJie', anim: 'nod' },
        { l: 4, at: 0.8, fx: 'sparkle', id: 'seJie' }                  // 「是誰呢？」
      ]
    },
    { // 2 眼睛從小傑臉旁飛出來，看到紅氣球、黃蝴蝶，指著拿冰淇淋走過去的小妹妹
      bg: 'bg-park-noon.jpg',
      actors: [
        { id: 'seJie', pose: 'look', x: 22, y: 92, h: 40 },
        { id: 'seGirl', pose: 'walk', x: 52, y: 82, h: 30 },
        { id: 'seBalloon', pose: 'still', x: 88, y: 44, h: 34, loop: 'float' },
        { id: 'seEyes', pose: 'point', x: 30, y: 60, h: 6, loop: 'float', hidden: true }
      ],
      cues: [
        { l: 0, at: 1.5, id: 'seEyes', show: true },                   // 「眨了眨眼睛」
        { l: 0, at: 2.5, id: 'seEyes', x: 40, y: 54, h: 18, dur: 0.5 },   // 「跳出來了」
        { l: 0, at: 3.0, id: 'seEyes', anim: 'hop' },
        { l: 1, id: 'seGirl', x: 64, dur: 8 },                         // 小妹妹慢慢走過去
        { l: 1, at: 1.5, id: 'seEyes', anim: 'hop' },                  // 「我會看！」
        { l: 2, at: 1.3, fx: 'sparkle', x: 85, y: 16 },                // 「紅色的氣球」
        { l: 2, at: 2.6, fx: 'sparkle', x: 84, y: 33 },                // 「黃色的蝴蝶」
        { l: 3, id: 'seEyes', anim: 'hop' },                           // 「你看！」
        { l: 3, at: 0.7, id: 'seEyes', x: 44, y: 52, dur: 0.4 },
        { l: 3, at: 2.6, fx: 'sparkle', x: 67, y: 60 },                // 「拿著冰淇淋」
        { l: 4, id: 'seJie', anim: 'hop' },                            // 「冰淇淋車一定在附近！」
        { l: 4, at: 1.0, id: 'seJie', anim: 'wiggle' }
      ]
    },
    { // 3 嘴巴張大嘴擠到小傑面前、口水快流下來；小傑比「等一下」；眼睛在旁邊偷笑
      bg: 'bg-park-noon.jpg',
      actors: [
        { id: 'seJie', pose: 'wait', x: 26, y: 92, h: 40 },
        { id: 'seEyes', pose: 'giggle', x: 78, y: 50, h: 17, loop: 'float' },
        { id: 'seMouth', pose: 'wide', x: 68, y: 72, h: 8, loop: 'float', hidden: true }
      ],
      cues: [
        { l: 0, at: 1.8, id: 'seMouth', show: true },                  // 「張大嘴巴」
        { l: 0, at: 1.8, id: 'seMouth', x: 50, y: 74, h: 26, dur: 0.5 },
        { l: 0, at: 3.0, id: 'seMouth', anim: 'hop' },                 // 「急著大叫」
        { l: 1, id: 'seMouth', anim: 'hop' },                          // 「我是嘴巴！」
        { l: 1, at: 2.3, id: 'seMouth', x: 47, dur: 0.4 },             // 「輪到我了嗎？」
        { l: 1, at: 2.3, fx: 'spout', x: 46, y: 70 },
        { l: 1, at: 2.8, id: 'seMouth', anim: 'wiggle' },
        { l: 2, at: 0.9, id: 'seJie', anim: 'nod' },                   // 「等一下啦！」
        { l: 2, at: 1.0, id: 'seEyes', anim: 'wiggle' },
        { l: 2, at: 1.6, id: 'seMouth', x: 52, dur: 0.6 },
        { l: 2, at: 2.9, id: 'seEyes', anim: 'wiggle' }                // 「冰淇淋車」
      ]
    },
    { // 4 公園小路：耳朵動一動、仔細聽；音符從右後方大樹飄過來；小傑踮腳聽，往大樹那邊跑
      bg: 'bg-park-path.jpg',
      actors: [
        { id: 'seJie', pose: 'tiptoe', x: 26, y: 94, h: 42 },
        { id: 'seEars', pose: 'listen', x: 46, y: 66, h: 20, loop: 'float', hidden: true },
        { id: 'seNotes', pose: 'still', x: 78, y: 46, h: 28, loop: 'float', hidden: true }
      ],
      cues: [
        { l: 0, id: 'seJie', anim: 'nod' },                            // 「噓！」
        { l: 0, at: 2.3, id: 'seEars', show: true, anim: 'wiggle' },   // 「動一動」
        { l: 0, at: 2.9, id: 'seEars', anim: 'wiggle' },
        { l: 0, at: 3.3, id: 'seJie', anim: 'nod' },                   // 「仔細聽」
        { l: 1, id: 'seEars', anim: 'hop' },                           // 「我是耳朵」
        { l: 1, at: 2.4, id: 'seNotes', show: true },                  // 「叮咚，叮咚！」
        { l: 1, at: 2.5, fx: 'notes', x: 72, y: 30 },
        { l: 1, at: 3.0, fx: 'notes', x: 64, y: 36 },
        { l: 1, at: 3.0, id: 'seEars', anim: 'wiggle' },
        { l: 2, at: 1.4, id: 'seNotes', x: 72, y: 50, dur: 1.2 },      // 「從那邊傳過來！」
        { l: 2, at: 1.6, id: 'seEars', anim: 'nod' },
        { l: 3, at: 1.0, id: 'seNotes', x: 86, y: 40, dur: 1.0 },      // 「往大樹那邊跑」
        { l: 3, at: 1.1, id: 'seJie', x: 56, y: 76, h: 32, dur: 1.5 },
        { l: 3, at: 1.2, id: 'seEars', x: 68, y: 60, h: 15, dur: 1.5 }
      ]
    },
    { // 5 大樹下的樹叢前：音樂停了；小傑左看右看兩手一攤；耳朵垂下來不好意思
      bg: 'bg-bushes.jpg',
      actors: [
        { id: 'seJie', pose: 'tiptoe', x: 8, y: 94, h: 42 },
        { id: 'seEars', pose: 'listen', x: 46, y: 62, h: 18, loop: 'float' }
      ],
      cues: [
        { l: 0, id: 'seJie', x: 30, dur: 1.1 },                        // 「跑到大樹下」
        { l: 0, at: 1.3, id: 'seJie', pose: 'shrug' },
        { l: 0, at: 2.2, id: 'seEars', pose: 'droop', y: 74, h: 16, dur: 0.6 },  // 「音樂忽然停了」
        { l: 1, at: 0.2, id: 'seJie', flip: true },                    // 「左邊看」
        { l: 1, at: 1.0, id: 'seJie', anim: 'wiggle' },                // 「沒有車」
        { l: 1, at: 1.8, id: 'seJie', flip: false },                   // 「右邊看」
        { l: 1, at: 3.2, id: 'seJie', anim: 'wiggle' },                // 「也沒有車」
        { l: 2, id: 'seJie', anim: 'nod' },                            // 「到底在哪裡呀？」
        { l: 2, at: 1.5, id: 'seEars', anim: 'wiggle' }
      ]
    },
    { // 6 鼻子慢慢飄出來用力吸氣；湊到小傑腋下聞（duo-armpit），小傑舉手臂大叫「哪有！」
      bg: 'bg-bushes.jpg',
      actors: [
        { id: 'seJie', pose: 'shrug', x: 30, y: 94, h: 42 },
        { id: 'seNose', pose: 'sniff', x: 60, y: 60, h: 6, loop: 'float', hidden: true }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'seNose', show: true },                   // 「第四個好朋友」
        { l: 0, at: 0.4, id: 'seNose', x: 56, y: 64, h: 22, dur: 1.2 },
        { l: 0, at: 1.8, id: 'seNose', h: 25, dur: 0.8 },              // 「用力吸了一口氣」
        { l: 0, at: 1.8, id: 'seNose', anim: 'wiggle' },
        { l: 1, at: 0.4, id: 'seNose', h: 22, dur: 0.4 },              // 「我是鼻子」
        { l: 1, at: 3.1, id: 'seNose', anim: 'nod' },                  // 「嗯」
        { l: 1, at: 3.8, id: 'seNose', anim: 'hop' },                  // 「我聞到了！」
        { l: 2, at: 0.3, id: 'seNose', hide: true },                   // 「是小傑流汗的味道」
        { l: 2, at: 0.3, id: 'seJie', pose: 'armpit', x: 34 },
        { l: 2, at: 1.7, id: 'seJie', anim: 'wiggle' },                // 「好臭喔！」
        { l: 3, id: 'seJie', anim: 'hop' },                            // 「哪有！」
        { l: 3, at: 1.8, id: 'seJie', anim: 'nod' }                    // 「你再聞一次！」
      ]
    },
    { // 7 樹叢後面飄出粉紅色的草莓香味；鼻子閉眼陶醉飄過去；嘴巴擠過來跳上跳下
      bg: 'bg-bushes.jpg',
      actors: [
        { id: 'seJie', pose: 'look', x: 16, y: 94, h: 40 },
        { id: 'seNose', pose: 'dreamy', flip: true, x: 42, y: 58, h: 22, loop: 'float' },
        { id: 'seScent', pose: 'still', x: 66, y: 52, h: 22, loop: 'float', hidden: true },
        { id: 'seMouth', pose: 'bounce', x: 33, y: 90, h: 20, hidden: true }
      ],
      cues: [
        { l: 0, id: 'seNose', anim: 'nod' },                           // 「嗯」
        { l: 0, at: 1.6, id: 'seScent', show: true },                  // 「很甜的草莓香味！」
        { l: 0, at: 2.1, fx: 'sparkle', x: 66, y: 40 },
        { l: 0, at: 3.1, id: 'seNose', x: 50, dur: 1.5 },              // 「從樹叢後面飄出來的！」
        { l: 0, at: 3.4, fx: 'sparkle', x: 74, y: 44 },
        { l: 1, id: 'seMouth', show: true, anim: 'hop' },              // 「草莓？」
        { l: 1, at: 0.7, id: 'seMouth', anim: 'hop' },                 // 「輪到我了嗎？」
        { l: 1, at: 1.7, id: 'seMouth', anim: 'hop' },                 // 「輪到我了嗎？」
        { l: 2, at: 0.2, id: 'seNose', anim: 'nod' },                  // 「嘴巴，再等一下啦！」
        { l: 2, at: 1.2, id: 'seMouth', anim: 'wiggle' }
      ]
    },
    { // 8 小手溫柔發亮；小傑輕輕撥開樹叢最外面的葉子，用指尖碰一碰露出來的一小塊白色光滑東西；最後叫眼睛來看
      bg: 'bg-bushes-peek.jpg',
      actors: [
        { id: 'seJie', pose: 'touch', x: 27, y: 80, h: 40 },
        { id: 'seHand', pose: 'glow', x: 14, y: 56, h: 18, loop: 'float', hidden: true },
        { id: 'seEyes', pose: 'point', flip: true, x: 56, y: 42, h: 15, loop: 'float', hidden: true }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'seHand', show: true },                   // 「第五個好朋友」
        { l: 0, at: 1.0, id: 'seHand', anim: 'hop' },
        { l: 0, at: 2.2, id: 'seJie', x: 32, y: 79, dur: 1.0 },        // 「小心地撥開樹叢的葉子」
        { l: 0, at: 3.0, fx: 'sparkle', x: 42, y: 51 },
        { l: 1, id: 'seHand', anim: 'wiggle' },                        // 「我是小手」
        { l: 1, at: 2.2, fx: 'sparkle', x: 42, y: 51 },                // 「這裡有個東西」
        { l: 1, at: 3.6, id: 'seJie', anim: 'wiggle' },                // 「好涼」
        { l: 1, at: 4.4, fx: 'sparkle', x: 42, y: 51 },                // 「好滑」
        { l: 2, at: 0.2, id: 'seHand', anim: 'nod' },                  // 「眼睛」
        { l: 2, at: 0.8, id: 'seEyes', show: true, anim: 'hop' }       // 「妳快來看！」
      ]
    },
    { // 9 樹叢撥開，粉紅色冰淇淋車在樹蔭下乘涼、叔叔揮手；小傑「耶！」；媽媽撐陽傘從左邊走來買冰淇淋
      bg: 'bg-truck.jpg',
      actors: [
        { id: 'seJie', pose: 'cheer', x: 30, y: 95, h: 40 },
        { id: 'seEyes', pose: 'point', x: 38, y: 42, h: 16, loop: 'float' },
        { id: 'seMom', pose: 'parasol', flip: true, x: -14, y: 97, h: 52 }
      ],
      cues: [
        { l: 0, id: 'seEyes', anim: 'hop' },                           // 「找到了！」
        { l: 0, at: 1.2, fx: 'sparkle', x: 66, y: 50 },                // 「冰淇淋車」
        { l: 0, at: 2.2, fx: 'sparkle', x: 46, y: 46 },                // 「躲在樹叢後面」
        { l: 0, at: 3.4, id: 'seEyes', anim: 'nod' },                  // 「在乘涼呢！」
        { l: 1, id: 'seJie', anim: 'hop' },                            // 「耶！」
        { l: 1, at: 0.4, fx: 'hearts', id: 'seJie' },                  // 「謝謝你們！」
        { l: 1, at: 0.9, id: 'seJie', anim: 'hop' },
        { l: 2, id: 'seMom', x: 9, dur: 1.4 },                         // 「媽媽買了」
        { l: 2, at: 1.3, fx: 'sparkle', x: 64, y: 26 },                // 「草莓冰淇淋」
        { l: 2, at: 1.8, id: 'seMom', anim: 'nod' },
        { l: 2, at: 2.4, id: 'seJie', anim: 'hop' }                    // 「給小傑」
      ]
    },
    { // 10 冰淇淋車旁的長椅：小傑坐著拿草莓冰淇淋；嘴巴終於吃到、一臉幸福；另外四個好朋友在旁邊拍手
      bg: 'bg-bench-truck.jpg',
      actors: [
        { id: 'seJie', pose: 'sit', x: 42, y: 77, h: 54 },
        { id: 'seMouth', pose: 'yum', x: 62, y: 50, h: 22, loop: 'float' },
        { id: 'seFriends', pose: 'clap', x: 17, y: 54, h: 28, loop: 'float' }
      ],
      cues: [
        { l: 0, id: 'seMouth', anim: 'hop' },                          // 「終於輪到我了！」
        { l: 0, at: 0.9, id: 'seMouth', anim: 'wiggle' },
        { l: 1, at: 1.0, id: 'seJie', anim: 'nod' },                   // 「我會嚐」
        { l: 1, at: 1.7, id: 'seMouth', anim: 'wiggle' },              // 「好冰」
        { l: 1, at: 2.9, fx: 'hearts', id: 'seMouth' },                // 「好甜」
        { l: 1, at: 3.7, id: 'seMouth', anim: 'hop' },                 // 「草莓的味道！」
        { l: 2, at: 0.2, id: 'seFriends', anim: 'hop' },               // 「大家都笑了」
        { l: 2, at: 0.4, id: 'seJie', anim: 'hop' },
        { l: 2, at: 0.6, id: 'seMouth', anim: 'hop' },
        { l: 2, at: 0.6, fx: 'hearts', x: 40, y: 40 }
      ]
    },
    { // 11 冰淇淋融化滴下來；小手黏答答地舉起來；小傑哈哈笑、舔手指
      bg: 'bg-bench-truck.jpg',
      actors: [
        { id: 'seJie', pose: 'sit', x: 42, y: 77, h: 54 },
        { id: 'seHand', pose: 'sticky', x: 62, y: 50, h: 22, loop: 'float', hidden: true }
      ],
      cues: [
        { l: 0, id: 'seJie', anim: 'wiggle' },                         // 「哎呀」
        { l: 0, at: 1.1, fx: 'sparkle', x: 60, y: 12 },                // 「融化了」太陽照進來
        { l: 0, at: 2.2, fx: 'spout', x: 47, y: 51 },                  // 「滴了下來」
        { l: 1, id: 'seHand', show: true, anim: 'hop' },               // 「好黏」
        { l: 1, at: 0.6, id: 'seHand', anim: 'wiggle' },               // 「好黏！」
        { l: 1, at: 2.1, id: 'seHand', anim: 'hop' },                  // 「舔一舔！」
        { l: 2, at: 0.1, id: 'seJie', pose: 'lick' },                  // 「好，我來舔！」
        { l: 2, at: 0.3, id: 'seJie', anim: 'nod' },
        { l: 2, at: 1.0, fx: 'hearts', id: 'seJie' }
      ]
    },
    { // 12 傍晚的公園：小傑牽著媽媽回家、一手比五；五個好朋友在天上排一排揮手，一個一個亮
      bg: 'bg-park-dusk.jpg',
      actors: [
        { id: 'seJie', pose: 'home', x: 26, y: 94, h: 40 },
        { id: 'seFriends', pose: 'wave', x: 64, y: 25, h: 12, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.0, fx: 'sparkle', x: 49.5, y: 19 },              // 「眼睛看」
        { l: 0, at: 1.0, fx: 'sparkle', x: 57, y: 19 },                // 「耳朵聽」
        { l: 0, at: 1.9, fx: 'sparkle', x: 64, y: 19 },                // 「鼻子聞」
        { l: 0, at: 2.9, fx: 'sparkle', x: 71, y: 19 },                // 「小手摸」
        { l: 0, at: 3.8, fx: 'sparkle', x: 78, y: 19 },                // 「嘴巴嚐」
        { l: 1, at: 1.4, id: 'seJie', anim: 'hop' },                   // 「最厲害了！」
        { l: 1, at: 1.5, id: 'seFriends', anim: 'hop' },
        { l: 1, at: 1.7, fx: 'hearts', id: 'seFriends' },
        { l: 2, id: 'seJie', x: 36, dur: 2.6 },                        // 牽著媽媽慢慢走
        { l: 2, at: 1.8, fx: 'sparkle', x: 64, y: 19 },                // 「今天發現了什麼呢？」
        { l: 2, at: 2.0, id: 'seFriends', anim: 'wiggle' }
      ]
    }
  ]
});
