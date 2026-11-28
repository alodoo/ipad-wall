import { fmtTime, fmtDate, fmtWeekday, fmtIn, isNight } from './time.js';
import { skyColors, sunProgress } from './sky.js';
import { moonPhase } from './moon.js';
import {
  weatherText, weatherKind, rainOutlook, tomorrowText, staleNote,
  fetchForecast, loadCachedForecast, searchPlaces,
} from './weather.js';
import { addPhotos, listPhotoIds, getPhoto, countPhotos, clearPhotos, shuffled } from './photos.js';
import { loadSettings, saveSettings } from './settings.js';
import { icon, moonIcon } from './icons.js';
import { sceneFor, presetScene } from './scene.js';
import { createAmbient } from './ambient.js';

const $ = (id) => document.getElementById(id);
const WEATHER_EVERY = 15 * 60000;
const WAKE_FOR = 60000;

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
};

const now = () => new Date();
const ambient = createAmbient($('ambient'));

function applyAmbient() {
  const mode = state.settings.ambient;
  const c = state.forecast?.current;
  let scene = presetScene(mode === 'auto' ? 'off' : mode);
  if (mode === 'auto' && c) {
    const t = Date.now();
    const nextHour = Math.max(0, ...state.forecast.minutely
      .filter((m) => m.time.getTime() >= t - 15 * 60000 && m.time.getTime() <= t + 60 * 60000)
      .map((m) => m.precip));
    scene = sceneFor(c.code, c.isDay, c.precip ?? 0, nextHour);
  }
  ambient.setScene(scene);
}
window.wallDebug = { strike: () => ambient.strike(), lastBolt: () => ambient.lastBolt() };
const sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/* ---------- weather ---------- */

function todayAndTomorrow(t) {
  const days = state.forecast?.daily ?? [];
  const i = days.findIndex((d) => sameDay(d.date, t));
  return i === -1 ? [null, null, []] : [days[i], days[i + 1] ?? null, days.slice(i + 1, i + 7)];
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
  const c = f.current;
  $('temp').textContent = `${c.temp}°`;
  $('cond').textContent = weatherText(c.code);
  const rain = rainOutlook(f, t);
  $('rain').textContent = rain;
  $('rain').classList.toggle('wet', !rain.startsWith('No se espera'));
  $('feels').textContent = `Sensación de ${c.feels}°, viento de ${c.wind}\u00a0km/h.`;

  const [, tomorrow, next] = todayAndTomorrow(t);
  $('tomorrow').innerHTML = tomorrow ? `<b>Mañana.</b> ${tomorrowText(tomorrow)}` : '';
  $('week').innerHTML = next
    .map((d) => `<li>
        <span class="day">${fmtWeekday(d.date)}${d.prob >= 30 ? `<span class="p">${d.prob}\u00a0%</span>` : ''}</span>
        <span class="temps">${icon(weatherKind(d.code, true))}<span class="hi">${d.max}°</span><span class="lo">${d.min}°</span></span>
      </li>`)
    .join('');
  $('stale').textContent = staleNote(state.fetchedAt, t);
  applyAmbient();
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
}

/* ---------- clock, sky, sun ---------- */

function renderSky(force = false) {
  const t = now();
  if (!force && t.getMinutes() === state.lastMinute) return;
  state.lastMinute = t.getMinutes();

  $('clock').textContent = fmtTime(t);
  $('nightClock').textContent = fmtTime(t);
  $('date').textContent = fmtDate(t);

  const [today, tomorrow] = todayAndTomorrow(t);
  const sunrise = today?.sunrise ?? null, sunset = today?.sunset ?? null;
  const sky = skyColors(t, sunrise, sunset);
  document.documentElement.style.setProperty('--sky-top', sky.top);
  document.documentElement.style.setProperty('--sky-bottom', sky.bottom);

  const horizon = $('horizon');
  const p = sunProgress(t, sunrise, sunset);
  horizon.hidden = p === null;
  if (p === null) return;

  $('rise').textContent = `Amanecer ${fmtTime(sunrise)}`;
  $('set').textContent = `Atardecer ${fmtTime(sunset)}`;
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
  if (p < 0) {
    note = `${moonIcon(moon.fraction)}<span>Amanece ${fmtIn(sunrise - t)}. ${moonText}.</span>`;
  } else if (p > 1) {
    const next = tomorrow?.sunrise ? ` Mañana amanece a las ${fmtTime(tomorrow.sunrise)}.` : '';
    note = `${moonIcon(moon.fraction)}<span>${moonText}.${next}</span>`;
  } else if (sunset - t <= 4 * 3600000) {
    note = `<span>El sol se pone ${fmtIn(sunset - t)}</span>`;
  } else {
    const len = sunset - sunrise;
    note = `<span>Hoy hay ${Math.floor(len / 3600000)} h ${Math.round((len % 3600000) / 60000)} min de luz</span>`;
  }
  $('sunnote').innerHTML = note;
}

