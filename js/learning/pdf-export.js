/* ===== PseudoRithm · Lernkarten: PDF-Export (Hell/Dunkel, kompakte Animationsschritte als Bilder) ===== */
/* Der PDF-Motor (js/export/pdf-engine.js) wird von Klausur-Generator und Lernkarten gemeinsam genutzt. */
window.ALK_KP=window.PDF_ENGINE;
(function(){'use strict';
const ALK=window.ALK,KP=window.ALK_KP,X=ALK.X;
/* ---------- Farben des aktuellen App-Designs (Hell/Dunkel) ---------- */
function theme(){const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue(n).trim()||'#000';
 const dark=document.documentElement.getAttribute('data-theme')!=='light';
 return{dark,pagebg:dark?v('--bg'):'#ffffff',bg:v('--bg'),tx:v('--tx'),mu:v('--mu'),bd:v('--bd'),cb:v('--cb'),th:v('--th'),ac:v('--ac'),ok:v('--ok'),er:v('--er'),wa:v('--wa'),g1:v('--g1'),r1:v('--r1'),ib:v('--ib'),ibt:v('--ibt'),y1:v('--y1'),p:v('--p')}}
function colorMap(T){const m={'#111827':T.tx,'#f5f6fa':T.cb,'#eef0f6':T.cb,'#fff4f5':T.cb,'#f2fbf5':T.cb,'#d5d9e4':T.bd,'#c9cedb':T.bd,'#8f96a8':T.bd,'#e6e9f1':T.bd,'#e8ebf3':T.th,'#586075':T.mu,'#5b6275':T.mu,'#444':T.mu,'#c8102e':T.er,'#12803a':T.ok,'#1a64c8':T.ac,'#000':T.tx};
 return h=>m[String(h).toLowerCase()]||null}
/* ---------- HTML → PDF-Markup ---------- */
const ALLOW='ΘΩΣΔθαβγλμπφε∑√∞≤≥≠≈→←↔⇒⇔∈∅⌊⌋⌈⌉∪∩⊂∀∃∧∨≡−∆⊆ω∘⋅€‚„…‘’“”•–—™ₙᵢⱼ≺⟨⟩✔✘₀₁₂₃▶²³¹⁰⁴⁵ⁿ⁻ⁱʰ⁺ᶜᵃᵇᵏ';
const ENT={'&lt;':'<','&gt;':'>','&amp;':'&','&nbsp;':' ','&quot;':'"','&#39;':"'"};
function san(s){let o='';for(const c of s){const k=c.charCodeAt(0);if(k<256||ALLOW.includes(c))o+=c;else if(c==='①')o+='(1) ';else if(c==='②')o+='(2) ';else if(c==='③')o+='(3) ';else if(c==='×'||c==='·')o+=c;else if(c==='✓')o+='ok';else if(c==='≪')o+='<<';else if(c==='ᵐ')o+='m'}return o}
function h2m(html){let s=String(html==null?'':html);
 s=s.replace(/<table/gi,'\n<table').replace(/<\/(td|th)>\s*(?=<t[hd])/gi,' | ').replace(/<br\s*\/?>/gi,'\n').replace(/<\/(p|div|li|ul|ol|tr|table|h\d)>/gi,'\n').replace(/<li[^>]*>/gi,'• ').replace(/<(b|strong)[^>]*>/gi,'**').replace(/<\/(b|strong)>/gi,'**').replace(/<code[^>]*>/gi,'`').replace(/<\/code>/gi,'`');
 s=s.replace(/<sub[^>]*>/gi,'').replace(/<\/sub>/gi,'').replace(/<[^>]+>/g,'');
 s=s.replace(/&[a-z#0-9]+;/gi,m=>ENT[m]!==undefined?ENT[m]:m);
 s=san(s).replace(/[ \t]+\n/g,'\n').replace(/\n{2,}/g,'\n').replace(/\*\*([ \t]*)\*\*/g,'$1').trim();
 return s}
function blocks(html){return h2m(html).split('\n').map(x=>x.trim()).filter(Boolean)}
const mk=s=>h2m(s).replace(/\n/g,' ');
/* Textumwandlung auch für andere Lernkarten-PDFs (Typische Aufgaben, Weitere Themen) */
ALK.pdfText={h2m,san,blocks,mk};
/* ---------- Ansicht → JPEG (Styles werden eingebettet, damit das Bild genau wie am Bildschirm aussieht) ---------- */
function inlineStyles(src,dst){const a=[src,...src.querySelectorAll('*')],b=[dst,...dst.querySelectorAll('*')];
 for(let i=0;i<a.length;i++){const cs=getComputedStyle(a[i]);let t='';for(let k=0;k<cs.length;k++){const n=cs[k];t+=n+':'+cs.getPropertyValue(n)+';'}b[i].setAttribute('style',t);if(b[i].tagName&&b[i].tagName.toLowerCase()==='input')b[i].setAttribute('value',a[i].value)}}
async function raster(html,T,W){const host=document.createElement('div');host.className='lk-pdfhost';
 host.style.cssText=`position:fixed;left:-20000px;top:0;width:${W}px;padding:8px 10px;background:${T.pagebg};color:${T.tx};font:14px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;box-sizing:border-box`;
 host.innerHTML=html;document.body.appendChild(host);
 try{const r=host.getBoundingClientRect(),w=Math.ceil(r.width),h=Math.ceil(r.height);const cl=host.cloneNode(true);inlineStyles(host,cl);cl.style.position='static';cl.style.left='0px';cl.style.top='0px';
  const xml=new XMLSerializer().serializeToString(cl);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><foreignObject x="0" y="0" width="${w}" height="${h}">${xml}</foreignObject></svg>`;
  const img=new Image();await new Promise((res,rej)=>{img.onload=res;img.onerror=()=>rej(new Error('Bild konnte nicht erzeugt werden'));img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
  const sc=3,cv=document.createElement('canvas');cv.width=w*sc;cv.height=h*sc;const cx=cv.getContext('2d');cx.fillStyle=T.pagebg;cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(img,0,0,cv.width,cv.height);
  return cv.toDataURL('image/jpeg',.92).split(',')[1]}finally{host.remove()}}
/* ---------- Inhalt einer Karte → Elemente der PDF-Engine (kompakt: A4 quer, drei Spalten, max. 2 Seiten) ----------
   k = Schriftgrößen-Faktor, detail = Einzelzeilen der Schritte mit ausgeben */
function cardItems(c,T,imgs,tag,k,detail,sf){sf=sf||1;const d=c.d,F=[],R=c.R,e=d.eli||{},sp=d.space||{},tm=d.time||{};
 const cat=ALK.CATS.find(x=>x.id===d.cat),bz=7.3*k,tall=!!(R&&R.st.v[0]&&R.st.v[0].k==='msort');
 const P=(x,o)=>F.push({t:'p',x,o:Object.assign({sz:bz,aft:2.5*k},o||{})}),
  SEC=(x,col)=>F.push({t:'sec',x:san(x),col:col||T.ac,bg:T.th,sz:8.6*k,h:13*k,top:4*k,aft:3*k,tx:8}),
  H3=x=>F.push({t:'h3',x:san(x),col:T.ac,sz:7.8*k,top:2*k}),
  LI=(x,o)=>F.push(Object.assign({t:'li',x,sz:bz,aft:1*k},o||{})),
  BOX=(x,col,bg)=>F.push({t:'box',x,col:col||T.ac,bg:bg||T.cb,sz:bz}),
  TB=(o)=>F.push(Object.assign({t:'tbl',sz:6.8*k,vpad:3.4,full:true},o));
 const inpTxt=d.in.map(f=>f.lab.replace(/\s*\(.*?\)\s*/,' ').trim()+': '+(c.texts[f.id]||'')).join('; ');
 const head=[{t:'title',x:san(d.title),col:T.ac,sz:16,ssz:7.6,saft:3,sub:san(`${cat.name} · ${d.sub||''}  |  Eingabe des Beispiels: `)+'`'+san(inpTxt)+'`'+(R?'  |  '+R.K.length+' kompakte Schritte (ein Schritt je Schleifendurchlauf bzw. Block)':'')}];
 const lead=(h,x)=>x&&blocks(x).forEach((b,i)=>P(i===0?'**'+h+'** '+b:b));
 SEC('1  Einfach erklärt');
 lead('Was macht der Algorithmus?',e.what);lead('Welches Problem löst er?',e.prob);lead('Die Grundidee.',e.idea);
 if((e.steps||[]).length){H3('Die Schritte');e.steps.forEach((x,i)=>LI(mk(x),{n:(i+1)+'.'}))}
 lead('Warum funktioniert das?',e.why);lead('Was passiert mit den Elementen?',e.elems);
 if((e.words||[]).length){H3('Fachwörter in einfachen Worten');e.words.forEach(w=>LI(mk(w)))}
 /* Zusatzabschnitte (d.more, z. B. Baum-Labor): im PDF nur ihre Textfassung m.pdf, das Interaktive bleibt am Bildschirm */
 (d.more||[]).forEach((m,j)=>{if(!m.pdf)return;SEC('1'+'abcdef'[j]+'  '+(m.nav||m.h));blocks(m.pdf).forEach(b=>P(b))});
 SEC('2  Darstellung und Beispiel Schritt für Schritt');
 if(!R)P('Für die aktuelle Eingabe gibt es keine Schritte: '+san(c.errs._||'Eingabe ungültig')+'.',{col:T.er});
 else{const N=R.K.length,cnt=s=>'⟦m:'+san(Object.keys(R.lab).map(q=>`${R.lab[q]}: ${s.c[q]||0}`).join(' · '))+'⟧';
  const mkS=(i,s,title,lines)=>F.push({t:'step',id:tag+'_'+i,title:san(title),lines:lines,col:T.ac,fw:(tall?.64:.56)*sf,maxh:(tall?175:128)*k*sf,sz:6.0*k*Math.max(sf,.85),aft:3*k});
  mkS(0,R.st,'Start',[mk(R.st.t)]);
  R.K.forEach((s,i)=>{const ti=`Schritt ${i+1}/${N}`+(s.title&&s.n>1?' – '+san(s.title.replace(/<[^>]+>/g,'')):'');
   const lines=s.n>1?(detail?s.micro.map((m,j)=>(j+1)+') '+mk(m)):[]):[mk(s.t)];if(detail||s.n===1)lines.push(cnt(s));mkS(i+1,s,ti,lines)});
  const last=R.S[R.S.length-1];
  H3('Auswertung am Ende des Beispiels');
  TB({head:['Zähler','Wert'],rows:Object.keys(R.lab).map(q=>[san(R.lab[q]),String(last?last.c[q]||0:0)]),w:[200,50]});
  if(R.final)P(mk(R.final))}
 SEC('3  Zeitkomplexität');
 TB({head:['Bester Fall','Durchschnitt','Schlechtester Fall'],rows:[[san(tm.best||''),san(tm.avg||''),san(tm.worst||'')]],al:['c','c','c']});
 blocks(tm.why).forEach(b=>P(b));
 SEC('4  Speicherkomplexität und In-Place');
 const ipTxt=sp.ip===true?'Ja – In-Place':sp.ip===false?'Nein – Nicht In-Place':'Bedingt – hängt vom Verfahren ab';
 TB({head:['Zusätzlicher Speicher','Gesamter Speicher','In-Place?'],rows:[[san(sp.big||''),san(sp.total||''),ipTxt]],al:['c','c','c']});
 blocks(sp.why).forEach(b=>P(b));
 BOX('**'+(sp.ip===true?'In-Place':sp.ip===false?'Nicht In-Place':'In-Place nur bedingt')+':** '+mk(sp.ipWhy||''),sp.ip===true?T.ok:sp.ip===false?T.er:T.wa,sp.ip===false?T.r1:sp.ip===true?T.g1:T.y1);
 P(mk(ALK.IP_DEF),{col:T.mu,sz:bz*.92});
 SEC('5  Vor- und Nachteile');
 H3('Vorteile');(d.pro||[]).forEach(x=>LI(mk(x)));H3('Nachteile');(d.con||[]).forEach(x=>LI(mk(x)));
 SEC('6  Schleifeninvariante');const v=d.inv;
 if(!v)P('Keine Angabe.');
 else if(v.none){BOX('**Hier gibt es keine klassische Schleifeninvariante.** '+mk(v.none),T.wa,T.y1);if(v.alt){H3('Was man stattdessen betrachtet');blocks(v.alt).forEach(b=>P(b))}}
 else{const q=v.simple||{};
  BOX('**Die Invariante'+(v.loop?' ('+san(v.loop)+')':'')+' – fachlich:** '+mk(v.formal));
  [['1) Initialisierung.',v.init],['2) Aufrechterhaltung.',v.keep],['3) Terminierung.',v.term]].forEach(([h,x])=>lead(h,x));
  H3('In einfachen Worten');
  [['Was ist eine Schleifeninvariante?',q.what||'Eine Aussage, die vor jedem Durchlauf der Schleife wahr ist – egal, wie oft die Schleife schon gelaufen ist.'],['Was bleibt immer wahr?',q.stay],['Vor dem ersten Durchlauf?',q.before],['Warum bleibt es richtig?',q.keep],['Was folgt am Ende?',q.end]].forEach(([h,x])=>{if(x)P('**'+h+'** '+mk(x))});
  if(q.ex)BOX('**Beispiel:** '+mk(q.ex),T.ok,T.g1)}
 SEC('7  Pseudocode und Variablen');
 const ex=typeof EX!=='undefined'&&EX[d.ex];if(ex)F.push({t:'code',x:san(ex.c),sz:6.1*k});
 if((d.vars||[]).length){H3('Was bedeuten die Namen?');TB({head:['Name','Bedeutung'],rows:d.vars.map(q=>[san(q[0]),mk(q[1])]),w:[55,195]})}
 if(d.ds){H3('Datenstruktur: '+d.ds.title);blocks(d.ds.intro).forEach(b=>P(b));TB({head:['Operation','Wirkung','Zeit'],rows:d.ds.ops.map(o=>[san(o[0]),mk(o[1]),san(o[2]||'')]),w:[55,150,45]})}
 return head.concat([{t:'flow',n:3,gap:12,items:F}])}
function fileName(cards){const t=cards.map(c=>c.d.title).join(' ');let n=(cards.length>1?'Lernkarten Vergleich ':'Lernkarte ')+t;n=n.replace(/[^\p{L}\p{N} ._-]/gu,'').replace(/\s+/g,' ').trim();return n.slice(0,90)+'.pdf'}
/* ---------- Hauptfunktion ---------- */
ALK.exportPdf=async function(cards){if(!KP)throw new Error('PDF-Engine fehlt');const T=theme(),all=[],imgs={},info=[];
 const cm=colorMap(T),base={land:true,mx:22,mt:46,mb:46,cm,bg:T.dark?T.pagebg:null};
 const items=cards.map(c=>{if(!c.R){const o=ALK.sim(c.d,{});if(!c.errs||!Object.keys(c.errs).length)c.R=o.R}return c});
 for(let ci=0;ci<items.length;ci++){const c=items[ci],tag='c'+ci;
  if(c.R){const list=[{v:c.R.st.v}].concat(c.R.K);
   for(let k=0;k<list.length;k++){try{imgs[tag+'_'+k]=await raster(ALK.renderViews(list[k].v),T,380)}catch(err){console.warn('Bild nicht möglich',err);break}}}
  /* größte Schrift wählen, bei der die Karte auf höchstens 2 Seiten passt (erst Zoom, dann weniger Zeilen) */
  const tries=[[1,1],[.92,1],[.84,1],[.77,1],[.7,1],[1,0],[.92,0],[.84,0],[.77,0],[.7,0],[.64,0],[.58,0],[.52,0],[.47,0],[.47,0,.8],[.47,0,.65],[.45,0,.55]];let pick=tries[tries.length-1];
  for(const t of tries){const n=KP.build(cardItems(c,T,imgs,tag,t[0],!!t[1],t[2]),imgs,Object.assign({measure:true},base)).pages;if(n<=2){pick=t;break}}
  info.push({k:pick[0],detail:pick[1]});
  if(ci>0)all.push({t:'pb'});
  all.push(...cardItems(c,T,imgs,tag,pick[0],!!pick[1],pick[2]))}
 const title=cards.length>1?'Lernkarten: '+cards.map(c=>c.d.title).join(' / '):'Lernkarte: '+cards[0].d.title;
 const out=KP.build(all,imgs,Object.assign({header:'PseudoRithm · '+(cards.length>1?'Algorithmen-Vergleich':'Algorithmus-Lernkarte'),headerR:san(cards.map(c=>c.d.title).join(' · ')).slice(0,60),footer:'PseudoRithm – '+(T.dark?'Dunkel':'Hell'),title:san(title)},base));
 const a=document.createElement('a');a.href=URL.createObjectURL(out.blob);a.download=fileName(cards);document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);
 ALK.lastPdf={pages:out.pages,blob:out.blob,name:a.download,images:Object.keys(imgs).length,fit:info};return ALK.lastPdf};
})();
