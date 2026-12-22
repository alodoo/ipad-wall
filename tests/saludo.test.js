// What the speaker says when Alex gets home (docs/pared-calendario.gs, ?saludo=1).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const CODE = readFileSync(new URL('../docs/pared-calendario.gs', import.meta.url), 'utf8');
const ctx = vm.createContext({ console: { log() {} }, Date });
vm.runInContext(CODE, ctx);
const at = (day, hm) => { const [h, m] = hm.split(':').map(Number); return new Date(2026, 11, day, h, m); };
const ev = (titulo, day, from, min = 60) => ({ titulo, inicio: at(day, from), fin: new Date(+at(day, from) + min * 60000), todoElDia: false });
const all = (titulo, day) => ({ titulo, inicio: at(day, '0:00'), fin: at(day + 1, '0:00'), todoElDia: true });
const sky = (f = () => ({})) => Array.from({ length: 72 }, (_, i) => { const t = new Date(+at(22, '0:00') + i * 3600000); return { t, siente: 16, lluvia: 0, mm: 0, ...f(t) }; });
const say = (hm, events, hours = sky()) => { const s = ctx.fraseSaludo(at(22, hm), events, hours); if (process.env.SHOW) console.log(`${hm}  ${s}`); return s; };

test('what is left today, said like a person would', () => {
  assert.equal(say('17:10', [ev('Reunión equipo', 22, '9:00'), ev('Pádel 🎾', 22, '19:30', 90)]), 'Hola, Alex. Hoy te queda Pádel a las 7 y media de la tarde.');
  assert.equal(say('9:00', [ev('Dentista', 22, '10:45'), ev('Comida', 22, '14:00'), ev('Informe', 22, '16:00')]), 'Buenos días, Alex. Hoy tienes Dentista a las 11 menos cuarto de la mañana; Comida a las 2 de la tarde; e Informe a las 4 de la tarde.');
  assert.match(say('9:00', ['10:00', '11:00', '12:00', '13:00', '16:00'].map((x) => ev('Cosa', 22, x))), /; y 2 cosas más\.$/);
});

test('umbrella and coat only when they are needed, for as long as he is out', () => {
  const wet = sky((t) => (t.getHours() === 20 ? { lluvia: 70 } : {}));
  assert.match(say('17:10', [ev('Pádel', 22, '19:30', 90)], wet), /Si vuelves a salir, coge paraguas, que puede llover hacia las 8 de la tarde\./);
  assert.doesNotMatch(say('17:10', [ev('Pádel', 22, '18:00')], wet), /paraguas/); // it rains when he is back
  assert.match(say('17:10', [ev('Pádel', 22, '19:30', 90)], sky((t) => ({ siente: t.getHours() >= 20 ? 11 : 16 }))), /coge chaqueta, que la sensación será de 11 grados\./);
  assert.match(say('17:10', [ev('Cena', 22, '21:00')], sky((t) => ({ siente: t.getHours() >= 20 ? 7 : 12, lluvia: t.getHours() === 21 ? 80 : 0 }))), /coge paraguas.*9 de la noche\. Y abrígate, que la sensación será de 7 grados\./);
  assert.doesNotMatch(say('17:10', [ev('Pádel', 22, '19:30')], sky(() => ({ siente: 13 }))), /chaqueta/); // as cold as it already is
  assert.equal(say('22:15', [], sky(() => ({ lluvia: 90, siente: 5 }))).includes('salir'), false); // late, nothing left: not going out
});

test('nothing left today: tomorrow; in the evening, tomorrow too', () => {
  assert.equal(say('18:00', [ev('Reunión con Marta', 23, '10:00')]), 'Hola, Alex. Hoy ya no te queda nada. Mañana tienes Reunión con Marta a las 10 de la mañana.');
  assert.match(say('20:15', [ev('Cena', 22, '21:30'), ev('Demo', 23, '9:05'), ev('Pádel', 23, '18:00')]), /Mañana lo primero es Demo a las 9 y 5 de la mañana, y luego una cosa más\./);
  assert.doesNotMatch(say('17:00', [ev('Cena', 22, '21:30'), ev('Demo', 23, '9:00')]), /Mañana/);
  assert.match(say('21:30', [], sky((t) => (t.getDate() === 23 && t.getHours() >= 13 ? { lluvia: 65 } : {}))), /Y mañana puede llover desde la 1 del mediodía: deja el paraguas a mano\.$/);
});

test('all-day things, no weather, and titles that would sound odd', () => {
  assert.match(say('18:00', [all('Cumple Ana', 22)], []), /Para todo el día tienes apuntado: Cumple Ana\./);
  assert.equal(say('18:00', [], []), 'Hola, Alex. Hoy ya no te queda nada.');
  assert.equal(ctx.tituloHablado('🚀 Alex <> Marta | Demo'), 'Alex, Marta, Demo');
  assert.equal(ctx.tituloHablado('🎾'), 'una cosa sin título');
});

const day = (f = () => ({})) => sky((t) => ({ siente: 17, grados: 10 + (t.getHours() >= 12 ? 7 : 0), codigo: 0, racha: 10, ...f(t) }));
test('in the morning: good morning, the weather of the whole day, then the agenda', () => {
  assert.equal(say('7:35', [ev('Reunión equipo', 22, '9:30'), ev('Pádel', 22, '19:30')], day()), 'Buenos días, Alex. Hoy hará sol, con 17 grados de máxima. Hoy tienes Reunión equipo a las 9 y media de la mañana; y Pádel a las 7 y media de la tarde.');
  assert.match(say('7:35', [], day((t) => (t.getHours() >= 14 ? { codigo: 61, lluvia: t.getHours() >= 16 ? 80 : 20, siente: 12 } : { siente: 12 }))), /Hoy habrá sol por la mañana y nubes por la tarde, con 17 grados de máxima\. Coge paraguas y chaqueta, que puede llover hacia las 4 de la tarde\. Hoy no tienes nada en el calendario\./);
  assert.match(say('7:35', [], day(() => ({ codigo: 3, siente: 8, racha: 60 }))), /estará nublado.*Si sales, abrígate bien\. Ojo, que habrá rachas/);
  assert.match(say('7:35', [], day(() => ({ codigo: 3, siente: 8, lluvia: 90 }))), /Coge paraguas y abrígate bien, que puede llover hacia las 8 de la mañana\./);
  assert.doesNotMatch(say('18:00', [], day()), /máxima/); // only in the morning
});
