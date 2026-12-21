/* 老鼠嫁女兒：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 rat-wedding-script.js。
   牆爺爺沒有紙偶，臉畫在背景裡（換背景＝換表情），所以「牆」的 voices 沒有 actor（字幕圓框是書本圖示）；
   牆說話時在他的臉附近放 sparkle。
   合照圖掛在主要說話的人身上：duo-p1、trio-hands 是爸爸的姿勢，duo-hold 是姑娘的，duo-dig、duo-door 是阿灰的，
   cloud-sun（雲朵擋太陽）是雲朵的；抬花轎（sedan）、敲鑼打鼓（band-mice）各自一個角色。
   原圖方向：北風 blow／huff／breeze 從《北風與太陽》複製，原圖往右吹，這本北風一律在右邊往左吹 → flip。
     太陽 down、雲朵 smile 原圖往右下看，在右上角時 flip；姑娘 squint 原圖臉朝右（屋頂頁太陽在左上 → flip）；
     爸爸 gape 原圖往右上看（看左邊的牆／阿灰時 flip）、peek 往右看、point-sky／count／hold-hat 朝右，bow／ask-up／point-self／sorry 朝左；
     姑娘 wait、jump 朝右，curious、sigh、giggle 朝左；阿灰 pop、blush、groom 朝右。
   背景：牆前的頁草地約 y 83 以下（wink、flowers、morning 約 y 75 以下），老鼠家的洞 x 17、y 82（flowers x 8、wink x 10、y 72）；
     屋頂 bg-roof 屋脊頂 y 72、bg-roof-wind 屋脊頂 y 77；小洞裡 bg-home-in 地毯 y 60–92；夜路 bg-path-night 小路 y 72 以下。
   比例：牆前老鼠很小（爸爸 h 32、姑娘和阿灰 h 23）；屋頂近景爸爸 h 42～44、姑娘 h 32。 */
