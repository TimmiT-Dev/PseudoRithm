"use strict";
/**
 * Animation im Editor
 *
 * S
 * p
 * i
 * e
 * l
 * t
 *  
 * d
 * i
 * e
 *  
 * a
 * u
 * f
 * g
 * e
 * z
 * e
 * i
 * c
 * h
 * n
 * e
 * t
 * e
 * n
 *  
 * E
 * r
 * e
 * i
 * g
 * n
 * i
 * s
 * s
 * e
 *  
 * a
 * b
 *  
 * (
 * F
 * e
 * l
 * d
 * e
 * r
 * ,
 *  
 * S
 * t
 * a
 * c
 * k
 * ,
 *  
 * Q
 * u
 * e
 * u
 * e
 * ,
 *  
 * B
 * ä
 * u
 * m
 * e
 * ,
 *  
 * H
 * a
 * s
 * h
 * -
 * K
 * e
 * t
 * t
 * e
 * n
 * ,
 *  
 * T
 * a
 * b
 * e
 * l
 * l
 * e
 * n
 * )
 * .
 *  
 * G
 * l
 * e
 * i
 * c
 * h
 * e
 *  
 * D
 * a
 * r
 * s
 * t
 * e
 * l
 * l
 * u
 * n
 * g
 *  
 * w
 * i
 * e
 *  
 * i
 * n
 *  
 * d
 * e
 * n
 *  
 * L
 * e
 * r
 * n
 * k
 * a
 * r
 * t
 * e
 * n
 *  
 * (
 * A
 * L
 * K
 * .
 * r
 * e
 * n
 * d
 * e
 * r
 * V
 * i
 * e
 * w
 * s
 * )
 * ,
 *  
 * a
 * l
 * t
 * e
 * r
 *  
 * Z
 * e
 * i
 * c
 * h
 * e
 * n
 * c
 * o
 * d
 * e
 *  
 * b
 * l
 * e
 * i
 * b
 * t
 *  
 * a
 * l
 * s
 *  
 * R
 * ü
 * c
 * k
 * f
 * a
 * l
 * l
 * .
 */
let tr=null,fr=0,pt=null;
/**
 * fv: Wert als Text (Strings in Anführungszeichen, NIL für null); OP: Vergleichsoperator-Symbole.
 */
const fv=v=>typeof v==='string'?JSON.stringify(v):v===null?'NIL':String(v),OP={'===':'=','!==':'≠'};
/**
 * Wechselt zwischen den Reitern „Komplexität“ und „Animation“.
 * @param {"cx"|"an"} t
 */
function tab(t){$('#cx').style.display=t==='cx'?'':'none';$('#an').style.display=t==='an'?'':'none';document.querySelectorAll('.tb').forEach(b=>b.classList.toggle('on',b.dataset.t===t))}
/**
 * Rekonstruiert den Zustand aller Felder nach k aufgezeichneten Ereignissen.
 * @param {number} k
 * @returns {Array}
 */
function stateAt(k){const s=tr.init.map(x=>Array.isArray(x)?x.slice():x&&typeof x==='object'?{...x}:x);for(let n=0;n<k;n++){const e=tr.ev[n];if(e.t==='w')s[e.a][e.i]=e.v;else if(e.t==='x'){const a=s[e.a];[a[e.i],a[e.j]]=[a[e.j],a[e.i]]}}return s}
/**
 * Hält die automatische Wiedergabe an.
 */
function stop(){clearInterval(pt);pt=null;$('#apl').textContent='▶'}
/**
 * Anzahl der Animationsschritte des aktuellen Modus (Lernkarte, Strukturen, Tabellen, Aufrufe, Felder).
 * @returns {number}
 */
function fc(){return tr?tr.mode==='lk'?tr.lk.N:tr.mode==='sn'?tr.sn.length:tr.mode==='lv'?tr.lv.length:tr.mode==='cs'?tr.cs.length:tr.ev.length:0}
/**
 * Springt zu Schritt k (begrenzt) und zeichnet neu.
 * @param {number} k
 */
function go(k){if(!tr)return;fr=Math.max(0,Math.min(fc(),k));anDraw();if(fr===fc())stop()}
/**
 * Startet/stoppt die Wiedergabe der Animation (Geschwindigkeit aus dem Auswahlfeld).
 */
function play(){if(!tr){run();return}if(!fc())return;if(pt)return stop();if(fr>=fc())fr=0;$('#apl').textContent='⏸';pt=setInterval(()=>go(fr+1),+$('#spd').value)}
/**
 * Setzt eine neue Aufzeichnung (oder null) und startet die Wiedergabe.
 * @param {Object|null} t Aufzeichnung des Worker-Laufs
 */
