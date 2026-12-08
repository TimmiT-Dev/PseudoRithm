"use strict";
/**
 * Komplexitätsanalyse
 *
 * S
 * t
 * a
 * t
 * i
 * s
 * c
 * h
 * e
 * ,
 *  
 * v
 * e
 * r
 * e
 * i
 * n
 * f
 * a
 * c
 * h
 * t
 * e
 *  
 * L
 * a
 * u
 * f
 * z
 * e
 * i
 * t
 * a
 * b
 * s
 * c
 * h
 * ä
 * t
 * z
 * u
 * n
 * g
 *  
 * (
 * O
 * -
 * N
 * o
 * t
 * a
 * t
 * i
 * o
 * n
 * )
 *  
 * m
 * i
 * t
 *  
 * S
 * i
 * c
 * h
 * e
 * r
 * h
 * e
 * i
 * t
 * s
 * s
 * t
 * u
 * f
 * e
 * .
 */
/* ===== Komplexitätsanalyse (statisch, vereinfachte Annahmen) ===== */
const Z={e:0,p:0,l:0},sup={1:'',2:'²',3:'³',4:'⁴'};
/**
 * mx/ml: Maximum bzw. Produkt zweier Komplexitätsangaben {e: exponentiell?, p: Potenz von n, l: Potenz von log n}.
 */
const mx=(a,b)=>a.e!==b.e?(a.e>b.e?a:b):a.p!==b.p?(a.p>b.p?a:b):a.l>=b.l?a:b,ml=(a,b)=>({e:Math.max(a.e,b.e),p:a.p+b.p,l:a.l+b.l});
/**
 * Liefert die direkten Teilausdrücke eines Ausdrucksknotens.
 */
const kids=e=>e.k==='bin'?[e.l,e.r]:e.k==='un'?[e.e]:e.k==='idx'?[e.b,e.i]:e.k==='fld'?[e.b]:e.k==='arr'||e.k==='call'?e.a:[];
/**
 * Prüft rekursiv, ob irgendein Teilausdruck das Prädikat f erfüllt.
 */
const has=(e,f)=>f(e)||kids(e).some(x=>has(x,f));
/**
 * Besucht alle Anweisungen eines Blocks (auch verschachtelt) und ruft f auf.
 */
const walk=(ns,f)=>ns.forEach(n=>{f(n);walk(n.body||[],f);if(n.ei)walk([n.ei],f);walk(n.eb||[],f)});
/**
 * Formatiert eine Komplexitätsangabe als O-Notation, z. B. O(n²) oder O(n log n).
 * @param {{e:number,p:number,l:number}} c
 * @returns {string}
 */
function fmt(c){if(c.e)return c.e===2?'O(n!)':'O(2ⁿ)';const s=[];if(c.p)s.push(c.p===.5?'√n':'n'+(sup[c.p]??'^'+ +c.p.toFixed(2)));if(c.l)s.push(c.l===1?'log n':`(log n)${sup[c.l]??'^'+c.l}`);return`O(${s.join(' · ')||1})`}
/**
 * Schätzt, wie stark ein Ausdruck die Problemgröße verändert (z. B. n/2 → Halbierung).
 * @param {Object} e Ausdrucksknoten
 * @returns {number}
 */
function sz(e){switch(e.k){case'id':case'fld':return 1;case'bin':{const a=sz(e.l),b=sz(e.r);return e.o==='*'?a+b:Math.max(a,b)}case'un':return sz(e.e);case'idx':return Math.max(1,sz(e.b));
 case'call':{const f=e.f.toLowerCase(),m=Math.max(0,...e.a.map(sz));return f==='sqrt'?m/2:f==='length'?1:m}default:return 0}}
/**
 * Analysiert eine while-Schleife und schätzt ihre Durchläufe (konstant, linear, logarithmisch …).
 * @param {Object} n while-Knoten
 * @returns {Object|null}
 */
