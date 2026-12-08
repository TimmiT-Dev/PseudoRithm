"use strict";
/**
 * Compiler-Einstieg
 *
 * c
 * o
 * m
 * p
 * i
 * l
 * e
 * (
 * s
 * r
 * c
 * )
 * :
 *  
 * L
 * e
 * x
 * e
 * r
 *  
 * →
 *  
 * P
 * a
 * r
 * s
 * e
 * r
 *  
 * →
 *  
 * P
 * r
 * ü
 * f
 * u
 * n
 * g
 *  
 * →
 *  
 * J
 * a
 * v
 * a
 * S
 * c
 * r
 * i
 * p
 * t
 * .
 *  
 * L
 * i
 * e
 * f
 * e
 * r
 * t
 *  
 * F
 * e
 * h
 * l
 * e
 * r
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
 * s
 * t
 * i
 * e
 * g
 * s
 * f
 * u
 * n
 * k
 * t
 * i
 * o
 * n
 *  
 * u
 * n
 * d
 *  
 * C
 * o
 * d
 * e
 * .
 */
function compile(src){const errs=[],rows=[];let bb=true,pend=[];
 src.split('\n').forEach((raw,i)=>{if(!raw.trim()){bb=true;return}
  const ind=raw.match(/^\s*/)[0].replace(/\t/g,'    ').length,all=lex(raw),t=all.filter(x=>x.y!=='cm'),cmt=all.find(x=>x.y==='cm'),ct=cmt?cmt.v.replace(/^\/\/\s?/,'').trim():'';
  if(!t.length){if(ct)pend.push(ct);return}
  const f0=t[0],pr=rows[rows.length-1];
  if(pr&&ind>pr.ind&&((f0.y==='op'&&['+','*','/'].includes(f0.v))||(f0.y==='kw'&&(f0.v==='and'||f0.v==='or')))){pr.t.push(...t);return}
  const bad=t.find(x=>x.y==='bad');if(bad)errs.push({line:i+1,msg:`Ungültiges Zeichen bzw. nicht geschlossener Text bei „${raw.slice(bad.s,bad.e).trim()}“.`});
  rows.push({n:i+1,ind,t,bb,bad:!!bad,raw,cm:[...pend,...(ct?[ct]:[])]});pend=[];bb=false});
 /* Kopfzeile: [ALGORITHMUS] NAME(p1, p2) – am Anfang oder nach einer Leerzeile, nicht eingerückt */
 const hd=(r,first)=>{if(r.ind||r.bad||!(first||r.bb))return null;const t=r.t;let i=t[0].y==='kw'&&t[0].v==='algorithmus'?1:0;const n=t[i];
  if(!n||n.y!=='id'||!t[i+1]||t[i+1].y!=='op'||t[i+1].v!=='('||t[t.length-1].y!=='op'||t[t.length-1].v!==')')return null;
  const ps=t.slice(i+2,-1);if(!ps.every((x,j)=>j%2?x.y==='op'&&x.v===',':x.y==='id')||(ps.length&&ps.length%2===0))return null;
  return{name:n.v,params:ps.filter((_,j)=>!(j%2)).map(x=>x.v)}};
 const gs=[],fns=new Map();
 rows.forEach((r,i)=>{const h=hd(r,i===0);if(h)gs.push({...h,line:r.n,rows:[]});else{if(!gs.length)gs.push({name:'__main',params:[],line:r.n,rows:[]});gs[gs.length-1].rows.push(r)}});
 if(!gs.length)errs.push({line:1,msg:'Noch kein Code vorhanden.'});
 gs.forEach(g=>{if(fns.has(g.name))errs.push({line:g.line,msg:`Die Funktion „${g.name}“ ist doppelt definiert.`});else fns.set(g.name,g)});
 let js='';
 gs.forEach(g=>{g.body=[];if(!g.rows.length){errs.push({line:g.line,msg:`„${g.name}“ hat keinen Rumpf (mindestens eine Anweisung nötig).`});return}
  const st={rows:g.rows,i:0},base=g.rows[0].ind;
  while(st.i<st.rows.length){if(st.rows[st.i].ind<base){errs.push({line:st.rows[st.i].n,msg:'Die Einrückung passt zu keiner offenen Ebene.'});st.i++}g.body.push(...block(st,base,errs))}
  js+=gen(g,fns,errs)+'\n'});
 errs.sort((a,b)=>a.line-b.line);
 const pr=errs.length||true?'':'// Lesbare JavaScript-Darstellung deines Pseudocodes.\n// Ausgeführt wird eine intern erweiterte Variante (Zeilenverfolgung, Schleifenlimit, Indexprüfung).\n\n'+gs.map(pretty).join('\n\n')+'\n';
 return{errs,js,pretty:pr,fns,entry:gs[0],gs}}
