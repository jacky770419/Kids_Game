/* 小熊看牙醫：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 bear-dentist-script.js。
   小熊、熊媽媽跟《小熊不想睡覺》（bear-bedtime）同一套，大小照那本：小熊站著 h 46、熊媽媽 h 60～62；河馬醫生比熊媽媽高一點 h 66。
   角色 id 一律 bd 開頭。
   兩隻熊畫在一起的圖（duo-ache、duo-brush、duo-smile）小熊、熊媽媽各登記一份同一張圖，兩份疊在同一個位置，
   誰說話就亮誰那份（新的先出現、舊的 0.35 秒後才藏，交叉時才不會透明一下）。上面那份＝actors 裡排後面的。
   duo-peek（第 3 頁小熊躲在媽媽身後）兩隻熊都沒說話，只登記在小熊底下。
   月亮 moon-wink 是從 bear-bedtime 複製過來的同一張（第 2 頁窗外）。
   方向：bear-eat 身體朝右；bear-lie-ah／lie-hold 頭在右、腳在左；bear-sit-brush 正面偏右；
   duo-ache 媽媽在左、小熊在右；duo-peek 媽媽朝右、小熊從她左邊（身後）探頭；duo-brush／smile 媽媽在左、小熊站在右邊板凳上；
   河馬 hello／look／fill／demo 都朝左；mama-hand 朝右下伸手；mama-stand 正面。
   背景：bg-living-room 綠地毯 x 10–83、y 66–97，右邊矮桌 x 73–96、y 62–82；
   bg-bear-room 拱形窗 x 37–69、y 15–53，右邊床（床墊約 y 72）；
   bg-clinic 椅子 x 40–90、y 25–70（頭靠在右上 x 82–90、y 27–37），左邊魚缸／玩具籃／盆栽 x 0–35，地板 y 68 以下；
   bg-clinic-chair 椅子幾乎平躺：座墊 x 19–50、y 48–58，椅背 x 50–70 從 y 52 斜上到 y 40，頭靠 x 66–77、y 34–45，
     右邊推車 x 76–96、y 44–68，地板 y 68 以下；
   bg-clinic-desk 椅子豎直朝右在左邊 x 12–43（座墊 y 50–58），右邊牙齒模型 x 67–92、y 25–45，地板 y 64 以下；
   bg-bathroom 洗手台 x 38–63、鏡子 x 39–61、y 7–40，右邊毛巾 x 64–83。 */
