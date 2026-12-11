# Entwicklung

## Einrichtung

```bash
npm install
npm run start:pages       # http://localhost:8080/PseudoRithm/
```

VS Code: Ordner öffnen → Aufgabe „verify“ (Strg+Shift+B bzw. *Tasks: Run Task*) oder `npm run verify` im Terminal. Mit Claude Code im Terminal `claude` starten; `CLAUDE.md` wird automatisch gelesen.

## Vor jedem Commit

```bash
npm run verify            # check + test + build
npm run test:e2e          # bei Änderungen an Oberfläche, Animation, PDF
```

`test:e2e` braucht einmalig `npx playwright install chromium` (oder `PW_CHROMIUM=/pfad/zu/chrome`). Mit `PW_FULL=1` werden zusätzlich alle 58 Lernkarten als PDF (hell und dunkel) erzeugt – dauert einige Minuten.

## Rezepte

### Neues Beispielprogramm
In `data/examples.js` in der passenden Kategorie von `CATS` einen Eintrag ergänzen:

```js
I('Name im Menü', `PSEUDOCODE(A)\n…`, {A:'[5,2,4,6,1,3]'}, {w:'Was macht es?', b:'Ablauf', …})
```
`I(name, code, eingaben, beschreibung)`; die Eingaben sind JSON-Texte wie im Eingabefeld. `npm test` führt jedes Beispiel aus und prüft JS/Java-Ansicht.

### Neue Lernkarte
1. In `js/learning/cards/<thema>.js` mit `ALK.add({id, name, ex:'<Beispielname>', in:[…], sim(inp,R){…}, …})` eine Karte anlegen (Vorbild: `sorting.js`).
2. Speicherangaben in `js/learning/metadata.js` ergänzen (sonst meldet der E2E-Test „META unvollständig“).
3. Neue Ansichtstypen (selten) im Register `RV` in `js/learning/core.js` ergänzen.
4. `npm run test:e2e` (mit `PW_FULL=1`) prüft Rechnung und PDF.

### Neue Klausuraufgabe
In einem Pool (`js/exams/question-pool-*.js`): `def({id, name, topic, …}, (r, …) => …)` – Vorbilder in derselben Datei. Hilfen: `fa`, `distinct`, `R_`/`G_` (rot/grün für Lösung/Erklärung) kommen aus `KG`. Danach `npm test` (Punktesumme 100, Reproduzierbarkeit).

### Neue Datei / neues Modul
1. Datei im passenden Ordner anlegen (JSDoc-Kopf mit Zweck).
2. `<script src="…">` in `index.html` **an der richtigen Stelle** eintragen.
3. `npm run check`.

### Anleitung (PDF) aktualisieren
Text und Bilder stammen aus `tools/manual/` (Python + Playwright, siehe dortige README). Ergebnis: `data/manual-src.js`, `data/manual-images.js` und `docs/user-guide/PseudoRithm-Bedienungsanleitung.pdf`.

### Versionsverlauf
Neue Version: Eintrag in `index.html` (`<ol class="vlist">` im Block `#vhist`, Überschrift „aktuell Version N“) **und** in `docs/CHANGELOG.md`; Versionsnummer in `package.json` und `tools/manual/build_manual.py` (`VERSION`).

## Stil

- Deutsch für Texte und Kommentare; Bezeichner dürfen kurz sein, sollen aber bedeutungsvoll bleiben.
- Jede Funktion: JSDoc (Zweck, `@param`, `@returns`). Kommentar nur dort, wo er das *Warum* erklärt.
- Funktionen klein halten; Zustand nicht in neue globale Variablen packen (Modul in eine IIFE kapseln und Schnittstelle über `window.X` anbieten).
- Keine neuen Abhängigkeiten ohne Absprache; keine externen Adressen.
