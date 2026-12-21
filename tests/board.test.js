// The rules of Vistazo's board (js/board.js), its trips (js/travel.js) and the lights (js/lights.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { board, backdrop, inText, power, shortPlace, stretches, warnWhen } from '../js/board.js';
import { tripFor, WALK_MAX_MIN } from '../js/travel.js';
import { createLights, parseLights, shortNames } from '../js/lights.js';
import { keys, lights } from '../js/boarddraw.js';
import { geometry } from '../js/boardlayout.js';

const at = (day, h, m = 0) => new Date(2026, 11, day, h, m);
const ev = (title, start, end, more = {}) => ({ title, start, end, allDay: false, place: '', color: '#33b679', ...more });
const week = [ev('Pádel', at(21, 18), at(21, 19, 30), { place: 'Club de Pádel Valencia, Carrer del Riu, 12, Paterna' }), ev('Cena con amigos', at(21, 21), at(21, 23)),
  ev('Cumple Ana', at(22, 0), at(23, 0), { allDay: true, day: '2026-12-22' }), ev('Reunión', at(22, 9), at(22, 10))];
const hours = (codes, day = 21, from = 0) => codes.map((code, i) => ({ time: at(day, from + i), temp: 12 + (i % 5), code, prob: code >= 51 ? 80 : 0, precip: code >= 51 ? 1 : 0, isDay: true }));
const forecast = (t, codes = Array(24).fill(0), daily = 0) => ({ current: { temp: 15, feels: 15, code: codes[t.getHours()], isDay: true }, hourly: hours(codes, t.getDate()), minutely: [],
  daily: Array.from({ length: 7 }, (_, i) => { const d = at(t.getDate() + i, 0); return { date: d, code: daily, max: 17, min: 9, prob: 0, sunrise: at(d.getDate(), 8, 18), sunset: at(d.getDate(), 17, 41) }; }) });
const at0 = (t, more = {}) => board({ t, forecast: forecast(t), triedFetch: true, fetchedAt: t, calendar: 'ok', events: week, trip: null, lists: { compra: [], pared: [] }, song: null, warnings: [], prices: null, boat: null, air: null, lights: null, xmas: false, ...more });
const trip = (more = {}) => ({ start: at(21, 18), min: 12, mode: 'car', km: 4.8, free: 11, map: 'data:image/jpeg;base64,x', ...more });

test('inText and shortPlace', () => {
  assert.deepEqual([8, 60, 205].map((m) => inText(m * 60000)), ['en 8 min', 'en 1 h', 'en 3 h 25 min']);
  assert.equal(shortPlace('Club de Pádel Valencia, Carrer del Riu, 12, Paterna'), 'Club de Pádel Valencia');
  assert.equal(shortPlace('Calle Colón, 3, Valencia'), 'Calle Colón, 3');
});

test('the top: "Sal en…" only in the last hour, and the agenda does not repeat it', () => {
  const early = at0(at(21, 16, 20), { trip: trip() });
  assert.equal(early.hero, null);
  assert.equal(early.line.stops[0].leave, '17:43');
  assert.deepEqual(early.today.map((e) => e.title), ['Pádel', 'Cena con amigos']);
  const now = at0(at(21, 17, 35), { trip: trip() });
  assert.equal(now.hero.wait, 8);
  assert.equal(now.hero.arrive, '17:55');
  assert.equal(now.hero.map, true);
  assert.deepEqual(now.today.map((e) => e.title), ['Cena con amigos']);
  assert.ok(at0(at(21, 17, 50), { trip: trip() }).hero.wait <= 0);
});

test('traffic, from how long it takes against an empty road', () => {
  const say = (min) => at0(at(21, 17, 20), { trip: trip({ min, free: 10 }) }).hero.traffic;
  assert.deepEqual([11, 13, 16].map(say), ['fluido', 'denso', 'atasco']);
  assert.equal(at0(at(21, 17, 35), { trip: trip({ free: null }) }).hero.traffic, null);
});

