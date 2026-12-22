/* 小熊偵探：誰吃了蜂蜜蛋糕？：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 bear-detective-script.js。
   小熊、熊媽媽、小青蛙跟《小熊不想睡覺》《小熊生氣了》同一套，大小照那兩本：小熊 h 46（戴偵探帽 h 50）、熊媽媽 h 61、小青蛙 h 22；
   熊爸爸比熊媽媽高 h 66，小兔頭頂跟小熊差不多、長耳朵另外高出來 h 54。坐、蹲、跪的姿勢用 k 縮（h 不變）。
   角色 id 一律 bt 開頭。道具：蛋糕 btCake、名單 btList（放大給大家看，list0→list1 劃小青蛙→list2 再劃小兔）、
   蜂蜜腳印 btPrint、小水窪 btPuddle、想像泡泡 btBubble（泡泡的小圓圈在左下，要放在說話的人頭的右上方；裡面有問號，不能 flip）。
   兩隻熊畫在一起的圖：duo-laundry（媽媽在左舉手夾衣服、小熊在右遞衣夾）登記在熊媽媽底下，
   duo-back（小熊在左往左指、媽媽在右抱洗衣籃，都朝左）登記在小熊底下（第 2 頁小熊說話時亮它）。
   方向：bear-hat 朝右；hat-point、hat-cross、hat-measure、hat-sniff 朝左；hat-think 正面往右上看；bear-walk 朝右；laugh-cake 正面偏左；
   bunny、blocks、foot、peek 朝右；point-floor 身體朝左往左下指、頭往右後看；bunny-hat 正面；
   frog-drip、sit 正面；frog-watch 往右上看；frog-point、magnify 朝右（magnify 自帶一張椅子）；
   mama-cake 朝右走；mama-stand、clap 正面；papa 正面偏左；papa-caught 偏左；papa-give 跪著往左遞放大鏡。
   背景：bg-dining 左邊圓拱門 x 0–26 裡是客廳（綠地毯 x 0–14、y 52–63，客廳地板到 y 75），餐桌 x 35–71、桌面 y 49–57，
     後窗 x 38–70、y 10–45，右邊走廊口和書房門 x 87–96、y 25–49，地板 y 72 以下空著；
   bg-yard-split 左格院子 x 0–49（草地 y 68 以下）、右格餐廳 x 51–100（餐桌 x 60–90、桌面 y 48–55）；
   bg-floor／bg-floor-drops 餐桌下的近景：桌腳 x 5–14、86–95，地板 y 60 以下；drops 的蜂蜜從 x 45、y 73 往下排到 x 60、y 100；
   bg-study 左邊窗戶 x 5–36、y 5–48，右邊書房門洞 x 53–93（門檻 y 77），書桌 x 59–83、y 38–62，蜂蜜從 x 4、y 95 排到門檻 x 54、y 77；
   bg-dining-party 前面一張大餐桌 x 17–83、y 52–84，蛋糕 x 40–60、y 52–66，角色站在桌子前面兩邊。 */
