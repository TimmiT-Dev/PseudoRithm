# PseudoRithm

**Pseudocode-Lern-IDE für Algorithmen und Datenstrukturen** – entwickelt für die Vorlesung *Algorithmen und Datenstrukturen*

Man schreibt Algorithmen im Vorlesungs-Pseudocode, führt sie aus, sieht sie als Animation ablaufen und lernt sie mit interaktiven Lernkarten. Alles läuft **im Browser**, ohne Server und ohne Installation.

**Online ausprobieren:** `https://timmit-dev.github.io/PseudoRithm/` (nach der Einrichtung, siehe [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md))

## Was kann PseudoRithm?

| Bereich | Inhalt |
| --- | --- |
| **Editor + Interpreter** | Pseudocode mit Syntaxhervorhebung, Fehlerliste, Eingabeleiste, Ausführen in einem Web Worker (Zeitlimit 3 s) |
| **Code-Ansichten** | Lesbares JavaScript und bearbeitbares Java, live mit dem Pseudocode synchronisiert |
| **Komplexität** | Statische Laufzeit- und Speicherabschätzung mit Begründung |
| **Animation** | Felder, Stack, Queue, Bäume, Hash-Ketten, Tabellen, Aufrufstapel – im Editor und in den Lernkarten |
| **Lernkarten** | 61 Algorithmus-Karten (Sortieren, Suchen, Heap, AVL, Graphen, Tiefensuche, Brute Force, Dynamische Programmierung, Greedy …) plus „Programmieren lernen“; Vergleich bis zu 3 Karten; Export als PDF (hell/dunkel); je Karte „Typische Aufgaben“ aus Übungszetteln und Testaten zum Bearbeiten (mit Lösungen, Erklärungen und PDF) |
| **Weitere Themen** | 12 einfache Theorie-Karten (O-Notation, Kosten, Messen, Rekursion, Invarianten, Strategien, Listen, Bäume, Graphen …) mit Beispielen und Aufgaben |
| **Test-Modus** | Prüfungsmodus mit über 70 Aufgabentypen, Auswertung und PDF |
| **Klausur-Generator** | Probeklausur (100 Punkte) mit Musterlösung als zwei PDF-Dateien |
| **Bedienungsanleitung** | PDF mit Screenshots, wird im Browser erzeugt |
| **Oberfläche** | Hell/Dunkel, verschiebbare Bereiche, Speichern/Öffnen als Textdatei |

Eine ausführliche Anleitung liegt unter [docs/user-guide/](docs/user-guide/PseudoRithm-Bedienungsanleitung.pdf).

## Technik

- **Reines HTML, CSS und JavaScript** – kein Framework, kein Bundler, kein Backend.
- Die JavaScript-Dateien sind *klassische Skripte*, die `index.html` der Reihe nach lädt (gemeinsamer globaler Gültigkeitsbereich). Dadurch läuft das Projekt auch direkt per Doppelklick auf `index.html`.
- PDFs (Lernkarten, Klausur, Anleitung) erzeugt ein eigener kleiner PDF-Motor im Browser (`js/export/pdf-engine.js`).
- Node.js wird **nur für Werkzeuge** gebraucht (lokaler Server, Prüfungen, Tests, Build) – nicht zur Laufzeit.

Es gibt **keine Funktion, die ein Backend braucht**. Alles ist statisch und deshalb auf GitHub Pages lauffähig.

## Schnellstart

