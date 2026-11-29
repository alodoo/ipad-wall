import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  RADAR, PALETTE, levelOf, extractEchoes, project, encodeLevels, decodeLevels, addFrame,
  compass, radarSummary, radarWords, radarRelevant,
} from '../js/radar.js';

const W = 480, H = 530;
const blank = () => {
  const px = new Uint8ClampedArray(W * H * 4);
  for (let i = 0; i < W * H; i++) { px[i * 4 + 3] = 255; }
  return px;
};
const put = (px, x, y, [r, g, b]) => { const i = (y * W + x) * 4; px[i] = r; px[i + 1] = g; px[i + 2] = b; };
const YEL = [255, 255, 0];
const level = (lv, x, y) => lv[y * RADAR.size + x];

test('levelOf reads the AEMET dBZ legend colours', () => {
  assert.equal(levelOf(0, 0, 252), 1);
  assert.equal(levelOf(255, 255, 0), 7);
  assert.equal(levelOf(200, 0, 90), 11);
  assert.equal(levelOf(0, 0, 0), 0);
  assert.equal(levelOf(127, 127, 127), 0);
  assert.equal(PALETTE.length, 11);
});

test('a coast line alone is not rain', () => {
  const px = blank();
  for (let x = 100; x < 200; x++) put(px, x, 150, YEL);
  const lv = extractEchoes(px, W);
  assert.equal(level(lv, 150, 150), 0);
});

test('a rain cell with a 48 dBZ core keeps its core', () => {
  const px = blank();
  for (let y = 200; y < 230; y++) for (let x = 300; x < 330; x++) put(px, x, y, PALETTE[5]); // 42 dBZ
  for (let y = 210; y < 220; y++) for (let x = 310; x < 320; x++) put(px, x, y, YEL); // 48 dBZ core
  const lv = extractEchoes(px, W);
  assert.equal(level(lv, 315, 215), 7);
  assert.equal(level(lv, 314, 210), 7, 'core edge stays 48 dBZ');
  assert.ok(level(lv, 310, 210) >= 6, 'core corner stays rain');
  assert.equal(level(lv, 302, 202), 6);
});

test('a coast line crossing light rain takes the rain around it', () => {
  const px = blank();
  for (let y = 100; y < 140; y++) for (let x = 100; x < 140; x++) put(px, x, y, PALETTE[2]); // 24 dBZ
  for (let x = 90; x < 150; x++) put(px, x, 120, YEL);
  const lv = extractEchoes(px, W);
  assert.equal(level(lv, 120, 120), 3);
  assert.equal(level(lv, 95, 120), 0, 'line outside the rain stays out');
});

test('a thick junction of coast lines with no rain around is not rain', () => {
  const px = blank();
  for (let x = 150; x < 200; x++) put(px, x, 300, YEL);
  for (let y = 280; y < 320; y++) put(px, 170, y, YEL);
  for (let y = 299; y <= 301; y++) for (let x = 169; x <= 172; x++) put(px, x, y, YEL); // a thick knot
  const lv = extractEchoes(px, W);
  let n = 0; for (const v of lv) if (v) n++;
  assert.equal(n, 0);
});

test('a coast line next to light rain does not turn into heavy rain', () => {
  const px = blank();
  for (let y = 200; y < 215; y++) for (let x = 200; x < 230; x++) put(px, x, y, PALETTE[1]); // 18 dBZ
  for (let x = 190; x < 240; x++) { put(px, x, 216, YEL); put(px, x, 217, YEL); } // a thick border just below
  const lv = extractEchoes(px, W);
  let heavy = 0; for (const v of lv) if (v >= 7) heavy++;
  assert.equal(heavy, 0);
});

test('a big 48 dBZ patch is filled even far from its edge', () => {
  const px = blank();
  for (let y = 100; y < 160; y++) for (let x = 100; x < 160; x++) put(px, x, y, PALETTE[7]); // 54 dBZ ring
  for (let y = 104; y < 156; y++) for (let x = 104; x < 156; x++) put(px, x, y, YEL);
  const lv = extractEchoes(px, W);
  assert.equal(level(lv, 130, 130), 7);
});

