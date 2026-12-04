import { fmtTime } from './time.js';

const TEXT = {
  0: 'Despejado', 1: 'Casi despejado', 2: 'Algunas nubes', 3: 'Nublado',
  45: 'Niebla', 48: 'Niebla',
  51: 'Llovizna débil', 53: 'Llovizna', 55: 'Llovizna intensa',
  56: 'Llovizna helada', 57: 'Llovizna helada',
  61: 'Lluvia débil', 63: 'Lluvia', 65: 'Lluvia fuerte',
  66: 'Lluvia helada', 67: 'Lluvia helada',
  71: 'Nieve débil', 73: 'Nieve', 75: 'Nieve intensa', 77: 'Nieve granulada',
  80: 'Chubascos débiles', 81: 'Chubascos', 82: 'Chubascos fuertes',
  85: 'Chubascos de nieve', 86: 'Chubascos de nieve',
  95: 'Tormenta', 96: 'Tormenta con granizo', 99: 'Tormenta con granizo',
};

export function weatherText(code) {
  return TEXT[code] ?? 'Tiempo variable';
}

/** Icon family for a WMO code. */
export function weatherKind(code, isDay = true) {
  if (code === 0 || code === 1) return isDay ? 'sun' : 'moon';
  if (code === 2) return isDay ? 'partly' : 'partly-night';
  if (code === 3) return 'cloud';
  if (code === 45 || code === 48) return 'fog';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  if (code >= 95) return 'storm';
  if (code >= 51) return 'rain';
  return 'cloud';
}

const RAIN_MM = 0.1;

export function buildUrl(lat, lon) {
  const p = new URLSearchParams({
    latitude: lat.toFixed(4),
    longitude: lon.toFixed(4),
    current: 'temperature_2m,apparent_temperature,weather_code,is_day,precipitation,wind_speed_10m',
    minutely_15: 'precipitation',
    hourly: 'temperature_2m,weather_code,precipitation_probability,precipitation,is_day,cloud_cover_low,cloud_cover_mid,cloud_cover_high,uv_index,visibility',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,wind_speed_10m_max,precipitation_probability_max,uv_index_max,sunrise,sunset',
    timezone: 'auto',
    timeformat: 'unixtime',
    forecast_days: '7',
    forecast_minutely_15: '16',
    past_minutely_15: '2',
  });
  return `https://api.open-meteo.com/v1/forecast?${p}`;
}

const d = (s) => (s == null ? null : new Date(s * 1000));
const r = (n) => (n == null ? null : Math.round(n));

export function normalizeForecast(j) {
  const c = j.current ?? {};
  const m = j.minutely_15 ?? { time: [], precipitation: [] };
  const h = j.hourly ?? { time: [] };
  const dl = j.daily ?? { time: [] };
  return {
    current: {
      time: d(c.time), temp: r(c.temperature_2m), feels: r(c.apparent_temperature),
      code: c.weather_code, isDay: c.is_day !== 0, precip: c.precipitation ?? 0, wind: r(c.wind_speed_10m),
    },
    minutely: m.time.map((t, i) => ({ time: d(t), precip: m.precipitation?.[i] ?? 0 })),
    hourly: h.time.map((t, i) => ({
      time: d(t), temp: r(h.temperature_2m?.[i]), code: h.weather_code?.[i],
      prob: h.precipitation_probability?.[i] ?? 0, precip: h.precipitation?.[i] ?? 0,
      isDay: h.is_day ? h.is_day[i] !== 0 : null,
      low: h.cloud_cover_low?.[i] ?? null, mid: h.cloud_cover_mid?.[i] ?? null, high: h.cloud_cover_high?.[i] ?? null,
      uv: h.uv_index?.[i] ?? null, vis: h.visibility?.[i] ?? null,
    })),
    daily: dl.time.map((t, i) => ({
      date: d(t), code: dl.weather_code?.[i], max: r(dl.temperature_2m_max?.[i]), min: r(dl.temperature_2m_min?.[i]),
      prob: dl.precipitation_probability_max?.[i] ?? 0, uvMax: dl.uv_index_max?.[i] ?? null,
      feelsMax: r(dl.apparent_temperature_max?.[i]), feelsMin: r(dl.apparent_temperature_min?.[i]), windMax: r(dl.wind_speed_10m_max?.[i]),
      sunrise: d(dl.sunrise?.[i]), sunset: d(dl.sunset?.[i]),
    })),
  };
}

