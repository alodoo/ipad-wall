import { fmtTime, fmtDate, fmtWeekday, fmtIn, isNight, shouldReload, dawnFade, eveningDim } from './time.js';
import { skyColors, sunProgress } from './sky.js';
import { moonPhase } from './moon.js';
import {
  weatherText, weatherKind, rainOutlook, staleNote, adviceLine,
  fetchForecast, loadCachedForecast, searchPlaces,
} from './weather.js';
import { addPhotos, listPhotoIds, getPhoto, countPhotos, clearPhotos, shuffled } from './photos.js';
import { loadSettings, saveSettings } from './settings.js';
import { icon, moonIcon } from './icons.js';
import { sceneFor, presetScene, twilightFor } from './scene.js';
import { createAmbient } from './ambient.js';
import { createGlobe } from './globe.js';
import { swipeKind, nextNightView, angleStep } from './earth.js';
import { hourlyStrip, MARINAS, fetchAir, fetchBoat, boatFromData, fetchPrices, airIsSerious } from './extras.js';
import { sunsetCard, boatCard, airCard, pricesCard, countdownCard, radarCard, cardOrder } from './cards.js';
import { fetchRadarFrame, loadFrames, saveFrames, addFrame, radarSummary, radarRelevant, paintRadar, AEMET_RADAR_PAGE } from './radar.js';
import { COAST } from './coast-valencia.js';
import { createV2 } from './v2.js';
import { createV3 } from './v3.js';
import { createV5 } from './v5.js';
import { agendaView, nightLine, fetchAgenda, loadCachedAgenda, isScriptUrl } from './agenda.js';
import { ZONES, parseWarnings, warningText, fetchWarnings, loadCachedWarnings } from './warnings.js';
import { xmasOn, staysAwake, XMAS_KEY } from './xmas.js';
import { connectTvApp } from './tvapp.js';
import { HOY_EVERY, cleanCode, fetchHoy, loadCachedHoy, unpairHoy, planFor } from './hoy.js';
import { STATION_EVERY, nearStation, fetchStation, loadCachedStation, withStation } from './station.js';

const $ = (id) => document.getElementById(id);
const WEATHER_EVERY = 15 * 60000;
const EXTRAS_EVERY = 30 * 60000;
const AGENDA_EVERY = 3 * 60000; // a new event is on the wall within 3 minutes
const AGENDA_EVERY_DARK = 10 * 60000; // at night or with the screen off
const AGENDA_ON_TOUCH = 30000; // a touch fetches it again if the last look is older than this
const RADAR_EVERY = 5 * 60000; // AEMET publishes every 10 min; the script caches 5
const CARD_EVERY = 12000;
const WAKE_FOR = 60000;

// test layout "pared útil": index.html?layout=v2 (the shell passes it on)
// The wall with the day's things (next event, lists, music) is the default; ?layout=v1 keeps the old weather wall.
// Horizonte is the wall (since 7 Dec 2026). ?layout=v2 is the design before it (kept, switchable in Ajustes),
// ?layout=v1 the classic weather wall. Horizonte is drawn on top of a hidden v2 wall, whose data it reads.
// Tests (9 Dec 2026), chosen with ?layout= or in Ajustes › Versión de prueba (kept on this iPad as ipad-wall:prueba):
// v4 "Horizonte de lejos" (Horizonte with one big action line and bigger text) and v5 "Vistazo" (a light board).
const ASKED_LAYOUT = new URLSearchParams(location.search).get('layout');
const TRYING = (() => { try { return localStorage.getItem('ipad-wall:prueba'); } catch { return null; } })();
const LAYOUT = ASKED_LAYOUT ?? (TRYING === 'v4' || TRYING === 'v5' ? TRYING : null);
const LAYOUT_V2 = LAYOUT !== 'v1'; // the v2 data (lists, Spotify, trip): used by v2 and by Horizonte
const LAYOUT_V3 = LAYOUT !== 'v1' && LAYOUT !== 'v2'; // Horizonte and the tests on top of the hidden wall (v4, v5)
const LAYOUT_V4 = LAYOUT === 'v4';
const LAYOUT_V5 = LAYOUT === 'v5';
if (LAYOUT_V2) document.body.classList.add('v2');
if (LAYOUT_V3) document.body.classList.add('is-v3');
if (LAYOUT_V5) document.body.classList.add('is-v5');
const LAYOUT_QS = ['v1', 'v2', 'v4', 'v5'].includes(ASKED_LAYOUT) ? `&layout=${ASKED_LAYOUT}` : '';
const hooks = { nightMusic: () => '' };
let v3 = null; // the Horizonte test layout, when ?layout=v3 // filled in by the new wall once it starts
// if anything ever scrolls the page (iPad Safari can, despite everything being fixed), put it straight back
addEventListener('scroll', () => { if (scrollX || scrollY) scrollTo(0, 0); }, { passive: true });

const state = {
  settings: loadSettings(),
  forecast: null,
  fetchedAt: null,
  triedFetch: false,
  lastMinute: -1,
  wakeUntil: 0,
  photoOrder: [],
  photoPos: 0,
  photoTimer: null,
  photoUrl: null,
  front: 'A',
  wakeLock: null,
  extras: { air: null, boat: null, prices: null },
  radar: { frames: loadFrames(), summary: null, error: null, at: 0, stop: null, force: false },
  agenda: { events: [], at: null, error: false },
  warnings: { json: null, error: null },
  station: loadCachedStation(), // the thermometer near home (Meteoclimatic), for the big temperature
  hoy: loadCachedHoy(), // today's workout and tasks (js/hoy.js)
  cards: [],
  cardIndex: 0,
  cardTimer: null,
  photosReady: false,
  nightView: (() => { try { return localStorage.getItem('ipad-wall:nightView') === 'clock' ? 'clock' : 'globe'; } catch { return 'globe'; } })(),
};

const now = () => new Date();
const sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const marina = () => MARINAS.find((m) => m.id === state.settings.marina) ?? MARINAS[0];
const ambient = createAmbient($('ambient'));
const globe = createGlobe($('globe'), { dayUrl: 'img/earth-day.jpg', nightUrl: 'img/earth-night.jpg', style: state.settings.night.globe });
// the night screen's colours go with the globe: soft white with the lines, the old warm brown with the satellite Earth
const applyGlobeLook = () => document.body.classList.toggle('globe-satellite', state.settings.night.globe === 'satellite');
applyGlobeLook();
globe.setPlace(state.settings.place);

function applyAmbient() {
  const mode = state.settings.ambient;
  const c = state.forecast?.current;
  let scene = presetScene(mode === 'auto' ? 'off' : mode, now());
  if (mode === 'auto' && c) {
    const t = Date.now();
    const nextHour = Math.max(0, ...state.forecast.minutely
      .filter((m) => m.time.getTime() >= t - 15 * 60000 && m.time.getTime() <= t + 60 * 60000)
      .map((m) => m.precip));
    const t0 = now();
    const today = state.forecast.daily.find((d) => sameDay(d.date, t0));
    scene = sceneFor(c.code, c.isDay, c.precip ?? 0, nextHour, twilightFor(today, t0));
  }
  ambient.setScene(scene);
  // lighter darkening layer at sunset/sunrise so the sun keeps its colour
  document.body.classList.toggle('twilight', scene.name === 'atardecer' || scene.name === 'amanecer');
}
window.wallDebug = {
  station: () => ({ station: state.station, measured: !!state.forecast?.current?.measured, model: state.forecast?.current?.model ?? null }),
  strike: () => ambient.strike(),
  lastBolt: () => ambient.lastBolt(),
  cards: () => state.cards.map((c) => c.id),
  showCard: (id) => { const i = state.cards.findIndex((c) => c.id === id); if (i >= 0) showCard(i, false); return i >= 0; },
  current: () => state.cards[state.cardIndex]?.id,
  sunPath: () => state.sunPath,
  radar: () => ({ frames: state.radar.frames.length, summary: state.radar.summary, error: state.radar.error, at: state.radar.at }),
  showRadar: () => { state.radar.force = true; buildCards(); showCard(state.cards.findIndex((c) => c.id === 'radar'), false); },
  nightView: () => (globe.ok ? state.nightView : 'clock'),
  tasks: () => v2?.refreshTasks(),
  globe: () => ({ ok: globe.ok, style: globe.style(), ready: globe.ready(), offset: globe.offset(), tilt: globe.tilt(), away: globe.away(), roll: globe.roll(), spinning: globe.spinning(), fling: globe.fling?.() }),
};