function anSet(t){stop();tr=t;fr=0;if(t&&!t.mode)t.mode=pickMode(t);const n=fc();$('#asl').max=n;$('#asl').disabled=!n;anDraw();if(t&&n){tab('an');play()}}
/**
 * Zeichnet den aktuellen Schritt (Felder mit Vergleichen/Vertauschungen/Schreibzugriffen) und die Beschreibung.
 */
function anDraw(){const v=$('#anv'),tx=$('#ant'),st=$('#ans');
 if(tr&&tr.mode&&tr.mode!=='arr')return anDraw2(v,tx,st);
 if(!tr){v.innerHTML='<p class="mu">Drücke ▶ – der Code wird ausgeführt und danach hier Schritt für Schritt abgespielt. Es erscheint der Ablauf mit Vergleichen und Vertauschungen für die aktuellen Eingaben.</p>';tx.textContent=st.textContent='';return}
 const n=tr.ev.length;if(!n){v.innerHTML='<p class="mu">Bei diesem Lauf gab es keine Vergleiche oder Schreibzugriffe auf Eingabe-Arrays – dafür gibt es hier keine Animation.</p>';tx.textContent=st.textContent='';return}
 const S=stateAt(fr),e=fr?tr.ev[fr-1]:null,hi={};let c=0,x=0,w=0;
 for(let i=0;i<fr;i++){const q=tr.ev[i];q.t==='c'?c++:q.t==='x'?x++:w++}
 if(e){if(e.t==='c')e.p.forEach(p=>hi[p[0]+':'+p[1]]='hc');else if(e.t==='w')hi[e.a+':'+e.i]='hw';else{hi[e.a+':'+e.i]='hw';hi[e.a+':'+e.j]='hw'}}
 const fin=fr===n&&tr.done,srch=/SEARCH|SUCHE|FIND/i.test(tr.name),a0=tr.init.findIndex(q=>Array.isArray(q)||typeof q==='string');
 const found=fin&&srch&&Number.isInteger(tr.rv)&&a0>=0&&tr.rv>=0&&tr.rv<S[a0].length;if(found)hi[a0+':'+tr.rv]='hf';
 v.innerHTML=dArr(S,hi)||S.map((a,ai)=>{if(!(Array.isArray(a)||typeof a==='string')||(Array.isArray(a)&&a.some(q=>q&&typeof q==='object')))return'';
  const L=[...a].slice(0,60),nums=Array.isArray(a)&&L.every(q=>typeof q==='number'),m=Math.max(1,...L.map(q=>Math.abs(q)||0));
  return`<div class="mu">${esc(tr.names[ai])}</div><div class="arr">${L.map((q,i)=>`<div class="cl ${hi[ai+':'+i]||''}">${nums?`<div class="bar" style="height:${Math.max(4,Math.round(64*Math.abs(q)/m))}px"></div>`:''}<b class="${nums?'':'box'}">${esc(q===undefined?'':String(q))}</b><i>${i}</i></div>`).join('')}</div>`}).join('');
 let t='Startzustand – ▶ drücken oder Regler bewegen.';
 if(e){const nm=i=>tr.names[i],f=p=>`${nm(p[0])}[${p[1]}]`;
  if(e.t==='c')t=`Vergleich ${e.p.map(f).join(' und ')}: ${fv(e.x)} ${OP[e.o]||e.o} ${fv(e.y)} → ${e.r?'wahr':'falsch'}`;
  else if(e.t==='w')t=`Schreibe ${fv(e.v)} nach ${nm(e.a)}[${e.i}]`;
  else t=`Vertausche ${nm(e.a)}[${e.i}] (${fv(S[e.a][e.j])}) ↔ ${nm(e.a)}[${e.j}] (${fv(S[e.a][e.i])})`}
 if(found)t+=` · Ergebnis: gefunden bei Index ${tr.rv}`;else if(fin&&srch&&tr.rv===null)t+=' · Ergebnis: NIL (nicht gefunden)';
 tx.textContent=t;st.textContent=`Schritt ${fr}/${n} · Vergleiche: ${c} · Vertauschungen: ${x} · Schreibzugriffe: ${w}`+(tr.tc?' · (Aufzeichnung nach 20000 Ereignissen beendet)':'');
 $('#asl').value=fr}
/* ===== Struktur-Animationen: Stack, Queue, Bäume, Hash-Ketten, Tabellen ===== */
const isO=x=>x&&typeof x==='object'&&!Array.isArray(x),HQ=(o,...ks)=>ks.find(k=>k in o);
/**
 * Erkennt Baumknoten (Binärbaum, 2-3-Baum, AVL).
 * @returns {boolean}
 */
