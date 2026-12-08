"use strict";
/**
 * Quelltext-Erzeuger (JavaScript & Java)
 *
 * E
 * r
 * z
 * e
 * u
 * g
 * t
 *  
 * a
 * u
 * s
 *  
 * d
 * e
 * m
 *  
 * g
 * e
 * m
 * e
 * i
 * n
 * s
 * a
 * m
 * e
 * n
 *  
 * A
 * S
 * T
 *  
 * l
 * e
 * s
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
 * u
 * n
 * d
 *  
 * J
 * a
 * v
 * a
 *  
 * (
 * e
 * m
 * i
 * t
 * )
 * .
 */
/* ===== Quelltext-Erzeuger (JavaScript & Java) aus dem gemeinsamen AST ===== */
class JErr extends Error{}
/**
 * Wandelt Pseudocode-Namen in camelCase um (Umlaute werden ersetzt).
 */
const camel=s=>s.replace(/[ÄäÖöÜüß]/g,c=>({Ä:'Ae',ä:'ae',Ö:'Oe',ö:'oe',Ü:'Ue',ü:'ue',ß:'ss'}[c])).toLowerCase().split(/[-_]+/).filter(Boolean).map((w,i)=>i?w[0].toUpperCase()+w.slice(1):w).join('')||'main';
/**
 * Wandelt Namen in PascalCase um (Klassennamen).
 */
const pascal=s=>{const c=camel(s);return c[0].toUpperCase()+c.slice(1)};
/**
 * Liefert die direkten Ausdrücke einer Anweisung.
 */
const exprsOf=n=>({asg:[n.t,n.e],call:[n.e],ret:[n.e],out:n.a,for:[n.a,n.b],forin:[n.e],while:[n.c],repeat:[n.c],if:[n.c],sort:[n.e],err:[n.e],xch:[n.a,n.b],let:(n.it||[]).flatMap(x=>[x.a,x.b])}[n.k]||[]).filter(Boolean);
/**
 * Liefert die Unterblöcke einer Anweisung (Schleifenrumpf, then/else …).
 */
const subsOf=n=>[...(n.body||[]),...(n.ei?[n.ei]:[]),...(n.eb||[])];
/**
 * Zählt, wie oft eine Variable in einem Block vorkommt (für die Entscheidung, ob eine Schleifenvariable deklariert werden muss).
 * @param {Array} ns Anweisungen
 * @param {string} v Variablenname
 * @param {boolean} [skip] Schleifenköpfe dieser Variable nicht zählen
 * @returns {number}
 */
function occ(ns,v,skip){let c=0;const ex=e=>{if(e.k==='id'&&e.v===v)c++;kids(e).forEach(ex)};
 const go=l=>l.forEach(n=>{const lp=n.k==='for'||n.k==='forin';if(skip&&lp&&n.v===v)return;if(lp&&n.v===v)c++;if(n.k==='let')n.it.forEach(x=>{if(x.v===v)c++});exprsOf(n).forEach(ex);go(subsOf(n))});go(ns);return c}
const PRC={'||':1,'&&':2,'===':3,'!==':3,'<':4,'<=':4,'>':4,'>=':4,'+':5,'-':5,'*':6,'/':6,'mod':6};
/**
 * Elementtyp eines Java-Typs (int[] → int, List<T> → T).
 */
const ELEM=t=>t.endsWith('[]')?t.slice(0,-2):t==='String'?'char':/^List<(.+)>$/.test(t)?RegExp.$1.replace('Integer','int'):'int';
/**
 * Boxed-Typ zu einem primitiven Java-Typ (int → Integer).
 */
const jbox=t=>({int:'Integer',boolean:'Boolean',double:'Double',char:'Character'}[t]||t);
const PD0={A:'das Array mit den Eingabewerten',n:'die Anzahl der Elemente bzw. die Größe der Eingabe',x:'der gesuchte Wert',T:'der Text',P:'das Muster'};
/**
 * Leitet aus einem Beispielwert den Java-Typ ab (int, int[], String, boolean[][] …).
 * @param {*} v Beispielwert
 * @returns {string}
 */
