#!/usr/bin/env node
/**
 * End-to-End-Test im echten Browser (Playwright / Chromium).
 *
 * Startet scripts/serve.mjs mit --base /PseudoRithm/ – also genau so, wie die Seite unter GitHub Pages erreichbar ist –
 * und prüft die wichtigsten Funktionen: Editor, Interpreter, JS/Java-Ansicht, Animationen, Lernkarten (alle Karten rechnen,
 * PDF-Export), Test-Modus, Klausur-Generator, Anleitung als PDF, Hell/Dunkel, Speichern/Öffnen, Trennlinien.
 *
 *   npm run test:e2e                 (baut keinen Server um: startet selbst einen auf Port 8099)
 *   BASE_URL=https://name.github.io/PseudoRithm/ npm run test:e2e     (gegen die veröffentlichte Seite)
 *   PW_CHROMIUM=/pfad/zu/chrome npm run test:e2e                         (vorhandenen Browser verwenden)
 *   PW_FULL=1 …                      (zusätzlich: PDF-Export aller 50 Lernkarten in Hell und Dunkel, dauert einige Minuten)
 */
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';

const PORT = 8099;
let BASE = process.env.BASE_URL || `http://localhost:${PORT}/PseudoRithm/`;
let server = null;
if (!process.env.BASE_URL) {
  server = spawn(process.execPath, ['scripts/serve.mjs', '--base', '/PseudoRithm/', '--port', String(PORT)], { stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 700));
}

const results = [];
const problems = [];
/** Führt einen Prüfschritt aus und merkt sich das Ergebnis. */
async function step(name, fn) {
  const t0 = Date.now();
  try { const info = await fn(); results.push(['✔', name, info || '', Date.now() - t0]); }
  catch (e) { results.push(['✖', name, String(e.message || e).split('\n')[0], Date.now() - t0]); problems.push(name); }
}
const assert = (c, m) => { if (!c) throw new Error(m || 'Bedingung verletzt'); };