(function () {
  'use strict';
  // 換人說話：先亮 on 那份、0.35 秒後再藏 off 那份
  const say = (l, on, off, at) => [
    { l: l, at: at || 0, id: on, show: true },
    { l: l, at: (at || 0) + 0.35, id: off, hide: true }
  ];

  StoryData.addBook('bear-dentist', {
    color: '#8FD3C8',
    cover: { bg: 'bg-clinic.jpg', actor: 'bdBear', pose: 'sitBrush' },
    voices: {
      '小熊': { actor: 'bdBear', color: '#E9B98A' },
      '熊媽媽': { actor: 'bdMama', color: '#F7B8CB' },
      '河馬醫生': { actor: 'bdHippo', color: '#C9B8E8' }
    },
    sprites: {
      // 字幕圓框用第一個姿勢的臉
      bdBear: {
        eat: { src: 'bear-eat.png' },                  // 坐著吃糖果餅乾，朝右
        lieAh: { src: 'bear-lie-ah.png' },              // 仰躺戴小墨鏡說「啊」，頭在右
        lieHold: { src: 'bear-lie-hold.png' },          // 仰躺、一手往上舉，頭在右
        sitBrush: { src: 'bear-sit-brush.png' },        // 坐著拿新牙刷比畫
        peek: { src: 'duo-peek.png' },                  // 合照：躲在媽媽身後探頭
        ache: { src: 'duo-ache.png' },                  // ↓ 合照，bdMama 也有一份
        brush: { src: 'duo-brush.png' },
        smile: { src: 'duo-smile.png' }
      },
      bdMama: {
        stand: { src: 'mama-stand.png' },               // 正面、雙手合在胸前
        hand: { src: 'mama-hand.png' },                 // 彎腰往右下伸手
        ache: { src: 'duo-ache.png' },                  // 媽媽（左）摸小熊（右）的頭
        brush: { src: 'duo-brush.png' },                // 媽媽（左）幫站在板凳上的小熊刷牙
        smile: { src: 'duo-smile.png' }                 // 媽媽從後面抱著小熊
      },
      bdHippo: {
        hello: { src: 'hippo-hello.png' },              // 站著揮手、張嘴笑
        look: { src: 'hippo-look.png' },                // 坐小圓凳、拿小鏡子往左
        fill: { src: 'hippo-fill.png' },                // 坐小圓凳、鏡子＋小工具往左
        demo: { src: 'hippo-demo.png' }                 // 站著拿大牙刷畫圈圈、比讚
      },
      bdMoon: {
        wink: { src: 'moon-wink.png' }
      }
    },
    taps: {
      bdBear: ['hop', 'hearts'],
      bdMama: ['nod', 'hearts'],
      bdHippo: ['wiggle', 'sparkle'],
      bdMoon: ['nod', 'sparkle']
    },
    pages: [
      { // 1 白天的客廳：小熊坐在綠地毯上，拿著糖果和餅乾吃得好開心；右邊桌上有餅乾、糖果罐、蛋糕
        bg: 'bg-living-room.jpg',
        actors: [
          { id: 'bdBear', pose: 'eat', x: 40, y: 93, h: 44 }
        ],
        cues: [
          { l: 0, at: 0.6, id: 'bdBear', anim: 'nod' },
          { l: 0, at: 1.4, fx: 'hearts', id: 'bdBear' },                 // 「最愛吃甜的」
          { l: 1, at: 0.1, fx: 'sparkle', x: 85, y: 62 },                // 「糖果」
          { l: 1, at: 0.8, fx: 'sparkle', x: 78, y: 67 },                // 「餅乾」
          { l: 1, at: 1.5, fx: 'sparkle', x: 91, y: 66 },                // 「蛋糕」
          { l: 1, at: 2.2, id: 'bdBear', anim: 'wiggle' },               // 「吃個不停」
          { l: 1, at: 2.9, id: 'bdBear', anim: 'wiggle' },
          { l: 2, id: 'bdBear', anim: 'hop' },                           // 「好甜喔」
          { l: 2, at: 1.2, fx: 'hearts', id: 'bdBear' }                  // 「真好吃！」
        ]
      },
      { // 2 晚上小熊的房間：兩隻熊坐在床沿，小熊摀著臉快哭了，媽媽摸摸他的頭；窗外有月亮
        bg: 'bg-bear-room.jpg',
        actors: [
          { id: 'bdMoon', pose: 'wink', x: 46, y: 36, h: 14, loop: 'float' },
          // 兩份同一張圖疊在一起：小熊說話時亮上面那份、媽媽說話時亮下面那份
          { id: 'bdMama', pose: 'ache', x: 70, y: 88, h: 58, hidden: true },
          { id: 'bdBear', pose: 'ache', x: 70, y: 88, h: 58 }
        ],
        cues: [
          { l: 0, at: 0.3, fx: 'sparkle', id: 'bdMoon' },                // 「晚上」
          { l: 0, at: 1.5, id: 'bdBear', anim: 'wiggle' },               // 「摸著臉」
          { l: 1, at: 0.3, id: 'bdBear', anim: 'nod' },                  // 「媽媽」
          { l: 1, at: 1.7, id: 'bdBear', anim: 'wiggle' },               // 「牙齒好痛」
          ...say(2, 'bdMama', 'bdBear'),                                  // 換媽媽說
          { l: 2, at: 0.5, id: 'bdMama', anim: 'nod' },                  // 「不怕」
          { l: 2, at: 1.4, fx: 'hearts', x: 80, y: 40 },
          ...say(3, 'bdBear', 'bdMama'),                                  // 換小熊說
          { l: 3, at: 0.9, id: 'bdBear', anim: 'wiggle' }                // 「會不會很可怕？」
        ]
      },
      { // 3 牙醫診所：河馬醫生在右邊張大嘴巴笑著揮手；小熊躲在媽媽身後探頭，被逗笑了
        bg: 'bg-clinic.jpg',
        actors: [
          { id: 'bdBear', pose: 'peek', x: 21, y: 97, h: 60 },
          { id: 'bdHippo', pose: 'hello', x: 58, y: 97, h: 66 }
        ],
        cues: [
          { l: 0, at: 0.6, id: 'bdHippo', anim: 'hop' },                 // 「牙醫是一隻大河馬」
          { l: 0, at: 1.3, fx: 'sparkle', id: 'bdHippo' },
          { l: 1, id: 'bdHippo', anim: 'wiggle' },                        // 「你好，小熊」
          { l: 1, at: 1.3, id: 'bdHippo', anim: 'nod' },                 // 「我是河馬醫生」
          { l: 2, id: 'bdHippo', anim: 'hop' },                           // 「你看」
          { l: 2, at: 1.5, id: 'bdHippo', anim: 'wiggle' },              // 「嘴巴好大」
          { l: 2, at: 2.4, fx: 'sparkle', x: 56, y: 50 },                // 「牙齒也好大」
          { l: 3, id: 'bdBear', anim: 'hop' },                            // 「小熊笑了」
          { l: 3, at: 0.6, fx: 'hearts', x: 12, y: 50 },
          { l: 3, at: 1.2, id: 'bdBear', anim: 'nod' }                   // 「不怕了」
        ]
      },
      { // 4 椅子幾乎平躺：小熊戴小墨鏡張嘴說「啊」；河馬醫生坐在頭那邊拿小鏡子看；媽媽站在左邊陪著
        bg: 'bg-clinic-chair.jpg',
        actors: [
          { id: 'bdMama', pose: 'stand', x: 13, y: 97, h: 60 },
          { id: 'bdBear', pose: 'lieAh', x: 51, y: 57, h: 31 },
          { id: 'bdHippo', pose: 'look', x: 79, y: 84, h: 64 }
        ],
        cues: [
          { l: 0, id: 'bdHippo', anim: 'nod' },                           // 「來，嘴巴張開」
          { l: 0, at: 1.6, id: 'bdHippo', anim: 'nod' },                 // 「說『啊』」
          { l: 1, id: 'bdBear', anim: 'nod' },                            // 「好」
          { l: 1, at: 0.6, id: 'bdBear', anim: 'wiggle' },               // 「啊！」
          { l: 1, at: 0.6, fx: 'sparkle', x: 57, y: 40 },
          { l: 2, at: 1.6, id: 'bdHippo', anim: 'nod' },                 // 「一顆」
          { l: 2, at: 2.3, id: 'bdHippo', anim: 'nod' },                 // 「兩顆」
          { l: 2, at: 3.0, id: 'bdHippo', anim: 'nod' },                 // 「三顆」
          { l: 2, at: 3.2, id: 'bdMama', anim: 'nod' },
          { l: 3, id: 'bdHippo', anim: 'hop' },                           // 「哇」
          { l: 3, at: 0.7, fx: 'sparkle', x: 57, y: 38 },                // 「二十顆小牙齒」
          { l: 3, at: 1.8, id: 'bdBear', anim: 'hop' }                   // 「都在這裡！」
        ]
      },
      { // 5 補牙：醫生拿鏡子和小工具輕輕補；小熊一手往上舉、牽著媽媽的手，放鬆又驚喜
        bg: 'bg-clinic-chair.jpg',
        actors: [
          { id: 'bdMama', pose: 'hand', x: 24, y: 83, h: 58 },
          { id: 'bdBear', pose: 'lieHold', x: 51, y: 60, h: 37 },
          { id: 'bdHippo', pose: 'fill', x: 79, y: 84, h: 64 }
        ],
        cues: [
          { l: 0, id: 'bdHippo', anim: 'nod' },                           // 「這顆牙齒」
          { l: 0, at: 1.4, fx: 'sparkle', x: 60, y: 36 },                // 「有一個小洞」
          { l: 0, at: 2.6, id: 'bdHippo', anim: 'wiggle' },              // 「吃太多糖了」
          { l: 1, id: 'bdHippo', anim: 'nod' },                           // 「清乾淨」
          { l: 1, at: 1.0, id: 'bdHippo', anim: 'nod' },                 // 「再補起來」
          { l: 2, at: 0.3, fx: 'hearts', x: 34, y: 40 },                 // 「醫生輕輕地補」（牽著媽媽的手）
          { l: 2, at: 0.8, id: 'bdMama', anim: 'nod' },
          { l: 2, at: 1.8, fx: 'sparkle', x: 60, y: 36 },                // 「一下子就好了」
          { l: 3, id: 'bdBear', anim: 'hop' },                            // 「哇」
          { l: 3, at: 0.8, fx: 'sparkle', id: 'bdBear' }                 // 「好快喔！」
        ]
      },
      { // 6 椅子豎直：小熊坐著拿新牙刷跟著比畫；河馬醫生站在中間拿大牙刷示範畫圈圈；右邊桌上是大牙齒模型
        bg: 'bg-clinic-desk.jpg',
        actors: [
          { id: 'bdBear', pose: 'sitBrush', x: 28, y: 58, h: 41 },
          { id: 'bdHippo', pose: 'demo', x: 56, y: 97, h: 64 }
        ],
        cues: [
          { l: 0, id: 'bdHippo', anim: 'nod' },                           // 「吃完東西」
          { l: 0, at: 1.2, fx: 'sparkle', x: 80, y: 38 },                // 「別忘了刷牙喔」（牙齒模型）
          { l: 1, id: 'bdHippo', anim: 'hop' },                           // 「跟我一起說」
          { l: 1, at: 1.3, id: 'bdHippo', anim: 'wiggle' },              // 「畫小圈圈」
          { l: 1, at: 2.3, id: 'bdHippo', anim: 'wiggle' },              // 「慢慢刷！」
          { l: 2, id: 'bdBear', anim: 'wiggle' },                         // 「畫小圈圈」
          { l: 2, at: 1.0, id: 'bdBear', anim: 'wiggle' },               // 「慢慢刷！」
          { l: 2, at: 1.4, fx: 'sparkle', id: 'bdBear' },
          { l: 3, at: 0.5, id: 'bdHippo', anim: 'nod' },                 // 「醫生送小熊」
          { l: 3, at: 1.3, fx: 'sparkle', x: 23, y: 30 },                // 「一支新牙刷」
          { l: 4, id: 'bdHippo', anim: 'hop' },                           // 「下次再來」
          { l: 4, at: 1.2, fx: 'hearts', id: 'bdHippo' }                 // 「讓我看看喔！」
        ]
      },
      { // 7 晚上的浴室：小熊站在小板凳上滿嘴泡泡，媽媽在左後方幫他刷牙；站在洗手台左邊
        bg: 'bg-bathroom.jpg',
        actors: [
          // 兩份同一張圖疊在一起：媽媽說話時亮下面那份、小熊說話時亮上面那份（一開始旁白，先亮小熊）
          { id: 'bdMama', pose: 'brush', x: 26, y: 97, h: 62, hidden: true },
          { id: 'bdBear', pose: 'brush', x: 26, y: 97, h: 62 }
        ],
        cues: [
          { l: 0, at: 1.2, id: 'bdBear', anim: 'hop' },                  // 「小熊拿起新牙刷」
          { l: 0, at: 1.6, fx: 'sparkle', x: 31, y: 52 },
          ...say(1, 'bdMama', 'bdBear'),                                  // 換媽媽說
          { l: 1, at: 0.4, id: 'bdMama', anim: 'nod' },                  // 「外面的牙齒」
          { l: 1, at: 1.3, id: 'bdMama', anim: 'wiggle' },               // 「畫小圈圈」
          ...say(2, 'bdBear', 'bdMama'),                                  // 換小熊說
          { l: 2, at: 0.4, id: 'bdBear', anim: 'nod' },                  // 「裡面的牙齒」
          { l: 2, at: 1.5, id: 'bdBear', anim: 'wiggle' },               // 「也畫小圈圈」
          ...say(3, 'bdMama', 'bdBear'),                                  // 換媽媽說
          { l: 3, at: 0.5, id: 'bdMama', anim: 'nod' },                  // 「最後」
          { l: 3, at: 1.6, id: 'bdMama', anim: 'wiggle' },               // 「再幫你刷一次」
          ...say(4, 'bdBear', 'bdMama'),                                  // 換小熊說
          { l: 4, at: 0.2, id: 'bdBear', anim: 'hop' },                  // 「哇，好乾淨！」
          { l: 4, at: 0.6, fx: 'sparkle', x: 33, y: 50 }
        ]
      },
      { // 8 浴室鏡子前：小熊咧嘴大笑露出白亮的牙齒，媽媽從後面抱著他一起笑
        bg: 'bg-bathroom.jpg',
        actors: [
          // 兩份同一張圖疊在一起：小熊先說（上面那份），再換媽媽（下面那份）
          { id: 'bdMama', pose: 'smile', x: 26, y: 97, h: 62, hidden: true },
          { id: 'bdBear', pose: 'smile', x: 26, y: 97, h: 62 }
        ],
        cues: [
          { l: 0, id: 'bdBear', anim: 'hop' },                            // 「媽媽妳看」
          { l: 0, at: 1.6, fx: 'sparkle', x: 33, y: 50 },                // 「好白、好亮！」
          { l: 0, at: 2.2, fx: 'sparkle', x: 50, y: 24 },                // 鏡子也亮一下
          ...say(1, 'bdMama', 'bdBear'),                                  // 換媽媽說
          { l: 1, at: 0.4, id: 'bdMama', anim: 'nod' },                  // 「少吃甜的」
          { l: 1, at: 1.6, id: 'bdMama', anim: 'nod' },                  // 「常常刷牙」
          { l: 1, at: 2.8, fx: 'hearts', x: 25, y: 38 },                 // 「就不會痛了」
          { l: 2, id: 'bdBear', show: true },                             // 旁白：亮回小熊那份
          { l: 2, at: 0.35, id: 'bdMama', hide: true },
          { l: 2, at: 0.6, id: 'bdBear', anim: 'hop' },                  // 「你也來試試看」
          { l: 2, at: 1.6, fx: 'sparkle', x: 33, y: 50 },                // 「畫小圈圈」
          { l: 2, at: 2.6, fx: 'hearts', x: 50, y: 30 }                  // 「慢慢刷！」
        ]
      }
    ]
  });
})();
