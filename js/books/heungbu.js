/* 燕子送的葫蘆：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 heungbu-script.js。
   角色 id 一律 hb 開頭。合在一起的圖算說話那個人的姿勢：
     saw-gourd（弟弟和鄰居大叔拉鋸子鋸金葫蘆）算弟弟 saw；brothers-saw（哥哥在左、弟弟在右一起鋸）算哥哥 together；
     nolbu-saw（哥哥一個人鋸灰葫蘆）算哥哥 saw；heungbu-feed（弟弟用竹夾子餵籃子裡的燕子）算燕子 basket（第 3 頁燕子說話）；
     heungbu-scoop、heungbu-seed、heungbu-lantern 裡的燕子是弟弟那張圖的一部分。
   方向：弟弟 sweep 身體朝左（翻面＝朝右）、scoop 朝左、seed／share 朝右、lantern 朝左彎腰伸手；
   哥哥 rice 坐米袋眼睛往右瞄、lure／blush／wet／sigh／sorry 朝右、stop 朝左；燕子 tilt／seed／cheer 朝左；
   燕子爸媽往右下看；南飛的一家往右上飛；村民、小孩朝左；gourd-wind 葫蘆在左下、風和帽子往右上。
   大小（站姿 h）：弟弟、哥哥 48 左右（哥哥矮胖但帽子高）；蹲、跪、坐、彎腰用 k 縮。
   背景：bg-village 地面 y 66 以下（左大瓦房、右茅草屋）；bg-hut-spring 燕子窩 x 10–19、y 35–44，草地 y 68 以下；
   bg-hut-inside 窗外藍天 x 53–88、y 22–57，地板 y 72 以下；bg-hut-gourds 兩個掛著的金葫蘆 x 36–77、y 30–70；
   bg-nolbu-eaves 右邊樹枝 y 40（x 60–88），金鳥屋 x 20–50；bg-nolbu-yard 米袋山 x 0–25、灰葫蘆 x 28–80；
   bg-nolbu-night 台階 x 15–52、y 62–80；bg-village-summer 地面 y 70 以下。
   第 10 頁哥哥所有站姿都戴帽子：帽子被風吹走前他先跑出畫面右邊，風吹走的帽子是 gourd-wind 那張圖裡的。 */
