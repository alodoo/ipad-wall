// The one line of "Horizonte de lejos" (test, ?layout=v4): the single most useful thing to do now, big enough to
// read from the door. Each rule returns a sentence that asks for an action; the first one that applies wins.
// Pure: it gets everything it needs as data, so it can be tested on its own.
import { fmtTime } from './time.js';
import { rainOutlook, adviceLine } from './weather.js';
import { cheapestWindow, priceLevel } from './extras.js';
import { warningText } from './warnings.js';

const H = 3600000;
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const strip = (s) => String(s ?? '').replace(/\.$/, '');
const short = (s, n = 22) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

/** The sea matters on the eve of a weekend day (Friday, Saturday), from March to October (Alex, 9 Dec 2026). */
export const sailingDay = (t) => (t.getDay() === 5 || t.getDay() === 6) && t.getMonth() >= 2 && t.getMonth() <= 9;

/** Morning (5:00–12:59) is about leaving the house; the afternoon and evening about the house and tomorrow. */
export function modeAt(t) {
  const h = t.getHours();
  return h >= 5 && h < 13 ? 'manana' : 'tarde';
}

/** Will it rain (≥ 50 % or a measurable amount) at any hour between `from` and `to`? */
export function rainBetween(f, from, to) {
  if (!f?.hourly) return false;
  const start = new Date(from); start.setMinutes(0, 0, 0);
  return f.hourly.some((h) => h.time >= start && h.time <= to && ((h.prob ?? 0) >= 50 || (h.precip ?? 0) >= 0.3));
}

/** Rain now or within the hour, as an action; null otherwise. */
function rainNow(f, t) {
  const r = rainOutlook(f, t);
  let m = r.match(/^Está lloviendo\. Parará hacia las (\d{1,2}:\d\d)/);
  if (m) return `Llueve hasta las ${m[1]}: si sales, paraguas`;
  if (r.startsWith('Está lloviendo')) return 'Está lloviendo: si sales, paraguas';
  m = r.match(/^Empezará a llover en unos (\d+) min/);
  if (m) return `Lloverá en unos ${m[1]} min: si sales, paraguas`;
  return null;
}

/**
 * The action line: { text, tone, icon, kind } or null when there is nothing worth saying.
 * tone: 'now' (red, do it now), 'soon' (amber), 'rain', 'good' (green), 'plain'.
 * in: { t, forecast, warnings (parsed), next (v2.nextInfo), prices (today's series), sea (boatSummary), lists, events }
 */
