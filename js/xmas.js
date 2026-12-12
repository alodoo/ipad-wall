// Navidad en la pared (Vistazo), del 6 de diciembre al 6 de enero, sola cada año:
// Papá Noel en trineo cruza el cielo (hasta Navidad) y luego los Reyes Magos en camello siguiendo la estrella;
// nieve suave de noche; lucecitas en el barco; una cuenta atrás junto a la fecha; una estrella en la línea del día de
// Nochebuena y las campanadas en la de Nochevieja; fuegos artificiales a las 00:00 del 1 de enero.
// Se apaga en Ajustes › Navidad (ipad-wall:navidad = 'off').

export const XMAS_KEY = 'ipad-wall:navidad';
export function xmasOn() {
  try { return localStorage.getItem(XMAS_KEY) !== 'off'; } catch { return true; }
}

/** The season at t: { kind: 'santa' (6–25 Dec) | 'reyes' (26 Dec – 6 Jan) } or null. */
export function season(t) {
  const m = t.getMonth(), d = t.getDate();
  if (m === 11 && d >= 6) return { kind: d <= 25 ? 'santa' : 'reyes' };
  if (m === 0 && d <= 6) return { kind: 'reyes' };
  return null;
}

const DAY = 86400000;
const daysTo = (t, month, date) => {
  const a = new Date(t); a.setHours(0, 0, 0, 0);
  let b = new Date(a.getFullYear(), month, date);
  if (b < a) b = new Date(a.getFullYear() + 1, month, date);
  return Math.round((b - a) / DAY);
};
const days = (n) => (n === 1 ? '1 día' : `${n} días`);

/** The little sign by the date: { icon, text } or null. */
export function countdown(t) {
  if (!season(t)) return null;
  const m = t.getMonth(), d = t.getDate();
  // text, and a shorter one for when the date's line is full (the icon says what it counts to)
  if (m === 11 && d <= 22) { const n = days(daysTo(t, 11, 24)); return { icon: 'christmas-tree', text: `${n} para Nochebuena`, short: n }; }
  if (m === 11 && d === 23) return { icon: 'christmas-tree', text: 'Mañana es Nochebuena', short: 'Mañana' };
  if (m === 11 && d === 24) return { icon: 'star', text: 'Hoy es Nochebuena', short: 'Nochebuena' };
  if (m === 11 && d === 25) return { icon: 'christmas-tree', text: '¡Feliz Navidad!', short: '¡Feliz Navidad!' };
  if (m === 11 && d <= 29) { const n = days(daysTo(t, 11, 31)); return { icon: 'sparkles', text: `${n} para Nochevieja`, short: n }; }
  if (m === 11 && d === 30) return { icon: 'sparkles', text: 'Mañana es Nochevieja', short: 'Mañana' };
  if (m === 11 && d === 31) {
    if (t.getHours() < 23) return { icon: 'sparkles', text: 'Hoy es Nochevieja', short: 'Nochevieja' };
    const min = 60 - t.getMinutes();
    return { icon: 'sparkles', text: `Campanadas en ${min} min`, short: `${min} min` };
  }
  if (m === 0 && d === 1) return { icon: 'sparkles', text: `¡Feliz ${t.getFullYear()}!`, short: `¡Feliz ${t.getFullYear()}!` };
  if (m === 0 && d <= 4) { const n = days(daysTo(t, 0, 6)); return { icon: 'star', text: `${n} para Reyes`, short: n }; }
  if (m === 0 && d === 5) return { icon: 'star', text: 'Mañana es Reyes', short: 'Mañana' };
  return { icon: 'gift', text: '¡Feliz día de Reyes!', short: '¡Feliz Reyes!' };
}

/** Until when the day line keeps today although no event is left (it moves on to tomorrow after 19:00 otherwise). */
export function holdToday(t) {
  const f = festMark(t);
  if (!f) return null;
  const at = new Date(t); at.setHours(0, 0, 0, 0);
  return new Date(at.getTime() + f.hour * 3600000);
}

/** A flight starts at this minute: at :15 and :45 (on Nochebuena every 10 minutes, at :05, :15, …). */
export function flightMinute(t) {
  if (!season(t)) return false;
  const nochebuena = t.getMonth() === 11 && t.getDate() === 24;
  return nochebuena ? t.getMinutes() % 10 === 5 : t.getMinutes() % 30 === 15;
}

/** New Year's Eve: the wall stays awake from 23:00 to 00:30 for the countdown and the fireworks. */
export function staysAwake(t) {
  const m = t.getMonth(), d = t.getDate(), h = t.getHours();
  return (m === 11 && d === 31 && h >= 23) || (m === 0 && d === 1 && h === 0 && t.getMinutes() < 30);
}

/** Fireworks: the first five minutes of the year. */
export const fireworksNow = (t) => t.getMonth() === 0 && t.getDate() === 1 && t.getHours() === 0 && t.getMinutes() < 5;

