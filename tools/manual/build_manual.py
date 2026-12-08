"""Erzeugt die Daten der PseudoRithm-Bedienungsanleitung neu.

Voraussetzung: Python 3, `pip install playwright pillow`, `playwright install chromium`, und die App läuft lokal
(`npm run start:pages` → http://localhost:8080/PseudoRithm/).

Aufruf (im Ordner tools/manual):  python3 build_manual.py [--no-shots] [URL]
Ablauf: 1) Screenshots der echten App (screenshots.py; mit --no-shots werden vorhandene Bilder in shots/ weiterverwendet)
        2) Text (CONTENT unten) und verkleinerte Bilder → data/manual-src.js und data/manual-images.js
        3) Die PDF-Datei docs/user-guide/PseudoRithm-Bedienungsanleitung.pdf wird im Browser mit derselben Funktion erzeugt wie beim Klick in der App.
Handbuchtext und Versionsnummer stehen in diesem Skript (CONTENT, VERSION)."""
import os, sys, base64, re, subprocess
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]
APP = ARGS[0] if ARGS else os.environ.get('PR_URL', 'http://localhost:8080/PseudoRithm/')
SH = os.path.join(HERE, 'shots')
VERSION = 'Version 25 · Dezember 2026'
if '--no-shots' not in sys.argv:
    subprocess.check_call([sys.executable, os.path.join(HERE, 'screenshots.py'), APP])

def img(n):
    return 'data:image/jpeg;base64,' + base64.b64encode(open(os.path.join(SH, n + '.jpg'), 'rb').read()).decode()
def fig(n, cap, w=100):
    return f'<figure style="width:{w}%"><img data-id="{n}"><figcaption>{cap}</figcaption></figure>'
def steps(*s):
    return '<ol class="steps">' + ''.join(f'<li>{x}</li>' for x in s) + '</ol>'
def tip(t, k='Tipp'):
    return f'<div class="note {k.lower()}"><b>{k}:</b> {t}</div>'
def legend(*items):
    return '<table class="leg">' + ''.join(f'<tr><td><span class="nb">{a}</span></td><td>{b}</td></tr>' for a, b in items) + '</table>'

CSS = """
@page{size:A4;margin:0}
*{box-sizing:border-box}
body{margin:0;font:10.4pt/1.55 Inter,system-ui,sans-serif;color:#1f2430}
h1{font-size:22pt;margin:0 0 4mm;color:#14213d}
h2{font-size:16pt;margin:9mm 0 3mm;color:#14213d;padding-bottom:2mm;border-bottom:2px solid #5aa9ff;break-after:avoid}
h2 .no{display:inline-block;background:#1a64c8;color:#fff;border-radius:6px;padding:0 8px;margin-right:8px;font-size:13pt}
h3{font-size:11.5pt;margin:5mm 0 1.5mm;color:#1a64c8;break-after:avoid}
p{margin:0 0 2.6mm}
code,.k{font-family:'DejaVu Sans Mono',monospace;font-size:9pt;background:#eef0f6;border-radius:3px;padding:0 3px;color:#7a3b8a}
pre{background:#1c1e26;color:#d9dce4;border-radius:8px;padding:3mm 4mm;font:8.8pt/1.5 'DejaVu Sans Mono',monospace;margin:2mm 0 3mm;break-inside:avoid;white-space:pre-wrap}
figure{margin:3mm auto 4mm;break-inside:avoid;text-align:center}
figure img{max-width:100%;max-height:118mm;width:auto;border:1px solid #cbd0dc;border-radius:8px;box-shadow:0 2px 10px #1b244022}
figcaption{font-size:8.6pt;color:#586075;margin-top:1.5mm}
.steps{counter-reset:s;list-style:none;padding:0;margin:2mm 0 3mm}
.steps li{counter-increment:s;position:relative;padding:2mm 3mm 2mm 11mm;margin-bottom:1.6mm;background:#f4f7fd;border-radius:8px;border:1px solid #dbe4f5;break-inside:avoid}
.steps li::before{content:counter(s);position:absolute;left:3mm;top:2mm;width:5.5mm;height:5.5mm;border-radius:50%;background:#1a64c8;color:#fff;font-weight:700;font-size:8.5pt;display:flex;align-items:center;justify-content:center}
.note{border-left:4px solid #5aa9ff;background:#eef5ff;border-radius:6px;padding:2mm 3.5mm;margin:3mm 0;break-inside:avoid}
.note.achtung{border-color:#e08a00;background:#fff5e0}.note.merke{border-color:#1a8647;background:#eaf8ef}
table{border-collapse:collapse;margin:2mm 0 4mm;width:100%;break-inside:avoid}
td,th{border:1px solid #cbd0dc;padding:1.4mm 2.5mm;text-align:left;vertical-align:top;font-size:9.4pt}th{background:#e6e9f2}
table.leg td{border:0;border-bottom:1px solid #e1e5ee;padding:1.2mm 2mm}table.leg td:first-child{width:9mm}
.nb{display:inline-flex;width:5.5mm;height:5.5mm;border-radius:50%;background:#ff7a1a;color:#fff;font-weight:700;font-size:8.5pt;align-items:center;justify-content:center}
.pb{break-before:page}
.cover{height:262mm;border-radius:14px;background:linear-gradient(150deg,#14172a 0%,#1c2540 55%,#1a64c8 140%);color:#e8ecf5;padding:22mm 18mm;position:relative;overflow:hidden}
.cover .logo{font-size:30pt;font-weight:800}.cover .logo b{color:#5aa9ff}
.cover h1{color:#fff;font-size:30pt;margin:48mm 0 4mm;line-height:1.15}.cover p{color:#b9c4dd;font-size:12.5pt;max-width:130mm}
.cover .by{position:absolute;left:18mm;bottom:16mm;font-size:10pt;color:#9fb0d4}.cover .ver{position:absolute;right:18mm;bottom:16mm;font-size:10pt;color:#9fb0d4}
.cover .deco{position:absolute;right:-30mm;top:-30mm;width:120mm;height:120mm;border-radius:50%;background:radial-gradient(circle,#5aa9ff55,transparent 70%)}
.toc{columns:2;column-gap:12mm;margin:3mm 0}.toc div{padding:1.2mm 0;border-bottom:1px dotted #cbd0dc;font-size:10pt}.toc b{color:#1a64c8;display:inline-block;width:8mm}
.two{display:grid;grid-template-columns:1fr 1fr;gap:5mm}.two figure{margin:2mm 0}
kbd{font:8.6pt 'DejaVu Sans Mono',monospace;background:#fff;border:1px solid #aeb6cc;border-bottom-width:2px;border-radius:4px;padding:0 4px}
"""

