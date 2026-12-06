// Pure helpers for the "Horizonte" layout: how high the sun and the moon are, the hours the horizon covers,
// the sky's mood (weather × light) and the week row.
import { sunPosition } from './earth.js';
import { weatherKind } from './weather.js';
import { aqiLabel, pollenSummary, uvWindow } from './extras.js';

const RAD = Math.PI / 180;

/** Sun's altitude in degrees above the horizon at lat/lon (negative below it). */
export function sunAltitude(date, lat, lon) {
  const s = sunPosition(date);
  const v = Math.sin(lat * RAD) * Math.sin(s.lat * RAD) + Math.cos(lat * RAD) * Math.cos(s.lat * RAD) * Math.cos((lon - s.lon) * RAD);
  return Math.asin(Math.max(-1, Math.min(1, v))) / RAD;
}

/** Moon's altitude in degrees (low-precision lunar theory, within about a degree: plenty for a drawing). */
export function moonAltitude(date, lat, lon) {
  const d = date.getTime() / 864e5 - 0.5 + 2440588 - 2451545; // days since J2000
  const e = RAD * 23.4397;
  const L = RAD * (218.316 + 13.176396 * d), M = RAD * (134.963 + 13.064993 * d), F = RAD * (93.272 + 13.22935 * d);
  const l = L + RAD * 6.289 * Math.sin(M), b = RAD * 5.128 * Math.sin(F);
  const ra = Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l));
  const dec = Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l));
  const H = RAD * (280.16 + 360.9856235 * d) + lon * RAD - ra;
  const phi = lat * RAD;
  return Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H)) / RAD;
}

/** The hours the horizon covers: a little before now, and the next ones. */
export function horizonWindow(now, { before = 2, span = 15 } = {}) {
  const from = new Date(now.getTime() - before * 3600000);
  return { from, to: new Date(from.getTime() + span * 3600000), span };
}

/** Moments in [from, to] where `alt(t)` crosses the horizon, found every 10 minutes and refined. */
export function crossings(alt, from, to, step = 10 * 60000) {
  const out = [];
  let t0 = from.getTime(), a0 = alt(new Date(t0));
  for (let t = t0 + step; t <= to.getTime() + step; t += step) {
    const a1 = alt(new Date(t));
    if ((a0 < 0) !== (a1 < 0)) {
      let lo = t - step, hi = t;
      for (let k = 0; k < 12; k++) { const mid = (lo + hi) / 2; if ((alt(new Date(mid)) < 0) === (a0 < 0)) lo = mid; else hi = mid; }
      out.push({ time: new Date(hi), rising: a1 > a0 });
    }
    a0 = a1;
  }
  return out;
}

/** What the sky looks like: weather from the current code, light from the sun's height. */
export function skyMood(code, sunAlt, morning) {
  const k = code == null ? 'partly' : weatherKind(code, true);
  const weather = k === 'sun' ? 'clear' : k === 'partly' ? 'partly' : k;
  const light = sunAlt > 6 ? 'day' : sunAlt > -6 ? (morning ? 'dawn' : 'dusk') : 'night';
  return { weather, light };
}

const WEEKDAY = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/** Today and the next days, with an icon kind, max/min and the chance of rain when it matters. */
export function weekRow(forecast, now, count = 7) {
  const days = (forecast?.daily ?? []).filter((x) => x.date >= new Date(now.getFullYear(), now.getMonth(), now.getDate()));
  return days.slice(0, count).map((x) => ({
    label: sameDay(x.date, now) ? 'Hoy' : WEEKDAY[x.date.getDay()],
    kind: weatherKind(x.code, true), max: x.max, min: x.min, prob: x.prob >= 30 ? x.prob : null,
  }));
}

/** One line about the air, only when it is serious (bad air, UV 6+, lots of pollen); null otherwise. */
export function airLine(air, forecast, now) {
  const aqi = air?.european_aqi ?? 0;
  if (aqi > 80) return `Calidad del aire ${aqiLabel(aqi).toLowerCase()} hoy`;
  const uv = Math.round((forecast?.daily ?? []).find((x) => sameDay(x.date, now))?.uvMax ?? 0);
  if (uv >= 6) {
    const win = uvWindow(forecast?.hourly, now);
    return `UV ${uv} hoy${win ? `, ${win.replace('–', ' a ')}` : ''}: ponte crema`;
  }
  const p = pollenSummary(air);
  if ((p?.value ?? 0) >= 100) return `Mucho polen de ${p.name.toLowerCase()} hoy`;
  return null;
}
