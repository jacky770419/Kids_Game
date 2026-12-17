/* 毛毛蟲的祕密：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 caterpillar-script.js。
   毛毛蟲（cpCater）從小毛毛蟲、大毛毛蟲、蛹一路變成蝴蝶都是同一個角色，這樣「毛毛蟲」說話時亮的一直是她：
   baby／shell（剛爬出卵殼、咬著空殼）／munch → tight（皮繃緊）→ molt（從黑褐色舊皮鑽出亮綠色）→ lookup／ask／full／silk
   → pupa（綠蛹，下面連脫下來的舊皮）→ dark（深色蛹）→ emerge（自帶空蛹殼）→ dry／open／sip（自帶紅花）／mom。
   卵（cpEgg）：egg → hole（頂端破洞）；第 2 頁 shell 那張的空卵殼放在卵原本的位置。第 10 頁的空蛹殼是道具 cpShell（不說話）。
   字幕圓框用第一個姿勢的臉：ask（臉在上半，圓框裡看得到臉和蝴蝶結）。
   方向：毛毛蟲／蝴蝶一律在左邊往右（lookup、ask 往右上看；silk、pupa 的白絲往左繞到樹枝上），mom 往左下看卵；
   瓢蟲在右邊往左（listen 身體往左靠、手放耳朵旁）；蝴蝶阿姨 smile／whisper 往左下看。
   蛹的對位：樹枝（bg-twig-*）在 x 27.3–29.8，蛹身左緣貼樹枝右緣；pupa 下面多一團舊皮，所以 dark／emerge／cpShell 的
   蛹身都對齊 pupa 的蛹身（底 y 約 68.5、高約 32）。emerge 的空殼佔圖下面約 62%。
   換背景：引擎不能在一頁中間換背景，第 11 頁書頁背景是早上的橘子樹（最後一格），前半的花園用 cpBg（整張 bg-garden 當紙偶，
   x 50、y 100、h 100 剛好蓋滿舞台，loop still）；角色前後照 y 排（z＝y×10），所以花園裡的蝴蝶、瓢蟲 y 都 ≥ 100.5（腳底貼畫面下緣）；
   第 3 句 cpBg 消失，露出橘子樹，卵和 mom 出現在左邊大葉子上（跟第 1 頁同一個位置，首尾呼應）。
   背景：bg-branch-morning 左邊大葉子 x 0–58、y 52–92（卵放 x 28、y 74），右下葉子 x 54–99、y 63–90（瓢蟲站 x 78、y 84）；
   bg-leaves-day 左邊大葉子 x 0–67、y 50–97（上緣 x 38–46 有咬痕），右下葉子 x 53–98、y 68–97；
   bg-meadow 右上橘子花 x 70–86、y 17–40（花心 x 77、y 28），左下葉子 x 8–38、y 68–82；
   bg-twig-* 直立細樹枝 x 27.3–29.8，左下小葉子 x 7–27、y 83–97，右下橫葉子 x 45–93、上緣 y 78；
   bg-garden 左邊到中間偏左是空草地，右下大黃花 x 57–100、y 58–100（花心 x 82、y 83），右上是遠方的橘子樹。 */
