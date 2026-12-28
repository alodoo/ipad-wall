// What Vistazo shows at a given moment. No drawing here, only decisions, so they can be tested one by one:
// first what is urgent, then the day as a line, then the agenda and a column with whatever has something to say.
import { fmtTime } from './time.js';
import { weatherKind, weatherText, rainOutlook, staleNote } from './weather.js';
import { sunsetFor, priceLevel } from './extras.js';
import { boatSummary } from './cards.js';
import { airLine } from './horizon.js';
import { leaveAt } from './travel.js';
import { rainBetween } from './action.js';
import { eventIcon } from './vistazo.js';
import { countdown, festMark, holdToday } from './xmas.js';
import { feast } from './feasts.js';

const MIN = 60000, H = 60 * MIN;
export const LEAVE_WINDOW = 60; // the big "Sal en…" only in the last hour
const GREY = '#8e9bb3';
const WD = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const WEEK = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const MONTH = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const pad = (n) => String(n).padStart(2, '0');
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dayAfter = (t, n) => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
/** Hours since the midnight of `day` (may be under 0 or over 24). */
const hoursIn = (d, day) => (d - dayAfter(day, 0)) / H;

/** "en 8 min", "en 3 h 25 min", "en 2 h" */
export function inText(ms) {
  const m = Math.max(1, Math.round(ms / MIN));
  return m < 60 ? `en ${m} min` : m % 60 ? `en ${Math.floor(m / 60)} h ${m % 60} min` : `en ${m / 60} h`;
}

/** "Club de Pádel Valencia, Carrer X, 46010 València, Spain" → its first part, with the street number if it is a street. */
export function shortPlace(s) {
  const p = String(s ?? '').split(',').map((x) => x.trim()).filter(Boolean);
  if (!p.length) return '';
  return p[1] && /^\d+\s?[a-z]?$/i.test(p[1]) ? `${p[0]}, ${p[1]}` : p[0];
}

/** The two background moods and how much of the second one: the hour sets the light, the weather tints it. */
export function backdrop(h, rise, set, sky = null) {
  const day = { storm: 'tormenta', rain: 'lluvia', cloud: 'nublado' }[sky] ?? null;
  const key = day ? [[rise - 1, 'noche'], [rise + 0.3, day], [set - 0.3, day], [set + 1, 'noche']]
    : [[rise - 1, 'noche'], [rise - 0.1, 'amanecer'], [rise + 0.5, 'amanecer'], [rise + 1.8, 'sol'], [set - 2, 'sol'], [set - 0.4, 'atardecer'], [set + 0.2, 'atardecer'], [set + 1.1, 'noche']];
  const wet = sky === 'rain' || sky === 'storm';
  if (h <= key[0][0] || h >= key[key.length - 1][0]) return { a: 'noche', b: wet ? day : 'noche', t: wet ? 0.35 : 0 };
  const i = key.findIndex((k) => k[0] > h);
  const [x, a] = key[i - 1], [y, b] = key[i];
  const k = (h - x) / (y - x), t = a === b ? 0 : Math.round(k * k * (3 - 2 * k) * 1000) / 1000;
  if (wet && a !== b) return a === 'noche' ? { a, b, t: 0.35 + 0.65 * t } : { a: b, b: a, t: 1 - 0.65 * t };
  return { a, b, t };
}

/* ---------- the weather card ---------- */

const isWet = (x) => (x.prob ?? 0) >= 50 || (x.precip ?? 0) >= 0.3;
// an hour as the card tells it: sun and "sol y nubes" are one thing here, or the bar would be all bits
function hourKind(x) {
  const k = weatherKind(x.code, true);
  if (k === 'snow') return 'snow';
  if (k === 'storm') return 'storm';
  if (isWet(x)) return 'rain';
  return k === 'sun' || k === 'partly' ? 'sun' : 'cloud';
}
const isRainy = (k) => k === 'rain' || k === 'storm' || k === 'snow';

