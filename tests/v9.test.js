import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nextOuting, leaveAt, tripFor, travelLine, whenLine } from '../js/travel.js';
import { parseTasks, visibleItems } from '../js/tasks.js';
import { parsePlaying, showStrip, progressAt } from '../js/spotify.js';
import { parseAgenda } from '../js/agenda.js';

const at = (s) => new Date(`2026-12-03T${s}:00+01:00`);
const ev = (start, extra = {}) => ({ title: 'Cita', start: at(start), end: at(start), allDay: false, place: '', ...extra });

test('nextOuting: the next timed event that has not started, within 24 h', () => {
  const now = at('09:00');
  const events = [ev('08:30'), { ...ev('10:00'), allDay: true }, ev('11:30', { title: 'Dentista' }), ev('18:00')];
  assert.equal(nextOuting(events, now).title, 'Dentista');
  assert.equal(nextOuting([ev('08:00')], now), null);
  assert.equal(nextOuting([{ ...ev('09:00'), start: new Date(now.getTime() + 30 * 3600000) }], now), null);
});

test('leaveAt keeps a 5 minute margin', () => {
  assert.equal(leaveAt(at('11:30'), 25).getTime(), at('11:00').getTime());
});

test('tripFor only accepts the trip for this same event', () => {
  const e = ev('11:30');
  assert.deepEqual(tripFor(e, { min: 24.6, km: 12.3, inicio: at('11:30').toISOString() }), { min: 25, km: 12.3, mode: 'car', free: null, map: null });
  assert.equal(tripFor(e, { min: 25, inicio: at('12:00').toISOString() }), null);
  assert.equal(tripFor(e, { eventos: [] }), null);
});

test('travelLine: later, soon, leave now, started', () => {
  const e = ev('11:30', { place: 'Clínica Dental Sur' });
  const trip = { min: 25 };
  assert.deepEqual(travelLine(e, trip, at('08:00')), { text: '25 min en coche · sal a las 11:00', state: 'later' });
  assert.deepEqual(travelLine(e, trip, at('10:15')), { text: 'Sal a las 11:00 · 25 min en coche', state: 'soon' });
  assert.deepEqual(travelLine(e, trip, at('11:02')), { text: 'Sal ya · 25 min en coche', state: 'now' });
  assert.equal(travelLine(e, trip, at('11:30')), null);
  assert.deepEqual(travelLine(e, null, at('08:00')), { text: 'Clínica Dental Sur', state: 'place' });
  assert.equal(travelLine(ev('11:30'), null, at('08:00')), null);
});

test('whenLine says today, tomorrow or the weekday', () => {
  assert.equal(whenLine(ev('11:30'), at('08:00')), 'Hoy, 11:30');
  assert.equal(whenLine({ start: new Date('2026-12-04T09:05:00+01:00') }, at('20:00')), 'Mañana, 09:05');
  assert.equal(whenLine({ start: new Date('2026-12-05T18:00:00+01:00') }, at('20:00')), 'El sábado, 18:00');
});

test('agenda keeps the event place', () => {
  const [e] = parseAgenda({ eventos: [{ titulo: 'Dentista', inicio: '2026-12-03T10:30:00Z', fin: '2026-12-03T11:00:00Z', lugar: ' Av. del Puerto 1 ' }] });
  assert.equal(e.place, 'Av. del Puerto 1');
});

test('parseTasks reads both lists and ignores blanks; null for an old script', () => {
  const t = parseTasks({ listas: { compra: [{ id: 'a', titulo: 'Leche' }, { id: 'b', titulo: '  ' }], pared: [{ id: 'c', titulo: 'Fontanero' }] } });
  assert.deepEqual(t, { compra: [{ id: 'a', title: 'Leche' }], pared: [{ id: 'c', title: 'Fontanero' }] });
  assert.equal(parseTasks({ eventos: [] }), null);
  assert.deepEqual(parseTasks({ listas: {} }), { compra: [], pared: [] });
});

test('visibleItems shows what fits and counts the rest', () => {
  const items = [1, 2, 3, 4, 5].map((n) => ({ id: String(n), title: String(n) }));
  assert.equal(visibleItems(items, 3).shown.length, 3);
  assert.equal(visibleItems(items, 3).more, 2);
  assert.equal(visibleItems(items, 9).more, 0);
});

test('parsePlaying picks song, artists and a mid-size cover', () => {
  const p = parsePlaying({ is_playing: true, progress_ms: 30000, item: { name: 'Tema', duration_ms: 200000,
    artists: [{ name: 'A' }, { name: 'B' }], album: { images: [{ url: 'big', width: 640 }, { url: 'mid', width: 300 }, { url: 'small', width: 64 }] } } }, 1000);
  assert.deepEqual(p, { playing: true, title: 'Tema', artist: 'A, B', art: 'mid', progress: 30000, duration: 200000, at: 1000 });
  assert.equal(parsePlaying({ is_playing: false, item: null }), null);
});

