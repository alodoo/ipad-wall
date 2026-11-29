import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sunPosition, shortestDelta, swipeKind, nextNightView, homeView, easeInOut } from '../js/earth.js';

const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} not within ${tol} of ${b}`);

test('sun is over the tropic of Capricorn at the December solstice, near Greenwich at noon UTC', () => {
  const s = sunPosition(new Date('2026-12-21T12:00:00Z'));
  near(s.lat, -23.44, 0.3);
  near(s.lon, -0.5, 1.5);
});

test('sun is over the tropic of Cancer in June', () => {
  near(sunPosition(new Date('2026-06-21T12:00:00Z')).lat, 23.44, 0.3);
});

test('late afternoon in Valencia the sun is over the Atlantic', () => {
  const s = sunPosition(new Date('2026-11-28T16:10:00Z'));
  near(s.lon, -65.5, 2);
  near(s.lat, -21.3, 0.5);
});

test('shortestDelta turns the short way round', () => {
  assert.equal(shortestDelta(170, -170), 20);
  assert.equal(shortestDelta(-170, 170), -20);
  assert.equal(shortestDelta(10, 350), -20);
  assert.equal(shortestDelta(0, 90), 90);
});

test('swipeKind needs a clear direction and distance', () => {
  assert.equal(swipeKind(80, 10), 'right');
  assert.equal(swipeKind(-80, 5), 'left');
  assert.equal(swipeKind(5, -90), 'up');
  assert.equal(swipeKind(10, 90), 'down');
  assert.equal(swipeKind(30, 20), null);
  assert.equal(swipeKind(70, 65), null);
});

test('nextNightView: right grows the clock, left brings the globe, up/down unlock', () => {
  assert.deepEqual(nextNightView('globe', 'right'), { view: 'clock', unlock: false });
  assert.deepEqual(nextNightView('clock', 'left'), { view: 'globe', unlock: false });
  assert.deepEqual(nextNightView('clock', 'right'), { view: 'clock', unlock: false });
  assert.deepEqual(nextNightView('globe', 'left'), { view: 'globe', unlock: false });
  assert.deepEqual(nextNightView('globe', 'up'), { view: 'globe', unlock: true });
  assert.deepEqual(nextNightView('clock', 'down'), { view: 'clock', unlock: true });
  assert.deepEqual(nextNightView('clock', null), { view: 'clock', unlock: false });
});

test('without a globe the left swipe keeps the clock', () => {
  assert.deepEqual(nextNightView('clock', 'left', { globe: false }), { view: 'clock', unlock: false });
  assert.deepEqual(nextNightView('globe', 'up', { globe: false }), { view: 'clock', unlock: true });
});

test('homeView looks a little south of the place so the place sits above the middle', () => {
  assert.deepEqual(homeView({ lat: 39.47, lon: -0.376 }), { lat: 29.47, lon: -0.376 });
  assert.equal(homeView({ lat: -80, lon: 10 }).lat, -60);
});

test('easeInOut runs from 0 to 1 symmetrically', () => {
  assert.equal(easeInOut(0), 0);
  assert.equal(easeInOut(1), 1);
  near(easeInOut(0.5), 0.5, 1e-9);
  assert.ok(easeInOut(0.25) < 0.25);
});
