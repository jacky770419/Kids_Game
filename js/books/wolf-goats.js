/* 大野狼和七隻小羊：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 wolf-goats-script.js。
   大野狼沿用《小紅帽》的灰狼（黑眼睛），羊都是兩腳站。六隻哥哥姊姊是群像（kids-*，wgKids，鈴鐺紅橙黃綠藍紫），
   最小的小羊（粉紅鈴鐺＋粉紅小花）另外一個角色 wgLittle；kids-bells（p15）和 family-hug（p16）七隻畫在一起，那兩頁不另放 wgLittle。
   family-hug 算羊媽媽的姿勢（她說最多話）；mom-shadow（窗外的剪影）也算羊媽媽，這樣「青草香，鈴鐺響！」亮的是那個影子。
   窗戶上的狼腳掌 paw-gray／paw-white 是道具 wgPaw，疊在 bg-door-split 右半的小窗上。
   方向：狼 knock／peek／paw／wknock／honey／sing／sneeze／admire／scratch／stomp／search／listen 朝右，snore 朝左坐、leap 往左上跳；
   小羊群像 nod／shake／cheer／door／laugh／out 朝左（看門），hop、bells 朝右；最小的 proud／block／scared 朝右，ask／chair／tiptoe 朝左；
   媽媽 remind／whisper／surprise／pot 朝右。
   背景：bg-door-split 中間 x 50 分開：左半屋外（大樹 x 0–15、小窗 x 19–32、y 32–52、門 x 34–48），右半屋裡（門 x 52–65、門把 y 52、
   小窗 x 71–89、y 25–47、右邊桌角 x 90 以後），地面 y 67 以下；客廳（bg-living／hide／noon／open）大鐘在 x 87–99、最下面的小門 x 89–97、y 46–58，
   搖椅（只有 bg-living、bg-hide 有）x 76–89，大窗 x 33–55、小窗 x 25–32、y 20–33（p13 媽媽的影子疊在這），地板 y 60 以下空著；
   bg-living-sunset 構圖往右挪一點、地板 y 70 以下；大鐘特寫 bg-clock 的小空間 x 33–65、y 37–58。 */