export function actionFor({ t, forecast: f = null, warnings = [], next = null, prices = [], sea = null, lists = null, events = [] }) {
  const mode = modeAt(t);
  const h = t.getHours() + t.getMinutes() / 60;
  const soon = (w, hours) => w.from.getTime() <= t.getTime() + hours * H;
  // the coast's warnings belong to the sea column unless they are red
  const serious = warnings.find((w) => w.rank >= 3 && (!w.coastal || w.rank >= 4) && soon(w, 12));
  if (serious) return { kind: 'warning', tone: serious.rank >= 4 || serious.from <= t ? 'now' : 'soon', icon: 'alert', text: warningText(serious, t) };

  // leave for the next thing: with an umbrella if it rains on the way or while there
  const go = next?.go;
  const ev = next?.ev;
  const wet = ev && rainBetween(f, t, new Date(ev.end?.getTime?.() ?? ev.start.getTime() + H));
  const drive = go?.text?.match(/(\d+ min en coche)/)?.[1];
  if (go?.state === 'now') return { kind: 'go', tone: 'now', icon: wet ? 'umbrella' : 'car', text: `Sal ya · ${wet ? 'coge paraguas' : drive}` };
  if (go?.state === 'soon') {
    const at = go.text.match(/Sal a las (\d{1,2}:\d\d)/)?.[1];
    return { kind: 'go', tone: 'soon', icon: wet ? 'umbrella' : 'car', text: `Sal a las ${at} · ${wet ? 'coge paraguas' : drive}` };
  }

  // a reminder (a short event, like the ones the wall's "Apuntar" button makes) from 10 minutes before to 15 after
  const due = events.find((e) => !e.allDay && e.end - e.start <= 30 * 60000 && e.start - t <= 10 * 60000 && t - e.start <= 15 * 60000);
  if (due) return { kind: 'reminder', tone: 'soon', icon: 'bell', text: due.title };

  const mild = warnings.find((w) => w.rank === 2 && !w.coastal && soon(w, 6));
  if (mild) return { kind: 'warning', tone: 'soon', icon: 'alert', text: warningText(mild, t) };

  if (f) { const r = rainNow(f, t); if (r) return { kind: 'rain', tone: 'rain', icon: 'umbrella', text: r }; }

  // later today: when to leave for the next outing, if it is within 3 hours
  const later = go?.state === 'later' && ev && sameDay(ev.start, t) && ev.start - t <= 3 * H
    ? { kind: 'go', tone: 'plain', icon: wet ? 'umbrella' : 'car', text: `${short(ev.title)}: sal a las ${go.text.match(/sal a las (\d{1,2}:\d\d)/)?.[1]}${wet ? ' con paraguas' : ''}` }
    : null;

  const advice = f ? strip(adviceLine(f, t)) : '';
  const adviceAction = advice ? { kind: 'advice', tone: /paraguas/i.test(advice) ? 'rain' : 'plain', icon: /paraguas/i.test(advice) ? 'umbrella' : 'shirt', text: advice } : null;

  if (mode === 'manana') return later ?? adviceAction ?? null;

  // the afternoon and evening: the house and tomorrow
  const today = prices.filter((x) => sameDay(x.time, t));
  const win = today.length ? cheapestWindow(today, t, 2) : null;
  const cheap = win && priceLevel(win.avg, today) === 'barata';
  if (cheap && t >= win.start && t < win.end) {
    return { kind: 'power', tone: 'good', icon: 'bolt', text: `Luz barata hasta las ${win.end.getHours() || 24} h: pon la lavadora` };
  }
  if (later) return later;

  const tomorrow = new Date(t); tomorrow.setDate(tomorrow.getDate() + 1);
  if (h >= 17 && sailingDay(t) && sea?.which === 'Mañana' && sea.level === 'verde') {
    return { kind: 'sea', tone: 'good', icon: 'boat', text: 'Mañana buen día para navegar' };
  }
  // tomorrow's first event is already at the top right (Próximo); the line only adds what to prepare for it
  if (h >= 19) {
    const tw = f?.daily?.find((d) => sameDay(d.date, tomorrow));
    if ((tw?.prob ?? 0) >= 60) {
      const first = events.find((e) => !e.allDay && sameDay(e.start, tomorrow));
      const early = first && first.start.getHours() < 12 ? ` para las ${fmtTime(first.start)}` : '';
      return { kind: 'tomorrow', tone: 'rain', icon: 'umbrella', text: `Mañana llueve: paraguas a mano${early}` };
    }
  }
  if (cheap && win.start - t <= 4 * H) {
    return { kind: 'power', tone: 'plain', icon: 'bolt', text: `Lavadora y lavavajillas, mejor desde las ${win.start.getHours()} h` };
  }
  const compra = lists?.compra ?? [];
  if (h >= 16 && h < 21 && compra.length) {
    const names = compra.slice(0, 2).map((i) => i.title.toLowerCase());
    const rest = compra.length - names.length;
    return { kind: 'shop', tone: 'plain', icon: 'cart', text: `Compra pendiente: ${names.join(rest ? ', ' : ' y ')}${rest ? ` y ${rest} más` : ''}` };
  }
  return adviceAction;
}

/* the line's icons, in the same 32×32 outline style as the weather icons */
const wrap = (inner) => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const ICONS = {
  umbrella: wrap('<path d="M4 15a12 12 0 0 1 24 0z"/><path d="M16 15v10a3 3 0 0 1-6 0"/><path d="M16 3v2"/>'),
  car: wrap('<path d="M6.5 21v-6l2.6-6.2A2 2 0 0 1 11 7.5h10a2 2 0 0 1 1.9 1.3L25.5 15v6"/><path d="M4.5 21h23v3.5h-23z"/><circle cx="10" cy="17.5" r="1.2"/><circle cx="22" cy="17.5" r="1.2"/>'),
  alert: wrap('<path d="M16 4 29 27H3z"/><path d="M16 12v7M16 23h.01"/>'),
  bolt: wrap('<path d="M18 3 7 18h8l-2 11 12-16h-8z"/>'),
  boat: wrap('<path d="M16 4v18M16 5l9 15h-9M16 9l-7 11h7"/><path d="M4 24h24l-3 4H7z"/>'),
  calendar: wrap('<rect x="5" y="7" width="22" height="20" rx="2.5"/><path d="M5 13h22M11 4v6M21 4v6"/>'),
  cart: wrap('<path d="M3 5h4l3 15h14l3-10H8.5"/><circle cx="12" cy="25.5" r="1.8"/><circle cx="22" cy="25.5" r="1.8"/>'),
  shirt: wrap('<path d="M11 4 5 7l-2 7 4 1.5V28h18V15.5L29 14l-2-7-6-3a5 5 0 0 1-10 0z"/>'),
  bell: wrap('<path d="M13 25a3 3 0 0 0 6 0"/><path d="M8 22h16c-1.6-1.6-2.4-3.6-2.4-6v-2.6A5.6 5.6 0 0 0 16 7.8a5.6 5.6 0 0 0-5.6 5.6V16c0 2.4-.8 4.4-2.4 6z"/><path d="M16 4.5v3.3"/>'),
};
export const actionIcon = (name) => ICONS[name] ?? '';
