"use strict";
/**
 * Lexer
 *
 * Z
 * e
 * r
 * l
 * e
 * g
 * t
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
 * -
 * T
 * e
 * x
 * t
 *  
 * i
 * n
 *  
 * T
 * o
 * k
 * e
 * n
 * s
 *  
 * (
 * S
 * c
 * h
 * l
 * ü
 * s
 * s
 * e
 * l
 * w
 * ö
 * r
 * t
 * e
 * r
 * ,
 *  
 * Z
 * a
 * h
 * l
 * e
 * n
 * ,
 *  
 * Z
 * e
 * i
 * c
 * h
 * e
 * n
 * k
 * e
 * t
 * t
 * e
 * n
 * ,
 *  
 * O
 * p
 * e
 * r
 * a
 * t
 * o
 * r
 * e
 * n
 * ,
 *  
 * E
 * i
 * n
 * r
 * ü
 * c
 * k
 * u
 * n
 * g
 * )
 * .
 */
/* ===== Lexer ===== */
const KW=new Set(['for','to','downto','in','while','if','else','return','and','or','not','mod','print','ausgabe','algorithmus','true','false','wahr','falsch','let','be','new','exchange','with','error','nil','repeat','until','elseif','sort','inf']);
const CMP=['===','!==','<','<=','>','>='];
const BI=['sqrt','floor','ceil','abs','min','max','length','array','round','log2','insertat','removeat'];
/**
 * Macht aus einem Pseudocode-Funktionsnamen (z. B. MERGE-SORT) einen gültigen JavaScript-Bezeichner (f_MERGE$SORT).
 * @param {string} n Funktionsname
 * @returns {string}
 */
const fid=n=>'f_'+n.replace(/-/g,'$');
/**
 * Zerlegt Pseudocode in Tokens mit Zeile, Spalte, Typ (kw, id, num, str, op, cm, bad) und Einrückung.
 * @param {string} s Quelltext
 * @returns {Array<{y:string,v:*,s:number,e:number}>} Tokenliste
 */
function lex(s){const t=[],W=/[\wÄÖÜäöüß]/;let i=0;
 while(i<s.length){const c=s[i];
  if(c===' '||c==='\t'){i++;continue}
  if(c==='/'&&s[i+1]==='/'){t.push({y:'cm',v:s.slice(i),s:i,e:s.length});break}
  if(c==='"'){let j=i+1;while(j<s.length&&s[j]!=='"')j++;t.push({y:j<s.length?'str':'bad',v:s.slice(i+1,j),s:i,e:Math.min(j+1,s.length)});i=j+1;continue}
  if(/\d/.test(c)){const m=/^\d+(\.\d+)?/.exec(s.slice(i))[0];t.push({y:'num',v:+m,s:i,e:i+m.length});i+=m.length;continue}
  if(/[A-Za-zÄÖÜäöüß_]/.test(c)){let j=i;const rd=()=>{while(j<s.length&&W.test(s[j]))j++};rd();
   /* Bezeichner in GROSSBUCHSTABEN dürfen Bindestriche enthalten: MERGE-SORT */
   while(/^[A-ZÄÖÜ][A-ZÄÖÜ0-9_-]+$/.test(s.slice(i,j))&&s[j]==='-'&&(/[A-ZÄÖÜ]/.test(s[j+1]||'')||(/\d/.test(s[j+1]||'')&&j-i>=3))){j++;rd()}
   const w=s.slice(i,j),l=w.toLowerCase();t.push(KW.has(l)?{y:'kw',v:l,s:i,e:j}:{y:'id',v:w,s:i,e:j});i=j;continue}
  const two=s.substr(i,2),m2={'<=':'<=','>=':'>=','!=':'!=','==':'=','<>':'!=',':=':'←'};
  if(m2[two]){t.push({y:'op',v:m2[two],s:i,e:i+2});i+=2;continue}
  const m1={'≤':'<=','≥':'>=','≠':'!=','←':'←'};
  if(m1[c]||'+-*/=<>()[],:.'.includes(c)){t.push({y:'op',v:m1[c]||c,s:i,e:i+1});i++;continue}
  if(c==='∞'){t.push({y:'kw',v:'inf',s:i,e:i+1});i++;continue}
  t.push({y:'bad',v:c,s:i,e:i+1});i++}
 return t}
