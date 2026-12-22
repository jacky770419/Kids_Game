/* 懷丙撈鐵牛：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 huai-bing-script.js。
   角色 id 一律 hu 開頭：懷丙師父 huMaster、大官 huOfficial、小女孩 huGirl、船夫 huBoatman；
   道具（不說話、不呼吸，loop: 'still'）：鐵牛 huOx、兩條船 huBoats、木板 huPlank；群像 huCrowd（推鐵牛的大人）、huCrew（搬土、鏟土的大人）。
   群像紙偶算在「那一頁會說話的那個人」身上，說話時晃的才是畫面上那一張：
     crowd-pull／crowd-pull-easy（一長排拉繩子，船夫在最前面）、boats-carry-ox（船＋繩子＋吊著的鐵牛＋船夫）、dad-girl（船夫牽女兒）
     都算船夫 huBoatman 的 pull／easy／carry／dad。第 13 頁小女孩說話時畫面上只有 dad-girl，用 hop 代替。
   浮力怎麼看（剖面圖 bg-cut-middle：水面 y 48、河底 y 87）：船的紙偶疊在水面線上，放多低就是沉多深。
     第 5 頁：空船 empty（y 58，船底才碰到水）換成裝滿泥土的 full、再往下沉到 y 64.5（水快碰到船邊）。
     第 6～9 頁：船換成綁繩子的側面圖 tiedFull → tiedThird → tiedThin，寬度一樣（h 54／47.25／46），
       tiedFull 水面在船邊下面一手掌；第 8 頁換 tiedThird 只往上 1.7%，水面剛好在那圈深色水痕的下緣；第 9 頁 tiedThin 跟第 8 頁同高（船不再往上）。
       船的三條繩子跟鐵牛 ox-tied 往上伸的三條繩子對齊（船 x 73.4、牛 x 72），船繩下端藏在鐵牛後面（牛的 y 比較大，畫在前面）。
     第 10 頁：boats-carry-ox（h 67）水痕下緣對水面，鐵牛的腳剛離開河底泥巴；「鐵牛動了」「拉上來了」各往上一點點。
     第 11 頁（bg-shallow：水面約 y 51、岸在右）：carry 縮成 h 36（遠一點看），從河底的牛形大坑上面划到斜坡腳的木板上，
       換成 ox-on-plank（木板疊在 plank 原來的位置）、空船 boats-empty 退到左邊；鐵牛沿著圓木頭往右上拉（木板底沿著圓木頭頂那條線）。
   方向：師父 watch／point／down／up、大官 worried／crane／shock、小女孩全部 3/4 朝右；師父 walk、大官 bow／wave 朝左；
     鐵牛 chain／stuck／tied 朝左、plank 朝右；crowd-push 往右推；crowd-pull／easy 往左拉（第 11 頁翻面往右拉）；crew 往右丟土。
   背景：bg-bridge-day 柳樹 x 0–20，淺水灣 x 30–62、y 62–73，橋頭左邊柱子 x 62–64、y 60–72（鐵鍊末端接這裡），下面 y 75 以下是空地；
     bg-flood 高地 x 0–22、頂 y 34，水面 y 36，河底 y 86；bg-cut-pull 平台頂 y 43–44（x 0–37），繩子從 (37,43) 斜到 (72,84)；
     bg-cut-middle 平台頂 y 45（x 0–38，泥土堆 x 25–38），斜坡 x 38–54，水面 y 48，河底 y 87；
     bg-shallow 牛形坑 x 3–33、y 75–92，圓木頭從 (38,72) 排到 (71,48)，岸頂 y 43–51（x 70 以右），柳樹 x 73–100；
     bg-bridge-after 鐵牛、兩條空船、圓木頭都畫在背景裡，下面 y 75 以下空地站人。
   船上鏟土的 huCrew 寫 z: 400 疊在船前面（不然被泥土堆整個蓋住），腳踩在船邊下面一點。
   小女孩全程在柳樹下（剖面頁 x 4.5），不靠近水邊。頁點蓋住畫面最上面約 7%：最高的頭頂在 y 18 以下。 */
