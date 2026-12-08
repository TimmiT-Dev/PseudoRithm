"use strict";
/**
 * Info-Fenster „Algorithmus verstehen“
 *
 * K
 * o
 * m
 * p
 * l
 * e
 * x
 * i
 * t
 * ä
 * t
 * ,
 *  
 * S
 * p
 * e
 * i
 * c
 * h
 * e
 * r
 * ,
 *  
 * A
 * n
 * i
 * m
 * a
 * t
 * i
 * o
 * n
 *  
 * u
 * n
 * d
 *  
 * F
 * u
 * n
 * k
 * t
 * i
 * o
 * n
 * s
 * w
 * e
 * i
 * s
 * e
 *  
 * d
 * e
 * s
 *  
 * a
 * k
 * t
 * u
 * e
 * l
 * l
 * e
 * n
 *  
 * A
 * l
 * g
 * o
 * r
 * i
 * t
 * h
 * m
 * u
 * s
 * ;
 *  
 * L
 * i
 * n
 * k
 *  
 * z
 * u
 * r
 *  
 * P
 * D
 * F
 * -
 * A
 * n
 * l
 * e
 * i
 * t
 * u
 * n
 * g
 * .
 */
/* ===== Info-Fenster ===== */
const cd=t=>`<code>${esc(t)}</code>`,fmtN=x=>x>=1e6?x.toExponential(1).replace('e+','·10^'):String(Math.round(x*10)/10).replace('.',',');
const psx=e=>toPseudo([{name:'X',params:[],body:[{k:'ret',e}]}]).split('\n')[1].replace(/^return /,'');
const stepsOf=(c,n)=>{if(c.e===2){let f=1;for(let i=2;i<=n;i++)f*=i;return f}if(c.e===1)return Math.pow(2,n);return Math.pow(n,c.p)*Math.pow(Math.max(1,Math.log2(n)),c.l)};
/**
 * Erklärt Schleifen/Aufrufe des Algorithmus als verschachtelte HTML-Liste (Laufzeit-Begründung).
 * @param {Array} ns Anweisungen
 * @returns {string} HTML
 */
function explainNodes(ns){return'<ul>'+ns.map(n=>{const e=x=>cd(psx(x));let t='',sub='';switch(n.k){
 case'asg':t=`Setze ${cd(psx(n.t))} auf ${e(n.e)}.`;break;
 case'for':t=`Wiederhole für ${cd(n.v)} von ${e(n.a)} ${n.d>0?'aufwärts':'abwärts'} bis ${e(n.b)} (jeweils in Schritten von 1):`;sub=explainNodes(n.body);break;
 case'forin':t=`Gehe alle Elemente von ${e(n.e)} der Reihe nach durch (jeweils als ${cd(n.v)}):`;sub=explainNodes(n.body);break;
 case'while':t=`Solange ${e(n.c)} gilt, wiederhole:`;sub=explainNodes(n.body);break;
 case'repeat':t=`Wiederhole den folgenden Block, bis ${e(n.c)} gilt:`;sub=explainNodes(n.body);break;
 case'if':{t=`Falls ${e(n.c)}:`;sub=explainNodes(n.body);let c=n;while(c.ei||c.eb){if(c.ei){c=c.ei;sub+=`</li><li>Sonst, falls ${e(c.c)}:`+explainNodes(c.body)}else{sub+=`</li><li>Sonst:`+explainNodes(c.eb);break}}break}
 case'ret':t=n.e?`Gib ${e(n.e)} zurück und beende die Funktion.`:'Beende die Funktion.';break;
 case'out':t=`Gib ${n.a.map(e).join(' und ')} aus.`;break;
 case'xch':t=`Vertausche ${e(n.a)} und ${e(n.b)}.`;break;
 case'err':t=`Brich das Programm mit der Meldung ${e(n.e)} ab.`;break;
 case'sort':t=`Sortiere ${e(n.e)} aufsteigend.`;break;
 case'let':t=`Lege neue, leere Arrays an: ${n.it.map(x=>cd(x.v)).join(', ')}.`;break;
 case'call':t=`Rufe ${e(n.e)} auf.`;break}
 return`<li>${t}${sub}</li>`}).join('')+'</ul>'}
