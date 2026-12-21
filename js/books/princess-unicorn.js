/* 公主和迷路的小獨角獸：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 princess-unicorn-script.js。
   小公主＝《公主和小星星》那位、獨角獸媽媽＝同一本那隻獨角獸（這本各自一份圖檔，前綴 pu）。
   合在一起的圖：duo-wipe／duo-lookup／duo-run（小公主和小獨角獸）算小公主的姿勢（這三頁小公主說得多）；
   mom-hug（媽媽抱小獨角獸）、mom-carry（小公主坐在媽媽背上）算媽媽的姿勢。花叢露出彩虹尾巴（bush-tail）是道具 puBush。
   方向：小公主 peek／bow／gasp 朝右、squat 往右伸手；小獨角獸 cry、hop 朝左，walk 朝右；蝴蝶 point 正面頭朝左、fly 往左飛；
   小鳥 lead 往右飛、point 往右指；duo-run 往右跑；mom-carry 媽媽頭朝左、小公主往右揮手；mom-hug 媽媽在右、小獨角獸在左。
   背景：bg-garden 左前草地 x 5–28、右前草地 x 72–98（小路在中間 x 30–70）；bg-bushes 草地 y 45 以下；
   bg-purple-flowers 右邊大紫花花朵 x 77–91、頂 y 26；bg-big-tree 樹枝上的鳥窩 x 32–40、y 33–40，右上大片天空；
   bg-hill 小路從左下到右上、城堡窗口的王后在 x 12、y 38，彩虹在右上；bg-rainbow-dusk 城堡在 x 13–26、y 62–77。
   頁點蓋住畫面最上面 x 35–65、y 0–12。 */
