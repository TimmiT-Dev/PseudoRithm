/* ===== Teil E2: Oberfläche (Einrichtung, Prüfung, Auswertung, PDF) ===== */
(function(){'use strict';
const TM=window.TM,X=TM.X,rich=TM.rich,TYPES=TM.TYPES,CATS=TM.CATS,fg=TM.fg;
const $=s=>document.querySelector(s);
const CSS=`
#tm{position:fixed;inset:0;z-index:60;background:var(--bg);color:var(--tx);display:none;flex-direction:column;font:14px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
#tm.open{display:flex}
#tm button.pri{background:var(--rb1);border-color:var(--rb2);color:#fff;font-weight:600;padding:8px 16px}#tm button.pri:hover{background:var(--rb3)}
#tm button.ac{background:var(--ib);border-color:var(--bar);color:var(--ibt)}
#tm button:disabled{opacity:.5;cursor:not-allowed}
.tm-top{display:flex;align-items:center;gap:12px;padding:8px 16px;background:var(--p);border-bottom:1px solid var(--bd);flex:none;flex-wrap:wrap}
.tm-top .tm-t{font-weight:700;font-size:15px}.tm-top .tm-s{color:var(--mu);font-size:12.5px}
.tm-timer{font:700 21px/1 ui-monospace,Menlo,Consolas,monospace;padding:7px 12px;border-radius:9px;background:var(--p3);border:1.5px solid var(--bd);min-width:96px;text-align:center}
.tm-timer.warn{color:var(--wa);border-color:var(--wa)}.tm-timer.crit{color:var(--er);border-color:var(--er);animation:tmp 1s infinite}
@keyframes tmp{50%{opacity:.55}}
.tm-main{flex:1;display:flex;min-height:0}
.tm-nav{width:236px;flex:none;border-right:1px solid var(--bd);background:var(--p);padding:14px;overflow:auto}
.tm-nav h4{margin:0 0 9px;font-size:11.5px;text-transform:uppercase;letter-spacing:1px;color:var(--mu)}
.tm-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.tm-n{position:relative;aspect-ratio:1;border-radius:9px;border:1.5px solid var(--bd);background:var(--p2);font-weight:700;padding:0;font-size:14px}
.tm-n.done{background:var(--g1);border-color:var(--rb2)}.tm-n.cur{outline:2.5px solid var(--ac);outline-offset:1px}
.tm-n.flag::after{content:'⚑';position:absolute;top:-7px;right:-4px;color:var(--wa);font-size:15px;text-shadow:0 0 3px var(--p)}
.tm-leg{margin-top:14px;font-size:12px;color:var(--mu);display:grid;gap:5px}.tm-leg i{display:inline-block;width:14px;height:14px;border-radius:4px;border:1.5px solid var(--bd);vertical-align:-3px;margin-right:6px}
.tm-leg .d{background:var(--g1);border-color:var(--rb2)}.tm-leg .c{outline:2px solid var(--ac);outline-offset:0}
.tm-body{flex:1;overflow:auto;padding:20px 26px 50px}
.tm-card{max-width:1000px;margin:0 auto}
.tm-qh{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px}
.tm-qn{background:var(--ac);color:#fff;border-radius:8px;padding:2px 10px;font-weight:700}
.tm-qt{font-size:19px;font-weight:700}
.tm-meta{color:var(--mu);font-size:12.5px;margin-bottom:12px}
.tm-box{background:var(--p);border:1px solid var(--bd);border-radius:12px;padding:16px 18px;margin-bottom:14px}
.tm-intro{font-size:15px;line-height:1.65;white-space:pre-wrap}
.tm-fig{margin:10px 0;text-align:center}.tm-fig svg{max-width:100%;height:auto}
.tm-code{background:var(--cb);border:1px solid var(--bd);border-radius:9px;padding:11px 14px;overflow:auto;font:13.5px/1.6 ui-monospace,Menlo,Consolas,monospace;white-space:pre;margin:10px 0}
.tm-cl{display:flex;gap:10px;padding:0 6px;border-radius:5px;cursor:pointer;font:13.5px/1.6 ui-monospace,Menlo,Consolas,monospace;white-space:pre}
.tm-cl:hover{background:var(--sel)}.tm-cl.sel{background:var(--y1);outline:1.5px solid var(--hlc)}.tm-cl.bug{background:var(--r1);outline:1.5px solid var(--hlw)}.tm-cl.pk{outline:1.5px dashed var(--ac)}
.tm-ln{color:var(--mu);min-width:22px;text-align:right;user-select:none}
.tm-codewrap{background:var(--cb);border:1px solid var(--bd);border-radius:9px;padding:8px;overflow:auto;margin:10px 0}
.tm-fields{display:grid;gap:9px;margin-top:6px}
.tm-fr{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:8px 12px;border:1px solid var(--bd);border-radius:9px;background:var(--bg)}
.tm-fl{flex:1;min-width:230px}
.tm-in{width:210px;background:var(--p);border:1.5px solid var(--bd);border-radius:7px;padding:6px 9px;font:14px ui-monospace,Menlo,Consolas,monospace}
.tm-in:focus,.tm-fr select:focus,.tm-pe textarea:focus{outline:2px solid var(--ac);border-color:var(--ac)}
.tm-fr select{max-width:340px}
.tm-rad{display:grid;gap:7px;width:100%}.tm-rad label,.tm-chk{display:flex;gap:9px;align-items:flex-start;cursor:pointer}
.tm-rad label{padding:8px 11px;border:1.5px solid var(--bd);border-radius:9px;background:var(--bg);font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13.5px}
.tm-rad label:has(input:checked){border-color:var(--ac);background:var(--ib)}
.tm-chk{flex:1;min-width:260px}
.tm-gap{background:var(--p);border:1.5px solid var(--ac);border-radius:6px;padding:1px 4px;font:13px ui-monospace,Menlo,Consolas,monospace;max-width:260px}
.tm-hint{font-size:12.5px;color:var(--mu);margin:8px 0 2px}
.tm-foot{display:flex;align-items:center;gap:10px;margin-top:18px;flex-wrap:wrap}
.tm-foot .sp{flex:1}.tm-saved{font-size:12px;color:var(--ok)}
.tm-pe{position:relative;height:300px;background:var(--cb);border:1px solid var(--bd);border-radius:9px;overflow:hidden;font:13.5px/21px ui-monospace,Menlo,Consolas,monospace;margin-top:8px}
.tm-pe pre,.tm-pe textarea{position:absolute;inset:0;margin:0;padding:10px 14px;font:inherit;white-space:pre;tab-size:4;overflow:auto;border:0;background:transparent}
.tm-pe textarea{color:transparent;caret-color:var(--tx);resize:none;outline:none;z-index:2}.tm-pe pre{pointer-events:none;overflow:hidden}
.tm-out{margin-top:8px;font:13px/1.55 ui-monospace,Menlo,Consolas,monospace;background:var(--p3);border:1px solid var(--bd);border-radius:9px;padding:9px 12px;max-height:210px;overflow:auto}
.tm-out .ok{color:var(--ok)}.tm-out .no{color:var(--er)}
.tm-flag{font-size:12.5px}.tm-flag.on{background:var(--y1);border-color:var(--hlc)}
.tm-modal{position:fixed;inset:0;background:var(--ov);z-index:70;display:flex;align-items:center;justify-content:center;padding:16px}
.tm-mbox{background:var(--p);border:1px solid var(--bd);border-radius:14px;max-width:520px;width:100%;padding:22px 24px;box-shadow:0 20px 60px var(--sh)}
.tm-mbox h3{margin:0 0 10px;font-size:18px}.tm-mbox .row{display:flex;gap:10px;justify-content:flex-end;margin-top:18px;flex-wrap:wrap}
.tm-warn{background:var(--y1);border:1px solid var(--hlc);border-radius:8px;padding:8px 11px;margin:8px 0;font-size:13.5px}
/* Einrichtung */
.tm-wrap{max-width:1180px;margin:0 auto}
.tm-wrap h1{font-size:26px;margin:0 0 4px}.tm-lead{color:var(--mu);margin:0 0 16px;font-size:15px;max-width:820px}
.tm-cols{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:20px;align-items:start}
@media(max-width:900px){.tm-cols{grid-template-columns:1fr}.tm-nav{display:none}}
.tm-cat{background:var(--p);border:1px solid var(--bd);border-radius:12px;margin-bottom:12px;overflow:hidden}
.tm-ch{display:flex;align-items:center;gap:10px;padding:9px 14px;background:var(--p2);border-bottom:1px solid var(--bd)}
.tm-ch b{font-size:14.5px}.tm-ch span{color:var(--mu);font-size:12px}.tm-ch .sp{flex:1}
.tm-tr{display:flex;align-items:center;gap:10px;padding:7px 14px;border-bottom:1px solid var(--bd)}.tm-tr:last-child{border:0}
.tm-tr.off{opacity:.5}.tm-tr .nm{flex:1;min-width:0}.tm-tr .nm small{display:block;color:var(--mu);font-size:11.5px}
.tm-dif{letter-spacing:2px;color:var(--ac);font-size:12px;white-space:nowrap}.tm-min{color:var(--mu);font-size:12px;width:64px;text-align:right;white-space:nowrap}
.tm-side{position:sticky;top:0;display:grid;gap:12px}
.tm-side input[type=text]{width:100%;background:var(--bg);border:1px solid var(--bd);border-radius:7px;padding:7px 9px}
.tm-sc{width:100%;border-collapse:collapse;font-size:13px}.tm-sc td,.tm-sc th{padding:3px 6px;border-bottom:1px solid var(--bd);text-align:left}.tm-sc input{width:64px;background:var(--bg);border:1px solid var(--bd);border-radius:5px;padding:2px 5px}
.tm-bn{display:flex;gap:8px;flex-wrap:wrap}.tm-bn button{font-size:12.5px;padding:4px 9px}
.tm-last{display:flex;align-items:center;gap:12px;background:var(--ib);color:var(--ibt);border:1px solid var(--bar);border-radius:10px;padding:10px 14px;margin-bottom:14px;flex-wrap:wrap}
/* Auswertung */
.tm-res{display:grid;grid-template-columns:auto 1fr;gap:22px;align-items:center}
.tm-grade{width:120px;height:120px;border-radius:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:var(--ib);border:2px solid var(--bar);color:var(--ibt)}
.tm-grade b{font-size:42px;line-height:1}.tm-grade span{font-size:12.5px;margin-top:4px}
.tm-grade.bad{background:var(--r1);border-color:var(--hlw);color:var(--tx)}
.tm-kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.tm-kv div{background:var(--bg);border:1px solid var(--bd);border-radius:10px;padding:8px 12px}.tm-kv small{display:block;color:var(--mu);font-size:11.5px}.tm-kv b{font-size:18px}
.tm-bar{height:10px;background:var(--p3);border-radius:6px;overflow:hidden;margin:6px 0}.tm-bar i{display:block;height:100%;background:var(--rb2)}
.tm-ov{width:100%;border-collapse:collapse;font-size:13.5px}.tm-ov th,.tm-ov td{padding:6px 9px;border-bottom:1px solid var(--bd);text-align:left}.tm-ov tr.lk{cursor:pointer}.tm-ov tr.lk:hover{background:var(--sel)}
.tm-bd{display:inline-block;border-radius:6px;padding:1px 8px;font-size:12px;font-weight:700}
.tm-bd.right{background:var(--g1);color:var(--ok)}.tm-bd.part{background:var(--y1);color:var(--wa)}.tm-bd.wrong{background:var(--r1);color:var(--er)}.tm-bd.none{background:var(--p3);color:var(--mu)}
.tm-rv{border-left:5px solid var(--bd)}.tm-rv.right{border-left-color:var(--rb2)}.tm-rv.part{border-left-color:var(--hlc)}.tm-rv.wrong{border-left-color:var(--hlw)}.tm-rv.none{border-left-color:var(--nl)}
.tm-pt{width:100%;border-collapse:collapse;font-size:13.5px;margin:8px 0}.tm-pt th{background:var(--th);text-align:left;padding:5px 9px;font-size:12px;color:var(--mu)}.tm-pt td{padding:6px 9px;border-top:1px solid var(--bd);vertical-align:top}
.tm-pt td:last-child,.tm-pt th:last-child{white-space:nowrap}.tm-pt tr.ok td{background:var(--g1)}.tm-pt tr.no td{background:var(--r1)}.tm-pt tr.em td{background:var(--p3)}
.tm-pt td pre{white-space:pre-wrap;font:12.5px/1.5 ui-monospace,Menlo,Consolas,monospace}
.tm-ex{background:var(--bg);border:1px solid var(--bd);border-radius:10px;padding:12px 16px;margin-top:10px}
.tm-ex h5{margin:10px 0 4px;font-size:12px;text-transform:uppercase;letter-spacing:.8px;color:var(--ac)}.tm-ex h5:first-child{margin-top:0}
.tm-ex ol{margin:0;padding-left:22px}.tm-ex li{margin:3px 0}.tm-ex pre.tm-code{margin:6px 0}
.tm-mark{background:var(--r1);border:1px solid var(--hlw);border-radius:8px;padding:6px 10px;margin:8px 0;font-size:13.5px}
.tm-good{background:var(--g1);border:1px solid var(--rb2);border-radius:8px;padding:6px 10px;margin:8px 0;font-size:13.5px}
.tm-note{background:var(--y1);border:1px solid var(--hlc);border-radius:8px;padding:6px 10px;margin:8px 0;font-size:13px}
.tm-gapv{border-radius:5px;padding:0 5px;font-weight:700}.tm-gapv.ok{background:var(--g1);color:var(--ok)}.tm-gapv.no{background:var(--r1);color:var(--er)}
#bTest.run2{background:var(--ib);border-color:var(--bar);color:var(--ibt);font-weight:700}
`;
let cfg,scale,cur=null,view='',timer=null,saveT=null,prepared=null,gradingBusy=false;
const el=()=>$('#tm');
function ensureDom(){if($('#tm'))return;const st=document.createElement('style');st.id='tmCss';st.textContent=CSS;document.head.appendChild(st);
 const d=document.createElement('div');d.id='tm';d.setAttribute('role','dialog');d.setAttribute('aria-label','Prüfungsmodus Test');document.body.appendChild(d);
 d.addEventListener('click',onClick);d.addEventListener('input',onInput);d.addEventListener('change',onInput);d.addEventListener('keydown',onKey);
 document.addEventListener('keydown',e=>{if(!d.classList.contains('open'))return;if((e.ctrlKey||e.metaKey)&&(e.key==='s'||e.key==='S'||e.key==='Enter')){e.preventDefault();e.stopImmediatePropagation()}},true);
 addEventListener('beforeunload',()=>{flush();});addEventListener('pagehide',()=>flush());document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();else tick()});
 addEventListener('storage',e=>{if(e.key==='pr-test-run'&&d.classList.contains('open')&&view==='run'){const s=TM.loadState();if(s&&s.status!=='run')location.reload()}})}
