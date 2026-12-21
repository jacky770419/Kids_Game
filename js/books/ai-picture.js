/* 哪一張是AI畫的？：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 ai-picture-script.js。
   AI 系列第一本。角色 id 一律 ap 開頭；小葵（apKiki）、小圓（apDot）、媽媽（apMom）。
   全書同一間客廳 bg-living：矮木桌 x 4–30、桌面 y 48–50（小圓一直站在桌上 x 17、y 49）；粉藍圓地毯 x 9–88、y 69–97；
   右邊沙發 x 55–88、y 24–42，最右邊開著的房門 x 88–98（媽媽第 3 頁從這邊走進來）。
   大小：小葵站著 h 50、媽媽站著 h 64，坐、跪、趴的姿勢用 k 縮（h 不變）；小圓 h 28。
   平板／螢幕上的圖（apPic）是放大的小框，浮在畫面中上方（頂端 y 10，避開頁點）；角色腳都在地毯上，比小框靠前。
   故意畫錯的地方：apPic princess6 公主揮手那隻手六根手指（p2、p10 放大給她數）；小圓本身 dot-princess／-heart
   螢幕上的小公主畫成五根（太小看不出來），所以第 10 頁「六根手指」那句再把放大框叫出來。
   方向：kiki-sit-talk、kiki-count、kiki-point-screen 往左（指／湊向小圓或螢幕），point-screen 頭轉右看媽媽；
   kiki-squint、kiki-tilt、kiki-shout-laugh、kiki-shy 往右（看媽媽手上的平板）；kiki-draw 趴著朝右；
   mom-walk-tablet 往左走；mom-tablet、mom-pat 坐著朝左；mom-hold-drawing 正面舉畫；dot-watch 往右下看。 */
