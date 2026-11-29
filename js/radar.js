// AEMET regional radar (Valencia, on Cullera mountain), fetched through the Google script.
// The picture is 480×530: a black radar disk with yellow coast and province lines, echoes in the dBZ palette,
// a legend band below. Calibrated against the Natural Earth coastline on 29 Nov 2026.

export const RADAR = { code: 'va', lat: 39.178, lon: -0.248, kmPerPx: 0.992, cx: 239.5, cy: 239.7, r: 247, size: 480 };
export const AEMET_RADAR_PAGE = 'https://www.aemet.es/es/eltiempo/observacion/radar';

// 12, 18, 24 … 72 dBZ → levels 1…11
export const PALETTE = [
  [0, 0, 252], [0, 148, 252], [0, 252, 252], [67, 131, 35], [0, 192, 0], [0, 255, 0],
  [255, 255, 0], [255, 187, 0], [255, 127, 0], [255, 0, 0], [200, 0, 90],
];
const YELLOW = 7; // same colour as the coast and province lines

export function levelOf(r, g, b) {
  for (let i = 0; i < PALETTE.length; i++) {
    const p = PALETTE[i];
    if (p[0] === r && p[1] === g && p[2] === b) return i + 1;
  }
  return 0;
}

/**
 * Echo levels (0 none, 1…11) for the 480×480 map from the picture's RGBA pixels.
 * Coast and province lines are the same yellow as 48 dBZ. Real 48 dBZ rain is always wrapped in moderate rain
 * (36–42 dBZ) or heavier, so yellow only counts as rain with such rain within 3 px, or when it fills a thick
 * patch joined to such pixels. A thin line crossing rain takes the rain around it. Lone pixels are dropped.
 */
export function extractEchoes(rgba, width) {
  const N = RADAR.size;
  const raw = new Uint8Array(N * N);
  const r2 = RADAR.r * RADAR.r;
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const dx = x - RADAR.cx, dy = y - RADAR.cy;
      if (dx * dx + dy * dy > r2) continue;
      const i = (y * width + x) * 4;
      raw[y * N + x] = levelOf(rgba[i], rgba[i + 1], rgba[i + 2]);
    }
  }
  // moderate or heavier non-yellow rain (≥ 36 dBZ) within ±3 px, from a summed-area table
  const colour = new Uint32Array((N + 1) * (N + 1));
  for (let y = 0; y < N; y++) {
    let row = 0;
    for (let x = 0; x < N; x++) {
      const v = raw[y * N + x];
      row += v >= 5 && v !== YELLOW ? 1 : 0;
      colour[(y + 1) * (N + 1) + x + 1] = colour[y * (N + 1) + x + 1] + row;
    }
  }
  const around = (x, y, r) => {
    const x0 = Math.max(0, x - r), y0 = Math.max(0, y - r), x1 = Math.min(N, x + r + 1), y1 = Math.min(N, y + r + 1);
    return colour[y1 * (N + 1) + x1] - colour[y0 * (N + 1) + x1] - colour[y1 * (N + 1) + x0] + colour[y0 * (N + 1) + x0];
  };
  const out = raw.slice();
  const thick = new Uint8Array(N * N); // yellow that could be the inside of a big 48 dBZ patch
  const queue = [];
  for (let y = 1; y < N - 1; y++) {
    for (let x = 1; x < N - 1; x++) {
      const at = y * N + x;
      if (raw[at] !== YELLOW) continue;
      let yellow = 0;
      const others = [];
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const v = raw[(y + dy) * N + x + dx];
          if (v === YELLOW) yellow++;
          else if (v) others.push(v);
        }
      }
      out[at] = 0;
      if (others.length >= 3 && yellow <= 3) { others.sort((a, b) => a - b); out[at] = others[others.length >> 1]; } // line through rain
      else if (around(x, y, 3) >= 3) { out[at] = YELLOW; queue.push(at); } // 48 dBZ inside moderate rain
      else if (yellow >= 4) thick[at] = 1;
    }
  }
  while (queue.length) { // grow 48 dBZ into thick yellow joined to it
    const at = queue.pop();
    for (const n of [at - 1, at + 1, at - N, at + N]) {
      if (thick[n]) { thick[n] = 0; out[n] = YELLOW; queue.push(n); }
    }
  }
  const clean = out.slice();
  for (let y = 1; y < N - 1; y++) {
    for (let x = 1; x < N - 1; x++) {
      const at = y * N + x;
      if (!out[at]) continue;
      let n = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if ((dx || dy) && out[(y + dy) * N + x + dx]) n++;
      if (n < 2) clean[at] = 0;
    }
  }
  return clean;
}