const fmtT=ms=>{ms=Math.max(0,ms);const s=Math.ceil(ms/1000),m=Math.floor(s/60);return String(m).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const fmtDur=ms=>{const s=Math.round(ms/1000);return Math.floor(s/60)+' min '+String(s%60).padStart(2,'0')+' s'};
const fmtPts=n=>(Math.round(n*100)/100).toString().replace('.',',');
const dstr=t=>new Date(t).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
TM.fmtPts=fmtPts;TM.fmtDur=fmtDur;TM.dstr=dstr;
// ---------- Einstieg ----------
TM.open=function(){ensureDom();TM.open_=true;const s=TM.loadState();$('#tm').classList.add('open');
 if(s&&s.status==='run'){if(Date.now()>=s.deadline){showView('run');submit('timeout');return}showView('run');return}
 if(s&&(s.status==='grading'||(s.status==='done'&&!s.result))){showView('result');regrade();return}
 showView('setup')};
TM.close=function(){if(cur&&cur.status==='run')return;clearInterval(timer);$('#tm').classList.remove('open');TM.open_=false;updBtn()};
function updBtn(){const b=$('#bTest');if(!b)return;const s=TM.getState()||TM.loadState();if(s&&s.status==='run'&&Date.now()<s.deadline){b.classList.add('run2');b.textContent='⏱ Test läuft · '+fmtT(s.deadline-Date.now())}else{b.classList.remove('run2');b.textContent='📝 Test'}}
function showView(v){view=v;cur=TM.getState();clearInterval(timer);timer=null;if(v==='setup')renderSetup();else if(v==='ready')renderReady();else if(v==='run')renderRun();else renderResult();
 if(v==='run'){timer=setInterval(tick,250);tick()}}
// ---------- Einrichtung ----------
function renderSetup(){cfg=TM.loadCfg();scale=TM.loadScale();const last=TM.loadState();const t=el();
 const selN=TYPES.filter(x=>cfg[x.id].on).length;
 t.innerHTML=`<div class="tm-top"><span class="tm-t">📝 PseudoRithm · Prüfungsmodus</span><span class="tm-s">30-Minuten-Test aus den Themen der Wochen 1–6</span><span style="flex:1"></span><button data-act="exit">← Zurück zum Editor</button></div>
 <div class="tm-body"><div class="tm-wrap"><h1>Test zusammenstellen</h1>
 <p class="tm-lead">Wähle die Aufgabentypen, die du üben möchtest, und gewichte Themen höher, die du häufiger sehen willst. Aus deiner Auswahl wird ein zufälliger Test mit etwa 30 Minuten Bearbeitungszeit gebaut – jeder Test ist anders. Die Aufgabentypen decken die Themen der Wochen 1–6 ab; die Kategorie „Programmieren“ enthält zusätzliche Programmieraufgaben.</p>
 ${last&&last.status==='done'&&last.result?`<div class="tm-last"><span>📊 Letzter Test <b>${X(last.id)}</b>: Note <b>${fg(last.result.grade)}</b> (${fmtPts(last.result.score)} / ${fmtPts(last.result.max)} Punkte)</span><span style="flex:1"></span><button class="ac" data-act="lastres">Ergebnis ansehen</button></div>`:''}
 <div class="tm-cols"><div id="tmTypes">${typesHTML()}</div>
 <div class="tm-side"><div class="tm-box"><b>Dein Test</b><div style="margin:8px 0"><label class="tm-hint">Name des Tests (optional)</label><input type="text" id="tmName" maxlength="60" placeholder="z. B. Klausurvorbereitung Woche 5"></div>
 <div id="tmSum"></div><div class="tm-foot" style="margin-top:12px"><button class="pri" data-act="compose" style="flex:1">Test zusammenstellen ▶</button></div></div>
 <div class="tm-box"><b>Schnellauswahl</b><div class="tm-bn" style="margin-top:8px"><button data-act="preset" data-p="all">Alles (×1)</button><button data-act="preset" data-p="none">Nichts</button><button data-act="preset" data-p="calc">Mehr Komplexität</button><button data-act="preset" data-p="code">Mehr Programmieren</button><button data-act="preset" data-p="struct">Mehr Bäume & Heaps</button></div></div>
 <details class="tm-box" id="tmScaleBox"><summary style="cursor:pointer;padding:0;color:var(--tx)"><b>Notenschlüssel</b> <span class="tm-hint">(einstellbar)</span></summary><div style="margin-top:8px" id="tmScale">${scaleHTML()}</div></details></div></div></div></div>`;
 sumUpdate()}
function typesHTML(){return CATS.map(c=>{const ts=TYPES.filter(x=>x.cat===c.id),on=ts.filter(x=>cfg[x.id].on).length;return`<div class="tm-cat"><div class="tm-ch"><input type="checkbox" data-act="cat" data-c="${c.id}" ${on===ts.length?'checked':''} aria-label="Alle Typen der Kategorie"><div><b>${X(c.n)}</b> <span>· ${X(c.w)} · ${ts.length} Typen</span></div><span class="sp"></span><label class="tm-hint" style="margin:0">Gewicht alle</label><select data-act="catw" data-c="${c.id}"><option value="">–</option><option value="1">×1</option><option value="2">×2</option><option value="3">×3</option></select></div>${ts.map(x=>`<div class="tm-tr${cfg[x.id].on?'':' off'}" data-row="${x.id}"><input type="checkbox" data-act="type" data-t="${x.id}" ${cfg[x.id].on?'checked':''}><div class="nm">${X(x.name)}${x.desc?`<small>${X(x.desc)}</small>`:''}</div><span class="tm-dif" title="Schwierigkeit">${'●'.repeat(x.d)}${'○'.repeat(3-x.d)}</span><span class="tm-min">~${String(x.m).replace('.',',')} min</span><select data-act="w" data-t="${x.id}" ${cfg[x.id].on?'':'disabled'} aria-label="Gewichtung"><option value="1" ${cfg[x.id].w===1?'selected':''}>×1</option><option value="2" ${cfg[x.id].w===2?'selected':''}>×2</option><option value="3" ${cfg[x.id].w===3?'selected':''}>×3</option></select></div>`).join('')}</div>`}).join('')}
function scaleHTML(){const s=scale.slice().sort((a,b)=>b[0]-a[0]);return`<table class="tm-sc"><tr><th>ab Prozent</th><th>Note</th><th></th></tr>${s.map((r,i)=>`<tr><td><input type="text" inputmode="decimal" data-act="sc" data-i="${i}" data-k="0" value="${String(r[0]).replace('.',',')}"> %</td><td><input type="text" inputmode="decimal" data-act="sc" data-i="${i}" data-k="1" value="${r[1].toFixed(1).replace('.',',')}"></td><td class="tm-hint">${TM.gradeText(r[1])}</td></tr>`).join('')}</table><div class="tm-bn" style="margin-top:8px"><button data-act="scdef">Standard wiederherstellen</button></div><p class="tm-hint">Die Note gilt ab dem angegebenen Prozentwert. Der Schlüssel wird gespeichert und beim Test verwendet. Der Standard entspricht einer gängigen 50-%-Bestehensgrenze (kein offizieller Schlüssel deiner Hochschule).</p>`}
function sumUpdate(){const on=TYPES.filter(x=>cfg[x.id].on),box=$('#tmSum');if(!box)return;const w=on.reduce((s,x)=>s+cfg[x.id].w,0);
 box.innerHTML=`<div class="tm-hint">${on.length} von ${TYPES.length} Aufgabentypen gewählt${w>on.length?` · Gewichtung gesamt ${w}`:''}</div><ul style="margin:8px 0 0;padding-left:18px;font-size:13px;color:var(--mu)"><li>Dauer: <b style="color:var(--tx)">30 Minuten</b> Countdown ab Start</li><li>ca. <b style="color:var(--tx)">9–14 Aufgaben</b>, Schwierigkeit gemischt</li><li>Abgabe jederzeit möglich, automatische Auswertung</li></ul>${on.length?'':'<div class="tm-warn">Bitte mindestens einen Aufgabentyp auswählen.</div>'}`;
 const b=$('[data-act="compose"]');if(b)b.disabled=!on.length}
// ---------- Startbereit ----------
function renderReady(){const q=prepared,tp=q.reduce((s,x)=>s+x.pts,0),tm=q.reduce((s,x)=>s+x.m,0),nm=($('#tmName')||{}).value;
 const cats=CATS.map(c=>({c,n:q.filter(x=>x.cat===c.id).length})).filter(x=>x.n);
 el().innerHTML=`<div class="tm-top"><span class="tm-t">📝 PseudoRithm · Prüfungsmodus</span><span style="flex:1"></span><button data-act="back">← Auswahl ändern</button></div><div class="tm-body"><div class="tm-card"><div class="tm-box"><h2 style="margin:0 0 6px">Dein Test ist bereit</h2>
 <p class="tm-lead" style="margin:0 0 12px">${q.length} Aufgaben · ${fmtPts(tp)} Punkte · geschätzte Bearbeitungszeit ca. ${Math.round(tm)} Minuten (bei 30 Minuten Countdown).</p>
 <div class="tm-kv">${cats.map(x=>`<div><small>${X(x.c.n)}</small><b>${x.n} ${x.n===1?'Aufgabe':'Aufgaben'}</b></div>`).join('')}</div>
 <h4 style="margin:16px 0 6px">So läuft der Test ab</h4><ul style="margin:0;padding-left:20px;line-height:1.8"><li>Der <b>30-Minuten-Countdown startet erst mit dem Klick auf „Jetzt beginnen“</b> und läuft danach immer weiter – auch beim Wechseln der Aufgaben oder Neuladen der Seite.</li><li>Antworten werden <b>automatisch gespeichert</b>. Du kannst mit „Vorherige/Nächste Aufgabe“ oder der Übersicht links frei springen und Aufgaben zur Wiedervorlage markieren.</li><li>Bei Ablauf der Zeit wird der Test <b>automatisch abgegeben</b>; deine bisherigen Antworten werden gewertet. Danach sind keine Änderungen mehr möglich.</li><li>Du kannst jederzeit früher abgeben (mit Bestätigung).</li><li>Nach der Abgabe siehst du Punkte, Note, deine Antworten, die richtigen Lösungen mit Erklärungen und kannst alles als PDF herunterladen.</li></ul>
 <div class="tm-foot"><button data-act="back">← Zurück</button><span class="sp"></span><button class="pri" data-act="begin" style="font-size:16px;padding:10px 26px">▶ Jetzt beginnen (30:00)</button></div></div></div></div>`}
// ---------- Prüfung ----------
const Q=()=>cur.qs[cur.cur];
function renderRun(){const s=cur;el().innerHTML=`<div class="tm-top"><span class="tm-t">📝 ${X(s.name)}</span><span class="tm-s">Test-ID ${X(s.id)}</span><span style="flex:1"></span><span class="tm-s" id="tmProg"></span><span class="tm-timer" id="tmTimer" aria-live="off" title="Verbleibende Zeit">30:00</span><button class="pri" data-act="submit">Abgeben …</button></div>
 <div class="tm-main"><nav class="tm-nav" aria-label="Aufgabenübersicht"><h4>Aufgabenübersicht</h4><div class="tm-grid" id="tmGrid"></div><div class="tm-leg"><span><i class="c"></i>aktuelle Aufgabe</span><span><i class="d"></i>beantwortet</span><span><i></i>noch offen</span><span><i style="border-color:var(--wa)"></i>⚑ zur Wiedervorlage markiert</span></div><div class="tm-hint" id="tmSaveNote" style="margin-top:14px"></div></nav><div class="tm-body" id="tmQ"></div></div>`;
 drawQ()}
function navHTML(){const s=cur;return s.qs.map((q,i)=>`<button class="tm-n${TM.answered(q,s.ans[q.id])?' done':''}${i===s.cur?' cur':''}${s.flags[q.id]?' flag':''}" data-act="goto" data-i="${i}" title="Aufgabe ${i+1}: ${X(q.name)}" aria-label="Aufgabe ${i+1}${TM.answered(q,s.ans[q.id])?', beantwortet':', offen'}${s.flags[q.id]?', markiert':''}">${i+1}</button>`).join('')}
function codeBlock(q,a,mode){if(!q.code)return'';const lines=q.code.split('\n'),H=l=>typeof hl==='function'?hl(l):X(l);
 if(q.mark){return`<div class="tm-codewrap" id="tmMark">${lines.map((l,i)=>`<div class="tm-cl${mode==='run'&&a&&a.l!==undefined&&a.l!==''&&+a.l===i?' sel':''}" data-act="line" data-i="${i}" role="button" tabindex="0"><span class="tm-ln">${i+1}</span><span>${H(l)}</span></div>`).join('')}</div><div class="tm-hint">Klicke auf die Zeile, die den Fehler enthält.</div>`}
 let out=lines.map(H).join('\n');
 if(q.cloze){out=out.replace(/ZZGAPZ(\d)/g,(m,d)=>{const f=q.fields.find(x=>x.id==='g'+d),v=(a||{})['g'+d]||'';return`<select class="tm-gap" data-q="${q.id}" data-f="g${d}" aria-label="Lücke ${d}"><option value="">Lücke ${d} ▾</option>${f.opts.map(o=>`<option ${v===o?'selected':''} value="${X(o)}">${X(o)}</option>`).join('')}</select>`})}
 return`<pre class="tm-code">${out}</pre>`}
function fieldHTML(q,f,v){const nm=`data-q="${q.id}" data-f="${f.id}"`;
 if(f.k==='num'||f.k==='txt'||f.k==='arr')return`<label class="tm-fr"><span class="tm-fl">${X(f.label)}</span><input class="tm-in" type="text" autocomplete="off" spellcheck="false" ${f.k==='num'?'inputmode="decimal" placeholder="Zahl"':f.k==='arr'?'placeholder="z. B. 3, 5, 8"':'placeholder="Antwort"'} ${nm} value="${X(v||'')}"></label>`;
 if(f.k==='sel')return`<label class="tm-fr"><span class="tm-fl">${X(f.label)}</span><select ${nm}><option value="">– auswählen –</option>${f.opts.map(o=>`<option value="${X(o)}" ${v===o?'selected':''}>${X(o)}</option>`).join('')}</select></label>`;
 if(f.k==='rad')return`<div class="tm-rad" role="radiogroup">${f.opts.map(o=>`<label><input type="radio" name="r_${q.id}" ${nm} value="${X(o)}" ${v===o?'checked':''}><span>${X(o)}</span></label>`).join('')}</div>`;
 if(f.k==='chk')return`<label class="tm-fr tm-chk"><input type="checkbox" ${nm} ${v?'checked':''}><span>${X(f.label)}</span></label>`;
 return''}
function progHTML(q,f,v){const vis=f.tests.filter(t=>t.vis);return`<div class="tm-hint">Schreibe die Funktion in Lehrbuch-Pseudocode (Einrückung wie in der Vorlesung). Die Kopfzeile ist vorgegeben. Bewertet wird <b>automatisch über ${f.tests.length} Testfälle</b> (${vis.length} davon unten sichtbar) – mehrere Lösungswege sind erlaubt.</div>
 <div class="tm-pe"><pre id="tmHl" aria-hidden="true"></pre><textarea id="tmTa" spellcheck="false" ${'data-q="'+q.id+'" data-f="'+f.id+'"'} aria-label="Pseudocode-Editor">${X(v===undefined?f.starter:v)}</textarea></div>
 <div class="tm-foot" style="margin-top:8px"><button data-act="runex" class="ac">▶ Beispieltests ausführen</button><span class="tm-hint">Sichtbare Beispiele:</span><span class="tm-hint" style="font-family:ui-monospace,Menlo,monospace">${vis.map(t=>X(TM.callTxt(f,t))+' → '+X(f.inplace?'A = ['+t.e.join(', ')+']':TM.showV(t.e))).join(' · ')}</span></div><div id="tmOut" class="tm-out" style="display:none"></div>`}
function drawQ(){const s=cur,q=Q(),a=s.ans[q.id]||{},i=s.cur;
 const hint=q.mode==='mc'?'Mehrere Antworten möglich. Richtig angekreuzte Aussagen geben Punkte, falsch angekreuzte ziehen Punkte ab (insgesamt nie unter 0).':q.mode==='prog'?'':q.fields.length>1?'Jede richtige Teilantwort bringt anteilig Punkte.':'';
 $('#tmQ').innerHTML=`<div class="tm-card"><div class="tm-qh"><span class="tm-qn">${i+1}</span><span class="tm-qt">${X(q.name)}</span></div><div class="tm-meta">${X(TM.CAT_BY[q.cat].n)} · ${'●'.repeat(q.d)}${'○'.repeat(3-q.d)} · ${fmtPts(q.pts)} Punkte · Aufgabe ${i+1} von ${s.qs.length}</div>
 <div class="tm-box"><div class="tm-intro">${rich(q.intro)}</div>${q.gr?`<div class="tm-fig">${TM.drawGr(q.gr)}</div>`:''}${codeBlock(q,a,'run')}
 <div class="tm-fields">${q.mode==='prog'?progHTML(q,q.fields[0],a[q.fields[0].id]):q.fields.filter(f=>!(q.cloze&&f.k==='sel')).map(f=>fieldHTML(q,f,a[f.id])).join('')}</div>${hint?`<div class="tm-hint">${hint}</div>`:''}</div>
 <div class="tm-foot"><button data-act="prev" ${i===0?'disabled':''}>← Vorherige Aufgabe</button><button data-act="flag" class="tm-flag${s.flags[q.id]?' on':''}">⚑ ${s.flags[q.id]?'Markierung entfernen':'Zur Wiedervorlage markieren'}</button><span class="sp"></span><span class="tm-saved" id="tmSaved"></span><button data-act="next" class="ac" ${i===s.qs.length-1?'disabled':''}>Nächste Aufgabe →</button></div></div>`;
 if(q.mark){/* Zeile 2. Feld rendert fieldHTML; das erste (line) wird durch Klick gesetzt */}
 $('#tmGrid').innerHTML=navHTML();$('#tmProg').textContent=`${s.qs.filter(x=>TM.answered(x,s.ans[x.id])).length} von ${s.qs.length} beantwortet`;
 if(q.mode==='prog')setupEditor();$('#tmQ').scrollTop=0}
function setupEditor(){const ta=$('#tmTa'),pre=$('#tmHl');const draw=()=>{pre.innerHTML=ta.value.split('\n').map(l=>typeof hl==='function'?hl(l):X(l)).join('\n')+'\n';pre.scrollTop=ta.scrollTop;pre.scrollLeft=ta.scrollLeft};ta.addEventListener('input',draw);ta.addEventListener('scroll',()=>{pre.scrollTop=ta.scrollTop;pre.scrollLeft=ta.scrollLeft});draw();
 ta.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();document.execCommand('insertText',false,'    ')}else if(e.key==='Enter'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();const ls=ta.value.lastIndexOf('\n',ta.selectionStart-1)+1,line=ta.value.slice(ls,ta.selectionStart),ind=line.match(/^ */)[0],f=line.trim().split(/\s+/)[0];document.execCommand('insertText',false,'\n'+ind+(['for','while','if','else','elseif'].includes(f)?'    ':''))}})}