/* ---------- weather ---------- */

function todayAndTomorrow(t) {
  const days = state.forecast?.daily ?? [];
  const i = days.findIndex((d) => sameDay(d.date, t));
  return i === -1 ? [null, null, []] : [days[i], days[i + 1] ?? null, days.slice(i + 2, i + 6)];
}

function renderHours(f, t) {
  $('hours').innerHTML = hourlyStrip(f, t, 12).map((x) => (x.kind === 'sun'
    ? `<li class="hsun"><span class="hl">${x.label}</span>${icon(x.event === 'Amanecer' ? 'sunrise' : 'sunset')}<span class="ht">${x.event === 'Amanecer' ? 'Amanecer' : 'Puesta'}</span><span class="hp"></span></li>`
    : `<li><span class="hl">${x.label}</span>${icon(weatherKind(x.code, x.isDay))}<span class="ht">${x.temp}°</span><span class="hp">${x.prob >= 20 ? `${x.prob} %` : ''}</span></li>`)).join('');
}

function renderDays(t) {
  const [, tomorrow, next] = todayAndTomorrow(t);
  $('tomorrow').innerHTML = tomorrow ? `<p class="tl">Mañana</p>
    <div class="tm">${icon(weatherKind(tomorrow.code, true))}
      <span class="tmax">${tomorrow.max}°</span><span class="tmin">${tomorrow.min}°</span>
      <span class="tc">${weatherText(tomorrow.code)}${tomorrow.prob >= 30
        ? `<small>${tomorrow.prob} % de lluvia</small>` : '<small class="dry">Sin lluvia</small>'}</span>
    </div>` : '';
  $('week').innerHTML = next.map((d) => `<li>
      <span class="day">${fmtWeekday(d.date)}${d.prob >= 30 ? `<span class="p">${d.prob} %</span>` : ''}</span>
      <span class="temps">${icon(weatherKind(d.code, true))}<span class="hi">${d.max}°</span><span class="lo">${d.min}°</span></span>
    </li>`).join('');
}

function renderWeather() {
  const f = state.forecast;
  const t = now();
  if (!f) {
    if (state.triedFetch) {
      $('temp').textContent = '';
      $('cond').textContent = 'Sin datos del tiempo';
      $('stale').textContent = 'Sin conexión. Lo vuelvo a intentar en unos minutos.';
    }
    return;
  }
  const c = withStation(f.current, nearStation(state.settings.place) ? state.station : null, t);
  $('temp').textContent = `${c.temp}°`;
  $('cond').textContent = weatherText(c.code);
  $('nowIcon').innerHTML = icon(weatherKind(c.code, c.isDay));
  const rain = rainOutlook(f, t);
  $('rain').textContent = rain;
  $('rain').classList.toggle('wet', !rain.startsWith('No se espera'));
  $('advice').textContent = adviceLine(f, t, { ignoreRain: !rain.startsWith('No se espera') });
  $('feels').textContent = `Sensación de ${c.feels}°, viento de ${c.wind} km/h.`;
  renderWarnings();
  renderHours(f, t);
  v2?.renderWeather(f, t);
  renderDays(t);
  $('stale').textContent = staleNote(state.fetchedAt, t);
  applyAmbient();
  try { updateSunPath(); } catch (e) { console.warn('Sun path', e); }
  v3?.render();
}

async function refreshWeather() {
  const { lat, lon } = state.settings.place;
  try {
    const r = await fetchForecast(lat, lon);
    state.forecast = r.forecast;
    state.fetchedAt = r.fetchedAt;
  } catch (e) {
    console.warn('Weather fetch failed', e);
  }
  state.triedFetch = true;
  renderWeather();
  renderSky(true);
  buildCards();
}

/* ---------- cards ---------- */

async function refreshExtras() {
  const { lat, lon } = state.settings.place;
  const on = state.settings.cards;
  const t = now();
  await Promise.allSettled([
    on.air ? fetchAir(lat, lon).then((v) => { state.extras.air = v; }) : null,
    on.boat ? fetchBoat(marina()).then((v) => { state.extras.boat = boatFromData(v); }) : null,
    on.prices ? fetchPrices(t).then((v) => { state.extras.prices = v; }) : null,
  ]);
  buildCards();
}

function buildCards() {
  v3?.render();
  const t = now();
  const on = state.settings.cards;
  const make = {
    sunset: () => !LAYOUT_V2 && on.sunset && sunsetCard(state.forecast, t), // the new wall puts it on the sun line
    boat: () => on.boat && boatCard(state.extras.boat, marina(), t, parseWarnings(state.warnings.json, t), state.forecast),
    air: () => on.air && airIsSerious(state.extras.air, state.forecast, t) && airCard(state.extras.air, state.forecast, t), // only when it matters
    prices: () => on.prices && pricesCard(state.extras.prices, t),
    countdown: () => on.countdown && countdownCard(state.settings.events, t),
    radar: () => radarCard(state.radar.summary, state.radar.frames),
  };
  const showRadar = radarOn() && radarFresh(t) && (state.radar.force || radarRelevant(state.radar.summary));
  const [today] = todayAndTomorrow(t);
  let currentId = state.cards[state.cardIndex]?.id;
  if (!currentId) { try { currentId = sessionStorage.getItem('ipad-wall:card'); } catch { /* none */ } }
  const cards = [];
  for (const id of cardOrder(t, today?.sunset, { radar: showRadar })) {
    let html = null;
    try { html = make[id](); } catch (e) { console.warn('Card failed', id, e); }
    if (html) cards.push({ id, html });
  }
  state.cards = cards;
  $('cardSlot').hidden = cards.length === 0;
  if (!cards.length) return;
  const keep = cards.findIndex((c) => c.id === currentId);
  showCard(keep >= 0 ? keep : 0, false);
}

