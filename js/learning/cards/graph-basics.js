/* ===== Algorithmus-Lernkarten: Graphen-Grundlagen und Tiefensuche =====
   „Ungerichteter Graph“ (Grad, Gradsumme = 2·|E|, Zyklus, zusammenhängend, Zusammenhangskomponenten) und
   „Tiefensuche (DFS)“ mit Entdeckungs-/Abschlusszeiten d/f, Aufrufstapel und Kantenarten.
   Die Breitensuche hat ihre eigene Karte (data-structures.js, id 'bfs').
   Knoten heißen wie in den Testaten 0, 1, 2 …; Kanten werden als „0-2“ (ungerichtet) oder „0>2“ (gerichtet) eingegeben.
   Gemeinsame Hilfen stehen in ALK.GU, damit spätere Karten sie wiederverwenden können. */
(function(){'use strict';
const ALK=window.ALK,Err=ALK.Err,X=ALK.X;
/** Fehlertext einer Prüffunktion holen, ohne dass die Karte abstürzt. @param {Function} f wirft Err @returns {string|null} */
const tryErr=f=>{try{f()}catch(e){return e instanceof Err?e.m:String(e)}return null};

/**
 * Liest Kanten wie „0-2, 0-4“ (ungerichtet) oder „0>1, 1>2“ (gerichtet). Beides gemischt ist nicht erlaubt,
 * weil sonst unklar wäre, ob der Graph Pfeile hat.
 * @param {string} txt Eingabe
 * @param {number} n Anzahl der Knoten (0 bis n−1)
 * @param {boolean} [allowDir] gerichtete Kanten erlaubt?
 * @returns {{E:number[][],dir:boolean}} Kantenliste und ob der Graph gerichtet ist
 */
function parseG(txt,n,allowDir){const parts=String(txt).split(/[,;\n]+/).map(s=>s.trim()).filter(Boolean),E=[];let und=0,dir=0;
 if(parts.length>20)throw new Err('Höchstens 20 Kanten (sonst wird die Zeichnung zu voll).');
 for(const p of parts){const m=p.match(/^\{?\s*(\d+)\s*(-|–|,|>|->|→)\s*(\d+)\s*\}?$/);
  if(!m)throw new Err(`„${p}“ ist keine Kante. Schreibe sie so: 0-2${allowDir?' (ungerichtet) oder 0>2 (gerichtet)':''}.`);
  const a=+m[1],b=+m[3],d=/>|→/.test(m[2]);if(d)dir++;else und++;
  if(d&&!allowDir)throw new Err(`„${p}“: Diese Karte arbeitet mit ungerichteten Graphen. Schreibe die Kante als ${a}-${b}.`);
  if(a>=n||b>=n)throw new Err(`Kante ${p}: Knoten gibt es nur von 0 bis ${n-1}.`);
  if(a===b)throw new Err(`Kante ${p}: Eine Schlinge (Kante von einem Knoten zu sich selbst) ist hier nicht erlaubt.`);
  if(d){if(!E.some(e=>e[0]===a&&e[1]===b))E.push([a,b])}
  else if(!E.some(e=>(e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a)))E.push([Math.min(a,b),Math.max(a,b)])}
 if(und&&dir)throw new Err('Bitte nicht mischen: entweder alle Kanten ungerichtet (0-1) oder alle gerichtet (0>1).');
 return{E,dir:dir>0}}
/**
 * Adjazenzliste mit aufsteigend sortierten Nachbarn (so arbeiten die Testat-Aufgaben: „Nachbarn aufsteigend“).
 * @param {number} n Knotenzahl @param {number[][]} E Kanten @param {boolean} dir gerichtet?
 * @returns {number[][]} adj[u] = Nachbarn (bzw. Nachfolger) von u
 */
function adjOf(n,E,dir){const adj=Array.from({length:n},()=>[]);E.forEach(([a,b])=>{adj[a].push(b);if(!dir)adj[b].push(a)});adj.forEach(l=>l.sort((x,y)=>x-y));return adj}
/** Index der Kante zwischen a und b in E (ungerichtet in beiden Richtungen). @returns {number} */
const eIdx=(E,dir,a,b)=>E.findIndex(e=>(e[0]===a&&e[1]===b)||(!dir&&e[0]===b&&e[1]===a));
/** Kantenliste für die Anzeige, z. B. „{0,2}, {0,4}“ oder „(0,1), (1,2)“. @returns {string} */
const eTxt=(E,dir)=>E.map(e=>dir?`(${e[0]},${e[1]})`:`{${e[0]},${e[1]}}`).join(', ')||'keine';
ALK.GU={parseG,adjOf,eIdx,eTxt};

/* Graph aus dem Moodle-Testat Woche 3, Frage 7 – mit den Plätzen der Zeichnung aus dem Testat */
const EXAM_E='0-2, 0-4, 2-4, 3-4, 4-5, 4-6';
const EXAM_POS=[[.5,0],[.86,.12],[.86,.5],[.78,1],[.42,1],[0,.5],[.2,.1]];

/* ======================================================= Wissen kompakt zum ungerichteten Graphen (Abschnitt 1a) */
const Q=a=>`<div class="lk-tpq">${a.map(x=>`<div><h5>${x[0]}</h5>${x[1]}</div>`).join('')}</div>`;
const EXB=(h,b)=>`<div class="lk-tpex"><b>${h}</b><br>${b}</div>`;
/**
 * Zeichnet den Testat-Graphen mit den Lernkarten-Ansichten (nur am Bildschirm; im PDF steht die Kantenliste).
 * @returns {string} HTML
 */
const examSvg=()=>ALK.views&&ALK.views.graph?ALK.views.graph({k:'graph',n:7,edges:parseG(EXAM_E,7).E,pos:EXAM_POS,col:['w','w','w','w','w','w','w']}):'';
const WISSEN=pic=>`
<h4>Die wichtigsten Begriffe</h4>
${Q([['Knoten und Kanten','Ein Graph G = (V, E) besteht aus <b>Knoten</b> V (Punkte) und <b>Kanten</b> E (Linien). Ungerichtet schreibt man eine Kante als Menge {u, v}: Sie gilt in beide Richtungen.'],
 ['Grad','Der <b>Grad</b> eines Knotens ist die Zahl der Kanten, die an ihm hängen. Ein Knoten mit Grad 0 heißt <b>isoliert</b>.'],
 ['Gradsumme (Handschlag-Lemma)','<b>Summe aller Grade = 2 · |E|</b>. Jede Kante hat zwei Enden und wird darum bei zwei Knoten gezählt. Deshalb ist die Gradsumme immer gerade.'],
 ['Weg und Zyklus','Ein <b>Weg</b> ist eine Folge von Knoten, die nacheinander durch Kanten verbunden sind. Ein <b>Zyklus</b> (Kreis) ist ein Weg mit mindestens 3 verschiedenen Knoten, der zum Start zurückkehrt, ohne eine Kante doppelt zu benutzen.'],
 ['Zusammenhängend','Ein Graph ist <b>zusammenhängend</b>, wenn es zwischen <b>je zwei</b> Knoten einen Weg gibt. Schon ein einziger isolierter Knoten (bei mehr als einem Knoten) macht ihn unzusammenhängend.'],
 ['Zusammenhangskomponente','Eine <b>Komponente</b> ist ein größtes zusammenhängendes Stück. Jeder Knoten gehört zu genau einer Komponente – auch ein isolierter Knoten ist eine eigene Komponente.']])}
<h4>Formeln zum Prüfen</h4>
${Q([['Kanten aus der Gradsumme','|E| = (Summe der Grade) / 2. Beispiel: Grade 2, 0, 2, 1, 5, 1, 1 → Summe 12 → 6 Kanten.'],
 ['Wald-Regel für Zyklen','Ein Graph <b>ohne</b> Zyklus (ein Wald) mit n Knoten und c Komponenten hat genau <b>n − c</b> Kanten. Hat er <b>mehr</b> Kanten, muss es einen Zyklus geben.'],
 ['Baum','Ein Baum ist zusammenhängend und ohne Zyklus: c = 1, also genau <b>n − 1</b> Kanten.'],
 ['Höchstens so viele Kanten','Ungerichtet ohne doppelte Kanten und Schlingen: höchstens n · (n − 1) / 2 Kanten (jeder mit jedem).']])}
<h4>Typische Testat-Frage (Moodle-Testat Woche 3, Frage 7)</h4>
<p>Ein ungerichteter Graph hat die Knoten 0, …, 6 und die Kanten {0,2}, {0,4}, {2,4}, {3,4}, {4,5}, {4,6}. Welche Aussagen sind richtig?</p>
${pic?`<div class="lk-graph">${pic}</div>`:''}
<table class="lk-extab"><tr><th>Aussage</th><th>richtig?</th><th>Warum?</th></tr>
<tr><td>a. Der Graph enthält einen Zyklus.</td><td><b>ja</b></td><td>0 – 2 – 4 – 0 ist ein Kreis (drei Knoten, zurück zum Start). Auch die Wald-Regel zeigt es: 6 Kanten &gt; n − c = 7 − 2 = 5.</td></tr>
<tr><td>b. Die Summe der Grade ist 12.</td><td><b>ja</b></td><td>Grade: 0 → 2, 1 → 0, 2 → 2, 3 → 1, 4 → 5, 5 → 1, 6 → 1. Summe 12 = 2 · 6 Kanten.</td></tr>
<tr><td>c. Die Summe der Grade ist 6.</td><td>nein</td><td>6 ist die Zahl der <b>Kanten</b>. Die Gradsumme zählt jede Kante doppelt.</td></tr>
<tr><td>d. Der Graph ist zusammenhängend.</td><td>nein</td><td>Knoten 1 hat keine Kante (Grad 0) – von 1 kommt man nirgendwohin.</td></tr>
<tr><td>e. Der Graph hat genau 3 Zusammenhangskomponenten.</td><td>nein</td><td>Es sind genau <b>2</b>: {0, 2, 3, 4, 5, 6} und {1}.</td></tr></table>
${EXB('Merkhilfe','Erst die <b>Grade</b> in eine Tabelle schreiben (Summe = 2 · |E| als Probe). Dann von einem Knoten aus alles <b>einfärben</b>, was man erreicht – jede neue Farbe ist eine neue Komponente. Zum Schluss <b>Kanten zählen</b>: mehr als n − c bedeutet Zyklus.')}`;

/* ======================================================= Ungerichteter Graph */
ALK.add({id:'ugraph',ex:'Ungerichteter Graph: Grad, Komponenten, Zyklus',cat:'graph',ico:'🔗',title:'Ungerichteter Graph',sub:'Grad, Gradsumme = 2·|E|, Zyklus, zusammenhängend und Zusammenhangskomponenten',tag:'Θ(V + E)',
in:[{id:'n',lab:'Anzahl der Knoten (0 bis n−1, 2 bis 8)',t:'int',def:7,lo:2,hi:8},{id:'e',lab:'Kanten (ungerichtet, z. B. 0-2, 0-4)',t:'ops',def:EXAM_E,hint:'– Beispiel aus dem Testat'}],
chk:i=>tryErr(()=>parseG(i.e,i.n)),
sim(inp,R){const n=inp.n,{E}=parseG(inp.e,n),adj=adjOf(n,E,false),m=E.length;
 R.label({deg:'Grade gezählt',mark:'Knoten markiert',chk:'Nachbarn geprüft',comp:'Komponenten'});
 const pos=inp.e.replace(/\s/g,'')===EXAM_E.replace(/\s/g,'')&&n===7?EXAM_POS:undefined;
 const grad=new Array(n).fill(null),komp=new Array(n).fill(0),par=new Array(n).fill(-1),tree={},close=[];let sum=0,c=0;
 /* Ansicht: Graph (Farbe = Komponente) und Tabelle mit Grad und Komponente je Knoten */
 const V=(cur,ec,col,note)=>[{k:'graph',n,edges:E,pos,cur,col:col||komp.map(k=>k?'k'+((k-1)%6):'w'),d:komp.map(k=>k?String(k):null),dl:'K',ecls:ec||{},
   note:note||'Gleiche Farbe = gleiche Komponente (K = Nummer der Komponente) · Grüne Kante = darüber entdeckt · Rote Kante = schließt einen Zyklus'},
  {k:'table',lab:'Grad und Komponente je Knoten',head:Array.from({length:n},(_,i)=>String(i)),side:['Grad','Komponente'],rows:[grad.map(g=>g===null?'?':g),komp.map(k=>k||'–')],cls:cur>=0?{['0:'+cur]:'hc',['1:'+cur]:'hc'}:{}}];
 const base=()=>{const o={};Object.keys(tree).forEach(k=>o[k]='hf');close.forEach(k=>o[k]='hw');return o};
 const sS=()=>`Gradsumme = ${sum} · Komponenten = ${c}`;
 R.start(V(-1),`Der Graph hat n = ${n} Knoten und |E| = ${m} Kanten: ${eTxt(E,false)}. Wir finden heraus: die <b>Grade</b>, die <b>Gradsumme</b>, die <b>Zusammenhangskomponenten</b> und ob es einen <b>Zyklus</b> gibt.`,{ln:0,s:'Grade = ?'});
 /* Teil 1: Grade zählen */
 for(let u=0;u<n;u++){grad[u]=adj[u].length;sum+=grad[u];R.inc('deg');const ec={};adj[u].forEach(v=>ec[eIdx(E,false,u,v)]='hc');
  R.step(V(u,ec,grad.map((g,i)=>i===u?'o':g===null?'w':'g')),`Knoten <b>${u}</b>: An ihm hängen ${grad[u]?`die Kanten zu ${adj[u].join(', ')}`:'<b>keine</b> Kanten – er ist <b>isoliert</b>'}. Also <code>grad[${u}] = ${grad[u]}</code>. Bisherige Summe: ${sum}.`,
   {ln:R.L('grad[u] = length(G[u])'),s:sS(),grp:'Grade zählen',inv:`Die Summe enthält die Grade der Knoten 0 bis ${u} ✔`})}
 R.step(V(-1,{},grad.map(()=>'g')),`Gradsumme = ${grad.join(' + ')} = <b>${sum}</b>. Jede Kante hat zwei Enden und wurde darum <b>zweimal</b> gezählt: ${sum} = 2 · ${m}. Das ist das <b>Handschlag-Lemma</b>: Summe der Grade = 2 · |E|.`,{ln:R.L('m = summe / 2'),s:sS(),grp:'Gradsumme prüfen'});
 /* Teil 2: Komponenten durch Markieren (wie eine Tiefensuche) */
 for(let s=0;s<n;s++){if(komp[s])continue;c++;R.inc('comp');
  const visit=(u,p)=>{komp[u]=c;par[u]=p;R.inc('mark');
   if(p>=0)tree[eIdx(E,false,p,u)]=1;
   R.step(V(u,Object.assign(base(),p>=0?{[eIdx(E,false,p,u)]:'hf'}:{})),p<0?`Knoten <b>${u}</b> ist noch nicht markiert: Er beginnt die <b>neue Komponente ${c}</b>. Von hier aus markieren wir alles, was man über Kanten erreicht.`:`Über die Kante {${p},${u}} erreichen wir <b>${u}</b>: Er gehört auch zu Komponente ${c}.`,
    {ln:R.L('komp[u] = c'),s:sS(),grp:`Komponente ${c} ab Knoten ${s} einfärben`});
   for(const v of adj[u]){R.inc('chk');
    if(!komp[v])visit(v,u);
    else if(v!==p){const k=eIdx(E,false,u,v);if(!close.includes(k)){close.push(k);
     R.step(V(u,Object.assign(base(),{[k]:'hw'})),`Kante {${u},${v}}: Knoten ${v} ist <b>schon markiert</b>, aber er ist nicht der Knoten, von dem wir gerade kommen. Es gibt also zwei verschiedene Wege zwischen ${u} und ${v} – die Kante <b>schließt einen Zyklus</b> (rot).`,{ln:R.L('if komp[v] == 0'),s:sS(),grp:`Komponente ${c} ab Knoten ${s} einfärben`})}}}};
  visit(s,-1);
  const mem=komp.map((k,i)=>k===c?i:null).filter(x=>x!==null);
  R.step(V(-1,base()),`Von ${s} aus erreicht man nichts Neues mehr. <b>Komponente ${c}</b> = {${mem.join(', ')}}${mem.length===1?' – ein isolierter Knoten ist eine eigene Komponente':''}.`,{ln:R.L('MARKIERE(G, u, c, komp)'),s:sS(),grp:`Komponente ${c} ab Knoten ${s} einfärben`,inv:`Alle Knoten bis ${s} sind markiert, und jede Nummer 1 bis ${c} ist genau eine Komponente ✔`})}
 /* Teil 3: Ergebnis – zusammenhängend? Zyklus? */
 R.step(V(-1,base()),c===1?`Es gibt nur <b>eine</b> Komponente: Der Graph ist <b>zusammenhängend</b>.`:`Es gibt <b>${c} Komponenten</b>: Der Graph ist <b>nicht zusammenhängend</b> (nicht jeder Knoten ist von jedem aus erreichbar).`,{ln:R.L('if c == 1'),s:sS(),grp:'Ergebnis'});
 let cyc=null;
 if(close.length){const [a,b]=E[close[0]],up=x=>{const L=[];for(;x>=0;x=par[x])L.push(x);return L},A=up(a),B=up(b),lca=A.find(x=>B.includes(x));
  cyc=A.slice(0,A.indexOf(lca)+1).concat(B.slice(0,B.indexOf(lca)).reverse());}
 const cycE={};if(cyc)for(let i=0;i<cyc.length;i++)cycE[eIdx(E,false,cyc[i],cyc[(i+1)%cyc.length])]='hw';
 const cycTxt=cyc?cyc.concat(cyc[0]).join(' – '):'';
 R.step(V(-1,cyc?Object.assign(base(),cycE):base(),cyc?komp.map((k,i)=>cyc.includes(i)?'o':k?'k'+((k-1)%6):'w'):undefined),
  m>n-c?`Zyklus? Ohne Zyklus (ein <b>Wald</b>) hätte der Graph genau n − c = ${n} − ${c} = ${n-c} Kanten. Er hat aber ${m} &gt; ${n-c} Kanten – also gibt es einen <b>Zyklus</b>, z. B. <b>${cycTxt}</b>.`
   :`Zyklus? Ein Wald mit n = ${n} Knoten und c = ${c} Komponenten hat genau n − c = ${n-c} Kanten. Der Graph hat ${m} Kanten – also <b>keinen Zyklus</b>${c===1?': Er ist sogar ein <b>Baum</b>':''}.`,
  {ln:R.L('if m > n - c'),s:sS(),grp:'Ergebnis'});
 R.final=`Grade ${grad.join(', ')} · Gradsumme <b>${sum}</b> = 2 · ${m} · <b>${c}</b> Zusammenhangskomponente(n) · ${c===1?'zusammenhängend':'nicht zusammenhängend'} · ${m>n-c?`<b>Zyklus</b> (${cycTxt})`:'kein Zyklus'}. Jeder Knoten wurde einmal markiert (${R.c.mark}×), jede Kante von beiden Seiten geprüft (${R.c.chk} = 2 · ${m}): Θ(V + E).`},
eli:{what:'Ein <b>ungerichteter Graph</b> besteht aus Punkten (<b>Knoten</b>) und Linien (<b>Kanten</b>), die in beide Richtungen gelten – wie Freundschaften oder Straßen ohne Einbahnstraßen. Diese Karte zeigt die wichtigsten Eigenschaften, nach denen in Testaten gefragt wird: <b>Grad</b>, <b>Gradsumme</b>, <b>Zyklus</b>, <b>zusammenhängend</b> und <b>Zusammenhangskomponenten</b>.',
 prob:'Bevor man einen Algorithmus auf einen Graphen loslässt, muss man ihn „lesen“ können: Wie viele Kanten hat er? Hängt alles zusammen? Gibt es Kreise? Genau das wird oft als Mehrfachauswahl gefragt.',
 idea:'Stell dir eine Schulklasse vor: Knoten sind Kinder, Kanten sind Freundschaften. Der <b>Grad</b> ist die Zahl der Freunde. Zählt man bei allen Kindern die Freunde zusammen, kommt jede Freundschaft <b>doppelt</b> vor (beide Freunde zählen sie). Eine <b>Komponente</b> ist eine Clique, in der man über Freunde von Freunden jeden erreicht. Ein <b>Zyklus</b> ist ein Kreis wie „Anna kennt Ben, Ben kennt Cem, Cem kennt Anna“.</p><p><b>Beispiel</b> (Testat Woche 3): Kanten {0,2}, {0,4}, {2,4}, {3,4}, {4,5}, {4,6}<table class="lk-extab"><tr><th>Knoten</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>Summe</th></tr><tr><td>Grad</td><td>2</td><td><b>0</b></td><td>2</td><td>1</td><td>5</td><td>1</td><td>1</td><td><b>12</b> = 2 · 6</td></tr><tr><td>Komponente</td><td>1</td><td><b>2</b></td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td><b>2</b> Komponenten</td></tr></table><b>Zyklus</b> 0 – 2 – 4 – 0 · <b>nicht</b> zusammenhängend, weil Knoten 1 isoliert ist.',
 steps:['<b>Grade zählen:</b> Für jeden Knoten die Kanten zählen, die an ihm hängen (in der Adjazenzliste: die Länge der Liste).','<b>Gradsumme prüfen:</b> Alle Grade addieren. Es muss 2 · |E| herauskommen.','<b>Komponenten finden:</b> Den ersten noch nicht markierten Knoten nehmen, neue Nummer c vergeben und alles markieren, was man von dort über Kanten erreicht. Wiederholen, bis alle Knoten markiert sind.','<b>Zusammenhängend?</b> Genau dann, wenn es nur <b>eine</b> Komponente gibt.','<b>Zyklus?</b> Genau dann, wenn |E| &gt; n − c (mehr Kanten, als ein Wald haben kann). Beim Markieren erkennt man den Zyklus an einer Kante zu einem <b>schon markierten</b> Knoten, von dem man nicht gerade kommt.'],
 why:'Jede Kante {u, v} wird bei u <b>und</b> bei v gezählt – darum ist die Gradsumme genau 2 · |E|. Beim Markieren werden nur Kanten benutzt, also landet man nie in einer fremden Komponente; und weil man so lange weitermacht, bis nichts Neues mehr kommt, erreicht man <b>alle</b> Knoten der Komponente. Ein Wald (ohne Zyklus) braucht für eine Komponente mit k Knoten genau k − 1 Kanten; jede weitere Kante verbindet zwei Knoten, die schon verbunden sind, und schließt so einen Kreis.',
 elems:'Jeder Knoten bekommt einen Grad und genau eine Komponentennummer. Jede Kante wird zweimal angesehen (von beiden Enden).',
 words:['<b>Grad:</b> Zahl der Kanten an einem Knoten.','<b>isoliert:</b> Knoten mit Grad 0.','<b>Zyklus (Kreis):</b> Weg zurück zum Start mit mindestens 3 Knoten, ohne eine Kante doppelt zu benutzen.','<b>zusammenhängend:</b> Von jedem Knoten kommt man zu jedem anderen.','<b>Zusammenhangskomponente:</b> größtes zusammenhängendes Stück des Graphen.','<b>Wald / Baum:</b> Graph ohne Zyklus / zusammenhängender Graph ohne Zyklus.']},
vars:[['G','Adjazenzliste: G[u] = Array der Nachbarn von u.'],['n','Anzahl der Knoten.'],['grad','grad[u] = Grad von Knoten u.'],['summe','Summe aller Grade (= 2 · |E|).'],['m','Anzahl der Kanten |E| = summe / 2.'],['komp','komp[u] = Nummer der Komponente von u (0 = noch nicht markiert).'],['c','Anzahl der bisher gefundenen Komponenten.'],['u, v','Knoten bzw. ein Nachbar von u.']],
ds:{title:'Adjazenzliste',intro:'Ungerichtet steht jede Kante <b>zweimal</b> in der Liste: {0,2} bei 0 (Nachbar 2) und bei 2 (Nachbar 0). Darum ist die Länge der Liste genau der Grad.',ops:[['length(G[u])','Grad von u.','Θ(1)'],['for v in G[u]','Alle Nachbarn von u durchgehen.','Θ(grad(u))']]},
time:{best:'Θ(V + E)',avg:'Θ(V + E)',worst:'Θ(V + E)',why:'<p><b>Wie kommt man darauf?</b> V = Anzahl der Knoten, E = Anzahl der Kanten.</p><ul><li>Grade zählen: jeder Knoten einmal → Θ(V).</li><li>Markieren: Jeder Knoten wird genau einmal markiert (Θ(V)), und bei jedem Knoten wird seine Nachbarliste einmal gelesen – zusammen 2 · E Einträge (Θ(E)).</li><li>Der Zyklustest ist nur ein Vergleich |E| &gt; n − c: Θ(1).</li></ul><p>Zusammen <b>Θ(V + E)</b> – wie Breiten- und Tiefensuche.</p>'},
space:{big:'Θ(V)',why:'<p>Die Felder grad und komp haben je V Einträge; dazu kommt der Aufrufstapel von MARKIERE (höchstens V tief).</p>'},
pro:['Alle Eigenschaften in <b>einem</b> Durchlauf: linear in der Größe des Graphen.','Die Gradsumme ist eine schnelle Probe: Ist sie ungerade, hat man sich verzählt.','Die Wald-Regel |E| &gt; n − c beantwortet „Zyklus ja/nein“ ohne Suchen.'],
con:['Die Wald-Regel gilt nur für <b>ungerichtete</b> Graphen ohne doppelte Kanten. Bei gerichteten Graphen erkennt man Zyklen mit der Tiefensuche (Rückwärtskante).','Das rekursive Markieren kann bei sehr großen Graphen einen tiefen Aufrufstapel brauchen (dann lieber mit eigenem Stapel oder Union-Find).'],
inv:{loop:'Hauptschleife über u (Komponenten)',formal:'Vor dem Durchlauf mit u gilt: Jeder Knoten v &lt; u ist markiert, und für jede Nummer k ∈ {1, …, c} ist {v : komp[v] = k} genau eine Zusammenhangskomponente. (eigene Formulierung)',
 init:'Vor dem ersten Durchlauf gibt es keinen Knoten v &lt; 0 und c = 0 – die Aussage gilt ✔.',keep:'Ist u schon markiert, ändert sich nichts. Sonst gehört u zu keiner bekannten Komponente; MARKIERE färbt genau die von u erreichbaren Knoten mit der neuen Nummer c + 1 – das ist genau die Komponente von u.',term:'Nach dem letzten Durchlauf sind alle Knoten markiert, und c ist die Zahl der Zusammenhangskomponenten.',
 simple:{stay:'Alle Knoten links von u haben schon eine Farbe, und jede Farbe ist genau eine zusammenhängende Gruppe.',before:'Am Anfang ist noch nichts gefärbt – nichts kann falsch sein.',keep:'Trifft die Schleife einen ungefärbten Knoten, bekommt er eine neue Farbe, und alles, was man von ihm erreicht, auch.',end:'Am Ende ist jeder Knoten gefärbt – die Zahl der Farben ist die Zahl der Komponenten.',ex:'Testat-Graph: Ab 0 werden 0, 2, 4, 3, 5, 6 gefärbt (Farbe 1). Knoten 1 ist danach noch ungefärbt und bekommt Farbe 2.'}},
more:[{h:'Wissen kompakt: Begriffe, Formeln und die Testat-Frage',nav:'Wissen kompakt',html:()=>WISSEN(examSvg()),pdf:WISSEN('')}]});

/* ======================================================= Tiefensuche (DFS) */
/* Kantenarten: Farbe der Kante in der Zeichnung und Kurzname */
const KA={T:['hf','Baumkante'],B:['hw','Rückwärtskante'],F:['hv','Vorwärtskante'],C:['hq','Querkante']};
const DFS_DEF='0>1, 1>2, 0>3, 4>5, 2>0, 5>4, 3>2, 4>3';
ALK.add({id:'dfs',ex:'Tiefensuche (DFS)',cat:'graph',ico:'🧶',title:'Tiefensuche (DFS)',sub:'So tief wie möglich gehen, erst dann zurück – mit Zeiten d/f und Kantenarten',tag:'Θ(V + E)',
in:[{id:'n',lab:'Anzahl der Knoten (0 bis n−1, 2 bis 8)',t:'int',def:6,lo:2,hi:8},{id:'e',lab:'Kanten: gerichtet 0>1 oder ungerichtet 0-1',t:'ops',def:DFS_DEF,hint:'– Hauptschleife 0, 1, …; Nachbarn aufsteigend'}],
chk:i=>tryErr(()=>parseG(i.e,i.n,true)),
sim(inp,R){const n=inp.n,{E,dir}=parseG(inp.e,n,true),adj=adjOf(n,E,dir);
 R.label({visit:'DFS-VISIT-Aufrufe',chk:'Kanten geprüft',back:'Rückwärtskanten'});
 const col=new Array(n).fill('w'),d=new Array(n).fill(0),f=new Array(n).fill(0),pi=new Array(n).fill(null),typ={},stack=[];let time=0;
 const df=i=>d[i]?`${d[i]}/${f[i]||'–'}`:null;
 const V=(cur,hl,note)=>{const ec={};Object.keys(typ).forEach(k=>ec[k]=KA[typ[k]][0]);if(hl)Object.assign(ec,hl);
  const types=Object.keys(typ).map(k=>[+k,typ[k]]).sort((a,b)=>a[0]-b[0]);
  return[{k:'graph',n,edges:E,dir,col:col.slice(),cur,d:col.map((_,i)=>df(i)),dl:'d/f',ecls:ec,note:note||'Weiß = unentdeckt · Grau = entdeckt, noch offen · Schwarz = fertig · Kanten: grün = Baum, rot = Rückwärts'+(dir?', blau = Vorwärts, orange = Quer':'')},
   {k:'calls',fr:stack.map(u=>({f:`DFS-VISIT(${u})`})),lab:'Aufrufstapel (oben = aktueller Knoten)'},
   {k:'table',lab:'Zeiten und Vorgänger',head:Array.from({length:n},(_,i)=>String(i)),side:['d (entdeckt)','f (fertig)','π (Vorgänger)'],rows:[d.map(x=>x||'–'),f.map(x=>x||'–'),pi.map(p=>p===null?'NIL':p)],cls:cur>=0?{['0:'+cur]:'hc',['1:'+cur]:'hc',['2:'+cur]:'hc'}:{}},
   {k:'html',html:`<div class="lk-vlab">Kantenarten bisher</div><div class="lk-vnote">${types.length?types.map(([k,t])=>`${dir?`(${E[k][0]},${E[k][1]})`:`{${E[k][0]},${E[k][1]}}`}: ${KA[t][1]}`).join(' · '):'noch keine'}</div>`}]};
 const sS=()=>`zeit = ${time} · Stapel: ${stack.join(' → ')||'leer'}`;
 R.start(V(-1),`${dir?'Gerichteter':'Ungerichteter'} Graph mit ${n} Knoten und ${E.length} Kanten. Alle Knoten sind <b>weiß</b> (unentdeckt), die Uhr steht auf <code>zeit = 0</code>. Die Hauptschleife geht die Knoten 0, 1, …, ${n-1} durch; die Nachbarn werden <b>aufsteigend</b> besucht.`,{ln:R.L('zeit[0] = 0'),s:sS()});
 const visit=(u,root)=>{time++;d[u]=time;col[u]='g';stack.push(u);R.inc('visit');
  R.step(V(u),pi[u]===null?`Hauptschleife: Knoten <b>${u}</b> ist weiß → neuer Suchbaum. <code>DFS-VISIT(${u})</code>: Die Uhr springt auf ${time}, also <b>d[${u}] = ${time}</b>, und ${u} wird <b>grau</b>.`:`<code>DFS-VISIT(${u})</code>: Uhr auf ${time} → <b>d[${u}] = ${time}</b>, ${u} wird <b>grau</b> (entdeckt, aber noch nicht fertig).`,
   {ln:R.L('d[u] = zeit[0]'),s:sS(),grp:`Suchbaum ab Knoten ${root}`});
  for(const v of adj[u]){R.inc('chk');const k=eIdx(E,dir,u,v),et=dir?`(${u},${v})`:`{${u},${v}}`;
   if(col[v]==='w'){typ[k]='T';pi[v]=u;
    R.step(V(u,{[k]:'hf'}),`Kante ${et}: ${v} ist <b>weiß</b> → <b>Baumkante</b>. π[${v}] = ${u}, und wir gehen sofort <b>tiefer</b> zu ${v} (DFS-VISIT ruft sich selbst auf).`,{ln:R.L('pi[v] = u'),s:sS(),grp:`Suchbaum ab Knoten ${root}`});
    visit(v,root);
    R.step(V(u),`Zurück bei <b>${u}</b> (der Aufruf für ${v} ist fertig). Weiter mit den restlichen Nachbarn von ${u}.`,{ln:R.L('DFS-VISIT(G, v, farbe, pi, d, f, zeit)'),s:sS(),grp:`Suchbaum ab Knoten ${root}`})}
   else if(!dir&&v===pi[u]){R.step(V(u,{[k]:'hc'}),`Kante ${et}: Das ist die Baumkante, über die wir gerade von ${v} gekommen sind (ungerichtet steht sie bei beiden Knoten) – nichts zu tun.`,{ln:R.L('if farbe[v] == "WEISS"'),s:sS(),grp:`Suchbaum ab Knoten ${root}`})}
   else if(k in typ){R.step(V(u,{[k]:'hc'}),`Kante ${et}: schon von der anderen Seite eingeordnet (${KA[typ[k]][1]}).`,{ln:R.L('if farbe[v] == "WEISS"'),s:sS(),grp:`Suchbaum ab Knoten ${root}`})}
   else{let t,why;
    if(col[v]==='g'){t='B';R.inc('back');why=`${v} ist <b>grau</b> – also ein noch offener Vorfahre von ${u} (er steht im Aufrufstapel). → <b>Rückwärtskante</b>: Der Graph hat einen <b>Zyklus</b>.`}
    else if(d[u]<d[v]){t='F';why=`${v} ist <b>schwarz</b> und wurde <b>nach</b> ${u} entdeckt (d[${u}] = ${d[u]} &lt; d[${v}] = ${d[v]}): ein fertiger Nachfahre. → <b>Vorwärtskante</b>.`}
    else{t='C';why=`${v} ist <b>schwarz</b> und wurde <b>vor</b> ${u} entdeckt (d[${v}] = ${d[v]} &lt; d[${u}] = ${d[u]}): nicht verwandt (anderer Ast oder anderer Baum). → <b>Querkante</b>.`}
    typ[k]=t;R.step(V(u,{[k]:KA[t][0]}),`Kante ${et}: ${why}`,{ln:R.L('if farbe[v] == "WEISS"'),s:sS(),grp:`Suchbaum ab Knoten ${root}`})}}
  col[u]='b';time++;f[u]=time;stack.pop();
  R.step(V(u),`Alle Nachbarn von ${u} sind erledigt: ${u} wird <b>schwarz</b>, die Uhr springt auf ${time}, also <b>f[${u}] = ${time}</b>. Intervall [${d[u]}, ${f[u]}].`,{ln:R.L('f[u] = zeit[0]'),s:sS(),grp:`Suchbaum ab Knoten ${root}`,inv:`Graue Knoten = Aufrufstapel (${stack.join(', ')||'leer'}) ✔`})};
 for(let u=0;u<n;u++){if(col[u]!=='w'){continue}visit(u,u)}
 const cnt=t=>Object.values(typ).filter(x=>x===t).length;
 R.step(V(-1),`Alle Knoten sind schwarz – fertig! d = ⟨${d.join(', ')}⟩, f = ⟨${f.join(', ')}⟩. Die Uhr steht bei 2 · ${n} = ${time}, weil jeder Knoten genau zweimal einen Zeitstempel bekommt.`,{ln:R.L('return f'),s:sS(),grp:'Ergebnis'});
 R.final=`d = ⟨${d.join(', ')}⟩ · f = ⟨${f.join(', ')}⟩ · ${cnt('T')} Baumkanten, ${cnt('B')} Rückwärts-${dir?`, ${cnt('F')} Vorwärts-, ${cnt('C')} Querkanten`:'kanten'} → ${cnt('B')?'<b>Zyklus vorhanden</b>':'kein Zyklus'}. ${R.c.visit}× DFS-VISIT (jeder Knoten einmal), ${R.c.chk} Kanten geprüft: Θ(V + E).`},
eli:{what:'Die <b>Tiefensuche</b> (DFS, depth-first search) erkundet einen Graphen, indem sie <b>so weit wie möglich</b> in eine Richtung geht. Erst wenn es nicht weitergeht, kehrt sie um (Backtracking) und probiert den nächsten Weg. Jeder Knoten bekommt zwei Zeitstempel: <b>d</b> (entdeckt) und <b>f</b> (fertig).',
 prob:'Mit der Tiefensuche findet man heraus, ob ein Graph einen <b>Zyklus</b> hat, welche Knoten von wo erreichbar sind, und man kann topologisch sortieren. In Testaten wird oft nach den Zeiten d/f und nach den <b>Kantenarten</b> gefragt.',
 idea:'Wie beim Erkunden eines Labyrinths mit einem Faden: Du gehst immer in den nächsten unbekannten Gang. Kommst du in eine Sackgasse oder nur noch an bekannte Stellen, gehst du am Faden zurück bis zur letzten Abzweigung mit einem unbekannten Gang. Der Faden ist der <b>Aufrufstapel</b>.</p><p><b>Beispiel</b> (Übungszettel 3, Aufgabe 8): Kanten (0,1), (1,2), (0,3), (4,5), (2,0), (5,4), (3,2), (4,3)<table class="lk-extab"><tr><th>Knoten</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr><tr><td>d</td><td>1</td><td>2</td><td>3</td><td>6</td><td>9</td><td>10</td></tr><tr><td>f</td><td>8</td><td>5</td><td>4</td><td>7</td><td>12</td><td>11</td></tr></table>Baumkanten (0,1), (1,2), (0,3), (4,5) · Rückwärtskanten (2,0), (5,4) · Querkanten (3,2), (4,3).',
 steps:['<b>Start:</b> Alle Knoten weiß, <code>zeit = 0</code>.','<b>Hauptschleife:</b> Für jeden Knoten u = 0, 1, …: Ist u noch weiß, starte <code>DFS-VISIT(u)</code> (ein neuer Suchbaum).','<b>DFS-VISIT(u):</b> Uhr weiterstellen, <code>d[u] = zeit</code>, u wird grau.','<b>Für jeden Nachbarn v</b> (aufsteigend): Ist v weiß → Baumkante, <code>π[v] = u</code>, sofort <code>DFS-VISIT(v)</code> (tiefer gehen). Sonst die Kante nur einordnen.','<b>Fertig mit u:</b> u wird schwarz, Uhr weiterstellen, <code>f[u] = zeit</code>, zurück zum Aufrufer.'],
 why:'Ein Knoten ist genau so lange <b>grau</b>, wie sein Aufruf im Stapel liegt. Trifft man auf einen grauen Knoten, ist das ein Vorfahre im Stapel – man ist im Kreis gelaufen (Zyklus). Weil jeder Aufruf erst endet, wenn alle seine Nachfahren fertig sind, liegen die Intervalle [d, f] <b>ineinander oder getrennt</b>, nie überlappend (Klammersatz).',
 elems:'Jeder Knoten wird genau <b>einmal</b> entdeckt (weiß → grau) und einmal fertig (grau → schwarz). Darum gibt es genau 2 · V Zeitstempel: Die Uhr endet bei 2 · V.',
 words:['<b>d[u] / f[u]:</b> Entdeckungs- und Abschlusszeit von u.','<b>Baumkante:</b> führt zu einem weißen Knoten (der dadurch entdeckt wird).','<b>Rückwärtskante:</b> führt zu einem grauen Vorfahren → Zyklus.','<b>Vorwärtskante:</b> (nur gerichtet) führt zu einem schwarzen Nachfahren.','<b>Querkante:</b> (nur gerichtet) führt zu einem schwarzen, nicht verwandten Knoten.','<b>Backtracking:</b> zurückgehen, wenn es nicht weitergeht.']},
vars:[['G','Adjazenzliste: G[u] = Nachfolger (gerichtet) bzw. Nachbarn (ungerichtet) von u.'],['n','Anzahl der Knoten.'],['farbe','WEISS (unentdeckt), GRAU (offen), SCHWARZ (fertig).'],['pi','pi[v] = Knoten, von dem aus v entdeckt wurde.'],['d','d[u] = Entdeckungszeit.'],['f','f[u] = Abschlusszeit.'],['zeit','Die Uhr. zeit[0] ist ein Feld mit einem Platz, damit alle Aufrufe dieselbe Uhr benutzen (statt einer globalen Variable).'],['u, v','Aktueller Knoten und ein Nachbar.']],
ds:{title:'Aufrufstapel statt Warteschlange',intro:'Die Breitensuche merkt sich die entdeckten Knoten in einer <b>Queue</b> (FIFO). Die Tiefensuche benutzt den <b>Aufrufstapel</b> der Rekursion (LIFO) – man kann sie auch mit einem eigenen Stack schreiben.',ops:[['DFS-VISIT(u) aufrufen','Legt u oben auf den Stapel (tiefer gehen).','Θ(1)'],['return','Nimmt u vom Stapel (zurückgehen).','Θ(1)']]},
time:{best:'Θ(V + E)',avg:'Θ(V + E)',worst:'Θ(V + E)',why:'<p><b>Wie kommt man darauf?</b></p><ul><li>Die beiden Schleifen in DFS laufen über alle V Knoten: Θ(V).</li><li>DFS-VISIT wird für jeden Knoten genau <b>einmal</b> aufgerufen (nur weiße Knoten werden besucht, und danach sind sie grau).</li><li>In DFS-VISIT(u) wird die Nachbarliste von u einmal gelesen. Zusammen sind das alle Listen: E Einträge (gerichtet) bzw. 2 · E (ungerichtet) → Θ(E).</li></ul><p>Zusammen <b>Θ(V + E)</b> (Cormen 20.3, Vorlesung 04A).</p>'},
space:{big:'Θ(V)',why:'<p>Farbe, d, f und π haben je V Einträge, der Aufrufstapel ist höchstens V tief: Θ(V).</p>'},
pro:['Linear in der Größe des Graphen: Θ(V + E).','Erkennt Zyklen (Rückwärtskante) – auch in gerichteten Graphen.','Die Zeiten d/f sind die Grundlage für topologisches Sortieren und starke Zusammenhangskomponenten.','Kurz und elegant rekursiv zu schreiben.'],
con:['Findet <b>keine</b> kürzesten Wege (dafür Breitensuche).','Das Ergebnis hängt von der Reihenfolge der Knoten und Nachbarn ab.','Rekursion: Bei sehr großen Graphen kann der Aufrufstapel überlaufen.'],
inv:{loop:'Eigenschaft während der ganzen Suche',formal:'Zu jedem Zeitpunkt sind die <b>grauen</b> Knoten genau die Knoten im Aufrufstapel, und sie bilden einen Weg im Tiefensuchbaum (jeder ist π des nächsten). Für je zwei Knoten u, v gilt der <b>Klammersatz</b>: Die Intervalle [d[u], f[u]] und [d[v], f[v]] sind entweder disjunkt, oder eines liegt ganz im anderen. (Cormen 20.3, Theorem 20.7)',
 init:'Vor dem ersten Aufruf ist kein Knoten grau und der Stapel leer ✔.',keep:'DFS-VISIT(u) macht u grau und legt u auf den Stapel; beim Ende wird u schwarz und verlässt den Stapel. Alle Aufrufe, die in DFS-VISIT(u) starten, enden auch vorher – ihre Intervalle liegen in [d[u], f[u]].',term:'Am Ende ist kein Knoten mehr grau, alle sind schwarz, und alle Intervalle sind wie richtig gesetzte Klammern geschachtelt.',
 simple:{stay:'Grau sind genau die Knoten auf dem Faden vom Start bis zur aktuellen Stelle.',before:'Am Anfang gibt es keinen Faden und keinen grauen Knoten.',keep:'Tiefer gehen verlängert den Faden um einen grauen Knoten; zurückgehen macht den letzten schwarz und kürzt den Faden.',end:'Am Ende ist der Faden aufgewickelt – alle Knoten sind schwarz.',ex:'Beispiel: Nach d[2] = 3 ist der Faden 0 → 1 → 2 (alle grau). Die Kante (2,0) trifft den grauen Knoten 0 auf dem Faden → Rückwärtskante, Zyklus 0 → 1 → 2 → 0.'}}});
})();
