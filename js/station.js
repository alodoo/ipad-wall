// The big temperature from a real thermometer near home: a Meteoclimatic station (amateur network, free, no key),
// read through Alex's Google script (<script url>?estacion=<code>; the browser cannot read the feed itself).
// Open-Meteo's value (a model, which in Valencia follows the hourly forecast) stays when the wall's place is far
// from the station, when the station has said nothing for over 30 minutes, or when its reading looks wrong.

export const STATION = { code: 'ESPVA4600000046021B', name: 'Valencia - Caravaca', lat: 39.4667, lon: -0.35 };
export const STATION_EVERY = 5 * 60000;
export const STATION_MAX_AGE = 30 * 60000;
const NEAR_KM = 15;
const KEY = 'ipad-wall:estacion';

/** Is the wall's place close enough for the station to speak for it? */
export function nearStation(place, st = STATION) {
  if (!place || place.lat == null || place.lon == null) return false;
  const rad = Math.PI / 180;
  const dLat = (place.lat - st.lat) * rad, dLon = (place.lon - st.lon) * rad;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(st.lat * rad) * Math.cos(place.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(a)) <= NEAR_KM;
}

/** The script's answer → { temp, at, name } or null. */
export function parseStation(json) {
  if (!json || json.temperatura == null || json.temperatura === '' || !json.medido) return null;
  const temp = Number(json.temperatura);
  const at = new Date(json.medido);
  if (!Number.isFinite(temp) || temp < -30 || temp > 55 || Number.isNaN(at.getTime())) return null;
  return { temp, at, name: json.nombre || '' };
}

/** The reading if it is fresh: at most 30 minutes old (and not more than 5 minutes ahead of the wall's clock). */
export function freshStation(s, now) {
  if (!s?.at) return null;
  const age = now.getTime() - new Date(s.at).getTime();
  return age <= STATION_MAX_AGE && age >= -5 * 60000 ? s : null;
}

/** The current conditions with the measured temperature; the model's feels-like moves by the same difference. */
export function withStation(current, s, now) {
  if (!current) return current;
  const model = current.model ?? { temp: current.temp, feels: current.feels };
  const f = model.temp == null ? null : freshStation(s, now);
  const temp = f ? Math.round(f.temp) : model.temp;
  const feels = model.feels == null ? model.feels : model.feels + (temp - model.temp);
  return Object.assign(current, { model, temp, feels, measured: !!f });
}

export async function fetchStation(scriptUrl, code = STATION.code) {
  const res = await fetch(`${scriptUrl}${scriptUrl.includes('?') ? '&' : '?'}estacion=${encodeURIComponent(code)}`, { cache: 'no-store', redirect: 'follow' });
  if (!res.ok) throw new Error(`Estación ${res.status}`);
  const s = parseStation(await res.json());
  if (s) try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage full */ }
  return s;
}

/** The last reading, so the hourly reload does not fall back to the model for a moment. */
export function loadCachedStation() {
  try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); return s ? { ...s, at: new Date(s.at) } : null; } catch { return null; }
}