// ---------- Speichern ----------
function setAns(qid,fid,val){if(!cur||cur.status!=='run'||Date.now()>=cur.deadline)return;(cur.ans[qid]=cur.ans[qid]||{})[fid]=val;dirty=true;clearTimeout(saveT);saveT=setTimeout(flush,200)}
let dirty=false;
function flush(){if(!cur||cur.status!=='run'||!dirty)return;dirty=false;const ok=TM.saveState();const n=$('#tmSaved'),m=$('#tmSaveNote');if(n)n.textContent=ok?'✓ gespeichert':'';if(m)m.innerHTML=ok?'':'<span style="color:var(--er)">⚠ Speichern im Browser nicht möglich – Antworten bleiben nur bis zum Neuladen erhalten.</span>'}
function onInput(e){const t=e.target,qid=t.dataset&&t.dataset.q,fid=t.dataset&&t.dataset.f;if(view==='setup'){setupInput(e);return}if(view!=='run'||!qid)return;
 const q=cur.qs.find(x=>x.id===qid);if(!q)return;let v;if(t.type==='checkbox')v=t.checked;else if(t.type==='radio'){if(!t.checked)return;v=t.value}else v=t.value;
 setAns(qid,fid,v);const g=$('#tmGrid');if(g){g.innerHTML=navHTML();$('#tmProg').textContent=`${cur.qs.filter(x=>TM.answered(x,cur.ans[x.id])).length} von ${cur.qs.length} beantwortet`}}
