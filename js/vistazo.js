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
 * The day as a line: today, or tomorrow once today has nothing left after 17:00. From 7 h (earlier if something starts
 * earlier, or the sun rises earlier) to 23 h (later if something ends later). Events closer than `gap` (a share of the
 * line) become one stop. With the forecast's `daily`, the day's sunrise and sunset come along, placed on the line.
 * → { which: 'hoy' | 'mañana', day, from, to, now (0–1 or null), allDay: [events], stops: [{ at, events, past }],
 *     sun: { rise: { time, at }, set: { time, at } } | null }
 */
export function dayLine(events, t, gap = 0.06, daily = null) {
  const tomorrow = new Date(t); tomorrow.setDate(tomorrow.getDate() + 1);
  const timed = (d) => events.filter((e) => !e.allDay && sameDay(e.start, d)).sort((a, b) => a.start - b.start);
  const left = timed(t).filter((e) => e.end > t);
  const which = !left.length && t.getHours() >= 17 ? 'mañana' : 'hoy';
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
