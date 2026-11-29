import { test } from 'node:test';
import assert from 'node:assert/strict';
import { boatArt } from '../js/cards.js';

const count = (html, cls) => (html.match(new RegExp(`class="${cls}"`, 'g')) || []).length;

test('calm green day: no wind, one gentle wave line', () => {
  const svg = boatArt('verde');
  assert.match(svg, /class="boat-art verde"/);
  assert.equal(count(svg, 'gust'), 0);
  assert.equal(count(svg, 'sea back'), 0);
  assert.equal(count(svg, 'sea front'), 1);
});

test('amber day: a little wind and two wave lines', () => {
  const svg = boatArt('ambar');
  assert.equal(count(svg, 'gust'), 2);
  assert.equal(count(svg, 'sea back'), 1);
});

test('red day: more wind and a reefed mainsail', () => {
  const svg = boatArt('rojo');
  assert.equal(count(svg, 'gust'), 4);
  assert.match(svg, /M59 27V46H48Z/);
  assert.doesNotMatch(boatArt('ambar'), /M59 27V46H48Z/);
});

test('waves on rough days are taller than on calm ones', () => {
  const amp = (svg) => { const m = svg.match(/class="sea front" d="M0 (\S+)Q\S+ (\S+) /); return Number(m[1]) - Number(m[2]); };
  assert.ok(amp(boatArt('verde')) < amp(boatArt('ambar')));
  assert.ok(amp(boatArt('ambar')) < amp(boatArt('rojo')));
});

test('unknown level falls back to the calm drawing', () => {
  assert.equal(count(boatArt('nada'), 'gust'), 0);
});