function isTree(n){return isO(n)&&((Array.isArray(n.keys)&&Array.isArray(n.children))||('key' in n&&('left' in n||'right' in n||'height' in n)))}
/**
 * Erkennt Hash-Tabellen mit Verkettung.
 * @returns {boolean}
 */
function isChain(x){const v=Array.isArray(x)?x:isO(x)?Object.values(x):null;return !!v&&v.length>0&&v.every(l=>Array.isArray(l)&&l.every(i=>isO(i)&&'key' in i))}
/**
 * Klassifiziert ein Struktur-Ereignis: stack, queue, tree, chain oder leer.
 * @returns {string}
 */
function skind(e){const A=e.a||[];
 if(A.some(x=>isO(x)&&'top' in x&&'size' in x))return'stack';
 if(A.some(x=>isO(x)&&HQ(x,'kopf','head','front')&&HQ(x,'ende','tail','rear')))return'queue';
 if(isTree(e.r)||isTree(A[0]))return'tree';
 if(A.some(isChain))return'chain';return''}
/**
 * Wählt den Animationsmodus einer Aufzeichnung: arr, sn (Strukturen), lv (Tabellen), cs (Aufrufe).
 * @returns {string}
 */
function pickMode(t){t.sn=(t.sn||[]).filter(skind);t.lv=t.lv||[];t.li=t.li||{};t.cs=t.cs||[];return t.ev.length?'arr':t.sn.length?'sn':t.lv.length?'lv':t.cs.length>2?'cs':'arr'}
/**
 * Wert als Kurztext für Strukturansichten (NIL, ∞, [a, b], {key: k}).
 */
const sv=x=>x===null||x===undefined?'NIL':x==='DELETED'?'DELETED':x===Infinity?'∞':typeof x==='object'?(Array.isArray(x)?'['+x.map(sv).join(', ')+']':'key' in x?'{key: '+sv(x.key)+'}':'{…}'):String(x);
/**
 * Normalisiert verschiedene Baum-Darstellungen auf eine einheitliche Form.
 * @returns {Object|null}
 */
function normT(n){if(!isO(n))return null;
 if(Array.isArray(n.keys)&&Array.isArray(n.children))return{l:n.keys.join(' | '),c:n.children.map(normT).filter(Boolean)};
 if('key' in n)return{l:String(n.key),sub:'height' in n?'h='+n.height:'',L:normT(n.left),R:normT(n.right),bin:1};return null}
/**
 * Flacht einen Baum in eine Knotenliste mit Elternverweis ab.
 * @returns {Array}
 */
function flatT(n,p,o){if(!n)return o;const k=n.bin?n.l:n.l;o.push({l:k,p:p});(n.bin?[n.L,n.R]:n.c).forEach(c=>flatT(c,k,o));return o}
/**
 * Zeichnet einen Baum als SVG (Rückfall, wenn keine Lernkarten-Darstellung vorliegt).
 * @returns {string} HTML
 */
function treeSVG(root,nw,mv){if(!root)return'<p class="mu">Der Baum ist leer (NIL).</p>';
 const nodes=[],edges=[],U=46,Y=58,pad=26;let xc=0,md=0;
 const layB=(n,d)=>{if(!n)return;n.d=d;md=Math.max(md,d);layB(n.L,d+1);n.x=pad+xc++*U;layB(n.R,d+1);nodes.push(n);if(n.L)edges.push([n,n.L]);if(n.R)edges.push([n,n.R])};
 const layN=(n,d)=>{n.d=d;md=Math.max(md,d);n.w=Math.max(40,n.l.length*8+16);if(!n.c.length){n.x=pad+xc+n.w/2;xc+=n.w+16}else{n.c.forEach(c=>layN(c,d+1));n.x=(n.c[0].x+n.c[n.c.length-1].x)/2}nodes.push(n);n.c.forEach(c=>edges.push([n,c]))};
 root.bin?layB(root,0):layN(root,0);
 const W=Math.max(120,root.bin?pad*2+xc*U-U+10:pad*2+xc),H=(md+1)*Y+16,cy=d=>24+d*Y;
 const fill=n=>nw.has(n.l)?'var(--hlf)':mv.has(n.l)?'var(--hlw)':'var(--nb)',tf=n=>nw.has(n.l)||mv.has(n.l)?'#111':'var(--tx)';
 return`<div class="tree"><svg width="${W}" height="${H}" role="img" aria-label="Baumdarstellung">`+
  edges.map(([a,b])=>`<line x1="${a.x}" y1="${cy(a.d)}" x2="${b.x}" y2="${cy(b.d)}" style="stroke:var(--nl);stroke-width:1.6"/>`).join('')+
  nodes.map(n=>n.bin?`<circle cx="${n.x}" cy="${cy(n.d)}" r="17" style="fill:${fill(n)};stroke:var(--ac);stroke-width:1.6"/><text x="${n.x}" y="${cy(n.d)+4.5}" text-anchor="middle" style="fill:${tf(n)};font:600 13px ui-monospace,Menlo,monospace">${esc(n.l)}</text>`+(n.sub?`<text x="${n.x+19}" y="${cy(n.d)-13}" style="fill:var(--mu);font:10.5px system-ui">${esc(n.sub)}</text>`:''):
   `<rect x="${n.x-n.w/2}" y="${cy(n.d)-14}" width="${n.w}" height="28" rx="8" style="fill:${fill(n)};stroke:var(--ac);stroke-width:1.6"/><text x="${n.x}" y="${cy(n.d)+4.5}" text-anchor="middle" style="fill:${tf(n)};font:600 13px ui-monospace,Menlo,monospace">${esc(n.l)}</text>`).join('')+'</svg></div>'}