StoryData.addBook('rat-wedding', {
  color: '#F28B6E',
  cover: { bg: 'bg-wall-flowers.jpg', actor: 'rwPapa', pose: 'trio' },
  voices: {
    '老鼠爸爸': { actor: 'rwPapa', color: '#A7B0C4' },
    '老鼠姑娘': { actor: 'rwGirl', color: '#FF9EC4' },
    '阿灰': { actor: 'rwGray', color: '#9CCB7A' },
    '太陽': { actor: 'rwSun', color: '#FFD24D' },
    '雲朵': { actor: 'rwCloud', color: '#CFE8FF' },
    '北風': { actor: 'rwWind', color: '#8FA9D6' },
    '牆': { color: '#E8836A' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    rwPapa: {
      sky: { src: 'papa-point-sky.png' },          // 往右上指
      p1: { src: 'duo-p1.png' },                    // 第 1 頁：爸爸（右）摸女兒（左）的頭、搖手指
      bow: { src: 'papa-bow.png' },                 // 朝左彎腰、帽子拿在胸前
      hold: { src: 'papa-hold-hat.png' },           // 朝右頂著風按住帽子
      ask: { src: 'papa-ask-up.png' },              // 朝左抬頭問、帽子抱在胸前
      self: { src: 'papa-point-self.png' },         // 朝左指自己鼻子
      gape: { src: 'papa-gape.png' },               // 嚇一跳往右上看、帽子歪
      count: { src: 'papa-count.png' },             // 朝右往右上指、數手指
      sorry: { src: 'papa-sorry.png' },             // 朝左摸後腦勺
      laugh: { src: 'papa-laugh.png' },             // 抱肚子大笑、帽子掉在右腳邊
      trio: { src: 'trio-hands.png' },              // 三隻：姑娘（左）爸爸（中）阿灰（右）
      tears: { src: 'papa-tears.png' },             // 紅帽子、擦眼淚
      peek: { src: 'papa-peek.png' }       // 從紅磚圓洞探頭（自帶洞口）
    },
    rwGirl: {
      wait: { src: 'girl-wait.png' },
      squint: { src: 'girl-squint.png' },
      sigh: { src: 'girl-sigh.png' },
      chimney: { src: 'girl-chimney.png' },         // 抱著一小段煙囪（煙囪在右邊）
      curious: { src: 'girl-curious.png' },
      laugh: { src: 'girl-laugh.png' },
      jump: { src: 'girl-jump.png' },
      giggle: { src: 'girl-giggle.png' },
      hold: { src: 'duo-hold.png' }                 // 阿灰（左）牽姑娘（右）
    },
    rwGray: {
      pop: { src: 'gray-pop.png' },                 // 從土堆小洞冒出來（自帶土堆）
      blush: { src: 'gray-blush.png' },
      groom: { src: 'gray-groom.png' },
      dig: { src: 'duo-dig.png' },                  // 阿灰和姑娘朝左挖新家
      door: { src: 'duo-door.png' }                 // 兩個從小圓門探頭（自帶門框）
    },
    rwSun: {
      down: { src: 'sun-down.png' },
      gift: { src: 'sun-gift.png', k: 1.1 }
    },
    rwCloud: {
      smile: { src: 'cloud-smile.png' },
      spin: { src: 'cloud-spin.png' },
      sun: { src: 'cloud-sun.png' }       // 雲朵擋住太陽，太陽在右上探頭
    },
    rwWind: {
      peek: { src: 'wind-peek.png' },
      blow: { src: 'wind-blow.png' },
      huff: { src: 'wind-huff.png' },
      tired: { src: 'wind-tired.png' },
      breeze: { src: 'wind-breeze.png' }
    },
    rwBand: { go: { src: 'band-mice.png' } },       // 敲鑼打鼓的兩隻小老鼠（往右走）
    rwSedan: { go: { src: 'sedan.png' } }            // 四隻抬花轎（往右走），姑娘在轎裡
  },
  taps: {
    rwPapa: ['hop', 'hearts'],
    rwGirl: ['hop', 'hearts'],
    rwGray: ['hop', 'sparkle'],
    rwSun: ['nod', 'sparkle'],
    rwCloud: ['wiggle', 'hearts'],
    rwWind: ['wiggle', 'sparkle'],
    rwBand: ['hop', 'notes'],
    rwSedan: ['wiggle', 'hearts']
  },
  pages: [
    { // 1 牆腳小洞裡的家：爸爸摸著女兒的頭得意地笑，女兒舉手想說話，爸爸搖手指「先別說」
      bg: 'bg-home-in.jpg',
      actors: [
        { id: 'rwPapa', pose: 'p1', x: 62, y: 91, h: 62 }
      ],
      cues: [
        { l: 1, at: 1.8, fx: 'hearts', x: 50, y: 38 },               // 「又聰明又可愛」
        { l: 2, id: 'rwPapa', anim: 'hop' },                          // 「我的女兒最可愛」
        { l: 2, at: 2.6, fx: 'sparkle', x: 74, y: 34 },               // 「最厲害的新郎」
        { l: 3, id: 'rwPapa', anim: 'wiggle' },                       // 「爸爸，我有話要說！」
        { l: 4, id: 'rwPapa', anim: 'nod' },                          // 「先別說！」搖手指
        { l: 4, at: 0.5, id: 'rwPapa', anim: 'nod' },
        { l: 4, at: 1.6, id: 'rwPapa', anim: 'hop' }
      ]
    },
    { // 2 家門口：爸爸抬頭看到太陽、往右上指；姑娘跨一步想說話；牽著女兒往隔壁房子的藤蔓走去（爬上屋頂）
      bg: 'bg-wall-sleep.jpg',
      actors: [
        { id: 'rwSun', pose: 'down', x: 86, y: 33, h: 26, flip: true, loop: 'float' },
        { id: 'rwGirl', pose: 'wait', x: 36, y: 95, h: 23 },
        { id: 'rwPapa', pose: 'sky', x: 55, y: 95, h: 32 }
      ],
      cues: [
        { l: 0, at: 1.8, id: 'rwPapa', anim: 'nod' },                 // 「抬頭一看」
        { l: 1, id: 'rwPapa', anim: 'hop' },                          // 「是太陽！」
        { l: 1, at: 0.3, fx: 'sparkle', id: 'rwSun' },
        { l: 1, at: 0.4, id: 'rwSun', anim: 'nod' },
        { l: 2, id: 'rwGirl', anim: 'hop' },                          // 「爸爸，等一下！」
        { l: 2, at: 0.2, id: 'rwGirl', x: 42, dur: 0.5 },
        { l: 3, id: 'rwPapa', anim: 'nod' },                          // 「等找到新郎再說！」
        { l: 4, at: 0.6, id: 'rwPapa', x: 84, y: 88, h: 22, dur: 1.6 },   // 牽著女兒往藤蔓走
        { l: 4, at: 0.7, id: 'rwGirl', x: 76, y: 88, h: 16, dur: 1.6 },
        { l: 4, at: 2.3, id: 'rwPapa', hide: true },                  // 「爬到最高的屋頂上」
        { l: 4, at: 2.3, id: 'rwGirl', hide: true }
      ]
    },
    { // 3 屋頂上：太陽在左上笑咪咪；爸爸彎腰行禮；姑娘瞇眼擋光；白雲飄過來把太陽遮住
      bg: 'bg-roof.jpg',
      actors: [
        { id: 'rwSun', pose: 'down', x: 22, y: 47, h: 34, loop: 'float' },
        { id: 'rwCloud', pose: 'smile', x: -18, y: 56, h: 28, hidden: true, loop: 'float' },
        { id: 'rwPapa', pose: 'bow', x: 58, y: 74, h: 44 },
        { id: 'rwGirl', pose: 'curious', x: 81, y: 74, h: 32 }
      ],
      cues: [
        { l: 0, id: 'rwPapa', anim: 'nod' },                          // 「太陽阿姨，妳是最厲害的嗎？」
        { l: 1, id: 'rwSun', anim: 'nod' },                           // 「謝謝你這麼說」
        { l: 1, at: 0.3, fx: 'sparkle', id: 'rwSun' },
        { l: 2, id: 'rwSun', anim: 'wiggle' },                        // 「雲朵一飄過來」
        { l: 3, id: 'rwGirl', pose: 'squint', flip: true, anim: 'wiggle' },   // 「太陽好亮」
        { l: 3, at: 1.6, id: 'rwGirl', anim: 'wiggle' },
        { l: 4, at: 0.9, id: 'rwCloud', show: true },                 // 「一朵白雲飄過來」
        { l: 4, at: 1.0, id: 'rwCloud', x: 14, dur: 2.0 },
        { l: 4, at: 3.1, id: 'rwCloud', pose: 'sun', h: 40, dur: 0.2 },  // 「把太陽遮住了」
        { l: 4, at: 3.1, id: 'rwSun', hide: true },
        { l: 4, at: 3.3, id: 'rwGirl', pose: 'curious', flip: false }
      ]
    },
    { // 4 同一個屋頂：雲朵擋在太陽前面；爸爸對雲朵彎腰；姑娘在後面嘆氣；一陣大風吹過來
      bg: 'bg-roof.jpg',
      actors: [
        { id: 'rwCloud', pose: 'sun', x: 16, y: 58, h: 40, loop: 'float' },
        { id: 'rwPapa', pose: 'bow', x: 56, y: 74, h: 44 },
        { id: 'rwGirl', pose: 'sigh', x: 81, y: 74, h: 32 }
      ],
      cues: [
        { l: 0, id: 'rwPapa', anim: 'nod' },                          // 「雲朵姊姊，妳是最厲害的嗎？」
        { l: 1, id: 'rwCloud', anim: 'wiggle' },                      // 「我也不是喔」
        { l: 2, id: 'rwCloud', anim: 'nod' },                         // 「北風一吹，我就飛走了」
        { l: 3, id: 'rwGirl', anim: 'nod' },                          // 「我們回家好不好？」
        { l: 4, id: 'rwCloud', anim: 'wiggle' },                      // 「呼！」
        { l: 4, at: 0.8, id: 'rwPapa', pose: 'hold', anim: 'wiggle' },   // 「一陣大風」按住帽子
        { l: 4, at: 1.0, id: 'rwGirl', anim: 'wiggle' },
        { l: 4, at: 1.4, id: 'rwCloud', x: 10, dur: 1.0 }
      ]
    },
    { // 5 颳大風的屋頂：北風在右上往左吹；雲朵被吹得轉圈圈飄走；爸爸按住帽子、姑娘抱住煙囪
      bg: 'bg-roof-wind.jpg',
      actors: [
        { id: 'rwWind', pose: 'blow', x: 80, y: 41, h: 30, flip: true, loop: 'float' },
        { id: 'rwCloud', pose: 'spin', x: 24, y: 44, h: 28 },
        { id: 'rwPapa', pose: 'hold', x: 42, y: 79, h: 40 },
        { id: 'rwGirl', pose: 'chimney', x: 70, y: 79, h: 34 }
      ],
      cues: [
        { at: 0.2, id: 'rwCloud', anim: 'spin' },
        { at: 0.4, id: 'rwCloud', x: 4, y: 40, dur: 6 },              // 被吹走
        { l: 0, at: 0.4, id: 'rwPapa', anim: 'wiggle' },              // 「北風大哥」
        { l: 1, id: 'rwWind', anim: 'hop' },                          // 「我很厲害！」
        { l: 1, at: 0.3, id: 'rwCloud', anim: 'spin' },
        { l: 1, at: 1.2, id: 'rwWind', anim: 'wiggle' },              // 「大樹都怕我」
        { l: 3, id: 'rwCloud', x: -24, dur: 2.5 },
        { l: 2, at: 1.5, id: 'rwWind', anim: 'nod' },                 // 「有一道牆」
        { l: 3, id: 'rwGirl', anim: 'wiggle' },                       // 「哇！我的圍巾要飛走了！」
        { l: 3, at: 0.8, id: 'rwGirl', anim: 'wiggle' },
        { l: 3, at: 1.0, id: 'rwPapa', anim: 'wiggle' }
      ]
    },
    { // 6 回到老牆前：北風對著閉眼的牆拚命吹，牆一動也不動；北風累得喘氣；爸爸認出是自己家的牆
      bg: 'bg-wall-wind.jpg',
      actors: [
        { id: 'rwWind', pose: 'huff', x: 85, y: 37, h: 28, flip: true, loop: 'float' },
        { id: 'rwGirl', pose: 'curious', x: 74, y: 95, h: 23 },
        { id: 'rwPapa', pose: 'hold', x: 55, y: 95, h: 32 }
      ],
      cues: [
        { l: 0, id: 'rwWind', anim: 'hop' },                          // 「就是那一道牆！」
        { l: 1, at: 0.4, id: 'rwWind', anim: 'wiggle' },              // 「北風用力吹」
        { l: 1, at: 1.7, id: 'rwWind', anim: 'wiggle' },              // 「呼！」
        { l: 1, at: 1.8, id: 'rwPapa', anim: 'wiggle' },
        { l: 1, at: 2.6, id: 'rwWind', anim: 'wiggle' },              // 「呼！」
        { l: 1, at: 3.4, id: 'rwWind', anim: 'wiggle' },              // 「呼！」
        { l: 1, at: 3.5, id: 'rwGirl', anim: 'wiggle' },
        { l: 2, at: 0.6, fx: 'sparkle', x: 28, y: 30 },               // 「牆動也不動」
        { l: 2, at: 1.5, id: 'rwWind', pose: 'tired', y: 42, h: 26, loop: 'none', dur: 0.4 },   // 「北風累到喘不過氣」
        { l: 3, id: 'rwWind', anim: 'wiggle' },                       // 「呼，呼，我吹不動啦！」
        { l: 3, at: 1.2, id: 'rwWind', anim: 'wiggle' },
        { l: 4, id: 'rwPapa', pose: 'gape', flip: true, anim: 'hop' },   // 「咦？」
        { l: 4, at: 1.2, fx: 'sparkle', x: 17, y: 78 }                // 「我們家的牆」那個小洞
      ]
    },
    { // 7 牆爺爺睜開眼睛：爸爸摘下帽子問問題；姑娘歪著頭好奇地看
      bg: 'bg-wall-day.jpg',
      actors: [
        { id: 'rwPapa', pose: 'ask', x: 52, y: 95, h: 32 },
        { id: 'rwGirl', pose: 'curious', x: 72, y: 95, h: 23 }
      ],
      cues: [
        { l: 0, id: 'rwPapa', anim: 'nod' },                          // 「牆爺爺，你是最厲害的嗎？」
        { l: 1, fx: 'sparkle', x: 30, y: 22 },                        // 牆說話
        { l: 2, at: 1.4, fx: 'sparkle', x: 30, y: 46 },               // 「我最怕一個小東西」
        { l: 3, id: 'rwGirl', anim: 'nod' }                           // 「是什麼呢？」
      ]
    },
    { // 8 牆爺爺笑得扭來扭去：最怕老鼠；爸爸指自己鼻子嚇一跳；父女你看我、我看你
      bg: 'bg-wall-laugh.jpg',
      actors: [
        { id: 'rwGirl', pose: 'curious', x: 54, y: 95, h: 23 },
        { id: 'rwPapa', pose: 'ask', x: 73, y: 95, h: 32 }
      ],
      cues: [
        { l: 0, fx: 'sparkle', x: 30, y: 38 },                        // 「我最怕老鼠！」
        { l: 1, at: 2.2, fx: 'sparkle', x: 34, y: 80 },               // 「挖呀挖」
        { l: 1, at: 3.2, fx: 'sparkle', x: 30, y: 40 },               // 「好癢，好癢！」
        { l: 2, id: 'rwPapa', pose: 'self', anim: 'hop' },            // 「怕老鼠？」
        { l: 2, at: 1.4, id: 'rwPapa', anim: 'nod' },                 // 「那不就是我們嗎？」
        { l: 3, at: 1.2, id: 'rwGirl', pose: 'laugh', anim: 'nod' },  // 「你看我，我看你」
        { l: 3, at: 2.2, id: 'rwPapa', anim: 'nod' },
        { l: 4, id: 'rwGirl', anim: 'hop' },                          // 「原來，我們老鼠最厲害！」
        { l: 4, at: 0.8, fx: 'sparkle', x: 62, y: 62 }
      ]
    },
    { // 9 牆爺爺眨眼、看著最右邊的小洞；姑娘開心得跳起來；爸爸嚇一跳、帽子歪了；小土堆動了一下
      bg: 'bg-wall-wink.jpg',
      actors: [
        { id: 'rwGirl', pose: 'curious', x: 30, y: 94, h: 23 },
        { id: 'rwPapa', pose: 'ask', x: 49, y: 94, h: 32 }
      ],
      cues: [
        { l: 0, fx: 'sparkle', x: 66, y: 34 },                        // 眨眼的那隻眼睛
        { l: 1, at: 2.5, fx: 'sparkle', x: 46, y: 56 },               // 「我笑到停不下來」
        { l: 2, id: 'rwGirl', pose: 'jump', anim: 'hop' },            // 「隔壁？」
        { l: 2, at: 1.1, fx: 'hearts', id: 'rwGirl' },                // 「是阿灰！」
        { l: 3, id: 'rwPapa', pose: 'gape', flip: true, anim: 'hop' },   // 「阿灰？」
        { l: 3, at: 2.4, id: 'rwPapa', anim: 'wiggle' },              // 「滿身泥土」
        { l: 4, at: 1.8, fx: 'sparkle', x: 69, y: 68 },               // 「泥土，動了一下」
        { l: 4, at: 2.0, id: 'rwGirl', anim: 'nod' }
      ]
    },
    { // 10 阿灰從土堆小洞冒出來揮手；爸爸嚇一跳；姑娘摀著嘴偷笑
      bg: 'bg-wall-laugh.jpg',
      actors: [
        { id: 'rwGray', pose: 'pop', x: 36, y: 93, h: 24, hidden: true },
        { id: 'rwGirl', pose: 'curious', x: 58, y: 95, h: 23 },
        { id: 'rwPapa', pose: 'self', x: 77, y: 95, h: 32 }
      ],
      cues: [
        { l: 0, id: 'rwGray', show: true, anim: 'hop' },              // 「嗨！」
        { l: 0, at: 0.6, id: 'rwGray', anim: 'nod' },
        { l: 1, at: 1.8, fx: 'sparkle', id: 'rwGray' },               // 「鼻子上，沾著一點泥土」
        { l: 2, id: 'rwPapa', pose: 'gape', flip: true, anim: 'hop' },   // 「阿灰？」
        { l: 2, at: 1.6, id: 'rwPapa', anim: 'nod' },                 // 「最厲害的新郎，就是你？」
        { l: 3, id: 'rwGray', anim: 'wiggle' },                       // 「新郎？什麼新郎？」
        { l: 4, id: 'rwGirl', pose: 'giggle', anim: 'nod' },          // 「你的鼻子好髒喔！」
        { l: 4, at: 1.6, id: 'rwGirl', anim: 'wiggle' }
      ]
    },
    { // 11 爸爸一個一個指：天上的太陽、雲朵、遠處的北風、身後的牆爺爺，最後指著阿灰；阿灰抓頭臉紅
      bg: 'bg-wall-flowers.jpg',
      actors: [
        { id: 'rwSun', pose: 'down', x: 90, y: 28, h: 22, flip: true, loop: 'float' },
        { id: 'rwCloud', pose: 'smile', x: 75, y: 37, h: 14, flip: true, loop: 'float' },
        { id: 'rwWind', pose: 'peek', x: 61, y: 35, h: 12, loop: 'float' },
        { id: 'rwGray', pose: 'blush', x: 20, y: 94, h: 23 },
        { id: 'rwPapa', pose: 'count', x: 42, y: 94, h: 32 },
        { id: 'rwGirl', pose: 'laugh', x: 82, y: 94, h: 23 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'rwCloud', anim: 'nod' },                // 「雲朵遮住太陽」
        { l: 0, at: 0.9, id: 'rwSun', anim: 'nod' },
        { l: 0, at: 1.0, fx: 'sparkle', id: 'rwSun' },
        { l: 0, at: 1.5, id: 'rwWind', anim: 'hop' },                 // 「北風吹走雲朵」
        { l: 0, at: 2.4, id: 'rwCloud', anim: 'wiggle' },
        { l: 1, id: 'rwPapa', flip: true, anim: 'nod' },              // 「牆擋住北風」往身後的牆指
        { l: 1, at: 0.2, fx: 'sparkle', x: 22, y: 34 },
        { l: 1, at: 0.8, id: 'rwWind', anim: 'wiggle' },
        { l: 1, at: 1.5, fx: 'sparkle', x: 30, y: 74 },               // 「老鼠在牆腳挖洞」
        { l: 2, at: 1.6, id: 'rwPapa', anim: 'hop' },                 // 「就是阿灰！」
        { l: 2, at: 2.0, id: 'rwGray', anim: 'hop' },
        { l: 2, at: 2.1, fx: 'sparkle', id: 'rwGray' },
        { l: 3, id: 'rwGray', anim: 'wiggle' },                       // 「阿灰摸著頭，臉都紅了」
        { l: 3, at: 1.2, fx: 'hearts', id: 'rwGray' },
        { l: 3, at: 1.4, id: 'rwGirl', anim: 'nod' }
      ]
    },
    { // 12 姑娘牽起阿灰的手；阿灰指著牆上要挖新家的地方；爸爸摸後腦勺不好意思地笑
      bg: 'bg-wall-flowers.jpg',
      actors: [
        { id: 'rwGirl', pose: 'hold', x: 36, y: 94, h: 27 },
        { id: 'rwPapa', pose: 'sorry', x: 70, y: 94, h: 32 }
      ],
      cues: [
        { l: 0, id: 'rwGirl', anim: 'nod' },                          // 「爸爸，我早就想說了」
        { l: 1, id: 'rwGirl', anim: 'hop' },                          // 「我喜歡的，就是阿灰！」
        { l: 1, at: 1.0, fx: 'hearts', id: 'rwGirl' },
        { l: 2, id: 'rwGirl', anim: 'wiggle' },                       // 阿灰：「我也喜歡妳！」
        { l: 2, at: 1.8, fx: 'sparkle', x: 20, y: 56 },               // 「一起挖一個新家」
        { l: 3, id: 'rwPapa', anim: 'nod' },                          // 「原來妳一直想說的」
        { l: 4, id: 'rwPapa', anim: 'wiggle' },                       // 「都怪爸爸」
        { l: 4, at: 2.8, id: 'rwPapa', anim: 'nod' },                 // 「下次，爸爸先聽妳說！」
        { l: 4, at: 3.4, fx: 'hearts', id: 'rwPapa' }
      ]
    },
    { // 13 爸爸抱肚子大笑、帽子掉在地上；接著把女兒的手放到阿灰手上
      bg: 'bg-wall-flowers.jpg',
      actors: [
        { id: 'rwGirl', pose: 'laugh', x: 30, y: 94, h: 23 },
        { id: 'rwPapa', pose: 'laugh', x: 52, y: 94, h: 32 },
        { id: 'rwGray', pose: 'blush', x: 75, y: 94, h: 23, flip: true }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'rwPapa', anim: 'hop' },                 // 「哈！」
        { l: 0, at: 1.9, id: 'rwPapa', anim: 'wiggle' },              // 「新郎就在隔壁！」
        { l: 1, id: 'rwGirl', x: 41, dur: 0.4 },                      // 「好！就嫁給阿灰！」三個靠在一起
        { l: 1, id: 'rwGray', x: 61, dur: 0.4 },
        { l: 1, at: 0.4, id: 'rwGirl', hide: true },
        { l: 1, at: 0.4, id: 'rwGray', hide: true },
        { l: 1, at: 0.4, id: 'rwPapa', pose: 'trio', x: 50, h: 32, anim: 'nod', dur: 0.2 },
        { l: 1, at: 0.8, fx: 'hearts', x: 50, y: 64 },
        { l: 2, id: 'rwPapa', anim: 'hop' },                          // 阿灰：「謝謝您！」
        { l: 3, at: 0.3, fx: 'hearts', x: 40, y: 64 },                // 「爸爸最好了！」
        { l: 3, at: 0.4, id: 'rwPapa', anim: 'nod' }
      ]
    },
    { // 14 晚上的小路：敲鑼打鼓、抬花轎、阿灰別大紅花走在花轎旁、爸爸戴新帽子擦眼淚跟在後面，整列往右走
      bg: 'bg-path-night.jpg',
      actors: [
        { id: 'rwPapa', pose: 'tears', x: 11, y: 92, h: 30 },
        { id: 'rwGray', pose: 'groom', x: 31, y: 95, h: 23 },
        { id: 'rwSedan', pose: 'go', x: 53, y: 90, h: 28 },
        { id: 'rwBand', pose: 'go', x: 80, y: 90, h: 24 }
      ],
      cues: [
        { id: 'rwPapa', x: 16, dur: 14 },
        { id: 'rwGray', x: 37, dur: 14 },
        { id: 'rwSedan', x: 59, dur: 14 },
        { id: 'rwBand', x: 87, dur: 14 },
        { l: 0, at: 1.6, fx: 'sparkle', x: 50, y: 74 },               // 「好熱鬧！」
        { l: 1, at: 0.4, id: 'rwBand', anim: 'hop' },                 // 「敲鑼打鼓」
        { l: 1, at: 1.9, fx: 'notes', id: 'rwBand' },                 // 「咚咚鏘！」
        { l: 1, at: 2.0, id: 'rwBand', anim: 'hop' },
        { l: 2, at: 0.6, fx: 'sparkle', x: 92, y: 14 },               // 「月亮也出來」
        { l: 2, at: 1.6, id: 'rwSedan', anim: 'nod' },                // 「看新娘子」
        { l: 3, at: 2.4, id: 'rwSedan', anim: 'wiggle' },             // 「搖呀搖」
        { l: 3, at: 3.6, id: 'rwSedan', anim: 'wiggle' },             // 「搖到阿灰家」
        { l: 3, at: 4.0, id: 'rwPapa', anim: 'nod' },
        { l: 4, id: 'rwGray', anim: 'hop' },                          // 「新娘子來囉！」
        { l: 4, at: 0.4, fx: 'hearts', id: 'rwSedan' }
      ]
    },
    { // 15 第二天早上：太陽灑金光、雲朵送影子、北風吹花瓣；阿灰和姑娘在牆上挖新家，牆爺爺笑咪咪往下看
      bg: 'bg-wall-morning.jpg',
      actors: [
        { id: 'rwSun', pose: 'down', x: 90, y: 28, h: 24, flip: true, loop: 'float' },
        { id: 'rwCloud', pose: 'smile', x: 73, y: 37, h: 13, flip: true, loop: 'float' },
        { id: 'rwWind', pose: 'breeze', x: 53, y: 33, h: 15, flip: true, loop: 'float' },
        { id: 'rwGray', pose: 'dig', x: 35, y: 93, h: 26 }
      ],
      cues: [
        { l: 0, at: 1.4, fx: 'sparkle', x: 60, y: 60 },               // 「大家都來送禮物」
        { l: 1, id: 'rwSun', pose: 'gift', anim: 'hop' },             // 「送你們很暖的陽光！」
        { l: 1, at: 0.4, fx: 'sparkle', x: 88, y: 40 },
        { l: 1, at: 1.0, fx: 'sparkle', x: 40, y: 70 },
        { l: 2, id: 'rwCloud', anim: 'nod' },                         // 「一片涼快的影子」
        { l: 2, at: 1.2, id: 'rwCloud', anim: 'wiggle' },
        { l: 3, id: 'rwWind', anim: 'hop' },                          // 「我吹一陣小風」
        { l: 3, at: 1.9, fx: 'hearts', x: 36, y: 58 },                // 「送你們花瓣！」
        { l: 4, fx: 'sparkle', x: 38, y: 44 },                        // 牆：「你們就在我身上挖新家吧」
        { l: 4, at: 1.0, id: 'rwGray', anim: 'wiggle' },
        { l: 4, at: 3.3, id: 'rwGray', anim: 'nod' }                  // 「輕一點喔！」
      ]
    },
    { // 16 晚上：牆上多了一扇小圓門，阿灰和姑娘探頭揮手；爸爸從隔壁小洞探頭笑；牆爺爺閉眼滿足地笑；遠處窗台的小貓睡著了
      bg: 'bg-wall-night.jpg',
      actors: [
        { id: 'rwPapa', pose: 'peek', x: 17, y: 90, h: 22 },
        { id: 'rwGray', pose: 'door', x: 40, y: 89, h: 27 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'rwGray', anim: 'hop' },                 // 「從此，阿灰和老鼠姑娘住在牆裡」
        { l: 0, at: 3.0, fx: 'hearts', id: 'rwGray' },                // 「每天都很開心」
        { l: 0, at: 3.4, id: 'rwPapa', anim: 'nod' },
        { l: 1, fx: 'sparkle', x: 30, y: 30 },                        // 牆：「哈，好癢喔！」
        { l: 1, at: 1.4, id: 'rwGray', anim: 'wiggle' },
        { l: 1, at: 2.4, fx: 'hearts', x: 30, y: 44 },                // 「我好開心」
        { l: 2, at: 1.6, id: 'rwPapa', anim: 'hop' },                 // 「大年初三，老鼠也會辦婚禮」
        { l: 3, at: 0.7, fx: 'zzz', x: 92, y: 14 }                    // 「要早點睡」
      ]
    }
  ]
});