/** The rest of the day in at most three stretches: [{ k, from, n }]. Dry stretches of one hour are not worth telling. */
export function stretches(hours) {
  const out = [];
  for (const h of hours) { const last = out[out.length - 1]; if (last && last.k === h.k) last.n++; else out.push({ k: h.k, from: h.h, n: 1 }); }
  const join = (i) => { // the stretch disappears into a neighbour (the longer one), and equal neighbours meet
    const a = out[i - 1], b = out[i + 1], into = !a ? b : !b ? a : a.n >= b.n ? a : b;
    if (into === b) b.from = out[i].from;
    into.n += out[i].n;
    out.splice(i, 1);
    for (let j = 1; j < out.length; j++) if (out[j].k === out[j - 1].k) { out[j - 1].n += out[j].n; out.splice(j, 1); j--; }
  };
  for (let i = 1; i < out.length; i++) if (out[i].n < 2 && !isRainy(out[i].k) && out.length > 1) { join(i); i = 0; }
  while (out.length > 3) {
    let k = -1;
    out.forEach((s, i) => { if (i && (k < 0 || s.n + (isRainy(s.k) ? 100 : 0) < out[k].n + (isRainy(out[k].k) ? 100 : 0))) k = i; });
    join(k);
  }
  return out;
}

const SAY = { sun: 'sol', partly: 'sol y nubes', cloud: 'nublado', fog: 'niebla', rain: 'lluvia', storm: 'tormentas', snow: 'nieve' };

function weather(f, t, set, triedFetch) {
  if (!f?.current) return { empty: triedFetch ? 'Sin datos del tiempo' : 'Cargando el tiempo…' };
  const c = f.current, kind = weatherKind(c.code, c.isDay);
  const start = new Date(t); start.setMinutes(0, 0, 0);
  const rest = (f.hourly ?? []).filter((x) => x.time >= start && sameDay(x.time, t));
  const feels = Math.abs((c.feels ?? c.temp) - c.temp) >= 3 ? c.feels : null;
  const w = { kind, temp: c.temp, text: weatherText(c.code), feels, soon: null, rest: null, wet: false, segs: null, air: null, days: [] };
  // rain now or within the hour comes first
  const r = rainOutlook(f, t);
  const stop = /Parará hacia las (\d{1,2}:\d\d)/.exec(r), begin = /^Empezará a llover en unos (\d+) min/.exec(r);
  if (stop) w.soon = `parará hacia las ${stop[1]}`; else if (begin) w.soon = `lloverá en unos ${begin[1]} min`;
  if (t.getHours() >= 20) {
    const d = (f.daily ?? []).find((x) => sameDay(x.date, dayAfter(t, 1)));
    if (d) { const k = (d.prob ?? 0) >= 50 ? 'rain' : weatherKind(d.code, true); w.wet = isRainy(k); w.rest = `Mañana ${SAY[k] ?? 'nublado'}, de ${d.min}° a ${d.max}°`; }
  } else if (rest.length) {
    const hours = rest.map((x, i) => ({ h: x.time.getHours(), k: i === 0 && isRainy(weatherKind(c.code, true)) ? weatherKind(c.code, true) : hourKind(x) }));
    const segs = stretches(hours), temps = rest.map((x) => x.temp).filter((x) => x != null);
    if (segs.length > 1) w.segs = segs;
    else if (segs[0].k === 'sun') w.rest = hoursIn(t, t) > set - 1.5 ? `Sin cambios, mínima ${Math.min(...temps)}°` : `Sol todo el día, máxima ${Math.max(...temps, c.temp)}°`;
    else { w.rest = `${isRainy(segs[0].k) ? 'Lluvia' : 'Sin cambios'} hasta la noche`; w.wet = isRainy(segs[0].k); }
  }
  w.days = (f.daily ?? []).filter((d) => d.date >= dayAfter(t, 1)).slice(0, 5)
    .map((d) => { const k = weatherKind(d.code, true); return { name: WD[d.date.getDay()], k: (d.prob ?? 0) >= 50 && !isRainy(k) ? 'rain' : k, max: d.max, min: d.min }; });
  return w;
}

/* ---------- warnings ---------- */

