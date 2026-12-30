/* 小小遊樂園的 service worker——讓整個網站在完全沒網路時照樣能玩。

   為什麼要做到「全部預先快取」而不是隨用隨存：使用者是五歲小孩，
   場合常常是車上、飛機上、長輩家。她不會「先連著網路把每一頁都逛一遍暖快取」，
   所以第一次載入時就要把所有頁面、程式、圖片、音樂一次收好（約 4.5 MB）。
   音樂也在清單裡——離線沒有背景音樂，對她來說就是壞掉了。

   放在 repo 根目錄是必要的：service worker 的 scope 不能超過自己的所在目錄，
   放在根目錄才能同時涵蓋 index / coloring / puzzle / words / stickers / cake / story / logic / blocks 九頁。

   汰舊方式：改動任何被快取的檔案時，把 CACHE_VERSION 往上加一號。
   activate 會刪掉所有 kids- 開頭但版本不符的 cache，不會留下舊檔混用。 */

const CACHE_VERSION = 'v46';
const CACHE_NAME = 'kids-' + CACHE_VERSION;
/* 新書（js/story-books.js 書單上的）不在預先快取裡：js/book-sync.js 在背景一本一本抓進這個 cache，
   它不跟版號走（改版不刪、不重抓），每個檔用書單上的雜湊判斷要不要更新。
   這裡只負責「讀」：核心 cache 沒有就看這裡。 */
const BOOKS_CACHE = 'kids-books';
const isBookFile = (path) => /\/(assets\/books|js\/books)\//.test(path);

/* 預先快取清單。每一筆都由 tools/check_precache.js 與實際程式碼雙向對帳，
   少列（離線會缺資產）或多列（列了不存在的檔會讓 install 整個失敗）都會被測出來。 */
