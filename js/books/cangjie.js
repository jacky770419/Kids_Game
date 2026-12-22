/* 倉頡造字：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 cangjie-script.js。
   角色全是新的，id 一律 cj 開頭：倉頡 cjCang、女兒 cjGirl、黃帝 cjHuang、蹲著學畫的三個村民 cjFolk（群像，不說話）。
   衣服：第 1、2、8 頁平常的麻布衣（rope／tangle／show／laugh、giggle／tug），第 3～7 頁雪地穿毛皮外衣（w 開頭的圖）。
   方向：倉頡 rope／tangle／point／wlaugh／stick 朝右（stick 蹲著、樹枝尖在右下），show 朝左（樹枝往左下指）、laugh 朝左仰頭笑，
     bend 朝左彎腰看左下，idea 正面；女兒 giggle／tug 朝右，squat／curious／cheer／guess 朝左（squat、guess 往左下指），
     jump 往左上指、clap 正面；黃帝 sit 朝左（自帶椅子），beard 朝右彎腰看右下。
   背景：bg-village 茅草屋 x 33–92、y 0–70，屋簷下掛著打結的繩子，前面黃土地 y 70 以下全空；
     bg-hall 牆邊兩堆繩子 x 5–25／x 78–95（y 45–65），木地板 y 62 以下全空；
     bg-snow 左邊大樹 x 0–15，腳印在左下（鳥 x 2–18、鹿 x 13–24，y 66–97），雪地 y 62 以下；
     雪上刻的圖（第 5～7 頁）：圓圈中間一點 x 32–50、月牙 x 53–67、三個尖角 x 68–81、樹 x 83–92，都在 y 72–92；
     bg-sand 沙上四個圖：圓圈 x 20–30、月牙 x 33–43、尖角 x 45–59、樹 x 61–68，女兒畫的小人像 x 72–80（y 70–92）。
   第 7 頁雪上的圖排到 x 92，右邊站不下人：倉頡蹲到圖的後面（y 74）一個一個畫，女兒換到左邊前面（guess 翻面往右下指；
     jump 不翻，往左上指著那棵真的大樹）。
   第 8 頁倉頡先站在小人像前面（剛好擋住），女兒說話時他往右讓開、女兒在小人像旁邊出現拉他的袖子。
   頁點蓋住畫面最上面約 7%。 */
