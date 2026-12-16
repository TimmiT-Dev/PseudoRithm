# CLAUDE.md – Leitfaden für Claude Code

## Was ist PseudoRithm?

Lern-IDE für Pseudocode (Vorlesung *Algorithmen und Datenstrukturen*, A205, W.-G. Bleek). Editor + Interpreter, Animationen, 50 Lernkarten, Test-Modus, Klausur-Generator, PDF-Exporte. **Oberfläche und Texte sind Deutsch** – Kommentare, Meldungen und Antworten an den Nutzer bitte ebenfalls auf Deutsch.

## Technik

- Statische Web-App: HTML + CSS + **klassische** JavaScript-Dateien (kein ES-Module, kein Framework, kein Bundler, kein Backend).
- Alle Skripte teilen sich den globalen Gültigkeitsbereich und werden in `index.html` **in fester Reihenfolge** geladen. Top-Level-`const`/`let`/`class`/`function` sind damit globale Namen und dürfen **nicht doppelt** vorkommen (`npm run check` prüft das).
- Große Module (`js/learning/`, `js/tests/`, `js/exams/`) kapseln sich selbst in `(function(){…})()` und tauschen Daten über `window.ALK`, `window.TM`, `window.KG`, `window.KC`, `window.PDF_ENGINE` aus.
- Node.js dient nur als Werkzeug (Server, Prüfung, Tests, Build).
- Es gibt kein Backend. Nichts darf `fetch`/XHR auf eigene Server brauchen. Daten, die erst bei Bedarf geladen werden, sind Skriptdateien (`data/manual-*.js`), damit auch `file://` funktioniert.

## Aufbau und Zuständigkeiten

| Ordner/Datei | Verantwortung |
| --- | --- |
| `index.html` | Gerüst (Kopfzeile, Seitenleiste, Editor, Konsolen, Dialog) und **Skript-Reihenfolge** |
| `js/pseudocode/` | `lexer` → `parser` → `codegen` → `compiler` (`compile(src)`); `worker-source.js` = Quelltext des Web Workers (`WK`) |
| `js/analysis/complexity.js` | `analyze(r)`, `fmt(c)` |
| `js/export/code-emitters.js`, `java-parser.js`, `to-pseudo.js` | `emit` (JS/Java), `fromJava`, `toPseudo` |
| `js/export/pdf-engine.js` | `window.PDF_ENGINE` – gemeinsamer PDF-Motor (Klausur **und** Lernkarten) |
| `js/export/manual-pdf.js` | `MP.build` und `dlManual` (Bedienungsanleitung) |
| `js/ui/*` | Editor, Ausführen (`run`), Code-Ansichten, Beispiele-Menü, Info-Fenster, Datei-Ein/Ausgabe, Theme, Splitter |
| `js/visualizations/editor-animation.js` | Animation unter dem Editor; nutzt `ALK.renderViews` der Lernkarten, alter Zeichencode (`d…0`) bleibt als Rückfall |
| `js/learning/core.js` | Lernkarten-Framework: `window.ALK`, `Rec` (Schrittaufzeichnung), Ansichten-Register `RV`, `Card`, Player |
| `js/learning/cards/*` | Karteninhalte je Themengebiet (`ALK.add`), u. a. `greedy.js` (Vorlesung 9A), `greedy-parts.js` (Münzwechsel gierig, Huffman kodieren/dekodieren), `lecture9-graphs.js` (Dijkstra, Prim, Kruskal; Hilfen als `ALK.G9`) und `lecture9-parts.js` (INITIALIZE-SINGLE-SOURCE, RELAX, Dijkstra ohne DECREASE-KEY, Min-Prioritätswarteschlange, Union-Find), `graph-basics.js` (Ungerichteter Graph, Tiefensuche; Hilfen als `ALK.GU`) und `brute-force.js` (Brute Force: 2ⁿ, n!, Zeit) |
| `js/learning/bintree/*` | Lernkarte „Binärer Baum“: `view.js` (Baum-Modell `ALK.BT`, runde Knoten als SVG, Ansicht `btree`, Abspieler), `lab.js` (Baum-Labor). Karten können mit `d.more` Zusatzabschnitte „1a/1b“ bekommen (core.js) |
| `js/learning/metadata.js` | Zentrale Metadaten (Speicherkomplexität, Vergleich) |
| `js/learning/pdf-export.js` | Lernkarte → PDF (**liefert nur Daten an den PDF-Motor**, zeichnet nichts selbst) |
| `js/learning/tasks/*` | „Typische Aufgaben“: `engine.js` (Register `ALK.addTasks`/`tasksFor`, Darstellung, Prüfen), `pdf.js` (Aufgaben-PDF), `pool-*.js` (Aufgaben aus Zetteln/Testaten) |
| `js/learning/topics/*` | „Weitere Themen“: eigenes Register `ALK.topics` (nicht in `ALK.defs`!), Themenkarten `cards-a.js`/`cards-b.js` |
| `js/tests/*` | Test-Modus (`window.TM`): Aufgabentypen, Zusammenstellung, Oberfläche, PDF |
| `js/exams/*` | Klausur-Generator: Pools (`KG.POOL`), `KC.compose`, `KC.buildPdfs`, Oberfläche |
| `data/` | Beispielprogramme (`CATS`/`EX`), Nachschlage-Karten, Grammatik, Handbuch-Daten |
| `scripts/` | `serve.mjs`, `check.mjs`, `build.mjs`, `build-single.mjs` |
| `tests/` | `unit/` (node:test), `e2e/` (Playwright) |