function showCard(i, animate = true, dir = 'left') {
  const n = state.cards.length;
  if (!n) return;
  state.cardIndex = ((i % n) + n) % n;
  const stage = $('cardStage');
  const paint = () => {
    state.radar.stop?.(); state.radar.stop = null;
    stage.innerHTML = state.cards[state.cardIndex].html;
    if (state.cards[state.cardIndex].id === 'radar') {
      try { state.radar.stop = paintRadar(stage.querySelector('.card-radar'), state.radar.frames, state.settings.place, COAST, (ms) => fmtTime(new Date(ms))); } catch (e) { console.error('Radar paint', e); }
    }
    stage.dataset.card = state.cards[state.cardIndex].id;
    try { sessionStorage.setItem('ipad-wall:card', stage.dataset.card); } catch { /* private mode */ }
    $('cardDots').innerHTML = n > 1 ? state.cards.map((_, k) => `<span class="${k === state.cardIndex ? 'on' : ''}"></span>`).join('') : '';
  };
  stage.style.transform = '';
  stage.classList.remove('dragging', 'out-left', 'out-right', 'in-left', 'in-right');
  if (animate && stage.innerHTML) {
    // slide out the way the finger went, slide the next one in from the other side
    stage.classList.add(dir === 'left' ? 'out-left' : 'out-right');
    setTimeout(() => {
      paint();
      stage.classList.remove('out-left', 'out-right');
      stage.classList.add(dir === 'left' ? 'in-right' : 'in-left');
      void stage.offsetWidth;
      stage.classList.remove('in-left', 'in-right');
    }, 280);
  } else paint();
  clearTimeout(state.cardTimer);
  if (LAYOUT_V3) return; // the cards are hidden under Horizonte: no need to turn them
  state.cardTimer = setTimeout(() => showCard(state.cardIndex + 1), state.cards[state.cardIndex]?.id === 'radar' ? 20000 : CARD_EVERY);
}

/* swipe left = next, swipe right = previous, a plain tap = next */
{
  const stage = $('cardStage');
  let start = null;
  stage.addEventListener('pointerdown', (e) => {
    start = { x: e.clientX, y: e.clientY, id: e.pointerId };
    stage.setPointerCapture?.(e.pointerId);
    stage.classList.add('dragging');
  });
  stage.addEventListener('pointermove', (e) => {
    if (!start || e.pointerId !== start.id) return;
    const dx = e.clientX - start.x;
    stage.style.transform = `translateX(${dx * 0.6}px)`;
    stage.style.opacity = String(Math.max(0.35, 1 - Math.abs(dx) / 400));
  });
  const end = (e, cancelled) => {
    if (!start || e.pointerId !== start.id) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    start = null;
    stage.style.opacity = '';
    if (!cancelled && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      showCard(state.cardIndex + (dx < 0 ? 1 : -1), true, dx < 0 ? 'left' : 'right');
    } else if (!cancelled && Math.abs(dx) < 10 && Math.abs(dy) < 10) {
      stage.classList.remove('dragging');
      stage.style.transform = '';
      if (state.cards[state.cardIndex]?.id === 'radar') window.wallOpenPage(AEMET_RADAR_PAGE);
      else showCard(state.cardIndex + 1, true, 'left');
    } else {
      stage.classList.remove('dragging');
      stage.style.transform = '';
    }
  };
  stage.addEventListener('pointerup', (e) => end(e, false));
  stage.addEventListener('pointercancel', (e) => end(e, true));
}

/* where the sun sits: open sky between the clock and the card, setting on the hours line */
function updateSunPath() {
  const landscape = innerWidth > innerHeight;
  const range = document.createRange();
  range.selectNodeContents($('clock'));
  const digits = range.getBoundingClientRect();
  const row = document.querySelector('.clock-row').getBoundingClientRect();
  const side = document.querySelector('.side').getBoundingClientRect();
  const hours = $('hours').getBoundingClientRect();
  const nowTop = document.querySelector('.now').getBoundingClientRect().top;
  if (!hours.height) return;
  // landscape: under the weather icon, in the open sky right of the temperature; portrait: right of the icon
  state.sunPath = landscape
    ? { x: (digits.right + side.left) / 2, y: (row.bottom + nowTop) / 2, horizon: hours.top - 2 }
    : { x: (row.right + innerWidth) / 2, horizon: side.top - 6 };
  ambient.setSunPath(state.sunPath);
}

/* ---------- AEMET warnings ---------- */

function renderWarnings() {
  const t = now();
  const list = parseWarnings(state.warnings.json, t);
  // only the most severe one fits; the rest are counted
  $('warns').innerHTML = list.length
    ? `<p class="warn ${list[0].level}"><span>${warningText(list[0], t)}</span>${list.length > 1 ? `<small>+${list.length - 1}</small>` : ''}</p>` : '';
}

async function refreshWarnings() {
  const url = state.settings.calendarUrl;
  if (!url) return;
  try {
    state.warnings.json = await fetchWarnings(url, state.settings.warnZone);
    state.warnings.error = null;
  } catch (e) {
    console.warn('Warnings unavailable', e);
    state.warnings.error = e.message;
  }
  renderWarnings();
  buildCards();
}

/** The temperature measured near home, every 5 minutes (through the Google script); the model's stays if it fails. */
async function refreshStation() {
  const url = state.settings.calendarUrl;
  if (!url || !nearStation(state.settings.place)) return;
  try {
    const s = await fetchStation(url);
    if (s) state.station = s;
  } catch (e) {
    console.warn('Station unavailable', e);
  }
  if (state.forecast) { renderWeather(); buildCards(); }
}

/** Today's workout and tasks, if this wall has been paired. What it had stays if it fails. */
async function refreshHoy() {
  try { state.hoy = await fetchHoy(state.settings, !!window.__tvScale); } catch (e) { console.warn('Hoy unavailable', e); }
  v3?.render();
}

/* ---------- agenda ---------- */

function agendaHtml(t, max) {
  const v = agendaView(v2 ? v2.agendaEvents(state.agenda.events, t) : state.agenda.events, t, max);
  let html = v.groups.length
    ? v.groups.map((g) => `<div class="ag-day${g.label === 'Hoy' ? ' ag-today' : ''}"><p class="ag-label">${g.label}</p><ul>${g.items.map((i) => `<li class="ag-item${i.now ? ' ag-now' : ''}"><span class="ag-time">${i.time}</span><i class="ag-dot"${i.color ? ` style="background:${escapeHtml(i.color)}"` : ''}></i><span class="ag-title">${escapeHtml(i.title)}</span></li>`).join('')}</ul></div>`).join('')
    : (state.agenda.at ? '<p class="ag-empty">Nada en la agenda estos días.</p>' : '<p class="ag-empty">Cargando la agenda…</p>');
  if (v.more > 0) html += `<p class="ag-more">y ${v.more} más</p>`;
  if (state.agenda.error && (!state.agenda.at || t - state.agenda.at > 30 * 60000)) {
    html += `<p class="ag-stale">Sin conexión con el calendario${state.agenda.at ? `. Datos de las ${fmtTime(state.agenda.at)}` : ''}.</p>`;
  }
  return html;
}

function renderAgenda() {
  v3?.render(); // queued: it draws after this, once per frame
  $('agenda').classList.toggle('can-open', !!state.settings.calendarUrl);
  const el = $('agenda');
  if (!state.settings.calendarUrl) {
    el.innerHTML = '<p class="ag-empty">Conecta tu Google Calendar en Ajustes.</p>';
    return;
  }
  const t = now();
  v2?.renderNext(t); // first: its height decides the room the agenda has
  // show as many events as fit in the space under the card
  const fits = () => el.scrollHeight <= el.clientHeight + 1;
  for (let max = 6; max >= 1; max--) {
    el.innerHTML = agendaHtml(t, max);
    if (fits()) return;
  }
  // not even one: just say how many there are, or nothing at all rather than a cut line
  const all = agendaView(v2 ? v2.agendaEvents(state.agenda.events, t) : state.agenda.events, t, 99);
  const n = all.groups.reduce((a, g) => a + g.items.length, 0) + all.more;
  el.innerHTML = n ? `<p class="ag-more">${n === 1 ? '1 evento más' : `${n} eventos más`} estos días</p>` : '';
  if (!fits()) el.innerHTML = '';
}