/**
 * Echo patches of at least `min` pixels (about km²), very light ones (12 dBZ) included so the map shows what
 * AEMET shows. Specks do not count, and neither do small patches next to the radar itself, where it sees
 * echoes from the ground and the sea. What counts as rain for the words is level ≥ 2 inside these patches.
 */
export function solidRain(levels, min = 15, clutterKm = 15, clutterMin = 60) {
  const N = RADAR.size, keep = new Uint8Array(levels.length), seen = new Uint8Array(levels.length);
  const near = clutterKm / RADAR.kmPerPx;
  for (let s = 0; s < levels.length; s++) {
    if (seen[s] || !levels[s]) continue;
    const blob = [s];
    seen[s] = 1;
    let sx = 0, sy = 0;
    for (let k = 0; k < blob.length; k++) {
      const at = blob[k], x = at % N;
      sx += x; sy += (at / N) | 0;
      for (const n of [x > 0 ? at - 1 : -1, x < N - 1 ? at + 1 : -1, at - N, at + N]) {
        if (n >= 0 && n < levels.length && !seen[n] && levels[n]) { seen[n] = 1; blob.push(n); }
      }
    }
    if (blob.length < min) continue;
    const byRadar = Math.hypot(sx / blob.length - RADAR.cx, sy / blob.length - RADAR.cy) < near;
    if (byRadar && blob.length < clutterMin) continue;
    for (const at of blob) keep[at] = levels[at];
  }
  return keep;
}

/** Picture pixel for a place (local equirectangular around the radar, good to a pixel over the disk). */
export function project(lat, lon) {
  const k = (Math.cos(RADAR.lat * Math.PI / 180) * 111.32) / RADAR.kmPerPx;
  return { x: RADAR.cx + (lon - RADAR.lon) * k, y: RADAR.cy - (lat - RADAR.lat) * (110.574 / RADAR.kmPerPx) };
}

/* ---------- storage: run-length, a few KB per frame ---------- */

export function encodeLevels(levels) {
  const runs = [];
  let v = levels[0], n = 0;
  for (let i = 0; i < levels.length; i++) {
    if (levels[i] === v) n++;
    else { runs.push(v, n); v = levels[i]; n = 1; }
  }
  runs.push(v, n);
  return runs;
}

export function decodeLevels(runs, size = RADAR.size * RADAR.size) {
  const out = new Uint8Array(size);
  let at = 0;
  for (let i = 0; i < runs.length; i += 2) { out.fill(runs[i], at, at + runs[i + 1]); at += runs[i + 1]; }
  return out;
}

const KEY = 'ipad-wall:radar';
export const KEEP_MIN = 75;

/** Frames kept for the loop: newest last, no older than KEEP_MIN, no duplicates in a row. */
export function addFrame(frames, frame, keepMin = KEEP_MIN) {
  const last = frames[frames.length - 1];
  const same = last && last.runs.length === frame.runs.length && last.runs.every((v, i) => v === frame.runs[i]);
  const list = same ? frames.slice() : [...frames, frame];
  return list.filter((f) => frame.t - f.t <= keepMin * 60000).slice(-8);
}

export function loadFrames() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]').filter((f) => Array.isArray(f.runs)); } catch { return []; }
}

export function saveFrames(frames) {
  try { localStorage.setItem(KEY, JSON.stringify(frames)); } catch { /* full: keep in memory */ }
}

/* ---------- reading the rain around home ---------- */

