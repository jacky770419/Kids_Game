/* 這是誰的寶寶：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 whose-baby-script.js。
   角色 id 一律 wb 開頭：小森（wbSen）、袋鼠媽媽（wbKangaroo）、天鵝寶寶（wbCygnet）、國王企鵝寶寶（wbChick）；
   媽媽不說話，只畫在跟小森合在一起的圖裡（sen-mom-point、sen-mom-v、mom-hug 都算小森的姿勢）；
   天鵝媽媽只在 swan-cygnet（算天鵝寶寶的姿勢 mom）、企鵝媽媽只在 penguins-talk（算企鵝寶寶的姿勢 talk）、
   大象一家 elephants-walk（wbElephants）不說話；道具：猜謎框 wbPouch（育兒袋）、wbTrunk（小象鼻子拉尾巴）、
   想像泡泡 wbThought（白天鵝，泡泡尾巴往右下接到說話的天鵝寶寶）、看板 wbBoard（四組動物一家）。
   大小：小森站著 h 40；圖裡小森不是撐滿整張的用 k 補（蹲 guess 0.8、往前傾 glass 0.92、趴柵欄 fence 0.95、
     跟媽媽合畫的 point／v 1.33、hug 1.12，都算小森站著的高度）。
   方向：小森 wow、glass、guess、laugh、fence 朝右；point 兩人朝右、小森往右上指；v 小森在左朝右、媽媽在右彎腰朝左；
     袋鼠 look 臉朝右（第 2 頁翻成朝左，對著小森）；天鵝寶寶 swim、laugh、mom 都朝左；企鵝寶寶 back 背對、turn 往左回頭、
     talk 兩隻朝左（寶寶在左）；大象一家往左走（媽媽在左、小象在右拉尾巴）。
   背景：gate-morning 拱門 x 2–43、柱子到 y 73，右邊柵欄 x 43–97、y 50–74，石板路 y 66 以下，右上天空 x 50–100、y 5–45 空（太陽 x 53、y 10）；
     kangaroo 最左邊一小段柵欄 x 0–10、y 37–62，右後方小池塘 x 68–95、y 38–46，草地 y 40 以下全空；
     pond 水面 x 10–100、y 38–83，左下岸邊 x 0–15 從 y 60、下面草地 y 85 以下，對岸企鵝館玻璃 x 55–88、y 22–33；
     penguin-in 冰地 y 30–85、後面小企鵝成鳥 x 22–55、y 15–28，參觀走道 y 86 以下；
     elephant-path 泥地 y 30–62、水池 x 48–100、y 38–54，乾水溝 y 62–70，步道 y 70 以下；
     gate-sunset 拱門 x 0–50、柵欄 x 50–100、y 41–67，路 y 60 以下，太陽 x 66、y 34。 */