function jtOf(v){if(Array.isArray(v)){if(!v.length)return'int[]';const e=v.find(x=>x!==null);if(Array.isArray(e))return jtOf(e)+'[]';if(v.includes(null))return'Integer[]';return(v.some(x=>typeof x==='string')?'String':v.some(x=>typeof x==='number'&&!Number.isInteger(x))?'double':'int')+'[]'}return typeof v==='string'?'String':typeof v==='boolean'?'boolean':Number.isInteger(v)?'int':'double'}
/**
 * Erzeugt aus dem AST lesbaren JavaScript- oder Java-Quelltext mit Kommentaren.
 * @param {Object} r Ergebnis von compile()
 * @param {"js"|"java"} lang Zielsprache
 * @param {{d:Object,vals:Object}} o Hinweise (Parameterbeschreibungen) und Beispieleingaben
 * @returns {{text:string,names:Object}} Quelltext und Namensabbildung für die Rück-Übersetzung
 */
function emit(r,lang,o){
 const J=lang==='java',d=o.d||{},rn=d.v||{},hty=d.ty||{},hsz=d.sz||{},cls=d.cls||{},vals=o.vals||{},auto=new Set();
 if(J&&d.nojava)throw new JErr(d.nojava);
 const F=n=>camel(n==='__main'?'main':n),fnSet=new Set(r.gs.map(g=>F(g.name)));
 const R=n=>{let m=rn[n]||n;if(KW.has(m.toLowerCase()))m+='_';return fnSet.has(m)?m+'Value':m},rs=t=>String(t).replace(/[A-Za-zÄÖÜäöüß_]\w*/g,m=>R(m));
 const IND=J?'    ':'  ',pv=p=>{try{return JSON.parse(vals[p])}catch(_){return undefined}};
 let usesInf=false,usesDel=false,usesSwap=null,usesObjects=false;
 const entry=r.entry,penv=new Map(),rts=new Map();let cenv=new Map();
 r.gs.forEach(g=>{const m=new Map();g.params.forEach(p=>{if(hty[p])m.set(p,hty[p])});penv.set(g.name,m)});
 entry.params.forEach(p=>{const v=pv(p);if(!penv.get(entry.name).has(p))penv.get(entry.name).set(p,v===undefined?'int':jtOf(v))});
 const ty=e=>{switch(e.k){
  case'num':return Number.isInteger(e.v)?'int':'double';case'str':return'String';case'bool':return'boolean';case'nil':return'null';case'inf':case'del':return'int';
  case'id':return cenv.get(e.v)||hty[e.v]||'int';
  case'idx':{const b=ty(e.b),c=cls[b];return c&&c.items?ELEM(c.items):ELEM(b)}
  case'fld':{const c=cls[ty(e.b)];return(c&&c.f&&c.f[camel(e.f)])||'int'}
  case'un':return e.o==='!'?'boolean':ty(e.e);
  case'bin':{if(PRC[e.o]<5)return'boolean';const a=ty(e.l),b=ty(e.r);return a==='double'||b==='double'?'double':'int'}
  case'arr':{if(!e.a.length)return'List<Integer>';const t=ty(e.a[0]);return(t==='null'?'Integer':t)+'[]'}
  case'call':{const f=e.f.toLowerCase();if(r.fns.has(e.f))return rts.get(e.f)||'int';
   if(f==='sqrt'||f==='log2')return'double';if(f==='abs'||f==='min'||f==='max')return e.a.map(ty).includes('double')?'double':ty(e.a[0]);if(f==='array')return'int[]';return'int'}}};
 const infer=g=>{cenv=penv.get(g.name);const rets=[],seen=new Set();let nul=false;
  const call=e=>{if(e.k==='call'&&r.fns.has(e.f)){const t=r.fns.get(e.f),pe=penv.get(e.f);t.params.forEach((p,i)=>{if(!pe.has(p)&&e.a[i]){const a=ty(e.a[i]);if(a!=='null')pe.set(p,a)}})}kids(e).forEach(call)};
  walk(g.body,n=>{exprsOf(n).forEach(call);
   if(n.k==='asg'){const t=n.t;
    if(t.k==='id'){if(!g.params.includes(t.v)&&!seen.has(t.v)){seen.add(t.v);const x=ty(n.e);cenv.set(t.v,hty[t.v]||(x==='null'?'Integer':x))}}
    else{let b=t.b,dp=1;while(b.k==='idx'||b.k==='fld'){b=b.b;dp++}
     if(b.k==='id'&&!g.params.includes(b.v)&&!seen.has(b.v)){seen.add(b.v);
      if(!hty[b.v]&&t.k==='fld')throw new JErr(`Der Typ von „${b.v}“ ist unbekannt – für Records fehlt hier die Klassendefinition.`);
      const x=ty(n.e);cenv.set(b.v,hty[b.v]||((x==='null'?'Integer':x)+'[]'.repeat(dp)))}}}
   if(n.k==='let')n.it.forEach(x=>{if(!seen.has(x.v)){seen.add(x.v);cenv.set(x.v,hty[x.v]||'int[]')}});
   if(n.k==='for')cenv.set(n.v,'int');
   if(n.k==='forin')cenv.set(n.v,ELEM(ty(n.e)));
   if(n.k==='ret'){if(!n.e)rets.push('void');else{const t=ty(n.e);if(t==='null')nul=true;else rets.push(t)}}});
  const nv=rets.filter(t=>t!=='void');let t=nv.length?(nv.includes('double')?'double':nv[0]):(nul?'Object':'void');if(nul&&nv.length)t=jbox(t);rts.set(g.name,t)};
 if(J)for(let k=0;k<4;k++)r.gs.forEach(infer);
 const wrap=(s,p,pp)=>p<pp?`(${s})`:s;
 const P=(e,pp=0)=>{switch(e.k){
  case'num':return String(e.v);case'str':return JSON.stringify(e.v);case'bool':return String(e.v);case'nil':return'null';
  case'inf':usesInf=true;return J?'INF':'Infinity';case'del':usesDel=true;return'DELETED';
  case'id':return R(e.v);
  case'idx':{if(J){const bt=ty(e.b),c=cls[bt];
    if(bt==='String')return`${P(e.b,9)}.charAt(${P(e.i)})`;
    if(bt.startsWith('List<'))return`${P(e.b,9)}.get(${P(e.i)})`;
    if(c&&c.items)return`${P(e.b,9)}.items[${P(e.i)}]`}
   return`${P(e.b,9)}[${P(e.i)}]`}
  case'fld':{if(J&&/-/.test(e.f))throw new JErr(`Das Attribut „${e.f}“ auf einem Array hat in Java keine Entsprechung.`);
   return!J&&/-/.test(e.f)?`${P(e.b,9)}["${e.f}"]`:`${P(e.b,9)}.${J?camel(e.f):e.f}`}
  case'arr':return J?(e.a.length?`new ${ELEM(ty(e))}[]{${e.a.map(x=>P(x)).join(', ')}}`:'new ArrayList<>()'):`[${e.a.map(x=>P(x)).join(', ')}]`;
  case'un':return`${e.o==='!'?'!':'-'}${P(e.e,8)}`;
  case'bin':return bin(e,pp);
  case'call':return call(e,pp)}};
 const bin=(e,pp)=>{const o=e.o,p=PRC[o];
  if(J&&(o==='==='||o==='!==')){const a=ty(e.l),b=ty(e.r),nl=e.l.k==='nil'||e.r.k==='nil',ng=o==='!=='?'!':'';
   if(!nl&&(a==='String'||b==='String'))return`${ng}${P(e.l,9)}.equals(${P(e.r)})`;
   if(!nl&&(/^(Integer|Boolean|Double)$/.test(a)||/^(Integer|Boolean|Double)$/.test(b))){usesObjects=true;return`${ng}Objects.equals(${P(e.l)}, ${P(e.r)})`}}
  if(J&&o==='/'&&ty(e.l)!=='double'&&ty(e.r)!=='double')return wrap(`(double) ${P(e.l,7)} / ${P(e.r,7)}`,6,pp);
  const op={'===':J?'==':'===','!==':J?'!=':'!==',mod:'%'}[o]||o;
  return wrap(`${P(e.l,p)} ${op} ${P(e.r,p+1)}`,p,pp)};
 const call=(e,pp)=>{const f=e.f.toLowerCase(),a=e.a,A=a.map(x=>P(x)).join(', ');
  if(r.fns.has(e.f))return`${F(e.f)}(${A})`;
  if(f==='floor'||f==='ceil'||f==='round'){const x=a[0];
   if(J&&f==='floor'&&x.k==='bin'&&x.o==='/'&&ty(x.l)!=='double'&&ty(x.r)!=='double')return wrap(`${P(x.l,6)} / ${P(x.r,7)}`,6,pp);
   return J?`(int) Math.${f}(${P(x)})`:`Math.${f}(${P(x)})`}
  if(f==='sqrt'||f==='abs'||f==='min'||f==='max')return`Math.${f}(${A})`;
  if(f==='log2')return J?`(Math.log(${P(a[0])}) / Math.log(2))`:`Math.log2(${P(a[0])})`;
  if(f==='length'){if(!J)return`${P(a[0],9)}.length`;const t=ty(a[0]);return t==='String'?`${P(a[0],9)}.length()`:t.startsWith('List<')?`${P(a[0],9)}.size()`:`${P(a[0],9)}.length`}
  if(f==='array')return J?`new int[${P(a[0])}]`:`new Array(${P(a[0])}).fill(0)`;
  if(f==='insertat'||f==='removeat'){if(J)throw new JErr('insertat/removeat haben hier keine Java-Entsprechung.');return f==='insertat'?`${P(a[0],9)}.splice(${P(a[1])}, 0, ${P(a[2])})`:`${P(a[0],9)}.splice(${P(a[1])}, 1)`}
  throw new JErr('Unbekannte Funktion '+e.f)};
 const genFn=g=>{cenv=penv.get(g.name);const body=[],declared=new Set(g.params),hoist=[],init=[];
  const L=(dd,t)=>body.push(IND.repeat(dd)+t),AC=(dd,t)=>{auto.add(t);L(dd,'// '+t)},jty=v=>cenv.get(v)||'int';
  const dflt=t=>/^(int|long|double|char)$/.test(t)?'0':t==='boolean'?'false':'null';
  const hoistVar=v=>{declared.add(v);hoist.push(J?`${jty(v)} ${R(v)} = ${dflt(jty(v))};`:`let ${R(v)};`)};
  const direct=new Set(g.params),roots=new Map();
  walk(g.body,n=>{if(n.k==='asg'&&n.t.k==='id')direct.add(n.t.v);if(n.k==='let')n.it.forEach(x=>direct.add(x.v));if(n.k==='for'||n.k==='forin')direct.add(n.v)});
  walk(g.body,n=>{if(n.k==='asg'&&n.t.k!=='id'){let b=n.t.b;while(b.k==='idx'||b.k==='fld')b=b.b;
   if(b.k==='id'&&!direct.has(b.v)){const ob=n.t.k==='fld'&&n.t.b===b;roots.set(b.v,ob||roots.get(b.v)==='obj'?'obj':'arr')}}});
  roots.forEach((k,v)=>{declared.add(v);
   if(!J)init.push(`let ${R(v)} = ${k==='obj'||(d.maps||[]).includes(v)?'{}':'[]'};`);
   else{const t=jty(v);if(cls[t])init.push(`${t} ${R(v)} = new ${t}();`);
    else if(t.endsWith('[]')){const sz=hsz[v];if(sz===undefined)throw new JErr(`Die Größe des Arrays „${v}“ lässt sich nicht ableiten (für dieses Beispiel nicht hinterlegt).`);
     const dims=[].concat(sz),n2=t.split('[]').length-1;init.push(`${t} ${R(v)} = new ${t.replace(/(\[\])+$/,'')}${dims.map(x=>`[${rs(x)}]`).join('')}${'[]'.repeat(n2-dims.length)};`)}
    else throw new JErr(`Der Typ von „${v}“ lässt sich nicht ableiten.`)}});
  const decl=(v,rhs,ns)=>{if(declared.has(v))return`${R(v)} = ${rhs};`;
   if(occ(g.body,v)===occ(ns,v)){declared.add(v);return J?`${jty(v)} ${R(v)} = ${rhs};`:`let ${R(v)} = ${rhs};`}
   hoistVar(v);return`${R(v)} = ${rhs};`};
  const lim=n=>{const b=n.b,up=n.d>0;return up?(b.k==='bin'&&b.o==='-'&&b.r.k==='num'&&b.r.v===1?`< ${P(b.l,4)}`:`<= ${P(b,4)}`):(b.k==='bin'&&b.o==='+'&&b.r.k==='num'&&b.r.v===1?`> ${P(b.l,4)}`:`>= ${P(b,4)}`)};
  const S=(ns,dd)=>ns.forEach(n=>{(n.cm||[]).forEach(c=>L(dd,'// '+c));
   switch(n.k){
   case'asg':{const t=n.t;
    if(t.k==='id'){L(dd,decl(t.v,P(n.e),ns));break}
    if(t.k==='fld'){L(dd,`${P(t)} = ${P(n.e)};`);break}
    if(J&&ty(t.b).startsWith('List<')){const ap=t.i.k==='call'&&t.i.f.toLowerCase()==='length'&&JSON.stringify(t.i.a[0])===JSON.stringify(t.b);L(dd,ap?`${P(t.b)}.add(${P(n.e)});`:`${P(t.b)}.set(${P(t.i)}, ${P(n.e)});`);break}
    if(!J&&t.b.k==='idx')L(dd,`${P(t.b)} ??= [];`);
    L(dd,`${P(t)} = ${P(n.e)};`);break}
   case'for':{const v=n.v,own=occ(g.body,v,true)===0;if(!own&&!declared.has(v))hoistVar(v);
    AC(dd,`Für ${R(v)} von ${P(n.a)} ${n.d>0?'bis':'abwärts bis'} ${P(n.b)}:`);
    L(dd,`for (${own?(J?'int ':'let '):''}${R(v)} = ${P(n.a)}; ${R(v)} ${lim(n)}; ${R(v)}${n.d>0?'++':'--'}) {`);S(n.body,dd+1);L(dd,'}');break}
   case'forin':{const v=n.v,own=occ(g.body,v,true)===0;if(!own&&!declared.has(v))hoistVar(v);AC(dd,`Für jedes ${R(v)} in ${P(n.e)}:`);
    if(J){const it=ty(n.e)==='String'?`${P(n.e,9)}.toCharArray()`:P(n.e);L(dd,`for (${own?jty(v)+' ':''}${R(v)} : ${it}) {`)}
    else L(dd,`for (${own?'const ':''}${R(v)} of ${P(n.e)}) {`);S(n.body,dd+1);L(dd,'}');break}
   case'while':AC(dd,`Solange ${P(n.c)}:`);L(dd,`while (${P(n.c)}) {`);S(n.body,dd+1);L(dd,'}');break;
   case'repeat':AC(dd,`Wiederholen, bis ${P(n.c)}:`);L(dd,'do {');S(n.body,dd+1);L(dd,`} while (!(${P(n.c)}));`);break;
   case'if':{let c=n,first=true;for(;;){L(dd,(first?'if (':'} else if (')+P(c.c)+') {');first=false;S(c.body,dd+1);if(c.ei){c=c.ei;continue}if(c.eb){L(dd,'} else {');S(c.eb,dd+1)}L(dd,'}');break}break}
   case'ret':L(dd,n.e?`return ${P(n.e)};`:'return;');break;
   case'out':{if(!J){L(dd,`console.log(${n.a.map(x=>P(x)).join(', ')});`);break}
    const ar=x=>{const t=ty(x);return t.endsWith('[][]')?`Arrays.deepToString(${P(x)})`:t.endsWith('[]')?`Arrays.toString(${P(x)})`:P(x,6)};
    L(dd,`System.out.println(${n.a.length===1?(n.a[0].k==='bin'?P(n.a[0]):ar(n.a[0])):n.a.map(ar).join(' + " " + ')});`);break}
   case'call':L(dd,P(n.e)+';');break;
   case'xch':{if(!J){L(dd,`[${P(n.a)}, ${P(n.b)}] = [${P(n.b)}, ${P(n.a)}];`);break}
    if(JSON.stringify(n.a.b)!==JSON.stringify(n.b.b))throw new JErr('exchange zwischen zwei verschiedenen Arrays hat keine einfache Java-Entsprechung.');
    usesSwap=ty(n.a.b);L(dd,`swap(${P(n.a.b)}, ${P(n.a.i)}, ${P(n.b.i)});`);break}
   case'err':L(dd,J?`throw new IllegalStateException(${P(n.e)});`:`throw new Error(${P(n.e)});`);break;
   case'sort':L(dd,J?`Arrays.sort(${P(n.e)});`:`${P(n.e,9)}.sort((a, b) => a - b);`);break;
   case'let':n.it.forEach(x=>{const b=x.b,sz=b.k==='bin'&&b.o==='-'&&b.r.k==='num'&&b.r.v===1?P(b.l):`${P(b,5)} + 1`;
    L(dd,decl(x.v,J?`new ${ELEM(jty(x.v))}[${sz}]`:`new Array(${sz})`,ns))});break}});
  S(g.body,1);
  const rt=rts.get(g.name)||'void',gp=g.params.map(p=>J?`${jty(p)} ${R(p)}`:R(p)).join(', ');
  const isE=g===entry,sum=isE&&d.w?d.w.split(/(?<=[.!?])\s/)[0]:`Hilfsfunktion zu ${F(entry.name)}.`;
  const pl=g.params.filter(p=>PD0[p]).map(p=>` * @param ${R(p)} ${PD0[p]}`);
  const doc=['/**',` * ${sum}`,...(pl.length||(J&&rt!=='void')?[' *',...pl,...(J&&rt!=='void'?[' * @return das Ergebnis des Algorithmus']:[])]:[]),' */'];
  return[...doc,J?`public static ${rt} ${F(g.name)}(${gp}) {`:`function ${F(g.name)}(${gp}) {`,...[...init,...hoist].map(x=>IND+x+(J?' // vorab deklariert':'')),...body,'}']};
 const fnTexts=r.gs.map(genFn);
 // ---- Aufruf mit den aktuellen Eingaben
 const lit=(v,t)=>Array.isArray(v)?(J?'{':'[')+v.map(x=>lit(x)).join(', ')+(J?'}':']'):v===null?'null':typeof v==='string'?JSON.stringify(v):String(v);
 const ep=entry.params,wr=new Set();walk(r.gs.flatMap(g=>g.body),n=>{if(n.k==='asg'&&n.t.k==='idx'){let b=n.t.b;while(b.k==='idx')b=b.b;if(b.k==='id')wr.add(b.v)}if(n.k==='xch'||n.k==='sort'){const b=n.k==='sort'?n.e:n.a.b;if(b&&b.k==='id')wr.add(b.v)}});
 const callArgs=ep.map(R).join(', '),rtE=rts.get(entry.name)||'void',hasRet=J?rtE!=='void':r.gs.some(g=>g===entry&&(()=>{let h=false;walk(g.body,n=>{if(n.k==='ret'&&n.e)h=true});return h})());
 const mut=ep.filter(p=>Array.isArray(pv(p))&&(wr.has(p)||true)&&r.gs.some(g=>(g===entry?true:true)&&(wr.has(p)||wr.has('A'))));
 const mutP=ep.filter(p=>Array.isArray(pv(p))&&wr.has(p));
 auto.add('vorab deklariert');const names={rev:{},frev:{},auto};r.gs.forEach(g=>{names.frev[F(g.name)]=g.name;g.params.forEach(p=>{if(R(p)!==p)names.rev[R(p)]=p});walk(g.body,n=>{if((n.k==='for'||n.k==='forin')&&R(n.v)!==n.v)names.rev[R(n.v)]=n.v;if(n.k==='asg'&&n.t.k==='id'&&R(n.t.v)!==n.t.v)names.rev[R(n.t.v)]=n.t.v;if(n.k==='let')n.it.forEach(x=>{if(R(x.v)!==x.v)names.rev[R(x.v)]=x.v})})});
 Object.entries(rn).forEach(([a,b])=>{names.rev[b]=a});
 let text;
 if(!J){const L=['// Beispielaufruf mit den aktuellen Eingabewerten',...ep.map(p=>`const ${R(p)} = ${lit(pv(p))};`)];
  L.push(hasRet?`const result = ${F(entry.name)}(${callArgs});`:`${F(entry.name)}(${callArgs});`);if(hasRet)L.push('console.log(result);');mutP.forEach(p=>L.push(`console.log(${R(p)});`));
  text=[...(usesDel?['const DELETED = "DELETED"; // Markierung für gelöschte Einträge','']:[]),...fnTexts.map(x=>x.join('\n')),L.join('\n')].join('\n\n')+'\n'}
 else{const cn=entry.name==='__main'?'Main':pascal(entry.name),M=[];
  ep.forEach(p=>{const t=penv.get(entry.name).get(p)||'int';M.push(`${t} ${R(p)} = ${lit(pv(p))};`)});
  const pr=(x,t)=>`System.out.println(${t.endsWith('[][]')?`Arrays.deepToString(${x})`:t.endsWith('[]')?`Arrays.toString(${x})`:x});`;
  if(rtE!=='void'){M.push(`${rtE} result = ${F(entry.name)}(${callArgs});`);M.push(pr('result',rtE))}else M.push(`${F(entry.name)}(${callArgs});`);
  mutP.forEach(p=>M.push(pr(R(p),penv.get(entry.name).get(p)||'int[]')));
  const usedCls=Object.keys(cls).filter(c=>JSON.stringify([...penv.values()].map(m=>[...m.values()])).includes('"'+c+'"')||JSON.stringify(d.ty||{}).includes('"'+c+'"'));
  const members=[];
  if(usesInf)members.push('    /** „Unendlich“: groß genug, aber ohne Überlauf bei +1. */\n    private static final int INF = Integer.MAX_VALUE / 2;');
  if(usesDel)members.push('    /** Markierung für gelöschte Einträge. */\n    private static final int DELETED = -1;');
  usedCls.forEach(c=>{const k=cls[c];members.push(`    static class ${c} {\n        int[] items = new int[${k.cap||16}];\n${Object.entries(k.f||{}).map(([a,b])=>`        ${b} ${a};`).join('\n')}\n    }`)});
  fnTexts.forEach(t=>members.push(t.map(x=>'    '+x).join('\n')));
  if(usesSwap)members.push(`    /** Vertauscht zwei Elemente eines Arrays. */\n    private static void swap(${usesSwap} array, int i, int j) {\n        ${ELEM(usesSwap)} temp = array[i];\n        array[i] = array[j];\n        array[j] = temp;\n    }`);
  members.push(`    public static void main(String[] args) {\n${M.map(x=>'        '+x).join('\n')}\n    }`);
  const body=members.join('\n\n'),imp=/Arrays\.|List<|ArrayList|Objects\./.test(body)?'import java.util.*;\n\n':'';
  text=`${imp}/**\n * ${cn}: Beispielprogramm, das PseudoRithm aus dem Pseudocode erzeugt hat.\n */\npublic class ${cn} {\n\n${body}\n}\n`}
 return{text,names}}
