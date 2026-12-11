/* ===== PseudoRithm · Lernkarte „Binärer Baum“: Baum-Labor (Abschnitt 1b) =====
   Ein eigener Baum (Klammerschreibweise oder Schlüsselliste) und fünf Reiter:
   Begriffe (anklicken → Knoten/Wege leuchten), Darstellungen (Baum, Adjazenzmatrix, Adjazenzliste, Grade),
   Kantenarten (Tiefensuche Schritt für Schritt), Traversierung (Pre-/In-/Postorder mit Besuchspunkten) und
   Rekonstruieren (aus Pre-/Postorder + Inorder). Alles läuft im Browser, nichts wird gespeichert. */
(function(){'use strict';
const ALK=window.ALK,BT=ALK.BT,X=ALK.X,Err=ALK.Err;
const ORD={pre:'Preorder',in:'Inorder',post:'Postorder'};
const EXAMPLES=[['','Suchbaum aus den Schlüsseln der Animation'],['A(B(D,E(G,H)),C(,F))','Aufgabe 19: Baum mit A bis H'],['−(·(+(3,4),2),5)','Ausdrucksbaum ((3 + 4) · 2) − 5'],['1(2(4,5),3(6,7))','Vollständiger Baum 1 bis 7 (Heap-Nummern)'],['10(,20(,30(,40)))','Kette 10 → 20 → 30 → 40 (entartet)'],['R(S(,U(V)),T)','Baum T3 aus Aufgabe 1 (HEIGHT)'],['1(2(4),3)','Mitschrift: 1 → 2, 3 und 2 → 4']];
const TABS=[['terms','🏷️ Begriffe'],['rep','🗂️ Darstellungen'],['edges','🔀 Kantenarten'],['trav','🚶 Traversierung'],['rec','🧩 Rekonstruieren']];

/**
 * Gerüst des Labors (wird von der Karte in Abschnitt 1b eingesetzt; das Leben kommt erst mit labBind).
 * @returns {string} HTML
 */
BT.labHtml=()=>`<div class="bt-lab"><p class="lk-note" style="margin-top:0">Gib einen eigenen Baum ein oder wähle ein Beispiel. Alle Reiter benutzen denselben Baum. <b>Knoten kann man anklicken.</b></p>
<div class="bt-defrow"><label>Dein Baum <input data-b="def" spellcheck="false" autocomplete="off"></label><select data-b="ex" aria-label="Beispielbaum wählen">${EXAMPLES.map((e,i)=>`<option value="${i}">${X(e[1])}</option>`).join('')}</select></div>
<p class="lk-note bt-hint">Schreibweise: <code>Knoten(linkes Kind, rechtes Kind)</code>, z. B. <code>A(B(D,E),C(,F))</code> – „C(,F)“ heißt: C hat nur ein rechtes Kind. Eine reine Zahlenliste wie <code>8, 3, 10, 1</code> wird als Suchbaum eingefügt (kleiner links, größer rechts). Höchstens 15 Knoten.</p>
<div class="lk-e" data-b="err"></div>
<div class="bt-tabs" role="tablist">${TABS.map(t=>`<button type="button" role="tab" data-tab="${t[0]}">${t[1]}</button>`).join('')}</div><div class="bt-pane" data-b="pane"></div></div>`;

/* ---------------------------------------------------------------- Hilfen */
/**
 * Sortierte Knotenreihenfolge für Tabellen (Zahlen numerisch, sonst alphabetisch) – wie auf Übungszetteln.
 * @param {object} t Baum
 * @returns {number[]} Indizes
 */
function sorted(t){const num=t.n.every(x=>/^-?\d+$/.test(String(x.lab)));return t.n.map((_,i)=>i).sort((a,b)=>num?+t.n[a].lab-+t.n[b].lab:String(t.n[a].lab).localeCompare(String(t.n[b].lab),'de'))}
const L=(t,i)=>t.n[i].lab;
/** Liste als ⟨a, b, c⟩. @param {Array} a @returns {string} */
const SEQ=a=>'⟨'+a.map(X).join(', ')+'⟩';
/**
 * Knoten mit dieser Beschriftung suchen.
 * @param {object} t Baum  @param {string} s Beschriftung
 * @returns {number} Index oder −1
 */
const find=(t,s)=>t.n.findIndex(x=>String(x.lab)===String(s).trim());
/**
 * Ausgangsgrad = Anzahl der Kinder, Eingangsgrad = 0 für die Wurzel, sonst 1.
 * @param {object} t Baum @param {number} i Knoten
 * @returns {{out:number,inn:number}} Grade
 */
const deg=(t,i)=>({out:(t.n[i].l>=0)+(t.n[i].r>=0),inn:t.n[i].p>=0?1:0});

/* ---------------------------------------------------------------- Reiter 1: Begriffe */
/* Jeder Begriff: [id, Name, braucht Knoten X?, Funktion(t, x) → {cls, ecls, sub, txt}] */
const TERMS=[
 ['root','Wurzel',0,(t)=>({cls:{[t.root]:'hit'},txt:`Die <b>Wurzel</b> ist das erste Element des Baums, ganz oben. Sie hat als einziger Knoten keinen Elternknoten. Hier: <b>${X(L(t,t.root))}</b>.`})],
 ['nodes','Knoten',0,(t)=>({cls:Object.fromEntries(t.n.map((_,i)=>[i,'hit'])),txt:`<b>Knoten</b> sind die Kreise bzw. Elemente des Baums. Hier: <b>${t.n.length} Knoten</b>.`})],
 ['edges','Kanten',0,(t)=>({ecls:Object.fromEntries(t.n.map((_,i)=>[i,'hit'])),txt:`Eine <b>Kante</b> verbindet einen Elternknoten mit einem Kind. Jeder Knoten außer der Wurzel hängt an genau einer Kante: <b>${t.n.length} Knoten → ${t.n.length-1} Kanten</b>.`})],
 ['leaves','Blätter',0,(t)=>{const a=t.n.map((x,i)=>x.l<0&&x.r<0?i:-1).filter(i=>i>=0);return{cls:Object.fromEntries(a.map(i=>[i,'hit'])),txt:`<b>Blätter</b> sind Knoten ohne Kinder: ${a.map(i=>X(L(t,i))).join(', ')} (${a.length} Stück).`}}],
 ['inner','Innere Knoten',0,(t)=>{const a=t.n.map((x,i)=>x.l>=0||x.r>=0?i:-1).filter(i=>i>=0);return{cls:Object.fromEntries(a.map(i=>[i,'hit'])),txt:`<b>Innere Knoten</b> haben mindestens ein Kind (alle außer den Blättern): ${a.map(i=>X(L(t,i))).join(', ')||'keine'}.`}}],
 ['kids','Kinder von X',1,(t,x)=>{const a=[t.n[x].l,t.n[x].r].filter(i=>i>=0);return{cls:Object.fromEntries(a.map(i=>[i,'hit'])),ecls:Object.fromEntries(a.map(i=>[i,'hit'])),txt:`<b>Kinder</b> sind die Knoten direkt unter einem Knoten. ${X(L(t,x))} hat ${a.length?a.map(i=>`${X(L(t,i))} (${i===t.n[x].l?'links':'rechts'})`).join(' und '):'keine Kinder – es ist ein Blatt'}.`}}],
 ['par','Elternknoten von X',1,(t,x)=>{const p=t.n[x].p;return p<0?{txt:`${X(L(t,x))} ist die Wurzel und hat <b>keinen Elternknoten</b>.`}:{cls:{[p]:'hit'},ecls:{[x]:'hit'},txt:`Der <b>Elternknoten</b> (Vater) ist der Knoten direkt darüber: ${X(L(t,p))}.`}}],
 ['sib','Geschwister von X',1,(t,x)=>{const p=t.n[x].p,s=p<0?-1:(t.n[p].l===x?t.n[p].r:t.n[p].l);return s<0?{txt:`${X(L(t,x))} hat <b>keine Geschwister</b>${p<0?' (Wurzel)':' (der Elternknoten hat nur ein Kind)'}.`}:{cls:{[s]:'hit'},txt:`<b>Geschwister</b> haben denselben Elternknoten: ${X(L(t,s))}.`}}],
 ['anc','Vorfahren von X',1,(t,x)=>{const a=BT.path(t,x).slice(0,-1);return{cls:Object.fromEntries(a.map(i=>[i,'path'])),ecls:Object.fromEntries(BT.path(t,x).slice(1).map(i=>[i,'path'])),txt:`<b>Vorfahren</b> sind alle Knoten auf dem Weg von der Wurzel zu ${X(L(t,x))}: ${a.map(i=>X(L(t,i))).join(', ')||'keine (Wurzel)'}.`}}],
 ['sub','Teilbaum von X',1,(t,x)=>{const a=BT.sub(t,x);return{cls:Object.fromEntries(a.map(i=>[i,'hit'])),ecls:Object.fromEntries(a.filter(i=>i!==x).map(i=>[i,'hit'])),txt:`Der <b>Teilbaum</b> von ${X(L(t,x))} ist ${X(L(t,x))} mit allem, was darunter hängt: ${a.length} Knoten (${a.map(i=>X(L(t,i))).join(', ')}). Alle außer ${X(L(t,x))} sind seine <b>Nachfahren</b>.`}}],
 ['depth','Tiefe von X',1,(t,x)=>{const p=BT.path(t,x);return{cls:Object.fromEntries(p.map(i=>[i,'path'])),ecls:Object.fromEntries(p.slice(1).map(i=>[i,'path'])),txt:`Die <b>Tiefe</b> ist der Weg von der Wurzel bis zum Knoten: ${p.map(i=>X(L(t,i))).join(' → ')} hat <b>${p.length-1} Kanten</b>, also Tiefe ${p.length-1}.`}}],
 ['height','Höhe des Baums',0,(t)=>{const p=BT.longest(t,t.root);return{cls:Object.fromEntries(p.map(i=>[i,'path'])),ecls:Object.fromEntries(p.slice(1).map(i=>[i,'path'])),txt:`Die <b>Höhe</b> ist der längste Weg von der Wurzel nach unten zu einem Blatt: ${p.map(i=>X(L(t,i))).join(' → ')} = <b>${p.length-1} Kanten</b>. (Ein einzelner Knoten hat Höhe 0, der leere Baum −1.)`}}],
 ['hx','Höhe von X',1,(t,x)=>{const p=BT.longest(t,x);return{cls:Object.fromEntries(p.map(i=>[i,'path'])),ecls:Object.fromEntries(p.slice(1).map(i=>[i,'path'])),txt:`Die <b>Höhe eines Knotens</b> ist der längste Weg von ihm nach unten: ${p.map(i=>X(L(t,i))).join(' → ')} = <b>${p.length-1}</b>. Die Höhe des Baums ist die Höhe der Wurzel.`}}],
 ['level','Ebene von X',1,(t,x)=>{const D=BT.depths(t),k=D[x],a=t.n.map((_,i)=>i).filter(i=>D[i]===k);return{cls:Object.fromEntries(a.map(i=>[i,'hit'])),lev:true,txt:`<b>Ebene ${k}</b> = alle Knoten mit Tiefe ${k}: ${a.map(i=>X(L(t,i))).join(', ')}. Das sind ${a.length} von höchstens 2<sup>${k}</sup> = ${1<<k} möglichen.`}}],
 ['out','Ausgangsgrade',0,(t)=>({sub:Object.fromEntries(t.n.map((_,i)=>[i,'aus '+deg(t,i).out])),dir:true,txt:`<b>Ausgangsgrad</b> = Anzahl der Kanten, die von einem Knoten <b>weggehen</b> (Pfeile zeigen nach unten) = Anzahl seiner Kinder: 0 (Blatt), 1 oder 2. Summe aller Ausgangsgrade = ${t.n.length-1} = Anzahl der Kanten.`})],
 ['in','Eingangsgrade',0,(t)=>({sub:Object.fromEntries(t.n.map((_,i)=>[i,'ein '+deg(t,i).inn])),dir:true,txt:`<b>Eingangsgrad</b> = Anzahl der Kanten, die bei einem Knoten <b>ankommen</b>. Im Baum: die Wurzel 0, jeder andere Knoten genau 1 (er hat genau einen Elternknoten). Summe = ${t.n.length-1}.`})],
 ['deg','Grad (ungerichtet)',0,(t)=>({sub:Object.fromEntries(t.n.map((_,i)=>{const d=deg(t,i);return[i,'Grad '+(d.out+d.inn)]})),txt:`Ohne Pfeile zählt man nur den <b>Grad</b> = Anzahl der Nachbarn (Kinder + Elternknoten). Jede Kante zählt an beiden Enden: Summe = 2 · ${t.n.length-1} = ${2*(t.n.length-1)}.`})],
 ['hrec','Höhe rekursiv (HEIGHT)',0,(t)=>{const sub={},rows=[];BT.order(t,'post').forEach(i=>{const x=t.n[i],a=BT.height(t,x.l),b=BT.height(t,x.r);sub[i]='h = '+(1+Math.max(a,b));rows.push(`<tr><td><b>${X(x.lab)}</b></td><td>1 + max(${a}, ${b}) = <b>${1+Math.max(a,b)}</b></td></tr>`)});
  return{sub,txt:`HEIGHT(NIL) = −1, HEIGHT(x) = 1 + max(HEIGHT(x.left), HEIGHT(x.right)). Gerechnet wird von unten nach oben (in Postorder – erst beide Kinder, dann der Knoten):<table class="lk-tab bt-hrec"><tr><th>Knoten</th><th>HEIGHT</th></tr>${rows.join('')}</table>Höhe des Baums = HEIGHT(${X(L(t,t.root))}) = <b>${BT.height(t,t.root)}</b>.`}}],
 ['kind','Vollständig / entartet?',0,(t)=>{const h=BT.height(t,t.root),n=t.n.length,full=n===(2**(h+1))-1,chain=h===n-1,strict=t.n.every(x=>(x.l<0)===(x.r<0));
  return{txt:`Höhe ${h}, ${n} Knoten. <b>Vollständig</b> (alle Ebenen voll, 2<sup>h+1</sup> − 1 = ${2**(h+1)-1} Knoten)? <b>${full?'Ja':'Nein'}</b>${full?'':` – es fehlen ${2**(h+1)-1-n} Knoten`}. <b>Entartet</b> (Kette, Höhe n − 1)? <b>${chain?'Ja':'Nein'}</b>. Jeder Knoten hat 0 oder 2 Kinder (voller Binärbaum)? <b>${strict?'Ja':'Nein'}</b>. Mindesthöhe für ${n} Knoten: ⌈lg(${n} + 1)⌉ − 1 = <b>${Math.ceil(Math.log2(n+1))-1}</b>.`}}]];
/**
 * Zeichnet den Reiter „Begriffe“.
 * @param {object} S Zustand des Labors
 * @returns {void}
 */
function paintTerms(S){const t=S.t,T=TERMS.find(x=>x[0]===S.term)||TERMS[0],x=S.sel,r=T[3](t,x)||{};const cls=Object.assign({},r.cls||{});if(T[2])cls[x]=(cls[x]?cls[x]+' ':'')+'sel';
 S.P.innerHTML=`<div class="bt-cols"><div>${BT.svg(t,{cls,ecls:r.ecls,sub:r.sub,dir:r.dir,lev:r.lev||S.term==='depth',click:true})}<p class="lk-note">Ausgewählter Knoten <b>X = ${X(L(t,x))}</b> (zum Ändern einen Knoten anklicken).</p></div>
 <div><div class="bt-terms">${TERMS.map(q=>`<button type="button" data-term="${q[0]}" class="${q[0]===T[0]?'on':''}">${q[1].replace('X',X(L(t,x)))}</button>`).join('')}</div><div class="lk-box bt-info">${r.txt}</div></div></div>`}

/* ---------------------------------------------------------------- Reiter 2: Darstellungen */
/**
 * Zeichnet Baum, Adjazenzmatrix, Adjazenzliste und Gradtabelle für den eigenen Baum.
 * @param {object} S Zustand
 * @returns {void}
 */
function paintRep(S){const t=S.t,o=S.rep,ord=sorted(t),u=S.sel,E=BT.edges(t),w={};E.forEach((e,k)=>{w[e[1]]=k+1});
 const has=(a,b)=>t.n[b].p===a||(!o.dir&&t.n[a].p===b),wt=(a,b)=>t.n[b].p===a?w[b]:w[a];
 const nb=a=>ord.filter(b=>has(a,b));
 const cell=(a,b)=>has(a,b)?(o.w?wt(a,b):1):(o.w?'∞':0);
 const mat=`<table class="lk-tab bt-mat"><tr><th>${o.dir?'von \\ nach':''}</th>${ord.map(b=>`<th class="${b===u?'on':''}">${X(L(t,b))}</th>`).join('')}</tr>${ord.map(a=>`<tr data-row="${a}" class="${a===u?'on':''}"><th>${X(L(t,a))}</th>${ord.map(b=>`<td class="${has(a,b)?'hf':''}">${cell(a,b)}</td>`).join('')}</tr>`).join('')}</table>`;
 const adj=ord.map(a=>{const q=nb(a);return `<div data-row="${a}" class="${a===u?'on':''}"><b>${X(L(t,a))}</b> → ${q.length?q.map(b=>o.w?`(${X(L(t,b))}, ${wt(a,b)})`:X(L(t,b))).join(o.w?' → ':', '):'⟨ ⟩'}</div>`}).join('');
 const cls={[u]:'cur'},ec={};nb(u).forEach(b=>{cls[b]='hit';if(t.n[b].p===u)ec[b]='hit';else ec[u]='hit'});
 const ex=nb(u)[0],nE=t.n.length-1,mE=o.dir?nE:2*nE;
 S.P.innerHTML=`<div class="bt-opts"><span>Kanten:</span><button type="button" data-o="dir1" class="${o.dir?'on':''}">gerichtet (Eltern → Kind)</button><button type="button" data-o="dir0" class="${o.dir?'':'on'}">ungerichtet</button><span>Gewichte:</span><button type="button" data-o="w0" class="${o.w?'':'on'}">ohne</button><button type="button" data-o="w1" class="${o.w?'on':''}">mit Beispielgewichten 1, 2, 3 …</button></div>
 <div class="bt-rep3"><div><b>Baum</b>${BT.svg(t,{cls,ecls:ec,dir:o.dir,w:o.w?w:null,click:true})}</div><div><b>Adjazenzmatrix</b><div class="lk-tw">${mat}</div><span class="lk-note">Zeile = ${o.dir?'von':'Knoten'}, Spalte = ${o.dir?'nach':'Nachbar'}${o.w?'; ∞ = keine Kante':''}</span></div><div><b>Adjazenzliste</b><div class="bt-adj">${adj}</div></div></div>
 <div class="lk-box"><b>So liest du es (Knoten ${X(L(t,u))}):</b> ${o.w?`Ein Listeneintrag ist <b>(Ziel, Gewicht)</b>.${ex!==undefined?` <code>(${X(L(t,ex))}, ${wt(u,ex)})</code> bei ${X(L(t,u))} heißt: Kante ${X(L(t,u))} ${o.dir?'→':'–'} ${X(L(t,ex))} mit Gewicht ${wt(u,ex)}.`:''} In der Matrix steht dasselbe Gewicht in Zeile ${X(L(t,u))}${ex!==undefined?`, Spalte ${X(L(t,ex))}`:''}. Manche schreiben (Gewicht, Ziel) – dann muss man es dazuschreiben; üblich ist (Ziel, Gewicht).`:`Adj[${X(L(t,u))}] = ${SEQ(nb(u).map(b=>L(t,b)))} – das sind die Knoten, zu denen eine Kante ${o.dir?'von '+X(L(t,u))+' aus führt':'besteht'}. In der Matrix steht dafür eine 1 in Zeile ${X(L(t,u))}.`} ${o.dir?'':'Ungerichtet steht jede Kante <b>zweimal</b> (Matrix symmetrisch, Eintrag in beiden Listen).'}</div>
 <div class="bt-cols"><div><b>Grade</b><table class="lk-tab"><tr><th></th>${ord.map(a=>`<th>${X(L(t,a))}</th>`).join('')}<th>Summe</th></tr>${o.dir?`<tr><th>Ausgangsgrad</th>${ord.map(a=>`<td>${deg(t,a).out}</td>`).join('')}<td><b>${nE}</b></td></tr><tr><th>Eingangsgrad</th>${ord.map(a=>`<td>${deg(t,a).inn}</td>`).join('')}<td><b>${nE}</b></td></tr>`:`<tr><th>Grad</th>${ord.map(a=>`<td>${deg(t,a).out+deg(t,a).inn}</td>`).join('')}<td><b>${2*nE}</b></td></tr>`}</table></div>
 <div><b>Speicher</b><p style="margin:4px 0">Matrix: V² = ${t.n.length}² = <b>${t.n.length**2} Felder</b>, davon nur ${mE} belegt. Liste: V + ${o.dir?'E':'2E'} = ${t.n.length} + ${mE} = <b>${t.n.length+mE} Einträge</b>. Ein Baum ist „dünn“ (nur n − 1 Kanten) – deshalb ist die Liste fast immer besser: Θ(V + E) statt Θ(V²).</p></div></div>`}

/* ---------------------------------------------------------------- Reiter 3: Kantenarten (Tiefensuche) */
/**
 * Schlägt Zusatzkanten vor, damit alle vier Kantenarten vorkommen (Rückwärts-, Vorwärts-, Querkante).
 * @param {object} t Baum
 * @returns {string} z. B. „G>A, A>E, C>B“
 */
function suggest(t){const out=[],r=t.root,D=BT.depths(t),pre=BT.order(t,'pre');if(t.n.length<2)return '';
 const lp=BT.longest(t,r),deep=lp[lp.length-1];if(deep!==r)out.push([deep,lp[Math.max(0,lp.length-3)]]);
 const rs=t.n[r].r>=0?BT.sub(t,t.n[r].r):[],g=pre.filter(i=>D[i]===2).sort((a,b)=>rs.includes(b)-rs.includes(a))[0];if(g!==undefined)out.push([r,g]);
 /* Querkante: von einem Blatt im rechten Teilbaum zum letzten Knoten (Preorder) im linken Teilbaum desselben Knotens x */
 const x=pre.find(i=>t.n[i].l>=0&&t.n[i].r>=0);if(x!==undefined){const ra=BT.sub(t,t.n[x].r),la=BT.sub(t,t.n[x].l),a=ra.find(i=>t.n[i].l<0&&t.n[i].r<0),b=la[la.length-1];if(!out.some(e=>e[0]===a&&e[1]===b))out.push([a,b])}
 return out.map(e=>L(t,e[0])+'>'+L(t,e[1])).join(', ')}
/**
 * Liest die Zusatzkanten.
 * @param {object} t Baum  @param {string} txt Eingabe „u>v, …“
 * @returns {Array<[number,number]>} Kanten
 * @throws {Err} bei Tippfehlern
 */
function parseExtra(t,txt){const out=[];String(txt||'').split(/[,;\n]+/).map(s=>s.trim()).filter(Boolean).forEach(p=>{const m=/^(.+?)\s*(?:->|>|→)\s*(.+)$/.exec(p);if(!m)throw new Err(`„${p}“: Schreibe Kanten so: G>A (von G nach A).`);
 const a=find(t,m[1]),b=find(t,m[2]);if(a<0||b<0)throw new Err(`„${p}“: ${a<0?m[1]:m[2]} ist kein Knoten des Baums.`);if(a===b)throw new Err(`„${p}“: Schleifen (Kante zu sich selbst) bitte weglassen.`);
 if(t.n[b].p===a)throw new Err(`„${p}“ ist schon eine Baumkante.`);if(out.some(e=>e[0]===a&&e[1]===b))throw new Err(`„${p}“ steht doppelt.`);out.push([a,b])});if(out.length>6)throw new Err('Höchstens 6 Zusatzkanten.');return out}
const KN={tree:'Baumkante',back:'Rückwärtskante',fwd:'Vorwärtskante',cross:'Querkante'},KS={tree:'B',back:'R',fwd:'V',cross:'Q'};
/**
 * Tiefensuche ab der Wurzel; die Kinder (links, rechts) kommen vor den Zusatzkanten. Jeder Schritt wird festgehalten.
 * @param {object} t Baum  @param {Array<[number,number]>} xs Zusatzkanten
 * @returns {object[]} Schritte {col, d, f, cur, now, kind, txt}
 */
function dfsSteps(t,xs){const n=t.n.length,col=Array(n).fill('w'),d=Array(n).fill(0),f=Array(n).fill(0),kind={},S=[];let time=0;
 const all=[];t.n.forEach((x,i)=>{if(x.l>=0)all.push([i,x.l,0]);if(x.r>=0)all.push([i,x.r,0])});xs.forEach(e=>all.push([e[0],e[1],1]));
 const key=(a,b)=>a+'>'+b,snap=(cur,now,txt)=>S.push({col:col.slice(),d:d.slice(),f:f.slice(),kind:Object.assign({},kind),cur,now,txt});
 snap(-1,null,`Alle Knoten sind <b>weiß</b> (unentdeckt). Die Tiefensuche startet bei der Wurzel ${X(L(t,t.root))}. Gestrichelt = Zusatzkanten, die den Baum zu einem allgemeinen Graphen machen.`);
 const visit=u=>{col[u]='g';d[u]=++time;snap(u,null,`Entdecke <b>${X(L(t,u))}</b>: Er wird <b>grau</b> (offen), d[${X(L(t,u))}] = ${time}.`);
  all.filter(e=>e[0]===u).forEach(([,v])=>{const k=key(u,v),nm=`${X(L(t,u))} → ${X(L(t,v))}`;let y;
   if(col[v]==='w'){y='tree';kind[k]=y;snap(u,k,`Kante ${nm}: ${X(L(t,v))} ist <b>weiß (neu)</b> → <b>Baumkante</b>. Weiter in die Tiefe.`);visit(v);return}
   if(col[v]==='g'){y='back';kind[k]=y;snap(u,k,`Kante ${nm}: ${X(L(t,v))} ist <b>grau</b> – ein noch offener Vorfahre von ${X(L(t,u))} → <b>Rückwärtskante</b>. Sie schließt einen Zyklus.`);return}
   y=d[u]<d[v]?'fwd':'cross';kind[k]=y;snap(u,k,y==='fwd'?`Kante ${nm}: ${X(L(t,v))} ist <b>schwarz</b> und ein fertiger <b>Nachfahre</b> von ${X(L(t,u))} (d[${X(L(t,u))}] = ${d[u]} &lt; d[${X(L(t,v))}] = ${d[v]}) → <b>Vorwärtskante</b>.`:`Kante ${nm}: ${X(L(t,v))} ist <b>schwarz</b> und mit ${X(L(t,u))} <b>nicht verwandt</b> (d[${X(L(t,v))}] = ${d[v]} &lt; d[${X(L(t,u))}] = ${d[u]}) → <b>Querkante</b>.`)});
  col[u]='b';f[u]=++time;snap(u,null,`Alle Kanten von ${X(L(t,u))} sind geprüft: ${X(L(t,u))} wird <b>schwarz</b> (fertig), f[${X(L(t,u))}] = ${time}.`)};
 visit(t.root);sorted(t).forEach(i=>{if(col[i]==='w')visit(i)});
 const c={tree:0,back:0,fwd:0,cross:0};Object.values(kind).forEach(k=>c[k]++);
 snap(-1,null,`Fertig. Baumkanten: ${c.tree}, Rückwärtskanten: ${c.back}, Vorwärtskanten: ${c.fwd}, Querkanten: ${c.cross}. Ohne die Zusatzkanten wären <b>alle</b> Kanten Baumkanten – die Kantenarten gehören zur Tiefensuche in Graphen, nicht zum Baum selbst.`);
 S.forEach(s=>{s.all=all});return S}
/**
 * Zeichnet einen Schritt der Tiefensuche.
 * @param {object} S Zustand  @param {object} s Schritt  @param {number} k Nummer  @param {number} n Anzahl
 * @returns {void}
 */
function paintDfs(S,s,k,n){const t=S.t,cls={},ec={},sub={},extra=[];
 t.n.forEach((_,i)=>{cls[i]=(s.col[i]==='g'?'gr':s.col[i]==='b'?'bl':'')+(i===s.cur?' cur':'');if(s.d[i])sub[i]=s.d[i]+'/'+(s.f[i]||'?')});
 s.all.forEach(([a,b,x])=>{const q=a+'>'+b,c=s.now===q?'now':s.kind[q]||'';if(x)extra.push({a,b,cls:c,lab:s.kind[q]?KS[s.kind[q]]:'',bend:t.n[a].p===b?.7:1});else ec[b]=c});
 const list=s.all.filter(e=>s.kind[e[0]+'>'+e[1]]).map(([a,b])=>{const y=s.kind[a+'>'+b];return `<span class="bt-k ${y}">${X(L(t,a))} → ${X(L(t,b))}: ${KN[y]}</span>`}).join('');
 S.Q('[data-b="dv"]').innerHTML=BT.svg(t,{cls,ecls:ec,sub,extra,dir:true});
 S.Q('[data-b="dt"]').innerHTML=`<b>Schritt ${k} von ${n-1}.</b> ${s.txt}`;S.Q('[data-b="dl"]').innerHTML=list||'<span class="mu">Noch keine Kante eingeordnet.</span>'}
/**
 * Reiter „Kantenarten“: Erklärung, Eingabe der Zusatzkanten und Abspieler.
 * @param {object} S Zustand
 * @returns {void}
 */
function paintEdges(S){if(S.xtxt===null)S.xtxt=suggest(S.t);
 S.P.innerHTML=`<div class="lk-box wa"><b>Woher kommen die Kantenarten?</b> Sie gehören zur <b>Tiefensuche (DFS) in Graphen</b>, nicht zum normalen Baum: Durchsucht man nur den Baum von der Wurzel aus, ist jede Kante eine <b>Baumkante</b>. Deshalb bekommt der Baum hier ein paar <b>Zusatzkanten</b> (gestrichelt). u = Knoten, von dem der Pfeil ausgeht, v = Knoten, bei dem er ankommt.</div>
 <div class="bt-legend"><span class="bt-k tree">Baumkante: v ist neu (weiß)</span><span class="bt-k back">Rückwärtskante: v ist offener Vorfahre von u (grau) → Zyklus</span><span class="bt-k fwd">Vorwärtskante: v ist fertiger Nachfahre von u (schwarz)</span><span class="bt-k cross">Querkante: v ist fertig, mit u nicht verwandt</span></div>
 <div class="bt-defrow"><label>Zusatzkanten (u&gt;v, durch Komma getrennt) <input data-b="xt" value="${X(S.xtxt)}" spellcheck="false" autocomplete="off"></label><button type="button" data-b="xs">↺ Vorschlag</button></div><div class="lk-e" data-b="xe"></div>
 <div class="bt-cols"><div><div data-b="dv"></div><p class="lk-note">Weiß = unentdeckt · Grau = offen · Schwarz = fertig · Unter dem Knoten: d/f (Entdeckungs-/Abschlusszeit)</p></div><div><div class="lk-txt bt-step" data-b="dt"></div><div data-b="dp"></div><h4>Eingeordnete Kanten</h4><div class="bt-klist" data-b="dl"></div></div></div>`;
 const pl=S.player=BT.player(S.Q('[data-b="dp"]'),(s,k,n)=>paintDfs(S,s,k,n));
 const run=()=>{const e=S.Q('[data-b="xe"]');try{const xs=parseExtra(S.t,S.xtxt);e.textContent='';pl.set(dfsSteps(S.t,xs))}catch(err){if(!(err instanceof Err))throw err;e.textContent=err.m}};
 let tmo=null;S.Q('[data-b="xt"]').oninput=ev=>{S.xtxt=ev.target.value;clearTimeout(tmo);tmo=setTimeout(run,300)};
 S.Q('[data-b="xs"]').onclick=()=>{S.xtxt=suggest(S.t);S.Q('[data-b="xt"]').value=S.xtxt;run()};run()}

/* ---------------------------------------------------------------- Reiter 4: Traversierung */
/**
 * Umrundung des Baums (wie mit dem Stift außen herum): Jeder Knoten wird links (L), unten (B) und rechts (R) passiert.
 * Preorder schreibt bei L, Inorder bei B, Postorder bei R.
 * @param {object} t Baum  @param {'pre'|'in'|'post'} o Art
 * @returns {object[]} Schritte
 */
function travSteps(t,o){const S=[],out=[],num={},pass={},st=[],W={pre:'L',in:'B',post:'R'}[o];
 const snap=(i,e,txt)=>S.push({cur:i,e,out:out.slice(),num:Object.assign({},num),pass:JSON.parse(JSON.stringify(pass)),st:st.slice(),txt});
 snap(-1,null,`${ORD[o]}: ${o==='pre'?'Knoten – links – rechts':o==='in'?'links – Knoten – rechts':'links – rechts – Knoten'}. Wir fahren außen um den Baum herum und beginnen links an der Wurzel. Geschrieben wird beim Punkt <b>${W==='L'?'links':W==='B'?'unten':'rechts'}</b> am Knoten.`);
 const ev=(i,e)=>{(pass[i]=pass[i]||{})[e]=1;const hit=e===W,nm=X(L(t,i));if(hit){out.push(L(t,i));num[i]=out.length}
  const where={L:`Wir kommen bei <b>${nm}</b> an (links vorbei)`,B:`Zurück vom linken Teilbaum bei <b>${nm}</b> (unten vorbei)`,R:`Beide Teilbäume von <b>${nm}</b> sind fertig (rechts vorbei)`}[e];
  snap(i,e,where+(hit?` → <b>${nm} ausgeben</b>. Ausgabe bisher: ${SEQ(out)}.`:` – bei ${ORD[o]} wird hier nichts ausgegeben.`))};
 const f=i=>{if(i<0)return;st.push(i);ev(i,'L');f(t.n[i].l);ev(i,'B');f(t.n[i].r);ev(i,'R');st.pop()};f(t.root);
 snap(-1,null,`Fertig! <b>${ORD[o]}: ${SEQ(out)}</b>. Zum Vergleich – Preorder ${SEQ(BT.order(t,'pre').map(i=>L(t,i)))}, Inorder ${SEQ(BT.order(t,'in').map(i=>L(t,i)))}, Postorder ${SEQ(BT.order(t,'post').map(i=>L(t,i)))}.`);return S}
/**
 * Reiter „Traversierung“ mit Besuchspunkten, Ausgabe und Aufrufstapel.
 * @param {object} S Zustand
 * @returns {void}
 */
function paintTrav(S){const t=S.t,o=S.trav;
 S.P.innerHTML=`<div class="bt-opts"><span>Reihenfolge:</span>${['pre','in','post'].map(k=>`<button type="button" data-tr="${k}" class="${k===o?'on':''}">${ORD[k]}</button>`).join('')}</div>
 <div class="lk-box"><b>Merkhilfe:</b> Fahre mit dem Stift außen um den Baum herum (links an der Wurzel beginnen). Jeder Knoten hat drei Punkte: <b>links</b> = Preorder (Knoten sofort aufschreiben, wenn wir ihn sehen – schon vor den Kindern), <b>unten</b> = Inorder (Kind links, Knoten, Kind rechts), <b>rechts</b> = Postorder (Kind links, Kind rechts, Knoten).</div>
 <div class="bt-cols"><div data-b="tv"></div><div><div class="lk-txt bt-step" data-b="tt"></div><div data-b="tp"></div><div data-b="to"></div></div></div>`;
 const W={pre:'L',in:'B',post:'R'}[o];
 S.player=BT.player(S.Q('[data-b="tp"]'),(s,k,n)=>{const cls={},dots={},ec={};
  t.n.forEach((_,i)=>{const p=s.pass[i]||{},q={};['L','B','R'].forEach(e=>{q[e]=s.cur===i&&s.e===e?'act':p[e]?(e===W?'out':'pass'):(e===W?'want':'')});dots[i]=q;if(s.num[i])cls[i]='done'});
  if(s.cur>=0)cls[s.cur]='cur';s.st.forEach(i=>{if(i!==t.root)ec[i]='path'});
  S.Q('[data-b="tv"]').innerHTML=BT.svg(t,{cls,ecls:ec,dots,num:s.num});
  S.Q('[data-b="tt"]').innerHTML=`<b>Schritt ${k} von ${n-1}.</b> ${s.txt}`;
  S.Q('[data-b="to"]').innerHTML=ALK.renderViews([ALK.A('Ausgabe '+ORD[o],s.out,{cls:s.out.length&&s.e===W?{[s.out.length-1]:'ok'}:{}}),{k:'calls',fr:s.st.map(i=>({f:`${ORD[o].toUpperCase()}(${L(t,i)})`}))}])});
 S.player.set(travSteps(t,o))}

/* ---------------------------------------------------------------- Reiter 5: Rekonstruieren */
/**
 * Zerlegt eine Folge („H, D, B“ oder „H D B“).
 * @param {string} s Text
 * @returns {string[]} Bestandteile
 */
const toks=s=>String(s||'').replace(/[⟨⟩]/g,' ').split(/[\s,;]+/).filter(Boolean);
/**
 * Baut den Baum aus Pre- bzw. Postorder und Inorder auf und hält jeden Teilschritt fest.
 * @param {'pre'|'post'} m Art der ersten Folge  @param {string[]} A erste Folge  @param {string[]} I Inorder
 * @returns {object[]} Schritte {t, A:{i:Klasse}, I:{i:Klasse}, hit, txt}
 * @throws {Err} wenn die Folgen nicht zusammenpassen
 */
function recSteps(m,A,I){if(!A.length)throw new Err('Bitte beide Folgen eingeben.');if(A.length!==I.length)throw new Err(`Die Folgen sind verschieden lang (${A.length} und ${I.length}).`);
 if(new Set(I).size!==I.length)throw new Err('Alle Schlüssel müssen verschieden sein.');if(A.length>15)throw new Err('Höchstens 15 Knoten.');
 if([...A].sort().join('|')!==[...I].sort().join('|'))throw new Err('Beide Folgen müssen dieselben Schlüssel enthalten.');
 const t=BT.empty(),S=[],nm=ORD[m];
 const snap=(a0,a1,i0,i1,ar,ir,hit,txt)=>{const ca={},ci={};for(let k=0;k<A.length;k++){ca[k]=k<a0||k>a1?'dim':'';ci[k]=k<i0||k>i1?'dim':k<ir?'l':k>ir?'r':''}if(ar>=0)ca[ar]='root';if(ir>=0)ci[ir]='root';
  if(ir>=0)for(let k=a0;k<=a1;k++){if(k===ar)continue;const j=I.indexOf(A[k]);ca[k]=j<ir?'l':'r'}S.push({t:BT.clone(t),ca,ci,hit,txt})};
 snap(0,A.length-1,0,I.length-1,-1,-1,-1,`Gegeben: ${nm} ${SEQ(A)} und Inorder ${SEQ(I)}. Die ${nm} verrät die Wurzel, die Inorder verrät, was links und was rechts davon hängt.`);
 /** Teilbaum aus A[a0..a1] und I[i0..i1] (gleich viele Elemente) aufbauen. */
 const go=(a0,a1,i0,i1,par,side)=>{if(a0>a1)return;const ar=m==='pre'?a0:a1,key=A[ar],ir=I.indexOf(key);
  if(ir<i0||ir>i1)throw new Err(`Die Folgen passen nicht zusammen: ${key} müsste in der Inorder zwischen ${I[i0]} und ${I[i1]} stehen.`);
  const me=BT.add(t,key,par,side),nl=ir-i0,lft=I.slice(i0,ir),rgt=I.slice(ir+1,i1+1);
  snap(a0,a1,i0,i1,ar,ir,me,`Teil ${SEQ(A.slice(a0,a1+1))}: Das <b>${m==='pre'?'erste':'letzte'}</b> Element der ${nm} ist <b>${X(key)}</b> → ${par<0?'Wurzel':`Wurzel dieses Teils, ${side==='l'?'linkes':'rechtes'} Kind von ${X(L(t,par))}`}. In der Inorder steht ${lft.length?SEQ(lft)+' links davon → linker Teilbaum':'links nichts'}, ${rgt.length?SEQ(rgt)+' rechts davon → rechter Teilbaum':'rechts nichts'}.`);
  if(m==='pre'){go(a0+1,a0+nl,i0,ir-1,me,'l');go(a0+nl+1,a1,ir+1,i1,me,'r')}else{go(a0,a0+nl-1,i0,ir-1,me,'l');go(a0+nl,a1-1,ir+1,i1,me,'r')}};
 go(0,A.length-1,0,I.length-1,-1,'l');
 const other=m==='pre'?'post':'pre';
 snap(0,-1,0,-1,-1,-1,-1,`Fertig – der Baum ist eindeutig bestimmt. Probe: Inorder ${SEQ(BT.order(t,'in').map(i=>L(t,i)))} ✔, ${ORD[other]} ${SEQ(BT.order(t,other).map(i=>L(t,i)))}.`);return S}
/**
 * Reiter „Rekonstruieren“.
 * @param {object} S Zustand
 * @returns {void}
 */
function paintRec(S){const t=S.t,m=S.rec.m;if(!S.rec.a){S.rec.a=BT.order(t,m).map(i=>L(t,i)).join(', ');S.rec.i=BT.order(t,'in').map(i=>L(t,i)).join(', ')}
 S.P.innerHTML=`<div class="bt-opts"><span>Gegeben:</span><button type="button" data-rm="pre" class="${m==='pre'?'on':''}">Preorder + Inorder</button><button type="button" data-rm="post" class="${m==='post'?'on':''}">Postorder + Inorder</button><button type="button" data-b="rf">⤵ Folgen aus dem Baum oben übernehmen</button></div>
 <div class="bt-defrow"><label>${ORD[m]} <input data-b="ra" value="${X(S.rec.a)}" spellcheck="false" autocomplete="off"></label><label>Inorder <input data-b="ri" value="${X(S.rec.i)}" spellcheck="false" autocomplete="off"></label></div><div class="lk-e" data-b="re"></div>
 <div class="bt-cols"><div><div data-b="rs"></div><div data-b="rv"></div></div><div><div class="lk-txt bt-step" data-b="rt"></div><div data-b="rp"></div>
 <div class="lk-box wa"><b>Preorder + Postorder allein reichen nicht:</b> A mit nur einem Kind B hat immer Preorder ⟨A, B⟩ und Postorder ⟨B, A⟩ – egal, ob B links oder rechts hängt. Erst die Inorder (⟨B, A⟩ oder ⟨A, B⟩) entscheidet.</div></div></div>`;
 const pl=S.player=BT.player(S.Q('[data-b="rp"]'),(s,k,n)=>{const A=toks(S.rec.a),I=toks(S.rec.i),row=(lab,a,c)=>`<div class="bt-seq"><span>${lab}</span>${a.map((x,j)=>`<b class="${c[j]||''}">${X(x)}</b>`).join('')}</div>`;
  S.Q('[data-b="rs"]').innerHTML=row(ORD[m],A,s.ca)+row('Inorder',I,s.ci)+'<p class="lk-note">Gelb = Wurzel des Teils · Blau = linker Teilbaum · Orange = rechter Teilbaum · Grau = gehört nicht zu diesem Teil</p>';
  S.Q('[data-b="rv"]').innerHTML=BT.svg(s.t,{cls:s.hit>=0?{[s.hit]:'hit'}:{}});S.Q('[data-b="rt"]').innerHTML=`<b>Schritt ${k} von ${n-1}.</b> ${s.txt}`});
 const run=()=>{const e=S.Q('[data-b="re"]');try{pl.set(recSteps(m,toks(S.rec.a),toks(S.rec.i)));e.textContent=''}catch(err){if(!(err instanceof Err))throw err;e.textContent=err.m;pl.set([])}};
 let tmo=null;const inp=(k,f)=>{S.Q(`[data-b="${k}"]`).oninput=ev=>{S.rec[f]=ev.target.value;clearTimeout(tmo);tmo=setTimeout(run,300)}};inp('ra','a');inp('ri','i');
 S.Q('[data-b="rf"]').onclick=()=>{S.rec.a=null;paintRec(S)};run()}

/* ---------------------------------------------------------------- Zusammenbau */
/**
 * Erweckt das Labor in einer Karte zum Leben (Eingabe, Reiter, Klicks auf Knoten).
 * @param {HTMLElement} el Container mit BT.labHtml()
 * @param {object} card Lernkarte (Spalte) – für die Schlüssel der Animation und zum Anhalten
 * @returns {void}
 */
BT.labBind=function(el,card){const Q=s=>el.querySelector(s);
 const S={el,Q,P:Q('[data-b="pane"]'),t:null,tab:'terms',term:'depth',sel:0,rep:{dir:true,w:false},xtxt:null,trav:'pre',rec:{m:'pre',a:null,i:null},player:null};
 const keysDef=()=>String((card&&card.texts&&card.texts.A)||'8, 3, 10, 1, 6, 14, 4, 7, 13');
 /** Hält eine laufende Wiedergabe im Labor an. */
 const stopP=()=>{if(S.player)S.player.stop()};if(card)card._btStop=stopP;
 /** Zeichnet den aktiven Reiter neu. */
 const paint=()=>{stopP();S.player=null;el.querySelectorAll('[data-tab]').forEach(b=>{const on=b.dataset.tab===S.tab;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});if(!S.t){S.P.innerHTML='';return}
  ({terms:paintTerms,rep:paintRep,edges:paintEdges,trav:paintTrav,rec:paintRec})[S.tab](S)};
 /** Übernimmt den Text aus dem Eingabefeld als neuen Baum. */
 const load=txt=>{const e=Q('[data-b="err"]');try{S.t=BT.parse(txt);e.textContent='';const D=BT.depths(S.t),md=Math.max(...D);const k=Math.min(2,md),c=D.map((x,i)=>i).filter(i=>D[i]===k);S.sel=c.find(i=>S.t.n[i].l>=0||S.t.n[i].r>=0);if(S.sel===undefined)S.sel=c[0];S.xtxt=null;S.rec.a=null}catch(err){if(!(err instanceof Err))throw err;e.textContent=err.m;S.t=null}paint()};
 const def=Q('[data-b="def"]');def.value=keysDef();let tmo=null;
 def.oninput=()=>{clearTimeout(tmo);tmo=setTimeout(()=>load(def.value),350)};
 Q('[data-b="ex"]').onchange=ev=>{const e=EXAMPLES[+ev.target.value];def.value=e[0]||keysDef();load(def.value)};
 el.addEventListener('click',ev=>{const b=ev.target.closest('button');const nd=ev.target.closest('[data-n]'),row=ev.target.closest('[data-row]');
  if(nd||row){S.sel=+(nd||row).dataset[nd?'n':'row'];if(S.tab==='terms'||S.tab==='rep')paint();return}
  if(!b)return;const d=b.dataset;
  if(d.tab){S.tab=d.tab;paint()}else if(d.term){S.term=d.term;paint()}else if(d.o){if(d.o[0]==='d')S.rep.dir=d.o==='dir1';else S.rep.w=d.o==='w1';paint()}
  else if(d.tr){S.trav=d.tr;paint()}else if(d.rm){S.rec.m=d.rm;S.rec.a=null;paint()}});
 el.addEventListener('keydown',ev=>{const nd=ev.target.closest&&ev.target.closest('[data-n]');if(nd&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();nd.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
 load(def.value)};

/* ---------------------------------------------------------------- Aussehen */
const CSS=`
.bt-lab .bt-defrow{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin:6px 0}.bt-lab .bt-defrow label{display:flex;flex-direction:column;font-size:12px;color:var(--mu);flex:1;min-width:220px}
.bt-lab input,.bt-lab select{background:var(--bg);border:1px solid var(--bd);border-radius:6px;padding:5px 8px;font:13px ui-monospace,Menlo,monospace;color:var(--tx)}.bt-lab select{font-family:system-ui;max-width:100%}
.bt-hint{margin:2px 0 6px}
.bt-tabs{display:flex;gap:4px;flex-wrap:wrap;border-bottom:2px solid var(--bd);margin:10px 0 0}.bt-tabs button{border-radius:8px 8px 0 0;border-bottom:none;padding:6px 12px;font-size:13px}.bt-tabs button.on{background:var(--ac);color:#fff;border-color:var(--ac)}
.bt-pane{border:1px solid var(--bd);border-top:none;border-radius:0 0 10px 10px;padding:12px;background:var(--p);min-height:200px}
.bt-cols{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:14px;align-items:start}@media(max-width:900px){.bt-cols,.bt-rep3{grid-template-columns:1fr!important}}
.lk-cmp .bt-cols,.lk-cmp .bt-rep3{grid-template-columns:1fr}
.bt-terms{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}.bt-terms button{font-size:12.5px;padding:3px 9px;border-radius:14px}.bt-terms button.on,.bt-opts button.on{background:var(--ac);color:#fff;border-color:var(--ac)}
.bt-info{min-height:3.2em}.bt-hrec{margin:6px 0;font-family:system-ui}.bt-hrec td{text-align:left}
.bt-opts{display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-bottom:8px}.bt-opts span{font-size:12px;color:var(--mu);margin-left:6px}.bt-opts button{font-size:12.5px;padding:3px 10px}
.bt-rep3{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr) minmax(0,.8fr);gap:12px;align-items:start;margin:6px 0}.bt-rep3>div>b{display:block;color:var(--ac);margin-bottom:4px}
.bt-mat td,.bt-mat th{min-width:22px;padding:2px 5px}.bt-mat tr.on th,.bt-mat th.on{background:var(--ac);color:#fff}.bt-mat tr.on td{outline:1px solid var(--ac)}.bt-mat tr[data-row]{cursor:pointer}
.bt-adj{font:13px/1.9 ui-monospace,Menlo,monospace}.bt-adj>div{padding:0 6px;border-radius:6px;cursor:pointer}.bt-adj>div.on{background:var(--sel)}
.bt-step{min-height:3.4em}
.bt-legend{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.bt-k{display:inline-block;font-size:12px;padding:2px 9px;border-radius:12px;border:2px solid var(--nl);margin:2px 4px 2px 0}.bt-k.tree{border-color:var(--hlf)}.bt-k.back{border-color:#e5534b}.bt-k.fwd{border-color:#3b82f6}.bt-k.cross{border-color:#e8861f}
.bt-klist{display:flex;flex-wrap:wrap}
.bt-seq{display:flex;gap:4px;align-items:center;flex-wrap:wrap;margin:4px 0}.bt-seq span{font-size:12px;color:var(--mu);min-width:72px}
.bt-seq b{display:inline-block;min-width:26px;text-align:center;padding:3px 6px;border-radius:6px;border:1px solid var(--bd);background:var(--bg);font:700 13px ui-monospace,monospace}
.bt-seq b.root{background:var(--hlc);color:#111}.bt-seq b.l{background:#5aa9ff;color:#fff}.bt-seq b.r{background:#e8861f;color:#fff}.bt-seq b.dim{opacity:.35}
.bt-dot.pass{fill:var(--mu);stroke:var(--mu)}.bt-dot.want{stroke:var(--hlf);stroke-width:2}
`;
/** Stile des Labors einmal einbinden. @returns {void} */
function css(){if(typeof document==='undefined'||!document.head||document.getElementById('btLabCss'))return;const st=document.createElement('style');st.id='btLabCss';st.textContent=CSS;document.head.appendChild(st)}
css();
})();
