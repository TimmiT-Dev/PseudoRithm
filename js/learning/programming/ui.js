/* ===== PseudoRithm · „Programmieren lernen“ (Grundlagen-Karten für Einsteiger:innen) ===== */
(function(){'use strict';
const ALK=window.ALK,X=ALK.X,$=s=>document.querySelector(s);
const P=ALK.PROG=[];ALK.progAdd=d=>{const i=P.findIndex(x=>x.id===d.id);if(i>=0)P[i]=d;else P.push(d)};
const hlc=l=>typeof hl==='function'?hl(l):X(l);
const fv=v=>typeof v==='string'?'"'+v+'"':v===true?'TRUE':v===false?'FALSE':String(v);
/* ---------- Ablauf-Aufzeichnung für die Beispiele ---------- */
class Tr{constructor(code){this.code=code.split('\n');this.S=[];this.F=[{n:'',v:[]}];this.out=[];this.ch={};this.po=0;this.hasVars=false}
 f(){return this.F[this.F.length-1]}
 cp(x){return Array.isArray(x)?x.slice():x}
 set(k,v){const f=this.f(),e=f.v.find(x=>x[0]===k);if(e)e[1]=this.cp(v);else f.v.push([k,this.cp(v)]);this.ch[(this.F.length-1)+':'+k]=-1;this.hasVars=true}
 setAt(k,i,v){const e=this.f().v.find(x=>x[0]===k);e[1]=e[1].slice();e[1][i]=v;this.ch[(this.F.length-1)+':'+k]=i}
 call(n,vars){this.F.push({n,v:vars.map(x=>[x[0],this.cp(x[1])])});this.ch[(this.F.length-1)+':*']=1;if(vars.length)this.hasVars=true}
 ret(){this.F.pop()}
 print(s){this.out.push(String(s));this.po=1}
 L(snip,nth){let n=nth||0;for(let i=0;i<this.code.length;i++)if(this.code[i].includes(snip)){if(!n--)return i}return -1}
 step(ln,t){this.S.push({ln:typeof ln==='string'?this.L(ln):ln,t,F:this.F.map(f=>({n:f.n,v:f.v.map(x=>[x[0],this.cp(x[1])])})),out:this.out.slice(),ch:{...this.ch},po:this.po});this.ch={};this.po=0}}
function vHtml(v){if(Array.isArray(v))return v.map((c,i)=>`<span class="pg-c"><b>${X(fv(c))}</b><i>${i}</i></span>`).join('');return X(fv(v))}
function frameHtml(f,fi,s,top,named){const rows=f.v.map(([k,v])=>{const c=s.ch[fi+':'+k];const ch=c!==undefined;
  if(Array.isArray(v))return `<div class="pg-v pg-arr ${ch?'ch':''}"><span>${X(k)}</span><div class="pg-cells">${v.map((q,i)=>`<span class="pg-c ${ch&&(c===i||c===-1)?'ch':''}"><b>${X(fv(q))}</b><i>${i}</i></span>`).join('')}</div></div>`;
  return `<div class="pg-v ${ch?'ch':''}"><span>${X(k)}</span><b>${X(fv(v))}</b></div>`}).join('')||'<span class="mu">(keine Variablen)</span>';
 return `<div class="pg-fr ${top?'top':''} ${s.ch[fi+':*']?'new':''}">${named?`<div class="pg-fh">${X(f.n)}${top?' <em>← läuft gerade</em>':''}</div>`:''}${rows}</div>`}
function mountPlayer(host,tr,code0){const S=tr.S,N=S.length;let ix=0,timer=null;
 const named=tr.F.length>1||tr.S.some(s=>s.F.length>1||s.F[0].n);
 host.innerHTML=`<div class="pg"><div class="lk-code pg-code">${tr.code.map((l,i)=>`<div data-l="${i}"><span class="n">${i+1}</span>${hlc(l)||' '}</div>`).join('')}</div><div class="pg-side"></div></div>
 <div class="lk-txt pg-txt"></div>
 <div class="lk-ctl"><button data-p="rst" title="Zum Anfang">|◀◀</button><button data-p="bk" title="Einen Schritt zurück">|◀</button><button data-p="play" title="Start / Pause (automatisch abspielen)">▶</button><button data-p="fw" title="Einen Schritt vor">▶|</button><button data-p="end" title="Zum Ende">▶▶|</button><input type="range" data-p="sl" min="0" max="${N-1}" value="0" aria-label="Schritt"><select data-p="spd" title="Tempo"><option value="1800">langsam</option><option value="1100" selected>normal</option><option value="600">schnell</option></select></div>`;
 const q=s=>host.querySelector(s),side=q('.pg-side');
 function paint(){const s=S[ix];
  let h='';
  if(tr.hasVars||named){h+=`<div class="pg-box"><h6>${named?'Aufrufe & Variablen (oben = aktuell)':'Variablen – Kisten mit Namen'}</h6>${named?s.F.map((f,i)=>f.n?frameHtml(f,i,s,i===s.F.length-1,true):'').reverse().join(''):frameHtml(s.F[0],0,s,true,false)}</div>`}
  h+=`<div class="pg-box"><h6>Ausgabe (Konsole)</h6><pre class="pg-out">${s.out.length?s.out.map((o,i)=>`<span class="${s.po&&i===s.out.length-1?'ch':''}">${X(o)}</span>`).join('\n'):'<span class="mu">(noch nichts ausgegeben)</span>'}</pre></div>`;
  side.innerHTML=h;
  q('.pg-txt').innerHTML=(ix===0?(/^Start/.test(s.t)?'':'<b>Start.</b> '):`<b>Schritt ${ix} von ${N-1}.</b> `)+s.t;
  q('[data-p="sl"]').value=ix;
  const cd=q('.pg-code');cd.querySelectorAll('.on').forEach(e=>e.classList.remove('on'));if(s.ln>=0){const e=cd.querySelector(`[data-l="${s.ln}"]`);if(e)e.classList.add('on')}}
 function stop(){if(timer){clearInterval(timer);timer=null}q('[data-p="play"]').textContent='▶'}
 function go(k){ix=Math.max(0,Math.min(N-1,k));paint()}
 q('[data-p="rst"]').onclick=()=>{stop();go(0)};q('[data-p="bk"]').onclick=()=>{stop();go(ix-1)};q('[data-p="fw"]').onclick=()=>{stop();go(ix+1)};q('[data-p="end"]').onclick=()=>{stop();go(N-1)};
 q('[data-p="sl"]').oninput=e=>{stop();go(+e.target.value)};
 function play(){if(timer){stop();return}if(ix>=N-1)go(0);q('[data-p="play"]').textContent='⏸';timer=setInterval(()=>{if(ix>=N-1){stop();return}go(ix+1);if(ix>=N-1)stop()},+q('[data-p="spd"]').value)}
 q('[data-p="play"]').onclick=play;q('[data-p="spd"]').onchange=()=>{if(timer){stop();play()}};
 paint();return{stop,go,N,tr}}
/* ---------- Editor ---------- */
function toEditor(title,code,inp,run){ALK.close();loadItem({n:title,c:code,i:inp||{},d:{},w:'',b:'',u:'',t:['','',''],tn:'',v:{}});if(run)setTimeout(()=>{const b=document.getElementById('bRun');if(b)b.click()},350)}
ALK.progToEditor=toEditor;
/* ---------- Oberfläche ---------- */
const CSS=`
#lkEntry2{background:linear-gradient(135deg,var(--p2),var(--ib));border:1px solid var(--ok);border-radius:10px;padding:10px 12px;margin:10px 10px 0}#lkEntry2 h4{margin:0 0 3px;color:var(--ibt);font-size:14px}#lkEntry2 p{margin:0 0 8px;font-size:12.5px;color:var(--tx)}#lkEntry2 button{background:var(--rb1);border-color:var(--rb2);color:#fff;font-weight:600;width:100%;padding:6px}#lkEntry2 button:hover{background:var(--rb3)}
.pg{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:12px;align-items:start;margin:8px 0}
@container (max-width:780px){.pg{grid-template-columns:minmax(0,1fr)}}@media(max-width:900px){.pg{grid-template-columns:minmax(0,1fr)}}
.pg-oc{display:flex!important;flex-direction:column;justify-content:flex-start;align-items:flex-start}.pg-code{max-height:380px}.pg-side{display:flex;flex-direction:column;gap:8px;min-width:0}
.pg-box{border:1px solid var(--bd);border-radius:8px;background:var(--p);padding:6px 9px}.pg-box h6{margin:0 0 4px;font:600 11px system-ui;color:var(--mu);text-transform:uppercase;letter-spacing:.04em}
.pg-v{display:inline-flex;align-items:center;gap:7px;background:var(--p2);border:1px solid var(--bd);border-radius:8px;padding:3px 9px;font:13px ui-monospace,Menlo,monospace;margin:2px 4px 2px 0;vertical-align:top}.pg-v>span{color:var(--mu)}.pg-v b{font-weight:700}.pg-v.ch{border-color:var(--hlc);background:var(--y1)}
.pg-cells{display:inline-flex;gap:2px}.pg-c{display:inline-flex;flex-direction:column;align-items:center;min-width:30px;border:1px solid var(--bd);border-radius:4px;background:var(--bg);padding:1px 4px}.pg-c i{font:10px system-ui;color:var(--mu)}.pg-c.ch{background:var(--hlc);color:#111;border-color:var(--hlc)}
.pg-fr{border:1px solid var(--bd);border-radius:8px;padding:4px 8px;margin-bottom:4px;background:var(--bg)}.pg-fr.top{border-color:var(--ac);background:var(--ib)}.pg-fh{font:700 12px ui-monospace,monospace;color:var(--ac);margin-bottom:2px}.pg-fh em{font:11px system-ui;color:var(--mu);font-style:normal}
.pg-out{margin:0;font:13px/1.5 ui-monospace,Menlo,monospace;white-space:pre-wrap;min-height:1.5em}.pg-out .ch{background:var(--hlc);color:#111;border-radius:3px;padding:0 3px}
.pg-task{border:1px solid var(--bd);border-radius:10px;padding:10px 14px;margin:12px 0;background:var(--p)}.pg-task h4{margin:0 0 4px!important;color:var(--ac)!important}.pg-tb{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.pg-tb button,.pg-sol button{font-size:13px;padding:4px 12px}.pg-go{background:var(--rb1);border-color:var(--rb2);color:#fff;font-weight:600}.pg-go:hover{background:var(--rb3)}
.pg-sol{margin-top:6px}.pg-sol summary{cursor:pointer;font-weight:600}.pg-tip{font-size:13px;color:var(--mu)}
.pg-notat td:first-child{white-space:pre;font:600 12.5px ui-monospace,Menlo,monospace;color:var(--fn)}
.pg-what p{margin:6px 0}.pg-what ul{margin:6px 0 6px 20px;padding:0}.pg-what li{margin:4px 0}
.pg-tt{border-collapse:collapse;font-size:13px;margin:6px 0}.pg-tt th,.pg-tt td{border:1px solid var(--bd);padding:3px 10px;text-align:center}.pg-tt th{background:var(--th);color:var(--mu)}
.pg-ty td:first-child{font-weight:700}
`;
let SEL=null,PL=[];
function stopP(){PL.forEach(p=>p.stop());PL=[]}
ALK.onClose=stopP;
function overview(){ALK.ensureDom();ALK.stopAll();stopP();const lk=$('#lk');lk.classList.add('open');lk.classList.remove('lk-cmp');
 $('#lkH').innerHTML='<h2>💻 Programmieren lernen</h2><span class="lk-chip">'+P.length+' Themen</span><button id="lkAlg" title="Zu den Algorithmen-Lernkarten wechseln">🎓 Algorithmen lernen</button><button id="lkX" aria-label="Schließen">✕</button>';
 $('#lkX').onclick=ALK.close;$('#lkAlg').onclick=()=>ALK.open();$('#lkNav').hidden=true;
 const B=$('#lkB');B.className='lk-body ov';
 B.innerHTML=`<p class="lk-note" style="margin-top:0;font-size:14px"><b>Lerne die Grundlagen des Programmierens und wie sie in dem Pseudo-Code umgesetzt werden.</b> Du musst noch nichts können – jede Karte fängt bei null an. Sie hat vier Teile: <b>1 · Was ist das?</b> · <b>2 · Am Beispiel erklärt</b> (zum Teil mit Schritt-für-Schritt-Animation) · <b>3 · Pseudo-Code Notation</b> · <b>4 · Drei kleine Aufgaben</b> mit aufklappbarer Lösung und einem Knopf, der sie direkt im Editor öffnet (die Karte „Funktionen“ erklärt nur, warum jedes Programm mit einer Funktion beginnt – sie hat keine Aufgaben). Am besten gehst du die Karten von oben nach unten durch – zuerst die Funktionen, denn jedes Beispiel beginnt mit einer.</p>
 <div class="lk-cat"><div class="lk-ov">${P.map((d,i)=>`<button class="lk-oc pg-oc" data-id="${d.id}"><b>${i+1}. ${d.ico} ${X(d.title)}</b><span>${X(d.sub)}</span><em>${X(d.tag||'')}</em></button>`).join('')}</div></div>`;
 B.onclick=e=>{const b=e.target.closest('[data-id]');if(b)show(b.dataset.id)};B.scrollTop=0}
function section(n,t,h,id){return `<section class="lk-sec" data-sec="S${n}"><h3><span class="lk-no">${n}</span>${t}</h3>${h}</section>`}
function show(id){const d=P.find(x=>x.id===id);if(!d)return overview();ALK.ensureDom();ALK.stopAll();stopP();SEL=id;
 const lk=$('#lk');lk.classList.add('open');lk.classList.remove('lk-cmp');
 const idx=P.indexOf(d),prev=P[idx-1],next=P[idx+1];
 $('#lkH').innerHTML=`<button id="lkBack">← Übersicht</button><h2><select id="lkSel0" class="lk-tsel" aria-label="Geöffnete Lernkarte – hier klicken, um das Thema zu wechseln" title="Geöffnete Lernkarte – klicken, um das Thema zu wechseln">${P.map((q,i)=>`<option value="${q.id}"${q.id===id?' selected':''}>${i+1}. ${q.ico} ${X(q.title)}</option>`).join('')}</select></h2><span class="lk-chip">💻 Programmieren lernen</span>
 <button id="lkPrev" ${prev?'':'disabled'} title="${prev?X(prev.title):''}">‹</button><button id="lkNext" ${next?'':'disabled'} title="${next?X(next.title):''}">›</button><button id="lkX" aria-label="Schließen">✕</button>`;
 $('#lkBack').onclick=overview;$('#lkX').onclick=ALK.close;$('#lkSel0').onchange=e=>show(e.target.value);if(prev)$('#lkPrev').onclick=()=>show(prev.id);if(next)$('#lkNext').onclick=()=>show(next.id);
 const nav=$('#lkNav');nav.hidden=false;nav.innerHTML=[['S1','1 · Was ist das?'],['S2','2 · Am Beispiel erklärt'],['S3','3 · Pseudo-Code Notation']].concat((d.tasks||[]).length?[['S4','4 · Aufgaben']]:[]).map(a=>`<button data-j="${a[0]}">${a[1]}</button>`).join('');
 nav.onclick=e=>{const b=e.target.closest('[data-j]');if(b){const t=document.querySelector(`#lkB [data-sec="${b.dataset.j}"]`);const sc=t&&t.closest('.lk-colb');if(sc)sc.scrollTo({top:t.offsetTop-8})}};
 const B=$('#lkB');B.className='lk-body';B.onclick=null;
 const ex=d.ex,tasks=d.tasks||[];
 const s2=`<div class="pg-what">${ex.intro||''}</div><div data-r="player"></div><div class="pg-what">${ex.after||''}</div><div class="pg-tb"><button data-act="ex" class="pg-go" title="Das Beispiel im Editor öffnen und selbst ausprobieren">✏️ Beispiel im Editor ausprobieren</button></div>`;
 const rows=(d.not.rows||[]).map(r=>`<tr><td>${X(r[0])}</td><td>${r[1]}</td></tr>`).join('');
 const s3=`<div class="pg-what">${d.not.intro||''}</div><table class="lk-vt pg-notat">${rows}</table>${d.not.extra||''}${d.not.tip?`<div class="lk-box ok">${d.not.tip}</div>`:''}`;
 const s4=`<p class="lk-note" style="margin-top:0">Probiere es selbst: Klicke auf <b>„Im Editor lösen“</b> – dann öffnet sich der Editor mit einer Vorlage, du schreibst deinen Code und drückst <b>▶ Ausführen</b>. Wenn du nicht weiterkommst, klappe die Lösung auf.</p>`+tasks.map((t,i)=>`<div class="pg-task" data-t="${i}"><h4>Aufgabe ${i+1} · ${X(t.t)}</h4><div class="pg-what">${t.q}</div>${t.tip?`<p class="pg-tip">💡 Tipp: ${t.tip}</p>`:''}<div class="pg-tb"><button class="pg-go" data-act="solve">✏️ Im Editor lösen</button></div>
  <details class="pg-sol"><summary>🔓 Lösung anzeigen</summary><div class="lk-code" style="margin:8px 0">${t.sol.split('\n').map((l,k)=>`<div><span class="n">${k+1}</span>${hlc(l)||' '}</div>`).join('')}</div><div class="pg-what">${t.why||''}</div><div class="pg-tb"><button data-act="sol">▶ Lösung im Editor ausführen</button></div></details></div>`).join('');
 B.innerHTML=`<div class="lk-cols n1" style="--nc:1"><div class="lk-col"><div class="lk-colb">${section(1,'Was ist das?',`<div class="pg-what">${d.what}</div>`)}${section(2,'Am Beispiel erklärt',s2)}${section(3,'Pseudo-Code Notation',s3)}${tasks.length?section(4,'Drei kleine Aufgaben',s4):''}</div></div></div>`;
 const pl=B.querySelector('[data-r="player"]');const tr=new Tr(ex.code);ex.trace(tr);PL.push(mountPlayer(pl,tr));d._tr=tr;
 B.querySelector('[data-act="ex"]').onclick=()=>toEditor(d.title+' – Beispiel',ex.code,ex.inp,true);
 B.querySelectorAll('.pg-task').forEach(el=>{const t=tasks[+el.dataset.t];
  el.querySelector('[data-act="solve"]').onclick=()=>toEditor('Aufgabe: '+t.t,t.start,t.inp,false);
  el.querySelector('[data-act="sol"]').onclick=()=>toEditor('Lösung: '+t.t,t.sol,t.inp,true)});
 B.querySelector('.lk-colb').scrollTop=0}
ALK.openProg=function(id){id?show(id):overview()};
ALK.bootProg=function(){const e=document.getElementById('lkEntry');if(!e||document.getElementById('lkEntry2'))return;
 if(!$('#lkCssP')){const st=document.createElement('style');st.id='lkCssP';st.textContent=CSS;document.head.appendChild(st)}
 const n=document.createElement('div');n.id='lkEntry2';n.innerHTML='<h4>💻 Programmieren lernen</h4><p>Lerne die Grundlagen des Programmierens und wie sie in dem Pseudo-Code umgesetzt werden – für Einsteiger:innen, mit Beispielen und Aufgaben.</p><button id="lkOpen2">Programmieren-Lernkarten öffnen</button>';
 e.parentNode.insertBefore(n,e.nextSibling);document.getElementById('lkOpen2').onclick=()=>ALK.openProg()};
})();
