/* 掃地機器人和煤球：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 ai-vacuum-script.js。
   AI 系列（認識 AI 第五批）。角色跟《哪一張是AI畫的？》《小圓認識貓咪》同一組（大小、位置照 ai-picture.js），但圖檔都是這本自己的。
   角色 id 一律 vc 開頭：小葵（vcKiki）、小圓（vcDot）、媽媽（vcMom）、黑貓煤球（vcPepper）、掃地機器人（vcVac）。
   客廳 bg-living（p1–4、6–8）：矮木桌 x 4–30、桌面 y 48（小圓除了 p5 都站在桌上 x 17、y 49）；積木盒 x 30–43、y 53–63；
   粉藍圓地毯 x 9–88、y 69–97；右邊沙發 x 55–88、沙發腳 y 63（左腳 x 59、右腳 x 85）；最右邊開著的房門 x 88–96。
   玄關 bg-entry（p5）：左邊三分之二是木頭地板，台階邊從 (59, 66) 斜到 (72, 92)，右邊低一階是磁磚地和鞋子。
   大小：小葵站著 h 50、媽媽 h 64（蹲著用 k 縮）、小圓 h 28（在地板上 26）、煤球 h 24、掃地機器人 h 11（扁扁的、只到小葵腳踝）。
   散在地上的積木 blocks-scatter 拆成兩張（_tts/art/_work/shots/ai-vacuum/make_blocks.py 產生，重轉後要重跑）：
   blocks-rest（藍黃綠五塊）＋ block-pink（粉紅那塊），p6 粉紅那塊被吸走、媽媽從灰塵盒拿出來；p7 小葵收好，p8 地上沒有積木。
   媽媽的兩張都連著掃地機器人（place-vacuum 雙手放下、dustbin 已關機），所以 p1 機器人在媽媽手裡、p6 媽媽出現時單獨的機器人收起來。
   方向：vacuum-go、suck 車頭朝左；bump、edge 車頭朝右（往右開時 go 要 flip、往左撞時 bump 要 flip）；
   kiki-lie-look、squint 朝右；nervous、tidy-blocks、yell-point 朝左；think、clap、roll-laugh 正面；
   mom-place-vacuum、dustbin 朝左；pepper-follow、jump 朝左；pepper-sleep 頭在左；dot-watch 往右看。 */
