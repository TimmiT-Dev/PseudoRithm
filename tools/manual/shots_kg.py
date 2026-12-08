"""Screenshots fuer das Kapitel Probeklausur (shots/KG*.jpg). Aufruf: python3 shots_kg.py"""
import os,sys,subprocess
from playwright.sync_api import sync_playwright
from shots_test import BADGE
HERE=os.path.dirname(os.path.abspath(__file__));APP=sys.argv[1] if len(sys.argv)>1 else os.environ.get('PR_URL','http://localhost:8080/PseudoRithm/');OUT=os.path.join(HERE,'shots')
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':1400,'height':860},device_scale_factor=1.5,accept_downloads=True);pg=ctx.new_page()
    dls=[];pg.on('download',lambda d:dls.append(d));pg.goto(APP);pg.wait_for_timeout(500)
    pg.evaluate(BADGE,[('#bKlausur',1,'b'),('#bTest',2,'b')]);pg.screenshot(path=OUT+'/KG1_button.jpg',type='jpeg',quality=86,clip={'x':0,'y':0,'width':1400,'height':170});pg.evaluate("document.querySelectorAll('.mbadge').forEach(e=>e.remove())")
    pg.evaluate("KG_RUN(4242)");pg.wait_for_selector('#kgX',timeout=60000);pg.wait_for_timeout(1500)
    pg.screenshot(path=OUT+'/KG2_done.jpg',type='jpeg',quality=86)
    for d in dls:d.save_as('/tmp/kgm_'+('e' if 'Probe' in d.suggested_filename else 's')+'.pdf')
for k,pgn,f in [('e',1,'KG3_cover'),('e',12,'KG4_exam'),('s',14,'KG5_sol')]:
    subprocess.run(['pdftoppm','-r','75','-f',str(pgn),'-l',str(pgn),'-jpeg','-jpegopt','quality=85','/tmp/kgm_%s.pdf'%k,OUT+'/'+f],check=True)
    for fn in os.listdir(OUT):
        if fn.startswith(f+'-') and fn.endswith('.jpg'):os.replace(OUT+'/'+fn,OUT+'/'+f+'.jpg')
print('ok')
