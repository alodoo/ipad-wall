import { test } from 'node:test';
import assert from 'node:assert/strict';
import { basisAt, dragBasis, basisCentre, basisToQuat, quatToBasis, slerp, basisAngle, flingVelocity, twistBasis, basisRoll, angleStep } from '../js/earth.js';

const close = (a, b, eps = 1e-6) => Math.abs(a - b) < eps;

test('dragging right turns the globe east-to-west, like before', () => {
  const c = basisCentre(dragBasis(basisAt(0, 0), 100, 0, 100)); // 1 radian along the equator
  assert.ok(close(c.lon, -57.29578, 1e-3) && close(c.lat, 0), JSON.stringify(c));
  assert.ok(basisCentre(dragBasis(basisAt(30, 0), 40, 0, 100)).lon < -15); // from Spain too: towards the west
});

test('dragging down shows more of the north', () => {
  const c = basisCentre(dragBasis(basisAt(0, 0), 0, 50, 100));
  assert.ok(c.lat > 28 && c.lat < 29, c.lat);
});

test('diagonal drags work and the basis stays square', () => {
  let b = basisAt(29, -0.4);
  for (let i = 0; i < 500; i++) b = dragBasis(b, 7, -5, 120);
  const { E, N, C } = b;
  const d = (a, b2) => a[0] * b2[0] + a[1] * b2[1] + a[2] * b2[2];
  assert.ok(close(d(E, N), 0) && close(d(E, C), 0) && close(d(N, C), 0));
  assert.ok(close(d(C, C), 1) && close(d(E, E), 1));
});

test('quaternions round-trip and slerp ends where it should', () => {
  const a = basisAt(29, -0.4), b = dragBasis(dragBasis(a, 300, 0, 100), 0, 200, 100);
  const back = quatToBasis(basisToQuat(b));
  for (const k of ['E', 'N', 'C']) for (let i = 0; i < 3; i++) assert.ok(close(back[k][i], b[k][i], 1e-9));
  const mid = quatToBasis(slerp(basisToQuat(a), basisToQuat(b), 1));
  assert.ok(basisAngle(mid, b) < 1e-3);
  assert.ok(Math.abs(basisAngle(a, b) - basisAngle(a, quatToBasis(slerp(basisToQuat(a), basisToQuat(b), 0.5))) * 2) < 1e-6);
});

test('flingVelocity: a fast flick keeps its speed, a stop before letting go has none', () => {
  const moves = [{ t: 0, dx: 0, dy: 0 }, { t: 16, dx: 20, dy: 0 }, { t: 32, dx: 20, dy: 0 }, { t: 48, dx: 20, dy: 0 }];
  const v = flingVelocity(moves, 50);
  assert.ok(v.vx > 1 && v.vy === 0, JSON.stringify(v));
  assert.deepEqual(flingVelocity(moves, 300), { vx: 0, vy: 0 });
  const slowFrames = flingVelocity([{ t: 0, dx: 40, dy: 0 }, { t: 120, dx: 40, dy: 0 }], 125); // an iPad drawing slowly
  assert.ok(Math.abs(slowFrames.vx - 40 / 120) < 1e-9, JSON.stringify(slowFrames));
  const fast = flingVelocity([{ t: 0, dx: 0, dy: 0 }, { t: 10, dx: 400, dy: 300 }], 12);
  assert.ok(Math.hypot(fast.vx, fast.vy) <= 3.2 + 1e-9);
});

test('two fingers turning clockwise turn the globe clockwise, around the middle of the screen', () => {
  const a = basisAt(29, -0.4);
  const b = twistBasis(a, 30 * Math.PI / 180);
  // the point that was on the right edge goes down the screen
  const P = a.E, x = P[0] * b.E[0] + P[1] * b.E[1] + P[2] * b.E[2], y = P[0] * b.N[0] + P[1] * b.N[1] + P[2] * b.N[2];
  assert.ok(x > 0.8 && y < -0.4, JSON.stringify({ x, y }));
  assert.ok(Math.abs(basisRoll(b) - 30) < 1e-6, basisRoll(b));
  assert.deepEqual(basisCentre(b), basisCentre(a)); // the middle stays put
  assert.ok(Math.abs(basisRoll(a)) < 1e-9);
});

test('angleStep goes the short way across ±180°', () => {
  assert.ok(Math.abs(angleStep(3.1, -3.1) - (2 * Math.PI - 6.2)) < 1e-9);
  assert.ok(Math.abs(angleStep(0.2, 0.5) - 0.3) < 1e-9);
});
