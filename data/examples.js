"use strict";
/**
 * Beispielprogramme
 *
 * K
 * a
 * t
 * a
 * l
 * o
 * g
 *  
 * a
 * l
 * l
 * e
 * r
 *  
 * B
 * e
 * i
 * s
 * p
 * i
 * e
 * l
 * -
 * A
 * l
 * g
 * o
 * r
 * i
 * t
 * h
 * m
 * e
 * n
 *  
 * (
 * K
 * a
 * t
 * e
 * g
 * o
 * r
 * i
 * e
 * n
 *  
 * C
 * A
 * T
 * S
 * ,
 *  
 * S
 * c
 * h
 * n
 * i
 * p
 * s
 * e
 * l
 *  
 * S
 * N
 * ,
 *  
 * B
 * e
 * i
 * s
 * p
 * i
 * e
 * l
 * -
 * I
 * n
 * d
 * e
 * x
 *  
 * E
 * X
 * )
 * .
 */
/* ===== Beispiele, Lernkarten ===== */
const SN={
PART:`PARTITION(A, p, r)
x = A[r]
i = p - 1
for j = p to r - 1
    if A[j] <= x
        i = i + 1
        exchange A[i] with A[j]
exchange A[i+1] with A[r]
return i + 1`,
HEAPIFY:`MAX-HEAPIFY(A, i)
l = 2*i + 1
r = 2*i + 2
largest = i
if l < A.heap-size and A[l] > A[largest]
    largest = l
if r < A.heap-size and A[r] > A[largest]
    largest = r
if largest != i
    exchange A[i] with A[largest]
    MAX-HEAPIFY(A, largest)`,
BUILD:`A.heap-size = n
for i = floor(n / 2) - 1 downto 0
    MAX-HEAPIFY(A, i)`,
ENQ:`ENQUEUE(Q, x)
Q[Q.ende] = x
Q.ende = (Q.ende + 1) mod Q.size`,
DEQ:`DEQUEUE(Q)
x = Q[Q.kopf]
Q.kopf = (Q.kopf + 1) mod Q.size
return x`,
AVL:`AVL-INSERT(x, key)
if x == NIL
    return NEW-NODE(key)
if key < x.key
    x.left = AVL-INSERT(x.left, key)
else
    x.right = AVL-INSERT(x.right, key)
UPDATE-HEIGHT(x)
return REBALANCE(x)

REBALANCE(x)
b = BALANCE(x)
if b == 2
    if BALANCE(x.right) < 0
        x.right = RIGHT-ROTATE(x.right)
    return LEFT-ROTATE(x)
if b == -2
    if BALANCE(x.left) > 0
        x.left = LEFT-ROTATE(x.left)
    return RIGHT-ROTATE(x)
return x

NEW-NODE(key)
node.key = key
node.left = NIL
node.right = NIL
node.height = 1
return node

HEIGHT(x)
if x == NIL
    return 0
return x.height

UPDATE-HEIGHT(x)
x.height = 1 + max(HEIGHT(x.left), HEIGHT(x.right))

BALANCE(x)
return HEIGHT(x.right) - HEIGHT(x.left)

LEFT-ROTATE(x)
y = x.right
x.right = y.left
y.left = x
UPDATE-HEIGHT(x)
UPDATE-HEIGHT(y)
return y

RIGHT-ROTATE(x)
y = x.left
x.left = y.right
y.right = x
UPDATE-HEIGHT(x)
UPDATE-HEIGHT(y)
return y`,
T23:`INSERT-23(x, key)
if x == NIL
    leaf.keys = [key]
    leaf.children = [NIL, NIL]
    return leaf
i = 0
while i < length(x.keys) and x.keys[i] < key
    i = i + 1
if i < length(x.keys) and x.keys[i] == key
    return x
s = INSERT-23(x.children[i], key)
if s != x.children[i]
    insertat(x.keys, i, s.keys[0])
    x.children[i] = s.children[0]
    insertat(x.children, i + 1, s.children[1])
if length(x.keys) == 3
    return SPLIT-23(x)
return x

SPLIT-23(x)
r.keys = [x.keys[2]]
r.children = [x.children[2], x.children[3]]
s.keys = [x.keys[1]]
s.children = [x, r]
x.keys = [x.keys[0]]
x.children = [x.children[0], x.children[1]]
return s`,
CH:`CHAINED-HASH-INSERT(T, x)
LIST-PREPEND(T[h(x.key)], x)

CHAINED-HASH-SEARCH(T, k)
return LIST-SEARCH(T[h(k)], k)

CHAINED-HASH-DELETE(T, x)
LIST-DELETE(T[h(x.key)], x)

h(k)
return k mod 4

NEW-ITEM(key)
item.key = key
return item

LIST-PREPEND(L, x)
insertat(L, 0, x)

LIST-SEARCH(L, k)
for x in L
    if x.key == k
        return x
return NIL

LIST-DELETE(L, x)
for i = 0 to length(L) - 1
    if L[i] == x
        removeat(L, i)
        return`
};
const J2=(...a)=>a.join('\n\n');
const I=(n,c,i,d)=>({n,c,i:i||{},d:d||{}});
const STACKCLS={Stack:{items:'int[]',cap:16,f:{top:'int',size:'int'}}},QUEUECLS={Queue:{items:'int[]',cap:64,f:{kopf:'int',ende:'int',size:'int'}}};
const CATS=[
{id:'basics',name:'Grundlagen',icon:'🧩',desc:'Erste Schritte & Fehlersuche',items:[
I('Variable & Ausgabe',`HALLO()
x = 42
name = "Welt"
print "Hallo", name
print "x ist", x`,{},{w:'Legt zwei Variablen an und gibt sie aus – der einfachste Algorithmus.',b:'Eine Variable entsteht durch die erste Zuweisung mit „=“. Typen schreibt man in Pseudocode nicht hin.',u:'Zum Kennenlernen der Notation.',t:['O(1)','O(1)','O(1)'],tn:'Es gibt keine Schleife: jede Anweisung wird genau einmal ausgeführt, egal welche Werte vorkommen.'}),
I('Bedingung (if-else)',`PRÜFE(zahl)
if zahl mod 2 = 0
    print zahl, "ist gerade"
else
    print zahl, "ist ungerade"`,{zahl:'7'},{w:'Prüft mit „mod“ (Rest der Division), ob eine Zahl gerade ist.',b:'7 mod 2 = 1 (Rest), also ungerade. Nur einer der beiden Zweige wird ausgeführt.',u:'Überall, wo eine Entscheidung nötig ist.',t:['O(1)','O(1)','O(1)'],tn:'Eine einzige Prüfung, unabhängig von der Größe der Zahl.',v:{zahl:'number'}}),
I('for-Schleife (Summe)',`SUMME(n)
summe = 0
for i = 1 to n
    summe = summe + i
return summe`,{n:'10'},{w:'Addiert die Zahlen von 1 bis n. Bei n = 4: 1 + 2 + 3 + 4 = 10.',b:'Die Schleife läuft genau n-mal. Die Summe ließe sich auch mit der Formel n·(n+1)/2 in O(1) berechnen.',u:'Wenn eine Rechnung für jedes Element einer Reihe wiederholt werden muss.',t:['O(n)','O(n)','O(n)'],tn:'Die Schleife läuft immer n-mal – es gibt keinen „besseren“ oder „schlechteren“ Fall.',v:{n:'limit',summe:'sum'}}),
I('while-Schleife (Halbieren)',`HALBIERUNGEN(n)
schritte = 0
while n > 1
    n = floor(n / 2)
    schritte = schritte + 1
return schritte`,{n:'1000'},{w:'Zählt, wie oft man n halbieren kann, bis nur noch 1 übrig ist (ungefähr log₂ n).',b:'Die Zahl halbiert sich in jedem Durchlauf: 1000 → 500 → 250 → … → 1, das sind nur 9 Schritte.',u:'Typisches Muster für „teile und herrsche“-Verfahren wie die binäre Suche.',t:['O(log n)','O(log n)','O(log n)'],tn:'Bei jeder Halbierung wird das Problem halb so groß; deshalb braucht man nur log₂ n Schritte.',v:{n:'number',schritte:'steps'}}),
I('Verschachtelte Schleifen',`PAARE(n)
anzahl = 0
for i = 1 to n
    for j = 1 to n
        anzahl = anzahl + 1
return anzahl`,{n:'6'},{w:'Zählt alle Paare (i, j) mit i, j von 1 bis n. Bei n = 3 sind das 9 Paare.',b:'Die innere Schleife läuft bei jedem Durchlauf der äußeren komplett: n · n = n² Schritte.',u:'Als Muster dafür, wie „zwei ineinander liegende Schleifen“ quadratisch werden.',t:['O(n²)','O(n²)','O(n²)'],tn:'Beide Schleifen laufen immer vollständig durch.',v:{n:'size',anzahl:'count'}}),
I('Syntaxfehler (zum Üben)',`FEHLER(n)
for i = 1 to
    print i
if n > 3
print "groß"
while n >
    n = n - 1`,{n:'5'},{w:'Absichtlich fehlerhafter Code: Finde und behebe die drei Fehler mit Hilfe der Problemliste.',b:'Fehlerhafte Programme werden nie ausgeführt; jeder Fehler wird mit Zeilennummer erklärt.',u:'Zum Üben des Fehlerlesens.',nojava:'Dieses Beispiel enthält absichtlich Syntaxfehler und lässt sich deshalb nicht übersetzen.'}),
I('Nicht deklarierte Variable',`UNBEKANNT(n)
summe = 0
for i = 1 to n
    summe = summe + zahl
return summe + x`,{n:'5'},{w:'Verwendet die Variablen „zahl“ und „x“, die nie gesetzt wurden – PseudoRithm meldet das.',b:'Eine Variable muss zuerst einen Wert bekommen (Zuweisung) oder Parameter sein.',u:'Zum Üben des Fehlerlesens.',nojava:'Dieses Beispiel enthält absichtlich einen Fehler (nicht deklarierte Variablen).'})
]},
{id:'sort',name:'Sortieralgorithmen',icon:'📊',desc:'Bubble, Selection, Insertion, Merge, Quick, Counting',items:[
I('Bubble Sort',`BUBBLESORT(A, n)
for i = 0 to n-2
    for j = n-1 downto i+1
        if A[j] < A[j-1]
            exchange A[j] with A[j-1]`,{A:'[5,2,4,6,1,3]',n:'6'},{w:'Vergleicht benachbarte Elemente von hinten nach vorn und tauscht sie, wenn das hintere kleiner ist. Dadurch „blubbert“ das kleinste Element Runde für Runde nach vorn.',b:'Der Test A[j] < A[j-1] ist strikt: Gleiche Elemente werden nicht getauscht – das Verfahren ist stabil. Es sortiert direkt im Array (in place).',u:'Zum Lernen und für sehr kleine Felder; für große Eingaben viel zu langsam.',t:['O(n²)','O(n²)','O(n²)'],tn:'Diese Variante vergleicht immer alle Paare (n·(n−1)/2 Vergleiche). Mit einer Abbruchbedingung („kein Tausch in dieser Runde“) wäre der Best Case O(n).',v:{A:'array',n:'length'}}),
I('Selection Sort',`SELECTION-SORT(A, n)
for i = 0 to n-2
    min = i
    for j = i+1 to n-1
        if A[j] < A[min]
            min = j
    exchange A[i] with A[min]`,{A:'[5,2,4,6,1,3]',n:'6'},{w:'Sucht in jeder Runde das kleinste Element des noch unsortierten Teils und setzt es nach vorn.',b:'Macht höchstens n−1 Vertauschungen – das ist wenig, falls Tauschen teuer ist. Die Vergleiche sind immer gleich viele.',u:'Wenn Schreibzugriffe teuer sind und n klein ist.',t:['O(n²)','O(n²)','O(n²)'],tn:'Für das Minimum muss immer der ganze Rest durchsucht werden – auch bei bereits sortierten Daten.',v:{A:'array',n:'length',min:'minIndex'}}),
I('Insertion Sort',`INSERTION-SORT(A, n)
for i = 1 to n-1
    key = A[i]
    // Insert A[i] into the sorted subarray A[0:i-1].
    j = i - 1
    while j >= 0 and A[j] > key
        A[j+1] = A[j]
        j = j - 1
    A[j+1] = key`,{A:'[5,2,4,6,1,3]',n:'6'},{w:'Nimmt ein Element nach dem anderen und schiebt es an die richtige Stelle im bereits sortierten linken Teil – wie Spielkarten auf der Hand.',b:'Bei fast sortierten Daten sehr schnell, stabil und in place.',u:'Für kleine oder fast sortierte Felder; oft als Baustein in schnelleren Verfahren.',t:['O(n)','O(n²)','O(n²)'],tn:'Best Case: schon sortiert – die while-Schleife bricht sofort ab (n−1 Vergleiche). Worst Case: umgekehrt sortiert – jedes Element wandert ganz nach vorn (≈ n²/2 Verschiebungen).',v:{A:'array',n:'length'}}),
I('Merge-Sort (mit MERGE)',J2(`MERGE-SORT(A, p, r)
if p >= r
    return
q = floor((p + r) / 2)
MERGE-SORT(A, p, q)
MERGE-SORT(A, q + 1, r)
MERGE(A, p, q, r)`,`MERGE(A, p, q, r)
nL = q - p + 1          // length of A[p:q]
nR = r - q              // length of A[q+1:r]
let L[0:nL-1] and R[0:nR-1] be new arrays
for i = 0 to nL-1       // copy A[p:q] into L
    L[i] = A[p + i]
for j = 0 to nR-1       // copy A[q+1:r] into R
    R[j] = A[q + j + 1]
i = 0                   // smallest remaining in L
j = 0                   // smallest remaining in R
k = p                   // position to fill in A
// merge while both L and R are non-empty
while i < nL and j < nR
    if L[i] <= R[j]
        A[k] = L[i]
        i = i + 1
    else A[k] = R[j]
        j = j + 1
    k = k + 1
// copy the rest of L or R to the end of A[p:r]
while i < nL
    A[k] = L[i]
    i = i + 1
    k = k + 1
while j < nR
    A[k] = R[j]
    j = j + 1
    k = k + 1`),{A:'[5,2,4,7,1,3,2,6]',p:'0',r:'7'},{w:'Teile und herrsche: Das Feld wird halbiert, beide Hälften werden rekursiv sortiert und danach mit MERGE zu einer sortierten Folge verschmolzen.',b:'Immer O(n log n), stabil – braucht aber zusätzlichen Speicher für die Hilfsfelder L und R.',u:'Wenn garantierte Laufzeit und Stabilität wichtig sind, z. B. bei großen Datenmengen oder verketteten Listen.',t:['O(n log n)','O(n log n)','O(n log n)'],tn:'Es gibt log₂ n Ebenen der Halbierung; auf jeder Ebene verarbeitet MERGE insgesamt n Elemente.',v:{A:'array',p:'left',q:'middle',r:'right',L:'leftPart',R:'rightPart',nL:'leftLength',nR:'rightLength'}}),
I('Quicksort (mit PARTITION)',J2(`QUICKSORT(A, p, r)
if p < r
    q = PARTITION(A, p, r)
    QUICKSORT(A, p, q - 1)
    QUICKSORT(A, q + 1, r)`,SN.PART),{A:'[5,2,4,6,1,3]',p:'0',r:'5'},{w:'Wählt das letzte Element als Pivot, ordnet alle kleineren davor und alle größeren dahinter (PARTITION) und sortiert beide Seiten rekursiv.',b:'Im Mittel sehr schnell und in place. Im schlechtesten Fall (bereits sortierte Daten mit diesem Pivot) O(n²).',u:'Als Standardverfahren für große, zufällige Daten.',t:['O(n log n)','O(n log n)','O(n²)'],tn:'Best/Average: Das Pivot teilt das Feld ungefähr in der Mitte. Worst Case: Das Pivot ist immer das größte/kleinste Element – dann bleiben n−1 Elemente übrig.',v:{A:'array',p:'low',r:'high',q:'pivotIndex',x:'pivot'}}),
I('Counting-Sort',`COUNTING-SORT(A, n, k)
let B[0:n-1] and C[0:k] be new arrays
for i = 0 to k
    C[i] = 0
for j = 0 to n - 1
    C[A[j]] = C[A[j]] + 1
for i = 1 to k
    C[i] = C[i] + C[i - 1]
for j = n - 1 downto 0
    C[A[j]] = C[A[j]] - 1
    B[C[A[j]]] = A[j]
return B`,{A:'[2,5,3,0,2,3,0,3]',n:'8',k:'5'},{w:'Zählt, wie oft jeder Wert (0 bis k) vorkommt, rechnet die Zählung in Endpositionen um und schreibt die Werte direkt an ihren Platz – ganz ohne Vergleiche.',b:'Funktioniert nur für ganze Zahlen aus einem kleinen Bereich 0…k. Stabil, aber nicht in place (Ausgabefeld B).',u:'Wenn der Wertebereich klein ist (Noten, Alter, Ziffern).',t:['O(n + k)','O(n + k)','O(n + k)'],tn:'Vier einfache Schleifen: zwei über k, zwei über n – keine verschachtelten Schleifen.',v:{A:'array',n:'length',k:'maxValue',B:'output',C:'counts'}})
]},
{id:'search',name:'Suchalgorithmen',icon:'🔎',desc:'Suchen in Feldern und Texten',items:[
I('Lineare Suche',`LINEAR-SEARCH(A, n, x)
for i = 0 to n-1
    if A[i] == x
        return i
return NIL`,{A:'[7,3,9,5,1,8]',n:'6',x:'1'},{w:'Geht das Feld von vorn nach hinten durch und gibt den Index des ersten Treffers zurück – oder NIL („nichts gefunden“).',b:'Braucht keine Sortierung. Schleifeninvariante: Vor Index i ist x nicht enthalten.',u:'Für kleine oder unsortierte Daten.',t:['O(1)','O(n)','O(n)'],tn:'Best Case: x steht gleich vorn (1 Vergleich). Worst Case: x steht hinten oder fehlt (n Vergleiche).',v:{A:'array',n:'length',x:'target'}}),
I('Binäre Suche',`BINARY-SEARCH(A, n, x)
low = 0
high = n-1
while low <= high
    mid = floor((low + high) / 2)
    if A[mid] == x
        return mid
    else if A[mid] < x
        low = mid + 1
    else
        high = mid - 1
return NIL`,{A:'[1,3,5,7,9,11,13,15]',n:'8',x:'11'},{w:'Sucht in einem SORTIERTEN Feld: Schaut in die Mitte und halbiert den Suchraum, bis x gefunden oder der Suchraum leer ist.',b:'Funktioniert nur bei sortierten Daten. Bei 1 Million Einträgen sind höchstens 20 Vergleiche nötig.',u:'Wenn oft in großen sortierten Feldern gesucht wird.',t:['O(1)','O(log n)','O(log n)'],tn:'Best Case: x liegt genau in der Mitte. Sonst halbiert sich der Suchraum in jedem Schritt (8 → 4 → 2 → 1).',v:{A:'array',n:'length',x:'target',mid:'middle'}}),
I('Maximumsuche',`MAXIMUM(A, n)
maximum = A[0]
for i = 1 to n-1
    if A[i] > maximum
        maximum = A[i]
return maximum`,{A:'[31,42,59,26,41,58,18,71,9,13]',n:'10'},{w:'Merkt sich das bisher größte Element und vergleicht es mit allen übrigen – ein Durchlauf genügt.',b:'Genau n−1 Vergleiche; zusätzlicher Speicher nur für eine Variable.',u:'Immer, wenn das größte (oder kleinste) Element gesucht wird.',t:['O(n)','O(n)','O(n)'],tn:'Jedes Element muss mindestens einmal angesehen werden – schneller geht es nicht.',v:{A:'array',n:'length'}}),
I('Naive Zeichenkettensuche',`NAIVE-STRING-MATCHER(T, n, P, m)
for s = 0 to n-m
    j = 0
    while j < m and T[s+j] == P[j]
        j = j+1
    if j == m
        print "Muster bei Verschiebung" s`,{T:'"abracadabra"',n:'11',P:'"abra"',m:'4'},{w:'Legt das Muster P an jede mögliche Stelle s des Textes T und vergleicht Zeichen für Zeichen von links nach rechts, bis ein Unterschied auftritt.',b:'Vergisst nach einem Fehlschlag alles Gesehene und beginnt bei s+1 von vorn.',u:'Für kurze Texte; schnellere Verfahren sind Horspool und KMP.',t:['O(n)','O(n·m)','O(n·m)'],tn:'Best Case: jede Verschiebung scheitert beim 1. Zeichen. Worst Case: Text „aaaa…“, Muster „aaab“ – jede Verschiebung vergleicht fast m Zeichen.',v:{T:'text',P:'pattern',n:'textLength',m:'patternLength',s:'shift'}}),
I('Horspool (Zeichenkettensuche)',`HORSPOOL(T, P, n, m)
t = SHIFT-TABLE(P, m)
i = m - 1
while i <= n - 1
    k = 0
    while k < m and P[m - 1 - k] == T[i - k]
        k = k + 1
    if k == m
        return i - m + 1
    i = i + t[T[i]]
return NIL

SHIFT-TABLE(P, m)
// Alphabet hier: a bis z und Leerzeichen
for c in "abcdefghijklmnopqrstuvwxyz "
    t[c] = m
for j = 0 to m - 2
    t[P[j]] = m - 1 - j
return t`,{T:'"hier ist ein text zum suchen"',P:'"suchen"',n:'28',m:'6'},{w:'Vergleicht das Muster von rechts nach links und springt anhand einer Tabelle oft um mehrere Stellen weiter (Schiebetabelle).',b:'Im Mittel sublinear schnell. Hier ist das Alphabet fest gewählt (a–z und Leerzeichen).',u:'Bei langen Texten und längeren Mustern.',t:['O(n/m)','O(n)','O(n·m)'],tn:'Best Case: Fehlschläge erlauben Sprünge von m Stellen. Worst Case wie beim naiven Verfahren.',v:{T:'text',P:'pattern',n:'textLength',m:'patternLength',t:'shiftTable',c:'character'},sz:{t:'256'},maps:['t']}),
I('Knuth-Morris-Pratt (KMP)',`KMP-MATCHER(T, P, n, m)
pi = COMPUTE-PREFIX-FUNCTION(P, m)
q = 0
for i = 0 to n - 1
    while q > 0 and P[q] != T[i]
        q = pi[q - 1]
    if P[q] == T[i]
        q = q + 1
    if q == m
        print "Muster bei" i - m + 1
        q = pi[m - 1]

COMPUTE-PREFIX-FUNCTION(P, m)
pi[0] = 0
k = 0
for q = 1 to m - 1
    while k > 0 and P[k] != P[q]
        k = pi[k - 1]
    if P[k] == P[q]
        k = k + 1
    pi[q] = k
return pi`,{T:'"ababababac"',P:'"ababac"',n:'10',m:'6'},{w:'Berechnet vorab die Präfixfunktion pi des Musters. Bei einem Fehlschlag weiß der Algorithmus daher, wie viele Zeichen schon passen, und muss den Text nie zurückspulen.',b:'Jedes Textzeichen wird nur einmal gelesen. Die Hilfsfunktion COMPUTE-PREFIX-FUNCTION ergänzt die Folie (Standardverfahren).',u:'Wenn garantierte lineare Laufzeit gebraucht wird.',t:['O(n + m)','O(n + m)','O(n + m)'],tn:'Die Variable q steigt höchstens n-mal um 1; fallen kann sie nie öfter, als sie gestiegen ist (Amortisation).',v:{T:'text',P:'pattern',n:'textLength',m:'patternLength',pi:'prefixTable'},sz:{pi:'m'}}),
I('Quickselect',J2(`QUICKSELECT(A, p, r, i)
if p == r
    return A[p]
q = PARTITION(A, p, r)
k = q - p + 1
if i == k
    return A[q]
elseif i < k
    return QUICKSELECT(A, p, q - 1, i)
else
    return QUICKSELECT(A, q + 1, r, i - k)`,SN.PART),{A:'[5,2,4,6,1,3]',p:'0',r:'5',i:'3'},{w:'Findet das i-kleinste Element, ohne alles zu sortieren: PARTITION ordnet um ein Pivot, dann wird nur in der Seite weitergesucht, in der das gesuchte Element liegt.',b:'Aufruf für das ganze Feld: QUICKSELECT(A, 0, n-1, i). Hier ist i = 3: das drittkleinste Element (Ergebnis 3).',u:'Für Median und Perzentile.',t:['O(n)','O(n)','O(n²)'],tn:'Im Mittel halbiert sich der Suchbereich (n + n/2 + n/4 … = 2n). Im schlechtesten Fall wird nur ein Element pro Runde ausgeschieden.',v:{A:'array',p:'low',r:'high',q:'pivotIndex',x:'pivot'}})
]},
{id:'ds',name:'Datenstrukturen',icon:'🧱',desc:'Stack, Queue, Heap, Bäume, Hashing',items:[
I('Stack (PUSH/POP)',`STACK-DEMO()
S.top = -1
S.size = 4
PUSH(S, 10)
PUSH(S, 20)
PUSH(S, 30)
print POP(S)
print POP(S)
print STACK-EMPTY(S)
print POP(S)
print STACK-EMPTY(S)

STACK-EMPTY(S)
if S.top == -1
    return TRUE
else return FALSE

PUSH(S, x)
if S.top == S.size - 1
    error "overflow"
else S.top = S.top + 1
    S[S.top] = x

POP(S)
if STACK-EMPTY(S)
    error "underflow"
else S.top = S.top - 1
    return S[S.top + 1]`,{},{w:'Ein Stapel (Last In – First Out): PUSH legt oben ab, POP nimmt das oberste Element weg. S.top ist der Index des obersten Elements, leer ist S.top = -1.',b:'Fehlerfälle: PUSH auf vollen Stapel = Überlauf (overflow), POP auf leeren = Unterlauf (underflow). Ändere im Demo die Größe, um den Fehler zu provozieren.',u:'Rückgängig-Funktionen, Klammerprüfung, Rekursion.',t:['O(1)','O(1)','O(1)'],tn:'Jede Operation ändert nur S.top und ein Element – unabhängig von der Anzahl gespeicherter Werte.',v:{S:'stack',x:'value'},ty:{S:'Stack'},cls:STACKCLS}),
I('Queue (Ringpuffer)',J2(`QUEUE-DEMO()
Q.kopf = 0
Q.ende = 0
Q.size = 4
ENQUEUE(Q, 5)
ENQUEUE(Q, 7)
ENQUEUE(Q, 9)
print DEQUEUE(Q)
print DEQUEUE(Q)
ENQUEUE(Q, 11)
print DEQUEUE(Q)
print DEQUEUE(Q)`,SN.ENQ,SN.DEQ),{},{w:'Eine Warteschlange (First In – First Out) in einem Array: Hinter der letzten Zelle folgt wieder die erste („Ring“).',b:'„mod Q.size“ lässt den Index hinter der letzten Zelle wieder bei 0 beginnen. Leer ist die Queue, wenn Q.kopf = Q.ende.',u:'Aufgabenlisten, Druckerwarteschlangen, Breitensuche.',t:['O(1)','O(1)','O(1)'],tn:'Nur zwei Indizes werden verändert.',v:{Q:'queue',x:'value'},ty:{Q:'Queue'},cls:QUEUECLS}),
I('Heap aufbauen (MAX-HEAPIFY)',J2(`HEAP-AUFBAUEN(A, n)
${SN.BUILD}
print A`,SN.HEAPIFY),{A:'[4,1,3,2,16,9,10,14,8,7]',n:'10'},{w:'Ein Max-Heap ist ein Array, das wie ein Baum gelesen wird (Kinder von i: 2i+1 und 2i+2). MAX-HEAPIFY lässt einen zu kleinen Wert so lange nach unten sinken, bis die Heap-Eigenschaft gilt: Eltern ≥ Kinder.',b:'A.heap-size ist die Zahl der Elemente, die gerade zum Heap gehören. Von der letzten inneren Position rückwärts aufgerufen entsteht ein vollständiger Heap.',u:'Prioritätswarteschlangen, Heapsort.',t:['O(1)','O(log n)','O(log n)'],tn:'(für ein einzelnes MAX-HEAPIFY) Best Case: das Element passt schon. Sonst sinkt es höchstens bis zum Blatt – der Baum hat nur log₂ n Ebenen.',nojava:'Der Heap nutzt ein Array mit Attribut (A.heap-size). Dafür gibt es noch keine automatische Java-Übersetzung.'}),
I('Heap: Maximum entnehmen',J2(`EXTRACT-DEMO(A, n)
${SN.BUILD}
print "Maximum:", HEAP-EXTRACT-MAX(A)
print "Heap-Größe danach:", A.heap-size`,`HEAP-EXTRACT-MAX(A)
if A.heap-size < 1
    error: Heap ist leer
max = A[0]
A[0] = A[A.heap-size - 1]
A.heap-size = A.heap-size - 1
MAX-HEAPIFY(A, 0)
return max`,SN.HEAPIFY),{A:'[4,1,3,2,16,9,10,14,8,7]',n:'10'},{w:'Das Maximum steht immer an Position 0. Es wird entnommen, das letzte Element rückt nach vorn und sinkt per MAX-HEAPIFY an seinen Platz.',b:'Ist der Heap leer, wird ein Fehler ausgelöst (error).',u:'Immer das größte Element schnell herausholen (Priority Queue).',t:['O(log n)','O(log n)','O(log n)'],tn:'Ein einziges MAX-HEAPIFY von der Wurzel aus.',nojava:'Der Heap nutzt ein Array mit Attribut (A.heap-size). Dafür gibt es noch keine automatische Java-Übersetzung.'}),
I('Heap: Einfügen',J2(`INSERT-DEMO(A, n, key)
${SN.BUILD}
MAX-HEAP-INSERT(A, key)
print A`,`MAX-HEAP-INSERT(A, key)
A.heap-size = A.heap-size + 1
i = A.heap-size - 1
A[i] = key
while i > 0 and A[PARENT(i)] < A[i]
    exchange A[i] with A[PARENT(i)]
    i = PARENT(i)

PARENT(i)
return floor((i - 1) / 2)`,SN.HEAPIFY),{A:'[4,1,3,2,16,9,10,14,8,7]',n:'10',key:'15'},{w:'Der neue Wert wird hinten angefügt und wandert so lange nach oben, wie er größer als sein Elternknoten ist.',b:'PARENT(i) = floor((i−1)/2) ist die Umkehrung der Kinderformel 2i+1 / 2i+2.',u:'Neue Aufgaben mit Priorität in eine Prioritätswarteschlange einfügen.',t:['O(1)','O(log n)','O(log n)'],tn:'Best Case: der Wert ist kleiner als sein Elternknoten, es bleibt bei einem Vergleich. Worst Case: er steigt bis zur Wurzel (log₂ n Ebenen).',nojava:'Der Heap nutzt ein Array mit Attribut (A.heap-size). Dafür gibt es noch keine automatische Java-Übersetzung.'}),
I('AVL-Baum (angepasst)',J2(`AVL-DEMO()
// angepasst: "new node" und "update height" sind hier als Funktionen ausgeschrieben
root = NIL
for key in [10, 20, 30, 40, 50, 25]
    root = AVL-INSERT(root, key)
print "Wurzel:", root.key, "Höhe:", root.height
print "links:", root.left.key, "rechts:", root.right.key`,SN.AVL),{},{w:'Ein AVL-Baum ist ein Suchbaum, der sich nach jedem Einfügen selbst ausbalanciert: Die Höhen der beiden Teilbäume unterscheiden sich um höchstens 1. Dazu dienen Rotationen (REBALANCE).',b:'Die Folie beschreibt „new node with key“ und „update height of x“ in Worten; hier sind sie als Funktionen NEW-NODE und UPDATE-HEIGHT ausgeschrieben, damit der Code läuft. Einfügen von 10, 20, 30 löst eine Linksrotation aus.',u:'Wenn schnelles Suchen, Einfügen und Löschen garantiert (O(log n)) sein soll.',t:['O(log n)','O(log n)','O(log n)'],tn:'Der Baum bleibt balanciert, seine Höhe ist ≈ 1,44 · log₂ n. Eine Rotation kostet nur O(1).',nojava:'Der Baum arbeitet mit dynamischen Knoten-Records. Dafür gibt es noch keine automatische Java-Übersetzung.'}),
I('2-3-Baum (angepasst)',J2(`TREE-DEMO()
// angepasst: die Listenoperationen der Folie nutzen die Funktion insertat
root = NIL
for key in [10, 20, 30, 40, 50, 5]
    root = INSERT-23(root, key)
print "Wurzel-Schlüssel:", root.keys
for child in root.children
    print "Kind-Schlüssel:", child.keys`,SN.T23),{},{w:'Jeder Knoten hat 1 oder 2 Schlüssel (2 oder 3 Kinder). Es wird im Blatt eingefügt; wird ein Knoten mit 3 Schlüsseln überfüllt, spaltet SPLIT-23 ihn und der mittlere Schlüssel wandert nach oben.',b:'Alle Blätter liegen auf gleicher Höhe. Die Formulierungen der Folie („insert … into x.keys at position i“) sind hier mit insertat(Liste, Position, Wert) umgesetzt.',u:'Als Grundlage für B-Bäume in Datenbanken.',t:['O(log n)','O(log n)','O(log n)'],tn:'Der Baum bleibt vollständig balanciert, die Höhe ist höchstens log₂ n.',nojava:'Der Baum arbeitet mit dynamischen Knoten-Records. Dafür gibt es noch keine automatische Java-Übersetzung.'}),
I('Binärer Baum (Einfügen, Traversierung, Höhe)',`BAUM-DEMO()
// angepasst: Knoten sind Records mit key, left und right ("new node" als Funktion NEW-NODE)
root = NIL
for key in [8, 3, 10, 1, 6, 14, 4, 7, 13]
    root = TREE-INSERT(root, key)
print "Preorder:"
PREORDER(root)
print "Inorder:"
INORDER(root)
print "Postorder:"
POSTORDER(root)
print "Höhe:", HEIGHT(root)

TREE-INSERT(x, key)
// nur EIN Weg von der Wurzel nach unten: kleiner -> links, sonst rechts
if x == NIL
    return NEW-NODE(key)
if key < x.key
    x.left = TREE-INSERT(x.left, key)
else
    x.right = TREE-INSERT(x.right, key)
return x

NEW-NODE(key)
node.key = key
node.left = NIL
node.right = NIL
return node

PREORDER(x)
if x != NIL
    print x.key
    PREORDER(x.left)
    PREORDER(x.right)

INORDER(x)
if x != NIL
    INORDER(x.left)
    print x.key
    INORDER(x.right)

POSTORDER(x)
if x != NIL
    POSTORDER(x.left)
    POSTORDER(x.right)
    print x.key

HEIGHT(x)
if x == NIL
    return -1
return 1 + max(HEIGHT(x.left), HEIGHT(x.right))`,{},{w:'Ein binärer Baum hat Knoten mit höchstens zwei Kindern (links, rechts). TREE-INSERT zeichnet aus Schlüsseln einen Suchbaum: Jeder neue Schlüssel läuft nur EINEN Weg von der Wurzel nach unten (kleiner links, sonst rechts) und wird dort als neues Blatt angehängt. Danach werden die drei Traversierungen ausgegeben und die Höhe rekursiv berechnet.',b:'Preorder = Knoten, links, rechts (8 3 1 6 4 7 10 14 13). Inorder = links, Knoten, rechts – bei einem Suchbaum sortiert (1 3 4 6 7 8 10 13 14). Postorder = links, rechts, Knoten (1 4 7 6 3 13 14 10 8). HEIGHT liefert für den leeren Baum −1, damit ein Blatt die Höhe 0 bekommt: hier 3.',u:'Suchbäume (schnelles Suchen und Einfügen), Ausdrucksbäume (Postorder = umgekehrte polnische Notation), Verzeichnisbäume, Heaps.',t:['O(1)','O(log n)','O(n)'],tn:'Einfügen und Suchen laufen einen Weg von der Wurzel nach unten: O(h). Die Höhe h liegt zwischen ⌊log₂ n⌋ (ausgeglichen) und n − 1 (Kette, z. B. bei sortierter Eingabe). Jede Traversierung und HEIGHT besuchen jeden Knoten genau einmal: Θ(n).',nojava:'Der Baum arbeitet mit dynamischen Knoten-Records. Dafür gibt es noch keine automatische Java-Übersetzung.'}),
I('Hashing mit Verkettung',`KETTEN-DEMO()
// Die Tabelle T besteht aus 4 Listen ("Ketten")
for b = 0 to 3
    T[b] = []
for key in [5, 9, 13, 2]
    item = NEW-ITEM(key)
    CHAINED-HASH-INSERT(T, item)
found = CHAINED-HASH-SEARCH(T, 9)
print "gefunden:", found.key
CHAINED-HASH-DELETE(T, found)
print "9 danach:", CHAINED-HASH-SEARCH(T, 9)
print "Länge von Kette 1:", length(T[1])

${SN.CH}`,{},{w:'Schlüssel mit gleichem Hashwert h(k) landen in derselben Liste (Kette). Einfügen geschieht am Listenanfang, Suchen und Löschen laufen in der passenden Kette.',b:'Hier ist h(k) = k mod 4 – 5, 9 und 13 landen alle in Kette 1. Im schlechtesten Fall liegen alle n Schlüssel in einer Kette.',u:'Wenn die Zahl der Schlüssel nicht im Voraus bekannt ist.',t:['O(1)','O(1 + n/m)','O(n)'],tn:'Einfügen: immer O(1). Suchen: Länge der Kette; im Mittel n/m Einträge (Lastfaktor).',nojava:'Hashing mit Verkettung nutzt Records und Listen von Records. Dafür gibt es noch keine automatische Java-Übersetzung.'}),
I('Hashing: lineares Sondieren',`SONDIEREN-DEMO(T)
HASH-INSERT(T, 12)
HASH-INSERT(T, 7)
HASH-INSERT(T, 17)
print T
print "Suche 17:", HASH-SEARCH(T, 17)
print "Suche 4:", HASH-SEARCH(T, 4)

HASH-INSERT(T, k)
m = length(T)           // Tabellengröße
i = 0
repeat
    j = (k mod m + i) mod m
    if T[j] == NIL or T[j] == DELETED
        T[j] = k
        return j
    i = i + 1
until i == m
error "hash table overflow"

HASH-SEARCH(T, k)
m = length(T)
i = 0
repeat
    j = (k mod m + i) mod m
    if T[j] == k
        return j
    i = i + 1
until T[j] == NIL or i == m
return NIL`,{T:'[null,null,null,null,null]'},{w:'Alle Schlüssel liegen direkt in der Tabelle. Ist der berechnete Platz belegt, wird der nächste freie Platz probiert (i = 0, 1, 2 …).',b:'12, 7 und 17 haben alle den Hashwert 2: sie landen auf den Plätzen 2, 3 und 4. DELETED markiert gelöschte Plätze, damit die Suche nicht zu früh abbricht.',u:'Wenn wenig Speicher zur Verfügung steht und die Tabelle nicht zu voll wird.',t:['O(1)','O(1/(1−α))','O(m)'],tn:'α ist der Lastfaktor (Belegung). Ist die Tabelle fast voll, müssen bis zu m Plätze probiert werden.',ty:{T:'Integer[]'},v:{T:'table',k:'key',m:'tableSize'}}),
I('Min-Prioritätswarteschlange (INSERT, EXTRACT-MIN, DECREASE-KEY)',J2(`MIN-PQ-DEMO(A, n)
// Min-Prioritätswarteschlange als Min-Heap: das Kleinste steht immer vorn (Platz 0)
Q = []
Q.heap-size = 0
for i = 0 to n - 1
    MIN-HEAP-INSERT(Q, A[i])
print "Heap:", Q
print "EXTRACT-MIN:", HEAP-EXTRACT-MIN(Q)
HEAP-DECREASE-KEY(Q, 3, 1)
print "nach DECREASE-KEY(Q, 3, 1):", Q[0], Q[1], Q[2], Q[3]
return HEAP-EXTRACT-MIN(Q)`,`MIN-HEAP-INSERT(Q, key)
Q.heap-size = Q.heap-size + 1
Q[Q.heap-size - 1] = ∞
HEAP-DECREASE-KEY(Q, Q.heap-size - 1, key)`,`HEAP-DECREASE-KEY(Q, i, key)
if key > Q[i]
    error "Der neue Schlüssel ist größer als der alte"
Q[i] = key
while i > 0 and Q[PARENT(i)] > Q[i]
    exchange Q[i] with Q[PARENT(i)]
    i = PARENT(i)`,`HEAP-EXTRACT-MIN(Q)
if Q.heap-size < 1
    error "Heap ist leer"
min = Q[0]
Q[0] = Q[Q.heap-size - 1]
Q.heap-size = Q.heap-size - 1
MIN-HEAPIFY(Q, 0)
return min`,`MIN-HEAPIFY(Q, i)
l = 2*i + 1
r = 2*i + 2
smallest = i
if l < Q.heap-size and Q[l] < Q[smallest]
    smallest = l
if r < Q.heap-size and Q[r] < Q[smallest]
    smallest = r
if smallest != i
    exchange Q[i] with Q[smallest]
    MIN-HEAPIFY(Q, smallest)`,`PARENT(i)
return floor((i - 1) / 2)`),{A:'[8,5,9,3,7]',n:'5'},{w:'Eine Min-Prioritätswarteschlange als Min-Heap: Jeder Elternknoten ist kleiner oder gleich seinen Kindern, darum steht das Kleinste immer auf Platz 0. INSERT hängt hinten ∞ an und verkleinert es mit DECREASE-KEY; DECREASE-KEY lässt einen kleiner gewordenen Wert nach oben steigen; EXTRACT-MIN nimmt Platz 0 heraus und lässt das letzte Element mit MIN-HEAPIFY absinken.',b:'8, 5, 9, 3, 7 einfügen ergibt den Heap ⟨3, 5, 9, 8, 7⟩. EXTRACT-MIN liefert 3, danach DECREASE-KEY(Q, 3, 1): Die 8 auf Platz 3 wird zur 1 und steigt nach vorn. Das zweite EXTRACT-MIN liefert 1.',u:'Dijkstra und Prim (Knoten nach Schätzwert), Huffman (Bäume nach Häufigkeit), Terminplaner.',t:['O(1)','O(log n)','O(log n)'],tn:'Jede Operation bewegt ein Element höchstens einmal pro Ebene – ein Heap hat etwa lg n Ebenen.',v:{A:'values',n:'count',Q:'heap',key:'key',i:'index',l:'left',r:'right',smallest:'smallest',min:'minimum'},nojava:'Die Warteschlange benutzt die Feld-Eigenschaft Q.heap-size. Dafür gibt es noch keine automatische Java-Übersetzung.'}),
I('Union-Find (MAKE-SET, FIND-SET, UNION)',J2(`UNION-FIND-DEMO(n)
// Knoten 0 bis n - 1 (= A, B, C …); p[v] ist der Elternknoten von v im Mengen-Baum,
// die Wurzel (p[v] == v) ist der Vertreter der Menge
p = []
for v = 0 to n - 1
    MAKE-SET(p, v)
UNION(p, 4, 5)
UNION(p, 2, 4)
UNION(p, 3, 4)
UNION(p, 0, 1)
print "C und F verbunden?", FIND-SET(p, 2) == FIND-SET(p, 5)
print "A und D verbunden?", FIND-SET(p, 0) == FIND-SET(p, 3)
UNION(p, 1, 2)
print "A und D verbunden?", FIND-SET(p, 0) == FIND-SET(p, 3)
return p`,`MAKE-SET(p, v)
p[v] = v`,`FIND-SET(p, v)
while p[v] != v
    v = p[v]
return v`,`UNION(p, u, v)
a = FIND-SET(p, u)
b = FIND-SET(p, v)
if a != b
    p[b] = a`),{n:'6'},{w:'Verwaltet Mengen, die sich nicht überschneiden. Jede Menge ist ein Baum: p[v] ist der Elternknoten von v, die Wurzel (p[v] == v) ist der Vertreter. FIND-SET läuft bis zur Wurzel, UNION hängt eine Wurzel unter die andere.',b:'Die ersten Kanten von Kruskal (Vorlesung 9B, Knoten 0 bis 5 = A bis F): EF, CE, DE, AB verschmelzen die Mengen {C, D, E, F} und {A, B}. Erst nach UNION(B, C) sind A und D verbunden. Ergebnis p = ⟨0, 0, 3, 0, 2, 4⟩.',u:'Kruskal (Kreise erkennen), Zusammenhangskomponenten, Gruppen in sozialen Netzen.',t:['Θ(1)','O(n)','O(n)'],tn:'MAKE-SET ist Θ(1). FIND-SET folgt den Pfeilen bis zur Wurzel – höchstens so viele Schritte, wie der Baum hoch ist (schlimmstenfalls n). Mit Union by Rank und Pfadkompression fast Θ(1).',v:{n:'count',p:'parent',v:'node',u:'other',a:'rootA',b:'rootB'},ty:{p:'int[]'},sz:{p:'n'}})
]},
{id:'graph',name:'Graphalgorithmen',icon:'🕸️',desc:'Breitensuche, kürzeste Wege, Transitive Hülle, Spannbäume',items:[
I('Breitensuche (BFS, angepasst)',J2(`BFS(G, s, n)
// angepasst: G ist eine Adjazenzliste, G[u] = Array der Nachbarn von u
// (Mengenschreibweise und Symbole wie ∞, π, ∅ sind so nicht ausführbar)
for u = 0 to n-1
    farbe[u] = "WEISS"
    d[u] = -1
    pi[u] = NIL
farbe[s] = "GRAU"
d[s] = 0
pi[s] = NIL
Q.kopf = 0
Q.ende = 0
Q.size = n + 1
ENQUEUE(Q, s)
while Q.kopf != Q.ende
    u = DEQUEUE(Q)
    for v in G[u]
        if farbe[v] == "WEISS"
            farbe[v] = "GRAU"
            d[v] = d[u] + 1
            pi[v] = u
            ENQUEUE(Q, v)
    farbe[u] = "SCHWARZ"
return d`,SN.ENQ,SN.DEQ),{G:'[[1,2],[0,3],[0,3],[1,2]]',s:'0',n:'4'},{w:'Erkundet einen Graphen Ebene für Ebene: erst alle Nachbarn des Startknotens, dann deren Nachbarn usw. Eine Warteschlange merkt sich die entdeckten, noch nicht bearbeiteten Knoten. d[u] ist die Entfernung von s.',b:'Farben: WEISS = unentdeckt, GRAU = in der Warteschlange, SCHWARZ = fertig. Ergebnis hier: kürzeste Wege (Anzahl Kanten) von Knoten 0 aus.',u:'Kürzeste Wege in ungewichteten Graphen, Netzwerke, Labyrinthe.',t:['O(V + E)','O(V + E)','O(V + E)'],tn:'Jeder Knoten wird genau einmal aus der Warteschlange genommen und seine Nachbarliste einmal gelesen (V Knoten, E Kanten).',v:{G:'graph',s:'start',n:'nodeCount',Q:'queue',x:'value',u:'node',v:'neighbor'},ty:{Q:'Queue',farbe:'String[]',pi:'Integer[]',d:'int[]'},sz:{farbe:'n',d:'n',pi:'n'},cls:QUEUECLS}),
I('Ungerichteter Graph: Grad, Komponenten, Zyklus',J2(`GRAPH-INFO(G, n)
// G ist eine Adjazenzliste: G[u] = Array der Nachbarn von u (ungerichtet: jede Kante steht bei beiden Knoten)
grad = array(n)
summe = 0
for u = 0 to n - 1
    grad[u] = length(G[u])
    summe = summe + grad[u]
m = summe / 2
print "Grade:", grad
print "Gradsumme =", summe, "= 2 ·", m, "Kanten"
komp = array(n)
for u = 0 to n - 1
    komp[u] = 0
c = 0
for u = 0 to n - 1
    if komp[u] == 0
        c = c + 1
        MARKIERE(G, u, c, komp)
print "Komponente je Knoten:", komp
print "Zusammenhangskomponenten:", c
if c == 1
    print "zusammenhängend: ja"
else
    print "zusammenhängend: nein"
if m > n - c
    print "Zyklus: ja, denn", m, "Kanten >", n - c, "= n - c"
else
    print "Zyklus: nein (Wald mit n - c Kanten)"
return c`,`MARKIERE(G, u, c, komp)
komp[u] = c
for v in G[u]
    if komp[v] == 0
        MARKIERE(G, v, c, komp)`),{G:'[[2,4],[],[0,4],[4],[0,2,3,5,6],[4],[4]]',n:'7'},{w:'Liest einen ungerichteten Graphen aus: Grad jedes Knotens, Gradsumme (= 2 · Anzahl der Kanten), Zusammenhangskomponenten (MARKIERE färbt alles, was man von einem Knoten aus erreicht) und ob es einen Zyklus gibt (mehr als n − c Kanten).',b:'Graph aus dem Moodle-Testat Woche 3: Kanten {0,2}, {0,4}, {2,4}, {3,4}, {4,5}, {4,6}. Gradsumme 12 = 2 · 6, zwei Komponenten ({0, 2, 3, 4, 5, 6} und der isolierte Knoten 1), Zyklus 0 – 2 – 4 – 0.',u:'Testat-Fragen zu Grad, Zusammenhang und Zyklen; Vorbereitung für Breiten- und Tiefensuche.',t:['Θ(V + E)','Θ(V + E)','Θ(V + E)'],tn:'Jeder Knoten wird einmal markiert, jede Nachbarliste einmal gelesen (zusammen 2 · E Einträge).',v:{G:'graph',n:'nodeCount',grad:'degree',summe:'degreeSum',m:'edgeCount',komp:'component',c:'componentCount',u:'node',v:'neighbor'},ty:{grad:'int[]',komp:'int[]'},sz:{grad:'n',komp:'n'}}),
I('Tiefensuche (DFS)',J2(`DFS(G, n)
// G ist eine Adjazenzliste: G[u] = Array der Nachbarn (gerichtet: Nachfolger) von u
farbe = array(n)
pi = array(n)
d = array(n)
f = array(n)
for u = 0 to n - 1
    farbe[u] = "WEISS"
    pi[u] = NIL
zeit = array(1)
zeit[0] = 0
for u = 0 to n - 1
    if farbe[u] == "WEISS"
        DFS-VISIT(G, u, farbe, pi, d, f, zeit)
print "d =", d
print "f =", f
return f`,`DFS-VISIT(G, u, farbe, pi, d, f, zeit)
zeit[0] = zeit[0] + 1
d[u] = zeit[0]
farbe[u] = "GRAU"
for v in G[u]
    if farbe[v] == "WEISS"
        pi[v] = u
        DFS-VISIT(G, v, farbe, pi, d, f, zeit)
farbe[u] = "SCHWARZ"
zeit[0] = zeit[0] + 1
f[u] = zeit[0]`),{G:'[[1,3],[2],[0],[2],[3,5],[4]]',n:'6'},{w:'Geht von jedem noch weißen Knoten aus so tief wie möglich (DFS-VISIT ruft sich selbst auf) und kehrt erst um, wenn alle Nachbarn erledigt sind. d[u] ist die Entdeckungszeit (u wird grau), f[u] die Abschlusszeit (u wird schwarz).',b:'Graph aus Übungszettel 3, Aufgabe 8 (gerichtet): d = [1, 2, 3, 6, 9, 10], f = [8, 5, 4, 7, 12, 11]. Das Feld zeit mit einem Platz ersetzt die globale Uhr der Folien.',u:'Zyklen finden (Rückwärtskante), topologisch sortieren, Labyrinthe erkunden.',t:['Θ(V + E)','Θ(V + E)','Θ(V + E)'],tn:'DFS-VISIT wird für jeden Knoten genau einmal aufgerufen; dabei wird jede Nachbarliste einmal gelesen.',v:{G:'graph',n:'nodeCount',farbe:'color',pi:'parent',d:'discovered',f:'finished',zeit:'time',u:'node',v:'neighbor'},ty:{farbe:'String[]',pi:'Integer[]',d:'int[]',f:'int[]',zeit:'int[]'},sz:{farbe:'n',pi:'n',d:'n',f:'n',zeit:'1'}}),
I('Floyd-Warshall (kürzeste Wege)',`FLOYD-WARSHALL(W, P, n)
D = W
for i = 0 to n - 1
    for j = 0 to n - 1
        if i != j and W[i][j] < 99
            P[i][j] = i
        else
            P[i][j] = NIL
for k = 0 to n - 1
    for i = 0 to n - 1
        for j = 0 to n - 1
            if D[i][k] + D[k][j] < D[i][j]
                D[i][j] = D[i][k] + D[k][j]
                P[i][j] = P[k][j]
return D`,{W:'[[0,3,99,7],[8,0,2,99],[5,99,0,1],[2,99,99,0]]',P:'[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]',n:'4'},{w:'Berechnet die kürzesten Wege zwischen allen Knotenpaaren. Die äußere Schleife k erlaubt nach und nach Knoten 0…k als Zwischenknoten. W ist die Gewichtsmatrix (99 steht für ∞ = keine Kante), D die Entfernungen, P[i][j] der vorletzte Knoten auf dem kürzesten Weg von i nach j.',b:'Der Graph der Lehrveranstaltung wird hier mit vier Knoten gezeigt: Nach dem Lauf steht D (= W) mit den kürzesten Entfernungen im Ergebnis, die Vorgängermatrix P unter „Parameter nach Ausführung“.',u:'Alle Entfernungen in Straßen- oder Netzwerkgraphen, wenn man viele Anfragen hat.',t:['Θ(n³)','Θ(n³)','Θ(n³)'],tn:'Drei verschachtelte Schleifen über 0 … n−1: n³ Durchläufe mit je O(1) Aufwand.',v:{W:'weights',P:'predecessor',n:'nodeCount',D:'distance',i:'from',j:'to',k:'viaNode'}}),
I('Floyd-Warshall: Pfad ausgeben (PRINT-PATH)',`PRINT-PATH(P, i, j)
if i == j
    print i
else
    PRINT-PATH(P, i, P[i][j])
    print j`,{P:'[[0,0,1,2],[3,1,1,2],[3,0,2,2],[3,0,1,3]]',i:'1',j:'3'},{w:'Liest aus der Vorgängermatrix P den kürzesten Weg von i nach j ab: Rückwärts vom Ziel zum Start, dann in richtiger Reihenfolge ausgeben.',b:'Mit der P-Matrix aus FLOYD-WARSHALL gibt der Aufruf PRINT-PATH(P, 1, 3) den Weg 1, 2, 3 aus (Länge 3).',u:'Nach FLOYD-WARSHALL, um den Weg selbst zu sehen und nicht nur seine Länge.',t:['O(n)','O(n)','O(n)'],tn:'Ein kürzester Weg hat höchstens n−1 Kanten; jeder Aufruf druckt einen Knoten.',v:{P:'predecessor',i:'from',j:'to'}}),
I('Transitive Hülle (TRANSITIVE-CLOSURE)',`TRANSITIVE-CLOSURE(adj, n)
for i = 0 to n - 1
    for j = 0 to n - 1
        if i == j or adj[i][j] == 1
            t[i][j] = 1
        else
            t[i][j] = 0
for k = 0 to n - 1
    for i = 0 to n - 1
        for j = 0 to n - 1
            if t[i][k] == 1 and t[k][j] == 1
                t[i][j] = 1
return t`,{adj:'[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,0],[0,0,0,0,0]]',n:'5'},{w:'Bestimmt für jedes Knotenpaar (i, j), ob es überhaupt einen Pfad von i nach j gibt. Dasselbe Verfahren wie Floyd-Warshall, nur mit Wahrheitswerten (1/0) statt Gewichten: ODER und UND statt Minimum und Summe.',b:'Kante 0→1, 1→2, 2→3: Danach ist t[0][3] = 1 (Pfad über 1 und 2), aber t[3][0] = 0. Knoten 4 ist von nirgends erreichbar.',u:'Erreichbarkeit in Netzen, Abhängigkeiten, Zugriffsrechte.',t:['Θ(n³)','Θ(n³)','Θ(n³)'],tn:'Drei verschachtelte Schleifen über 0 … n−1.',v:{adj:'adjacency',n:'nodeCount',t:'reachable',k:'viaNode',i:'from',j:'to'}}),
I('Dijkstra (kürzeste Wege von einem Start)',J2(`DIJKSTRA(W, n, s)
// angepasst: W ist eine Gewichtsmatrix (0 = keine Kante), Knoten 0 bis 4 = A bis E;
// statt einer Prioritätswarteschlange wird das Minimum im Feld gesucht
for v = 0 to n - 1
    d[v] = ∞
    pi[v] = NIL
    fertig[v] = false
d[s] = 0
for runde = 1 to n
    u = -1
    for v = 0 to n - 1
        if not fertig[v] and (u == -1 or d[v] < d[u])
            u = v
    fertig[u] = true
    for v = 0 to n - 1
        if W[u][v] > 0
            RELAX(u, v, W, d, pi)
return d`,`RELAX(u, v, W, d, pi)
if d[v] > d[u] + W[u][v]
    d[v] = d[u] + W[u][v]
    pi[v] = u`),{W:'[[0,10,0,5,0],[0,0,1,2,0],[0,0,0,0,4],[0,3,9,0,2],[7,0,6,0,0]]',n:'5',s:'0'},{w:'Findet die kürzesten Wege von einem Startknoten s zu allen anderen Knoten, wenn die Kanten Längen (Gewichte) haben. In jeder Runde wird der noch nicht fertige Knoten mit dem kleinsten Schätzwert d festgelegt; danach werden seine Kanten „entspannt“ (RELAX): Ist der Weg über u kürzer, wird d[v] verbessert.',b:'Graph der Vorlesung 9A (Knoten 0 bis 4 = A bis E): Ergebnis d = ⟨0, 8, 9, 5, 7⟩, also A: 0, B: 8, C: 9, D: 5, E: 7. Die Vorgänger stehen in pi. Die Folie benutzt eine Prioritätswarteschlange (EXTRACT-MIN, DECREASE-KEY); hier wird das Minimum einfacher im Feld gesucht.',u:'Navigationsgeräte, Routenplaner, Netzwerk-Routing – überall, wo Wege Längen oder Kosten haben (keine negativen Gewichte).',t:['O(V²)','O(V²)','O(V²)'],tn:'Diese Fassung sucht das Minimum in jeder der V Runden in einem Feld der Länge V: V · V Schritte. Mit einem Heap (wie auf der Folie) sind es O((V + E) lg V).',v:{W:'weights',n:'nodeCount',s:'start',d:'distance',pi:'predecessor',fertig:'done',u:'node',v:'neighbor',runde:'round'},ty:{d:'double[]',pi:'Integer[]',fertig:'boolean[]'},sz:{d:'n',pi:'n',fertig:'n'}}),
I('Prim (minimaler Spannbaum)',`MST-PRIM(W, n, r)
// angepasst: W ist eine symmetrische Gewichtsmatrix (0 = keine Kante), Knoten 0 bis 5 = A bis F;
// statt einer Prioritätswarteschlange wird das Minimum im Feld gesucht
for u = 0 to n - 1
    key[u] = ∞
    pi[u] = NIL
    imBaum[u] = false
key[r] = 0
for runde = 1 to n
    u = -1
    for v = 0 to n - 1
        if not imBaum[v] and (u == -1 or key[v] < key[u])
            u = v
    imBaum[u] = true
    for v = 0 to n - 1
        if W[u][v] > 0 and not imBaum[v] and W[u][v] < key[v]
            pi[v] = u
            key[v] = W[u][v]
return pi`,{W:'[[0,4,0,6,0,0],[4,0,5,7,8,0],[0,5,0,0,2,9],[6,7,0,0,3,0],[0,8,2,3,0,1],[0,0,9,0,1,0]]',n:'6',r:'0'},{w:'Baut einen minimalen Spannbaum: Alle Knoten werden mit möglichst geringem Gesamtgewicht verbunden. Der Baum wächst vom Startknoten r aus; in jeder Runde kommt der Knoten mit der leichtesten Kante zum Baum (key) dazu.',b:'Graph der Vorlesung 9B (Knoten 0 bis 5 = A bis F): pi = ⟨NIL, 0, 1, 4, 2, 4⟩, also die Kanten AB (4), BC (5), CE (2), EF (1), DE (3) mit Gesamtgewicht 15. Die Folie benutzt eine Prioritätswarteschlange; hier wird das Minimum einfacher im Feld gesucht.',u:'Günstigste Netze planen: Kabel, Leitungen, Straßen zwischen Orten.',t:['O(V²)','O(V²)','O(V²)'],tn:'V Runden, in jeder wird das Minimum in einem Feld der Länge V gesucht und eine Zeile von W gelesen: V · V. Mit einem Heap (Folie): O((V + E) lg V).',v:{W:'weights',n:'nodeCount',r:'root',key:'key',pi:'parent',imBaum:'inTree',u:'node',v:'neighbor',runde:'round'},ty:{key:'double[]',pi:'Integer[]',imBaum:'boolean[]'},sz:{key:'n',pi:'n',imBaum:'n'}}),
I('Kruskal (minimaler Spannbaum)',J2(`MST-KRUSKAL(E, m, n)
// angepasst: E[i] = [u, v, w] ist eine Kante, Knoten 0 bis 5 = A bis F;
// komp[v] ist die Nummer der Komponente („Insel“) von v
A = []
for v = 0 to n - 1
    komp[v] = v
SORT-EDGES(E, m)
for i = 0 to m - 1
    u = E[i][0]
    v = E[i][1]
    if komp[u] != komp[v]
        A[length(A)] = E[i]
        UNION(komp, n, komp[u], komp[v])
return A`,`SORT-EDGES(E, m)
for j = 1 to m - 1
    key = E[j]
    i = j - 1
    while i >= 0 and E[i][2] > key[2]
        E[i + 1] = E[i]
        i = i - 1
    E[i + 1] = key`,`UNION(komp, n, a, b)
for x = 0 to n - 1
    if komp[x] == b
        komp[x] = a`),{E:'[[0,1,4],[0,3,6],[1,2,5],[1,3,7],[1,4,8],[2,4,2],[2,5,9],[3,4,3],[4,5,1]]',m:'9',n:'6'},{w:'Baut einen minimalen Spannbaum, indem die Kanten der Größe nach (leichteste zuerst) geprüft werden. Eine Kante wird genommen, wenn sie zwei verschiedene Komponenten verbindet – also keinen Kreis schließt.',b:'Graph der Vorlesung 9B (Knoten 0 bis 5 = A bis F): Aufgenommen werden EF (1), CE (2), DE (3), AB (4), BC (5) – Gewicht 15, derselbe Baum wie bei Prim. MAKE-SET, FIND-SET und UNION sind hier mit einem einfachen Feld komp ausgeschrieben (FIND-SET(v) = komp[v]), das Sortieren mit Insertion Sort.',u:'Günstigste Netze planen, besonders bei Graphen mit wenigen Kanten.',t:['O(E lg E)','O(E lg E)','O(E²)'],tn:'Laut Vorlesung O(E lg E), bestimmt durch das Sortieren. Diese einfache Fassung sortiert mit Insertion Sort (bis E²) und vereinigt in O(V) – das ändert das Ergebnis nicht, nur die Geschwindigkeit.',v:{E:'edges',m:'edgeCount',n:'nodeCount',A:'tree',komp:'component',u:'from',v:'to',key:'edge',a:'keep',b:'merge'},nojava:'Die Kanten sind Felder in einem Feld (E[i] = [u, v, w]), die als Ganzes verschoben werden. Dafür gibt es noch keine automatische Java-Übersetzung.'}),
I('INITIALIZE-SINGLE-SOURCE (Dijkstra vorbereiten)',`INITIALIZE-SINGLE-SOURCE(n, s)
// angepasst: d und pi sind Felder, Knoten 0 bis n - 1 (= A, B, C …)
for v = 0 to n - 1
    d[v] = ∞
    pi[v] = NIL
d[s] = 0
print "pi =", pi
return d`,{n:'5',s:'0'},{w:'Der Startschritt von Dijkstra: Jeder Knoten bekommt den Schätzwert ∞ („noch kein Weg bekannt“) und keinen Vorgänger (NIL). Nur der Startknoten s bekommt d = 0.',b:'Fünf Knoten (0 bis 4 = A bis E), Start A: Ergebnis d = ⟨0, ∞, ∞, ∞, ∞⟩, alle pi = NIL. Danach kann Dijkstra mit RELAX die Schätzwerte verbessern.',u:'Vor jedem Kürzeste-Wege-Verfahren mit einem Startknoten (Dijkstra, Bellman-Ford).',t:['Θ(V)','Θ(V)','Θ(V)'],tn:'Eine Schleife über alle V Knoten, in jedem Durchlauf zwei Zuweisungen.',v:{n:'nodeCount',s:'start',d:'distance',pi:'predecessor',v:'node'},ty:{d:'double[]',pi:'Integer[]'},sz:{d:'n',pi:'n'}}),
I('RELAX (Kante entspannen)',J2(`RELAX-DEMO()
// Vorlesung 9A, Knoten 0 bis 4 = A bis E. A ist schon festgelegt (d[B] = 10, d[D] = 5).
// Jetzt wird D festgelegt, und seine Kanten D→B (3), D→C (9), D→E (2) werden entspannt.
d = [0, 10, ∞, 5, ∞]
pi = [NIL, 0, NIL, 0, NIL]
RELAX(3, 1, 3, d, pi)
RELAX(3, 2, 9, d, pi)
RELAX(3, 4, 2, d, pi)
print "pi =", pi
return d`,`RELAX(u, v, w, d, pi)
// w ist das Gewicht der Kante u → v
if d[v] > d[u] + w
    d[v] = d[u] + w
    pi[v] = u`),{},{w:'RELAX prüft für eine Kante u → v mit Gewicht w, ob der Weg über u kürzer ist als der bisher beste Weg zu v. Wenn ja, wird d[v] verbessert und pi[v] = u gemerkt.',b:'Situation aus Vorlesung 9A, nachdem A festgelegt ist (d[B] = 10, d[D] = 5): D wird festgelegt und seine drei Kanten werden entspannt. Ergebnis d = ⟨0, 8, 14, 5, 7⟩ – B wird von 10 auf 8 verbessert, C und E bekommen zum ersten Mal einen Wert.',u:'Baustein von Dijkstra und Bellman-Ford: Jede Kante wird damit „entspannt“.',t:['Θ(1)','Θ(1)','Θ(1)'],tn:'Ein Vergleich und höchstens zwei Zuweisungen.',v:{d:'distance',pi:'predecessor',u:'from',v:'to',w:'weight'},ty:{d:'double[]',pi:'Integer[]'}}),
I('Dijkstra ohne DECREASE-KEY (wie in Java)',J2(`DIJKSTRA-LAZY(W, n, s)
// angepasst wie „Dijkstra in Java“ (Vorlesung 9A): Die Warteschlange kennt kein DECREASE-KEY.
// Statt einen Schlüssel zu verkleinern, kommt ein neuer Eintrag (v, d) in Q;
// veraltete Einträge werden beim Herausnehmen übersprungen. Knoten 0 bis 4 = A bis E.
for v = 0 to n - 1
    d[v] = ∞
d[s] = 0
Q = []
Q[0] = ENTRY(s, 0)
while length(Q) > 0
    e = EXTRACT-MIN(Q)
    u = e.v
    if e.d > d[u]
        print "veraltet, überspringen:", u, e.d
    else
        for v = 0 to n - 1
            if W[u][v] > 0 and d[u] + W[u][v] < d[v]
                d[v] = d[u] + W[u][v]
                Q[length(Q)] = ENTRY(v, d[v])
return d`,`ENTRY(v, d)
e.v = v
e.d = d
return e`,`EXTRACT-MIN(Q)
m = 0
for i = 1 to length(Q) - 1
    if Q[i].d < Q[m].d
        m = i
x = Q[m]
removeat(Q, m)
return x`),{W:'[[0,10,0,5,0],[0,0,1,2,0],[0,0,0,0,4],[0,3,9,0,2],[7,0,6,0,0]]',n:'5',s:'0'},{w:'Dijkstra mit einer Warteschlange, die kein DECREASE-KEY kennt (wie PriorityQueue in Java): Wird ein Schätzwert besser, kommt ein neuer Eintrag (v, d) in die Warteschlange. Veraltete Einträge (e.d > d[u]) werden beim Herausnehmen übersprungen.',b:'Graph der Vorlesung 9A (Knoten 0 bis 4 = A bis E): Ergebnis d = ⟨0, 8, 9, 5, 7⟩ wie beim normalen Dijkstra. Die drei Einträge B:10, C:13 und C:14 sind veraltet und werden übersprungen (Ausgabe „veraltet“). Hier sucht EXTRACT-MIN das Minimum einfach im Feld; in Java übernimmt das der Heap der PriorityQueue.',u:'Wenn die Programmiersprache nur eine einfache Prioritätswarteschlange hat (Java, Python heapq).',t:['O(E²)','O(E²)','O(E²)'],tn:'Bis zu E + 1 Einträge; diese Fassung sucht das Minimum jedes Mal im Feld. Mit einem Heap (PriorityQueue) sind es O((V + E) lg V).',v:{W:'weights',n:'nodeCount',s:'start',d:'distance',Q:'queue',e:'entry',u:'node',v:'neighbor'},nojava:'Dieses Beispiel arbeitet mit Einträgen als Records. Dafür gibt es noch keine automatische Java-Übersetzung – die Folie „Dijkstra in Java“ zeigt den Java-Code.'})
]},
{id:'rec',name:'Rekursive Algorithmen',icon:'🔁',desc:'Funktionen, die sich selbst aufrufen',items:[
I('Fakultät (Rekursion)',`FAK(n)
if n <= 1
    return 1
return n * FAK(n - 1)`,{n:'5'},{w:'n! = n · (n−1) · … · 1. FAK(5) ruft FAK(4) auf, das FAK(3) usw. bis zum Basisfall n ≤ 1.',b:'Jede Rekursion braucht einen Basisfall, sonst gibt es einen Rekursionsfehler. Der Aufrufstapel wächst bis zur Tiefe n.',u:'Als einfachstes Beispiel für Rekursion.',t:['O(n)','O(n)','O(n)'],tn:'Es gibt genau n Aufrufe, jeder macht nur eine Multiplikation.',v:{n:'n'}}),
I('Permutationen erzeugen',`PERMUTE(A, k, n)
if k == n-1
    print A
else
    for i = k to n-1
        exchange A[k] with A[i]
        PERMUTE(A, k+1, n)
        exchange A[k] with A[i]`,{A:'[1,2,3]',k:'0',n:'3'},{w:'Legt Stelle k fest (jedes Element kommt einmal dorthin) und permutiert den Rest rekursiv. Das zweite exchange stellt das Feld für den nächsten Durchlauf wieder her („Backtracking“).',b:'Für n = 3 entstehen 3! = 6 Ausgaben, für n = 10 schon 3,6 Millionen.',u:'Erschöpfende Suche, wenn alle Anordnungen geprüft werden müssen.',t:['O(n!)','O(n!)','O(n!)'],tn:'Es gibt n! Permutationen, jede wird genau einmal ausgegeben.',v:{A:'array',k:'position',n:'length'}}),
I('Brute Force: Teilmengen, Reihenfolgen und Zeit',`BRUTE-FORCE(n, k)
// n = Anzahl der Elemente, k = geprüfte Kandidaten pro Sekunde
teilmengen = 1
for i = 1 to n
    teilmengen = teilmengen * 2
reihenfolgen = 1
for i = n downto 1
    reihenfolgen = reihenfolgen * i
print "Teilmengen: 2^n =", teilmengen
print "Zeit:", teilmengen, "/", k, "=", teilmengen / k, "s ≈", round(teilmengen / k), "s"
print "Reihenfolgen: n! =", reihenfolgen
print "Zeit:", reihenfolgen, "/", k, "=", reihenfolgen / k, "s ≈", round(reihenfolgen / k), "s"
return round(reihenfolgen / k)`,{n:'8',k:'10000'},{w:'Zählt, wie viele Kandidaten eine erschöpfende Suche prüfen muss: 2ⁿ Teilmengen (jedes Element drin oder nicht) und n! = n · (n − 1) · … · 1 Reihenfolgen. Zeit = Anzahl ÷ Kandidaten pro Sekunde, danach runden.',b:'Moodle-Testat Woche 3: 8 Elemente, 10 000 Kandidaten pro Sekunde → 256 Teilmengen (≈ 0 s) und 40 320 Reihenfolgen (4,032 s ≈ 4 s).',u:'Abschätzen, ob Ausprobieren noch machbar ist (Rucksack, Rundreise, Zahlenschloss).',t:['Θ(n)','Θ(n)','Θ(n)'],tn:'Zum Zählen reichen zwei Schleifen mit je n Durchläufen. Das echte Durchprobieren wäre Θ(2ⁿ) bzw. Θ(n!).',v:{n:'n',k:'perSecond',teilmengen:'subsets',reihenfolgen:'orders',i:'i'}}),
I('Stabzerlegung CUT-ROD (naiv)',`CUT-ROD(p, n)
if n == 0
    return 0
q = -∞
for i = 1 to n
    q = max(q, p[i] + CUT-ROD(p, n - i))
return q`,{p:'[0,1,5,8,9,10,17,17,20,24,30]',n:'8'},{w:'Wie teuer lässt sich ein Stab der Länge n zerlegen? Probiert jede Länge i für das erste Stück und löst den Rest rekursiv.',b:'Dieselben Teilprobleme werden unzählige Male neu berechnet: T(n) = 2ⁿ Aufrufe. Memoisation und Bottom-up (siehe Dynamische Programmierung) beheben das.',u:'Als abschreckendes Beispiel für exponentielle Rekursion.',t:['O(2ⁿ)','O(2ⁿ)','O(2ⁿ)'],tn:'T(0) = 1, T(n) = 1 + T(0) + … + T(n−1) = 2ⁿ.',v:{p:'prices',n:'length',q:'best'}})
]},
{id:'dp',name:'Dynamische Programmierung',icon:'🧮',desc:'Memoisation, Tabellen, Optimierung',items:[
I('Fibonacci mit Memoisation',`FIB-MEMO(n, F)
if F[n] >= 0
    return F[n]
if n <= 1
    F[n] = n
else
    F[n] = FIB-MEMO(n - 1, F)
            + FIB-MEMO(n - 2, F)
return F[n]`,{n:'5',F:'[-1,-1,-1,-1,-1,-1]'},{w:'Rekursive Fibonacci-Berechnung, die jedes Ergebnis in der Tabelle F merkt. F[n] = −1 bedeutet „noch nicht berechnet“.',b:'Für n = 5 sind es nur 9 Aufrufe statt 15, allgemein 2n−1 statt exponentiell viele.',u:'Wenn eine Rekursion dieselben Teilprobleme mehrfach löst.',t:['O(n)','O(n)','O(n)'],tn:'Jeder Tabelleneintrag wird nur einmal berechnet, danach trifft Zeile 1 den gemerkten Wert.',v:{F:'memo'}}),
I('Fibonacci bottom-up',`FIB-BOTTOM-UP(n)
F[0] = 0
F[1] = 1
for i = 2 to n
    F[i] = F[i - 1] + F[i - 2]
return F[n]`,{n:'5'},{w:'Füllt die Tabelle von unten nach oben: F[0], F[1], F[2] … Jeder Eintrag braucht seine beiden Vorgänger, die schon da sind.',b:'Keine Rekursion und kein Prüfen auf „nicht berechnet“; Zeit und Speicher Θ(n).',u:'Wenn die Reihenfolge der Teilprobleme klar ist.',t:['O(n)','O(n)','O(n)'],tn:'Die Schleife läuft n−1-mal.',v:{F:'table',i:'i'},sz:{F:'n + 1'}}),
I('Stabzerlegung mit Memoisation',`MEMOIZED-CUT-ROD(p, n)
for i = 0 to n
    r[i] = -∞
return MEMOIZED-CUT-ROD-AUX(p, n, r)

MEMOIZED-CUT-ROD-AUX(p, n, r)
if r[n] >= 0
    return r[n]
if n == 0
    q = 0
else
    q = -∞
    for i = 1 to n
        q = max(q, p[i] + MEMOIZED-CUT-ROD-AUX(p, n - i, r))
r[n] = q
return r[n]`,{p:'[0,1,5,8,9,10,17,17,20,24,30]',n:'8'},{w:'Die Rekursion von CUT-ROD plus eine Tabelle r: Bereits berechnete Ergebnisse werden gemerkt und sofort zurückgegeben.',b:'Zeile 1–2 beenden den Aufruf bei einem gemerkten Wert, Zeile 9 speichert das Ergebnis vor dem Zurückgeben.',u:'Top-down-Variante der dynamischen Programmierung.',t:['O(n²)','O(n²)','O(n²)'],tn:'Es gibt n+1 verschiedene Teilprobleme; jedes macht eine Schleife mit bis zu n Durchläufen.',v:{p:'prices',n:'length',r:'revenue',q:'best'},sz:{r:'n + 1'}}),
I('Stabzerlegung bottom-up',`BOTTOM-UP-CUT-ROD(p, n)
r[0] = 0
for j = 1 to n
    q = -∞
    for i = 1 to j
        q = max(q, p[i] + r[j - i])
    r[j] = q
return r[n]`,{p:'[0,1,5,8,9,10,17,17,20,24,30]',n:'8'},{w:'Berechnet die besten Erlöse für Länge 1, 2, 3 … nacheinander; r[j−i] steht schon in der Tabelle.',b:'Zwei Schleifen mit zusammen 1 + 2 + … + n = n(n+1)/2 Durchläufen.',u:'Wenn alle kleineren Teilprobleme ohnehin gebraucht werden.',t:['O(n²)','O(n²)','O(n²)'],tn:'Die innere Schleife läuft für j = 1, 2, …, n genau j-mal.',v:{p:'prices',n:'rodLength',r:'revenue',q:'best',j:'length'},sz:{r:'n + 1'}}),
I('Stabzerlegung: Lösung ausgeben',`PRINT-CUT-ROD-SOLUTION(s, n)
while n > 0
    print s[n]
    n = n - s[n]`,{s:'[0,1,2,3,2,2,6,1,2]',n:'8'},{w:'Die Tabelle s merkt für jede Länge das erste Stück des besten Schnitts. Rückwärts durchlaufen ergibt die Zerlegung.',b:'Bei n = 8 steht s[8] = 2, es bleibt der Rest 6; s[6] = 6, es bleibt 0 – fertig. Ausgabe: 2 und 6.',u:'Wenn nicht nur der beste Wert, sondern auch die Lösung gesucht ist.',t:['O(n)','O(n)','O(n)'],tn:'In jedem Durchlauf wird n um mindestens 1 kleiner.',v:{s:'firstCut',n:'length'}}),
I('Münzwechsel (COIN-CHANGE)',`COIN-CHANGE(M, k, b)
z[0] = 0
for x = 1 to b
    z[x] = ∞            // Max setzen (∞ nur im Pseudocode)
    for j = 0 to k - 1
        if M[j] <= x and z[x - M[j]] + 1 < z[x]
            z[x] = z[x - M[j]] + 1
            c[x] = M[j]
return z[b]`,{M:'[1,5,10]',k:'3',b:'12'},{w:'Berechnet für jeden Betrag x von 0 bis b die kleinste Anzahl an Münzen z[x] und merkt in c[x] die zuletzt benutzte Münze.',b:'Für 12 Cent mit den Münzen 1, 5, 10 ist das Ergebnis 3 (10 + 1 + 1).',u:'Kleinste Anzahl Münzen oder Wechselgeld-Probleme.',t:['O(k·b)','O(k·b)','O(k·b)'],tn:'Zwei verschachtelte Schleifen: b Beträge × k Münzen. Speicher Θ(b).',v:{M:'coins',k:'coinCount',b:'amount',z:'minCoins',c:'lastCoin',x:'value',j:'coinIndex'},sz:{z:'b + 1',c:'b + 1'}}),
I('Rucksack (KNAPSACK)',`KNAPSACK(g, v, n, W)
for w = 0 to W
    K[0][w] = 0
for i = 1 to n
    for w = 0 to W
        K[i][w] = K[i - 1][w]
        if g[i - 1] <= w
            K[i][w] = max(K[i][w], v[i - 1] + K[i - 1][w - g[i - 1]])
return K[n][W]`,{g:'[2,3,4]',v:'[3,4,5]',n:'3',W:'5'},{w:'Zweidimensionale Tabelle K[i][w]: bester Wert mit den ersten i Gegenständen und Kapazität w. Jeder Gegenstand wird weggelassen oder mitgenommen.',b:'Gewichte 2, 3, 4 mit Werten 3, 4, 5 und Kapazität 5: Gegenstand a und b zusammen ergeben den Wert 7.',u:'Auswahlprobleme mit begrenzter Kapazität (Budget, Gewicht, Zeit).',t:['O(n·W)','O(n·W)','O(n·W)'],tn:'n·W Tabellenzellen, jede in O(1).',v:{g:'weights',v:'values',n:'itemCount',W:'capacity',K:'table',w:'weight'},sz:{K:['n + 1','W + 1']}}),
I('Rucksack: Gegenstände finden',`KNAPSACK-ITEMS(K, g, n, W)
w = W
for i = n downto 1
    if K[i][w] != K[i - 1][w]
        print i - 1
        w = w - g[i - 1]`,{K:'[[0,0,0,0,0,0],[0,0,3,3,3,3],[0,0,3,4,4,7],[0,0,3,4,5,7]]',g:'[2,3,4]',n:'3',W:'5'},{w:'Läuft die fertige Tabelle rückwärts durch: Ändert sich der Wert gegenüber der Zeile darüber, ist der Gegenstand im Rucksack.',b:'Hier werden die Gegenstände 1 und 0 (b und a) ausgegeben – zusammen Gewicht 5 und Wert 7.',u:'Nach KNAPSACK, um die Lösung zu rekonstruieren.',t:['O(n)','O(n)','O(n)'],tn:'Genau eine Zeile der Tabelle pro Schleifendurchlauf.',v:{K:'table',g:'weights',n:'itemCount',W:'capacity',w:'remainingCapacity'}}),
I('Binomialkoeffizient (Pascal)',`BINOMIAL(n, k)
for i = 0 to n
    for j = 0 to min(i, k)
        if j == 0 or j == i
            C[i][j] = 1
        else
            C[i][j] = C[i - 1][j - 1] + C[i - 1][j]
return C[n][k]`,{n:'6',k:'3'},{w:'Berechnet „n über k“ Zeile für Zeile mit dem Pascalschen Dreieck: C(i, j) = C(i−1, j−1) + C(i−1, j), am Rand ist der Wert 1.',b:'C(6, 3) = 20. Die naive Rekursion macht dafür 39 Aufrufe, die Tabelle nur 22 Felder (nur die Felder mit j ≤ min(i, k)).',u:'Anzahl von Auswahlmöglichkeiten; zeigt, dass Memoisation und Bottom-up auch bei einer zweiparametrigen Rekursion helfen.',t:['O(n²)','O(n²)','O(n²)'],tn:'Die Tabelle hat höchstens (n+1)·(k+1) ≤ (n+1)² Felder (genauer n·k), jedes wird in O(1) aus zwei Nachbarn berechnet.',v:{n:'total',k:'chosen',C:'table',i:'row',j:'column'}}),
I('Rucksack erschöpfend (KNAPSACK-EXHAUSTIVE)',J2(`KNAPSACK-EXHAUSTIVE(g, v, n, W)
best = array(1)
best[0] = 0
KNAPSACK-AUX(g, v, n, W, 0, 0, 0, best)
return best[0]`,`KNAPSACK-AUX(g, v, n, W, i, weight, value, best)
if i == n
    if weight <= W
        best[0] = max(best[0], value)
    return
KNAPSACK-AUX(g, v, n, W, i + 1, weight, value, best)
KNAPSACK-AUX(g, v, n, W, i + 1, weight + g[i], value + v[i], best)`),{g:'[2,3,4]',v:'[3,4,5]',n:'3',W:'5'},{w:'Probiert für jeden Gegenstand beide Möglichkeiten aus (ohne / mit) – also alle 2ⁿ Auswahlen – und merkt sich den besten gültigen Wert. Das ist die langsame Ausgangslösung vor der Tabelle.',b:'Bei 3 Gegenständen gibt es 8 Auswahlen und 15 Aufrufe. Beste gültige Auswahl: Gegenstand 0 und 1 (Gewicht 5, Wert 7). Das Feld best[0] vertritt die globale Variable best der Folien.',u:'Als Vergleich, warum das Rucksackproblem eine Tabelle braucht.',t:['O(2ⁿ)','O(2ⁿ)','O(2ⁿ)'],tn:'Jeder Gegenstand verdoppelt die Zahl der Aufrufe: 2ⁿ⁺¹ − 1 Aufrufe.',v:{g:'weights',v:'values',n:'itemCount',W:'capacity',i:'item',weight:'currentWeight',value:'currentValue',best:'bestValue'}}),
I('Matrixkette: MATRIX-CHAIN-ORDER',`MATRIX-CHAIN-ORDER(p, n, m, s)
for i = 0 to n - 1
    m[i][i] = 0
for len = 2 to n
    for i = 0 to n - len
        j = i + len - 1
        m[i][j] = ∞
        for k = i to j - 1
            q = m[i][k] + m[k + 1][j] + p[i] * p[k + 1] * p[j + 1]
            if q < m[i][j]
                m[i][j] = q
                s[i][j] = k
return m[0][n - 1]`,{p:'[30,35,15,5,10,20,25]',n:'6',m:'[[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]]',s:'[[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]]'},{w:'Findet die billigste Klammerung für das Produkt A0·A1·…·A(n−1). Die Matrix Ai hat p[i] Zeilen und p[i+1] Spalten. m[i][j] sind die minimalen Kosten für die Teilkette Ai…Aj, s[i][j] die beste Schnittstelle k.',b:'Für die Kette der Lehrveranstaltung (p = 30, 35, 15, 5, 10, 20, 25) ist das Minimum 15 125 Multiplikationen. Nach dem Lauf stehen m und s unter „Parameter nach Ausführung“ – die Tabellen m und s werden hier als leere Eingabe-Matrizen übergeben.',u:'Reihenfolge von Matrixprodukten optimieren (Grafik, Maschinelles Lernen, Datenbanken).',t:['Θ(n³)','Θ(n³)','Θ(n³)'],tn:'Drei verschachtelte Schleifen (Länge, Anfang, Schnittstelle) mit je höchstens n Durchläufen.',v:{p:'dimensions',n:'chainLength',m:'costTable',s:'splitTable',len:'subchainLength',i:'start',j:'end',k:'split',q:'cost'}}),
I('Matrixkette: Klammerung ausgeben',`PRINT-PARENS(s, i, j)
if i == j
    print "A", i
else
    print "("
    PRINT-PARENS(s, i, s[i][j])
    PRINT-PARENS(s, s[i][j] + 1, j)
    print ")"`,{s:'[[0,0,0,2,2,2],[0,0,1,2,2,2],[0,0,0,2,2,2],[0,0,0,0,3,4],[0,0,0,0,0,4],[0,0,0,0,0,0]]',i:'0',j:'5'},{w:'Rekonstruiert aus der Schnitt-Tabelle s die optimale Klammerung: Teilt die Kette bei s[i][j] und gibt die beiden Teile rekursiv in Klammern aus.',b:'Mit der Tabelle s aus MATRIX-CHAIN-ORDER (Kette der Lehrveranstaltung) entsteht die Klammerung ((A0 (A1 A2)) ((A3 A4) A5)); jede Zeile der Ausgabe ist ein Zeichen. Ohne die Tabelle s könnte man die Reihenfolge nicht ablesen.',u:'Nach MATRIX-CHAIN-ORDER, um die Lösung selbst und nicht nur die Kosten zu erhalten.',t:['O(n)','O(n)','O(n)'],tn:'Jede Matrix wird einmal ausgegeben, jede Klammer einmal gesetzt: höchstens 2n − 1 Aufrufe.',v:{s:'splitTable',i:'start',j:'end'}})
]},
{id:'greedy',name:'Greedy-Algorithmen',icon:'🥇',desc:'Immer die Wahl nehmen, die gerade am besten aussieht',items:[
I('Aktivitätsauswahl (GREEDY-ACTIVITY-SELECTOR)',`GREEDY-ACTIVITY-SELECTOR(s, f, n)
// Voraussetzung: nach Endzeit sortiert, f[0] <= f[1] <= ... <= f[n-1]
A = [0]
k = 0
for m = 1 to n - 1
    if s[m] >= f[k]
        A[length(A)] = m
        k = m
return A`,{s:'[1,3,0,5,3,5,6,8,8,2,12]',f:'[4,5,6,7,9,9,10,11,12,14,16]',n:'11'},{w:'Wählt möglichst viele Veranstaltungen für einen Raum, die sich nicht überschneiden. Greedy-Wahl: immer die Veranstaltung, die am frühesten endet und zur letzten gewählten passt (Start ≥ Ende der letzten).',b:'Die elf Anfragen der Vorlesung 9A (nach Endzeit sortiert): Gewählt werden a0, a3, a7 und a10 – Ergebnis ⟨0, 3, 7, 10⟩. Mehr als vier gehen nicht.',u:'Raum- und Terminplanung, Belegung von Maschinen oder Bahnsteigen.',t:['Θ(n)','Θ(n)','Θ(n)'],tn:'Eine Schleife über alle n Aktivitäten. Sind sie noch nicht sortiert, kostet das Sortieren zusätzlich O(n lg n).',v:{s:'start',f:'finish',n:'count',A:'chosen',k:'last',m:'next'}}),
I('Gebrochener Rucksack (Greedy)',`FRACTIONAL-KNAPSACK(g, v, n, W)
// Voraussetzung: nach Wert je kg sortiert, v[0]/g[0] >= v[1]/g[1] >= ...
wert = 0
rest = W
i = 0
while i < n and rest > 0
    if g[i] <= rest
        wert = wert + v[i]
        rest = rest - g[i]
    else
        wert = wert + v[i] * rest / g[i]
        rest = 0
    i = i + 1
return wert`,{g:'[10,20,30]',v:'[60,100,120]',n:'3',W:'50'},{w:'Gegenstände dürfen geteilt werden (z. B. Gold- oder Mehlsorten). Greedy-Wahl: zuerst den Gegenstand mit dem größten Wert je Kilogramm, so viel wie hineinpasst; vom letzten nur noch ein Teil.',b:'Beispiel der Vorlesung 9A: a (10 kg, 60), b (20 kg, 100), c (30 kg, 120), Kapazität 50 kg. a und b ganz, von c 20 von 30 kg: Wert 60 + 100 + 80 = 240. Die Folie gibt dafür keinen Pseudocode an – diese Fassung ist eigene Formulierung.',u:'Wenn Mengen teilbar sind: Laderaum, Budget auf Projekte verteilen, Zutaten mischen.',t:['O(n)','O(n)','O(n)'],tn:'Eine Schleife über höchstens n Gegenstände. Das vorherige Sortieren nach Wert je kg kostet O(n lg n).',v:{g:'weights',v:'values',n:'itemCount',W:'capacity',wert:'totalValue',rest:'remaining',i:'item'},ty:{wert:'double'}}),
I('Huffman-Kodierung',J2(`HUFFMAN(c, f, n)
// angepasst: Q ist ein einfaches Feld, EXTRACT-MIN sucht darin das Minimum
Q = []
for i = 0 to n - 1
    Q[i] = NEW-NODE(c[i], f[i], NIL, NIL)
for i = 1 to n - 1
    x = EXTRACT-MIN(Q)
    y = EXTRACT-MIN(Q)
    z = NEW-NODE("", x.freq + y.freq, x, y)
    Q[length(Q)] = z
root = EXTRACT-MIN(Q)
PRINT-CODES(root, "")
return root.freq`,`NEW-NODE(ch, freq, left, right)
node.ch = ch
node.freq = freq
node.left = left
node.right = right
return node`,`EXTRACT-MIN(Q)
m = 0
for i = 1 to length(Q) - 1
    if Q[i].freq < Q[m].freq
        m = i
x = Q[m]
removeat(Q, m)
return x`,`PRINT-CODES(x, code)
if x.left == NIL
    print x.ch, "=", code
else
    PRINT-CODES(x.left, code + "0")
    PRINT-CODES(x.right, code + "1")`),{c:'["a","b","c","d","e","f"]',f:'[45,13,12,16,9,5]',n:'6'},{w:'Baut einen Codebaum, mit dem häufige Zeichen kurze und seltene Zeichen lange Bitfolgen bekommen. Greedy-Wahl: immer die zwei seltensten Bäume zu einem neuen Knoten verschmelzen. Links = 0, rechts = 1.',b:'Häufigkeiten der Vorlesung 9A (a: 45, b: 13, c: 12, d: 16, e: 9, f: 5): Codes a = 0, b = 101, c = 100, d = 111, e = 1101, f = 1100. Die Folie benutzt eine Min-Prioritätswarteschlange; hier sucht EXTRACT-MIN das Minimum einfach im Feld Q.',u:'Kompression: steckt in ZIP (Deflate), JPEG und MP3.',t:['O(n²)','O(n²)','O(n²)'],tn:'Diese einfache Fassung sucht das Minimum in einem Feld (O(n)) und macht das 2(n−1)-mal: O(n²). Mit einem Min-Heap (wie auf der Folie) sind es O(n lg n).',v:{c:'chars',f:'freq',n:'count',Q:'queue',x:'first',y:'second',z:'parent'},nojava:'Der Huffman-Baum arbeitet mit dynamischen Knoten-Records. Dafür gibt es noch keine automatische Java-Übersetzung.'}),
I('Münzwechsel gierig (größte Münze zuerst)',`GREEDY-COIN-CHANGE(M, k, b)
// Voraussetzung: Münzen absteigend sortiert, M[0] > M[1] > ... > M[k-1]
anzahl = 0
rest = b
for i = 0 to k - 1
    while M[i] <= rest
        print "nimm", M[i]
        rest = rest - M[i]
        anzahl = anzahl + 1
if rest > 0
    print "Rest", rest, "lässt sich nicht bezahlen"
return anzahl`,{M:'[25,10,5,1]',k:'4',b:'63'},{w:'Greedy-Regel für den Münzwechsel: immer die größte Münze nehmen, die noch in den offenen Betrag passt. Mit Münzen wie 1, 5, 10, 25 (oder Euro-Cent) ist das optimal – aber nicht mit jedem Münzsatz.',b:'Vorlesung 9A: 63 mit 25, 10, 5, 1 ergibt 25 + 25 + 10 + 1 + 1 + 1 = 6 Münzen (optimal). Gegenbeispiel: M = [4, 3, 1], b = 6 – Greedy nimmt 4 + 1 + 1 (3 Münzen), optimal wären 3 + 3 (2 Münzen).',u:'Wechselgeld an der Kasse; als Beispiel dafür, dass Greedy nicht immer optimal ist.',t:['Θ(k)','O(k + b)','O(k + b)'],tn:'Die äußere Schleife sieht jede der k Münzsorten einmal an, die innere läuft einmal pro genommener Münze (höchstens b).',v:{M:'coins',k:'coinCount',b:'amount',anzahl:'count',rest:'remaining',i:'coin'}}),
I('Huffman: Kodieren und Dekodieren',J2(`HUFFMAN-DECODE(bits, n)
// angepasst: bits ist ein Feld aus 0 und 1; der Codebaum ist der aus Vorlesung 9A
root = CODEBAUM()
text = ""
x = root
for i = 0 to n - 1
    if bits[i] == 0
        x = x.left
    else
        x = x.right
    if x.left == NIL
        text = text + x.ch
        x = root
print "dekodiert:", text
// Probe: den Text wieder kodieren (jedes Zeichen durch sein Codewort ersetzen)
code = ""
for i = 0 to length(text) - 1
    code = code + CODE-OF(root, text[i], "")
print "wieder kodiert:", code
return text`,`CODEBAUM()
// a:45, b:13, c:12, d:16, e:9, f:5 → a = 0, b = 101, c = 100, d = 111, e = 1101, f = 1100
k14 = NODE("", NODE("f", NIL, NIL), NODE("e", NIL, NIL))
k25 = NODE("", NODE("c", NIL, NIL), NODE("b", NIL, NIL))
k30 = NODE("", k14, NODE("d", NIL, NIL))
k55 = NODE("", k25, k30)
return NODE("", NODE("a", NIL, NIL), k55)`,`CODE-OF(x, ch, code)
// sucht das Blatt mit dem Zeichen ch; der Weg dorthin ist das Codewort
if x.left == NIL
    if x.ch == ch
        return code
    return NIL
c = CODE-OF(x.left, ch, code + "0")
if c != NIL
    return c
return CODE-OF(x.right, ch, code + "1")`,`NODE(ch, left, right)
node.ch = ch
node.left = left
node.right = right
return node`),{bits:'[1,0,1,0,1,1,1]',n:'7'},{w:'Dekodieren mit dem Huffman-Codebaum: an der Wurzel starten, bei 0 nach links, bei 1 nach rechts. Ist ein Blatt erreicht, wird sein Zeichen angehängt und wieder bei der Wurzel begonnen. Zur Probe wird der Text danach wieder kodiert (jedes Zeichen durch sein Codewort ersetzt).',b:'Codebaum der Vorlesung 9A (a = 0, b = 101, c = 100, d = 111, e = 1101, f = 1100): 1010111 ergibt „bad“. Mit bits = [1,1,0,0,0,1,0,0,1,1,0,1], n = 12 ergibt sich „face“.',u:'Entpacken komprimierter Dateien (ZIP, JPEG, MP3).',t:['Θ(n)','Θ(n)','Θ(n)'],tn:'Jedes der n Bits ist genau ein Schritt im Baum. (Die Probe-Kodierung sucht jedes Codewort im Baum – das kommt noch dazu.)',v:{bits:'bits',n:'count',root:'root',x:'node',text:'text',code:'code'},nojava:'Der Codebaum arbeitet mit dynamischen Knoten-Records. Dafür gibt es noch keine automatische Java-Übersetzung.'})
]},
{id:'other',name:'Weitere Algorithmen',icon:'✨',desc:'Alles, was sonst nirgends passt',items:[
I('Sieb des Eratosthenes',`ERATOSTHENES(n)
// Eingabe: ganze Zahl n > 1
// Ausgabe: Array L mit allen Primzahlen <= n
for p = 2 to n
    A[p] = p
for p = 2 to sqrt(n)
    if A[p] != 0
        j = p * p
        while j <= n
            A[j] = 0
            j = j + p
L = []
for p = 2 to n
    if A[p] != 0
        L[length(L)] = A[p]
return L`,{n:'50'},{w:'Schreibt alle Zahlen 2…n auf und streicht (auf 0) alle Vielfachen jeder gefundenen Primzahl. Was übrig bleibt, sind die Primzahlen.',b:'Es genügt, bis √n zu streichen. Beginnen darf man bei p·p, weil kleinere Vielfache schon von kleineren Primzahlen gestrichen wurden.',u:'Alle Primzahlen bis zu einer Grenze finden.',t:['O(n log log n)','O(n log log n)','O(n log log n)'],tn:'Die Summe n/2 + n/3 + n/5 + … über alle Primzahlen wächst nur wie n·log log n. PseudoRithm zeigt hier eine gröbere obere Schranke.',v:{n:'limit',A:'numbers',L:'primes',p:'candidate',j:'multiple'},sz:{A:'n + 1'}}),
I('Duplikatsuche (quadratisch)',`HAT-DUPLIKATE(A, n)
duplicate = false
for i = 0 to n-1
    for j = i+1 to n-1
        if A[i] == A[j]
            duplicate = true
return duplicate`,{A:'[31,42,59,26,41,58,18,71,9,13]',n:'10'},{w:'Vergleicht jedes Zahlenpaar genau einmal. Bei n = 10 sind das 9 + 8 + … + 1 = 45 Vergleiche.',b:'Der Algorithmus bricht auch bei einem Fund nicht ab – deshalb immer n(n−1)/2 Vergleiche.',u:'Nur für kleine Felder; mit Sortieren geht es schneller (nächstes Beispiel).',t:['O(n²)','O(n²)','O(n²)'],tn:'Die innere Schleife führt Σ (n−i−1) = n(n−1)/2 Vergleiche aus.',v:{A:'array',n:'length',duplicate:'found'}}),
I('Duplikatsuche mit Sortieren',`HAS-DUPLICATE(A, n)
sort A
for i = 0 to n - 2
    if A[i] == A[i+1]
        return TRUE
return FALSE`,{A:'[31,42,59,26,41,58,18,42,9,13]',n:'10'},{w:'Sortiert zuerst; Duplikate stehen danach direkt nebeneinander und lassen sich in einem Durchlauf finden.',b:'Das Sortieren (z. B. mit Merge-Sort) kostet O(n log n) und dominiert die Laufzeit. „sort A“ steht hier für ein beliebiges Sortierverfahren.',u:'Wenn Duplikate in großen Daten gesucht werden.',t:['O(n log n)','O(n log n)','O(n log n)'],tn:'Sortieren O(n log n) + ein Durchlauf O(n).',v:{A:'array',n:'length'}})
]}
];
