"""Erzeugt echte Screenshots der PseudoRithm-App für die Bedienungsanleitung.
Aufruf: python3 screenshots.py [URL, z. B. http://localhost:8080/PseudoRithm/]"""
import sys, os
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
APP = sys.argv[1] if len(sys.argv) > 1 else os.environ.get('PR_URL','http://localhost:8080/PseudoRithm/')
OUT = os.path.join(HERE, 'shots'); os.makedirs(OUT, exist_ok=True)

BADGE_JS = """
(items)=>{document.querySelectorAll('.mbadge').forEach(e=>e.remove());
 items.forEach(([sel,n,pos])=>{const el=document.querySelector(sel);if(!el)return;const r=el.getBoundingClientRect();
  const b=document.createElement('div');b.className='mbadge';b.textContent=n;
  let x=r.left+6,y=r.top+6;
  if(pos==='tr'){x=r.right-30;y=r.top+6}else if(pos==='bl'){x=r.left+6;y=r.bottom-30}else if(pos==='c'){x=r.left+r.width/2-12;y=r.top+r.height/2-12}
  else if(pos==='t'){x=r.left+r.width/2-12;y=r.top-12}else if(pos==='b'){x=r.left+r.width/2-12;y=r.bottom-14}else if(pos==='l'){x=r.left-12;y=r.top+r.height/2-12}
  b.style.cssText=`position:fixed;left:${x}px;top:${y}px;width:24px;height:24px;border-radius:50%;background:#ff7a1a;color:#fff;font:700 13px system-ui;display:flex;align-items:center;justify-content:center;z-index:99999;box-shadow:0 0 0 2px #fff,0 2px 6px #0007;pointer-events:none`;
  document.body.appendChild(b)})}
"""
def main():
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(viewport={'width': 1400, 'height': 860}, device_scale_factor=1.5)
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(APP)
        def shot(name, clip=None, sel=None, full=False):
            path = os.path.join(OUT, name + '.jpg')
            if sel: pg.locator(sel).first.screenshot(path=path, type='jpeg', quality=86)
            else: pg.screenshot(path=path, type='jpeg', quality=86)
            print('shot', name)
        def mark(items): pg.evaluate(BADGE_JS, items)
        def unmark(): pg.evaluate("document.querySelectorAll('.mbadge').forEach(e=>e.remove())")
        def load(n): pg.evaluate('n=>loadItem(EX[n])', n); pg.wait_for_timeout(250)
        def runanim(frame=None):
            pg.click('.tb[data-t=an]'); pg.click('#apl'); pg.wait_for_function('tr!==null', timeout=8000)
            pg.evaluate('stop()')
            if frame is not None: pg.evaluate(f'go({frame}<0?fc()+({frame}):{frame})')
            pg.wait_for_timeout(300)

        # 1 Gesamtansicht
        load('Bubble Sort'); runanim(9)
        mark([('#bRun',1,'t'),('#side',2,'tr'),('.edbox',3,'tr'),('#bar',4,'tr'),('.cons .pane:first-child',5,'tr'),('.cons .pane:last-child',6,'tr'),('#bJs',7,'b')])
        shot('01_overview'); unmark()
        # 2 Kopfleiste
        mark([('#bMenu',1,'b'),('#bRun',2,'b'),('#bEx',3,'b'),('#bReset',4,'b'),('#bSave',5,'b'),('#bOpen',6,'b'),('#bTheme',7,'b'),('#bInfo',8,'b'),('#bJs',9,'b'),('#bJava',10,'b')])
        shot('02_header', sel='header'); unmark()
        # 3 Editor mit Fehlern
        load('Syntaxfehler (zum Üben)')
        pg.wait_for_timeout(300)
        pg.evaluate("document.querySelector('.cons').style.visibility='hidden'")
        shot('03_editor_errors', sel='.col'); pg.evaluate("document.querySelector('.cons').style.visibility=''")
        # 4 Eingabefelder
        load('Bubble Sort')
        shot('04_params', sel='#bar')
        # 5 Konsole 1 + Komplexitaet (ohne Animation)
        load('for-Schleife (Summe)'); pg.fill('#bar input[data-p=n]', '10'); pg.dispatch_event('#bar input[data-p=n]', 'input')
        pg.click('#bRun'); pg.wait_for_timeout(700)
        mark([('.cons .pane:first-child',1,'tr'),('#cx',2,'tr')])
        shot('05_consoles', sel='.cons'); unmark()
        # 6 Komplexitaet detailliert (Quicksort)
        load('Bubble Sort'); pg.click('#bRun'); pg.wait_for_timeout(700); pg.click('.tb[data-t=cx]'); pg.wait_for_timeout(200)
        shot('06_complexity', sel='.cons .pane:last-child')
        # 7 Lernmenue
        pg.fill('#q', 'while'); pg.wait_for_timeout(200)
        shot('07_side', sel='#side'); pg.fill('#q', '')
        # 8 Beispiele
        pg.click('#bEx'); pg.wait_for_timeout(300)
        pg.evaluate("document.querySelectorAll('#exl details')[1]&&(document.querySelectorAll('#exl details')[1].open=true)")
        pg.wait_for_timeout(200)
        shot('08_examples'); pg.keyboard.press('Escape'); pg.evaluate("document.querySelector('#exp').hidden=true")
        # 9/10 Code-Ansichten
        load('Bubble Sort'); pg.click('#bJs'); pg.wait_for_timeout(400)
        mark([('#cjs',1,'tr'),('#cpy',2,'b'),('#cls',3,'b')])
        shot('09_js'); unmark()
        pg.click('#bJava'); pg.wait_for_timeout(400)
        mark([('#cjv',1,'tr'),('#cst',2,'b')])
        shot('10_java'); unmark()
        pg.click('#cls')
        # 11 Animation Steuerung
        load('Bubble Sort'); runanim(9)
        mark([('[data-a=rst]',1,'t'),('[data-a=bk]',2,'t'),('#apl',3,'t'),('[data-a=fw]',4,'t'),('[data-a=end]',5,'t'),('#asl',6,'t'),('#spd',7,'t'),('#ans',8,'l')])
        shot('11_anim_controls', sel='.cons .pane:last-child'); unmark()
        load('Binäre Suche'); runanim(-1)
        shot('11b_anim_search', sel='.cons .pane:last-child')
        # Strukturen
        load('Stack (PUSH/POP)'); runanim(4); shot('12_stack', sel='.cons .pane:last-child')
        load('Queue (Ringpuffer)'); runanim(3); shot('13_queue', sel='.cons .pane:last-child')
        load('AVL-Baum (angepasst)'); pg.evaluate("document.documentElement.style.setProperty('--ch','460px')"); runanim(-1); shot('14_tree', sel='.cons .pane:last-child')
        load('2-3-Baum (angepasst)'); runanim(-1); shot('14b_tree23', sel='.cons .pane:last-child')
        load('Hashing mit Verkettung'); runanim(5); shot('15_chain', sel='.cons .pane:last-child')
        load('Stabzerlegung bottom-up'); runanim(-1); shot('16_table', sel='.cons .pane:last-child')
        load('Fakultät (Rekursion)'); runanim(4); shot('17_callstack', sel='.cons .pane:last-child')
        pg.evaluate("document.documentElement.style.removeProperty('--ch')")
        # Info
        load('Bubble Sort'); pg.click('#bInfo'); pg.wait_for_timeout(700)
        mark([('[data-manual]',1,'t'),('#dbody',2,'tr'),('.dfoot',3,'tr')])
        shot('18_info'); unmark()
        pg.evaluate("document.querySelector('#dbody').scrollTop=1e5"); pg.wait_for_timeout(300); shot('18b_info_bottom', sel='.dbox')
        pg.evaluate("document.querySelector('#vhist').open=true"); pg.wait_for_timeout(300); shot('18c_info_versions', sel='.dbox')
        pg.keyboard.press('Escape')
        # Speichern
        load('Bubble Sort'); pg.click('#bRun'); pg.wait_for_timeout(500)
        pg.focus('#ta')
        with pg.expect_download() as d: pg.keyboard.press('Control+s')
        pg.wait_for_timeout(400)
        mark([('#bSave',1,'b'),('.cons .pane:first-child',2,'tr')])
        shot('19_save'); unmark()
        # Hell/Dunkel
        pg.click('#bTheme'); pg.wait_for_timeout(300)
        load('Quicksort (mit PARTITION)'); runanim(8)
        mark([('#bTheme',1,'b')])
        shot('20_light'); unmark()
        pg.click('#bTheme')
        # Größen
        load('Bubble Sort'); pg.click('#bJs'); pg.wait_for_timeout(300)
        def drag(sel, dx, dy):
            bx = pg.locator(sel).bounding_box(); x, y = bx['x'] + bx['width'] / 2, bx['y'] + bx['height'] / 2
            pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move(x + dx, y + dy, steps=6); pg.mouse.up()
        drag('#spC', 0, -90); drag('#spS', 40, 0); drag('#spK', -70, 0)
        runanim(9)
        mark([('#spS',1,'c'),('#spJ',2,'c'),('#spC',3,'c'),('#spK',4,'c')])
        shot('21_resize'); unmark()
        print('errors:', errs)
        b.close()
    return errs
if __name__ == '__main__':
    sys.exit(1 if main() else 0)
