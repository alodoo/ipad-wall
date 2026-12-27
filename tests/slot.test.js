// The free top of Vistazo's board: what takes it, in which order (js/board.js, js/feasts.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { board, bestOut } from '../js/board.js';
import { feast, feastArt, easter } from '../js/feasts.js';

const D = (mo, d, h = 0, mi = 0, y = 2027) => new Date(y, mo - 1, d, h, mi);
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const timed = (title, start, mins = 60, more = {}) => ({ title, start, end: new Date(+start + mins * 60000), allDay: false, day: ymd(start), place: '', color: '#33b679', calendar: 'Alex', ...more });
const day = (title, start, n = 1, more = {}) => ({ title, start, end: new Date(start.getFullYear(), start.getMonth(), start.getDate() + n), allDay: true, day: ymd(start), place: '', color: '#33b679', calendar: 'Alex', ...more });
const sky = (t, { wet = [], code = 0 } = {}) => ({ current: { temp: 15, feels: 15, code, isDay: true }, minutely: [],
  hourly: Array.from({ length: 48 }, (_, i) => ({ time: new Date(t.getFullYear(), t.getMonth(), t.getDate(), i), temp: 18 - Math.abs((i % 24) - 14), code, prob: wet.includes(i) ? 80 : 0, precip: 0, isDay: true })),
  daily: Array.from({ length: 7 }, (_, i) => { const d = (h, m) => new Date(t.getFullYear(), t.getMonth(), t.getDate() + i, h, m); return { date: d(0, 0), code, max: 18, min: 9, prob: 0, sunrise: d(8, 18), sunset: d(17, 41) }; }) });
const at = (t, events = [], more = {}) => board({ t, forecast: sky(t), triedFetch: true, fetchedAt: t, calendar: 'ok', events, trip: null, lists: null, song: null, warnings: [], prices: null, boat: null, air: null, lights: null, xmas: t.getMonth() === 11 && t.getDate() > 5 || (t.getMonth() === 0 && t.getDate() < 7), ...more });

test('the order: something with an hour, all day, a known day, what comes next, the sun', () => {
  const t = D(12, 27, 16, 40, 2026), cake = day('Cumple Ana', D(12, 27, 0, 0, 2026)), work = timed('Reunión', D(12, 28, 18, 30, 2026));
  const x = at(t, [timed('Pádel', D(12, 27, 18, 0, 2026)), cake, work]);
  assert.deepEqual([x.slot, x.line.name], [null, 'Hoy']);
  assert.ok(x.pills.some((p) => p.text === 'Cumple Ana'));
  const c = at(t, [cake, work]);
  assert.deepEqual([c.slot.kind, c.slot.art, c.slot.sub[0]], ['allday', 'cake', 'Hoy, todo el día']);
  assert.ok(!c.pills.some((p) => p.text === 'Cumple Ana')); // said once
  const f = at(t, [work]);
  assert.deepEqual([f.slot.title, f.slot.tag, f.slot.sub[0]], ['Nochevieja', 'en 4 días', 'Jueves 31 de diciembre']);
  assert.equal(f.pills.length, 0);
  const two = at(D(1, 17, 12), [timed('Pádel', D(1, 19, 18)), timed('Reunión', D(1, 20, 18))]), n = two.slot;
  assert.deepEqual(two.groups.map((g) => g.list.map((e) => e.title)), [['Reunión']]); // the agenda does not repeat it
  assert.deepEqual([n.kind, n.title, n.sub[0]], ['next', 'Pádel', 'El martes a las 18:00']);
  assert.equal(at(D(1, 17, 12)).slot.kind, 'sun');
});

test('from 19 h: tomorrow\'s line, unless today is a special day', () => {
  const work = timed('Reunión', D(12, 28, 18, 30, 2026)), t = D(12, 27, 20, 0, 2026);
  assert.deepEqual([at(t, [work]).line.name, at(t, [work]).slot], ['Mañana', null]);
  const c = at(t, [day('Cumple Ana', D(12, 27, 0, 0, 2026)), work]);
  assert.deepEqual([c.line, c.slot.title], [null, 'Cumple Ana']);
});

