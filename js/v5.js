// "Vistazo" (test, ?layout=v5 or Ajustes › Versión de prueba): the wall as a light board that reads at a glance, after
// the mock-up Alex liked (9 Dec 2026). No sky and no sun line: rows, icons and colour only where it means something.
// Top to bottom: time, next event and weather now; the one thing to do; the weather every 2 hours; the day as a
// line with its events; the electricity as a traffic light (and the song); four cards: agenda, lists, sea, next days.
// It reads the same data as Horizonte, from the hidden wall underneath.
import { icon } from './icons.js';
import { weatherText, weatherKind } from './weather.js';
import { fmtTime } from './time.js';
import { sunsetFor, priceSeries, cheapestWindow, priceLevel, boatLevel, cardinal } from './extras.js';
import { boatSummary, boatArt } from './cards.js';
import { parseWarnings, warningText } from './warnings.js';
import { dayWord } from './travel.js';
import { sunAltitude, weekRow, airLine } from './horizon.js';
import { actionFor, sailingDay } from './action.js';
import { ti } from './tabler.js';
import { eventIcon, tint, dayLine, hourCols, actionEnd, eventWhen, agendaDays, priceDays, seaHours, dayName, priceWindow } from './vistazo.js';
import { understand, whenText, save as saveSaid, undo as undoSaid } from './voice.js';
import { canEdit, fromForm, changed, deleteEvent, editEvent, problem, dateValue, timeValue } from './eventedit.js';
import { season, countdown, flightMinute, fireworksNow, festMark, holdToday, sleighArt, camelsArt, snowHtml, fireworksHtml } from './xmas.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const comma = (n) => String(n).replace('.', ',');
const euro = (v) => v.toFixed(2).replace('.', ',');
const WEEKDAY = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MONTH = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const shortDate = (d) => `${WEEKDAY[d.getDay()]} ${d.getDate()} ${MONTH[d.getMonth()]}`;

// the action line's icons, in Tabler's set
const ACTION_ICON = { umbrella: 'umbrella', car: 'car', alert: 'alert-triangle', bolt: 'bolt', boat: 'sailboat', calendar: 'calendar-event', cart: 'shopping-cart', shirt: 'shirt', sun: 'sun', bell: 'bell' };
const BTN = {
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 5 9 12l9 7zM6 5h2v14H6z"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15L19.5 12z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5l9 7-9 7zM16 5h2v14h-2z"/></svg>',
};
/** Weather icons in colour only when it means something: the sun amber, rain and storms blue, the rest grey. */
const kindTone = (kind) => (kind === 'sun' || kind === 'partly' ? 'sunny' : kind === 'rain' || kind === 'storm' ? 'wet' : 'grey');

