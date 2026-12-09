/* ===== PseudoRithm · Typische Aufgaben: Sortieren (Insertion, Bubble, Selection, Merge, Quick, Counting) =====
   Quelle: Übungszettel 1–7 (A205, mit Lösungen) und Moodle-Testate Woche 1–5. Die Aufgaben sind so umgebaut,
   dass sie direkt bearbeitet werden können; die Erklärungen sind ergänzt. Zuordnung zu Karten über „for“. */
(function(){'use strict';
/**
 * Pseudocode-Block für Aufgabentexte.
 * @param {string} s Code
 * @returns {string} HTML
 */
const C=s=>`<pre class="lk-tkcode">${s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</pre>`;
const ZZ=n=>'Übungszettel '+n,MT=n=>'Moodle-Testat Woche '+n;
const INS=`INSERTION-SORT(A, n)
for i = 1 to n-1
    key = A[i]
    j = i - 1
    while j >= 0 and A[j] > key
        A[j+1] = A[j]
        j = j - 1
    A[j+1] = key`;
const PART=`PARTITION(A, p, r)
x = A[r]              // Pivot = letztes Element
i = p - 1
for j = p to r-1
    if A[j] <= x
        i = i + 1
        exchange A[i] with A[j]
exchange A[i+1] with A[r]
return i + 1`;
const TH=['Θ(1)','Θ(lg n)','Θ(n)','Θ(n lg n)','Θ(n²)','Θ(n³)','Θ(2ⁿ)'];

ALK.addTasks([
/* ---------------- Insertion Sort ---------------- */
{id:'z1-13',src:ZZ(1)+' · Aufgabe 13',title:'Insertion Sort nachvollziehen',for:['insertion'],
 text:`<p>Gegeben ist das Feld A = ⟨31, 41, 59, 26, 41, 58⟩. Vollziehe INSERTION-SORT nach.</p>`+C(INS),
 parts:[{t:'grid',q:'Trage für jede Iteration der äußeren Schleife ein: den Wert von <code>key</code>, wie viele Elemente nach rechts verschoben werden und das Feld nach der Iteration.',
  head:['i','key','verschoben','Feld nach der Iteration'],rows:[
  ['1',{a:'41'},{a:'0'},{a:'31, 41, 59, 26, 41, 58',w:'15em'}],
  ['2',{a:'59'},{a:'0'},{a:'31, 41, 59, 26, 41, 58',w:'15em'}],
  ['3',{a:'26'},{a:'3'},{a:'26, 31, 41, 59, 41, 58',w:'15em'}],
  ['4',{a:'41'},{a:'1'},{a:'26, 31, 41, 41, 59, 58',w:'15em'}],
  ['5',{a:'58'},{a:'1'},{a:'26, 31, 41, 41, 58, 59',w:'15em'}]],
  why:'<code>key</code> ist immer das Element an Position i. Es wird mit den Elementen <i>links</i> davon verglichen (von rechts nach links). Jedes größere Element rutscht eine Stelle nach rechts, bis ein Element ≤ key kommt oder der Anfang erreicht ist; dort wird key eingesetzt. Bei i = 3 ist key = 26 kleiner als 59, 41 und 31 → drei Verschiebungen. Insgesamt 0 + 0 + 3 + 1 + 1 = 5 Verschiebungen; die while-Bedingung wird je Iteration einmal öfter getestet, als verschoben wird.'},
 {t:'fill',q:'Wie oft wird der Vergleich <code>A[j] &gt; key</code> insgesamt ausgewertet (jede Iteration: Verschiebungen + 1, außer wenn j = −1 erreicht wird)?',f:[['Vergleiche A[j] > key:',9]],
  why:'Iteration 1: 1, Iteration 2: 1, Iteration 3: 3 (26 läuft bis ganz vorne, bei j = −1 wird A[j] nicht mehr verglichen), Iteration 4: 2, Iteration 5: 2 → 1 + 1 + 3 + 2 + 2 = 9. Merke: Wenn key bis an den Anfang wandert, bricht die Schleife wegen <code>j &gt;= 0</code> ab – dann gibt es keinen zusätzlichen Fehlvergleich.'}]},
{id:'m1-11',src:MT(1)+' · Frage 11',title:'Feld nach mehreren Durchläufen',for:['insertion'],
 text:'<p>Das Feld enthält zu Beginn ⟨18, 29, 2, 28, 8, 6, 19, 34⟩ und wird mit INSERTION-SORT aufsteigend sortiert.</p>'+C(INS),
 parts:[{t:'fill',q:'Wie sieht das Feld aus, nachdem die äußere Schleife für i = 1, …, 6 durchgelaufen ist?',f:[['Feld:','2, 6, 8, 18, 19, 28, 29, 34',{w:'18em'}]],
  why:'Nach dem Durchlauf für i ist immer der Anfang A[0 : i] sortiert (das ist die Schleifeninvariante!). Nach i = 6 sind also die ersten sieben Zahlen 18, 29, 2, 28, 8, 6, 19 sortiert: 2, 6, 8, 18, 19, 28, 29. Die 34 an Position 7 wurde noch nicht angefasst – sie steht zufällig schon richtig.'}]},
{id:'m4-5',src:MT(4)+' · Frage 5',title:'Insertion Sort: die ersten zwei Durchläufe',for:['insertion'],
 text:'<p>Das Feld enthält zu Beginn ⟨16, 2, 9, 47, 28, 4, 44, 26⟩ (INSERTION-SORT wie in der Vorlesung).</p>',
 parts:[{t:'fill',q:'Wie sieht das Feld nach den Durchläufen für i = 1, 2 aus?',f:[['Feld:','2, 9, 16, 47, 28, 4, 44, 26',{w:'18em'}]],
  why:'i = 1: key = 2 ist kleiner als 16 → 16 rückt nach rechts, 2 kommt nach vorn: ⟨2, 16, 9, …⟩. i = 2: key = 9 ist kleiner als 16, aber größer als 2 → ⟨2, 9, 16, 47, …⟩. Nur der Anfang A[0 : 2] ist jetzt sortiert, der Rest bleibt unverändert.'}]},
{id:'z1-7',src:ZZ(1)+' · Aufgabe 7',title:'Insertion Sort: Komplexität im Detail',for:['insertion','t-cost'],
 text:'<p>Betrachte INSERTION-SORT (0-indiziert) für ein Feld der Länge n. Für jedes i ∈ {1, …, n − 1} sei t<sub>i</sub> die Anzahl der Auswertungen der while-Bedingung in der i-ten Iteration der äußeren Schleife.</p>',
 parts:[{t:'fill',q:'Gib t<sub>i</sub> für den besten Fall (Feld schon aufsteigend sortiert) und den schlechtesten Fall (absteigend sortiert) an.',f:[['bester Fall t<sub>i</sub> =','1'],['schlechtester Fall t<sub>i</sub> =','i+1',{alt:['1+i']}]],
  why:'<b>Bester Fall:</b> A[i − 1] ≤ key, die Bedingung ist sofort falsch → genau 1 Auswertung. <b>Schlechtester Fall:</b> key ist kleiner als alle i Elemente links davon, die Schleife läuft bis j = −1. Dabei wird die Bedingung für j = i − 1, …, 0 (i-mal) und einmal für j = −1 ausgewertet: i + 1.'},
 {t:'fill',q:'Im schlechtesten Fall gibt es Σ<sub>i=1</sub><sup>n−1</sup> i Schlüsselvergleiche. Wie lautet die geschlossene Formel, und welche Θ-Klasse folgt?',f:[['Σ i =','n(n-1)/2',{alt:['(n-1)n/2','(n^2-n)/2','n^2/2-n/2','0.5n^2-0.5n']}],['Θ-Klasse:','Θ(n^2)',{alt:['n^2']}]],
  why:'Gaußsche Summenformel: 1 + 2 + … + (n − 1) = (n − 1)·n / 2 = ½n² − ½n. Der führende Term ist quadratisch, die Konstante ½ und der Term −½n fallen in der Θ-Schreibweise weg → Θ(n²).'},
 {t:'mc',q:'Mittlerer Fall (jede Reihenfolge gleich wahrscheinlich): Wie viele der bereits sortierten Elemente muss key im Mittel überholen?',o:['alle i Elemente','etwa die Hälfte, also ≈ i/2 → insgesamt ebenfalls Θ(n²), aber mit etwa halb so großer Konstante','gar keine – im Mittel ist das Feld sortiert','etwa lg i, wie bei der binären Suche'],a:1,
  why:'key landet mit gleicher Wahrscheinlichkeit an jeder der i + 1 möglichen Stellen. Im Durchschnitt wandert es also über die Hälfte der Elemente. Die Summe ≈ Σ i/2 ≈ n²/4 ist immer noch quadratisch – nur die Konstante ist kleiner als im schlechtesten Fall.'}]},
{id:'z1-8',src:ZZ(1)+' · Aufgabe 8',title:'Ist Insertion Sort stabil?',for:['insertion','t-sortth'],
 text:'<p>Ein Sortierverfahren heißt <b>stabil</b>, wenn gleiche Schlüssel ihre Reihenfolge aus der Eingabe behalten.</p>'+C(INS),
 parts:[{t:'mc',q:'Ist INSERTION-SORT stabil?',o:['Ja – bei Gleichheit (A[j] = key) stoppt die while-Schleife, key landet <i>hinter</i> dem gleichen Element.','Nein – gleiche Elemente werden immer vertauscht.','Nur wenn das Feld schon sortiert ist.'],a:0,
  why:'Verschoben wird nur bei <b>strikt größer</b> (A[j] &gt; key). Steht links ein gleich großes Element, endet die Schleife und key wird rechts davon eingesetzt – gleiche Werte überholen sich nie.'},
 {t:'mc',q:'Was passiert, wenn man die Bedingung zu <code>A[j] &gt;= key</code> ändert?',o:['Das Ergebnis ist nicht mehr sortiert.','Das Ergebnis ist weiter sortiert, aber das Verfahren ist nicht mehr stabil.','Nichts ändert sich.','Die Schleife terminiert nicht mehr.'],a:1,
  why:'Mit ≥ schiebt sich key auch an gleich großen Elementen vorbei nach links und landet <i>vor</i> ihnen. Die Zahlen stehen trotzdem richtig sortiert – aber gleiche Schlüssel haben ihre Reihenfolge getauscht.'}]},
{id:'m4-3',src:MT(4)+' · Frage 3',title:'Ab wann ist Merge Sort besser als Insertion Sort?',for:['insertion','merge','t-growth'],
 text:'<p>Im schlechtesten Fall braucht Insertion Sort n(n − 1)/2 Vergleiche, Merge Sort in dieser Variante 8·n·lg n (lg = Logarithmus zur Basis 2).</p>',
 parts:[{t:'fill',q:'Für welches kleinste ganzzahlige n ≥ 2 braucht Merge Sort weniger Vergleiche als Insertion Sort – und bleibt das für alle größeren n so?',f:[['n =',110]],
  why:'Gesucht ist n(n − 1)/2 &gt; 8 n lg n, also (nach Teilen durch n/2) n − 1 &gt; 16 lg n. Ausprobieren: n = 109: 108 &gt; 16 · 6,768 = 108,3? Nein. n = 110: 109 &gt; 16 · 6,781 = 108,5? Ja. Danach wächst die linke Seite (linear) schneller als die rechte (logarithmisch). Für kleine n ist Insertion Sort also trotz der „schlechteren“ Ordnung schneller!'}]},
{id:'z2-9',src:ZZ(2)+' · Aufgabe 9',title:'Insertion Sort auf sortierter Eingabe messen',for:['insertion','t-measure'],
 text:'<p>In Java wurde Insertion Sort auf <b>bereits aufsteigend sortierten</b> Feldern gemessen (Aufwärmen, sieben Wiederholungen, Median): n = 100 000 → 0,0125 ms, n = 200 000 → 0,0211 ms, n = 400 000 → 0,0424 ms.</p>',
 parts:[{t:'fill',q:'Berechne die Verhältnisse T(2n)/T(n) (zwei Nachkommastellen).',f:[['T(200 000)/T(100 000) ≈',1.69,{tol:0.02}],['T(400 000)/T(200 000) ≈',2.01,{tol:0.02}]],
  why:'0,0211 / 0,0125 ≈ 1,69 und 0,0424 / 0,0211 ≈ 2,01. Der Faktor ist etwa 2 – bei doppelter Eingabe doppelte Zeit.'},
 {t:'mc',q:'Welche Wachstumsordnung passt, und warum?',o:['Θ(n²) – Insertion Sort ist immer quadratisch.','Θ(n) – auf sortierter Eingabe läuft die innere Schleife nie, es bleiben n − 1 Durchläufe der äußeren Schleife.','Θ(lg n) – die Zeiten sind sehr klein.','Θ(n lg n) – wie Merge Sort.'],a:1,
  why:'Faktor 2 = 2<sup>b</sup> → b = 1: linear. Das ist genau der <b>beste Fall</b> von Insertion Sort: Jedes key ist schon größer als sein linker Nachbar, die while-Bedingung ist sofort falsch.'}]},

/* ---------------- Bubble / Selection / Stabilität ---------------- */
{id:'z3-1',src:ZZ(3)+' · Aufgabe 1',title:'Bubble Sort in Extremfällen',for:['bubble'],
 text:'<p>Betrachte BUBBLESORT aus der Vorlesung (ohne vorzeitigen Abbruch) auf Feldern der Länge n = 6.</p>',
 parts:[{t:'fill',q:'Sortiertes Feld ⟨1, 2, 3, 4, 5, 6⟩:',f:[['Vergleiche:',15],['Vertauschungen:',0]],why:'Ohne Abbruch macht Bubble Sort immer 5 + 4 + 3 + 2 + 1 = 15 Vergleiche (n(n − 1)/2). Weil nichts falsch steht, wird nie getauscht.'},
 {t:'fill',q:'Umgekehrt sortiertes Feld ⟨6, 5, 4, 3, 2, 1⟩:',f:[['Vergleiche:',15],['Vertauschungen:',15]],why:'Wieder 15 Vergleiche. Jetzt ist <i>jedes</i> Paar ein Fehlstand (6·5/2 = 15 Paare), und jeder Tausch benachbarter Elemente behebt genau einen Fehlstand → 15 Tausche.'},
 {t:'fill',q:'Mit Abbruch („wenn ein Durchgang nichts getauscht hat, aufhören“): Wie viele Vergleiche braucht das sortierte Feld, und welche Ordnung gilt dann im besten Fall?',f:[['Vergleiche:',5],['bester Fall:','Θ(n)',{alt:['n']}]],
  why:'Ein Merker <code>getauscht</code> wird vor jedem Durchgang auf false gesetzt. Beim sortierten Feld bleibt er im ersten Durchgang false (5 Vergleiche) → fertig. Allgemein n − 1 Vergleiche, also Θ(n). Der schlechteste Fall bleibt Θ(n²).'}]},
{id:'z3-2',src:ZZ(3)+' · Aufgabe 2',title:'Stabilität der Sortierverfahren prüfen',for:['bubble','selection','insertion','t-sortth'],
 text:'<p>Die beiden Dreien im Feld A = ⟨3a, 1, 3b, 2⟩ sind unterscheidbar markiert (3a stand zuerst).</p>',
 parts:[{t:'fill',q:'Sortiere A mit allen drei Verfahren. Schreibe die Dreien als 3a und 3b.',f:[['Insertion Sort:','1, 2, 3a, 3b'],['Bubble Sort:','1, 2, 3a, 3b'],['Selection Sort:','1, 2, 3b, 3a']],
  why:'Selection Sort sucht das Minimum (1 an Position 1) und <b>tauscht</b> es mit A[0] = 3a. Dadurch springt 3a an Position 1 – hinter 3b. Danach wird die 2 mit 3a getauscht … am Ende steht 3b vor 3a. Insertion und Bubble Sort bewegen gleiche Werte nie aneinander vorbei.'},
 {t:'tf',q:'Welche Aussagen stimmen?',s:[['Insertion Sort ist stabil.',true],['Bubble Sort ist stabil.',true],['Selection Sort ist stabil.',false],['Bubble Sort wäre auch mit „tausche bei A[j] ≤ A[j−1]“ noch stabil.',false]],
  why:'Bubble Sort tauscht nur <b>benachbarte</b> Elemente und nur bei <b>strikt kleiner</b>. Mit ≤ würden gleiche Nachbarn getauscht – dann ginge die Stabilität verloren. Selection Sort ist wegen der Fern-Tausche nicht stabil.'}]},
{id:'m3-6',src:MT(3)+' · Frage 6',title:'Aussagen zur Stabilität',for:['bubble','insertion','t-sortth'],
 parts:[{t:'multi',q:'Welche Aussagen zur Stabilität von Sortierverfahren sind richtig?',o:['Stabil heißt: Das Feld ist nach dem Sortieren aufsteigend geordnet.','Bubble Sort ist stabil, weil nur bei A[j] &lt; A[j−1] getauscht wird, nicht bei Gleichheit.','Insertion Sort ist stabil.','Stabilität ist wichtig, wenn Datensätze nacheinander nach zwei verschiedenen Schlüsseln sortiert werden.','Ein Verfahren, das nicht stabil ist, sortiert falsch.'],a:[1,2,3],
  why:'„Stabil“ sagt nichts über die Richtigkeit der Sortierung, sondern nur über die Reihenfolge <i>gleicher</i> Schlüssel. Beispiel für die Wichtigkeit: Eine Liste erst nach Vorname und dann stabil nach Nachname sortieren → Gleiche Nachnamen bleiben nach Vorname geordnet.'}]},
{id:'m3-10',src:MT(3)+' · Frage 10',title:'Selection Sort: Feld nach drei Durchläufen',for:['selection'],
 text:'<p>Das Feld enthält zu Beginn ⟨40, 22, 11, 36, 8, 13, 23⟩.</p>'+C(`SELECTION-SORT(A, n)
for i = 0 to n-2
    min = i
    for j = i+1 to n-1
        if A[j] < A[min]
            min = j
    exchange A[i] with A[min]`),
 parts:[{t:'fill',q:'Wie sieht das Feld aus, nachdem die äußere Schleife für i = 0, 1, 2 durchgelaufen ist? An welchem Index stand das Minimum im letzten dieser Durchgänge (i = 2)?',f:[['Feld:','8, 11, 13, 36, 40, 22, 23',{w:'16em'}],['Index des Minimums bei i = 2:',5]],
  why:'i = 0: Minimum 8 (Index 4) ↔ 40 → ⟨8, 22, 11, 36, 40, 13, 23⟩. i = 1: Minimum im Rest ist 11 (Index 2) ↔ 22 → ⟨8, 11, 22, 36, 40, 13, 23⟩. i = 2: Minimum von ⟨22, 36, 40, 13, 23⟩ ist 13 an Index 5 ↔ 22 → ⟨8, 11, 13, 36, 40, 22, 23⟩. Achtung: Der Rest hinter Position i ist danach <i>nicht</i> sortiert.'}]},

/* ---------------- Merge Sort ---------------- */
{id:'z1-14',src:ZZ(1)+' · Aufgabe 14',title:'Merge Sort nachvollziehen',for:['merge'],
 text:'<p>Gegeben ist das Feld A = ⟨44, 7, 63, 18, 29, 85, 2, 51⟩.</p>',
 parts:[{t:'fill',q:'Zusammensetzen (bottom-up): Wie sehen die Teilfolgen nach jeder Merge-Ebene aus? (Teilfolgen hintereinander schreiben, z. B. „7 44 | 18 63 | …“)',f:[['nach Ebene 1 (Paare):','7, 44, 18, 63, 29, 85, 2, 51',{w:'18em'}],['nach Ebene 2 (Vierer):','7, 18, 44, 63, 2, 29, 51, 85',{w:'18em'}],['nach Ebene 3 (ganz):','2, 7, 18, 29, 44, 51, 63, 85',{w:'18em'}]],
  why:'Zuerst wird bis auf einzelne Elemente geteilt: ⟨44⟩⟨7⟩⟨63⟩⟨18⟩⟨29⟩⟨85⟩⟨2⟩⟨51⟩. Dann wird paarweise gemischt: ⟨7, 44⟩⟨18, 63⟩⟨29, 85⟩⟨2, 51⟩, danach zu Vierern ⟨7, 18, 44, 63⟩⟨2, 29, 51, 85⟩ und zum Schluss zur ganzen Folge.'},
 {t:'fill',q:'Wie viele Ebenen hat der Rekursionsbaum, und was kostet jede Ebene?',f:[['Ebenen:',4],['Kosten je Ebene:','cn',{alt:['c·n','c n','Θ(n)','n']}]],
  why:'lg 8 + 1 = 4 Ebenen (Größen 8, 4, 2, 1). Auf jeder Ebene werden insgesamt alle n Elemente einmal gemischt → c·n.'},
 {t:'match',q:'Zeit- und Speicherkomplexität von Merge Sort:',s:[['Zeit (alle Fälle)','Θ(n lg n)'],['zusätzlicher Speicher','Θ(n)'],['in place?','nein']],o:['Θ(1)','Θ(n)','Θ(n lg n)','Θ(n²)','ja','nein'],
  why:'(lg n + 1) Ebenen · cn = Θ(n lg n). MERGE kopiert die Hälften in Hilfsfelder L und R → Θ(n) zusätzlicher Speicher, also nicht in place.'}]},
{id:'z1-12',src:ZZ(1)+' · Aufgabe 12',title:'Merge Sort: Rekursionsbaum und Induktion',for:['merge','t-recur'],
 text:'<p>Für n = 2<sup>k</sup> gilt T(n) = c für n = 1 und T(n) = 2T(n/2) + cn für n &gt; 1.</p>',
 parts:[{t:'fill',q:'Rekursionsbaum: Wie viele Knoten liegen auf Ebene i, wie groß ist der Aufwand der ganzen Ebene i, wie viele Ebenen gibt es?',f:[['Knoten auf Ebene i:','2^i',{alt:['2ⁱ']}],['Aufwand der Ebene i:','cn',{alt:['c·n','c n']}],['Anzahl Ebenen:','lg n + 1',{alt:['lgn+1','log2 n + 1','1+lg n']}]],
  why:'Auf Ebene i gibt es 2<sup>i</sup> Teilprobleme der Größe n/2<sup>i</sup>, jedes kostet c·n/2<sup>i</sup> → zusammen 2<sup>i</sup> · c n/2<sup>i</sup> = cn. Bei Größe 1 ist Schluss, also nach lg n Halbierungen: Ebenen 0 … lg n. T(n) = cn (lg n + 1) = Θ(n lg n).'},
 {t:'text',q:'Zeige T(n) ≤ a·n·lg n + b·n per Induktion (Substitutionsmethode). Welche Bedingungen an a und b brauchst du?',rows:4,
  sol:'Anfang n = 1: T(1) = c ≤ b, wenn b ≥ c. Schritt: T(n) = 2T(n/2) + cn ≤ 2(a·n/2·lg(n/2) + b·n/2) + cn = a n (lg n − 1) + bn + cn = a n lg n + (b + c − a) n. Mit a ≥ c ist b + c − a ≤ b, also T(n) ≤ a n lg n + b n. Damit T(n) = O(n lg n); zusammen mit der unteren Schranke aus dem Rekursionsbaum folgt Θ(n lg n).',
  why:'Trick der Substitutionsmethode: Man <i>rät</i> die Form der Lösung und setzt sie in die Rekursion ein. Wichtig ist, dass am Ende <b>genau</b> die vermutete Form (nicht „plus etwas“) herauskommt – hier gelingt das, weil −a·n den Zusatzterm c·n schluckt, sobald a ≥ c.'}]},
{id:'m1-10',src:MT(1)+' · Frage 10',title:'MERGE: Ergebnis und Vergleiche',for:['merge'],
 text:'<p>MERGE verschmilzt zwei sortierte Folgen L und R: Solange beide Folgen Elemente haben, wird das kleinere der beiden vordersten übernommen (ein Vergleich); ist eine Folge leer, wird der Rest der anderen ohne Vergleiche angehängt.</p><p>L = ⟨2, 6, 26⟩, R = ⟨9, 39, 42, 44, 47⟩</p>',
 parts:[{t:'fill',q:'Ergebnis und Anzahl der Vergleiche:',f:[['Ergebnis:','2, 6, 9, 26, 39, 42, 44, 47',{w:'18em'}],['Vergleiche:',4]],
  why:'2 vs 9 → 2; 6 vs 9 → 6; 26 vs 9 → 9; 26 vs 39 → 26. Jetzt ist L leer – der Rest 39, 42, 44, 47 wird ohne Vergleich angehängt. 4 Vergleiche. (Höchstens wären es |L| + |R| − 1 = 7.)'}]},
{id:'m1-12',src:MT(1)+' · Frage 12',title:'Welche Rekurrenz hat Merge Sort?',for:['merge','t-recur'],
 parts:[{t:'mc',q:'Das Feld wird in zwei gleich große Hälften geteilt, beide werden rekursiv sortiert und danach in linearer Zeit verschmolzen. Welche Rekurrenz beschreibt die Laufzeit (n &gt; 1)?',o:['T(n) = 2T(n/3) + cn','T(n) = T(n/2) + cn','T(n) = 2T(n/2) + cn','T(n) = 2T(n/2) + cn²'],a:2,
  why:'<b>2</b> rekursive Aufrufe, jeder auf <b>n/2</b> Elementen, plus <b>cn</b> für das Verschmelzen. Lösung: Θ(n lg n).'}]},
{id:'m4-4',src:MT(4)+' · Frage 4',title:'Wie oft wird MERGE aufgerufen?',for:['merge'],
 text:'<p>MERGE-SORT(A, 0, 29) sortiert ein Feld mit n = 30 Elementen. Es teilt bei q = ⌊(p + r)/2⌋ und ruft sich nur für Teilfelder mit p &lt; r rekursiv auf; für p ≥ r endet der Aufruf sofort.</p>',
 parts:[{t:'fill',q:'Zähle:',f:[['Aufrufe von MERGE:',29],['Aufrufe von MERGE-SORT (erster mitgezählt):',59],['Tiefe des Rekursionsbaums (Wurzel hat Tiefe 0):',5]],
  why:'Jedes MERGE macht aus zwei Teilen einen – um von 30 Einzelteilen zu einem zu kommen, braucht man 30 − 1 = 29 MERGEs. Der Rekursionsbaum hat 30 Blätter (Einzelelemente) und 29 innere Knoten → 59 Aufrufe. Tiefe ⌈lg 30⌉ = 5, weil 2<sup>4</sup> = 16 &lt; 30 ≤ 32 = 2<sup>5</sup>.'}]},

/* ---------------- Quick Sort ---------------- */
{id:'z5-4',src:ZZ(5)+' · Aufgabe 4',title:'PARTITION bei lauter gleichen Elementen',for:['quick'],
 text:'<p>Rufe PARTITION(A, 0, 6) für A = ⟨4, 4, 4, 4, 4, 4, 4⟩ auf (Pivot = letztes Element, Vergleich A[j] ≤ x).</p>'+C(PART),
 parts:[{t:'fill',q:'Rückgabewert und Zählungen:',f:[['q =',6],['Vergleiche:',6],['Tauschbefehle (letzter Tausch mitgezählt):',7]],why:'Jedes Element ist ≤ 4, also wächst der linke Bereich in jedem der 6 Durchläufe (6 Vergleiche, 6 Tausche – teils mit sich selbst). Dazu der Schlusstausch: 7. Der Pivot landet ganz rechts: q = 6.'},
 {t:'mc',q:'Welche Rekursionsgleichung ergibt sich für Quicksort auf dieser Eingabe?',o:['T(n) = 2T(n/2) + Θ(n) → Θ(n lg n)','T(n) = T(n − 1) + Θ(n) → Θ(n²)','T(n) = T(n/2) + Θ(1) → Θ(lg n)'],a:1,why:'Links landen n − 1 Elemente, rechts 0 – die schlechtestmögliche Teilung. Das ergibt T(n) = T(n − 1) + Θ(n) = Θ(n²).'},
 {t:'fill',q:'Wie viele Vergleiche führt Quicksort insgesamt aus?',f:[['Vergleiche:',21]],why:'6 + 5 + 4 + 3 + 2 + 1 = 21 = n(n − 1)/2 für n = 7.'}]},
{id:'z5-5',src:ZZ(5)+' · Aufgabe 5',title:'Quicksort auf umgekehrt sortierter Eingabe',for:['quick'],
 text:'<p>Sortiere A = ⟨8, 7, 6, 5, 4, 3, 2, 1⟩ mit Quicksort (Pivot = letztes Element des Teilfelds).</p>',
 parts:[{t:'fill',q:'Feld nach dem ersten PARTITION-Aufruf und q:',f:[['Feld:','1, 7, 6, 5, 4, 3, 2, 8',{w:'16em'}],['q =',0]],why:'Pivot 1 ist das kleinste Element, kein A[j] ist ≤ 1. Am Ende tauscht der Pivot mit A[0] = 8: ⟨1, 7, 6, 5, 4, 3, 2, 8⟩, q = 0. Links: leer, rechts: 7 Elemente.'},
 {t:'mc',q:'Was fällt am Pivot im nächsten Schritt auf?',o:['Er ist wieder das Minimum.','Er ist das Maximum (8), danach ist der Rest wieder umgekehrt sortiert – Pivot ist abwechselnd Minimum und Maximum.','Er teilt das Feld genau in der Mitte.'],a:1,why:'Im rechten Teilfeld ⟨7, 6, 5, 4, 3, 2, 8⟩ ist 8 der Pivot und das größte Element; alle anderen sind ≤ 8. Übrig bleibt ⟨7, 6, 5, 4, 3, 2⟩ – wieder absteigend sortiert.'},
 {t:'fill',q:'Vergleiche insgesamt und Zahl geschachtelter PARTITION-Aufrufe:',f:[['Vergleiche:',28],['geschachtelte PARTITION-Aufrufe:',7]],why:'7 + 6 + 5 + 4 + 3 + 2 + 1 = 28 Vergleiche, n − 1 = 7 Aufrufe ineinander: schlechtester Fall Θ(n²), genau wie bei aufsteigend sortierter Eingabe.'}]},
{id:'z5-6',src:ZZ(5)+' · Aufgabe 6',title:'Quicksort mit Aufrufbaum',for:['quick'],
 text:'<p>Sortiere A = ⟨9, 4, 7, 1, 8, 2, 6, 3⟩ mit QUICKSORT(A, 0, 7) (Pivot = letztes Element).</p>',
 parts:[{t:'grid',q:'Trage für jeden PARTITION-Aufruf (in Ausführungsreihenfolge, links zuerst) den Pivot und den Rückgabewert q ein.',head:['Aufruf','Teilfeld','Pivot','q'],rows:[['1','A[0..7]',{a:'3'},{a:'2'}],['2','A[0..1]',{a:'2'},{a:'1'}],['3','A[3..7]',{a:'7'},{a:'5'}],['4','A[3..4]',{a:'6'},{a:'4'}],['5','A[6..7]',{a:'9'},{a:'7'}]],
  why:'1. Pivot 3: ≤ 3 sind 1 und 2 → ⟨1, 2, 3, 9, 8, 4, 6, 7⟩, q = 2. 2. Links ⟨1, 2⟩, Pivot 2 → q = 1. 3. Rechts ⟨9, 8, 4, 6, 7⟩ (Positionen 3–7), Pivot 7: ≤ 7 sind 4, 6 → ⟨4, 6, 7, 8, 9⟩, q = 5. 4. ⟨4, 6⟩ mit Pivot 6 → q = 4. 5. ⟨8, 9⟩ mit Pivot 9 → q = 7.'},
 {t:'fill',q:'Wie viele Vergleiche insgesamt, und wie sieht das Feld am Ende aus?',f:[['Vergleiche:',14],['Feld am Ende:','1, 2, 3, 4, 6, 7, 8, 9',{w:'16em'}]],why:'Ein PARTITION auf k Elementen macht k − 1 Vergleiche: 7 + 1 + 4 + 1 + 1 = 14.'}]},
{id:'z5-7',src:ZZ(5)+' · Aufgabe 7',title:'Pivot-Wahl: Median von drei',for:['quick'],
 text:'<p>Als Pivot wird der Median aus erstem, mittlerem (Position ⌊(p + r)/2⌋) und letztem Element gewählt, mit dem letzten Element getauscht, dann läuft PARTITION wie gewohnt.</p>',
 parts:[{t:'fill',q:'Für A = ⟨1, 2, 3, 4, 5, 6, 7⟩: Welcher Pivot, welches q?',f:[['Pivot:',4],['q =',3]],why:'Erstes, mittleres, letztes: 1, 4, 7 → Median 4. Nach dem Tausch ⟨1, 2, 3, 7, 5, 6, 4⟩ liefert PARTITION q = 3: je 3 Elemente links und rechts. Die sortierte Eingabe ist kein schlechtester Fall mehr.'},
 {t:'fill',q:'Für A = ⟨1, 5, 6, 7, 2, 8, 9, 3, 4⟩: Welcher Pivot, wie groß werden die Teilfelder?',f:[['Pivot:',2],['links:',1],['rechts:',7]],why:'Erstes, mittleres (Position 4), letztes: 1, 2, 4 → Median 2, das zweitkleinste Element des ganzen Feldes. Es entsteht die Teilung 1 : 7 – sehr ungleich.'},
 {t:'mc',q:'Garantiert der Median von drei O(n lg n)?',o:['Ja, immer.','Nein – er verhindert den schlechtesten Fall bei sortierten Eingaben, aber es gibt weiter Eingaben mit ungleicher Teilung; schlechtester Fall bleibt Θ(n²).'],a:1,why:'Der Median von drei schaut nur drei Elemente an. Man kann Felder bauen, bei denen diese drei immer zu den kleinsten gehören.'}]},
{id:'z5-10',src:ZZ(5)+' · Aufgabe 10',title:'Quicksort im schlechtesten Fall: Substitutionsmethode',for:['quick','t-recur'],
 text:'<p>Im schlechtesten Fall gilt T(n) = max<sub>0≤q≤n−1</sub> (T(q) + T(n − q − 1)) + Θ(n). Zeige T(n) = O(n²).</p>',
 parts:[{t:'mc',q:'Wie lautet die Induktionsannahme?',o:['T(m) ≤ c·m für alle m &lt; n','T(m) ≤ c·m² für alle m &lt; n (der Θ(n)-Term sei ≤ d·n)','T(m) ≥ c·m² für alle m'],a:1,why:'Man vermutet die Form c·n² und nimmt sie für alle kleineren Eingaben als gültig an.'},
 {t:'mc',q:'Wo nimmt q² + (n − q − 1)² sein Maximum an?',o:['in der Mitte, q ≈ n/2','an den Rändern q = 0 oder q = n − 1, Wert (n − 1)²','nirgends, die Funktion ist konstant'],a:1,why:'Die Funktion ist eine nach oben geöffnete Parabel (konvex) – das Maximum liegt am Rand. Beispiel n = 10: Rand 0² + 9² = 81, Mitte (q = 4) nur 16 + 25 = 41.'},
 {t:'text',q:'Beende den Beweis.',sol:'T(n) ≤ c(n − 1)² + dn = cn² − c(2n − 1) + dn ≤ cn², sobald c(2n − 1) ≥ dn, z. B. für c ≥ d und n ≥ 1. Also T(n) = O(n²). Für sortierte Eingabe ist q immer n − 1, also T(n) = T(n − 1) + Θ(n) = Θ(n²) – die Schranke wird auch erreicht.',why:'Der „Überschuss“ dn wird vom negativen Term −c(2n − 1) aufgefressen – das klappt, wenn c groß genug gewählt wird.'}]},
{id:'m5-4',src:MT(5)+' · Frage 4',title:'Laufzeit von Quicksort in verschiedenen Fällen',for:['quick'],
 parts:[{t:'match',q:'Welche Laufzeit hat Quicksort?',s:[['Feld absteigend sortiert, Pivot = letztes Element','Θ(n²)'],['Feld aufsteigend sortiert, Pivot = mittleres Element','Θ(n lg n)'],['Feld aufsteigend sortiert, Pivot = Median von drei','Θ(n lg n)'],['Feld aufsteigend sortiert, Pivot = letztes Element','Θ(n²)']],o:TH,
  why:'Extrem ungleiche Teilungen (n − 1 : 0) ergeben Θ(n²), gleich große Teile Θ(n lg n). Bei sortierter Eingabe ist das letzte Element immer das Maximum (schlecht), das mittlere Element dagegen der Median (gut).'}]},
{id:'m5-8',src:MT(5)+' · Frage 8',title:'Feld nach PARTITION',for:['quick'],
 text:'<p>Rufe PARTITION(A, 0, 7) für A = ⟨8, 6, 28, 23, 10, 2, 21, 19⟩ auf (Pivot = letztes Element).</p>'+C(PART),
 parts:[{t:'fill',q:'Feld nach dem Aufruf und Rückgabewert:',f:[['Feld:','8, 6, 10, 2, 19, 23, 21, 28',{w:'17em'}],['q =',4]],
  why:'Pivot 19. Der Reihe nach: 8 ≤ 19 (bleibt, i = 0), 6 ≤ 19 (i = 1), 28 &gt; 19, 23 &gt; 19, 10 ≤ 19 → mit 28 tauschen (i = 2), 2 ≤ 19 → mit 23 tauschen (i = 3), 21 &gt; 19. Schlusstausch: 19 ↔ A[4] = 28. Links vom Pivot stehen die 4 Elemente ≤ 19, rechts die größeren.'}]},
{id:'m5-12',src:MT(5)+' · Frage 12',title:'Schleifeninvariante von PARTITION',for:['quick','t-inv'],
 text:'<p>PARTITION(A, 0, 8) läuft auf A = ⟨18, 15, 29, 19, 26, 10, 16, 3, 27⟩. Die Schleife beginnt gerade den Durchlauf mit j = 4; dann gilt i = 2 und das Feld ist ⟨18, 15, 19, 29, 26, 10, 16, 3, 27⟩.</p>',
 parts:[{t:'match',q:'Ordne jedem Bereich seine Eigenschaft zu.',s:[['A[0..2]','alle Werte ≤ Pivot (27)'],['A[3]','alle Werte > Pivot (27)'],['A[4..7]','noch nicht untersucht'],['A[8]','Pivot']],o:['alle Werte ≤ Pivot (27)','alle Werte > Pivot (27)','noch nicht untersucht','Pivot'],
  why:'Die Invariante von PARTITION teilt das Feld in vier Zonen: p … i (≤ Pivot), i + 1 … j − 1 (&gt; Pivot), j … r − 1 (noch offen), r (Pivot). Mit i = 2 und j = 4: A[0..2] ≤ 27, A[3] = 29 &gt; 27, A[4..7] offen, A[8] = 27.'}]},
{id:'m5-9',src:MT(5)+' · Frage 9',title:'Rekursionstiefe von Quicksort',for:['quick'],
 text:'<p>QUICKSORT(A, 0, 7) wird auf A = ⟨31, 22, 28, 21, 11, 25, 19, 23⟩ aufgerufen. Der erste Aufruf hat Tiefe 1; Aufrufe mit leerem Teilfeld zählen mit.</p>',
 parts:[{t:'fill',q:'Größte Zahl gleichzeitig aktiver Aufrufe:',f:[['bei dieser Eingabe:',4],['wenn dieselben Werte aufsteigend sortiert vorliegen:',8],['PARTITION-Aufrufe (mit p &lt; r) bei sortierter Eingabe:',7]],
  why:'Gegebene Eingabe: Pivot 23 teilt in 4 : 3, weitere Teilungen sind ebenfalls ausgewogen → Tiefe 4. Sortiert ist der Pivot immer das Maximum: Die Rekursion läuft über 7 PARTITION-Aufrufe ineinander, der letzte Aufruf (ein Element) liegt auf Ebene 8 = n. Der Aufrufstapel braucht dann Θ(n) Speicher.'}]},
{id:'m5-11',src:MT(5)+' · Frage 11',title:'Feld nach dem 2. PARTITION-Aufruf',for:['quick'],
 text:'<p>QUICKSORT(A, 0, 6) wird auf A = ⟨30, 11, 15, 18, 22, 2, 10⟩ aufgerufen. PARTITION-Aufrufe werden in Ausführungsreihenfolge gezählt (die Rekursion läuft zuerst links).</p>',
 parts:[{t:'fill',q:'Wie sieht das Feld nach dem 2. PARTITION-Aufruf aus?',f:[['Feld:','2, 10, 11, 18, 22, 30, 15',{w:'16em'}]],
  why:'1. Aufruf: Pivot 10, nur 2 ist ≤ 10 → ⟨2, 10, 15, 18, 22, 30, 11⟩, q = 1. Links ist nur ⟨2⟩ (kein PARTITION nötig), also arbeitet der 2. Aufruf rechts auf A[2..6] mit Pivot 11: kein Element ≤ 11 → 11 tauscht mit A[2]: ⟨2, 10, 11, 18, 22, 30, 15⟩, q = 2.'}]},
{id:'m5-13',src:MT(5)+' · Frage 13',title:'Aufrufe von Quicksort zählen',for:['quick'],
 text:'<p>QUICKSORT(A, 0, 6) wird auf A = ⟨16, 38, 25, 5, 14, 37, 23⟩ aufgerufen.</p>',
 parts:[{t:'fill',q:'Zähle:',f:[['Elemente links nach dem ersten PARTITION:',3],['Elemente rechts:',3],['PARTITION-Aufrufe (nur mit p &lt; r):',4],['Aufrufe von QUICKSORT insgesamt (auch leere/einelementige):',9]],
  why:'Pivot 23: ≤ 23 sind 16, 5, 14 → q = 3, je 3 Elemente links und rechts. Jedes PARTITION erzeugt zwei weitere QUICKSORT-Aufrufe; dazu kommt der erste: 2 · 4 + 1 = 9.'}]},
{id:'m5-16',src:MT(5)+' · Frage 16',title:'PARTITION, wenn alle Werte gleich sind',for:['quick'],
 text:'<p>PARTITION(A, 0, 6) wird auf A = ⟨2, 2, 2, 2, 2, 2, 2⟩ aufgerufen.</p>',
 parts:[{t:'fill',q:'Ergebnis:',f:[['q =',6],['Elemente links vom Pivot:',6],['Elemente rechts vom Pivot:',0],['Ausführungen von exchange (auch mit gleichen Positionen, Schlusstausch mitgezählt):',7]],
  why:'Wegen „≤“ zählt jedes gleiche Element zur linken Seite. Der Pivot verhält sich wie das Maximum: maximal ungleiche Teilung. Deshalb ist Quicksort mit dieser PARTITION auf vielen gleichen Werten quadratisch.'}]},
{id:'m5-17',src:MT(5)+' · Frage 17',title:'Vergleiche und Tausche in PARTITION',for:['quick'],
 text:'<p>PARTITION(A, 0, 9) wird auf A = ⟨7, 9, 14, 4, 31, 12, 17, 8, 1, 11⟩ aufgerufen.</p>',
 parts:[{t:'fill',q:'Zähle:',f:[['Vergleiche A[j] ≤ x:',9],['wie oft ist A[j] &gt; x (kein Tausch)?',4],['exchange insgesamt (Schlusstausch mitgezählt):',6]],
  why:'Pivot 11, die Schleife läuft für j = 0 … 8: 9 Vergleiche. ≤ 11 sind 7, 9, 4, 8, 1 (5 Tausche), größer sind 14, 31, 12, 17 (4). Mit dem Schlusstausch 5 + 1 = 6.'}]},
{id:'m5-25',src:MT(5)+' · Frage 25',title:'Pivot-Regeln im Vergleich',for:['quick'],
 text:'<p>A = ⟨11, 18, 13, 24, 4, 29, 30⟩ wird mit PARTITION geteilt. Regel „Median von drei“: Pivot ist der Median von A[0], A[3], A[6]; er wird vorher mit A[6] getauscht. Regel „letztes Element“: Feld bleibt unverändert.</p>',
 parts:[{t:'fill',q:'Ergebnisse:',f:[['Pivot (Median von drei):',24],['q (Median von drei):',4],['q (letztes Element):',6]],
  why:'Median von 11, 24, 30 ist 24. Nach dem Tausch ist 24 der Pivot; kleiner sind 11, 18, 13, 4 → q = 4 (schön mittig). Mit dem letzten Element 30 als Pivot ist alles kleiner → q = 6, maximal ungleich.'}]},
{id:'m5-22',src:MT(5)+' · Frage 22',title:'Vergleichstabelle der Sortierverfahren',for:['quick','merge','insertion','t-sortth'],
 parts:[{t:'match',q:'Ergänze (Laufzeiten für n Elemente):',s:[['Quicksort, Zusatzspeicher (mit Aufrufstapel)','Θ(lg n) bis Θ(n)'],['Mergesort, Zusatzspeicher','Θ(n)'],['Quicksort, Zeit im besten Fall','Θ(n lg n)'],['Insertionsort, Zusatzspeicher','Θ(1)'],['Quicksort, stabil?','nein']],o:['Θ(1)','Θ(lg n) bis Θ(n)','Θ(n)','Θ(n lg n)','Θ(n²)','ja','nein'],
  why:'Quicksort partitioniert in place, braucht aber den Aufrufstapel (Tiefe lg n bis n). Mergesort braucht Hilfsfelder. Insertionsort nur ein paar Variablen. Quicksort tauscht über große Distanzen → nicht stabil.'}]},
{id:'m5-6',src:MT(5)+' · Frage 6',title:'Rekursionsgleichungen zuordnen',for:['quick','quickselect','t-recur'],
 parts:[{t:'match',q:'Welche Rekursionsgleichung gehört zu welchem Fall?',s:[['Quickselect, schlechtester Fall (Pivot ist immer das Maximum)','T(n) = T(n − 1) + Θ(n)'],['Quicksort, schlechtester Fall (sortierte Eingabe)','T(n) = T(n − 1) + Θ(n)'],['Quickselect, bester Fall (Pivot halbiert, eine Seite weiter)','T(n) = T(n/2) + Θ(n)'],['Quicksort, bester Fall (Pivot halbiert, beide Seiten)','T(n) = 2T(n/2) + Θ(n)']],o:['T(n) = T(n − 1) + Θ(n)','T(n) = 2T(n − 1) + Θ(n)','T(n) = T(n/2) + Θ(n)','T(n) = 2T(n/2) + Θ(n)'],
  why:'Quickselect verfolgt nur <b>eine</b> Seite weiter, Quicksort <b>beide</b>. T(n − 1) + Θ(n) ergibt Θ(n²), T(n/2) + Θ(n) ergibt Θ(n) (geometrische Reihe n + n/2 + n/4 + … ≤ 2n), 2T(n/2) + Θ(n) ergibt Θ(n lg n).'}]},

/* ---------------- Counting Sort ---------------- */
{id:'z7-2',src:ZZ(7)+' · Aufgabe 2',title:'Counting Sort von Hand',for:['counting'],
 text:'<p>Sortiere A = ⟨6, 0, 2, 0, 1, 3, 4, 6, 1, 3, 2⟩ mit Counting Sort, k = 6 (Positionen ab 0).</p>',
 parts:[{t:'grid',q:'Zählfeld C nach dem Zählen und nach dem Aufsummieren:',head:['0','1','2','3','4','5','6'],side:['C gezählt','C aufsummiert'],rows:[[{a:'2'},{a:'2'},{a:'2'},{a:'2'},{a:'1'},{a:'0'},{a:'2'}],[{a:'2'},{a:'4'},{a:'6'},{a:'8'},{a:'9'},{a:'9'},{a:'11'}]],
  why:'Zählen: C[v] = wie oft v vorkommt. Aufsummieren: C[v] = wie viele Werte ≤ v sind – das ist genau die letzte Position (+1), an die ein v im Ergebnis gehört.'},
 {t:'fill',q:'Ergebnisfeld B:',f:[['B =','0, 0, 1, 1, 2, 2, 3, 3, 4, 6, 6',{w:'18em'}]],why:'Von hinten durch A laufen, jedes Element an Position C[A[j]] − 1 schreiben und C[A[j]] verringern – so bleibt das Verfahren stabil.'}]},
{id:'z7-3',src:ZZ(7)+' · Aufgabe 3',title:'Zahlen in einem Bereich in Θ(1) zählen',for:['counting'],
 text:'<p>n ganze Zahlen aus {0, …, k} werden vorverarbeitet. Danach soll „Wie viele Werte liegen im Bereich [a, b]?“ in Θ(1) beantwortet werden.</p>',
 parts:[{t:'mc',q:'Wie geht das?',o:['Feld sortieren und binär suchen','die ersten drei Schleifen von Counting Sort (Nullen, Zählen, Aufsummieren) in Θ(n + k); Antwort C[b] − C[a − 1] (für a = 0 einfach C[b])','für jede Anfrage das Feld durchlaufen'],a:1,why:'Nach dem Aufsummieren ist C[v] = Anzahl der Werte ≤ v. Werte in [a, b] = (Werte ≤ b) − (Werte ≤ a − 1). Zwei Feldzugriffe → Θ(1).'},
 {t:'fill',q:'A = ⟨2, 5, 3, 0, 2, 3, 0, 3⟩, k = 5. Wie viele Werte liegen in [2, 3]?',f:[['Anzahl:',5]],why:'Aufsummiert: C = ⟨2, 2, 4, 7, 7, 8⟩. C[3] − C[1] = 7 − 2 = 5 (die Werte 2, 2, 3, 3, 3).'}]},
{id:'z7-4',src:ZZ(7)+' · Aufgabe 4',title:'Wann ist Counting Sort besser?',for:['counting'],
 text:'<p>Vergleiche n + k (Counting Sort) mit n lg n (vergleichendes Verfahren).</p>',
 parts:[{t:'mc',q:'n = 10<sup>6</sup> Zahlen aus 0 bis k = 10<sup>5</sup>:',o:['Counting Sort','vergleichendes Verfahren'],a:0,why:'n + k = 1,1 · 10<sup>6</sup> gegen n lg n ≈ 2 · 10<sup>7</sup>.'},
 {t:'mc',q:'n = 1000 Zahlen aus 0 bis k = 10<sup>6</sup>:',o:['Counting Sort','vergleichendes Verfahren'],a:1,why:'n + k ≈ 10<sup>6</sup> gegen n lg n ≈ 10<sup>4</sup>. Das Zählfeld wäre tausendmal größer als die Eingabe.'},
 {t:'fill',q:'Bei n = 1000: Für welches k sind n + k und n lg n etwa gleich?',f:[['k ≈',9000,{tol:300}]],why:'n lg n ≈ 1000 · 9,97 ≈ 9966, also k ≈ 9966 − 1000 ≈ 9000. Kleineres k → Counting Sort gewinnt.'}]},
{id:'z7-1',src:ZZ(7)+' · Aufgabe 1',title:'Untere Schranke für vier Elemente',for:['merge','insertion','t-sortth'],
 text:'<p>Vier Elemente mit verschiedenen Schlüsseln werden nur durch Vergleiche sortiert (Entscheidungsbaum).</p>',
 parts:[{t:'fill',q:'Schranken:',f:[['Blätter des Entscheidungsbaums mindestens:',24],['Vergleiche im schlechtesten Fall mindestens:',5]],why:'Jede der 4! = 24 Reihenfolgen braucht ein eigenes Blatt. Ein Binärbaum der Höhe h hat höchstens 2<sup>h</sup> Blätter: 2<sup>4</sup> = 16 &lt; 24 ≤ 32 = 2<sup>5</sup> → h ≥ ⌈lg 24⌉ = 5.'},
 {t:'mc',q:'Insertion Sort braucht 3 + 2 + 1, Merge Sort 2 + 3 Vergleiche. Wer erreicht die Schranke?',o:['Insertion Sort','Merge Sort','beide','keiner'],a:1,why:'Insertion Sort: 6 &gt; 5. Merge Sort: zwei Paare vergleichen (2) und zusammenführen (höchstens 3) = 5 – genau die Schranke.'},
 {t:'mc',q:'Kann ein Verfahren vier Elemente immer mit vier Vergleichen sortieren?',o:['Ja, mit einem cleveren Trick','Nein – 4 Vergleiche unterscheiden höchstens 2⁴ = 16 &lt; 24 Fälle'],a:1,why:'Jeder Vergleich hat nur zwei Ausgänge – mit 4 Vergleichen kann man höchstens 16 Reihenfolgen auseinanderhalten.'}]}
]);
})();
