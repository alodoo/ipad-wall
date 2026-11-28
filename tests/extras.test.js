import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as Astronomy from '../js/vendor/astronomy.min.js';
import {
  sunsetScore, sunsetFor, boatLevel, boatDays, aqiLabel, uvLabel, uvWindow, pollenSummary,
  priceSeries, cheapestWindow, priceLevel, countdowns, planetsTonight, hourlyStrip, MARINAS,
} from '../js/extras.js';
import { normalizeForecast } from '../js/weather.js';

const at = (iso) => new Date(iso);
const unix = (d) => Math.floor(d.getTime() / 1000);

test('sunsetScore: high clouds over a clear horizon is the best case', () => {
  assert.equal(sunsetScore({ low: 5, mid: 20, high: 50, prob: 0 }).score, 4);
  assert.match(sunsetScore({ low: 5, mid: 20, high: 50, prob: 0 }).verdict, /espectacular/i);
});

test('sunsetScore: low cloud deck or rain kills it, clear sky is plain', () => {
  assert.equal(sunsetScore({ low: 85, mid: 40, high: 40, prob: 70 }).score, 0);
  assert.equal(sunsetScore({ low: 0, mid: 0, high: 0, prob: 0 }).score, 1);
  assert.ok(sunsetScore({ low: 0, mid: 0, high: 0, prob: 0 }).reason.length > 5);
});

function forecastWithClouds(now, { low = 0, mid = 0, high = 0 } = {}) {
  const h0 = new Date(now); h0.setMinutes(0, 0, 0);
  const d0 = new Date(now); d0.setHours(0, 0, 0, 0);
  const hT = Array.from({ length: 48 }, (_, i) => unix(new Date(h0.getTime() + i * 3600000)));
  const days = Array.from({ length: 3 }, (_, i) => new Date(d0.getTime() + i * 86400000));
  return normalizeForecast({
    current: { time: unix(now), temperature_2m: 15, apparent_temperature: 14, weather_code: 2, is_day: 1, precipitation: 0, wind_speed_10m: 5 },
    minutely_15: { time: [], precipitation: [] },
    hourly: {
      time: hT, temperature_2m: hT.map((_, i) => 15 - (i % 10)), weather_code: hT.map(() => 2),
      precipitation_probability: hT.map((_, i) => (i === 3 ? 40 : 0)), precipitation: hT.map(() => 0),
      is_day: hT.map((t) => { const hh = new Date(t * 1000).getHours(); return hh >= 8 && hh < 18 ? 1 : 0; }),
      cloud_cover_low: hT.map(() => low), cloud_cover_mid: hT.map(() => mid), cloud_cover_high: hT.map(() => high),
      uv_index: hT.map((t) => { const hh = new Date(t * 1000).getHours(); return hh >= 11 && hh <= 15 ? 4 : 1; }),
    },
    daily: {
      time: days.map(unix), weather_code: [2, 1, 3], temperature_2m_max: [18, 19, 17], temperature_2m_min: [9, 10, 8],
      precipitation_probability_max: [5, 0, 30], uv_index_max: [4, 5, 2],
      sunrise: days.map((d) => unix(new Date(d.getTime() + 8 * 3600000))),
      sunset: days.map((d) => unix(new Date(d.getTime() + 17.87 * 3600000))),
    },
  });
}

test('sunsetScore: an overcast sky above is not called clean', () => {
  const r = sunsetScore({ low: 0, mid: 10, high: 100, prob: 0 });
  assert.equal(r.score, 1);
  assert.doesNotMatch(r.verdict, /Limpio/);
  assert.match(r.reason, /cubierto/);
});

test('sunsetFor: today before sunset, tomorrow after it', () => {
  const f = forecastWithClouds(at('2026-11-28T15:00:00'), { high: 50, mid: 20 });
  const today = sunsetFor(f, at('2026-11-28T15:00:00'));
  assert.equal(today.tomorrow, false);
  assert.equal(today.score, 4);
  const later = sunsetFor(f, at('2026-11-28T19:00:00'));
  assert.equal(later.tomorrow, true);
});

test('hourlyStrip: starts with Ahora and slots the sunset in between hours', () => {
  const now = at('2026-11-28T15:20:00');
  const items = hourlyStrip(forecastWithClouds(now), now, 12);
  assert.equal(items[0].label, 'Ahora');
  assert.equal(items.length, 12);
  const i = items.findIndex((x) => x.kind === 'sun');
  assert.ok(i > 0, 'sunset present');
  assert.equal(items[i].label, '17:52');
  assert.equal(items[i - 1].label, '17');
  assert.equal(items[i + 1].label, '18');
  assert.equal(items.find((x) => x.label === '18').prob, 40);
});

