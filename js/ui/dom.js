"use strict";
/**
 * DOM-Helfer
 *
 * K
 * ü
 * r
 * z
 * e
 * l
 *  
 * $
 *  
 * (
 * q
 * u
 * e
 * r
 * y
 * S
 * e
 * l
 * e
 * c
 * t
 * o
 * r
 * )
 *  
 * u
 * n
 * d
 *  
 * e
 * s
 * c
 *  
 * (
 * H
 * T
 * M
 * L
 * -
 * E
 * s
 * c
 * a
 * p
 * i
 * n
 * g
 * )
 * .
 */
const $=s=>document.querySelector(s),esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
