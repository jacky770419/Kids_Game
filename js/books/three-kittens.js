/* 三隻小貓的手套：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 three-kittens-script.js。
   四個角色都是這本自己畫的：小桃（tkCoco，白底橘花斑、紅蝴蝶結、紅手套）、小虎（tkOllie，橘色條紋、藍手套）、
   小咪（tkPip，最小、全身白、黑耳尖、黃手套）、貓媽媽（tkMama，灰色、白圍裙）。角色 id 一律 tk 開頭。
   大小（站姿 h）：小桃 36（含蝴蝶結）、小虎 34、小咪 30、貓媽媽 54。
   合在一起的圖算「那一段誰說話」的姿勢，說話時亮的才是畫面上那一群：kits-bare（第 2 頁小咪哭）、kits-eat（第 6 頁小咪「好黏」）、
   kits-proud（第 8 頁小咪）算小咪的姿勢；kits-call、coco-found（第 4 頁小桃喊、找到）、wash-duo（第 7 頁小桃「我們自己洗」）
   算小桃的姿勢；mama-comfort（媽媽蹲著摸小咪頭，連小咪、小虎）算媽媽的姿勢；kits-play（第 1 頁，沒有小貓說話）另外一個 tkKits。
   方向：kits-play／bare／call 朝右；kits-proud 朝左；mama-surprise／comfort 朝左；mama-wow 朝右；coco-idea／laugh 往左指；
   ollie-dash／found／hang 朝右；ollie-scrub 朝左；pip-run 往左跑；wash-duo 朝右。
   背景：bg-yard 窗戶 x 17–44、白窗台 x 20–40、y 56–60（mama-window 的下緣就是一段窗台，疊在背景窗台上）；葉子堆 x 49–77、y 54–71；
   bg-kitchen 門在左（x 0–16）、地板 y 55 以下、餐桌 x 62–100；bg-pots 花盆在左（x 0–55、y 35–68）；
   bg-backdoor 後門 x 19–43、石板地 y 62 以下、晒衣繩遠遠在右後；bg-line 門在左（x 6–27）、手套晒在 x 40–90、y 30–48。
   小咪的黃手套掛在尾巴尖（第 2～5 頁的圖都畫了），第 5 頁「在妳的尾巴上啦」在尾巴尖冒星星。 */
