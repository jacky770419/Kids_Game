/* 小狗和水裡的骨頭：分鏡（手寫）。格式見 js/story-data.js 開頭與 addBook 的說明；文字與時間在 dog-bone-script.js。
   兩個角色都是這本自己畫的：小狗（dbDog，咖啡色、左耳豎右耳垂、紅項圈、捲尾巴）、小貓（dbCat，白底橘圓點、藍領巾）。角色 id 一律 db 開頭。
   趴欄杆的紙偶（peek／glare／wrinkle／drool／bark／stunned、cat 的 tongue）自己帶一小段前緣欄杆（兩根木樁＋上橫木），
   放的時候柱子底壓在背景前緣欄杆的底（y 61）；小狗那六張圖寬一樣、高不一樣，用 k（＝圖高／456）讓欄杆一樣寬、換表情時欄杆不跳。
   小狗趴欄杆 x 48.3：右邊那根木樁剛好疊在背景前緣 x 54.4 的木樁上；小貓 tongue h 29.5、x 64.4：兩根木樁疊在背景 x 54.4、74.4 的木樁上。
   水裡的倒影（dbDogReflect、dbCatReflect）：引擎不能上下翻、不能調透明，所以用預先做好的 *-reflect.png
   （_tts/art/_work/shots/dog-bone/make_reflect.py 從紙偶產生：上下翻、半透明、往下越淡、帶一點藍；小狗四張補成一樣高，上緣＝水面線）。
   倒影上緣放在 y 62（橋下水面線），x 跟紙偶一樣；小狗倒影 h＝32×521／456＝36.56。倒影跟著小狗一起換表情（p3 瞪眼、皺鼻子）。
   p4 一張嘴（bark）倒影就拿掉、骨頭 dbBone 從嘴邊掉下去；p5 整頁用 bg-bridge-ripple（打碎的倒影畫在背景裡），開頭水花 dbSplash。
   方向：小狗 hug／carry／cry／point／gasp／shy 朝右；小貓 walk／tongue／laugh／share 朝左；想像泡泡的尾巴在左下。
   duo-snack（兩個並排吃點心＋籃子）算小狗的姿勢 snack（最後一句小狗說）。
   背景：bg-meadow 乾草堆 x 0–30、y 37–68，右下大片空草地；bg-bridge／ripple／sunset 同一座橋：後緣欄杆 y 40–47、橋面 y 47–58、
   前緣欄杆 y 50–59（木樁 x 5、30、54.4、74.4、95）、水面 y 62 以下（橋的倒影 y 63–74）；ripple 的水波中心 x 50、y 75。 */