let agendaTriedAt = 0, agendaBusy = false;
async function refreshAgenda() {
  const url = state.settings.calendarUrl;
  if (!url) { renderAgenda(); return; }
  if (agendaBusy) return;
  agendaBusy = true;
  agendaTriedAt = Date.now();
  try {
    state.agenda.events = await fetchAgenda(url);
    state.agenda.at = new Date();
    state.agenda.error = false;
  } catch (e) {
    console.warn('Agenda fetch failed', e);
    state.agenda.error = true;
  } finally {
    agendaBusy = false;
  }
  renderAgenda();
  renderNightLine();
}

function agendaTick() {
  const resting = document.hidden || !$('night').hidden;
  if (Date.now() - agendaTriedAt >= (resting ? AGENDA_EVERY_DARK : AGENDA_EVERY) - 500) safe(refreshAgenda);
}

/* ---------- clock, sky, sun ---------- */

function renderSky(force = false) {
  const t = now();
  if (!force && t.getMinutes() === state.lastMinute) return;
  state.lastMinute = t.getMinutes();

  $('clock').textContent = fmtTime(t);
  renderNightClock(t);
  v3?.render();
  $('date').textContent = fmtDate(t);

  const [today, tomorrow] = todayAndTomorrow(t);
  const sunrise = today?.sunrise ?? null, sunset = today?.sunset ?? null;
  const sky = skyColors(t, sunrise, sunset);
  document.documentElement.style.setProperty('--sky-top', sky.top);
  document.documentElement.style.setProperty('--sky-bottom', sky.bottom);

  if (t.getMinutes() === 0) buildCards();

  const horizon = $('horizon');
  const p = sunProgress(t, sunrise, sunset);
  horizon.hidden = p === null;
  if (p === null) return;

  $('rise').textContent = `Amanecer ${fmtTime(sunrise)}`;
  $('set').textContent = `Atardecer ${fmtTime(sunset)}`;
  if (LAYOUT_V2) v2?.renderSunLine(t);
  horizon.classList.toggle('before', p < 0);
  horizon.classList.toggle('after', p > 1);

  const clamped = Math.min(1, Math.max(0, p));
  let done = $('line').querySelector('.done');
  if (!done) { done = document.createElement('span'); done.className = 'done'; $('line').prepend(done); }
  done.style.width = `${clamped * 100}%`;
  $('sun').style.left = `${clamped * 100}%`;

  const moon = moonPhase(t);
  const moonText = `${moon.name}, ${Math.round(moon.illumination * 100)} %`;
  let note;
  if (p < 0) note = `${moonIcon(moon.fraction)}<span>Amanece ${fmtIn(sunrise - t)}. ${moonText}.</span>`;
  else if (p > 1) note = `${moonIcon(moon.fraction)}<span>${moonText}.${tomorrow?.sunrise ? ` Mañana amanece a las ${fmtTime(tomorrow.sunrise)}.` : ''}</span>`;
  else if (sunset - t <= 4 * 3600000) note = `<span>El sol se pone ${fmtIn(sunset - t)}</span>`;
  else {
    const len = sunset - sunrise;
    note = `<span>Hoy hay ${Math.floor(len / 3600000)} h ${Math.round((len % 3600000) / 60000)} min de luz</span>`;
  }
  $('sunnote').innerHTML = note;
}

/* ---------- night mode: the time fills the screen ---------- */

function renderNightLine(t = now()) {
  const l = nightLine(state.forecast, state.agenda.events, t);
  const parts = [];
  if (l.max != null) parts.push(`<span class="nl-w">${l.code != null ? icon(weatherKind(l.code, true)) : ''}<span>${l.label} ${l.max}°</span></span>`);
  if (l.event) parts.push(`<span class="nl-ev">Próximo: <b>${escapeHtml(l.event.title)}</b>, ${l.event.when}</span>`);
  const music = hooks.nightMusic();
  if (music) parts.push(music);
  $('nightLine').innerHTML = parts.join('');
}

function nightViewNow() {
  return globe.ok ? state.nightView : 'clock';
}

function renderNightClock(t = now()) {
  const el = $('nightClock');
  const [hh, mm] = fmtTime(t).split(':');
  const portrait = innerHeight > innerWidth;
  const withGlobe = nightViewNow() === 'globe';
  const rows = portrait && !withGlobe ? 2 : 1;
  el.innerHTML = rows === 2 ? `<span>${hh}</span><span>${mm}</span>` : `<span>${hh}:${mm}</span>`;
  renderNightLine(t);
  if ($('night').hidden) return;
  // measure at 100px, then scale to the space this view gives the time
  el.style.fontSize = '100px';
  const w = Math.max(...[...el.children].map((c) => c.getBoundingClientRect().width)) || 1;
  let size;
  if (withGlobe) {
    const col = el.parentElement.clientWidth || innerWidth * 0.38;
    size = Math.min((100 * col) / w, (innerHeight * (portrait ? 0.2 : 0.34)) / 0.82);
  } else {
    const line = $('nightLine').getBoundingClientRect().height;
    const byWidth = (100 * innerWidth * 0.94) / w;
    const byHeight = (innerHeight * 0.94 - (line ? line + innerHeight * 0.04 : 0)) / (0.82 * rows);
    size = Math.min(byWidth, byHeight);
  }
  el.style.fontSize = `${Math.floor(size)}px`;
}