/**
 * Rückfall-Darstellung (ohne Lernkarten-Ansichten): Stack. Wird von dStack genutzt, wenn ALK nicht verfügbar ist.
 */
function dStack0(e){const A=e.a.find(x=>isO(x)&&'top' in x&&'size' in x),B=e.b.find(x=>isO(x)&&'top' in x&&'size' in x)||A,top=A.top,size=Math.max(+A.size||0,top+1,B.top+1,1);let h='<div class="mu">Stapel (Stack) – oben liegt das zuletzt abgelegte Element</div><div class="stk">';
 for(let i=size-1;i>=0;i--){const full=i<=top,gh=!full&&i<=B.top;
  h+=`<div class="sk"><span class="si">${i}</span><div class="blk ${full?(i===top&&B.top<top?'hf':''):gh?'hw ghost':'empty'}">${full?esc(sv(A[i])):gh?esc(sv(B[i])):''}</div><span class="top">${i===top?'← Top':''}${gh&&i===B.top?'entnommen':''}</span></div>`}
 if(top<0)h+='<div class="mu">Der Stapel ist leer (Top = −1).</div>';return h+'</div>'}
/**
 * Rückfall-Darstellung: Queue.
 */
function dQueue0(e){const f=o=>({h:o[HQ(o,'kopf','head','front')],t:o[HQ(o,'ende','tail','rear')]}),Q=e.a.find(x=>isO(x)&&HQ(x,'kopf','head','front')),P=e.b.find(x=>isO(x)&&HQ(x,'kopf','head','front'))||Q,a=f(Q),b=f(P),size=Math.max(+Q.size||0,4),occ=(o,s)=>{const r=[];for(let i=o.h;i!==o.t&&r.length<=s;i=(i+1)%s)r.push(i);return r},cur=occ(a,size),old=occ(b,size);
 const enq=cur.length>old.length,deq=cur.length<old.length,last=cur.length?cur[cur.length-1]:-1;
 let h='<div class="mu">Warteschlange (Queue) – vorne wird entnommen, hinten angefügt</div><div class="qrow">'+(cur.length?cur.map((i,k)=>`<div class="qc ${enq&&k===cur.length-1?'hf':''}"><b>${esc(sv(Q[i]))}</b><em>${k===0?'Front':''}${k===0&&k===cur.length-1?' / ':''}${k===cur.length-1?'Rear':''}</em></div>`).join(''):'<span class="mu">leer</span>')+(deq?`<div class="qc hw ghost"><b>${esc(sv(P[old[0]]))}</b><em>entnommen</em></div>`:'')+'</div>';
 h+=`<div class="mu" style="margin-top:6px">Array (Ringpuffer, Größe ${size}): kopf = ${a.h}, ende = ${a.t}</div><div class="arr">`;
 for(let i=0;i<size;i++){const o=cur.includes(i);h+=`<div class="cl ${enq&&i===last?'hf':deq&&i===old[0]?'hw':''}"><b class="box">${o?esc(sv(Q[i])):''}</b><i>${i}</i><i style="color:var(--ac)">${i===a.h?'kopf':''}${i===a.t?(i===a.h?'/ende':'ende'):''}</i></div>`}
 return h+'</div>'}
/**
 * Rückfall-Darstellung: Baum.
 */
