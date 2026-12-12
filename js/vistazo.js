// Pure helpers for the "Vistazo" test layout (?layout=v5): which icon an event gets, where the events sit on the
// day line, the weather columns every 2 hours, and the light tints of a calendar colour. No DOM here.

const H = 3600000;
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const plain = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

// first match wins: the more specific words go first
const EVENT_ICONS = [
  [/dentist|dental|ortodon/, 'dental'],
  [/medic|doctor|hospital|clinica|analisis|fisio|pediatra|urgencias|vacuna/, 'stethoscope'],
  [/natacion|piscina|nadar/, 'swimming'],
  [/padel|tenis/, 'ball-tennis'],
  [/gym|gimnasio|entreno|crossfit|pesas/, 'barbell'],
  [/correr|running|carrera|maraton|yoga|pilates/, 'run'],
  [/cumple/, 'cake'],
  [/regalo|navidad|reyes/, 'gift'],
  [/vuelo|aeropuerto|avion/, 'plane'],
  [/\btren\b|\bave\b|renfe/, 'train'],
  [/barco|regata|\bvela\b|navegar|rcnv|nautico|amarre/, 'sailboat'],
  [/cena|comida|almuerzo|desayuno|brunch|restaurante|vermu|tapas/, 'tools-kitchen-2'],
  [/llamada|\bcall\b|telefono/, 'phone'],
  [/reunion|meet|zoom|teams|entrevista|equipo/, 'users'],
  [/cine|pelicula/, 'movie'],
  [/teatro|concierto|entradas|partido|museo/, 'ticket'],
  [/colegio|\bcole\b|clase|examen|curso|tutoria/, 'school'],
  [/pelu|barber/, 'scissors'],
  [/compra|super|mercadona/, 'shopping-cart'],
  [/trabajo|oficina|cliente|demo/, 'briefcase'],
];

/** A Tabler icon name for the event's title, or null (the circle then shows the title's first letter). */
export function eventIcon(title) {
  const s = plain(title);
  return EVENT_ICONS.find(([re]) => re.test(s))?.[1] ?? null;
}

/** The picture at the right end of the action line (the left one says what kind of line it is), or null. */
export function actionEnd(action, nextTitle = null) {
  if (!action) return null;
  const s = plain(action.text);
  switch (action.kind) {
    case 'power': return 'wash-machine';
    case 'sea': return 'sailboat';
    case 'go': return eventIcon(nextTitle) ?? (action.icon === 'umbrella' ? 'car' : null);
    case 'reminder':
      return /basura|reciclar|contenedor/.test(s) ? 'trash' : /compra|super|mercadona/.test(s) ? 'shopping-cart'
        : /llama|telefon/.test(s) ? 'phone' : eventIcon(action.text);
    case 'warning':
      return /viento/.test(s) ? 'wind' : /lluvia|tormenta|precipitac/.test(s) ? 'cloud-rain' : /costero|oleaje|mar\b/.test(s) ? 'ripple'
        : /nieve|nevada/.test(s) ? 'snowflake' : /temperatura|calor|frio/.test(s) ? 'temperature' : null;
    default: return null;
  }
}

/** "#E67C73" → { fill, edge, ink }: a pale fill, the colour itself and a dark version for the icon. */
export function tint(hex, dark = false) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex ?? '').trim());
  const [r, g, b] = m ? [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16)) : [128, 128, 128];
  const mix = (c, to, k) => Math.round(c + (to - c) * k);
  const rgb = (a) => `rgb(${a.join(', ')})`;
  return dark
    ? { fill: rgb([r, g, b].map((c) => mix(c, 24, 0.72))), edge: rgb([r, g, b]), ink: rgb([r, g, b].map((c) => mix(c, 255, 0.45))) }
    : { fill: rgb([r, g, b].map((c) => mix(c, 255, 0.82))), edge: rgb([r, g, b]), ink: rgb([r, g, b].map((c) => mix(c, 0, 0.45))) };
}

/**
 * The day as a line: today, or tomorrow once today has nothing left after 19:00. From 7 h (earlier if something starts
 * earlier, or the sun rises earlier) to 23 h (later if something ends later). Events closer than `gap` (a share of the
 * line) become one stop. With the forecast's `daily`, the day's sunrise and sunset come along, placed on the line.
 * → { which: 'hoy' | 'mañana', day, from, to, now (0–1 or null), allDay: [events], stops: [{ at, events, past }],
 *     sun: { rise: { time, at }, set: { time, at } } | null }
 */
