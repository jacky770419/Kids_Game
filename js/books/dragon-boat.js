/* 阿福小美過端午：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 dragon-boat-script.js。
   阿福、小美、奶奶、村民叔叔是《年獸來了》的同一組人，這本重畫成夏天的短袖盤扣衫；角色 id 一律 dg 開頭。
   阿福 dgAfu、小美 dgMei、奶奶 dgNainai。兩個小孩一起的圖（kids-*）算小美的姿勢（小美說話比較多）。
   村民叔叔只在紅色龍舟上出現，所以紅色龍舟就是 dgUncle（叔叔說話時整艘船會動）；第一個姿勢 face 是叔叔的設定圖
   （chars/villager.png 複製到書根目錄轉出來的 villager.png），只給字幕圓框當臉，舞台上不用。
   藍色龍舟 dgBlue、終點旗 dgFlag、立好的兩顆蛋 dgEggs、想像泡泡 dgDream 是道具（不說話）。
   方向：阿福 raise／pillow 朝左、chase 往右撲（滾走的蛋畫在同一張）、lean 往左趴、shout 朝右、eat 正面；
     小美 leaves（坐板凳）／laugh 朝左，egg／clap／shout 朝右，wave 正面；奶奶 wrap／giggle／point／sachet／fan／cheer 都朝右；
     kids-listen／kids-eggs 朝左，kids-sachet 正面，kids-wave 朝右；龍舟船頭一律朝右（往右划）。
   背景：bg-yard／bg-yard-zongzi 房子 x 0–32、木桌 x 39–83（桌面 y 56、桌腳到 y 69）、大樹幹 x 84–97，地面 y 62 以下全空；
     bg-yard-noon 同構圖、桌面空著（立好的蛋放在桌面 x 58、y 58.5）、太陽在正上方 x 50、y 5–22；
     bg-door 門 x 17–33、台階 x 12–41、y 61–74，右半 y 62 以下空；
     bg-river 對岸看熱鬧的人 y 22–38、河面 y 42–66、這一邊的石頭 y 66–72、草地 y 72 以下；
     bg-home-night 木桌 x 26–77（盤子 y 42–60、桌腳到 y 77），兩邊 y 63 以下木地板空著。
   龍舟（第 8～11 頁）：藍船走後面那條水道（腳 y 53、h 19），紅船走前面那條（腳 y 67、h 25，win 那張比較高 h 32），都用 loop float 浮著；
     第 9 頁兩艘一起往右划、藍船在前；第 10 頁紅船追上、兩個龍頭並排、終點旗在右邊 x 88；第 11 頁紅船拔到旗子（win 那張）。
   頁點蓋住畫面最上面約 7%。 */