/**
 * Bestimmt den zusätzlichen Speicherbedarf (Hilfsarrays, Rekursionstiefe).
 * @param {Object} r Ergebnis von compile()
 * @returns {Object}
 */
function spaceInfo(r){const it=[];let tot=Z,scal=0;
 r.gs.forEach(g=>{const prm=new Set(g.params),own=new Set();
  walk(g.body,n=>{if(n.k==='asg'&&n.t.k==='id')own.add(n.t.v);if(n.k==='for'||n.k==='forin')own.add(n.v);if(n.k==='let')n.it.forEach(x=>own.add(x.v))});
  scal+=own.size+prm.size;const roots=new Map();
  const go=(ns,ls)=>ns.forEach(n=>{
   if(n.k==='let')n.it.forEach(x=>{const p=sz(x.b);it.push({t:`Array ${cd(x.v)} (in ${g.name}) mit etwa ${p?'n':'einer festen Zahl von'} Elementen`,c:{e:0,p,l:0}})});
   if(n.k==='asg'){if(n.t.k==='id'&&n.e.k==='arr')it.push(n.e.a.length?{t:`Kleine feste Liste ${cd(n.t.v)} (${n.e.a.length} Elemente)`,c:Z}:{t:`Liste ${cd(n.t.v)} startet leer und wächst bei Bedarf${ls.length?' (in einer Schleife bis zu ≈ n Einträge)':''}`,c:{e:0,p:ls.length?1:0,l:0}});
    if(n.t.k==='idx'){let b=n.t.b;while(b.k==='idx'||b.k==='fld')b=b.b;if(b.k==='id'&&!prm.has(b.v)&&!own.has(b.v))roots.set(b.v,Math.max(roots.get(b.v)||0,...ls))}
    if(has(n.e,x=>x.k==='call'&&x.f.toLowerCase()==='array'))it.push({t:'Array, das mit ARRAY(…) angelegt wird',c:{e:0,p:1,l:0}})}
   const nl=n.k==='for'?[...ls,sz(n.d>0?n.b:n.a)]:(n.k==='forin'||n.k==='while'||n.k==='repeat')?[...ls,1]:ls;
   go(n.body||[],nl);if(n.ei)go([n.ei],ls);go(n.eb||[],ls)});
  go(g.body,[]);roots.forEach((p,v)=>it.push({t:`Array/Tabelle ${cd(v)} (in ${g.name}) – wird beim ersten Schreiben angelegt, Größe ≈ ${p?'n':'konstant'}`,c:{e:0,p,l:0}}));
  if(g.sc&&g.sc.length)it.push({t:`Rekursion in ${g.name}: Der Aufrufstapel wächst bis zur Rekursionstiefe (${g.rd==='log'?'≈ log n Ebenen':'bis zu ≈ n Ebenen'})`,c:g.rd==='log'?{e:0,p:0,l:1}:{e:0,p:1,l:0}})});
 it.forEach(x=>{tot=mx(tot,x.c)});return{it,tot,scal}}
/**
 * Führt den Algorithmus still im Worker aus (für Messwerte im Info-Fenster).
 * @returns {Promise<Object|null>}
 */
function execQuiet(){return new Promise(ok=>{let args;try{args=res.entry.params.map(p=>JSON.parse(vals[p]))}catch(_){return ok(null)}
 let w;try{w=new Worker(URL.createObjectURL(new Blob([WK])))}catch(_){return ok(null)}
 const t=setTimeout(()=>{w.terminate();ok(null)},3000);w.onmessage=ev=>{if(ev.data.t==='o')return;clearTimeout(t);w.terminate();ok(ev.data)};
 w.postMessage({js:res.js,entry:fid(res.entry.name),args})})}
/**
 * Erzeugt den Inhalt des Info-Fensters (Komplexität, Speicher, Animation, Funktionsweise).
 * @returns {string} HTML
 */
