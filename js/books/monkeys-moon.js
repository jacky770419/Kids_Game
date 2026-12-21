/* 猴子撈月：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 monkeys-moon-script.js。
   四隻都是不穿衣服的猴子，靠配件認：小猴子藍領巾＋頭頂翹毛、猴子妹妹粉紅小花、猴子哥哥最大隻＋黃頭帶、老猴子白眉白鬍子＋竹拐杖。
   群像紙偶算在「那一頁會說話的那隻」身上，說話時亮的才是畫面上那一張：
     chain-hang／chain-tired（三隻倒掛成一串）算猴子妹妹的 chain／tired（第 4、6 頁她說話；第 6 頁哥哥說話時用 wiggle 代替）；
     brother-pull（哥哥把弟妹拉上來）、trio-look／trio-laugh（三隻並排坐）算小猴子的 pull／look／laugh（第 7、8 頁他說話）。
   方向：小猴子 run、cheer 朝右；妹妹 follow、nod 朝右；哥哥 banana 3/4 朝右、belly 朝左往左上指；三隻 peek 正面朝前；
   老猴子 hurry 往左走、beard／point 3/4 朝左；brother-pull 三隻都朝右、trio 朝右上看。
   背景：bg-night-tree 大樹 x 0–20、井 x 54–78、y 52–74，地面 y 63 以下，月亮 x 73–88、y 5–28；
   bg-well-down 遠的那一邊井邊 y 28–40（三隻蹲在 y 40），水裡月亮 x 44–55、y 77–88；
   bg-well-close 井 x 32–67、y 50–78，樹枝末端 x 50、y 38，地面 y 65 以下；
   bg-well-cut 樹枝末端 x 62、y 12（x 52 那段在 y 8–14），井筒 x 37–70，井底水面 y 90–98、倒影 x 50、y 94；
   bg-well-ripple 水面 y 68 以下、漣漪中心 x 50、y 82（整頁都是碎月亮：引擎一頁只能一張背景）；
   bg-moon-up 井邊頂 x 0–44、y 71，月亮 x 31–68、y 3–58，右邊草地 y 74 以下。
   頁點蓋住畫面最上面約 7%：倒掛的小猴子（第 5 頁）腳本來就超出上緣。角色 id 一律 mm 開頭。 */