function onKey(e){if(view==='run'&&e.target.classList&&e.target.classList.contains('tm-cl')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.target.click()}}
// ---------- Klicks ----------
function onClick(e){const b=e.target.closest('[data-act]');if(!b)return;const act=b.dataset.act;
 if(act==='exit'){TM.close();return}
 if(view==='setup')return setupClick(act,b,e);
 if(act==='back'){showView('setup');return}
 if(act==='begin'){beginTest();return}
 if(view==='run'){
  if(act==='goto'){go(+b.dataset.i)}else if(act==='prev'){go(cur.cur-1)}else if(act==='next'){go(cur.cur+1)}
  else if(act==='flag'){const q=Q();cur.flags[q.id]=!cur.flags[q.id];dirty=true;flush();TM.saveState();b.classList.toggle('on',!!cur.flags[q.id]);b.textContent='⚑ '+(cur.flags[q.id]?'Markierung entfernen':'Zur Wiedervorlage markieren');$('#tmGrid').innerHTML=navHTML()}
  else if(act==='line'){const q=Q(),i=+b.dataset.i;setAns(q.id,'l',i);$('#tmMark').querySelectorAll('.tm-cl').forEach(x=>x.classList.toggle('sel',+x.dataset.i===i));$('#tmGrid').innerHTML=navHTML();$('#tmProg').textContent=`${cur.qs.filter(x=>TM.answered(x,cur.ans[x.id])).length} von ${cur.qs.length} beantwortet`}
  else if(act==='submit')confirmSubmit();
  else if(act==='mcancel')closeModal();
  else if(act==='mok'){closeModal();submit('manual')}
  else if(act==='runex')runExamples();
  return}
 if(view==='result'){
  if(act==='pdf')downloadPdf(b);else if(act==='newtest'){TM.clearState();cur=null;showView('setup')}else if(act==='jump'){const t=$('#rv'+b.dataset.i);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}else if(act==='top')$('#tmBodyR').scrollTo({top:0,behavior:'smooth'})}}
