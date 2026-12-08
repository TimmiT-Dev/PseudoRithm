"use strict";
/**
 * Beispiele-Menü
 *
 * K
 * a
 * t
 * e
 * g
 * o
 * r
 * i
 * e
 * n
 * ,
 *  
 * S
 * u
 * c
 * h
 * e
 *  
 * u
 * n
 * d
 *  
 * L
 * a
 * d
 * e
 * n
 *  
 * d
 * e
 * r
 *  
 * B
 * e
 * i
 * s
 * p
 * i
 * e
 * l
 * p
 * r
 * o
 * g
 * r
 * a
 * m
 * m
 * e
 *  
 * (
 * l
 * o
 * a
 * d
 * I
 * t
 * e
 * m
 * )
 * .
 */
/* ===== Beispiele ===== */
function exList(q=''){q=q.trim().toLowerCase();
 $('#exl').innerHTML=CATS.map(c=>{const its=c.items.filter(it=>!q||(it.n+' '+c.name+' '+(it.d.w||'')).toLowerCase().includes(q));if(!its.length)return'';const op=q||(cur&&c.items.includes(cur));
  return`<details class="cat"${op?' open':''}><summary><span>${c.icon} ${esc(c.name)}</span><small>${esc(c.desc)}</small><em>${its.length}</em></summary><div class="cgrid">${its.map(it=>`<button class="ex${it===cur?' on':''}" data-k="${esc(it.n)}"><b>${esc(it.n)}</b>${it.d.t?`<i>${esc(it.d.t[2])}</i>`:''}</button>`).join('')}</div></details>`}).join('')||'<p class="mu">Kein passendes Beispiel gefunden.</p>'}
/**
 * Zeigt/versteckt das Beispiele-Menü unter dem Knopf „Beispiele“.
 * @param {boolean} [show]
 */
function exToggle(show){const p=$('#exp');show=show===undefined?p.hidden:show;if(show){exList($('#exq').value);p.style.top=document.querySelector('header').getBoundingClientRect().bottom+4+'px';p.hidden=false;$('#exq').focus()}else p.hidden=true}
$('#bEx').onclick=e=>{e.stopPropagation();exToggle()};
document.addEventListener('click',e=>{const p=$('#exp');if(!p.hidden&&!p.contains(e.target))exToggle(false)});
$('#exq').oninput=e=>exList(e.target.value);
$('#exl').addEventListener('click',e=>{const b=e.target.closest('.ex');if(b){loadItem(EX[b.dataset.k]);exToggle(false)}});
/**
 * Lädt ein Beispiel in den Editor, setzt Eingaben und Animation zurück und führt die Analyse aus.
 * @param {{n:string,c:string,i:Object,d:Object}} it Beispieleintrag
 */
function loadItem(it){const r0=compile(it.c);it.en=r0.entry?r0.entry.name:null;cur=it;ta.value=it.c;vals={...it.i};barKey='';$('#bar').innerHTML='';$('#out').innerHTML='';anSet(null);tab('cx');jLock=false;diag()}
$('#bReset').onclick=()=>{if(confirm('Editor auf das Startbeispiel zurücksetzen?'))loadItem(EX['for-Schleife (Summe)'])};