StoryData.addBook('monkeys-moon', {
  color: '#F6C177',
  cover: { bg: 'bg-moon-up.jpg', actor: 'mmLittle', pose: 'look' },
  voices: {
    '小猴子': { actor: 'mmLittle', color: '#8EC2F5' },
    '猴子妹妹': { actor: 'mmSister', color: '#FFA9CB' },
    '猴子哥哥': { actor: 'mmBrother', color: '#FFD27A' },
    '老猴子': { actor: 'mmGrandpa', color: '#B5D98A' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉，所以表情普通、臉在上面的放第一個
    mmLittle: {
      run: { src: 'little-run.png' },               // 往右跑
      peek: { src: 'little-peek.png' },             // 蹲著正面往下看，嚇得尾巴豎起來
      cheer: { src: 'little-cheer.png' },           // 跳起來揮手，3/4 朝右
      reach: { src: 'little-reach.png' },           // 頭朝下倒掛，雙手往下伸（腳在圖的最上面）
      oops: { src: 'little-oops.png' },             // 倒掛、雙手摀臉頰（圖裡的猴子比 reach 大一點，用 h 縮）
      pull: { src: 'brother-pull.png' },            // 群像：哥哥在左把妹妹、小猴子拉上來，小猴子在右下回頭
      look: { src: 'trio-look.png' },               // 群像：三隻並排坐，朝右上看
      laugh: { src: 'trio-laugh.png' }              // 群像：三隻抱著肚子笑
    },
    mmSister: {
      follow: { src: 'sister-follow.png' },         // 往右蹦蹦跳跳
      peek: { src: 'sister-peek.png' },             // 蹲著、一手摀嘴
      nod: { src: 'sister-nod.png' },               // 握拳點頭，3/4 朝右
      chain: { src: 'chain-hang.png' },             // 群像：三隻倒掛一串（上哥哥、中妹妹、下小猴子）
      tired: { src: 'chain-tired.png' }             // 群像：同一串，哥哥滿頭汗、手發抖
    },
    mmBrother: {
      belly: { src: 'brother-belly.png' },          // 拍肚子、往左上指，3/4 朝左
      banana: { src: 'brother-banana.png' },        // 坐著吃香蕉
      peek: { src: 'brother-peek.png' }             // 蹲著抱臉頰，擔心
    },
    mmGrandpa: {
      beard: { src: 'grandpa-beard.png' },          // 扶拐杖摸鬍子笑，3/4 朝左
      hurry: { src: 'grandpa-hurry.png' },          // 拄拐杖往左快步走、一手揮
      point: { src: 'grandpa-point.png' }           // 拐杖往左上指，3/4 朝左
    }
  },
  taps: {
    mmLittle: ['hop', 'sparkle'],
    mmSister: ['hop', 'hearts'],
    mmBrother: ['wiggle', 'hearts'],
    mmGrandpa: ['nod', 'sparkle']
  },
  pages: [
    { // 1 晚上的森林：大月亮；猴子哥哥坐在大樹下吃香蕉；小猴子往右跑到井邊，妹妹跟在後面
      bg: 'bg-night-tree.jpg',
      actors: [
        { id: 'mmBrother', pose: 'banana', x: 12, y: 93, h: 32 },
        { id: 'mmSister', pose: 'follow', x: 27, y: 90, h: 30 },
        { id: 'mmLittle', pose: 'run', x: 46, y: 95, h: 34 }
      ],
      cues: [
        { l: 0, at: 1.0, fx: 'sparkle', x: 80, y: 18 },               // 「月亮好圓」
        { l: 0, at: 2.4, fx: 'sparkle', x: 80, y: 18 },               // 「好亮」
        { l: 1, at: 0.3, id: 'mmSister', anim: 'hop' },               // 「一群猴子」
        { l: 1, at: 0.6, id: 'mmLittle', anim: 'hop' },
        { l: 1, at: 1.3, id: 'mmSister', anim: 'hop' },               // 「在大樹下玩」
        { l: 1, at: 1.6, id: 'mmLittle', anim: 'wiggle' },
        { l: 2, id: 'mmBrother', anim: 'hop' },                        // 「我最愛吃香蕉了！」
        { l: 2, at: 1.0, id: 'mmBrother', anim: 'nod' },
        { l: 2, at: 1.1, fx: 'hearts', id: 'mmBrother' },
        { l: 3, at: 0.2, id: 'mmLittle', x: 51, y: 79, h: 27, dur: 1.3 },  // 「跑到井邊」
        { l: 3, at: 0.5, id: 'mmSister', x: 38, y: 86, h: 27, dur: 1.4 },
        { l: 3, at: 1.8, id: 'mmLittle', anim: 'nod' }                 // 「往下一看」
      ]
    },
    { // 2 從井邊往下看：水裡有一個圓圓的月亮；小猴子嚇一跳，妹妹和哥哥跑過來一起探頭
      bg: 'bg-well-down.jpg',
      actors: [
        { id: 'mmSister', pose: 'peek', x: 8, y: 40, h: 28, hidden: true },
        { id: 'mmLittle', pose: 'peek', x: 50, y: 40, h: 30 },
        { id: 'mmBrother', pose: 'peek', x: 92, y: 40, h: 33, hidden: true }
      ],
      cues: [
        { l: 0, id: 'mmLittle', anim: 'wiggle' },                      // 「糟糕！」
        { l: 0, at: 1.1, fx: 'sparkle', x: 49, y: 84 },               // 「月亮掉到井裡了」
        { l: 1, at: 0.1, id: 'mmSister', show: true, x: 23, dur: 0.8 },   // 「大家都跑過來看」
        { l: 1, at: 0.3, id: 'mmBrother', show: true, x: 77, dur: 0.9 },
        { l: 2, id: 'mmSister', anim: 'hop' },                         // 「真的耶！」
        { l: 2, at: 1.2, fx: 'sparkle', x: 49, y: 84 },               // 「月亮在水裡」
        { l: 3, at: 0.2, id: 'mmBrother', anim: 'wiggle' },           // 「沒有月亮」
        { l: 3, at: 1.8, id: 'mmBrother', anim: 'nod' }               // 「晚上會好黑喔」
      ]
    },
    { // 3 井邊：小猴子跳起來喊；井好深手伸不到；妹妹點頭要幫忙；哥哥拍肚子、指著伸到井上的樹枝
      bg: 'bg-well-close.jpg',
      actors: [
        { id: 'mmLittle', pose: 'cheer', x: 13, y: 94, h: 36 },
        { id: 'mmSister', pose: 'nod', x: 30, y: 97, h: 32 },
        { id: 'mmBrother', pose: 'belly', x: 82, y: 95, h: 46 }
      ],
      cues: [
        { l: 0, id: 'mmLittle', anim: 'hop' },                         // 「我們快把月亮撈上來！」
        { l: 0, at: 1.0, id: 'mmLittle', anim: 'hop' },
        { l: 1, at: 0.6, fx: 'sparkle', x: 50, y: 55 },               // 「井好深」
        { l: 1, at: 1.6, id: 'mmLittle', anim: 'wiggle' },            // 「手伸不到」
        { l: 2, id: 'mmSister', anim: 'hop' },                         // 「我也要幫忙！」
        { l: 2, at: 0.6, id: 'mmSister', anim: 'nod' },
        { l: 3, id: 'mmBrother', anim: 'nod' },                        // 「我抓樹枝」
        { l: 3, at: 0.4, fx: 'sparkle', x: 49, y: 38 },
        { l: 3, at: 1.6, id: 'mmBrother', anim: 'hop' }               // 「你們一隻拉一隻！」
      ]
    },
    { // 4 剖面圖：哥哥腳勾樹枝倒掛、抓妹妹的腳，妹妹抓小猴子的腳，一串垂到井裡，像一串香蕉
      bg: 'bg-well-cut.jpg',
      actors: [
        { id: 'mmSister', pose: 'chain', x: 56, y: 89, h: 76 }
      ],
      cues: [
        { l: 0, at: 0.9, fx: 'sparkle', x: 55, y: 16 },               // 「掛在樹枝上」
        { l: 0, at: 2.4, fx: 'sparkle', x: 55, y: 46 },               // 「抓住猴子妹妹」
        { l: 1, at: 1.2, fx: 'sparkle', x: 55, y: 70 },               // 「抓住小猴子」
        { l: 2, at: 0.5, id: 'mmSister', anim: 'wiggle' },            // 「一隻拉一隻」
        { l: 2, at: 1.6, fx: 'sparkle', x: 60, y: 30 },               // 「好像一串香蕉！」
        { l: 2, at: 1.8, fx: 'sparkle', x: 60, y: 60 },
        { l: 3, id: 'mmSister', anim: 'wiggle' },                      // 「嘻嘻」
        { l: 3, at: 1.3, fx: 'hearts', x: 60, y: 46 }                 // 「我們是猴子香蕉！」
      ]
    },
    { // 5 井底：倒掛的小猴子伸手去捧水裡的月亮，一碰到水，月亮碎成好多片；嚇得摀住臉
      bg: 'bg-well-ripple.jpg',
      actors: [
        { id: 'mmLittle', pose: 'reach', x: 50, y: 62, h: 82 }
      ],
      cues: [
        { l: 0, id: 'mmLittle', anim: 'wiggle' },                      // 「月亮，月亮」
        { l: 0, at: 1.6, id: 'mmLittle', y: 67, dur: 1.0 },           // 「我來救你了！」
        { l: 1, at: 0.6, id: 'mmLittle', y: 75, dur: 0.8 },           // 「碰到了水」
        { l: 1, at: 1.4, fx: 'spout', x: 50, y: 78 },
        { l: 2, at: 0.3, fx: 'spout', x: 50, y: 78 },                 // 「水一動」
        { l: 2, at: 0.9, fx: 'sparkle', x: 38, y: 84 },               // 「月亮碎成好多片！」
        { l: 2, at: 1.3, fx: 'sparkle', x: 62, y: 86 },
        { l: 2, at: 1.7, fx: 'sparkle', x: 50, y: 92 },
        { l: 3, id: 'mmLittle', pose: 'oops', y: 66, h: 72, dur: 0.3 },   // 「哎呀！」縮回手
        { l: 3, at: 0.1, id: 'mmLittle', anim: 'wiggle' },
        { l: 3, at: 1.4, id: 'mmLittle', anim: 'wiggle' }             // 「被我弄破了！」
      ]
    },
    { // 6 剖面圖：水不動了，月亮又變圓；妹妹睜大眼睛；最上面的哥哥滿頭大汗、手在抖
      bg: 'bg-well-cut.jpg',
      actors: [
        { id: 'mmSister', pose: 'tired', x: 56, y: 89, h: 76 }
      ],
      cues: [
        { l: 0, at: 1.8, fx: 'sparkle', x: 50, y: 93 },               // 「月亮又變圓了」
        { l: 1, at: 0.1, id: 'mmSister', anim: 'nod' },               // 「咦？」
        { l: 1, at: 1.0, fx: 'sparkle', x: 50, y: 93 },               // 「月亮又好了！」
        { l: 2, id: 'mmSister', anim: 'wiggle' },                      // 「好累喔！」（哥哥在發抖）
        { l: 2, at: 0.9, id: 'mmSister', anim: 'wiggle' },
        { l: 2, at: 1.9, id: 'mmSister', anim: 'wiggle' }             // 「我的手好痠！」
      ]
    },
    { // 7 井邊：老猴子拄拐杖快步走來、揮手叫大家上來；哥哥把弟妹拉上井邊；小猴子回頭說月亮掉了；老猴子摸鬍子笑
      bg: 'bg-well-close.jpg',
      actors: [
        { id: 'mmLittle', pose: 'pull', x: 27, y: 95, h: 46, hidden: true },
        { id: 'mmGrandpa', pose: 'hurry', x: 112, y: 96, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'mmGrandpa', x: 83, dur: 1.9 },          // 「老猴子走過來了」
        { l: 1, id: 'mmGrandpa', anim: 'hop' },                        // 「孩子們，快上來！」
        { l: 1, at: 1.5, id: 'mmLittle', show: true, anim: 'hop' },   // 哥哥把弟妹拉上來
        { l: 1, at: 2.3, id: 'mmGrandpa', anim: 'nod' },              // 「好危險！」
        { l: 2, at: 0.2, id: 'mmLittle', anim: 'wiggle' },            // 「爺爺，月亮掉到井裡了！」
        { l: 3, at: 0.3, id: 'mmGrandpa', pose: 'beard', h: 52 },     // 「摸摸鬍子」
        { l: 3, at: 1.5, id: 'mmGrandpa', anim: 'nod' },              // 「笑了」
        { l: 3, at: 1.6, fx: 'sparkle', id: 'mmGrandpa' }
      ]
    },
    { // 8 抬頭看：天上好大的月亮；三隻坐在井邊張大嘴；老猴子拐杖指月亮說井水像鏡子；大家哈哈大笑
      bg: 'bg-moon-up.jpg',
      actors: [
        { id: 'mmLittle', pose: 'look', x: 22, y: 81, h: 42 },
        { id: 'mmGrandpa', pose: 'point', x: 81, y: 96, h: 54 }
      ],
      cues: [
        { l: 0, id: 'mmGrandpa', anim: 'nod' },                        // 「傻孩子」
        { l: 0, at: 1.2, fx: 'sparkle', x: 50, y: 30 },               // 「抬頭看！」
        { l: 1, at: 0.8, fx: 'sparkle', x: 50, y: 22 },               // 「月亮一直在天上」
        { l: 1, at: 1.6, id: 'mmGrandpa', anim: 'nod' },
        { l: 1, at: 2.2, fx: 'sparkle', x: 30, y: 74 },               // 「井水像鏡子」
        { l: 1, at: 3.6, fx: 'sparkle', x: 50, y: 30 },               // 「照出了月亮」
        { l: 2, at: 0.2, id: 'mmLittle', anim: 'hop' },               // 「原來月亮沒有掉下去！」
        { l: 3, id: 'mmLittle', pose: 'laugh', anim: 'wiggle' },      // 「大家哈哈大笑」
        { l: 3, at: 0.4, id: 'mmGrandpa', anim: 'nod' },
        { l: 3, at: 1.2, id: 'mmLittle', anim: 'wiggle' },
        { l: 3, at: 2.4, fx: 'sparkle', x: 50, y: 30 }                // 「一起看著天上的月亮」
      ]
    }
  ]
});
