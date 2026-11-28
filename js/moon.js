const SYNODIC = 29.530588853; // days
const REF_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14); // 6 Jan 2000 18:14 UTC

const NAMES = [
  [1.0, 'Luna nueva'],
  [6.4, 'Luna creciente'],
  [8.4, 'Cuarto creciente'],
  [13.8, 'Gibosa creciente'],
  [15.8, 'Luna llena'],
  [21.1, 'Gibosa menguante'],
  [23.1, 'Cuarto menguante'],
  [28.5, 'Luna menguante'],
  [Infinity, 'Luna nueva'],
];

/** Mean-phase approximation, good to well under a day. */
export function moonPhase(date) {
  const days = (date.getTime() - REF_NEW_MOON) / 86400000;
  const age = ((days % SYNODIC) + SYNODIC) % SYNODIC;
  const fraction = age / SYNODIC;
  const illumination = (1 - Math.cos(2 * Math.PI * fraction)) / 2;
  const name = NAMES.find(([limit]) => age < limit)[1];
  return { age, fraction, illumination, name };
}

/** SVG path of the lit part of a moon of radius r centred at (r, r). Waxing lit on the right. */
export function moonLitPath(fraction, r = 20) {
  const waxing = fraction < 0.5;
  const k = Math.cos(2 * Math.PI * fraction); // 1 new, -1 full
  const rx = Math.abs(k) * r;
  const outerSweep = waxing ? 1 : 0;
  // terminator bulges toward the lit side when gibbous
  const innerSweep = (k > 0) === waxing ? 0 : 1;
  return `M ${r} 0 A ${r} ${r} 0 0 ${outerSweep} ${r} ${2 * r} A ${rx} ${r} 0 0 ${innerSweep} ${r} 0 Z`;
}
