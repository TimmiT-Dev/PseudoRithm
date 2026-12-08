/* ===== PseudoRithm · Test-Modus (Teil A: Grundlagen, Simulatoren, Aufgabentypen 1) ===== */
(function(){'use strict';
const TM=window.TM={};
// ---------- Zufall ----------
function mulberry(seed){let a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
class RNG{constructor(s){this.f=mulberry(s)}
 n(){return this.f()} i(a,b){return a+Math.floor(this.f()*(b-a+1))} p(a){return a[this.i(0,a.length-1)]} c(p){return this.f()<p}
 sh(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=this.i(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
 smp(a,k){return this.sh(a).slice(0,k)}
 ints(n,lo,hi){const s=new Set();while(s.size<n)s.add(this.i(lo,hi));return this.sh([...s])}}
TM.RNG=RNG;
// ---------- Feld-Builder ----------
const num=(id,label,ans,o)=>({k:'num',id,label,ans,...o});
const sel=(id,label,opts,ans)=>({k:'sel',id,label,opts,ans});
const arr=(id,label,ans)=>({k:'arr',id,label,ans});
const chk=(id,label,ans)=>({k:'chk',id,label,ans});
const rad=(id,label,opts,ans)=>({k:'rad',id,label,opts,ans});
const txt=(id,label,ans,norm)=>({k:'txt',id,label,ans,norm:norm||'seq'});
const E=(steps,rule,mistake,tip)=>({steps,rule,mistake,tip});
const fa=a=>'['+a.join(', ')+']';
const THETA=['Θ(1)','Θ(lg n)','Θ(√n)','Θ(n)','Θ(n lg n)','Θ(n²)','Θ(n³)','Θ(2ⁿ)','Θ(n!)'];
const TYPES=[];TM.TYPES=TYPES;
const T=(id,cat,name,d,m,pts,gen,desc)=>TYPES.push({id,cat,name,d,m,pts,gen,desc:desc||''});
TM.CATS=[{id:'bg',n:'Grundbegriffe & Korrektheit',w:'Woche 1'},{id:'ds',n:'Datenstrukturen',w:'Woche 1 & 4'},{id:'lz',n:'Laufzeit & Komplexität',w:'Woche 1, 2 & 4'},{id:'so',n:'Sortierverfahren',w:'Woche 1, 3, 4 & 5'},{id:'su',n:'Suchen & Graphen',w:'Woche 3'},{id:'ba',n:'Binärbäume & Traversierung',w:'Woche 4 & 5'},{id:'ha',n:'Heaps & Auswahlproblem',w:'Woche 5 & 6'},{id:'av',n:'AVL- & 2-3-Bäume',w:'Woche 6'},{id:'pc',n:'Pseudocode lesen, ergänzen & Fehler finden',w:'Woche 1–6'},{id:'pg',n:'Pseudocode selbst programmieren',w:'Eigene Aufgaben'}];
const lg2=n=>Math.log2(n);
// ---------- Simulatoren (spiegeln den Vorlesungs-Pseudocode) ----------
const S={};TM.S=S;
S.insertion=(A,k)=>{A=A.slice();let sh=0;for(let i=1;i<=k;i++){const key=A[i];let j=i-1;while(j>=0&&A[j]>key){A[j+1]=A[j];j--;sh++}A[j+1]=key}return{A,sh}};
S.selection=(A,k)=>{A=A.slice();let cmp=0;for(let i=0;i<=k;i++){let m=i;for(let j=i+1;j<A.length;j++){cmp++;if(A[j]<A[m])m=j}[A[i],A[m]]=[A[m],A[i]]}return{A,cmp}};
S.partition=(A,p,r)=>{A=A.slice();const x=A[r];let i=p-1,cmp=0,xc=0,noswap=0;for(let j=p;j<=r-1;j++){cmp++;if(A[j]<=x){i++;[A[i],A[j]]=[A[j],A[i]];xc++}else noswap++}[A[i+1],A[r]]=[A[r],A[i+1]];xc++;return{A,q:i+1,cmp,xc,noswap}};
S.quicksort=(A)=>{A=A.slice();let calls=0,parts=0,maxd=0,first=null;(function qs(p,r,d){calls++;maxd=Math.max(maxd,d);if(p<r){const o=S.partition(A,p,r);A.splice(0,A.length,...o.A);parts++;if(!first)first={q:o.q,left:o.q-p,right:r-o.q};qs(p,o.q-1,d+1);qs(o.q+1,r,d+1)}})(0,A.length-1,1);return{A,calls,parts,maxd,first}};
S.mergecalls=n=>{let ms=0,mg=0,maxd=0;(function f(p,r,d){ms++;maxd=Math.max(maxd,d);if(p>=r)return;const q=Math.floor((p+r)/2);f(p,q,d+1);f(q+1,r,d+1);mg++})(0,n-1,0);return{ms,mg,maxd}};
S.heapify=(A,i,size)=>{let sw=0;(function h(i){const l=2*i+1,r=2*i+2;let L=i;if(l<size&&A[l]>A[L])L=l;if(r<size&&A[r]>A[L])L=r;if(L!==i){[A[i],A[L]]=[A[L],A[i]];sw++;h(L)}})(i);return sw};
S.build=(A0,upto)=>{const A=A0.slice(),n=A.length;let sw=0,it=0,after=null;for(let i=Math.floor(n/2)-1;i>=0;i--){sw+=S.heapify(A,i,n);it++;if(it===upto)after=A.slice()}return{A,sw,after,it}};
S.insert=(A0,key)=>{const A=A0.slice();A.push(key);let i=A.length-1,sw=0;while(i>0&&A[Math.floor((i-1)/2)]<A[i]){const p=Math.floor((i-1)/2);[A[i],A[p]]=[A[p],A[i]];i=p;sw++}return{A,sw}};
S.extract=(A0)=>{const A=A0.slice(),mx=A[0];A[0]=A[A.length-1];const size=A.length-1;const sw=S.heapify(A,0,size);return{mx,A:A.slice(0,size),sw}};
S.isHeap=A=>A.every((v,i)=>i===0||A[Math.floor((i-1)/2)]>=v);
S.randHeap=(r,n,lo,hi)=>{const v=r.ints(n,lo,hi);S.build(v);const o=S.build(v);return o.A};
// AVL
S.avlIns=(root,key)=>{let rot=0;const H=x=>x?x.h:0,up=x=>{x.h=1+Math.max(H(x.l),H(x.r))},bal=x=>H(x.r)-H(x.l);
 const rl=x=>{const y=x.r;x.r=y.l;y.l=x;up(x);up(y);rot++;return y},rr=x=>{const y=x.l;x.l=y.r;y.r=x;up(x);up(y);rot++;return y};
 const ins=x=>{if(!x)return{k:key,l:null,r:null,h:1};if(key<x.k)x.l=ins(x.l);else x.r=ins(x.r);up(x);const b=bal(x);
  if(b===2){if(bal(x.r)<0)x.r=rr(x.r);return rl(x)}if(b===-2){if(bal(x.l)>0)x.l=rl(x.l);return rr(x)}return x};
 return{root:ins(root),rot}};
S.clone=x=>x?{k:x.k,l:S.clone(x.l),r:S.clone(x.r),h:x.h}:null;
S.height=x=>x?x.h-1:-1; // Höhe in Kanten
S.avlBuild=keys=>{let root=null,rot=0;keys.forEach(k=>{const o=S.avlIns(root,k);root=o.root;rot+=o.rot});return{root,rot}};
// 2-3-Baum (Einfügen mit Aufspalten)
S.t23=keys=>{let root={keys:[],ch:[]},splits=0;
 const ins=(n,k)=>{if(!n.ch.length){n.keys.push(k);n.keys.sort((a,b)=>a-b)}else{let i=0;while(i<n.keys.length&&k>n.keys[i])i++;const c=n.ch[i];const res=ins(c,k);if(res){n.keys.splice(i,0,res.mid);n.ch.splice(i,1,res.l,res.r)}}
  if(n.keys.length===3){splits++;return{mid:n.keys[1],l:{keys:[n.keys[0]],ch:n.ch.slice(0,2)},r:{keys:[n.keys[2]],ch:n.ch.slice(2)}}}return null};
 keys.forEach(k=>{const res=ins(root,k);if(res)root={keys:[res.mid],ch:[res.l,res.r]}});
 const h=n=>n.ch.length?1+h(n.ch[0]):0;return{root,splits,h:h(root)}};
// Graphen
S.bfs=(n,adj,s)=>{const d=Array(n).fill(-1);d[s]=0;const q=[s];while(q.length){const u=q.shift();for(const v of adj[u])if(d[v]<0){d[v]=d[u]+1;q.push(v)}}return d};
S.adj=(n,edges,dir)=>{const a=Array.from({length:n},()=>[]);edges.forEach(([u,v])=>{a[u].push(v);if(!dir)a[v].push(u)});a.forEach(l=>l.sort((x,y)=>x-y));return a};
S.dfsKinds=(n,edges)=>{const adj=S.adj(n,edges,true),col=Array(n).fill(0),d=Array(n).fill(0),f=Array(n).fill(0),kind={};let t=0;
 const vis=u=>{col[u]=1;d[u]=++t;for(const v of adj[u]){const key=u+','+v;if(col[v]===0){kind[key]='Baumkante';vis(v)}else if(col[v]===1)kind[key]='Rückwärtskante';else kind[key]=d[u]<d[v]?'Vorwärtskante':'Querkante'}col[u]=2;f[u]=++t};
 for(let u=0;u<n;u++)if(col[u]===0)vis(u);return{kind,d,f}};
S.connected=(n,edges)=>{const a=S.adj(n,edges,false);return S.bfs(n,a,0).every(x=>x>=0)};
S.hasCycle=(n,edges)=>{const p=[...Array(n).keys()],f=x=>p[x]===x?x:(p[x]=f(p[x]));for(const[u,v]of edges){const a=f(u),b=f(v);if(a===b)return true;p[a]=b}return false};
// Binärbäume
S.randTree=(r,n,labels)=>{ // zufälliger Binärbaum mit n Knoten, Beschriftung distinct
 let root=null;const nodes=[];const mk=k=>({k,l:null,r:null});
 for(let i=0;i<n;i++){const nd=mk(labels[i]);if(!root){root=nd}else{const cand=nodes.filter(x=>!x.l||!x.r);const p=r.p(cand);if(!p.l&&!p.r){if(r.c(.5))p.l=nd;else p.r=nd}else if(!p.l)p.l=nd;else p.r=nd}nodes.push(nd)}return root};
S.pre=x=>x?[x.k,...S.pre(x.l),...S.pre(x.r)]:[];S.ino=x=>x?[...S.ino(x.l),x.k,...S.ino(x.r)]:[];S.post=x=>x?[...S.post(x.l),...S.post(x.r),x.k]:[];
S.th=x=>x?1+Math.max(S.th(x.l),S.th(x.r)):-1;S.cnt=x=>x?1+S.cnt(x.l)+S.cnt(x.r):0;
S.fromPI=(pre,ino)=>{if(!pre.length)return null;const k=pre[0],i=ino.indexOf(k);return{k,l:S.fromPI(pre.slice(1,1+i),ino.slice(0,i)),r:S.fromPI(pre.slice(1+i),ino.slice(i+1))}};
S.letters='ABCDEFGHJKLMNPQRSTUVWXYZ'.split('');
// ---------- Wahr/Falsch-Pools ----------
const tfFields=(items,ps)=>items.map((it,i)=>sel('f'+i,it[0],['wahr','falsch'],it[1]?'wahr':'falsch'));
const tfSteps=items=>items.map((it,i)=>`Aussage ${i+1} ist **${it[1]?'wahr':'falsch'}**: ${it[2]}`);
function mcFrom(r,pool,k,minT,minF){ // wählt k Aussagen mit mindestens minT wahren und minF falschen
 for(let t=0;t<200;t++){const s=r.smp(pool,k),nt=s.filter(x=>x[1]).length;if(nt>=minT&&k-nt>=minF)return s}return r.smp(pool,k)}
// ===== BG =====
const WF=[
['Ein korrekter Algorithmus liefert für alle zulässigen Eingaben das spezifizierte Ergebnis.',1,'Genau das ist die Definition von Korrektheit: richtiges Ergebnis für jede zulässige Eingabe.'],
['Ein effizienter Algorithmus ist immer auch korrekt.',0,'Effizienz sagt nur etwas über den Ressourcenverbrauch. Ein schneller Algorithmus kann trotzdem falsche Ergebnisse liefern.'],
['Effizient bedeutet, sparsam mit Rechenzeit und Speicher umzugehen.',1,'Effizienz misst den Verbrauch an Ressourcen (Zeit und Speicher).'],
['Effektiv bedeutet, dass der Algorithmus möglichst wenig Rechenzeit braucht.',0,'„Effektiv“ heißt nur, dass das Verfahren zum Ziel führt (das Problem löst). Wenig Rechenzeit ist „effizient“.'],
['Ein Algorithmus muss nach endlich vielen Schritten anhalten (Finitheit).',1,'Finitheit ist eine Grundeigenschaft eines Algorithmus: Er terminiert nach endlich vielen Schritten.'],
['Ein Algorithmus mit einer Endlosschleife auf zulässigen Eingaben ist nicht finit.',1,'Wer nicht terminiert, verletzt die Finitheit.'],
['Determiniert bedeutet: Gleiche Eingabe liefert immer dasselbe Ergebnis.',1,'Das ist die Definition der Determiniertheit.'],
['Wenn ein Algorithmus sehr schnell ist, ist er automatisch korrekt.',0,'Schnelligkeit garantiert keine Korrektheit – ein Algorithmus, der immer 0 ausgibt, ist sehr schnell, aber meist falsch.'],
['Ein Algorithmus ist eine eindeutige Handlungsvorschrift zur Lösung eines Problems.',1,'So wird „Algorithmus“ definiert: eindeutig, ausführbar, endlich.'],
['Pseudocode muss von einem Compiler übersetzbar sein.',0,'Pseudocode ist für Menschen gedacht und folgt keiner festen Syntax; ein Compiler ist nicht nötig.'],
['Die Laufzeit eines Algorithmus hängt in der Regel von der Eingabegröße ab.',1,'Deshalb gibt man Laufzeiten als Funktion von n an (z. B. Θ(n²)).'],
['Zwei korrekte Algorithmen für dasselbe Problem müssen gleich schnell sein.',0,'Beide liefern das richtige Ergebnis, können aber sehr unterschiedlich effizient sein (z. B. Insertion-Sort vs. Merge-Sort).']];
// M
T('bg-wf','bg','Wahr/Falsch: Algorithmus-Begriffe',1,1.5,3,r=>{const it=mcFrom(r,WF,5,2,2);
 return{intro:'Sind die folgenden Aussagen wahr oder falsch?',fields:tfFields(it),
 exp:E(tfSteps(it),'Korrekt = richtiges Ergebnis für alle zulässigen Eingaben. Effektiv = führt zum Ziel. Effizient = sparsam mit Zeit und Speicher. Finit = hält nach endlich vielen Schritten an.','Häufig werden „effektiv“ und „effizient“ vertauscht, oder man glaubt, ein schneller Algorithmus sei automatisch richtig.','Merke dir die drei Wörter mit je einem Stichwort: korrekt → richtig, effektiv → zielführend, effizient → sparsam.')}},'Begriffe Korrektheit, Effizienz, Effektivität, Finitheit (Woche 1/4)');
const INV=[
{a:'INSERTION-SORT',inv:'Zu Beginn jedes Durchlaufs der for-Schleife ist A[0..i-1] sortiert.',I:'Vor dem ersten Durchlauf (i = 1) besteht A[0..0] nur aus einem Element und ist damit sortiert.',M:'Der Schleifenkörper schiebt größere Elemente nach rechts und setzt key an die richtige Stelle; danach ist A[0..i] sortiert – die Aussage gilt auch vor dem nächsten Durchlauf.',Tm:'Nach dem letzten Durchlauf ist i = n. Die Invariante sagt dann, dass A[0..n-1], also das ganze Feld, sortiert ist.'},
{a:'MAXIMUM',inv:'max ist das größte Element von A[0..i-1].',I:'Vor dem ersten Durchlauf ist max = A[0]; in A[0..0] ist A[0] das Maximum.',M:'Ist A[i] größer als max, wird max aktualisiert, sonst bleibt es – danach ist max das Maximum von A[0..i].',Tm:'Nach dem Ende der Schleife (i = n) ist max das Maximum von A[0..n-1] – genau das gesuchte Ergebnis.'},
{a:'SUMME',inv:'s ist die Summe A[0] + … + A[i-1].',I:'Vor dem ersten Durchlauf ist s = 0, und die Summe über die leere Folge ist 0.',M:'Addiert man A[i] zu s, gilt s = A[0] + … + A[i] – das ist die Invariante für den nächsten Durchlauf.',Tm:'Am Ende ist i = n, also ist s die Summe aller n Elemente – das Ergebnis ist korrekt.'},
{a:'LINEAR-SEARCH',inv:'x kommt in A[0..i-1] nicht vor.',I:'Vor dem ersten Durchlauf ist A[0..-1] leer; x kann darin nicht vorkommen.',M:'Ist A[i] ≠ x, kommt x auch in A[0..i] nicht vor – die Aussage gilt für den nächsten Durchlauf.',Tm:'Endet die Schleife ohne Fund (i = n), kommt x in A[0..n-1] nicht vor; die Rückgabe NIL ist korrekt.'},
{a:'SELECTION-SORT',inv:'A[0..i-1] enthält die i kleinsten Elemente in sortierter Reihenfolge.',I:'Vor dem ersten Durchlauf (i = 0) ist A[0..-1] leer – die Aussage gilt trivial.',M:'Das kleinste Element aus A[i..n-1] wird an Position i getauscht; es ist nicht kleiner als die schon einsortierten – die Aussage gilt für i+1.',Tm:'Wenn die Schleife endet, stehen alle bis auf das letzte Element sortiert vorn; das letzte ist automatisch das größte – das Feld ist sortiert.'}];
// M
T('bg-inv','bg','Schleifeninvariante: drei Schritte zuordnen',1,1.5,3,r=>{const v=r.p(INV),rows=r.sh([['Initialisierung',v.I],['Aufrechterhaltung',v.M],['Terminierung',v.Tm]]);
 return{intro:`Für ${v.a} wird die Schleifeninvariante „${v.inv}“ verwendet. Ordnen Sie jeder Beschreibung den passenden Beweisschritt zu.`,
 fields:rows.map((x,i)=>sel('f'+i,x[1],['Initialisierung','Aufrechterhaltung','Terminierung'],x[0])),
 exp:E(rows.map(x=>`„${x[1].slice(0,70)}…“ → **${x[0]}**`),'Ein Beweis mit Schleifeninvariante hat drei Schritte: Initialisierung (gilt vor dem 1. Durchlauf), Aufrechterhaltung (gilt vor Durchlauf k ⇒ gilt vor Durchlauf k+1) und Terminierung (bei Ende liefert die Invariante die gewünschte Aussage).','Aufrechterhaltung und Terminierung werden oft verwechselt: Aufrechterhaltung betrachtet einen einzelnen Durchlauf, Terminierung den Zustand nach dem letzten.','Frage dich bei jeder Beschreibung: Geht es um „vorher“ (Initialisierung), „von Durchlauf zu Durchlauf“ (Aufrechterhaltung) oder „am Ende“ (Terminierung)?')}});
// M
T('bg-sortaus','bg','Sortierproblem: korrekte Ausgabe erkennen',1,1,3,r=>{const A=r.ints(6,5,60),dupe=r.c(.4);if(dupe)A[5]=A[r.i(0,4)];
 const S0=A.slice().sort((a,b)=>a-b),bad=[];
 const wrongElem=S0.slice();wrongElem[r.i(0,5)]=r.i(61,99);const dupl=S0.slice();let ii=r.i(1,5);dupl[ii]=dupl[ii-1]===S0[ii]?dupl[ii]+1:dupl[ii-1];
 const unsorted=A.slice().sort((a,b)=>a-b);[unsorted[1],unsorted[2]]=[unsorted[2],unsorted[1]];if(unsorted[1]===unsorted[2])[unsorted[0],unsorted[4]]=[unsorted[4],unsorted[0]];
 const desc=S0.slice().reverse();
 const cand=[[fa(S0),1],[fa(wrongElem),0],[fa(unsorted),0],[fa(desc),0],[fa(dupl),0]].filter((x,i,a)=>a.findIndex(y=>y[0]===x[0])===i);
 const wrong=r.smp(cand.filter(x=>!x[1]&&x[0]!==fa(S0)),3),opts=r.sh([cand[0],...wrong]);
 return{intro:`Das Sortierproblem verlangt: Eingabe ist eine Folge von Zahlen, Ausgabe eine Permutation der Eingabefolge, die aufsteigend sortiert ist. Gegeben ist die Eingabe ${fa(A)}. Welche der folgenden Folgen ist die korrekte Ausgabe?`,
 fields:[rad('f0','',opts.map(o=>o[0]),fa(S0))],
 exp:E([`Sortieren aufsteigend: ${fa(S0)}.`,'Die Ausgabe muss (1) eine Permutation der Eingabe sein – dieselben Zahlen mit derselben Häufigkeit – und (2) aufsteigend geordnet.',...opts.filter(o=>o[0]!==fa(S0)).map(o=>`${o[0]} ist falsch: ${o[0]===fa(desc)?'absteigend statt aufsteigend.':'sie ist keine sortierte Permutation der Eingabe (ein Wert fehlt, kommt neu hinzu oder die Reihenfolge stimmt nicht).'}`)],'Sortierproblem = Permutation der Eingabe + aufsteigende Ordnung (a₁ ≤ a₂ ≤ … ≤ aₙ).','Eine aufsteigende Folge allein genügt nicht – sie muss auch genau dieselben Elemente enthalten.','Prüfe immer zwei Dinge: gleiche Elemente (Permutation) und richtige Ordnung.')}});
const MAXV=[
{n:'init',code:'MAXIMUM(A, n)\nmax = 0\nfor i = 0 to n-1\n    if A[i] > max\n        max = A[i]\nreturn max',f:A=>{let m=0;for(let i=0;i<A.length;i++)if(A[i]>m)m=A[i];return m},why:'max wird mit 0 initialisiert. Sind alle Elemente negativ, wird max nie überschrieben und 0 zurückgegeben, obwohl 0 gar nicht im Feld steht.'},
{n:'loop',code:'MAXIMUM(A, n)\nmax = A[0]\nfor i = 0 to n-2\n    if A[i] > max\n        max = A[i]\nreturn max',f:A=>{let m=A[0];for(let i=0;i<=A.length-2;i++)if(A[i]>m)m=A[i];return m},why:'Die Schleife läuft nur bis n-2, das letzte Element A[n-1] wird nie betrachtet. Das Ergebnis ist falsch, wenn das Maximum an letzter Stelle steht.'},
{n:'ret',code:'MAXIMUM(A, n)\nmax = A[0]\nfor i = 1 to n-1\n    if A[i] > max\n        max = A[i]\n    return max',f:A=>{let m=A[0];for(let i=1;i<A.length;i++){if(A[i]>m)m=A[i];return m}return m},why:'Das return steht (wegen der Einrückung) innerhalb der Schleife und beendet sie nach dem ersten Durchlauf. Es wird nur A[0] mit A[1] verglichen.'},
{n:'cmp',code:'MAXIMUM(A, n)\nmax = A[0]\nfor i = 1 to n-1\n    if A[i] < max\n        max = A[i]\nreturn max',f:A=>{let m=A[0];for(let i=1;i<A.length;i++)if(A[i]<m)m=A[i];return m},why:'Der Vergleich ist umgedreht (<): Der Algorithmus berechnet das Minimum statt des Maximums.'}];
// M
T('bg-maxfehler','bg','Fehlerhaften Algorithmus erkennen (Eingaben wählen)',2,2.5,4,r=>{const v=r.p(MAXV);
 const pool=[[3,8,5,1],[-4,-9,-2,-7],[12,3,7,9],[2,5,9,14],[10,4,6,2],[-1,5,-3,2],[7,7,7,7],[1,9,3,5,8],[-6,-2,-8,-5,-3],[4,11,6,2,8],[20,14,9,3],[5,1,2,3,9]];
 for(let t=0;t<300;t++){const s=r.smp(pool,5),res=s.map(A=>v.f(A)!==Math.max(...A));if(res.some(x=>x)&&res.some(x=>!x)){
  return{intro:'Der folgende Algorithmus soll in einem Feld A mit ganzen Zahlen das größte Element finden. Bei welchen Eingaben liefert er ein falsches Ergebnis? Wählen Sie alle zutreffenden aus.',code:v.code,
  fields:s.map((A,i)=>chk('f'+i,`A = ${fa(A)}, n = ${A.length}`,res[i])),mode:'mc',
  exp:E([`Fehlerursache: ${v.why}`,...s.map((A,i)=>`A = ${fa(A)}: Algorithmus liefert ${v.f(A)}, richtig wäre ${Math.max(...A)} → ${res[i]?'**falsch**':'richtig'}.`)],'Einen Algorithmus testet man an Randfällen: alle Werte negativ, Maximum am Anfang/Ende, gleiche Werte, nur ein Element.','Man testet nur „normale“ Eingaben und übersieht, dass ein Randfall (z. B. nur negative Zahlen) den Fehler auslöst.','Gehe den Algorithmus für jede Eingabe wirklich von Hand durch, statt nur zu „fühlen“, ob er stimmt.')}}}
 return null});
// ===== DS =====
function stackQ(r,isQ){const n=r.i(8,9),ops=[],st=[];let used=new Set();
 const val=()=>{let v;do v=r.i(2,49);while(used.has(v));used.add(v);return v};
 let pops=0;for(let i=0;i<n;i++){const canPop=st.length>0&&(i>=3);if(canPop&&(r.c(.4)||i>=n-2&&pops<3)){ops.push(['P']);pops++;st.length--} else{const v=val();ops.push(['I',v]);st.push(v)}}
 return ops}
// M
T('ds-stack','ds','Stack: PUSH/POP-Folge',1,2.5,3,r=>{
 for(;;){const ops=stackQ(r);const st=[],outs=[];ops.forEach(o=>{if(o[0]==='I')st.push(o[1]);else outs.push(st.pop())});if(outs.length<3||outs.length>4)continue;
 const txtOps=ops.map(o=>o[0]==='I'?`PUSH(S, ${o[1]})`:'POP(S)').join(', ');
 return{intro:`Ein anfangs leerer Stack S wird der Reihe nach mit diesen Operationen bearbeitet: ${txtOps}. Ein Stack arbeitet nach dem LIFO-Prinzip (Last In, First Out).`,
 fields:[...outs.map((v,i)=>num('p'+i,`Wert, den der ${i+1}. Aufruf von POP liefert`,v)),arr('top','Inhalt des Stacks am Ende (von unten nach oben)',st)],
 exp:E((()=>{const s=[],o=[];ops.forEach(x=>{if(x[0]==='I'){s.push(x[1]);o.push(`PUSH(S, ${x[1]}) → Stack ${fa(s)}`)}else{const v=s.pop();o.push(`POP(S) liefert **${v}** → Stack ${fa(s)}`)}});return o})(),'Stack = LIFO: PUSH legt oben ab, POP entfernt und liefert das zuletzt eingefügte (oberste) Element.','POP liefert versehentlich das älteste statt das neueste Element (FIFO-Denken).','Zeichne den Stack als senkrechten Turm und führe jede Operation einzeln aus.')}}});
// M
T('ds-queue','ds','Queue: ENQUEUE/DEQUEUE-Folge',1,2.5,3,r=>{
 for(;;){const ops=stackQ(r);const q=[],outs=[];ops.forEach(o=>{if(o[0]==='I')q.push(o[1]);else outs.push(q.shift())});if(outs.length<3||outs.length>4)continue;
 const txtOps=ops.map(o=>o[0]==='I'?`ENQUEUE(Q, ${o[1]})`:'DEQUEUE(Q)').join(', ');
 return{intro:`Eine anfangs leere Queue Q wird der Reihe nach mit diesen Operationen bearbeitet: ${txtOps}. Eine Queue arbeitet nach dem FIFO-Prinzip (First In, First Out).`,
 fields:[...outs.map((v,i)=>num('p'+i,`Wert, den der ${i+1}. Aufruf von DEQUEUE liefert`,v)),arr('top','Inhalt der Queue am Ende (vorn → hinten)',q)],
 exp:E((()=>{const s=[],o=[];ops.forEach(x=>{if(x[0]==='I'){s.push(x[1]);o.push(`ENQUEUE(Q, ${x[1]}) → Queue ${fa(s)}`)}else{const v=s.shift();o.push(`DEQUEUE(Q) liefert **${v}** → Queue ${fa(s)}`)}});return o})(),'Queue = FIFO: ENQUEUE hängt hinten an, DEQUEUE entnimmt und liefert das vorderste (älteste) Element.','Man entnimmt am falschen Ende (wie beim Stack).','Zeichne die Queue als Schlange von links (vorn) nach rechts (hinten).')}}});
const SOND=[['PUSH(S, x)','verändernd'],['POP(S)','verändernd'],['STACK-EMPTY(S)','sondierend'],['ENQUEUE(Q, x)','verändernd'],['DEQUEUE(Q)','verändernd'],['QUEUE-EMPTY(Q)','sondierend'],['SEARCH(S, k)','sondierend'],['INSERT(S, x)','verändernd'],['DELETE(S, x)','verändernd'],['MINIMUM(S)','sondierend'],['MAXIMUM(S)','sondierend'],['SUCCESSOR(S, x)','sondierend'],['EXTRACT-MAX(S)','verändernd']];
// M
T('ds-sond','ds','Operationen: sondierend oder verändernd',1,1.5,3,r=>{let s;do s=r.smp(SOND,5);while(!s.some(x=>x[1]==='sondierend')||!s.some(x=>x[1]==='verändernd'));
 return{intro:'Ordnen Sie jede Operation einer Klasse zu: sondierend (liefert Informationen über die Menge, ändert sie nicht) oder verändernd (ändert die Menge). Operationen, die beides tun, zählen als verändernd.',
 fields:s.map((x,i)=>sel('f'+i,x[0],['sondierend','verändernd'],x[1])),
 exp:E(s.map(x=>`${x[0]}: **${x[1]}** – ${x[1]==='verändernd'?'die Menge wird nach dem Aufruf eine andere sein':'sie liest nur und lässt die Menge unverändert'}.`),'Sondierende Operationen (Anfragen) lesen nur, verändernde Operationen (Modifikationen) ändern die Menge. Was beides tut (z. B. EXTRACT-MAX, POP), zählt als verändernd.','POP, DEQUEUE und EXTRACT-MAX liefern einen Wert und werden deshalb fälschlich als „sondierend“ eingestuft.','Frage: Sieht die Menge nach dem Aufruf anders aus? Dann ist es verändernd.')}});
// M
T('ds-liste','ds','Verkettete Liste: Operationen nachvollziehen',2,2.5,4,r=>{const L=r.ints(5,3,60);const L0=L.slice();const ops=[],steps=[];const used=new Set(L);const nv=()=>{let v;do v=r.i(3,60);while(used.has(v));used.add(v);return v};
 const kinds=r.sh(['after','del','front','after','del']).slice(0,3);
 kinds.forEach(k=>{if(k==='after'){const y=r.p(L),x=nv(),i=L.indexOf(y);L.splice(i+1,0,x);ops.push(`${x} wird hinter dem Knoten mit dem Schlüssel ${y} eingefügt`);steps.push(`${ops[ops.length-1]} → ${fa(L)}`)}else if(k==='del'){const y=r.p(L);L.splice(L.indexOf(y),1);ops.push(`der Knoten mit dem Schlüssel ${y} wird gelöscht`);steps.push(`${ops[ops.length-1]} → ${fa(L)}`)}else{const x=nv();L.unshift(x);ops.push(`${x} wird am Kopf (vorn) eingefügt`);steps.push(`${ops[ops.length-1]} → ${fa(L)}`)}});
 return{intro:`Eine verkettete Liste enthält von Kopf bis Ende die Schlüssel ${fa(L0)}. Nacheinander geschieht Folgendes: ${ops.map((o,i)=>`${i+1}. ${o}`).join('; ')}.`,
 fields:[arr('l','Schlüssel der Liste am Ende (von Kopf bis Ende)',L),num('n','Länge der Liste am Ende',L.length),num('h','Schlüssel am Kopf der Liste',L[0])],
 exp:E(['Start: '+fa(L0),...steps.map((s,i)=>`Schritt ${i+1}: ${s}`),`Ergebnis: ${fa(L)}, Länge ${L.length}, Kopf ${L[0]}.`],'In einer verketteten Liste wird nur umgehängt (Zeiger ändern). „Hinter y einfügen“ bedeutet: direkt nach dem Knoten y; „Kopf“ ist das erste Element.','„Hinter“ und „vor“ werden verwechselt, oder die Länge wird nach dem Löschen nicht angepasst.','Schreibe die Liste nach jedem Schritt vollständig auf – nie mehrere Schritte im Kopf zusammenfassen.')}});
const DSL=[['Zugriff auf A[i] in einem Array','Θ(1)','Ein Array erlaubt direkten Zugriff über den Index (Adressberechnung).'],['Einfügen am Anfang eines Arrays (alle Elemente rutschen nach hinten)','Θ(n)','Es müssen alle n Elemente verschoben werden.'],['Einfügen am Kopf einer verketteten Liste','Θ(1)','Nur zwei Zeiger werden geändert, unabhängig von der Länge.'],['Suchen eines Schlüssels in einer unsortierten verketteten Liste (schlechtester Fall)','Θ(n)','Im schlechtesten Fall muss man die ganze Liste durchlaufen.'],['Löschen eines bekannten Knotens in einer doppelt verketteten Liste','Θ(1)','Mit Zeigern auf Vorgänger und Nachfolger genügt ein lokales Umhängen.'],['PUSH oder POP bei einem Stack im Array','Θ(1)','Es ändert sich nur S.top und eine Zelle.'],['ENQUEUE oder DEQUEUE bei einer Queue als Ringpuffer','Θ(1)','Nur ein Index (head bzw. tail) wird verschoben.'],['Binäre Suche in einem sortierten Array','Θ(lg n)','In jedem Schritt wird der Suchbereich halbiert.'],['Suchen in einem unsortierten Array (schlechtester Fall)','Θ(n)','Alle Elemente müssen geprüft werden.'],['Maximum eines unsortierten Feldes bestimmen','Θ(n)','Jedes Element muss mindestens einmal angeschaut werden.']];
// M
T('ds-laufzeit','ds','Laufzeit von Datenstruktur-Operationen',2,2.5,4,r=>{const s=r.smp(DSL,5),O=['Θ(1)','Θ(lg n)','Θ(n)','Θ(n lg n)','Θ(n²)'];
 return{intro:'Welche Laufzeit hat die Operation im schlechtesten Fall (n Elemente)? Ordnen Sie jeder Operation die passende Θ-Klasse zu.',fields:s.map((x,i)=>sel('f'+i,x[0],O,x[1])),
 exp:E(s.map(x=>`${x[0]}: **${x[1]}** – ${x[2]}`),'Konstante Zeit Θ(1) bedeutet: unabhängig von n. Θ(n): jedes Element wird angefasst. Θ(lg n): der Suchraum wird jeweils halbiert.','Θ(1) wird für alles angenommen, bei dem „nur ein Element“ betroffen ist – das stimmt nur, wenn man dieses Element direkt erreicht (Array-Index, Zeiger).','Frage: Muss ich alle Elemente anfassen (n), halbiere ich (lg n) oder gehe ich direkt hin (1)?')}});
TM._h={num,sel,arr,chk,rad,txt,E,fa,T,THETA,lg2,mcFrom,tfFields,tfSteps};

})();
