"use strict";
/**
 * Speichern, Öffnen, Tastenkürzel
 *
 * S
 * p
 * e
 * i
 * c
 * h
 * e
 * r
 * n
 *  
 * a
 * l
 * s
 *  
 * .
 * t
 * x
 * t
 * /
 * .
 * j
 * s
 * /
 * .
 * j
 * a
 * v
 * a
 * ,
 *  
 * Ö
 * f
 * f
 * n
 * e
 * n
 *  
 * u
 * n
 * d
 *  
 * D
 * r
 * a
 * g
 * -
 * a
 * n
 * d
 * -
 * d
 * r
 * o
 * p
 * ,
 *  
 * S
 * t
 * r
 * g
 * /
 * C
 * m
 * d
 * +
 * S
 *  
 * s
 * o
 * w
 * i
 * e
 *  
 * S
 * t
 * e
 * u
 * e
 * r
 * u
 * n
 * g
 *  
 * d
 * e
 * r
 *  
 * A
 * n
 * i
 * m
 * a
 * t
 * i
 * o
 * n
 * s
 * l
 * e
 * i
 * s
 * t
 * e
 * .
 */
/* ===== Speichern (Strg/Cmd + S) ===== */
function saveAny(){const nm=res&&res.entry&&res.entry.name!=='__main'?pascal(res.entry.name):'PseudoRithm';let txt=ta.value,fn=nm+'.txt',lab='Pseudocode';
 if(panelOpen&&activeView==='java'&&view==='java'){txt=jta.value;fn=nm+'_Java.txt';lab='Java-Code'}else if(panelOpen&&activeView==='js'&&view==='js'){txt=lastJs;fn=nm+'_JavaScript.txt';lab='JavaScript-Code'}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt.replace(/\r?\n/g,'\r\n')],{type:'text/plain;charset=utf-8'}));a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);log(`💾 ${lab} gespeichert als ${fn} (Einrückungen bleiben erhalten).`,'ok')}

document.querySelectorAll('.tb').forEach(b=>b.onclick=()=>tab(b.dataset.t));
$('#an').addEventListener('click',e=>{const a=e.target.dataset.a;if(!a)return;if(a==='pl')play();else{if(!tr)return;stop();go(a==='rst'?0:a==='end'?fc():a==='bk'?fr-1:fr+1)}});
$('#asl').oninput=e=>{stop();go(+e.target.value)};$('#spd').onchange=()=>{if(pt){stop();play()}};
/**
 * Speichert den Pseudocode als .txt (ältere Variante, derzeit ungenutzt; saveAny deckt den Fall ab).
 */
function saveTxt(){const n=(res&&res.entry&&res.entry.name!=='__main'?res.entry.name:'pseudorithm').toLowerCase().replace(/[^a-z0-9äöüß_-]+/g,'_'),
 a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ta.value.replace(/\r?\n/g,'\r\n')],{type:'text/plain;charset=utf-8'}));a.download=n+'.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);log('💾 Gespeichert als '+n+'.txt (Einrückungen bleiben erhalten).','ok')}
/**
 * Liest eine Textdatei in den Editor (Öffnen-Knopf oder Drag-and-drop).
 * @param {File} f
 */
function openFile(f){if(!f)return;const r=new FileReader();r.onload=()=>{ta.value=String(r.result).replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');barKey='';$('#bar').innerHTML='';$('#out').innerHTML='';anSet(null);tab('cx');diag();log('📂 Geöffnet: '+f.name,'ok')};r.onerror=()=>log('✖ Datei konnte nicht gelesen werden.','e');r.readAsText(f,'utf-8')}
$('#bSave').onclick=saveAny;$('#bOpen').onclick=()=>$('#fIn').click();
$('#fIn').onchange=e=>{openFile(e.target.files[0]);e.target.value=''};
ta.addEventListener('dragover',e=>e.preventDefault());ta.addEventListener('drop',e=>{if(e.dataTransfer.files.length){e.preventDefault();openFile(e.dataTransfer.files[0])}});
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&!e.altKey&&e.key.toLowerCase()==='s'){e.preventDefault();e.stopPropagation();saveAny()}},true);
