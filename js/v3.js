// "Horizonte", the wall since 7 Dec 2026: one big sky over a horizon that is also a timeline. The sky follows the
// weather and the light, the sun (or the moon) sits on its real path, temperatures and rain run along the horizon,
// and the day's practical things sit underneath. It reads the same data as the wall below it, which stays hidden.
import { icon } from './icons.js';
import { weatherText, weatherKind, rainOutlook, adviceLine } from './weather.js';
import { fmtTime, fmtDate } from './time.js';
import { sunsetFor, priceSeries, cheapestWindow, priceLevel } from './extras.js';
import { boatSummary, boatArt } from './cards.js';
import { parseWarnings, warningText } from './warnings.js';
import { radarRelevant, radarWords } from './radar.js';
import { moonPhase, moonLitPath } from './moon.js';
import { dayWord } from './travel.js';
import { visibilityText } from './v2.js';
import { sunAltitude, moonAltitude, horizonWindow, skyMood, weekRow, airLine } from './horizon.js';
import { actionFor, actionIcon, modeAt } from './action.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const comma = (n) => String(n).replace('.', ',');
const euro = (v) => v.toFixed(2).replace('.', ',');
const dot = (color, cls = 'v3-dot') => `<i class="${cls}"${color ? ` style="background:${esc(color)}"` : ''}></i>`;

const CAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="13.5" r="1"/><circle cx="16.5" cy="13.5" r="1"/></svg>';
const BTN = {
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 5 9 12l9 7zM6 5h2v14H6z"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15L19.5 12z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5l9 7-9 7zM16 5h2v14h-2z"/></svg>',
};

/* ---------- the sky's colours: light (day, dawn, dusk, night) × weather ---------- */

const SKY = {
  day: { clear: ['#2a5d92', '#4d84b7', '#a6c6dd'], cloud: ['#4f6276', '#73879a', '#a5b3bf'], wet: ['#36434f', '#4e5e6d', '#7d8b97'],
    storm: ['#232b35', '#38434f', '#5b6672'], fog: ['#7f8c97', '#9eaab3', '#c0c8ce'], snow: ['#6f8295', '#9aabb9', '#d0d9e0'] },
  dawn: { clear: ['#22325e', '#7a6a93', '#f2b98a'], cloud: ['#343e55', '#6a6a7e', '#b89a8c'], wet: ['#2b333f', '#4b505e', '#86766e'],
    storm: ['#1d232d', '#353a47', '#5f5a5e'], fog: ['#5d6674', '#8a8f99', '#c4b6aa'] },
  dusk: { clear: ['#1c2a55', '#7a5a86', '#f09a5e'], cloud: ['#2f3850', '#655e77', '#b98c74'], wet: ['#29303c', '#4a4c5a', '#8a6e62'],
    storm: ['#1b2029', '#33363f', '#5e5250'], fog: ['#535b68', '#82818b', '#bba08e'] },
  night: { clear: ['#060b18', '#0c1630', '#1c2b4a'], cloud: ['#0d121b', '#161e2a', '#26303f'], wet: ['#0a0f16', '#131a24', '#202935'],
    storm: ['#080b10', '#10151d', '#1b222c'], fog: ['#141a22', '#212934', '#333c47'], snow: ['#111824', '#1e2735', '#323d4d'] },
};
const GROUP = { clear: 'clear', partly: 'clear', cloud: 'cloud', rain: 'wet', storm: 'storm', fog: 'fog', snow: 'snow' };
const skyColours = ({ weather, light }) => SKY[light][GROUP[weather]] ?? SKY[light].cloud;

/* how much of the sun gets through */
const VEIL = { clear: 1, partly: 0.85, cloud: 0.45, fog: 0.4, rain: 0.32, storm: 0.25, snow: 0.4 };

/** Pseudo-random but fixed points, so the stars and clouds do not jump about on every redraw. */
function scatter(n, seed, w, h) {
  const out = [];
  let s = seed;
  const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  for (let i = 0; i < n; i++) out.push([rnd() * w, rnd() * h, rnd()]);
  return out;
}

const tile = (svg) => `url('data:image/svg+xml,${encodeURIComponent(svg)}')`; // single quotes: it goes in a style="" attribute
const RAIN_TILE = tile('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120">'
  + [[8, 4], [44, 30], [82, 10], [104, 56], [20, 64], [62, 76], [96, 100], [36, 104], [70, 44], [6, 92]]
    .map(([x, y]) => `<line x1="${x}" y1="${y}" x2="${x - 5}" y2="${y + 18}" stroke="rgba(214,228,242,0.36)" stroke-width="1.3" stroke-linecap="round"/>`).join('')
  + '</svg>');
const SNOW_TILE = tile('<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140">'
  + [[12, 8], [60, 30], [110, 14], [30, 64], [90, 70], [130, 96], [52, 110], [8, 126], [100, 128], [76, 52]]
    .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.6 : 2.3}" fill="rgba(255,255,255,0.8)"/>`).join('')
  + '</svg>');

