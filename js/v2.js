// The wall with the day's things: next event with drive time, Compra / Pared lists, Spotify, today + 2 days,
// sunset and moon on the sun line. Parts the Google script does not offer yet stay hidden
// (?demo=1 fills them with marked examples, for screenshots and checks).
import { nextOuting, travelLine, tripFor, fetchTrip, DEMO_TRIP_MIN, dayWord, afterOuting } from './travel.js';
import { fmtTime } from './time.js';
import { sunsetFor } from './extras.js';
import { moonPhase } from './moon.js';
import { moonIcon } from './icons.js';
import { DEMO as DEMO_TASKS, parseTasks, visibleItems, fetchTasks, completeTask } from './tasks.js';
import { DEMO as DEMO_SONG, createSpotify, showStrip, progressAt } from './spotify.js';

const TASKS_EVERY = 30000; // ticked off on the phone, gone from the wall within half a minute
const TASKS_EVERY_DARK = 5 * 60000; // at night, or with the screen off, nobody is looking
const TASKS_ON_TOUCH = 10000; // touching the wall fetches them again if the last look is older than this

/** Whether the lists are due a fresh look. */
export function tasksDue(lastAt, now, { dark = false, hidden = false } = {}) {
  if (!lastAt) return true;
  return now - lastAt >= (dark || hidden ? TASKS_EVERY_DARK : TASKS_EVERY) - 500;
}
const TRIP_EVERY = 10 * 60000, TRIP_EVERY_SOON = 4 * 60000; // the traffic, more often in the last hour and a half

const CAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="13.5" r="1"/><circle cx="16.5" cy="13.5" r="1"/></svg>';
const BTN = {
  prev: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="2.4" height="14" rx="1"/><path d="M19 5.8v12.4a.8.8 0 0 1-1.2.7L9 12.7a.8.8 0 0 1 0-1.4l8.8-6.2a.8.8 0 0 1 1.2.7z"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="16.6" y="5" width="2.4" height="14" rx="1"/><path d="M5 5.8v12.4a.8.8 0 0 0 1.2.7l8.8-6.2a.8.8 0 0 0 0-1.4L6.2 5.1A.8.8 0 0 0 5 5.8z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8v14.4a.9.9 0 0 0 1.4.8l11-7.2a.9.9 0 0 0 0-1.6l-11-7.2A.9.9 0 0 0 7 4.8z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4.5" width="4.2" height="15" rx="1.2"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.2"/></svg>',
};
const demoTag = '<span class="tag-demo">ejemplo</span>';
const NOTE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 17.5V6.2a1 1 0 0 1 .78-.98l9-2A1 1 0 0 1 20 4.2v11.3a3 3 0 1 1-2-2.83V8.04l-7 1.56v7.9A3 3 0 1 1 9 14.67z"/></svg>';
const DEMO_MODE = typeof location !== 'undefined' && /[?&]demo=1(&|$)/.test(location.search);

/** "25 km", "3,5 km", "800 m" */
export function visibilityText(m) {
  if (m == null || !Number.isFinite(m)) return '';
  if (m >= 10000) return `${Math.round(m / 1000)} km`;
  if (m >= 1000) return `${(m / 1000).toFixed(1).replace('.', ',').replace(',0', '')} km`;
  return `${Math.max(100, Math.round(m / 100) * 100)} m`;
}

/**
 * ctx: { $, state, now, icon, weatherKind, weatherText, escapeHtml, isDark }
 */
