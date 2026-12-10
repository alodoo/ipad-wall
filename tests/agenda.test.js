import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseAgenda, agendaView, nightLine, eventColor } from '../js/agenda.js';

const at = (iso) => new Date(iso);
const iso = (s) => new Date(s).toISOString();

const raw = {
  eventos: [
    { titulo: 'Gimnasio', inicio: iso('2026-11-29T07:00:00'), fin: iso('2026-11-29T08:00:00'), todoElDia: false, color: '#7986CB' },
    { titulo: 'Desayuno', inicio: iso('2026-11-29T08:30:00'), fin: iso('2026-11-29T09:30:00'), todoElDia: false, color: '#33B679' },
    { titulo: 'Dentista', inicio: iso('2026-11-29T10:30:00'), fin: iso('2026-11-29T11:00:00'), todoElDia: false, color: '#7986CB' },
    { titulo: 'Pádel', inicio: iso('2026-11-29T18:00:00'), fin: iso('2026-11-29T19:30:00'), todoElDia: false },
    { titulo: 'Reunión equipo', inicio: iso('2026-11-30T09:00:00'), fin: iso('2026-11-30T10:00:00'), todoElDia: false },
    { titulo: 'Cumple Ana', dia: '2026-11-30', inicio: iso('2026-11-30T00:00:00'), fin: iso('2026-12-01T00:00:00'), todoElDia: true },
    { titulo: 'Comida', inicio: iso('2026-12-01T14:00:00'), fin: iso('2026-12-01T15:00:00'), todoElDia: false },
  ],
};

test('parseAgenda: dates become Date objects, all-day events keep their day', () => {
  const ev = parseAgenda(raw);
  assert.equal(ev.length, 7);
  assert.ok(ev[0].start instanceof Date);
  assert.equal(ev.find((e) => e.allDay).day, '2026-11-30');
  assert.deepEqual(parseAgenda(null), []);
  assert.deepEqual(parseAgenda({ eventos: 'nope' }), []);
});

test('agendaView: finished events drop out, ongoing ones say Ahora, all-day goes first', () => {
  const v = agendaView(parseAgenda(raw), at('2026-11-29T09:00:00'), 4);
  assert.deepEqual(v.groups.map((g) => g.label), ['Hoy', 'Mañana']);
  assert.deepEqual(v.groups[0].items.map((i) => `${i.time} ${i.title}`), ['Ahora Desayuno', '10:30 Dentista', '18:00 Pádel']);
  assert.deepEqual(v.groups[1].items.map((i) => `${i.time} ${i.title}`), ['Todo el día Cumple Ana']);
  assert.equal(v.more, 2);
});

test('agendaView: nothing left today shows the next days with their names', () => {
  const v = agendaView(parseAgenda(raw), at('2026-11-29T20:00:00'), 4);
  assert.deepEqual(v.groups.map((g) => g.label), ['Mañana', 'Martes']);
  assert.equal(v.more, 0);
});

test('agendaView: empty agenda', () => {
  const v = agendaView([], at('2026-11-29T09:00:00'), 4);
  assert.deepEqual(v.groups, []);
});

const forecast = {
  daily: [
    { date: at('2026-11-28T00:00:00'), code: 2, max: 18 },
    { date: at('2026-11-29T00:00:00'), code: 0, max: 19 },
    { date: at('2026-11-30T00:00:00'), code: 61, max: 15 },
  ],
};

test('nightLine: before midnight it talks about tomorrow', () => {
  const l = nightLine(forecast, parseAgenda(raw), at('2026-11-28T23:45:00'));
  assert.equal(l.label, 'Mañana');
  assert.equal(l.max, 19);
  assert.equal(l.code, 0);
  assert.deepEqual(l.event, { when: 'mañana a las 07:00', title: 'Gimnasio' });
});

test('nightLine: after midnight the coming day is "Hoy"', () => {
  const l = nightLine(forecast, parseAgenda(raw), at('2026-11-30T02:10:00'));
  assert.equal(l.label, 'Hoy');
  assert.equal(l.max, 15);
  assert.deepEqual(l.event, { when: 'hoy a las 09:00', title: 'Reunión equipo' });
});

test('nightLine: no events at all', () => {
  const l = nightLine(forecast, [], at('2026-11-28T23:45:00'));
  assert.equal(l.event, null);
});

test('the dot takes the event\'s own colour, else its calendar\'s', () => {
  assert.equal(eventColor({ color: '#42D692', colorEvento: '11' }), '#D50000'); // Tomate
  assert.equal(eventColor({ color: '#42D692', colorEvento: '2' }), '#33B679'); // Salvia
  assert.equal(eventColor({ color: '#42D692', colorEvento: '' }), '#42D692'); // no colour of its own
  assert.equal(eventColor({ color: '#42D692' }), '#42D692'); // an older script
  assert.equal(eventColor({ color: '#4285F4', colorEvento: '#F6BF26' }), '#F6BF26'); // picked in the phone app (an event label)
  assert.equal(eventColor({ color: '#42D692', colorEvento: '99' }), '#42D692');
  const [ev] = parseAgenda({ eventos: [{ titulo: 'x', inicio: '2026-12-04T10:00:00Z', fin: '2026-12-04T11:00:00Z', color: '#42D692', colorEvento: '5' }] });
  assert.equal(ev.color, '#F6BF26');
});
