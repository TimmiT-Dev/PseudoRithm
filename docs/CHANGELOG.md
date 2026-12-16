# Änderungsverlauf

Dieselben Einträge zeigt PseudoRithm im Info-Fenster unter „🕘 Versionsverlauf“ (Quelle: `index.html`, Abschnitt `vhist`). Neueste Version zuerst.

## Version 31 · Dezember 2026

Drei neue Lernkarten mit Animation, Erklärung, Komplexität, Schleifeninvariante, Code und typischen Aufgaben (jetzt 61 Lernkarten). Graphen: „Ungerichteter Graph“ zählt die Grade (Gradsumme = 2 · |E|), färbt die Zusammenhangskomponenten ein und erkennt Zyklen (rote Kante, Wald-Regel |E| > n − c); Abschnitt „1a Wissen kompakt“ erklärt die Begriffe und löst die Testat-Frage mit den Kanten {0,2}, {0,4}, {2,4}, {3,4}, {4,5}, {4,6} Aussage für Aussage (Zyklus 0 – 2 – 4 – 0, Gradsumme 12, Knoten 1 isoliert, also 2 Komponenten). „Tiefensuche (DFS)“ für gerichtete und ungerichtete Graphen mit Zeiten d/f, Aufrufstapel und Kantenarten (grün Baum-, rot Rückwärts-, blau Vorwärts-, orange Querkante). Weitere Algorithmen: „Brute Force (erschöpfende Suche)“ mit den Formeln Teilmengen 2ⁿ, Reihenfolgen n! = n · (n − 1) · … · 1 und Zeit = Anzahl ÷ Kandidaten pro Sekunde, danach runden (mit Umrechnung in Minuten, Stunden, Tage, Jahre und „1a Formeln kompakt“). Zehn neue Übungsaufgaben (u. a. Breiten- und Tiefensuche auf dem Testat-Graphen); die passenden Testat- und Zettelaufgaben stehen jetzt auch bei den neuen Karten. Alle drei sind als Beispiele im Editor ladbar. Die Breitensuche-Karte gab es schon; sie ist unverändert. Die übrigen Karten sind unverändert.

## Version 30 · Dezember 2026

Sieben neue Lernkarten aus den Vorlesungen 9A und 9B – diesmal die Bausteine, aus denen die großen Algorithmen bestehen, wieder sehr einfach erklärt (jetzt 58 Lernkarten). Graphen: „INITIALIZE-SINGLE-SOURCE“ (alle Entfernungen auf ∞, nur der Start auf 0), „RELAX (Kante entspannen)“ mit eigenen Schätzwerten und Kanten (grün = verbessert, rot = bringt nichts) und „Dijkstra ohne DECREASE-KEY“ nach der Folie „Dijkstra in Java“ (neue Einträge statt Verkleinern, veraltete Einträge werden blass gezeigt und übersprungen). Datenstrukturen: „Min-Prioritätswarteschlange“ mit INSERT, EXTRACT-MIN und DECREASE-KEY als Min-Heap (Baum und Feld) und „Union-Find“ mit MAKE-SET, FIND-SET und UNION (Pfeile zum Elternknoten, gleiche Farbe = gleiche Menge). Greedy: „Münzwechsel gierig“ (größte Münze zuerst; die Karte vergleicht mit der besten Lösung und zeigt das Gegenbeispiel 1, 3, 4 mit Betrag 6) und „Huffman: Kodieren und Dekodieren“ (Bitfolge Schritt für Schritt durch den Codebaum, danach die Probe beim Kodieren). Jede Karte hat Erklärung mit Beispieltabelle, Animation, Komplexität, Schleifeninvariante und Code; alle sieben sind auch unter „Beispiele“ im Editor ladbar. Die übrigen Karten sind unverändert.

## Version 29 · Dezember 2026

