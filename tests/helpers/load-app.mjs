/**
 * Lädt die reinen Logik-Module von PseudoRithm (ohne Oberfläche) in einen Node-vm-Kontext.
 * Die Dateien sind klassische Browser-Skripte; sie teilen sich – wie im Browser – einen globalen Gültigkeitsbereich.
 * Die Reihenfolge wird direkt aus index.html gelesen, damit Test und App nie auseinanderlaufen.
 */
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

export const ROOT = resolve(fileURLToPath(new URL('../..', import.meta.url)));

/** Alle <script src>-Pfade aus index.html in Ladereihenfolge. */
export function scriptOrder() {
  const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
  return [...html.matchAll(/<script\b[^>]*?src="([^"]+)"/g)].map((m) => m[1]);
}

/**
 * Erzeugt einen Kontext und führt die angegebenen Skripte nacheinander aus.
 * @param {(path:string)=>boolean} filter welche Skripte geladen werden
 * @returns {{ctx: object, run: (code:string)=>any}} run wertet Ausdrücke im Kontext aus
 */
export function loadApp(filter) {
  const ctx = vm.createContext({ console, setTimeout, clearTimeout, setInterval, clearInterval });
  ctx.window = ctx;
  ctx.self = ctx;
  for (const p of scriptOrder().filter(filter)) {
    vm.runInContext(readFileSync(join(ROOT, p), 'utf8'), ctx, { filename: p });
  }
  return { ctx, run: (code) => vm.runInContext(code, ctx) };
}

/** Kern der Sprache: Lexer, Parser, Code-Erzeugung, Analyse, Beispiele, Java/Pseudocode-Umwandlung, Worker-Quelltext. */
export const CORE = (p) => /^(js\/pseudocode\/|js\/analysis\/|data\/(examples|reference-cards|grammar)\.js|js\/export\/(code-emitters|java-parser|to-pseudo)\.js)/.test(p);

/**
 * Führt ein übersetztes Programm so aus wie der Web Worker der App (gleicher Quelltext WK).
 * @param {{run:Function}} app Ergebnis von loadApp
 * @param {string} code Pseudocode
 * @param {Object<string,string>} vals Eingaben als JSON-Texte (wie im Eingabefeld)
 * @returns {{errs:Array, msgs:Array}} Syntaxfehler und alle Nachrichten des Workers (o = Ausgabe, d = fertig, e = Fehler)
 */
export function execute(app, code, vals = {}) {
  const r = app.run(`compile(${JSON.stringify(code)})`);
  if (r.errs.length) return { errs: r.errs, msgs: [] };
  const msgs = [];
  const w = vm.createContext({ console, Math, JSON, Array, Object, Number, String, Map, Set, Error, structuredClone, isFinite, isNaN, parseInt, parseFloat, Infinity, NaN, undefined });
  w.self = w;
  w.postMessage = (m) => msgs.push(m);
  vm.runInContext(app.run('WK'), w);
  const args = r.entry.params.map((p) => JSON.parse(vals[p]));
  const entry = app.run(`fid(${JSON.stringify(r.entry.name)})`);
  w.onmessage({ data: { js: r.js, entry, nm: r.entry.name, args } });
  return { errs: [], msgs, args };
}
