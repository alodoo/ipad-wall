// Google Calendar agenda, read from a small Apps Script web app in Alex's own Google account
// (Google does not let a web page read a calendar directly). See docs/calendario.md.
import { fmtTime } from './time.js';

const pad = (n) => String(n).padStart(2, '0');
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dayFmt = new Intl.DateTimeFormat('es-ES', { weekday: 'long' });
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** Google Calendar's own event colours ("1"–"11", as the Calendar app shows them). */
export const EVENT_COLORS = {
  1: '#7986CB', // Lavanda
  2: '#33B679', // Salvia
  3: '#8E24AA', // Uva
  4: '#E67C73', // Flamenco
  5: '#F6BF26', // Plátano
  6: '#F4511E', // Mandarina
  7: '#039BE5', // Pavo real
  8: '#616161', // Grafito
  9: '#3F51B5', // Arándano
  10: '#0B8043', // Albahaca
  11: '#D50000', // Tomate
};

/** The event's own colour if it has one, else its calendar's. The newer script sends a colour picked in the phone
 *  app (an event label) as "#rrggbb"; older events have "1"–"11". */
export function eventColor(e) {
  const c = String(e?.colorEvento ?? '').trim();
  if (/^#[0-9a-f]{6}$/i.test(c)) return c;
  const own = EVENT_COLORS[c];
  if (own) return own;
  return typeof e?.color === 'string' ? e.color : null;
}

/** Events from the script's JSON, sorted, with Date objects. Bad input gives []. */
export function parseAgenda(json) {
  const list = Array.isArray(json?.eventos) ? json.eventos : [];
  return list
    .map((e) => {
      const start = new Date(e.inicio), end = new Date(e.fin);
      if (Number.isNaN(start.getTime())) return null;
      return {
        title: String(e.titulo ?? '').trim() || '(sin título)',
        start, end: Number.isNaN(end.getTime()) ? start : end,
        allDay: !!e.todoElDia,
        day: e.todoElDia ? (e.dia ?? ymd(start)) : ymd(start),
        color: eventColor(e),
        sendsOwnColor: 'colorEvento' in e, // an older script does not send event colours
        place: String(e.lugar ?? '').trim(),
        calendar: String(e.calendario ?? '').trim(), // newer script only
        notes: String(e.notas ?? '').trim(),
        id: String(e.id ?? ''), // newer script: lets the wall change or delete it
        recurring: !!e.repite,
        editable: e.editable !== false,
      };
    })
    .filter(Boolean)
    .sort((a, b) => (a.day === b.day ? (b.allDay - a.allDay) || (a.start - b.start) : a.day.localeCompare(b.day)));
}

function labelFor(day, now) {
  const today = ymd(now);
  const t = new Date(now); t.setDate(t.getDate() + 1);
  if (day === today) return 'Hoy';
  if (day === ymd(t)) return 'Mañana';
  const [y, m, d] = day.split('-').map(Number);
  return cap(dayFmt.format(new Date(y, m - 1, d)));
}

/** Upcoming events grouped by day ("Hoy", "Mañana", weekday), at most `max` lines. */
export function agendaView(events, now, max = 4) {
  const today = ymd(now);
  const upcoming = events.filter((e) => (e.allDay ? e.day >= today : e.end > now));
  const groups = [];
  let shown = 0;
  for (const e of upcoming) {
    if (shown >= max) break;
    let g = groups[groups.length - 1];
    if (!g || g.day !== e.day) {
      // never start a new day with only room for nothing
      g = { day: e.day, label: labelFor(e.day, now), items: [] };
      groups.push(g);
    }
    const ongoing = !e.allDay && e.start <= now && e.end > now;
    g.items.push({ time: e.allDay ? 'Todo el día' : ongoing ? 'Ahora' : fmtTime(e.start), title: e.title, color: e.color, now: ongoing });
    shown++;
  }
  return { groups, more: upcoming.length - shown };
}

const longFmt = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });

function whenText(e, now) {
  const t = new Date(now); t.setDate(t.getDate() + 1);
  const word = e.day === ymd(now) ? 'hoy' : e.day === ymd(t) ? 'mañana'
    : `el ${longFmt.format(e.allDay ? new Date(`${e.day}T12:00`) : e.start).replace(',', '')}`;
  return e.allDay ? `${word}, todo el día` : `${word} a las ${fmtTime(e.start)}`;
}

/** For the night screen: the coming day's weather and the next event (day, time, title). */
export function nightLine(forecast, events, now) {
  const target = new Date(now);
  if (now.getHours() >= 12) target.setDate(target.getDate() + 1);
  const day = ymd(target);
  const label = day === ymd(now) ? 'Hoy' : 'Mañana';
  const w = forecast?.daily?.find((d) => ymd(d.date) === day);
  const today = ymd(now);
  const next = events.find((e) => !e.allDay && e.start > now) ?? events.find((e) => e.allDay && e.day >= today) ?? null;
  return {
    label,
    code: w?.code ?? null,
    max: w?.max ?? null,
    event: next ? { when: whenText(next, now), title: next.title } : null,
  };
}

/* ---------- fetching, with the last good copy kept for WiFi drops ---------- */

const KEY = 'ipad-wall:agenda';

export function loadCachedAgenda(url) {
  try {
    const c = JSON.parse(localStorage.getItem(KEY));
    return c && c.url === url ? { events: parseAgenda(c.json), at: new Date(c.at) } : null;
  } catch { return null; }
}

export async function fetchAgenda(url) {
  const res = await fetch(url, { cache: 'no-store', redirect: 'follow' });
  if (!res.ok) throw new Error(`Calendario ${res.status}`);
  const json = await res.json();
  if (!Array.isArray(json?.eventos)) throw new Error('Respuesta sin eventos');
  try { localStorage.setItem(KEY, JSON.stringify({ url, at: Date.now(), json })); } catch { /* storage full */ }
  return parseAgenda(json);
}

/** Only accept a published Apps Script web app address. */
export const isScriptUrl = (u) => /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec(\?.*)?$/.test(String(u).trim());
