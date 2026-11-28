/* 糖果屋：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 hansel-gretel-script.js。
   兩兄妹畫在一起的圖（siblings-*、monster-costume）哥哥、妹妹各登記一份同一張圖：那一頁誰說話就用誰的，
   兩個人都說話的頁（5、12、14、16）兩份疊在同一個位置，輪到另一個人說時「先顯示底下那份、0.35 秒後再藏上面那份」，
   畫面看起來不會閃，說話的那個人才會跟著晃。上面那份＝actors 裡排後面的。
   合在一起的圖：parents-call 算爸爸的姿勢、family-hug 算媽媽的姿勢、sister-bird（妹妹手指上停著小鳥）算小鳥的姿勢。
   方向：哥哥 crumbs 往右走（麵包屑撒在左後方）、choco 往右上伸手、look 往右上看、stir 勺子往左下（眼睛往右瞄）；
   妹妹 ask 往左拉、curious 往右走、pick 往右摘、point 往右上指；媽媽 remind／pat 往右；爸爸 wave 往右上揮手；
   巫婆 peek 往右下看、flee 往右跑、rocking 原圖往右指（第 10 頁翻面）；小鳥 fly、perch 朝右；兩兄妹 walk 往右走、wake 往右上看。
   背景：bg-path-dusk 右邊低樹枝 x 72–88、y 31；bg-bigtree-morning 右邊樹枝 x 60–82、y 38–44；
   糖果屋 bg-candy-house(-night／-dawn) 餅乾門 x 49–62、y 30–58，門口草地 y 60 以下，右邊大棒棒糖頂 x 89、y 34；
   bg-candy-inside 右邊門 x 67–97、金鎖 x 82、y 40–55；bg-candy-kitchen 火爐上的鍋 x 8–30、y 32–48；
   bg-small-room-night 地上自帶毯子、鍋子、油燈（x 27–67、y 48–62），右邊門縫裡巫婆的腳 x 92、y 40；
   bg-parlor-lamp 油燈 x 20、y 75，中間到右邊是空牆（怪獸影子 hgShadow 放牆上）；bg-home-dinner 窗台 y 34（小鳥站那裡）。 */
