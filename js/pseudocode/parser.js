"use strict";
/**
 * Parser
 *
 * B
 * a
 * u
 * t
 *  
 * a
 * u
 * s
 *  
 * d
 * e
 * n
 *  
 * T
 * o
 * k
 * e
 * n
 * s
 *  
 * d
 * e
 * n
 *  
 * S
 * y
 * n
 * t
 * a
 * x
 * b
 * a
 * u
 * m
 *  
 * (
 * A
 * S
 * T
 * )
 * :
 *  
 * F
 * u
 * n
 * k
 * t
 * i
 * o
 * n
 * e
 * n
 * ,
 *  
 * A
 * n
 * w
 * e
 * i
 * s
 * u
 * n
 * g
 * e
 * n
 * ,
 *  
 * A
 * u
 * s
 * d
 * r
 * ü
 * c
 * k
 * e
 * .
 */
/* ===== Parser ===== */
class PE extends Error{}
/**
 * Zeilenparser: liest die Tokens einer Zeile (Ausdrücke, Zuweisungen, Aufrufe) und baut AST-Knoten.
 */
class LP{constructor(t,raw){this.t=t;this.i=0;this.raw=raw||''}
 pk(){return this.t[this.i]}
 op(v){const k=this.pk();if(k&&k.y==='op'&&k.v===v){this.i++;return true}return false}
 kw(v){const k=this.pk();if(k&&k.y==='kw'&&k.v===v){this.i++;return true}return false}
 need(v){if(!this.op(v)){const k=this.pk();throw new PE(`„${v}“ erwartet, ${k?`gefunden: „${k.v}“`:'aber die Zeile endet'}.`)}}
 end(){const k=this.pk();if(k)throw new PE(`Unerwartetes „${k.v}“ am Zeilenende.`)}
 args(c){const a=[];if(c&&this.op(c))return a;if(!c&&!this.pk())throw new PE('Ausdruck erwartet.');do a.push(this.or());while(this.op(','));if(c)this.need(c);return a}
 or(){let l=this.and();while(this.kw('or'))l={k:'bin',o:'||',l,r:this.and()};return l}
 and(){let l=this.not();while(this.kw('and'))l={k:'bin',o:'&&',l,r:this.not()};return l}
 not(){return this.kw('not')?{k:'un',o:'!',e:this.not()}:this.cmp()}
 cmp(){let l=this.add();const k=this.pk();if(k&&k.y==='op'&&['=','!=','<','<=','>','>='].includes(k.v)){this.i++;l={k:'bin',o:k.v==='='?'===':k.v==='!='?'!==':k.v,l,r:this.add()}}return l}
 add(){let l=this.mul();for(;;){const k=this.pk();if(k&&k.y==='op'&&(k.v==='+'||k.v==='-')){this.i++;l={k:'bin',o:k.v,l,r:this.mul()}}else return l}}
 mul(){let l=this.un();for(;;){const k=this.pk();if(k&&((k.y==='op'&&(k.v==='*'||k.v==='/'))||(k.y==='kw'&&k.v==='mod'))){this.i++;l={k:'bin',o:k.v,l,r:this.un()}}else return l}}
 un(){return this.op('-')?{k:'un',o:'-',e:this.un()}:this.post()}
 post(){let e=this.prim();for(;;){if(this.op('[')){const i=this.or();this.need(']');e={k:'idx',b:e,i}}else if(this.op('.')){const f=this.pk();if(!f||f.y!=='id')throw new PE('Nach „.“ muss ein Attributname folgen (z. B. S.top).');this.i++;let nm=f.v;const a=this.pk(),b=this.t[this.i+1];if(nm==='heap'&&a&&a.y==='op'&&a.v==='-'&&b&&b.y==='id'&&b.v==='size'){this.i+=2;nm='heap-size'}e={k:'fld',b:e,f:nm}}else return e}}
 prim(){const k=this.pk();if(!k)throw new PE('Ausdruck erwartet, aber die Zeile endet.');this.i++;
  if(k.y==='num')return{k:'num',v:k.v};if(k.y==='str')return{k:'str',v:k.v};
  if(k.y==='kw'&&(k.v==='true'||k.v==='wahr'))return{k:'bool',v:true};
  if(k.y==='kw'&&(k.v==='false'||k.v==='falsch'))return{k:'bool',v:false};
  if(k.y==='kw'&&k.v==='nil')return{k:'nil'};
  if(k.y==='kw'&&k.v==='inf')return{k:'inf'};
  if(k.y==='id'){if(this.op('('))return{k:'call',f:k.v,a:this.args(')')};return k.v==='DELETED'?{k:'del'}:{k:'id',v:k.v}}
  if(k.y==='op'&&k.v==='('){const a=this.args(')');if(!a.length)throw new PE('Leere Klammern „()“ – Ausdruck erwartet.');return a.length===1?a[0]:{k:'arr',a}}
  if(k.y==='op'&&k.v==='[')return{k:'arr',a:this.args(']')};
  throw new PE(`Unerwartet: „${k.v}“ – hier wird ein Wert oder Ausdruck erwartet.`)}}
/**
 * Parst eine einzelne Anweisung (if, for, while, repeat, let, exchange, return, print, Zuweisung …).
 * @param {LP} p Zeilenparser
 * @returns {Object} AST-Knoten
 */
