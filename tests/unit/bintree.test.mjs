import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { ROOT } from '../helpers/load-app.mjs';

// Baum-Modell der Lernkarte „Binärer Baum“ (js/learning/bintree/view.js) ohne Oberfläche prüfen.
const ctx = vm.createContext({ console });
ctx.window = ctx;
class Err { constructor(m) { this.m = m; } }
ctx.ALK = { X: (s) => String(s), Err, views: {} };
vm.runInContext(readFileSync(join(ROOT, 'js/learning/bintree/view.js'), 'utf8'), ctx);
const BT = ctx.ALK.BT;
const labs = (t, o) => Array.from(BT.order(t, o), (i) => String(t.n[i].lab)).join(' ');

test('Suchbaum aus Schlüsseln: Traversierungen und Höhe', () => {
  const t = BT.fromKeys([8, 3, 10, 1, 6, 14, 4, 7, 13]);
  assert.equal(labs(t, 'pre'), '8 3 1 6 4 7 10 14 13');
  assert.equal(labs(t, 'in'), '1 3 4 6 7 8 10 13 14');
  assert.equal(labs(t, 'post'), '1 4 7 6 3 13 14 10 8');
  assert.equal(BT.height(t, t.root), 3);
  assert.equal(BT.height(t, -1), -1);
});

test('Klammerschreibweise: lesen, schreiben, Fehler', () => {
  const t = BT.parse('A(B(D,E(G,H)),C(,F))');
  assert.equal(BT.toDef(t), 'A(B(D,E(G,H)),C(,F))');
  assert.equal(BT.height(t, t.root), 3);
  assert.equal(BT.depths(t)[t.n.findIndex((x) => x.lab === 'H')], 3);
  assert.equal(labs(BT.parse('−(·(+(3,4),2),5)'), 'post'), '3 4 + 2 · 5 −');
  assert.throws(() => BT.parse('A(B,A)'), Err);
  assert.throws(() => BT.parse('A(B'), Err);
  assert.throws(() => BT.parse('1, 2, 2'), Err);
});

test('Zeichnung enthält jeden Knoten als Kreis', () => {
  const t = BT.parse('1(2(4,5),3(6,7))');
  const svg = BT.svg(t, { dir: true, extra: [{ a: 3, b: 0, cls: 'back' }] });
  assert.equal((svg.match(/<circle /g) || []).length, 7);
  assert.match(svg, /bt-x back/);
});
