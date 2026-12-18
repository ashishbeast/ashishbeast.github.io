/* Ashish Bisht — portfolio. No dependencies. */
(function () {
  'use strict';

  // ── Year + Trento local time ────────────────────────────
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var clock = document.getElementById('clock');
  if (clock) {
    var fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', hour: '2-digit', minute: '2-digit' });
    var tick = function () { clock.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 15000);
  }

  // ── Hit map: the hero is a pixel detector ───────────────
  // Pointer motion is a charged track; charge spreads to neighbouring
  // pixels (a Gaussian cluster), then leaks away. Pixels over threshold "fire".
  var canvas = document.getElementById('hitmap');
  if (!canvas || !canvas.getContext) return;

  var hero = canvas.parentElement;
  var ctx = canvas.getContext('2d');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CELL = 16, DECAY = 0.955, THRESH = 0.8;
  var cols = 0, rows = 0, q = null, active = new Set();
  var dpr = 1, running = false, visible = true, last = null, idleTimer = null;

  var styles = getComputedStyle(document.documentElement);
  var SIG = (styles.getPropertyValue('--sig') || '#FF4A1C').trim();
  var INK = (styles.getPropertyValue('--ink') || '#121212').trim();

  function resize() {
    var r = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    cols = Math.ceil(r.width / CELL);
    rows = Math.ceil(r.height / CELL);
    q = new Float32Array(cols * rows);
    active.clear();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function deposit(x, y, amount) {
    var cx = x / CELL, cy = y / CELL;
    var ix = Math.floor(cx), iy = Math.floor(cy);
    for (var dy = -2; dy <= 2; dy++) {
      for (var dx = -2; dx <= 2; dx++) {
        var px = ix + dx, py = iy + dy;
        if (px < 0 || py < 0 || px >= cols || py >= rows) continue;
        var ddx = px + 0.5 - cx, ddy = py + 0.5 - cy;
        var w = Math.exp(-(ddx * ddx + ddy * ddy) / 1.1);
        if (w < 0.04) continue;
        var i = py * cols + px;
        q[i] = Math.min(1.6, q[i] + amount * w);
        active.add(i);
      }
    }
  }

  // Landau-ish fluctuation: mostly modest, occasionally a big hit.
  function landau() { var u = Math.random(); return 0.35 + 0.12 * -Math.log(1 - u * 0.985); }

  function track(x0, y0, x1, y1, scale) {
    var len = Math.hypot(x1 - x0, y1 - y0);
    var steps = Math.max(1, Math.ceil(len / (CELL * 0.6)));
    for (var s = 0; s <= steps; s++) {
      var t = s / steps;
      deposit(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, landau() * scale);
    }
    start();
  }

  function cosmic() {
    if (!visible || reduced) return;
    var w = cols * CELL, h = rows * CELL;
    var x = Math.random() * w, ang = (Math.random() - 0.5) * 1.2 + Math.PI / 2;
    var L = h * (0.25 + Math.random() * 0.5);
    var y = Math.random() * h * 0.6;
    track(x, y, x + Math.cos(ang) * L, y + Math.sin(ang) * L, 0.55);
  }

  function scheduleCosmic() {
    clearTimeout(idleTimer);
    if (reduced) return;
    idleTimer = setTimeout(function () { cosmic(); scheduleCosmic(); }, 1400 + Math.random() * 2600);
  }

  function frame() {
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
    var dead = [];
    active.forEach(function (i) {
      var v = q[i];
      var x = (i % cols) * CELL, y = Math.floor(i / cols) * CELL;
      ctx.globalAlpha = Math.min(1, v) * 0.85;
      ctx.fillStyle = SIG;
      ctx.fillRect(x + 1, y + 1, CELL - 1, CELL - 1);
      if (v > THRESH) {
        ctx.globalAlpha = 1;
        ctx.fillStyle = INK;
        ctx.fillRect(x + 5, y + 5, CELL - 9, CELL - 9);
      }
      q[i] = v * DECAY;
      if (q[i] < 0.02) { q[i] = 0; dead.push(i); }
    });
    ctx.globalAlpha = 1;
    for (var k = 0; k < dead.length; k++) active.delete(dead[k]);
    if (active.size && visible) requestAnimationFrame(frame);
    else { running = false; if (!active.size) ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr); }
  }

  function start() { if (!running && visible) { running = true; requestAnimationFrame(frame); } }

  hero.addEventListener('pointermove', function (e) {
    var r = hero.getBoundingClientRect();
    var x = e.clientX - r.left, y = e.clientY - r.top;
    if (last) track(last.x, last.y, x, y, 0.6);
    last = { x: x, y: y };
    scheduleCosmic();
  });
  hero.addEventListener('pointerleave', function () { last = null; });
  hero.addEventListener('pointerdown', function (e) {
    // A click is a hard hit: a bright cluster.
    var r = hero.getBoundingClientRect();
    deposit(e.clientX - r.left, e.clientY - r.top, 2.2);
    start();
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) { start(); scheduleCosmic(); } else clearTimeout(idleTimer);
    }).observe(hero);
  }

  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(resize, 150); });
  resize();
  scheduleCosmic();
  setTimeout(cosmic, 600);
})();
