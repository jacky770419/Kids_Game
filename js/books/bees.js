/* 小蜜蜂的一天：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 bees-script.js。
   角色：小蜜蜂（beBee，頭頂粉紅蝴蝶結）、蜂后媽媽（beQueen）、蘋果花（beBlossom）、熊蜂姊姊（beBumble）；
   蜜蜂姊姊們不說話：三隻一組的 beSis（watch 朝右／laugh 正面）、第 9 頁右邊翻面的另一組 beSis2、第 10 頁五隻排一列飛的 beSisFly；
   搖擺舞路線圖 bePath 是道具（不說話、不呼吸）。
   queen-pat 那張連小蜜蜂一起畫（左蜂后、右下小蜜蜂），所以第 10 頁最後一句換成 pat 時 beBee 要消失。
   字幕圓框用第一個姿勢的臉：小蜜蜂 excited、熊蜂 invite、蜂后 talk、蘋果花 wave。
   方向：小蜜蜂 excited／giggle／point／pollen／splashed／decline 往右，nod、lost（頭往左轉）往左，sip 舌頭往左下，
   waggle 頭朝上；熊蜂 boast 往右飛，invite／rub／dizzy／fall 往左，wiggle 屁股對鏡頭、回頭往右，cheer／shake 正面；
   蜂后 lay 身體朝左、臉往右看，talk 往右上指；蘋果花 wave 葉子往右揮；sisters-watch 往右，sisters-fly 往右上飛。
   背景：bg-hollow 地板 y 62 以下，右邊洞口 x 70–100、y 5–65（太陽 x 90、y 12），左邊蜂巢上有三隻小小的姊姊（背景畫的，x 15–33、y 50–62）；
   bg-brood 蜂巢牆 y 73 以上，蛋在 x 33／44／54／63、y 40–56，地板 y 75 以下；
   bg-orchard 右邊低樹枝從 x 33 伸到右邊（上緣約 y 47），樹枝尖端一團大花 x 33–58、y 25–58，草地 y 72 以下；
   bg-blossom 樹枝從左下橫到右邊（上緣約 y 74），中間 x 30–70、y 15–72 留空；
   bg-two-trees 左樹枝尖端 x 45、y 42，右樹枝尖端大花 x 54–68、y 33–50（花心 x 61、y 42），右樹另有花在 x 84、y 38；
   bg-rain-two 左格 x 0–48（大葉子 x 5–38、y 40–62，閃電 x 43、y 16），右格 x 51–100；
   bg-after-rain／bg-rainbow 左邊大葉子 x 8–25、y 22–55，右邊粗樹枝 y 30–38（上緣 x 75–90 約 y 32），太陽 x 68、y 8；
   bg-comb-wall 中間 x 33–67 空格子，地板 y 76 以下。 */