test('the strip shows while playing and for 10 min after a pause', () => {
  const s = { playing: false, progress: 0, duration: 1, at: 0 };
  assert.equal(showStrip({ ...s, playing: true }, 0), true);
  assert.equal(showStrip(s, 5 * 60000, 0), true);
  assert.equal(showStrip(s, 11 * 60000, 0), false);
  assert.equal(showStrip(null), false);
});

test('progress moves on between polls while playing', () => {
  const s = { playing: true, progress: 50000, duration: 100000, at: 0 };
  assert.equal(progressAt(s, 10000), 0.6);
  assert.equal(progressAt({ ...s, playing: false }, 10000), 0.5);
  assert.equal(progressAt(s, 99999999), 1);
});

test('visibilityText: km when far, metres when close', async () => {
  const { visibilityText } = await import('../js/v2.js');
  assert.equal(visibilityText(24140), '24 km');
  assert.equal(visibilityText(3500), '3,5 km');
  assert.equal(visibilityText(2000), '2 km');
  assert.equal(visibilityText(780), '800 m');
  assert.equal(visibilityText(null), '');
});

test('sunsetFor carries the visibility at the sunset hour', async () => {
  const { sunsetFor } = await import('../js/extras.js');
  const day = new Date('2026-11-28T00:00:00+01:00');
  const sunset = new Date('2026-11-28T17:52:00+01:00');
  const f = { daily: [{ date: day, sunset }], hourly: [{ time: new Date('2026-11-28T17:00:00+01:00'), low: 5, mid: 10, high: 50, prob: 0, vis: 24140 }] };
  const s = sunsetFor(f, new Date('2026-11-28T09:40:00+01:00'));
  assert.equal(s.visibility, 24140);
  assert.ok(s.score >= 0 && s.score <= 4);
});

test('looksLikeAddress: numbers or street words mean an address', async () => {
  const { looksLikeAddress } = await import('../js/weather.js');
  assert.equal(looksLikeAddress('Calle Mayor 3, Valencia'), true);
  assert.equal(looksLikeAddress('calle mayor valencia'), true);
  assert.equal(looksLikeAddress('Avenida del Puerto'), true);
  assert.equal(looksLikeAddress('46010'), true);
  assert.equal(looksLikeAddress('Paterna'), false);
  assert.equal(looksLikeAddress('Callosa de Segura'), false); // a town that starts like "calle"
});

test('placeFromNominatim / placeFromPhoton: street and number, postcode and town', async () => {
  const { placeFromNominatim, placeFromPhoton } = await import('../js/weather.js');
  assert.deepEqual(placeFromNominatim({ lat: '39.47', lon: '-0.36', display_name: 'x',
    address: { road: 'Calle Mayor', house_number: '3', postcode: '46001', city: 'València', country: 'España' } }),
  { name: 'Calle Mayor, 3', region: '46001 València, España', lat: 39.47, lon: -0.36 });
  assert.deepEqual(placeFromPhoton({ geometry: { coordinates: [-0.36, 39.47] },
    properties: { street: 'Calle Mayor', housenumber: '3', postcode: '46001', city: 'València', country: 'España' } }),
  { name: 'Calle Mayor, 3', region: '46001 València, España', lat: 39.47, lon: -0.36 });
});

test('tasksDue: every 30 s on show, every 5 min at night or screen off', async () => {
  const { tasksDue } = await import('../js/v2.js');
  assert.equal(tasksDue(0, 1000), true);
  assert.equal(tasksDue(1000, 1000 + 20000), false);
  assert.equal(tasksDue(1000, 1000 + 30000), true);
  assert.equal(tasksDue(1000, 1000 + 60000, { dark: true }), false);
  assert.equal(tasksDue(1000, 1000 + 5 * 60000, { dark: true }), true);
  assert.equal(tasksDue(1000, 1000 + 2 * 60000, { hidden: true }), false);
});

