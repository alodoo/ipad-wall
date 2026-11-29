// Weather animation on one canvas, kept light for an iPad 7 (A10).
// Soft shapes are pre-rendered sprites; the sky tint and cloud deck are one cached layer.
// Paused in night mode and when the page is hidden.
import { sameScene } from './scene.js';

const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mixRgb = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const darken = (c, k) => c.map((v) => Math.round(v * k));
const NIGHT_SKY = [10, 16, 32];

const TONES = {
  white: { body: [236, 241, 248], light: [255, 255, 255], shade: [158, 172, 192] },
  grey: { body: [172, 180, 193], light: [210, 216, 225], shade: [108, 116, 131] },
  rain: { body: [112, 121, 136], light: [152, 160, 174], shade: [62, 69, 83] },
  storm: { body: [64, 70, 86], light: [100, 107, 124], shade: [28, 32, 44] },
  snow: { body: [204, 211, 221], light: [240, 243, 247], shade: [140, 148, 161] },
};
const toneFor = (name, night) => {
  const t = TONES[name] ?? TONES.white;
  const k = night ? 0.42 : 1;
  return { body: darken(t.body, k), light: darken(t.light, k), shade: darken(t.shade, k) };
};

function canvasOf(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
  return c;
}

const CW = 720, CH = 300;

/** A cumulus with lit tops and a shaded base. */
function cloudSprite(tone) {
  const c = canvasOf(CW, CH), x = c.getContext('2d');
  const puffs = [];
  const n = 6 + Math.floor(Math.random() * 3);
  for (let i = 0; i < n; i++) puffs.push([0.12 + (0.76 * i) / (n - 1) + rand(-0.03, 0.03), 0.66 + rand(-0.04, 0.03), rand(0.085, 0.12)]);
  const m = 4 + Math.floor(Math.random() * 3);
  for (let i = 0; i < m; i++) puffs.push([0.26 + (0.48 * i) / (m - 1) + rand(-0.04, 0.04), rand(0.44, 0.54), rand(0.11, 0.16)]);
  puffs.push([rand(0.4, 0.6), rand(0.3, 0.38), rand(0.12, 0.15)]);

  for (const [px, py, pr] of puffs) {
    const cx = px * CW, cy = py * CH, r = pr * CW;
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, rgba(tone.body, 1));
    g.addColorStop(0.62, rgba(tone.body, 0.94));
    g.addColorStop(1, rgba(tone.body, 0));
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.fill();
  }
  x.globalCompositeOperation = 'source-atop';
  for (const [px, py, pr] of puffs) {
    const r = pr * CW * 0.75, cx = px * CW - r * 0.15, cy = py * CH - r * 0.42;
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, rgba(tone.light, 0.9));
    g.addColorStop(1, rgba(tone.light, 0));
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.fill();
  }
  const g = x.createLinearGradient(0, CH * 0.42, 0, CH);
  g.addColorStop(0, rgba(tone.shade, 0));
  g.addColorStop(1, rgba(tone.shade, 0.9));
  x.fillStyle = g; x.fillRect(0, 0, CW, CH);
  x.globalCompositeOperation = 'source-over';
  return c;
}

function glowSprite() {
  const c = canvasOf(640, 640), x = c.getContext('2d');
  const g = x.createRadialGradient(320, 320, 0, 320, 320, 320);
  g.addColorStop(0, 'rgba(255,246,220,0.95)');
  g.addColorStop(0.12, 'rgba(255,234,184,0.6)');
  g.addColorStop(0.4, 'rgba(255,214,150,0.18)');
  g.addColorStop(1, 'rgba(255,214,150,0)');
  x.fillStyle = g; x.fillRect(0, 0, 640, 640);
  return c;
}

function fogSprite() {
  const c = canvasOf(1400, 260), x = c.getContext('2d');
  x.save(); x.scale(1, 260 / 1400);
  const g = x.createRadialGradient(700, 700, 0, 700, 700, 700);
  g.addColorStop(0, 'rgba(232,237,243,0.75)');
  g.addColorStop(0.65, 'rgba(232,237,243,0.3)');
  g.addColorStop(1, 'rgba(232,237,243,0)');
  x.fillStyle = g; x.fillRect(0, 0, 1400, 1400);
  x.restore();
  return c;
}

