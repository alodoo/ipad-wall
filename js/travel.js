// "Próximo": the next event of the day and, when it has a place, how long the drive is and when to leave.
// The drive time comes from the Google script (Maps), for the next event with a place in the next 24 h.
import { fmtTime } from './time.js';

export const MARGIN_MIN = 5; // time to get out of the door

/** Next timed event that has not started yet, within `hours`. */
export function nextOuting(events, now, hours = 24) {
  const end = now.getTime() + hours * 3600000;
  return events.find((e) => !e.allDay && e.start > now && e.start.getTime() <= end) ?? null;
}

/** When to leave to arrive on time. */
export function leaveAt(start, minutes, margin = MARGIN_MIN) {
  return new Date(start.getTime() - (minutes + margin) * 60000);
}

/** The script's trip, only if it is about this event. */
export function tripFor(ev, json) {
  if (!ev || !json || typeof json.min !== 'number' || !json.inicio) return null;
  if (new Date(json.inicio).getTime() !== ev.start.getTime()) return null;
  return { min: Math.max(1, Math.round(json.min)), km: typeof json.km === 'number' ? json.km : null };
}

/**
 * The travel line under the next event: { text, state } with state 'later' | 'soon' | 'now', or the place alone
 * ('place') while the drive time is unknown, or null when there is nothing to say.
 */
export function travelLine(ev, trip, now) {
  if (!ev || now >= ev.start) return null;
  if (!trip) return ev.place ? { text: ev.place, state: 'place' } : null;
  const leave = leaveAt(ev.start, trip.min);
  const drive = `${trip.min} min en coche`;
  if (now >= leave) return { text: `Sal ya · ${drive}`, state: 'now' };
  if (leave - now <= 60 * 60000) return { text: `Sal a las ${fmtTime(leave)} · ${drive}`, state: 'soon' };
  return { text: `${drive} · sal a las ${fmtTime(leave)}`, state: 'later' };
}

/** "Hoy, 11:30" / "Mañana, 9:00" / "El sábado, 18:00", plus the place when there is one. */
export function whenLine(ev, now) {
  const pad = (n) => String(n).padStart(2, '0');
  const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const tomorrow = new Date(now); tomorrow.setDate(tomorrow.getDate() + 1);
  const day = ymd(ev.start) === ymd(now) ? 'Hoy'
    : ymd(ev.start) === ymd(tomorrow) ? 'Mañana'
    : `El ${new Intl.DateTimeFormat('es-ES', { weekday: 'long' }).format(ev.start)}`;
  return `${day}, ${fmtTime(ev.start)}`;
}

export async function fetchTrip(scriptUrl, place) {
  const res = await fetch(`${scriptUrl}?viaje=1&desde=${place.lat.toFixed(4)},${place.lon.toFixed(4)}`, { cache: 'no-store' });
  return res.json();
}

/** Example trip for the test layout until the script can compute drives. */
export const DEMO_TRIP_MIN = 25;