export function createV5(ctx) {
  const { $, state, now, v2, marina } = ctx;
  const root = $('v5');
  root.hidden = false;
  let queued = 0;
  let merge = ''; // '' | 'both' | 'agenda' | 'lists': which empty cards were folded into another
  let lastStops = []; // the day line's stops as last drawn
  const detail = { kind: null, events: null, stop: null, day: 'today', timer: 0, closing: 0, edit: null }; // the card opened, if any
  // detail.edit, on an event: { i, mode: 'menu' | 'edit' | 'delete' | 'busy' | 'done', back, values, msg }
  const holding = () => ['edit', 'delete', 'busy'].includes(detail.edit?.mode); // a form open: no closing by itself
  const place = () => state.settings.place;
  const scriptUrl = () => state.settings.calendarUrl;
  const on = () => state.settings.cards ?? {};
  const fits = (el) => el.scrollHeight <= el.clientHeight + 1;
  const dark = () => root.classList.contains('dark');
  // Christmas (6 Dec – 6 Jan), unless it is switched off in Ajustes
  const xmas = (t) => (ctx.xmasOn?.() !== false ? season(t) : null);
  const snow = document.createElement('div'); snow.className = 'v5-snow'; snow.setAttribute('aria-hidden', 'true');
  root.append(snow);
  document.fonts?.ready.then(() => render()); // the Christmas sign is fitted with the real fonts
  let lastFlight = '';
  /** Papá Noel's sleigh (until Christmas Day) or the Kings on their camels (after) across the sky, once. */
  function fly(kind) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('resting')) return;
    if (root.querySelector('.v5-flight')) return; // one at a time
    const el = document.createElement('div');
    el.className = `v5-flight ${kind}`;
    el.innerHTML = kind === 'santa' ? sleighArt() : camelsArt();
    root.append(el);
    el.addEventListener('animationend', (e) => { if (e.target === el) el.remove(); });
    setTimeout(() => el.remove(), 40000);
  }
  // the sign must not make the header taller (that height would come off the cards); fitted before the cards are drawn. By the date if the line stays
  // one line (full text, else the short one); else under the next event if that column has room; else not at all.
  function fitXmasSign() {
    const sign = root.querySelector('.v5-xmas');
    if (!sign || (document.fonts && document.fonts.status !== 'loaded')) return; // measured once the fonts are in
    const row = root.querySelector('.v5-date-row');
    const head = root.querySelector('.v5-head');
    const oneLine = () => row.getBoundingClientRect().height <= $('v5Date').getBoundingClientRect().height + 14;
    sign.remove();
    const headH = head.getBoundingClientRect().height; // the header without it
    $('v5Pills').prepend(sign);
    if (oneLine()) return;
    const label = sign.querySelector('span');
    label.textContent = sign.dataset.short;
    if (oneLine()) return;
    label.textContent = sign.title;
    sign.classList.add('in-next');
    $('v5Next').append(sign);
    if (head.getBoundingClientRect().height <= headH + 0.5) return;
    sign.remove();
  }

  function christmas(t) {
    const s = xmas(t);
    root.classList.toggle('xmas', !!s);
    if (s && !snow.firstChild) snow.innerHTML = snowHtml();
    const fw = root.querySelector('.v5-fireworks');
    if (s && fireworksNow(t)) {
      if (!fw) { const el = document.createElement('div'); el.className = 'v5-fireworks'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = fireworksHtml(); root.append(el); }
    } else fw?.remove();
    const key = `${t.getFullYear()}-${t.getMonth()}-${t.getDate()} ${t.getHours()}:${t.getMinutes()}`;
    if (s && flightMinute(t) && key !== lastFlight && $('v5Detail').hidden) { lastFlight = key; fly(s.kind); }
  }

  /* ---------- top: time, next event, weather now ---------- */

  function renderHead(t) {
    $('v5Clock').textContent = fmtTime(t);
    $('v5Date').textContent = shortDate(t);
    // all-day events of the day on the line, as pills under the date
    const d = scriptUrl() ? dayLine(state.agenda.events ?? [], t) : null;
    // at Christmas a little sign first (a tap on it sends the sleigh, or the Kings, across)
    const cd = xmas(t) ? countdown(t) : null;
    $('v5Pills').innerHTML = (cd ? `<span class="v5-pill v5-xmas" role="button" data-short="${esc(cd.short)}" title="${esc(cd.text)}">${ti(cd.icon)}<span>${esc(cd.text)}</span></span>` : '') + (d?.allDay ?? []).map((e) => {
      const c = tint(e.color, dark());
      return `<span class="v5-pill" style="background:${c.fill};color:${c.ink}">${d.which === 'mañana' ? 'Mañana: ' : ''}${esc(e.title)}</span>`;
    }).join('');
    const f = state.forecast;
    if (f) {
      const c = f.current;
      const kind = weatherKind(c.code, c.isDay);
      const feels = Math.abs((c.feels ?? c.temp) - c.temp) >= 3 ? ` · sensación ${c.feels}°` : '';
      const look = sunsetFor(f, t);
      const dots = look ? [0, 1, 2, 3].map((i) => `<i class="${i < (look.score ?? 0) ? 'on' : ''}"></i>`).join('') : '';
      $('v5Now').innerHTML = `<p class="v5-now-main"><span class="v5-wx ${kindTone(kind)}">${icon(kind)}</span><b>${c.temp}°</b></p>
        <p class="v5-now-text">${esc(weatherText(c.code))}${feels}</p>
        ${look ? `<p class="v5-sunset">${ti('sunset-2')}<span>${look.tomorrow ? 'mañana ' : ''}${fmtTime(look.time)}</span><span class="v5-dots" aria-label="Atardecer ${look.score ?? 0} de 4">${dots}</span></p>` : ''}`;
    } else {
      $('v5Now').innerHTML = `<p class="v5-now-text">${state.triedFetch ? 'Sin datos del tiempo' : 'Cargando el tiempo…'}</p>`;
    }
  }

  function renderNext(t, action) {
    const el = $('v5Next');
    if (!scriptUrl() || !v2) { el.innerHTML = ''; return; }
    const info = v2.nextInfo(t);
    if (!info) {
      el.innerHTML = state.agenda.at ? '<p class="v5-label">Próximo</p><p class="v5-next-none">Nada en las próximas 24 horas</p>' : '';
      return;
    }
    const { ev, go, after } = info;
    const c = tint(ev.color, dark());
    el.innerHTML = `<p class="v5-label">Próximo · ${esc(dayWord(ev, t).toLowerCase())}</p>
      <p class="v5-next-main"><i class="v5-dot" style="background:${c.edge}"></i><span class="v5-next-time">${fmtTime(ev.start)}</span><span class="v5-next-title">${esc(ev.title)}</span></p>
      ${info.place ? `<p class="v5-next-sub">${esc(info.place)}</p>` : ''}
      ${go && go.state !== 'place' && action?.kind !== 'go' ? `<p class="v5-next-sub">${ti('car')}<span>${esc(go.text)}</span></p>` : ''}
      ${after ? `<p class="v5-next-sub">Después <i class="v5-dot small" style="background:${tint(after.color, dark()).edge}"></i><b>${fmtTime(after.start)}</b> ${esc(after.title)}</p>` : ''}`;
  }

  /* ---------- the one thing to do ---------- */

  function findAction(t) {
    const warns = parseWarnings(state.warnings.json, t);
    const today = on().prices ? priceSeries(state.extras.prices).filter((x) => sameDay(x.time, t)) : [];
    const sea = on().boat && sailingDay(t) ? boatSummary(state.extras.boat, t, warns, state.forecast) : null;
    const next = scriptUrl() && v2 ? v2.nextInfo(t) : null;
    const a = actionFor({ t, forecast: state.forecast, warnings: warns, next, prices: today, sea, lists: v2?.listData?.() ?? null, events: state.agenda.events ?? [] });
    if (a) {
      if (a.kind === 'sea') a.icon = 'sun'; // the boat goes at the other end
      return { ...a, end: actionEnd(a, next?.ev?.title) };
    }
    const air = on().air ? airLine(state.extras.air, state.forecast, t) : null;
    return air ? { kind: 'air', tone: 'soon', icon: 'sun', text: air } : null;
  }

  // "Apuntar": a round button at the end of the action line when there is one, otherwise a pill by the date
  function placeMic(action) {
    const mic = $('v5Mic');
    $('v5ActRow').hidden = !action;
    const home = action ? $('v5ActRow') : root.querySelector('.v5-date-row');
    if (mic.parentElement !== home) home.append(mic);
    const mode = action ? 'round' : 'pill';
    if (mic.dataset.mode !== mode) {
      mic.dataset.mode = mode;
      mic.className = `v5-mic ${mode}`;
      mic.innerHTML = action ? ti('microphone') : `${ti('microphone')}<span>Apuntar</span>`;
    }
  }

  function renderAction(action) {
    const el = $('v5Action');
    placeMic(action);
    el.hidden = !action;
    if (!action) { el.innerHTML = ''; return; }
    el.className = `v5-action tone-${action.tone}`;
    const right = action.end ? ti(action.end, 'v5-action-end') : '';
    el.innerHTML = `${ti(ACTION_ICON[action.icon] ?? 'alert-triangle', 'v5-action-icon')}<span class="v5-action-text">${esc(action.text)}</span>${right}`;
    const text = el.querySelector('.v5-action-text');
    el.classList.remove('wrap');
    for (let size = 30; size >= 24; size -= 2) {
      text.style.fontSize = `${size}px`;
      if (text.scrollWidth <= text.clientWidth + 1) return;
    }
    el.classList.add('wrap');
  }

  /* ---------- the weather every 2 hours ---------- */

  function renderHours(t) {
    const cols = hourCols(state.forecast, t, root.classList.contains('portrait') ? 7 : 8);
    $('v5Hours').innerHTML = cols.map((c) => {
      const kind = weatherKind(c.code, c.isDay);
      return `<div class="v5-hour${c.wet ? ' wet' : ''}${c.label === 'Ahora' ? ' is-now' : ''}"><span class="v5-hour-label">${c.label}</span>
        <span class="v5-wx ${c.wet ? 'wet' : kindTone(kind)}">${icon(kind)}</span><b>${c.temp}°</b>
        <span class="v5-hour-p">${c.wet || c.prob >= 30 ? `${c.prob} %` : ''}</span></div>`;
    }).join('');
  }

  /* ---------- the day as a line ---------- */

  function renderDay(t) {
    const el = $('v5Day');
    if (!scriptUrl()) { el.innerHTML = '<p class="v5-day-none">Conecta tu Google Calendar en Ajustes para ver el día.</p>'; return; }
    const d = dayLine(state.agenda.events ?? [], t, 0.06, state.forecast?.daily, xmas(t) ? holdToday(t) : null);
    const x = (p) => `${(p * 100).toFixed(2)}%`;
    // the daylight on the rail, and small sunrise and sunset marks above it
    const sun = d.sun;
    // Christmas: a star on Nochebuena at 21:00, the campanadas at midnight on Nochevieja
    const festOn = (line) => {
      const f = xmas(t) ? festMark(line.day) : null;
      if (!f) return '';
      const at = new Date(line.day); at.setHours(0, 0, 0, 0); at.setTime(at.getTime() + f.hour * 3600000);
      const p = Math.max(0, Math.min(1, (at - line.from) / (line.to - line.from)));
      return `<span class="v5-sunmark fest" style="left:${x(p)}">${ti(f.icon)}<span>${esc(f.label)}</span></span>`;
    };
    const light = sun?.rise && sun?.set ? `<i class="v5-rail-light" style="left:${x(sun.rise.at)};width:${x(sun.set.at - sun.rise.at)}"></i>` : '';
    const mark = (s, ic, cls) => (s ? `<span class="v5-sunmark ${cls}" style="left:${x(s.at)}">${ti(ic)}<span>${fmtTime(s.time)}</span></span>` : '');
    const fromH = d.from.getHours(), toH = d.to.getHours() || 24;
    lastStops = d.stops;
    const stops = d.stops.map((s, si) => {
      // an event that has finished goes grey
      const e = s.events[0], c = s.past ? { fill: 'var(--tile)', edge: 'var(--faint)', ink: 'var(--soft)' } : tint(e.color, dark());
      const ic = eventIcon(e.title);
      const more = s.events.length - 1;
      const title = `${e.title}${more ? ` y ${more} más` : ''}`;
      return `<div class="v5-stop${s.past ? ' past' : ''}${detail.kind === 'event' && detail.stop === si ? ' picked' : ''}" data-i="${si}" style="left:${x(s.at)}">
        <span class="v5-stop-dot" style="background:${c.fill};border-color:${c.edge};color:${c.ink}">${ic ? ti(ic) : `<b>${esc(e.title.trim().charAt(0).toUpperCase())}</b>`}${more ? `<i class="v5-stop-more">+${more}</i>` : ''}</span>
        <span class="v5-stop-time">${fmtTime(e.start)}</span><span class="v5-stop-title">${esc(title)}</span></div>`;
    }).join('');
    const free = !d.stops.length && state.agenda.at ? `<span class="v5-day-free">${d.allDay.length ? 'Solo eventos de todo el día' : 'Nada en el calendario'}</span>` : '';
    el.innerHTML = `<div class="v5-day-side"><b>${d.which === 'hoy' ? 'Hoy' : 'Mañana'}</b><span>${fromH} h</span></div>
      <div class="v5-track">
        <i class="v5-rail"></i>${light}${mark(sun?.rise, 'sunrise', 'rise')}${mark(sun?.set, 'sunset-2', 'set')}${festOn(d)}${d.now != null ? `<i class="v5-rail-done" style="width:${x(d.now)}"></i><i class="v5-nowmark" style="left:${x(d.now)}"></i>` : ''}
        ${free}${stops}
      </div>
      <div class="v5-day-side end"><span>${toH} h</span></div>`;
    // each label may use the room up to its neighbours (and the ends): the title gives way first, then the time
    const track = el.querySelector('.v5-track');
    const W = track.clientWidth;
    const els = [...el.querySelectorAll('.v5-stop')];
    const lefts = els.map((s) => s.offsetLeft);
    els.forEach((s, i) => {
      const room = Math.min(i ? lefts[i] - lefts[i - 1] : Infinity, i < els.length - 1 ? lefts[i + 1] - lefts[i] : Infinity, 2 * lefts[i] + 40, 2 * (W - lefts[i]) + 40) - 10;
      const title = s.querySelector('.v5-stop-title');
      title.style.maxWidth = `${Math.max(0, room)}px`;
      if (room < 60) title.hidden = true;
      if (room < 46) s.querySelector('.v5-stop-time').hidden = true;
    });
    // a sun mark next to an event circle moves to the side of it (the daylight on the rail still marks the time);
    // if there is no room there either, it gives way
    const clash = (mx, w) => lefts.some((l) => Math.abs(l - mx) < 27 + w / 2 + 4);
    for (const m of el.querySelectorAll('.v5-sunmark')) {
      const mx = m.offsetLeft, w = m.offsetWidth;
      if (!clash(mx, w)) continue;
      const near = lefts.reduce((a, l) => (Math.abs(l - mx) < Math.abs(a - mx) ? l : a), Infinity);
      const to = mx <= near ? near - 27 - w / 2 - 6 : near + 27 + w / 2 + 6;
      if (to - w / 2 < 0 || to + w / 2 > W || clash(to, w)) { m.hidden = true; continue; }
      m.style.left = `${to}px`;
      m.classList.add('moved');
    }
  }

  /* ---------- the electricity, and the song ---------- */

  // the electricity moves with the hour: 11 hours behind, now in the middle, 12 ahead (tomorrow's once published)
  function renderPower(t) {
    const el = $('v5Power');
    const series = on().prices ? priceSeries(state.extras.prices) : [];
    const w = series.length ? priceWindow(series, t) : null;
    el.hidden = !w || !w.bars.some((b) => b.value != null);
    if (el.hidden) { el.innerHTML = ''; return; }
    const max = Math.max(...w.bars.filter((b) => b.value != null).map((b) => b.value));
    const bars = w.bars.map((b) => (b.value == null
      ? `<i class="none${b.past ? ' past' : ''}${b.midnight ? ' midnight' : ''}"></i>`
      : `<i class="lvl-${b.level}${b.past ? ' past' : ''}${b.cur ? ' cur' : ''}${b.midnight ? ' midnight' : ''}" style="height:${Math.max(10, Math.round((b.value / max) * 100))}%"></i>`)).join('');
    // under the bars: the first hour, "ahora" in the middle, midnight, and the last hour
    const n = w.bars.length;
    const at = (i) => `${(((i + 0.5) / n) * 100).toFixed(2)}%`;
    const marks = [[0, `${w.bars[0].time.getHours()} h`], [w.bars.findIndex((b) => b.cur), 'ahora', 'now'], [n - 1, `${w.bars[n - 1].time.getHours()} h`]];
    const mid = w.bars.findIndex((b) => b.midnight);
    if (mid > 3 && mid < n - 4 && Math.abs(mid - marks[1][0]) > 2) marks.push([mid, 'mañana']); // not on top of another label
    const axis = marks.map(([i, s, cls = '']) => `<span class="${cls}" style="left:${at(i)}">${s}</span>`).join('');
    const tomorrow = (d) => !sameDay(d, t);
    const cheap = w.cheap ? `Más barata ${tomorrow(w.cheap.start) ? 'mañana ' : ''}${w.cheap.start.getHours()}–${w.cheap.end.getHours() || 24} h`
      : w.bars.some((b) => b.value == null) ? 'Mañana, precios sobre las 20:15' : 'Lo barato ya pasó';
    const curDay = w.cur ? series.filter((x) => sameDay(x.time, w.cur.time)) : [];
    el.innerHTML = `${ti('bolt', 'v5-power-icon')}
      <div class="v5-bars-wrap"><div class="v5-bars" aria-hidden="true">${bars}</div><p class="v5-axis">${axis}</p></div>
      <div class="v5-price">${w.cur ? `<b>${euro(w.cur.value)} €</b><span>kWh ahora, ${priceLevel(w.cur.value, curDay)}</span>` : ''}
        <span class="v5-cheap">${cheap}</span></div>`;
  }

  function renderMusic() {
    const el = $('v5Music');
    const song = v2?.songNow?.();
    el.hidden = !song;
    if (!song) { el.innerHTML = ''; return; }
    el.innerHTML = `<i class="v5-art"${song.art ? ` style="background-image:url('${esc(song.art)}')"` : ''}></i>
      <p class="v5-song"><b>${esc(song.title)}</b>${song.artist ? `<span>${esc(song.artist)}</span>` : ''}</p>
      <button type="button" data-act="prev" aria-label="Anterior">${BTN.prev}</button>
      <button type="button" data-act="toggle" aria-label="${song.playing ? 'Pausar' : 'Reproducir'}">${song.playing ? BTN.pause : BTN.play}</button>
      <button type="button" data-act="next" aria-label="Siguiente">${BTN.next}</button>`;
  }

  /* ---------- the four cards ---------- */

  const head = (ic, title, cls = '') => `<h3><span class="v5-tile ${cls}">${ti(ic)}</span><span>${title}</span></h3>`;
  // the cards carry no title any more (more room for what they say): just their icon, small, in the top corner
  const corner = (ic) => `<span class="v5-tile v5-corner" aria-hidden="true">${ti(ic)}</span>`;

  function agendaEvents(t) {
    // the days after the one on the line
    const d = dayLine(state.agenda.events ?? [], t);
    const after = ymd(d.day);
    const base = v2 ? v2.agendaEvents(state.agenda.events, t) : state.agenda.events ?? [];
    return base.filter((e) => (e.allDay ? e.day > after : ymd(e.start) > after));
  }

  function renderAgenda(t) {
    const el = $('v5Agenda');
    if (!scriptUrl()) { el.innerHTML = `${corner('calendar-event')}<p class="v5-empty">Conecta tu calendario en Ajustes.</p>`; el.dataset.empty = ''; return; }
    const events = agendaEvents(t);
    el.dataset.empty = !events.length && state.agenda.at ? '1' : '';
    const tomorrow = new Date(t); tomorrow.setDate(tomorrow.getDate() + 1);
    if (!events.length) {
      el.innerHTML = merge === 'both'
        ? `${corner('notes')}<p class="v5-empty">Nada en los próximos días ni en Compra o Pared.</p>`
        : `${corner('calendar-event')}<p class="v5-empty">${state.agenda.at ? 'Nada en los próximos días.' : ''}</p>`;
      return;
    }
    const label = (e) => {
      const d = e.allDay ? new Date(`${e.day}T12:00`) : e.start;
      return sameDay(d, tomorrow) ? 'Mañana' : WEEKDAY[d.getDay()];
    };
    const tail = merge === 'lists' ? '<p class="v5-none-line">Compra y Pared: nada apuntado</p>' : '';
    // a narrow card (four cards side by side): the day goes above its events, so the titles keep the width
    const grouped = el.clientWidth > 0 && el.clientWidth < 330;
    const rows = (n, end) => {
      let last = '';
      const html = events.slice(0, n).map((e) => {
        const l = label(e), show = l !== last; last = l;
        const time = `<span class="v5-row-time">${e.allDay ? 'todo' : fmtTime(e.start)}</span>`;
        const title = `<span class="v5-row-title"><i class="v5-dot small" style="background:${tint(e.color, dark()).edge}"></i><span>${esc(e.title)}</span></span>`;
        return grouped
          ? `${show ? `<p class="v5-agenda-day">${l}</p>` : ''}<div class="v5-row g">${time}${title}</div>`
          : `<div class="v5-row"><span class="v5-row-day">${show ? l : ''}</span>${time}${title}</div>`;
      }).join('');
      const more = events.length - n;
      return `${corner('calendar-event')}${html}${more > 0 ? `<p class="v5-more">y ${more} más</p>` : ''}${end}`;
    };
    for (let n = Math.min(events.length, 8); n >= 1; n--) {
      for (const end of tail ? [tail, ''] : ['']) { el.innerHTML = rows(n, end); if (fits(el)) return; }
    }
  }

  function renderLists() {
    const el = $('v5Lists');
    const data = v2?.listData?.();
    el.hidden = !data;
    if (!data) { el.innerHTML = ''; return; }
    const list = (key, name, items, n) => `<p class="v5-sub">${name}${items.length ? ` · ${items.length}` : ''}</p>`
      + (items.length ? `<ul data-list="${key}">${items.slice(0, n).map((i) => `<li data-id="${esc(i.id)}"><i></i><span>${esc(i.title)}</span></li>`).join('')}</ul>${items.length > n ? `<p class="v5-more">y ${items.length - n} más</p>` : ''}`
        : '<p class="v5-empty">Nada apuntado.</p>');
    const paint = (c, p, end = '') => { el.innerHTML = corner('shopping-cart') + list('compra', 'Compra', data.compra, c) + list('pared', 'Pared', data.pared, p) + end; return fits(el); };
    if (merge === 'agenda' && paint(data.compra.length, Math.min(data.pared.length, 3), '<p class="v5-none-line">Agenda: nada en los próximos días</p>')) return;
    for (let c = data.compra.length; c >= 0; c--) {
      for (let p = Math.min(data.pared.length, 3); p >= 0; p--) if (paint(c, p)) return;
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
    const el = $('v5Sea');
    const warns = parseWarnings(state.warnings.json, t);
    // the card every day; only the action line keeps the sea for Fridays and Saturdays, March to October
    const s = on().boat ? boatSummary(state.extras.boat, t, warns, state.forecast) : null;
    el.hidden = !s;
    el.classList.remove('c1', 'c2', 'c3');
    if (!s) { el.innerHTML = ''; return; }
    const detail = [`Rachas ${s.gust} kn ${s.dir}`, s.wave != null ? `olas ${comma(s.wave)} m` : null].filter(Boolean);
    // no verdict in words: the boat's tile and the day are in its colour (green, amber, red); then gusts and waves,
    // and underneath the three days' lights and the sailboat, big, moving with tomorrow's sea and sky
    el.innerHTML = `<h3 class="v5-sea-h"><span class="v5-tile lvl-${s.level}">${ti('sailboat')}</span><span class="v5-sea-day lvl-${s.level}">${esc(s.which)}</span></h3>
      <p class="v5-detail v5-sea-wind">${detail.map((d) => `<span>${d}</span>`).join('<i class="sep"> · </i>')}</p>
      ${s.coastal ? `<p class="v5-detail v5-warn">${esc(warningText(s.coastal, t))}</p>` : ''}
      <div class="v5-sea-foot"><p class="v5-lights">${s.days.map((d) => `<span><i class="lvl-${d.level}"></i><b class="long">${d.label}</b><b class="short">${d.short ?? d.label}</b></span>`).join('')}</p>${boatArt(s.level, s.sky, new Date(), { lights: !!xmas(t) })}</div>`;
    // gusts and waves on two lines rather than broken at the dot
    const wind = el.querySelector('.v5-sea-wind');
    if (wind && wind.clientWidth > 0 && wind.getClientRects().length && wind.getBoundingClientRect().height > parseFloat(getComputedStyle(wind).fontSize) * 1.8) {
      wind.querySelector('.sep')?.replaceWith(document.createElement('br'));
    }
    // a short card (a shorter screen, or Safari's bars): tighter first, so the days and the boat stay —
    // c1 smaller days and boat, c2 the days in a row beside a small boat, c3 smaller heading and lines
    for (const c of ['c1', 'c2', 'c3']) if (!fits(el)) el.classList.add(c);
    for (const sel of ['.v5-warn', '.v5-detail', '.v5-lights']) if (!fits(el)) el.querySelector(sel)?.remove(); // least useful first
    if (!fits(el)) el.querySelector('.v5-sea-foot')?.remove();
  }

  function renderWeek(t) {
    const el = $('v5Week');
    // up to six days after today, side by side like the hours (rainy ones in blue)
    const days = weekRow(state.forecast, t, 7).filter((d) => d.label !== 'Hoy').slice(0, 6);
    el.hidden = !days.length;
    el.classList.remove('no-min', 'no-p');
    el.innerHTML = `<div class="v5-wdays">${days.map((d) => {
        const wet = d.prob != null && d.prob >= 50;
        return `<div class="v5-wday${wet ? ' wet' : ''}"><span class="v5-wday-name">${d.label}</span><span class="v5-wx ${wet ? 'wet' : kindTone(d.kind)}">${icon(d.kind)}</span><b>${d.max}°</b><span class="v5-min">${d.min}°</span><span class="v5-wday-p">${d.prob != null ? `${d.prob}%` : ''}</span></div>`;
      }).join('')}</div>`;
    // narrow card: drop the last days until they fit (columns of at least 40 px)
    const box = el.querySelector('.v5-wdays');
    while (box.children.length > 3 && box.clientWidth / box.children.length < 40) box.lastElementChild.remove();
    box.style.gridTemplateColumns = `repeat(${box.children.length}, 1fr)`;
    // short card: first the lows go, then the chance of rain (rainy days stay blue)
    if (!fits(el)) el.classList.add('no-min');
    if (!fits(el)) el.classList.add('no-p');
  }

  // an empty agenda and empty lists share one card; the sea and the forecast get the room
  const WIDTHS = {
    '': [['v5Agenda', '1.25fr'], ['v5Lists', '0.95fr'], ['v5Sea', '1fr'], ['v5Week', '1.3fr']],
    both: [['v5Agenda', '0.8fr'], ['v5Sea', '1.05fr'], ['v5Week', '1.5fr']],
    agenda: [['v5Lists', '1fr'], ['v5Sea', '1fr'], ['v5Week', '1.5fr']],
    lists: [['v5Agenda', '1.3fr'], ['v5Sea', '1fr'], ['v5Week', '1.45fr']],
  };

  function renderCards(t) {
    merge = '';
    $('v5Agenda').hidden = false;
    renderAgenda(t);
    renderLists();
    renderSea(t);
    renderWeek(t);
    const data = v2?.listData?.();
    const agendaEmpty = $('v5Agenda').dataset.empty === '1';
    const listsEmpty = !!data && !data.compra.length && !data.pared.length;
    merge = agendaEmpty && listsEmpty ? 'both' : agendaEmpty && data ? 'agenda' : listsEmpty ? 'lists' : '';
    const order = WIDTHS[merge];
    for (const id of ['v5Agenda', 'v5Lists', 'v5Sea', 'v5Week']) {
      const i = order.findIndex(([x]) => x === id);
      $(id).style.order = String(i);
      if (i < 0) $(id).hidden = true;
    }
    const cols = order.filter(([id]) => !$(id).hidden);
    $('v5Cards').style.gridTemplateColumns = root.classList.contains('portrait') ? '' : cols.map(([, w]) => w).join(' ');
    $('v5Cards').classList.toggle('roomy', !!merge);
    // fill again now that the widths are known; renderLists shows its card again, so a folded one is hidden
    // straight away, before the others measure themselves
    renderLists();
    if (!order.some(([x]) => x === 'v5Lists')) $('v5Lists').hidden = true;
    renderAgenda(t);
    renderSea(t);
    renderWeek(t);
  }

  /* ---------- "Apuntar": say it, the wall keeps it ---------- */

  const sheet = { rec: null, timer: 0, undo: null, busy: false };
  const btn = (act, label, cls = '') => `<button type="button" class="v5-btn ${cls}" data-act="${act}">${label}</button>`;

  function showSheet(state, body, buttons) {
    clearTimeout(sheet.timer);
    const icon = { listening: 'microphone', done: 'check', error: 'alert-triangle', typing: 'keyboard', busy: 'microphone' }[state];
    $('v5Veil').hidden = false;
    const el = $('v5Sheet');
    el.hidden = false;
    el.className = `v5-sheet is-${state}`;
    el.innerHTML = `<span class="v5-sheet-icon">${ti(icon)}</span><div class="v5-sheet-body">${body}</div><div class="v5-sheet-btns">${buttons}</div>`;
  }

  function closeSheet() {
    clearTimeout(sheet.timer);
    if (sheet.rec) { const r = sheet.rec; sheet.rec = null; r.onend = r.onerror = r.onresult = null; try { r.abort(); } catch { /* gone */ } }
    sheet.busy = false;
    $('v5Veil').hidden = true;
    $('v5Sheet').hidden = true;
  }

  function listen() {
    if (!scriptUrl()) { showSheet('error', '<p class="v5-sheet-big">Conecta tu calendario en Ajustes para poder apuntar.</p>', btn('close', 'Cerrar')); return; }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    let rec = null;
    try { rec = SR ? new SR() : null; } catch { rec = null; }
    if (!rec) { typeIt(); return; }
    sheet.rec = rec;
    let heard = '', final = '', failed = false;
    rec.lang = 'es-ES';
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    showSheet('listening', '<p class="v5-sheet-lead">Te escucho…</p><p class="v5-sheet-big" id="v5Heard">Di por ejemplo «recuérdame sacar la basura a las nueve»</p>',
      btn('type', 'Escribir') + btn('close', 'Cancelar'));
    rec.onresult = (e) => {
      heard = [...e.results].map((r) => r[0].transcript).join('');
      const h = $('v5Heard'); if (h) { h.textContent = `«${heard}»`; h.classList.add('said'); }
      if (e.results[e.results.length - 1].isFinal) final = heard;
    };
    rec.onerror = (e) => {
      failed = true;
      if (e.error === 'aborted') return;
      if (e.error === 'no-speech') nothingHeard();
      else typeIt('Aquí no puedo usar el micrófono: escríbelo, o toca el micro del teclado y díctalo.');
    };
    rec.onend = () => {
      if (sheet.rec !== rec) return;
      sheet.rec = null;
      if (failed) return;
      const s = (final || heard).trim();
      if (s) keep(s); else nothingHeard();
    };
    try { rec.start(); } catch { sheet.rec = null; typeIt(); return; }
    sheet.timer = setTimeout(() => { try { rec.stop(); } catch { /* gone */ } }, 12000);
  }

  function nothingHeard() {
    showSheet('error', '<p class="v5-sheet-big">No te he oído.</p>', btn('again', 'Otra vez', 'primary') + btn('type', 'Escribir') + btn('close', 'Cerrar'));
  }

  function typeIt(note = 'Escríbelo, o toca el micro del teclado y díctalo.') {
    if (sheet.rec) { const r = sheet.rec; sheet.rec = null; try { r.abort(); } catch { /* gone */ } }
    showSheet('typing', `<p class="v5-sheet-lead">${esc(note)}</p><input class="v5-type" id="v5Type" type="text" enterkeyhint="done" autocomplete="off" placeholder="recuérdame sacar la basura a las nueve">`,
      btn('save', 'Guardar', 'primary') + btn('close', 'Cancelar'));
    const input = $('v5Type');
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (input.value.trim()) keep(input.value.trim()); } });
    setTimeout(() => input.focus(), 50);
  }

  async function keep(said) {
    if (sheet.busy) return;
    sheet.busy = true;
    const it = understand(said, now());
    if (!(it.kind === 'compra' ? it.items.length : it.title)) {
      sheet.busy = false;
      showSheet('error', `<p class="v5-sheet-lead">Has dicho</p><p class="v5-sheet-big said">«${esc(said)}»</p><p class="v5-sheet-got">No sé qué apuntar. Di también qué: «compra ajo y cebolla».</p>`,
        btn('again', 'Otra vez', 'primary') + btn('close', 'Cerrar'));
      return;
    }
    showSheet('busy', `<p class="v5-sheet-lead">Has dicho</p><p class="v5-sheet-big said">«${esc(said)}»</p><p class="v5-sheet-got">Guardando…</p>`, '');
    let r = { ok: false };
    try { r = await saveSaid(scriptUrl(), it); } catch { r = { ok: false }; }
    sheet.busy = false;
    if (!r.ok) {
      showSheet('error', `<p class="v5-sheet-big">${r.old ? 'Para los recordatorios con hora hace falta poner el script nuevo (docs/calendario.md).' : 'No he podido guardarlo.'}</p>`,
        btn('again', 'Otra vez', 'primary') + btn('close', 'Cerrar'));
      return;
    }
    sheet.undo = r.undo;
    const got = it.kind === 'recordatorio' ? `Recordatorio <i>${esc(whenText(it.when, now()))} · ${esc(it.title)}</i>`
      : it.kind === 'compra' ? `En Compra <i>${esc(it.items.join(', '))}</i>` : `En Pared <i>${esc(it.title)}</i>`;
    showSheet('done', `<p class="v5-sheet-lead">Has dicho</p><p class="v5-sheet-big said">«${esc(said)}»</p><p class="v5-sheet-got">${got}</p>`,
      (r.undo ? btn('undo', 'Deshacer') : '') + btn('close', 'Listo', 'primary'));
    if (it.kind === 'recordatorio') ctx.refreshAgenda?.(); else v2?.refreshTasks?.();
    sheet.timer = setTimeout(closeSheet, 9000);
  }

  async function undoIt() {
    if (!sheet.undo || sheet.busy) return;
    sheet.busy = true;
    const u = sheet.undo;
    sheet.undo = null;
    showSheet('busy', '<p class="v5-sheet-big">Quitando…</p>', '');
    let ok = false;
    try { ok = await undoSaid(scriptUrl(), u); } catch { ok = false; }
    sheet.busy = false;
    showSheet(ok ? 'done' : 'error', `<p class="v5-sheet-big">${ok ? 'Quitado.' : 'No se ha podido quitar.'}</p>`, btn('close', 'Cerrar'));
    if (u.kind === 'evento') ctx.refreshAgenda?.(); else v2?.refreshTasks?.();
    sheet.timer = setTimeout(closeSheet, 2500);
  }

  function onSheetTap(e) {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'close') closeSheet();
    else if (act === 'again') listen();
    else if (act === 'type') typeIt();
    else if (act === 'undo') undoIt();
    else if (act === 'save') { const v = $('v5Type')?.value.trim(); if (v) keep(v); }
  }

  /* ---------- tap to see more: a card opens over the area under the day line, for 15 seconds ---------- */

  const OPEN_FOR = 15000;
  const zone = () => {
    const strip = root.querySelector('.v5-strip'), cards = $('v5Cards');
    const top = Math.min(strip.offsetTop, cards.offsetTop);
    return { left: cards.offsetLeft, top, width: cards.offsetWidth, height: cards.offsetTop + cards.offsetHeight - top };
  };
  const box = (r) => `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;

  function openDetail(kind, from, extra = {}) {
    const el = $('v5Detail');
    const wasOpen = !el.hidden && !detail.closing;
    clearTimeout(detail.closing); detail.closing = 0;
    Object.assign(detail, { kind, events: null, stop: null, day: 'today', edit: null }, extra);
    renderDetail();
    const z = zone();
    if (!wasOpen && from) {
      // grows from where it was tapped to the whole area
      const rr = root.getBoundingClientRect(), f = from.getBoundingClientRect();
      el.className = 'v5-open opening';
      el.style.cssText = box({ left: f.left - rr.left, top: f.top - rr.top, width: f.width, height: f.height });
      el.hidden = false;
      void el.offsetWidth;
      el.classList.add('grow');
      el.style.cssText = box(z);
      setTimeout(() => el.classList.remove('opening'), 260);
    } else {
      el.className = 'v5-open';
      el.style.cssText = box(z);
      el.hidden = false;
    }
    restartTimer();
    if (kind === 'event') renderDay(now()); // the circle tapped stays marked
  }

  function closeDetail() {
    const el = $('v5Detail');
    if (el.hidden || detail.closing) return;
    clearTimeout(detail.timer);
    el.classList.add('closing');
    detail.closing = setTimeout(() => {
      el.hidden = true; el.className = 'v5-open'; detail.closing = 0;
      const wasEvent = detail.kind === 'event';
      detail.kind = null; detail.edit = null;
      if (wasEvent) renderDay(now());
    }, 180);
  }

  function restartTimer() {
    clearTimeout(detail.timer);
    const bar = $('v5DetailTimer');
    bar.classList.remove('run');
    if (holding() || detail.edit?.mode === 'done') return;
    detail.timer = setTimeout(closeDetail, OPEN_FOR);
    void bar.offsetWidth; bar.classList.add('run');
  }

  const dhead = (icon, title, sub = '', tools = '', tile = '') =>
    `<header class="v5-dh"><span class="v5-tile ${tile}">${icon}</span><div class="v5-dh-text"><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${tools}</header>`;

  function renderDetail() {
    const t = now();
    const body = $('v5DetailBody');
    const html = {
      event: () => eventDetail(t), power: () => powerDetail(t), agenda: () => agendaDetail(t),
      lists: () => listsDetail(), sea: () => seaDetail(t), week: () => weekDetail(t),
      hours: () => hoursDetail(t), music: () => musicDetail(),
    }[detail.kind]?.() ?? '';
    body.innerHTML = html;
    body.className = `v5-open-body is-${detail.kind}`;
  }

  /* an event: everything we know about it */
  function eventDetail(t) {
    const list = detail.events ?? [];
    const ed = detail.edit;
    if (ed && ed.mode !== 'menu') return editView(list[ed.i], ed, t);
    const info = v2?.nextInfo?.(t);
    const one = (e, big, i) => {
      const c = tint(e.color, dark());
      const ic = eventIcon(e.title);
      const w = eventWhen(e, t);
      const go = info?.ev && info.ev.start?.getTime() === e.start?.getTime() && info.ev.title === e.title && info.go && info.go.state !== 'place' ? info.go.text : '';
      const row = (icon, text) => (text ? `<p class="v5-ev-row">${ti(icon)}<span>${esc(text)}</span></p>` : '');
      const more = canEdit(e) ? `<button class="v5-ev-more" data-act="evmore" data-i="${i}" aria-label="Editar o eliminar">${ti('dots')}</button>
        ${ed?.mode === 'menu' && ed.i === i ? `<div class="v5-ev-menu"><button data-act="evedit" data-i="${i}">${ti('pencil')}Editar</button><button class="danger" data-act="evdel" data-i="${i}">${ti('trash')}Eliminar</button></div>` : ''}` : '';
      return `<article class="v5-ev${big ? ' big' : ''}${more ? ' has-more' : ''}">${more}
        <span class="v5-ev-dot" style="background:${c.fill};border-color:${c.edge};color:${c.ink}">${ic ? ti(ic) : `<b>${esc(e.title.trim().charAt(0).toUpperCase())}</b>`}</span>
        <div class="v5-ev-text"><h3>${esc(e.title)}</h3>
          <p class="v5-ev-when">${esc(w.day)} · ${esc(w.time)}</p>${w.rel ? `<p class="v5-ev-rel">${esc(w.rel)}</p>` : ''}
          ${row('map-pin', e.place)}${row('car', go)}${row('calendar-event', e.calendar ? `Calendario ${e.calendar}` : '')}
          ${e.notes ? `<p class="v5-ev-row notes">${ti('notes')}<span>${esc(e.notes)}</span></p>` : ''}
        </div></article>`;
    };
    if (!list.length) return dhead(ti('calendar-event'), 'Próximo', 'Nada en el calendario en las próximas 24 horas.');
    return list.length === 1 ? one(list[0], true, 0) : `<div class="v5-ev-many">${list.map((e, i) => one(e, false, i)).join('')}</div>`;
  }

  /* ⋯ › Editar / Eliminar: a small form in the same card; nothing closes by itself while it is open */
  function editView(e, ed, t) {
    if (ed.mode === 'done') return `<div class="v5-done">${ti('check')}<h2>${esc(ed.msg)}</h2><p>${esc(ed.title ?? '')}</p></div>`;
    if (!e) return dhead(ti('calendar-event'), 'Evento', 'Ya no está.');
    const c = tint(e.color, dark());
    const busy = ed.mode === 'busy';
    const deleting = ed.mode === 'delete' || (busy && ed.back === 'delete');
    const msg = `<p class="v5-form-msg${ed.error ? ' bad' : ''}">${esc(ed.msg ?? '')}</p>`;
    const btns = (okAct, okText, cls) => `<div class="v5-form-btns">
      <button class="ghost" data-act="evcancel"${busy ? ' disabled' : ''}>Cancelar</button>
      <button class="${cls}" data-act="${okAct}"${busy ? ' disabled' : ''}>${okText}</button></div>`;
    const dot = `<span class="v5-ev-dot" style="background:${c.fill};border-color:${c.edge};color:${c.ink}">${eventIcon(e.title) ? ti(eventIcon(e.title)) : `<b>${esc(e.title.trim().charAt(0).toUpperCase())}</b>`}</span>`;
    if (deleting) {
      const w = eventWhen(e, t);
      return `${dhead(ti('trash'), '¿Eliminar este evento?', e.recurring ? 'Se repite: solo se quita este día.' : 'Se borra de tu Google Calendar.', '', 'danger')}
        <div class="v5-ev big">${dot}<div class="v5-ev-text"><h3>${esc(e.title)}</h3><p class="v5-ev-when">${esc(w.day)} · ${esc(w.time)}</p></div></div>
        <div class="v5-form-foot">${msg}${btns('evconfirm', busy ? 'Eliminando…' : 'Eliminar', 'danger')}</div>`;
    }
    const v = ed.values ?? { title: e.title, day: dateValue(e.start), from: timeValue(e.start), to: timeValue(e.end) };
    return `${dhead(ti('pencil'), 'Editar evento', [e.calendar ? `Calendario ${esc(e.calendar)}` : '', e.recurring ? 'se repite: solo cambia este día' : ''].filter(Boolean).join(' · '))}
      <form class="v5-form${e.allDay ? ' allday' : ''}" autocomplete="off">
        <label><span>Título</span><input name="title" maxlength="120" value="${esc(v.title)}"${busy ? ' disabled' : ''}></label>
        <label><span>Día</span><input type="date" name="day" value="${esc(v.day)}"${busy ? ' disabled' : ''}></label>
        ${e.allDay ? '' : `<label><span>Empieza</span><input type="time" name="from" value="${esc(v.from)}"${busy ? ' disabled' : ''}></label>
        <label><span>Acaba</span><input type="time" name="to" value="${esc(v.to)}"${busy ? ' disabled' : ''}></label>`}
      </form><div class="v5-form-foot">${msg}${btns('evsave', busy ? 'Guardando…' : 'Guardar', 'primary')}</div>`;
  }

  function formValues() {
    const f = $('v5DetailBody').querySelector('.v5-form');
    const val = (n) => f?.elements[n]?.value ?? '';
    return { title: val('title'), day: val('day'), from: val('from'), to: val('to') };
  }

  function setEdit(next) { detail.edit = next; renderDetail(); placeDetail(true); restartTimer(); }

  // where the card sits: over the area under the day line; while editing, at the top, clear of the iPad keyboard
  function placeDetail(anim) {
    const el = $('v5Detail');
    const ed = detail.edit;
    const typing = ed && (ed.mode === 'edit' || (ed.mode === 'busy' && ed.back === 'edit'));
    const z = zone();
    if (anim) el.classList.add('grow');
    el.style.cssText = box(typing ? { left: z.left, top: z.left, width: z.width, height: 260 } : z);
    el.classList.toggle('hold', holding());
  }

  // keep the board in step at once; the calendar is asked again straight after
  function sameEv(a, b) { return a === b || (a.id && a.id === b.id && a.start.getTime() === b.start.getTime()); }
  function afterChange(e, n) {
    const evs = state.agenda.events ?? [];
    if (n) {
      for (const x of [e, ...evs.filter((x) => x !== e && sameEv(x, e))]) Object.assign(x, { title: n.title, start: n.start, end: n.end, day: dateValue(n.start) });
    } else {
      state.agenda.events = evs.filter((x) => !sameEv(x, e));
      detail.events = (detail.events ?? []).filter((x) => !sameEv(x, e));
    }
    ctx.refreshAgenda?.();
    render();
  }

  function finish(msg, title) {
    setEdit({ mode: 'done', msg, title });
    clearTimeout(detail.timer);
    detail.timer = setTimeout(closeDetail, 1800);
  }

  async function saveEdit() {
    const e = detail.events?.[detail.edit?.i];
    if (!e) return;
    const values = formValues();
    const n = fromForm(e, values);
    if (n.error) { setEdit({ ...detail.edit, values, msg: n.error, error: true }); return; }
    if (!changed(e, n)) { setEdit(null); return; }
    const i = detail.edit.i;
    setEdit({ i, mode: 'busy', back: 'edit', values, msg: 'Guardando en tu calendario…' });
    let j = null;
    try { j = await editEvent(scriptUrl(), e, n); } catch (err) { console.warn('Vistazo edit', err); }
    if (j?.ok) { afterChange(e, n); finish('Guardado', n.title); }
    else setEdit({ i, mode: 'edit', values, msg: problem(j), error: true });
  }

  async function confirmDelete() {
    const e = detail.events?.[detail.edit?.i];
    if (!e) return;
    const i = detail.edit.i;
    setEdit({ i, mode: 'busy', back: 'delete', msg: 'Eliminando de tu calendario…' });
    let j = null;
    try { j = await deleteEvent(scriptUrl(), e); } catch (err) { console.warn('Vistazo delete', err); }
    if (j?.ok) { afterChange(e, null); finish('Eliminado', e.title); }
    else setEdit({ i, mode: 'delete', msg: problem(j), error: true });
  }

  /* electricity: every hour with its price; tomorrow's too once published */
  function powerDetail(t) {
    const days = priceDays(on().prices ? priceSeries(state.extras.prices) : [], t);
    const showTomorrow = detail.day === 'tomorrow' && days.tomorrow;
    const list = showTomorrow ? days.tomorrow : days.today;
    if (!list.length) return dhead(ti('bolt'), 'Luz', 'Sin precios ahora mismo.');
    const ref = showTomorrow ? new Date(list[0].time) : t;
    const hourStart = new Date(t); hourStart.setMinutes(0, 0, 0);
    const max = Math.max(...list.map((x) => x.value));
    const cheap = cheapestWindow(list, ref, 2);
    // the dearest 2 hours still ahead
    let dear = null;
    for (let i = 0; i + 1 < list.length; i++) {
      if (list[i].time < hourStart && !showTomorrow) continue;
      const avg = (list[i].value + list[i + 1].value) / 2;
      if (!dear || avg > dear.avg) dear = { start: list[i].time, end: new Date(list[i + 1].time.getTime() + 3600000), avg };
    }
    const avg = list.reduce((a, x) => a + x.value, 0) / list.length;
    const cur = !showTomorrow ? list.find((x) => x.time.getTime() === hourStart.getTime()) : null;
    const cols = list.map((x) => {
      const lvl = priceLevel(x.value, list);
      const past = !showTomorrow && x.time < hourStart;
      return `<div class="v5-ph${past ? ' past' : ''}${cur === x ? ' cur' : ''}"><span class="v5-ph-v">${Math.round(x.value * 100)}</span>
        <span class="v5-ph-bar"><i class="lvl-${lvl}" style="height:${Math.max(6, Math.round((x.value / max) * 100))}%"></i></span><span class="v5-ph-h">${x.time.getHours()}</span></div>`;
    }).join('');
    const tabs = days.tomorrow ? `<div class="v5-tabs"><button type="button" data-day="today" class="${showTomorrow ? '' : 'on'}">Hoy</button><button type="button" data-day="tomorrow" class="${showTomorrow ? 'on' : ''}">Mañana</button></div>` : '';
    const hh = (w) => `${w.start.getHours()}–${w.end.getHours() || 24} h`;
    return `${dhead(ti('bolt'), `Luz ${showTomorrow ? 'de mañana' : 'de hoy'}`, 'Céntimos por kWh cada hora, tarifa regulada (PVPC)', tabs)}
      <div class="v5-power-big"><div class="v5-phs">${cols}</div>
        <aside class="v5-power-side">
          ${cur ? `<p><span>Ahora</span><b>${euro(cur.value)} €</b><small>${priceLevel(cur.value, list)}</small></p>` : ''}
          ${cheap ? `<p class="good"><span>Más barata</span><b>${hh(cheap)}</b><small>${euro(cheap.avg)} € de media</small></p>` : '<p><span>Más barata</span><small>Ya ha pasado</small></p>'}
          ${dear ? `<p class="bad"><span>Más cara</span><b>${hh(dear)}</b><small>${euro(dear.avg)} € de media · el día, ${euro(avg)} €</small></p>` : ''}
        </aside></div>`;
  }

  /* the agenda: the next 7 days */
  function agendaDetail(t) {
    const days = agendaDays(state.agenda.events ?? [], t, 7);
    const tools = `<button type="button" class="v5-btn small" data-act="gcal">${ti('external-link')}<span>Google Calendar</span></button>`;
    if (!days.length) return dhead(ti('calendar-event'), 'Agenda', 'Nada en los próximos 7 días.', tools);
    const groups = days.map((g) => `<section class="v5-ag-day"><h4>${esc(g.label)}</h4>${g.events.map((e) => `<p class="v5-ag-ev">
        <span class="v5-ag-time">${e.allDay ? 'todo' : fmtTime(e.start)}</span><i class="v5-dot small" style="background:${tint(e.color, dark()).edge}"></i>
        <span class="v5-ag-title">${esc(e.title)}${e.place ? `<small>${esc(e.place)}</small>` : ''}</span></p>`).join('')}</section>`).join('');
    return `${dhead(ti('calendar-event'), 'Agenda', 'Los próximos 7 días', tools)}<div class="v5-ag">${groups}</div>`;
  }

  /* the lists, whole, to tick off */
  function listsDetail() {
    const data = v2?.listData?.();
    const tools = `<button type="button" class="v5-btn small primary" data-act="apuntar">${ti('microphone')}<span>Apuntar</span></button>`;
    if (!data) return dhead(ti('shopping-cart'), 'Listas', 'Las listas salen con el script de Google conectado.');
    const col = (key, name, items) => `<section class="v5-ls"><h4>${name}${items.length ? ` · ${items.length}` : ''}</h4>
      ${items.length ? `<ul data-list="${key}">${items.map((i) => `<li data-id="${esc(i.id)}"><i></i><span>${esc(i.title)}</span></li>`).join('')}</ul>` : '<p class="v5-empty">Nada apuntado.</p>'}</section>`;
    return `${dhead(ti('shopping-cart'), 'Listas', 'Toca una cosa para tacharla', tools)}<div class="v5-lists-big v5-lists">${col('compra', 'Compra', data.compra)}${col('pared', 'Pared', data.pared)}</div>`;
  }

  /* the sea, hour by hour, with the boat in big */
  function seaDetail(t) {
    const warns = parseWarnings(state.warnings.json, t);
    const s = on().boat ? boatSummary(state.extras.boat, t, warns, state.forecast) : null;
    if (!s) return dhead(ti('sailboat'), 'Mar', 'Sin previsión del mar ahora mismo.');
    const day = new Date(t); if (s.which !== 'Hoy') day.setDate(day.getDate() + 1);
    const hours = seaHours(state.extras.boat, day);
    // the weather at each of those hours, from the forecast: an icon (blue when it rains)
    const skyAt = (time) => state.forecast?.hourly?.find((x) => x.time.getTime() === time.getTime());
    const cols = hours.map((h) => {
      const lvl = boatLevel({ gust: h.gust, wave: h.wave ?? 0 });
      const w = skyAt(h.time);
      const kind = w ? weatherKind(w.code, w.isDay !== false) : null;
      const wet = !!w && ((w.prob ?? 0) >= 50 || (w.precip ?? 0) >= 0.3);
      return `<div class="v5-sh lvl-${lvl}"><span class="v5-sh-h">${h.time.getHours()}</span>
        <span class="v5-sh-sky v5-wx ${wet ? 'wet' : kindTone(kind)}">${kind ? icon(kind) : ''}</span>
        <span class="v5-sh-arrow" style="transform:rotate(${(h.dir + 180) % 360}deg)">${ti('arrow-narrow-up')}</span>
        <b>${h.wind}</b><span class="v5-sh-g">${h.gust}</span><span class="v5-sh-w">${h.wave != null ? `${comma(Math.round(h.wave * 10) / 10)} m` : ''}</span><i class="lvl-${lvl}"></i></div>`;
    }).join('');
    const facts = [s.best, s.sstDay != null ? `Agua a ${Math.round(s.sstDay)}°` : null].filter(Boolean);
    return `${dhead(ti('sailboat'), `Mar · ${esc(dayName(day, t).toLowerCase())} · ${esc(marina().short)}`, `<b class="lvl-${s.level}">${esc(s.words)}</b>`, '', `lvl-${s.level}`)}
      <div class="v5-sea-big">
        <div class="v5-sea-hours"><p class="v5-sea-legend"><span>hora</span><span>tiempo</span><span>viento</span><span>nudos</span><span>rachas</span><span>olas</span></p><div class="v5-shs">${cols}</div></div>
        <aside class="v5-sea-side">${boatArt(s.level, s.sky, new Date(), { lights: !!xmas(t) })}
          ${facts.map((f) => `<p>${esc(f)}</p>`).join('')}
          ${s.coastal ? `<p class="v5-warn">${esc(warningText(s.coastal, t))}</p>` : ''}
          <p class="v5-lights">${s.days.map((d) => `<span><i class="lvl-${d.level}"></i>${d.label}</span>`).join('')}</p>
        </aside></div>`;
  }

  /* the week: each day with rain, wind, UV and the sun */
  function weekDetail(t) {
    const days = (state.forecast?.daily ?? []).filter((d) => { const a = new Date(t); a.setHours(0, 0, 0, 0); return d.date >= a; }).slice(0, 7);
    if (!days.length) return dhead(icon('partly'), 'Próximos días', 'Sin previsión ahora mismo.');
    const cols = days.map((d) => {
      const kind = weatherKind(d.code, true);
      const wet = (d.prob ?? 0) >= 50;
      const name = sameDay(d.date, t) ? 'Hoy' : WEEKDAY[d.date.getDay()];
      return `<div class="v5-wd${wet ? ' wet' : ''}"><span class="v5-wd-name">${name} <small>${d.date.getDate()}</small></span>
        <span class="v5-wx ${wet ? 'wet' : kindTone(kind)}">${icon(kind)}</span><p class="v5-wd-t"><b>${d.max}°</b> <span class="v5-min">${d.min}°</span></p>
        <p>${ti('droplet')}<span>${d.prob ?? 0}%</span></p><p>${ti('wind')}<span>${d.windMax != null ? `${d.windMax} km/h` : '–'}</span></p>
        <p>${ti('sun')}<span>UV ${d.uvMax != null ? Math.round(d.uvMax) : '–'}</span></p>
        <p class="is-sun">${ti('sunrise')}<span>${d.sunrise ? fmtTime(d.sunrise) : '–'}</span></p><p class="is-sun">${ti('sunset-2')}<span>${d.sunset ? fmtTime(d.sunset) : '–'}</span></p></div>`;
    }).join('');
    return `${dhead(icon('partly'), 'Próximos días', 'Lluvia, viento, UV, amanecer y atardecer', weatherTabs('week'))}<div class="v5-wds">${cols}</div>`;
  }

  // the weather opens by hours (a tap on the hours) or by days (a tap on the days); the tabs switch between them
  const weatherTabs = (on) => `<div class="v5-tabs"><button type="button" data-wview="hours" class="${on === 'hours' ? 'on' : ''}">Por horas</button><button type="button" data-wview="week" class="${on === 'week' ? 'on' : ''}">7 días</button></div>`;

  /* the next 24 hours, every two: sky, temperature, chance of rain, rain, UV */
  function hoursDetail(t) {
    const from = new Date(t); from.setMinutes(0, 0, 0);
    const hours = (state.forecast?.hourly ?? []).filter((h) => h.time >= from).filter((_, i) => i % 2 === 0).slice(0, 12);
    if (!hours.length) return dhead(icon('partly'), 'Tiempo', 'Sin previsión ahora mismo.');
    const cols = hours.map((h, i) => {
      const kind = weatherKind(h.code, h.isDay !== false);
      const wet = (h.prob ?? 0) >= 50 || (h.precip ?? 0) >= 0.3;
      const newDay = i > 0 && h.time.getHours() < 2 && !sameDay(h.time, hours[i - 1].time);
      const label = i === 0 ? 'Ahora' : String(h.time.getHours()).padStart(2, '0');
      return `<div class="v5-wd${wet ? ' wet' : ''}"><span class="v5-wd-name">${label}${newDay ? ` <small>${WEEKDAY[h.time.getDay()]}</small>` : ''}</span>
        <span class="v5-wx ${wet ? 'wet' : kindTone(kind)}">${icon(kind)}</span><p class="v5-wd-t"><b>${h.temp}°</b></p>
        <p>${ti('droplet')}<span>${h.prob ?? 0}%</span></p>
        <p>${ti('umbrella')}<span>${(h.precip ?? 0) >= 0.1 ? `${comma(Math.round(h.precip * 10) / 10)} mm` : '–'}</span></p>
        <p>${ti('sun')}<span>${h.uv != null && h.isDay !== false ? `UV ${Math.round(h.uv)}` : '–'}</span></p></div>`;
    }).join('');
    return `${dhead(icon('partly'), 'Tiempo por horas', 'Las próximas 24 horas', weatherTabs('hours'))}<div class="v5-wds" style="grid-template-columns:repeat(${hours.length}, minmax(0, 1fr))">${cols}</div>`;
  }

  /* the music: big cover, where it plays from, how far the song has gone, the controls and what comes next */
  let musicExtra = null, musicAt = 0;
  async function loadMusicExtra(force = false) {
    if (!v2?.musicDetails || (!force && Date.now() - musicAt < 20000)) return;
    musicAt = Date.now();
    try { musicExtra = await v2.musicDetails(); } catch (e) { console.warn('Vistazo music', e); }
    if (detail.kind === 'music' && !$('v5Detail').hidden) renderDetail();
  }
  const mmss = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const FROM = { playlist: 'De la lista', album: 'Del disco', artist: 'De', show: 'Del pódcast' };
  function musicDetail() {
    const song = v2?.songNow?.();
    if (!song) return dhead(ti('music'), 'Música', 'No suena nada ahora mismo.');
    const x = musicExtra;
    const p = v2.progressAt(song, Date.now());
    const art = x?.artBig || song.art;
    const from = x?.from ? `${FROM[x.from.type] ?? 'De'}${x.from.name ? ` ${esc(x.from.name)}` : ''}` : '';
    const album = [x?.album, x?.year].filter(Boolean).map(esc).join(' · ');
    const next = (x?.next ?? []).slice(0, 5);
    return `<div class="v5-mu${next.length ? '' : ' alone'}">
      <i class="v5-mu-art"${art ? ` style="background-image:url('${esc(art)}')"` : ''}></i>
      <div class="v5-mu-main">
        ${from ? `<p class="v5-mu-from">${ti('playlist')}<span>${from}</span></p>` : ''}
        <h2>${esc(song.title)}</h2>
        ${song.artist ? `<p class="v5-mu-artist">${esc(song.artist)}</p>` : ''}
        ${album ? `<p class="v5-mu-album">${album}</p>` : ''}
        <div class="v5-mu-bar"><i style="width:${(p * 100).toFixed(1)}%"></i></div>
        <p class="v5-mu-times"><span class="v5-mu-pos">${mmss(p * song.duration)}</span><span>${mmss(song.duration)}</span></p>
        <div class="v5-mu-btns">
          <button type="button" data-mact="prev" aria-label="Anterior">${BTN.prev}</button>
          <button type="button" data-mact="toggle" class="main" aria-label="${song.playing ? 'Pausar' : 'Reproducir'}">${song.playing ? BTN.pause : BTN.play}</button>
          <button type="button" data-mact="next" aria-label="Siguiente">${BTN.next}</button>
        </div>
        ${x?.device ? `<p class="v5-mu-dev">${ti('device-speaker')}<span>En ${esc(x.device)}</span></p>` : ''}
      </div>
      ${next.length ? `<aside class="v5-mu-next"><p class="v5-label">A continuación</p><ol>${next.map((n) => `<li><i${n.art ? ` style="background-image:url('${esc(n.art)}')"` : ''}></i><span><b>${esc(n.title)}</b><small>${esc(n.artist)}</small></span></li>`).join('')}</ol></aside>` : ''}
    </div>`;
  }
  // while the music panel is open the bar and the time move every second
  setInterval(() => {
    if (detail.kind !== 'music' || $('v5Detail').hidden) return;
    const song = v2?.songNow?.();
    const bar = root.querySelector('.v5-mu-bar i'), pos = root.querySelector('.v5-mu-pos');
    if (!song || !bar) return;
    const p = v2.progressAt(song, Date.now());
    bar.style.width = `${(p * 100).toFixed(1)}%`;
    pos.textContent = mmss(p * song.duration);
  }, 1000);

  function onDetailTap(e) {
    restartTimer();
    const el = e.target.closest('[data-act]');
    const act = el?.dataset.act;
    if (act === 'dclose') { closeDetail(); return; }
    if (act === 'evmore') { const i = +el.dataset.i; setEdit(detail.edit?.mode === 'menu' && detail.edit.i === i ? null : { i, mode: 'menu' }); return; }
    if (act === 'evedit') { setEdit({ i: +el.dataset.i, mode: 'edit' }); return; }
    if (act === 'evdel') { setEdit({ i: +el.dataset.i, mode: 'delete' }); return; }
    if (act === 'evcancel') { if (detail.edit?.mode !== 'busy') setEdit(null); return; }
    if (act === 'evsave') { e.preventDefault(); saveEdit(); return; }
    if (act === 'evconfirm') { confirmDelete(); return; }
    if (detail.edit?.mode === 'menu' && !e.target.closest('.v5-ev-menu')) { setEdit(null); return; } // a tap elsewhere closes the little menu
    if (act === 'gcal') { window.wallOpen?.('googlecalendar://'); return; }
    if (act === 'apuntar') { listen(); return; }
    const tab = e.target.closest('[data-day]');
    if (tab) { detail.day = tab.dataset.day; renderDetail(); return; }
    const wv = e.target.closest('[data-wview]');
    if (wv) { detail.kind = wv.dataset.wview; renderDetail(); return; }
    const mb = e.target.closest('[data-mact]');
    if (mb) {
      v2?.musicAction(mb.dataset.mact);
      setTimeout(() => { renderDetail(); loadMusicExtra(true); }, 900); // Spotify has moved on: the song, then what comes next
      return;
    }
    if (e.target.closest('li[data-id]')) onListTap(e);
  }

  /** What a tap opens: [kind, element it grows from, extra] or null. */
  function tapTarget(e) {
    const stop = e.target.closest('.v5-stop');
    if (stop) { const s = lastStops[+stop.dataset.i]; return s ? ['event', stop.querySelector('.v5-stop-dot'), { events: s.events, stop: +stop.dataset.i }] : null; }
    if (e.target.closest('#v5Next')) {
      const info = v2?.nextInfo?.(now());
      return ['event', $('v5Next'), { events: info?.ev ? [info.ev] : [] }];
    }
    if (e.target.closest('#v5Power')) return ['power', $('v5Power')];
    if (e.target.closest('#v5Agenda')) return [merge === 'both' ? 'lists' : 'agenda', $('v5Agenda')];
    if (e.target.closest('#v5Lists')) return ['lists', $('v5Lists')];
    if (e.target.closest('#v5Sea')) return ['sea', $('v5Sea')];
    if (e.target.closest('#v5Week')) return ['week', $('v5Week')];
    if (e.target.closest('#v5Hours')) return ['hours', $('v5Hours')];
    if (e.target.closest('#v5Music')) { loadMusicExtra(true); return ['music', $('v5Music')]; } // not its buttons: they play
    return null;
  }

  /* ---------- drawing ---------- */

  function draw() {
    queued = 0;
    const t = now();
    const { lat, lon } = place();
    root.classList.toggle('portrait', innerHeight > innerWidth);
    root.classList.toggle('dark', sunAltitude(t, lat, lon) < -3); // after sunset the board goes dark
    root.classList.toggle('resting', !!ctx.isDark?.());
    try { christmas(t); } catch (e) { console.warn('Vistazo xmas', e); }
    let action = null;
    try { action = findAction(t); } catch (e) { console.warn('Vistazo action', e); }
    for (const [name, fn] of [['head', () => renderHead(t)], ['next', () => renderNext(t, action)], ['action', () => renderAction(action)], ['sign', fitXmasSign],
      ['hours', () => renderHours(t)], ['day', () => renderDay(t)], ['power', () => renderPower(t)], ['music', () => renderMusic()], ['cards', () => renderCards(t)]]) {
      try { fn(); } catch (e) { console.warn('Vistazo', name, e); }
    }
    root.classList.toggle('with-music', !$('v5Music').hidden);
    if (detail.kind && !$('v5Detail').hidden) {
      if (ctx.isDark?.()) closeDetail();
      else {
        try {
          if (!holding()) renderDetail(); // a form being filled in is left alone
          placeDetail();
        } catch (e) { console.warn('Vistazo detail', e); }
      }
    }
  }

  function render() {
    if (queued) return;
    queued = requestAnimationFrame(draw);
  }

  root.addEventListener('click', (e) => {
    if (e.target.closest('#v5Sheet')) { onSheetTap(e); return; }
    if (e.target.closest('#v5Veil')) { if (!sheet.busy) closeSheet(); return; }
    if (e.target.closest('#v5Detail')) { onDetailTap(e); return; }
    if (holding()) return; // editing or deleting an event: a tap outside does not lose it
    if (e.target.closest('#v5Mic')) { closeDetail(); listen(); return; }
    if (e.target.closest('.v5-xmas')) { const s = xmas(now()); if (s) fly(s.kind); return; }
    const btn = e.target.closest('#v5Music button[data-act]');
    if (btn) { v2?.musicAction(btn.dataset.act); return; }
    if (e.target.closest('#v5Lists li[data-id]')) { onListTap(e); return; } // the small card's items tick straight away
    const open = tapTarget(e);
    if (open) { openDetail(...open); return; }
    if (!$('v5Detail').hidden) closeDetail(); // a tap anywhere else closes it
  });
  root.querySelector('.v5-open-x').innerHTML = ti('x');
  $('v5Detail').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.closest('.v5-form')) { e.preventDefault(); e.target.blur(); saveEdit(); }
  });
  $('v5Detail').addEventListener('submit', (e) => e.preventDefault());
  addEventListener('resize', () => { render(); if (!$('v5Detail').hidden) placeDetail(); });
  setInterval(() => { if ($('v5Clock').textContent !== fmtTime(now())) render(); }, 1000);
  render();

  return { render, draw };
}
