// Helpers of the test layout "Vistazo" (?layout=v5)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { eventIcon, tint, dayLine, hourCols, actionEnd } from '../js/vistazo.js';

const at = (h, m = 0, day = 9) => new Date(2026, 11, day, h, m);
const ev = (start, mins, title, extra = {}) => ({ start, end: new Date(start.getTime() + mins * 60000), title, allDay: false, ...extra });

test('event icons from the title, accents and case aside', () => {
  assert.equal(eventIcon('Dentista'), 'dental');
  assert.equal(eventIcon('Natación niños'), 'swimming');
  assert.equal(eventIcon('Cena con Laura'), 'tools-kitchen-2');
  assert.equal(eventIcon('Pádel'), 'ball-tennis');
  assert.equal(eventIcon('Reunión equipo'), 'users');
  assert.equal(eventIcon('Llamada con Marta'), 'phone');
  assert.equal(eventIcon('Cumple Ana'), 'cake');
  assert.equal(eventIcon('Vuelo a Múnich'), 'plane');
  assert.equal(eventIcon('Regata RCNV'), 'sailboat');
  assert.equal(eventIcon('Comida con papá'), 'tools-kitchen-2');
  assert.equal(eventIcon('Recoger a Pedro'), null); // the circle shows "R"
  assert.equal(eventIcon('Centrar el cuadro'), null); // "tren" only as a word
});

test('tints: a pale fill and a dark ink of the same colour', () => {
  const c = tint('#E67C73');
  assert.equal(c.edge, 'rgb(230, 124, 115)');
  assert.match(c.fill, /^rgb\(25\d, 2[2-4]\d, 2[2-4]\d\)$/);
  assert.equal(c.ink, 'rgb(127, 68, 63)');
  assert.equal(tint(null).edge, 'rgb(128, 128, 128)');
});

test('the day line: today from 7 to 23, close events share a stop, "now" on the line', () => {
  const t = at(9, 48);
  const events = [ev(at(9, 30), 60, 'Dentista'), ev(at(10, 0), 30, 'Recoger receta'), ev(at(18), 60, 'Natación'), ev(at(21), 90, 'Cena'),
    { allDay: true, day: '2026-12-09', title: 'Cumple Ana', start: at(0), end: at(0, 0, 10) }];
  const d = dayLine(events, t);
  assert.equal(d.which, 'hoy');
  assert.equal(d.from.getHours(), 7);
  assert.equal(d.to.getHours(), 23);
  assert.equal(d.stops.length, 3);
  assert.deepEqual(d.stops[0].events.map((e) => e.title), ['Dentista', 'Recoger receta']);
  assert.equal(d.stops[0].past, false); // the dentist is still on
  assert.ok(Math.abs(d.now - (2.8 / 16)) < 0.001);
  assert.deepEqual(d.allDay.map((e) => e.title), ['Cumple Ana']);
});

test('the day line: an early start stretches it; after 19:00 with nothing left it shows tomorrow', () => {
  const early = dayLine([ev(at(6, 15), 60, 'Vuelo')], at(5));
  assert.equal(early.from.getHours(), 6);
  assert.equal(dayLine([ev(at(11), 60, 'Médico'), ev(at(9, 0, 10), 60, 'Reunión')], at(18, 30)).which, 'hoy'); // before 19:00: still today
  const late = dayLine([ev(at(11), 60, 'Médico'), ev(at(9, 0, 10), 60, 'Reunión')], at(19, 10));
  assert.equal(late.which, 'mañana');
  assert.equal(late.now, null);
  assert.deepEqual(late.stops.map((s) => s.events[0].title), ['Reunión']);
  assert.equal(dayLine([ev(at(20), 60, 'Pádel')], at(19, 30)).which, 'hoy'); // something still to come today
  assert.equal(dayLine([], at(12)).which, 'hoy'); // empty: still today before 17:00
});

test('the day line: sunrise and sunset of the day shown, an early sunrise stretches it', () => {
  const daily = [9, 10].map((d) => ({ date: at(0, 0, d), sunrise: at(8, 5, d), sunset: at(17, 52, d) }));
  const d = dayLine([], at(9, 48), 0.06, daily);
  assert.equal(d.sun.rise.time.getHours(), 8);
  assert.ok(Math.abs(d.sun.rise.at - (65 / 60) / 16) < 0.001);
  assert.ok(Math.abs(d.sun.set.at - (10 + 52 / 60) / 16) < 0.001);
  const summer = dayLine([], at(9, 48), 0.06, [{ date: at(0), sunrise: at(6, 38), sunset: at(21, 31) }]);
  assert.equal(summer.from.getHours(), 6);
  assert.equal(summer.to.getHours(), 23);
  const evening = dayLine([], at(20, 10), 0.06, daily); // the line is tomorrow's, and so is its sun
  assert.equal(evening.which, 'mañana');
  assert.equal(evening.sun.rise.time.getDate(), 10);
  assert.equal(dayLine([], at(9), 0.06, null).sun, null);
});

test('weather columns: now, then even hours at least 40 minutes away', () => {
  const t = at(9, 48);
  const hourly = Array.from({ length: 30 }, (_, i) => ({ time: at(i), temp: 10 + (i % 7), code: i === 14 ? 61 : 2, prob: i === 14 ? 70 : 5, isDay: i > 7 && i < 18 }));
  const f = { current: { temp: 16, code: 2, isDay: true, precip: 0 }, hourly };
  const cols = hourCols(f, t);
  assert.deepEqual(cols.map((c) => c.label), ['Ahora', '12', '14', '16', '18', '20', '22', '00']);
  assert.equal(cols[0].temp, 16);
  assert.equal(cols.find((c) => c.label === '14').wet, true);
  assert.equal(cols.find((c) => c.label === '12').wet, false);
  assert.deepEqual(hourCols(f, at(9, 10)).map((c) => c.label).slice(0, 3), ['Ahora', '10', '12']);
});

