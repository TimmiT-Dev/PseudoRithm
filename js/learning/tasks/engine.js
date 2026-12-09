/* ===== PseudoRithm · Lernkarten: „Typische Aufgaben“ (Register, Darstellung, Prüfen, Speichern) =====
   Aufgaben aus Übungszetteln und Moodle-Testaten werden hier EINMAL registriert (ALK.addTasks) und über das Feld
   „for“ beliebig vielen Lernkarten bzw. Themenkarten zugeordnet. Jede Karte zeigt ihre Aufgaben in einem
   aufklappbaren Abschnitt; jede Aufgabe ist einzeln aufklappbar, bearbeitbar und prüfbar.

   Aufbau einer Aufgabe:
   {id, src:'Übungszettel 1 · Aufgabe 13', title, for:['insertion'], text:'Aufgabenstellung (HTML)', parts:[Teil, …]}
   Teil (t = Art der Eingabe):
     mc    – eine Antwort:            o:[Optionen], a:Index
     multi – mehrere Antworten:       o:[Optionen], a:[Indizes]
     tf    – wahr/falsch je Aussage:  s:[[Aussage, true|false], …]
     match – Zuordnung per Auswahl:   s:[[Begriff, richtige Option], …], o:[Optionen]
     fill  – Eingabefelder:           f:[[Beschriftung, Erwartet, {tol, alt:[…]}], …]
     grid  – Tabelle zum Ausfüllen:   head:[…], side:[…], rows:[[fest | {a:Erwartet}], …]
     text  – freie Antwort (Begründung, Beweis): wird nicht automatisch geprüft, sondern mit der Musterlösung verglichen
   Jeder Teil hat q (Frage), sol (Lösung, optional – sonst automatisch aus a/f) und why (Erklärung). */