export function dayLine(events, t, gap = 0.06, daily = null, holdUntil = null) {
  const tomorrow = new Date(t); tomorrow.setDate(tomorrow.getDate() + 1);
  const timed = (d) => events.filter((e) => !e.allDay && sameDay(e.start, d)).sort((a, b) => a.start - b.start);
  const left = timed(t).filter((e) => e.end > t);
  // holdUntil: something still to come today that is not an event (Nochebuena at 21:00, the campanadas at midnight)
  const which = !left.length && t.getHours() >= 19 && !(holdUntil && t < holdUntil) ? 'mañana' : 'hoy';
  const day = which === 'hoy' ? t : tomorrow;
  const list = timed(day);
  const ymd = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
  const allDay = events.filter((e) => e.allDay && e.day === ymd);
  const at = (h) => { const d = new Date(day); d.setHours(0, 0, 0, 0); return new Date(d.getTime() + h * H); };
  const sunDay = daily?.find((x) => sameDay(x.date, day));
  const rise = sunDay?.sunrise && sameDay(sunDay.sunrise, day) ? sunDay.sunrise : null;
  const set = sunDay?.sunset && sameDay(sunDay.sunset, day) ? sunDay.sunset : null;
  const startH = Math.min(7, ...list.map((e) => e.start.getHours()), ...(rise ? [rise.getHours()] : []));
  const endOf = (e) => (sameDay(e.end, day) ? e.end.getHours() + (e.end.getMinutes() ? 1 : 0) : 24);
  const endH = Math.max(23, ...list.map(endOf), ...(set ? [set.getHours() + 1] : []));
  const from = at(startH), to = at(endH);
  const pos = (d) => Math.max(0, Math.min(1, (d - from) / (to - from)));
  const stops = [];
  for (const e of list) {
    const p = pos(e.start);
    const last = stops[stops.length - 1];
    if (last && p - last.at < gap) last.events.push(e);
    else stops.push({ at: p, events: [e] });
  }
  for (const s of stops) s.past = s.events.every((e) => e.end <= t);
  const sun = rise || set ? { rise: rise ? { time: rise, at: pos(rise) } : null, set: set ? { time: set, at: pos(set) } : null } : null;
  return { which, day, from, to, now: which === 'hoy' && t >= from && t <= to ? pos(t) : null, allDay, stops, sun };
}

/** The weather in columns: now, then every 2 hours (the even hours, the first one at least 40 min away). */
export function hourCols(f, t, n = 8) {
  if (!f?.hourly?.length) return [];
  const wet = (h) => (h.prob ?? 0) >= 50 || (h.precip ?? 0) >= 0.3;
  const hourStart = new Date(t); hourStart.setMinutes(0, 0, 0);
  const cur = f.hourly.find((x) => x.time.getTime() === hourStart.getTime());
  const cols = [{ label: 'Ahora', time: t, code: f.current?.code ?? cur?.code, isDay: f.current?.isDay ?? true, temp: f.current?.temp ?? cur?.temp,
    prob: cur?.prob ?? 0, wet: (f.current?.precip ?? 0) >= 0.1 || (cur ? wet(cur) : false) }];
  for (const h of f.hourly) {
    if (cols.length >= n) break;
    if (h.time.getHours() % 2 || h.time - t < 40 * 60000) continue;
    cols.push({ label: String(h.time.getHours()).padStart(2, '0'), time: h.time, code: h.code, isDay: h.isDay !== false, temp: h.temp, prob: h.prob ?? 0, wet: wet(h) });
  }
  return cols;
}

/* ---------- what the cards show when they open (Vistazo, tap to see more) ---------- */

const ymdOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const hm = (d) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
const WEEK = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MON = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** "Hoy", "Mañana", "Viernes 11 de diciembre" */
export function dayName(d, t) {
  const a = new Date(t); a.setHours(0, 0, 0, 0);
  const b = new Date(d); b.setHours(0, 0, 0, 0);
  const n = Math.round((b - a) / (24 * H));
  return n === 0 ? 'Hoy' : n === 1 ? 'Mañana' : `${cap(WEEK[b.getDay()])} ${b.getDate()} de ${MON[b.getMonth()]}`;
}

/** "1 h", "1 h 30 min", "45 min" */
export function duration(ms) {
  const m = Math.round(ms / 60000);
  if (m < 60) return `${m} min`;
  return `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`;
}

