/* 小蝌蚪長大了：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 tadpole-script.js。
   小蝌蚪（tpTad）從蝌蚪一路長成小青蛙都是同一個角色，這樣「小蝌蚪」說話時亮的一直是牠：
   go／swim（只有第 2 頁有鰓）／eat／wonder／ask → legs／legsAsk（兩隻後腳）→ four／breathe（四隻腳）→ tail（尾巴變短）
   → frog／jump／proud／count／peek（小青蛙）。蛙卵（tpEggs）的 hatch 是一團卵加六隻小蝌蚪鑽出來。
   合在一起的圖：frogs-hug、frogs-jump（媽媽和小青蛙）算青蛙媽媽的姿勢（tpMom hug／jump）。
   第 11 頁水裡的倒影（tpReflect）：引擎只能左右翻，不能上下翻、不能調透明，所以用預先做好的
   froglet-reflect.png（froglet 的頭、正著放（上下翻笑臉會變哭臉）、半透明、往下越淡、一列一列微微波動）。
   方向：小蝌蚪的圖都朝右（eat 嘴前有一片水草葉，第 3 頁翻成朝左對著水草叢；legs、legsAsk 第 6 頁翻成朝左對著烏龜）；
   tail 回頭往左看自己的尾巴；鴨子 laugh 朝左往下看、point 朝右用翅膀指；烏龜 rest／talk 朝右、talk 脖子往右下伸；
   媽媽 open 朝左張開手（第 11 頁翻成朝右）、hop 是背影往右上跳（第 10 頁翻成往左上）；count、peek 朝右；小魚朝右。
   背景：bg-pond-spring 水面 y 35–75，左邊蘆葦 x 0–20，右後小荷葉 x 82–87、y 48；
   bg-underwater 沙地 y 78 以下；bg-weeds 左邊水草叢 x 0–38，沙地 y 87 以下；
   bg-pond-top 遠方石頭 x 70–82、y 37–42（第 4 頁的小烏龜站在上面）；
   bg-turtle-rock 石頭 x 0–42，露出水面的頂 y 27–36，水面線 y 42，沙地 y 85 以下；
   bg-waterline 水面線 y 41，沙地 y 80 以下；bg-big-rock 石頭 x 9–58、平平的頂 y 33–52，
   右邊大荷葉 x 63–97、y 42–62，小荷葉 x 52–63、y 63–69；bg-lilypad-dusk 大荷葉 x 0–55、y 52–80，右邊是鏡子一樣的水面。 */
