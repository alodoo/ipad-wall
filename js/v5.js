// "Vistazo": the wall that reads at a glance, on the TV and on the iPad. It shows only what matters now and shares out the
// room (since 21 Dec 2026): the clock and the weather stay put, and leaving, the day, the agenda, the lists, the price, the
// lights and the music come, go and grow around them. A tap opens a card with everything in it. Christmas and "Apuntar" too.
// It reads the same data as Horizonte, from the hidden wall underneath.
import { icon } from './icons.js';
import { weatherKind } from './weather.js';
import { fmtTime } from './time.js';
import { priceSeries, cheapestWindow, priceLevel, boatLevel } from './extras.js';
import { boatSummary, boatArt } from './cards.js';
import { parseWarnings, warningText } from './warnings.js';
import { sunAltitude } from './horizon.js';
import { ti } from './tabler.js';
import { eventIcon, tint, eventWhen, agendaDays, priceDays, seaHours, dayName } from './vistazo.js';
import { understand, whenText, save as saveSaid, undo as undoSaid } from './voice.js';
import { canEdit, fromForm, changed, deleteEvent, editEvent, problem, dateValue, timeValue } from './eventedit.js';
import { season, FLIGHT_GAP, fireworksNow, sleighArt, camelsArt, snowHtml, fireworksHtml } from './xmas.js';
import { board } from './board.js';
import { panelUrl, planFor } from './hoy.js';
import { Stage } from './boardlayout.js';
import { createLights } from './lights.js';
import { switchKey, houseIcon } from './boarddraw.js';
import { createRemote } from './remote.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const comma = (n) => String(n).replace('.', ',');
const euro = (v) => v.toFixed(2).replace('.', ',');
const WEEKDAY = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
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
  const TV = window.__tvScale || 0; // the TV build's scale for the cards that open; 0 on the iPad
  const detail = { kind: null, events: null, day: 'today', timer: 0, closing: 0, edit: null }; // the card opened, if any
  // detail.edit, on an event: { i, mode: 'menu' | 'edit' | 'delete' | 'busy' | 'done', back, values, msg }
  const holding = () => ['edit', 'delete', 'busy'].includes(detail.edit?.mode); // a form open: no closing by itself
  const place = () => state.settings.place;
  const scriptUrl = () => state.settings.calendarUrl;
  const on = () => state.settings.cards ?? {};
  const dark = () => true; // its cards are dark blue all day long
  // Christmas (6 Dec – 6 Jan), unless it is switched off in Ajustes
  const xmas = (t) => (ctx.xmasOn?.() !== false ? season(t) : null);
  const snow = document.createElement('div'); snow.className = 'v5-snow'; snow.setAttribute('aria-hidden', 'true');
  root.append(snow);
  let flightTimer = 0;
  /** Papá Noel's sleigh (until Christmas Day) or the Kings on their camels (after) across the sky; true if it set off. */
  function fly(kind) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('resting')) return false;
    if (root.querySelector('.v5-flight')) return false; // one at a time
    const el = document.createElement('div');
    el.className = `v5-flight ${kind}`;
    el.innerHTML = kind === 'santa' ? sleighArt() : camelsArt();
    root.append(el);
    let gone = false;
    const done = () => { if (gone) return; gone = true; el.remove(); clearTimeout(flightTimer); flightTimer = setTimeout(flights, FLIGHT_GAP); };
    el.addEventListener('animationend', (e) => { if (e.target === el) done(); });
    setTimeout(done, 40000);
    return true;
  }
  /** All season long: a flight, then FLIGHT_GAP of sky, then another (not on the night screen nor over an open panel). */
  function flights() {
    clearTimeout(flightTimer);
    const s = xmas(now());
    if (s && $('v5Detail').hidden && fly(s.kind)) return; // the next one is set when this one has gone
    flightTimer = setTimeout(flights, FLIGHT_GAP);
  }
  flightTimer = setTimeout(flights, 1000);
  function christmas(t) {
    const s = xmas(t);
    root.classList.toggle('xmas', !!s);
    if (s && !snow.firstChild) snow.innerHTML = snowHtml();
    const fw = root.querySelector('.v5-fireworks');
    if (s && fireworksNow(t)) {
      if (!fw) { const el = document.createElement('div'); el.className = 'v5-fireworks'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = fireworksHtml(); root.append(el); }
    } else fw?.remove();
  }

  /* ---------- the board: what to show (board.js) and where (boardlayout.js) ---------- */

  const stage = new Stage($('v5Stage'));
  const lights = createLights({ scriptUrl, isDark: () => !!ctx.isDark?.(), changed: () => render() });
  let events = []; // as last drawn: the cards point at them by number
  let shown = { sig: '', clock: '' };
  const born = Date.now();

  // on the TV's own screen, the TV is not one more thing to switch
  const house = () => { const d = lights.data(); if (!d || !TV) return d; const list = d.list.filter((l) => l.kind !== 'tv'); return list.length ? { ...d, list } : null; };

  function renderBoard(t) {
    const on5 = on(), url = scriptUrl();
    const trip = url ? v2?.tripNow?.(t) ?? null : null;
    events = url ? state.agenda.events ?? [] : [];
    const m = board({
      t, forecast: state.forecast, triedFetch: state.triedFetch, fetchedAt: state.fetchedAt, events, trip,
      calendar: !url ? 'off' : state.agenda.at ? 'ok' : 'loading',
      lists: url ? v2?.listData?.() ?? null : null, song: v2?.songNow?.() ?? null,
      warnings: parseWarnings(state.warnings.json, t),
      prices: on5.prices ? priceSeries(state.extras.prices) : null, boat: on5.boat ? state.extras.boat : null, air: on5.air ? state.extras.air : null,
      lights: house(), plan: planFor(state.hoy, t), xmas: !!xmas(t),
    });
    const w = root.clientWidth, h = root.clientHeight, still = Date.now() - born < 4000; // while the first data comes in, nothing slides about
    const sig = JSON.stringify([m, w, h, still, trip?.map?.length ?? 0]);
    if (sig === shown.sig) return;
    shown = { sig, clock: m.clock };
    stage.still = still;
    stage.render(m, { w, h, mapSrc: trip?.map ?? null, xmas: !!xmas(t) });
    placeButtons();
  }

  // "Apuntar": a quiet round button at the end of the date's line (the TV has no microphone, and no keyboard to speak of)
  // and over it, next to the time, the gear that opens Ajustes: always there (the TV keeps the button that comes with a touch)
  const HOUSE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 11 12 3l10 8M4.500 9.500V21h15V9.500"/>${[['8.2', '10.2', '#ffd36a'], ['12.8', '10.2', '#ff8f6b'], ['8.2', '14.8', '#6fa0ff'], ['12.8', '14.8', '#7fd6e8']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="3" height="3" rx=".6" fill="${c}" stroke="none"/>`).join('')}</svg>`;
  function placeButtons() {
    const mic = $('v5Mic'), gear = $('v5Gear'), house = $('v5Panel'), g = stage.g;
    const left = Math.round((g.PAD + g.LEFT) * g.k - 48), top = Math.round((g.PAD + g.TOP - 20) * g.k - 28); // at the end of the date's line
    gear.hidden = !!TV;
    if (!TV && !gear.firstElementChild) gear.innerHTML = ti('settings');
    gear.style.left = `${left + 10}px`; gear.style.top = `${Math.round(g.PAD * g.k) + 4}px`; // level with the top of the time, its right edge over the microphone's
    // and between the two, the house of the projects' panel, with its rooms lit
    house.hidden = !!TV;
    if (!TV && !house.firstElementChild) house.innerHTML = HOUSE;
    const from = Math.round(g.PAD * g.k) + 42;
    house.style.left = `${left + 10}px`; house.style.top = `${Math.round((from + top - 38) / 2)}px`;
    mic.hidden = !!TV || !scriptUrl();
    if (mic.hidden) return;
    if (!mic.firstElementChild) mic.innerHTML = ti('microphone');
    mic.style.left = `${left}px`; mic.style.top = `${top}px`;
  }

  function onListTap(e) {
    const li = e.target.closest('li[data-id]');
    if (!li || li.classList.contains('done') || !v2) return;
    const key = li.closest('ul').dataset.list;
    li.classList.add('done');
    setTimeout(() => v2.completeItem(key, li.dataset.id), 700); // a moment to see it ticked, then it goes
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

  /* ---------- tap to see more: a card opens over everything under the clock, for 15 seconds ---------- */

  const OPEN_FOR = 15000;
  // everything under the clock
  const zone = () => {
    const g = stage.g, top = (g.PAD + g.TOP + g.GAP) * g.k, h = (g.H - g.PAD) * g.k - top;
    return { left: g.PAD * g.k, top, width: (g.W - 2 * g.PAD) * g.k, height: innerHeight > innerWidth ? Math.min(h, 640) : h };
  };
  // …but only as tall as what it says needs: an event or the lists are a few lines
  const room = () => {
    const z = zone(), u = TV || 1, el = $('v5Detail'), body = $('v5DetailBody'), cap = { week: 400, hours: 380 }[detail.kind];
    if (cap) return { ...z, height: Math.min(z.height, cap * u) };
    if (detail.kind !== 'event' && detail.kind !== 'lists' && detail.kind !== 'home') return z;
    const css = el.style.cssText, hid = el.hidden;
    el.hidden = false; el.style.cssText = `left:0;top:0;width:${z.width}px;height:auto;visibility:hidden;transition:none`; body.style.height = 'auto';
    const h = el.offsetHeight;
    // back in its place at once: with a card open, the measuring place must not become the start of a slide
    el.hidden = hid; el.style.cssText = `${css};transition:none`; body.style.height = '';
    void el.offsetWidth; el.style.cssText = css;
    return { ...z, height: Math.min(z.height, Math.max(h + 14 * u, 230 * u)) };
  };
  const box = (r) => `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;

  function openDetail(kind, from, extra = {}) {
    const el = $('v5Detail');
    const wasOpen = !el.hidden && !detail.closing;
    clearTimeout(detail.closing); detail.closing = 0;
    Object.assign(detail, { kind, events: null, day: 'today', edit: null }, extra);
    renderDetail();
    const z = room();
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
  }

  function closeDetail() {
    const el = $('v5Detail');
    if (el.hidden || detail.closing) return;
    clearTimeout(detail.timer);
    el.classList.add('closing');
    detail.closing = setTimeout(() => {
      el.hidden = true; el.className = 'v5-open'; detail.closing = 0;
      detail.kind = null; detail.edit = null;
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
      hours: () => hoursDetail(t), music: () => musicDetail(), home: () => homeDetail(),
    }[detail.kind]?.() ?? '';
    body.innerHTML = html;
    body.className = `v5-open-body is-${detail.kind}`;
    if (TV) void body.offsetHeight; // the TV lays its spacing out when something is measured: now, before this is seen
  }

  /* an event: everything we know about it */
  function eventDetail(t) {
    const list = detail.events ?? [];
    const ed = detail.edit;
    if (ed && ed.mode !== 'menu') return editView(list[ed.i], ed, t);
    const trip = v2?.tripNow?.(t);
    const one = (e, big, i) => {
      const c = tint(e.color, dark());
      const ic = eventIcon(e.title);
      const w = eventWhen(e, t);
      const go = trip && trip.ev.start.getTime() === e.start?.getTime() && trip.ev.title === e.title ? trip.text ?? '' : '';
      const row = (icon, text) => (text ? `<p class="v5-ev-row">${ti(icon)}<span>${esc(text)}</span></p>` : '');
      const more = canEdit(e) ? `<button class="v5-ev-more" data-act="evmore" data-i="${i}" aria-label="Editar o eliminar">${ti('dots')}</button>
        ${ed?.mode === 'menu' && ed.i === i ? `<div class="v5-ev-menu"><button data-act="evedit" data-i="${i}">${ti('pencil')}Editar</button><button class="danger" data-act="evdel" data-i="${i}">${ti('trash')}Eliminar</button></div>` : ''}` : '';
      return `<article class="v5-ev${big ? ' big' : ''}${more ? ' has-more' : ''}">${more}
        <span class="v5-ev-dot" style="background:${c.fill};border-color:${c.edge};color:${c.ink}">${ic ? ti(ic) : `<b>${esc(e.title.trim().charAt(0).toUpperCase())}</b>`}</span>
        <div class="v5-ev-text"><h3>${esc(e.title)}</h3>
          <p class="v5-ev-when">${esc(w.day)} · ${esc(w.time)}</p>${w.rel ? `<p class="v5-ev-rel">${esc(w.rel)}</p>` : ''}
          ${row('map-pin', e.place)}${row(trip?.mode === 'walk' ? 'run' : 'car', go)}${row('calendar-event', e.calendar ? `Calendario ${e.calendar}` : '')}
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

  // where the card sits: under the clock; while editing, at the top, clear of the iPad keyboard
  function placeDetail(anim) {
    const el = $('v5Detail');
    const ed = detail.edit;
    const typing = ed && (ed.mode === 'edit' || (ed.mode === 'busy' && ed.back === 'edit'));
    const z = typing ? zone() : room();
    if (anim) el.classList.add('grow');
    el.style.cssText = box(typing ? { left: z.left, top: z.left, width: z.width, height: 260 * (TV || 1) } : z);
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
    const tools = TV ? '' : `<button type="button" class="v5-btn small" data-act="gcal">${ti('external-link')}<span>Google Calendar</span></button>`;
    if (!days.length) return dhead(ti('calendar-event'), 'Agenda', 'Nada en los próximos 7 días.', tools);
    const groups = days.map((g) => `<section class="v5-ag-day"><h4>${esc(g.label)}</h4>${g.events.map((e) => `<p class="v5-ag-ev">
        <span class="v5-ag-time">${e.allDay ? 'todo' : fmtTime(e.start)}</span><i class="v5-dot small" style="background:${tint(e.color, dark()).edge}"></i>
        <span class="v5-ag-title">${esc(e.title)}${e.place ? `<small>${esc(e.place)}</small>` : ''}</span></p>`).join('')}</section>`).join('');
    return `${dhead(ti('calendar-event'), 'Agenda', 'Los próximos 7 días', tools)}<div class="v5-ag">${groups}</div>`;
  }

  /* the lists, whole, to tick off */
  function listsDetail() {
    const data = v2?.listData?.();
    const tools = TV ? '' : `<button type="button" class="v5-btn small primary" data-act="apuntar">${ti('microphone')}<span>Apuntar</span></button>`;
    if (!data) return dhead(ti('shopping-cart'), 'Listas', 'Las listas salen con el script de Google conectado.');
    const col = (key, name, items) => `<section class="v5-ls"><h4>${name}${items.length ? ` · ${items.length}` : ''}</h4>
      ${items.length ? `<ul data-list="${key}">${items.map((i) => `<li data-id="${esc(i.id)}"><i></i><span>${esc(i.title)}</span></li>`).join('')}</ul>` : '<p class="v5-empty">Nada apuntado.</p>'}</section>`;
    return `${dhead(ti('shopping-cart'), 'Listas', 'Toca una cosa para tacharla', tools)}<div class="v5-lists-big v5-lists">${col('compra', 'Compra', data.compra)}${col('pared', 'Pared', data.pared)}</div>`;
  }

  /* everything that can be switched, room by room */
  function homeDetail() {
    const d = house();
    if (!d) return dhead(houseIcon, 'Casa', 'Sale con Home Assistant conectado.');
    const rooms = new Map();
    for (const l of d.list) { const r = l.room ?? 'Otras'; if (!rooms.has(r)) rooms.set(r, []); rooms.get(r).push(l); }
    const lit = d.list.filter((l) => l.on).length;
    return `${dhead(houseIcon, 'Casa', d.off ? 'Home Assistant no responde' : lit ? `${lit} ${lit > 1 ? 'cosas encendidas' : 'cosa encendida'}` : 'Todo apagado')}
      <div class="v5-home${d.off ? ' off' : ''}">${[...rooms].map(([r, list]) => `<section><h4>${esc(r)}</h4><div>${list.map((l) => switchKey(l, 'v5-key')).join('')}</div></section>`).join('')}</div>`;
  }

  /* the sea, hour by hour, with the boat in big */
  function seaDetail(t) {
    const warns = parseWarnings(state.warnings.json, t);
    const s = on().boat ? boatSummary(state.extras.boat, t, warns, state.forecast, { today: t.getHours() < 12 }) : null;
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
    const light = e.target.closest('[data-light]');
    if (light) { lights.tap(light.dataset.light); return; }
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

  /** The projects' panel takes the wall's place on the same screen; it has a button back, and comes back alone. */
  const openPanel = (room) => window.wallOpen?.(new URL(panelUrl(room), location.href).href);

  /** What a tap opens: [kind, element it grows from, extra] or null. */
  function tapTarget(e) {
    const el = e.target.closest('#v5Stage [data-open]');
    if (!el) return null;
    const kind = el.dataset.open, from = el.closest('.w-card') ?? el;
    if (kind === 'event') {
      const list = String(el.dataset.ref ?? '').split(',').map((i) => events[+i]).filter(Boolean);
      return list.length ? ['event', from, { events: list }] : null;
    }
    if (kind === 'panel') { openPanel(el.dataset.room); return null; }
    if (kind === 'agenda' && !scriptUrl()) return null;
    if (kind === 'music') loadMusicExtra(true);
    return [kind, from];
  }

  /* ---------- drawing ---------- */

  function draw() {
    queued = 0;
    const t = now();
    const { lat, lon } = place();
    root.classList.toggle('night', sunAltitude(t, lat, lon) < -3); // snow only after dark
    root.classList.toggle('resting', !!ctx.isDark?.());
    try { christmas(t); } catch (e) { console.warn('Vistazo xmas', e); }
    try { renderBoard(t); } catch (e) { console.error('Vistazo', e); }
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
    if (e.target.closest('#v5Gear')) { closeDetail(); ctx.openSettings?.(); return; }
    if (e.target.closest('#v5Panel')) { closeDetail(); openPanel(); return; }
    if (e.target.closest('.v5-xmas')) { const s = xmas(now()); if (s) fly(s.kind); return; }
    const light = e.target.closest('[data-light]');
    if (light) { lights.tap(light.dataset.light); return; }
    const btn = e.target.closest('[data-music]');
    if (btn) { v2?.musicAction(btn.dataset.music); return; }
    if (e.target.closest('#v5Stage li[data-id]')) { onListTap(e); return; } // the small card's items tick straight away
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
  setInterval(() => { if (shown.clock !== fmtTime(now())) render(); }, 1000);
  setInterval(lights.tick, 5000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) lights.tick(); });
  document.fonts?.ready.then(() => { stage.forget(); shown.sig = ''; render(); }); // measured with the real letters
  setTimeout(render, 4200);
  lights.refresh();
  render();

  /** The TV's remote, in the TV's own app (tvapp.js asks for it). */
  const remote = ({ exit }) => createRemote({
    root, exit,
    board: $('v5Stage'),
    scope: () => (!$('v5Sheet').hidden ? $('v5Sheet') : !$('v5Detail').hidden && !detail.closing ? $('v5Detail').querySelector('.v5-ev-menu') ?? $('v5Detail') : $('v5Stage')),
    touched: () => { if (!$('v5Detail').hidden && !detail.closing) restartTimer(); },
    back: () => {
      if (!$('v5Sheet').hidden) { if (!sheet.busy) closeSheet(); return true; }
      if ($('v5Detail').hidden || detail.closing) return false;
      if (detail.edit?.mode === 'busy') return true;
      if (['menu', 'edit', 'delete'].includes(detail.edit?.mode)) setEdit(null); else closeDetail();
      return true;
    },
  });

  return { render, draw, remote };
}
