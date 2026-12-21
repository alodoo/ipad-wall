// HTML for the rotating cards. Each builder returns null when it has nothing worth showing.
import { fmtTime, fmtWeekday } from './time.js';
import {
  sunsetFor, boatDays, bestBoatWindow, aqiLabel, uvLabel, uvWindow, pollenSummary, aqiLevel, uvLevel, pollenLevel,
  priceSeries, cheapestWindow, priceLevel, countdowns,
} from './extras.js';
import { moonPhase } from './moon.js';
import { moonIcon } from './icons.js';
import { warningText } from './warnings.js';
import { weatherKind } from './weather.js';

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

// Christmas: a string of little lights from the masthead to the bow and to the stern, twinkling in turn
const LIGHT_COLOURS = ['#ff5a4f', '#ffd23f', '#58d68d', '#5dade2'];
function boatLights(at) {
  const dots = [];
  for (const [x2, y2] of [[81, 48], [41, 48]]) {
    for (let k = 1; k <= 6; k++) {
      const f = k / 7, i = dots.length;
      dots.push(`<circle class="xm-light" cx="${(60 + (x2 - 60) * f).toFixed(1)}" cy="${(13 + (y2 - 13) * f).toFixed(1)}" r="1.5" fill="${LIGHT_COLOURS[i % 4]}" stroke="none"${at(-(i % 4) * 0.35)}/>`);
    }
  }
  return `<path class="xm-stay" stroke-width="0.6" d="M60 13L81 48M60 13L41 48"/>${dots.join('')}`;
}

/** A wave line of the given period: from one period before the left edge to two past the right one, so sliding
 *  left by one period and starting again never shows an end (the slide loops without a seam). */
function waveLine(y, amp, period, width, more = 0) {
  const x0 = -period * (1 + more);
  let d = `M${x0} ${y}Q${x0 + period / 4} ${y - amp} ${x0 + period / 2} ${y}`;
  for (let x = x0 + period; x <= width + (2 + more) * period; x += period / 2) d += `T${x} ${y}`;
  return d;
}

// The wall redraws the card every minute. Each moving part starts where the clock says it is in its loop
// (a delay counted from midnight), so a new drawing carries on exactly where the old one was: no jump.
function clockDelay(now) {
  const T = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1000;
  return (own = 0) => ` style="animation-delay:${(own - T).toFixed(2)}s"`;
}

// The day's weather around the boat, in the open sky either side of the mast (the boat is x 41–81).
const CLOUD = (x, y, k = 1) => `<path class="cloud" d="M${x - 10 * k} ${y}h${20 * k}a${4.5 * k} ${4.5 * k} 0 0 0-${2 * k}-${8.6 * k}a${6.2 * k} ${6.2 * k} 0 0 0-${11.6 * k}-${1.8 * k}a${5 * k} ${5 * k} 0 0 0-${6.4 * k} ${10.4 * k}z"/>`;
const DROPS = (at, x, y, n = 4) => Array.from({ length: n }, (_, i) =>
  `<path class="drop" d="M${x - 7 + i * 5} ${y}l-1.5 4"${at(-i * 0.27)}/>`).join('');
const FLAKES = (at, x, y, n = 4) => Array.from({ length: n }, (_, i) =>
  `<circle class="flake" cx="${x - 7 + i * 5}" cy="${y}" r="0.9"${at(-i * 0.6)}/>`).join('');
const SUN = (at, x, y, r = 5.5) => `<g class="sun-g"${at()}><circle cx="${x}" cy="${y}" r="${r}"/>${[0, 45, 90, 135, 180, 225, 270, 315]
  .map((a) => { const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
    return `<path d="M${(x + c * (r + 2.5)).toFixed(1)} ${(y + s * (r + 2.5)).toFixed(1)}L${(x + c * (r + 5)).toFixed(1)} ${(y + s * (r + 5)).toFixed(1)}"/>`; }).join('')}</g>`;
export const BOAT_SKIES = ['sun', 'partly', 'cloud', 'fog', 'rain', 'storm', 'snow'];
function boatSky(kind, at) {
  switch (kind) {
    case 'sun': return SUN(at, 23, 17);
    case 'partly': return `${SUN(at, 20, 14, 4.5)}<g class="drift"${at()}>${CLOUD(27, 22, 0.8)}</g>`;
    case 'cloud': return `<g class="drift"${at()}>${CLOUD(24, 18, 0.85)}</g><g class="drift slow"${at()}>${CLOUD(98, 13, 0.7)}</g>`;
    case 'fog': return `<g class="fog">${[30, 36, 42].map((y, i) => `<path d="M${-6 + i * 7} ${y}h${44 - i * 6}M${84 - i * 4} ${y}h${42 - i * 5}"${at(-i * 3)}/>`).join('')}</g>`;
    case 'rain': return `${CLOUD(24, 17, 0.85)}<g class="rain">${DROPS(at, 23, 21)}</g>`;
    case 'storm': return `${CLOUD(24, 17, 0.85)}<g class="rain">${DROPS(at, 22, 21, 3)}</g><path class="bolt" d="M30 19l-3.5 6h4l-3.5 7"${at()}/>`;
    case 'snow': return `${CLOUD(24, 17, 0.85)}<g class="snow">${FLAKES(at, 23, 22)}</g>`;
    default: return '';
  }
}

