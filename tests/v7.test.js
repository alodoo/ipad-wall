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
  const amp = (svg) => { const m = svg.match(/class="sea front" d="M\S+ (\S+)Q\S+ (\S+) /); return Number(m[1]) - Number(m[2]); };
  assert.ok(amp(boatArt('verde')) < amp(boatArt('ambar')));
  assert.ok(amp(boatArt('ambar')) < amp(boatArt('rojo')));
});

test('the waves loop without a seam: after sliding one period they still reach past both edges', () => {
  for (const level of ['verde', 'ambar', 'rojo']) {
    const svg = boatArt(level);
    for (const [, d] of svg.matchAll(/class="sea (?:front|back)" d="([^"]+)"/g)) {
      const xs = [...d.matchAll(/[MQT](-?[\d.]+) /g)].map((m) => Number(m[1]));
      const period = xs[2] - xs[0]; // M x0, Q (control), T x0 + period
      assert.ok(xs[0] <= -period + 0.01, `${level}: starts before the left edge`);
      assert.ok(Math.max(...xs) - period >= 120, `${level}: still past the right edge after sliding (${Math.max(...xs)} - ${period})`);
    }
  }
});

test('a redrawn boat carries on where the old one was: every moving part starts from the clock', () => {
  const a = boatArt('ambar', 'rain', new Date(2026, 11, 10, 12, 0, 0));
  const b = boatArt('ambar', 'rain', new Date(2026, 11, 10, 12, 1, 0)); // a minute later
  const delays = (svg) => [...svg.matchAll(/animation-delay:(-?[\d.]+)s/g)].map((m) => Number(m[1]));
  assert.equal(delays(a).length, delays(b).length);
  assert.ok(delays(a).length >= 6); // boat, two seas, two gusts, drops
  delays(a).forEach((d, i) => assert.equal(Math.round((d - delays(b)[i]) * 100) / 100, 60)); // exactly 60 s further on
  assert.match(a, /class="boat" style="animation-delay:-43200.00s"/);
});

test('unknown level falls back to the calm drawing', () => {
  assert.equal(count(boatArt('nada'), 'gust'), 0);
});