const SECTORS = ['norte', 'noreste', 'este', 'sureste', 'sur', 'suroeste', 'oeste', 'noroeste'];
export function compass(dxKm, dyKmNorth) {
  const deg = (Math.atan2(dxKm, dyKmNorth) * 180 / Math.PI + 360) % 360;
  return SECTORS[Math.round(deg / 45) % 8];
}

function massCentre(levels, home, radiusPx) {
  let sx = 0, sy = 0, m = 0;
  const N = RADAR.size, r2 = radiusPx * radiusPx;
  for (let i = 0; i < levels.length; i++) {
    if (levels[i] < 2) continue;
    const x = i % N, y = (i / N) | 0, dx = x - home.x, dy = y - home.y;
    if (dx * dx + dy * dy > r2) continue;
    sx += x * levels[i]; sy += y * levels[i]; m += levels[i];
  }
  return m ? { x: sx / m, y: sy / m, m } : null;
}

/**
 * What the radar says about home: nearest rain (km and direction), whether it rains here,
 * where it comes from and whether it is heading this way (from the oldest and newest frames).
 */
export function radarSummary(frames, place) {
  if (!frames.length) return null;
  const home = project(place.lat, place.lon);
  const newest = solidRain(decodeLevels(frames[frames.length - 1].runs));
  const N = RADAR.size;
  let best = Infinity, bx = 0, by = 0;
  for (let i = 0; i < newest.length; i++) {
    if (newest[i] < 2) continue;
    const x = i % N, y = (i / N) | 0, d = Math.hypot(x - home.x, y - home.y);
    if (d < best) { best = d; bx = x; by = y; }
  }
  const nearestKm = Number.isFinite(best) ? best * RADAR.kmPerPx : null;
  const summary = {
    nearestKm: nearestKm == null ? null : Math.round(nearestKm),
    towards: nearestKm == null || nearestKm < 3 ? null : compass(bx - home.x, home.y - by),
    raining: nearestKm != null && nearestKm < 3,
    from: null,
    approaching: false,
    frames: frames.length,
  };
  const oldest = frames[0];
  if (frames.length >= 3 && frames[frames.length - 1].t - oldest.t >= 25 * 60000) {
    const radius = 150 / RADAR.kmPerPx;
    const a = massCentre(solidRain(decodeLevels(oldest.runs)), home, radius), b = massCentre(newest, home, radius);
    if (a && b) {
      const mx = (b.x - a.x) * RADAR.kmPerPx, myNorth = (a.y - b.y) * RADAR.kmPerPx;
      if (Math.hypot(mx, myNorth) >= 4) {
        summary.from = compass(-mx, -myNorth);
        const toHomeX = home.x - b.x, toHomeY = b.y - home.y; // km-ish, north up
        summary.approaching = !summary.raining && mx * toHomeX + myNorth * toHomeY > 0;
      }
    }
  }
  return summary;
}

/** Card wording from the summary. */
export function radarWords(s) {
  if (!s || s.nearestKm == null || s.nearestKm > 100) {
    return { big: 'Sin lluvia cerca', note: 'El radar no ve lluvia a menos de 100 km.' };
  }
  if (s.raining) {
    return { big: 'Está lloviendo', note: s.from ? `La lluvia viene del ${s.from}.` : 'Llueve sobre la zona.' };
  }
  const from = s.from ? `; viene del ${s.from}` : '';
  return {
    big: s.approaching ? 'Lluvia acercándose' : 'Lluvia cerca',
    note: `La más cercana, a ${s.nearestKm} km al ${s.towards}${from}.`,
  };
}

/** Show the card when the radar sees rain within 100 km, or the forecast has rain in the next 3 hours. */
export function radarRelevant(s, forecast, now) {
  if (s && s.nearestKm != null && s.nearestKm <= 100) return true;
  const end = now.getTime() + 3 * 3600000;
  return (forecast?.hourly ?? []).some((h) => h.time >= now - 3600000 && h.time <= end && (h.prob >= 40 || h.precip >= 0.2));
}

/* ---------- fetching ---------- */

