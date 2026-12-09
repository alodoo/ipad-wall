// Data and plain-language summaries for the rotating cards. Pure functions are tested;
// fetchers keep the last good answer in localStorage so the wall survives a WiFi drop.
import { fmtTime } from './time.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const pad = (n) => String(n).padStart(2, '0');

/* ---------- sunset ---------- */

const SUNSET_VERDICTS = ['Gris, poco que ver', 'Limpio, sin mucho color', 'Algo de color', 'Pinta bonito', 'Pinta espectacular'];

/** Rough sunset quality from cloud layers (%) and rain probability at sunset time. */
export function sunsetScore({ low = 0, mid = 0, high = 0, prob = 0 }) {
  low ??= 0; mid ??= 0; high ??= 0; prob ??= 0;
  const canvas = Math.max(high, mid * 0.8); // clouds up high catch the colour
  let score = 1;
  if (canvas >= 25 && canvas <= 75) score += 2;
  else if (canvas >= 10 && canvas <= 90) score += 1;
  if (low < 15 && canvas >= 20 && canvas <= 85) score += 1; // clear horizon lets the light through
  if (low > 60) score -= 2;
  else if (low >= 30) score -= 1;
  if (prob > 50) score -= 1;
  score = clamp(score, 0, 4);

  let reason;
  if (low > 60) reason = 'Nubes bajas tapando el horizonte.';
  else if (prob > 50) reason = 'Probable lluvia a esa hora.';
  else if (canvas < 10) reason = 'Cielo despejado: sol limpio, pocos colores.';
  else if (canvas > 90) reason = 'Muy cubierto por arriba.';
  else if (low >= 30) reason = 'Algunas nubes bajas en el horizonte.';
  else if (score >= 3) reason = 'Nubes altas y horizonte despejado.';
  else reason = 'Algunas nubes para dar color.';
  let verdict = SUNSET_VERDICTS[score];
  if (score === 1 && canvas > 90) verdict = 'Tapado, poco color';
  return { score, verdict, reason };
}

/** Today's sunset if it is still ahead, otherwise tomorrow's. */
export function sunsetFor(f, now) {
  const days = f?.daily ?? [];
  let i = days.findIndex((d) => sameDay(d.date, now));
  if (i === -1) return null;
  if (days[i].sunset && now > days[i].sunset) i += 1;
  const day = days[i];
  if (!day?.sunset) return null;
  const hourStart = new Date(day.sunset); hourStart.setMinutes(0, 0, 0);
  const h = f.hourly.find((x) => x.time.getTime() === hourStart.getTime()) ?? {};
  return { time: day.sunset, tomorrow: !sameDay(day.date, now), visibility: h.vis ?? null, ...sunsetScore(h) };
}

/* ---------- hourly strip ---------- */

/** Like the iOS Weather app: "Ahora", then hours, with sunrise/sunset slotted in. */
export function hourlyStrip(f, now, count = 12) {
  if (!f) return [];
  const thisHour = new Date(now); thisHour.setMinutes(0, 0, 0);
  const cur = f.hourly.find((x) => x.time.getTime() === thisHour.getTime());
  const items = [{
    kind: 'hour', label: 'Ahora', time: now, code: f.current.code, isDay: f.current.isDay,
    temp: f.current.temp, prob: cur?.prob ?? 0,
  }];
  const later = f.hourly.filter((x) => x.time > now).slice(0, count + 2).map((x) => ({
    kind: 'hour', label: pad(x.time.getHours()), time: x.time, code: x.code,
    isDay: x.isDay ?? true, temp: x.temp, prob: x.prob,
  }));
  const end = later.length ? later[later.length - 1].time : now;
  const sun = [];
  for (const d of f.daily) {
    if (d.sunrise > now && d.sunrise < end) sun.push({ kind: 'sun', event: 'Amanecer', label: fmtTime(d.sunrise), time: d.sunrise });
    if (d.sunset > now && d.sunset < end) sun.push({ kind: 'sun', event: 'Puesta del sol', label: fmtTime(d.sunset), time: d.sunset });
  }
  return [items[0], ...[...later, ...sun].sort((a, b) => a.time - b.time)].slice(0, count);
}

/* ---------- boat ---------- */

