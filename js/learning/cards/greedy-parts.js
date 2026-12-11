/* ===== Algorithmus-Lernkarten: Vorlesung 9A – weitere Greedy-Bausteine =====
   Münzwechsel gierig („größte Münze zuerst“, mit dem Gegenbeispiel 1, 3, 4) und
   Huffman: Kodieren und Dekodieren mit dem Codebaum (Teil der Huffman-Kodierung).
   Zielgruppe sind auch Schülerinnen und Schüler: kurze Sätze, Alltagsbilder, jedes Fachwort wird erklärt. */
(function(){'use strict';
const ALK=window.ALK,fmt=ALK.fmt,Vars=ALK.Vars,Err=ALK.Err,X=ALK.X;
const FOLIE=(t)=>`<p class="mu">Quelle: Vorlesung ${t} (Folien, Cormen Kap. 15). Die Erklärung ist in einfachen Worten umgeschrieben; die Θ-Notation folgt der Vorlesung.</p>`;

/* ======================================================= Münzwechsel gierig */
/**
 * Kleinste Münzanzahl für jeden Betrag 0 … b (dynamische Programmierung wie in der Karte COIN-CHANGE).
 * Wird nur zum Vergleich benutzt, damit die Karte zeigen kann, ob Greedy optimal war.
 * @param {number[]} M Münzwerte  @param {number} b Betrag
 * @returns {{z:number[],c:number[]}} z[x] = kleinste Anzahl (Infinity = nicht möglich), c[x] = letzte Münze dafür
 */
function optCoins(M,b){const z=[0],c=[0];for(let x=1;x<=b;x++){z[x]=Infinity;c[x]=0;for(const m of M)if(m<=x&&z[x-m]+1<z[x]){z[x]=z[x-m]+1;c[x]=m}}return{z,c}}
/**
 * Zeichnet die genommenen Münzen als runde Plaketten und den Restbetrag.
 * @param {number[]} taken genommene Münzen  @param {number} rest offener Betrag  @param {number} b Betrag  @param {number} [hi] Index der neuesten Münze
 * @returns {object} Ansicht {k:'html'}
 */
function purse(taken,rest,b,hi){const C={1:'#d9a066',2:'#d9a066',5:'#d9a066',10:'#ffd34d',20:'#ffd34d',25:'#c9c9d6',50:'#ffd34d'};
 const coin=(m,i)=>`<span style="display:inline-flex;align-items:center;justify-content:center;width:${m>=10?38:32}px;height:${m>=10?38:32}px;border-radius:50%;background:${C[m]||'#9ecbff'};color:#111;font:700 13px ui-monospace,monospace;border:2px solid ${i===hi?'var(--hlw)':'#7a6a40'};${i===hi?'box-shadow:0 0 0 3px var(--hlc);':''}">${m}</span>`;
 return{k:'html',html:`<div class="lk-vlab">Bezahlt: ${b - rest} von ${b} · noch offen: <b>${rest}</b></div><div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:40px;max-width:620px">${taken.length?taken.map(coin).join(''):'<span class="mu">(noch keine Münze)</span>'}</div>`}}
ALK.add({id:'coingreedy',ex:'Münzwechsel gierig (größte Münze zuerst)',cat:'greedy',ico:'💰',title:'Münzwechsel gierig',sub:'Immer die größte Münze nehmen, die noch passt – klappt oft, aber nicht immer',tag:'O(k + b)',
in:[{id:'M',lab:'Münzwerte M (1 bis 6 verschiedene Werte)',t:'arr',def:[25,10,5,1],min:1,max:6,lo:1,hi:99,rn:4,rlo:1,rhi:30},{id:'b',lab:'Betrag b (1 bis 200)',t:'int',def:63,lo:1,hi:200}],
chk:i=>new Set(i.M.map(Number)).size!==i.M.length?'Jeder Münzwert darf nur einmal vorkommen.':null,
sim(inp,R){R.label({take:'Münzen genommen',cmp:'Vergleiche M[i] ≤ rest'});
 const M=inp.M.map(Number).sort((a,b)=>b-a),k=M.length,b=inp.b,sorted=inp.M.every((x,i)=>i===0||inp.M[i-1]>x),taken=[],cnt=new Array(k).fill(0);let rest=b;
 const T=cur=>({k:'table',lab:'Münzsorten (größte zuerst) und wie oft sie genommen wurden',head:M.map(String),side:['genommen'],rows:[cnt.map(String)],cls:cur>=0?{['0:'+cur]:'sw'}:{}});
 const V=(cur,hi)=>[purse(taken,rest,b,hi),T(cur),Vars([['rest (noch offen)',rest],['anzahl (Münzen)',taken.length]],'Variablen')];
 R.start(V(-1),`Wir sollen <b>${b}</b> bezahlen, mit möglichst wenigen Münzen. Es gibt die Münzen ${M.join(', ')}.${sorted?'':' (Sie wurden zuerst nach Größe sortiert, größte zuerst.)'} Die gierige Regel: <b>immer die größte Münze, die noch passt</b>.`,{ln:0,s:`rest = ${b}`});
 for(let i=0;i<k;i++){
  if(rest===0){R.step(V(-1),`Der Betrag ist vollständig bezahlt (rest = 0). Die übrigen Münzsorten (${M.slice(i).join(', ')}) werden nicht mehr gebraucht.`,{ln:R.L('while M[i] <= rest'),s:`rest = 0`,ch:[],grp:'Fertig bezahlt'});break}
  let first=true;
  while(M[i]<=rest){R.inc('cmp');rest-=M[i];taken.push(M[i]);cnt[i]++;R.inc('take');
   R.step(V(i,taken.length-1),`Die größte Münze, die noch passt, ist <b>${M[i]}</b> (${M[i]} ≤ ${rest+M[i]}). Nimm sie! Noch offen: ${rest+M[i]} − ${M[i]} = <b>${rest}</b>.`,{ln:R.L('rest = rest - M[i]'),s:`rest = ${rest}, anzahl = ${taken.length}`,ch:[],grp:first?`Münze ${M[i]}`:null,inv:`Die genommenen Münzen ergeben zusammen ${b - rest} = b − rest ✔`});first=false}
  R.inc('cmp');
  if(rest>0)R.step(V(i),`Die ${M[i]} ist jetzt zu groß (${M[i]} &gt; ${rest}). Weiter mit der nächstkleineren Münze${i+1<k?` (${M[i+1]})`:''}.`,{ln:R.L('while M[i] <= rest'),s:`rest = ${rest}, anzahl = ${taken.length}`,ch:[],grp:first?`Münze ${M[i]}`:null})}
 if(rest>0)R.step(V(-1),`Alle Münzsorten sind durch, aber <b>${rest}</b> bleibt offen – mit diesen Münzen lässt sich der Rest nicht bezahlen (es fehlt eine kleine Münze wie die 1).`,{ln:R.L('print "Rest"'),s:`rest = ${rest}`,grp:'Rest bleibt'});
 const o=optCoins(M,b),opt=o.z[b];let optL=[];if(opt<Infinity){let x=b;while(x>0){optL.push(o.c[x]);x-=o.c[x]}optL.sort((a,c)=>c-a)}
 const good=rest===0&&taken.length===opt;
 R.step(V(-1),`<code>return anzahl</code> → Greedy nimmt <b>${taken.length}</b> Münze(n)${rest===0?': '+taken.join(' + ')+' = '+b:''}. ${opt===Infinity?'Auch die beste Lösung kann diesen Betrag nicht bezahlen.':good?`Das ist hier auch die <b>beste</b> Lösung ✔.`:`<b>Aber:</b> Es geht besser! Optimal sind <b>${opt}</b> Münze(n): ${optL.join(' + ')} = ${b}. Die gierige Wahl war hier falsch ✘.`}`,{ln:R.L('return anzahl'),s:`anzahl = ${taken.length}`,grp:'Ergebnis prüfen'});
 R.final=`Greedy: <b>${taken.length}</b> Münze(n)${rest>0?`, Rest ${rest} offen`:''}. Beste mögliche Anzahl: <b>${opt===Infinity?'nicht bezahlbar':opt}</b>. ${good?'Mit diesen Münzen war die gierige Regel optimal.':opt===Infinity?'':'Hier versagt die gierige Regel – dafür braucht man die Tabelle aus der Karte „Münzwechsel (COIN-CHANGE)“.'} Die Schleifen laufen ${R.c.cmp}-mal: höchstens k + Anzahl der Münzen.`},
eli:{what:'Du sollst einen Betrag mit <b>möglichst wenigen Münzen</b> bezahlen. Die „gierige“ Regel (Greedy) lautet: <b>Nimm immer die größte Münze, die noch passt.</b> Mit Euro- oder Cent-Münzen klappt das prima – mit manchen anderen Münzsätzen aber nicht.',
 prob:'Die Tabelle der dynamischen Programmierung (Karte COIN-CHANGE) findet immer die beste Lösung, rechnet aber jeden Betrag von 1 bis b aus. Die gierige Regel ist viel einfacher. Die Frage aus Vorlesung 9A ist: <b>Wann reicht die einfache Regel?</b>',
 idea:'Stell dir eine Kasse vor: Beim Wechselgeld greifst du zuerst zur größten Münze, die nicht zu viel ist, dann wieder zur größten und so weiter.</p><p><b>Beispiel 1</b> (Vorlesung 9A, Münzen 1, 5, 10, 25, Betrag 63):<table class="lk-extab"><tr><th>Schritt</th><th>Münze</th><th>noch offen</th></tr><tr><td>1</td><td>25</td><td>38</td></tr><tr><td>2</td><td>25</td><td>13</td></tr><tr><td>3</td><td>10</td><td>3</td></tr><tr><td>4–6</td><td>1, 1, 1</td><td>0</td></tr></table><b>Ergebnis:</b> 6 Münzen – das ist optimal.</p><p><b>Beispiel 2</b> (Münzen 1, 3, 4, Betrag 6): Greedy nimmt 4 + 1 + 1 = <b>3 Münzen</b>. Aber 3 + 3 sind nur <b>2 Münzen</b>! Die gierige Regel ist hier <b>falsch</b>. Probier es oben mit M = 4, 3, 1 und b = 6 aus.',
 steps:['<b>Sortieren:</b> Münzen nach Größe ordnen, größte zuerst.','<b>Größte passende Münze nehmen:</b> Solange die aktuelle Münze nicht größer als der offene Rest ist, nimm sie und ziehe sie vom Rest ab.','<b>Nächstkleinere Münze:</b> Passt die Münze nicht mehr, geht es mit der nächstkleineren weiter.','<b>Fertig,</b> wenn der Rest 0 ist (oder alle Münzsorten durch sind).'],
 why:'Bei Münzsätzen wie 1, 5, 10, 25 (oder unseren Euro-Cent-Münzen) kann man zeigen: Eine beste Lösung enthält immer die größte passende Münze – die <b>Greedy-Wahl-Eigenschaft</b> gilt. Bei 1, 3, 4 und Betrag 6 gilt sie nicht: Die 4 steckt in <b>keiner</b> besten Lösung. Darum muss man für jedes Problem <b>beweisen</b>, dass Greedy klappt. Sonst braucht man dynamische Programmierung.',
 elems:'Jede Münzsorte wird genau einmal angesehen. Von jeder Sorte werden so viele Münzen genommen, wie hineinpassen. Eine einmal genommene Münze wird nie zurückgelegt.',
 words:['<b>Greedy („gierig“):</b> in jedem Schritt das nehmen, was gerade am besten aussieht – ohne es später zurückzunehmen.','<b>Greedy-Wahl-Eigenschaft:</b> Es gibt eine beste Lösung, die die gierige Wahl enthält.','<b>Gegenbeispiel:</b> ein einziges Beispiel, das zeigt, dass eine Regel nicht immer stimmt (hier: 1, 3, 4 und Betrag 6).']},
vars:[['M','Münzwerte, absteigend sortiert (M[0] ist die größte).'],['k','Anzahl der Münzsorten.'],['b','Der Betrag.'],['rest','Noch offener Betrag.'],['anzahl','Wie viele Münzen bisher genommen wurden.'],['i','Münzsorte, die gerade benutzt wird.']],
time:{best:'Θ(k)',avg:'O(k + b)',worst:'O(k + b)',why:'<p><b>Wie kommt man darauf?</b> Die äußere Schleife sieht jede der k Münzsorten einmal an. Die innere Schleife läuft einmal pro genommener Münze – und es sind höchstens b Münzen (bei lauter 1ern). Zusammen <b>O(k + b)</b>. Meist sind es viel weniger, weil große Münzen den Rest schnell verkleinern.</p><p>Sind die Münzen noch nicht sortiert, kommt O(k lg k) für das Sortieren dazu. Zum Vergleich: Die DP-Tabelle braucht Θ(k · b).</p>'+FOLIE('9A')},
space:{big:'Θ(1)',why:'<p>Nur rest, anzahl und i: Θ(1). (Wer die Münzen einzeln aufschreiben will, braucht dafür eine Liste.)</p>'},
pro:['Sehr einfach und schnell.','Für Euro-, Cent- und Dollar-Münzen immer optimal.','Braucht keine Tabelle.'],
con:['Nicht immer optimal: Bei 1, 3, 4 und Betrag 6 nimmt Greedy 3 Münzen statt 2.','Findet manchmal gar keine Lösung, obwohl es eine gibt (z. B. Münzen 5 und 3, Betrag 6: Greedy nimmt 5, Rest 1 – aber 3 + 3 ginge).','Man muss für jeden Münzsatz erst beweisen, dass die Regel stimmt.'],
inv:{loop:'innere while-Schleife',formal:'Vor jedem Durchlauf gilt: Die bisher genommenen anzahl Münzen haben zusammen den Wert b − rest, und rest ≥ 0. (eigene Formulierung – die Folie zeigt keinen Pseudocode)',
 init:'Am Anfang ist anzahl = 0 und rest = b: Null Münzen ergeben 0 = b − b ✔.',keep:'Eine Münze M[i] ≤ rest wird genommen: Der Wert der Münzen steigt um M[i], rest sinkt um M[i] und bleibt ≥ 0.',term:'Nach allen Schleifen ist rest = 0 (dann ist b genau bezahlt) oder kein Münzwert passt mehr.',
 simple:{stay:'Die genommenen Münzen plus der offene Rest ergeben immer genau den Betrag.',before:'Am Anfang ist noch nichts bezahlt, der ganze Betrag ist offen.',keep:'Jede Münze, die wir nehmen, verkleinert den offenen Rest um genau ihren Wert.',end:'Ist der Rest 0, ist alles bezahlt.',ex:'Nach 25 + 25 ist rest = 13, und 50 + 13 = 63 ✔.'}}});

/* ======================================================= Huffman: Kodieren und Dekodieren */
let HID=0;
/** Knoten des Codebaums (Blatt: Zeichen c gesetzt). @returns {object} */
const hNode=(c,f,l,r)=>({c,f,l,r,id:HID++});
/**
 * Baut den Huffman-Baum genau wie die Karte „Huffman-Kodierung“ (bei Gleichstand der zuerst eingereihte Baum),
 * damit beide Karten denselben Baum und dieselben Codewörter zeigen.
 * @param {string[]} C Zeichen  @param {number[]} F Häufigkeiten  @returns {object} Wurzel
 */
function build(C,F){HID=0;let o=0;const Q=C.map((c,i)=>{const t=hNode(c,F[i],null,null);t.o=o++;return t});
 const ext=()=>{let m=0;for(let i=1;i<Q.length;i++)if(Q[i].f<Q[m].f||(Q[i].f===Q[m].f&&Q[i].o<Q[m].o))m=i;return Q.splice(m,1)[0]};
 while(Q.length>1){const x=ext(),y=ext(),z=hNode('',x.f+y.f,x,y);z.o=o++;Q.push(z)}return Q[0]}
/** Codewörter aller Blätter (links 0, rechts 1). @returns {Object<string,string>} */
function codesOf(t,p,out){out=out||{};if(!t.l){out[t.c]=p||'0';return out}codesOf(t.l,p+'0',out);codesOf(t.r,p+'1',out);return out}
/** Codebaum ins Format von ALK.drawTree; Kanten tragen 0/1 über die Unterschrift der Kinder. @returns {object} */
function toTree(t,cls,codes){const leaf=!t.l;return{keys:leaf?[t.c,t.f]:[t.f],ch:leaf?[]:[toTree(t.l,cls,codes),toTree(t.r,cls,codes)],cls:cls[t.id]||'',sub:leaf?codes[t.c]:undefined}}
/** Zeichen aus der Eingabe lesen. @returns {string[]} */
const chars=s=>String(s).split(/[\s,;]+/).filter(Boolean);
/** Bitfolge aus der Eingabe lesen (Leerzeichen erlaubt). @returns {string} */
const bitsOf=s=>String(s).replace(/\s+/g,'');
/**
 * Zeigt die Bitfolge: schon gelesene Bits gruppiert nach Codewort, das aktuelle Bit markiert.
 * @param {string} B Bits  @param {number} pos aktuelles Bit (-1 = keins)  @param {number[]} cuts Stellen, an denen ein Codewort endete
 * @returns {object} Ansicht {k:'html'}
 */
function bitView(B,pos,cuts){let h='';for(let i=0;i<B.length;i++){const cur=i===pos,done=i<pos||pos<0&&cuts.length&&i<cuts[cuts.length-1];
  h+=`<span style="display:inline-block;width:22px;text-align:center;padding:3px 0;border-radius:4px;font:700 15px ui-monospace,monospace;${cur?'background:var(--hlc);color:#111;':done?'opacity:.55;':''}">${B[i]}</span>`;if(cuts.includes(i+1)&&i+1<B.length)h+='<span style="display:inline-block;width:2px;height:20px;background:var(--hlw);margin:0 3px;vertical-align:middle"></span>'}
 return{k:'html',html:`<div class="lk-vlab">Bitfolge (rote Striche = hier endete ein Codewort)</div><div style="display:flex;flex-wrap:wrap;align-items:center">${h}</div>`}}
ALK.add({id:'huffcode',ex:'Huffman: Kodieren und Dekodieren',cat:'greedy',ico:'🔐',title:'Huffman: Kodieren und Dekodieren',sub:'Mit dem Codebaum Bits in Buchstaben verwandeln – und zurück',tag:'Θ(Anzahl Bits)',
in:[{id:'c',lab:'Zeichen (2 bis 8, getrennt durch Komma oder Leerzeichen)',t:'str',def:'a, b, c, d, e, f',maxLen:40,lower:false},{id:'f',lab:'Häufigkeiten f (gleich viele wie Zeichen)',t:'arr',def:[45,13,12,16,9,5],min:2,max:8,lo:1,hi:999,rn:6,rhi:50},{id:'bits',lab:'Bitfolge zum Dekodieren (nur 0 und 1, höchstens 40)',t:'str',def:'1010111',maxLen:60,lower:false}],
chk:i=>{const c=chars(i.c),B=bitsOf(i.bits);if(c.length<2||c.length>8)return 'Bitte 2 bis 8 Zeichen angeben.';if(c.some(x=>x.length!==1))return 'Jedes Zeichen muss genau ein Buchstabe oder eine Ziffer sein (z. B. a, b, c).';if(new Set(c).size!==c.length)return 'Jedes Zeichen darf nur einmal vorkommen.';if(c.length!==i.f.length)return `Es gibt ${c.length} Zeichen, aber ${i.f.length} Häufigkeiten – es müssen gleich viele sein.`;if(!/^[01]+$/.test(B))return 'Die Bitfolge darf nur aus 0 und 1 bestehen.';if(B.length>40)return 'Höchstens 40 Bits.';return null},
sim(inp,R){R.label({bits:'Bits gelesen',chars:'Zeichen erkannt'});
 const C=chars(inp.c),F=inp.f,B=bitsOf(inp.bits),root=build(C,F),codes=codesOf(root,'');
 const CT={k:'table',lab:'Codewörter (Weg von der Wurzel: links 0, rechts 1)',head:C,side:['Code'],rows:[C.map(c=>codes[c])],cls:{}};
 let x=root,text='';const cuts=[],path=[root.id];
 const V=(pos,leaf)=>{const cls={};path.forEach(id=>cls[id]='hf');cls[x.id]=leaf?'hw':'hc';
  return[{k:'html',html:`<div class="lk-vlab">Codebaum (unter jedem Blatt steht sein Codewort; links = 0, rechts = 1)</div>${ALK.drawTree(toTree(root,cls,codes))}<div class="lk-vnote">Gelb = hier stehen wir gerade · Grün = Weg seit der Wurzel · Rot = Blatt erreicht</div>`},bitView(B,pos,cuts),Vars([['text (dekodiert)',text?'„'+text+'“':'–'],['x (aktueller Knoten)',x.l?'innerer Knoten '+x.f:'Blatt '+x.c]],'Variablen')]};
 R.start(V(-1),`Das ist der Huffman-Baum für ${C.map((c,i)=>`${c}: ${F[i]}`).join(', ')}. Wir <b>dekodieren</b> die Bitfolge <b>${B}</b>: Wir starten an der Wurzel und gehen bei 0 nach links, bei 1 nach rechts.`,{ln:R.L('x = root'),s:'text = „“'});
 for(let i=0;i<B.length;i++){const bit=B[i],gw=x===root?`Codewort ${cuts.length+1}`:null;x=bit==='0'?x.l:x.r;path.push(x.id);R.inc('bits');
  if(x.l){R.step(V(i),`Bit ${i+1} ist <b>${bit}</b> → nach <b>${bit==='0'?'links':'rechts'}</b>. Hier ist noch kein Blatt, also weiterlesen.`,{ln:R.L(bit==='0'?'x = x.left':'x = x.right'),s:`text = „${text}“`,ch:[],grp:gw,inv:`text enthält die Zeichen der Bits 1 bis ${cuts.length?cuts[cuts.length-1]:0}, x ist der Knoten zu den Bits danach ✔`})}
  else{text+=x.c;cuts.push(i+1);R.inc('chars');
   R.step(V(i,true),`Bit ${i+1} ist <b>${bit}</b> → nach <b>${bit==='0'?'links':'rechts'}</b>. Das ist ein <b>Blatt</b>: das Zeichen <b>${X(x.c)}</b> (Code ${codes[x.c]}). Wir schreiben es auf – text = „${X(text)}“ – und springen zurück zur Wurzel.`,{ln:R.L('text = text + x.ch'),s:`text = „${text}“`,ch:[],grp:gw});
   x=root;path.length=0;path.push(root.id)}}
 const tail=x!==root;
 if(tail)R.step(V(-1),`Die Bits sind zu Ende, aber wir sind nicht bei einem Blatt angekommen. Die letzten ${B.length-(cuts[cuts.length-1]||0)} Bit(s) ergeben <b>kein ganzes Codewort</b> – sie werden ignoriert.`,{ln:R.L('return text'),s:`text = „${text}“`,grp:'Ende'});
 const enc=text.split('').map(c=>codes[c]);
 R.step([V(-1)[0],CT,Vars([['dekodiert',text?'„'+text+'“':'–'],['wieder kodiert',enc.join(' ')||'–']],'Probe: Kodieren')],`<b>Kodieren</b> ist die Gegenrichtung: Jedes Zeichen wird durch sein Codewort ersetzt. „${X(text)}“ → ${enc.join(' ')||'–'} = <b>${enc.join('')||'–'}</b>${tail?' (ohne die unvollständigen Bits am Ende)':' – genau die Bitfolge vom Anfang ✔'}.`,{ln:R.L('code = code + CODE-OF'),s:`code = ${enc.join('')}`,grp:'Probe: wieder kodieren'});
 R.final=`Dekodiert: <b>„${X(text)}“</b> (${R.c.chars} Zeichen aus ${R.c.bits} Bits). Jedes Bit ist genau ein Schritt im Baum – das ist Θ(Anzahl der Bits). Mit fester Länge (${Math.max(1,Math.ceil(Math.log2(C.length)))} Bit je Zeichen) hätte derselbe Text ${text.length*Math.max(1,Math.ceil(Math.log2(C.length)))} Bit gebraucht.`},
eli:{what:'Mit dem <b>Huffman-Codebaum</b> kann man in beide Richtungen übersetzen. <b>Kodieren:</b> Jedes Zeichen wird durch sein Codewort aus 0 und 1 ersetzt. <b>Dekodieren:</b> Aus einer langen Bitfolge werden wieder Buchstaben – ohne dass zwischen den Codewörtern Trennzeichen stehen.',
 prob:'Wie weiß man bei „1010111“, wo ein Codewort aufhört? Bei Huffman ist <b>kein Codewort der Anfang eines anderen</b> (Präfixcode). Darum gibt es nur eine einzige richtige Lesart – und der Baum zeigt sie.',
 idea:'Stell dir den Baum wie ein Labyrinth mit Weggabelungen vor: Bei <b>0</b> gehst du <b>links</b>, bei <b>1</b> <b>rechts</b>. Sobald du an einem Blatt (einem Buchstaben) ankommst, schreibst du ihn auf und fängst wieder oben an der Wurzel an.</p><p><b>Beispiel Dekodieren</b> (Vorlesung 9A, Codes a = 0, b = 101, c = 100, d = 111, e = 1101, f = 1100):<table class="lk-extab"><tr><th>Bits</th><th>Weg</th><th>Zeichen</th></tr><tr><td>1 0 1</td><td>Wurzel → rechts → links → rechts</td><td><b>b</b></td></tr><tr><td>0</td><td>Wurzel → links</td><td><b>a</b></td></tr><tr><td>1 1 1</td><td>Wurzel → rechts → rechts → rechts</td><td><b>d</b></td></tr></table><b>Ergebnis:</b> 1010111 = <b>bad</b>.</p><p><b>Beispiel Kodieren:</b> face → 1100 · 0 · 100 · 1101 = <b>110001001101</b> (zwölf Bit).',
 steps:['<b>Kodieren:</b> Für jedes Zeichen im Text sein Codewort aus der Tabelle (Weg von der Wurzel zum Blatt) hinschreiben – alles direkt hintereinander.','<b>Dekodieren – Start:</b> Stelle dich an die Wurzel des Baums.','<b>Bit lesen:</b> Bei 0 gehe zum linken Kind, bei 1 zum rechten.','<b>Blatt erreicht?</b> Dann das Zeichen aufschreiben und zurück zur Wurzel.','<b>Wiederholen,</b> bis alle Bits gelesen sind.'],
 why:'Zeichen stehen nur in den <b>Blättern</b>. Wenn man an einem Blatt ankommt, kann es nicht noch weiter gehen – also ist das Codewort genau hier zu Ende. Darum ist kein Codewort der Anfang eines anderen, und jede Bitfolge lässt sich nur auf <b>eine</b> Weise lesen.</p><p><b>Wichtig:</b> Wer dekodieren will, braucht <b>denselben</b> Baum wie der, der kodiert hat. Darum wird der Baum (oder die Häufigkeiten) mitgespeichert.',
 elems:'Jedes Bit wird genau <b>einmal</b> gelesen und ist genau ein Schritt im Baum. Der Baum selbst wird nicht verändert.',
 words:['<b>Kodieren:</b> Text → Bits.','<b>Dekodieren:</b> Bits → Text.','<b>Präfixcode:</b> Kein Codewort ist der Anfang eines anderen.','<b>Blatt:</b> Knoten ohne Kinder – hier steht ein Zeichen.','<b>Wurzel:</b> der oberste Knoten, an dem jedes Codewort beginnt.']},
vars:[['bits','Die Bitfolge (Feld aus 0 und 1).'],['n','Anzahl der Bits.'],['root','Wurzel des Codebaums.'],['x','Knoten, an dem wir gerade stehen.'],['text','Bisher dekodierte Zeichen.'],['code','Beim Kodieren: die zusammengesetzte Bitfolge.']],
time:{best:'Θ(m)',avg:'Θ(m)',worst:'Θ(m)',why:'<p><b>Wie kommt man darauf?</b> m = Anzahl der Bits. Beim Dekodieren ist jedes Bit genau ein Schritt im Baum (links oder rechts), dazu ab und zu „Zeichen aufschreiben“: <b>Θ(m)</b>.</p><p>Beim Kodieren schlägt man jedes Zeichen in einer Tabelle nach und hängt sein Codewort an: Θ(Länge des Ergebnisses). (Das Editor-Beispiel sucht das Codewort jedes Mal im Baum – das ist langsamer, aber einfacher zu schreiben.)</p>'+FOLIE('9A')},
space:{big:'Θ(n)',why:'<p>Der Codebaum mit n Zeichen hat 2n − 1 Knoten: Θ(n). Dazu kommt der Ausgabetext. Beim Dekodieren selbst braucht man nur den Zeiger x.</p>'},
pro:['Eindeutig: Es braucht keine Trennzeichen zwischen den Codewörtern.','Schnell: Jedes Bit ist ein einziger Schritt.','Kodieren und Dekodieren benutzen denselben Baum.'],
con:['Ohne den passenden Baum kann man nichts dekodieren.','Schon ein einziges falsches Bit kann den ganzen Rest durcheinanderbringen.','Man muss den Text Bit für Bit lesen, man kann nicht mitten hineinspringen.'],
inv:{loop:'for-Schleife über die Bits',formal:'Vor dem Durchlauf mit Bit i gilt: text ist die Dekodierung der Bits bis zum letzten erreichten Blatt, und x ist der Knoten, den die restlichen gelesenen Bits von der Wurzel aus erreichen. (eigene Formulierung nach der Folie „Kodieren und Dekodieren mit dem Codebaum“)',
 init:'Am Anfang ist text leer und x die Wurzel – es wurden noch keine Bits gelesen ✔.',keep:'Ein Bit bewegt x eine Ebene nach unten. Ist x danach ein Blatt, ist ein Codewort vollständig: Sein Zeichen kommt an text, und x springt zur Wurzel.',term:'Nach dem letzten Bit enthält text alle vollständigen Codewörter.',
 simple:{stay:'Alles, was wir aufgeschrieben haben, stimmt – und wir stehen im Baum genau da, wohin uns die übrigen Bits führen.',before:'Am Anfang haben wir nichts gelesen und stehen an der Wurzel.',keep:'Jedes Bit ist ein Schritt nach links oder rechts. Am Blatt schreiben wir das Zeichen auf und fangen oben neu an.',end:'Sind alle Bits gelesen, steht der ganze Text da.',ex:'Nach 101 steht „b“ da und wir sind wieder an der Wurzel. Das nächste Bit 0 führt sofort zu a.'}}});
})();
