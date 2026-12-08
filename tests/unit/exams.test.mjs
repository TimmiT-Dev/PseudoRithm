import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from '../helpers/load-app.mjs';

// Klausur-Generator ohne Oberfläche: PDF-Motor, Aufgabenpools und Zusammenstellung.
const app = loadApp((p) => /^js\/(export\/pdf-engine|exams\/(question-pool-.|exam-core))\.js$/.test(p));

test('Jede Klausur hat genau 100 Punkte und ist bei gleichem Startwert identisch', () => {
  for (let s = 1; s <= 25; s++) {
    app.ctx.__s = s * 7919;
    const a = app.run('JSON.stringify(KC.compose(__s,{}).tasks.map(t=>[t.name,t.pts]))');
    const b = app.run('JSON.stringify(KC.compose(__s,{}).tasks.map(t=>[t.name,t.pts]))');
    assert.equal(a, b, 'nicht reproduzierbar bei Startwert ' + app.ctx.__s);
    const sum = JSON.parse(a).reduce((x, t) => x + t[1], 0);
    assert.equal(sum, 100, 'Punktesumme ' + sum + ' bei Startwert ' + app.ctx.__s);
  }
});

test('Aufgabenpool ist groß genug und jede Aufgabe hat einen Generator', () => {
  assert.ok(app.run('KG.POOL.length') >= 30);
  assert.ok(app.run('KG.POOL.every(m=>typeof m.gen==="function")'));
});