StoryData.addBook('dragon-boat', {
  color: '#6CC3A0',
  cover: { bg: 'bg-river.jpg', actor: 'dgMei', pose: 'cheer' },
  voices: {
    '阿福': { actor: 'dgAfu', color: '#6FA8E8' },
    '小美': { actor: 'dgMei', color: '#F7A1C4' },
    '奶奶': { actor: 'dgNainai', color: '#93C98F' },
    '村民叔叔': { actor: 'dgUncle', color: '#D2A06E' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    dgAfu: {
      raise: { src: 'afu-raise.png' },          // 踮腳舉手搶著要包、冒汗（朝左）
      pillow: { src: 'afu-pillow.png' },        // 舉著扁扁的枕頭粽子、一臉疑惑（朝左）
      chase: { src: 'afu-chase.png' },          // 往右撲、追滾走的蛋（蛋在圖裡）
      lean: { src: 'afu-lean.png' },            // 往左趴、雙手合十笑
      shout: { src: 'afu-shout.png' },          // 握拳喊加油（朝右）
      eat: { src: 'afu-eat.png' }               // 大口咬枕頭粽子
    },
    dgMei: {
      wave: { src: 'mei-wave.png' },            // 正面舉手揮（第 12 頁）
      leaves: { src: 'mei-leaves.png' },        // 坐小板凳捧竹葉（朝左）
      laugh: { src: 'mei-laugh.png' },          // 笑彎腰、往左指
      egg: { src: 'mei-egg.png' },              // 屏住呼吸扶著立起來的蛋（朝右）
      clap: { src: 'mei-clap.png' },            // 拍手大叫（朝右）
      shout: { src: 'mei-shout.png' },          // 雙手圍嘴巴喊（朝右）
      // 兩個小孩一起
      listen: { src: 'kids-listen.png' },       // 坐板凳聽故事（朝左）
      eggs: { src: 'kids-eggs.png' },           // 蹲著捧蛋
      sachet: { src: 'kids-sachet.png' },       // 戴香包，小美聞、阿福摸
      cheer: { src: 'kids-wave.png' },          // 跳起來揮手（朝右）
      hug: { src: 'kids-hug.png' }              // 抱在一起跳
    },
    dgNainai: {
      wrap: { src: 'nainai-wrap.png' },         // 竹葉漏斗裝米
      giggle: { src: 'nainai-giggle.png' },     // 摀嘴笑
      point: { src: 'nainai-point.png' },       // 指著天上的太陽
      sachet: { src: 'nainai-sachet.png' },     // 撐開香包的繩子
      fan: { src: 'nainai-fan.png' },           // 搧圓扇子
      cheer: { src: 'nainai-cheer.png' }        // 扇子舉高喊加油
    },
    dgUncle: {
      face: { src: 'villager.png' },            // 只給字幕圓框
      wait: { src: 'boat-red-wait.png' },       // 紅船停著，叔叔在龍頭旁揮槳
      row: { src: 'boat-red-row.png' },         // 紅船用力划、打鼓
      win: { src: 'boat-red-win.png' }          // 拔到旗子、大家歡呼，叔叔豎大拇指
    },
    dgBlue: {
      wait: { src: 'boat-blue-wait.png' },
      row: { src: 'boat-blue-row.png' },
      clap: { src: 'boat-blue-clap.png' }
    },
    dgFlag: { still: { src: 'flag-finish.png' } },
    dgEggs: { still: { src: 'eggs-stand.png' } },
    dgDream: { still: { src: 'dream-quyuan.png' } }
  },
  taps: {
    dgAfu: ['hop', 'hearts'],
    dgMei: ['hop', 'hearts'],
    dgNainai: ['nod', 'hearts'],
    dgUncle: ['wiggle', 'sparkle'],
    dgBlue: ['wiggle', 'sparkle'],
    dgFlag: ['wiggle', 'sparkle'],
    dgEggs: ['wiggle', 'sparkle'],
    dgDream: ['nod', 'hearts']
  },
  pages: [
    { // 1 夏天早上的院子：奶奶包粽子；小美坐板凳捧竹葉看奶奶的手；阿福舉手搶著要包
      bg: 'bg-yard.jpg',
      actors: [
        { id: 'dgNainai', pose: 'wrap', x: 22, y: 96, h: 50 },
        { id: 'dgMei', pose: 'leaves', x: 48, y: 96, h: 33 },
        { id: 'dgAfu', pose: 'raise', x: 74, y: 96, h: 44 }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'sparkle', x: 16, y: 12 },
        { l: 1, at: 1.2, id: 'dgNainai', anim: 'nod' },
        { l: 2, id: 'dgAfu', anim: 'hop' },
        { l: 3, id: 'dgMei', anim: 'nod' },
        { l: 4, id: 'dgNainai', anim: 'nod' },
        { l: 4, at: 2.2, fx: 'sparkle', x: 29, y: 62 }
      ]
    },
    { // 2 桌上排滿粽子：阿福舉著扁扁的枕頭粽子一臉疑惑；小美笑彎腰指著他；奶奶摀嘴笑
      bg: 'bg-yard-zongzi.jpg',
      actors: [
        { id: 'dgNainai', pose: 'giggle', x: 18, y: 96, h: 50 },
        { id: 'dgAfu', pose: 'pillow', x: 50, y: 96, h: 42 },
        { id: 'dgMei', pose: 'laugh', x: 79, y: 96, h: 37 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'dgAfu', anim: 'wiggle' },
        { l: 1, id: 'dgMei', anim: 'hop' },
        { l: 1, at: 1.2, id: 'dgMei', anim: 'wiggle' },
        { l: 2, id: 'dgNainai', anim: 'nod' },
        { l: 2, at: 1.6, fx: 'hearts', id: 'dgAfu' },
        { l: 3, id: 'dgAfu', anim: 'hop' }
      ]
    },
    { // 3 樹蔭下說故事：奶奶一邊包一邊說；想像泡泡裡古代詩人幫老婆婆提菜籃、村民圍著聽；兩個小孩坐板凳聽
      bg: 'bg-yard-zongzi.jpg',
      actors: [
        { id: 'dgNainai', pose: 'wrap', x: 15, y: 96, h: 50 },
        { id: 'dgDream', pose: 'still', x: 49, y: 62, h: 46, hidden: true, loop: 'float' },
        { id: 'dgMei', pose: 'listen', x: 79, y: 97, h: 36 }
      ],
      cues: [
        { l: 0, id: 'dgMei', anim: 'nod' },
        { l: 1, at: 0.8, id: 'dgDream', show: true, anim: 'nod' },
        { l: 2, at: 1.0, fx: 'sparkle', x: 51, y: 30 },
        { l: 3, at: 0.6, fx: 'hearts', x: 50, y: 34 },
        { l: 4, id: 'dgNainai', anim: 'nod' },
        { l: 4, at: 2.4, id: 'dgMei', anim: 'nod' }
      ]
    },
    { // 4 正中午：奶奶指著頭頂的太陽；兩個小孩蹲著捧蛋
      bg: 'bg-yard-noon.jpg',
      actors: [
        { id: 'dgNainai', pose: 'point', x: 24, y: 96, h: 50 },
        { id: 'dgMei', pose: 'eggs', x: 67, y: 96, h: 33 }
      ],
      cues: [
        { l: 0, id: 'dgNainai', anim: 'hop' },
        { l: 0, at: 0.8, fx: 'sparkle', x: 49, y: 14 },
        { l: 1, at: 1.6, id: 'dgMei', anim: 'nod' },
        { l: 2, id: 'dgMei', anim: 'wiggle' },
        { l: 3, id: 'dgNainai', anim: 'nod' }
      ]
    },
    { // 5 阿福一放手蛋就滾走，他往右撲過去追；小美屏住呼吸扶著自己的蛋
      bg: 'bg-yard-noon.jpg',
      actors: [
        { id: 'dgMei', pose: 'egg', x: 24, y: 96, h: 38 },
        { id: 'dgAfu', pose: 'chase', x: 52, y: 96, h: 34 }
      ],
      cues: [
        { l: 0, at: 1.0, id: 'dgAfu', x: 66, dur: 1.6 },
        { l: 1, id: 'dgAfu', anim: 'wiggle' },
        { l: 1, at: 0.4, id: 'dgAfu', x: 72, dur: 0.9 },
        { l: 2, id: 'dgMei', anim: 'nod' },
        { l: 3, at: 0.8, fx: 'sparkle', x: 30, y: 70 }
      ]
    },
    { // 6 兩顆蛋都在桌上站好了：小美拍手；阿福趴在桌邊雙手合十笑
      bg: 'bg-yard-noon.jpg',
      actors: [
        { id: 'dgMei', pose: 'clap', x: 22, y: 96, h: 38 },
        { id: 'dgEggs', pose: 'still', x: 58, y: 58.5, h: 13, loop: 'still' },
        { id: 'dgAfu', pose: 'lean', x: 77, y: 96, h: 40 }
      ],
      cues: [
        { l: 0, id: 'dgMei', anim: 'hop' },
        { l: 0, at: 0.4, fx: 'sparkle', x: 56, y: 52 },
        { l: 1, at: 1.0, id: 'dgAfu', anim: 'nod' },
        { l: 2, id: 'dgEggs', anim: 'wiggle' },
        { l: 2, at: 0.3, fx: 'sparkle', x: 60, y: 52 },
        { l: 3, id: 'dgAfu', anim: 'hop' },
        { l: 3, at: 0.3, id: 'dgMei', anim: 'hop' },
        { l: 3, at: 0.6, fx: 'hearts', x: 58, y: 46 }
      ]
    },
    { // 7 奶奶家門口掛著艾草：奶奶撐開香包的繩子；兩個小孩戴上香包，小美聞、阿福摸小老虎
      bg: 'bg-door.jpg',
      actors: [
        { id: 'dgNainai', pose: 'sachet', x: 42, y: 97, h: 50 },
        { id: 'dgMei', pose: 'sachet', x: 75, y: 97, h: 40 }
      ],
      cues: [
        { l: 0, id: 'dgNainai', anim: 'nod' },
        { l: 1, at: 0.6, fx: 'sparkle', x: 75, y: 76 },
        { l: 2, id: 'dgMei', anim: 'nod' },
        { l: 2, at: 0.2, fx: 'hearts', id: 'dgMei' },
        { l: 3, id: 'dgMei', anim: 'hop' },
        { l: 4, id: 'dgNainai', anim: 'nod' }
      ]
    },
    { // 8 河邊：兩艘龍舟停在河上，叔叔在紅船大龍頭旁邊揮槳；兩個小孩跳起來揮手，奶奶搧扇子
      bg: 'bg-river.jpg',
      actors: [
        { id: 'dgBlue', pose: 'wait', x: 42, y: 53, h: 19, loop: 'float' },
        { id: 'dgUncle', pose: 'wait', x: 62, y: 67, h: 25, loop: 'float' },
        { id: 'dgNainai', pose: 'fan', x: 10, y: 98, h: 42 },
        { id: 'dgMei', pose: 'cheer', x: 31, y: 98, h: 30 }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'sparkle', x: 28, y: 26 },
        { l: 0, at: 1.6, fx: 'sparkle', x: 72, y: 26 },
        { l: 1, at: 2.2, id: 'dgUncle', anim: 'wiggle' },
        { l: 3, id: 'dgMei', anim: 'hop' },
        { l: 4, id: 'dgMei', anim: 'hop' },
        { l: 4, at: 0.6, fx: 'hearts', id: 'dgMei' }
      ]
    },
    { // 9 咚咚咚：兩艘龍舟一起往右划，藍船在前一點；阿福在右邊岸上握拳大喊
      bg: 'bg-river.jpg',
      actors: [
        { id: 'dgBlue', pose: 'row', x: 36, y: 53, h: 19, loop: 'float' },
        { id: 'dgUncle', pose: 'row', x: 17, y: 67, h: 25, loop: 'float' },
        { id: 'dgAfu', pose: 'shout', x: 88, y: 98, h: 36, flip: true }
      ],
      cues: [
        { l: 0, id: 'dgUncle', anim: 'nod' },
        { l: 0, at: 0.7, id: 'dgBlue', anim: 'nod' },
        { l: 0, at: 1.4, id: 'dgUncle', anim: 'nod' },
        { l: 2, id: 'dgBlue', x: 63, dur: 3.0 },
        { l: 2, id: 'dgUncle', x: 42, dur: 3.0 },
        { l: 3, id: 'dgBlue', x: 70, dur: 1.4 },
        { l: 3, at: 1.2, fx: 'sparkle', x: 80, y: 40 },
        { l: 4, id: 'dgAfu', anim: 'hop' },
        { l: 4, at: 0.8, id: 'dgAfu', anim: 'hop' }
      ]
    },
    { // 10 終點旗在右邊：小美圍著嘴巴喊、奶奶舉扇子；岸上的人一起喊；紅船追上，兩個龍頭並排
      bg: 'bg-river.jpg',
      actors: [
        { id: 'dgBlue', pose: 'row', x: 58, y: 53, h: 19, loop: 'float' },
        { id: 'dgFlag', pose: 'still', x: 88, y: 61, h: 30, loop: 'still' },
        { id: 'dgUncle', pose: 'row', x: 40, y: 67, h: 25, loop: 'float' },
        { id: 'dgNainai', pose: 'cheer', x: 12, y: 98, h: 42 },
        { id: 'dgMei', pose: 'shout', x: 29, y: 98, h: 34 }
      ],
      cues: [
        { l: 0, id: 'dgMei', anim: 'hop' },
        { l: 1, id: 'dgNainai', anim: 'hop' },
        { l: 2, fx: 'sparkle', x: 24, y: 26 },
        { l: 2, at: 0.6, fx: 'sparkle', x: 52, y: 26 },
        { l: 2, at: 1.2, fx: 'sparkle', x: 78, y: 26 },
        { l: 3, id: 'dgUncle', x: 61, dur: 2.6 },
        { l: 3, id: 'dgBlue', x: 65, dur: 2.6 },
        { l: 3, at: 2.6, id: 'dgUncle', anim: 'hop' }
      ]
    },
    { // 11 紅船第一個到：拔下大旗子歡呼，叔叔豎大拇指；藍船的人笑著拍手；阿福小美抱在一起跳
      bg: 'bg-river.jpg',
      actors: [
        { id: 'dgBlue', pose: 'clap', x: 40, y: 53, h: 19, loop: 'float' },
        { id: 'dgUncle', pose: 'win', x: 70, y: 67, h: 32, loop: 'float' },
        { id: 'dgMei', pose: 'hug', x: 16, y: 98, h: 36 }
      ],
      cues: [
        { l: 0, id: 'dgUncle', anim: 'hop' },
        { l: 0, at: 0.4, fx: 'sparkle', x: 79, y: 40 },
        { l: 1, id: 'dgBlue', anim: 'nod' },
        { l: 1, at: 1.0, id: 'dgBlue', anim: 'nod' },
        { l: 2, at: 1.6, fx: 'hearts', x: 16, y: 66 },
        { l: 3, id: 'dgMei', anim: 'hop' },
        { l: 3, at: 0.8, id: 'dgMei', anim: 'hop' }
      ]
    },
    { // 12 晚上屋裡，粽子煮好了：阿福大口咬枕頭粽子；小美在前面對著看的人揮手；奶奶搧扇子笑
      bg: 'bg-home-night.jpg',
      actors: [
        { id: 'dgAfu', pose: 'eat', x: 14, y: 97, h: 42 },
        { id: 'dgNainai', pose: 'fan', x: 87, y: 97, h: 48 },
        { id: 'dgMei', pose: 'wave', x: 52, y: 99, h: 38 }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'sparkle', x: 50, y: 42 },
        { l: 1, id: 'dgAfu', anim: 'hop' },
        { l: 1, at: 1.0, fx: 'hearts', id: 'dgAfu' },
        { l: 2, id: 'dgNainai', anim: 'nod' },
        { l: 3, id: 'dgMei', anim: 'hop' },
        { l: 3, at: 2.4, fx: 'hearts', id: 'dgMei' },
        { l: 3, at: 3.0, fx: 'sparkle', x: 50, y: 42 }
      ]
    }
  ]
});