const PRECACHE = [
  './',
  'index.html',
  'coloring.html',
  'puzzle.html',
  'words.html',
  'stickers.html',
  'cake.html',
  'story.html',
  'logic.html',
  'blocks.html',
  'manifest.json',
  // 樣式：base 是共用的（按鈕、注音、小熊泡泡、完成畫面），其餘一頁一支
  'css/base.css',
  'css/home.css',
  'css/puzzle.css',
  'css/coloring.css',
  'css/words.css',
  'css/stickers.css',
  'css/cake.css',
  'css/story.css',
  // 動動腦（邏輯小遊戲）：外殼一支，一間小屋一支
  'css/logic.css',
  'css/logic-tidy.css',
  'css/logic-beads.css',
  'css/logic-detective.css',
  'css/logic-river.css',
  // 積木屋：背景和積木都是程式現場畫的，沒有圖檔
  'css/blocks.css',
  // 程式
  'js/ui.js',
  'js/home.js',
  'js/cake-data.js',
  'js/cake-draw.js',
  'js/cake-shapes.js',
  'js/cake-state.js',
  'js/cake-toppings.js',
  'js/cake.js',
  'js/coloring.js',
  'js/kiosk.js',
  'js/lineart-animals.js',
  'js/lineart-data.js',
  'js/lineart-fantasy.js',
  'js/lineart-food.js',
  'js/lineart-vehicles.js',
  'js/lineart-scenes.js',
  'js/lineart-stories.js',
  'js/music.js',
  'js/patterns-data.js',
  'js/photo-tool.js',
  'js/undo-rect.js',
  'js/pictures-data.js',
  'js/puzzle-geom.js',
  'js/puzzle.js',
  'js/sound.js',
  'js/speech.js',
  'js/stamps-data.js',
  'js/stickers-data.js',
  'js/stickers-state.js',
  'js/stickers.js',
  'js/storage.js',
  'js/story-data.js',
  'js/story-script.js',
  'js/story-books.js',
  'js/book-sync.js',
  'js/story.js',
  'js/story-unicorn.js',
  'js/words.js',
  // 動動腦：外殼、四間小屋、已錄好的題目語音清單；圖是替這個遊戲畫的（清單在 docs/動動腦_補圖清單.md），其餘用現成的貼紙和故事角色
  'js/logic.js',
  'js/logic-audio.js',
  'js/logic-tidy.js',
  'js/logic-beads.js',
  'js/logic-detective.js',
  'js/logic-river.js',
  'js/blocks-state.js',
  'js/blocks-data.js',
  'js/blocks-draw.js',
  'js/blocks.js',
  'assets/logic/goat.png',
  'assets/logic/mama.png',
  'assets/logic/bg-dining.jpg',
  'assets/logic/bg-river.jpg',
  'assets/logic/cabbage-bitten.png',
  'assets/logic/cabbage.png',
  'assets/logic/cake-crown.png',
  'assets/logic/cake-eaten.png',
  'assets/logic/goat-nibble.png',
  'assets/logic/goat-shiver.png',
  'assets/logic/grandpa-row.png',
  'assets/logic/papa-bear.png',
  'assets/logic/princess-detective.png',
  'assets/logic/princess-necklace.png',
  'assets/logic/toy-ball.png',
  'assets/logic/toy-car.png',
  'assets/logic/toy-chick.png',
  'assets/logic/toy-duck.png',
  'assets/logic/toy-fish.png',
  'assets/logic/toy-wand.png',
  'assets/logic/wolf-tease.png',
  // 動動腦的題目語音（中文、英文各 63 句，旁白 Yui；清單由 tools/logic-tts/el_logic.py build 產生，跟 js/logic-audio.js 一致）
  'assets/logic/audio/en/beads.ask1.mp3',
  'assets/logic/audio/en/beads.ask3.mp3',
  'assets/logic/audio/en/beads.ask5.mp3',
  'assets/logic/audio/en/beads.ask6.mp3',
  'assets/logic/audio/en/beads.done6.mp3',
  'assets/logic/audio/en/beads.hint.mp3',
  'assets/logic/audio/en/beads.hint2.mp3',
  'assets/logic/audio/en/beads.hint3.mp3',
  'assets/logic/audio/en/beads.intro1.mp3',
  'assets/logic/audio/en/beads.intro2.mp3',
  'assets/logic/audio/en/beads.next.mp3',
  'assets/logic/audio/en/detective.adult.mp3',
  'assets/logic/audio/en/detective.c.big.mp3',
  'assets/logic/audio/en/detective.c.dry.mp3',
  'assets/logic/audio/en/detective.c.small.mp3',
  'assets/logic/audio/en/detective.c.wet.mp3',
  'assets/logic/audio/en/detective.c.yarn.mp3',
  'assets/logic/audio/en/detective.find.mp3',
  'assets/logic/audio/en/detective.intro1.mp3',
  'assets/logic/audio/en/detective.intro2.mp3',
  'assets/logic/audio/en/detective.last.mp3',
  'assets/logic/audio/en/detective.notme.mp3',
  'assets/logic/audio/en/detective.out.mp3',
  'assets/logic/audio/en/detective.pick.mp3',
  'assets/logic/audio/en/detective.same.mp3',
  'assets/logic/audio/en/detective.sorry.mp3',
  'assets/logic/audio/en/river.ask1.mp3',
  'assets/logic/audio/en/river.ask3.mp3',
  'assets/logic/audio/en/river.ask4.mp3',
  'assets/logic/audio/en/river.back.mp3',
  'assets/logic/audio/en/river.first.mp3',
  'assets/logic/audio/en/river.intro1.mp3',
  'assets/logic/audio/en/river.intro2.mp3',
  'assets/logic/audio/en/river.r.goat.mp3',
  'assets/logic/audio/en/river.r.wolf.mp3',
  'assets/logic/audio/en/river.think.mp3',
  'assets/logic/audio/en/river.win.mp3',
  'assets/logic/audio/en/river.win4.mp3',
  'assets/logic/audio/en/sys.good1.mp3',
  'assets/logic/audio/en/sys.good2.mp3',
  'assets/logic/audio/en/sys.good3.mp3',
  'assets/logic/audio/en/sys.level.mp3',
  'assets/logic/audio/en/sys.pick.mp3',
  'assets/logic/audio/en/tidy.ask1.mp3',
  'assets/logic/audio/en/tidy.ask2.mp3',
  'assets/logic/audio/en/tidy.ask3.mp3',
  'assets/logic/audio/en/tidy.ask4.mp3',
  'assets/logic/audio/en/tidy.b.animal.mp3',
  'assets/logic/audio/en/tidy.b.cloth.mp3',
  'assets/logic/audio/en/tidy.b.other.mp3',
  'assets/logic/audio/en/tidy.b.roll.mp3',
  'assets/logic/audio/en/tidy.b.sound.mp3',
  'assets/logic/audio/en/tidy.done4.mp3',
  'assets/logic/audio/en/tidy.hint2.mp3',
  'assets/logic/audio/en/tidy.hint3.mp3',
  'assets/logic/audio/en/tidy.intro1.mp3',
  'assets/logic/audio/en/tidy.intro2.mp3',
  'assets/logic/audio/en/tidy.t.ball.mp3',
  'assets/logic/audio/en/tidy.t.car.mp3',
  'assets/logic/audio/en/tidy.t.chick.mp3',
  'assets/logic/audio/en/tidy.t.duck.mp3',
  'assets/logic/audio/en/tidy.t.fish.mp3',
  'assets/logic/audio/en/tidy.t.wand.mp3',
  'assets/logic/audio/en/tidy.yes2.mp3',
  'assets/logic/audio/zh/beads.ask1.mp3',
  'assets/logic/audio/zh/beads.ask3.mp3',
  'assets/logic/audio/zh/beads.ask5.mp3',
  'assets/logic/audio/zh/beads.ask6.mp3',
  'assets/logic/audio/zh/beads.done6.mp3',
  'assets/logic/audio/zh/beads.hint.mp3',
  'assets/logic/audio/zh/beads.hint2.mp3',
  'assets/logic/audio/zh/beads.hint3.mp3',
  'assets/logic/audio/zh/beads.intro1.mp3',
  'assets/logic/audio/zh/beads.intro2.mp3',
  'assets/logic/audio/zh/beads.next.mp3',
  'assets/logic/audio/zh/detective.adult.mp3',
  'assets/logic/audio/zh/detective.c.big.mp3',
  'assets/logic/audio/zh/detective.c.dry.mp3',
  'assets/logic/audio/zh/detective.c.small.mp3',
  'assets/logic/audio/zh/detective.c.wet.mp3',
  'assets/logic/audio/zh/detective.c.yarn.mp3',
  'assets/logic/audio/zh/detective.find.mp3',
  'assets/logic/audio/zh/detective.intro1.mp3',
  'assets/logic/audio/zh/detective.intro2.mp3',
  'assets/logic/audio/zh/detective.last.mp3',
  'assets/logic/audio/zh/detective.notme.mp3',
  'assets/logic/audio/zh/detective.out.mp3',
  'assets/logic/audio/zh/detective.pick.mp3',
  'assets/logic/audio/zh/detective.same.mp3',
  'assets/logic/audio/zh/detective.sorry.mp3',
  'assets/logic/audio/zh/river.ask1.mp3',
  'assets/logic/audio/zh/river.ask3.mp3',
  'assets/logic/audio/zh/river.ask4.mp3',
  'assets/logic/audio/zh/river.back.mp3',
  'assets/logic/audio/zh/river.first.mp3',
  'assets/logic/audio/zh/river.intro1.mp3',
  'assets/logic/audio/zh/river.intro2.mp3',
  'assets/logic/audio/zh/river.r.goat.mp3',
  'assets/logic/audio/zh/river.r.wolf.mp3',
  'assets/logic/audio/zh/river.think.mp3',
  'assets/logic/audio/zh/river.win.mp3',
  'assets/logic/audio/zh/river.win4.mp3',
  'assets/logic/audio/zh/sys.good1.mp3',
  'assets/logic/audio/zh/sys.good2.mp3',
  'assets/logic/audio/zh/sys.good3.mp3',
  'assets/logic/audio/zh/sys.level.mp3',
  'assets/logic/audio/zh/sys.pick.mp3',
  'assets/logic/audio/zh/tidy.ask1.mp3',
  'assets/logic/audio/zh/tidy.ask2.mp3',
  'assets/logic/audio/zh/tidy.ask3.mp3',
  'assets/logic/audio/zh/tidy.ask4.mp3',
  'assets/logic/audio/zh/tidy.b.animal.mp3',
  'assets/logic/audio/zh/tidy.b.cloth.mp3',
  'assets/logic/audio/zh/tidy.b.other.mp3',
  'assets/logic/audio/zh/tidy.b.roll.mp3',
  'assets/logic/audio/zh/tidy.b.sound.mp3',
  'assets/logic/audio/zh/tidy.done4.mp3',
  'assets/logic/audio/zh/tidy.hint2.mp3',
  'assets/logic/audio/zh/tidy.hint3.mp3',
  'assets/logic/audio/zh/tidy.intro1.mp3',
  'assets/logic/audio/zh/tidy.intro2.mp3',
  'assets/logic/audio/zh/tidy.t.ball.mp3',
  'assets/logic/audio/zh/tidy.t.car.mp3',
  'assets/logic/audio/zh/tidy.t.chick.mp3',
  'assets/logic/audio/zh/tidy.t.duck.mp3',
  'assets/logic/audio/zh/tidy.t.fish.mp3',
  'assets/logic/audio/zh/tidy.t.wand.mp3',
  'assets/logic/audio/zh/tidy.yes2.mp3',
  // 字型與圖示
  'assets/icon-192.png',
  'assets/icon-512.png',
  // 單字資料
  'assets/data/words.json',
  // 點陣著色線稿：動物 15 隻＋獨角獸、公主與城堡 14 張、場景 8 張
  'assets/lineart/bear.png',
  'assets/lineart/castle-cloud.png',
  'assets/lineart/castle-lollipop.png',
  'assets/lineart/castle-star.png',
  'assets/lineart/crown.png',
  'assets/lineart/little-princess-castle.png',
  'assets/lineart/mermaid.png',
  'assets/lineart/princess-braid.png',
  'assets/lineart/princess-castle.png',
  'assets/lineart/princess-curly.png',
  'assets/lineart/princess-flower.png',
  'assets/lineart/princess-front-castle.png',
  'assets/lineart/princess-puppy.png',
  'assets/lineart/princess-smile.png',
  'assets/lineart/pumpkin-carriage.png',
  'assets/lineart/butterfly.png',
  'assets/lineart/cat.png',
  'assets/lineart/duck.png',
  'assets/lineart/elephant.png',
  'assets/lineart/fish.png',
  'assets/lineart/frog.png',
  'assets/lineart/giraffe.png',
  'assets/lineart/monkey.png',
  'assets/lineart/owl.png',
  'assets/lineart/panda.png',
  'assets/lineart/penguin.png',
  'assets/lineart/pig.png',
  'assets/lineart/rabbit.png',
  'assets/lineart/unicorn.png',
  'assets/lineart/whale.png',
  'assets/lineart/story-princess-pink.png',
  'assets/lineart/story-pinky-promise.png',
  'assets/lineart/story-rapunzel.png',
  'assets/lineart/story-rapunzel-birds.png',
  'assets/lineart/story-ella-dance.png',
  'assets/lineart/story-fairy-godmother.png',
  'assets/lineart/story-crystal-slipper.png',
  'assets/lineart/story-prince.png',
  'assets/lineart/story-snow-princess.png',
  'assets/lineart/story-magic-mirror.png',
  'assets/lineart/story-queen.png',
  'assets/lineart/story-change-rabbit.png',
  'assets/lineart/story-golden-harp.png',
  'assets/lineart/story-wolf-nightcap.png',
  'assets/lineart/story-wolf-wave.png',
  'assets/lineart/story-tiger.png',
  'assets/lineart/story-dragon.png',
  'assets/lineart/story-horse.png',
  'assets/lineart/story-white-pony.png',
  'assets/lineart/story-rooster.png',
  'assets/lineart/story-snake.png',
  'assets/lineart/story-sheep.png',
  'assets/lineart/story-mouse.png',
  'assets/lineart/story-mouse-coachman.png',
  'assets/lineart/story-puppy.png',
  'assets/lineart/story-kitten-nap.png',
  'assets/lineart/story-cow.png',
  'assets/lineart/story-hen-egg.png',
  'assets/lineart/story-rabbit-pound.png',
  'assets/lineart/story-bear-pajamas.png',
  'assets/lineart/story-mama-bear-book.png',
  'assets/lineart/story-turtle.png',
  'assets/lineart/story-frog-mama.png',
  'assets/lineart/story-frog-pillow.png',
  'assets/lineart/story-clownfish.png',
  'assets/lineart/story-white-bird.png',
  'assets/lineart/story-blue-bird.png',
  'assets/lineart/story-red-hood.png',
  'assets/lineart/story-red-hood-skip.png',
  'assets/lineart/story-candy-witch.png',
  'assets/lineart/story-gretel-lollipop.png',
  'assets/lineart/story-nian.png',
  'assets/lineart/story-nian-hop.png',
  'assets/lineart/story-mei.png',
  'assets/lineart/story-dwarf.png',
  'assets/lineart/story-jack-climb.png',
  'assets/lineart/story-teacup-peek.png',
  'assets/lineart/story-giant.png',
  'assets/lineart/story-king.png',
  'assets/lineart/story-moon.png',
  'assets/lineart/story-sun.png',
  'assets/lineart/story-wind-sun-friends.png',
  'assets/lineart/story-water-drop.png',
  'assets/lineart/story-drops-hug.png',
  'assets/lineart/story-smile-flower.png',
  'assets/lineart/story-apple-friend.png',
  'assets/lineart/story-tooth.png',
  'assets/lineart/story-big-pumpkin.png',
  'assets/lineart/animal-teaparty.png',
  'assets/lineart/elephant-bird.png',
  'assets/lineart/fruit-basket.png',
  'assets/lineart/icecream-cupcake.png',
  'assets/lineart/panda-bamboo.png',
  'assets/lineart/princess-dog.png',
  'assets/lineart/squirrel-tree.png',
  'assets/lineart/sunflowers.png',
  'assets/lineart/ambulance.png',
  'assets/lineart/bus.png',
  'assets/lineart/cement-mixer.png',
  'assets/lineart/dump-truck.png',
  'assets/lineart/excavator.png',
  'assets/lineart/fire-truck.png',
  'assets/lineart/garbage-truck.png',
  'assets/lineart/ice-cream-truck.png',
  'assets/lineart/police-car.png',
  'assets/lineart/race-car.png',
  'assets/lineart/tractor.png',
  'assets/lineart/train.png',
  // 拼圖與單字卡圖片
  'assets/pictures/bear.svg',
  'assets/pictures/house.svg',
  'assets/pictures/rocket.svg',
  'assets/pictures/sea.svg',
  'assets/pictures/animals/bear.png',
  'assets/pictures/animals/duck.png',
  'assets/pictures/animals/elephant.png',
  'assets/pictures/animals/frog.png',
  'assets/pictures/animals/giraffe.png',
  'assets/pictures/animals/monkey.png',
  'assets/pictures/animals/owl.png',
  'assets/pictures/animals/panda.png',
  'assets/pictures/animals/penguin.png',
  'assets/pictures/animals/pig.png',
  'assets/pictures/animals/rabbit.png',
  'assets/pictures/animals/whale.png',
  'assets/pictures/fruits/apple.svg',
  'assets/pictures/fruits/banana.svg',
  'assets/pictures/fruits/grapes.svg',
  'assets/pictures/fruits/pineapple.svg',
  'assets/pictures/fruits/strawberry.svg',
  'assets/pictures/fruits/watermelon.svg',
  'assets/pictures/vehicles/ambulance.png',
  'assets/pictures/vehicles/bus.png',
  'assets/pictures/vehicles/dump-truck.png',
  'assets/pictures/vehicles/excavator.png',
  'assets/pictures/vehicles/race-car.png',
  'assets/pictures/vehicles/tractor.png',
  'assets/pictures/vehicles/train.png',
  // 拼圖用的滿版場景（主角圖）
  'assets/puzzle/ambulance.jpg',
  'assets/puzzle/bear.jpg',
  'assets/puzzle/bus.jpg',
  'assets/puzzle/castle.jpg',
  'assets/puzzle/cement-mixer.jpg',
  'assets/puzzle/duck.jpg',
  'assets/puzzle/dump-truck.jpg',
  'assets/puzzle/elephant.jpg',
  'assets/puzzle/excavator.jpg',
  'assets/puzzle/fire-truck.jpg',
  'assets/puzzle/frog.jpg',
  'assets/puzzle/garbage-truck.jpg',
  'assets/puzzle/giraffe.jpg',
  'assets/puzzle/ice-cream-truck.jpg',
  'assets/puzzle/mermaid.jpg',
  'assets/puzzle/monkey.jpg',
  'assets/puzzle/owl.jpg',
  'assets/puzzle/panda.jpg',
  'assets/puzzle/penguin.jpg',
  'assets/puzzle/pig.jpg',
  'assets/puzzle/police-car.jpg',
  'assets/puzzle/princess-braid.jpg',
  'assets/puzzle/princess.jpg',
  'assets/puzzle/rabbit.jpg',
  'assets/puzzle/race-car.jpg',
  'assets/puzzle/tractor.jpg',
  'assets/puzzle/train.jpg',
  'assets/puzzle/whale.jpg',
  // 貼紙場景的背景與貼紙
  'assets/backgrounds/beach.svg',
  'assets/backgrounds/castle.svg',
  'assets/backgrounds/forest.svg',
  'assets/stickers/apple.svg',
  'assets/stickers/banana.svg',
  'assets/stickers/bear.png',
  'assets/stickers/cake.svg',
  'assets/stickers/cupcake.svg',
  'assets/stickers/donut.svg',
  'assets/stickers/duck.png',
  'assets/stickers/elephant.png',
  'assets/stickers/frog.png',
  'assets/stickers/giraffe.png',
  'assets/stickers/grapes.svg',
  'assets/stickers/icecream.svg',
  'assets/stickers/mermaid.png',
  'assets/stickers/monkey.png',
  'assets/stickers/owl.png',
  'assets/stickers/panda.png',
  'assets/stickers/penguin.png',
  'assets/stickers/pig.png',
  'assets/stickers/pineapple.svg',
  'assets/stickers/princess-braid.png',
  'assets/stickers/princess.png',
  'assets/stickers/rabbit.png',
  'assets/stickers/rainbow.svg',
  'assets/stickers/strawberry.svg',
  'assets/stickers/unicorn.png',
  'assets/stickers/watermelon.svg',
  'assets/stickers/whale.png',
  'assets/stickers/ambulance.png',
  'assets/stickers/bus.png',
  'assets/stickers/cement-mixer.png',
  'assets/stickers/dump-truck.png',
  'assets/stickers/excavator.png',
  'assets/stickers/fire-truck.png',
  'assets/stickers/garbage-truck.png',
  'assets/stickers/ice-cream-truck.png',
  'assets/stickers/police-car.png',
  'assets/stickers/race-car.png',
  'assets/stickers/tractor.png',
  'assets/stickers/train.png',
  // 背景音樂
  'assets/music/childrens-march.mp3',
  'assets/music/fluffing-a-duck.mp3',
  'assets/music/monkeys-spinning-monkeys.mp3',
  // 音效
  'assets/sfx/click.m4a',
  'assets/sfx/pop.m4a',
  'assets/sfx/snap.m4a',
  'assets/sfx/win.m4a',
  // 故事書：背景、去背的角色、每頁的配音（中文＋英文）
  'assets/story/bg/beach.jpg',
  'assets/story/bg/bedroom-night.jpg',
  'assets/story/bg/farm.jpg',
  'assets/story/bg/forest-morning.jpg',
  'assets/story/bg/forest.jpg',
  'assets/story/bg/garden-night.jpg',
  'assets/story/bg/hill-tree.jpg',
  'assets/story/bg/meadow.jpg',
  'assets/story/bg/path-tree.jpg',
  'assets/story/bg/pond.jpg',
  'assets/story/bg/savanna.jpg',
  'assets/story/bg/sky-night.jpg',
  'assets/story/chars/bear-hug.png',
  'assets/story/chars/bear-point.png',
  'assets/story/chars/bear-sad.png',
  'assets/story/chars/bear-sleep.png',
  'assets/story/chars/bear-wake.png',
  'assets/story/chars/bear-walk.png',
  'assets/story/chars/cat-cheer.png',
  'assets/story/chars/cat-pull.png',
  'assets/story/chars/dog-cheer.png',
  'assets/story/chars/dog-pull.png',
  'assets/story/chars/frog-jump.png',
  'assets/story/chars/frog-sit.png',
  'assets/story/chars/giraffe-bend.png',
  'assets/story/chars/giraffe-stand.png',
  'assets/story/chars/girl-cheer.png',
  'assets/story/chars/girl-pull.png',
  'assets/story/chars/grandma-cheer.png',
  'assets/story/chars/grandma-pull.png',
  'assets/story/chars/grandpa-cheer.png',
  'assets/story/chars/grandpa-pull.png',
  'assets/story/chars/hare-proud.png',
  'assets/story/chars/hare-run.png',
  'assets/story/chars/hare-shock.png',
  'assets/story/chars/hare-sleep.png',
  'assets/story/chars/house-brick.png',
  'assets/story/chars/house-straw-down.png',
  'assets/story/chars/house-straw.png',
  'assets/story/chars/house-wood-down.png',
  'assets/story/chars/house-wood.png',
  'assets/story/chars/lion-happy.png',
  'assets/story/chars/lion-laugh.png',
  'assets/story/chars/lion-net.png',
  'assets/story/chars/lion-sleep.png',
  'assets/story/chars/lion-wake.png',
  'assets/story/chars/lion-walk.png',
  'assets/story/chars/mouse-cheer.png',
  'assets/story/chars/mouse-chew.png',
  'assets/story/chars/mouse-plead.png',
  'assets/story/chars/mouse-pull.png',
  'assets/story/chars/mouse-run.png',
  'assets/story/chars/net-torn.png',
  'assets/story/chars/pig1-run.png',
  'assets/story/chars/pig1-stand.png',
  'assets/story/chars/pig2-run.png',
  'assets/story/chars/pig2-stand.png',
  'assets/story/chars/pig3-brick.png',
  'assets/story/chars/pig3-cheer.png',
  'assets/story/chars/princess-bed.png',
  'assets/story/chars/princess-cup.png',
  'assets/story/chars/princess-lean.png',
  'assets/story/chars/princess-reach.png',
  'assets/story/chars/princess-run.png',
  'assets/story/chars/soup-pot.png',
  'assets/story/chars/tortoise-cheer.png',
  'assets/story/chars/tortoise-walk.png',
  'assets/story/chars/turnip-big.png',
  'assets/story/chars/turnip-ground.png',
  'assets/story/chars/unicorn-ride.png',
  'assets/story/chars/unicorn-walk.png',
  'assets/story/chars/whale-happy.png',
  'assets/story/chars/wolf-blow.png',
  'assets/story/chars/wolf-stand.png',
  'assets/story/chars/wolf-tired.png',
  'assets/story/audio/bear-hug-1-en.mp3',
  'assets/story/audio/bear-hug-1.mp3',
  'assets/story/audio/bear-hug-2-en.mp3',
  'assets/story/audio/bear-hug-2.mp3',
  'assets/story/audio/bear-hug-3-en.mp3',
  'assets/story/audio/bear-hug-3.mp3',
  'assets/story/audio/bear-hug-4-en.mp3',
  'assets/story/audio/bear-hug-4.mp3',
  'assets/story/audio/bear-hug-5-en.mp3',
  'assets/story/audio/bear-hug-5.mp3',
  'assets/story/audio/bear-hug-6-en.mp3',
  'assets/story/audio/bear-hug-6.mp3',
  'assets/story/audio/bear-hug-7-en.mp3',
  'assets/story/audio/bear-hug-7.mp3',
  'assets/story/audio/bear-hug-8-en.mp3',
  'assets/story/audio/bear-hug-8.mp3',
  'assets/story/audio/lion-mouse-1-en.mp3',
  'assets/story/audio/lion-mouse-1.mp3',
  'assets/story/audio/lion-mouse-2-en.mp3',
  'assets/story/audio/lion-mouse-2.mp3',
  'assets/story/audio/lion-mouse-3-en.mp3',
  'assets/story/audio/lion-mouse-3.mp3',
  'assets/story/audio/lion-mouse-4-en.mp3',
  'assets/story/audio/lion-mouse-4.mp3',
  'assets/story/audio/lion-mouse-5-en.mp3',
  'assets/story/audio/lion-mouse-5.mp3',
  'assets/story/audio/lion-mouse-6-en.mp3',
  'assets/story/audio/lion-mouse-6.mp3',
  'assets/story/audio/lion-mouse-7-en.mp3',
  'assets/story/audio/lion-mouse-7.mp3',
  'assets/story/audio/lion-mouse-8-en.mp3',
  'assets/story/audio/lion-mouse-8.mp3',
  'assets/story/audio/princess-star-1-en.mp3',
  'assets/story/audio/princess-star-1.mp3',
  'assets/story/audio/princess-star-2-en.mp3',
  'assets/story/audio/princess-star-2.mp3',
  'assets/story/audio/princess-star-3-en.mp3',
  'assets/story/audio/princess-star-3.mp3',
  'assets/story/audio/princess-star-4-en.mp3',
  'assets/story/audio/princess-star-4.mp3',
  'assets/story/audio/princess-star-5-en.mp3',
  'assets/story/audio/princess-star-5.mp3',
  'assets/story/audio/princess-star-6-en.mp3',
  'assets/story/audio/princess-star-6.mp3',
  'assets/story/audio/princess-star-7-en.mp3',
  'assets/story/audio/princess-star-7.mp3',
  'assets/story/audio/princess-star-8-en.mp3',
  'assets/story/audio/princess-star-8.mp3',
  'assets/story/audio/three-pigs-1-en.mp3',
  'assets/story/audio/three-pigs-1.mp3',
  'assets/story/audio/three-pigs-2-en.mp3',
  'assets/story/audio/three-pigs-2.mp3',
  'assets/story/audio/three-pigs-3-en.mp3',
  'assets/story/audio/three-pigs-3.mp3',
  'assets/story/audio/three-pigs-4-en.mp3',
  'assets/story/audio/three-pigs-4.mp3',
  'assets/story/audio/three-pigs-5-en.mp3',
  'assets/story/audio/three-pigs-5.mp3',
  'assets/story/audio/three-pigs-6-en.mp3',
  'assets/story/audio/three-pigs-6.mp3',
  'assets/story/audio/three-pigs-7-en.mp3',
  'assets/story/audio/three-pigs-7.mp3',
  'assets/story/audio/three-pigs-8-en.mp3',
  'assets/story/audio/three-pigs-8.mp3',
  'assets/story/audio/tortoise-hare-1-en.mp3',
  'assets/story/audio/tortoise-hare-1.mp3',
  'assets/story/audio/tortoise-hare-2-en.mp3',
  'assets/story/audio/tortoise-hare-2.mp3',
  'assets/story/audio/tortoise-hare-3-en.mp3',
  'assets/story/audio/tortoise-hare-3.mp3',
  'assets/story/audio/tortoise-hare-4-en.mp3',
  'assets/story/audio/tortoise-hare-4.mp3',
  'assets/story/audio/tortoise-hare-5-en.mp3',
  'assets/story/audio/tortoise-hare-5.mp3',
  'assets/story/audio/tortoise-hare-6-en.mp3',
  'assets/story/audio/tortoise-hare-6.mp3',
  'assets/story/audio/tortoise-hare-7-en.mp3',
  'assets/story/audio/tortoise-hare-7.mp3',
  'assets/story/audio/tortoise-hare-8-en.mp3',
  'assets/story/audio/tortoise-hare-8.mp3',
  'assets/story/audio/turnip-1-en.mp3',
  'assets/story/audio/turnip-1.mp3',
  'assets/story/audio/turnip-2-en.mp3',
  'assets/story/audio/turnip-2.mp3',
  'assets/story/audio/turnip-3-en.mp3',
  'assets/story/audio/turnip-3.mp3',
  'assets/story/audio/turnip-4-en.mp3',
  'assets/story/audio/turnip-4.mp3',
  'assets/story/audio/turnip-5-en.mp3',
  'assets/story/audio/turnip-5.mp3',
  'assets/story/audio/turnip-6-en.mp3',
  'assets/story/audio/turnip-6.mp3',
  'assets/story/audio/turnip-7-en.mp3',
  'assets/story/audio/turnip-7.mp3',
  'assets/story/audio/turnip-8-en.mp3',
  'assets/story/audio/turnip-8.mp3'
];