StoryData.addBook('tadpole', {
  color: '#7CCB6B',
  cover: { bg: 'bg-underwater.jpg', actor: 'tpTad', pose: 'go' },
  voices: {
    '小蝌蚪': { actor: 'tpTad', color: '#8FD06F' },
    '鴨子': { actor: 'tpDuck', color: '#FFD45C' },
    '烏龜': { actor: 'tpTurtle', color: '#C79A6B' },
    '青蛙媽媽': { actor: 'tpMom', color: '#F59BC0' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    tpTad: {
      go: { src: 'tad-go.png' },                     // 往右上用力游，尾巴後面一串泡泡
      swim: { src: 'tad-swim.png' },                 // 有鰓（只有第 2 頁）
      eat: { src: 'tad-eat.png' },
      wonder: { src: 'tad-wonder.png' },
      ask: { src: 'tad-ask.png' },
      legs: { src: 'tad-legs.png' },
      legsAsk: { src: 'tad-legs-ask.png' },
      four: { src: 'tad-four.png' },
      breathe: { src: 'tad-breathe.png' },           // 直直往上把頭伸出水面（很瘦長）
      tail: { src: 'tad-tail.png' },
      frog: { src: 'froglet.png' },
      jump: { src: 'froglet-jump.png' },             // 連一圈水花
      proud: { src: 'froglet-proud.png' },
      count: { src: 'froglet-count.png' },
      peek: { src: 'froglet-peek.png' }              // 趴著，頭往右下看
    },
    tpEggs: {
      eggs: { src: 'frog-eggs.png' },
      hatch: { src: 'tads-hatch.png' }
    },
    tpMom: {
      open: { src: 'frogmom-open.png' },
      hop: { src: 'frogmom-hop.png' },
      hug: { src: 'frogs-hug.png' },                 // 媽媽和小青蛙抱在一起（小青蛙在右）
      jump: { src: 'frogs-jump.png' }                // 一起往右跳
    },
    tpDuck: {
      laugh: { src: 'duck-laugh.png' },
      point: { src: 'duck-point.png' }
    },
    tpTurtle: {
      rest: { src: 'turtle-rest.png' },
      talk: { src: 'turtle-talk.png' }
    },
    tpFish: { swim: { src: 'fish-swim.png' } },
    tpReflect: { peek: { src: 'froglet-reflect.png' } }
  },
  taps: {
    tpTad: ['hop', 'hearts'],
    tpEggs: ['wiggle', 'sparkle'],
    tpMom: ['nod', 'hearts'],
    tpDuck: ['hop', 'notes'],
    tpTurtle: ['nod', 'sparkle'],
    tpFish: ['wiggle', 'sparkle'],
    tpReflect: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 春天的池塘：左前方水草旁一團像果凍的卵；遠遠的小荷葉上，青蛙媽媽的背影跳走了
      bg: 'bg-pond-spring.jpg',
      actors: [
        { id: 'tpEggs', pose: 'eggs', x: 28, y: 70, h: 24, loop: 'float' },
        { id: 'tpMom', pose: 'hop', x: 84, y: 50, h: 12 }
      ],
      cues: [
        { at: 0.5, id: 'tpMom', anim: 'hop' },
        { at: 1.0, id: 'tpMom', x: 108, y: 18, h: 9, dur: 1.6 },      // 媽媽跳走了
        { at: 2.8, id: 'tpMom', hide: true },
        { l: 0, at: 2.2, id: 'tpEggs', anim: 'wiggle' },              // 「透明的果凍」
        { l: 0, at: 2.4, fx: 'sparkle', x: 30, y: 60 },
        { l: 1, at: 1.4, fx: 'sparkle', id: 'tpEggs' },               // 「好多小黑點」
        { l: 1, at: 1.6, id: 'tpEggs', anim: 'wiggle' },
        { l: 2, at: 0.6, id: 'tpEggs', anim: 'nod' },                 // 「這是青蛙的卵」
        { l: 2, at: 2.4, id: 'tpEggs', h: 29, dur: 1.6 },             // 「一天比一天大」
        { l: 2, at: 3.6, id: 'tpEggs', anim: 'wiggle' }
      ]
    },
    { // 2 水裡：小黑點動了動，好多小蝌蚪從卵裡鑽出來；主角小蝌蚪（有一點小鰓）搖著尾巴往前游
      bg: 'bg-underwater.jpg',
      actors: [
        { id: 'tpEggs', pose: 'eggs', x: 34, y: 72, h: 34, loop: 'float' },
        { id: 'tpTad', pose: 'swim', x: 46, y: 52, h: 12, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.0, id: 'tpEggs', anim: 'wiggle' },              // 「動了動」
        { l: 0, at: 1.5, id: 'tpEggs', anim: 'wiggle' },
        { l: 0, at: 2.2, id: 'tpEggs', pose: 'hatch', h: 46, anim: 'hop' },  // 「游出來了！」
        { l: 0, at: 2.3, fx: 'sparkle', x: 34, y: 46 },
        { l: 1, at: 1.0, fx: 'sparkle', x: 22, y: 34 },               // 「很圓的頭」
        { l: 1, at: 2.0, id: 'tpEggs', anim: 'wiggle' },              // 「一條小尾巴」
        { l: 2, id: 'tpTad', show: true, anim: 'hop' },               // 「我是小蝌蚪！」
        { l: 2, at: 0.2, id: 'tpTad', x: 62, y: 46, h: 18, dur: 1.2 },
        { l: 2, at: 1.4, id: 'tpTad', anim: 'wiggle' },               // 「尾巴搖一搖」
        { l: 2, at: 2.4, id: 'tpTad', x: 78, y: 40, h: 20, dur: 1.2 } // 「往前游！」
      ]
    },
    { // 3 水草叢：小蝌蚪（鰓藏起來了）啃水草上的青苔，小魚游過來；咦，媽媽在哪裡？決心往前游
      bg: 'bg-weeds.jpg',
      actors: [
        { id: 'tpTad', pose: 'eat', flip: true, x: 45, y: 68, h: 20, loop: 'float' },
        { id: 'tpFish', pose: 'swim', flip: true, x: 112, y: 42, h: 15, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'tpTad', anim: 'wiggle' },               // 「住在水裡」
        { l: 0, at: 1.8, id: 'tpFish', x: 78, dur: 1.2 },             // 「跟小魚一樣」
        { l: 0, at: 3.2, id: 'tpFish', anim: 'wiggle' },              // 「用鰓呼吸」
        { l: 0, at: 3.4, fx: 'sparkle', id: 'tpFish' },
        { l: 1, at: 0.6, id: 'tpTad', anim: 'wiggle' },               // 「每天吃水草」
        { l: 1, at: 1.1, id: 'tpTad', anim: 'wiggle' },
        { l: 1, at: 1.6, id: 'tpTad', h: 24, dur: 1.2 },              // 「慢慢變大」
        { l: 2, id: 'tpTad', pose: 'wonder', flip: false, anim: 'hop' },  // 「咦？我的媽媽在哪裡呢？」
        { l: 2, at: 0.2, id: 'tpFish', x: 114, y: 30, dur: 2.0 },
        { l: 2, at: 1.2, id: 'tpTad', anim: 'wiggle' },
        { l: 3, id: 'tpTad', pose: 'go', anim: 'hop' },               // 「我要去找媽媽！」
        { l: 3, at: 0.2, id: 'tpTad', x: 74, y: 52, dur: 1.0 }
      ]
    },
    { // 4 池塘水面：白鴨子游過來，低頭看水裡的小蝌蚪哈哈笑；用翅膀指向遠處石頭上的烏龜；小蝌蚪往那邊游
      bg: 'bg-pond-top.jpg',
      actors: [
        { id: 'tpTad', pose: 'ask', x: 26, y: 88, h: 13, loop: 'float' },
        { id: 'tpDuck', pose: 'laugh', x: 114, y: 72, h: 40, loop: 'float' },
        { id: 'tpTurtle', pose: 'rest', x: 76, y: 40.5, h: 5, hidden: true }
      ],
      cues: [
        { id: 'tpDuck', x: 58, dur: 1.8 },                            // 「一隻白色的鴨子游過來」
        { l: 1, id: 'tpTad', anim: 'hop' },                           // 「鴨子，鴨子」
        { l: 1, at: 1.4, id: 'tpTad', anim: 'hop' },                  // 「你是我的媽媽嗎？」
        { l: 2, id: 'tpDuck', anim: 'wiggle' },                       // 「哈哈」
        { l: 2, at: 0.5, id: 'tpDuck', anim: 'wiggle' },
        { l: 2, at: 2.0, id: 'tpDuck', anim: 'hop' },                 // 「我有翅膀」
        { l: 2, at: 2.8, id: 'tpDuck', anim: 'nod' },                 // 「扁嘴巴」
        { l: 3, id: 'tpDuck', pose: 'point', anim: 'nod' },           // 「去問烏龜爺爺吧！」
        { l: 3, at: 0.6, id: 'tpTurtle', show: true },
        { l: 3, at: 0.7, fx: 'sparkle', x: 76, y: 34 },
        { l: 3, at: 2.4, id: 'tpTurtle', anim: 'nod' },               // 「最聰明了」
        { l: 4, id: 'tpTad', pose: 'go', anim: 'hop' },               // 「好！」
        { l: 4, at: 0.6, fx: 'hearts', id: 'tpDuck' },                // 「謝謝你，鴨子！」
        { l: 4, at: 0.8, id: 'tpTad', x: 70, y: 93, dur: 1.4 }
      ]
    },
    { // 5 水草叢：過了好多天，小蝌蚪冒出兩隻後腳；回頭看、搖尾巴、踢後腳
      bg: 'bg-weeds.jpg',
      actors: [
        { id: 'tpTad', pose: 'go', x: 58, y: 62, h: 22, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.8, id: 'tpTad', x: 62, dur: 1.4 },              // 「過了好多天」
        { l: 0, at: 2.6, fx: 'sparkle', id: 'tpTad' },                // 「冒出兩隻後腳」
        { l: 0, at: 2.8, id: 'tpTad', pose: 'legs', h: 26, anim: 'hop' },
        { l: 1, id: 'tpTad', anim: 'hop' },                           // 「哇！我有後腳了！」
        { l: 1, at: 1.2, fx: 'sparkle', x: 60, y: 60 },
        { l: 2, id: 'tpTad', anim: 'wiggle' },                        // 「尾巴搖一搖」
        { l: 2, at: 0.5, id: 'tpTad', anim: 'wiggle' },
        { l: 2, at: 1.2, id: 'tpTad', anim: 'hop' },                  // 「後腳踢一踢！」
        { l: 2, at: 1.8, id: 'tpTad', anim: 'hop' }
      ]
    },
    { // 6 池塘邊的剖面：烏龜爺爺趴在石頭上；有後腳的小蝌蚪游到他鼻子前面問；烏龜爺爺笑咪咪地回答
      bg: 'bg-turtle-rock.jpg',
      actors: [
        { id: 'tpTurtle', pose: 'rest', x: 22, y: 36, h: 19 },
        { id: 'tpTad', pose: 'legs', flip: true, x: 112, y: 66, h: 20, loop: 'float' }
      ],
      cues: [
        { id: 'tpTad', x: 54, y: 58, dur: 2.6 },                      // 「小蝌蚪游呀游」
        { l: 0, at: 2.2, id: 'tpTurtle', anim: 'nod' },               // 「找到了烏龜爺爺」
        { l: 0, at: 2.4, fx: 'sparkle', id: 'tpTurtle' },
        { l: 1, id: 'tpTad', pose: 'legsAsk', anim: 'hop' },          // 「烏龜爺爺，我的媽媽是什麼樣子？」
        { l: 1, at: 1.8, id: 'tpTad', anim: 'nod' },
        { l: 2, id: 'tpTurtle', pose: 'talk', anim: 'nod' },          // 「你的媽媽是綠色的」
        { l: 2, at: 1.0, fx: 'sparkle', x: 74, y: 52 },
        { l: 2, at: 2.4, id: 'tpTurtle', anim: 'nod' },               // 「有大眼睛」
        { l: 2, at: 3.6, id: 'tpTad', anim: 'hop' },                  // 「很會跳」
        { l: 3, id: 'tpTurtle', anim: 'nod' },                        // 「等你的腳都冒出來」
        { l: 3, at: 0.8, fx: 'sparkle', id: 'tpTad' },
        { l: 3, at: 2.0, id: 'tpTad', anim: 'hop' }                   // 「就快找到她了」
      ]
    },
    { // 7 水面上下的剖面：前面也冒出兩隻小腳；舉起四隻腳數一數；鰓不見了，游到水面把頭伸出去吸一口氣
      bg: 'bg-waterline.jpg',
      actors: [
        { id: 'tpTad', pose: 'legs', x: 48, y: 74, h: 22, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 2.0, fx: 'sparkle', id: 'tpTad' },                // 「前面也冒出兩隻小腳」
        { l: 0, at: 2.2, id: 'tpTad', pose: 'four', h: 26, anim: 'hop' },
        { l: 1, id: 'tpTad', anim: 'nod' },                           // 「一」
        { l: 1, at: 0.5, id: 'tpTad', anim: 'nod' },                  // 「二」
        { l: 1, at: 1.0, id: 'tpTad', anim: 'nod' },                  // 「三」
        { l: 1, at: 1.5, id: 'tpTad', anim: 'nod' },                  // 「四」
        { l: 1, at: 2.2, id: 'tpTad', anim: 'hop' },                  // 「我有四隻腳了！」
        { l: 1, at: 2.4, fx: 'sparkle', x: 48, y: 50 },
        { l: 2, at: 2.0, fx: 'sparkle', id: 'tpTad' },                // 「牠的鰓不見了」
        { l: 2, at: 3.0, id: 'tpTad', anim: 'nod' },                  // 「改用肺呼吸」
        { l: 3, at: 0.6, id: 'tpTad', pose: 'breathe', x: 50, y: 68, h: 42, dur: 0.8 },  // 「把頭伸出水面」
        { l: 3, at: 1.5, fx: 'spout', x: 50, y: 40 },
        { l: 3, at: 2.6, id: 'tpTad', anim: 'nod' },                  // 「用肺吸一口氣」
        { l: 3, at: 2.8, fx: 'sparkle', x: 50, y: 22 }
      ]
    },
    { // 8 池塘邊的剖面：小蝌蚪的尾巴一天比一天短，回頭看好擔心；烏龜爺爺伸長脖子溫柔地安慰
      bg: 'bg-turtle-rock.jpg',
      actors: [
        { id: 'tpTurtle', pose: 'rest', x: 22, y: 36, h: 19 },
        { id: 'tpTad', pose: 'four', x: 62, y: 70, h: 26, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 2.0, fx: 'sparkle', id: 'tpTad' },                // 「一天比一天短」
        { l: 0, at: 2.2, id: 'tpTad', pose: 'tail', h: 30, anim: 'wiggle' },
        { l: 1, id: 'tpTad', anim: 'hop' },                           // 「咦？」
        { l: 1, at: 1.0, id: 'tpTad', anim: 'wiggle' },               // 「我的尾巴怎麼變短了？」
        { l: 2, id: 'tpTurtle', pose: 'talk', anim: 'nod' },          // 「別怕」
        { l: 2, at: 1.6, id: 'tpTurtle', anim: 'nod' },               // 「慢慢變成營養」
        { l: 2, at: 2.8, fx: 'hearts', id: 'tpTad' }                  // 「給你力氣」
      ]
    },
    { // 9 大石頭：尾巴越來越短、不見了，變成小青蛙坐在小荷葉上；用力一跳，咚！跳上大石頭；我會跳了！
      bg: 'bg-big-rock.jpg',
      actors: [
        { id: 'tpTad', pose: 'tail', x: 58, y: 74, h: 18, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 1.0, id: 'tpTad', anim: 'wiggle' },               // 「越來越短」
        { l: 0, at: 2.0, id: 'tpTad', anim: 'wiggle' },
        { l: 0, at: 2.9, fx: 'sparkle', id: 'tpTad' },                // 「最後不見了！」
        { l: 0, at: 3.0, id: 'tpTad', pose: 'frog', y: 68, h: 15, loop: 'none', anim: 'hop' },
        { l: 1, at: 0.9, id: 'tpTad', pose: 'jump', h: 24, anim: 'hop' },  // 「用力一跳」
        { l: 1, at: 1.0, fx: 'spout', x: 58, y: 62 },
        { l: 1, at: 1.1, id: 'tpTad', x: 44, y: 34, dur: 0.5 },
        { l: 1, at: 1.6, id: 'tpTad', pose: 'frog', x: 34, y: 50, h: 19, dur: 0.3 },  // 「咚！跳上大石頭」
        { l: 1, at: 1.9, fx: 'puff', x: 28, y: 44 },
        { l: 2, id: 'tpTad', pose: 'proud', h: 22, anim: 'hop' },     // 「我會跳了！」
        { l: 2, at: 0.3, fx: 'sparkle', id: 'tpTad' },
        { l: 2, at: 1.1, id: 'tpTad', anim: 'hop' }                   // 「我會跳了！」
      ]
    },
    { // 10 大石頭：荷葉上的大青蛙一跳跳上石頭；小青蛙扳著手指數：綠色、大眼睛、很會跳；妳是我的媽媽！抱在一起
      bg: 'bg-big-rock.jpg',
      actors: [
        { id: 'tpTad', pose: 'proud', x: 26, y: 50, h: 22 },
        { id: 'tpMom', pose: 'open', x: 80, y: 56, h: 26, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.8, id: 'tpMom', show: true, anim: 'hop' },      // 「石頭旁邊，有一隻綠色的大青蛙」
        { l: 0, at: 1.0, fx: 'sparkle', id: 'tpMom' },
        { l: 1, at: 0.3, id: 'tpMom', pose: 'hop', flip: true, anim: 'hop' },  // 「牠一跳」
        { l: 1, at: 0.4, id: 'tpMom', x: 60, y: 26, dur: 0.6 },
        { l: 1, at: 1.0, id: 'tpMom', x: 48, y: 50, h: 28, dur: 0.5 },
        { l: 1, at: 1.5, id: 'tpMom', pose: 'open', flip: false },   // 「就跳上了大石頭！」
        { l: 1, at: 1.6, fx: 'puff', x: 52, y: 44 },
        { l: 2, id: 'tpTad', pose: 'count', h: 21, anim: 'nod' },     // 「綠色的」
        { l: 2, at: 0.9, id: 'tpTad', anim: 'nod' },                  // 「大眼睛」
        { l: 2, at: 1.8, id: 'tpTad', anim: 'nod' },                  // 「很會跳」
        { l: 2, at: 2.8, id: 'tpTad', pose: 'proud', h: 22, anim: 'hop' },  // 「妳是我的媽媽！」
        { l: 2, at: 3.0, fx: 'hearts', id: 'tpTad' },
        { l: 3, id: 'tpMom', anim: 'hop' },                           // 「對呀！」
        { l: 3, at: 0.8, id: 'tpTad', hide: true },                   // 「我的孩子」抱在一起
        { l: 3, at: 0.8, id: 'tpMom', pose: 'hug', x: 37, y: 51, h: 30 },
        { l: 3, at: 1.0, fx: 'hearts', id: 'tpMom' },
        { l: 3, at: 2.2, fx: 'hearts', x: 37, y: 22 }                // 「你終於來了！」
      ]
    },
    { // 11 傍晚的荷葉：小青蛙趴在荷葉邊往水裡看，水裡的倒影對牠笑；原來我也變成青蛙了！和媽媽一起跳呀跳
      bg: 'bg-lilypad-dusk.jpg',
      actors: [
        { id: 'tpMom', pose: 'open', flip: true, x: 16, y: 68, h: 28 },
        { id: 'tpTad', pose: 'peek', x: 52, y: 66, h: 15 },
        { id: 'tpReflect', pose: 'peek', x: 62, y: 85, h: 12, hidden: true, loop: 'sway' }
      ],
      cues: [
        { l: 0, id: 'tpMom', anim: 'nod' },                           // 「你看看水裡的自己」
        { l: 0, at: 1.4, id: 'tpTad', anim: 'nod' },
        { l: 1, at: 0.3, id: 'tpReflect', show: true },               // 「水裡」
        { l: 1, at: 0.4, fx: 'sparkle', x: 62, y: 80 },
        { l: 1, at: 1.6, id: 'tpTad', anim: 'hop' },                  // 「綠色的小青蛙」
        { l: 1, at: 2.6, fx: 'hearts', x: 62, y: 72 },                // 「對著牠笑」
        { l: 2, id: 'tpReflect', hide: true },                        // 「原來，我也變成青蛙了！」
        { l: 2, id: 'tpTad', pose: 'proud', x: 40, y: 70, h: 24, anim: 'hop' },
        { l: 2, at: 0.4, fx: 'sparkle', id: 'tpTad' },
        { l: 2, at: 1.6, id: 'tpTad', anim: 'hop' },
        { l: 3, id: 'tpTad', hide: true },                            // 「小青蛙和媽媽，一起」
        { l: 3, id: 'tpMom', pose: 'jump', flip: false, x: 24, y: 66, h: 34, anim: 'hop' },
        { l: 3, at: 1.4, id: 'tpMom', x: 32, y: 60, dur: 0.5 },       // 「跳呀跳」
        { l: 3, at: 1.4, id: 'tpMom', anim: 'hop' },
        { l: 3, at: 2.2, id: 'tpMom', x: 38, y: 66, dur: 0.5 },
        { l: 3, at: 2.4, id: 'tpMom', anim: 'hop' },
        { l: 3, at: 2.8, fx: 'hearts', x: 34, y: 30 }
      ]
    }
  ]
});
