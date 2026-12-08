"use strict";
/**
 * Editor
 *
 * S
 * y
 * n
 * t
 * a
 * x
 * -
 * H
 * e
 * r
 * v
 * o
 * r
 * h
 * e
 * b
 * u
 * n
 * g
 * ,
 *  
 * Z
 * e
 * i
 * l
 * e
 * n
 * n
 * u
 * m
 * m
 * e
 * r
 * n
 * ,
 *  
 * P
 * r
 * o
 * b
 * l
 * e
 * m
 * l
 * i
 * s
 * t
 * e
 * ,
 *  
 * E
 * i
 * n
 * g
 * a
 * b
 * e
 * l
 * e
 * i
 * s
 * t
 * e
 *  
 * u
 * n
 * d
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
 * s
 * a
 * n
 * z
 * e
 * i
 * g
 * e
 * .
 */
function hl(s){const t=lex(s);let o='',p=0;for(const k of t){o+=esc(s.slice(p,k.s));let c='op';
 if(k.y==='cm')c='cm';else if(k.y==='str')c='st';else if(k.y==='num')c='nu';else if(k.y==='kw')c='kw';else if(k.y==='bad')c='bd';
 else if(k.y==='id')c=/^\s*\(/.test(s.slice(k.e))?(BI.includes(k.v.toLowerCase())?'bi':'fn'):'';
 o+=`<span class="${c}">${esc(s.slice(k.s,k.e))}</span>`;p=k.e}return o+esc(s.slice(p))}
const ta=$('#ta');let res=null,rt=null,wk=null,vals={},barKey='';
/**
 * Zeichnet Hervorhebung und Zeilennummern neu und markiert Fehlerzeilen (Syntax- und Laufzeitfehler).
 */
function upd(){const L=ta.value.split('\n'),em=new Map();(res?res.errs:[]).forEach(e=>em.has(e.line)||em.set(e.line,e.msg));if(rt)em.set(rt.line,rt.msg);
 $('#hl').innerHTML=L.map((s,i)=>`<div class="l${em.has(i+1)?' err':''}">${hl(s)||' '}</div>`).join('');
 $('#gi').innerHTML=L.map((_,i)=>`<div class="g${em.has(i+1)?' err':''}" title="${esc(em.get(i+1)||'')}">${i+1}</div>`).join('');sync()}
/**
 * Hält Hervorhebungsebene und Zeilennummern deckungsgleich mit dem Scrollen des Textfelds.
 */
function sync(){$('#hl').style.transform=`translate(${-ta.scrollLeft}px,${-ta.scrollTop}px)`;$('#gi').style.transform=`translateY(${-ta.scrollTop}px)`}
/**
 * Springt zu einer Zeile und markiert sie (Klick in der Problemliste).
 * @param {number} n Zeilennummer (ab 1)
 */
function goLine(n){const L=ta.value.split('\n');let o=0;for(let i=0;i<n-1;i++)o+=L[i].length+1;ta.focus();ta.setSelectionRange(o,o+(L[n-1]||'').length)}
/**
 * Übersetzt den Editorinhalt neu, aktualisiert Problemliste, Code-Ansichten, Eingabeleiste und Komplexitätsanzeige.
 */
function diag(){res=compile(ta.value);rt=null;upd();
 $('#prob').innerHTML=res.errs.length?res.errs.map(e=>`<div data-l="${e.line}">● Zeile ${e.line}: ${esc(e.msg)}</div>`).join(''):'<div class="okk">✔ Keine Syntaxprobleme gefunden.</div>';
 renderCode();
 if(res.entry){const ps=res.entry.params,key=ps.join(',');if(key!==barKey||!$('#bar').children.length){barKey=key;
  ps.forEach(p=>{if(vals[p]===undefined)vals[p]=/^[A-ZÄÖÜ]$/.test(p)?'[5,2,4,6,1,3]':p==='p'||p==='i'?'0':'10'});
  $('#bar').innerHTML=ps.length?'<span class="mu">Eingaben:</span>'+ps.map(p=>`<label>${esc(p)}<input data-p="${esc(p)}" value="${esc(vals[p])}"></label>`).join(''):'<span class="mu">Keine Parameter – der Algorithmus braucht keine Eingabe.</span>'}}
 cx()}
/**
 * Füllt den Reiter „Komplexität“ (O-Notation, Sicherheit, Begründungen).
 */
function cx(){const el=$('#cx');if(res.errs.length){el.innerHTML='<p class="mu">Nicht möglich, solange Syntaxfehler vorhanden sind (siehe Problemliste).</p>';return}
 const a=analyze(res),tag=['sicher erkannt','begründete Schätzung','nicht sicher bestimmbar'][a.conf];
 el.innerHTML=`<div><span class="big">${a.conf===2?'O(?)':fmt(a.c)}</span><span class="tag t${a.conf}">${tag}</span></div><p class="mu">Funktion ${esc(res.entry.name)} · Worst-Case${a.conf===2?` · erkennbarer Teil: ${fmt(a.c)}`:''}</p><ul>${a.notes.map(n=>`<li>Z. ${n.line}: ${esc(n.t)}</li>`).join('')||'<li>Keine Schleifen oder Rekursion: jede Anweisung kostet konstant viel → O(1).</li>'}</ul><p class="mu">Regel: verschachtelte Teile werden multipliziert, aufeinanderfolgende nur verglichen – der größte Term zählt. Statische Näherung, kein Beweis.</p>`}
/**
 * Schreibt eine Zeile in die Ausgabekonsole.
 * @param {string} s Text
 * @param {string} [c] CSS-Klasse (e = Fehler, ok, ret, mu)
 */
const log=(s,c='')=>{const d=document.createElement('div');d.className=c;d.textContent=s;const o=$('#out');o.appendChild(d);o.scrollTop=1e9};
