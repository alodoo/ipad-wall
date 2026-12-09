// "Vistazo" (test, ?layout=v5 or Ajustes › Versión de prueba): the wall as a light board that reads at a glance, after
// the mock-up Alex liked (9 Dec 2026). No sky and no sun line: rows, icons and colour only where it means something.
// Top to bottom: time, next event and weather now; the one thing to do; the weather every 2 hours; the day as a
// line with its events; the electricity as a traffic light (and the song); four cards: agenda, lists, sea, next days.
// It reads the same data as Horizonte, from the hidden wall underneath.
import { icon } from './icons.js';
import { weatherText, weatherKind } from './weather.js';
import { fmtTime } from './time.js';
import { sunsetFor, priceSeries, cheapestWindow, priceLevel } from './extras.js';
import { boatSummary, boatArt } from './cards.js';
import { parseWarnings, warningText } from './warnings.js';
import { dayWord } from './travel.js';
import { sunAltitude, weekRow, airLine } from './horizon.js';
import { actionFor, sailingDay } from './action.js';
import { ti } from './tabler.js';
import { eventIcon, tint, dayLine, hourCols, actionEnd } from './vistazo.js';
import { understand, whenText, save as saveSaid, undo as undoSaid } from './voice.js';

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
  const place = () => state.settings.place;
  const scriptUrl = () => state.settings.calendarUrl;
  const on = () => state.settings.cards ?? {};
  const fits = (el) => el.scrollHeight <= el.clientHeight + 1;
  const dark = () => root.classList.contains('dark');

  /* ---------- top: time, next event, weather now ---------- */

  function renderHead(t) {
    $('v5Clock').textContent = fmtTime(t);
    $('v5Date').textContent = shortDate(t);
    // all-day events of the day on the line, as pills under the date
    const d = scriptUrl() ? dayLine(state.agenda.events ?? [], t) : null;
    $('v5Pills').innerHTML = (d?.allDay ?? []).map((e) => {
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
    const d = dayLine(state.agenda.events ?? [], t, 0.06, state.forecast?.daily);
    const x = (p) => `${(p * 100).toFixed(2)}%`;
    // the daylight on the rail, and small sunrise and sunset marks above it
    const sun = d.sun;
    const light = sun?.rise && sun?.set ? `<i class="v5-rail-light" style="left:${x(sun.rise.at)};width:${x(sun.set.at - sun.rise.at)}"></i>` : '';
    const mark = (s, ic, cls) => (s ? `<span class="v5-sunmark ${cls}" style="left:${x(s.at)}">${ti(ic)}<span>${fmtTime(s.time)}</span></span>` : '');
    const fromH = d.from.getHours(), toH = d.to.getHours() || 24;
    const stops = d.stops.map((s) => {
      const e = s.events[0], c = tint(e.color, dark());
      const ic = eventIcon(e.title);
      const more = s.events.length - 1;
      const title = `${e.title}${more ? ` y ${more} más` : ''}`;
      return `<div class="v5-stop${s.past ? ' past' : ''}" style="left:${x(s.at)}">
        <span class="v5-stop-dot" style="background:${c.fill};border-color:${c.edge};color:${c.ink}">${ic ? ti(ic) : `<b>${esc(e.title.trim().charAt(0).toUpperCase())}</b>`}${more ? `<i class="v5-stop-more">+${more}</i>` : ''}</span>
        <span class="v5-stop-time">${fmtTime(e.start)}</span><span class="v5-stop-title">${esc(title)}</span></div>`;
    }).join('');
    const free = !d.stops.length && state.agenda.at ? `<span class="v5-day-free">${d.allDay.length ? 'Solo eventos de todo el día' : 'Nada en el calendario'}</span>` : '';
    el.innerHTML = `<div class="v5-day-side"><b>${d.which === 'hoy' ? 'Hoy' : 'Mañana'}</b><span>${fromH} h</span></div>
      <div class="v5-track">
        <i class="v5-rail"></i>${light}${mark(sun?.rise, 'sunrise', 'rise')}${mark(sun?.set, 'sunset-2', 'set')}${d.now != null ? `<i class="v5-rail-done" style="width:${x(d.now)}"></i><i class="v5-nowmark" style="left:${x(d.now)}"></i>` : ''}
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

  function renderPower(t) {
    const el = $('v5Power');
    const today = on().prices ? priceSeries(state.extras.prices).filter((x) => sameDay(x.time, t)) : [];
    el.hidden = !today.length;
    if (!today.length) { el.innerHTML = ''; return; }
    const hourStart = new Date(t); hourStart.setMinutes(0, 0, 0);
    const cur = today.find((x) => x.time.getTime() === hourStart.getTime());
    const win = cheapestWindow(today, t, 2);
    const max = Math.max(...today.map((x) => x.value));
    const bars = today.map((x) => `<i class="lvl-${priceLevel(x.value, today)}${x.time < hourStart ? ' past' : ''}${cur && x === cur ? ' cur' : ''}" style="height:${Math.max(10, Math.round((x.value / max) * 100))}%"></i>`).join('');
    el.innerHTML = `${ti('bolt', 'v5-power-icon')}
      <div class="v5-bars-wrap"><div class="v5-bars" aria-hidden="true">${bars}</div><p class="v5-axis"><span>0 h</span><span>12 h</span><span>23 h</span></p></div>
      <div class="v5-price">${cur ? `<b>${euro(cur.value)} €</b><span>kWh ahora, ${priceLevel(cur.value, today)}</span>` : ''}
        <span class="v5-cheap">${win ? `Más barata ${win.start.getHours()}–${win.end.getHours() || 24} h` : 'Lo barato de hoy ya pasó'}</span></div>`;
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

  function agendaEvents(t) {
    // the days after the one on the line
    const d = dayLine(state.agenda.events ?? [], t);
    const after = ymd(d.day);
    const base = v2 ? v2.agendaEvents(state.agenda.events, t) : state.agenda.events ?? [];
    return base.filter((e) => (e.allDay ? e.day > after : ymd(e.start) > after));
  }

  function renderAgenda(t) {
    const el = $('v5Agenda');
    if (!scriptUrl()) { el.innerHTML = `${head('calendar-event', 'Agenda')}<p class="v5-empty">Conecta tu calendario en Ajustes.</p>`; el.dataset.empty = ''; return; }
    const events = agendaEvents(t);
    el.dataset.empty = !events.length && state.agenda.at ? '1' : '';
    const tomorrow = new Date(t); tomorrow.setDate(tomorrow.getDate() + 1);
    if (!events.length) {
      el.innerHTML = merge === 'both'
        ? `${head('notes', 'Agenda y listas')}<p class="v5-empty">Nada en los próximos días ni en Compra o Pared.</p>`
        : `${head('calendar-event', 'Agenda')}<p class="v5-empty">${state.agenda.at ? 'Nada en los próximos días.' : ''}</p>`;
      return;
    }
    const label = (e) => {
      const d = e.allDay ? new Date(`${e.day}T12:00`) : e.start;
      return sameDay(d, tomorrow) ? 'Mañana' : WEEKDAY[d.getDay()];
    };
    const tail = merge === 'lists' ? '<p class="v5-none-line">Compra y Pared: nada apuntado</p>' : '';
    const rows = (n, end) => {
      let last = '';
      const html = events.slice(0, n).map((e) => {
        const l = label(e), show = l !== last; last = l;
        return `<div class="v5-row"><span class="v5-row-day">${show ? l : ''}</span><span class="v5-row-time">${e.allDay ? 'todo' : fmtTime(e.start)}</span><span class="v5-row-title"><i class="v5-dot small" style="background:${tint(e.color, dark()).edge}"></i><span>${esc(e.title)}</span></span></div>`;
      }).join('');
      const more = events.length - n;
      return `${head('calendar-event', 'Agenda')}${html}${more > 0 ? `<p class="v5-more">y ${more} más</p>` : ''}${end}`;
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
    const paint = (c, p, end = '') => { el.innerHTML = head('shopping-cart', 'Listas') + list('compra', 'Compra', data.compra, c) + list('pared', 'Pared', data.pared, p) + end; return fits(el); };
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
    if (!s) { el.innerHTML = ''; return; }
    const detail = [`Rachas ${s.gust} kn ${s.dir}`, s.wave != null ? `olas ${comma(s.wave)} m` : null].filter(Boolean);
    // underneath: the three days' lights in a column, and the sailboat moving with tomorrow's sea and sky
    el.innerHTML = `${head('sailboat', `Mar · ${s.which.toLowerCase()}`, `lvl-${s.level}`)}
      <p class="v5-verdict lvl-${s.level}">${esc(s.words)}</p>
      <p class="v5-detail">${detail.join(' · ')}</p>
      ${s.coastal ? `<p class="v5-detail v5-warn">${esc(warningText(s.coastal, t))}</p>` : ''}
      <div class="v5-sea-foot"><p class="v5-lights">${s.days.map((d) => `<span><i class="lvl-${d.level}"></i>${d.label}</span>`).join('')}</p>${boatArt(s.level, s.sky)}</div>`;
    for (const sel of ['.v5-warn', '.v5-detail', '.v5-lights']) if (!fits(el)) el.querySelector(sel)?.remove(); // least useful first
    if (!fits(el)) el.querySelector('.v5-sea-foot')?.remove();
  }

  function renderWeek(t) {
    const el = $('v5Week');
    // up to six days after today, side by side like the hours (rainy ones in blue)
    const days = weekRow(state.forecast, t, 7).filter((d) => d.label !== 'Hoy').slice(0, 6);
    el.hidden = !days.length;
    el.classList.remove('no-min', 'no-p');
    el.innerHTML = `<h3><span class="v5-tile">${icon('partly')}</span><span>Próximos días</span></h3>
      <div class="v5-wdays">${days.map((d) => {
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

  /* ---------- drawing ---------- */

  function draw() {
    queued = 0;
    const t = now();
    const { lat, lon } = place();
    root.classList.toggle('portrait', innerHeight > innerWidth);
    root.classList.toggle('dark', sunAltitude(t, lat, lon) < -3); // after sunset the board goes dark
    root.classList.toggle('resting', !!ctx.isDark?.());
    let action = null;
    try { action = findAction(t); } catch (e) { console.warn('Vistazo action', e); }
    for (const [name, fn] of [['head', () => renderHead(t)], ['next', () => renderNext(t, action)], ['action', () => renderAction(action)],
      ['hours', () => renderHours(t)], ['day', () => renderDay(t)], ['power', () => renderPower(t)], ['music', () => renderMusic()], ['cards', () => renderCards(t)]]) {
      try { fn(); } catch (e) { console.warn('Vistazo', name, e); }
    }
    root.classList.toggle('with-music', !$('v5Music').hidden);
  }

  function render() {
    if (queued) return;
    queued = requestAnimationFrame(draw);
  }

  root.addEventListener('click', (e) => {
    if (e.target.closest('#v5Sheet')) { onSheetTap(e); return; }
    if (e.target.closest('#v5Veil')) { if (!sheet.busy) closeSheet(); return; }
    if (e.target.closest('#v5Mic')) { listen(); return; }
    const btn = e.target.closest('#v5Music button[data-act]');
    if (btn) { v2?.musicAction(btn.dataset.act); return; }
    if (e.target.closest('#v5Lists')) { onListTap(e); return; }
    if ((e.target.closest('#v5Agenda') || e.target.closest('#v5Day')) && scriptUrl()) window.wallOpen?.('googlecalendar://');
  });
  addEventListener('resize', render);
  setInterval(() => { if ($('v5Clock').textContent !== fmtTime(now())) render(); }, 1000);
  render();

  return { render, draw };
}