const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || undefined });
const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 }, acceptDownloads: true });
const page = await ctx.newPage();
const pageErrors = [], failed = [];
page.on('pageerror', (e) => pageErrors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') pageErrors.push('console: ' + m.text()); });
page.on('requestfailed', (r) => failed.push('FAIL ' + r.url()));
page.on('response', (r) => { if (r.status() >= 400) failed.push(`HTTP ${r.status()} ${r.url()}`); });
const tmp = mkdtempSync(join(tmpdir(), 'pr-e2e-'));
/** Wartet auf einen Download, der durch click() ausgelöst wird, und liefert den Dateiinhalt als Buffer. */
async function download(click, timeout = 60000) {
  const [d] = await Promise.all([page.waitForEvent('download', { timeout }), click()]);
  const f = join(tmp, d.suggestedFilename()); await d.saveAs(f);
  return { name: d.suggestedFilename(), buf: readFileSync(f) };
}
const isPdf = (b) => b.subarray(0, 5).toString() === '%PDF-';

await step('Seite lädt unter /PseudoRithm/ ohne Fehler, alle Dateien vorhanden', async () => {
  await page.goto(BASE); await page.waitForTimeout(1500);
  assert(pageErrors.length === 0, 'JS-Fehler: ' + pageErrors.join(' | '));
  assert(failed.length === 0, 'Ladefehler: ' + failed.join(' | '));
  const n = await page.evaluate(() => ({ alk: ALK.defs.length, tm: typeof TM, kg: typeof KG_RUN, ex: Object.keys(EX).length }));
  assert(n.alk === 50 && n.tm === 'object' && n.kg === 'function' && n.ex >= 50, JSON.stringify(n));
  return `${n.alk} Lernkarten, ${n.ex} Beispiele`;
});

await step('Editor + Interpreter: Startbeispiel läuft', async () => {
  await page.click('#bRun'); await page.waitForTimeout(800);
  const out = await page.innerText('#out'); assert(/Erfolgreich beendet/.test(out), out);
});

await step('Alle Beispiele laufen im Editor (Fehlerbeispiele melden Fehler)', async () => {
  const bad = await page.evaluate(async () => {
    const bad = [];
    for (const k of Object.keys(EX)) {
      loadItem(EX[k]); document.querySelector('#bRun').click();
      await new Promise((r) => setTimeout(r, 450));
      const t = document.querySelector('#out').innerText;
      const shouldFail = /Syntaxfehler|Nicht deklarierte/.test(k);
      if (shouldFail ? !/Nicht ausgeführt|✖/.test(t) : !/Erfolgreich beendet/.test(t)) bad.push(k + ': ' + t.slice(0, 80));
    }
    return bad;
  });
  assert(bad.length === 0, bad.join(' | '));
});

await step('JavaScript- und Java-Ansicht, Java-Änderung wandert zurück in den Pseudocode', async () => {
  await page.evaluate(() => loadItem(EX['Insertion Sort']));
  await page.click('#bJs'); await page.waitForTimeout(300);
  assert(/function/.test(await page.innerText('#jsc')), 'JavaScript fehlt');
  await page.click('#bJava'); await page.waitForTimeout(400);
  const java = await page.inputValue('#jta'); assert(/class/.test(java), 'Java fehlt');
  await page.fill('#jta', java.replace(/key/g, 'schluessel')); await page.waitForTimeout(900);
  const ta = await page.inputValue('#ta'); assert(/schluessel/.test(ta), 'Änderung nicht übernommen');
  await page.click('#cls');
});

await step('Animation im Editor: Schritte, Vor/Zurück, Ende', async () => {
  await page.evaluate(() => loadItem(EX['Bubble Sort'])); await page.click('#bRun'); await page.waitForTimeout(1500);
  await page.click('[data-a="end"]'); const st = await page.innerText('#ans'); assert(/Schritt \d+\/\d+/.test(st), st);
  await page.click('[data-a="rst"]'); await page.click('[data-a="fw"]'); assert(/Schritt 1\//.test(await page.innerText('#ans')));
});

await step('Info-Fenster öffnet, Versionsverlauf vorhanden', async () => {
  await page.click('#bInfo'); await page.waitForTimeout(300);
  assert((await page.innerText('#vhist')).includes("Version 28"));
});

await step('Bedienungsanleitung als PDF (Daten werden erst beim Klick nachgeladen)', async () => {
  const before = await page.evaluate(() => window.PR_MANUAL_IMGS === undefined);
  const d = await download(() => page.click('[data-manual]'));
  assert(before, 'Bilder waren schon vor dem Klick geladen'); assert(isPdf(d.buf) && d.buf.length > 500000, 'kein gültiges PDF');
  await page.click('#dx'); return `${(d.buf.length / 1024) | 0} KB`;
});

await step('Lernkarten: alle 50 Karten rechnen mit Zufallseingaben, Kompakt-Ansicht stimmt', async () => {
  const r = await page.evaluate(() => {
    const bad = []; let runs = 0;
    const rnd = (f) => { if (f.t === 'arr') { const k = (f.min || 1) + Math.floor(Math.random() * ((f.max || 10) - (f.min || 1) + 1)); const lo = f.lo === undefined ? 1 : f.lo, hi = Math.min(f.hi === undefined ? 20 : f.hi, lo + 15); return Array.from({ length: k }, () => lo + Math.floor(Math.random() * (hi - lo + 1))); } if (f.t === 'int') return f.lo + Math.floor(Math.random() * (f.hi - f.lo + 1)); return f.def; };
    for (const d of ALK.defs) {
      const m = ALK.META[d.id]; if (!m || !m.p || !m.extra || !m.total) bad.push(d.id + ' META unvollständig');
      for (let t = 0; t < 25; t++) {
        const inp = {}; d.in.forEach((f) => inp[f.id] = t === 0 ? (f.t === 'arr' ? f.def.slice() : f.def) : rnd(f));
        if (d.chk && d.chk(inp)) continue;
        try { const R = new ALK.Rec(d); d.sim(inp, R); R.K = ALK.compact(R); runs++; const S = R.S, K = R.K;
          if (!K.length || K.length > S.length) bad.push(d.id + ' K-Länge');
          if (K.reduce((a, k) => a + (k.n || 1), 0) !== S.length) bad.push(d.id + ' K Summe');
          if (JSON.stringify(K[K.length - 1].c) !== JSON.stringify(S[S.length - 1].c)) bad.push(d.id + ' K Zähler');
        } catch (e) { if (e instanceof ALK.Err) continue; bad.push(d.id + ' ' + (e.message || e)); }
      }
    }
    return { runs, bad: [...new Set(bad)] };
  });
  assert(r.bad.length === 0, r.bad.join(', ')); return `${r.runs} Läufe`;
});

await step('Lernkarte öffnen: Schrittsteuerung, Kompakt/Detail, Geschwindigkeit, Vergleichsansicht', async () => {
  await page.evaluate(() => ALK.open('bubble')); await page.waitForTimeout(500);
  const info = await page.evaluate(() => { const s = ALK.state(); return s; });
  assert(info, 'keine Karte offen');
  await page.evaluate(() => { ALK.go(1); ALK.go(1); }); await page.waitForTimeout(200);
  assert(await page.locator('.lk-seg').count() > 0, 'Kompakt/Detail-Schalter fehlt');
  assert(await page.locator('#lkView').count() > 0, 'Animationsfläche fehlt');
});

await step('Lernkarten-PDF: Karte „Bubble Sort“ wird erzeugt (Hell)', async () => {
  const o = await page.evaluate(async () => { ALK.showCards(['bubble']); const c = ALK.cards()[0]; const r = await ALK.exportPdf([{ d: c.d, R: c.R, texts: c.texts, errs: c.errs }]); return { pages: r.pages, images: r.images, steps: c.R.K.length + 1 }; });
  assert(o.pages >= 1 && o.pages <= 2 && o.images === o.steps, JSON.stringify(o));
});

await step('Typische Aufgaben: Abschnitt aufklappen, Antwort prüfen, Lösung zeigen, PDF mit Lösungen', async () => {
  await page.evaluate(() => ALK.open('insertion')); await page.waitForTimeout(500);
  const r = await page.evaluate(() => {
    const sec = document.querySelector('.lk-tk'); if (!sec) return { err: 'Abschnitt fehlt' };
    sec.open = true; const box = [...sec.querySelectorAll('.lk-tki')].find((b) => b.querySelector('.lk-tkfill input'));
    box.open = true; const p = box.querySelector('.lk-tkfill').closest('.lk-tkp'); const inp = p.querySelector('.lk-tkfill input');
    inp.value = '999999'; inp.dispatchEvent(new Event('input', { bubbles: true })); p.querySelector('[data-act=check]').click();
    const wrong = p.querySelector('.lk-tkres').textContent; p.querySelector('[data-act=sol]').click();
    return { n: sec.querySelectorAll('.lk-tki').length, wrong, sol: !p.querySelector('.lk-tksol').hidden };
  });
  assert(!r.err && r.n >= 5 && /richtig/.test(r.wrong) && r.sol, JSON.stringify(r));
  const o = await page.evaluate(() => { const x = ALK.tasksPdf('insertion', 'Insertion Sort'); return { pages: x.pages, size: x.blob.size }; });
  assert(o.pages >= 3 && o.size > 20000, JSON.stringify(o)); return `${r.n} Aufgaben, PDF ${o.pages} Seiten`;
});

await step('Weitere Themen: Kategorie in der Übersicht, Themenkarte mit Aufgaben, Themen-PDF', async () => {
  await page.evaluate(() => ALK.open()); await page.waitForTimeout(300);
  const n = await page.locator('.lk-tpcat [data-topic]').count(); assert(n === 12, n + ' Themen');
  await page.locator('.lk-tpcat [data-topic="t-growth"]').click(); await page.waitForTimeout(300);
  const t = await page.evaluate(() => ({ secs: document.querySelectorAll('.lk-topic .lk-sec').length, tasks: document.querySelectorAll('.lk-topic .lk-tki').length }));
  assert(t.secs >= 4 && t.tasks >= 10, JSON.stringify(t));
  const pages = await page.evaluate(() => ALK.topics.list.map((x) => ALK.topicPdf(x.id).pages));
  assert(pages.every((p) => p >= 2), pages.join(',')); return `${n} Themen, PDFs ${pages.join('/')} Seiten`;
});

if (process.env.PW_FULL) for (const theme of ['light', 'dark']) {
  await step(`Lernkarten-PDF aller 50 Karten (${theme})`, async () => {
    await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), theme);
    const r = await page.evaluate(async () => { const out = []; for (const d of ALK.defs) { ALK.showCards([d.id]); const c = ALK.cards()[0]; try { const o = await ALK.exportPdf([{ d: c.d, R: c.R, texts: c.texts, errs: c.errs }]); out.push([d.id, o.pages, o.images, c.R.K.length + 1]); } catch (e) { out.push([d.id, 'ERR ' + e.message]); } } return out; });
    const bad = r.filter((x) => typeof x[1] === 'string' || x[1] > 2 || x[2] !== x[3]); assert(bad.length === 0, JSON.stringify(bad)); return r.length + ' Karten';
  });
}