export const MARINAS = [
  { id: 'rcnv', name: 'Real Club Náutico de Valencia', short: 'RCNV', lat: 39.4436, lon: -0.327, seaLat: 39.43, seaLon: -0.29 },
  { id: 'marina-valencia', name: 'Marina de Valencia', short: 'Marina de Valencia', lat: 39.46, lon: -0.324, seaLat: 39.46, seaLon: -0.29 },
  { id: 'saplaya', name: 'Port Saplaya', short: 'Port Saplaya', lat: 39.511, lon: -0.324, seaLat: 39.51, seaLon: -0.29 },
  { id: 'farnals', name: 'Pobla de Farnals', short: 'Pobla de Farnals', lat: 39.559, lon: -0.283, seaLat: 39.56, seaLon: -0.25 },
  { id: 'sagunt', name: 'Port de Sagunt', short: 'Sagunt', lat: 39.64, lon: -0.215, seaLat: 39.63, seaLon: -0.18 },
  { id: 'cullera', name: 'Port de Cullera', short: 'Cullera', lat: 39.164, lon: -0.239, seaLat: 39.16, seaLon: -0.2 },
];

const CARDINAL = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
export const cardinal = (deg) => CARDINAL[Math.round((((deg % 360) + 360) % 360) / 45) % 8];

/** verde: gusts ≤ 18 kn and waves ≤ 0.6 m; ambar: ≤ 25 kn and ≤ 1.2 m; rojo: more. */
export function boatLevel({ gust = 0, wave = 0 }) {
  if (gust <= 18 && wave <= 0.6) return 'verde';
  if (gust <= 25 && wave <= 1.2) return 'ambar';
  return 'rojo';
}

/** Daytime (09–19 h) maxima for today and the next two days. */
export function boatDays(wind, waves, now) {
  const out = [];
  const start = new Date(now); start.setHours(0, 0, 0, 0);
  if (now.getHours() > 19) start.setDate(start.getDate() + 1);
  for (let k = 0; k < 3; k++) {
    const day = new Date(start); day.setDate(start.getDate() + k);
    const hours = wind.filter((x) => sameDay(x.time, day) && x.time.getHours() >= 9 && x.time.getHours() <= 19);
    if (!hours.length) continue;
    const top = hours.reduce((a, b) => (b.gust > a.gust ? b : a));
    const waveVals = waves.filter((x) => sameDay(x.time, day) && x.time.getHours() >= 9 && x.time.getHours() <= 19 && x.wave != null).map((x) => x.wave);
    const wave = waveVals.length ? Math.max(...waveVals) : 0;
    const gust = Math.round(top.gust), windMax = Math.round(Math.max(...hours.map((x) => x.wind)));
    out.push({ date: day, gust, wind: windMax, wave: Math.round(wave * 10) / 10, dir: cardinal(top.dir ?? 0), level: boatLevel({ gust, wave }) });
  }
  return out;
}

/** "Mejor de 9 a 15 h", "Bien todo el día" or null when no daytime hour is green. */
export function bestBoatWindow(wind, waves, day) {
  const hours = wind.filter((x) => sameDay(x.time, day) && x.time.getHours() >= 9 && x.time.getHours() <= 19);
  if (!hours.length) return null;
  const waveAt = (t) => waves.find((w) => w.time.getTime() === t.getTime())?.wave ?? 0;
  const green = hours.map((x) => boatLevel({ gust: x.gust, wave: waveAt(x.time) }) === 'verde');
  if (green.every(Boolean)) return 'Bien todo el día';
  let best = null, start = null;
  green.forEach((g, i) => {
    if (g && start === null) start = i;
    if ((!g || i === green.length - 1) && start !== null) {
      const end = g ? i : i - 1;
      if (!best || end - start > best[1] - best[0]) best = [start, end];
      start = null;
    }
  });
  if (!best) return null;
  return `Mejor de ${hours[best[0]].time.getHours()} a ${hours[best[1]].time.getHours() + 1} h`;
}

/* ---------- air, UV, pollen ---------- */

export function aqiLabel(aqi) {
  if (aqi == null) return null;
  if (aqi <= 20) return 'Buena';
  if (aqi <= 40) return 'Razonable';
  if (aqi <= 60) return 'Moderada';
  if (aqi <= 80) return 'Mala';
  if (aqi <= 100) return 'Muy mala';
  return 'Extremadamente mala';
}

