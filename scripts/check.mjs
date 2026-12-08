#!/usr/bin/env node
/**
 * Statische Prüfung des Projekts (ohne Browser). Läuft lokal (`npm run check`) und in GitHub Actions.
 *
 * Geprüft wird:
 *  1. Jede Datei in js/ und data/ ist syntaktisch gültiges JavaScript.
 *  2. Jedes <script src> und <link href> in index.html verweist per RELATIVEM Pfad auf eine vorhandene Datei
 *     (absolute Pfade wie /css/main.css würden unter https://…github.io/PseudoRithm/ ins Leere laufen).
 *  3. Keine verwaisten Skripte: alles in js/ und data/ ist in index.html eingebunden (Ausnahme: data/manual-*.js, wird bei Bedarf nachgeladen).
 *  4. Keine doppelten globalen const/let/class-Namen über alle klassischen Skripte (das wäre zur Laufzeit ein SyntaxError).
 *  5. Keine Backup-/Temp-Dateien, keine absoluten Rechnerpfade, keine offensichtlichen Geheimnisse, keine Datei über 50 MB.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, resolve, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'acorn';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const errors = [];
const warnings = [];
const fail = (m) => errors.push(m);

/** Listet alle Dateien unter einem Ordner rekursiv auf (relative Pfade mit /). */
function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    if (['node_modules', '.git', 'dist'].includes(n)) continue;
    const p = join(dir, n);
    statSync(p).isDirectory() ? walk(p, out) : out.push(relative(ROOT, p).split(sep).join('/'));
  }
  return out;
}
const files = walk(ROOT);
const jsFiles = files.filter((f) => /^(js|data)\/.*\.js$/.test(f));

// 1) Syntax (Parser: acorn, als klassisches Skript – so wie der Browser die Dateien lädt)
/** @type {Map<string, object>} Syntaxbaum je Datei */
const ast = new Map();
for (const f of jsFiles) {
  try { ast.set(f, parse(readFileSync(join(ROOT, f), 'utf8'), { ecmaVersion: 'latest', sourceType: 'script', allowHashBang: true })); }
  catch (e) { fail(`Syntaxfehler in ${f}: ${e.message}`); }
}

// 2) index.html: relative Pfade, Dateien vorhanden
const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
const refs = [...html.matchAll(/<(?:script|link)\b[^>]*?(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
const scriptRefs = [...html.matchAll(/<script\b[^>]*?src="([^"]+)"/g)].map((m) => m[1]);
for (const r of refs) {
  if (/^(https?:)?\/\//.test(r)) { fail(`index.html: externe Adresse ${r} (die App muss offline/statisch laufen)`); continue; }
  if (r.startsWith('/')) { fail(`index.html: absoluter Pfad ${r} – unter GitHub Pages (/PseudoRithm/) nicht lauffähig, relativ schreiben`); continue; }
  if (!existsSync(join(ROOT, r))) fail(`index.html: Datei fehlt: ${r}`);
}

// 3) Verwaiste Skripte
const lazy = /^data\/manual-(src|images)\.js$/;
for (const f of jsFiles) if (!scriptRefs.includes(f) && !lazy.test(f)) fail(`Nicht in index.html eingebunden: ${f}`);

// 4) Globale Namen: const/let/class dürfen nur einmal vorkommen (sonst SyntaxError beim Laden),
//    function/var nur einmal, weil sonst ein Modul ein anderes unbemerkt überschreibt.
const seen = new Map();
for (const r of scriptRefs) {
  const tree = ast.get(r);
  if (!tree) continue;
  for (const node of tree.body) {
    const names = node.type === 'VariableDeclaration'
      ? node.declarations.flatMap((d) => collect(d.id))
      : (node.type === 'FunctionDeclaration' || node.type === 'ClassDeclaration') && node.id ? [node.id.name] : [];
    for (const n of names) {
      if (seen.has(n)) fail(`Doppelte globale Deklaration „${n}“ in ${r} und ${seen.get(n)}`);
      else seen.set(n, r);
    }
  }
}
/** Namen aus einem Deklarationsmuster (auch Destrukturierung). */
function collect(p) {
  if (p.type === 'Identifier') return [p.name];
  if (p.type === 'ObjectPattern') return p.properties.flatMap((x) => collect(x.value || x.argument));
  if (p.type === 'ArrayPattern') return p.elements.filter(Boolean).flatMap(collect);
  if (p.type === 'AssignmentPattern') return collect(p.left);
  if (p.type === 'RestElement') return collect(p.argument);
  return [];
}

// 5) Hygiene
for (const f of files) {
  if (/\.(bak|orig|tmp|swp|log)$|~$|\.DS_Store$/.test(f)) fail(`Temporäre Datei im Projekt: ${f}`);
  if (statSync(join(ROOT, f)).size > 50 * 1024 * 1024) fail(`Datei zu groß für GitHub (>50 MB): ${f}`);
}
for (const f of files.filter((x) => /\.(js|mjs|html|css|md|json|yml)$/.test(x) && !/^data\/manual-images\.js$/.test(x) && x !== 'package-lock.json')) {
  const t = readFileSync(join(ROOT, f), 'utf8');
  if (/(\/mnt\/user-data|\/home\/claude|[A-Z]:\\Users\\)/.test(t) && f !== 'scripts/check.mjs') fail(`Absoluter Rechnerpfad in ${f}`);
  if (/(ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|sk-[A-Za-z0-9]{32,})/.test(t) && f !== 'scripts/check.mjs') fail(`Mögliches Geheimnis in ${f}`);
}
if (!existsSync(join(ROOT, '.gitignore'))) fail('.gitignore fehlt');

console.log(`${jsFiles.length} JavaScript-Dateien, ${scriptRefs.length} Skripte in index.html, ${seen.size} globale Namen geprüft.`);
warnings.forEach((w) => console.warn('⚠', w));
if (errors.length) { console.error('\n' + errors.map((e) => '✖ ' + e).join('\n')); process.exit(1); }
console.log('✔ Alle Prüfungen bestanden.');