/** A mark on the day line: Nochebuena at 21:00, the campanadas at midnight. */
export function festMark(day) {
  const m = day.getMonth(), d = day.getDate();
  if (m === 11 && d === 24) return { hour: 21, icon: 'star', label: 'Nochebuena' };
  if (m === 11 && d === 31) return { hour: 24, icon: 'sparkles', label: 'Campanadas' };
  return null;
}

/* ---------- the drawings (line art like the boat: strokes in the board's ink, a few colours) ---------- */

const RED = '#d63a32', BROWN = '#9a6b45', TAN = '#c9a36b', GOLD = '#e8b33a', SKIN = '#f1c7a1', WHITE = '#fffdf8';

// a reindeer facing right, its body centred on (0, 0); two sets of legs take turns (a gallop)
const reindeer = (x, y, i) => `<g class="xm-rd" transform="translate(${x} ${y})"><g class="xm-bob" style="animation-delay:${(-i * 0.21).toFixed(2)}s">
  <path class="xm-legs a" d="M10 4L18 10M7 5L13 13M-12 4L-21 8M-9 5L-16 12"/>
  <path class="xm-legs b" d="M10 4L12 11L16 11M7 5L7 12L11 13M-12 4L-13 11L-17 12M-9 5L-8 12L-12 13"/>
  <path d="M-16 -3L-20 -6" />
  <path fill="${BROWN}" d="M-16 0Q-17 -7 -8 -8L8 -8Q15 -8 15 -2Q15 4 8 5L-9 5Q-16 5 -16 0Z"/>
  <path fill="${BROWN}" d="M8 -7L13 -17L18 -15L14 -3Z"/>
  <path fill="${BROWN}" d="M13 -19Q14 -23 19 -22L25 -19Q27 -17 24 -16L18 -15Q13 -15 13 -19Z"/>
  <circle cx="19" cy="-19.3" r="0.9" fill="currentColor" stroke="none"/>
  <path d="M15 -21L11 -23M15 -22Q13 -29 8 -31M13.5 -26.5Q10.5 -25.5 9 -27M18 -22Q19 -29 23 -32M19 -27Q22 -27 24 -25.5"/>
  <path stroke="${RED}" stroke-width="2.2" d="M11 -10L14 -2"/>
</g></g>`;

/** Papá Noel en su trineo con tres renos, volando hacia la derecha (300 × 80). */
export function sleighArt() {
  const dust = [[10, 46, 1.6], [22, 54, 1.2], [31, 42, 1.9], [16, 34, 1.1], [38, 56, 1.3], [4, 58, 1]]
    .map(([x, y, r], i) => `<circle class="xm-dust" cx="${x}" cy="${y}" r="${r}" style="animation-delay:${(-i * 0.35).toFixed(2)}s"/>`).join('');
  return `<svg class="xm-art" viewBox="0 0 300 80" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <g fill="${GOLD}" stroke="none">${dust}</g>
    <path stroke="${GOLD}" stroke-width="1" d="M93 32Q125 36 150 34M168 34Q182 36 200 34M218 34Q232 36 250 34"/>
    <path fill="${TAN}" d="M47 35Q41 23 51 19Q60 16 62 27Q63 35 56 36Z"/><path d="M51 20L53 16M53 19L57 17"/>
    <path fill="${RED}" d="M64 46Q62 32 72 30Q82 30 84 40L86 46Z"/>
    <path stroke="${RED}" stroke-width="4" d="M80 37Q88 37 92 32"/><circle cx="93" cy="31" r="2.2" fill="currentColor" stroke="none"/>
    <circle cx="75" cy="24.5" r="6" fill="${SKIN}"/>
    <path fill="${WHITE}" d="M69 25Q70 35 75 36Q80 35 81 25Q75 29.5 69 25Z"/>
    <path fill="${RED}" d="M69 21L81 21Q84 15 78.5 12Q71 11 69 21Z"/><path stroke="${RED}" stroke-width="2.4" d="M79 12.5Q87 13 89.5 20"/>
    <circle cx="90" cy="21.5" r="2.3" fill="${WHITE}"/><path stroke="${WHITE}" stroke-width="3.2" d="M68.5 21.5H81.5"/>
    <path fill="${RED}" d="M46 57L44 36Q44 32 49 33L57 35L59 46L98 46Q104 46 106 40Q111 41 109 48Q107 57 98 57Z"/>
    <path stroke="${GOLD}" stroke-width="1.4" d="M50 52H101"/>
    <path d="M54 57V64M92 57V64M41 59Q38 64 44 64H104Q114 64 112 55Q111 49 106 51"/>
    ${reindeer(150, 40, 0)}${reindeer(200, 39, 1)}${reindeer(250, 38, 2)}
  </svg>`;
}