StoryData.addBook('ai-vacuum', {
  color: '#9CCBF2',
  cover: { bg: 'bg-living.jpg', actor: 'vcPepper', pose: 'follow' },
  voices: {
    '小葵': { actor: 'vcKiki', color: '#F7B8CB' },
    '小圓': { actor: 'vcDot', color: '#8EC2F5' },
    '媽媽': { actor: 'vcMom', color: '#94D68C' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    vcKiki: {
      clap: { src: 'kiki-clap.png' },                        // 站著拍手歡呼，正面
      nervous: { src: 'kiki-nervous.png', k: 0.74 },         // 蹲著雙手握拳在下巴前
      lieLook: { src: 'kiki-lie-look.png', k: 0.5 },         // 趴在地上、腳翹起來，朝右往下看
      squint: { src: 'kiki-squint.png', k: 0.74 },           // 跪坐往前湊、瞇眼，朝右
      rollLaugh: { src: 'kiki-roll-laugh.png', k: 0.56 },    // 仰躺抱肚子、腳往上踢
      think: { src: 'kiki-think.png' },                      // 站著手指放下巴、往上看
      yell: { src: 'kiki-yell-point.png' },                  // 往左下指、張嘴大叫，朝左
      tidy: { src: 'kiki-tidy-blocks.png', k: 0.76 }         // 蹲著捧積木往左伸，朝左
    },
    vcDot: {
      happy: { src: 'dot-happy.png' },                       // 笑臉
      watch: { src: 'dot-watch.png' },                       // 往右下看
      vacScreen: { src: 'dot-vacuum-screen.png' },           // 螢幕：掃地機器人前面半圈亮黃色
      blockDust: { src: 'dot-block-dust.png' },              // 螢幕：積木？灰塵
      question: { src: 'dot-question.png' }                  // 螢幕：點點排成的問號
    },
    vcMom: {
      place: { src: 'mom-place-vacuum.png', k: 0.66 },       // 蹲著把掃地機器人放到左下的地上
      dustbin: { src: 'mom-dustbin.png', k: 0.66 }           // 蹲著拿灰塵盒、捏著粉紅積木；機器人在左下、已關機
    },
    vcPepper: {
      follow: { src: 'pepper-follow.png' },                  // 翹尾巴往左走
      sleep: { src: 'pepper-sleep.png', k: 0.85 },           // 縮成一團睡覺
      jump: { src: 'pepper-jump.png', k: 1.05 }              // 嚇一跳跳起來
    },
    vcEyes: {
      peek: { src: 'pepper-eyes.png' }                       // 沙發底下的暗影裡一雙黃眼睛
    },
    vcVac: {
      go: { src: 'vacuum-go.png' },                          // 車頭朝左、綠燈
      bump: { src: 'vacuum-bump.png' },                      // 車頭朝右撞到東西（黃星星）、轉彎線
      edge: { src: 'vacuum-edge.png', k: 1.2 },              // 車頭朝右停在台階邊、底下往右下照一道光
      suck: { src: 'vacuum-suck.png' }                       // 車頭朝左，粉紅積木被掃進底下
    },
    vcBlocks: {
      rest: { src: 'blocks-rest.png' }                       // 藍黃綠五塊方塊積木
    },
    vcPink: {
      block: { src: 'block-pink.png' }                       // 粉紅那一塊
    }
  },
  taps: {
    vcKiki: ['hop', 'hearts'],
    vcDot: ['hop', 'sparkle'],
    vcMom: ['nod', 'hearts'],
    vcPepper: ['wiggle', 'hearts'],
    vcEyes: ['wiggle', 'hearts'],
    vcVac: ['wiggle', 'sparkle'],
    vcBlocks: ['wiggle', 'sparkle'],
    vcPink: ['hop', 'sparkle']
  },
  pages: [
    { // 1 客廳：媽媽蹲下來把掃地機器人放到地上；小葵蹲著看；煤球躲在沙發底下只露出眼睛；小圓在矮桌上
      bg: 'bg-living.jpg',
      actors: [
        { id: 'vcDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'vcEyes', pose: 'peek', x: 79, y: 65.5, h: 7.5, loop: 'still' },
        { id: 'vcBlocks', pose: 'rest', x: 41, y: 80, h: 8.7, loop: 'still' },
        { id: 'vcPink', pose: 'block', x: 45, y: 78, h: 3.7, loop: 'still' },
        { id: 'vcKiki', pose: 'nervous', flip: true, x: 20, y: 95, h: 50 },
        { id: 'vcMom', pose: 'place', x: 59, y: 95, h: 64 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'vcMom', anim: 'nod' },                     // 「媽媽買了」
        { l: 0, at: 1.4, fx: 'sparkle', x: 50, y: 86 },                  // 「一台掃地機器人」
        { l: 0, at: 1.8, id: 'vcKiki', anim: 'nod' },
        { l: 1, id: 'vcMom', anim: 'nod' },                              // 「它會自己」
        { l: 1, at: 1.0, fx: 'sparkle', x: 50, y: 86 },                  // 「在家裡走」
        { l: 1, at: 2.0, id: 'vcMom', anim: 'nod' },                     // 「把地板掃乾淨」
        { l: 1, at: 2.4, id: 'vcEyes', anim: 'wiggle' },
        { l: 2, id: 'vcMom', anim: 'wiggle' },                           // 「呼呼！」
        { l: 2, at: 0.1, fx: 'puff', x: 49, y: 84 },
        { l: 2, at: 0.6, id: 'vcKiki', anim: 'hop' },
        { l: 2, at: 1.7, fx: 'sparkle', x: 50, y: 86 },                  // 「開始工作了」
        { l: 2, at: 2.0, id: 'vcEyes', anim: 'wiggle' },
        { l: 2, at: 2.3, id: 'vcDot', anim: 'nod' }
      ]
    },
    { // 2 掃地機器人開到沙發腳、咚一聲撞到，轉個彎往回開；小葵趴在地上看；沙發底下的眼睛也在看
      bg: 'bg-living.jpg',
      actors: [
        { id: 'vcDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'vcEyes', pose: 'peek', x: 79, y: 65.5, h: 7.5, loop: 'still' },
        { id: 'vcBlocks', pose: 'rest', x: 41, y: 80, h: 8.7, loop: 'still' },
        { id: 'vcPink', pose: 'block', x: 45, y: 78, h: 3.7, loop: 'still' },
        { id: 'vcVac', pose: 'go', flip: true, x: 48, y: 71, h: 13 },
        { id: 'vcKiki', pose: 'lieLook', x: 20, y: 96, h: 50 }
      ],
      cues: [
        { l: 0, id: 'vcVac', x: 53, y: 70, dur: 0.3 },                   // 開到沙發腳
        { l: 0, at: 0.3, id: 'vcVac', pose: 'bump', flip: false, anim: 'wiggle' },   // 「咚！」
        { l: 0, at: 0.35, fx: 'sparkle', x: 60, y: 64 },
        { l: 0, at: 0.5, id: 'vcEyes', anim: 'wiggle' },
        { l: 0, at: 1.9, id: 'vcVac', pose: 'go', x: 42, y: 79, dur: 1.2 },   // 「轉了一個彎」
        { l: 0, at: 2.0, id: 'vcKiki', anim: 'nod' },
        { l: 1, id: 'vcKiki', anim: 'hop' },                             // 「小圓」
        { l: 1, at: 0.8, id: 'vcKiki', anim: 'wiggle' },                 // 「它是不是看不見呀？」
        { l: 1, at: 1.6, id: 'vcDot', anim: 'nod' }
      ]
    },
    { // 3 小圓的螢幕畫出掃地機器人、前面半圈亮黃色（小圓變大一點給她看）；小葵湊過去瞇眼看；後面掃地機器人又撞到沙發腳轉彎
      bg: 'bg-living.jpg',
      actors: [
        { id: 'vcDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'vcEyes', pose: 'peek', x: 79, y: 65.5, h: 7.5, loop: 'still' },
        { id: 'vcBlocks', pose: 'rest', x: 41, y: 80, h: 8.7, loop: 'still' },
        { id: 'vcPink', pose: 'block', x: 45, y: 78, h: 3.7, loop: 'still' },
        { id: 'vcVac', pose: 'go', flip: true, x: 62, y: 76, h: 13 },
        { id: 'vcKiki', pose: 'squint', flip: true, x: 27, y: 95, h: 50 }
      ],
      cues: [
        { l: 0, id: 'vcDot', anim: 'wiggle' },                           // 「叮！」
        { l: 0, at: 0.3, id: 'vcDot', pose: 'vacScreen', h: 36, dur: 0.5 },
        { l: 0, at: 0.4, fx: 'sparkle', x: 17, y: 24 },
        { l: 0, at: 1.2, id: 'vcKiki', anim: 'nod' },                    // 「它沒有像妳一樣的眼睛」
        { l: 1, at: 0.5, fx: 'sparkle', x: 15, y: 26 },                  // 「它前面有感應器」
        { l: 1, at: 1.3, id: 'vcDot', anim: 'nod' },
        { l: 1, at: 1.0, id: 'vcVac', x: 78, y: 69, dur: 1.0 },
        { l: 1, at: 2.08, id: 'vcVac', pose: 'bump', flip: false, anim: 'wiggle' },  // 「碰到東西」
        { l: 1, at: 2.1, fx: 'sparkle', x: 84, y: 64 },
        { l: 1, at: 3.04, id: 'vcVac', pose: 'go', x: 66, y: 84, dur: 1.2 },         // 「它就轉彎」
        { l: 1, at: 3.1, id: 'vcKiki', anim: 'hop' }
      ]
    },
    { // 4 煤球在地毯中間睡著；掃地機器人從右邊開過來輕輕碰到牠的屁股；煤球嚇得跳起來，機器人轉彎開走；小葵笑倒
      bg: 'bg-living.jpg',
      actors: [
        { id: 'vcDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'vcBlocks', pose: 'rest', x: 41, y: 80, h: 8.7, loop: 'still' },
        { id: 'vcPink', pose: 'block', x: 45, y: 78, h: 3.7, loop: 'still' },
        { id: 'vcPepper', pose: 'sleep', x: 60, y: 89, h: 24 },
        { id: 'vcVac', pose: 'go', x: 94, y: 86, h: 13 },
        { id: 'vcKiki', pose: 'lieLook', x: 20, y: 96, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'vcPepper', anim: 'nod' },                  // 「黑貓煤球」
        { l: 0, at: 1.5, fx: 'zzz', id: 'vcPepper' },                    // 「睡著了」
        { l: 0, at: 3.2, id: 'vcVac', x: 73, y: 88, dur: 1.8 },          // 「掃地機器人開過去了」
        { l: 1, id: 'vcVac', pose: 'bump', flip: true, anim: 'wiggle' }, // 「咚！」
        { l: 1, at: 0.05, id: 'vcPepper', pose: 'jump', y: 82, anim: 'hop' },
        { l: 1, at: 0.1, fx: 'sparkle', x: 66, y: 82 },
        { l: 1, at: 0.8, id: 'vcPepper', y: 89, dur: 0.4 },
        { l: 1, at: 2.16, id: 'vcVac', pose: 'go', flip: true, x: 86, y: 76, dur: 1.4 },  // 「又轉彎走了」
        { l: 2, id: 'vcKiki', pose: 'rollLaugh', anim: 'hop' },          // 「它碰到煤球」
        { l: 2, at: 0.6, id: 'vcKiki', anim: 'wiggle' },
        { l: 2, at: 1.2, id: 'vcPepper', anim: 'wiggle' },
        { l: 2, at: 2.1, id: 'vcKiki', anim: 'wiggle' },                 // 「就跟碰到沙發一樣」
        { l: 2, at: 3.1, id: 'vcKiki', anim: 'hop' },                    // 「轉彎了！」
        { l: 2, at: 3.2, fx: 'hearts', id: 'vcKiki' }
      ]
    },
    { // 5 玄關：掃地機器人開到台階邊停住、底下照出一道光，往後退一點再轉向；小葵和小圓在後面看
      bg: 'bg-entry.jpg',
      actors: [
        { id: 'vcVac', pose: 'go', flip: true, x: 22, y: 84, h: 13 },
        { id: 'vcKiki', pose: 'think', x: 16, y: 97, h: 50 },
        { id: 'vcDot', pose: 'watch', x: 34, y: 95, h: 26 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'vcVac', x: 60, y: 88, dur: 2.2 },          // 「開到門口的台階」
        { l: 0, at: 2.56, id: 'vcVac', pose: 'edge', flip: false, anim: 'wiggle' },  // 「突然停下來」
        { l: 0, at: 2.6, id: 'vcDot', anim: 'nod' },
        { l: 1, id: 'vcKiki', anim: 'wiggle' },                          // 「它怎麼停了？」
        { l: 1, at: 0.6, id: 'vcKiki', anim: 'nod' },
        { l: 2, id: 'vcDot', anim: 'wiggle' },                           // 「叮！」
        { l: 2, at: 1.0, id: 'vcDot', anim: 'nod' },                     // 「它下面」
        { l: 2, at: 1.7, fx: 'sparkle', x: 66, y: 87 },                  // 「有會發光的感應器」
        { l: 2, at: 2.6, fx: 'sparkle', x: 68, y: 89 },
        { l: 3, at: 0.2, fx: 'sparkle', x: 69, y: 90 },                  // 「光照下去」
        { l: 3, at: 1.2, id: 'vcKiki', anim: 'nod' },                    // 「找不到地板」
        { l: 3, at: 2.0, id: 'vcVac', x: 57, y: 88, dur: 0.8 },          // 「它就停下來」：往後退一點
        { l: 3, at: 3.04, id: 'vcVac', pose: 'go', x: 54, y: 89, anim: 'wiggle' },   // 「免得掉下去」：轉向
        { l: 3, at: 3.3, id: 'vcDot', anim: 'hop' }
      ]
    },
    { // 6 掃地機器人開過地毯邊，把粉紅色小積木吸進去；小葵指著它大叫；小圓螢幕上是積木和灰塵；媽媽關機、從灰塵盒拿出積木
      bg: 'bg-living.jpg',
      actors: [
        { id: 'vcDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'vcBlocks', pose: 'rest', x: 41, y: 80, h: 8.7, loop: 'still' },
        { id: 'vcPink', pose: 'block', x: 45, y: 78, h: 3.7, loop: 'still' },
        { id: 'vcVac', pose: 'go', x: 72, y: 85, h: 13 },
        { id: 'vcMom', pose: 'dustbin', x: 57.5, y: 81, h: 64, hidden: true },
        { id: 'vcKiki', pose: 'yell', x: 82, y: 96, h: 50 }
      ],
      cues: [
        { l: 0, id: 'vcVac', x: 52, y: 80, dur: 1.4 },                   // 「呼呼！」開過來
        { l: 0, at: 1.4, id: 'vcVac', pose: 'suck', anim: 'wiggle' },    // 「粉紅色小積木」
        { l: 0, at: 1.45, id: 'vcPink', hide: true },
        { l: 0, at: 2.6, fx: 'puff', x: 47, y: 79 },                     // 「被吸進去了！」
        { l: 0, at: 2.7, id: 'vcVac', anim: 'wiggle' },
        { l: 1, id: 'vcKiki', anim: 'hop' },                             // 「那是我的積木！」
        { l: 1, at: 0.9, id: 'vcKiki', anim: 'wiggle' },
        { l: 2, id: 'vcDot', anim: 'wiggle' },                           // 「叮！」
        { l: 2, at: 0.3, id: 'vcDot', pose: 'blockDust', anim: 'hop' },  // 「它分不出積木和灰塵」
        { l: 2, at: 0.6, fx: 'sparkle', x: 17, y: 30 },
        { l: 2, at: 1.5, id: 'vcDot', anim: 'nod' },
        { l: 3, id: 'vcVac', hide: true },                               // 媽媽關掉機器、打開灰塵盒
        { l: 3, id: 'vcMom', show: true },
        { l: 3, at: 0.3, fx: 'sparkle', x: 51, y: 47 },                  // 「找到了」
        { l: 3, at: 1.0, id: 'vcMom', anim: 'nod' },                     // 「在灰塵盒裡！」
        { l: 3, at: 1.2, fx: 'sparkle', x: 57, y: 58 },
        { l: 3, at: 1.4, id: 'vcKiki', anim: 'hop' },
        { l: 3, at: 2.3, id: 'vcMom', anim: 'nod' },                     // 「掃地以前」
        { l: 3, at: 3.7, id: 'vcKiki', anim: 'nod' }                     // 「要先把小玩具收好」
      ]
    },
    { // 7 小葵捧著積木一塊塊放回積木盒；地上變乾淨；掃地機器人在旁邊等；小圓笑咪咪
      bg: 'bg-living.jpg',
      actors: [
        { id: 'vcDot', pose: 'happy', x: 17, y: 49, h: 28 },
        { id: 'vcBlocks', pose: 'rest', x: 41, y: 80, h: 8.7, loop: 'still' },
        { id: 'vcVac', pose: 'go', x: 80, y: 88, h: 13 },
        { id: 'vcKiki', pose: 'tidy', x: 52, y: 92, h: 50 }
      ],
      cues: [
        { l: 0, id: 'vcKiki', anim: 'hop' },                             // 「我來幫掃地機器人」
        { l: 0, at: 0.4, fx: 'hearts', id: 'vcKiki' },
        { l: 0, at: 1.6, id: 'vcVac', anim: 'nod' },
        { l: 0, at: 2.0, id: 'vcKiki', anim: 'nod' },                    // 「把路清乾淨！」
        { l: 1, at: 0.2, id: 'vcKiki', x: 50, y: 75, dur: 1.2 },         // 走到積木盒前
        { l: 1, at: 0.5, id: 'vcBlocks', hide: true },
        { l: 1, at: 1.4, fx: 'sparkle', x: 37, y: 56 },                  // 「一塊」
        { l: 1, at: 1.5, id: 'vcKiki', anim: 'nod' },
        { l: 1, at: 2.1, fx: 'sparkle', x: 37, y: 56 },                  // 「又一塊」
        { l: 1, at: 2.2, id: 'vcKiki', anim: 'nod' },
        { l: 1, at: 3.0, fx: 'sparkle', x: 37, y: 55 },                  // 「收進盒子裡」
        { l: 1, at: 3.1, id: 'vcDot', anim: 'hop' }
      ]
    },
    { // 8 掃地機器人在客廳繞圈，煤球翹著尾巴一步一步跟在後面；小葵拍手大笑；小圓螢幕上一個問號
      bg: 'bg-living.jpg',
      actors: [
        { id: 'vcDot', pose: 'watch', x: 17, y: 49, h: 28 },
        { id: 'vcVac', pose: 'go', x: 60, y: 90, h: 13 },
        { id: 'vcPepper', pose: 'follow', x: 76, y: 92, h: 24 },
        { id: 'vcKiki', pose: 'clap', x: 88, y: 97, h: 50 }
      ],
      cues: [
        { l: 0, at: 0.1, id: 'vcVac', x: 30, y: 87, dur: 2.0 },          // 「煤球跟在掃地機器人後面」
        { l: 0, at: 0.4, id: 'vcPepper', x: 46, y: 89, dur: 2.0 },
        { l: 0, at: 2.2, id: 'vcVac', flip: true, x: 46, y: 75, h: 12, dur: 1.6 },  // 「一起在客廳繞圈」
        { l: 0, at: 2.6, id: 'vcPepper', flip: true, x: 30, y: 80, h: 22, dur: 1.4 },
        { l: 1, id: 'vcVac', x: 66, y: 76, dur: 1.6 },                   // 「煤球變成」
        { l: 1, at: 0.1, id: 'vcKiki', anim: 'hop' },
        { l: 1, at: 0.3, id: 'vcPepper', x: 49, y: 77, dur: 1.6 },
        { l: 1, at: 1.0, fx: 'hearts', id: 'vcKiki' },
        { l: 1, at: 1.9, id: 'vcVac', flip: false, x: 56, y: 89, h: 13, dur: 1.4 },  // 「小跟班了！」
        { l: 1, at: 2.2, id: 'vcPepper', x: 64, y: 80, dur: 1.2 },
        { l: 1, at: 2.2, id: 'vcKiki', anim: 'hop' },
        { l: 2, id: 'vcDot', anim: 'wiggle' },                           // 「叮！」
        { l: 2, at: 0.4, id: 'vcDot', pose: 'question', anim: 'hop' },   // 「它不知道」
        { l: 2, at: 0.5, fx: 'sparkle', x: 17, y: 30 },
        { l: 2, at: 0.6, id: 'vcPepper', flip: false, x: 72, y: 91, h: 24, dur: 1.0 },
        { l: 2, at: 1.9, id: 'vcPepper', anim: 'nod' },                  // 「後面跟著一隻貓」
        { l: 2, at: 2.8, id: 'vcKiki', anim: 'wiggle' },
        { l: 2, at: 2.9, fx: 'hearts', id: 'vcPepper' }
      ]
    }
  ]
});
