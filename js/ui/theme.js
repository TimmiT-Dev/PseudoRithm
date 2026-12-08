"use strict";
/**
 * Hell/Dunkel
 *
 * U
 * m
 * s
 * c
 * h
 * a
 * l
 * t
 * e
 * n
 *  
 * d
 * e
 * s
 *  
 * F
 * a
 * r
 * b
 * s
 * c
 * h
 * e
 * m
 * a
 * s
 *  
 * u
 * n
 * d
 *  
 * M
 * e
 * r
 * k
 * e
 * n
 *  
 * i
 * n
 *  
 * l
 * o
 * c
 * a
 * l
 * S
 * t
 * o
 * r
 * a
 * g
 * e
 *  
 * (
 * „
 * p
 * r
 * -
 * t
 * h
 * e
 * m
 * e
 * “
 * )
 * .
 */
/* ===== Hell/Dunkel ===== */
function setTheme(t,save){document.documentElement.setAttribute('data-theme',t);const b=$('#bTheme');b.textContent=t==='light'?'🌙':'☀️';b.title=t==='light'?'Zum dunklen Modus wechseln':'Zum hellen Modus wechseln';if(save)try{localStorage.setItem('pr-theme',t)}catch(_){}}
setTheme(document.documentElement.getAttribute('data-theme')==='light'?'light':'dark',false);
$('#bTheme').onclick=()=>setTheme(document.documentElement.getAttribute('data-theme')==='light'?'dark':'light',true);