StoryData.addBook('wolf-goats', {
  color: '#7EC8E3',
  cover: { bg: 'bg-cottage.jpg', actor: 'wgLittle', pose: 'proud' },
  voices: {
    '羊媽媽': { actor: 'wgMom', color: '#8EC2F5' },
    '小羊們': { actor: 'wgKids', color: '#FFD27A' },
    '最小的小羊': { actor: 'wgLittle', color: '#FF9EC4' },
    '大野狼': { actor: 'wgWolf', color: '#B5B5C3' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    wgMom: {
      remind: { src: 'mom-remind.png' },        // 蹲著豎手指叮嚀，掛空籃子
      whisper: { src: 'mom-whisper.png' },      // 彎腰說悄悄話
      hugone: { src: 'mom-hug-one.png' },       // 單膝蹲抱住最小的小羊（兩個一張圖）
      shadow: { src: 'mom-shadow.png' },        // 窗外的剪影
      surprise: { src: 'mom-surprise.png' },    // 滿滿一籃青菜、驚訝招手
      pot: { src: 'mom-pot.png' },              // 敲鍋子
      hug: { src: 'family-hug.png' }            // 抱著七隻小羊（八個一張圖）
    },
    wgKids: {
      nod: { src: 'kids-nod.png' },
      hop: { src: 'kids-hop.png' },
      shake: { src: 'kids-shake.png' },
      cheer: { src: 'kids-cheer.png' },
      door: { src: 'kids-door.png' },           // 紅鈴鐺老大往左上伸手碰門把
      laugh: { src: 'kids-laugh.png' },
      scatter: { src: 'kids-scatter.png' },
      out: { src: 'kids-tiptoe-out.png' },
      bells: { src: 'kids-bells.png' }          // 七隻一起搖鈴鐺（含最小的）
    },
    wgLittle: {
      proud: { src: 'littlest-proud.png' },
      ask: { src: 'littlest-ask.png' },
      chair: { src: 'littlest-chair-point.png' },   // 連椅子
      block: { src: 'littlest-block.png' },
      scared: { src: 'littlest-scared.png' },
      shh: { src: 'littlest-shh.png' },
      tiptoe: { src: 'littlest-tiptoe.png' }
    },
    wgWolf: {
      knock: { src: 'wolf-knock.png' },
      peek: { src: 'wolf-peek.png' },
      honey: { src: 'wolf-honey.png' },
      sing: { src: 'wolf-sing.png' },
      paw: { src: 'wolf-paw-up.png' },
      sneeze: { src: 'wolf-sneeze.png' },       // 連麵粉袋
      admire: { src: 'wolf-admire.png' },
      wknock: { src: 'wolf-white-knock.png' },
      scratch: { src: 'wolf-scratch.png' },
      stomp: { src: 'wolf-stomp.png' },
      search: { src: 'wolf-search.png' },
      listen: { src: 'wolf-listen.png' },
      snore: { src: 'wolf-snore.png' },         // 連搖椅
      leap: { src: 'wolf-leap.png' }
    },
    wgPaw: {
      gray: { src: 'paw-gray.png' },
      white: { src: 'paw-white.png' }
    }
  },
  taps: {
    wgMom: ['nod', 'hearts'],
    wgKids: ['hop', 'notes'],
    wgLittle: ['hop', 'hearts'],
    wgWolf: ['wiggle', 'sparkle'],
    wgPaw: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 森林邊的小木屋：六隻小羊在門前右邊蹦蹦跳跳，最小的站在最前面抬頭挺胸
      bg: 'bg-cottage.jpg',
      actors: [
        { id: 'wgKids', pose: 'hop', x: 69, y: 93, h: 32 },
        { id: 'wgLittle', pose: 'proud', x: 32, y: 98, h: 26 }
      ],
      cues: [
        { l: 0, at: 3.0, id: 'wgKids', anim: 'hop' },               // 「七隻小羊」
        { l: 1, at: 1.4, fx: 'notes', id: 'wgKids' },               // 「戴著鈴鐺」
        { l: 1, at: 3.0, id: 'wgKids', anim: 'hop' },               // 「叮噹響」
        { l: 1, at: 3.2, fx: 'notes', x: 82, y: 64 },
        { l: 2, id: 'wgKids', anim: 'hop' },                         // 「我們是七隻小羊！」
        { l: 2, at: 0.9, id: 'wgKids', anim: 'hop' },
        { l: 3, id: 'wgLittle', anim: 'hop' },                       // 「我最小」
        { l: 3, at: 1.8, id: 'wgLittle', anim: 'nod' },              // 「很聰明！」
        { l: 3, at: 2.0, fx: 'sparkle', id: 'wgLittle' }
      ]
    },
    { // 2 客廳：媽媽掛著空籃子蹲下來豎手指叮嚀；小羊們點頭跟著說，最小的轉向媽媽
      bg: 'bg-living.jpg',
      actors: [
        { id: 'wgMom', pose: 'remind', x: 27, y: 96, h: 48 },
        { id: 'wgLittle', pose: 'proud', flip: true, x: 49, y: 98, h: 27 },
        { id: 'wgKids', pose: 'nod', x: 74, y: 97, h: 52 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'wgMom', anim: 'nod' },                 // 「媽媽要去市場買青菜」
        { l: 0, at: 2.4, id: 'wgMom', anim: 'nod' },                 // 「很快就回來」
        { l: 1, at: 1.4, id: 'wgMom', anim: 'nod' },                 // 「誰來敲門」
        { l: 1, at: 2.6, id: 'wgMom', anim: 'nod' },                 // 「都不要開」
        { l: 2, id: 'wgKids', anim: 'nod' },                         // 「媽媽不在家」
        { l: 2, at: 1.1, id: 'wgKids', anim: 'nod' },                // 「不開門！」
        { l: 3, id: 'wgLittle', anim: 'hop' },                       // 「我記住了」
        { l: 3, at: 1.5, id: 'wgLittle', anim: 'nod' },              // 「誰來都不開！」
        { l: 3, at: 1.7, fx: 'sparkle', id: 'wgLittle' }
      ]
    },
    { // 3 客廳：媽媽彎腰說悄悄話（暗號），小羊們湊過來；媽媽抱抱最小的，提著空籃子出門
      bg: 'bg-living.jpg',
      actors: [
        { id: 'wgMom', pose: 'whisper', x: 28, y: 96, h: 54 },
        { id: 'wgLittle', pose: 'ask', x: 50, y: 98, h: 26 },
        { id: 'wgKids', pose: 'nod', x: 74, y: 97, h: 52 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'wgMom', anim: 'nod' },                 // 「媽媽回來的時候」
        { l: 0, at: 2.5, fx: 'sparkle', x: 40, y: 34 },              // 「暗號」
        { l: 0, at: 2.6, id: 'wgKids', anim: 'nod' },
        { l: 1, id: 'wgLittle', anim: 'wiggle' },                    // 「暗號是什麼？」
        { l: 2, at: 0.3, id: 'wgMom', anim: 'nod' },                 // 「祕密話」
        { l: 2, at: 2.6, fx: 'notes', id: 'wgMom' },                 // 「青草香」
        { l: 2, at: 3.6, fx: 'notes', id: 'wgKids' },                // 「鈴鐺響」
        { l: 2, at: 4.6, id: 'wgMom', anim: 'nod' },                 // 「別人都不知道喔！」
        { l: 3, id: 'wgKids', anim: 'nod' },                         // 小羊們小聲跟著說
        { l: 3, at: 0.9, id: 'wgKids', anim: 'nod' },
        { l: 3, at: 0.2, id: 'wgLittle', anim: 'nod' },
        { l: 4, at: 0.6, id: 'wgLittle', hide: true },               // 「抱了抱」
        { l: 4, at: 0.6, id: 'wgMom', pose: 'hugone', x: 35, h: 50 },
        { l: 4, at: 0.9, fx: 'hearts', id: 'wgMom' },
        { l: 4, at: 2.2, id: 'wgLittle', pose: 'proud', flip: true, show: true },   // 「就出門了」
        { l: 4, at: 2.2, id: 'wgMom', pose: 'whisper', flip: true, h: 54 },
        { l: 4, at: 2.3, id: 'wgMom', x: 17, dur: 0.8 },
        { l: 4, at: 3.1, id: 'wgMom', hide: true }
      ]
    },
    { // 4 門口（左半屋外、右半屋裡）：大樹後面探出狼頭偷看，走到門口敲門裝媽媽；屋裡小羊們搖頭
      bg: 'bg-door-split.jpg',
      actors: [
        { id: 'wgWolf', pose: 'peek', x: 14, y: 93, h: 40, hidden: true },
        { id: 'wgKids', pose: 'nod', x: 80, y: 97, h: 46 },
        { id: 'wgLittle', pose: 'ask', x: 61, y: 98, h: 24 }
      ],
      cues: [
        { l: 0, at: 0.9, id: 'wgWolf', show: true },                 // 「大樹後面」
        { l: 0, at: 3.3, id: 'wgWolf', anim: 'wiggle' },             // 「偷看」
        { l: 1, id: 'wgWolf', anim: 'hop' },                         // 「是大野狼！」
        { l: 1, at: 1.4, id: 'wgWolf', anim: 'nod' },                // 「舔了一下嘴巴」
        { l: 1, at: 2.6, id: 'wgWolf', pose: 'knock', x: 26, y: 95, h: 44, dur: 0.6 },   // 「走到門口」
        { l: 2, id: 'wgWolf', anim: 'nod' },                         // 「叩、叩、叩！」
        { l: 2, at: 0.1, fx: 'sparkle', x: 41, y: 48 },
        { l: 2, at: 0.3, id: 'wgKids', anim: 'hop' },
        { l: 2, at: 0.3, id: 'wgLittle', anim: 'hop' },
        { l: 3, id: 'wgWolf', anim: 'wiggle' },                      // 「孩子們，媽媽回來了」
        { l: 3, at: 1.8, id: 'wgWolf', anim: 'nod' },                // 「快開門！」
        { l: 4, id: 'wgKids', pose: 'shake', anim: 'wiggle' },       // 「你的聲音好粗」
        { l: 4, at: 1.0, id: 'wgKids', anim: 'wiggle' },
        { l: 4, at: 0.2, id: 'wgLittle', anim: 'wiggle' },
        { l: 4, at: 1.6, id: 'wgKids', anim: 'wiggle' }              // 「你不是媽媽！」
      ]
    },
    { // 5 狼的山洞：抱著大蜂蜜罐往嘴裡倒，捏著嗓子唱啦啦啦；練習敲門、甜甜地說
      bg: 'bg-cave.jpg',
      actors: [
        { id: 'wgWolf', pose: 'honey', x: 42, y: 95, h: 52 }
      ],
      cues: [
        { l: 0, at: 1.4, id: 'wgWolf', anim: 'wiggle' },             // 「喝光了」
        { l: 0, at: 2.6, id: 'wgWolf', anim: 'wiggle' },             // 「蜂蜜」
        { l: 0, at: 2.8, fx: 'sparkle', x: 52, y: 46 },
        { l: 1, id: 'wgWolf', pose: 'sing', x: 44, h: 50 },          // 「啦，啦，啦」
        { l: 1, at: 0.1, fx: 'notes', id: 'wgWolf' },
        { l: 1, at: 0.5, fx: 'notes', id: 'wgWolf' },
        { l: 1, at: 1.9, id: 'wgWolf', anim: 'hop' },                // 「好甜喔！」
        { l: 1, at: 2.0, fx: 'hearts', id: 'wgWolf' },
        { l: 2, at: 0.6, id: 'wgWolf', pose: 'knock', x: 46, h: 48 },    // 「敲門」
        { l: 2, at: 1.5, id: 'wgWolf', anim: 'nod' },                // 「叩、叩、叩！」
        { l: 2, at: 1.5, fx: 'sparkle', x: 64, y: 50 },
        { l: 3, id: 'wgWolf', anim: 'wiggle' },                      // 甜甜的「孩子們」
        { l: 3, at: 0.9, fx: 'hearts', id: 'wgWolf' },
        { l: 3, at: 2.1, id: 'wgWolf', anim: 'nod' }                 // 「快開門！」
      ]
    },
    { // 6 門口：小羊們開心往門跑；最小的站上椅子大喊、指著窗戶；窗上出現灰色大腳掌（外面的狼舉爪），小羊們退後搖頭
      bg: 'bg-door-split.jpg',
      actors: [
        { id: 'wgWolf', pose: 'knock', x: 26, y: 95, h: 44 },
        { id: 'wgKids', pose: 'cheer', x: 74, y: 97, h: 42 },
        { id: 'wgLittle', pose: 'chair', x: 91, y: 98, h: 38, hidden: true },
        { id: 'wgPaw', pose: 'gray', x: 80, y: 46, h: 19, hidden: true, loop: 'still' }
      ],
      cues: [
        { l: 0, id: 'wgKids', anim: 'hop' },                         // 「是媽媽的聲音！」
        { l: 0, at: 0.3, id: 'wgKids', x: 67, dur: 0.8 },
        { l: 1, id: 'wgLittle', show: true, anim: 'hop' },           // 「等一下！」
        { l: 1, at: 0.4, id: 'wgKids', anim: 'wiggle' },
        { l: 1, at: 1.8, id: 'wgLittle', anim: 'nod' },              // 「窗戶上」
        { l: 1, at: 2.6, id: 'wgLittle', anim: 'nod' },              // 「給我們看！」
        { l: 2, id: 'wgWolf', pose: 'paw', x: 16, y: 96, h: 50, dur: 0.5 },   // 「窗戶上，出現…」
        { l: 2, at: 0.6, id: 'wgPaw', show: true, anim: 'hop' },
        { l: 2, at: 2.4, id: 'wgPaw', anim: 'wiggle' },              // 「灰色的大腳」
        { l: 3, id: 'wgKids', pose: 'shake', x: 69, h: 44, anim: 'wiggle' },   // 「媽媽的腳是白色的」
        { l: 3, at: 1.0, id: 'wgLittle', anim: 'nod' },
        { l: 3, at: 1.9, id: 'wgKids', anim: 'wiggle' }              // 「你不是媽媽！」
      ]
    },
    { // 7 麵包店：狼氣呼呼跑進來，前腳伸進麵粉袋，哈啾！看著變白的腳得意偷笑
      bg: 'bg-bakery.jpg',
      actors: [
        { id: 'wgWolf', pose: 'stomp', x: -16, y: 96, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'wgWolf', x: 40, dur: 1.6 },            // 「生氣地跑到麵包店」
        { l: 0, at: 2.0, id: 'wgWolf', anim: 'hop' },
        { l: 1, at: 1.0, id: 'wgWolf', pose: 'sneeze', x: 52, y: 95, h: 50 },   // 「伸進麵粉袋」
        { l: 1, at: 1.4, id: 'wgWolf', anim: 'wiggle' },
        { l: 1, at: 2.9, fx: 'sparkle', x: 60, y: 72 },              // 「變成白色了」
        { l: 2, at: 0.6, id: 'wgWolf', anim: 'wiggle' },             // 「飛進鼻子」
        { l: 2, at: 3.0, id: 'wgWolf', anim: 'hop' },                // 「噴嚏！」
        { l: 2, at: 3.0, fx: 'puff', x: 62, y: 52 },
        { l: 3, id: 'wgWolf', pose: 'admire', x: 48, y: 96, h: 52 },     // 「看著自己的白腳」
        { l: 3, at: 1.0, fx: 'sparkle', x: 50, y: 52 },
        { l: 3, at: 2.4, id: 'wgWolf', anim: 'nod' },                // 「越看越像羊媽媽的腳」
        { l: 4, id: 'wgWolf', anim: 'hop' },                         // 「嘿」
        { l: 4, at: 1.4, id: 'wgWolf', anim: 'nod' }                 // 「一定會開門！」
      ]
    },
    { // 8 門口：狼第三次敲門，白腳搭上窗戶、遮嘴偷笑；屋裡小羊們開心往門口跑
      bg: 'bg-door-split.jpg',
      actors: [
        { id: 'wgWolf', pose: 'wknock', x: 27, y: 95, h: 46 },
        { id: 'wgKids', pose: 'nod', x: 70, y: 97, h: 48 },
        { id: 'wgLittle', pose: 'ask', x: 91, y: 98, h: 25 },
        { id: 'wgPaw', pose: 'white', x: 80, y: 46, h: 19, hidden: true, loop: 'still' }
      ],
      cues: [
        { l: 0, id: 'wgWolf', anim: 'nod' },                         // 「叩、叩、叩！」
        { l: 0, at: 0.1, fx: 'sparkle', x: 41, y: 48 },
        { l: 0, at: 1.7, id: 'wgWolf', anim: 'wiggle' },             // 「第三次」
        { l: 1, id: 'wgWolf', anim: 'wiggle' },                      // 「孩子們，媽媽回來了」
        { l: 1, at: 2.0, id: 'wgWolf', anim: 'nod' },
        { l: 2, id: 'wgWolf', x: 17, y: 96, h: 50, dur: 0.5 },       // 「這一次，窗戶上」
        { l: 2, at: 0.9, id: 'wgPaw', show: true, anim: 'hop' },
        { l: 2, at: 2.0, fx: 'sparkle', id: 'wgPaw' },               // 「白色的腳」
        { l: 3, id: 'wgKids', pose: 'cheer', x: 68, h: 44, dur: 0.8, anim: 'hop' },   // 「是白色的腳，是媽媽！」
        { l: 3, at: 1.3, id: 'wgKids', anim: 'hop' },
        { l: 3, at: 0.6, id: 'wgLittle', anim: 'wiggle' }
      ]
    },
    { // 9 門口：老大的手已經碰到門把，最小的衝過去張開雙手擋門；狼抓頭想不出暗號，小羊們指著牠大笑
      bg: 'bg-door-split.jpg',
      actors: [
        { id: 'wgWolf', pose: 'wknock', x: 27, y: 95, h: 46 },
        { id: 'wgKids', pose: 'door', x: 83, y: 88, h: 38 },
        { id: 'wgLittle', pose: 'ask', x: 94, y: 99, h: 25 }
      ],
      cues: [
        { l: 0, id: 'wgLittle', pose: 'block', x: 60, y: 99, h: 30, dur: 0.4 },   // 「等一下！」
        { l: 0, at: 0.5, id: 'wgLittle', anim: 'hop' },
        { l: 0, at: 1.6, id: 'wgKids', pose: 'nod', x: 79, y: 97, h: 48, dur: 0.4 },
        { l: 0, at: 1.9, id: 'wgLittle', anim: 'nod' },              // 「暗號！」
        { l: 0, at: 2.0, fx: 'sparkle', id: 'wgLittle' },
        { l: 1, id: 'wgKids', anim: 'nod' },                         // 「對！請說暗號！」
        { l: 1, at: 0.6, id: 'wgKids', anim: 'nod' },
        { l: 2, id: 'wgWolf', pose: 'scratch', x: 27, h: 46 },       // 「暗號？這個嘛」
        { l: 2, at: 1.2, id: 'wgWolf', anim: 'wiggle' },
        { l: 2, at: 2.4, id: 'wgWolf', anim: 'hop' },                // 「大野狼最帥！」
        { l: 2, at: 2.6, fx: 'sparkle', id: 'wgWolf' },
        { l: 3, id: 'wgKids', pose: 'laugh', x: 79, h: 50, anim: 'hop' },   // 「錯了！」
        { l: 3, at: 0.3, id: 'wgLittle', anim: 'hop' },
        { l: 3, at: 0.9, id: 'wgWolf', anim: 'wiggle' },             // 「你是大野狼！」
        { l: 3, at: 1.2, id: 'wgKids', anim: 'hop' }
      ]
    },
    { // 10 門口：狼氣得跳腳要找沒關好的窗；最小的喊大家快躲，小羊們慌慌張張往屋裡跑去躲
      bg: 'bg-door-split.jpg',
      actors: [
        { id: 'wgWolf', pose: 'stomp', x: 27, y: 95, h: 46 },
        { id: 'wgKids', pose: 'laugh', x: 80, y: 97, h: 50 },
        { id: 'wgLittle', pose: 'block', x: 60, y: 99, h: 30 }
      ],
      cues: [
        { l: 0, id: 'wgWolf', anim: 'hop' },                         // 「不開門？」
        { l: 0, at: 1.1, id: 'wgWolf', anim: 'hop' },                // 「哼！」
        { l: 0, at: 1.2, fx: 'puff', x: 34, y: 44 },
        { l: 0, at: 1.9, id: 'wgWolf', anim: 'wiggle' },             // 「我來找一找」
        { l: 0, at: 3.0, id: 'wgWolf', anim: 'wiggle' },             // 「哪一扇窗戶沒關好！」
        { l: 1, id: 'wgLittle', pose: 'scared', h: 30, anim: 'hop' },    // 「大家快躲起來！」
        { l: 1, id: 'wgKids', pose: 'scatter', x: 80, h: 50, anim: 'wiggle' },
        { l: 1, at: 0.9, id: 'wgLittle', x: 70, dur: 0.6 },
        { l: 2, id: 'wgKids', anim: 'wiggle' },                      // 「鑽到床底下」
        { l: 2, at: 0.6, id: 'wgLittle', x: 118, dur: 1.4 },
        { l: 2, at: 2.4, id: 'wgKids', anim: 'wiggle' },             // 「躲進櫃子裡」
        { l: 3, at: 0.6, id: 'wgKids', x: 124, dur: 2.4 },           // 「躲在桌子下…窗簾後面」
        { l: 3, at: 2.0, id: 'wgWolf', anim: 'hop' }
      ]
    },
    { // 11 大鐘特寫：最小的小羊跑來，鑽進大鐘下面的小空間縮成一團「噓」；金色鐘擺滴答滴答
      bg: 'bg-clock.jpg',
      actors: [
        { id: 'wgLittle', pose: 'scared', x: -12, y: 97, h: 30 }
      ],
      cues: [
        { l: 0, at: 1.6, id: 'wgLittle', x: 30, dur: 1.2 },          // 「她打開大鐘的小門」
        { l: 0, at: 3.5, id: 'wgLittle', pose: 'shh', x: 50, y: 65, h: 24, dur: 0.4 },   // 「鑽了進去」
        { l: 1, id: 'wgLittle', anim: 'nod' },                       // 「噓」
        { l: 1, at: 1.4, id: 'wgLittle', anim: 'nod' },              // 「安靜」
        { l: 2, at: 0.6, fx: 'sparkle', x: 53, y: 20 },              // 「滴答」
        { l: 2, at: 1.4, fx: 'sparkle', x: 47, y: 20 },              // 「滴答」
        { l: 2, at: 3.6, fx: 'hearts', id: 'wgLittle' }              // 「不要怕」
      ]
    },
    { // 12 客廳（窗戶被推開、地上麵粉腳印，背景裡露出躲著的小羊一小部分）：狼東找西找，最後停在大鐘前面歪頭聽
      bg: 'bg-hide.jpg',
      actors: [
        { id: 'wgWolf', pose: 'search', x: 44, y: 70, h: 30, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'wgWolf', show: true, anim: 'hop' },    // 「爬進屋子」
        { l: 0, at: 1.2, id: 'wgWolf', x: 21, y: 99, h: 46, dur: 1.0 },
        { l: 0, at: 2.2, id: 'wgWolf', anim: 'wiggle' },             // 「東找」
        { l: 0, at: 2.9, id: 'wgWolf', anim: 'wiggle' },             // 「西找」
        { l: 1, at: 1.4, id: 'wgWolf', anim: 'nod' },                // 「在帽子裡嗎？」
        { l: 1, at: 2.6, id: 'wgWolf', anim: 'nod' },                // 「在鍋子裡嗎？」
        { l: 2, id: 'wgWolf', anim: 'nod' },                         // 「在餅乾罐裡嗎？」
        { l: 2, at: 1.5, id: 'wgWolf', anim: 'wiggle' },             // 「咦，都沒有！」
        { l: 3, at: 0.2, id: 'wgWolf', pose: 'listen', x: 71, y: 96, h: 50, dur: 1.4 },   // 「走到大鐘前面」
        { l: 4, at: 0.1, fx: 'sparkle', x: 93, y: 22 },              // 「滴答」
        { l: 4, at: 0.8, fx: 'sparkle', x: 93, y: 22 },              // 「滴答」
        { l: 4, at: 1.9, fx: 'sparkle', x: 93, y: 52 },              // 「最小的小羊」（鐘門縫的粉紅鈴鐺）
        { l: 4, at: 3.0, id: 'wgWolf', anim: 'nod' }
      ]
    },
    { // 13 下午的客廳：狼累了坐上搖椅打呼；門邊小窗出現羊媽媽提菜籃的影子，說出暗號
      bg: 'bg-living-noon.jpg',
      actors: [
        { id: 'wgWolf', pose: 'scratch', x: 79, y: 99, h: 48 },
        { id: 'wgMom', pose: 'shadow', x: 28.5, y: 33, h: 12, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'wgWolf', anim: 'wiggle' },             // 「找了好久」
        { l: 0, at: 1.9, id: 'wgWolf', anim: 'nod' },                // 「好累喔」
        { l: 0, at: 3.1, id: 'wgWolf', pose: 'snore', x: 76, y: 96, h: 46, dur: 0.6 },   // 「我先坐一下」
        { l: 1, at: 0.5, id: 'wgWolf', anim: 'wiggle' },             // 「坐上搖椅」
        { l: 1, at: 2.0, fx: 'zzz', id: 'wgWolf' },                  // 「打起呼來」
        { l: 2, at: 0.8, id: 'wgMom', show: true },                  // 「門外傳來一個聲音」
        { l: 2, at: 1.0, fx: 'zzz', id: 'wgWolf' },
        { l: 3, id: 'wgMom', anim: 'nod' },                          // 「青草香，鈴鐺響！」
        { l: 3, at: 0.2, fx: 'notes', x: 29, y: 16 },
        { l: 3, at: 1.2, fx: 'notes', x: 29, y: 16 }
      ]
    },
    { // 14 客廳（大門打開、躲的地方都空了）：最小的跳出大鐘去開門、指著打呼的狼；媽媽驚訝，小聲叫孩子們出來
      bg: 'bg-living-open.jpg',
      actors: [
        { id: 'wgWolf', pose: 'snore', x: 76, y: 96, h: 46 },
        { id: 'wgLittle', pose: 'tiptoe', x: 93, y: 60, h: 18, hidden: true },
        { id: 'wgMom', pose: 'surprise', x: 19, y: 92, h: 52, hidden: true },
        { id: 'wgKids', pose: 'out', x: 120, y: 98, h: 34 }
      ],
      cues: [
        { l: 0, at: 0.3, fx: 'zzz', id: 'wgWolf' },
        { l: 0, at: 0.3, fx: 'sparkle', x: 93, y: 52 },              // 「是暗號！」
        { l: 0, at: 2.3, id: 'wgLittle', show: true, anim: 'hop' },  // 「跳出大鐘」
        { l: 0, at: 2.5, id: 'wgLittle', x: 60, y: 98, h: 27, dur: 0.8 },
        { l: 0, at: 3.4, id: 'wgLittle', x: 36, dur: 0.8 },          // 「打開門」
        { l: 0, at: 3.6, id: 'wgMom', show: true },
        { l: 1, id: 'wgLittle', anim: 'nod' },                       // 「媽媽」
        { l: 1, at: 1.4, id: 'wgLittle', anim: 'wiggle' },           // 「大野狼在搖椅上」
        { l: 1, at: 2.3, fx: 'zzz', id: 'wgWolf' },                  // 「睡著了！」
        { l: 2, id: 'wgMom', anim: 'nod' },                          // 「別怕」
        { l: 2, at: 1.0, id: 'wgMom', anim: 'wiggle' },              // 「孩子們」
        { l: 2, at: 1.2, id: 'wgLittle', x: 33, dur: 0.4 },
        { l: 3, at: 0.2, id: 'wgKids', x: 62, dur: 2.4 },            // 「從四面八方，全都跑了出來」
        { l: 3, at: 2.8, fx: 'hearts', x: 34, y: 50 }
      ]
    },
    { // 15 客廳：媽媽敲鍋子、七隻小羊搖鈴鐺大喊；狼嚇得毛都豎起來，從大窗戶跳出去
      bg: 'bg-living-open.jpg',
      actors: [
        { id: 'wgWolf', pose: 'snore', x: 76, y: 96, h: 46 },
        { id: 'wgMom', pose: 'pot', x: 17, y: 96, h: 54 },
        { id: 'wgKids', pose: 'bells', x: 49, y: 98, h: 40 }
      ],
      cues: [
        { l: 0, at: 0.3, fx: 'zzz', id: 'wgWolf' },
        { l: 0, at: 0.6, id: 'wgMom', anim: 'hop' },                 // 「拿起鍋子」
        { l: 0, at: 2.4, id: 'wgKids', anim: 'wiggle' },             // 「搖響鈴鐺」
        { l: 0, at: 2.6, fx: 'notes', id: 'wgKids' },
        { l: 1, id: 'wgKids', anim: 'hop' },                         // 「大野狼，快走開！」
        { l: 1, at: 1.0, id: 'wgKids', anim: 'hop' },
        { l: 2, id: 'wgMom', anim: 'nod' },                          // 「咚！」
        { l: 2, at: 0.1, fx: 'sparkle', x: 30, y: 58 },
        { l: 2, at: 0.4, id: 'wgMom', anim: 'nod' },                 // 「咚！」
        { l: 2, at: 0.6, id: 'wgMom', anim: 'nod' },                 // 「咚！」
        { l: 2, at: 0.6, id: 'wgWolf', anim: 'wiggle' },
        { l: 2, at: 1.0, id: 'wgKids', anim: 'wiggle' },             // 「叮噹！」
        { l: 2, at: 1.1, fx: 'notes', id: 'wgKids' },
        { l: 2, at: 1.6, id: 'wgKids', anim: 'wiggle' },             // 「叮噹！」
        { l: 3, at: 0.5, id: 'wgWolf', pose: 'leap', x: 70, y: 90, h: 44, anim: 'hop' },   // 「嚇了一大跳」
        { l: 3, at: 1.6, id: 'wgWolf', x: 46, y: 42, h: 26, dur: 0.9 },   // 「從窗戶跳了出去」
        { l: 3, at: 2.5, id: 'wgWolf', hide: true },
        { l: 3, at: 2.5, fx: 'puff', x: 44, y: 28 },
        { l: 4, at: 1.0, id: 'wgKids', anim: 'hop' },                // 「再也不敢來了」
        { l: 4, at: 1.8, id: 'wgMom', anim: 'hop' },
        { l: 4, at: 2.0, fx: 'hearts', x: 40, y: 40 }
      ]
    },
    { // 16 傍晚的客廳（桌上放著買回來的青菜）：媽媽抱著七隻小羊，一隻一隻數
      bg: 'bg-living-sunset.jpg',
      actors: [
        { id: 'wgMom', pose: 'hug', x: 48, y: 98, h: 62 }
      ],
      cues: [
        { l: 0, at: 0.2, fx: 'sparkle', x: 36, y: 56 },              // 「一隻小羊」
        { l: 0, at: 1.3, fx: 'sparkle', x: 35, y: 68 },              // 「兩隻小羊」
        { l: 0, at: 2.8, fx: 'sparkle', x: 39, y: 79 },              // 「三隻小羊」
        { l: 1, at: 0.0, fx: 'sparkle', x: 45, y: 64 },              // 「四隻小羊」
        { l: 1, at: 1.4, fx: 'sparkle', x: 60, y: 56 },              // 「五隻小羊」
        { l: 1, at: 2.7, fx: 'sparkle', x: 62, y: 70 },              // 「六隻小羊」
        { l: 2, id: 'wgMom', anim: 'hop' },                          // 「第七隻小羊，在這裡！」
        { l: 2, at: 0.4, fx: 'sparkle', x: 47, y: 80 },
        { l: 3, id: 'wgMom', anim: 'nod' },                          // 「不開門！」
        { l: 3, at: 1.9, id: 'wgMom', anim: 'nod' },                 // 「要先說暗號！」
        { l: 3, at: 2.0, fx: 'notes', x: 70, y: 46 },
        { l: 4, at: 0.4, id: 'wgMom', anim: 'hop' },                 // 「你們真聰明！」
        { l: 4, at: 1.6, fx: 'hearts', x: 48, y: 44 },               // 「媽媽好愛你們」
        { l: 4, at: 2.4, fx: 'hearts', x: 30, y: 56 },
        { l: 4, at: 2.6, fx: 'hearts', x: 66, y: 56 }
      ]
    }
  ]
});
