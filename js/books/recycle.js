/* 垃圾車來了：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 recycle-script.js。
   全書角色都是新的。兩台車（rcTruckY 黃色垃圾車、rcTruckW 白色回收車）是紙偶，都朝右、loop still，第 6～8 頁疊在 bg-lane-night 上，
   白車在左＝後面、黃車在右＝前面；第 6 頁往右開走（移動時會跟著走路的晃動）。第 9 頁的白車畫在背景 bg-truck-back 裡。
   合在一起的圖：duo-hurry／thanks／to-white／walk-home（爸爸牽小薇）和 wei-bottle（手上拿著寶特瓶）、wei-rinse 算小薇的姿勢；
     wei-stomp（小薇踩在扁紙箱上）算紙箱的姿勢 stomp（第 4 頁最後一句是紙箱說「好舒服」）。
   道具：rcSort（垃圾袋／回收袋／廚餘桶一排）、rcBubble（ideas 兩個想像泡泡、veggie 菜園泡泡）、rcBook（打開的圖畫本）、rcNeighbors（三個鄰居排隊）。
   方向：小薇 listen／squat／rinse／chant／give／wave／draw 朝右，pinch／hold-book 朝左，answer 頭朝左、往左指（指後面的白車），
     bottle 瓶子在左手上舉高、臉朝右；爸爸 scratch／toss／give-book 朝右，pour 朝左；寶特瓶 proud 身體朝左；
     紙箱 yawn 往右歪；清潔隊員 ask 朝左彎腰，thumb 左手比讚、右手往右指；鄰居朝右排隊；
     duo-hurry／thanks 朝右，to-white／walk-home 往左走。想像泡泡的小圓圈：ideas 往左下、veggie 往右下（第 5 頁翻成往左下指爸爸）。
   背景：living-night 沙發 x 0–32、窗戶 x 48–95（窗台 y 57、窗外遠處黃車 x 83–91、y 40–47），地板 y 68 以下；
     kitchen 流理台左邊 x 0–30、餐桌右邊 x 66–98、中間牆前地板空著（牆腳 y 65）；
     sink 檯面 x 15–100、y 39–50（右邊水槽 x 73–98、水龍頭 x 83–95、y 22–40），左下 x 0–17 是地板；
     lane-night 左邊紅鐵門 x 7–25、y 50–74，柏油路 y 74 以下；truck-back 白車車尾 x 44–98、y 15–88（尾板上緣約 y 60），左半邊路面空著；
     lane-home 左前紅鐵門 x 7–24，巷子往右後變窄，遠處小黃車 x 91–95、y 44–48；bedroom 書桌 x 64–96、桌面 y 47–50，床 x 0–22。
   頁點蓋住畫面最上面約 7%。 */