/** Put the night layer in its current view; with animate, the time grows or shrinks into place. */
function applyNightView(animate) {
  const night = $('night');
  const view = nightViewNow();
  const clock = $('nightClock'), line = $('nightLine');
  const before = animate ? clock.getBoundingClientRect() : null;
  night.classList.toggle('view-globe', view === 'globe');
  night.classList.toggle('view-clock', view === 'clock');
  renderNightClock();
  globe.setActive(!night.hidden && view === 'globe');
  if (!before || !clock.animate) return;
  const after = clock.getBoundingClientRect();
  if (before.width && after.width) {
    const from = `translate(${before.left - after.left}px, ${before.top - after.top}px) scale(${before.width / after.width})`;
    clock.animate([{ transform: from, transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }],
      { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  line.animate([{ opacity: 0 }, { opacity: 0 }, { opacity: 1 }], { duration: 800, easing: 'ease-out' });
}

function setNightView(view) {
  state.nightView = view;
  try { localStorage.setItem('ipad-wall:nightView', view); } catch { /* private mode */ }
  applyNightView(true);
}

/** Swipe up or down: the night layer slides away and the wall stays on for a minute. */
function unlockNight(kind) {
  const el = $('night');
  el.classList.add(kind === 'up' ? 'out-up' : 'out-down');
  setTimeout(() => {
    state.wakeUntil = Date.now() + WAKE_FOR;
    renderNight();
    el.classList.remove('out-up', 'out-down');
  }, 380);
}

function renderNight() {
  const t = now();
  const { from, to, dim } = state.settings.night;
  // On the TV (tv/ sets window.__tvScale) there is no night screen: the TV is switched off at night, not left on
  const on = state.settings.night.on && !window.__tvScale;
  const awake = Date.now() <= state.wakeUntil;
  // New Year's Eve (with the Christmas decorations on): awake from 23:00 to 00:30 for the countdown and the fireworks
  const newYear = LAYOUT_V5 && xmasOn() && staysAwake(t);
  const dark = on && isNight(t, from, to) && !awake && !newYear;
  // after the night ends the black layer fades out over 20 minutes instead of switching off
  const fade = on && !dark && !awake ? dawnFade(t, to, 20) : 0;
  const el = $('night');
  const show = dark || fade > 0;
  if (show === el.hidden) {
    el.hidden = !show;
    if (show) applyNightView(false); else globe.setActive(false);
  }
  el.style.opacity = dark ? '1' : fade > 0 ? String(fade) : '';
  document.body.classList.toggle('is-night', dark);
  $('dim').style.opacity = on && dim !== false && !awake ? String(eveningDim(t, from, 90, 0.4)) : '0';
  if (dark || LAYOUT_V3) ambient.pause(); else ambient.resume(); // Horizonte draws its own sky
}

// night gestures: a touch that starts on the globe turns it, in any direction, from the first pixel;
// two fingers (globe view) twist it round and move it; elsewhere left/right switch views and up/down unlock
let nightGesture = null;
const nightTouches = new Map(); // pointerId -> { x, y }
const twoFingers = () => {
  const [a, b] = [...nightTouches.values()];
  return { angle: Math.atan2(b.y - a.y, b.x - a.x), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
};
$('night').addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  nightTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  try { $('night').setPointerCapture(e.pointerId); } catch { /* not supported */ }
  if (nightTouches.size === 2 && nightViewNow() === 'globe' && nightGesture) {
    globe.grab();
    nightGesture.mode = 'twist';
    nightGesture.two = twoFingers();
    return;
  }
  if (nightTouches.size > 1) return;
  const onGlobe = nightViewNow() === 'globe' && globe.hit(e.clientX, e.clientY);
  nightGesture = { id: e.pointerId, x: e.clientX, y: e.clientY, lastX: e.clientX, lastY: e.clientY, mode: onGlobe ? 'spin' : null };
  if (onGlobe) globe.grab(); // a spinning globe stops under the finger
});
$('night').addEventListener('pointermove', (e) => {
  const g = nightGesture;
  if (!g || !nightTouches.has(e.pointerId)) return;
  nightTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (g.mode === 'twist') {
    if (nightTouches.size < 2) return;
    const now2 = twoFingers();
    globe.twistBy(angleStep(g.two.angle, now2.angle), e.timeStamp);
    globe.dragBy(now2.x - g.two.x, now2.y - g.two.y, e.timeStamp);
    g.two = now2;
    return;
  }
  if (e.pointerId !== g.id || g.mode === 'done') return;
  if (!g.mode && Math.hypot(e.clientX - g.x, e.clientY - g.y) > 10) g.mode = 'swipe';
  if (g.mode === 'spin') globe.dragBy(e.clientX - g.lastX, e.clientY - g.lastY, e.timeStamp);
  g.lastX = e.clientX;
  g.lastY = e.clientY;
});
function endNightGesture(e, cancelled) {
  if (!nightTouches.delete(e.pointerId)) return;
  const g = nightGesture;
  if (!g) return;
  if (g.mode === 'twist') { // the first finger up ends the twist; the other one is ignored until it lifts
    globe.release(e.timeStamp);
    g.mode = 'done';
  }
  if (nightTouches.size) return;
  nightGesture = null;
  if (g.mode === 'done' || e.pointerId !== g.id) return;
  if (g.mode === 'spin') { globe.release(e.timeStamp); return; }
  if (cancelled) return;
  const next = nextNightView(nightViewNow(), swipeKind(e.clientX - g.x, e.clientY - g.y), { globe: globe.ok });
  if (next.unlock) unlockNight(e.clientY - g.y < 0 ? 'up' : 'down');
  else if (next.view !== nightViewNow()) setNightView(next.view);
}
// Safari's own pinch and rotate gestures would zoom the page: the night layer handles fingers itself
for (const type of ['gesturestart', 'gesturechange']) $('night').addEventListener(type, (e) => e.preventDefault());
$('night').addEventListener('pointerup', (e) => endNightGesture(e, false));
$('night').addEventListener('pointercancel', (e) => endNightGesture(e, true));
// while unlocked at night, any touch keeps the wall on a little longer
document.addEventListener('pointerdown', () => {
  if (Date.now() <= state.wakeUntil) state.wakeUntil = Date.now() + WAKE_FOR;
}, true);
addEventListener('resize', () => { renderNightClock(); globe.redraw(); renderAgenda(); updateSunPath(); });

/* ---------- photos ---------- */

async function setupPhotos() {
  clearInterval(state.photoTimer);
  let ids = [];
  try { ids = await listPhotoIds(); } catch (e) { console.warn('Photos unavailable', e); }
  document.body.classList.toggle('has-photos', ids.length > 0);
  ambient.setPhotoMode(ids.length > 0);
  if (!ids.length) {
    $('photoA').classList.remove('on');
    $('photoB').classList.remove('on');
    state.photosReady = true;
    return;
  }
  state.photoOrder = shuffled(ids);
  // a fresh copy of the wall carries on with the photo that was on screen
  let keep = null;
  try { keep = sessionStorage.getItem('ipad-wall:photo'); } catch { /* none */ }
  const at = keep == null ? -1 : state.photoOrder.findIndex((id) => String(id) === keep);
  if (at > 0) state.photoOrder.unshift(...state.photoOrder.splice(at, 1));
  state.photoPos = 0;
  try { await showNextPhoto(); } finally { state.photosReady = true; }
  state.photoTimer = setInterval(showNextPhoto, state.settings.interval * 1000);
}

async function showNextPhoto() {
  if (LAYOUT_V3 || document.body.classList.contains('is-night') || !state.photoOrder.length) return; // Horizonte has no photos
  if (state.photoPos >= state.photoOrder.length) {
    state.photoOrder = shuffled(state.photoOrder);
    state.photoPos = 0;
  }
  const id = state.photoOrder[state.photoPos++];
  let rec;
  try { rec = await getPhoto(id); } catch { return; }
  if (!rec?.blob) return;
  const url = URL.createObjectURL(rec.blob);
  const img = new Image();
  img.src = url;
  try { await img.decode(); } catch { URL.revokeObjectURL(url); return; }

  const back = state.front === 'A' ? 'B' : 'A';
  const backEl = $(`photo${back}`), frontEl = $(`photo${state.front}`);
  const first = !state.photoUrl;
  if (first) backEl.style.transition = 'none'; // the first photo of this copy is simply there
  backEl.style.backgroundImage = `url("${url}")`;
  backEl.classList.add('on');
  if (first) requestAnimationFrame(() => requestAnimationFrame(() => { backEl.style.transition = ''; }));
  try { sessionStorage.setItem('ipad-wall:photo', String(id)); } catch { /* private mode */ }
  frontEl.classList.remove('on');
  const old = state.photoUrl;
  state.photoUrl = url;
  state.front = back;
  if (old) setTimeout(() => URL.revokeObjectURL(old), 4000);
}

/* ---------- settings ---------- */

const dialog = $('settings');
let hideButtonTimer;

function showSettingsButton() {
  const b = $('openSettings');
  b.hidden = false;
  clearTimeout(hideButtonTimer);
  hideButtonTimer = setTimeout(() => { b.hidden = true; }, 6000);
  keepAwake();
}
$('wall').addEventListener('pointerdown', showSettingsButton);
$('v3').addEventListener('pointerdown', showSettingsButton);
// Vistazo on the iPad has its own button for this, always there (v5.js). Nothing may appear at a touch: Safari on the iPad then
// takes the tap as "looking" and sends no click, so every light and card needed a second tap (until 23 Dec 2026)
$('v5').addEventListener('pointerdown', window.__tvScale ? showSettingsButton : keepAwake);

async function openSettings() {
  fillSettings();
  renderDiag();
  await updatePhotoCount();
  if (!dialog.open) dialog.showModal();
}
$('openSettings').addEventListener('click', openSettings);

dialog.addEventListener('close', () => {
  $('openSettings').hidden = true;
  $('placeResults').innerHTML = '';
  $('photoProgress').textContent = '';
  $('eventMsg').textContent = '';
});

$('marina').innerHTML = MARINAS.map((m) => `<option value="${m.id}">${m.name}</option>`).join('');
$('warnZone').innerHTML = ZONES.map((z) => `<option>${z}</option>`).join('');

function fillSettings() {
  const s = state.settings;
  $('placeNow').textContent = [s.place.name, s.place.region].filter(Boolean).join(', ');
  $('interval').value = String(s.interval);
  $('ambientMode').value = s.ambient;
  $('nightOn').checked = s.night.on;
  $('nightFrom').value = s.night.from;
  $('nightTo').value = s.night.to;
  $('nightDim').checked = s.night.dim !== false;
  $('nightGlobe').value = s.night.globe === 'satellite' ? 'satellite' : 'lines';
  $('warnZone').value = s.warnZone;
  $('marina').value = s.marina;
  $('calUrl').value = s.calendarUrl;
  updateCalStatus();
  $('hoyCode').value = s.hoyCode;
  updateHoyStatus();
  for (const box of document.querySelectorAll('[data-card]')) box.checked = !!s.cards[box.dataset.card];
  renderEvents();
}

function renderEvents() {
  const list = [...state.settings.events].sort((a, b) => a.date.localeCompare(b.date));
  $('events').innerHTML = list.length
    ? list.map((e) => `<li><span>${escapeHtml(e.name)}<small>${new Date(`${e.date}T12:00`).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</small></span><button type="button" data-del="${escapeHtml(e.id)}">Quitar</button></li>`).join('')
    : '<li class="hint" style="background:none;border:0;padding:0">Todavía no hay fechas. Añade la primera abajo.</li>';
}

$('events').addEventListener('click', (e) => {
  const id = e.target.closest('[data-del]')?.dataset.del;
  if (!id) return;
  state.settings.events = state.settings.events.filter((x) => x.id !== id);
  saveSettings(state.settings);
  renderEvents();
  buildCards();
});

$('eventAdd').addEventListener('click', () => {
  const name = $('eventName').value.trim();
  const date = $('eventDate').value;
  if (!name || !date) { $('eventMsg').textContent = 'Escribe un nombre y elige la fecha.'; return; }
  state.settings.events = [...state.settings.events, { id: String(Date.now()), name, date }];
  saveSettings(state.settings);
  $('eventName').value = ''; $('eventDate').value = '';
  $('eventMsg').textContent = `Añadido: ${name}.`;
  renderEvents();
  buildCards();
});

for (const box of document.querySelectorAll('[data-card]')) {
  box.addEventListener('change', () => {
    state.settings.cards = { ...state.settings.cards, [box.dataset.card]: box.checked };
    saveSettings(state.settings);
    refreshExtras();
  });
}

function updateCalStatus(msg) {
  const s = state.settings;
  $('calStatus').textContent = msg ?? (!s.calendarUrl ? 'Sin conectar.'
    : state.agenda.error ? 'Conectado, pero ahora no responde.'
    : state.agenda.at ? `Conectado. ${state.agenda.events.length} eventos en los próximos días.` : 'Conectado.');
  $('calRemove').hidden = !s.calendarUrl;
}

$('calPaste').addEventListener('click', async () => {
  try {
    const text = (await navigator.clipboard.readText()).trim();
    if (!text) { updateCalStatus('El portapapeles está vacío. Copia primero la URL del script.'); return; }
    $('calUrl').value = text;
    $('calSave').click();
  } catch {
    updateCalStatus('No he podido leer el portapapeles. Mantén pulsado el campo y elige Pegar.');
  }
});

$('calSave').addEventListener('click', async () => {
  const url = $('calUrl').value.trim();
  if (!isScriptUrl(url)) { updateCalStatus('Esa URL no parece la de tu script: tiene que empezar por https://script.google.com/macros/s/ y acabar en /exec.'); return; }
  updateCalStatus('Probando…');
  try {
    const events = await fetchAgenda(url);
    state.settings.calendarUrl = url;
    saveSettings(state.settings);
    state.agenda = { events, at: new Date(), error: false };
    updateCalStatus(`Conectado. ${events.length} eventos en los próximos días.`);
    renderAgenda();
    renderNightLine();
    refreshWarnings();
  } catch (e) {
    console.warn(e);
    updateCalStatus('No he podido leer el calendario con esa URL. Revisa que la implementación sea "Aplicación web" con acceso para "Cualquier usuario".');
  }
});

$('calRemove').addEventListener('click', () => {
  state.settings.calendarUrl = '';
  saveSettings(state.settings);
  state.agenda = { events: [], at: null, error: false };
  $('calUrl').value = '';
  updateCalStatus();
  renderAgenda();
  renderNightLine();
});

function updateHoyStatus(msg) {
  const s = state.settings, p = planFor(state.hoy, now());
  $('hoyStatus').textContent = msg ?? (!state.hoy ? (s.hoyCode ? 'Conectado, pero ahora no responde.' : 'Sin conectar.')
    : `Conectado. Hoy: ${[p?.work?.title ?? 'sin entreno', p?.tasks.length ? `${p.tasks.length} ${p.tasks.length > 1 ? 'tareas' : 'tarea'}` : 'sin tareas'].join(' y ')}.`);
}

$('hoySave').addEventListener('click', async () => {
  const code = cleanCode($('hoyCode').value);
  if (code.length < 10) { updateHoyStatus('El código tiene 10 letras y números.'); return; }
  updateHoyStatus('Probando…');
  try {
    const d = await fetchHoy({ ...state.settings, hoyCode: code });
    if (!d) { updateHoyStatus('Ese código no vale. Míralo otra vez.'); return; }
    state.settings.hoyCode = code;
    saveSettings(state.settings);
    state.hoy = d;
    $('hoyCode').value = code;
    updateHoyStatus();
    v3?.render();
  } catch (e) {
    console.warn(e);
    updateHoyStatus('No he podido comprobarlo. Prueba otra vez en un momento.');
  }
});

$('hoyRemove').addEventListener('click', async () => {
  try { await unpairHoy(state.settings); } catch (e) {
    console.warn(e);
    updateHoyStatus('No he podido quitarlo también de la tele. Prueba otra vez en un momento.');
    return;
  }
  state.settings.hoyCode = '';
  saveSettings(state.settings);
  state.hoy = null;
  $('hoyCode').value = '';
  updateHoyStatus();
  v3?.render();
});

$('marina').addEventListener('change', (e) => {
  state.settings.marina = e.target.value;
  saveSettings(state.settings);
  state.extras.boat = null;
  refreshExtras();
});

async function updatePhotoCount() {
  let n = 0;
  try { n = await countPhotos(); } catch { /* ignore */ }
  $('photoCount').textContent = n === 0
    ? 'Sin fotos todavía. Se verá el color del cielo.'
    : n === 1 ? '1 foto guardada en este iPad.' : `${n} fotos guardadas en este iPad.`;
  $('photoClear').disabled = n === 0;
}

async function runPlaceSearch() {
  const q = $('placeQuery').value.trim();
  const list = $('placeResults');
  if (q.length < 2) { list.innerHTML = '<li class="hint">Escribe al menos dos letras.</li>'; return; }
  list.innerHTML = '<li class="hint">Buscando…</li>';
  try {
    const places = await searchPlaces(q);
    if (!places.length) { list.innerHTML = `<li class="hint">No encuentro «${escapeHtml(q)}». Prueba con otro nombre.</li>`; return; }
    list.innerHTML = '';
    for (const p of places) {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = `${escapeHtml(p.name)}<small>${escapeHtml(p.region)}</small>`;
      b.addEventListener('click', () => {
        state.settings.place = p;
        globe.setPlace(p);
        saveSettings(state.settings);
        fillSettings();
        list.innerHTML = '';
        $('placeQuery').value = '';
        state.forecast = null;
        refreshWeather();
        refreshExtras();
        v2?.refreshTrip(); // the drive now starts from here
      });
      li.append(b);
      list.append(li);
    }
  } catch {
    list.innerHTML = '<li class="hint">No se pudo buscar. Comprueba la conexión del iPad.</li>';
  }
}

$('placeSearch').addEventListener('click', runPlaceSearch);
$('placeQuery').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') { e.preventDefault(); runPlaceSearch(); }
});

