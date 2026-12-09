// Change or delete a calendar event from the wall (Vistazo: tap an event › ⋯).
// The Google script does the work: ?cambia=… and ?borra=… (docs/pared-calendario.gs).

const pad = (n) => String(n).padStart(2, '0');
export const dateValue = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const timeValue = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
const DAY = 86400000;

/** Only events the newer script sends with an id, and not from read-only calendars (holidays, birthdays). */
export const canEdit = (e) => !!e?.id && e.editable !== false;

/** What the form says, as the new event: { title, start, end, allDay } or { error }. */
export function fromForm(e, { title, day, from, to }) {
  const t = String(title ?? '').trim().slice(0, 120);
  if (!t) return { error: 'Falta el título.' };
  const [y, m, d] = String(day ?? '').split('-').map(Number);
  if (!y || !m || !d) return { error: 'Falta el día.' };
  if (e.allDay) {
    const days = Math.max(1, Math.round((e.end - e.start) / DAY));
    return { title: t, start: new Date(y, m - 1, d), end: new Date(y, m - 1, d + days), allDay: true, days };
  }
  const hm = (s) => { const x = /^(\d{1,2}):(\d{2})/.exec(String(s ?? '')); return x ? [Number(x[1]), Number(x[2])] : null; };
  const a = hm(from);
  if (!a) return { error: 'Falta la hora.' };
  const start = new Date(y, m - 1, d, a[0], a[1]);
  const b = hm(to);
  let end = b ? new Date(y, m - 1, d, b[0], b[1]) : null;
  if (!end || end.getTime() === start.getTime()) end = new Date(start.getTime() + Math.max(15 * 60000, e.end - e.start));
  else if (end < start) end = new Date(end.getTime() + DAY); // ends after midnight
  return { title: t, start, end, allDay: false };
}

export const changed = (e, n) => n.title !== e.title || n.start.getTime() !== e.start.getTime() || n.end.getTime() !== e.end.getTime();

const q = (o) => Object.entries(o).filter(([, v]) => v != null).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');

/** The occurrence is found by its id and start: for a repeating event only that day changes. */
export const deleteQuery = (e) => q({ borra: e.id, inicio: e.start.toISOString() });
export const editQuery = (e, n) => q({
  cambia: e.id, inicio: e.start.toISOString(), titulo: n.title,
  ...(n.allDay ? { dia: dateValue(n.start), dias: n.days ?? 1 } : { empieza: n.start.toISOString(), acaba: n.end.toISOString() }),
});

async function call(url, query) {
  const res = await fetch(`${url}?${query}`, { cache: 'no-store' });
  return res.json();
}
export const deleteEvent = (url, e) => call(url, deleteQuery(e));
export const editEvent = (url, e, n) => call(url, editQuery(e, n));

/** A short sentence for what went wrong (j: the script's answer, or null when it did not answer). */
export function problem(j) {
  if (!j) return 'No hay conexión con Google. Prueba otra vez.';
  if (Array.isArray(j.eventos)) return 'Falta poner el script nuevo de Google (docs/calendario.md).';
  const err = String(j.error ?? '');
  if (err === 'no-encontrado') return 'Ese evento ya no está en el calendario.';
  if (/permis|permission|access|acceso|not allowed|no tienes/i.test(err)) return 'Google no deja cambiar este evento: es de un calendario que no es tuyo.';
  return err ? `Google dice: ${err}` : 'No ha salido bien. Prueba otra vez.';
}
