"use strict";
/**
 * Java-Parser (Teilmenge)
 *
 * L
 * i
 * e
 * s
 * t
 *  
 * d
 * e
 * n
 *  
 * b
 * e
 * a
 * r
 * b
 * e
 * i
 * t
 * b
 * a
 * r
 * e
 * n
 *  
 * J
 * a
 * v
 * a
 * -
 * C
 * o
 * d
 * e
 *  
 * z
 * u
 * r
 * ü
 * c
 * k
 *  
 * i
 * n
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
 * (
 * f
 * r
 * o
 * m
 * J
 * a
 * v
 * a
 * )
 * ,
 *  
 * d
 * a
 * m
 * i
 * t
 *  
 * Ä
 * n
 * d
 * e
 * r
 * u
 * n
 * g
 * e
 * n
 *  
 * l
 * i
 * v
 * e
 *  
 * i
 * n
 *  
 * d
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
 * ü
 * b
 * e
 * r
 * n
 * o
 * m
 * m
 * e
 * n
 *  
 * w
 * e
 * r
 * d
 * e
 * n
 * .
 */
/* ===== Java-Parser (Teilmenge) → AST ===== */
function jlex(s){const t=[];let i=0,ln=1;const W=/[\w$]/;
 while(i<s.length){const c=s[i];
  if(c==='\n'){ln++;i++;continue}if(/\s/.test(c)){i++;continue}
  if(c==='/'&&s[i+1]==='/'){let j=s.indexOf('\n',i);if(j<0)j=s.length;t.push({y:'cm',v:s.slice(i,j),line:ln});i=j;continue}
  if(c==='/'&&s[i+1]==='*'){let j=s.indexOf('*/',i+2);if(j<0)throw new JErr(`Zeile ${ln}: Kommentar nicht geschlossen.`);ln+=(s.slice(i,j).match(/\n/g)||[]).length;i=j+2;continue}
  if(c==='"'||c==="'"){let j=i+1;while(j<s.length&&s[j]!==c){if(s[j]==='\\')j++;j++}if(j>=s.length)throw new JErr(`Zeile ${ln}: Text nicht geschlossen.`);
   const raw=s.slice(i+1,j).replace(/\\(.)/g,(m,x)=>({n:'\n',t:'\t'}[x]||x));t.push({y:'str',v:raw,line:ln,chr:c==="'"});i=j+1;continue}
  if(/\d/.test(c)){const m=/^\d+(\.\d+)?([eE][+-]?\d+)?[LlFfDd]?/.exec(s.slice(i))[0];t.push({y:'num',v:parseFloat(m),f:/[.eE]/.test(m),line:ln});i+=m.length;continue}
  if(/[A-Za-z_$]/.test(c)){let j=i;while(j<s.length&&W.test(s[j]))j++;t.push({y:'id',v:s.slice(i,j),line:ln});i=j;continue}
  const two=s.substr(i,2);if(['<=','>=','==','!=','&&','||','++','--','+=','-=','*=','/=','%=','->','::'].includes(two)){t.push({y:'op',v:two,line:ln});i+=2;continue}
  t.push({y:'op',v:c,line:ln});i++}
 return t}
/**
 * Parser für die unterstützte Java-Teilmenge (Methoden, Schleifen, Bedingungen, Arrays, Rückgabe). Erzeugt denselben AST wie der Pseudocode-Parser.
 */
