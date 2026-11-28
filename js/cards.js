// HTML for the rotating cards. Each builder returns null when it has nothing worth showing.
import { fmtTime, fmtWeekday } from './time.js';
import {
  sunsetFor, boatDays, aqiLabel, uvLabel, uvWindow, pollenSummary,
  priceSeries, cheapestWindow, priceLevel, countdowns,
} from './extras.js';
import { moonPhase } from './moon.js';
import { moonIcon } from './icons.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const euro = (v) => v.toFixed(2).replace('.', ',');
const DIRS = { N: 'el norte', NE: 'el noreste', E: 'el este', SE: 'el sureste', S: 'el sur', SO: 'el suroeste', O: 'el oeste', NO: 'el noroeste' };
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

const head = (title, meta = '') => `<header class="card-head"><span class="card-title">${title}</span><span>${meta}</span></header>`;

export function sunsetCard(forecast, now) {
  const s = sunsetFor(forecast, now);
  if (!s) return null;
  const dots = [0, 1, 2, 3].map((i) => `<i class="${i < s.score ? 'on' : ''}"></i>`).join('');
  return `<article class="card card-sunset">
    ${head('Puesta de sol', `${s.tomorrow ? 'Mañana' : 'Hoy'}, ${fmtTime(s.time)}`)}
    <p class="card-big">${s.verdict}</p>
    <div class="score" aria-label="${s.score} de 4">${dots}</div>
    <p class="card-note">${s.reason}</p>
  </article>`;
}

const BOAT_WORDS = { verde: 'Buen día para salir', ambar: 'Con precaución', rojo: 'Mejor no salir' };

export function boatCard(boat, marina, now) {
  if (!boat?.wind?.length) return null;
  const days = boatDays(boat.wind, boat.waves, now);
  if (!days.length) return null;
  const d = days[0];
  const which = sameDay(d.date, now) ? 'Hoy' : 'Mañana';
  const wave = boat.waves.length ? `, olas de hasta ${String(d.wave).replace('.', ',')} m` : '';
  const row = days.map((x) => `<span><i class="level ${x.level}"></i>${sameDay(x.date, now) ? 'Hoy' : fmtWeekday(x.date)}</span>`).join('');
  return `<article class="card card-boat">
    ${head('Día de barco', esc(marina.short))}
    <p class="card-big"><i class="level ${d.level}"></i>${BOAT_WORDS[d.level]}</p>
    <p class="card-note">${which} de 9 a 19 h: viento hasta ${d.wind} nudos, rachas de ${d.gust} del ${d.dir}${wave}.</p>
    <div class="card-days">${row}</div>
  </article>`;
}

export function airCard(air, forecast, now) {
  const today = forecast?.daily?.find((x) => sameDay(x.date, now));
  const uv = today?.uvMax == null ? null : Math.round(today.uvMax);
  const aqi = air?.european_aqi ?? null;
  if (aqi == null && uv == null) return null;
  const pollen = pollenSummary(air);
  const win = uvWindow(forecast?.hourly, now);
  const rows = [];
  if (aqi != null) rows.push(`<div class="card-row"><span>Aire</span><b>${aqiLabel(aqi)}</b></div>`);
  if (uv != null) rows.push(`<div class="card-row"><span>UV máximo</span><b>${uv}, ${uvLabel(uv).toLowerCase()}</b></div>`);
  rows.push(`<div class="card-row"><span>Polen</span><b>${pollen ? `${pollen.name}, ${pollen.level}` : 'sin datos ahora'}</b></div>`);
  let big;
  if (aqi != null && aqi > 60) big = 'Aire de mala calidad';
  else if (uv != null && uv >= 6) big = 'Sol fuerte hoy';
  else if (pollen?.level === 'alto') big = `Mucho polen de ${pollen.name}`;
  else if (aqi != null && aqi > 40) big = 'Aire regular';
  else if (aqi != null && aqi > 20) big = 'Aire aceptable';
  else big = 'Aire limpio';
  let note = 'Hoy no hace falta crema.';
  if (win) {
    const [a, b] = win.split('–');
    const hm = (s) => { const [h, m] = s.split(':').map(Number); const d = new Date(now); d.setHours(h, m, 0, 0); return d; };
    if (now < hm(a)) note = `Protección solar de ${a} a ${b}.`;
    else if (now < hm(b)) note = `Protección solar hasta las ${b}.`;
    else note = 'El sol fuerte ya ha pasado hoy.';
  }
  return `<article class="card card-air">
    ${head('Aire y sol', 'Hoy')}
    <p class="card-big">${big}</p>
    <div class="card-rows">${rows.join('')}</div>
    <p class="card-note">${note}</p>
  </article>`;
}

