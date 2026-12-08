(function(){
/* ===== Klausur-Generator · Pool Teil A: Grundlagen, Zeichnungen, Sortieren, Suchen ===== */
const KG=window.KG={POOL:[],GEN:{}};
KG.RNG=function(seed){let s=seed>>>0;const n=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
 const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(n()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 return{n,i:(a,b)=>a+Math.floor(n()*(b-a+1)),p:a=>a[Math.floor(n()*a.length)],sh,smp:(a,k)=>sh(a).slice(0,k),f:()=>n()}};
const R_=s=>'⟦r:'+s+'⟧',G_=s=>'⟦g:'+s+'⟧',M_=s=>'⟦m:'+s+'⟧';
KG.R_=R_;KG.G_=G_;
const fa=a=>'['+a.join(', ')+']';
const def=(m,g)=>{m.gen=g;KG.POOL.push(m);KG.GEN[m.id]=m};
const lg2=n=>Math.round(Math.log2(n));
/* ---------- SVG-Zeichnungen ---------- */
KG.svgTree=function(root,o){o=o||{};const pos=[];let cx=0;const walk=(n,d)=>{if(!n)return;walk(n.l,d+1);n.x=cx++;n.d=d;pos.push(n);walk(n.r,d+1)};walk(root,0);
 const SX=o.sx||44,W=Math.max(120,cx*SX+20),H=(Math.max(...pos.map(n=>n.d))+1)*50+16;let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" font-family="Helvetica,Arial,sans-serif"><rect width="${W}" height="${H}" fill="#fff"/>`;
 const X=n=>n.x*SX+32,Y=n=>n.d*50+26,RR=n=>Math.max(16,String(n.k).length*4.3+7);
 pos.forEach(n=>{[n.l,n.r].forEach(c=>{if(c){s+=`<line x1="${X(n)}" y1="${Y(n)}" x2="${X(c)}" y2="${Y(c)}" stroke="#444" stroke-width="1.4"/>`;if(c.eb!==undefined)s+=`<text x="${(X(n)+X(c))/2+(c.x<n.x?-9:9)}" y="${(Y(n)+Y(c))/2}" text-anchor="middle" font-size="11" font-weight="bold" fill="#c8102e">${c.eb}</text>`}})});
 pos.forEach(n=>{s+=`<circle cx="${X(n)}" cy="${Y(n)}" r="${RR(n)}" fill="${n.hi?'#ffe9ec':'#fff'}" stroke="${n.hi?'#c8102e':'#222'}" stroke-width="1.5"/><text x="${X(n)}" y="${Y(n)+4.5}" text-anchor="middle" font-size="13" fill="#111">${n.k}</text>`;if(o.bal)s+=`<text x="${X(n)+17}" y="${Y(n)-12}" font-size="10" fill="#1a64c8">${n.bal||0}</text>`});
 return s+'</svg>'};
KG.svgGraph=function(nodes,edges,o){o=o||{};const n=nodes.length,W=o.W||300,H=o.H||240,cx=W/2,cy=H/2,rx=W/2-34,ry=H/2-30;
 /* Kreuzungsarme Anordnung auf dem Kreis: beste Permutation der Plätze suchen */
 const cross=sl=>{let c=0;for(let x=0;x<edges.length;x++)for(let y=x+1;y<edges.length;y++){const [a,b]=[edges[x][0],edges[x][1]],[d,e]=[edges[y][0],edges[y][1]];if(a===d||a===e||b===d||b===e)continue;let p=[sl[a],sl[b]].sort((u,v)=>u-v),q1=sl[d],q2=sl[e];const inside=v=>v>p[0]&&v<p[1];if(inside(q1)!==inside(q2))c++}return c};
 let slot=nodes.map((_,i)=>i);if(n>3&&n<=8&&edges.length>3&&!o.fixed){let best=cross(slot);const arr=slot.slice(1),res=[];const perm=(k)=>{if(best===0)return;if(k===arr.length){const sl=[0,...arr.map(x=>x)];const pos=Array(n);sl.forEach((nd,i)=>pos[nd]=i);const c=cross(pos);if(c<best){best=c;slot=pos.slice()}return}for(let i=k;i<arr.length;i++){[arr[k],arr[i]]=[arr[i],arr[k]];perm(k+1);[arr[k],arr[i]]=[arr[i],arr[k]]}};perm(0)}
 const P=nodes.map((_,i)=>{const a=-Math.PI/2+2*Math.PI*slot[i]/n;return[cx+rx*Math.cos(a),cy+ry*Math.sin(a)]});
 let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" font-family="Helvetica,Arial,sans-serif"><rect width="${W}" height="${H}" fill="#fff"/><defs><marker id="ar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#444"/></marker><marker id="ard" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#c8102e"/></marker></defs>`;
 const LB=[];edges.forEach(e=>{const [u,v,w]=e,a=P[u],b=P[v],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,hi=o.hi&&o.hi.has(u+'-'+v)||o.hi&&!o.dir&&o.hi.has(v+'-'+u);const x1=a[0]+ux*17,y1=a[1]+uy*17,x2=b[0]-ux*(o.dir?19:17),y2=b[1]-uy*(o.dir?19:17);
  s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${hi?'#c8102e':'#444'}" stroke-width="${hi?2.6:1.4}"${o.dir?` marker-end="url(#${hi?'ard':'ar'})"`:''}/>`;
  if(w!==undefined){let best=null;for(const t of [.5,.36,.64,.26,.74,.18,.82]){const mx=a[0]+dx*t-uy*8,my=a[1]+dy*t+ux*8;if(!LB.some(p=>Math.hypot(p[0]-mx,p[1]-my)<17)&&!P.some(p=>Math.hypot(p[0]-mx,p[1]-my)<22)){best=[mx,my];break}}if(!best){const t=.5;best=[a[0]+dx*t-uy*8,a[1]+dy*t+ux*8]}LB.push(best);const [mx,my]=best;s+=`<rect x="${mx-8}" y="${my-8}" width="16" height="14" fill="#fff"/><text x="${mx}" y="${my+3.5}" text-anchor="middle" font-size="11.5" fill="#1a64c8" font-weight="bold">${w}</text>`}});
 P.forEach((p,i)=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="16" fill="#fff" stroke="#222" stroke-width="1.5"/><text x="${p[0]}" y="${p[1]+4.5}" text-anchor="middle" font-size="13" fill="#111">${nodes[i]}</text>`});
 return s+'</svg>'};
KG.pad=(v,w)=>String(v).padStart(w,' ');
/* ===== Woche 3: Sortieren ===== */
const distinct=(r,n,lo,hi)=>{const s=new Set();while(s.size<n)s.add(r.i(lo,hi));return r.sh([...s])};
/* Gemeinsame Hilfsfunktionen für alle Aufgabenpools (früher in jeder Pool-Datei einzeln kopiert) */
KG.fa=fa;KG.def=def;KG.distinct=distinct;
def({id:'insertion',wk:1,topic:'Insertion-Sort',name:'Insertion-Sort von Hand ausführen',d:2,pmin:6,pmax:10,grp:'sort'},r=>{
 const n=r.i(6,7),A=distinct(r,n,1,40);const a=A.slice(),st=[];let cmp=0,mv=0;
 for(let j=1;j<n;j++){const key=a[j];let i=j-1;while(i>=0){cmp++;if(a[i]>key){a[i+1]=a[i];i--;mv++}else break}a[i+1]=key;st.push('j = '+j+':  '+fa(a))}
 const code='INSERTION-SORT(A, n)\nfor j = 1 to n-1\n    key = A[j]\n    i = j - 1\n    while i >= 0 and A[i] > key\n        A[i+1] = A[i]\n        i = i - 1\n    A[i+1] = key';
 return{dbg:{A,fin:a.slice(),cmp,mv},key:'ins'+A,intro:`Gegeben ist der folgende Pseudocode (Felder beginnen bei Index 0). Er wird mit A = ${fa(A)} und n = ${n} aufgerufen.`,code,subs:[
 {w:4,q:'Geben Sie den Inhalt des Feldes A am Ende jedes Durchlaufs der äußeren for-Schleife an (nach `A[i+1] = key`).',sp:8,solCode:st.join('\n'),exp:G_('Vor jedem Durchlauf ist der linke Teil A[0..j-1] bereits sortiert. Das Element key wird so weit nach links geschoben, bis ein Element steht, das nicht größer ist.'),rub:[['je Durchlauf korrekter Zwischenzustand',n-1]]},
 {w:2,q:`Wie oft wird die Bedingung \`A[i] > key\` ausgewertet (nur Auswertungen mit i ≥ 0 zählen)? Wie viele Verschiebungen \`A[i+1] = A[i]\` finden insgesamt statt?`,sp:4,sol:`Vergleiche: ${R_(cmp)}, Verschiebungen: ${R_(mv)}`,exp:G_('Pro Durchlauf gilt: Vergleiche = Verschiebungen + 1, außer wenn key ganz nach vorn wandert (dann i = -1 und es gibt keinen letzten Vergleich). Die Verschiebungen entsprechen der Anzahl der Inversionen.'),rub:[['Vergleiche',1],['Verschiebungen',1]]},
 {w:2,q:'Nennen Sie die Laufzeit von Insertion-Sort im besten und im schlechtesten Fall mit je einer Eingabe, die diesen Fall erzeugt.',sp:4,sol:`Bester Fall ${R_('Θ(n)')}: bereits aufsteigend sortiertes Feld (jeweils nur ein Vergleich). Schlechtester Fall ${R_('Θ(n²)')}: absteigend sortiertes Feld (jedes Element wandert ganz nach vorn).`,exp:G_('Die innere Schleife läuft so oft, wie es Inversionen gibt. Sortiert: 0 Inversionen. Umgekehrt sortiert: n(n-1)/2 Inversionen.'),rub:[['Bester Fall mit Eingabe',1],['Schlechtester Fall mit Eingabe',1]]}]}});
def({id:'selection',wk:3,topic:'Selection-Sort',name:'Selection-Sort von Hand ausführen',d:1,pmin:5,pmax:8,grp:'sort'},r=>{
 const n=r.i(6,7),A=distinct(r,n,1,40),a=A.slice(),st=[];let sw=0;
 for(let i=0;i<n-1;i++){let m=i;for(let j=i+1;j<n;j++)if(a[j]<a[m])m=j;if(m!==i){[a[i],a[m]]=[a[m],a[i]];sw++}st.push(`i = ${i}: Minimum an Index ${m}, danach ${fa(a)}`)}
 const code='SELECTION-SORT(A, n)\nfor i = 0 to n-2\n    min = i\n    for j = i+1 to n-1\n        if A[j] < A[min]\n            min = j\n    exchange A[i] with A[min]';
 return{dbg:{A,fin:a.slice(),sw},key:'sel'+A,intro:`Der folgende Pseudocode wird mit A = ${fa(A)} und n = ${n} aufgerufen.`,code,subs:[
 {w:4,q:'Geben Sie für jeden Durchlauf der äußeren Schleife den Index des gefundenen Minimums und das Feld nach dem Tausch an.',sp:8,solCode:st.join('\n'),exp:G_('Ab Index i wird das kleinste Element gesucht und mit A[i] getauscht. Danach ist A[0..i] endgültig sortiert.'),rub:[['je Durchlauf Minimum-Index und Zustand',n-1]]},
 {w:2,q:'Wie viele Elementvergleiche `A[j] < A[min]` führt der Algorithmus insgesamt aus? Wie viele Vertauschungen mit sich selbst (i = min) kommen vor?',sp:4,sol:`Vergleiche: ${R_((n-1)*n/2)} (unabhängig von der Eingabe), Selbsttausch: ${R_(n-1-sw)}`,exp:G_(`Die innere Schleife vergleicht (n-1)+(n-2)+...+1 = n(n-1)/2 = ${(n-1)*n/2} Mal. Echte Tauschvorgänge: ${sw} von ${n-1} Durchläufen.`),rub:[['Vergleiche',1],['Selbsttausch',1]]},
 {w:2,q:'Ist die Laufzeit von Selection-Sort im besten Fall besser als im schlechtesten Fall? Begründen Sie kurz.',sp:3,sol:`Nein, in beiden Fällen ${R_('Θ(n²)')}.`,exp:G_('Die Zahl der Vergleiche hängt nicht von der Eingabe ab; auch ein sortiertes Feld wird komplett durchsucht.'),rub:[['Aussage Θ(n²) in beiden Fällen',1],['Begründung',1]]}]}});
def({id:'bubble',wk:3,topic:'Bubble-Sort',name:'Bubble-Sort: Durchläufe und Vertauschungen',d:1,pmin:5,pmax:8,grp:'sort'},r=>{
 const n=r.i(6,7),A=distinct(r,n,1,40),a=A.slice(),st=[];let tot=0,pass=0,swapped=true;
 while(swapped){swapped=false;let c=0;for(let i=0;i<n-1-pass;i++)if(a[i]>a[i+1]){[a[i],a[i+1]]=[a[i+1],a[i]];swapped=true;c++}tot+=c;pass++;st.push(`Durchlauf ${pass}: ${fa(a)}  (${c} Vertauschungen)`)}
 const code='BUBBLE-SORT(A, n)\nfor p = 0 to n-2\n    swapped = false\n    for i = 0 to n-2-p\n        if A[i] > A[i+1]\n            exchange A[i] with A[i+1]\n            swapped = true\n    if not swapped\n        return';
 return{dbg:{A,fin:a.slice(),tot,pass},key:'bub'+A,intro:`Der folgende Pseudocode wird mit A = ${fa(A)} und n = ${n} aufgerufen.`,code,subs:[
 {w:4,q:'Geben Sie das Feld nach jedem Durchlauf der äußeren Schleife und die Zahl der Vertauschungen in diesem Durchlauf an.',sp:8,solCode:st.join('\n'),exp:G_('In jedem Durchlauf wandert das größte noch nicht einsortierte Element ganz nach rechts. Der Durchlauf ohne Vertauschung beendet die Schleife.'),rub:[['je Durchlauf Zustand und Anzahl',pass]]},
 {w:2,q:'Wie viele Durchläufe der äußeren Schleife werden insgesamt ausgeführt (inklusive eines letzten Durchlaufs ohne Vertauschung, falls er stattfindet)? Wie viele Vertauschungen insgesamt?',sp:3,sol:`Durchläufe: ${R_(pass)}, Vertauschungen insgesamt: ${R_(tot)}`,exp:G_('Die Gesamtzahl der Vertauschungen entspricht der Anzahl der Inversionen im Eingabefeld, denn jede Vertauschung beseitigt genau eine Inversion.'),rub:[['Durchläufe',1],['Vertauschungen',1]]},
 {w:2,q:'Bei welcher Eingabe ist Bubble-Sort mit dem Flag `swapped` am schnellsten, und welche Laufzeit ergibt sich?',sp:3,sol:`Bereits sortierte Eingabe: nur ein Durchlauf, Laufzeit ${R_('Θ(n)')}.`,exp:G_('Ohne Vertauschung bricht der Algorithmus nach dem ersten Durchlauf ab.'),rub:[['sortierte Eingabe',1],['Θ(n)',1]]}]}});
def({id:'merge',wk:1,topic:'Merge-Sort',name:'Merge-Sort: Teilen und Mischen',d:2,pmin:6,pmax:10,grp:'sort'},r=>{
 const n=r.p([7,8]),A=distinct(r,n,1,50),a=A.slice(),log=[];let calls=0,merges=0;
 const ms=(l,h)=>{calls++;if(l>=h)return;const m=Math.floor((l+h)/2);ms(l,m);ms(m+1,h);const L=a.slice(l,m+1),Rr=a.slice(m+1,h+1);let i=0,j=0,k=l;while(i<L.length&&j<Rr.length)a[k++]=L[i]<=Rr[j]?L[i++]:Rr[j++];while(i<L.length)a[k++]=L[i++];while(j<Rr.length)a[k++]=Rr[j++];merges++;log.push(`MERGE(${l}, ${m}, ${h}):  ${fa(L)} und ${fa(Rr)}  ->  ${fa(a.slice(l,h+1))}`)};
 ms(0,n-1);
 return{dbg:{A,fin:a.slice(),calls,merges},key:'mer'+A,intro:`MERGE-SORT(A, l, h) teilt das Teilfeld A[l..h] bei m = ⌊(l+h)/2⌋, sortiert beide Hälften rekursiv und mischt sie mit MERGE(A, l, m, h). Der Aufruf MERGE-SORT(A, 0, ${n-1}) erfolgt mit A = ${fa(A)}.`,subs:[
 {w:5,q:'Geben Sie alle MERGE-Aufrufe in der Reihenfolge ihrer Ausführung an, jeweils mit den Parametern (l, m, h) und dem Ergebnis des gemischten Teilfeldes.',sp:10,solCode:log.join('\n'),exp:G_('Die Rekursion teilt zuerst immer die linke Hälfte, bis nur ein Element übrig ist (das ist schon sortiert). Gemischt wird erst auf dem Rückweg, von unten nach oben.'),rub:[['je MERGE-Aufruf korrekt',merges]]},
 {w:2,q:'Wie viele Aufrufe von MERGE-SORT (einschließlich des ersten) und wie viele Aufrufe von MERGE finden insgesamt statt?',sp:3,sol:`MERGE-SORT: ${R_(calls)} Aufrufe, MERGE: ${R_(merges)} Aufrufe`,exp:G_('Der Rekursionsbaum hat 2n-1 Knoten (Aufrufe) und n-1 innere Knoten (Merge-Schritte).'),rub:[['MERGE-SORT-Aufrufe',1],['MERGE-Aufrufe',1]]},
 {w:2,q:'Geben Sie die Rekurrenz für die Laufzeit von Merge-Sort an und lösen Sie sie asymptotisch.',sp:5,sol:`T(n) = 2·T(n/2) + Θ(n)  ⇒  ${R_('T(n) = Θ(n lg n)')}`,exp:G_('Zwei Teilprobleme halber Größe, das Mischen kostet linear viel. Im Rekursionsbaum gibt es ⌈lg n⌉ Ebenen, auf jeder Ebene fallen insgesamt Θ(n) Kosten an: Θ(n lg n).'),rub:[['Rekurrenz',1],['Lösung Θ(n lg n)',1]]}]}});
def({id:'partition',wk:5,topic:'Quicksort / PARTITION',name:'PARTITION von Hand ausführen',d:3,pmin:7,pmax:11,grp:'sort'},r=>{
 const n=r.i(7,8),A=distinct(r,n,1,40),p=0,rr=n-1,x=A[rr];let i=p-1;
 const b=A.slice();const rows2=[];for(let j=p;j<rr;j++){const v=b[j];let act=v<=x;if(act){i++;[b[i],b[j]]=[b[j],b[i]]}rows2.push(`j = ${j}: A[j] = ${v} ${act?'<=':'> '} ${x}  ->  i = ${i}  ${fa(b)}`)}
 [b[i+1],b[rr]]=[b[rr],b[i+1]];const q=i+1;
 const code='PARTITION(A, p, r)\nx = A[r]\ni = p - 1\nfor j = p to r - 1\n    if A[j] <= x\n        i = i + 1\n        exchange A[i] with A[j]\nexchange A[i+1] with A[r]\nreturn i + 1';
 return{dbg:{A,fin:b.slice(),q,x},key:'par'+A,intro:`Es wird PARTITION(A, 0, ${rr}) mit A = ${fa(A)} aufgerufen (Pivot ist das letzte Element).`,code,subs:[
 {w:5,q:'Geben Sie für jeden Schleifendurchlauf (j) den Vergleich, den neuen Wert von i und das Feld nach dem Durchlauf an.',sp:9,solCode:rows2.join('\n'),exp:G_(`Das Pivot ist x = ${x}. Alles bis Index i ist <= Pivot. Ist A[j] <= x, wird i erhöht und A[j] nach A[i] getauscht, sonst bleibt alles stehen.`),rub:[['je Durchlauf korrekt',rr]]},
 {w:2,q:'Welches Feld und welchen Rückgabewert liefert PARTITION?',sp:3,sol:`A = ${R_(fa(b))}, Rückgabewert ${R_(q)}`,exp:G_(`Zuletzt wird das Pivot mit A[i+1] getauscht und landet auf seinem endgültigen Platz ${q}. Links davon stehen kleinere, rechts davon größere Elemente.`),rub:[['Feld',1],['Rückgabewert',1]]},
 {w:2,q:'Auf welche Teilfelder ruft QUICKSORT sich anschließend rekursiv auf? Welche Eingabe führt zum Laufzeit-Worst-Case Θ(n²)?',sp:4,sol:`QUICKSORT(A, 0, ${q-1}) und QUICKSORT(A, ${q+1}, ${rr}).  Worst Case: ${R_('bereits sortierte (oder umgekehrt sortierte) Eingabe')}.`,exp:G_('Bei sortierter Eingabe ist das Pivot immer das größte Element; die Aufteilung ist dann n-1 : 0 und die Rekursionstiefe wird n.'),rub:[['beide Teilfelder',1],['Worst-Case-Eingabe',1]]}]}});
def({id:'heapbuild',wk:6,topic:'Heap',name:'Max-Heap aufbauen',d:2,pmin:6,pmax:10,grp:'heap'},r=>{
 const n=r.i(7,9),A=distinct(r,n,1,60),a=A.slice(),st=[];
 const heapify=(i,sz)=>{let big=i;const l=2*i+1,rt=2*i+2;if(l<sz&&a[l]>a[big])big=l;if(rt<sz&&a[rt]>a[big])big=rt;if(big!==i){[a[i],a[big]]=[a[big],a[i]];heapify(big,sz)}};
 for(let i=Math.floor(n/2)-1;i>=0;i--){heapify(i,n);st.push(`MAX-HEAPIFY(A, ${i}):  ${fa(a)}`)}
 const b=a.slice();const last=b[n-1];b[0]=b[n-1];b.length=n-1;const mx=a[0];
 const h2=(i,sz)=>{let big=i;const l=2*i+1,rt=2*i+2;if(l<sz&&b[l]>b[big])big=l;if(rt<sz&&b[rt]>b[big])big=rt;if(big!==i){[b[i],b[big]]=[b[big],b[i]];h2(big,sz)}};h2(0,n-1);
 const i0=r.i(1,n-1);
 return{dbg:{A,heap:a.slice(),mx,after:b.slice()},key:'hb'+A,intro:`Das Feld A = ${fa(A)} (Index ab 0) soll mit BUILD-MAX-HEAP in einen Max-Heap umgewandelt werden. Dazu wird MAX-HEAPIFY(A, i) für i = ⌊n/2⌋-1 bis 0 aufgerufen. Kinder von Knoten i: 2i+1 und 2i+2.`,subs:[
 {w:2,q:`Geben Sie Elternknoten, linkes und rechtes Kind des Index ${i0} an.`,sp:2,sol:`Eltern: ${R_(Math.floor((i0-1)/2))}, links: ${R_(2*i0+1)}, rechts: ${R_(2*i0+2)}${2*i0+1>=n?' (existiert nicht, da n = '+n+')':2*i0+2>=n?' (rechtes Kind existiert nicht)':''}`,exp:G_('Eltern = ⌊(i-1)/2⌋, links = 2i+1, rechts = 2i+2 (bei Indexbeginn 0). Kinder mit Index >= n gibt es nicht.'),rub:[['Eltern',1],['Kinder',1]]},
 {w:5,q:'Führen Sie BUILD-MAX-HEAP aus und geben Sie das Feld nach jedem MAX-HEAPIFY-Aufruf an.',sp:7,solCode:st.join('\n'),exp:G_(`Es wird von unten nach oben gearbeitet: Die Blätter sind schon Heaps, deshalb beginnt man bei i = ⌊n/2⌋-1 = ${Math.floor(n/2)-1}. Bei jedem Aufruf sinkt das Element so lange, bis beide Kinder kleiner sind.`),rub:[['je Aufruf korrekt',st.length]]},
 {w:3,q:'Führen Sie nun EXTRACT-MAX aus (Wurzel entfernen, letztes Element an die Wurzel, Heapgröße um 1 verringern, MAX-HEAPIFY(A, 0)). Welcher Wert wird zurückgegeben und wie sieht der Heap aus?',sp:4,sol:`Rückgabe ${R_(mx)}, Heap: ${R_(fa(b))}`,exp:G_(`Das letzte Element (${last}) wird an die Wurzel gesetzt und sinkt anschließend ab, bis die Heap-Eigenschaft wieder gilt.`),rub:[['Rückgabewert',1],['Heap',2]]}]}});
def({id:'binsearch',wk:4,topic:'Binäre Suche',name:'Binäre Suche nachvollziehen',d:1,pmin:5,pmax:8,grp:'search'},r=>{
 const n=r.i(11,14),A=distinct(r,n,1,90).sort((x,y)=>x-y),found=r.n()<.6,x=found?r.p(A):(()=>{let v;do v=r.i(1,95);while(A.includes(v));return v})();
 let l=0,h=n-1,res=-1;const rows=[];while(l<=h){const m=Math.floor((l+h)/2);const c=A[m]===x?'=':A[m]<x?'<':'>';rows.push({l,h,m,c});if(A[m]===x){res=m;break}if(A[m]<x)l=m+1;else h=m-1}
 const code='BINARY-SEARCH(A, n, x)\nl = 0\nh = n - 1\nwhile l <= h\n    m = floor((l + h) / 2)\n    if A[m] == x\n        return m\n    else if A[m] < x\n        l = m + 1\n    else\n        h = m - 1\nreturn -1';
 return{dbg:{A,x,res,steps:rows.length},key:'bs'+A+x,intro:`Gegeben ist das sortierte Feld A = ${fa(A)} mit n = ${n}. Es wird BINARY-SEARCH(A, ${n}, ${x}) aufgerufen.`,code,subs:[
 {w:4,q:'Geben Sie für jeden Schleifendurchlauf die Werte l, h und m sowie das Ergebnis des Vergleichs von A[m] mit x an.',sp:7,solTbl:{head:['Durchlauf','l','h','m','A[m]','Vergleich mit '+x],rows:rows.map((o,i)=>[i+1,o.l,o.h,o.m,A[o.m],A[o.m]===x?'gleich':A[o.m]<x?'kleiner':'größer'])},exp:G_('In jedem Schritt wird der mittlere Index geprüft; je nach Vergleich fällt die linke oder die rechte Hälfte weg.'),rub:[['je Durchlauf korrekt',rows.length]]},
 {w:1,q:'Welchen Wert gibt der Algorithmus zurück?',sp:2,sol:'Rückgabewert: '+R_(res),exp:G_(found?'Das gesuchte Element wurde bei diesem Index gefunden.':'Das Element ist nicht enthalten; l überholt h, die Schleife endet und -1 wird zurückgegeben.'),rub:[['Rückgabewert',1]]},
 {w:2,q:`Wie viele Schleifendurchläufe sind bei n = ${n} höchstens nötig? Welche Laufzeitklasse folgt?`,sp:3,sol:`Höchstens ⌊lg ${n}⌋ + 1 = ${R_(Math.floor(Math.log2(n))+1)} Durchläufe, also ${R_('Θ(lg n)')} im schlechtesten Fall.`,exp:G_('Der Suchbereich halbiert sich in jedem Durchlauf, bis er leer ist.'),rub:[['Anzahl',1],['Laufzeitklasse',1]]}]}});
def({id:'heapins',wk:6,topic:'Heap',name:'Einfügen in einen Max-Heap',d:2,pmin:5,pmax:8,grp:'heap'},r=>{
 const n=r.i(5,6),K=distinct(r,n,1,60),a=[],st=[];
 K.forEach(k=>{a.push(k);let i=a.length-1;while(i>0&&a[Math.floor((i-1)/2)]<a[i]){const p=Math.floor((i-1)/2);[a[i],a[p]]=[a[p],a[i]];i=p}st.push(`INSERT(${k}):  ${fa(a)}`)});
 return{dbg:{K,fin:a.slice()},key:'hi'+K,intro:`Ein anfangs leerer Max-Heap (Array, Index ab 0) wird durch Einfügen (INSERT: ans Ende anhängen, dann solange mit dem Elternknoten tauschen, bis die Heap-Eigenschaft gilt) der Schlüssel ${K.join(', ')} in dieser Reihenfolge aufgebaut.`,subs:[
 {w:4,q:'Geben Sie das Array nach jedem Einfügen an.',sp:7,solCode:st.join('\n'),exp:G_('Das neue Element startet als Blatt und steigt auf, solange es größer als sein Elternknoten ist (Eltern = ⌊(i-1)/2⌋).'),rub:[['je Einfügen korrekt',n]]},
 {w:2,q:'Welche Laufzeit hat ein einzelnes INSERT im Heap mit n Elementen im schlechtesten Fall? Begründen Sie.',sp:3,sol:`${R_('Θ(lg n)')}`,exp:G_('Das Element steigt höchstens bis zur Wurzel auf; ein Heap mit n Elementen hat Höhe ⌊lg n⌋.'),rub:[['Θ(lg n)',1],['Begründung (Höhe)',1]]}]}});
})();