export function boatArt(level, sky = null, now = new Date(), { lights = false, tight = false } = {}) {
  const s = SEA[level] ?? SEA.verde;
  const W = 120;
  const at = clockDelay(now);
  const gusts = GUSTS.slice(0, s.gusts)
    .map(([y, len], i) => `<path class="gust" d="M0 ${y}h${len}"${at(-(i * s.every) / s.gusts)}/>`)
    .join('');
  const main = level === 'rojo' ? 'M59 27V46H48Z' : 'M59 15V46H44Z'; // reefed when it blows
  // tight: framed closer round the boat (the sky and the waves still in), so a small card shows a bigger boat
  return `<svg class="boat-art ${level}${sky ? ` sky-${sky}` : ''}" viewBox="${tight ? '14 4 98 62' : `0 0 ${W} 72`}" aria-hidden="true">
    ${sky ? `<g class="sky">${boatSky(sky, at)}</g>` : ''}
    ${gusts ? `<g class="wind">${gusts}</g>` : ''}
    ${s.back ? `<path class="sea back" d="${waveLine(62, s.back.amp, s.back.period, W)}"${at()}/>` : ''}
    <g class="boat"${at()}>${lights ? boatLights(at) : ''}<path class="sail" d="${main}"/><path class="sail" d="M61 19V46H75Z"/><path d="M60 47V13"/><path d="M41 48H81Q76 56 60 56Q47 56 41 48Z"/></g>
    <path class="sea front" d="${waveLine(54, s.amp, s.period, W)}"${at()}/>
  </svg>`;
}

/**
 * The same boat in layers, for Vistazo: the waves, the boat, the rain and the gusts are pictures of their own that
 * move whole. The TV's browser slides a finished picture smoothly (as it does with the sleigh); redrawing it was jerky.
 */
export function boatLayers(level, sky = null, { lights = false } = {}) {
  const s = SEA[level] ?? SEA.verde, W = 120, still = () => '';
  const svg = (cls, inner, style = '') => `<svg class="bo ${cls}" viewBox="14 4 98 62" aria-hidden="true"${style ? ` style="${style}"` : ''}>${inner}</svg>`;
  const slide = (p) => `--slide:${(-(p / 98) * 100).toFixed(3)}%`;
  const wet = sky === 'rain' || sky === 'storm', main = level === 'rojo' ? 'M59 27V46H48Z' : 'M59 15V46H44Z';
  const cloud = wet || sky === 'snow' ? CLOUD(24, 17, 0.85) + (sky === 'storm' ? '<path class="bolt" d="M30 19l-3.5 6h4l-3.5 7"/>' : '') : boatSky(sky, still);
  return svg('bo-sky', `<g transform="translate(3 0)">${cloud}</g>`)
    + (wet ? [0, 1].map((i) => svg(`bo-rain r${i}`, `<g>${[0, 1].map((k) => `<path class="drop" d="M${19 + i * 5 + k * 10} 21l-1.5 4"/>`).join('')}</g>`)).join('') : '')
    + (sky === 'snow' ? [0, 1].map((i) => svg(`bo-rain snow r${i}`, `<g>${[0, 1].map((k) => `<circle class="flake" cx="${19 + i * 5 + k * 10}" cy="22" r="1"/>`).join('')}</g>`)).join('') : '')
    + (s.gusts ? svg('bo-gust', GUSTS.slice(0, s.gusts).map(([y, len], i) => `<path class="gust" d="M${-40 - i * 26} ${y}h${len}"/>`).join('')) : '')
    + (s.back ? svg('bo-wave back', `<path class="sea back" d="${waveLine(62, s.back.amp, s.back.period, W, 2)}"/>`, slide(s.back.period)) : '')
    + svg('bo-boat', `<g class="boat">${lights ? boatLights(still) : ''}<path class="sail" d="${main}"/><path class="sail" d="M61 19V46H75Z"/><path d="M60 47V13"/><path class="hull" d="M41 48H81Q76 56 60 56Q47 56 41 48Z"/></g>`)
    + svg('bo-wave front', `<path class="sea front" d="${waveLine(54, s.amp, s.period, W, 2)}"/>`, slide(s.period));
}

/**
 * Tomorrow in large (it is looked at the day before), today small underneath while the day is still on,
 * and tomorrow's weather drawn around the boat.
 */
