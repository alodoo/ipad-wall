import { test } from 'node:test';
import assert from 'node:assert/strict';

import { moonPhase } from '../js/moon.js';
import { isNight, fmtTime, fmtDate, shouldReload } from '../js/time.js';
import { skyColors, sunProgress } from '../js/sky.js';
import { weatherText, rainOutlook, normalizeForecast, staleNote, buildUrl } from '../js/weather.js';
import { sceneFor, presetScene } from '../js/scene.js';

const at = (iso) => new Date(iso);
const unix = (d) => Math.floor(d.getTime() / 1000);

test('scene: clear day is sun, clear night is stars', () => {
  assert.equal(sceneFor(0, true).name, 'sol');
  assert.equal(sceneFor(0, true).sun, true);
  assert.equal(sceneFor(0, false).name, 'estrellas');
  assert.equal(sceneFor(0, false).sun, false);
});

test('scene: partly cloudy is sun with clouds, overcast hides the sun', () => {
  const partly = sceneFor(2, true);
  assert.equal(partly.name, 'sol-nubes');
  assert.equal(partly.sun, true);
  assert.ok(partly.clouds.count >= 4);
  const over = sceneFor(3, true);
  assert.equal(over.name, 'nublado');
  assert.equal(over.sun, false);
  assert.ok(over.clouds.count > partly.clouds.count);
  assert.ok(over.tint.a > partly.tint.a);
});

test('scene: rain intensity follows the code and rain has a cloud deck', () => {
  assert.equal(sceneFor(61, true).rain, 1);
  assert.equal(sceneFor(63, true).rain, 2);
  assert.equal(sceneFor(82, true).rain, 3);
  assert.equal(sceneFor(63, true).name, 'lluvia');
  assert.equal(sceneFor(63, true).clouds.deck, true);
});

test('scene: storm with rain vs dry electric storm', () => {
  const storm = sceneFor(95, true, null);
  assert.equal(storm.name, 'tormenta');
  assert.equal(storm.rain, 3);
  assert.equal(storm.bolts, 'some');
  const dry = sceneFor(95, true, 0, 0);
  assert.equal(dry.name, 'tormenta-electrica');
  assert.equal(dry.rain, 0);
  assert.equal(dry.bolts, 'many');
  assert.equal(sceneFor(95, true, 0, 0.6).name, 'tormenta');
});

test('scene: snow and fog are their own scenes; night is flagged', () => {
  assert.equal(sceneFor(73, true).name, 'nieve');
  assert.equal(sceneFor(45, true).name, 'niebla');
  assert.equal(sceneFor(3, false).night, true);
});

test('scene: measured rain overrides a dry code; unknown codes are calm', () => {
  assert.equal(sceneFor(2, true, 0.4).rain, 1);
  assert.equal(sceneFor(1234, true).name, 'nublado');
  assert.equal(sceneFor(undefined, true).name, 'nada');
});

test('presetScene: every option in settings maps to a scene', () => {
  for (const name of ['sol', 'sol-nubes', 'nublado', 'lluvia', 'tormenta', 'tormenta-electrica', 'nieve', 'niebla', 'estrellas']) {
    assert.equal(presetScene(name).name, name, name);
  }
  assert.equal(presetScene('off').name, 'nada');
  assert.equal(presetScene('nubes').name, 'nublado');
});

test('moon: reference new moon has age ~0', () => {
  const m = moonPhase(at('2000-01-06T18:14:00Z'));
  assert.ok(m.age < 0.1 || m.age > 29.4, `age ${m.age}`);
  assert.equal(m.name, 'Luna nueva');
});

test('moon: full moon of 25 Jan 2024', () => {
  const m = moonPhase(at('2024-01-25T17:54:00Z'));
  assert.ok(m.illumination > 0.98, `illum ${m.illumination}`);
  assert.equal(m.name, 'Luna llena');
});

test('isNight: window across midnight', () => {
  assert.equal(isNight(at('2026-11-28T23:45:00'), '23:30', '07:30'), true);
  assert.equal(isNight(at('2026-11-29T03:00:00'), '23:30', '07:30'), true);
  assert.equal(isNight(at('2026-11-29T07:30:00'), '23:30', '07:30'), false);
  assert.equal(isNight(at('2026-11-28T20:00:00'), '23:30', '07:30'), false);
});

test('isNight: window inside one day, and empty window', () => {
  assert.equal(isNight(at('2026-11-28T14:00:00'), '13:00', '15:00'), true);
  assert.equal(isNight(at('2026-11-28T16:00:00'), '13:00', '15:00'), false);
  assert.equal(isNight(at('2026-11-28T16:00:00'), '16:00', '16:00'), false);
});

test('fmtTime and fmtDate', () => {
  assert.equal(fmtTime(at('2026-11-28T07:05:00')), '07:05');
  assert.equal(fmtDate(at('2026-11-28T12:00:00')), 'Sábado, 28 de noviembre');
});