/* ---------- night mode ---------- */

function renderNight() {
  const { on, from, to } = state.settings.night;
  const dark = on && isNight(now(), from, to) && Date.now() > state.wakeUntil;
  const el = $('night');
  if (dark !== !el.hidden) el.hidden = !dark;
  document.body.classList.toggle('is-night', dark);
  if (dark) ambient.pause(); else ambient.resume();
}

$('night').addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  state.wakeUntil = Date.now() + WAKE_FOR;
  renderNight();
});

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
    return;
  }
  state.photoOrder = shuffled(ids);
  state.photoPos = 0;
  await showNextPhoto();
  state.photoTimer = setInterval(showNextPhoto, state.settings.interval * 1000);
}

async function showNextPhoto() {
  if (document.body.classList.contains('is-night') || !state.photoOrder.length) return;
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
  backEl.style.backgroundImage = `url("${url}")`;
  backEl.classList.add('on');
  frontEl.classList.remove('on');
  const old = state.photoUrl;
  state.photoUrl = url;
  state.front = back;
  if (old) setTimeout(() => URL.revokeObjectURL(old), 4000);
}

/* ---------- settings ---------- */

const dialog = $('settings');
let hideButtonTimer;

$('wall').addEventListener('pointerdown', () => {
  const b = $('openSettings');
  b.hidden = false;
  clearTimeout(hideButtonTimer);
  hideButtonTimer = setTimeout(() => { b.hidden = true; }, 6000);
  keepAwake();
});

$('openSettings').addEventListener('click', async () => {
  fillSettings();
  await updatePhotoCount();
  dialog.showModal();
});

dialog.addEventListener('close', () => {
  $('openSettings').hidden = true;
  $('placeResults').innerHTML = '';
  $('photoProgress').textContent = '';
});

function fillSettings() {
  const s = state.settings;
  $('placeNow').textContent = [s.place.name, s.place.region].filter(Boolean).join(', ');
  $('interval').value = String(s.interval);
  $('ambientMode').value = s.ambient;
  $('nightOn').checked = s.night.on;
  $('nightFrom').value = s.night.from;
  $('nightTo').value = s.night.to;
}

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
        saveSettings(state.settings);
        fillSettings();
        list.innerHTML = '';
        $('placeQuery').value = '';
        state.forecast = null;
        refreshWeather();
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

for (const id of ['nightOn', 'nightFrom', 'nightTo']) {
  $(id).addEventListener('change', () => {
    state.settings.night = {
      on: $('nightOn').checked,
      from: $('nightFrom').value || '23:30',
      to: $('nightTo').value || '07:30',
    };
    saveSettings(state.settings);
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

/* ---------- start ---------- */

function start() {
  const cached = loadCachedForecast();
  const { lat, lon } = state.settings.place;
  if (cached && cached.key === `${lat},${lon}`) {
    state.forecast = cached.forecast;
    state.fetchedAt = cached.fetchedAt;
  }
  renderSky(true);
  renderWeather();
  applyAmbient();
  renderNight();
  refreshWeather();
  setupPhotos();
  keepAwake();

  setInterval(() => {
    renderSky();
    renderNight();
    const t = now();
    // fresh start every night, picks up any update to the app
    if (t.getHours() === 4 && t.getMinutes() === 0 && performance.now() > 3600000) location.reload();
  }, 1000);
  setInterval(refreshWeather, WEATHER_EVERY);
  setInterval(renderWeather, 60000); // rain sentence moves with time
}

start();
