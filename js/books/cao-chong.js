/* 曹沖稱大象：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 cao-chong-script.js。
   角色全是新的，id 一律 cc 開頭：曹沖 ccChong、曹操 ccCao、老大臣 ccMin、士兵 ccSoldier（會說話的那個）、
   ccSoldier2／ccSoldier3／ccGuard（不說話的士兵，同一套圖）、大象 ccEle；其他是道具（不呼吸）。
   cc-cao-watch（曹操＋曹沖兩人一張）算曹沖的 watch（第 1 頁只有旁白）；caocao-hug（抱起曹沖）算曹操的 hug。
   方向：曹沖 explain／idea／point 朝右，clap 正面偏右；曹操 frown／sigh 朝右、gentle 彎腰朝左；
     大臣 scratch／idea 朝右、laugh／record 朝左、wet 朝右；士兵 ask／wet／shout／carry 朝右、lead 往右走（繩子拖在左後）、
     paint 趴著頭朝右（筆尖在右下）；大象三張都朝左（往右走、站在船上朝右要 flip）。
   背景：bg-plaza／bg-plaza-crowd 石板地 y 57 以下全空（人群在 y 38–57 的牆前）；
     bg-dock 碼頭在左半（上緣 y 50，右緣從 x 40、y 50 斜到 x 62、y 100），木樁 x 41–45／46–51／53–60（最大那根 y 71–97），
     碼頭右邊全是河（y 42 以下）；bg-dock-sunset 同構圖。
   吃水機關（第 6～10 頁）：船 ccBoat、紅線 ccLine、船上的大象或石頭 ccStones 都是紙偶，同一個 dur 一起改 y；
     水波板 ccWave 固定在最下面（x 81、y 100.7、h 10.4，下緣在畫面外），z 300 蓋住船身下半截：船往下移＝吃水變深。
     船 ccBoat x 86、h 20（船頭在畫面右邊外面一點，船才夠大、浪才不會蓋過船緣）。
     紅線 ccLine x 86、h 2.93、z 150：在船前面、在水波板後面——沉到水下就被水波板蓋住。
     數字（舞台高的百分比）：水波板的浪谷 y 95.1、浪尖 y 91.8；
       空船 ccBoat y 98.47（船緣 84.5）、紅線 y 91.2（整條在浪尖上面）；
       載大象／載剛好的石頭 ccBoat y 103.17（船緣 89.2）、紅線 y 95.9（紅線下緣剛好碰到浪谷）——跟空船差 4.7；
       石頭太多 ccBoat y 104.97、紅線 y 97.7（整條在浪谷下面）——再多 1.8。
     船上的大象 y＝船 y − 12.35（x 80）；石頭 y＝船 y − 13.25（x 80，h 從 4 長到 10.2）。
     注意：引擎移動時會加走路的搖晃（st-walk），船、紅線、大象各晃各的，紅線跟船會差一點點（約 0.3%），看起來像船在搖。
   頁點蓋住畫面最上面約 7%：想像泡泡、大象的頭都在 y 12 以下。 */