test('all day for several days: also on the ones after the first', () => {
  const trip = day('Viaje a Roma', D(1, 15), 5);
  assert.equal(at(D(1, 17, 12), [trip]).slot.sub[0], 'Hoy y hasta el martes');
  assert.equal(at(D(1, 19, 12), [trip]).slot.sub[0], 'Hoy, todo el día');
  assert.notEqual(at(D(1, 20, 12), [trip]).slot.kind, 'allday');
});

test('Google\'s holidays do not count as his events, nor does a warning leave room', () => {
  const g = (n, d) => day(n, d, 1, { calendar: 'Festivos en España' });
  assert.equal(at(D(1, 26, 12), [g('Santa Cosa', D(1, 26)), g('Otra', D(1, 27))]).slot.kind, 'sun');
  const w = { rank: 3, level: 'naranja', type: 'viento', from: D(1, 17, 10), to: D(1, 17, 20), coastal: false };
  assert.deepEqual([at(D(1, 17, 12), [], { warnings: [w] }).slot, at(D(1, 17, 12), [], { calendar: 'loading' }).slot], [null, null]);
});

test('Nochevieja: the day itself, with the campanadas', () => {
  const s = at(D(12, 31, 17, 0, 2026)).slot;
  assert.deepEqual([s.title, s.art, s.tag, s.sub[0]], ['Nochevieja', 'clock', null, 'Hoy, campanadas en 7 h']);
  assert.equal(at(D(12, 31, 17, 0, 2026), [timed('Cena', D(12, 31, 21, 0, 2026))]).line.marks.at(-1).text, 'Campanadas');
  assert.equal(at(D(1, 1, 0, 10)).slot.title, 'Año Nuevo');
});

test('the days: Easter, the first Sunday of May, across the year, and no Christmas countdown when it is off', () => {
  assert.deepEqual([2026, 2027, 2028].map((y) => ymd(easter(y))), ['2026-04-05', '2027-03-28', '2028-04-16']);
  const say = (d, o) => { const f = feast(d, o); return f && `${f.name} ${f.days}`; };
  assert.deepEqual([say(D(5, 2, 9)), say(D(4, 5, 9)), say(D(3, 16, 9)), say(D(6, 23, 23))], ['Día de la Madre 0', 'San Vicente Ferrer 0', 'Fallas, San José 3', 'Noche de San Juan 0']);
  assert.deepEqual([say(D(12, 28, 9)), say(D(12, 28, 9), { count: false }), say(D(12, 31, 9), { count: false }), say(D(1, 6, 9)), say(D(7, 20, 9))], ['Nochevieja 3', null, 'Nochevieja 0', 'Reyes 0', null]);
  for (let i = 0; i < 400; i++) { const f = feast(D(1, 1 + i, 12)); if (f) assert.ok(feastArt(f.art).length > 200 && f.days >= 0, f.name); }
});

test('the sun: the best dry hours, how much light is left, and tomorrow once it has set', () => {
  const t = D(1, 17, 10, 30);
  assert.deepEqual(bestOut(sky(t), t, 10.5, 17.7), { from: 13, to: 15, temp: 18, sky: 'sol' });
  assert.equal(bestOut(sky(t, { wet: [13, 14] }), t, 10.5, 17.7).from, 15);
  assert.equal(bestOut(sky(t, { code: 61 }), t, 10.5, 17.7), null);
  assert.equal(at(t).slot.title, 'Mejor rato para salir: de 13 a 15 h');
  assert.equal(at(D(1, 17, 14, 10)).slot.title, 'Mejor rato para salir: hasta las 16 h');
  const end = at(D(1, 17, 17, 1)).slot;
  assert.deepEqual([end.title, end.sub], ['Puesta de sol, 17:41', ['Quedan 40 min de luz']]);
  assert.match(at(D(1, 17, 21)).slot.title, /salir mañana: de 13 a 15 h/);
  assert.equal(at(t, [], { forecast: null }).slot, null);
});
