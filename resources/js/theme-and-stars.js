// theme-and-stars.js
(function () {
  // Dark mode: init from localStorage or system preference
  const root = document.documentElement;
  const body = document.body;
  const toggle = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');

  function applyTheme(theme) {
    if (theme === 'dark') {
      body.classList.remove('theme-light');
      body.classList.add('theme-dark');
      toggle.setAttribute('aria-pressed', 'true');
      icon.textContent = '🌞';
    } else {
      body.classList.remove('theme-dark');
      body.classList.add('theme-light');
      toggle.setAttribute('aria-pressed', 'false');
      icon.textContent = '🌙';
    }
  }

  // Init theme
  const saved = localStorage.getItem('authwrite_theme');
  if (saved) {
    applyTheme(saved);
  } else {
    // use system preference
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = body.classList.contains('theme-dark') ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('authwrite_theme', next);
    });
  }

  // STARFIELD
  const STAR_COUNT = 18; // how many meteors at once
  const starContainer = document.getElementById('starfield');

  if (!starContainer) return;

  function random(min, max) { return Math.random() * (max - min) + min; }

  function createStar() {
    const star = document.createElement('div');
    star.className = 'star';
    if (Math.random() > 0.8) star.classList.add('big');

    // horizontal start position (0 - 100 vw)
    const startX = random(0, 100);
    star.style.left = startX + 'vw';

    // size variance (already handled by class)
    const duration = random(800, 1600) / 100; // 8 - 16 seconds -> scaled
    const durMs = random(1800, 4200); // ms
    star.style.animationDuration = durMs + 'ms';
    star.style.opacity = random(0.6, 1);

    // rotate / angle variation via transform
    const skew = random(-10, 30);
    star.style.transform = `translateY(-20vh) translateX(0) rotate(${skew}deg)`;

    // append and schedule removal
    starContainer.appendChild(star);

    // remove after animation finish
    setTimeout(() => {
      star.remove();
    }, durMs + 200);
  }

  // spawn loop: create occasional bursts to mimic meteors
  function spawnLoop() {
    // create a random number of stars (1-3) each tick
    const n = Math.random() > 0.7 ? Math.floor(random(1, 3)) : 0;
    for (let i = 0; i < n; i++) {
      createStar();
    }
    // schedule next tick randomly between 600ms to 1600ms
    setTimeout(spawnLoop, random(600, 1600));
  }

  // Seed initial stars so page doesn't start empty
  for (let i = 0; i < STAR_COUNT / 3; i++) {
    setTimeout(createStar, i * 250);
  }
  // start continuous spawn after small delay
  setTimeout(spawnLoop, 1000);

})();
// resources/js/theme-and-stars.js
// Premium starfield (canvas) + theme toggle persistence
// Works with existing @vite setup and body.theme-dark / body.theme-light