function wh(n){const vs=new Set(),col=e=>{if(e.k==='id')vs.add(e.v);kids(e).forEach(col)};col(n.c);let r=null;
 walk(n.body,a=>{if(a.k!=='asg'||a.t.k!=='id'||!vs.has(a.t.v))return;const t=a.t.v;
  const lg=has(a.e,x=>x.k==='bin'&&(x.o==='*'||x.o==='/')&&((x.l.k==='id'&&x.l.v===t&&x.r.k==='num'&&x.r.v>1)||(x.r.k==='id'&&x.r.v===t&&x.l.k==='num'&&x.l.v>1)));
  const ln=has(a.e,x=>x.k==='bin'&&(x.o==='+'||x.o==='-')&&[x.l,x.r].some(y=>y.k==='id'&&y.v===t));
  if(lg)r='log';else if(ln&&r!=='log')r='lin'});if(!r){let dv=false;walk(n.body,a=>{if(a.k==='asg'&&has(a.e,x=>x.k==='bin'&&x.o==='/'&&x.r.k==='num'&&x.r.v>1))dv=true});if(dv)r='log'}return r}
/**
 * Statische Laufzeitabschätzung (Worst-Case) für die erste Funktion. Rekursion wird vereinfacht über Rekurrenzmuster erkannt.
 * @param {Object} r Ergebnis von compile()
 * @returns {{c:Object,conf:number,notes:Array}} c = Komplexität, conf = 0 sicher / 1 Schätzung / 2 unsicher
 */
