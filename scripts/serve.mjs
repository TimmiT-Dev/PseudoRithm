#!/usr/bin/env node
/**
 * Minimaler statischer Entwicklungsserver ohne Abhängigkeiten.
 *
 *   node scripts/serve.mjs                       → http://localhost:8080/
 *   node scripts/serve.mjs --base /PseudoRithm/  → http://localhost:8080/PseudoRithm/   (simuliert GitHub Pages)
 *   node scripts/serve.mjs --dir dist --port 9000
 *
 * Mit --base werden Anfragen außerhalb des Pfads mit 404 beantwortet. So fallen absolute Pfade (/css/...) sofort auf,
 * die unter https://<name>.github.io/PseudoRithm/ nicht funktionieren würden.
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DEFAULT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const arg = (name, dflt) => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : dflt; };
const root = resolve(arg('dir', ROOT_DEFAULT));
const port = Number(arg('port', process.env.PORT || 8080));
let base = arg('base', '/');
if (!base.startsWith('/')) base = '/' + base;
if (!base.endsWith('/')) base += '/';

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.pdf': 'application/pdf',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8', '.md': 'text/markdown; charset=utf-8', '.woff2': 'font/woff2',
};

/**
 * Antwortet auf eine HTTP-Anfrage mit der passenden Datei aus dem Wurzelverzeichnis.
 * @param {import('node:http').IncomingMessage} req
 * @param {import('node:http').ServerResponse} res
 */
async function handle(req, res) {
  const url = new URL(req.url, 'http://localhost');
  let p = decodeURIComponent(url.pathname);
  if (!p.startsWith(base)) { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); return res.end('404 – außerhalb von ' + base); }
  p = p.slice(base.length);
  if (p === '' || p.endsWith('/')) p += 'index.html';
  const file = normalize(join(root, p));
  if (file !== root && !file.startsWith(root + sep)) { res.writeHead(403); return res.end('403'); }
  try {
    const st = await stat(file);
    if (!st.isFile()) throw new Error('keine Datei');
    res.writeHead(200, { 'content-type': MIME[extname(file).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); res.end('404 – ' + p);
  }
}

createServer(handle).listen(port, () => {
  console.log(`PseudoRithm läuft auf http://localhost:${port}${base}   (Ordner: ${root})`);
});