export function createV3(ctx) {
  const { $, state, now, v2, marina } = ctx;
  const root = $('v3');
  root.hidden = false;
  let queued = 0, fxKey = '';
  // "Horizonte de lejos" (test, ?layout=v4): the same wall with one action line, bigger text and two modes
  const glance = !!ctx.glance;
  let action = null;
  if (glance) root.classList.add('v4');

  const place = () => state.settings.place;
  const scriptUrl = () => state.settings.calendarUrl;
  const on = () => state.settings.cards ?? {};

  /* ---------- geometry ---------- */

  function layout() {
    const W = root.clientWidth || innerWidth, H = root.clientHeight || innerHeight;
    const portrait = H > W;
    const hz = Math.round(portrait ? H * (glance ? 0.55 : 0.52) : H * 0.617);
    root.style.setProperty('--hz', `${hz}px`);
    root.classList.toggle('portrait', portrait);
    return { W, H, hz, portrait, pad: portrait ? 34 : 50, span: portrait ? 12 : 15 };
  }

  /* ---------- the sky: colours and moving weather ---------- */

  function renderFx(g, mood) {
    const [top, mid, bottom] = skyColours(mood);
    $('v3Sky').style.background = `linear-gradient(${top} 0%, ${mid} 50%, ${bottom} 100%)`;
    root.dataset.light = mood.light;
    root.dataset.weather = mood.weather;
    const key = `${mood.weather}-${mood.light}-${g.W}x${g.hz}`;
    if (key === fxKey) return; // keep the animations running instead of restarting them every minute
    fxKey = key;
    const { W, hz } = g;
    const night = mood.light === 'night';
    const dim = night || mood.light === 'dusk' || mood.light === 'dawn';
    let html = '';
    if (night && (mood.weather === 'clear' || mood.weather === 'partly')) {
      const stars = scatter(170, 7, W, hz - 30).map(([x, y, r], i) => {
        const size = r > 0.93 ? 1.6 : r > 0.6 ? 1.1 : 0.75;
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${size}" fill="#fff" opacity="${(0.25 + r * 0.6).toFixed(2)}"${i % 23 === 0 ? ' class="tw"' : ''}/>`;
      }).join('');
      html += `<svg class="v3-stars" width="${W}" height="${hz}" aria-hidden="true">${stars}</svg>`;
    }
    const clouds = { partly: [4, 0.22], cloud: [7, 0.3], rain: [6, 0.5], storm: [6, 0.6], snow: [6, 0.32], fog: [3, 0.25] }[mood.weather];
    if (clouds) {
      const [n, alpha] = clouds;
      const heavy = mood.weather === 'rain' || mood.weather === 'storm';
      const colour = heavy ? (night ? '#05080c' : '#1e2832') : night ? '#8a99b0' : dim ? '#f1d9c8' : '#ffffff';
      const a = heavy ? alpha : night ? alpha * 0.35 : alpha;
      const layer = (seed, cls) => `<svg class="v3-clouds ${cls}" width="${W + 160}" height="${hz}" aria-hidden="true"><defs><radialGradient id="v3c${seed}"><stop offset="0" stop-color="${colour}" stop-opacity="${a.toFixed(2)}"/><stop offset="1" stop-color="${colour}" stop-opacity="0"/></radialGradient></defs>`
        + scatter(n, seed, W + 160, hz * 0.85).map(([x, y, r]) => {
          const rx = (heavy ? 260 : 150) + r * 160, ry = rx * (0.22 + r * 0.08);
          return `<ellipse cx="${x.toFixed(0)}" cy="${(y + 30).toFixed(0)}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(0)}" fill="url(#v3c${seed})"/>`;
        }).join('') + '</svg>';
      html += layer(11, 'slow') + layer(29, 'fast');
    }
    if (mood.weather === 'fog') html += '<div class="v3-fog one"></div><div class="v3-fog two"></div><div class="v3-fog three"></div>';
    if (mood.weather === 'rain' || mood.weather === 'storm') html += `<div class="v3-rain" style="background-image:${RAIN_TILE}"></div>`;
    if (mood.weather === 'storm') html += '<div class="v3-flash"></div>';
    if (mood.weather === 'snow') html += `<div class="v3-snow" style="background-image:${SNOW_TILE}"></div>`;
    $('v3Fx').innerHTML = html;
  }

  /* ---------- the horizon: sun or moon on its path, temperatures, rain, hours ---------- */

  function renderScene(g, t, mood) {
    const f = state.forecast;
    const { W, hz, pad, span } = g;
    const { from, to } = horizonWindow(t, { span });
    // the boat sails at the right end of the horizon, past the last hour: the timeline stops before it
    const sea = on().boat ? boatSummary(state.extras.boat, t, parseWarnings(state.warnings.json, t), state.forecast) : null;
    const boatW = sea ? (g.portrait ? 104 : 124) : 0;
    const padR = sea ? boatW + 26 : pad;
    const x = (d) => pad + ((d - from) / (to - from)) * (W - pad - padR);
    const { lat, lon } = place();
    // how high the paths may rise: just under the text above them (clock, weather, the alert line; Próximo)
    const textBottom = Math.max(0, ...['.v3-left', '.v3-right', '.v4-action:not([hidden])'].map((sel) => root.querySelector(sel)?.getBoundingClientRect().bottom ?? 0));
    const amp = hz - Math.min(hz - 110, Math.max(textBottom + 40, hz * 0.3));
    // each body's highest point of the day reaches that line, in any season; lower heights in proportion
    const rad = (deg) => (deg * Math.PI) / 180;
    const peakOf = (alt, around) => { let m = 5; for (let k = -36; k <= 36; k++) m = Math.max(m, alt(new Date(around.getTime() + k * 20 * 60000))); return m; };
    const lift = (peak) => (alt) => hz - amp * Math.min(1, Math.pow(Math.max(0, Math.sin(rad(alt))) / Math.sin(rad(peak)), 0.75));
    let s = '<defs><radialGradient id="v3glow"><stop offset="0" stop-color="#fff3cf" stop-opacity=".75"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="v3warm"><stop offset="0" stop-color="#f3a55e" stop-opacity=".6"/><stop offset="1" stop-color="#f3a55e" stop-opacity="0"/></radialGradient></defs>';

    // dawn and dusk: warm light low where the sun is
    if (mood.light === 'dusk' || mood.light === 'dawn') {
      const cx = Math.max(0, Math.min(W, x(t)));
      s += `<ellipse cx="${cx}" cy="${hz}" rx="${W * 0.32}" ry="${hz * 0.22}" fill="url(#v3warm)" opacity="${mood.weather === 'clear' || mood.weather === 'partly' ? 0.9 : 0.55}"/>`;
    }

    // a path above the horizon, solid where it has been, dotted where it will go
    const step = 10 * 60000;
    const path = (alt, yAlt, visible, solid, dashed) => {
      let past = '', future = '', penPast = false, penFuture = false;
      for (let ms = from.getTime(); ms <= to.getTime(); ms += step) {
        const d = new Date(ms), a = alt(d);
        const up = a > 0 && visible(d);
        const pt = `${x(d).toFixed(1)} ${yAlt(a).toFixed(1)}`;
        if (d <= t) { past += up ? `${penPast ? 'L' : 'M'}${pt} ` : ''; penPast = up; } else penPast = false;
        if (d >= t - step) { future += up ? `${penFuture ? 'L' : 'M'}${pt} ` : ''; penFuture = up; }
      }
      return (past ? `<path d="${past}" fill="none" stroke="${solid}" stroke-width="2"/>` : '')
        + (future ? `<path d="${future}" fill="none" stroke="${dashed}" stroke-width="1.4" stroke-dasharray="3 7"/>` : '');
    };
    const sunAlt = (d) => sunAltitude(d, lat, lon);
    const moonAlt = (d) => moonAltitude(d, lat, lon);
    const noon = new Date(t); noon.setHours(12, 30, 0, 0);
    const ySun = lift(peakOf(sunAlt, noon)), yMoon = lift(peakOf(moonAlt, t));
    s += path(sunAlt, ySun, () => true, 'rgba(255,236,190,.85)', mood.light === 'night' ? 'rgba(255,220,160,.35)' : 'rgba(255,255,255,.42)');
    // the moon only where the sky is dark enough to notice it
    s += path(moonAlt, yMoon, (d) => sunAlt(d) < -4, 'rgba(225,232,245,.75)', 'rgba(225,232,245,.3)');

    // where the disc is now: the sun, or the moon when the sky is dark (labels keep clear of it)
    const aSun = sunAlt(t), aMoon = moonAlt(t);
    const disc = aSun > 0 ? [x(t), ySun(aSun)] : aMoon > 0 && aSun < -4 ? [x(t), yMoon(aMoon)] : null;
    s += `<line x1="0" y1="${hz}" x2="${sea ? W - boatW + 4 : W}" y2="${hz}" stroke="rgba(255,255,255,.72)" stroke-width="1.2"/>`;

    if (f?.hourly?.length) {
      const hours = f.hourly.filter((h) => h.time >= new Date(from.getTime() - 3600000) && h.time <= new Date(to.getTime() + 3600000) && h.temp != null);
      const inside = hours.filter((h) => h.time >= from && h.time <= to);
      if (inside.length > 1) {
        const temps = inside.map((h) => h.temp);
        const tmin = Math.min(...temps), tmax = Math.max(...temps);
        const k = glance ? Math.min(5, 40 / Math.max(1, tmax - tmin)) : Math.min(7, 70 / Math.max(1, tmax - tmin));
        const ty = (v) => hz - (glance ? 34 : 40) - (v - tmin) * k;
        const ic = glance ? 30 : 24, iy = glance ? 62 : 56, tyOff = glance ? 12 : 10; // icon size, its rise, the label's
        const pts = hours.map((h) => `${x(h.time).toFixed(1)} ${ty(h.temp).toFixed(1)}`);
        s += `<clipPath id="v3clip"><rect x="0" y="0" width="${W - padR + 24}" height="${hz}"/></clipPath>`;
        s += `<path d="M${pts.join(' L')}" clip-path="url(#v3clip)" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="2.2" stroke-linejoin="round"/>`;
        const near = (px, py, r) => disc && Math.hypot(px - disc[0], py - disc[1]) < r;
        for (const h of inside) {
          if (h.time.getHours() % 2 !== 0) continue; // every 2 hours, in the same column as the hour below
          const px = x(h.time), py = ty(h.temp), op = h.time < t ? 0.45 : 1;
          s += `<circle cx="${px}" cy="${py}" r="3" fill="#fff" opacity="${op}"/>`;
          if (glance) {
            // icon and temperature side by side, big, centred on the hour's column; if the sun or the moon sits on
            // them they go over the disc (or under it)
            let base = py - 14;
            const box = () => ({ top: base - 30, bottom: base + 5, left: px - 40, right: px + 54 });
            let b = box();
            if (disc && disc[0] + 22 > b.left && disc[0] - 22 < b.right && b.bottom > disc[1] - 22 && b.top < disc[1] + 22) {
              const up = disc[1] - 24 - b.bottom, down = disc[1] + 24 - b.top;
              if (b.top + up >= textBottom + 6) base += up; else if (b.bottom + down <= hz - 6) base += down; else continue;
            }
            s += `<text x="${px - 1}" y="${base}" text-anchor="start" class="v3-s-temp" opacity="${op}">${h.temp}°</text>`;
            if (h.code != null) s += icon(weatherKind(h.code, h.isDay !== false)).replace('<svg ', `<svg x="${px - 39}" y="${base - 28}" width="34" height="34" color="#fff" opacity="${op}" `);
            continue;
          }
          if (!near(px, py - tyOff, 28)) s += `<text x="${px}" y="${py - tyOff}" text-anchor="middle" class="v3-s-temp" opacity="${op}">${h.temp}°</text>`;
          if (!near(px, py - iy + ic / 2, 56) && h.code != null) {
            const svg = icon(weatherKind(h.code, h.isDay !== false)).replace('<svg ', `<svg x="${px - ic / 2}" y="${py - iy}" width="${ic}" height="${ic}" color="#fff" opacity="${op}" `);
            s += svg;
          }
        }
      }
      // chance of rain, hanging under the horizon
      let lastLabel = -1e9;
      for (const h of f.hourly) {
        if (h.time < from || h.time > to || (h.prob ?? 0) < 20) continue;
        const px = x(h.time), len = Math.min(glance ? 22 : 26, h.prob * (glance ? 0.24 : 0.28));
        s += `<line x1="${px}" y1="${hz + 3}" x2="${px}" y2="${hz + 3 + len}" stroke="#7cc4f5" stroke-width="5" stroke-linecap="round" opacity="${h.time < t ? 0.5 : 1}"/>`;
        if (h.prob >= 60 && px - lastLabel > 70) { s += `<text x="${px + 8}" y="${hz + 3 + len}" class="v3-s-rain">${h.prob} %</text>`; lastLabel = px; }
      }
    }

    // the disc itself, in front of the line: the sun veiled by the weather, or the moon with its phase
    if (aSun > 0) {
      const sx = x(t), sy = ySun(aSun), veil = VEIL[mood.weather] ?? 0.6;
      s += `<circle cx="${sx}" cy="${sy}" r="36" fill="url(#v3glow)" opacity="${veil}"/><circle cx="${sx}" cy="${sy}" r="15" fill="#fff4d6" opacity="${Math.max(0.35, veil)}"/>`;
      s += `<line x1="${sx}" y1="${sy + 22}" x2="${sx}" y2="${hz}" stroke="rgba(255,255,255,.22)" stroke-dasharray="2 4"/>`;
    } else if (aMoon > 0 && aSun < -4) {
      const mx = x(t), my = yMoon(aMoon), m = moonPhase(t), r = 13;
      const veil = mood.weather === 'clear' || mood.weather === 'partly' ? 1 : 0.45;
      s += `<g opacity="${veil}"><circle cx="${mx}" cy="${my}" r="40" fill="url(#v3glow)" opacity=".3"/>`
        + `<circle cx="${mx}" cy="${my}" r="${r}" fill="#1d2a44" opacity=".85"/>`
        + `<path transform="translate(${mx - r} ${my - r})" d="${moonLitPath(m.fraction, r)}" fill="#eef1f6"/></g>`
        + `<text x="${mx}" y="${my - 22}" text-anchor="middle" class="v3-s-moon">${Math.round(m.illumination * 100)} %</text>`;
    }

    // hours along the bottom, and "ahora"
    const first = new Date(from); first.setMinutes(0, 0, 0); first.setHours(first.getHours() + 1);
    for (let d = first; d <= to; d = new Date(d.getTime() + 3600000)) {
      if (d.getHours() % 2 || Math.abs(d - t) < (glance ? 75 : 50) * 60000) continue; // "ahora" needs more room when bigger
      s += `<line x1="${x(d)}" y1="${hz}" x2="${x(d)}" y2="${hz + 5}" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/>`
        + `<text x="${x(d)}" y="${hz + (glance ? 50 : 44)}" text-anchor="middle" class="v3-s-hour">${String(d.getHours()).padStart(2, '0')}</text>`;
    }
    s += `<text x="${x(t)}" y="${hz + (glance ? 50 : 44)}" text-anchor="middle" class="v3-s-now">ahora</text>`;

    // sunrise and sunset, with how the sunset looks
    const look = f ? sunsetFor(f, t) : null;
    for (const day of f?.daily ?? []) {
      for (const [when, rise] of [[day.sunrise, true], [day.sunset, false]]) {
        if (!when || when < from || when > to) continue;
        const px = x(when);
        s += `<path d="M${px - 9} ${hz} a9 9 0 0 1 18 0" fill="${rise ? 'rgba(255,220,160,.75)' : '#f2b84b'}"/>`
          + `<text x="${px}" y="${hz - 16}" text-anchor="middle" class="${rise ? 'v3-s-rise' : 'v3-s-set'}">${fmtTime(when)}</text>`;
        if (!rise && look && look.time.getTime() === when.getTime()) {
          // to the right of the mark if it fits, otherwise to the left
          const vis = visibilityText(look.visibility);
          const right = px + 150 < W - padR + pad;
          const dots = [0, 1, 2, 3].map((i) => `<circle cx="${right ? (vis ? 70 : 0) + i * 10 : -36 + i * 10}" cy="-4" r="3.3" fill="${i < (look.score ?? 0) ? '#f2b84b' : 'rgba(246,244,239,.25)'}"/>`).join('');
          const text = vis ? `<text x="${right ? 0 : -46}" text-anchor="${right ? 'start' : 'end'}" class="v3-s-vis">vis. ${vis}</text>` : '';
          s += `<g transform="translate(${right ? px + 16 : px - 16} ${hz + 20})">${text}${dots}</g>`;
        }
      }
    }
    const boat = $('v3Boat');
    boat.hidden = !sea;
    if (sea) {
      // the drawing cropped close to the boat (x 22–98, y 6–62 of 120×72), its waterline (y 54) on the horizon
      const h = Math.round((boatW * 56) / 76);
      boat.style.cssText = `left:${W - boatW}px;top:${hz - Math.round((h * 48) / 56)}px;width:${boatW}px;height:${h}px`;
      const key = `${sea.level}`;
      if (boat.dataset.key !== key) { boat.dataset.key = key; boat.innerHTML = boatArt(sea.level, null).replace('viewBox="0 0 120 72"', 'viewBox="22 6 76 56"'); }
    }
    $('v3Scene').setAttribute('width', W);
    $('v3Scene').setAttribute('height', g.H);
    $('v3Scene').innerHTML = s;
  }

  /* ---------- top left: time, weather now, the one thing to know ---------- */

  function alertLine(t) {
    const f = state.forecast;
    const warns = parseWarnings(state.warnings.json, t);
    if (warns.length) return { cls: warns[0].level === 'amarillo' ? 'amber' : 'red', text: warningText(warns[0], t) };
    if (f) {
      const r = rainOutlook(f, t);
      if (!r.startsWith('No se espera')) return { cls: 'rain', text: r };
    }
    const radar = state.radar;
    if (radar.summary && Date.now() - radar.at < 30 * 60000 && radarRelevant(radar.summary)) {
      const w = radarWords(radar.summary);
      return { cls: 'rain', text: `${w.big}. ${w.note}` };
    }
    if (on().air) { const a = airLine(state.extras.air, f, t); if (a) return { cls: 'amber', text: a }; }
    if (f) { const a = adviceLine(f, t); if (a) return { cls: '', text: a }; }
    return null;
  }

  function renderTop(t) {
    $('v3Date').textContent = fmtDate(t);
    $('v3Clock').textContent = fmtTime(t);
    const f = state.forecast;
    if (f) {
      const c = f.current;
      const feels = Math.abs((c.feels ?? c.temp) - c.temp) >= 3 ? `<small>sensación ${c.feels}°</small>` : '';
      $('v3Now').innerHTML = `${icon(weatherKind(c.code, c.isDay))}<span><b>${c.temp}°</b> · ${esc(weatherText(c.code).toLowerCase())}</span>${feels}`;
    } else {
      $('v3Now').innerHTML = `<span>${state.triedFetch ? 'Sin datos del tiempo ahora' : 'Cargando el tiempo…'}</span>`;
    }
    const a = alertLine(t);
    $('v3Alert').innerHTML = a ? `${a.cls ? `<i class="v3-alert-dot ${a.cls}"></i>` : ''}<span>${esc(a.text)}</span>` : '';
  }

  /* ---------- "de lejos": the one line that says what to do ---------- */

  function findAction(t) {
    const today = on().prices ? priceSeries(state.extras.prices).filter((x) => sameDay(x.time, t)) : [];
    const sea = on().boat ? boatSummary(state.extras.boat, t, parseWarnings(state.warnings.json, t), state.forecast) : null;
    return actionFor({
      t, forecast: state.forecast, warnings: parseWarnings(state.warnings.json, t),
      next: scriptUrl() && v2 ? v2.nextInfo(t) : null, prices: today, sea, lists: v2?.listData?.() ?? null,
      events: state.agenda.events ?? [], // all of them: the agenda column leaves out the one in Próximo
    });
  }

  function renderAction() {
    const el = $('v4Action');
    el.hidden = !action;
    if (!action) { el.innerHTML = ''; return; }
    el.className = `v4-action tone-${action.tone}`;
    el.innerHTML = `<i class="v4-action-icon">${actionIcon(action.icon)}</i><span class="v4-action-text">${esc(action.text)}</span>`;
    // one line if it fits at any size down to 34 px; otherwise two lines at 34
    const text = el.querySelector('.v4-action-text');
    el.classList.remove('wrap');
    for (let size = 42; size >= 34; size -= 2) {
      text.style.fontSize = `${size}px`;
      if (text.scrollWidth <= text.clientWidth + 1) return;
    }
    el.classList.add('wrap');
  }

  /* ---------- top right: the next thing in the calendar, the song ---------- */

  function renderNext(t) {
    const el = $('v3Next');
    if (!scriptUrl() || !v2) { el.innerHTML = ''; return; }
    const info = v2.nextInfo(t);
    if (!info) {
      el.innerHTML = state.agenda.at ? '<p class="v3-label">Próximo</p><p class="v3-next-empty">Nada en el calendario en las próximas 24 horas.</p>' : '';
      return;
    }
    const { ev, go, after } = info;
    el.innerHTML = `<p class="v3-label">Próximo · ${esc(dayWord(ev, t).toLowerCase())}</p>
      <p class="v3-next-main">${dot(ev.color, 'v3-dot big')}<span class="v3-next-time">${fmtTime(ev.start)}</span><span class="v3-next-title">${esc(ev.title)}</span></p>
      ${info.place ? `<p class="v3-next-place">${esc(info.place)}</p>` : ''}
      ${go && !(glance && action?.kind === 'go') ? `<p class="v3-go go-${go.state}">${go.state === 'place' ? '' : CAR}<span>${esc(go.text)}</span></p>` : ''}
      ${after ? `<p class="v3-after"><span>Después</span>${dot(after.color)}<b>${fmtTime(after.start)}</b><span class="v3-after-title">${esc(after.title)}</span></p>` : ''}`;
  }

  function renderMusic() {
    const el = $('v3Music');
    const song = v2?.songNow?.();
    el.hidden = !song;
    if (!song) { el.innerHTML = ''; return; }
    el.innerHTML = `<i class="v3-art"${song.art ? ` style="background-image:url('${esc(song.art)}')"` : ''}></i>
      <p class="v3-song"><b>${esc(song.title)}</b>${song.artist ? ` · <span>${esc(song.artist)}</span>` : ''}</p>
      <button type="button" data-act="prev" aria-label="Anterior">${BTN.prev}</button>
      <button type="button" data-act="toggle" aria-label="${song.playing ? 'Pausar' : 'Reproducir'}">${song.playing ? BTN.pause : BTN.play}</button>
      <button type="button" data-act="next" aria-label="Siguiente">${BTN.next}</button>`;
  }

  /* ---------- the week ---------- */

  function renderWeek(t) {
    const days = weekRow(state.forecast, t, glance ? 5 : 7); // "de lejos": five days, bigger
    $('v3Week').innerHTML = days.map((d) => `<div class="v3-day"><span class="v3-day-name">${d.label}</span>${icon(d.kind)}<span class="v3-day-t"><span><b>${d.max}°</b> <span class="v3-min">${d.min}°</span></span>${d.prob != null ? `<span class="v3-p">${d.prob} %</span>` : ''}</span></div>`).join('');
  }

  /* ---------- the four columns ---------- */

  const fits = (el) => el.scrollHeight <= el.clientHeight + 1;
  // "de lejos": an empty agenda and empty lists share one card, so the sea and the electricity get the room
  let merge = ''; // '' | 'both' (agenda and lists empty) | 'agenda' (only the agenda) | 'lists' (only the lists)
  const AGENDA_NONE = '<h3>Agenda</h3><p class="v3-empty">Nada estos días.</p>';
  const LISTS_NONE = '<h3>Compra y Pared</h3><p class="v3-empty">Nada apuntado.</p>';
  // the same in one line, when it goes inside the other card (and only if it does not push anything out)
  const AGENDA_LINE = '<h3 class="v4-none">Agenda · nada estos días</h3>';
  const LISTS_LINE = '<h3 class="v4-none">Compra y Pared · nada apuntado</h3>';

  function renderAgenda(t) {
    const el = $('v3Agenda');
    if (!scriptUrl()) { el.innerHTML = '<h3>Agenda</h3><p class="v3-empty">Conecta tu Google Calendar en Ajustes.</p>'; return; }
    const today = ymd(t);
    const tomorrow = new Date(t); tomorrow.setDate(tomorrow.getDate() + 1);
    const base = v2 ? v2.agendaEvents(state.agenda.events, t) : state.agenda.events;
    const events = base.filter((e) => (e.allDay ? e.day >= today : e.end > t));
    el.dataset.empty = !events.length && state.agenda.at ? '1' : '';
    if (!events.length && glance && state.agenda.at) { el.innerHTML = AGENDA_NONE + (merge === 'both' ? LISTS_NONE : ''); return; }
    if (!events.length) { el.innerHTML = `<h3>Agenda</h3>${state.agenda.at ? '<p class="v3-empty">Nada más en el calendario estos días.</p>' : ''}`; return; }
    const label = (e) => {
      const d = e.allDay ? new Date(`${e.day}T12:00`) : e.start;
      return sameDay(d, t) ? 'Hoy' : sameDay(d, tomorrow) ? 'Mañana' : ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'][d.getDay()];
    };
    const rows = (n) => {
      let last = '';
      const html = events.slice(0, n).map((e) => {
        const l = label(e), show = l !== last; last = l;
        const ongoing = !e.allDay && e.start <= t;
        return `<div class="v3-row${l === 'Hoy' ? ' today' : ''}"><span class="v3-row-day">${show ? l : ''}</span><span class="v3-row-time">${e.allDay ? 'todo' : ongoing ? 'ahora' : fmtTime(e.start)}</span><span class="v3-row-title">${dot(e.color)}${esc(e.title)}</span></div>`;
      }).join('');
      const more = events.length - n;
      return `<h3>Agenda</h3>${html}${more > 0 ? `<p class="v3-more">y ${more} más</p>` : ''}`;
    };
    const tail = glance && merge === 'lists' ? LISTS_LINE : '';
    for (let n = Math.min(events.length, 8); n >= 1; n--) {
      for (const end of tail ? [tail, ''] : ['']) { // the agenda's rows come before the "lists are empty" line
        el.innerHTML = rows(n) + end;
        if (fits(el)) return;
      }
    }
  }

  function renderLists() {
    const el = $('v3Lists');
    const data = v2?.listData?.();
    el.hidden = !data;
    if (!data) { el.innerHTML = ''; return; }
    const list = (key, name, items, n) => `<h3>${name}${items.length ? ` · ${items.length}` : ''}</h3>`
      + (items.length ? `<ul data-list="${key}">${items.slice(0, n).map((i) => `<li data-id="${esc(i.id)}"><i></i><span>${esc(i.title)}</span></li>`).join('')}</ul>${items.length > n ? `<p class="v3-more">y ${items.length - n} más</p>` : ''}`
        : '<p class="v3-empty">Nada apuntado.</p>');
    const paint = (c, p, end = '') => { el.innerHTML = list('compra', 'Compra', data.compra, c) + list('pared', 'Pared', data.pared, p) + end; return fits(el); };
    if (glance) {
      // the "agenda is empty" line only if the lists still fit whole
      if (merge === 'agenda' && paint(data.compra.length, Math.min(data.pared.length, 3), AGENDA_LINE)) return;
      // "de lejos": the shopping first, Pared with what is left (it is lower down, and up close)
      for (let c = data.compra.length; c >= 0; c--) {
        for (let p = Math.min(data.pared.length, 3); p >= 0; p--) if (paint(c, p)) return;
      }
      return;
    }
    // Compra gets the room; Pared keeps up to 3
    for (let p = Math.min(data.pared.length, 3); p >= 0; p--) {
      for (let c = data.compra.length; c >= 0; c--) if (paint(c, p)) return;
    }
  }

  function onListTap(e) {
    const li = e.target.closest('li[data-id]');
    if (!li || li.classList.contains('done') || !v2) return;
    const key = li.closest('ul').dataset.list;
    li.classList.add('done');
    setTimeout(() => v2.completeItem(key, li.dataset.id), 700); // a moment to see it ticked, then it goes
  }

  function renderSea(t) {
    const el = $('v3Sea');
    const s = on().boat ? boatSummary(state.extras.boat, t, parseWarnings(state.warnings.json, t), state.forecast) : null;
    el.hidden = !s;
    if (!s) { el.innerHTML = ''; return; }
    const lvl = (l) => `<i class="v3-lvl ${l}"></i>`;
    const detail = [`Rachas ${s.gust}\u00a0kn ${s.dir}`, s.wave != null ? `olas\u00a0${comma(s.wave)}\u00a0m` : null, s.sstDay != null ? `agua ${Math.round(s.sstDay)}°` : null].filter(Boolean);
    el.innerHTML = `<h3>Mar · ${s.which.toLowerCase()} · ${esc(marina().short)}</h3>
      <p class="v3-verdict">${lvl(s.level)}${s.words}</p>
      <p class="v3-detail">${detail.join(' · ')}</p>
      ${s.coastal ? `<p class="v3-detail v3-warn">${esc(warningText(s.coastal, t))}</p>` : s.best ? `<p class="v3-detail">${esc(s.best)}</p>` : ''}
      <p class="v3-lights">${s.days.map((d) => `<span>${lvl(d.level)}${d.label}</span>`).join('')}</p>`;
    if (!fits(el)) el.querySelectorAll('.v3-detail')[1]?.remove();
  }

  function renderPower(t) {
    const el = $('v3Power');
    const today = on().prices ? priceSeries(state.extras.prices).filter((x) => sameDay(x.time, t)) : [];
    el.hidden = !today.length;
    if (!today.length) { el.innerHTML = ''; return; }
    const hourStart = new Date(t); hourStart.setMinutes(0, 0, 0);
    const cur = today.find((x) => x.time.getTime() === hourStart.getTime());
    const win = cheapestWindow(today, t, 2);
    const max = Math.max(...today.map((x) => x.value));
    const level = cur ? priceLevel(cur.value, today) : null;
    const bars = today.map((x) => {
      const cls = [x.time < hourStart ? 'past' : '', cur && x === cur ? 'cur' : '', win && x.time >= win.start && x.time < win.end ? 'cheap' : '',
        glance ? `lvl-${priceLevel(x.value, today)}` : ''].join(' ').trim(); // "de lejos": every hour as a traffic light
      return `<i class="${cls}" style="height:${Math.max(6, Math.round((x.value / max) * 100))}%"></i>`;
    }).join('');
    el.innerHTML = `<h3>Luz · PVPC</h3>
      <p class="v3-price">${cur ? `<b>${euro(cur.value)} €/kWh</b> ahora${level ? `, ${level}` : ''}` : '—'}</p>
      <div class="v3-bars" aria-hidden="true">${bars}</div>
      <p class="v3-axis"><span>0 h</span><span>12</span><span>23</span></p>
      <p class="v3-cheap">${win ? `Más barata <b>${win.start.getHours()}–${win.end.getHours()} h</b> · ${euro(win.avg)} €` : 'Lo más barato de hoy ya ha pasado'}</p>`;
  }

  // "de lejos": the four cards always in the same order (Alex likes them as in the morning, 9 Dec 2026);
  // only the week under the horizon comes and goes (afternoon only)
  const ORDER = [['v3Agenda', '1.3fr'], ['v3Lists', '0.95fr'], ['v3Sea', '1.05fr'], ['v3Power', '1.05fr']];
  const MERGED = {
    both: [['v3Agenda', '0.75fr'], ['v3Sea', '1.2fr'], ['v3Power', '1.25fr']], // one small card says both are empty
    agenda: [['v3Lists', '1fr'], ['v3Sea', '1.15fr'], ['v3Power', '1.2fr']], // the lists card starts with "Agenda: nada"
    lists: [['v3Agenda', '1.4fr'], ['v3Sea', '1.1fr'], ['v3Power', '1.15fr']], // the agenda card ends with "Compra y Pared: nada"
  };

  function renderColumns(t) {
    merge = '';
    renderAgenda(t);
    renderLists();
    renderSea(t);
    renderPower(t);
    let cols;
    if (glance) {
      const data = v2?.listData?.();
      const agendaEmpty = $('v3Agenda').dataset.empty === '1';
      const listsEmpty = !!data && !data.compra.length && !data.pared.length;
      merge = agendaEmpty && listsEmpty ? 'both' : agendaEmpty && data ? 'agenda' : listsEmpty ? 'lists' : '';
      const order = MERGED[merge] ?? ORDER;
      renderAgenda(t);
      renderLists();
      for (const id of ['v3Agenda', 'v3Lists', 'v3Sea', 'v3Power']) {
        const i = order.findIndex(([x]) => x === id);
        $(id).style.order = String(i);
        if (i < 0) $(id).hidden = true;
      }
      $('v3Cols').classList.toggle('roomy', !!merge);
      cols = order.map(([id, w]) => [$(id), w]).filter(([c]) => !c.hidden);
      $('v3Cols').style.gridTemplateColumns = root.classList.contains('portrait') ? '' : cols.map(([, w]) => w).join(' ');
      // fill again now that the widths are known (renderLists shows its card again: keep the merged one hidden)
      renderAgenda(t);
      renderLists();
      if (!order.some(([x]) => x === 'v3Lists')) $('v3Lists').hidden = true;
      return;
    } else {
      cols = ['v3Agenda', 'v3Lists', 'v3Sea', 'v3Power'].map($).filter((c) => !c.hidden);
      $('v3Cols').style.gridTemplateColumns = root.classList.contains('portrait') ? '' : cols.map((c) => (c.id === 'v3Agenda' ? '1.3fr' : '1fr')).join(' ');
    }
    // fill again now that the widths are known
    renderAgenda(t);
    renderLists();
  }

  /* ---------- drawing ---------- */

  function draw() {
    queued = 0;
    const t = now();
    const g = layout();
    const { lat, lon } = place();
    const alt = sunAltitude(t, lat, lon);
    const mood = skyMood(state.forecast?.current?.code ?? null, alt, alt > sunAltitude(new Date(t.getTime() - 600000), lat, lon));
    root.classList.toggle('resting', !!ctx.isDark?.());
    if (glance) {
      root.dataset.mode = modeAt(t);
      try { action = findAction(t); } catch (e) { action = null; console.warn('Horizonte de lejos', e); }
    }
    // the text first: the scene measures where it ends, to keep the sun below it
    for (const [name, fn] of [['fx', () => renderFx(g, mood)], ['top', () => renderTop(t)], ['action', () => glance && renderAction()], ['next', () => renderNext(t)], ['music', () => renderMusic()],
      ['week', () => renderWeek(t)], ['cols', () => renderColumns(t)], ['scene', () => renderScene(g, t, mood)]]) {
      try { fn(); } catch (e) { console.warn('Horizonte', name, e); }
    }
  }

  function render() {
    if (queued) return;
    queued = requestAnimationFrame(draw);
  }

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('#v3Music button[data-act]');
    if (btn) { v2?.musicAction(btn.dataset.act); return; }
    if (e.target.closest('#v3Lists')) { onListTap(e); return; }
    if (e.target.closest('#v3Agenda') && scriptUrl()) window.wallOpen?.('googlecalendar://');
  });
  addEventListener('resize', () => { fxKey = ''; render(); });
  // the clock between full redraws
  setInterval(() => { const s = fmtTime(now()); if ($('v3Clock').textContent !== s) render(); }, 1000);
  render();

  return { render, draw };
}