function analyze(r){const notes=[];let cf=0;const memo=new Map(),bump=n=>{cf=Math.max(cf,n)},note=(line,t)=>notes.push({line,t});
 const calls=n=>{const o=[],ex=e=>{if(!e)return;if(e.k==='call')o.push(e);kids(e).forEach(ex)};
  ({asg:[n.t,n.e],call:[n.e],ret:[n.e],out:n.a,for:[n.a,n.b],forin:[n.e],while:[n.c],repeat:[n.c],if:[n.c]}[n.k]||[]).forEach(ex);return o};
 const blk=(ns,g,st,ld)=>ns.reduce((c,n)=>mx(c,one(n,g,st,ld)),Z);
 function one(n,g,st,ld){let ex=Z;
  for(const c of calls(n)){const f=r.fns.get(c.f);if(!f)continue;
   if(f===g){g.sc.push({a:c.a,ld});continue}
   const k=fc(f,st);ex=mx(ex,k);note(n.line,`Aufruf von ${c.f} → Kosten ${fmt(k)} werden berücksichtigt.`)}
  switch(n.k){
   case'for':case'forin':{const it=sz(n.k==='for'?(n.d>0?n.b:n.a):n.e),m={e:0,p:it,l:0};
    note(n.line,`${n.k==='for'?'for-Schleife':'for-each-Schleife'}: ${it===0?'konstante Anzahl Durchläufe':it===.5?'≈ √n Durchläufe':'≈ n Durchläufe'}; innere Kosten werden multipliziert.`);
    return ml(m,mx(blk(n.body,g,st,ld+1),ex))}
   case'while':case'repeat':{const k=wh(n);bump(1);
    note(n.line,k==='log'?'while-Schleife: Suchraum/Laufvariable wird je Durchlauf geteilt bzw. multipliziert → ≈ log n Durchläufe (Schätzung).':k==='lin'?'while-Schleife: Laufvariable wird additiv verändert → höchstens ≈ n Durchläufe (obere Schranke, Schätzung).':'while-Schleife: Abbruch nicht eindeutig erkennbar → linear angenommen (Schätzung).');
    return ml(k==='log'?{e:0,p:0,l:1}:{e:0,p:1,l:0},mx(blk(n.body,g,st,ld+1),ex))}
   case'if':{let c=blk(n.body,g,st,ld);if(n.ei)c=mx(c,one(n.ei,g,st,ld));if(n.eb)c=mx(c,blk(n.eb,g,st,ld));return mx(c,ex)}
   case'sort':return mx({e:0,p:1,l:1},ex);
   default:return ex}}
 function fc(g,st){if(memo.has(g))return memo.get(g);if(st.includes(g)){bump(2);return Z}
  g.sc=[];const W=blk(g.body,g,[...st,g],0);let c=W;
  if(g.sc.length){const k=g.sc.length;bump(1);const arg=f=>g.sc.some(s=>s.a.some(y=>has(y,f))),dv=x=>x.k==='bin'&&x.o==='/'&&x.r.k==='num'&&x.r.v>1;
   let halve=arg(dv),dbl=false,wr=false;
   walk(g.body,a=>{if(a.k==='asg'){if(has(a.e,dv))halve=true;if(has(a.e,x=>x.k==='bin'&&x.o==='*'&&((x.l.k==='num'&&x.l.v===2)||(x.r.k==='num'&&x.r.v===2))))dbl=true;if(a.t.k==='idx'&&a.t.b.k==='id'&&g.params.includes(a.t.b.v))wr=true}});
   const dec=arg(x=>x.k==='bin'&&x.o==='-'),inc=arg(x=>x.k==='bin'&&x.o==='+'&&x.r.k==='num'),lp=g.sc.some(s=>s.ld>0),T=`Rekursion in ${g.name}`,f0=g.body[0];
   const memoz=f0&&f0.k==='if'&&f0.body.some(s=>s.k==='ret'&&s.e&&s.e.k==='idx')&&wr;
   g.rd=(halve||(k===1&&dbl)||arg(x=>x.k==='fld'))?'log':'lin';
   if(memoz){c=ml(W,{e:0,p:1,l:0});note(g.line,`${T}: Memoisation erkannt – jedes Teilproblem wird nur einmal berechnet (Tabelle), also ≈ n Aufrufe × Arbeit pro Aufruf ${fmt(W)} = ${fmt(c)}.`)}
   else if(halve){const lg=Math.log2(k);c=W.p<lg?{e:0,p:lg,l:0}:W.p===lg?{...W,l:W.l+1}:W;note(g.line,`${T}: ${k} Selbstaufruf(e) mit halbierter Problemgröße, Arbeit pro Ebene ${fmt(W)} → Master-Theorem (vereinfacht): ${fmt(c)}.`)}
   else if(k===1&&dbl){c=ml(W,{e:0,p:0,l:1});note(g.line,`${T}: der Index verdoppelt sich je Ebene (2·i+1) → höchstens log n Ebenen (Höhe des Heaps).`)}
   else if(arg(x=>x.k==='fld')){c=ml(W,{e:0,p:0,l:1});note(g.line,`${T}: Abstieg im Baum (x.left / x.right) – Kosten ∝ Höhe h des Baums; bei einem balancierten Baum ist h ≈ log n.`)}
   else if(k===2&&dec&&inc){c=ml(W,{e:0,p:1,l:0});note(g.line,`${T}: Aufteilung in zwei Teilprobleme, die zusammen n−1 Elemente umfassen → Worst-Case: Arbeit pro Ebene × n = ${fmt(c)} (im Mittel meist günstiger, z. B. O(n log n) bei Quicksort).`)}
   else if((k===1||k===2)&&!dec&&g.sc.some(s=>s.a.some(y=>{const ip=z=>{if(!z||z.k!=='idx')return false;while(z.b&&z.b.k==='idx')z=z.b;return !!(z.b&&z.b.k==='id'&&g.params.includes(z.b.v))};return ip(y)||(y.k==='bin'&&(y.o==='+'||y.o==='-')&&y.r.k==='num'&&ip(y.l))}))){c=ml(W,{e:0,p:1,l:0});note(g.line,`${T}: der nächste Aufruf folgt einem aus einer Tabelle gelesenen Wert (Vorgänger bzw. Schnittstelle s[i][j]) – jeder Aufruf behandelt ein neues Element des Ergebnisses → höchstens ≈ n Aufrufe × Arbeit pro Aufruf ${fmt(W)} = ${fmt(c)}.`)}
   else if(inc&&lp){c={e:2,p:0,l:0};note(g.line,`${T}: rekursiver Aufruf innerhalb einer Schleife über ≈ n Elemente → fakultätsartiges Wachstum O(n!).`)}
   else if(dec&&lp){c={e:1,p:0,l:0};note(g.line,`${T}: rekursiver Aufruf in einer Schleife mit verkleinerter Größe (n − i) → jedes Teilproblem wird mehrfach neu berechnet: exponentiell.`)}
   else if(dec||inc){c=k===1?ml(W,{e:0,p:1,l:0}):{e:1,p:0,l:0};note(g.line,`${T}: ${k} Selbstaufruf(e), Problemgröße schrumpft um eine Konstante → ${k===1?'n Ebenen × Arbeit pro Ebene':'exponentielles Wachstum'}.`)}
   else{bump(2);note(g.line,`${T}: Muster nicht erkannt – Laufzeit nicht sicher bestimmbar.`)}}
  memo.set(g,c);return c}
 const c=fc(r.entry,[]);notes.sort((a,b)=>a.line-b.line);return{c,conf:cf,notes}}
