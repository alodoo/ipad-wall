// Sky colours that follow the real sun at the chosen location.
const C = {
  night:   ['#0c1830', '#1a2c4e'],
  predawn: ['#1f2f5c', '#5a5f8e'],
  dawn:    ['#3d5a8c', '#e8a27c'],
  day:     ['#3f7fb8', '#a8cfe8'],
  golden:  ['#4a6fa0', '#f0b36a'],
  sunset:  ['#3b4a80', '#ee8a5b'],
  dusk:    ['#26295a', '#b5607a'],
};

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (rgb) => '#' + rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => toHex(hex(a).map((v, i) => v + (hex(b)[i] - v) * t));

function fallbackSun(now) {
  const sr = new Date(now); sr.setHours(7, 30, 0, 0);
  const ss = new Date(now); ss.setHours(18, 30, 0, 0);
  return [sr, ss];
}

export function skyColors(now, sunrise, sunset) {
  if (!sunrise || !sunset) [sunrise, sunset] = fallbackSun(now);
  const m = 60000;
  const t = now.getTime(), r = sunrise.getTime(), s = sunset.getTime();
  const stops = [
    [r - 90 * m, C.night],
    [r - 30 * m, C.predawn],
    [r, C.dawn],
    [r + 60 * m, C.day],
    [s - 90 * m, C.day],
    [s - 25 * m, C.golden],
    [s, C.sunset],
    [s + 30 * m, C.dusk],
    [s + 80 * m, C.night],
  ];
  if (t <= stops[0][0] || t >= stops[stops.length - 1][0]) return { top: C.night[0], bottom: C.night[1] };
  for (let i = 0; i < stops.length - 1; i++) {
    const [t0, c0] = stops[i], [t1, c1] = stops[i + 1];
    if (t >= t0 && t <= t1) {
      const k = t1 === t0 ? 0 : (t - t0) / (t1 - t0);
      return { top: mix(c0[0], c1[0], k), bottom: mix(c0[1], c1[1], k) };
    }
  }
  return { top: C.night[0], bottom: C.night[1] };
}

/** 0 at sunrise, 1 at sunset; outside 0–1 at night; null if data is missing. */
export function sunProgress(now, sunrise, sunset) {
  if (!sunrise || !sunset) return null;
  return (now - sunrise) / (sunset - sunrise);
}