// a camel facing right (a dromedary), its body centred on (0, 0), with a king on its hump
const camel = (x, y, i, cape, skin, beard) => `<g transform="translate(${x} ${y})"><g class="xm-bob slow" style="animation-delay:${(-i * 0.3).toFixed(2)}s">
  <path class="xm-legs a slow" d="M-16 3L-19 26M-10 3L-8 26M8 3L5 26M14 3L18 26"/>
  <path class="xm-legs b slow" d="M-16 3L-13 26M-10 3L-14 26M8 3L11 26M14 3L10 26"/>
  <path d="M-24 -2Q-28 2 -26 9"/>
  <path fill="${TAN}" d="M-24 -2Q-22 -12 -12 -14Q-4 -26 6 -14Q12 -10 16 -12Q18 -22 22 -28Q25 -32 30 -30L35 -27Q36 -25 33 -25L29 -25Q26 -18 24 -8Q22 4 10 4L-18 4Q-24 4 -24 -2Z"/>
  <circle cx="29" cy="-28.5" r="0.9" fill="currentColor" stroke="none"/>
  <path fill="${cape}" stroke-width="1.2" d="M-14 -12Q-4 -24 6 -12Z"/>
  <path fill="${cape}" d="M-11 -16Q-10 -33 -3 -33Q4 -33 5 -16Z"/>
  <rect x="5" y="-27" width="6" height="6" rx="1" fill="${GOLD}"/>
  <circle cx="-3" cy="-37.5" r="4.6" fill="${skin}"/>
  ${beard ? `<path fill="${WHITE}" d="M-7 -37Q-3 -29.5 1 -37Q-3 -34.5 -7 -37Z"/>` : ''}
  <path fill="${GOLD}" stroke-width="1.1" d="M-7.5 -41L-7.5 -46.5L-5.2 -43.5L-3 -47.5L-0.8 -43.5L1.5 -46.5L1.5 -41Z"/>
</g></g>`;

/** Los tres Reyes Magos en camello siguiendo la estrella, hacia la derecha (330 × 90). */
export function camelsArt() {
  const dust = [[262, 22, 1.4], [252, 28, 1.1], [270, 30, 1], [244, 20, 0.9], [280, 25, 1.2]]
    .map(([x, y, r], i) => `<circle class="xm-dust" cx="${x}" cy="${y}" r="${r}" style="animation-delay:${(-i * 0.4).toFixed(2)}s"/>`).join('');
  return `<svg class="xm-art" viewBox="0 0 330 90" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <g fill="${GOLD}" stroke="none">${dust}</g>
    <g class="xm-star"><path fill="${GOLD}" stroke="${GOLD}" stroke-width="1" d="M308 9L310.6 15.6L317.6 15.8L312.1 20.1L314.1 26.9L308 23L301.9 26.9L303.9 20.1L298.4 15.8L305.4 15.6Z"/>
      <path stroke="${GOLD}" stroke-width="1.2" d="M308 2V5M320 18H323M293 18H296M318 7L316 9M298 7L300 9"/></g>
    ${camel(52, 58, 0, '#c0392b', SKIN, true)}${camel(135, 57, 1, '#2f8f5b', '#e6b08a', false)}${camel(218, 58, 2, '#7b4bb0', '#7b4f35', false)}
  </svg>`;
}

/** Snow for the night: n flakes, the same every time (no randomness), each with its own size, speed and drift. */
export function snowHtml(n = 28) {
  let s = 7;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  return Array.from({ length: n }, () => {
    const size = (2 + rnd() * 3.2).toFixed(1), dur = (14 + rnd() * 14).toFixed(1);
    return `<i style="left:${(rnd() * 100).toFixed(1)}%;--s:${size}px;--dx:${Math.round(rnd() * 80 - 40)}px;animation-duration:${dur}s;animation-delay:${(-rnd() * Number(dur)).toFixed(1)}s"></i>`;
  }).join('');
}

/** Fireworks for New Year: bursts of rays in a few colours, all over the top half. */
export function fireworksHtml() {
  const spots = [[18, 22, '#f2c14e', 0], [72, 16, '#ff6b6b', 0.6], [45, 30, '#7fd1ff', 1.2], [85, 38, '#9ee37d', 1.8], [30, 12, '#ffffff', 2.4], [60, 40, '#d58cff', 3.0]];
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6, c = Math.cos(a), s = Math.sin(a);
    return `<path d="M${(c * 10).toFixed(1)} ${(s * 10).toFixed(1)}L${(c * 30).toFixed(1)} ${(s * 30).toFixed(1)}"/><circle cx="${(c * 34).toFixed(1)}" cy="${(s * 34).toFixed(1)}" r="2"/>`;
  }).join('');
  return spots.map(([x, y, c, d]) => `<svg class="xm-burst" viewBox="-40 -40 80 80" style="left:${x}%;top:${y}%;color:${c};animation-delay:${d}s" aria-hidden="true"
    fill="currentColor" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">${rays}</svg>`).join('');
}
