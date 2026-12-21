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

const PROPS = { HA_URL: 'https://casa.example/', HA_TOKEN: 'secreta' };
const T = (id, nombre, more = {}) => ({ id, nombre, estado: 'off', sala: null, aparato: id, clase: null, puede: 0, grupo: false, ...more });
const HOUSE = [T('light.techo', 'Techo', { sala: 'Habitación', estado: 'on' }), T('light.salon', 'Luz salón', { sala: 'Salón' }), T('light.grupo', 'Habitación', { grupo: true }), T('light.navidad_dnd', 'Luces de navidad Dnd', { aparato: 'enchufe-navidad' }), T('switch.hue_bridge_automation_despertar', 'Hue Bridge Automation: Despertar 1', { sala: 'Habitación' }),
  T('switch.navidad', 'Luces de navidad', { sala: 'Salón', clase: 'outlet', aparato: 'enchufe-navidad' }), T('switch.subwoofer', 'Subwoofer', { sala: 'Salón', estado: 'unavailable' }), T('switch.techo_extra', 'Techo automático', { aparato: 'light.techo' }),
  T('media_player.salon_tele', 'Tele', { sala: 'Salón', clase: 'tv', puede: 128 | 256 | 512, estado: 'playing' }), T('media_player.google_home', 'Altavoz', { clase: 'speaker', puede: 128 | 256 })];
const house = (url, o) => (url.endsWith('/api/template') ? [200, HOUSE] : url.endsWith('/api/states') ? [200, HOUSE.map((x) => ({ entity_id: x.id, state: x.estado, attributes: { friendly_name: x.nombre, device_class: x.clase, supported_features: x.puede, is_hue_group: x.grupo } }))] : [200, []]);
const plain = (x) => JSON.parse(JSON.stringify(x));

test('the house: nothing until it is connected', () => {
  assert.deepEqual(plain(world().get({ luces: '1' })), { error: 'sin-casa' });
});

test('the house: lights, plugs and TVs by themselves, without what is only a setting', () => {
  const w = world({ props: PROPS, house }), got = w.get({ luces: '1' });
  assert.deepEqual(plain(got.luces).map((l) => [l.tipo, l.sala, l.nombre, l.on, l.ok]), [['luz', 'Habitación', 'Techo', true, true], ['luz', 'Salón', 'Luces de navidad', false, true], ['luz', 'Salón', 'Luz salón', false, true],
    ['tele', 'Salón', 'Tele', true, true], ['enchufe', 'Salón', 'Subwoofer', false, false]]);
  assert.ok(!JSON.stringify(got).includes('secreta') && !JSON.stringify(got).includes('casa.example')); // nothing of the house's address or key goes out
  w.get({ luces: '1' });
  assert.equal(w.asked.length, 1);
});

test('the house: without permission for templates, still everything (without rooms); and chosen by hand if wanted', () => {
  const simple = world({ props: PROPS, house: (u, o) => (u.endsWith('/template') ? [403, ''] : house(u, o)) }).get({ luces: '1' }).luces;
  assert.ok(plain(simple).some((l) => l.id === 'media_player.salon_tele' && l.tipo === 'tele') && simple.every((l) => l.sala === null));
  const chosen = world({ props: { ...PROPS, HA_LUCES: 'light.salon=Sofá, switch.subwoofer, lock.puerta=Puerta' }, house }).get({ luces: '1' }).luces;
  assert.deepEqual(plain(chosen).map((l) => [l.id, l.nombre]), [['light.salon', 'Sofá'], ['switch.subwoofer', 'Subwoofer']]);
});

test('the house: one, the lights, or the lights and the TV; never anything that is not in the list', () => {
  const w = world({ props: PROPS, house }), last = () => plain(w.asked.at(-1)[2]).entity_id;
  assert.equal(w.get({ luz: 'light.salon', pon: 'on' }).ok, true);
  assert.deepEqual(w.asked.at(-1).slice(0, 2), ['post', 'https://casa.example/api/services/homeassistant/turn_on']);
  w.get({ luz: 'todas', pon: 'off' });
  assert.deepEqual(last(), ['light.techo', 'switch.navidad', 'light.salon']);
  w.get({ luz: 'casa', pon: 'off' });
  assert.deepEqual(last(), ['light.techo', 'switch.navidad', 'light.salon', 'media_player.salon_tele']);
  const n = w.asked.filter((a) => a[1].includes('/services/')).length;
  assert.deepEqual([w.get({ luz: 'lock.puerta', pon: 'off' }).error, w.get({ luz: 'light.salon', pon: 'x' }).error], ['luz-desconocida', 'pon-on-u-off']);
  assert.equal(w.asked.filter((a) => a[1].includes('/services/')).length, n);
  assert.equal(world({ props: PROPS, house: () => [401, ''] }).get({ luces: '1' }).error, 'casa-401');
});
