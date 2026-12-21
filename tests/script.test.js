// The Google script (docs/pared-calendario.gs) with made-up Google services: the trip and the lights.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const CODE = readFileSync(new URL('../docs/pared-calendario.gs', import.meta.url), 'utf8');

function world({ props = {}, inMin = 60, place = 'Club', legs = {}, house = null, mapFails = 0 } = {}) {
  const cache = new Map(), asked = [], maps = { directions: [], drawn: 0 };
  const start = new Date(Date.now() + inMin * 60000);
  const event = { isAllDayEvent: () => false, getStartTime: () => start, getLocation: () => place, getMyStatus: () => 'YES', getTitle: () => 'Pádel', getId: () => 'id1' };
  const finder = () => { const q = {}; const f = { setOrigin: () => f, setDestination: () => f, setLanguage: () => f, setMode: (m) => { q.mode = m; return f; }, setDepart: (d) => { q.depart = d; return f; },
    getDirections: () => { maps.directions.push(q); const l = legs[q.mode]; return l ? { routes: [{ legs: [l], overview_polyline: { points: 'abc' } }] } : { routes: [] }; } }; return f; };
  const picture = () => { const m = {}; for (const k of ['setSize', 'setLanguage', 'setFormat', 'setMarkerStyle', 'addMarker', 'addPath']) m[k] = () => m; m.setPathStyle = () => { if (mapFails > 0) { mapFails--; throw new Error('color'); } return m; };
    m.getBlob = () => { if (mapFails > 1) throw new Error('no'); maps.drawn++; return { getBytes: () => [1, 2, 3] }; }; return m; };
  const ctx = vm.createContext({
    console: { log() {} }, Logger: { log() {} },
    ContentService: { createTextOutput: (t) => ({ setMimeType: () => JSON.parse(t) }), MimeType: { JSON: 'json' } },
    CalendarApp: { getAllCalendars: () => [{ isSelected: () => true, isHidden: () => false, getName: () => 'Alex', getEvents: () => [event] }], GuestStatus: { NO: 'NO' } },
    CacheService: { getScriptCache: () => ({ get: (k) => cache.get(k) ?? null, put: (k, v) => cache.set(k, v), remove: (k) => cache.delete(k) }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] ?? null }) },
    Utilities: { base64Encode: (b) => Buffer.from(b).toString('base64'), base64EncodeWebSafe: (b) => Buffer.from(String(b)).toString('base64url'), computeDigest: (_, t) => t, DigestAlgorithm: {}, Charset: {} },
    Maps: { newDirectionFinder: finder, newStaticMap: picture, decodePolyline: () => [39.4, -0.3, 39.5, -0.4], DirectionFinder: { Mode: { DRIVING: 'driving', WALKING: 'walking' } }, StaticMap: { Format: {}, MarkerSize: {}, Color: {} } },
    UrlFetchApp: { fetch: (url, o) => { asked.push([o.method, url, o.payload ? JSON.parse(o.payload) : null, o.headers.Authorization]); const r = house ? house(url, o) : [500, '']; return { getResponseCode: () => r[0], getContentText: () => (typeof r[1] === 'string' ? r[1] : JSON.stringify(r[1])) }; } },
  });
  vm.runInContext(CODE, ctx);
  return { get: (parameter) => ctx.doGet({ parameter }), cache, asked, maps };
}
const leg = (m, min, traffic) => ({ distance: { value: m }, duration: { value: min * 60 }, ...(traffic ? { duration_in_traffic: { value: traffic * 60 } } : {}) });
const HOME = { viaje: '1', desde: '39.47,-0.37' };

test('by car: with the traffic of now, how long it takes without it, and the map', () => {
  const w = world({ legs: { driving: leg(4800, 11, 14) } }), v = w.get(HOME);
  assert.deepEqual([v.modo, v.min, v.libre, v.km, v.mapa.slice(0, 23)], ['coche', 14, 11, 4.8, 'data:image/jpeg;base64,']);
  assert.equal(v.linea, undefined);
  assert.ok(w.maps.directions[0].depart > new Date()); // Google only tells the traffic for a departure still to come
  w.get(HOME);
  assert.deepEqual([w.maps.directions.length, w.maps.drawn], [1, 1]); // both kept for a while
});

