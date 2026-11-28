/* 阿拉丁和神燈：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 aladdin-script.js。
   圖是畫成「阿迪」（提示詞避開原名），故事裡一律叫阿拉丁。燈精靈是淡金黃色皮膚、坐在金色雲朵上（不是藍色）。
   合在一起的圖：aladdin-mom-bucket（一起提水桶）、mom-hug（媽媽抱阿拉丁）算媽媽的姿勢（alMom bucket／hug，那兩句是媽媽說）；
   carpet-ride（兩人坐飛毯往右飛）算阿拉丁的姿勢（alAladdin ride）；carpet-sneak（往左偷偷飛、公主噓）算公主的姿勢（alPrincess sneak）；
   carpet-kids（兩個小孩坐飛毯）算飛毯的姿勢（alCarpet kids）；crowd-water（媽媽、公主和城裡的人排隊拿水）是 alCrowd。
   燈精靈 hello 連著地上的舊油燈；阿拉丁手上有燈（lamp／reach／wish／rub／happylamp）時燈精靈不要用 hello，免得畫面上有兩盞燈。
   方向：阿拉丁 run 往右跑、curious 往左上看、torch 往右看、catch 往左跑（頭巾在左上）、happylamp 往右上看；
   魔法師 coin 往右下遞金幣、point 往右下指、peek 趴著往左下伸手、disguise 往右推車、lamp 燈舉在左上、count 背影（燈在左手）、shock 往右看；
   燈精靈 magic 往右揮、blow 往右吹；公主 scarf 頭巾飛在右上、thanks 往左笑、dream 往右上看；金子 fly 往右飛；排隊的人往左走。
   沒有單獨的媽媽（只有拿著燈的 give），也沒有單獨的燈，所以第 1 頁媽媽要等提水桶那張才出來、第 14 頁搶回來的燈看不到。 */
