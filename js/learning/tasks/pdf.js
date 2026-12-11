/* ===== PseudoRithm · Lernkarten: „Typische Aufgaben“ als PDF =====
   Liefert nur Daten (Blöcke) an den gemeinsamen PDF-Motor (window.PDF_ENGINE): erst alle Aufgaben zum Bearbeiten,
   dann – nach einem Seitenumbruch – alle Lösungen mit Erklärungen. Hochformat, hell (gut druckbar). */
(function(){'use strict';
const ALK=window.ALK;
const SUPS={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','n':'ⁿ','-':'⁻','i':'ⁱ','h':'ʰ','+':'⁺','c':'ᶜ','a':'ᵃ','b':'ᵇ','k':'ᵏ'};
const LET='abcdefghijklmnopqrstuvwxyz';
/**
 * Ersetzt Hoch- und Tiefstellungen durch Zeichen, die der PDF-Motor kennt (n², 2ⁿ) oder durch „^(…)“.
 * @param {string} html HTML-Text
 * @returns {string} HTML ohne sup/sub
 */
function scripts(html){return String(html==null?'':html).replace(/<sup>(.*?)<\/sup>/gi,(_,x)=>{const t=x.replace(/<[^>]+>/g,'');return [...t].every(c=>SUPS[c])?[...t].map(c=>SUPS[c]).join(''):'^('+t+')'})
 .replace(/<sub>(.*?)<\/sub>/gi,(_,x)=>{const t=x.replace(/<[^>]+>/g,'');return /^[0-3]$/.test(t)?'₀₁₂₃'[+t]:t})}
/**
 * Zerlegt HTML in PDF-Blöcke: Codeblöcke (pre) werden zu Code, Tabellen zu Tabellen, der Rest zu Absätzen.
 * @param {string} html HTML-Text
 * @param {object} [o] Optionen für Absätze ({sz, col})
 * @returns {object[]} Blöcke für den PDF-Motor
 */
function htmlItems(html,o){o=o||{};const T=ALK.pdfText,out=[];if(!html)return out;html=scripts(String(html).replace(/<svg[\s\S]*?<\/svg>/gi,'')); /* Baumbilder (SVG) gibt es nur am Bildschirm; der Text beschreibt den Baum ebenfalls */
 const re=/<pre[^>]*>([\s\S]*?)<\/pre>|<table[^>]*>([\s\S]*?)<\/table>/gi;let last=0,m;
 const para=s=>T.blocks(s).forEach(b=>out.push({t:'p',x:b,o:Object.assign({sz:9.5,aft:3},o)}));
 while((m=re.exec(html))){para(html.slice(last,m.index));last=re.lastIndex;
  if(m[1]!==undefined){const d=document.createElement('div');d.innerHTML=m[1];out.push({t:'code',x:T.san(d.textContent),sz:8.4})}
  else{const d=document.createElement('table');d.innerHTML=m[2];const rows=[...d.querySelectorAll('tr')].map(r=>[...r.children].map(c=>T.mk(c.innerHTML)));
   if(rows.length){const hasHead=d.querySelector('tr')&&[...d.querySelector('tr').children].every(c=>c.tagName==='TH');out.push({t:'tbl',head:hasHead?rows[0]:null,rows:hasHead?rows.slice(1):rows,sz:8.5,vpad:4})}}}
 para(html.slice(last));return out}
/**
 * Blöcke für das Aufgabenblatt (ohne Lösungen).
 * @param {object} t Aufgabe
 * @param {number} n Nummer
 * @returns {object[]} Blöcke
 */
function taskItems(t,n){const T=ALK.pdfText,F=[];
 F.push({t:'sec',x:T.san(`Aufgabe ${n}: ${T.mk(t.title)}`),sz:11,h:19,top:10,aft:3});
 if(t.src)F.push({t:'p',x:T.san(t.src),o:{sz:8,col:'#586075',aft:3}});
 F.push(...htmlItems(t.text));
 t.parts.forEach((P,i)=>{const pre=t.parts.length>1?`**${LET[i]})** `:'';const q=htmlItems(P.q);
  if(q.length&&q[0].t==='p')q[0]=Object.assign({},q[0],{x:pre+q[0].x});else if(pre)q.unshift({t:'p',x:pre,o:{sz:9.5,aft:2}});F.push(...q);
  if(P.t==='mc'||P.t==='multi'){P.o.forEach((o,k)=>F.push({t:'li',x:T.mk(scripts(o)),n:String.fromCharCode(65+k)+')',sz:9.3,ind:6,aft:1}));F.push({t:'p',x:P.t==='mc'?'Genau eine Antwort ist richtig.':'Mehrere Antworten können richtig sein.',o:{sz:7.8,col:'#586075',aft:3}})}
  else if(P.t==='tf')F.push({t:'tbl',head:['Aussage','wahr / falsch'],rows:P.s.map(s=>[T.mk(scripts(s[0])),'']),w:[400,90],sz:8.6,vpad:6});
  else if(P.t==='match'){F.push({t:'tbl',head:['','Ihre Zuordnung'],rows:P.s.map(s=>[T.mk(scripts(s[0])),'']),w:[330,160],sz:8.6,vpad:6});F.push({t:'p',x:'Zur Auswahl: '+P.o.map(o=>T.san(o)).join('  ·  '),o:{sz:8.3,col:'#586075',aft:4}})}
  else if(P.t==='fill')F.push({t:'tbl',head:null,rows:P.f.map(f=>[T.mk(scripts(f[0])),'']),w:[290,200],sz:8.8,vpad:8});
  else if(P.t==='grid')F.push({t:'tbl',head:P.head?(P.side?['']:[]).concat(P.head.map(h=>T.mk(scripts(h)))):null,rows:P.rows.map((r,ri)=>(P.side?[T.mk(scripts(P.side[ri]))]:[]).concat(r.map(x=>x&&typeof x==='object'?'':T.mk(scripts(String(x==null?'':x)))))),sz:8.6,vpad:7,center:true});
  else if(P.t==='text')F.push({t:'space',h:(P.rows||3)*22+10,style:'lines',min:50});
  F.push({t:'gap',h:3})});
 return F}
/**
 * Lösungstext eines Teils für das PDF (ohne Tabellen, die kommen gesondert).
 * @param {object} P Teil
 * @returns {string} HTML
 */
function solText(P){if(P.sol)return P.sol;const X=ALK.X;
 if(P.t==='mc')return String.fromCharCode(65+P.a)+') '+P.o[P.a];if(P.t==='multi')return P.a.map(i=>String.fromCharCode(65+i)+') '+P.o[i]).join('<br>');
 if(P.t==='tf')return P.s.map(s=>`${s[0]} → <b>${s[1]?'wahr':'falsch'}</b>`).join('<br>');
 if(P.t==='match')return P.s.map(s=>`${s[0]} → <b>${X(s[1])}</b>`).join('<br>');
 if(P.t==='fill')return P.f.map(f=>`${f[0]} <b>${X(f[1])}</b>`).join('<br>');
 if(P.t==='grid')return 'ausgefüllte Tabelle:';return ''}
/**
 * Blöcke für den Lösungsteil einer Aufgabe.
 * @param {object} t Aufgabe
 * @param {number} n Nummer
 * @returns {object[]} Blöcke
 */
function solItems(t,n){const T=ALK.pdfText,F=[];F.push({t:'h3',x:T.san(`Aufgabe ${n}: ${T.mk(t.title)}`),col:'#1a64c8',sz:10.5,top:8});
 t.parts.forEach((P,i)=>{const pre=t.parts.length>1?`${LET[i]}) `:'';
  const s=htmlItems(solText(P),{col:'#12803a'});if(s.length&&s[0].t==='p')s[0]=Object.assign({},s[0],{x:`**${pre}Lösung:** `+s[0].x});else s.unshift({t:'p',x:`**${pre}Lösung:**`,o:{sz:9.5,aft:2,col:'#12803a'}});F.push(...s);
  if(P.t==='grid'&&!P.sol)F.push({t:'tbl',head:P.head?(P.side?['']:[]).concat(P.head.map(h=>T.mk(scripts(h)))):null,rows:P.rows.map((r,ri)=>(P.side?[T.mk(scripts(P.side[ri]))]:[]).concat(r.map(x=>x&&typeof x==='object'?T.san(String(x.a)):T.mk(scripts(String(x==null?'':x)))))),sz:8.6,vpad:4,center:true});
  if(P.why){const w=htmlItems(P.why,{col:'#111827'});if(w.length&&w[0].t==='p')w[0]=Object.assign({},w[0],{x:'**Erklärung:** '+w[0].x});F.push(...w)}
  F.push({t:'gap',h:2})});
 return F}
/**
 * Blöcke für ein komplettes Aufgaben-PDF (Aufgaben, Seitenumbruch, Lösungen).
 * @param {object[]} L Aufgaben
 * @returns {object[]} Blöcke
 */
ALK.tasksPdfItems=function(L){const F=[];L.forEach((t,i)=>F.push(...taskItems(t,i+1)));F.push({t:'pb'});
 F.push({t:'sec',x:'Lösungen und Erklärungen',sz:12.5,h:22,top:0,aft:6,col:'#12803a'});
 L.forEach((t,i)=>F.push(...solItems(t,i+1)));return F};
ALK.pdfHtmlItems=htmlItems;
/**
 * Lädt eine Datei im Browser herunter.
 * @param {Blob} blob Inhalt
 * @param {string} name Dateiname
 * @returns {void}
 */
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}
ALK.savePdf=save;
/**
 * Erzeugt das PDF mit allen Aufgaben einer Karte und lädt es herunter.
 * @param {string} id Karten-ID
 * @param {string} title Kartentitel
 * @returns {{pages:number,name:string,blob:Blob}} Ergebnis (auch für Tests)
 */
ALK.tasksPdf=function(id,title){const KP=window.PDF_ENGINE,T=ALK.pdfText;if(!KP||!T)throw new Error('PDF-Engine fehlt');
 const L=ALK.tasksFor(id);const head=[{t:'title',x:T.san('Typische Aufgaben: '+title),col:'#1a64c8',sz:17,sub:T.san(`${L.length} Aufgaben aus Übungszetteln und Moodle-Testaten (A205), zum Bearbeiten umgebaut. Die Lösungen mit Erklärungen stehen hinten.`),ssz:9}];
 const out=KP.build(head.concat(ALK.tasksPdfItems(L)),{},{header:'PseudoRithm · Typische Aufgaben',headerR:T.san(title).slice(0,60),footer:'PseudoRithm – Aufgaben mit Lösungen',title:T.san('Typische Aufgaben: '+title)});
 const name=('Aufgaben '+title).replace(/[^\p{L}\p{N} ._-]/gu,'').replace(/\s+/g,' ').trim().slice(0,80)+'.pdf';save(out.blob,name);
 return ALK.lastTasksPdf={pages:out.pages,name,blob:out.blob}};
})();
