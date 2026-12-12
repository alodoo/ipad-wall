// Navidad en la pared: fechas, cuenta atrás, vuelos y dibujos
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { season, countdown, flightMinute, staysAwake, fireworksNow, festMark, sleighArt, camelsArt, snowHtml, fireworksHtml } from '../js/xmas.js';
import { boatArt } from '../js/cards.js';

const at = (y, m, d, h = 12, min = 0) => new Date(y, m - 1, d, h, min);

test('the season: Papá Noel from 6 to 25 December, the Kings until 6 January, nothing the rest of the year', () => {
  assert.equal(season(at(2026, 12, 5)), null);
  assert.equal(season(at(2026, 12, 6)).kind, 'santa');
  assert.equal(season(at(2026, 12, 25, 23, 59)).kind, 'santa');
  assert.equal(season(at(2026, 12, 26)).kind, 'reyes');
  assert.equal(season(at(2027, 1, 6, 23)).kind, 'reyes');
  assert.equal(season(at(2027, 1, 7)), null);
  assert.equal(season(at(2027, 5, 14)), null);
});

test('the sign by the date counts down to Nochebuena, Nochevieja and Reyes', () => {
  const text = (...a) => countdown(at(...a))?.text;
  assert.equal(text(2026, 12, 12), '12 días para Nochebuena');
  assert.equal(text(2026, 12, 22), '2 días para Nochebuena');
  assert.equal(text(2026, 12, 23), 'Mañana es Nochebuena');
  assert.equal(text(2026, 12, 24), 'Hoy es Nochebuena');
  assert.equal(text(2026, 12, 25), '¡Feliz Navidad!');
  assert.equal(text(2026, 12, 26), '5 días para Nochevieja');
  assert.equal(text(2026, 12, 29), '2 días para Nochevieja');
  assert.equal(text(2026, 12, 30), 'Mañana es Nochevieja');
  assert.equal(text(2026, 12, 31, 18), 'Hoy es Nochevieja');
  assert.equal(text(2026, 12, 31, 23, 40), 'Campanadas en 20 min');
  assert.equal(text(2026, 12, 31, 23, 59), 'Campanadas en 1 min');
  assert.equal(text(2027, 1, 1, 0, 2), '¡Feliz 2027!');
  assert.equal(text(2027, 1, 2), '4 días para Reyes');
  assert.equal(text(2027, 1, 4), '2 días para Reyes');
  assert.equal(text(2027, 1, 5), 'Mañana es Reyes');
  assert.equal(text(2027, 1, 6), '¡Feliz día de Reyes!');
  assert.equal(countdown(at(2026, 11, 30)), null);
});

test('flights at :15 and :45, every 10 minutes on Nochebuena; awake and fireworks at New Year', () => {
  assert.equal(flightMinute(at(2026, 12, 12, 19, 15)), true);
  assert.equal(flightMinute(at(2026, 12, 12, 19, 45)), true);
  assert.equal(flightMinute(at(2026, 12, 12, 19, 25)), false);
  assert.equal(flightMinute(at(2026, 12, 24, 19, 25)), true);
  assert.equal(flightMinute(at(2027, 3, 1, 19, 15)), false);
  assert.equal(staysAwake(at(2026, 12, 31, 22, 59)), false);
  assert.equal(staysAwake(at(2026, 12, 31, 23, 0)), true);
  assert.equal(staysAwake(at(2027, 1, 1, 0, 29)), true);
  assert.equal(staysAwake(at(2027, 1, 1, 0, 30)), false);
  assert.equal(fireworksNow(at(2027, 1, 1, 0, 0)), true);
  assert.equal(fireworksNow(at(2027, 1, 1, 0, 5)), false);
  assert.equal(fireworksNow(at(2026, 12, 31, 23, 59)), false);
});

test('marks on the day line: a star on Nochebuena, the campanadas on Nochevieja', () => {
  assert.deepEqual(festMark(at(2026, 12, 24)), { hour: 21, icon: 'star', label: 'Nochebuena' });
  assert.equal(festMark(at(2026, 12, 31)).label, 'Campanadas');
  assert.equal(festMark(at(2026, 12, 25)), null);
});

test('the drawings: a sleigh with three reindeer, three Kings on camels with the star, snow, fireworks, lights on the boat', () => {
  assert.equal((sleighArt().match(/class="xm-rd"/g) ?? []).length, 3);
  assert.equal((camelsArt().match(/class="xm-legs a slow"/g) ?? []).length, 3);
  assert.match(camelsArt(), /class="xm-star"/);
  assert.equal((snowHtml().match(/<i /g) ?? []).length, 28);
  assert.equal(snowHtml(), snowHtml()); // the same flakes every time
  assert.equal((fireworksHtml().match(/class="xm-burst"/g) ?? []).length, 6);
  assert.equal((boatArt('verde', null, new Date(), { lights: true }).match(/class="xm-light"/g) ?? []).length, 12);
  assert.doesNotMatch(boatArt('verde'), /xm-light/);
});
