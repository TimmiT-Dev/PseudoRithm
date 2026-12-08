/* ===== Algorithmus-Lernkarten: Suchen, Auswählen, Zeichenketten ===== */
(function(){'use strict';
const ALK=window.ALK,A_=ALK.A,fmt=ALK.fmt;
const asc=a=>a.slice().sort((x,y)=>x-y);
const ARR=(def,o)=>Object.assign({id:'A',lab:'Zahlen (Feld A)',t:'arr',def,min:1,max:12,hint:'– durch Komma getrennt; gleiche Zahlen: 4a, 4b',rn:def.length,rhi:60},o||{});
const XIN=(def,lab)=>({id:'x',lab:lab||'Gesuchte Zahl x',t:'int',def,lo:-99,hi:99});
const STRA=/^[a-z ]*$/,STRM='Erlaubt sind nur Kleinbuchstaben a–z und Leerzeichen (ohne Umlaute).';
/* ---------- Lineare Suche ---------- */
ALK.add({id:'linear',ex:'Lineare Suche',cat:'search',ico:'👀',title:'Lineare Suche',sub:'Ein Element nach dem anderen anschauen, bis es gefunden ist',tag:'O(n)',
in:[ARR([7,3,9,5,1,8]),XIN(1)],
sim(inp,R){const A=inp.A,n=A.length,x=inp.x;R.label({cmp:'Vergleiche'});
 const V=(i,cls)=>[A_('Feld A',A,{ptr:i>=0?{i:i}:{},cls:cls||{},dim:i>0?Array.from({length:i},(_,k)=>k):[]})];
 R.start(V(-1),`Wir suchen die Zahl <b>x = ${x}</b> im Feld A mit ${n} Zahlen. Wir schauen von vorn nach hinten.`,{ln:0,s:fmt(A)});
 for(let i=0;i<n;i++){R.inc('cmp');const inv=`Zu Beginn von i=${i} ist x=${x} in A[0:${i-1}] ${i?fmt(A.slice(0,i)):'⟨ ⟩'} nicht enthalten ✔.`;
  if(A[i]===x){R.step(V(i,{[i]:'ok'}),`A[${i}] = ${A[i]} ist gleich x = ${x}. <b>Gefunden!</b> Die Suche endet mit dem Ergebnis <b>Platz ${i}</b>.`,{ln:R.L('return i'),ch:[i],inv,grp:i===0?'Von vorn nach hinten durchsuchen':null});R.final=`Gefunden an Platz <b>${i}</b> nach <b>${R.c.cmp}</b> Vergleich(en). Das ist der Best Case, wenn x ganz vorn steht (1 Vergleich) – und der Worst Case, wenn x ganz hinten steht oder fehlt (n = ${n} Vergleiche).`;return}
  R.step(V(i,{[i]:'cmp'}),`A[${i}] = ${A[i]} ist nicht gleich x = ${x}. Weiter zum nächsten Platz.`,{ln:R.L('if A[i] == x'),ch:[],inv,grp:i===0?'Von vorn nach hinten durchsuchen':null})}
 R.step(V(-1,{}),`Das Feld ist zu Ende, und x = ${x} kam nirgends vor. Ergebnis: <b>NIL</b> („nicht gefunden“).`,{ln:R.L('return NIL'),inv:`Nach der Schleife ist x=${x} in A[0:${n-1}] nicht enthalten ✔ – also gibt es das Element nicht.`});
 R.final=`Nicht gefunden – dafür mussten alle <b>${R.c.cmp}</b> = n Zahlen angeschaut werden (Worst Case).`},
eli:{what:'Die lineare Suche schaut sich die Zahlen <b>der Reihe nach</b> an, von vorn nach hinten. Sie hört auf, sobald sie die gesuchte Zahl gefunden hat.',
 prob:'Sie beantwortet die Frage: „Kommt die Zahl x in meiner Liste vor – und wenn ja, an welchem Platz?“ Die Liste muss dafür <b>nicht</b> sortiert sein.',
 idea:'Wie wenn du in einem unsortierten Stapel Zettel nach einem bestimmten Zettel suchst: Du blätterst einen nach dem anderen durch.',
 steps:['Starte bei Platz 0.','Vergleiche die Zahl auf diesem Platz mit x.','Sind sie gleich? Dann gib den Platz zurück – fertig!','Sonst gehe zum nächsten Platz.','Wenn das Ende erreicht ist und nichts gefunden wurde, gib „NIL“ (nichts) zurück.'],
 why:'Jede Zahl wird genau einmal angeschaut. Nur wenn <i>keine</i> Zahl passt, ist x nicht in der Liste. Es kann also nichts übersehen werden.',
 elems:'Die Zahlen werden nur angeschaut, nichts wird verändert, verschoben oder sortiert.',
 words:['<b>NIL:</b> Das Ergebnis „nichts gefunden“.','<b>Index / Platz:</b> Nummer des Kästchens, ab 0 gezählt.']},
vars:[['A','Das Feld (die Liste), in dem gesucht wird.'],['n','Anzahl der Zahlen im Feld.'],['x','Die gesuchte Zahl.'],['i','Läufer: der Platz, der gerade angeschaut wird.']],
time:{best:'Θ(1)',avg:'Θ(n)',worst:'Θ(n)',why:`<p><b>Wie kommt man darauf?</b> Gezählt werden die Vergleiche <code>A[i] == x</code> (Vorlesung 3A):</p><ul><li><b>Best Case:</b> x steht an Platz 0 → 1 Vergleich → <b>Θ(1)</b>.</li><li><b>x steht an Platz k:</b> k+1 Vergleiche.</li><li><b>Worst Case:</b> x steht ganz hinten oder fehlt → alle n Zahlen werden angeschaut → <b>Θ(n)</b>.</li><li><b>Average Case:</b> Im Mittel muss etwa die Hälfte angeschaut werden, n/2 → ebenfalls linear Θ(n).</li></ul><p>Verdoppelt sich die Liste, verdoppelt sich im Worst Case auch die Suchzeit.</p>`},
space:{big:'O(1)',why:'<p>Außer dem Feld selbst wird nur die Laufvariable <code>i</code> gebraucht. Es wird nichts kopiert oder neu angelegt → O(1).</p>'},
pro:['Sehr einfach.','Funktioniert bei <b>jeder</b> Liste, sie muss nicht sortiert sein.','Kein Zusatzspeicher, nichts muss vorbereitet werden.','Gut für kurze Listen und wenn man nur einmal sucht.'],
con:['Bei langen Listen langsam: im Worst Case müssen alle n Zahlen geprüft werden.','Nutzt keine Ordnung der Daten aus. Bei sortierten Daten ist die binäre Suche viel schneller.'],
inv:{loop:'for-Schleife',formal:'Zu Beginn der Iteration mit Index <i>i</i> ist <i>x</i> in <code>A[0 : i − 1]</code> nicht enthalten. (Vorlesung 3A)',
 init:'A[0 : −1] ist leer, also kann x dort nicht stehen.',keep:'Gilt die Invariante für i und ist A[i] ≠ x, dann ist x auch in A[0 : i] nicht enthalten – die Invariante gilt für i+1.',term:'Bei <code>return i</code> ist A[i] = x. Nach der Schleife ist x nirgends enthalten (A[0 : n−1] enthält x nicht).',
 simple:{stay:'Alle Plätze <b>vor</b> dem aktuellen Platz wurden schon geprüft – und dort steht <b>nicht</b> die gesuchte Zahl.',before:'Vor dem Start wurde noch nichts geprüft, der geprüfte Bereich ist leer. In einem leeren Bereich kann x nicht stehen – stimmt.',keep:'Wir schauen A[i] an. Ist es nicht x, dann ist der geprüfte Bereich ohne x jetzt einen Platz größer. Die Aussage stimmt weiter.',end:'Entweder wir finden x (dann ist A[i] = x). Oder die Schleife läuft zu Ende – dann sind alle Plätze geprüft und x war nirgends. Dann ist „NIL“ richtig.',ex:'Feld ⟨7, 3, 9, 5, 1, 8⟩, x = 1: Vor i = 3 wissen wir: Die 1 steht nicht in ⟨7, 3, 9⟩. Bei i = 4 finden wir A[4] = 1.'}}
});
/* ---------- Binäre Suche ---------- */
ALK.add({id:'binary',ex:'Binäre Suche',cat:'search',ico:'✂️',title:'Binäre Suche',sub:'In der Mitte nachsehen und den Suchraum immer halbieren – nur für sortierte Listen',tag:'O(log n)',
in:[ARR([1,3,5,7,9,11,13,15],{lab:'Zahlen – müssen aufsteigend sortiert sein',sorted:true,rn:8,max:16}),XIN(11)],
sim(inp,R){const A=inp.A,n=A.length,x=inp.x;R.label({it:'Durchläufe',cmp:'Vergleiche mit A[mid]'});
 let sortedOK=true;for(let i=1;i<n;i++)if(A[i-1]>A[i])sortedOK=false;
 const warn=sortedOK?'':'<div class="lk-w">⚠ Das Feld ist <b>nicht sortiert</b>. Die binäre Suche funktioniert dann nicht zuverlässig – schau selbst, was passiert!</div>';
 let low=0,high=n-1;
 const V=(low,high,mid,cls)=>{const d=[];for(let k=0;k<n;k++)if(k<low||k>high)d.push(k);const ptr={};if(low<=n-1)ptr.low=low;if(high>=0)ptr.high=high;if(mid!==undefined)ptr.mid=mid;return[A_('Feld A',A,{ptr,dim:d,cls:cls||{},note:warn||''})]};
 R.start(V(0,n-1),`Wir suchen <b>x = ${x}</b> in dem sortierten Feld A mit ${n} Zahlen. Am Anfang liegt der ganze Bereich A[0:${n-1}] im Suchraum.${warn?' (Achtung: Feld nicht sortiert!)':''}`,{ln:0,s:fmt(A)});
 const has=A.includes(x);
 while(low<=high){R.inc('it');R.inc('cmp');const mid=Math.floor((low+high)/2);const hold=A.slice(low,high+1).includes(x);
  const inv=`Der Suchraum A[${low}:${high}] = ${fmt(A.slice(low,high+1))}. ${has?(hold?'x='+x+' kommt im Feld vor und steht im Suchraum ✔':'x='+x+' kommt im Feld vor, steht aber <b>nicht</b> im Suchraum ✘ (Feld nicht sortiert)'):'x='+x+' kommt im Feld gar nicht vor – die Invariante („falls x vorkommt …“) ist deshalb trivial wahr ✔'}.`;
  const grp=R.S.length===0?'Suchraum immer weiter halbieren':null;
  if(A[mid]===x){R.step(V(low,high,mid,{[mid]:'ok'}),`low = ${low}, high = ${high} → mid = ⌊(${low}+${high})/2⌋ = ${mid}. A[${mid}] = ${A[mid]} ist gleich x = ${x}. <b>Gefunden</b> an Platz ${mid}!`,{ln:R.L('return mid'),ch:[mid],inv,grp});R.final=`Gefunden an Platz <b>${mid}</b> nach nur <b>${R.c.it}</b> Durchläufen. Bei n = ${n} sind höchstens ⌊log₂ n⌋ + 1 = ${Math.floor(Math.log2(n))+1} Durchläufe nötig.`;return}
  if(A[mid]<x){R.step(V(low,high,mid,{[mid]:'cmp'}),`low = ${low}, high = ${high} → mid = ${mid}. A[${mid}] = ${A[mid]} ist <b>kleiner</b> als x = ${x}. Also kann x nur <b>rechts</b> davon liegen: low = mid + 1 = ${mid+1}. Die linke Hälfte fällt weg.`,{ln:R.L('low = mid + 1'),ch:[mid],inv,grp});low=mid+1}
  else{R.step(V(low,high,mid,{[mid]:'cmp'}),`low = ${low}, high = ${high} → mid = ${mid}. A[${mid}] = ${A[mid]} ist <b>größer</b> als x = ${x}. Also kann x nur <b>links</b> davon liegen: high = mid − 1 = ${mid-1}. Die rechte Hälfte fällt weg.`,{ln:R.L('high = mid - 1'),ch:[mid],inv,grp});high=mid-1}}
 R.step(V(low,high),`Jetzt ist low = ${low} größer als high = ${high}: Der Suchraum ist <b>leer</b>. x = ${x} kommt nicht vor. Ergebnis: <b>NIL</b>.`,{ln:R.L('return NIL'),inv:`Der Suchraum ist leer – also ist x nicht im Feld${has?' (✘ aber es kam vor: Feld nicht sortiert!)':' ✔'}.`});
 R.final=`Nicht gefunden nach <b>${R.c.it}</b> Durchläufen. Der Suchraum wurde jedes Mal etwa halbiert: ${n} → … → 0.`},
eli:{what:'Die binäre Suche findet eine Zahl in einer <b>sortierten</b> Liste, indem sie immer in der <b>Mitte</b> nachsieht und dadurch die Hälfte aller übrigen Zahlen auf einen Schlag ausschließt.',
 prob:'Sie beantwortet „Wo steht x?“ viel schneller als die lineare Suche – aber nur, wenn die Liste schon sortiert ist.',
 idea:'Das ist wie das Zahlenraten: „Ich denke an eine Zahl zwischen 1 und 100.“ – „50?“ – „Zu klein.“ – „75?“ – … Mit jeder Frage wird die Hälfte der Möglichkeiten ausgeschlossen. In einem Telefonbuch schlägst du auch zuerst in der Mitte auf.',
 steps:['Merke dir den Suchraum: <code>low</code> = ganz links, <code>high</code> = ganz rechts.','Berechne die Mitte: <code>mid</code>.','Ist A[mid] gleich x? Gefunden – fertig!','Ist A[mid] <b>kleiner</b> als x? Dann kann x nur rechts liegen: setze <code>low = mid + 1</code>.','Ist A[mid] <b>größer</b> als x? Dann kann x nur links liegen: setze <code>high = mid − 1</code>.','Wiederhole, bis x gefunden ist oder low größer als high ist (leerer Suchraum → nicht gefunden).'],
 why:'Weil die Liste sortiert ist, stehen links von der Mitte nur kleinere und rechts nur größere Zahlen. Ist die Mitte zu klein, sind alle Zahlen links davon erst recht zu klein – man darf sie verwerfen.',
 elems:'Es wird nichts verändert oder bewegt. Nur die Grenzen low und high wandern aufeinander zu; der graue Bereich im Bild ist ausgeschlossen.',
 words:['<b>Suchraum:</b> der Bereich, in dem x noch stehen könnte (A[low:high]).','<b>sortiert:</b> aufsteigend geordnet (klein → groß).','<b>⌊ ⌋ (floor):</b> abrunden auf die ganze Zahl.']},
vars:[['A','Das sortierte Feld.'],['n','Anzahl der Zahlen.'],['x','Die gesuchte Zahl.'],['low','Linke Grenze des Suchraums.'],['high','Rechte Grenze des Suchraums.'],['mid','Mitte des Suchraums: ⌊(low + high) / 2⌋.']],
time:{best:'Θ(1)',avg:'Θ(log n)',worst:'Θ(log n)',why:`<p><b>Best Case:</b> x liegt genau in der Mitte → 1 Durchlauf → <b>Θ(1)</b>.</p><p><b>Wie kommt man auf log n?</b> In jedem Durchlauf wird der Suchraum <b>halbiert</b>. Beispiel n = 8: 8 → 4 → 2 → 1 → 0. Die Frage lautet: „Wie oft kann man n halbieren, bis nichts mehr übrig ist?“ Antwort: etwa <b>log₂ n</b> mal (Vorlesung: ≤ ⌊lg n⌋+1 Durchläufe).</p><div class="lk-box">1 000 Zahlen → höchstens 10 Durchläufe · 1 000 000 Zahlen → höchstens 20 Durchläufe</div><p>Jeder Durchlauf macht nur wenige Schritte (Mitte berechnen, vergleichen, eine Grenze setzen). Gesamt also Θ(log n) im Worst und Average Case.</p>`},
space:{big:'O(1)',why:'<p>Gebraucht werden nur die drei Zahlen <code>low</code>, <code>high</code> und <code>mid</code>. Das Feld wird nicht kopiert → O(1). (Die rekursive Variante bräuchte O(log n) für den Aufrufstapel – diese Schleifen-Variante nicht.)</p>'},
pro:['Extrem schnell, auch bei riesigen Listen: O(log n).','Braucht fast keinen Zusatzspeicher.','Schönes Beispiel für „Halbieren“.'],
con:['Funktioniert <b>nur</b> bei sortierten Daten – sonst kann sie falsche Ergebnisse liefern.','Sortieren kostet selbst Zeit; für nur eine einzige Suche lohnt es sich meist nicht (erst ab etwa lg n Suchen).','Braucht wahlfreien Zugriff auf die Mitte (bei Feldern ok, bei verketteten Listen nicht).'],
inv:{loop:'while-Schleife',formal:'Kommt <i>x</i> im Feld vor, so steht x in <code>A[low : high]</code>. (Vorlesung 4B)',
 init:'Vor der ersten Iteration ist low = 0 und high = n−1: Der Suchraum ist das ganze Feld, x steht (falls vorhanden) dort.',keep:'Ist A[mid] &lt; x, stehen wegen der Sortierung auch A[low : mid] alle &lt; x – x kann nicht dort sein, also steht es (falls vorhanden) in A[mid+1 : high]. Analog bei A[mid] &gt; x.',term:'Endet die Schleife mit low &gt; high, ist der Suchraum leer. Wegen der Invariante kann x dann nicht im Feld sein → „NIL“ ist richtig. Bei <code>return mid</code> ist A[mid] = x.',
 simple:{stay:'<b>Wenn</b> die gesuchte Zahl überhaupt in der Liste steht, dann steht sie <b>immer im aktuellen Suchraum</b> (zwischen low und high). Der Suchraum wird kleiner, aber x geht nie verloren.',before:'Am Anfang ist der Suchraum die <b>ganze</b> Liste. Wenn x vorkommt, steht es natürlich irgendwo darin.',keep:'Wir werfen nur die Hälfte weg, in der x nach Vergleich mit der Mitte <b>sicher nicht</b> sein kann (wegen der Sortierung). Die andere Hälfte bleibt – darin steht x immer noch.',end:'Wird der Suchraum leer, kann x nirgends stehen (sonst wäre es ja im Suchraum). Dann ist die Antwort „nicht gefunden“ richtig.',ex:'Feld ⟨1, 3, 5, 7, 9, 11, 13, 15⟩, x = 11: Zuerst ist die Mitte 7 &lt; 11 → die 11 muss rechts stehen. Der Suchraum ist jetzt ⟨9, 11, 13, 15⟩ – die 11 ist noch drin ✔. Schau bei „Live in deiner Animation“.'}}
});
/* ---------- Maximumsuche ---------- */
ALK.add({id:'maximum',ex:'Maximumsuche',cat:'search',ico:'🏆',title:'Maximumsuche',sub:'Die größte Zahl finden: immer den bisherigen Rekord merken',tag:'O(n)',
in:[ARR([31,42,59,26,41,58,18,71,9,13],{max:12})],
sim(inp,R){const A=inp.A,n=A.length;R.label({cmp:'Vergleiche',upd:'Rekord verbessert'});let m=A[0],mi=0;
 const V=(i,cls)=>[A_('Feld A',A,{ptr:i>=0?{i:i}:{},cls:cls||{},bars:true,note:`Bisheriger Rekord: <b>maximum = ${m}</b>`})];
 R.start([A_('Feld A',A,{bars:true,cls:{0:'sel'}})].concat([]),`Am Anfang ist die erste Zahl unser Rekord: <b>maximum = A[0] = ${A[0]}</b>.`,{ln:R.L('maximum = A[0]'),s:fmt(A)});
 for(let i=1;i<n;i++){R.inc('cmp');const a=A[i];const inv=`Zu Beginn von i=${i} ist maximum = ${m} das größte Element von A[0:${i-1}] = ${fmt(A.slice(0,i))} ${m===Math.max(...A.slice(0,i))?'✔':'✘'}.`;
  if(a>m){R.inc('upd');const old=m;m=a;mi=i;R.step(V(i,{[i]:'sw'}),`A[${i}] = ${a} ist <b>größer</b> als der Rekord ${old}. Neuer Rekord: <b>maximum = ${a}</b>.`,{ln:R.L('maximum = A[i]'),ch:[i],inv,grp:i===1?'Von vorn nach hinten: jede Zahl mit dem Rekord vergleichen':null})}
  else R.step(V(i,{[i]:'cmp',[mi]:'sel'}),`A[${i}] = ${a} ist nicht größer als der Rekord ${m}. Der Rekord bleibt.`,{ln:R.L('if A[i] > maximum'),ch:[],inv,grp:i===1?'Von vorn nach hinten: jede Zahl mit dem Rekord vergleichen':null})}
 R.step(V(-1,{[mi]:'ok'}),`Alle Zahlen sind geprüft. Das Maximum ist <b>${m}</b> (an Platz ${mi}).`,{ln:R.L('return maximum'),inv:`Am Ende (i = n = ${n}) ist maximum = ${m} das größte Element von A[0:${n-1}] ✔.`});
 R.final=`Genau n − 1 = <b>${n-1}</b> Vergleiche (gezählt: ${R.c.cmp}) – egal, wie die Zahlen liegen. Der Rekord wurde <b>${R.c.upd}</b>-mal verbessert.`},
eli:{what:'Die Maximumsuche findet die <b>größte</b> Zahl der Liste. Sie merkt sich dazu immer den bisherigen „Rekord“.',
 prob:'„Welche Zahl ist die größte?“ – ohne die Liste vorher sortieren zu müssen.',
 idea:'Wie bei einem Weitsprung-Wettbewerb: Du merkst dir die bisher weiteste Weite. Springt der Nächste weiter, ist das der neue Rekord – sonst bleibt der alte.',
 steps:['Nimm die erste Zahl als vorläufigen Rekord (<code>maximum</code>).','Gehe die übrigen Zahlen der Reihe nach durch.','Ist die aktuelle Zahl <b>größer</b> als der Rekord? Dann wird sie der neue Rekord.','Am Ende ist der Rekord die größte Zahl.'],
 why:'Jede Zahl wird einmal mit dem bisher größten Wert verglichen. Wäre eine Zahl größer als das Ergebnis, hätte sie den Rekord übernommen.',
 elems:'Die Zahlen werden nur angeschaut, nichts wird verschoben. Nur die Variable <code>maximum</code> ändert sich.'},
vars:[['A','Das Feld mit den Zahlen.'],['n','Anzahl der Zahlen.'],['maximum','Der bisher größte gefundene Wert („Rekord“).'],['i','Läufer: der Platz, der gerade angeschaut wird.']],
time:{best:'Θ(n)',avg:'Θ(n)',worst:'Θ(n)',why:'<p><b>Wie kommt man darauf?</b> Die Schleife läuft von 1 bis n−1 und macht in jedem Durchlauf <b>einen</b> Vergleich. Es gibt keine verschachtelte Schleife. Also n−1 Vergleiche → <b>Θ(n)</b>. Ob die Zahlen sortiert sind oder nicht, spielt keine Rolle: man <i>muss</i> jede Zahl ansehen, denn jede könnte die größte sein. (Schneller geht es nicht.)</p>'},
space:{big:'O(1)',why:'<p>Nur eine zusätzliche Variable (<code>maximum</code>) plus die Laufvariable <code>i</code>. Kein neues Feld → O(1).</p>'},
pro:['Sehr einfach und schnell: nur ein Durchlauf.','Braucht kein sortiertes Feld und keinen Zusatzspeicher.','Optimal: Man kann das Maximum nicht finden, ohne jede Zahl anzusehen.'],
con:['Findet nur <b>ein</b> Ergebnis (das Maximum). Für die zweitgrößte Zahl braucht man einen neuen Durchlauf.','Bei häufigem Nachfragen wäre ein Heap (liefert das Maximum sofort) besser.'],
inv:{loop:'for-Schleife',formal:'Zu Beginn der Iteration mit Index <i>i</i> ist <code>maximum</code> das größte Element von <code>A[0 : i − 1]</code>. (eigene Formulierung, analog zur Invariante der linearen Suche)',
 init:'Vor der ersten Iteration ist i = 1 und maximum = A[0] – das einzige (also größte) Element von A[0 : 0].',keep:'Ist A[i] &gt; maximum, wird A[i] das neue maximum, sonst bleibt maximum. In beiden Fällen ist maximum danach das größte Element von A[0 : i].',term:'Nach der Schleife (i = n) ist maximum das größte Element von A[0 : n−1], also des ganzen Feldes.',
 simple:{stay:'Die Variable <code>maximum</code> ist immer die <b>größte Zahl aller bisher angeschauten Plätze</b>.',before:'Angeschaut ist nur Platz 0, und dessen Zahl ist natürlich die größte unter einer einzigen Zahl.',keep:'Wir schauen eine neue Zahl an. Ist sie größer, tauschen wir den Rekord aus; sonst bleibt der alte. So ist der Rekord danach wieder die größte Zahl aller angeschauten Plätze.',end:'Am Ende wurden alle Plätze angeschaut – der Rekord ist die größte Zahl der ganzen Liste.',ex:'Feld ⟨31, 42, 59, 26⟩: Vor i = 1 ist maximum = 31. Vor i = 2 ist es 42 (größte von 31, 42). Vor i = 3 ist es 59, und es bleibt 59.'}}
});
/* ---------- Naive Zeichenkettensuche ---------- */
const TIN=(def)=>({id:'T',lab:'Text T',t:'str',def,maxLen:22,min:2,alpha:STRA,alphaMsg:STRM,hint:'(a–z und Leerzeichen)'});
const PIN=(def)=>({id:'P',lab:'Muster P (das Gesuchte)',t:'str',def,maxLen:7,min:1,alpha:STRA,alphaMsg:STRM});
const chkTP=i=>i.P.length>i.T.length?'Das Muster darf nicht länger als der Text sein.':null;
ALK.add({id:'naive',ex:'Naive Zeichenkettensuche',cat:'search',ico:'🔤',title:'Naive Zeichenkettensuche',sub:'Das Muster Stelle für Stelle unter den Text legen und Buchstaben vergleichen',tag:'O(n·m)',chk:chkTP,
in:[TIN('abracadabra'),PIN('abra')],
sim(inp,R){const T=inp.T,P=inp.P,n=T.length,m=P.length;R.label({cmp:'Zeichenvergleiche',shift:'Ausrichtungen (s)',hit:'Treffer'});
 const V=(s,j,mm,done)=>{const tc={},pc={};for(let k=0;k<m;k++){if(k<j){tc[s+k]='ok';pc[k]='ok'}}if(mm){tc[s+j]='no';pc[j]='no'}else if(j<m&&!done){tc[s+j]='cmp';pc[j]='cmp'}if(done){for(let k=0;k<m;k++){tc[s+k]='ok';pc[k]='ok'}}return[{k:'str',T,P,s,tc,pc}]};
 R.start(V(0,0,false),`Text T = „${T}“ (n = ${n}), Muster P = „${P}“ (m = ${m}). Wir legen das Muster zuerst ganz links unter den Text.`,{ln:0,s:`s = 0`});
 for(let s=0;s<=n-m;s++){R.inc('shift');let j=0;const grp=`Verschiebung s = ${s}: Muster liegt unter T[${s}:${s+m-1}]`;let first=true;
  const inv=()=>`Bei s=${s}, j=${j}: T[${s}:${s+j-1}] und P[0:${j-1}] stimmen überein ${j?`(„${P.slice(0,j)}“)`:'(noch nichts verglichen)'} ✔.`;
  while(j<m){R.inc('cmp');const a=T[s+j],b=P[j];
   if(a===b){const msg=`T[${s+j}] = „${a===' '?'␣':a}“ und P[${j}] = „${b===' '?'␣':b}“ sind <b>gleich</b> ✔.`;const iv=inv();j++;R.step(V(s,j,false),msg+(j===m?' Alle '+m+' Zeichen passen!':''),{ln:R.L('j = j+1'),grp:first?grp:null,s:`s = ${s}: ${j} von ${m} Zeichen passen`,inv:iv});first=false}
   else{R.step(V(s,j,true),`T[${s+j}] = „${a===' '?'␣':a}“ und P[${j}] = „${b===' '?'␣':b}“ sind <b>verschieden</b> ✘. Dieser Platz passt nicht – das Muster rutscht um <b>1</b> nach rechts.`,{ln:R.L('while j < m'),grp:first?grp:null,s:`s = ${s}: Abweichung bei j = ${j}`,inv:inv()});first=false;break}}
  if(j===m){R.inc('hit');R.step(V(s,m,false,true),`<b>Treffer!</b> Das Muster „${P}“ steht im Text ab Platz <b>${s}</b>. (Die Ausgabe: „Muster bei Verschiebung ${s}“.) Die Suche geht danach weiter.`,{ln:R.L('print'),s:`Treffer bei s = ${s}`})}}
 R.final=`${R.c.hit?`<b>${R.c.hit}</b> Treffer.`:'Kein Treffer.'} Es gab ${R.c.shift} Ausrichtungen (n − m + 1 = ${n-m+1}) und <b>${R.c.cmp}</b> Zeichenvergleiche. Im schlechtesten Fall wären es (n−m+1)·m = ${(n-m+1)*m}.`},
eli:{what:'Die naive Suche legt das Muster (das gesuchte Wort) unter den Text und prüft Buchstabe für Buchstabe, ob alles passt. Passt es nicht, rutscht das Muster <b>einen</b> Platz nach rechts und alles beginnt von vorn.',
 prob:'Sie findet, wo ein kurzes Wort in einem langen Text vorkommt – wie die Suchfunktion „Strg+F“, nur ganz einfach gebaut.',
 idea:'Wie eine Schablone: Du legst sie an den Anfang des Textes. Passen alle Buchstaben? Treffer! Wenn nicht, schiebst du die Schablone ein Feld weiter.',
 steps:['Lege das Muster an den Textanfang (Verschiebung <code>s = 0</code>).','Vergleiche die Buchstaben von links nach rechts: Text und Muster stimmen überein?','Alles gleich (alle m Buchstaben)? Treffer an Stelle s.','Ein Buchstabe ist verschieden? Abbrechen und das Muster um 1 nach rechts schieben.','Wiederholen, bis das Muster hinten übersteht (<code>s</code> bis n−m).'],
 why:'Es wird jede mögliche Stelle ausprobiert – so kann keine Fundstelle übersehen werden.',
 elems:'Weder Text noch Muster werden verändert. Es wird nur die Verschiebung <code>s</code> größer.',
 words:['<b>Muster:</b> das gesuchte Wort.','<b>Verschiebung s:</b> an welcher Textstelle das Muster gerade beginnt.']},
vars:[['T','Der Text, in dem gesucht wird.'],['P','Das Muster (das gesuchte Wort).'],['n','Länge des Textes.'],['m','Länge des Musters.'],['s','Verschiebung: der Platz im Text, an dem das Muster gerade liegt.'],['j','Wie viele Buchstaben des Musters bisher gepasst haben (Platz im Muster).']],
time:{best:'Θ(n)',avg:'Θ(n)',worst:'Θ(n·m)',why:`<p><b>Wie kommt man darauf?</b> Es gibt zwei verschachtelte Schleifen: Die äußere probiert alle <b>n − m + 1</b> Verschiebungen. Die innere vergleicht bis zu <b>m</b> Buchstaben.</p><div class="lk-box">Worst Case: (n − m + 1) · m ≈ <b>n · m</b> Vergleiche</div><p><b>Worst Case:</b> Text „aaaaaaaa“, Muster „aaab“ – bei jeder Verschiebung passen fast alle Buchstaben, bis ganz zuletzt einer nicht stimmt.</p><p><b>Best Case:</b> Schon der <i>erste</i> Buchstabe passt fast nie → pro Verschiebung nur 1 Vergleich → etwa n − m + 1 Vergleiche, also Θ(n). Auf normalem Text ist die naive Suche meist nah an diesem Fall.</p>`},
space:{big:'O(1)',why:'<p>Nur die Zähler <code>s</code> und <code>j</code>. Text und Muster werden nicht kopiert → O(1) (Vorlesung 7A: Speicher Θ(1)).</p>'},
pro:['Sehr einfach, keine Vorbereitung nötig.','Kein Zusatzspeicher.','Auf normalem Text oft schnell genug.'],
con:['Im schlechtesten Fall Θ(n·m): Es wird nichts aus bisherigen Vergleichen gelernt.','Schwächer als Horspool oder Knuth-Morris-Pratt bei langen Mustern.'],
inv:{loop:'innere while-Schleife',formal:'Zu Beginn jedes Durchlaufs der while-Schleife stimmen <code>T[s : s + j − 1]</code> und <code>P[0 : j − 1]</code> überein. (Die Folien nennen für die naive Suche keine Invariante; das ist die natürliche Aussage zur Schleife, eigene Formulierung.)',
 init:'Bei j = 0 sind beide Teile leer – trivial gleich.',keep:'Die Schleife läuft nur weiter, wenn T[s+j] = P[j]. Dann stimmen auch die ersten j+1 Zeichen überein, und j wird um 1 erhöht.',term:'Die Schleife endet bei j = m (alles stimmt → Treffer) oder bei einem ungleichen Zeichen (kein Treffer an dieser Stelle).',
 simple:{stay:'Die Buchstaben, die schon verglichen wurden, sind <b>alle gleich</b> (Text und Muster stimmen bis zum Platz j überein).',before:'Am Anfang wurde noch kein Buchstabe verglichen – „alle verglichenen sind gleich“ stimmt, weil es keine gibt.',keep:'Die Schleife macht nur weiter, wenn der nächste Buchstabe auch passt. Dann sind wieder alle verglichenen gleich, nur einer mehr.',end:'Entweder sind alle m Buchstaben gleich (Treffer) oder ein Buchstabe passt nicht (die Schleife hört auf).',ex:'Text „abracadabra“, Muster „abra“, s = 0: Nach 3 Vergleichen stimmen „abr“ überein; der 4. Buchstabe „a“ passt auch → Treffer bei s = 0.'}}
});
/* ---------- Horspool ---------- */
ALK.add({id:'horspool',ex:'Horspool (Zeichenkettensuche)',cat:'search',ico:'🐎',title:'Horspool-Suche',sub:'Von rechts vergleichen und mit einer Sprungtabelle weit springen',tag:'Θ(n/m) … Θ(n·m)',chk:chkTP,
in:[{...TIN('hier ist ein text zum suchen'),maxLen:30},PIN('suchen')],
sim(inp,R){const T=inp.T,P=inp.P,n=T.length,m=P.length;R.label({cmp:'Zeichenvergleiche',jump:'Verschiebungen'});
 const al='abcdefghijklmnopqrstuvwxyz ';const t={};for(const c of al)t[c]=m;for(let j=0;j<=m-2;j++)t[P[j]]=m-1-j;
 const tabHtml=`<div class="lk-vlab">Sprungtabelle t (Zeichen → Sprungweite; alle nicht gelisteten Zeichen: ${m})</div><div class="lk-vars">${[...new Set(P.split(''))].map(c=>`<div class="lk-var"><span>t[${c===' '?'␣':c}]</span><b>${t[c]}</b></div>`).join('')}<div class="lk-var"><span>sonst</span><b>${m}</b></div></div>`;
 const V=(s,k,i,mm,full)=>{const tc={},pc={};for(let q=0;q<k;q++){tc[i-q]='ok';pc[m-1-q]='ok'}if(mm){tc[i-k]='no';pc[m-1-k]='no'}else if(k<m&&!full){tc[i-k]='cmp';pc[m-1-k]='cmp'}return[{k:'str',T,P,s,tc,pc,extra:tabHtml}]};
 R.start(V(0,0,m-1,false),`Zuerst wird die Sprungtabelle aus dem Muster „${P}“ berechnet (siehe unten). Dann legen wir das Muster an den Textanfang und vergleichen von <b>rechts nach links</b>.`,{ln:R.L('t = SHIFT-TABLE'),s:'Tabelle berechnet'});
 let i=m-1;let hit=-1;
 while(i<=n-1){const s=i-m+1;let k=0;const grp=`Muster ab s = ${s}; rechtes Ende bei i = ${i} (Text-Buchstabe „${T[i]===' '?'␣':T[i]}“)`;let first=true;
  while(k<m&&P[m-1-k]===T[i-k]){R.inc('cmp');k++;R.step(V(s,k,i,false),`Vergleiche von rechts: T[${i-k+1}] = „${T[i-k+1]===' '?'␣':T[i-k+1]}“ = P[${m-k}] = „${P[m-k]===' '?'␣':P[m-k]}“ ✔ gleich.`,{ln:R.L('k = k + 1'),grp:first?grp:null,s:`s = ${s}: ${k} Zeichen von rechts passen`,inv:`Bei k=${k}: T[${i-k+1}:${i}] und P[${m-k}:${m-1}] stimmen überein ✔.`});first=false}
  if(k===m){hit=s;R.step(V(s,m,i,false,true),`Alle ${m} Zeichen passen: <b>Treffer</b> ab Platz <b>${s}</b>. Horspool gibt die erste Fundstelle zurück: ${s}.`,{ln:R.L('return i - m + 1'),s:`Treffer bei s = ${s}`});break}
  R.inc('cmp');const c=T[i];const jump=t[c];R.inc('jump');
  R.step(V(s,k,i,true),`T[${i-k}] = „${T[i-k]===' '?'␣':T[i-k]}“ und P[${m-1-k}] = „${P[m-1-k]===' '?'␣':P[m-1-k]}“ sind <b>verschieden</b> ✘. Wir schauen auf das Textzeichen unter dem rechten Mustereende: T[${i}] = „${c===' '?'␣':c}“. In der Tabelle: t[${c===' '?'␣':c}] = ${jump} → das Muster springt um <b>${jump}</b> nach rechts.`,{ln:R.L('i = i + t[T[i]]'),grp:first?grp:null,s:`s = ${s}: Abweichung, Sprung um ${jump}`});first=false;
  i+=jump}
 if(hit<0)R.step(V(Math.max(0,i-m+1),0,Math.min(i,n-1),false,true),`Das Muster ragt jetzt über das Textende hinaus: Kein Treffer. Ergebnis: <b>NIL</b>.`,{ln:R.L('return NIL'),s:'kein Treffer'});
 R.final=`${hit>=0?`Treffer bei s = <b>${hit}</b>.`:'Kein Treffer.'} Es waren nur <b>${R.c.cmp}</b> Zeichenvergleiche und ${R.c.jump} Sprünge nötig – die naive Suche hätte hier bis zu ${(n-m+1)*m} Vergleiche machen können (schlechtester Fall).`},
eli:{what:'Die Horspool-Suche ist eine schlauere Zeichenkettensuche. Sie vergleicht das Muster <b>von rechts nach links</b> und kann bei einer Abweichung oft <b>mehrere Plätze auf einmal</b> springen.',
 prob:'Dasselbe wie die naive Suche (ein Wort im Text finden) – aber meist viel schneller, weil sie große Teile des Textes überspringt.',
 idea:'Vorher wird eine kleine Tabelle gebaut: „Wenn ich beim Buchstaben c nicht weiterkomme, wie weit darf ich das Muster höchstens schieben, ohne eine Fundstelle zu verpassen?“ Kommt c im Muster gar nicht vor, darf man um die ganze Mustellänge springen!',
 steps:['Baue die Sprungtabelle <code>t</code>: Jedes Zeichen bekommt m. Für jeden Buchstaben des Musters (außer dem letzten) wird t = Abstand bis zum Musterende eingetragen.','Lege das Muster an den Textanfang; <code>i</code> zeigt auf das Textzeichen unter dem <b>letzten</b> Musterbuchstaben.','Vergleiche von rechts nach links, Buchstabe für Buchstabe.','Alles passt? Treffer!','Abweichung? Schau auf das Textzeichen T[i] und springe um <code>t[T[i]]</code> Plätze nach rechts.','Wiederhole, bis das Muster über das Textende hinaus ist.'],
 why:'Die Tabelle garantiert: Überall zwischen alter und neuer Position kann das Muster gar nicht passen (denn das Textzeichen unter dem Mustereende kommt dort nicht richtig vor). Man überspringt also nur Stellen, an denen es sowieso keinen Treffer geben kann.',
 elems:'Text und Muster bleiben unverändert. Nur die Tabelle t wird einmal vorher gebaut, und der Zeiger i springt nach rechts.',
 words:['<b>Sprungtabelle (Shift-Tabelle):</b> merkt sich für jedes Zeichen, wie weit man springen darf.','<b>Alphabet:</b> alle Zeichen, die im Text vorkommen können (hier a–z und Leerzeichen).']},
vars:[['T','Der Text.'],['P','Das Muster.'],['n','Länge des Textes.'],['m','Länge des Musters.'],['t','Sprungtabelle: für jedes Zeichen die Sprungweite.'],['i','Platz im Text, unter dem gerade das <b>letzte</b> Musterzeichen liegt.'],['k','Wie viele Zeichen (von rechts) schon gepasst haben.'],['c','(in SHIFT-TABLE) das Zeichen, dessen Sprungweite gesetzt wird.']],
time:{best:'Θ(n/m)',avg:'sublinear',worst:'Θ(n·m)',why:`<p><b>Wie kommt man darauf?</b> (Vorlesung 7A)</p><ul><li><b>Best Case Θ(n/m):</b> Das letzte Musterzeichen kommt im Text nie vor. Jede Ausrichtung braucht nur <b>einen</b> Vergleich, und das Muster springt um die volle Länge m. Es gibt n/m Sprünge.</li><li><b>Worst Case Θ(n·m):</b> Text „aaaa…a“, Muster „baaa“: Bei jeder Ausrichtung passen m−1 Zeichen, bevor es scheitert, und das Muster springt nur um 1.</li><li><b>Typisch:</b> Auf normalem Text liegt Horspool weit unter dem schlechtesten Fall – „sublinear“, also mit weniger als n Vergleichen.</li></ul><p>Je größer das Alphabet, desto weiter springt man (bei DNA mit nur 4 Buchstaben sind die Sprünge kurz).</p>`},
space:{big:'O(|Σ|)',why:'<p>Zusätzlich gebraucht wird die <b>Sprungtabelle t</b> mit einem Eintrag pro Zeichen des Alphabets Σ (hier 27: a–z und Leerzeichen). Das ist unabhängig von der Textlänge, also konstant, aber größer als bei der naiven Suche (Vorlesung: Speicher Θ(|Σ|)). Die Vorbereitung kostet Θ(m + |Σ|).</p>'},
pro:['Meist viel schneller als die naive Suche, weil große Teile übersprungen werden.','Einfach zu programmieren; die Tabelle ist klein.','Je länger das Muster, desto größer die Sprünge.'],
con:['Im schlechtesten Fall trotzdem Θ(n·m).','Braucht eine Tabelle und Vorbereitungszeit.','Bei kleinen Alphabeten (z. B. DNA) sind die Sprünge kurz.'],
inv:{none:'Horspool hat zwei Schleifen: die äußere springt im Text vorwärts, die innere vergleicht von rechts. Die Vorlesungsfolien (7A) geben <b>keine</b> Schleifeninvariante an. Eine klassische Invariante für den Gesamtablauf ist nicht sinnvoll anwendbar – die wichtige Aussage ist die <b>Sicherheit des Sprungs</b>:',alt:'<div class="lk-box">Bei jedem Sprung gilt: Es gibt <b>keine Fundstelle</b>, die zwischen der alten und der neuen Ausrichtung beginnt. Darum geht beim Springen nie ein Treffer verloren.</div><p>Warum? Würde eine Fundstelle dazwischen liegen, müsste das Textzeichen T[i] (unter dem letzten Mustersymbol) im Muster weiter links vorkommen, mit genau dem Abstand t[T[i]] – ein näherer Abstand ist nicht möglich, sonst stünde ein kleinerer Wert in der Tabelle. Außerdem gilt in der inneren Schleife: Wenn k Zeichen gepasst haben, stimmen <code>T[i−k+1 : i]</code> und <code>P[m−k : m−1]</code> überein.</p>'}
});
/* ---------- KMP ---------- */
ALK.add({id:'kmp',ex:'Knuth-Morris-Pratt (KMP)',cat:'search',ico:'🧠',title:'Knuth-Morris-Pratt (KMP)',sub:'Nie im Text zurückgehen – eine π-Tabelle verrät, wie weit das Muster verschoben wird',tag:'Θ(n + m)',chk:chkTP,
in:[TIN('ababababac'),PIN('ababac')],
sim(inp,R){const T=inp.T,P=inp.P,n=T.length,m=P.length;R.label({cmpPi:'Vergleiche (Tabelle bauen)',cmp:'Vergleiche (Suche)',hit:'Treffer'});
 const ch=c=>c===' '?'␣':c,pi=new Array(m).fill(null);pi[0]=0;
 const Tc=T.split(''),Pc=P.split(''),rng=(a,b)=>{const r=[];for(let x=a;x<=b;x++)r.push(x);return r},mapc=(l,c)=>Object.fromEntries(l.map(x=>[x,c]));
 const sp=a=>a.map(x=>x===null?'?':x);
 /* ---------- Teil 1: π-Tabelle. Oben das Wort P, darunter eine verschobene Kopie von P ---------- */
 const V1=(q,k,st,o)=>{o=o||{};const s=q-k,tc={},pc={},pic={};
  rng(q-k,q-1).forEach(c=>{if(k>0)tc[c]='ok'});rng(0,k-1).forEach(c=>{if(k>0)pc[c]='ok'});
  if(st==='cmp'||st==='ok'||st==='no'){tc[q]=st;pc[k]=st}
  if(st==='ok'&&o.fill){tc[q]='ok';pc[k]='ok'}
  if(o.fill!==undefined)pic[q]='sel';
  const pis=pi.map((x,i)=>i>q?null:x);
  return [{k:'kmp',T:Tc,P:Pc,s,tl:'Wort P',pl:'P verschoben',tc,pc,pic,tdim:[],pi:pis,pioff:0,mi:q,mq:k,ml:['q','k'],lk:o.lk||null,sh:o.sh||null,chips:o.chips||[['q',q],['k',k]]}]};
 const dimT=(vs,q,k)=>{vs[0].tc={...vs[0].tc};Tc.forEach((_,c)=>{if(c>q)vs[0].tc[c]=(vs[0].tc[c]||'')+' dim'});Pc.forEach((_,c)=>{if(c>k)vs[0].pc[c]=(vs[0].pc[c]||'')+' dim'});return vs};
 R.start(dimT(V1(0,0,'none',{chips:[['q',0],['k',0]]}),0,0).map(v=>({...v,mi:null,mq:null})),`<b>Teil 1: Die π-Tabelle bauen.</b> Die Tabelle gehört nur zum Muster „${P}“ und hat ein Feld pro Buchstabe. Sie sagt: <i>„Wie viele Buchstaben am Anfang des Wortes sind genau so auch am Ende des Wortes (bis hier)?“</i> – aber kürzer als das ganze Wort. Beim ersten Buchstaben geht das nicht (Anfang = Ende = der Buchstabe selbst), darum ist <b>π[0] = 0</b>.`,{ln:R.L('pi[0] = 0'),s:'π = '+fmt(sp(pi))});
 let k=0;
 for(let q=1;q<=m-1;q++){const grp=`π[${q}]: Buchstabe „${ch(P[q])}“`;let first=true;
  const g=()=>{const r=first?grp:null;first=false;return r};
  let kvLast=null;
  while(true){
   const eq=Pc[k]===Pc[q];R.inc('cmpPi');
   const base=`Wir vergleichen den Buchstaben vorn (<code>P[${k}]</code> = „${ch(P[k])}“) mit dem Buchstaben an Stelle q (<code>P[${q}]</code> = „${ch(P[q])}“): `;
   if(eq){k++;pi[q]=k;
    R.step(dimT(V1(q,k-1,'ok',{fill:k,chips:[['q',q],['π['+q+']',k]]}),q,k-1),base+`<b>gleich ✔</b> (grün). Ein Buchstabe mehr passt: <b>π[${q}] = ${k}</b>. (${k===1?`Nur „${ch(P[0])}“ steht vorn und hinten.`:`Die ersten ${k} Buchstaben „${P.slice(0,k)}“ stehen auch ganz hinten.`})`,{ln:R.L('pi[q] = k'),grp:g(),s:'π = '+fmt(sp(pi)),ch:[q],kv:kvLast,inv:`Nach q=${q}: π[${q}] = ${k} = längstes Anfangsstück von P, das auch am Ende von P[0:${q}] steht („${P.slice(0,q+1)}“) ✔.`});break}
   if(k===0){pi[q]=0;
    R.step(dimT(V1(q,0,'no',{fill:0,chips:[['q',q],['π['+q+']',0]]}),q,0),base+`<b>verschieden ✘</b> (rot). Es passt nichts vom Anfang, und weniger als 0 geht nicht. Also <b>π[${q}] = 0</b>.`,{ln:R.L('pi[q] = k'),grp:g(),s:'π = '+fmt(sp(pi)),ch:[q],kv:kvLast,inv:`Nach q=${q}: π[${q}] = 0 – kein Anfangsstück von P steht am Ende von P[0:${q}] ✔.`});break}
   const x=k-1,y=pi[x];
   R.step(dimT(V1(q,k,'no'),q,k),base+`<b>verschieden ✘</b> (rot). Bisher passten ${k} Buchstaben, jetzt nicht mehr. Wir müssen k verkleinern – aber nicht bei 0 anfangen: die Tabelle verrät, wie viel <i>noch</i> passt.`,{ln:R.L('while k > 0 and P[k] != P[q]'),grp:g(),s:`q = ${q}, k = ${k}: Fehlschlag`});
   const lkv=V1(q,k,'no',{lk:{from:q,x,to:y+(q-k),l1:`k − 1 = ${k} − 1 = ${x}`,l2:`π[${x}] = ${y}  →  k = ${y}`}});lkv[0]=dimT(lkv,q,k)[0];kvLast=lkv;
   R.step(lkv,`Zugriff auf die Tabelle: <code>x = k − 1 = ${k} − 1 = ${x}</code>. Dort steht <code>π[${x}] = ${y}</code> (Pfeil nach unten und zurück). Das heißt: Die ersten <b>${y}</b> Buchstaben passen noch → <code>k = ${y}</code>.`,{ln:R.L('k = pi[k - 1]'),s:`k = π[${x}] = ${y}`});
   const k0=k;k=y;
   R.step(dimT(V1(q,k,'cmp',{sh:{a:q-k0,b:q-k,l:`k = ${y}: Kopie ${k0-y} Platz${k0-y>1?'e':''} nach rechts`}}),q,k),`Die Kopie von P rückt nach rechts, bis P[${k}] unter P[${q}] liegt. Jetzt vergleichen wir noch einmal: <code>P[${k}]</code> = „${ch(P[k])}“ mit <code>P[${q}]</code> = „${ch(P[q])}“.`,{ln:R.L('while k > 0 and P[k] != P[q]'),s:`k = ${k}`})}
 }
 const piS=pi.slice();
 /* ---------- Teil 2: Suche im Text ---------- */
 const V2=(i,q,st,o)=>{o=o||{};const s=i-q,tc={},pc={},pic={};
  if(q>0){rng(s,i-1).forEach(c=>tc[c]='ok');rng(0,q-1).forEach(c=>pc[c]='ok')}
  if(st==='cmp'||st==='ok'||st==='no'){tc[i]=st;pc[q]=st}
  if(st==='hit'){rng(s,s+m-1).forEach(c=>tc[c]='ok');rng(0,m-1).forEach(c=>pc[c]='ok')}
  if(o.lk)pic[o.lk.x]='sel';
  return [{k:'kmp',T:Tc,P:Pc,s,tl:'Text T',pl:'Muster P',tc,pc,pic,pi:piS,pioff:1,mi:o.mi===undefined?i:o.mi,mq:o.mq===undefined?q:o.mq,ml:['i','q'],lk:o.lk||null,sh:o.sh||null,chips:o.chips||[['i',i],['q',q]]}]};
 let q=0;const hits=[];
 R.step(V2(0,0,'cmp'),`<b>Teil 2: Die Suche im Text.</b> Die Tabelle ist fertig: π = ${fmt(piS)}. Jetzt legen wir das Muster an den Textanfang. <code>i</code> ist die Stelle im Text, <code>q</code> sagt, wie viele Buchstaben vom Muster gerade passen (am Anfang 0). Der Text wird <b>nur vorwärts</b> gelesen – i geht nie zurück.`,{ln:R.L('q = 0'),grp:'Teil 2: Text durchsuchen',s:'q = 0, i = 0'});
 for(let i=0;i<=n-1;i++){const grp=`i = ${i}: Text-Buchstabe „${ch(T[i])}“`;let first=true;const g=()=>{const r=first?grp:null;first=false;return r};
  let kvLast=null;
  while(true){
   const eq=Pc[q]===Tc[i];R.inc('cmp');
   const base=`Vergleiche <code>T[${i}]</code> = „${ch(T[i])}“ mit <code>P[${q}]</code> = „${ch(P[q])}“: `;
   if(eq){q++;
    if(q===m){hits.push(i-m+1);R.inc('hit');
     R.step(V2(i,m-1,'ok',{mq:m,chips:[['i',i],['q',m]]}),base+`<b>gleich ✔</b>. Jetzt ist q = m = ${m}: das <b>ganze Muster</b> passt – <b>Treffer</b> ab Platz <b>${i-m+1}</b>!`,{ln:R.L('print "Muster bei"'),grp:g(),s:`Treffer bei ${i-m+1}`,ch:[i]});
     const x=m-1,y=piS[x];
     const lkv=V2(i,m-1,'ok',{mq:m,lk:{from:i,x,to:(i-m+1)+y,l1:`m − 1 = ${m} − 1 = ${x}`,l2:`π[${x}] = ${y}  →  q = ${y}`},chips:[['i',i],['q',m]]});kvLast=lkv;
     R.step(lkv,`Wie geht es weiter? Wir schauen in die Tabelle: <code>x = m − 1 = ${x}</code>, <code>π[${x}] = ${y}</code> (Pfeil nach unten und zurück). Also <code>q = ${y}</code> – so werden überlappende Treffer nicht verpasst.`,{ln:R.L('q = pi[m - 1]'),s:`q = π[${x}] = ${y}`});
     const s0=i-m+1;q=y;
     R.step(V2(i+1,q,i+1<n?'cmp':'none',{sh:{a:s0,b:i+1-q,l:`q = ${y}: Muster ${i+1-q-s0} Platz${i+1-q-s0>1?'e':''} nach rechts`},mi:i+1<n?i+1:null,chips:[['i',i+1],['q',q]]}),`Das Muster rückt nach rechts. Das Textzeichen <code>T[${i}]</code> wird <b>nicht</b> noch einmal gelesen – es geht mit i = ${i+1} weiter.`,{ln:R.L('q = pi[m - 1]'),kv:kvLast,s:`i = ${i+1}, q = ${q}`,inv:`Nach dem Treffer: q = ${q} ist das längste Muster-Anfangsstück, das am Ende von T[0:${i}] steht ✔.`});
     break}
    R.step(V2(i,q-1,'ok',{mq:q,chips:[['i',i],['q',q]]}),base+`<b>gleich ✔</b> (grün). Ein Buchstabe mehr passt: <b>q wird ${q}</b>. Weiter mit dem nächsten Textbuchstaben.`,{ln:R.L('q = q + 1'),grp:g(),s:`i = ${i}, q = ${q}`,ch:[i],kv:kvLast,inv:`Nach i=${i}: q = ${q} ist die Länge des längsten Muster-Anfangs, der am Ende von T[0:${i}] steht ✔.`});break}
   if(q===0){
    R.step(V2(i,0,'no',{chips:[['i',i],['q',0]]}),base+`<b>verschieden ✘</b> (rot). q ist schon 0 – es passt noch nichts, also gibt es nichts zurückzusetzen. Weiter mit dem nächsten Textbuchstaben.`,{ln:R.L('if P[q] == T[i]'),grp:g(),s:`i = ${i}, q = 0`,ch:[i],kv:kvLast,inv:`Nach i=${i}: q = 0 – kein Muster-Anfang steht am Ende von T[0:${i}] ✔.`});break}
   const x=q-1,y=piS[x];
   R.step(V2(i,q,'no'),base+`<b>verschieden ✘</b> (rot). Bisher passten ${q} Buchstaben, jetzt nicht mehr. Statt ganz von vorn anzufangen, fragen wir die Tabelle, wie viel <i>noch</i> passt.`,{ln:R.L('while q > 0 and P[q] != T[i]'),grp:g(),s:`i = ${i}, q = ${q}: Fehlschlag`,ch:[i]});
   const lkv=V2(i,q,'no',{lk:{from:i,x,to:(i-q)+y,l1:`q − 1 = ${q} − 1 = ${x}`,l2:`π[${x}] = ${y}  →  q = ${y}`}});kvLast=lkv;
   R.step(lkv,`Zugriff auf die Tabelle: <code>x = q − 1 = ${q} − 1 = ${x}</code>. Dort steht <code>π[${x}] = ${y}</code> (Pfeil nach unten und zurück). Also passen noch <b>${y}</b> Buchstaben → <code>q = ${y}</code>.`,{ln:R.L('q = pi[q - 1]'),s:`q = π[${x}] = ${y}`});
   const q0=q;q=y;
   R.step(V2(i,q,'cmp',{sh:{a:i-q0,b:i-q,l:`q = ${y}: Muster ${q0-y} Platz${q0-y>1?'e':''} nach rechts`},chips:[['i',i],['q',q]]}),`Das Muster rückt nach rechts, bis <code>P[${q}]</code> unter <code>T[${i}]</code> liegt. <b>i bleibt gleich</b>, wir vergleichen noch einmal.`,{ln:R.L('while q > 0 and P[q] != T[i]'),s:`i = ${i}, q = ${q}`,ch:[i]})}
 }
 R.step(V2(n-1,0,'none',{mi:null,mq:null,chips:[['i',n-1],['q',q]]}),hits.length?`Der Text ist zu Ende. Treffer an den Stellen: <b>${hits.join(', ')}</b>.`:'Der Text ist zu Ende. Kein Treffer.',{ln:R.L('for i = 0 to n - 1'),s:hits.length?'Treffer: '+hits.join(', '):'kein Treffer'});
 R.final=`${hits.length?`Treffer bei: <b>${hits.join(', ')}</b>.`:'Kein Treffer.'} Tabelle bauen: ${R.c.cmpPi} Vergleiche (≤ 2m), Suche: <b>${R.c.cmp}</b> Vergleiche (höchstens 2n = ${2*n}). Zusammen Θ(n + m).`},
eli:{what:'Knuth-Morris-Pratt (KMP) sucht ein Wort (das <b>Muster</b> P) in einem Text T. Er schaut jeden Buchstaben im Text nur <b>einmal</b> an und <b>geht nie zurück</b>. Dafür bereitet er das Muster mit einer kleinen Hilfstabelle vor: der <b>π-Tabelle</b> (sprich „Pi-Tabelle“).',
 prob:'Er findet ein Wort im Text immer schnell – auch bei fiesen Texten wie „aaaaaaab“, bei denen die naive Suche viele Buchstaben wieder und wieder vergleicht.',
 idea:`<div class="lk-kx"><h5>1 · Was steht in der π-Tabelle?</h5>
<p>Die π-Tabelle gehört nur zum <b>Muster</b> P und hat <b>ein Feld pro Buchstabe</b>. Für jede Stelle schauen wir auf das Wort <i>bis zu dieser Stelle</i> und fragen:</p>
<p class="lk-kq">Wie viele Buchstaben am <b>Anfang</b> und am <b>Ende</b> dieses Teilworts sind genau gleich? (Aber kürzer als das ganze Teilwort.)</p>
<p>Diese Zahl kommt in die Tabelle. Beispiele: Bei <code>ABBA</code> ist π = ⟨0, 0, 0, 1⟩ (nur das A steht vorn <i>und</i> hinten). Bei <code>ABAB</code> ist π = ⟨0, 0, 1, 2⟩ (denn „AB“ steht vorn und hinten).</p>
<h5>2 · Beispiel: Wir bauen π für <code>ABABC</code></h5>
<table class="lk-tab lk-kt"><tr><th>Stelle</th><th>Teilwort</th><th>Anfang = Ende?</th><th>π</th></tr>
<tr><td>0</td><td>A</td><td>Ein einzelner Buchstabe hat keinen echten Anfang und kein Ende.</td><td><b>0</b></td></tr>
<tr><td>1</td><td>AB</td><td>Anfang „A“ ≠ Ende „B“</td><td><b>0</b></td></tr>
<tr><td>2</td><td>ABA</td><td>Anfang „A“ = Ende „A“ → 1 Buchstabe</td><td><b>1</b></td></tr>
<tr><td>3</td><td>ABAB</td><td>Anfang „AB“ = Ende „AB“ → 2 Buchstaben</td><td><b>2</b></td></tr>
<tr><td>4</td><td>ABABC</td><td>Kein Anfang steht auch am Ende</td><td><b>0</b></td></tr></table>
<p>Die fertige Tabelle: <code>π = [0, 0, 1, 2, 0]</code>.</p>
<h5>3 · Wie benutzt man die Tabelle?</h5>
<p>Beim Suchen merken wir uns mit <code>q</code>, wie viele Buchstaben vom Muster gerade zum Text passen. Passt der <b>nächste</b> Buchstabe nicht mehr, fangen wir <b>nicht</b> von vorn an. Stattdessen:</p>
<ol><li>Wir rechnen <code>x = q − 1</code> – das ist die letzte Stelle, die noch gepasst hat.</li><li>Wir lesen <code>π[x]</code> in der Tabelle. Dieser Wert <code>y</code> sagt: „So viele Buchstaben vom Anfang des Musters passen <i>immer noch</i>.“</li><li>Wir setzen <code>q = y</code> und schieben das Muster so weit nach rechts, bis diese y Buchstaben wieder genau über den gleichen Textbuchstaben liegen. Der Textbuchstabe bleibt derselbe – wir vergleichen ihn nochmal.</li></ol>
<p><b>Beispiel:</b> Muster <code>ABABC</code>, im Text passen „ABAB“ (q = 4), dann kommt ein A statt C. Es ist x = 4 − 1 = 3 und π[3] = 2 → q = 2: Das „AB“ am Ende von „ABAB“ ist zugleich der Anfang des Musters, also rutscht das Muster nur 2 Plätze weiter, und „AB“ passt schon.</p></div>`,
 steps:['<b>Teil 1 – Vorbereitung:</b> Baue die π-Tabelle für das Muster (siehe oben).','<b>Teil 2 – Suche:</b> Lege das Muster an den Textanfang. <code>i</code> = Stelle im Text, <code>q</code> = so viele Buchstaben des Musters passen gerade (am Anfang 0).','Vergleiche <code>T[i]</code> mit <code>P[q]</code>.','<b>Gleich?</b> Dann q + 1 und i weiter. Ist q = m, ist das ganze Muster gefunden: <b>Treffer</b>.','<b>Verschieden und q &gt; 0?</b> Tabelle: x = q − 1, q = π[x]. Das Muster rückt nach rechts, i bleibt gleich.','<b>Verschieden und q = 0?</b> Dann nur i weiter.'],
 why:'Die Tabelle weiß schon vorher, wie sich das Muster mit sich selbst überlappt. Nach einem Fehlschlag ist deshalb klar, wie viele Buchstaben noch richtig sind – der Text muss nie ein zweites Mal gelesen werden.',
 elems:'Text und Muster ändern sich nicht. Nur die Zahl q (so viel passt gerade) steigt oder fällt, und der Textzeiger i läuft nur vorwärts.',
 words:['<b>Präfix (Anfangsstück):</b> der Anfang eines Wortes. „ABA“ ist ein Präfix von „ABABC“.','<b>Suffix (Endstück):</b> das Ende eines Wortes. „BC“ ist ein Suffix von „ABABC“.','<b>π-Tabelle (Präfixfunktion):</b> zu jeder Stelle des Musters, wie lang das längste Anfangsstück ist, das auch am Ende steht.','<b>q:</b> so viele Buchstaben vom Muster passen im Moment.','<b>i:</b> die aktuelle Stelle im Text.']},
vars:[['T','Der Text.'],['P','Das Muster.'],['n','Länge des Textes.'],['m','Länge des Musters.'],['pi (π)','Die Präfixtabelle: π[q] = Länge des längsten Anfangs von P, der auch am Ende von P[0:q] steht.'],['q','Wie viele Zeichen des Musters im Moment zum Text passen.'],['i','Textzeiger – läuft nur vorwärts.'],['k','(in COMPUTE-PREFIX-FUNCTION) die aktuelle Überlappungslänge; q läuft durchs Muster.']],
time:{best:'Θ(n + m)',avg:'Θ(n + m)',worst:'Θ(n + m)',why:`<p><b>Wie kommt man darauf?</b> (Vorlesung 7A, optional)</p><ul><li><b>Suche:</b> Der Textzeiger <code>i</code> läuft einmal von 0 bis n−1. Das q wird in der Suche zwar manchmal zurückgesetzt (<code>q = π[q−1]</code>), aber es kann insgesamt nie öfter fallen, als es vorher gestiegen ist – und es steigt höchstens n-mal. Deshalb gibt es <b>höchstens 2n Vergleiche</b>.</li><li><b>Tabelle bauen:</b> Dieselbe Überlegung für das Muster: höchstens 2m Vergleiche.</li></ul><p>Zusammen Θ(n + m) – <b>in jedem Fall</b>, auch im schlechtesten. Das ist besser als naiv/Horspool (Θ(n·m)).</p>`},
space:{big:'O(m)',why:'<p>Zusätzlich wird die Tabelle π mit <b>m Einträgen</b> gebraucht – ein Eintrag pro Mustersymbol. Der Text selbst wird nicht kopiert. → Θ(m) (Vorlesung 7A).</p>'},
pro:['Garantiert linear: Θ(n + m), auch im schlechtesten Fall.','Geht im Text nie zurück – ideal, wenn der Text als Datenstrom kommt.','Findet alle Treffer.'],
con:['Schwieriger zu verstehen als naiv oder Horspool.','Braucht die Zusatztabelle π (O(m) Speicher) und eine Vorbereitungsphase.','In der Praxis ist Horspool auf normalem Text oft schneller.'],
inv:{loop:'for-Schleife in KMP-MATCHER',formal:'Zu Beginn jeder Iteration mit Textindex <i>i</i> ist <code>q</code> die Länge des längsten Anfangsstücks von <code>P</code>, das ein Endstück von <code>T[0 : i − 1]</code> ist (und q &lt; m). (Cormen 32.4; die Folien nennen das optional und ohne eigene Invariante)',
 init:'Vor dem Start ist q = 0: Es wurde noch nichts gelesen, also passt noch nichts.',keep:'Passt P[q] zu T[i], wächst q um 1 – das ist wieder das längste passende Anfangsstück. Sonst fällt q über π auf das nächstkürzere Anfangsstück zurück, das noch zum Textende passt.',term:'Erreicht q den Wert m, steht das ganze Muster am Ende von T[0 : i] – ein Treffer. Mit q = π[m−1] geht es weiter.',
 simple:{stay:'<code>q</code> sagt immer: „So viele Buchstaben vom <b>Anfang des Musters</b> passen gerade zum <b>Ende des bisher gelesenen Textes</b> – und es ist die größtmögliche Zahl.“',before:'Am Anfang ist noch nichts gelesen, q = 0 stimmt also.',keep:'Passt der nächste Textbuchstabe, ist q einen größer. Passt er nicht, fällt q auf den nächstkleineren Wert aus der Tabelle π – das ist der nächstlängere Musteranfang, der noch passt. So bleibt q immer der größtmögliche Wert.',end:'Ist q = m, steht das ganze Muster direkt vor der aktuellen Stelle – Treffer.',ex:'Muster „ababac“, Text „ababab…“: Nach „ababa“ ist q = 5. Kommt dann ein „b“ (passt nicht zu „c“), fällt q auf π[4] = 3 („aba“), dort passt das „b“ → q = 4. So wird nichts doppelt gelesen.'}}
});
/* ---------- Quickselect ---------- */
ALK.add({id:'quickselect',ex:'Quickselect',cat:'search',ico:'🎚️',title:'Quickselect',sub:'Das i-kleinste Element finden, ohne alles zu sortieren',tag:'Θ(n) erwartet',
chk:i=>i.i>i.A.length?'Der Rang i darf nicht größer als die Anzahl der Zahlen sein.':null,
in:[ARR([5,2,4,6,1,3],{min:1,max:9,rn:6}),{id:'i',lab:'Rang i (1 = kleinste, 2 = zweitkleinste, …)',t:'int',def:3,lo:1,hi:9}],
sim(inp,R){const A=inp.A.slice(),n=A.length,rank=inp.i;const exp=asc(A)[rank-1];const fin=new Set();R.label({cmp:'Vergleiche',swap:'Vertauschungen',part:'PARTITION-Aufrufe',calls:'Aufrufe'});
 const V=(p,r,cls,ptr)=>{const d=[];for(let k=0;k<A.length;k++)if(k<p||k>r)d.push(k);const c={};fin.forEach(k=>c[k]='ok');Object.assign(c,cls);return[A_('Feld A',A,{dim:d,cls:c,ptr:ptr||{},bars:true})]};
 R.start(V(0,n-1,{}),`Gesucht: das <b>${rank}.-kleinste</b> Element von A = ${fmt(A)}. (Zur Kontrolle: sortiert wäre es ${fmt(asc(A))} – aber das berechnet Quickselect nicht!)`,{ln:0});
 function qsel(p,r,i){R.inc('calls');
  if(p===r){R.step(V(p,r,{[p]:'ok'}),`QUICKSELECT(A, ${p}, ${r}, ${i}): Nur noch ein Element übrig – das ist die Antwort: <b>${A[p]}</b>.`,{ln:R.L('return A[p]'),grp:`QUICKSELECT(A, ${p}, ${r}, i = ${i})`,ch:[p]});return A[p]}
  R.inc('part');const SV=(phase,u,w,vu,vw,A0)=>[{k:'swap',n,arr:A0.slice(),i:u,j:w,x:vu,y:vw,phase,done:0,okset:[...fin],lo:p,hi:r,piv:r}];const q=ALK.partitionStepsQ(R,A,p,r,(pp,rr,c,pt)=>V(pp,rr,c,pt),SV,`QUICKSELECT(A, ${p}, ${r}, i = ${i}): gesucht ist der Rang ${i} in ${fmt(A.slice(p,r+1))}`);
  const k=q-p+1;
  if(i===k){R.step(V(p,r,{[q]:'ok'}),`Der Pivot steht auf Platz ${q}, das ist der Rang k = q − p + 1 = ${k} im Teilfeld. Wir suchen Rang ${i} = k: <b>Treffer</b>, die Antwort ist <b>${A[q]}</b>.`,{ln:R.L('return A[q]'),ch:[q]});return A[q]}
  if(i<k){R.step(V(p,r,{[q]:'sel'}),`Der Pivot hat Rang k = ${k}. Wir suchen Rang ${i} &lt; ${k}: Die Antwort steckt <b>links</b> vom Pivot, in A[${p}:${q-1}]. Die rechte Seite wird <b>ignoriert</b>.`,{ln:R.L('return QUICKSELECT(A, p, q - 1, i)'),ch:[q]});return qsel(p,q-1,i)}
  R.step(V(p,r,{[q]:'sel'}),`Der Pivot hat Rang k = ${k}. Wir suchen Rang ${i} &gt; ${k}: Die Antwort steckt <b>rechts</b> vom Pivot, in A[${q+1}:${r}], dort als neuer Rang <b>${i} − ${k} = ${i-k}</b>. Die linke Seite wird <b>ignoriert</b>.`,{ln:R.L('return QUICKSELECT(A, q + 1, r, i - k)'),ch:[q]});return qsel(q+1,r,i-k)}
 const res=qsel(0,n-1,rank);const c={};A.forEach((x,k)=>{if(x===res&&c.f===undefined){}});
 R.step(V(0,n-1,{}),`Ergebnis: Das ${rank}.-kleinste Element ist <b>${res}</b> ${+res===+exp?'✔ (stimmt mit der sortierten Liste überein)':'✘'}.`,{ln:0});
 R.final=`Das ${rank}.-kleinste Element ist <b>${res}</b>. Es waren nur <b>${R.c.part}</b> PARTITION-Aufrufe mit zusammen <b>${R.c.cmp}</b> Vergleichen nötig; Quick Sort hätte beide Seiten bearbeitet.`},
eli:{what:'Quickselect findet das <b>i-kleinste</b> Element (z. B. den Median) einer Liste – ohne die ganze Liste zu sortieren. Er arbeitet wie Quick Sort, bearbeitet aber nach jedem PARTITION nur noch <b>eine</b> Seite.',
 prob:'„Welche Zahl wäre die i-te, wenn man alle sortiert?“ – z. B. die mittlere Zahl (Median) oder die drittkleinste. Sortieren würde mehr Arbeit machen als nötig.',
 idea:'Du teilst die Liste mit einem Pivot in „kleiner“ und „größer“. Weil du dann genau weißt, wie viele Zahlen kleiner als der Pivot sind (also seinen Rang kennst), weißt du auch, auf welcher Seite die gesuchte Zahl liegt – die andere Seite wirfst du weg.',
 steps:['Ist nur noch ein Element im Teilfeld? Dann ist es die Antwort.','Mache PARTITION: Der Pivot landet auf seinem endgültigen Platz <code>q</code>.','Berechne den Rang des Pivots im Teilfeld: <code>k = q − p + 1</code>.','Ist i = k? Der Pivot ist die Antwort!','Ist i &lt; k? Suche links weiter (gleicher Rang i).','Ist i &gt; k? Suche rechts weiter mit dem Rang i − k.'],
 why:'Nach PARTITION stehen links vom Pivot genau k−1 Zahlen, die kleiner sind. Wäre die gesuchte Zahl auf der anderen Seite, könnte der Rang nicht stimmen – also darf man die andere Seite weglassen.',
 elems:'Die Zahlen werden nur durch PARTITION getauscht (wie bei Quick Sort). Nur der Teil, in dem die Antwort stecken muss, bleibt „aktiv“ (hell); der Rest wird grau.',
 words:['<b>Rang i:</b> Platz in der sortierten Reihenfolge (1 = kleinste).','<b>Median:</b> die mittlere Zahl der sortierten Liste.']},
vars:[['A','Das Feld mit den Zahlen.'],['p, r','Linke und rechte Grenze des Teilfelds, in dem noch gesucht wird.'],['i','Der gesuchte Rang innerhalb des aktuellen Teilfelds (ab 1).'],['q','Endgültiger Platz des Pivots nach PARTITION.'],['k','Rang des Pivots im Teilfeld: q − p + 1.'],['x','(in PARTITION) der Pivot-Wert.']],
time:{best:'Θ(n)',avg:'Θ(n)',worst:'Θ(n²)',why:`<p><b>Wie kommt man darauf?</b> PARTITION über m Zahlen braucht etwa m Schritte. Aber anders als bei Quick Sort wird nur <b>eine</b> Seite weiterbearbeitet:</p><div class="lk-box">Teilfelder schrumpfen z. B. 9 → 6 → 3 → 2 → 1: Aufwand ≈ n + n/2 + n/4 + … ≈ <b>2n</b></div><p>Bei einigermaßen guten Pivots halbiert sich die Arbeit jedes Mal. Die Summe n + n/2 + n/4 + … ist höchstens 2n → <b>Θ(n)</b> im erwarteten Fall (Vorlesung 5B: „erwartet nur Θ(n)“).</p><p><b>Worst Case Θ(n²):</b> Ist der Pivot immer das größte oder kleinste Element (z. B. sortierte Eingabe), schrumpft das Teilfeld nur um 1: n + (n−1) + … = n²/2.</p><p>Zum Vergleich: Erst sortieren (Θ(n log n)) und dann Platz i lesen, ist langsamer.</p>`},
space:{big:'O(1) bis O(log n)',why:'<p>PARTITION arbeitet in place, ein neues Feld gibt es nicht. Quickselect ruft sich nur <b>einmal</b> selbst auf (am Ende der Funktion), deshalb ist der Aufrufstapel im Mittel flach. Im Worst Case kann er bis n tief werden, wenn man die Rekursion nicht in eine Schleife umschreibt.</p>'},
pro:['Viel schneller als Sortieren, wenn man nur <b>ein</b> Element braucht (Median, Top-k-Grenze).','Arbeitet in place.','Gleiche Bausteine wie Quick Sort (PARTITION).'],
con:['Im schlechtesten Fall O(n²).','Ändert die Reihenfolge der Zahlen im Feld.','Nicht stabil; Ergebnis hängt vom Pivot ab (Laufzeit, nicht das Ergebnis).'],
inv:{none:'Quickselect hat <b>keine eigene Schleife</b> – es arbeitet rekursiv. Eine klassische Schleifeninvariante gibt es daher nicht (die Folien 5B geben auch keine an). Die einzige Schleife steckt in PARTITION; deren Invariante steht bei der Karte „Quick Sort“.',alt:'<p>Stattdessen gilt bei Rekursion eine <b>Aussage, die bei jedem Aufruf wahr ist</b>:</p><div class="lk-box">Bei jedem Aufruf <code>QUICKSELECT(A, p, r, i)</code> steht das gesuchte Element – das i-kleinste von A[p : r] – im Teilfeld A[p : r], und 1 ≤ i ≤ r − p + 1.</div><p>Am Anfang ist das trivial wahr (ganzes Feld, Rang i). Nach PARTITION wird nur auf der Seite weitergesucht, wo der Rang liegt; auf der rechten Seite mit dem um k verminderten Rang i − k. Darum bleibt die Aussage wahr, und im Basisfall (ein Element, i = 1) ist die Antwort A[p].</p>'}
});
})();
