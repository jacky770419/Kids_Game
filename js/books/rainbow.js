/* 彩虹從哪裡來：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 rainbow-script.js。
   兩個角色：小晴（rbQing）、爸爸（rbDad）。兩條長影子（rbShadow，大人的在上、小孩的在下，左端是腳）算一個道具，
   第 6、8 頁壓在兩人腳下往右倒。引擎不能調透明，影子是不透明的深灰藍；前後靠 y 排（y 大的在前），
   所以影子的 y 介於爸爸和小晴之間：爸爸站後面（影子蓋過他腳邊右側的一點點）、小晴站前面（蓋住影子左端）。
   方向：小晴 window／wow／count／squint／tug／clap／proud 朝右（wow、count 往右上指，tug 手往右伸像拉袖子），
   listen 其實是往右下看（圖跟 plan 寫的相反，要面向左邊的爸爸就 flip），shade 手遮額頭、眼睛往右看（第 6 頁翻成往左回頭看太陽）；
   爸爸 smile 朝右、squat 蹲著右手往右上指、左手大拇指往後；explain 豎一根手指；seven 正面比七；
   both 正面兩手往左右指；hose 3/4 朝左舉水管；spray 朝右噴水霧（圖右半是水霧和小彩虹，人在圖的左邊約 0.2 處）。
   背景：bg-window 窗戶 x 32–98、y 3–57，地板 y 65 以下，左邊沙發 x 0–23、盆栽 x 20–33；窗裡的太陽 x 36–42、y 6–14；
   bg-yard-rainbow 彩虹從 x 27、y 50 往右上彎（頂在右上、被頁點蓋住一點），水窪 x 18–36、y 88–96，水龍頭和水管 x 85–97、y 63–82；
   bg-yard-drops 有笑臉的雨滴 x 72–96、y 18–42，左上斜斜的光，水龍頭和水管 x 74–92、y 58–85；
   bg-diagram 白光從左上進大雨滴（x 56–90、y 3–56），七條光從 (60,47) 往左下散開，尾端 x 8–20、y 70–96；
   bg-yard-side 太陽 x 10–20、y 42–55，彩虹 x 63–92、y 25–55，草地 y 70 以下；bg-yard-fade 彩虹淡到幾乎看不見（x 40–75、y 10–25），
   水龍頭 x 86–96、y 70–92，地上的水管 x 77–92、y 85–97；bg-yard-late 太陽 x 6–15、y 50–62，右邊天空乾淨。 */
