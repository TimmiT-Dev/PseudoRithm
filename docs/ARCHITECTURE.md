# Architektur

PseudoRithm ist eine **statische Web-App**: `index.html` lädt Stylesheets und Skripte, es gibt kein Backend.

## Ladereihenfolge

Die Skripte sind klassische `<script src>`-Dateien und teilen sich einen globalen Gültigkeitsbereich. Die Reihenfolge in `index.html` ist Teil des Designs:

1. **Sprachkern** – `js/pseudocode/lexer → parser → codegen → pretty-js → compiler`, `js/analysis/complexity`
2. **Daten** – `data/examples.js` (`SN`, `CATS`, `EX`), `data/reference-cards.js` (`ALL`, `C`), `data/grammar.js` (`GR`)
3. **Umwandlungen** – `js/export/code-emitters` (`emit`), `java-parser` (`fromJava`), `to-pseudo` (`toPseudo`)
4. **Oberfläche** – `js/ui/dom` (`$`, `esc`) → `editor` → `pseudocode/worker-source` (`WK`) → `visualizations/editor-animation` → `ui/run` → `editor-events` → `code-views` → `examples-menu` → `info-dialog` → `file-io` → `theme` → `splitters` → `export/manual-pdf`
5. **Start** – `js/main.js` (Seitenleiste befüllen, Startbeispiel laden)
6. **Test-Modus** – `js/tests/*` (`window.TM`)
7. **PDF-Motor** – `js/export/pdf-engine.js` (`window.PDF_ENGINE`)
8. **Lernkarten** – `js/learning/core.js` (`window.ALK`) → `cards/*` → `metadata` → `pdf-export` → `tasks/*` (Typische Aufgaben) → `topics/*` (Weitere Themen) → `programming/*` → `boot`
9. **Klausur-Generator** – `js/exams/question-pool-a…e` (`window.KG`) → `exam-core` (`window.KC`) → `exam-ui`

Faustregel: *Ein Modul darf beim Laden nur Module benutzen, die weiter oben stehen.* Aufrufe zur Laufzeit (Klick-Handler usw.) dürfen alles benutzen, was bis dahin geladen ist. `npm run check` prüft Syntax, Pfade, vergessene Dateien und doppelte globale Namen.

## Datenfluss im Editor

```
Pseudocode (Textfeld)
   │  compile(src)                       js/pseudocode/compiler.js
   ▼
{ errs, gs (AST je Funktion), entry, js }
   ├── Problemliste, Syntaxfarben        js/ui/editor.js
   ├── analyze(res)  → Komplexität       js/analysis/complexity.js
   ├── emit(res,'js'|'java') → Code-Ansicht   js/export/code-emitters.js  (Java editierbar → fromJava → toPseudo → Textfeld)
   └── run(): Web Worker (WK) führt res.js aus, zeichnet Ereignisse auf
          ▼
      Aufzeichnung (ev, sn, lv, cs …)  → anSet() → Animation   js/visualizations/editor-animation.js
                                         └ bei unveränderten Beispielen: Schritte der Lernkarte (lkFor)
```

## Lernkarten-Framework (`js/learning/core.js`)

- `ALK.add({id, name, in:[…], sim(inp, R), …})` registriert eine Karte. `sim` rechnet den Algorithmus und schreibt Schritte in einen **Rec**-Rekorder (`R.step(…)`).
- Eine Karte besteht aus *Schritten*; jeder Schritt hat **Ansichten** (`v: [{t:'arr'|'swap'|'tree'|'heap'|…}]`). Das Register `RV` kennt die Zeichenfunktionen je Ansichtstyp. `ALK.renderViews(views)` rendert sie auch außerhalb der Karte (Editor-Animation, PDF).
- `ALK.compact(R)` fasst Einzeloperationen zu „Kompakt“-Schritten zusammen (Umschalter Kompakt/Detail).
- **PDF**: `js/learning/pdf-export.js` sammelt Daten (Texte, Schritt-Bilder) und übergibt sie dem PDF-Motor `PDF_ENGINE.build(blocks)`. Der Motor kennt keine Karten.

## Typische Aufgaben und Weitere Themen (`js/learning/tasks/`, `js/learning/topics/`)

- **Aufgaben** werden einmal mit `ALK.addTasks([...])` registriert (`pool-*.js`) und über `for:[Karten-IDs]` beliebig vielen Karten zugeordnet. Format und Teilarten (`mc`, `multi`, `tf`, `match`, `fill`, `grid`, `text`) sind am Kopf von `tasks/engine.js` beschrieben.
- `ALK.tasksSection(id, opts)` liefert den aufklappbaren Abschnitt (in `Card.mount` als Abschnitt 7), `ALK.bindTasks(root)` hängt Prüfen/Lösung/Zurücksetzen/PDF per Ereignisdelegation an. Eingaben liegen in `localStorage` (`pr-tasks-v1`). `ALK.taskSame` ist die tolerante Antwortprüfung.
- **PDF**: `tasks/pdf.js` liefert nur Blöcke (Aufgabenblatt, dann Lösungen mit Erklärungen) an `PDF_ENGINE.build`.
- **Weitere Themen**: eigenes Register `ALK.topics` (nicht `ALK.defs`, dort stehen nur die Algorithmus-Karten). `topics/core.js` zeigt die Kategorie ganz unten in der Übersicht und öffnet Themenkarten (`ALK.showTopic`, `ALK.topicPdf`); die Inhalte stehen in `topics/cards-a.js` und `cards-b.js`.
- `tests/unit/tasks.test.mjs` prüft alle Aufgaben (Zuordnung, Optionen, Musterlösung besteht die eigene Prüfung).

## Test-Modus und Klausur-Generator

- `TM` (js/tests): Aufgabentypen (`TM.TYPES`), Simulatoren, Zusammenstellung, Bewertung, Oberfläche, PDF.
- `KG` (js/exams): Aufgabenpool `KG.POOL` (jede Aufgabe `def(meta, generator)`), `KC.compose(seed, opts)` stellt 100 Punkte zusammen, `KC.buildPdfs` setzt Klausur und Musterlösung mit dem PDF-Motor.
- Beide sind **seed-basiert**: gleicher Seed → gleiche Aufgaben. Die Zufallsfunktion (`KG.RNG`, `TM`-Mulberry) nie so ändern, dass sich die Reihenfolge verschiebt.

## Dateien, die nicht zu index.html gehören

- `data/manual-src.js`, `data/manual-images.js`: Text und Bilder der Anleitung. Werden erst beim Klick auf „PDF herunterladen“ per `loadScriptOnce` nachgeladen (relative URL). Im Offline-Einzeldatei-Build sind sie eingebettet.

## GitHub Pages

- Projektseite unter `https://<name>.github.io/PseudoRithm/` → ausschließlich relative Pfade, keine absoluten (`/css/…`) und keine externen Adressen.
- `scripts/serve.mjs --base /PseudoRithm/` simuliert diesen Unterpfad lokal.
- Es gibt **keine Funktion mit Backend-Abhängigkeit**. Alles (Interpreter im Web Worker aus einem Blob, PDF-Erzeugung, Speichern per Download, Öffnen per Dateiauswahl, `localStorage`) läuft im Browser.
- Einschränkungen: Web Worker aus Blob und `localStorage` brauchen einen normalen Browser (auch im privaten Modus meist möglich; wenn `localStorage` gesperrt ist, merkt sich die App Theme/Layout nur nicht). Der Browser darf mehrere Downloads erlauben (Klausur = 2 Dateien).
