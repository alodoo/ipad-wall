// The action line of the test layout "Horizonte de lejos" (?layout=v4)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { actionFor, modeAt, rainBetween } from '../js/action.js';

const at = (h, m = 0, day = 9) => new Date(2026, 11, day, h, m);
const H = 3600000;

/** A dry, mild day; `wet` hours (of today) get 70 % rain. */
function forecast(t, { wet = [], tomorrowProb = 10, raining = false } = {}) {
  const day0 = new Date(t); day0.setHours(0, 0, 0, 0);
  const hourly = Array.from({ length: 48 }, (_, i) => {
    const time = new Date(day0.getTime() + i * H);
    const rain = i < 24 && wet.includes(i);
    return { time, temp: 18, prob: rain ? 70 : 5, precip: rain ? 0.6 : 0, code: rain ? 61 : 2, isDay: true };
  });
  const minutely = Array.from({ length: 12 }, (_, i) => ({ time: new Date(t.getTime() - 30 * 60000 + i * 15 * 60000), precip: raining ? 0.5 : 0 }));
  const daily = [0, 1, 2].map((d) => ({ date: new Date(day0.getTime() + d * 24 * H), max: 21, min: 12, feelsMax: 21, windMax: 10, prob: d === 1 ? tomorrowProb : 0 }));
  return { current: { code: raining ? 61 : 2, precip: raining ? 0.5 : 0, temp: 18 }, minutely, hourly, daily };
}
const prices = (t, cheap = [13, 14, 15]) => Array.from({ length: 24 }, (_, hh) => {
  const time = new Date(t); time.setHours(hh, 0, 0, 0);
  return { time, value: cheap.includes(hh) ? 0.09 : hh >= 19 && hh < 22 ? 0.24 : 0.15 };
});
const event = (start, mins, title) => ({ start, end: new Date(start.getTime() + mins * 60000), title, allDay: false });
const warning = (rank, from, to, coastal = false) => ({ rank, level: { 2: 'amarillo', 3: 'naranja', 4: 'rojo' }[rank], type: coastal ? 'fenómenos costeros' : 'viento', coastal, from, to });

test('morning until 12:59, then the afternoon', () => {
  assert.equal(modeAt(at(5)), 'manana');
  assert.equal(modeAt(at(12, 59)), 'manana');
  assert.equal(modeAt(at(13)), 'tarde');
  assert.equal(modeAt(at(2)), 'tarde');
});

test('leave soon: the time to leave, and the umbrella if it rains on the way', () => {
  const t = at(9, 48), ev = event(at(10, 30), 30, 'Dentista');
  const next = { ev, go: { state: 'soon', text: 'Sal a las 10:00 · 25 min en coche' } };
  assert.deepEqual(actionFor({ t, forecast: forecast(t), next }), { kind: 'go', tone: 'soon', icon: 'car', text: 'Sal a las 10:00 · 25 min en coche' });
  const wet = actionFor({ t, forecast: forecast(t, { wet: [10] }), next });
  assert.equal(wet.text, 'Sal a las 10:00 · coge paraguas');
  assert.equal(wet.icon, 'umbrella');
  const now = actionFor({ t, forecast: forecast(t), next: { ev, go: { state: 'now', text: 'Sal ya · 25 min en coche' } } });
  assert.equal(now.tone, 'now');
  assert.equal(now.text, 'Sal ya · 25 min en coche');
});

test('an orange or red warning comes first; a coastal one only when red', () => {
  const t = at(9, 48), ev = event(at(10, 30), 30, 'Dentista');
  const next = { ev, go: { state: 'soon', text: 'Sal a las 10:00 · 25 min en coche' } };
  const orange = actionFor({ t, forecast: forecast(t), next, warnings: [warning(3, at(8), at(20))] });
  assert.equal(orange.kind, 'warning');
  assert.equal(orange.tone, 'now');
  assert.match(orange.text, /^Aviso naranja por viento/);
  assert.equal(actionFor({ t, forecast: forecast(t), next, warnings: [warning(3, at(8), at(20), true)] }).kind, 'go');
  assert.equal(actionFor({ t, forecast: forecast(t), next, warnings: [warning(4, at(8), at(20), true)] }).kind, 'warning');
  // yellow goes after leaving
  assert.equal(actionFor({ t, forecast: forecast(t), next, warnings: [warning(2, at(8), at(20))] }).kind, 'go');
  assert.equal(actionFor({ t, forecast: forecast(t), warnings: [warning(2, at(8), at(20))] }).kind, 'warning');
});