(function () {
  // ---- Theme toggle (kept) ----
  const body = document.body;
  const toggle = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');

  function applyTheme(theme) {
    if (theme === 'dark') {
      body.classList.remove('theme-light');
      body.classList.add('theme-dark');
      if (toggle) toggle.setAttribute('aria-pressed', 'true');
      if (icon) icon.textContent = '🌞';
    } else {
      body.classList.remove('theme-dark');
      body.classList.add('theme-light');
      if (toggle) toggle.setAttribute('aria-pressed', 'false');
      if (icon) icon.textContent = '🌙';
    }
  }

  const saved = localStorage.getItem('authwrite_theme');
  if (saved) applyTheme(saved);
  else {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = body.classList.contains('theme-dark') ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('authwrite_theme', next);
    });
  }

  // ---- Canvas starfield implementation ----
  document.addEventListener('DOMContentLoaded', () => {
    // create canvas and insert behind content
    let container = document.getElementById('starfield');
    if (!container) {
      container = document.createElement('div');
      container.id = 'starfield';
      document.body.prepend(container);
    }
    container.innerHTML = ''; // clear any existing content
    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '-50';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d', { alpha: true });
    let w = (canvas.width = innerWidth * devicePixelRatio);
    let h = (canvas.height = innerHeight * devicePixelRatio);
    const DPR = devicePixelRatio || 1;
    ctx.scale(DPR, DPR);

    // configuration
    const LAYERS = [
      { count: 60, speed: 0.12, size: [0.4, 1.2], glow: 8, alpha: 0.6 }, // far stars
      { count: 28, speed: 0.28, size: [0.8, 1.8], glow: 12, alpha: 0.85 }, // mid stars
      { count: 10, speed: 0.6, size: [1.6, 3], glow: 18, alpha: 1.0 } // near stars
    ];
    const METEOR_CHANCE = 0.008; // spawn meteor per frame check
    const MAX_METEORS = 3;

    // helper random
    const rand = (a, b) => Math.random() * (b - a) + a;
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    // star objects
    const stars = [];
    function createStars() {
      stars.length = 0;
      LAYERS.forEach((layer, li) => {
        for (let i = 0; i < layer.count; i++) {
          stars.push({
            layer: li,
            x: Math.random() * innerWidth,
            y: Math.random() * innerHeight,
            size: rand(layer.size[0], layer.size[1]),
            baseAlpha: layer.alpha * rand(0.6, 1),
            twinkleSpeed: rand(0.002, 0.01),
            twinklePhase: Math.random() * Math.PI * 2
          });
        }
      });
    }

    // meteors
    const meteors = [];
    function spawnMeteor() {
      if (meteors.length >= MAX_METEORS) return;
      const startX = rand(-0.2 * innerWidth, 1.2 * innerWidth);
      const startY = rand(-0.2 * innerHeight, 0.2 * innerHeight);
      const len = rand(innerWidth * 0.18, innerWidth * 0.36);
      const speed = rand(1.6, 3.4); // px per frame multiplier
      const angle = rand(20, 40) * (Math.PI / 180); // radians
      meteors.push({
        x: startX, y: startY, len, speed, angle,
        life: 0, ttl: rand(90, 160), opacity: 1
      });
    }

    // comet (rare long tail)
    const comets = [];
    function spawnComet() {
      const startX = rand(-0.2 * innerWidth, 0.0);
      const startY = rand(0, 0.3 * innerHeight);
      comets.push({
        x: startX, y: startY,
        vx: rand(3.4, 6.2),
        vy: rand(-0.4, 1.2),
        tail: [],
        ttl: 420
      });
    }

    // responsive
    function resize() {
      w = (canvas.width = innerWidth * DPR);
      h = (canvas.height = innerHeight * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      createStars();
    }
    addEventListener('resize', resize);
    resize();

    // draw helpers
    function drawStar(s) {
      const layer = LAYERS[s.layer];
      const alpha = s.baseAlpha * (0.5 + 0.5 * Math.sin(s.twinklePhase));
      const glow = layer.glow;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, glow);
      grad.addColorStop(0, `rgba(255,255,255,${alpha})`);
      grad.addColorStop(0.4, `rgba(255,255,255,${alpha * 0.7})`);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size * 1.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawMeteor(m) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const tailX = m.x - Math.cos(m.angle) * m.len;
      const tailY = m.y - Math.sin(m.angle) * m.len;
      const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
      grad.addColorStop(0, `rgba(255,255,255,${m.opacity})`);
      grad.addColorStop(0.6, `rgba(255,200,120,${m.opacity * 0.6})`);
      grad.addColorStop(1, 'rgba(255,200,120,0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      // bright head
      ctx.fillStyle = `rgba(255,255,255,${m.opacity})`;
      ctx.beginPath();
      ctx.arc(m.x, m.y, 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawComet(c) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      // push tail
      c.tail.push({ x: c.x, y: c.y, life: 1.0 });
      if (c.tail.length > 40) c.tail.shift();

      // tail stroke
      for (let i = c.tail.length - 1; i >= 0; i--) {
        const t = c.tail[i];
        const p = i / c.tail.length;
        ctx.fillStyle = `rgba(255,240,220,${p * 0.12})`;
        ctx.beginPath();
        ctx.arc(t.x - (1 - p) * 10, t.y + (1 - p) * 2, 8 * p, 0, Math.PI * 2);
        ctx.fill();
      }

      // head
      ctx.fillStyle = 'rgba(255,255,255,0.95)';
      ctx.beginPath();
      ctx.arc(c.x, c.y, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // update loop
    let t = 0;
    function frame() {
      t += 1;
      // background clear (respect theme)
      if (body.classList.contains('theme-dark')) {
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        // subtle background glow (on dark)
        ctx.fillStyle = 'rgba(3,6,15,0.12)';
        ctx.fillRect(0, 0, innerWidth, innerHeight);
      } else {
        // on light mode, we still clear (transparent canvas over page)
        ctx.clearRect(0, 0, innerWidth, innerHeight);
      }

      // update & draw stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const layer = LAYERS[s.layer];
        // parallax movement to the left slightly (simulate drift)
        s.x -= layer.speed;
        if (s.x < -20) s.x = innerWidth + rand(0, 40);
        // twinkle
        s.twinklePhase += s.twinkleSpeed * (0.5 + layer.speed);
        drawStar(s);
      }

      // random meteors
      if (Math.random() < METEOR_CHANCE && Math.random() > 0.5) spawnMeteor();
      if (Math.random() < 0.0009 && Math.random() > 0.992) spawnComet();

      // update meteors
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.life++;
        m.x += Math.cos(m.angle) * m.speed * 6;
        m.y += Math.sin(m.angle) * m.speed * 6;
        m.opacity = Math.max(0, 1 - m.life / m.ttl);
        drawMeteor(m);
        if (m.life > m.ttl) meteors.splice(i, 1);
      }

      // update comets
      for (let i = comets.length - 1; i >= 0; i--) {
        const c = comets[i];
        c.x += c.vx;
        c.y += c.vy;
        drawComet(c);
        c.ttl--;
        if (c.ttl <= 0 || c.x > innerWidth + 200 || c.y < -200) comets.splice(i, 1);
      }

      requestAnimationFrame(frame);
    }

    // initial population
    createStars();

    // small stagger so initial paint feels organic
    setTimeout(() => {
      requestAnimationFrame(frame);
    }, 80);

    // keep DPR/responsive in sync on visibility change
    addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        resize();
      }
    });

    // cleanup on hot reload (Vite)
    if (import.meta.hot) {
      import.meta.hot.accept();
      import.meta.hot.dispose(() => {
        // remove canvas and listeners
        try { container.innerHTML = ''; } catch(e){}
      });
    }
  });
})();
