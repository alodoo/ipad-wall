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
