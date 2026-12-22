/* 天要塌下來了：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 chicken-little-script.js。
   角色全部這本新畫（秋天同一個早上）：小雞（ckChick，綠領巾）、母雞阿姨（ckHen，草帽＋菜籃）、鴨子大叔（ckDuck，水手帽）、
   鵝小姐（ckGoose，紅蝴蝶結）、狐狸（ckFox，黑高帽紫領結）、獅子國王（ckKing，金皇冠紅斗篷）；道具橡實 ckAcorn（掉下來打到頭的那顆）。
   角色 id 一律 ck 開頭。大小（站姿 h）：小雞 23、母雞 29、鴨子 31、鵝 38、狐狸 43、國王 55。
   合在一起的圖：all-look-up（p9 四個一起抬頭）是另一個角色 ckGroup；trio-laugh（p10、p11 三個笑成一團）、trio-heart（p12 排橡實愛心）算母雞的姿勢。
   方向：隊伍一路往右跑（左邊進場）。小雞 peck／bonk／run／stop／hold 朝右，shy、happy 正面；母雞 run／stand 朝右、surprised 朝左；
   鴨子 run／stand 朝右、soak 朝左坐；鵝 mirror／stand／block 朝右、startle 朝左；
   狐狸 bow／invite／run 朝左（invite 的手往右指洞口），lick／jump／sweat 朝右；國王 enter／laugh 朝左，brow 眼睛看右（p10 flip 看左邊的狐狸），sit 正面。
   背景：bg-oak-morning 大樹 x 0–40、地上 y 75 以下；bg-farm-road 小路 y 70–92；bg-pond 池水 x 35–100、y 48–80，下面一條草岸；
   bg-hill-puddle 小路從左下彎到右，水窪 x 72–95、y 75–88；bg-forest-rock 小路 y 65 以下，大石頭 x 66–90，橡樹枝 x 40–95、y 13–35 掛橡實；
   bg-cave-oak 洞口 x 47–71、y 45–73，大橡樹幹 x 70–100，地面 y 73 以下；bg-oak-sun 樹幹 x 65–100、滿樹橡實在上方，地面 y 65 以下。 */