CONTENT = f"""
<div class="cover"><div class="deco"></div><div class="logo">Pseudo<b>Rithm</b></div>
<h1>Bedienungsanleitung</h1>
<p>Die Pseudocode-Lern-IDE: Schritt für Schritt vom ersten Programm bis zur Animation – mit Screenshots aus dem echten Programm.</p>
<div class="by">PseudoRithm wurde von Tim Seljunin entwickelt und dient als Interpreter für den Vorlesungs-Pseudocode.</div><div class="ver">{VERSION}</div></div>

<div class="pb"></div><h1>Inhalt</h1>
<div class="toc">
<div><b>1</b>Willkommen &amp; Überblick</div><div><b>2</b>Die Bereiche der Oberfläche</div><div><b>3</b>Dein erstes Programm</div><div><b>4</b>Der Editor</div>
<div><b>5</b>Konsole 1 – Programmausgabe</div><div><b>6</b>Konsole 2 – Komplexität</div><div><b>7</b>Das Lernmenü</div><div><b>8</b>Beispiele laden</div>
<div><b>9</b>Mit Pseudocode arbeiten</div><div><b>10</b>JavaScript- und Java-Ansicht</div><div><b>11</b>Code-Ansichten bearbeiten und synchronisieren</div><div><b>12</b>Animationen starten und verstehen</div>
<div><b>13</b>Animationen für Datenstrukturen</div><div><b>14</b>Die Statistik richtig lesen</div><div><b>15</b>Komplexität verstehen</div><div><b>16</b>Die Info-Buttons</div>
<div><b>17</b>Speichern und Öffnen (Strg/Cmd + S)</div><div><b>18</b>Heller und dunkler Modus</div><div><b>19</b>Bereiche in der Größe ändern</div><div><b>20</b>Der Prüfungsmodus „Test“</div><div><b>21</b>Den Test bearbeiten</div><div><b>22</b>Abgabe, Ergebnis und PDF</div><div><b>23</b>Algorithmus-Lernkarten: Überblick</div><div><b>24</b>Eine Lernkarte benutzen</div><div><b>25</b>Probeklausur generieren (PDF)</div><div><b>26</b>Tastenkürzel &amp; Hilfe bei Problemen</div></div>

<h2><span class="no">1</span>Willkommen &amp; Überblick</h2>
<p><b>PseudoRithm</b> ist ein Lernwerkzeug für die Pseudocode-Notation der Vorlesung Algorithmen und Datenstrukturen. Du schreibst Pseudocode wie auf den Folien, PseudoRithm prüft ihn, führt ihn <b>wirklich aus</b>, zeigt dir die Ausgabe, schätzt die Laufzeit (Big-O) und spielt den Ablauf als Animation ab. Dazu zeigt es dir denselben Algorithmus als lesbaren JavaScript- und Java-Code.</p>
<p>Alles läuft direkt im Browser – du brauchst keine Installation und keine Anmeldung. PseudoRithm ist als Website erreichbar (GitHub Pages) und lässt sich zusätzlich als <b>einzelne Offline-Datei</b> (<code>PseudoRithm-offline.html</code>) herunterladen, die ohne Internetverbindung per Doppelklick startet. Dein Code verlässt deinen Rechner nicht.</p>
{fig('01_overview','Abbildung 1 – Die Gesamtansicht von PseudoRithm mit den wichtigsten Bereichen.')}
{legend((1,'Kopfleiste mit allen Schaltflächen (z. B. <b>▶ Ausführen</b>)'),(2,'<b>Lernmenü</b> mit Lernkarten zur Notation'),(3,'<b>Editor</b> – hier schreibst du den Pseudocode'),(4,'<b>Eingabefelder</b> für die Parameter deines Algorithmus'),(5,'<b>Konsole 1</b> – Programmausgabe und Meldungen'),(6,'<b>Konsole 2</b> – Komplexität und Animation'),(7,'Schaltflächen für die <b>JavaScript-/Java-Ansicht</b>'))}

<h2><span class="no">2</span>Die Bereiche der Oberfläche</h2>
<p>Die Kopfleiste ist deine Schaltzentrale. Von links nach rechts:</p>
{fig('02_header','Abbildung 2 – Die Kopfleiste.')}
{legend((1,'<b>☰ Lernmenü</b> blendet die Lernkarten links ein oder aus.'),(2,'<b>▶ Ausführen</b> startet deinen Code (auch: <kbd>Strg</kbd>/<kbd>Cmd</kbd> + <kbd>Enter</kbd>).'),(3,'<b>📚 Beispiele</b> öffnet die Beispiele nach Kategorien.'),(4,'<b>↺ Zurücksetzen</b> lädt das Startbeispiel neu (vorher wirst du gefragt).'),(5,'<b>⬇ Speichern (.txt)</b> speichert deinen Code als Textdatei.'),(6,'<b>📂 Öffnen</b> lädt eine Textdatei in den Editor.'),(7,'<b>☀️/🌙</b> wechselt zwischen hellem und dunklem Modus.'),(8,'<b>i</b> öffnet die Erklärungen zum aktuellen Algorithmus.'),(9,'<b>{{ }} JavaScript</b> zeigt den Code als JavaScript.'),(10,'<b>☕ Java</b> zeigt den Code als Java.'))}

<h2><span class="no">3</span>Dein erstes Programm</h2>
<p>So kommst du in unter einer Minute zum ersten Ergebnis:</p>
{steps('Klicke in der Kopfleiste auf <b>📚 Beispiele</b> und öffne die Kategorie <b>Grundlagen</b>.','Wähle <b>for-Schleife (Summe)</b>. Der Code erscheint im Editor, darunter ein Eingabefeld für den Parameter <code>n</code>.','Trage bei <code>n</code> zum Beispiel <code>10</code> ein.','Klicke auf <b>▶ Ausführen</b>. In Konsole 1 erscheint die Rückgabe, in Konsole 2 die geschätzte Komplexität.')}
{fig('05_consoles','Abbildung 3 – Ergebnis nach dem Ausführen: Konsole 1 (1) zeigt Rückgabe und Meldungen, Konsole 2 (2) die Komplexität.')}
{tip('Mit <b>▶</b> im Animationsbereich (Konsole 2, Reiter „Animation“) kannst du den Code ebenfalls starten: Er wird dann zuerst ausgeführt und danach als Animation abgespielt.')}

<h2><span class="no">4</span>Der Editor</h2>
<p>Der Editor hebt Schlüsselwörter, Zahlen, Texte, Funktionsnamen und Kommentare farbig hervor und zeigt links die Zeilennummern.</p>
<ul><li><b>Einrückung:</b> Blöcke werden durch <b>4 Leerzeichen</b> gebildet. <kbd>Tab</kbd> fügt 4 Leerzeichen ein, <kbd>Enter</kbd> übernimmt die Einrückung der vorigen Zeile (nach <code>for</code>, <code>while</code>, <code>if</code>, <code>else</code> eine Stufe tiefer).</li>
<li><b>Live-Prüfung:</b> Während du tippst, prüft PseudoRithm den Code. Fehler werden rot unterstrichen, die Zeilennummer wird rot markiert und unter dem Editor erscheint eine Problemliste. Ein Klick auf einen Eintrag springt in die Zeile.</li>
<li><b>Sicherheit:</b> Code mit Syntaxfehlern wird nie gestartet. Endlosschleifen werden nach 3 Sekunden abgebrochen.</li></ul>
{fig('03_editor_errors','Abbildung 4 – Fehlerhafter Code: rote Wellenlinie, rote Zeilennummer und Problemliste (Beispiel „Syntaxfehler“).')}
<h3>Eingabefelder für Parameter</h3>
<p>Jeder Parameter in der ersten Zeile (z. B. <code>BUBBLESORT(A, n)</code>) bekommt automatisch ein Eingabefeld. Erlaubt sind Zahlen (<code>6</code>), Listen (<code>[5,2,4,6,1,3]</code>), Records (<code>{{"top":-1}}</code>) und Texte (<code>"Hallo"</code>). Bei ungültiger Eingabe erscheint eine verständliche Meldung.</p>
{fig('04_params','Abbildung 5 – Eingabefelder für A und n.',70)}

<h2><span class="no">5</span>Konsole 1 – Programmausgabe</h2>
<p>Hier erscheint alles, was dein Programm mit <code>print</code> ausgibt, außerdem die <b>Rückgabe</b> der Funktion, geänderte Arrays („Parameter A nach Ausführung: …“) sowie Fehlermeldungen:</p>
<ul><li><span style="color:#1a8647"><b>✔ grün</b></span> – erfolgreich beendet, mit Anzahl der Schleifendurchläufe.</li><li><span style="color:#d12d2c"><b>✖ rot</b></span> – Syntaxproblem, Laufzeitfehler (mit Zeilennummer), Zeitlimit oder ungültige Eingabe.</li></ul>
<p>Laufzeitfehler (z. B. Index außerhalb des Arrays, Division durch 0, <code>error "underflow"</code>) markieren zusätzlich die betroffene Zeile im Editor.</p>

<h2><span class="no">6</span>Konsole 2 – Komplexität</h2>
<p>Konsole 2 hat zwei Reiter: <b>Komplexität</b> und <b>Animation</b> (siehe Kapitel 12). Der Reiter „Komplexität“ zeigt die geschätzte Laufzeit in Big-O-Notation mit einer farbigen Markierung, wie sicher die Schätzung ist, und erklärt Zeile für Zeile, wie sie zustande kam.</p>
{fig('06_complexity','Abbildung 6 – Komplexitätsanzeige für Bubble Sort: O(n²), „sicher erkannt“, mit Begründung pro Schleife.')}
{tip('Die Komplexität ist eine <b>statische Näherung</b> aus der Struktur deines Codes – kein mathematischer Beweis. Mehr dazu in Kapitel 15.','Hinweis')}

<h2><span class="no">7</span>Das Lernmenü</h2>
<p>Das Lernmenü links ist ein Nachschlagewerk für die Notation. Jede <b>Lernkarte</b> erklärt ein Sprachelement (Variablen, Schleifen, Arrays, Records, Rekursion, <code>exchange</code>, <code>repeat … until</code> usw.) mit einem kurzen Beispiel.</p>
{steps('Blende das Menü mit <b>☰ Lernmenü</b> ein oder aus.','Tippe in das Suchfeld, z. B. <code>while</code>, <code>Array</code> oder <code>return</code>. Die Karten werden live gefiltert.','Setze den Cursor an die gewünschte Stelle im Editor und klicke <b>⤵ An Cursor einfügen</b>. Das Beispiel wird mit passender Einrückung eingefügt.','Am Ende des Menüs findest du die <b>Grammatik (EBNF)</b> der Sprache zum Aufklappen.')}
{fig('07_side','Abbildung 7 – Lernmenü mit Suche nach „while“.',46)}

<h2><span class="no">8</span>Beispiele laden</h2>
<p>Unter <b>📚 Beispiele</b> findest du alle Vorlesungsalgorithmen in acht Kategorien: Grundlagen, Sortieralgorithmen, Suchalgorithmen, Datenstrukturen, Graphalgorithmen, Rekursive Algorithmen, Dynamische Programmierung und Weitere Algorithmen. Hinter jedem Beispiel steht die geschätzte Komplexität. Die Kategorie <b>Dynamische Programmierung</b> enthält auch Binomialkoeffizient, Rucksack erschöpfend und die Matrixkette; unter <b>Graphalgorithmen</b> findest du Floyd-Warshall, Pfad ausgeben und die Transitive Hülle. Beim Floyd-Warshall-Beispiel steht die Zahl 99 in der Gewichtsmatrix für „keine Kante“ (∞).</p>
{fig('08_examples','Abbildung 8 – Beispiele nach Kategorien; das Suchfeld oben filtert alle Beispiele.')}
{steps('Klicke auf <b>📚 Beispiele</b>.','Öffne eine Kategorie per Klick oder tippe einen Suchbegriff (z. B. „Heap“).','Klicke auf ein Beispiel. Code und passende Standardeingaben werden geladen – dein bisheriger Text im Editor wird dabei ersetzt. <b>Speichere ihn vorher</b>, wenn du ihn behalten willst.')}

<h2><span class="no">9</span>Mit Pseudocode arbeiten</h2>
<p>Die wichtigsten Regeln auf einen Blick (ausführlich in den Lernkarten):</p>
<table><tr><th>Element</th><th>Schreibweise</th></tr>
<tr><td>Funktionskopf</td><td><code>NAME(a, b)</code> in der ersten Zeile; weitere Funktionen nach einer Leerzeile</td></tr>
<tr><td>Zuweisung &amp; Ausgabe</td><td><code>x = 5</code> · <code>print "Ergebnis:", x</code> · Kommentar mit <code>//</code></td></tr>
<tr><td>Bedingung</td><td><code>if</code> … <code>else if</code> / <code>elseif</code> … <code>else</code>; Vergleiche <code>=</code>, <code>≠</code>, <code>&lt;</code>, <code>≤</code>, <code>&gt;</code>, <code>≥</code> (auch <code>==</code>, <code>!=</code>)</td></tr>
<tr><td>Schleifen</td><td><code>for i = 1 to n</code> · <code>downto</code> · <code>for x in A</code> · <code>while …</code> · <code>repeat … until …</code></td></tr>
<tr><td>Arrays</td><td><code>A = [5, 2, 4]</code>, <code>A[0]</code>, <code>length(A)</code> – Index beginnt bei 0</td></tr>
<tr><td>Records</td><td><code>S.top = -1</code> – entsteht beim ersten Schreiben</td></tr>
<tr><td>Funktionen</td><td><code>return x</code>, Aufruf <code>NAME(args)</code>, Rekursion erlaubt</td></tr>
<tr><td>Tauschen</td><td><code>exchange A[i] with A[j]</code></td></tr>
<tr><td>Besondere Werte</td><td><code>NIL</code>, <code>TRUE</code>, <code>FALSE</code>, <code>∞</code>, <code>DELETED</code>, <code>error "Text"</code></td></tr>
<tr><td>Rechnen</td><td><code>+ − * / mod</code>, <code>and or not</code>, <code>sqrt floor ceil round abs min max log2</code></td></tr></table>
{tip('Beginne mit einem Beispiel und verändere es Schritt für Schritt – so siehst du sofort, was jede Änderung bewirkt. Variablen müssen erst zugewiesen werden, bevor du sie liest.')}

<h2><span class="no">10</span>JavaScript- und Java-Ansicht</h2>
<p>Mit <b>{{ }} JavaScript</b> und <b>☕ Java</b> (rechts in der Kopfleiste) öffnet sich unter dem Editor eine Code-Ansicht. Ein zweiter Klick auf dieselbe Schaltfläche (oder auf ✕) schließt sie. Die Reiter in der Ansicht wechseln zwischen JavaScript und Java.</p>
{fig('09_js','Abbildung 9 – JavaScript-Ansicht: lesbarer Code mit Kommentaren zu jeder Schleife (1); <b>⧉ Kopieren</b> (2) und ✕ (3).')}
<ul><li><b>JavaScript</b> ist eine Nur-Lese-Ansicht und lauffähig in Node.js oder in der Browser-Konsole.</li><li><b>Kopieren</b> legt den Code in die Zwischenablage.</li></ul>
{fig('10_java','Abbildung 10 – Java-Ansicht: bearbeitbar (1); die Statusanzeige (2) meldet, ob der Code verstanden wurde.')}

<h2><span class="no">11</span>Code-Ansichten bearbeiten und synchronisieren</h2>
<p>Die <b>Java-Ansicht ist editierbar</b>. Wenn du den Java-Text änderst, übersetzt PseudoRithm ihn live zurück in Pseudocode, und der Editor oben aktualisiert sich. Umgekehrt erzeugt jede Änderung im Pseudocode sofort neuen Java- und JavaScript-Code.</p>
{steps('Öffne <b>☕ Java</b>.','Ändere etwas im Java-Text, z. B. einen Vergleich oder eine Schleifengrenze.','Die Statusanzeige oben in der Ansicht zeigt, ob die Änderung übernommen wurde. Bei Erfolg erscheint der neue Pseudocode im Editor, Komplexität und Animation beziehen sich dann darauf.','Kann der Java-Text nicht gelesen werden, bleibt dein Pseudocode unverändert; die Statusanzeige nennt den Grund in roter Schrift.')}
{tip('Unterstützt wird die Java-Teilsprache, die PseudoRithm selbst erzeugt (Methoden, Schleifen, Arrays, einfache Klassen). Beliebige Java-Programme lassen sich nicht zurückübersetzen. Einzelne Beispiele (z. B. mit Records) haben keine Java-Ansicht.','Hinweis')}

<h2><span class="no">12</span>Animationen starten und verstehen</h2>
<p><b>Neu:</b> Führst du ein <b>unverändertes Beispiel</b> aus (Menü <b>Beispiele</b>), spielt der Reiter „Animation“ <b>genau die Animation der gleichnamigen Algorithmus-Lernkarte</b> ab: dieselben kompakten Schritte, dieselben Erklärtexte, dieselbe Darstellung (Balken, Bäume, Merge-Baum, Tabellen, Aufrufstapel, Zähler) – mit den Eingaben aus dem Eingabefeld des Editors. Sind diese Eingaben für die Kartendarstellung zu groß oder anders aufgebaut (z. B. Graphen als Matrix), zeigt die Animation das Standardbeispiel der Karte und weist in der Statuszeile darauf hin. Hast du den Code <b>verändert</b>, wird wie bisher dein eigener Ablauf aufgezeichnet und abgespielt – dann aber ebenfalls mit den Darstellungen der Lernkarten (Balken, Bäume, Stapel, Tabellen).</p>
<p>Im Reiter <b>Animation</b> von Konsole 2 siehst du, was dein Code wirklich getan hat. Der Ablauf: PseudoRithm führt den Code aus, protokolliert dabei jede Operation und spielt dieses Protokoll anschließend Schritt für Schritt ab.</p>
{fig('11_anim_controls','Abbildung 11 – Animation von Bubble Sort bei Schritt 9 von 24.')}
{legend((1,'<b>|◀◀</b> zurück zum Anfang'),(2,'<b>|◀</b> einen Schritt zurück'),(3,'<b>▶ / ⏸</b> Abspielen und Pause. Wurde der Code noch nicht ausgeführt, führt ▶ ihn <b>zuerst aus</b> und startet dann die Animation.'),(4,'<b>▶|</b> einen Schritt vor'),(5,'<b>▶▶|</b> zum Ende (letzter Schritt)'),(6,'<b>Regler</b> – springe an eine beliebige Stelle des Ablaufs'),(7,'<b>Geschwindigkeit</b>: langsam, normal, schnell, sehr schnell'),(8,'<b>Textzeile und Statistik</b> zum aktuellen Schritt'))}
<h3>Farben</h3>
<table><tr><th>Farbe</th><th>Bedeutung</th></tr><tr><td><b style="color:#a96b00">■ gelb</b></td><td>Vergleich zweier Werte (z. B. <code>A[j] &lt; A[j-1]</code>)</td></tr><tr><td><b style="color:#d12d2c">■ rot</b></td><td>Schreibzugriff, Vertauschung oder entnommenes Element</td></tr><tr><td><b style="color:#1a8647">■ grün</b></td><td>gefunden (Suchalgorithmen) bzw. neu hinzugefügt (Datenstrukturen)</td></tr></table>
{fig('11b_anim_search','Abbildung 12 – Suchalgorithmen: Am Ende wird das gefundene Element grün markiert.',80)}
{tip('Wenn du den Code änderst, wird die alte Animation verworfen – drücke danach erneut ▶.')}

<h2><span class="no">13</span>Animationen für Datenstrukturen</h2>
<p>Hat ein Beispiel keine Eingabe-Arrays, wählt PseudoRithm automatisch die passende Ansicht. Auch hier wird dein Code wirklich ausgeführt.</p>
<h3>Stack (Stapel)</h3>
<p>Senkrechte Blöcke, oben liegt das zuletzt abgelegte Element; <b>← Top</b> markiert die Spitze. Bei <code>PUSH</code> erscheint das neue Element grün, bei <code>POP</code> wird das entnommene rot gestrichelt angezeigt.</p>
{fig('12_stack','Abbildung 13 – Stack nach einem POP.',70)}
<h3>Queue (Warteschlange)</h3>
<p>Waagerechte Blöcke mit <b>Front</b> und <b>Rear</b>, darunter das zugrunde liegende Ringpuffer-Array mit <code>kopf</code> und <code>ende</code>. Das aktuelle Queue-Inhalt ist immer sichtbar.</p>
{fig('13_queue','Abbildung 14 – Queue nach drei ENQUEUE-Aufrufen.',70)}
<h3>Bäume (AVL, 2-3-Baum)</h3>
<p>Der Baum wird mit Knoten, Verbindungslinien und automatischem Layout gezeichnet und nach jedem Einfügen neu aufgebaut. Neue Knoten sind grün, umgehängte Knoten (Rotation bzw. Spaltung) rot. Beim AVL-Baum steht die Höhe <code>h</code> am Knoten.</p>
{fig('14_tree','Abbildung 15 – AVL-Baum nach allen Einfügungen.',85)}
{fig('14b_tree23','Abbildung 16 – 2-3-Baum: Knoten mit einem oder zwei Schlüsseln.',85)}
<h3>Hashing, Tabellen und Rekursion</h3>
<ul><li><b>Hash-Tabelle mit Verkettung:</b> jedes Fach ist eine Zeile mit seiner Kette.</li><li><b>Tabellen (dynamische Programmierung):</b> Felder und Tabellen füllen sich Schreibzugriff für Schreibzugriff; die zuletzt geschriebene Zelle ist rot.</li><li><b>Rekursion:</b> der Aufrufstapel zeigt jeden Aufruf mit seinen Argumenten und die Rückgabewerte.</li></ul>
<div class="two">{fig('15_chain','Abbildung 17 – Hash-Fächer.')}{fig('16_table','Abbildung 18 – Tabelle.')}</div>
{fig('17_callstack','Abbildung 19 – Aufrufstapel von FAK(5).',70)}

<h2><span class="no">14</span>Die Statistik richtig lesen</h2>
<p>Unter der Animation steht z. B. <code>Schritt 9/24 · Vergleiche: 5 · Vertauschungen: 4 · Schreibzugriffe: 0</code>. Die Zahlen zählen die Ereignisse <b>bis zum aktuellen Schritt</b>. Ziehst du den Regler ganz nach rechts, siehst du die Gesamtwerte des Laufs.</p>
<table><tr><th>Zahl</th><th>Bedeutung</th></tr><tr><td>Schritt k/n</td><td>aktuelles Ereignis von insgesamt n aufgezeichneten</td></tr><tr><td>Vergleiche</td><td>ausgewertete Bedingungen, an denen ein Element des Eingabe-Arrays beteiligt ist – egal ob wahr oder falsch</td></tr><tr><td>Vertauschungen</td><td>jedes <code>exchange … with …</code> zählt genau 1</td></tr><tr><td>Schreibzugriffe</td><td>Zuweisungen an Array-Elemente, z. B. <code>A[j+1] = A[j]</code></td></tr><tr><td>Aufrufe / Tiefe</td><td>bei Datenstrukturen und Rekursion: Anzahl der Funktionsaufrufe bzw. Rekursionstiefe</td></tr></table>
<p>Lesezugriffe werden nicht einzeln gezählt, sie färben nur die beteiligten Elemente gelb. Bei sehr langen Läufen endet die Aufzeichnung nach 20&nbsp;000 Ereignissen (Hinweis unter der Animation).</p>

<h2><span class="no">15</span>Komplexität verstehen</h2>
<p>Die <b>Komplexität</b> beschreibt, wie stark die Zahl der Rechenschritte wächst, wenn die Eingabe größer wird – nicht, wie viele Sekunden etwas dauert.</p>
<table><tr><th>Klasse</th><th>Wachstum</th><th>Beispiel</th></tr><tr><td>O(1)</td><td>konstant</td><td>Zugriff <code>A[i]</code></td></tr><tr><td>O(log n)</td><td>sehr langsam</td><td>Binäre Suche</td></tr><tr><td>O(n)</td><td>linear</td><td>Lineare Suche, Maximum</td></tr><tr><td>O(n log n)</td><td>fast linear</td><td>Merge-Sort</td></tr><tr><td>O(n²)</td><td>quadratisch</td><td>Bubble Sort, Insertion Sort</td></tr><tr><td>O(2ⁿ)</td><td>exponentiell</td><td>naive Rekursion (z. B. CUT-ROD)</td></tr></table>
<ul><li><b>Verschachtelte</b> Schleifen werden multipliziert, <b>aufeinanderfolgende</b> nur verglichen – der größte Term zählt.</li><li><b>Best, Average und Worst Case:</b> günstigster, durchschnittlicher und ungünstigster Fall. Die Anzeige in Konsole 2 nennt den Worst Case.</li><li>Die Markierung neben dem O(…) zeigt die Sicherheit: <i>sicher erkannt</i>, <i>begründete Schätzung</i> oder <i>unsicher</i>.</li></ul>
{tip('Im Info-Dialog (Kapitel 16) stehen unter „Gemessen mit deinen aktuellen Eingaben“ die tatsächlich gezählten Schleifendurchläufe – so kannst du Schätzung und Messung vergleichen.')}

<h2><span class="no">16</span>Die Info-Buttons</h2>
<p>Der runde <b>i</b>-Button in der Kopfleiste öffnet einen Dialog mit Erklärungen zum aktuell geladenen Algorithmus. Oben im Dialog findest du Sprungmarken:</p>
{fig('18_info','Abbildung 20 – Der Info-Dialog.')}
{legend((1,'<b>Eigener Abschnitt „Bedienungsanleitung als PDF“</b> – mit <b>⬇ PDF herunterladen</b> lädst du diese Anleitung als PDF-Datei herunter.'),(2,'<b>A · Zeitkomplexität</b>, <b>B · Speicher</b>, <b>C · Animation</b>, <b>D · Funktionsweise</b> – scrolle oder springe per Klick zum Abschnitt.'),(3,'<b>🕘 Versionsverlauf</b> und Hinweis zum Entwickler am Ende des Dialogs.'))}
<ul><li><b>A · Zeitkomplexität:</b> Ergebnis, Herleitung pro Zeile, Wachstumstabelle, Best/Average/Worst Case und deine Messung.</li><li><b>B · Speicher:</b> wie viel zusätzlicher Speicher benötigt wird.</li><li><b>C · Animation:</b> wie die Animation entsteht und was ihre Zahlen bedeuten.</li><li><b>D · Funktionsweise:</b> die Idee des Algorithmus und eine Erklärung deines Codes Zeile für Zeile.</li></ul>
<p>Schließen kannst du den Dialog mit ✕, mit <kbd>Esc</kbd> oder durch einen Klick neben den Dialog.</p>
<h3>Versionsverlauf</h3>
<p>Ganz unten im Info-Dialog steht die Zeile <b>🕘 Versionsverlauf</b>. Sie ist zugeklappt und stört nicht. Ein Klick darauf zeigt alle Versionen von der ersten bis zur aktuellen (neueste oben) mit einer kurzen Beschreibung, was sich jeweils geändert hat. Ein weiterer Klick klappt die Liste wieder zu.</p>
{fig('18c_info_versions','Abbildung 21 – Der aufgeklappte Versionsverlauf am Ende des Info-Dialogs.',70)}

<h2><span class="no">17</span>Speichern und Öffnen (Strg/Cmd + S)</h2>
<p>Alles, was du schreibst, kannst du als <b>.txt-Datei</b> sichern – inklusive aller Einrückungen.</p>
{steps('Klicke auf <b>⬇ Speichern (.txt)</b> oder drücke <kbd>Strg</kbd> + <kbd>S</kbd> (Mac: <kbd>Cmd</kbd> + <kbd>S</kbd>).','Die Datei wird heruntergeladen; Konsole 1 bestätigt mit „💾 … gespeichert als …“.','Zum Laden klickst du auf <b>📂 Öffnen</b> und wählst die .txt-Datei – der Inhalt erscheint im Editor und wird sofort geprüft.')}
{fig('19_save','Abbildung 22 – Speichern (1) und Bestätigung in Konsole 1 (2).')}
{tip('<kbd>Strg/Cmd + S</kbd> speichert immer die <b>aktive Ansicht</b>: Ist die Java- oder JavaScript-Ansicht geöffnet und aktiv, wird deren Code gespeichert, sonst der Pseudocode.')}

<h2><span class="no">18</span>Heller und dunkler Modus</h2>
<p>Der Knopf <b>☀️ / 🌙</b> direkt links neben dem Info-Button wechselt die Darstellung der gesamten Anwendung – Editor, Konsolen, Menüs, Code-Ansichten und Info-Dialog. Deine Wahl wird im Browser gespeichert und beim nächsten Start wiederhergestellt.</p>
{fig('20_light','Abbildung 23 – Der helle Modus (Umschalter bei 1).')}

<h2><span class="no">19</span>Bereiche in der Größe ändern</h2>
<p>Alle großen Bereiche lassen sich mit der Maus anpassen. Fahre über eine Trennlinie – der Mauszeiger ändert sich und die Linie leuchtet blau – und ziehe sie.</p>
{fig('21_resize','Abbildung 24 – Die vier Trennlinien.')}
{legend((1,'zwischen <b>Lernmenü</b> und Editor: Breite des Lernmenüs'),(2,'zwischen Editor und <b>Code-Ansicht</b> (JavaScript/Java): Höhe der Code-Ansicht'),(3,'zwischen Editor und <b>Konsolen</b>: Höhe der Konsolen'),(4,'zwischen <b>Konsole 1</b> und <b>Konsole 2</b>: Breitenverhältnis'))}
<ul><li><b>Doppelklick</b> auf eine Trennlinie setzt sie auf die Standardgröße zurück.</li><li>Mit der Tastatur: Trennlinie anwählen (<kbd>Tab</kbd>) und Pfeiltasten benutzen; mit <kbd>Shift</kbd> in größeren Schritten.</li><li>Es gibt Mindest- und Höchstgrößen – der Editor bleibt immer nutzbar, nichts überlappt.</li><li>Deine Größen bleiben beim nächsten Start erhalten und passen sich an die Fenstergröße an.</li></ul>

<h2><span class="no">20</span>Der Prüfungsmodus „Test“</h2>
<p>Mit dem Knopf <b>📝 Test</b> in der Kopfleiste öffnest du einen eigenen Prüfungsbereich: einen <b>30-Minuten-Test</b> mit zufällig zusammengestellten Aufgaben aus den Themen der Vorlesung (Woche 1–6) – plus kleinen Programmieraufgaben, die automatisch ausgewertet werden. Jeder Test ist anders, keine Aufgabe kommt doppelt vor.</p>
{fig('T00_header','Abbildung 25 – Der Knopf „Test“ in der Kopfleiste.')}
<h3>Test zusammenstellen</h3>
{fig('T1_setup','Abbildung 26 – Test zusammenstellen: Name (1), Start (2).',92)}
{steps('Wähle die <b>Aufgabentypen</b> aus: einzeln, ganze Themenbereiche oder alle. Typen ohne Haken kommen nicht vor.','Stelle mit <b>Gewicht ×1 bis ×3</b> ein, welche Typen häufiger vorkommen sollen – z. B. alles Wichtige für deine Schwächen.','Die <b>Schnellauswahl</b> setzt typische Kombinationen (z. B. „Mehr Programmieren“). Den <b>Notenschlüssel</b> kannst du einsehen und ändern.','Klicke auf <b>Test zusammenstellen</b> und danach auf <b>Test starten</b>. <b>Erst jetzt</b> beginnt der 30-Minuten-Countdown.')}
{tip('Die Zusammenstellung achtet auf eine sinnvolle Mischung aus leichten, mittleren und schweren Aufgaben und auf etwa 30 Minuten Bearbeitungszeit.')}

<h2><span class="no">21</span>Den Test bearbeiten</h2>
<p>Oben läuft immer sichtbar der Countdown. Links siehst du die <b>Aufgabenübersicht</b>: aktuelle, beantwortete, offene und zur Wiedervorlage markierte Aufgaben. Antworten werden <b>automatisch gespeichert</b> – auch ein Neuladen der Seite ändert weder deine Antworten noch die Restzeit.</p>
{fig('T7_navigation','Abbildung 27 – Countdown (1), Vorherige (2) / Nächste Aufgabe (3), Wiedervorlage (4), Abgeben (5).',92)}
<h3>Aufgabenarten</h3>
{fig('T3_code','Abbildung 28 – Programmieraufgabe: eigener Pseudocode mit Syntaxfarben; „Beispieltests ausführen“ prüft deine Lösung.',92)}
<p>Du programmierst in einem Editor mit Syntaxhervorhebung. Bewertet wird <b>nicht per Textvergleich</b>, sondern durch Ausführen deines Codes gegen versteckte Testfälle – jede logisch richtige Lösung zählt.</p>
{fig('T4_luecken','Abbildung 29 – Code ergänzen: Wähle für jede Lücke die passende Zeile.',92)}
{fig('T5_fehler','Abbildung 30 – Fehlersuche: Klicke die fehlerhafte Zeile an.',92)}
{fig('T6_graph','Abbildung 31 – Graph- und Baumaufgaben werden als Grafik gezeigt.',92)}

<h2><span class="no">22</span>Abgabe, Ergebnis und PDF</h2>
<p>Der Test endet auf drei Wegen: durch <b>Abgeben</b> (mit Sicherheitsabfrage), durch den <b>Ablauf der 30 Minuten</b> (automatische Abgabe, deine Antworten bleiben erhalten) oder durch Abgabe nach Rückfrage. Danach sind keine Änderungen mehr möglich.</p>
{fig('T8_confirm','Abbildung 32 – Vor der vorzeitigen Abgabe: Hinweis auf offene und markierte Aufgaben.',92)}
{fig('T9_result','Abbildung 33 – Ergebnis: Punkte, Prozent, Note, Zeit und Übersicht aller Aufgaben.',92)}
<p>Die Ergebnisseite zeigt Punkte, Prozent, richtig/teilweise/falsch/unbeantwortet, die benötigte Zeit und die Note nach einem <b>transparenten, einstellbaren Notenschlüssel</b> (kein offizieller Hochschulschlüssel). Jede Aufgabe lässt sich einzeln ansehen:</p>
{fig('T10_review','Abbildung 34 – Auswertung einer Aufgabe: deine Antwort, die richtige Lösung, Punkte und ein Lösungsweg Schritt für Schritt.',92)}
<ul><li><b>Falsche Antworten</b> sind rot, <b>richtige</b> grün, teilweise richtige zeigen die richtigen Teile.</li><li>Zu jeder Aufgabe gibt es Lösungsweg, Regel, typischen Fehler und einen Tipp für die Zukunft.</li><li>Wo eine automatische Bewertung unsicher sein kann (z. B. Programmieraufgaben), weist PseudoRithm darauf hin.</li></ul>
<h3>Ergebnis als PDF</h3>
<p>Mit <b>⬇ Testergebnis und Lösungen als PDF herunterladen</b> erhältst du ein PDF im PseudoRithm-Design: Test-ID, Datum, Dauer, Punkte, Note, Übersicht, alle Aufgaben mit deinen Antworten, Musterlösungen, rot markierten Fehlern, Erklärungen und einer persönlichen Zusammenfassung. Die Datei wird direkt im Browser erzeugt.</p>
{fig('T0_info_pdf','Abbildung 35 – Auch die Bedienungsanleitung hat im Info-Dialog einen eigenen Abschnitt mit PDF-Download (1).',92)}

<h2><span class="no">23</span>Algorithmus-Lernkarten: Überblick</h2>
<p>Ganz oben im Lernmenü steht die Karte <b>🎓 Algorithmen lernen</b>. Sie öffnet eine große Ansicht mit <b>44 interaktiven Lernkarten</b> – eine für jeden Vorlesungsalgorithmus aus den Beispielen von PseudoRithm (die einfachen Grundlagen-Beispiele wie Variable, if-else oder for-Schleife gibt es weiterhin im Menü „Beispiele“, aber nicht als Algorithmus-Lernkarte – sie werden im Bereich „Programmieren lernen“ erklärt, siehe unten). Direkt darunter folgt die zweite Karte <b>💻 Programmieren lernen</b>. Danach bleiben die bekannten <b>Pseudocode-Lernkarten</b> (Bausteine zum Einfügen) unverändert erhalten; eine Trennzeile macht den Unterschied klar.</p>
<p class="note"><b>Neu mit Vorlesung 8:</b> Zu <b>Binomialkoeffizient (Pascal)</b>, <b>Rucksack erschöpfend</b>, <b>Matrixkette (MATRIX-CHAIN-ORDER)</b>, <b>Klammerung ausgeben (PRINT-PARENS)</b>, <b>Floyd-Warshall</b>, <b>Pfad ausgeben (PRINT-PATH)</b> und <b>Transitive Hülle</b> gibt es jetzt Beispiele und Lernkarten. Bei Floyd-Warshall und der Transitiven Hülle siehst du einen <b>gerichteten Graphen mit Pfeilen</b> (bei Floyd-Warshall mit Kantengewichten). Kanten gibst du als <code>Start&gt;Ziel:Gewicht</code> ein, z. B. <code>0&gt;1:3</code>.</p>
{fig('LK1_entry','Abbildung 36 – Die Menükarte „Algorithmen lernen“ (1) mit Knopf (2); darunter die alten Pseudocode-Lernkarten (3).',92)}
<p>Die Übersicht ist nach Themen geordnet: Sortieren, Suchen &amp; Auswählen, Datenstrukturen, Graphen, Rekursion, Dynamische Programmierung und Weitere Algorithmen. Jede Kachel zeigt Name, einen Satz Erklärung und die Laufzeit.</p>
{fig('LK2_overview','Abbildung 37 – Übersicht: Suchfeld (1), Themenbereiche (2), eine Lernkarte (3).',92)}
{tip('Mit dem Suchfeld findest du eine Karte nach Name oder Stichwort. Mit den beiden Pfeiltasten rechts in der Kopfzeile einer Karte blätterst du zur vorherigen bzw. nächsten Karte; schneller geht es mit dem Auswahlfeld „Algorithmus“.')}
<h3>Woher stammen die Inhalte?</h3>
<p>Die Karten folgen den Vorlesungsfolien (Schreibweise Θ, lg, A[0 : i − 1], Schleifeninvarianten mit Initialisierung, Aufrechterhaltung, Terminierung). Einige Algorithmen kommen in den Folien nicht oder nur am Rande vor (z. B. Sieb des Eratosthenes, Münzwechsel, Rucksack, Fibonacci); dort beruhen die Erklärungen auf allgemeinem Algorithmenwissen, und die Karte weist darauf hin. Wo es für einen Algorithmus keine klassische Schleifeninvariante gibt (z. B. bei Rekursion), steht das ehrlich dabei – mit einer passenden Alternative.</p>

<h3>Der zweite Bereich: Programmieren lernen</h3>
<p>Nicht jeder kann schon programmieren. Darum gibt es unter „Algorithmen lernen“ die Karte <b>💻 Programmieren lernen</b> mit dem Text <i>„Lerne die Grundlagen des Programmierens und wie sie in dem Pseudo-Code umgesetzt werden.“</i> Sie richtet sich an Einsteiger:innen und erklärt alles mit einfachen Worten und kleinen Beispielen.</p>
{fig('PG1_entry','Abbildung 38 – Die zwei Menükarten: „Algorithmen lernen“ (1) und darunter „Programmieren lernen“ (2) mit Knopf (3).',92)}
<p>Es gibt <b>neun Karten</b>, am besten von oben nach unten: <b>Funktionen</b> (steht bewusst zuerst, denn schon die Kopfzeile jedes Beispiels ist eine Funktion; diese Karte hat keine Aufgaben) · <b>Ausgabe</b> · <b>Operatoren</b> (rechnen, vergleichen, and / or / not) · <b>Variablen &amp; Zuweisung</b> (mit den typischen Datentypen) · <b>Arrays</b> · <b>IF und Else</b> · <b>For-Schleife</b> · <b>While-Schleife</b> · <b>Rekursion</b>. Mit dem Knopf „🎓 Algorithmen lernen“ (2) wechselst du zurück zu den Algorithmen.</p>
{fig('PG2_overview','Abbildung 39 – Übersicht „Programmieren lernen“: die neun Themen (1) und der Wechsel zu den Algorithmen (2).',92)}
<p>Jede Karte sieht aus wie die Algorithmus-Karten (Auswahlfeld mit dem Kartennamen, Pfeiltasten, Abschnittsleiste) und hat vier Abschnitte (bei „Funktionen“ ohne den vierten):</p>
<ol><li><b>Was ist das?</b> – eine kurze Erklärung mit Alltagsvergleichen.</li><li><b>Am Beispiel erklärt</b> – ein kleines Programm mit Animation.</li><li><b>Pseudo-Code Notation</b> – wie man es im Pseudo-Code schreibt, als Tabelle.</li><li><b>Drei kleine Aufgaben</b> – mit aufklappbarer Lösung und Knöpfen für den Editor.</li></ol>
{fig('PG3_card','Abbildung 40 – Die Karte „Variablen &amp; Zuweisung“: Auswahlfeld mit dem Kartennamen (1) und die vier Abschnitte in der Leiste (2).',92)}
<p>Die <b>Animation</b> arbeitet das Beispiel Zeile für Zeile ab: Links ist die gerade ausgeführte Zeile markiert, rechts siehst du die <b>Variablen als Kisten</b> (Gelb = gerade geändert), bei Funktionen und Rekursion den <b>Aufrufstapel</b> und darunter die <b>Ausgabe</b>. Unter dem Bild erklärt ein Satz, was passiert. Mit |◀◀, |◀, ▶, ▶|, ▶▶| (zum Ende) und dem Regler steuerst du das Tempo selbst. Der Knopf „✏️ Beispiel im Editor ausprobieren“ öffnet das Beispiel im Editor und führt es aus.</p>
{fig('PG4_example','Abbildung 41 – Beispiel „Tauschen“: markierte Zeile (1), Variablen-Kisten und Ausgabe (2), Erklärung des Schritts (3).',92)}
<p>Bei den <b>Aufgaben</b> klickst du auf <b>„✏️ Im Editor lösen“</b>: Der Editor öffnet sich mit einer Vorlage und passenden Beispieleingaben. Du schreibst deinen Code und drückst <b>▶ Ausführen</b>. Hast du keine Idee, hilft der Tipp; die <b>Lösung</b> klappst du mit „🔓 Lösung anzeigen“ auf. Mit „▶ Lösung im Editor ausführen“ siehst du sie direkt laufen.</p>
{fig('PG5_task','Abbildung 42 – Eine Aufgabe: „Im Editor lösen“ (1) und aufklappbare Lösung (2).',92)}
{tip('Die Zahl der Algorithmus-Lernkarten bleibt bei 44. Die neun Programmieren-Karten werden getrennt gezählt und gibt es (noch) nicht als PDF-Download.')}

<h2><span class="no">24</span>Eine Lernkarte benutzen</h2>
<p>Jede Karte hat sechs Bereiche, die du oben in der Leiste direkt anspringst. Unwichtigeres lässt sich einklappen.</p>
{fig('LK3_card','Abbildung 43 – Bereich 1: Einfache Erklärung (links) und Animation mit eigenen Eingaben (rechts). Bereichsleiste (1), Eingabefeld (2), Zufallswerte (3), Schrittart Kompakt/Detail (4), Animation (5), Steuerung (6).',92)}
<h3>1 · Erklären und ausprobieren</h3>
<p>Links steht die Erklärung in einfachen Worten: <b>Was macht der Algorithmus?</b>, welches Problem er löst, die Grundidee, die Schritte, warum er funktioniert und was mit den Elementen passiert. Rechts änderst du die Eingabe (Zahlen, Suchwert, Baum-Schlüssel, Graph-Kanten …); die Animation und alle Beispiele rechnen sofort neu. Ungültige Eingaben werden in verständlichen Worten abgelehnt.</p>
{steps('<b>|◀◀</b> setzt zurück, <b>|◀</b> geht einen Schritt zurück, <b>▶</b> startet/pausiert, <b>▶|</b> geht einen Schritt weiter, <b>▶▶|</b> springt ans Ende.','Mit dem Schieberegler springst du zu jedem Schritt, mit „langsam / normal / schnell“ stellst du das Tempo ein – Schritte mit Pfeilen (Tausch, Suche, π-Tabelle) bleiben beim Abspielen immer so lange stehen wie bei „langsam“. Über der Animation stellst du mit <b>Kompakt / Detail</b> ein, ob ein Schritt einem ganzen Schleifendurchlauf oder jeder Einzeloperation entspricht. Bei den Zeichenkettensuchen (z. B. Horspool) scrollt die lange Text-Ansicht automatisch mit, damit das gerade verglichene Zeichen sichtbar bleibt.','<b>🎲 Zufällig</b> würfelt neue Eingaben, <b>↺ Standard</b> stellt das Beispiel der Vorlesung wieder her.')}
<h3>2 · Das Beispiel Schritt für Schritt</h3>
<p>Das Rechenbeispiel zeigt deine Eingabe als Tabelle – Zustand wie <code>⟨4, 1, 3⟩ → ⟨1, 4, 3⟩</code>, geänderte Stellen farbig markiert, dazu die Erklärung <b>warum</b> das passiert. <b>Ein Schritt entspricht einem sinnvollen Schleifendurchlauf</b> (bzw. einem Block des Algorithmus), nicht jeder einzelnen Mini-Operation: Bei Insertion Sort mit sechs Zahlen sind das <b>6 Schritte</b> statt 20 Einzeloperationen – je ein Schritt für das Einsortieren einer Zahl, mit allen Vergleichen und Verschiebungen dieses Durchlaufs als nummerierte Zeilen. Wie viele Schritte es gibt, hängt vom Algorithmus und von deiner Eingabe ab (Bubble Sort: ein Schritt je Durchgang, Münzwechsel: ein Schritt je Betrag, Floyd-Warshall: ein Schritt je Zwischenknoten k, Rekursion: ein Schritt je Aufruf bzw. Rückkehr).</p>
<p>Die Zeile des aktuellen Animationsschritts ist hervorgehoben; ein Klick auf eine Zeile springt die Animation dorthin. Animation, Tabelle und PDF-Export benutzen <b>dieselben Schritte</b> – es gibt nur eine Aufzeichnung. Über die beiden Schalter <b>Kompakt</b> und <b>Detail</b> direkt über der Animation (oder den Knopf über der Tabelle) schaltest du auf <b>Detail (Einzeloperationen)</b> um, wenn du jede einzelne Operation sehen möchtest. Am Ende stehen echte Statistiken (Vergleiche, Vertauschungen, Durchgänge …), die aus deinem Ablauf gezählt werden.</p>
{fig('LK4_calc','Abbildung 44 – Rechenbeispiel: aktueller Schritt (1) und Auswertung am Ende (2).',92)}
<h3>3 · Zeit- und Speicherkomplexität sowie In-Place</h3>
<p>Bester, durchschnittlicher und schlechtester Fall in Θ/O-Notation, dazu die einfache Herleitung („Wie kommt man darauf?“). Beim Speicher unterscheidet die Karte drei Dinge, genau wie die Vorlesung:</p>
<ul><li><b>Zusätzlicher Speicherbedarf</b> – der Speicher außer der Eingabe (Hilfsfelder, Tabellen, Aufrufstapel, einzelne Variablen).</li><li><b>Gesamter Speicher (Speicherkomplexität)</b> – die Eingabe mitgerechnet.</li><li><b>In-Place</b> – ein Verfahren arbeitet in place, wenn nur eine <i>konstante</i> Anzahl von Elementen außerhalb des Eingabefeldes gespeichert wird. Bei <b>jedem</b> Algorithmus steht ausdrücklich „In-Place“ oder „Nicht In-Place“ mit einer kurzen Begründung.</li></ul>
<p>Die Werte stehen an einer zentralen Stelle und folgen den Vorlesungsfolien, z. B.: Insertion Sort Θ(1) und in place; <b>Merge Sort Θ(n) und nicht in place</b> (die Hilfsfelder L und R); Quick Sort Θ(lg n) bis Θ(n) (Aufrufstapel) und in place; Counting Sort Θ(n + k), nicht in place.</p>
{fig('LK5_compl','Abbildung 45 – Komplexität mit Herleitung, Speicherbedarf und In-Place-Angabe (Merge Sort: nicht in place).',92)}
<h3>4 · Vor- und Nachteile, 5 · Schleifeninvariante</h3>
<p>Die Invariante steht erst <b>formal</b> (Initialisierung – Aufrechterhaltung – Terminierung) und dann <b>in einfachen Worten</b> mit einem Zahlenbeispiel. Beim Abspielen zeigt eine Box die Invariante für den aktuellen Schritt live.</p>
{fig('LK7_inv','Abbildung 46 – Schleifeninvariante formal und einfach.',92)}
<h3>6 · Pseudocode und Variablen</h3>
<p>Ganz unten steht der Pseudocode; die Zeile des aktuellen Animationsschritts ist markiert. Daneben erklärt eine Tabelle jede Variable und jedes Feld. Bei Datenstrukturen (Stack, Queue, Heap, Bäume, Hashing, Graph) kommt eine Tabelle mit den Operationen dazu.</p>
{fig('LK8_code','Abbildung 47 – Pseudocode mit Variablen; „Dieses Beispiel in den Editor laden“ (1) schließt die Karte und lädt den Code in den Editor (2), wo du ihn ausführen und verändern kannst.',92)}
<h3>Merge Sort in zwei Phasen</h3>
<p>Merge Sort wird als <b>Ebenen-Baum von oben nach unten</b> gezeigt. In <b>Phase 1 · Zerlegen</b> wird das Feld Ebene für Ebene in der Mitte geteilt; die zwei Hälften unter einem Teilfeld gehören zusammen (Verbindungslinien), bis nur noch Einzelelemente übrig sind. In <b>Phase 2 · Zusammenführen</b> werden die Teile von unten nach oben sortiert gemischt: Du siehst, welche Elemente verglichen werden (Hilfsfelder L und R mit Zeigern i und j), wohin das kleinere Element im Teilfeld gelegt wird und das sortierte Ergebnis (grün). Die <b>MERGE-Werkstatt</b> zeigt den zusätzlichen Speicher (nL + nR Plätze). Die MERGE-Aufrufe laufen in genau der Reihenfolge, in der der rekursive Code sie ausführt; weil die Zerlegung nicht von den Zahlen abhängt, wird sie vorab vollständig gezeigt.</p>
{fig('LK12_merge','Abbildung 48 – Merge Sort, Phase 2: Der Teil A[4:7] wird aus den Hilfsfeldern L und R zusammengeführt; die fertigen Teile sind grün.',92)}
<h3>Algorithmus wechseln und vergleichen</h3>
<p>Der <b>Name der geöffneten Lernkarte oben</b> ist selbst die Auswahl: Klicke auf den Namen (z. B. „Insertion Sort ▾“) und wähle einen anderen Algorithmus – ohne die Karte zu schließen. Ein zusätzliches Auswahlfeld gibt es nicht mehr; der Name zeigt immer, welche Lernkarte gerade offen ist. Erklärung, Animation, Schritte, Komplexität, In-Place-Angabe, Invariante und Pseudocode wechseln mit – Erklärung, Animation, Schritte, Komplexität, In-Place-Angabe, Invariante und Pseudocode wechseln mit. Daneben steht <b>vergleichen mit</b>: Wählst du dort einen zweiten Algorithmus, erscheinen beide <b>nebeneinander in gleich breiten Spalten</b>. Danach erscheint ein drittes Auswahlfeld <b>und</b> für einen dritten Algorithmus. Jede Spalte hat ihre eigene Eingabe, Animation, Schrittliste und Komplexität; die Bereichsleiste springt in allen Spalten gleichzeitig zum gewählten Bereich. „– kein Vergleich –“ schaltet zurück zur einzelnen Karte.</p>
{fig('LK13_header','Abbildung 49 – Kopfzeile einer Lernkarte: Name = Algorithmus-Auswahl (1), vergleichen mit (2), grüner Knopf „Herunterladen“ (3).',92)}
{fig('LK14_compare','Abbildung 50 – Vergleich von Selection, Insertion und Merge Sort in drei Spalten.',100)}
<h3>Lernkarte als PDF herunterladen</h3>
<p>Der grüne Knopf <b>⬇ Herunterladen</b> oben in der Karte (im Vergleich zusätzlich in jeder Spalte) erstellt ein PDF der geöffneten Karte – <b>kompakt auf höchstens 2 Seiten pro Karte</b>. Dafür wird die Seite im <b>Querformat (A4 quer)</b> in <b>drei Spalten</b> aufgeteilt, die wie in einer Zeitung nacheinander gefüllt werden. Die Animation steht als nummerierte Zustände <b>mit dem Bild links und dem Erklärtext rechts daneben</b> (dieselben kompakten Schritte wie in der Tabelle). Außerdem enthalten: Name, Erklärung, Darstellung, Zeit- und Speicherkomplexität, In-Place-Angabe, Vor- und Nachteile, Schleifeninvariante mit Erklärung, Pseudocode und Variablen. PseudoRithm wählt automatisch die größte Schrift, bei der die Karte noch auf 2 Seiten passt; bei sehr langen Abläufen (z. B. Rekursion mit über 30 Schritten) werden die Bilder entsprechend kleiner. Im Vergleich beginnt jede geöffnete Karte auf einer neuen Seite. Das PDF übernimmt den <b>hellen oder dunklen Modus</b> der App (Hintergrund, Textfarben, Hervorhebungen und Diagramme).</p>
{fig('LK15_pdf_light','Abbildung 51 – Lernkarte als PDF im hellen Modus: Querformat, drei Spalten, Animationsschritte mit Bild links und Text rechts (Seite 1 von 2).',96)}
{fig('LK16_pdf_dark','Abbildung 52 – Dasselbe im dunklen Modus.',96)}
<h3>Selection Sort: der Tausch Schritt für Schritt</h3>
<p>Selection Sort zeigt den Tausch bewusst Schritt für Schritt – auch in der kompakten Darstellung. Zuerst gibt es je Durchgang einen Schritt „suchen und picken“ (das Feld mit der gepickten kleinsten Zahl markiert und dem Satz „Die 1 (Platz 4) wird gepickt …“). Danach folgt der Tausch in <b>drei sichtbaren Schritten</b>: <b>① Herausnehmen</b> – beide Zahlen liegen oben „in der Hand“, ihre Plätze sind leer (gestrichelt). <b>② Über Kreuz tauschen</b> – die Zahlen wechseln die Seiten, die Pfeile kreuzen sich. <b>③ Einsetzen</b> – jede Zahl kommt in den Platz der anderen. Steht die gepickte Zahl schon richtig, entfällt der Tausch (nur ein Schritt).</p>
{fig('LK17_swap','Abbildung 53 – Selection Sort, Tausch Schritt 2 von 3: Die 1 und die 5 sind herausgenommen und wechseln über Kreuz die Seiten.',60)}
<h3>Gleiche Zahlen unterscheiden (4a, 4b)</h3>
<p>Bei allen Algorithmen mit einem Zahlenfeld (Sortieren, Suchen, Heap usw.) kannst du gleiche Zahlen unterscheidbar machen, indem du <b>Zahl und Buchstabe zusammen</b> eingibst, z. B. <code>5, 2, 4a, 4b, 1, 3</code>. Gibst du eine Zahl mehrfach ohne Buchstaben ein (z. B. zweimal oder dreimal die 4), nennt die Animation sie automatisch <b>4a, 4b, 4c …</b> in der Reihenfolge der Eingabe. So siehst du zum Beispiel, dass Selection Sort <b>nicht stabil</b> ist: Am Ende steht 4b vor 4a. Gerechnet und verglichen wird mit dem Zahlenwert; die Buchstaben dienen nur zum Wiedererkennen. (Bei der Duplikatsuche sind gleiche Zahlen gerade das Thema, dort gibt es keine Buchstaben.)</p>
{fig('LK18_selection_ab','Abbildung 54 – Selection Sort mit der Eingabe 5, 2, 4, 4, 1, 3: Die beiden Vieren heißen 4a und 4b.',60)}
<h3>Insertion Sort: Pfeile beim Einfügen</h3>
<p>Bei Insertion Sort zeigen kleine Pfeile, was beim Einsortieren passiert: <b>Rote Pfeile oben</b> zeigen, welche Zahlen einen Platz nach rechts rutschen. Ein <b>grüner Pfeil unten</b> zeigt, wohin die „in die Hand genommene“ Zahl (key) von ihrem alten Platz aus eingefügt wird. Die Farben der Felder bleiben wie bisher (blau/rot = bewegt, grün = fertig sortiert). Die Pfeile erscheinen in der Animation, in der Schritt-Tabelle und im PDF.</p>
{fig('LK19_insertion_arrows','Abbildung 55 – Insertion Sort, i = 5: Die Zahlen 6, 5 und 4 rutschen nach rechts (rote Pfeile oben), die 3 wird von Platz 5 nach Platz 2 eingefügt (grüner Pfeil unten).',60)}
<h3>Bubble Sort: Nachbarn und Pfeile</h3>
<p>Bei Bubble Sort sind die beiden Nachbarn, die gerade <b>verglichen</b> (und gegebenenfalls getauscht) werden, <b>cyan</b> gefärbt; fertig sortierte Plätze bleiben grün. Beim Tausch zeigen zwei Pfeile den Weg: Ein <b>roter Pfeil oben</b> für die Zahl, die nach hinten (rechts) wandert, ein <b>grüner Pfeil unten</b> für die Zahl, die nach vorn (links) wandert. Die beiden Zahlen <b>gleiten</b> in der Animation über diese Wege in das jeweils andere Feld. Die Pfeile eines Durchgangs bleiben stehen und sammeln sich bis zum Ende des Durchgangs – so siehst du, wie die kleinste Zahl Schritt für Schritt nach vorn „blubbert“. Im PDF stehen dieselben Pfeile (ohne Bewegung).</p>
{fig('LK20_bubble_arrows','Abbildung 56 – Bubble Sort: Cyan = verglichene Nachbarn, rote Pfeile oben = Zahlen wandern nach hinten, grüne Pfeile unten = die 1 wandert nach vorn.',60)}
<h3>Quick Sort: der Tausch bei PARTITION</h3>
<p>Auch bei Quick Sort siehst du jeden echten Tausch zweier Zahlen in <b>drei Schritten</b>, genau wie bei Selection Sort: <b>① Herausnehmen</b> – beide Zahlen liegen oben „in der Hand“ (rot und blau), ihre Plätze sind leer. <b>② Über Kreuz tauschen</b> – die Zahlen wechseln die Seiten, die Pfeile kreuzen sich. <b>③ Einsetzen</b> – jede Zahl kommt in den Platz der anderen. Der <b>Pivot</b> hat einen gelben Rahmen, bereits fertig platzierte Zahlen sind grün, Zahlen außerhalb des aktuellen Teilfelds sind abgeblendet. Das gilt für die Tausche in der Schleife und für den Tausch des Pivots am Ende von PARTITION. Ein „Tausch mit sich selbst“ bleibt ein einzelner Schritt. Zählwerte und Ergebnis sind unverändert.</p>
{fig('LK21_quick_swap','Abbildung 57 – Quick Sort, Tausch Schritt 1 von 3: Die 5 und die 2 sind herausgenommen, der Pivot 3 hat einen gelben Rahmen.',60)}
<h3>Quick Sort: Pivot, links, rechts, Mitte</h3>
<p>Die Karte erklärt Quick Sort jetzt so einfach wie auf einer Handnotiz: Der <b>Pivot</b> ist die letzte Zahl. Alles, was <b>≤ Pivot</b> ist, kommt nach <b>links</b>, alles <b>Größere</b> nach <b>rechts</b>, und der Pivot landet <b>in der Mitte</b> – dort ist er fertig. Danach macht man mit der linken und der rechten Seite dasselbe. Ein Beispiel mit ⟨5, 2, 4, 6, 1, 3⟩ steht Runde für Runde in einer kleinen Tabelle. In der Animation sind die Bereiche eingefärbt: <b>lila</b> = „≤ Pivot, kommt nach links“, <b>orange</b> = „größer, kommt nach rechts“, <b>blau</b> = Pivot, ohne Farbe = noch nicht angesehen; eine Legende steht unter dem Feld. Der Tausch bleibt bewusst in drei Schritten mit den Tausch-Pfeilen: Der Pseudocode vertauscht immer <b>zwei</b> Zahlen (<code>exchange</code>), er verschiebt nicht alle Zahlen gleichzeitig – die kleine Zahl kommt nach links, und die Zahl, die dort stand, wandert dafür nach rechts.</p>
{fig('LK25_quick_regions','Abbildung 58 – Quick Sort: lila = ≤ Pivot (kommt nach links), orange = größer (kommt nach rechts), blau = Pivot. Darüber stehen die Schalter Kompakt / Detail.',70)}
<h3>Heap: der Baum zum Feld</h3>
<p>Die drei Heap-Karten zeichnen den Baum jetzt wie in der Vorlesung: <b>Ebene für Ebene, von links nach rechts</b>. Platz 0 ist die Wurzel, dann folgen Platz 1 und 2, dann 3 bis 6 usw. Damit ist eindeutig, wer Kind von wem ist: Die Kinder von Platz <code>i</code> sind <code>2i+1</code> und <code>2i+2</code>, der Elternknoten ist <code>⌊(i − 1) / 2⌋</code>. Der gerade bearbeitete Knoten ist mit seinen Kindern durch <b>dicke blaue Linien</b> verbunden, und unter dem Baum steht die Rechnung (z. B. „i = 1 (Wert 14): linkes Kind = 2·1+1 = 3, rechtes Kind = 2·1+2 = 4“). Im Feld darunter trennen gestrichelte Linien die Ebenen. Die Erklärung der Karte „Heap aufbauen“ zeigt zusätzlich, wie aus der Tabelle (Platz i und A[i]) der Baum entsteht.</p>
{fig('LK26_heap_tree','Abbildung 59 – Heap aufbauen: Ebenen von links nach rechts, dicke Linien vom bearbeiteten Knoten zu seinen Kindern, darunter die Rechnung für die Plätze der Kinder.',70)}
<h3>AVL-Baum: Rotationen mit Pfeilen</h3>
<p>Bei der AVL-Karte gibt es vor jeder Drehung einen eigenen Schritt mit <b>drei nummerierten Pfeilen</b>: <b>①</b> (grün) das Kind steigt auf und nimmt den Platz des Knotens ein, <b>②</b> (rot) der Knoten sinkt ab und wird Kind des aufgestiegenen Knotens, <b>③</b> (orange, gestrichelt) ein Teilbaum wechselt den Elternknoten. Der Text erklärt, <b>warum</b> gedreht wird (Balancefaktor ±2; liegt der zu hohe Teil außen auf einer geraden Kette, genügt eine Rotation, liegt er innen – ein Knick –, braucht man zwei) und <b>wie</b> gedreht wird. Danach zeigt der Ergebnis-Schritt den Baum mit nachgerechneten Balancefaktoren. Das Tempo steht bei dieser Karte automatisch auf „langsam“.</p>
{fig('LK27_avl_rotation','Abbildung 60 – AVL-Baum, Doppelrotation Teil 1: Pfeil ① (grün) = das Kind steigt auf, ② (rot) = der Knoten sinkt ab, ③ (orange) = ein Teilbaum wird umgehängt. Darunter erklärt der Text Warum und Wie.',70)}
<h3>Quickselect: derselbe Tausch</h3>
<p>Quickselect benutzt dasselbe PARTITION. Darum siehst du auch dort jeden echten Tausch in <b>drei Schritten</b> (herausnehmen, über Kreuz tauschen, einsetzen) – mit gelb umrahmtem Pivot. Der Algorithmus, die Zählwerte und das Ergebnis bleiben unverändert.</p>
{fig('LK22_qsel_swap','Abbildung 61 – Quickselect, Tausch Schritt 2 von 3: Die 2 und die 5 wechseln über Kreuz die Plätze.',60)}
<h3>Knuth-Morris-Pratt: die π-Tabelle verstehen</h3>
<p>Die KMP-Karte erklärt zuerst in einfachen Worten, <b>was die π-Tabelle ist</b>: Für jede Stelle des Musters zählt sie, wie viele Buchstaben am <b>Anfang</b> und am <b>Ende</b> des Teilworts bis dahin genau gleich sind (kürzer als das ganze Teilwort). Beispiele: <code>ABBA</code> → ⟨0, 0, 0, 1⟩, <code>ABAB</code> → ⟨0, 0, 1, 2⟩ und Schritt für Schritt <code>ABABC</code> → ⟨0, 0, 1, 2, 0⟩. Danach folgt, wie man sie benutzt: Passt der nächste Buchstabe nicht, rechnet man <code>x = q − 1</code>, liest <code>y = π[x]</code> und setzt <code>q = y</code>.</p>
<p>Die Animation zeigt Text und Muster mit allen <b>Indizes</b>. Passt ein Vergleich nicht, werden beide Buchstaben <b>rot</b>. Dann folgt ein Schritt mit dem <b>Zugriff auf die π-Tabelle</b>: Ein roter Pfeil führt von der Fehlstelle zur Tabelle (darüber die Rechnung <b>q − 1 = x</b>), ein grüner Pfeil führt zurück zum Muster (<b>π[x] = y → q = y</b>). Im nächsten Schritt zeigt ein weiterer Pfeil, um wie viele Plätze das Muster nach rechts rückt. Die Marken <b>i</b> und <b>q</b> stehen an ihrer Stelle in der Animation, ihre Zahlenwerte außerdem darunter. Auch die Tabelle selbst wird mit denselben Pfeilen aufgebaut (dort heißen die Zähler q und k).</p>
{fig('LK23_kmp_lookup','Abbildung 62 – KMP: Fehlschlag (rot) und Zugriff auf die π-Tabelle mit Rechnung q − 1 = x und Rückpfeil π[x] = y.',70)}
{fig('LK24_kmp_shift','Abbildung 63 – KMP: Das Muster rückt nach rechts (Pfeil „alt → neu“), i bleibt gleich.',70)}
<h3>Beispiele für andere Darstellungen</h3>
{fig('LK9_avl','Abbildung 64 – AVL-Baum: Einfügen mit Balancefaktoren und Rotationen.',92)}
{fig('LK10_knap','Abbildung 65 – Rucksack: die Tabelle wird Feld für Feld gefüllt.',92)}
{fig('LK11_floyd','Abbildung 66 – Floyd-Warshall: gerichteter Graph mit Kantengewichten, Entfernungsmatrix D und Vorgängermatrix P.',70)}
<p>Je nach Algorithmus siehst du Balken, Zahlenfelder, Stapel, Aufrufstapel, Tabellen, Bäume, Graphen oder Hashtabellen. Sehr große Eingaben (mehr als 420 Schritte) werden mit einem Hinweis abgelehnt, damit die Darstellung übersichtlich bleibt.</p>

<h2><span class="no">25</span>Probeklausur generieren (PDF)</h2>
<p>Mit einem Klick erzeugt PseudoRithm eine <b>vollständige Probeklausur</b> im Stil der Nordakademie-Klausur und lädt <b>zwei PDF-Dateien</b> herunter: die <b>Probeklausur</b> und die zugehörige <b>Musterlösung</b>. Die Klausur trägt den Hinweis „Probeklausur“ und den Prüfer „Claude der Prof“ und ist keine offizielle Klausur.</p>
{fig('KG1_button','Abbildung 67 – Der Knopf „Klausur generieren“ (1) steht direkt neben „Test“ (2). Der Test bleibt unverändert.',92)}
<h3>So gehst du vor</h3>
<ol><li>Klicke oben in der Leiste auf <b>📄 Klausur generieren</b>.</li><li>Nach wenigen Sekunden startet der Download beider Dateien: <code>Probeklausur-AuD-…pdf</code> und <code>Musterloesung-AuD-…pdf</code>. Beide haben dieselbe Versionsnummer.</li><li>Im Fenster siehst du die Aufgabenliste mit den Punkten. Mit <b>Neue Klausur</b> bekommst du sofort eine andere Zusammenstellung.</li></ol>
<h3>Schwierigkeit und Version (im Ergebnisfenster)</h3>
<ul><li><b>Schwierigkeit</b>: „ausgewogen“, „leichter“ oder „schwerer“. Mit <b>⚙ Mit Einstellungen</b> wird eine neue Klausur in dieser Stufe erzeugt (leichter: mehr einfache Aufgaben, schwerer: mehr anspruchsvolle; die Summe bleibt 100).</li><li><b>Version</b>: Gib eine frühere Versionsnummer ein (bei „leichter“/„schwerer“ mit Endung <code>-L</code> bzw. <code>-S</code>), um genau dieselbe Klausur samt Musterlösung noch einmal zu erzeugen, z. B. zum Wiederholen oder Weitergeben.</li></ul>
<p class="note">Fragt dein Browser, ob er mehrere Dateien herunterladen darf, erlaube es. Wurde einer der beiden Downloads blockiert, kannst du ihn im Fenster erneut anklicken.</p>
{fig('KG2_done','Abbildung 68 – Das Fenster nach der Erstellung: beide Downloads, Aufgabenübersicht und Summe 100.',92)}
<h3>Was in der Klausur steckt</h3>
<ul><li><b>Genau 100 Punkte</b>, etwa 14 bis 16 Aufgaben, Bearbeitungszeit 90 Minuten (etwa eine Minute pro Punkt).</li><li>Die Aufgaben stammen aus den Wochen 1 bis 9 der Vorlesung (Grundlagen, Laufzeit, Sortieren, Heaps, Bäume, Hashing und Strings, Graphen, Greedy und dynamische Programmierung). Dazu kommen ein bis zwei <b>Test-Aufgaben</b> aus dem Test-Modus.</li><li>Die Vorlesung 8 ist vollständig abgedeckt: Memoisation und Bottom-up (Fibonacci), Rekursionsgleichung und Tabelle (Treppensteigen), Binomialkoeffizient, Stabzerlegung, Münzwechsel, 0-1-Rucksack, Matrizenkette sowie Floyd-Warshall und die transitive Hülle nach Warshall. Es kommen nur Themen vor, die in der Vorlesung behandelt wurden.</li><li>Zahlen, Felder, Graphen und Texte werden bei jeder Klausur neu erzeugt; es gibt keine doppelten Aufgaben.</li><li>Die Zeichnungen (Bäume, Graphen) sind so angeordnet, dass sich möglichst wenige Kanten kreuzen; jede Aufgabe füllt ihre Seite, damit man nicht ständig blättern muss.</li><li>Jede Aufgabe und jede Teilaufgabe zeigt ihre Punkte; es gibt viel Platz zum Schreiben und zwei Zusatzblätter am Ende.</li></ul>
{fig('KG3_cover','Abbildung 69 – Deckblatt der Probeklausur mit Namensfeldern und Punktetabelle.',70)}
{fig('KG4_exam','Abbildung 70 – Eine Aufgabe der Klausur mit Teilaufgaben, Punkten und Schreibplatz.',70)}
<h3>Die Musterlösung</h3>
<p>Die Musterlösung gehört genau zu der Klausur mit gleicher Versionsnummer und nutzt dieselben Zahlen. <b>Rot</b> sind die Lösungen, Ergebnisse und der korrekte Pseudocode; <b>grün</b> sind einfache Erklärungen, wie man auf die Lösung kommt und worauf man achten muss. Unter jeder Teilaufgabe steht die Punkteverteilung (Halbpunkte möglich).</p>
{fig('KG5_sol','Abbildung 71 – Musterlösung: Lösung rot, Erklärung grün, Punkteverteilung grau.',70)}
<p>Vor dem Download prüft PseudoRithm, dass die Summe genau 100 beträgt, die Teilpunkte aufgehen und beide PDFs vollständig sind.</p>

<h2><span class="no">26</span>Tastenkürzel &amp; Hilfe bei Problemen</h2>
<table><tr><th>Kürzel</th><th>Wirkung</th></tr><tr><td><kbd>Strg/Cmd</kbd> + <kbd>Enter</kbd></td><td>Code ausführen</td></tr><tr><td><kbd>Strg/Cmd</kbd> + <kbd>S</kbd></td><td>aktive Ansicht als .txt speichern</td></tr><tr><td><kbd>Tab</kbd></td><td>4 Leerzeichen einfügen</td></tr><tr><td><kbd>Enter</kbd></td><td>neue Zeile mit passender Einrückung</td></tr><tr><td><kbd>Esc</kbd></td><td>Info-Dialog schließen</td></tr></table>
<h3>Häufige Probleme</h3>
<table><tr><th>Problem</th><th>Lösung</th></tr>
<tr><td>„Nicht ausgeführt: Syntaxproblem(e)“</td><td>Klicke in der Problemliste auf den Eintrag – der Editor springt in die Zeile. Häufig: falsche Einrückung oder fehlendes <code>to</code>.</td></tr>
<tr><td>„Variable ist nicht deklariert“</td><td>Weise der Variablen einen Wert zu, bevor du sie liest.</td></tr>
<tr><td>„Zeitlimit von 3 s überschritten“</td><td>Vermutlich eine Endlosschleife – ändert sich die Variable in der <code>while</code>-Bedingung?</td></tr>
<tr><td>Keine Animation</td><td>Bei reinen Rechenbeispielen ohne Arrays oder Strukturen gibt es nichts abzuspielen. Beispiele mit Arrays, Stack, Queue, Bäumen, Tabellen oder Rekursion haben eine.</td></tr>
<tr><td>Eingabe „ungültig“</td><td>Erlaubt sind Zahlen, Listen <code>[1,2,3]</code>, Records <code>{{"a":1}}</code> und Texte in Anführungszeichen.</td></tr>
<tr><td>Download startet nicht</td><td>Erlaube Downloads für die Seite in deinem Browser und versuche es erneut.</td></tr></table>
<p style="margin-top:8mm;color:#586075;font-size:9pt">PseudoRithm wurde von Tim Seljunin entwickelt und dient als Interpreter für den Vorlesungs-Pseudocode.</p>
"""
# ---- Quelle (HTML-Text) + verkleinerte Screenshots in die App einbetten (kein PDF-Tool nötig, PDF entsteht im Browser)
from PIL import Image
import io, json
ids = sorted(set(re.findall(r'data-id="([^"]+)"', CONTENT)))
imgs = {}
for n in ids:
    im = Image.open(os.path.join(SH, n + '.jpg')).convert('RGB'); im.thumbnail((1150, 1150))
    bio = io.BytesIO(); im.save(bio, 'JPEG', quality=74, optimize=True, progressive=False)
    imgs[n] = base64.b64encode(bio.getvalue()).decode()