test('far in time: no map yet; without traffic data, it does not make it up', () => {
  const far = world({ inMin: 300, legs: { driving: leg(4800, 11) } }).get(HOME);
  assert.deepEqual([far.mapa, far.libre, far.min], [undefined, undefined, 11]);
});

test('ten minutes or less on foot: walking, no map', () => {
  const v = world({ legs: { driving: leg(600, 3, 4), walking: leg(250, 3) } }).get(HOME);
  assert.deepEqual([v.modo, v.min, v.km, v.mapa, v.libre], ['pie', 3, 0.3, undefined, undefined]);
  assert.equal(world({ legs: { driving: leg(1800, 6, 7), walking: leg(1500, 19) } }).get(HOME).modo, 'coche');
});

test('if the map cannot be drawn in blue, it is drawn as it comes; if not at all, the rest stays', () => {
  assert.ok(world({ mapFails: 1, legs: { driving: leg(4800, 11, 12) } }).get(HOME).mapa);
  const none = world({ mapFails: 9, legs: { driving: leg(4800, 11, 12) } }).get(HOME);
  assert.deepEqual([none.mapa, none.min], [undefined, 12]);
});

const STATES = [{ entity_id: 'light.salon', state: 'on', attributes: { friendly_name: 'Luz salón' } }, { entity_id: 'light.cocina', state: 'off', attributes: { friendly_name: 'Cocina' } },
  { entity_id: 'switch.enchufe', state: 'unavailable', attributes: {} }, { entity_id: 'lock.puerta', state: 'locked', attributes: {} }];
const PROPS = { HA_URL: 'https://casa.example/', HA_TOKEN: 'secreta' };
const house = (url) => (url.endsWith('/api/states') ? [200, STATES] : [200, []]);

test('lights: none until the house is connected', () => {
  assert.deepEqual({ ...world().get({ luces: '1' }) }, { error: 'sin-casa' });
});

test('lights: the ones chosen, with their names; otherwise the lights there are', () => {
  const w = world({ props: PROPS, house }), got = w.get({ luces: '1' });
  assert.deepEqual(JSON.parse(JSON.stringify(got.luces)), [{ id: 'light.salon', nombre: 'Luz salón', on: true, ok: true }, { id: 'light.cocina', nombre: 'Cocina', on: false, ok: true }]);
  assert.ok(!JSON.stringify(got).includes('secreta') && !JSON.stringify(got).includes('casa.example')); // nothing of the house's address or key goes out
  w.get({ luces: '1' });
  assert.equal(w.asked.length, 1);
  const chosen = world({ props: { ...PROPS, HA_LUCES: 'light.salon=Salón, switch.enchufe=Lámpara, lock.puerta=Puerta' }, house }).get({ luces: '1' }).luces;
  assert.deepEqual(JSON.parse(JSON.stringify(chosen)), [{ id: 'light.salon', nombre: 'Salón', on: true, ok: true }, { id: 'switch.enchufe', nombre: 'Lámpara', on: false, ok: false }]);
});

test('lights: one, or all; never anything that is not in the list', () => {
  const w = world({ props: PROPS, house });
  assert.equal(w.get({ luz: 'light.cocina', pon: 'on' }).ok, true);
  assert.deepEqual(w.asked.at(-1).slice(0, 3), ['post', 'https://casa.example/api/services/homeassistant/turn_on', { entity_id: ['light.cocina'] }]);
  assert.equal(w.get({ luz: 'todas', pon: 'off' }).ok, true);
  assert.deepEqual(w.asked.at(-1)[2], { entity_id: ['light.salon', 'light.cocina'] });
  const n = w.asked.filter((a) => a[0] === 'post').length;
  assert.deepEqual([w.get({ luz: 'lock.puerta', pon: 'off' }).error, w.get({ luz: 'light.cocina', pon: 'x' }).error], ['luz-desconocida', 'pon-on-u-off']);
  assert.equal(w.asked.filter((a) => a[0] === 'post').length, n);
  assert.equal(world({ props: PROPS, house: () => [401, ''] }).get({ luces: '1' }).error, 'casa-401');
});