/* install：把整份清單抓下來，全部到齊才 skipWaiting 換新版。
   - 每筆都用 cache:'reload' 抓：預設會走瀏覽器的 HTTP 快取，升版時會把「上一版」的檔案
     原封不動搬進新 cache（2026-09-03 實測踩到：kids-v2 裡的 words.js 還是舊檔）。
   - 可續傳：離線包長到約 13 MB，iPad 上要下載一兩分鐘，App 一被切走 install 就被砍；
     以前用 addAll 是「全有全無」，每次重開都從零開始，平板可能永遠換不了新版
     （2026-11-06 車車上線時遇到）。改成逐筆 put，本版 cache 裡已經有的就跳過，
     下次打開只補缺的。同一版號的檔案內容不會變（改檔就升版），所以留下來的半套是可以信任的。
   - 仍然要全部到齊才算 install 成功：缺任何一筆就丟錯、這版 SW 不啟用，
     寧可維持舊版，也不要裝上「半殘」的快取讓小孩離線時點開才發現圖是破的。
   - 每抓完一筆就廣播進度，首頁右下角的版本號會顯示「下載中 N%」。 */
const INSTALL_WORKERS = 4;

function broadcast(msg) {
  if (!self.clients || !self.clients.matchAll) return Promise.resolve();
  return self.clients.matchAll({ includeUncontrolled: true, type: 'window' })
    .then((list) => list.forEach((c) => c.postMessage(msg)))
    .catch(() => {});
}