StoryData.addBook('cao-chong', {
  color: '#F7C873',
  cover: { bg: 'bg-plaza-crowd.jpg', actor: 'ccEle', pose: 'stand' },
  voices: {
    '曹沖': { actor: 'ccChong', color: '#FFD27A' },
    '曹操': { actor: 'ccCao', color: '#C7A5E8' },
    '大臣': { actor: 'ccMin', color: '#8EC2F5' },
    '士兵': { actor: 'ccSoldier', color: '#FF9E9E' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    ccChong: {
      explain: { src: 'cc-explain.png' },            // 抬頭往右上看、舉食指在臉旁
      idea: { src: 'cc-idea.png' },                  // 一手高舉、眼睛閃亮，3/4 朝右
      point: { src: 'cc-point.png' },                // 往右前方指
      clap: { src: 'cc-clap.png' },                  // 跳起來拍手
      watch: { src: 'cc-cao-watch.png' }             // 兩人一張：曹操（左）摸鬍子、曹沖拉著袖子踮腳，都朝右
    },
    ccCao: {
      gentle: { src: 'caocao-gentle.png', k: 0.9 },  // 彎腰扶膝，3/4 朝左往下看
      frown: { src: 'caocao-frown.png' },            // 仰頭往右上看、摸鬍子、皺眉
      sigh: { src: 'caocao-sigh.png' },              // 扶額嘆氣，3/4 朝右
      hug: { src: 'caocao-hug.png' }                 // 把曹沖高高抱起來，3/4 朝右
    },
    ccMin: {
      laugh: { src: 'min-laugh.png' },               // 低頭往左下看、摸鬍子哈哈笑
      scratch: { src: 'min-scratch.png' },           // 抓頭傻笑，3/4 朝右
      idea: { src: 'min-idea.png' },                 // 舉一根手指、閉眼得意
      record: { src: 'min-record.png' },             // 拿竹片和毛筆準備寫，3/4 朝左
      wet: { src: 'min-wet-laugh.png' }              // 全身濕答答、擦鬍子大笑
    },
    ccSoldier: {
      carry: { src: 'sol-carry.png' },               // 抱一顆大石頭往右走
      ask: { src: 'sol-ask.png' },                   // 雙手圍在嘴邊大聲問
      wet: { src: 'sol-wet.png' },                   // 全身濕答答、頭盔歪掉
      paint: { src: 'sol-paint.png' },               // 趴在地上、毛筆往右下伸（很寬，直接給 h）
      shout: { src: 'sol-shout.png' },               // 往右下指、抓頭盔大叫
      lead: { src: 'sol-lead.png' }                  // 往右走、拉著繩子回頭看
    },
    ccSoldier2: {
      carry: { src: 'sol-carry.png' },
      lead: { src: 'sol-lead.png' }
    },
    ccSoldier3: {
      carry: { src: 'sol-carry.png' }
    },
    ccGuard: {
      lead: { src: 'sol-lead.png' }
    },
    ccEle: {
      stand: { src: 'elephant-stand.png' },          // 站著，朝左
      walk: { src: 'elephant-walk.png' },            // 往左走、抬一隻前腳
      spray: { src: 'elephant-spray.png', k: 0.98 }  // 鼻子往左噴水（圖比較寬：換這張時 x 往噴水那邊少 2，身體才不會跳）
    },
    ccBoat: { still: { src: 'boat.png' } },          // 大木船，正側面，船頭在右
    ccWave: { still: { src: 'water-front.png' } },   // 水波板（舞台最前面那一條）
    ccLine: { still: { src: 'red-line.png' } },      // 紅線（獨立的紙偶，跟著船動）
    ccStones: { still: { src: 'stones-boat.png' } }, // 船上那一長堆石頭（用 h 從小變大）
    ccPile: { still: { src: 'stone-pile.png' } },    // 岸上的石頭堆
    ccPlank: { still: { src: 'plank.png' } },        // 上船的跳板
    ccBasin: { still: { src: 'water-basin.png' } },  // 大木水盆
    ccBubble: { still: { src: 'idea-bubble.png' } }, // 想像泡泡（小圓泡在左下）
    ccScale: { still: { src: 'scale-small.png' } },  // 普通的木頭秤
    ccBigScale: { still: { src: 'soldiers-scale.png' } }  // 五個士兵抬不動的大秤
  },
  taps: {
    ccChong: ['hop', 'sparkle'],
    ccCao: ['nod', 'hearts'],
    ccMin: ['wiggle', 'notes'],
    ccSoldier: ['hop', 'hearts'],
    ccSoldier2: ['hop', 'hearts'],
    ccSoldier3: ['hop', 'hearts'],
    ccGuard: ['hop', 'hearts'],
    ccEle: ['wiggle', 'spout'],
    ccBoat: ['nod', 'spout'],
    ccWave: ['nod', 'spout'],
    ccLine: ['nod', 'sparkle'],
    ccStones: ['nod', 'sparkle'],
    ccPile: ['nod', 'sparkle'],
    ccPlank: ['nod', 'sparkle'],
    ccBasin: ['wiggle', 'spout'],
    ccBubble: ['nod', 'sparkle'],
    ccScale: ['nod', 'sparkle'],
    ccBigScale: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 大宅院前的廣場：曹操和曹沖站在左邊；一個士兵牽著大象從右邊走進來
      bg: 'bg-plaza.jpg',
      actors: [
        { id: 'ccChong', pose: 'watch', x: 21, y: 96, h: 46 },
        { id: 'ccGuard', pose: 'lead', x: 112, y: 95, h: 36, flip: true },
        { id: 'ccEle', pose: 'walk', x: 140, y: 92, h: 50 }
      ],
      cues: [
        { l: 0, at: 2.5, fx: 'sparkle', x: 28, y: 60 },                 // 「小男孩」
        { l: 0, at: 3.7, id: 'ccChong', anim: 'hop' },                   // 「叫曹沖」
        { l: 1, at: 1.0, fx: 'sparkle', x: 14, y: 52 },                 // 「叫曹操」
        { l: 1, at: 3.2, fx: 'sparkle', x: 13, y: 46 },                 // 「大人物」
        { l: 2, at: 0.3, id: 'ccGuard', x: 47, dur: 2.4 },               // 「有人從南方送來」
        { l: 2, at: 0.5, id: 'ccEle', x: 74, dur: 2.4 },
        { l: 2, at: 2.9, id: 'ccEle', pose: 'stand', anim: 'wiggle' },   // 「大象」
        { l: 2, at: 3.0, id: 'ccChong', anim: 'hop' }
      ]
    },
    { // 2 熱鬧的廣場：大象站在中間；曹操皺眉看大象，老大臣抓頭
      bg: 'bg-plaza-crowd.jpg',
      actors: [
        { id: 'ccCao', pose: 'frown', x: 12, y: 97, h: 44 },
        { id: 'ccMin', pose: 'scratch', x: 30, y: 96, h: 40 },
        { id: 'ccEle', pose: 'stand', x: 66, y: 93, h: 56 }
      ],
      cues: [
        { l: 0, at: 1.5, fx: 'sparkle', x: 14, y: 44 },                 // 「全都跑來看」
        { l: 0, at: 1.9, fx: 'sparkle', x: 82, y: 44 },
        { l: 1, at: 0.3, fx: 'sparkle', x: 64, y: 84 },                 // 「腿像樹幹」
        { l: 1, at: 1.7, id: 'ccEle', anim: 'wiggle' },                  // 「耳朵像兩把大扇子」
        { l: 1, at: 2.8, id: 'ccEle', anim: 'wiggle' },
        { l: 2, id: 'ccCao', anim: 'hop' },                              // 「好大的大象！」
        { l: 2, at: 1.8, id: 'ccCao', anim: 'nod' },                     // 「多重」
        { l: 3, at: 0.5, id: 'ccMin', anim: 'wiggle' },                  // 「你看我」
        { l: 3, at: 1.4, id: 'ccCao', anim: 'nod' },                     // 「我看你」
        { l: 3, at: 2.6, id: 'ccMin', anim: 'nod' }                      // 「誰也不知道」
      ]
    },
    { // 3 老大臣得意地出主意；大秤做好了，三個士兵扛不動、兩個坐在地上；曹操扶額嘆氣
      bg: 'bg-plaza-crowd.jpg',
      actors: [
        { id: 'ccCao', pose: 'frown', x: 10, y: 97, h: 44 },
        { id: 'ccMin', pose: 'scratch', x: 27, y: 96, h: 40 },
        { id: 'ccBigScale', pose: 'still', x: 52, y: 91, h: 46, hidden: true },
        { id: 'ccEle', pose: 'stand', x: 82, y: 87, h: 46 }
      ],
      cues: [
        { l: 0, at: 1.9, id: 'ccMin', pose: 'idea', anim: 'nod' },      // 「摸著鬍子說」
        { l: 1, id: 'ccMin', anim: 'hop' },                              // 「大人」
        { l: 1, at: 1.8, fx: 'sparkle', x: 55, y: 60 },                 // 「好大」
        { l: 1, at: 2.5, fx: 'sparkle', x: 55, y: 60 },                 // 「好大的秤！」
        { l: 2, at: 0.3, id: 'ccBigScale', show: true },                 // 「大秤做好了」
        { l: 2, at: 0.4, fx: 'puff', x: 46, y: 80 },
        { l: 2, at: 2.0, id: 'ccBigScale', anim: 'wiggle' },             // 「太大了」
        { l: 2, at: 3.4, id: 'ccBigScale', anim: 'wiggle' },             // 「抬不起來」
        { l: 2, at: 3.6, id: 'ccEle', anim: 'nod' },
        { l: 3, id: 'ccCao', pose: 'sigh' },                             // 「唉」
        { l: 3, at: 0.1, id: 'ccMin', pose: 'scratch' },
        { l: 3, at: 1.4, id: 'ccCao', anim: 'nod' },                     // 「怎麼稱呢」
        { l: 3, at: 2.9, id: 'ccEle', anim: 'wiggle' }                   // 「大象到底有幾斤呢」
      ]
    },
    { // 4 士兵跑到大象面前大聲問；大象從水盆抬起鼻子噴他一身水，大家哈哈笑
      bg: 'bg-plaza-crowd.jpg',
      actors: [
        { id: 'ccSoldier', pose: 'ask', x: -8, y: 97, h: 38 },
        { id: 'ccBasin', pose: 'still', x: 60, y: 95, h: 15 },
        { id: 'ccEle', pose: 'stand', x: 75, y: 91, h: 52 }
      ],
      cues: [
        { l: 0, at: 1.5, id: 'ccSoldier', x: 47, dur: 1.2 },             // 「跑到大象面前」
        { l: 1, id: 'ccSoldier', anim: 'hop' },                          // 「大象，大象」
        { l: 1, at: 1.2, id: 'ccEle', anim: 'nod' },                     // 「你有幾斤？」
        { l: 2, at: 0.5, fx: 'spout', x: 54, y: 82 },                    // 「剛喝了水」
        { l: 2, at: 1.5, id: 'ccEle', pose: 'spray', x: 73, dur: 0.05 }, // 「噗！」
        { l: 2, at: 1.6, fx: 'spout', x: 50, y: 58 },
        { l: 2, at: 2.1, id: 'ccSoldier', pose: 'wet', anim: 'wiggle' }, // 「噴了士兵一身水」
        { l: 2, at: 3.2, fx: 'spout', x: 47, y: 58 },
        { l: 3, id: 'ccEle', pose: 'stand', x: 75, dur: 0.05, anim: 'wiggle' },  // 「大家都笑了」
        { l: 3, at: 0.4, fx: 'hearts', x: 14, y: 44 },
        { l: 3, at: 0.6, fx: 'hearts', x: 84, y: 44 },
        { l: 3, at: 2.2, id: 'ccSoldier', anim: 'nod' },                 // 「大象到底有幾斤呢？」
        { l: 3, at: 3.2, id: 'ccEle', anim: 'nod' }
      ]
    },
    { // 5 曹沖想起人跳上小船、船就往下沉（想像泡泡）；眼睛一亮舉手；大臣笑他，曹操彎腰聽
      bg: 'bg-plaza-crowd.jpg',
      actors: [
        { id: 'ccChong', pose: 'explain', x: 20, y: 97, h: 28 },
        { id: 'ccBubble', pose: 'still', x: 37, y: 60, h: 44, loop: 'still', hidden: true },
        { id: 'ccCao', pose: 'gentle', x: 52, y: 97, h: 44 },
        { id: 'ccMin', pose: 'laugh', x: 78, y: 96, h: 40 }
      ],
      cues: [
        { l: 0, at: 0.5, id: 'ccBubble', show: true },                   // 「想起」
        { l: 0, at: 0.6, id: 'ccChong', anim: 'nod' },
        { l: 0, at: 2.2, fx: 'puff', x: 38, y: 38 },                     // 「跳上小船」
        { l: 0, at: 4.0, id: 'ccBubble', anim: 'nod' },                  // 「往下沉」
        { l: 0, at: 4.1, fx: 'spout', x: 46, y: 42 },
        { l: 1, at: 0.6, fx: 'sparkle', x: 21, y: 76 },                  // 「眼睛一亮」
        { l: 1, at: 1.3, id: 'ccChong', pose: 'idea', anim: 'hop' },     // 「舉起手來」
        { l: 1, at: 1.9, id: 'ccBubble', hide: true },
        { l: 2, id: 'ccChong', anim: 'hop' },                            // 「爸爸，我有辦法！」
        { l: 3, id: 'ccMin', anim: 'hop' },                              // 「哈！」
        { l: 3, at: 1.6, id: 'ccMin', anim: 'wiggle' },                  // 「什麼辦法？」
        { l: 4, id: 'ccCao', anim: 'nod' },                              // 「沖兒，你說吧。」
        { l: 4, at: 0.8, id: 'ccChong', pose: 'explain', anim: 'nod' }
      ]
    },
    { // 6 河邊碼頭：曹沖指著大船；士兵牽大象走上跳板、上船；船往下沉
      bg: 'bg-dock.jpg',
      actors: [
        { id: 'ccMin', pose: 'scratch', x: 14, y: 68, h: 27 },
        { id: 'ccEle', pose: 'walk', x: 30, y: 84, h: 40, flip: true },
        { id: 'ccSoldier', pose: 'lead', x: 50, y: 88, h: 31 },
        { id: 'ccCao', pose: 'frown', x: 8, y: 99, h: 40 },
        { id: 'ccChong', pose: 'point', x: 25, y: 99, h: 26 },
        { id: 'ccPlank', pose: 'still', x: 59, y: 86.5, h: 3.6, z: -100, loop: 'still' },
        { id: 'ccBoat', pose: 'still', x: 86, y: 98.47, h: 20, loop: 'still' },
        { id: 'ccWave', pose: 'still', x: 81, y: 100.7, h: 10.4, z: 300, loop: 'still' }
      ],
      cues: [
        { l: 0, at: 1.4, fx: 'sparkle', x: 80, y: 84 },                  // 「大船旁」
        { l: 1, id: 'ccChong', anim: 'hop' },                            // 「請把大象牽到船上」
        { l: 1, at: 0.7, id: 'ccSoldier', anim: 'nod' },
        { l: 2, at: 0.0, id: 'ccSoldier', x: 46, y: 97, dur: 0.6 },      // 士兵讓開
        { l: 2, at: 0.2, id: 'ccEle', x: 52, y: 86.5, dur: 0.9 },          // 「大象一走上去」
        { l: 2, at: 1.1, id: 'ccEle', x: 80, y: 86.12, dur: 0.8 },
        { l: 2, at: 1.9, id: 'ccEle', pose: 'stand' },
        { l: 2, at: 1.9, id: 'ccPlank', hide: true },
        { l: 2, at: 2.0, id: 'ccBoat', y: 101.52, dur: 1.0 },              // 「船就往下沉」
        { l: 2, at: 2.0, id: 'ccEle', y: 89.17, dur: 1.0 },
        { l: 2, at: 2.4, fx: 'spout', x: 66, y: 90 },
        { l: 2, at: 2.5, fx: 'spout', x: 94, y: 90 },
        { l: 3, at: 0.9, id: 'ccEle', anim: 'nod' },                     // 「好多斤」
        { l: 3, at: 1.6, id: 'ccBoat', y: 103.17, dur: 0.9 },            // 「把船壓下去了」
        { l: 3, at: 1.6, id: 'ccEle', y: 90.82, dur: 0.9 },
        { l: 3, at: 2.0, fx: 'spout', x: 80, y: 91 },
        { l: 3, at: 2.2, id: 'ccMin', anim: 'wiggle' }
      ]
    },
    { // 7 士兵趴在碼頭邊沿著水面畫紅線；大象被牽下船，船浮起來，紅線跑到水面上
      bg: 'bg-dock.jpg',
      actors: [
        { id: 'ccChong', pose: 'point', x: 22, y: 98, h: 26 },
        { id: 'ccSoldier', pose: 'paint', x: 57, y: 98.5, h: 17, z: 400 },
        { id: 'ccPlank', pose: 'still', x: 59, y: 90.5, h: 3.6, z: -100, loop: 'still', hidden: true },
        { id: 'ccEle', pose: 'stand', x: 80, y: 90.82, h: 40, flip: true },
        { id: 'ccBoat', pose: 'still', x: 86, y: 103.17, h: 20, loop: 'still' },
        { id: 'ccLine', pose: 'still', x: 86, y: 95.9, h: 2.93, z: 150, loop: 'still', hidden: true },
        { id: 'ccWave', pose: 'still', x: 81, y: 100.7, h: 10.4, z: 300, loop: 'still' }
      ],
      cues: [
        { l: 0, id: 'ccChong', anim: 'hop' },                            // 「水碰到哪裡」
        { l: 0, at: 0.5, fx: 'sparkle', x: 66, y: 94 },
        { l: 0, at: 1.8, id: 'ccChong', anim: 'nod' },                   // 「畫一條線！」
        { l: 1, at: 0.6, id: 'ccSoldier', anim: 'nod' },                 // 「拿起毛筆」
        { l: 1, at: 1.8, id: 'ccLine', show: true },                     // 「畫了一條紅線」
        { l: 1, at: 1.9, fx: 'sparkle', x: 70, y: 94 },
        { l: 1, at: 2.3, fx: 'sparkle', x: 82, y: 94 },
        { l: 1, at: 2.7, fx: 'sparkle', x: 94, y: 94 },
        { l: 2, at: 0.3, id: 'ccPlank', show: true },                    // 「然後」
        { l: 2, at: 0.9, id: 'ccEle', flip: false, pose: 'walk' },       // 「把大象牽下船」
        { l: 2, at: 0.9, id: 'ccEle', x: 55, y: 90.5, dur: 0.8 },
        { l: 2, at: 1.7, id: 'ccEle', x: 38, y: 84, dur: 0.9 },
        { l: 3, id: 'ccPlank', hide: true },                             // 「船浮起來了」
        { l: 3, at: 0.1, id: 'ccEle', pose: 'stand' },
        { l: 3, at: 0.1, id: 'ccBoat', y: 98.47, dur: 1.2 },
        { l: 3, at: 0.1, id: 'ccLine', y: 91.2, dur: 1.2 },
        { l: 3, at: 1.5, fx: 'sparkle', x: 70, y: 91 },                  // 「紅線也跑到水面上了」
        { l: 3, at: 2.6, fx: 'sparkle', x: 88, y: 91 },
        { l: 3, at: 2.8, id: 'ccChong', anim: 'hop' }
      ]
    },
    { // 8 岸上一大堆石頭；大臣想不通；士兵排隊一顆一顆搬上船，船又慢慢往下沉
      bg: 'bg-dock.jpg',
      actors: [
        { id: 'ccPile', pose: 'still', x: 14, y: 66, h: 15, loop: 'still' },
        { id: 'ccSoldier3', pose: 'carry', x: 30, y: 74, h: 27 },
        { id: 'ccSoldier2', pose: 'carry', x: 41, y: 81, h: 29 },
        { id: 'ccSoldier', pose: 'carry', x: 49, y: 88, h: 31 },
        { id: 'ccChong', pose: 'point', x: 8, y: 99, h: 26 },
        { id: 'ccMin', pose: 'scratch', x: 22, y: 99, h: 36 },
        { id: 'ccStones', pose: 'still', x: 80, y: 85.22, h: 4, loop: 'still', hidden: true },
        { id: 'ccBoat', pose: 'still', x: 86, y: 98.47, h: 20, loop: 'still' },
        { id: 'ccLine', pose: 'still', x: 86, y: 91.2, h: 2.93, z: 150, loop: 'still' },
        { id: 'ccWave', pose: 'still', x: 81, y: 100.7, h: 10.4, z: 300, loop: 'still' }
      ],
      cues: [
        { l: 0, id: 'ccChong', anim: 'hop' },                            // 「現在」
        { l: 0, at: 1.1, fx: 'sparkle', x: 14, y: 58 },                  // 「石頭」
        { l: 1, id: 'ccMin', anim: 'wiggle' },                           // 「搬石頭？」
        { l: 1, at: 1.5, id: 'ccMin', anim: 'nod' },                     // 「做什麼呀？」
        { l: 2, at: 0.2, id: 'ccSoldier', x: 53, y: 92, dur: 1.0 },      // 「士兵們」
        { l: 2, at: 0.3, id: 'ccSoldier2', x: 45, y: 84, dur: 1.0 },
        { l: 2, at: 0.4, id: 'ccSoldier3', x: 34, y: 77, dur: 1.0 },
        { l: 2, at: 1.6, id: 'ccStones', show: true },                   // 「一顆」
        { l: 2, at: 1.6, id: 'ccBoat', y: 99.67, dur: 0.5 },
        { l: 2, at: 1.6, id: 'ccLine', y: 92.4, dur: 0.5 },
        { l: 2, at: 1.6, id: 'ccStones', y: 86.42, dur: 0.5 },
        { l: 2, at: 2.2, id: 'ccStones', h: 6.5, dur: 0.4 },             // 「一顆」
        { l: 2, at: 2.2, id: 'ccBoat', y: 100.87, dur: 0.5 },
        { l: 2, at: 2.2, id: 'ccLine', y: 93.6, dur: 0.5 },
        { l: 2, at: 2.2, id: 'ccStones', y: 87.62, dur: 0.5 },
        { l: 2, at: 2.3, id: 'ccSoldier2', anim: 'hop' },
        { l: 2, at: 2.9, id: 'ccSoldier3', anim: 'hop' },                // 「搬上船」
        { l: 3, at: 0.4, id: 'ccStones', h: 8.6, dur: 0.6 },             // 「船又開始往下沉了」
        { l: 3, at: 0.5, id: 'ccBoat', y: 102.07, dur: 1.4 },
        { l: 3, at: 0.5, id: 'ccLine', y: 94.8, dur: 1.4 },
        { l: 3, at: 0.5, id: 'ccStones', y: 88.82, dur: 1.4 },
        { l: 3, at: 1.2, fx: 'spout', x: 66, y: 91 },
        { l: 3, at: 1.4, fx: 'spout', x: 94, y: 91 }
      ]
    },
    { // 9 石頭太多，紅線沉到水下面，士兵大叫；搬下一顆，水剛好碰到紅線；曹沖拍手跳起來
      bg: 'bg-dock.jpg',
      actors: [
        { id: 'ccChong', pose: 'explain', x: 14, y: 98, h: 28 },
        { id: 'ccSoldier2', pose: 'carry', x: 64, y: 88, h: 29, hidden: true },
        { id: 'ccSoldier', pose: 'shout', x: 42, y: 96, h: 33 },
        { id: 'ccStones', pose: 'still', x: 80, y: 91.72, h: 10.6, loop: 'still' },
        { id: 'ccBoat', pose: 'still', x: 86, y: 104.97, h: 20, loop: 'still' },
        { id: 'ccLine', pose: 'still', x: 86, y: 97.7, h: 2.93, z: 150, loop: 'still' },
        { id: 'ccWave', pose: 'still', x: 81, y: 100.7, h: 10.4, z: 300, loop: 'still' }
      ],
      cues: [
        { l: 0, id: 'ccSoldier', anim: 'hop' },                          // 「哎呀」
        { l: 0, at: 0.8, fx: 'spout', x: 72, y: 93 },                    // 「紅線跑到水下面去了！」
        { l: 0, at: 1.6, id: 'ccSoldier', anim: 'wiggle' },
        { l: 1, id: 'ccChong', anim: 'nod' },                            // 「石頭太多了」
        { l: 1, at: 1.4, id: 'ccChong', anim: 'nod' },                   // 「搬下來一顆」
        { l: 2, id: 'ccSoldier2', show: true, flip: true },              // 「搬走一顆」
        { l: 2, at: 0.1, id: 'ccSoldier2', x: 50, y: 86, dur: 1.0 },
        { l: 2, at: 0.6, id: 'ccStones', h: 10.2, dur: 0.4 },
        { l: 2, at: 0.6, id: 'ccBoat', y: 103.17, dur: 1.0 },            // 船浮上來一點
        { l: 2, at: 0.6, id: 'ccLine', y: 95.9, dur: 1.0 },
        { l: 2, at: 0.6, id: 'ccStones', y: 89.92, dur: 1.0 },
        { l: 2, at: 2.0, fx: 'sparkle', x: 68, y: 94 },                  // 「水剛好碰到紅線」
        { l: 2, at: 2.2, fx: 'sparkle', x: 80, y: 94 },
        { l: 2, at: 2.4, fx: 'sparkle', x: 92, y: 94 },
        { l: 3, id: 'ccChong', pose: 'clap', anim: 'hop' },              // 「就是這樣！」
        { l: 3, at: 0.2, fx: 'hearts', id: 'ccChong' },
        { l: 3, at: 0.4, id: 'ccSoldier', anim: 'hop' }
      ]
    },
    { // 10 曹沖在岸上跟爸爸說明，曹操彎腰聽；後面士兵把石頭放上秤，大臣在竹片上記下來
      bg: 'bg-dock.jpg',
      actors: [
        { id: 'ccSoldier', pose: 'carry', x: 6, y: 72, h: 24, hidden: true },
        { id: 'ccScale', pose: 'still', x: 19, y: 70, h: 21, loop: 'still', hidden: true },
        { id: 'ccMin', pose: 'record', x: 33, y: 72, h: 25, hidden: true },
        { id: 'ccChong', pose: 'explain', x: 27, y: 98, h: 28 },
        { id: 'ccCao', pose: 'gentle', x: 45, y: 98, h: 42 },
        { id: 'ccStones', pose: 'still', x: 80, y: 89.92, h: 10.2, loop: 'still' },
        { id: 'ccBoat', pose: 'still', x: 86, y: 103.17, h: 20, loop: 'still' },
        { id: 'ccLine', pose: 'still', x: 86, y: 95.9, h: 2.93, z: 150, loop: 'still' },
        { id: 'ccWave', pose: 'still', x: 81, y: 100.7, h: 10.4, z: 300, loop: 'still' }
      ],
      cues: [
        { l: 0, at: 0.2, fx: 'sparkle', x: 58, y: 60 },                  // 「大象」
        { l: 0, at: 1.4, fx: 'sparkle', x: 72, y: 94 },                  // 「紅線」
        { l: 0, at: 2.2, fx: 'sparkle', x: 80, y: 84 },                  // 「石頭」
        { l: 0, at: 3.5, fx: 'sparkle', x: 88, y: 94 },                  // 「紅線」
        { l: 1, at: 0.9, id: 'ccChong', anim: 'hop' },                   // 「石頭和大象一樣重！」
        { l: 1, at: 2.2, id: 'ccCao', anim: 'nod' },
        { l: 1, at: 2.3, fx: 'sparkle', id: 'ccCao' },
        { l: 2, at: 0.6, id: 'ccChong', anim: 'nod' },                   // 「每顆石頭都不大」
        { l: 2, at: 1.9, id: 'ccScale', show: true },                    // 「放上秤」
        { l: 2, at: 2.0, fx: 'sparkle', x: 19, y: 58 },
        { l: 2, at: 2.8, id: 'ccCao', anim: 'nod' },                     // 「就可以稱了」
        { l: 3, id: 'ccSoldier', show: true },                           // 「大家把石頭」
        { l: 3, id: 'ccMin', show: true },
        { l: 3, at: 0.1, id: 'ccSoldier', x: 9, dur: 0.6 },
        { l: 3, at: 1.0, id: 'ccScale', anim: 'nod' },                   // 「一顆」
        { l: 3, at: 1.1, id: 'ccMin', anim: 'nod' },
        { l: 3, at: 1.5, id: 'ccScale', anim: 'nod' },                   // 「一顆」
        { l: 3, at: 1.6, id: 'ccMin', anim: 'nod' },
        { l: 3, at: 2.2, fx: 'sparkle', x: 33, y: 52 },                  // 「稱好」
        { l: 3, at: 3.0, fx: 'sparkle', x: 19, y: 54 }                   // 「再加起來」
      ]
    },
    { // 11 傍晚的河邊：曹操把曹沖抱起來；大臣不好意思；大象噴了大臣一身水，大臣擦著鬍子也笑了
      bg: 'bg-dock-sunset.jpg',
      actors: [
        { id: 'ccEle', pose: 'stand', x: 30, y: 76, h: 40, flip: true },
        { id: 'ccMin', pose: 'scratch', x: 48, y: 94, h: 38 },
        { id: 'ccCao', pose: 'hug', x: 14, y: 98, h: 46 }
      ],
      cues: [
        { l: 0, at: 0.4, fx: 'sparkle', id: 'ccEle' },                   // 「大象有幾斤」
        { l: 0, at: 1.4, id: 'ccCao', anim: 'hop' },                     // 「終於知道了！」
        { l: 1, id: 'ccCao', anim: 'nod' },                              // 「沖兒，你真聰明！」
        { l: 1, at: 1.0, fx: 'hearts', id: 'ccCao' },
        { l: 2, id: 'ccMin', anim: 'nod' },                              // 「原來」
        { l: 2, at: 1.5, id: 'ccMin', anim: 'wiggle' },                  // 「也有好辦法」
        { l: 3, id: 'ccEle', pose: 'spray', x: 32, dur: 0.05 },          // 「噗！」
        { l: 3, at: 0.2, fx: 'spout', x: 48, y: 50 },
        { l: 3, at: 2.0, fx: 'spout', x: 48, y: 56 },                    // 「大臣」
        { l: 3, at: 2.4, id: 'ccMin', pose: 'wet', anim: 'wiggle' },     // 「一身水！」
        { l: 4, id: 'ccEle', pose: 'stand', x: 30, dur: 0.05, anim: 'wiggle' },  // 「大臣擦著鬍子」
        { l: 4, at: 1.5, id: 'ccMin', anim: 'hop' },                     // 「也笑了」
        { l: 4, at: 1.7, fx: 'hearts', id: 'ccMin' },
        { l: 4, at: 1.9, fx: 'hearts', id: 'ccCao' }
      ]
    }
  ]
});