Neue große Lernkarte „Binärer Baum“ (Bereich Datenstrukturen, jetzt 51 Lernkarten). Die Animation zeichnet aus eigenen Schlüsseln einen Baum mit runden Knoten – jeder Schlüssel läuft nur einen Weg von der Wurzel nach unten (kleiner links, größer rechts) –, durchläuft ihn dann in Pre-, In- und Postorder (Ausgabe und Aufrufstapel) und berechnet die Höhe rekursiv mit HEIGHT. Neu in der Karte sind zwei Zusatzabschnitte: „1a Wissen kompakt“ mit Formeln, Darstellungsformen (Baum, Adjazenzmatrix, Adjazenzliste mit der Schreibweise (Ziel, Gewicht)), Ein- und Ausgangsgrad, HEIGHT, Kantenarten (mit dem Hinweis, dass sie zur Tiefensuche in Graphen gehören) und Rekonstruktion aus Traversierungen; und „1b Baum-Labor“ für einen eigenen Baum: Begriffe anklicken (Knoten und Wege leuchten auf), alle Darstellungen mit Gradtabelle, Kantenarten Schritt für Schritt an einem Beispiel, Traversierung mit Besuchspunkten links/unten/rechts und Rekonstruktion aus Pre- bzw. Postorder und Inorder. Die Aufgaben 19 (Zettel 1), 5 und 6 (Zettel 3) sowie 1, 2 und 3 (Zettel 5) stehen jetzt vollständig mit allen Teilaufgaben, Bildern und den offiziellen Lösungen in der Karte; dazu passende Baum- und Tiefensuche-Aufgaben. Neues Editor-Beispiel „Binärer Baum (Einfügen, Traversierung, Höhe)“. Die übrigen Karten sind unverändert.

## Version 28 · Dezember 2026

Neuer Abschnitt „Typische Aufgaben“ in den Lernkarten: Zu 46 Algorithmen gibt es jetzt die Aufgaben aus den Übungszetteln 1–9 und den Moodle-Testaten der Wochen 1–6 (zusammen 213 Aufgaben), so umgebaut, dass man sie direkt bearbeiten kann – Auswahlfragen, Wahr/Falsch, Zuordnungen, Eingabefelder und Tabellen zum Ausfüllen werden mit „Prüfen“ kontrolliert, Beweise und Begründungen mit der Musterlösung verglichen. Jede Aufgabe ist einzeln aufklappbar und zeigt zu jeder Teilaufgabe Lösung und eine einfache Erklärung; die Eingaben bleiben im Browser gespeichert. Alle Aufgaben einer Karte lassen sich als PDF herunterladen, die Lösungen mit Erklärungen stehen hinten. Außerdem ganz unten in der Übersicht der neue Bereich „Weitere Themen“ mit zwölf Themenkarten zur Theorie, sehr einfach erklärt und mit Beispielen: Was ist ein Algorithmus?, O-Notation, Kosten und Summen, Laufzeit messen, Rekursionsgleichungen, Schleifeninvarianten, Stabilität und untere Schranke, Entwurfsstrategien, Felder und Listen, Bäume, Graphen und Tiefensuche sowie „Das richtige Verfahren wählen“ – jeweils mit typischen Aufgaben (auch eigenen Übungsaufgaben) und als PDF. Wo Zahlen in den Testat-Ausdrucken fehlten, sind die Aufgaben sinngemäß ergänzt und gekennzeichnet. Die 50 Algorithmus-Lernkarten sind sonst unverändert.

## Version 27 · Dezember 2026

Sechs neue Lernkarten aus den Vorlesungen 9A und 9B, besonders einfach erklärt (auch für Schülerinnen und Schüler): neuer Bereich „Greedy-Algorithmen“ mit Aktivitätsauswahl (Zeitachse mit gewählten und verworfenen Terminen), Gebrochener Rucksack (Rucksack als Balken, Wert je kg) und Huffman-Kodierung (Wald aus Bäumen, die zwei seltensten werden verschmolzen, Codetabelle mit Bit-Ersparnis); im Bereich „Graphen“ Dijkstra (kürzeste Wege), Prim und Kruskal (minimaler Spannbaum). Die Graphen-Karten benennen die Knoten wie auf den Folien mit A, B, C … und zeichnen die Beispielgraphen der Vorlesung. Jede Karte hat Erklärung mit Beispieltabelle, Schritt-für-Schritt-Animation, Komplexität, Schleifeninvariante und Code. Alle sechs Algorithmen sind außerdem als Beispiele im Editor ladbar (neue Kategorie „Greedy-Algorithmen“, Dijkstra, Prim und Kruskal unter „Graphalgorithmen“). Bestehende Karten und Beispiele sind unverändert. Damit gibt es 50 Algorithmus-Lernkarten.

## Version 26 · Dezember 2026

Quick Sort neu erklärt: Die Schritte (Abbruchbedingung, Pivotwahl, Aufteilen, Pivot platzieren, Rekursion), „Warum funktioniert das?“ und „Was passiert mit den Elementen?“ sind ausführlicher, mit der Faustregel „die erste große Zahl tauscht mit der nächsten kleinen“ und der Farbkodierung (lila = linker Bereich, orange = rechter Bereich, grün = endgültig platzierter Pivot). Neues Beispiel ⟨16, 38, 25, 5, 14, 37, 23⟩ als Tabelle mit Schritt, Feld danach und Erläuterung, platzierten Pivots in Fettschrift und Ergebnis (4 PARTITION-Aufrufe, 9 QUICKSORT-Aufrufe). Die Legende der Animation zeigt zusätzlich „endgültig platziert“ (grün). Algorithmus und Animation sind unverändert.

