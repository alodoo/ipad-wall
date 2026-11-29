import { test } from 'node:test';
import assert from 'node:assert/strict';
import { adviceLine } from '../js/weather.js';
import { bestBoatWindow } from '../js/extras.js';
import { dawnFade, eveningDim } from '../js/time.js';
import { sceneFor, presetScene, twilightFor } from '../js/scene.js';
import { parseWarnings, warningText } from '../js/warnings.js';
import { parseAgenda, nightLine } from '../js/agenda.js';

const at = (iso) => new Date(iso);

function fc({ feelsMax = 18, feelsMin = 10, windMax = 15, max = 19, probAt = null } = {}) {
  const d0 = at('2026-11-29T00:00:00');
  const hourly = Array.from({ length: 48 }, (_, i) => {
    const time = new Date(d0.getTime() + i * 3600000);
    return { time, temp: 12 + (i % 24 > 12 ? 4 : 0), prob: probAt !== null && i === probAt ? 70 : 5, precip: 0 };
  });
  return { hourly, daily: [{ date: d0, max, feelsMax, feelsMin, windMax, code: 2 }] };
}

test('adviceLine: umbrella when rain is likely later today', () => {
  assert.equal(adviceLine(fc({ probAt: 17 }), at('2026-11-29T08:00:00')), 'Coge paraguas: puede llover hacia las 17:00.');
});

test('adviceLine: jacket, warm coat, heat and wind', () => {
  assert.equal(adviceLine(fc({ feelsMax: 13, max: 14 }), at('2026-11-29T08:00:00')), 'Ponte chaqueta: no pasará de 14°.');
  assert.equal(adviceLine(fc({ feelsMax: 7, max: 9 }), at('2026-11-29T08:00:00')), 'Abrígate bien: no pasará de 9°.');
  assert.equal(adviceLine(fc({ max: 33, feelsMax: 34 }), at('2026-11-29T08:00:00')), 'Hace calor: hasta 33°. Bebe agua.');
  assert.equal(adviceLine(fc({ windMax: 42 }), at('2026-11-29T08:00:00')), 'Lleva algo de abrigo: rachas de viento fuertes.');
});

test('adviceLine: umbrella and jacket together; nothing to say on a mild day or at night', () => {
  assert.equal(adviceLine(fc({ feelsMax: 13, max: 14, probAt: 18 }), at('2026-11-29T08:00:00')), 'Paraguas y chaqueta: lluvia hacia las 18:00 y no pasará de 14°.');
  assert.equal(adviceLine(fc(), at('2026-11-29T08:00:00')), '');
  assert.equal(adviceLine(fc({ probAt: 23 }), at('2026-11-29T22:30:00')), '');
});

test('adviceLine: no umbrella when the rain sentence already says it, the jacket stays', () => {
  assert.equal(adviceLine(fc({ probAt: 17 }), at('2026-11-29T08:00:00'), { ignoreRain: true }), '');
  assert.equal(adviceLine(fc({ feelsMax: 13, max: 14, probAt: 18 }), at('2026-11-29T08:00:00'), { ignoreRain: true }), 'Ponte chaqueta: no pasará de 14°.');
});

test('bestBoatWindow: longest calm stretch, whole day, or none', () => {
  const t0 = at('2026-11-29T00:00:00');
  const hours = Array.from({ length: 24 }, (_, i) => new Date(t0.getTime() + i * 3600000));
  const wind = hours.map((time, i) => ({ time, wind: 8, gust: i >= 15 ? 24 : 12, dir: 90 }));
  const waves = hours.map((time) => ({ time, wave: 0.4 }));
  assert.equal(bestBoatWindow(wind, waves, t0), 'Mejor de 9 a 15 h');
  const calm = hours.map((time) => ({ time, wind: 6, gust: 10, dir: 90 }));
  assert.equal(bestBoatWindow(calm, waves, t0), 'Bien todo el día');
  const rough = hours.map((time) => ({ time, wind: 25, gust: 35, dir: 90 }));
  assert.equal(bestBoatWindow(rough, waves, t0), null);
});

test('dawnFade: black at the end of the night, gone 20 minutes later', () => {
  assert.equal(dawnFade(at('2026-11-29T07:29:00'), '07:30', 20), 0);
  assert.equal(dawnFade(at('2026-11-29T07:30:00'), '07:30', 20), 1);
  assert.equal(dawnFade(at('2026-11-29T07:40:00'), '07:30', 20), 0.5);
  assert.equal(dawnFade(at('2026-11-29T07:50:00'), '07:30', 20), 0);
});

test('eveningDim: ramps up during the 90 minutes before night mode', () => {
  assert.equal(eveningDim(at('2026-11-29T21:59:00'), '23:30', 90, 0.4), 0);
  assert.equal(eveningDim(at('2026-11-29T22:45:00'), '23:30', 90, 0.4), 0.2);
  assert.equal(eveningDim(at('2026-11-29T23:29:00'), '23:30', 90, 0.4) > 0.39, true);
  assert.equal(eveningDim(at('2026-11-29T23:31:00'), '23:30', 90, 0.4), 0);
});

