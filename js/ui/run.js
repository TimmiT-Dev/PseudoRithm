"use strict";
/**
 * Ausführen
 *
 * r
 * u
 * n
 * (
 * )
 * :
 *  
 * s
 * t
 * a
 * r
 * t
 * e
 * t
 *  
 * d
 * e
 * n
 *  
 * W
 * o
 * r
 * k
 * e
 * r
 * ,
 *  
 * p
 * r
 * o
 * t
 * o
 * k
 * o
 * l
 * l
 * i
 * e
 * r
 * t
 *  
 * A
 * u
 * s
 * g
 * a
 * b
 * e
 * /
 * F
 * e
 * h
 * l
 * e
 * r
 *  
 * u
 * n
 * d
 *  
 * ü
 * b
 * e
 * r
 * g
 * i
 * b
 * t
 *  
 * d
 * i
 * e
 *  
 * A
 * u
 * f
 * z
 * e
 * i
 * c
 * h
 * n
 * u
 * n
 * g
 *  
 * a
 * n
 *  
 * d
 * i
 * e
 *  
 * A
 * n
 * i
 * m
 * a
 * t
 * i
 * o
 * n
 * .
 *  
 * i
 * n
 * s
 * (
 * )
 * :
 *  
 * f
 * ü
 * g
 * t
 *  
 * B
 * a
 * u
 * s
 * t
 * e
 * i
 * n
 * e
 *  
 * i
 * n
 *  
 * d
 * e
 * n
 *  
 * E
 * d
 * i
 * t
 * o
 * r
 *  
 * e
 * i
 * n
 * .
 */
function run(){diag();$('#out').innerHTML='';const r=res;
 if(r.errs.length){log(`✖ Nicht ausgeführt: ${r.errs.length} Syntaxproblem(e). Fehlerhafte Programme werden nie gestartet.`,'e');r.errs.forEach(e=>log(`  Zeile ${e.line}: ${e.msg}`,'e'));return}
 anSet(null);
 let args;try{args=r.entry.params.map(p=>{try{return JSON.parse(vals[p])}catch(_){throw new Error(`Eingabe für „${p}“ ungültig – erlaubt sind Zahl, [Liste], {"a":1} oder "Text".`)}})}catch(x){log('✖ '+x.message,'e');return}
 if(wk)wk.terminate();let w;try{w=wk=new Worker(URL.createObjectURL(new Blob([WK])))}catch(x){log('✖ Web Worker konnte nicht gestartet werden: '+x.message,'e');return}
 const tm=setTimeout(()=>{w.terminate();log('✖ Zeitlimit von 3 s überschritten – vermutlich eine Endlosschleife.','e')},3000);
 w.onmessage=ev=>{const d=ev.data;if(d.t==='o')return log(d.s);clearTimeout(tm);w.terminate();
  {const t0={name:r.entry.name,names:r.entry.params,init:args,ev:d.ev||[],tc:d.tc,rv:d.rv,done:d.t==='d',sn:d.sn||[],lv:d.lv||[],li:d.li||{},cs:d.cs||[]};if(d.t==='d'){try{const lk=lkFor(r.entry.params,args);if(lk){t0.mode='lk';t0.lk=lk}}catch(_){}}anSet(t0)};
  if(d.t==='d'){if(d.r!==undefined)log('Rückgabe: '+d.r,'ret');
   r.entry.params.forEach((p,i)=>{if(typeof args[i]==='object'&&args[i]!==null)log(`Parameter ${p} nach Ausführung: ${d.a[i]}`,'mu')});
   log(`✔ Erfolgreich beendet (${d.s} Schleifendurchläufe).`,'ok')}
  else{log(`✖ Laufzeitfehler in Zeile ${d.l}: ${d.m}`,'e');rt={line:d.l,msg:d.m};upd()}};
 w.onerror=x=>{clearTimeout(tm);log('✖ Interner Fehler: '+x.message,'e')};
 w.postMessage({js:r.js,entry:fid(r.entry.name),nm:r.entry.name,args})}
/**
 * Fügt einen Baustein (Karte der Seitenleiste) mit passender Einrückung an der Cursorposition ein.
 * @param {string} t Pseudocode-Baustein
 */
function ins(t){const ls=ta.value.lastIndexOf('\n',ta.selectionStart-1)+1,ind=ta.value.slice(ls).match(/^ */)[0];t=t.replace(/\n/g,'\n'+ind);ta.focus();
 if(!document.execCommand('insertText',false,t)){ta.setRangeText(t,ta.selectionStart,ta.selectionEnd,'end');onInput()}}