test('the picture at the right end of the action line', () => {
  assert.equal(actionEnd({ kind: 'power', text: 'Luz barata hasta las 16 h: pon la lavadora' }), 'wash-machine');
  assert.equal(actionEnd({ kind: 'go', icon: 'car', text: 'Sal a las 10:00' }, 'Dentista'), 'dental');
  assert.equal(actionEnd({ kind: 'go', icon: 'umbrella', text: 'Sal a las 10:00 · coge paraguas' }, 'Recoger a Pedro'), 'car');
  assert.equal(actionEnd({ kind: 'reminder', text: 'Sacar la basura' }), 'trash');
  assert.equal(actionEnd({ kind: 'reminder', text: 'Llamar a mamá' }), 'phone');
  assert.equal(actionEnd({ kind: 'reminder', text: 'Comprar el regalo' }), 'shopping-cart');
  assert.equal(actionEnd({ kind: 'warning', text: 'Aviso amarillo por viento hasta las 21:00' }), 'wind');
  assert.equal(actionEnd({ kind: 'warning', text: 'Aviso naranja por fenómenos costeros' }), 'ripple');
  assert.equal(actionEnd({ kind: 'sea', text: 'Mañana buen día para navegar' }), 'sailboat');
  assert.equal(actionEnd({ kind: 'rain', text: 'Lloverá en unos 20 min' }), null);
});

test('opened cards: an event in words, the agenda by days, electricity by day, the sea by hours', async () => {
  const { eventWhen, agendaDays, priceDays, seaHours, dayName, duration } = await import('../js/vistazo.js');
  const t = at(9, 48);
  const e = ev(at(10, 30), 90, 'Dentista');
  assert.deepEqual(eventWhen(e, t), { day: 'Hoy', time: '10:30 – 12:00 · 1 h 30 min', rel: 'Dentro de 42 min' });
  assert.equal(eventWhen(ev(at(9), 60, 'x'), t).rel, 'Ahora · termina en 12 min');
  assert.equal(eventWhen({ allDay: true, day: '2026-12-11', title: 'x', start: at(0, 0, 11) }, t).day, 'Viernes 11 de diciembre');
  assert.equal(dayName(at(12, 0, 10), t), 'Mañana');
  assert.equal(duration(45 * 60000), '45 min');
  const days = agendaDays([ev(at(8), 30, 'Pasado'), ev(at(18), 60, 'Pádel'), ev(at(9, 0, 10), 60, 'Reunión'), ev(at(9, 0, 20), 60, 'Lejos')], t);
  assert.deepEqual(days.map((d) => [d.label, d.events.map((x) => x.title)]), [['Hoy', ['Pádel']], ['Mañana', ['Reunión']]]);
  const series = [9, 10].flatMap((d) => Array.from({ length: 24 }, (_, h) => ({ time: at(h, 0, d), value: 0.1 + h / 100 })));
  const p = priceDays(series, t);
  assert.equal(p.today.length, 24); assert.equal(p.tomorrow.length, 24);
  assert.equal(priceDays(series.slice(0, 24), t).tomorrow, null);
  const boat = { wind: Array.from({ length: 24 }, (_, h) => ({ time: at(h, 0, 10), wind: 8.4, gust: 14.6, dir: 45 })), waves: [{ time: at(12, 0, 10), wave: 0.6, sst: 17 }] };
  const hours = seaHours(boat, at(12, 0, 10));
  assert.equal(hours.length, 11); assert.equal(hours[0].time.getHours(), 9);
  assert.deepEqual([hours[3].wind, hours[3].gust, hours[3].wave, hours[3].sst], [8, 15, 0.6, 17]);
});

test('electricity as a moving window: now in the middle, across midnight', async () => {
  const { priceWindow } = await import('../js/vistazo.js');
  const day = (d, f) => Array.from({ length: 24 }, (_, h) => ({ time: at(h, 0, d), value: f(h) }));
  const today = day(9, (h) => (h >= 13 && h < 16 ? 0.09 : h >= 19 && h < 22 ? 0.24 : 0.15));
  const tomorrow = day(10, (h) => (h >= 2 && h < 5 ? 0.06 : 0.14));
  // 23:13 with tomorrow's prices: 12:00 → 11:00 tomorrow, now in the middle (12th bar), midnight marked
  let w = priceWindow([...today, ...tomorrow], at(23, 13));
  assert.equal(w.bars.length, 24);
  assert.equal(w.bars[0].time.getHours(), 12);
  assert.equal(w.bars[11].cur, true); assert.equal(w.bars[11].time.getHours(), 23);
  assert.equal(w.bars[23].time.getHours(), 11);
  assert.equal(w.bars.filter((b) => b.midnight).length, 1);
  assert.equal(w.cur.value, 0.15);
  assert.equal(w.cheap.start.getHours(), 2); // tomorrow at 2
  assert.equal(w.bars.filter((b) => b.past).length, 11);
  // 14:20 without tomorrow's prices yet: the last two hours (after midnight) have none
  w = priceWindow(today, at(14, 20));
  assert.equal(w.bars[11].time.getHours(), 14);
  assert.deepEqual(w.bars.filter((b) => b.value == null).map((b) => b.time.getHours()), [0, 1, 2]);
  assert.equal(w.cheap.start.getHours(), 14);
});