StoryData.addBook('dog-bone', {
  color: '#8FD3F0',
  cover: { bg: 'bg-bridge.jpg', actor: 'dbDog', pose: 'carry' },
  voices: {
    '小狗': { actor: 'dbDog', color: '#D9925B' },
    '小貓': { actor: 'dbCat', color: '#FFB27A' }
  },
  sprites: {
    // 字幕圓框用第一個姿勢的臉
    dbDog: {
      shy: { src: 'dog-shy.png' },                        // 坐著抓頭吐舌頭、不好意思地笑，朝右
      hug: { src: 'dog-hug.png' },                        // 坐著抱大骨頭，尾巴搖成風車，朝右
      carry: { src: 'dog-carry.png' },                    // 叼著骨頭往右走
      peek: { src: 'dog-peek.png' },                      // 趴在一段欄杆後面往下看（叼骨頭）
      glare: { src: 'dog-glare.png', k: 1.1425 },         // 同上，瞪眼
      wrinkle: { src: 'dog-wrinkle.png', k: 1.1206 },     // 同上，皺鼻子冒煙
      drool: { src: 'dog-drool.png', k: 1.057 },          // 同上，星星眼流口水
      bark: { src: 'dog-bark.png', k: 1.0877 },           // 同上，張大嘴叫（沒有骨頭）
      stunned: { src: 'dog-stunned.png', k: 1.0373 },     // 同上，兩眼發直（沒有骨頭）
      cry: { src: 'dog-cry.png' },                        // 趴著哭，耳朵垂下來，朝右
      point: { src: 'dog-point.png' },                    // 坐著往右下指、氣呼呼
      gasp: { src: 'dog-gasp.png' },                      // 坐著嘴巴張成 O，往右下瞄
      snack: { src: 'duo-snack.png' }                     // 小狗（左）小貓（右）並排吃點心、中間籃子
    },
    dbCat: {
      walk: { src: 'cat-walk.png' },                      // 提著點心籃往左走
      tongue: { src: 'cat-tongue.png' },                  // 趴在一段欄杆後面吐舌頭眨眼，朝左
      laugh: { src: 'cat-laugh.png' },                    // 坐著摀嘴笑、往左指
      share: { src: 'cat-share.png' }                     // 捧著小魚餅乾往左遞
    },
    dbDogReflect: {
      peek: { src: 'dog-peek-reflect.png' },
      glare: { src: 'dog-glare-reflect.png' },
      wrinkle: { src: 'dog-wrinkle-reflect.png' },
      drool: { src: 'dog-drool-reflect.png' }
    },
    dbCatReflect: { tongue: { src: 'cat-tongue-reflect.png' } },
    dbBone: { bone: { src: 'bone.png' } },
    dbSplash: { splash: { src: 'splash.png' } },
    dbBubble: { dream: { src: 'dream-bubble.png' } },     // 想像泡泡：小狗左右各抱一根骨頭
    dbBasket: { basket: { src: 'basket.png' } }
  },
  taps: {
    dbDog: ['hop', 'hearts'],
    dbCat: ['hop', 'hearts'],
    dbDogReflect: ['wiggle', 'sparkle'],
    dbCatReflect: ['wiggle', 'sparkle'],
    dbBone: ['wiggle', 'sparkle'],
    dbSplash: ['wiggle', 'sparkle'],
    dbBubble: ['wiggle', 'hearts'],
    dbBasket: ['wiggle', 'sparkle']
  },
  pages: [
    { // 1 村子外的草地：小狗從乾草堆旁找到一根大骨頭，抱著得意地搖尾巴；咬著骨頭往右走回家
      bg: 'bg-meadow.jpg',
      actors: [
        { id: 'dbDog', pose: 'hug', x: 47, y: 93, h: 46 }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'dbDog', anim: 'hop' },                  // 「小狗撿到一根大骨頭」
        { l: 0, at: 1.2, fx: 'sparkle', x: 52, y: 62 },
        { l: 1, id: 'dbDog', anim: 'hop' },                            // 「汪！好大的骨頭！」
        { l: 1, at: 0.8, fx: 'sparkle', x: 55, y: 55 },
        { l: 2, id: 'dbDog', anim: 'wiggle' },                         // 「我的骨頭，最好吃！」
        { l: 2, at: 1.0, fx: 'hearts', id: 'dbDog' },
        { l: 3, at: 0.3, id: 'dbDog', pose: 'carry', h: 36, y: 92 },   // 「他咬著骨頭，開心地回家去」
        { l: 3, at: 0.6, id: 'dbDog', x: 118, y: 86, h: 32, dur: 2.2 }
      ]
    },
    { // 2 小木橋：小狗叼著骨頭從左邊走到橋中間，趴在欄杆後面往下看；平靜的水面映出一隻一樣的小狗，也叼著骨頭
      bg: 'bg-bridge.jpg',
      actors: [
        { id: 'dbDog', pose: 'carry', x: -16, y: 57.5, h: 32 },
        { id: 'dbDogReflect', pose: 'peek', x: 48.3, y: 98.6, h: 36.56, loop: 'still', hidden: true }
      ],
      cues: [
        { l: 0, at: 0.2, id: 'dbDog', x: 44, dur: 2.6 },              // 「回家要走過一座小木橋」
        { l: 1, at: 1.2, id: 'dbDog', pose: 'peek', x: 48.3, y: 61, h: 32, dur: 0.05 },  // 「小狗往下一看」
        { l: 1, at: 1.4, id: 'dbDog', anim: 'nod' },
        { l: 2, at: 0.2, fx: 'sparkle', x: 26, y: 84 },               // 「河水像一面鏡子」
        { l: 2, at: 0.8, fx: 'sparkle', x: 74, y: 88 },
        { l: 3, at: 0.2, id: 'dbDogReflect', show: true },            // 「咦？水裡也有一隻小狗！」
        { l: 3, at: 0.4, id: 'dbDog', anim: 'hop' },
        { l: 3, at: 1.2, fx: 'sparkle', x: 46, y: 80 },
        { l: 4, at: 0.5, id: 'dbDogReflect', anim: 'wiggle' },        // 「也咬著一根大骨頭！」
        { l: 4, at: 0.9, fx: 'sparkle', x: 44, y: 73 }
      ]
    },
    { // 3 同一座橋（連續兩格）：小狗瞪眼，水裡的狗也瞪眼；小狗皺鼻子，水裡的狗也皺鼻子；越來越氣
      bg: 'bg-bridge.jpg',
      actors: [
        { id: 'dbDog', pose: 'peek', x: 48.3, y: 61, h: 32 },
        { id: 'dbDogReflect', pose: 'peek', x: 48.3, y: 98.6, h: 36.56, loop: 'still' }
      ],
      cues: [
        { l: 0, at: 0.3, id: 'dbDog', pose: 'glare', anim: 'nod' },  // 「小狗瞪眼睛」
        { l: 0, at: 0.3, id: 'dbDogReflect', pose: 'glare', anim: 'nod' },
        { l: 0, at: 2.2, fx: 'sparkle', x: 46, y: 76 },               // 「水裡的狗也瞪眼睛」
        { l: 1, at: 0.3, id: 'dbDog', pose: 'wrinkle', anim: 'wiggle' },  // 「小狗皺鼻子」
        { l: 1, at: 0.3, id: 'dbDogReflect', pose: 'wrinkle', anim: 'wiggle' },
        { l: 1, at: 2.2, fx: 'sparkle', x: 46, y: 76 },               // 「水裡的狗也皺鼻子」
        { l: 2, id: 'dbDog', anim: 'nod' },                            // 「小狗心裡想」
        { l: 2, id: 'dbDogReflect', anim: 'nod' },
        { l: 3, id: 'dbDog', anim: 'wiggle' },                         // 「哼，敢學我！」
        { l: 3, id: 'dbDogReflect', anim: 'wiggle' },
        { l: 3, at: 0.6, fx: 'puff', x: 40, y: 30 }
      ]
    },
    { // 4 同一座橋：小狗盯著水裡的骨頭流口水（水裡的好像大一點），冒出想像泡泡（左右各抱一根骨頭）；張大嘴巴一叫，骨頭掉下去
      bg: 'bg-bridge.jpg',
      actors: [
        { id: 'dbDog', pose: 'drool', x: 48.3, y: 61, h: 32 },
        { id: 'dbDogReflect', pose: 'drool', x: 48.3, y: 98.6, h: 36.56, loop: 'still' },
        { id: 'dbBubble', pose: 'dream', x: 76, y: 47, h: 36, hidden: true },
        { id: 'dbBone', pose: 'bone', x: 46.5, y: 57, h: 18, z: 100, loop: 'still', hidden: true }
      ],
      cues: [
        { l: 0, at: 0.4, fx: 'sparkle', x: 44, y: 74 },               // 「水裡的骨頭」
        { l: 0, at: 1.4, id: 'dbDogReflect', h: 40.5, y: 102.5, dur: 1.2 },  // 「好像比他的大一點」（倒影慢慢變大一點）
        { l: 0, at: 1.6, id: 'dbDog', anim: 'nod' },
        { l: 1, at: 0.2, id: 'dbBubble', show: true },                 // 「他心裡想」
        { l: 1, at: 0.3, id: 'dbBubble', anim: 'wiggle' },
        { l: 2, id: 'dbBubble', anim: 'wiggle' },                      // 「兩根骨頭，一定比一根好吃！」
        { l: 2, at: 0.8, fx: 'hearts', x: 76, y: 24 },
        { l: 2, at: 1.6, id: 'dbDog', anim: 'hop' },
        { l: 3, at: 0.5, id: 'dbBubble', hide: true },                 // 「他張大嘴巴」
        { l: 3, at: 0.6, id: 'dbDog', pose: 'bark', anim: 'hop' },
        { l: 3, at: 0.6, id: 'dbDogReflect', hide: true },
        { l: 3, at: 0.6, id: 'dbBone', show: true },
        { l: 3, at: 0.7, id: 'dbBone', x: 46, y: 72, h: 18, dur: 0.9 },  // 骨頭從嘴邊掉下去
        { l: 4, id: 'dbDog', anim: 'wiggle' },                         // 「汪！把骨頭給我！」
        { l: 4, at: 0.2, id: 'dbBone', x: 47, y: 96, h: 15, dur: 1.4 },
        { l: 4, at: 1.6, id: 'dbBone', hide: true },
        { l: 4, at: 1.7, fx: 'sparkle', x: 48, y: 84 }
      ]
    },
    { // 5 撲通！骨頭掉進河裡，水花濺起來、一圈一圈水波，倒影被打碎；小狗兩眼發直、嘴巴還張著
      bg: 'bg-bridge-ripple.jpg',
      actors: [
        { id: 'dbDog', pose: 'stunned', x: 48.3, y: 61, h: 32 },
        { id: 'dbSplash', pose: 'splash', x: 50, y: 81, h: 20, loop: 'still' }
      ],
      cues: [
        { l: 0, id: 'dbSplash', anim: 'hop' },                         // 「撲通！」
        { l: 0, at: 0.2, fx: 'sparkle', x: 42, y: 70 },
        { l: 0, at: 1.6, id: 'dbSplash', anim: 'wiggle' },             // 「他的骨頭，掉進河裡了」
        { l: 0, at: 2.6, id: 'dbSplash', hide: true },
        { l: 1, at: 0.4, fx: 'sparkle', x: 30, y: 80 },               // 「水裡那根骨頭，也不見了」
        { l: 1, at: 0.9, fx: 'sparkle', x: 66, y: 86 },
        { l: 1, at: 1.4, id: 'dbDog', anim: 'nod' },
        { l: 2, id: 'dbDog', anim: 'wiggle' },                         // 「咦？我的骨頭呢？」
        { l: 2, at: 1.0, id: 'dbDog', anim: 'wiggle' }
      ]
    },
    { // 6 小木橋上（河岸開著黃色小花）：小狗趴在橋上哭，耳朵垂下來；小貓提著點心籃從右邊走過來，歪著頭問
      bg: 'bg-bridge.jpg',
      actors: [
        { id: 'dbDog', pose: 'cry', x: 36, y: 58.5, h: 22 },
        { id: 'dbCat', pose: 'walk', x: 118, y: 58, h: 36 }
      ],
      cues: [
        { l: 0, at: 0.4, id: 'dbDog', anim: 'nod' },                  // 「小狗趴在橋上」
        { l: 0, at: 1.8, id: 'dbDog', anim: 'nod' },                  // 「耳朵垂下來」
        { l: 1, id: 'dbDog', anim: 'wiggle' },                         // 「我的骨頭沒有了！」
        { l: 1, at: 1.2, id: 'dbDog', anim: 'wiggle' },
        { l: 2, at: 0.2, id: 'dbCat', x: 70, dur: 2.2 },              // 「小貓提著一籃點心走過來」
        { l: 3, id: 'dbCat', anim: 'nod' },                            // 「小狗，你怎麼了？」
        { l: 3, at: 0.8, fx: 'hearts', id: 'dbCat' }
      ]
    },
    { // 7 河面又平靜了：小狗氣呼呼地指著河水；小貓放下籃子，趴在欄杆後面對著水吐舌頭，水裡的小貓也吐舌頭；小狗嘴巴張成一個圓，小貓摀嘴笑
      bg: 'bg-bridge.jpg',
      actors: [
        { id: 'dbDog', pose: 'point', x: 26, y: 58, h: 34 },
        { id: 'dbCat', pose: 'walk', x: 70, y: 58, h: 36 },
        { id: 'dbBasket', pose: 'basket', x: 87, y: 57.5, h: 13, loop: 'still', hidden: true },
        { id: 'dbCatReflect', pose: 'tongue', x: 64.4, y: 91.5, h: 29.5, loop: 'still', hidden: true }
      ],
      cues: [
        { l: 0, id: 'dbDog', anim: 'wiggle' },                         // 「都是水裡那隻壞狗！」
        { l: 0, at: 0.8, fx: 'sparkle', x: 44, y: 84 },
        { l: 1, at: 0.2, id: 'dbBasket', show: true },                 // 「小貓對著水」放下籃子、趴到欄杆後面
        { l: 1, at: 0.3, id: 'dbCat', pose: 'tongue', x: 64.4, y: 61, h: 29.5, dur: 0.05 },
        { l: 1, at: 0.4, id: 'dbCatReflect', show: true },
        { l: 1, at: 1.4, id: 'dbCat', anim: 'wiggle' },               // 「吐一下舌頭」
        { l: 1, at: 1.4, id: 'dbCatReflect', anim: 'wiggle' },
        { l: 2, at: 0.3, fx: 'sparkle', x: 64, y: 76 },               // 「水裡的小貓」
        { l: 2, at: 1.4, id: 'dbCat', anim: 'wiggle' },               // 「也吐一下舌頭」
        { l: 2, at: 1.4, id: 'dbCatReflect', anim: 'wiggle' },
        { l: 2, at: 1.6, id: 'dbDog', pose: 'gasp', anim: 'hop' },    // 小狗看看水面、看看小貓，嘴巴張成一個圓
        { l: 3, id: 'dbCatReflect', hide: true },                      // 「嘻，水裡那隻狗，就是你自己呀！」
        { l: 3, id: 'dbCat', pose: 'laugh', x: 67, y: 58, h: 33, dur: 0.05 },
        { l: 3, at: 0.3, id: 'dbCat', anim: 'hop' },
        { l: 3, at: 2.0, id: 'dbDog', anim: 'nod' }
      ]
    },
    { // 8 傍晚的橋上，夕陽照在河面：小狗抓抓頭不好意思地笑；小貓把小魚點心分一半給他；兩個並排坐在橋中間一起吃
      bg: 'bg-bridge-sunset.jpg',
      actors: [
        { id: 'dbDog', pose: 'shy', x: 32, y: 58, h: 34 },
        { id: 'dbCat', pose: 'laugh', x: 67, y: 58, h: 33 },
        { id: 'dbBasket', pose: 'basket', x: 85, y: 57.5, h: 13, loop: 'still' }
      ],
      cues: [
        { l: 0, id: 'dbDog', anim: 'nod' },                            // 「原來，我是在跟自己搶骨頭！」
        { l: 0, at: 1.6, id: 'dbCat', anim: 'hop' },
        { l: 1, id: 'dbDog', anim: 'wiggle' },                         // 「一根骨頭，就很好吃了嘛！」
        { l: 2, id: 'dbCat', pose: 'share', x: 57, y: 58, h: 36, dur: 0.8 },  // 「別難過，我的點心分你一半！」
        { l: 2, at: 1.4, fx: 'hearts', x: 48, y: 36 },
        { l: 3, at: 0.4, id: 'dbCat', hide: true },                    // 「小狗和小貓坐在橋上，一起吃點心」
        { l: 3, at: 0.4, id: 'dbBasket', hide: true },
        { l: 3, at: 0.4, id: 'dbDog', pose: 'snack', x: 50, y: 58.5, h: 38, dur: 0.05 },
        { l: 3, at: 0.6, id: 'dbDog', anim: 'hop' },
        { l: 4, id: 'dbDog', anim: 'hop' },                            // 「跟朋友一起吃，最好吃！」
        { l: 4, at: 0.6, fx: 'hearts', x: 50, y: 24 },
        { l: 4, at: 1.4, fx: 'sparkle', x: 30, y: 82 },
        { l: 4, at: 1.8, fx: 'sparkle', x: 70, y: 86 }
      ]
    }
  ]
});