$('photoInput').addEventListener('change', async (e) => {
  const files = e.target.files;
  if (!files?.length) return;
  const prog = $('photoProgress');
  prog.textContent = `Guardando 0 de ${files.length}…`;
  const saved = await addPhotos(files, (done, total) => { prog.textContent = `Guardando ${done} de ${total}…`; });
  const skipped = files.length - saved;
  prog.textContent = `${saved === 1 ? 'Añadida 1 foto' : `Añadidas ${saved} fotos`}.${skipped ? ` ${skipped} no se pudieron abrir.` : ''}`;
  e.target.value = '';
  await updatePhotoCount();
  await setupPhotos();
});

let clearArmed = null;
$('photoClear').addEventListener('click', async () => {
  const b = $('photoClear');
  if (!clearArmed) {
    b.textContent = 'Toca otra vez para borrar';
    clearArmed = setTimeout(() => { b.textContent = 'Borrar todas'; clearArmed = null; }, 4000);
    return;
  }
  clearTimeout(clearArmed);
  clearArmed = null;
  b.textContent = 'Borrar todas';
  await clearPhotos();
  $('photoProgress').textContent = 'Fotos borradas.';
  await updatePhotoCount();
  await setupPhotos();
});

$('ambientMode').addEventListener('change', (e) => {
  state.settings.ambient = e.target.value;
  saveSettings(state.settings);
  applyAmbient();
});