function go(i){if(i<0||i>=cur.qs.length)return;flush();cur.cur=i;dirty=true;flush();TM.saveState();drawQ()}
// ---------- Setup-Ereignisse ----------
function setupInput(e){const t=e.target,a=t.dataset.act;if(a==='sc'){const i=+t.dataset.i,k=+t.dataset.k;const s=scale.slice().sort((x,y)=>y[0]-x[0]);const v=parseFloat(t.value.replace(',','.'));if(!isFinite(v))return;s[i][k]=v;scale=s;TM.saveScale(scale)}}
function setupClick(act,b,e){
 if(act==='lastres'){showView('result');return}
 if(act==='compose'){const on=TYPES.filter(x=>cfg[x.id].on);if(!on.length)return;const sc=normScale();if(!sc){alert('Der Notenschlüssel ist ungültig: Die Prozentwerte müssen zwischen 0 und 100 liegen, und eine Zeile mit 0 % muss vorhanden sein.');return}
   try{prepared=TM.compose(cfg,(Math.random()*4294967296)>>>0)}catch(x){alert('Fehler beim Zusammenstellen: '+x.message);return}prepared.name=($('#tmName')||{}).value;window.__tmName=($('#tmName')||{}).value;showView('ready');return}
 if(act==='preset'){const p=b.dataset.p;TYPES.forEach(t=>{cfg[t.id]={on:true,w:1}});if(p==='none')TYPES.forEach(t=>cfg[t.id].on=false);else if(p==='calc')TYPES.forEach(t=>{if(t.cat==='lz')cfg[t.id].w=3});else if(p==='code')TYPES.forEach(t=>{if(t.cat==='pg'||t.cat==='pc')cfg[t.id].w=3});else if(p==='struct')TYPES.forEach(t=>{if(['ba','ha','av'].includes(t.cat))cfg[t.id].w=3});TM.saveCfg(cfg);$('#tmTypes').innerHTML=typesHTML();sumUpdate();return}
 if(act==='scdef'){scale=TM.DEF_SCALE.map(x=>x.slice());TM.saveScale(scale);$('#tmScale').innerHTML=scaleHTML();return}
}
function normScale(){const s=scale.slice().sort((a,b)=>b[0]-a[0]);if(!s.every(x=>x[0]>=0&&x[0]<=100&&x[1]>=1&&x[1]<=6))return null;if(!s.some(x=>x[0]===0))return null;return s}
// Setup: Änderungen an Checkboxen/Selects (change-Ereignis)
document.addEventListener('change',e=>{if(view!=='setup'||!$('#tm').classList.contains('open')||!e.target.closest('#tm'))return;const t=e.target,a=t.dataset.act;if(!a)return;
 if(a==='type'){cfg[t.dataset.t].on=t.checked}else if(a==='w'){cfg[t.dataset.t].w=+t.value}else if(a==='cat'){TYPES.filter(x=>x.cat===t.dataset.c).forEach(x=>cfg[x.id].on=t.checked)}else if(a==='catw'){if(!t.value)return;TYPES.filter(x=>x.cat===t.dataset.c).forEach(x=>cfg[x.id].w=+t.value)}else return;
 TM.saveCfg(cfg);if(a!=='sc'){const keep=($('#tmName')||{}).value;$('#tmTypes').innerHTML=typesHTML();sumUpdate()}});
// ---------- Start / Timer / Abgabe ----------
function beginTest(){const sc=normScale()||TM.DEF_SCALE;const nm=(window.__tmName||'').trim()||'PseudoRithm-Test';cur=TM.newTest(prepared,nm,sc);prepared=null;showView('run');updBtn()}
function tick(){const s=TM.getState();if(!s||s.status!=='run'){updBtn();return}const rem=s.deadline-Date.now(),t=$('#tmTimer');if(t){t.textContent=fmtT(rem);t.classList.toggle('warn',rem<=5*60000&&rem>60000);t.classList.toggle('crit',rem<=60000)}updBtn();if(rem<=0&&view==='run')submit('timeout')}
function confirmSubmit(){flush();const s=cur,open=s.qs.map((q,i)=>TM.answered(q,s.ans[q.id])?null:i+1).filter(x=>x),fl=s.qs.map((q,i)=>s.flags[q.id]?i+1:null).filter(x=>x);
 const d=document.createElement('div');d.className='tm-modal';d.id='tmModal';d.innerHTML=`<div class="tm-mbox" role="alertdialog" aria-labelledby="tmMt"><h3 id="tmMt">Test jetzt abgeben?</h3><p style="margin:0">Nach der Abgabe sind <b>keine Änderungen</b> mehr möglich. Verbleibende Zeit: <b>${fmtT(s.deadline-Date.now())}</b>.</p>
 ${open.length?`<div class="tm-warn">⚠ <b>${open.length} Aufgabe${open.length>1?'n sind':' ist'} noch unbeantwortet</b> (Nr. ${open.join(', ')}). Unbeantwortete Aufgaben geben 0 Punkte.</div>`:'<p style="color:var(--ok);margin:8px 0 0">✓ Alle Aufgaben haben eine Antwort.</p>'}
 ${fl.length?`<div class="tm-note">⚑ Zur Wiedervorlage markiert: Nr. ${fl.join(', ')}</div>`:''}<div class="row"><button data-act="mcancel">Zurück zum Test</button><button class="pri" data-act="mok">Jetzt abgeben</button></div></div>`;el().appendChild(d);d.querySelector('[data-act=mcancel]').focus()}
