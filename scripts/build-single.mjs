#!/usr/bin/env node
/**
 * Erzeugt eine einzelne, vollständig eigenständige HTML-Datei (CSS, JavaScript und Handbuch-Daten eingebettet).
 * Sie läuft per Doppelklick (file://) ohne Internet und Server – so wie PseudoRithm früher ausgeliefert wurde.
 *
 *   node scripts/build-single.mjs [--out dist/PseudoRithm-offline.html]
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const oi = process.argv.indexOf('--out');
const OUT = resolve(ROOT, oi > 0 ? process.argv[oi + 1] : 'dist/PseudoRithm-offline.html');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
/** Schützt </script im eingebetteten Code. */
const safe = (s) => s.replace(/<\/script/gi, '<\\/script');

let html = read('index.html');
html = html.replace(/<link rel="stylesheet" href="([^"]+)">\s*/g, (_, h) => `<style data-src="${h}">\n${read(h)}</style>\n`);
const manual = ['data/manual-src.js', 'data/manual-images.js'].map((p) => `<script data-src="${p}">\n${safe(read(p))}</script>`).join('\n');
let first = true;
html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, s) => {
  const pre = first ? manual + '\n' : '';
  first = false;
  return `${pre}<script data-src="${s}">\n${safe(read(s))}\n</script>`;
});
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, html);
console.log(`✔ Einzeldatei: ${OUT} (${(html.length / 1048576).toFixed(1)} MB)`);