StoryData.addBook('caterpillar', {
  color: '#9CD66B',
  cover: { bg: 'bg-meadow.jpg', actor: 'cpCater', pose: 'lookup' },
  voices: {
    '毛毛蟲': { actor: 'cpCater', color: '#9CD66B' },
    '瓢蟲': { actor: 'cpLb', color: '#FF8F8F' },
    '蝴蝶阿姨': { actor: 'cpAunt', color: '#FFD45C' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    cpCater: {
      ask: { src: 'cater-ask.png' },                 // 前半身抬起、頭往右上歪，旁邊有小星點
      baby: { src: 'baby.png' },
      shell: { src: 'baby-shell.png' },              // 左邊空卵殼＋右邊回頭咬殼的小毛毛蟲
      munch: { src: 'baby-munch.png' },              // 往右啃一小片葉子
      tight: { src: 'cater-tight.png' },
      molt: { src: 'cater-molt.png' },               // 左邊舊皮、右邊鑽出來的亮綠色前半身
      lookup: { src: 'cater-lookup.png' },
      full: { src: 'cater-full.png' },               // 長長的、往右爬
      silk: { src: 'cater-silk.png' },               // 直立，白絲往左
      pupa: { src: 'pupa-green.png' },               // 右下角連一團舊皮
      dark: { src: 'pupa-dark.png' },
      emerge: { src: 'fly-emerge.png' },             // 自帶空蛹殼（佔圖下面約 62%）
      dry: { src: 'fly-dry.png' },
      open: { src: 'fly-open.png' },
      sip: { src: 'fly-sip.png' },                   // 自帶一朵紅花和花莖
      mom: { src: 'fly-mom.png' }                    // 往左下低頭看
    },
    cpEgg: {
      egg: { src: 'egg.png' },
      hole: { src: 'egg-hole.png' }                  // 上面多了碎殼，卵身只佔圖的下面約 90%
    },
    cpLb: {
      curious: { src: 'lb-curious.png' },
      laugh: { src: 'lb-laugh.png' },
      chin: { src: 'lb-chin.png' },                  // 坐著
      clap: { src: 'lb-clap.png' },
      worry: { src: 'lb-worry.png' },
      listen: { src: 'lb-listen.png' },              // 打開背殼飛著，往左貼耳朵聽
      flower: { src: 'lb-flower.png' },
      startle: { src: 'lb-startle.png' }
    },
    cpAunt: {
      smile: { src: 'aunt-smile.png' },
      whisper: { src: 'aunt-whisper.png' }
    },
    cpShell: { empty: { src: 'pupa-empty.png' } },
    cpBg: { garden: { src: 'bg-garden.jpg' } }       // 第 11 頁一頁中間換背景用
  },
  taps: {
    cpCater: ['hop', 'hearts'],
    cpEgg: ['wiggle', 'sparkle'],
    cpLb: ['hop', 'sparkle'],
    cpAunt: ['nod', 'hearts'],
    cpShell: ['wiggle', 'sparkle'],
    cpBg: ['still', 'none']                          // 背景不動
  },
  pages: [
    { // 1 橘子樹的樹枝，早上：大葉子上一顆小小的卵；小瓢蟲飛過來站到右邊葉子上，歪頭看；卵頂端破了一個小洞
      bg: 'bg-branch-morning.jpg',
      actors: [
        { id: 'cpEgg', pose: 'egg', x: 28, y: 75, h: 17 },
        { id: 'cpLb', pose: 'curious', x: 112, y: 30, h: 26, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 1.0, fx: 'sparkle', id: 'cpEgg' },                // 「葉子上」
        { l: 0, at: 2.6, id: 'cpEgg', anim: 'wiggle' },               // 「很小的蛋」
        { l: 1, at: 0.6, fx: 'hearts', id: 'cpEgg' },                 // 「蝴蝶媽媽留下來的」
        { l: 2, at: 0.4, id: 'cpLb', x: 78, y: 84, dur: 1.4 },        // 「小瓢蟲飛過來」
        { l: 2, at: 1.8, id: 'cpLb', loop: 'none', anim: 'nod' },     // 「看了一看」
        { l: 3, id: 'cpLb', anim: 'hop' },                            // 「咦？」
        { l: 3, at: 1.0, id: 'cpEgg', anim: 'wiggle' },               // 「蛋裡面有東西在動」
        { l: 3, at: 1.8, id: 'cpEgg', anim: 'wiggle' },
        { l: 3, at: 2.6, id: 'cpLb', anim: 'nod' },                   // 「是誰呀？」
        { l: 4, at: 0.3, id: 'cpEgg', anim: 'wiggle' },               // 「忽然」
        { l: 4, at: 0.9, id: 'cpEgg', pose: 'hole', h: 19, anim: 'hop' },  // 「蛋破了一個小洞」
        { l: 4, at: 1.0, fx: 'sparkle', x: 28, y: 54 },
        { l: 4, at: 1.4, id: 'cpLb', anim: 'hop' }
      ]
    },
    { // 2 同一片葉子：好小的黑褐色毛毛蟲從卵裡爬出來，回頭咬空卵殼；再啃葉子；瓢蟲捧著肚子笑
      bg: 'bg-branch-morning.jpg',
      actors: [
        { id: 'cpEgg', pose: 'hole', x: 28, y: 75, h: 19 },
        { id: 'cpCater', pose: 'shell', x: 36, y: 75.5, h: 26, hidden: true },
        { id: 'cpLb', pose: 'curious', x: 78, y: 84, h: 26 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'cpEgg', anim: 'wiggle' },               // 「一隻好小的毛毛蟲」
        { l: 0, at: 1.6, id: 'cpCater', show: true, anim: 'hop' },    // 「爬了出來」
        { l: 0, at: 1.7, id: 'cpEgg', hide: true },
        { l: 0, at: 1.8, fx: 'sparkle', x: 36, y: 54 },
        { l: 1, id: 'cpCater', anim: 'hop' },                         // 「哈囉！」
        { l: 1, at: 1.3, id: 'cpCater', anim: 'wiggle' },             // 「我好餓喔！」
        { l: 2, at: 0.4, id: 'cpCater', anim: 'nod' },                // 「先吃掉蛋殼」
        { l: 2, at: 0.8, id: 'cpCater', anim: 'nod' },
        { l: 2, at: 1.2, fx: 'puff', x: 28, y: 64 },
        { l: 2, at: 1.3, id: 'cpCater', pose: 'munch', x: 33, y: 76, h: 16 },  // 「再吃葉子」
        { l: 2, at: 1.8, id: 'cpCater', anim: 'nod' },
        { l: 2, at: 2.2, id: 'cpCater', anim: 'nod' },
        { l: 3, id: 'cpLb', pose: 'laugh', anim: 'wiggle' },          // 「妳好小」
        { l: 3, at: 1.4, id: 'cpLb', anim: 'hop' },                   // 「可是好會吃喔！」
        { l: 3, at: 1.6, id: 'cpCater', anim: 'nod' }
      ]
    },
    { // 3 好幾天以後：葉子被咬出一個一個缺口；毛毛蟲大了一點，一口一口啃；瓢蟲坐在右邊葉子上撐著下巴看
      bg: 'bg-leaves-day.jpg',
      actors: [
        { id: 'cpCater', pose: 'munch', x: 31, y: 73, h: 21 },
        { id: 'cpLb', pose: 'chin', x: 79, y: 87, h: 24 }
      ],
      cues: [
        { l: 0, at: 1.1, id: 'cpCater', anim: 'nod' },                // 「吃葉子」
        { l: 0, at: 2.1, id: 'cpCater', anim: 'nod' },                // 「一口」
        { l: 0, at: 2.8, id: 'cpCater', anim: 'nod' },                // 「一口」
        { l: 0, at: 3.7, id: 'cpCater', anim: 'nod' },                // 「又一口」
        { l: 1, id: 'cpLb', anim: 'nod' },                            // 「毛毛蟲」
        { l: 1, at: 1.4, id: 'cpLb', anim: 'wiggle' },                // 「妳怎麼一直吃呀？」
        { l: 2, id: 'cpCater', anim: 'hop' },                         // 「我要變大」
        { l: 2, at: 0.1, id: 'cpCater', h: 23, dur: 0.6 },
        { l: 2, at: 0.8, id: 'cpCater', h: 25, dur: 0.5 },          // 「變胖呀！」
        { l: 2, at: 1.0, fx: 'sparkle', id: 'cpCater' },
        { l: 3, at: 0.5, id: 'cpCater', anim: 'nod' },                // 「這片吃完了」
        { l: 3, at: 1.2, id: 'cpCater', x: 41, y: 75, dur: 0.9 },     // 「下一片！」
        { l: 3, at: 1.4, id: 'cpLb', anim: 'hop' }
      ]
    },
    { // 4 同一棵樹：毛毛蟲胖到皮繃得緊緊的；扭一扭從舊皮裡鑽出亮綠色的新皮；瓢蟲拍手；一邊吃一邊脫了好幾次
      bg: 'bg-leaves-day.jpg',
      actors: [
        { id: 'cpCater', pose: 'tight', x: 32, y: 80, h: 34 },
        { id: 'cpLb', pose: 'chin', x: 79, y: 87, h: 24 }
      ],
      cues: [
        { l: 0, at: 1.5, id: 'cpCater', anim: 'hop' },                // 「越吃越大」
        { l: 0, at: 2.4, id: 'cpCater', anim: 'wiggle' },             // 「皮變太緊了」
        { l: 1, id: 'cpCater', anim: 'hop' },                         // 「哎呀」
        { l: 1, at: 1.5, id: 'cpCater', anim: 'wiggle' },             // 「好緊！」
        { l: 2, at: 0.2, id: 'cpCater', anim: 'wiggle' },             // 「脫掉舊的皮」
        { l: 2, at: 0.7, id: 'cpCater', anim: 'wiggle' },
        { l: 2, at: 1.3, fx: 'puff', x: 30, y: 66 },
        { l: 2, at: 1.4, id: 'cpCater', pose: 'molt', x: 35, y: 81, h: 27, anim: 'hop' },  // 「裡面是一層新的皮」
        { l: 2, at: 2.4, fx: 'sparkle', x: 42, y: 62 },
        { l: 3, id: 'cpLb', pose: 'clap', x: 79, y: 90, h: 27, anim: 'hop' },  // 「哇，妳換新衣服了！」
        { l: 3, at: 0.9, fx: 'sparkle', id: 'cpLb' },
        { l: 4, at: 1.1, id: 'cpCater', anim: 'nod' },                // 「一邊吃」
        { l: 4, at: 1.8, id: 'cpCater', anim: 'wiggle' },             // 「一邊脫皮」
        { l: 4, at: 2.6, id: 'cpCater', anim: 'wiggle' },             // 「脫了好幾次」
        { l: 4, at: 3.1, id: 'cpCater', anim: 'wiggle' }
      ]
    },
    { // 5 開滿花的草地：蝴蝶阿姨飛到右上的橘子花上，對左下葉子上的毛毛蟲微笑；靠過去說悄悄話；毛毛蟲歪頭問
      bg: 'bg-meadow.jpg',
      actors: [
        { id: 'cpCater', pose: 'lookup', x: 23, y: 80, h: 30 },
        { id: 'cpAunt', pose: 'smile', x: 112, y: 12, h: 26, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.8, id: 'cpAunt', x: 81, y: 39, h: 27, dur: 2.0 },      // 「一隻漂亮的蝴蝶飛過來」
        { l: 0, at: 2.9, id: 'cpAunt', loop: 'none' },
        { l: 0, at: 2.0, fx: 'sparkle', x: 78, y: 18 },
        { l: 1, id: 'cpCater', anim: 'nod' },                         // 「好美喔！」
        { l: 1, at: 0.4, fx: 'hearts', id: 'cpCater' },
        { l: 1, at: 1.9, id: 'cpCater', anim: 'hop' },                // 「我也好想飛」
        { l: 2, id: 'cpAunt', anim: 'nod' },                          // 「小毛毛蟲」
        { l: 2, at: 1.3, id: 'cpAunt', anim: 'nod' },                 // 「多吃葉子」
        { l: 2, at: 2.4, id: 'cpAunt', anim: 'nod' },                 // 「多休息」
        { l: 3, id: 'cpAunt', pose: 'whisper', x: 79, y: 41, dur: 0.6 },  // 「以後，妳會知道一個大祕密喔！」
        { l: 3, at: 1.2, fx: 'sparkle', x: 48, y: 46 },
        { l: 4, id: 'cpCater', pose: 'ask', h: 31, anim: 'hop' },     // 「祕密？」
        { l: 4, at: 0.2, fx: 'sparkle', id: 'cpCater' },
        { l: 4, at: 1.2, id: 'cpCater', anim: 'nod' }                 // 「是什麼祕密呢？」
      ]
    },
    { // 6 傍晚的細樹枝：又大又胖的毛毛蟲不吃了，爬上直直的樹枝側面、頭朝上，用絲把自己綁好；瓢蟲在右邊葉子上擔心地看
      bg: 'bg-twig-dusk.jpg',
      actors: [
        { id: 'cpCater', pose: 'full', x: 15, y: 94, h: 16 },
        { id: 'cpLb', pose: 'worry', x: 72, y: 92, h: 26 }
      ],
      cues: [
        { l: 0, at: 0.7, id: 'cpCater', anim: 'wiggle' },             // 「又大又胖了」
        { l: 0, at: 3.2, id: 'cpCater', anim: 'nod' },                // 「牠不吃了」
        { l: 1, at: 0.6, id: 'cpCater', anim: 'nod' },                // 「我吃飽了」
        { l: 1, at: 2.0, fx: 'zzz', id: 'cpCater' },                  // 「想要安靜一下」
        { l: 2, at: 0.2, id: 'cpCater', x: 24, y: 92, dur: 0.8 },     // 「牠爬到樹枝上」
        { l: 2, at: 1.0, id: 'cpCater', pose: 'silk', x: 32.7, y: 72, h: 40, dur: 0.6 },
        { l: 2, at: 1.8, fx: 'sparkle', x: 29, y: 50 },               // 「用絲把自己綁好」
        { l: 2, at: 2.6, id: 'cpCater', anim: 'wiggle' },
        { l: 3, id: 'cpLb', anim: 'hop' },                            // 「毛毛蟲」
        { l: 3, at: 1.1, id: 'cpLb', anim: 'wiggle' }                 // 「妳要做什麼呀？」
      ]
    },
    { // 7 第二天早上：最後一次脫皮變成綠色的蛹（頭朝上靠在樹枝上、腰上一圈白絲）；瓢蟲飛起來把耳朵貼在蛹上聽
      bg: 'bg-twig-morning.jpg',
      actors: [
        { id: 'cpCater', pose: 'silk', x: 32.7, y: 72, h: 40, loop: 'none' },
        { id: 'cpLb', pose: 'curious', x: 72, y: 92, h: 26 }
      ],
      cues: [
        { l: 0, at: 1.4, id: 'cpCater', anim: 'wiggle' },             // 「最後一次脫皮」
        { l: 0, at: 2.4, fx: 'puff', x: 34, y: 52 },
        { l: 0, at: 2.5, id: 'cpCater', pose: 'pupa', x: 34, h: 36, loop: 'still' }, // 「變成了一個蛹」
        { l: 0, at: 2.6, fx: 'sparkle', x: 35, y: 44 },
        { l: 1, at: 1.4, id: 'cpLb', anim: 'nod' },                   // 「也不太會動」
        { l: 2, id: 'cpLb', pose: 'listen', x: 46, y: 62, h: 24, loop: 'float', dur: 0.9 },  // 「毛毛蟲，妳在裡面嗎？」
        { l: 3, at: 0.2, id: 'cpCater', anim: 'wiggle' },             // 「在蛹的裡面」
        { l: 3, at: 1.6, fx: 'sparkle', id: 'cpCater' },              // 「毛毛蟲正在慢慢地變」
        { l: 3, at: 2.8, id: 'cpCater', anim: 'wiggle' }
      ]
    },
    { // 8 好多天以後的早上：瓢蟲拿著一朵小花來，揮手說早安；蛹的顏色變深，透出翅膀的花紋
      bg: 'bg-twig-morning.jpg',
      actors: [
        { id: 'cpCater', pose: 'pupa', x: 34, y: 72, h: 36, loop: 'still' },
        { id: 'cpLb', pose: 'flower', x: 110, y: 92, h: 27 }
      ],
      cues: [
        { l: 0, at: 1.6, fx: 'sparkle', x: 60, y: 30 },               // 「過了一天，又一天」
        { l: 0, at: 2.3, id: 'cpLb', x: 66, dur: 1.6 },               // 「瓢蟲天天來看蛹」
        { l: 1, id: 'cpLb', anim: 'hop' },                            // 「蛹，早安！」
        { l: 1, at: 1.4, id: 'cpLb', anim: 'nod' },                   // 「妳今天好嗎？」
        { l: 1, at: 1.6, fx: 'hearts', id: 'cpLb' },
        { l: 2, at: 0.6, fx: 'sparkle', x: 35, y: 44 },               // 「蛹的顏色變深了」
        { l: 2, at: 0.7, id: 'cpCater', pose: 'dark', x: 34, y: 68.5, h: 32.5 },
        { l: 2, at: 2.4, fx: 'sparkle', x: 35, y: 50 },               // 「漂亮的花紋」
        { l: 2, at: 2.6, id: 'cpLb', anim: 'hop' }
      ]
    },
    { // 9 陽光照在樹枝上：蛹裂開，一隻戴粉紅蝴蝶結的蝴蝶爬出來抓著空殼；瓢蟲嚇一跳往後退；是我呀！
      bg: 'bg-twig-sun.jpg',
      actors: [
        { id: 'cpCater', pose: 'dark', x: 34, y: 68.5, h: 32.5, loop: 'still' },
        { id: 'cpLb', pose: 'curious', x: 64, y: 92, h: 26 }
      ],
      cues: [
        { l: 0, at: 1.0, id: 'cpCater', anim: 'wiggle' },             // 「蛹裂開了」
        { l: 0, at: 1.5, id: 'cpCater', anim: 'wiggle' },
        { l: 0, at: 1.8, fx: 'sparkle', x: 36, y: 34 },
        { l: 1, at: 0.4, fx: 'puff', x: 34, y: 30 },                  // 「一隻蝴蝶」
        { l: 1, at: 0.5, id: 'cpCater', pose: 'emerge', x: 35.5, h: 52, loop: 'none', anim: 'hop' },  // 「從裡面爬了出來！」
        { l: 1, at: 1.4, fx: 'sparkle', x: 38, y: 20 },
        { l: 2, id: 'cpLb', pose: 'startle', x: 74, y: 91, h: 27, dur: 0.4, anim: 'hop' },  // 「咦？妳是誰呀？」
        { l: 2, at: 1.2, id: 'cpLb', anim: 'wiggle' },
        { l: 3, id: 'cpCater', anim: 'hop' },                         // 「是我呀！」
        { l: 3, at: 1.0, fx: 'hearts', id: 'cpCater' },               // 「我是毛毛蟲！」
        { l: 3, at: 1.4, id: 'cpLb', pose: 'curious', h: 26 }
      ]
    },
    { // 10 暖暖的上午：蝴蝶攀在空蛹殼旁等皺皺的翅膀變乾；翅膀完全打開，又大又美；瓢蟲拍手
      bg: 'bg-twig-sun.jpg',
      actors: [
        { id: 'cpShell', pose: 'empty', x: 34, y: 68.5, h: 32.5, loop: 'still' },
        { id: 'cpCater', pose: 'dry', x: 43, y: 74, h: 32 },
        { id: 'cpLb', pose: 'curious', x: 72, y: 92, h: 26 }
      ],
      cues: [
        { l: 0, at: 1.0, fx: 'sparkle', x: 43, y: 56 },               // 「翅膀」
        { l: 0, at: 1.8, id: 'cpCater', anim: 'wiggle' },             // 「又濕又皺」
        { l: 1, at: 0.9, id: 'cpCater', anim: 'nod' },                // 「我要等翅膀變乾」
        { l: 1, at: 2.0, id: 'cpCater', anim: 'nod' },
        { l: 2, at: 0.6, id: 'cpCater', anim: 'wiggle' },             // 「等了一下」
        { l: 2, at: 1.3, id: 'cpCater', pose: 'open', x: 46, y: 72, h: 36, anim: 'hop' },  // 「翅膀打開了」
        { l: 2, at: 1.4, fx: 'sparkle', x: 46, y: 50 },
        { l: 2, at: 2.6, fx: 'sparkle', x: 36, y: 44 },               // 「又大又美！」
        { l: 2, at: 2.8, id: 'cpLb', pose: 'clap', h: 27, anim: 'hop' },
        { l: 3, id: 'cpLb', anim: 'hop' },                            // 「原來」
        { l: 3, at: 1.6, fx: 'sparkle', id: 'cpLb' },                 // 「這就是妳的祕密！」
        { l: 3, at: 1.7, id: 'cpCater', anim: 'hop' }
      ]
    },
    { // 11 花園（cpBg）：蝴蝶張開翅膀說出祕密；停到紅花上用吸管嘴喝花蜜，瓢蟲坐在黃花前面；
      //    最後一格（書頁背景）：早上的橘子樹，蝴蝶在大葉子上留下一顆卵，低頭對卵微笑
      bg: 'bg-branch-morning.jpg',
      actors: [
        { id: 'cpBg', pose: 'garden', x: 50, y: 100, h: 100, loop: 'still' },
        { id: 'cpCater', pose: 'open', x: 30, y: 101, h: 56 },
        { id: 'cpLb', pose: 'chin', x: 72, y: 100.5, h: 28 },
        { id: 'cpEgg', pose: 'egg', x: 28, y: 75, h: 15, hidden: true }
      ],
      cues: [
        { l: 0, id: 'cpCater', anim: 'hop' },                         // 「對！」
        { l: 0, at: 1.0, fx: 'sparkle', x: 30, y: 48 },               // 「我的祕密」
        { l: 0, at: 2.6, id: 'cpCater', anim: 'hop' },                // 「會變成蝴蝶！」
        { l: 0, at: 2.8, fx: 'hearts', id: 'cpCater' },
        { l: 1, at: 0.3, id: 'cpCater', pose: 'sip', x: 28, y: 100.5, h: 62, anim: 'hop' },  // 「蝴蝶飛到花上」
        { l: 1, at: 2.0, id: 'cpCater', anim: 'nod' },                // 「像吸管的嘴巴」
        { l: 1, at: 2.8, id: 'cpCater', anim: 'nod' },                // 「喝花蜜」
        { l: 1, at: 3.0, fx: 'hearts', id: 'cpCater' },
        { l: 1, at: 2.2, id: 'cpLb', anim: 'nod' },
        { l: 2, id: 'cpCater', hide: true },                          // 「後來」：換到橘子樹
        { l: 2, id: 'cpLb', hide: true },
        { l: 2, at: 0.1, id: 'cpBg', hide: true },
        { l: 2, at: 0.4, id: 'cpCater', pose: 'mom', x: 41, y: 72, h: 34, dur: 0.05 },
        { l: 2, at: 0.5, id: 'cpCater', show: true },                 // 「牠也在橘子葉上」
        { l: 2, at: 2.8, id: 'cpEgg', show: true, anim: 'hop' },      // 「留下很小的蛋」
        { l: 2, at: 2.9, fx: 'sparkle', x: 28, y: 56 },
        { l: 3, id: 'cpCater', anim: 'nod' },                         // 「小寶寶」
        { l: 3, at: 0.4, fx: 'hearts', x: 30, y: 58 },
        { l: 3, at: 2.0, id: 'cpEgg', anim: 'wiggle' },               // 「你們也會知道」
        { l: 3, at: 3.0, id: 'cpCater', anim: 'nod' },                // 「這個祕密喔！」
        { l: 3, at: 3.2, fx: 'sparkle', id: 'cpEgg' }
      ]
    }
  ]
});