test('sky: noon and midnight differ, colours are hex', () => {
  const sr = at('2026-11-28T08:00:00'), ss = at('2026-11-28T17:50:00');
  const noon = skyColors(at('2026-11-28T13:00:00'), sr, ss);
  const night = skyColors(at('2026-11-28T23:59:00'), sr, ss);
  assert.match(noon.top, /^#[0-9a-f]{6}$/);
  assert.notEqual(noon.top, night.top);
});

test('sky: missing sunrise does not crash and sun progress is null', () => {
  const c = skyColors(at('2026-11-28T13:00:00'), null, null);
  assert.match(c.bottom, /^#[0-9a-f]{6}$/);
  assert.equal(sunProgress(at('2026-11-28T13:00:00'), null, at('2026-11-28T17:50:00')), null);
  const p = sunProgress(at('2026-11-28T12:55:00'), at('2026-11-28T08:00:00'), at('2026-11-28T17:50:00'));
  assert.ok(p > 0.49 && p < 0.51);
});

test('weatherText covers known codes and falls back', () => {
  assert.equal(weatherText(0), 'Despejado');
  assert.equal(weatherText(63), 'Lluvia');
  assert.equal(weatherText(95), 'Tormenta');
  assert.equal(weatherText(1234), 'Tiempo variable');
});

function forecastAround(now, { currentPrecip = 0, rainInMin = null, hourlyProbAtH = null } = {}) {
  const base = new Date(now); base.setMinutes(Math.floor(base.getMinutes() / 15) * 15, 0, 0);
  const mTimes = [], mPrec = [];
  for (let i = -2; i < 12; i++) {
    const t = new Date(base.getTime() + i * 15 * 60000);
    mTimes.push(unix(t));
    const minsAhead = (t - now) / 60000;
    mPrec.push(rainInMin !== null && minsAhead >= rainInMin - 7 && minsAhead < rainInMin + 8 ? 0.6 : 0);
  }
  const hStart = new Date(now); hStart.setMinutes(0, 0, 0);
  const hTimes = [], hProb = [], hPrec = [], hTemp = [], hCode = [];
  for (let i = 0; i < 24; i++) {
    hTimes.push(unix(new Date(hStart.getTime() + i * 3600000)));
    hProb.push(hourlyProbAtH !== null && i === hourlyProbAtH ? 70 : 5);
    hPrec.push(0); hTemp.push(15); hCode.push(2);
  }
  const d0 = new Date(now); d0.setHours(0, 0, 0, 0);
  const dTimes = [], sr = [], ss = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(d0.getTime() + i * 86400000);
    dTimes.push(unix(d));
    sr.push(unix(new Date(d.getTime() + 8 * 3600000)));
    ss.push(unix(new Date(d.getTime() + 17.8 * 3600000)));
  }
  return normalizeForecast({
    current: { time: unix(now), temperature_2m: 14.4, apparent_temperature: 12.9, weather_code: 2, is_day: 1, precipitation: currentPrecip, wind_speed_10m: 9 },
    minutely_15: { time: mTimes, precipitation: mPrec },
    hourly: { time: hTimes, temperature_2m: hTemp, weather_code: hCode, precipitation_probability: hProb, precipitation: hPrec },
    daily: { time: dTimes, weather_code: Array(7).fill(1), temperature_2m_max: Array(7).fill(18), temperature_2m_min: Array(7).fill(9), precipitation_probability_max: Array(7).fill(10), sunrise: sr, sunset: ss },
  });
}

test('rainOutlook: raining now', () => {
  const now = at('2026-11-28T18:07:00');
  assert.match(rainOutlook(forecastAround(now, { currentPrecip: 0.4 }), now), /lloviendo/);
});

test('rainOutlook: rain code without measured rain does not promise when it stops', () => {
  const now = at('2026-11-28T18:07:00');
  const f = forecastAround(now);
  f.current.code = 63;
  assert.equal(rainOutlook(f, now), 'Está lloviendo ahora.');
});

test('rainOutlook: rain starting in ~30 min', () => {
  const now = at('2026-11-28T18:07:00');
  assert.match(rainOutlook(forecastAround(now, { rainInMin: 30 }), now), /en unos \d+ min/);
});

test('rainOutlook: likely rain later from hourly', () => {
  const now = at('2026-11-28T18:07:00');
  assert.match(rainOutlook(forecastAround(now, { hourlyProbAtH: 3 }), now), /hacia las 21:00/);
});

test('rainOutlook: dry', () => {
  const now = at('2026-11-28T18:07:00');
  assert.equal(rainOutlook(forecastAround(now), now), 'No se espera lluvia en las próximas horas.');
});

test('normalizeForecast: rounded temps and dated days', () => {
  const now = at('2026-11-28T18:07:00');
  const f = forecastAround(now);
  assert.equal(f.current.temp, 14);
  assert.equal(f.daily.length, 7);
  assert.ok(f.daily[0].sunset instanceof Date);
});

test('staleNote: fresh data is silent, old data is flagged', () => {
  const now = at('2026-11-28T18:00:00');
  assert.equal(staleNote(at('2026-11-28T17:40:00'), now), '');
  assert.equal(staleNote(at('2026-11-28T16:10:00'), now), 'Sin conexión. Datos de las 16:10.');
});

test('buildUrl asks for unix times and the fields we use', () => {
  const u = new URL(buildUrl(39.47, -0.38));
  assert.equal(u.searchParams.get('timeformat'), 'unixtime');
  assert.match(u.searchParams.get('daily'), /sunset/);
  assert.match(u.searchParams.get('minutely_15'), /precipitation/);
});

test('shouldReload: once per new hour, never right after loading or with settings open', () => {
  const loaded = at('2026-11-28T23:28:00');
  assert.equal(shouldReload(at('2026-11-28T23:59:00'), loaded, false), false);
  assert.equal(shouldReload(at('2026-11-29T00:00:05'), loaded, false), true);
  assert.equal(shouldReload(at('2026-11-29T00:00:05'), loaded, true), false);
  assert.equal(shouldReload(at('2026-11-28T23:00:30'), at('2026-11-28T22:55:00'), false), false);
  assert.equal(shouldReload(at('2026-11-28T23:06:00'), at('2026-11-28T22:55:00'), false), true);
});