function closeModal(){const m=$('#tmModal');if(m)m.remove()}
async function submit(reason){const s=TM.getState();if(!s||s.status!=='run')return;closeModal();dirty=true;s.status='grading';s.endTs=reason==='timeout'?s.deadline:Math.min(Date.now(),s.deadline);s.endReason=reason;TM.saveState();clearInterval(timer);timer=null;cur=s;showView('result');await regrade()}
async function regrade(){if(gradingBusy)return;gradingBusy=true;const s=TM.getState();try{if(!s.endTs){s.endTs=Math.min(Date.now(),s.deadline);s.endReason=s.endReason||'manual'}s.result=await TM.gradeAll(s);s.status='done';TM.saveState()}catch(x){console.error(x);s.status='grading'}finally{gradingBusy=false}cur=s;renderResult();updBtn()}
async function runExamples(){const q=Q(),f=q.fields[0],ta=$('#tmTa'),out=$('#tmOut');out.style.display='';out.textContent='Wird ausgeführt …';flush();const r=await TM.runProg(f,ta.value,f.tests.filter(t=>t.vis));
 if(r.compileErr){out.innerHTML=`<span class="no">✖ ${X(r.compileErr)}</span>`;return}
 out.innerHTML=(r.note?`<div class="tm-note">${X(r.note)}</div>`:'')+r.tests.map(t=>`<div><span class="${t.ok?'ok':'no'}">${t.ok?'✔':'✖'}</span> ${X(t.call)} → erwartet <b>${X(t.exp)}</b>, erhalten <b>${X(t.got)}</b></div>`).join('')+`<div class="tm-hint" style="margin-top:6px">Die endgültige Bewertung läuft über alle ${f.tests.length} Testfälle (auch versteckte Sonderfälle).</div>`}


// ---------- Auswertung ----------
const STAT={right:'richtig',part:'teilweise richtig',wrong:'falsch',none:'nicht beantwortet'};
function expHTML(q){const e=q.exp;const li=e.steps.map(x=>{const i=x.indexOf('\n');return i<0?`<li>${rich(x)}</li>`:`<li>${rich(x.slice(0,i))}<pre class="tm-code">${hlAll(x.slice(i+1))}</pre></li>`}).join('');
 return`<div class="tm-ex"><h5>Lösungsweg – Schritt für Schritt</h5><ol>${li}</ol><h5>Regel / Konzept dahinter</h5><div>${rich(e.rule)}</div><h5>Typischer Fehler</h5><div>${rich(e.mistake)}</div><h5>So gehst du künftig vor</h5><div>${rich(e.tip)}</div></div>`}
const hlAll=c=>c.split('\n').map(l=>typeof hl==='function'?hl(l):X(l)).join('\n');
function reviewCode(q,a,r){if(!q.code)return'';const lines=q.code.split('\n'),H=l=>typeof hl==='function'?hl(l):X(l);
 if(q.mark){const bug=q.fields[0].ans,pick=a.l===undefined||a.l===''?-1:+a.l;return`<div class="tm-codewrap">${lines.map((l,i)=>`<div class="tm-cl${bug.includes(i)?' bug':''}${pick===i&&!bug.includes(i)?' pk':''}" style="cursor:default"><span class="tm-ln">${i+1}</span><span>${H(l)}</span>${bug.includes(i)?'<span style="color:var(--er);font-family:system-ui;font-size:12px"> ← Fehler hier</span>':''}${pick===i&&!bug.includes(i)?'<span style="color:var(--mu);font-family:system-ui;font-size:12px"> ← deine Wahl</span>':''}</div>`).join('')}</div>`}
 let out=lines.map(H).join('\n');if(q.cloze)out=out.replace(/ZZGAPZ(\d)/g,(m,d)=>{const f=q.fields.find(x=>x.id==='g'+d),v=a['g'+d]||'',ok=v===f.ans;return ok?`<span class="tm-gapv ok">${X(f.ans)}</span>`:`<span class="tm-gapv no">${X(v||'(leer)')}</span> <span class="tm-gapv ok">${X(f.ans)}</span>`});
 return`<pre class="tm-code">${out}</pre>${q.cloze?'<div class="tm-hint">Rot = deine Wahl, grün = richtige Lösung.</div>':''}`}
function partsHTML(q,r){if(q.mode==='prog')return progReview(q,r);
 return`<table class="tm-pt"><tr><th>Teil der Aufgabe</th><th>Deine Antwort</th><th>Richtige Lösung</th><th style="width:70px">Ergebnis</th></tr>${r.parts.map(p=>`<tr class="${p.empty&&!p.ok?'em':p.ok?'ok':'no'}"><td>${X(p.label)}</td><td>${X(p.given)}${p.empty&&q.mode!=='mc'?' <i>(keine Antwort)</i>':''}</td><td>${X(p.exp)}</td><td><b>${p.ok?'✔ richtig':'✘ falsch'}</b></td></tr>`).join('')}</table>`}
function progReview(q,r){const f=q.fields[0],a=cur.ans[q.id]||{},code=a[f.id]||'',p=r.prog||{tests:[]};
 let h=`<h5 style="margin:6px 0 2px;font-size:12px;color:var(--mu);text-transform:uppercase">Dein Code</h5>`;
 h+=r.status==='none'?'<div class="tm-note">Keine Lösung abgegeben.</div>':`<pre class="tm-code" style="${r.status==='right'?'':'border-color:var(--hlw)'}">${hlAll(code)}</pre>`;
 if(p.compileErr)h+=`<div class="tm-mark">✖ Dein Code konnte nicht ausgeführt werden: ${X(p.compileErr)} → 0 Punkte, da keine Testfälle laufen konnten.</div>`;
 if(p.note)h+=`<div class="tm-note">${X(p.note)}</div>`;
 if(p.tests.length)h+=`<table class="tm-pt"><tr><th>Testaufruf</th><th>Erwartet</th><th>Dein Ergebnis</th><th style="width:70px">Ergebnis</th></tr>${p.tests.map(t=>`<tr class="${t.ok?'ok':'no'}"><td><code>${X(t.call)}</code></td><td>${X(t.exp)}</td><td>${X(t.got)}</td><td><b>${t.ok?'✔':'✘'}</b></td></tr>`).join('')}</table><div class="tm-hint">Bewertung: ${p.tests.filter(t=>t.ok).length} von ${p.tests.length} Testfällen bestanden → Punkte anteilig. Nicht der Wortlaut zählt, sondern das Verhalten deines Codes.</div>`;
 h+=`<h5 style="margin:10px 0 2px;font-size:12px;color:var(--mu);text-transform:uppercase">Eine mögliche Musterlösung</h5><pre class="tm-code">${hlAll(f.ref)}</pre>`;return h}
function statusLine(q,r){const f=r.status;const txt=f==='right'?`✔ Richtig – ${fmtPts(r.pts)} von ${fmtPts(r.max)} Punkten.`:f==='part'?`◐ Teilweise richtig – ${fmtPts(r.pts)} von ${fmtPts(r.max)} Punkten. ${q.mode==='prog'?'Dein Code besteht nur einen Teil der Testfälle.':q.mode==='mc'?'Nicht alle Aussagen wurden richtig bewertet.':`${r.parts.filter(p=>p.ok).length} von ${r.parts.length} Teilen sind richtig; die grünen Zeilen waren korrekt.`}`:f==='wrong'?`✘ Falsch – 0 von ${fmtPts(r.max)} Punkten.`:`– Nicht beantwortet – 0 von ${fmtPts(r.max)} Punkten.`;
 return`<div class="${f==='right'?'tm-good':f==='part'?'tm-note':f==='wrong'?'tm-mark':'tm-note'}">${txt}</div>`}