/** The boat outlook as data: tomorrow's verdict and numbers (or today's, if asked for), the three-day traffic light, that day's sky. */
export function boatSummary(boat, now, warnings = [], forecast = null, { today: wantToday = false } = {}) {
  if (!boat?.wind?.length) return null;
  const days = boatDays(boat.wind, boat.waves, now);
  if (!days.length) return null;
  const tomorrow = new Date(now); tomorrow.setDate(tomorrow.getDate() + 1);
  const d = (wantToday && days.find((x) => sameDay(x.date, now))) || (days.find((x) => sameDay(x.date, tomorrow)) ?? days[0]);
  const today = days.find((x) => x !== d && sameDay(x.date, now)) ?? null;
  const rank = { verde: 0, ambar: 1, rojo: 2 };
  const coastalFor = (day) => {
    const from = new Date(day.date); from.setHours(0, 0, 0, 0);
    const to = new Date(day.date); to.setHours(23, 59, 0, 0);
    return warnings.find((w) => w.coastal && w.from <= to && w.to > (from > now ? from : now));
  };
  const levelOf = (day) => {
    const c = coastalFor(day);
    const wl = c ? (c.level === 'amarillo' ? 'ambar' : 'rojo') : 'verde';
    return rank[wl] > rank[day.level] ? wl : day.level;
  };
  const level = levelOf(d);
  const hourStart = new Date(now); hourStart.setMinutes(0, 0, 0);
  const sst = boat.waves.find((x) => x.time.getTime() === hourStart.getTime())?.sst ?? null;
  // the water tomorrow around midday
  const noon = new Date(d.date); noon.setHours(13, 0, 0, 0);
  const sstDay = boat.waves.find((x) => x.time.getTime() === noon.getTime())?.sst
    ?? boat.waves.find((x) => sameDay(x.time, d.date) && x.sst != null)?.sst ?? null;
  const code = forecast?.daily?.find((x) => sameDay(x.date, d.date))?.code;
  const sky = code == null ? null : weatherKind(code, true);
  return {
    which: sameDay(d.date, now) ? 'Hoy' : 'Mañana', level, words: BOAT_WORDS[level],
    gust: d.gust, dir: d.dir, wave: boat.waves.length ? d.wave : null, sstDay,
    best: level === 'rojo' ? null : bestBoatWindow(boat.wind, boat.waves, d.date),
    coastal: coastalFor(d) ?? (today ? coastalFor(today) : null),
    today: today ? { gust: today.gust, wave: boat.waves.length ? today.wave : null, sst, level: levelOf(today) } : null,
    days: days.map((x) => ({
      label: sameDay(x.date, now) ? 'Hoy' : sameDay(x.date, tomorrow) ? 'Mañana' : fmtWeekday(x.date),
      short: sameDay(x.date, now) ? 'Hoy' : fmtWeekday(x.date), // for a small card: "Vie" instead of "Mañana"
      level: levelOf(x),
    })),
    sky: BOAT_SKIES.includes(sky) ? sky : null,
  };
}

const comma = (n) => String(n).replace('.', ',');

export function boatCard(boat, marina, now, warnings = [], forecast = null) {
  const s = boatSummary(boat, now, warnings, forecast);
  if (!s) return null;
  const extra = [s.best, s.sstDay != null ? `Agua a ${Math.round(s.sstDay)}°` : null].filter(Boolean);
  // the traffic light for the three days, and under it today's numbers in small
  const row = s.days.map((x) => `<span><i class="level ${x.level}"></i>${x.label}</span>`).join('');
  const todayLine = s.today ? [`rachas ${s.today.gust}&nbsp;kn`, s.today.wave != null ? `olas ${comma(s.today.wave)}&nbsp;m` : null,
    s.today.sst != null ? `agua ${Math.round(s.today.sst)}°` : null].filter(Boolean).join(' · ') : '';
  return `<article class="card card-boat">
    ${head(`Día de barco · ${s.which.toLowerCase()}`, esc(marina.short))}
    <p class="card-big"><i class="level ${s.level}"></i>${s.words}</p>
    <p class="card-note">Rachas de ${s.gust} nudos del ${s.dir}${s.wave != null ? `, olas de ${comma(s.wave)} m` : ''}.</p>
    ${s.coastal ? `<p class="card-warn"><i class="level ${s.coastal.level === 'amarillo' ? 'ambar' : 'rojo'}"></i>${warningText(s.coastal, now)}</p>`
      : extra.length ? `<p class="card-extra">${extra.map((x) => `<span>${x}</span>`).join('')}</p>` : ''}
    <div class="card-days">${row}</div>
    ${todayLine ? `<p class="card-today">Hoy: ${todayLine}</p>` : ''}
    ${boatArt(s.level, s.sky)}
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
    const cls = [x.time < hourStart ? 'past' : '', cur && x === cur ? 'cur' : '', win && x.time >= win.start && x.time < win.end ? 'cheap' : ''].join(' ').trim();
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
