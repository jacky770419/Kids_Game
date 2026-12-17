/* 放羊的孩子：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 boy-wolf-script.js。
   角色：男孩 bwBoy、奶奶 bwGran、村民群像 bwFolk（麵包叔叔＋奶奶＋黃頭巾阿姨畫在同一張，「村民們」說話時亮它）、
   單獨的麵包叔叔 bwBaker、黃頭巾阿姨 bwAunt（只在第 8 頁）、羊群 bwFlock、大野狼 bwWolf（沿用小紅帽的灰狼）。
   合在一起的圖：boy-grandma-hat（奶奶在左幫男孩戴草帽、男孩抱小羊）算男孩的姿勢 hat；boy-bow 連小羊。
   群像裡有奶奶的頁（3、4、5）奶奶說話時沒有人亮（奶奶不另外出場，免得一頁兩個奶奶）。
   方向：男孩 bored、shout、scared 朝右；laugh 頭在左、腳往右翹；shrug、cry 面朝前；sorry 原圖朝左（第 10、11 頁翻成朝右）；
   bow 朝右鞠躬。奶奶 advise、pat 朝左；laundry 往右上看（第 8 頁翻成往左上看山）。麵包叔叔 knead 往右上看（翻）；阿姨 wash 往左上看。
   村民群像 run、run2、find 往左跑／走；puff 大致朝左；cross、smile 面朝前。狼 charge 往右衝、flee 往左跑。
   背景：山坡四張（bg-hill／-dawn／-dusk／-night）同構圖：左邊大石頭 x 2–40、石頭頂約 y 35–40；左後方樹林 x 0–25、y 5–40；
   右邊遠處村子 x 68–97、y 30–65；y 68 以下整片草地全空。bg-path 泥土路從下方中間往左上爬到坡頂石頭（x 8–20、y 2–18），
   右邊房子 x 64–100、y 25–65，前方 y 70 以下全是路。bg-village-eve 麵包店 x 0–37（門 x 22–30）、中間院子曬衣繩 x 46–67、
   右邊房子門口 x 75–88，石板路 y 72 以下。bg-square-night 四周房子、中間後面水井 x 48–60、y 27–58，石板地 y 62 以下全空。
   bg-woods-night 左邊大樹 x 0–35（樹幹到 y 70），右邊河邊石頭 x 70–88、y 52–66，草地 y 68 以下全空。
   夜景三張（dusk、night、village-eve、square、woods）背景本身就畫成晚上，不再加 tint。 */