function dTree0(e){const A=e.a||[],B=e.b||[],root=isTree(e.r)?e.r:isTree(A[0])?A[0]:null,prev=isTree(B[0])?B[0]:null,nr=normT(root),pr=normT(prev),po=new Map(),ps=new Set(),nw=new Set(),mv=new Set();
 flatT(pr,null,[]).forEach(o=>{ps.add(o.l);po.set(o.l,o.p)});flatT(nr,null,[]).forEach(o=>{if(!ps.has(o.l))nw.add(o.l);else if(po.get(o.l)!==o.p)mv.add(o.l)});
 return{html:'<div class="mu">'+(nr&&nr.bin?'Binärer Suchbaum (Schlüssel, Höhe h)':'Baum (Knoten mit Schlüsseln)')+'</div>'+treeSVG(nr,nw,mv),rot:nr&&pr&&nr.l!==pr.l?` · neue Wurzel: ${nr.l}`:'',mv:mv.size}}
/**
 * Rückfall-Darstellung: Hash-Ketten.
 */
function dChain0(e){const T=e.a.find(isChain),P=e.b.find(isChain)||T,ks=Object.keys(T),pk=new Set((P[ks[0]]||[]).map(()=>0));let h='<div class="mu">Hashtabelle mit Verkettung – jede Zeile ist ein Fach mit seiner Liste</div><div class="chn">';
 ks.forEach(k=>{const L=T[k],o=(P[k]||[]).map(i=>i.key),n=L.map(i=>i.key),ad=n.filter(x=>!o.includes(x)),rm=o.filter(x=>!n.includes(x));
  h+=`<div class="ch"><span class="si">${esc(k)}</span>`+(L.map((i,j)=>`<span class="blk2 ${ad.includes(i.key)?'hf':''}">${esc(sv(i.key))}</span><span class="ar">→</span>`).join('')||'')+`<span class="mu">∅</span>`+rm.map(x=>`<span class="blk2 hw ghost">${esc(sv(x))}</span>`).join('')+'</div>'});return h+'</div>'}
/**
 * Tabellenzustände (Dynamische Programmierung) nach k Ereignissen.
 * @returns {Object}
 */
function lvTables(k){const S={};Object.keys(tr.li).forEach(key=>{const i=key.lastIndexOf('|');S[key]={n:key.slice(0,i),r:+key.slice(i+1),a:tr.li[key].slice()}});
 for(let q=0;q<k;q++){const w=tr.lv[q],key=w.n+'|'+w.r;(S[key]||(S[key]={n:w.n,r:w.r,a:[]})).a[w.i]=w.v}
 const T={};Object.values(S).forEach(o=>(T[o.n]||(T[o.n]={}))[o.r]=o.a);return T}
/**
 * Rückfall-Darstellung: Tabellen.
 */
function dLv0(k){const T=lvTables(k),last=k?tr.lv[k-1]:null;
 return Object.keys(T).map(n=>{const rows=T[n],ks=Object.keys(rows).map(Number).sort((a,b)=>a-b),hi=(r,i)=>last&&last.n===n&&last.r===r&&last.i===i?'hw':'';
  if(ks.length===1&&ks[0]===-1){const a=rows[-1],L=Math.min(Math.max(a.length,last&&last.n===n?last.i+1:0),60);return`<div class="mu">${esc(n)}</div><div class="arr">${Array.from({length:L},(_,i)=>`<div class="cl ${hi(-1,i)}"><b class="box">${a[i]===undefined?'':esc(sv(a[i]))}</b><i>${i}</i></div>`).join('')}</div>`}
  const R=ks.filter(r=>r>=0).slice(0,30),C=Math.min(40,Math.max(0,...R.map(r=>rows[r].length),last&&last.n===n?last.i+1:0));
  return`<div class="mu">${esc(n)}</div><div class="tw"><table class="gt"><tr><th></th>${Array.from({length:C},(_,j)=>`<th>${j}</th>`).join('')}</tr>${R.map(r=>`<tr><th>${r}</th>${Array.from({length:C},(_,j)=>{const v=rows[r][j];return`<td class="${hi(r,j)}">${v===undefined?'':esc(sv(v))}</td>`}).join('')}</tr>`).join('')}</table></div>`}).join('')}
/**
 * Rückfall-Darstellung: Aufrufstapel.
 */
function dCs0(k){const S=[];let last=null;for(let i=0;i<k;i++){const e=tr.cs[i];if(e.k===0)S.push(e);else S.pop();last=e}
 const lc=last&&last.k===0,lr=last&&last.k===1;
 return'<div class="mu">Aufrufstapel – oben steht der aktuell laufende Aufruf</div><div class="stk">'+(lr?`<div class="sk"><span class="si"></span><div class="blk w hw ghost">${esc(last.f)} → ${esc(last.r)}</div><span class="top">gibt zurück</span></div>`:'')+
  S.slice().reverse().slice(0,24).map((e,i)=>`<div class="sk"><span class="si">${S.length-i}</span><div class="blk w ${lc&&i===0?'hf':''}">${esc(e.f)}(${esc(e.a)})</div></div>`).join('')+(S.length>24?`<div class="mu">… ${S.length-24} weitere</div>`:'')+(S.length?'':'<div class="mu">(leer)</div>')+'</div>'}
