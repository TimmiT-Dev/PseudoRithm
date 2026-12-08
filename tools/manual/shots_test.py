"""Screenshots des Test-Modus fuer die Anleitung (schreibt nach shots/T*.jpg).
Aufruf: python3 shots_test.py [URL, z. B. http://localhost:8080/PseudoRithm/]"""
import sys, os
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
APP = sys.argv[1] if len(sys.argv) > 1 else os.environ.get('PR_URL','http://localhost:8080/PseudoRithm/')
OUT = os.path.join(HERE, 'shots')
FILL = r'''
(args)=>{const [i,mode]=args;const s=TM.getState();const q=s.qs[i];
 document.querySelector('[data-act=goto][data-i="'+i+'"]').click();
 const root=document.querySelector('#tmQ');
 const setv=(el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))};
 if(mode==='skip')return 'skip';
 for(const f of q.fields){
  if(f.k==='prog'){const ta=root.querySelector('#tmTa');setv(ta,mode==='right'?f.ref:f.starter+'    return 0\n');continue}
  const els=[...root.querySelectorAll('[data-f="'+f.id+'"]')];
  if(f.k==='num'){setv(els[0],mode==='right'?String(f.ans).replace('.',','):'9999')}
  else if(f.k==='arr'){setv(els[0],mode==='right'?f.ans.join(' , '):'1, 2')}
  else if(f.k==='txt'){setv(els[0],mode==='right'?f.ans.split('').join(' '):'ZZZ')}
  else if(f.k==='sel'){const wrong=f.opts.find(o=>o!==f.ans);els[0].value=mode==='right'?f.ans:wrong;els[0].dispatchEvent(new Event('change',{bubbles:true}))}
  else if(f.k==='rad'){const wrong=f.opts.find(o=>o!==f.ans);const t=els.find(e=>e.value===(mode==='right'?f.ans:wrong));t.click()}
  else if(f.k==='chk'){if(mode==='right'?f.ans:!f.ans)els[0].click()}
  else if(f.k==='line'){const ln=mode==='right'?f.ans[0]:(f.ans[0]+1)%(q.code.split('\n').length);root.querySelector('.tm-cl[data-i="'+ln+'"]').click()}
 }
 return 'ok'}
'''
BADGE = """(items)=>{document.querySelectorAll('.mbadge').forEach(e=>e.remove());items.forEach(([sel,n,pos])=>{const el=document.querySelector(sel);if(!el)return;const r=el.getBoundingClientRect();const b=document.createElement('div');b.className='mbadge';b.textContent=n;let x=r.left+6,y=r.top+6;if(pos==='tr'){x=r.right-30}else if(pos==='t'){x=r.left+r.width/2-12;y=r.top-12}else if(pos==='b'){x=r.left+r.width/2-12;y=r.bottom-14}else if(pos==='l'){x=r.left-12;y=r.top+r.height/2-12}else if(pos==='c'){x=r.left+r.width/2-12;y=r.top+r.height/2-12}b.style.cssText=`position:fixed;z-index:99999;left:${x}px;top:${y}px;width:24px;height:24px;border-radius:50%;background:#ff7a1a;color:#fff;font:700 13px system-ui;display:flex;align-items:center;justify-content:center`;document.body.appendChild(b)})}"""
WANT = ['pg-extrem','pc-luecken','pc-fehler','su-dfs','ba-traversal','lz-landau','ha-build','so-aufrufe']
def main():
    with sync_playwright() as p:
        b = p.chromium.launch(); ctx = b.new_context(viewport={'width': 1400, 'height': 860}, device_scale_factor=1.5)
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(APP); pg.wait_for_timeout(400)
        def shot(n): pg.screenshot(path=os.path.join(OUT, n + '.jpg'), type='jpeg', quality=86); print('shot', n)
        def mark(items): pg.evaluate(BADGE, items)
        def unmark(): pg.evaluate("document.querySelectorAll('.mbadge').forEach(e=>e.remove())")
        pg.click('#bInfo'); pg.wait_for_timeout(700)
        mark([('#pdfsec',1,'tr')]); shot('T0_info_pdf'); unmark(); pg.keyboard.press('Escape'); pg.wait_for_timeout(200)
        pg.screenshot(path=os.path.join(OUT,'T00_header.jpg'),type='jpeg',quality=86,clip={'x':0,'y':0,'width':1400,'height':60})
        pg.click('#bTest'); pg.wait_for_timeout(400)
        pg.click('[data-act=preset][data-p=calc]'); pg.wait_for_timeout(200)
        mark([('#tmName',1,'tr'),('[data-act=compose]',2,'t')]); shot('T1_setup'); unmark()
        pg.click('[data-act=compose]'); pg.wait_for_timeout(500); shot('T2_ready')
        pg.click('[data-act=begin]'); pg.wait_for_timeout(500)
        # Test mit gezielten Aufgabentypen bauen (Demo)
        pg.evaluate("""(w)=>{const TM_=window.TM;const ids=TM_.TYPES.map(t=>t.id);const pick=w.filter(x=>ids.includes(x));
          const rest=ids.filter(x=>!pick.includes(x));const qs=[];let i=0;
          pick.concat(rest.slice(0,10-pick.length)).forEach(id=>{const q=TM_.makeQ(id,1000+i*13);q.id='q'+(i++);qs.push(q)});
          TM_.newTest(qs,'Beispieltest Woche 1-6');}""", WANT)
        pg.reload(); pg.wait_for_timeout(900)
        st = pg.evaluate('TM.getState()'); types = [q['t'] for q in st['qs']]
        def go(t):
            if t not in types: return False
            i = types.index(t); pg.evaluate('i=>document.querySelector("[data-act=goto][data-i=\\""+i+"\\"]").click()', i); pg.wait_for_timeout(250); return True
        # Aufgaben beantworten (abwechselnd richtig/falsch)
        for i in range(len(types)):
            pg.evaluate(FILL_CALL, [i, 'right' if i % 3 != 1 else 'wrong'])
        pg.wait_for_timeout(300)
        if go('pg-extrem'): shot('T3_code')
        if go('pc-luecken'): shot('T4_luecken')
        if go('pc-fehler'): shot('T5_fehler')
        if go('su-dfs'): shot('T6_graph')
        pg.click('[data-act=flag]'); pg.wait_for_timeout(150)
        mark([('.tm-timer, #tmTimer',1,'b'),('[data-act=prev]',2,'t'),('[data-act=next]',3,'t'),('[data-act=flag]',4,'t'),('[data-act=submit]',5,'t')]); shot('T7_navigation'); unmark()
        pg.click('[data-act=submit]'); pg.wait_for_timeout(250); shot('T8_confirm'); pg.click('[data-act=mcancel]')
        pg.evaluate('(()=>{const s=TM.getState();s.deadline=Date.now()+1200;TM.saveState()})()')
        pg.wait_for_function('TM.getState().status==="done"', timeout=20000); pg.wait_for_timeout(1200)
        shot('T9_result')
        pg.evaluate('document.querySelector("#tmBodyR").scrollTo(0,1650)'); pg.wait_for_timeout(250); shot('T10_review')
        pg.evaluate('document.querySelector("#tmBodyR").scrollTo(0,1e5)'); pg.wait_for_timeout(250)
        print('errors:', errs); b.close()
    return errs
FILL_CALL = "(a)=>{const f=%s;return f(a)}" % FILL.strip()
if __name__ == '__main__':
    sys.exit(1 if main() else 0)