const isRainCode = (code) => code >= 51 && code <= 99 && !(code >= 71 && code <= 77) && code !== 85 && code !== 86;

/** One plain sentence about rain: now, next hour, or the next six hours. */
export function rainOutlook(f, now) {
  const slot = 15 * 60000;
  const nowSlot = f.minutely.find((s) => s.time <= now && now < s.time.getTime() + slot);
  const measuredNow = (f.current.precip ?? 0) >= RAIN_MM || (nowSlot && nowSlot.precip >= RAIN_MM);
  if (measuredNow || isRainCode(f.current.code)) {
    // only predict the end when the 15-minute data actually shows rain now
    const dry = measuredNow && f.minutely.find((s) => s.time > now && s.precip < RAIN_MM);
    if (dry && dry.time - now <= 60 * 60000) return `Está lloviendo. Parará hacia las ${fmtTime(dry.time)}.`;
    return 'Está lloviendo ahora.';
  }
  const soon = f.minutely.find((s) => s.time > now && s.time - now <= 60 * 60000 && s.precip >= RAIN_MM);
  if (soon) {
    const mins = Math.max(5, Math.round((soon.time - now) / 300000) * 5);
    return `Empezará a llover en unos ${mins} min.`;
  }
  const later = f.hourly.find((hh) => hh.time > now && hh.time - now <= 6 * 3600000 && (hh.prob >= 50 || hh.precip >= 0.2));
  if (later) return `Puede llover hacia las ${fmtTime(later.time)} (${later.prob} %).`;
  return 'No se espera lluvia en las próximas horas.';
}

const sameDayW = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/** One practical line for the rest of today: umbrella, jacket, heat or wind. Empty when there is nothing to say. */
export function adviceLine(f, now, { ignoreRain = false } = {}) {
  const h = now.getHours();
  if (h < 6 || h >= 21 || !f) return '';
  const today = f.daily?.find((d) => sameDayW(d.date, now));
  if (!today) return '';
  const rain = !ignoreRain && f.hourly.find((x) => x.time > now && sameDayW(x.time, now) && x.time.getHours() <= 22 && (x.prob >= 50 || x.precip >= 0.3));
  const feels = today.feelsMax ?? today.max;
  const cold = feels != null && feels <= 9 ? 'abrigo' : feels != null && feels <= 15 ? 'chaqueta' : null;
  const top = `no pasará de ${today.max}°`;
  if (rain && cold) return `Paraguas y ${cold}: lluvia hacia las ${fmtTime(rain.time)} y ${top}.`;
  if (rain) return `Coge paraguas: puede llover hacia las ${fmtTime(rain.time)}.`;
  if (cold === 'abrigo') return `Abrígate bien: ${top}.`;
  if (cold === 'chaqueta') return `Ponte chaqueta: ${top}.`;
  if (today.max >= 31) return `Hace calor: hasta ${today.max}°. Bebe agua.`;
  if ((today.windMax ?? 0) >= 40) return 'Lleva algo de abrigo: rachas de viento fuertes.';
  return '';
}

/** Sentence for tomorrow. */
export function tomorrowText(day) {
  if (!day) return '';
  const rain = day.prob >= 30 ? ` ${day.prob} % de probabilidad de lluvia.` : '';
  return `${weatherText(day.code)}, entre ${day.min}° y ${day.max}°.${rain}`;
}

/** Empty when data is fresh; a note when the last good fetch is old. */
export function staleNote(fetchedAt, now, maxAgeMin = 45) {
  if (!fetchedAt) return 'Sin conexión.';
  return now - fetchedAt > maxAgeMin * 60000 ? `Sin conexión. Datos de las ${fmtTime(fetchedAt)}.` : '';
}

const CACHE_KEY = 'ipad-wall:forecast';

