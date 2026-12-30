// Small canvas runner engine. The React component owns the canvas and game state.
export function createGame(canvas, callbacks, skin = '#5cf2ff') {
  const ctx = canvas.getContext('2d');
  const state = {
    running: false, over: false, frame: 0, score: 0, coins: 0,
    player: { x: 90, y: 0, w: 34, h: 42, vy: 0, grounded: true },
    obstacles: [], particles: [], speed: 5, spawn: 0, lastTime: 0
  };
  const gravity = 0.72;
  let raf = 0;
  let width = 800, height = 420;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(320, rect.width);
    height = Math.max(300, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    state.player.y = Math.min(state.player.y || height - 94, height - 94);
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  function jump() {
    if (!state.running || state.over) return;
    if (state.player.grounded) {
      state.player.vy = -13.5;
      state.player.grounded = false;
      burst(state.player.x + 15, state.player.y + 35, skin);
    }
  }
  function burst(x, y, color) {
    for (let i = 0; i < 8; i++) state.particles.push({
      x, y, vx: (Math.random() - .5) * 5, vy: (Math.random() - 1) * 4,
      life: 24, color
    });
  }
  function hit(a, b) {
    return a.x < b.x + b.w - 5 && a.x + a.w - 5 > b.x &&
      a.y < b.y + b.h - 5 && a.y + a.h - 5 > b.y;
  }
  function draw() {
    ctx.clearRect(0, 0, width, height);
    const ground = height - 52;
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#111a38'); gradient.addColorStop(1, '#080d1c');
    ctx.fillStyle = gradient; ctx.fillRect(0, 0, width, height);

    // Stars and grid
    ctx.fillStyle = 'rgba(135,170,255,.5)';
    for (let i = 0; i < 38; i++) {
      const x = (i * 137 + width - (state.frame * .35) % width) % width;
      const y = (i * 71) % (ground - 35);
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.strokeStyle = 'rgba(73,112,190,.15)'; ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, ground); ctx.lineTo(x - 90, height); ctx.stroke();
    }
    ctx.strokeStyle = '#2c4776'; ctx.beginPath(); ctx.moveTo(0, ground); ctx.lineTo(width, ground); ctx.stroke();
    ctx.fillStyle = '#15264a'; ctx.fillRect(0, ground + 1, width, height - ground);

    // Player
    const p = state.player;
    ctx.shadowBlur = 18; ctx.shadowColor = skin; ctx.fillStyle = skin;
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.shadowBlur = 0; ctx.fillStyle = '#07101f';
    ctx.fillRect(p.x + 21, p.y + 9, 7, 7);
    ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(p.x + 5, p.y + 6, 5, 22);

    state.obstacles.forEach(o => {
      ctx.shadowBlur = 14; ctx.shadowColor = '#ff4f83';
      ctx.fillStyle = '#ff4f83'; ctx.fillRect(o.x, o.y, o.w, o.h);
      ctx.shadowBlur = 0; ctx.fillStyle = '#ffd4e0';
      ctx.fillRect(o.x + 5, o.y + 5, 4, Math.max(5, o.h - 10));
    });
    state.particles.forEach(pt => {
      ctx.globalAlpha = Math.max(0, pt.life / 24); ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x, pt.y, 3, 3);
    });
    ctx.globalAlpha = 1;
  }
  function loop(time) {
    if (!state.running) return;
    const dt = Math.min(2, (time - (state.lastTime || time)) / 16.67 || 1);
    state.lastTime = time;
    state.frame += dt;
    const p = state.player, ground = height - 52;
    p.vy += gravity * dt; p.y += p.vy * dt;
    if (p.y + p.h >= ground) { p.y = ground - p.h; p.vy = 0; p.grounded = true; }

    state.spawn -= dt;
    if (state.spawn <= 0) {
      const h = 28 + Math.random() * 36;
      state.obstacles.push({ x: width + 10, y: ground - h, w: 22 + Math.random() * 13, h });
      state.spawn = Math.max(38, 82 - state.speed * 3) + Math.random() * 35;
    }
    state.obstacles.forEach(o => { o.x -= state.speed * dt; });
    state.obstacles = state.obstacles.filter(o => o.x + o.w > -5);
    state.particles.forEach(pt => { pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += .16 * dt; pt.life -= dt; });
    state.particles = state.particles.filter(pt => pt.life > 0);

    for (const o of state.obstacles) {
      if (hit(p, o)) {
        state.running = false; state.over = true;
        callbacks.onGameOver(Math.floor(state.score), state.coins);
        draw(); return;
      }
    }
    state.score += .12 * dt * state.speed;
    state.speed = Math.min(10, 5 + state.score / 500);
    // Reward one coin every 100 score points.
    const earned = Math.floor(state.score / 100);
    if (earned > state.coins) { state.coins = earned; callbacks.onCoins(state.coins); }
    callbacks.onScore(Math.floor(state.score));
    draw();
    raf = requestAnimationFrame(loop);
  }
  function start() {
    state.running = true; state.over = false; state.frame = 0; state.score = 0;
    state.coins = 0; state.speed = 5; state.spawn = 45; state.obstacles = [];
    state.particles = []; state.player.y = height - 94; state.player.vy = 0;
    state.player.grounded = true; state.lastTime = 0;
    callbacks.onScore(0); callbacks.onCoins(0);
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function stop() { state.running = false; cancelAnimationFrame(raf); }
  draw();
  return { start, stop, jump, destroy() { stop(); observer.disconnect(); } };
}