function infoHTML(){
 if(!res||res.errs.length||!res.entry)return'<p>Bitte zuerst die Syntaxfehler im Pseudocode beheben – dann kann der Algorithmus erklärt werden.</p>';
 const e=res.entry,d=hintsFor(),a=analyze(res),c=a.c,lines=ta.value.split('\n'),big=a.conf===2?'O(?)':fmt(c),tag=['sicher erkannt','begründete Schätzung','nicht sicher bestimmbar'][a.conf],sp=spaceInfo(res);
 const nm=e.name==='__main'?'Programm':e.name,nv=(()=>{for(const p of e.params){const v=Number(vals[p]);if(p==='n'&&v>0)return v}for(const p of e.params){try{const v=JSON.parse(vals[p]);if(Array.isArray(v))return v.length}catch(_){}}return 8})();
 let h=`<p class="lead">${d.w?esc(d.w):'Dieser Algorithmus stammt aus deinem eigenen Code – die Erklärungen unten werden automatisch aus ihm berechnet.'}</p>`;
 h+=`<section id="iA"><h3>A · Zeitkomplexität</h3>
 <p><b>Was bedeutet das?</b> Die Zeitkomplexität sagt nicht „wie viele Sekunden“, sondern <b>wie stark die Anzahl der Rechenschritte wächst, wenn die Eingabe größer wird</b>. <i>n</i> ist dabei die Größe der Eingabe (z. B. die Anzahl der Zahlen in einem Array). Verdoppelt man <i>n</i>, dann braucht ein <b>O(n)</b>-Algorithmus doppelt so viele Schritte, ein <b>O(n²)</b>-Algorithmus viermal so viele und ein <b>O(log n)</b>-Algorithmus nur einen einzigen Schritt mehr.</p>
 <p><b>Ergebnis für ${esc(nm)}:</b> <span class="big2">${big}</span> <span class="tag t${a.conf}">${tag}</span></p>
 <p><b>Wie PseudoRithm darauf kommt</b> (verschachtelte Teile werden multipliziert, nacheinander ausgeführte Teile nur verglichen – der größte Term gewinnt):</p><ul>${a.notes.map(n=>`<li>Zeile ${n.line}: ${cd((lines[n.line-1]||'').trim())}<br><span class="mu">${esc(n.t)}</span></li>`).join('')||'<li>Es gibt weder Schleifen noch Rekursion: Jede Anweisung wird genau einmal ausgeführt, die Laufzeit ist konstant, also <b>O(1)</b>.</li>'}</ul>
 <table class="gt"><tr><th>Eingabegröße n</th><td>4</td><td>8</td><td>16</td><td>${nv}</td></tr><tr><th>≈ Schritte bei ${big}</th>${[4,8,16,nv].map(n=>`<td>${fmtN(stepsOf(c,n))}</td>`).join('')}</tr></table>
 <p class="mu">Die Tabelle zeigt nur das Wachstum (konstante Faktoren werden in der O-Notation bewusst ignoriert).</p><div id="meas" class="meas"><span class="mu">Messung mit deinen aktuellen Eingaben wird berechnet …</span></div>`;
 h+=d.t?`<h4>Best Case, Average Case und Worst Case</h4><table class="gt"><tr><th>Best Case</th><th>Average Case</th><th>Worst Case</th></tr><tr><td>${esc(d.t[0])}</td><td>${esc(d.t[1])}</td><td>${esc(d.t[2])}</td></tr></table><p>${esc(d.tn||'')}</p>`:`<h4>Best Case, Average Case und Worst Case</h4><p>PseudoRithm berechnet für deinen Code die <b>Obergrenze (Worst Case): ${big}</b>. Ob es günstigere Eingaben gibt, hängt davon ab, ob Schleifen vorzeitig verlassen werden (z. B. durch <code>return</code> in einer Schleife).</p>`;
 h+=`<p class="mu"><b>Merkhilfe:</b> Best Case = die günstigste Eingabe (z. B. das gesuchte Element steht ganz vorn), Worst Case = die ungünstigste (es steht ganz hinten oder fehlt), Average Case = der Durchschnitt über typische Eingaben. Bei vielen Algorithmen sind alle drei gleich.</p></section>`;
 h+=`<section id="iB"><h3>B · Speicherkomplexität</h3><p><b>Was bedeutet das?</b> Gezählt wird der <b>zusätzliche</b> Speicher, den der Algorithmus braucht – ohne die Eingabe selbst. Einzelne Variablen (Zahlen) kosten immer nur einen festen Platz, also O(1). Teuer werden Arrays, die mit der Eingabe wachsen, und Rekursion (jeder Aufruf merkt sich seine Variablen auf dem Aufrufstapel).</p>
 <p><b>Ergebnis für ${esc(nm)}:</b> <span class="big2">${fmt(sp.tot)}</span>${sp.it.length?'':' <span class="mu">(arbeitet „in place“)</span>'}</p><ul><li>Einfache Variablen und Parameter: etwa ${sp.scal} Stück, je O(1).</li>${sp.it.map(x=>`<li>${x.t} → <b>${fmt(x.c)}</b></li>`).join('')}</ul>
 <p class="mu">Insgesamt zählt der größte Posten: ${fmt(sp.tot)}. ${sp.it.length?'':'Es werden keine zusätzlichen Arrays angelegt und es gibt keine Rekursion – deshalb ist der Platzbedarf konstant.'}</p></section>`;
 const arrs=e.params.filter(p=>{try{const v=JSON.parse(vals[p]);return Array.isArray(v)||typeof v==='string'}catch(_){return false}});
 h+=`<section id="iC"><h3>C · Animation und Berechnungen</h3>
 <p><b>Wie entsteht die Animation?</b> Beim Ausführen läuft dein Pseudocode in einem eigenen Hintergrund-Prozess (Web Worker). Dabei beobachtet PseudoRithm ${arrs.length?`die Eingabe${arrs.length>1?'n':''} ${arrs.map(p=>cd(p)).join(', ')}`:'alle Arrays'} und schreibt jede Operation als <b>Ereignis</b> in ein Protokoll. Danach spielt die Animation dieses Protokoll Schritt für Schritt ab – du siehst also genau das, was dein Code wirklich getan hat.</p>
 <ul><li><b>Vergleich</b> (gelb): Jedes Mal, wenn eine Bedingung wie <code>A[j] &lt; A[j-1]</code> ausgewertet wird und ein Element des Arrays beteiligt ist, entsteht ein Vergleichs-Ereignis. Der Zähler „Vergleiche“ erhöht sich um 1 – egal, ob das Ergebnis wahr oder falsch ist.</li><li><b>Vertauschung</b> (rot): Jedes <code>exchange … with …</code> zählt als genau 1 Vertauschung.</li><li><b>Schreibzugriff</b> (rot): Jede Zuweisung an ein Array-Element, z. B. <code>A[j+1] = A[j]</code>, zählt 1 – bei Verfahren ohne Tausch (Insertion Sort, Merge-Sort) sind das die „Verschiebungen“.</li><li><b>Schleifendurchläufe:</b> Jede Wiederholung einer Schleife (<code>for</code>, <code>while</code>, <code>repeat</code>) erhöht einen internen Zähler. Er schützt auch vor Endlosschleifen (Abbruch nach 3 Millionen).</li><li><b>Fundstelle</b> (grün): Bei Suchverfahren wird der gefundene Index am Ende grün markiert.</li></ul>
 <p><b>Weitere Ansichten:</b> Hat ein Beispiel keine Eingabe-Arrays, wählt PseudoRithm automatisch die passende Darstellung: einen <b>Stapel</b> (PUSH/POP, Top markiert), eine <b>Warteschlange</b> (Front/Rear, Enqueue/Dequeue), einen gezeichneten <b>Baum</b> (AVL- und 2-3-Baum, neue Knoten grün, umgehängte Knoten rot), <b>Hash-Fächer mit Ketten</b>, <b>Tabellen</b> bei dynamischer Programmierung oder den <b>Aufrufstapel</b> bei Rekursion. Auch hier wird dein Code zuerst wirklich ausgeführt und danach das Protokoll abgespielt.</p>
 <p><b>Wie wird die Statistik berechnet?</b> Die Zahlen unter der Animation sind einfach die Anzahl der Ereignisse <i>bis zum aktuellen Schritt</i>. Ziehst du den Regler, bis ganz nach rechts, siehst du die Gesamtwerte des Laufs. Lesezugriffe werden nicht einzeln gezählt – sie dienen nur dazu, die beteiligten Elemente gelb zu markieren.</p>
 <p><b>Beispiel:</b> Prüft dein Code <code>A[3] &lt; A[4]</code> mit den Werten 6 und 1, erscheint „Vergleich A[3] und A[4]: 6 &lt; 1 → falsch“, beide Balken werden gelb und „Vergleiche“ steigt um 1.</p><div id="meas2" class="meas"></div></section>`;
 h+=`<section id="iD"><h3>D · Allgemeine Funktionsweise</h3>${d.w?`<p><b>Idee:</b> ${esc(d.w)}</p>`:''}<p><b>Schritt für Schritt aus deinem Code:</b></p>${res.gs.map(g=>`<h4>${esc(g.name==='__main'?'Programm':g.name)}(${esc(g.params.join(', '))})</h4>${explainNodes(g.body)}`).join('')}${d.b?`<p><b>Besonderheiten:</b> ${esc(d.b)}</p>`:''}${d.u?`<p><b>Wann ist der Algorithmus sinnvoll?</b> ${esc(d.u)}</p>`:''}</section>`;
 return h}
