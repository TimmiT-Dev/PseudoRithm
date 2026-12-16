# Übergabe an Claude Code (Stand: 7. Dezember 2026, Version 24)

## Stand
- Projekt vollständig modularisiert (klassische Skripte, kein Bundler), GitHub-Pages-fähig, getestet (`npm run verify` und `npm run test:e2e`, mit `PW_FULL=1` auch alle Karten-PDFs).
- Die App ist funktional identisch mit der früheren Einzeldatei (Version 23). Version 24 ist nur die technische Umstellung.
- Das GitHub-Repository existiert noch nicht: Anleitung in `docs/DEPLOYMENT.md`.

## Erste Schritte in Claude Code
1. Repository klonen/öffnen, `npm install`, `npm run start:pages`.
2. `CLAUDE.md` lesen (Regeln, Zuständigkeiten, Befehle). Bei jeder Änderung `npm run verify`.
3. Bei Oberflächen-/Animationsänderungen zusätzlich `npm run test:e2e` und hell/dunkel im Browser ansehen.

## Arbeitsweise, die der Nutzer gewohnt ist
- Antworten und UI-Texte auf Deutsch.
- Jede inhaltliche Änderungsrunde: Versionsverlauf ergänzen (`index.html` → `#vhist`, `docs/CHANGELOG.md`, `package.json`), Anleitung neu erzeugen (`tools/manual`, `VERSION` anheben).
- Lernkarten-Animationen: Pfeile bleiben bei Wiedergabe so lange stehen wie „langsam“ (`delay()` in `js/learning/core.js`); Karten können `spd:'slow'` als Standardtempo setzen.
- Algorithmen und Zählwerte nie ändern, wenn nur die Darstellung gemeint ist.

## Offene Punkte / Ideen
- Version 31: Karten „Ungerichteter Graph“ (`ugraph`) und „Tiefensuche (DFS)“ (`dfs`) in `graph-basics.js` (Hilfen als `ALK.GU`, neue Kantenfarben `hv`/`hq` in `core.js`), „Brute Force“ (`brute`) in `brute-force.js`, Aufgaben in `tasks/pool-graphs-brute.js`. Die Bedienungsanleitung erwähnt sie noch nicht.
- Version 30: Sieben Baustein-Karten aus 9A/9B (`greedy-parts.js`, `lecture9-parts.js`; Graph-Hilfen aus `lecture9-graphs.js` über `ALK.G9`). Für sie gibt es noch keine „Typischen Aufgaben“; die Bedienungsanleitung erwähnt sie noch nicht.
- Version 29: Neue Karte „Binärer Baum“ mit Zusatzabschnitten (d.more → „1a Wissen kompakt“, „1b Baum-Labor“). Das Karten-PDF dieser Karte hat 3 Seiten (sonst höchstens 2), weil Wissen kompakt mitgedruckt wird; das Labor ist nur am Bildschirm. Die Bedienungsanleitung beschreibt die Karte noch nicht.
- Version 28: Die Bedienungsanleitung (`tools/manual`) beschreibt „Typische Aufgaben“ und „Weitere Themen“ noch nicht; sie braucht Python + Playwright zum Neuerzeugen.
- Testat-Aufgaben mit unlesbaren Bildern (Testat 5 Frage 5, Testat 6 Frage 12) sind nicht übernommen; einige Testat-Zahlen sind ergänzt und in der Aufgabe gekennzeichnet.
- Lizenz wählen (`LICENSE`, `package.json`), Urheberrechte der Vorlesungsinhalte prüfen.
- Ungenutzt: `saveTxt` (js/ui/file-io.js), `fixLog` (js/export/java-parser.js).
- JSDoc für innere Funktionen der großen Module (learning, tests, exams) ist nur teilweise vorhanden.
- Optional: `tools/manual` in Node umschreiben, `d…0`-Rückfallfunktionen der Editor-Animation prüfen.
- Alte Dateien außerhalb des Repos (`PseudoRithm.html` V23, `*_build/`) sind überholt.
