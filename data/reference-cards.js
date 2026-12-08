"use strict";
/**
 * Nachschlage-Karten
 *
 * K
 * a
 * r
 * t
 * e
 * n
 *  
 * d
 * e
 * r
 *  
 * S
 * e
 * i
 * t
 * e
 * n
 * l
 * e
 * i
 * s
 * t
 * e
 *  
 * „
 * L
 * e
 * r
 * n
 * m
 * e
 * n
 * ü
 *  
 * ·
 *  
 * N
 * a
 * c
 * h
 * s
 * c
 * h
 * l
 * a
 * g
 * e
 * w
 * e
 * r
 * k
 * “
 *  
 * (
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
 * B
 * a
 * u
 * s
 * t
 * e
 * i
 * n
 * e
 *  
 * z
 * u
 * m
 *  
 * E
 * i
 * n
 * f
 * ü
 * g
 * e
 * n
 * )
 * .
 */
const ALL=CATS.flatMap(c=>c.items.map(it=>Object.assign(it,{cat:c.name,catId:c.id}))),EX={};ALL.forEach(it=>EX[it.n]=it);
const C=[
{t:'Algorithmus-Kopf',d:'Erste Zeile: NAME(Parameter). Jeder Parameter bekommt automatisch ein Eingabefeld. Weitere Funktionen beginnen nach einer Leerzeile. Optional: ALGORITHMUS davor.',c:'SUMME(n)\nsumme = 0\nreturn summe'},
{t:'Variablen & Zuweisung',d:'Eine Variable entsteht durch die erste Zuweisung mit „=“. Vor der ersten Zuweisung darf sie nicht gelesen werden.',c:'x = 5\nname = "Ada"\nx = x + 1'},
{t:'Ausgabe',d:'print (oder AUSGABE) gibt einen oder mehrere, durch Komma getrennte Werte aus.',c:'print "Ergebnis:", x'},
{t:'Kommentar',d:'Alles hinter // bis zum Zeilenende wird ignoriert.',c:'// Das ist ein Kommentar'},
{t:'Bedingung (if)',d:'Der Block wird durch Einrückung (4 Leerzeichen) gebildet. Vergleich: = ≠ < ≤ > ≥ (auch !=, <=, >=).',c:'if x > 3\n    print "groß"'},
{t:'if-else',d:'else steht gleich eingerückt wie das zugehörige if. Mit else if lassen sich Fälle verketten.',c:'if x mod 2 = 0\n    print "gerade"\nelse\n    print "ungerade"'},
{t:'for-Schleife (Zählschleife)',d:'Läuft von a bis b einschließlich. Rückwärts mit downto.',c:'for i = 1 to n\n    print i'},
{t:'for-Schleife über Liste',d:'Durchläuft alle Elemente eines Arrays (oder einer Aufzählung in Klammern).',c:'for x in A\n    print x'},
{t:'while-Schleife',d:'Läuft, solange die Bedingung gilt. Die Bedingung muss sich im Block ändern, sonst droht eine Endlosschleife.',c:'while n > 1\n    n = floor(n / 2)'},
{t:'Funktion & Rückgabewert',d:'return beendet die Funktion und liefert einen Wert. Funktionen rufst du mit NAME(Argumente) auf.',c:'QUADRAT(x)\nreturn x * x'},
{t:'Arrays (Felder)',d:'Indizes beginnen bei 0. Eckige Klammern für Literale und Zugriff. length(A) liefert die Länge, ARRAY(n) ein Feld mit n Nullen.',c:'A = [5, 2, 4]\nA[0] = A[1] + 1\nprint length(A)'},
{t:'Operatoren',d:'Arithmetik: + − * / mod. Logik: and, or, not. Funktionen: sqrt, floor, ceil, round, abs, min, max, log2.',c:'r = (a + b) * 2 mod 3\nif a >= 0 and not b = 3\n    print floor(sqrt(r))'},
{t:'Rekursion',d:'Eine Funktion ruft sich selbst auf. Ohne Abbruchbedingung gibt es einen Rekursionsfehler.',c:'FAK(n)\nif n <= 1\n    return 1\nreturn n * FAK(n - 1)'},
{t:'Vertauschen (exchange)',d:'Tauscht zwei Feldelemente. Im Animations-Tab wird jeder Tausch sichtbar.',c:'exchange A[i] with A[j]'},
{t:'Attribute & Records',d:'Mit Punkt greifst du auf Attribute zu (S.top). Das Record entsteht beim ersten Schreiben; als Parameter ist JSON möglich: {"top":-1}.',c:'S.top = -1\nS.size = 4\nS[S.top + 1] = 42'},
{t:'NIL, TRUE, FALSE, error',d:'NIL = kein Wert (z. B. „nicht gefunden“). error stoppt das Programm mit einer Meldung (Überlauf/Unterlauf).',c:'if x = NIL\n    error "underflow"\nreturn FALSE'},
{t:'Neue Arrays (let … be new arrays)',d:'Legt leere Hilfsarrays an, wie in der Merge-Notation.',c:'let L[0:nL-1] and R[0:nR-1] be new arrays'},
{t:'else in einer Zeile',d:'Nach else darf eine einfache Anweisung in derselben Zeile stehen; weitere eingerückte Zeilen gehören dazu.',c:'if x < 0\n    return 0\nelse return x'},
{t:'repeat … until',d:'Der Block läuft mindestens einmal; am Ende steht until mit der Abbruchbedingung (gleich eingerückt wie repeat).',c:'i = 0\nrepeat\n    i = i + 1\nuntil i == 5'},
{t:'sort, elseif, ∞, DELETED',d:'sort A sortiert ein Array; elseif ist „else if“ in einem Wort; ∞ steht für unendlich (−∞ für minus unendlich); DELETED ist eine Markierung für gelöschte Tabelleneinträge.',c:'sort A\nq = -∞\nif x < 0\n    y = 0\nelseif x == 0\n    y = 1'}];
