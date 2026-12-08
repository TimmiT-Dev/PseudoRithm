import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadApp, CORE } from '../helpers/load-app.mjs';

const app = loadApp(CORE);
const O = (code) => app.run(`(()=>{const a=analyze(compile(${JSON.stringify(code)}));return{o:fmt(a.c),conf:a.conf}})()`);

test('Eine einfache Schleife ist O(n)', () => {
  assert.equal(O('S(A)\ns = 0\nfor i = 0 to length(A) - 1\n    s = s + A[i]\nreturn s').o, 'O(n)');
});
test('Zwei verschachtelte Schleifen sind O(n²)', () => {
  assert.equal(O('P(A)\nfor i = 0 to length(A) - 1\n    for j = 0 to length(A) - 1\n        x = A[i] + A[j]').o, 'O(n²)');
});
test('Halbieren in einer while-Schleife ist O(log n)', () => {
  assert.equal(O('H(n)\nwhile n > 1\n    n = floor(n / 2)').o, 'O(log n)');
});
test('Jedes Beispiel liefert eine Komplexitätsangabe ohne Ausnahme', () => {
  const n = app.run('Object.values(EX).filter(e=>!/Syntaxfehler|Nicht deklarierte/.test(e.n)).map(e=>{const a=analyze(compile(e.c));return typeof fmt(a.c)==="string"&&[0,1,2].includes(a.conf)}).every(Boolean)');
  assert.ok(n);
});
