"use strict";
/**
 * Größenänderung der Bereiche
 *
 * V
 * e
 * r
 * s
 * c
 * h
 * i
 * e
 * b
 * b
 * a
 * r
 * e
 *  
 * T
 * r
 * e
 * n
 * n
 * l
 * i
 * n
 * i
 * e
 * n
 *  
 * (
 * S
 * p
 * l
 * i
 * t
 * t
 * e
 * r
 * )
 *  
 * m
 * i
 * t
 *  
 * g
 * e
 * s
 * p
 * e
 * i
 * c
 * h
 * e
 * r
 * t
 * e
 * m
 *  
 * L
 * a
 * y
 * o
 * u
 * t
 *  
 * (
 * „
 * p
 * r
 * -
 * l
 * a
 * y
 * o
 * u
 * t
 * “
 * )
 * .
 */
/* ===== Größenänderung der Bereiche (Splitter) ===== */
const LK='pr-layout';let LY={};try{LY=JSON.parse(localStorage.getItem(LK)||'{}')||{}}catch(_){LY={}}
/**
 * Speichert die Größen der Bereiche (localStorage „pr-layout“).
 */
function saveLY(){try{localStorage.setItem(LK,JSON.stringify(LY))}catch(_){}}
const RT=document.documentElement;
/**
 * Freier Platz der Editorspalte für die Größenbegrenzung der Panels.
 * @param {string} skip Panel, das nicht mitgezählt wird
 * @returns {number} Pixel
 */
function colFree(skip){const c=$('.col').clientHeight,g=e=>e.offsetParent?e.offsetHeight:0;
 return c-120-g($('#bar'))-g($('#prob'))-(skip==='jsp'?0:g($('#jsp')))-(skip==='cons'?0:g($('.cons')))-(g($('#spJ'))+g($('#spC')))}
const SPL=[
 {el:'#spS',k:'sw',v:'--sw',d:'x',sgn:1,cur:()=>$('#side').offsetWidth,lim:()=>[200,Math.min(680,$('main').clientWidth-340)]},
 {el:'#spJ',k:'jh',v:'--jh',d:'y',sgn:-1,cur:()=>$('#jsp').offsetHeight,lim:()=>[90,colFree('jsp')]},
 {el:'#spC',k:'ch',v:'--ch',d:'y',sgn:-1,cur:()=>$('.cons').offsetHeight,lim:()=>[100,colFree('cons')]},
 {el:'#spK',k:'c1',v:'--c1',d:'x',sgn:1,cur:()=>$('.cons .pane').offsetWidth,lim:()=>[170,$('.cons').clientWidth-170-6]}];
SPL.forEach(o=>{const el=$(o.el);let s0,z0;
 const cl=v=>{const[a,b]=o.lim();return Math.round(Math.max(a,Math.min(Math.max(a,b),v)))},set=px=>{RT.style.setProperty(o.v,px+'px');LY[o.k]=px};
 el.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(_){}s0=o.d==='x'?e.clientX:e.clientY;z0=o.cur();el.classList.add('sp-drag');document.body.classList.add('dragging',o.d==='x'?'dv':'dh')});
 el.addEventListener('pointermove',e=>{if(!el.classList.contains('sp-drag'))return;set(cl(z0+o.sgn*((o.d==='x'?e.clientX:e.clientY)-s0)))});
 const end=()=>{if(!el.classList.contains('sp-drag'))return;el.classList.remove('sp-drag');document.body.classList.remove('dragging','dv','dh');saveLY()};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('lostpointercapture',end);
 el.addEventListener('dblclick',()=>{RT.style.removeProperty(o.v);delete LY[o.k];saveLY()});
 el.addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[e.key];if(!k)return;e.preventDefault();set(cl(o.cur()+o.sgn*k*(e.shiftKey?60:20)));saveLY()});
 o.cl=cl;o.set=set});
/**
 * Begrenzt gespeicherte Größen nach einer Fenstergrößenänderung neu.
 */
function reclamp(){SPL.forEach(o=>{if(LY[o.k]==null)return;const v=o.cl(LY[o.k]);if(RT.style.getPropertyValue(o.v)!==v+'px')RT.style.setProperty(o.v,v+'px')})}
reclamp();if(window.ResizeObserver){const ro=new ResizeObserver(()=>reclamp());['.col','#jsp','#bar','#prob','main','.cons'].forEach(q=>ro.observe($(q)))}else addEventListener('resize',reclamp);





