(function(){'use strict';
const ALK=window.ALK,X=ALK.X;
const TK=ALK.TK={list:[],byId:{}};
const STORE='pr-tasks-v1';

/**
 * Registriert Aufgaben. Eine Aufgabe mit schon vorhandener id ersetzt die alte (so können Inhaltsdateien nachbessern).
 * @param {object[]} arr Aufgaben im oben beschriebenen Format
 * @returns {void}
 */
ALK.addTasks=function(arr){arr.forEach(t=>{if(TK.byId[t.id])TK.list[TK.list.indexOf(TK.byId[t.id])]=t;else TK.list.push(t);TK.byId[t.id]=t})};

/**
 * Liefert alle Aufgaben, die einer Karte zugeordnet sind (erst Übungszettel, dann Testate, dann eigene Übungen).
 * @param {string} id Karten-ID (Algorithmus oder Thema)
 * @returns {object[]} Aufgaben (sortiert nach Quelle)
 */
ALK.tasksFor=id=>TK.list.filter(t=>(t.for||[]).includes(id)).map((t,i)=>[srcRank(t.src)*1000+i,t]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
/**
 * Sortierschlüssel einer Quelle: erst Übungszettel, dann Moodle-Testate (je nach Nummer), zuletzt eigene Übungen.
 * Innerhalb derselben Quelle bleibt die Reihenfolge der Registrierung erhalten.
 * @param {string} src Quellenangabe, z. B. „Übungszettel 3 · Aufgabe 2“
 * @returns {number} Rang
 */
function srcRank(src){src=String(src||'');const m=src.match(/(\d+)\D+(\d+)/)||src.match(/(\d+)/)||[0,0,0];const a=+m[1]||0,b=+m[2]||0;
 return (/^Übungszettel/.test(src)?0:/^Moodle/.test(src)?1000:2000)+a*40+Math.min(b,39)}

/* ---------- gespeicherte Eingaben (bleiben beim Neuladen erhalten) ---------- */
let saved={};try{saved=JSON.parse(localStorage.getItem(STORE)||'{}')||{}}catch(e){saved={}}
/**
 * Schreibt die Eingaben in den lokalen Speicher des Browsers; Fehler (z. B. privater Modus) werden ignoriert,
 * weil das Speichern nur eine Bequemlichkeit ist.
 * @returns {void}
 */
function persist(){try{localStorage.setItem(STORE,JSON.stringify(saved))}catch(e){}}
const key=(t,p,k)=>t+'|'+p+'|'+k;
const val=(t,p,k)=>saved[key(t,p,k)];

/* ---------- Vergleich von Eingabe und erwarteter Antwort ---------- */
/**
 * Bringt eine Antwort in eine vergleichbare Form: Klein-/Großschreibung, Leerzeichen, Klammern, Minuszeichen,
 * Dezimalkomma und typische Schreibvarianten (Θ/theta, ·/*) spielen keine Rolle.
 * @param {*} s Eingabe oder erwarteter Wert
 * @returns {string} normalisierte Zeichenkette
 */
function norm(s){return String(s==null?'':s).toLowerCase().replace(/theta/g,'θ').replace(/²/g,'^2').replace(/³/g,'^3').replace(/ⁿ/g,'^n').replace(/log_?2|log/g,'lg').replace(/[⟨⟩\[\]{}()|"„“]/g,'').replace(/[−–]/g,'-').replace(/[·*×]/g,'·').replace(/;/g,',').replace(/\s+/g,'')}
const SEQ=/^[\s\d,;|⟨⟩()\[\]{}a-zA-Z→-]+$/;
/**
 * Zerlegt eine Folge („⟨2, 7, 18⟩“, „Y R J H“, „b, c, d“) in ihre Bestandteile, damit Trennzeichen keine Rolle spielen.
 * @param {string} s Text
 * @returns {string[]} Bestandteile (klein geschrieben)
 */
function toks(s){return (String(s).toLowerCase().match(/-?\d+[a-z]?|[a-zäöüß]+/g)||[])}
/**
 * Liest eine Zahl, auch mit Dezimalkomma oder Tausenderpunkten-Leerzeichen („31 622“, „0,82“).
 * @param {string} s Eingabe
 * @returns {number} Zahl oder NaN
 */
function num(s){const t=String(s).trim().replace(/\s/g,'').replace(/(\d)\.(\d{3})(?!\d)/g,'$1$2');if(!/^[-−+]?\d*[.,]?\d+(e[-+]?\d+)?$/i.test(t))return NaN;return parseFloat(t.replace('−','-').replace(',','.'))}
/**
 * Prüft eine Eingabe gegen den erwarteten Wert (Zahl mit Toleranz, Text normalisiert, Alternativen erlaubt).
 * @param {string} inp Eingabe der Lernenden
 * @param {*} exp erwarteter Wert
 * @param {object} [o] Optionen {tol: absolute bzw. relative Toleranz, alt: weitere richtige Antworten}
 * @returns {boolean} richtig?
 */
function same(inp,exp,o){o=o||{};if(String(inp).trim()==='')return false;const all=[exp].concat(o.alt||[]);
 return all.some(e=>{if(typeof e==='number'){const v=num(inp);if(isNaN(v))return false;const tol=o.tol===undefined?1e-9:o.tol;return Math.abs(v-e)<=(o.rel?Math.abs(e)*tol:tol)+1e-9}
  if(typeof e==='string'&&SEQ.test(e)&&toks(e).length>1&&!o.exact){const A=toks(inp),B=toks(e);if(A.length===B.length&&A.every((x,i)=>x===B[i]))return true}
  return norm(inp)===norm(e)})}
ALK.taskSame=same;

/* ---------- Darstellung ---------- */
const LET='abcdefghijklmnopqrstuvwxyz';
let RID=0; /* eindeutige Namen für Optionsfelder, auch wenn dieselbe Aufgabe in zwei Spalten offen ist */
/**
 * Erzeugt das HTML eines Aufgabenteils (Eingabeelemente mit gespeicherten Werten, Knöpfe, versteckte Lösung).
 * @param {object} T Aufgabe
 * @param {object} P Teil
 * @param {number} pi Index des Teils
 * @returns {string} HTML
 */
function partHtml(T,P,pi){const id=T.id,nm=`tk${++RID}_${pi}`;let h='';
 const at=k=>`data-k="${k}"`;
 if(P.t==='mc'||P.t==='multi'){const ty=P.t==='mc'?'radio':'checkbox';
  h=`<div class="lk-tkopts">${P.o.map((o,k)=>`<label class="lk-tkopt" ${at(k)}><input type="${ty}" name="${nm}" value="${k}"${val(id,pi,k)?' checked':''}> <span>${o}</span></label>`).join('')}</div>`}
 else if(P.t==='tf'){h=`<table class="lk-tktf">${P.s.map((s,k)=>{const v=val(id,pi,k);return `<tr ${at(k)}><td>${s[0]}</td><td><select aria-label="wahr oder falsch"><option value=""${!v?' selected':''}>–</option><option value="w"${v==='w'?' selected':''}>wahr</option><option value="f"${v==='f'?' selected':''}>falsch</option></select></td></tr>`}).join('')}</table>`}
 else if(P.t==='match'){h=`<table class="lk-tktf">${P.s.map((s,k)=>{const v=val(id,pi,k);return `<tr ${at(k)}><td>${s[0]}</td><td><select><option value="">Auswählen …</option>${P.o.map(o=>`<option${v===o?' selected':''}>${X(o)}</option>`).join('')}</select></td></tr>`}).join('')}</table>`}
 else if(P.t==='fill'){h=`<div class="lk-tkfill">${P.f.map((f,k)=>{const v=val(id,pi,k);return `<label ${at(k)}><span>${f[0]}</span><input type="text" spellcheck="false" autocomplete="off" value="${X(v||'')}"${f[2]&&f[2].w?` style="width:${f[2].w}"`:''}></label>`}).join('')}</div>`}
 else if(P.t==='grid'){let c=0;h=`<div class="lk-tw"><table class="lk-tab lk-tkgrid">${P.head?`<tr>${P.side?'<th></th>':''}${P.head.map(x=>`<th>${x}</th>`).join('')}</tr>`:''}${P.rows.map((r,ri)=>`<tr>${P.side?`<th>${P.side[ri]}</th>`:''}${r.map(x=>{if(x&&typeof x==='object'){const k=c++,v=val(id,pi,k);return `<td ${at(k)}><input type="text" spellcheck="false" autocomplete="off" value="${X(v||'')}" aria-label="Feld"${x.w?` style="width:${x.w}"`:''}></td>`}return `<td>${x==null?'':x}</td>`}).join('')}</tr>`).join('')}</table></div>`}
 else if(P.t==='text'){const v=val(id,pi,0);h=`<textarea ${at(0)} rows="${P.rows||3}" placeholder="Deine Antwort (wird nicht automatisch bewertet – vergleiche mit der Musterlösung)">${X(v||'')}</textarea>`}
 const can=P.t!=='text';
 return `<div class="lk-tkp" data-p="${pi}">${T.parts.length>1?`<b class="lk-tkl">${LET[pi]})</b> `:''}<div class="lk-tkq">${P.q||''}</div>${h}
 <div class="lk-tkbtn">${can?'<button type="button" data-act="check">✔ Prüfen</button>':''}<button type="button" data-act="sol">💡 Lösung &amp; Erklärung</button><span class="lk-tkres" aria-live="polite"></span></div>
 <div class="lk-tksol" hidden><div class="lk-box ok"><b>Lösung:</b> ${solHtml(P)}</div>${P.why?`<div class="lk-box"><b>Erklärung:</b> ${P.why}</div>`:''}</div></div>`}
/**
 * Lösungstext eines Teils: entweder vorgegeben (sol) oder aus der erwarteten Antwort erzeugt.
 * @param {object} P Teil
 * @returns {string} HTML
 */
function solHtml(P){if(P.sol)return P.sol;
 if(P.t==='mc')return P.o[P.a];
 if(P.t==='multi')return 'Richtig sind: '+P.a.map(i=>P.o[i]).join(' · ');
 if(P.t==='tf')return '<ul class="lk-tkul">'+P.s.map(s=>`<li>${s[0]} → <b>${s[1]?'wahr':'falsch'}</b></li>`).join('')+'</ul>';
 if(P.t==='match')return '<ul class="lk-tkul">'+P.s.map(s=>`<li>${s[0]} → <b>${X(s[1])}</b></li>`).join('')+'</ul>';
 if(P.t==='fill')return P.f.map(f=>`${f[0]} <b>${X(f[1])}</b>`).join('; ');
 if(P.t==='grid')return 'siehe ausgefüllte Tabelle:'+gridSol(P);
 return ''}
/**
 * Ausgefüllte Lösungstabelle eines grid-Teils.
 * @param {object} P Teil
 * @returns {string} HTML
 */
function gridSol(P){return `<div class="lk-tw"><table class="lk-tab">${P.head?`<tr>${P.side?'<th></th>':''}${P.head.map(x=>`<th>${x}</th>`).join('')}</tr>`:''}${P.rows.map((r,ri)=>`<tr>${P.side?`<th>${P.side[ri]}</th>`:''}${r.map(x=>x&&typeof x==='object'?`<td class="hf">${X(x.a)}</td>`:`<td>${x==null?'':x}</td>`).join('')}</tr>`).join('')}</table></div>`}
/**
 * HTML einer ganzen Aufgabe (aufklappbar).
 * @param {object} T Aufgabe
 * @param {number} n laufende Nummer in der Karte
 * @returns {string} HTML
 */
function taskHtml(T,n){return `<details class="lk-tki" data-t="${X(T.id)}"><summary><span class="lk-tkn">Aufgabe ${n}</span> <b>${T.title}</b> <span class="lk-tksrc">${X(T.src||'')}</span><span class="lk-tkst"></span></summary>
 <div class="lk-tkb">${T.text?`<div class="lk-tktx">${T.text}</div>`:''}${T.parts.map((P,i)=>partHtml(T,P,i)).join('')}
 <div class="lk-tkfoot"><button type="button" data-act="all">✔ Alles prüfen</button><button type="button" data-act="allsol">💡 Alle Lösungen zeigen</button><button type="button" data-act="reset">↺ Eingaben löschen</button></div></div></details>`}

/**
 * Abschnitt „Typische Aufgaben“ für eine Karte. Leer, wenn es keine Aufgaben gibt.
 * @param {string} id Karten-ID
 * @param {object} [o] {no: Abschnittsnummer, attrs: zusätzliche Attribute (Sprungziel), open: aufgeklappt starten, title: Kartentitel für das PDF}
 * @returns {string} HTML
 */
ALK.tasksSection=function(id,o){o=o||{};const L=ALK.tasksFor(id);if(!L.length)return '';
 const all=[...new Set(L.map(t=>String(t.src||'').split(' · ')[0]))].filter(Boolean),own=all.includes('Eigene Übung');
 /* Reihenfolge: erst Übungszettel, dann Testate, jeweils nach Nummer – so liest sich die Quellenliste wie das Semester */
 const rank=s=>(/^Übungszettel/.test(s)?0:/^Moodle/.test(s)?100:200)+(parseInt((s.match(/\d+/)||['0'])[0],10)||0);
 const srcs=all.filter(s=>s!=='Eigene Übung').sort((a,b)=>rank(a)-rank(b));
 return `<details class="lk-sec lk-tk" ${o.attrs||''}${o.open?' open':''} data-tkcard="${X(id)}" data-tktitle="${X(o.title||'')}"><summary><h3><span class="lk-no">${o.no||7}</span>Typische Aufgaben <span class="lk-chip">${L.length} ${L.length===1?'Aufgabe':'Aufgaben'}</span><span class="lk-tkhint">zum Aufklappen klicken</span></h3></summary>
 <div class="lk-tkbar"><p class="lk-note">Aufgaben, wie sie auf den Übungszetteln und in den Moodle-Testaten vorkommen (${X(srcs.join(', '))}${own?' sowie eigene Übungsaufgaben':''}) – so umgebaut, dass du sie hier direkt bearbeiten kannst. Klappe eine Aufgabe auf, trage deine Antwort ein und klicke auf <b>Prüfen</b>. Unter jeder Teilaufgabe gibt es die <b>Lösung mit Erklärung</b>. Deine Eingaben bleiben in diesem Browser gespeichert.</p>
 <button type="button" class="lk-dl" data-act="pdf">⬇ Alle Aufgaben als PDF (Lösungen hinten)</button></div>
 <div class="lk-tklist">${L.map((t,i)=>taskHtml(t,i+1)).join('')}</div></details>`};

/* ---------- Prüfen ---------- */
/**
 * Prüft einen Aufgabenteil, färbt die Felder und schreibt das Ergebnis neben die Knöpfe.
 * @param {HTMLElement} el Element des Teils (.lk-tkp)
 * @param {object} P Teil
 * @returns {boolean|null} alles richtig? (null bei freier Antwort)
 */
function check(el,P){if(P.t==='text')return null;let ok=0,tot=0;const mark=(e,good)=>{e.classList.remove('lk-tkok','lk-tkno');e.classList.add(good?'lk-tkok':'lk-tkno')};
 if(P.t==='mc'||P.t==='multi'){const want=P.t==='mc'?[P.a]:P.a;let good=true;el.querySelectorAll('.lk-tkopt').forEach(l=>{const k=+l.dataset.k,on=l.querySelector('input').checked,should=want.includes(k);l.classList.remove('lk-tkok','lk-tkno');if(on&&should)l.classList.add('lk-tkok');if(on&&!should){l.classList.add('lk-tkno');good=false}if(!on&&should)good=false});tot=1;ok=good?1:0}
 else if(P.t==='tf'){el.querySelectorAll('tr[data-k]').forEach(r=>{const k=+r.dataset.k,v=r.querySelector('select').value;tot++;const g=v===(P.s[k][1]?'w':'f');if(g)ok++;mark(r,g)})}
 else if(P.t==='match'){el.querySelectorAll('tr[data-k]').forEach(r=>{const k=+r.dataset.k,v=r.querySelector('select').value;tot++;const g=v===P.s[k][1];if(g)ok++;mark(r,g)})}
 else if(P.t==='fill'){el.querySelectorAll('label[data-k]').forEach(l=>{const k=+l.dataset.k,f=P.f[k];tot++;const g=same(l.querySelector('input').value,f[1],f[2]);if(g)ok++;mark(l,g)})}
 else if(P.t==='grid'){const exp=[];P.rows.forEach(r=>r.forEach(x=>{if(x&&typeof x==='object')exp.push(x)}));el.querySelectorAll('td[data-k]').forEach(td=>{const k=+td.dataset.k,x=exp[k];tot++;const g=same(td.querySelector('input').value,x.a,x);if(g)ok++;mark(td,g)})}
 const res=el.querySelector('.lk-tkres'),all=ok===tot;res.className='lk-tkres '+(all?'ok':'no');
 res.textContent=all?'✔ Richtig!':(tot>1?`${ok} von ${tot} richtig – schau dir die roten Felder noch einmal an.`:'✘ Noch nicht richtig – versuch es noch einmal oder sieh dir die Erklärung an.');
 return all}
/**
 * Aktualisiert die Statusanzeige einer Aufgabe in ihrer Kopfzeile.
 * @param {HTMLElement} box Element der Aufgabe (details.lk-tki)
 * @returns {void}
 */
function status(box){const T=TK.byId[box.dataset.t];const st=box.querySelector('.lk-tkst');const n=T.parts.filter(p=>p.t!=='text').length;
 const good=[...box.querySelectorAll('.lk-tkp')].filter(p=>p.dataset.ok==='1').length;st.textContent=n?(good===n?' ✔ gelöst':good?` ${good}/${n}`:''):'';st.className='lk-tkst'+(good===n&&n?' ok':'')}

/**
 * Hängt die Bedienung (Eingaben speichern, Prüfen, Lösungen, PDF) per Ereignis-Delegation an einen Bereich.
 * Mehrfacher Aufruf für dasselbe Element ist unschädlich.
 * @param {HTMLElement} root Bereich, der einen oder mehrere Aufgabenabschnitte enthält
 * @returns {void}
 */
ALK.bindTasks=function(root){if(!root||root._tk)return;root._tk=1;
 const where=e=>{const p=e.target.closest('.lk-tkp'),b=e.target.closest('.lk-tki');return{p,b,T:b&&TK.byId[b.dataset.t],pi:p?+p.dataset.p:-1}};
 const store=e=>{const {p,T,pi}=where(e);if(!p||!T)return;const w=e.target.closest('[data-k]');if(!w)return;const k=+w.dataset.k,i=e.target;
  if(i.type==='radio'){T.parts[pi].o.forEach((_,j)=>{delete saved[key(T.id,pi,j)]});saved[key(T.id,pi,k)]=1}
  else if(i.type==='checkbox'){if(i.checked)saved[key(T.id,pi,k)]=1;else delete saved[key(T.id,pi,k)]}
  else{if(i.value==='')delete saved[key(T.id,pi,k)];else saved[key(T.id,pi,k)]=i.value}
  w.classList.remove('lk-tkok','lk-tkno');persist()};
 root.addEventListener('input',store);root.addEventListener('change',store);
 root.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.lk-tkp input[type=text]')){e.preventDefault();const b=e.target.closest('.lk-tkp').querySelector('[data-act=check]');if(b)b.click()}});
 root.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||!root.contains(b))return;const act=b.dataset.act,{p,b:box,T,pi}=where(e);
  if(act==='check'&&p){const r=check(p,T.parts[pi]);p.dataset.ok=r?'1':'0';status(box)}
  else if(act==='sol'&&p){const s=p.querySelector('.lk-tksol');s.hidden=!s.hidden;b.textContent=s.hidden?'💡 Lösung & Erklärung':'🙈 Lösung ausblenden'}
  else if(act==='all'&&box){box.querySelectorAll('.lk-tkp').forEach(q=>{const P=T.parts[+q.dataset.p];const r=check(q,P);if(r!==null)q.dataset.ok=r?'1':'0'});status(box)}
  else if(act==='allsol'&&box){const hide=box.querySelectorAll('.lk-tksol[hidden]').length===0;box.querySelectorAll('.lk-tkp').forEach(q=>{q.querySelector('.lk-tksol').hidden=hide;const k=q.querySelector('[data-act=sol]');k.textContent=hide?'💡 Lösung & Erklärung':'🙈 Lösung ausblenden'});b.textContent=hide?'💡 Alle Lösungen zeigen':'🙈 Alle Lösungen ausblenden'}
  else if(act==='reset'&&box){Object.keys(saved).forEach(k=>{if(k.startsWith(T.id+'|'))delete saved[k]});persist();const n=box.querySelector('.lk-tkn').textContent.replace(/\D/g,'');const tmp=document.createElement('div');tmp.innerHTML=taskHtml(T,+n);const nb=tmp.firstElementChild;nb.open=true;box.replaceWith(nb)}
  else if(act==='pdf'){const sec=b.closest('[data-tkcard]');if(!sec)return;const id=sec.dataset.tkcard,lab=b.textContent;b.disabled=true;b.textContent='PDF wird erstellt …';
   Promise.resolve().then(()=>ALK.tasksPdf(id,sec.dataset.tktitle||id)).catch(err=>{console.error(err);alert('Das PDF konnte nicht erstellt werden: '+err.message)}).finally(()=>{b.disabled=false;b.textContent=lab})}})};

/* ---------- Gestaltung ---------- */
const CSS=`
.lk-tk>summary{list-style:none;cursor:pointer}.lk-tk>summary::-webkit-details-marker{display:none}
.lk-tk>summary h3{margin:0;font-size:17px;color:var(--ac);display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.lk-tk>summary h3 .lk-no{background:var(--ac);color:#fff;border-radius:50%;width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;font-size:13px}
.lk-tk>summary h3::after{content:'▸';margin-left:auto;font-size:15px;transition:transform .15s}.lk-tk[open]>summary h3::after{transform:rotate(90deg)}
.lk-tkhint{font:400 11.5px system-ui;color:var(--mu)}.lk-tk[open] .lk-tkhint{display:none}
.lk-tk[open]>summary{margin-bottom:10px}
.lk-tkbar{display:flex;gap:10px;align-items:flex-start;flex-wrap:wrap;margin-bottom:8px}.lk-tkbar p{flex:1;min-width:220px;margin:0}
.lk-tkbar .lk-dl{background:var(--rb1);border-color:var(--rb2);color:#fff;font-weight:700;padding:4px 14px;white-space:nowrap}
.lk-tklist{display:flex;flex-direction:column;gap:8px}
.lk-tki{background:var(--p);border:1px solid var(--bd);border-radius:10px}.lk-tki[open]{border-color:var(--ac)}
.lk-tki>summary{cursor:pointer;padding:8px 12px;display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;line-height:1.4}
.lk-tkn{font:700 12px system-ui;color:#fff;background:var(--ac);border-radius:10px;padding:1px 9px;white-space:nowrap}
.lk-tksrc{font-size:11.5px;color:var(--mu);margin-left:auto}.lk-tkst{font:700 12px system-ui;color:var(--wa)}.lk-tkst.ok{color:var(--ok)}
.lk-tkb{padding:4px 14px 12px;border-top:1px solid var(--bd)}
.lk-tktx{margin:8px 0}.lk-tktx p{margin:6px 0}
.lk-tkp{border-left:3px solid var(--bd);padding:4px 0 4px 10px;margin:12px 0}.lk-tkp[data-ok="1"]{border-color:var(--ok)}.lk-tkp[data-ok="0"]{border-color:var(--er)}
.lk-tkl{color:var(--ac);float:left;margin-right:6px}.lk-tkq{margin-bottom:6px}.lk-tkq p{margin:4px 0}
.lk-tkopts{display:flex;flex-direction:column;gap:3px}.lk-tkopt{display:flex;gap:8px;align-items:baseline;padding:3px 8px;border:1px solid transparent;border-radius:7px;cursor:pointer}.lk-tkopt:hover{background:var(--p2)}
.lk-tktf{border-collapse:collapse;width:100%;font-size:13.5px}.lk-tktf td{border-bottom:1px solid var(--bd);padding:4px 6px;vertical-align:middle}.lk-tktf td:last-child{width:1%;white-space:nowrap}
.lk-tktf select,.lk-tkfill input,.lk-tkgrid input,.lk-tkp textarea{background:var(--bg);border:1px solid var(--bd);border-radius:6px;padding:4px 7px;color:var(--tx);font:13px ui-monospace,Menlo,monospace}
.lk-tktf select{font:13px system-ui;max-width:260px}
.lk-tkfill{display:flex;flex-wrap:wrap;gap:8px 16px}.lk-tkfill label{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:2px 4px;border-radius:7px;border:1px solid transparent}.lk-tkfill input{width:12em}
.lk-tkgrid td{padding:2px}.lk-tkgrid input{width:4.2em;text-align:center;padding:3px 2px}
.lk-tkp textarea{width:100%;box-sizing:border-box;font:13.5px system-ui}
.lk-tkok{border-color:var(--ok)!important;background:var(--g1)}.lk-tkno{border-color:var(--er)!important;background:var(--r1)}
.lk-tkgrid td.lk-tkok input{border-color:var(--ok)}.lk-tkgrid td.lk-tkno input{border-color:var(--er)}
.lk-tkbtn{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:6px}.lk-tkbtn button,.lk-tkfoot button{font-size:12px;padding:3px 10px}
.lk-tkres{font-size:12.5px;font-weight:600}.lk-tkres.ok{color:var(--ok)}.lk-tkres.no{color:var(--er)}
.lk-tksol{margin-top:6px}.lk-tksol .lk-box{margin:6px 0}.lk-tkul{margin:4px 0 4px 18px;padding:0}
.lk-tkfoot{display:flex;gap:6px;flex-wrap:wrap;border-top:1px dashed var(--bd);padding-top:8px;margin-top:6px}
.lk-tkcode{background:var(--cb);border-radius:8px;padding:6px 10px;font:12.5px/1.5 ui-monospace,Menlo,monospace;white-space:pre;overflow:auto;margin:6px 0}
`;
/**
 * Bindet die Gestaltung einmalig ins Dokument ein.
 * @returns {void}
 */
function css(){if(document.getElementById('lkTkCss'))return;const s=document.createElement('style');s.id='lkTkCss';s.textContent=CSS;document.head.appendChild(s)}
ALK.tasksCss=css;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',css);else css();
})();