$('interval').addEventListener('change', (e) => {
  state.settings.interval = Number(e.target.value);
  saveSettings(state.settings);
  setupPhotos();
});

$('warnZone').addEventListener('change', (e) => {
  state.settings.warnZone = e.target.value;
  saveSettings(state.settings);
  state.warnings.json = loadCachedWarnings(e.target.value);
  refreshWarnings();
});

for (const id of ['nightOn', 'nightFrom', 'nightTo', 'nightDim', 'nightGlobe']) {
  $(id).addEventListener('change', () => {
    state.settings.night = {
      on: $('nightOn').checked,
      from: $('nightFrom').value || '23:30',
      to: $('nightTo').value || '07:30',
      dim: $('nightDim').checked,
      globe: $('nightGlobe').value === 'satellite' ? 'satellite' : 'lines',
    };
    saveSettings(state.settings);
    globe.setStyle(state.settings.night.globe);
    applyGlobeLook();
    renderNight();
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- keep the screen on ---------- */

async function keepAwake() {
  if (!('wakeLock' in navigator) || state.wakeLock) return;
  try {
    state.wakeLock = await navigator.wakeLock.request('screen');
    state.wakeLock.addEventListener('release', () => { state.wakeLock = null; });
  } catch { /* needs a tap on some versions; the tap handler retries */ }
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    keepAwake();
    renderSky(true);
    if (!state.fetchedAt || Date.now() - state.fetchedAt > WEATHER_EVERY) refreshWeather();
  }
});

/* ---------- rain radar (AEMET, through the Google script) ---------- */

function radarOn() {
  return !!state.settings.calendarUrl && state.settings.cards.radar !== false;
}

function radarFresh(t) {
  const last = state.radar.frames[state.radar.frames.length - 1];
  return !!last && t - last.t < 40 * 60000;
}

async function refreshRadar() {
  if (!radarOn()) return;
  try {
    const frame = await fetchRadarFrame(state.settings.calendarUrl, Date.now());
    state.radar.frames = addFrame(state.radar.frames, frame);
    saveFrames(state.radar.frames);
    state.radar.error = null;
  } catch (e) {
    state.radar.error = e.message || String(e);
  }
  state.radar.at = Date.now();
  state.radar.summary = radarSummary(state.radar.frames, state.settings.place);
  const had = state.cards.some((c) => c.id === 'radar');
  buildCards();
  // rain that just showed up on the radar comes to the front
  if (!had && state.cards[0]?.id === 'radar' && state.cardIndex !== 0) showCard(0, true, 'left');
}

// a web page opens over the wall (in its own browser sheet on the iPad), the wall stays as it is
window.wallOpenPage = (url) => { try { window.open(url, '_blank', 'noopener'); } catch { /* blocked */ } };

/* ---------- open Google Calendar from the agenda ---------- */

const CALENDAR_APP = 'googlecalendar://';
// the wall runs inside the shell, so the app is opened from the top window
window.wallOpen = (url) => { try { window.top.location.href = url; } catch { location.href = url; } };
$('agenda').addEventListener('click', () => {
  if (state.settings.calendarUrl) window.wallOpen(CALENDAR_APP);
});

/* ---------- updates and diagnostics ---------- */

const APP_VERSION = document.querySelector('meta[name="app-version"]')?.content ?? 'dev';
// inside the shell (index.html) updates and the hourly fresh start are done there, without a visible reload
const SHELL = (() => { try { return window.parent !== window ? window.parent.wallShell ?? null : null; } catch { return null; } })();
let lastTouch = 0;
document.addEventListener('pointerdown', () => { lastTouch = Date.now(); }, true);
window.wallBusy = () => dialog.open || Date.now() - lastTouch < 90000;

/** Tell the shell this copy is ready to be shown: weather, photo and (at night) the Earth are on screen. */
function markReadyWhenShown() {
  const t0 = Date.now();
  const check = () => {
    const waited = Date.now() - t0;
    const nightGlobe = !$('night').hidden && nightViewNow() === 'globe';
    const weather = $('temp').textContent !== '--' || !$('night').hidden;
    const done = (weather && state.photosReady && (!nightGlobe || globe.ready())) || waited > 6000;
    if (!done) { setTimeout(check, 100); return; }
    const settle = nightGlobe ? 700 : 0; // let the Earth finish fading in
    (document.fonts?.ready ?? Promise.resolve()).then(() => setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(() => {
      window.wallReady = true;
    })), settle));
  };
  check();
}

/** If a newer version is published, load it with a new address so no cached copy gets in the way. */
async function checkVersion() {
  if (SHELL || APP_VERSION === 'dev' || dialog.open) return;
  try {
    const res = await fetch(`version.json?x=${Date.now()}`, { cache: 'no-store' });
    const { v } = await res.json();
    if (!v || v === APP_VERSION) return;
    const tried = sessionStorage.getItem('ipad-wall:tried');
    if (tried === v) return; // already tried this one; the hourly reload will pick it up
    sessionStorage.setItem('ipad-wall:tried', v);
    location.replace(`${location.pathname}?v=${encodeURIComponent(v)}${LAYOUT_QS}`);
  } catch { /* offline: try later */ }
}