export function skyCard(planets, now) {
  if (!planets) return null;
  const moon = moonPhase(now);
  const list = planets.slice(0, 3).map((p) => `<div class="card-row planet"><b>${p.name}</b><span>${p.open ? `desde las ${fmtTime(p.from)}` : `${fmtTime(p.from)}–${fmtTime(p.to)}`}</span></div>
      <p class="card-sub">Hacia ${DIRS[p.dir]}${p.west ? ', y luego por el oeste' : ''}</p>`).join('');
  const big = planets.length ? `${planets[0].name}${planets.length > 1 ? ` y ${planets.length - 1} más` : ''}` : 'Sin planetas a la vista';
  return `<article class="card card-sky">
    ${head('Esta noche en el cielo')}
    <p class="card-big">${big}</p>
    <div class="card-rows">${list}</div>
    <p class="card-note moon">${moonIcon(moon.fraction)}<span>${moon.name}, ${Math.round(moon.illumination * 100)} % iluminada</span></p>
  </article>`;
}

export function pricesCard(ree, now) {
  const all = priceSeries(ree);
  const today = all.filter((x) => sameDay(x.time, now));
  if (!today.length) return null;
  const hourStart = new Date(now); hourStart.setMinutes(0, 0, 0);
  const cur = today.find((x) => x.time.getTime() === hourStart.getTime());
  const win = cheapestWindow(today, now, 2);
  const max = Math.max(...today.map((x) => x.value));
  const bars = today.map((x) => {
    const cls = [x.time < hourStart ? 'past' : '', cur && x === cur ? 'now' : '', win && x.time >= win.start && x.time < win.end ? 'cheap' : ''].join(' ').trim();
    return `<i class="${cls}" style="height:${Math.max(8, Math.round((x.value / max) * 100))}%"></i>`;
  }).join('');
  const level = cur ? priceLevel(cur.value, today) : null;
  const tomorrow = all.filter((x) => !sameDay(x.time, now) && x.time > now);
  let note = win ? `Más barata: ${fmtTime(win.start)}–${fmtTime(win.end)}, ${euro(win.avg)} €/kWh.` : 'Lo más barato de hoy ya ha pasado.';
  if (tomorrow.length >= 24) {
    const t0 = new Date(tomorrow[0].time); t0.setHours(0, 0, 0, 0);
    const wt = cheapestWindow(tomorrow, t0, 2);
    if (wt) note += ` Mañana: ${fmtTime(wt.start)}–${fmtTime(wt.end)}.`;
  }
  return `<article class="card card-prices">
    ${head('Precio de la luz', 'PVPC')}
    <p class="card-big">${cur ? `${euro(cur.value)} €/kWh` : '—'}<small>${level ? ` ahora, ${level}` : ''}</small></p>
    <div class="bars" aria-hidden="true">${bars}</div>
    <div class="bars-axis"><span>0 h</span><span>12 h</span><span>23 h</span></div>
    <p class="card-note">${note}</p>
  </article>`;
}

export function countdownCard(events, now) {
  const list = countdowns(events, now).slice(0, 3);
  if (!list.length) return null;
  const rows = list.map((e) => `<div class="cd"><span class="cd-n">${e.days === 0 ? 'Hoy' : e.days}</span><span class="cd-t"><b>${esc(e.name)}</b>${e.days > 1 ? 'días' : e.days === 1 ? 'mañana' : ''}</span></div>`).join('');
  return `<article class="card card-countdown">
    ${head('Cuenta atrás')}
    <div class="cd-list">${rows}</div>
  </article>`;
}

/** Order the cards so the one that matters now comes first. */
export function cardOrder(now, sunset) {
  const base = ['sunset', 'boat', 'air', 'prices', 'sky', 'countdown'];
  const h = now.getHours();
  const first = [];
  if (sunset && sunset - now > 0 && sunset - now < 3 * 3600000) first.push('sunset');
  if (h >= 19 || h < 6 || (sunset && now > sunset)) first.push('sky');
  if ((now.getDay() === 6 || now.getDay() === 0 || now.getDay() === 5) && h >= 7 && h < 14) first.push('boat');
  return [...new Set([...first, ...base])];
}
