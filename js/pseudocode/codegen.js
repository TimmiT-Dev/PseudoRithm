"use strict";
/**
 * Code-Erzeugung und semantische Prüfung
 *
 * Ü
 * b
 * e
 * r
 * s
 * e
 * t
 * z
 * t
 *  
 * d
 * e
 * n
 *  
 * A
 * S
 * T
 *  
 * i
 * n
 *  
 * a
 * u
 * s
 * f
 * ü
 * h
 * r
 * b
 * a
 * r
 * e
 * s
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
 *  
 * (
 * m
 * i
 * t
 *  
 * Z
 * ä
 * h
 * l
 * e
 * r
 * n
 * /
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
 * n
 *  
 * f
 * ü
 * r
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
 * )
 *  
 * u
 * n
 * d
 *  
 * m
 * e
 * l
 * d
 * e
 * t
 *  
 * s
 * e
 * m
 * a
 * n
 * t
 * i
 * s
 * c
 * h
 * e
 *  
 * F
 * e
 * h
 * l
 * e
 * r
 * .
 */
/* ===== Codegen + semantische Prüfung ===== */
function gen(g,fns,errs){const sc=new Set(g.params),vs=new Set(),tm=[];let u=0,cur=0;
 const er=m=>errs.push({line:cur,msg:m}),def=v=>{if(!sc.has(v)){sc.add(v);vs.add(v)}};
 const E=e=>{switch(e.k){
  case'nil':return'null';case'inf':return'Infinity';case'del':return'"DELETED"';case'fld':return`__gf(${E(e.b)},${JSON.stringify(e.f)})`;
  case'num':return String(e.v);case'str':return JSON.stringify(e.v);case'bool':return String(e.v);
  case'id':if(!sc.has(e.v))er(`Die Variable „${e.v}“ ist nicht deklariert – sie wurde vorher nie zugewiesen und ist kein Parameter.`);return'v_'+e.v;
  case'un':return`(${e.o}${E(e.e)})`;
  case'bin':{const l=E(e.l),r=E(e.r);return e.o==='mod'?`__mod(${l},${r})`:e.o==='/'?`__div(${l},${r})`:CMP.includes(e.o)?`(__rd=[],__ce(${l},${r},"${e.o}"))`:`(${l}${e.o}${r})`}
  case'idx':return`__get(${E(e.b)},${E(e.i)})`;
  case'arr':return`[${e.a.map(E).join(',')}]`;
  case'call':{const a=e.a.map(E).join(','),f=fns.get(e.f);
   if(f){if(f.params.length!==e.a.length)er(`„${e.f}“ erwartet ${f.params.length} Argument(e), übergeben wurden ${e.a.length}.`);return`__cl(${JSON.stringify(e.f)},${fid(e.f)},[${a}],${JSON.stringify(e.a.map(x=>x.k==='id'?x.v:''))})`}
   if(BI.includes(e.f.toLowerCase()))return`__b.${e.f.toLowerCase()}(${a})`;er(`Unbekannte Funktion „${e.f}“.`);return'0'}}};
 const ifs=n=>`if((__L=${n.line},${E(n.c)})){${S(n.body)}}`+(n.ei?'else '+ifs(n.ei):n.eb?`else{${S(n.eb)}}`:'');
 const S=ns=>ns.map(n=>{cur=n.line;const L=`__L=${n.line};`;switch(n.k){
  case'asg':{const v=E(n.e);
   if(n.t.k==='id'){def(n.t.v);return`${L}v_${n.t.v}=${v};`}
   let pre='',r0=n.t.b;while(r0.k==='idx'||r0.k==='fld')r0=r0.b;
   if(r0.k==='id'&&!sc.has(r0.v)){def(r0.v);pre=`if(v_${r0.v}===undefined)v_${r0.v}=${n.t.k==='fld'&&n.t.b===r0?'{}':'[]'};`}
   const nm=r0.k==='id'?','+JSON.stringify(r0.v):'',wb=e=>e.k==='idx'?`__sub(${wb(e.b)},${E(e.i)}${nm})`:E(e);
   return n.t.k==='fld'?`${L}${pre}__sf(${wb(n.t.b)},${JSON.stringify(n.t.f)},${v});`:`${L}${pre}__set(${wb(n.t.b)},${E(n.t.i)},${v}${nm});`}
  case'repeat':{const b=S(n.body);return`${L}do{__t();${b}}while((__L=${n.line},!${E(n.c)}));`}
  case'sort':return`${L}__sort(${E(n.e)});`;
  case'xch':return`${L}__xchg(${E(n.a.b)},${E(n.a.i)},${E(n.b.b)},${E(n.b.i)});`;
  case'err':return`${L}__err(${E(n.e)});`;
  case'let':return n.it.map(x=>{E(x.a);E(x.b);def(x.v);return`${L}v_${x.v}=[];`}).join('');
  case'for':{const a=E(n.a),b=E(n.b);def(n.v);const t='__e'+u++;tm.push(t);const up=n.d>0;
   return`${L}for(v_${n.v}=${a},${t}=${b};v_${n.v}${up?'<=':'>='}${t};v_${n.v}${up?'++':'--'}){__t();${S(n.body)}}`}
  case'forin':{const e=E(n.e);def(n.v);const t='__x'+u++;return`${L}for(const ${t} of __iter(${e})){v_${n.v}=${t};__t();${S(n.body)}}`}
  case'while':return`while((__L=${n.line},${E(n.c)})){__t();${S(n.body)}}`;
  case'if':return ifs(n);
  case'ret':return`${L}return ${n.e?E(n.e):''};`;
  case'out':return`${L}__out(${n.a.map(E).join(',')});`;
  case'call':return`${L}${E(n.e)};`}}).join('\n');
 const body=S(g.body),d=[...vs].map(v=>'v_'+v).concat(tm);
 return`function ${fid(g.name)}(${g.params.map(p=>'v_'+p).join(',')}){${d.length?'let '+d.join(',')+';':''}\n${body}\n}`}
