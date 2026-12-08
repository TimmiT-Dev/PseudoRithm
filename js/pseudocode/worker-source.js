"use strict";
/**
 * Web-Worker-Quelltext
 *
 * W
 * K
 * :
 *  
 * Q
 * u
 * e
 * l
 * l
 * t
 * e
 * x
 * t
 *  
 * d
 * e
 * s
 *  
 * W
 * e
 * b
 *  
 * W
 * o
 * r
 * k
 * e
 * r
 * s
 * ,
 *  
 * i
 * n
 *  
 * d
 * e
 * m
 *  
 * d
 * e
 * r
 *  
 * ü
 * b
 * e
 * r
 * s
 * e
 * t
 * z
 * t
 * e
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
 *  
 * s
 * i
 * c
 * h
 * e
 * r
 *  
 * (
 * m
 * i
 * t
 *  
 * Z
 * e
 * i
 * t
 * l
 * i
 * m
 * i
 * t
 * )
 *  
 * l
 * ä
 * u
 * f
 * t
 *  
 * u
 * n
 * d
 *  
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
 *  
 * a
 * u
 * f
 * z
 * e
 * i
 * c
 * h
 * n
 * e
 * t
 * .
 */
const WK=`var __L=0,__s=0,__n=0,__rd=[],__ev=[],__tc=0,__tr=new Map(),__trs=new Map(),__sn=[],__sw=0,__dp=0,__lt=new Map(),__lv=[],__li={},__cs=[];
function __sh(v){var s=__f(v);return s.length>40?s.slice(0,37)+'…':s}
function __cp(x){try{return typeof structuredClone==='function'?structuredClone(x):JSON.parse(JSON.stringify(x))}catch(e){return undefined}}
function __cl(nm,f,args,nms){var rec=__dp===0&&__sn.length<400&&__sw<3e6&&args.some(function(a){return a&&typeof a==='object'});var b=rec?__cp(args):0;__dp++;var r;if(__cs.length<4000)__cs.push({k:0,f:nm,a:args.map(function(x){return __sh(x)}).join(', ')});try{r=f.apply(null,args)}finally{__dp--}if(__cs.length<4000)__cs.push({k:1,f:nm,r:__sh(r)});if(rec&&b){var a2=__cp(args),r2=__cp([r]);if(a2&&r2){__sw+=JSON.stringify(a2).length+JSON.stringify(b).length;__sn.push({f:nm,b:b,a:a2,r:r2[0],n:nms})}}return r}
function __lw(a,i,v,nm){var m=__lt.get(a);if(!m){m={n:nm,r:-1};__lt.set(a,m);__li[nm+'|-1']=__cp(a)||[]}if(__lv.length<20000)__lv.push({n:m.n,r:m.r,i:i,v:v&&typeof v==='object'?__cp(v):v})}
function __t(){if(++__s>3e6)throw new Error('Zu viele Schleifendurchläufe – vermutlich eine Endlosschleife (Abbruchbedingung prüfen).')}
function __f(v){return v===null?'NIL':v===true?'TRUE':v===false?'FALSE':typeof v==='string'?v:Array.isArray(v)?'['+v.map(function(x){return typeof x==='string'?JSON.stringify(x):__f(x)}).join(', ')+']':typeof v==='object'?JSON.stringify(v):String(v)}
function __out(){if(++__n>2000)throw new Error('Mehr als 2000 Ausgabezeilen – Abbruch.');postMessage({t:'o',s:[].map.call(arguments,__f).join(' ')})}
function __mod(a,b){if(b===0)throw new Error('Modulo durch 0.');return((a%b)+b)%b}
function __div(a,b){if(b===0)throw new Error('Division durch 0.');return a/b}
function __co(a){if(!a||typeof a!=='object')throw new Error('Hier wird ein Array bzw. Record erwartet, gefunden: '+__f(a)+'.');return a}
function __id(a){return typeof a==='string'?__trs.get(a):(a&&typeof a==='object')?__tr.get(a):undefined}
function __em(e){if(__ev.length<20000)__ev.push(e);else __tc=1}
function __ce(x,y,o){var r=o==='==='?x===y:o==='!=='?x!==y:o==='<'?x<y:o==='<='?x<=y:o==='>'?x>y:x>=y;if(__rd.length)__em({t:'c',p:__rd,x:x,y:y,o:o,r:r});__rd=[];return r}
function __get(a,i){if(typeof a!=='string')__co(a);var bad=((Array.isArray(a)||typeof a==='string')&&typeof i==='number')?(!Number.isInteger(i)||i<0||i>=a.length):typeof a==='string';if(bad||a[i]===undefined)throw new Error('Index '+__f(i)+' liegt außerhalb des Arrays (Länge '+(a.length===undefined?'–':a.length)+') bzw. wurde nie gesetzt.');var id=__id(a);if(id!==undefined)__rd.push([id,i]);return a[i]}
function __gf(o,f){__co(o);if(o[f]===undefined)throw new Error('Attribut „'+f+'“ ist nicht gesetzt.');return o[f]}
function __sf(o,f,v){__co(o);o[f]=v}
function __set(a,i,v,nm){__co(a);if(typeof i==='number'&&(!Number.isInteger(i)||i<0))throw new Error('Ungültiger Index '+__f(i)+' (erlaubt: ganze Zahlen ab 0).');var id=__id(a);if(id!==undefined)__em({t:'w',a:id,i:i,v:v});else if(nm&&Array.isArray(a))__lw(a,i,v,nm);a[i]=v}
function __xchg(a,i,b,j){var x=__get(a,i),y=__get(b,j);__rd=[];a[i]=y;b[j]=x;var ia=__id(a),ib=__id(b);if(a===b&&ia!==undefined)__em({t:'x',a:ia,i:i,j:j});else{if(ia!==undefined)__em({t:'w',a:ia,i:i,v:y});if(ib!==undefined)__em({t:'w',a:ib,i:j,v:x})}}
function __err(v){throw new Error('error '+__f(v)+' ausgelöst')}
function __sub(a,i,nm){__co(a);if(a[i]===undefined){a[i]=[];if(nm&&Array.isArray(a)&&__id(a)===undefined){__lt.set(a[i],{n:nm,r:i});__li[nm+'|'+i]=[]}}return a[i]}
function __sort(a){__co(a);var o=a.slice();a.sort(function(x,y){return x-y});for(var i=0;i<a.length;i++)if(a[i]!==o[i]){var id=__id(a);if(id!==undefined)__em({t:'w',a:id,i:i,v:a[i]})}}
function __iter(a){if(!Array.isArray(a)&&typeof a!=='string')throw new Error('Hier wird ein Array erwartet, gefunden: '+__f(a)+'.');return a}
var __b={sqrt:Math.sqrt,floor:Math.floor,ceil:Math.ceil,abs:Math.abs,round:Math.round,min:Math.min,max:Math.max,log2:Math.log2,length:function(a){if(typeof a!=='string'&&!Array.isArray(a))throw new Error('length() erwartet ein Array oder einen Text.');return a.length},array:function(n){return Array.from({length:n},function(){return 0})},insertat:function(a,i,x){__co(a);a.splice(i,0,x)},removeat:function(a,i){__co(a);return a.splice(i,1)[0]}};
onmessage=function(e){var a=e.data.args;a.forEach(function(x,i){if(typeof x==='string'){if(!__trs.has(x))__trs.set(x,i)}else if(x&&typeof x==='object')__tr.set(x,i)});
try{(0,eval)(e.data.js);__cs.push({k:0,f:e.data.nm,a:a.map(function(x){return __sh(x)}).join(', ')});var r=self[e.data.entry].apply(null,a);__cs.push({k:1,f:e.data.nm,r:__sh(r)});postMessage({t:'d',r:r===undefined?undefined:__f(r),rv:r,s:__s,a:a.map(__f),ev:__ev,tc:__tc,sn:__sn,lv:__lv,li:__li,cs:__cs})}catch(x){postMessage({t:'e',l:__L,s:__s,ev:__ev,tc:__tc,sn:__sn,lv:__lv,li:__li,cs:__cs,m:/call stack/i.test(x.message)?'Rekursionstiefe überschritten – fehlt eine Abbruchbedingung?':x.message})}}`;
