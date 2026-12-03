// Test layout "pared útil" (?layout=v2): next event with drive time, Compra / Pared lists, Spotify strip,
// today + 2 days. Until a source is connected in the Google script, it shows marked example data.
import { nextOuting, travelLine, whenLine, tripFor, fetchTrip, DEMO_TRIP_MIN } from './travel.js';
import { DEMO as DEMO_TASKS, parseTasks, visibleItems, fetchTasks, completeTask } from './tasks.js';
import { DEMO as DEMO_SONG, createSpotify, showStrip, progressAt } from './spotify.js';

const TASKS_EVERY = 2 * 60000;
const TRIP_EVERY = 10 * 60000;

const CAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="13.5" r="1"/><circle cx="16.5" cy="13.5" r="1"/></svg>';
const BTN = {
  prev: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="2.4" height="14" rx="1"/><path d="M19 5.8v12.4a.8.8 0 0 1-1.2.7L9 12.7a.8.8 0 0 1 0-1.4l8.8-6.2a.8.8 0 0 1 1.2.7z"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="16.6" y="5" width="2.4" height="14" rx="1"/><path d="M5 5.8v12.4a.8.8 0 0 0 1.2.7l8.8-6.2a.8.8 0 0 0 0-1.4L6.2 5.1A.8.8 0 0 0 5 5.8z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8v14.4a.9.9 0 0 0 1.4.8l11-7.2a.9.9 0 0 0 0-1.6l-11-7.2A.9.9 0 0 0 7 4.8z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4.5" width="4.2" height="15" rx="1.2"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.2"/></svg>',
};
const demoTag = '<span class="tag-demo">ejemplo</span>';

/**
 * ctx: { $, state, now, icon, weatherKind, weatherText, escapeHtml, isDark }
 */
