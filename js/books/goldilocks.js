/* 金髮女孩與三隻熊：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 goldilocks-script.js。
   四個角色都是這本自己畫的（跟 bear-bedtime 那套小熊不同）。大小（站姿 h）：熊爸爸 66、熊媽媽 55、金髮女孩 40、小熊 37；
   坐、躺、彎腰的姿勢用 k 縮。小木屋外面（bg-cottage）屋子在後面，站門口的角色縮小（h 約 26～34）。
   cub-pull 是小熊拉著熊爸爸（兩隻一張圖，圖高＝爸爸）算小熊的姿勢 pull（k 1.8）；parents-wave 是爸媽並肩揮手算熊爸爸的姿勢 wave。
   廚房三張背景：紅門在左、圓桌在中間（bg-kitchen 桌子 x 30–83；kitchen-eat 桌子 x 15–65；kitchen-noon 桌子 x 21–79）。
   臥室三張床靠後牆由左到右大（x 5–43）、中（x 44–71）、小（x 74–96），小床床墊上緣約 y 47；女孩躺、坐起來都疊在小床上。
   第 6 頁前兩句的逐字時間是壞的（爸爸那句只有 0.88 秒、媽媽那句從 0.88 起；實際爸爸 0–1.5、媽媽 1.9–3.5），那兩句的動作用整頁的秒數。
   角色 id 一律 gl 開頭。 */