StoryData.addBook('recycle', {
  color: '#7FCB8A',
  cover: { bg: 'bg-lane-night.jpg', actor: 'rcWei', pose: 'answer' },
  voices: {
    '小薇': { actor: 'rcWei', color: '#FF9EC4' },
    '爸爸': { actor: 'rcDad', color: '#8EC2F5' },
    '寶特瓶': { actor: 'rcBottle', color: '#7FD6F0' },
    '紙箱': { actor: 'rcBox', color: '#E0A96D' },
    '清潔隊員': { actor: 'rcWorker', color: '#FFB36B' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉（圖的上緣、寬度撐滿），所以放窄長、臉在最上面的
    rcWei: {
      chant: { src: 'wei-chant.png' },               // 朝右舉一根手指念口訣
      listen: { src: 'wei-listen.png' },             // 朝右、手圈耳朵聽
      bottle: { src: 'wei-bottle.png' },             // 左手舉著寶特瓶，嚇一跳
      squat: { src: 'wei-squat.png' },               // 彎腰扶膝、往右探頭
      rinse: { src: 'wei-rinse.png' },               // 朝右捧著寶特瓶沖水
      pinch: { src: 'wei-pinch.png' },               // 捏鼻子、朝左
      answer: { src: 'wei-answer.png' },             // 抱著回收袋和扁紙箱、往左指
      give: { src: 'wei-give.png' },                 // 踮腳往右上交出回收袋和扁紙箱
      wave: { src: 'wei-wave.png' },
      holdBook: { src: 'wei-hold-book.png' },
      draw: { src: 'wei-draw.png' },                 // 朝右趴著畫畫
      hurry: { src: 'duo-hurry.png' },               // 爸爸牽小薇往右快走（小薇在左）
      thanks: { src: 'duo-thanks.png' },             // 停下來道謝（爸爸在左）
      toWhite: { src: 'duo-to-white.png' },          // 牽手往左走（爸爸在左）
      walkHome: { src: 'duo-walk-home.png' }         // 空手往左走回家（小薇在左）
    },
    rcDad: {
      give: { src: 'dad-give-book.png' },            // 朝右遞圖畫本
      scratch: { src: 'dad-scratch.png' },           // 朝右抓頭「糟糕！」
      pour: { src: 'dad-pour.png' },                 // 朝左倒進腳邊的小廚餘桶
      toss: { src: 'dad-toss.png' }                  // 朝右把小桶裡的廚餘倒出去
    },
    rcBottle: {
      hi: { src: 'bottle.png' },                     // 舉雙手揮
      proud: { src: 'bottle-proud.png' }
    },
    rcBox: {
      talk: { src: 'box.png' },
      yawn: { src: 'box-yawn.png' },
      stomp: { src: 'wei-stomp.png' },               // 小薇踩在壓扁的紙箱上
      flat: { src: 'box-flat-wink.png' }             // 綁成十字的扁紙箱、眨眼
    },
    rcWorker: {
      wave: { src: 'worker.png' },                   // 舉手請司機停車、招手
      ask: { src: 'worker-ask.png' },
      thumb: { src: 'worker-thumb.png' }
    },
    rcTruckY: { go: { src: 'truck-yellow.png' } },
    rcTruckW: { go: { src: 'truck-white.png' } },
    rcNeighbors: { line: { src: 'neighbors.png' } },
    rcSort: { set: { src: 'sort-set.png' } },
    rcBubble: {
      ideas: { src: 'bubble-ideas.png' },
      veggie: { src: 'bubble-veggie.png' }
    },
    rcBook: { open: { src: 'book-open.png' } }
  },
  taps: {
    rcWei: ['hop', 'hearts'],
    rcDad: ['nod', 'hearts'],
    rcBottle: ['hop', 'sparkle'],
    rcBox: ['wiggle', 'zzz'],
    rcWorker: ['hop', 'sparkle'],
    rcTruckY: ['wiggle', 'notes'],
    rcTruckW: ['wiggle', 'sparkle'],
    rcNeighbors: ['hop', 'hearts'],
    rcSort: ['wiggle', 'sparkle'],
    rcBubble: ['wiggle', 'sparkle'],
    rcBook: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 晚上的客廳：小薇趴在窗邊聽音樂；爸爸從沙發旁跳起來抓頭；窗外鄰居提著垃圾出門
      bg: 'bg-living-night.jpg',
      actors: [
        { id: 'rcDad', pose: 'scratch', x: 22, y: 96, h: 58 },
        { id: 'rcWei', pose: 'listen', x: 66, y: 94, h: 43 }
      ],
      cues: [
        { l: 0, at: 1.2, fx: 'notes', x: 87, y: 38 },                  // 「巷子口的音樂」
        { l: 0, at: 1.8, id: 'rcWei', anim: 'nod' },
        { l: 1, id: 'rcWei', anim: 'hop' },                             // 「音樂響起來」
        { l: 1, at: 0.3, fx: 'notes', x: 87, y: 38 },
        { l: 1, at: 1.4, fx: 'sparkle', x: 87, y: 44 },                // 「垃圾車來了！」
        { l: 2, id: 'rcDad', anim: 'hop' },                             // 「糟糕」
        { l: 2, at: 1.0, id: 'rcDad', x: 34, dur: 1.0 },               // 「垃圾要先分類」
        { l: 2, at: 2.2, id: 'rcDad', anim: 'wiggle' },                // 「快來幫忙！」
        { l: 2, at: 2.4, id: 'rcWei', flip: true },                    // 轉頭看爸爸
        { l: 3, at: 0.6, fx: 'sparkle', x: 80, y: 44 },                // 「鄰居」
        { l: 3, at: 1.4, id: 'rcWei', flip: false, anim: 'nod' }
      ]
    },
    { // 2 廚房：地上一排垃圾袋／回收袋／廚餘桶；小薇舉著寶特瓶正要丟，寶特瓶大喊等一下
      bg: 'bg-kitchen.jpg',
      actors: [
        { id: 'rcSort', pose: 'set', x: 36, y: 90, h: 17, loop: 'still' },
        { id: 'rcWei', pose: 'bottle', x: 60, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'rcWei', x: 56, dur: 0.8 },               // 「拿起一個寶特瓶」
        { l: 0, at: 2.4, id: 'rcSort', anim: 'wiggle' },               // 「垃圾袋」
        { l: 1, id: 'rcWei', anim: 'wiggle' },                          // 「等一下！」瓶子拚命揮
        { l: 1, at: 0.1, fx: 'puff', x: 46, y: 40 },
        { l: 1, at: 1.0, id: 'rcWei', anim: 'wiggle' },                // 「不要丟我！」
        { l: 2, id: 'rcWei', anim: 'hop' },                             // 「咦？」
        { l: 2, at: 0.8, fx: 'sparkle', x: 48, y: 50 }                 // 「寶特瓶在說話！」
      ]
    },
    { // 3 水槽旁：寶特瓶站在檯面上得意地說；想像泡泡（新瓶子、新衣服）；小薇沖乾淨，念口訣
      bg: 'bg-sink.jpg',
      actors: [
        { id: 'rcWei', pose: 'squat', x: 22, y: 99, h: 60 },
        { id: 'rcBottle', pose: 'proud', x: 52, y: 48, h: 31 },
        { id: 'rcBubble', pose: 'ideas', x: 74, y: 38, h: 26, hidden: true, loop: 'float' }
      ],
      cues: [
        { l: 0, id: 'rcBottle', anim: 'hop' },                          // 「我可以回收」
        { l: 0, at: 1.4, fx: 'sparkle', id: 'rcBottle' },              // 「變成新東西喔！」
        { l: 1, id: 'rcWei', anim: 'nod' },                             // 「你可以變成什麼？」
        { l: 2, id: 'rcBubble', show: true },                          // 「新的瓶子」
        { l: 2, at: 0.2, fx: 'sparkle', x: 67, y: 22 },
        { l: 2, at: 1.6, fx: 'sparkle', x: 82, y: 22 },                // 「一件新衣服！」
        { l: 2, at: 1.8, id: 'rcBottle', anim: 'hop' },
        { l: 3, id: 'rcBubble', hide: true },                           // 「先把我沖乾淨」
        { l: 3, at: 0.3, id: 'rcBottle', hide: true },
        { l: 3, at: 0.3, id: 'rcWei', pose: 'rinse', x: 63, y: 99, h: 62, dur: 0.6 },
        { l: 3, at: 1.0, fx: 'spout', x: 73, y: 54 },
        { l: 3, at: 1.5, fx: 'spout', x: 73, y: 54 },
        { l: 3, at: 2.2, fx: 'sparkle', x: 73, y: 50 },                // 「再放進回收袋喔」
        { l: 4, id: 'rcWei', pose: 'chant', x: 36, anim: 'hop', dur: 0.5 },  // 「分一分，變寶貝！」
        { l: 4, at: 0.9, fx: 'sparkle', id: 'rcWei' }
      ]
    },
    { // 4 廚房牆邊：大紙箱打哈欠、說話；小薇把它壓扁、站上去用力一踩，紙箱好舒服
      bg: 'bg-kitchen.jpg',
      actors: [
        { id: 'rcWei', pose: 'squat', x: 28, y: 96, h: 46 },
        { id: 'rcBox', pose: 'yawn', x: 57, y: 74, h: 29 }
      ],
      cues: [
        { l: 0, at: 1.6, id: 'rcBox', anim: 'wiggle' },               // 「打了一個哈欠」
        { l: 0, at: 1.9, fx: 'zzz', id: 'rcBox' },
        { l: 1, id: 'rcBox', pose: 'talk' },                            // 「小妹妹」
        { l: 1, at: 0.4, id: 'rcWei', anim: 'nod' },
        { l: 2, id: 'rcBox', anim: 'nod' },                             // 「把我壓扁，綁起來」
        { l: 2, at: 3.0, fx: 'sparkle', id: 'rcBox' },                 // 「新的紙」
        { l: 3, at: 0.6, id: 'rcWei', hide: true },                    // 「小薇站上紙箱」
        { l: 3, at: 0.6, id: 'rcBox', pose: 'stomp', x: 46, y: 96, h: 50 },
        { l: 3, at: 1.9, id: 'rcBox', anim: 'hop' },                   // 「用力一踩」
        { l: 3, at: 2.2, fx: 'puff', x: 36, y: 90 },
        { l: 4, id: 'rcBox', anim: 'wiggle' },                          // 「哎喲，好舒服！」
        { l: 4, at: 0.6, fx: 'hearts', x: 46, y: 80 }
      ]
    },
    { // 5 廚房：爸爸把香蕉皮和剩飯倒進小廚餘桶；小薇捏鼻子問；想像泡泡：菜園裡又高又壯的青菜
      bg: 'bg-kitchen.jpg',
      actors: [
        { id: 'rcDad', pose: 'pour', x: 28, y: 96, h: 58 },
        { id: 'rcWei', pose: 'pinch', x: 68, y: 96, h: 43 },
        { id: 'rcBubble', pose: 'veggie', x: 50, y: 46, h: 30, flip: true, hidden: true, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.8, id: 'rcDad', anim: 'nod' },                   // 「香蕉皮和剩飯」
        { l: 0, at: 2.4, fx: 'sparkle', x: 15, y: 82 },                // 「倒進廚餘桶」
        { l: 1, id: 'rcWei', anim: 'wiggle' },                          // 「香蕉皮不能丟進垃圾袋嗎？」
        { l: 2, id: 'rcDad', anim: 'nod' },                             // 「廚餘要分開」
        { l: 2, at: 1.6, id: 'rcBubble', show: true },                 // 「可以變成肥料」
        { l: 3, at: 1.2, fx: 'sparkle', x: 50, y: 24 },                // 「青菜」
        { l: 3, at: 2.2, id: 'rcBubble', anim: 'hop' },                // 「變高變壯」
        { l: 4, id: 'rcBubble', hide: true },
        { l: 4, at: 0.1, id: 'rcWei', pose: 'chant', anim: 'hop' },   // 「分一分，變寶貝！」
        { l: 4, at: 0.9, fx: 'sparkle', id: 'rcWei' }
      ]
    },
    { // 6 樓下巷子：爸爸牽著小薇從公寓門口快步出來；黃色垃圾車和白色回收車已經往前開了
      bg: 'bg-lane-night.jpg',
      actors: [
        { id: 'rcWei', pose: 'hurry', x: 15, y: 96, h: 46 },
        { id: 'rcTruckW', pose: 'go', x: 50, y: 86, h: 36, loop: 'still' },
        { id: 'rcTruckY', pose: 'go', x: 84, y: 86, h: 40, loop: 'still' }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'rcWei', x: 24, dur: 1.6 },               // 「提著袋子下樓」
        { l: 0, at: 2.4, fx: 'notes', x: 84, y: 40 },                  // 「音樂越來越大聲」
        { l: 0, at: 3.0, fx: 'notes', x: 92, y: 44 },
        { l: 1, at: 0.6, id: 'rcTruckW', x: 62, dur: 2.2 },            // 「已經往前開了！」
        { l: 1, at: 0.6, id: 'rcTruckY', x: 96, dur: 2.2 },
        { l: 1, at: 1.0, fx: 'puff', x: 46, y: 80 },
        { l: 2, id: 'rcWei', anim: 'hop' },                             // 「等一下！我們來了！」
        { l: 2, at: 0.4, id: 'rcWei', x: 34, dur: 1.4 },
        { l: 3, id: 'rcWei', x: 42, dur: 1.6 },                         // 「牽好爸爸，我們快一點！」
        { l: 3, at: 0.4, id: 'rcTruckW', anim: 'nod' }
      ]
    },
    { // 7 巷子裡車停下來：清潔隊大哥哥在垃圾車後面舉手請司機停車、揮手；鄰居排隊；爸爸鬆一口氣道謝
      bg: 'bg-lane-night.jpg',
      actors: [
        { id: 'rcTruckW', pose: 'go', x: 34, y: 84, h: 40, loop: 'still' },
        { id: 'rcTruckY', pose: 'go', x: 79, y: 84, h: 44, loop: 'still' },
        { id: 'rcNeighbors', pose: 'line', x: 42, y: 91, h: 24 },
        { id: 'rcWorker', pose: 'wave', x: 61, y: 96, h: 46 },
        { id: 'rcWei', pose: 'thanks', x: 15, y: 98, h: 52 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'rcWorker', anim: 'hop' },               // 「清潔隊大哥哥」
        { l: 0, at: 2.4, id: 'rcWei', anim: 'nod' },                   // 「看到了他們」
        { l: 1, id: 'rcWorker', anim: 'wiggle' },                       // 「別急，別急」
        { l: 1, at: 1.2, fx: 'hearts', id: 'rcWorker' },               // 「我們等你們！」
        { l: 1, at: 1.2, id: 'rcNeighbors', anim: 'nod' },
        { l: 2, id: 'rcWei', anim: 'nod' },                             // 「謝謝你，辛苦了！」
        { l: 2, at: 0.8, fx: 'hearts', x: 15, y: 42 }
      ]
    },
    { // 8 清潔隊員彎腰問；小薇往左指後面的白車回答；豎大拇指；爸爸把廚餘倒進垃圾車旁的大桶，再牽小薇走到白車
      bg: 'bg-lane-night.jpg',
      actors: [
        { id: 'rcTruckW', pose: 'go', x: 34, y: 84, h: 40, loop: 'still' },
        { id: 'rcTruckY', pose: 'go', x: 79, y: 84, h: 44, loop: 'still' },
        { id: 'rcWei', pose: 'answer', x: 54, y: 98, h: 40 },
        { id: 'rcWorker', pose: 'ask', x: 75, y: 97, h: 44 },
        { id: 'rcDad', pose: 'toss', x: 59, y: 96, h: 54, hidden: true }
      ],
      cues: [
        { l: 0, id: 'rcWorker', anim: 'nod' },                          // 「小妹妹」
        { l: 0, at: 1.4, fx: 'sparkle', x: 72, y: 52 },                // 「哪一台車？」
        { l: 1, id: 'rcWei', anim: 'hop' },                             // 「後面的白色回收車！」
        { l: 1, at: 0.8, fx: 'sparkle', x: 30, y: 50 },
        { l: 2, id: 'rcWorker', pose: 'thumb', x: 80, anim: 'hop' },   // 「答對了！」
        { l: 2, at: 0.3, fx: 'sparkle', id: 'rcWorker' },
        { l: 2, at: 1.4, fx: 'sparkle', x: 84, y: 56 },                // 「垃圾丟黃色的車」
        { l: 2, at: 2.3, id: 'rcWei', x: 42, dur: 0.6 },
        { l: 2, at: 2.6, id: 'rcDad', show: true },                    // 「廚餘倒進桶子」
        { l: 2, at: 2.9, id: 'rcDad', anim: 'nod' },
        { l: 2, at: 3.2, fx: 'spout', x: 65, y: 64 },
        { l: 3, at: 0.8, id: 'rcDad', hide: true },                    // 「爸爸丟好垃圾」
        { l: 3, at: 0.8, id: 'rcWei', pose: 'toWhite', x: 50, y: 99, h: 52 },
        { l: 3, at: 1.4, id: 'rcWei', x: 22, dur: 2.4 },              // 「牽著小薇走到回收車旁邊」
        { l: 3, at: 2.0, id: 'rcWorker', anim: 'nod' }
      ]
    },
    { // 9 白色回收車車尾：小薇踮腳交出回收袋和扁紙箱；寶特瓶、紙箱在車上道別；小薇揮手；回收車開走
      bg: 'bg-truck-back.jpg',
      actors: [
        { id: 'rcWei', pose: 'give', x: 20, y: 96, h: 50 },
        { id: 'rcWorker', pose: 'thumb', x: 40, y: 95, h: 46 },
        { id: 'rcBottle', pose: 'hi', x: 58, y: 62, h: 19, hidden: true },
        { id: 'rcBox', pose: 'flat', x: 71, y: 63, h: 19, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'rcWorker', anim: 'nod' },                // 交給大哥哥
        { l: 0, at: 0.6, id: 'rcWei', pose: 'listen' },
        { l: 0, at: 0.6, id: 'rcBottle', show: true, anim: 'hop' },    // 「謝謝妳，小薇！」
        { l: 0, at: 0.6, id: 'rcBox', show: true },
        { l: 0, at: 2.0, fx: 'sparkle', id: 'rcBottle' },              // 「變成新衣服囉！」
        { l: 1, id: 'rcBox', anim: 'wiggle' },                          // 「說不定」
        { l: 1, at: 2.0, fx: 'sparkle', id: 'rcBox' },                 // 「妳的圖畫本了！」
        { l: 2, id: 'rcWei', pose: 'wave', anim: 'hop' },              // 「再見！」
        { l: 2, at: 0.4, id: 'rcBottle', anim: 'hop' },
        { l: 2, at: 1.6, fx: 'hearts', id: 'rcWei' },                  // 「很棒的東西喔！」
        { l: 3, at: 0.6, fx: 'puff', x: 56, y: 82 },                   // 「往前開走了」
        { l: 3, at: 0.8, id: 'rcBottle', x: 66, y: 56, h: 9, dur: 1.6 },
        { l: 3, at: 0.8, id: 'rcBox', x: 76, y: 56, h: 9, dur: 1.6 },
        { l: 3, at: 2.2, id: 'rcBottle', hide: true },
        { l: 3, at: 2.2, id: 'rcBox', hide: true },
        { l: 3, at: 1.2, id: 'rcWei', anim: 'hop' }
      ]
    },
    { // 10 回家的巷子：垃圾車在遠處轉彎；爸爸牽著蹦蹦跳跳的小薇往左走回家
      bg: 'bg-lane-home.jpg',
      actors: [
        { id: 'rcWei', pose: 'walkHome', x: 66, y: 94, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.3, fx: 'notes', x: 93, y: 40 },                  // 「音樂越來越小聲」
        { l: 0, at: 0.6, id: 'rcWei', x: 56, dur: 3.0 },
        { l: 1, id: 'rcWei', anim: 'hop' },                             // 「下次我也要幫忙分類！」
        { l: 1, at: 0.6, id: 'rcWei', x: 48, dur: 2.0 },
        { l: 2, id: 'rcWei', anim: 'nod' },                             // 「好啊」
        { l: 2, at: 1.6, fx: 'hearts', x: 52, y: 44 },                 // 「分類小幫手！」
        { l: 3, id: 'rcWei', anim: 'hop', x: 42, dur: 1.4 },           // 「分一分，變寶貝！」
        { l: 3, at: 0.8, fx: 'sparkle', id: 'rcWei' }
      ]
    },
    { // 11 過了一陣子的早上：爸爸送新圖畫本；小薇抱著想事情；趴在書桌前畫垃圾車、寶特瓶和紙箱
      bg: 'bg-bedroom-morning.jpg',
      actors: [
        { id: 'rcDad', pose: 'give', x: 30, y: 96, h: 58 },
        { id: 'rcWei', pose: 'holdBook', x: 46, y: 96, h: 50, hidden: true },
        { id: 'rcBook', pose: 'open', x: 79, y: 54, h: 22, hidden: true, loop: 'still' }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'rcDad', anim: 'nod' },                   // 「過了一陣子」
        { l: 0, at: 2.0, id: 'rcDad', hide: true },                    // 遞給小薇（爸爸沒有空手的姿勢，先退場）
        { l: 0, at: 2.0, id: 'rcWei', show: true, anim: 'hop' },       // 「新的圖畫本給小薇」
        { l: 1, id: 'rcWei', anim: 'nod' },                             // 「這是不是那個紙箱變的呢？」
        { l: 1, at: 1.6, fx: 'sparkle', x: 54, y: 64 },
        { l: 2, at: 0.4, id: 'rcWei', pose: 'draw', x: 60, y: 75, h: 48, dur: 0.8 },  // 「小薇在第一頁」
        { l: 2, at: 0.9, id: 'rcBook', show: true },
        { l: 2, at: 2.0, fx: 'sparkle', x: 84, y: 40 },                // 「垃圾車、寶特瓶和紙箱」
        { l: 3, id: 'rcWei', anim: 'hop' },                             // 「音樂響起來，垃圾車來了！」
        { l: 3, at: 0.3, fx: 'notes', x: 82, y: 36 },
        { l: 3, at: 1.6, fx: 'sparkle', id: 'rcBook' }
      ]
    }
  ]
});
