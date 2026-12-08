"use strict";
/**
 * Grammatik
 *
 * B
 * e
 * s
 * c
 * h
 * r
 * e
 * i
 * b
 * u
 * n
 * g
 *  
 * d
 * e
 * r
 *  
 * P
 * s
 * e
 * u
 * d
 * o
 * c
 * o
 * d
 * e
 * -
 * G
 * r
 * a
 * m
 * m
 * a
 * t
 * i
 * k
 *  
 * f
 * ü
 * r
 *  
 * d
 * i
 * e
 *  
 * I
 * n
 * f
 * o
 * -
 * A
 * n
 * z
 * e
 * i
 * g
 * e
 *  
 * (
 * K
 * o
 * n
 * s
 * t
 * a
 * n
 * t
 * e
 *  
 * G
 * R
 * )
 * .
 */
const GR=`programm  = funktion { LEERZEILE funktion } ;
funktion  = [ "ALGORITHMUS" ] NAME "(" [ id {"," id} ] ")" NL block ;
block     = { anweisung NL } ;        (* Block = gleiche Einrückung *)
anweisung = zuweisung | "for" id "=" ausdr ("to"|"downto") ausdr NL INDENT block
          | "for" id "in" ausdr NL INDENT block
          | "while" ausdr NL INDENT block
          | "if" ausdr NL INDENT block { "else if" ausdr NL INDENT block } [ "else" NL INDENT block ]
          | "return" [ausdr] | ("print"|"AUSGABE") ausdr {"," ausdr} | aufruf ;
zuweisung = (id | id "[" ausdr "]") "=" ausdr ;
ausdr     = or ; or = and {"or" and} ; and = not {"and" not} ;
not       = ["not"] vergl ; vergl = summe [("="|"!="|"<"|"<="|">"|">=") summe] ;
summe     = produkt {("+"|"-") produkt} ; produkt = unär {("*"|"/"|"mod") unär} ;
unär      = ["-"] postfix ; postfix = prim {"[" ausdr "]"} ;
prim      = zahl | "text" | true | false | id | aufruf | "(" ausdr ")"
          | "(" ausdr {"," ausdr} ")" | "[" [ausdr {"," ausdr}] "]" ;
weitere   = "exchange" postfix "with" postfix | "error" ausdr
          | "let" id "[" a ":" b "]" {"and" id "[" a ":" b "]"} "be new arrays" ;
          "else" anweisung (einfache Anweisung in der else-Zeile) ;  print: Werte mit Komma oder Leerzeichen.
postfix   = prim { "[" ausdr "]" | "." id } ;   Konstanten: TRUE FALSE NIL
weitere2  = "repeat" NL INDENT block "until" ausdr | "sort" ausdr | "elseif" ausdr ;  Konstanten: ∞ DELETED
NAME in GROSSBUCHSTABEN darf "-" enthalten (MERGE-SORT, INSERT-23).
Kommentar: // …   Indizes: 0-basiert.`;