StoryData.addBook('rainbow', {
  color: '#8CC8F5',
  cover: { bg: 'bg-yard-rainbow.jpg', actor: 'rbQing', pose: 'wow' },
  voices: {
    '小晴': { actor: 'rbQing', color: '#FFD45C' },
    '爸爸': { actor: 'rbDad', color: '#7CC67A' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    rbQing: {
      window: { src: 'qing-window.png' },            // 踮腳、雙手往前搭（像趴窗台），往右上看
      wow: { src: 'qing-wow.png' },                  // 往右上指
      listen: { src: 'qing-listen.png' },            // 往右下看、雙手握著
      squint: { src: 'qing-squint.png' },            // 往右上看、瞇眼張嘴
      count: { src: 'qing-count.png' },              // 一根手指往右上指
      shade: { src: 'qing-shade.png' },              // 手遮額頭，眼睛往右
      tug: { src: 'qing-tug.png' },                  // 往右上看、嘟嘴，手往右伸
      clap: { src: 'qing-clap.png' },                // 跳起來拍手（雙腳離地）
      proud: { src: 'qing-proud.png' }               // 插腰比讚、眨眼
    },
    rbDad: {
      smile: { src: 'dad-smile.png' },
      squat: { src: 'dad-squat-point.png' },
      explain: { src: 'dad-explain.png' },
      seven: { src: 'dad-seven.png' },
      both: { src: 'dad-both-point.png' },
      hose: { src: 'dad-hose.png' },
      spray: { src: 'dad-spray.png' }                // 連水霧，很寬
    },
    rbShadow: {
      long: { src: 'shadows-long.png' }              // 大人的影子在上、小孩的在下，左端是腳
    }
  },
  taps: {
    rbQing: ['hop', 'hearts'],
    rbDad: ['nod', 'hearts'],
    rbShadow: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 客廳窗邊：雨停了，太陽出來；小晴穿好雨衣雨鞋趴在窗前，爸爸站左邊
      bg: 'bg-window.jpg',
      actors: [
        { id: 'rbDad', pose: 'smile', x: 36, y: 94, h: 64 },
        { id: 'rbQing', pose: 'window', x: 64, y: 96, h: 50 }
      ],
      cues: [
        { l: 0, at: 2.2, id: 'rbQing', anim: 'wiggle' },              // 「終於停了」
        { l: 0, at: 2.4, fx: 'spout', x: 74, y: 22 },                 // 樹葉上的水珠
        { l: 1, at: 0.9, fx: 'sparkle', x: 40, y: 14 },               // 「跑出來了」
        { l: 1, at: 1.1, id: 'rbQing', anim: 'hop' },
        { l: 2, id: 'rbQing', flip: true, anim: 'hop' },              // 「爸爸，」轉頭找爸爸
        { l: 2, at: 0.4, id: 'rbDad', anim: 'nod' },
        { l: 2, at: 1.0, id: 'rbQing', anim: 'hop' },                 // 「去外面玩！」
        { l: 2, at: 1.2, fx: 'hearts', id: 'rbQing' }
      ]
    },
    { // 2 院子：小晴跑出門，看到好大的彩虹，指著大叫；回頭問爸爸
      bg: 'bg-yard-rainbow.jpg',
      actors: [
        { id: 'rbDad', pose: 'smile', x: 20, y: 84, h: 56 },
        { id: 'rbQing', pose: 'window', x: -14, y: 95, h: 48 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'rbQing', x: 46, dur: 1.2 },             // 「跑出門」
        { l: 0, at: 1.6, id: 'rbQing', pose: 'wow', anim: 'hop' },    // 「看到一道好大的彩虹」
        { l: 0, at: 2.8, fx: 'sparkle', x: 46, y: 26 },
        { l: 1, id: 'rbQing', anim: 'hop' },                           // 「哇！」
        { l: 1, at: 0.9, fx: 'sparkle', x: 62, y: 16 },               // 「是彩虹！」
        { l: 1, at: 1.0, id: 'rbQing', anim: 'hop' },
        { l: 2, id: 'rbQing', pose: 'listen', flip: true, anim: 'nod' },  // 「爸爸，」轉向爸爸
        { l: 2, at: 0.4, id: 'rbDad', anim: 'nod' },
        { l: 2, at: 1.6, id: 'rbQing', anim: 'wiggle' }               // 「從哪裡來的呀？」
      ]
    },
    { // 3 院子：爸爸蹲下來，一手指後面的陽光、一手指遠方的雨；那邊天上好多有笑臉的小雨滴
      bg: 'bg-yard-drops.jpg',
      actors: [
        { id: 'rbDad', pose: 'squat', x: 30, y: 94, h: 44 },
        { id: 'rbQing', pose: 'listen', flip: true, x: 58, y: 95, h: 46 }
      ],
      cues: [
        { l: 0, id: 'rbDad', anim: 'nod' },                            // 「彩虹要有兩個好朋友」
        { l: 0, at: 1.3, id: 'rbQing', anim: 'nod' },
        { l: 1, at: 0.1, fx: 'sparkle', x: 16, y: 18 },               // 「一個是陽光」
        { l: 1, at: 0.2, id: 'rbDad', anim: 'nod' },
        { l: 1, at: 1.3, fx: 'sparkle', x: 82, y: 32 },               // 「一個是小水滴」
        { l: 1, at: 1.4, id: 'rbDad', anim: 'hop' },
        { l: 2, id: 'rbQing', flip: false },                           // 「那邊的天上」轉頭看
        { l: 2, at: 0.3, id: 'rbQing', anim: 'nod' },
        { l: 2, at: 2.3, fx: 'spout', x: 80, y: 30 },                 // 「有好多小雨滴」
        { l: 2, at: 2.8, id: 'rbQing', anim: 'hop' },
        { l: 2, at: 3.0, fx: 'spout', x: 90, y: 34 }
      ]
    },
    { // 4 說明圖：白色的陽光照進大雨滴，碰一下折回來，分成七條彩色的光照進小晴的眼睛；爸爸在右下角解說
      bg: 'bg-diagram.jpg',
      actors: [
        { id: 'rbQing', pose: 'squint', x: 13, y: 101, h: 46 },
        { id: 'rbDad', pose: 'explain', x: 89, y: 99, h: 32 }
      ],
      cues: [
        { l: 0, id: 'rbDad', anim: 'nod' },                            // 「陽光」
        { l: 0, at: 0.3, fx: 'sparkle', x: 30, y: 14 },
        { l: 0, at: 1.2, fx: 'sparkle', x: 46, y: 18 },               // 「是白色的」
        { l: 1, id: 'rbDad', anim: 'hop' },                            // 「可是裡面」
        { l: 1, at: 1.0, fx: 'sparkle', x: 72, y: 30 },               // 「有好多顏色喔！」
        { l: 1, at: 1.2, id: 'rbQing', anim: 'wiggle' },
        { l: 2, at: 0.4, fx: 'sparkle', x: 58, y: 20 },               // 「照進小雨滴」
        { l: 2, at: 2.1, fx: 'sparkle', x: 50, y: 56 },               // 「顏色就分開了」
        { l: 2, at: 2.3, id: 'rbQing', anim: 'nod' },
        { l: 3, at: 1.0, fx: 'sparkle', x: 86, y: 26 },               // 「碰一下」
        { l: 3, at: 1.8, fx: 'sparkle', x: 66, y: 40 },               // 「又跑回來」
        { l: 3, at: 2.7, fx: 'sparkle', x: 28, y: 68 },               // 「跑進我們的眼睛」
        { l: 3, at: 3.3, id: 'rbQing', anim: 'hop' },
        { l: 3, at: 3.4, fx: 'sparkle', id: 'rbQing' }
      ]
    },
    { // 5 院子：一起念彩虹的顏色，小晴一個顏色接一個顏色指；爸爸比七
      bg: 'bg-yard-rainbow.jpg',
      actors: [
        { id: 'rbDad', pose: 'seven', x: 22, y: 86, h: 58 },
        { id: 'rbQing', pose: 'count', x: 48, y: 96, h: 48 }
      ],
      cues: [
        { l: 0, id: 'rbDad', anim: 'hop' },                            // 「我們一起來念」
        { l: 0, at: 1.4, fx: 'sparkle', x: 50, y: 22 },               // 「彩虹的顏色！」
        { l: 1, id: 'rbQing', anim: 'nod' },                           // 「紅色」
        { l: 1, at: 0.1, fx: 'sparkle', x: 31, y: 42 },
        { l: 1, at: 0.9, id: 'rbQing', anim: 'nod' },                 // 「橘色」
        { l: 1, at: 1.0, fx: 'sparkle', x: 38, y: 32 },
        { l: 1, at: 1.8, id: 'rbQing', anim: 'nod' },                 // 「黃色」
        { l: 1, at: 1.9, fx: 'sparkle', x: 46, y: 24 },
        { l: 1, at: 2.7, id: 'rbQing', anim: 'nod' },                 // 「綠色」
        { l: 1, at: 2.8, fx: 'sparkle', x: 56, y: 18 },
        { l: 2, id: 'rbQing', anim: 'nod' },                           // 「藍色、深藍色」
        { l: 2, at: 0.1, fx: 'sparkle', x: 68, y: 16 },
        { l: 2, at: 0.5, fx: 'sparkle', x: 79, y: 18 },
        { l: 2, at: 1.1, id: 'rbQing', anim: 'hop' },                 // 「紫色！」
        { l: 2, at: 1.2, fx: 'sparkle', x: 90, y: 22 },
        { l: 3, id: 'rbDad', anim: 'hop' },                            // 「對！」
        { l: 3, at: 1.4, id: 'rbDad', anim: 'nod' },                  // 「七種顏色」
        { l: 3, at: 1.5, fx: 'sparkle', id: 'rbDad' },
        { l: 3, at: 1.8, id: 'rbQing', anim: 'hop' }
      ]
    },
    { // 6 側面寬景：小晴回頭一看，太陽在後面（左）；爸爸一手指太陽一手指彩虹；兩人的影子往右倒
      bg: 'bg-yard-side.jpg',
      actors: [
        { id: 'rbDad', pose: 'both', x: 33, y: 76, h: 56 },
        { id: 'rbShadow', pose: 'long', x: 61.5, y: 91.5, h: 24, loop: 'still' },
        { id: 'rbQing', pose: 'count', x: 44, y: 93, h: 42 }
      ],
      cues: [
        { l: 0, at: 0.5, id: 'rbQing', pose: 'shade', flip: true, anim: 'nod' },  // 「回頭一看」
        { l: 0, at: 1.7, fx: 'sparkle', x: 15, y: 46 },               // 「太陽在她的後面」
        { l: 1, id: 'rbDad', anim: 'nod' },                            // 「要看彩虹」
        { l: 1, at: 0.3, fx: 'sparkle', x: 78, y: 36 },
        { l: 1, at: 1.3, fx: 'sparkle', x: 15, y: 46 },               // 「太陽要在你的後面」
        { l: 1, at: 2.5, id: 'rbShadow', anim: 'wiggle' },
        { l: 2, id: 'rbQing', anim: 'nod' },                           // 「太陽在後面」
        { l: 2, at: 1.5, id: 'rbQing', pose: 'count', flip: false, anim: 'hop' },  // 「彩虹在前面！」
        { l: 2, at: 1.7, fx: 'sparkle', x: 78, y: 36 }
      ]
    },
    { // 7 院子：雨停了，彩虹淡掉不見；小晴捨不得、拉拉爸爸的袖子；爸爸笑著拿起水管
      bg: 'bg-yard-fade.jpg',
      actors: [
        { id: 'rbQing', pose: 'tug', x: 48, y: 96, h: 48 },
        { id: 'rbDad', pose: 'smile', flip: true, x: 72, y: 92, h: 62 }
      ],
      cues: [
        { l: 0, at: 1.8, fx: 'sparkle', x: 58, y: 18 },               // 「雨停了」
        { l: 0, at: 3.3, id: 'rbQing', anim: 'nod' },                 // 「彩虹也不見了」
        { l: 1, id: 'rbQing', anim: 'wiggle' },                        // 「爸爸，」拉拉袖子
        { l: 1, at: 0.5, id: 'rbDad', anim: 'nod' },
        { l: 1, at: 1.7, id: 'rbQing', anim: 'hop' },                 // 「自己做彩虹嗎？」
        { l: 2, id: 'rbDad', anim: 'hop' },                            // 「可以呀！」
        { l: 2, at: 1.0, id: 'rbDad', pose: 'hose', flip: false, anim: 'nod' },  // 「我們用水管」
        { l: 2, at: 1.2, fx: 'sparkle', x: 66, y: 34 },
        { l: 2, at: 2.0, id: 'rbQing', anim: 'hop' }                  // 「試試看」
      ]
    },
    { // 8 側面寬景：太陽在後面，爸爸往前噴水霧，出現小彩虹；小晴跳起來拍手，再得意地比讚
      bg: 'bg-yard-late.jpg',
      actors: [
        { id: 'rbDad', pose: 'hose', flip: true, x: 24, y: 78, h: 60 },
        { id: 'rbShadow', pose: 'long', x: 54, y: 92.5, h: 24, loop: 'still' },
        { id: 'rbQing', pose: 'count', x: 36, y: 94, h: 42 }
      ],
      cues: [
        { l: 0, at: 0.3, fx: 'sparkle', x: 10, y: 54 },               // 「太陽在後面」
        { l: 0, at: 1.4, id: 'rbDad', anim: 'nod' },                  // 「爸爸把水」
        { l: 0, at: 2.3, id: 'rbDad', pose: 'spray', flip: false, x: 39, h: 62, dur: 0.01 },  // 「噴向前面」
        { l: 0, at: 2.4, fx: 'spout', x: 62, y: 40 },
        { l: 1, at: 0.7, fx: 'spout', x: 66, y: 44 },                 // 「小水滴」
        { l: 1, at: 1.6, fx: 'sparkle', x: 62, y: 42 },               // 「出現一道小彩虹！」
        { l: 1, at: 1.8, id: 'rbQing', pose: 'clap', anim: 'hop' },
        { l: 2, id: 'rbQing', anim: 'hop' },                           // 「我們做出彩虹了！」
        { l: 2, at: 0.6, fx: 'hearts', id: 'rbQing' },
        { l: 2, at: 0.8, id: 'rbDad', anim: 'nod' },
        { l: 3, id: 'rbQing', pose: 'proud', anim: 'nod' },           // 「陽光加上小水滴，」
        { l: 3, at: 1.8, id: 'rbQing', anim: 'hop' },                 // 「就是彩虹！」
        { l: 3, at: 2.0, fx: 'sparkle', x: 62, y: 42 }
      ]
    }
  ]
});