test('walking: up to ten minutes on foot, no map and no traffic, but still when to leave', () => {
  assert.equal(WALK_MAX_MIN, 10);
  const e = week[0], j = (more) => ({ min: 3, km: 0.2, inicio: e.start.toISOString(), ...more });
  assert.equal(tripFor(e, j({ modo: 'pie' })).mode, 'walk');
  assert.equal(tripFor(e, j({})).mode, 'walk'); // the script as it was, by distance
  assert.equal(tripFor(e, j({ modo: 'coche', km: 4 })).mode, 'car');
  const h = at0(at(21, 17, 40), { trip: trip({ min: 3, mode: 'walk', free: null, map: null }) }).hero;
  assert.deepEqual([h.walk, h.wait, h.map, h.traffic], [true, 12, false, null]);
});

test('the day line: today while something is left, tomorrow from 19 h, otherwise none', () => {
  assert.equal(at0(at(21, 16)).line.name, 'Hoy');
  assert.equal(at0(at(21, 23, 30)).line.name, 'Mañana');
  assert.equal(at0(at(22, 12)).line, null); // nothing else that day, nor worth an empty line
  const stops = at0(at(21, 19)).line.stops;
  assert.ok(stops.every((s) => s.at >= 0 && s.at <= 1) && stops[0].at < stops[1].at);
});

test('warnings: yellow is a strip, orange takes the top, the coast\'s stays with the sea', () => {
  const w = (rank, level, more = {}) => ({ rank, level, type: 'viento', from: at(21, 18), to: at(22, 6), coastal: false, ...more });
  const yellow = at0(at(21, 12), { warnings: [w(2, 'amarillo')] });
  assert.equal(yellow.hero, null);
  assert.deepEqual([yellow.warn.level, yellow.warn.icon], ['amarillo', 'wind']);
  const orange = at0(at(21, 12), { warnings: [w(3, 'naranja')] });
  assert.equal(orange.hero.kind, 'warn');
  assert.equal(orange.warn, null);
  assert.equal(at0(at(21, 12), { warnings: [w(2, 'amarillo', { coastal: true })] }).warn, null);
  // leaving soon goes before the orange one, which then shows as the strip
  const both = at0(at(21, 17, 35), { trip: trip(), warnings: [w(3, 'naranja')] });
  assert.deepEqual([both.hero.kind, both.warn.level], ['leave', 'naranja']);
});

test('warnWhen', () => {
  const t = at(21, 12), say = (from, to) => warnWhen({ from, to }, t);
  assert.equal(say(at(21, 6), at(21, 20)), 'Hoy hasta las 20 h');
  assert.equal(say(at(22, 6), at(22, 12)), 'Mañana de 6 a 12 h');
  assert.equal(say(at(21, 18), at(22, 6)), 'Desde hoy a las 18 h');
  assert.equal(say(at(21, 6), at(22, 0)), 'Hoy hasta medianoche');
});

test('the rest of the day: at most three stretches, and one line when nothing changes', () => {
  const s = (str, from = 9) => stretches([...str].map((c, i) => ({ h: from + i, k: { s: 'sun', c: 'cloud', r: 'rain' }[c] })));
  assert.deepEqual(s('rrccccssss').map((x) => [x.k, x.from, x.n]), [['rain', 9, 2], ['cloud', 11, 4], ['sun', 15, 4]]);
  assert.deepEqual(s('ssscsss').map((x) => x.k), ['sun']); // one cloudy hour is not news
  assert.deepEqual(s('sssrsss').map((x) => x.k), ['sun', 'rain', 'sun']); // one wet hour is
  assert.ok(s('ssccrrccssrrss').length <= 3);
  const calm = at0(at(21, 10)).weather;
  assert.deepEqual([calm.segs, calm.rest], [null, 'Sol todo el día, máxima 16°']);
});