export function createV2(ctx) {
  const { $, state, now, icon, weatherKind, weatherText, escapeHtml: esc } = ctx;
  const v = {
    tasks: null, tasksDemo: false, tasksOld: false, tasksError: null, tasksAt: 0, tasksBusy: false,
    pending: new Map(), // ticked off here, not yet confirmed by Google: keep them off the wall
    tripJson: null, tripDemo: false, tripOld: false,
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
  // what the Próximo card already shows is left out of the agenda card
  function shownInNext(t) {
    const ev = nextEvent(t);
    return [ev, afterOuting(state.agenda.events, ev, t)].filter(Boolean);
  }

  function agendaEvents(events, t) {
    const shown = shownInNext(t);
    return shown.length ? events.filter((e) => !shown.includes(e)) : events;
  }

  const dot = (color, cls = 'ag-dot') => `<i class="${cls}"${color ? ` style="background:${esc(color)}"` : ''}></i>`;

  /** The next outing with its drive line and what follows it today: shared by every layout. */
  function nextInfo(t = now()) {
    const ev = nextEvent(t);
    if (!ev) return null;
    let trip = tripFor(ev, v.tripJson);
    let demo = false;
    if (!trip && v.tripDemo) { trip = { min: DEMO_TRIP_MIN }; demo = true; }
    const go = travelLine(ev, trip, t);
    return { ev, go, demo, place: ev.place && go?.state !== 'place' ? ev.place : '', after: afterOuting(state.agenda.events, ev, t) };
  }

  /** The trip the script worked out, with its event (not always the very next one: that may have no place), or null. */
  function tripNow(t = now()) {
    let ev = (state.agenda.events ?? []).find((e) => !e.allDay && e.start > t && tripFor(e, v.tripJson)) ?? null;
    let trip = ev ? tripFor(ev, v.tripJson) : null;
    if (!trip && v.tripDemo) { ev = nextEvent(t); trip = ev ? { min: DEMO_TRIP_MIN, km: null, mode: 'car', free: null, map: null } : null; }
    return trip ? { ...trip, ev, start: ev.start, text: travelLine(ev, trip, t)?.text ?? '' } : null;
  }

  function renderNext(t = now()) {
    const el = $('next');
    if (!scriptUrl()) { el.innerHTML = ''; return; } // the agenda already says how to connect it
    const info = nextInfo(t);
    if (!info) {
      el.innerHTML = state.agenda.at ? '<p class="next-label">Próximo</p><p class="next-empty">Nada en el calendario en las próximas 24 horas.</p>' : '';
      return;
    }
    const { ev, go, demo, after } = info;
    const place = info.place ? esc(info.place) : '';
    // the day in the label; the time first and as big as the title; the place under it; then the next one today
    el.innerHTML = `<p class="next-label">Próximo · ${dayWord(ev, t).toLowerCase()}</p>
      <p class="next-main">${dot(ev.color, 'next-dot')}<span class="next-time">${fmtTime(ev.start)}</span><span class="next-title">${esc(ev.title)}</span></p>
      ${place ? `<p class="next-when">${place}</p>` : ''}
      ${go ? `<p class="next-go go-${go.state}">${go.state === 'place' ? '' : CAR}<span>${esc(go.text)}</span>${demo ? demoTag : ''}</p>` : ''}
      ${after ? `<p class="next-after"><span class="next-after-label">Después</span>${dot(after.color)}<span class="next-after-time">${fmtTime(after.start)}</span><span class="next-after-title">${esc(after.title)}</span></p>` : ''}`;
  }

  async function refreshTrip() {
    if (!scriptUrl()) return;
    try {
      const j = await fetchTrip(scriptUrl(), state.settings.place);
      // an older script answers with the calendar instead: show an example until it is updated
      const knows = j && ('min' in j || 'evento' in j || j.error === 'sin-ruta' || j.error === 'sin-origen');
      v.tripOld = !knows;
      v.tripDemo = !knows && DEMO_MODE;
      v.tripJson = knows ? j : null;
    } catch {
      v.tripDemo = !v.tripJson && DEMO_MODE;
    }
    renderNext();
    ctx.changed?.();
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
    if (!data) { box.hidden = true; $('listCompra').innerHTML = ''; $('listPared').innerHTML = ''; return; }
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
    ctx.changed?.();
  }

  async function refreshTasks() {
    if (!scriptUrl()) { renderLists(); return; }
    if (v.tasksBusy) return;
    v.tasksBusy = true;
    v.tasksAt = Date.now();
    try {
      const parsed = withoutPending(parseTasks(await fetchTasks(scriptUrl())));
      v.tasksOld = !parsed;
      v.tasksDemo = !parsed && DEMO_MODE;
      v.tasks = parsed;
      v.tasksError = null;
    } catch (e) {
      v.tasksError = e.message || String(e);
      if (!v.tasks) v.tasksDemo = DEMO_MODE;
    } finally {
      v.tasksBusy = false;
    }
    renderLists();
  }

  function withoutPending(lists) {
    if (!lists || !v.pending.size) return lists;
    const t = Date.now();
    for (const [id, until] of v.pending) if (until < t) v.pending.delete(id);
    const out = {};
    for (const key of Object.keys(lists)) out[key] = lists[key].filter((i) => !v.pending.has(i.id));
    return out;
  }

  function tasksTick() {
    if (tasksDue(v.tasksAt, Date.now(), { dark: ctx.isDark(), hidden: document.hidden })) refreshTasks();
  }

  function onListTap(e) {
    const li = e.target.closest('li[data-id]');
    if (!li || li.classList.contains('done')) return;
    const key = li.closest('.list').dataset.list;
    const id = li.dataset.id;
    v.pending.set(id, Date.now() + 2 * 60000);
    li.classList.add('done');
    setTimeout(() => li.classList.add('leaving'), 700);
    setTimeout(() => completeItem(key, id), 1150);
  }

  /** Tick an item off: it leaves the list at once, Google is told, and it comes back if Google says no. */
  async function completeItem(key, id) {
    v.pending.set(id, Date.now() + 2 * 60000);
    const source = v.tasks ?? DEMO_TASKS;
    const before = source[key];
    source[key] = before.filter((i) => i.id !== id);
    renderLists();
    if (v.tasks && !v.tasksDemo) {
      let ok = false;
      try { ok = await completeTask(scriptUrl(), key, id); } catch { ok = false; }
      if (!ok) { v.pending.delete(id); source[key] = before; renderLists(); }
      else setTimeout(() => v.pending.delete(id), 60000); // Google has it; a minute to be sure every copy knows
    }
  }

  /** The lists as shown: real ones, or the examples with ?demo=1; null while there are none. */
  const listData = () => v.tasks ?? (v.tasksDemo ? DEMO_TASKS : null);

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

  /** The song on the night screen, under the next event: only while it plays. */
  function nightMusicHtml() {
    const s = v.song;
    if (!s || !s.playing) return '';
    const artist = s.artist ? ` · ${esc(s.artist)}` : '';
    return `<span class="nl-music">${NOTE}<span><b>${esc(s.title)}</b>${artist}</span></span>`;
  }

  let pollTimer = 0, nightKey = '';
  async function pollSpotify() {
    clearTimeout(pollTimer);
    let wait = 20000;
    const dark = ctx.isDark();
    if (document.hidden) {
      wait = 30000;
    } else if (scriptUrl()) {
      try {
        const song = await spotify.nowPlaying();
        if (v.song?.playing && song && !song.playing) v.pausedAt = Date.now();
        if (song?.playing) v.pausedAt = null;
        v.song = song;
        v.songDemo = false;
        v.spotifyError = null;
        wait = song?.playing ? (dark ? 10000 : 5000) : (dark ? 30000 : 20000);
      } catch (e) {
        v.spotifyError = e.message || String(e);
        // not connected yet: nothing (an example strip with ?demo=1)
        if (DEMO_MODE && (!v.song || v.songDemo)) { v.songDemo = true; v.song = v.song ?? { ...DEMO_SONG, at: Date.now() }; }
        wait = 60000;
      }
      renderMusic();
      // the night screen shows the song too: redraw it when the song starts, changes or stops
      const key = nightMusicHtml();
      if (key !== nightKey) { nightKey = key; if (dark) ctx.renderNight?.(); ctx.changed?.(); }
    }
    pollTimer = setTimeout(pollSpotify, wait);
  }

  async function onMusicTap(e) {
    const btn = e.target.closest('button[data-act]');
    if (!btn || !v.song) return;
    musicAction(btn.dataset.act);
  }

  /** play / pause / toggle / next / prev, shared by every layout. */
  async function musicAction(which) {
    if (!v.song) return;
    const act = which === 'toggle' ? (v.song.playing ? 'pause' : 'play') : which;
    if (v.songDemo) {
      if (act === 'pause' || act === 'play') v.song = { ...v.song, playing: act === 'play', progress: progressAt(v.song) * v.song.duration, at: Date.now() };
      else v.song = { ...v.song, progress: 0, at: Date.now() };
      renderMusic();
      ctx.changed?.();
      return;
    }
    if (act === 'pause' || act === 'play') { // feels instant; the next poll corrects it
      v.song = { ...v.song, playing: act === 'play', progress: progressAt(v.song) * v.song.duration, at: Date.now() };
      if (act === 'pause') v.pausedAt = Date.now();
      renderMusic();
      ctx.changed?.();
    }
    try { await spotify.control(act); } catch (err) { v.spotifyError = err.message; }
    setTimeout(pollSpotify, 500);
  }

  /* ---------- sun line: tonight's moon under the sunrise, the sunset's look under the sunset ---------- */

  function renderSunLine(t = now()) {
    const rise = $('rise'), set = $('set');
    const m = moonPhase(t);
    rise.innerHTML = `<span>${esc(rise.textContent)}</span><span class="sun-extra">${moonIcon(m.fraction)}${m.name} · ${Math.round(m.illumination * 100)} %</span>`;
    const s = state.forecast ? sunsetFor(state.forecast, t) : null;
    if (!s) return;
    const dots = [0, 1, 2, 3].map((i) => `<i class="${i < s.score ? 'on' : ''}"></i>`).join('');
    const vis = visibilityText(s.visibility);
    set.innerHTML = `<span>${esc(set.textContent)}</span><span class="sun-extra">${s.tomorrow ? 'Mañana · ' : ''}${vis ? `Visibilidad ${vis} · ` : ''}<span class="score" role="img" aria-label="Puesta de sol: ${s.score} de 4">${dots}</span></span>`;
  }

  /* ---------- settings ---------- */

  function status() {
    const old = 'falta actualizar el script';
    const evs = state.agenda.events ?? [];
    const colours = !evs.length ? '—' : evs.some((e) => e.sendsOwnColor) ? 'los del evento' : `los del calendario (${old})`;
    const tasks = v.tasks ? 'conectadas' : v.tasksOld ? old : v.tasksError ? `error ${v.tasksError}` : '—';
    const trip = v.tripJson ? 'conectado' : v.tripOld ? old : '—';
    const music = v.song && !v.songDemo ? 'conectado' : v.spotifyError === 'sin-conectar' ? 'sin conectar' : v.spotifyError ? `error ${v.spotifyError}` : '—';
    return `Compra y Pared: ${tasks}.<br>Tiempo en coche: ${trip}.<br>Spotify: ${music}.<br>Colores de la agenda: ${colours}.`;
  }

  /* ---------- start ---------- */

  function start() {
    // in this layout the agenda sits on the left and the lists above the card on the right
    const wall = $('wall'), side = document.querySelector('.side');
    wall.insertBefore($('agenda'), $('next').nextSibling);
    side.insertBefore($('lists'), side.firstChild);
    side.appendChild($('music')); // a small player under the card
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
    setInterval(tasksTick, 5000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) tasksTick(); });
    // walking up to the wall and touching it: fresh lists at once
    document.addEventListener('pointerdown', () => { if (Date.now() - v.tasksAt > TASKS_ON_TOUCH) refreshTasks(); }, true);
    let tripAt = Date.now();
    setInterval(() => {
      const next = nextEvent(now()), soon = next && next.start - now() < 90 * 60000 && !document.hidden && !ctx.isDark();
      if (Date.now() - tripAt >= (soon ? TRIP_EVERY_SOON : TRIP_EVERY) - 500) { tripAt = Date.now(); refreshTrip(); }
    }, 60000);
    setInterval(() => renderMusic(), 1000);
    setInterval(() => renderNext(), 30000);
    addEventListener('resize', () => { ctx.renderAgenda(); renderLists(); });
  }

  /** The song worth showing now (playing, or paused a few minutes ago), or null. */
  const songNow = () => (v.songDemo ? v.song : showStrip(v.song, Date.now(), v.pausedAt) ? v.song : null);

  const musicDetails = () => (v.songDemo ? Promise.resolve(null) : spotify.details());
  return { start, renderWeather, renderNext, renderSunLine, nightMusicHtml, nextInfo, tripNow, completeItem, listData, musicAction, songNow, progressAt, agendaEvents, renderLists, status, state: v, refreshTasks, refreshTrip, pollSpotify, musicDetails };
}
