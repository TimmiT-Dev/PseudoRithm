/* ===== PseudoRithm · Typische Aufgaben: ungerichteter Graph, Breiten- und Tiefensuche, Brute Force =====
   Eigene Übungen im Stil der Moodle-Testate (Woche 3). Viele benutzen den Testat-Graphen mit den Kanten
   {0,2}, {0,4}, {2,4}, {3,4}, {4,5}, {4,6}, damit man ihn einmal mit allen Verfahren durchspielt.
   Alle Werte wurden mit den Lernkarten (ugraph, bfs, dfs, brute) nachgerechnet. */
(function(){'use strict';
const EU='Eigene Übung';
const INF={alt:['inf','unendlich','oo','∞','-']};
const TG='<p>Ungerichteter Graph mit den Knoten 0 bis 6 und den Kanten {0,2}, {0,4}, {2,4}, {3,4}, {4,5}, {4,6} (der Graph aus Moodle-Testat Woche 3, Frage 7). Nachbarn werden <b>aufsteigend</b> besucht.</p>';

ALK.addTasks([
/* ---------------- Ungerichteter Graph ---------------- */
{id:'g-ug1',src:EU,title:'Grad, Komponenten und Zyklus bestimmen',for:['ugraph','t-graphs'],
 text:'<p>Ungerichteter Graph mit den Knoten 0 bis 5 und den Kanten {0,1}, {0,2}, {1,2}, {3,4}.</p>',
 parts:[{t:'grid',q:'Grad jedes Knotens:',head:['','0','1','2','3','4','5'],rows:[['Grad',{a:2},{a:2},{a:2},{a:1},{a:1},{a:0}]],why:'Grad = Zahl der Kanten am Knoten. Knoten 5 hat keine Kante (isoliert).'},
 {t:'fill',f:[['Gradsumme:',8],['Zahl der Kanten:',4],['Zusammenhangskomponenten:',3]],why:'Gradsumme 2 + 2 + 2 + 1 + 1 + 0 = 8 = 2 · 4. Komponenten: {0, 1, 2}, {3, 4} und {5}.'},
 {t:'multi',q:'Welche Aussagen sind richtig?',o:['Der Graph enthält einen Zyklus.','Der Graph ist zusammenhängend.','Der Graph ist ein Wald.','Entfernt man die Kante {1,2}, gibt es keinen Zyklus mehr.'],a:[0,3],why:'0 – 1 – 2 – 0 ist ein Kreis (also kein Wald). Wald-Regel: 4 Kanten &gt; n − c = 6 − 3 = 3. Ohne {1,2} sind es 3 = n − c Kanten: kein Zyklus. Zusammenhängend ist er nicht (3 Komponenten).'}]},
{id:'g-ug2',src:EU,title:'Kanten aus der Gradsumme',for:['ugraph','t-graphs'],
 text:'<p>In einem ungerichteten Graphen mit 5 Knoten haben die Knoten die Grade 3, 3, 2, 2, 2.</p>',
 parts:[{t:'fill',f:[['Gradsumme:',12],['Zahl der Kanten:',6]],why:'Handschlag-Lemma: Summe der Grade = 2 · |E|. 3 + 3 + 2 + 2 + 2 = 12, also |E| = 12 / 2 = 6.'},
 {t:'mc',q:'Kann es einen ungerichteten Graphen mit den Graden 3, 3, 2, 2, 1 geben?',o:['Ja','Nein – die Gradsumme 11 ist ungerade.'],a:1,why:'Jede Kante zählt bei zwei Knoten. Die Gradsumme ist darum immer gerade. 11 ist ungerade → so einen Graphen gibt es nicht.'}]},
{id:'g-ug3',src:EU,title:'Wald-Regel: Zyklus ohne Zeichnung erkennen',for:['ugraph','t-graphs'],
 text:'<p>Ein ungerichteter Graph (ohne doppelte Kanten und ohne Schlingen) hat n = 10 Knoten und c = 3 Zusammenhangskomponenten.</p>',
 parts:[{t:'fill',f:[['So viele Kanten hat er, wenn er keinen Zyklus hat:',7]],why:'Ein Wald mit n Knoten und c Komponenten hat genau n − c = 10 − 3 = 7 Kanten (jede Komponente mit k Knoten ist ein Baum mit k − 1 Kanten).'},
 {t:'mc',q:'Der Graph hat 8 Kanten. Was folgt daraus?',o:['Er hat sicher einen Zyklus.','Er hat sicher keinen Zyklus.','Man kann es ohne Zeichnung nicht sagen.'],a:0,why:'8 &gt; n − c = 7. Mehr Kanten, als ein Wald haben kann → es muss einen Zyklus geben.'}]},
{id:'g-ug4',src:EU,title:'Begriffe rund um den Zusammenhang',for:['ugraph','t-graphs'],
 text:'<p>Entscheide, ob die Aussagen über ungerichtete Graphen stimmen.</p>',
 parts:[{t:'tf',s:[['Ein isolierter Knoten (Grad 0) ist eine eigene Zusammenhangskomponente.',true],['Ein zusammenhängender Graph mit n Knoten und n − 1 Kanten ist ein Baum.',true],['Jeder Graph mit einem Zyklus ist zusammenhängend.',false],['Die Gradsumme kann ungerade sein.',false],['Ein Graph mit genau einer Zusammenhangskomponente ist zusammenhängend.',true]],
  why:'Ein isolierter Knoten erreicht nur sich selbst → eigene Komponente. Zusammenhängend mit n − 1 Kanten heißt: kein Zyklus → Baum. Ein Zyklus sagt nichts über den Rest des Graphen (im Testat-Graphen gibt es einen Zyklus und trotzdem 2 Komponenten). Die Gradsumme ist immer 2 · |E|, also gerade.'}]},
/* ---------------- Breitensuche auf dem Testat-Graphen ---------------- */
{id:'g-bfs1',src:EU,title:'Breitensuche auf dem Testat-Graphen',for:['bfs','ugraph'],
 text:TG+'<p>Die Breitensuche startet bei Knoten 0. Für „nicht erreichbar“ kannst du ∞ schreiben.</p>',
 parts:[{t:'grid',q:'Abstand d jedes Knotens vom Start:',head:['','0','1','2','3','4','5','6'],rows:[['d',{a:0},Object.assign({a:'∞'},INF),{a:1},{a:2},{a:1},{a:2},{a:2}]],why:'Ebene 0: Knoten 0. Ebene 1: seine Nachbarn 2 und 4. Ebene 2: die neuen Nachbarn von 4, also 3, 5 und 6. Knoten 1 hat keine Kante und wird nie erreicht (d = ∞).'},
 {t:'fill',f:[['Reihenfolge, in der die Knoten aus der Schlange kommen:','0, 2, 4, 3, 5, 6',{w:'12em'}],['Vorgänger π von 5:',4]],why:'Q = ⟨0⟩ → ⟨2, 4⟩ → (2 bringt nichts Neues) ⟨4⟩ → ⟨3, 5, 6⟩. Die Knoten 3, 5 und 6 werden alle von 4 aus entdeckt.'}]},
/* ---------------- Tiefensuche ---------------- */
{id:'g-dfs1',src:EU,title:'Tiefensuche auf dem Testat-Graphen (ungerichtet)',for:['dfs','ugraph'],
 text:TG+'<p>Die Hauptschleife geht die Knoten 0, 1, …, 6 durch.</p>',
 parts:[{t:'grid',q:'Entdeckungszeit d und Abschlusszeit f:',head:['','0','1','2','3','4','5','6'],rows:[['d',{a:1},{a:13},{a:2},{a:4},{a:3},{a:6},{a:8}],['f',{a:12},{a:14},{a:11},{a:5},{a:10},{a:7},{a:9}]],
  why:'0 (d = 1) → 2 (d = 2) → 4 (d = 3) → 3 (4/5) → 5 (6/7) → 6 (8/9); dann wird 4 fertig (10), 2 (11), 0 (12). Knoten 1 ist isoliert: Die Hauptschleife startet dort einen zweiten Suchbaum mit 13/14.'},
 {t:'fill',f:[['Welche Kante ist eine Rückwärtskante?','{0,4}',{alt:['0,4','4,0','{4,0}','0-4','4-0','(4,0)','(0,4)']}],['Wie viele Baumkanten gibt es?',5],['Wie viele Suchbäume entstehen?',2]],
  why:'Von 4 aus sieht man die Kante zu 0. Knoten 0 ist noch grau (offen) und nicht der Vorgänger von 4 (das ist 2) → Rückwärtskante, Zyklus 0 – 2 – 4 – 0. Baumkanten: {0,2}, {2,4}, {3,4}, {4,5}, {4,6}. Zwei Suchbäume, weil der Graph zwei Komponenten hat.'}]},
{id:'g-dfs2',src:EU,title:'Farben während der Tiefensuche',for:['dfs'],
 text:'<p>Gerichteter Graph mit den Kanten (0,1), (1,2), (0,3), (4,5), (2,0), (5,4), (3,2), (4,3) (Übungszettel 3, Aufgabe 8). Hauptschleife 0, …, 5; Nachbarn aufsteigend.</p>',
 parts:[{t:'mc',q:'Welche Knoten sind grau, wenn die Kante (2,0) untersucht wird?',o:['nur 2','0, 1 und 2','0 und 2','alle Knoten'],a:1,why:'Der Aufrufstapel ist DFS-VISIT(0) → DFS-VISIT(1) → DFS-VISIT(2). Grau sind genau die Knoten im Stapel: 0, 1, 2. Weil 0 grau ist, ist (2,0) eine Rückwärtskante.'},
 {t:'fill',f:[['Wert der Uhr ganz am Ende:',12]],why:'Jeder der 6 Knoten bekommt genau zwei Zeitstempel (d und f): 2 · 6 = 12.'}]},
/* ---------------- Brute Force ---------------- */
{id:'g-bf1',src:EU,title:'Brute Force: Teilmengen und Zeit',for:['brute','knapex'],
 text:'<p>Ein Rucksack-Programm probiert bei n = 10 Gegenständen alle Auswahlen aus. Es schafft 100 Kandidaten pro Sekunde.</p>',
 parts:[{t:'fill',f:[['Anzahl der Teilmengen:',1024],['Sekunden (gerundet):',10]],why:'2¹⁰ = 1 024. Zeit = 1 024 ÷ 100 = 10,24 s ≈ 10 s.'},
 {t:'fill',q:'Wie ändert sich das bei n = 11?',f:[['Anzahl der Teilmengen:',2048],['Sekunden (gerundet):',20]],why:'Ein Gegenstand mehr verdoppelt die Teilmengen: 2¹¹ = 2 048 → 20,48 s ≈ 20 s.'}]},
{id:'g-bf2',src:EU,title:'Brute Force: Rundreise mit 12 Städten',for:['brute','perm'],
 text:'<p>Für eine Rundreise sollen alle Reihenfolgen von 12 Städten geprüft werden. Der Rechner schafft 1 000 000 Kandidaten pro Sekunde.</p>',
 parts:[{t:'fill',f:[['Anzahl der Reihenfolgen 12!:',479001600,{w:'9em'}],['Sekunden (gerundet):',479],['Minuten (gerundet):',8]],why:'12! = 12 · 11 · … · 1 = 479 001 600. Zeit = 479 001 600 ÷ 1 000 000 = 479,0016 s ≈ 479 s. 479 ÷ 60 = 7,98 ≈ 8 Minuten.'},
 {t:'mc',q:'Wie lange dauert es ungefähr mit 13 Städten?',o:['etwa doppelt so lange','etwa 13-mal so lange','etwa 13 Sekunden länger'],a:1,why:'13! = 13 · 12!. Eine Stadt mehr multipliziert die Zahl der Reihenfolgen mit 13: ≈ 6 227 s ≈ 104 Minuten.'}]},
{id:'g-bf3',src:EU,title:'Brute Force: 2ⁿ oder n!?',for:['brute','t-strat'],
 text:'<p>Welche Formel gibt die Zahl der Kandidaten an?</p>',
 parts:[{t:'match',s:[['Welche von n Gegenständen packe ich in den Rucksack?','2ⁿ'],['In welcher Reihenfolge besuche ich n Städte?','n!'],['Welche von n Lampen sind an, welche aus?','2ⁿ'],['Wie stelle ich n Bücher nebeneinander ins Regal?','n!']],o:['2ⁿ','n!'],
  why:'Merkregel: „drin oder nicht drin“ (Auswahl, an/aus) → 2ⁿ Teilmengen. „Wer kommt zuerst, wer danach?“ (Anordnung) → n! Reihenfolgen.'},
 {t:'fill',q:'Rechne aus:',f:[['2¹⁶ =',65536],['6! =',720],['2³⁰ Kandidaten bei 1 000 000 pro Sekunde, Sekunden gerundet:',1074]],why:'2¹⁶ = 65 536. 6! = 6 · 5 · 4 · 3 · 2 · 1 = 720. 2³⁰ = 1 073 741 824 → ÷ 1 000 000 = 1 073,74 s ≈ 1 074 s (≈ 18 Minuten).'}]}
]);
})();
