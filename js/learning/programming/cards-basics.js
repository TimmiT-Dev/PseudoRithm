/* ===== Programmieren lernen: Inhalte der 9 Karten ===== */
(function(){'use strict';
const A=window.ALK.progAdd;
const box=(t,c)=>`<div class="lk-box ${c||''}">${t}</div>`;
/* ---------- 1. Ausgabe ---------- */
A({id:'p-print',ico:'🖨️',title:'Ausgabe',sub:'Der Computer zeigt uns etwas auf dem Bildschirm',tag:'print',
what:`<p>Ein Programm rechnet im Verborgenen. Damit wir sehen, was es herausgefunden hat, muss es uns das Ergebnis <b>zeigen</b>. Das nennt man <b>Ausgabe</b>. Die Ausgabe erscheint in der <b>Konsole</b> – das ist das Fenster unter dem Editor.</p>
<p>Stell dir einen Taschenrechner vor: Du tippst <code>2 + 3</code> und das <b>Display</b> zeigt <code>5</code>. Die Konsole ist das Display deines Programms.</p>
${box('<b>Merke:</b> Mit <code>print</code> schreibt ein Programm etwas in die Konsole. Ohne Ausgabe rechnet der Computer zwar – aber du siehst nichts davon.')}
<ul><li><b>Text</b> steht in Anführungszeichen: <code>"Hallo"</code>.</li><li><b>Zahlen und Rechnungen</b> stehen ohne Anführungszeichen: <code>2 + 3</code>. Der Computer rechnet selbst aus.</li><li>Willst du mehrere Dinge in einer Zeile zeigen, trennst du sie mit einem <b>Komma</b>.</li></ul>`,
ex:{code:`HALLO()
print "Hallo Welt!"
print "2 + 3 =", 2 + 3
print "Ich bin", 12, "Jahre alt"`,inp:{},
intro:`<p>Dieses kleine Programm gibt drei Zeilen aus. Drücke ▶ und schau, wie sich die Konsole füllt. Die markierte Zeile ist die, die gerade ausgeführt wird. Der Computer arbeitet <b>von oben nach unten</b>, eine Zeile nach der anderen.</p>`,
after:`<p>Beachte Zeile 2: <code>2 + 3</code> steht <i>ohne</i> Anführungszeichen – darum rechnet der Computer und gibt <b>5</b> aus. Stünde <code>"2 + 3"</code> in Anführungszeichen, würde er einfach den Text <code>2 + 3</code> zeigen.</p>`,
trace(T){T.step(-1,'Das Programm beginnt. Die Konsole ist noch leer.');
 T.print('Hallo Welt!');T.step(1,'<code>print "Hallo Welt!"</code> – der Text in den Anführungszeichen wird ausgegeben (ohne die Anführungszeichen).');
 T.print('2 + 3 = 5');T.step(2,'Erst kommt der Text „2 + 3 =“. Dann rechnet der Computer <code>2 + 3</code> aus: <b>5</b>. Beides steht durch das Komma getrennt in <i>einer</i> Zeile, mit einem Leerzeichen dazwischen.');
 T.print('Ich bin 12 Jahre alt');T.step(3,'Text, Zahl, Text: Drei Dinge, mit Kommas getrennt, werden zu einer Zeile zusammengesetzt.');
 T.step(-1,'Fertig – alle drei Zeilen sind abgearbeitet.')}},
not:{intro:`<p>So sieht ein kleines Programm im Pseudo-Code aus: In der <b>ersten Zeile</b> steht ein Name in GROSSBUCHSTABEN mit Klammern, danach folgen die Anweisungen. Jede Anweisung steht in einer eigenen Zeile.</p>`,
rows:[['HALLO()','Kopfzeile: der Name des Programms (Großbuchstaben, dann Klammern).'],['print "Text"','Gibt einen Text aus. Der Text steht in Anführungszeichen.'],['print 5','Gibt eine Zahl aus.'],['print 2 + 3','Rechnet erst und gibt dann das Ergebnis (5) aus.'],['print "Summe:", 2 + 3','Mehrere Dinge mit Komma trennen – sie erscheinen in einer Zeile.'],['// Das ist ein Kommentar','Alles nach <code>//</code> ist nur eine Notiz für Menschen. Der Computer überspringt es.'],['return x','Gibt einen Wert an den Aufrufer zurück. Im Editor erscheint er als „Rückgabe“.']],
tip:'<b>Tipp:</b> Statt <code>print</code> darfst du auch <code>ausgabe</code> schreiben. Beides macht dasselbe.'},
tasks:[
{t:'Hallo sagen',q:'<p>Schreibe ein Programm, das <code>Hallo, ich bin …</code> mit deinem Namen ausgibt.</p>',tip:'Text gehört in Anführungszeichen.',start:`HALLO()
// Schreibe deine Ausgabe hier unter diese Zeile
print "Hallo, ich bin ..."`,inp:{},sol:`HALLO()
print "Hallo, ich bin Anna"`,why:'<p>Der ganze Satz steht in Anführungszeichen, darum wird er genau so ausgegeben.</p>',chk:[[{},'Hallo, ich bin']]},
{t:'Der Computer rechnet',q:'<p>Gib die Zeile <code>7 mal 6 ist 42</code> aus. Aber: Die <b>42 soll der Computer selbst ausrechnen</b>!</p>',tip:'Text, dann Komma, dann die Rechnung ohne Anführungszeichen.',start:`RECHNEN()
// Gib aus: 7 mal 6 ist 42 (die 42 rechnet der Computer aus)
print "7 mal 6 ist"`,inp:{},sol:`RECHNEN()
print "7 mal 6 ist", 7 * 6`,why:'<p><code>*</code> bedeutet „mal“. Weil <code>7 * 6</code> ohne Anführungszeichen steht, rechnet der Computer.</p>',chk:[[{},'7 mal 6 ist 42']]},
{t:'Mini-Steckbrief',q:'<p>Gib drei Zeilen aus: <code>Name: Anna</code>, dann <code>Alter: 12</code>, dann <code>In 5 Jahren: 17</code>. Die 17 soll aus <code>12 + 5</code> berechnet werden.</p>',tip:'Drei <code>print</code>-Zeilen, eine pro Zeile der Ausgabe.',start:`STECKBRIEF()
// Drei print-Zeilen
print "Name: Anna"`,inp:{},sol:`STECKBRIEF()
print "Name: Anna"
print "Alter:", 12
print "In 5 Jahren:", 12 + 5`,why:'<p>Jedes <code>print</code> beginnt eine neue Zeile in der Konsole.</p>',chk:[[{},'In 5 Jahren: 17']]}]});
/* ---------- 2. Operatoren ---------- */
A({id:'p-ops',ico:'➕',title:'Operatoren',sub:'Rechnen, Vergleichen und „und / oder / nicht“',tag:'+ − * / mod · = < > · and or not',
what:`<p>Ein <b>Operator</b> ist ein Zeichen, das etwas mit Werten macht – wie die Tasten am Taschenrechner. Es gibt drei Sorten:</p>
<ul><li><b>Rechen-Operatoren</b> rechnen: <code>+</code> <code>-</code> <code>*</code> <code>/</code> und <code>mod</code> (der <b>Rest</b> einer Division).</li><li><b>Vergleichs-Operatoren</b> vergleichen zwei Werte. Die Antwort ist immer <b>wahr (TRUE)</b> oder <b>falsch (FALSE)</b>: <code>5 &gt; 3</code> ist wahr.</li><li><b>Logische Operatoren</b> verknüpfen Wahr/Falsch-Antworten: <code>and</code> (und), <code>or</code> (oder), <code>not</code> (nicht).</li></ul>
${box('<b>Rest-Beispiel:</b> 17 Bonbons an 5 Kinder verteilen: Jedes Kind bekommt 3, es bleiben <b>2</b> übrig. Genau das ist <code>17 mod 5 = 2</code>. Mit <code>mod</code> erkennt man auch gerade Zahlen: <code>zahl mod 2 = 0</code>.')}
${box('<b>Achtung:</b> <code>=</code> hat zwei Aufgaben. Als eigene Anweisung (<code>x = 5</code>) <i>legt</i> es einen Wert ab. In einer Frage (<code>x = 5</code> in einem <code>if</code>) <i>vergleicht</i> es.','wa')}`,
ex:{code:`OPERATOREN()
a = 17
b = 5
print "a + b =", a + b
print "a / b =", a / b
print "Rest:", a mod b
print "a > b ?", a > b
print "a gerade ?", a mod 2 = 0
print "a > 10 und b > 10 ?", a > 10 and b > 10
print "a > 10 oder b > 10 ?", a > 10 or b > 10
print "nicht (a > b) :", not (a > b)`,inp:{},
intro:`<p>Hier benutzen wir alle drei Sorten mit <code>a = 17</code> und <code>b = 5</code>. Rechts siehst du die Variablen (dazu mehr in der Karte „Variablen &amp; Zuweisung“) und die Ausgabe.</p>`,
after:`<p>Merke dir: Ein Vergleich liefert <b>TRUE</b> oder <b>FALSE</b> – das sind <b>Wahrheitswerte</b>. Mit ihnen entscheidet später das <code>if</code>, was passiert.</p>`,
trace(T){T.step(-1,'Start.');T.set('a',17);T.step(1,'<code>a = 17</code> – die Variable a bekommt den Wert 17.');T.set('b',5);T.step(2,'<code>b = 5</code> – die Variable b bekommt den Wert 5.');
 T.print('a + b = 22');T.step(3,'Rechen-Operator <code>+</code>: 17 + 5 = <b>22</b>.');
 T.print('a / b = 3.4');T.step(4,'<code>/</code> teilt: 17 : 5 = <b>3.4</b> (mit Komma-Rest).');
 T.print('Rest: 2');T.step(5,'<code>mod</code> gibt den <b>Rest</b>: 17 geteilt durch 5 ist 3, und es bleiben <b>2</b> übrig.');
 T.print('a > b ? TRUE');T.step(6,'Vergleich: Ist 17 größer als 5? <b>Ja → TRUE</b>.');
 T.print('a gerade ? FALSE');T.step(7,'Gerade Zahlen haben Rest 0 bei Teilung durch 2. 17 mod 2 = 1, und 1 = 0 stimmt nicht → <b>FALSE</b>.');
 T.print('a > 10 und b > 10 ? FALSE');T.step(8,'<code>and</code> braucht <b>beides</b> wahr: 17 &gt; 10 ist TRUE, aber 5 &gt; 10 ist FALSE. Nicht beides → <b>FALSE</b>.');
 T.print('a > 10 oder b > 10 ? TRUE');T.step(9,'<code>or</code> reicht <b>eins</b> von beiden: 17 &gt; 10 ist TRUE. → <b>TRUE</b>.');
 T.print('nicht (a > b) : FALSE');T.step(10,'<code>not</code> dreht um: (a &gt; b) ist TRUE, also ist das Gegenteil <b>FALSE</b>.');
 T.step(-1,'Fertig.')}},
not:{intro:`<p>Punkt vor Strich gilt wie in der Mathematik. Mit <b>Klammern</b> bestimmst du die Reihenfolge: <code>(2 + 3) * 4</code>.</p>`,
rows:[['+   -   *   /','Plus, minus, mal, geteilt. Kommazahlen schreibt man mit Punkt: <code>3.5</code>.'],['a mod b','Rest der Division. <code>17 mod 5</code> ist 2.'],['floor(a / b)','Ganzzahlige Division (ohne Rest): <code>floor(17 / 5)</code> ist 3.'],['a = b','Gleich? (Vergleich in einer Frage)'],['a != b','Ungleich? Auch <code>≠</code> oder <code>&lt;&gt;</code> sind erlaubt.'],['a < b    a <= b','Kleiner? Kleiner oder gleich? (auch <code>≤</code>)'],['a > b    a >= b','Größer? Größer oder gleich? (auch <code>≥</code>)'],['x and y','Wahr, wenn x <b>und</b> y wahr sind.'],['x or y','Wahr, wenn x <b>oder</b> y (oder beide) wahr ist.'],['not x','Dreht um: aus wahr wird falsch und umgekehrt.']],
extra:`<h4>Wahrheitstabelle</h4><table class="pg-tt"><tr><th>x</th><th>y</th><th>x and y</th><th>x or y</th><th>not x</th></tr><tr><td>TRUE</td><td>TRUE</td><td>TRUE</td><td>TRUE</td><td>FALSE</td></tr><tr><td>TRUE</td><td>FALSE</td><td>FALSE</td><td>TRUE</td><td>FALSE</td></tr><tr><td>FALSE</td><td>TRUE</td><td>FALSE</td><td>TRUE</td><td>TRUE</td></tr><tr><td>FALSE</td><td>FALSE</td><td>FALSE</td><td>FALSE</td><td>TRUE</td></tr></table>`,
tip:'<b>Tipp:</b> Zwischen 13 und 19 heißt <code>alter &gt;= 13 and alter &lt;= 19</code> – man schreibt <i>beide</i> Vergleiche voll aus. <code>13 &lt;= alter &lt;= 19</code> geht nicht.'},
tasks:[
{t:'Gerade Zahl?',q:'<p>Schreibe die Funktion <code>GERADE(n)</code>. Sie soll <b>wahr</b> zurückgeben, wenn n gerade ist, sonst <b>falsch</b>.</p>',tip:'Gerade Zahlen haben bei <code>mod 2</code> den Rest 0. Danach <code>return</code> mit dem Vergleich.',start:`GERADE(n)
// Gib zurück, ob n gerade ist
return false`,inp:{n:'7'},sol:`GERADE(n)
return n mod 2 = 0`,why:'<p>Der Vergleich <code>n mod 2 = 0</code> ist selbst schon TRUE oder FALSE – das gibt <code>return</code> direkt zurück.</p>',chk:[[{n:'8'},'TRUE'],[{n:'7'},'FALSE']]},
{t:'Teenager?',q:'<p>Schreibe <code>TEENAGER(alter)</code>. Wahr, wenn das Alter <b>mindestens 13 und höchstens 19</b> ist.</p>',tip:'Zwei Vergleiche, verbunden mit <code>and</code>.',start:`TEENAGER(alter)
// Wahr, wenn alter von 13 bis 19 liegt
return false`,inp:{alter:'15'},sol:`TEENAGER(alter)
return alter >= 13 and alter <= 19`,why:'<p>Beide Bedingungen müssen gleichzeitig stimmen – darum <code>and</code>. Bei 20 ist der zweite Vergleich falsch, also das Ganze falsch.</p>',chk:[[{alter:'15'},'TRUE'],[{alter:'20'},'FALSE'],[{alter:'12'},'FALSE']]},
{t:'Schaltjahr?',q:'<p>Ein Jahr ist ein Schaltjahr, wenn es <b>durch 4 teilbar</b> ist – <b>außer</b> es ist durch 100 teilbar, <b>es sei denn</b> es ist auch durch 400 teilbar. Schreibe <code>SCHALTJAHR(jahr)</code>. (2024: ja, 1900: nein, 2000: ja)</p>',tip:'Teilbar heißt: <code>mod</code> ergibt Rest 0. Benutze <code>and</code>, <code>or</code> und Klammern.',start:`SCHALTJAHR(jahr)
// durch 4 teilbar, aber nicht durch 100 – außer durch 400
return false`,inp:{jahr:'2024'},sol:`SCHALTJAHR(jahr)
return jahr mod 4 = 0 and (jahr mod 100 != 0 or jahr mod 400 = 0)`,why:'<p>Zuerst muss <code>jahr mod 4 = 0</code> gelten. In der Klammer reicht es, dass entweder <i>nicht</i> durch 100 teilbar ist <b>oder</b> durch 400. 1900: durch 100, aber nicht durch 400 → falsch. 2000: durch 400 → wahr.</p>',chk:[[{jahr:'2024'},'TRUE'],[{jahr:'1900'},'FALSE'],[{jahr:'2000'},'TRUE'],[{jahr:'2023'},'FALSE']]}]});
/* ---------- 3. Variablen ---------- */
A({id:'p-var',ico:'📦',title:'Variablen & Zuweisung',sub:'Kisten mit Namen, in die man Werte legt',tag:'x = 5',
what:`<p>Ein Computer muss sich Dinge <b>merken</b>: dein Alter, einen Punktestand, einen Namen. Dafür gibt es <b>Variablen</b>. Stell dir eine <b>Kiste mit einem Namen</b> vor. In die Kiste legst du einen Wert. Später rufst du den Namen und bekommst den Wert.</p>
<p>Etwas in die Kiste legen heißt <b>Zuweisung</b>. Man schreibt <code>alter = 12</code> und liest: „<i>alter bekommt den Wert 12</i>“.</p>
${box('<b>Wichtig:</b> Das <code>=</code> ist hier <b>keine Gleichung</b> wie in Mathe. <code>x = x + 1</code> heißt: „Nimm den alten Inhalt von x, rechne +1 und lege das Ergebnis wieder in x.“ War x vorher 5, ist es danach 6. Zuerst wird die <b>rechte Seite</b> berechnet, dann in die Kiste links gelegt.','wa')}
<h4>Welche Arten von Werten gibt es? (Datentypen)</h4>
<p>Nicht jeder Wert ist gleich: Eine Zahl ist etwas anderes als ein Wort. Diese Arten nennt man <b>Datentypen</b>. Die wichtigsten:</p>
<table class="lk-vt pg-ty"><tr><td>Ganzzahl <small>(int)</small></td><td>Ganze Zahlen ohne Komma, auch negative.</td><td><code>42</code>, <code>-7</code></td></tr>
<tr><td>Kommazahl <small>(double, float)</small></td><td>Zahlen mit Nachkommastellen. Man schreibt einen <b>Punkt</b>.</td><td><code>3.14</code></td></tr>
<tr><td>Text <small>(String)</small></td><td>Wörter und Sätze – in Anführungszeichen.</td><td><code>"Hallo"</code></td></tr>
<tr><td>Zeichen <small>(char)</small></td><td>Genau ein Buchstabe oder Zeichen.</td><td><code>'a'</code></td></tr>
<tr><td>Wahrheitswert <small>(boolean)</small></td><td>Nur zwei Möglichkeiten: wahr oder falsch.</td><td><code>true</code>, <code>false</code></td></tr>
<tr><td>Array / Liste</td><td>Viele Werte hintereinander (Karte „Arrays“).</td><td><code>[4, 8, 15]</code></td></tr></table>
${box('<b>In echten Programmiersprachen</b> wie Java muss man den Typ vor die Variable schreiben: <code>int alter = 12;</code> oder <code>String name = "Anna";</code>. <b>Im Pseudo-Code lässt man die Typen der Übersicht halber immer weg</b>: einfach <code>alter = 12</code>. Der Typ ergibt sich aus dem Wert.','ok')}`,
ex:{code:`TAUSCHEN()
a = 3
b = 8
print "vorher:", a, b
temp = a
a = b
b = temp
print "nachher:", a, b
a = a + 1
print "a ist jetzt", a`,inp:{},
intro:`<p>Ein Klassiker: <b>zwei Variablen vertauschen</b>. Stell dir zwei Gläser vor, in einem Wasser und im anderen Saft. Zum Vertauschen brauchst du ein <b>drittes, leeres Glas</b> (hier: <code>temp</code>). Schau auf die Kisten rechts: Gelb markiert, was sich gerade geändert hat.</p>`,
after:`<p>Ohne <code>temp</code> ginge es schief: Würdest du direkt <code>a = b</code> schreiben, wäre der alte Wert von a weg. Am Ende siehst du auch <code>a = a + 1</code>: der alte Wert plus eins.</p>`,
trace(T){T.step(-1,'Start. Es gibt noch keine Variablen.');
 T.set('a',3);T.step(1,'<code>a = 3</code> – eine neue Kiste namens <b>a</b> entsteht, die 3 kommt hinein.');
 T.set('b',8);T.step(2,'<code>b = 8</code> – eine zweite Kiste <b>b</b> mit der 8.');
 T.print('vorher: 3 8');T.step(3,'Ausgabe: Die Inhalte von a und b.');
 T.set('temp',3);T.step(4,'<code>temp = a</code> – die dritte Kiste <b>temp</b> bekommt eine <i>Kopie</i> von a: 3. So merken wir uns den alten Wert.');
 T.set('a',8);T.step(5,'<code>a = b</code> – jetzt darf a überschrieben werden: Es bekommt den Wert von b, also 8. (Die 3 ist nicht verloren – sie liegt in temp.)');
 T.set('b',3);T.step(6,'<code>b = temp</code> – b bekommt den gemerkten alten Wert von a: 3. Getauscht!');
 T.print('nachher: 8 3');T.step(7,'Ausgabe: a ist jetzt 8 und b ist 3 – vertauscht.');
 T.set('a',9);T.step(8,'<code>a = a + 1</code> – erst wird rechts gerechnet: 8 + 1 = 9. Dann kommt 9 in die Kiste a (der alte Inhalt wird ersetzt).');
 T.print('a ist jetzt 9');T.step(9,'Ausgabe von a: 9.');T.step(-1,'Fertig.')}},
not:{intro:`<p>Namen für Variablen dürfen Buchstaben und Ziffern enthalten (nicht am Anfang), aber <b>keine Leerzeichen</b>. Wähle <b>sprechende Namen</b>: <code>alter</code> ist besser als <code>a</code>.</p>`,
rows:[['x = 5','Zuweisung: x bekommt den Wert 5. Die Variable entsteht mit der ersten Zuweisung.'],['name = "Anna"','Ein Text-Wert – mit Anführungszeichen.'],['preis = 2.5','Eine Kommazahl – mit Punkt.'],['fertig = true','Ein Wahrheitswert: <code>true</code> / <code>false</code> (oder <code>wahr</code> / <code>falsch</code>).'],['x = x + 1','Erhöht x um 1. Rechts wird zuerst gerechnet.'],['summe = a + b','Die Kiste summe bekommt das Ergebnis von a + b.'],['x ← 5','Alternative Schreibweise mit Pfeil (auch <code>x := 5</code>) – bedeutet dasselbe.']],
tip:'<b>Merke:</b> Datentypen werden im Pseudo-Code nie hingeschrieben (kein <code>int</code>, kein <code>String</code>). Wenn du später Java lernst, kommen sie dazu.'},
tasks:[
{t:'Einkauf',q:'<p>Lege <code>preis = 4</code> und <code>anzahl = 3</code> an. Berechne <code>gesamt</code> aus beiden und gib <code>Gesamt: 12</code> aus.</p>',tip:'<code>gesamt = preis * anzahl</code>, dann <code>print "Gesamt:", gesamt</code>.',start:`EINKAUF()
// Variablen preis, anzahl, gesamt anlegen und ausgeben
print "Gesamt:"`,inp:{},sol:`EINKAUF()
preis = 4
anzahl = 3
gesamt = preis * anzahl
print "Gesamt:", gesamt`,why:'<p>Die Variable <code>gesamt</code> speichert das Rechenergebnis, damit man es danach benutzen kann.</p>',chk:[[{},'Gesamt: 12']]},
{t:'Der Zähler',q:'<p>Setze <code>z = 0</code>. Erhöhe z dreimal um 1 (mit <code>z = z + 1</code>). Danach verzehnfache z (<code>z * 10</code>). Gib z aus. Welche Zahl erscheint?</p>',tip:'Schreibe die Zeile <code>z = z + 1</code> dreimal untereinander.',start:`ZAEHLER()
z = 0
// erhöhe z dreimal, verzehnfache es, gib es aus
print z`,inp:{},sol:`ZAEHLER()
z = 0
z = z + 1
z = z + 1
z = z + 1
z = z * 10
print z`,why:'<p>z wird 1, 2, 3 – danach 3 · 10 = <b>30</b>. Jede Zuweisung ersetzt den alten Inhalt der Kiste.</p>',chk:[[{},'30']]},
{t:'Tauschen',q:'<p>Schreibe <code>TAUSCH(a, b)</code>. Das Programm soll die Werte von a und b <b>vertauschen</b> und danach <code>a = …</code> und <code>b = …</code> ausgeben. Benutze eine Hilfsvariable.</p>',tip:'Wie im Beispiel: <code>temp = a</code>, <code>a = b</code>, <code>b = temp</code>.',start:`TAUSCH(a, b)
// vertausche a und b mit einer Hilfsvariable
print "a =", a
print "b =", b`,inp:{a:'1',b:'2'},sol:`TAUSCH(a, b)
temp = a
a = b
b = temp
print "a =", a
print "b =", b`,why:'<p>Die Hilfsvariable merkt sich den alten Wert von a, bevor a überschrieben wird.</p>',chk:[[{a:'5',b:'9'},'a = 9']]}]});
/* ---------- 4. Arrays ---------- */
A({id:'p-arr',ico:'🧱',title:'Arrays',sub:'Viele Werte in einer Reihe von Kisten',tag:'A[0]',
what:`<p>Stell dir vor, du willst 100 Noten speichern. 100 einzelne Variablen wären mühsam. Besser: eine <b>Reihe von Kisten</b>, die nebeneinander stehen und eine <b>Nummer</b> haben. Das nennt man <b>Array</b> (auf Deutsch: Feld oder Liste).</p>
<ul><li>Das Array hat <b>einen</b> Namen, z. B. <code>A</code>.</li><li>Jede Kiste hat eine Nummer, den <b>Index</b>. <b>Achtung: Man fängt bei 0 an zu zählen!</b> Das erste Element ist <code>A[0]</code>, das zweite <code>A[1]</code> …</li><li>Mit <code>length(A)</code> bekommst du, <b>wie viele</b> Kisten es sind. Das letzte Element hat deshalb den Index <code>length(A) - 1</code>.</li></ul>
${box('<b>Vergleich:</b> Ein Array ist wie ein Zug mit nummerierten Waggons – aber der erste Waggon hat die Nummer 0.')}
${box('<b>Typische Falle:</b> Gibt es 4 Elemente, sind die erlaubten Indizes 0, 1, 2 und 3. <code>A[4]</code> gibt es nicht – das erzeugt einen Fehler („Index liegt außerhalb des Arrays“).','wa')}`,
ex:{code:`ZAHLENREIHE()
A = [4, 8, 15, 16]
print "erstes:", A[0]
A[1] = 9
print A
print "Laenge:", length(A)
print "letztes:", A[length(A) - 1]`,inp:{},
intro:`<p>Wir legen ein Array mit vier Zahlen an, lesen Elemente, ändern eines und fragen die Länge ab. Unter jeder Kiste steht klein ihr <b>Index</b>.</p>`,
after:`<p>Merke dir den Unterschied: <code>A[1]</code> <i>mitten in einer Rechnung oder Ausgabe</i> <b>liest</b> den Wert. <code>A[1] = 9</code> <i>als eigene Zeile</i> <b>überschreibt</b> die Kiste.</p>`,
trace(T){T.step(-1,'Start.');T.set('A',[4,8,15,16]);T.step(1,'<code>A = [4, 8, 15, 16]</code> – ein Array mit 4 Kisten entsteht, Index 0 bis 3.');
 T.print('erstes: 4');T.step(2,'<code>A[0]</code> ist die Kiste mit Index <b>0</b> – das <i>erste</i> Element: 4.');
 T.setAt('A',1,9);T.step(3,'<code>A[1] = 9</code> – die Kiste mit Index 1 (vorher 8) bekommt den neuen Wert 9.');
 T.print('[4, 9, 15, 16]');T.step(4,'Das ganze Array wird ausgegeben – mit der Änderung.');
 T.print('Laenge: 4');T.step(5,'<code>length(A)</code> zählt die Kisten: 4.');
 T.print('letztes: 16');T.step(6,'Das letzte Element hat den Index <code>length(A) - 1</code> = 4 − 1 = 3. <code>A[3]</code> ist 16.');
 T.step(-1,'Fertig.')}},
not:{intro:`<p>Eckige Klammern <code>[ ]</code> gehören zu Arrays. Zwischen den Klammern steht der Index.</p>`,
rows:[['A = [4, 8, 15]','Legt ein Array mit drei Werten an.'],['A[0]','Liest das erste Element (Index 0).'],['A[i]','Liest das Element, dessen Nummer in der Variable i steht.'],['A[1] = 9','Überschreibt das Element mit Index 1 durch 9.'],['length(A)','Anzahl der Elemente.'],['A[length(A) - 1]','Das letzte Element.'],['array(5)','Ein neues Array mit 5 Nullen: <code>[0, 0, 0, 0, 0]</code>.'],['exchange A[0] with A[2]','Vertauscht zwei Elemente (praktisch, z. B. zum Sortieren).']],
tip:'<b>Merke:</b> Ein Array mit n Elementen hat die Indizes <b>0 bis n − 1</b>.'},
tasks:[
{t:'Erstes und letztes',q:'<p>Schreibe <code>ERSTLETZT(A)</code>. Gib in der ersten Zeile <code>erstes: …</code> und in der zweiten <code>letztes: …</code> aus. Das Array ist beliebig lang.</p>',tip:'Das letzte Element: <code>A[length(A) - 1]</code>.',start:`ERSTLETZT(A)
// gib das erste und das letzte Element aus
print "erstes:"
print "letztes:"`,inp:{A:'[7,3,9,1]'},sol:`ERSTLETZT(A)
print "erstes:", A[0]
print "letztes:", A[length(A) - 1]`,why:'<p>Für das letzte Element braucht man die Länge, denn man weiß nicht im Voraus, wie lang das Array ist.</p>',chk:[[{A:'[7,3,9,1]'},'erstes: 7\nletztes: 1']]},
{t:'Element ändern',q:'<p>Schreibe <code>AENDERN(A)</code>: Das <b>zweite</b> Element soll durch <code>100</code> ersetzt werden. Gib das Array danach mit <code>return A</code> zurück.</p>',tip:'Das zweite Element hat den Index 1!',start:`AENDERN(A)
// ersetze das zweite Element durch 100
return A`,inp:{A:'[1,2,3]'},sol:`AENDERN(A)
A[1] = 100
return A`,why:'<p>Das zweite Element ist <code>A[1]</code>, weil man bei 0 anfängt zu zählen.</p>',chk:[[{A:'[1,2,3]'},'[1, 100, 3]']]},
{t:'Enden tauschen',q:'<p>Schreibe <code>ENDENTAUSCHEN(A)</code>: Das <b>erste</b> und das <b>letzte</b> Element sollen die Plätze tauschen. Aus <code>[1, 2, 3, 4]</code> wird <code>[4, 2, 3, 1]</code>. Gib das Array zurück.</p>',tip:'Entweder mit einer Hilfsvariable (Karte „Variablen &amp; Zuweisung“) – oder mit <code>exchange A[i] with A[j]</code>.',start:`ENDENTAUSCHEN(A)
// vertausche erstes und letztes Element
return A`,inp:{A:'[1,2,3,4]'},sol:`ENDENTAUSCHEN(A)
exchange A[0] with A[length(A) - 1]
return A`,why:'<p><code>exchange</code> vertauscht zwei Kisten des Arrays in einem Schritt. Alternativ: <code>temp = A[0]</code>, <code>A[0] = A[length(A) - 1]</code>, <code>A[length(A) - 1] = temp</code>.</p>',chk:[[{A:'[1,2,3,4]'},'[4, 2, 3, 1]']]}]});
/* ---------- 5. If / Else ---------- */
A({id:'p-if',ico:'🔀',title:'IF und Else (Bedingungen)',sub:'Der Computer entscheidet: Wenn …, dann …, sonst …',tag:'if / else',
what:`<p>Im Alltag entscheiden wir ständig: <i>Wenn es regnet, nehme ich den Schirm mit, <b>sonst</b> nicht.</i> Programme müssen das auch können. Dafür gibt es <b>Bedingungen</b> mit <code>if</code> (wenn) und <code>else</code> (sonst).</p>
<ul><li>Nach <code>if</code> steht eine <b>Frage</b>, die mit wahr oder falsch beantwortet wird (siehe Karte „Operatoren“).</li><li>Ist die Antwort <b>wahr</b>, wird der eingerückte Block unter dem <code>if</code> ausgeführt.</li><li>Ist sie <b>falsch</b>, wird – falls vorhanden – der Block unter <code>else</code> ausgeführt.</li><li>Mit <code>else if</code> kannst du weitere Fragen hintereinander stellen.</li></ul>
${box('<b>Merke:</b> Von allen Zweigen wird <b>höchstens einer</b> ausgeführt – der erste, dessen Frage mit „wahr“ beantwortet wird. Alles andere wird übersprungen.')}`,
ex:{code:`NOTE(punkte)
if punkte >= 90
    print "Note 1"
else if punkte >= 75
    print "Note 2"
else if punkte >= 50
    print "Note 3"
else
    print "durchgefallen"`,inp:{punkte:'80'},
intro:`<p>Ein Notenrechner mit <b>80 Punkten</b>. Der Computer fragt von oben nach unten, bis eine Frage mit „wahr“ beantwortet wird. Beobachte, welche Zeilen markiert werden – und welche <b>nie</b> drankommen.</p>`,
after:`<p>Probiere im Editor andere Punktzahlen aus (Knopf unten) – z. B. 95, 60 oder 20. Die Reihenfolge der Fragen ist wichtig: Würde die Frage <code>punkte &gt;= 50</code> ganz oben stehen, würde jeder mit 90 Punkten nur „Note 3“ bekommen.</p>`,
trace(T){T.call('NOTE',[['punkte',80]]);T.step(-1,'Das Programm wird mit <b>punkte = 80</b> aufgerufen.');
 T.step(1,'<code>if punkte &gt;= 90</code> – ist 80 ≥ 90? <b>Nein → FALSE</b>. Der Block darunter wird übersprungen.');
 T.step(3,'<code>else if punkte &gt;= 75</code> – ist 80 ≥ 75? <b>Ja → TRUE</b>. Dieser Zweig wird ausgeführt.');
 T.print('Note 2');T.step(4,'<code>print "Note 2"</code> – wird ausgegeben.');
 T.step(-1,'Alle weiteren Zweige (<code>else if punkte &gt;= 50</code> und <code>else</code>) werden <b>übersprungen</b>, weil schon einer ausgeführt wurde. Fertig.')}},
not:{intro:`<p>Wichtig: Es gibt kein „then“, keine geschweiften Klammern und kein „end if“. Was <b>eingerückt</b> (4 Leerzeichen) unter dem <code>if</code> steht, gehört dazu.</p>`,
rows:[['if bedingung\n    anweisung','Führt die eingerückte Anweisung nur aus, wenn die Bedingung wahr ist.'],['else\n    anweisung','Wird ausgeführt, wenn die Bedingung <b>falsch</b> war. <code>else</code> steht auf gleicher Höhe wie das <code>if</code>.'],['else if bedingung2','Eine weitere Frage, die nur gestellt wird, wenn die vorherigen falsch waren.'],['if a > 3 and b < 5','Bedingungen dürfen mit <code>and</code>, <code>or</code>, <code>not</code> verknüpft werden.'],['if zahl mod 2 = 0','Hier ist <code>=</code> ein <b>Vergleich</b> (nicht Zuweisung).']],
tip:'<b>Tipp:</b> Die Einrückung ist das Wichtigste! Der Editor rückt automatisch ein, wenn du nach einem <code>if</code> die Eingabetaste drückst.'},
tasks:[
{t:'Vorzeichen',q:'<p>Schreibe <code>VORZEICHEN(zahl)</code>. Gib <code>positiv</code>, <code>negativ</code> oder <code>null</code> aus – je nachdem, ob die Zahl größer, kleiner oder gleich 0 ist.</p>',tip:'Zwei Fragen (<code>if</code> und <code>else if</code>) und ein <code>else</code>.',start:`VORZEICHEN(zahl)
// gib positiv, negativ oder null aus
print "?"`,inp:{zahl:'5'},sol:`VORZEICHEN(zahl)
if zahl > 0
    print "positiv"
else if zahl < 0
    print "negativ"
else
    print "null"`,why:'<p>Ist die Zahl nicht größer als 0 und auch nicht kleiner als 0, bleibt nur die 0 übrig – darum reicht ein einfaches <code>else</code>.</p>',chk:[[{zahl:'5'},'positiv'],[{zahl:'-3'},'negativ'],[{zahl:'0'},'null']]},
{t:'Das Größere',q:'<p>Schreibe <code>MAXIMUM(a, b)</code>. Gib die <b>größere</b> der beiden Zahlen mit <code>return</code> zurück.</p>',tip:'<code>if a &gt; b</code> → gib a zurück, <code>else</code> → gib b zurück.',start:`MAXIMUM(a, b)
// gib die größere Zahl zurück
return a`,inp:{a:'3',b:'9'},sol:`MAXIMUM(a, b)
if a > b
    return a
else
    return b`,why:'<p><code>return</code> beendet die Funktion sofort – es wird also nur einer der beiden Zweige zurückgegeben.</p>',chk:[[{a:'3',b:'9'},'Rückgabe: 9'],[{a:'8',b:'2'},'Rückgabe: 8']]},
{t:'Eintrittspreis',q:'<p>Schreibe <code>EINTRITT(alter)</code>: Unter 6 Jahren zahlt man <b>0</b>, unter 18 Jahren <b>5</b>, ab 65 Jahren <b>7</b>, alle anderen <b>10</b>. Gib den Preis zurück.</p>',tip:'Mehrere <code>else if</code> hintereinander. Achte auf die Reihenfolge!',start:`EINTRITT(alter)
// gib den Preis zurück
return 10`,inp:{alter:'12'},sol:`EINTRITT(alter)
if alter < 6
    return 0
else if alter < 18
    return 5
else if alter >= 65
    return 7
else
    return 10`,why:'<p>Wer 12 ist, ist „unter 18“ und bekommt 5. Die Frage „ab 65“ kommt erst dran, wenn die jüngeren Gruppen ausgeschlossen sind.</p>',chk:[[{alter:'4'},'Rückgabe: 0'],[{alter:'12'},'Rückgabe: 5'],[{alter:'30'},'Rückgabe: 10'],[{alter:'70'},'Rückgabe: 7']]}]});
})();