export function uvLabel(uv) {
  if (uv == null) return null;
  if (uv < 3) return 'Bajo';
  if (uv < 6) return 'Moderado';
  if (uv < 8) return 'Alto';
  if (uv < 11) return 'Muy alto';
  return 'Extremo';
}

// traffic lights, same colours as the boat card
export const aqiLevel = (aqi) => (aqi == null ? null : aqi <= 40 ? 'verde' : aqi <= 60 ? 'ambar' : 'rojo');
export const uvLevel = (uv) => (uv == null ? null : uv < 3 ? 'verde' : uv < 6 ? 'ambar' : 'rojo');
export const pollenLevel = (p) => (!p ? null : p.level === 'bajo' ? 'verde' : p.level === 'moderado' ? 'ambar' : 'rojo');

/**
 * Something about the air worth a card on the wall: very poor air (European AQI > 80), UV 6 or more today ("alto" on
 * the opticians' UV guide),
 * or very high pollen (≥ 100 grains/m³). Anything milder is not shown.
 */
export function airIsSerious(air, forecast, now) {
  const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const uv = forecast?.daily?.find((x) => sameDay(x.date, now))?.uvMax;
  const pollen = pollenSummary(air);
  return (air?.european_aqi ?? 0) > 80 || (uv ?? 0) >= 6 || (pollen?.value ?? 0) >= 100;
}

/** Hours today with UV ≥ 3, as "11:00–16:00", or null. */
export function uvWindow(hourly, now) {
  const hrs = (hourly ?? []).filter((x) => sameDay(x.time, now) && Math.round(x.uv ?? 0) >= 3);
  if (!hrs.length) return null;
  const end = new Date(hrs[hrs.length - 1].time.getTime() + 3600000);
  return `${fmtTime(hrs[0].time)}–${fmtTime(end)}`;
}

const POLLEN = { grass_pollen: 'gramíneas', olive_pollen: 'olivo', birch_pollen: 'abedul', alder_pollen: 'aliso', mugwort_pollen: 'artemisa', ragweed_pollen: 'ambrosía' };

/** Strongest pollen right now, or null when there is no data (out of season). */
export function pollenSummary(current) {
  let best = null;
  for (const [key, name] of Object.entries(POLLEN)) {
    const v = current?.[key];
    if (v == null) continue;
    if (!best || v > best.value) best = { name, value: v };
  }
  if (!best) return null;
  best.level = best.value < 10 ? 'bajo' : best.value < 50 ? 'moderado' : 'alto';
  return best;
}

/* ---------- electricity price (PVPC, Red Eléctrica) ---------- */

export function priceSeries(ree) {
  const pvpc = ree?.included?.find((x) => x.type === 'PVPC');
  return (pvpc?.attributes?.values ?? []).map((v) => ({ time: new Date(v.datetime), value: Math.round(v.value) / 1000 }));
}

/** Cheapest run of `hours` consecutive hours that has not started yet (current hour counts). */
export function cheapestWindow(series, now, hours = 2) {
  const from = new Date(now); from.setMinutes(0, 0, 0);
  const ahead = series.filter((x) => x.time >= from && sameDay(x.time, now));
  let best = null;
  for (let i = 0; i + hours <= ahead.length; i++) {
    const run = ahead.slice(i, i + hours);
    if (run[hours - 1].time - run[0].time !== (hours - 1) * 3600000) continue;
    const avg = run.reduce((a, b) => a + b.value, 0) / hours;
    if (!best || avg < best.avg) best = { start: run[0].time, end: new Date(run[0].time.getTime() + hours * 3600000), avg };
  }
  return best;
}

export function priceLevel(value, series) {
  const v = series.map((x) => x.value).sort((a, b) => a - b);
  if (!v.length) return null;
  const q = (p) => v[Math.min(v.length - 1, Math.floor(v.length * p))];
  if (value < q(1 / 3)) return 'barata';
  if (value > q(2 / 3)) return 'cara';
  return 'media';
}

/* ---------- countdowns ---------- */

