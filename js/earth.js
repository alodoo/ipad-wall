// Pure helpers for the night globe: where the sun is, how a swipe reads, which view comes next.

const RAD = Math.PI / 180;

/** Point on Earth with the sun overhead, in degrees (NOAA approximation, good to a fraction of a degree). */
export function sunPosition(date) {
  const year = date.getUTCFullYear();
  const doy = Math.floor((date - Date.UTC(year, 0, 1)) / 864e5) + 1;
  const hours = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
  const g = (2 * Math.PI / 365) * (doy - 1 + (hours - 12) / 24);
  const eqt = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g)
    - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g)
    + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  let lon = -15 * (hours - 12 + eqt / 60);
  lon = ((lon + 540) % 360) - 180;
  return { lat: dec / RAD, lon };
}

/** Signed degrees to turn from `from` to `to` the short way, in (-180, 180]. */
export function shortestDelta(from, to) {
  let d = (((to - from) % 360) + 360) % 360;
  if (d > 180) d -= 360;
  return d;
}

/** 'left' | 'right' | 'up' | 'down' for a clear swipe (dx > 0 is to the right), else null. */
export function swipeKind(dx, dy, min = 60) {
  const ax = Math.abs(dx), ay = Math.abs(dy);
  if (ax >= min && ax > ay * 1.4) return dx > 0 ? 'right' : 'left';
  if (ay >= min && ay > ax * 1.4) return dy > 0 ? 'down' : 'up';
  return null;
}

/** Night view after a swipe: right grows the clock, left brings the globe back, up/down unlock. */
export function nextNightView(view, kind, { globe = true } = {}) {
  let next = globe ? view : 'clock';
  if (kind === 'right' && next === 'globe') next = 'clock';
  else if (kind === 'left' && next === 'clock' && globe) next = 'globe';
  return { view: next, unlock: kind === 'up' || kind === 'down' };
}

/** Where the globe looks when at rest: the place's longitude, a little south so the place sits above the middle. */
export function homeView(place) {
  return { lat: Math.max(-60, Math.min(60, place.lat - 10)), lon: place.lon };
}

export function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/* ---------- free turning: the globe as a ball under the finger ---------- */
// The view is a basis {E, N, C}: world directions of the screen's right, up and out-of-screen axes.

const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm3 = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const unit3 = (latDeg, lonDeg) => {
  const la = latDeg * RAD, lo = lonDeg * RAD;
  return [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)];
};

/** Rodrigues: v turned by `angle` radians around the unit axis k. */
function turn(v, k, angle) {
  const c = Math.cos(angle), s = Math.sin(angle), kv = cross3(k, v), d = dot3(k, v) * (1 - c);
  return [v[0] * c + kv[0] * s + k[0] * d, v[1] * c + kv[1] * s + k[1] * d, v[2] * c + kv[2] * s + k[2] * d];
}

/** Keep the basis square and right-handed (E × N = C) after many small turns. */
export function tidyBasis({ E, C }) {
  const c = norm3(C);
  const e = norm3([E[0] - c[0] * dot3(c, E), E[1] - c[1] * dot3(c, E), E[2] - c[2] * dot3(c, E)]);
  return { E: e, N: cross3(c, e), C: c };
}

/** North-up view centred on lat/lon. */
export function basisAt(latDeg, lonDeg) {
  const C = unit3(latDeg, lonDeg);
  const E = [-Math.sin(lonDeg * RAD), Math.cos(lonDeg * RAD), 0];
  return { E, N: cross3(C, E), C };
}

/**
 * The globe after the finger moves dx, dy CSS pixels (y down) on a globe of radius R pixels:
 * the point under the finger follows it, in any direction.
 */
export function dragBasis(b, dx, dy, R) {
  const len = Math.hypot(dx, dy);
  if (!len || !R) return b;
  const angle = len / R;
  const K = norm3([(dy / len) * b.E[0] + (dx / len) * b.N[0], (dy / len) * b.E[1] + (dx / len) * b.N[1], (dy / len) * b.E[2] + (dx / len) * b.N[2]]);
  return tidyBasis({ E: turn(b.E, K, -angle), N: turn(b.N, K, -angle), C: turn(b.C, K, -angle) });
}

/** Where the centre of the view is, in degrees. */
export function basisCentre(b) {
  return { lat: Math.asin(Math.max(-1, Math.min(1, b.C[2]))) / RAD, lon: Math.atan2(b.C[1], b.C[0]) / RAD };
}