const WARN_ICON = [[/viento/, 'wind'], [/nieve|hielo|frío/, 'snowflake'], [/lluvia|inundac/, 'cloud-rain'], [/torment/, 'bolt'], [/coster|oleaje/, 'ripple'], [/calor/, 'temperature']];
const hour = (d) => (d.getHours() === 23 && d.getMinutes() >= 55 ? '24' : d.getMinutes() ? fmtTime(d) : String(d.getHours()));
/** "Mañana de 6 a 12 h", "Hoy hasta medianoche", "Desde mañana a las 18 h" */
export function warnWhen(w, t) {
  const word = (d) => (sameDay(d, t) ? 'hoy' : sameDay(d, dayAfter(t, 1)) ? 'mañana' : `el ${WEEK[d.getDay()].toLowerCase()}`);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const at = (d) => { const h = hour(d); return h === '24' || h === '0' ? 'medianoche' : `las ${h}${h.includes(':') ? '' : ' h'}`; };
  // midnight belongs to the day that ends
  const end = w.to.getHours() === 0 && w.to.getMinutes() === 0 ? new Date(w.to - MIN) : w.to;
  if (w.from <= t) return sameDay(end, t) ? `Hoy hasta ${at(end)}` : `Hasta ${word(end)} a ${at(end)}`;
  if (!sameDay(w.from, end)) return `Desde ${word(w.from)} a ${at(w.from)}`;
  const a = hour(w.from), b = hour(end);
  return `${cap(word(w.from))} de ${a} a ${b}${b.includes(':') || a.includes(':') ? '' : ' h'}`;
}
const warnView = (w, t) => ({ level: w.level, what: w.type, icon: (WARN_ICON.find(([re]) => re.test(w.type)) ?? [0, 'alert-triangle'])[1], when: warnWhen(w, t) });

/* ---------- the day line ---------- */

// what has already happened shrinks to a stub, so what is coming gets the room
function dayLine(name, day, list, t, sun, { dusk = null, fest = null } = {}) {
  const hs = (d) => Math.max(0, Math.min(24, hoursIn(d, day)));
  const h = t ? hoursIn(t, day) : 0, rise = sun.rise, set = sun.set;
  const from = Math.max(0, Math.min(7, ...(t ? [Math.floor(h)] : []), ...list.map((e) => Math.floor(hs(e.start)))));
  const to = Math.min(24, Math.max(from + 10, set + 0.8, h + 3, fest ? fest.hour + 0.5 : 0, ...list.map((e) => (sameDay(e.start, e.end) ? hs(e.end) + 0.4 : 24))));
  const cut = t ? Math.min(0.13, Math.max(0, (h - from) / (to - from))) : 0, start = t ? Math.max(from, h) : from;
  const at = (x) => { const p = x <= start && t ? ((x - from) / Math.max(0.01, start - from)) * cut : cut + ((x - start) / (to - start)) * (1 - cut); return Math.round(Math.max(0, Math.min(1, p)) * 1e4) / 1e4; };
  let next = true;
  const stops = list.map((e) => { const past = !!t && e.end <= t, s = { ref: e.ref, title: e.title, time: fmtTime(e.start), icon: e.icon, color: e.color, at: at(hs(e.start)), past, next: !past && next, leave: e.leave ?? null, walk: !!e.walk }; if (!past) next = false; return s; });
  const marks = [];
  const hhmm = (x) => `${pad(Math.floor(x))}:${pad(Math.round((x % 1) * 60) % 60)}`;
  if (!t || h < rise) marks.push({ at: at(rise), text: hhmm(rise), icon: 'sunrise' });
  if (!t || h < set) marks.push({ at: at(set), text: hhmm(set), icon: 'sunset-2', dusk });
  if (fest && (!t || h < fest.hour)) marks.push({ at: at(fest.hour), text: fest.label, icon: fest.icon, fest: true });
  return { name, sub: t ? null : `${WD[day.getDay()]} ${day.getDate()}`, stops, marks, now: t ? Math.round(cut * 1e4) / 1e4 : null, light: [at(Math.max(rise, from)), at(Math.min(set, to))] };
}

/* ---------- electricity ---------- */

