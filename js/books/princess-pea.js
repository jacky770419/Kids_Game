/* 豌豆公主：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 princess-pea-script.js。
   合在一起的圖：pair-walk-away（王子扶著公主的背影）、prince-princess-hands（手牽手，王子在左、公主戴小金冠）
   都算王子的姿勢（ppPrince walk／hands），所以第 8 頁公主說話時亮的是這張合照（王子這個角色）。
   床墊層數畫在背景裡：bg-room-5 床上五層（由下往上紅橘黃綠藍）、bg-room-10／night 十層（再加紫粉白咖啡金），
   數的時候在那一層冒星光。每層的 y（中心）：紅 66、橘 62、黃 58、綠 54、藍 48；紫 47、粉 42、白 37.5、咖啡 32、金 26.5（bg-room-10）。
   方向：王子 think 往右上看、open 往右招手、laugh 抬頭大笑、milk 朝左倒牛奶（椅子在右）；
   公主 wet 朝左、bed 頭在左、yawn 朝右（椅子在左）；王后 pat 往左伸手、peek／pea-place 往右、count 左手舉高、
   ladder 往右伸手（梯子連在圖裡）、lean 朝右（椅子在左）、pea-up 往右上舉豌豆；僕人抬床墊往左走。
   背景：bg-hall 台階 x 12–88、最下一級前緣 y 63，寶座 x 54–66；bg-gate-rain 門口 x 22–50、門檻台階頂 y 70，右邊雨夜 x 70 起；
   客房（bg-room-*）左邊門口 x 2–20、地板 y 68 起，床架 x 30–70、腳 y 76～80；bg-room-morning 玻璃盒在窗下小桌 x 47–56、y 45–52；
   bg-dining 長桌 x 2–98、桌面 y 57，三個人坐在桌子前面。 */