StoryData.addBook('cangjie', {
  color: '#E9C27E',
  cover: { bg: 'bg-snow-mt.jpg', actor: 'cjGirl', pose: 'jump' },
  voices: {
    '倉頡': { actor: 'cjCang', color: '#8EC2F5' },
    '小女孩': { actor: 'cjGirl', color: '#FF9E9E' },
    '黃帝': { actor: 'cjHuang', color: '#FFD27A' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    cjCang: {
      laugh: { src: 'cj-laugh.png' },                // 平常衣服：扶肚子仰頭大笑，3/4 朝左（圖窄、臉大，當字幕臉）
      show: { src: 'cj-show.png' },                  // 平常衣服：拿樹枝往左下指給人看、一手攤開，3/4 朝左
      rope: { src: 'cj-rope.png', k: 0.84 },         // 坐小木凳拉著打滿結的繩子，3/4 朝右
      tangle: { src: 'cj-tangle.png' },              // 抱一大團亂繩、抓頭，3/4 朝右
      bend: { src: 'cj-w-bend.png', k: 0.88 },       // 冬裝：彎腰扶膝看左下
      idea: { src: 'cj-w-idea.png' },                // 冬裝：拍額頭、想到好點子（正面）
      point: { src: 'cj-w-point.png' },              // 冬裝：拿樹枝往右下指、笑著看右邊
      wlaugh: { src: 'cj-w-laugh.png', k: 0.95 },    // 冬裝：笑彎腰、手指往右上指天空
      stick: { src: 'cj-w-stick.png', k: 0.72 }      // 冬裝：蹲著、樹枝尖點在右下
    },
    cjGirl: {
      clap: { src: 'girl-w-clap.png' },              // 冬裝：胸前拍手、恍然大悟（正面）
      giggle: { src: 'girl-giggle.png' },            // 遮嘴咯咯笑、往右指
      tug: { src: 'girl-tug.png' },                  // 拿小樹枝、往右上伸手拉袖子
      squat: { src: 'girl-w-squat.png', k: 0.8 },    // 冬裝：蹲著往左下指
      curious: { src: 'girl-w-curious.png' },        // 冬裝：往左湊過去、好奇地看
      cheer: { src: 'girl-w-cheer.png' },            // 冬裝：一手高舉大叫
      guess: { src: 'girl-w-guess.png' },            // 冬裝：往左下指、一手扠腰
      jump: { src: 'girl-w-jump.png' }               // 冬裝：跳起來往左上指
    },
    cjHuang: {
      sit: { src: 'hd-sit.png', k: 0.86 },           // 坐木椅（椅子在右後），3/4 朝左
      beard: { src: 'hd-beard.png', k: 0.95 }        // 彎腰往右下看、摸鬍子
    },
    cjFolk: { still: { src: 'villagers.png' } }      // 三個村民蹲著拿樹枝畫（很寬，直接給 h）
  },
  taps: {
    cjCang: ['hop', 'sparkle'],
    cjGirl: ['hop', 'hearts'],
    cjHuang: ['nod', 'sparkle'],
    cjFolk: ['wiggle', 'notes']
  },
  pages: [
    { // 1 古代村子：屋簷下掛著打滿結的繩子；倉頡坐在屋前小凳子上，一個結一個結認真看
      bg: 'bg-village.jpg',
      actors: [
        { id: 'cjCang', pose: 'rope', x: 23, y: 97, h: 54 }
      ],
      cues: [
        { l: 0, at: 1.7, fx: 'sparkle', x: 52, y: 52 },                 // 「還沒有字」
        { l: 1, at: 1.5, fx: 'sparkle', x: 39, y: 44 },                 // 「繩子上」
        { l: 1, at: 2.0, fx: 'sparkle', x: 64, y: 40 },
        { l: 1, at: 2.3, fx: 'sparkle', x: 77, y: 46 },                 // 「打結」
        { l: 2, at: 0.1, id: 'cjCang', anim: 'hop' },                    // 「倉頡」
        { l: 2, at: 1.4, fx: 'sparkle', x: 88, y: 50 },                 // 「黃帝」（往屋子那邊）
        { l: 2, at: 2.9, id: 'cjCang', anim: 'nod' },                    // 「繩子上」
        { l: 2, at: 3.5, fx: 'sparkle', x: 14, y: 72 },                 // 「全是結」
        { l: 2, at: 3.8, fx: 'sparkle', x: 31, y: 76 },
        { l: 2, at: 4.0, id: 'cjCang', anim: 'wiggle' }
      ]
    },
    { // 2 黃帝的大屋子：黃帝坐在右邊笑著問；倉頡抱著一團亂繩抓頭；女兒在左邊遮嘴笑
      bg: 'bg-hall.jpg',
      actors: [
        { id: 'cjGirl', pose: 'giggle', x: 19, y: 98, h: 34 },
        { id: 'cjCang', pose: 'tangle', x: 50, y: 97, h: 46 },
        { id: 'cjHuang', pose: 'sit', x: 81, y: 96, h: 47 }
      ],
      cues: [
        { l: 0, id: 'cjHuang', anim: 'nod' },                            // 「倉頡」
        { l: 0, at: 0.2, id: 'cjCang', anim: 'hop' },
        { l: 0, at: 1.7, id: 'cjHuang', anim: 'nod' },                   // 「什麼事呀？」
        { l: 1, at: 0.5, id: 'cjCang', anim: 'wiggle' },                 // 「大結」
        { l: 1, at: 1.0, fx: 'sparkle', x: 55, y: 72 },                  // 「三頭牛？」
        { l: 1, at: 2.2, id: 'cjCang', anim: 'wiggle' },                 // 「不對」
        { l: 1, at: 3.2, fx: 'sparkle', x: 55, y: 80 },                  // 「三條魚？」
        { l: 2, at: 0.4, id: 'cjCang', anim: 'wiggle' },                 // 「抓著頭」
        { l: 2, at: 1.7, id: 'cjHuang', anim: 'nod' },                   // 「自己也忘了！」
        { l: 3, at: 0.3, id: 'cjGirl', anim: 'hop' },                    // 「笑出聲來」
        { l: 3, at: 0.4, fx: 'notes', id: 'cjGirl' },
        { l: 4, id: 'cjGirl', anim: 'hop' },                             // 「爸爸」
        { l: 4, at: 1.1, fx: 'sparkle', x: 57, y: 70 },                  // 「你的繩子」
        { l: 4, at: 2.2, id: 'cjCang', anim: 'wiggle' },                 // 「一團麵條！」
        { l: 4, at: 2.4, fx: 'hearts', id: 'cjHuang' }
      ]
    },
    { // 3 冬天的山腳下：女兒走過來蹲下，指著像小樹枝的鳥腳印；倉頡彎腰看像兩片葉子的鹿腳印
      bg: 'bg-snow.jpg',
      actors: [
        { id: 'cjCang', pose: 'bend', x: 49, y: 94, h: 48 },
        { id: 'cjGirl', pose: 'curious', x: 66, y: 98, h: 34 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'cjGirl', x: 31, dur: 2.0 },                // 「帶女兒去雪地散步」
        { l: 0, at: 1.5, fx: 'sparkle', x: 60, y: 80 },                  // 「雪地」
        { l: 1, id: 'cjGirl', pose: 'squat', anim: 'hop' },              // 「爸爸，小鳥的腳印！」
        { l: 1, at: 0.8, fx: 'sparkle', x: 9, y: 86 },                   // 「小鳥」
        { l: 1, at: 1.2, fx: 'sparkle', x: 3, y: 95 },
        { l: 2, id: 'cjCang', anim: 'nod' },                             // 「這個」
        { l: 2, at: 1.0, fx: 'sparkle', x: 19, y: 82 },                  // 「兩片葉子」
        { l: 2, at: 2.3, fx: 'sparkle', x: 15, y: 94 },                  // 「小鹿」
        { l: 2, at: 2.4, id: 'cjGirl', anim: 'hop' }
      ]
    },
    { // 4 同一片雪地：倉頡想到好點子拍額頭，撿起樹枝蹲下來準備畫；女兒好奇地湊過來
      bg: 'bg-snow.jpg',
      actors: [
        { id: 'cjCang', pose: 'idea', x: 26, y: 97, h: 46 },
        { id: 'cjGirl', pose: 'curious', x: 85, y: 98, h: 34 }
      ],
      cues: [
        { l: 0, id: 'cjCang', anim: 'hop' },                             // 「咦？」
        { l: 0, at: 0.1, fx: 'sparkle', x: 26, y: 50 },
        { l: 0, at: 1.0, fx: 'sparkle', x: 12, y: 84 },                  // 「看到腳印」
        { l: 0, at: 2.2, id: 'cjCang', anim: 'nod' },                    // 「是誰走過」
        { l: 1, at: 0.8, id: 'cjCang', anim: 'hop' },                    // 「畫出來」
        { l: 1, at: 0.9, fx: 'sparkle', x: 55, y: 82 },
        { l: 1, at: 1.6, id: 'cjGirl', anim: 'nod' },                    // 「大家也會知道！」
        { l: 2, at: 0.3, id: 'cjCang', pose: 'stick', x: 29 },           // 「撿起樹枝」
        { l: 2, at: 0.4, fx: 'puff', x: 34, y: 90 },
        { l: 2, at: 1.0, id: 'cjGirl', x: 70, dur: 1.0 },                // 女兒湊過來
        { l: 2, at: 2.0, fx: 'sparkle', x: 36, y: 94 }                   // 「畫」
      ]
    },
    { // 5 雪地上畫了圓圈中間一點，太陽從雲後面露出來；倉頡指著圓圈問，女兒舉手大叫
      bg: 'bg-snow-sun.jpg',
      actors: [
        { id: 'cjCang', pose: 'point', x: 20, y: 97, h: 46 },
        { id: 'cjGirl', pose: 'curious', x: 84, y: 98, h: 34 }
      ],
      cues: [
        { l: 0, at: 0.4, fx: 'sparkle', x: 41, y: 74 },                  // 「圓圈」
        { l: 0, at: 1.2, fx: 'sparkle', x: 41, y: 83 },                  // 「中間一點」
        { l: 0, at: 2.3, id: 'cjCang', anim: 'nod' },                    // 「猜猜看」
        { l: 0, at: 2.9, id: 'cjGirl', anim: 'nod' },                    // 「這是什麼？」
        { l: 1, id: 'cjGirl', pose: 'cheer', anim: 'hop' },              // 「是太陽！」
        { l: 1, at: 0.4, fx: 'sparkle', x: 78, y: 12 },
        { l: 2, id: 'cjCang', anim: 'hop' },                             // 「對了！」
        { l: 2, at: 0.9, fx: 'sparkle', x: 41, y: 82 },                  // 「日」
        { l: 2, at: 1.7, fx: 'sparkle', x: 78, y: 12 },                  // 「太陽！」
        { l: 2, at: 1.8, fx: 'hearts', id: 'cjGirl' }
      ]
    },
    { // 6 圓圈旁邊多了月牙：女兒猜香蕉，倉頡笑彎腰指天空；女兒拍手：是月亮！
      bg: 'bg-snow-moon.jpg',
      actors: [
        { id: 'cjCang', pose: 'point', x: 20, y: 97, h: 46 },
        { id: 'cjGirl', pose: 'guess', x: 85, y: 98, h: 34 }
      ],
      cues: [
        { l: 0, at: 0.2, fx: 'sparkle', x: 55, y: 79 },                  // 「兩頭往上彎」
        { l: 0, at: 0.9, fx: 'sparkle', x: 65, y: 79 },
        { l: 0, at: 1.9, fx: 'sparkle', x: 60, y: 89 },                  // 「小船」
        { l: 0, at: 2.8, id: 'cjCang', anim: 'nod' },                    // 「猜猜看」
        { l: 1, id: 'cjGirl', anim: 'hop' },                             // 「是香蕉！」
        { l: 2, id: 'cjCang', pose: 'wlaugh', anim: 'wiggle' },          // 「不是啦」
        { l: 2, at: 1.4, fx: 'sparkle', x: 38, y: 16 },                  // 「晚上它掛在天上」
        { l: 2, at: 2.4, fx: 'sparkle', x: 52, y: 12 },
        { l: 3, id: 'cjGirl', pose: 'clap', anim: 'hop' },               // 「是月亮！」
        { l: 3, at: 0.3, fx: 'sparkle', x: 60, y: 84 },
        { l: 3, at: 1.8, fx: 'hearts', id: 'cjGirl' },                   // 「月」
        { l: 3, at: 1.9, id: 'cjCang', anim: 'hop' }
      ]
    },
    { // 7 倉頡蹲在圖後面又畫了三個尖角和一棵樹；女兒在左邊猜：山！樹！跳起來指著真的大樹
      bg: 'bg-snow-mt.jpg',
      actors: [
        { id: 'cjCang', pose: 'stick', x: 65, y: 75, h: 38 },
        { id: 'cjGirl', pose: 'guess', x: 20, y: 98, h: 34, flip: true }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'cjCang', anim: 'nod' },                    // 「畫了」
        { l: 0, at: 1.2, fx: 'sparkle', x: 74, y: 80 },                  // 「三個尖角」
        { l: 1, id: 'cjGirl', anim: 'hop' },                             // 「我知道」
        { l: 1, at: 1.0, fx: 'sparkle', x: 74, y: 82 },                  // 「是山！」
        { l: 1, at: 1.3, fx: 'sparkle', x: 54, y: 20 },                  // 遠處真的山
        { l: 2, at: 0.1, id: 'cjCang', x: 79, dur: 0.8 },                // 「再畫一條線」
        { l: 2, at: 1.0, id: 'cjCang', anim: 'nod' },
        { l: 2, at: 1.8, fx: 'sparkle', x: 87, y: 78 },                  // 「上面樹枝」
        { l: 2, at: 3.1, fx: 'sparkle', x: 87, y: 90 },                  // 「下面樹根」
        { l: 3, id: 'cjGirl', pose: 'jump', flip: false, y: 95, dur: 0.2, anim: 'hop' },  // 「是一棵樹！」
        { l: 3, at: 0.6, fx: 'sparkle', x: 8, y: 20 },                   // 真的大樹
        { l: 4, id: 'cjGirl', pose: 'guess', flip: true, y: 98, dur: 0.2 },
        { l: 4, at: 0.8, fx: 'sparkle', x: 74, y: 82 },                  // 「山」
        { l: 4, at: 1.6, fx: 'sparkle', x: 87, y: 84 },                  // 「木」
        { l: 4, at: 3.2, fx: 'sparkle', x: 8, y: 30 },                   // 「就是樹」
        { l: 4, at: 3.3, id: 'cjCang', anim: 'hop' }
      ]
    },
    { // 8 大屋子前的沙地畫滿了圖：黃帝彎腰看、摸鬍子；村民跟著學畫；女兒畫了一個倉頡，拉著爸爸的袖子
      bg: 'bg-sand.jpg',
      actors: [
        { id: 'cjHuang', pose: 'beard', x: 10, y: 97, h: 48 },
        { id: 'cjFolk', pose: 'still', x: 47, y: 71, h: 19, hidden: true },
        { id: 'cjCang', pose: 'show', x: 76, y: 97, h: 46 },
        { id: 'cjGirl', pose: 'tug', x: 85, y: 99, h: 34, hidden: true }
      ],
      cues: [
        { l: 0, id: 'cjCang', anim: 'nod' },                             // 「倉頡把這些圖」
        { l: 0, at: 1.0, fx: 'sparkle', x: 25, y: 82 },
        { l: 0, at: 1.3, fx: 'sparkle', x: 38, y: 82 },
        { l: 0, at: 1.6, fx: 'sparkle', x: 52, y: 80 },
        { l: 0, at: 1.9, fx: 'sparkle', x: 64, y: 82 },
        { l: 0, at: 2.1, id: 'cjHuang', anim: 'nod' },                   // 「黃帝看」
        { l: 1, id: 'cjHuang', anim: 'hop' },                            // 「我一看就懂！」
        { l: 1, at: 1.6, id: 'cjHuang', anim: 'nod' },                   // 「比打結清楚多了！」
        { l: 1, at: 1.8, fx: 'sparkle', id: 'cjHuang' },
        { l: 2, at: 0.1, id: 'cjFolk', show: true },                     // 「大家都來學」
        { l: 2, at: 0.2, fx: 'puff', x: 40, y: 64 },
        { l: 2, at: 0.9, id: 'cjFolk', anim: 'wiggle' },
        { l: 2, at: 2.6, fx: 'sparkle', x: 30, y: 84 },                  // 「最早的字」
        { l: 2, at: 3.0, fx: 'sparkle', x: 46, y: 84 },
        { l: 2, at: 3.4, fx: 'sparkle', x: 62, y: 84 },
        { l: 3, id: 'cjCang', x: 94, dur: 0.8 },                         // 倉頡讓開、女兒出現
        { l: 3, at: 0.4, id: 'cjGirl', show: true, anim: 'hop' },        // 「爸爸，猜猜看」
        { l: 3, at: 1.3, fx: 'sparkle', x: 76, y: 76 },                  // 「我畫的」
        { l: 3, at: 1.8, id: 'cjGirl', anim: 'nod' },                    // 「是誰？」
        { l: 4, id: 'cjCang', pose: 'laugh', anim: 'hop' },              // 「哈」
        { l: 4, at: 0.9, fx: 'sparkle', x: 76, y: 78 },                  // 「是我嘛！」
        { l: 4, at: 1.0, fx: 'hearts', id: 'cjCang' },
        { l: 4, at: 1.2, fx: 'hearts', id: 'cjGirl' }
      ]
    }
  ]
});
