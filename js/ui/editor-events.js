"use strict";
/**
 * Editor-Ereignisse
 *
 * E
 * i
 * n
 * g
 * a
 * b
 * e
 * ,
 *  
 * T
 * a
 * s
 * t
 * a
 * t
 * u
 * r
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
 * S
 * e
 * i
 * t
 * e
 * n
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
 * „
 * A
 * u
 * s
 * f
 * ü
 * h
 * r
 * e
 * n
 * “
 * -
 * K
 * n
 * o
 * p
 * f
 * .
 */
let tmr;function onInput(){jLock=false;if(tr)anSet(null);upd();clearTimeout(tmr);tmr=setTimeout(diag,150)}
ta.addEventListener('input',onInput);ta.addEventListener('scroll',sync);
ta.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();run()}
 else if(e.key==='Tab'){e.preventDefault();ta.focus();document.execCommand('insertText',false,'    ')}
 else if(e.key==='Enter'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();const ls=ta.value.lastIndexOf('\n',ta.selectionStart-1)+1,line=ta.value.slice(ls,ta.selectionStart),ind=line.match(/^ */)[0];
  const f=lex(line).filter(x=>x.y!=='cm')[0];document.execCommand('insertText',false,'\n'+ind+(f&&f.y==='kw'&&['for','while','if','else'].includes(f.v)?'    ':''))}});
$('#prob').addEventListener('click',e=>{const l=e.target.dataset.l;if(l)goLine(+l)});
$('#bar').addEventListener('input',e=>{if(e.target.dataset.p)vals[e.target.dataset.p]=e.target.value});
/**
 * Baut die Kartenliste der Seitenleiste (mit Suchfilter) neu auf.
 * @param {string} [q] Suchtext
 */
function cards(q=''){q=q.toLowerCase();$('#cards').innerHTML=C.map((c,i)=>[c,i]).filter(([c])=>(c.t+c.d+c.c).toLowerCase().includes(q)).map(([c,i])=>`<div class="card"><h4>${c.t}</h4><p>${c.d}</p><pre>${c.c.split('\n').map(hl).join('\n')}</pre><button data-i="${i}">⤵ An Cursor einfügen</button></div>`).join('')||'<p class="mu">Keine Karte gefunden.</p>'}
$('#cards').addEventListener('click',e=>{const i=e.target.dataset.i;if(i!==undefined)ins(C[i].c)});
$('#q').addEventListener('input',e=>cards(e.target.value));
$('#bMenu').onclick=()=>$('#side').classList.toggle('hide');
$('#bRun').onclick=run;