function precacheAll(cache) {
  return cache.keys().then((reqs) => {
    const have = new Set(reqs.map((r) => new URL(r.url).pathname));
    const todo = PRECACHE.filter((u) => !have.has(new URL(u, self.location.href).pathname));
    const total = PRECACHE.length;
    let done = total - todo.length;
    let next = 0;
    const worker = () => {
      if (next >= todo.length) return Promise.resolve();
      const url = todo[next++];
      return fetch(new Request(url, { cache: 'reload' })).then((res) => {
        if (!res || !res.ok) throw new Error('預快取失敗：' + url + '（' + (res && res.status) + '）');
        return cache.put(url, res);
      }).then(() => {
        done++;
        broadcast({ type: 'sw-progress', version: CACHE_VERSION, done: done, total: total });
        return worker();
      });
    };
    const ws = [];
    for (let i = 0; i < INSTALL_WORKERS; i++) ws.push(worker());
    return Promise.all(ws);
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(precacheAll)
      .then(() => self.skipWaiting())
  );
});

/* 首頁問「你是哪一版」：版本號要顯示「正在用的」SW，不能看 cache 名稱——
   新版一開始下載就會建出空的 kids-vN，看名字會在還沒換好時就以為是新版。 */
self.addEventListener('message', (event) => {
  if (event.data === 'version' && event.ports && event.ports[0]) {
    event.ports[0].postMessage(CACHE_VERSION);
  }
});

