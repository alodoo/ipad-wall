// Changing and deleting an event from the wall
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canEdit, fromForm, changed, deleteQuery, editQuery, problem, dateValue, timeValue } from '../js/eventedit.js';
import { parseAgenda } from '../js/agenda.js';

const ev = { id: 'abc@google.com', title: 'Pádel', start: new Date(2026, 11, 9, 18, 0), end: new Date(2026, 11, 9, 19, 30), allDay: false };
const day = { id: 'd1', title: 'Cumple Ana', start: new Date(2026, 11, 10), end: new Date(2026, 11, 11), allDay: true };

test('only events with an id from calendars that can be changed', () => {
  assert.equal(canEdit(ev), true);
  assert.equal(canEdit({ ...ev, id: '' }), false);
  assert.equal(canEdit({ ...ev, editable: false }), false);
  const [p] = parseAgenda({ eventos: [{ titulo: 'X', inicio: '2026-12-09T10:00:00Z', fin: '2026-12-09T11:00:00Z', id: 'x1', repite: true, editable: false }] });
  assert.deepEqual([p.id, p.recurring, p.editable], ['x1', true, false]);
  const [old] = parseAgenda({ eventos: [{ titulo: 'X', inicio: '2026-12-09T10:00:00Z', fin: '2026-12-09T11:00:00Z' }] });
  assert.equal(canEdit(old), false); // the older script sends no id: no ⋯
});

test('the form: same values give no change; new title, day and times', () => {
  const same = fromForm(ev, { title: 'Pádel', day: dateValue(ev.start), from: timeValue(ev.start), to: timeValue(ev.end) });
  assert.equal(changed(ev, same), false);
  const n = fromForm(ev, { title: ' Pádel con Luis ', day: '2026-12-11', from: '19:15', to: '20:45' });
  assert.equal(n.title, 'Pádel con Luis');
  assert.equal(n.start.toString(), new Date(2026, 11, 11, 19, 15).toString());
  assert.equal(n.end.toString(), new Date(2026, 11, 11, 20, 45).toString());
  assert.equal(changed(ev, n), true);
  // the end before the start: it ends after midnight; no end: same length as before
  assert.equal(fromForm(ev, { title: 'Cena', day: '2026-12-09', from: '22:00', to: '00:30' }).end.toString(), new Date(2026, 11, 10, 0, 30).toString());
  assert.equal(fromForm(ev, { title: 'Pádel', day: '2026-12-09', from: '17:00', to: '' }).end.toString(), new Date(2026, 11, 9, 18, 30).toString());
  assert.equal(fromForm(ev, { title: '  ', day: '2026-12-09', from: '17:00' }).error, 'Falta el título.');
  assert.equal(fromForm(ev, { title: 'A', day: '', from: '17:00' }).error, 'Falta el día.');
  assert.equal(fromForm(ev, { title: 'A', day: '2026-12-09', from: '' }).error, 'Falta la hora.');
});

test('all-day events move by day and keep their length', () => {
  const n = fromForm(day, { title: 'Cumple Ana', day: '2026-12-12' });
  assert.deepEqual([n.allDay, n.days, dateValue(n.start), dateValue(n.end)], [true, 1, '2026-12-12', '2026-12-13']);
  assert.match(editQuery(day, n), /^cambia=d1&inicio=.*&titulo=Cumple%20Ana&dia=2026-12-12&dias=1$/);
});

test('what goes to the script, and what is said when it fails', () => {
  assert.equal(deleteQuery(ev), `borra=abc%40google.com&inicio=${encodeURIComponent(ev.start.toISOString())}`);
  const n = fromForm(ev, { title: 'Pádel', day: '2026-12-09', from: '18:30', to: '20:00' });
  assert.equal(editQuery(ev, n), `cambia=abc%40google.com&inicio=${encodeURIComponent(ev.start.toISOString())}&titulo=P%C3%A1del&empieza=${encodeURIComponent(n.start.toISOString())}&acaba=${encodeURIComponent(n.end.toISOString())}`);
  assert.match(problem(null), /conexión/);
  assert.match(problem({ eventos: [] }), /script nuevo/);
  assert.match(problem({ error: 'no-encontrado' }), /ya no está/);
  assert.match(problem({ error: 'You do not have permission to modify this event' }), /no es tuyo/);
});