test('rain now or within the hour', () => {
  const t = at(11, 5);
  const r = actionFor({ t, forecast: forecast(t, { raining: true }) });
  assert.equal(r.kind, 'rain');
  assert.match(r.text, /paraguas/);
});

test('mornings: the umbrella or the jacket for the day', () => {
  const t = at(11, 5);
  assert.equal(actionFor({ t, forecast: forecast(t, { wet: [14] }) }).text, 'Coge paraguas: puede llover hacia las 14:00');
  assert.equal(actionFor({ t, forecast: forecast(t) }), null); // a mild dry day: nothing to say
});

test('afternoons: cheap electricity now, later the cheapest hours ahead', () => {
  const t = at(14, 20);
  const now = actionFor({ t, forecast: forecast(t), prices: prices(t) });
  assert.deepEqual(now, { kind: 'power', tone: 'good', icon: 'bolt', text: 'Luz barata hasta las 16 h: pon la lavadora' });
  const t2 = at(11, 0); // morning: no electricity in the line
  assert.equal(actionFor({ t: t2, forecast: forecast(t2), prices: prices(t2) }), null);
  const t3 = at(20, 10);
  assert.equal(actionFor({ t: t3, forecast: forecast(t3), prices: prices(t3, [22, 23]) }).text, 'Lavadora y lavavajillas, mejor desde las 22 h');
});

test('evenings: a good sea tomorrow, tomorrow\'s rain, the shopping', () => {
  const t = at(19, 30);
  const sea = { which: 'Mañana', level: 'verde' };
  const friday = new Date(2027, 4, 14, 19, 30); // a Friday in May
  assert.equal(actionFor({ t: friday, forecast: forecast(friday), sea }).text, 'Mañana buen día para navegar');
  assert.equal(actionFor({ t: friday, forecast: forecast(friday), sea: { ...sea, level: 'ambar' } }), null);
  assert.equal(actionFor({ t, forecast: forecast(t), sea }), null); // a Wednesday in December: no sea
  assert.equal(actionFor({ t: new Date(2026, 11, 11, 19, 30), forecast: forecast(at(19, 30, 11)), sea }), null); // Friday, December
  const events = [event(at(9, 0, 10), 60, 'Reunión equipo')];
  assert.equal(actionFor({ t, forecast: forecast(t, { tomorrowProb: 80 }), events }).text, 'Mañana llueve: paraguas a mano para las 09:00');
  const lists = { compra: [{ title: 'Leche' }, { title: 'Pan' }, { title: 'Huevos' }], pared: [] };
  assert.equal(actionFor({ t: at(17), forecast: forecast(at(17)), lists }).text, 'Compra pendiente: leche, pan y 1 más');
  assert.equal(actionFor({ t: at(17), forecast: forecast(at(17)), lists: { compra: [{ title: 'Leche' }, { title: 'Pan' }] } }).text, 'Compra pendiente: leche y pan');
});

test('a reminder shows from 10 minutes before until 15 after', () => {
  const t = at(20, 55);
  const events = [event(at(21, 0), 15, 'Sacar la basura'), event(at(22, 0), 120, 'Película')];
  assert.deepEqual(actionFor({ t, forecast: forecast(t), events }), { kind: 'reminder', tone: 'soon', icon: 'bell', text: 'Sacar la basura' });
  assert.equal(actionFor({ t: at(21, 14), forecast: forecast(at(21, 14)), events }).text, 'Sacar la basura');
  assert.equal(actionFor({ t: at(20, 40), forecast: forecast(at(20, 40)), events }), null);
  assert.equal(actionFor({ t: at(21, 50), forecast: forecast(at(21, 50)), events }), null); // a long event is not a reminder
});

test('later today: when to leave, within 3 hours', () => {
  const t = at(15, 0), ev = event(at(17, 30), 90, 'Pádel');
  const next = { ev, go: { state: 'later', text: '25 min en coche · sal a las 17:00' } };
  assert.equal(actionFor({ t, forecast: forecast(t), next }).text, 'Pádel: sal a las 17:00');
  assert.equal(actionFor({ t, forecast: forecast(t, { wet: [18] }), next }).text, 'Pádel: sal a las 17:00 con paraguas');
});

test('rainBetween looks at whole hours', () => {
  const t = at(9, 48);
  assert.equal(rainBetween(forecast(t, { wet: [9] }), t, at(10, 30)), true); // the hour we are in counts
  assert.equal(rainBetween(forecast(t, { wet: [12] }), t, at(11)), false);
});