test('the sea: today\'s until noon, tomorrow\'s from then on', () => {
  const wind = Array.from({ length: 72 }, (_, i) => ({ time: at(21, i), speed: 10, gust: 14, dir: 90 })), waves = wind.map((x) => ({ time: x.time, wave: 0.4, sst: 15 }));
  const say = (t) => at0(t, { boat: { wind, waves } }).sea;
  assert.deepEqual([say(at(21, 0, 5)).when, say(at(21, 11, 59)).when, say(at(21, 12)).when], ['Hoy', 'Hoy', 'Mañana']);
  assert.ok(say(at(21, 9)).gust > 0 && say(at(21, 9)).wave > 0);
});

test('electricity: red, yellow and green, and one line about it', () => {
  const day = [98, 92, 88, 86, 87, 90, 97, 110, 152, 148, 205, 196, 188, 181, 124, 118, 117, 129, 218, 232, 236, 221, 158, 141].map((v) => v / 1000);
  const series = day.map((value, h) => ({ time: at(21, h), value }));
  const p = (h) => power(series, at(21, h, 20));
  assert.deepEqual([p(3).level, p(9).level, p(19).level], ['barata', 'media', 'cara']);
  assert.equal(p(16).note.text, 'Cara de 18 a 22 h');
  assert.equal(p(19).note.text, 'Cara hasta las 22 h');
  assert.equal(p(22).note.text, 'Lo barato ya pasó');
  assert.equal(power(series, at(23, 10)), null);
});

test('the colours behind follow the light and the weather', () => {
  const b = (h, sky) => backdrop(h, 8.3, 17.7, sky), main = (x) => (x.t >= 0.5 ? x.b : x.a);
  assert.deepEqual([2, 8.4, 13, 17.6, 22].map((h) => main(b(h))), ['noche', 'amanecer', 'sol', 'atardecer', 'noche']);
  assert.deepEqual(['rain', 'storm', 'cloud'].map((s) => main(b(13, s))), ['lluvia', 'tormenta', 'nublado']);
  assert.equal(b(23, 'rain').b, 'lluvia'); // a rainy night is a night with a touch of rain
  assert.ok(b(23, 'rain').t < 0.5);
  for (let h = 0; h < 24; h += 0.1) for (const s of [null, 'rain', 'storm', 'cloud']) { const x = b(h, s); assert.ok(x.t >= 0 && x.t <= 1, `${h} ${s}`); }
});

test('nothing to say, nothing shown', () => {
  const x = at0(at(21, 16), { events: [], lists: { compra: [], pared: [] } });
  assert.deepEqual([x.hero, x.line, x.lists, x.music, x.power, x.lights, x.warn], [null, null, null, null, null, null, null]);
});

test('lights: what the script says, and the key that changes', () => {
  assert.equal(parseLights({ error: 'sin-casa' }), null);
  assert.equal(parseLights({ eventos: [] }), null); // the script as it was
  const list = parseLights({ luces: Array.from({ length: 7 }, (_, i) => ({ id: `light.l${i}`, nombre: `L${i}`, on: i === 0 })) });
  assert.equal(list.length, 7); // as many as there are
  const key = (t, l = list, more = {}) => at0(t, { lights: { list: l, off: false }, ...more }).lights.action.label;
  assert.equal(key(at(21, 16)), 'Apagar luces');
  assert.equal(key(at(21, 16), list.map((l) => ({ ...l, on: false }))), 'Me voy');
  assert.equal(key(at(21, 22, 30)), 'Buenas noches');
  assert.equal(key(at(21, 17, 35), list, { trip: trip() }), 'Me voy');
});