function renderDiag() {
  let errors = [];
  try { errors = JSON.parse(localStorage.getItem('ipad-wall:errors') || '[]'); } catch { /* ignore */ }
  const r = state.radar;
  const radarLine = !state.settings.calendarUrl ? 'Radar: necesita el script de Google.'
    : r.error === 'sin-clave' ? 'Radar: falta la clave de AEMET en el script (AEMET_KEY).'
    : r.error ? `Radar: error ${escapeHtml(r.error)}.`
    : `Radar: ${r.frames.length} imágenes guardadas.`;
  if (v2) $('v2Status').innerHTML = v2.status();
  $('diag').innerHTML = `Versión ${escapeHtml(APP_VERSION)}${LAYOUT_V5 ? ' (Vistazo)' : LAYOUT_V4 ? ' (Horizonte de lejos, prueba)' : LAYOUT_V3 ? ' (Horizonte)' : LAYOUT_V2 ? ' (diseño anterior)' : ' (pared clásica)'}.<br>${radarLine}<br>${errors.length ? `Últimos errores:<br>${errors.slice(0, 3).map(escapeHtml).join('<br>')}` : 'Sin errores.'}`;
}

// the design before Horizonte stays one tap away: the choice is kept on this iPad and read by the shell
$('layoutHint').textContent = LAYOUT_V3
  ? 'Horizonte: el cielo cambia con el tiempo sobre una línea de horas. Si lo prefieres, puedes volver al diseño anterior.'
  : 'Estás usando el diseño anterior. Horizonte es el diseño de ahora.';
$('layoutSwitch').textContent = LAYOUT_V3 ? 'Volver al diseño anterior' : 'Usar Horizonte';
$('layoutSwitch').addEventListener('click', () => {
  try { if (LAYOUT_V3) localStorage.setItem('ipad-wall:layout', 'v2'); else localStorage.removeItem('ipad-wall:layout'); } catch { /* private mode */ }
  if (SHELL) SHELL.reload(true);
  else location.replace(`${location.pathname}?r=${Date.now()}${LAYOUT_V3 ? '&layout=v2' : ''}`);
});
// the test version: one tap on and off, kept on this iPad (the shell needs no change: the wall reads it itself)
$('trySection').hidden = !LAYOUT_V3;
$('tryHint').textContent = LAYOUT_V5
  ? 'Estás usando «Vistazo»: solo lo que importa ahora, y las tarjetas se reparten la pantalla solas.'
  : LAYOUT_V4
    ? 'Estás probando «Horizonte de lejos»: Horizonte con una frase grande de lo que toca hacer y letra más grande.'
    : 'Dos diseños de prueba: «Horizonte de lejos» (Horizonte con una frase grande y letra más grande) y «Vistazo» (solo lo que importa ahora).';
// Ajustes › Navidad: the decorations in Vistazo, 6 Dec – 6 Jan (on unless switched off)
$('xmasOn').checked = xmasOn();
$('xmasOn').addEventListener('change', () => {
  try { localStorage.setItem(XMAS_KEY, $('xmasOn').checked ? 'on' : 'off'); } catch { /* private mode */ }
  v3?.render();
});

for (const b of document.querySelectorAll('#tryRow [data-try]')) {
  const mine = (b.dataset.try || '') === (LAYOUT_V5 ? 'v5' : LAYOUT_V4 ? 'v4' : '');
  b.classList.toggle('primary', mine);
  b.disabled = mine;
  b.addEventListener('click', () => {
    const v = b.dataset.try;
    try { if (v) localStorage.setItem('ipad-wall:prueba', v); else localStorage.removeItem('ipad-wall:prueba'); } catch { /* private mode */ }
    if (SHELL) SHELL.reload(true);
    else location.replace(`${location.pathname}?r=${Date.now()}${v ? `&layout=${v}` : ''}`);
  });
}
$('reloadNow').addEventListener('click', () => (SHELL ? SHELL.reload(true) : location.replace(`${location.pathname}?r=${Date.now()}${LAYOUT_QS}`)));

/* ---------- test layout ---------- */

const v2 = LAYOUT_V2 ? createV2({
  $, state, now, icon, weatherKind, weatherText, escapeHtml, renderAgenda,
  changed: () => v3?.render(), // lists, song or trip changed
  isDark: () => !$('night').hidden,
  renderNight: () => renderNightClock(), // the line under the time changed size: fit the time again
}) : null;
if (v2) hooks.nightMusic = v2.nightMusicHtml;
if (LAYOUT_V3) {
  const opts = { $, state, now, v2, marina, isDark: () => !$('night').hidden, glance: LAYOUT_V4, refreshAgenda: () => safe(refreshAgenda), xmasOn, openSettings: () => safe(openSettings) };
  v3 = LAYOUT_V5 ? createV5(opts) : createV3(opts);
}

/* ---------- start ---------- */

const loadedAt = new Date();

function start() {
  // timers first, so a failure in any step below never stops the hourly reload or the clock
  setInterval(() => {
    safe(renderSky);
    safe(renderNight);
    // fresh start every hour, picks up any update to the app
    if (!SHELL && shouldReload(now(), loadedAt, dialog.open)) location.reload();
  }, 1000);
  setInterval(() => safe(refreshWeather), WEATHER_EVERY);
  setInterval(() => safe(refreshExtras), EXTRAS_EVERY);
  setInterval(agendaTick, 10000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) agendaTick(); });
  // walking up to the wall and touching it: the latest events at once
  document.addEventListener('pointerdown', () => { if (Date.now() - agendaTriedAt > AGENDA_ON_TOUCH) safe(refreshAgenda); }, true);
  setInterval(() => safe(refreshRadar), RADAR_EVERY);
  setInterval(() => safe(refreshWarnings), WEATHER_EVERY);
  setInterval(() => safe(refreshStation), STATION_EVERY);
  setInterval(() => safe(refreshHoy), HOY_EVERY);
  setInterval(() => { if (state.forecast) safe(renderWeather); safe(renderAgenda); }, 60000); // rain sentence and agenda move with time
  setInterval(checkVersion, 5 * 60000);
  setTimeout(checkVersion, 15000);

  safe(() => {
    const cached = loadCachedForecast();
    const { lat, lon } = state.settings.place;
    if (cached && cached.key === `${lat},${lon}`) {
      state.forecast = cached.forecast;
      state.fetchedAt = cached.fetchedAt;
    }
    if (state.settings.calendarUrl) {
      const ca = loadCachedAgenda(state.settings.calendarUrl);
      if (ca) { state.agenda.events = ca.events; state.agenda.at = ca.at; }
    }
    state.warnings.json = loadCachedWarnings(state.settings.warnZone);
    state.radar.summary = radarSummary(state.radar.frames, state.settings.place);
  });
  for (const step of [() => renderSky(true), renderWeather, renderAgenda, applyAmbient, renderNight, renderWarnings,
    refreshWeather, refreshExtras, refreshAgenda, refreshWarnings, refreshStation, refreshHoy, refreshRadar, setupPhotos, keepAwake,
    () => v2?.start()]) safe(step);
  window.wallStarted = true;
  markReadyWhenShown();
  // the TV's own app around this page (tizen/): the remote, and the calendar address it brings
  if (window.__tvScale && v3?.remote) safe(() => connectTvApp({
    settings: state.settings, remote: v3.remote,
    save: () => { saveSettings(state.settings); return loadSettings().calendarUrl === state.settings.calendarUrl; },
    again: () => { safe(refreshAgenda); safe(() => v2?.refreshTasks?.()); v3.render(); },
  }));
}

/** Run a step; log and carry on if it fails (sync or async). */
function safe(fn) {
  try {
    const r = fn();
    if (r && typeof r.catch === 'function') r.catch((e) => console.error('Step failed', e));
  } catch (e) {
    console.error('Step failed', e);
    try {
      const list = JSON.parse(localStorage.getItem('ipad-wall:errors') || '[]');
      list.unshift(`${new Date().toLocaleString('es-ES')} ${e?.message ?? e}`);
      localStorage.setItem('ipad-wall:errors', JSON.stringify(list.slice(0, 8)));
    } catch { /* ignore */ }
  }
}

start();
