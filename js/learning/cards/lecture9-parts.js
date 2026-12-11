/* ===== Algorithmus-Lernkarten: Vorlesung 9A/9B – Bausteine der Graph-Algorithmen =====
   INITIALIZE-SINGLE-SOURCE und RELAX (Teile von Dijkstra), Dijkstra ohne DECREASE-KEY (Java-Fassung der Folie),
   Min-Prioritätswarteschlange mit INSERT / EXTRACT-MIN / DECREASE-KEY (Teil von Dijkstra, Prim und Huffman)
   und Union-Find mit MAKE-SET / FIND-SET / UNION (Teil von Kruskal).
   Zielgruppe sind auch Schülerinnen und Schüler: kurze Sätze, Alltagsbilder, jedes Fachwort wird erklärt.
   Die Graph-Hilfen (Eingabeformat A>B:10, Folienplätze) kommen aus lecture9-graphs.js (ALK.G9). */
(function(){'use strict';
const ALK=window.ALK,A_=ALK.A,fmt=ALK.fmt,Vars=ALK.Vars,Err=ALK.Err;
const {INF,fm,NM,nm,node,parseW,chkW,G}=ALK.G9;
const FOLIE=(t)=>`<p class="mu">Quelle: Vorlesung ${t} (Folien, Cormen Kap. 21/22). Die Erklärung ist in einfachen Worten umgeschrieben; die Θ-Notation folgt der Vorlesung.</p>`;
/** Fehlertext einer Prüffunktion holen, ohne dass die Karte abstürzt. @param {Function} f wirft Err @returns {string|null} */
const tryErr=f=>{try{f()}catch(e){return e instanceof Err?e.m:String(e)}return null};

/**
 * Liest Schätzwerte wie „0, 10, ∞, 5, ∞“ (∞ auch als inf oder unendlich).
 * @param {string} t Eingabe  @param {number} n Anzahl der Knoten  @returns {number[]} Werte (Infinity für ∞)
 */
function parseD(t,n){const p=String(t).split(/[\s,;]+/).filter(Boolean);
 if(p.length!==n)throw new Err(`Bitte genau ${n} Schätzwerte angeben (einen je Knoten A bis ${nm(n-1)}), z. B. 0, 10, ∞, 5, ∞.`);
 return p.map(x=>{if(/^(∞|inf|unendlich)$/i.test(x))return INF;if(!/^\d+$/.test(x))throw new Err(`„${x}“ ist kein Schätzwert. Erlaubt sind ganze Zahlen ab 0 oder ∞.`);const v=+x;if(v>999)throw new Err('Schätzwerte bitte höchstens 999.');return v})}
/**
 * Liest Vorgänger wie „-, A, -, A, -“ (- oder NIL = kein Vorgänger).
 * @param {string} t Eingabe  @param {number} n Anzahl der Knoten  @returns {Array<number|null>}
 */
function parseP(t,n){const p=String(t).split(/[\s,;]+/).filter(Boolean);
 if(p.length!==n)throw new Err(`Bitte genau ${n} Vorgänger angeben (einen je Knoten), z. B. -, A, -, A, - („-“ heißt NIL).`);
 return p.map(x=>/^(-|–|nil)$/i.test(x)?null:node(x,n,'Vorgänger π'))}

/* ======================================================= INITIALIZE-SINGLE-SOURCE */
ALK.add({id:'initss',ex:'INITIALIZE-SINGLE-SOURCE (Dijkstra vorbereiten)',cat:'graph',ico:'🏁',title:'INITIALIZE-SINGLE-SOURCE',sub:'Vor dem Start: Alle Entfernungen „unbekannt“, nur der Start hat 0',tag:'Θ(V)',
in:[{id:'n',lab:'Anzahl der Knoten (A bis …, 2 bis 8)',t:'int',def:5,lo:2,hi:8},{id:'s',lab:'Startknoten (z. B. A)',t:'ops',def:'A'}],
chk:i=>tryErr(()=>node(String(i.s),i.n,'Start')),
sim(inp,R){const n=inp.n,s=node(String(inp.s),n,'Start');R.label({set:'Knoten vorbereitet'});
 const d=new Array(n).fill(null),pi=new Array(n).fill(undefined);
 const V=cur=>[G(n,[],true,{col:d.map((x,i)=>x===0?'f':x===null?'w':'o'),cur,d:d.map(x=>x===null?'?':fm(x)),note:'Weiß = noch nicht vorbereitet · Gelb = d = ∞ (noch kein Weg bekannt) · Grün = Startknoten mit d = 0'}),
  {k:'table',lab:'Schätzwerte d und Vorgänger π',head:NM.slice(0,n).split(''),side:['d (Entfernung)','π (kommt von)'],rows:[d.map(x=>x===null?'?':fm(x)),pi.map(p=>p===undefined?'?':'NIL')],cls:cur>=0?{['0:'+cur]:'sw',['1:'+cur]:'sw'}:{}}];
 R.start(V(-1),`Bevor Dijkstra losrechnen kann, braucht jeder der ${n} Knoten einen Anfangswert. Noch steht überall „?“.`,{ln:0,s:'d = ?'});
 for(let v=0;v<n;v++){d[v]=INF;pi[v]=null;R.inc('set');
  R.step(V(v),`Knoten <b>${nm(v)}</b>: <code>d[${nm(v)}] = ∞</code> (wir kennen noch keinen Weg dorthin) und <code>π[${nm(v)}] = NIL</code> (es gibt noch keinen Vorgänger).`,{ln:R.L('d[v] = ∞'),s:'d = '+d.map(fm).join(', ').replace(/null/g,'?'),ch:[],grp:'Alle Knoten auf „unbekannt“ setzen',inv:`Die Knoten A bis ${nm(v)} haben d = ∞ und π = NIL ✔`})}
 d[s]=0;
 R.step(V(s),`Zum Schluss bekommt der Startknoten <b>${nm(s)}</b> den Wert <code>d[${nm(s)}] = 0</code>: Von ${nm(s)} nach ${nm(s)} ist man schon da. Jetzt kann Dijkstra beginnen.`,{ln:R.L('d[s] = 0'),s:'d = '+d.map(fm).join(', '),ch:[],grp:'Start auf 0 setzen'});
 R.final=`Fertig vorbereitet: d = ⟨${d.map(fm).join(', ')}⟩, alle π = NIL. Jeder Knoten wurde genau einmal angefasst (${R.c.set}×) – das ist Θ(V).`},
eli:{what:'<code>INITIALIZE-SINGLE-SOURCE</code> ist der <b>Startschritt</b> von Dijkstra (und anderen Kürzeste-Wege-Verfahren). Er schreibt für jeden Ort auf: „Entfernung noch unbekannt“ (∞) und „noch kein Vorgänger“ (NIL). Nur der Startort bekommt die Entfernung 0.',
 prob:'Dijkstra verbessert Entfernungen immer nur nach unten („Ist der neue Weg kürzer?“). Damit das klappt, muss am Anfang überall ein Wert stehen, der von jedem echten Weg geschlagen wird – und das ist ∞.',
 idea:'Stell dir eine Tabelle an der Tafel vor: eine Spalte pro Stadt. Bevor die Klasse Wege ausrechnet, schreibst du überall „∞“ hinein, weil noch niemand einen Weg kennt. Nur bei deiner Heimatstadt steht 0 – da bist du ja schon.</p><p><b>Beispiel</b> (Vorlesung 9A, Start A):<table class="lk-extab"><tr><th>Knoten</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr><tr><td>d</td><td><b>0</b></td><td>∞</td><td>∞</td><td>∞</td><td>∞</td></tr><tr><td>π</td><td>NIL</td><td>NIL</td><td>NIL</td><td>NIL</td><td>NIL</td></tr></table>',
 steps:['<b>Für jeden Knoten v:</b> <code>v.d = ∞</code> – noch kein Weg bekannt.','<b>Ebenfalls für jeden Knoten:</b> <code>v.π = NIL</code> – noch kein Vorgänger.','<b>Startknoten:</b> <code>s.d = 0</code>.'],
 why:'∞ ist größer als jede Zahl. Darum gewinnt beim ersten Vergleich in RELAX jeder echte Weg gegen ∞, und der Schätzwert wird verbessert. Der Start hat 0, weil man für „von s nach s“ keine Kante braucht.',
 elems:'Es wird nichts gesucht oder verglichen: Jeder Knoten wird genau <b>einmal</b> angefasst und bekommt zwei Werte.',
 words:['<b>∞ (unendlich):</b> steht für „noch kein Weg bekannt“.','<b>NIL:</b> „nichts“ – hier: noch kein Vorgänger.','<b>d[v]:</b> Schätzwert, also die Länge des besten bisher bekannten Wegs zu v.','<b>π[v]:</b> der Ort direkt vor v auf diesem Weg.']},
vars:[['n','Anzahl der Knoten (V).'],['s','Startknoten.'],['d','Schätzwerte: d[v] = bisher beste bekannte Entfernung von s nach v.'],['pi','Vorgänger: pi[v] = Knoten vor v auf diesem Weg (NIL = keiner).'],['v','Knoten, der gerade vorbereitet wird.']],
time:{best:'Θ(V)',avg:'Θ(V)',worst:'Θ(V)',why:'<p><b>Wie kommt man darauf?</b> Eine Schleife über alle V Knoten, in jedem Durchlauf zwei Zuweisungen. Dazu kommt eine Zuweisung für den Start: <b>Θ(V)</b>.</p>'+FOLIE('9A')},
space:{big:'Θ(V)',why:'<p>Für jeden Knoten werden d und π gespeichert: Θ(V).</p>'},
pro:['Ganz einfach: eine Schleife.','Wird von Dijkstra (und auch Bellman-Ford) unverändert benutzt.','Sorgt dafür, dass RELAX immer mit sinnvollen Werten rechnet.'],
con:['Tut allein noch nichts Nützliches – es ist nur die Vorbereitung.','∞ muss im Programm darstellbar sein (z. B. als sehr große Zahl).'],
inv:{loop:'for-Schleife über v',formal:'Vor dem Durchlauf mit v gilt: Für alle Knoten u vor v ist <code>u.d = ∞</code> und <code>u.π = NIL</code>. (eigene Formulierung nach Cormen 22)',
 init:'Vor dem ersten Durchlauf gibt es noch keinen Knoten davor – die Aussage gilt ✔.',keep:'Im Durchlauf bekommt v die Werte ∞ und NIL, die früheren Knoten bleiben unverändert.',term:'Nach der Schleife haben alle Knoten d = ∞ und π = NIL; danach wird nur noch s.d = 0 gesetzt.',
 simple:{stay:'Alle Orte, die wir schon vorbereitet haben, stehen auf ∞ und NIL.',before:'Am Anfang ist noch kein Ort vorbereitet – also stimmt die Aussage.',keep:'Jeder Durchlauf bereitet einen Ort mehr vor.',end:'Zum Schluss sind alle vorbereitet, und der Start bekommt 0.',ex:'Nach drei Durchläufen: A, B, C haben ∞ und NIL; D und E stehen noch auf „?“.'}}});

/* ======================================================= RELAX */
ALK.add({id:'relax',ex:'RELAX (Kante entspannen)',cat:'graph',ico:'🪢',title:'RELAX (Kante entspannen)',sub:'Ist der Weg über u kürzer? Dann den Schätzwert von v verbessern',tag:'Θ(1)',
in:[{id:'n',lab:'Anzahl der Knoten (A bis …, 2 bis 8)',t:'int',def:5,lo:2,hi:8},{id:'d',lab:'Schätzwerte d vorher (einer je Knoten, ∞ erlaubt)',t:'ops',def:'0, 10, ∞, 5, ∞'},{id:'p',lab:'Vorgänger π vorher (einer je Knoten, - = NIL)',t:'ops',def:'-, A, -, A, -'},{id:'e',lab:'Kanten, die der Reihe nach entspannt werden (Start>Ziel:Gewicht)',t:'ops',def:'D>B:3, D>C:9, D>E:2'}],
chk:i=>tryErr(()=>{parseD(i.d,i.n);parseP(i.p,i.n);parseW(i.e,i.n,true)}),
sim(inp,R){const n=inp.n,d=parseD(inp.d,inp.n),pi=parseP(inp.p,inp.n),E=parseW(inp.e,n,true);R.label({rel:'RELAX-Aufrufe',imp:'Schätzwerte verbessert'});
 const V=(cur,hl,ch)=>[G(n,E,true,{col:d.map(x=>x<INF?'o':'w'),cur,d:d.map(fm),ecls:hl||{},note:'Weiß = d = ∞ · Gelb = Schätzwert bekannt · Grüne Kante = hat etwas verbessert · Rote Kante = bringt nichts'}),
  {k:'table',lab:'Schätzwerte d und Vorgänger π',head:NM.slice(0,n).split(''),side:['d (Entfernung)','π (kommt von)'],rows:[d.map(fm),pi.map(p=>p===null?'NIL':nm(p))],cls:ch!==undefined?{['0:'+ch]:'sw',['1:'+ch]:'sw'}:{}}];
 const sS=()=>'d = '+d.map((x,i)=>nm(i)+':'+fm(x)).join(' ');
 R.start(V(-1),`So sieht es vorher aus: d = ${d.map((x,i)=>nm(i)+' '+fm(x)).join(', ')}. Jetzt werden ${E.length} Kante(n) nacheinander <b>entspannt</b>: Für jede Kante u → v fragen wir „Ist der Weg über u kürzer als das, was wir für v schon kennen?“`,{ln:0,s:sS()});
 E.forEach(([u,v,w],k)=>{R.inc('rel');const old=d[v],nd=d[u]+w;
  if(d[u]===INF){R.step(V(u,{[k]:'hw'},v),`Kante ${nm(u)}→${nm(v)} (${w}): d[${nm(u)}] ist noch ∞ – über ${nm(u)} kennen wir gar keinen Weg. ∞ + ${w} ist nicht kleiner als ${fm(old)} → nichts ändert sich.`,{ln:R.L('if d[v] > d[u] + w'),s:sS(),ch:[],grp:`RELAX(${nm(u)}, ${nm(v)}, ${w})`});return}
  if(nd<old){d[v]=nd;pi[v]=u;R.inc('imp');
   R.step(V(u,{[k]:'hf'},v),`Kante ${nm(u)}→${nm(v)} (${w}): Ist ${fm(old)} &gt; ${d[u]} + ${w} = ${nd}? <b>Ja!</b> Über ${nm(u)} ist es kürzer. Also <code>d[${nm(v)}] = ${nd}</code> und <code>π[${nm(v)}] = ${nm(u)}</code> (${nm(v)} kommt jetzt von ${nm(u)}).`,{ln:R.L('pi[v] = u'),s:sS(),ch:[],grp:`RELAX(${nm(u)}, ${nm(v)}, ${w})`,inv:`d[${nm(v)}] = ${nd} ist die Länge eines echten Wegs (über ${nm(u)}) ✔`})}
  else R.step(V(u,{[k]:'hw'},v),`Kante ${nm(u)}→${nm(v)} (${w}): Ist ${fm(old)} &gt; ${d[u]} + ${w} = ${nd}? <b>Nein.</b> Der Weg über ${nm(u)} ist nicht kürzer – d[${nm(v)}] bleibt ${fm(old)}, π bleibt gleich.`,{ln:R.L('if d[v] > d[u] + w'),s:sS(),ch:[],grp:`RELAX(${nm(u)}, ${nm(v)}, ${w})`})});
 R.step(V(-1),`Fertig. Danach: d = ${d.map((x,i)=>nm(i)+' '+fm(x)).join(', ')}.`,{ln:R.L('return d'),s:sS()});
 R.final=`${R.c.rel}× RELAX, davon ${R.c.imp}× verbessert. Jeder Aufruf ist nur ein Vergleich und höchstens zwei Zuweisungen: Θ(1). In Dijkstra wird jede Kante genau einmal entspannt.`},
eli:{what:'<code>RELAX(u, v, w)</code> heißt auf Deutsch „<b>Kante entspannen</b>“. Es ist der wichtigste Baustein von Dijkstra: Für eine Kante u → v mit Länge w prüft es, ob man <b>über u</b> schneller nach v kommt als bisher bekannt. Wenn ja, wird der Schätzwert von v verbessert.',
 prob:'Am Anfang kennt man fast keine Wege (überall ∞). Erst Schritt für Schritt findet man kürzere Wege. RELAX ist genau dieser kleine Schritt „Kann ich etwas verbessern?“.',
 idea:'Stell dir vor, du weißt: „Bis zum Bäcker (u) brauche ich 5 Minuten.“ Und: „Vom Bäcker zur Schule (v) sind es 3 Minuten.“ Bisher dachtest du, zur Schule brauchst du 10 Minuten. Über den Bäcker sind es aber nur 5 + 3 = 8. Also schreibst du neu auf: Schule 8 Minuten, und zwar über den Bäcker.</p><p><b>Beispiel</b> (Vorlesung 9A, D wird festgelegt, d[D] = 5):<table class="lk-extab"><tr><th>Kante</th><th>Rechnung</th><th>Ergebnis</th></tr><tr><td>D → B (3)</td><td>5 + 3 = 8 &lt; 10</td><td><b>d[B] = 8</b>, π[B] = D</td></tr><tr><td>D → C (9)</td><td>5 + 9 = 14 &lt; ∞</td><td><b>d[C] = 14</b>, π[C] = D</td></tr><tr><td>D → E (2)</td><td>5 + 2 = 7 &lt; ∞</td><td><b>d[E] = 7</b>, π[E] = D</td></tr></table>',
 steps:['<b>Rechnen:</b> Wie lang wäre der Weg über u? Das ist <code>d[u] + w</code>.','<b>Vergleichen:</b> Ist das <b>kleiner</b> als der bisherige Schätzwert <code>d[v]</code>?','<b>Verbessern:</b> Wenn ja: <code>d[v] = d[u] + w</code> und <code>π[v] = u</code> (v kommt jetzt von u).','<b>Sonst</b> bleibt alles, wie es ist.'],
 why:'d[v] ist immer die Länge eines <b>echten</b> Wegs (oder ∞). Wird d[v] verbessert, dann gibt es wirklich einen Weg dieser Länge: erst der Weg zu u, dann die Kante u → v. Darum wird d[v] nie zu klein – es kann nur von oben an die richtige Entfernung heranrücken.',
 elems:'Nur v kann sich ändern: d[v] wird kleiner (nie größer), und π[v] zeigt auf u. Für u ändert sich nichts.',
 words:['<b>Kante entspannen (RELAX):</b> prüfen, ob der Weg über u nach v kürzer ist, und d[v] dann verbessern.','<b>Schätzwert d[v]:</b> beste bisher bekannte Entfernung zu v.','<b>Vorgänger π[v]:</b> der Ort direkt vor v auf diesem besten Weg.']},
vars:[['u','Startknoten der Kante.'],['v','Zielknoten der Kante.'],['w','Gewicht (Länge) der Kante u → v.'],['d','Schätzwerte aller Knoten.'],['pi','Vorgänger aller Knoten.']],
time:{best:'Θ(1)',avg:'Θ(1)',worst:'Θ(1)',why:'<p><b>Wie kommt man darauf?</b> Ein Vergleich und höchstens zwei Zuweisungen – egal, wie groß der Graph ist: <b>Θ(1)</b>.</p><p>In Dijkstra wird jede Kante genau einmal entspannt: zusammen E Aufrufe. Mit Prioritätswarteschlange kommt bei jeder Verbesserung noch ein DECREASE-KEY mit O(lg V) dazu.</p>'+FOLIE('9A')},
space:{big:'Θ(1)',why:'<p>RELAX legt nichts Neues an, es ändert nur d[v] und π[v].</p>'},
pro:['Winzig und schnell: Θ(1).','Funktioniert für jede Kante einzeln – darum kann man es in vielen Verfahren benutzen (Dijkstra, Bellman-Ford).','d[v] wird nie zu klein (immer die Länge eines echten Wegs).'],
con:['Allein findet RELAX keine kürzesten Wege – es kommt auf die <b>Reihenfolge</b> an, in der man die Kanten entspannt (die bestimmt Dijkstra).','Bei Dijkstra müssen die Gewichte ≥ 0 sein, sonst führt die Reihenfolge zu falschen Ergebnissen.'],
inv:{loop:'keine Schleife – Eigenschaft, die jeder Aufruf erhält',formal:'Obere-Schranke-Eigenschaft: Für jeden Knoten v gilt immer <code>d[v] ≥ δ(s, v)</code> (δ = wahre kürzeste Entfernung). Ist d[v] &lt; ∞, dann gibt es einen Weg von s nach v mit Länge d[v], der über π[v] führt. (Cormen 22.5)',
 init:'Nach INITIALIZE-SINGLE-SOURCE ist d[s] = 0 und sonst ∞ – das ist nie zu klein ✔.',keep:'RELAX setzt d[v] nur auf d[u] + w. Das ist die Länge eines echten Wegs (Weg zu u plus Kante) – also nicht kleiner als die wahre Entfernung.',term:'Nach jedem Aufruf gilt die Eigenschaft weiter. Wenn Dijkstra fertig ist, sind alle d[v] sogar genau gleich δ(s, v).',
 simple:{stay:'Jeder Schätzwert ist die Länge eines Wegs, den es wirklich gibt – er ist nie zu klein.',before:'Am Anfang steht überall ∞ (und 0 beim Start). Das ist sicher nicht zu klein.',keep:'RELAX schreibt nur Längen auf, die man wirklich laufen kann: erst bis u, dann die Kante.',end:'Am Ende von Dijkstra sind die Schätzwerte genau die kürzesten Entfernungen.',ex:'d[B] wird von 10 auf 8 verbessert, weil es den Weg A → D → B mit 5 + 3 = 8 wirklich gibt.'}}});

/* ======================================================= Dijkstra ohne DECREASE-KEY */
const DJ_DEF='A>B:10, A>D:5, B>C:1, B>D:2, C>E:4, D>B:3, D>C:9, D>E:2, E>A:7, E>C:6';
ALK.add({id:'dijkstralazy',ex:'Dijkstra ohne DECREASE-KEY (wie in Java)',cat:'graph',ico:'☕',title:'Dijkstra ohne DECREASE-KEY',sub:'Neuer Eintrag statt Verkleinern – veraltete Zettel einfach wegwerfen',tag:'O(E log V)',
in:[{id:'n',lab:'Anzahl der Knoten (A bis …, 2 bis 8)',t:'int',def:5,lo:2,hi:8},{id:'e',lab:'Gerichtete Kanten mit Länge (Start>Ziel:Gewicht, z. B. A>B:10)',t:'ops',def:DJ_DEF},{id:'s',lab:'Startknoten (z. B. A)',t:'ops',def:'A'}],
chk:i=>chkW(i.e,i.n,true,i.s),
sim(inp,R){const n=inp.n,E=parseW(inp.e,n,true),s=node(String(inp.s),n,'Start');R.label({ext:'Einträge entnommen',old:'veraltete übersprungen',rel:'Kanten geprüft',push:'neue Einträge'});
 const d=new Array(n).fill(INF),pi=new Array(n).fill(null),done=new Array(n).fill(false);d[s]=0;let ord=0;const Q=[{v:s,d:0,o:ord++}];
 const ei=(a,b)=>E.findIndex(e=>e[0]===a&&e[1]===b);
 const QV=(cur,bad)=>{const L=Q.slice().sort((a,b)=>a.d-b.d||a.o-b.o);if(cur)L.unshift(cur);const cls={},dim=[];if(cur)cls[0]=bad?'bad':'sw';L.forEach((q,i)=>{if((i>0||!cur)&&q.d>d[q.v])dim.push(i)});
  return A_(`Warteschlange Q (Zettel „Knoten:d“, kleinster vorn${cur?' – der erste wird gerade herausgenommen':''})`,L.map(q=>nm(q.v)+':'+q.d),{cls,dim,note:'Blass = veraltet (es gibt schon einen kürzeren Wert) – wird beim Herausnehmen übersprungen'})};
 const V=(cur,hl,qc,bad)=>{const col=d.map((x,i)=>done[i]?'f':x<INF?'o':'w'),ec={};pi.forEach((p,v)=>{if(p!==null)ec[ei(p,v)]='hf'});if(hl)Object.assign(ec,hl);
  return[G(n,E,true,{col,cur,d:d.map(fm),ecls:ec,note:'Weiß = unbekannt · Gelb = Schätzwert bekannt · Grün = festgelegt · Grüne Kanten = beste bekannte Wege'}),QV(qc,bad),{k:'table',lab:'Schätzwerte d',head:NM.slice(0,n).split(''),side:['d (Entfernung)','festgelegt?'],rows:[d.map(fm),done.map(x=>x?'✔':'')],cls:cur>=0?{['0:'+cur]:'sw'}:{}}]};
 const sS=()=>'d = '+d.map((x,i)=>nm(i)+':'+fm(x)).join(' ')+' · Q: '+Q.length+' Zettel';
 R.start(V(-1),`Diese Fassung von Dijkstra benutzt eine Warteschlange <b>ohne</b> DECREASE-KEY (so wie <code>PriorityQueue</code> in Java). Am Anfang liegt nur ein Zettel darin: <b>${nm(s)}:0</b>.`,{ln:R.L('Q[0] = ENTRY(s, 0)'),s:sS()});
 let rd=0;
 while(Q.length){let m=0;for(let i=1;i<Q.length;i++)if(Q[i].d<Q[m].d||(Q[i].d===Q[m].d&&Q[i].o<Q[m].o))m=i;const e=Q.splice(m,1)[0],u=e.v;R.inc('ext');
  if(e.d>d[u]){R.inc('old');R.step(V(-1,null,e,true),`Herausgenommen: Zettel <b>${nm(u)}:${e.d}</b>. Aber d[${nm(u)}] ist schon ${d[u]} &lt; ${e.d} – der Zettel ist <b>veraltet</b>. Wegwerfen und weiter (<code>continue</code>).`,{ln:R.L('print "veraltet'),s:sS(),ch:[],grp:'Veralteten Zettel überspringen'});continue}
  rd++;done[u]=true;
  R.step(V(u,null,e),`Herausgenommen: Zettel <b>${nm(u)}:${e.d}</b> – der kleinste in Q, und er passt zu d[${nm(u)}] = ${d[u]}. <b>${nm(u)} ist festgelegt.</b> Jetzt werden seine Kanten geprüft.`,{ln:R.L('u = e.v'),s:sS(),ch:[],grp:`Runde ${rd}: ${nm(u)} festlegen`,inv:'Alle grünen Knoten haben ihre endgültige kürzeste Entfernung ✔'});
  E.filter(x=>x[0]===u).sort((a,b)=>a[1]-b[1]).forEach(([,v,w])=>{R.inc('rel');const k=ei(u,v),old=d[v],nd=d[u]+w;
   if(nd<old){d[v]=nd;pi[v]=u;Q.push({v,d:nd,o:ord++});R.inc('push');
    R.step(V(u,{[k]:'hc'}),`Kante ${nm(u)}→${nm(v)} (${w}): ${d[u]} + ${w} = ${nd} &lt; ${fm(old)} → besser! d[${nm(v)}] = ${nd}. Statt einen alten Zettel zu ändern, kommt ein <b>neuer Zettel ${nm(v)}:${nd}</b> in Q.${old<INF?` Der alte Zettel ${nm(v)}:${old} bleibt liegen und ist jetzt veraltet (blass).`:''}`,{ln:R.L('Q[length(Q)] = ENTRY(v, d[v])'),s:sS(),ch:[]})}
   else R.step(V(u,{[k]:'hw'}),`Kante ${nm(u)}→${nm(v)} (${w}): ${d[u]} + ${w} = ${nd} ≥ ${fm(old)} → bringt nichts.`,{ln:R.L('if W[u][v] > 0 and d[u] + W[u][v] < d[v]'),s:sS(),ch:[]})})}
 R.step(V(-1),`Die Warteschlange ist leer – fertig! <code>return d</code>: ${d.map((x,i)=>nm(i)+' = '+fm(x)).join(', ')}.`,{ln:R.L('return d'),s:sS()});
 R.final=`Kürzeste Entfernungen von ${nm(s)}: <b>${d.map((x,i)=>nm(i)+' = '+fm(x)).join(', ')}</b> – dieselben wie beim normalen Dijkstra. Es kamen ${R.c.push + 1} Zettel in die Warteschlange, ${R.c.old} davon waren beim Herausnehmen veraltet. Höchstens E + 1 Zettel: O(E log V) mit einem Heap.`},
eli:{what:'Das ist <b>Dijkstra</b> (kürzeste Wege von einem Start), so wie man ihn in <b>Java</b> schreibt. Die fertige Warteschlange der Java-Bibliothek (<code>PriorityQueue</code>) kann einen Eintrag nicht verkleinern – es fehlt <code>DECREASE-KEY</code>. Der Trick: Man legt einfach einen <b>neuen Eintrag</b> hinein und wirft veraltete Einträge später weg.',
 prob:'Der Dijkstra der Folie verbessert einen Schätzwert und lässt den Knoten in der Warteschlange nach vorn rücken (DECREASE-KEY). Ohne diese Operation müsste man den alten Eintrag mühsam suchen und löschen. Das spart man sich mit dem „Zettel-Trick“.',
 idea:'Stell dir vor, an der Pinnwand hängen Zettel „Ort: Entfernung“. Findest du einen kürzeren Weg nach B, hängst du einfach einen <b>neuen Zettel</b> „B: 8“ dazu, der alte „B: 10“ bleibt hängen. Du nimmst immer den Zettel mit der kleinsten Zahl ab. Steht auf einem Zettel eine größere Zahl, als du für den Ort schon kennst, ist er <b>veraltet</b> – du wirfst ihn weg.</p><p><b>Beispiel</b> (Vorlesung 9A, Start A):<table class="lk-extab"><tr><th>Herausgenommen</th><th>Was passiert?</th><th>Neue Zettel</th></tr><tr><td>A:0</td><td>A festgelegt</td><td>B:10, D:5</td></tr><tr><td>D:5</td><td>D festgelegt</td><td>B:8, C:14, E:7</td></tr><tr><td>E:7</td><td>E festgelegt</td><td>C:13</td></tr><tr><td>B:8</td><td>B festgelegt</td><td>C:9</td></tr><tr><td>C:9</td><td>C festgelegt</td><td>–</td></tr><tr><td>B:10, C:13, C:14</td><td><b>veraltet</b> → wegwerfen</td><td>–</td></tr></table><b>Ergebnis:</b> A: 0, B: 8, C: 9, D: 5, E: 7 – genau wie beim normalen Dijkstra.',
 steps:['<b>Start:</b> Alle d = ∞, nur d[s] = 0. In die Warteschlange kommt der Zettel (s, 0).','<b>Kleinsten Zettel herausnehmen:</b> (u, d).','<b>Veraltet?</b> Ist die Zahl auf dem Zettel größer als d[u], gibt es schon einen besseren Weg: Zettel wegwerfen und mit dem nächsten weitermachen.','<b>Sonst Kanten prüfen:</b> Für jede Kante u → v: Ist <code>d[u] + Länge &lt; d[v]</code>, dann d[v] verbessern und einen <b>neuen</b> Zettel (v, d[v]) in die Warteschlange legen (das ist RELAX).','<b>Wiederholen,</b> bis die Warteschlange leer ist.'],
 why:'Für jeden Knoten wird der Zettel mit dem <b>kleinsten</b> Wert zuerst herausgenommen – genau wie beim Dijkstra mit DECREASE-KEY. Alle späteren Zettel für denselben Knoten haben größere Werte und sind darum veraltet. Weil sie übersprungen werden, rechnet der Algorithmus jeden Knoten trotzdem nur <b>einmal</b> durch.',
 elems:'Ein Knoten kann <b>mehrmals</b> in der Warteschlange stehen (mit verschiedenen Werten). Festgelegt wird er beim ersten, kleinsten Zettel. Die Warteschlange enthält höchstens so viele Zettel, wie es Verbesserungen gibt – also höchstens E + 1.',
 words:['<b>DECREASE-KEY:</b> den Wert eines Eintrags in der Warteschlange verkleinern (fehlt in Java).','<b>veralteter Eintrag:</b> ein Zettel, dessen Wert größer ist als der aktuelle Schätzwert d[v].','<b>continue:</b> den Rest des Schleifendurchlaufs überspringen.']},
vars:[['W','Gewichtsmatrix: W[u][v] = Länge der Kante u → v (0 = keine Kante).'],['n','Anzahl der Knoten (V).'],['s','Startknoten.'],['d','Schätzwerte: d[v] = beste bekannte Entfernung von s nach v.'],['Q','Warteschlange aus Einträgen (v, d) – kleinster Wert vorn.'],['e','Der gerade herausgenommene Eintrag (e.v = Knoten, e.d = Wert auf dem Zettel).'],['u','Knoten des Eintrags.'],['v','Nachbar von u.']],
ds:{title:'Prioritätswarteschlange ohne DECREASE-KEY',intro:'Java bietet <code>PriorityQueue</code> mit <code>add</code> und <code>remove</code> (kleinstes Element). Das Beispiel im Editor sucht das Minimum einfach in einem Feld.',ops:[['add / INSERT(Q, (v, d))','Legt einen neuen Zettel hinein.','O(lg n) mit Heap'],['remove / EXTRACT-MIN(Q)','Nimmt den Zettel mit dem kleinsten d heraus.','O(lg n) mit Heap']]},
time:{best:'O(E log V)',avg:'O(E log V)',worst:'O(E log V)',why:'<p><b>Wie kommt man darauf?</b> Jede Verbesserung legt einen Zettel in die Warteschlange: höchstens E + 1 Zettel. Jeder wird genau einmal herausgenommen. Mit einem Heap kostet jede Operation O(lg E), und weil E ≤ V² ist, ist lg E ≤ 2 lg V. Zusammen <b>O((V + E) lg V)</b> – fast so gut wie mit DECREASE-KEY.</p><p>Das Beispiel im Editor sucht das Minimum in einem einfachen Feld – dann ist es langsamer, für kleine Graphen aber egal.</p>'+FOLIE('9A')},
space:{big:'Θ(V + E)',why:'<p>d hat V Einträge, die Warteschlange bis zu E + 1 Zettel: Θ(V + E). Das ist mehr als beim Dijkstra mit DECREASE-KEY (dort höchstens V Einträge).</p>'},
pro:['Funktioniert mit jeder normalen Prioritätswarteschlange (z. B. Java <code>PriorityQueue</code>).','Einfach zu programmieren, kein Suchen von Einträgen nötig.','Liefert genau dieselben Entfernungen wie Dijkstra mit DECREASE-KEY.'],
con:['Die Warteschlange kann größer werden (bis E + 1 statt V Einträge).','Veraltete Einträge kosten etwas Zeit beim Herausnehmen.','Wie jeder Dijkstra: keine negativen Kantengewichte.'],
inv:{loop:'while-Schleife (Zettel herausnehmen)',formal:'Zu Beginn jedes Durchlaufs gilt: Jeder festgelegte Knoten hat seine kürzeste Entfernung d[v] = δ(s, v). Für jeden anderen Knoten v mit d[v] &lt; ∞ liegt ein Zettel (v, d[v]) in Q; alle anderen Zettel für v haben einen größeren Wert und sind veraltet. (eigene Formulierung nach Cormen 22.3 und der Java-Folie)',
 init:'Am Anfang ist nichts festgelegt, und in Q liegt (s, 0) mit d[s] = 0 ✔.',keep:'Der kleinste Zettel ist entweder veraltet (dann wird er weggeworfen und nichts ändert sich) oder gehört zum Knoten mit dem kleinsten Schätzwert – der wird wie bei Dijkstra festgelegt. Jede Verbesserung legt den passenden Zettel nach.',term:'Ist Q leer, sind alle erreichbaren Knoten festgelegt, und alle d stimmen.',
 simple:{stay:'Für jeden Ort mit bekanntem Wert hängt ein aktueller Zettel an der Pinnwand. Ältere Zettel für denselben Ort zeigen größere Zahlen.',before:'Am Anfang hängt nur der Zettel für den Start mit 0.',keep:'Ein veralteter Zettel wird einfach weggeworfen. Ein aktueller Zettel legt den Ort fest – wie beim normalen Dijkstra.',end:'Wenn keine Zettel mehr hängen, stimmen alle Entfernungen.',ex:'B:10 hängt noch, als B mit B:8 schon festgelegt ist. Wird B:10 später abgenommen, ist 10 &gt; 8 – wegwerfen.'}}});

/* ======================================================= Min-Prioritätswarteschlange */
/**
 * Liest Operationen wie „INSERT 5, EXTRACT-MIN, DECREASE-KEY 3 1“.
 * @param {string} txt Eingabe @returns {Array<Array>} [op, Zahl?, Zahl?]
 */
function parsePQ(txt){const parts=String(txt).split(/[,;\n]+/).map(s=>s.trim()).filter(Boolean),out=[];
 if(!parts.length)throw new Err('Bitte mindestens eine Operation eingeben, z. B. INSERT 5.');if(parts.length>16)throw new Err('Höchstens 16 Operationen.');
 for(const p of parts){const m=p.toUpperCase().match(/^([A-Z-]+)((?:\s+-?\d+)*)$/);if(!m)throw new Err(`„${p}“ ist keine gültige Operation.`);
  const op=m[1]==='EXTRACT'||m[1]==='MIN'?'EXTRACT-MIN':m[1]==='DECREASE'?'DECREASE-KEY':m[1],nums=m[2].trim()?m[2].trim().split(/\s+/).map(Number):[];
  if(op==='INSERT'){if(nums.length!==1)throw new Err(`„${p}“: INSERT braucht genau eine Zahl, z. B. INSERT 5.`);if(nums[0]<0||nums[0]>99)throw new Err('Zahlen bitte zwischen 0 und 99.');out.push([op,nums[0]])}
  else if(op==='EXTRACT-MIN'){if(nums.length)throw new Err(`„${p}“: EXTRACT-MIN braucht keine Zahl.`);out.push([op])}
  else if(op==='DECREASE-KEY'){if(nums.length!==2)throw new Err(`„${p}“: DECREASE-KEY braucht Platz und neuen Wert, z. B. DECREASE-KEY 3 1.`);out.push([op,nums[0],nums[1]])}
  else throw new Err(`„${p}“ kennt dieser Algorithmus nicht. Erlaubt: INSERT x, EXTRACT-MIN, DECREASE-KEY i x.`)}
 if(out.filter(o=>o[0]==='INSERT').length>15)throw new Err('Höchstens 15 INSERT (sonst wird der Baum zu groß).');return out}
ALK.add({id:'minpq',ex:'Min-Prioritätswarteschlange (INSERT, EXTRACT-MIN, DECREASE-KEY)',cat:'ds',ico:'🎫',title:'Min-Prioritätswarteschlange',sub:'Das Kleinste steht immer vorn – INSERT, EXTRACT-MIN und DECREASE-KEY mit einem Min-Heap',tag:'O(log n) pro Operation',
in:[{id:'ops',lab:'Operationen (INSERT x, EXTRACT-MIN, DECREASE-KEY i x)',t:'ops',def:'INSERT 8, INSERT 5, INSERT 9, INSERT 3, INSERT 7, EXTRACT-MIN, DECREASE-KEY 3 1, EXTRACT-MIN',hint:'– i ist der Platz im Feld (0 = vorn)'}],
chk:i=>tryErr(()=>parsePQ(i.ops)),
sim(inp,R){const ops=parsePQ(inp.ops);R.label({ins:'INSERT',ext:'EXTRACT-MIN',dec:'DECREASE-KEY',cmp:'Vergleiche',swap:'Vertauschungen'});
 const Q=[];let hs=0;const sh=x=>x===INF?'∞':x;
 /** Baum und Feld des Min-Heaps; cls: Platz → hc/hw/hf/lk-sel. */
 const V=(cls,cap,act)=>[{k:'heap',lab:'Min-Heap als Baum (Zahl unter dem Knoten = Platz im Feld) – oben steht immer das Kleinste',a:Q.slice(0,hs).map(sh),hs,cls:cls||{},act,cap},A_(`Feld Q (Q.heap-size = ${hs})`,Q.slice(0,hs).map(sh),{cls:Object.fromEntries(Object.entries(cls||{}).map(([k,v])=>[k,{hc:'cmp',hw:'sw',hf:'ok','lk-sel':'sel'}[v]||v])),sep:[1,3,7,15]})];
 const sS=()=>hs?fmt(Q.slice(0,hs).map(sh)):'⟨ ⟩ leer';
 /** Lässt Platz i nach oben steigen, solange der Elternknoten größer ist (Schleife von HEAP-DECREASE-KEY). */
 const up=(i,grp)=>{while(i>0){const p=(i-1)>>1;R.inc('cmp');
   if(Q[p]>Q[i]){R.inc('swap');const a=Q[p],b=Q[i];[Q[p],Q[i]]=[Q[i],Q[p]];R.step(V({[p]:'hw',[i]:'hw'},`Platz ${i}: Elternknoten = ⌊(${i} − 1) / 2⌋ = <b>${p}</b>`,p),`Elternknoten (Platz ${p}) hat ${sh(a)} &gt; ${b}: Das Kleinere muss nach oben. <b>Tauschen</b> – die ${b} steigt auf Platz ${p}.`,{ln:R.L('exchange Q[i] with Q[PARENT(i)]'),ch:[p,i],s:sS(),grp,inv:`Die Heap-Regel (Eltern ≤ Kinder) gilt überall, außer evtl. zwischen Platz ${p} und seinem Elternknoten.`});i=p}
   else{R.step(V({[p]:'hc',[i]:'lk-sel'},`Platz ${i}: Elternknoten = ⌊(${i} − 1) / 2⌋ = <b>${p}</b>`,p),`Elternknoten (Platz ${p}) hat ${sh(Q[p])} ≤ ${Q[i]} – die Heap-Regel stimmt. Die ${Q[i]} bleibt auf Platz ${i}.`,{ln:R.L('while i > 0 and Q[PARENT(i)] > Q[i]'),ch:[],s:sS(),grp});return}}
  R.step(V({0:'hf'}),`Die ${Q[0]} ist ganz oben (Platz 0) – sie ist jetzt das Kleinste.`,{ln:R.L('while i > 0 and Q[PARENT(i)] > Q[i]'),ch:[0],s:sS(),grp})};
 /** Lässt Platz i nach unten sinken (MIN-HEAPIFY). */
 const down=(i,grp)=>{for(;;){const l=2*i+1,r=2*i+2;let m=i;if(l<hs){R.inc('cmp');if(Q[l]<Q[m])m=l}if(r<hs){R.inc('cmp');if(Q[r]<Q[m])m=r}
   const cap=l<hs?`<b>i = ${i}</b>: Kinder auf Platz ${l}${r<hs?` und ${r}`:''}`:`<b>i = ${i}</b>: keine Kinder`;
   if(m===i){R.step(V({[i]:'lk-sel',...(l<hs?{[l]:'hc'}:{}),...(r<hs?{[r]:'hc'}:{})},cap,i),l<hs?`${Q[i]} ist nicht größer als ${r<hs?'seine Kinder':'sein Kind'} (${[l,r].filter(x=>x<hs).map(x=>Q[x]).join(' und ')}). Die Heap-Regel stimmt – fertig.`:`Platz ${i} hat keine Kinder. Fertig.`,{ln:R.L('if smallest != i'),ch:[],s:sS(),grp});return}
   R.inc('swap');const a=Q[i];[Q[i],Q[m]]=[Q[m],Q[i]];R.step(V({[i]:'hw',[m]:'hw'},cap,i),`Das kleinere Kind ist ${Q[i]} (Platz ${m}), und es ist kleiner als ${a}. <b>Tauschen</b> – die ${a} sinkt auf Platz ${m}.`,{ln:R.L('exchange Q[i] with Q[smallest]'),ch:[i,m],s:sS(),grp});i=m}};
 R.start(V({}),'Eine leere Min-Prioritätswarteschlange. Sie wird als <b>Min-Heap</b> gespeichert: ein Feld, das man als Baum liest – jeder Elternknoten ist <b>kleiner oder gleich</b> seinen Kindern. Darum steht das Kleinste immer auf Platz 0.',{ln:R.L('Q.heap-size = 0'),s:sS()});
 for(const o of ops){
  if(o[0]==='INSERT'){R.inc('ins');const grp=`INSERT ${o[1]}`;Q[hs]=INF;hs++;
   R.step(V({[hs-1]:'lk-sel'}),`<b>INSERT(Q, ${o[1]})</b>: Hinten im Feld (Platz ${hs-1}) kommt ein neuer Platz dazu. Er bekommt erst einmal den Wert <b>∞</b> – dann wird er mit DECREASE-KEY auf ${o[1]} verkleinert.`,{ln:R.L('Q[Q.heap-size - 1] = ∞'),ch:[hs-1],s:sS(),grp});
   Q[hs-1]=o[1];R.step(V({[hs-1]:'hc'}),`DECREASE-KEY: Platz ${hs-1} bekommt den Wert <b>${o[1]}</b>. Jetzt muss er vielleicht nach oben.`,{ln:R.L('Q[i] = key'),ch:[hs-1],s:sS(),grp});
   if(hs>1)up(hs-1,grp);else R.step(V({0:'hf'}),`Die ${o[1]} ist das einzige Element – sie steht schon vorn.`,{ln:R.L('while i > 0 and Q[PARENT(i)] > Q[i]'),ch:[0],s:sS(),grp})}
  else if(o[0]==='EXTRACT-MIN'){R.inc('ext');const grp='EXTRACT-MIN';
   if(hs<1){R.step(V({}),'<b>EXTRACT-MIN(Q)</b>: Die Warteschlange ist leer – Fehler <b>„Heap ist leer“</b>. Das Programm bricht ab.',{ln:R.L('error "Heap ist leer"'),s:sS(),grp});R.final='Abbruch: Aus einer leeren Warteschlange kann man nichts herausnehmen.';return}
   const mn=Q[0];R.step(V({0:'hf',...(hs>1?{[hs-1]:'lk-sel'}:{})}),`<b>EXTRACT-MIN(Q)</b>: Das Kleinste steht vorn: <b>${mn}</b>. Es wird herausgenommen. Das letzte Element (${Q[hs-1]}) rückt auf Platz 0.`,{ln:R.L('min = Q[0]'),ch:[0],s:sS(),grp});
   Q[0]=Q[hs-1];hs--;
   if(hs>0){R.step(V({0:'lk-sel'}),`Jetzt steht ${Q[0]} vorn, ist aber vielleicht zu groß. Es sinkt nach unten (MIN-HEAPIFY). Herausgegeben wurde <b>${mn}</b>.`,{ln:R.L('MIN-HEAPIFY(Q, 0)'),ch:[0],s:sS(),grp});down(0,grp)}
   else R.step(V({}),`Herausgegeben: <b>${mn}</b>. Die Warteschlange ist jetzt leer.`,{ln:R.L('return min'),s:sS(),grp})}
  else{R.inc('dec');const[,i,k]=o,grp=`DECREASE-KEY ${i} ${k}`;
   if(i<0||i>=hs){R.step(V({}),`<b>DECREASE-KEY(Q, ${i}, ${k})</b>: Platz ${i} gibt es nicht (die Warteschlange hat nur die Plätze 0 bis ${hs-1}). Abbruch.`,{ln:R.L('if key > Q[i]'),s:sS(),grp});R.final=`Abbruch: Platz ${i} existiert nicht.`;return}
   if(k>Q[i]){R.step(V({[i]:'hw'}),`<b>DECREASE-KEY(Q, ${i}, ${k})</b>: Der neue Wert ${k} ist <b>größer</b> als der alte (${Q[i]}). Verkleinern heißt aber kleiner machen – Fehler, Abbruch.`,{ln:R.L('error "Der neue'),s:sS(),grp});R.final='Abbruch: DECREASE-KEY darf einen Wert nur verkleinern.';return}
   const old=Q[i];Q[i]=k;R.step(V({[i]:'hc'}),`<b>DECREASE-KEY(Q, ${i}, ${k})</b>: Platz ${i} wird von ${old} auf <b>${k}</b> verkleinert (so verbessert Dijkstra einen Schätzwert). Ein kleinerer Wert muss vielleicht nach <b>oben</b>.`,{ln:R.L('Q[i] = key'),ch:[i],s:sS(),grp});
   if(i>0)up(i,grp);else R.step(V({0:'hf'}),'Platz 0 ist schon ganz oben – fertig.',{ln:R.L('while i > 0 and Q[PARENT(i)] > Q[i]'),ch:[0],s:sS(),grp})}}
 R.final=`${R.c.ins}× INSERT, ${R.c.ext}× EXTRACT-MIN, ${R.c.dec}× DECREASE-KEY mit zusammen ${R.c.swap} Vertauschungen. Jede Operation läuft höchstens einen Weg von oben nach unten oder unten nach oben: O(log n). Am Ende: ${sS()}.`},
eli:{what:'Eine <b>Min-Prioritätswarteschlange</b> ist eine Warteschlange, bei der nicht der gewinnt, der zuerst kam, sondern der mit der <b>kleinsten Zahl</b>. Sie kann drei Dinge: <b>INSERT</b> (etwas hineinlegen), <b>EXTRACT-MIN</b> (das Kleinste herausnehmen) und <b>DECREASE-KEY</b> (die Zahl eines Eintrags verkleinern). Dijkstra, Prim und Huffman benutzen sie.',
 prob:'Dijkstra fragt immer wieder: „Welcher Ort ist am nächsten?“ und verbessert danach Entfernungen. Jedes Mal alles zu durchsuchen wäre langsam. Ein <b>Min-Heap</b> schafft beides in O(log n).',
 idea:'Stell dir eine Notaufnahme vor: Wer am dringendsten ist (kleinste Nummer), kommt zuerst dran. Wird es für jemanden dringender, rückt er nach vorn. Im Min-Heap steht das Kleinste oben; jeder Elternknoten ist kleiner oder gleich seinen Kindern. Wird ein Wert kleiner, steigt er nach oben, bis sein Elternknoten nicht mehr größer ist.</p><p><b>Beispiel</b>:<table class="lk-extab"><tr><th>Operation</th><th>Feld danach</th><th>Erläuterung</th></tr><tr><td>INSERT 8, 5, 9, 3, 7</td><td>⟨3, 5, 9, 8, 7⟩</td><td>Jede Zahl wird hinten angehängt und steigt nach oben, solange der Elternknoten größer ist.</td></tr><tr><td>EXTRACT-MIN</td><td>⟨5, 7, 9, 8⟩</td><td>Die 3 kommt heraus, die 7 rückt vorn hin und sinkt ab.</td></tr><tr><td>DECREASE-KEY 3 1</td><td>⟨1, 5, 9, 7⟩</td><td>Platz 3 (die 8) wird zur 1 und steigt bis ganz nach oben.</td></tr><tr><td>EXTRACT-MIN</td><td>⟨5, 7, 9⟩</td><td>Die 1 kommt heraus.</td></tr></table>',
 steps:['<b>INSERT(Q, x):</b> hinten einen neuen Platz mit ∞ anlegen und ihn mit DECREASE-KEY auf x verkleinern.','<b>DECREASE-KEY(Q, i, x):</b> den Wert auf Platz i durch das kleinere x ersetzen. Solange der Elternknoten (Platz ⌊(i − 1) / 2⌋) größer ist: tauschen und eine Ebene nach oben.','<b>EXTRACT-MIN(Q):</b> Das Kleinste steht auf Platz 0 – merken. Das letzte Element nach vorn holen, den Heap um eins verkürzen.','<b>MIN-HEAPIFY:</b> Das vordere Element sinkt ab: immer mit dem kleineren Kind tauschen, solange ein Kind kleiner ist.'],
 why:'Die Heap-Regel „Eltern ≤ Kinder“ sorgt dafür, dass oben das Kleinste steht. Jede Operation verletzt die Regel nur an <b>einer</b> Stelle; durch Tauschen wandert dieser Fehler nach oben oder unten, bis er verschwindet. Ein Heap mit n Elementen hat nur etwa lg n Ebenen – darum sind es höchstens so viele Tauschschritte.',
 elems:'Nur die Elemente auf <b>einem Weg</b> zwischen Wurzel und Blatt werden bewegt. Alle anderen bleiben, wo sie sind.',
 words:['<b>Min-Heap:</b> Feld, das als Baum gelesen wird; jeder Elternknoten ≤ seine Kinder.','<b>Schlüssel (key):</b> die Zahl, nach der sortiert wird (bei Dijkstra: d[v]).','<b>PARENT(i):</b> Platz des Elternknotens, ⌊(i − 1) / 2⌋.','<b>Kinder von i:</b> Plätze 2i + 1 und 2i + 2.']},
vars:[['Q','Das Feld des Min-Heaps.'],['Q.heap-size','Wie viele Plätze gerade zum Heap gehören.'],['key','Neuer (kleinerer) Wert bei INSERT und DECREASE-KEY.'],['i','Platz, der gerade nach oben steigt oder nach unten sinkt.'],['min','Das herausgenommene Kleinste.'],['l, r','Plätze des linken und rechten Kindes.'],['smallest','Platz mit dem kleinsten Wert unter i und seinen Kindern.']],
ds:{title:'Min-Prioritätswarteschlange',intro:'Die Folien 9A und 9B benutzen sie für Dijkstra, Prim und Huffman (Heap aus Vorlesung 6A, nur mit dem Minimum vorn).',ops:[['INSERT(Q, x)','Neues Element einfügen.','O(lg n)'],['EXTRACT-MIN(Q)','Kleinstes Element herausnehmen.','O(lg n)'],['DECREASE-KEY(Q, i, x)','Wert auf Platz i auf x verkleinern.','O(lg n)'],['MINIMUM(Q)','Kleinstes Element nur ansehen: Q[0].','Θ(1)']]},
time:{best:'O(1)',avg:'O(log n)',worst:'O(log n)',why:'<p><b>Wie kommt man darauf?</b> Ein Heap mit n Elementen ist ein fast vollständiger Binärbaum mit ⌊lg n⌋ + 1 Ebenen. Beim Steigen (INSERT, DECREASE-KEY) oder Sinken (EXTRACT-MIN) wird höchstens einmal pro Ebene getauscht: <b>O(lg n)</b>.</p><p>Im besten Fall steht das Element schon richtig: dann ist es ein einziger Vergleich, O(1).</p>'+FOLIE('9A')},
space:{big:'Θ(1)',why:'<p>Jede Operation arbeitet im Feld selbst und braucht nur ein paar Variablen: Θ(1). Das Feld mit n Elementen ist die Warteschlange: Θ(n).</p>'},
pro:['Alle drei Operationen in O(log n).','Das Kleinste ist sofort ablesbar (Platz 0).','Braucht kein zusätzliches Feld – alles passiert im Heap selbst.'],
con:['Man findet nur das Kleinste schnell – ein beliebiges Element zu suchen kostet O(n).','DECREASE-KEY braucht den <b>Platz</b> des Elements. Dafür muss man sich merken, wo jeder Knoten im Heap steht.','Die Java-Bibliothek hat kein DECREASE-KEY (siehe Karte „Dijkstra ohne DECREASE-KEY“).'],
inv:{loop:'while-Schleife in HEAP-DECREASE-KEY',formal:'Zu Beginn jedes Durchlaufs gilt: Das Feld Q[0 … heap-size − 1] erfüllt die Min-Heap-Eigenschaft, mit höchstens einer Ausnahme: Q[i] kann kleiner sein als Q[PARENT(i)]. (Cormen 6.5, für Min-Heaps)',
 init:'Vor dem ersten Durchlauf war Q ein Min-Heap; nur Q[i] wurde verkleinert. Kleiner werden kann nur die Regel zum Elternknoten verletzen ✔.',keep:'Ist der Elternknoten größer, wird getauscht. Danach stimmt es zwischen i und dem alten Elternknoten; die mögliche Ausnahme wandert eine Ebene nach oben.',term:'Die Schleife endet, wenn i = 0 ist oder der Elternknoten nicht größer ist. Dann gibt es keine Ausnahme mehr: Q ist ein Min-Heap.',
 simple:{stay:'Überall ist der Elternknoten kleiner oder gleich seinen Kindern – nur an der Stelle, die gerade steigt, vielleicht nicht.',before:'Vorher war alles in Ordnung. Wir haben nur eine Zahl kleiner gemacht – das kann höchstens nach oben hin stören.',keep:'Ist der Elternknoten größer, tauschen wir. Die Störung rutscht eine Ebene nach oben.',end:'Oben angekommen oder Elternknoten kleiner: Alles ist wieder in Ordnung.',ex:'DECREASE-KEY 3 1: Die 1 auf Platz 3 tauscht mit der 7 (Platz 1), dann mit der 5 (Platz 0). Jetzt ist sie vorn.'}}});

/* ======================================================= Union-Find */
/**
 * Liest Operationen wie „UNION E F, FIND F“ (FIND = FIND-SET).
 * @param {string} txt Eingabe @param {number} n Anzahl der Knoten @returns {Array<Array>} [op, Knoten, Knoten?]
 */
function parseUF(txt,n){const parts=String(txt).split(/[,;\n]+/).map(s=>s.trim()).filter(Boolean),out=[];
 if(!parts.length)throw new Err('Bitte mindestens eine Operation eingeben, z. B. UNION A B.');if(parts.length>16)throw new Err('Höchstens 16 Operationen.');
 for(const p of parts){const m=p.toUpperCase().match(/^([A-Z-]+)\s+(\w)(?:\s+(\w))?$/);if(!m)throw new Err(`„${p}“ ist keine gültige Operation. Beispiele: UNION A B, FIND C.`);
  const op=m[1]==='FIND-SET'?'FIND':m[1];
  if(op==='UNION'){if(!m[3])throw new Err(`„${p}“: UNION braucht zwei Knoten, z. B. UNION A B.`);out.push([op,node(m[2],n,p),node(m[3],n,p)])}
  else if(op==='FIND'){if(m[3])throw new Err(`„${p}“: FIND braucht genau einen Knoten, z. B. FIND C.`);out.push([op,node(m[2],n,p)])}
  else throw new Err(`„${p}“ kennt dieser Algorithmus nicht. Erlaubt: UNION X Y und FIND X (= FIND-SET).`)}return out}
ALK.add({id:'unionfind',ex:'Union-Find (MAKE-SET, FIND-SET, UNION)',cat:'ds',ico:'🧷',title:'Union-Find (disjunkte Mengen)',sub:'Wer gehört zu welcher Gruppe? MAKE-SET, FIND-SET und UNION – der Helfer von Kruskal',tag:'O(n) pro FIND-SET',
in:[{id:'n',lab:'Anzahl der Knoten (A bis …, 2 bis 8)',t:'int',def:6,lo:2,hi:8},{id:'ops',lab:'Operationen (UNION X Y, FIND X)',t:'ops',def:'UNION E F, UNION C E, UNION D E, UNION A B, FIND F, UNION B C, FIND F, UNION A D'}],
chk:i=>tryErr(()=>parseUF(i.ops,i.n)),
sim(inp,R){const n=inp.n,ops=parseUF(inp.ops,n);R.label({mk:'MAKE-SET',find:'FIND-SET',uni:'UNION',hop:'Schritte nach oben',same:'schon verbunden'});
 const p=new Array(n).fill(null);
 const root=v=>{const path=[v];while(p[v]!==v){v=p[v];path.push(v)}return path};
 /** Graph: Pfeil von jedem Knoten zu seinem Elternknoten; gleiche Farbe = gleiche Menge. */
 const V=(cur,hlE,hlN)=>{const ed=[],cnt={};p.forEach((x,v)=>{if(x!==null&&x!==v)ed.push([v,x])});
  const rt=p.map((x,v)=>x===null?null:root(v).pop());rt.forEach(r=>{if(r!==null)cnt[r]=(cnt[r]||0)+1});const ids=[...new Set(rt.filter(r=>r!==null&&cnt[r]>1))];
  const col=rt.map((r,v)=>hlN&&hlN.includes(v)?'o':r===null?'w':cnt[r]>1?'k'+(ids.indexOf(r)%6):'w');const ec={};ed.forEach((e,k)=>{if(hlE&&hlE.some(h=>h[0]===e[0]&&h[1]===e[1]))ec[k]='hc'});
  const sets={};rt.forEach((r,v)=>{if(r!==null)(sets[r]=sets[r]||[]).push(nm(v))});
  return[G(n,ed,true,{col,cur,ecls:ec,pos:null,note:'Pfeil = „mein Elternknoten ist …“ · Gleiche Farbe = gleiche Menge · Ohne Pfeil nach außen = Wurzel (Vertreter der Menge) · Gelb = gerade besucht'}),
   {k:'table',lab:'Feld p (Elternknoten); p[v] = v heißt: v ist die Wurzel',head:NM.slice(0,n).split(''),side:['p'],rows:[p.map(x=>x===null?'?':nm(x))],cls:cur>=0?{['0:'+cur]:'sw'}:{}},
   Vars([['Mengen',Object.keys(sets).length?Object.entries(sets).map(([r,m])=>'{'+m.join(', ')+'}').join(' '):'–']],'Aktuelle Mengen')]};
 const sS=()=>'p = '+p.map((x,v)=>nm(v)+'→'+(x===null?'?':nm(x))).join(' ');
 R.start(V(-1),`${n} Knoten. Noch gehört keiner zu einer Menge. Zuerst bekommt jeder Knoten mit <b>MAKE-SET</b> seine eigene Menge.`,{ln:R.L('p = []'),s:sS()});
 for(let v=0;v<n;v++){p[v]=v;R.inc('mk');R.step(V(v),`MAKE-SET(${nm(v)}): <code>p[${nm(v)}] = ${nm(v)}</code> – ${nm(v)} ist allein und sein eigener Chef (Wurzel).`,{ln:R.L('p[v] = v'),s:sS(),ch:[],grp:'Jeder Knoten eine eigene Menge'})}
 const pathTxt=pa=>pa.map(nm).join(' → ');const pE=pa=>pa.slice(0,-1).map((x,i)=>[x,pa[i+1]]);
 for(const o of ops){
  if(o[0]==='FIND'){R.inc('find');const pa=root(o[1]);R.inc('hop',pa.length-1);
   R.step(V(pa[pa.length-1],pE(pa),pa),`FIND-SET(${nm(o[1])}): Wir folgen den Pfeilen nach oben, bis wir bei einem Knoten sind, der auf sich selbst zeigt: ${pathTxt(pa)}. Die Wurzel <b>${nm(pa[pa.length-1])}</b> ist der Vertreter der Menge von ${nm(o[1])}.`,{ln:R.L('while p[v] != v'),s:sS(),ch:[],grp:`FIND-SET(${nm(o[1])})`})}
  else{R.inc('uni');const[,u,v]=o,pu=root(u),pv=root(v),a=pu[pu.length-1],b=pv[pv.length-1];R.inc('hop',pu.length+pv.length-2);const grp=`UNION(${nm(u)}, ${nm(v)})`;
   R.step(V(-1,pE(pu).concat(pE(pv)),pu.concat(pv)),`UNION(${nm(u)}, ${nm(v)}): Erst die beiden Wurzeln suchen. FIND-SET(${nm(u)}): ${pathTxt(pu)} → <b>${nm(a)}</b>. FIND-SET(${nm(v)}): ${pathTxt(pv)} → <b>${nm(b)}</b>.`,{ln:R.L('b = FIND-SET(p, v)'),s:sS(),ch:[],grp});
   if(a===b){R.inc('same');R.step(V(a),`Beide Wurzeln sind <b>${nm(a)}</b>: ${nm(u)} und ${nm(v)} sind schon in derselben Menge. Nichts zu tun. (Bei Kruskal hieße das: Die Kante ${nm(u)}${nm(v)} würde einen <b>Kreis</b> schließen.)`,{ln:R.L('if a != b'),s:sS(),ch:[],grp})}
   else{p[b]=a;R.step(V(b,[[b,a]]),`Verschiedene Wurzeln. Wir hängen die Wurzel ${nm(b)} unter die Wurzel ${nm(a)}: <code>p[${nm(b)}] = ${nm(a)}</code>. Jetzt ist alles, was zu ${nm(b)} gehörte, auch in der Menge von ${nm(a)}.`,{ln:R.L('p[b] = a'),s:sS(),ch:[],grp,inv:'Jede Menge ist ein Baum, dessen Wurzel auf sich selbst zeigt ✔'})}}}
 const nS=new Set(p.map((x,v)=>root(v).pop())).size;
 R.final=`${R.c.uni}× UNION, ${R.c.find}× FIND-SET; dabei ${R.c.hop} Schritte entlang der Pfeile. Am Ende gibt es ${nS} Menge(n). FIND-SET braucht so viele Schritte, wie der Baum hoch ist – im schlimmsten Fall O(n).`},
eli:{what:'<b>Union-Find</b> verwaltet Gruppen (Mengen), die sich nicht überschneiden. Es kann drei Dinge: <b>MAKE-SET</b> (eine neue Gruppe mit einem Element anlegen), <b>FIND-SET</b> (herausfinden, zu welcher Gruppe ein Element gehört) und <b>UNION</b> (zwei Gruppen zu einer verschmelzen). Kruskal benutzt es, um zu prüfen, ob eine Kante einen Kreis schließen würde.',
 prob:'Kruskal fragt bei jeder Kante: „Sind diese beiden Orte schon verbunden?“ Jedes Mal den ganzen Graphen abzusuchen wäre viel zu langsam. Union-Find beantwortet die Frage, indem es nur die Gruppen vergleicht.',
 idea:'Stell dir Vereine vor. Jeder Verein hat einen <b>Chef</b>. Jedes Mitglied kennt nur seine direkte Ansprechperson, und die kennt wieder ihre – bis man beim Chef ankommt (der zeigt auf sich selbst). Zwei Leute sind im selben Verein, wenn sie beim <b>selben Chef</b> ankommen. Wollen zwei Vereine fusionieren, wird einfach der eine Chef dem anderen Chef unterstellt.</p><p><b>Beispiel</b> (Kanten von Kruskal, Vorlesung 9B):<table class="lk-extab"><tr><th>Operation</th><th>Wurzeln</th><th>Mengen danach</th></tr><tr><td>UNION E F</td><td>E, F</td><td>{E, F}</td></tr><tr><td>UNION C E</td><td>C, E</td><td>{C, E, F}</td></tr><tr><td>UNION D E</td><td>D, C</td><td>{C, D, E, F}</td></tr><tr><td>UNION A B</td><td>A, B</td><td>{A, B} {C, D, E, F}</td></tr><tr><td>UNION B C</td><td>A, D</td><td>{A, B, C, D, E, F}</td></tr><tr><td>UNION A D</td><td>A, A</td><td>schon verbunden → nichts (bei Kruskal: Kreis!)</td></tr></table>',
 steps:['<b>MAKE-SET(v):</b> <code>p[v] = v</code> – v ist allein und seine eigene Wurzel.','<b>FIND-SET(v):</b> Solange <code>p[v] ≠ v</code>: gehe zu <code>v = p[v]</code>. Die erreichte Wurzel ist der Vertreter der Menge.','<b>UNION(u, v):</b> Suche die Wurzeln a = FIND-SET(u) und b = FIND-SET(v). Sind sie verschieden, hänge b unter a: <code>p[b] = a</code>.','<b>Gleiche Menge?</b> u und v sind verbunden, wenn FIND-SET(u) = FIND-SET(v).'],
 why:'Jede Menge ist ein Baum, und jeder Baum hat genau <b>eine</b> Wurzel. Wer den Pfeilen folgt, landet immer bei derselben Wurzel – egal, wo er im Baum anfängt. UNION hängt nur eine Wurzel unter eine andere: Danach führen alle Wege der beiden Bäume zur selben Wurzel.',
 elems:'Die Elemente selbst bleiben gleich, nur die Pfeile p ändern sich. Mengen werden nur <b>größer</b> (verschmolzen), nie wieder getrennt.',
 words:['<b>disjunkte Mengen:</b> Gruppen ohne gemeinsame Elemente.','<b>Vertreter (Wurzel):</b> das Element, das für die ganze Menge steht (p[v] = v).','<b>p[v]:</b> Elternknoten von v im Mengen-Baum.','<b>Pfadkompression / Union by Rank:</b> Verbesserungen, mit denen die Bäume flach bleiben (nur als Ausblick).']},
vars:[['p','Feld der Elternknoten: p[v] = Elternknoten von v; p[v] = v heißt, v ist Wurzel.'],['n','Anzahl der Knoten.'],['v','Knoten, dessen Menge gesucht wird.'],['u, v','Die beiden Knoten bei UNION.'],['a, b','Ihre Wurzeln (Vertreter).']],
ds:{title:'Union-Find (Wald aus Mengen-Bäumen)',intro:'Die Folie zu Kruskal (Vorlesung 9B) nennt MAKE-SET, FIND-SET und UNION „nur als Hinweis“. Diese Karte zeigt die einfache Baum-Fassung ohne Verbesserungen.',ops:[['MAKE-SET(v)','Neue Menge {v}.','Θ(1)'],['FIND-SET(v)','Wurzel der Menge von v.','O(h), h = Höhe des Baums ≤ n'],['UNION(u, v)','Zwei Mengen verschmelzen.','O(h) (zwei FIND-SET)']]},
time:{best:'Θ(1)',avg:'O(n)',worst:'O(n)',why:'<p><b>Wie kommt man darauf?</b> MAKE-SET ist eine Zuweisung: Θ(1). FIND-SET folgt den Pfeilen bis zur Wurzel – so viele Schritte, wie der Baum hoch ist. Im schlimmsten Fall ist der Baum eine lange Kette: <b>O(n)</b>. UNION macht zwei FIND-SET und eine Zuweisung: ebenfalls O(n).</p><p>Mit zwei Verbesserungen (immer den kleineren Baum unter den größeren hängen, und beim Suchen alle Pfeile direkt auf die Wurzel umbiegen) wird es fast Θ(1) – das ist aber kein Vorlesungsstoff.</p>'+FOLIE('9B')},
space:{big:'Θ(n)',why:'<p>Das Feld p hat einen Eintrag pro Element: Θ(n). FIND-SET und UNION brauchen nur ein paar Variablen.</p>'},
pro:['Sehr einfach: ein einziges Feld p.','Beantwortet „Sind u und v verbunden?“ ohne den Graphen abzusuchen.','Macht Kruskal schnell.'],
con:['Ohne Verbesserungen können die Bäume lang werden (FIND-SET O(n)).','Mengen können nur verschmolzen, nicht wieder getrennt werden.'],
inv:{loop:'while-Schleife in FIND-SET',formal:'Zu Beginn jedes Durchlaufs liegt v im selben Mengen-Baum wie der Startknoten, und die Wurzel dieses Baums ist von v aus über die Pfeile p erreichbar. (eigene Formulierung)',
 init:'Am Anfang ist v der Startknoten selbst ✔.',keep:'v = p[v] geht einen Pfeil nach oben – im selben Baum, und die Wurzel ist weiter erreichbar.',term:'Die Schleife endet bei p[v] = v: Das ist die Wurzel, also der Vertreter der Menge.',
 simple:{stay:'Wir sind immer noch im selben Verein und kommen über die Pfeile zum Chef.',before:'Am Anfang stehen wir beim Mitglied selbst.',keep:'Wir gehen zur Ansprechperson – die ist im selben Verein.',end:'Wer auf sich selbst zeigt, ist der Chef.',ex:'FIND-SET(F): F → E → C → D. D zeigt auf sich selbst, also ist D der Vertreter.'}}});
})();
