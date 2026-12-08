import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { loadApp, CORE } from '../helpers/load-app.mjs';

const app = loadApp(CORE);
const examples = app.run('Object.values(EX).filter(e=>!/Syntaxfehler|Nicht deklarierte/.test(e.n)).map(e=>({n:e.n,c:e.c,i:e.i,d:e.d}))');
let javaOk = 0;

for (const ex of examples) {
  test(`JavaScript-Ansicht für „${ex.n}“ ist gültiges JavaScript`, () => {
    app.ctx.__ex = ex;
    const js = app.run('(()=>{const r=compile(__ex.c);return emit(r,"js",{d:__ex.d,vals:__ex.i}).text})()');
    assert.ok(js.length > 20, 'JavaScript leer');
    new vm.Script(js);
  });

  test(`Java-Ansicht und Rückweg Java → Pseudocode für „${ex.n}“`, () => {
    app.ctx.__ex = ex;
    // Einige Beispiele (Heap, Bäume, Hashing …) werden bewusst nicht nach Java übersetzt: emit wirft dann einen JErr mit Erklärung.
    const r = app.run(`(()=>{const r=compile(__ex.c);let ja;
      try{ja=emit(r,"java",{d:__ex.d,vals:__ex.i})}catch(e){if(e instanceof JErr)return{unsupported:e.message};throw e}
      const back=toPseudo(fromJava(ja.text,ja.names));return{java:ja.text,back,errs:compile(back).errs.length}})()`);
    if (r.unsupported) return assert.ok(r.unsupported.length > 10, 'JErr braucht eine verständliche Meldung');
    javaOk++;
    assert.match(r.java, /class|static/);
    assert.equal(r.errs, 0, 'Rückübersetzter Pseudocode hat Fehler:\n' + r.back);
  });
}

test('Die meisten Beispiele lassen sich nach Java übersetzen (Regressionsschutz)', () => {
  assert.ok(javaOk >= 30, `nur ${javaOk} Beispiele nach Java übersetzbar`);
});

test('toPseudo(compile(x)) ist stabil für jedes Beispiel (zweiter Durchlauf ändert nichts)', () => {
  for (const ex of examples) {
    app.ctx.__ex = ex;
    const same = app.run('(()=>{const a=compile(__ex.c);const t1=toPseudo(a.gs);const t2=toPseudo(compile(t1).gs);return t1===t2})()');
    assert.ok(same, ex.n);
  }
});
