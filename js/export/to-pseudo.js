"use strict";
/**
 * AST → Pseudocode
 *
 * S
 * c
 * h
 * r
 * e
 * i
 * b
 * t
 *  
 * e
 * i
 * n
 * e
 * n
 *  
 * A
 * S
 * T
 *  
 * w
 * i
 * e
 * d
 * e
 * r
 *  
 * a
 * l
 * s
 *  
 * f
 * o
 * r
 * m
 * a
 * t
 * i
 * e
 * r
 * t
 * e
 * n
 *  
 * P
 * s
 * e
 * u
 * d
 * o
 * c
 * o
 * d
 * e
 *  
 * (
 * t
 * o
 * P
 * s
 * e
 * u
 * d
 * o
 * )
 * .
 */
/* ===== AST → Pseudocode-Text ===== */
function toPseudo(gs){
 const PS=(e,pp=0)=>{switch(e.k){
  case'num':return String(e.v);case'str':return JSON.stringify(e.v);case'bool':return String(e.v);case'nil':return'NIL';case'inf':return'∞';case'del':return'DELETED';
  case'id':return e.v;case'idx':return`${PS(e.b,9)}[${PS(e.i)}]`;case'fld':return`${PS(e.b,9)}.${e.f}`;case'arr':return`[${e.a.map(x=>PS(x)).join(', ')}]`;
  case'un':return e.o==='!'?`not ${e.e.k==='bin'?`(${PS(e.e)})`:PS(e.e,8)}`:`-${PS(e.e,8)}`;
  case'bin':{const p=PRC[e.o],o={'||':'or','&&':'and','===':'=','!==':'!=',mod:'mod'}[e.o]||e.o,s=`${PS(e.l,p)} ${o} ${PS(e.r,p+1)}`;return p<pp?`(${s})`:s}
  case'call':return`${e.f}(${e.a.map(x=>PS(x)).join(', ')})`}};
 const out=[];
 const S=(ns,d)=>ns.forEach(n=>{const I='    '.repeat(d),L=t=>out.push(I+t);(n.cm||[]).forEach(c=>L('// '+c));
  switch(n.k){
  case'asg':L(`${PS(n.t)} = ${PS(n.e)}`);break;
  case'for':L(`for ${n.v} = ${PS(n.a)} ${n.d>0?'to':'downto'} ${PS(n.b)}`);S(n.body,d+1);break;
  case'forin':L(`for ${n.v} in ${PS(n.e)}`);S(n.body,d+1);break;
  case'while':L(`while ${PS(n.c)}`);S(n.body,d+1);break;
  case'repeat':L('repeat');S(n.body,d+1);L(`until ${PS(n.c)}`);break;
  case'if':{let c=n,first=true;for(;;){L((first?'if ':'else if ')+PS(c.c));first=false;S(c.body,d+1);if(c.ei){c=c.ei;continue}if(c.eb){L('else');S(c.eb,d+1)}break}break}
  case'ret':L(n.e?`return ${PS(n.e)}`:'return');break;
  case'out':L(`print ${n.a.map(x=>PS(x)).join(', ')}`);break;
  case'call':L(PS(n.e));break;
  case'xch':L(`exchange ${PS(n.a)} with ${PS(n.b)}`);break;
  case'err':L(`error ${PS(n.e)}`);break;
  case'sort':L(`sort ${PS(n.e)}`);break;
  case'let':L(`let ${n.it.map(x=>`${x.v}[${PS(x.a)}:${PS(x.b)}]`).join(' and ')} be new arrays`);break}});
 return gs.map(g=>{out.length=0;out.push(`${g.name}(${g.params.join(', ')})`);S(g.body,0);return out.join('\n')}).join('\n\n')+'\n'}