await step('Test-Modus öffnet', async () => {
  await page.evaluate(() => ALK.close && ALK.close());
  await page.evaluate(() => { document.documentElement.setAttribute('data-theme', 'dark'); });
  await page.click('#bTest'); await page.waitForTimeout(800);
  assert(/Test/.test(await page.evaluate(() => document.body.innerText)));
  await page.evaluate(() => TM.close());
  assert(await page.evaluate(() => !document.querySelector('#tm').classList.contains('open')), 'Test-Modus schließt nicht');
});

await step('Klausur-Generator liefert Probeklausur und Musterlösung als PDF', async () => {
  await page.evaluate(() => document.querySelectorAll('.tm-ov,.kg-ov').forEach((e) => e.remove()));
  const files = [];
  const h = (d) => { const f = join(tmp, d.suggestedFilename()); d.saveAs(f).then(() => files.push([d.suggestedFilename(), readFileSync(f)])); };
  page.on('download', h); await page.evaluate(() => KG_RUN(4242, {})); await page.waitForTimeout(30000); page.off('download', h);
  assert(files.length === 2, 'Downloads: ' + files.map((f) => f[0]).join(','));
  assert(files.every(([, b]) => isPdf(b) && b.length > 50000), 'PDFs ungültig');
  await page.evaluate(() => document.querySelectorAll('.kg-ov').forEach((e) => e.remove()));
});

