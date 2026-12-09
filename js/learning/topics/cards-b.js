/* ===== PseudoRithm · Weitere Themen (Teil B): Sortier-Theorie, Strategien, Listen, Bäume, Graphen, Verfahren wählen =====
   Sehr einfache Erklärungen mit Alltagsbeispielen. Aufgaben: js/learning/tasks/pool-theory-*.js (Zuordnung über die ID). */
(function(){'use strict';
/**
 * Beispielkasten.
 * @param {string} h Überschrift
 * @param {string} b Inhalt (HTML)
 * @returns {string} HTML
 */
const EX=(h,b)=>`<div class="lk-tpex"><b>Beispiel: ${h}</b><br>${b}</div>`;
/**
 * Raster aus kleinen Kärtchen (je Überschrift + Text).
 * @param {Array<[string,string]>} a Kärtchen
 * @returns {string} HTML
 */
const Q=a=>`<div class="lk-tpq">${a.map(x=>`<div><h5>${x[0]}</h5>${x[1]}</div>`).join('')}</div>`;

ALK.addTopic({id:'t-sortth',ico:'⚖️',title:'Sortieren: Stabilität und untere Schranke',sub:'Datensätze, stabile Verfahren und warum Vergleichssortierer nie schneller als n lg n sind',secs:[
 {h:'Schlüssel und Datensätze',html:`<p>Man sortiert selten nackte Zahlen, sondern <b>Datensätze</b>: Der <b>Schlüssel</b> ist das, wonach sortiert wird (z. B. Nachname), die <b>Satellitendaten</b> (Adresse, Telefon …) reisen mit.</p>${EX('Klassenliste','Sortiert nach Nachname oder nach Note – dieselben Datensätze, verschiedene Schlüssel.')}`},
 {h:'Was heißt stabil?',html:`<p>Ein Verfahren ist <b>stabil</b>, wenn Elemente mit <b>gleichem Schlüssel</b> ihre ursprüngliche Reihenfolge behalten.</p>${EX('Zweimal sortieren','Die Liste ist schon nach Vornamen sortiert. Jetzt sortiert man stabil nach Nachnamen: Bei gleichem Nachnamen bleiben die Vornamen alphabetisch. Mit einem instabilen Verfahren wäre das kaputt.')}
 ${Q([['stabil','Insertion Sort, Bubble Sort, Merge Sort, Counting Sort'],['nicht stabil','Selection Sort, Quicksort, Heapsort – sie tauschen über große Abstände']])}
 <p>Instabil heißt <b>nicht</b> „falsch sortiert“ – das Ergebnis ist trotzdem aufsteigend.</p>`},
 {h:'Die untere Schranke Ω(n lg n)',html:`<p>Ein Verfahren, das nur durch <b>Vergleichen</b> sortiert, lässt sich als Entscheidungsbaum zeichnen: Jede Frage „a &lt; b?“ ist ein Knoten, jedes Blatt eine mögliche Reihenfolge.</p>${EX('n = 3','3 Elemente haben 3! = 6 mögliche Reihenfolgen → mindestens 6 Blätter → Höhe mindestens ⌈lg 6⌉ = 3 Vergleiche im schlechtesten Fall.')}
 <p>Allgemein: Höhe ≥ lg(n!) = Θ(n lg n). Merge Sort und Heapsort sind also <b>optimal</b>. Counting Sort vergleicht nicht und schafft deshalb Θ(n + k).</p>`}
]});

ALK.addTopic({id:'t-strat',ico:'🧩',title:'Entwurfsstrategien',sub:'Divide, Decrease, Transform and Conquer, erschöpfende Suche, Greedy und dynamische Programmierung',secs:[
 {h:'Sechs Werkzeuge im Überblick',html:Q([['Divide and Conquer','Problem in Teile zerlegen, Teile lösen, zusammensetzen. <i>Merge Sort, Quicksort</i>'],['Decrease and Conquer','Problem um ein Stück verkleinern. <i>Insertion Sort, binäre Suche, Euklid</i>'],['Transform and Conquer','Erst umformen, dann lösen. <i>Vorsortieren, Heap</i>'],['Erschöpfende Suche','Alles durchprobieren. <i>Rucksack mit 2ⁿ Teilmengen</i>'],['Greedy','Immer die lokal beste Wahl. <i>Huffman, Prim, Kruskal</i>'],['Dynamische Programmierung','Teilergebnisse in einer Tabelle merken. <i>Münzwechsel, Rucksack</i>']])},
 {h:'Decrease and Conquer: drei Spielarten',html:`<ul><li><b>Um eine Konstante:</b> Insertion Sort sortiert n − 1 Elemente und fügt eins ein.</li><li><b>Um einen festen Faktor:</b> Binäre Suche halbiert jedes Mal.</li><li><b>Um eine variable Größe:</b> Euklid – wie stark b schrumpft, hängt vom Rest ab.</li></ul>${EX('Euklid: ggT(252, 105)','(252, 105) → (105, 42) → (42, 21) → (21, 0). Der ggT ist 21 – nach 4 Aufrufen. Regel: ggT(a, b) = ggT(b, a mod b), und ggT(a, 0) = a.')}
 ${EX('Potenzieren durch Quadrieren','2¹⁶ = ((((2²)²)²)²) braucht nur 4 Multiplikationen statt 15 – Θ(lg n) statt Θ(n).')}`},
 {h:'Transform and Conquer',html:Q([['Eingabe vereinfachen','Daten erst sortieren, dann binär suchen oder Nachbarn auf Duplikate prüfen.'],['Andere Darstellung','Daten in einer besseren Struktur speichern, z. B. Heap oder AVL-Baum.'],['Problemreduktion','Auf ein gelöstes Problem zurückführen: kgV(a, b) = a · b / ggT(a, b).']])+EX('Lohnt sich Vorsortieren?','n = 1024, k Suchen. Linear: k · 1024. Sortieren + binär: 10 240 + 10k. Ab k = 11 Suchen gewinnt das Vorsortieren.')},
 {h:'Erschöpfende Suche',html:`<p>Einfach <b>alles</b> ausprobieren. Garantiert richtig – aber oft viel zu langsam.</p><div class="lk-tw"><table class="lk-tab"><tr><th>Was wird probiert?</th><th>Anzahl</th><th>n = 10</th><th>n = 20</th></tr><tr><td>alle Teilmengen</td><td>2ⁿ</td><td>1 024</td><td>≈ 10⁶</td></tr><tr><td>alle Reihenfolgen</td><td>n!</td><td>3 628 800</td><td>≈ 2,4 · 10¹⁸</td></tr></table></div>${EX('Rundreise','Bei 20 Städten und 10⁹ Touren pro Sekunde dauert das Durchprobieren etwa 4 Jahre.')}`},
 {h:'Greedy oder dynamische Programmierung?',html:`<p><b>Greedy</b> nimmt immer das, was gerade am besten aussieht – schnell, aber nicht immer optimal.</p>${EX('Münzen 1, 6, 10 für 12 Cent','Greedy: 10 + 1 + 1 = drei Münzen. Optimal: 6 + 6 = zwei Münzen. Dynamische Programmierung probiert alle Teilbeträge und findet das sicher.')}
 <p>Greedy ist richtig, wenn die <b>Greedy-Wahl-Eigenschaft</b> gilt (z. B. Aktivitätsauswahl, gebrochener Rucksack, Huffman).</p>`}
]});

ALK.addTopic({id:'t-lists',ico:'🔗',title:'Felder, Listen und Grundoperationen',sub:'Feld oder verkettete Liste? Sondierende und verändernde Operationen, Dictionary',secs:[
 {h:'Feld und verkettete Liste',html:Q([['Feld (Array)','Wie eine Reihe nummerierter Schließfächer: Fach i sofort finden (Θ(1)), aber Einfügen in der Mitte heißt alle verschieben (Θ(n)).'],['Verkettete Liste','Wie eine Schnitzeljagd: Jedes Element zeigt auf das nächste. Umhängen ist billig (Θ(1)), Hinlaufen teuer (Θ(n)).']])+
 EX('Doppelt verkettete Liste 9 ⇄ 16 ⇄ 4 ⇄ 1','Löschen der 16: nur zwei Zeiger umbiegen (9 zeigt auf 4, 4 zurück auf 9). Vorn eine 25 einfügen: vier Zuweisungen. Beides unabhängig von n.')},
 {h:'Sondierend oder verändernd?',html:`<p>Operationen auf einer Menge teilt man in zwei Gruppen:</p>${Q([['sondierend','Fragt nur nach, ändert nichts: SEARCH, MINIMUM, MAXIMUM, STACK-EMPTY, QUEUE-EMPTY, A[i] lesen.'],['verändernd','Ändert die Menge: INSERT, DELETE, PUSH, POP, ENQUEUE, DEQUEUE.']])}<p>Wer beides tut (POP liefert einen Wert <b>und</b> entfernt ihn), zählt als verändernd.</p>`},
 {h:'Laufzeiten im Vergleich',html:`<div class="lk-tw"><table class="lk-tab"><tr><th>Operation</th><th>Feld</th><th>verkettete Liste</th></tr><tr><td>i-tes Element lesen</td><td>Θ(1)</td><td>Θ(n)</td></tr><tr><td>vorn einfügen</td><td>Θ(n)</td><td>Θ(1)</td></tr><tr><td>hinten einfügen (nur Kopf bekannt)</td><td>Θ(1)</td><td>Θ(n)</td></tr><tr><td>bekanntes Element löschen</td><td>Θ(n)</td><td>Θ(1) (doppelt verkettet)</td></tr><tr><td>suchen (unsortiert)</td><td>Θ(n)</td><td>Θ(n)</td></tr></table></div>`},
 {h:'Das Dictionary',html:`<p>Ein <b>Dictionary</b> (Wörterbuch) kann Suchen, Einfügen und Entfernen. Je nach Umsetzung kostet das unterschiedlich viel:</p><div class="lk-tw"><table class="lk-tab"><tr><th></th><th>Suchen</th><th>Einfügen</th><th>Entfernen</th></tr><tr><td>unsortierte Liste</td><td>Θ(n)</td><td>Θ(1)</td><td>Θ(n)</td></tr><tr><td>sortiertes Feld</td><td>Θ(lg n)</td><td>Θ(n)</td><td>Θ(n)</td></tr><tr><td>ausgeglichener Suchbaum</td><td>Θ(lg n)</td><td>Θ(lg n)</td><td>Θ(lg n)</td></tr><tr><td>Hashtabelle (im Mittel)</td><td>Θ(1)</td><td>Θ(1)</td><td>Θ(1)</td></tr></table></div>`}
]});

ALK.addTopic({id:'t-trees',ico:'🌲',title:'Bäume, Traversierung und Suchbäume',sub:'Begriffe, Höhe, Pre-/In-/Postorder, binäre Suchbäume und 2-3-Bäume',secs:[
 {h:'Baum-Begriffe',html:`<p>Ein Baum ist wie ein Stammbaum, nur auf dem Kopf: Oben die <b>Wurzel</b>, unten die <b>Blätter</b> (Knoten ohne Kinder).</p>${Q([['Tiefe','Wie viele Kanten von der Wurzel bis zum Knoten?'],['Höhe','Längster Weg von der Wurzel zu einem Blatt (in Kanten). Ein einzelner Knoten hat Höhe 0, der leere Baum −1.'],['Ebene k','Hat in einem Binärbaum höchstens 2ᵏ Knoten.'],['Vollständig','Alle Ebenen voll: Höhe h → 2<sup>h+1</sup> − 1 Knoten.']])}
 ${EX('Wie hoch mindestens?','1000 Knoten: Höhe 8 fasst nur 511, Höhe 9 fasst 1023 → mindestens Höhe 9 (= ⌊lg 1000⌋).')}`},
 {h:'Drei Arten, einen Baum zu durchlaufen',html:`<p>Alle drei gehen erst links, dann rechts – nur der <b>Zeitpunkt</b>, wann der Knoten selbst ausgegeben wird, ändert sich:</p>${Q([['Preorder','<b>ich</b> – links – rechts'],['Inorder','links – <b>ich</b> – rechts'],['Postorder','links – rechts – <b>ich</b>']])}
 ${EX('Ausdrucksbaum ((3 + 4) · 2) − 5','Preorder: − · + 3 4 2 5. Inorder: 3 + 4 · 2 − 5. Postorder: 3 4 + 2 · 5 − (umgekehrte polnische Notation; mit einem Stack ausgewertet ergibt das 9).')}
 <p><b>Rekonstruieren:</b> Preorder (erstes Element) oder Postorder (letztes Element) verrät die Wurzel, die Inorder teilt in links und rechts.</p>`},
 {h:'Binäre Suchbäume',html:`<p>In einem <b>binären Suchbaum</b> steht links von jedem Knoten nur Kleineres, rechts nur Größeres. Dann liefert die Inorder die <b>sortierte</b> Folge.</p>${EX('Einfügen 10, 20, 1, 6, 12','10 wird Wurzel. 20 &gt; 10 → rechts. 1 &lt; 10 → links. 6: links von 10, rechts von 1. 12: rechts von 10, links von 20.')}
 <p><b>Gefahr:</b> Sortiert eingefügte Schlüssel ergeben eine Kette (Höhe n − 1) – Suchen kostet dann Θ(n). Darum gibt es <b>balancierte</b> Bäume: den AVL-Baum (mit Rotationen) und den 2-3-Baum.</p>`},
 {h:'Der 2-3-Baum',html:`<p>Jeder Knoten hat <b>1 oder 2 Schlüssel</b> (2-Knoten bzw. 3-Knoten), alle Blätter liegen auf derselben Ebene.</p><ul><li>Eingefügt wird immer in ein Blatt.</li><li>Hat ein Knoten 3 Schlüssel, wird er <b>aufgespalten</b>: Der mittlere steigt zum Elternknoten auf.</li><li>Der Baum wächst nur, wenn die <b>Wurzel</b> platzt – darum bleiben alle Blätter auf einer Ebene.</li></ul>
 ${EX('Höhe 2','Mindestens 7 Schlüssel (nur 2-Knoten: 1 + 2 + 4), höchstens 26 (nur 3-Knoten: 2 · (1 + 3 + 9)).')}`}
]});

ALK.addTopic({id:'t-graphs',ico:'🕸️',title:'Graphen und Tiefensuche',sub:'Knoten, Kanten, Grad, Adjazenzliste und -matrix, Tiefensuche mit Zeiten und Kantenarten',secs:[
 {h:'Was ist ein Graph?',html:`<p>Ein Graph besteht aus <b>Knoten</b> (Punkte) und <b>Kanten</b> (Verbindungen). Damit lässt sich fast alles modellieren: Städte und Straßen, Freunde in einem Netzwerk, Kurse und Voraussetzungen.</p>${EX('Königsberger Brücken','Euler machte aus vier Landmassen vier Knoten und aus sieben Brücken sieben Kanten. Größe und Form der Inseln spielen keine Rolle.')}
 ${Q([['ungerichtet','Kante geht in beide Richtungen (Freundschaft).'],['gerichtet','Kante hat einen Pfeil (Einbahnstraße, „folgt“).'],['gewichtet','Kante hat eine Zahl (Entfernung, Kosten).']])}`},
 {h:'Grad und Handschlag-Lemma',html:`<p>Der <b>Grad</b> eines Knotens ist die Zahl seiner Kanten. Gerichtet unterscheidet man Eingangs- und Ausgangsgrad.</p><p><b>Handschlag-Lemma:</b> Summe aller Grade = 2 · Zahl der Kanten – jede Kante hat zwei Enden.</p>${EX('Party','Wenn sich 7 Paare die Hand geben, zählt jeder Handschlag bei zwei Personen: zusammen 14 „Hände“.')}`},
 {h:'Darstellung im Rechner',html:Q([['Adjazenzliste','Zu jedem Knoten eine Liste seiner Nachbarn. Platz Θ(V + E). Gut für dünne Graphen.'],['Adjazenzmatrix','Tabelle V × V mit 1 = Kante, 0 = keine. Platz Θ(V²). Ungerichtet symmetrisch: jede Kante steht zweimal.']])+EX('Liste lesen','0: 1, 3 · 1: 0, 2, 4 · 2: 1, 3 · 3: 0, 2, 4 · 4: 1, 3 – zusammen 12 Einträge, also 6 Kanten.')},
 {h:'Tiefensuche (DFS)',html:`<p>Die <b>Tiefensuche</b> geht so weit wie möglich in eine Richtung und kehrt erst um, wenn es nicht weitergeht – wie beim Erkunden eines Labyrinths. Jeder Knoten bekommt eine <b>Entdeckungszeit d</b> und eine <b>Abschlusszeit f</b>.</p>
 ${Q([['Baumkante','Führt zu einem neuen (weißen) Knoten.'],['Rückwärtskante','Führt zu einem Vorfahren, der noch offen ist → Zyklus!'],['Vorwärtskante','Führt zu einem schon fertigen Nachfahren.'],['Querkante','Führt in einen anderen, schon fertigen Ast.']])}
 <p><b>Klammersatz:</b> Die Intervalle [d, f] zweier Knoten liegen entweder getrennt oder ineinander – wie richtig gesetzte Klammern.</p>
 ${EX('Breiten- oder Tiefensuche?','Bekannte nach Entfernung ausgeben → Breitensuche (Wellen). Zyklus finden, topologisch sortieren, Labyrinth erkunden → Tiefensuche.')}`}
]});

ALK.addTopic({id:'t-choose',ico:'🧰',title:'Das richtige Verfahren wählen',sub:'Welche Datenstruktur, welcher Algorithmus passt zu welchem Problem?',secs:[
 {h:'Fragen, die man sich stellt',html:`<ul><li>Ändern sich die Daten oft oder nie?</li><li>Wird viel gesucht – oder immer nur das Größte gebraucht?</li><li>Wie groß ist n? Reicht Θ(n²) noch?</li><li>Brauche ich eine Garantie im schlechtesten Fall?</li><li>Ist das Problem eins, bei dem Greedy sicher funktioniert?</li></ul>`},
 {h:'Datenstrukturen-Spickzettel',html:`<div class="lk-tw"><table class="lk-tab"><tr><th>Wenn …</th><th>dann …</th><th>weil …</th></tr><tr><td>immer das Wichtigste zuerst</td><td>Heap</td><td>Maximum in Θ(1), Einfügen/Entnehmen in Θ(lg n)</td></tr><tr><td>oft suchen, einfügen, löschen</td><td>AVL- oder 2-3-Baum</td><td>alles in Θ(lg n), garantiert</td></tr><tr><td>Daten ändern sich nie</td><td>sortiertes Feld</td><td>binäre Suche, wenig Speicher</td></tr><tr><td>schnell im Mittel, Ordnung egal</td><td>Hashtabelle</td><td>erwartet Θ(1)</td></tr><tr><td>Stapel / Warteschlange</td><td>Stack / Queue</td><td>Θ(1) je Operation</td></tr></table></div>`},
 {h:'Algorithmen-Spickzettel',html:`<div class="lk-tw"><table class="lk-tab"><tr><th>Problem</th><th>Verfahren</th></tr><tr><td>Sortieren, garantiert schnell und stabil</td><td>Merge Sort</td></tr><tr><td>Sortieren, kleiner Zahlenbereich</td><td>Counting Sort</td></tr><tr><td>fast sortiert, wenige Elemente</td><td>Insertion Sort</td></tr><tr><td>sortiert suchen</td><td>binäre Suche</td></tr><tr><td>kürzeste Wege, Gewichte ≥ 0</td><td>Dijkstra</td></tr><tr><td>kürzeste Wege zwischen allen Paaren, auch negativ</td><td>Floyd-Warshall</td></tr><tr><td>günstigstes Netz, das alles verbindet</td><td>Prim oder Kruskal</td></tr><tr><td>verlustfrei komprimieren</td><td>Huffman</td></tr><tr><td>optimale Auswahl mit Tabelle</td><td>dynamische Programmierung</td></tr><tr><td>kleines n, Lösung muss sicher sein</td><td>erschöpfende Suche</td></tr></table></div>`}
]});
})();