/** Ask the Google script for the latest picture and turn it into a frame. Throws with the script's error code. */
export async function fetchRadarFrame(scriptUrl, now = Date.now()) {
  const res = await fetch(`${scriptUrl}?radar=${RADAR.code}`, { cache: 'no-store' });
  const j = await res.json();
  if (j.error) throw new Error(j.error);
  const blob = await (await fetch(j.imagen)).blob();
  const bmp = await createImageBitmap(blob);
  const c = document.createElement('canvas');
  c.width = bmp.width; c.height = bmp.height;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(bmp, 0, 0);
  const levels = solidRain(extractEchoes(g.getImageData(0, 0, bmp.width, Math.min(bmp.height, RADAR.size)).data, bmp.width));
  return { t: now, runs: encodeLevels(levels) };
}

/* ---------- drawing the card (browser only) ---------- */

// soft blues for light rain, warm colours for heavy rain (levels 1…11)
const COLORS = [null, [150, 205, 255, 0.28], [150, 205, 255, 0.45], [110, 175, 250, 0.55], [80, 150, 245, 0.62],
  [55, 115, 235, 0.7], [40, 90, 220, 0.78], [250, 205, 80, 0.85], [250, 170, 60, 0.88], [255, 110, 60, 0.9],
  [240, 60, 70, 0.92], [220, 60, 160, 0.92]];
export const VIEW = { homeX: 0.64, homeY: 0.6, kmPerCss: 0.8 };

/**
 * Paint the map (coast, home, rain loop) into a radar card and start the loop.
 * Returns a function that stops it.
 */
export function paintRadar(card, frames, place, coast, fmt = (t) => new Date(t).toTimeString().slice(0, 5)) {
  const canvas = card.querySelector('.radar-map'), svg = card.querySelector('.radar-coast');
  const W = Math.max(1, Math.round(card.clientWidth)), H = Math.max(1, Math.round(card.clientHeight));
  const home = project(place.lat, place.lon);
  const hx = W * VIEW.homeX, hy = H * VIEW.homeY, s = VIEW.kmPerCss / RADAR.kmPerPx;
  const toCard = (p) => [hx + (p.x - home.x) / s, hy + (p.y - home.y) / s];

  const path = coast.map((ring) => 'M' + ring.map(([lon, lat]) => toCard(project(lat, lon)).map((v) => v.toFixed(1)).join(' ')).join('L')).join('');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = `<path d="${path}"/><circle class="home-ring" cx="${hx}" cy="${hy}" r="9"/><circle class="home" cx="${hx}" cy="${hy}" r="3.6"/>`;

  canvas.width = W; canvas.height = H;
  const g = canvas.getContext('2d');
  const images = frames.map((f) => {
    const levels = solidRain(decodeLevels(f.runs)), img = g.createImageData(W, H), d = img.data, N = RADAR.size;
    for (let y = 0; y < H; y++) {
      const iy = Math.round(home.y + (y - hy) * s);
      if (iy < 0 || iy >= N) continue;
      for (let x = 0; x < W; x++) {
        const ix = Math.round(home.x + (x - hx) * s);
        if (ix < 0 || ix >= N) continue;
        const c = COLORS[levels[iy * N + ix]];
        if (!c) continue;
        const o = (y * W + x) * 4;
        d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = Math.round(c[3] * 255);
      }
    }
    return img;
  });

  const ticks = [...card.querySelectorAll('.radar-ticks i')], label = card.querySelector('.radar-time');
  let k = 0, hold = 0;
  const show = (i) => {
    g.putImageData(images[i], 0, 0);
    ticks.forEach((t, j) => t.classList.toggle('on', j === i));
    if (label) label.textContent = fmt(frames[i].t);
  };
  show(images.length - 1);
  if (images.length < 2) return () => {};
  const id = setInterval(() => {
    if (k === images.length - 1 && hold++ < 3) return; // rest on the latest picture
    hold = 0;
    k = (k + 1) % images.length;
    show(k);
  }, 500);
  return () => clearInterval(id);
}
