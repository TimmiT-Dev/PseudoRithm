/* ===== Algorithmus-Lernkarte: Brute Force (erschöpfende Suche) =====
   Wie viele Kandidaten muss man durchprobieren, und wie lange dauert das?
   Teilmengen: 2ⁿ · Reihenfolgen: n! = n·(n−1)·…·1 · Zeit = Anzahl ÷ Kandidaten pro Sekunde, danach runden.
   Die Anzahlen werden mit BigInt gerechnet, damit auch 20! = 2 432 902 008 176 640 000 exakt bleibt. */
(function(){'use strict';
const ALK=window.ALK,Err=ALK.Err;
const NB=' ';                                   /* geschütztes Leerzeichen: Tausendergruppen brechen nie um (auch im PDF) */
/** Ganze Zahl (auch BigInt) mit Tausendergruppen, z. B. 40 320. @param {bigint|number} x @returns {string} */
const grp=x=>String(x).replace(/\B(?=(\d{3})+(?!\d))/g,NB);
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
/**
 * Kommazahl auf Deutsch: höchstens 4 gültige Stellen, sehr große Zahlen als „2,43 · 10¹⁸“.
 * @param {number} x Wert @returns {string}
 */
function de(x){if(x===0)return '0';if(x>=1e12){const e=Math.floor(Math.log10(x));return (x/10**e).toFixed(2).replace('.',',')+' · 10'+String(e).split('').map(c=>SUP[c]).join('')}
 if(Number.isInteger(x))return grp(x);const s=x>=1000?x.toFixed(1):String(+x.toPrecision(4));const [a,b]=s.split('.');return grp(a)+(b?','+b:'')}
/* Zeiteinheiten zum Umrechnen (ein Jahr = 365 Tage, wie in den Übungen) */
const UNITS=[['Jahre','Jahr',31536000],['Tage','Tag',86400],['Stunden','Stunde',3600],['Minuten','Minute',60]];
/**
 * Rechnet Sekunden in die größte passende Einheit um und rundet auf eine ganze Zahl.
 * @param {number} s Sekunden @returns {string} z. B. „≈ 8 Minuten (≈ 479 s)“
 */
function nice(s){if(s<0.5)return `weniger als eine Sekunde (≈ ${de(s)} s)`;const r=Math.round(s),u=UNITS.find(x=>s>=x[2]);
 if(!u)return `≈ <b>${de(r)} s</b>`;const v=Math.round(s/u[2]);return `≈ <b>${de(v)} ${v===1?u[1]:u[0]}</b> (≈ ${de(r)} s)`}
/** Fakultät als BigInt. @param {number} n @returns {bigint} */
const fac=n=>{let r=1n;for(let i=2;i<=n;i++)r*=BigInt(i);return r};
/** Alle Teilmengen von {1, …, n} als Text (nur für kleine n). @returns {string[]} */
const subsets=n=>Array.from({length:1<<n},(_,m)=>'{'+Array.from({length:n},(_,i)=>m>>i&1?i+1:null).filter(x=>x!==null).join(', ')+'}');
/** Alle Reihenfolgen von 1, …, n als Text (nur für kleine n). @returns {string[]} */
const perms=n=>{const out=[],a=Array.from({length:n},(_,i)=>i+1),go=k=>{if(k===n){out.push(a.join(''));return}for(let i=k;i<n;i++){[a[k],a[i]]=[a[i],a[k]];go(k+1);[a[k],a[i]]=[a[i],a[k]]}};go(0);return out};

/* ======================================================= Formeln kompakt (Abschnitt 1a, auch im PDF) */
const Q=a=>`<div class="lk-tpq">${a.map(x=>`<div><h5>${x[0]}</h5>${x[1]}</div>`).join('')}</div>`;
const WISSEN=()=>{const row=n=>`<tr><td>${n}</td><td>${grp(2n**BigInt(n))}</td><td>${grp(fac(n))}</td></tr>`;return `
<h4>Die drei Formeln</h4>
${Q([['Teilmengen: 2ⁿ','Jedes der n Elemente ist entweder <b>drin</b> oder <b>nicht drin</b> – zwei Möglichkeiten je Element:<br><b>2 · 2 · … · 2 = 2ⁿ</b>.<br>Beispiel: 8 Gegenstände → 2⁸ = 256 Auswahlen (Rucksack).'],
 ['Reihenfolgen: n!','Für den 1. Platz gibt es n Möglichkeiten, für den 2. noch n − 1, … für den letzten nur 1:<br><b>n! = n · (n − 1) · … · 1</b>.<br>Beispiel: 8 Städte → 8! = 40 320 Rundreisen-Reihenfolgen.'],
 ['Zeit','<b>Zeit = Anzahl ÷ Kandidaten pro Sekunde</b>, danach <b>runden</b>.<br>Beispiel: 40 320 ÷ 10 000 = 4,032 s ≈ <b>4 s</b>.<br>Große Werte in Minuten (÷ 60), Stunden (÷ 3 600), Tage (÷ 86 400) oder Jahre (÷ 31 536 000) umrechnen.']])}
<h4>Wie schnell wächst das?</h4>
<table class="lk-extab"><tr><th>n</th><th>Teilmengen 2ⁿ</th><th>Reihenfolgen n!</th></tr>${[5,8,10,12,15,20].map(row).join('')}</table>
<p>n! wächst noch viel schneller als 2ⁿ: Ab n = 4 ist n! größer, und bei n = 20 ist n! über zwei Billionen Mal so groß wie 2ⁿ.</p>
<h4>So rechnest du in der Klausur</h4>
<ol><li><b>Art erkennen:</b> „Auswahl, Teilmenge, mitnehmen oder nicht“ → 2ⁿ. „Reihenfolge, Anordnung, Rundreise, Permutation“ → n!.</li>
<li><b>Anzahl ausrechnen:</b> 2ⁿ durch Verdoppeln (2, 4, 8, 16 …), n! durch Malnehmen von oben (n · (n − 1) · …).</li>
<li><b>Teilen:</b> Anzahl ÷ Kandidaten pro Sekunde = Sekunden.</li>
<li><b>Runden</b> (auf ganze Sekunden) und bei großen Zahlen in eine passende Einheit umrechnen.</li></ol>
<div class="lk-tpex"><b>Beispiel</b><br>12 Städte, 1 000 000 Kandidaten pro Sekunde: 12! = 479 001 600 → 479 001 600 ÷ 1 000 000 = 479,0016 s ≈ <b>479 s ≈ 8 Minuten</b>.<br>Mit 13 Städten wären es schon 13-mal so viel: ≈ 104 Minuten.</div>`};

/* ======================================================= Brute Force */
ALK.add({id:'brute',ex:'Brute Force: Teilmengen, Reihenfolgen und Zeit',cat:'other',ico:'🔨',title:'Brute Force (erschöpfende Suche)',sub:'Alles ausprobieren: Teilmengen 2ⁿ, Reihenfolgen n!, Zeit = Anzahl ÷ Kandidaten/s',tag:'Θ(2ⁿ) / Θ(n!)',
in:[{id:'n',lab:'Anzahl der Elemente n (1 bis 20)',t:'int',def:8,lo:1,hi:20},{id:'k',lab:'Geprüfte Kandidaten pro Sekunde',t:'int',def:10000,lo:1,hi:1000000000000}],
chk:()=>null,
sim(inp,R){const n=inp.n,k=inp.k;if(!(k>=1))throw new Err('Bitte mindestens 1 Kandidat pro Sekunde.');
 R.label({mul:'Multiplikationen'});
 const head=Array.from({length:n},(_,i)=>String(i+1));
 const T=new Array(n).fill(null),P=new Array(n).fill(null);let t=1n,p=1n;
 /* Ansicht: zwei Rechentabellen (2ⁿ und n!), dazu je nach Schritt eine Rechnung oder Liste */
 const V=(ct,cp,extra)=>{const v=[{k:'table',lab:'Teilmengen: 2 · 2 · … · 2 = 2ⁿ',head,side:['Faktor','Anzahl bisher'],rows:[T.map(x=>x===null?'':'· 2'),T.map(x=>x===null?'?':grp(x))],cls:ct>=0?{['0:'+ct]:'hc',['1:'+ct]:'hc'}:{}},
  {k:'table',lab:'Reihenfolgen: n · (n − 1) · … · 1 = n!',head:head.map((_,i)=>'Platz '+(i+1)),side:['Faktor','Anzahl bisher'],rows:[P.map((x,i)=>x===null?'':'· '+(n-i)),P.map(x=>x===null?'?':grp(x))],cls:cp>=0?{['0:'+cp]:'hc',['1:'+cp]:'hc'}:{}}];
  if(extra)v.push({k:'html',html:extra});return v};
 const box=(h,b)=>`<div class="lk-vlab">${h}</div><div class="lk-box">${b}</div>`;
 const sS=()=>`teilmengen = ${grp(t)} · reihenfolgen = ${grp(p)}`;
 R.start(V(-1,-1),`<b>Brute Force</b> heißt: alle Möglichkeiten (Kandidaten) durchprobieren. Wie viele sind das bei n = ${n} Elementen – und wie lange braucht ein Rechner, der ${de(k)} Kandidaten pro Sekunde prüft?`,{ln:0,s:sS()});
 /* Teil 1: Teilmengen */
 for(let i=1;i<=n;i++){t*=2n;T[i-1]=t;R.inc('mul');
  R.step(V(i-1,-1),`Element ${i}: Jede bisherige Auswahl gibt es jetzt <b>ohne</b> und <b>mit</b> Element ${i} – doppelt so viele: ${grp(t/2n)} · 2 = <b>${grp(t)}</b>.`,{ln:R.L('teilmengen = teilmengen * 2'),s:sS(),grp:'Teilmengen zählen: 2ⁿ',inv:`teilmengen = 2^${i} = ${grp(t)} ✔`})}
 R.step(V(-1,-1,box(`Teilmengen von {1, …, ${n}}`,n<=4?`Alle ${grp(t)} Teilmengen: ${subsets(n).join(' ')}`:`2<sup>${n}</sup> = ${grp(t)} – zu viele zum Aufschreiben.`)),`Ergebnis: Es gibt <b>2<sup>${n}</sup> = ${grp(t)}</b> Teilmengen (die leere Menge und die ganze Menge zählen mit).`,{ln:R.L('print "Teilmengen'),s:sS(),grp:'Teilmengen zählen: 2ⁿ'});
 /* Teil 2: Reihenfolgen */
 for(let i=n;i>=1;i--){p*=BigInt(i);P[n-i]=p;R.inc('mul');
  R.step(V(-1,n-i),`Platz ${n-i+1}: Es sind noch <b>${i}</b> Element${i===1?'':'e'} übrig, also ${i} Möglichkeit${i===1?'':'en'}: ${grp(p/BigInt(i))} · ${i} = <b>${grp(p)}</b>.`,{ln:R.L('reihenfolgen = reihenfolgen * i'),s:sS(),grp:'Reihenfolgen zählen: n!',inv:`reihenfolgen = ${n}·…·${i} = ${grp(p)} ✔`})}
 R.step(V(-1,-1,box(`Reihenfolgen von 1, …, ${n}`,n<=4?`Alle ${grp(p)} Reihenfolgen: ${perms(n).join(' ')}`:`${n}! = ${Array.from({length:Math.min(n,4)},(_,i)=>n-i).join(' · ')}${n>4?' · … · 1':''} = ${grp(p)}`)),`Ergebnis: Es gibt <b>${n}! = ${grp(p)}</b> Reihenfolgen.`,{ln:R.L('print "Reihenfolgen'),s:sS(),grp:'Reihenfolgen zählen: n!'});
 /* Teil 3: Zeit = Anzahl ÷ Kandidaten pro Sekunde, danach runden */
 const st=Number(t)/k,sp=Number(p)/k;
 R.step(V(-1,-1,box('Zeit für alle Teilmengen',`${grp(t)} ÷ ${grp(k)} = ${de(st)} s<br>gerundet: ${nice(st)}`)),`Zeit = Anzahl ÷ Kandidaten pro Sekunde: ${grp(t)} ÷ ${grp(k)} = ${de(st)} Sekunden. Gerundet: ${nice(st)}.`,{ln:R.L('print "Zeit:", teilmengen'),s:sS(),grp:'Zeit berechnen und runden'});
 R.step(V(-1,-1,box('Zeit für alle Reihenfolgen',`${grp(p)} ÷ ${grp(k)} = ${de(sp)} s<br>gerundet: ${nice(sp)}`)),`Für die Reihenfolgen: ${grp(p)} ÷ ${grp(k)} = ${de(sp)} Sekunden. Gerundet: ${nice(sp)}.`,{ln:R.L('print "Zeit:", reihenfolgen'),s:sS(),grp:'Zeit berechnen und runden'});
 R.final=`n = ${n}: <b>2<sup>${n}</sup> = ${grp(t)}</b> Teilmengen (${nice(st)}) · <b>${n}! = ${grp(p)}</b> Reihenfolgen (${nice(sp)}) bei ${de(k)} Kandidaten pro Sekunde.`},
eli:{what:'<b>Brute Force</b> („rohe Gewalt“, auch <b>erschöpfende Suche</b>) löst ein Problem, indem es <b>alle</b> möglichen Lösungen (Kandidaten) durchprobiert und die beste bzw. eine passende auswählt. Die Karte zeigt die Formeln, mit denen man ausrechnet, wie viele Kandidaten es gibt und wie lange das dauert.',
 prob:'Brute Force ist immer richtig, aber oft viel zu langsam. In Testaten wird gefragt: Wie viele Teilmengen bzw. Reihenfolgen gibt es, und wie viele Sekunden braucht ein Rechner dafür?',
 idea:'Ein Zahlenschloss mit 3 Rädern (0 bis 9) knackt man mit Brute Force, indem man alle 1 000 Kombinationen durchprobiert. Genauso beim Rucksack (welche Gegenstände nehme ich mit? → <b>Teilmengen</b>) oder bei der Rundreise (in welcher Reihenfolge besuche ich die Städte? → <b>Reihenfolgen</b>).</p><p><b>Beispiel</b> (Moodle-Testat Woche 3, 10 000 Kandidaten pro Sekunde):<table class="lk-extab"><tr><th>Frage</th><th>Formel</th><th>Anzahl</th><th>Zeit</th></tr><tr><td>8 Gegenstände: alle Auswahlen</td><td>2⁸</td><td>256</td><td>0,0256 s ≈ 0 s</td></tr><tr><td>8 Städte: alle Reihenfolgen</td><td>8! = 8 · 7 · … · 1</td><td>40 320</td><td>4,032 s ≈ <b>4 s</b></td></tr></table>',
 steps:['<b>Art erkennen:</b> Teilmengen (drin/nicht drin) oder Reihenfolgen (Anordnung)?','<b>Teilmengen:</b> 2ⁿ – mit 1 anfangen und n-mal verdoppeln.','<b>Reihenfolgen:</b> n! = n · (n − 1) · … · 1 – mit 1 anfangen und nacheinander mit n, n − 1, …, 1 malnehmen.','<b>Zeit:</b> Anzahl ÷ Kandidaten pro Sekunde = Sekunden.','<b>Runden</b> und, wenn die Zahl groß ist, in Minuten, Stunden, Tage oder Jahre umrechnen.'],
 why:'<b>Teilmengen:</b> Jedes Element hat zwei Zustände (drin oder nicht), unabhängig von den anderen – das ergibt 2 · 2 · … · 2 = 2ⁿ Kombinationen. <b>Reihenfolgen:</b> Wer auf Platz 1 steht, kann man aus n Elementen wählen; danach sind für Platz 2 nur noch n − 1 übrig, usw. – Produktregel: n · (n − 1) · … · 1 = n!. <b>Zeit:</b> Wenn in einer Sekunde k Kandidaten geprüft werden, braucht man für A Kandidaten A ÷ k Sekunden.',
 elems:'Es wird nichts sortiert oder umgebaut – es wird nur gezählt. Jeder Kandidat würde beim echten Brute Force genau einmal geprüft.',
 words:['<b>Kandidat:</b> eine mögliche Lösung, die geprüft wird.','<b>Teilmenge:</b> Auswahl von Elementen (Reihenfolge egal).','<b>Permutation / Reihenfolge:</b> Anordnung aller Elemente.','<b>n! (n Fakultät):</b> n · (n − 1) · … · 2 · 1, z. B. 4! = 24.','<b>exponentiell:</b> wächst wie 2ⁿ – jedes Element mehr verdoppelt den Aufwand.']},
vars:[['n','Anzahl der Elemente (Gegenstände, Städte, …).'],['k','Wie viele Kandidaten der Rechner pro Sekunde prüft.'],['teilmengen','Anzahl der Teilmengen, am Ende 2ⁿ.'],['reihenfolgen','Anzahl der Reihenfolgen, am Ende n!.'],['i','Laufvariable der Schleifen.']],
time:{best:'Θ(2ⁿ) bzw. Θ(n!)',avg:'Θ(2ⁿ) bzw. Θ(n!)',worst:'Θ(2ⁿ) bzw. Θ(n!)',why:'<p><b>Wie kommt man darauf?</b> Brute Force prüft <b>jeden</b> Kandidaten: alle 2ⁿ Teilmengen (z. B. KNAPSACK-EXHAUSTIVE) oder alle n! Reihenfolgen (z. B. PERMUTE). Kostet die Prüfung eines Kandidaten Θ(n), sind es sogar Θ(n · 2ⁿ) bzw. Θ(n · n!).</p><p>Das <b>Zählen</b> in dieser Karte selbst ist nur eine Schleife: Θ(n) Multiplikationen.</p><p>Darum ist Brute Force nur für kleine n brauchbar – jedes Element mehr verdoppelt (2ⁿ) bzw. ver-n-facht (n!) die Zeit. (Vorlesung: erschöpfende Suche, Entwurfsstrategien)</p>'},
space:{big:'Θ(1)',why:'<p>Zum Zählen reichen zwei Variablen.</p>'},
pro:['Immer <b>richtig</b>: Es wird garantiert die beste Lösung gefunden.','Einfach zu verstehen und zu programmieren.','Gut als Vergleich, um schnellere Verfahren (Greedy, dynamische Programmierung) zu prüfen.'],
con:['Exponentielle bzw. faktorielle Laufzeit: Schon bei n = 20 Städten gibt es 20! ≈ 2,4 · 10¹⁸ Reihenfolgen – selbst bei einer Milliarde pro Sekunde über 77 Jahre.','Nur für sehr kleine Eingaben nutzbar.'],
inv:{loop:'for-Schleifen (Verdoppeln bzw. Malnehmen)',formal:'Nach dem i-ten Durchlauf der ersten Schleife gilt <code>teilmengen = 2^i</code>. In der zweiten Schleife gilt vor dem Durchlauf mit i: <code>reihenfolgen = n · (n − 1) · … · (i + 1)</code> (leeres Produkt = 1). (eigene Formulierung)',
 init:'Vor dem ersten Durchlauf ist teilmengen = 1 = 2⁰ und reihenfolgen = 1 (leeres Produkt) ✔.',keep:'Jeder Durchlauf verdoppelt teilmengen (2^(i−1) · 2 = 2^i) bzw. multipliziert reihenfolgen mit dem nächsten Faktor i.',term:'Nach der ersten Schleife ist teilmengen = 2ⁿ, nach der zweiten reihenfolgen = n · (n − 1) · … · 1 = n!.',
 simple:{stay:'Nach i Elementen steht in teilmengen die Zahl der Auswahlen aus diesen i Elementen.',before:'Ohne Element gibt es genau eine Auswahl: die leere Menge.',keep:'Ein neues Element verdoppelt die Auswahlen: alle alten ohne und alle alten mit ihm.',end:'Nach n Elementen sind es 2ⁿ.',ex:'n = 3: 1 → 2 → 4 → 8 Teilmengen; 1 → 3 → 6 → 6 Reihenfolgen (3 · 2 · 1).'}},
more:[{h:'Formeln kompakt: 2ⁿ, n!, Zeit und Runden',nav:'Formeln kompakt',html:()=>WISSEN(),pdf:WISSEN()}]});
})();
