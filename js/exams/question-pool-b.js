(function(){const KG=window.KG;
/* ===== Klausur-Generator · Pool Teil B: Laufzeit, Rekurrenz, Strings, Hashing, Bäume, Graphen ===== */
(function(){
const {R_,G_,RNG,fa,def,distinct}=KG;
/* ===== Woche 2: Laufzeit ===== */
const LOOPS=[
 {c:['for i = 1 to n','    for j = 1 to i','        x = x + 1'],f:n=>{let x=0;for(let i=1;i<=n;i++)for(let j=1;j<=i;j++)x++;return x},cls:'Θ(n²)',cf:'n(n+1)/2',ex:'Die innere Schleife läuft i-mal: 1 + 2 + ... + n = n(n+1)/2.'},
 {c:['for i = 1 to n-1','    for j = i+1 to n','        x = x + 1'],f:n=>{let x=0;for(let i=1;i<=n-1;i++)for(let j=i+1;j<=n;j++)x++;return x},cls:'Θ(n²)',cf:'n(n-1)/2',ex:'Die innere Schleife läuft (n-i)-mal: (n-1) + (n-2) + ... + 1 = n(n-1)/2.'},
 {c:['i = n','while i >= 1','    x = x + 1','    i = i div 2'],f:n=>{let x=0,i=n;while(i>=1){x++;i=Math.floor(i/2)}return x},cls:'Θ(lg n)',cf:'⌊lg n⌋ + 1',ex:'i wird in jedem Durchlauf halbiert; für n = 2^k sind es k+1 Durchläufe.'},
 {c:['for i = 1 to n','    j = 1','    while j <= n','        x = x + 1','        j = 2 * j'],f:n=>{let x=0;for(let i=1;i<=n;i++){let j=1;while(j<=n){x++;j*=2}}return x},cls:'Θ(n lg n)',cf:'n·(⌊lg n⌋ + 1)',ex:'Die äußere Schleife läuft n-mal, die innere (j verdoppelt sich) ⌊lg n⌋+1-mal.'},
 {c:['for i = 1 to n','    for j = 1 to n','        for k = 1 to 2','            x = x + 1'],f:n=>{let x=0;for(let i=1;i<=n;i++)for(let j=1;j<=n;j++)for(let k=1;k<=2;k++)x++;return x},cls:'Θ(n²)',cf:'2n²',ex:'n · n · 2 Durchläufe; der konstante Faktor 2 verschwindet in Θ.'},
 {c:['for i = 1 to n','    x = x + 1','for j = 1 to n','    for k = 1 to 3','        x = x + 1'],f:n=>{let x=0;for(let i=1;i<=n;i++)x++;for(let j=1;j<=n;j++)for(let k=1;k<=3;k++)x++;return x},cls:'Θ(n)',cf:'n + 3n = 4n',ex:'Die beiden Schleifen laufen hintereinander (Summe, kein Produkt): n + 3n = 4n.'}];
def({id:'loops',wk:2,topic:'Laufzeit von Schleifen',name:'Schleifen zählen und Laufzeit bestimmen',d:2,pmin:6,pmax:9,grp:'lz'},r=>{
 const idx=r.sh([0,1,2,3,4,5]).slice(0,2),n0=r.p([8,16]);
 const subs=[];idx.forEach((k,j)=>{const L=LOOPS[k],lab='AB'[j],nn=k===2||k===3?n0:r.p([6,7,8,10,12]);const v=L.f(nn);
  subs.push({w:3,q:`Wie oft wird die Anweisung \`x = x + 1\` in Programm ${lab} für n = ${nn} ausgeführt?`,pre:{lab,code:L.c.join('\n')},sp:2,sol:`Programm ${lab}: ${R_(v)}`,exp:G_(`${L.ex} Allgemein ${L.cf}; für n = ${nn} ergibt das ${v}.`),rub:[['Ansatz (Summe/Produkt)',1],['Zahlenwert',2]]});
  subs.push({w:1,q:`Geben Sie die Laufzeit von Programm ${lab} in Θ-Notation an.`,sp:1,tiny:true,sol:`Programm ${lab}: ${R_(L.cls)}`,exp:G_('Konstante Faktoren und Terme niedrigerer Ordnung werden weggelassen.'),rub:[['Θ-Klasse',1]]})});
 return{dbg:{idx,vals:idx.map((k,j)=>subs[2*j].sol)},key:'loops'+idx+n0,intro:'Gegeben sind zwei Programmfragmente. Die Variable x ist am Anfang 0. Ganzzahldivision wird mit `div` geschrieben.',progs:idx.map((k,j)=>({lab:'AB'[j],code:LOOPS[k].c.join('\n')})),subs}});
const REC=[[2,2,1],[4,2,1],[1,2,0],[2,2,2],[3,3,1],[8,2,2],[2,4,1],[9,3,2]];
const recSol=(a,b,k)=>{const c=Math.log(a)/Math.log(b);const e=Math.abs(c-k)<1e-9?0:c<k?1:-1;return{c,e}};
def({id:'master',wk:4,topic:'Rekursionsgleichungen (Rekursionsbaum)',name:'Rekursionsgleichung mit dem Rekursionsbaum lösen',d:2,pmin:6,pmax:9,grp:'lz'},r=>{
 const [a,b,k]=r.p(REC);const{c,e}=recSol(a,b,k);const cs=Math.abs(c-Math.round(c))<1e-9?String(Math.round(c)):c.toFixed(2);
 const fn=k===0?'1':k===1?'n':'n²';
 const res=e===0?(k===0?'Θ(lg n)':k===1?'Θ(n lg n)':'Θ(n'+(k===2?'²':'')+' lg n)'):e===1?(k===1?'Θ(n)':k===2?'Θ(n²)':'Θ(n^'+k+')'):'Θ(n^'+cs+')';
 const T=n=>n<=1?1:a*T(n/b)+Math.pow(n,k);const nn=Math.pow(b,3),lv=[0,1,2].map(i=>Math.pow(a,i)*Math.pow(nn/Math.pow(b,i),k));const leaves=Math.pow(a,3);
 const caseTxt=e===0?'Alle Ebenen kosten gleich viel (n^'+cs+' je Ebene); es gibt lg n Ebenen, also kommt ein Faktor lg n hinzu.':e===1?'Die Arbeit pro Ebene wächst nach oben: die Wurzel (Ebene 0) dominiert, T(n) = Θ(f(n)).':'Die Arbeit pro Ebene wächst nach unten: die Blätter dominieren, T(n) = Θ(n^(log_b a)) (Anzahl der Blätter).';
 const resFinal=e===-1?`Θ(n^${cs})`:res;
 return{dbg:{a,b,k,res:resFinal,Tn:T(nn),nn},key:'mst'+a+b+k,intro:`Für die Laufzeit eines rekursiven Algorithmus gilt T(n) = ${a}·T(n/${b}) + ${fn} für n > 1 und T(1) = 1.`,subs:[
 {w:2,q:`Zeichnen Sie den Rekursionsbaum gedanklich: Wie viele Blätter hat er (n^(log_${b} ${a}) – berechnen Sie den Exponenten log_${b}(${a})) und wie verhält sich die Arbeit pro Ebene im Vergleich zu f(n) = ${fn}?`,sp:4,sol:`log_${b}(${a}) = ${R_(cs)}; ${e===0?'n^'+cs+' und f(n) wachsen gleich schnell':e===1?'f(n) wächst schneller als n^'+cs:'f(n) wächst langsamer als n^'+cs}`,exp:G_('Der Rekursionsbaum hat a^i Knoten auf Ebene i; die Blätter sind n^(log_b a) viele. Vergleiche deren Gesamtarbeit mit der Arbeit f(n) der Wurzel.'),rub:[['Logarithmus',1],['Vergleich',1]]},
 {w:2,q:'Welche Θ-Klasse ergibt sich? Begründen Sie, welche Ebenen dominieren.',sp:3,sol:`T(n) = ${R_(resFinal)}`,exp:G_(caseTxt),rub:[['dominierende Ebenen',1],['Lösung',1]]},
 {w:3,q:`Bestimmen Sie für n = ${nn} die Arbeit f(·) pro Rekursionsebene (Ebenen 0, 1, 2) sowie die Zahl der Blätter, und berechnen Sie T(${nn}).`,sp:6,sol:`Ebene 0: ${R_(lv[0])}; Ebene 1: ${R_(lv[1])}; Ebene 2: ${R_(lv[2])}; Blätter: ${R_(leaves)} · T(1) = ${R_(leaves)}\nT(${nn}) = ${R_(T(nn))}`,exp:G_(`Auf Ebene i gibt es ${a}^i Teilprobleme der Größe n/${b}^i. Summe = ${lv.join(' + ')} + ${leaves} = ${T(nn)}.`),rub:[['Ebenenwerte',1],['Blätter',1],['Summe T(n)',1]]}]}});
const FN=[['lg n',0],['√n',1],['n',2],['n lg n',3],['n²',4],['n³',5],['2ⁿ',6],['n!',7]];
def({id:'landau',wk:2,topic:'Wachstum von Funktionen / Landau-Notation',name:'Funktionen ordnen und Landau-Aussagen prüfen',d:1,pmin:5,pmax:8,grp:'lz'},r=>{
 const forms={0:['lg n','5·lg n','lg n + 7'],1:['√n','3√n'],2:['n','4n+10','100n'],3:['n lg n','2n lg n + n'],4:['n²','3n²+10n','n²/2'],5:['n³','n³ − 100n'],6:['2ⁿ','2ⁿ + n³'],7:['n!']};
 const ranks=r.smp([0,1,2,3,4,5,6,7],5).sort((a,b)=>a-b),fs=ranks.map(k=>({k,e:r.p(forms[k])}));const shuf=r.sh(fs);const ord=fs.map(f=>f.e);
 const pairs=[];const names=['O','Θ','Ω'];const used=new Set();while(pairs.length<3){const a=r.p(fs),b=r.p(fs),op=r.p(names);if(a===b&&op!=='Θ')continue;const kk=a.e+op+b.e;if(used.has(kk))continue;used.add(kk);const t=op==='O'?a.k<=b.k:op==='Θ'?a.k===b.k:a.k>=b.k;pairs.push({a:a.e,b:b.e,op,t})}
 return{key:'lan'+ord.join('|')+pairs.map(p=>p.a+p.op+p.b),intro:'Es geht um das asymptotische Wachstum von Funktionen für n → ∞.',subs:[
 {w:3,q:`Ordnen Sie die folgenden Funktionen aufsteigend nach ihrem asymptotischen Wachstum: ${shuf.map(f=>f.e).join(';  ')}.`,sp:3,sol:R_(ord.join('  ≺  ')),exp:G_('Faustregel: lg n ≺ Wurzel ≺ linear ≺ n lg n ≺ Polynome (höherer Grad später) ≺ exponentiell ≺ Fakultät. Konstanten und Terme niedrigerer Ordnung ändern die Klasse nicht.'),rub:[['vollständig richtige Reihenfolge',3]]},
 {w:3,q:'Entscheiden Sie jeweils, ob die Aussage wahr oder falsch ist:\n'+pairs.map((p,i)=>`(${i+1}) ${p.a} ∈ ${p.op}(${p.b})`).join('\n'),sp:4,sol:pairs.map((p,i)=>`(${i+1}) ${R_(p.t?'wahr':'falsch')}`).join('    '),exp:G_(pairs.map((p,i)=>`(${i+1}) ${p.op==='O'?'obere Schranke':p.op==='Ω'?'untere Schranke':'scharfe Schranke'}: '${p.a}' wächst ${p.t?(p.op==='Θ'?'genauso schnell wie':p.op==='O'?'höchstens so schnell wie':'mindestens so schnell wie'):(p.op==='O'?'schneller als':p.op==='Ω'?'langsamer als':'nicht gleich schnell wie')} '${p.b}'.`).join('\n')),rub:[['je Aussage',3]]}]}});
def({id:'faktor',wk:2,topic:'Wachstum der Laufzeit',name:'Laufzeit bei größerer Eingabe hochrechnen',d:2,pmin:5,pmax:8,grp:'lz'},r=>{
 const cl=r.sh([['n',n=>n,'Θ(n)'],['n lg n',n=>n*Math.log2(n),'Θ(n lg n)'],['n²',n=>n*n,'Θ(n²)'],['n³',n=>n*n*n,'Θ(n³)']]).slice(0,2);
 const subs=[];cl.forEach((c,j)=>{const n0=Math.pow(2,r.i(8,10)),f=r.p([2,4,8]),t0=r.p([10,20,40,50]),n1=n0*f,ratio=c[1](n1)/c[1](n0),t1=t0*ratio;const fmt=x=>Number.isInteger(x)?String(x):(Math.round(x*100)/100).toString().replace('.',',');
  subs.push({w:3,q:`Ein Algorithmus ${'AB'[j]} hat die Laufzeit ${c[2]}. Für n = ${n0} benötigt er ${t0} ms. Wie lange braucht er (ungefähr) für n = ${n1}? Geben Sie auch den Faktor an.`,sp:4,sol:`Faktor ${R_(fmt(ratio))}  ⇒  ${R_(fmt(t1)+' ms')}`,exp:G_(`Verhältnis = ${c[0]==='n lg n'?`(${n1} · lg ${n1}) / (${n0} · lg ${n0}) = ${n1}·${Math.log2(n1)} / ${n0}·${Math.log2(n0)}`:`(${n1}/${n0})^${c[0]==='n'?1:c[0]==='n²'?2:3} = ${f}^${c[0]==='n'?1:c[0]==='n²'?2:3}`} = ${fmt(ratio)}. Neue Zeit = ${t0} ms · ${fmt(ratio)} = ${fmt(t1)} ms.`),rub:[['Ansatz Verhältnis',1],['Faktor',1],['Zeit',1]]})});
 return{key:'fak'+cl.map(c=>c[2])+subs.map(s=>s.q),intro:'Die Laufzeit folgt genau dem angegebenen Wachstum (konstante Faktoren bleiben gleich, Terme niedrigerer Ordnung werden vernachlässigt).',subs}});
/* ===== Woche 7: Strings, Hashing ===== */
def({id:'horspool',wk:7,topic:'Horspool-Algorithmus',name:'Horspool-Algorithmus von Hand ausführen',d:3,pmin:8,pmax:12,grp:'string'},r=>{
 let P,T;const al='ABCD';for(let k=0;k<200;k++){const m=r.i(4,5);P=Array.from({length:m},()=>r.p(al.split(''))).join('');T=Array.from({length:r.i(14,17)},()=>r.p(al.split(''))).join('');if(new Set(P).size>=3&&(k>150||T.includes(P)))break}
 const m=P.length,tab={};al.split('').forEach(c=>tab[c]=m);for(let i=0;i<m-1;i++)tab[P[i]]=m-1-i;
 let s=0,cmp=0;const rows=[],hits=[];while(s<=T.length-m){let j=m-1;let c=0;while(j>=0){c++;cmp++;if(T[s+j]!==P[j])break;j--}const ok=j<0;if(ok)hits.push(s);const sh=tab[T[s+m-1]];rows.push([s,T.substr(s,m),c,ok?'Treffer':'Mismatch',T[s+m-1],sh]);s+=sh}
 return{dbg:{P,T,tab,hits,cmp,rows},key:'hor'+P+T,intro:`Mit dem Horspool-Algorithmus soll das Muster P = „${P}“ im Text T = „${T}“ gesucht werden (Indizes ab 0). Das Muster wird von rechts nach links mit dem Textfenster verglichen. Nach jedem Versuch (Treffer oder Mismatch) wird um shift[c] verschoben, wobei c das Textzeichen unter dem letzten Mustersymbol ist.`,subs:[
 {w:3,q:`Erstellen Sie die Verschiebetabelle shift[c] für die Zeichen A, B, C, D.`,sp:4,sol:['A','B','C','D'].map(c=>`shift[${c}] = ${R_(tab[c])}`).join('    '),exp:G_(`Für jedes Zeichen außer dem letzten Mustersymbol gilt: shift = Länge − 1 − (Position des am weitesten rechts liegenden Vorkommens in P ohne das letzte Zeichen). Zeichen, die nicht (außer am Ende) vorkommen, erhalten die ganze Musterlänge ${m}.`),rub:[['je Zeichen',4]]},
 {w:6,q:'Geben Sie alle Ausrichtungen (Startindex s des Musters im Text) nacheinander an, mit der Anzahl der Zeichenvergleiche, dem Ergebnis und dem anschließenden Verschiebewert.',sp:9,solTbl:{head:['s','Fenster','Vergleiche','Ergebnis','Zeichen unter dem Ende','Shift'],rows},exp:G_('Verglichen wird von rechts. Das Zeichen unter dem Musterende bestimmt immer die Verschiebung – auch nach einem Treffer.'),rub:[['Ausrichtungen/Shifts',3],['Vergleichszahlen',2],['Treffer',1]]},
 {w:2,q:'Wie viele Zeichenvergleiche wurden insgesamt ausgeführt und an welchen Startindizes liegt das Muster im Text?',sp:3,sol:`Vergleiche gesamt: ${R_(cmp)}; Treffer an Index: ${R_(hits.length?hits.join(', '):'keiner')}`,exp:G_('Summe der Spalte „Vergleiche“. Ein Treffer liegt vor, wenn alle Zeichen des Musters übereinstimmen.'),rub:[['Vergleiche',1],['Treffer',1]]}]}});
def({id:'hash',wk:7,topic:'Hashing',name:'Hashing: Lineares Sondieren und Verkettung',d:2,pmin:6,pmax:10,grp:'hash'},r=>{
 const m=r.p([7,11]),n=r.i(m===7?5:7,m===7?6:8),K=distinct(r,n,10,99);const tab=Array(m).fill(null);let probes=0;const prr=[];
 K.forEach(k=>{let i=k%m,c=1;while(tab[i]!==null){i=(i+1)%m;c++}tab[i]=k;probes+=c;prr.push(`${k}: h = ${k%m}${c>1?`, belegt, ${c} Sondierungen -> Slot ${i}`:' -> Slot '+i}`)});
 const ch=Array.from({length:m},()=>[]);K.forEach(k=>ch[k%m].push(k));
 return{dbg:{m,K,tab:tab.slice(),probes,ch},key:'hash'+m+K,intro:`Eine Hashtabelle der Größe m = ${m} (Slots 0 bis ${m-1}) verwendet die Hashfunktion h(k) = k mod ${m}. Die Schlüssel ${K.join(', ')} werden in dieser Reihenfolge eingefügt.`,subs:[
 {w:4,q:'Zeigen Sie die Tabelle nach dem Einfügen aller Schlüssel bei Kollisionsbehandlung durch lineares Sondieren (Schrittweite +1, zyklisch). Geben Sie für jeden Schlüssel an, in welchem Slot er landet.',sp:6,solCode:prr.join('\n')+'\nTabelle: '+tab.map((v,i)=>`[${i}]=${v===null?'-':v}`).join(' '),exp:G_('Ist der Slot h(k) belegt, wird der nächste Slot geprüft usw. – am Ende der Tabelle geht es bei Slot 0 weiter.'),rub:[['je Schlüssel korrekter Slot',n]]},
 {w:2,q:'Wie viele Slots wurden bei allen Einfügungen zusammen betrachtet (jede Prüfung eines Slots zählt)? Wie groß ist der Lastfaktor α?',sp:3,sol:`Sondierungen insgesamt: ${R_(probes)}, α = n/m = ${R_(n+'/'+m+' ≈ '+(n/m).toFixed(2).replace('.',','))}`,exp:G_('Pro Schlüssel zählt jeder geprüfte Slot (der freie Slot eingeschlossen). Lastfaktor = Anzahl Schlüssel / Tabellengröße.'),rub:[['Sondierungen',1],['Lastfaktor',1]]},
 {w:3,q:'Geben Sie stattdessen die Tabelle bei Verkettung (Kollisionsliste, neue Schlüssel werden hinten angehängt) an.',sp:5,solCode:ch.map((l,i)=>`Slot ${i}: ${l.length?l.join(' -> '):'(leer)'}`).join('\n'),exp:G_('Alle Schlüssel mit demselben Hashwert landen in der Liste dieses Slots, in Einfügereihenfolge.'),rub:[['je nichtleerer Slot',Math.max(1,ch.filter(l=>l.length).length)]]}]}});
/* ===== Woche 6: Bäume ===== */
const bstInsert=(t,k)=>{if(!t)return{k,l:null,r:null};if(k<t.k)t.l=bstInsert(t.l,k);else t.r=bstInsert(t.r,k);return t};
const hgt=t=>t?1+Math.max(hgt(t.l),hgt(t.r)):-1;const pre=(t,o=[])=>{if(t){o.push(t.k);pre(t.l,o);pre(t.r,o)}return o},ino=(t,o=[])=>{if(t){ino(t.l,o);o.push(t.k);ino(t.r,o)}return o},post=(t,o=[])=>{if(t){post(t.l,o);post(t.r,o);o.push(t.k)}return o};
KG.tree={bstInsert,hgt,pre,ino,post};
def({id:'bst',wk:4,topic:'Binäre Suchbäume',name:'Binären Suchbaum aufbauen und durchlaufen',d:2,pmin:7,pmax:11,grp:'tree'},r=>{
 let K,t;do{K=distinct(r,7,1,60);t=null;K.forEach(k=>t=bstInsert(t,k))}while(!(t.l&&t.r&&hgt(t)>=3&&hgt(t)<=4));
 const succ=(()=>{let c=t.r;while(c.l)c=c.l;return c.k})();const p=pre(t),i=ino(t),q=post(t);
 // Zeichnung Lösung
 const svg=KG.svgTree(JSON.parse(JSON.stringify(t)));
 // Löschen der Wurzel
 const t2=JSON.parse(JSON.stringify(t));let c=t2.r,par=t2;while(c.l){par=c;c=c.l}const sv=c.k;if(par===t2)t2.r=c.r;else par.l=c.r;t2.k=sv;
 return{dbg:{K,root:JSON.parse(JSON.stringify(t)),succ,pre2:pre(t2)},key:'bst'+K,intro:`In einen anfangs leeren binären Suchbaum werden nacheinander die Schlüssel ${K.join(', ')} eingefügt (kleinere Schlüssel nach links, größere nach rechts, Duplikate treten nicht auf).`,svgSol:svg,subs:[
 {w:3,q:'Zeichnen Sie den entstandenen Baum.',sp:9,sp2:'grid',solImg:svg,sol:'Der Baum ist rechts abgebildet (siehe Zeichnung).',exp:G_('Jeder neue Schlüssel wird von der Wurzel aus verglichen und wandert links oder rechts, bis ein leerer Platz erreicht ist.'),rub:[['Baumstruktur',3]]},
 {w:3,q:'Geben Sie die Höhe des Baums (Kanten auf dem längsten Pfad) sowie Preorder-, Inorder- und Postorder-Durchlauf an.',sp:5,sol:`Höhe ${R_(hgt(t))}\nPreorder: ${R_(p.join(', '))}\nInorder: ${R_(i.join(', '))}\nPostorder: ${R_(q.join(', '))}`,exp:G_('Preorder: Wurzel, links, rechts. Inorder: links, Wurzel, rechts (liefert hier die sortierte Folge). Postorder: links, rechts, Wurzel.'),rub:[['Höhe',1],['Preorder',1],['Inorder',1],['Postorder',1]].map(x=>[x[0],x[1]])},
 {w:3,q:`Die Wurzel ${t.k} wird gelöscht. Sie hat zwei Kinder und wird durch ihren Inorder-Nachfolger ersetzt. Welcher Schlüssel steht danach in der Wurzel und wie lautet der Preorder-Durchlauf des neuen Baums?`,sp:4,sol:`Neue Wurzel: ${R_(succ)}; Preorder: ${R_(pre(t2).join(', '))}`,exp:G_(`Der Inorder-Nachfolger ist der kleinste Schlüssel im rechten Teilbaum (ganz links dort): ${succ}. Er rückt in die Wurzel; sein rechtes Kind (falls vorhanden) übernimmt seinen alten Platz.`),rub:[['Nachfolger',1],['Preorder',2]]}]}});
// AVL
const ah=n=>n?n.h:0,upd=n=>{n.h=1+Math.max(ah(n.l),ah(n.r))},bf=n=>ah(n.l)-ah(n.r);
const rotR=y=>{const x=y.l;y.l=x.r;x.r=y;upd(y);upd(x);return x},rotL=x=>{const y=x.r;x.r=y.l;y.l=x;upd(x);upd(y);return y};
function avlIns(n,k,log){if(!n)return{k,l:null,r:null,h:1};if(k<n.k)n.l=avlIns(n.l,k,log);else n.r=avlIns(n.r,k,log);upd(n);const b=bf(n);
 if(b>1){if(k<n.l.k){log.push(`Rotation: LL-Fall an Knoten ${n.k} -> Rechtsrotation`);return rotR(n)}log.push(`Rotation: LR-Fall an Knoten ${n.k} -> Linksrotation an ${n.l.k}, dann Rechtsrotation`);n.l=rotL(n.l);return rotR(n)}
 if(b<-1){if(k>n.r.k){log.push(`Rotation: RR-Fall an Knoten ${n.k} -> Linksrotation`);return rotL(n)}log.push(`Rotation: RL-Fall an Knoten ${n.k} -> Rechtsrotation an ${n.r.k}, dann Linksrotation`);n.r=rotR(n.r);return rotL(n)}return n}
const setBal=n=>{if(n){n.bal=bf(n);setBal(n.l);setBal(n.r)}};
def({id:'avl',wk:6,topic:'AVL-Bäume',name:'AVL-Baum: Einfügen und Rotationen',d:3,pmin:8,pmax:12,grp:'tree'},r=>{
 let K,root,log,lines;for(let g=0;g<400;g++){K=distinct(r,r.i(6,7),1,50);root=null;log=[];lines=[];K.forEach(k=>{const l0=log.length;root=avlIns(root,k,log);lines.push({k,rot:log.slice(l0)})});const rc=lines.filter(x=>x.rot.length).length;if(rc>=2&&rc<=4&&log.length<=4)break}
 const rot=lines.reduce((a,b)=>a+b.rot.length,0);setBal(root);const svg=KG.svgTree(JSON.parse(JSON.stringify(root)),{bal:true});
 const tr=JSON.parse(JSON.stringify(root));const pr=pre(tr);
 const fmtL=lines.map(x=>`Einfügen ${x.k}: ${x.rot.length?x.rot.join('; '):'keine Rotation nötig'}`).join('\n');
 return{dbg:{K,root:JSON.parse(JSON.stringify(root)),rot},key:'avl'+K,intro:`In einen anfangs leeren AVL-Baum werden nacheinander die Schlüssel ${K.join(', ')} eingefügt. Nach jedem Einfügen wird, wenn nötig, durch Rotationen der Höhenunterschied (Balance = Höhe links − Höhe rechts) auf höchstens 1 gebracht.`,subs:[
 {w:5,q:'Geben Sie für jedes Einfügen an, ob und welche Rotation (LL, RR, LR, RL) an welchem Knoten nötig ist.',sp:8,solCode:fmtL,exp:G_('Nach dem Einfügen wird auf dem Rückweg zur Wurzel geprüft, ob ein Knoten Balance +2 oder −2 hat. Der erste (unterste) solche Knoten wird durch eine Einfach- (LL/RR) oder Doppelrotation (LR/RL) repariert.'),rub:[['je Einfügen korrekt',K.length]]},
 {w:3,q:'Zeichnen Sie den AVL-Baum nach dem letzten Einfügen und tragen Sie an jedem Knoten die Balance ein.',sp:9,sp2:'grid',solImg:svg,sol:'Endzustand (blaue Zahl = Balance):',exp:G_('Alle Balancen liegen in {-1, 0, +1}. Preorder zur Kontrolle: '+pr.join(', ')),rub:[['Baumstruktur',2],['Balancen',1]]},
 {w:2,q:'Wie hoch (Anzahl Knoten auf dem längsten Pfad) kann ein AVL-Baum mit n Knoten höchstens werden? Geben Sie die Größenordnung an und begründen Sie kurz.',sp:3,sol:`Höhe ${R_('Θ(lg n)')}`,exp:G_('Die Balancebedingung verhindert lange Äste; ein AVL-Baum der Höhe h enthält mindestens exponentiell viele Knoten in h, daher ist h = O(lg n). Suchen, Einfügen und Löschen kosten O(lg n).'),rub:[['Θ(lg n)',1],['Begründung',1]]}]}});
KG._r=null;
})();
})();
