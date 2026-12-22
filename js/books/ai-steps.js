/* 爸爸機器人：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 ai-steps-script.js。
   AI 系列，角色跟《哪一張是AI畫的？》《小圓認識貓咪》同一組（大小、位置照 ai-picture.js、ai-cat.js），但圖檔都是這本自己的。
   角色 id 一律 st 開頭：小葵（stKiki）、小圓（stDot）、爸爸（stDad）、黑貓煤球（stPepper）、新積木盒（stBox）、
   藍色積木（stBlock）、接好的紅藍積木（stStack）、小葵畫的說明書放大框（stManual）、積木小屋（stHouse）。
   全書同一間客廳 bg-living：矮木桌 x 4–30、桌面 y 48–50（小圓 p1～7 站在桌上 x 17、y 49，p8 起滾到地上）；
   粉藍圓地毯 x 9–88、y 69–97；右邊沙發 x 55–88、座墊 y 約 55、沙發腳 y 63；最右邊開著的房門 x 88–98。
   大小：小葵站著 h 50、爸爸站著 h 64（頭上頂積木那張連積木 h 70），坐、蹲、趴、躺的姿勢用 k 縮；小圓 h 28（地上 26）、煤球 h 22。
   爸爸在沙發上（p1 盤腿坐、p9～10 躺著）離得遠，h 縮成 56。
   積木是手掌大的拼接積木：爸爸蹲著捏的紅積木（畫在 dad-hold-above 裡）寬約 6%，藍積木 stBlock 照它的大小放在正下方；
   p5 換成接好的 stStack（同一個位置）。說明書放大框 stManual 浮在中上方（x 47、底 y 44、頂 y 14，避開頁點），
   三格中心 x 約 37／47／57、y 29；p8 換成補了門的那張（門在第二、三格下半）。
   p10 爸爸和小葵搔癢是同一張圖（duo-tickle），當成爸爸的姿勢 tickle，那時單獨的小葵收起來。
   方向（原圖）：kiki-manual 盤腿坐正面捧書；kiki-clap、kiki-sit-laugh 正面；kiki-wow 朝左（p4、p5 翻面看右邊的爸爸）；
   kiki-roll-laugh 仰躺頭在左；kiki-tilt 往右看；kiki-draw-manual 趴著頭在右、紙在前面；
   dad-sit、dad-robot-walk、dad-hold-above、dad-robot-salute 朝左；dad-block-head 正面；dad-lie 頭在右；
   duo-tickle 爸爸在左坐著、小葵在右；dot-watch 往右下看；pepper-door-sniff 趴低朝左聞。 */