/** Quaternion [w, x, y, z] of the rotation whose columns are E, N, C. */
export function basisToQuat({ E, N, C }) {
  const m00 = E[0], m10 = E[1], m20 = E[2], m01 = N[0], m11 = N[1], m21 = N[2], m02 = C[0], m12 = C[1], m22 = C[2];
  const tr = m00 + m11 + m22;
  let q;
  if (tr > 0) { const s = Math.sqrt(tr + 1) * 2; q = [0.25 * s, (m21 - m12) / s, (m02 - m20) / s, (m10 - m01) / s]; }
  else if (m00 > m11 && m00 > m22) { const s = Math.sqrt(1 + m00 - m11 - m22) * 2; q = [(m21 - m12) / s, 0.25 * s, (m01 + m10) / s, (m02 + m20) / s]; }
  else if (m11 > m22) { const s = Math.sqrt(1 + m11 - m00 - m22) * 2; q = [(m02 - m20) / s, (m01 + m10) / s, 0.25 * s, (m12 + m21) / s]; }
  else { const s = Math.sqrt(1 + m22 - m00 - m11) * 2; q = [(m10 - m01) / s, (m02 + m20) / s, (m12 + m21) / s, 0.25 * s]; }
  const l = Math.hypot(...q);
  return q.map((x) => x / l);
}

export function quatToBasis([w, x, y, z]) {
  return {
    E: [1 - 2 * (y * y + z * z), 2 * (x * y + w * z), 2 * (x * z - w * y)],
    N: [2 * (x * y - w * z), 1 - 2 * (x * x + z * z), 2 * (y * z + w * x)],
    C: [2 * (x * z + w * y), 2 * (y * z - w * x), 1 - 2 * (x * x + y * y)],
  };
}

/** Spherical interpolation, the short way round. */
export function slerp(a, b, t) {
  let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  const bb = d < 0 ? b.map((v) => -v) : b;
  d = Math.abs(d);
  if (d > 0.9995) {
    const q = a.map((v, i) => v + (bb[i] - v) * t);
    const l = Math.hypot(...q);
    return q.map((v) => v / l);
  }
  const th = Math.acos(d), s = Math.sin(th);
  return a.map((v, i) => (Math.sin((1 - t) * th) * v + Math.sin(t * th) * bb[i]) / s);
}

/** Degrees between two views. */
export function basisAngle(a, b) {
  const qa = basisToQuat(a), qb = basisToQuat(b);
  const d = Math.min(1, Math.abs(qa[0] * qb[0] + qa[1] * qb[1] + qa[2] * qb[2] + qa[3] * qb[3]));
  return (2 * Math.acos(d)) / RAD;
}

/** Finger speed (px/ms) from recent moves [{t, dx, dy}], only if the finger was still moving at `now`. */
export function flingVelocity(samples, now, window = 90, max = 3.2) {
  const last = samples[samples.length - 1];
  if (!last || samples.length < 2 || now - last.t > 120) return { vx: 0, vy: 0 }; // the finger had stopped
  let recent = samples.filter((s) => now - s.t <= window);
  if (recent.length < 2) recent = samples.slice(-2); // slow frames: the last two moves still tell the speed
  if (recent[recent.length - 1].t - recent[0].t > 250) return { vx: 0, vy: 0 };
  const span = Math.max(8, recent[recent.length - 1].t - recent[0].t);
  let vx = recent.slice(1).reduce((a, s) => a + s.dx, 0) / span;
  let vy = recent.slice(1).reduce((a, s) => a + s.dy, 0) / span;
  const sp = Math.hypot(vx, vy);
  if (sp > max) { vx *= max / sp; vy *= max / sp; }
  return { vx, vy };
}

/** Two fingers twisting by `angle` radians (clockwise on screen, CSS y down): the globe turns with them. */
export function twistBasis(b, angle) {
  if (!angle) return b;
  return tidyBasis({ E: turn(b.E, b.C, angle), N: turn(b.N, b.C, angle), C: b.C });
}

/** How far north is from straight up on screen, degrees clockwise. */
export function basisRoll(b) {
  const z = [0, 0, 1], k = dot3(b.C, z);
  const n = [z[0] - b.C[0] * k, z[1] - b.C[1] * k, z[2] - b.C[2] * k];
  if (Math.hypot(...n) < 1e-9) return 0; // looking straight down a pole
  return Math.atan2(dot3(n, b.E), dot3(n, b.N)) / RAD;
}

/** Signed change between two finger angles, the short way (radians). */
export function angleStep(from, to) {
  let d = to - from;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  return d;
}
