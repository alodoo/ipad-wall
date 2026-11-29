// HTML for the rotating cards. Each builder returns null when it has nothing worth showing.
import { fmtTime, fmtWeekday } from './time.js';
import {
  sunsetFor, boatDays, bestBoatWindow, aqiLabel, uvLabel, uvWindow, pollenSummary, aqiLevel, uvLevel, pollenLevel,
  priceSeries, cheapestWindow, priceLevel, countdowns,
} from './extras.js';
import { moonPhase } from './moon.js';
import { moonIcon } from './icons.js';
import { warningText } from './warnings.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const euro = (v) => v.toFixed(2).replace('.', ',');
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

import { radarWords } from './radar.js';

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
    ${moonLine(s.tomorrow ? new Date(s.time) : now)}
  </article>`;
}

function moonLine(when) {
  const m = moonPhase(when);
  return `<p class="card-note moon">${moonIcon(m.fraction)}<span>${m.name}, ${Math.round(m.illumination * 100)} % iluminada</span></p>`;
}

const BOAT_WORDS = { verde: 'Buen día para salir', ambar: 'Con precaución', rojo: 'Mejor no salir' };

// Minimal sailboat in the corner: calm water on a green day, some waves and wind on amber, rough on red.
const SEA = {
  verde: { amp: 0.7, period: 26, back: null, gusts: 0, every: 0 },
  ambar: { amp: 2.4, period: 20, back: { amp: 1.6, period: 26 }, gusts: 2, every: 3.4 },
  rojo: { amp: 4.2, period: 17, back: { amp: 3, period: 22 }, gusts: 4, every: 1.3 },
};
const GUSTS = [[14, 18], [26, 12], [7, 14], [34, 20]];

/** A wave line of the given period, long enough to slide left by one period without a gap. */
function waveLine(y, amp, period, width) {
  let d = `M0 ${y}Q${period / 4} ${y - amp} ${period / 2} ${y}`;
  for (let x = period; x <= width + period; x += period / 2) d += `T${x} ${y}`;
  return d;
}

export function boatArt(level) {
  const s = SEA[level] ?? SEA.verde;
  const W = 120;
  const gusts = GUSTS.slice(0, s.gusts)
    .map(([y, len], i) => `<path class="gust" d="M0 ${y}h${len}" style="animation-delay:${(-(i * s.every) / s.gusts).toFixed(2)}s"/>`)
    .join('');
  const main = level === 'rojo' ? 'M59 27V46H48Z' : 'M59 15V46H44Z'; // reefed when it blows
  return `<svg class="boat-art ${level}" viewBox="0 0 ${W} 72" aria-hidden="true">
    ${gusts ? `<g class="wind">${gusts}</g>` : ''}
    ${s.back ? `<path class="sea back" d="${waveLine(62, s.back.amp, s.back.period, W)}"/>` : ''}
    <g class="boat"><path class="sail" d="${main}"/><path class="sail" d="M61 19V46H75Z"/><path d="M60 47V13"/><path d="M41 48H81Q76 56 60 56Q47 56 41 48Z"/></g>
    <path class="sea front" d="${waveLine(54, s.amp, s.period, W)}"/>
  </svg>`;
}

export function boatCard(boat, marina, now, warnings = []) {
  if (!boat?.wind?.length) return null;
  const days = boatDays(boat.wind, boat.waves, now);
  if (!days.length) return null;
  const d = days[0];
  const dayEnd = new Date(d.date); dayEnd.setHours(23, 59, 0, 0);
  const coastal = warnings.find((w) => w.coastal && w.from <= dayEnd && w.to > now);
  const rank = { verde: 0, ambar: 1, rojo: 2 };
  let level = d.level;
  if (coastal) { const wl = coastal.level === 'amarillo' ? 'ambar' : 'rojo'; if (rank[wl] > rank[level]) level = wl; }
  const which = sameDay(d.date, now) ? 'Hoy' : 'Mañana';
  const wave = boat.waves.length ? `, olas de ${String(d.wave).replace('.', ',')} m` : '';
  const hourStart = new Date(now); hourStart.setMinutes(0, 0, 0);
  const sst = boat.waves.find((x) => x.time.getTime() === hourStart.getTime())?.sst;
  const best = level === 'rojo' ? null : bestBoatWindow(boat.wind, boat.waves, d.date);
  const extra = [best, sst != null ? `Agua a ${Math.round(sst)}°` : null].filter(Boolean);
  const row = days.map((x) => `<span><i class="level ${x.level}"></i>${sameDay(x.date, now) ? 'Hoy' : fmtWeekday(x.date)}</span>`).join('');
  return `<article class="card card-boat">
    ${head('Día de barco', esc(marina.short))}
    <p class="card-big"><i class="level ${level}"></i>${BOAT_WORDS[level]}</p>
    <p class="card-note">${which}: rachas de ${d.gust} nudos del ${d.dir}${wave}.</p>
    ${coastal ? `<p class="card-warn"><i class="level ${coastal.level === 'amarillo' ? 'ambar' : 'rojo'}"></i>${warningText(coastal, now)}</p>`
      : extra.length ? `<p class="card-extra">${extra.map((t) => `<span>${t}</span>`).join('')}</p>` : ''}
    <div class="card-days">${row}</div>
    ${boatArt(level)}
  </article>`;
}

export function airCard(air, forecast, now) {
  const today = forecast?.daily?.find((x) => sameDay(x.date, now));
  const uv = today?.uvMax == null ? null : Math.round(today.uvMax);
  const aqi = air?.european_aqi ?? null;
  if (aqi == null && uv == null) return null;
  const pollen = pollenSummary(air);
  const items = [
    aqi != null && { key: 'aire', label: 'Aire', value: aqiLabel(aqi), level: aqiLevel(aqi), name: 'el aire' },
    uv != null && { key: 'uv', label: 'UV máximo', value: `${uv}, ${uvLabel(uv).toLowerCase()}`, level: uvLevel(uv), name: 'el sol' },
    { key: 'polen', label: 'Polen', value: pollen ? `${pollen.name}, ${pollen.level}` : 'sin datos ahora', level: pollenLevel(pollen), name: `el polen${pollen ? ` de ${pollen.name}` : ''}` },
  ].filter(Boolean);
  const rank = { verde: 0, ambar: 1, rojo: 2 };
  const worst = items.reduce((w, x) => (x.level && rank[x.level] > rank[w] ? x.level : w), 'verde');
  const names = items.filter((x) => x.level === worst).map((x) => x.name);
  const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} y ${names[names.length - 1]}` : names[0];
  const big = worst === 'verde' ? 'Sin avisos hoy' : worst === 'ambar' ? `Ojo con ${list}` : `Cuidado con ${list}`;
  const rows = items.map((x) => `<div class="card-row"><span><i class="level ${x.level ?? 'none'}"></i>${x.label}</span><b>${x.value}</b></div>`).join('');
  const win = uvWindow(forecast?.hourly, now);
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
    <p class="card-big"><i class="level ${worst}"></i>${big}</p>
    <div class="card-rows">${rows}</div>
    <p class="card-note">${note}</p>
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
export function cardOrder(now, sunset, { radar = false } = {}) {
  const base = ['sunset', 'boat', 'air', 'prices', 'countdown'];
  const h = now.getHours();
  const first = [];
  if (sunset && sunset - now > 0 && sunset - now < 3 * 3600000) first.push('sunset');
  if (h >= 19 || h < 6 || (sunset && now > sunset)) first.push('sunset'); // tomorrow's sunset and tonight's moon
  if ((now.getDay() === 6 || now.getDay() === 0 || now.getDay() === 5) && h >= 7 && h < 14) first.push('boat');
  return [...new Set([...(radar ? ['radar'] : []), ...first, ...base])]; // rain on its way goes first
}

/** Rain radar: map and loop are painted by the app once the card is on screen. */
export function radarCard(summary, frames) {
  const w = radarWords(summary);
  const ticks = frames.map((_, i) => `<i${i === frames.length - 1 ? ' class="on"' : ''}></i>`).join('');
  return `<article class="card card-radar">
    <canvas class="radar-map" aria-hidden="true"></canvas>
    <svg class="radar-coast" aria-hidden="true"></svg>
    <div class="radar-text">
      ${head('Radar de lluvia', '<span class="radar-time"></span>')}
      <p class="card-big">${w.big}</p>
      <p class="card-note">${w.note}</p>
    </div>
    <div class="radar-ticks">${ticks}</div>
    <span class="radar-credit">AEMET</span>
  </article>`;
}
