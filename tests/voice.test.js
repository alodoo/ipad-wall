// "Apuntar" by voice: what the rules understand
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { understand, whenText } from '../js/voice.js';

const now = new Date(2026, 11, 9, 14, 20); // Wednesday 9 Dec 2026, 14:20
const at = (d, h, m = 0) => new Date(2026, 11, d, h, m);
const u = (s, t = now) => understand(s, t);
const same = (a, b) => assert.equal(a?.toString(), b.toString());

test('"ponme un recordatorio…", "dentro de 10 minutos", and midnight', () => {
  const late = at(10, 0, 11);
  let r = u('ponme un recordatorio para sacar la basura dentro de 10 minutos', late);
  assert.equal(r.kind, 'recordatorio'); assert.equal(r.title, 'Sacar la basura'); same(r.when, at(10, 0, 21));
  r = u('recuérdame que saque la basura dentro de 10 minutos', late);
  assert.equal(r.title, 'Saque la basura'); same(r.when, at(10, 0, 21));
  r = u('pon un aviso de sacar la basura dentro de diez minutos', late);
  assert.equal(r.title, 'Sacar la basura'); same(r.when, at(10, 0, 21));
  r = u('crea un recordatorio para llamar a Marta mañana a las 10');
  assert.equal(r.title, 'Llamar a Marta'); same(r.when, at(10, 10));
  r = u('recuérdame sacar la basura a las doce y media', late);
  same(r.when, at(10, 0, 30)); // at night "las doce y media" is in 19 minutes
  r = u('recuérdame sacar la basura a las doce y media', at(9, 23, 0));
  same(r.when, at(10, 0, 30));
  r = u('recuérdame llamar a papá a las doce');
  same(r.when, at(10, 12)); // in the afternoon: tomorrow at noon
  r = u('recuérdame llamar a papá a las doce', at(9, 10, 0));
  same(r.when, at(9, 12));
});

test('reminders with a time: today, tonight, tomorrow', () => {
  let r = u('recuérdame sacar la basura esta noche a las nueve');
  assert.equal(r.kind, 'recordatorio'); assert.equal(r.title, 'Sacar la basura'); same(r.when, at(9, 21));
  r = u('Recuérdame sacar la basura a las 9');
  assert.equal(r.title, 'Sacar la basura'); same(r.when, at(9, 21)); // 9:00 has gone: tonight
  r = u('recuérdame sacar la basura a las 9', at(9, 22, 30));
  same(r.when, at(10, 9)); // late at night: tomorrow morning (10 Dec)
  r = u('Recuérdame a las 21:00 sacar la basura');
  assert.equal(r.title, 'Sacar la basura'); same(r.when, at(9, 21));
  r = u('mañana por la mañana recuérdame llamar a papá');
  assert.equal(r.title, 'Llamar a papá'); same(r.when, at(10, 9));
  r = u('recuérdame que mañana a las 10 y media viene el técnico');
  assert.equal(r.title, 'Viene el técnico'); same(r.when, at(10, 10, 30));
  r = u('avísame a las 6 menos cuarto de recoger a Pedro');
  assert.equal(r.title, 'Recoger a Pedro'); same(r.when, at(9, 17, 45));
});

test('reminders in a while, on a weekday, on a date', () => {
  let r = u('avísame en 20 minutos de apagar el horno');
  assert.equal(r.title, 'Apagar el horno'); same(r.when, new Date(now.getTime() + 20 * 60000));
  r = u('recuérdame dentro de media hora mirar la lavadora');
  assert.equal(r.title, 'Mirar la lavadora'); same(r.when, new Date(now.getTime() + 30 * 60000));
  r = u('en una hora y media sacar el pan del horno');
  same(r.when, new Date(now.getTime() + 90 * 60000));
  r = u('el viernes a las 5 llevar el coche al taller');
  assert.equal(r.title, 'Llevar el coche al taller'); same(r.when, at(11, 17));
  r = u('recuérdame el lunes pagar el seguro');
  assert.equal(r.title, 'Pagar el seguro'); same(r.when, at(14, 9));
  r = u('el día 20 renovar el DNI');
  assert.equal(r.title, 'Renovar el DNI'); same(r.when, at(20, 9));
  r = u('recuérdame el 3 de enero a mediodía comprar el regalo');
  assert.equal(r.title, 'Comprar el regalo'); same(r.when, new Date(2027, 0, 3, 14));
  r = u('esta tarde llamar a Marta', at(9, 10));
  assert.equal(r.title, 'Llamar a Marta'); same(r.when, at(9, 17));
});