/** From three hours ago to the last known hour (tomorrow's come out about 20:15), graded within each day, and one line about it. */
export function power(series, t) {
  const start = new Date(t); start.setMinutes(0, 0, 0);
  const days = new Map();
  const dayOf = (d) => { const k = ymd(d); if (!days.has(k)) days.set(k, series.filter((x) => sameDay(x.time, d))); return days.get(k); };
  const bars = series.filter((x) => x.time - start >= -3 * H && x.time - start <= 20 * H).sort((a, b) => a.time - b.time)
    .map((x) => ({ v: x.value, h: x.time.getHours(), l: priceLevel(x.value, dayOf(x.time)), past: x.time < start, cur: x.time.getTime() === start.getTime(), tomorrow: !sameDay(x.time, t) }));
  const i = bars.findIndex((b) => b.cur);
  if (i < 0) return null;
  const cur = bars[i], fut = bars.slice(i), end = (b) => (b.h + 1) % 24;
  const until = (h) => (h === 0 ? 'medianoche' : `las ${h} h`), span = (a, b) => `de ${a} a ${b === 0 ? 24 : b} h`;
  const block = (from) => { let n = from; while (fut[n + 1]?.l === 'cara') n++; return n; };
  const day = (b) => (b.tomorrow && t.getHours() < 20 ? 'mañana ' : '');
  let note;
  if (cur.l === 'cara') note = { tone: 'cara', text: `Cara hasta ${until(end(fut[block(0)]))}` };
  else {
    const j = fut.findIndex((b) => b.l === 'cara');
    let best = null;
    for (let x = 0; x + 2 < fut.length; x++) { const s = fut[x].v + fut[x + 1].v + fut[x + 2].v; if (fut[x].l === 'barata' && fut[x + 2].l === 'barata' && (!best || s < best.s - 1e-9)) best = { s, x }; }
    if (j > 0 && j <= 2) note = { tone: 'cara', text: `Cara ${span(fut[j].h, end(fut[block(j)]))}` };
    else if (best) note = { tone: 'barata', text: best.x === 0 ? `Barata hasta ${until(end(fut[2]))}` : `Más barata ${day(fut[best.x])}${span(fut[best.x].h, end(fut[best.x + 2]))}` };
    else note = { tone: 'media', text: 'Lo barato ya pasó' };
  }
  return { now: cur.v, level: cur.l, bars, note };
}

/* ---------- the sea ---------- */

/** Today's until 12:00, tomorrow's from then on. On the days he goes out (Friday to Sunday) it also says when. */
function sea(boat, t, warnings, forecast) {
  const s = boatSummary(boat, t, warnings, forecast, { today: t.getHours() < 12 });
  if (!s) return null;
  const wd = (s.which === 'Hoy' ? t : dayAfter(t, 1)).getDay(), out = wd === 5 || wd === 6 || wd === 0;
  const word = (out ? { verde: 'Buen día para salir', ambar: 'Con precaución', rojo: 'Mejor no salir' } : { verde: 'Mar tranquilo', ambar: 'Algo movido', rojo: 'Mar revuelto' })[s.level];
  return { level: s.level, sky: s.sky, gust: s.gust, dir: s.dir, wave: s.wave, water: s.sstDay == null ? null : Math.round(s.sstDay), best: out ? s.best : null, when: s.which, word, out,
    warn: s.coastal ? { level: s.coastal.level, when: warnWhen(s.coastal, t) } : null };
}

/* ---------- the free top: always something about the day ---------- */

const DAYS = 24 * H;
/** An all-day event that covers the day of `t` (it may have begun days ago); its last day, or null. */
function lastDay(e, t) {
  if (!e.allDay || !e.day) return null;
  const [y, m, d] = e.day.split('-').map(Number), n = Math.max(1, Math.round((e.end - e.start) / DAYS) || 1), last = new Date(y, m - 1, d + n - 1);
  return e.day <= ymd(t) && last >= dayAfter(t, 0) ? last : null;
}
const isFeastCalendar = (e) => /festiv|holiday/i.test(e.calendar ?? ''); // Google's own: those days come from feasts.js
const daysTo = (d, t) => Math.round((dayAfter(d, 0) - dayAfter(t, 0)) / DAYS);
/** "mañana", "el martes", "el martes 5" (from a week on) */
const dayWord = (d, t) => { const n = daysTo(d, t); return n === 0 ? 'hoy' : n === 1 ? 'mañana' : `el ${WEEK[d.getDay()].toLowerCase()}${n > 6 ? ` ${d.getDate()}` : ''}`; };
const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** The two best hours to be outdoors between `from` and `to` (hours of `day`): dry, and as close to 21° as it gets. */
export function bestOut(f, day, from, to) {
  const hs = (f?.hourly ?? []).filter((x) => sameDay(x.time, day) && x.time.getHours() >= Math.floor(from) && x.time.getHours() + 1 <= to && x.temp != null);
  const cost = (x) => Math.abs(x.temp - 21) + ({ sun: 0, partly: 0.5 }[weatherKind(x.code, true)] ?? 2);
  const dry = (x) => (x.prob ?? 0) < 40 && (x.precip ?? 0) < 0.2 && !isRainy(weatherKind(x.code, true));
  let best = null;
  for (let i = 0; i + 1 < hs.length; i++) {
    const [a, b] = [hs[i], hs[i + 1]];
    if (b.time - a.time !== H || !dry(a) || !dry(b)) continue;
    const c = cost(a) + cost(b);
    if (!best || c < best.c - 1e-9) best = { c, from: a.time.getHours(), to: a.time.getHours() + 2, temp: Math.round(Math.max(a.temp, b.temp)), sky: SAY[weatherKind(b.code, true)] ?? 'nublado' };
  }
  return best && { from: best.from, to: best.to, temp: best.temp, sky: best.sky };
}

