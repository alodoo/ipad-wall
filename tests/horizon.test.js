import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sunAltitude, moonAltitude, horizonWindow, crossings, skyMood, weekRow, airLine } from '../js/horizon.js';

const VLC = [39.47, -0.376];

test('sun: low at a December noon in Valencia, high in June, under the horizon at night', () => {
  const dec = sunAltitude(new Date('2026-12-07T12:55:00+01:00'), ...VLC);
  const jun = sunAltitude(new Date('2026-06-21T14:00:00+02:00'), ...VLC);
  const night = sunAltitude(new Date('2026-12-07T23:00:00+01:00'), ...VLC);
  assert.ok(dec > 25 && dec < 29, dec);
  assert.ok(jun > 72 && jun < 75, jun);
  assert.ok(night < -40, night);
});

test('sunrise and sunset found where the sun crosses the horizon', () => {
  const from = new Date('2026-12-07T06:00:00+01:00'), to = new Date('2026-12-07T21:00:00+01:00');
  const c = crossings((t) => sunAltitude(t, ...VLC), from, to);
  assert.equal(c.length, 2);
  assert.ok(c[0].rising && !c[1].rising);
  const hm = (d) => d.getHours() + d.getMinutes() / 60;
  // the sun's centre on the geometric horizon: a few minutes after the official sunrise (08:06) and before the sunset (17:41)
  assert.ok(Math.abs(hm(c[0].time) - (8 + 10 / 60)) < 0.15, c[0].time.toString());
  assert.ok(Math.abs(hm(c[1].time) - (17 + 36 / 60)) < 0.15, c[1].time.toString());
});

test('moon: rises and sets about once a day, never beyond ±90°', () => {
  const from = new Date('2026-12-07T00:00:00+01:00'), to = new Date('2026-12-08T00:50:00+01:00');
  const c = crossings((t) => moonAltitude(t, ...VLC), from, to);
  assert.ok(c.length >= 1 && c.length <= 3, String(c.length));
  for (let h = 0; h < 24; h++) { const a = moonAltitude(new Date(from.getTime() + h * 3600000), ...VLC); assert.ok(a >= -90 && a <= 90); }
});

test('horizonWindow: from two hours ago, fifteen hours long', () => {
  const w = horizonWindow(new Date('2026-12-07T10:15:00+01:00'));
  assert.equal(w.from.toISOString(), new Date('2026-12-07T08:15:00+01:00').toISOString());
  assert.equal(w.to.getTime() - w.from.getTime(), 15 * 3600000);
});

test('skyMood: weather from the code, light from the sun', () => {
  assert.deepEqual(skyMood(0, 25, true), { weather: 'clear', light: 'day' });
  assert.deepEqual(skyMood(63, 2, false), { weather: 'rain', light: 'dusk' });
  assert.deepEqual(skyMood(2, -20, false), { weather: 'partly', light: 'night' });
  assert.deepEqual(skyMood(45, 3, true), { weather: 'fog', light: 'dawn' });
});

test('weekRow: today first, rain shown from 30 %', () => {
  const d = (s) => new Date(`${s}T00:00:00+01:00`);
  const f = { daily: [{ date: d('2026-12-06'), code: 0, max: 1, min: 0, prob: 0 }, { date: d('2026-12-07'), code: 2, max: 16, min: 9, prob: 20 },
    { date: d('2026-12-08'), code: 63, max: 15, min: 11, prob: 80 }] };
  const w = weekRow(f, new Date('2026-12-07T10:00:00+01:00'));
  assert.deepEqual(w, [{ label: 'Hoy', kind: 'partly', max: 16, min: 9, prob: null }, { label: 'Mar', kind: 'rain', max: 15, min: 11, prob: 80 }]);
});

test('airLine: only serious air, UV 6+ or lots of pollen', () => {
  const now = new Date('2026-07-07T10:00:00+02:00');
  const day = (uvMax) => ({ daily: [{ date: new Date('2026-07-07T00:00:00+02:00'), uvMax }], hourly: [] });
  assert.equal(airLine({ european_aqi: 30 }, day(5), now), null);
  assert.equal(airLine({ european_aqi: 95 }, day(2), now), 'Calidad del aire muy mala hoy');
  assert.equal(airLine({ european_aqi: 30 }, day(7.4), now), 'UV 7 hoy: ponte crema');
  assert.match(airLine({ european_aqi: 20, grass_pollen: 140 }, day(3), now) ?? '', /^Mucho polen de /);
});