test('shopping', () => {
  let r = u('compra leche, pan y huevos');
  assert.equal(r.kind, 'compra'); assert.deepEqual(r.items, ['Leche', 'Pan', 'Huevos']);
  r = u('añade leche a la compra');
  assert.deepEqual(r.items, ['Leche']);
  r = u('apunta en la compra papel de cocina y café');
  assert.deepEqual(r.items, ['Papel de cocina', 'Café']);
  r = u('recuérdame comprar pan');
  assert.equal(r.kind, 'compra'); assert.deepEqual(r.items, ['Pan']);
  r = u('nos falta aceite');
  assert.deepEqual(r.items, ['Aceite']);
  r = u('se ha acabado el detergente');
  assert.deepEqual(r.items, ['El detergente']);
  r = u('recuérdame comprar pan mañana'); // with a day it is a reminder
  assert.equal(r.kind, 'recordatorio'); assert.equal(r.title, 'Comprar pan');
});

test('shopping, said in many ways', () => {
  const items = (s) => { const r = u(s); return r.kind === 'compra' ? r.items : `${r.kind}: ${r.title}`; };
  assert.deepEqual(items('añade a la lista de la compra ajo'), ['Ajo']);
  assert.deepEqual(items('Añade a la lista de la compra, ajo.'), ['Ajo']);
  assert.deepEqual(items('lista de la compra ajo y cebolla'), ['Ajo', 'Cebolla']);
  assert.deepEqual(items('compra ajo'), ['Ajo']);
  assert.deepEqual(items('Compra: ajo, cebolla y perejil.'), ['Ajo', 'Cebolla', 'Perejil']);
  assert.deepEqual(items('pon ajo en la compra'), ['Ajo']);
  assert.deepEqual(items('mete ajo en la lista'), ['Ajo']);
  assert.deepEqual(items('añade ajo'), ['Ajo']);
  assert.deepEqual(items('apunta leche y huevos'), ['Leche', 'Huevos']);
  assert.deepEqual(items('necesito ajo'), ['Ajo']);
  assert.deepEqual(items('hay que comprar pilas'), ['Pilas']);
  assert.deepEqual(items('no queda café'), ['Café']);
  assert.deepEqual(items('para el súper tomates'), ['Tomates']);
  assert.deepEqual(items('añade a la compra dos kilos de patatas'), ['Dos kilos de patatas']);
  assert.deepEqual(items('Añade ajo a la lista de la compra.'), ['Ajo']);
  assert.deepEqual(items('compra'), []); // nothing to buy: the wall asks again
  // things to do are not things to buy
  assert.equal(items('apunta llamar al fontanero'), 'pared: Llamar al fontanero');
  assert.equal(items('necesito llamar al médico'), 'pared: Necesito llamar al médico');
  assert.equal(items('nota: revisar la caldera'), 'pared: Revisar la caldera');
});

test('notes for Pared: no time, or said so', () => {
  let r = u('recuérdame llamar al fontanero');
  assert.equal(r.kind, 'pared'); assert.equal(r.title, 'Llamar al fontanero');
  r = u('pon en la pared devolver el paquete de Correos');
  assert.equal(r.kind, 'pared'); assert.equal(r.title, 'Devolver el paquete de Correos');
  r = u('llamar al seguro');
  assert.equal(r.kind, 'pared'); assert.equal(r.title, 'Llamar al seguro');
  r = u('apunta en la pared que el lunes viene el fontanero'); // the wall wins over the day
  assert.equal(r.kind, 'pared');
});

test('the time said back', () => {
  assert.equal(whenText(at(9, 21), now), 'Hoy 21:00');
  assert.equal(whenText(at(10, 9, 5), now), 'Mañana 09:05');
  assert.equal(whenText(at(11, 17), now), 'Pasado mañana 17:00');
  assert.equal(whenText(at(14, 9), now), 'El lunes 09:00');
  assert.equal(whenText(at(20, 9), now), 'El 20 de diciembre 09:00');
});