Mehr: `docs/ARCHITECTURE.md`, `docs/DEVELOPMENT.md`, `docs/HANDOVER.md` (Stand und offene Punkte).

## Befehle

```bash
npm install            # einmalig
npm run start:pages    # http://localhost:8080/PseudoRithm/  (wie GitHub Pages)
npm run check          # Struktur-/Syntaxprüfung
npm test               # Unit-Tests
npm run test:e2e       # Browser-Test (npx playwright install chromium; PW_CHROMIUM=… möglich; PW_FULL=1 für alle Karten-PDFs)
npm run build          # dist/ für Pages + Offline-Einzeldatei
npm run verify         # check + test + build  → vor jedem Commit/Push
```

## Entwicklungsregeln

1. **Keine Funktion entfernen**, solange der Nutzer es nicht ausdrücklich verlangt. Verhalten und Texte bleiben unverändert, wenn die Aufgabe nur Struktur betrifft.
2. **Vor größeren Änderungen das betroffene Modul analysieren** (lesen, Abhängigkeiten über `grep` suchen, globale Namen prüfen).
3. **Keine riesigen Monolith-Dateien.** Neue Funktionen als eigenes Modul in den passenden Ordner und in `index.html` eintragen. Richtwert: unter ~600 Zeilen bzw. ~60 KB je Datei (Inhaltsdateien mit Karten/Aufgaben dürfen größer sein).
4. **Schnittstellen nicht brechen:** `compile`, `emit`, `fromJava`, `toPseudo`, `analyze`, `ALK.*`, `TM.*`, `KG.*`, `KC.*`, `PDF_ENGINE` werden modulübergreifend genutzt. Änderungen nur mit Anpassung aller Aufrufer.
5. **PDF-Erzeugung getrennt von der Darstellung:** Lernkarten, Tests und Klausur liefern *Daten* (Blöcke); gezeichnet wird ausschließlich im PDF-Motor.
6. **Immer testen:** `npm run verify`; bei Änderungen an Oberfläche/Animation zusätzlich `npm run test:e2e` und ein Blick in den Browser (hell **und** dunkel).
7. **Nur relative Pfade** (`css/…`, `js/…`) – die Seite läuft unter `/PseudoRithm/`. Keine externen Adressen (CDN, Schriften, Analytics), die App muss offline laufen.
8. **Klassische Skripte, keine ES-Module** (sonst bricht `file://` und die gemeinsame globale Struktur). Wer das ändern will, bespricht es zuerst mit dem Nutzer.
9. **Jede Funktion bekommt einen JSDoc-Kommentar** (Zweck, `@param`, `@returns`); Kommentare erklären *Warum*, nicht das Offensichtliche. Kommentare auf Deutsch.
10. **Dokumentation mitpflegen:** README/Docs bei Strukturänderungen; bei Änderungen an der App den Versionsverlauf (`index.html` → `#vhist`, plus `docs/CHANGELOG.md`) und – falls sichtbar – die Anleitung (`tools/manual`) aktualisieren.
11. Keine Geheimnisse, Zugangsdaten oder Rechnerpfade ins Repository (`npm run check` sucht danach).

## GitHub Pages

- Veröffentlichung: `.github/workflows/deploy.yml` – nur bei Push auf `main` oder manuell; Ablauf: `npm ci` → `check` → `test` → `build` → Pages-Artefakt `dist/` → Deploy.
- `ci.yml` prüft Pull Requests und Zweige (inklusive Browser-Test), veröffentlicht aber nie.
- Die Seite liegt unter `https://<name>.github.io/PseudoRithm/` → alle Pfade relativ.

## Wichtige Entscheidungen

- **Klassische Skripte statt ES-Module/Bundler:** identisches Verhalten wie die frühere Einzeldatei, läuft auch per Doppelklick, kein Build-Zwang, einfache Fehlersuche.
- **Offline-Einzeldatei** (`dist/PseudoRithm-offline.html`) als Ersatz für die frühere Auslieferungsform – wird vom Build erzeugt, nicht eingecheckt.
- **Handbuch-Daten als `.js`** (`window.PR_MANUAL_SRC/IMGS`), geladen erst beim Klick (5,6 MB Bilder), damit der Start schnell bleibt und `file://` funktioniert.
- **Zwei Animationspfade:** Editor-Animation nutzt die Lernkarten-Ansichten (`ALK.renderViews`); die `d…0`-Funktionen sind der Rückfall, falls ALK fehlt – nicht löschen.
- **Zufall ist reproduzierbar** (Seeds): Klausur-Generator und Test-Modus liefern bei gleichem Seed dasselbe Ergebnis; RNG-Reihenfolge nicht verändern.
- Bekannte, bewusst belassene Reste: `saveTxt` (js/ui/file-io.js) und `fixLog` (js/export/java-parser.js) sind derzeit ungenutzt; `tools/manual` braucht Python + Playwright.