test('names: short, and never two the same', () => {
  const n = (...l) => shortNames(l.map(([name, room]) => ({ name, room: room ?? null }))).map((x) => x.name);
  assert.deepEqual(n(['Luz cocina', 'Cocina'], ['Techo habitación', 'Habitación'], ['Luces de navidad', 'Salón'], ['Tele', 'Salón'], ['mesita']), ['Cocina', 'Techo', 'Navidad', 'Tele', 'Mesita']);
  assert.deepEqual(n(['luz 1', 'Dormitorio'], ['luz 2', 'Dormitorio'], ['Lámpara de la tele', 'Salón'], ['Luces de navidad', 'Balcón']), ['Dormitorio 1', 'Dormitorio 2', 'Lámpara de la tele', 'Navidad']);
  assert.deepEqual(n(['Lámpara salón', 'Salón'], ['Lámpara habitación', 'Habitación']), ['Lámpara salón', 'Lámpara habitación']);
  assert.deepEqual(n(['Luz', null], ['Luz del pasillo', null]), ['Luz', 'Pasillo']);
});

test('the TV and the plugs: the last key takes the TV when leaving or going to bed, never a plug', async () => {
  const luces = [['light.a', 'luz', true], ['media_player.t', 'tele', true], ['switch.r', 'enchufe', true]].map(([id, tipo, on]) => ({ id, nombre: id.slice(-1), tipo, on }));
  const x = at0(at(21, 22, 30), { lights: { list: parseLights({ luces }), off: false } }).lights;
  assert.deepEqual([x.name, x.lit, x.action.id], ['Casa', 1, 'casa']);
  assert.equal(at0(at(21, 16), { lights: { list: parseLights({ luces }), off: false } }).lights.action.id, 'todas');
  const on = async (id) => { const l = createLights({ scriptUrl: () => 'https://x/exec', fetchJson: async (u) => (u.includes('luces=') ? { luces } : { ok: true }) }); await l.refresh(); await l.tap(id); return l.data().list.filter((y) => y.on).map((y) => y.kind); };
  assert.deepEqual([await on('todas'), await on('casa')], [['tv', 'plug'], ['plug']]);
});

test('the round keys: as big as they fit, and what does not fit is counted', () => {
  const g = geometry(1920, 1080), pad = geometry(1080, 810);
  assert.deepEqual([keys(6, g, 508, 396).cols, keys(8, g, 508, 396).cols, keys(8, pad, 394, 300).cols], [3, 4, 4]);
  assert.equal(keys(30, g, 508, 220), null);
  const many = { lights: { list: Array.from({ length: 30 }, (_, i) => ({ id: `l${i}`, name: `L${i}`, kind: 'light', on: false })), lit: 0, name: 'Luces', action: { id: 'casa', label: 'Me voy', short: 'Me voy', icon: 'door-exit' } } };
  for (const h of [230, 300, 430]) { const html = lights(many, g, 508, h), shown = (html.match(/data-light="l/g) || []).length; assert.ok(html.includes(`y ${30 - shown} más`), `${h}: ${shown}`); }
});

test('a light shows at once, stays while Home Assistant catches up, and goes back if it says no', async () => {
  let now = 1e6, house = [{ id: 'light.a', nombre: 'Salón', on: false }], answer = { ok: true };
  const asked = [];
  const l = createLights({ scriptUrl: () => 'https://x/exec', clock: () => now, fetchJson: async (u) => { asked.push(u.split('?')[1]); return u.includes('luces=') ? { luces: house } : answer; } });
  assert.equal(l.data(), null);
  await l.refresh();
  const p = l.tap('light.a');
  assert.equal(l.data().list[0].on, true);
  await p;
  await l.refresh(); // the house still says off
  assert.equal(l.data().list[0].on, true);
  now += 9000;
  await l.refresh();
  assert.equal(l.data().list[0].on, false);
  answer = { error: 'sin-respuesta' };
  await l.tap('light.a');
  assert.equal(l.data().list[0].on, false);
  assert.deepEqual(asked, ['luces=1', 'luz=light.a&pon=on', 'luces=1', 'luces=1', 'luz=light.a&pon=on']);
  house = null; await l.refresh();
  assert.equal(l.data().off, true); // it knew them: the card stays and says so
});