Voraussetzungen: [Node.js](https://nodejs.org) ab Version 20 (nur für die Werkzeuge) und ein aktueller Browser (Chrome, Edge, Firefox, Safari).

```bash
git clone https://github.com/<dein-github-name>/PseudoRithm.git
cd PseudoRithm
npm install                # einmalig: Prüf- und Testwerkzeuge
npm run start:pages        # öffnet http://localhost:8080/PseudoRithm/  (genau wie auf GitHub Pages)
```

`npm start` startet denselben Server ohne Unterpfad (`http://localhost:8080/`). Notfalls genügt auch ein Doppelklick auf `index.html`.

## Befehle

| Befehl | Wirkung |
| --- | --- |
| `npm run start:pages` | Lokaler Server unter `/PseudoRithm/` (simuliert GitHub Pages) |
| `npm run check` | Prüft Syntax, relative Pfade, eingebundene Dateien, doppelte globale Namen, Dateihygiene |
| `npm test` | Unit-Tests (Interpreter, alle Beispiele, JS/Java-Umwandlung, Komplexität, Klausur-Generator) |
| `npm run test:e2e` | Browser-Test mit Playwright (alle Hauptfunktionen, PDFs, Hell/Dunkel …) – einmalig `npx playwright install chromium` |
| `npm run build` | Erzeugt `dist/` für GitHub Pages inkl. Offline-Einzeldatei `PseudoRithm-offline.html` |
| `npm run build:single` | Nur die Offline-Einzeldatei |
| `npm run verify` | `check` + `test` + `build` – vor jedem Push ausführen |

## Projektstruktur

```
index.html            Seitengerüst; lädt CSS und alle Skripte in fester Reihenfolge
css/                  dark-mode, light-mode (Farbvariablen) · main · layout · components · animations
js/
  pseudocode/         Lexer, Parser, Code-Erzeugung, Compiler, Web-Worker-Quelltext
  analysis/           Komplexitätsanalyse
  export/             JS/Java-Erzeuger, Java-Parser, Pseudocode-Schreiber, PDF-Motor, PDF-Anleitung
  ui/                 Editor, Ausführen, Code-Ansichten, Beispiele-Menü, Info-Fenster, Dateien, Theme, Splitter
  visualizations/     Animation im Editor
  learning/           Lernkarten-Framework (core), Karteninhalte (cards/), Typische Aufgaben (tasks/), Weitere Themen (topics/), „Programmieren lernen“, PDF-Export
  tests/              Test-Modus (Prüfungsmodus)
  exams/              Klausur-Generator (Aufgabenpools, Zusammenstellung, Oberfläche)
  main.js             Einstiegspunkt (startet die Oberfläche)
data/                 Beispielprogramme, Nachschlage-Karten, Grammatik; Handbuch-Daten (werden bei Bedarf nachgeladen)
docs/                 Architektur, Entwicklung, Deployment, Änderungsverlauf, Bedienungsanleitung
scripts/              Server, Prüfung, Build
tests/                unit/ (Node) und e2e/ (Playwright)
tools/manual/         Werkzeuge, die Handbuch-Screenshots und -Daten neu erzeugen (Python, selten nötig)
.github/workflows/    deploy.yml (GitHub Pages), ci.yml (Prüfung für Pull Requests und Zweige)
```

Mehr dazu: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Neue Funktionen hinzufügen

Kurzfassung (Details in [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)):

- **Neues Beispielprogramm:** Eintrag in `data/examples.js` (Kategorie in `CATS`).
- **Neue Lernkarte:** `ALK.add({...})` in der passenden Datei unter `js/learning/cards/`; Metadaten (Speicher) in `js/learning/metadata.js`.
- **Neue Übungsaufgabe:** Eintrag in einem Pool unter `js/learning/tasks/` mit `for:['karten-id']` (Format: Kopf von `tasks/engine.js`).
- **Neue Klausuraufgabe:** `def({...}, generator)` in einem Pool unter `js/exams/`.
- **Neue Datei:** als `<script src>` in `index.html` an der richtigen Stelle eintragen – `npm run check` meldet vergessene Einträge.

## Testen und veröffentlichen

```bash
npm run verify          # prüfen, testen, bauen
git push                # auf main → GitHub Actions veröffentlicht automatisch
```

Schritt-für-Schritt-Anleitung für GitHub (Repository anlegen, hochladen, Pages einschalten): [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Mit Claude Code weiterentwickeln

Die Datei [CLAUDE.md](CLAUDE.md) beschreibt Aufbau, Regeln und Befehle für Claude Code. In VS Code: Projektordner öffnen, `claude` im Terminal starten – die Regeln werden automatisch gelesen.

## Lizenz und Autor

Entwickelt von Tim Seljunin. Eine Lizenz ist noch nicht festgelegt (`package.json`: `UNLICENSED`) – vor dem Öffentlichmachen des Repositories bewusst wählen (z. B. MIT) und als `LICENSE` ablegen. Die Beispiele und Aufgaben orientieren sich an der Vorlesung; Urheberrechte Dritter vor einer Veröffentlichung prüfen.