StoryData.addBook('goldilocks', {
  color: '#F7B8CB',
  cover: { bg: 'bg-kitchen-eat.jpg', actor: 'glGirl', pose: 'bowl' },
  voices: {
    '金髮女孩': { actor: 'glGirl', color: '#F7B8CB' },
    '熊爸爸': { actor: 'glPapa', color: '#B98A6A' },
    '熊媽媽': { actor: 'glMama', color: '#D7B8F0' },
    '小熊': { actor: 'glCub', color: '#F2C57C' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉，表情平常的放第一個
    glGirl: {
      flowers: { src: 'girl-flowers.png' },            // 拿野花往左走、抬鼻子聞
      peek: { src: 'girl-peek.png', k: 0.97 },         // 踮腳往左推門偷看
      bowl: { src: 'girl-bowl.png', k: 0.85 },         // 坐小椅子捧空碗，朝左
      sleep: { src: 'girl-sleep.png', k: 0.5 },        // 躺著睡（自帶紅白格子被子和枕頭），頭在左
      wake: { src: 'girl-wake.png', k: 0.65 },         // 坐起來抓被子，往左看
      sorry: { src: 'girl-sorry.png', k: 0.95 },       // 低頭捏圍裙道歉，朝左
      knock: { src: 'girl-knock.png' }                 // 舉拳敲門、提莓果籃，朝左
    },
    glPapa: {
      bend: { src: 'papa-bend.png', k: 0.85 },         // 彎腰雙手放膝蓋，朝右
      bowl: { src: 'papa-bowl.png' },                  // 捧大碗驚訝，朝右
      look: { src: 'papa-look.png', k: 0.97 },         // 低頭往左下指
      wave: { src: 'parents-wave.png' }                // 連熊媽媽（在右邊），往右揮手
    },
    glMama: {
      pat: { src: 'mama-pat.png' },                    // 往右下伸手輕拍
      fan: { src: 'mama-fan.png' },                    // 拿草扇往左下搧
      cheek: { src: 'mama-cheek.png' },                // 雙手捧臉驚訝
      look: { src: 'mama-look.png' }                   // 摀嘴往左下看
    },
    glCub: {
      shy: { src: 'cub-shy.png' },                     // 抓吊帶害羞笑，朝右
      pull: { src: 'cub-pull.png', k: 1.8 },           // 拉著熊爸爸往左走（連爸爸，圖高＝爸爸）
      cry: { src: 'cub-cry.png' },                     // 捧空碗哭
      point: { src: 'cub-point.png' },                 // 往右指、摀嘴
      welcome: { src: 'cub-welcome.png' }              // 張開雙手歡迎，朝右
    }
  },
  taps: {
    glGirl: ['hop', 'hearts'],
    glPapa: ['nod', 'hearts'],
    glMama: ['nod', 'hearts'],
    glCub: ['hop', 'sparkle']
  },
  pages: [
    { // 1 早上的廚房：桌上三碗熱粥；熊媽媽在桌子右邊搧粥，小熊拉著熊爸爸往左邊的門走
      bg: 'bg-kitchen.jpg',
      actors: [
        { id: 'glCub', pose: 'pull', x: 22, y: 97, h: 35 },
        { id: 'glMama', pose: 'fan', x: 86, y: 96, h: 55 }
      ],
      cues: [
        { l: 0, at: 1.1, id: 'glCub', anim: 'nod' },                       // 「熊爸爸」
        { l: 0, at: 2.3, id: 'glMama', anim: 'nod' },                      // 「熊媽媽」
        { l: 0, at: 3.2, id: 'glCub', anim: 'hop' },                       // 「小熊」
        { l: 1, id: 'glMama', anim: 'wiggle' },                             // 「粥太燙了」
        { l: 1, at: 0.3, fx: 'sparkle', x: 46, y: 34 },
        { l: 1, at: 1.4, id: 'glMama', anim: 'nod' },                      // 「出去走走」
        { l: 2, id: 'glCub', anim: 'hop' },                                 // 「好耶！」
        { l: 2, at: 0.7, id: 'glCub', x: 19, dur: 1.2 },                   // 「出去玩囉」往門口走
        { l: 2, at: 0.9, fx: 'hearts', x: 10, y: 50 }
      ]
    },
    { // 2 小木屋外：金髮女孩拿著野花從右邊走過來，聞到香味，沒敲門就推門進去
      bg: 'bg-cottage.jpg',
      actors: [
        { id: 'glGirl', pose: 'flowers', x: 88, y: 96, h: 40 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'glGirl', x: 74, y: 87, h: 37, dur: 2.6 },   // 「在森林裡採花」
        { l: 0, at: 2.0, fx: 'sparkle', x: 82, y: 66 },
        { l: 1, at: 0.4, id: 'glGirl', x: 63, y: 79, h: 33, dur: 2.2 },   // 「看到一間小木屋」
        { l: 1, at: 2.0, fx: 'sparkle', x: 45, y: 46 },                   // 「門沒有關」
        { l: 2, id: 'glGirl', anim: 'nod' },                                // 「好香喔！」
        { l: 2, at: 0.2, fx: 'hearts', id: 'glGirl' },
        { l: 2, at: 1.3, id: 'glGirl', anim: 'hop' },                      // 「我進去看看」
        { l: 3, id: 'glGirl', pose: 'peek', x: 56, y: 73, h: 30, dur: 0.8 }, // 「沒有敲門」
        { l: 3, at: 1.2, id: 'glGirl', x: 46, y: 69, h: 27, dur: 0.8 },   // 「就走進去了」
        { l: 3, at: 2.0, id: 'glGirl', hide: true }
      ]
    },
    { // 3 廚房：大碗、中碗各被吃了一口；金髮女孩坐在桌子右邊的小椅子上，捧著吃空的小碗
      bg: 'bg-kitchen-eat.jpg',
      actors: [
        { id: 'glGirl', pose: 'bowl', x: 74, y: 92, h: 44 }
      ],
      cues: [
        { l: 0, at: 1.9, fx: 'sparkle', x: 30, y: 38 },                    // 「大碗」
        { l: 0, at: 2.8, fx: 'sparkle', x: 44, y: 42 },                    // 「中碗」
        { l: 0, at: 3.5, id: 'glGirl', anim: 'nod' },                      // 「小碗」
        { l: 1, id: 'glGirl', anim: 'wiggle' },                             // 「大碗，太燙了！」
        { l: 1, at: 0.2, fx: 'puff', x: 28, y: 30 },
        { l: 2, id: 'glGirl', anim: 'wiggle' },                             // 「中碗，太冷了！」
        { l: 2, at: 0.2, fx: 'sparkle', x: 44, y: 42 },
        { l: 3, id: 'glGirl', anim: 'hop' },                                // 「小碗，剛剛好！」
        { l: 3, at: 0.6, fx: 'hearts', id: 'glGirl' },
        { l: 4, at: 1.2, id: 'glGirl', anim: 'nod' },                      // 「全部吃完了」
        { l: 4, at: 1.6, fx: 'sparkle', id: 'glGirl' }
      ]
    },
    { // 4 樓上臥室：大床、中床的被子都皺了；金髮女孩睡在小床上
      bg: 'bg-bedroom.jpg',
      actors: [
        { id: 'glGirl', pose: 'sleep', x: 85, y: 53, h: 40, hidden: true }
      ],
      cues: [
        { l: 1, at: 0.2, fx: 'sparkle', x: 24, y: 40 },                    // 「大床，太硬了！」
        { l: 2, at: 0.2, fx: 'sparkle', x: 58, y: 42 },                    // 「中床，太軟了！」
        { l: 3, id: 'glGirl', show: true, anim: 'hop' },                    // 「小床，剛剛好！」
        { l: 3, at: 0.8, fx: 'hearts', id: 'glGirl' },
        { l: 4, at: 1.2, fx: 'zzz', id: 'glGirl' },                        // 「呼呼大睡」
        { l: 4, at: 2.2, fx: 'zzz', id: 'glGirl' }
      ]
    },
    { // 5 中午的廚房：三隻熊回家；爸爸在桌子左邊捧大碗，媽媽在右邊看中碗，小熊在前面捧空碗哭
      bg: 'bg-kitchen-noon.jpg',
      actors: [
        { id: 'glPapa', pose: 'bowl', x: 15, y: 96, h: 66 },
        { id: 'glMama', pose: 'cheek', x: 88, y: 95, h: 55 },
        { id: 'glCub', pose: 'cry', x: 61, y: 99, h: 37 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'glPapa', anim: 'hop' },                      // 「三隻熊回家了」
        { l: 0, at: 0.5, id: 'glMama', anim: 'hop' },
        { l: 0, at: 0.8, id: 'glCub', anim: 'hop' },
        { l: 1, id: 'glPapa', anim: 'wiggle' },                             // 「咦，有人動了我的粥！」
        { l: 1, at: 0.6, fx: 'sparkle', x: 18, y: 52 },
        { l: 2, id: 'glMama', anim: 'wiggle' },                             // 「有人動了我的粥！」
        { l: 2, at: 0.4, fx: 'sparkle', x: 46, y: 44 },
        { l: 3, id: 'glCub', anim: 'wiggle' },                              // 「我的粥，被吃光了！」
        { l: 3, at: 1.3, id: 'glCub', anim: 'wiggle' }
      ]
    },
    { // 6 臥室：爸爸看大床、媽媽看中床，小熊指著睡在小床上的金髮女孩；她醒來嚇一跳
      bg: 'bg-bedroom.jpg',
      actors: [
        { id: 'glPapa', pose: 'look', x: 27, y: 96, h: 66 },
        { id: 'glMama', pose: 'look', x: 52, y: 94, h: 55 },
        { id: 'glCub', pose: 'point', x: 70, y: 97, h: 37 },
        { id: 'glGirl', pose: 'sleep', x: 85, y: 53, h: 40 }
      ],
      cues: [
        // 前兩句的逐字時間壞了：用整頁的秒數（爸爸 0 起、媽媽約 1.9 起）
        { at: 0.1, id: 'glPapa', anim: 'wiggle' },                          // 「有人躺過我的床！」
        { at: 0.8, fx: 'sparkle', x: 22, y: 40 },
        { at: 1.9, id: 'glMama', anim: 'wiggle' },                          // 「有人躺過我的床！」
        { at: 2.6, fx: 'sparkle', x: 58, y: 42 },
        { l: 2, id: 'glCub', anim: 'hop' },                                 // 「有人在我的床上」
        { l: 2, at: 1.5, fx: 'zzz', id: 'glGirl' },                        // 「呼呼大睡」
        { l: 3, at: 0.6, id: 'glGirl', pose: 'wake', y: 55, anim: 'hop' }, // 「金髮女孩醒了」
        { l: 3, at: 1.6, id: 'glPapa', anim: 'nod' },                      // 「看到三隻熊」
        { l: 3, at: 1.8, id: 'glMama', anim: 'nod' },
        { l: 3, at: 2.0, id: 'glCub', anim: 'nod' },
        { l: 4, id: 'glGirl', anim: 'wiggle' },                             // 「啊！是熊！」
        { l: 4, at: 0.7, id: 'glGirl', anim: 'hop' }
      ]
    },
    { // 7 臥室：金髮女孩站在小床邊低頭道歉；爸爸彎腰、媽媽輕拍她，小熊從媽媽身後走出來笑
      bg: 'bg-bedroom.jpg',
      actors: [
        { id: 'glPapa', pose: 'bend', x: 24, y: 96, h: 66 },
        { id: 'glCub', pose: 'shy', x: 57, y: 90, h: 37, hidden: true },
        { id: 'glMama', pose: 'pat', x: 62, y: 95, h: 55 },
        { id: 'glGirl', pose: 'sorry', x: 81, y: 94, h: 41 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'glGirl', anim: 'nod' },                      // 「對不起」
        { l: 0, at: 2.6, id: 'glGirl', anim: 'nod' },                      // 「就跑進來了」
        { l: 1, id: 'glGirl', anim: 'nod' },                                // 「小熊，我吃了你的粥」
        { l: 1, at: 2.3, id: 'glGirl', anim: 'nod' },                      // 「對不起」
        { l: 2, id: 'glPapa', anim: 'nod' },                                // 「進別人的家」
        { l: 2, at: 1.6, id: 'glPapa', anim: 'nod' },                      // 「要先敲門喔」
        { l: 3, id: 'glMama', anim: 'nod' },                                // 「要等主人說好」
        { l: 3, at: 1.4, fx: 'hearts', id: 'glGirl' },
        { l: 4, id: 'glCub', show: true, x: 43, y: 97, dur: 0.6 },         // 「沒關係！」從媽媽身後走出來
        { l: 4, at: 0.6, id: 'glCub', anim: 'hop' },
        { l: 4, at: 0.7, fx: 'hearts', id: 'glCub' }
      ]
    },
    { // 8 第二天早上小木屋門口：金髮女孩敲門、提著一籃莓果；小熊開門張手歡迎，爸媽在門邊揮手
      bg: 'bg-cottage.jpg',
      actors: [
        { id: 'glPapa', pose: 'wave', x: 20, y: 71, h: 30, hidden: true },
        { id: 'glCub', pose: 'welcome', x: 44, y: 70, h: 26, hidden: true },
        { id: 'glGirl', pose: 'knock', x: 57, y: 77, h: 34 }
      ],
      cues: [
        { l: 0, at: 1.0, id: 'glGirl', anim: 'nod' },                      // 「咚咚！」
        { l: 0, at: 1.1, fx: 'sparkle', x: 52, y: 50 },
        { l: 0, at: 1.65, id: 'glGirl', anim: 'nod' },                     // 「咚咚！」
        { l: 0, at: 1.75, fx: 'sparkle', x: 52, y: 50 },
        { l: 1, id: 'glGirl', anim: 'nod' },                                // 「小熊，我可以進去玩嗎？」
        { l: 1, at: 1.8, id: 'glCub', show: true, anim: 'hop' },           // 小熊開門
        { l: 2, id: 'glCub', anim: 'hop' },                                 // 「可以！」
        { l: 2, at: 0.8, id: 'glPapa', show: true, anim: 'hop' },          // 爸媽笑著揮手
        { l: 2, at: 1.4, fx: 'hearts', x: 52, y: 44 },                     // 「做好朋友吧」
        { l: 3, at: 0.6, id: 'glGirl', anim: 'hop' },                      // 「要先敲門」
        { l: 3, at: 1.6, fx: 'sparkle', x: 50, y: 40 },                    // 「等主人說好」
        { l: 3, at: 2.0, id: 'glCub', anim: 'hop' }
      ]
    }
  ]
});
