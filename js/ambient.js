// Weather animation on one canvas, kept light for an iPad 7 (A10): ~30 fps,
// pre-rendered sprites for soft shapes, paused at night and when hidden.
import { sameScene } from './scene.js';

const FPS = 30;
const rand = (a, b) => a + Math.random() * (b - a);
const TAU = Math.PI * 2;

const CLOUD_TONES = {
  light: [255, 255, 255],
  grey: [206, 214, 226],
  dark: [104, 112, 130],
};

function sprite(w, h, paint) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  paint(c.getContext('2d'), w, h);
  return c;
}

function cloudSprite(tone) {
  const [r, g, b] = CLOUD_TONES[tone] ?? CLOUD_TONES.light;
  return sprite(640, 280, (x, w, h) => {
    const puffs = [[0.22, 0.62, 0.2], [0.38, 0.45, 0.26], [0.56, 0.4, 0.3], [0.74, 0.55, 0.22], [0.5, 0.66, 0.3], [0.3, 0.7, 0.2], [0.68, 0.7, 0.22]];
    for (const [px, py, pr] of puffs) {
      const cx = px * w, cy = py * h, rad = pr * w * 0.62;
      const grad = x.createRadialGradient(cx, cy, 0, cx, cy, rad);
      grad.addColorStop(0, `rgba(${r},${g},${b},0.55)`);
      grad.addColorStop(0.6, `rgba(${r},${g},${b},0.28)`);
      grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
      x.fillStyle = grad;
      x.beginPath(); x.arc(cx, cy, rad, 0, TAU); x.fill();
    }
  });
}

const glowSprite = () => sprite(640, 640, (x, w) => {
  const c = w / 2;
  const grad = x.createRadialGradient(c, c, 0, c, c, c);
  grad.addColorStop(0, 'rgba(255,244,214,0.9)');
  grad.addColorStop(0.12, 'rgba(255,232,180,0.55)');
  grad.addColorStop(0.4, 'rgba(255,214,150,0.16)');
  grad.addColorStop(1, 'rgba(255,214,150,0)');
  x.fillStyle = grad;
  x.fillRect(0, 0, w, w);
});

const fogSprite = () => sprite(1400, 240, (x, w, h) => {
  x.save();
  x.scale(1, h / w);
  const grad = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  grad.addColorStop(0, 'rgba(235,240,246,0.55)');
  grad.addColorStop(0.7, 'rgba(235,240,246,0.18)');
  grad.addColorStop(1, 'rgba(235,240,246,0)');
  x.fillStyle = grad;
  x.fillRect(0, 0, w, w);
  x.restore();
});