## Version 25 · Dezember 2026

Texte im Test-Modus, im Klausur-Generator und in der Bedienungsanleitung überarbeitet und vereinheitlicht. Alle Funktionen, Aufgaben und Auswertungen sind unverändert.

## Version 24 · Dezember 2026

Technische Umstellung: PseudoRithm besteht jetzt aus übersichtlich getrennten Dateien (Ordner css, js, data, docs) statt aus einer einzigen großen Datei und läuft als Website auf GitHub Pages; zusätzlich gibt es weiterhin eine einzelne Offline-Datei. Alle Funktionen, Texte und Darstellungen sind unverändert. Die Anleitung wird erst beim Klick auf „PDF herunterladen“ geladen, dadurch startet die Seite schneller.

## Version 23 · Dezember 2026

AVL-Baum: Rotationen werden jetzt mit Pfeilen gezeigt. Vor jeder Drehung gibt es einen eigenen Schritt (bei Doppelrotationen zwei, je einen pro Drehung) mit drei nummerierten Pfeilen: ① das Kind steigt auf (grün), ② der Knoten sinkt ab (rot), ③ ein Teilbaum wechselt den Elternknoten (orange, gestrichelt). Der Text erklärt in jedem Schritt **warum** gedreht wird (Balancefaktor, außen = gerade Kette oder innen = Knick) und **wie** (die drei Bewegungen, warum die Sortierung erhalten bleibt); danach zeigt ein Ergebnis-Schritt den Baum mit nachgerechneten Balancefaktoren. Die beteiligten Knoten sind farbig markiert, und der Baum wird dabei etwas größer gezeichnet, damit die Pfeile Platz haben. Das Tempo steht bei der AVL-Karte automatisch auf „langsam“. Außerdem bleiben alle Schritte mit Pfeilen beim Abspielen so lange stehen wie bei „langsam“.

## Version 22 · Dezember 2026

Heap-Karten (Heap aufbauen, Maximum entnehmen, Einfügen): Der Baum wird jetzt wie in der Vorlesung als vollständiger Binärbaum gezeichnet – Ebene für Ebene, jeweils von links nach rechts, mit beschrifteten Ebenen. So sieht man eindeutig, welche Knoten die Kinder von welchem Elternknoten sind (vorher konnten die Knoten der unteren Ebenen unter den falschen Eltern zu stehen scheinen). Der gerade bearbeitete Knoten ist mit seinen Kindern durch dicke blaue Linien verbunden, und unter dem Baum steht die Rechnung, z. B. „i = 1 (Wert 14): linkes Kind = 2·1+1 = 3, rechtes Kind = 2·1+2 = 4“ beziehungsweise beim Einfügen „Platz 4: Elternknoten = ⌊(4 − 1) / 2⌋ = 1“. Das Feld darunter zeigt gestrichelte Trennlinien zwischen den Ebenen. „Heap aufbauen“ ist einfacher erklärt: wie aus der Tabelle (Platz i und A[i]) der Baum entsteht, mit einer Tabelle „Wer sind die Kinder von wem?“ (2i+1 und 2i+2, Elternknoten ⌊(i − 1) / 2⌋), und die sechs Schritte sind einfacher formuliert.

## Version 21 · Dezember 2026

Lernkarten: Erklärungen laufen nicht mehr über den Rand (in der KMP-Karte lag die Schrittliste über der Animation). Pfeile (Tausch-Pfeile, Such- und Verschiebe-Pfeile, π-Tabellen-Pfeile bei KMP) bleiben beim automatischen Abspielen jetzt so lange stehen wie bei „langsam“, auch wenn „normal“ oder „schnell“ eingestellt ist. Die Schrittart „Kompakt / Detail“ steht jetzt direkt über der Animation statt oben in der Kopfzeile, wo sie kaum jemand gefunden hat. Quick Sort einfacher erklärt, nach dem Muster der Handnotiz: Pivot wählen, alles ≤ Pivot kommt nach links, alles Größere nach rechts, der Pivot in die Mitte – mit dem Beispiel ⟨5, 2, 4, 6, 1, 3⟩ Runde für Runde. Die Animation färbt die Bereiche („≤ Pivot → links“ lila, „größer → rechts“ orange, noch nicht angesehen, Pivot blau) mit Legende; der Tausch bleibt dabei in drei Schritten mit den Tausch-Pfeilen, weil der Pseudocode immer zwei Zahlen vertauscht (exchange) und nicht alle Zahlen gleichzeitig verschiebt.