StoryData.addBook('hansel-gretel', {
  color: '#F2A0C8',
  cover: { bg: 'bg-candy-house.jpg', actor: 'hgSister', pose: 'walk' },
  voices: {
    '哥哥': { actor: 'hgBrother', color: '#8CCB78' },
    '妹妹': { actor: 'hgSister', color: '#F48C8C' },
    '媽媽': { actor: 'hgMom', color: '#86AEEB' },
    '爸爸': { actor: 'hgDad', color: '#D99A72' },
    '小鳥': { actor: 'hgBird', color: '#9FD6F0' },
    '巫婆': { actor: 'hgWitch', color: '#B98BE0' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    hgBrother: {
      promise: { src: 'brother-promise.png' },
      crumbs: { src: 'brother-crumbs.png' },
      look: { src: 'brother-look-sky.png' },
      panic: { src: 'brother-panic.png' },
      choco: { src: 'brother-choco.png' },
      stir: { src: 'brother-stir.png' },
      idea: { src: 'brother-idea.png' },             // 蹲著比「噓」
      // 兩兄妹畫在一起（妹妹也有同樣幾份）
      scared: { src: 'siblings-scared.png' },
      sleep: { src: 'siblings-sleep.png' },
      startle: { src: 'siblings-startle.png' },      // 妹妹在左、哥哥在右，巧克力掉在右邊
      costume: { src: 'monster-costume.png' },       // 哥哥披黑毯子、妹妹坐肩上
      highfive: { src: 'siblings-highfive.png' },
      tell: { src: 'siblings-tell.png' }             // 哥哥在左比好大、妹妹在右比兩隻角
    },
    hgSister: {
      ask: { src: 'sister-ask.png' },
      curious: { src: 'sister-curious.png' },
      pick: { src: 'sister-pick.png' },              // 蹲著摘野莓
      point: { src: 'sister-point.png' },
      lick: { src: 'sister-lick.png' },
      polite: { src: 'sister-polite.png' },
      roll: { src: 'sister-roll.png' },
      miss: { src: 'sister-miss.png' },
      pots: { src: 'sister-pots.png' },              // 蹲著抱兩個鍋子
      scared: { src: 'siblings-scared.png' },
      wake: { src: 'siblings-wake.png' },
      costume: { src: 'monster-costume.png' },
      highfive: { src: 'siblings-highfive.png' },
      walk: { src: 'siblings-walk.png' },            // 手牽手往右走（妹妹在左）
      tell: { src: 'siblings-tell.png' }
    },
    hgMom: {
      remind: { src: 'mom-remind.png' },
      pat: { src: 'mom-pat.png' },
      hug: { src: 'family-hug.png' }                 // 一家四口抱在一起（媽媽蹲在中間）
    },
    hgDad: {
      wave: { src: 'dad-wave.png' },
      laugh: { src: 'dad-laugh.png' },               // 坐在椅子上（連椅子）
      call: { src: 'parents-call.png' }              // 爸爸（左）大喊、媽媽（右）提油燈
    },
    hgBird: {
      eat: { src: 'bird-eat.png' },
      sorry: { src: 'bird-sorry.png' },
      fly: { src: 'bird-fly.png' },
      perch: { src: 'bird-perch.png' },
      finger: { src: 'sister-bird.png' }             // 妹妹手指上停著小鳥
    },
    hgWitch: {
      invite: { src: 'witch-invite.png' },
      peek: { src: 'witch-peek.png' },
      eat: { src: 'witch-eat.png' },                 // 坐在圓凳上（連凳子）
      key: { src: 'witch-key.png' },
      rocking: { src: 'witch-rocking.png' },         // 躺在搖椅上（連搖椅）
      shiver: { src: 'witch-shiver.png' },
      flee: { src: 'witch-flee.png' }
    },
    hgShadow: { wall: { src: 'monster-shadow.png' } }   // 牆上的怪獸影子
  },
  taps: {
    hgBrother: ['hop', 'sparkle'],
    hgSister: ['hop', 'hearts'],
    hgMom: ['nod', 'hearts'],
    hgDad: ['hop', 'hearts'],
    hgBird: ['hop', 'notes'],
    hgWitch: ['wiggle', 'sparkle'],
    hgShadow: ['wiggle', 'puff']
  },
  pages: [
    { // 1 森林旁的小木屋，早上：媽媽（左）彎腰叮嚀，妹妹往左拉媽媽的裙子撒嬌，哥哥拍胸口，爸爸（右）揮手
      bg: 'bg-cottage.jpg',
      actors: [
        { id: 'hgMom', pose: 'remind', x: 24, y: 96, h: 58 },
        { id: 'hgSister', pose: 'ask', x: 42, y: 97, h: 40 },
        { id: 'hgBrother', pose: 'promise', x: 62, y: 97, h: 44 },
        { id: 'hgDad', pose: 'wave', x: 84, y: 96, h: 64 }
      ],
      cues: [
        { l: 0, at: 1.8, fx: 'sparkle', x: 62, y: 30 },               // 「小木屋」
        { l: 1, at: 0.7, id: 'hgDad', anim: 'hop' },                   // 「爸爸」
        { l: 1, at: 1.4, id: 'hgMom', anim: 'nod' },                   // 「媽媽」
        { l: 1, at: 2.4, id: 'hgBrother', anim: 'hop' },               // 「一對兄妹」
        { l: 1, at: 2.6, id: 'hgSister', anim: 'hop' },
        { l: 2, id: 'hgSister', anim: 'wiggle' },                      // 「媽媽，我們去森林採果子」
        { l: 2, at: 2.3, id: 'hgSister', anim: 'hop' },                // 「好不好？」
        { l: 3, id: 'hgMom', anim: 'nod' },                            // 「好呀」
        { l: 3, at: 1.4, id: 'hgMom', anim: 'nod' },                   // 「不要走太遠喔！」
        { l: 4, at: 0.2, id: 'hgBrother', anim: 'hop' },               // 「知道了！」
        { l: 4, at: 1.2, fx: 'sparkle', id: 'hgBrother' },             // 「我會照顧妹妹！」
        { l: 4, at: 1.4, id: 'hgDad', anim: 'nod' }
      ]
    },
    { // 2 森林小路，早上：兄妹往右走進森林；哥哥一邊吃麵包一邊把麵包屑撒在後面，妹妹跟在後面好奇
      bg: 'bg-forest-path.jpg',
      actors: [
        { id: 'hgSister', pose: 'curious', x: 4, y: 97, h: 40 },
        { id: 'hgBrother', pose: 'crumbs', x: 24, y: 96, h: 46 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'hgBrother', x: 62, dur: 3.0 },           // 「兄妹走進森林」
        { l: 0, at: 0.5, id: 'hgSister', x: 34, dur: 3.0 },
        { l: 0, at: 2.8, fx: 'sparkle', x: 12, y: 58 },                // 「採果子」
        { l: 0, at: 3.1, fx: 'sparkle', x: 88, y: 56 },
        { l: 1, at: 0.6, id: 'hgBrother', anim: 'nod' },               // 「拿出麵包」
        { l: 1, at: 1.8, fx: 'sparkle', x: 52, y: 86 },                // 「麵包屑丟在路上」
        { l: 2, id: 'hgSister', anim: 'wiggle' },                      // 「哥哥，你在做什麼？」
        { l: 2, at: 1.0, id: 'hgSister', anim: 'nod' },
        { l: 3, id: 'hgBrother', anim: 'hop' },                        // 「等一下回家」
        { l: 3, at: 1.6, fx: 'sparkle', x: 44, y: 90 },                // 「跟著麵包屑走」
        { l: 3, at: 2.2, id: 'hgBrother', anim: 'nod' }
      ]
    },
    { // 3 森林深處，下午：妹妹蹲著摘野莓（籃子快滿了），哥哥拿著野莓抬頭看天色；太陽快下山
      bg: 'bg-forest-deep.jpg',
      actors: [
        { id: 'hgSister', pose: 'pick', x: 36, y: 96, h: 34 },
        { id: 'hgBrother', pose: 'look', x: 68, y: 96, h: 46 }
      ],
      cues: [
        { l: 0, at: 0.8, fx: 'sparkle', x: 10, y: 60 },                // 「果子好多」
        { l: 0, at: 1.3, fx: 'sparkle', x: 88, y: 62 },
        { l: 0, at: 2.3, id: 'hgSister', anim: 'nod' },                // 「好甜」
        { l: 1, id: 'hgSister', anim: 'hop' },                         // 「這裡也有！」
        { l: 1, at: 1.1, id: 'hgSister', flip: true, anim: 'wiggle' }, // 「那裡也有！」
        { l: 1, at: 2.2, id: 'hgSister', flip: false },
        { l: 1, at: 2.5, fx: 'sparkle', id: 'hgSister' },              // 「籃子快滿了！」
        { l: 2, at: 1.6, id: 'hgBrother', anim: 'nod' },               // 「太陽快要下山了」（背景天空本來就是橘的，不加 sunset：草地會變髒髒的橄欖色）
        { l: 2, at: 1.8, fx: 'sparkle', x: 50, y: 22 },
        { l: 3, id: 'hgBrother', anim: 'wiggle' },                     // 「天快黑了」
        { l: 3, at: 1.2, id: 'hgBrother', anim: 'nod' }                // 「我們回家吧！」
      ]
    },
    { // 4 傍晚的森林小路：麵包屑不見了；小鳥停在右邊低樹枝上吃最後一塊；哥哥抓頭好著急，妹妹往右上指
      bg: 'bg-path-dusk.jpg',
      actors: [
        { id: 'hgSister', pose: 'point', x: 22, y: 97, h: 40 },
        { id: 'hgBrother', pose: 'panic', x: 46, y: 96, h: 46 },
        { id: 'hgBird', pose: 'eat', x: 78, y: 33, h: 14 }
      ],
      cues: [
        { l: 0, at: 1.4, fx: 'puff', x: 40, y: 88 },                   // 「路上的麵包屑」
        { l: 0, at: 2.3, id: 'hgBrother', anim: 'wiggle' },            // 「都不見了！」
        { l: 1, id: 'hgSister', anim: 'hop' },                         // 「哥哥你看！」
        { l: 1, at: 1.2, fx: 'sparkle', id: 'hgBird' },                // 「那隻小鳥」
        { l: 1, at: 2.0, id: 'hgBird', anim: 'nod' },                  // 「在吃麵包屑！」
        { l: 2, id: 'hgBird', anim: 'hop' },                           // 「好好吃喔」
        { l: 2, at: 1.2, fx: 'hearts', id: 'hgBird' },                 // 「謝謝你們！」
        { l: 3, id: 'hgBrother', anim: 'wiggle' },                     // 「糟糕！」
        { l: 3, at: 1.4, id: 'hgBrother', anim: 'wiggle' }             // 「找不到回家的路了！」
      ]
    },
    { // 5 晚上的大樹下：兄妹靠著樹坐，妹妹抱膝好怕，哥哥摟著她安慰；後來抱在一起睡著
      bg: 'bg-bigtree-night.jpg',
      actors: [
        // 兩份同一張圖疊在一起：妹妹說話時亮下面那份、哥哥說話時亮上面那份
        { id: 'hgSister', pose: 'scared', x: 36, y: 90, h: 42 },
        { id: 'hgBrother', pose: 'scared', x: 36, y: 90, h: 42, hidden: true }
      ],
      cues: [
        { l: 0, at: 2.2, fx: 'sparkle', x: 82, y: 20 },                // 「好暗」（月亮）
        { l: 1, at: 1.1, id: 'hgSister', anim: 'wiggle' },             // 「我好怕」
        { l: 1, at: 2.2, id: 'hgSister', anim: 'nod' },                // 「我想回家」
        { l: 2, id: 'hgBrother', show: true },                         // 換哥哥說：先顯示上面那份
        { l: 2, at: 0.35, id: 'hgSister', hide: true },
        { l: 2, at: 0.9, id: 'hgBrother', anim: 'nod' },               // 「哥哥在這裡」
        { l: 2, at: 1.3, fx: 'hearts', id: 'hgBrother' },
        { l: 3, at: 0.5, id: 'hgBrother', anim: 'nod' },               // 「先睡一下」
        { l: 4, at: 0.4, id: 'hgBrother', pose: 'sleep' },             // 「抱在一起」
        { l: 4, at: 1.0, fx: 'hearts', id: 'hgBrother' },
        { l: 4, at: 2.2, fx: 'zzz', x: 42, y: 50 }                     // 「睡著了」
      ]
    },
    { // 6 早上的大樹下：小鳥飛來停在右邊樹枝上道歉；兄妹醒來；小鳥往右飛叫他們跟上
      bg: 'bg-bigtree-morning.jpg',
      actors: [
        { id: 'hgSister', pose: 'wake', x: 36, y: 90, h: 40 },
        { id: 'hgBird', pose: 'fly', x: 112, y: 14, h: 14 }
      ],
      cues: [
        { l: 0, at: 1.6, id: 'hgBird', x: 74, y: 41, h: 15, dur: 1.4 },   // 「小鳥飛來了」
        { l: 0, at: 1.8, id: 'hgSister', anim: 'hop' },
        { l: 1, id: 'hgBird', pose: 'sorry', h: 16 },                   // 「對不起」
        { l: 1, at: 0.2, id: 'hgBird', anim: 'nod' },
        { l: 1, at: 1.6, id: 'hgBird', anim: 'nod' },                  // 「我吃了你們的麵包屑」
        { l: 2, id: 'hgBird', pose: 'fly', h: 15, anim: 'hop' },       // 「跟我來！」
        { l: 2, at: 0.7, id: 'hgBird', x: 86, y: 32, dur: 1.2, loop: 'float' },  // 「那裡有好多好吃的！」
        { l: 2, at: 1.6, fx: 'sparkle', id: 'hgBird' },
        { l: 3, id: 'hgSister', anim: 'hop' },                         // 「哥哥，我們跟小鳥走吧！」
        { l: 3, at: 1.0, id: 'hgSister', anim: 'nod' }
      ]
    },
    { // 7 糖果屋：兄妹手牽手走過來看傻了；哥哥掰一塊巧克力，妹妹舔門口撿的糖果；小鳥停在右邊的大棒棒糖上
      bg: 'bg-candy-house.jpg',
      actors: [
        { id: 'hgBird', pose: 'perch', x: 89, y: 37, h: 11 },
        { id: 'hgBrother', pose: 'choco', x: 30, y: 97, h: 46, hidden: true },
        { id: 'hgSister', pose: 'walk', x: -18, y: 97, h: 44 }        // 先手牽手走進來
      ],
      cues: [
        { l: 0, at: 0.1, id: 'hgSister', x: 32, dur: 1.6 },            // 「哇！」
        { l: 0, at: 1.8, id: 'hgSister', anim: 'hop' },                // 「糖果屋！」
        { l: 0, at: 2.0, fx: 'sparkle', x: 56, y: 40 },
        { l: 1, at: 0.1, fx: 'sparkle', x: 46, y: 18 },                // 「屋頂是巧克力」
        { l: 1, at: 1.5, fx: 'sparkle', x: 72, y: 48 },                // 「牆壁是蛋糕」
        { l: 1, at: 2.8, fx: 'sparkle', x: 42, y: 40 },                // 「窗戶是糖果」
        { l: 1, at: 3.0, fx: 'sparkle', x: 66, y: 40 },
        { l: 2, id: 'hgBrother', show: true },                         // 「我們好餓喔！」分開來各吃各的
        { l: 2, id: 'hgSister', pose: 'lick', x: 66, h: 40, dur: 0.1 },
        { l: 2, at: 0.3, id: 'hgBrother', anim: 'hop' },
        { l: 2, at: 1.6, fx: 'sparkle', id: 'hgBrother' },             // 「吃一小口就好！」
        { l: 3, at: 0.5, id: 'hgSister', anim: 'nod' },                // 「好甜」
        { l: 3, at: 1.2, fx: 'hearts', id: 'hgSister' },               // 「好好吃！」
        { l: 3, at: 1.4, id: 'hgBird', anim: 'hop' }
      ]
    },
    { // 8 糖果屋門口：門打開，巫婆走出來往右下看；兄妹嚇一跳，巧克力掉了；巫婆笑嘻嘻請他們進去
      bg: 'bg-candy-house.jpg',
      actors: [
        { id: 'hgWitch', pose: 'peek', x: 56, y: 62, h: 34, hidden: true },
        { id: 'hgBrother', pose: 'choco', x: 72, y: 97, h: 46 },
        { id: 'hgSister', pose: 'lick', x: 88, y: 97, h: 40 }
      ],
      cues: [
        { l: 0, at: 1.0, id: 'hgWitch', show: true },                  // 「門打開了」
        { l: 0, at: 1.0, fx: 'sparkle', x: 56, y: 44 },
        { l: 0, at: 1.4, id: 'hgWitch', x: 44, y: 94, h: 64, dur: 1.2 },
        { l: 1, id: 'hgWitch', anim: 'nod' },                          // 「咦？」
        { l: 1, at: 0.6, id: 'hgSister', hide: true },                 // 「是誰在吃我的房子？」兄妹嚇一跳
        { l: 1, at: 0.6, id: 'hgBrother', pose: 'startle', x: 79, y: 97, h: 42, dur: 0.1 },
        { l: 1, at: 0.7, id: 'hgBrother', anim: 'hop' },
        { l: 1, at: 1.4, id: 'hgWitch', anim: 'wiggle' },
        { l: 2, id: 'hgBrother', anim: 'nod' },                        // 「對不起！」
        { l: 2, at: 2.2, id: 'hgBrother', anim: 'wiggle' },            // 「肚子好餓」
        { l: 3, id: 'hgWitch', pose: 'invite', anim: 'hop' },          // 「嘻嘻，沒關係！」
        { l: 3, at: 1.5, id: 'hgWitch', anim: 'nod' },                 // 「進來吧」
        { l: 3, at: 2.9, fx: 'sparkle', id: 'hgWitch' }                // 「吃糖果！」
      ]
    },
    { // 9 糖果屋裡：巫婆坐在桌前大口吃蛋糕；兄妹想回家往門口走；巫婆跳起來擋在門前晃鑰匙（右邊門上有金鎖）
      bg: 'bg-candy-inside.jpg',
      actors: [
        { id: 'hgWitch', pose: 'eat', x: 56, y: 93, h: 50 },
        { id: 'hgBrother', pose: 'promise', x: 13, y: 97, h: 44 },
        { id: 'hgSister', pose: 'polite', x: 27, y: 97, h: 38 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'hgWitch', anim: 'nod' },                // 「這個巫婆」
        { l: 0, at: 1.6, fx: 'hearts', id: 'hgWitch' },                // 「最愛吃甜的」
        { l: 1, id: 'hgWitch', anim: 'wiggle' },                       // 「糖果真好吃！」
        { l: 1, at: 2.6, id: 'hgWitch', anim: 'nod' },                 // 「做糖果好累喔」
        { l: 2, id: 'hgWitch', anim: 'hop' },                          // 「你們留下來」
        { l: 2, at: 1.2, fx: 'sparkle', x: 50, y: 30 },                // 「天天幫我做糖果！」
        { l: 3, at: 0.2, id: 'hgSister', anim: 'nod' },                // 「謝謝妳」
        { l: 3, at: 1.0, id: 'hgBrother', x: 24, dur: 1.4 },           // 「我們要回家了」往門口走
        { l: 3, at: 1.0, id: 'hgSister', x: 38, dur: 1.4 },
        { l: 4, id: 'hgWitch', pose: 'key', x: 64, y: 96, h: 58, dur: 0.4 },   // 「不可以！」跳起來擋在門前
        { l: 4, at: 0.4, id: 'hgWitch', anim: 'wiggle' },
        { l: 4, at: 0.1, id: 'hgBrother', pose: 'panic', x: 20, dur: 0.4 },
        { l: 4, at: 0.7, fx: 'sparkle', x: 82, y: 46 },                // 「門鎖起來了」
        { l: 4, at: 2.0, id: 'hgWitch', anim: 'hop' }                  // 「你們是我的小幫手！」
      ]
    },
    { // 10 糖果屋的廚房：哥哥攪糖漿、妹妹搓糖球；巫婆躺搖椅指揮（翻面往左指）；說到怪獸就發抖；妹妹想家
      bg: 'bg-candy-kitchen.jpg',
      actors: [
        { id: 'hgBrother', pose: 'stir', x: 26, y: 96, h: 48 },
        { id: 'hgSister', pose: 'roll', x: 52, y: 97, h: 40 },
        { id: 'hgWitch', pose: 'rocking', flip: true, x: 82, y: 96, h: 54 }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'puff', x: 18, y: 30 },                   // 鍋子冒煙
        { l: 0, at: 1.6, id: 'hgBrother', anim: 'wiggle' },            // 「攪糖漿」
        { l: 0, at: 2.7, id: 'hgSister', anim: 'wiggle' },             // 「搓糖果」
        { l: 1, id: 'hgWitch', anim: 'hop' },                          // 「快一點！」
        { l: 1, at: 1.0, id: 'hgWitch', anim: 'wiggle' },              // 「我要再吃一百顆！」
        { l: 1, at: 1.4, fx: 'sparkle', x: 50, y: 40 },
        { l: 2, id: 'hgWitch', anim: 'nod' },                          // 「不要跑出去喔！」
        { l: 2, at: 1.8, id: 'hgWitch', pose: 'shiver', flip: false, h: 60 },  // 「大怪獸」
        { l: 2, at: 1.9, id: 'hgWitch', anim: 'wiggle' },
        { l: 2, at: 2.8, id: 'hgWitch', anim: 'wiggle' },              // 「好可怕！」
        { l: 3, at: 0.3, id: 'hgBrother', anim: 'nod' },               // 「哥哥看見」
        { l: 3, at: 2.8, id: 'hgWitch', anim: 'wiggle' },              // 「就發抖」
        { l: 4, id: 'hgWitch', pose: 'rocking', flip: true, h: 54 },
        { l: 4, id: 'hgSister', pose: 'miss' },                        // 「我好想爸爸，好想媽媽」
        { l: 4, at: 1.4, id: 'hgSister', anim: 'nod' }
      ]
    },
    { // 11 晚上的小房間：右邊門縫裡巫婆睡著（只看得到腳）；兄妹蹲在床邊說悄悄話，妹妹抱起兩個鍋子
      bg: 'bg-small-room-night.jpg',
      actors: [
        { id: 'hgBrother', pose: 'idea', x: 34, y: 97, h: 34 },
        { id: 'hgSister', pose: 'miss', x: 54, y: 97, h: 38 }
      ],
      cues: [
        { l: 0, at: 1.3, fx: 'zzz', x: 90, y: 30 },                    // 「巫婆睡著了」
        { l: 0, at: 2.6, fx: 'zzz', x: 92, y: 28 },                    // 「呼呼，呼呼」
        { l: 1, id: 'hgBrother', anim: 'nod' },                        // 「妹妹別哭」
        { l: 1, at: 1.9, fx: 'sparkle', id: 'hgBrother' },             // 「好辦法」
        { l: 2, at: 0.5, id: 'hgBrother', anim: 'nod' },               // 「巫婆最怕怪獸」
        { l: 2, at: 2.1, fx: 'sparkle', x: 32, y: 50 },                // 「假裝」（黑毯子）
        { l: 3, id: 'hgSister', pose: 'pots', h: 32, anim: 'hop' },    // 「好！」
        { l: 3, at: 1.0, fx: 'sparkle', id: 'hgSister' }               // 「我來敲鍋子！」
      ]
    },
    { // 12 半夜的客廳：哥哥披黑毯子、妹妹坐肩上頭綁木勺、敲鍋子；油燈一照，牆上出現大怪獸影子
      bg: 'bg-parlor-lamp.jpg',
      actors: [
        { id: 'hgShadow', pose: 'wall', x: 64, y: 80, h: 30, hidden: true },
        // 兩份同一張圖疊在一起：哥哥說話時亮上面那份、妹妹說話時亮下面那份
        { id: 'hgSister', pose: 'costume', x: 34, y: 97, h: 58, hidden: true },
        { id: 'hgBrother', pose: 'costume', x: 34, y: 97, h: 58, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'hgBrother', show: true },                // 「哥哥披上黑毯子」
        { l: 0, at: 0.4, fx: 'sparkle', x: 34, y: 60 },
        { l: 0, at: 2.4, id: 'hgBrother', anim: 'hop' },               // 「妹妹坐在他肩上」
        { l: 1, at: 0.2, fx: 'sparkle', x: 20, y: 66 },                // 「小燈一照」
        { l: 1, at: 1.0, id: 'hgShadow', show: true },                 // 「牆上出現」
        { l: 1, at: 1.0, id: 'hgShadow', h: 68, dur: 2.0 },            // 「又高又大的影子！」
        { l: 2, id: 'hgBrother', anim: 'wiggle' },                     // 「咚咚！」
        { l: 2, at: 0.4, id: 'hgShadow', anim: 'wiggle' },
        { l: 2, at: 0.4, fx: 'puff', x: 40, y: 40 },
        { l: 2, at: 0.8, id: 'hgBrother', anim: 'hop' },               // 「轟隆！」
        { l: 2, at: 0.8, id: 'hgShadow', anim: 'hop' },
        { l: 3, id: 'hgBrother', anim: 'hop' },                        // 「吼！」
        { l: 3, id: 'hgShadow', anim: 'hop' },
        { l: 3, at: 1.2, id: 'hgShadow', anim: 'wiggle' },             // 「森林大怪獸！」
        { l: 3, at: 2.4, id: 'hgBrother', anim: 'nod' },               // 「誰在吃我的糖果？」
        { l: 4, id: 'hgSister', show: true },                          // 換妹妹說：先顯示下面那份
        { l: 4, at: 0.35, id: 'hgBrother', hide: true },
        { l: 4, at: 0.4, id: 'hgSister', anim: 'hop' },                // 「吼！吼！」
        { l: 4, at: 0.4, id: 'hgShadow', anim: 'hop' },
        { l: 4, at: 1.0, fx: 'puff', x: 40, y: 40 },
        { l: 4, at: 1.6, id: 'hgShadow', anim: 'wiggle' }              // 「交出來！」
      ]
    },
    { // 13 半夜的糖果屋門口：巫婆穿睡衣抱著糖果罐從門裡衝出來，往右邊跑進森林，一路掉糖果
      bg: 'bg-candy-house-night.jpg',
      actors: [
        { id: 'hgWitch', pose: 'flee', x: 56, y: 60, h: 34 }
      ],
      cues: [
        { l: 0, id: 'hgWitch', anim: 'wiggle' },                       // 「哎呀！」
        { l: 0, at: 0.7, id: 'hgWitch', x: 50, y: 92, h: 56, dur: 1.0 },  // 「大怪獸來了！」衝出來
        { l: 0, at: 1.8, id: 'hgWitch', anim: 'hop' },                 // 「救命呀！」
        { l: 1, id: 'hgWitch', anim: 'wiggle' },                       // 「糖果屋給你」
        { l: 1, at: 1.0, id: 'hgWitch', anim: 'wiggle' },              // 「我不要了！」
        { l: 2, at: 0.3, fx: 'sparkle', x: 56, y: 44 },                // 「打開大門」
        { l: 2, at: 1.4, id: 'hgWitch', x: 122, y: 76, h: 40, dur: 1.6 },  // 「飛快地跑進森林裡」
        { l: 2, at: 1.6, fx: 'puff', x: 46, y: 80 },
        { l: 3, at: 0.6, fx: 'sparkle', x: 68, y: 64 },                // 「再也沒有回來」（地上掉的糖果）
        { l: 3, at: 1.6, fx: 'sparkle', x: 92, y: 50 }
      ]
    },
    { // 14 天快亮的糖果屋門口（草地上丟著黑毯子和鍋子）：兄妹擊掌大笑；小鳥停在妹妹手指上；小鳥往右飛，兄妹手牽手跟上
      bg: 'bg-candy-house-dawn.jpg',
      actors: [
        // 擊掌的兩份疊在一起：妹妹先說（下面那份），再換哥哥（上面那份）
        { id: 'hgSister', pose: 'highfive', x: 30, y: 97, h: 44 },
        { id: 'hgBrother', pose: 'highfive', x: 30, y: 97, h: 44, hidden: true },
        { id: 'hgBird', pose: 'fly', x: -10, y: 20, h: 13 }
      ],
      cues: [
        { l: 0, id: 'hgSister', anim: 'hop' },                         // 「哈哈！」
        { l: 0, at: 0.6, fx: 'hearts', x: 30, y: 52 },
        { l: 0, at: 1.6, id: 'hgSister', anim: 'hop' },                // 「嚇跑了！」
        { l: 1, id: 'hgBrother', show: true },                         // 換哥哥說：先顯示上面那份
        { l: 1, at: 0.35, id: 'hgSister', hide: true },
        { l: 1, at: 0.4, id: 'hgBrother', anim: 'nod' },               // 「門開了」
        { l: 1, at: 1.0, id: 'hgBrother', anim: 'hop' },               // 「我們快回家吧！」
        { l: 2, id: 'hgBird', x: 40, y: 54, h: 13, dur: 1.0 },         // 小鳥飛下來
        { l: 2, at: 1.0, id: 'hgBrother', pose: 'promise', x: 18, y: 97, h: 44, dur: 0.1 },
        { l: 2, at: 1.0, id: 'hgBird', pose: 'finger', x: 40, y: 97, h: 40, dur: 0.1 },  // 「我帶你們回家！」停在妹妹手指上
        { l: 2, at: 1.2, fx: 'hearts', x: 44, y: 54 },
        { l: 3, id: 'hgBird', pose: 'fly', x: 52, y: 50, h: 12, dur: 0.1 },   // 「小鳥在前面飛」
        { l: 3, id: 'hgBrother', hide: true },
        { l: 3, id: 'hgSister', pose: 'walk', x: 34, y: 97, h: 44, show: true },
        { l: 3, at: 0.3, id: 'hgBird', x: 92, y: 44, h: 8, dur: 2.0 },
        { l: 3, at: 1.6, id: 'hgSister', x: 90, y: 62, h: 18, dur: 1.8 },  // 「兄妹在後面跟」走上右邊的小路
        { l: 3, at: 2.6, id: 'hgBird', hide: true }
      ]
    },
    { // 15 森林邊的小路，早上（右後方是家）：兄妹手牽手走來；爸爸大喊、媽媽提著熄掉的油燈；一家人抱在一起
      bg: 'bg-forest-edge.jpg',
      actors: [
        { id: 'hgSister', pose: 'walk', x: -14, y: 97, h: 44 },
        { id: 'hgBird', pose: 'fly', x: -6, y: 36, h: 11, loop: 'float' },
        { id: 'hgDad', pose: 'call', x: 70, y: 88, h: 48, hidden: true },
        { id: 'hgMom', pose: 'hug', x: 50, y: 97, h: 56, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'hgSister', x: 24, dur: 2.0 },            // 「走著走著」
        { l: 0, at: 0.3, id: 'hgBird', x: 34, y: 30, dur: 2.0 },
        { l: 0, at: 1.4, id: 'hgDad', show: true },                    // 「前面有人在大叫」
        { l: 1, id: 'hgDad', anim: 'hop' },                            // 「哥哥！妹妹！」
        { l: 1, at: 1.1, id: 'hgDad', anim: 'hop' },                   // 「你們在哪裡？」
        { l: 2, id: 'hgSister', anim: 'hop' },                         // 「是爸爸媽媽！」
        { l: 2, at: 1.2, id: 'hgSister', x: 36, dur: 0.8 },            // 「我們在這裡！」
        { l: 3, id: 'hgSister', hide: true },                          // 「終於找到你們了！」抱在一起
        { l: 3, id: 'hgDad', hide: true },
        { l: 3, id: 'hgMom', show: true },
        { l: 3, at: 0.1, id: 'hgBird', x: 52, y: 26, dur: 1.0 },
        { l: 3, at: 0.6, id: 'hgMom', anim: 'wiggle' },
        { l: 3, at: 2.4, id: 'hgMom', anim: 'nod' },                   // 「好久，好久！」
        { l: 4, fx: 'hearts', x: 50, y: 50 },                          // 「大家緊緊抱在一起」
        { l: 4, at: 0.8, id: 'hgBird', x: 60, y: 30, dur: 0.8 },
        { l: 4, at: 1.0, fx: 'hearts', x: 40, y: 56 }
      ]
    },
    { // 16 小木屋裡吃晚餐：兄妹比手畫腳講故事（翻面，妹妹靠媽媽那邊）；媽媽（左）摸妹妹的頭；爸爸坐著大笑；小鳥在窗台吃麵包屑
      bg: 'bg-home-dinner.jpg',
      actors: [
        { id: 'hgBird', pose: 'perch', x: 60, y: 34, h: 9 },
        { id: 'hgMom', pose: 'pat', x: 17, y: 97, h: 60 },
        { id: 'hgDad', pose: 'laugh', x: 88, y: 97, h: 52 },
        // 兩份同一張圖疊在一起：哥哥先說（上面那份），再換妹妹（下面那份）
        { id: 'hgSister', pose: 'tell', flip: true, x: 41, y: 98, h: 42, hidden: true },
        { id: 'hgBrother', pose: 'tell', flip: true, x: 41, y: 98, h: 42 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'hgBrother', anim: 'hop' },               // 「我們遇到」
        { l: 0, at: 1.8, fx: 'sparkle', id: 'hgBrother' },             // 「愛吃糖果的巫婆！」
        { l: 1, id: 'hgSister', show: true },                          // 換妹妹說：先顯示下面那份
        { l: 1, at: 0.35, id: 'hgBrother', hide: true },
        { l: 1, at: 0.7, id: 'hgSister', anim: 'hop' },                // 「大怪獸」
        { l: 1, at: 1.7, id: 'hgSister', anim: 'hop' },                // 「把她嚇跑了！」
        { l: 2, id: 'hgDad', anim: 'wiggle' },                         // 「哈哈」
        { l: 2, at: 1.3, id: 'hgDad', anim: 'hop' },                   // 「你們好聰明」
        { l: 2, at: 2.2, fx: 'hearts', id: 'hgDad' },                  // 「也好勇敢！」
        { l: 3, id: 'hgMom', pose: 'remind', anim: 'nod' },            // 「可是以後」
        { l: 3, at: 1.2, id: 'hgMom', anim: 'nod' },                   // 「不要走太遠喔」
        { l: 4, at: 0.6, fx: 'sparkle', id: 'hgBird' },                // 「窗外的小鳥」
        { l: 4, at: 1.3, id: 'hgBird', anim: 'nod' },                  // 「也在吃麵包屑呢」
        { l: 4, at: 1.8, id: 'hgBird', anim: 'hop' },
        { l: 4, at: 2.0, fx: 'hearts', x: 46, y: 52 }
      ]
    }
  ]
});