function stmt(p){const k=p.pk();
 if(k.y==='kw')switch(k.v){
  case'for':{p.i++;const v=p.pk();if(!v||v.y!=='id')throw new PE('Nach „for“ muss ein Variablenname folgen.');p.i++;
   if(p.kw('in')){const e=p.or();p.end();return{k:'forin',v:v.v,e,op:1}}
   if(!p.op('='))throw new PE('Erwartet: „for i = a to b“ oder „for x in Liste“.');
   const a=p.or();let d;if(p.kw('to'))d=1;else if(p.kw('downto'))d=-1;else throw new PE('„to“ (oder „downto“) fehlt in der for-Schleife.');
   const b=p.or();p.end();return{k:'for',v:v.v,a,b,d,op:1}}
  case'while':{p.i++;const c=p.or();p.end();return{k:'while',c,op:1}}
  case'if':{p.i++;const c=p.or();p.end();return{k:'if',c,op:1}}
  case'else':throw new PE('„else“ ohne passendes „if“ – es muss gleich eingerückt direkt nach dem if-Block stehen.');
  case'return':{p.i++;const e=p.pk()?p.or():null;p.end();return{k:'ret',e}}
  case'print':case'ausgabe':{p.i++;const a=[p.or()];while(p.pk()){p.op(',');a.push(p.or())}return{k:'out',a}}
  case'exchange':{p.i++;const a=p.post();if(!p.kw('with'))throw new PE('„with“ fehlt: exchange A[i] with A[j].');const b=p.post();p.end();if(a.k!=='idx'||b.k!=='idx')throw new PE('exchange erwartet zwei Feldelemente, z. B. exchange A[i] with A[j].');return{k:'xch',a,b}}
  case'error':{p.i++;p.op(':');const k0=p.pk(),i0=p.i;if(!k0)throw new PE('error braucht eine Meldung.');let e;
   try{e=p.or();p.end()}catch(_){e={k:'str',v:p.raw.slice(k0.s).trim()}}return{k:'err',e}}
  case'repeat':{p.i++;p.end();return{k:'repeat',op:1}}
  case'sort':{p.i++;const e=p.or();p.end();return{k:'sort',e}}
  case'let':{p.i++;const it=[];do{const v=p.pk();if(!v||v.y!=='id')throw new PE('Nach „let“ folgt ein Name, z. B. let L[0:n-1] be new arrays.');p.i++;p.need('[');const a=p.or();p.need(':');const b=p.or();p.need(']');it.push({v:v.v,a,b})}while(p.kw('and'));
   if(!p.kw('be')||!p.kw('new'))throw new PE('„be new arrays“ fehlt (let L[0:n-1] be new arrays).');const w=p.pk();if(w&&w.y==='id'&&/^arrays?$/i.test(w.v))p.i++;p.end();return{k:'let',it}}
  default:throw new PE(`„${k.v}“ kann hier nicht stehen.`)}
 if(k.y!=='id')throw new PE(`Ungültiger Zeilenanfang „${k.v}“.`);
 const e=p.post();
 if(p.op('=')||p.op('←')){if(e.k!=='id'&&e.k!=='idx'&&e.k!=='fld')throw new PE('Links von „=“ muss eine Variable oder ein Feldzugriff wie A[i] stehen.');const v=p.or();p.end();return{k:'asg',t:e,e:v}}
 p.end();if(e.k!=='call')throw new PE('Unvollständige Anweisung – meintest du eine Zuweisung „x = …“?');return{k:'call',e}}
/**
 * Parst einen eingerückten Block rekursiv in eine Liste von AST-Knoten.
 * @param {Array} st Zeilen mit Einrückungstiefe
 * @param {number} ind erwartete Einrückung
 * @param {Array} errs Sammelliste für Fehler
 * @returns {Array} Anweisungen
 */
function block(st,ind,errs){const out=[];
 while(st.i<st.rows.length){const r=st.rows[st.i];if(r.ind<ind)break;st.i++;
  const skip=()=>{while(st.i<st.rows.length&&st.rows[st.i].ind>r.ind)st.i++};
  if(r.ind>ind){errs.push({line:r.n,msg:'Unerwartete Einrückung – die Zeile gehört zu keinem Block (davor fehlt if/for/while).'});skip();continue}
  if(r.bad){skip();continue}
  try{const n=stmt(new LP(r.t,r.raw));n.line=r.n;n.cm=r.cm;
   const sub=()=>{const s=st.rows[st.i];if(!s||s.ind<=ind)throw new PE(`Nach „${r.t[0].v}“ fehlt der eingerückte Block.`);return s.ind};
   if(n.op){n.body=block(st,sub(),errs);
    if(n.k==='repeat'){const u=st.rows[st.i];if(!u||u.ind!==ind||u.t[0].y!=='kw'||u.t[0].v!=='until')throw new PE('Zu „repeat“ gehört am Ende ein „until Bedingung“ (gleich eingerückt wie repeat).');st.i++;const up=new LP(u.t,u.raw);up.i=1;n.c=up.or();up.end()}
    if(n.k==='if'){let cur=n;for(;;){const e=st.rows[st.i];if(!e||e.ind!==ind||e.t[0].y!=='kw'||(e.t[0].v!=='else'&&e.t[0].v!=='elseif'))break;st.i++;
      const ep=new LP(e.t,e.raw);ep.i=1;
      if(e.t[0].v==='elseif'||ep.kw('if')){const c=ep.or();ep.end();const m={k:'if',c,line:e.n};m.body=block(st,sub(),errs);cur.ei=m;cur=m}
      else if(ep.pk()){const s2=stmt(ep);if(s2.op)throw new PE('Nach „else“ ist in derselben Zeile nur eine einfache Anweisung erlaubt.');s2.line=e.n;const nx=st.rows[st.i];cur.eb=[s2,...(nx&&nx.ind>ind?block(st,nx.ind,errs):[])];break}
      else{cur.eb=block(st,sub(),errs);break}}}}
   out.push(n)}catch(x){if(!(x instanceof PE))throw x;errs.push({line:r.n,msg:x.message});skip()}}
 return out}