StoryData.addBook('aladdin', {
  color: '#F2B84B',
  cover: { bg: 'bg-cave-gold.jpg', actor: 'alAladdin', pose: 'happylamp' },
  voices: {
    '阿拉丁': { actor: 'alAladdin', color: '#F07C6E' },
    '媽媽': { actor: 'alMom', color: '#8DCB7A' },
    '魔法師': { actor: 'alMagician', color: '#B48BE0' },
    '燈精靈': { actor: 'alGenie', color: '#F7B84A' },
    '公主': { actor: 'alPrincess', color: '#F7A6C8' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉，所以臉在上面、窄窄站著的放第一個
    alAladdin: {
      curious: { src: 'aladdin-curious.png' },
      run: { src: 'aladdin-run.png' },
      torch: { src: 'aladdin-torch.png' },              // 坐著拿火把
      wow: { src: 'aladdin-wow.png' },
      lamp: { src: 'aladdin-lamp.png' },
      reach: { src: 'aladdin-reach.png' },
      sad: { src: 'aladdin-sad.png' },                  // 坐著抱膝，燈在腳邊
      rub: { src: 'aladdin-rub.png' },                  // 坐著擦燈，燈嘴冒金煙
      wish: { src: 'aladdin-wish.png' },
      catch: { src: 'aladdin-catch.png' },
      happylamp: { src: 'aladdin-happy-lamp.png' },     // 燈擦亮了（第 16 頁）
      ride: { src: 'carpet-ride.png' }                  // 跟公主坐飛毯往右飛
    },
    alMom: {
      give: { src: 'mom-give-lamp.png' },
      bucket: { src: 'aladdin-mom-bucket.png' },        // 阿拉丁（左）和媽媽一起提水桶
      hug: { src: 'mom-hug.png' }                       // 媽媽（左）抱著阿拉丁
    },
    alMagician: {
      coin: { src: 'magician-coin.png' },
      point: { src: 'magician-point.png' },
      peek: { src: 'magician-peek-down.png' },
      disguise: { src: 'magician-disguise.png' },       // 假鬍子＋推一車新油燈
      lamp: { src: 'magician-lamp.png' },
      count: { src: 'magician-count.png' },
      shock: { src: 'magician-shock.png' },
      spin: { src: 'magician-spin.png' },
      sand: { src: 'magician-sand.png' }
    },
    alGenie: {
      hello: { src: 'genie-hello.png' },                // 下面連著地上的舊油燈
      clap: { src: 'genie-clap.png' },
      magic: { src: 'genie-magic.png' },
      sad: { src: 'genie-sad.png' },
      blow: { src: 'genie-blow.png' }
    },
    alPrincess: {
      dream: { src: 'princess-dream.png' },
      scarf: { src: 'princess-scarf.png' },
      thanks: { src: 'princess-thanks.png' },
      sneak: { src: 'carpet-sneak.png' }                // 跟阿拉丁坐飛毯往左飛
    },
    alCarpet: {
      fly: { src: 'carpet.png' },
      kids: { src: 'carpet-kids.png' }
    },
    alGold: {
      pile: { src: 'gold-bags.png' },
      fly: { src: 'gold-bags-fly.png' }                 // 四袋排一排（很扁）
    },
    alCrowd: { water: { src: 'crowd-water.png' } }
  },
  taps: {
    alAladdin: ['hop', 'hearts'],
    alMom: ['nod', 'hearts'],
    alMagician: ['wiggle', 'puff'],
    alGenie: ['hop', 'sparkle'],
    alPrincess: ['hop', 'hearts'],
    alCarpet: ['wiggle', 'sparkle'],
    alGold: ['wiggle', 'sparkle'],
    alCrowd: ['hop', 'hearts']
  },
  pages: [
    { // 1 沙漠旁的小城（早上）：阿拉丁跑過來，幫媽媽一起提很重的水桶
      bg: 'bg-town-well.jpg',
      actors: [
        { id: 'alAladdin', pose: 'run', x: -15, y: 96, h: 42 },
        { id: 'alMom', pose: 'bucket', x: 56, y: 97, h: 48, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.0, fx: 'sparkle', x: 38, y: 32 },               // 「沙漠旁邊」
        { l: 0, at: 2.3, fx: 'sparkle', x: 66, y: 38 },               // 「小城」
        { l: 1, at: 0.2, id: 'alAladdin', x: 30, dur: 1.6 },           // 「城裡住著一個男孩」
        { l: 1, at: 1.9, id: 'alAladdin', anim: 'hop' },               // 「阿拉丁」
        { l: 2, at: 1.8, fx: 'sparkle', x: 92, y: 52 },               // 「媽媽每天要走好遠」（井邊排隊的人）
        { l: 2, at: 3.5, fx: 'sparkle', x: 79, y: 52 },               // 「提水」
        { l: 3, id: 'alAladdin', x: 47, dur: 0.7 },                    // 「媽媽，我來幫妳提！」
        { l: 3, at: 0.8, id: 'alAladdin', hide: true },
        { l: 3, at: 0.8, id: 'alMom', show: true, anim: 'hop' },
        { l: 4, id: 'alMom', anim: 'nod' },                            // 「謝謝你，阿拉丁」
        { l: 4, at: 2.3, fx: 'hearts', id: 'alMom' }                   // 「你真貼心」
      ]
    },
    { // 2 熱鬧的市場：穿紫色斗篷的魔法師走進來，彎腰拿金幣給阿拉丁；阿拉丁抬頭好奇
      bg: 'bg-market.jpg',
      actors: [
        { id: 'alAladdin', pose: 'curious', x: 66, y: 96, h: 44 },
        { id: 'alMagician', pose: 'coin', x: -20, y: 96, h: 54 }
      ],
      cues: [
        { l: 0, at: 1.1, id: 'alMagician', x: 38, dur: 2.2 },         // 「市場來了一個穿紫色斗篷的人」
        { l: 1, at: 0.6, id: 'alMagician', anim: 'wiggle' },          // 「壞心的魔法師」
        { l: 2, id: 'alMagician', anim: 'nod' },                       // 「小朋友，幫我一個忙」
        { l: 2, at: 2.5, fx: 'sparkle', x: 51, y: 80 },               // 「一枚金幣」
        { l: 3, id: 'alAladdin', anim: 'nod' },                        // 「好呀，要幫什麼忙呢？」
        { l: 4, id: 'alMagician', anim: 'nod' },                       // 「跟我去沙漠」
        { l: 4, at: 1.3, id: 'alAladdin', anim: 'hop' }
      ]
    },
    { // 3 沙漠裡的石頭山：魔法師蹲著指洞口，阿拉丁拿著火把坐在洞口邊
      bg: 'bg-rock-hill.jpg',
      actors: [
        { id: 'alMagician', pose: 'coin', x: -25, y: 96, h: 54 },
        { id: 'alAladdin', pose: 'run', x: -10, y: 96, h: 42 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'alAladdin', x: 66, dur: 2.8 },          // 「他們走呀走」
        { l: 0, at: 0.4, id: 'alMagician', x: 24, y: 90, h: 50, dur: 2.6 },
        { l: 0, at: 2.8, fx: 'sparkle', x: 45, y: 62 },               // 「山洞前」
        { l: 1, id: 'alMagician', pose: 'point', y: 86, h: 38, anim: 'nod' },  // 「洞口好小，我進不去」（指著洞口）
        { l: 2, at: 1.2, id: 'alMagician', anim: 'wiggle' },          // 「舊油燈」
        { l: 3, id: 'alAladdin', pose: 'torch', flip: true, x: 60, y: 92, h: 34, anim: 'nod' }  // 「好，我去！」
      ]
    },
    { // 4 山洞裡滿地寶石：阿拉丁捂著臉好驚訝，一顆也沒拿；在大石頭旁找到舊油燈
      bg: 'bg-cave.jpg',
      actors: [
        { id: 'alAladdin', pose: 'wow', x: 36, y: 95, h: 46 }
      ],
      cues: [
        { l: 0, at: 1.0, id: 'alAladdin', anim: 'hop' },               // 「山洞裡好亮」
        { l: 0, at: 2.3, fx: 'sparkle', x: 18, y: 56 },               // 「寶石」
        { l: 1, fx: 'sparkle', x: 19, y: 54 },                         // 「紅色」
        { l: 1, at: 0.9, fx: 'sparkle', x: 15, y: 40 },               // 「綠色」
        { l: 1, at: 1.6, fx: 'sparkle', x: 72, y: 26 },               // 「藍色」
        { l: 1, at: 2.4, fx: 'sparkle', x: 52, y: 58 },               // 「亮晶晶」
        { l: 2, id: 'alAladdin', anim: 'hop' },                        // 「哇！好美！」
        { l: 2, at: 1.6, id: 'alAladdin', anim: 'wiggle' },           // 「可是，我要找的是舊油燈」
        { l: 3, at: 0.3, id: 'alAladdin', x: 60, dur: 1.3 },          // 「在石頭後面」
        { l: 3, at: 1.8, id: 'alAladdin', pose: 'lamp', anim: 'hop' }, // 「找到了舊油燈」
        { l: 3, at: 2.0, fx: 'sparkle', id: 'alAladdin' }
      ]
    },
    { // 5 從洞底往上看：阿拉丁一手抱燈一手往上伸，魔法師趴在洞口伸手要燈；咚！洞口被堵住
      bg: 'bg-cave-up.jpg',
      actors: [
        { id: 'alAladdin', pose: 'reach', x: 34, y: 97, h: 52 },
        { id: 'alMagician', pose: 'peek', x: 52, y: 50, h: 34 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'alAladdin', anim: 'hop' },               // 「我找到了！」
        { l: 1, id: 'alMagician', anim: 'wiggle' },                    // 「先把燈給我！」
        { l: 2, id: 'alAladdin', anim: 'wiggle' },                     // 「先拉我上去」
        { l: 3, id: 'alMagician', anim: 'hop' },                       // 「哼！」
        { l: 4, id: 'alMagician', hide: true },                        // 「咚！」
        { l: 4, fx: 'puff', x: 30, y: 28 },
        { l: 4, at: 0.1, tint: 'night' },
        { l: 4, at: 0.2, id: 'alAladdin', anim: 'wiggle' }            // 背景的大石頭搬不動，只能變暗（沒有「洞口堵住」的圖）
      ]
    },
    { // 6 山洞變暗了：阿拉丁坐著抱膝想哭；用袖子擦燈，冒出一團金色的煙
      bg: 'bg-cave-dark.jpg',
      actors: [
        { id: 'alAladdin', pose: 'sad', x: 50, y: 93, h: 36 }
      ],
      cues: [
        { l: 0, at: 2.9, id: 'alAladdin', anim: 'wiggle' },           // 「有一點害怕」
        { l: 1, at: 1.6, id: 'alAladdin', anim: 'nod' },               // 「我好想回家」
        { l: 2, at: 1.0, id: 'alAladdin', pose: 'rub', h: 42 },        // 「擦一擦舊油燈」
        { l: 2, at: 1.3, id: 'alAladdin', anim: 'wiggle' },
        { l: 3, fx: 'sparkle', x: 42, y: 60 },                         // 「咻！」
        { l: 3, at: 0.2, id: 'alAladdin', anim: 'hop' },
        { l: 3, at: 1.2, fx: 'sparkle', x: 38, y: 48 },               // 「一團金色的煙」
        { l: 3, at: 2.6, fx: 'sparkle', x: 46, y: 40 }                // 「從燈裡冒出來」
      ]
    },
    { // 7 金光照亮的山洞：燈精靈從地上的燈裡飄出來；阿拉丁瞪大眼睛，拿起燈許第一個願望；一、二、三！
      bg: 'bg-cave-gold.jpg',
      actors: [
        { id: 'alAladdin', pose: 'wow', x: 28, y: 95, h: 46 },
        { id: 'alGenie', pose: 'hello', x: 64, y: 94, h: 70 }
      ],
      cues: [
        { at: 0.2, fx: 'sparkle', id: 'alGenie' },
        { l: 0, at: 1.2, id: 'alGenie', anim: 'nod' },                 // 「我是燈精靈」
        { l: 1, at: 1.8, fx: 'sparkle', x: 64, y: 30 },               // 「三個願望」
        { l: 2, id: 'alAladdin', anim: 'hop' },                        // 「三個願望？」
        { l: 2, at: 1.0, id: 'alAladdin', anim: 'hop' },              // 「真的嗎？」
        { l: 3, id: 'alAladdin', pose: 'wish' },                       // 「第一個願望」：把燈拿起來
        { l: 3, id: 'alGenie', pose: 'clap', y: 82, h: 50, loop: 'float' },
        { l: 3, at: 1.6, fx: 'hearts', id: 'alAladdin' },             // 「找媽媽」
        { l: 4, id: 'alGenie', pose: 'magic', flip: true, h: 46, anim: 'hop' },  // 「沒問題！」往阿拉丁揮
        { l: 4, at: 2.1, fx: 'sparkle', id: 'alAladdin' },            // 「一」
        { l: 4, at: 2.7, fx: 'sparkle', x: 20, y: 60 },               // 「二」
        { l: 4, at: 3.3, fx: 'sparkle', x: 34, y: 66 },               // 「三！」
        { l: 4, at: 3.4, id: 'alAladdin', hide: true }
      ]
    },
    { // 8 傍晚的家門口：阿拉丁一眨眼回來了，媽媽衝出來緊緊抱住他；他把神燈拿進屋裡放好
      bg: 'bg-home-dusk.jpg',
      actors: [
        { id: 'alAladdin', pose: 'lamp', x: 50, y: 95, h: 44, hidden: true },
        { id: 'alMom', pose: 'hug', x: 50, y: 96, h: 52, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.4, fx: 'sparkle', x: 50, y: 72 },               // 「一眨眼」
        { l: 0, at: 0.5, id: 'alAladdin', show: true, anim: 'hop' },
        { l: 0, at: 2.2, id: 'alAladdin', anim: 'nod' },               // 「回到了家門口」
        { l: 1, id: 'alAladdin', hide: true },                         // 「阿拉丁！你去哪裡了？」
        { l: 1, id: 'alMom', show: true, anim: 'hop' },
        { l: 1, at: 2.4, id: 'alMom', anim: 'wiggle' },               // 「媽媽好擔心！」
        { l: 2, at: 0.8, id: 'alMom', anim: 'nod' },                   // 「對不起」
        { l: 2, at: 2.4, fx: 'hearts', id: 'alMom' },
        { l: 3, id: 'alMom', hide: true },                             // 「把神燈，放在家裡的架子上」
        { l: 3, id: 'alAladdin', show: true },
        { l: 3, at: 0.4, id: 'alAladdin', x: 52, y: 70, h: 30, dur: 1.6 },
        { l: 3, at: 2.2, id: 'alAladdin', hide: true },
        { l: 3, at: 2.4, fx: 'sparkle', x: 52, y: 50 }
      ]
    },
    { // 9 起風的市場：公主的頭巾被吹走，阿拉丁跳起來抓住，交還給她
      bg: 'bg-market-wind.jpg',
      actors: [
        { id: 'alPrincess', pose: 'thanks', x: 24, y: 95, h: 48 },
        { id: 'alAladdin', pose: 'catch', x: 118, y: 97, h: 52, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.0, id: 'alPrincess', anim: 'hop' },              // 「公主」
        { l: 0, at: 2.1, fx: 'sparkle', x: 12, y: 48 },               // 「買水果」
        { l: 1, fx: 'puff', x: 10, y: 30 },                            // 「一陣風吹來」
        { l: 1, at: 1.7, id: 'alPrincess', pose: 'scarf', h: 50, anim: 'wiggle' },  // 「頭巾飛走了！」
        { l: 2, id: 'alAladdin', show: true, x: 40, dur: 1.2 },        // 「阿拉丁跳起來」：手上的頭巾剛好蓋住公主那張飛走的頭巾
        { l: 2, at: 1.0, id: 'alAladdin', anim: 'hop' },
        { l: 2, at: 1.6, fx: 'sparkle', x: 36, y: 48 },               // 「抓住頭巾」
        { l: 3, id: 'alPrincess', pose: 'thanks', flip: true, h: 48 }, // 「謝謝你！」拿回頭巾
        { l: 3, id: 'alAladdin', pose: 'curious', x: 60, y: 96, h: 44 },
        { l: 3, at: 0.3, id: 'alPrincess', anim: 'hop' },
        { l: 4, id: 'alAladdin', anim: 'nod' },                        // 「我叫阿拉丁」
        { l: 4, at: 1.2, fx: 'hearts', x: 44, y: 44 }
      ]
    },
    { // 10 公主許願想飛；同一天阿拉丁在家擦神燈，燈精靈一揮手，飛毯來了
      bg: 'bg-home-inside.jpg',
      actors: [
        { id: 'alPrincess', pose: 'dream', x: 26, y: 95, h: 50 },
        { id: 'alAladdin', pose: 'lamp', x: 24, y: 95, h: 44, hidden: true },
        { id: 'alGenie', pose: 'clap', x: 76, y: 74, h: 46, hidden: true, loop: 'float' },
        { id: 'alCarpet', pose: 'fly', x: 50, y: 58, h: 24, hidden: true, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 1.9, fx: 'sparkle', x: 28, y: 22 },               // 「像小鳥一樣」（窗外）
        { l: 0, at: 2.9, id: 'alPrincess', anim: 'hop' },              // 「飛上天」
        { l: 1, id: 'alPrincess', hide: true },                        // 「那天」
        { l: 1, at: 0.6, id: 'alAladdin', show: true },
        { l: 1, at: 1.4, id: 'alAladdin', anim: 'hop' },               // 「拿出神燈」
        { l: 1, at: 2.2, id: 'alAladdin', pose: 'rub', h: 40 },        // 「擦一擦」
        { l: 1, at: 2.6, fx: 'sparkle', x: 18, y: 58 },
        { l: 1, at: 2.8, id: 'alGenie', show: true },
        { l: 2, id: 'alAladdin', pose: 'wish', h: 44, anim: 'hop' },   // 「第二個願望」
        { l: 3, id: 'alGenie', pose: 'magic', flip: true, h: 42, anim: 'hop' },  // 「沒問題！咻」
        { l: 3, at: 1.8, id: 'alCarpet', show: true },                 // 「飛毯來了！」
        { l: 3, at: 1.9, fx: 'sparkle', id: 'alCarpet' }
      ]
    },
    { // 11 黃昏的城市上空：兩人坐飛毯飛過屋頂、高塔；公主往下看好開心，阿拉丁指著城外提水的人
      bg: 'bg-city-sky.jpg',
      actors: [
        { id: 'alAladdin', pose: 'ride', x: -20, y: 58, h: 34, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'alAladdin', x: 26, y: 54, dur: 2.6 },   // 「坐上紅色的飛毯」
        { l: 1, id: 'alAladdin', x: 35, y: 52, dur: 1.0 },            // 「飛過屋頂」
        { l: 1, at: 1.0, id: 'alAladdin', x: 46, y: 50, dur: 1.1 },   // 「飛過高塔」
        { l: 1, at: 2.2, id: 'alAladdin', x: 58, y: 55, dur: 1.0 },   // 「飛過沙漠」
        { l: 2, at: 0.3, fx: 'sparkle', x: 28, y: 72 },               // 「好高喔！房子好小」
        { l: 2, at: 2.3, fx: 'hearts', x: 50, y: 30 },                // 「好可愛！」
        { l: 3, at: 1.0, fx: 'sparkle', x: 88, y: 88 },               // 「大家要走好遠」
        { l: 3, at: 2.4, fx: 'sparkle', x: 82, y: 82 }                // 「去提水」
      ]
    },
    { // 12 阿拉丁家門口（白天）：魔法師假扮成賣燈的老伯伯推車叫賣；媽媽拿舊神燈換新燈；魔法師得意大笑
      bg: 'bg-home-day.jpg',
      actors: [
        { id: 'alMom', pose: 'give', x: 38, y: 93, h: 50, hidden: true },
        { id: 'alMagician', pose: 'disguise', flip: true, x: 125, y: 95, h: 54 }
      ],
      cues: [
        { l: 0, at: 1.0, id: 'alMagician', x: 76, dur: 3.0 },         // 「壞心的魔法師回來了」
        { l: 1, at: 1.2, id: 'alMagician', anim: 'nod' },             // 「賣燈的老伯伯」
        { l: 2, id: 'alMagician', anim: 'hop' },                       // 「舊燈換新燈！」
        { l: 2, at: 1.5, id: 'alMagician', anim: 'hop' },
        { l: 3, id: 'alMom', show: true, anim: 'hop' },               // 「真好！」
        { l: 3, at: 1.7, fx: 'sparkle', id: 'alMom' },                // 「這盞舊燈」
        { l: 4, id: 'alMom', hide: true },                             // 「嘿嘿，神燈是我的了！」
        { l: 4, id: 'alMagician', pose: 'lamp', flip: false, x: 66, y: 94, h: 60, anim: 'hop' },
        { l: 4, at: 0.8, fx: 'sparkle', x: 56, y: 40 }
      ]
    },
    { // 13 城外沙丘：魔法師舉著神燈，燈精靈垂頭喪氣地出來；一袋一袋金子飛到魔法師腳邊
      bg: 'bg-dune.jpg',
      actors: [
        { id: 'alMagician', pose: 'lamp', flip: true, x: 34, y: 95, h: 60 },
        { id: 'alGenie', pose: 'sad', x: 72, y: 80, h: 46, hidden: true, loop: 'float' },
        { id: 'alGold', pose: 'fly', x: -30, y: 30, h: 10, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.7, id: 'alMagician', anim: 'wiggle' },          // 「擦一擦神燈」
        { l: 0, at: 2.1, id: 'alGenie', show: true },                  // 「燈精靈又出來了」
        { l: 0, at: 2.2, fx: 'sparkle', id: 'alGenie' },
        { l: 1, id: 'alMagician', anim: 'hop' },                       // 「燈精靈，把城裡的金子」
        { l: 1, at: 1.4, fx: 'sparkle', x: 18, y: 44 },
        { l: 2, id: 'alGenie', anim: 'nod' },                          // 「唉」
        { l: 3, at: 0.3, id: 'alGold', show: true, x: 40, y: 72, h: 12, dur: 1.7 },  // 「好多袋金子，飛到」
        { l: 3, at: 2.0, id: 'alGold', pose: 'pile', x: 54, y: 97, h: 24, anim: 'hop' },  // 「魔法師的腳邊」
        { l: 3, at: 2.2, fx: 'sparkle', id: 'alGold' },
        { l: 3, at: 2.4, id: 'alMagician', anim: 'hop' }
      ]
    },
    { // 14 同一片沙丘：魔法師背對我們蹲著數金子；阿拉丁和公主坐飛毯從後面悄悄飛過來，一把拿回神燈
      bg: 'bg-dune.jpg',
      actors: [
        { id: 'alGold', pose: 'pile', x: 12, y: 97, h: 24 },
        { id: 'alMagician', pose: 'count', flip: true, x: 36, y: 95, h: 44 },
        { id: 'alPrincess', pose: 'sneak', x: 125, y: 46, h: 34, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.4, fx: 'sparkle', id: 'alGold' },               // 「金子飛出城了！」
        { l: 0, at: 2.4, id: 'alPrincess', x: 88, y: 42, dur: 1.6 },  // 「坐飛毯去追」
        { l: 2, at: 0.3, id: 'alPrincess', x: 62, y: 81, dur: 2.6 },  // 「飛毯輕輕地飛，飛到魔法師的後面」
        { l: 2, at: 1.6, id: 'alMagician', anim: 'nod' },
        { l: 3, at: 0.9, id: 'alPrincess', anim: 'hop' },              // 「一伸手」
        { l: 3, at: 1.2, id: 'alMagician', pose: 'shock', flip: false, x: 34, h: 56 },  // 「就把神燈拿回來了！」
        { l: 3, at: 1.3, fx: 'sparkle', x: 54, y: 56 },
        { l: 3, at: 1.5, id: 'alPrincess', x: 72, y: 76, dur: 1.0 },  // 拿到就往後飛開
        { l: 4, id: 'alMagician', anim: 'wiggle' },                    // 「哎呀！我的神燈！」
        { l: 4, at: 0.9, id: 'alMagician', anim: 'hop' }
      ]
    },
    { // 15 燈精靈雙手叉腰吹一口氣，魔法師像陀螺一樣轉著飛走；掉進好遠的大沙堆，一點也沒受傷；金子飛回城裡
      bg: 'bg-sandpile.jpg',
      actors: [
        { id: 'alMagician', pose: 'shock', x: 46, y: 96, h: 56 },
        { id: 'alGenie', pose: 'blow', flip: true, x: 84, y: 86, h: 48, loop: 'float' },
        { id: 'alGold', pose: 'fly', x: -30, y: 22, h: 9, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'alMagician', anim: 'wiggle' },          // 「這次不算願望！」
        { l: 0, at: 1.5, id: 'alGenie', anim: 'hop' },                 // 「魔法師，回沙漠去吧！」
        { l: 1, id: 'alMagician', pose: 'spin', h: 48 },               // 「呼呼！」
        { l: 1, at: 0.2, id: 'alMagician', x: 22, y: 44, h: 36, dur: 1.4, anim: 'spin' },
        { l: 1, at: 1.0, fx: 'sparkle', x: 60, y: 60 },               // 「一陣風」
        { l: 1, at: 1.7, id: 'alMagician', x: -20, y: 18, h: 30, dur: 1.2, anim: 'spin' },  // 「把魔法師吹回了沙漠」
        { l: 1, at: 3.0, id: 'alMagician', hide: true },
        { l: 2, id: 'alGenie', hide: true },                           // （好遠好遠的沙漠中間）
        { l: 2, id: 'alMagician', x: 40, y: 22, h: 34, dur: 0.01 },
        { l: 2, at: 0.1, id: 'alMagician', show: true, anim: 'spin' }, // 「他掉進」
        { l: 2, at: 0.2, id: 'alMagician', x: 40, y: 61, h: 40, dur: 0.9 },
        { l: 2, at: 1.2, id: 'alMagician', pose: 'sand', anim: 'hop' },  // 「很軟的沙堆裡」
        { l: 2, at: 1.3, fx: 'sparkle', x: 40, y: 44 },
        { l: 2, at: 2.6, id: 'alMagician', anim: 'nod' },              // 「沒有受傷」
        { l: 3, at: 0.9, id: 'alMagician', anim: 'nod' },              // 「我再也不騙人了」
        { l: 4, at: 0.2, id: 'alGold', show: true },                   // 「那些金子，也都飛回了城裡」
        { l: 4, at: 0.2, id: 'alGold', x: 130, y: 14, dur: 2.4 }
      ]
    },
    { // 16 城中央的廣場（傍晚）：阿拉丁許最後一個願望——城裡的一口井；大家排隊裝水，小朋友坐飛毯
      bg: 'bg-square-well.jpg',
      actors: [
        { id: 'alAladdin', pose: 'happylamp', x: 15, y: 97, h: 46 },
        { id: 'alGenie', pose: 'clap', x: 30, y: 58, h: 36, loop: 'float' },
        { id: 'alCrowd', pose: 'water', x: 125, y: 97, h: 30 },
        { id: 'alCarpet', pose: 'kids', x: -20, y: 38, h: 22, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 1.0, id: 'alGenie', anim: 'nod' },                 // 「你剩下最後一個願望」
        { l: 1, at: 1.6, id: 'alAladdin', anim: 'nod' },               // 「每天都要走好遠去提水」
        { l: 2, id: 'alAladdin', anim: 'hop' },                        // 「最後一個願望」
        { l: 2, at: 1.0, id: 'alGenie', pose: 'magic', h: 34 },        // 「在城裡變出一口井！」
        { l: 2, at: 1.8, fx: 'sparkle', x: 46, y: 50 },
        { l: 2, at: 2.1, fx: 'sparkle', x: 56, y: 40 },
        { l: 2, at: 2.4, fx: 'sparkle', x: 51, y: 62 },
        { l: 3, id: 'alGenie', pose: 'clap', h: 36, anim: 'hop' },     // 「這是我聽過最好的願望！」
        { l: 3, at: 1.4, fx: 'hearts', id: 'alGenie' },
        { l: 4, id: 'alCrowd', x: 80, dur: 2.2 },                      // 「從此，城裡的大家」
        { l: 4, at: 0.5, id: 'alCarpet', x: 76, y: 38, dur: 3.0 },
        { l: 4, at: 2.4, id: 'alCrowd', anim: 'hop' },                 // 「每天都有清水喝」
        { l: 4, at: 2.6, fx: 'sparkle', x: 51, y: 44 },
        { l: 4, at: 2.8, fx: 'hearts', id: 'alAladdin' }
      ]
    }
  ]
});
