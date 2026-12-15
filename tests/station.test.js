import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STATION, nearStation, parseStation, freshStation, withStation } from '../js/station.js';

const at = (h, m) => new Date(Date.UTC(2026, 11, 15, h, m));

test('the station speaks for Valencia, not for Madrid', () => {
  assert.equal(nearStation({ lat: 39.4699, lon: -0.3763 }), true);
  assert.equal(nearStation({ lat: 39.5, lon: -0.45 }), true); // Paterna
  assert.equal(nearStation({ lat: 40.4168, lon: -3.7038 }), false);
  assert.equal(nearStation(null), false);
  assert.equal(STATION.code, 'ESPVA4600000046021B');
});

test('the script answer: a temperature and when it was measured', () => {
  const s = parseStation({ temperatura: 13.6, medido: '2026-12-15T10:33:00.000Z', nombre: 'Valencia - Caravaca' });
  assert.equal(s.temp, 13.6);
  assert.equal(s.at.toISOString(), '2026-12-15T10:33:00.000Z');
  assert.equal(parseStation({ temperatura: null, medido: '2026-12-15T10:33:00Z' }), null);
  assert.equal(parseStation({ temperatura: 13.6, medido: null }), null);
  assert.equal(parseStation({ temperatura: 99, medido: '2026-12-15T10:33:00Z' }), null);
  assert.equal(parseStation({ error: 'meteoclimatic-500' }), null);
  assert.equal(parseStation({ eventos: [] }), null); // an old script answers with the agenda
});

test('fresh for 30 minutes', () => {
  const s = { temp: 13.6, at: at(10, 33) };
  assert.equal(freshStation(s, at(10, 50)), s);
  assert.equal(freshStation(s, at(11, 3)), s);
  assert.equal(freshStation(s, at(11, 4)), null);
  assert.equal(freshStation(s, at(10, 20)), null); // from the future
  assert.equal(freshStation(null, at(10, 50)), null);
});

test('the big temperature: measured while fresh, the model otherwise; feels-like moves with it', () => {
  const c = { temp: 12, feels: 10, code: 1 };
  withStation(c, { temp: 13.6, at: at(10, 33) }, at(10, 40));
  assert.deepEqual([c.temp, c.feels, c.measured], [14, 12, true]);
  withStation(c, { temp: 13.6, at: at(10, 33) }, at(11, 30)); // the station went quiet
  assert.deepEqual([c.temp, c.feels, c.measured], [12, 10, false]);
  withStation(c, null, at(11, 30));
  assert.deepEqual([c.temp, c.feels, c.measured], [12, 10, false]);
  const none = { temp: null, feels: null };
  withStation(none, { temp: 13.6, at: at(10, 33) }, at(10, 40));
  assert.equal(none.temp, null);
});
