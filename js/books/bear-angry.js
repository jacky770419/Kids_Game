/* 小熊生氣了：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 bear-angry-script.js。
   小熊、熊媽媽是《小熊不想睡覺》（bear-bedtime）那一套，大小照那本：小熊站著 h 46、熊媽媽站著 h 62，坐姿用 k 縮。
   小青蛙是《小熊的抱抱》那隻，比小熊小很多（h 22，頭大約到小熊肚子）。
   客廳四張背景同一個構圖：左邊木門（門洞 x 10–26、y 15–62），中間地毯 x 10–84、y 66–97，右邊沙發 x 64–88、y 40–66。
   bg-living-mess 左邊門口有一小堆倒下的積木（x 1–14、y 64–74），第 3～6 頁小青蛙坐在它右邊（x 20、y 80）。
   mama-bear-hold 是熊媽媽蹲著握小熊的手（兩隻一張圖），算熊媽媽的姿勢 hold；小熊在圖的左半邊，頭頂約 y 50。
   frog-jump 原圖面朝左，從左邊門口跳進來要 flip。灰色小雲 baCloud 是道具，放小熊頭上，第 5 頁縮小，第 6 頁起不放。
   角色 id 一律 ba 開頭。 */
StoryData.addBook('bear-angry', {
  color: '#F4A3A0',
  cover: { bg: 'bg-living-mess.jpg', actor: 'baBear', pose: 'stomp' },
  voices: {
    '小熊': { actor: 'baBear', color: '#E9B98A' },
    '熊媽媽': { actor: 'baMama', color: '#F7B8CB' },
    '小青蛙': { actor: 'baFrog', color: '#B5E07A' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉，表情平常的放第一個
    baBear: {
      calm: { src: 'bear-calm.png' },
      build: { src: 'bear-build.png', k: 0.82 },     // 坐著、雙手舉積木往左上
      gasp: { src: 'bear-gasp.png', k: 0.8 },
      stomp: { src: 'bear-stomp.png' },              // 臉漲紅、抬腳跺地，朝左
      breathe: { src: 'bear-breathe.png', k: 0.8 },  // 坐著吸氣，朝右
      count: { src: 'bear-count.png', k: 0.8 },      // 坐著比三根手指
      hug: { src: 'bear-frog-hug.png' }              // 連小青蛙（在右邊）
    },
    baMama: {
      clap: { src: 'mama-clap.png' },
      hold: { src: 'mama-bear-hold.png' },           // 蹲著握小熊的手（連小熊，小熊在左）
      breathe: { src: 'mama-breathe.png', k: 0.8 },  // 坐著，朝左
      count: { src: 'mama-count.png', k: 0.8 }       // 坐著比三根手指，朝左
    },
    baFrog: {
      watch: { src: 'frog-watch.png' },              // 蹲坐、往右上看
      jump: { src: 'frog-jump.png', left: true },    // 往前飛撲，原圖面朝左
      freeze: { src: 'frog-freeze.png' },
      breathe: { src: 'frog-breathe.png' },
      sorry: { src: 'frog-sorry.png', k: 1.08 }      // 站著低頭合十
    },
    // 道具：積木塔（高塔、倒下來的那一瞬間、新的更高的塔）
    baTower: {
      tall: { src: 'tower-tall.png' },
      fall: { src: 'tower-fall.png' },               // 底座在圖的左下，往右上倒
      'new': { src: 'tower-new.png' }
    },
    // 道具：生氣時頭上的灰色小雲
    baCloud: {
      grey: { src: 'cloud-grey.png' }
    }
  },
  taps: {
    baBear: ['hop', 'hearts'],
    baMama: ['nod', 'hearts'],
    baFrog: ['hop', 'sparkle'],
    baTower: ['wiggle', 'sparkle'],
    baCloud: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 白天客廳：小熊坐在地毯上疊積木，塔一塊一塊變高
      bg: 'bg-living.jpg',
      actors: [
        { id: 'baTower', pose: 'tall', x: 38, y: 88, h: 46, loop: 'still' },
        { id: 'baBear', pose: 'build', x: 58, y: 94, h: 46 }
      ],
      cues: [
        { l: 0, at: 1.0, id: 'baBear', anim: 'nod' },
        { l: 1, at: 0.1, id: 'baTower', h: 51, dur: 0.4 },                 // 「一塊」
        { l: 1, at: 0.1, id: 'baBear', anim: 'nod' },
        { l: 1, at: 0.9, id: 'baTower', h: 56, dur: 0.4 },                 // 「兩塊」
        { l: 1, at: 0.9, id: 'baBear', anim: 'nod' },
        { l: 1, at: 1.7, id: 'baTower', h: 60, dur: 0.4 },                 // 「三塊」
        { l: 1, at: 1.7, id: 'baBear', anim: 'nod' },
        { l: 1, at: 2.8, id: 'baTower', h: 64, dur: 1.0 },                 // 「越來越高」
        { l: 1, at: 3.0, fx: 'sparkle', x: 38, y: 26 },
        { l: 2, id: 'baBear', anim: 'hop' },                                // 「我的塔好高！」
        { l: 2, at: 1.6, fx: 'sparkle', x: 38, y: 24 },                    // 「碰到天花板」
        { l: 2, at: 1.8, id: 'baTower', anim: 'wiggle' }
      ]
    },
    { // 2 門打開，小青蛙從左邊門口跳進來，撞到塔底，轟隆倒了；小熊嚇一跳
      bg: 'bg-living-door.jpg',
      actors: [
        { id: 'baTower', pose: 'tall', x: 38, y: 88, h: 64, loop: 'still' },
        { id: 'baBear', pose: 'build', x: 58, y: 94, h: 46 },
        { id: 'baFrog', pose: 'jump', x: 18, y: 62, h: 9, flip: true, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.2, id: 'baFrog', show: true, anim: 'hop' },          // 「小青蛙跳進來了」
        { l: 0, at: 1.3, id: 'baFrog', x: 26, y: 90, h: 14, dur: 0.9 },
        { l: 1, id: 'baFrog', anim: 'hop' },                                // 「小熊，我來找你玩！」
        { l: 1, at: 1.0, id: 'baFrog', anim: 'hop' },
        { l: 2, id: 'baFrog', x: 33, y: 91, dur: 0.25, anim: 'hop' },      // 「咚！」撞到塔底
        { l: 2, at: 0.2, id: 'baTower', anim: 'wiggle' },
        { l: 2, at: 1.2, id: 'baTower', anim: 'wiggle' },
        { l: 2, at: 1.3, id: 'baBear', anim: 'nod' },
        { l: 3, id: 'baTower', pose: 'fall', x: 48, anim: 'wiggle' },      // 「轟隆」
        { l: 3, at: 0.05, id: 'baBear', pose: 'gasp', anim: 'hop' },
        { l: 3, at: 0.2, fx: 'sparkle', x: 50, y: 36 },
        { l: 3, at: 1.0, id: 'baFrog', pose: 'freeze', x: 29, h: 20, y: 92, anim: 'wiggle' }
      ]
    },
    { // 3 積木散一地：小熊臉變紅、跺腳，頭上冒出灰色小雲；小青蛙坐在門口那堆積木旁不敢動
      bg: 'bg-living-mess.jpg',
      actors: [
        { id: 'baFrog', pose: 'freeze', x: 20, y: 80, h: 22 },
        { id: 'baBear', pose: 'stomp', x: 55, y: 95, h: 46 },
        { id: 'baCloud', pose: 'grey', x: 54, y: 51, h: 14, hidden: true, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'baBear', anim: 'wiggle' },                   // 「臉一下子變紅了」
        { l: 0, at: 1.6, id: 'baCloud', show: true, anim: 'hop' },
        { l: 1, at: 0.4, id: 'baBear', anim: 'hop' },                      // 「用力跺腳」
        { l: 1, at: 0.8, id: 'baBear', anim: 'hop' },
        { l: 1, at: 1.6, id: 'baCloud', anim: 'wiggle' },                  // 「好想大叫」
        { l: 2, id: 'baBear', anim: 'wiggle' },                             // 「我的塔，我的塔！」
        { l: 2, at: 0.9, id: 'baBear', anim: 'hop' },
        { l: 2, at: 0.9, id: 'baCloud', anim: 'wiggle' },
        { l: 3, at: 0.5, id: 'baFrog', anim: 'wiggle' }                    // 「不敢動了」
      ]
    },
    { // 4 媽媽蹲在小熊旁邊握他的手；小熊鼓著臉、頭上還有雲；小青蛙坐在積木堆旁安靜看
      bg: 'bg-living-mess.jpg',
      actors: [
        { id: 'baFrog', pose: 'watch', x: 20, y: 80, h: 22 },
        { id: 'baMama', pose: 'hold', x: 66, y: 96, h: 62 },
        { id: 'baCloud', pose: 'grey', x: 54, y: 51, h: 13, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 1.3, id: 'baMama', anim: 'nod' },                      // 「蹲在小熊旁邊」
        { l: 1, id: 'baMama', anim: 'nod' },                                // 「你好生氣，對不對？」
        { l: 1, at: 2.0, id: 'baMama', anim: 'nod' },
        { l: 2, id: 'baCloud', anim: 'wiggle' },                            // 「對！我好生氣」
        { l: 2, at: 0.6, id: 'baMama', anim: 'wiggle' },
        { l: 2, at: 1.7, id: 'baCloud', anim: 'wiggle' },
        { l: 3, id: 'baMama', anim: 'nod' },                                // 「生氣沒有關係」
        { l: 3, at: 1.0, fx: 'hearts', x: 70, y: 40 },
        { l: 3, at: 2.8, id: 'baFrog', anim: 'nod' }                       // 「深呼吸」
      ]
    },
    { // 5 一起深呼吸：吸氣大家鼓起來、吐氣扁下去；小熊頭上的雲越來越小
      bg: 'bg-living-mess.jpg',
      actors: [
        { id: 'baFrog', pose: 'breathe', x: 20, y: 80, h: 22 },
        { id: 'baBear', pose: 'breathe', x: 46, y: 95, h: 46 },
        { id: 'baMama', pose: 'breathe', x: 74, y: 96, h: 62 },
        { id: 'baCloud', pose: 'grey', x: 45, y: 57, h: 9, loop: 'float' }
      ],
      cues: [
        { l: 0, id: 'baMama', h: 65, dur: 1.2 },                             // 「吸氣，肚子鼓起來」
        { l: 0, id: 'baBear', h: 48, dur: 1.2 },
        { l: 0, id: 'baFrog', h: 23, dur: 1.2 },
        { l: 1, id: 'baMama', h: 62, dur: 1.6 },                             // 「吐氣，肚子扁下去」
        { l: 1, id: 'baBear', h: 46, dur: 1.6 },
        { l: 1, id: 'baFrog', h: 22, dur: 1.6 },
        { l: 2, id: 'baBear', h: 48, dur: 0.8 },                             // 「吸氣」
        { l: 2, id: 'baFrog', h: 23, dur: 0.8 },
        { l: 2, at: 1.1, id: 'baBear', h: 46, dur: 0.8 },                    // 「吐氣」
        { l: 2, at: 1.1, id: 'baFrog', h: 22, dur: 0.8 },
        { l: 2, at: 1.2, fx: 'puff', x: 52, y: 70 },
        { l: 2, at: 1.2, id: 'baCloud', h: 7, dur: 0.8 },
        { l: 2, at: 2.5, id: 'baBear', h: 48, dur: 0.8 },                    // 「吸氣」
        { l: 2, at: 2.5, id: 'baFrog', h: 23, dur: 0.8 },
        { l: 2, at: 3.6, id: 'baBear', h: 46, dur: 0.8 },                    // 「吐氣」
        { l: 2, at: 3.6, id: 'baFrog', h: 22, dur: 0.8 },
        { l: 2, at: 3.7, fx: 'puff', x: 52, y: 70 },
        { l: 2, at: 3.7, id: 'baCloud', h: 5.5, dur: 0.8 },
        { l: 3, at: 0.5, id: 'baBear', anim: 'nod' },                       // 「臉慢慢不紅了」
        { l: 3, at: 1.2, id: 'baCloud', h: 4, dur: 1.0 }
      ]
    },
    { // 6 慢慢算到三：媽媽和小熊比手指；雲不見了；小青蛙在旁邊看
      bg: 'bg-living-mess.jpg',
      actors: [
        { id: 'baFrog', pose: 'watch', x: 20, y: 80, h: 22 },
        { id: 'baBear', pose: 'count', x: 46, y: 95, h: 46 },
        { id: 'baMama', pose: 'count', x: 74, y: 96, h: 62 }
      ],
      cues: [
        { l: 0, id: 'baMama', anim: 'nod' },                                // 「慢慢算到三」
        { l: 0, at: 2.3, id: 'baMama', anim: 'nod' },
        { l: 1, id: 'baBear', anim: 'nod' },                                // 「一」
        { l: 1, at: 0.9, id: 'baBear', anim: 'nod' },                      // 「二」
        { l: 1, at: 1.9, id: 'baBear', anim: 'nod' },                      // 「三」
        { l: 1, at: 2.1, fx: 'sparkle', id: 'baBear' },
        { l: 2, at: 1.0, fx: 'hearts', id: 'baBear' },                     // 「心慢慢平靜下來」
        { l: 3, id: 'baMama', anim: 'nod' },                                // 「告訴小青蛙」
        { l: 3, at: 0.8, id: 'baFrog', anim: 'hop' },
        { l: 3, at: 1.6, id: 'baBear', anim: 'nod' }
      ]
    },
    { // 7 小青蛙低頭合十道歉；小熊站在牠前面，已經平靜
      bg: 'bg-living-mess.jpg',
      actors: [
        { id: 'baFrog', pose: 'sorry', x: 31, y: 90, h: 24 },
        { id: 'baBear', pose: 'calm', x: 56, y: 93, h: 46 }
      ],
      cues: [
        { l: 0, id: 'baBear', anim: 'nod' },                                // 「小青蛙，我生氣了」
        { l: 0, at: 2.3, id: 'baBear', anim: 'nod' },                      // 「因為我的塔倒了」
        { l: 1, id: 'baFrog', anim: 'nod' },                                // 「對不起」
        { l: 1, at: 1.2, id: 'baFrog', anim: 'nod' },
        { l: 2, id: 'baFrog', anim: 'hop' },                                // 「我幫你一起蓋」
        { l: 3, id: 'baBear', anim: 'hop' },                                // 「好啊！」
        { l: 3, at: 0.2, fx: 'hearts', x: 44, y: 52 }
      ]
    },
    { // 8 傍晚：新的更高的塔蓋好了，小熊和小青蛙抱在一起笑，媽媽在旁邊拍手
      bg: 'bg-living-dusk.jpg',
      actors: [
        { id: 'baBear', pose: 'hug', x: 28, y: 95, h: 48 },
        { id: 'baTower', pose: 'new', x: 52, y: 86, h: 66, loop: 'still', hidden: true },
        { id: 'baMama', pose: 'clap', x: 78, y: 96, h: 62 }
      ],
      cues: [
        { l: 0, at: 2.2, id: 'baTower', show: true, anim: 'hop' },        // 「一座新的塔」
        { l: 0, at: 2.4, fx: 'sparkle', x: 52, y: 22 },
        { l: 1, id: 'baBear', anim: 'hop' },                                // 「一起蓋，真好玩！」
        { l: 1, at: 1.1, fx: 'hearts', id: 'baBear' },
        { l: 2, id: 'baMama', anim: 'nod' },                                // 「說出來」
        { l: 2, at: 1.6, id: 'baMama', anim: 'hop' },
        { l: 3, at: 0.4, fx: 'sparkle', x: 50, y: 50 },                    // 對著聽故事的小孩說
        { l: 4, id: 'baBear', h: 50, dur: 0.6 },                             // 「吸氣」
        { l: 4, id: 'baMama', h: 64, dur: 0.6 },
        { l: 4, at: 0.8, id: 'baBear', h: 48, dur: 0.8 },                    // 「吐氣」
        { l: 4, at: 0.8, id: 'baMama', h: 62, dur: 0.8 },
        { l: 4, at: 2.3, id: 'baBear', anim: 'nod' },                      // 「一」
        { l: 4, at: 3.0, id: 'baMama', anim: 'nod' },                      // 「二」
        { l: 4, at: 3.8, id: 'baTower', anim: 'hop' },                     // 「三」
        { l: 4, at: 3.9, fx: 'hearts', x: 50, y: 40 }
      ]
    }
  ]
});