function catStats(res,qs){const m={};qs.forEach((q,i)=>{const c=m[q.cat]=m[q.cat]||{pts:0,max:0,n:0};c.pts+=res.per[i].pts;c.max+=res.per[i].max;c.n++});return CATS.filter(c=>m[c.id]).map(c=>({c,...m[c.id],pct:m[c.id].max?m[c.id].pts/m[c.id].max*100:0}))}
function summaryText(s){const res=s.result,cs=catStats(res,s.qs),weak=cs.filter(x=>x.pct<60).sort((a,b)=>a.pct-b.pct),strong=cs.filter(x=>x.pct>=80).sort((a,b)=>b.pct-a.pct);const parts=[];
 parts.push(`Du hast ${fmtPts(res.score)} von ${fmtPts(res.max)} Punkten erreicht (${res.pct.toFixed(1).replace('.',',')} %) und damit die Note ${fg(res.grade)} (${res.gtxt}). ${res.counts.right} Aufgaben waren vollständig richtig, ${res.counts.part} teilweise richtig, ${res.counts.wrong} falsch und ${res.counts.none} blieben unbeantwortet.`);
 parts.push(strong.length?`Besonders sicher bist du bei: ${strong.map(x=>x.c.n+' ('+Math.round(x.pct)+' %)').join('; ')}.`:'Noch keine Kategorie ist bei dir durchgehend sicher (≥ 80 %) – das ist normal und mit etwas Training gut zu ändern.');
 parts.push(weak.length?`Hier lohnt sich Wiederholung: ${weak.map(x=>x.c.n+' ('+Math.round(x.pct)+' %)').join('; ')}. Gehe die Lösungswege dieser Aufgaben noch einmal durch und löse im Test-Modus gezielt mehr Aufgaben dieser Kategorien (Gewichtung ×3).`:'Keine Kategorie liegt unter 60 % – sehr gut. Erhöhe als Nächstes die Schwierigkeit oder übe seltene Aufgabentypen.');
 if(res.counts.none)parts.push(`Zeitmanagement: ${res.counts.none} Aufgabe(n) blieben offen. Bearbeite zuerst die Aufgaben, die du sicher kannst, markiere schwere zur Wiedervorlage und plane die letzten 5 Minuten zum Kontrollieren ein.`);
 return parts}
function renderResult(){const s=TM.getState()||cur;cur=s;const t=el();clearInterval(timer);
 const top=`<div class="tm-top"><span class="tm-t">📊 Testergebnis</span><span class="tm-s">${X(s.name)} · ${X(s.id)}</span><span style="flex:1"></span>${s.result?'<button class="pri" data-act="pdf" id="tmPdfBtn">⬇ Testergebnis und Lösungen als PDF herunterladen</button><button data-act="newtest">Neuer Test</button>':''}<button data-act="exit">← Zum Editor</button></div>`;
 if(!s.result){t.innerHTML=top+`<div class="tm-body"><div class="tm-card"><div class="tm-box"><h2 style="margin:0">Auswertung läuft …</h2><p>Deine Antworten werden geprüft, bei Programmieraufgaben wird dein Code ausgeführt.</p></div></div></div>`;return}
 const res=s.result,bad=res.grade>4;
 const sc=s.scale.slice().sort((a,b)=>b[0]-a[0]);
 t.innerHTML=top+`<div class="tm-body" id="tmBodyR"><div class="tm-card">
 <div class="tm-box"><div class="tm-res"><div class="tm-grade${bad?' bad':''}"><b>${fg(res.grade)}</b><span>${res.gtxt}</span></div><div><h2 style="margin:0 0 4px">${fmtPts(res.score)} von ${fmtPts(res.max)} Punkten · ${res.pct.toFixed(1).replace('.',',')} %</h2><div class="tm-bar"><i style="width:${Math.min(100,res.pct)}%"></i></div>
 <div class="tm-kv"><div><small>Bearbeitungszeit</small><b>${fmtDur(res.used)}</b></div><div><small>Abgabe</small><b style="font-size:14px">${s.endReason==='timeout'?'Zeit abgelaufen (automatisch)':'Vorzeitig abgegeben'}</b></div><div><small>Datum</small><b style="font-size:14px">${dstr(s.startTs)}</b></div></div></div></div>
 <div class="tm-kv" style="margin-top:14px"><div style="border-color:var(--rb2)"><small>vollständig richtig</small><b style="color:var(--ok)">${res.counts.right}</b></div><div style="border-color:var(--hlc)"><small>teilweise richtig</small><b style="color:var(--wa)">${res.counts.part}</b></div><div style="border-color:var(--hlw)"><small>falsch</small><b style="color:var(--er)">${res.counts.wrong}</b></div><div><small>unbeantwortet</small><b>${res.counts.none}</b></div></div>
 <details style="margin-top:12px"><summary style="cursor:pointer;color:var(--mu)">Notenschlüssel anzeigen (so wurde die Note berechnet)</summary><table class="tm-sc" style="max-width:420px;margin-top:6px"><tr><th>ab Prozent</th><th>Note</th><th></th></tr>${sc.map(r=>`<tr><td>${String(r[0]).replace('.',',')} %</td><td>${fg(r[1])}</td><td class="tm-hint">${TM.gradeText(r[1])}</td></tr>`).join('')}</table><p class="tm-hint">Note = Eintrag mit dem größten Prozentwert, der von deinem Ergebnis erreicht wird. Der Schlüssel ist einstellbar und gilt nicht offiziell für deine Hochschule.</p></details></div>
 <div class="tm-box"><b>Auswertungsübersicht</b><table class="tm-ov" style="margin-top:8px"><tr><th>Nr.</th><th>Thema</th><th>Aufgabe</th><th>Punkte</th><th>Ergebnis</th></tr>${s.qs.map((q,i)=>`<tr class="lk" data-act="jump" data-i="${i}"><td>${i+1}</td><td>${X(TM.CAT_BY[q.cat].n)}</td><td>${X(q.name)}</td><td>${fmtPts(res.per[i].pts)} / ${fmtPts(res.per[i].max)}</td><td><span class="tm-bd ${res.per[i].status}">${STAT[res.per[i].status]}</span></td></tr>`).join('')}</table>
 <p class="tm-hint">Hinweis zur automatischen Bewertung: Zahlen werden mit Dezimalkomma oder -punkt akzeptiert, Leerzeichen als Tausendertrennung sind erlaubt. Bei Baumdurchläufen zählt nur die Buchstaben-/Zeichenfolge (Groß-/Kleinschreibung, Leerzeichen und Kommas sind egal). Programmieraufgaben werden nicht per Textvergleich, sondern durch <b>Ausführen deines Codes auf festen Testfällen</b> bewertet; gleichwertige Lösungen, andere Variablennamen und andere Formatierung werden akzeptiert. Wenn dein Code bei einem Testfall ein anderes Ergebnis liefert als erwartet, ist das für die Bewertung maßgeblich – prüfe dann Sonderfälle (negative Zahlen, ein Element).</p></div>
 ${s.qs.map((q,i)=>{const r=res.per[i],a=s.ans[q.id]||{};return`<section class="tm-box tm-rv ${r.status}" id="rv${i}"><div class="tm-qh"><span class="tm-qn">${i+1}</span><span class="tm-qt">${X(q.name)}</span><span class="tm-bd ${r.status}">${STAT[r.status]}</span><span style="flex:1"></span><b>${fmtPts(r.pts)} / ${fmtPts(r.max)} Punkte</b></div><div class="tm-meta">${X(TM.CAT_BY[q.cat].n)} · ${'●'.repeat(q.d)}${'○'.repeat(3-q.d)}${s.flags[q.id]?' · ⚑ markiert':''}</div>
 <div class="tm-intro">${rich(q.intro)}</div>${q.gr?`<div class="tm-fig">${TM.drawGr(q.gr)}</div>`:''}${reviewCode(q,a,r)}${statusLine(q,r)}${partsHTML(q,r)}${expHTML(q)}</section>`}).join('')}
 <div class="tm-box"><h3 style="margin:0 0 8px">Persönliche Zusammenfassung</h3>${summaryText(s).map(x=>`<p>${X(x)}</p>`).join('')}<table class="tm-ov"><tr><th>Kategorie</th><th>Punkte</th><th style="width:40%">Anteil</th></tr>${catStats(res,s.qs).map(x=>`<tr><td>${X(x.c.n)}</td><td>${fmtPts(x.pts)} / ${fmtPts(x.max)}</td><td><div class="tm-bar"><i style="width:${x.pct}%;${x.pct<60?'background:var(--hlw)':''}"></i></div></td></tr>`).join('')}</table>
 <div class="tm-foot"><button class="pri" data-act="pdf">⬇ Testergebnis und Lösungen als PDF herunterladen</button><button data-act="newtest">Neuer Test</button><span class="sp"></span><button data-act="top">↑ nach oben</button></div></div></div></div>`}