test('afterOuting: the next timed event later today, only for today', async () => {
  const { afterOuting, dayWord } = await import('../js/travel.js');
  const now = new Date('2026-11-28T09:40:00+01:00');
  const at = (h, title, allDay = false) => ({ title, allDay, start: new Date(`2026-11-28T${h}:00+01:00`) });
  const dentist = at('10:30', 'Dentista'), call = at('15:00', 'Llamada'), padel = at('18:00', 'Pádel');
  const birthday = { title: 'Cumple', allDay: true, start: new Date('2026-11-28T00:00:00+01:00') };
  assert.equal(afterOuting([birthday, dentist, call, padel], dentist, now), call);
  assert.equal(afterOuting([dentist, padel], padel, now), null);
  const tomorrow = { title: 'Reunión', allDay: false, start: new Date('2026-11-29T09:00:00+01:00') };
  assert.equal(afterOuting([tomorrow, { ...tomorrow, start: new Date('2026-11-29T11:00:00+01:00') }], tomorrow, now), null);
  assert.equal(dayWord(dentist, now), 'Hoy');
  assert.equal(dayWord(tomorrow, now), 'Mañana');
});

test('boat card: tomorrow in large, today small, tomorrow\'s weather around the boat', async () => {
  const { boatCard } = await import('../js/cards.js');
  const now = new Date('2026-12-04T10:00:00+01:00');
  const wind = [], waves = [];
  for (let d = 0; d < 3; d++) for (let h = 0; h < 24; h++) {
    const time = new Date(`2026-12-0${4 + d}T${String(h).padStart(2, '0')}:00:00+01:00`);
    wind.push({ time, wind: 8, gust: d === 0 ? 22 : 12, dir: 90 });
    waves.push({ time, wave: d === 0 ? 0.9 : 0.4, sst: 18 });
  }
  const forecast = { daily: [{ date: new Date('2026-12-04T00:00:00+01:00'), code: 61 }, { date: new Date('2026-12-05T00:00:00+01:00'), code: 95 }] };
  const html = boatCard({ wind, waves }, { short: 'RCNV' }, now, [], forecast);
  assert.match(html, /Día de barco · mañana/);
  assert.match(html, /<p class="card-big"><i class="level verde"><\/i>Buen día para salir/); // tomorrow: 12 kn, 0.4 m
  assert.match(html, /Rachas de 12 nudos del E, olas de 0,4 m/);
  assert.match(html, /Agua a 18°/); // tomorrow's water
  assert.match(html, /card-days"><span><i class="level ambar"><\/i>Hoy<\/span><span><i class="level verde"><\/i>Mañana<\/span>/); // the traffic light
  assert.match(html, /card-today">Hoy: rachas 22&nbsp;kn · olas 0,9&nbsp;m · agua 18°/); // today, small, under it
  assert.match(html, /boat-art verde sky-storm/); // tomorrow's weather, not today's rain
  // after 19 h today is over: no small line, still tomorrow in large
  const late = boatCard({ wind, waves }, { short: 'RCNV' }, new Date('2026-12-04T20:30:00+01:00'), [], forecast);
  assert.doesNotMatch(late, /card-today/);
  assert.match(late, /Día de barco · mañana/);
});

test('airIsSerious: the air card only when something is really bad', async () => {
  const { airIsSerious } = await import('../js/extras.js');
  const now = new Date('2026-07-15T12:00:00+02:00');
  const fc = (uv) => ({ daily: [{ date: new Date('2026-07-15T00:00:00+02:00'), uvMax: uv }] });
  assert.equal(airIsSerious({ european_aqi: 35 }, fc(5), now), false); // moderate UV: no card
  assert.equal(airIsSerious({ european_aqi: 35 }, fc(6), now), true); // UV 6, high: the card
  assert.equal(airIsSerious({ european_aqi: 70 }, fc(5), now), false);
  assert.equal(airIsSerious({ european_aqi: 85 }, fc(5), now), true); // very poor air

  assert.equal(airIsSerious({ european_aqi: 30, grass_pollen: 120 }, fc(4), now), true); // very high pollen
  assert.equal(airIsSerious(null, null, now), false);
});

test('parseDetails: big cover, album and year, device, the playlist and what comes next', async () => {
  const { parseDetails } = await import('../js/spotify.js');
  const item = { name: 'Tema', artists: [{ name: 'A' }], album: { name: 'Disco', release_date: '2021-05-07', images: [{ url: 'big', width: 640 }, { url: 'small', width: 64 }] } };
  const d = parseDetails({ device: { name: 'Salón' }, context: { type: 'playlist', uri: 'spotify:playlist:x' }, item },
    { queue: [{ name: 'Otra', artists: [{ name: 'B' }, { name: 'C' }], album: { images: [{ url: 'q', width: 64 }] } }] }, 'Para la tarde');
  assert.deepEqual([d.artBig, d.album, d.year, d.device, d.from.name, d.next.length, d.next[0].artist, d.next[0].art],
    ['big', 'Disco', '2021', 'Salón', 'Para la tarde', 1, 'B, C', 'q']);
  assert.equal(parseDetails({ context: { type: 'album' }, item }, null).from.name, 'Disco'); // an album plays: its name
  assert.deepEqual(parseDetails(null, null).next, []);
});