with open(os.path.join(REPO, 'data', 'manual-src.js'), 'w', encoding='utf-8') as f:
    f.write('/* Text der PDF-Bedienungsanleitung (einfaches HTML). Wird von tools/manual/build_manual.py erzeugt. */\nwindow.PR_MANUAL_SRC=' + json.dumps(CONTENT, ensure_ascii=False) + ';\n')
with open(os.path.join(REPO, 'data', 'manual-images.js'), 'w', encoding='utf-8') as f:
    f.write('/* Screenshots der PDF-Bedienungsanleitung (Base64-JPEG). Wird von tools/manual/build_manual.py erzeugt. */\nwindow.PR_MANUAL_IMGS=' + json.dumps(imgs) + ';\n')
print('Daten geschrieben:', len(ids), 'Bilder')
# PDF mit derselben Funktion erzeugen wie die App beim Klick (MP.build) – Datei in docs/user-guide
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(); pg.goto(APP); pg.wait_for_timeout(800)
    pg.add_script_tag(url=APP + 'data/manual-src.js?x=1'); pg.add_script_tag(url=APP + 'data/manual-images.js?x=1')
    b64 = pg.evaluate("""async()=>{const b=MP.build(window.PR_MANUAL_SRC,window.PR_MANUAL_IMGS);const buf=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<buf.length;i+=32768)s+=String.fromCharCode.apply(null,buf.subarray(i,i+32768));return btoa(s)}""")
    br.close()
out = os.path.join(REPO, 'docs', 'user-guide', 'PseudoRithm-Bedienungsanleitung.pdf')
os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'wb').write(base64.b64decode(b64)); print('PDF:', out, os.path.getsize(out) // 1024, 'KB')