/* ===== Animation im Editor: gleiche Darstellung wie in den Lernkarten (ALK.renderViews); alter Zeichencode bleibt als Rückfall ===== */
function LKR(vs){try{return window.ALK&&ALK.renderViews&&vs.length?ALK.renderViews(vs):null}catch(_){return null}}
const LKC={hc:'cmp',hw:'sw',hf:'ok'};
/**
 * Felddarstellung wie in den Lernkarten (Balken/Zellen mit Hervorhebung).
 */
function dArr(S,hi){const vs=[];S.forEach((a,ai)=>{if(Array.isArray(a)&&a.length&&a.every(r=>Array.isArray(r)&&r.every(q=>typeof q!=='object'||q===null))){const R=a.slice(0,30).map(r=>r.slice(0,40).map(q=>q===undefined?'':sv(q))),C=Math.max(0,...R.map(r=>r.length)),cls={};R.forEach((r,ri)=>r.forEach((_,j)=>{const h=hi[ai+':'+(ri*C+j)]||hi[ai+':'+ri+':'+j];if(h)cls[ri+':'+j]=LKC[h]}));vs.push({k:'table',lab:tr.names[ai],head:Array.from({length:C},(_,j)=>j),side:R.map((_,i)=>i),rows:R,cls});return}
 if(!(Array.isArray(a)||typeof a==='string')||(Array.isArray(a)&&a.some(q=>q&&typeof q==='object')))return;
 const L=[...a].slice(0,60),nums=Array.isArray(a)&&L.every(q=>typeof q==='number'),cls={};L.forEach((_,i)=>{const h=hi[ai+':'+i];if(h)cls[i]=LKC[h]});
 vs.push(ALK.A(tr.names[ai],L.map(q=>q===undefined?null:q),{cls,bars:nums}))});return LKR(vs)}
/**
 * Aufrufstapel (Rekursion) als Lernkarten-Ansicht.
 */
function dCs(k){const S=[];let last=null;for(let i=0;i<k;i++){const e=tr.cs[i];if(e.k===0)S.push(e);else S.pop();last=e}
 const fr=S.slice(-24).map(e=>({f:e.f+'('+e.a+')'}));if(last&&last.k===1)fr.push({f:last.f,r:last.r,c:'ret'});
 return LKR([{k:'calls',lab:'Aufrufstapel – oben steht der aktuell laufende Aufruf',fr,note:S.length>24?`… ${S.length-24} weitere darunter`:''}])||dCs0(k)}
/**
 * Tabellen (Dynamische Programmierung) als Lernkarten-Ansicht.
 */
function dLv(k){const T=lvTables(k),last=k?tr.lv[k-1]:null,vs=[];
 Object.keys(T).forEach(n=>{const rows=T[n],ks=Object.keys(rows).map(Number).sort((a,b)=>a-b),isL=(r,i)=>last&&last.n===n&&last.r===r&&last.i===i;
  if(ks.length===1&&ks[0]===-1){const a=rows[-1],L=Math.min(Math.max(a.length,last&&last.n===n?last.i+1:0),60),cls={};if(isL(-1,last&&last.i))cls[last.i]='sw';
   vs.push(ALK.A(n,Array.from({length:L},(_,i)=>a[i]===undefined?null:sv(a[i])),{cls}));return}
  const R=ks.filter(r=>r>=0).slice(0,30),C=Math.min(40,Math.max(0,...R.map(r=>rows[r].length),last&&last.n===n?last.i+1:0)),cls={};
  R.forEach((r,ri)=>{for(let j=0;j<C;j++)if(isL(r,j))cls[ri+':'+j]='sw'});
  vs.push({k:'table',lab:n,head:Array.from({length:C},(_,j)=>j),side:R,rows:R.map(r=>Array.from({length:C},(_,j)=>{const v=rows[r][j];return v===undefined?'':sv(v)})),cls})});
 return LKR(vs)||dLv0(k)}
/**
 * Stack als Lernkarten-Ansicht (Rückfall: dStack0).
 */
function dStack(e){const A=e.a.find(x=>isO(x)&&'top' in x&&'size' in x),B=e.b.find(x=>isO(x)&&'top' in x&&'size' in x)||A,top=A.top,size=Math.max(+A.size||0,top+1,B.top+1,1),a=[],cls={};let note=top<0?'Der Stapel ist leer (Top = −1).':'';
 for(let i=0;i<size;i++){const full=i<=top,gh=!full&&i<=B.top;a.push(full?sv(A[i]):gh?sv(B[i]):null);if(full&&i===top&&B.top<top)cls[i]='ok';if(gh){cls[i]='sw';if(i===B.top)note='entnommen (grau/rot markiert): '+sv(B[i])}}
 return LKR([{k:'stack',lab:'Stapel (Stack) – oben liegt das zuletzt abgelegte Element',a,top,cls,note}])||dStack0(e)}