test('specks and tiny patches do not count as rain', async () => {
  const { solidRain } = await import('../js/radar.js');
  const lv = new Uint8Array(RADAR.size * RADAR.size);
  lv[100 * RADAR.size + 100] = 5; // speck
  for (let y = 100; y < 104; y++) for (let x = 300; x < 304; x++) lv[y * RADAR.size + x] = 4; // 16 px patch, far from the radar
  for (let y = 236; y < 239; y++) for (let x = 236; x < 240; x++) lv[y * RADAR.size + x] = 3; // 12 px right by the radar
  const solid = solidRain(lv);
  assert.equal(solid[100 * RADAR.size + 100], 0);
  assert.equal(solid[101 * RADAR.size + 301], 4);
  assert.equal(solid[237 * RADAR.size + 237], 0, 'small echo next to the radar is clutter');
});

test('a wide patch of very light echo is drawn but is not rain for the words', async () => {
  const { solidRain } = await import('../js/radar.js');
  const levels = new Uint8Array(RADAR.size * RADAR.size);
  const h = project(39.4699, -0.3763);
  for (let y = Math.round(h.y) - 5; y < Math.round(h.y) + 5; y++) for (let x = Math.round(h.x) - 30; x < Math.round(h.x) - 20; x++) levels[y * RADAR.size + x] = 1;
  const kept = solidRain(levels);
  assert.equal(kept[Math.round(h.y) * RADAR.size + Math.round(h.x) - 25], 1, 'drawn');
  assert.equal(radarSummary([{ t: 0, runs: encodeLevels(levels) }], { lat: 39.4699, lon: -0.3763 }).nearestKm, null, 'not rain');
});

test('light rain joined to very light echo makes a patch big enough', async () => {
  const { solidRain } = await import('../js/radar.js');
  const lv = new Uint8Array(RADAR.size * RADAR.size);
  for (let y = 100; y < 104; y++) for (let x = 300; x < 304; x++) lv[y * RADAR.size + x] = 1;
  for (let x = 304; x < 307; x++) lv[101 * RADAR.size + x] = 2;
  assert.equal(solidRain(lv)[101 * RADAR.size + 305], 2);
});

test('a real shower over the radar is kept', async () => {
  const { solidRain } = await import('../js/radar.js');
  const lv = new Uint8Array(RADAR.size * RADAR.size);
  for (let y = 230; y < 240; y++) for (let x = 230; x < 240; x++) lv[y * RADAR.size + x] = 4; // 100 px
  assert.equal(solidRain(lv)[235 * RADAR.size + 235], 4);
});

test('nothing is read outside the radar disk or in the legend band', () => {
  const px = blank();
  put(px, 2, 2, PALETTE[9]);
  put(px, 240, 500, PALETTE[9]);
  const lv = extractEchoes(px, W);
  assert.equal(level(lv, 2, 2), 0);
  assert.equal(lv.length, RADAR.size * RADAR.size);
});

test('project puts Valencia on the coast north of the radar', () => {
  const v = project(39.4699, -0.3763);
  assert.ok(Math.abs(v.x - 228.4) < 1.5, `x ${v.x}`);
  assert.ok(Math.abs(v.y - 207.2) < 1.5, `y ${v.y}`);
  const r = project(RADAR.lat, RADAR.lon);
  assert.deepEqual([r.x, r.y], [RADAR.cx, RADAR.cy]);
});

test('run-length storage round-trips', () => {
  const lv = new Uint8Array(RADAR.size * RADAR.size);
  lv.fill(3, 1000, 1500); lv[9999] = 11;
  const runs = encodeLevels(lv);
  assert.ok(runs.length < 20);
  assert.deepEqual(decodeLevels(runs), lv);
});

