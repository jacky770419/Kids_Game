/* 撲通撲通的心臟：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 heart-script.js。
   角色全是新的：小卉（htHui）、心臟（htHeart）、紅血球（htRbc）；透明圓圈 htBubble、胸口小圖卡 htMap 是道具（不說話、不呼吸）。
   小卉的圓相框（frame-wow／frame-breathe，黃框白底連人一起）算小卉的姿勢，第 5、6 頁「外面的小卉」放左下角。
   院子頁的「看進胸口裡」：htBubble（尖角在左下）放在小卉右上方、尖角指著她胸口，心臟／紅血球縮小疊在圓圈裡面。
     前後照 y 排（z＝y×10），圓圈裡的角色腳比圓圈的底（尖角尖端）高，會被圓圈蓋住，所以圓圈裡的角色寫 z: 200（story.js 的前後微調）。
   高度：小卉站姿 h 46；坐著的 listen k 0.72、fist k 0.75、sit k 0.86，彎腰喘氣的 pant k 0.9，跑 run／dash k 0.95；
     躺著的 lie 直接給 h。
   字幕圓框用第一個姿勢的臉：小卉 rope、心臟 hello、紅血球 load（帽子和臉在上半）。
   方向：小卉 rope／listen／fist／squeeze／open／finger／pant 朝右，run／dash 往右跑，lie 頭在左，sit 抬頭往右上看；
     frame-wow 往右上看；心臟 fist 往左伸拳頭、wave 往左揮手、push 往右推，其他正面；
     紅血球 load 袋子在左邊、run 往右推大袋子、stroll 往右散步、tired 正面彎腰（袋子在右）。
   背景：bg-yard 小樹 x 0–33、y 0–62，圍籬 y 40–60，草地 y 60 以下全空；bg-yard-run 同構圖（虛線跑道 x 6–94、y 42–80）；
     bg-yard-pm 草地 y 72 以下，右上天空 x 40–100、y 0–50 空；
     bg-blood-river 紅色的河從左上（x 0–30、y 0–35）彎到右下（x 80–100、y 45–95），左下到中下 y 55 以下空；
     bg-lungs 兩片肺 x 0–40、y 13–69（氣管 x 18–24 從頂端下來），河從 x 40、y 40–55 往右，x 72 分兩叉：
     上叉到右上小手（x 90–100、y 0–15）、下叉到右下小腳丫（x 90–100、y 68–88）；左下 y 70 以下空。
   頁點蓋住畫面最上面約 7%：圓圈頂端都在 y 18 以下。 */