/**
 * Queue als Lernkarten-Ansicht (Rückfall: dQueue0).
 */
function dQueue(e){const f=o=>({h:o[HQ(o,'kopf','head','front')],t:o[HQ(o,'ende','tail','rear')]}),Q=e.a.find(x=>isO(x)&&HQ(x,'kopf','head','front')),P=e.b.find(x=>isO(x)&&HQ(x,'kopf','head','front'))||Q,a=f(Q),b=f(P),size=Math.max(+Q.size||0,4),occ=(o,s)=>{const r=[];for(let i=o.h;i!==o.t&&r.length<=s;i=(i+1)%s)r.push(i);return r},cur=occ(a,size),old=occ(b,size);
 const enq=cur.length>old.length,deq=cur.length<old.length,last=cur.length?cur[cur.length-1]:-1,pt={};if(cur.length){pt.Front=0;pt.Rear=cur.length-1}
 const q=ALK.A('Warteschlange – vorne wird entnommen, hinten angefügt',cur.map(i=>sv(Q[i])),{cls:enq?{[cur.length-1]:'ok'}:{},ptr:pt,note:(cur.length?'':'leer')+(deq?'entnommen: '+sv(P[old[0]]):'')});
 const rg=ALK.A(`Array (Ringpuffer, Größe ${size}): kopf = ${a.h}, ende = ${a.t}`,Array.from({length:size},(_,i)=>cur.includes(i)?sv(Q[i]):null),{cls:enq?{[last]:'ok'}:deq?{[old[0]]:'sw'}:{},ptr:a.h===a.t?{'kopf/ende':a.h}:{kopf:a.h,ende:a.t}});
 return LKR([q,rg])||dQueue0(e)}
/**
 * Baum als Lernkarten-Ansicht (Rückfall: dTree0).
 */
function dTree(e){const A=e.a||[],B=e.b||[],root=isTree(e.r)?e.r:isTree(A[0])?A[0]:null,prev=isTree(B[0])?B[0]:null,nr=normT(root),pr=normT(prev),po=new Map(),ps=new Set(),nw=new Set(),mv=new Set();
 flatT(pr,null,[]).forEach(o=>{ps.add(o.l);po.set(o.l,o.p)});flatT(nr,null,[]).forEach(o=>{if(!ps.has(o.l))nw.add(o.l);else if(po.get(o.l)!==o.p)mv.add(o.l)});
 const cl=n=>nw.has(n.l)?'hf':mv.has(n.l)?'hw':'',cv=n=>{if(!n)return null;const o=n.bin?{keys:[n.l],cls:cl(n)}:{keys:n.l.split(' | '),cls:cl(n)};if(n.sub)o.sub=n.sub;
  const ch=n.bin?[n.L,n.R]:n.c;if(ch.some(Boolean))o.ch=n.bin?ch.map(cv):ch.map(cv);return o};
 const html=LKR([{k:'tree',lab:nr&&nr.bin?'Binärer Suchbaum (Schlüssel, Höhe h)':'Baum (Knoten mit Schlüsseln)',root:nr?cv(nr):null}]);
 const o=dTree0(e);if(html)o.html=html;return o}
/**
 * Hash-Ketten als Lernkarten-Ansicht (Rückfall: dChain0).
 */
function dChain(e){const T=e.a.find(isChain),P=e.b.find(isChain)||T,ks=Object.keys(T),rows=[],cls={};
 ks.forEach((k,ri)=>{const L=T[k],o=(P[k]||[]).map(i=>i.key),n=L.map(i=>i.key),rm=o.filter(x=>!n.includes(x));const r=n.map(x=>sv(x));n.forEach((x,j)=>{if(!o.includes(x))cls[ri+':'+j]='hf'});rm.forEach(x=>{cls[ri+':'+r.length]='hw';r.push(sv(x))});rows.push(r)});
 return LKR([{k:'hash',lab:'Hashtabelle mit Verkettung – jede Zeile ist ein Fach mit seiner Liste',rows,cls}])||dChain0(e)}
