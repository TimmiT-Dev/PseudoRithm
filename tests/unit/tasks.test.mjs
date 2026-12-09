import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { ROOT, scriptOrder } from '../helpers/load-app.mjs';

// „Typische Aufgaben“ und „Weitere Themen“: Datenbestand ohne Oberfläche prüfen.
// Die Module brauchen nur wenig vom Browser (Stil-Element, lokaler Speicher) – das wird hier knapp nachgebildet.
const ctx = vm.createContext({ console });
ctx.window = ctx;
ctx.localStorage = { getItem: () => null, setItem: () => {} };
ctx.document = { readyState: 'complete', getElementById: () => null, createElement: () => ({}), head: { appendChild: () => {} } };
ctx.ALK = { X: (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;') };
for (const p of scriptOrder().filter((p) => /^js\/learning\/(tasks|topics)\//.test(p))) {
  vm.runInContext(readFileSync(join(ROOT, p), 'utf8'), ctx, { filename: p });
}
const ALK = ctx.ALK;
const cardIds = new Set(readdirSync(join(ROOT, 'js/learning/cards')).flatMap((f) =>
  [...readFileSync(join(ROOT, 'js/learning/cards', f), 'utf8').matchAll(/ALK\.add\(\{id:'([a-z0-9]+)'/g)].map((m) => m[1])));
const topicIds = new Set(ALK.topics.list.map((t) => t.id));

test('Alle Aufgaben haben eindeutige IDs und gehören zu vorhandenen Karten', () => {
  const ids = ALK.TK.list.map((t) => t.id);
  assert.equal(new Set(ids).size, ids.length, 'doppelte Aufgaben-ID');
  assert.ok(ids.length >= 150, 'zu wenige Aufgaben: ' + ids.length);
  for (const t of ALK.TK.list) {
    assert.ok(t.for && t.for.length, t.id + ' ohne Zuordnung');
    for (const c of t.for) assert.ok(cardIds.has(c) || topicIds.has(c), `${t.id}: unbekannte Karte ${c}`);
    assert.ok(t.title && t.src && t.parts.length, t.id + ' unvollständig');
  }
});

test('Jeder Aufgabenteil ist in sich stimmig und die Musterlösung besteht die eigene Prüfung', () => {
  for (const t of ALK.TK.list) t.parts.forEach((P, i) => {
    const w = `${t.id} Teil ${i + 1}`;
    assert.ok(P.why || P.sol, w + ': keine Erklärung');
    if (P.t === 'mc') assert.ok(P.a >= 0 && P.a < P.o.length, w);
    else if (P.t === 'multi') assert.ok(P.a.length && P.a.every((k) => k >= 0 && k < P.o.length), w);
    else if (P.t === 'tf') assert.ok(P.s.every((s) => typeof s[1] === 'boolean'), w);
    else if (P.t === 'match') assert.ok(P.s.every((s) => P.o.includes(s[1])), w + ': Antwort nicht in den Optionen');
    else if (P.t === 'fill') for (const f of P.f) assert.ok(ALK.taskSame(String(f[1]), f[1], f[2] || {}), `${w}: ${f[0]}`);
    else if (P.t === 'grid') {
      const width = (P.head || []).length;
      P.rows.forEach((r, ri) => {
        if (width) assert.equal(r.length, width, `${w}: Zeile ${ri + 1} hat ${r.length} statt ${width} Zellen`);
        for (const x of r) if (x && typeof x === 'object') assert.ok(ALK.taskSame(String(x.a), x.a, x), `${w}: ${x.a}`);
      });
      if (P.side) assert.equal(P.side.length, P.rows.length, w);
    } else assert.equal(P.t, 'text', w + ': unbekannte Art ' + P.t);
  });
});

test('Antwortprüfung ist tolerant bei Schreibweisen, aber nicht beliebig', () => {
  const s = ALK.taskSame;
  assert.ok(s('⟨2, 7, 18⟩', '2, 7, 18'));
  assert.ok(s('2 7 18', '2, 7, 18'));
  assert.ok(!s('2, 18, 7', '2, 7, 18'));
  assert.ok(s('0,82', 0.82, { tol: 0.01 }));
  assert.ok(s('theta(n^2)', 'Θ(n²)'));
  assert.ok(s('Θ(n log n)', 'Θ(n lg n)'));
  assert.ok(s('lgn', 'lg n'));
  assert.ok(!s('', 0));
  assert.ok(s('–', 'leer', { alt: ['-', '–'] }));
});

test('Weitere Themen: zwölf Themenkarten, jede mit Erklärung und Aufgaben', () => {
  assert.equal(ALK.topics.list.length, 12);
  for (const t of ALK.topics.list) {
    assert.ok(t.secs.length >= 3, t.id + ': zu wenige Abschnitte');
    assert.ok(ALK.tasksFor(t.id).length >= 3, t.id + ': zu wenige Aufgaben');
  }
});

test('Alle Algorithmen mit Aufgaben auf Übungszetteln haben einen Aufgabenbereich', () => {
  for (const id of ['insertion', 'merge', 'quick', 'binary', 'horspool', 'stack', 'heapbuild', 'avl', 'hashchain', 'hashprobe', 'bfs', 'dijkstra', 'prim', 'kruskal', 'floyd', 'coin', 'knap', 'huffman', 'activity', 'binom', 'mco'])
    assert.ok(ALK.tasksFor(id).length >= 1, id + ' hat keine Aufgaben');
});