// ---------- PDF ----------
const P=s=>X(s).replace(/\n/g,'<br>'),CR='#d6293a',CG='#1a8647',CY='#b87400';
const colSt=st=>st==='right'?CG:st==='part'?CY:st==='wrong'?CR:'#586075';
function pdfCode(q,a){if(!q.code)return'';let c=q.code;if(q.mark){const bug=q.fields[0].ans,pick=a.l===undefined||a.l===''?-1:+a.l;return`<pre>${X(c.split('\n').map((l,i)=>String(i+1).padStart(2)+'  '+l+(bug.includes(i)?'    <-- Fehler hier':pick===i?'    <-- deine Wahl':'')).join('\n'))}</pre>`}
 if(q.cloze)c=c.replace(/ZZGAPZ(\d)/g,(m,d)=>{const f=q.fields.find(x=>x.id==='g'+d),v=a['g'+d];return v===f.ans?f.ans:`[Lücke ${d}: du "${v||'leer'}" -> richtig "${f.ans}"]`});
 return`<pre>${X(c)}</pre>`}
async function pdfBuild(s){const res=s.result,imgs={};let h='';
 const sc=s.scale.slice().sort((a,b)=>b[0]-a[0]);
 h+=`<div class="banner" data-h="104"><div class="t1">PseudoRithm · Testauswertung</div><div class="t2">${X(s.name)} · Test-ID ${X(s.id)}</div><div class="t3">${X(dstr(s.startTs))} · Bearbeitungszeit ${X(fmtDur(res.used))} von 30 min · ${s.endReason==='timeout'?'automatisch abgegeben (Zeit abgelaufen)':'vorzeitig abgegeben'}</div><div class="big">${fg(res.grade)}</div><div class="sm">Note · ${X(res.gtxt)}</div></div>`;
 h+=`<h2>Ergebnis im Überblick</h2><table><tr><th>Punkte</th><th>Prozent</th><th>Note</th><th>Richtig</th><th>Teilweise</th><th>Falsch</th><th>Unbeantwortet</th></tr><tr><td><b>${fmtPts(res.score)} / ${fmtPts(res.max)}</b></td><td>${res.pct.toFixed(1).replace('.',',')} %</td><td><b>${fg(res.grade)}</b> (${X(res.gtxt)})</td><td>${res.counts.right}</td><td>${res.counts.part}</td><td>${res.counts.wrong}</td><td>${res.counts.none}</td></tr></table>`;
 h+=`<h3>Notenschlüssel</h3><table><tr><th>ab Prozent</th>${sc.map(r=>`<td>${String(r[0]).replace('.',',')} %</td>`).join('')}</tr><tr><th>Note</th>${sc.map(r=>`<td><b>${fg(r[1])}</b></td>`).join('')}</tr></table><p>Die Note ergibt sich aus dem höchsten Prozentwert des Schlüssels, den das Ergebnis erreicht. Der Schlüssel ist in PseudoRithm einstellbar und kein offizieller Hochschulschlüssel.</p>`;
 h+=`<h2>Aufgabenübersicht</h2><table><tr><th>Nr.</th><th>Thema</th><th>Aufgabe</th><th>Punkte</th><th>Ergebnis</th></tr>${s.qs.map((q,i)=>`<tr><td>${i+1}</td><td>${X(TM.CAT_BY[q.cat].n)}</td><td>${X(q.name)}</td><td>${fmtPts(res.per[i].pts)} / ${fmtPts(res.per[i].max)}</td><td><span style="color:${colSt(res.per[i].status)}"><b>${STAT[res.per[i].status]}</b></span></td></tr>`).join('')}</table>`;
 h+=`<div class="pb"></div><h2>Aufgaben, Antworten und Lösungen</h2><p>Falsche Teile sind <span style="color:${CR}"><b>rot</b></span> markiert, richtige <span style="color:${CG}"><b>grün</b></span>. Zu jeder Aufgabe folgen Musterlösung und Erklärung.</p>`;
 for(let i=0;i<s.qs.length;i++){const q=s.qs[i],r=res.per[i],a=s.ans[q.id]||{};
  h+=`<h2><span class="no">${i+1}</span>${X(q.name)}</h2><p><span style="color:#586075">${X(TM.CAT_BY[q.cat].n)} · Schwierigkeit ${'*'.repeat(q.d)} · ${fmtPts(q.pts)} Punkte</span></p><p>${P(q.intro)}</p>`;
  if(q.gr){try{imgs['g'+i]=await TM.svgToJpeg(TM.drawGr(q.gr,TM.PAL_PRINT),2);h+=`<figure style="width:${q.gr.t==='tree'?55:45}%"><img data-id="g${i}"></figure>`}catch(_){}}
  h+=pdfCode(q,a);
  h+=`<div class="note ${r.status==='right'?'good':r.status==='part'?'part':r.status==='wrong'?'bad':''}"><b>${r.status==='right'?'Richtig':r.status==='part'?'Teilweise richtig':r.status==='wrong'?'Falsch':'Nicht beantwortet'}</b> – ${fmtPts(r.pts)} von ${fmtPts(r.max)} Punkten.</div>`;
  if(q.mode==='prog'){const f=q.fields[0],p=r.prog||{tests:[]},code=a[f.id]||'';
   h+=r.status==='none'?'<p><i>Keine Lösung abgegeben.</i></p>':`<p><b>Dein Code</b></p><pre${r.status==='right'?'':' class="bad"'}>${X(code)}</pre>`;
   if(p.compileErr)h+=`<div class="note bad">Dein Code konnte nicht ausgeführt werden: ${X(p.compileErr)}</div>`;if(p.note)h+=`<p>${X(p.note)}</p>`;
   if(p.tests.length)h+=`<table><tr><th>Testaufruf</th><th>Erwartet</th><th>Dein Ergebnis</th><th>Ergebnis</th></tr>${p.tests.map(t=>`<tr><td><code>${X(t.call)}</code></td><td>${X(t.exp)}</td><td>${X(t.got)}</td><td><span style="color:${t.ok?CG:CR}"><b>${t.ok?'richtig':'falsch'}</b></span></td></tr>`).join('')}</table>`;
   h+=`<p><b>Mögliche Musterlösung</b></p><pre>${X(f.ref)}</pre>`}
  else h+=`<table><tr><th>Teil der Aufgabe</th><th>Deine Antwort</th><th>Richtige Lösung</th><th>Ergebnis</th></tr>${r.parts.map(p=>`<tr><td>${X(p.label)}</td><td><span style="color:${p.ok?CG:CR}">${X(p.given)}</span></td><td>${X(p.exp)}</td><td><span style="color:${p.ok?CG:CR}"><b>${p.ok?'richtig':'falsch'}</b></span></td></tr>`).join('')}</table>`;
  h+=`<h3>Lösungsweg</h3><ul>${q.exp.steps.map(x=>{const k=x.indexOf('\n');return k<0?`<li>${rich(x)}</li>`:`<li>${rich(x.slice(0,k))}</li>`}).join('')}</ul>`;
  q.exp.steps.forEach(x=>{const k=x.indexOf('\n');if(k>=0)h+=`<pre>${X(x.slice(k+1))}</pre>`});
  h+=`<p><b>Regel:</b> ${rich(q.exp.rule)}</p><p><b>Typischer Fehler:</b> ${rich(q.exp.mistake)}</p><p><b>Tipp:</b> ${rich(q.exp.tip)}</p>`}
 h+=`<h2>Persönliche Zusammenfassung</h2>${summaryText(s).map(x=>`<p>${X(x)}</p>`).join('')}<table><tr><th>Kategorie</th><th>Punkte</th><th>Anteil</th></tr>${catStats(res,s.qs).map(x=>`<tr><td>${X(x.c.n)}</td><td>${fmtPts(x.pts)} / ${fmtPts(x.max)}</td><td><span style="color:${x.pct<60?CR:CG}"><b>${Math.round(x.pct)} %</b></span></td></tr>`).join('')}</table>`;
 return{src:h,imgs}}
TM.pdfBuild=pdfBuild;
async function downloadPdf(btn){const s=TM.getState();if(!s||!s.result)return;const old=btn.textContent;btn.disabled=true;btn.textContent='PDF wird erstellt …';
 try{const{src,imgs}=await pdfBuild(s);const blob=MP.build(src,imgs,{footer:'PseudoRithm · Testauswertung · '+s.id,noCover:true,title:'PseudoRithm Testauswertung '+s.id}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='PseudoRithm-Testergebnis-'+s.id+'.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);btn.textContent='✔ PDF heruntergeladen';setTimeout(()=>{btn.textContent=old;btn.disabled=false},2500)}
 catch(x){console.error(x);btn.textContent=old;btn.disabled=false;alert('Die PDF konnte nicht erstellt werden: '+x.message)}}
TM.updBtn=updBtn;
// Beim Laden: laufenden Test fortsetzen
function boot(){const b=$('#bTest');if(b)b.addEventListener('click',()=>TM.open());const s=TM.loadState();if(s&&s.status==='run'){if(Date.now()>=s.deadline)TM.open();else{TM.open()}}updBtn();setInterval(updBtn,1000)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