test('addFrame drops repeats and frames older than the loop', () => {
  const runs = (v) => [v, RADAR.size * RADAR.size];
  let f = addFrame([], { t: 0, runs: runs(0) });
  f = addFrame(f, { t: 5 * 60000, runs: runs(0) });
  assert.equal(f.length, 1, 'same picture twice is one frame');
  f = addFrame(f, { t: 10 * 60000, runs: runs(1) });
  f = addFrame(f, { t: 90 * 60000, runs: runs(2) });
  assert.deepEqual(f.map((x) => x.t), [90 * 60000]);
});

test('compass names the eight directions', () => {
  assert.equal(compass(0, 10), 'norte');
  assert.equal(compass(10, 0), 'este');
  assert.equal(compass(-10, 0), 'oeste');
  assert.equal(compass(-7, -7), 'suroeste');
});

const HOME = { lat: 39.4699, lon: -0.3763 };
function frameWithBlob(t, cxKmEast, cyKmNorth, radiusKm = 8, lv = 4) {
  const h = project(HOME.lat, HOME.lon);
  const levels = new Uint8Array(RADAR.size * RADAR.size);
  const cx = h.x + cxKmEast / RADAR.kmPerPx, cy = h.y - cyKmNorth / RADAR.kmPerPx, r = radiusKm / RADAR.kmPerPx;
  for (let y = 0; y < RADAR.size; y++) for (let x = 0; x < RADAR.size; x++) if (Math.hypot(x - cx, y - cy) <= r) levels[y * RADAR.size + x] = lv;
  return { t, runs: encodeLevels(levels) };
}

test('radarSummary: rain 40 km west moving east is approaching from the west', () => {
  const frames = [frameWithBlob(0, -60, 0), frameWithBlob(15 * 60000, -55, 0), frameWithBlob(30 * 60000, -48, 0)];
  const s = radarSummary(frames, HOME);
  assert.ok(Math.abs(s.nearestKm - 40) <= 2, `nearest ${s.nearestKm}`);
  assert.equal(s.towards, 'oeste');
  assert.equal(s.from, 'oeste');
  assert.equal(s.approaching, true);
  assert.equal(s.raining, false);
  assert.deepEqual(radarWords(s), { big: 'Lluvia acercándose', note: `La más cercana, a ${s.nearestKm} km al oeste; viene del oeste.` });
});

test('radarSummary: rain over home means it is raining', () => {
  const s = radarSummary([frameWithBlob(0, 0, 0)], HOME);
  assert.equal(s.raining, true);
  assert.equal(radarWords(s).big, 'Está lloviendo');
});

test('radarSummary: rain moving away is near but not approaching', () => {
  const frames = [frameWithBlob(0, 20, 0), frameWithBlob(15 * 60000, 28, 0), frameWithBlob(30 * 60000, 36, 0)];
  const s = radarSummary(frames, HOME);
  assert.equal(s.approaching, false);
  assert.equal(radarWords(s).big, 'Lluvia cerca');
});

test('radarSummary on an empty picture finds nothing', () => {
  const s = radarSummary([{ t: 0, runs: [0, RADAR.size * RADAR.size] }], HOME);
  assert.equal(s.nearestKm, null);
  assert.equal(radarWords(s).big, 'Sin lluvia cerca');
});

test('radarRelevant: radar rain within 100 km or forecast rain in 3 h', () => {
  const now = new Date('2026-11-29T12:00:00+01:00');
  const hour = (h, prob, precip = 0) => ({ time: new Date(now.getTime() + h * 3600000), prob, precip });
  assert.equal(radarRelevant({ nearestKm: 60 }, { hourly: [] }, now), true);
  assert.equal(radarRelevant({ nearestKm: 160 }, { hourly: [hour(1, 10)] }, now), false);
  assert.equal(radarRelevant({ nearestKm: null }, { hourly: [hour(2, 55)] }, now), true);
  assert.equal(radarRelevant(null, { hourly: [hour(5, 90)] }, now), false);
  assert.equal(radarRelevant(null, { hourly: [hour(1, 0, 0.4)] }, now), true);
});