StoryData.addBook('princess-pea', {
  color: '#8CC96B',
  cover: { bg: 'bg-room-10.jpg', actor: 'ppPrince', pose: 'hands' },
  voices: {
    '王子': { actor: 'ppPrince', color: '#6E9BE0' },
    '王后': { actor: 'ppQueen', color: '#F28B82' },
    '公主': { actor: 'ppPrincess', color: '#8FD3F0' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    ppPrince: {
      open: { src: 'prince-open.png' },
      think: { src: 'prince-think.png' },            // 坐著托下巴
      laugh: { src: 'prince-laugh.png' },
      milk: { src: 'prince-milk.png' },              // 坐椅子倒牛奶（椅子在圖裡）
      walk: { src: 'pair-walk-away.png' },           // 王子和公主的背影
      hands: { src: 'prince-princess-hands.png' }    // 手牽手（王子在左）
    },
    ppPrincess: {
      wet: { src: 'princess-wet.png' },
      bed: { src: 'princess-bed.png' },              // 側躺抱枕頭（很扁）
      yawn: { src: 'princess-yawn.png' }             // 坐椅子打哈欠（椅子在圖裡）
    },
    ppQueen: {
      pat: { src: 'queen-pat.png' },
      peek: { src: 'queen-peek.png' },
      place: { src: 'queen-pea-place.png' },
      count: { src: 'queen-count.png' },
      ladder: { src: 'queen-ladder.png' },
      lean: { src: 'queen-lean.png' },
      up: { src: 'queen-pea-up.png' }
    },
    ppServants: { carry: { src: 'servants-carry.png' } },
    ppBox: { box: { src: 'pea-box.png' } }
  },
  taps: {
    ppPrince: ['hop', 'hearts'],
    ppPrincess: ['hop', 'hearts'],
    ppQueen: ['wiggle', 'sparkle'],
    ppServants: ['hop', 'notes'],
    ppBox: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 城堡大廳：王子坐在台階上托著下巴想事情；王后走過來拍拍他，交給我吧
      bg: 'bg-hall.jpg',
      actors: [
        { id: 'ppPrince', pose: 'think', x: 33, y: 64, h: 36 },
        { id: 'ppQueen', pose: 'pat', x: 114, y: 67, h: 50 }
      ],
      cues: [
        { l: 0, at: 1.2, id: 'ppPrince', anim: 'nod' },              // 「有一位王子」
        { l: 1, at: 0.2, id: 'ppPrince', anim: 'nod' },              // 「我想找」
        { l: 1, at: 1.2, fx: 'sparkle', x: 60, y: 36 },              // 「真正的公主」（空著的寶座）
        { l: 1, at: 1.4, id: 'ppQueen', x: 46, dur: 1.2 },           // 王后走過來
        { l: 2, at: 0.1, id: 'ppQueen', anim: 'nod' },               // 「別擔心」
        { l: 2, at: 0.3, id: 'ppPrince', anim: 'nod' },
        { l: 2, at: 1.2, id: 'ppQueen', anim: 'hop' },               // 「交給我吧！」
        { l: 2, at: 1.4, fx: 'sparkle', id: 'ppQueen' }
      ]
    },
    { // 2 下大雨的晚上：公主淋得濕濕的站在門外；王子打開大門好驚訝，王后從後面探頭
      bg: 'bg-gate-rain.jpg',
      actors: [
        { id: 'ppQueen', pose: 'peek', x: 21, y: 68, h: 40, hidden: true },
        { id: 'ppPrince', pose: 'open', x: 33, y: 71, h: 44, hidden: true },
        { id: 'ppPrincess', pose: 'wet', x: 76, y: 93, h: 52 }
      ],
      cues: [
        { l: 0, at: 0.8, id: 'ppPrincess', anim: 'wiggle' },         // 「下大雨的晚上」冷得發抖
        { l: 0, at: 1.3, id: 'ppPrincess', anim: 'nod' },            // 「咚」
        { l: 0, at: 1.7, id: 'ppPrincess', anim: 'nod' },            // 「咚！」
        { l: 0, at: 2.8, id: 'ppPrince', show: true, anim: 'hop' },  // 「有人敲門」王子打開門
        { l: 1, id: 'ppPrincess', anim: 'nod' },                     // 「我是公主」
        { l: 1, at: 1.4, id: 'ppPrincess', anim: 'wiggle' },         // 「雨好大」
        { l: 1, at: 2.0, id: 'ppQueen', show: true },                // 王后從後面探出頭
        { l: 1, at: 2.2, id: 'ppQueen', anim: 'nod' },
        { l: 2, id: 'ppPrince', anim: 'hop' },                       // 「妳全身都濕了！」
        { l: 2, at: 1.4, id: 'ppPrincess', x: 62, y: 88, dur: 0.9 }, // 「快進來！」
        { l: 2, at: 1.5, fx: 'hearts', id: 'ppPrince' }
      ]
    },
    { // 3 客房：王后踮腳把小豌豆放在空床架上，噓；門外王子帶公主去烤火的背影走遠
      bg: 'bg-room-frame.jpg',
      actors: [
        { id: 'ppPrince', pose: 'walk', x: 11, y: 67, h: 30 },
        { id: 'ppQueen', pose: 'place', x: 29, y: 73, h: 50 }
      ],
      cues: [
        { at: 0.3, id: 'ppPrince', x: 9, y: 57, h: 17, dur: 2.4 },  // 背影走遠
        { at: 2.8, id: 'ppPrince', hide: true },
        { l: 0, at: 0.2, id: 'ppQueen', anim: 'wiggle' },            // 「嘿嘿」
        { l: 0, at: 1.2, id: 'ppQueen', anim: 'nod' },               // 「好辦法」
        { l: 1, at: 1.8, id: 'ppQueen', anim: 'nod' },               // 「放了」
        { l: 1, at: 2.4, fx: 'sparkle', x: 46, y: 58 },              // 「一顆很小的豌豆」
        { l: 2, at: 0.4, id: 'ppQueen', anim: 'wiggle' },            // 「真正的公主」
        { l: 2, at: 1.4, id: 'ppQueen', anim: 'nod' }                // 「一定會發現」
      ]
    },
    { // 4 客房：僕人抬著床墊走過；床上疊了五層，王后舉起五根手指一層一層數
      bg: 'bg-room-5.jpg',
      actors: [
        { id: 'ppQueen', pose: 'count', x: 16, y: 95, h: 56 },
        { id: 'ppServants', pose: 'carry', x: 120, y: 98, h: 28 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'ppServants', x: 62, dur: 2.2 },        // 「叫人在豌豆上面」
        { l: 0, at: 2.4, id: 'ppServants', anim: 'hop' },            // 「疊上床墊」
        { l: 0, at: 2.6, fx: 'sparkle', x: 50, y: 42 },
        { l: 1, id: 'ppServants', x: 122, dur: 1.6 },                 // 「小朋友，跟著一起算！」僕人回去
        { l: 1, at: 0.6, id: 'ppQueen', anim: 'nod' },
        { l: 2, id: 'ppQueen', anim: 'nod' },                         // 「一層」紅
        { l: 2, fx: 'sparkle', x: 50, y: 66 },
        { l: 2, at: 0.88, id: 'ppQueen', anim: 'nod' },               // 「兩層」橘
        { l: 2, at: 0.88, fx: 'sparkle', x: 50, y: 62 },
        { l: 2, at: 1.84, id: 'ppQueen', anim: 'nod' },               // 「三層」黃
        { l: 2, at: 1.84, fx: 'sparkle', x: 50, y: 58 },
        { l: 2, at: 2.72, id: 'ppQueen', anim: 'nod' },               // 「四層」綠
        { l: 2, at: 2.72, fx: 'sparkle', x: 50, y: 54 },
        { l: 2, at: 3.6, id: 'ppQueen', anim: 'hop' },                // 「五層！」藍
        { l: 2, at: 3.6, fx: 'sparkle', x: 50, y: 48 }
      ]
    },
    { // 5 客房：床墊疊到十層、快碰到天花板；王后站在梯子上放最後一層，王子在下面抬頭哈哈笑
      bg: 'bg-room-10.jpg',
      actors: [
        { id: 'ppQueen', pose: 'ladder', x: 24, y: 80, h: 66 },
        { id: 'ppPrince', pose: 'laugh', x: 116, y: 96, h: 50 }
      ],
      cues: [
        { l: 0, id: 'ppQueen', anim: 'nod' },                         // 「六層」紫
        { l: 0, fx: 'sparkle', x: 50, y: 47 },
        { l: 0, at: 0.72, id: 'ppQueen', anim: 'nod' },               // 「七層」粉紅
        { l: 0, at: 0.72, fx: 'sparkle', x: 50, y: 42 },
        { l: 0, at: 1.36, id: 'ppQueen', anim: 'nod' },               // 「八層」白
        { l: 0, at: 1.36, fx: 'sparkle', x: 50, y: 37.5 },
        { l: 0, at: 2.08, id: 'ppQueen', anim: 'nod' },               // 「九層」咖啡
        { l: 0, at: 2.08, fx: 'sparkle', x: 50, y: 32 },
        { l: 0, at: 2.72, id: 'ppQueen', anim: 'hop' },               // 「十層！」金
        { l: 0, at: 2.72, fx: 'sparkle', x: 50, y: 26.5 },
        { l: 0, at: 2.9, id: 'ppPrince', x: 82, dur: 1.2 },           // 王子走進來
        { l: 1, id: 'ppPrince', anim: 'hop' },                        // 「哇」
        { l: 1, at: 1.2, id: 'ppPrince', anim: 'wiggle' },            // 「床好高」
        { l: 1, at: 2.2, fx: 'sparkle', x: 50, y: 22 },               // 「快碰到天花板了！」
        { l: 1, at: 2.4, id: 'ppPrince', anim: 'wiggle' },
        { l: 2, at: 0.8, fx: 'sparkle', x: 50, y: 60 },               // 「十層床墊」
        { l: 2, at: 1.4, fx: 'sparkle', x: 50, y: 40 },               // 「好高」
        { l: 2, at: 1.6, id: 'ppQueen', anim: 'hop' },
        { l: 2, at: 2.0, fx: 'sparkle', x: 50, y: 24 },               // 「好高！」
        { l: 2, at: 2.2, id: 'ppPrince', anim: 'hop' }
      ]
    },
    { // 6 深夜：公主躺在十層床墊最上面抱著枕頭，翻過來、翻過去，下面有硬硬的東西
      bg: 'bg-room-night.jpg',
      actors: [
        { id: 'ppPrincess', pose: 'bed', x: 52, y: 29, h: 18 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'ppPrincess', anim: 'nod' },            // 「謝謝你們」
        { l: 0, at: 1.0, fx: 'hearts', id: 'ppPrincess' },           // 「晚安！」
        { l: 1, at: 1.6, id: 'ppPrincess', flip: true, anim: 'wiggle' },   // 「翻過來」
        { l: 1, at: 2.64, id: 'ppPrincess', flip: false, anim: 'wiggle' }, // 「翻過去」
        { l: 2, fx: 'zzz', x: 44, y: 12 },                           // 「好睏」
        { l: 2, at: 1.6, id: 'ppPrincess', flip: true, anim: 'wiggle' },   // 「可是怎麼躺」
        { l: 2, at: 2.6, id: 'ppPrincess', flip: false, anim: 'wiggle' },  // 「都不舒服」
        { l: 3, id: 'ppPrincess', anim: 'hop' },                      // 「哎喲」
        { l: 3, at: 0.9, fx: 'sparkle', x: 52, y: 70 },              // 「下面有東西」
        { l: 3, at: 2.2, id: 'ppPrincess', anim: 'wiggle' }          // 「好硬喔！」
      ]
    },
    { // 7 早上的餐廳：王后往前傾問睡飽了嗎；公主頭髮亂翹打哈欠；王子幫她倒熱牛奶
      bg: 'bg-dining.jpg',
      actors: [
        { id: 'ppQueen', pose: 'lean', x: 15, y: 94, h: 50 },
        { id: 'ppPrincess', pose: 'yawn', x: 50, y: 94, h: 50 },
        { id: 'ppPrince', pose: 'milk', x: 84, y: 94, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'ppQueen', anim: 'nod' },               // 「公主」
        { l: 0, at: 1.4, id: 'ppQueen', anim: 'wiggle' },            // 「睡飽了嗎？」
        { l: 1, id: 'ppPrincess', anim: 'nod' },                      // 「一點也沒睡飽」
        { l: 1, at: 0.6, fx: 'zzz', x: 54, y: 34 },
        { l: 2, at: 1.0, id: 'ppPrincess', anim: 'wiggle' },         // 「很硬的東西」
        { l: 2, at: 2.8, id: 'ppPrincess', anim: 'wiggle' },         // 「全身好痛」
        { l: 2, at: 3.0, id: 'ppQueen', anim: 'hop' },               // 王后眼睛一亮
        { l: 2, at: 3.2, fx: 'sparkle', id: 'ppQueen' },
        { l: 3, id: 'ppPrince', anim: 'nod' },                        // 「辛苦妳了」
        { l: 3, at: 1.6, fx: 'hearts', id: 'ppPrincess' },           // 「今晚在軟床上休息吧！」
        { l: 3, at: 2.2, id: 'ppPrince', anim: 'nod' }
      ]
    },
    { // 8 早上的客房：床墊搬開了，王后高高舉起那顆豌豆哈哈笑；公主戴上小金冠和王子手牽手；豌豆放進玻璃盒
      bg: 'bg-room-morning.jpg',
      actors: [
        { id: 'ppQueen', pose: 'up', x: 20, y: 95, h: 58 },
        { id: 'ppPrince', pose: 'hands', x: 78, y: 97, h: 56 },
        { id: 'ppBox', pose: 'box', x: 51.5, y: 53.5, h: 12, hidden: true, loop: 'still' }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'ppQueen', anim: 'hop' },               // 「十層床墊下的豌豆」
        { l: 0, at: 0.4, fx: 'sparkle', x: 28, y: 40 },
        { l: 0, at: 2.2, id: 'ppQueen', anim: 'wiggle' },            // 「她都發現了！」
        { l: 1, id: 'ppPrince', anim: 'nod' },                        // 「原來是一顆豌豆呀！」
        { l: 1, at: 0.9, fx: 'sparkle', x: 28, y: 40 },
        { l: 2, id: 'ppQueen', anim: 'nod' },                         // 「她是真正的公主！」
        { l: 2, at: 0.6, fx: 'sparkle', x: 82, y: 42 },              // 公主頭上的小金冠
        { l: 3, id: 'ppPrince', anim: 'hop' },                        // 「太好了！」
        { l: 3, at: 1.2, fx: 'hearts', id: 'ppPrince' },             // 「我找到真正的公主了！」
        { l: 3, at: 2.0, id: 'ppPrince', anim: 'hop' },
        { l: 4, at: 1.0, id: 'ppBox', show: true },                   // 「那顆豌豆，被放進了玻璃盒子裡」
        { l: 4, at: 1.1, fx: 'sparkle', x: 51.5, y: 46 },
        { l: 4, at: 1.5, id: 'ppBox', y: 54, h: 18, dur: 1.0 },
        { l: 4, at: 2.6, fx: 'sparkle', id: 'ppBox' }
      ]
    }
  ]
});