StoryData.addBook('huai-bing', {
  color: '#F6C177',
  cover: { bg: 'bg-cut-middle.jpg', actor: 'huBoatman', pose: 'carry' },
  voices: {
    '懷丙師父': { actor: 'huMaster', color: '#C9C3E6' },
    '大官': { actor: 'huOfficial', color: '#FF8F8F' },
    '船夫': { actor: 'huBoatman', color: '#8EC2F5' },
    '小女孩': { actor: 'huGirl', color: '#FFA9CB' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    huMaster: {
      watch: { src: 'master-watch.png' },            // 雙手扶手杖、往右看（很窄）
      point: { src: 'master-point.png' },            // 往右前方指
      down: { src: 'master-down.png' },              // 手掌朝下往下壓
      up: { src: 'master-up.png' },                  // 手掌朝上往上托
      walk: { src: 'master-walk.png' }               // 往左走、回頭揮手
    },
    huOfficial: {
      wave: { src: 'official-wave.png' },            // 3/4 朝左高舉手揮
      worried: { src: 'official-worried.png' },      // 抓帽子跺腳
      crane: { src: 'official-crane.png' },          // 伸長脖子、手遮眉毛往右看
      shock: { src: 'official-shock.png' },          // 兩手一攤、眼睛瞪大
      bow: { src: 'official-bow.png' }               // 3/4 朝左拱手
    },
    huGirl: {
      point: { src: 'girl-point.png' },              // 踮腳往右指
      call: { src: 'girl-call.png' },                // 兩手圈嘴巴喊、有點擔心
      puzzled: { src: 'girl-puzzled.png' },          // 歪頭兩手攤開
      flat: { src: 'girl-flat.png' },                // 手掌平平往下比
      cheer: { src: 'girl-cheer-point.png' }         // 跳起來歡呼、往右指
    },
    huBoatman: {
      swim: { src: 'boatman-swim.png' },             // 從水裡冒出來比大拇指（胸口以下一圈水波）
      pull: { src: 'crowd-pull.png' },               // 群像：一長排往左拉繩子，船夫濕濕的在最右邊
      carry: { src: 'boats-carry-ox.png' },          // 群像：兩條船吊著鐵牛，船夫在左邊船上
      easy: { src: 'crowd-pull-easy.png' },          // 群像：一長排輕鬆地拉（第 11 頁翻面往右拉）
      dad: { src: 'dad-girl.png' }                   // 船夫牽著女兒哈哈笑，女兒的手往右伸
    },
    huOx: {
      chain: { src: 'ox-chain.png' },                // 站在淺水裡、鐵鍊往右伸到橋頭
      stuck: { src: 'ox-stuck.png' },                // 陷在河底泥巴裡
      tied: { src: 'ox-tied.png' },                  // 陷在泥巴裡、綁好繩子，三條繩子往上伸
      plank: { src: 'ox-on-plank.png' }              // 站在木板上（朝右），繩子往右上拉
    },
    huBoats: {
      empty: { src: 'boats-empty.png' },             // 兩條空船（3/4 角度）
      full: { src: 'boats-full.png' },               // 兩條裝滿泥土的船（同角度）
      tiedFull: { src: 'boats-tied-full.png' },      // 側面：裝滿泥土、架大木頭、三條繩子往下垂
      tiedThird: { src: 'boats-tied-third.png' },    // 泥土剩三分之一、船身一圈深色水痕
      tiedThin: { src: 'boats-tied-thin.png' }       // 泥土剩薄薄一層、大木頭往下彎
    },
    huPlank: {
      still: { src: 'plank.png' }                    // 厚木板
    },
    huCrowd: {
      push: { src: 'crowd-push.png' }                // 七八個大人一起往右推
    },
    huCrew: {
      load: { src: 'crew-load.png' },                // 三個大人鏟土、挑土、抱土往右走
      shovel: { src: 'crew-shovel.png' }             // 兩個大人把土往右鏟出去
    }
  },
  taps: {
    huMaster: ['nod', 'sparkle'],
    huOfficial: ['wiggle', 'hearts'],
    huGirl: ['hop', 'hearts'],
    huBoatman: ['hop', 'sparkle'],
    huOx: ['wiggle', 'sparkle'],
    huBoats: ['wiggle', 'spout'],
    huPlank: ['nod', 'sparkle'],
    huCrowd: ['wiggle', 'hearts'],
    huCrew: ['hop', 'sparkle']
  },
  pages: [
    { // 1 大河上的浮橋；鐵牛站在橋頭旁的淺水裡，鐵鍊拉著橋；一群大人用力推，鐵牛一動也不動
      bg: 'bg-bridge-day.jpg',
      actors: [
        { id: 'huOx', pose: 'chain', x: 49.5, y: 75, h: 30, loop: 'still' },
        { id: 'huCrowd', pose: 'push', x: 27, y: 84, h: 28 }
      ],
      cues: [
        { l: 0, at: 1.4, fx: 'sparkle', x: 40, y: 45 },                  // 「大河」
        { l: 0, at: 2.6, fx: 'sparkle', x: 75, y: 55 },                  // 「一座橋」
        { l: 0, at: 2.9, fx: 'sparkle', x: 86, y: 36 },
        { l: 1, at: 1.1, fx: 'sparkle', x: 57, y: 57 },                  // 「鐵鍊」
        { l: 1, at: 1.4, fx: 'sparkle', x: 62, y: 61 },
        { l: 1, at: 2.8, fx: 'sparkle', id: 'huOx' },                    // 「大鐵牛」
        { l: 2, at: 0.2, id: 'huCrowd', anim: 'wiggle' },                // 「鐵牛很重」：推不動
        { l: 2, at: 0.9, id: 'huCrowd', anim: 'wiggle' },
        { l: 2, at: 1.7, fx: 'sparkle', x: 62, y: 61 },                  // 「橋才不會被水沖走」
        { l: 2, at: 2.4, fx: 'sparkle', x: 75, y: 55 }
      ]
    },
    { // 2 大雨、大水：鐵牛被沖進河裡，沉到河底泥巴裡；大官站在高地上抓帽子跺腳
      bg: 'bg-flood.jpg',
      actors: [
        { id: 'huOx', pose: 'stuck', x: 40, y: 62, h: 26, loop: 'still', hidden: true },
        { id: 'huOfficial', pose: 'worried', x: 13, y: 35, h: 22, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.1, fx: 'spout', x: 36, y: 38 },                    // 「大水」
        { l: 0, at: 1.5, id: 'huOx', show: true },                       // 「把鐵牛沖進河裡」
        { l: 0, at: 1.6, id: 'huOx', x: 66, y: 91, h: 34, dur: 2.4 },    // 「沉到河底的泥巴裡」
        { l: 0, at: 4.2, fx: 'puff', x: 58, y: 86 },
        { l: 1, at: 0.2, id: 'huOfficial', show: true, anim: 'hop' },    // 「管這座城的大官」
        { l: 1, at: 1.4, id: 'huOfficial', anim: 'wiggle' },             // 「急壞了」
        { l: 2, id: 'huOfficial', anim: 'hop' },                         // 「糟糕！」
        { l: 2, at: 1.2, fx: 'sparkle', id: 'huOx' },                    // 「沒有鐵牛」
        { l: 2, at: 2.0, fx: 'sparkle', x: 67, y: 31 },                  // 「橋會被沖走！」
        { l: 2, at: 2.5, id: 'huOfficial', anim: 'wiggle' }
      ]
    },
    { // 3 大水退了：船夫潛下去綁繩子，一長排人在岸上拉；繩子伸進河底，鐵牛一動也不動；小女孩在柳樹下喊
      bg: 'bg-cut-pull.jpg',
      actors: [
        { id: 'huOx', pose: 'stuck', x: 71, y: 90, h: 34, loop: 'still' },
        { id: 'huBoatman', pose: 'pull', x: 22, y: 44.5, h: 18 },
        { id: 'huGirl', pose: 'call', x: 3.6, y: 45, h: 15, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.0, id: 'huBoatman', anim: 'nod' },                 // 「船夫」
        { l: 0, at: 1.6, fx: 'spout', x: 46, y: 46 },                    // 「潛下去」
        { l: 0, at: 2.7, fx: 'sparkle', x: 50, y: 60 },                  // 「把繩子」
        { l: 0, at: 3.0, fx: 'sparkle', x: 62, y: 73 },
        { l: 0, at: 3.6, fx: 'sparkle', id: 'huOx' },                    // 「綁在鐵牛身上」
        { l: 1, at: 0.6, id: 'huBoatman', anim: 'wiggle' },              // 「大家一起拉！」
        { l: 1, at: 1.1, id: 'huBoatman', anim: 'wiggle' },              // 「嘿喲」
        { l: 1, at: 1.8, id: 'huBoatman', anim: 'wiggle' },              // 「嘿喲！」
        { l: 2, at: 0.5, fx: 'sparkle', id: 'huOx' },                    // 「一動也不動」
        { l: 2, at: 2.1, id: 'huGirl', show: true, anim: 'hop' },        // 「船夫的女兒」
        { l: 3, at: 1.3, id: 'huGirl', anim: 'hop' },                    // 「太重」
        { l: 3, at: 2.3, id: 'huBoatman', anim: 'wiggle' }               // 「拉不動！」
      ]
    },
    { // 4 懷丙師父從左邊走來，指著河上的兩條空船；大官急得抓帽子，小女孩歪頭想不通
      bg: 'bg-cut-middle.jpg',
      actors: [
        { id: 'huBoats', pose: 'empty', x: 72, y: 58, h: 31, loop: 'still' },
        { id: 'huGirl', pose: 'puzzled', x: 4.5, y: 45.5, h: 18 },
        { id: 'huOfficial', pose: 'worried', x: 16, y: 45.5, h: 26 },
        { id: 'huMaster', pose: 'walk', flip: true, x: -8, y: 45.5, h: 27, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'huMaster', show: true },                   // 「這時候」
        { l: 0, at: 0.6, id: 'huMaster', x: 29, dur: 2.0 },              // 「很會想辦法的懷丙師父來了」
        { l: 0, at: 2.7, id: 'huMaster', pose: 'point', flip: false, anim: 'nod' },
        { l: 0, at: 2.7, id: 'huOfficial', anim: 'hop' },
        { l: 1, at: 0.4, id: 'huOfficial', anim: 'wiggle' },             // 「人拉不動」
        { l: 1, at: 1.6, fx: 'sparkle', x: 66, y: 42 },                  // 「就請船來幫忙」
        { l: 1, at: 1.9, fx: 'sparkle', x: 80, y: 36 },
        { l: 2, id: 'huGirl', anim: 'wiggle' },                          // 「船？」
        { l: 2, at: 0.8, id: 'huGirl', anim: 'nod' },                    // 「船又沒有手！」
        { l: 3, at: 0.1, id: 'huMaster', pose: 'watch', anim: 'nod' },   // 「別急」
        { l: 3, at: 1.0, id: 'huMaster', anim: 'nod' },                  // 「一步」
        { l: 3, at: 1.8, id: 'huMaster', anim: 'nod' }                   // 「一步來」
      ]
    },
    { // 5 第一步：大人們把泥土搬上船；空船浮得高高的，裝滿泥土就沉得低低的，水快碰到船邊
      bg: 'bg-cut-middle.jpg',
      actors: [
        { id: 'huBoats', pose: 'empty', x: 72, y: 58, h: 31, loop: 'still' },
        { id: 'huGirl', pose: 'point', x: 4.5, y: 45.5, h: 18 },
        { id: 'huMaster', pose: 'watch', x: 12, y: 45.5, h: 27 },
        { id: 'huCrew', pose: 'load', x: 24, y: 45.5, h: 15 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'huMaster', anim: 'nod' },                  // 「第一步」
        { l: 0, at: 1.9, fx: 'sparkle', id: 'huBoats' },                 // 「兩條大船」
        { l: 0, at: 2.4, id: 'huCrew', x: 28, dur: 1.2 },                // 「裝滿泥土」
        { l: 1, at: 0.1, id: 'huCrew', anim: 'hop' },                    // 「泥土越多」
        { l: 1, at: 0.3, id: 'huBoats', pose: 'full', y: 58.3, h: 31.7, dur: 0.1 },
        { l: 1, at: 0.4, fx: 'sparkle', x: 66, y: 42 },
        { l: 1, at: 1.1, id: 'huBoats', y: 64.5, dur: 1.6 },               // 「船越重，沉得越低」
        { l: 1, at: 2.4, id: 'huCrew', anim: 'hop' },
        { l: 2, id: 'huGirl', anim: 'hop' },                             // 「水快碰到船邊了！」
        { l: 2, at: 0.9, fx: 'sparkle', x: 60, y: 47 },
        { l: 2, at: 1.1, fx: 'sparkle', x: 74, y: 48 },
        { l: 3, at: 0.4, fx: 'sparkle', x: 63, y: 44 },                  // 「兩條船都裝滿了」
        { l: 3, at: 0.8, fx: 'sparkle', x: 80, y: 40 },
        { l: 3, at: 1.0, id: 'huMaster', anim: 'nod' }
      ]
    },
    { // 6 第二步：船划到鐵牛上面，船夫潛下去綁繩子；換成架大木頭、垂繩子的兩條船，繩子綁著河底的鐵牛
      bg: 'bg-cut-middle.jpg',
      actors: [
        { id: 'huOx', pose: 'stuck', x: 72, y: 90, h: 34, loop: 'still' },
        { id: 'huBoats', pose: 'full', x: 58, y: 64.5, h: 31.7, loop: 'still' },
        { id: 'huGirl', pose: 'point', x: 4.5, y: 45.5, h: 18 },
        { id: 'huOfficial', pose: 'crane', x: 16.5, y: 45.5, h: 26 },
        { id: 'huMaster', pose: 'watch', x: 29, y: 45.5, h: 27 },
        { id: 'huBoatman', pose: 'swim', x: 94, y: 50, h: 13, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'huMaster', anim: 'nod' },                  // 「第二步」
        { l: 0, at: 1.5, fx: 'sparkle', x: 60, y: 44 },                  // 「用粗繩子」
        { l: 0, at: 3.1, fx: 'sparkle', id: 'huOx' },                    // 「把船和鐵牛」
        { l: 1, at: 0.2, id: 'huBoats', x: 72, dur: 1.4 },               // 「船划到鐵牛上面」
        { l: 1, at: 2.2, fx: 'spout', x: 73, y: 48 },                    // 「船夫潛下去」
        { l: 1, at: 2.8, id: 'huBoats', pose: 'tiedFull', x: 73.4, y: 83.9, h: 54, dur: 0.1 },   // 「綁」
        { l: 1, at: 2.8, id: 'huOx', pose: 'tied' },
        { l: 1, at: 2.9, fx: 'sparkle', x: 73, y: 66 },
        { l: 2, id: 'huBoatman', show: true },                           // 「綁好了！」
        { l: 2, at: 0.1, fx: 'spout', x: 93, y: 47 },
        { l: 2, at: 0.9, id: 'huBoatman', anim: 'hop' },                 // 「拉得很緊！」
        { l: 2, at: 1.0, id: 'huGirl', anim: 'hop' },
        { l: 3, at: 0.3, fx: 'sparkle', x: 62, y: 36 },                  // 「船在上面」
        { l: 3, at: 0.5, fx: 'sparkle', x: 84, y: 36 },
        { l: 3, at: 1.6, fx: 'sparkle', x: 64, y: 80 },                  // 「鐵牛在河底」
        { l: 3, at: 2.6, fx: 'sparkle', x: 73, y: 57 },                  // 「中間是拉緊的繩子」
        { l: 3, at: 3.1, fx: 'sparkle', x: 73, y: 64 },
        { l: 3, at: 3.3, id: 'huOfficial', anim: 'nod' }
      ]
    },
    { // 7 第三步：大人在船上把泥土鏟進河裡；大官兩手一攤想不通；小女孩比著剛才船沉得很低；你猜船會往上浮還是往下沉？
      bg: 'bg-cut-middle.jpg',
      actors: [
        { id: 'huOx', pose: 'tied', x: 72, y: 90, h: 34, loop: 'still' },
        { id: 'huCrew', pose: 'shovel', x: 85, y: 45, h: 14, z: 400 },
        { id: 'huBoats', pose: 'tiedFull', x: 73.4, y: 83.9, h: 54, loop: 'still' },
        { id: 'huGirl', pose: 'point', x: 4.5, y: 45.5, h: 18 },
        { id: 'huOfficial', pose: 'crane', x: 16.5, y: 45.5, h: 26 },
        { id: 'huMaster', pose: 'watch', x: 29, y: 45.5, h: 27 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'huMaster', anim: 'nod' },                  // 「第三步」
        { l: 0, at: 2.6, id: 'huCrew', anim: 'hop' },                    // 「鏟進河裡」
        { l: 0, at: 3.0, fx: 'spout', x: 97, y: 50 },
        { l: 1, id: 'huOfficial', pose: 'shock', anim: 'wiggle' },       // 「什麼？」
        { l: 1, at: 2.0, id: 'huOfficial', anim: 'wiggle' },             // 「又要鏟掉？」
        { l: 2, at: 0.7, id: 'huCrew', anim: 'hop' },                    // 「一鏟」
        { l: 2, at: 1.0, fx: 'spout', x: 97, y: 50 },
        { l: 2, at: 1.3, id: 'huCrew', anim: 'hop' },                    // 「一鏟」
        { l: 2, at: 1.6, fx: 'spout', x: 97, y: 50 },
        { l: 2, at: 2.8, fx: 'sparkle', x: 63, y: 34 },                  // 「越來越少」
        { l: 3, id: 'huGirl', pose: 'flat', anim: 'nod' },               // 「剛才泥土越多」
        { l: 3, at: 1.8, id: 'huGirl', anim: 'nod' },                    // 「船越低！」
        { l: 4, at: 1.4, fx: 'sparkle', x: 62, y: 34 },                  // 「往上浮」
        { l: 4, at: 2.6, fx: 'sparkle', x: 62, y: 58 },                  // 「往下沉」
        { l: 4, at: 3.0, id: 'huGirl', anim: 'hop' }
      ]
    },
    { // 8 往上浮！泥土剩三分之一，船浮高一點點：船身露出一圈手指寬的濕水痕，繩子繃得好緊
      bg: 'bg-cut-middle.jpg',
      actors: [
        { id: 'huOx', pose: 'tied', x: 72, y: 90, h: 34, loop: 'still' },
        { id: 'huCrew', pose: 'shovel', x: 85, y: 45, h: 14, z: 400 },
        { id: 'huBoats', pose: 'tiedFull', x: 73.4, y: 83.9, h: 54, loop: 'still' },
        { id: 'huGirl', pose: 'point', x: 4.5, y: 45.5, h: 18 },
        { id: 'huOfficial', pose: 'crane', x: 16.5, y: 45.5, h: 26 },
        { id: 'huMaster', pose: 'watch', x: 29, y: 45.5, h: 27 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'huBoats', pose: 'tiedThird', y: 82.25, h: 47.25, dur: 0.6 },   // 「往上浮！」
        { l: 0, at: 0.2, id: 'huCrew', y: 43.3, dur: 0.6 },
        { l: 0, at: 0.9, fx: 'sparkle', x: 61, y: 46 },                  // 水痕
        { l: 0, at: 1.1, fx: 'sparkle', x: 86, y: 46 },
        { l: 0, at: 2.1, fx: 'sparkle', x: 63, y: 38 },                  // 「泥土少了」
        { l: 0, at: 3.1, id: 'huOfficial', anim: 'nod' },                // 「船變輕了」
        { l: 0, at: 4.4, fx: 'sparkle', x: 73, y: 60 },                  // 「所以往上浮」（繩子繃緊）
        { l: 1, id: 'huGirl', anim: 'hop' },                             // 「船浮高一點了！」
        { l: 1, at: 0.5, fx: 'sparkle', x: 61, y: 46 },
        { l: 1, at: 0.7, fx: 'sparkle', x: 86, y: 46 }
      ]
    },
    { // 9 再鏟、再鏟：泥土剩薄薄一層，船沒有再往上，大木頭被拉得往下彎；繩子好緊；你猜鐵牛會怎麼樣？
      bg: 'bg-cut-middle.jpg',
      actors: [
        { id: 'huOx', pose: 'tied', x: 72, y: 90, h: 34, loop: 'still' },
        { id: 'huCrew', pose: 'shovel', x: 85, y: 43.3, h: 14, z: 400 },
        { id: 'huBoats', pose: 'tiedThird', x: 73.4, y: 82.25, h: 47.25, loop: 'still' },
        { id: 'huGirl', pose: 'point', x: 4.5, y: 45.5, h: 18 },
        { id: 'huOfficial', pose: 'crane', x: 16.5, y: 45.5, h: 26 },
        { id: 'huMaster', pose: 'watch', x: 29, y: 45.5, h: 27 }
      ],
      cues: [
        { l: 0, at: 1.0, id: 'huCrew', anim: 'hop' },                    // 「再鏟」
        { l: 0, at: 1.2, fx: 'spout', x: 97, y: 50 },
        { l: 0, at: 1.9, id: 'huCrew', anim: 'hop' },                    // 「再鏟」
        { l: 0, at: 2.1, fx: 'spout', x: 97, y: 50 },
        { l: 0, at: 2.3, id: 'huBoats', pose: 'tiedThin', y: 81.1, h: 46, dur: 0.1 },        // 泥土剩薄薄一層，船一樣高
        { l: 1, id: 'huOfficial', anim: 'wiggle' },                      // 「咦？」
        { l: 1, at: 0.8, fx: 'sparkle', x: 61, y: 46 },                  // 「船不往上了！」（水痕還是一樣寬）
        { l: 1, at: 1.0, fx: 'sparkle', x: 86, y: 46 },
        { l: 2, id: 'huGirl', anim: 'hop' },                             // 「繩子拉得好緊！」
        { l: 2, at: 0.3, fx: 'sparkle', x: 73, y: 56 },
        { l: 2, at: 0.8, fx: 'sparkle', x: 73, y: 64 },
        { l: 3, at: 0.6, fx: 'sparkle', x: 73, y: 36 },                  // 「船想往上浮」
        { l: 3, at: 1.5, fx: 'sparkle', x: 73, y: 60 },                  // 「繩子又綁得好緊」
        { l: 3, at: 2.2, id: 'huMaster', anim: 'nod' },
        { l: 4, at: 1.8, id: 'huOx', anim: 'wiggle' },                   // 「鐵牛會怎麼樣呢？」
        { l: 4, at: 2.4, fx: 'sparkle', id: 'huOx' }
      ]
    },
    { // 10 鐵牛動了！師父先往下比（鐵牛拉住船）、再往上比（船把鐵牛拉上來）；小女孩擔心繩子；船夫拍著大木頭說綁了好多圈
      bg: 'bg-cut-middle.jpg',
      actors: [
        { id: 'huBoatman', pose: 'carry', x: 72.8, y: 90.9, h: 67, loop: 'still' },
        { id: 'huGirl', pose: 'call', x: 4.5, y: 45.5, h: 18 },
        { id: 'huOfficial', pose: 'shock', x: 16.5, y: 45.5, h: 26 },
        { id: 'huMaster', pose: 'watch', x: 29, y: 45.5, h: 27 }
      ],
      cues: [
        { l: 0, fx: 'spout', x: 70, y: 88 },                             // 「鐵牛動了！」
        { l: 0, at: 0.2, id: 'huBoatman', y: 90, dur: 0.6 },
        { l: 0, at: 0.5, fx: 'sparkle', x: 62, y: 74 },
        { l: 0, at: 0.6, id: 'huOfficial', anim: 'hop' },
        { l: 1, id: 'huMaster', pose: 'down', anim: 'nod' },             // 「因為鐵牛拉住了船」
        { l: 1, at: 0.9, fx: 'sparkle', x: 66, y: 72 },
        { l: 1, at: 2.3, fx: 'sparkle', x: 62, y: 40 },                  // 「船才不往上」
        { l: 2, id: 'huMaster', pose: 'up', anim: 'nod' },               // 「船再輕一點」
        { l: 2, at: 2.1, id: 'huBoatman', y: 89, dur: 0.8 },             // 「就把鐵牛拉上來了」
        { l: 2, at: 2.3, fx: 'sparkle', x: 66, y: 72 },
        { l: 3, id: 'huGirl', anim: 'hop' },                             // 「爸爸」
        { l: 3, at: 1.6, fx: 'sparkle', x: 73, y: 52 },                  // 「繩子會不會斷掉？」
        { l: 4, at: 0.9, fx: 'sparkle', x: 73, y: 54 },                  // 「最粗的繩子」
        { l: 4, at: 2.2, fx: 'sparkle', x: 73, y: 41 },                  // 「綁了好多圈！」
        { l: 4, at: 2.6, id: 'huMaster', anim: 'nod' }
      ]
    },
    { // 11 鐵牛吊在船下面；兩條船划到橋頭的淺水，把牠放在斜坡腳的木板上；大家在岸上拉，圓木頭像輪子一樣滾
      bg: 'bg-shallow.jpg',
      actors: [
        { id: 'huBoatman', pose: 'carry', x: 17, y: 73.04, h: 36, loop: 'still' },
        { id: 'huPlank', pose: 'still', x: 33, y: 74, h: 3.9, loop: 'still' },
        { id: 'huOx', pose: 'plank', x: 33.3, y: 74.75, h: 25, loop: 'still', hidden: true },
        { id: 'huBoats', pose: 'empty', x: 34.4, y: 55, h: 16, loop: 'still', hidden: true },
        { id: 'huGirl', pose: 'cheer', flip: true, x: 93.5, y: 52, h: 16 }
      ],
      cues: [
        { l: 0, at: 0.5, fx: 'sparkle', x: 18, y: 84 },                  // 「離開了泥巴」（河底留下牛形的大坑）
        { l: 0, at: 0.8, fx: 'sparkle', x: 8, y: 80 },
        { l: 0, at: 1.8, fx: 'sparkle', x: 16, y: 60 },                  // 「吊在兩條船下面」
        { l: 1, at: 0.4, fx: 'sparkle', x: 16, y: 40 },                  // 「鐵牛起來了！」
        { l: 1, at: 0.5, id: 'huGirl', anim: 'hop' },
        { l: 2, at: 0.3, id: 'huBoatman', x: 34.4, dur: 2.6 },           // 「兩條船帶著鐵牛，划到橋頭的淺水」
        { l: 2, at: 2.9, fx: 'sparkle', x: 33, y: 71 },                  // 「淺水」（木板）
        { l: 2, at: 3.6, id: 'huBoatman', hide: true },                  // 「把牠放下」
        { l: 2, at: 3.6, id: 'huOx', show: true },
        { l: 2, at: 3.6, id: 'huPlank', hide: true },
        { l: 2, at: 3.6, id: 'huBoats', show: true },
        { l: 2, at: 3.7, fx: 'spout', x: 30, y: 72 },
        { l: 2, at: 3.9, id: 'huBoats', x: 15, dur: 1.4 },               // 空船退到旁邊
        { l: 3, id: 'huBoatman', pose: 'easy', flip: true, x: 85, y: 47.5, h: 15, dur: 0.05 },
        { l: 3, at: 0.1, id: 'huBoatman', show: true },                  // 大家在岸上
        { l: 3, at: 0.5, fx: 'sparkle', x: 40, y: 70 },                  // 「下面墊著圓木頭」
        { l: 3, at: 1.0, fx: 'sparkle', x: 47, y: 64 },
        { l: 3, at: 1.9, fx: 'sparkle', x: 54, y: 59 },                  // 「像輪子一樣」
        { l: 3, at: 2.8, id: 'huOx', x: 47, y: 65.1, dur: 1.3 },         // 「大家把牠拉上岸」
        { l: 4, id: 'huOx', x: 54, y: 60.3, dur: 0.5 },                  // 「嘿喲」
        { l: 4, at: 0.4, id: 'huOx', x: 62, y: 54.9, dur: 0.6 },         // 「嘿喲！」
        { l: 4, at: 1.7, fx: 'sparkle', x: 56, y: 57 },                  // 「木頭會滾」
        { l: 4, at: 2.6, id: 'huGirl', anim: 'hop' },                    // 「這次拉得動了！」
        { l: 4, at: 2.8, fx: 'hearts', id: 'huGirl' }
      ]
    },
    { // 12 鐵牛回到橋頭旁的淺水邊，兩條空船停在旁邊；小女孩歡呼；大官拱手請教，師父先往下壓、再往上托
      bg: 'bg-bridge-after.jpg',
      actors: [
        { id: 'huGirl', pose: 'cheer', x: 9, y: 90, h: 24 },
        { id: 'huMaster', pose: 'down', x: 25, y: 95, h: 36 },
        { id: 'huOfficial', pose: 'bow', x: 39, y: 96, h: 33 }
      ],
      cues: [
        { l: 0, id: 'huGirl', anim: 'hop' },                             // 「我知道了！」
        { l: 0, at: 1.4, fx: 'sparkle', x: 61, y: 56 },                  // 「繩子就是船的手！」
        { l: 0, at: 2.6, fx: 'sparkle', x: 68, y: 64 },
        { l: 1, at: 0.2, id: 'huOfficial', anim: 'nod' },                // 「師父」
        { l: 1, at: 1.8, id: 'huOfficial', anim: 'nod' },                // 「為什麼要先裝滿泥土？」
        { l: 2, at: 0.6, id: 'huMaster', anim: 'nod' },                  // 「先讓船沉得很低」
        { l: 2, at: 1.4, fx: 'sparkle', x: 60, y: 62 },
        { l: 2, at: 2.8, id: 'huMaster', pose: 'up', anim: 'nod' },      // 「泥土鏟掉了」
        { l: 2, at: 5.0, fx: 'sparkle', x: 63, y: 52 },                  // 「往上浮」
        { l: 3, at: 0.6, fx: 'sparkle', x: 46, y: 40 },                  // 「請河水幫忙」
        { l: 3, at: 1.0, fx: 'sparkle', x: 76, y: 40 },
        { l: 3, at: 1.9, fx: 'sparkle', x: 36, y: 50 },                  // 「抬鐵牛」
        { l: 3, at: 2.2, id: 'huGirl', anim: 'hop' }
      ]
    },
    { // 13 鐵牛又用鐵鍊把橋拉得穩穩的；船夫牽著女兒哈哈笑，女兒摸著鐵牛；師父慢慢走遠，大官揮手
      bg: 'bg-bridge-day.jpg',
      actors: [
        { id: 'huOx', pose: 'chain', x: 49.5, y: 75, h: 30, loop: 'still' },
        { id: 'huBoatman', pose: 'dad', x: 34, y: 84, h: 30 },
        { id: 'huMaster', pose: 'walk', x: 7, y: 93, h: 34 },
        { id: 'huOfficial', pose: 'wave', x: 19.5, y: 96, h: 29 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'huMaster', x: -9, dur: 5 },              // 師父慢慢走遠
        { l: 0, at: 0.5, id: 'huOfficial', anim: 'hop' },
        { l: 0, at: 1.1, fx: 'sparkle', id: 'huOx' },                    // 「鐵牛又站在河邊」
        { l: 0, at: 2.2, fx: 'sparkle', x: 57, y: 60 },                  // 「把橋綁得好穩」
        { l: 0, at: 2.6, fx: 'sparkle', x: 75, y: 55 },
        { l: 0, at: 2.9, id: 'huOfficial', anim: 'nod' },
        { l: 1, id: 'huBoatman', anim: 'hop' },                          // 小女孩：「爸爸」
        { l: 1, at: 1.3, id: 'huBoatman', anim: 'nod' },                 // 「好多人拉不動」
        { l: 1, at: 2.2, fx: 'sparkle', x: 60, y: 45 },                  // 「河水」
        { l: 1, at: 3.0, fx: 'sparkle', id: 'huOx' },                    // 「卻把牠抬起來了！」
        { l: 2, id: 'huBoatman', anim: 'hop' },                          // 「哈！」
        { l: 2, at: 0.7, fx: 'sparkle', x: 60, y: 45 },                  // 「河水的力氣」
        { l: 2, at: 1.8, fx: 'hearts', id: 'huBoatman' }                 // 「比我大！」
      ]
    }
  ]
});