StoryData.addBook('princess-unicorn', {
  color: '#F7A8C8',
  cover: { bg: 'bg-rainbow-top.jpg', actor: 'puPrincess', pose: 'lookup' },
  voices: {
    '小公主': { actor: 'puPrincess', color: '#F48CB4' },
    '小獨角獸': { actor: 'puBaby', color: '#8FD3F0' },
    '蝴蝶': { actor: 'puButterfly', color: '#FFD84D' },
    '小鳥': { actor: 'puBird', color: '#6FB8F0' },
    '獨角獸': { actor: 'puMom', color: '#C59BE8' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉，所以臉在上面、表情普通的放第一個
    puPrincess: {
      peek: { src: 'princess-peek.png' },
      bow: { src: 'princess-bow.png' },
      gasp: { src: 'princess-gasp.png' },
      squat: { src: 'princess-squat.png' },
      wipe: { src: 'duo-wipe.png' },                 // 小公主蹲著幫小獨角獸擦眼淚（兩個一起）
      lookup: { src: 'duo-lookup.png' },             // 並排抬頭往右上看
      run: { src: 'duo-run.png' }                    // 並排往右跑
    },
    puBaby: {
      walk: { src: 'baby-walk.png' },
      cry: { src: 'baby-cry.png' },                  // 坐著哭（比站著矮）
      hop: { src: 'baby-hop.png' }
    },
    puMom: {
      hug: { src: 'mom-hug.png' },                   // 媽媽抱小獨角獸
      carry: { src: 'mom-carry.png' }                // 小公主坐在媽媽背上
    },
    puButterfly: {
      point: { src: 'butterfly-point.png' },
      fly: { src: 'butterfly-fly.png' }
    },
    puBird: {
      lead: { src: 'bird-lead.png' },
      point: { src: 'bird-point.png' }
    },
    puBush: { tail: { src: 'bush-tail.png' } }
  },
  taps: {
    puPrincess: ['hop', 'hearts'],
    puBaby: ['hop', 'sparkle'],
    puMom: ['nod', 'hearts'],
    puButterfly: ['wiggle', 'sparkle'],
    puBird: ['hop', 'notes'],
    puBush: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 白天的城堡花園：小公主彎腰看花；右邊花叢後面露出彩虹色的小尾巴
      bg: 'bg-garden.jpg',
      actors: [
        { id: 'puPrincess', pose: 'peek', x: 20, y: 96, h: 52 },
        { id: 'puBush', pose: 'tail', x: 83, y: 94, h: 28, loop: 'still' }
      ],
      cues: [
        { l: 0, at: 2.6, id: 'puPrincess', anim: 'nod' },               // 「看花」
        { l: 0, at: 2.8, fx: 'sparkle', x: 8, y: 58 },
        { l: 1, id: 'puPrincess', anim: 'wiggle' },                     // 「咦」
        { l: 1, at: 1.0, id: 'puBush', anim: 'wiggle' },                // 「花叢後面」
        { l: 1, at: 2.2, fx: 'sparkle', x: 93, y: 74 },                 // 「彩虹色的小尾巴」
        { l: 1, at: 2.6, id: 'puBush', anim: 'wiggle' },
        { l: 2, id: 'puPrincess', x: 34, dur: 1.0 },                    // 「是誰在那裡呀？」
        { l: 2, at: 1.0, id: 'puPrincess', anim: 'nod' },
        { l: 2, at: 1.2, id: 'puBush', anim: 'wiggle' }
      ]
    },
    { // 2 花叢後面：小獨角獸縮著身子坐著哭；小公主蹲下來看她
      bg: 'bg-bushes.jpg',
      actors: [
        { id: 'puPrincess', pose: 'squat', x: 30, y: 94, h: 40 },
        { id: 'puBaby', pose: 'cry', x: 60, y: 92, h: 27 }
      ],
      cues: [
        { l: 0, at: 1.0, fx: 'sparkle', id: 'puBaby' },                // 「小獨角獸」
        { l: 0, at: 2.4, id: 'puBaby', anim: 'wiggle' },               // 「小聲地哭」
        { l: 1, id: 'puBaby', anim: 'wiggle' },                         // 「我找不到媽媽了」
        { l: 1, at: 1.2, fx: 'spout', id: 'puBaby' },
        { l: 2, at: 0.2, id: 'puBaby', anim: 'nod' },                  // 「我迷路了」
        { l: 3, id: 'puPrincess', anim: 'nod' },                        // 「不要怕，我幫妳」
        { l: 3, at: 0.8, id: 'puPrincess', x: 36, dur: 0.6 },
        { l: 3, at: 1.2, fx: 'hearts', x: 50, y: 60 }
      ]
    },
    { // 3 花叢旁邊：小公主拿手帕幫小獨角獸擦眼淚；家在彩虹下面，不知道路就問問看
      bg: 'bg-bushes.jpg',
      actors: [
        { id: 'puPrincess', pose: 'wipe', x: 48, y: 94, h: 46 }
      ],
      cues: [
        { l: 0, at: 1.2, fx: 'sparkle', x: 55, y: 66 },                // 「拿出手帕」
        { l: 0, at: 2.8, id: 'puPrincess', anim: 'wiggle' },           // 「擦眼淚」
        { l: 0, at: 3.4, fx: 'hearts', x: 58, y: 54 },
        { l: 1, at: 0.4, id: 'puPrincess', anim: 'nod' },              // 「妳家在哪裡呢？」
        { l: 2, at: 0.8, fx: 'sparkle', x: 80, y: 22 },                // 「彩虹下面」
        { l: 2, at: 2.6, id: 'puPrincess', anim: 'wiggle' },           // 「不知道怎麼走」
        { l: 3, id: 'puPrincess', anim: 'hop' },                        // 「問問看！」
        { l: 3, at: 1.2, fx: 'sparkle', x: 48, y: 44 }
      ]
    },
    { // 4 花園的另一邊：小公主帶小獨角獸走來，有禮貌地問蝴蝶；蝴蝶停在大紫花上，叫她們去問小鳥
      bg: 'bg-purple-flowers.jpg',
      actors: [
        { id: 'puPrincess', pose: 'bow', x: 22, y: 96, h: 50 },
        { id: 'puBaby', pose: 'walk', x: 4, y: 95, h: 22 },
        { id: 'puButterfly', pose: 'point', x: 84, y: 31, h: 22, loop: 'sway' }
      ],
      cues: [
        { l: 0, id: 'puPrincess', x: 40, dur: 1.2 },                   // 走過來
        { l: 0, id: 'puBaby', x: 22, dur: 1.4 },
        { l: 0, at: 1.6, id: 'puPrincess', anim: 'nod' },              // 「請問」
        { l: 1, id: 'puButterfly', anim: 'wiggle' },                    // 「我飛不高」
        { l: 1, at: 1.4, id: 'puButterfly', anim: 'wiggle' },          // 「看不到彩虹耶」
        { l: 2, id: 'puButterfly', anim: 'nod' },                       // 「去問小鳥吧」
        { l: 2, at: 1.3, fx: 'sparkle', x: 94, y: 12 },                // 「小鳥飛最高！」
        { l: 2, at: 1.6, id: 'puButterfly', anim: 'hop' },
        { l: 3, id: 'puPrincess', anim: 'nod' },                        // 「謝謝你，蝴蝶！」
        { l: 3, at: 0.4, id: 'puBaby', anim: 'hop' },
        { l: 3, at: 0.6, fx: 'hearts', x: 70, y: 30 }
      ]
    },
    { // 5 花園邊的大樹：小公主和小獨角獸在樹下抬頭問；小鳥從鳥窩旁飛到好高，用翅膀指著遠方
      bg: 'bg-big-tree.jpg',
      actors: [
        { id: 'puPrincess', pose: 'lookup', x: 38, y: 97, h: 52 },
        { id: 'puBird', pose: 'lead', x: 48, y: 36, h: 13, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 1.4, id: 'puPrincess', anim: 'nod' },              // 「請問」
        { l: 1, id: 'puBird', anim: 'hop' },                            // 「我飛上去看看！」
        { l: 1, at: 0.6, id: 'puBird', x: 62, y: 30, dur: 0.8 },
        { l: 2, at: 0.3, id: 'puBird', x: 74, y: 24, h: 11, dur: 1.4 }, // 「飛呀飛」
        { l: 2, at: 1.6, id: 'puBird', x: 84, y: 18, h: 9, dur: 1.4 },  // 「飛到好高、好高」
        { l: 2, at: 2.4, id: 'puPrincess', anim: 'nod' },
        { l: 3, id: 'puBird', pose: 'point', x: 82, y: 24, h: 14, anim: 'hop' },  // 「看到了！」
        { l: 3, at: 0.3, fx: 'sparkle', id: 'puBird' },
        { l: 3, at: 1.8, fx: 'sparkle', x: 95, y: 30 },                // 「小山那邊」
        { l: 3, at: 2.0, id: 'puPrincess', anim: 'hop' }
      ]
    },
    { // 6 城堡外的小山坡：王后在城堡窗口揮手；小鳥在前面帶路，小公主和小獨角獸跑上山坡，彩虹在坡頂後面
      bg: 'bg-hill.jpg',
      actors: [
        { id: 'puPrincess', pose: 'run', x: 27, y: 97, h: 44 },
        { id: 'puBird', pose: 'lead', x: 50, y: 44, h: 13, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 1.0, fx: 'hearts', x: 12, y: 36 },                 // 「跟媽媽說好」
        { l: 0, at: 2.0, id: 'puPrincess', anim: 'nod' },              // 「再出發」
        { l: 1, id: 'puBird', x: 64, y: 38, dur: 1.6 },                // 「小鳥在前面帶路」
        { l: 1, at: 0.4, fx: 'notes', id: 'puBird' },
        { l: 2, at: 0.2, id: 'puPrincess', x: 52, y: 95, h: 40, dur: 2.4 },  // 「跟著跑」
        { l: 2, at: 0.6, id: 'puBird', x: 76, y: 34, dur: 2.0 },
        { l: 3, id: 'puPrincess', anim: 'hop' },                        // 「快到了，加油！」
        { l: 3, at: 0.2, id: 'puPrincess', x: 60, y: 92, h: 38, dur: 1.2 },
        { l: 4, at: 0.1, fx: 'sparkle', x: 80, y: 18 },                // 「是彩虹！」
        { l: 4, at: 1.2, id: 'puPrincess', anim: 'hop' },              // 「我家就在那裡！」
        { l: 4, at: 1.4, fx: 'sparkle', x: 92, y: 28 }
      ]
    },
    { // 7 坡頂的大彩虹下：媽媽跑過來，小獨角獸撲進媽媽懷裡；小公主驚喜地摀著嘴，認出是那隻獨角獸
      bg: 'bg-rainbow-top.jpg',
      actors: [
        { id: 'puPrincess', pose: 'gasp', x: 22, y: 96, h: 50 },
        { id: 'puBaby', pose: 'walk', x: 50, y: 95, h: 22 },
        { id: 'puMom', pose: 'hug', x: 64, y: 96, h: 58, hidden: true }
      ],
      cues: [
        { l: 0, id: 'puBaby', anim: 'hop' },                            // 「寶貝，妳在這裡！」
        { l: 0, at: 0.6, id: 'puBaby', x: 56, dur: 0.8 },
        { l: 1, id: 'puBaby', hide: true },                             // 「媽媽！」
        { l: 1, id: 'puMom', show: true, anim: 'hop' },
        { l: 1, at: 0.2, fx: 'hearts', x: 58, y: 50 },
        { l: 2, id: 'puPrincess', anim: 'hop' },                        // 「是妳！」
        { l: 2, at: 0.2, fx: 'sparkle', id: 'puPrincess' },
        { l: 2, at: 2.0, fx: 'sparkle', x: 50, y: 22 },                // 「送小星星」
        { l: 3, id: 'puMom', anim: 'nod' },                             // 「謝謝妳幫助我的孩子」
        { l: 3, at: 1.4, fx: 'hearts', x: 40, y: 50 },
        { l: 3, at: 2.2, id: 'puMom', anim: 'nod' }
      ]
    },
    { // 8 傍晚的彩虹下：小公主坐在媽媽背上，小獨角獸開心地跳；蝴蝶和小鳥飛過來圍著她們；最後對聽故事的小孩說
      bg: 'bg-rainbow-dusk.jpg',
      actors: [
        { id: 'puMom', pose: 'carry', x: 50, y: 96, h: 50 },
        { id: 'puBaby', pose: 'hop', x: 82, y: 90, h: 26 },
        { id: 'puButterfly', pose: 'fly', x: 112, y: 34, h: 14, loop: 'float' },
        { id: 'puBird', pose: 'lead', x: -12, y: 30, h: 13, loop: 'float' }
      ],
      cues: [
        { l: 0, id: 'puBaby', anim: 'hop' },                            // 「謝謝妳，小公主！」
        { l: 0, at: 0.4, id: 'puButterfly', x: 74, y: 36, dur: 2.0 },
        { l: 0, at: 0.6, id: 'puBird', x: 26, y: 30, dur: 2.0 },
        { l: 0, at: 2.0, id: 'puBaby', anim: 'hop' },                  // 「好朋友！」
        { l: 0, at: 2.2, fx: 'hearts', id: 'puBaby' },
        { l: 1, id: 'puMom', anim: 'nod' },                             // 「上來吧，我帶妳回家」
        { l: 1, at: 1.2, fx: 'hearts', x: 50, y: 40 },
        { l: 2, at: 1.4, id: 'puBaby', anim: 'nod' },                  // 「先站著不要亂跑」
        { l: 3, at: 0.6, fx: 'sparkle', x: 20, y: 62 },                // 「請警察或店員幫忙」
        { l: 4, id: 'puButterfly', anim: 'wiggle' },                    // 「你也幫助過別人嗎？」
        { l: 4, at: 0.3, id: 'puBird', anim: 'hop' },
        { l: 4, at: 0.6, fx: 'hearts', x: 50, y: 40 }
      ]
    }
  ]
});
