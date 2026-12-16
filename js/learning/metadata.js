/* ===== PseudoRithm · Lernkarten: zentrale Metadaten =====
   EINE Stelle für
   (1) Speicherkomplexität (Θ/O wie in der Vorlesung), zusätzlicher Speicherbedarf, In-Place-Eigenschaft,
   (2) die Kompaktregel der Schrittdarstellung (cmp): 'grp' = ein Schritt je Schleifendurchlauf/Block (Gruppen aus der Aufzeichnung),
       'none' = jeder aufgezeichnete Schritt ist bereits ein Durchlauf bzw. eine sinnvolle Einzelaktion.
   Quelle der Werte: Vorlesungsfolien A205 (01A/01B, 02A, 03A, 04A, 05A, 06A, 07A, 07B, 08A, 08B, 09A, 09B). */
(function(){'use strict';
const DEF='<i>In place</i> (Vorlesung): Ein Verfahren arbeitet in place, wenn nur eine <b>konstante</b> Anzahl von Elementen außerhalb des Eingabefeldes gespeichert wird.';
ALK.IP_DEF=DEF;
const META={};
/* M(id, Kompaktregel, zusätzlicher Speicher, Gesamtspeicher inkl. Eingabe, In-Place (true|false|'cond'), Begründung Speicher, Begründung In-Place) */
const M=(id,cmp,e,t,ip,w,p)=>{META[id]={cmp,extra:e,total:t,ip,w,p}};


/* --- Rekursion --- */
M('fak','none','Θ(n)','Θ(n)',false,'Jeder wartende Aufruf liegt auf dem Aufrufstapel: bis zu n Aufrufe gleichzeitig, also Θ(n). (Eine Schleife <code>for i = 2 to n</code> käme mit Θ(1) aus.)','Der Aufrufstapel wächst mit n – das ist mehr als konstant viel zusätzlicher Speicher.');
M('perm','none','Θ(n)','Θ(n)',false,'Es wird nur das Feld A (die Eingabe) umgebaut. Der Aufrufstapel ist höchstens n tief: Θ(n) (Vorlesung 04A: „Speicher: Θ(n) für den Aufrufstapel“).','Das Feld A wird zwar durch Tauschen verändert, aber der Aufrufstapel wächst mit n – streng nach der Definition also nicht in place.');
M('cutnaive','none','Θ(n)','Θ(n)',false,'Nur der Aufrufstapel: höchstens n tief (CUT-ROD(n) → CUT-ROD(n−1) → …). Es werden keine Tabellen gespeichert.','Der Rekursionsstapel wächst mit n.');
M('fibmemo','none','Θ(n)','Θ(n)',false,'Das Merk-Feld F hat n + 1 Plätze, dazu kommt ein Aufrufstapel bis Tiefe n: zusammen Θ(n).','Zusätzliches Merk-Feld F mit n + 1 Plätzen und ein wachsender Aufrufstapel.');
M('fibbu','none','Θ(n)','Θ(n)',false,'Das Feld F hat n + 1 Plätze: Θ(n) (Vorlesung 08A). Weil nur die letzten beiden Werte gebraucht werden, ginge es auch mit Θ(1).','In dieser Fassung wird ein zusätzliches Feld F der Größe n + 1 angelegt. (Mit nur zwei Variablen wäre es in place.)');
M('rodmemo','none','Θ(n)','Θ(n)',false,'Die Tabelle r hat n + 1 Einträge; dazu kommt der Aufrufstapel mit höchstens n Aufrufen: Θ(n).','Zusätzliche Tabelle r und wachsender Aufrufstapel.');
M('rodbu','grp','Θ(n)','Θ(n)',false,'Die Tabellen r und s haben n + 1 Einträge: Θ(n) (Vorlesung 08A). Es gibt keinen Aufrufstapel.','Zusätzliche Tabellen r und s, deren Größe von n abhängt.');
M('rodsol','none','Θ(1)','Θ(n)',true,'Die Tabelle s wird nur <b>gelesen</b>; zusätzlich gibt es nur die Variable n: Θ(1) (die Ausgabe nicht gerechnet). Der Gesamtspeicher Θ(n) steckt in der schon vorhandenen Tabelle s.','Es werden nur wenige Einzelvariablen angelegt, keine neuen Felder.');
M('coin','grp','Θ(b)','Θ(b)',false,'Die Felder z und c haben b + 1 Plätze: Θ(b) (Vorlesung 08A: „Zeit Θ(k · b), Speicher Θ(b)“).','Zusätzliche Felder z und c, deren Größe vom Betrag b abhängt.');
M('knap','grp','Θ(n · W)','Θ(n · W)',false,'Die Tabelle K hat (n + 1) · (W + 1) Felder: Θ(n · W) (Vorlesung 08A). Wenn nur der beste Wert gebraucht wird, reichen zwei Zeilen: Θ(W).','Zusätzliche Tabelle K mit n · W Feldern.');
M('knapitems','none','Θ(1)','Θ(n · W)',true,'Außer der schon vorhandenen Tabelle K wird nur die Variable w gebraucht: Θ(1) (die Ausgabe nicht gerechnet).','Nur wenige Einzelvariablen; die Tabelle K ist Eingabe und wird nur gelesen.');
M('sieve','none','Θ(n)','Θ(n)',false,'Das Feld A hat n + 1 Plätze, die Liste L höchstens so viele Einträge: Θ(n).','Zusätzliches Feld A der Größe n + 1.');
M('dupq','grp','Θ(1)','Θ(n)',true,'Nur die Variablen i, j und duplicate: Θ(1). Der Gesamtspeicher Θ(n) ist das Eingabefeld A.','Nur wenige Einzelvariablen, das Feld A wird nicht kopiert.');
M('dups','none','Θ(1) bis Θ(n)','Θ(n)','cond','Das hängt vom Sortierverfahren ab: Heap Sort sortiert in place (Θ(1)), Merge Sort braucht ein Hilfsfeld (Θ(n)). Die Prüfschleife braucht nur i: Θ(1).','<b>In place</b>, wenn „sort A“ ein In-Place-Verfahren ist (z. B. Heap Sort). <b>Nicht in place</b>, wenn wie im Beispiel Merge Sort benutzt wird (Hilfsfeld).');
M('binom','grp','Θ(n · k)','Θ(n · k)',false,'Mit der ganzen Tabelle: Θ(n · k). Da jede Zeile nur die Zeile darüber braucht, reichen auch zwei Zeilen: Θ(k) (Plenumsfrage der Vorlesung 08B: „Wie viele Zeilen müssen Sie gleichzeitig speichern?“).','Zusätzliche Tabelle mit n · k Feldern (auch die platzsparende Variante mit zwei Zeilen braucht ein zusätzliches Feld der Größe k).');
M('knapex','none','Θ(n)','Θ(n)',false,'Nur der Aufrufstapel: höchstens n + 1 Aufrufe tief. Es wird keine Tabelle gespeichert.','Der Rekursionsstapel wächst mit n.');
M('mco','grp','Θ(n²)','Θ(n²)',false,'Die beiden Tabellen m und s haben je n × n Felder: Θ(n²) (Vorlesung 08B).','Zusätzliche Tabellen m und s mit n² Feldern.');
M('printparens','none','Θ(n)','Θ(n²)',false,'Der Aufrufstapel ist höchstens n tief (bei einer „schiefen“ Klammerung): Θ(n). Die Tabelle s (Θ(n²)) ist schon da und gehört zur Eingabe.','Der Rekursionsstapel wächst mit n.');

/* --- Sortieren (Folien 01A, 05A, 06A, 07A: Tabelle „Sortierverfahren im Überblick“) --- */
M('bubble','grp','Θ(1)','Θ(n)',true,'Bubble Sort arbeitet direkt im vorhandenen Feld. Zusätzlich braucht er nur wenige Einzelvariablen (i, j und einen Platz zum Tauschen): Θ(1). Der Gesamtspeicher Θ(n) ist das Eingabefeld selbst.','Das Feld wird durch Vertauschen im Feld selbst sortiert, es gibt kein zweites Feld.');
M('selection','grp','Θ(1)','Θ(n)',true,'Selection Sort sortiert direkt im Feld. Gebraucht werden nur i, j, min und ein Platz zum Tauschen: Θ(1) (Vorlesung 03A: „arbeitet in place: ja“).','Nur wenige Einzelvariablen, das Feld wird durch Tauschen im Feld selbst umgeordnet.');
M('insertion','grp','Θ(1)','Θ(n)',true,'Insertion Sort arbeitet im Feld. Zusätzlich gibt es nur i, j und key – eine einzelne Zahl, kein neues Feld: Θ(1) (Vorlesung 01A: „Θ(1) zusätzlicher Speicher, das Feld wird in place sortiert“).','Nur konstant viele Elemente (key, i, j) liegen außerhalb des Eingabefeldes.');
M('merge','grp','Θ(n)','Θ(n)',false,'Beim Mischen werden die beiden Hälften in die Hilfsfelder <b>L</b> und <b>R</b> kopiert. Zusammen sind L und R so groß wie das gerade bearbeitete Teilfeld (r − p + 1 Plätze) – beim letzten MERGE also <b>n Plätze</b>. Die Hilfsfelder werden nacheinander wiederverwendet, nicht aufaddiert; der Aufrufstapel ist nur lg n tief. Vorlesung 01A/07A: <b>Θ(n)</b> zusätzlicher Speicher („der Preis für die bessere Laufzeit“).','Nicht in place: MERGE legt die Hilfsfelder L und R an, deren Größe mit n wächst (beim obersten MERGE insgesamt n Plätze). Vorlesung 06A: „Mergesort – in-place: nein, Hilfsfeld“.');
M('quick','grp','Θ(lg n) bis Θ(n)','Θ(n)',true,'PARTITION arbeitet in place (Θ(1) zusätzlicher Speicher, Vorlesung 05A). Weil Quick Sort rekursiv ist, liegt aber ein Aufrufstapel im Speicher: im besten und mittleren Fall Θ(lg n) tief, im schlechtesten Fall (unausgeglichene Aufteilung) Θ(n) (Vorlesung 05A/07A: „Θ(lg n) bis Θ(n)“).','In place: Das Feld wird nur durch Tauschen umgeordnet, es gibt kein Hilfsfeld. (Vorlesung 05A: „Quick Sort ist in place, aber nicht stabil“.) Der Aufrufstapel ist kein Hilfsfeld mit Elementen, sondern Verwaltungsspeicher der Rekursion.');
M('counting','none','Θ(n + k)','Θ(n + k)',false,'Es gibt zwei zusätzliche Felder: das Zählfeld C mit k + 1 Plätzen und das Ausgabefeld B mit n Plätzen: Θ(n + k) (Vorlesung 07A).','Nicht in place: C und B sind zusätzliche Felder, deren Größe von n und k abhängt.');

/* --- Suchen & Auswählen --- */
M('linear','none','Θ(1)','Θ(n)',true,'Außer dem Feld selbst wird nur die Laufvariable i gebraucht.','Es wird nichts kopiert oder neu angelegt.');
M('binary','none','Θ(1)','Θ(n)',true,'Gebraucht werden nur low, high und mid. (Die rekursive Fassung bräuchte Θ(lg n) Aufrufstapel – diese Schleifen-Variante nicht.)','Nur drei Einzelvariablen, das Feld wird nicht kopiert.');
M('maximum','none','Θ(1)','Θ(n)',true,'Nur die Variable maximum plus die Laufvariable i.','Nur wenige Einzelvariablen, kein neues Feld.');
M('naive','grp','Θ(1)','Θ(n + m)',true,'Nur die Variablen s und j; Text T und Muster P werden nur gelesen.','Nur wenige Einzelvariablen, keine zusätzlichen Felder.');
M('horspool','grp','Θ(|Σ|)','Θ(n + m + |Σ|)',false,'Die Shift-Tabelle hat für jedes Zeichen des Alphabets Σ einen Eintrag: Θ(|Σ|). Ihre Größe hängt nicht von n ab, nur vom Alphabet (Vorlesung 07A: Vorverarbeitung Θ(m + |Σ|)).','Nicht in place: Es wird eine zusätzliche Datenstruktur (die Shift-Tabelle) angelegt. Ihre Größe hängt nur vom Alphabet ab, nicht von n.');
M('kmp','grp','Θ(m)','Θ(n + m)',false,'Die Präfixfunktion π hat m Einträge: Θ(m) (Vorlesung 07A).','Nicht in place: Die Tabelle π ist ein zusätzliches Feld der Größe m.');
M('quickselect','none','Θ(lg n) bis Θ(n)','Θ(n)',true,'Wie bei Quick Sort arbeitet PARTITION in place; nur der Aufrufstapel der Rekursion wächst: im Mittel Θ(lg n), im schlechtesten Fall Θ(n).','In place: Das Feld wird nur durch Tauschen umgeordnet, es gibt kein Hilfsfeld (wie bei Quick Sort).');

/* --- Datenstrukturen --- */
M('stack','none','Θ(1)','Θ(n)',true,'Jede Operation (PUSH, POP) braucht Θ(1) Zeit und Θ(1) zusätzlichen Speicher. Das Feld mit den n gespeicherten Elementen ist die Datenstruktur selbst: Θ(n) (Vorlesung 01B).','Die Operationen arbeiten in place: nur konstant viel zusätzlicher Speicher (Vorlesung 01B).');
M('queue','none','Θ(1)','Θ(n)',true,'Jede Operation (ENQUEUE, DEQUEUE) braucht Θ(1) Zeit und Θ(1) zusätzlichen Speicher. Das Feld mit den gespeicherten Elementen ist die Datenstruktur selbst: Θ(n).','Die Operationen arbeiten in place: nur konstant viel zusätzlicher Speicher (Zeiger head und tail).');
M('heapbuild','grp','Θ(1)','Θ(n)',true,'Der Heap wird direkt im Feld A aufgebaut. MAX-HEAPIFY braucht Θ(1) zusätzlichen Speicher, wenn die Rekursion in eine Schleife umgeschrieben wird (Vorlesung 06A; bei rekursiver Schreibweise kommt ein Aufrufstapel der Tiefe ⌊lg n⌋ dazu).','In place: Das Feld A wird durch Tauschen umgeordnet, es gibt kein zweites Feld.');
M('heapextract','none','Θ(1)','Θ(n)',true,'Die Wurzel wird mit dem letzten Element getauscht, der Heap im selben Feld verkürzt: Θ(1) zusätzlicher Speicher (Vorlesung 06A, Schleifenfassung von MAX-HEAPIFY).','In place: Es wird nur im Feld A getauscht.');
M('heapinsert','none','Θ(1)','Θ(n)',true,'Das neue Element wird hinten im Feld angehängt und durch Tauschen nach oben geschoben: Θ(1) zusätzlicher Speicher (das Feld A hat dafür Platz).','In place: Es wird nur im Feld A getauscht, kein zweites Feld.');
M('avl','grp','Θ(n)','Θ(n)',false,'Jeder Schlüssel bekommt einen eigenen Knoten: Θ(n). Die rekursive Einfüge-Funktion braucht zusätzlich einen Aufrufstapel der Tiefe Θ(lg n), weil der AVL-Baum ausgeglichen ist (Vorlesung 05A: Stapel Θ(h)).','Nicht in place: Der Baum ist eine zusätzliche Struktur mit einem Knoten je Schlüssel.');
M('tree23','grp','Θ(n)','Θ(n)',false,'Jeder Schlüssel liegt in einem Knoten: Θ(n). Der Aufrufstapel des Einfügens ist so tief wie der Baum, also Θ(lg n).','Nicht in place: Der Baum ist eine zusätzliche Struktur mit n Schlüsseln in Knoten.');
M('bintree','grp','Θ(h)','Θ(n)',false,'Der Baum selbst hat n Knoten-Records: Θ(n). Zusätzlich brauchen die rekursiven Durchläufe (TREE-INSERT, PREORDER, INORDER, POSTORDER, HEIGHT) einen Aufrufstapel, der so tief ist wie der Baum: Θ(h) – zwischen Θ(lg n) (ausgeglichen) und Θ(n) (Kette). Darstellung als Graph: Adjazenzliste Θ(V + E) = Θ(n), Adjazenzmatrix Θ(V²) = Θ(n²).','Nicht in place: Jeder neue Schlüssel bekommt einen eigenen Knoten, und der Aufrufstapel der Rekursion wächst mit der Höhe h.');
M('hashchain','none','Θ(m + n)','Θ(m + n)',false,'Die Tabelle hat m Plätze, dazu kommen n Listenknoten: Θ(m + n) (Vorlesung 07B).','Nicht in place: Tabelle T mit m Plätzen und verkettete Listen sind zusätzliche Strukturen.');
M('hashprobe','none','Θ(m)','Θ(m)',false,'Die Tabelle T hat m Plätze, die Schlüssel liegen direkt in der Tabelle (m ≥ n/α, Vorlesung 07B): Θ(m).','Nicht in place: Die Hashtabelle T mit m Plätzen ist ein zusätzliches Feld.');

/* --- Graphen --- */
M('bfs','grp','Θ(V)','Θ(V + E)',false,'Warteschlange, Farben, Entfernungen d und Vorgänger π haben je höchstens V Einträge: Θ(V) (wie bei der Tiefensuche in Vorlesung 04A: „Speicher: Θ(V)“). Der Graph selbst (Adjazenzliste) braucht Θ(V + E) (Vorlesung 03A).','Nicht in place: Warteschlange Q und die Felder für Farbe, Entfernung und Vorgänger sind zusätzliche Strukturen der Größe V.');
M('floyd','grp','Θ(n²)','Θ(n²)',false,'Die Matrizen D und P haben je n × n Einträge: Θ(n²) (Vorlesung 08B: „Θ(n³) Zeit, Θ(n²) Speicher“).','Nicht in place: Die Matrizen D und P sind zusätzliche Felder der Größe n².');
M('printpath','none','Θ(n)','Θ(n²)',false,'Der Aufrufstapel ist so tief, wie der Weg lang ist: höchstens n. Die Vorgänger-Matrix P (Θ(n²)) ist schon da.','Der Rekursionsstapel wächst mit der Weglänge, also mit n.');
M('closure','grp','Θ(n²)','Θ(n²)',false,'Die Matrix T hat n × n Einträge: Θ(n²) (Vorlesung 08B).','Nicht in place: Die Matrix T ist ein zusätzliches Feld der Größe n².');
M('dijkstra','grp','Θ(V)','Θ(V + E)',false,'Für jeden Knoten werden d, π und „festgelegt?“ gespeichert, dazu die Prioritätswarteschlange mit höchstens V Einträgen: Θ(V) (Vorlesung 09A). Der Graph selbst braucht Θ(V + E) als Adjazenzliste (im Editor-Beispiel als Matrix Θ(V²)).','Nicht in place: Die Felder d, π und die Warteschlange sind zusätzliche Strukturen der Größe V.');
M('prim','grp','Θ(V)','Θ(V + E)',false,'Für jeden Knoten werden key, π und „im Baum?“ gespeichert, dazu die Prioritätswarteschlange: Θ(V) (Vorlesung 09B). Der Graph selbst braucht Θ(V + E).','Nicht in place: key, π und die Warteschlange sind zusätzliche Strukturen der Größe V.');
M('kruskal','none','Θ(V + E)','Θ(V + E)',false,'Die sortierte Kantenliste hat E Einträge, das Union-Find-Feld komp V Einträge und der Baum A höchstens V − 1 Kanten: Θ(V + E) (Vorlesung 09B).','Nicht in place: Kantenliste, Komponenten-Feld und Ergebnis A sind zusätzliche Strukturen.');
M('ugraph','grp','Θ(V)','Θ(V + E)',false,'Die Felder grad und komp haben je V Einträge, der Aufrufstapel von MARKIERE ist höchstens V tief: Θ(V). Der Graph selbst (Adjazenzliste) braucht Θ(V + E).','Nicht in place: Die Felder grad und komp wachsen mit der Knotenzahl, dazu kommt der Aufrufstapel.');
M('dfs','grp','Θ(V)','Θ(V + E)',false,'Farbe, π, d und f haben je V Einträge, der Aufrufstapel ist höchstens V tief: Θ(V) (Vorlesung 04A: „Speicher: Θ(V)“). Der Graph selbst (Adjazenzliste) braucht Θ(V + E).','Nicht in place: vier Felder der Größe V und ein Aufrufstapel, der mit V wächst.');
/* --- Erschöpfende Suche --- */
M('brute','grp','Θ(1)','Θ(1)',true,'Zum Zählen reichen die Variablen teilmengen, reihenfolgen und i: Θ(1). (Wer die Kandidaten wirklich durchprobiert, braucht zusätzlich Platz für den aktuellen Kandidaten, z. B. Θ(n) für den Aufrufstapel von PERMUTE.)','In place: Es werden nur wenige Einzelvariablen angelegt, kein Feld.');
/* --- Greedy (Folien 09A) --- */
M('activity','none','Θ(n)','Θ(n)',false,'Neben den Feldern s und f wird die Auswahl A gespeichert – im schlechtesten Fall alle n Nummern: Θ(n). Sonst nur k und m.','Die Auswahl A ist ein zusätzliches Feld, das mit n wachsen kann (die Eingabe selbst wird nicht verändert).');
M('fracknap','none','Θ(1)','Θ(n)',true,'Beim Einpacken braucht man nur wert, rest und i: Θ(1). Die Felder g und v sind die Eingabe. (Das vorherige Sortieren kann – je nach Verfahren – zusätzlichen Speicher brauchen.)','Nur wenige Einzelvariablen; g und v werden nur gelesen.');
M('huffman','grp','Θ(n)','Θ(n)',false,'Der Codebaum hat n Blätter und n − 1 innere Knoten, die Warteschlange höchstens n Einträge: Θ(n) (Vorlesung 09A).','Es entstehen n − 1 neue Knoten und eine Warteschlange – zusätzliche Strukturen der Größe n.');

/* --- Bausteine aus Vorlesung 9A/9B (Teile von Dijkstra, Prim, Kruskal, Huffman) --- */
M('initss','grp','Θ(V)','Θ(V)',false,'Für jeden Knoten werden d und π angelegt: Θ(V).','Nicht in place: Die Felder d und π sind neu und so groß wie die Knotenzahl.');
M('relax','grp','Θ(1)','Θ(V)',true,'RELAX ändert nur d[v] und π[v] und legt nichts Neues an: Θ(1). Die Felder d und π (Θ(V)) gibt es schon.','In place: Es werden nur zwei vorhandene Einträge überschrieben.');
M('dijkstralazy','grp','Θ(V + E)','Θ(V + E)',false,'d hat V Einträge, die Warteschlange bis zu E + 1 Einträge (für jede Verbesserung einer): Θ(V + E) – mehr als beim Dijkstra mit DECREASE-KEY (Vorlesung 9A, Folie „Dijkstra in Java“).','Nicht in place: Warteschlange und Feld d sind zusätzliche Strukturen.');
M('minpq','grp','Θ(1)','Θ(n)',true,'Jede Operation arbeitet direkt im Heap-Feld und braucht nur ein paar Variablen: Θ(1) (Schleifenfassung von MIN-HEAPIFY, Vorlesung 06A). Das Feld mit n Elementen ist die Warteschlange selbst: Θ(n).','In place: Es wird nur im Feld Q getauscht.');
M('unionfind','grp','Θ(1)','Θ(n)',true,'Das Feld p mit einem Eintrag je Element ist die Datenstruktur: Θ(n). FIND-SET und UNION brauchen nur ein paar Variablen: Θ(1).','Die Operationen arbeiten in place: Sie ändern höchstens einen Eintrag von p.');
M('coingreedy','grp','Θ(1)','Θ(k)',true,'Nur rest, anzahl und i: Θ(1). Das Feld M mit den k Münzwerten ist die Eingabe.','In place: Es werden nur wenige Einzelvariablen angelegt.');
M('huffcode','grp','Θ(n)','Θ(n + m)',false,'Der Codebaum hat 2n − 1 Knoten (n Zeichen): Θ(n). Beim Dekodieren selbst braucht man nur den Zeiger x; dazu kommt der Ausgabetext. m = Anzahl der Bits.','Nicht in place: Der Codebaum und der Ausgabetext sind zusätzliche Strukturen.');

ALK.META=META;
/* Anwenden: space-Angaben der Karten werden zentral überschrieben, damit alle Ansichten (Karte, Vergleich, PDF) dieselben Werte nutzen */
ALK.applyMeta=function(){ALK.defs.forEach(d=>{const m=META[d.id];if(!m){console.warn('Meta fehlt für',d.id);return}
  d.space={big:m.extra,total:m.total,why:'<p>'+m.w+'</p>',ip:m.ip,ipWhy:m.p};d.cmp=m.cmp})};
})();