## Version 20 · Dezember 2026

Knuth-Morris-Pratt (KMP) einfacher erklärt: Die Karte erklärt jetzt zuerst, was die π-Tabelle ist (Anfang und Ende eines Teilworts vergleichen, Beispiele ABBA, ABAB und Schritt für Schritt ABABC) und wie man sie benutzt (x = q − 1, y = π[x], q = y). Die Animation zeigt Text und Muster mit allen Indizes, färbt Buchstaben rot, wenn der Vergleich fehlschlägt, und zeigt jeden Zugriff auf die π-Tabelle mit Pfeil und Rechnung („q − 1 = x“, Rückpfeil „π[x] = y → q = y“) sowie einem Verschiebe-Pfeil für das Muster. q und i stehen als Marke an der Stelle und als Zahlen unter der Animation; die Tabelle selbst wird mit denselben Pfeilen (k statt i) aufgebaut. Algorithmus, Zählwerte und Treffer sind unverändert.

## Version 19 · Dezember 2026

Horspool-Suche: Bei langem Text springt die Text-Ansicht nicht mehr bei jedem Schritt an den Anfang zurück – sie scrollt jetzt mit, sobald das gerade verglichene Zeichen nicht mehr zu sehen wäre (gilt auch für die anderen Zeichenkettensuchen und für die Animation im Editor). Neue Steuerknöpfe, die sich nicht mehr verwechseln lassen: |◀◀ zum Anfang, |◀ einen Schritt zurück, ▶ abspielen, ▶| einen Schritt vor und neu ▶▶| zum Ende – in den Algorithmus-Lernkarten, den Programmieren-Karten und der Editor-Animation.

## Version 18 · Dezember 2026

Neuer Bereich „Programmieren lernen“ im Lernmenü, direkt unter „Algorithmen lernen“: Grundlagen des Programmierens für Einsteiger:innen und wie sie im Pseudo-Code aussehen. Neun Karten – Ausgabe, Operatoren (rechnen, vergleichen, and/or/not), Variablen & Zuweisung (mit Datentypen), Arrays, IF und Else, For-Schleife, While-Schleife, Funktionen, Rekursion. Jede Karte hat vier Abschnitte: Was ist das? · Am Beispiel erklärt (mit Schritt-für-Schritt-Animation: markierte Zeile, Variablen, Ausgabe, Aufrufstapel) · Pseudo-Code Notation · drei kleine Aufgaben mit aufklappbarer Lösung und Knöpfen „Im Editor lösen“ bzw. „Lösung im Editor ausführen“. Die 44 Algorithmus-Lernkarten bleiben bis auf den Quickselect-Tausch unverändert. Außerdem: Quickselect zeigt den Tausch in PARTITION jetzt genauso wie Quick Sort in drei Schritten (herausnehmen, über Kreuz tauschen, einsetzen; Pivot gelb umrahmt); Algorithmus, Zählwerte und Ergebnis unverändert (Lernkarte, PDF, Editor-Animation).

## Version 17 · Dezember 2026

Quick Sort: jeder echte Tausch in PARTITION (auch der Pivot-Tausch am Ende) wird als Animation in drei Schritten gezeigt – beide Zahlen herausnehmen, über Kreuz tauschen, wieder einsetzen. Pivot mit gelbem Rahmen, fertige Plätze grün, Zahlen außerhalb des Teilfelds abgeblendet. Algorithmus, Zählwerte und Ergebnis unverändert; Quickselect bleibt unverändert (Lernkarte, PDF, Editor-Animation). Außerdem: Der Bereich „Grundlagen“ (Variable, if-else, for-Schleife, while-Schleife, verschachtelte Schleifen) wurde aus den Lernkarten entfernt – es bleiben 44 Lernkarten; die Beispiele im Editor bleiben unverändert.

## Version 16 · Dezember 2026

Bubble Sort: die verglichenen Nachbarn sind jetzt cyan statt grün; beim Tausch zeigen rote Pfeile oben (Zahl nach hinten) und grüne Pfeile unten (Zahl nach vorn) den Weg, die beiden Zahlen gleiten in der Animation über die Pfeile ins andere Feld. Die Pfeile eines Durchgangs bleiben bis zum Durchgangsende stehen. Algorithmus und Schritte unverändert (Lernkarte, PDF, Editor-Animation).