StoryData.addBook('bear-detective', {
  color: '#F5C86B',
  cover: { bg: 'bg-dining.jpg', actor: 'btBear', pose: 'hat' },
  voices: {
    '小熊': { actor: 'btBear', color: '#E9B98A' },
    '熊媽媽': { actor: 'btMama', color: '#F7B8CB' },
    '小青蛙': { actor: 'btFrog', color: '#B5E07A' },
    '小兔': { actor: 'btBunny', color: '#FBE38E' },
    '熊爸爸': { actor: 'btPapa', color: '#A9C8F0' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    btBear: {
      hat: { src: 'bear-hat.png' },                    // 戴偵探帽、一手捏帽簷一手叉腰，朝右
      point: { src: 'bear-hat-point.png' },            // 叉腰、往左前方指，大聲宣布
      cross: { src: 'bear-hat-cross.png' },            // 捧小本子用鉛筆寫，朝左點頭
      sniff: { src: 'bear-hat-sniff.png', k: 0.62 },   // 趴低聞地板、一手往右上摸桌邊，頭在左
      measure: { src: 'bear-hat-measure.png' },        // 單腳站、另一腳往左前方伸出去比腳印
      think: { src: 'bear-hat-think.png' },            // 手指點下巴、往右上看，抱著小本子
      walk: { src: 'bear-walk.png', k: 0.92 },         // 沒戴帽子，開心往右走
      laugh: { src: 'bear-laugh-cake.png', k: 0.92 },  // 沒戴帽子，拿一塊蛋糕、嘴邊沾蜂蜜哈哈笑
      back: { src: 'duo-back.png' }                    // 合照：小熊（左）往左指、媽媽（右）抱空洗衣籃
    },
    btMama: {
      stand: { src: 'mama-stand.png' },                // 正面、雙手合在胸前
      clap: { src: 'mama-clap.png' },                  // 開心拍手
      cake: { src: 'mama-cake.png' },                  // 端著完整的蜂蜜蛋糕往右走
      laundry: { src: 'duo-laundry.png' }              // 合照：媽媽（左）夾衣服、小熊（右）遞衣夾
    },
    btFrog: {
      sit: { src: 'frog-sit.png' },                    // 蹲坐開心笑
      watch: { src: 'frog-watch.png' },                // 蹲坐、往右上看
      drip: { src: 'frog-drip.png', k: 1.25 },         // 全身滴水、兩手舉高跳
      point: { src: 'frog-point.png' },                // 蹲著往右下指、哈哈笑
      magnify: { src: 'frog-magnify.png', k: 1.9 }     // 坐在餐椅上（連椅子）拿放大鏡往右照
    },
    btBunny: {
      wave: { src: 'bunny.png' },                      // 蹦蹦跳、揮手，朝右
      blocks: { src: 'bunny-blocks.png', k: 0.62 },    // 坐著疊積木，朝右
      foot: { src: 'bunny-foot.png' },                 // 抬一隻小腳給大家看、指自己，朝右
      peek: { src: 'bunny-peek.png', k: 0.95 },        // 兩手合在胸前、好奇地看，朝右
      point: { src: 'bunny-point-floor.png', k: 0.86 },// 彎腰往左下指、回頭往右看
      hat: { src: 'bunny-hat.png' }                    // 戴太大的偵探帽，正面
    },
    btPapa: {
      stand: { src: 'papa.png' },                      // 正面偏左、溫和地笑
      caught: { src: 'papa-caught.png', k: 0.98 },     // 嘴邊沾蜂蜜、抓後腦勺不好意思
      give: { src: 'papa-give.png', k: 0.72 }          // 單膝跪下、往左遞放大鏡
    },
    // 道具
    btCake: {
      bite: { src: 'cake-bite.png' }                   // 少了一大塊的蜂蜜蛋糕（連盤子）
    },
    btList: {
      list0: { src: 'list-0.png' },                    // 名單：小兔、小青蛙、熊爸爸
      list1: { src: 'list-1.png' },                    // 劃掉小青蛙
      list2: { src: 'list-2.png' }                     // 再劃掉小兔
    },
    btPrint: {
      honey: { src: 'honey-print.png' }                // 蜂蜜大腳印（平平印在地上）
    },
    btPuddle: {
      drops: { src: 'puddles.png' }                    // 一排小水窪，左小右大
    },
    btBubble: {
      run: { src: 'bubble-cake-run.png' },             // 想像：蛋糕長腳跑出門
      where: { src: 'bubble-where.png' }               // 想像：客廳？書房？
    }
  },
  taps: {
    btBear: ['hop', 'sparkle'],
    btMama: ['nod', 'hearts'],
    btFrog: ['hop', 'spout'],
    btBunny: ['hop', 'hearts'],
    btPapa: ['nod', 'hearts'],
    btCake: ['wiggle', 'sparkle'],
    btList: ['wiggle', 'sparkle'],
    btPrint: ['wiggle', 'sparkle'],
    btPuddle: ['wiggle', 'spout'],
    btBubble: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 白天的餐廳：熊媽媽端著蜂蜜蛋糕走到餐桌；小熊在右邊聞香；小兔在客廳門口揮手；小青蛙滴著水跳進來
      bg: 'bg-dining.jpg',
      actors: [
        { id: 'btBunny', pose: 'wave', x: 11, y: 75, h: 46, hidden: true },
        { id: 'btPuddle', pose: 'drops', x: 15, y: 86, h: 5, loop: 'still', hidden: true },
        { id: 'btFrog', pose: 'drip', x: 6, y: 80, h: 16, hidden: true },
        { id: 'btMama', pose: 'cake', x: 34, y: 94, h: 61 },
        { id: 'btBear', pose: 'walk', x: 86, y: 94, h: 50, flip: true }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'btMama', x: 48, dur: 1.6 },                    // 「熊媽媽烤了蜂蜜蛋糕」
        { l: 0, at: 1.2, fx: 'sparkle', x: 57, y: 50 },
        { l: 0, at: 1.9, id: 'btBear', x: 79, dur: 1.0 },                    // 「放在餐桌上」
        { l: 0, at: 3.0, fx: 'hearts', id: 'btBear' },                       // 小熊聞到蛋糕香
        { l: 1, id: 'btBunny', show: true, anim: 'hop' },                    // 「小兔」
        { l: 1, at: 1.0, id: 'btBunny', anim: 'wiggle' },
        { l: 2, at: 0.1, id: 'btFrog', show: true, anim: 'hop' },            // 「小青蛙剛從池塘上來」
        { l: 2, at: 0.6, fx: 'spout', id: 'btFrog' },
        { l: 2, at: 2.1, id: 'btPuddle', show: true },                       // 「走到哪裡」
        { l: 2, at: 2.1, id: 'btFrog', x: 26, y: 88, h: 22, dur: 1.0 },
        { l: 2, at: 3.1, fx: 'spout', id: 'btFrog' },                        // 「水就滴到哪裡」
        { l: 3, id: 'btFrog', anim: 'hop' },                                  // 「跳」
        { l: 3, at: 0.4, id: 'btFrog', anim: 'hop' },                        // 「跳」
        { l: 3, at: 0.9, fx: 'spout', id: 'btFrog' },                        // 「我來了！」
        { l: 3, at: 1.0, id: 'btMama', anim: 'nod' }
      ]
    },
    { // 2 兩格：左格院子裡小熊和媽媽晾衣服（窗戶裡看得到小兔、小青蛙在玩）；右格回到餐廳，蛋糕少了一大塊
      bg: 'bg-yard-split.jpg',
      actors: [
        { id: 'btMama', pose: 'laundry', x: 25, y: 96, h: 62 },
        { id: 'btCake', pose: 'bite', x: 68, y: 54, h: 12, loop: 'still', hidden: true },
        { id: 'btBear', pose: 'back', x: 78, y: 98, h: 56, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'sparkle', x: 36, y: 45 },                      // 「朋友在客廳玩」（窗戶裡）
        { l: 0, at: 2.5, fx: 'sparkle', x: 92, y: 36 },                      // 「熊爸爸在書房裡忙」（書房門）
        { l: 1, at: 0.3, id: 'btMama', anim: 'nod' },                        // 「小熊和媽媽」
        { l: 1, at: 1.8, id: 'btMama', anim: 'wiggle' },                     // 「晾衣服」
        { l: 1, at: 2.8, id: 'btCake', show: true },                         // 「回來一看」
        { l: 1, at: 2.8, id: 'btBear', show: true, anim: 'hop' },
        { l: 2, id: 'btBear', anim: 'hop' },                                  // 「哎呀！」
        { l: 2, at: 1.0, id: 'btCake', anim: 'wiggle' },                     // 「蛋糕少了一大塊！」
        { l: 2, at: 1.5, fx: 'sparkle', x: 66, y: 46 }
      ]
    },
    { // 3 小熊戴上偵探帽，指著蛋糕說「蛋糕自己跑掉了」（頭上想像泡泡）；熊媽媽在左邊笑
      bg: 'bg-dining.jpg',
      actors: [
        { id: 'btCake', pose: 'bite', x: 53, y: 55, h: 13, loop: 'still' },
        { id: 'btMama', pose: 'clap', x: 25, y: 95, h: 61 },
        { id: 'btBear', pose: 'hat', x: 79, y: 95, h: 50, flip: true },
        { id: 'btBubble', pose: 'run', x: 89, y: 40, h: 29, hidden: true, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'btBear', anim: 'hop' },                        // 「戴上偵探帽」
        { l: 0, at: 1.0, fx: 'sparkle', x: 79, y: 46 },
        { l: 1, id: 'btBear', pose: 'point', flip: false, anim: 'nod' },     // 「我知道了」
        { l: 1, at: 1.0, id: 'btBubble', show: true, anim: 'hop' },          // 「蛋糕自己跑掉了！」
        { l: 1, at: 1.8, id: 'btBubble', anim: 'wiggle' },
        { l: 2, id: 'btBubble', hide: true },                                 // 換媽媽說
        { l: 2, at: 0.2, id: 'btMama', anim: 'hop' },                        // 「蛋糕沒有腳呀」
        { l: 2, at: 0.6, fx: 'sparkle', x: 53, y: 58 },
        { l: 2, at: 1.8, id: 'btMama', anim: 'nod' },                        // 「偵探不亂猜」
        { l: 2, at: 3.4, id: 'btMama', anim: 'nod' },                        // 「要找線索」
        { l: 2, at: 4.0, fx: 'sparkle', x: 50, y: 82 },
        { l: 2, at: 4.8, id: 'btBear', anim: 'nod' }                         // 「看誰留下什麼」
      ]
    },
    { // 4 小熊畫名單（放大的名單：小兔、小青蛙、熊爸爸）；熊媽媽站在左邊點頭
      bg: 'bg-dining.jpg',
      actors: [
        { id: 'btCake', pose: 'bite', x: 60, y: 55, h: 13, loop: 'still' },
        { id: 'btMama', pose: 'stand', x: 18, y: 95, h: 61 },
        { id: 'btList', pose: 'list0', x: 42, y: 72, h: 46, loop: 'still', hidden: true },
        { id: 'btBear', pose: 'cross', x: 80, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'btBear', anim: 'wiggle' },                     // 「畫了」
        { l: 0, at: 1.3, id: 'btList', show: true, anim: 'hop' },            // 「一張名單」
        { l: 1, at: 0.1, id: 'btMama', anim: 'nod' },                        // 「媽媽和我」
        { l: 1, at: 1.4, fx: 'sparkle', x: 60, y: 30 },                      // 「一直在院子」（窗外晾衣繩）
        { l: 1, at: 2.2, id: 'btBear', anim: 'nod' },                        // 「不是我們」
        { l: 1, at: 2.6, id: 'btMama', anim: 'nod' },
        { l: 2, at: 1.2, id: 'btList', anim: 'wiggle' },                     // 「有三個」
        { l: 2, at: 2.2, fx: 'sparkle', x: 42, y: 37 },                      // 「小兔」
        { l: 2, at: 3.0, fx: 'sparkle', x: 42, y: 50 },                      // 「小青蛙」
        { l: 2, at: 4.0, fx: 'sparkle', x: 42, y: 63 }                       // 「爸爸」
      ]
    },
    { // 5 客廳裡小青蛙跳來跳去滴水、小兔疊積木；小熊趴在餐桌前聞地板、摸桌邊：都是乾的
      bg: 'bg-dining.jpg',
      actors: [
        { id: 'btCake', pose: 'bite', x: 50, y: 55, h: 13, loop: 'still' },
        { id: 'btBunny', pose: 'blocks', x: 8, y: 66, h: 46 },
        { id: 'btPuddle', pose: 'drops', x: 14, y: 75, h: 4, loop: 'still' },
        { id: 'btFrog', pose: 'drip', x: 19, y: 73, h: 15 },
        { id: 'btBear', pose: 'sniff', x: 55, y: 95, h: 52 }
      ],
      cues: [
        { l: 0, at: 1.5, id: 'btFrog', anim: 'hop' },                        // 「小青蛙跳到哪裡」
        { l: 0, at: 1.9, id: 'btFrog', x: 22, y: 75, dur: 0.5 },
        { l: 0, at: 2.6, fx: 'spout', id: 'btFrog' },                        // 「水就滴到哪裡」
        { l: 0, at: 3.0, id: 'btBunny', anim: 'nod' },
        { l: 1, id: 'btBear', anim: 'wiggle' },                               // 「餐桌是乾的」
        { l: 1, at: 0.6, fx: 'sparkle', x: 58, y: 56 },
        { l: 1, at: 1.4, id: 'btBear', anim: 'nod' },                        // 「這裡的地板也是乾的！」
        { l: 1, at: 2.1, fx: 'sparkle', x: 45, y: 88 },
        { l: 2, at: 0.6, id: 'btFrog', anim: 'hop' },                        // 「誰一定沒有吃蛋糕呢？」
        { l: 2, at: 1.4, fx: 'spout', id: 'btFrog' }
      ]
    },
    { // 6 小青蛙一路滴水跳到餐桌旁、指著腳邊的水笑；小熊說「不是他」，在名單上把小青蛙劃掉
      bg: 'bg-dining.jpg',
      actors: [
        { id: 'btCake', pose: 'bite', x: 48, y: 55, h: 13, loop: 'still' },
        { id: 'btPuddle', pose: 'drops', x: 29, y: 91, h: 6, loop: 'still', hidden: true },
        { id: 'btFrog', pose: 'drip', x: 15, y: 74, h: 15 },
        { id: 'btList', pose: 'list0', x: 62, y: 50, h: 40, z: 100, loop: 'still', hidden: true },
        { id: 'btBear', pose: 'point', x: 80, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'btBear', anim: 'nod' },                        // 「因為小青蛙」
        { l: 0, at: 0.8, id: 'btFrog', x: 30, y: 92, h: 22, dur: 1.0, anim: 'hop' }, // 「走到哪裡都有水」
        { l: 0, at: 0.9, id: 'btPuddle', show: true },
        { l: 0, at: 1.9, fx: 'spout', id: 'btFrog' },
        { l: 0, at: 2.4, fx: 'sparkle', x: 62, y: 84 },                      // 「這裡是乾的」
        { l: 0, at: 3.8, id: 'btBear', anim: 'hop' },                        // 「不是他！」
        { l: 1, id: 'btFrog', pose: 'point', anim: 'hop' },                  // 「跳，跳！」
        { l: 1, at: 0.4, id: 'btFrog', anim: 'hop' },
        { l: 1, at: 1.7, fx: 'spout', x: 37, y: 88 },                        // 「地板就有水了！」
        { l: 2, id: 'btBear', pose: 'cross', anim: 'nod' },                  // 「謝謝你！」
        { l: 2, at: 0.3, fx: 'hearts', id: 'btFrog' },
        { l: 2, at: 1.1, id: 'btList', show: true, anim: 'hop' },            // 「從名單上」
        { l: 2, at: 1.7, id: 'btList', pose: 'list1', anim: 'wiggle' },      // 「劃掉」
        { l: 2, at: 1.8, fx: 'sparkle', x: 62, y: 33 },
        { l: 2, at: 2.6, id: 'btFrog', anim: 'hop' },                        // 「你當小幫手！」
        { l: 3, at: 0.4, fx: 'sparkle', x: 62, y: 19 },                      // 「剩下小兔」
        { l: 3, at: 1.0, fx: 'sparkle', x: 62, y: 43 }                       // 「和爸爸」
      ]
    },
    { // 7 餐桌下：小青蛙指著蜂蜜大腳印；小熊伸腳比一比（腳印比較大）；小兔跑來也伸腳比（她的腳好小）
      bg: 'bg-floor.jpg',
      actors: [
        { id: 'btPrint', pose: 'honey', x: 48, y: 88, h: 13, loop: 'still' },
        { id: 'btFrog', pose: 'point', x: 34, y: 81, h: 24 },
        { id: 'btBunny', pose: 'foot', x: 4, y: 97, h: 54, hidden: true },
        { id: 'btBear', pose: 'hat', x: 74, y: 96, h: 52, flip: true }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'btFrog', anim: 'hop' },                        // 「小青蛙在餐桌下」
        { l: 0, at: 1.6, id: 'btFrog', anim: 'nod' },                        // 「找到蜂蜜腳印」
        { l: 0, at: 2.1, fx: 'sparkle', x: 48, y: 82 },
        { l: 0, at: 2.5, id: 'btPrint', anim: 'wiggle' },
        { l: 1, id: 'btBear', pose: 'measure', flip: false, x: 63, dur: 0.4 }, // 「腳印比小熊的腳大」
        { l: 1, at: 1.1, id: 'btBear', anim: 'wiggle' },
        { l: 1, at: 1.4, fx: 'sparkle', x: 48, y: 84 },
        { l: 2, id: 'btBear', pose: 'hat', flip: true, x: 74, dur: 0.4 },    // 「小兔，請妳來比一比」
        { l: 2, at: 0.1, id: 'btFrog', x: 46, y: 74, h: 20, dur: 0.6, anim: 'hop' },
        { l: 2, at: 0.2, id: 'btBunny', show: true },
        { l: 2, at: 0.3, id: 'btBunny', x: 30, dur: 1.2 },
        { l: 3, at: 0.5, id: 'btBunny', anim: 'wiggle' },                    // 「小兔的腳好小」
        { l: 3, at: 1.2, fx: 'sparkle', x: 39, y: 88 },
        { l: 3, at: 2.4, fx: 'sparkle', x: 48, y: 84 },                      // 「腳印好大」
        { l: 3, at: 3.7, id: 'btBear', anim: 'nod' }                         // 「又不是誰呢？」
      ]
    },
    { // 8 小兔抬起小腳：「我的腳這麼小！」小熊在名單上把小兔也劃掉；小青蛙蹲在後面開心
      bg: 'bg-floor.jpg',
      actors: [
        { id: 'btPrint', pose: 'honey', x: 48, y: 88, h: 13, loop: 'still' },
        { id: 'btFrog', pose: 'sit', x: 47, y: 75, h: 20 },
        { id: 'btBunny', pose: 'foot', x: 30, y: 97, h: 54 },
        { id: 'btList', pose: 'list1', x: 60, y: 52, h: 38, loop: 'still', hidden: true },
        { id: 'btBear', pose: 'cross', x: 77, y: 96, h: 52 }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'sparkle', x: 48, y: 84 },                      // 「腳印很大」
        { l: 0, at: 2.2, id: 'btBunny', anim: 'wiggle' },                    // 「小兔的腳很小」
        { l: 0, at: 3.8, id: 'btBear', anim: 'nod' },                        // 「不是小兔」
        { l: 1, id: 'btBunny', anim: 'hop' },                                 // 「對呀！」
        { l: 1, at: 1.3, id: 'btBunny', anim: 'wiggle' },                    // 「我的腳這麼小！」
        { l: 1, at: 1.6, fx: 'sparkle', x: 38, y: 88 },
        { l: 2, id: 'btBear', anim: 'nod' },                                  // 「謝謝小兔！」
        { l: 2, at: 0.3, fx: 'hearts', id: 'btBunny' },
        { l: 2, at: 0.9, id: 'btList', show: true, anim: 'hop' },            // 「把妳也劃掉」
        { l: 2, at: 1.6, id: 'btList', pose: 'list2', anim: 'wiggle' },
        { l: 2, at: 1.7, fx: 'sparkle', x: 60, y: 24 },
        { l: 2, at: 2.4, id: 'btFrog', anim: 'hop' },                        // 「妳也是小幫手！」
        { l: 2, at: 2.6, fx: 'sparkle', id: 'btFrog' },
        { l: 3, at: 0.3, fx: 'sparkle', x: 60, y: 46 },                      // 「剩下爸爸」
        { l: 3, at: 0.4, id: 'btList', anim: 'wiggle' }
      ]
    },
    { // 9 地上一滴一滴的蜂蜜：小兔跑在前面往下指、回頭叫；小熊想：滴到客廳還是書房？（想像泡泡）；小青蛙跟在後面
      bg: 'bg-floor-drops.jpg',
      actors: [
        { id: 'btPrint', pose: 'honey', x: 42, y: 72, h: 9, loop: 'still' },
        { id: 'btBear', pose: 'think', x: 18, y: 97, h: 52 },
        { id: 'btBunny', pose: 'point', x: 74, y: 97, h: 54 },
        { id: 'btFrog', pose: 'watch', x: 90, y: 97, h: 22, flip: true },
        { id: 'btList', pose: 'list2', x: 43, y: 50, h: 36, loop: 'still', hidden: true },
        { id: 'btBubble', pose: 'where', x: 34, y: 40, h: 30, hidden: true, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'btBunny', anim: 'hop' },                       // 「小兔也找到線索了」
        { l: 0, at: 1.2, fx: 'sparkle', x: 52, y: 85 },
        { l: 1, id: 'btBunny', anim: 'hop' },                                 // 「你看，」
        { l: 1, at: 0.4, id: 'btBunny', anim: 'hop' },                       // 「你看！」
        { l: 1, at: 1.0, fx: 'sparkle', x: 53, y: 88 },                      // 「地上有蜂蜜！」
        { l: 1, at: 1.5, fx: 'sparkle', x: 57, y: 96 },
        { l: 2, id: 'btList', show: true, anim: 'hop' },                      // 「剛才」
        { l: 2, at: 0.8, fx: 'sparkle', x: 43, y: 24 },                      // 「朋友在客廳」
        { l: 2, at: 1.0, fx: 'sparkle', x: 43, y: 36 },
        { l: 2, at: 2.1, fx: 'sparkle', x: 43, y: 45 },                      // 「爸爸在書房」
        { l: 3, id: 'btList', hide: true },
        { l: 3, at: 0.05, id: 'btBubble', show: true, anim: 'hop' },         // 「你猜」
        { l: 3, at: 0.2, id: 'btBear', anim: 'nod' },
        { l: 3, at: 1.4, fx: 'sparkle', x: 49, y: 76 },                      // 「一滴」
        { l: 3, at: 1.9, fx: 'sparkle', x: 52, y: 84 },                      // 「一滴」
        { l: 3, at: 2.6, fx: 'sparkle', x: 27, y: 25 },                      // 「滴到客廳」
        { l: 3, at: 3.7, fx: 'sparkle', x: 42, y: 25 },                      // 「還是書房呢？」
        { l: 3, at: 4.0, id: 'btBubble', anim: 'wiggle' }
      ]
    },
    { // 10 走廊底：蜂蜜一路滴到書房門口；小熊舉名單指過去，叩叩叩，門開了，熊爸爸嘴邊有蜂蜜；小兔和小青蛙在後面探頭
      bg: 'bg-study.jpg',
      actors: [
        { id: 'btBunny', pose: 'peek', x: 11, y: 95, h: 54 },
        { id: 'btFrog', pose: 'watch', x: 22, y: 98, h: 22 },
        { id: 'btBear', pose: 'point', x: 38, y: 97, h: 52, flip: true },
        { id: 'btList', pose: 'list2', x: 47, y: 50, h: 38, loop: 'still', hidden: true },
        { id: 'btPapa', pose: 'caught', x: 72, y: 80, h: 64, hidden: true }
      ],
      cues: [
        { l: 0, id: 'btList', show: true, anim: 'hop' },                      // 「因為朋友都劃掉了」
        { l: 0, at: 0.9, fx: 'sparkle', x: 47, y: 26 },
        { l: 0, at: 2.0, fx: 'sparkle', x: 47, y: 42 },                      // 「剩下爸爸在書房」
        { l: 0, at: 3.3, id: 'btBear', anim: 'nod' },                        // 「所以滴到書房！」
        { l: 0, at: 3.6, fx: 'sparkle', x: 46, y: 82 },
        { l: 1, id: 'btList', hide: true },
        { l: 1, at: 0.3, fx: 'sparkle', x: 55, y: 78 },                      // 「真的滴到書房！」
        { l: 1, at: 1.5, id: 'btBear', anim: 'nod' },                        // 「叩」
        { l: 1, at: 1.5, fx: 'sparkle', x: 88, y: 46 },
        { l: 1, at: 1.8, id: 'btBear', anim: 'nod' },                        // 「叩」
        { l: 1, at: 1.8, fx: 'sparkle', x: 88, y: 52 },
        { l: 1, at: 2.2, id: 'btBear', anim: 'nod' },                        // 「叩！」
        { l: 1, at: 2.2, fx: 'sparkle', x: 88, y: 40 },
        { l: 2, id: 'btPapa', show: true, anim: 'hop' },                      // 「門開了」
        { l: 2, at: 0.3, id: 'btBunny', anim: 'hop' },
        { l: 2, at: 1.8, fx: 'sparkle', x: 70, y: 32 },                      // 「嘴邊有蜂蜜」
        { l: 3, id: 'btPapa', anim: 'wiggle' },                               // 「哎呀」
        { l: 3, at: 1.0, id: 'btPapa', anim: 'nod' }                         // 「被偵探找到了」
      ]
    },
    { // 11 熊爸爸道歉；小熊說「沒關係」；原來爸爸在書房做禮物，跪下來送放大鏡；熊媽媽從後面走過來笑
      bg: 'bg-study.jpg',
      actors: [
        { id: 'btMama', pose: 'stand', x: -12, y: 86, h: 58, hidden: true },
        { id: 'btBunny', pose: 'peek', x: 12, y: 95, h: 54 },
        { id: 'btFrog', pose: 'watch', x: 22, y: 98, h: 22 },
        { id: 'btBear', pose: 'hat', x: 34, y: 97, h: 52 },
        { id: 'btPapa', pose: 'caught', x: 62, y: 90, h: 64 }
      ],
      cues: [
        { l: 0, id: 'btPapa', anim: 'nod' },                                  // 「蛋糕太香」
        { l: 0, at: 1.4, id: 'btPapa', anim: 'wiggle' },                     // 「我忍不住吃了」
        { l: 0, at: 3.0, id: 'btPapa', anim: 'nod' },                        // 「應該先問的」
        { l: 0, at: 4.3, id: 'btPapa', anim: 'nod' },                        // 「對不起」
        { l: 1, id: 'btBear', anim: 'hop' },                                  // 「沒關係！」
        { l: 1, at: 0.3, fx: 'hearts', id: 'btBear' },
        { l: 1, at: 1.0, id: 'btBear', anim: 'nod' },                        // 「下次要先問喔！」
        { l: 2, id: 'btMama', show: true },                                   // 熊媽媽從餐廳走過來
        { l: 2, at: 0.05, id: 'btMama', x: 6, dur: 1.4 },
        { l: 2, at: 1.3, fx: 'sparkle', x: 75, y: 40 },                      // 「在書房做禮物」（書桌上的木屑）
        { l: 2, at: 1.8, id: 'btPapa', pose: 'give', x: 56, y: 95, dur: 0.6 },
        { l: 3, at: 0.1, fx: 'sparkle', x: 46, y: 70 },                      // 「放大鏡」
        { l: 3, at: 0.8, id: 'btPapa', anim: 'nod' },                        // 「送給小熊偵探！」
        { l: 3, at: 1.3, id: 'btBear', anim: 'hop' },
        { l: 3, at: 1.6, fx: 'sparkle', id: 'btBear' },
        { l: 3, at: 1.8, id: 'btMama', anim: 'nod' }
      ]
    },
    { // 12 大家圍著餐桌吃蛋糕：小兔戴著太大的偵探帽，小青蛙坐在椅子上拿放大鏡照小熊沾蜂蜜的嘴，小熊哈哈大笑
      bg: 'bg-dining-party.jpg',
      actors: [
        { id: 'btFrog', pose: 'magnify', x: 10, y: 97, h: 22 },
        { id: 'btBear', pose: 'laugh', x: 28, y: 98, h: 50 },
        { id: 'btBunny', pose: 'hat', x: 62, y: 98, h: 54 },
        { id: 'btPapa', pose: 'stand', x: 92, y: 96, h: 66 },
        { id: 'btMama', pose: 'clap', x: 78, y: 99, h: 61 }
      ],
      cues: [
        { l: 0, at: 0.4, fx: 'sparkle', x: 50, y: 56 },                      // 「大家一起吃蛋糕」
        { l: 0, at: 0.8, id: 'btMama', anim: 'nod' },
        { l: 0, at: 1.0, id: 'btPapa', anim: 'nod' },
        { l: 1, at: 0.9, id: 'btBunny', anim: 'hop' },                       // 「偵探帽送給小兔」
        { l: 1, at: 1.2, fx: 'sparkle', x: 64, y: 50 },
        { l: 1, at: 2.8, fx: 'sparkle', x: 19, y: 62 },                      // 「放大鏡借給小青蛙」
        { l: 1, at: 3.6, id: 'btFrog', anim: 'wiggle' },
        { l: 2, id: 'btFrog', anim: 'hop' },                                  // 「跳，跳！」
        { l: 2, at: 0.3, id: 'btFrog', anim: 'hop' },
        { l: 2, at: 1.5, fx: 'sparkle', x: 26, y: 62 },                      // 「小熊的嘴邊也有蜂蜜！」
        { l: 2, at: 2.4, fx: 'sparkle', x: 19, y: 62 },
        { l: 3, id: 'btBear', anim: 'hop' },                                  // 「這次」
        { l: 3, at: 0.8, id: 'btBunny', anim: 'hop' },                       // 「大家都看到」
        { l: 3, at: 0.9, id: 'btMama', anim: 'nod' },
        { l: 3, at: 1.0, id: 'btPapa', anim: 'nod' },
        { l: 3, at: 1.8, id: 'btBear', anim: 'wiggle' },                     // 「是誰吃的啦！」
        { l: 3, at: 2.1, fx: 'hearts', x: 50, y: 48 }
      ]
    }
  ]
});