StoryData.addBook('chicken-little', {
  color: '#FFC94D',
  cover: { bg: 'bg-oak-morning.jpg', actor: 'ckChick', pose: 'run' },
  voices: {
    '小雞': { actor: 'ckChick', color: '#FFD84D' },
    '母雞': { actor: 'ckHen', color: '#D9965B' },
    '鴨子': { actor: 'ckDuck', color: '#8EC2F5' },
    '鵝': { actor: 'ckGoose', color: '#FF8F8F' },
    '狐狸': { actor: 'ckFox', color: '#FF9F5A' },
    '國王': { actor: 'ckKing', color: '#F2C14E' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉，單獨一隻、臉清楚的放第一個
    ckChick: {
      stop: { src: 'chick-stop.png' },             // 抱著橡實站著、往右上看說話
      peck: { src: 'chick-peck.png' },             // 低頭找蟲吃，朝右
      bonk: { src: 'chick-bonk.png' },             // 被打到頭跳起來、冒星星
      run: { src: 'chick-run.png' },               // 夾著橡實往右跑
      hold: { src: 'chick-hold-up.png' },          // 把橡實高高舉給國王看
      shy: { src: 'chick-shy.png' },               // 摸頭不好意思地笑
      happy: { src: 'chick-happy.png' }            // 抬頭看天空哈哈笑
    },
    ckHen: {
      stand: { src: 'hen-stand.png' },             // 提菜籃站著，朝右
      surprised: { src: 'hen-surprised.png' },     // 嚇一跳、紅蘿蔔掉出來，朝左
      run: { src: 'hen-run.png' },                 // 壓著草帽往右跑
      trio: { src: 'trio-laugh.png' },             // 母雞、鴨子、鵝笑成一團（三個一張圖）
      heart: { src: 'trio-heart.png' }             // 三個排橡實愛心（三個一張圖）
    },
    ckDuck: {
      stand: { src: 'duck-stand.png' },            // 抱著肚子站著，朝右
      soak: { src: 'duck-soak.png' },              // 坐著泡腳嚇一跳，朝左
      run: { src: 'duck-run.png' }                 // 搖搖擺擺往右跑
    },
    ckGoose: {
      stand: { src: 'goose-stand.png' },           // 摸臉頰站著，朝右
      mirror: { src: 'goose-mirror.png' },         // 彎脖子照水窪
      startle: { src: 'goose-startle.png' },       // 羽毛豎起來嚇一跳，朝左
      block: { src: 'goose-block.png' }            // 張開翅膀擋住大家，朝右
    },
    ckFox: {
      invite: { src: 'fox-invite.png' },           // 「這邊請」，臉朝左、手往右指
      bow: { src: 'fox-bow.png' },                 // 摘帽彎腰行禮，朝左
      lick: { src: 'fox-lick.png' },               // 背對大家偷舔嘴巴，朝右
      jump: { src: 'fox-jump.png' },               // 嚇得跳起來，朝右
      sweat: { src: 'fox-sweat.png' },             // 抱著帽子冒冷汗，朝右
      run: { src: 'fox-run.png' }                  // 抱帽子往左逃、冒星星
    },
    ckKing: {
      enter: { src: 'king-enter.png' },            // 從樹後走出來、摸鬍子，朝左
      laugh: { src: 'king-laugh.png' },            // 彎腰哈哈笑，朝左
      brow: { src: 'king-brow.png' },              // 挑眉、手背在後面，眼睛看右
      sit: { src: 'king-sit.png' }                 // 盤腿坐、手捧橡實
    },
    ckGroup: {
      lookup: { src: 'all-look-up.png' }           // 小雞、母雞、鴨子、鵝一起抬頭（四個一張圖，p9）
    },
    ckAcorn: {
      nut: { src: 'acorn.png' }                    // 道具：一顆橡實
    }
  },
  taps: {
    ckChick: ['hop', 'sparkle'],
    ckHen: ['nod', 'hearts'],
    ckDuck: ['wiggle', 'notes'],
    ckGoose: ['hop', 'hearts'],
    ckFox: ['wiggle', 'sparkle'],
    ckKing: ['nod', 'sparkle'],
    ckGroup: ['hop', 'sparkle'],
    ckAcorn: ['spin', 'sparkle']
  },
  pages: [
    { // 1 大橡樹下：小雞低頭找蟲吃；一顆橡實從樹上掉下來打到他的頭，他閉著眼睛跳起來；沒抬頭看，撿起橡實就往右跑
      bg: 'bg-oak-morning.jpg',
      actors: [
        { id: 'ckChick', pose: 'peck', x: 50, y: 93, h: 26 },
        { id: 'ckAcorn', pose: 'nut', x: 55, y: 30, h: 5, loop: 'still', hidden: true }
      ],
      cues: [
        { l: 0, at: 1.3, id: 'ckChick', anim: 'nod' },                 // 「小雞」
        { l: 0, at: 2.0, id: 'ckChick', anim: 'nod' },                 // 「找蟲吃」
        { l: 0, at: 2.5, id: 'ckChick', anim: 'nod' },
        { l: 1, id: 'ckAcorn', show: true },                           // 「咚！」橡實掉下來
        { l: 1, at: 0.02, id: 'ckAcorn', y: 76, dur: 0.25 },
        { l: 1, at: 0.27, id: 'ckChick', pose: 'bonk', y: 89, h: 29, dur: 0.15 },  // 打到頭、跳起來
        { l: 1, at: 0.3, id: 'ckAcorn', x: 63, y: 95, dur: 0.4 },      // 橡實彈到地上
        { l: 1, at: 0.3, fx: 'sparkle', x: 52, y: 66 },
        { l: 1, at: 0.45, id: 'ckChick', y: 93, dur: 0.2 },            // 落地
        { l: 1, at: 1.7, id: 'ckChick', anim: 'wiggle' },              // 「打到了他的頭」
        { l: 2, id: 'ckChick', anim: 'hop' },                          // 「哎喲！」
        { l: 2, at: 0.8, id: 'ckChick', anim: 'wiggle' },              // 「天要塌下來了！」
        { l: 2, at: 1.0, fx: 'sparkle', id: 'ckChick' },
        { l: 3, at: 0.6, id: 'ckChick', anim: 'nod' },                 // 「沒有抬頭看」
        { l: 3, at: 1.5, id: 'ckAcorn', hide: true },                  // 「撿起那個東西」
        { l: 3, at: 1.5, id: 'ckChick', pose: 'run', x: 60, h: 26, dur: 0.3 },
        { l: 3, at: 2.6, id: 'ckChick', x: 78, dur: 1.4 },             // 「就跑」
        { l: 4, id: 'ckChick', anim: 'hop' },                          // 「我要趕快去告訴國王！」
        { l: 4, at: 0.3, id: 'ckChick', x: 86, dur: 1.2 },
        { l: 4, at: 0.4, fx: 'spout', id: 'ckChick' }
      ]
    },
    { // 2 農場小路：小雞夾著橡實從左邊跑來；母雞阿姨嚇一跳、紅蘿蔔掉出來；聽完一起往右跑
      bg: 'bg-farm-road.jpg',
      actors: [
        { id: 'ckHen', pose: 'stand', flip: true, x: 72, y: 90, h: 29 },
        { id: 'ckChick', pose: 'run', x: -12, y: 90, h: 23 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'ckChick', x: 40, dur: 1.4 },             // 小雞跑過來
        { l: 0, at: 1.5, id: 'ckHen', pose: 'surprised', flip: false, x: 71, h: 30, anim: 'hop' },  // 「遇到了母雞阿姨」
        { l: 0, at: 1.7, fx: 'sparkle', x: 62, y: 74 },                // 紅蘿蔔掉出來
        { l: 1, id: 'ckHen', anim: 'nod' },                            // 「小雞，你跑這麼快」
        { l: 1, at: 1.8, id: 'ckHen', anim: 'nod' },                   // 「要去哪裡呀？」
        { l: 2, id: 'ckChick', pose: 'stop', x: 44, h: 23, anim: 'hop' },  // 「天要塌下來了！」
        { l: 2, at: 0.3, fx: 'sparkle', id: 'ckChick' },
        { l: 2, at: 1.5, id: 'ckChick', anim: 'nod' },                 // 「我要去告訴國王！」
        { l: 3, id: 'ckHen', anim: 'wiggle' },                         // 「天哪！」
        { l: 3, at: 0.7, id: 'ckHen', pose: 'stand', h: 29, anim: 'hop' },  // 「我也跟你去！」
        { l: 3, at: 1.2, id: 'ckHen', pose: 'run', x: 88, dur: 1.0 },
        { l: 3, at: 1.2, id: 'ckChick', pose: 'run', x: 64, dur: 1.0 }
      ]
    },
    { // 3 池塘邊：鴨子大叔坐在水邊泡腳；小雞和母雞跑過來，他嘴巴張得好大；聽完站起來一起跑
      bg: 'bg-pond.jpg',
      actors: [
        { id: 'ckDuck', pose: 'soak', x: 62, y: 84, h: 27 },
        { id: 'ckChick', pose: 'run', x: -10, y: 93, h: 23 },
        { id: 'ckHen', pose: 'run', x: -26, y: 92, h: 29 }
      ],
      cues: [
        { l: 0, at: 0.1, id: 'ckChick', x: 36, dur: 1.5 },             // 「跑到池塘邊」
        { l: 0, at: 0.2, id: 'ckHen', x: 18, dur: 1.5 },
        { l: 0, at: 1.9, id: 'ckDuck', anim: 'hop' },                  // 「鴨子大叔」
        { l: 0, at: 2.0, fx: 'spout', x: 52, y: 80 },                  // 水花
        { l: 1, id: 'ckDuck', anim: 'wiggle' },                        // 「你們跑這麼快」
        { l: 1, at: 1.4, id: 'ckDuck', anim: 'nod' },                  // 「要去哪裡呀？」
        { l: 2, id: 'ckChick', pose: 'stop', h: 23, anim: 'hop' },     // 「天要塌下來了！」
        { l: 2, id: 'ckHen', pose: 'stand', h: 29 },
        { l: 2, at: 1.6, id: 'ckChick', anim: 'nod' },                 // 「我們要去告訴國王！」
        { l: 3, id: 'ckDuck', pose: 'run', x: 64, y: 93, h: 31, anim: 'hop' },  // 「天哪！」站起來
        { l: 3, at: 0.05, fx: 'spout', x: 56, y: 84 },
        { l: 3, at: 0.9, id: 'ckDuck', x: 84, dur: 1.2 },              // 「我也跟你們去！」
        { l: 3, at: 0.9, id: 'ckChick', pose: 'run', x: 56, dur: 1.2 },
        { l: 3, at: 0.9, id: 'ckHen', pose: 'run', x: 34, dur: 1.2 }
      ]
    },
    { // 4 小山坡：鵝小姐對著小水窪照鏡子；小雞、母雞、鴨子排成一排跑過來，鵝嚇得羽毛都豎起來；聽完也要跟去
      bg: 'bg-hill-puddle.jpg',
      actors: [
        { id: 'ckGoose', pose: 'mirror', x: 75, y: 77, h: 35 },
        { id: 'ckChick', pose: 'run', x: -8, y: 93, h: 23 },
        { id: 'ckHen', pose: 'run', x: -24, y: 91, h: 29 },
        { id: 'ckDuck', pose: 'run', x: -42, y: 89, h: 31 }
      ],
      cues: [
        { l: 0, at: 0.1, id: 'ckChick', x: 46, dur: 1.7 },             // 「跑過山坡」
        { l: 0, at: 0.2, id: 'ckHen', x: 30, dur: 1.7 },
        { l: 0, at: 0.3, id: 'ckDuck', x: 13, dur: 1.7 },
        { l: 0, at: 0.3, id: 'ckGoose', anim: 'nod' },                 // 照鏡子
        { l: 0, at: 1.9, id: 'ckGoose', pose: 'startle', x: 72, y: 80, h: 37, anim: 'hop' },  // 「遇到了鵝小姐」嚇一跳
        { l: 0, at: 2.0, fx: 'sparkle', x: 72, y: 52 },
        { l: 1, id: 'ckGoose', anim: 'wiggle' },                       // 「你們跑這麼快」
        { l: 1, at: 1.4, id: 'ckGoose', anim: 'nod' },                 // 「要去哪裡呀？」
        { l: 2, id: 'ckHen', pose: 'stand', h: 29 },
        { l: 2, id: 'ckDuck', pose: 'stand', h: 31 },
        { l: 2, at: 0.4, id: 'ckChick', anim: 'wiggle' },              // 「拍著翅膀」
        { l: 2, at: 0.8, id: 'ckChick', anim: 'wiggle' },
        { l: 3, id: 'ckChick', pose: 'stop', h: 23, anim: 'hop' },     // 「天要塌下來了！」
        { l: 3, at: 0.3, fx: 'sparkle', id: 'ckChick' },
        { l: 3, at: 1.7, id: 'ckChick', anim: 'nod' },                 // 「我們要去告訴國王！」
        { l: 4, id: 'ckGoose', anim: 'wiggle' },                       // 「天哪！」
        { l: 4, at: 0.7, id: 'ckGoose', pose: 'stand', x: 70, h: 36, anim: 'hop' },  // 「我也跟你們去！」
        { l: 4, at: 0.9, id: 'ckHen', anim: 'hop' },
        { l: 4, at: 1.0, id: 'ckDuck', anim: 'hop' }
      ]
    },
    { // 5 森林邊的小路：大家排成一排跑過來停下；狐狸從大石頭後面走出來，摘帽彎腰行禮；說知道一條近路
      bg: 'bg-forest-rock.jpg',
      actors: [
        { id: 'ckFox', pose: 'invite', x: 86, y: 70, h: 39, hidden: true },
        { id: 'ckChick', pose: 'run', x: -6, y: 94, h: 23 },
        { id: 'ckHen', pose: 'run', x: -20, y: 93, h: 29 },
        { id: 'ckDuck', pose: 'run', x: -36, y: 92, h: 31 },
        { id: 'ckGoose', pose: 'stand', x: -52, y: 91, h: 38 }
      ],
      cues: [
        { l: 0, id: 'ckChick', x: 50, dur: 1.4 },                      // 大家跑過來
        { l: 0, at: 0.05, id: 'ckHen', x: 37, dur: 1.4 },
        { l: 0, at: 0.1, id: 'ckDuck', x: 23, dur: 1.4 },
        { l: 0, at: 0.15, id: 'ckGoose', x: 9, dur: 1.4 },
        { l: 0, at: 1.4, id: 'ckFox', show: true },                    // 「走出一隻紅狐狸」
        { l: 0, at: 1.4, id: 'ckFox', x: 72, y: 94, h: 43, dur: 1.0 },
        { l: 0, at: 1.5, id: 'ckChick', pose: 'stop', h: 23 },         // 大家停下來
        { l: 0, at: 1.5, id: 'ckHen', pose: 'stand', h: 29 },
        { l: 0, at: 1.55, id: 'ckDuck', pose: 'stand', h: 31 },
        { l: 0, at: 2.2, fx: 'sparkle', id: 'ckFox' },
        { l: 1, id: 'ckFox', pose: 'bow', x: 71, h: 39, anim: 'nod' }, // 「各位好！」摘帽行禮
        { l: 1, at: 1.0, id: 'ckFox', anim: 'nod' },                   // 「跑這麼快」
        { l: 2, id: 'ckChick', anim: 'hop' },                          // 「天要塌下來了！」
        { l: 2, at: 1.5, id: 'ckChick', anim: 'nod' },                 // 「我們要去告訴國王！」
        { l: 3, id: 'ckFox', pose: 'invite', x: 72, h: 43, anim: 'nod' },  // 「我知道一條近路」
        { l: 3, at: 1.5, id: 'ckFox', anim: 'hop' },                   // 「跟我來吧！」
        { l: 3, at: 1.6, fx: 'sparkle', x: 92, y: 70 }
      ]
    },
    { // 6 山洞口：狐狸背對大家偷舔嘴巴流口水；轉身彎腰「請進」；鵝伸長脖子看一眼，馬上張開翅膀擋在大家前面
      bg: 'bg-cave-oak.jpg',
      actors: [
        { id: 'ckFox', pose: 'lick', x: 62, y: 92, h: 42 },
        { id: 'ckGoose', pose: 'stand', x: 34, y: 95, h: 38 },
        { id: 'ckChick', pose: 'stop', x: 21, y: 96, h: 23 },
        { id: 'ckHen', pose: 'stand', x: 11, y: 93, h: 29 },
        { id: 'ckDuck', pose: 'stand', x: 1, y: 92, h: 31 }
      ],
      cues: [
        { l: 0, id: 'ckFox', anim: 'wiggle' },                         // 「嘿，嘿」
        { l: 0, at: 1.0, fx: 'spout', id: 'ckFox' },                   // 「今天的午餐」口水
        { l: 0, at: 1.9, id: 'ckFox', anim: 'nod' },                   // 「有雞」
        { l: 0, at: 2.7, id: 'ckFox', anim: 'nod' },                   // 「有鴨」
        { l: 0, at: 3.5, id: 'ckFox', anim: 'nod' },                   // 「也有鵝！」
        { l: 1, id: 'ckGoose', x: 42, dur: 1.5 },                      // 「狐狸帶大家來到」
        { l: 1, at: 0.05, id: 'ckChick', x: 28, dur: 1.5 },
        { l: 1, at: 0.1, id: 'ckHen', x: 17, dur: 1.5 },
        { l: 1, at: 0.15, id: 'ckDuck', x: 5, dur: 1.5 },
        { l: 1, at: 2.6, fx: 'sparkle', x: 59, y: 58 },                // 「黑山洞」
        { l: 2, id: 'ckFox', pose: 'invite', x: 64, h: 43, anim: 'nod' },  // 「國王怕天塌下來」
        { l: 2, at: 1.4, id: 'ckGoose', anim: 'nod' },                 // 鵝伸長脖子看一眼
        { l: 2, at: 2.3, id: 'ckFox', anim: 'hop' },                   // 「快進來！」
        { l: 3, id: 'ckGoose', pose: 'block', x: 44, h: 38, anim: 'hop' },  // 「等一下！」張開翅膀
        { l: 3, at: 0.1, fx: 'sparkle', id: 'ckGoose' },
        { l: 3, at: 1.1, id: 'ckGoose', anim: 'nod' },                 // 「媽媽說」
        { l: 3, at: 2.0, id: 'ckGoose', anim: 'wiggle' }               // 「不可以跟不認識的人走！」
      ]
    },
    { // 7 山洞口：獅子國王從橡樹後面走出來；狐狸嚇得跳起來、帽子歪一邊；鵝還張著翅膀擋在大家前面
      bg: 'bg-cave-oak.jpg',
      actors: [
        { id: 'ckKing', pose: 'enter', x: 98, y: 92, h: 52, hidden: true },
        { id: 'ckFox', pose: 'invite', x: 64, y: 92, h: 43 },
        { id: 'ckGoose', pose: 'block', x: 44, y: 95, h: 38 },
        { id: 'ckChick', pose: 'stop', x: 28, y: 96, h: 23 },
        { id: 'ckHen', pose: 'stand', x: 17, y: 93, h: 29 },
        { id: 'ckDuck', pose: 'stand', x: 5, y: 92, h: 31 }
      ],
      cues: [
        { l: 0, at: 1.1, id: 'ckKing', show: true },                   // 「橡樹後面走出」
        { l: 0, at: 1.1, id: 'ckKing', x: 85, y: 93, h: 55, dur: 1.2 },
        { l: 0, at: 2.3, id: 'ckFox', pose: 'jump', x: 57, y: 86, h: 45, dur: 0.25 },  // 「大獅子」狐狸嚇得跳起來
        { l: 0, at: 2.35, fx: 'sparkle', x: 57, y: 52 },
        { l: 0, at: 2.6, id: 'ckFox', y: 92, dur: 0.3 },
        { l: 1, at: 0.4, fx: 'sparkle', x: 84, y: 45 },                // 「金皇冠」
        { l: 1, at: 1.5, id: 'ckKing', anim: 'nod' },                  // 「原來是國王！」
        { l: 1, at: 1.6, id: 'ckChick', anim: 'hop' },
        { l: 1, at: 1.8, id: 'ckHen', anim: 'hop' },
        { l: 1, at: 2.0, id: 'ckDuck', anim: 'hop' },
        { l: 1, at: 2.1, id: 'ckFox', anim: 'wiggle' },
        { l: 2, id: 'ckKing', anim: 'nod' },                           // 「咦？」
        { l: 2, at: 0.9, id: 'ckKing', anim: 'wiggle' }                // 「大家在這裡做什麼？」
      ]
    },
    { // 8 山洞口：小雞把橡實高高舉給國王看，一臉認真；國王彎腰低頭一看，忍不住笑出來；母雞、鴨子、鵝圍在旁邊
      bg: 'bg-cave-oak.jpg',
      actors: [
        { id: 'ckKing', pose: 'enter', x: 80, y: 93, h: 55 },
        { id: 'ckChick', pose: 'stop', x: 58, y: 96, h: 23 },
        { id: 'ckGoose', pose: 'stand', x: 42, y: 93, h: 38 },
        { id: 'ckDuck', pose: 'stand', x: 27, y: 92, h: 31 },
        { id: 'ckHen', pose: 'stand', x: 12, y: 93, h: 29 }
      ],
      cues: [
        { l: 0, id: 'ckChick', anim: 'hop' },                          // 「國王！」
        { l: 0, at: 0.8, id: 'ckChick', anim: 'wiggle' },              // 「天要塌下來了！」
        { l: 1, at: 0.1, id: 'ckChick', pose: 'hold', y: 95, h: 25 },  // 「您看」高高舉起橡實
        { l: 1, at: 0.3, fx: 'sparkle', x: 61, y: 74 },
        { l: 1, at: 1.5, id: 'ckChick', anim: 'nod' },                 // 「一塊天！」
        { l: 2, at: 0.4, id: 'ckKing', anim: 'nod' },                  // 「國王低頭一看」
        { l: 2, at: 1.4, id: 'ckKing', pose: 'laugh', x: 79, h: 54 },  // 「笑了出來」
        { l: 2, at: 1.5, fx: 'notes', id: 'ckKing' },
        { l: 3, id: 'ckKing', anim: 'wiggle' },                        // 「這不是天」
        { l: 3, at: 1.9, fx: 'sparkle', x: 61, y: 74 },                // 「一顆橡實呀！」
        { l: 3, at: 2.0, id: 'ckKing', anim: 'hop' },
        { l: 3, at: 2.2, id: 'ckGoose', anim: 'nod' },
        { l: 3, at: 2.3, id: 'ckDuck', anim: 'nod' },
        { l: 3, at: 2.4, id: 'ckHen', anim: 'nod' }
      ]
    },
    { // 9 大橡樹下：小雞還是很認真；咚！又一顆橡實掉在國王的金皇冠上彈起來；大家一起抬頭，樹上掛滿了橡實
      bg: 'bg-oak-sun.jpg',
      actors: [
        { id: 'ckKing', pose: 'laugh', x: 74, y: 93, h: 54 },
        { id: 'ckAcorn', pose: 'nut', x: 72, y: 12, h: 5, loop: 'still', hidden: true },
        { id: 'ckChick', pose: 'stop', x: 52, y: 96, h: 23 },
        { id: 'ckGoose', pose: 'stand', x: 38, y: 93, h: 38 },
        { id: 'ckDuck', pose: 'stand', x: 24, y: 92, h: 31 },
        { id: 'ckHen', pose: 'stand', x: 10, y: 93, h: 29 },
        { id: 'ckGroup', pose: 'lookup', x: 30, y: 96, h: 50, hidden: true }
      ],
      cues: [
        { l: 0, id: 'ckChick', anim: 'hop' },                          // 「可是」
        { l: 0, at: 1.4, id: 'ckChick', anim: 'nod' },                 // 「從天上掉下來的！」
        { l: 1, id: 'ckAcorn', show: true },                           // 「咚！」
        { l: 1, at: 0.02, id: 'ckAcorn', y: 47, dur: 0.3 },            // 掉在皇冠上
        { l: 1, at: 0.32, fx: 'sparkle', x: 73, y: 46 },
        { l: 1, at: 0.32, id: 'ckKing', anim: 'nod' },
        { l: 1, at: 0.34, id: 'ckAcorn', x: 64, y: 38, dur: 0.3 },     // 彈起來
        { l: 1, at: 0.66, id: 'ckAcorn', x: 61, y: 95, dur: 0.5 },     // 掉到地上
        { l: 1, at: 1.9, id: 'ckKing', anim: 'wiggle' },               // 「掉在國王的皇冠上」
        { l: 2, at: 0.3, id: 'ckChick', hide: true },                  // 「大家抬頭一看」
        { l: 2, at: 0.3, id: 'ckHen', hide: true },
        { l: 2, at: 0.3, id: 'ckDuck', hide: true },
        { l: 2, at: 0.3, id: 'ckGoose', hide: true },
        { l: 2, at: 0.3, id: 'ckGroup', show: true, anim: 'hop' },
        { l: 2, at: 1.5, fx: 'sparkle', x: 35, y: 20 },                // 「樹上掛滿了橡實」
        { l: 2, at: 1.8, fx: 'sparkle', x: 55, y: 25 },
        { l: 2, at: 2.1, fx: 'sparkle', x: 15, y: 15 },
        { l: 3, id: 'ckKing', anim: 'wiggle' },                        // 「你們看」
        { l: 3, at: 1.2, id: 'ckKing', anim: 'nod' },                  // 「天沒有塌」
        { l: 3, at: 2.2, fx: 'sparkle', x: 45, y: 18 },                // 「是橡樹在掉橡實啦！」
        { l: 3, at: 2.8, id: 'ckGroup', anim: 'hop' }
      ]
    },
    { // 10 山洞口：母雞、鴨子、鵝你看我我看你笑成一團；小雞摸頭不好意思地笑；國王挑眉看著躲在後面冒冷汗的狐狸
      bg: 'bg-cave-oak.jpg',
      actors: [
        { id: 'ckFox', pose: 'sweat', x: 10, y: 84, h: 39 },
        { id: 'ckKing', pose: 'laugh', x: 82, y: 93, h: 54 },
        { id: 'ckHen', pose: 'stand', x: 22, y: 94, h: 29 },
        { id: 'ckDuck', pose: 'stand', x: 33, y: 94, h: 31 },
        { id: 'ckGoose', pose: 'stand', x: 45, y: 94, h: 38 },
        { id: 'ckChick', pose: 'stop', x: 61, y: 96, h: 23 }
      ],
      cues: [
        { l: 0, at: 0.5, id: 'ckDuck', hide: true },                   // 「大家你看我，我看你」
        { l: 0, at: 0.5, id: 'ckGoose', hide: true },
        { l: 0, at: 0.5, id: 'ckHen', pose: 'trio', x: 35, y: 94, h: 33, anim: 'hop' },
        { l: 0, at: 1.5, fx: 'notes', x: 35, y: 62 },
        { l: 1, id: 'ckChick', pose: 'shy', h: 24, anim: 'nod' },      // 「原來是橡實呀！」
        { l: 1, at: 0.4, fx: 'hearts', id: 'ckChick' },
        { l: 2, at: 0.4, id: 'ckKing', pose: 'brow', flip: true, x: 83, h: 54 },  // 「國王回頭看著狐狸」
        { l: 2, at: 1.4, id: 'ckFox', anim: 'wiggle' },
        { l: 2, at: 1.5, fx: 'spout', id: 'ckFox' },
        { l: 3, id: 'ckKing', anim: 'nod' },                           // 「狐狸，你要帶大家去哪裡呀？」
        { l: 3, at: 1.3, id: 'ckFox', anim: 'wiggle' },
        { l: 3, at: 1.6, fx: 'spout', id: 'ckFox' }
      ]
    },
    { // 11 森林邊的小路：狐狸抱著帽子往左拔腿就跑，跑過橡樹下咚一顆橡實打到頭，尾巴都豎起來；大家在後面笑
      bg: 'bg-forest-rock.jpg',
      actors: [
        { id: 'ckKing', pose: 'laugh', x: 86, y: 94, h: 49 },
        { id: 'ckHen', pose: 'trio', x: 61, y: 95, h: 29 },
        { id: 'ckChick', pose: 'happy', x: 41, y: 96, h: 24 },
        { id: 'ckFox', pose: 'sweat', x: 25, y: 93, h: 41 },
        { id: 'ckAcorn', pose: 'nut', x: 12, y: 14, h: 5, loop: 'still', hidden: true }
      ],
      cues: [
        { l: 0, id: 'ckFox', anim: 'wiggle' },                         // 「沒、沒有啦！」
        { l: 0, at: 0.3, fx: 'spout', id: 'ckFox' },
        { l: 0, at: 1.4, id: 'ckFox', anim: 'nod' },                   // 「我要回家洗澡了！」
        { l: 1, at: 0.3, id: 'ckFox', pose: 'run', x: 15, h: 39, dur: 1.1 },  // 「拔腿就跑」
        { l: 1, at: 1.35, id: 'ckAcorn', show: true },                 // 「咚！」
        { l: 1, at: 1.37, id: 'ckAcorn', y: 64, dur: 0.25 },
        { l: 1, at: 1.62, fx: 'sparkle', x: 11, y: 62 },
        { l: 1, at: 1.62, id: 'ckFox', anim: 'hop' },
        { l: 1, at: 1.64, id: 'ckAcorn', x: 24, y: 93, dur: 0.45 },    // 橡實彈到地上
        { l: 1, at: 2.6, id: 'ckFox', anim: 'wiggle' },                // 「打到他的頭」
        { l: 2, id: 'ckFox', anim: 'hop' },                            // 「哎喲！天要塌下來了！」
        { l: 2, at: 0.6, fx: 'sparkle', id: 'ckFox' },
        { l: 2, at: 1.0, id: 'ckKing', anim: 'wiggle' },
        { l: 3, at: 0.2, id: 'ckFox', x: -25, dur: 1.2 },              // 「狐狸跑不見了」
        { l: 3, at: 0.4, id: 'ckHen', anim: 'hop' },                   // 大家在後面笑
        { l: 3, at: 0.6, id: 'ckChick', anim: 'hop' },
        { l: 3, at: 0.8, fx: 'notes', id: 'ckKing' },
        { l: 3, at: 1.4, id: 'ckKing', anim: 'nod' }                   // 「什麼也沒吃到」
      ]
    },
    { // 12 大橡樹下、下午暖暖的：國王盤腿坐著捧橡實；母雞、鴨子、鵝排橡實愛心；小雞又被打到頭，這次先抬頭看，哈哈笑
      bg: 'bg-oak-sun.jpg',
      actors: [
        { id: 'ckKing', pose: 'sit', x: 80, y: 94, h: 45 },
        { id: 'ckHen', pose: 'heart', x: 50, y: 97, h: 46 },
        { id: 'ckChick', pose: 'peck', x: 22, y: 95, h: 22 },
        { id: 'ckAcorn', pose: 'nut', x: 22, y: 15, h: 5, loop: 'still', hidden: true }
      ],
      cues: [
        { l: 0, at: 0.5, fx: 'hearts', x: 50, y: 66 },                 // 「從那天起」
        { l: 0, at: 1.2, id: 'ckAcorn', show: true },                  // 「小雞被打到頭」
        { l: 0, at: 1.22, id: 'ckAcorn', y: 79, dur: 0.5 },
        { l: 0, at: 1.72, id: 'ckChick', pose: 'bonk', y: 92, h: 25, dur: 0.15 },
        { l: 0, at: 1.75, id: 'ckAcorn', x: 31, y: 96, dur: 0.4 },
        { l: 0, at: 1.9, id: 'ckChick', y: 95, dur: 0.2 },
        { l: 0, at: 2.9, id: 'ckChick', pose: 'happy', h: 24, anim: 'nod' },  // 「都會先抬頭看一看」
        { l: 0, at: 3.4, fx: 'sparkle', x: 30, y: 18 },
        { l: 1, id: 'ckChick', anim: 'hop' },                          // 「天在上面」
        { l: 1, at: 0.3, fx: 'sparkle', x: 20, y: 30 },
        { l: 1, at: 1.0, id: 'ckKing', anim: 'nod' },                  // 「沒有掉下來喔！」
        { l: 1, at: 1.2, fx: 'hearts', id: 'ckChick' },
        { l: 1, at: 1.6, id: 'ckHen', anim: 'hop' }
      ]
    }
  ]
});
