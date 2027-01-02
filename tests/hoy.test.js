// Today's workout and tasks: what the wall understands of the database's answer (js/hoy.js) and where it goes (js/board.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseHoy, planFor, panelUrl, cleanCode } from '../js/hoy.js';
import { board } from '../js/board.js';

const t = new Date(2027, 0, 11, 8, 5); // a Monday
const answer = (workout, tasks = [], more = {}) => parseHoy({ day: '2027-01-11', workout, tasks, tasksAt: '2027-01-11T05:40:00Z', ...more });
const lift = { label: 'Fuerza A', type: 'lift', exercises: 7, km: null, min: null, done: false };
const TASKS = [{ title: 'Escribir a Ana', project: 'Trabajo', icon: 'email', color: '#1f77d0', date: '2027-01-11' }, { title: 'Pintar', project: 'Barco' }, { title: 'Medir', project: 'Persiana', date: '2027-01-20' }, { title: 'La cuarta', project: 'x' }];

test('a code reads the same however it is typed', () => {
  assert.equal(cleanCode(' abcd-efgo il '), 'ABCDEFG011');
});

test('an answer from a wall that is not paired, or a broken one, is nothing', () => {
  for (const x of [null, undefined, 'x', {}, { day: 'hoy' }]) assert.equal(parseHoy(x), null);
  assert.deepEqual(parseHoy({ day: '2027-01-11', workout: null, tasks: 'x', tasksAt: null }), { day: '2027-01-11', work: null, tasks: [], tasksAt: null });
  assert.equal(answer(lift, [{ title: 'a', color: 'red;}' }]).tasks[0].color, null);
});

test('the workout in a few words', () => {
  const say = (w) => { const p = planFor(answer(w, TASKS), t).work; return [p.title, p.sub, p.icon]; };
  assert.deepEqual(say(lift), ['Fuerza A', '7 ejercicios', 'barbell']);
  assert.deepEqual(say({ ...lift, label: 'Correr y brazos', exercises: 2, km: 5 }), ['Correr y brazos', '2 ejercicios y 5 km', 'barbell']);
  assert.deepEqual(say({ label: 'Padel', type: 'cardio', exercises: 0, min: 90 }).slice(0, 2), ['Padel', '90 min']);
  assert.deepEqual(say({ label: 'Rest', type: 'rest' }), ['Descanso', 'Sin entreno', 'moon']);
  assert.deepEqual(say({ ...lift, done: true }), ['Fuerza A', 'Hecho', 'check']);
});

test('three tasks at most, and "Hoy" only on what is due', () => {
  const p = planFor(answer(lift, TASKS), t);
  assert.deepEqual(p.tasks.map((x) => [x.title, x.icon, x.due]), [['Escribir a Ana', 'mail', true], ['Pintar', 'pencil', false], ['Medir', 'pencil', false]]);
});

test('a task without an icon gets it from what it says', () => {
  const icon = (title) => planFor(answer(null, [{ title }]), t).tasks[0].icon;
  assert.deepEqual(['Llamar al taller', 'Escribir a Ana', 'Preparar la charla', 'Pintar'].map(icon), ['phone', 'mail', 'book', 'pencil']);
});

test('yesterday\'s workout and old tasks are not shown', () => {
  const next = new Date(2027, 0, 12, 0, 3), p = planFor(answer(lift, TASKS), next);
  assert.equal(p.work, null);
  assert.equal(p.tasks.length, 3); // written this morning: they last until the next ones
  assert.equal(planFor(answer(lift, TASKS), new Date(2027, 0, 13, 9)), null);
  assert.equal(planFor(null, t), null);
});

test('a tap goes to the panel, at the task\'s project; a project that is not one is left out', () => {
  const at = (room) => { const p = planFor(answer(lift, [{ title: 'a', room }]), t); return [panelUrl(p.tasks[0].room), panelUrl(p.work.room), panelUrl()]; };
  const P = 'proyectos/?desde=pared';
  assert.deepEqual(at('barco'), [`${P}#barco`, `${P}#fitness`, P]);
  assert.deepEqual(at('"><b>'), [P, `${P}#fitness`, P]);
});

test('nothing left to do: it goes away', () => {
  assert.equal(planFor(answer({ ...lift, done: true }), t), null);
  assert.equal(planFor(answer({ label: 'Rest', type: 'rest' }), t), null);
  assert.ok(planFor(answer(lift), t));
});

test('it takes the free top; with hours in the day it is a strip under the line', () => {
  const plan = planFor(answer(lift, TASKS), t), ev = (h) => ({ title: 'Reunión', start: new Date(2027, 0, 11, h), end: new Date(2027, 0, 11, h + 1), allDay: false, day: '2027-01-11', place: '' });
  const cake = { title: 'Cumple Ana', start: new Date(2027, 0, 11), end: new Date(2027, 0, 12), allDay: true, day: '2027-01-11', place: '' };
  const at = (events, more = {}) => board({ t, calendar: 'ok', events, plan, ...more });
  const quiet = at([cake]);
  assert.deepEqual([quiet.slot.kind, quiet.slot.work.title, quiet.strip], ['plan', 'Fuerza A', null]);
  assert.ok(quiet.pills.some((p) => p.text === 'Cumple Ana')); // still told, by the date
  const busy = at([ev(12)]);
  assert.deepEqual([busy.slot, busy.line.name, busy.strip.tasks.length], [null, 'Hoy', 3]);
  assert.equal(at([cake], { plan: null }).slot.kind, 'allday');
  assert.equal(at([], { calendar: 'loading' }).strip, null);
});