StoryData.addBook('heungbu', {
  color: '#F7C948',
  cover: { bg: 'bg-hut-spring.jpg', actor: 'hbHeungbu', pose: 'seed' },
  voices: {
    '弟弟': { actor: 'hbHeungbu', color: '#9AD58C' },
    '哥哥': { actor: 'hbNolbu', color: '#7E9CEB' },
    '燕子': { actor: 'hbSwallow', color: '#FF9A9A' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉，所以臉在上面、表情普通的放第一個
    hbHeungbu: {
      sweep: { src: 'heungbu-sweep.png' },                 // 拿竹掃把，身體朝左、臉朝前
      scoop: { src: 'heungbu-scoop.png', k: 0.82 },        // 蹲著雙手捧受傷的小燕子，朝左
      seed: { src: 'heungbu-seed.png' },                   // 燕子停在右手指上，左手接種子
      share: { src: 'heungbu-share.png' },                 // 抱米、往右遞棉衣
      lantern: { src: 'heungbu-lantern.png', k: 0.95 },    // 提燈籠彎腰往左下伸手，燕子在肩上
      saw: { src: 'saw-gourd.png', k: 0.95 }               // 跟鄰居大叔（右）拉鋸子鋸金葫蘆
    },
    hbNolbu: {
      rice: { src: 'nolbu-rice.png' },                     // 坐在米袋上抱一袋米（連米袋）
      lure: { src: 'nolbu-lure.png' },                     // 往右上招手假笑，鳥籠藏在身後（左）
      blush: { src: 'nolbu-blush.png' },                   // 舉鳥籠、抓頭臉紅
      saw: { src: 'nolbu-saw.png', k: 0.85 },              // 一個人鋸灰葫蘆（葫蘆在右）
      stop: { src: 'nolbu-stop.png', k: 0.9 },             // 張開手往左攔
      wet: { src: 'nolbu-wet-run.png', k: 1.05 },          // 溼答答抱頭往右跑（連水滴）
      sigh: { src: 'nolbu-sigh.png', k: 0.8 },             // 沒帽子、坐著撐臉嘆氣
      sorry: { src: 'nolbu-sorry.png', k: 0.92 },          // 彎腰鞠躬，朝右
      together: { src: 'brothers-saw.png' }                // 跟弟弟（右）一起鋸，白米流出來
    },
    hbSwallow: {
      tilt: { src: 'swallow-tilt.png' },                   // 停著歪頭往左下瞄
      cheer: { src: 'swallow-cheer.png' },                 // 張開翅膀飛、喊口號，朝左
      seed: { src: 'swallow-seed.png' },                   // 認真、種子從嘴巴往左下掉
      basket: { src: 'heungbu-feed.png' }                  // 弟弟跪著餵籃子裡的燕子（連弟弟，第 3 頁 h 直接照跪著的弟弟給）
    },
    hbParents: { look: { src: 'swallow-parents.png' } },   // 燕子爸媽並排往右下看
    hbSouth: { fly: { src: 'swallows-south.png' } },       // 一家三口往右上飛
    hbVillagers: { share: { src: 'villagers-share.png' } },// 大叔、老奶奶、小女孩、小男孩，朝左
    hbKids: { bowls: { src: 'kids-bowls.png' } },          // 三個小孩捧碗，朝左
    hbGourds: { open: { src: 'gourds-open.png' } },        // 三個打開的金葫蘆：米、棉衣、金塊
    hbGoats: { eat: { src: 'goats-eat.png' } },            // 五隻小山羊吃米袋的米
    hbCloud: { rain: { src: 'cloud-rain.png' } },          // 調皮小烏雲下雨
    hbWind: { blow: { src: 'gourd-wind.png' } }            // 裂開的灰葫蘆吹出旋風，帽子往右上飛走
  },
  taps: {
    hbHeungbu: ['hop', 'hearts'],
    hbNolbu: ['wiggle', 'sparkle'],
    hbSwallow: ['hop', 'notes'],
    hbParents: ['nod', 'hearts'],
    hbSouth: ['wiggle', 'notes'],
    hbVillagers: ['hop', 'hearts'],
    hbKids: ['hop', 'hearts'],
    hbGourds: ['wiggle', 'sparkle'],
    hbGoats: ['wiggle', 'notes'],
    hbCloud: ['wiggle', 'spout'],
    hbWind: ['wiggle', 'puff']
  },
  pages: [
    { // 1 韓國的小村子：左邊大瓦房，哥哥坐在米袋上抱著米；右邊小茅草屋，弟弟拿掃把笑咪咪
      bg: 'bg-village.jpg',
      actors: [
        { id: 'hbNolbu', pose: 'rice', x: 24, y: 95, h: 46 },
        { id: 'hbHeungbu', pose: 'sweep', x: 80, y: 94, h: 48 }
      ],
      cues: [
        { l: 0, at: 1.9, id: 'hbNolbu', anim: 'nod' },                     // 「兄」
        { l: 0, at: 2.2, id: 'hbHeungbu', anim: 'nod' },                   // 「弟」
        { l: 1, id: 'hbNolbu', anim: 'hop' },                               // 「哥哥住大房子」
        { l: 1, at: 0.5, fx: 'sparkle', x: 26, y: 30 },
        { l: 1, at: 2.0, fx: 'sparkle', x: 49, y: 42 },                    // 「好多米」
        { l: 1, at: 2.7, id: 'hbNolbu', anim: 'wiggle' },                  // 「不分給別人」
        { l: 2, id: 'hbHeungbu', anim: 'hop' },                             // 「弟弟住小草屋」
        { l: 2, at: 0.8, fx: 'sparkle', x: 79, y: 34 },
        { l: 2, at: 3.1, fx: 'hearts', id: 'hbHeungbu' },                  // 「對大家很好」
        { l: 3, id: 'hbNolbu', anim: 'wiggle' },                            // 「我的米，都是我的！」
        { l: 3, at: 1.8, id: 'hbNolbu', anim: 'nod' },                     // 「誰也別想拿！」
        { l: 3, at: 2.5, id: 'hbNolbu', anim: 'wiggle' }
      ]
    },
    { // 2 茅草屋簷下的燕子窩：小燕子學飛跌到草地上；弟弟放下掃把蹲下來捧起她，燕子爸媽在窩裡往下看
      bg: 'bg-hut-spring.jpg',
      actors: [
        { id: 'hbParents', pose: 'look', x: 14.5, y: 41.5, h: 13 },
        { id: 'hbSwallow', pose: 'tilt', x: 23, y: 42, h: 9, flip: true },
        { id: 'hbHeungbu', pose: 'sweep', x: 82, y: 95, h: 48 }
      ],
      cues: [
        { l: 0, at: 1.4, id: 'hbParents', anim: 'nod' },                   // 「一家燕子」
        { l: 0, at: 1.6, id: 'hbSwallow', anim: 'hop' },
        { l: 0, at: 2.1, id: 'hbHeungbu', anim: 'nod' },                   // 「弟弟的屋簷下」
        { l: 1, at: 1.0, id: 'hbSwallow', pose: 'cheer', x: 34, y: 52, h: 11, dur: 0.7 },   // 「學飛」
        { l: 1, at: 1.8, id: 'hbSwallow', pose: 'tilt', x: 44, y: 90, h: 12, dur: 0.5 },    // 「跌到草地上」
        { l: 1, at: 2.3, id: 'hbSwallow', anim: 'wiggle' },
        { l: 1, at: 2.4, id: 'hbParents', anim: 'wiggle' },
        { l: 1, at: 3.1, id: 'hbHeungbu', x: 58, dur: 1.0 },              // 「翅膀受傷了」弟弟走過來
        { l: 2, id: 'hbSwallow', hide: true },                              // 「小燕子，別怕」捧在手心
        { l: 2, id: 'hbHeungbu', pose: 'scoop', x: 52 },
        { l: 2, at: 0.8, id: 'hbParents', anim: 'nod' },
        { l: 2, at: 1.6, fx: 'hearts', id: 'hbHeungbu' }                   // 「我來幫妳」
      ]
    },
    { // 3 茅草屋裡：弟弟用竹夾子餵籃子裡包著布條的小燕子；秋天，燕子一家從窗外往南飛，弟弟看著
      bg: 'bg-hut-inside.jpg',
      actors: [
        { id: 'hbSwallow', pose: 'basket', x: 42, y: 95, h: 50 },
        { id: 'hbHeungbu', pose: 'sweep', x: 30, y: 96, h: 54, flip: true, hidden: true },
        { id: 'hbSouth', pose: 'fly', x: 62, y: 58, h: 22, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.2, id: 'hbSwallow', anim: 'nod' },                   // 「包好她的翅膀」
        { l: 0, at: 3.0, id: 'hbSwallow', anim: 'nod' },                   // 「每天抓小蟲餵她」
        { l: 1, id: 'hbSwallow', anim: 'hop' },                             // 「謝謝你」
        { l: 1, at: 1.5, fx: 'hearts', x: 54, y: 60 },                     // 「不痛了」
        { l: 2, id: 'hbSwallow', hide: true },                              // 「秋天到了」
        { l: 2, id: 'hbHeungbu', show: true },
        { l: 2, at: 1.3, id: 'hbSouth', show: true },                       // 「小燕子跟著家人」
        { l: 2, at: 1.3, id: 'hbSouth', x: 76, y: 48, h: 22, dur: 2.8 },
        { l: 2, at: 2.2, id: 'hbHeungbu', anim: 'nod' },
        { l: 2, at: 3.7, fx: 'notes', x: 80, y: 30 }                       // 「南方」
      ]
    },
    { // 4 第二年春天，桃花開了：小燕子飛回來停在弟弟手指上，把金色種子放在他手心
      bg: 'bg-hut-spring.jpg',
      actors: [
        { id: 'hbHeungbu', pose: 'sweep', x: 44, y: 95, h: 52, flip: true },
        { id: 'hbSwallow', pose: 'cheer', x: 96, y: 26, h: 12, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.4, id: 'hbSwallow', show: true },                     // 「小燕子飛回來了」
        { l: 0, at: 1.4, id: 'hbSwallow', x: 54, y: 58, h: 12, dur: 1.4 },
        { l: 0, at: 2.4, id: 'hbHeungbu', anim: 'hop' },
        { l: 1, id: 'hbSwallow', anim: 'hop' },                             // 「我從南方帶了」
        { l: 1, at: 1.4, fx: 'sparkle', id: 'hbSwallow' },                 // 「葫蘆種子」
        { l: 1, at: 2.4, id: 'hbSwallow', hide: true },                     // 「送給你！」停到手指上
        { l: 1, at: 2.4, id: 'hbHeungbu', pose: 'seed', flip: false },
        { l: 1, at: 2.6, fx: 'sparkle', x: 48, y: 64 },
        { l: 2, id: 'hbHeungbu', anim: 'hop' },                             // 「好漂亮的種子！」
        { l: 2, at: 1.8, id: 'hbHeungbu', anim: 'nod' },                   // 「我們一起」
        { l: 2, at: 2.4, fx: 'sparkle', x: 55, y: 90 }                     // 「埋進土裡」
      ]
    },
    { // 5 夏天快結束：屋頂上掛著兩個金葫蘆，弟弟和鄰居大叔拉大鋸子鋸地上那一個；小燕子在旁邊飛、喊口號
      bg: 'bg-hut-gourds.jpg',
      actors: [
        { id: 'hbHeungbu', pose: 'saw', x: 50, y: 97, h: 44 },
        { id: 'hbSwallow', pose: 'cheer', x: 87, y: 50, h: 15, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.8, id: 'hbSwallow', anim: 'hop' },                   // 「葫蘆藤爬滿屋頂」
        { l: 0, at: 2.9, fx: 'sparkle', x: 46, y: 46 },                    // 「三」
        { l: 0, at: 3.2, fx: 'sparkle', x: 67, y: 46 },                    // 「個」
        { l: 0, at: 3.6, fx: 'sparkle', x: 50, y: 76 },                    // 「好大的葫蘆」
        { l: 1, id: 'hbHeungbu', anim: 'hop' },                             // 「我們把葫蘆鋸開吧！」
        { l: 1, at: 0.9, id: 'hbHeungbu', anim: 'wiggle' },
        { l: 2, id: 'hbSwallow', anim: 'hop' },                             // 「嘿喲」
        { l: 2, at: 0.05, id: 'hbHeungbu', anim: 'wiggle' },
        { l: 2, at: 0.35, id: 'hbSwallow', anim: 'hop' },                  // 「嘿喲」
        { l: 2, at: 0.8, id: 'hbHeungbu', anim: 'wiggle' },
        { l: 2, at: 1.2, id: 'hbSwallow', anim: 'hop' },                   // 「鋸葫蘆！」
        { l: 2, at: 1.6, id: 'hbHeungbu', anim: 'wiggle' },
        { l: 2, at: 1.7, fx: 'notes', id: 'hbSwallow' }
      ]
    },
    { // 6 三個葫蘆打開：白米、棉衣、金子；弟弟抱米遞棉衣，招呼村裡的大叔、老奶奶和小孩一起分
      bg: 'bg-hut-vines.jpg',
      actors: [
        { id: 'hbGourds', pose: 'open', x: 20, y: 91, h: 32, loop: 'still' },
        { id: 'hbHeungbu', pose: 'share', x: 47, y: 96, h: 50 },
        { id: 'hbVillagers', pose: 'share', x: 79, y: 96, h: 42 }
      ],
      cues: [
        { l: 0, at: 1.6, id: 'hbGourds', anim: 'wiggle' },                 // 「跑出好多白米」
        { l: 0, at: 1.7, fx: 'sparkle', x: 9, y: 77 },
        { l: 1, at: 1.0, fx: 'sparkle', x: 20, y: 77 },                    // 「第二個跑出溫暖的衣服」
        { l: 1, at: 1.9, id: 'hbVillagers', anim: 'nod' },
        { l: 1, at: 3.6, fx: 'sparkle', x: 31, y: 77 },                    // 「第三個跑出金子！」
        { l: 1, at: 3.7, id: 'hbGourds', anim: 'wiggle' },
        { l: 2, id: 'hbHeungbu', anim: 'hop' },                             // 「太好了！」
        { l: 2, at: 0.9, id: 'hbVillagers', anim: 'hop' },                 // 「大家快來」
        { l: 2, at: 1.8, fx: 'hearts', x: 62, y: 52 },                     // 「一起分！」
        { l: 2, at: 2.0, id: 'hbHeungbu', anim: 'nod' }
      ]
    },
    { // 7 哥哥家屋簷下掛著誇張的金鳥屋：哥哥跑來對樹枝上的小燕子招手假笑，背後藏著鳥籠；小燕子歪頭看
      bg: 'bg-nolbu-eaves.jpg',
      actors: [
        { id: 'hbSwallow', pose: 'tilt', x: 68, y: 41.5, h: 15 },
        { id: 'hbNolbu', pose: 'lure', x: -20, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, at: 1.3, id: 'hbNolbu', x: 38, dur: 1.4 },                // 「馬上跑來」
        { l: 0, at: 2.3, id: 'hbSwallow', anim: 'nod' },                   // 「找燕子」
        { l: 1, id: 'hbNolbu', anim: 'hop' },                               // 「小燕子，來我家住嘛！」
        { l: 1, at: 0.4, fx: 'sparkle', x: 35, y: 32 },
        { l: 1, at: 2.1, id: 'hbNolbu', anim: 'nod' },                     // 「我給妳好吃的！」
        { l: 1, at: 2.6, fx: 'hearts', id: 'hbNolbu' },
        { l: 2, at: 1.0, id: 'hbNolbu', anim: 'wiggle' },                  // 「他身後」
        { l: 2, at: 2.0, fx: 'sparkle', x: 26, y: 76 },                    // 「鳥籠」
        { l: 3, id: 'hbSwallow', anim: 'nod' },                             // 「你身後拿的是什麼呀？」
        { l: 3, at: 1.1, id: 'hbSwallow', anim: 'hop' }
      ]
    },
    { // 8 同一個屋簷下：哥哥舉起鳥籠臉紅抓頭；小燕子很認真，把灰色種子丟到哥哥腳邊；哥哥以為是金子
      bg: 'bg-nolbu-eaves.jpg',
      actors: [
        { id: 'hbSwallow', pose: 'tilt', x: 68, y: 41.5, h: 15 },
        { id: 'hbNolbu', pose: 'blush', x: 40, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, id: 'hbNolbu', anim: 'wiggle' },                            // 「這個嘛」
        { l: 0, at: 1.0, id: 'hbNolbu', anim: 'nod' },                     // 「這是，這是」
        { l: 0, at: 2.4, id: 'hbNolbu', anim: 'hop' },                     // 「新家！」
        { l: 1, id: 'hbSwallow', anim: 'nod' },                             // 「你不是想照顧我」
        { l: 1, at: 1.8, id: 'hbSwallow', anim: 'nod' },                   // 「你想要的是寶物」
        { l: 2, id: 'hbSwallow', pose: 'seed', y: 42 },                     // 「這顆種子送你」
        { l: 2, at: 0.6, fx: 'sparkle', x: 55, y: 90 },
        { l: 2, at: 1.8, id: 'hbSwallow', anim: 'nod' },                   // 「它會給你最需要的東西」
        { l: 3, id: 'hbNolbu', pose: 'lure', anim: 'hop' },                 // 「嘿，一定是一大堆金子！」
        { l: 3, at: 1.4, fx: 'sparkle', x: 46, y: 34 },
        { l: 3, at: 2.0, id: 'hbNolbu', anim: 'wiggle' }
      ]
    },
    { // 9 哥哥家院子：屋頂掛著灰葫蘆，哥哥一個人滿頭大汗鋸地上那個；跑出一群小山羊吃光米袋裡的米
      bg: 'bg-nolbu-yard.jpg',
      actors: [
        { id: 'hbNolbu', pose: 'saw', x: 58, y: 96, h: 48 },
        { id: 'hbGoats', pose: 'eat', x: 68, y: 90, h: 12, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'sparkle', x: 36, y: 34 },                    // 「哥哥的葫蘆也變大了」
        { l: 0, at: 1.2, fx: 'sparkle', x: 71, y: 34 },
        { l: 0, at: 2.4, id: 'hbNolbu', anim: 'nod' },                     // 「他拿出鋸子」
        { l: 1, id: 'hbNolbu', anim: 'wiggle' },                            // 「嘿喲」
        { l: 1, at: 0.25, id: 'hbNolbu', anim: 'wiggle' },                 // 「嘿喲」
        { l: 1, at: 1.1, id: 'hbNolbu', anim: 'wiggle' },                  // 「鋸葫蘆！」
        { l: 2, at: 1.0, id: 'hbGoats', show: true },                       // 「跑出一群小山羊」
        { l: 2, at: 1.0, fx: 'puff', x: 64, y: 72 },
        { l: 2, at: 1.0, id: 'hbGoats', x: 20, y: 95, h: 26, dur: 1.4 },
        { l: 2, at: 3.1, id: 'hbGoats', anim: 'wiggle' },                  // 「全吃光了！」
        { l: 2, at: 3.6, id: 'hbGoats', anim: 'wiggle' },
        { l: 3, id: 'hbNolbu', pose: 'stop', x: 50, anim: 'hop' },          // 「不要吃！」
        { l: 3, at: 0.9, id: 'hbNolbu', anim: 'wiggle' },                  // 「那是我的米！」
        { l: 3, at: 1.2, id: 'hbGoats', anim: 'nod' }
      ]
    },
    { // 10 米袋都扁了：第二個葫蘆飄出小烏雲追著哥哥下雨，哥哥抱頭往右跑；第三個葫蘆吹出大風，帽子飛走
      bg: 'bg-nolbu-yard-flat.jpg',
      actors: [
        { id: 'hbNolbu', pose: 'wet', x: 30, y: 97, h: 48 },
        { id: 'hbCloud', pose: 'rain', x: 30, y: 50, h: 28, loop: 'float', hidden: true },
        { id: 'hbWind', pose: 'blow', x: 41, y: 97, h: 72, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.8, id: 'hbCloud', show: true },                       // 「飄出一朵小烏雲」
        { l: 0, at: 1.8, fx: 'sparkle', x: 30, y: 34 },
        { l: 0, at: 3.6, id: 'hbNolbu', x: 60, dur: 1.2 },                // 「追著哥哥下雨」
        { l: 0, at: 3.7, id: 'hbCloud', x: 60, dur: 1.3 },
        { l: 1, id: 'hbNolbu', anim: 'wiggle' },                            // 「哎呀」
        { l: 1, at: 0.7, id: 'hbNolbu', x: 78, dur: 0.8 },                // 「別跟著我！」
        { l: 1, at: 0.8, id: 'hbCloud', x: 78, dur: 1.0 },
        { l: 1, at: 2.0, id: 'hbNolbu', anim: 'wiggle' },                  // 「我全身都溼了！」
        { l: 1, at: 2.6, fx: 'spout', id: 'hbNolbu' },
        { l: 1, at: 3.4, id: 'hbNolbu', x: 118, dur: 0.9 },               // 跑出畫面右邊
        { l: 1, at: 3.5, id: 'hbCloud', x: 118, dur: 1.0 },
        { l: 2, at: 1.4, id: 'hbWind', show: true },                        // 「吹出一陣大風」
        { l: 2, at: 1.4, fx: 'puff', x: 22, y: 78 },
        { l: 2, at: 2.2, id: 'hbWind', anim: 'wiggle' },
        { l: 2, at: 2.4, fx: 'puff', x: 32, y: 56 },
        { l: 2, at: 3.1, fx: 'sparkle', x: 46, y: 33 },                    // 「把他的帽子吹走了」
        { l: 2, at: 3.4, id: 'hbWind', anim: 'wiggle' }
      ]
    },
    { // 11 晚上，大瓦房門口：哥哥溼答答、沒帽子，坐在台階上嘆氣；弟弟提燈籠走過來，彎腰伸手要拉他
      bg: 'bg-nolbu-night.jpg',
      actors: [
        { id: 'hbNolbu', pose: 'sigh', x: 33, y: 81, h: 48 },
        { id: 'hbHeungbu', pose: 'lantern', x: 112, y: 97, h: 50 }
      ],
      cues: [
        { l: 0, at: 1.8, id: 'hbNolbu', anim: 'wiggle' },                  // 「又冷又餓」
        { l: 0, at: 2.9, id: 'hbHeungbu', x: 62, dur: 1.8 },              // 弟弟提燈籠走過來
        { l: 0, at: 3.8, fx: 'puff', id: 'hbNolbu' },                      // 「嘆氣」
        { l: 1, id: 'hbHeungbu', anim: 'nod' },                             // 「哥哥，來我家吃熱飯吧」
        { l: 1, at: 1.2, id: 'hbHeungbu', anim: 'nod' },
        { l: 2, id: 'hbNolbu', anim: 'nod' },                               // 「我從來不分米給你」
        { l: 2, at: 2.4, id: 'hbNolbu', anim: 'wiggle' },                  // 「你怎麼對我這麼好？」
        { l: 3, id: 'hbHeungbu', anim: 'nod' },                             // 「你是我哥哥呀」
        { l: 3, at: 0.6, fx: 'hearts', x: 49, y: 56 }
      ]
    },
    { // 12 隔年夏天快結束：哥哥向小燕子鞠躬道歉；兄弟一起鋸金葫蘆，白米流出來，小孩捧碗排隊，燕子在頭上飛
      bg: 'bg-village-summer.jpg',
      actors: [
        { id: 'hbNolbu', pose: 'sorry', x: 38, y: 95, h: 48 },
        { id: 'hbSwallow', pose: 'cheer', x: 66, y: 50, h: 16, loop: 'float' },
        { id: 'hbKids', pose: 'bowls', x: 84, y: 96, h: 30, hidden: true }
      ],
      cues: [
        { l: 0, id: 'hbNolbu', anim: 'nod' },                               // 「小燕子」
        { l: 0, at: 1.1, id: 'hbNolbu', anim: 'nod' },                     // 「對不起」
        { l: 0, at: 4.4, id: 'hbNolbu', anim: 'nod' },                     // 「學會分享」
        { l: 1, id: 'hbSwallow', anim: 'hop' },                             // 「好！」
        { l: 1, at: 1.3, fx: 'sparkle', x: 42, y: 37 },                    // 「兩家都去住」（瓦房屋簷下的泥土窩）
        { l: 1, at: 1.6, fx: 'hearts', id: 'hbSwallow' },
        { l: 2, id: 'hbNolbu', pose: 'together', x: 46, y: 96 },            // 「嘿喲，嘿喲，鋸葫蘆！」
        { l: 2, id: 'hbSwallow', x: 46, y: 36, h: 15, dur: 0.8 },
        { l: 2, id: 'hbKids', show: true },
        { l: 2, at: 0.1, id: 'hbNolbu', anim: 'wiggle' },
        { l: 2, at: 0.5, id: 'hbNolbu', anim: 'wiggle' },
        { l: 2, at: 1.2, id: 'hbNolbu', anim: 'wiggle' },
        { l: 3, at: 0.6, fx: 'sparkle', x: 46, y: 82 },                    // 「跑出好多白米」
        { l: 3, at: 2.0, id: 'hbKids', anim: 'hop' },                      // 「大家一起分！」
        { l: 3, at: 2.3, fx: 'hearts', x: 72, y: 50 },
        { l: 3, at: 2.5, id: 'hbSwallow', anim: 'spin' }
      ]
    }
  ]
});