export function createV2(ctx) {
  const { $, state, now, icon, weatherKind, weatherText, escapeHtml: esc } = ctx;
  const v = {
    tasks: null, tasksDemo: false, tasksError: null,
    tripJson: null, tripDemo: false,
    song: null, songDemo: false, pausedAt: null, spotifyError: null,
  };
  const scriptUrl = () => state.settings.calendarUrl;
  const spotify = createSpotify(scriptUrl);

  /* ---------- weather bits ---------- */

  function renderWeather(f, t) {
    if (!f) return;
    $('nowTemp').innerHTML = `${Math.round(f.current.temp)}°<small>${esc(weatherText(f.current.code))}</small>`;
    const names = ['Hoy', 'Mañana'];
    $('days3').innerHTML = f.daily.slice(0, 3).map((d, i) => {
      const label = names[i] ?? new Intl.DateTimeFormat('es-ES', { weekday: 'long' }).format(d.date).replace(/^./, (c) => c.toUpperCase());
      const wet = d.prob >= 30 ? `<span class="wet">${Math.round(d.prob)} %</span>` : '';
      return `<li><b>${label}</b>${icon(weatherKind(d.code, true))}<span>${Math.round(d.max)}°</span><span class="lo">${Math.round(d.min)}°</span>${wet}</li>`;
    }).join('');
    void t;
  }

  /* ---------- Próximo ---------- */

  function nextEvent(t) {
    return nextOuting(state.agenda.events, t);
  }

  /** The agenda under "Próximo" leaves out the event shown above it. */
  function agendaEvents(events, t) {
    const ev = nextEvent(t);
    return ev ? events.filter((e) => e !== ev) : events;
  }

  function renderNext(t = now()) {
    const el = $('next');
    if (!scriptUrl()) { el.innerHTML = '<p class="next-empty">Conecta tu Google Calendar en Ajustes.</p>'; return; }
    const ev = nextEvent(t);
    if (!ev) {
      el.innerHTML = state.agenda.at ? '<p class="next-label">Próximo</p><p class="next-empty">Nada en el calendario en las próximas 24 horas.</p>' : '';
      return;
    }
    let trip = tripFor(ev, v.tripJson);
    let demo = false;
    if (!trip && v.tripDemo) { trip = { min: DEMO_TRIP_MIN }; demo = true; }
    const go = travelLine(ev, trip, t);
    const place = ev.place && go?.state !== 'place' ? ` · ${esc(ev.place)}` : '';
    el.innerHTML = `<p class="next-label">Próximo</p>
      <p class="next-title">${esc(ev.title)}</p>
      <p class="next-when">${whenLine(ev, t)}${place}</p>
      ${go ? `<p class="next-go ${go.state}">${go.state === 'place' ? '' : CAR}<span>${esc(go.text)}</span>${demo ? demoTag : ''}</p>` : ''}`;
  }

  async function refreshTrip() {
    if (!scriptUrl()) return;
    try {
      const j = await fetchTrip(scriptUrl(), state.settings.place);
      // an older script answers with the calendar instead: show an example until it is updated
      const knows = j && ('min' in j || 'evento' in j || j.error === 'sin-ruta' || j.error === 'sin-origen');
      v.tripDemo = !knows;
      v.tripJson = knows ? j : null;
    } catch {
      v.tripDemo = !v.tripJson;
    }
    renderNext();
  }

  /* ---------- Compra / Pared ---------- */

  function listHtml(key, items, max) {
    const name = key === 'compra' ? 'Compra' : 'Pared';
    const { shown, more } = visibleItems(items, max);
    const head = `<p class="list-head">${name}${items.length ? ` <b>${items.length}</b>` : ''}${v.tasksDemo ? demoTag : ''}</p>`;
    if (!items.length) {
      const hint = key === 'compra' ? 'Vacía. Dile a Siri: «Apunta en la compra».' : 'Sin notas. Dile a Siri: «Apunta en la pared».';
      return `${head}<p class="list-empty">${hint}</p>`;
    }
    return `${head}<ul>${shown.map((i) => `<li data-id="${esc(i.id)}"><i></i><span>${esc(i.title)}</span></li>`).join('')}</ul>${more ? `<p class="list-more">y ${more} más</p>` : ''}`;
  }

  function renderLists() {
    const data = v.tasks ?? (v.tasksDemo ? DEMO_TASKS : null);
    const box = $('lists');
    if (!data) { box.hidden = !scriptUrl(); $('listCompra').innerHTML = ''; $('listPared').innerHTML = ''; return; }
    box.hidden = false;
    // fill the space: try every split (Pared keeps up to 3) and keep the one that shows most, Compra first
    const fits = (c, p) => {
      $('listCompra').innerHTML = listHtml('compra', data.compra, c);
      $('listPared').innerHTML = listHtml('pared', data.pared, p);
      return box.scrollHeight <= box.clientHeight + 1;
    };
    let best = null;
    for (let p = Math.min(data.pared.length, 3); p >= Math.min(1, data.pared.length); p--) {
      for (let c = data.compra.length; c >= Math.min(1, data.compra.length); c--) {
        if (!fits(c, p)) continue;
        const score = (c + p) * 10 + c;
        if (!best || score > best.score) best = { c, p, score };
        break; // fewer Compra items with this Pared count cannot score more
      }
    }
    const pick = best ?? { c: Math.min(1, data.compra.length), p: Math.min(1, data.pared.length) };
    fits(pick.c, pick.p);
  }

  async function refreshTasks() {
    if (!scriptUrl()) { renderLists(); return; }
    try {
      const parsed = parseTasks(await fetchTasks(scriptUrl()));
      v.tasksDemo = !parsed;
      v.tasks = parsed;
      v.tasksError = null;
    } catch (e) {
      v.tasksError = e.message || String(e);
      if (!v.tasks) v.tasksDemo = true;
    }
    renderLists();
  }

  function onListTap(e) {
    const li = e.target.closest('li[data-id]');
    if (!li || li.classList.contains('done')) return;
    const key = li.closest('.list').dataset.list;
    const id = li.dataset.id;
    li.classList.add('done');
    setTimeout(() => li.classList.add('leaving'), 700);
    setTimeout(async () => {
      const source = v.tasks ?? DEMO_TASKS;
      const before = source[key];
      source[key] = before.filter((i) => i.id !== id);
      renderLists();
      if (v.tasks && !v.tasksDemo) {
        let ok = false;
        try { ok = await completeTask(scriptUrl(), key, id); } catch { ok = false; }
        if (!ok) { source[key] = before; renderLists(); }
      }
    }, 1150);
  }

  /* ---------- Spotify ---------- */

  function renderMusic(t = Date.now()) {
    const strip = $('music');
    const song = v.song;
    const visible = v.songDemo ? !!song : showStrip(song, t, v.pausedAt);
    strip.hidden = !visible;
    if (!visible) return;
    $('musicTitle').innerHTML = `${esc(song.title)}${v.songDemo ? demoTag : ''}`;
    $('musicArtist').textContent = song.artist;
    $('musicArt').style.backgroundImage = song.art ? `url("${song.art}")` : '';
    $('musicToggle').innerHTML = song.playing ? BTN.pause : BTN.play;
    $('musicToggle').setAttribute('aria-label', song.playing ? 'Pausar' : 'Reproducir');
    $('musicBar').style.width = `${(progressAt(song, t) * 100).toFixed(2)}%`;
  }

  let pollTimer = 0;
  async function pollSpotify() {
    clearTimeout(pollTimer);
    let wait = 20000;
    if (document.hidden || ctx.isDark()) {
      wait = 30000;
    } else if (scriptUrl()) {
      try {
        const song = await spotify.nowPlaying();
        if (v.song?.playing && song && !song.playing) v.pausedAt = Date.now();
        if (song?.playing) v.pausedAt = null;
        v.song = song;
        v.songDemo = false;
        v.spotifyError = null;
        wait = song?.playing ? 5000 : 20000;
      } catch (e) {
        v.spotifyError = e.message || String(e);
        // not connected yet: an example strip in the test layout
        if (!v.song || v.songDemo) { v.songDemo = true; v.song = v.song ?? { ...DEMO_SONG, at: Date.now() }; }
        wait = 60000;
      }
      renderMusic();
    }
    pollTimer = setTimeout(pollSpotify, wait);
  }

  async function onMusicTap(e) {
    const btn = e.target.closest('button[data-act]');
    if (!btn || !v.song) return;
    const act = btn.dataset.act === 'toggle' ? (v.song.playing ? 'pause' : 'play') : btn.dataset.act;
    if (v.songDemo) {
      if (act === 'pause' || act === 'play') v.song = { ...v.song, playing: act === 'play', progress: progressAt(v.song) * v.song.duration, at: Date.now() };
      else v.song = { ...v.song, progress: 0, at: Date.now() };
      renderMusic();
      return;
    }
    if (act === 'pause' || act === 'play') { // feels instant; the next poll corrects it
      v.song = { ...v.song, playing: act === 'play', progress: progressAt(v.song) * v.song.duration, at: Date.now() };
      if (act === 'pause') v.pausedAt = Date.now();
      renderMusic();
    }
    try { await spotify.control(act); } catch (err) { v.spotifyError = err.message; }
    setTimeout(pollSpotify, 500);
  }

  /* ---------- settings ---------- */

  function status() {
    const tasks = v.tasks ? 'conectadas' : v.tasksDemo ? 'de ejemplo (falta actualizar el script)' : '—';
    const trip = v.tripJson ? 'conectado' : v.tripDemo ? 'de ejemplo (falta actualizar el script)' : '—';
    const music = v.song && !v.songDemo ? 'conectado' : v.spotifyError === 'sin-conectar' ? 'sin conectar' : v.spotifyError ? `error ${v.spotifyError}` : '—';
    return `Compra y Pared: ${tasks}.<br>Tiempo en coche: ${trip}.<br>Spotify: ${music}.`;
  }

  /* ---------- start ---------- */

  function start() {
    // in this layout the agenda sits on the left and the lists above the card on the right
    const wall = $('wall'), side = document.querySelector('.side');
    wall.insertBefore($('agenda'), $('next').nextSibling);
    side.insertBefore($('lists'), side.firstChild);
    // the lists and the agenda fill whatever room is left: refit whenever that room changes
    // (the card appearing, music starting or stopping, a turn of the iPad)
    if ('ResizeObserver' in window) {
      let queued = false;
      const sizes = new Map();
      const ro = new ResizeObserver((entries) => {
        let changed = false;
        for (const e of entries) {
          const h = Math.round(e.contentRect.height);
          if (sizes.get(e.target) !== h) { sizes.set(e.target, h); changed = true; }
        }
        if (!changed || queued) return;
        queued = true;
        requestAnimationFrame(() => { queued = false; ctx.renderAgenda(); renderLists(); });
      });
      ro.observe($('lists'));
      ro.observe($('agenda'));
    }
    requestAnimationFrame(() => { ctx.renderAgenda(); renderLists(); });
    $('lists').addEventListener('click', onListTap);
    $('music').addEventListener('click', onMusicTap);
    document.querySelectorAll('#music button[data-act="prev"], #music button[data-act="next"]').forEach((b) => { b.innerHTML = BTN[b.dataset.act]; });
    $('spotifyConnect').addEventListener('click', () => {
      if (scriptUrl()) window.wallOpenPage(`${scriptUrl()}?spotify=conectar`);
    });
    refreshTasks();
    refreshTrip();
    pollSpotify();
    setInterval(refreshTasks, TASKS_EVERY);
    setInterval(refreshTrip, TRIP_EVERY);
    setInterval(() => renderMusic(), 1000);
    setInterval(() => renderNext(), 30000);
    addEventListener('resize', () => { ctx.renderAgenda(); renderLists(); });
  }

  return { start, renderWeather, renderNext, agendaEvents, renderLists, status, state: v, refreshTasks, refreshTrip, pollSpotify };
}
