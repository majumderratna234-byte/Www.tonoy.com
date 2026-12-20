/* ============================================================
   Miku's Forest Stage — song player + firefly mini game
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- Song player ---------------- */
  var audio = document.getElementById('mikuAudio');
  var playBtn = document.getElementById('playBtn');
  var playIcon = document.getElementById('playIcon');
  var progress = document.getElementById('playerProgress');
  var timeEl = document.getElementById('playerTime');
  var mikuSvg = document.getElementById('mikuSvg');

  var ICON_PLAY = '<path d="M8 5v14l11-7z"/>';
  var ICON_PAUSE = '<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>';

  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function setPlayingUI(playing) {
    playIcon.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
    playBtn.setAttribute('aria-label', playing ? 'Pause song' : 'Play song');
    playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    if (mikuSvg) mikuSvg.classList.toggle('paused', !playing);
  }

  if (audio && playBtn) {
    // Audio is paused on load — button starts in its paused state.
    setPlayingUI(false);

    playBtn.addEventListener('click', function () {
      if (audio.paused) {
        var p = audio.play();
        if (p && p.catch) p.catch(function () { setPlayingUI(false); });
      } else {
        audio.pause();
      }
    });

    audio.addEventListener('play', function () { setPlayingUI(true); });
    audio.addEventListener('pause', function () { setPlayingUI(false); });
    audio.addEventListener('ended', function () {
      setPlayingUI(false);
      progress.style.width = '0%';
      timeEl.textContent = '0:00';
    });
    audio.addEventListener('timeupdate', function () {
      if (audio.duration) {
        progress.style.width = (audio.currentTime / audio.duration * 100) + '%';
      }
      timeEl.textContent = fmt(audio.currentTime);
    });
    audio.addEventListener('loadedmetadata', function () {
      timeEl.textContent = fmt(audio.duration);
    });
  }

  /* ---------------- Firefly mini game ---------------- */
  var canvas = document.getElementById('fireflyCanvas');
  var wrap = document.getElementById('gameWrap');
  var overlay = document.getElementById('gameOverlay');
  var overlayTitle = document.getElementById('gameOverlayTitle');
  var overlayText = document.getElementById('gameOverlayText');
  var startBtn = document.getElementById('gameStart');
  var resetBtn = document.getElementById('gameReset');
  var scoreEl = document.getElementById('gameScore');
  var timeEl2 = document.getElementById('gameTime');
  var bestEl = document.getElementById('gameBest');

  if (!canvas || !wrap) return;

  var ctx = canvas.getContext('2d');
  var W = 0, H = 0, dpr = 1;
  var flies = [];
  var particles = [];
  var score = 0;
  var timeLeft = 30;
  var running = false;
  var lastTs = 0;
  var spawnTimer = 0;
  var rafId = null;
  var timerId = null;
  var BEST_KEY = 'firefly-best-score';

  function readBest() {
    try { return parseInt(localStorage.getItem(BEST_KEY) || '0', 10) || 0; }
    catch (e) { return 0; }
  }
  function writeBest(v) {
    try { localStorage.setItem(BEST_KEY, String(v)); } catch (e) {}
  }
  var best = readBest();
  if (bestEl) bestEl.textContent = best;

  function resize() {
    var rect = wrap.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, rect.width);
    H = Math.max(1, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function spawnFly() {
    var golden = Math.random() < 0.18;
    var r = golden ? 11 : 8;
    flies.push({
      x: r + 10 + Math.random() * Math.max(1, W - 2 * r - 20),
      y: r + 10 + Math.random() * Math.max(1, H - 2 * r - 20),
      vx: (Math.random() - 0.5) * 46,
      vy: (Math.random() - 0.5) * 46,
      r: r,
      golden: golden,
      life: 1,
      ttl: 2.6 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2
    });
  }

  function burst(x, y, golden) {
    for (var i = 0; i < 12; i++) {
      var a = Math.random() * Math.PI * 2;
      var sp = 40 + Math.random() * 110;
      particles.push({
        x: x, y: y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 1,
        color: golden ? '#f0b45a' : '#7ff5e8'
      });
    }
  }

  function draw(ts) {
    if (!running) return;
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    // spawn
    spawnTimer -= dt;
    if (spawnTimer <= 0 && flies.length < 9) {
      spawnFly();
      spawnTimer = 0.45 + Math.random() * 0.5;
    }

    // update flies
    for (var i = flies.length - 1; i >= 0; i--) {
      var f = flies[i];
      f.phase += dt * 3;
      f.x += (f.vx + Math.sin(f.phase) * 18) * dt;
      f.y += (f.vy + Math.cos(f.phase * 0.8) * 18) * dt;
      if (f.x < f.r) { f.x = f.r; f.vx = Math.abs(f.vx); }
      if (f.x > W - f.r) { f.x = W - f.r; f.vx = -Math.abs(f.vx); }
      if (f.y < f.r) { f.y = f.r; f.vy = Math.abs(f.vy); }
      if (f.y > H - f.r) { f.y = H - f.r; f.vy = -Math.abs(f.vy); }
      f.ttl -= dt;
      f.life = Math.max(0, Math.min(1, f.ttl / 0.8));
      if (f.ttl <= 0) flies.splice(i, 1);
    }

    // update particles
    for (var j = particles.length - 1; j >= 0; j--) {
      var p = particles[j];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.94;
      p.vy *= 0.94;
      p.life -= dt * 1.8;
      if (p.life <= 0) particles.splice(j, 1);
    }

    // draw background
    ctx.clearRect(0, 0, W, H);
    var bg = ctx.createRadialGradient(W * 0.5, H * 0.1, 10, W * 0.5, H * 0.5, Math.max(W, H) * 0.8);
    bg.addColorStop(0, '#1d4a3c');
    bg.addColorStop(1, '#0a1f1a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // draw flies
    for (var k = 0; k < flies.length; k++) {
      var fl = flies[k];
      var pulse = 0.75 + Math.sin(fl.phase * 2) * 0.25;
      var glowR = fl.r * 3.2 * pulse;
      var g = ctx.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, glowR);
      if (fl.golden) {
        g.addColorStop(0, 'rgba(255,220,140,' + (0.95 * fl.life) + ')');
        g.addColorStop(0.4, 'rgba(240,180,90,' + (0.5 * fl.life) + ')');
        g.addColorStop(1, 'rgba(240,180,90,0)');
      } else {
        g.addColorStop(0, 'rgba(200,255,250,' + (0.95 * fl.life) + ')');
        g.addColorStop(0.4, 'rgba(57,197,187,' + (0.5 * fl.life) + ')');
        g.addColorStop(1, 'rgba(57,197,187,0)');
      }
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(fl.x, fl.y, glowR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = fl.golden ? '#ffe6a8' : '#d8fffb';
      ctx.globalAlpha = fl.life;
      ctx.beginPath();
      ctx.arc(fl.x, fl.y, fl.r * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // draw particles
    for (var m = 0; m < particles.length; m++) {
      var pt = particles[m];
      ctx.globalAlpha = Math.max(0, pt.life);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    rafId = requestAnimationFrame(draw);
  }

  function endGame() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    if (timerId) clearInterval(timerId);
    rafId = null;
    timerId = null;
    if (score > best) {
      best = score;
      writeBest(best);
      if (bestEl) bestEl.textContent = best;
    }
    overlayTitle.textContent = 'Time\u2019s up!';
    overlayText.textContent = 'You caught ' + score + ' points of fireflies. Best score: ' + best + '.';
    startBtn.textContent = 'Play again';
    overlay.classList.remove('hidden');
  }

  function startGame() {
    resize();
    flies = [];
    particles = [];
    score = 0;
    timeLeft = 30;
    spawnTimer = 0;
    lastTs = 0;
    scoreEl.textContent = '0';
    timeEl2.textContent = '30';
    overlay.classList.add('hidden');
    running = true;
    rafId = requestAnimationFrame(draw);
    timerId = setInterval(function () {
      timeLeft -= 1;
      timeEl2.textContent = String(Math.max(0, timeLeft));
      if (timeLeft <= 0) endGame();
    }, 1000);
  }

  function hitTest(clientX, clientY) {
    var rect = canvas.getBoundingClientRect();
    var x = clientX - rect.left;
    var y = clientY - rect.top;
    for (var i = flies.length - 1; i >= 0; i--) {
      var f = flies[i];
      var dx = x - f.x, dy = y - f.y;
      var hitR = f.r + 14;
      if (dx * dx + dy * dy <= hitR * hitR) {
        var pts = f.golden ? 30 : 10;
        score += pts;
        scoreEl.textContent = String(score);
        burst(f.x, f.y, f.golden);
        flies.splice(i, 1);
        return;
      }
    }
  }

  canvas.addEventListener('pointerdown', function (e) {
    if (!running) return;
    e.preventDefault();
    hitTest(e.clientX, e.clientY);
  });

  startBtn.addEventListener('click', startGame);

  resetBtn.addEventListener('click', function () {
    best = 0;
    writeBest(0);
    if (bestEl) bestEl.textContent = '0';
  });

  // Draw an idle frame so the canvas isn't blank before the first game.
  (function idleFrame() {
    resize();
    ctx.clearRect(0, 0, W, H);
    var bg = ctx.createRadialGradient(W * 0.5, H * 0.1, 10, W * 0.5, H * 0.5, Math.max(W, H) * 0.8);
    bg.addColorStop(0, '#1d4a3c');
    bg.addColorStop(1, '#0a1f1a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
  })();
})();