export function createAmbient(canvas) {
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const sprites = { clouds: {}, glow: null, fog: null };
  let w = 0, h = 0, dpr = 1;
  let scene = null, paused = false, raf = 0, last = 0, time = 0;
  let drops = [], flakes = [], stars = [], clouds = [], bands = [];
  let flash = 0, nextFlash = rand(4, 9), secondFlash = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
    if (reduced || paused) draw();
  }

  const SLANT = 0.14;
  function newDrop(anywhere) {
    const layer = Math.random() < 0.45 ? 0 : Math.random() < 0.65 ? 1 : 2;
    const speed = [760, 1080, 1450][layer] * rand(0.85, 1.15);
    return {
      layer, speed, len: [18, 28, 40][layer] * rand(0.8, 1.2),
      x: rand(-h * SLANT, w), y: anywhere ? rand(-h, h) : rand(-h * 0.25, -20),
    };
  }
  const newFlake = (anywhere) => ({
    x: rand(0, w), y: anywhere ? rand(-h, h) : rand(-40, -5),
    r: rand(1.6, 4.4), speed: rand(30, 75), phase: rand(0, TAU), sway: rand(10, 28),
  });

  function seed() {
    if (!scene || !w) return;
    drops = Array.from({ length: [0, 110, 200, 320][scene.rain] ?? 0 }, () => newDrop(true));
    flakes = Array.from({ length: [0, 60, 110, 170][scene.snow] ?? 0 }, () => newFlake(true));
    stars = scene.stars ? Array.from({ length: 140 }, () => ({
      x: rand(0, w), y: Math.pow(Math.random(), 1.4) * h * 0.75,
      r: Math.random() < 0.12 ? rand(1.5, 2.2) : rand(0.6, 1.4), phase: rand(0, TAU), speed: rand(0.6, 1.8),
    })) : [];
    if (scene.clouds && !sprites.clouds[scene.cloudTone]) sprites.clouds[scene.cloudTone] = cloudSprite(scene.cloudTone);
    clouds = Array.from({ length: scene.clouds }, (_, i) => {
      const scale = rand(0.7, 1.35) * Math.max(0.75, w / 1080);
      return {
        x: rand(-320, w), y: rand(-0.05, 0.42) * h + i * 6, scale,
        speed: rand(5, 13), alpha: scene.cloudTone === 'light' ? rand(0.45, 0.75) : rand(0.6, 0.9),
      };
    });
    if (scene.sun && !sprites.glow) sprites.glow = glowSprite();
    if (scene.fog && !sprites.fog) sprites.fog = fogSprite();
    bands = scene.fog ? [0.22, 0.42, 0.58, 0.74, 0.88].map((p, i) => ({
      x: rand(-700, w), y: p * h, speed: rand(6, 14) * (i % 2 ? -1 : 1), alpha: rand(0.7, 1), scale: rand(1.1, 1.6),
    })) : [];
  }

  function update(dt) {
    time += dt;
    for (const d of drops) {
      d.y += d.speed * dt; d.x += d.speed * SLANT * dt;
      if (d.y - d.len > h) Object.assign(d, newDrop(false));
    }
    for (const f of flakes) {
      f.y += f.speed * dt; f.x += Math.sin(time * 0.8 + f.phase) * f.sway * dt;
      if (f.y - f.r > h) Object.assign(f, newFlake(false));
    }
    for (const c of clouds) {
      c.x += c.speed * dt;
      if (c.x > w + 40) c.x = -640 * c.scale;
    }
    for (const b of bands) {
      b.x += b.speed * dt;
      const bw = 1400 * b.scale;
      if (b.speed > 0 && b.x > w) b.x = -bw;
      if (b.speed < 0 && b.x < -bw) b.x = w;
    }
    if (scene.lightning && !reduced) {
      nextFlash -= dt;
      if (nextFlash <= 0) { flash = 1; secondFlash = Math.random() < 0.5 ? 0.18 : 0; nextFlash = rand(7, 18); }
      if (secondFlash > 0) { secondFlash -= dt; if (secondFlash <= 0) flash = 0.7; }
      flash = Math.max(0, flash - dt * 5);
    }
  }

  function drawSun() {
    const big = Math.min(w, h);
    const cx = w * (w > h ? 0.82 : 0.76), cy = h * (w > h ? 0.2 : 0.15);
    const pulse = 1 + Math.sin(time * 0.6) * 0.04;
    const gs = big * 0.95 * pulse;
    ctx.drawImage(sprites.glow, cx - gs / 2, cy - gs / 2, gs, gs);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(time * 0.035);
    ctx.fillStyle = 'rgba(255,236,190,0.07)';
    const len = big * 0.62, n = 12;
    for (let i = 0; i < n; i++) {
      ctx.rotate(TAU / n);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(len, -len * 0.06);
      ctx.lineTo(len, len * 0.06);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    ctx.fillStyle = 'rgba(255,246,222,0.95)';
    ctx.beginPath(); ctx.arc(cx, cy, big * 0.055, 0, TAU); ctx.fill();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    if (!scene) return;
    // gloom for wet or foggy weather, so the sky reads as grey and the drops stand out
    const gloom = scene.lightning ? 0.32 : scene.rain ? 0.12 + scene.rain * 0.05 : scene.fog ? 0 : 0;
    if (gloom) { ctx.fillStyle = `rgba(14,22,38,${gloom})`; ctx.fillRect(0, 0, w, h); }
    if (scene.fog) { ctx.fillStyle = 'rgba(214,222,232,0.22)'; ctx.fillRect(0, 0, w, h); }
    if (stars.length) {
      ctx.fillStyle = '#fff';
      for (const s of stars) {
        ctx.globalAlpha = (0.25 + 0.75 * (0.5 + 0.5 * Math.sin(time * s.speed + s.phase))) * (1 - s.y / (h * 0.8));
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    if (scene.sun && sprites.glow) drawSun();
    const cs = sprites.clouds[scene.cloudTone];
    if (cs) {
      for (const c of clouds) {
        ctx.globalAlpha = c.alpha;
        ctx.drawImage(cs, c.x, c.y, 640 * c.scale, 280 * c.scale);
      }
      ctx.globalAlpha = 1;
    }
    if (drops.length) {
      ctx.lineCap = 'round';
      const styles = [['rgba(205,225,255,0.32)', 1.1], ['rgba(215,232,255,0.48)', 1.5], ['rgba(230,240,255,0.68)', 2]];
      for (let layer = 0; layer < 3; layer++) {
        ctx.strokeStyle = styles[layer][0];
        ctx.lineWidth = styles[layer][1];
        ctx.beginPath();
        for (const d of drops) {
          if (d.layer !== layer) continue;
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - d.len * SLANT, d.y - d.len);
        }
        ctx.stroke();
      }
    }
    if (flakes.length) {
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath();
      for (const f of flakes) { ctx.moveTo(f.x + f.r, f.y); ctx.arc(f.x, f.y, f.r, 0, TAU); }
      ctx.fill();
    }
    if (bands.length) {
      for (const b of bands) {
        ctx.globalAlpha = b.alpha;
        ctx.drawImage(sprites.fog, b.x, b.y - 120 * b.scale, 1400 * b.scale, 240 * b.scale);
      }
      ctx.globalAlpha = 1;
    }
    if (flash > 0) {
      ctx.fillStyle = `rgba(232,238,255,${flash * 0.26})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  function loop(t) {
    raf = requestAnimationFrame(loop);
    const elapsed = t - last;
    if (elapsed < 1000 / FPS - 2) return;
    last = t;
    update(Math.min(elapsed, 100) / 1000);
    draw();
  }

  const isEmpty = (s) => !s || s.name === 'nada';

  function start() {
    if (raf || paused || reduced || isEmpty(scene)) return;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  }
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  window.addEventListener('resize', resize);
  resize();

  return {
    setScene(next) {
      if (sameScene(scene, next)) return;
      scene = next;
      canvas.dataset.scene = next?.name ?? 'nada';
      seed();
      if (isEmpty(scene)) { stop(); draw(); return; }
      if (reduced) { update(0); draw(); return; }
      start();
    },
    pause() { paused = true; stop(); },
    resume() { if (!paused) return; paused = false; start(); },
  };
}
