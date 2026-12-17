/* 城市老鼠和鄉下老鼠：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 town-country-mouse-script.js。
   合在一起的圖（duo-*）：誰在那一頁說話就算誰的姿勢，說話時那張合照會動——
     tcTown：slide（p4 滑草堆）、stargaze（p4 躺著看星星）、run（p9 一起逃跑）、stars（p12 城市老鼠戴草帽看星星）；
     tcCountry：scared（p10 抱在一起發抖，草帽掉地上）、hug（p11 抱一抱說再見，flip 後鄉下老鼠在右）、cake（p12 一起吃蛋糕）；
     tcDuo basket（p6 兩隻從菜籃子探頭）只有旁白，另外一個角色。食物飛起來 tcFood。
   方向：鄉下老鼠 corn 正面坐著、welcome 往右跑、offer 往右遞玉米、sleepy 往右伸手拍拍、yes 3/4 朝右、wow 抬頭看右上、
   cheese 3/4 朝右、bye 往右走回頭揮手；城市老鼠 walk 正面、bean 朝左、scared 往右上看、invite 往右指、lead 往右走手往後招、
   strawberry 朝左；貓 jump 朝右聞、reach 趴著往左伸手、yawn 往右走、sleep 縮成一球。
   比例：p1～p7、p10、p11 是老鼠高度的近景（老鼠 h 40～48）；p8、p9 餐廳是房間遠景（老鼠 h 20 上下，站在桌布前緣 y 62）。
   背景：bg-field-dusk／day 樹洞 x 20–34、y 52–68，草地 y 70 以下，玉米田 x 65–100；day 的小路 y 66–75 往右；
   bg-burrow-night 小桌 x 32–63、y 57–73，乾草地 y 50 以下；bg-burrow-dark 貓頭鷹在右上洞口 x 82–87、y 20–30，乾草地 y 50 以下全空；
   bg-haystack-night 乾草堆斜坡從 (25,20) 到 (52,66)，草地 y 66 以下；bg-road-truck 車斗後擋板 x 41–68、y 56–66，左半泥土路 y 68 以下；
   bg-city-street 人行道 y 74 以下；bg-dining-night 長桌 x 4–91，桌布前緣 y 55–62，後門 x 0–14，牆角老鼠洞 x 93–97、y 58–65；
   bg-wallhole-cut 牆 x 64–69，牆腳半圓洞口 x 61–68、y 63–77，左邊老鼠洞地板 y 70 以下，右邊餐廳地板 y 65 以下；
   bg-backdoor-morning 台階 x 8–33、y 56–68，車斗後擋板 x 37–60、頂面 y 58–62，地面 y 68 以下；
   bg-split 左半鄉下（分界 x 45–50），右半屋內紅地毯 x 55–87、y 57–68，牆腳老鼠洞 x 94–98、y 53–60。 */