class JP{constructor(src,names){const a=jlex(src);this.t=a.filter(x=>x.y!=='cm');this.cms=a.filter(x=>x.y==='cm');this.ci=0;this.i=0;this.rev=(names&&names.rev)||{};this.frev=(names&&names.frev)||{};this.auto=(names&&names.auto)||new Set();this.types=new Map()}
 pk(o=0){return this.t[this.i+o]}
 err(m,t){const k=t||this.pk()||this.t[this.t.length-1];throw new JErr(`Zeile ${k?k.line:'?'}: ${m}`)}
 isOp(v,o=0){const k=this.pk(o);return!!k&&k.y==='op'&&k.v===v}
 isId(v,o=0){const k=this.pk(o);return!!k&&k.y==='id'&&k.v===v}
 op(v){if(this.isOp(v)){this.i++;return true}return false}
 need(v){if(!this.op(v)){const k=this.pk();this.err(`„${v}“ erwartet${k?`, gefunden: „${k.v}“`:' (Ende des Codes)'}.`)}}
 ident(){const k=this.pk();if(!k||k.y!=='id')this.err('Name erwartet.');this.i++;return k.v}
 vn(n){return this.rev[n]||(KW.has(n.toLowerCase())?n+'_':n)}
 pn(n){return this.frev[n]||n.replace(/([a-z0-9])([A-Z])/g,'$1-$2').toUpperCase()}
 skipBlock(){this.need('{');let d=1;while(d&&this.pk()){if(this.isOp('{'))d++;else if(this.isOp('}'))d--;this.i++}if(d)this.err('„}“ fehlt.')}
 ptype(){while(this.isId('final'))this.i++;let n=this.ident();while(this.isOp('.')){this.i++;n+='.'+this.ident()}
  if(this.isOp('<')){let d=0,s='<';this.i++;d=1;while(d&&this.pk()){const k=this.pk();if(k.v==='<')d++;if(k.v==='>')d--;s+=k.v;this.i++}n+=s}
  while(this.isOp('[')&&this.isOp(']',1)){this.i+=2;n+='[]'}return n}
 program(){const gs=[];
  while(this.pk()){if(this.isId('import')||this.isId('package')){while(this.pk()&&!this.op(';'))this.i++;continue}
   while(['public','private','protected','static','final','abstract'].some(m=>this.isId(m)))this.i++;
   if(this.isId('class')){this.i++;this.ident();this.need('{');this.members(gs);this.need('}')}else this.member(gs)}
  if(!gs.length)this.err('Keine Methode gefunden – der Java-Code braucht mindestens eine Methode.');return gs}
 members(gs){while(this.pk()&&!this.isOp('}'))this.member(gs)}
 member(gs){while(this.isOp('@')){this.i+=2}
  while(['public','private','protected','static','final','abstract','synchronized'].some(m=>this.isId(m)))this.i++;
  if(this.isId('class')){this.i++;this.ident();this.skipBlock();return}
  if(this.isOp('{')){this.skipBlock();return}
  const rt=this.ptype();if(!this.pk())return;const name=this.ident();
  if(!this.isOp('(')){while(this.pk()&&!this.isOp(';')){if(this.isOp('{')){this.skipBlock();continue}this.i++}this.op(';');return}
  this.need('(');const ps=[];this.types=new Map();
  while(!this.isOp(')')){const t=this.ptype(),n=this.ident();this.types.set(this.vn(n),t);ps.push(this.vn(n));if(!this.op(','))break}
  this.need(')');if(this.isId('throws')){this.i++;this.ptype();while(this.op(','))this.ptype()}
  if(name==='main'||name==='swap'){this.skipBlock();return}
  this.need('{');const body=this.stmts();this.need('}');gs.push({name:this.pn(name),params:ps,body})}
 stmts(){const out=[];while(this.pk()&&!this.isOp('}'))out.push(...this.stmt());return out}
 blk(){if(this.op('{')){const b=this.stmts();this.need('}');return b}return this.stmt()}
 cmts(line){const o=[];while(this.ci<this.cms.length&&this.cms[this.ci].line<line){const x=this.cms[this.ci++].v.replace(/^\/\/\s?/,'').trim();if(x&&!this.auto.has(x)&&!x.startsWith('*'))o.push(x)}return o}
 isDecl(){const s=this.i;try{if(this.pk()&&this.pk().y==='id'&&['return','throw','new','else','break','continue'].includes(this.pk().v))return false;this.ptype();const k=this.pk(),k2=this.pk(1);return!!k&&k.y==='id'&&!!k2&&k2.y==='op'&&['=',';',',',':'].includes(k2.v)}catch(_){return false}finally{this.i=s}}
 stmt(){const k=this.pk(),cm=this.cmts(k.line);let n=this.stmt0();if(cm.length&&n.length)n[0].cm=cm;return n}
 stmt0(){const k=this.pk();
  if(this.op(';'))return[];if(this.isOp('{')){this.i++;const b=this.stmts();this.need('}');return b}
  if(k.y==='id')switch(k.v){
   case'if':{this.i++;this.need('(');const c=this.expr();this.need(')');const n={k:'if',c,body:this.blk()};let cur=n;
    while(this.isId('else')){this.i++;if(this.isId('if')){this.i++;this.need('(');const c2=this.expr();this.need(')');const m={k:'if',c:c2,body:this.blk()};cur.ei=m;cur=m}else{cur.eb=this.blk();break}}return[n]}
   case'while':{this.i++;this.need('(');const c=this.expr();this.need(')');return[{k:'while',c,body:this.blk()}]}
   case'do':{this.i++;const body=this.blk();if(!this.isId('while'))this.err('„while“ nach do-Block erwartet.');this.i++;this.need('(');let c=this.expr();this.need(')');this.need(';');
    c=c.k==='un'&&c.o==='!'?c.e:{k:'un',o:'!',e:c};return[{k:'repeat',c,body}]}
   case'for':return this.forStmt();
   case'return':{this.i++;const e=this.isOp(';')?null:this.expr();this.need(';');return[{k:'ret',e}]}
   case'throw':{this.i++;if(!this.isId('new'))this.err('throw new … erwartet.');this.i++;this.ptype();this.need('(');let e={k:'str',v:'error'};if(!this.isOp(')'))e=this.expr();this.need(')');this.need(';');return[{k:'err',e}]}
   case'break':case'continue':this.err(`„${k.v}“ gibt es im Pseudocode nicht – bitte mit Bedingungen/while umschreiben.`);break;
   case'switch':case'try':case'synchronized':this.err(`„${k.v}“ wird noch nicht unterstützt.`);break}
  if(this.isDecl())return this.decl();
  return this.simple(true)}
 decl(){const t=this.ptype(),out=[];
  do{const raw=this.ident(),n=this.vn(raw);this.types.set(n,t);
   if(this.op('=')){const e=this.init(t,n);if(e)out.push(...e)}}while(this.op(','));const ln=this.pk()?this.pk().line:0;this.need(';');
  if(this.cms.some(c=>c.line===ln&&/vorab deklariert/.test(c.v)))return[];return out}
 init(t,n){if(this.isId('new')){this.i++;const bt=this.ptype0();
   if(this.isOp('[')){const dims=[];while(this.op('[')){if(this.isOp(']')){this.i++;continue}dims.push(this.expr());this.need(']')}
    if(this.isOp('{')){const arr=this.arrInit();return[{k:'asg',t:{k:'id',v:n},e:arr}]}
    if(dims.length>1)return[];const up=this.sub1(dims[0]);return[{k:'let',it:[{v:n,a:{k:'num',v:0},b:up}]}]}
   if(/^(ArrayList|LinkedList|List)$/.test(bt.split('<')[0])){this.need('(');this.need(')');return[{k:'asg',t:{k:'id',v:n},e:{k:'arr',a:[]}}]}
   this.need('(');while(!this.isOp(')'))this.i++;this.need(')');return[]}
  if(this.isOp('{'))return[{k:'asg',t:{k:'id',v:n},e:this.arrInit()}];
  return[{k:'asg',t:{k:'id',v:n},e:this.expr()}]}
 ptype0(){let n=this.ident();while(this.isOp('.')){this.i++;n+='.'+this.ident()}if(this.isOp('<')){let d=1;this.i++;while(d&&this.pk()){if(this.isOp('<'))d++;if(this.isOp('>'))d--;this.i++}}return n}
 arrInit(){this.need('{');const a=[];while(!this.isOp('}')){a.push(this.isOp('{')?this.arrInit():this.expr());if(!this.op(','))break}this.need('}');return{k:'arr',a}}
 sub1(e){if(e.k==='num')return{k:'num',v:e.v-1};if(e.k==='bin'&&e.o==='+'&&e.r.k==='num'&&e.r.v===1)return e.l;return{k:'bin',o:'-',l:e,r:{k:'num',v:1}}}
 forStmt(){this.i++;this.need('(');
  const s=this.i;if(this.isDecl()){const t=this.ptype(),v=this.vn(this.ident());if(this.op(':')){this.types.set(v,t.replace(/\[\]$/,''));const e=this.expr();this.need(')');return[{k:'forin',v,e,body:this.blk()}]}this.i=s}
  let init=[];if(!this.isOp(';')){init=this.isDecl()?this.decl0():this.simple(false)}this.need(';');
  const cond=this.isOp(';')?{k:'bool',v:true}:this.expr();this.need(';');let upd=[];if(!this.isOp(')'))upd=this.simple(false);this.need(')');const body=this.blk();
  const ia=init.length===1&&init[0].k==='asg'&&init[0].t.k==='id'?init[0]:null,ua=upd.length===1&&upd[0].k==='asg'&&upd[0].t.k==='id'?upd[0]:null;
  if(ia&&ua&&cond.k==='bin'&&cond.l.k==='id'&&cond.l.v===ia.t.v&&ua.t.v===ia.t.v){const up=ua.e.k==='bin'&&ua.e.o==='+'&&ua.e.l.k==='id'&&ua.e.l.v===ia.t.v&&ua.e.r.k==='num'&&ua.e.r.v===1,dn=ua.e.k==='bin'&&ua.e.o==='-'&&ua.e.l.k==='id'&&ua.e.l.v===ia.t.v&&ua.e.r.k==='num'&&ua.e.r.v===1;
   const add1=e=>({k:'bin',o:'+',l:e,r:{k:'num',v:1}}),simp=e=>e.k==='bin'&&e.o==='+'&&e.r.k==='num'&&e.r.v===1?e.l:add1(e);
   if(up&&cond.o==='<=')return[{k:'for',v:ia.t.v,a:ia.e,b:cond.r,d:1,body}];
   if(up&&cond.o==='<')return[{k:'for',v:ia.t.v,a:ia.e,b:this.sub1(cond.r),d:1,body}];
   if(dn&&cond.o==='>=')return[{k:'for',v:ia.t.v,a:ia.e,b:cond.r,d:-1,body}];
   if(dn&&cond.o==='>')return[{k:'for',v:ia.t.v,a:ia.e,b:cond.r.k==='num'?{k:'num',v:cond.r.v+1}:add1(cond.r),d:-1,body}]}
  return[...init,{k:'while',c:cond,body:[...body,...upd]}]}
 decl0(){const t=this.ptype(),out=[];do{const n=this.vn(this.ident());this.types.set(n,t);if(this.op('='))out.push({k:'asg',t:{k:'id',v:n},e:this.expr()})}while(this.op(','));return out}
 simple(semi){const e=this.expr();let out;
  const k=this.pk();
  if(k&&k.y==='op'&&['=','+=','-=','*=','/=','%='].includes(k.v)){this.i++;if(!['id','idx','fld'].includes(e.k))this.err('Links von „=“ muss eine Variable stehen.');
   let r=this.isOp('{')?this.arrInit():this.expr();if(k.v!=='='){r=this.mk(k.v[0]==='%'?'mod':k.v[0],e,r)}out=[{k:'asg',t:e,e:r}]}
  else if(k&&k.y==='op'&&(k.v==='++'||k.v==='--')){this.i++;out=[{k:'asg',t:e,e:{k:'bin',o:k.v[0],l:e,r:{k:'num',v:1}}}]}
  else out=[this.conv(e)];
  if(semi)this.need(';');return out}
 conv(e){switch(e.k){
  case'__out':{let x=e.a[0],a=[];if(e.a.length!==1)this.err('println erwartet genau ein Argument.');
   const fl=y=>y.k==='bin'&&y.o==='+'&&!y.par?[...fl(y.l),...fl(y.r)]:[y];const parts=fl(x);
   if(parts.length>1&&parts.some(p=>p.k==='str'))a=parts.filter(p=>!(p.k==='str'&&p.v===' '));else a=[x];return{k:'out',a}}
  case'__swap':{const[ar,i,j]=e.a;return{k:'xch',a:{k:'idx',b:ar,i},b:{k:'idx',b:ar,i:j}}}
  case'__sort':return{k:'sort',e:e.e};
  case'__add':return{k:'asg',t:{k:'idx',b:e.b,i:{k:'call',f:'length',a:[e.b]}},e:e.v};
  case'__set':return{k:'asg',t:{k:'idx',b:e.b,i:e.i},e:e.v};
  case'call':return{k:'call',e};
  default:this.err('Diese Anweisung lässt sich nicht in Pseudocode übersetzen (nur Zuweisungen und Methodenaufrufe sind als eigene Anweisung erlaubt).')}}
 ity(e){switch(e.k){case'num':return e.f?'double':'int';case'id':{const t=this.types.get(e.v);return t?(/^(int|long|short|char|byte)$/.test(t)?'int':t==='double'||t==='float'?'double':'?'):'?'}
  case'idx':{const bt=e.b.k==='id'?this.types.get(e.b.v):null;return bt==='String'?'int':bt&&/^(int|long|char)\[\]$/.test(bt)?'int':bt&&/^double\[\]$/.test(bt)?'double':'?'}
  case'un':return this.ity(e.e);case'call':return/^(floor|ceil|round|length)$/.test(e.f)?'int':e.f==='sqrt'?'double':'?';
  case'bin':{if(e.dbl)return'double';const a=this.ity(e.l),b=this.ity(e.r);return a==='double'||b==='double'?'double':a==='int'&&b==='int'?'int':'?'}}return'?'}
 mk(o,l,r){if(o==='/'){const a=l.dbl?'double':this.ity(l),b=r.dbl?'double':this.ity(r);if(a==='int'&&b==='int')return{k:'call',f:'floor',a:[{k:'bin',o:'/',l,r}]}}return{k:'bin',o,l,r}}
 expr(){return this.orx()}
 orx(){let l=this.andx();while(this.op('||'))l={k:'bin',o:'||',l,r:this.andx()};return l}
 andx(){let l=this.eqx();while(this.op('&&'))l={k:'bin',o:'&&',l,r:this.eqx()};return l}
 eqx(){let l=this.relx();for(;;){if(this.op('=='))l={k:'bin',o:'===',l,r:this.relx()};else if(this.op('!='))l={k:'bin',o:'!==',l,r:this.relx()};else return l}}
 relx(){let l=this.addx();for(;;){const k=this.pk();if(k&&k.y==='op'&&['<','<=','>','>='].includes(k.v)){this.i++;l={k:'bin',o:k.v,l,r:this.addx()}}else return l}}
 addx(){let l=this.mulx();for(;;){const k=this.pk();if(k&&k.y==='op'&&(k.v==='+'||k.v==='-')&&!this.isOp(k.v,1)){this.i++;l={k:'bin',o:k.v,l,r:this.mulx()}}else return l}}
 mulx(){let l=this.unx();for(;;){const k=this.pk();if(k&&k.y==='op'&&['*','/','%'].includes(k.v)){this.i++;const r=this.unx();l=k.v==='/'?this.mk('/',l,r):{k:'bin',o:k.v==='%'?'mod':'*',l,r}}else return l}}
 unx(){if(this.op('!'))return{k:'un',o:'!',e:this.unx()};if(this.op('-'))return{k:'un',o:'-',e:this.unx()};
  if(this.isOp('(')&&this.pk(1)&&this.pk(1).y==='id'&&/^(int|double|long|char|float)$/.test(this.pk(1).v)&&this.isOp(')',2)){const t=this.pk(1).v;this.i+=3;const e=this.unx();return t==='double'||t==='float'?{...e,dbl:true}:e}
  return this.postx()}
 postx(){let e=this.primx();
  for(;;){if(this.isOp('[')){this.i++;const i=this.expr();this.need(']');e={k:'idx',b:e,i}}
   else if(this.isOp('.')){this.i++;const f=this.ident();
    if(this.isOp('(')){this.i++;const a=[];while(!this.isOp(')')){a.push(this.expr());if(!this.op(','))break}this.need(')');e=this.method(e,f,a)}
    else if(f==='length')e={k:'call',f:'length',a:[e]};
    else if(f==='items'&&this.isOp('['))continue;
    else e={k:'fld',b:e,f}}
   else return e}}
 method(b,f,a){if(b.k==='id'){const q=b.v;
   if(q==='Math'){const m={floor:'floor',ceil:'ceil',round:'round',sqrt:'sqrt',abs:'abs',min:'min',max:'max',log:'__log'}[f];if(!m)this.err(`Math.${f} wird nicht unterstützt.`);
    if(m==='floor'&&a[0].k==='call'&&a[0].f==='floor')return a[0];return{k:'call',f:m,a}}
   if(q==='Arrays'){if(f==='sort')return{k:'__sort',e:a[0]};if(f==='toString'||f==='deepToString')return a[0];this.err(`Arrays.${f} wird nicht unterstützt.`)}
   if(q==='Objects'&&f==='equals')return{k:'bin',o:'===',l:a[0],r:a[1]};
   if(q==='Integer'&&f==='valueOf')return a[0]}
  if(f==='equals')return{k:'bin',o:'===',l:b,r:a[0]};
  if(f==='length'||f==='size')return{k:'call',f:'length',a:[b]};
  if(f==='charAt'||f==='get')return{k:'idx',b,i:a[0]};
  if(f==='add'&&a.length===1)return{k:'__add',b,v:a[0]};
  if(f==='set'&&a.length===2)return{k:'__set',b,i:a[0],v:a[1]};
  if(f==='toCharArray')return b;
  if(b.k==='fld'&&b.f==='out'&&b.b.k==='id'&&b.b.v==='System'&&(f==='println'||f==='print'))return{k:'__out',a};
  this.err(`Die Methode „${f}“ wird nicht unterstützt.`)}
 primx(){const k=this.pk();if(!k)this.err('Ausdruck erwartet.');this.i++;
  if(k.y==='num')return{k:'num',v:k.v,f:k.f};
  if(k.y==='str')return{k:'str',v:k.v};
  if(k.y==='op'&&k.v==='('){const e=this.expr();this.need(')');return{...e,par:true}}
  if(k.y==='op'&&k.v==='{')this.err('Array-Initialisierung hier nicht erlaubt.');
  if(k.y==='id'){const v=k.v;
   if(v==='true'||v==='false')return{k:'bool',v:v==='true'};if(v==='null')return{k:'nil'};if(v==='INF')return{k:'inf'};if(v==='DELETED')return{k:'del'};
   if(v==='new'){const t=this.ptype0();if(this.isOp('[')){const dims=[];let init=null;while(this.op('[')){if(this.isOp(']')){this.i++;continue}dims.push(this.expr());this.need(']')}
     if(this.isOp('{'))return this.arrInit();return{k:'call',f:'array',a:[dims[0]]}}
    this.need('(');if(/^(ArrayList|LinkedList)$/.test(t)){this.need(')');return{k:'arr',a:[]}}while(!this.isOp(')'))this.i++;this.need(')');return{k:'nil'}}
   if(v==='Integer'&&this.isOp('.')&&this.pk(1)&&/^(MAX|MIN)_VALUE$/.test(this.pk(1).v)){const mx=this.pk(1).v[1]==='A';this.i+=2;return mx?{k:'inf'}:{k:'un',o:'-',e:{k:'inf'}}}
   if(this.isOp('(')){this.i++;const a=[];while(!this.isOp(')')){a.push(this.expr());if(!this.op(','))break}this.need(')');
    if(v==='swap')return{k:'__swap',a};return{k:'call',f:this.pn(v),a}}
   return{k:'id',v:this.vn(v)}}
  this.err(`Unerwartet: „${k.v}“.`,k)}}
/* __log-Muster: Math.log(x) / Math.log(2) → log2(x) */
const fixLog=n=>n;
/**
 * Liest Java-Code und liefert den AST, der anschließend mit toPseudo() als Pseudocode geschrieben wird.
 * @param {string} src Java-Quelltext
 * @param {Object} names Namensabbildung aus emit()
 * @returns {Array} Funktions-ASTs
 */
function fromJava(src,names){const p=new JP(src,names),gs=p.program();
 const fix=e=>{if(!e||typeof e!=='object')return e;if(Array.isArray(e))return e.map(fix);const o={};for(const k in e)o[k]=fix(e[k]);
  if(o.k==='bin'&&o.o==='/'&&o.l.k==='call'&&o.l.f==='__log'&&o.r.k==='call'&&o.r.f==='__log')return{k:'call',f:'log2',a:o.l.a};return o};
 return fix(gs)}
