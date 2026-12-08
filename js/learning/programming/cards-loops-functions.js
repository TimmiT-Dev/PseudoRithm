/* ===== Programmieren lernen: Inhalte Teil 2 (Schleifen, Funktionen, Rekursion) ===== */
(function(){'use strict';
const A=window.ALK.progAdd;
const box=(t,c)=>`<div class="lk-box ${c||''}">${t}</div>`;
/* ---------- 6. For ---------- */
A({id:'p-for',ico:'🔁',title:'For-Schleife',sub:'Etwas eine bestimmte Anzahl Mal wiederholen',tag:'for i = 1 to n',
what:`<p>Stell dir vor, du sollst 100-mal <i>„Ich soll nicht schwatzen“</i> schreiben. Du würdest nicht 100 Zeilen tippen, sondern sagen: <i>„Mach das 100-mal.“</i> Genau das erledigt eine <b>Schleife</b>.</p>
<p>Die <b>for-Schleife</b> benutzt man, wenn man <b>vorher weiß, wie oft</b> etwas wiederholt werden soll. Sie hat einen <b>Zähler</b> (oft <code>i</code>), der bei jedem Durchlauf um 1 größer wird:</p>
<ul><li>Du legst fest, <b>wo der Zähler startet</b> und <b>wo er endet</b>: <code>for i = 1 to 5</code> → i ist nacheinander 1, 2, 3, 4, 5.</li><li>Alles, was <b>eingerückt</b> darunter steht, wird bei jedem Durchlauf ausgeführt. Das ist der <b>Schleifenrumpf</b>.</li><li>Start <i>und</i> Ende sind <b>mit dabei</b>.</li></ul>
${box('<b>Merke:</b> Eine Schleife ist wie ein Karussell: Der Rumpf dreht eine Runde nach der anderen, bis der Zähler sein Ziel erreicht hat.')}`,
ex:{code:`SUMME(n)
summe = 0
for i = 1 to n
    summe = summe + i
return summe`,inp:{n:'4'},
intro:`<p>Wir addieren alle Zahlen von 1 bis <b>n = 4</b>: 1 + 2 + 3 + 4. Die Variable <code>summe</code> ist wie ein Sparschwein, in das bei jedem Durchlauf <code>i</code> hineinkommt. Achte auf <code>i</code> und <code>summe</code> rechts.</p>`,
after:`<p>Die Schleife läuft genau <b>n-mal</b>. Bei <code>n = 100</code> wären es 100 Durchläufe – dasselbe kurze Programm genügt trotzdem.</p>`,
trace(T){T.call('SUMME',[['n',4]]);T.step(-1,'Das Programm startet mit <b>n = 4</b>.');
 T.set('summe',0);T.step(1,'<code>summe = 0</code> – das Sparschwein ist leer.');
 let s=0;for(let i=1;i<=4;i++){T.set('i',i);T.step(2,i===1?`<code>for i = 1 to n</code> – der Zähler <b>i</b> startet bei 1. Durchlauf ${i} von 4.`:`Zurück zum Schleifenkopf: i wird um 1 größer → <b>i = ${i}</b>. Durchlauf ${i} von 4.`);
  s+=i;T.set('summe',s);T.step(3,`<code>summe = summe + i</code> – ${s-i} + ${i} = <b>${s}</b>.`)}
 T.step(2,'i wäre jetzt 5. Das ist größer als n = 4 → die Schleife ist <b>zu Ende</b>.');
 T.print('Rückgabe: 10');T.step(4,'<code>return summe</code> – die Funktion liefert <b>10</b> zurück.')}},
not:{intro:`<p>Der <b>Schleifenkopf</b> steht in einer Zeile. Der Rumpf darunter ist <b>eingerückt</b>.</p>`,
rows:[['for i = 1 to 5\n    print i','i läuft von 1 bis 5 (jeweils mit dabei). Gibt 1 2 3 4 5 aus.'],['for i = 5 downto 1\n    print i','<code>downto</code> zählt <b>rückwärts</b>: 5 4 3 2 1.'],['for i = 0 to length(A) - 1','Typisch bei Arrays: i läuft über alle Indizes.'],['for x in A\n    print x','„Für jedes x in A“: x ist nacheinander jedes Element. Praktisch, wenn man den Index nicht braucht.'],['for i = 1 to 3\n    for j = 1 to 3','Schleifen dürfen <b>ineinander</b> stehen (verschachtelt): 3 · 3 = 9 Durchläufe.']],
tip:'<b>Tipp:</b> Den Zähler <code>i</code> darfst du im Rumpf lesen (<code>print i</code>), aber du solltest ihn dort nicht selbst ändern.'},
tasks:[
{t:'Von 1 bis n',q:'<p>Schreibe <code>ZAEHLEN(n)</code>: Gib die Zahlen von 1 bis n aus – jede in einer eigenen Zeile.</p>',tip:'<code>for i = 1 to n</code> und im Rumpf <code>print i</code>.',start:`ZAEHLEN(n)
// gib 1, 2, ..., n aus
print 0`,inp:{n:'5'},sol:`ZAEHLEN(n)
for i = 1 to n
    print i`,why:'<p>Der Rumpf <code>print i</code> wird n-mal ausgeführt, jedes Mal mit einem größeren i.</p>',chk:[[{n:'3'},'1\n2\n3']]},
{t:'Array aufsummieren',q:'<p>Schreibe <code>SUMMEARRAY(A)</code>: Addiere <b>alle Zahlen</b> im Array und gib die Summe zurück. Für <code>[3, 5, 2]</code> kommt 10 heraus.</p>',tip:'<code>summe = 0</code> – dann <code>for x in A</code> und <code>summe = summe + x</code>.',start:`SUMMEARRAY(A)
summe = 0
// addiere alle Elemente von A zu summe
return summe`,inp:{A:'[3,5,2]'},sol:`SUMMEARRAY(A)
summe = 0
for x in A
    summe = summe + x
return summe`,why:'<p><code>for x in A</code> geht der Reihe nach alle Elemente durch. Auch für ein Array mit 1000 Zahlen reicht dieses Programm.</p>',chk:[[{A:'[3,5,2]'},'Rückgabe: 10'],[{A:'[10,20]'},'Rückgabe: 30']]},
{t:'Countdown',q:'<p>Schreibe <code>COUNTDOWN(n)</code>: Zähle von n <b>rückwärts</b> bis 1 (jede Zahl in einer Zeile) und gib am Ende <code>Start!</code> aus.</p>',tip:'<code>downto</code> statt <code>to</code>. Das <code>print "Start!"</code> steht <i>nach</i> der Schleife (nicht eingerückt).',start:`COUNTDOWN(n)
// zähle von n bis 1 rückwärts
print "Start!"`,inp:{n:'5'},sol:`COUNTDOWN(n)
for i = n downto 1
    print i
print "Start!"`,why:'<p>Die Zeile <code>print "Start!"</code> ist nicht eingerückt – sie gehört nicht zum Rumpf und läuft darum erst, wenn die Schleife fertig ist.</p>',chk:[[{n:'3'},'3\n2\n1\nStart!']]}]});
/* ---------- 7. While ---------- */
A({id:'p-while',ico:'♻️',title:'While-Schleife',sub:'Wiederholen, solange eine Bedingung stimmt',tag:'while …',
what:`<p>Manchmal weiß man <b>nicht vorher, wie oft</b> etwas wiederholt werden muss. Beispiel: <i>„Spare jeden Monat 15 €, <b>solange</b> du noch keine 50 € hast.“</i> Wie viele Monate das dauert, siehst du erst unterwegs. Dafür gibt es die <b>while-Schleife</b> („solange“).</p>
<ul><li>Nach <code>while</code> steht eine <b>Bedingung</b> (Frage mit wahr/falsch, wie bei <code>if</code>).</li><li>Ist sie <b>wahr</b>, läuft der eingerückte Rumpf – danach wird die Bedingung <b>erneut geprüft</b>.</li><li>Ist sie <b>falsch</b>, ist die Schleife zu Ende.</li><li>Die Bedingung wird <b>vor jedem Durchlauf</b> geprüft – manchmal läuft der Rumpf also gar nicht.</li></ul>
${box('<b>Vorsicht, Endlosschleife!</b> Im Rumpf muss sich etwas ändern, damit die Bedingung irgendwann falsch wird. Sonst läuft das Programm ewig. (Der Editor bricht nach 3 Sekunden ab.)','wa')}
${box('<b>for oder while?</b> Anzahl vorher bekannt (n-mal, für jedes Element) → <b>for</b>. Anzahl unbekannt, es gibt nur ein Ziel („bis …“) → <b>while</b>.','ok')}`,
ex:{code:`SPAREN(ziel)
konto = 0
monate = 0
while konto < ziel
    konto = konto + 15
    monate = monate + 1
return monate`,inp:{ziel:'50'},
intro:`<p>Wir sparen jeden Monat 15 € und wollen <b>ziel = 50 €</b> erreichen. Wie viele Monate dauert das? Beobachte, wie nach jedem Durchlauf die Bedingung <code>konto &lt; ziel</code> neu geprüft wird.</p>`,
after:`<p>Nach 3 Monaten sind es 45 € – das ist noch &lt; 50, also geht es weiter. Nach dem 4. Monat sind es 60 €: Die Bedingung ist falsch, die Schleife endet. Ergebnis: <b>4 Monate</b>.</p>`,
trace(T){T.call('SPAREN',[['ziel',50]]);T.step(-1,'Das Programm startet mit <b>ziel = 50</b>.');
 T.set('konto',0);T.step(1,'<code>konto = 0</code> – wir fangen mit 0 € an.');T.set('monate',0);T.step(2,'<code>monate = 0</code> – noch kein Monat vergangen.');
 let k=0,m=0;while(true){T.step(3,`<code>while konto &lt; ziel</code> – ist ${k} &lt; 50? <b>${k<50?'Ja → TRUE, ein weiterer Durchlauf.':'Nein → FALSE, die Schleife ist zu Ende.'}</b>`);if(k>=50)break;
  k+=15;T.set('konto',k);T.step(4,`<code>konto = konto + 15</code> – ${k-15} + 15 = <b>${k}</b>.`);m++;T.set('monate',m);T.step(5,`<code>monate = monate + 1</code> – ein Monat mehr: <b>${m}</b>.`)}
 T.print('Rückgabe: 4');T.step(6,'<code>return monate</code> – es dauerte <b>4 Monate</b>.')}},
not:{intro:`<p>Wie beim <code>if</code>: Der Rumpf ist <b>eingerückt</b>.</p>`,
rows:[['while bedingung\n    anweisungen','Wiederholt die Anweisungen, solange die Bedingung wahr ist.'],['while n > 1\n    n = floor(n / 2)','Beispiel: n wird halbiert, bis es 1 oder kleiner ist. <code>floor</code> rundet ab.'],['while a != b','Bedingungen dürfen alles enthalten, was wahr/falsch ergibt (auch <code>and</code>, <code>or</code>).'],['repeat\n    anweisungen\nuntil bedingung','Variante: Der Rumpf läuft <b>mindestens einmal</b>, danach wird geprüft; Ende, sobald die Bedingung <b>wahr</b> ist.']],
tip:'<b>Checkliste für jede while-Schleife:</b> ① Startwerte vor der Schleife setzen. ② Bedingung prüfen. ③ Im Rumpf etwas ändern, damit die Schleife irgendwann endet.'},
tasks:[
{t:'Verdoppeln',q:'<p>Schreibe <code>VERDOPPELN(ziel)</code>: Starte mit <code>zahl = 1</code> und verdopple sie, <b>solange sie kleiner als ziel ist</b>. Gib zurück, wie oft du verdoppelt hast. Für <code>ziel = 1000</code> sind es 10.</p>',tip:'Zwei Variablen: <code>zahl</code> und <code>schritte</code>. Beide werden im Rumpf geändert.',start:`VERDOPPELN(ziel)
zahl = 1
schritte = 0
// verdopple zahl, solange sie kleiner als ziel ist
return schritte`,inp:{ziel:'1000'},sol:`VERDOPPELN(ziel)
zahl = 1
schritte = 0
while zahl < ziel
    zahl = zahl * 2
    schritte = schritte + 1
return schritte`,why:'<p>1, 2, 4, …, 512 sind kleiner als 1000, dann kommt 1024 – nach 10 Verdopplungen ist die Bedingung falsch.</p>',chk:[[{ziel:'1000'},'Rückgabe: 10'],[{ziel:'8'},'Rückgabe: 3']]},
{t:'Quersumme',q:'<p>Schreibe <code>QUERSUMME(n)</code>: Addiere alle Ziffern von n. Für <code>123</code> kommt 1 + 2 + 3 = 6 heraus.</p>',tip:'Die letzte Ziffer ist <code>n mod 10</code>. Den Rest bekommst du mit <code>n = floor(n / 10)</code>. Wiederhole, solange <code>n &gt; 0</code>.',start:`QUERSUMME(n)
summe = 0
// nimm Ziffer für Ziffer von hinten
return summe`,inp:{n:'123'},sol:`QUERSUMME(n)
summe = 0
while n > 0
    summe = summe + n mod 10
    n = floor(n / 10)
return summe`,why:'<p>Bei 123: Rest 3 → summe 3, n wird 12. Rest 2 → summe 5, n wird 1. Rest 1 → summe 6, n wird 0. Schluss.</p>',chk:[[{n:'123'},'Rückgabe: 6'],[{n:'9875'},'Rückgabe: 29']]},
{t:'Halbieren',q:'<p>Schreibe <code>HALBIEREN(n)</code>: Wie oft kann man n <b>halbieren</b> (abrunden), bis nur noch 1 übrig ist? Für <code>100</code>: 100 → 50 → 25 → 12 → 6 → 3 → 1, also <b>6</b>.</p>',tip:'<code>n = floor(n / 2)</code> halbiert und rundet ab.',start:`HALBIEREN(n)
schritte = 0
// halbiere n, solange n größer als 1 ist
return schritte`,inp:{n:'100'},sol:`HALBIEREN(n)
schritte = 0
while n > 1
    n = floor(n / 2)
    schritte = schritte + 1
return schritte`,why:'<p>Das Halbieren dauert nur wenige Schritte – selbst aus einer Million wird in 20 Schritten 1.</p>',chk:[[{n:'100'},'Rückgabe: 6'],[{n:'1'},'Rückgabe: 0']]}]});
/* ---------- Funktionen (steht in der Liste an erster Stelle)  ---------- */
A({id:'p-fun',ico:'⚙️',title:'Funktionen',sub:'Eigene Befehle mit Eingabe und Ergebnis',tag:'NAME(x) · return',
what:`<p>Eine <b>Funktion</b> ist wie eine <b>kleine Maschine</b> oder ein <b>Rezept</b>: Du gibst etwas hinein (z. B. eine Zahl), die Maschine arbeitet und gibt ein <b>Ergebnis</b> heraus. Was drin passiert, musst du beim Benutzen nicht mehr wissen.</p>
<ul><li>Eine Funktion hat einen <b>Namen</b>, z. B. <code>QUADRAT</code>.</li><li>Was man hineingibt, heißt <b>Parameter</b> (in Klammern): <code>QUADRAT(x)</code>.</li><li>Was herauskommt, gibt man mit <code>return</code> zurück: <b>Rückgabewert</b>.</li><li>Man <b>ruft</b> sie auf, indem man Namen und Wert schreibt: <code>QUADRAT(5)</code> – und bekommt 25.</li></ul>
${box('<b>Darum beginnt jedes Programm mit einer Funktion:</b> Schon die Kopfzeile eines Beispiels wie <code>HALLO()</code> oder <code>SUMME(n)</code> ist eine Funktion. Alles, was du auf den anderen Karten schreibst, steht <i>in</i> einer solchen Funktion. Darum lernst du sie zuerst kennen.','ok')}
${box('<b>Warum Funktionen?</b> Man schreibt etwas <b>einmal</b> und benutzt es beliebig oft. Außerdem wird ein großes Programm in kleine, überschaubare Stücke zerlegt.')}`,
ex:{code:`START()
print "Das Quadrat von 5 ist", QUADRAT(5)
print "3 + 4 =", ADDIERE(3, 4)

QUADRAT(x)
return x * x

ADDIERE(a, b)
return a + b`,inp:{},
intro:`<p>Hier gibt es drei Funktionen: <code>START</code> (das Hauptprogramm, es steht immer <b>zuerst</b>) sowie <code>QUADRAT</code> und <code>ADDIERE</code>. Rechts siehst du die <b>Aufrufe</b>: Wird eine Funktion aufgerufen, bekommt sie einen eigenen Kasten mit ihren Parametern. Ist sie fertig, verschwindet der Kasten wieder.</p>`,
after:`<p>Jede Funktion hat ihre <b>eigenen</b> Variablen: Das <code>x</code> in <code>QUADRAT</code> kennt <code>ADDIERE</code> nicht.</p>`,
trace(T){T.call('START',[]);T.step(-1,'Das Hauptprogramm <b>START</b> läuft.');
 T.step(1,'<code>print "Das Quadrat von 5 ist", QUADRAT(5)</code> – um das auszugeben, muss zuerst <code>QUADRAT(5)</code> berechnet werden.');
 T.call('QUADRAT',[['x',5]]);T.step(4,'<b>QUADRAT</b> wird aufgerufen. Der Parameter <b>x</b> bekommt den Wert 5.');
 T.step(5,'<code>return x * x</code> – 5 · 5 = <b>25</b>. Dieser Wert wird an den Aufrufer zurückgegeben.');T.ret();
 T.print('Das Quadrat von 5 ist 25');T.step(1,'Zurück in START: <code>QUADRAT(5)</code> hat 25 geliefert. Jetzt wird die Zeile ausgegeben.');
 T.step(2,'<code>ADDIERE(3, 4)</code> muss berechnet werden.');
 T.call('ADDIERE',[['a',3],['b',4]]);T.step(7,'<b>ADDIERE</b> wird mit zwei Werten aufgerufen: a = 3 und b = 4. Die Werte werden der Reihe nach den Parametern zugeordnet.');
 T.step(8,'<code>return a + b</code> – 3 + 4 = <b>7</b>.');T.ret();
 T.print('3 + 4 = 7');T.step(2,'Zurück in START: das Ergebnis 7 wird ausgegeben.');T.step(-1,'Fertig.')}},
not:{intro:`<p>Eine Funktion beginnt mit einer <b>Kopfzeile</b>: Name in GROSSBUCHSTABEN und die Parameter in Klammern. Darunter steht der <b>eingerückte Rumpf</b>. Zwischen Funktionen darf eine Leerzeile stehen.</p>`,
rows:[['QUADRAT(x)\n    return x * x','Definition: Name, Parameter in Klammern, Rumpf mit <code>return</code>.'],['ADDIERE(a, b)','Mehrere Parameter werden mit Komma getrennt.'],['y = QUADRAT(5)','Aufruf: Das Ergebnis (25) wird in der Variable y gespeichert.'],['print QUADRAT(3) + 1','Aufrufe darf man mitten in Rechnungen benutzen: 10.'],['return x','<code>return</code> beendet die Funktion sofort und liefert den Wert zurück.'],['HALLO()','Eine Funktion <b>ohne Parameter</b> hat leere Klammern.']],
tip:'<b>Merke:</b> Die <b>erste</b> Funktion im Editor ist das Hauptprogramm – sie wird beim Drücken von ▶ gestartet. Ihre Parameter trägst du über dem Editor ein. Die anderen Funktionen werden von ihr aufgerufen.'},
tasks:[]});
/* ---------- 9. Rekursion ---------- */
A({id:'p-rec',ico:'🪆',title:'Rekursion',sub:'Eine Funktion ruft sich selbst auf',tag:'FAK(n − 1)',
what:`<p>Kennst du <b>russische Matroschka-Puppen</b>? In jeder Puppe steckt eine kleinere, bis zur allerkleinsten. Bei der <b>Rekursion</b> ruft eine Funktion <b>sich selbst</b> auf – aber mit einem <b>kleineren</b> Problem.</p>
<p>Jede Rekursion braucht zwei Dinge:</p>
<ul><li><b>Basisfall</b> („die kleinste Puppe“): ein so einfacher Fall, dass man die Antwort direkt weiß. Hier hört die Rekursion auf.</li><li><b>Rekursiver Fall</b>: Die Funktion ruft sich mit einem <b>kleineren</b> Wert noch einmal auf und baut mit dem Ergebnis die Antwort zusammen.</li></ul>
${box('<b>Beispiel Fakultät:</b> <code>5! = 5 · 4 · 3 · 2 · 1</code>. Anders gesagt: <code>5! = 5 · 4!</code>, und <code>4! = 4 · 3!</code> … bis <code>1! = 1</code> (Basisfall).')}
${box('<b>Ohne Basisfall</b> ruft sich die Funktion endlos selbst auf – wie Spiegel, die sich gegenüberstehen. Das Programm bricht mit einem Fehler ab.','wa')}`,
ex:{code:`FAK(n)
if n <= 1
    return 1
return n * FAK(n - 1)`,inp:{n:'4'},
intro:`<p>Wir berechnen <b>FAK(4)</b>. Rechts wächst der <b>Aufrufstapel</b> – jeder Aufruf bekommt einen eigenen Kasten mit seinem eigenen <code>n</code>. Zuerst baut sich der Stapel bis zum Basisfall auf, dann laufen die Ergebnisse <b>von oben nach unten zurück</b>.</p>`,
after:`<p>Die Funktion hat sich 4-mal aufgerufen (FAK(4), FAK(3), FAK(2), FAK(1)). Jeder wartende Aufruf konnte erst weiterrechnen, als der darüber fertig war.</p>`,
trace(T){const rec=(n)=>{T.call('FAK',[['n',n]]);
  T.step(n===4?-1:3,n===4?'<b>FAK(4)</b> wird aufgerufen.':`Neuer Aufruf: <b>FAK(${n})</b> – mit eigenem n = ${n}. Der Aufrufer wartet.`);
  T.step(1,`<code>if n &lt;= 1</code> – ist ${n} ≤ 1? <b>${n<=1?'Ja → Basisfall!':'Nein'}</b>`);
  if(n<=1){T.step(2,'<code>return 1</code> – der Basisfall liefert direkt <b>1</b>. Es gibt keinen weiteren Aufruf. Ab jetzt laufen die Ergebnisse zurück.');T.ret();return 1}
  T.step(3,`<code>return n * FAK(n - 1)</code> – dazu muss erst <b>FAK(${n-1})</b> berechnet werden. FAK(${n}) wartet.`);
  const v=rec(n-1);const r=n*v;
  T.step(3,`Zurück in <b>FAK(${n})</b>: FAK(${n-1}) hat ${v} geliefert. Jetzt: ${n} · ${v} = <b>${r}</b>. Dieser Wert geht an den Aufrufer zurück.`);T.ret();return r};
 const res=rec(4);T.print('Rückgabe: '+res);T.step(-1,`Alle Aufrufe sind fertig – das Ergebnis: <b>4! = ${res}</b>.`)}},
not:{intro:`<p>In der Notation gibt es nichts Neues – eine Funktion benutzt in ihrem Rumpf einfach <b>ihren eigenen Namen</b>.</p>`,
rows:[['if n <= 1\n    return 1','<b>Basisfall:</b> kleinster Fall, direkte Antwort – keine Selbstaufrufe mehr.'],['return n * FAK(n - 1)','<b>Rekursiver Fall:</b> Die Funktion ruft sich selbst auf – mit einem <b>kleineren</b> Wert (n − 1).'],['FAK(n - 1)','Der Parameter muss bei jedem Aufruf dem Basisfall <b>näher kommen</b> – sonst endet es nie.']],
tip:'<b>Checkliste:</b> ① Was ist der Basisfall? ② Wie verkleinere ich das Problem? ③ Wie baue ich aus der Antwort des kleineren Problems meine Antwort zusammen? – Der Basisfall steht fast immer <b>am Anfang</b>.'},
tasks:[
{t:'Summe bis n',q:'<p>Schreibe <code>SUMMEBIS(n)</code> <b>rekursiv</b>: Sie gibt 1 + 2 + … + n zurück. Gedanke: <i>Die Summe bis n ist n plus die Summe bis n − 1.</i> Die Summe bis 0 ist 0. Für 4 kommt 10 heraus.</p>',tip:'Basisfall: <code>n = 0</code> → <code>return 0</code>. Sonst: <code>return n + SUMMEBIS(n - 1)</code>.',start:`SUMMEBIS(n)
// Basisfall und rekursiver Fall
return 0`,inp:{n:'4'},sol:`SUMMEBIS(n)
if n = 0
    return 0
return n + SUMMEBIS(n - 1)`,why:'<p>SUMMEBIS(4) = 4 + SUMMEBIS(3) = 4 + 3 + SUMMEBIS(2) … = 4 + 3 + 2 + 1 + 0 = 10.</p>',chk:[[{n:'4'},'Rückgabe: 10'],[{n:'0'},'Rückgabe: 0']]},
{t:'Rekursiver Countdown',q:'<p>Schreibe <code>COUNTDOWN(n)</code> <b>ohne Schleife</b>: Die Funktion gibt n aus und ruft sich dann mit n − 1 auf. Bei <code>n = 0</code> gibt sie <code>Start!</code> aus und hört auf. Für 3: <code>3 2 1 Start!</code> (jeweils eigene Zeile).</p>',tip:'Basisfall: <code>if n = 0</code> → <code>print "Start!"</code>. Sonst: <code>print n</code> und <code>COUNTDOWN(n - 1)</code>.',start:`COUNTDOWN(n)
// Basisfall: n = 0 -> Start!
print "?"`,inp:{n:'3'},sol:`COUNTDOWN(n)
if n = 0
    print "Start!"
else
    print n
    COUNTDOWN(n - 1)`,why:'<p>Jeder Aufruf gibt seine Zahl aus und übergibt die Arbeit an den nächsten Aufruf mit kleinerem n – bis der Basisfall n = 0 kommt.</p>',chk:[[{n:'3'},'3\n2\n1\nStart!']]},
{t:'Potenz',q:'<p>Schreibe <code>POTENZ(b, e)</code> <b>rekursiv</b>: b hoch e (b · b · … e-mal). Gedanke: <i>b hoch e ist b mal (b hoch e − 1)</i>; b hoch 0 ist 1. <code>POTENZ(2, 10)</code> ergibt 1024.</p>',tip:'Basisfall: <code>e = 0</code> → 1. Sonst <code>return b * POTENZ(b, e - 1)</code>.',start:`POTENZ(b, e)
// Basisfall: e = 0
return 1`,inp:{b:'2',e:'10'},sol:`POTENZ(b, e)
if e = 0
    return 1
return b * POTENZ(b, e - 1)`,why:'<p>Bei jedem Aufruf wird e um 1 kleiner. Bei e = 0 ist der Basisfall erreicht, danach laufen die Multiplikationen zurück: 1 · 2 · 2 · … = 1024.</p>',chk:[[{b:'2',e:'10'},'Rückgabe: 1024'],[{b:'3',e:'0'},'Rückgabe: 1']]}]});
const PP=window.ALK.PROG,kf=PP.findIndex(x=>x.id==='p-fun');PP.unshift(PP.splice(kf,1)[0]);
})();