StoryData.addBook('heart', {
  color: '#FF8F8F',
  cover: { bg: 'bg-yard.jpg', actor: 'htHeart', pose: 'hello' },
  voices: {
    '小卉': { actor: 'htHui', color: '#8EC2F5' },
    '心臟': { actor: 'htHeart', color: '#FF8F8F' },
    '紅血球': { actor: 'htRbc', color: '#FFD27A' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    htHui: {
      rope: { src: 'hui-rope.png' },                     // 剛跳完繩，一手拿跳繩、一手放胸口
      listen: { src: 'hui-listen.png', k: 0.8 },        // 盤腿坐、側耳聽
      fist: { src: 'hui-fist.png', k: 0.82 },            // 坐著，右手舉拳頭到眼前
      squeeze: { src: 'hui-squeeze.png' },               // 站著，拳頭握緊
      open: { src: 'hui-open.png' },                     // 同一個姿勢，手張開
      frameWow: { src: 'hui-frame-wow.png' },            // 圓相框：雙手摸臉頰、張大嘴往右上看
      frameBreathe: { src: 'hui-frame-breathe.png' },    // 圓相框：閉眼吸一大口氣
      finger: { src: 'hui-finger.png' },                 // 舉一根手指、一手扠腰
      run: { src: 'hui-run.png', k: 0.95 },              // 往右快樂地跑
      pant: { src: 'hui-pant.png', k: 0.9 },             // 彎腰喘氣、一手放胸口
      dash: { src: 'hui-dash.png', k: 0.88 },            // 大步往右衝（很寬）
      lie: { src: 'hui-lie.png' },                       // 仰躺，頭在左（連旁邊的跳繩）
      sit: { src: 'hui-sit-happy.png', k: 0.86 }         // 坐著、雙手放胸口、往右上看
    },
    htHeart: {
      hello: { src: 'heart-hello.png' },                 // 兩手扠腰打招呼
      fist: { src: 'heart-fist.png' },                   // 往左伸出小拳頭
      squeeze: { src: 'heart-squeeze.png' },             // 用力一擠（四周放射線）
      push: { src: 'heart-push.png' },                   // 往右用力推
      fast: { src: 'heart-fast.png' },                   // 跳得好用力、冒汗
      wave: { src: 'heart-wave.png' },                   // 往左溫和地揮手
      rest: { src: 'heart-rest.png' }                    // 閉眼、輕輕地跳
    },
    htRbc: {
      load: { src: 'rbc-load.png' },                     // 把藍色光點裝進袋子（袋子在左）
      hello: { src: 'rbc-hello.png' },                   // 揮手打招呼
      run: { src: 'rbc-run.png' },                       // 往右推著鼓鼓的大袋子跑（很寬）
      tired: { src: 'rbc-tired.png' },                   // 扶膝蓋吐舌頭喘氣（袋子在右）
      stroll: { src: 'rbc-stroll.png' }                  // 往右散步、打哈欠
    },
    htBubble: {
      still: { src: 'bubble.png' }                       // 看進胸口裡的透明圓圈（尖角在左下）
    },
    htMap: {
      still: { src: 'body-map.png' }                     // 胸口小圖卡：心臟送血到頭、手、腳再繞回來
    }
  },
  taps: {
    htHui: ['hop', 'hearts'],
    htHeart: ['wiggle', 'hearts'],
    htRbc: ['hop', 'sparkle'],
    htBubble: ['nod', 'sparkle'],
    htMap: ['nod', 'sparkle']
  },
  pages: [
    { // 1 早上的院子：小卉跳完繩，手放胸口——咦？胸口裡有東西在跳
      bg: 'bg-yard.jpg',
      actors: [
        { id: 'htHui', pose: 'rope', x: 44, y: 94, h: 46 }
      ],
      cues: [
        { l: 0, at: 1.2, id: 'htHui', anim: 'hop' },                     // 「跳繩」
        { l: 0, at: 2.0, id: 'htHui', anim: 'hop' },                     // 「跳了」
        { l: 0, at: 2.7, id: 'htHui', anim: 'hop' },                     // 「好多下」
        { l: 1, at: 0.3, id: 'htHui', anim: 'nod' },                     // 「停下來」
        { l: 1, at: 1.9, fx: 'sparkle', x: 46, y: 70 },                  // 「胸口」
        { l: 2, id: 'htHui', anim: 'wiggle' },                           // 「咦？」
        { l: 2, at: 2.9, fx: 'hearts', x: 46, y: 70 },                   // 「有東西在跳！」
        { l: 2, at: 2.9, id: 'htHui', anim: 'hop' }
      ]
    },
    { // 2 小卉坐在草地上側耳聽；撲通撲通，透明圓圈裡的心臟扠腰打招呼
      bg: 'bg-yard.jpg',
      actors: [
        { id: 'htHui', pose: 'listen', x: 30, y: 94, h: 46 },
        { id: 'htBubble', pose: 'still', x: 49, y: 76, h: 42, loop: 'still', hidden: true },
        { id: 'htHeart', pose: 'hello', x: 50, y: 65.5, h: 24, z: 200, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'htHui', anim: 'nod' },                     // 「仔細聽」
        { l: 0, at: 2.6, id: 'htBubble', show: true },                   // 「撲通」
        { l: 0, at: 2.7, id: 'htHeart', show: true, anim: 'wiggle' },
        { l: 0, at: 3.4, id: 'htHeart', anim: 'wiggle' },                // 「撲通」
        { l: 1, at: 1.4, id: 'htHeart', anim: 'hop' },                   // 「她的心臟」
        { l: 1, at: 1.5, fx: 'sparkle', id: 'htHeart' },
        { l: 2, id: 'htHeart', anim: 'hop' },                            // 「嗨，小卉！」
        { l: 2, at: 0.6, id: 'htHui', anim: 'hop' },
        { l: 2, at: 3.0, id: 'htHeart', anim: 'nod' }                    // 「就住在這裡面」
      ]
    },
    { // 3 小卉歪頭問；心臟說在工作，伸出小拳頭：我跟妳的拳頭差不多大
      bg: 'bg-yard.jpg',
      actors: [
        { id: 'htHui', pose: 'listen', x: 30, y: 94, h: 46 },
        { id: 'htBubble', pose: 'still', x: 49, y: 76, h: 42, loop: 'still' },
        { id: 'htHeart', pose: 'hello', x: 50.5, y: 65.5, h: 24, z: 200 }
      ],
      cues: [
        { l: 0, id: 'htHui', anim: 'nod' },                              // 「心臟，你在裡面做什麼呀？」
        { l: 1, id: 'htHeart', anim: 'hop' },                            // 「我在工作！」
        { l: 1, at: 1.4, fx: 'sparkle', x: 66, y: 32 },                  // 「白天」
        { l: 1, at: 2.1, fx: 'sparkle', x: 42, y: 34 },                  // 「晚上」
        { l: 1, at: 3.8, id: 'htHeart', anim: 'hop' },                   // 「我最愛這個工作！」
        { l: 1, at: 4.0, fx: 'hearts', id: 'htHeart' },
        { l: 2, at: 0.1, id: 'htHui', pose: 'fist', anim: 'nod' },       // 「妳握一個拳頭」
        { l: 2, at: 0.6, id: 'htHeart', pose: 'fist', anim: 'nod' },
        { l: 2, at: 2.2, id: 'htHeart', anim: 'wiggle' },                // 「這麼大喔」
        { l: 3, id: 'htHui', anim: 'hop' },                              // 「哇」
        { l: 3, at: 1.4, fx: 'sparkle', x: 37, y: 63 },                  // 「拳頭」
        { l: 3, at: 1.5, fx: 'sparkle', x: 45, y: 49 },
        { l: 3, at: 2.2, id: 'htHeart', anim: 'hop' }                    // 「一樣大！」
      ]
    },
    { // 4 握緊、打開：小卉跟著做，心臟一擠一放；右邊的小圖卡：血從心臟跑到頭、手、腳，再繞回心臟
      bg: 'bg-yard.jpg',
      actors: [
        { id: 'htHui', pose: 'open', x: 19, y: 95, h: 46 },
        { id: 'htBubble', pose: 'still', x: 40, y: 70, h: 38, loop: 'still' },
        { id: 'htHeart', pose: 'hello', x: 41, y: 60.5, h: 21, z: 200 },
        { id: 'htMap', pose: 'still', x: 77, y: 90, h: 52, loop: 'still', hidden: true }
      ],
      cues: [
        { l: 0, at: 0.9, id: 'htHui', pose: 'squeeze' },                 // 「握緊」
        { l: 0, at: 0.9, id: 'htHeart', pose: 'squeeze' },
        { l: 0, at: 1.8, id: 'htHui', pose: 'open' },                    // 「再打開」
        { l: 0, at: 1.8, id: 'htHeart', pose: 'hello' },
        { l: 0, at: 2.8, id: 'htHui', pose: 'squeeze' },                 // 「再握緊」
        { l: 0, at: 2.8, id: 'htHeart', pose: 'squeeze' },
        { l: 1, at: 0.2, id: 'htHui', pose: 'open' },                    // 小卉
        { l: 1, at: 0.2, id: 'htHeart', pose: 'hello' },
        { l: 1, at: 0.7, id: 'htHui', pose: 'squeeze', anim: 'wiggle' }, // 「一握」
        { l: 1, at: 0.7, id: 'htHeart', pose: 'squeeze' },
        { l: 1, at: 1.3, id: 'htHui', pose: 'open' },                    // 「一放」
        { l: 1, at: 1.3, id: 'htHeart', pose: 'hello' },
        { l: 1, at: 2.0, id: 'htHui', pose: 'squeeze', anim: 'wiggle' }, // 「一握」
        { l: 1, at: 2.0, id: 'htHeart', pose: 'squeeze' },
        { l: 1, at: 2.6, id: 'htHui', pose: 'open' },                    // 「一放」
        { l: 1, at: 2.6, id: 'htHeart', pose: 'hello' },
        { l: 2, id: 'htMap', show: true, anim: 'hop' },                  // 「我也是這樣」
        { l: 2, at: 1.5, id: 'htHeart', pose: 'squeeze', anim: 'wiggle' },  // 「用力一擠」
        { l: 2, at: 2.5, id: 'htHeart', pose: 'hello' },                 // 「就把血送出去」
        { l: 2, at: 2.6, fx: 'sparkle', x: 78, y: 65 },
        { l: 3, at: 1.0, fx: 'sparkle', x: 77, y: 45 },                  // 「頭」
        { l: 3, at: 2.0, fx: 'sparkle', x: 66, y: 70 },                  // 「手」
        { l: 3, at: 2.2, fx: 'sparkle', x: 88, y: 70 },
        { l: 3, at: 3.4, fx: 'sparkle', x: 71, y: 86 },                  // 「腳」
        { l: 3, at: 3.6, fx: 'sparkle', x: 81, y: 86 },
        { l: 4, at: 1.1, fx: 'sparkle', x: 66, y: 70 },                  // 「繞一大圈」
        { l: 4, at: 1.4, fx: 'sparkle', x: 74, y: 86 },
        { l: 4, at: 1.7, fx: 'sparkle', x: 88, y: 70 },
        { l: 4, at: 2.6, fx: 'hearts', x: 78, y: 64 },                   // 「再流回我這裡」
        { l: 4, at: 2.9, id: 'htHeart', anim: 'hop' }
      ]
    },
    { // 5 身體裡紅色的河：一個紅血球跳出來揮手；左下的相框裡，小卉張大嘴巴
      bg: 'bg-blood-river.jpg',
      actors: [
        { id: 'htRbc', pose: 'hello', x: 56, y: 54, h: 22, hidden: true },
        { id: 'htHui', pose: 'frameWow', x: 15, y: 97, h: 34, loop: 'still', hidden: true }
      ],
      cues: [
        { l: 0, at: 1.4, fx: 'sparkle', x: 40, y: 38 },                  // 「紅色的小傢伙」
        { l: 0, at: 3.0, fx: 'sparkle', x: 66, y: 36 },                  // 「紅血球」
        { l: 0, at: 3.3, fx: 'sparkle', x: 15, y: 24 },
        { l: 1, at: 0.8, id: 'htRbc', show: true },                      // 「跳出來」
        { l: 1, at: 0.8, id: 'htRbc', x: 54, y: 92, h: 42, dur: 0.5 },
        { l: 1, at: 1.3, id: 'htRbc', anim: 'hop' },
        { l: 1, at: 1.3, fx: 'spout', x: 56, y: 52 },
        { l: 1, at: 2.0, id: 'htHui', show: true, anim: 'hop' },         // 「沒有洞的」
        { l: 1, at: 3.0, fx: 'sparkle', id: 'htRbc' },                   // 「小甜甜圈」
        { l: 2, id: 'htRbc', anim: 'hop' },                              // 「嗨！」
        { l: 2, at: 2.2, id: 'htRbc', anim: 'nod' },                     // 「送貨員喔！」
        { l: 3, id: 'htHui', anim: 'wiggle' },                           // 「送貨員？」
        { l: 3, at: 1.4, id: 'htRbc', anim: 'nod' }                      // 「你要送什麼呀？」
      ]
    },
    { // 6 肺：小卉吸一大口氣，空氣（藍色光點）跑進肺；紅血球把氧氣裝進袋子，推著往手和腳跑；心臟在河中間推一把
      bg: 'bg-lungs.jpg',
      actors: [
        { id: 'htHui', pose: 'frameBreathe', x: 12, y: 98, h: 28, loop: 'still' },
        { id: 'htRbc', pose: 'load', x: 46, y: 94, h: 32 },
        { id: 'htHeart', pose: 'push', x: 60, y: 62, h: 30, loop: 'float' }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'htHui', anim: 'nod' },                     // 「吸一大口氣」
        { l: 0, at: 2.4, fx: 'sparkle', x: 21, y: 12 },                  // 「空氣跑進」
        { l: 0, at: 3.3, fx: 'sparkle', x: 12, y: 46 },                  // 「胸口裡的肺」
        { l: 0, at: 3.6, fx: 'sparkle', x: 30, y: 46 },
        { l: 1, id: 'htRbc', anim: 'hop' },                              // 「空氣裡有氧氣」
        { l: 1, at: 0.8, fx: 'sparkle', x: 43, y: 70 },
        { l: 1, at: 2.4, id: 'htRbc', anim: 'nod' },                     // 「有力氣的好東西」
        { l: 2, at: 1.0, id: 'htRbc', anim: 'wiggle' },                  // 「裝滿氧氣」
        { l: 2, at: 1.9, id: 'htRbc', pose: 'run', h: 22, dur: 0.3 },    // 「再載到」
        { l: 2, at: 2.2, id: 'htRbc', x: 76, y: 93, dur: 1.2 },          // 「妳的手和腳！」
        { l: 2, at: 2.8, fx: 'sparkle', x: 92, y: 10 },
        { l: 2, at: 3.3, fx: 'sparkle', x: 93, y: 78 },
        { l: 3, id: 'htHeart', anim: 'hop' },                            // 「我負責推」
        { l: 3, at: 0.6, id: 'htHeart', anim: 'wiggle' },
        { l: 3, at: 1.3, id: 'htRbc', anim: 'hop' },                     // 「紅血球負責送！」
        { l: 3, at: 2.3, id: 'htRbc', anim: 'hop' },
        { l: 4, id: 'htHui', anim: 'hop' },                              // 「所以我才有力氣跳繩呀！」
        { l: 4, at: 1.2, fx: 'sparkle', x: 12, y: 80 }
      ]
    },
    { // 7 中午的院子：小卉舉手指想到遊戲；心臟說好；小卉繞著院子跑了一圈又一圈
      bg: 'bg-yard-run.jpg',
      actors: [
        { id: 'htHui', pose: 'finger', x: 48, y: 92, h: 46 }
      ],
      cues: [
        { l: 0, id: 'htHui', anim: 'hop' },                              // 「我們來玩一個遊戲」
        { l: 0, at: 1.7, id: 'htHui', anim: 'nod' },                     // 「跑一跑」
        { l: 0, at: 2.6, id: 'htHui', anim: 'nod' },                     // 「再聽一聽！」
        { l: 1, at: 0.2, fx: 'hearts', x: 50, y: 64 },                   // 「好啊，我準備好了！」（心臟在她胸口裡）
        { l: 1, at: 1.0, id: 'htHui', anim: 'hop' },
        { l: 2, at: 0.2, id: 'htHui', pose: 'run' },                     // 「繞著院子」
        { l: 2, at: 0.3, id: 'htHui', x: 82, y: 86, h: 44, dur: 0.8 },
        { l: 2, at: 1.1, id: 'htHui', flip: true, x: 50, y: 60, h: 34, dur: 0.8 },   // 跑到後面
        { l: 2, at: 1.9, id: 'htHui', x: 16, y: 74, h: 40, dur: 0.7 },
        { l: 2, at: 2.6, id: 'htHui', flip: false, x: 48, y: 92, h: 46, dur: 0.7 },  // 「又一圈」
        { l: 2, at: 0.6, fx: 'puff', x: 60, y: 80 },
        { l: 2, at: 2.0, fx: 'puff', x: 30, y: 60 },
        { l: 2, at: 3.0, fx: 'puff', x: 22, y: 82 }
      ]
    },
    { // 8 小卉在小樹旁停下來喘氣；圓圈裡的心臟跳得好用力，紅血球推著大袋子飛快地跑
      bg: 'bg-yard.jpg',
      actors: [
        { id: 'htHui', pose: 'pant', x: 27, y: 95, h: 46 },
        { id: 'htBubble', pose: 'still', x: 51, y: 70, h: 48, loop: 'still', hidden: true },
        { id: 'htHeart', pose: 'fast', x: 46, y: 52, h: 20, z: 200, hidden: true },
        { id: 'htRbc', pose: 'run', x: 54, y: 61, h: 11, z: 200, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.2, id: 'htHui', anim: 'nod' },                     // 「把手放在胸口」
        { l: 0, at: 2.5, id: 'htBubble', show: true },                   // 「撲通」
        { l: 0, at: 2.6, id: 'htHeart', show: true, anim: 'wiggle' },
        { l: 0, at: 2.6, id: 'htRbc', show: true },
        { l: 0, at: 3.3, id: 'htHeart', anim: 'wiggle' },                // 「撲通！」
        { l: 0, at: 3.9, id: 'htHeart', anim: 'wiggle' },                // 「好快！」
        { l: 0, at: 4.3, id: 'htHeart', anim: 'wiggle' },
        { l: 1, id: 'htHui', anim: 'hop' },                              // 「心臟，你變快了！」
        { l: 1, at: 1.0, id: 'htHeart', anim: 'wiggle' },
        { l: 2, id: 'htHeart', anim: 'hop' },                            // 「妳在跑」
        { l: 2, at: 1.1, id: 'htHeart', anim: 'wiggle' },                // 「手腳」
        { l: 2, at: 2.4, id: 'htHeart', anim: 'wiggle' },                // 「力氣」
        { l: 2, at: 3.9, fx: 'sparkle', id: 'htRbc' },                   // 「氧氣！」
        { l: 3, id: 'htRbc', x: 57, dur: 0.4 },                          // 「好忙，好忙！」
        { l: 3, at: 0.4, id: 'htRbc', x: 51, dur: 0.4 },
        { l: 3, at: 0.8, id: 'htRbc', x: 57, dur: 0.4 },
        { l: 3, at: 1.3, id: 'htRbc', anim: 'hop' },                     // 「我要快點送貨！」
        { l: 3, at: 1.5, id: 'htRbc', x: 54, dur: 0.5 }
      ]
    },
    { // 9 小卉往前衝；圓圈裡的紅血球扶著膝蓋喘氣，心臟揮手叫小卉休息
      bg: 'bg-yard.jpg',
      actors: [
        { id: 'htHui', pose: 'dash', x: 16, y: 95, h: 46 },
        { id: 'htBubble', pose: 'still', x: 60, y: 66, h: 48, loop: 'still' },
        { id: 'htHeart', pose: 'fast', x: 54, y: 52, h: 19, z: 200 },
        { id: 'htRbc', pose: 'run', x: 64, y: 57, h: 10, z: 200 }
      ],
      cues: [
        { l: 0, at: 0.1, id: 'htHui', x: 26, dur: 1.2 },                 // 「那我再跑快一點」
        { l: 0, at: 0.5, fx: 'puff', x: 12, y: 84 },
        { l: 0, at: 1.8, id: 'htHeart', anim: 'wiggle' },                // 「讓你跳最快！」
        { l: 0, at: 2.2, id: 'htHeart', anim: 'wiggle' },
        { l: 1, id: 'htRbc', pose: 'tired', h: 17, anim: 'wiggle' },     // 「等一下」
        { l: 1, at: 0.5, id: 'htRbc', anim: 'wiggle' },                  // 「等一下！」
        { l: 1, at: 1.4, id: 'htRbc', anim: 'nod' },                     // 「我快跟不上了！」
        { l: 2, id: 'htHeart', pose: 'wave', anim: 'nod' },              // 「小卉」
        { l: 2, at: 1.9, id: 'htHeart', anim: 'nod' },                   // 「就休息一下吧」
        { l: 2, at: 2.4, id: 'htHui', anim: 'nod' }
      ]
    },
    { // 10 小卉躺在草地上深呼吸；撲通，撲通，心臟慢下來了
      bg: 'bg-yard.jpg',
      actors: [
        { id: 'htHui', pose: 'lie', x: 55, y: 90, h: 33 }
      ],
      cues: [
        { l: 0, at: 0.6, id: 'htHui', anim: 'nod' },                     // 「躺在草地上」
        { l: 0, at: 1.9, id: 'htHui', h: 34.5, dur: 0.9 },               // 「吸一大口氣」
        { l: 0, at: 3.4, id: 'htHui', h: 33, dur: 1.2 },                 // 「再把氣呼出來」
        { l: 0, at: 4.0, fx: 'puff', x: 46, y: 70 },
        { l: 1, at: 0.1, id: 'htHui', anim: 'nod' },                     // 「跑一跑」
        { l: 1, at: 1.1, fx: 'notes', x: 54, y: 70 },                    // 「再聽一聽」
        { l: 2, fx: 'hearts', x: 52, y: 74 },                            // 「撲通」
        { l: 2, at: 0.5, fx: 'hearts', x: 52, y: 74 },                   // 「撲通」
        { l: 2, at: 2.6, fx: 'hearts', x: 52, y: 74 }                    // 「慢下來了」
      ]
    },
    { // 11 下午的院子：圓圈裡的心臟閉著眼睛輕輕跳，紅血球推著小袋子散步；小卉坐起來謝謝他們
      bg: 'bg-yard-pm.jpg',
      actors: [
        { id: 'htHui', pose: 'sit', x: 33, y: 96, h: 46 },
        { id: 'htBubble', pose: 'still', x: 56, y: 72, h: 48, loop: 'still' },
        { id: 'htHeart', pose: 'rest', x: 50, y: 58, h: 23, z: 200 },
        { id: 'htRbc', pose: 'stroll', x: 60, y: 60, h: 15, z: 200 }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'htHeart', anim: 'nod' },                   // 「妳休息」
        { l: 0, at: 1.6, id: 'htHeart', anim: 'nod' },                   // 「跳慢一點」
        { l: 1, id: 'htRbc', x: 63, dur: 2.2 },                          // 「我也可以慢一點」
        { l: 1, at: 1.7, fx: 'zzz', id: 'htRbc' },                       // 「像在散步囉！」（打個小哈欠）
        { l: 2, id: 'htHui', anim: 'hop' },                              // 「心臟、紅血球」
        { l: 2, at: 0.2, id: 'htHeart', anim: 'nod' },
        { l: 2, at: 0.9, id: 'htRbc', anim: 'hop' },
        { l: 2, at: 1.6, fx: 'hearts', id: 'htHui' },                    // 「謝謝你們！」
        { l: 3, at: 1.0, fx: 'sparkle', x: 36, y: 72 },                  // 「把耳朵貼在家人的胸口」
        { l: 3, at: 2.7, fx: 'hearts', x: 56, y: 44 }                    // 「聽一聽吧！」
      ]
    }
  ]
});
