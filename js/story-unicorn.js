/* 《公主和迷路的小獨角獸》專用。提示和手勢只存在於這一頁，分鏡與錄音共用原書。 */
window.UnicornStory = (() => {
  'use strict';
  const id = 'princess-unicorn';
  const modes = document.getElementById('unicornModes');
  const prompts = {
    1: ['找ㄓㄠˇ 找˙ㄓㄠ 彩ㄘㄞˇ 虹ㄏㄨㄥˊ 尾ㄨㄟˇ 巴˙ㄅㄚ', 'Find the rainbow tail.'],
    2: ['拿ㄋㄚˊ 手ㄕㄡˇ 帕ㄆㄚˋ 擦ㄘㄚ 眼ㄧㄢˇ 淚ㄌㄟˋ', 'Wipe her tears with the cloth.'],
    4: ['點ㄉㄧㄢˇ 小ㄒㄧㄠˇ 鳥ㄋㄧㄠˇ 問ㄨㄣˋ 路ㄌㄨˋ', 'Tap the bird to ask the way.'],
    6: ['跟ㄍㄣ 著˙ㄓㄜ 星ㄒㄧㄥ 星˙ㄒㄧㄥ 走ㄗㄡˇ', 'Follow the stars to the rainbow.']
  };

  function decorate(card, lang, play, listen) {
    const en = lang === 'en';
    const badge = document.createElement('span');
    badge.className = 'pu-badge';
    badge.innerHTML = UI.icon('star') + (en ? 'Play' : UI.zy('互ㄏㄨˋ 動ㄉㄨㄥˋ'));
    card.appendChild(badge);
    card.setAttribute('aria-haspopup', 'dialog');
    document.getElementById('puClose').setAttribute('aria-label', en ? 'Back' : '返回');
    document.getElementById('puClose').onclick = () => modes.close();
    function option(key, zh, english, open) {
      const btn = document.getElementById(key);
      btn.querySelector('span').innerHTML = en ? english : UI.zy(zh);
      btn.setAttribute('aria-label', en ? english : UI.plain(zh));
      btn.onclick = () => { modes.close(); open(); };
    }
    option('puListen', '聽ㄊㄧㄥ 故ㄍㄨˋ 事ㄕˋ', 'Listen', listen);
    option('puPlay', '玩ㄨㄢˊ 故ㄍㄨˋ 事ㄕˋ', 'Play', play);
  }

  function choose(card) {
    const cover = card.querySelector('.story-cover');
    const hero = modes.querySelector('.pu-cover');
    hero.style.backgroundImage = cover.style.backgroundImage;
    if (!hero.querySelector('.cover-hero')) hero.appendChild(cover.firstElementChild.cloneNode(true));
    const title = card.querySelector('.story-title');
    const label = document.getElementById('unicornTitle');
    label.className = title.className;
    label.innerHTML = title.innerHTML;
    modes.showModal();
  }

  const clothArt = '<svg viewBox="0 0 100 100" aria-hidden="true">' +
    '<path fill="#fff8fa" stroke="#63396a" stroke-width="3" d="M16 14 Q23 8 38 14 T68 14 Q90 7 87 25 Q82 50 91 76 Q95 90 75 87 Q49 82 25 91 Q6 95 11 76 Q17 53 10 32 Q5 20 16 14Z"/>' +
    '<path fill="#ffe3f2" stroke="#ff80b3" stroke-dasharray="5 3" stroke-width="3" d="M19 21 Q50 28 79 20 Q74 52 82 79 Q50 74 20 83 Q25 48 19 21Z"/>' +
    '<path fill="#ff699a" stroke="#a34062" stroke-width="2" d="M50 68 Q20 49 35 38 Q44 33 50 43 Q59 30 68 41 Q77 51 50 68Z"/></svg>';

  function start(number, api) {
    if (!prompts[number]) return null;
    const { stage, captionEl, fire, fxAt, makeActor, finish } = api;
    const en = api.lang === 'en';
    const [zh, english] = prompts[number];
    const words = en ? english : UI.plain(zh);
    const layer = document.createElement('div');
    layer.className = 'pu-layer';
    layer.dataset.task = number;
    stage.appendChild(layer);
    const prompt = document.createElement('button');
    prompt.type = 'button';
    prompt.className = 'pu-prompt' + (en ? ' en' : '');
    prompt.innerHTML = '<span class="btn say">' + UI.icon('speaker') + '</span><span>' +
      (en ? english : UI.zy(zh)) + '</span>';
    prompt.setAttribute('aria-label', words);
    captionEl.after(prompt); // 不改字幕，轉向或字型載入時仍可正常重排。
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    let solved = false;
    function speak() {
      if (solved || document.hidden || !window.Speech) return;
      Speech.say(words, { lang: en ? 'en-US' : 'zh-TW', rate: 0.9, force: true });
    }
    prompt.onclick = speak;
    later(speak, 400);
    later(() => layer.classList.add('pu-help'), 3500);

    function at(el, x, y) {
      el.style.left = x + '%';
      el.style.top = y + '%';
    }
    function target(name, x, y, content = '') {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pu-target ' + name;
      b.setAttribute('aria-label', words);
      b.innerHTML = content;
      at(b, x, y);
      layer.appendChild(b);
      return b;
    }
    function celebrate(x, y, effect = 'sparkle') {
      solved = true;
      if (window.Speech) Speech.cancel();
      if (window.Sound) Sound.snap();
      fxAt(effect, x, y);
      layer.hidden = true;
      prompt.hidden = true;
      later(finish, 850);
    }
    function point(e) {
      const r = stage.getBoundingClientRect();
      return [(e.clientX - r.left) * 100 / r.width, (e.clientY - r.top) * 100 / r.height];
    }
    // 以舞台百分比判定，轉向後仍然對準角色。移出舞台時也能接到放手。
    function drag(el, move, reset) {
      let finger = null;
      el.onpointerdown = e => {
        if (!e.isPrimary || finger !== null || solved) return;
        finger = e.pointerId;
        el.setPointerCapture(finger);
        move(...point(e));
      };
      el.onpointermove = e => {
        if (!solved && e.pointerId === finger) move(...point(e));
      };
      el.onlostpointercapture = e => {
        if (e.pointerId !== finger) return;
        finger = null;
        if (!solved) reset();
      };
    }

    if (number === 1) {
      const bush = target('pu-tail', 83, 80);
      bush.onclick = () => {
        // 尾巴是畫在花叢上的。換成整隻獨角獸時要讓這條尾巴一起退場。
        const baby = makeActor({ id: 'puBaby', pose: 'cry', x: 82, y: 90, h: 24 });
        void baby.el.offsetWidth;
        fire({ id: 'puBush', x: 114, dur: 0.45, hide: true });
        fire({ id: 'puBaby', x: 73, y: 92, h: 32, dur: 0.45 });
        celebrate(76, 63);
      };
    }
    if (number === 2) {
      const face = target('pu-face', 57, 79);
      const cloth = target('pu-cloth', 81, 62, clothArt);
      function wipe() {
        if (solved) return;
        fire({ id: 'puBaby', hide: true });
        fire({ id: 'puPrincess', pose: 'wipe', x: 48, h: 46, dur: 0.3 });
        celebrate(58, 62, 'hearts');
      }
      drag(cloth, (x, y) => {
        at(cloth, x, y);
        if (Math.hypot(x - 57, (y - 79) / 1.5) < 11) wipe();
      }, () => at(cloth, 81, 62));
      // 小手也可以直接摸臉；點一下手帕會示範擦拭。
      face.onclick = wipe;
      cloth.onclick = () => layer.classList.add('pu-help');
    }
    if (number === 4) {
      makeActor({ id: 'puBird', pose: 'lead', x: 24, y: 34, h: 18, loop: 'float' });
      const bird = target('pu-bird', 24, 25);
      bird.onclick = () => {
        fire({ id: 'puBird', x: 56, y: 29, pose: 'point', dur: 0.65 });
        fire({ id: 'puButterfly', anim: 'hop' });
        celebrate(44, 23, 'notes');
      };
    }
    if (number === 6) {
      // 山路的三個轉彎，沿路逐顆點或一筆劃過都可以，中途放手保留進度。
      const steps = [[71, 69, 29], [78, 54, 22], [88, 40, 15]];
      const stars = steps.map(([x, y]) => target('pu-step', x, y, UI.icon('star')));
      let index = 0;
      function highlight() {
        stars.forEach((b, i) => {
          b.classList.toggle('lit', i === index);
          b.tabIndex = i === index ? 0 : -1;
        });
      }
      function walk() {
        if (solved) return;
        const [x, y, h] = steps[index];
        stars[index++].hidden = true;
        fire({ id: 'puPrincess', x, y: y + 4, h, dur: 0.38 });
        if (index === steps.length) celebrate(x, y - 10);
        else {
          if (window.Sound) Sound.pop();
          fxAt('sparkle', x, y);
          highlight();
        }
      }
      highlight();
      // 指標捕捉放在不會隨著摘星而消失的圖層。
      layer.classList.add('pu-path');
      drag(layer, (x, y) => {
        const [sx, sy] = steps[index];
        if (Math.hypot(x - sx, (y - sy) / 1.5) < 7.4) walk();
      }, () => {});
      stars.forEach((b, i) => { b.onclick = e => { if (!e.detail && i === index) walk(); }; });
    }
    return {
      destroy() {
        timers.forEach(clearTimeout);
        if (window.Speech) Speech.cancel();
        layer.remove();
        prompt.remove();
      }
    };
  }
  return { id, decorate, choose, start };
})();
