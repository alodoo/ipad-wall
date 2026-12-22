import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pick } from '../js/remote.js';
import { fromApp, addressFor } from '../js/tvapp.js';

const r = (left, top, w, h) => ({ left, top, right: left + w, bottom: top + h });
// the board at 17:00 with a trip: leave, day line, electricity, weather, days, sea, two events, lists, two keys
const BOARD = { leave: r(668, 44, 1208, 264), day: r(668, 332, 827, 207), power: r(1496, 332, 380, 207), now: r(44, 304, 600, 290), days: r(44, 690, 600, 150), sea: r(44, 848, 600, 188),
  ev1: r(709, 639, 594, 159), ev2: r(709, 843, 594, 79), lists: r(1368, 563, 508, 229), key1: r(1432, 828, 69, 69), key2: r(1587, 828, 69, 69) };
const go = (from, dir) => { const names = Object.keys(BOARD).filter((n) => n !== from), i = pick(BOARD[from], names.map((n) => BOARD[n]), dir); return names[i] ?? null; };

test('the arrows go to the card that is there', () => {
  assert.equal(go('leave', 'down'), 'day');
  assert.equal(go('day', 'right'), 'power');
  assert.equal(go('day', 'up'), 'leave');
  assert.equal(go('day', 'down'), 'ev1');
  assert.equal(go('power', 'down'), 'lists');
  assert.equal(go('ev1', 'right'), 'lists');
  assert.equal(go('ev2', 'right'), 'key1');
  assert.equal(go('key1', 'right'), 'key2');
  assert.equal(go('key2', 'up'), 'lists');
  assert.equal(go('ev2', 'left'), 'sea');
  assert.equal(go('sea', 'up'), 'days');
  assert.equal(go('days', 'up'), 'now');
});

test('and stay where they are at the edges', () => {
  assert.equal(go('leave', 'up'), null);
  assert.equal(go('leave', 'right'), null);
  assert.equal(go('sea', 'left'), null);
  assert.equal(go('sea', 'down'), null);
});

test('only the app on the TV is listened to, never a web page around the wall', () => {
  const app = {}, msg = (origin, source = app, data = { wall: 'app' }) => fromApp({ origin, source, data }, app);
  assert.ok(msg('file://'));
  assert.ok(msg('null'));
  assert.ok(!msg('https://otra.example'));
  assert.ok(!msg('http://127.0.0.1:8000'));
  assert.ok(!msg('file://', {}));
  assert.ok(!msg('file://', app, 'app'));
  assert.ok(!msg('file://', app, { t: 1 }));
});

test('the calendar address the app brings is kept only when there is none, and only a script address', () => {
  const mine = 'https://script.google.com/macros/s/MINE/exec', other = 'https://script.google.com/macros/s/OTHER/exec';
  assert.equal(addressFor('', other), 'save');
  assert.equal(addressFor(mine, other), 'keep');
  assert.equal(addressFor('', 'https://example.com/exec'), 'keep');
  assert.equal(addressFor('', undefined), 'keep');
});
