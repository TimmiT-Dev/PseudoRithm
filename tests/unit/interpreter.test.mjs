import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadApp, CORE, execute } from '../helpers/load-app.mjs';

const app = loadApp(CORE);
const examples = app.run('Object.values(EX).map(e=>({n:e.n,c:e.c,i:e.i}))');
const EXPECT_SYNTAX_ERROR = /Syntaxfehler|Nicht deklarierte Variable/;

test('Beispielkatalog ist vorhanden', () => {
  assert.ok(examples.length >= 50, `nur ${examples.length} Beispiele`);
});

for (const ex of examples) {
  test(`Beispiel „${ex.n}“ wird übersetzt und ausgeführt`, () => {
    const r = execute(app, ex.c, ex.i);
    if (EXPECT_SYNTAX_ERROR.test(ex.n)) return assert.ok(r.errs.length > 0, 'Fehlerbeispiel muss Fehler melden');
    assert.deepEqual(r.errs, [], 'keine Syntaxfehler erwartet');
    const last = r.msgs[r.msgs.length - 1];
    assert.ok(last && last.t === 'd', 'Programm muss mit „fertig“ (t=d) enden, war: ' + JSON.stringify(last && { t: last.t, m: last.m }));
  });
}

test('INSERTION-SORT sortiert das Eingabefeld', () => {
  const code = 'INSERTION-SORT(A)\nfor j = 1 to length(A) - 1\n    key = A[j]\n    i = j - 1\n    while i >= 0 and A[i] > key\n        A[i + 1] = A[i]\n        i = i - 1\n    A[i + 1] = key';
  const r = execute(app, code, { A: '[5,2,4,6,1,3]' });
  assert.deepEqual(r.errs, []);
  assert.deepEqual(Array.from(r.args[0]), [1, 2, 3, 4, 5, 6]);
});

test('Rekursion: Fakultät liefert 120', () => {
  const r = execute(app, 'FAK(n)\nif n <= 1\n    return 1\nreturn n * FAK(n - 1)', { n: '5' });
  const done = r.msgs.find((m) => m.t === 'd');
  assert.equal(String(done.r), '120');
});

test('Endlosschleife wird abgebrochen (Schleifenlimit)', () => {
  const r = execute(app, 'LOOP()\nx = 1\nwhile x > 0\n    x = x + 1', {});
  const err = r.msgs.find((m) => m.t === 'e');
  assert.ok(err, 'Fehlermeldung erwartet');
});

test('Syntaxfehler werden mit Zeilennummer gemeldet', () => {
  const r = app.run('compile("F(n)\\nfor i = 1\\n    x = 1")');
  assert.ok(r.errs.length > 0);
  assert.ok(r.errs.every((e) => Number.isInteger(e.line) && e.msg));
});