/* activate：刪掉所有 kids- 開頭但版本不符的舊 cache，避免舊資產愈積愈多，
   然後 clients.claim() 讓已經開著的分頁立刻換由新版 SW 接管。 */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(
        names
          .filter((n) => n.startsWith('kids-') && n !== CACHE_NAME && n !== BOOKS_CACHE)
          .map((n) => caches.delete(n))
      ))
      .then(() => self.clients.claim())
  );
});

/* 從一份完整的快取回應切出 Range 要求的片段。
   為什麼一定要做：iOS Safari 的 <audio> 播媒體時會帶 Range 標頭，
   如果直接把整包 200 回給它，Safari 會拒播或播到一半停掉——
   背景音樂就這樣悄悄壞掉。這裡自己切 bytes 並回 206。 */
function rangeResponse(cached, rangeHeader) {
  return cached.arrayBuffer().then((buf) => {
    const total = buf.byteLength;
    const m = /^bytes=(\d*)-(\d*)$/.exec(String(rangeHeader).trim());
    if (!m) return cached;

    let start, end;
    if (m[1] === '') {
      // 「bytes=-500」＝最後 500 bytes
      const suffix = parseInt(m[2], 10);
      if (!isFinite(suffix) || suffix <= 0) return cached;
      start = Math.max(0, total - suffix);
      end = total - 1;
    } else {
      start = parseInt(m[1], 10);
      end = m[2] === '' ? total - 1 : parseInt(m[2], 10);
    }
    if (!isFinite(start) || start >= total || start < 0) {
      // 範圍越界，照規範回 416
      return new Response(null, {
        status: 416,
        statusText: 'Range Not Satisfiable',
        headers: { 'Content-Range': 'bytes */' + total }
      });
    }
    if (!isFinite(end) || end >= total) end = total - 1;

    const slice = buf.slice(start, end + 1);
    const headers = new Headers();
    const type = cached.headers.get('Content-Type');
    if (type) headers.set('Content-Type', type);
    headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + total);
    headers.set('Accept-Ranges', 'bytes');
    headers.set('Content-Length', String(slice.byteLength));
    return new Response(slice, { status: 206, statusText: 'Partial Content', headers });
  });
}

