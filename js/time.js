const pad = (n) => String(n).padStart(2, '0');

export function fmtTime(date) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

const dateFmt = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
const dayFmt = new Intl.DateTimeFormat('es-ES', { weekday: 'short' });

export function fmtDate(date) {
  const s = dateFmt.format(date);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function fmtWeekday(date) {
  const s = dayFmt.format(date).replace('.', '');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const toMinutes = (hhmm) => {
  const [h, m] = String(hhmm).split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
};

/** True when `now` falls inside the from–to window. Windows may cross midnight. */
export function isNight(now, from, to) {
  const m = now.getHours() * 60 + now.getMinutes();
  const a = toMinutes(from), b = toMinutes(to);
  if (a === b) return false;
  return a < b ? m >= a && m < b : m >= a || m < b;
}

/** "en 1 h 20 min" / "en 35 min" */
export function fmtIn(ms) {
  const mins = Math.max(1, Math.round(ms / 60000));
  if (mins < 60) return `en ${mins} min`;
  const h = Math.floor(mins / 60), r = mins % 60;
  return r ? `en ${h} h ${r} min` : `en ${h} h`;
}

/**
 * Reload once each new hour so the wall picks up app updates.
 * Waits at least 10 minutes after loading and never while settings are open.
 */
export function shouldReload(now, loadedAt, settingsOpen) {
  if (settingsOpen) return false;
  if (now - loadedAt < 10 * 60000) return false;
  const hourStart = (d) => Math.floor(d.getTime() / 3600000);
  return hourStart(now) !== hourStart(loadedAt);
}

/** Opacity of the black night layer just after night mode ends: 1 → 0 over `minutes`. */
export function dawnFade(now, to, minutes = 20) {
  const diff = (now.getHours() * 60 + now.getMinutes() - toMinutes(to) + 1440) % 1440;
  return diff < minutes ? Math.round((1 - diff / minutes) * 100) / 100 : 0;
}

/** Extra darkness in the `minutes` before night mode starts, up to `max`. */
export function eveningDim(now, from, minutes = 90, max = 0.4) {
  const before = (toMinutes(from) - (now.getHours() * 60 + now.getMinutes()) + 1440) % 1440;
  return before > 0 && before < minutes ? Math.round(max * (1 - before / minutes) * 1000) / 1000 : 0;
}