StoryData.addBook('ai-steps', {
  color: '#9CCBF2',
  cover: { bg: 'bg-living.jpg', actor: 'stDad', pose: 'robotWalk' },
  voices: {
    '小葵': { actor: 'stKiki', color: '#F7B8CB' },
    '小圓': { actor: 'stDot', color: '#8EC2F5' },
    '爸爸': { actor: 'stDad', color: '#F2C97E' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    stKiki: {
      clap: { src: 'kiki-clap.png' },                        // 站著拍手大笑，正面
      manual: { src: 'kiki-manual.png', k: 0.74 },           // 盤腿坐、捧著積木說明書
      wow: { src: 'kiki-wow.png' },                          // 雙手貼臉、眼睛睜大，朝左
      rollLaugh: { src: 'kiki-roll-laugh.png', k: 0.56 },    // 仰躺抱肚子笑、腳往上踢
      sitLaugh: { src: 'kiki-sit-laugh.png', k: 0.8 },       // 盤腿坐、雙手舉高歡呼
      draw: { src: 'kiki-draw-manual.png', k: 0.62 },        // 趴著用紅蠟筆畫說明書（連紙）
      tilt: { src: 'kiki-tilt.png' }                         // 站著歪頭、手指放臉頰，往右看
    },
    stDot: {
      happy: { src: 'dot-happy.png' },                       // 彎彎笑臉
      check: { src: 'dot-check.png' },                       // 螢幕綠色打勾
      watch: { src: 'dot-watch.png' }                        // 往右下看
    },
    stDad: {
      sit: { src: 'dad-sit.png', k: 0.62 },                  // 盤腿坐、笑咪咪，朝左
      robotWalk: { src: 'dad-robot-walk.png' },              // 手臂僵直伸前面、像機器人走路，朝左
      blockHead: { src: 'dad-block-head.png' },              // 頭頂紅積木、一手按著，正面
      holdAbove: { src: 'dad-hold-above.png', k: 0.86 },     // 蹲著、往左下捏著紅積木停在半空
      salute: { src: 'dad-robot-salute.png' },               // 直挺挺敬禮說「收到」，朝左
      lie: { src: 'dad-lie.png', k: 0.73 },                  // 躺著閉眼、頭上空電池，頭在右
      tickle: { src: 'duo-tickle.png' }                      // 爸爸坐著仰頭大笑＋右邊的小葵搔他癢
    },
    stPepper: {
      sniff: { src: 'pepper-door-sniff.png' }                // 趴低伸長脖子往左聞
    },
    stBox: {
      open: { src: 'blocks-newbox.png' }                     // 打開的新積木盒
    },
    stBlock: {
      blue: { src: 'block-blue.png' }                        // 一塊藍色拼接積木
    },
    stStack: {
      done: { src: 'blocks-stacked.png' }                    // 紅積木接在藍積木上（旁邊小星點）
    },
    stManual: {
      nodoor: { src: 'manual-nodoor.png' },                  // 小葵畫的說明書：三格，沒有門
      door: { src: 'manual-door.png' }                       // 補上門的說明書
    },
    stHouse: {
      nodoor: { src: 'house-nodoor.png' },                   // 積木小屋，沒有門
      door: { src: 'house-door.png' }                        // 前面紅牆多一扇小門
    }
  },
  taps: {
    stKiki: ['hop', 'hearts'],
    stDot: ['hop', 'sparkle'],
    stDad: ['nod', 'hearts'],
    stPepper: ['wiggle', 'hearts'],
    stBox: ['wiggle', 'sparkle'],
    stBlock: ['wiggle', 'sparkle'],
    stStack: ['wiggle', 'sparkle'],
    stManual: ['nod', 'sparkle'],
    stHouse: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 小葵坐在地毯上捧著新積木的說明書，旁邊是打開的積木盒；小圓在矮桌上；爸爸盤腿坐在沙發上看
      bg: 'bg-living.jpg',
      actors: [
        { id: 'stDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'stDad', pose: 'sit', x: 72, y: 59, h: 56 },
        { id: 'stBox', pose: 'open', x: 25, y: 93, h: 14, loop: 'still' },
        { id: 'stKiki', pose: 'manual', x: 45, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, at: 1.1, fx: 'sparkle', id: 'stBox' },                   // 「一盒新積木」
        { l: 0, at: 1.3, id: 'stBox', anim: 'wiggle' },
        { l: 0, at: 3.0, id: 'stKiki', anim: 'nod' },                    // 「一本說明書」
        { l: 0, at: 3.2, fx: 'sparkle', x: 45, y: 76 },
        { l: 1, id: 'stKiki', anim: 'hop' },                             // 「說明書上」
        { l: 1, at: 1.2, fx: 'sparkle', x: 40, y: 75 },                  // 「一步」
        { l: 1, at: 1.8, fx: 'sparkle', x: 45, y: 75 },                  // 「一步」
        { l: 1, at: 2.6, fx: 'sparkle', x: 50, y: 75 },                  // 「畫著怎麼蓋」
        { l: 1, at: 2.8, id: 'stDad', anim: 'nod' },
        { l: 2, id: 'stDot', anim: 'wiggle' },                           // 「叮！」
        { l: 2, at: 0.1, fx: 'sparkle', x: 17, y: 22 },
        { l: 2, at: 1.0, id: 'stDot', anim: 'hop' },                     // 「我是小圓」
        { l: 2, at: 2.8, fx: 'sparkle', id: 'stDot' },                   // 「人工智慧」
        { l: 2, at: 4.9, id: 'stDot', anim: 'nod' },                     // 「AI」
        { l: 2, at: 5.0, fx: 'sparkle', x: 17, y: 22 },
        { l: 3, id: 'stDot', anim: 'nod' },                              // 「指令就像」
        { l: 3, at: 1.4, fx: 'sparkle', x: 45, y: 76 },                  // 「說明書」
        { l: 3, at: 1.5, id: 'stKiki', anim: 'nod' },
        { l: 3, at: 3.6, id: 'stDot', anim: 'nod' },                     // 「一步」
        { l: 3, at: 4.2, id: 'stDot', anim: 'nod' },                     // 「一步做」
        { l: 3, at: 4.5, fx: 'sparkle', id: 'stDot' }
      ]
    },
    { // 2 爸爸從沙發站起來，手臂僵直、像機器人一頓一頓走過來；小葵拍手大笑
      bg: 'bg-living.jpg',
      actors: [
        { id: 'stDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'stDad', pose: 'sit', x: 72, y: 59, h: 56 },
        { id: 'stKiki', pose: 'clap', x: 31, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'stDad', pose: 'robotWalk', x: 76, y: 90, h: 64, dur: 0.8 },  // 「站起來」
        { l: 0, at: 1.3, id: 'stDad', x: 70, dur: 0.5 },                 // 「學機器人走路」一頓
        { l: 0, at: 1.9, id: 'stDad', x: 64, dur: 0.5 },                 //   一頓
        { l: 0, at: 2.1, id: 'stKiki', anim: 'hop' },
        { l: 1, id: 'stDad', anim: 'nod' },                              // 「爸爸來當機器人」
        { l: 1, at: 1.0, fx: 'sparkle', id: 'stDad' },
        { l: 1, at: 1.6, id: 'stKiki', anim: 'nod' },                    // 「小葵來下指令！」
        { l: 1, at: 2.3, id: 'stDad', anim: 'nod' },
        { l: 2, id: 'stKiki', anim: 'hop' },                             // 「好！」
        { l: 2, at: 0.2, fx: 'hearts', id: 'stKiki' },
        { l: 2, at: 1.9, id: 'stKiki', anim: 'wiggle' },                 // 「開始！」
        { l: 2, at: 2.1, id: 'stDad', x: 58, dur: 0.5 },                 //   機器人往前一步
        { l: 3, id: 'stDad', anim: 'nod' },                              // 「收到！」
        { l: 3, at: 0.9, id: 'stDad', anim: 'nod' },                     // 「我是爸爸機器人」
        { l: 3, at: 1.9, fx: 'sparkle', id: 'stDad' },
        { l: 3, at: 2.7, id: 'stDad', anim: 'nod' },                     // 「我只會照妳說的話做」
        { l: 3, at: 3.4, id: 'stKiki', anim: 'hop' }
      ]
    },
    { // 3 小葵下指令；爸爸機器人把紅積木放在自己頭上、一手按著；小葵笑倒在地毯上
      bg: 'bg-living.jpg',
      actors: [
        { id: 'stDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'stKiki', pose: 'clap', x: 31, y: 95, h: 50 },
        { id: 'stDad', pose: 'salute', x: 62, y: 92, h: 64 }
      ],
      cues: [
        { l: 0, id: 'stKiki', anim: 'hop' },                             // 「把紅色積木」
        { l: 0, at: 1.3, id: 'stKiki', anim: 'nod' },                    // 「放上去！」
        { l: 1, id: 'stDad', anim: 'nod' },                              // 「爸爸機器人」
        { l: 1, at: 2.7, id: 'stDad', pose: 'blockHead', h: 68, anim: 'hop' },  // 「放在自己的頭上」
        { l: 1, at: 3.3, fx: 'sparkle', x: 62, y: 27 },
        { l: 2, id: 'stKiki', pose: 'rollLaugh', anim: 'hop' },          // 「不是頭上啦！」
        { l: 2, at: 0.3, fx: 'hearts', id: 'stKiki' },
        { l: 2, at: 1.0, id: 'stKiki', anim: 'wiggle' },
        { l: 3, id: 'stDad', anim: 'nod' },                              // 「收到！」
        { l: 3, at: 1.4, id: 'stDad', anim: 'nod' },                     // 「可是妳沒有說」
        { l: 3, at: 2.5, id: 'stDad', anim: 'wiggle' },                  // 「要放在哪裡」
        { l: 3, at: 2.7, fx: 'sparkle', x: 62, y: 27 },
        { l: 3, at: 3.0, id: 'stKiki', anim: 'wiggle' }
      ]
    },
    { // 4 地毯上一塊藍積木；爸爸機器人蹲著捏著紅積木，停在藍積木上方一動也不動；小葵瞪大眼睛
      bg: 'bg-living.jpg',
      actors: [
        { id: 'stDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'stBlock', pose: 'blue', x: 52.5, y: 84.7, h: 6.8, loop: 'still' },
        { id: 'stKiki', pose: 'clap', x: 29, y: 95, h: 50 },
        { id: 'stDad', pose: 'salute', x: 66, y: 92, h: 64 }
      ],
      cues: [
        { l: 0, id: 'stKiki', anim: 'hop' },                             // 「把紅色積木」
        { l: 0, at: 1.6, fx: 'sparkle', id: 'stBlock' },                 // 「拿到藍色積木上面！」
        { l: 0, at: 1.7, id: 'stBlock', anim: 'wiggle' },
        { l: 1, id: 'stDad', anim: 'nod' },                              // 「爸爸機器人」
        { l: 1, at: 1.0, id: 'stDad', pose: 'holdAbove', x: 62 },         // 「拿著紅色積木」蹲下
        { l: 1, at: 2.3, fx: 'sparkle', x: 52.5, y: 74 },                  // 「停在藍色積木上面」
        { l: 1, at: 2.4, id: 'stKiki', pose: 'wow', flip: true, anim: 'hop' },
        { l: 1, at: 4.1, fx: 'sparkle', x: 52.5, y: 74 },                  // 「一直不放手」
        { l: 2, id: 'stKiki', anim: 'nod' },                             // 「爸爸，」
        { l: 2, at: 0.9, id: 'stKiki', anim: 'wiggle' },                 // 「你怎麼不放下去？」
        { l: 3, id: 'stDad', anim: 'nod' },                              // 「收到！」
        { l: 3, at: 1.0, id: 'stDad', anim: 'nod' },                     // 「妳沒有說」
        { l: 3, at: 2.1, fx: 'sparkle', x: 52.5, y: 74 },                  // 「要放手」
        { l: 3, at: 2.3, id: 'stKiki', anim: 'hop' }
      ]
    },
    { // 5 照新的指令，紅積木接在藍積木上了；小葵舉起雙手歡呼；小圓螢幕打勾
      bg: 'bg-living.jpg',
      actors: [
        { id: 'stDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'stBlock', pose: 'blue', x: 52.5, y: 84.7, h: 6.8, loop: 'still' },
        { id: 'stStack', pose: 'done', x: 52.5, y: 85.3, h: 11, loop: 'still', hidden: true },
        { id: 'stKiki', pose: 'wow', flip: true, x: 29, y: 95, h: 50 },
        { id: 'stDad', pose: 'holdAbove', x: 62, y: 92, h: 64 }
      ],
      cues: [
        { l: 0, id: 'stKiki', pose: 'clap', flip: false, anim: 'hop' },  // 「先對齊」
        { l: 0, at: 0.4, id: 'stDad', anim: 'nod' },
        { l: 0, at: 1.2, id: 'stBlock', hide: true },                    // 「放下去」
        { l: 0, at: 1.2, id: 'stStack', show: true },
        { l: 0, at: 1.2, id: 'stDad', pose: 'salute', x: 66 },
        { l: 0, at: 2.1, id: 'stStack', anim: 'nod' },                   // 「再按緊！」
        { l: 0, at: 2.2, fx: 'sparkle', id: 'stStack' },
        { l: 1, id: 'stKiki', pose: 'sitLaugh', anim: 'hop' },           // 「成功了！」
        { l: 1, at: 0.1, fx: 'hearts', id: 'stKiki' },
        { l: 1, at: 0.3, id: 'stDot', pose: 'check', anim: 'hop' },
        { l: 1, at: 0.4, fx: 'sparkle', id: 'stDot' },
        { l: 1, at: 1.9, fx: 'sparkle', id: 'stStack' },                 // 「接在藍色積木上了」
        { l: 1, at: 2.2, id: 'stDad', anim: 'nod' },
        { l: 2, id: 'stKiki', anim: 'nod' },                             // 「說清楚」
        { l: 2, at: 1.0, id: 'stKiki', anim: 'nod' },                    // 「一步」
        { l: 2, at: 1.7, id: 'stKiki', anim: 'nod' },                    // 「一步來！」
        { l: 2, at: 2.0, fx: 'hearts', id: 'stKiki' },
        { l: 3, id: 'stDot', pose: 'happy', anim: 'wiggle' },            // 「叮！」
        { l: 3, at: 0.8, id: 'stDot', anim: 'nod' },                     // 「指令要說清楚」
        { l: 3, at: 3.0, id: 'stDot', pose: 'check', anim: 'hop' },      // 「做完也要檢查」
        { l: 3, at: 3.1, fx: 'sparkle', id: 'stDot' },
        { l: 3, at: 3.8, fx: 'sparkle', id: 'stStack' }                  // 「對不對」
      ]
    },
    { // 6 小葵趴在地上用蠟筆畫自己的說明書，放大框浮在中上方：藍牆→加紅牆→加屋頂；爸爸機器人站著敬禮
      bg: 'bg-living.jpg',
      actors: [
        { id: 'stDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'stManual', pose: 'nodoor', x: 47, y: 44, h: 30, loop: 'still', hidden: true },
        { id: 'stKiki', pose: 'draw', x: 44, y: 95, h: 50 },
        { id: 'stDad', pose: 'salute', x: 78, y: 92, h: 64 }
      ],
      cues: [
        { l: 0, id: 'stKiki', anim: 'hop' },                             // 「我來畫說明書！」
        { l: 0, at: 0.9, fx: 'sparkle', x: 50, y: 85 },
        { l: 0, at: 1.7, id: 'stDad', anim: 'nod' },                     // 「請爸爸機器人」
        { l: 0, at: 2.9, id: 'stKiki', anim: 'nod' },                    // 「蓋小屋」
        { l: 1, id: 'stManual', show: true },                            // 旁白：說明書放大
        { l: 1, at: 0.4, fx: 'sparkle', x: 37, y: 29 },                  // 「第一步，藍色積木」
        { l: 1, at: 1.2, fx: 'sparkle', x: 37, y: 31 },
        { l: 1, at: 2.4, fx: 'sparkle', x: 47, y: 29 },                  // 「第二步，紅色積木」
        { l: 1, at: 3.4, fx: 'sparkle', x: 47, y: 31 },
        { l: 1, at: 4.7, fx: 'sparkle', x: 57, y: 27 },                  // 「第三步，屋頂」
        { l: 1, at: 5.5, fx: 'sparkle', x: 57, y: 25 },
        { l: 1, at: 5.6, id: 'stKiki', anim: 'nod' },
        { l: 2, id: 'stDad', anim: 'nod' },                              // 「收到！」
        { l: 2, at: 0.9, id: 'stDad', anim: 'nod' },                     // 「爸爸機器人」
        { l: 2, at: 2.0, id: 'stDad', anim: 'hop' },                     // 「準備好了！」
        { l: 2, at: 2.1, fx: 'sparkle', id: 'stDad' }
      ]
    },
    { // 7 爸爸機器人照說明書蓋好積木小屋：左右藍牆、前後紅牆、三角屋頂，沒有門；小葵歪著頭看
      bg: 'bg-living.jpg',
      actors: [
        { id: 'stDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'stManual', pose: 'nodoor', x: 47, y: 44, h: 30, loop: 'still', hidden: true },
        { id: 'stHouse', pose: 'nodoor', x: 47, y: 90, h: 24, loop: 'still', hidden: true },
        { id: 'stKiki', pose: 'clap', x: 25, y: 95, h: 50 },
        { id: 'stDad', pose: 'salute', x: 76, y: 92, h: 64 }
      ],
      cues: [
        { l: 0, id: 'stDad', anim: 'nod' },                              // 「爸爸機器人」
        { l: 0, at: 1.0, id: 'stManual', show: true },                   // 「照著說明書」
        { l: 0, at: 2.4, fx: 'sparkle', x: 37, y: 29 },                  // 「一步」
        { l: 0, at: 2.5, id: 'stDad', anim: 'nod' },
        { l: 0, at: 3.2, fx: 'sparkle', x: 47, y: 29 },                  // 「一步」
        { l: 0, at: 3.3, id: 'stDad', anim: 'nod' },
        { l: 0, at: 3.8, id: 'stManual', hide: true },                   // 「蓋好了小屋」
        { l: 0, at: 3.8, id: 'stHouse', show: true },
        { l: 0, at: 3.9, fx: 'sparkle', id: 'stHouse' },
        { l: 0, at: 4.4, id: 'stHouse', anim: 'nod' },
        { l: 1, id: 'stKiki', pose: 'tilt', anim: 'nod' },               // 「咦，」
        { l: 1, at: 0.6, id: 'stKiki', anim: 'wiggle' },                 // 「小屋怎麼沒有門？」
        { l: 1, at: 1.4, fx: 'sparkle', x: 48, y: 84 },
        { l: 2, id: 'stDad', anim: 'nod' },                              // 「收到！」
        { l: 2, at: 0.9, id: 'stManual', show: true },                   // 「說明書上」
        { l: 2, at: 1.9, fx: 'sparkle', x: 47, y: 34 },                  // 「沒有畫門」
        { l: 2, at: 2.4, fx: 'sparkle', x: 57, y: 34 },
        { l: 2, at: 2.6, id: 'stDad', anim: 'nod' },
        { l: 3, id: 'stKiki', pose: 'clap', anim: 'hop' },               // 「我忘了畫門！」
        { l: 3, at: 0.4, fx: 'hearts', id: 'stKiki' },
        { l: 3, at: 0.8, id: 'stKiki', anim: 'wiggle' }
      ]
    },
    { // 8 小葵趴著在說明書第二格的紅牆上補畫門，第三格也補；小圓滾下來靠過來看；沒有門的小屋還在一旁
      bg: 'bg-living.jpg',
      actors: [
        { id: 'stDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'stManual', pose: 'nodoor', x: 47, y: 44, h: 30, loop: 'still' },
        { id: 'stHouse', pose: 'nodoor', x: 65, y: 86, h: 22, loop: 'still' },
        { id: 'stKiki', pose: 'draw', x: 47, y: 95, h: 50 },
        { id: 'stDad', pose: 'salute', x: 83, y: 92, h: 64 }
      ],
      cues: [
        { l: 0, id: 'stDot', anim: 'wiggle' },                           // 「叮！」
        { l: 0, at: 0.3, id: 'stDot', x: 26, y: 91, h: 26, dur: 1.4 },   //   滾下來靠過去看
        { l: 0, at: 1.6, fx: 'sparkle', x: 47, y: 34 },                  // 「說明書沒有畫門」
        { l: 0, at: 2.7, fx: 'sparkle', id: 'stHouse' },                 // 「小屋就沒有門」
        { l: 0, at: 3.4, id: 'stHouse', anim: 'wiggle' },
        { l: 0, at: 4.3, id: 'stDot', anim: 'nod' },                     // 「電腦的指令」
        { l: 0, at: 5.4, id: 'stDot', anim: 'nod' },                     // 「也是這樣」
        { l: 1, id: 'stKiki', anim: 'hop' },                             // 「我在第二步」
        { l: 1, at: 0.6, fx: 'sparkle', x: 47, y: 29 },
        { l: 1, at: 1.3, id: 'stManual', pose: 'door' },                 // 「加上門！」
        { l: 1, at: 1.4, fx: 'sparkle', x: 47, y: 35 },
        { l: 1, at: 1.7, fx: 'sparkle', x: 57, y: 35 },
        { l: 1, at: 1.8, id: 'stKiki', anim: 'nod' },
        { l: 2, id: 'stDad', anim: 'nod' },                              // 「收到！」
        { l: 2, at: 1.3, fx: 'sparkle', id: 'stManual' },                // 「我照新的說明書」
        { l: 2, at: 2.5, id: 'stDad', anim: 'hop' },                     // 「再蓋一次」
        { l: 2, at: 2.8, id: 'stDot', anim: 'hop' }
      ]
    },
    { // 9 新蓋的小屋前面紅牆有門；煤球湊到門前聞一聞；小葵拍手；爸爸機器人沒電，躺到沙發上
      bg: 'bg-living.jpg',
      actors: [
        { id: 'stDot', pose: 'happy', x: 12, y: 93, h: 26 },
        { id: 'stHouse', pose: 'door', x: 47, y: 89, h: 24, loop: 'still' },
        { id: 'stPepper', pose: 'sniff', x: 112, y: 94, h: 22 },
        { id: 'stKiki', pose: 'clap', x: 28, y: 95, h: 50 },
        { id: 'stDad', pose: 'salute', x: 80, y: 92, h: 64 }
      ],
      cues: [
        { l: 0, at: 0.3, fx: 'sparkle', id: 'stHouse' },                 // 「這一次」
        { l: 0, at: 1.3, fx: 'sparkle', x: 47.5, y: 86 },                // 「小屋有門了」
        { l: 0, at: 1.5, id: 'stHouse', anim: 'nod' },
        { l: 0, at: 1.6, id: 'stKiki', anim: 'hop' },
        { l: 0, at: 2.4, id: 'stPepper', x: 57, dur: 1.4 },              // 「黑貓煤球把頭湊過去」
        { l: 0, at: 4.6, id: 'stPepper', anim: 'nod' },                  // 「聞一聞」
        { l: 0, at: 5.0, id: 'stPepper', anim: 'nod' },
        { l: 0, at: 5.1, fx: 'hearts', id: 'stPepper' },
        { l: 1, id: 'stKiki', anim: 'hop' },                             // 「爸爸機器人，」
        { l: 1, at: 1.1, id: 'stKiki', anim: 'wiggle' },                 // 「謝謝你！」
        { l: 1, at: 1.3, fx: 'hearts', id: 'stKiki' },
        { l: 2, id: 'stDad', anim: 'nod' },                              // 「收到。」
        { l: 2, at: 1.1, id: 'stDad', anim: 'nod' },                     // 「機器人，」
        { l: 2, at: 2.2, id: 'stDad', anim: 'wiggle' },                  // 「沒電了」
        { l: 3, at: 1.0, id: 'stDad', pose: 'lie', x: 71, y: 62, h: 56, dur: 0.8 },  // 「躺在沙發上」
        { l: 3, at: 2.4, fx: 'zzz', id: 'stDad' },                       // 「閉上眼睛」
        { l: 3, at: 2.6, id: 'stKiki', anim: 'nod' }
      ]
    },
    { // 10 小葵撲到沙發旁搔爸爸的癢，爸爸笑著坐起來；小圓在旁邊笑
      bg: 'bg-living.jpg',
      actors: [
        { id: 'stDot', pose: 'happy', x: 14, y: 93, h: 26 },
        { id: 'stHouse', pose: 'door', x: 28, y: 86, h: 20, loop: 'still' },
        { id: 'stKiki', pose: 'clap', x: 44, y: 95, h: 50 },
        { id: 'stDad', pose: 'lie', x: 71, y: 62, h: 56 }
      ],
      cues: [
        { l: 0, id: 'stKiki', anim: 'hop' },                             // 「我來幫」
        { l: 0, at: 0.9, id: 'stKiki', x: 52, dur: 1.0 },                // 「爸爸機器人充電！」
        { l: 0, at: 1.9, fx: 'sparkle', id: 'stDad' },
        { l: 1, at: 0.3, id: 'stKiki', anim: 'hop' },                    // 「小葵伸手」
        { l: 1, at: 1.2, id: 'stKiki', hide: true },                     // 「搔爸爸的癢」
        { l: 1, at: 1.2, id: 'stDad', pose: 'tickle', x: 66, y: 86, h: 58, dur: 0.3 },
        { l: 1, at: 1.5, id: 'stDad', anim: 'wiggle' },
        { l: 2, id: 'stDad', anim: 'hop' },                              // 「好癢！」
        { l: 2, at: 0.4, fx: 'hearts', id: 'stDad' },
        { l: 2, at: 1.1, id: 'stDad', anim: 'wiggle' },                  // 「爸爸變回來了！」
        { l: 2, at: 1.5, fx: 'sparkle', id: 'stDad' },
        { l: 3, id: 'stDad', anim: 'wiggle' },                           // 小葵：「說清楚」
        { l: 3, at: 1.0, fx: 'hearts', x: 76, y: 50 },                   // 「一步」
        { l: 3, at: 1.6, id: 'stDad', anim: 'nod' },                     // 「一步來！」
        { l: 4, id: 'stDot', anim: 'hop' },                              // 「叮！」
        { l: 4, at: 0.1, fx: 'sparkle', id: 'stDot' },
        { l: 4, at: 1.4, id: 'stDot', anim: 'nod' },                     // 「一步」
        { l: 4, at: 1.9, id: 'stDot', anim: 'nod' },                     // 「一步來！」
        { l: 4, at: 2.2, fx: 'hearts', id: 'stDot' }
      ]
    }
  ]
});
