// The days everybody knows (Nochevieja, Fallas, Pascua…): which one is today or close, for the top of Vistazo's board.
// Worked out here, not read from the calendar: Google's "Festivos en España" also brings the holidays of other regions.
const DAY = 86400000;
const midnight = (y, m, d) => new Date(y, m, d);

/** Easter Sunday (Gregorian calendar, Butcher's rule). */
export function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return midnight(y, Math.floor(n / 31) - 1, (n % 31) + 1);
}

// name, drawing, from how many days before it is worth counting; `xmas`: no counting when Navidad is off in Ajustes
const BIG = 7, SMALL = 3;
function ofYear(y) {
  const at = (m, d, name, art, lead = SMALL, more = {}) => ({ name, art, lead, date: midnight(y, m - 1, d), ...more });
  const E = easter(y), fromEaster = (n, name, art, lead = SMALL) => ({ name, art, lead, date: midnight(y, E.getMonth(), E.getDate() + n) });
  const mother = midnight(y, 4, 1 + ((7 - midnight(y, 4, 1).getDay()) % 7)); // the first Sunday of May
  return [
    at(1, 1, 'Año Nuevo', 'fireworks', 0), at(1, 6, 'Reyes', 'crown', BIG, { xmas: true }), at(1, 22, 'San Vicente Mártir', 'flags'), at(2, 14, 'San Valentín', 'heart'),
    at(3, 19, 'San José', 'fire', BIG, { long: 'Fallas, San José' }), fromEaster(-2, 'Viernes Santo', 'candle'), fromEaster(0, 'Domingo de Pascua', 'egg'), fromEaster(1, 'Lunes de Pascua', 'egg', 0), fromEaster(8, 'San Vicente Ferrer', 'flags'),
    at(5, 1, 'Día del Trabajo', 'flags'), { name: 'Día de la Madre', art: 'heart', lead: SMALL, date: mother }, at(6, 23, 'Noche de San Juan', 'fire'), at(6, 24, 'San Juan', 'fire', 0),
    at(8, 15, 'La Asunción', 'flags'), at(10, 9, 'Día de la Comunitat', 'flags'), at(10, 12, 'Fiesta Nacional', 'flags', 2), at(10, 31, 'Halloween', 'pumpkin'), at(11, 1, 'Todos los Santos', 'candle', 0),
    at(12, 6, 'Día de la Constitución', 'flags'), at(12, 8, 'La Inmaculada', 'flags', 1), at(12, 24, 'Nochebuena', 'tree', BIG, { xmas: true }), at(12, 25, 'Navidad', 'tree', 0), at(12, 31, 'Nochevieja', 'clock', BIG, { xmas: true }),
  ];
}

/** The one of today, else the closest worth counting: { name, art, date, days } or null. `count: false` leaves out the Christmas countdowns. */
export function feast(t, { count = true } = {}) {
  const today = midnight(t.getFullYear(), t.getMonth(), t.getDate());
  return [...ofYear(t.getFullYear()), ...ofYear(t.getFullYear() + 1)]
    .map((f) => ({ ...f, days: Math.round((f.date - today) / DAY) }))
    .filter((f) => f.days === 0 || (f.days > 0 && f.days <= f.lead && (count || !f.xmas)))
    .sort((a, b) => a.days - b.days)
    .map(({ name, long, art, date, days }) => ({ name: long ?? name, art, date, days }))[0] ?? null;
}

/* ---------- the drawings (still: the TV has enough with the boat) ---------- */