test('twilightFor: windows around sunset and sunrise', () => {
  const day = { sunrise: at('2026-11-29T08:02:00'), sunset: at('2026-11-29T17:52:00') };
  assert.equal(twilightFor(day, at('2026-11-29T17:00:00')).kind, 'sunset');
  assert.equal(twilightFor(day, at('2026-11-29T18:20:00')).kind, 'sunset');
  assert.equal(twilightFor(day, at('2026-11-29T18:40:00')), null);
  assert.equal(twilightFor(day, at('2026-11-29T07:40:00')).kind, 'sunrise');
  assert.equal(twilightFor(day, at('2026-11-29T12:00:00')), null);
});

test('sceneFor: clear or partly cloudy near sunset becomes "atardecer", cloudy or rain does not', () => {
  const tw = { kind: 'sunset', at: at('2026-11-29T17:52:00').getTime() };
  assert.equal(sceneFor(0, true, 0, 0, tw).name, 'atardecer');
  assert.equal(sceneFor(2, true, 0, 0, tw).name, 'atardecer');
  assert.ok(sceneFor(2, true, 0, 0, tw).clouds.count > sceneFor(0, true, 0, 0, tw).clouds.count);
  assert.equal(sceneFor(3, true, 0, 0, tw).name, 'nublado');
  assert.equal(sceneFor(63, true, 0.5, 0.5, tw).name, 'lluvia');
  assert.equal(sceneFor(1, true, 0, 0, { kind: 'sunrise', at: Date.now() }).name, 'amanecer');
  assert.equal(presetScene('atardecer', at('2026-11-29T12:10:00')).name, 'atardecer');
  assert.equal(presetScene('amanecer', at('2026-11-29T12:10:00')).name, 'amanecer');
});

const feed = {
  zona: 'Litoral norte de Valencia',
  avisos: [
    { evento: 'Aviso amarillo de vientos', nivel: '2; yellow; Moderate', tipo: '1; Wind', inicio: '2026-11-29T12:00:00+01:00', fin: '2026-11-29T21:00:00+01:00' },
    { evento: 'Aviso naranja de costeros', nivel: '3; orange; Severe', tipo: '7; coastalevent', inicio: '2026-11-30T06:00:00+01:00', fin: '2026-11-30T18:00:00+01:00' },
    { evento: 'Aviso verde', nivel: '1; green; Minor', tipo: '10; Rain', inicio: '2026-11-29T00:00:00+01:00', fin: '2026-11-30T00:00:00+01:00' },
    { evento: 'Pasado', nivel: '2; yellow; Moderate', tipo: '10; Rain', inicio: '2026-11-28T00:00:00+01:00', fin: '2026-11-28T12:00:00+01:00' },
  ],
};

test('parseWarnings: only yellow or worse, not finished, most severe first', () => {
  const w = parseWarnings(feed, at('2026-11-29T13:00:00+01:00'));
  assert.equal(w.length, 2);
  assert.equal(w[0].level, 'naranja');
  assert.equal(w[0].type, 'fenómenos costeros');
  assert.equal(w[0].coastal, true);
  assert.equal(w[1].type, 'viento');
  assert.deepEqual(parseWarnings(null, new Date()), []);
});

test('warningText: now vs later, plain Spanish', () => {
  const now = at('2026-11-29T13:00:00+01:00');
  const [orange, yellow] = parseWarnings(feed, now);
  assert.equal(warningText(yellow, now), 'Aviso amarillo por viento hasta las 21:00');
  assert.equal(warningText(orange, now), 'Aviso naranja por fenómenos costeros mañana de 06:00 a 18:00');
});

test('nightLine: shows the next event with day, time and title', () => {
  const ev = parseAgenda({ eventos: [
    { titulo: 'Reunión equipo', inicio: new Date('2026-12-01T09:00:00').toISOString(), fin: new Date('2026-12-01T10:00:00').toISOString(), todoElDia: false },
  ] });
  const l = nightLine({ daily: [] }, ev, at('2026-11-29T01:20:00'));
  assert.equal(l.event.title, 'Reunión equipo');
  assert.equal(l.event.when, 'el martes 1 de diciembre a las 09:00');
  const tomorrow = parseAgenda({ eventos: [
    { titulo: 'Dentista', inicio: new Date('2026-11-30T10:30:00').toISOString(), fin: new Date('2026-11-30T11:00:00').toISOString(), todoElDia: false },
  ] });
  assert.equal(nightLine({ daily: [] }, tomorrow, at('2026-11-29T23:40:00')).event.when, 'mañana a las 10:30');
  assert.equal(nightLine({ daily: [] }, tomorrow, at('2026-11-30T02:00:00')).event.when, 'hoy a las 10:30');
});
