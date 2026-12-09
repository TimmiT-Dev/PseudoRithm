/* ===== PseudoRithm · Typische Aufgaben: Suchen & Auswählen (Linear, Binär, Maximum/Minimum, Zeichenketten, Quickselect) =====
   Quelle: Übungszettel 1, 3, 4, 5, 6, 7 und Moodle-Testate Woche 1, 3, 4, 5 (A205). */
(function(){'use strict';
/**
 * Pseudocode-Block für Aufgabentexte.
 * @param {string} s Code
 * @returns {string} HTML
 */
const C=s=>`<pre class="lk-tkcode">${s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</pre>`;
const ZZ=n=>'Übungszettel '+n,MT=n=>'Moodle-Testat Woche '+n;
const TH=['Θ(1)','Θ(lg n)','Θ(n)','Θ(n lg n)','Θ(n²)'];
const MAXBUG=`MAXIMUM(A, n)
max = 0
for i = 0 to n-1
    if A[i] > max
        max = A[i]
return max`;

ALK.addTasks([
/* ---------------- Lineare Suche ---------------- */
{id:'z3-10',src:ZZ(3)+' · Aufgabe 10',title:'Lineare Suche: Pseudocode und Korrektheitsbeweis',for:['linear','t-inv'],
 text:'<p><b>Eingabe:</b> eine Folge von n Zahlen in A[0 : n − 1] und ein Wert x. <b>Ausgabe:</b> ein Index i mit A[i] = x oder NIL, wenn x nicht vorkommt.</p>',
 parts:[{t:'text',q:'Schreibe Pseudocode für die lineare Suche (von Anfang bis Ende).',rows:5,sol:C(`LINEAR-SEARCH(A, n, x)
1 for i = 0 to n-1
2     if A[i] == x
3         return i
4 return NIL`),why:'Jedes Element wird der Reihe nach mit x verglichen; beim ersten Treffer geht es sofort zurück. Erst wenn die Schleife ganz durchgelaufen ist, steht fest, dass x fehlt.'},
 {t:'mc',q:'Welche Aussage ist eine passende Schleifeninvariante?',o:['Zu Beginn jeder Iteration ist A[0 : i − 1] sortiert.','Zu Beginn jeder Iteration kommt x im Teilfeld A[0 : i − 1] nicht vor.','x steht an Position i.','i ist kleiner als x.'],a:1,why:'Die Invariante beschreibt, was die Schleife schon „erledigt“ hat: Alle bisher angeschauten Elemente waren nicht x.'},
 {t:'text',q:'Beweise die Korrektheit: Initialisierung, Aufrechterhaltung, Terminierung.',rows:5,sol:'<b>Initialisierung:</b> Vor der ersten Iteration ist i = 0, das Teilfeld A[0 : −1] ist leer – x kommt darin nicht vor. <b>Aufrechterhaltung:</b> Ist A[i] = x, gibt Zeile 3 den richtigen Index zurück. Sonst ist A[i] ≠ x, also kommt x auch in A[0 : i] nicht vor; mit i ← i + 1 gilt die Invariante wieder. <b>Terminierung:</b> Entweder Rückgabe in Zeile 3 mit A[i] = x (korrekt), oder die Schleife endet mit i = n: Dann sagt die Invariante, dass x in ganz A[0 : n − 1] nicht vorkommt – NIL ist korrekt.',
  why:'Das ist das Standard-Schema jedes Invarianten-Beweises: (1) gilt am Anfang, (2) bleibt bei jedem Durchlauf erhalten, (3) liefert am Ende zusammen mit der Abbruchbedingung genau das gewünschte Ergebnis.'}]},
{id:'m3-2',src:MT(3)+' · Frage 2',title:'Lineare Suche: Vergleiche zählen',for:['linear'],
 text:'<p>Das Feld ist ⟨9, 10, 8, 57, 27, 39, 15, 46, 42, 50, 49, 4⟩ (Index ab 0). Gezählt werden die Ausführungen von <code>A[i] == x</code>.</p>'+C(`LINEAR-SEARCH(A, n, x)
for i = 0 to n-1
    if A[i] == x
        return i
return NIL`),
 parts:[{t:'fill',q:'Suche nach x = 42:',f:[['Rückgabewert:',8],['Vergleiche:',9]],why:'42 steht an Index 8. Verglichen wurden die Indizes 0 bis 8 – also 9 Vergleiche (Index + 1).'},
 {t:'fill',q:'Suche nach x = 58:',f:[['Rückgabewert:','NIL'],['Vergleiche:',12]],why:'58 kommt nicht vor: Alle n = 12 Elemente werden verglichen – das ist der schlechteste Fall Θ(n).'}]},

/* ---------------- Binäre Suche ---------------- */
{id:'z4-6',src:ZZ(4)+' · Aufgabe 6',title:'Binäre Suche: zwei Suchläufe',for:['binary'],
 text:'<p>Gegeben ist das sortierte Feld A = ⟨2, 10, 24, 31, 38, 39, 48, 50, 51, 60, 65, 67, 77, 79, 89⟩ mit n = 15 (Indizes 0 bis 14). mid = ⌊(low + high)/2⌋.</p>',
 parts:[{t:'grid',q:'Suche x = 39. Trage je Iteration low, high und mid ein.',head:['Iteration','low','high','mid'],rows:[['1',{a:'0'},{a:'14'},{a:'7'}],['2',{a:'0'},{a:'6'},{a:'3'}],['3',{a:'4'},{a:'6'},{a:'5'}]],
  why:'A[7] = 50 &gt; 39 → high = 6. A[3] = 31 &lt; 39 → low = 4. A[5] = 39 → Treffer an Index 5 nach 3 Iterationen.'},
 {t:'fill',q:'Suche x = 52: Was liefert der Algorithmus, nach wie vielen Iterationen?',f:[['Rückgabe:','NIL'],['Iterationen:',4]],why:'(0, 14, 7): 50 &lt; 52 → low = 8. (8, 14, 11): 67 &gt; 52 → high = 10. (8, 10, 9): 60 &gt; 52 → high = 8. (8, 8, 8): 51 &lt; 52 → low = 9. Jetzt low &gt; high → NIL.'},
 {t:'fill',q:'Wie viele Iterationen braucht die Suche bei n = 15 höchstens?',f:[['höchstens:',4]],why:'⌊lg 15⌋ + 1 = 3 + 1 = 4. Bei jeder Iteration halbiert sich der Suchbereich: 15 → 7 → 3 → 1.'}]},
{id:'z6-8',src:ZZ(6)+' · Aufgabe 8',title:'Vorsortieren und suchen: Ab wann lohnt es sich?',for:['binary','merge','t-strat'],
 text:'<p>In einem Feld mit n = 1024 Einträgen wird k-mal gesucht. Variante A sucht jedes Mal linear (schlechtester Fall n Vergleiche). Variante B sortiert einmal mit Merge Sort (≈ n lg n Vergleiche) und sucht dann binär (höchstens lg n Vergleiche).</p>',
 parts:[{t:'fill',q:'Kosten in Abhängigkeit von k:',f:[['Variante A:','1024k',{alt:['1024·k','k·1024']}],['Variante B:','10240+10k',{alt:['10240 + 10·k','10k+10240']}]],why:'lg 1024 = 10. A: k · 1024. B: 1024 · 10 + k · 10.'},
 {t:'fill',q:'Ab wie vielen Suchen ist B günstiger?',f:[['ab k =',11]],why:'1024k &gt; 10 240 + 10k ⇔ 1014k &gt; 10 240 ⇔ k &gt; 10,1. Kontrolle: k = 10: A = 10 240, B = 10 340. k = 11: A = 11 264, B = 10 350.'},
 {t:'mc',q:'Wie ändert sich der Break-even bei n = 2<sup>20</sup> (eine Million)?',o:['er wächst mit n (etwa auf eine Million)','er wächst nur mit lg n: k = 21','er bleibt bei 11'],a:1,why:'k &gt; n · 20 / (n − 20) ≈ 20,0004 → ab k = 21. Vorsortieren lohnt sich also schon nach wenigen Suchen – auch bei riesigen Feldern.'}]},
{id:'z4-1',src:ZZ(4)+' · Aufgabe 1',title:'Potenzieren durch Quadrieren',for:['binary','fak','t-strat'],
 text:'<p>a<sup>n</sup> wird mit Reduktion um den Faktor 2 berechnet: a<sup>0</sup> = 1; für gerades n ist a<sup>n</sup> = (a<sup>n/2</sup>)²; für ungerades n ist a<sup>n</sup> = a · (a<sup>(n−1)/2</sup>)². Jedes Quadrieren und jedes Multiplizieren mit a zählt als eine Multiplikation.</p>',
 parts:[{t:'fill',q:'Berechne 3<sup>13</sup>: Folge der Exponenten, Ergebnis, Zahl der Multiplikationen.',f:[['Exponenten:','13, 6, 3, 1, 0'],['3¹³ =',1594323],['Multiplikationen:',7]],why:'Von hinten: 3⁰ = 1; 3¹ = 3 · 1² = 3 (2 Mult.); 3³ = 3 · 3² = 27 (2); 3⁶ = 27² = 729 (1); 3¹³ = 3 · 729² = 1 594 323 (2). Zusammen 2 + 2 + 1 + 2 = 7.'},
 {t:'fill',q:'Wie viele Aufrufe (Basisfall eingeschlossen) braucht a<sup>64</sup> – und wie viele bei a<sup>n</sup> = a · a<sup>n−1</sup>?',f:[['durch Quadrieren:',8],['Reduktion um eins:',65]],why:'64, 32, 16, 8, 4, 2, 1, 0 → 8 Aufrufe. Um eins verkleinert: a<sup>64</sup> bis a<sup>0</sup> → 65 Aufrufe.'},
 {t:'mc',q:'Rekursionsgleichung und Wachstum? An welchen Algorithmus erinnert sie?',o:['T(n) = T(n − 1) + Θ(1) = Θ(n), wie lineare Suche','T(n) = T(⌊n/2⌋) + Θ(1) = Θ(lg n), wie die binäre Suche','T(n) = 2T(n/2) + Θ(n) = Θ(n lg n), wie Merge Sort'],a:1,why:'Ein Aufruf auf halber Größe plus konstante Arbeit – genau wie bei der binären Suche.'}]},

/* ---------------- Maximum / Minimum ---------------- */
{id:'z1-9',src:ZZ(1)+' · Aufgabe 9',title:'Minimumsuche: Algorithmus und Zeitfunktion',for:['maximum'],
 text:'<p>Gesucht ist das kleinste Element eines nichtleeren Feldes A[0 : n − 1], z. B. für ⟨31, 42, 59, 26, 41, 58, 18, 71, 9, 13⟩ das Ergebnis 9. Eine fertige Minimum-Funktion ist nicht erlaubt.</p>',
 parts:[{t:'text',q:'Gib einen Algorithmus an (Pseudocode oder Programmiersprache).',rows:5,sol:C(`MINIMUM(A, n)
1 minimum = A[0]
2 for i = 1 to n-1
3     if A[i] < minimum
4         minimum = A[i]
5 return minimum`),why:'Man merkt sich das kleinste bisher gesehene Element. Wichtig: mit A[0] starten – nicht mit 0 oder einer „großen Zahl“, sonst gibt es Fehler bei bestimmten Eingaben.'},
 {t:'fill',q:'Wie viele Vergleiche zwischen Feldelementen macht der Algorithmus, und welche Zeitkomplexität folgt?',f:[['T(n) =','n-1',{alt:['n - 1']}],['Θ-Klasse:','Θ(n)']],why:'Jedes Element außer A[0] wird genau einmal mit dem bisherigen Minimum verglichen: Σ<sub>i=1</sub><sup>n−1</sup> 1 = n − 1 → Θ(n).'}]},
{id:'m1-7',src:MT(1)+' · Frage 7',title:'Fehlerhafter MAXIMUM-Algorithmus',for:['maximum','t-algo'],
 text:'<p>Der folgende Algorithmus soll in einem Feld A mit n ganzen Zahlen das größte Element finden:</p>'+C(MAXBUG),
 parts:[{t:'multi',q:'Bei welchen Eingaben liefert er ein <b>falsches</b> Ergebnis?',o:['[14, 9, 9]','[−16, −4, −3, −16]','[−13, −12, 6, −11, 11]','[7, 12, 4, 12]','[−19, −19, −4, −8]'],a:[1,4],
  why:'max startet mit 0. Sind <b>alle</b> Zahlen negativ, ist keine größer als 0 → der Algorithmus liefert 0, obwohl 0 gar nicht im Feld steht. Sobald mindestens eine Zahl ≥ 0 vorkommt, stimmt das Ergebnis. Richtig wäre <code>max = A[0]</code>.'}]},
{id:'m4-9',src:MT(4)+' · Frage 9',title:'MAXIMUM mit max = 0 – noch einmal',for:['maximum'],
 text:C(MAXBUG),
 parts:[{t:'multi',q:'Bei welchen Eingaben ist das Ergebnis falsch?',o:['[−5, −11, 5, 2]','[9, −4, −7, −8]','[−1, −9, −10]','[−11, −17, −12, −9]','[8, 0, −2]'],a:[2,3],why:'Falsch genau dann, wenn alle Werte negativ sind (dann kommt 0 heraus). [8, 0, −2] ist richtig: Das Maximum 8 ist positiv.'}]},
{id:'z5-9',src:ZZ(5)+' · Aufgabe 9',title:'Minimum und Maximum gleichzeitig (ungerades n)',for:['maximum'],
 text:'<p>Minimum und Maximum von A = ⟨6, 2, 9, 4, 8, 1, 7, 3, 5⟩ (n = 9) sollen mit möglichst wenigen Vergleichen bestimmt werden. Das erste Element startet als vorläufiges Minimum und Maximum, die übrigen werden paarweise verarbeitet.</p>',
 parts:[{t:'fill',q:'Vergleiche bei getrennter Suche:',f:[['2(n − 1) =',16]],why:'n − 1 = 8 Vergleiche für das Minimum und noch einmal 8 für das Maximum.'},
 {t:'fill',q:'Paarweises Verfahren:',f:[['Vergleiche:',12],['Minimum:',1],['Maximum:',9]],why:'Paare (2, 9), (4, 8), (1, 7), (3, 5): je 1 Vergleich im Paar, dann das Größere mit dem Maximum und das Kleinere mit dem Minimum → 3 Vergleiche je Paar, 4 · 3 = 12.'},
 {t:'mc',q:'Allgemeine Formel?',o:['ungerade n: 3⌊n/2⌋; gerade n: 3n/2 − 2','immer 2n − 2','immer n lg n'],a:0,why:'Bei ungeradem n startet das erste Element ohne Vergleich, der Rest bildet ⌊n/2⌋ Paare. Bei geradem n liefert das erste Paar mit einem Vergleich beide Startwerte: 1 + 3(n − 2)/2 = 3n/2 − 2.'}]},
{id:'m5-3',src:MT(5)+' · Frage 3',title:'Minimum und Maximum: Vergleiche zählen',for:['maximum','quickselect'],
 text:'<p>In einem Feld mit n = 16 Elementen sollen Minimum und Maximum bestimmt werden.</p>',
 parts:[{t:'fill',q:'Wie viele Vergleiche zwischen Elementen braucht jedes Verfahren?',f:[['nur das Minimum (ein Durchlauf):',15],['Minimum und Maximum getrennt:',30],['zusammen mit der Paarmethode (n gerade):',22]],why:'n − 1 = 15; 2(n − 1) = 30; paarweise: n/2 = 8 Paarvergleiche, je n/2 − 1 = 7 für Maximum und Minimum: 8 + 7 + 7 = 22 = 3n/2 − 2.'}]},

/* ---------------- Zeichenkettensuche ---------------- */
{id:'z3-3',src:ZZ(3)+' · Aufgabe 3',title:'Naive Suche: schlechtester und bester Fall',for:['naive'],
 text:'<p>Der naive Algorithmus sucht ein Muster P der Länge m = 4 in einem Text T der Länge n = 12.</p>',
 parts:[{t:'mc',q:'Welches Paar führt zum schlechtesten Fall?',o:['T = aaaaaaaaaaaa, P = aaab','T = bbbbbbbbbbbb, P = aaab','T = abcdabcdabcd, P = abcd'],a:0,why:'Bei P = aaab passen an jeder Verschiebung erst drei Zeichen, erst das vierte weicht ab – maximale Arbeit.'},
 {t:'fill',q:'Wie viele Zeichenvergleiche sind es im schlechtesten Fall (T = aaaaaaaaaaaa, P = aaab) und im besten Fall (T = bbbbbbbbbbbb, P = aaab)?',f:[['schlechtester Fall:',36],['bester Fall:',9]],why:'Es gibt n − m + 1 = 9 Verschiebungen. Schlechtester Fall: je 4 Vergleiche → 36. Bester Fall: jede Verschiebung scheitert schon am ersten Zeichen → 9.'},
 {t:'fill',q:'10<sup>9</sup> Zeichenvergleiche pro Sekunde, n = 10<sup>6</sup>, m = 100: Wie lange dauert der schlechteste Fall (in Sekunden)?',f:[['Sekunden:',0.1,{tol:0.01}]],why:'(n − m + 1) · m = 999 901 · 100 ≈ 10<sup>8</sup> Vergleiche → 0,1 s.'}]},
{id:'m3-9',src:MT(3)+' · Frage 9',title:'Naive Zeichenkettensuche: Vergleiche zählen',for:['naive'],
 text:C(`NAIVE-STRING-MATCHER(T, n, P, m)
for s = 0 to n-m
    j = 0
    while j < m and T[s+j] == P[j]
        j = j+1
    if j == m
        print "Muster bei Verschiebung" s`)+'<p>Text = <code>ababbbaabba</code>, Muster = <code>aba</code>. Gezählt werden alle Ausführungen von <code>T[s+j] == P[j]</code>, auch die fehlschlagenden.</p>',
 parts:[{t:'fill',q:'Zähle:',f:[['geprüfte Verschiebungen:',9],['Zeichenvergleiche insgesamt:',16],['Fundstellen (Anzahl):',1]],
  why:'n − m + 1 = 11 − 3 + 1 = 9 Verschiebungen. s = 0: a=a, b=b, a=a → 3 (Treffer!). s = 1: b≠a → 1. s = 2: a, b, b≠a → 3. s = 3: 1. s = 4: 1. s = 5: 1. s = 6: a, a≠b → 2. s = 7: a, b, b≠a → 3. s = 8: 1. Summe 3+1+3+1+1+1+2+3+1 = 16. Einzige Fundstelle s = 0.'}]},
{id:'z7-5',src:ZZ(7)+' · Aufgabe 5',title:'Horspool: Shift-Tabelle und Vergleichszahl',for:['horspool'],
 text:'<p>Muster <code>GAGAG</code> im Text <code>AGGAGAGGAGAGAG</code> (Positionen ab 0).</p>',
 parts:[{t:'fill',q:'Shift-Tabelle:',f:[['t[G] =',2],['t[A] =',1]],why:'t[c] = m − 1 − (letzte Position von c im Muster <i>ohne</i> die letzte Stelle). m = 5. G kommt zuletzt (ohne Stelle 4) an Position 2 vor: 5 − 1 − 2 = 2. A an Position 3: 5 − 1 − 3 = 1.'},
 {t:'fill',q:'Horspool bis zum ersten Treffer: Bei welchen Verschiebungen s wird angelegt, wie viele Zeichenvergleiche gibt es?',f:[['Verschiebungen:','0, 2'],['Vergleiche:',9],['Treffer bei s =',2]],why:'s = 0: Text AGGAG gegen GAGAG, von rechts: G=G, A=A, G=G, G≠A → 4 Vergleiche; das Textzeichen unter dem letzten Musterzeichen ist G → Sprung t[G] = 2. s = 2: GAGAG passt komplett → 5 Vergleiche. Zusammen 9.'},
 {t:'mc',q:'Die naive Suche braucht hier 1 + 2 + 5 = 8 Vergleiche. Was fällt auf?',o:['Horspool ist immer besser','Bei nur zwei Buchstaben sind die Sprünge kurz – die Tabelle spart hier nichts','Die naive Suche hat sich verzählt'],a:1,why:'Horspool lohnt sich vor allem bei großen Alphabeten und langen Mustern, wenn viele Textzeichen gar nicht (oder nur weit vorne) im Muster vorkommen.'}]},
{id:'z7-6',src:ZZ(7)+' · Aufgabe 6',title:'Horspool: schlechtester und bester Fall',for:['horspool'],
 text:'<p>Horspool sucht ein Muster der Länge m = 4 in einem Text der Länge n = 20.</p>',
 parts:[{t:'mc',q:'Welche Eingabe erzwingt Θ(n · m) Vergleiche?',o:['Text AAAA…A (20×), Muster BAAA','Text AAAA…A (20×), Muster BBBB','Text ABCD…, Muster ABCD'],a:0,why:'Von rechts passen drei A, erst das B weicht ab. Unter dem letzten Musterzeichen steht immer A, und t[A] = 1 → das Muster rückt nur um 1 weiter.'},
 {t:'fill',q:'Wie viele Vergleiche sind es genau (Muster BAAA), und wie viele beim Muster BBBB?',f:[['BAAA:',68],['BBBB:',5]],why:'BAAA: 20 − 4 + 1 = 17 Ausrichtungen · 4 Vergleiche = 68. BBBB: Das letzte Musterzeichen B kommt im Text nie vor, nach je einem Vergleich springt das Muster um m = 4 → 5 Ausrichtungen, 5 Vergleiche = n/m.'},
 {t:'mc',q:'Wie wächst die Vergleichszahl im schlechtesten Fall für m = n/2?',o:['linear','quadratisch: (n − m + 1) · m ≈ n²/4','logarithmisch'],a:1,why:'(n/2 + 1) · n/2 ≈ n²/4 → Θ(n²).'}]},

/* ---------------- Quickselect / Auswahlproblem ---------------- */
{id:'z5-8',src:ZZ(5)+' · Aufgabe 8',title:'Quickselect: das drittkleinste Element',for:['quickselect'],
 text:'<p>Gesucht ist das 3.-kleinste Element von A = ⟨12, 4, 9, 1, 15, 7, 3⟩ mit QUICKSELECT(A, 0, 6, 3). Der Rang i zählt ab 1, Pivot = letztes Element des Teilfelds.</p>',
 parts:[{t:'grid',q:'Trage für jeden Aufruf den gesuchten Rang i, den Pivot und dessen Rang k im Teilfeld ein.',head:['Aufruf','Teilfeld','i','Pivot','k'],rows:[['1','⟨12, 4, 9, 1, 15, 7, 3⟩',{a:'3'},{a:'3'},{a:'2'}],['2','⟨9, 12, 15, 7, 4⟩',{a:'1'},{a:'4'},{a:'1'}]],
  why:'1. Pivot 3, nur 1 ist kleiner → k = 2. Gesucht i = 3 &gt; k → rechts weiter, dort Rang i − k = 1. Nach dem ersten PARTITION ist das Feld ⟨1, 3, 9, 12, 15, 7, 4⟩. 2. Teilfeld ⟨9, 12, 15, 7, 4⟩, Pivot 4 ist das kleinste → k = 1 = i: Treffer.'},
 {t:'fill',q:'Ergebnis und Aufwand:',f:[['3.-kleinstes Element:',4],['PARTITION-Aufrufe:',2],['Vergleiche:',10]],why:'Sortiert: 1, 3, 4, 7, 9, 12, 15 → die 4. Vergleiche: 6 (7 Elemente) + 4 (5 Elemente) = 10.'}]},
{id:'m5-2',src:MT(5)+' · Frage 2',title:'Quickselect auf sortierter Eingabe',for:['quickselect'],
 text:'<p>QUICKSELECT(A, 0, 7, 3) (PARTITION mit letztem Element als Pivot) wird auf das aufsteigend sortierte Feld ⟨3, 5, 16, 17, 25, 27, 31, 32⟩ angewendet.</p>',
 parts:[{t:'fill',q:'Zähle:',f:[['PARTITION-Aufrufe:',6],['Vergleiche A[j] ≤ x insgesamt:',27],['Ergebnis:',16]],why:'Der Pivot ist immer das Maximum; jeder Aufruf verkleinert das Teilfeld nur um eins. Vergleiche je Aufruf 7, 6, 5, 4, 3, 2 = 27. Das 3.-kleinste Element ist 16.'}]},
{id:'m5-14',src:MT(5)+' · Frage 14',title:'Quickselect ausführen',for:['quickselect'],
 text:'<p>QUICKSELECT(A, 0, 7, 2) auf A = ⟨30, 2, 4, 12, 1, 20, 14, 32⟩. Gesucht ist das 2.-kleinste Element.</p>',
 parts:[{t:'fill',q:'Ablauf:',f:[['q des ersten PARTITION:',7],['PARTITION-Aufrufe insgesamt:',4],['Ergebnis:',2]],why:'Pivot 32 ist das Maximum → q = 7, Rang k = 8. Wegen i = 2 &lt; 8 geht es links weiter. Dann Pivot 14 (q = 4, k = 5 &gt; 2 → links), Pivot 1 (k = 1 &lt; 2 → rechts mit i = 1), zuletzt Pivot 2 mit k = 1 → Ergebnis 2.'},
 {t:'mc',q:'Mit welchem Teil geht es nach dem ersten PARTITION weiter?',o:['links (i &lt; k)','rechts (i &gt; k)','fertig (i = k)'],a:0,why:'Der Pivot hat Rang k = 8, gesucht ist Rang 2 – das gesuchte Element liegt links vom Pivot.'}]},
{id:'m5-1',src:MT(5)+' · Frage 1',title:'Laufzeiten beim Auswahlproblem',for:['quickselect'],
 parts:[{t:'match',q:'Welche Laufzeit hat das Verfahren (n Elemente)?',s:[['Quickselect, schlechtester Fall','Θ(n²)'],['Median der Mediane, schlechtester Fall','Θ(n)'],['Quickselect mit zufälligem Pivot, erwartet','Θ(n)'],['Auswahl durch Sortieren (Mergesort), schlechtester Fall','Θ(n lg n)'],['Quicksort, bester Fall','Θ(n lg n)']],o:TH,
  why:'Quickselect verfolgt nur eine Seite – bei guten Pivots n + n/2 + n/4 + … ≤ 2n = Θ(n), bei immer schlechtem Pivot n + (n − 1) + … = Θ(n²). Der Median der Mediane garantiert einen guten Pivot und damit Θ(n) auch im schlechtesten Fall.'}]},
{id:'m5-15',src:MT(5)+' · Frage 15',title:'Median der Mediane: Gruppen und Pivot',for:['quickselect'],
 text:'<p>Das Feld A = ⟨19, 27, 34, 44, 32, 3, 2, 49, 25, 38, 51, 16, 24, 23, 39⟩ wird in Gruppen zu je fünf Elementen geteilt (in der Reihenfolge des Feldes).</p>',
 parts:[{t:'fill',q:'Mediane und Pivot:',f:[['Median Gruppe 1:',32],['Median Gruppe 2:',25],['Median Gruppe 3:',24],['Pivot x (Median der Mediane):',25],['Rang von x im ganzen Feld:',7]],
  why:'Gruppe 1 sortiert: 19, 27, 32, 34, 44 → 32. Gruppe 2: 2, 3, 25, 38, 49 → 25. Gruppe 3: 16, 23, 24, 39, 51 → 24. Median von 32, 25, 24 ist 25. Ganzes Feld sortiert: 2, 3, 16, 19, 23, 24, <b>25</b>, … → Rang 7.'}]},
{id:'m5-10',src:MT(5)+' · Frage 10',title:'Median der Mediane: Schranken',for:['quickselect'],
 text:'<p>Der Median der Mediane wird auf ein Feld mit n = 250 Elementen angewendet (Gruppen zu fünf).</p>',
 parts:[{t:'fill',q:'Rechne:',f:[['Zahl der Gruppen ⌈n/5⌉:',50],['mindestens auf jeder Seite (3n/10 − 6):',69],['höchstens für den rekursiven Aufruf (7n/10 + 6):',181]],why:'250/5 = 50. 3 · 250/10 − 6 = 75 − 6 = 69. 7 · 250/10 + 6 = 175 + 6 = 181. Weil höchstens 70 % (plus Konstante) übrig bleiben, schrumpft das Problem in jedem Schritt um einen festen Anteil – daher die lineare Laufzeit.'}]},
{id:'m5-24',src:MT(5)+' · Frage 24',title:'Median der Mediane mit Gruppen zu 9',for:['quickselect'],
 text:'<p>Gruppen zu je g = 9 Elementen, n = 720. Der Pivot x ist der Median der Gruppenmediane. Rechne näherungsweise (ohne die zwei Gruppen, die in der Vorlesung wegfallen).</p>',
 parts:[{t:'fill',q:'Rechne:',f:[['Gruppen:',80],['sicher ≥ x je Gruppe mit Median ≥ x:',5],['insgesamt sicher ≥ x:',200],['höchstens übrig für die Rekursion:',520]],why:'720/9 = 80 Gruppen. In einer Gruppe mit Median ≥ x sind (g + 1)/2 = 5 Elemente ≥ x. Das gilt für die Hälfte der Gruppen: 40 · 5 = 200. Rest höchstens 720 − 200 = 520.'},
 {t:'mc',q:'Bleibt die Laufzeit linear? T(n) ≤ T(n/9) + T(26n/36) + O(n)',o:['Ja – 1/9 + 26/36 &lt; 1','Nein – die Summe ist größer als 1'],a:0,why:'1/9 + 26/36 = 4/36 + 26/36 = 30/36 &lt; 1. Wenn die Anteile der Teilprobleme zusammen kleiner als 1 sind, ergibt sich eine geometrisch fallende Reihe → Θ(n).'}]},
{id:'m5-18',src:MT(5)+' · Frage 18',title:'Auswahl durch Sortieren',for:['quickselect'],
 text:'<p>Das i-kleinste Element von A = ⟨1, 19, 31, 37, 36, 17, 2, 6⟩ wird durch Sortieren bestimmt, i = 5 (Rang ab 1, Felder ab 0).</p>',
 parts:[{t:'fill',q:'Index und Element:',f:[['Index im sortierten Feld:',4],['gesuchtes Element:',19]],why:'Sortiert: ⟨1, 2, 6, 17, 19, 31, 36, 37⟩. Rang 5 steht an Index 4 (Rang − 1): 19.'},
 {t:'match',q:'Laufzeiten:',s:[['Auswahl durch Sortieren (Mergesort)','Θ(n lg n)'],['Minimum direkt bestimmen','Θ(n)']],o:TH,why:'Sortieren kostet Θ(n lg n), obwohl nur ein Element gesucht wird. Das Minimum (Rang 1) findet ein einziger Durchlauf in Θ(n).'}]},
{id:'m5-20',src:MT(5)+' · Frage 20',title:'Rang und k-kleinstes Element',for:['quickselect'],
 text:'<p>Betrachte A = ⟨8, 26, 19, 11, 32, 17, 49, 23⟩ (alle verschieden).</p>',
 parts:[{t:'fill',q:'Bestimme:',f:[['6.-kleinstes Element:',26],['Rang von 11:',2],['(unterer) Median, Rang ⌈n/2⌉:',19],['Elemente kleiner als das 6.-kleinste:',5]],why:'Sortiert: 8, 11, 17, 19, 23, 26, 32, 49. Rang 6 → 26. 11 hat Rang 2. n = 8, ⌈8/2⌉ = 4 → 19. Vor dem 6.-kleinsten stehen genau 5 Elemente.'}]},
{id:'m5-23',src:MT(5)+' · Frage 23',title:'Aussagen zum Auswahlproblem',for:['quickselect','maximum'],
 parts:[{t:'multi',q:'Welche Aussagen sind richtig?',o:['Minimum und Maximum getrennt bestimmt kosten 3n/2 − 2 Vergleiche.','Auswahl durch Sortieren kostet Θ(n lg n), obwohl nur ein Element gesucht wird.','Minimum und Maximum zusammen kosten mit der Paarmethode höchstens 3⌊n/2⌋ Vergleiche.','Das Minimum lässt sich mit Θ(lg n) Vergleichen bestimmen.','Der Median der Mediane hat eine kleinere Konstante als Quickselect.'],a:[1,2],
  why:'Getrennt sind es 2n − 2. Das Minimum braucht mindestens n − 1 Vergleiche – jedes Element muss einmal „verlieren“. Der Median der Mediane ist im schlechtesten Fall linear, hat aber eine <i>größere</i> Konstante als Quickselect.'}]}
]);
})();