StoryData.addBook('ai-picture', {
  color: '#9CCBF2',
  cover: { bg: 'bg-living.jpg', actor: 'apKiki', pose: 'tilt' },
  voices: {
    '小葵': { actor: 'apKiki', color: '#F7B8CB' },
    '小圓': { actor: 'apDot', color: '#8EC2F5' },
    '媽媽': { actor: 'apMom', color: '#94D68C' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    apKiki: {
      sitTalk: { src: 'kiki-sit-talk.png', k: 0.76 },        // 跪坐、往左上指、開心說話
      count: { src: 'kiki-count.png', k: 0.76 },             // 跪坐往左湊、五指張開比一比
      pointScreen: { src: 'kiki-point-screen.png', k: 0.76 }, // 跪坐往左指、頭轉右
      squint: { src: 'kiki-squint.png', k: 0.74 },           // 跪坐往右湊、瞇眼
      tilt: { src: 'kiki-tilt.png' },                        // 站著歪頭、手指放臉頰
      shoutLaugh: { src: 'kiki-shout-laugh.png', k: 0.76 },  // 跪坐往後仰、往右指大笑
      shy: { src: 'kiki-shy.png', k: 0.76 },                 // 跪坐、雙手遮嘴偷笑
      laughBelly: { src: 'kiki-laugh-belly.png', k: 0.74 },  // 坐著抱肚子大笑、腳翹起來
      draw: { src: 'kiki-draw.png', k: 0.64 },               // 趴著朝右畫公主（連圖畫紙）
      proud: { src: 'kiki-proud.png' }                       // 站著雙手插腰
    },
    apDot: {
      happy: { src: 'dot-happy.png' },
      princess: { src: 'dot-princess.png' },                 // 螢幕變成畫框：揮手的公主
      sorry: { src: 'dot-sorry.png' },                       // 低頭道歉、冒汗珠
      watch: { src: 'dot-watch.png' },                       // 往右下看
      heart: { src: 'dot-princess-heart.png' }               // 同一張公主＋右上角小愛心
    },
    apMom: {
      walkTablet: { src: 'mom-walk-tablet.png' },            // 拿著平板往左走、揮手
      tablet: { src: 'mom-tablet.png', k: 0.7 },             // 側坐朝左、平板螢幕朝左
      pat: { src: 'mom-pat.png', k: 0.76 },                  // 跪坐朝左、往左伸手摸頭（比側坐高一點）
      holdDrawing: { src: 'mom-hold-drawing.png' }           // 站著把蠟筆公主畫舉在胸前
    },
    apPic: {
      princess6: { src: 'screen-princess6.png' },            // 小圓螢幕的放大：公主六根手指
      cake: { src: 'tablet-cake.png' },                      // 蛋糕牌子上亂七八糟的線
      dog: { src: 'tablet-dog.png' },                        // 塑膠亮的小白狗、融化的花
      photo: { src: 'tablet-photo.png' },                    // 真的照片：鼻子沾冰淇淋
      moon: { src: 'tablet-moon.png' },                      // 小貓在月亮上騎腳踏車
      drawing: { src: 'kiki-princess-drawing.png' }          // 小葵的蠟筆公主（五根手指）
    },
    apCrayons: {
      floor: { src: 'crayons.png' }
    }
  },
  taps: {
    apKiki: ['hop', 'hearts'],
    apDot: ['hop', 'sparkle'],
    apMom: ['nod', 'hearts'],
    apPic: ['nod', 'sparkle'],
    apCrayons: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 客廳：小葵坐在地毯上，對矮桌上的小圓說話；小圓的螢幕變出一個公主；地毯上有蠟筆和畫紙
      bg: 'bg-living.jpg',
      actors: [
        { id: 'apDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'apCrayons', pose: 'floor', x: 72, y: 93, h: 20, loop: 'still' },
        { id: 'apKiki', pose: 'sitTalk', x: 42, y: 93, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'apDot', anim: 'hop' },                    // 「小圓是人工智慧」
        { l: 0, at: 2.9, fx: 'sparkle', id: 'apDot' },                  // 「AI」
        { l: 0, at: 4.2, id: 'apDot', anim: 'nod' },                    // 「它的螢幕」
        { l: 1, id: 'apKiki', anim: 'hop' },                            // 「小圓，畫一個公主給我看！」
        { l: 1, at: 1.2, id: 'apKiki', anim: 'nod' },
        { l: 2, id: 'apDot', anim: 'wiggle' },                          // 「叮！」
        { l: 2, at: 0.7, id: 'apDot', pose: 'princess' },               // 「畫好了」
        { l: 2, at: 0.75, fx: 'sparkle', x: 17, y: 32 },
        { l: 3, at: 1.5, fx: 'sparkle', x: 17, y: 32 },                 // 「螢幕上就出現」
        { l: 3, at: 2.6, id: 'apDot', anim: 'nod' },                    // 「好漂亮的公主」
        { l: 4, id: 'apKiki', anim: 'hop' },                            // 「哇，好快！」
        { l: 4, at: 0.6, fx: 'hearts', id: 'apKiki' }
      ]
    },
    { // 2 小圓螢幕上的公主放大：揮手的手有六根手指；小葵湊過去伸出自己的手比一比，眉頭皺起來
      bg: 'bg-living.jpg',
      actors: [
        { id: 'apDot', pose: 'princess', x: 17, y: 49, h: 28 },
        { id: 'apPic', pose: 'princess6', x: 45, y: 62, h: 52, loop: 'still' },
        { id: 'apKiki', pose: 'count', x: 77, y: 94, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.2, fx: 'sparkle', id: 'apPic' },                  // 「好漂亮！」
        { l: 0, at: 1.5, id: 'apKiki', anim: 'nod' },                   // 「咦，等一下」
        { l: 1, at: 0.4, fx: 'sparkle', x: 52, y: 30 },                 // 「公主的手」
        { l: 1, at: 1.5, id: 'apKiki', anim: 'wiggle' },                // 「好奇怪喔」
        { l: 2, id: 'apKiki', anim: 'nod' },                            // 「一」
        { l: 2, at: 0.7, id: 'apKiki', anim: 'nod' },                   // 「二」
        { l: 2, at: 1.4, id: 'apKiki', anim: 'nod' },                   // 「三」
        { l: 2, at: 2.2, id: 'apKiki', anim: 'nod' },                   // 「四」
        { l: 2, at: 2.8, id: 'apKiki', anim: 'nod' },                   // 「五」
        { l: 2, at: 3.4, id: 'apKiki', anim: 'hop' },                   // 「六」
        { l: 2, at: 3.4, fx: 'sparkle', x: 52, y: 30 },
        { l: 2, at: 4.7, fx: 'sparkle', x: 52, y: 30 },                 // 「公主有六根手指！」
        { l: 3, id: 'apDot', pose: 'sorry', anim: 'nod' },              // 「叮！對不起」
        { l: 3, at: 0.1, id: 'apPic', hide: true },
        { l: 3, at: 1.7, id: 'apDot', anim: 'nod' }                     // 「我畫錯了」
      ]
    },
    { // 3 媽媽拿著平板從右邊的門走過來，坐在小葵旁邊；小葵指著小圓的螢幕給媽媽看
      bg: 'bg-living.jpg',
      actors: [
        { id: 'apDot', pose: 'princess', x: 17, y: 49, h: 28 },
        { id: 'apKiki', pose: 'pointScreen', x: 40, y: 93, h: 50 },
        { id: 'apMom', pose: 'walkTablet', x: 90, y: 90, h: 64 }
      ],
      cues: [
        { l: 0, id: 'apMom', x: 72, y: 93, dur: 1.4 },                  // 走過來
        { l: 0, at: 1.2, fx: 'sparkle', id: 'apMom' },                  // 「AI畫圖好快」
        { l: 0, at: 2.4, id: 'apKiki', anim: 'nod' },                   // 「可是有時候」
        { l: 0, at: 3.5, fx: 'sparkle', x: 17, y: 32 },                 // 「會畫錯」
        { l: 1, id: 'apMom', pose: 'tablet', x: 74 },                   // 旁白：坐下來，拿出平板
        { l: 1, at: 0.4, fx: 'sparkle', x: 66, y: 66 },                 // 「媽媽的平板裡」
        { l: 1, at: 1.4, id: 'apDot', anim: 'nod' },                    // 「小圓畫的圖」
        { l: 1, at: 2.8, fx: 'sparkle', x: 66, y: 66 },                 // 「真的照片」
        { l: 2, id: 'apMom', anim: 'nod' },                             // 「我們來玩遊戲」
        { l: 2, at: 1.2, id: 'apMom', anim: 'nod' },                    // 「找一找」
        { l: 3, id: 'apKiki', anim: 'hop' },                            // 「好！」
        { l: 3, at: 0.8, fx: 'sparkle', id: 'apKiki' }                  // 「我當小偵探！」
      ]
    },
    { // 4 第一張：生日蛋糕，牌子上的字亂七八糟；小葵湊過去瞇著眼睛看
      bg: 'bg-living.jpg',
      actors: [
        { id: 'apDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'apPic', pose: 'cake', x: 50, y: 52, h: 42, loop: 'still' },
        { id: 'apKiki', pose: 'squint', x: 30, y: 94, h: 50 },
        { id: 'apMom', pose: 'tablet', x: 76, y: 93, h: 64 }
      ],
      cues: [
        { l: 0, at: 0.2, fx: 'sparkle', id: 'apPic' },                  // 「第一張」
        { l: 0, at: 1.8, id: 'apPic', anim: 'nod' },                    // 「生日蛋糕」
        { l: 1, at: 0.8, fx: 'sparkle', x: 58, y: 25 },                 // 「蛋糕上的字」
        { l: 1, at: 1.3, id: 'apKiki', anim: 'wiggle' },                // 「歪七扭八」
        { l: 1, at: 2.8, id: 'apKiki', anim: 'nod' },                   // 「我看不懂」
        { l: 2, at: 0.2, fx: 'sparkle', x: 58, y: 25 },                 // 「字亂掉了」
        { l: 2, at: 1.1, id: 'apKiki', anim: 'hop' },                   // 「可能是AI做的！」
        { l: 3, id: 'apDot', pose: 'happy', anim: 'hop' },              // 「叮！那是我畫的」
        { l: 3, at: 0.6, fx: 'sparkle', id: 'apDot' }
      ]
    },
    { // 5 第二張：毛亮得像塑膠的小白狗，後面的花形狀好奇怪；小葵站著把頭歪向一邊
      bg: 'bg-living.jpg',
      actors: [
        { id: 'apDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'apPic', pose: 'dog', x: 50, y: 52, h: 42, loop: 'still' },
        { id: 'apKiki', pose: 'tilt', x: 24, y: 96, h: 48 },   // 站著：頭別碰到平板框
        { id: 'apMom', pose: 'tablet', x: 76, y: 93, h: 64 }
      ],
      cues: [
        { l: 0, at: 0.2, fx: 'sparkle', id: 'apPic' },                  // 「第二張」
        { l: 0, at: 1.4, id: 'apPic', anim: 'nod' },                    // 「小白狗」
        { l: 1, id: 'apKiki', anim: 'hop' },                            // 「我又找到了！」
        { l: 1, at: 1.8, fx: 'sparkle', x: 49, y: 30 },                 // 「牠好亮」
        { l: 1, at: 2.8, id: 'apKiki', anim: 'nod' },                   // 「好像塑膠做的」
        { l: 2, at: 0.6, fx: 'sparkle', x: 38, y: 21 },                 // 「後面的花」
        { l: 2, at: 1.2, fx: 'sparkle', x: 62, y: 33 },                 // 「形狀好奇怪」
        { l: 2, at: 1.5, id: 'apKiki', anim: 'wiggle' },
        { l: 3, id: 'apMom', anim: 'nod' },                             // 「毛亮得像塑膠」
        { l: 3, at: 2.3, id: 'apMom', anim: 'nod' },                    // 「也是一個線索」
        { l: 3, at: 2.4, fx: 'sparkle', id: 'apKiki' },
        { l: 4, id: 'apDot', pose: 'happy', anim: 'hop' },              // 「叮！小狗也是我畫的」
        { l: 4, at: 0.7, fx: 'sparkle', id: 'apDot' }
      ]
    },
    { // 6 第三張：真的照片，去年在動物園的小葵鼻子上沾了冰淇淋；小葵指著照片哈哈大叫
      bg: 'bg-living.jpg',
      actors: [
        { id: 'apDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'apPic', pose: 'photo', x: 50, y: 52, h: 42, loop: 'still' },
        { id: 'apKiki', pose: 'squint', x: 30, y: 94, h: 50 },
        { id: 'apMom', pose: 'tablet', x: 76, y: 93, h: 64 }
      ],
      cues: [
        { l: 0, at: 0.2, fx: 'sparkle', id: 'apPic' },                  // 「第三張」
        { l: 0, at: 1.6, id: 'apPic', anim: 'nod' },                    // 「一個女孩」
        { l: 0, at: 2.5, fx: 'sparkle', x: 43, y: 30 },                 // 「鼻子上」
        { l: 0, at: 3.6, id: 'apKiki', anim: 'wiggle' },                // 「一大團冰淇淋」
        { l: 1, id: 'apKiki', pose: 'shoutLaugh', anim: 'hop' },        // 「太好笑了！」
        { l: 1, at: 0.5, id: 'apKiki', anim: 'wiggle' },
        { l: 1, at: 1.6, id: 'apKiki', anim: 'hop' },                   // 「這一定是AI做的！」
        { l: 2, id: 'apMom', anim: 'nod' },                             // 「不是喔」
        { l: 2, at: 0.4, id: 'apMom', anim: 'nod' },
        { l: 2, at: 2.1, fx: 'sparkle', id: 'apPic' },                  // 「去年在動物園」
        { l: 2, at: 3.2, fx: 'hearts', id: 'apMom' }                    // 「我幫妳拍的照片！」
      ]
    },
    { // 7 小葵看著自己的照片，雙手遮住嘴巴笑、臉紅紅的；媽媽摸摸她的頭
      bg: 'bg-living.jpg',
      actors: [
        { id: 'apDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'apPic', pose: 'photo', x: 50, y: 52, h: 42, loop: 'still' },
        { id: 'apKiki', pose: 'shy', x: 46, y: 94, h: 50 },
        { id: 'apMom', pose: 'pat', x: 66, y: 94.5, h: 64 }   // 比小葵靠前：手放在她頭上
      ],
      cues: [
        { l: 0, id: 'apKiki', anim: 'hop' },                            // 「是我！」
        { l: 0, at: 0.2, fx: 'hearts', id: 'apKiki' },
        { l: 1, at: 0.6, id: 'apPic', hide: true },                     // 照片收起來
        { l: 1, at: 0.4, id: 'apMom', anim: 'nod' },                    // 「奇怪的照片」
        { l: 1, at: 1.6, id: 'apMom', anim: 'nod' },                    // 「不一定是AI做的」
        { l: 2, at: 0.1, id: 'apDot', anim: 'nod' },                    // 「AI做的圖」
        { l: 2, at: 1.9, fx: 'sparkle', id: 'apDot' },                  // 「看起來很真」
        { l: 3, id: 'apMom', anim: 'nod' },                             // 「看不出來的時候」
        { l: 3, at: 1.4, id: 'apMom', anim: 'nod' },                    // 「就問大人」
        { l: 3, at: 2.5, fx: 'hearts', id: 'apMom' },                   // 「這是真的嗎？」
        { l: 4, id: 'apKiki', anim: 'nod' },                            // 「好」
        { l: 4, at: 1.4, id: 'apKiki', anim: 'hop' },                   // 「就問大人！」
        { l: 4, at: 1.6, fx: 'hearts', id: 'apKiki' }
      ]
    },
    { // 8 第四張：戴太空帽的小貓在月亮上騎腳踏車；小葵抱著肚子大笑
      bg: 'bg-living.jpg',
      actors: [
        { id: 'apDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'apPic', pose: 'moon', x: 50, y: 52, h: 42, loop: 'still' },
        { id: 'apKiki', pose: 'squint', x: 30, y: 94, h: 50 },
        { id: 'apMom', pose: 'tablet', x: 76, y: 93, h: 64 }
      ],
      cues: [
        { l: 0, at: 0.2, fx: 'sparkle', id: 'apPic' },                  // 「第四張」
        { l: 0, at: 1.8, fx: 'sparkle', x: 45, y: 22 },                 // 「一隻小貓」
        { l: 0, at: 2.5, fx: 'sparkle', x: 38, y: 44 },                 // 「在月亮上」
        { l: 0, at: 3.4, id: 'apPic', anim: 'nod' },                    // 「騎腳踏車」
        { l: 1, id: 'apKiki', pose: 'laughBelly', x: 29, anim: 'hop' }, // 「小貓不會騎腳踏車」
        { l: 1, at: 0.6, id: 'apKiki', anim: 'wiggle' },
        { l: 1, at: 2.0, id: 'apKiki', anim: 'wiggle' },                // 「也不能去月亮！」
        { l: 2, id: 'apMom', anim: 'nod' },                             // 「照片裡有不會發生的事」
        { l: 2, at: 2.6, id: 'apMom', anim: 'nod' },                    // 「可能是AI做的」
        { l: 3, id: 'apDot', pose: 'happy', anim: 'hop' },              // 「叮！」
        { l: 3, at: 1.2, fx: 'sparkle', id: 'apPic' },                  // 「小貓騎腳踏車」
        { l: 3, at: 2.5, id: 'apDot', anim: 'nod' }                     // 「也是我畫的」
      ]
    },
    { // 9 小葵趴在地毯上用蠟筆畫公主，一邊畫手指一邊數到五；小圓在桌上往下看
      bg: 'bg-living.jpg',
      actors: [
        { id: 'apDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'apPic', pose: 'drawing', x: 74, y: 58, h: 46, loop: 'still', hidden: true },
        { id: 'apCrayons', pose: 'floor', x: 80, y: 95, h: 20, loop: 'still' },
        { id: 'apKiki', pose: 'draw', x: 46, y: 94, h: 50 }
      ],
      cues: [
        { l: 0, id: 'apKiki', anim: 'hop' },                            // 「換我來畫公主！」
        { l: 0, at: 1.7, id: 'apKiki', anim: 'nod' },                   // 「一」
        { l: 0, at: 2.3, id: 'apKiki', anim: 'nod' },                   // 「二」
        { l: 0, at: 3.0, id: 'apKiki', anim: 'nod' },                   // 「三」
        { l: 0, at: 3.7, id: 'apKiki', anim: 'nod' },                   // 「四」
        { l: 0, at: 4.2, id: 'apKiki', anim: 'nod' },                   // 「五」
        { l: 0, at: 4.9, fx: 'sparkle', x: 55, y: 80 },                 // 「五根手指！」
        { l: 1, id: 'apPic', show: true },                              // 旁白：小葵的公主放大
        { l: 1, at: 0.1, fx: 'sparkle', id: 'apPic' },
        { l: 1, at: 1.2, id: 'apPic', anim: 'nod' },                    // 「線條有一點歪」
        { l: 1, at: 2.9, fx: 'sparkle', x: 74, y: 44 },                 // 「裙子也塗出了線外」
        { l: 2, at: 1.0, id: 'apKiki', anim: 'hop' },                   // 「這是小葵自己畫的」
        { l: 2, at: 1.2, fx: 'hearts', id: 'apKiki' },
        { l: 3, id: 'apDot', pose: 'happy', anim: 'hop' },              // 「叮！」
        { l: 3, at: 0.8, fx: 'sparkle', id: 'apPic' }                   // 「好特別的公主」
      ]
    },
    { // 10 媽媽舉起小葵的蠟筆公主；小圓螢幕上還是六根手指的公主、角落一顆小愛心；小葵站在中間抬頭挺胸
      bg: 'bg-living.jpg',
      actors: [
        { id: 'apDot', pose: 'heart', x: 17, y: 49, h: 28 },
        { id: 'apPic', pose: 'princess6', x: 36, y: 44, h: 34, loop: 'still', hidden: true },   // 小圓右邊、小葵頭上
        { id: 'apKiki', pose: 'tilt', x: 48, y: 95, h: 50 },
        { id: 'apMom', pose: 'holdDrawing', x: 74, y: 95, h: 64 }
      ],
      cues: [
        { l: 0, id: 'apMom', anim: 'nod' },                             // 「這張是誰畫的呢？」
        { l: 0, at: 0.4, fx: 'sparkle', x: 74, y: 58 },
        { l: 1, id: 'apKiki', pose: 'proud', anim: 'hop' },             // 「是我畫的！」
        { l: 1, at: 1.1, id: 'apKiki', anim: 'nod' },                   // 「不是AI！」
        { l: 2, id: 'apDot', anim: 'hop' },                             // 「叮！」
        { l: 2, at: 0.5, fx: 'hearts', id: 'apDot' },                   // 「這一張」
        { l: 2, at: 1.5, id: 'apDot', anim: 'nod' },                    // 「一定不是我畫的」
        { l: 3, id: 'apPic', show: true },                              // 「因為小圓畫的公主」：放大框再出來
        { l: 3, at: 0.1, fx: 'sparkle', id: 'apPic' },
        { l: 3, at: 1.8, fx: 'sparkle', x: 41, y: 23 },                 // 「六根手指！」
        { l: 3, at: 1.8, id: 'apKiki', anim: 'hop' },
        { l: 3, at: 2.4, fx: 'hearts', id: 'apKiki' }
      ]
    }
  ]
});