## Version 15 · Dezember 2026

Insertion Sort: kleine Pfeile machen das Einfügen sichtbarer – rote Pfeile oben für die Zahlen, die nach rechts rutschen, ein grüner Pfeil unten für den Weg der eingefügten Zahl (Lernkarte, Schritt-Tabelle, PDF; Farben unverändert).

## Version 14 · Dezember 2026

Selection Sort: der Tausch ist als Animation in drei Schritten zu sehen (beide Zahlen herausnehmen, über Kreuz tauschen, wieder einsetzen); der Suchschritt je Durchgang zeigt kompakt „Zahl X wird gepickt und mit Y getauscht“. Gleiche Zahlen unterscheidbar: bei allen Zahlenfeldern 4a, 4b eingeben; mehrfach vorkommende Zahlen ohne Buchstaben werden automatisch 4a, 4b, 4c … genannt (Lernkarten, PDF, Editor-Animation).

## Version 13 · Dezember 2026

Lernkarten-PDF kompakt: höchstens 2 Seiten pro Karte (A4 quer, drei Spalten, Animationsschritte mit Bild links und Text rechts, automatische Schriftgröße). Merge Sort zeigt den vollständigen Baum: oben Zerlegen, unten das Zusammenführen bis zur sortierten Wurzel. Die Animation im Editor (Konsole 2) spielt bei unveränderten Beispielen exakt die Animation der Lernkarte ab (gleiche Schritte, Texte und Darstellung); bei eigenem Code nutzt sie dieselben Darstellungen. Der Kartenname in der Kopfzeile ist selbst die Algorithmus-Auswahl.

## Version 12 · Dezember 2026

Lernkarten überarbeitet: Merge Sort in zwei Phasen (Zerlegen und Zusammenführen als Ebenen-Baum); Schritt-für-Schritt-Tabelle und Animation zeigen einen Schritt je Schleifendurchlauf (z. B. Insertion Sort 6 statt 20 Schritte), umschaltbar auf Einzeloperationen; Speicherkomplexität nach Vorlesung (Θ) mit klarer In-Place-Angabe für jeden Algorithmus; Algorithmus per Auswahlfeld wechseln; bis zu drei Algorithmen nebeneinander vergleichen; Lernkarte als PDF herunterladen (Hell- und Dunkelmodus).

## Version 11 · Dezember 2026

Vorlesung 8 eingearbeitet: neue Algorithmen als Beispiele und Lernkarten (Binomialkoeffizient, Rucksack erschöpfend, Matrixkette, Klammerung ausgeben, Floyd-Warshall, Pfad ausgeben, Transitive Hülle); der Klausur-Generator nutzt jetzt die Themen aus Vorlesung 8, Auswahl „leichter/schwerer“ und Versionsnummer; bessere Zeichnungen von Graphen und Bäumen; Versionsübersicht.

## Version 10 · Dezember 2026

Klausur generieren: vollständige Probeklausur (100 Punkte) mit Musterlösung als zwei PDF-Dateien, Aufgaben zu allen Themen der Vorlesung.

## Version 9 · Dezember 2026

Algorithmus-Lernkarten: 42 interaktive Karten mit Erklärung, Animation, Rechenbeispiel, Komplexität, Vor- und Nachteilen und Schleifeninvariante.

## Version 8 · Dezember 2026

Prüfungsmodus „Test“ mit über 70 Aufgabentypen, Auswertung und PDF; Bedienungsanleitung als PDF im Info-Fenster.

## Version 7 · Dezember 2026

Feinschliff und Fehlerbehebungen an Editor, Interpreter, Animation und Komplexitätsanalyse; stabile Grundversion vor dem Test-Modus.

## Version 6

Info-Buttons, Speichern und Öffnen, heller und dunkler Modus, in der Größe veränderbare Bereiche.

## Version 5

Animationen für Arrays und Datenstrukturen mit Statistik.

## Version 4

JavaScript- und Java-Ansicht, die sich bearbeiten und mit dem Pseudocode synchronisieren lässt.

## Version 3

Zeit- und Speicherkomplexität mit Begründung (Konsole „Komplexität“).

## Version 2

Beispielbibliothek für Vorlesungsalgorithmen, nach Kategorien sortiert und durchsuchbar.

## Version 1

Erste Fassung: Pseudocode-Editor mit Interpreter und Konsolenausgabe.