await step('Hell/Dunkel wird umgeschaltet und gemerkt', async () => {
  const t0 = await page.getAttribute('html', 'data-theme'); await page.click('#bTheme');
  const t1 = await page.getAttribute('html', 'data-theme'); assert(t0 !== t1, 'kein Wechsel');
  assert((await page.evaluate(() => localStorage.getItem('pr-theme'))) === t1, 'nicht gespeichert');
  await page.reload(); await page.waitForTimeout(800); assert((await page.getAttribute('html', 'data-theme')) === t1, 'nach Neuladen anderes Thema');
});

await step('Speichern (.txt) und Öffnen einer Datei', async () => {
  await page.evaluate(() => loadItem(EX['Binäre Suche'])); const code = await page.inputValue('#ta');
  const d = await download(() => page.click('#bSave')); assert(/\.txt$/.test(d.name) && d.buf.toString().replace(/\r/g, '').includes(code.split('\n')[0]), d.name);
  await page.setInputFiles('#fIn', { name: 'x.txt', mimeType: 'text/plain', buffer: Buffer.from('MEIN-TEST(n)\nx = n + 1\nreturn x') });
  await page.waitForTimeout(300); assert((await page.inputValue('#ta')).startsWith('MEIN-TEST'));
});

await step('Trennlinien verschieben die Bereiche (Splitter)', async () => {
  const before = await page.evaluate(() => document.querySelector('aside').getBoundingClientRect().width);
  const b = await page.locator('.spv').first().boundingBox();
  await page.mouse.move(b.x + 3, b.y + 200); await page.mouse.down(); await page.mouse.move(b.x + 120, b.y + 200, { steps: 8 }); await page.mouse.up();
  const after = await page.evaluate(() => document.querySelector('aside').getBoundingClientRect().width);
  assert(after > before + 40, `Breite ${before} → ${after}`);
  assert(await page.evaluate(() => !!localStorage.getItem('pr-layout')), 'Layout nicht gespeichert');
});

await step('Keine JavaScript-Fehler während des gesamten Tests', async () => {
  assert(pageErrors.length === 0, pageErrors.slice(0, 3).join(' | ')); assert(failed.length === 0, failed.slice(0, 3).join(' | '));
});

await browser.close(); server && server.kill();
for (const [ok, name, info, ms] of results) console.log(`${ok} ${name}${info ? ' – ' + info : ''} (${(ms / 1000).toFixed(1)} s)`);
console.log(problems.length ? `\n✖ ${problems.length} von ${results.length} Prüfungen fehlgeschlagen` : `\n✔ Alle ${results.length} Prüfungen bestanden`);
process.exit(problems.length ? 1 : 0);
