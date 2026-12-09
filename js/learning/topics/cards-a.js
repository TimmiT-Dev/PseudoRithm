/* ===== PseudoRithm · Weitere Themen (Teil A): Algorithmus, O-Notation, Kosten, Messen, Rekursion, Invarianten =====
   Sehr einfache Erklärungen mit Alltagsbeispielen („für Schüler“). Die Aufgaben stehen in js/learning/tasks/pool-theory-*.js
   und werden über die Themen-ID zugeordnet. */
(function(){'use strict';
/**
 * Pseudocode-Block für Erklärungstexte.
 * @param {string} s Code
 * @returns {string} HTML
 */
const C=s=>`<pre class="lk-tkcode">${s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</pre>`;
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

ALK.addTopic({id:'t-algo',ico:'🧭',title:'Was ist ein Algorithmus?',sub:'Eine Anleitung, die eine Maschine ohne Nachfragen ausführen kann – und ihre acht Eigenschaften',secs:[
 {h:'Die Idee in einem Satz',html:`<p>Ein <b>Algorithmus</b> ist eine Schritt-für-Schritt-Anleitung, die aus einer <b>Eingabe</b> eine <b>Ausgabe</b> macht – so genau, dass auch ein Computer (oder jemand, der gar nicht mitdenkt) sie ausführen kann.</p>
 ${EX('Kochrezept vs. Algorithmus','„Ein bisschen Salz, nach Gefühl umrühren“ ist für Menschen okay, für eine Maschine nicht: Wie viel ist „ein bisschen“? Ein Algorithmus sagt stattdessen „5 g Salz, 30 Sekunden rühren“.')}
 <p>Eingabe → <b>Algorithmus</b> → Ausgabe. Beim Sortieren: Eingabe ⟨5, 2, 8⟩ → Ausgabe ⟨2, 5, 8⟩.</p>`},
 {h:'Die acht Eigenschaften',html:Q([['finit (statisch)','Die Anleitung ist endlich lang.'],['finit (dynamisch)','Beim Ausführen braucht man nur endlich viel Speicher.'],['effektiv','Jeder Schritt ist wirklich ausführbar („mechanisch“).'],['terminierend','Nach endlich vielen Schritten ist Schluss.'],['determiniert','Gleiche Eingabe → immer gleiches Ergebnis.'],['korrekt','Das Ergebnis ist immer richtig.'],['effizient','Spart Zeit und Speicher.'],['reproduzierbar','Unabhängig von Sprache oder Rechner beschrieben.']])+
 `<p><b>Achtung, Verwechslungsgefahr:</b> <i>effektiv</i> heißt „ausführbar“, <i>effizient</i> heißt „sparsam“. Ein Algorithmus ist auch nicht an Java oder eine andere Sprache gebunden – Pseudocode genügt.</p>`},
 {h:'Fehler finden',html:`<p>Klausuraufgaben zeigen oft einen kaputten Algorithmus. Dann fragt man für jede Eigenschaft: Wo genau geht es schief?</p>${C(`MAXIMUM(A, n)
max = 0
for i = 0 to n-1
    if A[i] > max
        max = A[i]
return max`)}
 ${EX('Startwert 0','Bei A = [−3, −7, −1] bleibt max = 0, obwohl 0 gar nicht im Feld steht. Der Algorithmus ist also <b>nicht korrekt</b> (für Felder mit nur negativen Zahlen). Richtig wäre max = A[0].')}`},
 {h:'Das Sortierproblem',html:`<p>Probleme beschreibt man genau mit Eingabe und Ausgabe:</p><p><b>Eingabe:</b> eine Folge von n Zahlen. <b>Ausgabe:</b> eine <b>Permutation</b> (Umordnung) der Eingabe, die aufsteigend sortiert ist.</p>
 ${EX('Was zählt als richtige Ausgabe?','Eingabe [3, 1, 3]. Richtig: [1, 3, 3]. Falsch: [1, 3] (eine 3 fehlt) oder [1, 1, 3] (eine 1 dazuerfunden).')}`}
]});

ALK.addTopic({id:'t-growth',ico:'📈',title:'O-Notation und Wachstum',sub:'Wie schnell wächst der Aufwand, wenn die Eingabe größer wird? O, Ω, Θ ganz einfach',secs:[
 {h:'Warum nicht einfach Sekunden?',html:`<p>Ein Programm ist auf einem schnellen Rechner schneller als auf einem alten Laptop. Deshalb fragen wir nicht „Wie viele Sekunden?“, sondern: <b>Wie wächst der Aufwand, wenn die Eingabe n größer wird?</b></p>
 ${EX('Doppelt so viele Hausaufgaben','Wenn du für jede Aufgabe gleich lang brauchst, dauern doppelt so viele Aufgaben doppelt so lang (linear, n). Wenn du aber jede Aufgabe mit jeder anderen vergleichen musst, dauert es viermal so lang (quadratisch, n²).')}`},
 {h:'Die wichtigsten Wachstumsklassen',html:`<div class="lk-tw"><table class="lk-tab"><tr><th>Klasse</th><th>Name</th><th>Beispiel</th><th>n = 1000</th></tr><tr><td>Θ(1)</td><td>konstant</td><td>A[i] lesen</td><td>1</td></tr><tr><td>Θ(lg n)</td><td>logarithmisch</td><td>binäre Suche</td><td>≈ 10</td></tr><tr><td>Θ(n)</td><td>linear</td><td>Maximum suchen</td><td>1 000</td></tr><tr><td>Θ(n lg n)</td><td>„n log n“</td><td>Merge Sort</td><td>≈ 10 000</td></tr><tr><td>Θ(n²)</td><td>quadratisch</td><td>Insertion Sort</td><td>1 000 000</td></tr><tr><td>Θ(2ⁿ)</td><td>exponentiell</td><td>alle Teilmengen</td><td>unvorstellbar</td></tr><tr><td>Θ(n!)</td><td>faktoriell</td><td>alle Reihenfolgen</td><td>noch schlimmer</td></tr></table></div>
 <p><b>Merksatz:</b> lg n &lt; √n &lt; n &lt; n lg n &lt; n² &lt; n³ &lt; 2ⁿ &lt; n!</p>`},
 {h:'O, Ω und Θ',html:Q([['O(g) – „höchstens“','f wächst <b>nicht schneller</b> als g. Wie „≤“. Obere Schranke.'],['Ω(g) – „mindestens“','f wächst <b>nicht langsamer</b> als g. Wie „≥“. Untere Schranke.'],['Θ(g) – „genau so“','f wächst <b>gleich schnell</b> wie g. Wie „=“. O und Ω zugleich.'],['o(g) – „echt langsamer“','f wächst <b>echt langsamer</b>. Wie „&lt;“.']])+
 `<p>Genauer: f = Θ(g), wenn es Zahlen c<sub>1</sub>, c<sub>2</sub> &gt; 0 und n<sub>0</sub> gibt mit c<sub>1</sub>·g(n) ≤ f(n) ≤ c<sub>2</sub>·g(n) für alle n ≥ n<sub>0</sub>. Bildlich: Ab n<sub>0</sub> liegt f in einem „Schlauch“ zwischen zwei Vielfachen von g.</p>
 ${EX('4n² + 3n lg n = Θ(n²)','Unten: 4n² ≤ 4n² + 3n lg n (also c<sub>1</sub> = 4). Oben: Weil lg n ≤ n, ist 3n lg n ≤ 3n², zusammen ≤ 7n² (also c<sub>2</sub> = 7). Mit n<sub>0</sub> = 1 passt alles.')}`},
 {h:'Rechenregeln zum Vereinfachen',html:`<ul><li><b>Konstanten weg:</b> 5n → Θ(n), 100 → Θ(1).</li><li><b>Nur der größte Summand zählt:</b> n² + 1000n + 7 → Θ(n²).</li><li><b>Logarithmus-Basis egal:</b> log<sub>10</sub> n = lg n / lg 10 → Θ(lg n).</li><li><b>Exponentiell schlägt Polynom:</b> 2ⁿ wächst irgendwann schneller als n¹⁰⁰.</li></ul>
 ${EX('Beweis durch Widerspruch: n² lg n ≠ O(n²)','Angenommen n² lg n ≤ c·n². Teilen durch n² gibt lg n ≤ c. Aber lg n wird beliebig groß – Widerspruch!')}
 ${EX('Grenzwert-Trick','lim f/g = 0 → f = o(g); = Konstante &gt; 0 → f = Θ(g); = ∞ → f wächst schneller. Beispiel: (n² + n)/n² = 1 + 1/n → 1, also Θ.')}`},
 {h:'Was bringt ein schnellerer Rechner?',html:`<p>Ein Rechner schafft 10⁹ Schritte pro Sekunde. Wie groß darf n in einer Sekunde sein?</p><div class="lk-tw"><table class="lk-tab"><tr><th>Laufzeit</th><th>n bei 10⁹</th><th>n bei 10¹⁰ (10× schneller)</th></tr><tr><td>n²</td><td>31 622</td><td>100 000</td></tr><tr><td>n³</td><td>1 000</td><td>2 154</td></tr><tr><td>2ⁿ</td><td>29</td><td>33</td></tr></table></div><p>Bei 2ⁿ bringt die zehnfache Hardware nur 4 Elemente mehr. <b>Ein besserer Algorithmus schlägt bessere Hardware.</b></p>`}
]});

ALK.addTopic({id:'t-cost',ico:'🧮',title:'Kosten zählen und Summen',sub:'Wie oft läuft eine Zeile? Schleifen zählen mit Gauß-Summe und geometrischer Reihe',secs:[
 {h:'Das Kostenmodell',html:`<p>Jede Zeile bekommt einen festen Preis c<sub>i</sub> („Kosten“) und wir zählen, <b>wie oft</b> sie ausgeführt wird. Gesamtkosten = Summe von Preis × Anzahl.</p>${C(`SUMME(A, n)          Kosten  Anzahl
1 s = 0               c1      1
2 for i = 0 to n-1    c2      n + 1
3     s = s + A[i]    c3      n
4 return s            c4      1`)}
 <p>Der Schleifenkopf läuft <b>einmal öfter</b> als der Rumpf: Der letzte Test merkt, dass Schluss ist. Insgesamt c<sub>1</sub> + c<sub>2</sub>(n + 1) + c<sub>3</sub>n + c<sub>4</sub> = Θ(n).</p>`},
 {h:'Schleifen und ihre Ordnung',html:Q([['Eine Schleife bis n','n Durchläufe → Θ(n)'],['Zwei verschachtelte bis n','n · n Durchläufe → Θ(n²)'],['Innere Schleife bis i','1 + 2 + … + n = n(n + 1)/2 → Θ(n²)'],['Halbieren bis 1','10 → 5 → 2 → 1: etwa lg n Schritte → Θ(lg n)']])+
 EX('Alle Paare vergleichen','for i = 0 to n−1: for j = i+1 to n−1. Für i = 0 sind es n − 1 Vergleiche, für i = 1 n − 2, … zusammen n(n − 1)/2. Bei n = 100: 4950 Vergleiche.')},
 {h:'Die zwei wichtigsten Summenformeln',html:`<p><b>Gauß-Summe:</b> 1 + 2 + 3 + … + n = n(n + 1)/2</p>${EX('Der kleine Gauß','1 + 2 + … + 100: Paare bilden 1 + 100, 2 + 99, … – das sind 50 Paare zu je 101, also 5050.')}
 <p><b>Geometrische Reihe:</b> 1 + q + q² + … + qᵏ = (q<sup>k+1</sup> − 1)/(q − 1)</p>${EX('Zweierpotenzen','1 + 2 + 4 + … + 2¹⁰ = 2¹¹ − 1 = 2047. Und 1 + 5 + 25 + 125 + 625 = (5⁵ − 1)/4 = 781.')}
 <p><b>Teilsumme:</b> 29 + 30 + … + 43 sind 15 Zahlen mit Mittelwert (29 + 43)/2 = 36 → 15 · 36 = 540.</p>`},
 {h:'Bester, schlechtester, mittlerer Fall',html:`<p>Oft hängt die Anzahl von den Daten ab. Dann unterscheiden wir:</p><ul><li><b>Bester Fall:</b> die günstigste Eingabe (Insertion Sort auf sortiertem Feld: Θ(n)).</li><li><b>Schlechtester Fall:</b> die ungünstigste Eingabe (umgekehrt sortiert: Θ(n²)) – das ist die Garantie.</li><li><b>Mittlerer Fall:</b> im Durchschnitt über alle Eingaben.</li></ul>${EX('3-SUM mit Abbruch','Prüft alle Tripel, hört aber beim ersten Treffer auf. Bester Fall: gleich das erste passt – Ω(1). Schlechtester Fall: keins passt – Θ(n³).')}`}
]});

ALK.addTopic({id:'t-measure',ico:'⏱️',title:'Laufzeit messen',sub:'Experimente richtig machen: aufwärmen, wiederholen, Median, Verdopplungstest',secs:[
 {h:'Warum messen?',html:`<p>Die O-Notation sagt, wie die Laufzeit <b>wächst</b>. Messen sagt, wie lange es <b>wirklich</b> dauert – und zeigt, ob die Theorie stimmt.</p>${Q([['Aufwärmen','Die ersten Läufe sind langsamer (Java übersetzt den Code erst noch). Sie werden verworfen.'],['Wiederholen','Jede Messung mehrmals (z. B. 7×), weil andere Programme stören können.'],['Median','Den mittleren Wert nehmen – ein Ausreißer verfälscht ihn nicht.'],['Echte Eingaben','Keine festen Konstanten: Der Compiler könnte das Ergebnis vorher ausrechnen.']])}`},
 {h:'Median statt Mittelwert',html:EX('Sieben Messungen in ms','1,23 · 2,21 · 1,25 · 1,18 · 1,25 · 1,23 · 1,17. Sortiert: 1,17 · 1,18 · 1,23 · <b>1,23</b> · 1,25 · 1,25 · 2,21. Der Median (Mitte) ist 1,23. Der Mittelwert ist 1,36 – der Ausreißer 2,21 zieht ihn nach oben.')},
 {h:'Der Verdopplungstest',html:`<p>Messe für n, 2n, 4n, … und teile jeweils T(2n)/T(n):</p><div class="lk-tw"><table class="lk-tab"><tr><th>Verhältnis</th><th>Exponent b = lg(Verhältnis)</th><th>Wachstum</th></tr><tr><td>≈ 1</td><td>0</td><td>konstant</td></tr><tr><td>≈ 2</td><td>1</td><td>linear Θ(n)</td></tr><tr><td>≈ 4</td><td>2</td><td>quadratisch Θ(n²)</td></tr><tr><td>≈ 8</td><td>3</td><td>kubisch Θ(n³)</td></tr></table></div>
 ${EX('Hochrechnen','n = 1600 dauert 760 ms, Verhältnis 4 (quadratisch). Für n = 6400 (zweimal verdoppelt): 760 · 4 · 4 = 12 160 ms ≈ 12 s.')}`},
 {h:'Profiling in vier Schritten',html:`<ol><li><b>Referenz messen</b> – wie schnell ist es jetzt?</li><li><b>Profil aufnehmen</b> – wo geht die Zeit verloren (Hotspot)?</li><li><b>Hotspot verbessern</b> – zuerst ein besserer Algorithmus, dann Kleinkram.</li><li><b>Erneut messen</b> – hat es geholfen?</li></ol><p>Andere Effizienzmaße außer Zeit: Speicher, Energie (Akku!), Datenvolumen, Kosten in der Cloud.</p>`}
]});

ALK.addTopic({id:'t-recur',ico:'🪆',title:'Rekursion und Rekursionsgleichungen',sub:'Wenn ein Algorithmus sich selbst aufruft: Laufzeit als Gleichung, Rekursionsbaum, Substitution',secs:[
 {h:'Rekursion wie Matroschka-Puppen',html:`<p>Ein rekursiver Algorithmus löst ein Problem, indem er <b>kleinere Versionen desselben Problems</b> löst – bis es so klein ist, dass die Antwort klar ist (Basisfall).</p>${C(`FAK(n)
if n <= 1
    return 1          // Basisfall
return n * FAK(n-1)   // kleineres Problem`)}
 ${EX('Divide and Conquer','Teilen (das Feld halbieren) – Beherrschen (beide Hälften rekursiv sortieren) – Verbinden (zusammenmischen). So arbeitet Merge Sort.')}`},
 {h:'Die Laufzeit als Gleichung',html:`<p>Für die Laufzeit T(n) fragt man drei Dinge: <b>Wie viele</b> Aufrufe? <b>Wie groß</b> sind die Teile? <b>Was kostet</b> die Arbeit drumherum?</p>
 <div class="lk-tw"><table class="lk-tab"><tr><th>Algorithmus</th><th>Gleichung</th><th>Lösung</th></tr><tr><td>Binäre Suche</td><td>T(n) = T(n/2) + Θ(1)</td><td>Θ(lg n)</td></tr><tr><td>Merge Sort</td><td>T(n) = 2T(n/2) + Θ(n)</td><td>Θ(n lg n)</td></tr><tr><td>Fakultät</td><td>T(n) = T(n − 1) + Θ(1)</td><td>Θ(n)</td></tr><tr><td>Quicksort (schlecht)</td><td>T(n) = T(n − 1) + Θ(n)</td><td>Θ(n²)</td></tr></table></div>`},
 {h:'Der Rekursionsbaum',html:`<p>Man malt jeden Aufruf als Knoten und schreibt seine Arbeit daneben. Dann summiert man <b>Ebene für Ebene</b>.</p>${EX('Merge Sort mit n = 8','Ebene 0: ein Aufruf mit Arbeit 8. Ebene 1: zwei mit je 4 → 8. Ebene 2: vier mit je 2 → 8. Es gibt lg 8 = 3 solche Ebenen, jede kostet n → n · lg n = 24 (plus die 8 Blätter).')}`},
 {h:'Die Substitutionsmethode',html:`<p>Man <b>rät</b> die Lösung und <b>beweist</b> sie mit Induktion.</p>${EX('T(n) = 2T(⌊n/2⌋) + 1','Vermutung T(n) ≤ cn scheitert knapp: Man erhält cn + 1. Trick: Vermutung verschärfen zu T(n) ≤ 2n − 1. Dann: T(n) ≤ 2(2⌊n/2⌋ − 1) + 1 ≤ 2n − 1. ✓ Also T(n) = O(n).')}
 <p>Ein Rest wie „+ 1“ heißt meistens: Von der Vermutung etwas abziehen, nicht die Vermutung aufgeben.</p>`}
]});

ALK.addTopic({id:'t-inv',ico:'🔁',title:'Schleifeninvarianten und Korrektheit',sub:'Beweisen, dass eine Schleife das Richtige tut – mit dem Domino-Prinzip',secs:[
 {h:'Was ist eine Invariante?',html:`<p>Eine <b>Schleifeninvariante</b> ist eine Aussage, die <b>vor jedem Schleifendurchlauf</b> wahr ist. Sie beschreibt, was die Schleife „bisher schon geschafft hat“.</p>${EX('Summe bilden','Bei „for i = 0 to n−1: s = s + A[i]“ gilt vor jedem Durchlauf: s ist die Summe von A[0] bis A[i − 1].')}`},
 {h:'Die drei Schritte (Domino-Prinzip)',html:Q([['1 · Initialisierung','Die Aussage gilt vor dem ersten Durchlauf. (Der erste Dominostein fällt.)'],['2 · Aufrechterhaltung','Gilt sie vor einem Durchlauf, dann auch vor dem nächsten. (Jeder Stein stößt den nächsten um.)'],['3 · Terminierung','Die Schleife endet – und die Invariante sagt dann zusammen mit der Abbruchbedingung, dass das Ergebnis stimmt.']])},
 {h:'Ein ganzer Beweis',html:C(`LINEAR-SEARCH(A, n, x)
1 for i = 0 to n-1
2     if A[i] == x
3         return i
4 return NIL`)+`<p><b>Invariante:</b> Zu Beginn jeder Iteration kommt x in A[0 : i − 1] nicht vor.</p><ul><li><b>Initialisierung:</b> i = 0, das Teilfeld ist leer – x kommt darin sicher nicht vor.</li><li><b>Aufrechterhaltung:</b> Ist A[i] = x, wird i zurückgegeben (richtig). Sonst kommt x auch in A[0 : i] nicht vor; nach i + 1 gilt die Invariante wieder.</li><li><b>Terminierung:</b> Endet die Schleife mit i = n, kommt x im ganzen Feld nicht vor – NIL ist richtig.</li></ul>`},
 {h:'Typische Invarianten',html:`<div class="lk-tw"><table class="lk-tab"><tr><th>Algorithmus</th><th>Invariante (vor Durchlauf i)</th></tr><tr><td>Insertion Sort</td><td>A[0 : i − 1] enthält die ursprünglichen ersten i Elemente, sortiert.</td></tr><tr><td>Selection Sort</td><td>A[0 : i − 1] enthält die i kleinsten Elemente, sortiert.</td></tr><tr><td>Maximum</td><td>max ist das größte Element von A[0 : i − 1].</td></tr><tr><td>PARTITION</td><td>Links von i + 1 alles ≤ Pivot, dazwischen alles &gt; Pivot.</td></tr></table></div>`}
]});
})();
