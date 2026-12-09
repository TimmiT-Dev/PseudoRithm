/* ===== PseudoRithm · Typische Aufgaben für „Weitere Themen“ (Teil A) =====
   Algorithmusbegriff, O-Notation, Kosten und Summen, Laufzeit messen, Rekursionsgleichungen, Schleifeninvarianten,
   Sortier-Grundlagen. Quelle: Übungszettel 1, 2, 4 und Moodle-Testate Woche 1, 2, 4; dazu eigene Übungsaufgaben
   (Quelle „Eigene Übung“), die den Stoff der Themenkarte in kleinen Schritten üben. */
(function(){'use strict';
const ZZ=n=>'Übungszettel '+n,MT=n=>'Moodle-Testat Woche '+n,EU='Eigene Übung';
const TH=['Θ(1)','Θ(lg n)','Θ(√n)','Θ(n)','Θ(n lg n)','Θ(n²)','Θ(n³)','Θ(2ⁿ)','Θ(n!)'];
/**
 * Pseudocode-Block für Aufgabentexte.
 * @param {string} s Code
 * @returns {string} HTML
 */
const C=s=>`<pre class="lk-tkcode">${s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</pre>`;

ALK.addTasks([
/* ================= Was ist ein Algorithmus? ================= */
{id:'z1-1',src:ZZ(1)+' · Aufgabe 1',title:'Algorithmusbegriff',for:['t-algo'],
 text:'<p>Bewerte die Aussagen (je genau eine richtige Antwort).</p>',
 parts:[{t:'mc',q:'Welche Eigenschaft muss ein Algorithmus zwingend besitzen?',o:['Er muss in einer objektorientierten Sprache formuliert sein.','Er muss mindestens eine Rekursion enthalten.','Er muss nach endlich vielen Schritten terminieren.','Er darf höchstens eine Eingabe verarbeiten.','Er muss eine Ausgabe erzeugen, auch ohne Eingabe.'],a:2,why:'Ein Verfahren, das nie fertig wird, liefert kein Ergebnis – darum gehört „terminiert“ zur Definition. Sprache, Rekursion oder Zahl der Eingaben sind egal.'},
 {t:'mc',q:'Was bedeutet <b>Determiniertheit</b>?',o:['Bei gleicher Eingabe liefert der Algorithmus stets dasselbe Ergebnis.','Er braucht für jede Eingabe die gleiche Laufzeit.','Jeder Schritt gehört zu einer Programmiersprache.','Er läuft nur auf einem Prozessor.','Er verwendet nur deterministische Zufallszahlen.'],a:0,why:'Determiniert = „vorherbestimmt“: Gleiche Eingabe → gleiches Ergebnis, wie ein Taschenrechner.'},
 {t:'mc',q:'Welche Beschreibung ist <b>kein</b> Kriterium für Effektivität?',o:['Jeder Schritt ist mit endlichem Aufwand ausführbar.','Der Algorithmus muss in Java implementiert sein.','Jeder Schritt ist präzise und eindeutig.','Er besteht aus einer endlichen Beschreibung.','Jeder Schritt ist von Hand nachvollziehbar.'],a:1,why:'Effektiv heißt „mechanisch ausführbar“. Ein Algorithmus ist unabhängig von einer Programmiersprache.'}]},
{id:'z1-2',src:ZZ(1)+' · Aufgabe 2',title:'Filterkaffee als Algorithmus',for:['t-algo'],
 text:'<p>Formuliere das Kochen von Filterkaffee als Algorithmus im Sinne der Vorlesung.</p>',
 parts:[{t:'text',q:'Benenne Eingabe und Ausgabe.',rows:2,sol:'Eingabe: Wasser, gemahlener Kaffee, Filtertüte, Filterhalter, Kanne, Wasserkocher; Größen: Wassermenge m in ml, Kaffeemenge k in g. Ausgabe: m ml gebrühter Kaffee in der Kanne.',why:'Eingabe = alles, was am Anfang da sein muss. Ausgabe = was am Ende herauskommt.'},
 {t:'text',q:'Notiere die Schritte so präzise, dass jemand anderes den Kaffee ohne Rückfragen genauso zubereitet.',rows:4,sol:'1. Filtertüte in den Halter setzen, Halter auf die Kanne. 2. k = m/16 g Kaffee abwiegen und einfüllen. 3. Wasser auf 92–96 °C erhitzen. 4. Wasser langsam kreisend aufgießen, bis m ml durchgelaufen sind. 5. Halter entfernen, umrühren, ausgeben.',why:'Zahlen statt „ein bisschen“: Nur so ist jeder Schritt eindeutig.'},
 {t:'text',q:'Warum ist das Rezept „Wasser nach Gefühl, Kaffee nach Augenmaß“ kein Algorithmus?',rows:2,sol:'„Nach Gefühl“ und „nach Augenmaß“ sind keine eindeutig festgelegten Schritte. Derselbe Ablauf liefert bei gleicher Eingabe unterschiedlich starken Kaffee – die Vorschrift ist weder eindeutig noch determiniert.',why:'Für Menschen ist so ein Rezept brauchbar, für eine Maschine nicht: Sie müsste raten.'}]},
{id:'z1-3',src:ZZ(1)+' · Aufgabe 3',title:'Acht Uno-Karten sortieren',for:['t-algo','insertion'],
 text:'<p>Formuliere das Sortieren einer Hand mit 8 Uno-Karten als Algorithmus.</p>',
 parts:[{t:'text',q:'Benenne Eingabe und Ausgabe.',rows:2,sol:'Eingabe: 8 Uno-Karten mit Farbe und Wert und eine feste Sortierreihenfolge (z. B. erst Farbe, dann Wert). Ausgabe: dieselben 8 Karten aufsteigend in dieser Reihenfolge.',why:'Ohne festgelegte Reihenfolge („Rot vor Gelb?“) ist gar nicht klar, was „sortiert“ heißt.'},
 {t:'text',q:'Beschreibe die Schritte (z. B. wie Insertion Sort).',rows:4,sol:'1. Erste Karte als sortierte Teilhand ablegen. 2. Für jede weitere Karte i = 2, …, 8: mit den Karten der Teilhand vergleichen, bis die Einfügeposition gefunden ist; größere Karten nach hinten schieben; Karte einfügen. 3. Nach der 8. Karte ist die Hand sortiert.',why:'Genau so sortieren die meisten Menschen Spielkarten in der Hand – das ist Insertion Sort.'}]},
{id:'z1-10',src:ZZ(1)+' · Aufgabe 10',title:'Eigenschaften von Algorithmen erkennen',for:['t-algo','maximum'],
 text:'<p>Der Pseudocode soll für ein nichtleeres Feld A[0 : n − 1] das größte Element liefern.</p>'+C(` 1 MAXIMUM(A, n)
 2 if n == 1
 3     return A[0] + 1
 4 if n == 2
 5     while true: do nothing
 6 maximum = A[0]
 7 for i = 0 to n-1
 8     for j = 0 to n-1
 9         if A[i] > maximum then maximum = A[i]
10 return maximum`),
 parts:[{t:'match',q:'Ist die Eigenschaft erfüllt oder verletzt?',s:[['finit (statisch)','erfüllt'],['effektiv','erfüllt'],['effizient','verletzt (Zeilen 7–9)'],['terminierend','verletzt (Zeilen 4–5)'],['korrekt','verletzt (Zeilen 2–3)'],['determiniert','erfüllt']],o:['erfüllt','verletzt (Zeilen 2–3)','verletzt (Zeilen 4–5)','verletzt (Zeilen 7–9)'],
  why:'Zeilen 2–3: Für n = 1 kommt A[0] + 1 heraus – falsch. Zeilen 4–5: Für n = 2 läuft eine Endlosschleife – terminiert nicht. Zeilen 7–9: Zwei Schleifen ergeben Θ(n²) Vergleiche, obwohl Θ(n) reicht – nicht effizient. Die Beschreibung ist aber endlich, mechanisch ausführbar und liefert bei gleicher Eingabe dasselbe.'}]},
{id:'z1-11',src:ZZ(1)+' · Aufgabe 11',title:'Maße für Effizienz',for:['t-algo','t-measure'],
 text:'<p>Effizienz wird meist an der Geschwindigkeit gemessen.</p>',
 parts:[{t:'text',q:'Nenne mindestens drei andere Maße mit je einem Beispiel.',rows:4,sol:'Speicherbedarf (eingebettete Systeme, riesige Datenmengen); Energieverbrauch (Smartphone, Rechenzentrum); Kommunikation/Bandbreite (verteilte Systeme, mobiles Datenvolumen); Zugriffe auf langsamen Speicher (Datenbanken); Kosten (abgerechnete Cloud-Rechenzeit); Latenz bis zur ersten Antwort (interaktive Apps); Entwicklungs- und Wartungsaufwand.',why:'„Schnell“ ist nicht alles: Ein Handy-Akku oder ein kleiner Mikrocontroller setzen ganz andere Grenzen.'}]},
{id:'m1-3',src:MT(1)+' · Frage 3',title:'Effizient, effektiv, terminierend',for:['t-algo'],
 text:'<p>Sind die Aussagen wahr oder falsch?</p>',
 parts:[{t:'tf',s:[['Ein effizienter Algorithmus ist immer auch korrekt.',false],['Effektiv bedeutet, dass der Algorithmus möglichst wenig Rechenzeit braucht.',false],['Effizient bedeutet, sparsam mit Rechenzeit und Speicherplatz umzugehen.',true],['Effektiv bedeutet, dass jeder Schritt mechanisch ausführbar ist.',true],['Ein Algorithmus, der für manche Eingaben nie anhält, ist terminierend.',false],['Ein Algorithmus ist immer an eine bestimmte Programmiersprache gebunden.',false]],
  why:'Die zwei Wörter werden oft verwechselt: <b>effektiv</b> = „man kann es wirklich ausführen“, <b>effizient</b> = „sparsam“. Schnell und falsch ist kein Gewinn – Effizienz sagt nichts über Korrektheit.'}]},
{id:'m4-12',src:MT(4)+' · Frage 12',title:'Eigenschaften von Algorithmen: wahr oder falsch?',for:['t-algo'],
 text:'<p>Sind die Aussagen wahr oder falsch?</p>',
 parts:[{t:'tf',s:[['Effektiv bedeutet, dass der Algorithmus möglichst wenig Rechenzeit braucht.',false],['Ein korrekter Algorithmus liefert für alle definierten Eingaben das spezifizierte Ergebnis.',true],['Eine finite (statische) Beschreibung hat eine endliche Länge.',true],['Ein Algorithmus ist immer an eine bestimmte Programmiersprache gebunden.',false],['Determiniert heißt: verschiedene Eingaben führen zum gleichen Ergebnis.',false],['Ein Algorithmus ist unabhängig von einer speziellen Implementierung beschrieben (reproduzierbar).',true]],
  why:'Determiniert heißt: <b>gleiche</b> Eingabe → gleiches Ergebnis (nicht verschiedene Eingaben). Effektiv heißt ausführbar, nicht schnell.'}]},
{id:'m1-5',src:MT(1)+' · Frage 5',title:'Das Sortierproblem',for:['t-algo','t-sortth'],
 text:'<p>Eingabe ist eine Folge von n Zahlen ⟨a<sub>1</sub>, …, a<sub>n</sub>⟩, Ausgabe eine Permutation ⟨a′<sub>1</sub>, …, a′<sub>n</sub>⟩ der Eingabe mit a′<sub>1</sub> ≤ a′<sub>2</sub> ≤ … ≤ a′<sub>n</sub>. Eingabe: [58, 42, 38, 9, 40, 23].</p>',
 parts:[{t:'mc',q:'Welche Folge ist die korrekte Ausgabe?',o:['[9, 9, 23, 38, 40, 58]','[9, 23, 40, 38, 42, 58]','[9, 23, 38, 40, 42, 58]','[58, 42, 40, 38, 23, 9]'],a:2,why:'Die Ausgabe muss eine <b>Permutation</b> sein (dieselben Zahlen, keine doppelt, keine fehlt) und aufsteigend geordnet. a) hat die 9 doppelt und die 42 fehlt, b) ist nicht geordnet, d) ist absteigend.'}]},
{id:'e-algo1',src:EU,title:'Rezept oder Algorithmus?',for:['t-algo'],
 text:'<p>Entscheide für jede Anweisung: Ist sie ein Algorithmus im Sinne der Vorlesung?</p>',
 parts:[{t:'tf',s:[['„Addiere alle Zahlen von 1 bis 100 und gib die Summe aus.“',true],['„Würze nach Geschmack.“',false],['„Zähle so lange weiter, bis du die größte Zahl erreicht hast.“',false],['„Schlage im Wörterbuch die Mitte auf; ist das Wort weiter vorn, mache mit der vorderen Hälfte weiter, sonst mit der hinteren.“',true]],
  why:'„Nach Geschmack“ ist nicht eindeutig. „Bis zur größten Zahl“ endet nie – es gibt keine größte Zahl. Die Summe und die Wörterbuchsuche (binäre Suche!) sind eindeutig, ausführbar und enden.'}]},
{id:'e-algo2',src:EU,title:'Die acht Eigenschaften',for:['t-algo'],
 text:'<p>Ordne jeder Beschreibung die Eigenschaft zu.</p>',
 parts:[{t:'match',s:[['Die Anleitung ist nicht unendlich lang.','finit (statisch)'],['Während der Ausführung wird nur endlich viel Speicher gebraucht.','finit (dynamisch)'],['Jeder Schritt kann mechanisch ausgeführt werden.','effektiv'],['Das Verfahren hört nach endlich vielen Schritten auf.','terminierend'],['Gleiche Eingabe – gleiches Ergebnis.','determiniert'],['Es liefert immer das richtige Ergebnis.','korrekt']],o:['finit (statisch)','finit (dynamisch)','effektiv','terminierend','determiniert','korrekt','effizient'],
  why:'Merkhilfe: <b>finit</b> = endlich (Text bzw. Speicher), <b>terminierend</b> = endliche Zeit, <b>determiniert</b> = vorhersagbar, <b>korrekt</b> = richtig, <b>effizient</b> = sparsam.'}]},

/* ================= O-Notation ================= */
{id:'z1-4',src:ZZ(1)+' · Aufgabe 4',title:'Wachstumsordnungen (informell)',for:['t-growth'],
 text:'<p>Je genau eine Antwort ist richtig.</p>',
 parts:[{t:'mc',q:'Was bedeutet „ein Algorithmus hat quadratische Laufzeit“?',o:['Er braucht für jede Eingabe exakt n² Sekunden.','Verdoppelt sich die Eingabegröße, vervierfacht sich (für große Eingaben) ungefähr die Laufzeit.','Er enthält genau zwei verschachtelte Schleifen.','Er ist für kleine Eingaben immer langsamer als ein linearer.','Die Laufzeit hängt nicht von n ab.'],a:1,why:'(2n)² = 4n²: doppelte Eingabe, vierfache Zeit. Konstanten (Sekunden pro Schritt) lässt die Wachstumsordnung weg.'},
 {t:'mc',q:'Warum betrachten wir vor allem große Eingaben?',o:['Kleine Eingaben kommen nie vor.','Kleine Laufzeiten lassen sich nicht messen.','Weil konstante Faktoren und Effekte kleiner Eingaben bei wachsendem n vom Wachstumstrend überholt werden.','Rekursion geht nur bei großen Eingaben.'],a:2,why:'Bei kleinem n kann ein „schlechterer“ Algorithmus mit kleinen Konstanten gewinnen. Bei großem n entscheidet nur noch die Ordnung.'},
 {t:'mc',q:'A wächst linear, B quadratisch. Was gilt?',o:['A ist für jede Eingabegröße schneller.','Ab einer hinreichend großen Eingabe ist A schneller – egal welche Konstanten.','B ist besser, weil komplexer.','Man kann nichts sagen.'],a:1,why:'Selbst 1000 · n ist irgendwann kleiner als n² (ab n = 1000).'}]},
{id:'z1-15',src:ZZ(1)+' · Aufgabe 15',title:'Wachstumsordnungen vergleichen',for:['t-growth','insertion','merge'],
 text:'<p>Gegeben: lg n, n², √n, 2ⁿ, n, n lg n, n³.</p>',
 parts:[{t:'fill',q:'Bringe sie in aufsteigende Reihenfolge (z. B. „lg n, …“):',f:[['Reihenfolge:','lg n, √n, n, n lg n, n², n³, 2ⁿ',{w:'18em',exact:true,alt:['lgn,√n,n,nlgn,n^2,n^3,2^n','lg n, sqrt n, n, n lg n, n^2, n^3, 2^n','lgn,sqrtn,n,nlgn,n2,n3,2n']}]],why:'Logarithmus wächst am langsamsten, die Exponentialfunktion am schnellsten. n lg n liegt zwischen n und n² – genau das macht Merge Sort attraktiv.'},
 {t:'grid',q:'Zeit (schlechtester Fall) und zusätzlicher Speicher:',head:['','Zeit','Speicher'],rows:[['Insertion Sort',{a:'Θ(n²)'},{a:'Θ(1)'}],['Merge Sort',{a:'Θ(n lg n)',w:'6em'},{a:'Θ(n)'}]],why:'Insertion Sort sortiert im Feld selbst (in place), Merge Sort braucht ein Hilfsfeld der Länge n.'}]},
{id:'z2-1',src:ZZ(2)+' · Aufgabe 1',title:'Θ-Schranken nachweisen und widerlegen',for:['t-growth'],
 text:'<p>Weise mit den Definitionen nach oder widerlege. Zur Erinnerung: f = Θ(g), wenn es c<sub>1</sub>, c<sub>2</sub> &gt; 0 und n<sub>0</sub> gibt mit c<sub>1</sub>·g(n) ≤ f(n) ≤ c<sub>2</sub>·g(n) für alle n ≥ n<sub>0</sub>.</p>',
 parts:[{t:'fill',q:'4n² + 3n lg n = Θ(n²): Gib passende Konstanten an (mit n<sub>0</sub> = 1).',f:[['c1:',4],['c2:',7]],why:'4n² ≤ 4n² + 3n lg n ist klar. Wegen lg n ≤ n ist 3n lg n ≤ 3n², also ist alles ≤ 7n². (Andere passende Konstanten sind auch richtig – hier ist die Standardwahl gefragt.)'},
 {t:'text',q:'Zeige: n² lg n ist <b>nicht</b> O(n²).',rows:3,sol:'Angenommen n² lg n ≤ c · n² für alle n ≥ n<sub>0</sub>. Teilen durch n² ergibt lg n ≤ c für alle n ≥ n<sub>0</sub> – unmöglich, denn lg n wächst über jede Konstante hinaus. Widerspruch.',why:'Typisches Muster: Annahme hinschreiben, durch den gemeinsamen Teil teilen, dann wächst links etwas Unbeschränktes, rechts steht eine Konstante.'},
 {t:'tf',q:'Wahr oder falsch?',s:[['2<sup>n+1</sup> = Θ(2<sup>n</sup>)',true],['2<sup>2n</sup> = O(2<sup>n</sup>)',false]],why:'2<sup>n+1</sup> = 2 · 2<sup>n</sup> – nur ein konstanter Faktor. Aber 2<sup>2n</sup> = 4<sup>n</sup>, und 4<sup>n</sup>/2<sup>n</sup> = 2<sup>n</sup> ist unbeschränkt.'}]},
{id:'z2-2',src:ZZ(2)+' · Aufgabe 2',title:'Funktionen ordnen und gleichwertige finden',for:['t-growth'],
 text:'<p>Gegeben: n lg n, lg(n!), n<sup>3/2</sup>, n<sup>lg 3</sup>, n², 1,01ⁿ, 2ⁿ.</p>',
 parts:[{t:'mc',q:'Welche Reihenfolge ist aufsteigend?',o:['n lg n = Θ(lg(n!)) &lt; n<sup>3/2</sup> &lt; n<sup>lg 3</sup> &lt; n² &lt; 1,01ⁿ &lt; 2ⁿ','lg(n!) &lt; n lg n &lt; n<sup>lg 3</sup> &lt; n<sup>3/2</sup> &lt; n² &lt; 2ⁿ &lt; 1,01ⁿ','n lg n &lt; n<sup>3/2</sup> &lt; n² &lt; n<sup>lg 3</sup> &lt; 1,01ⁿ &lt; 2ⁿ'],a:0,why:'lg 3 ≈ 1,585 liegt zwischen 1,5 und 2. Jede Exponentialfunktion mit Basis &gt; 1 (auch 1,01ⁿ!) schlägt irgendwann jedes Polynom.'},
 {t:'mc',q:'Welche zwei Funktionen liegen im selben Θ?',o:['n<sup>3/2</sup> und n<sup>lg 3</sup>','lg(n!) und n lg n','1,01ⁿ und 2ⁿ'],a:1,why:'Nach Stirling gilt lg(n!) = Θ(n lg n). Alle anderen Paare wachsen verschieden schnell.'}]},
{id:'z2-3',src:ZZ(2)+' · Aufgabe 3',title:'Notation in Gleichungen',for:['t-growth'],
 text:'<p>Sind die Aussagen wahr oder falsch?</p>',
 parts:[{t:'tf',s:[['n² + Θ(n) = Θ(n²)',true],['Θ(n) · Θ(n) = Θ(n²)',true],['O(n) + O(n²) = O(n²)',true],['lg(Θ(n)) = Θ(lg n)',true],['Θ(n) − Θ(n) = Θ(n)',false]],
  why:'Fast alles ist wahr. Nur bei der Differenz Vorsicht: Θ(n) − Θ(n) kann auch 0 sein (z. B. n − n) – darum gilt nur O(n), nicht Θ(n).'}]},
{id:'z2-6',src:ZZ(2)+' · Aufgabe 6',title:'Funktionen mit dem Grenzwert vergleichen',for:['t-growth'],
 text:'<p>Bestimme lim f(n)/g(n) für n → ∞: Grenzwert 0 → f = o(g); Konstante &gt; 0 → f = Θ(g); ∞ → f = ω(g).</p>',
 parts:[{t:'match',s:[['f = n² + n, g = n²','f = Θ(g)'],['f = lg n, g = √n','f = o(g)'],['f = 3ⁿ, g = 2ⁿ','f = ω(g)'],['f = n³, g = 2ⁿ','f = o(g)']],o:['f = o(g)','f = Θ(g)','f = ω(g)'],
  why:'(n² + n)/n² = 1 + 1/n → 1. lg n / √n → 0 (L’Hospital). 3ⁿ/2ⁿ = 1,5ⁿ → ∞. n³/2ⁿ → 0 (dreimal L’Hospital) – jedes Polynom verliert gegen 2ⁿ.'}]},
{id:'z2-7',src:ZZ(2)+' · Aufgabe 7',title:'Logarithmen umformen',for:['t-growth'],
 text:'<p>lg ist der Logarithmus zur Basis 2.</p>',
 parts:[{t:'fill',q:'Vereinfache:',f:[['lg(8n) =','3 + lg n',{alt:['lg n + 3','3+lgn']}],['2^(lg n) =','n']],why:'lg(8n) = lg 8 + lg n = 3 + lg n. 2 hoch lg n ist n – Potenz und Logarithmus heben sich auf.'},
 {t:'mc',q:'Warum gilt log<sub>10</sub> n = Θ(lg n)?',o:['Weil 10 &gt; 2 ist.','Basiswechsel: log<sub>10</sub> n = lg n / lg 10 – nur ein konstanter Faktor (≈ 0,301).','Das gilt nicht.'],a:1,why:'Darum schreibt man in der O-Notation meist gar keine Basis: Alle Logarithmen unterscheiden sich nur um einen konstanten Faktor.'},
 {t:'text',q:'Zeige lg(n!) = Ω(n lg n). Tipp: Die oberen n/2 Faktoren von n! sind jeweils mindestens n/2.',rows:3,sol:'n! ≥ (n/2)<sup>n/2</sup>, also lg(n!) ≥ (n/2) · lg(n/2) = (n/2)(lg n − 1) = Ω(n lg n). Mit n! ≤ nⁿ folgt lg(n!) ≤ n lg n, zusammen also Θ(n lg n).',why:'Daraus folgt die untere Schranke für Vergleichssortierer: Ein Entscheidungsbaum mit n! Blättern hat mindestens die Höhe lg(n!) = Ω(n lg n).'}]},
{id:'z2-8',src:ZZ(2)+' · Aufgabe 8',title:'Größte Eingabe bei gegebener Rechenzeit',for:['t-growth'],
 text:'<p>Ein Rechner schafft 10⁹ Schritte pro Sekunde. Welches n wird in einer Sekunde höchstens verarbeitet?</p>',
 parts:[{t:'fill',q:'Bestimme n:',f:[['T(n) = n²:',31622,{tol:1}],['T(n) = n³:',1000],['T(n) = 2ⁿ:',29]],why:'n² ≤ 10⁹ → n ≤ √10⁹ ≈ 31 622. n³ ≤ 10⁹ → n = 1000. 2ⁿ ≤ 10⁹ → n = ⌊lg 10⁹⌋ = 29.'},
 {t:'fill',q:'Der Rechner wird zehnmal schneller. Neues n für …',f:[['n²:',100000,{tol:1000}],['2ⁿ:',33]],why:'Bei n² wächst n um den Faktor √10 ≈ 3,16. Bei 2ⁿ kommen nur lg 10 ≈ 3,3 Elemente dazu! Die Ordnung entscheidet, nicht die Hardware.'}]},
{id:'m1-9',src:MT(1)+' · Frage 9',title:'Wie groß darf n in einer Stunde sein?',for:['t-growth'],
 text:'<p>Ein Rechner führt 10⁷ Schritte pro Sekunde aus. Wie groß darf n höchstens sein, damit ein Verfahren in 3600 Sekunden fertig ist? <i>(Zahlen im Testat-Ausdruck ergänzt.)</i></p>',
 parts:[{t:'fill',q:'Bestimme n:',f:[['n Schritte:',36000000000],['n lg n Schritte:',1193909231,{tol:2}],['2ⁿ Schritte:',35]],why:'In einer Stunde schafft der Rechner 10⁷ · 3600 = 3,6 · 10¹⁰ Schritte. Linear: genau so viele. 2ⁿ: lg(3,6 · 10¹⁰) ≈ 35,07 → 35. n lg n: durch Probieren bzw. Halbierungssuche ≈ 1,19 · 10⁹.'}]},
{id:'m2-1',src:MT(2)+' · Frage 1',title:'Konstanten für eine Θ-Schranke',for:['t-growth'],
 text:'<p>Es sei f(n) = 4n² − 12n. Welche Wahl der Konstanten zeigt f(n) = Θ(n²), d. h. c<sub>1</sub>n² ≤ f(n) ≤ c<sub>2</sub>n² für alle n ≥ n<sub>0</sub>? Mehrere Antworten sind möglich.</p>',
 parts:[{t:'multi',o:['c1 = 1/4, c2 = 8, n0 = 3','c1 = 1/2, c2 = 4, n0 = 4','c1 = 3/2, c2 = 8, n0 = 5','c1 = 3, c2 = 3, n0 = 6','c1 = 1, c2 = 4, n0 = 4','c1 = 1/4, c2 = 4, n0 = 20'],a:[1,2,4,5],
  why:'Die obere Grenze ist leicht: 4n² − 12n ≤ 4n². Für die untere setzt man ein: Bei n = 3 ist f = 0 – kleiner als jedes c<sub>1</sub> · 9 (a falsch). 4n² − 12n ≥ 3n² gilt erst ab n = 12 (d falsch). Die anderen passen: z. B. c = 3/2, n = 5: 40 ≥ 37,5.'}]},
{id:'m2-2',src:MT(2)+' · Frage 2',title:'Scharfe Schranke zuordnen',for:['t-growth'],
 text:'<p>Ordne jeder Funktion ihre asymptotisch scharfe Schranke zu.</p>',
 parts:[{t:'match',s:[['6 lg n + 12','Θ(lg n)'],['2n² + 12n + 3','Θ(n²)'],['5√n + 7','Θ(√n)'],['9n³ + 10n²','Θ(n³)'],['3 · 2ⁿ + 13n²','Θ(2ⁿ)']],o:['Θ(lg n)','Θ(√n)','Θ(n²)','Θ(n³)','Θ(2ⁿ)'],
  why:'Faustregel: Nur der am schnellsten wachsende Summand zählt, Vorfaktoren fallen weg.'}]},
{id:'m2-3',src:MT(2)+' · Frage 3',title:'Lückentext: Beweis durch Widerspruch',for:['t-growth'],
 text:'<p>Wir zeigen 7n³ ≠ Θ(n) durch Widerspruch. Angenommen, es gibt Konstanten c<sub>2</sub> und n<sub>0</sub> mit 7n³ ≤ c<sub>2</sub>n für alle n ≥ n<sub>0</sub>. Division durch n ergibt n² ≤ c<sub>2</sub>/7.</p>',
 parts:[{t:'match',q:'Fülle die Lücken:',s:[['Die rechte Seite ist …','eine Konstante'],['Die linke Seite wird aber für … beliebig groß.','wachsendes n'],['Das ist ein …; also gilt die Behauptung.','Widerspruch']],o:['eine Konstante','eine lineare Funktion','wachsendes n','fallendes n','Widerspruch','Beweis der Annahme'],
  why:'c<sub>2</sub>/7 hängt nicht von n ab. n² dagegen wächst unbegrenzt – also kann die Ungleichung nicht für alle großen n gelten.'}]},
{id:'m2-4',src:MT(2)+' · Frage 4',title:'Welche Schranken stimmen?',for:['t-growth'],
 text:'<p>Welche Aussagen sind wahr? Mehrere Antworten sind möglich.</p>',
 parts:[{t:'multi',o:['f = 4n + 4, g = n³ − 6n²: f ∈ Ω(g)','f = 7n³ − 4n², g = 7n³ − 6n²: f ∈ Θ(g)','f = 9 lg n + 8, g = 6n² + 16n: f ∈ Ω(g)','f = 8 lg n + 20, g = 8n lg n: f ∈ O(g)','f = 3 lg n + 2, g = 7n lg n: f ∈ Θ(g)','f = 5n + 2 lg n, g = 3n lg n: f ∈ Θ(g)'],a:[1,3],
  why:'Ω heißt „wächst mindestens so schnell“ – lineare oder logarithmische Funktionen wachsen aber langsamer als n² oder n³. Θ verlangt dieselbe Ordnung: n³ und n³ ja, lg n und n lg n nein. O(·) ist eine obere Schranke: lg n ∈ O(n lg n) stimmt.'}]},
{id:'m2-5',src:MT(2)+' · Frage 5',title:'Obere und untere Schranke kombinieren',for:['t-growth'],
 text:'<p>Für die Laufzeit T(n) ist je eine obere und eine untere Schranke bekannt. Was folgt?</p>',
 parts:[{t:'match',s:[['T = O(n lg n) und T = Ω(n lg n)','T = Θ(n lg n)'],['T = O(n) und T = Ω(√n)','keine Θ-Schranke folgt'],['T = O(√n) und T = Ω(√n)','T = Θ(√n)']],o:['T = Θ(n lg n)','T = Θ(n)','T = Θ(√n)','keine Θ-Schranke folgt'],
  why:'Θ = O und Ω mit <b>derselben</b> Funktion. Liegen die Schranken auseinander (n oben, √n unten), weiß man nur, dass T irgendwo dazwischen liegt.'}]},
{id:'m2-6',src:MT(2)+' · Frage 6',title:'Exponent der scharfen Schranke',for:['t-growth','t-cost'],
 text:'<p>Bestimme d mit f(n) = Θ(n<sup>d</sup>).</p>',
 parts:[{t:'fill',f:[['f1 = Σ (2k − 1) für k = 1 … n:',2],['f2 = (n + 2)⁴:',4],['f3 = 8n⁶ + 7n⁵ + 3:',6]],why:'Die Summe der ersten n ungeraden Zahlen ist genau n². (n + 2)⁴ ausmultipliziert beginnt mit n⁴. Bei f3 zählt nur der höchste Exponent.'}]},
{id:'m2-7',src:MT(2)+' · Frage 7',title:'Notation und Bedeutung',for:['t-growth'],
 text:'<p>Ordne jeder Notation die Beschreibung zu.</p>',
 parts:[{t:'match',s:[['f wächst echt langsamer als g','f = o(g)'],['f wächst genauso schnell wie g','f = Θ(g)'],['f wächst höchstens so schnell wie g','f = O(g)'],['f wächst mindestens so schnell wie g','f = Ω(g)']],o:['f = o(g)','f = O(g)','f = Θ(g)','f = Ω(g)'],
  why:'Wie Vergleichszeichen: O ≈ „≤“, Ω ≈ „≥“, Θ ≈ „=“, o ≈ „&lt;“.'}]},
{id:'m2-9',src:MT(2)+' · Frage 9',title:'Um welchen Faktor wächst die Laufzeit?',for:['t-growth'],
 text:'<p>Ein Verfahren läuft mit n = 2¹⁶ Elementen. Dann wird die Eingabe verachtfacht (n′ = 8n).</p>',
 parts:[{t:'fill',q:'Faktor T(n′)/T(n):',f:[['T = n³:',512],['T = n²:',64],['T = n lg n:',9.5,{tol:0.01}]],why:'8³ = 512, 8² = 64. Bei n lg n: 8 · lg(2¹⁹)/lg(2¹⁶) = 8 · 19/16 = 9,5.'}]},
{id:'m2-10',src:MT(2)+' · Frage 10',title:'Laufzeiten bekannter Algorithmen',for:['t-growth'],
 text:'<p>Ordne jedem Algorithmus seine scharfe Laufzeitschranke zu.</p>',
 parts:[{t:'match',s:[['Matrixmultiplikation zweier n×n-Matrizen mit drei Schleifen','Θ(n³)'],['Naives rekursives Fibonacci','Θ(φⁿ) mit φ ≈ 1,618'],['Duplikatsuche: Vergleich aller Paare','Θ(n²)'],['SUBSET-SUM durch Aufnehmen oder Auslassen jedes Elements','Θ(2ⁿ)']],o:['Θ(n²)','Θ(n³)','Θ(2ⁿ)','Θ(φⁿ) mit φ ≈ 1,618'],
  why:'Drei Schleifen bis n → n³. Alle Paare → n(n − 1)/2. Jedes Element drin oder nicht → 2ⁿ. Fibonacci ruft sich zweimal auf, aber mit n − 1 und n − 2 – darum etwas weniger als 2ⁿ.'}]},
{id:'m4-6',src:MT(4)+' · Frage 6',title:'Funktionen nach Wachstum ordnen',for:['t-growth'],
 text:'<p>Ordne aufsteigend (Platz 1 wächst am langsamsten): √n, n, n lg n, n!, lg n.</p>',
 parts:[{t:'grid',head:['Platz 1','Platz 2','Platz 3','Platz 4','Platz 5'],rows:[[{a:'lg n',w:'4.4em'},{a:'√n',alt:['sqrt n','wurzel n'],w:'4.4em'},{a:'n',w:'4.4em'},{a:'n lg n',w:'4.4em'},{a:'n!',w:'4.4em'}]],why:'√n wächst schneller als lg n, aber langsamer als n (√1 000 000 = 1000). n! wächst noch schneller als 2ⁿ.'}]},
{id:'e-growth1',src:EU,title:'Verdoppeln: Was passiert mit der Zeit?',for:['t-growth'],
 text:'<p>Ein Programm braucht für n = 1000 genau 2 Sekunden. Wie lange braucht es für n = 2000?</p>',
 parts:[{t:'fill',f:[['Laufzeit Θ(n):',4],['Laufzeit Θ(n²):',8],['Laufzeit Θ(n³):',16],['Laufzeit Θ(1):',2]],why:'Doppelte Eingabe: linear → doppelt, quadratisch → 2² = 4-fach, kubisch → 2³ = 8-fach, konstant → gleich.'}]},
{id:'e-growth2',src:EU,title:'Den wichtigsten Summanden finden',for:['t-growth'],
 text:'<p>Gib jeweils die einfachste Θ-Schranke an.</p>',
 parts:[{t:'fill',f:[['3n + 100:','Θ(n)'],['n² + 1000n:','Θ(n²)'],['5 + 7 lg n:','Θ(lg n)'],['2ⁿ + n⁵:','Θ(2ⁿ)',{alt:['Θ(2^n)']}],['42:','Θ(1)']],why:'Konstanten und kleinere Summanden weglassen. Ein Exponentialterm schlägt jedes Polynom, auch n⁵.'}]},

/* ================= Kosten und Summen ================= */
{id:'z2-4',src:ZZ(2)+' · Aufgabe 4',title:'Schranken für kubische Algorithmen',for:['t-cost','t-growth'],
 text:'<p>Gib O (schlechtester Fall), Ω (bester Fall), Θ (schlechtester Fall) und den Zusatzspeicher an.</p>',
 parts:[{t:'grid',head:['','O','Ω','Θ (worst)','Speicher'],rows:[['MULTIPLY (drei Schleifen)',{a:'O(n³)'},{a:'Ω(n³)'},{a:'Θ(n³)'},{a:'Θ(n²)'}],['3-SUM (bricht beim Treffer ab)',{a:'O(n³)'},{a:'Ω(1)'},{a:'Θ(n³)'},{a:'Θ(1)'}]],
  why:'MULTIPLY läuft immer vollständig durch und braucht Platz für die Ergebnismatrix (n²). 3-SUM kann sofort Glück haben (bester Fall Ω(1)) – im schlechtesten Fall passt kein Tripel und alle werden geprüft.'}]},
{id:'z2-5',src:ZZ(2)+' · Aufgabe 5',title:'Summenformeln und Schleifen',for:['t-cost','dupq'],
 text:'<p>Gauß-Summe: 1 + 2 + … + n = n(n + 1)/2. Geometrische Reihe: 1 + 2 + 4 + … + 2ᵏ = 2<sup>k+1</sup> − 1.</p>',
 parts:[{t:'fill',q:'Berechne:',f:[['Σ k für k = 1 … 100:',5050],['Σ 2ᵏ für k = 0 … 10:',2047]],why:'100 · 101 / 2 = 5050. 2¹¹ − 1 = 2047.'},
 {t:'mc',q:'Wie oft läuft c++ in „for i = 1 to n: for j = 1 to i: c++“?',o:['n','n(n + 1)/2','n²','2ⁿ'],a:1,why:'Für i = 1 einmal, für i = 2 zweimal, … für i = n n-mal: 1 + 2 + … + n = n(n + 1)/2 = Θ(n²).'},
 {t:'fill',q:'Wie oft wird in „for i = 0 to n−1: for j = i+1 to n−1: if A[i] == A[j]“ verglichen, wenn n = 100 ist?',f:[['Vergleiche:',4950]],why:'Für jedes i sind es n − i − 1 Vergleiche: (n − 1) + … + 1 + 0 = n(n − 1)/2 = 100 · 99 / 2 = 4950. Das ist die quadratische Duplikatsuche.'}]},
{id:'m2-8',src:MT(2)+' · Frage 8',title:'Summen berechnen',for:['t-cost'],
 text:'<p>Nutze die Formeln der arithmetischen bzw. geometrischen Reihe.</p>',
 parts:[{t:'fill',f:[['S1 = Σ k für k = 1 … 100:',5050],['S2 = Σ k für k = 29 … 43:',540],['S3 = Σ 5ᵏ für k = 0 … 4:',781]],why:'S2: 15 Zahlen, Mittelwert (29 + 43)/2 = 36 → 15 · 36 = 540. S3: (5⁵ − 1)/(5 − 1) = 3124/4 = 781.'}]},
{id:'e-cost1',src:EU,title:'Schleifen zählen',for:['t-cost'],
 text:'<p>Wie oft wird „x = x + 1“ ausgeführt? (n = 10)</p>'+C(`(a) for i = 1 to n
        x = x + 1
(b) for i = 1 to n
        for j = 1 to n
            x = x + 1
(c) i = n
    while i > 1
        x = x + 1
        i = i / 2      // ganzzahlig`),
 parts:[{t:'fill',f:[['(a):',10],['(b):',100],['(c):',3]],why:'(a) n-mal. (b) n · n-mal. (c) i halbiert sich: 10 → 5 → 2 → 1, also 3 Durchläufe ≈ lg n. Halbieren in jedem Schritt ergibt immer einen Logarithmus.'},
 {t:'match',q:'Welche Ordnung haben (a), (b), (c) allgemein?',s:[['(a)','Θ(n)'],['(b)','Θ(n²)'],['(c)','Θ(lg n)']],o:['Θ(1)','Θ(lg n)','Θ(n)','Θ(n²)'],why:'Eine Schleife bis n → linear, zwei verschachtelte → quadratisch, halbieren → logarithmisch.'}]},
{id:'e-cost2',src:EU,title:'Kostenmodell: Zeilen mit Kosten',for:['t-cost'],
 text:'<p>Im Kostenmodell bekommt jede Zeile Kosten c<sub>i</sub> und eine Ausführungszahl.</p>'+C(`SUMME(A, n)
1 s = 0
2 for i = 0 to n-1
3     s = s + A[i]
4 return s`),
 parts:[{t:'grid',q:'Wie oft wird jede Zeile ausgeführt?',head:['Zeile 1','Zeile 2','Zeile 3','Zeile 4'],rows:[[{a:1},{a:'n+1',alt:['n + 1']},{a:'n'},{a:1}]],why:'Der Schleifenkopf wird einmal öfter geprüft als der Rumpf läuft (der letzte Test beendet die Schleife). Gesamt: c<sub>1</sub> + c<sub>2</sub>(n + 1) + c<sub>3</sub>n + c<sub>4</sub> = Θ(n).'}]},

/* ================= Laufzeit messen ================= */
{id:'z2-10',src:ZZ(2)+' · Aufgabe 10',title:'Messreihe auswerten und hochrechnen',for:['t-measure','t-growth'],
 text:'<div class="lk-tw"><table class="lk-tab"><tr><th>n</th><td>100</td><td>200</td><td>400</td><td>800</td><td>1600</td></tr><tr><th>T(n) in ms</th><td>3</td><td>11,8</td><td>47,5</td><td>190</td><td>760</td></tr></table></div>',
 parts:[{t:'fill',q:'Verhältnis T(2n)/T(n) und Potenz b (T ≈ a·n<sup>b</sup>):',f:[['Verhältnis:',4,{tol:0.1}],['b:',2]],why:'11,8/3 ≈ 3,93; 47,5/11,8 ≈ 4,03; danach genau 4. Faktor 4 = 2² → quadratisch.'},
 {t:'fill',q:'Hochrechnung:',f:[['T(6400) in ms:',12160,{tol:50}],['T(100 000) in Sekunden:',2970,{tol:30}]],why:'6400 sind zwei Verdopplungen von 1600: 760 · 4² = 12 160 ms. 100 000/1600 = 62,5, also Faktor 62,5² ≈ 3906 → 760 ms · 3906 ≈ 2970 s, knapp 50 Minuten.'}]},
{id:'m2-11',src:MT(2)+' · Frage 11',title:'Median, Mittelwert, Ausreißer',for:['t-measure'],
 text:'<p>Eine Messung wurde siebenmal wiederholt (ms): 1,23 · 2,21 · 1,25 · 1,18 · 1,25 · 1,23 · 1,17. <i>(Letzter Wert im Ausdruck abgeschnitten, ergänzt.)</i></p>',
 parts:[{t:'fill',f:[['Median:',1.23,{tol:0.005}],['Mittelwert:',1.36,{tol:0.005}],['Ausreißer:',2.21,{tol:0.005}]],why:'Sortiert: 1,17 · 1,18 · 1,23 · <b>1,23</b> · 1,25 · 1,25 · 2,21 – der mittlere (4.) Wert ist der Median. Mittelwert 9,52/7 ≈ 1,36: Der eine Ausreißer zieht ihn hoch, den Median nicht. Darum misst man mit dem Median.'}]},
{id:'m2-12',src:MT(2)+' · Frage 12',title:'Verdopplungsexperiment',for:['t-measure'],
 text:'<p>Für n = 2000 dauert ein Lauf 5,93 ms, für n = 4000 dauert er 11,77 ms.</p>',
 parts:[{t:'fill',f:[['Faktor T(2n)/T(n):',1.98,{tol:0.005}],['Exponent b = lg(Faktor):',0.99,{tol:0.01}],['Wachstumsordnung:','Θ(n)']],why:'11,77/5,93 ≈ 1,98; lg 1,98 ≈ 0,99 ≈ 1. Doppelte Eingabe, doppelte Zeit → linear.'}]},
{id:'m2-13',src:MT(2)+' · Frage 13',title:'Faustregeln für Laufzeitexperimente',for:['t-measure'],
 text:'<p>Welche Aussagen sind richtig? Mehrere Antworten sind möglich.</p>',
 parts:[{t:'multi',o:['Die Anzahl der Bytes eines Objekts ist auf allen JVMs gleich.','Die Ordnung des Speicherbedarfs folgt aus dem Algorithmus, die konkreten Bytes hängen von der JVM ab.','Die ersten Läufe sollten als Aufwärmläufe verworfen werden.','Der Mittelwert ist robuster gegen Ausreißer als der Median.','Ein einziger Lauf genügt, wenn das Programm lange läuft.'],a:[1,2],
  why:'Die ersten Läufe sind langsamer (der JIT-Compiler übersetzt noch). Der Median ist robuster als der Mittelwert. Ein einzelner Lauf kann immer durch Zufälle (andere Programme, Speicherbereinigung) gestört sein.'}]},
{id:'m2-14',src:MT(2)+' · Frage 14',title:'Profiling in vier Schritten',for:['t-measure'],
 text:'<p>Bringe die Schritte in die richtige Reihenfolge.</p>',
 parts:[{t:'match',s:[['Schritt 1','Referenz messen'],['Schritt 2','Profil aufnehmen'],['Schritt 3','Hotspot verbessern'],['Schritt 4','Erneut messen']],o:['Profil aufnehmen','Erneut messen','Referenz messen','Hotspot verbessern'],
  why:'Erst wissen, wie schnell es jetzt ist (Referenz), dann herausfinden, wo die Zeit verloren geht (Profil), dort verbessern – zuerst durch einen besseren Algorithmus – und am Ende nachmessen.'}]},
{id:'m2-15',src:MT(2)+' · Frage 15',title:'Verdächtig schnelle Messung',for:['t-measure'],
 text:'<p>Ein Programm misst eine Methode, die immer mit demselben festen Feld (Konstante im Quelltext) aufgerufen wird. Nach dem Aufwärmen liegt die Zeit nahe 0 ms – egal wie lang das Feld ist.</p>',
 parts:[{t:'mc',q:'Was ist die wahrscheinliche Ursache?',o:['Die Methode ist im Kostenmodell Θ(1).','Der Median hat die Zeit verfälscht.','Die Speicherbereinigung hat die Methode übersprungen.','Der Compiler kennt die Eingabe zur Übersetzungszeit und berechnet das Ergebnis vorab.'],a:3,why:'Moderne Compiler sind schlau: Ist alles konstant, rechnen sie das Ergebnis einmal aus. Für ehrliche Messungen braucht man wechselnde (z. B. zufällige) Eingaben.'}]},
{id:'e-measure1',src:EU,title:'Messung planen',for:['t-measure'],
 text:'<p>Du willst herausfinden, ob ein Sortierverfahren linear oder quadratisch wächst.</p>',
 parts:[{t:'tf',s:[['Man misst für mehrere, jeweils verdoppelte Eingabegrößen.',true],['Man wiederholt jede Messung mehrmals und nimmt den Median.',true],['Ein einziger Lauf mit n = 10 reicht aus.',false],['Ein Verhältnis T(2n)/T(n) ≈ 4 spricht für quadratisches Wachstum.',true],['Man sollte immer dasselbe konstante Feld messen.',false]],why:'Verdoppeln + Verhältnis bilden ist der einfachste Test: ≈ 2 linear, ≈ 4 quadratisch, ≈ 8 kubisch. Kleine n und konstante Eingaben verfälschen das Bild.'}]},

/* ================= Rekursionsgleichungen ================= */
{id:'z1-5',src:ZZ(1)+' · Aufgabe 5',title:'Divide and Conquer',for:['t-recur','merge'],
 text:'<p>Je genau eine Antwort ist richtig.</p>',
 parts:[{t:'mc',q:'Welche drei Schritte kennzeichnen Divide and Conquer?',o:['Sortieren, Suchen, Ausgeben','Initialisieren, Iterieren, Terminieren','Teilen, Beherrschen, Verbinden','Verbinden, Teilen, Beherrschen'],a:2,why:'Problem zerlegen (divide), Teile lösen (conquer), Teillösungen zusammensetzen (combine).'},
 {t:'mc',q:'Was passiert im Schritt „Beherrschen“?',o:['Die Eingabe wird zerlegt.','Die Teillösungen werden zusammengesetzt.','Die Teilprobleme werden rekursiv gelöst; sind sie klein genug, direkt.','Das Ergebnis wird geprüft.'],a:2,why:'„Beherrschen“ = die kleineren Aufgaben lösen, meist durch denselben Algorithmus (Rekursion).'},
 {t:'mc',q:'Warum ist bei Merge Sort das Verbinden aufwendiger als das Teilen?',o:['Weil beim Verbinden elementweise verglichen und zusammengeführt wird (linear), das Teilen nur die Mitte bestimmt (konstant).','Weil nur das Verbinden rekursiv ist.','Weil das Teilen entfällt.'],a:0,why:'Teilen = q = ⌊(p + r)/2⌋ ausrechnen. Verbinden = MERGE mit bis zu n Vergleichen.'}]},
{id:'z1-6',src:ZZ(1)+' · Aufgabe 6',title:'Rekursion und Rekurrenzen',for:['t-recur','merge'],
 text:'<p>Je genau eine Antwort ist richtig.</p>',
 parts:[{t:'mc',q:'Welche Rekurrenz beschreibt Merge Sort?',o:['T(n) = T(n − 1) + Θ(1)','T(n) = 2T(n/2) + Θ(1)','T(n) = T(n/2) + Θ(n)','T(n) = 2T(n/2) + Θ(n)'],a:3,why:'Zwei Hälften (2T(n/2)) plus lineares Verschmelzen (Θ(n)).'},
 {t:'mc',q:'Was beschreibt ein Rekursionsbaum?',o:['Eine Datenstruktur für sortierte Daten','Eine Darstellung, in der jeder Knoten dem Aufwand eines Aufrufs entspricht und die Ebenen die Rekursionstiefe zeigen','Eine Tabelle mit Messzeiten'],a:1,why:'Man summiert den Aufwand Ebene für Ebene – das ist oft der schnellste Weg zur Lösung einer Rekurrenz.'},
 {t:'mc',q:'Wie viele Ebenen hat der Rekursionsbaum von Merge Sort?',o:['Θ(lg n)','Θ(n)','Θ(n²)','Θ(1)'],a:0,why:'Bei jeder Ebene halbiert sich die Größe; nach lg n Halbierungen ist man bei 1. Pro Ebene kostet es n → insgesamt Θ(n lg n).'}]},
{id:'z4-7',src:ZZ(4)+' · Aufgabe 7',title:'Substitutionsmethode: Vermutung verstärken',for:['t-recur'],
 text:'<p>T(n) = 2T(⌊n/2⌋) + 1 mit T(1) = 1. Vermutung: T(n) = O(n).</p>',
 parts:[{t:'mc',q:'Warum scheitert der Induktionsschritt für T(n) ≤ c·n knapp?',o:['Man erhält T(n) ≤ c·n + 1 – um die Konstante 1 zu groß.','Die Vermutung ist falsch.','Weil ⌊n/2⌋ nicht definiert ist.'],a:0,why:'T(n) ≤ 2c⌊n/2⌋ + 1 ≤ cn + 1. Das „+ 1“ bleibt übrig, und cn + 1 ≤ cn stimmt nie.'},
 {t:'text',q:'Beweise die verstärkte Vermutung T(n) ≤ 2n − 1 für alle n ≥ 1.',rows:3,sol:'Anfang: T(1) = 1 ≤ 2 · 1 − 1. Schritt (n ≥ 2, Annahme für alle kleineren m): T(n) ≤ 2(2⌊n/2⌋ − 1) + 1 = 4⌊n/2⌋ − 1 ≤ 2n − 1. Also T(n) ≤ 2n, d. h. T(n) = O(n).',why:'Trick: Eine <b>stärkere</b> Aussage (mit „− 1“) lässt sich manchmal leichter beweisen, weil man in der Annahme mehr in der Hand hat.'}]},
{id:'e-recur1',src:EU,title:'Rekurrenz zum Algorithmus',for:['t-recur'],
 text:'<p>Ordne jedem Verfahren seine Rekursionsgleichung zu.</p>',
 parts:[{t:'match',s:[['Binäre Suche','T(n) = T(n/2) + Θ(1)'],['Merge Sort','T(n) = 2T(n/2) + Θ(n)'],['Quicksort im schlechtesten Fall','T(n) = T(n − 1) + Θ(n)'],['Fakultät rekursiv','T(n) = T(n − 1) + Θ(1)']],o:['T(n) = T(n/2) + Θ(1)','T(n) = 2T(n/2) + Θ(n)','T(n) = T(n − 1) + Θ(n)','T(n) = T(n − 1) + Θ(1)'],
  why:'Wie viele Aufrufe? Wie groß sind die Teile? Was kostet die Arbeit außerhalb der Aufrufe? Binäre Suche: ein Aufruf, halbe Größe, konstante Arbeit.'},
 {t:'match',q:'Und die Lösungen?',s:[['T(n) = T(n/2) + Θ(1)','Θ(lg n)'],['T(n) = 2T(n/2) + Θ(n)','Θ(n lg n)'],['T(n) = T(n − 1) + Θ(n)','Θ(n²)'],['T(n) = T(n − 1) + Θ(1)','Θ(n)']],o:['Θ(lg n)','Θ(n)','Θ(n lg n)','Θ(n²)'],why:'T(n − 1) + Θ(n) heißt: n + (n − 1) + … + 1 = Θ(n²). T(n − 1) + Θ(1) heißt: n-mal konstante Arbeit.'}]},
{id:'e-recur2',src:EU,title:'Rekursionsbaum ausrechnen',for:['t-recur'],
 text:'<p>T(n) = 2T(n/2) + n, T(1) = 1, für n = 8.</p>',
 parts:[{t:'fill',q:'Rechne von unten nach oben:',f:[['T(2):',4],['T(4):',12],['T(8):',32]],why:'T(2) = 2 · 1 + 2 = 4, T(4) = 2 · 4 + 4 = 12, T(8) = 2 · 12 + 8 = 32. Das ist genau n · lg n + n = 8 · 3 + 8: jede der lg n Ebenen kostet n, dazu die n Blätter.'}]},

/* ================= Schleifeninvarianten ================= */
{id:'m1-4',src:MT(1)+' · Frage 4',title:'Die drei Schritte eines Invariantenbeweises',for:['t-inv'],
 text:'<p>Wer mit einer Schleifeninvariante argumentiert, muss drei Dinge zeigen.</p>',
 parts:[{t:'match',s:[['Aus der Gültigkeit vor einem Durchlauf folgt die Gültigkeit vor dem nächsten.','Aufrechterhaltung'],['Die Schleife endet, und die Invariante liefert mit dem Abbruchgrund eine nützliche Aussage.','Terminierung'],['Die Invariante ist vor der ersten Iteration wahr.','Initialisierung']],o:['Initialisierung','Aufrechterhaltung','Terminierung'],
  why:'Wie bei einer Dominokette: Der erste Stein fällt (Initialisierung), jeder Stein stößt den nächsten um (Aufrechterhaltung), und am Ende liegen alle (Terminierung → Korrektheit).'}]},
{id:'m4-11',src:MT(4)+' · Frage 11',title:'Invariante: Schritte zuordnen',for:['t-inv'],
 text:'<p>Ordne jeder Beschreibung den passenden Schritt zu.</p>',
 parts:[{t:'match',s:[['Aus der Gültigkeit vor einem Durchlauf folgt die Gültigkeit vor dem nächsten.','Aufrechterhaltung'],['Die Aussage gilt, bevor die Schleife zum ersten Mal ausgeführt wird.','Initialisierung'],['Die Schleife hält an, und die Invariante beschreibt dann das gewünschte Ergebnis.','Terminierung']],o:['Initialisierung','Aufrechterhaltung','Terminierung'],why:'Dieselben drei Schritte, nur anders formuliert – sie kommen in jeder Klausur vor.'}]},
{id:'e-inv1',src:EU,title:'Invariante für die Summe',for:['t-inv'],
 text:C(`SUMME(A, n)
1 s = 0
2 for i = 0 to n-1
3     s = s + A[i]
4 return s`),
 parts:[{t:'mc',q:'Welche Aussage ist die passende Schleifeninvariante?',o:['s = A[i]','Zu Beginn jeder Iteration ist s die Summe von A[0] bis A[i − 1].','s ist größer als 0.','i ist kleiner als n.'],a:1,why:'Die Invariante beschreibt, was die Schleife bisher geschafft hat: alles <b>vor</b> Index i ist schon aufsummiert.'},
 {t:'text',q:'Führe den Beweis (Initialisierung, Aufrechterhaltung, Terminierung).',rows:4,sol:'<b>Initialisierung:</b> Vor dem ersten Durchlauf ist i = 0 und s = 0 – die Summe des leeren Teilfelds A[0 : −1]. <b>Aufrechterhaltung:</b> Ist s die Summe von A[0..i − 1], dann ist nach Zeile 3 s die Summe von A[0..i]; mit i + 1 gilt die Invariante wieder. <b>Terminierung:</b> Die Schleife endet mit i = n; dann ist s die Summe von A[0..n − 1], also des ganzen Feldes.',why:'Immer dasselbe Schema – nur die Invariante ändert sich von Algorithmus zu Algorithmus.'}]},
{id:'e-inv2',src:EU,title:'Invariante von Insertion Sort',for:['t-inv','insertion'],
 text:'<p>INSERTION-SORT läuft mit i = 1, …, n − 1 über das Feld und fügt A[i] in den Teil davor ein.</p>',
 parts:[{t:'mc',q:'Welche Invariante gilt zu Beginn jeder Iteration?',o:['A[0 : i − 1] enthält die ursprünglichen ersten i Elemente, jetzt sortiert.','A[0 : i − 1] enthält die i kleinsten Elemente des Feldes.','A[i] ist das größte Element.','Das ganze Feld ist sortiert.'],a:0,why:'Achtung Falle: Die i <b>kleinsten</b> Elemente stehen vorne bei Selection Sort. Insertion Sort sortiert nur die Elemente, die schon „dran“ waren – rechts können noch kleinere kommen.'}]},

/* ================= Stabilität und untere Schranke ================= */
{id:'m4-2',src:MT(4)+' · Frage 2',title:'Schlüssel, Satellitendaten, Datensätze',for:['t-sortth'],
 text:'<p>Welche Aussagen sind richtig? Mehrere Antworten sind möglich.</p>',
 parts:[{t:'multi',o:['Ein Datensatz besteht nur aus dem Schlüssel.','Eine Ausweisnummer wird Zeichen für Zeichen verglichen.','Schlüssel und Satellitendaten bilden zusammen einen Datensatz.','Dieselben Datensätze können nach verschiedenen Schlüsseln sortiert werden.','Beim Sortieren werden nur die Schlüssel verschoben, die Satellitendaten bleiben an ihrem Platz.'],a:[1,2,3],
  why:'Der Schlüssel ist das, wonach sortiert wird (z. B. Nachname); die Satellitendaten (Adresse, Telefon …) reisen mit. Würden nur die Schlüssel wandern, passten Name und Adresse nicht mehr zusammen.'}]},
{id:'e-sortth1',src:EU,title:'Stabil oder nicht?',for:['t-sortth'],
 text:'<p>Karten (Wert, Farbe): (3, rot), (1, blau), (3, grün), (2, gelb). Sortiert wird nur nach dem Wert.</p>',
 parts:[{t:'mc',q:'Welches Ergebnis liefert ein <b>stabiles</b> Verfahren?',o:['(1, blau), (2, gelb), (3, grün), (3, rot)','(1, blau), (2, gelb), (3, rot), (3, grün)','(3, rot), (3, grün), (2, gelb), (1, blau)'],a:1,why:'Stabil heißt: Gleiche Schlüssel behalten ihre ursprüngliche Reihenfolge. Rot stand vor Grün – also bleibt es so.'},
 {t:'match',q:'Stabil oder nicht stabil (in der Vorlesungsfassung)?',s:[['Insertion Sort','stabil'],['Bubble Sort','stabil'],['Merge Sort','stabil'],['Selection Sort','nicht stabil'],['Quicksort','nicht stabil'],['Heapsort','nicht stabil'],['Counting Sort','stabil']],o:['stabil','nicht stabil'],why:'Verfahren mit großen „Sprüngen“ (Selection, Quick, Heap) können gleiche Elemente überholen lassen. Merge Sort ist stabil, weil bei Gleichheit das linke Element zuerst genommen wird.'}]},
{id:'e-sortth2',src:EU,title:'Untere Schranke für Vergleichssortierer',for:['t-sortth'],
 text:'<p>Ein Vergleichssortierer lässt sich als Entscheidungsbaum zeichnen: Jeder innere Knoten ist ein Vergleich, jedes Blatt eine mögliche Ausgabe-Reihenfolge.</p>',
 parts:[{t:'fill',q:'Für n = 3 Elemente:',f:[['Blätter mindestens:',6],['Vergleiche im schlechtesten Fall mindestens:',3]],why:'3 Elemente können in 3! = 6 Reihenfolgen vorliegen – jede braucht ein eigenes Blatt. Ein Binärbaum mit 6 Blättern hat mindestens Höhe ⌈lg 6⌉ = 3.'},
 {t:'mc',q:'Was folgt allgemein?',o:['Jeder Vergleichssortierer braucht im schlechtesten Fall Ω(n lg n) Vergleiche.','Jeder Sortierer braucht Ω(n²).','Counting Sort braucht auch Ω(n lg n).'],a:0,why:'Höhe ≥ lg(n!) = Θ(n lg n). Counting Sort vergleicht gar nicht – darum gilt die Schranke für ihn nicht (Θ(n + k)).'}]}
]);
})();