StoryData.addBook('town-country-mouse', {
  color: '#E8B86B',
  cover: { bg: 'bg-field-day.jpg', actor: 'tcCountry', pose: 'hug' },
  voices: {
    '鄉下老鼠': { actor: 'tcCountry', color: '#C99A6B' },
    '城市老鼠': { actor: 'tcTown', color: '#F28BA8' },
    '貓': { actor: 'tcCat', color: '#F5A04A' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉（圖的上緣、寬度撐滿）
    tcCountry: {
      yes: { src: 'country-yes.png' },               // 背小布包、握拳跳起來說好（3/4 朝右）
      corn: { src: 'country-corn.png' },             // 坐著抱一根大玉米
      welcome: { src: 'country-welcome.png' },       // 往右跑、張開雙手
      offer: { src: 'country-offer.png' },           // 往右遞玉米
      sleepy: { src: 'country-sleepy.png' },         // 沒戴草帽、揉眼睛，手往右拍拍
      wow: { src: 'country-wow-city.png' },          // 摀耳朵抬頭看右上
      cheese: { src: 'country-cheese.png' },
      bye: { src: 'country-bye.png' },               // 往右走、回頭揮手
      scared: { src: 'duo-hug-scared.png' },         // 兩隻抱在一起發抖，往右看（鄉下老鼠在左）
      hug: { src: 'duo-hug-bye.png' },               // 抱一抱說再見（原圖鄉下老鼠在左）
      cake: { src: 'duo-cake.png' }                  // 並排坐著吃蛋糕
    },
    tcTown: {
      walk: { src: 'town-walk.png' },                // 正面、摸臉頰說「哇」
      bean: { src: 'town-bean.png' },                // 朝左捏豆子皺鼻子
      scared: { src: 'town-scared-bed.png' },        // 乾草被子裡發抖，往右上看
      invite: { src: 'town-invite.png' },            // 往右指
      lead: { src: 'town-lead.png' },                // 往右走、手往後招
      strawberry: { src: 'town-strawberry.png' },    // 朝左舉草莓
      slide: { src: 'duo-slide.png' },               // 兩隻往右下滑
      stargaze: { src: 'duo-stargaze.png' },         // 並排躺著，頭在左
      run: { src: 'duo-run.png' },                   // 兩隻往右逃跑
      stars: { src: 'duo-stargaze-hat.png' }         // 躺著看星星，城市老鼠戴草帽
    },
    tcCat: {
      jump: { src: 'cat-jump.png' },                 // 朝右用力聞
      reach: { src: 'cat-reach.png' },               // 趴著往左伸手撈
      yawn: { src: 'cat-yawn.png' },                 // 往右走、打哈欠
      sleep: { src: 'cat-sleep.png' }
    },
    tcDuo: { basket: { src: 'duo-basket.png' } },    // 兩隻從菜籃子探頭
    tcFood: { fly: { src: 'food-fly.png' } }         // 盤子、餅乾、起司、草莓、葡萄飛起來
  },
  taps: {
    tcCountry: ['hop', 'hearts'],
    tcTown: ['hop', 'sparkle'],
    tcCat: ['wiggle', 'notes'],
    tcDuo: ['hop', 'hearts'],
    tcFood: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 夏末傍晚的大樹下：鄉下老鼠坐在洞口前抱著玉米，閉著眼睛滿足地笑
      bg: 'bg-field-dusk.jpg',
      actors: [
        { id: 'tcCountry', pose: 'corn', x: 54, y: 93, h: 46 }
      ],
      cues: [
        { l: 0, at: 0.6, fx: 'sparkle', x: 82, y: 32 },              // 「玉米田」
        { l: 0, at: 2.4, id: 'tcCountry', anim: 'hop' },              // 「住著一隻鄉下老鼠」
        { l: 1, at: 0.4, fx: 'sparkle', x: 27, y: 60 },              // 「他的家在大樹下」
        { l: 1, at: 2.0, id: 'tcCountry', anim: 'nod' },              // 「又小又安靜」
        { l: 2, fx: 'puff', x: 62, y: 40 },                           // 「有風」
        { l: 2, at: 0.9, fx: 'sparkle', x: 8, y: 62 },               // 「有花」
        { l: 2, at: 1.7, fx: 'sparkle', x: 52, y: 66 },              // 「有玉米」
        { l: 2, at: 2.6, id: 'tcCountry', anim: 'wiggle' },           // 「我好喜歡我的家！」
        { l: 2, at: 3.0, fx: 'hearts', id: 'tcCountry' }
      ]
    },
    { // 2 晴天的大樹下：城市老鼠從小路走過來東看西看；鄉下老鼠張開雙手跑過去迎接
      bg: 'bg-field-day.jpg',
      actors: [
        { id: 'tcCountry', pose: 'welcome', x: 26, y: 93, h: 44 },
        { id: 'tcTown', pose: 'walk', x: 118, y: 94, h: 44 }
      ],
      cues: [
        { l: 0, at: 0.9, id: 'tcTown', x: 76, dur: 1.8 },             // 「城市老鼠來鄉下玩」
        { l: 0, at: 2.7, id: 'tcTown', anim: 'nod' },
        { l: 1, at: 0.2, id: 'tcCountry', anim: 'hop' },              // 「鄉下老鼠的好朋友」
        { l: 1, at: 1.2, fx: 'hearts', x: 51, y: 50 },
        { l: 2, id: 'tcCountry', anim: 'hop' },                       // 「歡迎妳！」
        { l: 2, at: 0.8, id: 'tcCountry', x: 44, dur: 0.9 },          // 「快進來」
        { l: 2, at: 1.8, id: 'tcCountry', anim: 'hop' },              // 「快進來！」
        { l: 3, id: 'tcTown', anim: 'hop' },                          // 「哇」
        { l: 3, at: 1.5, fx: 'sparkle', x: 70, y: 70 },              // 「好多花喔！」
        { l: 3, at: 1.7, id: 'tcTown', anim: 'wiggle' }
      ]
    },
    { // 3 晚上的老鼠家：螢火蟲燈的小桌子兩邊，鄉下老鼠把玉米推給客人；城市老鼠捏著豆子皺鼻子
      bg: 'bg-burrow-night.jpg',
      actors: [
        { id: 'tcCountry', pose: 'offer', x: 18, y: 93, h: 48 },
        { id: 'tcTown', pose: 'bean', x: 81, y: 93, h: 48 }
      ],
      cues: [
        { l: 0, at: 0.3, fx: 'sparkle', x: 48, y: 50 },              // 「晚上」螢火蟲燈
        { l: 0, at: 1.7, id: 'tcCountry', anim: 'nod' },              // 「請她吃晚飯」
        { l: 1, id: 'tcCountry', anim: 'hop' },                       // 「來吃吧！」
        { l: 1, at: 1.0, fx: 'sparkle', x: 39, y: 60 },              // 「有豆子」
        { l: 1, at: 1.8, fx: 'sparkle', id: 'tcCountry' },           // 「有玉米！」
        { l: 1, at: 2.0, id: 'tcCountry', x: 24, dur: 0.5 },
        { l: 2, at: 0.4, id: 'tcTown', anim: 'nod' },                 // 「就是豆子和玉米嗎？」
        { l: 2, at: 1.8, id: 'tcTown', anim: 'wiggle' },              // 「有點硬耶」
        { l: 3, id: 'tcCountry', anim: 'hop' },                       // 「很新鮮喔！」
        { l: 3, at: 1.1, id: 'tcCountry', anim: 'nod' },              // 「多吃一點！」
        { l: 3, at: 1.5, id: 'tcTown', anim: 'wiggle' }
      ]
    },
    { // 4 星星夜晚的田野：兩隻從乾草堆上滑下來，蝴蝶結飛起來；接著並排躺在草地上看星星
      bg: 'bg-haystack-night.jpg',
      actors: [
        { id: 'tcTown', pose: 'slide', x: 22, y: 46, h: 34 }
      ],
      cues: [
        { l: 0, at: 1.0, id: 'tcTown', anim: 'wiggle' },              // 「他們從草堆上」
        { l: 0, at: 1.8, id: 'tcTown', x: 40, y: 68, dur: 0.6 },      // 「滑下來」
        { l: 0, at: 2.4, id: 'tcTown', x: 58, y: 90, h: 38, dur: 0.5 },
        { l: 0, at: 2.9, fx: 'puff', x: 64, y: 84 },
        { l: 1, id: 'tcTown', anim: 'hop' },                          // 「哈哈」
        { l: 1, at: 0.7, fx: 'sparkle', id: 'tcTown' },               // 「真好玩！」
        { l: 2, id: 'tcTown', hide: true },                           // 「他們躺在草地上」
        { l: 2, at: 0.35, id: 'tcTown', pose: 'stargaze', x: 72, y: 96, h: 42, dur: 0.05 },
        { l: 2, at: 0.45, id: 'tcTown', show: true },
        { l: 2, at: 1.7, fx: 'sparkle', x: 40, y: 14 },              // 「看天上的星星」
        { l: 2, at: 2.2, fx: 'sparkle', x: 78, y: 16 },
        { l: 3, id: 'tcTown', anim: 'nod' },                          // 「哇」
        { l: 3, at: 0.8, fx: 'sparkle', x: 58, y: 12 },              // 「好多星星！」
        { l: 3, at: 1.1, fx: 'sparkle', x: 20, y: 14 },
        { l: 3, at: 2.4, id: 'tcTown', anim: 'nod' }                  // 「城市裡看不到呢」
      ]
    },
    { // 5 深夜的老鼠家：貓頭鷹在洞口外叫；城市老鼠縮在乾草被子裡發抖；鄉下老鼠坐起來揉眼睛拍拍她
      bg: 'bg-burrow-dark.jpg',
      actors: [
        { id: 'tcCountry', pose: 'sleepy', x: 16, y: 92, h: 42, hidden: true },
        { id: 'tcTown', pose: 'scared', x: 43, y: 95, h: 44 }
      ],
      cues: [
        { l: 0, at: 1.4, fx: 'notes', x: 85, y: 24 },                // 「貓頭鷹叫了起來」
        { l: 0, at: 2.2, fx: 'notes', x: 85, y: 24 },
        { l: 1, id: 'tcTown', anim: 'wiggle' },                       // 「那是什麼聲音？」
        { l: 1, at: 1.4, id: 'tcTown', anim: 'wiggle' },              // 「好黑」
        { l: 1, at: 2.2, id: 'tcTown', anim: 'wiggle' },              // 「好可怕！」
        { l: 2, at: 0.3, id: 'tcTown', anim: 'nod' },                 // 「鄉下太安靜了」
        { l: 2, at: 1.8, id: 'tcTown', anim: 'wiggle' },              // 「我睡不好」
        { l: 3, id: 'tcCountry', show: true, anim: 'hop' },           // 「別怕」鄉下老鼠坐起來
        { l: 3, at: 1.2, fx: 'sparkle', x: 85, y: 25 },              // 「那是貓頭鷹」
        { l: 3, at: 2.6, id: 'tcCountry', anim: 'nod' },              // 「牠在說晚安」
        { l: 3, at: 2.8, fx: 'notes', x: 85, y: 24 },
        { l: 3, at: 3.2, fx: 'hearts', id: 'tcTown' }
      ]
    },
    { // 6 早上的鄉下小路：城市老鼠往貨車一指「跟我去城市吧」；鄉下老鼠背著小布包跳起來說好；兩隻跳進菜籃子
      bg: 'bg-road-truck.jpg',
      actors: [
        { id: 'tcCountry', pose: 'yes', x: 12, y: 93, h: 44 },
        { id: 'tcTown', pose: 'invite', x: 35, y: 94, h: 44 },
        { id: 'tcDuo', pose: 'basket', x: 54, y: 64, h: 30, hidden: true }
      ],
      cues: [
        { l: 0, id: 'tcTown', anim: 'hop' },                          // 「跟我去城市吧！」
        { l: 0, at: 1.5, id: 'tcTown', anim: 'nod' },                 // 「我家有大餐喔！」
        { l: 0, at: 1.9, fx: 'sparkle', id: 'tcTown' },
        { l: 1, id: 'tcCountry', anim: 'wiggle' },                    // 「大餐？」
        { l: 1, at: 0.7, id: 'tcCountry', anim: 'hop' },              // 「好，我去！」
        { l: 1, at: 1.3, id: 'tcCountry', anim: 'hop' },
        { l: 2, at: 0.1, id: 'tcTown', x: 48, y: 80, h: 36, dur: 0.6 },    // 「他們跳進菜籃子」
        { l: 2, at: 0.2, id: 'tcCountry', x: 36, y: 84, h: 38, dur: 0.6 },
        { l: 2, at: 0.75, id: 'tcTown', hide: true },
        { l: 2, at: 0.8, id: 'tcCountry', hide: true },
        { l: 2, at: 0.9, id: 'tcDuo', show: true, anim: 'hop' },
        { l: 2, at: 1.0, fx: 'sparkle', x: 54, y: 46 },
        { l: 2, at: 2.0, id: 'tcDuo', anim: 'hop' },                  // 「坐上大車進城了」
        { l: 2, at: 2.6, fx: 'hearts', id: 'tcDuo' }
      ]
    },
    { // 7 城市大街：鄉下老鼠摀著耳朵張大嘴抬頭看大樓；城市老鼠抬高下巴往前帶路
      bg: 'bg-city-street.jpg',
      actors: [
        { id: 'tcCountry', pose: 'wow', x: 22, y: 94, h: 46 },
        { id: 'tcTown', pose: 'lead', x: 60, y: 94, h: 44 }
      ],
      cues: [
        { l: 0, at: 0.4, fx: 'sparkle', x: 70, y: 16 },              // 「城市好大」
        { l: 0, at: 1.5, id: 'tcCountry', anim: 'wiggle' },           // 「好吵」
        { l: 0, at: 2.7, fx: 'sparkle', x: 49, y: 56 },              // 「車子好多」
        { l: 0, at: 3.0, fx: 'sparkle', x: 26, y: 62 },
        { l: 1, id: 'tcCountry', anim: 'hop' },                       // 「哇！」
        { l: 1, at: 1.1, fx: 'sparkle', x: 34, y: 14 },              // 「房子好高」
        { l: 1, at: 2.3, fx: 'sparkle', x: 70, y: 11 },              // 「好像碰到天了！」
        { l: 1, at: 2.5, id: 'tcCountry', anim: 'wiggle' },
        { l: 2, id: 'tcTown', anim: 'nod' },                          // 「跟我來」
        { l: 2, at: 0.8, id: 'tcTown', x: 82, dur: 1.4 },             // 「我家就在前面！」
        { l: 2, at: 1.0, id: 'tcCountry', x: 46, dur: 1.4 }
      ]
    },
    { // 8 大房子的餐廳：兩隻從牆角老鼠洞爬上大桌子；鄉下老鼠抱著大起司眼睛發亮，城市老鼠舉著草莓得意地笑
      bg: 'bg-dining-night.jpg',
      actors: [
        { id: 'tcCountry', pose: 'cheese', x: 92, y: 68, h: 10, hidden: true },
        { id: 'tcTown', pose: 'strawberry', x: 94, y: 68, h: 10, hidden: true }
      ],
      cues: [
        { l: 0, at: 1.9, fx: 'sparkle', x: 95, y: 58 },              // 「住在大房子的牆洞裡」
        { l: 0, at: 2.2, id: 'tcTown', show: true },
        { l: 1, at: 0.8, id: 'tcTown', x: 60, y: 62, h: 24, dur: 1.2 },    // 「他們爬上大桌子」
        { l: 1, at: 0.6, id: 'tcCountry', show: true },
        { l: 1, at: 1.0, id: 'tcCountry', x: 37, y: 62, h: 24, dur: 1.3 },
        { l: 2, id: 'tcCountry', anim: 'hop' },                       // 「哇！」
        { l: 2, at: 0.9, fx: 'sparkle', id: 'tcCountry' },            // 「有起司」
        { l: 2, at: 1.8, fx: 'sparkle', x: 42, y: 44 },              // 「有蛋糕」
        { l: 2, at: 2.6, fx: 'sparkle', id: 'tcTown' },               // 「有草莓！」
        { l: 3, id: 'tcTown', anim: 'nod' },                          // 「很棒吧！」
        { l: 3, at: 1.0, id: 'tcTown', anim: 'hop' },                 // 「想吃什麼，就吃什麼！」
        { l: 3, at: 2.0, fx: 'hearts', id: 'tcCountry' }
      ]
    },
    { // 9 同一個餐廳：大橘貓從門口跳上桌子用力聞；兩隻丟下食物往牆角的老鼠洞衝，盤子和餅乾飛起來
      bg: 'bg-dining-night.jpg',
      actors: [
        { id: 'tcCat', pose: 'jump', x: 9, y: 70, h: 22, hidden: true },
        { id: 'tcCountry', pose: 'cheese', x: 40, y: 62, h: 24 },
        { id: 'tcTown', pose: 'strawberry', x: 60, y: 62, h: 24 },
        { id: 'tcFood', pose: 'fly', x: 50, y: 52, h: 26, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.5, id: 'tcCountry', anim: 'wiggle' },           // 「忽然」
        { l: 0, at: 0.6, id: 'tcTown', anim: 'wiggle' },
        { l: 0, at: 1.2, id: 'tcCat', show: true },                   // 「一隻大橘貓跳上桌子！」
        { l: 0, at: 1.3, id: 'tcCat', x: 18, y: 61, h: 30, dur: 0.5 },
        { l: 0, at: 1.8, id: 'tcCat', anim: 'hop' },
        { l: 1, id: 'tcCat', anim: 'hop' },                           // 「喵！」
        { l: 1, at: 0.7, id: 'tcCat', anim: 'wiggle' },               // 「我聞到老鼠的味道了！」
        { l: 1, at: 1.5, id: 'tcCat', anim: 'nod' },
        { l: 2, id: 'tcCountry', hide: true },                        // 「快跑！」
        { l: 2, id: 'tcTown', pose: 'run', x: 56, y: 62, h: 20, dur: 0.2 },
        { l: 2, at: 0.2, id: 'tcFood', show: true, anim: 'hop' },     // 食物和盤子飛起來
        { l: 2, at: 0.3, fx: 'sparkle', x: 46, y: 46 },
        { l: 2, at: 0.6, id: 'tcTown', x: 76, dur: 0.9 },             // 「快躲進洞裡！」
        { l: 3, id: 'tcFood', hide: true },                           // 「他們拚命跑」
        { l: 3, at: 0.2, id: 'tcTown', x: 88, y: 62, dur: 0.5 },
        { l: 3, at: 0.7, id: 'tcTown', x: 95, y: 66, h: 9, dur: 0.8 },  // 「跑進了牆洞」
        { l: 3, at: 0.6, id: 'tcCat', x: 36, dur: 1.0 },
        { l: 3, at: 1.6, id: 'tcTown', hide: true },
        { l: 3, at: 1.7, id: 'tcCat', anim: 'wiggle' }
      ]
    },
    { // 10 剖面：牆洞裡兩隻抱在一起發抖、草帽掉在地上；洞外大橘貓趴著把爪子伸進洞口撈，最後打個哈欠走開
      bg: 'bg-wallhole-cut.jpg',
      actors: [
        { id: 'tcCountry', pose: 'scared', x: 30, y: 93, h: 44 },
        { id: 'tcCat', pose: 'reach', x: 76, y: 82, h: 26 }
      ],
      cues: [
        { id: 'tcCat', anim: 'wiggle' },
        { l: 0, at: 0.2, id: 'tcCountry', anim: 'wiggle' },           // 「好可怕！」
        { l: 0, at: 1.4, id: 'tcCountry', anim: 'wiggle' },           // 「心都快跳出來了！」
        { l: 1, at: 0.4, id: 'tcCat', anim: 'wiggle' },               // 「城市就是這樣」
        { l: 1, at: 1.9, fx: 'sparkle', x: 84, y: 30 },              // 「有大餐」
        { l: 1, at: 3.0, id: 'tcCat', anim: 'wiggle' },               // 「也有大貓」
        { l: 2, at: 0.6, id: 'tcCat', anim: 'wiggle' },               // 「大貓等呀等」
        { l: 2, at: 1.1, id: 'tcCat', anim: 'wiggle' },
        { l: 2, at: 2.0, id: 'tcCat', pose: 'yawn', x: 84, y: 90, h: 32, dur: 0.3 },  // 「最後打個哈欠」
        { l: 2, at: 2.9, id: 'tcCat', x: 125, dur: 1.8 },             // 「走開了」
        { l: 2, at: 3.2, id: 'tcCountry', anim: 'hop' }
      ]
    },
    { // 11 早上的大房子後門：兩隻抱一抱說再見；鄉下老鼠背著露出起司的小布包，走向貨車回頭揮手
      bg: 'bg-backdoor-morning.jpg',
      actors: [
        { id: 'tcCountry', pose: 'hug', x: 36, y: 94, h: 46, flip: true },
        { id: 'tcTown', pose: 'lead', x: 22, y: 94, h: 44, hidden: true }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'tcCountry', anim: 'nod' },              // 「謝謝妳的大餐」
        { l: 0, at: 0.7, fx: 'hearts', id: 'tcCountry' },
        { l: 0, at: 2.6, id: 'tcCountry', anim: 'nod' },              // 「可是，我想回家了」
        { l: 1, id: 'tcCountry', hide: true },                        // 「我喜歡我的家」：放開、往貨車走
        { l: 1, at: 0.3, id: 'tcCountry', pose: 'bye', flip: false, x: 50, y: 94, h: 44, dur: 0.05 },
        { l: 1, at: 0.4, id: 'tcCountry', show: true },
        { l: 1, at: 0.4, id: 'tcTown', show: true },
        { l: 1, at: 1.4, id: 'tcCountry', anim: 'nod' },              // 「安靜又安全」
        { l: 2, id: 'tcTown', anim: 'hop' },                          // 「我也喜歡我的家」
        { l: 2, at: 1.6, fx: 'sparkle', id: 'tcTown' },               // 「熱鬧又有好吃的！」
        { l: 2, at: 2.0, id: 'tcCountry', x: 51, y: 61, h: 28, dur: 0.7 },  // 跳上貨車後擋板
        { l: 2, at: 2.8, id: 'tcCountry', anim: 'hop' }
      ]
    },
    { // 12 左右兩半：左邊城市老鼠戴草帽、兩隻躺著看星星；右邊兩隻在牆洞口吃蛋糕，大橘貓在地毯上睡覺
      bg: 'bg-split.jpg',
      actors: [
        { id: 'tcTown', pose: 'stars', x: 22, y: 95, h: 42 },
        { id: 'tcCat', pose: 'sleep', x: 63, y: 66, h: 19 },
        { id: 'tcCountry', pose: 'cake', x: 82, y: 96, h: 36 }
      ],
      cues: [
        { l: 0, at: 1.3, fx: 'hearts', id: 'tcTown' },                // 「都喜歡自己的家」
        { l: 0, at: 1.6, fx: 'hearts', id: 'tcCountry' },
        { l: 1, at: 0.4, id: 'tcTown', anim: 'nod' },                 // 「常常去對方家玩」
        { l: 1, at: 0.8, id: 'tcCountry', anim: 'nod' },
        { l: 2, id: 'tcTown', anim: 'hop' },                          // 「到鄉下」
        { l: 2, at: 0.8, fx: 'sparkle', x: 24, y: 22 },              // 「看星星！」
        { l: 2, at: 1.0, fx: 'sparkle', x: 38, y: 12 },
        { l: 3, id: 'tcCountry', anim: 'hop' },                       // 「到城市」
        { l: 3, at: 0.8, fx: 'sparkle', id: 'tcCountry' },            // 「吃蛋糕！」
        { l: 4, at: 0.6, id: 'tcCat', anim: 'nod' },                  // 「小朋友」
        { l: 4, at: 1.6, fx: 'hearts', x: 50, y: 40 }                 // 「你最喜歡自己家的什麼呢？」
      ]
    }
  ]
});