StoryData.addBook('bees', {
  color: '#FFC94D',
  cover: { bg: 'bg-hollow.jpg', actor: 'beBee', pose: 'excited' },
  voices: {
    '小蜜蜂': { actor: 'beBee', color: '#FFD45C' },
    '蜂后媽媽': { actor: 'beQueen', color: '#F5B07A' },
    '花朵': { actor: 'beBlossom', color: '#FFA9CB' },
    '熊蜂': { actor: 'beBumble', color: '#B9A6F2' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    beBee: {
      excited: { src: 'bee-fly-excited.png' },     // 飛著、兩手舉高，往右
      nod: { src: 'bee-nod.png' },                 // 站著往左揮手
      giggle: { src: 'bee-giggle.png' },           // 飛著遮嘴偷笑，往右
      sip: { src: 'bee-sip.png' },                 // 停著，吸管舌頭往左下（舌尖在圖的左下角）
      pollen: { src: 'bee-pollen.png' },           // 沾滿花粉往右飛，連下面飄的花粉點
      wet: { src: 'bee-wet.png' },                 // 縮成一團坐著
      lost: { src: 'bee-lost.png' },               // 站著，頭往左轉、含淚
      splashed: { src: 'bee-splashed.png' },       // 水珠從右邊噴到臉上
      decline: { src: 'bee-decline.png' },         // 往右，擺手說不
      point: { src: 'bee-point.png' },             // 往右上指太陽
      waggle: { src: 'bee-waggle.png' }            // 搖擺舞：頭朝上往上爬
    },
    beQueen: {
      talk: { src: 'queen-talk.png' },             // 往右上指
      lay: { src: 'queen-lay.png' },               // 身體朝左、回頭往右看（很寬）
      pat: { src: 'queen-pat.png' }                // 連右下的小蜜蜂一起畫
    },
    beBlossom: {
      wave: { src: 'blossom-wave.png' },           // 葉子往右揮
      laugh: { src: 'blossom-laugh.png' }
    },
    beBumble: {
      invite: { src: 'bumble-invite.png' },        // 往左張開雙手
      boast: { src: 'bumble-boast.png' },          // 往右衝（很寬）
      dizzy: { src: 'bumble-dizzy.png' },          // 跌坐、冒星星
      rub: { src: 'bumble-rub.png' },              // 往左飛、揉頭
      shake: { src: 'bumble-shake.png' },          // 甩水，連一圈水珠
      cheer: { src: 'bumble-cheer.png' },          // 兩手舉高揮
      wiggle: { src: 'bumble-wiggle.png' },        // 屁股對鏡頭扭、回頭往右
      fall: { src: 'bumble-fall.png' }             // 一屁股坐地、仰頭大笑
    },
    beSis: {
      watch: { src: 'sisters-watch.png' },         // 三隻站著往右看
      laugh: { src: 'sisters-laugh.png' }          // 三隻停著笑成一團
    },
    beSis2: { watch: { src: 'sisters-watch.png' } },
    beSisFly: { fly: { src: 'sisters-fly.png' } }, // 五隻從左下往右上排一列
    bePath: { path: { src: 'dance-path.png' } }    // 8 字形虛線路線（中間直線、左右兩個半圓）
  },
  taps: {
    beBee: ['hop', 'hearts'],
    beQueen: ['nod', 'hearts'],
    beBlossom: ['wiggle', 'hearts'],
    beBumble: ['wiggle', 'sparkle'],
    beSis: ['hop', 'sparkle'],
    beSis2: ['hop', 'sparkle'],
    beSisFly: ['hop', 'sparkle'],
    bePath: ['still', 'none']                      // 路線圖不動
  },
  pages: [
    { // 1 樹洞蜂巢，早上：小蜜蜂在洞口前興奮地拍翅膀，往洞口飛
      bg: 'bg-hollow.jpg',
      actors: [
        { id: 'beBee', pose: 'excited', x: 54, y: 84, h: 36, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 1.0, fx: 'sparkle', x: 18, y: 30 },                // 「蜂巢裡」
        { l: 0, at: 2.4, fx: 'sparkle', x: 24, y: 50 },                // 「好多工蜂」
        { l: 0, at: 3.8, id: 'beBee', anim: 'nod' },                   // 「都是女生」
        { l: 1, id: 'beBee', anim: 'hop' },                            // 「今天」
        { l: 1, at: 1.6, id: 'beBee', anim: 'hop' },                   // 「第一次出門」
        { l: 1, at: 2.2, fx: 'sparkle', id: 'beBee' },                 // 「採花蜜」
        { l: 2, id: 'beBee', anim: 'wiggle' },                         // 「嗡，嗡，嗡」
        { l: 2, at: 0.6, id: 'beBee', anim: 'wiggle' },
        { l: 2, at: 1.2, id: 'beBee', x: 72, y: 70, h: 30, dur: 1.4 }, // 「飛呀飛」往洞口
        { l: 2, at: 2.6, id: 'beBee', anim: 'hop' },                   // 「找花蜜！」
        { l: 2, at: 2.7, fx: 'sparkle', x: 88, y: 40 }
      ]
    },
    { // 2 蜂巢最裡面：蜂后媽媽（左）把蛋放進小房間，回頭叮嚀；小蜜蜂（右）點頭揮手，飛出去
      bg: 'bg-brood.jpg',
      actors: [
        { id: 'beQueen', pose: 'lay', x: 29, y: 93, h: 38 },
        { id: 'beBee', pose: 'excited', flip: true, x: 77, y: 80, h: 30, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 1.4, id: 'beQueen', anim: 'hop' },                 // 「住著蜂后媽媽」
        { l: 0, at: 1.5, fx: 'sparkle', x: 22, y: 50 },
        { l: 1, at: 1.0, id: 'beQueen', anim: 'wiggle' },              // 「下蛋」
        { l: 1, at: 1.3, fx: 'sparkle', x: 44, y: 55 },
        { l: 1, at: 2.3, fx: 'sparkle', x: 54, y: 47 },                // 「一千多顆」
        { l: 1, at: 2.8, fx: 'sparkle', x: 63, y: 40 },
        { l: 1, at: 3.3, fx: 'sparkle', x: 44, y: 39 },
        { l: 2, id: 'beQueen', pose: 'talk', h: 50, y: 92 },           // 「孩子」
        { l: 2, at: 0.3, id: 'beQueen', anim: 'nod' },
        { l: 2, at: 1.9, id: 'beQueen', anim: 'nod' },                 // 「就抬頭找太陽」
        { l: 2, at: 2.2, fx: 'sparkle', x: 46, y: 16 },
        { l: 3, id: 'beBee', pose: 'nod', flip: false, loop: 'none', y: 92, h: 38, dur: 0.3 },  // 「知道了！」
        { l: 3, at: 0.3, id: 'beBee', anim: 'nod' },
        { l: 3, at: 1.0, id: 'beQueen', anim: 'nod' },                 // 「媽媽」
        { l: 3, at: 1.5, id: 'beBee', pose: 'excited', loop: 'float', y: 80, h: 30, dur: 0.3 },  // 「我出門囉！」
        { l: 3, at: 1.8, id: 'beBee', x: 112, y: 46, dur: 1.0 }
      ]
    },
    { // 3 果園：小蜜蜂飛進來；熊蜂從左邊衝過去，咚！撞上樹枝尖端的大花，跌坐在樹枝上；小蜜蜂遮嘴偷笑
      bg: 'bg-orchard.jpg',
      actors: [
        { id: 'beBee', pose: 'excited', x: -12, y: 58, h: 28, loop: 'float' },
        { id: 'beBumble', pose: 'boast', x: -20, y: 34, h: 24 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'beBee', x: 20, y: 66, dur: 1.6 },        // 「小蜜蜂飛到果園」
        { l: 0, at: 2.3, id: 'beBumble', x: 20, y: 32, dur: 1.0 },     // 「遇到一隻又圓又胖的熊蜂」
        { l: 0, at: 2.4, id: 'beBee', anim: 'hop' },
        { l: 1, id: 'beBumble', anim: 'wiggle' },                      // 「讓開，讓開！」
        { l: 1, at: 0.3, id: 'beBumble', x: 33, y: 36, dur: 2.2 },     // 「飛最快的就是我！」
        { l: 1, at: 1.6, fx: 'puff', x: 14, y: 26 },
        { l: 2, id: 'beBumble', x: 40, y: 44, dur: 0.25 },             // 「咚！」
        { l: 2, at: 0.25, fx: 'sparkle', x: 44, y: 38 },
        { l: 2, at: 0.3, id: 'beBumble', anim: 'spin' },               // 「撞到一朵花」
        { l: 2, at: 1.5, id: 'beBumble', pose: 'dizzy', x: 66, y: 51, h: 30, dur: 0.5 },  // 「跌坐在樹枝上」
        { l: 2, at: 2.1, id: 'beBee', pose: 'giggle', anim: 'wiggle' },
        { l: 3, id: 'beBumble', anim: 'wiggle' },                      // 「哎喲！」
        { l: 3, at: 0.2, fx: 'sparkle', id: 'beBumble' },
        { l: 3, at: 1.1, id: 'beBee', anim: 'wiggle' },                // 「這朵花怎麼不讓路？」
        { l: 3, at: 1.7, id: 'beBumble', anim: 'nod' }
      ]
    },
    { // 4 樹枝特寫：有臉的蘋果花咯咯笑，熊蜂揉著頭往左上飛走；花請小蜜蜂喝花蜜，小蜜蜂停在右邊花瓣上伸舌頭喝
      bg: 'bg-blossom.jpg',
      actors: [
        { id: 'beBlossom', pose: 'laugh', x: 48, y: 80, h: 52 },
        { id: 'beBumble', pose: 'rub', x: 24, y: 46, h: 30 },
        { id: 'beBee', pose: 'excited', flip: true, x: 112, y: 44, h: 26, loop: 'float' }
      ],
      cues: [
        { l: 0, id: 'beBlossom', anim: 'wiggle' },                     // 「那朵蘋果花笑了」
        { l: 0, at: 0.8, id: 'beBlossom', anim: 'wiggle' },
        { l: 1, id: 'beBumble', anim: 'nod' },                         // 「熊蜂」
        { l: 1, at: 1.4, id: 'beBlossom', anim: 'wiggle' },            // 「妳撞到我了」
        { l: 1, at: 1.8, id: 'beBumble', x: -20, y: 22, dur: 1.6 },    // 熊蜂揉著頭飛走
        { l: 1, at: 2.6, id: 'beBlossom', anim: 'wiggle' },            // 「好癢喔！」
        { l: 1, at: 2.7, fx: 'hearts', x: 48, y: 36 },
        { l: 2, id: 'beBlossom', pose: 'wave', anim: 'nod' },          // 「小蜜蜂，請來喝我的花蜜吧！」
        { l: 2, at: 0.4, id: 'beBee', x: 80, y: 48, dur: 1.2 },
        // 前後照 y 排，花的腳在樹枝上（y 80）比小蜜蜂低，所以小蜜蜂一定在花後面：停在右邊花瓣外緣，頭露出來、舌頭伸進花裡
        { l: 3, id: 'beBee', pose: 'sip', flip: false, loop: 'none', x: 69, y: 60, h: 28, dur: 0.5 },  // 「好甜喔！」
        { l: 3, id: 'beBlossom', pose: 'laugh' },
        { l: 3, at: 0.6, fx: 'hearts', id: 'beBee' },
        { l: 3, at: 1.6, id: 'beBee', anim: 'nod' },                   // 「帶回家」
        { l: 3, at: 3.0, fx: 'sparkle', x: 62, y: 28 }                 // 「變成蜂蜜！」
      ]
    },
    { // 5 兩棵蘋果樹：小蜜蜂身上沾滿花粉；左樹枝尖端的蘋果花揮著葉子拜託她，把花粉送到右邊那棵樹的花
      bg: 'bg-two-trees.jpg',
      actors: [
        { id: 'beBlossom', pose: 'wave', x: 40, y: 54, h: 26 },
        { id: 'beBee', pose: 'pollen', x: 51, y: 35, h: 24, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'beBee', anim: 'wiggle' },                // 「小蜜蜂的身上」
        { l: 0, at: 1.8, fx: 'sparkle', id: 'beBee' },                 // 「黃色的花粉」
        { l: 1, id: 'beBlossom', anim: 'nod' },                        // 「請妳把花粉」
        { l: 1, at: 1.8, id: 'beBlossom', anim: 'wiggle' },            // 「送給別棵樹上的花朋友」
        { l: 1, at: 2.2, fx: 'sparkle', x: 61, y: 40 },
        { l: 2, at: 0.3, id: 'beBlossom', anim: 'nod' },               // 「有了花粉」
        { l: 2, at: 1.8, id: 'beBlossom', anim: 'hop' },               // 「變成蘋果喔！」
        { l: 2, at: 2.0, fx: 'hearts', id: 'beBlossom' },
        { l: 3, at: 0.2, id: 'beBee', x: 63, y: 40, dur: 1.0 },        // 「一朵接一朵」
        { l: 3, at: 1.2, fx: 'sparkle', x: 61, y: 43 },
        { l: 3, at: 1.4, id: 'beBee', x: 82, y: 36, dur: 0.8 },        // 「送花粉」
        { l: 3, at: 2.2, fx: 'sparkle', x: 84, y: 39 }
      ]
    },
    { // 6 兩格：左格下大雨，小蜜蜂縮在大葉子下；右格雨停了，樹都一樣，小蜜蜂東張西望快哭了
      bg: 'bg-rain-two.jpg',
      actors: [
        { id: 'beBee', pose: 'wet', x: 21, y: 89, h: 28 }
      ],
      cues: [
        { l: 0, at: 0.1, fx: 'sparkle', x: 43, y: 15 },                // 「轟隆！」
        { l: 0, at: 0.2, id: 'beBee', anim: 'wiggle' },
        { l: 0, at: 1.2, fx: 'spout', x: 32, y: 60 },                  // 「下大雨了」
        { l: 0, at: 2.6, fx: 'spout', x: 12, y: 56 },                  // 「躲到葉子下面」
        { l: 1, at: 0.3, id: 'beBee', anim: 'wiggle' },                // 「我的翅膀濕了」
        { l: 1, at: 0.8, fx: 'spout', id: 'beBee' },
        { l: 1, at: 1.9, id: 'beBee', anim: 'wiggle' },                // 「飛不動了！」
        { l: 1, at: 2.2, fx: 'spout', x: 36, y: 62 },
        { l: 2, at: 0.6, id: 'beBee', hide: true },                    // 「雨停了」換到右格
        { l: 2, at: 1.0, id: 'beBee', pose: 'lost', x: 75, y: 89, h: 32, dur: 0.05 },
        { l: 2, at: 1.2, id: 'beBee', show: true, anim: 'hop' },
        { l: 3, id: 'beBee', anim: 'wiggle' },                         // 「我的家在哪裡？」
        { l: 3, at: 0.9, id: 'beBee', flip: true },                    // 東張西望
        { l: 3, at: 1.7, id: 'beBee', flip: false },                   // 「我迷路了！」
        { l: 3, at: 2.2, id: 'beBee', anim: 'wiggle' }
      ]
    },
    { // 7 雨後的果園：熊蜂從右邊葉子下爬出來抖一抖，水珠噴了小蜜蜂一臉；熊蜂張開手邀請，小蜜蜂退一步搖搖頭
      bg: 'bg-after-rain.jpg',
      actors: [
        { id: 'beBee', pose: 'lost', flip: true, x: 30, y: 90, h: 32 },
        { id: 'beBumble', pose: 'shake', x: 72, y: 64, h: 22, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'beBumble', show: true },                 // 「熊蜂爬出來」
        { l: 0, at: 0.3, id: 'beBumble', x: 66, y: 91, h: 40, dur: 0.9 },
        { l: 0, at: 1.3, id: 'beBumble', anim: 'wiggle' },             // 「抖一抖」
        { l: 0, at: 1.4, fx: 'spout', x: 60, y: 66 },
        { l: 0, at: 1.9, id: 'beBee', pose: 'splashed', flip: false, x: 28, anim: 'wiggle', dur: 0.3 },  // 「水珠噴了小蜜蜂一臉」
        { l: 0, at: 2.0, fx: 'spout', x: 38, y: 64 },
        { l: 1, id: 'beBumble', pose: 'invite', anim: 'nod' },         // 「哎呀，對不起！」
        { l: 1, at: 0.8, id: 'beBee', pose: 'lost', flip: true },
        { l: 1, at: 1.4, id: 'beBumble', anim: 'hop' },                // 「別哭，來我家住吧！」
        { l: 2, id: 'beBee', pose: 'decline', flip: false, x: 24, dur: 0.6, anim: 'nod' },  // 「謝謝妳」退後一步
        { l: 2, at: 2.4, id: 'beBee', anim: 'wiggle' },                // 「不可以」搖頭
        { l: 2, at: 3.6, id: 'beBumble', anim: 'nod' }
      ]
    },
    { // 8 雲散了，右上出太陽、天邊彩虹：小蜜蜂往右上指太陽；熊蜂站在右邊樹枝上揮手加油，揮太用力撞上樹枝
      bg: 'bg-rainbow.jpg',
      actors: [
        { id: 'beBee', pose: 'lost', flip: true, x: 36, y: 86, h: 32 },
        { id: 'beBumble', pose: 'cheer', x: 84, y: 33, h: 26 }
      ],
      cues: [
        { l: 0, id: 'beBee', pose: 'point', flip: false, loop: 'float', y: 74, h: 34, dur: 0.3, anim: 'hop' },  // 「對了！」
        { l: 0, at: 2.3, fx: 'sparkle', x: 68, y: 10 },                // 「抬頭找太陽！」
        { l: 1, at: 0.3, fx: 'sparkle', x: 68, y: 10 },                // 「太陽出來了」
        { l: 1, at: 1.9, id: 'beBee', anim: 'nod' },                   // 「找到回家的方向」
        { l: 1, at: 2.6, fx: 'sparkle', id: 'beBee' },
        { l: 2, id: 'beBumble', anim: 'wiggle' },                      // 「小蜜蜂，加油！」
        { l: 2, at: 0.7, id: 'beBumble', anim: 'wiggle' },
        { l: 3, id: 'beBumble', anim: 'wiggle' },                      // 「她揮太用力」
        { l: 3, at: 0.6, id: 'beBumble', anim: 'wiggle' },
        { l: 3, at: 1.3, id: 'beBumble', pose: 'dizzy', anim: 'hop' }, // 「咚！」
        { l: 3, at: 1.4, fx: 'sparkle', x: 78, y: 18 },
        { l: 3, at: 2.2, id: 'beBee', pose: 'giggle', anim: 'wiggle' } // 「又撞上樹枝」
      ]
    },
    { // 9 蜂巢牆：小蜜蜂飛回家，姊姊們從兩邊圍過來；她在牆上跳搖擺舞，沿直線扭著往上走，再左右輪流繞回起點
      bg: 'bg-comb-wall.jpg',
      actors: [
        { id: 'bePath', pose: 'path', x: 50, y: 79, h: 50, loop: 'still', hidden: true },
        { id: 'beSis', pose: 'watch', x: -18, y: 93, h: 36 },
        { id: 'beSis2', pose: 'watch', flip: true, x: 118, y: 93, h: 36 },
        { id: 'beBee', pose: 'excited', flip: true, x: 112, y: 44, h: 30, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'beBee', x: 50, y: 70, dur: 1.4 },        // 「小蜜蜂飛回家」
        { l: 0, at: 1.6, id: 'beBee', flip: false },
        { l: 0, at: 1.6, id: 'beSis', x: 17, dur: 1.0 },               // 「姊姊們都圍過來」
        { l: 0, at: 1.7, id: 'beSis2', x: 83, dur: 1.0 },
        { l: 1, id: 'beBee', anim: 'hop' },                            // 「我找到好多蘋果花！」
        { l: 1, at: 1.0, fx: 'sparkle', id: 'beBee' },
        { l: 1, at: 2.0, id: 'beBee', anim: 'hop' },                   // 「我跳給妳們看！」
        { l: 2, id: 'bePath', show: true },                            // 「她扭一扭屁股往前走」
        { l: 2, id: 'beBee', pose: 'waggle', loop: 'none', x: 50, y: 78, h: 28, dur: 0.3 },
        { l: 2, at: 0.4, id: 'beBee', y: 50, dur: 1.5 },
        { l: 2, at: 2.0, id: 'beBee', x: 34, y: 64, dur: 0.8 },        // 「再繞一圈回來」
        { l: 2, at: 2.8, id: 'beBee', x: 50, y: 78, dur: 0.8 },
        { l: 3, at: 0.1, id: 'beBee', y: 50, dur: 1.3 },               // 「這是搖擺舞」
        { l: 3, at: 0.6, id: 'beSis', anim: 'hop' },
        { l: 3, at: 0.8, id: 'beSis2', anim: 'hop' },
        { l: 3, at: 1.5, id: 'beBee', x: 66, y: 64, dur: 0.8 },        // 「告訴姊姊們」
        { l: 3, at: 2.3, id: 'beBee', x: 50, y: 78, dur: 0.8 },        // 「花在哪裡」
        { l: 3, at: 2.6, fx: 'sparkle', x: 50, y: 30 }
      ]
    },
    { // 10 洞口：小蜜蜂扭著往上比給姊姊們看；姊姊們排一列往太陽和果園飛出去；蜂后媽媽探出頭摸摸小蜜蜂的頭
      bg: 'bg-hollow.jpg',
      actors: [
        { id: 'beQueen', pose: 'pat', x: 36, y: 92, h: 44, hidden: true },
        { id: 'beBee', pose: 'waggle', x: 45, y: 90, h: 30 },
        { id: 'beSis', pose: 'watch', flip: true, x: 76, y: 93, h: 30 },
        { id: 'beSisFly', pose: 'fly', x: 72, y: 92, h: 36, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'beBee', anim: 'wiggle' },                // 「我往上扭」
        { l: 0, at: 0.9, id: 'beBee', anim: 'wiggle' },
        { l: 0, at: 2.0, fx: 'sparkle', x: 90, y: 13 },                // 「往太陽那邊飛！」
        { l: 1, id: 'beBee', anim: 'wiggle' },                         // 「扭越久」
        { l: 1, at: 0.7, id: 'beBee', anim: 'wiggle' },
        { l: 1, at: 1.6, fx: 'sparkle', x: 84, y: 42 },                // 「花就越遠喔！」
        { l: 2, at: 0.2, id: 'beSis', anim: 'nod' },                   // 「姊姊們看懂了」
        { l: 2, at: 1.4, id: 'beSis', hide: true },                    // 「嗡的一聲」
        { l: 2, at: 1.4, id: 'beSisFly', show: true },
        { l: 2, at: 1.6, id: 'beSisFly', x: 96, y: 60, h: 30, dur: 1.8 },  // 「一起飛出去」
        { l: 2, at: 3.3, id: 'beSisFly', hide: true },
        { l: 3, id: 'beBee', hide: true },                             // 「孩子，妳今天好勇敢！」
        { l: 3, id: 'beQueen', show: true },
        { l: 3, at: 0.6, id: 'beQueen', anim: 'nod' },
        { l: 3, at: 1.2, fx: 'hearts', x: 46, y: 60 }
      ]
    },
    { // 11 第二天的果園：熊蜂在左邊草地學搖擺舞，扭到一屁股坐在地上自己大笑；小蜜蜂和姊姊們停在右邊樹枝的花上笑成一團
      bg: 'bg-orchard.jpg',
      actors: [
        { id: 'beBumble', pose: 'invite', flip: true, x: 24, y: 93, h: 36 },
        { id: 'beBee', pose: 'excited', flip: true, x: 52, y: 47, h: 24, loop: 'float' },
        { id: 'beSis', pose: 'watch', flip: true, x: 74, y: 52, h: 26 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'beBumble', anim: 'hop' },                // 「第二天」
        { l: 0, at: 2.2, id: 'beBee', anim: 'hop' },                   // 「又遇到小蜜蜂」
        { l: 1, id: 'beBumble', anim: 'nod' },                         // 「小蜜蜂」
        { l: 1, at: 1.8, id: 'beBumble', anim: 'hop' },                // 「教我跳搖擺舞好不好？」
        { l: 2, id: 'beBumble', pose: 'wiggle', flip: false, anim: 'wiggle' },  // 「熊蜂扭呀扭」
        { l: 2, at: 0.7, id: 'beBumble', anim: 'wiggle' },
        { l: 2, at: 1.6, id: 'beBumble', pose: 'fall', y: 94, h: 32, dur: 0.2, anim: 'hop' },  // 「咚！」
        { l: 2, at: 1.7, fx: 'sparkle', x: 24, y: 88 },
        { l: 2, at: 2.0, id: 'beBee', pose: 'giggle', loop: 'none', anim: 'wiggle' },  // 「一屁股坐在地上」
        { l: 2, at: 2.1, id: 'beSis', pose: 'laugh', flip: false, anim: 'wiggle' },
        { l: 3, id: 'beBee', pose: 'excited', loop: 'float', anim: 'hop' },  // 「嗡，嗡，嗡」
        { l: 3, at: 0.2, id: 'beBumble', anim: 'wiggle' },
        { l: 3, at: 1.4, id: 'beBee', x: 42, y: 40, dur: 1.2 },        // 「我們一起飛呀飛」
        { l: 3, at: 2.2, id: 'beSis', anim: 'hop' },
        { l: 3, at: 3.0, fx: 'hearts', id: 'beBee' }                   // 「找花蜜！」
      ]
    }
  ]
});