StoryData.addBook('three-kittens', {
  color: '#FFB27A',
  cover: { bg: 'bg-yard.jpg', actor: 'tkKits', pose: 'play' },
  voices: {
    '小桃': { actor: 'tkCoco', color: '#FF8F8F' },
    '小虎': { actor: 'tkOllie', color: '#7FB2F0' },
    '小咪': { actor: 'tkPip', color: '#FFD966' },
    '貓媽媽': { actor: 'tkMama', color: '#B9B4D6' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉，單獨一隻、臉清楚的放第一個
    tkCoco: {
      idea: { src: 'coco-idea.png' },                  // 眼睛閃星星，往左指（沒戴手套）
      laugh: { src: 'coco-laugh.png' },                // 戴紅手套往左指、捂肚子大笑
      call: { src: 'kits-call.png' },                  // 三隻並排雙手圍嘴喊，朝右（小咪尾巴掛黃手套）
      found: { src: 'coco-found.png' },                // 小桃跳起來舉紅手套，旁邊小虎小咪拍手
      wash: { src: 'wash-duo.png' }                    // 小桃和小咪彎腰往右下搓（右邊小咪的手要被木盆擋住）
    },
    tkOllie: {
      found: { src: 'ollie-found.png' },               // 插腰、右手舉藍手套，朝右
      dash: { src: 'ollie-dash.png' },                 // 往右衝、雙手舉高（沒戴手套）
      scrub: { src: 'ollie-scrub.png' },               // 抓藍手套搓泡泡，朝左
      hang: { src: 'ollie-hang.png' }                  // 舉著滴水的藍手套往右跑
    },
    tkPip: {
      run: { src: 'pip-run.png' },                     // 往左跑、回頭哭，尾巴尖掛黃手套
      bare: { src: 'kits-bare.png' },                  // 三隻低頭看光光的手，朝右
      eat: { src: 'kits-eat.png' },                    // 三隻戴手套吃派、手套沾滿草莓醬
      proud: { src: 'kits-proud.png' }                 // 三隻插腰得意，朝左
    },
    tkMama: {
      wow: { src: 'mama-wow.png' },                    // 雙手合在胸前驚喜，朝右
      window: { src: 'mama-window.png' },              // 上半身＋一段白窗台，往右招手
      surprise: { src: 'mama-surprise.png' },          // 彎腰往左下看、摸臉頰
      comfort: { src: 'mama-comfort.png' }             // 蹲著摸小咪的頭（連小咪、小虎），朝左
    },
    tkKits: { play: { src: 'kits-play.png' } },        // 三隻戴手套玩落葉
    tkLeaves: { peek: { src: 'leaf-peek.png' } },      // 一小堆葉子露出紅手套的一角
    tkTub: { tub: { src: 'tub.png' } }                 // 凳子上的小木盆＋肥皂泡
  },
  taps: {
    tkCoco: ['hop', 'hearts'],
    tkOllie: ['hop', 'sparkle'],
    tkPip: ['wiggle', 'hearts'],
    tkMama: ['nod', 'hearts'],
    tkKits: ['hop', 'sparkle'],
    tkLeaves: ['wiggle', 'sparkle'],
    tkTub: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 秋天的院子：貓媽媽在窗口探頭；三隻小貓戴著紅藍黃手套在葉子堆前面玩
      bg: 'bg-yard.jpg',
      actors: [
        { id: 'tkMama', pose: 'window', x: 31.5, y: 61.5, h: 31 },
        { id: 'tkKits', pose: 'play', x: 62, y: 96, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.4, fx: 'sparkle', x: 29, y: 42 },               // 「貓媽媽在烤派」窗裡的烤箱
        { l: 0, at: 2.0, fx: 'hearts', x: 30, y: 30 },                // 「屋子裡好香」
        { l: 1, at: 0.4, id: 'tkKits', anim: 'hop' },                  // 「三隻小貓在院子裡玩」
        { l: 1, at: 1.6, id: 'tkKits', anim: 'wiggle' },
        { l: 2, at: 0.6, fx: 'sparkle', x: 52, y: 62 },               // 「小桃戴紅手套」
        { l: 2, at: 2.2, fx: 'sparkle', x: 62, y: 56 },               // 「小虎戴藍手套」
        { l: 2, at: 4.0, fx: 'sparkle', x: 72, y: 70 },               // 「小咪戴黃手套」
        { l: 3, id: 'tkMama', anim: 'nod' },                           // 「派烤好了，進來吃吧！」
        { l: 3, at: 1.2, id: 'tkKits', anim: 'hop' }
      ]
    },
    { // 2 廚房：小虎第一個從左邊門口衝進來；貓媽媽彎腰一看，三隻小貓低頭看光光的手；小咪的黃手套其實掛在尾巴上
      bg: 'bg-kitchen.jpg',
      actors: [
        { id: 'tkOllie', pose: 'dash', x: 4, y: 90, h: 33 },
        { id: 'tkPip', pose: 'bare', x: 34, y: 97, h: 40, hidden: true },
        { id: 'tkMama', pose: 'surprise', x: 75, y: 97, h: 56 }
      ],
      cues: [
        { l: 0, id: 'tkOllie', x: 36, y: 96, h: 37, dur: 1.2 },      // 「我來，我來！我第一個！」衝進來
        { l: 0, at: 1.3, id: 'tkOllie', anim: 'hop' },
        { l: 1, id: 'tkMama', anim: 'wiggle' },                        // 「咦？你們的手套呢？」
        { l: 1, at: 0.6, id: 'tkOllie', hide: true },                  // 另外兩隻也進來了
        { l: 1, at: 0.6, id: 'tkPip', show: true },
        { l: 2, id: 'tkPip', anim: 'nod' },                            // 「低頭一看」
        { l: 2, at: 1.2, fx: 'puff', x: 30, y: 72 },                   // 「手上什麼都沒有」
        { l: 3, id: 'tkPip', anim: 'wiggle' },                         // 「喵，我們的手套不見了！」
        { l: 3, at: 1.4, id: 'tkPip', anim: 'wiggle' }
      ]
    },
    { // 3 廚房：貓媽媽蹲下來摸小咪的頭（小虎在旁邊）；小桃眼睛一亮，往左邊門口一指
      bg: 'bg-kitchen.jpg',
      actors: [
        { id: 'tkCoco', pose: 'idea', x: 25, y: 96, h: 38 },
        { id: 'tkMama', pose: 'comfort', x: 66, y: 97, h: 56 }
      ],
      cues: [
        { l: 0, id: 'tkMama', anim: 'nod' },                           // 「別難過」
        { l: 0, at: 1.2, fx: 'hearts', x: 66, y: 50 },                // 「派會等你們」
        { l: 1, at: 0.4, id: 'tkMama', anim: 'nod' },                  // 「想一想，剛才去哪裡玩？」
        { l: 1, at: 1.6, fx: 'sparkle', x: 52, y: 76 },               // 小咪尾巴上的黃手套（伏筆）
        { l: 2, id: 'tkCoco', anim: 'hop' },                           // 「我知道！」
        { l: 2, at: 0.2, fx: 'sparkle', id: 'tkCoco' },
        { l: 2, at: 0.9, id: 'tkCoco', x: 18, dur: 0.6 }              // 「跟我來！」往門口
      ]
    },
    { // 4 院子：三隻小貓雙手圍著嘴喊；葉子堆裡露出一點紅色；小桃撲過去拉出紅手套高高舉起
      bg: 'bg-yard.jpg',
      actors: [
        { id: 'tkCoco', pose: 'call', x: 26, y: 95, h: 37 },
        { id: 'tkLeaves', pose: 'peek', x: 64, y: 77, h: 15, loop: 'still' }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'tkCoco', x: 32, dur: 1.2 },             // 「他們一邊找一邊喊」
        { l: 1, id: 'tkCoco', anim: 'hop' },                           // 「手套，手套，在哪裡？」
        { l: 1, at: 1.4, id: 'tkCoco', anim: 'hop' },
        { l: 2, at: 0.6, id: 'tkLeaves', anim: 'wiggle' },             // 「樹葉堆裡」
        { l: 2, at: 1.2, fx: 'sparkle', x: 65, y: 66 },               // 「有一點紅色」
        { l: 3, id: 'tkLeaves', hide: true },                          // 「找到了！我的紅手套！」
        { l: 3, id: 'tkCoco', pose: 'found', x: 60, y: 96, h: 56, dur: 0.3 },
        { l: 3, at: 0.3, id: 'tkCoco', anim: 'hop' },
        { l: 3, at: 0.4, fx: 'sparkle', x: 60, y: 46 },
        { l: 3, at: 1.4, fx: 'hearts', id: 'tkCoco' }
      ]
    },
    { // 5 院子花盆那一角：小虎從花盆後面找到藍手套；小咪急得繞圈跑，黃手套一直掛在尾巴上；小桃從右邊來指著笑
      bg: 'bg-pots.jpg',
      actors: [
        { id: 'tkOllie', pose: 'dash', flip: true, x: 44, y: 93, h: 35 },
        { id: 'tkPip', pose: 'run', x: 114, y: 95, h: 38 },
        { id: 'tkCoco', pose: 'laugh', x: 112, y: 95, h: 36 }
      ],
      cues: [
        { l: 0, id: 'tkOllie', x: 30, y: 91, dur: 1.4 },               // 「我來，我來！」往花盆跑
        { l: 0, at: 1.6, id: 'tkOllie', anim: 'wiggle' },              // 「手套，手套，在哪裡？」
        { l: 1, id: 'tkOllie', pose: 'found', flip: false, x: 24, y: 92, h: 37, anim: 'hop', dur: 0.3 },  // 「找到了！」
        { l: 1, at: 0.4, fx: 'sparkle', x: 31, y: 64 },
        { l: 1, at: 1.6, id: 'tkOllie', anim: 'nod' },                 // 「藍手套在花盆後面！」
        { l: 2, id: 'tkPip', x: 58, dur: 1.4 },                        // 「喵，等我一下！我的黃手套呢？」
        { l: 2, at: 2.0, id: 'tkPip', anim: 'wiggle' },
        { l: 3, id: 'tkPip', x: 46, y: 89, h: 34, dur: 0.8 },         // 「小咪繞著院子跑」
        { l: 3, at: 0.8, id: 'tkPip', flip: true },
        { l: 3, at: 0.8, id: 'tkPip', x: 64, y: 87, h: 33, dur: 0.9 },
        { l: 3, at: 1.7, id: 'tkPip', flip: false },
        { l: 3, at: 1.7, id: 'tkPip', x: 54, y: 96, h: 38, dur: 0.8 },  // 「尾巴也跟著跑」
        { l: 3, at: 2.0, id: 'tkCoco', x: 84, dur: 0.9 },              // 小桃從右邊走過來
        { l: 4, id: 'tkCoco', anim: 'hop' },                           // 「小咪，在妳的尾巴上啦！」
        { l: 4, at: 0.9, fx: 'sparkle', x: 62, y: 71 },               // 尾巴尖的黃手套
        { l: 4, at: 1.2, id: 'tkPip', anim: 'hop' },
        { l: 4, at: 1.6, id: 'tkCoco', anim: 'wiggle' }
      ]
    },
    { // 6 廚房（派切開了）：三隻戴著手套搶著吃派，吃得滿嘴；三雙手套都沾滿草莓醬，小咪一臉糟糕
      bg: 'bg-kitchen-pie.jpg',
      actors: [
        { id: 'tkPip', pose: 'eat', x: 42, y: 97, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'tkPip', anim: 'nod' },                   // 「他們急著吃派」
        { l: 0, at: 1.8, fx: 'sparkle', x: 18, y: 72 },               // 「忘了脫手套」
        { l: 1, id: 'tkPip', anim: 'hop' },                            // 小虎「我來，我來！我要第一塊！」
        { l: 1, at: 1.2, fx: 'sparkle', x: 49, y: 56 },
        { l: 2, at: 0.6, fx: 'spout', x: 20, y: 74 },                  // 「手套都沾滿了草莓醬」
        { l: 2, at: 1.0, fx: 'spout', x: 60, y: 76 },
        { l: 3, id: 'tkPip', anim: 'wiggle' },                         // 「喵，糟糕，手套好黏！」
        { l: 3, at: 1.4, id: 'tkPip', anim: 'wiggle' }
      ]
    },
    { // 7 後門外的石板地：小桃和小咪在小木盆裡搓手套、小虎在另一邊搓泡泡；小虎舉著洗好的藍手套跑去晒衣繩
      bg: 'bg-backdoor.jpg',
      actors: [
        { id: 'tkCoco', pose: 'wash', x: 28, y: 88, h: 40 },
        { id: 'tkTub', pose: 'tub', x: 45, y: 93, h: 30, loop: 'still' },
        { id: 'tkOllie', pose: 'scrub', x: 62, y: 90, h: 37 }
      ],
      cues: [
        { l: 0, id: 'tkCoco', anim: 'hop' },                           // 「別怕，我們自己洗！跟我來！」
        { l: 1, id: 'tkCoco', anim: 'wiggle' },                        // 「在小木盆裡，搓呀搓」
        { l: 1, at: 0.4, id: 'tkOllie', anim: 'wiggle' },
        { l: 1, at: 1.4, id: 'tkTub', anim: 'wiggle' },
        { l: 1, at: 1.6, id: 'tkCoco', anim: 'wiggle' },
        { l: 2, fx: 'sparkle', x: 45, y: 56 },                         // 「肥皂泡飛起來」
        { l: 2, at: 0.6, fx: 'sparkle', x: 54, y: 48 },
        { l: 2, at: 1.2, fx: 'sparkle', x: 38, y: 46 },
        { l: 2, at: 2.0, fx: 'sparkle', id: 'tkOllie' },               // 「手套變乾淨了」
        { l: 3, id: 'tkOllie', pose: 'hang', anim: 'hop' },            // 「我來，我來！我來晾！」
        { l: 3, at: 0.5, id: 'tkOllie', x: 82, y: 82, h: 30, dur: 1.2 }
      ]
    },
    { // 8 晒衣繩下：紅藍黃三雙手套排成一排；貓媽媽從門口出來，雙手合起來好驚喜；三隻小貓插腰好得意
      bg: 'bg-line.jpg',
      actors: [
        { id: 'tkMama', pose: 'wow', x: 18, y: 82, h: 44, hidden: true },
        { id: 'tkPip', pose: 'proud', x: 68, y: 96, h: 40 }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'sparkle', x: 45, y: 34 },               // 「三雙手套」
        { l: 0, at: 1.2, fx: 'sparkle', x: 62, y: 34 },
        { l: 0, at: 1.8, fx: 'sparkle', x: 80, y: 34 },               // 「排成一排掛在繩子上」
        { l: 0, at: 2.4, id: 'tkMama', show: true },                   // 貓媽媽從門口走出來
        { l: 0, at: 2.5, id: 'tkMama', x: 24, y: 95, h: 54, dur: 1.0 },
        { l: 1, id: 'tkMama', anim: 'hop' },                           // 「哇，誰洗的？好乾淨！」
        { l: 1, at: 1.6, fx: 'sparkle', x: 62, y: 34 },
        { l: 2, id: 'tkPip', anim: 'hop' },                            // 「喵，是我們自己洗的！」
        { l: 3, id: 'tkMama', anim: 'nod' },                           // 「你們真棒！」
        { l: 3, at: 0.4, fx: 'hearts', x: 46, y: 50 },
        { l: 3, at: 1.8, id: 'tkPip', anim: 'hop' }                    // 「等手套乾了，再出去玩！」
      ]
    }
  ]
});