/* fetch：cache-first。
   只管同源的 GET——外部請求與 POST 一律不插手，直接讓瀏覽器自己處理。
   ignoreSearch: true 是因為圖片／音檔有時會被加上快取破壞用的 query，
   忽略 query 才能命中同一份檔案。 */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // book-sync.js 自己在抓新書：不攔，直接走網路
  if (req.headers.get('x-book-sync')) return;

  const book = isBookFile(url.pathname);
  event.respondWith(
    caches.match(req, { ignoreSearch: true, cacheName: CACHE_NAME })
      .then((hit) => hit || caches.match(req, { ignoreSearch: true, cacheName: BOOKS_CACHE }))
      .then((cached) => {
      if (cached) {
        const range = req.headers.get('range');
        return range ? rangeResponse(cached.clone(), range) : cached;
      }

      return fetch(req).then((res) => {
        // 只把成功的同源基本回應寫回快取；opaque／錯誤回應存了只會毒化快取。
        // 新書的檔不寫：那是 book-sync.js 的事（要帶雜湊），寫進核心 cache 下次改版就白丟了
        if (res && res.ok && res.type === 'basic' && !book) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => {
        /* 離線且沒命中。若是換頁（navigation），退回對應的 HTML；
           連那頁都沒有就退回首頁，至少不會看到瀏覽器的恐龍錯誤頁。 */
        if (req.mode === 'navigate') {
          const page = url.pathname.split('/').pop() || 'index.html';
          return caches.match(page, { cacheName: CACHE_NAME })
            .then((hit) => hit || caches.match('index.html', { cacheName: CACHE_NAME }))
            .then((hit) => hit || Response.error());
        }
        return Response.error();
      });
    })
  );
});