/* Unveränderte Beispiele: Die Animation ist die der Algorithmus-Lernkarte (gleiche Schritte, Texte, Darstellung, Zähler) – mit den Eingaben aus dem Editor */
function lkFor(ps,args){if(!window.ALK||!ALK.defs||!cur||ta.value!==cur.c)return null;const d=ALK.defs.find(x=>x.ex===cur.n);if(!d)return null;const tx={};
 d.in.forEach((f,i)=>{let k=ps.indexOf(f.id);if(k<0)k=i;if(k>=ps.length)return;const v=args[k];tx[f.id]=Array.isArray(v)?v.join(', '):String(v)});
 let o=ALK.sim(d,tx),dflt=false;if(!o.R||Object.keys(o.errs||{}).length){o=ALK.sim(d,{});dflt=true}if(!o.R||Object.keys(o.errs||{}).length)return null;const R=o.R,K=ALK.fine?R.S:R.K;if(!K||!K.length)return null;return{d,R,dflt,list:[R.st].concat(K),N:K.length}}
/**
 * Zeichnet einen Schritt der Lernkarten-Animation im Editor.
 */
function anDrawLk(v,tx,st){const L=tr.lk,s=L.list[fr],R=L.R,c=s.c||{};
 ALK.setViews(v,ALK.renderViews(s.v));tx.innerHTML=(fr===0?'<b>Start</b> – ':'')+(s.t||'');
 st.textContent=`Schritt ${fr}/${L.N} · `+Object.keys(R.lab).map(q=>R.lab[q]+': '+(c[q]||0)).join(' · ')+' · Lernkarte: '+L.d.title+(L.dflt?' (Standardbeispiel der Karte – deine Eingaben sind dafür zu groß oder anders aufgebaut)':'');$('#asl').value=fr}
/**
 * Zeichnet Schritte der Strukturmodi (Stack, Queue, Baum, Ketten, Tabellen, Aufrufe) oder delegiert an anDrawLk.
 */
function anDraw2(v,tx,st){const n=fc();if(tr.mode==='lk')return anDrawLk(v,tx,st);
 if(!n){v.innerHTML='<p class="mu">Bei diesem Lauf wurde nichts aufgezeichnet.</p>';tx.textContent=st.textContent='';return}
 let h='',t='Startzustand – ▶ drücken oder Regler bewegen.',s2='';
 if(tr.mode==='cs'){h=dCs(fr);const e=fr?tr.cs[fr-1]:null;if(e)t=e.k===0?`Aufruf ${e.f}(${e.a})`:`Rückgabe von ${e.f}: ${e.r}`;let c=0,m=0,d=0;for(let i=0;i<fr;i++){const q=tr.cs[i];if(q.k===0){c++;d++;m=Math.max(m,d)}else d--}s2=`Aufrufe: ${c} · aktuelle Tiefe: ${d} · maximale Tiefe: ${m}`+(tr.cs.length>=4000?' · (Aufzeichnung nach 4000 Ereignissen beendet)':'')}
 else if(tr.mode==='lv'){h=fr?dLv(fr):dLv(0);const w=fr?tr.lv[fr-1]:null;if(w)t=`Schreibe ${sv(w.v)} nach ${w.n}[${w.r>=0?w.r+'][':''}${w.i}]`;s2=`Schreibzugriffe: ${fr}`}
 else{const e=fr?tr.sn[fr-1]:null;
  if(!e){const k0=skind(tr.sn[0]);h=k0==='stack'?dStack({a:[{top:-1,size:Math.max(4,+(tr.sn[0].a.find(x=>isO(x)&&'size' in x)||{}).size||4)}],b:[]}):'<p class="mu">Anfangszustand: noch keine Daten – ▶ startet den Ablauf.</p>'}
  else{const k=skind(e);let ex='';
   if(k==='stack')h=dStack(e);else if(k==='queue')h=dQueue(e);else if(k==='chain')h=dChain(e);else{const r=dTree(e);h=r.html;ex=r.rot+(r.mv?` · ${r.mv} Knoten umgehängt (Rotation/Spaltung)`:'')}
   const args=e.b.map((x,i)=>x&&typeof x==='object'&&e.n&&e.n[i]?e.n[i]:sv(x)).join(', ');t=`${e.f}(${args})`+(e.r!==undefined&&e.r!==null&&!isTree(e.r)&&!isO(e.r)?' → '+sv(e.r):e.r===null?' → NIL':'')+ex;
   if(k==='stack')t+=` · Top = ${e.a.find(x=>isO(x)&&'top' in x).top}`}
  const cnt={};for(let i=0;i<fr;i++)cnt[tr.sn[i].f]=(cnt[tr.sn[i].f]||0)+1;s2='Aufrufe: '+(Object.keys(cnt).map(f=>f+' ×'+cnt[f]).join(' · ')||'–')}
 v.innerHTML=h;tx.textContent=t;st.textContent=`Schritt ${fr}/${n} · ${s2}`;$('#asl').value=fr}