test('boatLevel: thresholds in knots and metres', () => {
  assert.equal(boatLevel({ gust: 14, wave: 0.5 }), 'verde');
  assert.equal(boatLevel({ gust: 22, wave: 0.6 }), 'ambar');
  assert.equal(boatLevel({ gust: 12, wave: 1.4 }), 'ambar');
  assert.equal(boatLevel({ gust: 30, wave: 0.6 }), 'rojo');
  assert.equal(boatLevel({ gust: 12, wave: 2.2 }), 'rojo');
});

test('boatDays: daytime maxima per day', () => {
  const t0 = at('2026-11-28T00:00:00');
  const hours = Array.from({ length: 72 }, (_, i) => new Date(t0.getTime() + i * 3600000));
  const wind = hours.map((time, i) => ({ time, wind: 8, gust: i === 14 ? 24 : 12, dir: 90 }));
  const waves = hours.map((time) => ({ time, wave: 0.6 }));
  const days = boatDays(wind, waves, at('2026-11-28T09:00:00'));
  assert.equal(days.length, 3);
  assert.equal(days[0].level, 'ambar');
  assert.equal(days[0].gust, 24);
  assert.equal(days[1].level, 'verde');
  assert.equal(days[0].dir, 'E');
});

test('air, UV and pollen labels', () => {
  assert.equal(aqiLabel(15), 'Buena');
  assert.equal(aqiLabel(55), 'Moderada');
  assert.equal(uvLabel(2), 'Bajo');
  assert.equal(uvLabel(7), 'Alto');
  const f = forecastWithClouds(at('2026-11-28T09:00:00'));
  assert.equal(uvWindow(f.hourly, at('2026-11-28T09:00:00')), '11:00–16:00');
  assert.equal(uvLabel(Math.round(2.8)), 'Moderado');
  assert.equal(pollenSummary({ grass_pollen: 3, olive_pollen: 60 }).name, 'olivo');
  assert.equal(pollenSummary({ grass_pollen: 3, olive_pollen: 60 }).level, 'alto');
  assert.equal(pollenSummary({ grass_pollen: null, olive_pollen: null }), null);
});

test('prices: series, levels and the cheapest two-hour window still ahead', () => {
  const ree = { included: [{ type: 'PVPC', attributes: { values: Array.from({ length: 24 }, (_, h) => ({
    value: h >= 14 && h < 16 ? 80 : h >= 19 && h < 22 ? 250 : 150,
    datetime: `2026-11-28T${String(h).padStart(2, '0')}:00:00.000+01:00`,
  })) } }] };
  const s = priceSeries(ree);
  assert.equal(s.length, 24);
  assert.equal(s[0].value, 0.15);
  const w = cheapestWindow(s, at('2026-11-28T10:30:00+01:00'), 2);
  assert.equal(w.start.getHours(), 14);
  assert.equal(priceLevel(0.08, s), 'barata');
  assert.equal(priceLevel(0.25, s), 'cara');
  assert.equal(cheapestWindow(s, at('2026-11-28T23:30:00+01:00'), 2), null);
});

test('countdowns: upcoming only, soonest first, with friendly words', () => {
  const now = at('2026-11-28T12:00:00');
  const list = countdowns([
    { name: 'Vacaciones', date: '2026-12-20' }, { name: 'Pasado', date: '2026-11-01' },
    { name: 'Cena', date: '2026-11-29' }, { name: 'Hoy', date: '2026-11-28' },
  ], now);
  assert.deepEqual(list.map((x) => x.name), ['Hoy', 'Cena', 'Vacaciones']);
  assert.equal(list[0].text, 'Es hoy');
  assert.equal(list[1].text, 'Mañana');
  assert.equal(list[2].text, 'Faltan 22 días');
});

test('planetsTonight: returns visible planets with times and directions', () => {
  const list = planetsTonight(Astronomy, 39.50, -0.44, at('2026-11-28T15:00:00+01:00'));
  assert.ok(Array.isArray(list));
  for (const p of list) {
    assert.ok(['Mercurio', 'Venus', 'Marte', 'Júpiter', 'Saturno'].includes(p.name));
    assert.ok(p.from instanceof Date && p.to instanceof Date && p.to >= p.from);
    assert.match(p.dir, /^(N|NE|E|SE|S|SO|O|NO)$/);
    assert.equal(typeof p.open, 'boolean');
  }
  for (let i = 1; i < list.length; i++) assert.ok(list[i].from >= list[i - 1].from, 'earliest first');
  console.log('tonight:', list.map((p) => `${p.name} ${p.dir} ${p.from.toTimeString().slice(0, 5)}-${p.to.toTimeString().slice(0, 5)} west=${p.west}`).join(' | '));
});

test('marinas list starts with the Real Club Náutico de Valencia', () => {
  assert.equal(MARINAS[0].id, 'rcnv');
  assert.ok(MARINAS.every((m) => m.lat && m.lon && m.seaLat && m.seaLon));
});
