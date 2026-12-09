/* ===== PseudoRithm · Lernkarten: Bereich „Weitere Themen“ (Theorie einfach erklärt) =====
   Themenkarten sind KEINE Algorithmus-Karten (keine Animation, kein Pseudocode-Lauf) und stehen deshalb in einem
   eigenen Register (ALK.topics) – ALK.defs bleibt unverändert bei den Algorithmen. Jede Themenkarte besteht aus
   einfachen Erklärungsabschnitten mit Beispielen und unten dem Abschnitt „Typische Aufgaben“ (gleiche Bausteine
   wie bei den Algorithmen, siehe js/learning/tasks/engine.js).
   Aufbau: {id, ico, title, sub, secs:[{h:'Überschrift', html:'…'}]} */
(function(){'use strict';
const ALK=window.ALK,X=ALK.X,$=s=>document.querySelector(s);
const TP=ALK.topics={list:[],byId:{}};
const CAT={name:'Weitere Themen',ico:'📚',desc:'Theorie ganz einfach erklärt – Beweise, Komplexität, Kosten berechnen, Begriffe und Strategien – mit Beispielen und typischen Aufgaben'};
ALK.TOPIC_CAT=CAT;

/**
 * Registriert eine Themenkarte (gleiche id ersetzt die alte).
 * @param {object} t Themenkarte
 * @returns {void}
 */
ALK.addTopic=function(t){if(TP.byId[t.id])TP.list[TP.list.indexOf(TP.byId[t.id])]=t;else TP.list.push(t);TP.byId[t.id]=t};

/**
 * HTML der Kategorie „Weitere Themen“ für die Übersicht (ganz unten, nach allen Algorithmen).
 * @param {string} q Suchtext (klein geschrieben)
 * @returns {string} HTML (leer, wenn nichts passt)
 */
ALK.topicsOverview=function(q){const it=TP.list.filter(t=>!q||(t.title+' '+t.sub+' '+CAT.name).toLowerCase().includes(q));if(!it.length)return '';
 return `<div class="lk-cat lk-tpcat"><h3>${CAT.ico} ${CAT.name}</h3><p>${CAT.desc}</p><div class="lk-ov">${it.map(t=>{const n=ALK.tasksFor?ALK.tasksFor(t.id).length:0;return `<button class="lk-oc" data-topic="${t.id}"><b>${t.ico||''} ${X(t.title)}</b><span>${X(t.sub||'')}</span><em>${n?n+' Aufgaben':''}</em></button>`}).join('')}</div></div>`};

/**
 * Zeigt eine Themenkarte im Lernkarten-Fenster (Kopfzeile mit Auswahl, Herunterladen, Blättern).
 * @param {string} id Themen-ID
 * @returns {void}
 */
ALK.showTopic=function(id){const t=TP.byId[id];if(!t)return;ALK.ensureDom();$('#lk').classList.add('open');$('#lk').classList.remove('lk-cmp');if(ALK.stopAll)ALK.stopAll();
 const i=TP.list.indexOf(t),prev=TP.list[i-1],next=TP.list[i+1];
 $('#lkH').innerHTML=`<button id="lkBack">← Übersicht</button><h2><select id="lkTSel" class="lk-tsel" aria-label="Geöffnetes Thema – hier klicken, um das Thema zu wechseln">${TP.list.map(x=>`<option value="${x.id}"${x.id===id?' selected':''}>${X((x.ico?x.ico+' ':'')+x.title)}</option>`).join('')}</select></h2><span class="lk-chip">${CAT.name}</span>
 <button class="lk-dl" id="lkTDl" title="Dieses Thema mit allen Aufgaben und Lösungen als PDF herunterladen">⬇ Herunterladen</button>
 <button id="lkPrev" ${prev?'':'disabled'} title="${prev?X(prev.title):''}">‹</button><button id="lkNext" ${next?'':'disabled'} title="${next?X(next.title):''}">›</button><button id="lkX" aria-label="Schließen">✕</button>`;
 $('#lkBack').onclick=()=>ALK.showOverview();$('#lkX').onclick=ALK.close;$('#lkTSel').onchange=e=>ALK.showTopic(e.target.value);
 if(prev)$('#lkPrev').onclick=()=>ALK.showTopic(prev.id);if(next)$('#lkNext').onclick=()=>ALK.showTopic(next.id);
 $('#lkTDl').onclick=()=>{const b=$('#lkTDl'),lab=b.textContent;b.disabled=true;b.textContent='PDF wird erstellt …';Promise.resolve().then(()=>ALK.topicPdf(id)).catch(e=>{console.error(e);alert('Das PDF konnte nicht erstellt werden: '+e.message)}).finally(()=>{b.disabled=false;b.textContent=lab})};
 const n=t.secs.length,hasT=ALK.tasksFor&&ALK.tasksFor(id).length;
 const nav=$('#lkNav');nav.hidden=false;nav.innerHTML=t.secs.map((s,k)=>`<button data-j="T${k+1}">${k+1} · ${X(s.h)}</button>`).join('')+(hasT?`<button data-j="T${n+1}">${n+1} · Typische Aufgaben</button>`:'');
 const B=$('#lkB');B.className='lk-body ov';
 B.innerHTML=`<div class="lk-topic"><p class="lk-note" style="margin-top:0">${X(t.sub||'')}</p>${t.secs.map((s,k)=>`<section class="lk-sec" data-sec="T${k+1}"><h3><span class="lk-no">${k+1}</span>${X(s.h)}</h3><div class="lk-eli">${s.html}</div></section>`).join('')}
 ${ALK.tasksSection?ALK.tasksSection(id,{no:n+1,attrs:`data-sec="T${n+1}"`,open:true,title:t.title}):''}</div>`;
 if(ALK.bindTasks)ALK.bindTasks(B.querySelector('.lk-topic'));
 nav.onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;const s=B.querySelector(`[data-sec="${b.dataset.j}"]`);if(s){if(s.tagName==='DETAILS')s.open=true;B.scrollTo({top:s.offsetTop-8})}};
 B.scrollTop=0};

/**
 * Erzeugt das PDF einer Themenkarte: Erklärung mit Beispielen, danach alle Aufgaben und hinten die Lösungen.
 * @param {string} id Themen-ID
 * @returns {{pages:number,name:string,blob:Blob}} Ergebnis
 */
ALK.topicPdf=function(id){const t=TP.byId[id],KP=window.PDF_ENGINE,T=ALK.pdfText;if(!KP||!T||!ALK.pdfHtmlItems)throw new Error('PDF-Engine fehlt');
 const L=ALK.tasksFor(id),F=[{t:'title',x:T.san(t.title),col:'#1a64c8',sz:18,sub:T.san(CAT.name+' · '+(t.sub||'')),ssz:9.5}];
 t.secs.forEach((s,k)=>{F.push({t:'sec',x:T.san(`${k+1}  ${s.h}`),sz:11.5,h:20,top:8,aft:4});F.push(...ALK.pdfHtmlItems(s.html.replace(/<h5>/g,'<b>').replace(/<\/h5>/g,':</b> ')))});
 if(L.length){F.push({t:'pb'});F.push({t:'sec',x:T.san(`${t.secs.length+1}  Typische Aufgaben (${L.length})`),sz:12.5,h:22,top:0,aft:4});F.push(...ALK.tasksPdfItems(L))}
 const out=KP.build(F,{},{header:'PseudoRithm · Weitere Themen',headerR:T.san(t.title).slice(0,60),footer:'PseudoRithm – Theorie einfach erklärt',title:T.san(t.title)});
 const name=('Thema '+t.title).replace(/[^\p{L}\p{N} ._-]/gu,'').replace(/\s+/g,' ').trim().slice(0,80)+'.pdf';ALK.savePdf(out.blob,name);
 return ALK.lastTopicPdf={pages:out.pages,name,blob:out.blob}};

/* Kleine Ergänzungen der Gestaltung für Themenkarten */
const CSS=`.lk-tpcat{border-top:2px solid var(--ac);padding-top:12px;margin-top:6px}
.lk-topic .lk-sec{max-width:1060px;margin-left:auto;margin-right:auto}.lk-topic>.lk-note{max-width:1060px;margin:0 auto 10px}
.lk-tpq{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:8px 0}.lk-tpq>div{background:var(--p);border:1px solid var(--bd);border-radius:10px;padding:8px 12px}.lk-tpq h5{margin:0 0 4px;color:var(--ac);font-size:13.5px}
.lk-tpex{background:var(--p);border:1px dashed var(--ac);border-radius:10px;padding:8px 12px;margin:8px 0}.lk-tpex>b:first-child{color:var(--ac)}
.lk-eli .lk-tkcode{white-space:pre}`;
/**
 * Bindet die Gestaltung der Themenkarten einmalig ein.
 * @returns {void}
 */
function css(){if(document.getElementById('lkTpCss'))return;const s=document.createElement('style');s.id='lkTpCss';s.textContent=CSS;document.head.appendChild(s)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',css);else css();
})();