/** An event in words: { day, time ("10:30 – 11:30 · 1 h" or "Todo el día"), rel ("dentro de 42 min", "ahora", "terminó") } */
export function eventWhen(e, t) {
  const day = dayName(e.allDay ? new Date(`${e.day}T12:00`) : e.start, t);
  if (e.allDay) return { day, time: 'Todo el día', rel: '' };
  const time = `${hm(e.start)} – ${hm(e.end)}${e.end > e.start ? ` · ${duration(e.end - e.start)}` : ''}`;
  const rel = e.end <= t ? 'Ya ha terminado' : e.start <= t ? `Ahora · termina en ${duration(e.end - t)}`
    : e.start - t < 12 * H ? `Dentro de ${duration(e.start - t)}` : '';
  return { day, time, rel };
}

/** The coming days with their events: [{ key, label, events }], today first, `days` days, the past left out. */
export function agendaDays(events, t, days = 7) {
  const out = [];
  for (let k = 0; k < days; k++) {
    const d = new Date(t); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + k);
    const key = ymdOf(d);
    const list = events.filter((e) => (e.allDay ? e.day === key : ymdOf(e.start) === key) && (e.allDay || e.end > t))
      .sort((a, b) => (b.allDay - a.allDay) || (a.start - b.start));
    if (list.length) out.push({ key, label: dayName(d, t), events: list });
  }
  return out;
}

/** Electricity by day: today's 24 hours and, once published (around 20:15), tomorrow's. */
export function priceDays(series, t) {
  const tomorrow = new Date(t); tomorrow.setDate(tomorrow.getDate() + 1);
  const pick = (d) => series.filter((x) => sameDay(x.time, d)).sort((a, b) => a.time - b.time);
  const today = pick(t), next = pick(tomorrow);
  return { today, tomorrow: next.length >= 20 ? next : null };
}

/** The sea hour by hour (9 to 19 h) for one day: [{ time, wind, gust, dir (degrees), wave, sst }]. */
export function seaHours(boat, day) {
  if (!boat?.wind?.length) return [];
  const waveAt = (time) => boat.waves?.find((w) => w.time.getTime() === time.getTime()) ?? {};
  return boat.wind.filter((x) => sameDay(x.time, day) && x.time.getHours() >= 9 && x.time.getHours() <= 19)
    .map((x) => ({ time: x.time, wind: Math.round(x.wind), gust: Math.round(x.gust), dir: x.dir ?? 0, wave: waveAt(x.time).wave ?? null, sst: waveAt(x.time).sst ?? null }));
}

/**
 * Electricity as a window that moves with the hour: 11 hours before now, now in the middle, 12 after (across midnight,
 * with tomorrow's prices once they are out; until then those hours have no price). Each hour is graded against its own
 * day. The cheapest 2 hours are looked for in the known hours ahead.
 * → { bars: [{ time, value|null, level, past, cur, midnight }], cur, cheap: { start, end, avg } | null }
 */
export function priceWindow(series, t, before = 11, after = 12) {
  const hourStart = new Date(t); hourStart.setMinutes(0, 0, 0);
  const byTime = new Map(series.map((x) => [x.time.getTime(), x]));
  const dayOf = (d) => series.filter((x) => sameDay(x.time, d));
  const levels = new Map();
  const bars = [];
  for (let k = -before; k <= after; k++) {
    const time = new Date(hourStart.getTime() + k * H);
    const x = byTime.get(time.getTime()) ?? null;
    const key = ymdOf(time);
    if (x && !levels.has(key)) levels.set(key, dayOf(time));
    const lvl = x ? priceLevelIn(x.value, levels.get(key)) : null;
    bars.push({ time, value: x ? x.value : null, level: lvl, past: k < 0, cur: k === 0, midnight: time.getHours() === 0 && k !== -before });
  }
  const ahead = bars.filter((b) => !b.past && b.value != null);
  let cheap = null;
  for (let i = 0; i + 1 < ahead.length; i++) {
    if (ahead[i + 1].time - ahead[i].time !== H) continue;
    const avg = (ahead[i].value + ahead[i + 1].value) / 2;
    if (!cheap || avg < cheap.avg) cheap = { start: ahead[i].time, end: new Date(ahead[i].time.getTime() + 2 * H), avg };
  }
  return { bars, cur: bars.find((b) => b.cur && b.value != null) ?? null, cheap };
}

/** The same grading as extras.priceLevel (thirds of the day), here to keep this file free of imports. */
function priceLevelIn(value, list) {
  const v = list.map((x) => x.value).sort((a, b) => a - b);
  if (!v.length) return null;
  const q = (p) => v[Math.min(v.length - 1, Math.floor(v.length * p))];
  return value < q(1 / 3) ? 'barata' : value > q(2 / 3) ? 'cara' : 'media';
}
