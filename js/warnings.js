// Weather warnings (AEMET via MeteoAlarm). The browser cannot read the feed directly (CORS),
// so Alex's own Google script fetches it and returns only his zone: <script url>?avisos=<zona>.

const LEVELS = { 2: 'amarillo', 3: 'naranja', 4: 'rojo' };
const TYPES = {
  1: 'viento', 2: 'nieve o hielo', 3: 'tormentas', 4: 'niebla', 5: 'calor', 6: 'frío',
  7: 'fenómenos costeros', 8: 'riesgo de incendio', 9: 'aludes', 10: 'lluvia', 12: 'inundaciones', 13: 'lluvia e inundaciones',
};
export const ZONES = ['Litoral norte de Valencia', 'Litoral sur de Valencia', 'Interior norte de Valencia', 'Interior sur de Valencia'];

const num = (s) => parseInt(String(s ?? '').split(';')[0], 10);
const pad = (n) => String(n).padStart(2, '0');
const hm = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
const ymd = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
const dayFmt = new Intl.DateTimeFormat('es-ES', { weekday: 'long' });

/** Yellow or worse, not over yet, starting within 48 h; most severe first. */
export function parseWarnings(json, now) {
  const list = Array.isArray(json?.avisos) ? json.avisos : [];
  const horizon = now.getTime() + 48 * 3600000;
  return list
    .map((a) => {
      const lvl = num(a.nivel), typ = num(a.tipo);
      const from = new Date(a.inicio), to = new Date(a.fin);
      if (!LEVELS[lvl] || Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) return null;
      return { rank: lvl, level: LEVELS[lvl], type: TYPES[typ] ?? 'otros fenómenos', coastal: typ === 7, from, to };
    })
    .filter((w) => w && w.to > now && w.from.getTime() < horizon)
    .sort((a, b) => b.rank - a.rank || a.from - b.from);
}

function dayWord(d, now) {
  const t = new Date(now); t.setDate(t.getDate() + 1);
  if (ymd(d) === ymd(now)) return 'hoy';
  if (ymd(d) === ymd(t)) return 'mañana';
  return `el ${dayFmt.format(d)}`;
}

export function warningText(w, now) {
  const head = `Aviso ${w.level} por ${w.type}`;
  if (w.from <= now) {
    return ymd(w.to) === ymd(now) ? `${head} hasta las ${hm(w.to)}` : `${head} hasta ${dayWord(w.to, now)} a las ${hm(w.to)}`;
  }
  return ymd(w.from) === ymd(w.to)
    ? `${head} ${dayWord(w.from, now)} de ${hm(w.from)} a ${hm(w.to)}`
    : `${head} desde ${dayWord(w.from, now)} a las ${hm(w.from)}`;
}

const KEY = 'ipad-wall:avisos';

export function loadCachedWarnings(zone) {
  try {
    const c = JSON.parse(localStorage.getItem(KEY));
    return c && c.zone === zone ? c.json : null;
  } catch { return null; }
}

export async function fetchWarnings(scriptUrl, zone) {
  const res = await fetch(`${scriptUrl}${scriptUrl.includes('?') ? '&' : '?'}avisos=${encodeURIComponent(zone)}`, { cache: 'no-store', redirect: 'follow' });
  if (!res.ok) throw new Error(`Avisos ${res.status}`);
  const json = await res.json();
  if (!Array.isArray(json?.avisos)) throw new Error('El script todavía no sabe dar avisos');
  try { localStorage.setItem(KEY, JSON.stringify({ zone, at: Date.now(), json })); } catch { /* storage full */ }
  return json;
}