/** Thin high cloud lit from below, for sunsets and sunrises. */
function streakSprite(top, bottom) {
  const W = 640, H = 96;
  const c = canvasOf(W, H), x = c.getContext('2d');
  for (let i = 0; i < 6; i++) {
    const cx = W * rand(0.2, 0.8), cy = H * rand(0.4, 0.6), rx = W * rand(0.16, 0.3), ry = H * rand(0.16, 0.28);
    x.save(); x.translate(cx, cy); x.scale(1, ry / rx);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, rgba(bottom, 0.9)); g.addColorStop(0.55, rgba(top, 0.5)); g.addColorStop(1, rgba(top, 0));
    x.fillStyle = g; x.beginPath(); x.arc(0, 0, rx, 0, TAU); x.fill(); x.restore();
  }
  x.globalCompositeOperation = 'source-atop';
  const lg = x.createLinearGradient(0, 0, 0, H);
  lg.addColorStop(0, rgba(top, 0.75)); lg.addColorStop(1, rgba(bottom, 1));
  x.fillStyle = lg; x.fillRect(0, 0, W, H);
  return c;
}

function warmGlowSprite() {
  const c = canvasOf(640, 640), x = c.getContext('2d');
  const g = x.createRadialGradient(320, 320, 0, 320, 320, 320);
  g.addColorStop(0, 'rgba(255,214,150,0.95)');
  g.addColorStop(0.1, 'rgba(255,170,90,0.6)');
  g.addColorStop(0.38, 'rgba(255,120,70,0.2)');
  g.addColorStop(1, 'rgba(255,110,70,0)');
  x.fillStyle = g; x.fillRect(0, 0, 640, 640);
  return c;
}

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;
const mixHex = (a, b, t) => mixRgb(hexRgb(a), hexRgb(b), t);
// sky colours through a sunset and a sunrise
const DUSK = { gold: ['#3c5b92', '#f3b463'], set: ['#2d3168', '#f2894a'], after: ['#151a3c', '#a24c70'] };
const DAWN = { blue: ['#1b2450', '#c9718a'], rise: ['#3a4f8a', '#f5a35c'], morning: ['#4a82ba', '#f3cf9a'] };

/** Jagged line from (x0,y0) to (x1,y1) by midpoint displacement. */
function jag(x0, y0, x1, y1, disp, depth) {
  let pts = [[x0, y0], [x1, y1]];
  for (let d = 0; d < depth; d++) {
    const next = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
      next.push([(ax + bx) / 2 + rand(-disp, disp), (ay + by) / 2 + rand(-disp, disp) * 0.25], [bx, by]);
    }
    pts = next;
    disp *= 0.55;
  }
  return pts;
}

// visibility of a bolt over its life: strike, flicker off, restrike, fade
function boltVis(t) {
  if (t < 0.06) return 1;
  if (t < 0.1) return 0.15;
  if (t < 0.16) return 0.95;
  return Math.max(0, 0.95 * (1 - (t - 0.16) / 0.34));
}

