"use strict";
/**
 * Lesbare JavaScript-Darstellung
 *
 * E
 * r
 * z
 * e
 * u
 * g
 * t
 *  
 * d
 * i
 * e
 *  
 * n
 * u
 * r
 *  
 * z
 * u
 * r
 *  
 * A
 * n
 * z
 * e
 * i
 * g
 * e
 *  
 * g
 * e
 * d
 * a
 * c
 * h
 * t
 * e
 * ,
 *  
 * g
 * u
 * t
 *  
 * l
 * e
 * s
 * b
 * a
 * r
 * e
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
 * -
 * F
 * a
 * s
 * s
 * u
 * n
 * g
 *  
 * e
 * i
 * n
 * e
 * s
 *  
 * A
 * l
 * g
 * o
 * r
 * i
 * t
 * h
 * m
 * u
 * s
 * .
 */
/* ===== Lesbare JavaScript-Darstellung (nur zur Anzeige) ===== */
const cn=n=>n.replace(/-/g,'_'),PR={'||':1,'&&':2,'===':3,'!==':3,'<':4,'<=':4,'>':4,'>=':4,'+':5,'-':5,'*':6,'/':6,'%':6};
/**
 * Erzeugt die lesbare JavaScript-Darstellung (nur zur Anzeige) einer Funktion.
 * @param {Object} g Funktions-AST
 * @returns {string}
 */
function pretty(g){const lines=[],auto=new Map(),direct=new Set(g.params),dcl=new Set();
 const P=(e,pp=0)=>{switch(e.k){
  case'num':return String(e.v);case'str':return JSON.stringify(e.v);case'bool':return String(e.v);case'nil':return'null';case'id':return e.v;
  case'idx':return`${P(e.b,9)}[${P(e.i)}]`;case'fld':return`${P(e.b,9)}.${e.f}`;case'arr':return`[${e.a.map(x=>P(x)).join(', ')}]`;
  case'un':return`${e.o}${P(e.e,8)}`;
  case'bin':{const o=e.o==='mod'?'%':e.o,p=PR[o],t=`${P(e.l,p)} ${o} ${P(e.r,p+1)}`;return p<pp?`(${t})`:t}
  case'call':{const f=e.f.toLowerCase(),a=e.a.map(x=>P(x));
   if(['sqrt','floor','ceil','abs','round','min','max','log2'].includes(f)&&!/^[A-Z]/.test(e.f)||(['sqrt','floor','ceil','abs','round','min','max','log2'].includes(f)))return`Math.${f}(${a.join(', ')})`;
   if(f==='length')return`${P(e.a[0],9)}.length`;if(f==='array')return`new Array(${a[0]}).fill(0)`;return`${cn(e.f)}(${a.join(', ')})`}}};
 const scan=ns=>walk(ns,n=>{const t=x=>{if(x.k==='id'){if(!direct.has(x.v))dcl.add(x.v);direct.add(x.v)}else if(x.b.k==='id'){if(!direct.has(x.b.v)&&!auto.has(x.b.v))auto.set(x.b.v,x.k==='fld'?'{}':'[]')}};
  if(n.k==='asg')t(n.t);else if(n.k==='for'||n.k==='forin'){if(!direct.has(n.v))dcl.add(n.v);direct.add(n.v)}else if(n.k==='let')n.it.forEach(x=>{if(!direct.has(x.v))dcl.add(x.v);direct.add(x.v)})});
 scan(g.body);auto.forEach((v,k)=>{if(dcl.has(k))auto.delete(k)});
 const S=(ns,d)=>{const I='  '.repeat(d),L=x=>lines.push(I+x);
  ns.forEach(n=>{switch(n.k){
   case'asg':L(`${P(n.t)} = ${P(n.e)};`);break;
   case'for':{const up=n.d>0;L(`for (${n.v} = ${P(n.a)}; ${n.v} ${up?'<=':'>='} ${P(n.b)}; ${n.v}${up?'++':'--'}) {`);S(n.body,d+1);L('}');break}
   case'forin':L(`for (${n.v} of ${P(n.e)}) {`);S(n.body,d+1);L('}');break;
   case'while':L(`while (${P(n.c)}) {`);S(n.body,d+1);L('}');break;
   case'if':{let c=n,first=true;for(;;){lines.push(first?I+`if (${P(c.c)}) {`:I+`} else if (${P(c.c)}) {`);first=false;S(c.body,d+1);if(c.ei){c=c.ei;continue}
     if(c.eb){L('} else {');S(c.eb,d+1)}L('}');break}break}
   case'ret':L(n.e?`return ${P(n.e)};`:'return;');break;
   case'out':L(`console.log(${n.a.map(x=>P(x)).join(', ')});`);break;
   case'call':L(P(n.e)+';');break;
   case'xch':L(`[${P(n.a)}, ${P(n.b)}] = [${P(n.b)}, ${P(n.a)}];`);break;
   case'err':L(`throw new Error(${P(n.e)});`);break;
   case'let':n.it.forEach(x=>L(`${x.v} = [];  // Indizes ${P(x.a)} … ${P(x.b)}`));break}})};
 lines.push(`function ${cn(g.name==='__main'?'main':g.name)}(${g.params.join(', ')}) {`);
 const dl=[...dcl].map(v=>auto.has(v)?`${v} = ${auto.get(v)}`:v);auto.forEach((v,k)=>dl.push(`${k} = ${v}`));
 if(dl.length)lines.push('  let '+dl.join(', ')+';');
 S(g.body,1);lines.push('}');return lines.join('\n')}