export function loadCachedForecast() {
  try {
    const raw = JSON.parse(localStorage.getItem(CACHE_KEY));
    if (!raw) return null;
    return { forecast: normalizeForecast(raw.json), fetchedAt: new Date(raw.fetchedAt), key: raw.key };
  } catch { return null; }
}

export async function fetchForecast(lat, lon) {
  const res = await fetch(buildUrl(lat, lon), { cache: 'no-store' });
  if (!res.ok) throw new Error(`Open-Meteo ${res.status}`);
  const json = await res.json();
  const fetchedAt = new Date();
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ json, fetchedAt: fetchedAt.getTime(), key: `${lat},${lon}` }));
  } catch { /* storage full or blocked: keep going */ }
  return { forecast: normalizeForecast(json), fetchedAt };
}

/** A street address rather than a town: it has a number or starts like a street. */
export function looksLikeAddress(q) {
  return /\d/.test(q) || /^(c\/|calle|carrer|avda\.?|avenida|av\.|plaza|pza\.?|pla[çc]a|paseo|passeig|camino|cam[ií]|ronda|traves[ií]a)\s/i.test(q.trim());
}

const streetName = (road, number) => (road ? `${road}${number ? `, ${number}` : ''}` : '');

/** One OpenStreetMap (Nominatim) result as a place. */
export function placeFromNominatim(x) {
  const a = x.address ?? {};
  const town = a.city ?? a.town ?? a.village ?? a.municipality ?? '';
  return {
    name: streetName(a.road ?? a.pedestrian, a.house_number) || x.name || String(x.display_name ?? '').split(',')[0],
    region: [[a.postcode, town].filter(Boolean).join(' '), a.country].filter(Boolean).join(', '),
    lat: Number(x.lat), lon: Number(x.lon),
  };
}

/** One Photon (komoot) result as a place. */
export function placeFromPhoton(f) {
  const p = f.properties ?? {};
  const [lon, lat] = f.geometry?.coordinates ?? [];
  return {
    name: streetName(p.street, p.housenumber) || p.name || '',
    region: [[p.postcode, p.city ?? p.town ?? p.village].filter(Boolean).join(' '), p.country].filter(Boolean).join(', '),
    lat: Number(lat), lon: Number(lon),
  };
}

const okPlace = (p) => p.name && Number.isFinite(p.lat) && Number.isFinite(p.lon);

/** Street addresses (home, for the drive time): OpenStreetMap first, Photon if that finds nothing. */
export async function searchAddresses(q) {
  try {
    const p = new URLSearchParams({ q, format: 'jsonv2', addressdetails: '1', limit: '5', countrycodes: 'es', 'accept-language': 'es' });
    const res = await fetch(`https://nominatim.openstreetmap.org/search?${p}`);
    if (res.ok) {
      const found = (await res.json()).map(placeFromNominatim).filter(okPlace);
      if (found.length) return found;
    }
  } catch { /* try the other one */ }
  const p = new URLSearchParams({ q, limit: '5', lang: 'es' });
  const res = await fetch(`https://photon.komoot.io/api/?${p}`);
  if (!res.ok) throw new Error(`Photon ${res.status}`);
  return ((await res.json()).features ?? []).map(placeFromPhoton).filter(okPlace);
}

async function searchTowns(name) {
  const p = new URLSearchParams({ name, count: '6', language: 'es', format: 'json' });
  const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${p}`);
  if (!res.ok) throw new Error(`Geocoding ${res.status}`);
  const j = await res.json();
  return (j.results ?? []).map((x) => ({
    name: x.name, lat: x.latitude, lon: x.longitude,
    region: [x.admin2 ?? x.admin1, x.country].filter(Boolean).join(', '),
  }));
}

/** Towns by name, or exact street addresses ("Calle Mayor 3, Valencia"). */
export async function searchPlaces(name) {
  if (looksLikeAddress(name)) {
    const found = await searchAddresses(name).catch(() => []);
    if (found.length) return found;
  }
  const towns = await searchTowns(name);
  if (towns.length || looksLikeAddress(name)) return towns;
  return searchAddresses(name).catch(() => []);
}
