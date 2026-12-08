"use strict";
/**
 * Code-Ansichten (JavaScript / Java)
 *
 * U
 * n
 * t
 * e
 * r
 * e
 * s
 *  
 * P
 * a
 * n
 * e
 * l
 *  
 * m
 * i
 * t
 *  
 * l
 * e
 * s
 * b
 * a
 * r
 * e
 * m
 *  
 * J
 * a
 * v
 * a
 * S
 * c
 * r
 * i
 * p
 * t
 *  
 * u
 * n
 * d
 *  
 * b
 * e
 * a
 * r
 * b
 * e
 * i
 * t
 * b
 * a
 * r
 * e
 * m
 *  
 * J
 * a
 * v
 * a
 *  
 * (
 * L
 * i
 * v
 * e
 * -
 * S
 * y
 * n
 * c
 * h
 * r
 * o
 * n
 * i
 * s
 * a
 * t
 * i
 * o
 * n
 * )
 * .
 */
/* ===== Code-Ansichten (JavaScript / Java), Beispiele, Info ===== */
let cur=null,view='js',panelOpen=false,activeView='pseudo',jNames=null,jLock=false,jTimer,lastJs='';
/**
 * Hebt JavaScript/Java-Code für die Anzeige farbig hervor.
 * @param {string} s Quelltext
 * @returns {string} HTML
 */
function hjs(s){let o='',p=0,m;const re=/(\/\/.*)|("(?:[^"\\]|\\.)*")|(\b\d+(?:\.\d+)?\b)|(\b(?:function|let|const|var|for|while|if|else|return|of|throw|new|do|public|private|static|final|void|int|double|boolean|char|long|class|import|null|true|false)\b)|(\b(?:Math|console|Error|Array|Arrays|List|ArrayList|String|Integer|System|Objects|IllegalStateException|Infinity)\b)|([A-Za-zÄÖÜäöüß_$][\wÄÖÜäöüß$]*(?=\())/g;
 while((m=re.exec(s))){o+=esc(s.slice(p,m.index))+`<span class="${m[1]?'cm':m[2]?'st':m[3]?'nu':m[4]?'kw':m[5]?'bi':'fn'}">${esc(m[0])}</span>`;p=re.lastIndex}return o+esc(s.slice(p))}
const jta=$('#jta');
/**
 * Aktualisiert die Hervorhebung des bearbeitbaren Java-Felds.
 */
function jhl(){$('#jhl').innerHTML=hjs(jta.value)+'\n'}
/**
 * Setzt den Java-Text und zeichnet die Hervorhebung.
 * @param {string} t
 */
function setJava(t){jta.value=t;jhl()}
/**
 * Parameterbeschreibungen des aktuell geladenen Beispiels (für Kommentare im erzeugten Code).
 */
function hintsFor(){return cur&&res&&res.entry&&cur.en===res.entry.name?cur.d:{}}
/**
 * Erzeugt JavaScript bzw. Java für das untere Panel neu (nur wenn das Panel offen ist).
 */
function renderCode(){if(!panelOpen||!res)return;const st=$('#cst');
 if(res.errs.length){$('#jsc').innerHTML='<span class="cm">// Erst die Syntaxfehler im Pseudocode beheben – dann erscheint hier der Code.</span>';st.textContent='⚠ Der Pseudocode enthält Syntaxfehler (siehe Problemliste).';st.className='bad';return}
 const o={d:hintsFor(),vals};
 if(view==='js'){try{const e=emit(res,'js',o);lastJs=e.text;$('#jsc').innerHTML=hjs(e.text);st.textContent='Nur-Lese-Ansicht · lauffähiges JavaScript (Node.js oder Browser-Konsole)';st.className=''}catch(x){st.textContent='⚠ '+x.message;st.className='bad'}}
 else if(!jLock){try{const e=emit(res,'java',o);jNames=e.names;setJava(e.text);st.textContent='✎ Bearbeitbar – Änderungen werden live in den Pseudocode übernommen. Kommentare werden nicht synchronisiert.';st.className=''}catch(x){jNames=null;setJava('// Java-Ansicht nicht verfügbar:\n// '+x.message);st.textContent='⚠ '+x.message;st.className='bad'}}}
/**
 * Liest den bearbeiteten Java-Code zurück und überträgt ihn als Pseudocode in den Editor.
 */
function syncFromJava(){const st=$('#cst');
 try{const gs=fromJava(jta.value,jNames),txt=toPseudo(gs),sc=ta.scrollTop;ta.value=txt;diag();ta.scrollTop=sc;sync();anSet(null);
  const bad=res.errs.length;st.textContent=bad?`⚠ Übernommen – der Pseudocode hat ${bad} Problem(e), siehe Problemliste.`:'✔ Live mit dem Pseudocode synchronisiert.';st.className=bad?'bad':'ok'}
 catch(x){st.textContent='⚠ '+(x instanceof JErr?x.message:'Java-Code nicht lesbar: '+x.message)+' – der Pseudocode bleibt unverändert.';st.className='bad'}}
/**
 * Aktualisiert Knöpfe, Reiter und Sichtbarkeit des Code-Panels.
 */
function syncPanel(){$('#jsp').classList.toggle('open',panelOpen);document.querySelectorAll('.ct').forEach(b=>b.classList.toggle('on',b.dataset.v===view));
 $('#cjs').style.display=view==='js'?'':'none';$('#cjv').style.display=view==='java'?'':'none';$('#bJs').classList.toggle('on',panelOpen&&view==='js');$('#bJava').classList.toggle('on',panelOpen&&view==='java');if(panelOpen)activeView=view}
/**
 * Öffnet/schließt das Code-Panel oder wechselt zwischen JavaScript und Java.
 * @param {"js"|"java"} v
 */
function toggleCode(v){if(panelOpen&&view===v)panelOpen=false;else{panelOpen=true;view=v}syncPanel();renderCode()}
$('#bJs').onclick=()=>toggleCode('js');$('#bJava').onclick=()=>toggleCode('java');$('#cls').onclick=()=>{panelOpen=false;syncPanel()};
document.querySelectorAll('.ct').forEach(b=>b.onclick=()=>{view=b.dataset.v;syncPanel();renderCode()});
$('#cpy').onclick=()=>{const t=view==='java'?jta.value:lastJs;if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>{$('#cst').textContent='✔ In die Zwischenablage kopiert.';$('#cst').className='ok'})};
jta.addEventListener('input',()=>{jhl();jLock=true;clearTimeout(jTimer);jTimer=setTimeout(syncFromJava,300)});
jta.addEventListener('scroll',()=>{$('#jhl').style.transform=`translate(${-jta.scrollLeft}px,${-jta.scrollTop}px)`});
jta.addEventListener('focus',()=>{activeView='java'});ta.addEventListener('focus',()=>{activeView='pseudo'});$('#cjs').addEventListener('click',()=>{activeView='js'});
jta.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();document.execCommand('insertText',false,'    ')}});
