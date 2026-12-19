/* A Christmas Wish for You, Julie • James Traigo
   There is one document and one audio element throughout the story. */
(() => {
  'use strict';
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const icon = (name) =>
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  const setIcon = (el, name) => $('use', el).setAttribute('href', '#i-' + name);
  const label = (el, value) => {
    el.title = value;
    el.setAttribute('aria-label', value);
  };
  const root = document.documentElement;
  const body = document.body;
  const scenes = new Map($$('.scene').map((el) => [el.id, el]));
  const current = () => body.dataset.page;
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  let still = motionQuery.matches;
  let busy = false;
  let noticeTimer;
  function notify(message) {
    const status = $('#notice');
    status.textContent = message;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => {
      status.textContent = '';
    }, 4300);
  }

  // Optional storage is scoped to this origin. No data leaves the browser.
  const storage = {
    key: 'james-christmas-julie.v1.',
    get(name, fallback = '') {
      try {
        return localStorage.getItem(this.key + name) ?? fallback;
      } catch {
        return fallback;
      }
    },
    write(name, value) {
      try {
        if (value === null) localStorage.removeItem(this.key + name);
        else localStorage.setItem(this.key + name, value);
        return true;
      } catch {
        return false;
      }
    },
  };

  // All audible playback begins inside a click event, before an animation or await.
  const song = $('#song');
  const play = $('#play');
  const mute = $('#mute');
  let hasStarted = false;
  let userPaused = false;
  song.volume = 0.55;
  function showAudio() {
    const on = !song.paused && !song.ended;
    $('.music').classList.toggle('playing', on);
    $('.music').classList.toggle('muted', song.muted);
    $('#music-label').textContent = on ? (song.muted ? 'Muted' : 'Music on') : 'Music off';
    setIcon(play, on ? 'pause' : hasStarted ? 'play' : 'note');
    label(play, on ? 'Pause music' : 'Play music');
    setIcon(mute, song.muted ? 'muted' : 'volume');
    label(mute, song.muted ? 'Unmute music' : 'Mute music');
    mute.hidden = !hasStarted;
  }
  function startSong() {
    hasStarted = true;
    userPaused = false;
    function unavailable() {
      showAudio();
      notify(
        song.error
          ? 'The song is unavailable. You can still enjoy the story.'
          : 'Tap Play music to hear the song.',
      );
    }
    if (!song.paused) return;
    try {
      if (song.error) song.load();
      const playback = song.play();
      playback?.catch((error) => {
        if (error.name !== 'AbortError') unavailable();
      });
    } catch {
      unavailable();
    }
    showAudio();
  }
  play.addEventListener('click', () => {
    if (song.paused) startSong();
    else {
      userPaused = true;
      song.pause();
    }
  });
  mute.addEventListener('click', () => {
    song.muted = !song.muted;
    showAudio();
  });
  ['play', 'pause', 'volumechange', 'error', 'ended'].forEach((type) =>
    song.addEventListener(type, showAudio),
  );

  // Snow behind the story, short particle bursts above it. Work is capped on
  // high-DPI displays and paused entirely when the document isn't visible.
  const snowfield = (() => {
    const back = $('#snow');
    const front = $('#magic');
    const ctx = back.getContext('2d');
    const fx = front.getContext('2d');
    if (!ctx || !fx) return { burst() {}, reset() {}, hug() {} };
    const sky = $('#painting');
    const TAU = 2 * Math.PI;
    const rand = (a, b) => a + Math.random() * (b - a);
    const pink = ['#ffa3b8', '#ff627e', '#ffc1bf', '#fb4966'];
    const white = ['#fffcf2', '#e1eeff', '#bedcff'];
    const choose = (list) => list[Math.floor(Math.random() * list.length)];
    const portrait = matchMedia('(max-aspect-ratio:1/1)');
    let width,
      height,
      ratio,
      frame,
      last = 0;
    let flakes = [],
      lights = [],
      stars = [],
      sparks = [],
      hugTime = 0;
    // These locations match strings of fairy lights in the two illustrations.
    const wideLamps = [
      [0.02, 0.03],
      [0.036, 0.056],
      [0.074, 0.091],
      [0.104, 0.1],
      [0.135, 0.034],
      [0.178, 0.012],
      [0.215, 0.016],
      [0.944, 0.017],
      [0.977, 0.066],
      [0.995, 0.026],
      [0.814, 0.302],
      [0.844, 0.257],
      [0.859, 0.356],
      [0.803, 0.369],
      [0.843, 0.428],
      [0.876, 0.421],
      [0.776, 0.444],
      [0.765, 0.487],
      [0.866, 0.502],
      [0.823, 0.53],
      [0.891, 0.527],
      [0.742, 0.595],
      [0.795, 0.581],
      [0.863, 0.613],
      [0.911, 0.604],
      [0.72, 0.687],
      [0.804, 0.683],
      [0.853, 0.715],
      [0.89, 0.704],
      [0.933, 0.67],
      [0.776, 0.781],
      [0.84, 0.805],
      [0.879, 0.807],
      [0.944, 0.76],
      [0.717, 0.801],
      [0.766, 0.84],
      [0.897, 0.849],
      [0.954, 0.797],
      [0.086, 0.546],
      [0.13, 0.593],
      [0.186, 0.646],
      [0.225, 0.727],
      [0.257, 0.7],
    ];
    const tallLamps = [
      [0.022, 0.016],
      [0.072, 0.036],
      [0.122, 0.026],
      [0.189, 0.044],
      [0.25, 0.016],
      [0.283, 0.01],
      [0.843, 0.022],
      [0.878, 0.016],
      [0.915, 0.028],
      [0.981, 0.036],
      [0.787, 0.836],
      [0.839, 0.858],
      [0.768, 0.862],
      [0.824, 0.882],
      [0.729, 0.888],
      [0.852, 0.891],
      [0.881, 0.907],
      [0.78, 0.904],
      [0.729, 0.918],
      [0.831, 0.927],
      [0.81, 0.94],
      [0.897, 0.933],
      [0.091, 0.832],
      [0.195, 0.863],
      [0.289, 0.875],
    ];
    const lightTexture = document.createElement('canvas');
    lightTexture.width = lightTexture.height = 64;
    const brush = lightTexture.getContext('2d');
    const gradient = brush.createRadialGradient(32, 32, 0, 32, 32, 32);
    ['#fffcea', '#ffcf6eae', '#ffae392a', '#ff9c1900'].forEach((color, i) =>
      gradient.addColorStop([0, 0.12, 0.43, 1][i], color),
    );
    brush.fillStyle = gradient;
    brush.fillRect(0, 0, 64, 64);
    function flake(c, x, y, r, angle) {
      c.save();
      c.translate(x, y);
      c.rotate(angle);
      c.beginPath();
      c.lineWidth = Math.max(0.7, r * 0.1);
      for (let a = 0; a < 6; a++) {
        c.moveTo(0, 0);
        c.lineTo(0, -r);
        c.moveTo(-r * 0.23, -r * 0.83);
        c.lineTo(0, -r * 0.59);
        c.lineTo(r * 0.23, -r * 0.83);
        c.rotate(TAU / 6);
      }
      c.stroke();
      c.restore();
    }
    function heart(c, x, y, r) {
      c.beginPath();
      c.moveTo(x, y + r);
      c.bezierCurveTo(x - 2 * r, y - r * 0.25, x - 0.75 * r, y - 1.62 * r, x, y - r * 0.49);
      c.bezierCurveTo(x + 0.75 * r, y - 1.62 * r, x + 2 * r, y - r * 0.25, x, y + r);
      c.fill();
    }
    function glint(c, x, y, r) {
      c.beginPath();
      c.moveTo(x - r * 0.75, y);
      c.quadraticCurveTo(x, y, x, y - r);
      c.quadraticCurveTo(x, y, x + r * 0.75, y);
      c.quadraticCurveTo(x, y, x, y + r);
      c.quadraticCurveTo(x, y, x - r * 0.75, y);
      c.fill();
    }
    function dot(c, x, y, r) {
      c.beginPath();
      c.arc(x, y, r, 0, TAU);
      c.fill();
    }
    function resize() {
      width = innerWidth;
      height = innerHeight;
      ratio = Math.min(2, window.devicePixelRatio || 1);
      [back, front].forEach((el) => {
        el.width = Math.ceil(width * ratio);
        el.height = Math.ceil(height * ratio);
        el.getContext('2d').setTransform(ratio, 0, 0, ratio, 0, 0);
      });
      const count = Math.min(210, Math.round((width * height) / 6500) + 40);
      flakes = Array.from({ length: count }, (_, i) => {
        const size = rand(0.6, 2.6);
        return {
          x: rand(0, width),
          y: rand(0, height),
          r: size,
          vy: rand(8, 22) * size,
          a: rand(0.35, 0.96),
          f: rand(0.3, 1.25),
          p: rand(0, TAU),
          kind: i % 23 === 0 ? 'flake' : i % 37 === 1 ? 'heart' : 'dot',
        };
      });
      stars = Array.from({ length: Math.min(32, width / 46 + 7) }, () => ({
        x: rand(0, width),
        y: rand(0, height * 0.7),
        r: rand(1.8, 6.4),
        p: rand(0, TAU),
      }));
      const paint = sky.getBoundingClientRect();
      lights = (portrait.matches ? tallLamps : wideLamps).map(([x, y]) => ({
        x: x * paint.width + paint.left,
        y: y * paint.height + paint.top,
        r: rand(7, 16) * (portrait.matches ? 0.72 : 1),
        p: rand(0, TAU),
        f: rand(1.2, 3.5),
      }));
      reset();
    }
    function reset() {
      cancelAnimationFrame(frame);
      last = 0;
      if (still) {
        sparks = [];
        hugTime = 0;
        sky.style.translate = '';
        sky.style.removeProperty('--dx');
        sky.style.removeProperty('--dy');
      }
      if (!document.hidden) draw(performance.now());
    }
    function ambient(t, dt) {
      ctx.clearRect(0, 0, width, height);
      const wish = current() === 'wish';
      const ending = current() === 'ending';
      const dx = parseFloat(sky.style.getPropertyValue('--dx')) || 0;
      const dy = parseFloat(sky.style.getPropertyValue('--dy')) || 0;
      for (const light of lights) {
        const alpha = 0.5 + 0.48 * Math.sin(light.p + t * light.f);
        const size = light.r * (0.72 + alpha * 0.48);
        ctx.globalAlpha = alpha;
        ctx.drawImage(lightTexture, light.x + dx - size, light.y + dy - size, size * 2, size * 2);
      }
      ctx.fillStyle = '#ffe6a5';
      for (const s of stars) {
        ctx.globalAlpha =
          (0.5 + 0.5 * Math.sin(t * 1.5 + s.p)) * (Math.abs(s.x / width - 0.5) < 0.23 ? 0.35 : 0.96);
        glint(ctx, s.x, s.y, s.r);
      }
      for (const item of flakes) {
        const isHeart = item.kind === 'heart';
        const rising = isHeart || (wish && item.p < 2.1);
        item.y += dt * item.vy * (rising ? -0.82 : ending ? 0.56 : 1);
        item.x += dt * (Math.sin(t * item.f + item.p) * 12 + 3);
        if (item.y > height + 10 || item.y < -10) {
          item.y = rising ? height + 9 : -9;
          item.x = rand(0, width);
        }
        if (item.x > width + 10) item.x = -9;
        if (item.x < -10) item.x = width + 9;
        const middle =
          Math.abs(item.x / width - 0.5) < (portrait.matches ? 0.39 : 0.23) && item.y / height < 0.8;
        ctx.globalAlpha = item.a * (middle ? 0.36 : 0.84);
        ctx.fillStyle = rising ? (isHeart ? '#ff96a6' : '#ffda80') : '#f1f9ff';
        if (isHeart) heart(ctx, item.x, item.y, item.r * 2.4);
        else if (item.kind === 'flake') {
          ctx.strokeStyle = '#e7f5ff';
          flake(ctx, item.x, item.y, 4 + item.r * 1.7, t * 0.45 + item.p);
        } else dot(ctx, item.x, item.y, item.r);
      }
      ctx.globalAlpha = 1;
    }
    function burst(target, kind = 'snow', count = 56) {
      if (still) return;
      const rect = target?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : width / 2;
      const y = rect ? rect.top + rect.height / 2 : height / 2;
      const speed = Math.min(680, Math.max(320, width * 0.55));
      for (let i = 0; i < count; i++) {
        const a = rand(0, TAU),
          v = rand(speed * 0.13, speed);
        const type = kind === 'mix' ? (i % 3 === 1 ? 'heart' : 'snow') : kind;
        sparks.push({
          x,
          y,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 70,
          age: 0,
          life: rand(0.8, 2.1),
          size: rand(3, 10),
          angle: a,
          type,
          color: type === 'heart' ? choose(pink) : type === 'gold' ? '#ffcf72' : choose(white),
        });
      }
      if (sparks.length > 340) sparks.splice(0, sparks.length - 340);
    }
    function paintFX(now, dt) {
      fx.clearRect(0, 0, width, height);
      sparks = sparks.filter((s) => {
        s.age += dt;
        const progress = s.age / s.life;
        if (progress >= 1) return false;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const drag = Math.exp(-1.42 * dt);
        s.vx *= drag;
        s.vy = s.vy * drag + dt * 152;
        const r = s.size * (1 - progress * 0.53);
        fx.fillStyle = fx.strokeStyle = s.color;
        fx.globalAlpha = 1 - progress * progress;
        // Let the particles frame the greeting instead of obscuring its text.
        if (
          hugTime &&
          Math.abs(s.x - width / 2) < Math.min(width, height) * 0.26 &&
          Math.abs(s.y - height / 2) < Math.min(width, height) * 0.11
        )
          fx.globalAlpha *= 0.12;
        if (s.type === 'heart') heart(fx, s.x, s.y, r);
        else if (s.type === 'gold') glint(fx, s.x, s.y, r);
        else flake(fx, s.x, s.y, r, s.angle + 2 * progress);
        return true;
      });
      if (hugTime) {
        const age = (now - hugTime) / 1000;
        const scale = (Math.min(width, height) / 40) * (1 + 0.05 * Math.sin(age * 6));
        // A parametric heart made from hundreds of tiny lights.
        for (let j = 0; j < 192; j++) {
          const a = (TAU * j) / 192;
          const x = 16 * Math.pow(Math.sin(a), 3);
          const y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a);
          const d = scale * (1 + Math.pow(Math.max(0, 1 - age * 0.9), 3) * (1 + (j % 5)));
          fx.globalAlpha =
            Math.max(0, Math.min(1, (4 - age) * 2)) * (0.78 + 0.22 * Math.cos(age * 5 + j));
          fx.fillStyle = j % 3 === 1 ? '#ffdab0' : pink[j % 4];
          (j % 3 === 1 ? glint : heart)(
            fx,
            width / 2 + d * x,
            height * 0.47 - d * y,
            Math.min(8, scale * 0.32) + 1,
          );
        }
        if (age > 4) hugTime = 0;
      }
      fx.globalAlpha = 1;
    }
    let clearing = false;
    function draw(now) {
      if (!still && !document.hidden) frame = requestAnimationFrame(draw);
      if (last && now - last < 1000 / 45) return;
      const dt = last ? Math.min(0.075, (now - last) / 1000) : 0;
      last = now;
      ambient(now / 1000, dt);
      if (sparks.length || hugTime || clearing) {
        paintFX(now, dt);
        clearing = !!(sparks.length || hugTime);
      }
    }
    let pending;
    window.addEventListener('resize', () => {
      clearTimeout(pending);
      pending = setTimeout(resize, 100);
    });
    document.addEventListener('visibilitychange', reset);
    if (matchMedia('(pointer: fine)').matches) {
      window.addEventListener(
        'pointermove',
        (e) => {
          if (still) return;
          const dx = (0.5 - e.clientX / width) * Math.min(10, width * 0.009);
          const dy = (0.5 - e.clientY / height) * Math.min(7, height * 0.009);
          sky.style.setProperty('--dx', dx + 'px');
          sky.style.setProperty('--dy', dy + 'px');
          sky.style.translate = 'var(--dx) var(--dy)';
        },
        { passive: true },
      );
    }
    resize();
    return {
      burst,
      reset,
      stopHug() {
        if (hugTime) {
          hugTime = 0;
          sparks = [];
          clearing = true;
        }
      },
      hug() {
        if (!still) {
          hugTime = performance.now();
          burst(null, 'mix', 205);
        }
      },
    };
  })();

  // A chapter's signature transition has a CSS fallback. Returning to the
  // menu does not replace the document or disturb the music.
  const entrances = {
    entrance: { scale: 0.96 },
    world: { y: 22 },
    memories: { y: 20, rotation: -1.5 },
    letter: { rotationX: -14, transformPerspective: 1000, y: -12 },
    question: { scale: 0.93, y: 12 },
    secrets: { y: 42, scale: 0.96 },
    wish: { scale: 1.09 },
    ending: { y: 42 },
  };
  const destinations = {
    world: 'snow',
    memories: 'snow',
    letter: 'gold',
    question: 'heart',
    secrets: 'gold',
    wish: 'gold',
    ending: 'mix',
    entrance: 'snow',
  };
  function animateIn(el, from, duration = 0.72, stagger = 0) {
    if (still) return;
    if (window.gsap?.from) {
      try {
        window.gsap.from(el, {
          ...from,
          opacity: 0,
          duration,
          stagger,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        });
        return;
      } catch {
        /* Continue with CSS. */
      }
    }
    for (const item of el instanceof Element ? [el] : el) {
      item.style.animation = 'fade-in .48s ease both';
      item.addEventListener('animationend', () => item.style.removeProperty('animation'), {
        once: true,
      });
    }
  }
  function revealScene(id) {
    const scene = scenes.get(id);
    const content = $('.chapter,.welcome', scene);
    animateIn(content, entrances[id]);
    switch (id) {
      case 'world':
        animateIn($$('.chapters button'), { x: -16 }, 0.6, 0.07);
        break;
      case 'memories':
        animateIn($$('.frame'), { y: -34, scale: 0.85 }, 0.9, 0.13);
        break;
      case 'letter':
        animateIn($('.paper'), { rotationX: -45, transformPerspective: 850 }, 0.85);
        break;
      case 'question':
        animateIn($$('.choices button'), { scale: 0.92 }, 0.6, 0.09);
        break;
      case 'secrets':
        animateIn($$('.gifts button'), { scale: 0.52, y: 54 }, 0.72, 0.09);
        break;
      case 'wish':
        animateIn($('.wishing-star svg'), { rotation: -80, scale: 0.14 }, 1.1);
        break;
      case 'ending':
        animateIn($('.last-letter'), { rotationX: -30, transformPerspective: 800 }, 1.05);
        animateIn($$('.last-letter p'), { y: 14 }, 1, 0.26);
        break;
    }
  }
  function fadeOut(el) {
    if (still) return Promise.resolve();
    if (window.gsap?.to) {
      return new Promise((resolve) => {
        try {
          window.gsap.to(el, {
            opacity: 0,
            duration: 0.29,
            ease: 'power1.in',
            onComplete: resolve,
            onInterrupt: resolve,
          });
        } catch {
          resolve();
        }
      });
    }
    if (el.animate)
      return el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280 }).finished.catch(() => {});
    return Promise.resolve();
  }
  const home = $('#home');
  let queuedPage = null;
  function setHome(id) {
    home.hidden = id === 'entrance';
    home.dataset.go = id === 'world' ? 'entrance' : 'world';
    const action = id === 'world' ? 'Restart' : 'Menu';
    $('span', home).textContent = action;
    home.setAttribute('aria-label', action);
    setIcon(home, id === 'world' ? 'replay' : 'grid');
  }
  function rememberPage(id, replace = false) {
    try {
      history[replace ? 'replaceState' : 'pushState']({ christmasPage: id }, '');
    } catch {
      /* Embedded browsers can disable session history. */
    }
  }
  async function visit(id, fromHistory = false, opening = false) {
    if (!scenes.has(id)) return;
    if (busy) {
      if (fromHistory) queuedPage = id;
      return;
    }
    if (id === current()) return;
    busy = true;
    dismissHug();
    closeNote();
    const old = scenes.get(current());
    const fresh = scenes.get(id);
    if (current() === 'letter') {
      stopTimer();
      following = false;
    }
    if (opening && !still) {
      old.classList.add('opening');
      await sleep(625);
      snowfield.burst($('.envelope'), 'snow', 119);
      snowfield.burst($('.envelope'), 'gold', 36);
      await sleep(640);
    } else snowfield.burst(null, destinations[id], 34);
    await fadeOut(old);
    old.hidden = true;
    old.style.removeProperty('opacity');
    old.classList.remove('opening');
    body.dataset.page = id;
    fresh.hidden = false;
    setHome(id);
    if (!fromHistory) rememberPage(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
    $('h1,h2', fresh).focus({ preventScroll: true });
    if (id === 'letter') resumeLetter();
    revealScene(id);
    busy = false;
    if (queuedPage) {
      const next = queuedPage;
      queuedPage = null;
      visit(next, true);
    }
  }
  function openSurprise() {
    if (busy) return;
    if (!userPaused) startSong();
    visit('world', false, true);
  }
  $('#open').addEventListener('click', openSurprise);
  $('.keepsake').addEventListener('click', openSurprise);
  $$('[data-go]').forEach((btn) => btn.addEventListener('click', () => visit(btn.dataset.go)));
  window.addEventListener('popstate', (e) => {
    if (scenes.has(e.state?.christmasPage)) visit(e.state.christmasPage, true);
  });
  rememberPage('entrance', true);
  // A few glints at measured offsets accent the wax seal.
  [
    [-16, 37, 16],
    [-35, 70, 9],
    [-36, 22, 6],
    [-4, 79, 6],
    [111, 32, 8],
    [119, 56, 18],
    [104, 77, 5],
    [129, 14, 6],
  ].forEach(([x, y, w], i) => {
    const spark = document.createElement('i');
    spark.style.cssText =
      'left:' + x + '%;top:' + y + '%;width:' + w + '%;animation-delay:-' + i * 0.63 + 's';
    spark.innerHTML = icon('spark');
    $('.glints').append(spark);
  });

  // Build a visual, word-by-word copy. The full letter remains immediately
  // available to assistive technology without announcing every new word.
  const source = $('#words');
  const paragraphs = $$('p', source).map((el) => el.textContent.trim());
  let wordIndex = 0,
    timer = 0,
    paused = false;
  // Follow new lines until the reader takes control of scrolling. The animation
  // never scrolls a different chapter or interrupts a manual look back.
  let following = true;
  function releaseScrolling() {
    if (current() === 'letter') following = false;
  }
  for (const event of ['touchmove', 'wheel'])
    window.addEventListener(event, releaseScrolling, { passive: true });
  document.addEventListener('keydown', (e) => {
    if (['ArrowUp', 'ArrowDown', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(e.key))
      releaseScrolling();
  });
  function keepLineVisible() {
    if (!following || still || paused || current() !== 'letter' || note.open) return;
    const bottom = ink.lastElementChild.getBoundingClientRect().bottom;
    if (bottom > innerHeight - 50 && bottom < innerHeight + 110) {
      window.scrollBy({ top: Math.min(210, innerHeight * 0.32), behavior: 'smooth' });
    }
  }
  const words = paragraphs.flatMap((p, row) => p.split(/\s+/).map((word) => ({ word, row })));
  const ink = document.createElement('div');
  ink.setAttribute('aria-hidden', 'true');
  source.classList.add('sr-only');
  source.after(ink);
  const reading = $('#reading'),
    showAll = $('#all');
  const complete = () => wordIndex >= words.length;
  function stopTimer() {
    clearTimeout(timer);
    timer = 0;
  }
  function readerState() {
    const caption = complete() ? 'Read again' : paused ? 'Resume reading' : 'Pause reading';
    $('span', reading).textContent = caption;
    setIcon(reading, complete() ? 'replay' : paused ? 'play' : 'pause');
    showAll.hidden = complete();
    $('.reader').hidden = still;
    ink.lastElementChild?.classList.toggle('writing', !complete() && !paused);
  }
  function writeWord() {
    stopTimer();
    if (paused || complete() || current() !== 'letter' || document.hidden || note.open) return;
    const { word, row } = words[wordIndex++];
    const first = wordIndex === 1 || words[wordIndex - 2].row !== row;
    if (first) {
      ink.lastElementChild?.classList.remove('writing');
      const p = document.createElement('p');
      p.className = (row === paragraphs.length - 1 ? 'signed ' : '') + 'writing';
      ink.append(p);
    }
    ink.lastElementChild.append((first ? '' : ' ') + word);
    if (following) requestAnimationFrame(keepLineVisible);
    if (complete()) readerState();
    else timer = setTimeout(writeWord, /[.!?]$/.test(word) ? 430 : word.endsWith(',') ? 270 : 154);
  }
  function finishLetter() {
    stopTimer();
    ink.replaceChildren(
      ...paragraphs.map((text, i) => {
        const p = document.createElement('p');
        p.textContent = text;
        if (i === paragraphs.length - 1) p.className = 'signed';
        return p;
      }),
    );
    wordIndex = words.length;
    paused = false;
    readerState();
  }
  function resumeLetter() {
    if (still) {
      finishLetter();
      return;
    }
    readerState();
    if (!timer) writeWord();
  }
  reading.addEventListener('click', () => {
    if (complete()) {
      wordIndex = 0;
      ink.replaceChildren();
      paused = false;
      following = true;
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else paused = !paused;
    stopTimer();
    resumeLetter();
  });
  showAll.addEventListener('click', () => {
    finishLetter();
    reading.focus({ preventScroll: true });
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopTimer();
    else if (current() === 'letter') resumeLetter();
  });

  // The optional response is entirely local. Every choice stays available.
  const replies = {
    yes: "Thank you for being open to trying, Julie. Let's take it slowly. I'll listen to what you need, and I'll respect it if your feelings change.",
    maybe:
      "Take the time you need, Julie. You don't owe me a decision or a timeline. I'll respect your space.",
    talk: "I'd like that, Julie. You can choose when and how we talk. I want to hear you out without interrupting or defending myself.",
    heal: "I hear you, Julie. I'll give you space to heal. Your peace matters, and you don't have to come back or explain anything to me.",
  };
  const choices = $$('[data-choice]');
  const thoughts = $('#thoughts');
  const saved = $('#saved');
  let selected = '';
  function chooseReply(key) {
    selected = Object.prototype.hasOwnProperty.call(replies, key) ? key : '';
    choices.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.choice === selected)));
    $('#answer').textContent = replies[selected] || '';
  }
  function saveFeedback(success, message) {
    saved.textContent = success ? message : "This browser couldn't save changes.";
  }
  chooseReply(storage.get('answer'));
  thoughts.value = storage.get('note');
  let dirty = false;
  function resetClear() {
    $('#clear').textContent = 'Clear answer & note';
    $('#clear').removeAttribute('data-confirm');
  }
  choices.forEach((btn) =>
    btn.addEventListener('click', () => {
      chooseReply(btn.dataset.choice);
      saveFeedback(
        storage.write('answer', selected),
        dirty ? 'Answer saved. Note unsaved.' : 'Answer saved here.',
      );
      animateIn($('#answer'), { y: 6 }, 0.5);
      snowfield.burst(btn, selected === 'heal' || selected === 'maybe' ? 'snow' : 'heart', 40);
      resetClear();
    }),
  );
  thoughts.addEventListener('input', () => {
    dirty = true;
    saved.textContent = 'Unsaved note';
    resetClear();
  });
  $('#save').addEventListener('click', () => {
    const success = storage.write('note', thoughts.value || null);
    dirty = !success;
    saveFeedback(success, thoughts.value ? 'Note saved here.' : 'Note cleared.');
    resetClear();
  });
  let clearTimer;
  $('#clear').addEventListener('click', (e) => {
    const control = e.currentTarget;
    if (!control.dataset.confirm) {
      control.dataset.confirm = 'yes';
      control.textContent = 'Confirm clear';
      clearTimeout(clearTimer);
      clearTimer = setTimeout(resetClear, 5000);
      return;
    }
    clearTimeout(clearTimer);
    const answerRemoved = storage.write('answer', null);
    const noteRemoved = storage.write('note', null);
    chooseReply('');
    thoughts.value = '';
    dirty = false;
    resetClear();
    saveFeedback(answerRemoved && noteRemoved, 'Cleared.');
  });

  // Personalise the photo notes and the five hidden messages here.
  const memories = [
    "Your smile is one of the things I remember most clearly, Julie. I'm grateful for the times we could make each other laugh.",
    'I miss the little stretches of time when we could talk about everything or nothing. Those quiet minutes meant so much to me.',
    "When I look at us, I remember how lucky I was to share those days with you. I'll always treasure this part of our story.",
  ];
  const secrets = {
    heart: [
      'A little warmth',
      'I hope the lights make you smile, Julie. Even on the days we spend apart, I wish you that kind of warmth.',
    ],
    bauble: [
      'What I treasure',
      'I love the way an ordinary day could turn into a memory just because I got to spend it with you.',
    ],
    snow: [
      'A quiet wish',
      "If Christmas feels like a lot this year, I hope you get a quiet moment that's entirely yours.",
    ],
    gift: [
      'An honest apology',
      "I'm sorry for the times I made it hard to tell me how you felt. It was my responsibility to listen, even when it was hard to hear.",
    ],
    star: [
      'A promise to myself',
      'I still choose to become a better man. That work is mine to do, whatever you decide.',
    ],
  };
  const note = $('#note');
  const souvenir = $('#souvenir');
  const another = $('#another');
  const discovered = new Set(
    storage
      .get('found')
      .split(',')
      .filter((key) => Object.prototype.hasOwnProperty.call(secrets, key)),
  );
  const gifts = $$('.gifts button');
  let focusBefore,
    photoIndex = 0;
  gifts.forEach((btn) => {
    const box = document.createElement('span');
    box.className = 'box';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<span class="lid"><i></i></span>' + icon(btn.dataset.secret);
    btn.prepend(box);
  });
  function updateGifts() {
    gifts.forEach((btn) => {
      const key = btn.dataset.secret;
      const opened = discovered.has(key);
      btn.classList.toggle('opened', opened);
      setIcon(btn, opened ? 'check' : key);
      btn.setAttribute(
        'aria-label',
        btn.textContent.trim() + (opened ? ', read again' : ', open note'),
      );
    });
    $('.found').textContent =
      discovered.size === 5
        ? 'All five notes are yours to read again.'
        : discovered.size + ' of 5 notes opened';
  }
  updateGifts();

  function presentNote(title, copy, isMemory) {
    $('#note-title').textContent = title;
    $('#note-copy').textContent = copy;
    another.hidden = !isMemory;
    if (!note.open) {
      focusBefore = document.activeElement;
      if (current() === 'letter') stopTimer();
      if (note.showModal) note.showModal();
      else note.setAttribute('open', '');
      $('.close', note).focus({ preventScroll: true });
    }
    note.scrollTop = 0;
    $('.mini-glints').hidden = isMemory;
    animateIn(souvenir, { scale: 0.7, rotation: isMemory ? -3 : -14 }, 0.58);
    animateIn($('#note-copy'), { y: 8 }, 0.64);
  }
  function afterNote() {
    if (note.open) return;
    focusBefore?.focus({ preventScroll: true });
    if (current() === 'letter' && !busy) resumeLetter();
  }
  function closeNote() {
    if (!note.open) return;
    if (note.close) note.close();
    else {
      note.removeAttribute('open');
      afterNote();
    }
  }
  note.addEventListener('close', afterNote);
  $('.close', note).addEventListener('click', closeNote);
  note.addEventListener('click', (e) => {
    if (e.target !== note) return;
    const r = note.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      closeNote();
  });
  $$('[data-secret]').forEach((btn) =>
    btn.addEventListener('click', () => {
      if (busy) return;
      const key = btn.dataset.secret;
      discovered.add(key);
      storage.write('found', [...discovered].join(','));
      updateGifts();
      snowfield.burst(btn, key === 'snow' ? 'snow' : key === 'heart' ? 'heart' : 'gold', 55);
      souvenir.innerHTML = icon(key);
      presentNote(...secrets[key], false);
    }),
  );
  const frames = $$('.frame');
  frames.forEach((btn, i) => {
    const img = $('img', btn);
    const validate = () =>
      img.parentElement.classList.toggle('has-photo', img.naturalWidth > 1 && img.naturalHeight > 1);
    img.addEventListener('load', validate);
    img.addEventListener('error', validate);
    if (img.complete) validate();
    btn.addEventListener('click', () => openPhoto(i));
  });
  function openPhoto(index) {
    photoIndex = index;
    const btn = frames[index];
    const photo = $('.has-photo img', btn);
    if (photo) souvenir.replaceChildren(photo.cloneNode());
    else souvenir.innerHTML = icon('heart');
    presentNote($('.caption', btn).textContent, memories[index], true);
    another.textContent = index === frames.length - 1 ? 'First memory' : 'Next memory';
    snowfield.burst(btn, 'heart', 32);
  }
  another.addEventListener('click', () => openPhoto((photoIndex + 1) % frames.length));

  // A short, replayable hug. The ending is always available without answering.
  let hugTimer = 0;
  const embrace = $('#embrace');
  function dismissHug() {
    clearTimeout(hugTimer);
    snowfield.stopHug?.();
    embrace.hidden = true;
  }
  $('#hug').addEventListener('click', () => {
    dismissHug();
    embrace.hidden = false;
    snowfield.hug();
    animateIn(embrace, { scale: 1.04 }, 0.54);
    hugTimer = setTimeout(dismissHug, still ? 2600 : 4000);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (note.open) {
      e.preventDefault();
      closeNote();
    } else if (!embrace.hidden) dismissHug();
    else if (!['world', 'entrance'].includes(current()) && e.target !== thoughts) visit('world');
  });
  function setMotion(stop) {
    still = stop;
    root.classList.toggle('still', stop);
    root.classList.toggle('allow-motion', !stop);
    label($('#motion'), stop ? 'Resume animations' : 'Pause animations');
    snowfield.reset();
    if (current() === 'letter') resumeLetter();
  }
  $('#motion').addEventListener('click', () => setMotion(!still));
  motionQuery.addEventListener?.('change', (e) => setMotion(e.matches));
  setMotion(still);
  showAudio();
})();