export function countdowns(events, now) {
  const today = new Date(now); today.setHours(0, 0, 0, 0);
  return (events ?? [])
    .map((e) => {
      const [y, m, d] = String(e.date).split('-').map(Number);
      const days = Math.round((new Date(y, (m || 1) - 1, d || 1) - today) / 86400000);
      return { name: e.name, date: e.date, days };
    })
    .filter((e) => e.name && e.days >= 0)
    .sort((a, b) => a.days - b.days)
    .map((e) => ({ ...e, text: e.days === 0 ? 'Es hoy' : e.days === 1 ? 'Mañana' : `Faltan ${e.days} días` }));
}

/* ---------- fetchers with a small cache ---------- */

const KEY = 'ipad-wall:extras';
function cacheGet(name) {
  try { return JSON.parse(localStorage.getItem(KEY))?.[name] ?? null; } catch { return null; }
}
function cachePut(name, value) {
  try {
    const all = JSON.parse(localStorage.getItem(KEY)) ?? {};
    all[name] = { at: Date.now(), value };
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch { /* storage full or blocked */ }
}

async function getJson(url) {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

/** Returns fresh data, or the cached copy when offline. key identifies place-dependent data. */
async function cached(name, key, load) {
  try {
    const value = await load();
    cachePut(name, { key, data: value });
    return value;
  } catch (e) {
    console.warn(name, e);
    const c = cacheGet(name);
    return c?.value?.key === key ? c.value.data : null;
  }
}

const unixToDate = (s) => new Date(s * 1000);

export function fetchAir(lat, lon) {
  return cached('air', `${lat},${lon}`, async () => {
    const p = new URLSearchParams({
      latitude: lat.toFixed(3), longitude: lon.toFixed(3), timezone: 'auto',
      current: `european_aqi,${Object.keys(POLLEN).join(',')}`,
    });
    const j = await getJson(`https://air-quality-api.open-meteo.com/v1/air-quality?${p}`);
    return j.current ?? null;
  });
}

export function fetchBoat(marina) {
  return cached('boat', marina.id, async () => {
    const pw = new URLSearchParams({
      latitude: marina.lat, longitude: marina.lon, hourly: 'wind_speed_10m,wind_gusts_10m,wind_direction_10m',
      wind_speed_unit: 'kn', timezone: 'auto', timeformat: 'unixtime', forecast_days: '3',
    });
    const pm = new URLSearchParams({
      latitude: marina.seaLat, longitude: marina.seaLon, hourly: 'wave_height,sea_surface_temperature', timezone: 'auto', timeformat: 'unixtime', forecast_days: '3',
    });
    const [w, m] = await Promise.all([
      getJson(`https://api.open-meteo.com/v1/forecast?${pw}`),
      getJson(`https://marine-api.open-meteo.com/v1/marine?${pm}`).catch(() => null),
    ]);
    return {
      wind: w.hourly.time.map((t, i) => ({ t, wind: w.hourly.wind_speed_10m[i], gust: w.hourly.wind_gusts_10m[i], dir: w.hourly.wind_direction_10m[i] })),
      waves: m ? m.hourly.time.map((t, i) => ({ t, wave: m.hourly.wave_height[i], sst: m.hourly.sea_surface_temperature?.[i] ?? null })) : [],
    };
  });
}

/** Rebuild Date objects after JSON caching. */
export function boatFromData(d) {
  if (!d) return null;
  return {
    wind: d.wind.map((x) => ({ ...x, time: unixToDate(x.t) })),
    waves: d.waves.map((x) => ({ ...x, time: unixToDate(x.t) })),
  };
}

const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export function fetchPrices(now) {
  const today = ymd(now);
  return cached('prices', today, async () => {
    // from yesterday (the moving bar looks 11 hours back) to tomorrow (out about 20:15)
    const yesterday = new Date(now); yesterday.setDate(now.getDate() - 1);
    const tomorrow = new Date(now); tomorrow.setDate(now.getDate() + 1);
    const p = new URLSearchParams({ start_date: `${ymd(yesterday)}T00:00`, end_date: `${ymd(tomorrow)}T23:59`, time_trunc: 'hour' });
    return getJson(`https://apidatos.ree.es/es/datos/mercados/precios-mercados-tiempo-real?${p}`);
  });
}