export function createAmbient(canvas) {
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const cache = { clouds: {}, glow: null, fog: null, warm: null, streaks: null };
  let pink = 0; // 0 = golden clouds, 1 = pink clouds (twilight)
  let sunPath = null; // {x, horizon} in CSS px, measured from the layout by the app
  let w = 0, h = 0, dpr = 1, back = null;
  let scene = null, photoMode = false, paused = false, raf = 0, last = 0, time = 0;
  let drops = [], splashes = [], flakes = [], stars = [], clouds = [], bands = [];
  let bolt = null, flash = 0, flashX = 0, nextStrike = 2, shooting = null, nextShooting = rand(4, 10);

  const fps = () => (scene && !scene.event && (scene.rain || scene.snow || scene.bolts || scene.shooting) ? 30 : 20);

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rebuild();
  }

  /* ---------- static layer: sky tint + cloud deck ---------- */
  function buildBack() {
    back = null;
    if (!scene || !w) return;
    const hasTint = !!scene.tint, hasDeck = scene.clouds.deck;
    if (!hasTint && !hasDeck) return;
    back = canvasOf(w * dpr, h * dpr);
    const b = back.getContext('2d');
    b.scale(dpr, dpr);
    if (hasTint) {
      let top = hexRgb(scene.tint.top), bottom = hexRgb(scene.tint.bottom);
      if (scene.night) { top = mixRgb(top, NIGHT_SKY, 0.72); bottom = mixRgb(bottom, NIGHT_SKY, 0.72); }
      const a = scene.tint.a * (photoMode ? 0.42 : 1);
      const g = b.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, rgba(top, a)); g.addColorStop(1, rgba(bottom, a));
      b.fillStyle = g; b.fillRect(0, 0, w, h);
    }
    if (hasDeck) {
      const tone = toneFor(scene.clouds.tone, scene.night);
      const depth = scene.clouds.cover * h * 0.8;
      const g = b.createLinearGradient(0, 0, 0, depth);
      g.addColorStop(0, rgba(tone.shade, photoMode ? 0.55 : 0.92));
      g.addColorStop(0.55, rgba(tone.body, photoMode ? 0.35 : 0.6));
      g.addColorStop(1, rgba(tone.body, 0));
      b.fillStyle = g; b.fillRect(0, 0, w, depth);
    }
  }

  /* ---------- particles and clouds ---------- */
  const SLANT = 0.14;
  function newDrop(anywhere) {
    const layer = Math.random() < 0.42 ? 0 : Math.random() < 0.6 ? 1 : 2;
    return {
      layer, speed: [780, 1100, 1480][layer] * rand(0.85, 1.15), len: [18, 28, 42][layer] * rand(0.8, 1.2),
      x: rand(-h * SLANT, w), y: anywhere ? rand(-h, h) : rand(-h * 0.25, -20),
      floor: rand(0.86, 1) * h,
    };
  }
  const newFlake = (anywhere) => {
    const near = Math.random() < 0.35;
    return {
      x: rand(0, w), y: anywhere ? rand(-h, h) : rand(-40, -5), near,
      r: near ? rand(3, 5) : rand(1.4, 2.8), speed: near ? rand(60, 95) : rand(28, 55),
      phase: rand(0, TAU), sway: rand(12, 30),
    };
  };

  function cloudVariants(toneName, night) {
    const key = `${toneName}-${night ? 'n' : 'd'}`;
    if (!cache.clouds[key]) {
      const tone = toneFor(toneName, night);
      cache.clouds[key] = [cloudSprite(tone), cloudSprite(tone), cloudSprite(tone)];
    }
    return cache.clouds[key];
  }

  function rebuild() {
    if (!scene || !w) return;
    const sc = scene.clouds;
    drops = Array.from({ length: [0, 120, 220, 340][scene.rain] ?? 0 }, () => newDrop(true));
    splashes = [];
    flakes = Array.from({ length: [0, 60, 110, 170][scene.snow] ?? 0 }, () => newFlake(true));
    stars = scene.stars ? Array.from({ length: 140 }, () => ({
      x: rand(0, w), y: Math.pow(Math.random(), 1.4) * h * 0.75,
      r: Math.random() < 0.12 ? rand(1.5, 2.2) : rand(0.6, 1.4), phase: rand(0, TAU), speed: rand(0.6, 1.8),
    })) : [];

    clouds = [];
    if (sc.count && sc.tone === 'glow') {
      cache.streaks ??= {
        gold: [0, 1, 2].map(() => streakSprite([150, 108, 150], [255, 196, 128])),
        pink: [0, 1, 2].map(() => streakSprite([104, 76, 140], [255, 138, 150])),
      };
      const sizeK = Math.max(0.8, w / 1080);
      for (let i = 0; i < sc.count; i++) {
        const k = i % 3, scale = rand(0.9, 1.7) * sizeK;
        clouds.push({
          gold: cache.streaks.gold[k], pinkImg: cache.streaks.pink[k], w: 640 * scale, h: 96 * scale * rand(0.8, 1.2),
          x: (i / sc.count) * (w + 640 * scale) - 640 * scale + rand(-60, 60), y: rand(0.1, 0.48) * h,
          speed: rand(3, 8), alpha: rand(0.75, 1),
        });
      }
    } else if (sc.count) {
      const variants = cloudVariants(sc.tone, scene.night);
      const sizeK = Math.max(0.8, w / 1080);
      const zs = Array.from({ length: sc.count }, () => Math.random()).sort((a, b) => a - b);
      const slots = zs.map((_, i) => i).sort(() => Math.random() - 0.5);
      zs.forEach((z, i) => {
        const scale = (0.6 + 0.85 * z) * sizeK * rand(0.9, 1.15);
        const cw = CW * scale, ch = CH * scale;
        const span = w + cw;
        const maxY = Math.max(-ch * 0.2, sc.cover * h - ch * 0.6);
        clouds.push({
          img: pick(variants), w: cw, h: ch,
          x: (slots[i] / sc.count) * span - cw + rand(-40, 40),
          y: rand(-ch * 0.35, maxY),
          speed: (5 + 16 * z) * sc.speed * rand(0.85, 1.15),
          alpha: (photoMode ? 0.72 : 0.86) + 0.14 * z,
        });
      });
    }

    if (scene.sun && !cache.glow) cache.glow = glowSprite();
    if (scene.event && !cache.warm) cache.warm = warmGlowSprite();
    if (scene.fog && !cache.fog) cache.fog = fogSprite();
    bands = scene.fog ? [0.18, 0.34, 0.5, 0.64, 0.78, 0.92].map((p, i) => ({
      x: rand(-900, w), y: p * h, speed: rand(6, 15) * (i % 2 ? -1 : 1), alpha: rand(0.75, 1), scale: rand(1.1, 1.7),
    })) : [];
    bolt = null; flash = 0;
    nextStrike = scene.bolts === 'many' ? rand(0.8, 2) : rand(1.5, 4);
    buildBack();
  }

  /* ---------- lightning ---------- */
  function newBolt() {
    // enters above the top edge and leaves below the bottom edge, so neither end is visible
    const x0 = rand(0.38, 0.92) * w, y0 = -0.08 * h;
    const x1 = x0 + rand(-0.18, 0.18) * w, y1 = 1.08 * h;
    const main = jag(x0, y0, x1, y1, w * 0.07, 6);
    const branches = [];
    const nb = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < nb; i++) {
      const [sx, sy] = main[Math.floor(rand(0.2, 0.6) * main.length)];
      const len = rand(0.12, 0.3) * h, dir = Math.random() < 0.5 ? -1 : 1;
      branches.push(jag(sx, sy, sx + dir * len * rand(0.4, 0.9), sy + len, w * 0.03, 4));
    }
    return { main, branches, t: 0, x0: Math.min(Math.max(x0, 0), w) };
  }

  function strike(cloudOnly = false) {
    if (!scene) return;
    if (cloudOnly) { bolt = null; flash = 0.8; flashX = rand(0.3, 0.95) * w; return; }
    bolt = newBolt();
    flashX = bolt.x0;
  }

  /* ---------- update ---------- */
  function update(dt) {
    if (!scene) return;
    time += dt;
    for (const d of drops) {
      d.y += d.speed * dt; d.x += d.speed * SLANT * dt;
      if (d.y > d.floor) {
        if (d.layer === 2 && splashes.length < 70 && Math.random() < 0.6) splashes.push({ x: d.x, y: d.floor, t: 0 });
        Object.assign(d, newDrop(false));
      }
    }
    for (let i = splashes.length - 1; i >= 0; i--) {
      splashes[i].t += dt;
      if (splashes[i].t > 0.28) splashes.splice(i, 1);
    }
    for (const f of flakes) {
      f.y += f.speed * dt; f.x += Math.sin(time * 0.8 + f.phase) * f.sway * dt;
      if (f.y - f.r > h) Object.assign(f, newFlake(false));
    }
    for (const c of clouds) {
      c.x += c.speed * dt;
      if (c.x > w + 20) c.x = -c.w - rand(0, 120);
    }
    for (const b of bands) {
      b.x += b.speed * dt;
      const bw = 1400 * b.scale;
      if (b.speed > 0 && b.x > w) b.x = -bw;
      if (b.speed < 0 && b.x < -bw) b.x = w;
    }
    if (scene.bolts && !reduced) {
      nextStrike -= dt;
      if (nextStrike <= 0) {
        const many = scene.bolts === 'many';
        strike(many && Math.random() < 0.3);
        nextStrike = many ? rand(1.4, 4) : rand(3.5, 8);
      }
    }
    if (bolt) { bolt.t += dt; if (bolt.t > 0.5) bolt = null; }
    flash = Math.max(0, flash - dt * 3);
    if (scene.shooting && !reduced) {
      nextShooting -= dt;
      if (!shooting && nextShooting <= 0) {
        shooting = { x: rand(0.45, 1) * w, y: rand(0.04, 0.3) * h, t: 0 };
        nextShooting = rand(9, 20);
      }
      if (shooting) { shooting.t += dt; if (shooting.t > 0.9) shooting = null; }
    }
  }

  /* ---------- draw ---------- */
  function drawSun() {
    const big = Math.min(w, h);
    const cx = sunPath?.x ?? w * (w > h ? 0.8 : 0.74);
    const cy = sunPath?.y ?? (sunPath ? Math.min(h * 0.2, sunPath.horizon * 0.4) : h * (w > h ? 0.2 : 0.15));
    const pulse = 1 + Math.sin(time * 0.6) * 0.04;
    const gs = big * 1.05 * pulse;
    ctx.drawImage(cache.glow, cx - gs / 2, cy - gs / 2, gs, gs);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(time * 0.04);
    ctx.fillStyle = 'rgba(255,236,190,0.08)';
    const len = big * 0.65, n = 12;
    for (let i = 0; i < n; i++) {
      ctx.rotate(TAU / n);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len, -len * 0.06); ctx.lineTo(len, len * 0.06); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    ctx.fillStyle = 'rgba(255,247,226,0.97)';
    ctx.beginPath(); ctx.arc(cx, cy, big * 0.058, 0, TAU); ctx.fill();
  }

  /** Sky, horizon glow and sun for the minutes around sunset or sunrise. */
  function drawTwilight() {
    const e = scene.event;
    const p = (Date.now() - e.at) / 60000; // minutes from the event (negative = before)
    let top, bottom, sunT, sunCol, horizon;
    if (e.kind === 'sunset') {
      const k1 = clamp01((p + 60) / 60), k2 = clamp01(p / 30);
      top = mixRgb(mixHex(DUSK.gold[0], DUSK.set[0], k1), hexRgb(DUSK.after[0]), k2);
      bottom = mixRgb(mixHex(DUSK.gold[1], DUSK.set[1], k1), hexRgb(DUSK.after[1]), k2);
      sunT = (p + 75) / 75; // 0 high … 1 on the horizon … >1 below
      sunCol = mixHex('#ffe9b0', '#ff8a3c', k1);
      horizon = p < 0 ? 0.4 + 0.45 * k1 : 0.85 * (1 - k2);
      pink = clamp01(0.25 * k1 + 0.75 * k2 + (p > -15 ? 0.2 : 0));
    } else {
      const k1 = clamp01((p + 35) / 35), k2 = clamp01(p / 50);
      top = mixRgb(mixHex(DAWN.blue[0], DAWN.rise[0], k1), hexRgb(DAWN.morning[0]), k2);
      bottom = mixRgb(mixHex(DAWN.blue[1], DAWN.rise[1], k1), hexRgb(DAWN.morning[1]), k2);
      sunT = 1 - p / 50; // below the horizon before sunrise, climbing after
      sunCol = mixHex('#ff8a40', '#ffe9bd', k2);
      horizon = p < 0 ? 0.3 + 0.5 * k1 : 0.8 * (1 - k2);
      pink = clamp01(1 - 0.5 * k1 - 0.5 * k2);
    }
    const a = photoMode ? 0.45 : 0.92;
    const mid = mixRgb(top, bottom, 0.5).map((v, i) => Math.min(255, v + [18, -6, 6][i]));
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, rgba(top, a)); g.addColorStop(0.6, rgba(mid, a)); g.addColorStop(1, rgba(bottom, a));
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);

    const big = Math.min(w, h);
    // the sun goes down onto the top line of the hours strip, in the open sky between clock and card
    const hy = sunPath?.horizon ?? h * 0.86, sx = sunPath?.x ?? w * (w > h ? 0.78 : 0.72);
    if (horizon > 0) {
      ctx.save(); ctx.translate(sx, hy); ctx.scale(1, 0.42);
      const hg = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.75);
      hg.addColorStop(0, `rgba(255,160,90,${0.6 * horizon})`); hg.addColorStop(0.5, `rgba(255,120,110,${0.22 * horizon})`); hg.addColorStop(1, 'rgba(255,120,110,0)');
      ctx.fillStyle = hg; ctx.fillRect(-w, -w, 2 * w, 2 * w); ctx.restore();
    }
    const sy = lerp(Math.min(h * 0.1, hy * 0.2), hy, sunT);
    const r = big * 0.07;
    if (sy - r < hy) {
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, w, hy); ctx.clip();
      const gs = big * 1.25;
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.75;
      ctx.drawImage(cache.warm, sx - gs / 2, sy - gs / 2, gs, gs);
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      // bright core, warm rim
      const sg = ctx.createRadialGradient(sx, sy - r * 0.2, 0, sx, sy, r);
      sg.addColorStop(0, 'rgba(255,248,226,1)');
      sg.addColorStop(0.55, rgba(mixRgb(sunCol, [255, 236, 190], 0.35), 1));
      sg.addColorStop(1, rgba(sunCol, 1));
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.ellipse(sx, sy, r, r * (1 - 0.18 * clamp01(sunT)), 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
  }

  function strokePath(pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  }

  // branches fade towards their tip, so they never end abruptly
  function strokeFading(pts, lw, rgb, alpha) {
    ctx.lineWidth = lw;
    const n = pts.length - 1;
    for (let i = 1; i <= n; i++) {
      ctx.strokeStyle = rgba(rgb, alpha * (1 - (i - 1) / n));
      ctx.beginPath(); ctx.moveTo(pts[i - 1][0], pts[i - 1][1]); ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke();
    }
  }

  function drawLightning() {
    const glow = bolt ? boltVis(bolt.t) : flash;
    if (glow <= 0) return;
    // light inside the clouds around the strike
    const g = ctx.createRadialGradient(flashX, h * 0.18, 0, flashX, h * 0.18, w * 0.75);
    g.addColorStop(0, `rgba(214,220,255,${0.55 * glow})`);
    g.addColorStop(0.5, `rgba(190,200,255,${0.18 * glow})`);
    g.addColorStop(1, 'rgba(190,200,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = `rgba(220,226,255,${0.1 * glow})`; ctx.fillRect(0, 0, w, h);
    if (!bolt) return;
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const layers = [[12, [160, 170, 255], 0.2], [5, [205, 212, 255], 0.6], [2, [255, 255, 255], 0.97]];
    for (const [lw, rgb, a] of layers) {
      ctx.strokeStyle = rgba(rgb, a * glow);
      ctx.lineWidth = lw; strokePath(bolt.main);
      for (const br of bolt.branches) strokeFading(br, lw * 0.55, rgb, a * glow);
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    if (!scene) return;
    if (scene.event) drawTwilight();
    else if (back) ctx.drawImage(back, 0, 0, w, h);

    if (stars.length) {
      ctx.fillStyle = '#fff';
      for (const s of stars) {
        ctx.globalAlpha = (0.25 + 0.75 * (0.5 + 0.5 * Math.sin(time * s.speed + s.phase))) * (1 - s.y / (h * 0.85));
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    if (shooting) {
      const k = shooting.t / 0.9, dx = -0.86, dy = 0.5, dist = 520 * k;
      const hx = shooting.x + dx * dist, hy = shooting.y + dy * dist;
      const tail = 150;
      const g = ctx.createLinearGradient(hx, hy, hx - dx * tail, hy - dy * tail);
      const a = Math.sin(Math.PI * k);
      g.addColorStop(0, `rgba(255,255,255,${0.9 * a})`); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.strokeStyle = g; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx - dx * tail, hy - dy * tail); ctx.stroke();
    }
    if (scene.sun && cache.glow) drawSun();

    for (const c of clouds) {
      if (c.gold) {
        // lit high clouds: golden first, turning pink as the sun goes
        ctx.globalAlpha = c.alpha * (1 - pink); ctx.drawImage(c.gold, c.x, c.y, c.w, c.h);
        ctx.globalAlpha = c.alpha * pink; ctx.drawImage(c.pinkImg, c.x, c.y, c.w, c.h);
      } else {
        ctx.globalAlpha = c.alpha;
        ctx.drawImage(c.img, c.x, c.y, c.w, c.h);
      }
    }
    ctx.globalAlpha = 1;

    if (bands.length) {
      for (const b of bands) {
        ctx.globalAlpha = b.alpha;
        ctx.drawImage(cache.fog, b.x, b.y - 130 * b.scale, 1400 * b.scale, 260 * b.scale);
      }
      ctx.globalAlpha = 1;
    }

    drawLightning();

    if (drops.length) {
      ctx.lineCap = 'round';
      const styles = [['rgba(205,225,255,0.34)', 1.1], ['rgba(215,232,255,0.5)', 1.5], ['rgba(232,242,255,0.72)', 2]];
      for (let layer = 0; layer < 3; layer++) {
        ctx.strokeStyle = styles[layer][0]; ctx.lineWidth = styles[layer][1];
        ctx.beginPath();
        for (const d of drops) {
          if (d.layer !== layer) continue;
          ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - d.len * SLANT, d.y - d.len);
        }
        ctx.stroke();
      }
      if (splashes.length) {
        ctx.lineWidth = 1.3;
        for (const s of splashes) {
          const k = s.t / 0.28;
          ctx.strokeStyle = `rgba(225,238,255,${0.7 * (1 - k)})`;
          ctx.beginPath(); ctx.ellipse(s.x, s.y, 3 + 9 * k, 1 + 2.5 * k, 0, Math.PI, TAU); ctx.stroke();
        }
      }
    }
    if (flakes.length) {
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.beginPath();
      for (const f of flakes) { ctx.moveTo(f.x + f.r, f.y); ctx.arc(f.x, f.y, f.r, 0, TAU); }
      ctx.fill();
    }
  }

  /* ---------- loop ---------- */
  function loop(t) {
    raf = requestAnimationFrame(loop);
    const elapsed = t - last;
    if (elapsed < 1000 / fps() - 2) return;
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
  function stop() { cancelAnimationFrame(raf); raf = 0; }
  function still() { update(0); draw(); }

  window.addEventListener('resize', () => { resize(); if (reduced || paused) still(); });
  resize();

  return {
    setScene(next) {
      if (sameScene(scene, next)) return;
      scene = next;
      canvas.dataset.scene = next?.name ?? 'nada';
      rebuild();
      if (isEmpty(scene)) { stop(); draw(); return; }
      if (reduced) { still(); return; }
      start();
    },
    setPhotoMode(on) {
      if (photoMode === !!on) return;
      photoMode = !!on;
      rebuild();
      if (reduced || paused) still();
    },
    setSunPath(path) { sunPath = path; if (scene && (reduced || paused || !raf)) still(); },
    pause() { paused = true; stop(); },
    resume() { if (!paused) return; paused = false; start(); },
    /** Fire one bolt now (used to preview and in tests). */
    strike() { strike(false); if (reduced || paused || !raf) still(); },
    /** Top and bottom of the current bolt in CSS px (tests). */
    lastBolt() { return bolt ? { top: bolt.main[0][1], bottom: bolt.main[bolt.main.length - 1][1], height: h } : null; },
  };
}