StoryData.addBook('boy-wolf', {
  color: '#8CCB6E',
  cover: { bg: 'bg-hill.jpg', actor: 'bwBoy', pose: 'shout' },
  voices: {
    '男孩': { actor: 'bwBoy', color: '#FF8A80' },
    '奶奶': { actor: 'bwGran', color: '#C39BE8' },
    '村民們': { actor: 'bwFolk', color: '#FFD166' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉（圖的上緣、寬度撐滿）
    bwBoy: {
      shout: { src: 'boy-shout.png' },                // 站著、雙手圍嘴往右喊、眨一隻眼
      bored: { src: 'boy-bored.png' },                // 坐著托下巴（屁股下面沒有石頭）
      laugh: { src: 'boy-laugh-sit.png' },            // 坐著抱肚子仰頭大笑，牧羊杖在腳邊
      shrug: { src: 'boy-shrug.png' },
      scared: { src: 'boy-scared.png' },              // 跳起來，草帽飛在頭上、牧羊杖掉在腳下
      cry: { src: 'boy-cry.png' },                    // 沒戴草帽
      sorry: { src: 'boy-sorry.png' },                // 沒戴草帽、雙手握杖低頭（原圖朝左）
      hat: { src: 'boy-grandma-hat.png' },            // 奶奶（左）幫跪著抱小羊的男孩（右）戴草帽，腳邊一盞油燈
      bow: { src: 'boy-bow.png' }                     // 連腳邊的黑耳朵小羊
    },
    bwGran: {
      advise: { src: 'grandma-advise.png' },          // 彎腰往左下豎食指
      laundry: { src: 'grandma-laundry.png' },        // 抱洗衣籃（原圖往右上看）
      pat: { src: 'grandma-pat.png' }                 // 蹲著往左伸手
    },
    bwFolk: {
      smile: { src: 'villagers-smile.png' },          // 叔叔（左）和阿姨（右）溫和地笑
      run: { src: 'villagers-run.png' },              // 叔叔（平底鍋煎蛋）、奶奶（木棍、拖鞋飛掉）、阿姨往左衝
      puff: { src: 'villagers-puff.png' },            // 喘氣東張西望，叔叔腳邊煎蛋和一隻羊
      run2: { src: 'villagers-run2.png' },            // 叔叔穿睡衣、奶奶拿滴水的襯衫、阿姨咬吐司
      cross: { src: 'villagers-cross.png' },          // 叔叔（睡衣）和阿姨雙手抱胸
      find: { src: 'villagers-find.png' }             // 叔叔抱一隻羊、阿姨牽兩隻，提油燈往左走
    },
    bwBaker: {
      knead: { src: 'baker-knead.png' }               // 連小木桌和麵團（原圖往右上看）
    },
    bwAunt: {
      wash: { src: 'aunt-wash.png' }                  // 蹲在洗菜盆前，往左上看
    },
    bwFlock: {
      graze: { src: 'flock-graze.png' },              // 三隻綿羊＋黑耳朵小羊低頭吃草
      scatter: { src: 'sheep-scatter.png' }           // 嚇得四散亂跑
    },
    bwWolf: {
      charge: { src: 'wolf-charge.png' },             // 往右衝
      flee: { src: 'wolf-flee.png' }                  // 吐舌頭夾尾巴往左跑
    }
  },
  taps: {
    bwBoy: ['hop', 'hearts'],
    bwGran: ['nod', 'hearts'],
    bwFolk: ['wiggle', 'notes'],
    bwBaker: ['nod', 'notes'],
    bwAunt: ['nod', 'hearts'],
    bwFlock: ['hop', 'hearts'],
    bwWolf: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 晴朗的早上：男孩坐在坡頂大石頭上托著下巴，羊群在右邊草地吃草
      bg: 'bg-hill.jpg',
      actors: [
        { id: 'bwBoy', pose: 'bored', x: 22, y: 46, h: 32 },
        { id: 'bwFlock', pose: 'graze', x: 64, y: 92, h: 30 }
      ],
      cues: [
        { l: 0, at: 2.1, fx: 'sparkle', x: 82, y: 50 },               // 「小村子」
        { l: 1, at: 1.0, id: 'bwBoy', anim: 'hop' },                  // 「一個男孩」
        { l: 1, at: 2.6, id: 'bwFlock', anim: 'nod' },                // 「上山放羊」
        { l: 2, at: 0.3, id: 'bwFlock', anim: 'nod' },                // 「羊在山坡上吃草」
        { l: 2, at: 2.6, id: 'bwBoy', anim: 'nod' },                  // 「坐在大石頭上」
        { l: 3, at: 3.4, id: 'bwFlock', anim: 'nod' },                // 「羊每天都在吃草」
        { l: 3, at: 4.5, id: 'bwBoy', anim: 'wiggle' },               // 「好無聊喔！」
        { l: 3, at: 4.7, fx: 'zzz', id: 'bwBoy' }
      ]
    },
    { // 2 中午：男孩想到點子，站上大石頭對著山下大喊「狼來了」；羊照樣吃草
      bg: 'bg-hill.jpg',
      actors: [
        { id: 'bwBoy', pose: 'bored', x: 22, y: 46, h: 32 },
        { id: 'bwFlock', pose: 'graze', x: 64, y: 92, h: 30 }
      ],
      cues: [
        { l: 0, at: 1.6, id: 'bwBoy', anim: 'hop' },                  // 「好玩的點子」
        { l: 0, at: 1.7, fx: 'sparkle', id: 'bwBoy' },
        { l: 1, id: 'bwBoy', pose: 'shout', y: 39, h: 32, dur: 0.1 }, // 「嘻嘻」站起來
        { l: 1, at: 0.2, id: 'bwBoy', anim: 'wiggle' },
        { l: 2, id: 'bwBoy', anim: 'hop' },                           // 「狼來了！」
        { l: 2, at: 0.6, id: 'bwBoy', anim: 'hop' },
        { l: 2, at: 1.2, id: 'bwBoy', anim: 'hop' },                  // 「狼來了！」
        { l: 2, at: 2.0, id: 'bwFlock', anim: 'nod' }                 // 羊照樣吃草
      ]
    },
    { // 3 通往山坡的泥土路：村民們（叔叔舉平底鍋、奶奶舉木棍、一隻拖鞋飛掉）一窩蜂往左上衝
      bg: 'bg-path.jpg',
      actors: [
        { id: 'bwFolk', pose: 'run', x: 92, y: 96, h: 40 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'bwFolk', x: 62, y: 94, dur: 2.4 },     // 「大家都跑上山」
        { l: 1, at: 0.2, fx: 'sparkle', x: 44, y: 56 },               // 「拿著鍋子」
        { l: 1, at: 2.2, fx: 'sparkle', x: 58, y: 54 },               // 「奶奶拿著木棍」
        { l: 2, id: 'bwFolk', x: 46, y: 90, dur: 2.0 },               // 「狼在哪裡？」
        { l: 2, at: 0.2, id: 'bwFolk', anim: 'hop' },
        { l: 3, at: 0.2, id: 'bwFolk', anim: 'wiggle' },              // 「哎呀」
        { l: 3, at: 1.2, fx: 'sparkle', x: 53, y: 84 }                // 「拖鞋跑掉了」
      ]
    },
    { // 4 山坡頂：男孩坐在石頭上抱肚子大笑；村民們喘著氣東張西望（煎蛋掉在草地上、羊在聞）；最後搖搖頭走下山
      bg: 'bg-hill.jpg',
      actors: [
        { id: 'bwBoy', pose: 'laugh', x: 22, y: 45, h: 30 },
        { id: 'bwFlock', pose: 'graze', x: 46, y: 76, h: 20 },
        { id: 'bwFolk', pose: 'puff', x: 74, y: 96, h: 42 }
      ],
      cues: [
        { l: 0, id: 'bwBoy', anim: 'hop' },                           // 「哈哈！」
        { l: 0, at: 0.4, id: 'bwBoy', anim: 'hop' },
        { l: 0, at: 2.6, fx: 'notes', id: 'bwBoy' },                  // 「開玩笑」
        { l: 1, at: 0.2, id: 'bwFolk', anim: 'wiggle' },              // 「什麼？」
        { l: 2, at: 0.9, id: 'bwFolk', anim: 'nod' },                 // 「嚇我一跳」
        { l: 3, at: 0.4, id: 'bwFolk', anim: 'wiggle' },              // 「搖搖頭」
        { l: 3, at: 1.2, id: 'bwFolk', flip: true },                  // 「走下山了」
        { l: 3, at: 1.2, id: 'bwFolk', x: 125, dur: 1.8 }
      ]
    },
    { // 5 幾天後的一大早：男孩又站上石頭大喊；村民們又跑上來（叔叔穿睡衣、奶奶拿著滴水的襯衫）；男孩笑倒
      bg: 'bg-hill-dawn.jpg',
      actors: [
        { id: 'bwBoy', pose: 'bored', x: 22, y: 46, h: 32 },
        { id: 'bwFlock', pose: 'graze', x: 46, y: 76, h: 20 },
        { id: 'bwFolk', pose: 'run2', x: 125, y: 96, h: 38, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.8, id: 'bwBoy', anim: 'hop' },                  // 「又想開玩笑」
        { l: 0, at: 1.9, fx: 'sparkle', id: 'bwBoy' },
        { l: 1, id: 'bwBoy', pose: 'shout', y: 39, h: 32, dur: 0.1 }, // 「狼來了！」
        { l: 1, at: 0.1, id: 'bwBoy', anim: 'hop' },
        { l: 1, at: 0.7, id: 'bwBoy', anim: 'hop' },
        { l: 2, id: 'bwFolk', show: true },                           // 「村民們又跑上山」
        { l: 2, id: 'bwFolk', x: 72, dur: 1.8 },
        { l: 3, at: 0.1, id: 'bwFolk', anim: 'wiggle' },              // 「麵包叔叔穿著睡衣」
        { l: 3, at: 1.0, fx: 'sparkle', x: 60, y: 66 },
        { l: 4, id: 'bwBoy', pose: 'laugh', y: 45, h: 30, dur: 0.1 }, // 「哈哈！又被我騙了！」
        { l: 4, at: 0.1, id: 'bwBoy', anim: 'hop' },
        { l: 4, at: 0.5, id: 'bwBoy', anim: 'hop' },
        { l: 4, at: 1.2, fx: 'notes', id: 'bwBoy' }
      ]
    },
    { // 6 同一個早上：叔叔和阿姨抱胸皺眉；奶奶彎腰跟男孩說話；男孩聳聳肩不在乎；村民們走了
      bg: 'bg-hill-dawn.jpg',
      actors: [
        { id: 'bwBoy', pose: 'shrug', x: 28, y: 92, h: 42 },
        { id: 'bwGran', pose: 'advise', x: 50, y: 90, h: 46 },
        { id: 'bwFolk', pose: 'cross', x: 78, y: 88, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.1, id: 'bwFolk', anim: 'wiggle' },              // 「又是開玩笑？」
        { l: 0, at: 1.8, id: 'bwFolk', anim: 'nod' },                 // 「一點都不好玩！」
        { l: 1, at: 0.2, id: 'bwGran', anim: 'nod' },                 // 「孩子」
        { l: 1, at: 3.0, id: 'bwGran', anim: 'nod' },                 // 「不會相信你了」
        { l: 2, id: 'bwFolk', flip: true },                           // 「村民們走了」
        { l: 2, id: 'bwFolk', x: 125, dur: 1.6 },
        { l: 2, at: 0.2, id: 'bwGran', flip: true },
        { l: 2, at: 0.2, id: 'bwGran', x: 120, dur: 1.8 },
        { l: 2, at: 1.8, id: 'bwBoy', anim: 'wiggle' },               // 「一點也不在乎」
        { l: 2, at: 2.0, fx: 'notes', id: 'bwBoy' }
      ]
    },
    { // 7 天剛黑：大野狼從左邊樹林衝出來；男孩嚇得跳起來、草帽飛掉，喊救命；羊群四散
      bg: 'bg-hill-dusk.jpg',
      actors: [
        { id: 'bwBoy', pose: 'shrug', x: 56, y: 90, h: 42 },
        { id: 'bwFlock', pose: 'graze', x: 82, y: 92, h: 28 },
        { id: 'bwWolf', pose: 'charge', x: -15, y: 94, h: 48 }
      ],
      cues: [
        { l: 0, at: 1.6, id: 'bwWolf', x: 22, dur: 1.2 },             // 「樹林裡跑出一隻大野狼！」
        { l: 0, at: 2.6, id: 'bwBoy', pose: 'scared', h: 46, y: 88, dur: 0.1 },
        { l: 0, at: 2.7, id: 'bwBoy', anim: 'hop' },
        { l: 0, at: 2.7, id: 'bwFlock', pose: 'scatter', x: 84, y: 94, h: 38, dur: 0.1 },
        { l: 0, at: 2.8, id: 'bwFlock', anim: 'hop' },
        { l: 1, at: 0.2, id: 'bwWolf', anim: 'wiggle' },              // 「狼來了！」
        { l: 1, at: 1.4, id: 'bwBoy', anim: 'hop' },                  // 「狼真的來了！」
        { l: 2, at: 0.2, id: 'bwBoy', anim: 'wiggle' },               // 「快來人呀！」
        { l: 2, at: 1.2, id: 'bwFlock', anim: 'hop' },                // 「救救我的羊！」
        { l: 2, at: 1.4, id: 'bwWolf', x: 28, dur: 0.6 }
      ]
    },
    { // 8 山下村子的晚上：叔叔在麵包店前揉麵團、奶奶在院子收衣服、阿姨在門口洗菜；抬頭看一眼山上，又搖搖頭
      bg: 'bg-village-eve.jpg',
      actors: [
        { id: 'bwBaker', pose: 'knead', flip: true, x: 18, y: 94, h: 44 },
        { id: 'bwGran', pose: 'laundry', flip: true, x: 52, y: 88, h: 44 },
        { id: 'bwAunt', pose: 'wash', x: 82, y: 95, h: 36 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'bwBaker', anim: 'nod' },                // 「聽到了」
        { l: 0, at: 0.7, id: 'bwGran', anim: 'nod' },
        { l: 0, at: 0.8, id: 'bwAunt', anim: 'nod' },
        { l: 0, at: 2.0, id: 'bwBaker', anim: 'wiggle' },             // 「沒有人上山」
        { l: 0, at: 2.1, id: 'bwAunt', anim: 'wiggle' },
        { l: 1, at: 0.2, id: 'bwBaker', anim: 'wiggle' },             // 「又在開玩笑了吧？」
        { l: 1, at: 1.9, id: 'bwAunt', anim: 'wiggle' },              // 「我們不要再被騙了」
        { l: 2, at: 0.1, id: 'bwGran', anim: 'nod' },                 // 「唉」
        { l: 2, at: 2.2, id: 'bwGran', anim: 'wiggle' }               // 「不相信他了」
      ]
    },
    { // 9 晚上的山坡：狼追著羊往左跑，羊跑進樹林不見了；狼累得吐舌頭跑回樹林；男孩沒戴草帽站在山坡上大哭
      bg: 'bg-hill-night.jpg',
      actors: [
        { id: 'bwFlock', pose: 'scatter', x: 62, y: 90, h: 36 },
        { id: 'bwWolf', pose: 'flee', x: 92, y: 94, h: 42 },
        { id: 'bwBoy', pose: 'cry', x: 70, y: 92, h: 44, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'bwFlock', x: 36, dur: 3.2 },            // 「追著羊…到處亂跑」
        { l: 0, at: 0.3, id: 'bwWolf', x: 66, dur: 3.2 },
        { l: 0, at: 2.0, id: 'bwFlock', anim: 'hop' },                // 「嚇壞了」
        { l: 1, at: 0.2, id: 'bwFlock', x: -20, y: 80, dur: 2.6 },   // 「跑進樹林，跑過小河」
        { l: 1, at: 0.4, id: 'bwWolf', x: 40, dur: 2.6 },
        { l: 1, at: 2.8, id: 'bwFlock', hide: true },                 // 「全都不見了」
        { l: 2, at: 1.7, id: 'bwWolf', anim: 'wiggle' },              // 「沒抓到」
        { l: 2, at: 2.2, id: 'bwWolf', x: -20, y: 86, dur: 1.4 },     // 「就跑回樹林了」
        { l: 2, at: 2.4, id: 'bwBoy', show: true },
        { l: 2, at: 3.4, id: 'bwWolf', hide: true },
        { l: 3, at: 0.1, id: 'bwBoy', anim: 'wiggle' },               // 「我的羊！」
        { l: 3, at: 1.2, id: 'bwBoy', anim: 'wiggle' }                // 「都不見了！」
      ]
    },
    { // 10 村子廣場的晚上：男孩哭著跑進來道歉；奶奶蹲下來摸摸他的頭；叔叔和阿姨表情變溫和
      bg: 'bg-square-night.jpg',
      actors: [
        { id: 'bwBoy', pose: 'cry', x: -12, y: 92, h: 44 },
        { id: 'bwGran', pose: 'pat', x: 46, y: 92, h: 40 },
        { id: 'bwFolk', pose: 'smile', x: 78, y: 90, h: 48 }
      ],
      cues: [
        { l: 0, at: 0.0, id: 'bwBoy', x: 26, dur: 0.6 },              // 跑進廣場
        { l: 0, at: 0.6, id: 'bwBoy', pose: 'sorry', flip: true, h: 42 }, // 「對不起！」低頭
        { l: 0, at: 0.7, id: 'bwBoy', anim: 'nod' },
        { l: 1, at: 1.1, id: 'bwBoy', anim: 'wiggle' },               // 「狼真的來了！」
        { l: 2, at: 0.2, id: 'bwGran', anim: 'nod' },                 // 「知道錯了就好」
        { l: 2, at: 2.1, fx: 'hearts', id: 'bwGran' },                // 「我們相信你」
        { l: 3, at: 0.1, id: 'bwFolk', anim: 'nod' },                 // 「別哭，別哭！」
        { l: 3, at: 1.6, id: 'bwFolk', anim: 'hop' },                 // 「我們一起去找羊！」
        { l: 3, at: 1.8, id: 'bwBoy', anim: 'hop' }
      ]
    },
    { // 11 晚上的樹林和小河邊：大家提著燈找羊；叔叔和阿姨帶著三隻羊回來；奶奶找到黑耳朵小羊、把草帽戴回男孩頭上
      bg: 'bg-woods-night.jpg',
      actors: [
        { id: 'bwBoy', pose: 'sorry', flip: true, x: 30, y: 92, h: 42 },
        { id: 'bwFolk', pose: 'find', x: 118, y: 96, h: 42 }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'sparkle', x: 33, y: 49 },               // 「提著燈」
        { l: 0, at: 1.9, fx: 'sparkle', x: 85, y: 44 },               // 「到樹林」
        { l: 0, at: 2.5, fx: 'sparkle', x: 50, y: 56 },               // 「小河邊」
        { l: 0, at: 1.2, id: 'bwFolk', x: 74, dur: 2.2 },
        { l: 1, at: 0.1, id: 'bwFolk', anim: 'hop' },                 // 「這裡有一隻！」
        { l: 1, at: 1.4, id: 'bwFolk', anim: 'hop' },                 // 「那裡也有兩隻！」
        { l: 2, at: 0.8, id: 'bwBoy', pose: 'hat', flip: false, x: 30, y: 92, h: 46, dur: 0.1 }, // 「羊全都找回來了」
        { l: 2, at: 0.9, fx: 'sparkle', x: 34, y: 70 },
        { l: 3, id: 'bwBoy', anim: 'hop' },                           // 「太好了！」
        { l: 3, at: 1.0, fx: 'hearts', id: 'bwBoy' }
      ]
    },
    { // 12 第二天早上：男孩戴著草帽對大家鞠躬（小羊靠在腳邊）；奶奶、叔叔和阿姨笑著揮手；羊群在旁邊吃草
      bg: 'bg-hill.jpg',
      actors: [
        { id: 'bwBoy', pose: 'bow', x: 22, y: 92, h: 44 },
        { id: 'bwFlock', pose: 'graze', x: 90, y: 80, h: 18 },
        { id: 'bwGran', pose: 'advise', x: 46, y: 90, h: 46 },
        { id: 'bwFolk', pose: 'smile', x: 68, y: 92, h: 46 }
      ],
      cues: [
        { l: 0, at: 0.1, id: 'bwBoy', anim: 'nod' },                  // 「謝謝大家！」
        { l: 0, at: 1.8, id: 'bwBoy', anim: 'nod' },                  // 「都要說實話」
        { l: 1, at: 0.2, id: 'bwGran', anim: 'nod' },                 // 「說實話」
        { l: 1, at: 1.8, fx: 'hearts', id: 'bwGran' },                // 「相信你喔」
        { l: 2, at: 1.4, id: 'bwBoy', anim: 'hop' },                  // 「再也不說謊了」
        { l: 3, at: 0.6, id: 'bwFolk', anim: 'nod' },                 // 「說實話」
        { l: 3, at: 2.1, fx: 'sparkle', x: 50, y: 40 },               // 「大家才會相信你」
        { l: 3, at: 2.2, id: 'bwGran', anim: 'hop' },
        { l: 3, at: 2.3, id: 'bwBoy', anim: 'hop' }
      ]
    }
  ]
});