StoryData.addBook('whose-baby', {
  color: '#8FD3C8',
  cover: { bg: 'bg-gate-morning.jpg', actor: 'wbSen', pose: 'point' },
  voices: {
    '小男孩': { actor: 'wbSen', color: '#FFB36B' },
    '袋鼠媽媽': { actor: 'wbKangaroo', color: '#E8A27A' },
    '天鵝寶寶': { actor: 'wbCygnet', color: '#B9C3D6' },
    '企鵝寶寶': { actor: 'wbChick', color: '#C79A7A' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉（圖的上緣、寬度撐滿）
    wbSen: {
      wow: { src: 'sen-wow.png' },                       // 站著拍手、驚訝，朝右
      point: { src: 'sen-mom-point.png', k: 1.33 },      // 媽媽（左）牽小森（右），小森往右上指
      fence: { src: 'sen-fence.png', k: 0.95 },          // 趴在一小段柵欄上，朝右
      guess: { src: 'sen-guess.png', k: 0.8 },           // 蹲著舉一根手指，朝右
      glass: { src: 'sen-glass.png', k: 0.92 },          // 往前傾、兩手貼玻璃，朝右
      laugh: { src: 'sen-laugh.png' },                   // 抱肚子仰頭大笑，朝右
      v: { src: 'sen-mom-v.png', k: 1.33 },              // 小森（左）比 V，媽媽（右）彎腰眨眼
      hug: { src: 'mom-hug.png', k: 1.12 }               // 媽媽蹲著抱住小森，小森指自己
    },
    wbKangaroo: {
      look: { src: 'kangaroo-look.png' }                 // 低頭看育兒袋裡的寶寶（原圖臉朝右）
    },
    wbCygnet: {
      swim: { src: 'cygnet-swim.png' },                  // 浮在水上，朝左
      laugh: { src: 'cygnet-laugh.png', k: 1.05 },       // 張翅膀搖頭咯咯笑，朝左
      mom: { src: 'swan-cygnet.png' }                    // 天鵝媽媽（右後）和寶寶（左前）往左游
    },
    wbChick: {
      turn: { src: 'pchick-turn.png', k: 1.05 },         // 背對著、往左回頭眨眼
      back: { src: 'pchick-back.png' },                  // 咖啡色大毛球背影（左右有搖晃線）
      talk: { src: 'penguins-talk.png' }                 // 企鵝寶寶（左）和媽媽（右），都朝左
    },
    wbElephants: { walk: { src: 'elephants-walk.png' } },
    wbPouch: { still: { src: 'clue-pouch.png' } },
    wbTrunk: { still: { src: 'clue-trunk.png' } },
    wbThought: { still: { src: 'thought-swan.png' } },
    wbBoard: { still: { src: 'family-board.png' } }
  },
  taps: {
    wbSen: ['hop', 'hearts'],
    wbKangaroo: ['nod', 'hearts'],
    wbCygnet: ['wiggle', 'hearts'],
    wbChick: ['wiggle', 'sparkle'],
    wbElephants: ['nod', 'hearts'],
    wbPouch: ['wiggle', 'sparkle'],
    wbTrunk: ['wiggle', 'sparkle'],
    wbThought: ['wiggle', 'sparkle'],
    wbBoard: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 早上的動物園大門口：小森牽著媽媽走進來；右上方猜謎框彈出來，育兒袋裡探出兩隻耳朵和一雙眼睛
      bg: 'bg-gate-morning.jpg',
      actors: [
        { id: 'wbSen', pose: 'point', x: -22, y: 96, h: 40 },
        { id: 'wbPouch', pose: 'still', x: 76, y: 26, h: 8, loop: 'float', hidden: true }
      ],
      cues: [
        { l: 0, at: 0.1, id: 'wbSen', x: 30, dur: 2.3 },               // 「小森和媽媽，來到動物園」
        { l: 0, at: 1.8, fx: 'sparkle', x: 22, y: 20 },                // 「動物園」拱門
        { l: 1, id: 'wbSen', anim: 'hop' },                            // 「媽媽」
        { l: 1, at: 1.6, id: 'wbSen', anim: 'hop' },                   // 「猜寶寶！」
        { l: 2, at: 0.3, id: 'wbPouch', show: true },                  // 「看，一個口袋裡」
        { l: 2, at: 0.3, id: 'wbPouch', y: 45, h: 34, dur: 0.5 },
        { l: 2, at: 1.5, id: 'wbPouch', anim: 'wiggle' },              // 「探出」
        { l: 2, at: 2.7, fx: 'sparkle', x: 76, y: 28 },                // 「好小的頭」
        { l: 3, id: 'wbPouch', anim: 'hop' },                          // 「這是誰的寶寶呢？」
        { l: 3, at: 0.6, id: 'wbSen', anim: 'nod' },
        { l: 4, at: 0.2, id: 'wbSen', anim: 'wiggle' }                 // 「你猜一猜」
      ]
    },
    { // 2 袋鼠區：袋鼠媽媽低頭看育兒袋裡的寶寶（翻成朝左對著小森）；小森趴在柵欄上笑；右後方池塘裡一隻小小的灰色小鳥
      bg: 'bg-kangaroo.jpg',
      actors: [
        { id: 'wbSen', pose: 'fence', x: 17, y: 96, h: 44 },
        { id: 'wbKangaroo', pose: 'look', flip: true, x: 53, y: 92, h: 60 },
        { id: 'wbCygnet', pose: 'swim', x: 84, y: 45, h: 7, loop: 'float' }
      ],
      cues: [
        { l: 0, id: 'wbKangaroo', anim: 'nod' },                       // 「是我的寶寶！」
        { l: 0, at: 0.6, fx: 'hearts', x: 60, y: 60 },
        { l: 0, at: 1.9, id: 'wbKangaroo', anim: 'hop' },              // 「我是袋鼠媽媽」
        { l: 0, at: 2.2, id: 'wbSen', anim: 'hop' },
        { l: 1, at: 0.6, fx: 'sparkle', x: 61, y: 68 },                // 「育兒袋裡」
        { l: 1, at: 2.0, fx: 'hearts', x: 61, y: 62 },                 // 「好溫暖」
        { l: 1, at: 2.2, id: 'wbKangaroo', anim: 'nod' },
        { l: 2, at: 0.2, fx: 'sparkle', x: 82, y: 40 },                // 「池塘裡」
        { l: 2, at: 1.5, id: 'wbCygnet', anim: 'hop' },                // 「灰色的小鳥」
        { l: 2, at: 2.8, id: 'wbCygnet', anim: 'wiggle' },             // 「毛好蓬」
        { l: 3, at: 0.3, id: 'wbCygnet', x: 80, dur: 1.2 },            // 「這是誰的寶寶呢？」
        { l: 3, at: 0.6, id: 'wbSen', anim: 'nod' }
      ]
    },
    { // 3 池塘邊：小森蹲著舉手指猜「小鴨子」；天鵝寶寶張翅膀咯咯笑、搖頭；想像泡泡裡一隻雪白的大天鵝
      bg: 'bg-pond.jpg',
      actors: [
        { id: 'wbSen', pose: 'guess', x: 17, y: 96, h: 40 },
        { id: 'wbCygnet', pose: 'swim', x: 70, y: 72, h: 27, loop: 'float' },
        { id: 'wbThought', pose: 'still', x: 47, y: 57, h: 8, loop: 'float', hidden: true }
      ],
      cues: [
        { l: 0, id: 'wbSen', anim: 'hop' },                            // 「我知道！」
        { l: 0, at: 1.3, id: 'wbSen', anim: 'nod' },                   // 「是小鴨子！」
        { l: 0, at: 1.4, fx: 'sparkle', id: 'wbSen' },
        { l: 1, id: 'wbCygnet', pose: 'laugh' },                       // 「不是喔！」
        { l: 1, at: 0.1, id: 'wbCygnet', anim: 'wiggle' },
        { l: 1, at: 0.7, id: 'wbCygnet', anim: 'wiggle' },
        { l: 1, at: 1.4, id: 'wbThought', show: true },                // 「我以後會變成」
        { l: 1, at: 1.4, id: 'wbThought', h: 40, dur: 0.6 },
        { l: 1, at: 2.6, fx: 'sparkle', x: 42, y: 28 },                // 「長脖子」
        { l: 1, at: 3.3, fx: 'sparkle', x: 49, y: 40 },                // 「的白色大鳥」
        { l: 2, id: 'wbCygnet', pose: 'swim' },                        // 「這是誰的寶寶呢？」
        { l: 2, at: 0.2, id: 'wbThought', anim: 'wiggle' },
        { l: 2, at: 0.8, id: 'wbSen', anim: 'wiggle' }
      ]
    },
    { // 4 池塘邊：天鵝媽媽帶著天鵝寶寶游過來，寶寶挺胸好驕傲；小森睜大眼睛拍手；對岸企鵝館玻璃裡一顆咖啡色大毛球搖來搖去
      bg: 'bg-pond.jpg',
      actors: [
        { id: 'wbSen', pose: 'wow', x: 13, y: 96, h: 40 },
        { id: 'wbCygnet', pose: 'mom', x: 116, y: 75, h: 40, loop: 'float' },
        { id: 'wbChick', pose: 'back', x: 76, y: 32.5, h: 6.5, loop: 'sway' }
      ],
      cues: [
        { id: 'wbCygnet', x: 63, dur: 1.6 },                           // 天鵝媽媽游過來
        { l: 0, at: 0.9, id: 'wbCygnet', anim: 'hop' },                // 「我是天鵝寶寶！」
        { l: 0, at: 1.3, fx: 'sparkle', x: 54, y: 62 },
        { l: 1, id: 'wbSen', anim: 'hop' },                            // 「原來」
        { l: 1, at: 1.0, fx: 'sparkle', x: 54, y: 62 },                // 「天鵝寶寶是灰色的！」
        { l: 1, at: 1.6, id: 'wbSen', anim: 'nod' },
        { l: 2, at: 0.1, fx: 'sparkle', x: 76, y: 27 },                // 「冰上有一顆」
        { l: 2, at: 1.4, id: 'wbChick', anim: 'hop' },                 // 「咖啡色的大毛球」
        { l: 2, at: 3.2, id: 'wbChick', anim: 'wiggle' },              // 「搖來搖去」
        { l: 3, at: 0.3, id: 'wbChick', anim: 'wiggle' },              // 「這是誰的寶寶呢？」
        { l: 3, at: 0.8, id: 'wbSen', anim: 'nod' }
      ]
    },
    { // 5 企鵝館：小森兩手貼玻璃大喊「奇異果」；大毛球回頭眨眼；小森往後一跳、拍手又驚又笑
      bg: 'bg-penguin-in.jpg',
      actors: [
        { id: 'wbSen', pose: 'glass', x: 20, y: 97, h: 40 },
        { id: 'wbChick', pose: 'back', x: 62, y: 78, h: 34, loop: 'sway' }
      ],
      cues: [
        { l: 0, at: 0.1, id: 'wbSen', anim: 'nod' },                   // 「是一顆」
        { l: 0, at: 1.3, id: 'wbSen', anim: 'hop' },                   // 「好大的奇異果！」
        { l: 0, at: 1.5, fx: 'sparkle', x: 62, y: 50 },
        { l: 1, at: 0.5, id: 'wbChick', pose: 'turn', loop: 'none' },  // 「大毛球回過頭」
        { l: 1, at: 0.6, id: 'wbChick', anim: 'wiggle' },
        { l: 1, at: 1.7, fx: 'sparkle', x: 58, y: 50 },                // 「眨了一下眼睛」
        { l: 2, id: 'wbSen', pose: 'wow', x: 14, dur: 0.3 },           // 「哇」往後一跳
        { l: 2, at: 0.05, id: 'wbSen', anim: 'hop' },
        { l: 2, at: 1.4, id: 'wbSen', anim: 'wiggle' },                // 「奇異果有眼睛！」
        { l: 3, at: 1.0, fx: 'sparkle', x: 36, y: 20 },                // 「變成黑白色」後面的大企鵝
        { l: 3, at: 2.5, id: 'wbChick', anim: 'wiggle' },              // 「一搖一擺地走」
        { l: 3, at: 2.5, id: 'wbChick', x: 66, dur: 1.0 },
        { l: 4, id: 'wbSen', anim: 'nod' },                            // 「再猜一次」
        { l: 4, at: 1.3, id: 'wbChick', anim: 'hop' }                  // 「這是誰的寶寶呢？」
      ]
    },
    { // 6 企鵝館：企鵝寶寶站在企鵝媽媽腳邊張嘴說話；小森抱肚子大笑；右上方猜謎框彈出來：小象鼻子捲住大象尾巴
      bg: 'bg-penguin-in.jpg',
      actors: [
        { id: 'wbSen', pose: 'wow', x: 16, y: 97, h: 40 },
        { id: 'wbChick', pose: 'talk', x: 55, y: 80.5, h: 52 },
        { id: 'wbTrunk', pose: 'still', x: 86, y: 30, h: 8, loop: 'float', hidden: true }
      ],
      cues: [
        { l: 0, id: 'wbChick', anim: 'hop' },                          // 「我不是奇異果」
        { l: 0, at: 1.3, id: 'wbSen', pose: 'laugh' },                 // 小森笑出來
        { l: 0, at: 1.4, id: 'wbSen', anim: 'wiggle' },
        { l: 0, at: 2.4, id: 'wbChick', anim: 'hop' },                 // 「我是企鵝寶寶！」
        { l: 0, at: 2.5, fx: 'hearts', x: 46, y: 52 },
        { l: 1, id: 'wbSen', anim: 'hop' },                            // 「原來是企鵝！」
        { l: 1, at: 0.7, id: 'wbSen', anim: 'wiggle' },
        { l: 2, at: 0.4, id: 'wbTrunk', show: true },                  // 「有一個寶寶」
        { l: 2, at: 0.4, id: 'wbTrunk', y: 45, h: 34, dur: 0.5 },
        { l: 2, at: 1.8, fx: 'sparkle', x: 88, y: 32 },                // 「用鼻子拉著」
        { l: 2, at: 2.8, id: 'wbTrunk', anim: 'wiggle' },              // 「媽媽的尾巴」
        { l: 3, id: 'wbTrunk', anim: 'hop' },                          // 「這是誰的寶寶呢？」
        { l: 3, at: 0.6, id: 'wbSen', pose: 'wow' }
      ]
    },
    { // 7 大象區旁的步道（下午）：小象用鼻子拉著象媽媽的尾巴慢慢往左走；小森比 V，媽媽彎腰眨眼
      bg: 'bg-elephant-path.jpg',
      actors: [
        { id: 'wbElephants', pose: 'walk', x: 45, y: 62, h: 30 },
        { id: 'wbSen', pose: 'v', x: 75, y: 97, h: 40 }
      ],
      cues: [
        { l: 0, id: 'wbSen', anim: 'hop' },                            // 「這個我會！」
        { l: 0, at: 1.4, id: 'wbSen', anim: 'hop' },                   // 「是大象寶寶！」
        { l: 0, at: 1.5, fx: 'sparkle', x: 55, y: 45 },
        { l: 1, id: 'wbSen', anim: 'nod' },                            // 「答對了！」
        { l: 1, at: 0.1, fx: 'sparkle', x: 67, y: 62 },
        { l: 1, at: 1.0, id: 'wbElephants', x: 28, dur: 4.5 },         // 「小象拉著媽媽」慢慢走
        { l: 1, at: 1.8, fx: 'hearts', x: 45, y: 42 },
        { l: 2, at: 0.2, id: 'wbSen', anim: 'wiggle' },                // 「最後一個寶寶」
        { l: 2, at: 1.7, fx: 'hearts', x: 76, y: 72 },                 // 「牽著媽媽的手」
        { l: 2, at: 2.6, id: 'wbSen', anim: 'hop' },                   // 「來動物園玩」
        { l: 3, at: 0.3, fx: 'sparkle', x: 70, y: 62 },                // 「這是誰的寶寶呢？」
        { l: 3, at: 0.8, id: 'wbSen', anim: 'nod' }
      ]
    },
    { // 8 傍晚的大門口：媽媽蹲下來抱住小森，小森指著自己笑；右邊看板上四組動物一家
      bg: 'bg-gate-sunset.jpg',
      actors: [
        { id: 'wbSen', pose: 'hug', x: 39, y: 97, h: 46 },
        { id: 'wbBoard', pose: 'still', x: 76, y: 76, h: 36, loop: 'still' }
      ],
      cues: [
        { at: 0.0, fx: 'sparkle', x: 66, y: 52 },                      // 看板上的動物一家一組一組亮
        { at: 0.25, fx: 'sparkle', x: 73, y: 52 },
        { at: 0.5, fx: 'sparkle', x: 80, y: 52 },
        { at: 0.75, fx: 'sparkle', x: 87, y: 52 },
        { l: 0, at: 0.6, id: 'wbSen', anim: 'nod' },                   // 「這是誰的寶寶呢？」
        { l: 0, at: 1.9, id: 'wbSen', anim: 'hop' },                   // 「是我！」
        { l: 0, at: 2.0, fx: 'sparkle', x: 47, y: 60 },
        { l: 1, at: 0.7, id: 'wbSen', anim: 'nod' },                   // 「小森是媽媽的寶寶！」
        { l: 1, at: 1.3, fx: 'hearts', x: 42, y: 56 },
        { l: 2, at: 0.1, id: 'wbSen', anim: 'wiggle' },                // 「媽媽」
        { l: 2, at: 1.9, id: 'wbBoard', anim: 'hop' },                 // 「再來猜寶寶！」
        { l: 2, at: 2.0, fx: 'sparkle', x: 76, y: 50 },
        { l: 2, at: 2.3, id: 'wbSen', anim: 'hop' },
        { l: 2, at: 2.4, fx: 'hearts', x: 44, y: 56 }
      ]
    }
  ]
});