/**
 * Öffnet das Info-Fenster „Algorithmus verstehen“.
 */
function openInfo(){$('#dt').textContent='Algorithmus verstehen'+(res&&res.entry&&res.entry.name!=='__main'?': '+res.entry.name:'');$('#dbody').innerHTML=infoHTML();$('#dlg').classList.add('open');$('#dbody').scrollTop=0;
 if(res&&!res.errs.length&&res.entry)execQuiet().then(m=>{const el=$('#meas'),e2=$('#meas2');if(!el)return;if(!m||m.t!=='d'){el.innerHTML='<span class="mu">Keine Messung möglich (Fehler oder Zeitlimit beim Ausführen).</span>';return}
  const ev=m.ev||[],c=ev.filter(x=>x.t==='c').length,x=ev.filter(x=>x.t==='x').length,w=ev.filter(x=>x.t==='w').length,inp=res.entry.params.map(p=>`${p} = ${vals[p]}`).join(', ')||'ohne Eingabe';
  el.innerHTML=`<b>Gemessen mit deinen aktuellen Eingaben</b> (${esc(inp)}): ${m.s} Schleifendurchläufe${ev.length?`, ${c} Vergleiche, ${x} Vertauschungen, ${w} Schreibzugriffe`:''}.`;
  if(e2)e2.innerHTML=ev.length?`<b>Für diesen Lauf</b> hat die Animation ${ev.length} Ereignisse aufgezeichnet: ${c} Vergleiche + ${x} Vertauschungen + ${w} Schreibzugriffe = ${ev.length}.`:(m.sn&&m.sn.length)?'Für diesen Lauf zeigt die Animation <b>'+m.sn.length+' Operationen auf der Datenstruktur</b> (Stack, Queue, Baum oder Hash-Tabelle) – Schritt für Schritt mit dem Zustand nach jedem Aufruf.':(m.lv&&m.lv.length)?'Für diesen Lauf zeigt die Animation <b>'+m.lv.length+' Schreibzugriffe</b> auf deine Tabellen bzw. Arrays (Tabellen-Ansicht).':(m.cs&&m.cs.length>2)?'Für diesen Lauf zeigt die Animation den <b>Aufrufstapel</b> der Rekursion ('+m.cs.filter(q=>q.k===0).length+' Aufrufe).':'<span class="mu">Bei diesem Lauf wurden keine Daten aufgezeichnet – daher gibt es hier keine Animation.</span>'})}
$('#bInfo').onclick=openInfo;$('#dx').onclick=()=>$('#dlg').classList.remove('open');
$('#dlg').addEventListener('click',e=>{if(e.target.id==='dlg')$('#dlg').classList.remove('open');if(e.target.closest('[data-manual]'))dlManual();const b=e.target.closest('[data-j]');if(b){const t=$('#'+b.dataset.j);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}});
addEventListener('keydown',e=>{if(e.key==='Escape')$('#dlg').classList.remove('open')});