const GOLD = '#ffc94a', RED = '#ea6257', GREEN = '#4cbb5f', CREAM = '#fff4dc', LILAC = '#b79cf2', SKY = '#7cc8ff', LINE = '#0f1830';
const rays = (x, y, r1, r2, n, color, w = 3) => `<g stroke="${color}" stroke-width="${w}">${Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n - Math.PI / 2, c = Math.cos(a), s = Math.sin(a); return `<path d="M${(x + c * r1).toFixed(1)} ${(y + s * r1).toFixed(1)}L${(x + c * r2).toFixed(1)} ${(y + s * r2).toFixed(1)}"/>`; }).join('')}</g>`;
const star = (x, y, r, color = GOLD) => `<path fill="${color}" d="M${Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r * 0.45 : r; return `${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; }).join('L')}Z"/>`;
const dots = (list) => list.map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
const flag = (x, y, c) => `<path fill="${c}" d="M${x - 9} ${y}L${x + 9} ${y}L${x} ${y + 21}Z"/>`;
const ART = {
  // the clock of the Puerta del Sol at midnight, and the grapes
  clock: `${rays(97, 24, 6, 15, 10, RED)}${rays(20, 28, 5, 12, 10, SKY)}<circle cx="54" cy="62" r="39" fill="${CREAM}" stroke="${GOLD}" stroke-width="6"/>
    ${rays(54, 62, 29, 33, 12, '#8a7a5c', 2.6)}<path stroke="${LINE}" stroke-width="5" d="M54 62V39M54 62L49 44"/><circle cx="54" cy="62" r="4" fill="${LINE}"/>
    <path stroke="${GREEN}" stroke-width="4" d="M92 73Q92 66 99 63"/>${dots([[84, 80, 7.5, LILAC], [97, 79, 7.5, '#9f80e6'], [90, 90, 7.5, '#9f80e6'], [103, 90, 7.5, LILAC], [96, 101, 7.5, LILAC]])}`,
  fireworks: `${rays(42, 46, 10, 30, 14, GOLD, 4)}${rays(88, 34, 7, 20, 12, RED, 3.4)}${rays(84, 84, 8, 23, 12, SKY, 3.6)}${dots([[42, 46, 4, CREAM], [88, 34, 3, CREAM], [84, 84, 3, CREAM], [20, 88, 3, LILAC], [32, 98, 2.4, GOLD], [112, 60, 2.6, GREEN], [60, 14, 2.4, LILAC]])}`,
  tree: `<rect x="53" y="94" width="14" height="16" rx="2" fill="#a9713f"/><path fill="#3a9d57" d="M60 50L94 96H26Z"/><path fill="${GREEN}" d="M60 32L86 70H34Z"/><path fill="#63cc76" d="M60 17L78 46H42Z"/>
    ${star(60, 15, 11)}${dots([[52, 42, 3.6, RED], [68, 60, 3.8, GOLD], [48, 64, 3.8, SKY], [42, 86, 4, GOLD], [61, 82, 4, RED], [79, 87, 4, LILAC]])}`,
  crown: `${star(60, 17, 11)}<path fill="${GOLD}" d="M20 44L40 64L60 36L80 64L100 44L92 92H28Z"/><rect x="27" y="90" width="66" height="13" rx="4" fill="#f0a92e"/>
    ${dots([[20, 42, 5.5, RED], [60, 35, 5.5, SKY], [100, 42, 5.5, GREEN], [43, 96.5, 3.6, RED], [60, 96.5, 3.6, CREAM], [77, 96.5, 3.6, SKY]])}<path fill="${LILAC}" d="M60 68L68 78L60 88L52 78Z"/>`,
  heart: `<path fill="${RED}" d="M60 102Q14 70 14 43Q14 20 36 20Q52 20 60 36Q68 20 84 20Q106 20 106 43Q106 70 60 102Z"/><path stroke="#ffb8b0" stroke-width="6" d="M28 44Q28 33 38 32"/>`,
  fire: `<path stroke="#a9713f" stroke-width="10" d="M32 103L88 91M32 91L88 103"/><path fill="${RED}" d="M60 92Q26 92 26 62Q26 46 40 36Q41 48 48 50Q46 26 66 10Q66 30 80 40Q94 50 94 66Q94 92 60 92Z"/>
    <path fill="#f59a3c" d="M61 92Q38 92 38 70Q38 60 47 54Q50 62 56 61Q54 46 66 36Q68 48 76 56Q83 63 83 71Q83 92 61 92Z"/><path fill="#ffe08a" d="M61 92Q48 92 48 79Q48 71 60 60Q73 71 73 80Q73 92 61 92Z"/>`,
  candle: `<circle cx="60" cy="32" r="27" fill="${GOLD}" opacity=".18"/><path fill="${GOLD}" d="M60 10Q74 28 71 37Q68 47 60 47Q52 47 49 37Q46 28 60 10Z"/><path fill="${CREAM}" d="M60 27Q66 36 64 40Q62 44 60 44Q58 44 56 40Q54 36 60 27Z"/>
    <path stroke="${CREAM}" stroke-width="3" d="M60 45V55"/><rect x="44" y="54" width="32" height="47" rx="5" fill="${CREAM}"/><path fill="#e3d3ae" d="M44 66Q52 74 52 60Q60 72 62 59Q70 68 76 60V56Q76 54 71 54H49Q44 54 44 59Z"/><path stroke="${GOLD}" stroke-width="7" d="M30 104H90"/>`,
  egg: `<path fill="${SKY}" d="M60 12Q96 48 96 74Q96 106 60 106Q24 106 24 74Q24 48 60 12Z"/><path stroke="${GOLD}" stroke-width="7" d="M30 56L42 47L54 56L66 47L78 56L90 48"/><path stroke="${RED}" stroke-width="7" d="M27 88Q43 98 60 90Q77 82 93 90"/>${dots([[38, 72, 5, CREAM], [60, 72, 5, CREAM], [82, 72, 5, CREAM]])}`,
  pumpkin: `<path stroke="${GREEN}" stroke-width="8" d="M60 34Q60 20 70 15"/><ellipse cx="36" cy="68" rx="24" ry="32" fill="#e07a22"/><ellipse cx="84" cy="68" rx="24" ry="32" fill="#e07a22"/><ellipse cx="60" cy="68" rx="27" ry="35" fill="#f59a3c"/>
    <path fill="${LINE}" d="M34 62L43 48L52 62ZM68 62L77 48L86 62ZM30 75Q60 90 90 75Q84 95 60 95Q36 95 30 75Z"/><path fill="#f59a3c" d="M52 81H60V89H52ZM66 87H73V95H66Z"/>`,
  flags: `<path stroke="${CREAM}" stroke-width="3" d="M8 26Q60 58 112 26M8 66Q60 98 112 66"/>${flag(24, 34, RED)}${flag(48, 41, GOLD)}${flag(72, 41, SKY)}${flag(96, 34, GREEN)}${flag(24, 74, SKY)}${flag(48, 81, GREEN)}${flag(72, 81, RED)}${flag(96, 74, GOLD)}`,
  cake: `<path fill="${CREAM}" d="M20 72Q20 60 32 60H88Q100 60 100 72V100H20Z"/><path fill="${RED}" d="M20 72Q20 60 32 60H88Q100 60 100 72V76Q92 86 84 76Q76 86 68 76Q60 86 52 76Q44 86 36 76Q28 86 20 76Z"/><path stroke="${GOLD}" stroke-width="7" d="M12 103H108"/>
    <path stroke="${SKY}" stroke-width="7" d="M38 58V42"/><path stroke="${LILAC}" stroke-width="7" d="M60 58V38"/><path stroke="${GREEN}" stroke-width="7" d="M82 58V42"/>
    <g fill="${GOLD}"><path d="M38 18Q46 30 38 36Q30 30 38 18Z"/><path d="M60 13Q68 26 60 32Q52 26 60 13Z"/><path d="M82 18Q90 30 82 36Q74 30 82 18Z"/></g>`,
};
/** The drawing by its name, as inline SVG (120 × 120). */
export const feastArt = (name) => `<svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">${ART[name] ?? ART.flags}</svg>`;
