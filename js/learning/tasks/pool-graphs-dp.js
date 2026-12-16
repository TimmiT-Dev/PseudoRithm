/* ===== PseudoRithm · Typische Aufgaben: Graphen, dynamische Programmierung, Greedy und erschöpfende Suche =====
   Quelle: Übungszettel 3, 4, 8, 9 und Moodle-Testate Woche 3, 6 (A205). Alle Tabellen wurden nachgerechnet. */
(function(){'use strict';
const ZZ=n=>'Übungszettel '+n,MT=n=>'Moodle-Testat Woche '+n;
const INF={alt:['inf','unendlich','oo','∞']};
/**
 * Macht aus Zahlen eine Zeile Eingabefelder (∞ wird als Text mit Schreibvarianten erwartet).
 * @param {Array<number|string>} v erwartete Werte
 * @param {string} [w] Feldbreite
 * @returns {object[]} Zellen für einen grid-Teil
 */
const IN=(v,w)=>v.map(x=>x==='∞'?Object.assign({a:'∞',w:w||'2.6em'},INF):{a:x,w:w||'2.6em'});
/**
 * Pseudocode-Block für Aufgabentexte.
 * @param {string} s Code
 * @returns {string} HTML
 */
const C=s=>`<pre class="lk-tkcode">${s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</pre>`;

ALK.addTasks([
/* ---------------- Breitensuche ---------------- */
{id:'z3-7',src:ZZ(3)+' · Aufgabe 7',title:'Breitensuche: Einfluss der Reihenfolge der Nachbarn',for:['bfs'],
 text:'<p>Ungerichteter Graph mit den Kanten A–B, A–C, B–E, C–D, C–F, D–E, E–G, F–G. Die Breitensuche startet bei A.</p>',
 parts:[{t:'grid',q:'Nachbarn alphabetisch <b>aufsteigend</b>: Abstand d und Vorgänger π (Start: π = NIL).',head:['','B','C','D','E','F','G'],rows:[['d',...IN([1,1,2,2,2,3])],['π',...IN(['A','A','C','B','C','E'])]],
  why:'Die Breitensuche arbeitet „in Wellen“: erst alle Nachbarn von A (B, C), dann deren Nachbarn (E über B; D, F über C), dann G. G wird von E zuerst entdeckt, weil E vor F in der Warteschlange steht.'},
 {t:'fill',q:'Nachbarn alphabetisch <b>absteigend</b>: Welcher Vorgänger hat G jetzt? Ändern sich die Abstände?',f:[['π(G):','F'],['Abstände gleich? (ja/nein)','ja']],why:'Jetzt kommt C vor B in die Warteschlange, also F vor E – und F entdeckt G zuerst. Die Abstände bleiben aber gleich: d(v) ist die kleinste Kantenzahl von A nach v und hängt nur vom Graphen ab, nicht von der Reihenfolge.'}]},
{id:'m3-8',src:MT(3)+' · Frage 8',title:'Breitensuche: Abstände bestimmen',for:['bfs'],
 text:'<p>Ungerichteter Graph mit den Knoten 0 bis 6 und den Kanten {0,4}, {0,5}, {1,4}, {1,5}, {1,6}, {2,3}, {3,4}, {3,5}, {3,6}. Die Breitensuche startet bei 0.</p>',
 parts:[{t:'grid',q:'Abstand (Zahl der Kanten des kürzesten Wegs) jedes Knotens:',head:['1','2','3','4','5','6'],rows:[IN([2,3,2,1,1,3])],
  why:'Welle 1: Nachbarn von 0 sind 4 und 5. Welle 2: Von 4 und 5 aus erreicht man 1 und 3. Welle 3: Von 1 und 3 aus kommen 6 und 2 dazu.'}]},
{id:'m3-3',src:MT(3)+' · Frage 3',title:'Breitensuche oder Tiefensuche?',for:['bfs','dfs','t-graphs'],
 text:'<p>Welches Verfahren passt am besten zu der Aufgabe?</p>',
 parts:[{t:'match',s:[['Alle Teilbereiche eines Labyrinths erkunden, bis man nicht weiterkommt, dann zurückgehen','Tiefensuche'],['In einem sozialen Netz die Bekannten, die Bekannten der Bekannten usw. nach Entfernung ausgeben','Breitensuche'],['Prüfen, ob ein gerichteter Graph einen Zyklus enthält (Rückwärtskante suchen)','Tiefensuche'],['Eine topologische Sortierung der Kursvoraussetzungen berechnen','Tiefensuche'],['Alle Knoten bestimmen, die höchstens drei Kanten vom Start entfernt sind','Breitensuche']],o:['Breitensuche','Tiefensuche'],
  why:'Merkregel: Breitensuche = „nach Entfernung sortiert“ (Wellen). Tiefensuche = „so weit wie möglich, dann zurück“ – sie liefert Entdeckungs- und Abschlusszeiten, mit denen man Zyklen (Rückwärtskanten) und topologische Sortierungen findet.'}]},

/* ---------------- Dijkstra ---------------- */
{id:'z9-6',src:ZZ(9)+' · Aufgabe 6',title:'Dijkstra: Abstände von zwei Startknoten',for:['dijkstra'],
 text:'<p>Ungerichteter, gewichteter Graph mit den Kanten A–B 12, A–D 7, A–E 10, B–C 2, B–E 4, C–E 1, C–F 7, D–E 1, E–F 9.</p>',
 parts:[{t:'fill',q:'Start D: Reihenfolge der festgelegten Knoten und Abstände.',f:[['Reihenfolge:','D, E, C, B, A, F',{w:'12em'}]],why:'Immer den noch offenen Knoten mit dem kleinsten Schätzwert festlegen: D (0), dann E (1), über E kommt C auf 2 und B auf 5, A auf 7 (direkt) … B sinkt über C auf 4.'},
 {t:'grid',q:'Abstände bei Start D:',head:['A','B','C','D','E','F'],rows:[IN([7,4,2,0,1,9])],why:'Beispiel F: über E direkt wären es 1 + 9 = 10, über C nur 2 + 7 = 9.'},
 {t:'fill',q:'Start B: Reihenfolge und Abstände von A und D.',f:[['Reihenfolge:','B, C, E, D, F, A',{w:'12em'}],['A.d:',11],['D.d:',4]],why:'Von B aus: C (2), E über C (3), D über E (4), F über C (9), A über D (4 + 7 = 11).'},
 {t:'mc',q:'Warum sind die Abstände D → B und B → D gleich (beide 4)?',o:['Zufall','Die Kanten sind ungerichtet, derselbe Weg D, E, C, B gilt in beide Richtungen.','Dijkstra rechnet immer symmetrisch, auch in gerichteten Graphen.'],a:1,why:'In ungerichteten Graphen kann jede Kante in beide Richtungen benutzt werden – der kürzeste Weg rückwärts ist genauso lang.'}]},
{id:'z9-7',src:ZZ(9)+' · Aufgabe 7',title:'Dijkstra scheitert bei einer negativen Kante',for:['dijkstra','floyd'],
 text:'<p>Gerichteter Graph: S → X (2), S → Y (3), Y → X (−4), X → Z (1). DIJKSTRA startet bei S; die Entspannung darf den Schätzwert eines schon entnommenen Knotens noch ändern.</p>',
 parts:[{t:'grid',q:'Welche Werte stehen am Ende in d?',head:['S','X','Y','Z'],rows:[IN([0,-1,3,3])],why:'Erst wird X mit 2 festgelegt (Z.d = 3), dann Y mit 3. Beim Entspannen von Y → X sinkt X.d auf 3 − 4 = −1 – aber X ist schon „fertig“, die Kante X → Z wird nicht noch einmal angeschaut.'},
 {t:'fill',q:'Wie groß ist der wahre Abstand zu Z?',f:[['dist(S, Z):',0]],why:'S → Y → X → Z = 3 − 4 + 1 = 0. Dijkstra meldet 3: falsch.'},
 {t:'mc',q:'Welche Voraussetzung ist verletzt, und welches Verfahren hilft?',o:['Der Graph muss ungerichtet sein – BFS hilft.','Alle Gewichte müssen nichtnegativ sein – Floyd-Warshall funktioniert (ohne negative Zyklen).','Der Graph muss zusammenhängend sein – Prim hilft.'],a:1,why:'Dijkstra verlässt sich darauf, dass ein Weg durch weitere Kanten nie kürzer wird. Mit negativen Kanten stimmt das nicht mehr.'}]},

/* ---------------- Prim und Kruskal ---------------- */
{id:'z9-8',src:ZZ(9)+' · Aufgabe 8',title:'Prim: anderer Startknoten',for:['prim'],
 text:'<p>Ungerichteter Graph mit den Kanten A–B 5, B–C 10, B–E 12, C–F 8, C–E 2, A–D 1, B–D 3, D–E 6, E–F 4. Beim Startknoten A hat der minimale Spannbaum das Gewicht 16.</p>',
 parts:[{t:'fill',q:'MST-PRIM mit Startknoten F: In welcher Reihenfolge werden die Kanten aufgenommen? (z. B. „EF, CE, …“)',f:[['Kanten:','EF, CE, DE, AD, BD',{w:'14em',alt:['FE, EC, ED, DA, DB','FE, CE, DE, AD, BD']}],['Gewicht:',16]],
  why:'Prim lässt einen Baum wachsen und nimmt immer die leichteste Kante, die aus dem Baum herausführt: von F aus EF (4), dann CE (2), dann DE (6) – denn CF (8) und BC (10) sind teurer –, dann AD (1) und BD (3).'},
 {t:'mc',q:'Warum entsteht derselbe Baum wie bei Start A?',o:['Weil Prim immer bei A anfängt.','Alle Kantengewichte sind verschieden – dann gibt es nur einen minimalen Spannbaum.','Weil der Graph keinen Kreis hat.'],a:1,why:'Sind alle Gewichte verschieden, ist der minimale Spannbaum eindeutig. Nur die Reihenfolge, in der die Kanten gefunden werden, hängt vom Start ab.'}]},
{id:'z9-9',src:ZZ(9)+' · Aufgabe 9',title:'Kruskal: gleiche Gewichte',for:['kruskal'],
 text:'<p>Ungerichteter Graph mit den Kanten AB, BC, CD, DA (je Gewicht 2) und AC (Gewicht 3).</p>',
 parts:[{t:'fill',q:'Wie viele minimale Spannbäume gibt es, welches Gewicht haben sie?',f:[['Anzahl:',4],['Gewicht:',6]],why:'Ein Spannbaum für 4 Knoten hat 3 Kanten. Drei der vier 2er-Kanten ergeben immer einen Baum mit Gewicht 6 – und es gibt 4 Möglichkeiten, eine der vier wegzulassen.'},
 {t:'text',q:'Gib zwei verschiedene minimale Spannbäume an.',rows:2,sol:'Zum Beispiel {AB, BC, CD} und {BC, CD, DA}.',why:'Jede Auswahl von drei der vier Kanten mit Gewicht 2 ist richtig.'},
 {t:'mc',q:'Warum liefert Kruskal je nach Reihenfolge andere Bäume, aber immer Gewicht 6?',o:['Kruskal ist zufällig und manchmal falsch.','Bei Gleichstand ist die Sortierung nicht eindeutig; jede leichteste sichere Kante führt aber zu einem minimalen Spannbaum.','Kruskal ignoriert gleiche Gewichte.'],a:1,why:'Welche Kante als erste einen Kreis schließen würde, hängt von der Reihenfolge der gleich schweren Kanten ab. Das Gewicht des Ergebnisses ist trotzdem minimal (Schnitt-Eigenschaft).'}]},

/* ---------------- Floyd-Warshall ---------------- */
{id:'z8-9',src:ZZ(8)+' · Aufgabe 9',title:'Floyd-Warshall mit einer negativen Kante',for:['floyd','printpath'],
 text:'<p>Gerichteter Graph mit den Knoten 0 bis 3 und den Kanten 0 → 1 (5), 0 → 3 (10), 1 → 2 (3), 2 → 3 (−2), 3 → 1 (2). Für ∞ kannst du „∞“ oder „inf“ eintragen.</p>',
 parts:[{t:'grid',q:'Fülle D<sup>(2)</sup> (Zwischenknoten 0 und 1 erlaubt):',side:['0','1','2','3'],head:['0','1','2','3'],rows:[IN([0,5,8,10]),IN(['∞',0,3,'∞']),IN(['∞','∞',0,-2]),IN(['∞',2,5,0])],
  why:'D<sup>(1)</sup> ändert nichts (in Knoten 0 führt keine Kante). Mit Zwischenknoten 1: 0 → 1 → 2 = 8 und 3 → 1 → 2 = 5.'},
 {t:'grid',q:'Fülle D<sup>(4)</sup> (alle Zwischenknoten erlaubt):',side:['0','1','2','3'],head:['0','1','2','3'],rows:[IN([0,5,8,6]),IN(['∞',0,3,1]),IN(['∞',0,0,-2]),IN(['∞',2,5,0])],
  why:'Mit Zwischenknoten 2: 0 → 3 über 2 kostet 8 − 2 = 6, 1 → 3 kostet 3 − 2 = 1. Mit Zwischenknoten 3: 2 → 1 über 3 kostet −2 + 2 = 0. In Knoten 0 führt keine Kante – die Spalte 0 bleibt ∞.'},
 {t:'mc',q:'Gibt es einen Zyklus mit negativem Gewicht?',o:['Ja, wegen der Kante −2.','Nein: Der einzige Zyklus 1 → 2 → 3 → 1 wiegt 3 − 2 + 2 = 3, und die Diagonale von D⁽⁴⁾ enthält nur Nullen.'],a:1,why:'Ein negativer Wert auf der Diagonalen würde einen negativen Zyklus verraten. Eine einzelne negative Kante ist für Floyd-Warshall kein Problem.'},
 {t:'fill',q:'Kürzester Pfad von 0 nach 3:',f:[['Länge:',6],['Weg:','0, 1, 2, 3']],why:'0 → 1 → 2 → 3 = 5 + 3 − 2 = 6; die direkte Kante kostet 10.'}]},

/* ---------------- Fibonacci ---------------- */
{id:'z8-1',src:ZZ(8)+' · Aufgabe 1',title:'Fibonacci mit und ohne Memoisation',for:['fibmemo','fibbu'],
 text:'<p>F(n) = F(n − 1) + F(n − 2) mit F(0) = 0 und F(1) = 1, betrachtet für n = 6.</p>',
 parts:[{t:'fill',q:'Wie viele Aufrufe macht die reine Rekursion FIB(6) (auch die mit n ≤ 1)?',f:[['Aufrufe:',25]],why:'a(n) = 1 + a(n − 1) + a(n − 2), a(0) = a(1) = 1 → 3, 5, 9, 15, 25. Dieselben Teilprobleme werden immer wieder neu berechnet.'},
 {t:'fill',q:'Wie viele Aufrufe macht FIB-MEMO(6), wenn ein gemerkter Wert den Aufruf sofort beendet?',f:[['Aufrufe:',11]],why:'Nur F(2) bis F(6) werden wirklich berechnet (5 Stück), jede Berechnung ruft zweimal auf: 1 + 2 · 5 = 11 = 2n − 1.'},
 {t:'grid',q:'Fülle die Tabelle bottom-up:',head:['n','0','1','2','3','4','5','6'],rows:[['F(n)',0,1,...IN([1,2,3,5,8])]],why:'Jeder Wert ist die Summe der beiden davor – von links nach rechts, ohne Rekursion.'},
 {t:'fill',q:'Wie viele Additionen braucht die Tabelle?',f:[['Additionen:',5]],why:'Eine Addition für jeden Wert von F(2) bis F(6).'}]},

/* ---------------- Stabzerlegung ---------------- */
{id:'z8-2',src:ZZ(8)+' · Aufgabe 2',title:'Stabzerlegung für Länge 7',for:['rodbu','rodsol','rodmemo','cutnaive'],
 text:'<p>Preise p(1), …, p(7) = 2, 3, 9, 10, 12, 15, 16. Bei Gleichstand das kleinste erste Stück i wählen.</p>',
 parts:[{t:'grid',q:'Fülle r(j) (bester Erlös) und s(j) (erstes Stück):',head:['j','1','2','3','4','5','6','7'],rows:[['p(j)',2,3,9,10,12,15,16],['r(j)',...IN([2,4,9,11,13,18,20])],['s(j)',...IN([1,1,3,1,1,3,1])]],
  why:'r(j) = max über i von p(i) + r(j − i). Beispiel r(4): 2 + 9 (Stück 1, Rest 3) = 11 ist besser als 3 + 4, 9 + 2 oder 10.'},
 {t:'fill',q:'Erlös für Länge 7 und Zerlegung:',f:[['r(7):',20],['Stücke:','1, 3, 3']],why:'Rückwärts mit s: s(7) = 1, Rest 6; s(6) = 3, Rest 3; s(3) = 3. Erlös 2 + 9 + 9 = 20 – mehr als der ungeschnittene Stab (16).'}]},
{id:'z8-3',src:ZZ(8)+' · Aufgabe 3',title:'Stabzerlegung mit Schnittkosten',for:['rodbu','rodsol'],
 text:'<p>Jeder Schnitt kostet zusätzlich c = 1. Preise p(1), …, p(8) = 1, 5, 8, 9, 10, 17, 17, 20. Ein ungeschnittener Stab kostet nichts; bei Gleichstand ungeschnitten bzw. kleinstes i wählen (s(j) = j heißt: nicht schneiden).</p>',
 parts:[{t:'mc',q:'Welche Rekursionsgleichung gilt?',o:['r(j) = max(p(j), max<sub>1≤i&lt;j</sub>(p(i) + r(j − i) − c))','r(j) = max<sub>1≤i≤j</sub>(p(i) + r(j − i)) − c','r(j) = p(j) − c'],a:0,why:'Entweder gar nicht schneiden (p(j), keine Kosten) oder ein erstes Stück i abschneiden – dann kostet der Schnitt c.'},
 {t:'grid',q:'Fülle r(j) und s(j):',head:['j','1','2','3','4','5','6','7','8'],rows:[['p(j)',1,5,8,9,10,17,17,20],['r(j)',...IN([1,5,8,9,12,17,17,21])],['s(j)',...IN([1,2,3,4,2,6,7,2])]],
  why:'Beispiel r(5): ungeschnitten 10; 2 + 3 bringt 5 + 8 − 1 = 12. Beispiel r(8): 2 + 6 bringt 5 + 17 − 1 = 21 (ohne Schnittkosten wären 22 möglich).'}]},

/* ---------------- Münzwechsel ---------------- */
{id:'z8-4',src:ZZ(8)+' · Aufgabe 4',title:'Münzwechsel mit den Münzen 1, 6 und 10',for:['coin'],
 text:'<p>Münzen 1, 6, 10. Gesucht ist die kleinste Münzzahl für den Betrag 12. Bei Gleichstand die zuerst probierte (kleinste) Münze wählen.</p>',
 parts:[{t:'fill',q:'Welche Münzen wählt die gierige Wahl (immer die größte passende)?',f:[['Münzen:','10, 1, 1'],['Anzahl:',3]],why:'Gierig: 10 passt, Rest 2 → 1, 1.'},
 {t:'grid',q:'Fülle z(x) (kleinste Münzzahl) und c(x) (erste Münze):',head:['x','1','2','3','4','5','6','7','8','9','10','11','12'],rows:[['z(x)',...IN([1,2,3,4,5,1,2,3,4,1,2,2],'2.2em')],['c(x)',...IN([1,1,1,1,1,6,1,1,1,10,1,6],'2.2em')]],
  why:'z(x) = 1 + min über alle Münzen m ≤ x von z(x − m). Beispiel z(12): mit 1 → 1 + z(11) = 3, mit 6 → 1 + z(6) = 2, mit 10 → 1 + z(2) = 3. Also 2 mit erster Münze 6.'},
 {t:'fill',q:'Welche Münzen liefert die Tabelle?',f:[['Münzen:','6, 6']],why:'c(12) = 6, Rest 6; c(6) = 6, Rest 0. Zwei Münzen statt drei – die gierige Wahl ist hier nicht optimal.'}]},
{id:'z9-2',src:ZZ(9)+' · Aufgabe 2',title:'Greedy scheitert beim Münzwechsel',for:['coin','t-strat'],
 text:'<p>Ein Münzsystem hat die Münzen 1, 6 und 10.</p>',
 parts:[{t:'fill',q:'Betrag 18: Wie viele Münzen nimmt Greedy, wie viele braucht man optimal?',f:[['Greedy:',4],['optimal:',3]],why:'Greedy: 10, 6, 1, 1 (vier Münzen). Optimal: 6 + 6 + 6 (drei Münzen).'},
 {t:'mc',q:'Welche Eigenschaft der Greedy-Strategie ist verletzt?',o:['Optimale Teilstruktur','Greedy-Wahl-Eigenschaft: Die gierige erste Wahl (10) gehört zu keiner optimalen Lösung.','Überlappende Teilprobleme'],a:1,why:'Greedy funktioniert nur, wenn die gierige Wahl immer zu einer optimalen Lösung erweiterbar ist. Bei 12 enthält aber keine optimale Lösung die 10. Sicher findet man das Optimum mit dynamischer Programmierung.'}]},

/* ---------------- Rucksack ---------------- */
{id:'z8-5',src:ZZ(8)+' · Aufgabe 5',title:'Rucksack mit Kapazität 8',for:['knap'],
 text:'<p>Vier Gegenstände (Gewicht, Wert): a = (2, 3), b = (3, 4), c = (4, 5), d = (1, 2). Kapazität 8.</p>',
 parts:[{t:'grid',q:'Fülle die Tabelle K(i, w) weiter (die ersten beiden Zeilen sind gegeben):',head:['w','0','1','2','3','4','5','6','7','8'],rows:[['i = 0',0,0,0,0,0,0,0,0,0],['i = 1 (a)',0,0,3,3,3,3,3,3,3],['i = 2 (b)',...IN([0,0,3,4,4,7,7,7,7],'2.2em')],['i = 3 (c)',...IN([0,0,3,4,5,7,8,9,9],'2.2em')],['i = 4 (d)',...IN([0,2,3,5,6,7,9,10,11],'2.2em')]],
  why:'K(i, w) = max(K(i − 1, w), K(i − 1, w − g<sub>i</sub>) + v<sub>i</sub>) – Gegenstand i weglassen oder mitnehmen (wenn er passt). Beispiel K(4, 8): ohne d 9, mit d K(3, 7) + 2 = 11.'},
 {t:'fill',q:'Bester Wert, und um wie viel höher als bei Kapazität 5 (dort 7)?',f:[['K(4, 8):',11],['Zuwachs:',4]],why:'Alle vier Gegenstände wiegen 10 > 8, also muss mindestens einer draußen bleiben – deshalb steigt der Wert nicht bis 14.'}]},
{id:'z8-6',src:ZZ(8)+' · Aufgabe 6',title:'Rucksack: Gegenstände rekonstruieren',for:['knapitems','knap'],
 text:'<p>Gleiche Gegenstände und Tabelle wie in Aufgabe 5 (a = (2, 3), b = (3, 4), c = (4, 5), d = (1, 2)). Bei Gleichstand wird der Gegenstand weggelassen.</p><div class="lk-tw"><table class="lk-tab"><tr><th>w</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr><tr><th>i = 0</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><th>i = 1 (a)</th><td>0</td><td>0</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td></tr><tr><th>i = 2 (b)</th><td>0</td><td>0</td><td>3</td><td>4</td><td>4</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><th>i = 3 (c)</th><td>0</td><td>0</td><td>3</td><td>4</td><td>5</td><td>7</td><td>8</td><td>9</td><td>9</td></tr><tr><th>i = 4 (d)</th><td>0</td><td>2</td><td>3</td><td>5</td><td>6</td><td>7</td><td>9</td><td>10</td><td>11</td></tr></table></div>',
 parts:[{t:'fill',q:'Welche Gegenstände liegen bei Kapazität 8 im Rucksack?',f:[['Gegenstände:','b, c, d']],why:'Rückwärts: K(4, 8) = 11 ≠ K(3, 8) = 9 → d dabei, Rest 7. K(3, 7) = 9 ≠ K(2, 7) = 7 → c dabei, Rest 3. K(2, 3) = 4 ≠ K(1, 3) = 3 → b dabei, Rest 0.'},
 {t:'fill',q:'Und bei Kapazität 7?',f:[['Gegenstände:','a, c, d']],why:'K(4, 7) = 10 ≠ 9 → d, Rest 6. K(3, 6) = 8 ≠ 7 → c, Rest 2. K(2, 2) = 3 = K(1, 2) → b nicht. K(1, 2) = 3 ≠ 0 → a. Gewicht 7, Wert 10.'}]},
{id:'z9-3',src:ZZ(9)+' · Aufgabe 3',title:'Gebrochener Rucksack und Rucksack 0-1',for:['fracknap','knap'],
 text:'<p>Kapazität 30 kg. Gegenstände (Gewicht, Wert): a (5, 20), b (10, 50), c (20, 60), d (15, 30).</p>',
 parts:[{t:'fill',q:'Sortiere nach Wert je Kilogramm (bester zuerst):',f:[['Reihenfolge:','b, a, c, d']],why:'b: 50/10 = 5, a: 20/5 = 4, c: 60/20 = 3, d: 30/15 = 2.'},
 {t:'fill',q:'Welchen Wert erreicht Greedy beim <b>gebrochenen</b> Rucksack?',f:[['Wert:',115]],why:'b und a ganz (15 kg, Wert 70), dann von c die restlichen 15 kg: 15/20 · 60 = 45. Zusammen 115 – das ist optimal, weil man Stücke teilen darf.'},
 {t:'fill',q:'Rucksack 0-1 (nur ganz oder gar nicht): Wert von Greedy nach Verhältnis und Optimum?',f:[['Greedy:',100],['Optimum:',110]],why:'Greedy nimmt b, a und dann d (c passt nicht mehr): Wert 100. Optimal sind b und c (30 kg, Wert 110). Beim 0-1-Rucksack liefert Greedy also nicht das Optimum – dafür braucht man dynamische Programmierung.'}]},

/* ---------------- Binomialkoeffizient und Gitterwege ---------------- */
{id:'z8-7',src:ZZ(8)+' · Aufgabe 7',title:'Binomialkoeffizient C(8, 4)',for:['binom'],
 text:'<p>C(n, k) = C(n − 1, k − 1) + C(n − 1, k) mit C(n, 0) = C(n, n) = 1. Es genügen die Spalten k = 0 bis 4.</p>',
 parts:[{t:'grid',q:'Fülle die Zeilen n = 5 bis 8 (die Zeilen bis n = 4 sind 1 | 1 1 | 1 2 1 | 1 3 3 1 | 1 4 6 4 1):',head:['','k=0','1','2','3','4'],rows:[['n=5',...IN([1,5,10,10,5])],['n=6',...IN([1,6,15,20,15])],['n=7',...IN([1,7,21,35,35])],['n=8',...IN([1,8,28,56,70])]],
  why:'Pascalsches Dreieck: jeder Eintrag ist die Summe aus „schräg links darüber“ und „direkt darüber“. C(8, 4) = 35 + 35 = 70.'},
 {t:'fill',q:'Wie viele Aufrufe macht die naive Rekursion für C(8, 4)? Wie viele Einträge hat die Tabelle für k ≤ 4?',f:[['Aufrufe:',139],['Einträge:',35]],why:'Die 70 Blätter liefern je eine 1; ein Rekursionsbaum mit 70 Blättern hat 69 innere Aufrufe → 139. Tabelle: Zeilen n = 0 bis 3 haben 1, 2, 3, 4 Einträge, die Zeilen n = 4 bis 8 je 5: 10 + 25 = 35.'}]},
{id:'z8-10',src:ZZ(8)+' · Aufgabe 10',title:'Teilproblem erkennen: Wege im Gitter',for:['binom'],
 text:'<p>Ein Roboter steht oben links in einem Gitter mit 4 Zeilen und 5 Spalten (Zählung ab 0). Er geht in jedem Schritt ein Feld nach rechts oder nach unten. w(i, j) ist die Zahl der Wege zum Feld (i, j).</p>',
 parts:[{t:'mc',q:'Welche Rekursionsgleichung gilt?',o:['w(i, j) = w(i − 1, j) + w(i, j − 1), w(0, 0) = 1','w(i, j) = w(i − 1, j) · w(i, j − 1)','w(i, j) = i + j'],a:0,why:'Ein Feld betritt man entweder von oben oder von links – die Wege addieren sich. Erste Zeile und erste Spalte haben je 1 Weg.'},
 {t:'grid',q:'Fülle die Tabelle:',head:['','j=0','1','2','3','4'],rows:[['i=0',1,1,1,1,1],['i=1',1,...IN([2,3,4,5])],['i=2',1,...IN([3,6,10,15])],['i=3',1,...IN([4,10,20,35])]],why:'Wie beim Pascalschen Dreieck: w(i, j) = C(i + j, i). Nach unten rechts führen w(3, 4) = 35 Wege.'},
 {t:'fill',q:'Das Feld (1, 2) ist gesperrt (w = 0). Wie viele Wege gibt es jetzt nach unten rechts? Welche Laufzeit hat das Verfahren für R × C Felder?',f:[['Wege:',17],['Laufzeit:','Θ(R·C)',{alt:['Θ(RC)','R·C','RC','O(R·C)']}]],why:'Die Gleichung bleibt, nur w(1, 2) = 0. Zeile 1: 1 2 0 1 2, Zeile 2: 1 3 3 4 6, Zeile 3: 1 4 7 11 17. Jedes der R · C Felder kostet O(1).'}]},

/* ---------------- Matrizenkette ---------------- */
{id:'z8-8',src:ZZ(8)+' · Aufgabe 8',title:'Matrizenkette: drei Matrizen',for:['mco','printparens'],
 text:'<p>A<sub>0</sub>: 30×1, A<sub>1</sub>: 1×40, A<sub>2</sub>: 40×10, also p = (30, 1, 40, 10).</p>',
 parts:[{t:'fill',q:'Kosten der beiden Klammerungen (Zahl der Skalarmultiplikationen):',f:[['(A0 A1) A2:',13200],['A0 (A1 A2):',700]],why:'Eine p×q- mal q×r-Multiplikation kostet p · q · r. (A0 A1)A2: 30·1·40 + 30·40·10 = 1200 + 12000. A0(A1 A2): 1·40·10 + 30·1·10 = 400 + 300.'},
 {t:'fill',q:'Tabellenwerte:',f:[['m[0][1]:',1200],['m[1][2]:',400],['m[0][2]:',700],['s[0][2]:',0]],why:'m[0][2] = min(m[0][0] + m[1][2] + 30·1·10, m[0][1] + m[2][2] + 30·40·10) = min(700, 13200). Die Trennung nach A0 (s = 0) gewinnt.'},
 {t:'fill',q:'Um welchen Faktor ist die schlechtere Klammerung teurer?',f:[['Faktor:',18.9,{tol:0.1}]],why:'13200 / 700 ≈ 18,9 – die Klammerung macht einen riesigen Unterschied, obwohl das Ergebnis gleich ist.'}]},

/* ---------------- Greedy: Aktivitäten und Huffman ---------------- */
{id:'z9-1',src:ZZ(9)+' · Aufgabe 1',title:'Aktivitätsauswahl: gleiche Endzeiten',for:['activity'],
 text:'<p>Sieben Aktivitäten, nach Endzeit sortiert:</p><div class="lk-tw"><table class="lk-tab"><tr><th>Aktivität</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th></tr><tr><th>Start</th><td>1</td><td>2</td><td>4</td><td>3</td><td>6</td><td>5</td><td>8</td></tr><tr><th>Ende</th><td>4</td><td>4</td><td>6</td><td>6</td><td>8</td><td>8</td><td>9</td></tr></table></div>',
 parts:[{t:'fill',q:'GREEDY-ACTIVITY-SELECTOR in der Reihenfolge A, …, G: Welche Aktivitäten werden gewählt?',f:[['gewählt:','A, C, E, G']],why:'Greedy nimmt immer die nächste Aktivität, die nach dem Ende der zuletzt gewählten beginnt. B (2 < 4), D (3 < 6) und F (5 < 8) starten zu früh.'},
 {t:'fill',q:'B vor A, D vor C und F vor E vertauscht: Welche werden jetzt gewählt, wie viele?',f:[['gewählt:','B, C, E, G'],['Anzahl:',4]],why:'Aktivitäten mit gleicher Endzeit geben den Raum zum selben Zeitpunkt frei – welche man nimmt, ändert den Rest des Problems nicht. Darum bleibt die Anzahl gleich.'}]},
{id:'z9-4',src:ZZ(9)+' · Aufgabe 4',title:'Huffman mit Fibonacci-Häufigkeiten',for:['huffman'],
 text:'<p>Häufigkeiten: a: 1, b: 1, c: 2, d: 3, e: 5, f: 8, g: 13, h: 21.</p>',
 parts:[{t:'grid',q:'Länge des Codeworts (Bit) für jedes Zeichen:',head:['a','b','c','d','e','f','g','h'],rows:[IN([7,7,6,5,4,3,2,1])],
  why:'Huffman fasst immer die zwei seltensten zusammen: a, b → 2; 2, c → 4; 4, d → 7; 7, e → 12; 12, f → 20; 20, g → 33; 33, h → 54. Es entsteht eine Kette, z. B. h = 0, g = 10, f = 110, …, a = 1111110, b = 1111111.'},
 {t:'fill',q:'Kosten des Codes und Vergleich mit fester Länge (3 Bit):',f:[['Huffman:',132],['feste Länge:',162]],why:'21·1 + 13·2 + 8·3 + 5·4 + 3·5 + 2·6 + 1·7 + 1·7 = 132 Bit. Feste Länge: 54 Zeichen · 3 Bit = 162 Bit.'},
 {t:'fill',q:'Wie lang ist das längste Codewort bei n Zeichen mit den ersten n Fibonacci-Zahlen als Häufigkeit?',f:[['Länge:','n-1',{alt:['n − 1']}]],why:'Der Baum ist eine Kette; die zwei seltensten Zeichen liegen in Tiefe n − 1.'}]},
{id:'z9-5',src:ZZ(9)+' · Aufgabe 5',title:'Huffman: Dekodieren und Kodieren',for:['huffman'],
 text:'<p>Code: a = 0, b = 101, c = 100, d = 111, e = 1101, f = 1100.</p>',
 parts:[{t:'fill',q:'Dekodiere 1101010011001110:',f:[['Wort:','eacfda',{exact:true}]],why:'Von links lesen, bis ein Codewort passt: 1101 = e, 0 = a, 100 = c, 1100 = f, 111 = d, 0 = a.'},
 {t:'fill',q:'Kodiere „fed“:',f:[['Bitfolge:','11001101111',{exact:true}],['Bit:',11]],why:'f = 1100, e = 1101, d = 111.'},
 {t:'mc',q:'Warum ist die Dekodierung eindeutig?',o:['Weil alle Codewörter gleich lang sind.','Es ist ein Präfixcode: Kein Codewort ist der Anfang eines anderen.','Weil a das kürzeste Codewort hat.'],a:1,why:'Wäre c = 10 und b = 101, könnte man 101 als b oder als c gefolgt von 1 lesen – mehrdeutig.'}]},

/* ---------------- Erschöpfende Suche ---------------- */
{id:'z4-4',src:ZZ(4)+' · Aufgabe 4',title:'Rucksack: zulässige Teilmengen',for:['knapex'],
 text:'<p>Kapazität W = 9 kg. Gegenstände (Gewicht, Wert): a (2, 4), b (3, 7), c (5, 7), d (6, 6).</p>',
 parts:[{t:'fill',q:'Wie viele Teilmengen prüft die erschöpfende Suche, wie viele davon sind zulässig?',f:[['Teilmengen:',16],['zulässig:',10]],why:'Jeder Gegenstand ist drin oder nicht: 2⁴ = 16. Zu schwer sind {c, d} und alle Dreier- und Vierer-Mengen (6 Stück), also bleiben 10.'},
 {t:'fill',q:'Welche Auswahl ist am besten?',f:[['Auswahl:','b, c'],['Wert:',14]],why:'{b, c} wiegt 8 kg und bringt 14. Alle anderen zulässigen Mengen bringen weniger.'},
 {t:'fill',q:'Regel „bestes Verhältnis zuerst, dann jeden, der noch passt“: welcher Wert?',f:[['Wert:',11]],why:'Erst b (7/3 ≈ 2,33), dann a (2) – danach passt nichts mehr: {a, b} mit 11. Die einfache Regel verfehlt das Optimum 14.'}]},
{id:'z4-3',src:ZZ(4)+' · Aufgabe 3',title:'Rundreise: Zahl der Touren und Laufzeit',for:['perm','t-strat'],
 text:'<p>Ein Kurierdienst fährt n Orte an und kehrt zum Start zurück. Ein Rechner prüft 10⁹ Touren je Sekunde.</p>',
 parts:[{t:'fill',q:'n = 6 Orte, fester Startort:',f:[['Touren:',120],['ohne Richtung:',60]],why:'Der Start steht fest, die übrigen 5 Orte lassen sich in 5! = 120 Reihenfolgen besuchen. Hin- und Rückrichtung sind dieselbe Tour: 60.'},
 {t:'mc',q:'Wie lange braucht der Rechner für n = 20 (19! ≈ 1,2 · 10¹⁷ Touren)?',o:['etwa 0,5 Sekunden','etwa 2 Minuten','etwa 4 Jahre','etwa 20 Millionen Jahre'],a:2,why:'1,2 · 10¹⁷ / 10⁹ = 1,2 · 10⁸ Sekunden ≈ 3,9 Jahre. Bei n = 13 sind es nur 0,48 s, bei n = 25 schon 2 · 10⁷ Jahre: Θ(n!) explodiert.'}]},
{id:'z4-5',src:ZZ(4)+' · Aufgabe 5',title:'Permutationen: Zurücktauschen vergessen',for:['perm'],
 text:'<p>In PERMUTE fehlt versehentlich das Zurücktauschen (Zeile 7). Aufruf PERMUTE(A, 0, 3) mit A = ⟨1, 2, 3⟩.</p>'+C(`PERMUTE(A, k, n)
1 if k == n-1
2     print A
3 else
4     for i = k to n-1
5         exchange A[k] with A[i]
6         PERMUTE(A, k+1, n)
7         exchange A[k] with A[i]   // fehlt in der fehlerhaften Fassung`),
 parts:[{t:'fill',q:'Welche Ausgaben erscheinen in welcher Reihenfolge?',f:[['Ausgaben:','123, 132, 312, 321, 123, 132',{w:'16em'}]],why:'Ohne Zurücktauschen bleibt das Feld nach jedem rekursiven Aufruf verändert, und der nächste Tausch startet von einem anderen Feld aus.'},
 {t:'fill',q:'Welche Permutationen fehlen?',f:[['fehlen:','213, 231']],why:'Es gibt zwar 3! = 6 Ausgaben, aber nur 4 verschiedene: 123 und 132 erscheinen doppelt.'}]},
{id:'m3-1',src:MT(3)+' · Frage 1',title:'Brute Force: Teilmengen und Permutationen',for:['brute','perm','knapex','t-strat'],
 text:'<p>Eine Brute-Force-Suche prüft bei 8 Gegenständen alle Teilmengen und bei 8 Städten alle Reihenfolgen. Sie schafft 10 000 Kandidaten je Sekunde. <i>(Zahlen im Testat-Ausdruck ergänzt.)</i></p>',
 parts:[{t:'fill',q:'Bestimme:',f:[['Teilmengen:',256],['Permutationen:',40320],['Sekunden für alle Permutationen:',4]],why:'2⁸ = 256 Teilmengen; 8! = 40 320 Reihenfolgen; 40 320 / 10 000 ≈ 4 Sekunden. Fakultät wächst viel schneller als 2ⁿ.'}]},
/* ---------------- Duplikate ---------------- */
{id:'m6-18',src:MT(6)+' · Frage 18',title:'Duplikate: alle Paare oder vorsortieren?',for:['dupq','dups'],
 text:'<p>Ein Feld mit n = 43 Elementen soll darauf geprüft werden, ob alle Elemente verschieden sind.</p>',
 parts:[{t:'fill',q:'Bestimme:',f:[['Vergleiche, wenn alle Paare verglichen werden:',903],['Vergleiche benachbarter Elemente nach dem Sortieren:',42],['Laufzeit mit Vorsortieren (Mergesort):','Θ(n lg n)']],why:'Alle Paare: n(n − 1)/2 = 43 · 42 / 2 = 903. Nach dem Sortieren stehen gleiche Werte nebeneinander – n − 1 = 42 Vergleiche genügen. Das Sortieren dominiert: Θ(n lg n) statt Θ(n²).'}]}
]);
})();
