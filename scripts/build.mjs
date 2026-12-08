#!/usr/bin/env node
/**
 * Erzeugt den Ordner dist/ für GitHub Pages.
 *
 * PseudoRithm braucht eigentlich keinen Build: Die Dateien im Repository sind bereits lauffähig.
 * Der Build kopiert nur, was veröffentlicht werden soll (kein Quellcode der Werkzeuge, keine Tests), legt `.nojekyll` an
 * und erzeugt zusätzlich die Offline-Einzeldatei PseudoRithm-offline.html (zum Herunterladen für Studierende ohne Internet).
 *
 *   node scripts/build.mjs [--out dist]
 */
import { cpSync, mkdirSync, rmSync, writeFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const oi = process.argv.indexOf('--out');
const OUT = resolve(ROOT, oi > 0 ? process.argv[oi + 1] : 'dist');

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const p of ['index.html', 'css', 'js', 'data', 'assets', 'docs/user-guide']) {
  if (existsSync(join(ROOT, p))) cpSync(join(ROOT, p), join(OUT, p), { recursive: true });
}
writeFileSync(join(OUT, '.nojekyll'), '');
const r = spawnSync(process.execPath, [join(ROOT, 'scripts/build-single.mjs'), '--out', join(OUT, 'PseudoRithm-offline.html')], { stdio: 'inherit' });
if (r.status !== 0) process.exit(r.status || 1);

/** Gesamtgröße eines Ordners in Bytes. */
const size = (d) => readdirSync(d, { withFileTypes: true }).reduce((s, e) => s + (e.isDirectory() ? size(join(d, e.name)) : statSync(join(d, e.name)).size), 0);
console.log(`✔ dist/ erzeugt (${(size(OUT) / 1048576).toFixed(1)} MB) → ${OUT}`);