const clockOf = (x) => { const m = Math.round(x * 60); return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`; };
/** The sun's way across the day, and when to go out: today's while there is light, then tomorrow's. */
function sunCard(f, t, sunOf) {
  if (!f?.daily?.length) return null;
  const h = hoursIn(t, t), late = h >= sunOf(0).set, day = dayAfter(t, late ? 1 : 0), { rise, set } = sunOf(late ? 1 : 0);
  const best = bestOut(f, day, late ? rise + 0.5 : Math.max(h, rise + 0.5), set);
  const up = !late && h >= rise, on = up && best && best.from <= h;
  const out = !best ? null : on ? `hasta las ${best.to} h` : `de ${best.from} a ${best.to} h`;
  const light = up ? `Se pone el sol a las ${clockOf(set)}` : `${late ? 'Mañana amanece' : 'Amanece'} a las ${clockOf(rise)}`;
  const at = (x) => Math.round(Math.max(0, Math.min(1, (x - rise) / (set - rise))) * 1e3) / 1e3;
  return { kind: 'sun', title: out ? `Mejor rato para salir${late ? ' mañana' : ''}: ${out}` : up ? `Puesta de sol, ${clockOf(set)}` : light, sub: out ? [`${cap1(best.sky)} y ${best.temp}°`, light] : up ? [`Quedan ${inText((set - h) * H).slice(3)} de luz`] : [],
    rise: clockOf(rise), set: clockOf(set), now: up ? at(h) : null, best: best ? [at(best.from), at(best.to)] : null };
}

/** What fills the top when nothing is urgent and there is no day line. One thing only, the first there is: see `board`. */
function todaySlot(events, t) {
  const e = events.find((x) => !isFeastCalendar(x) && lastDay(x, t));
  if (!e) return null;
  const last = lastDay(e, t);
  return { kind: 'allday', ref: e.ref, title: e.title, icon: e.icon, art: e.icon === 'cake' ? 'cake' : null, color: e.color, sub: [sameDay(last, t) ? 'Hoy, todo el día' : `Hoy y hasta ${dayWord(last, t)}`, ...(e.place ? [e.place] : [])] };
}
function feastSlot(f, t, xmas) {
  if (!f) return null;
  const long = `${WEEK[f.date.getDay()].toLowerCase()} ${f.date.getDate()} de ${MONTHS[f.date.getMonth()]}`;
  const bells = f.name === 'Nochevieja' && !f.days ? dayAfter(t, 1) - t : null;
  return { kind: 'feast', title: f.name, art: f.art, tag: f.days > 1 ? `en ${f.days} días` : f.days ? 'mañana' : null, sub: [f.days ? cap1(long) : bells ? `Hoy, campanadas ${inText(bells)}` : `Hoy, ${long}`], xmas: xmas && ['clock', 'crown', 'tree', 'fireworks'].includes(f.art) };
}
function nextSlot(events, t) {
  const when = (e) => (e.allDay ? new Date(`${e.day}T00:00`) : e.start);
  const e = events.filter((x) => !isFeastCalendar(x) && when(x) > t).sort((a, b) => when(a) - when(b))[0];
  if (!e) return null;
  const n = daysTo(when(e), t);
  return { kind: 'next', ref: e.ref, title: e.title, icon: e.icon, art: null, color: e.color, tag: n > 1 ? `en ${n} días` : null, sub: [cap1(e.allDay ? `${dayWord(when(e), t)}, todo el día` : `${dayWord(e.start, t)} a las ${fmtTime(e.start)}`), ...(e.place ? [e.place] : [])] };
}

/* ---------- everything together ---------- */

/**
 * in: { t, forecast, triedFetch, fetchedAt, calendar: 'off'|'loading'|'ok', events, trip: { start, min, mode, km, free, map } | null,
 *       lists: { compra, pared } | null, song, warnings (parsed), prices (series) | null, boat | null, air | null, lights | null, plan (js/hoy.js) | null, xmas }
 */
export function board(x) {
  const { t, forecast: f = null, xmas = false } = x;
  const h = hoursIn(t, t);
  const daily = (n) => (f?.daily ?? []).find((d) => sameDay(d.date, dayAfter(t, n)));
  const sunOf = (n) => { const d = daily(n), day = dayAfter(t, n); return { rise: d?.sunrise ? hoursIn(d.sunrise, day) : 7.5, set: d?.sunset ? hoursIn(d.sunset, day) : 19 }; };
  const sun = sunOf(0);

  const events = (x.events ?? []).map((e, ref) => ({ ...e, ref, icon: eventIcon(e.title) ?? 'calendar-event', color: /^#[0-9a-f]{6}$/i.test(e.color ?? '') ? e.color : GREY, place: shortPlace(e.place) }));
  const timed = events.filter((e) => !e.allDay).sort((a, b) => a.start - b.start);
  const today = timed.filter((e) => sameDay(e.start, t));
  const ahead = timed.filter((e) => e.end > t && (sameDay(e.start, t) || e.start < t));

  // 1 · the top slot
  let hero = null;
  const trip = x.trip, out = trip ? timed.find((e) => e.start > t && e.start.getTime() === trip.start.getTime()) : null;
  if (out) {
    const leave = leaveAt(out.start, trip.min), wait = Math.ceil((leave - t) / MIN);
    out.leave = fmtTime(leave); out.walk = trip.mode === 'walk';
    if (wait <= LEAVE_WINDOW) {
      const go = wait > 0 ? leave : t, slow = trip.free ? trip.min / trip.free : null;
      hero = { kind: 'leave', walk: out.walk, wait, ref: out.ref, title: out.title, time: fmtTime(out.start), place: out.place, min: trip.min, arrive: fmtTime(new Date(+go + trip.min * MIN)),
        traffic: out.walk || slow == null ? null : slow < 1.2 ? 'fluido' : slow < 1.5 ? 'denso' : 'atasco', wet: rainBetween(f, t, out.end > out.start ? out.end : new Date(+out.start + H)), map: !out.walk && !!trip.map };
    }
  }
  // a serious warning (the coast's stay with the sea unless they are red), or a reminder that is due
  const land = (x.warnings ?? []).filter((w) => !w.coastal || w.rank >= 4);
  const big = land.find((w) => w.rank >= 3 && w.from - t <= 12 * H);
  if (!hero && big) hero = { kind: 'warn', warn: warnView(big, t) };
  const due = timed.find((e) => e.end - e.start <= 30 * MIN && e.start - t <= 10 * MIN && t - e.start <= 15 * MIN);
  if (!hero && due) hero = { kind: 'remind', ref: due.ref, title: due.title, icon: due.icon === 'calendar-event' ? 'bell' : due.icon, time: fmtTime(due.start), when: due.start > t ? inText(due.start - t) : 'ahora' };
  const strip = land.find((w) => !(hero?.kind === 'warn' && w === big) && w.from - t <= 30 * H);

  // 2 · the day line: today while something is left besides the top slot; from 19 h, tomorrow's; otherwise none
  const rest = ahead.filter((e) => e.ref !== hero?.ref);
  const hold = xmas ? holdToday(t) : null;
  const near = feast(t, { count: xmas }), hoy = x.calendar === 'loading' || hero ? null : todaySlot(events, t) ?? (near?.days === 0 ? feastSlot(near, t, xmas) : null);
  let line = null;
  if (x.calendar !== 'off') {
    const sunset = f ? sunsetFor(f, t) : null;
    const tomorrow = dayAfter(t, 1), next = timed.filter((e) => sameDay(e.start, tomorrow));
    if (rest.some((e) => sameDay(e.start, t)) || (hero && hold && t < hold)) line = dayLine('Hoy', dayAfter(t, 0), today, t, sun, { dusk: sunset && !sunset.tomorrow ? sunset.score : null, fest: xmas ? festMark(t) : null });
    else if (!hero && !hoy && h >= 19 && next.length) line = dayLine('Mañana', tomorrow, next, null, sunOf(1), { fest: xmas ? festMark(tomorrow) : null });
  }

  // with neither, the top is not left empty: what lasts all day, a day everybody knows (or how long to it), what comes next, or the sun
  // what there is to do today goes before all of them; on a day with hours it is a strip under the line
  const plan = x.calendar === 'loading' ? null : x.plan ?? null;
  const slot = hero || line || x.calendar === 'loading' ? null : plan ? { kind: 'plan', ...plan } : hoy ?? feastSlot(near, t, xmas) ?? nextSlot(events, t) ?? sunCard(f, t, sunOf);

  // 3 · the agenda: what is left today (not what the top slot already says), then the days after
  const row = (e) => ({ ref: e.ref, title: e.title, color: e.color, place: e.place, from: e.allDay ? null : fmtTime(e.start), to: e.allDay ? null : fmtTime(e.end), when: e.allDay ? 'todo el día' : e.start <= t ? 'ahora' : inText(e.start - t) });
  const groups = [];
  for (let i = 1; i < 9; i++) {
    const d = dayAfter(t, i), key = ymd(d);
    const list = events.filter((e) => (e.allDay ? e.day === key : sameDay(e.start, d))).filter((e) => !(slot?.kind === 'next' && e.ref === slot.ref)).sort((a, b) => (b.allDay ? 1 : 0) - (a.allDay ? 1 : 0) || a.start - b.start);
    if (list.length) groups.push({ name: i === 1 ? 'Mañana' : `${WEEK[d.getDay()]} ${d.getDate()}`, list: list.map(row) });
  }

  // 4 · the column: lists with something in them, music while it plays, the price, the lights
  const lists = x.lists && (x.lists.compra.length || x.lists.pared.length) ? { compra: x.lists.compra, notas: x.lists.pared } : null;
  const lit = (x.lights?.list ?? []).filter((l) => l.on && (l.kind ?? 'light') === 'light').length;
  // the last key: leaving or going to bed switches off the lights and the TV; otherwise only the lights. A plug is never touched by it
  const action = hero?.kind === 'leave' ? ['Me voy', 'door-exit', 'casa'] : h >= 22 || h < 5 ? ['Buenas noches', 'moon', 'casa', 'A dormir'] : lit ? ['Apagar luces', 'power', 'todas', 'Apagar'] : ['Me voy', 'door-exit', 'casa'];

  // by the date: what lasts all day, the Christmas sign, and a word when the data is old
  // (what the top already says is not repeated here)
  const pills = events.filter((e) => lastDay(e, t) && e.ref !== slot?.ref && !(slot?.kind === 'feast' && isFeastCalendar(e))).map((e) => ({ ref: e.ref, text: e.title, icon: e.icon, color: e.color }));
  const sign = xmas && slot?.kind !== 'feast' ? countdown(t) : null;
  if (sign) pills.push({ text: sign.text, short: sign.short, icon: sign.icon, color: '#ff8a80', xmas: true });
  if (f && staleNote(x.fetchedAt, t)) pills.unshift({ text: 'Sin conexión', icon: 'alert-triangle', color: '#ffb25e' });

  const kind = f?.current ? weatherKind(f.current.code, true) : null;
  const w = weather(f, t, sun.set, x.triedFetch);
  if (f && !strip && h >= 9 && h < 18) w.air = airLine(x.air, f, t);
  return {
    clock: fmtTime(t), date: `${WD[t.getDay()]} ${t.getDate()} ${MONTH[t.getMonth()]}`, pills,
    bg: backdrop(h, sun.rise, sun.set, { storm: 'storm', rain: 'rain', snow: 'cloud', cloud: 'cloud', fog: 'cloud' }[kind] ?? null),
    hero, line, slot, strip: slot ? null : plan, today: rest.map(row), groups, calendar: x.calendar, lists, music: x.song ? { title: x.song.title, artist: x.song.artist, art: x.song.art ?? null, playing: !!x.song.playing } : null,
    weather: w, warn: strip ? warnView(strip, t) : null, sea: x.boat ? sea(x.boat, t, x.warnings ?? [], f) : null, power: x.prices?.length ? power(x.prices, t) : null,
    lights: x.lights?.list?.length ? { list: x.lights.list, lit, off: !!x.lights.off, action: { label: action[0], icon: action[1], id: action[2], short: action[3] ?? action[0] }, name: x.lights.list.some((l) => (l.kind ?? 'light') !== 'light') ? 'Casa' : 'Luces' } : null,
  };
}
