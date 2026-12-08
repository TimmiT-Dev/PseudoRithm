/* ===== Teil E1: Zusammenstellung, Zustand, Bewertung, Zeichnungen ===== */
(function(){'use strict';
const TM=window.TM,S=TM.S,TYPES=TM.TYPES,CATS=TM.CATS,RNG=TM.RNG;
const $q=(s,r)=>(r||document).querySelector(s);
const X=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
TM.X=X;
const rich=s=>X(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`(.+?)`/g,'<code>$1</code>');TM.rich=rich;
const DUR=30*60*1000,BUDGET=27.5,KEY_RUN='pr-test-run',KEY_CFG='pr-test-cfg',KEY_SCALE='pr-test-scale';
TM.DUR=DUR;
const TYPE_BY={};TYPES.forEach(t=>TYPE_BY[t.id]=t);TM.TYPE_BY=TYPE_BY;
const CAT_BY={};CATS.forEach(c=>CAT_BY[c.id]=c);TM.CAT_BY=CAT_BY;
// ---------- Aufgabe erzeugen ----------
function makeQ(typeId,seed){const t=TYPE_BY[typeId];for(let k=0;k<40;k++){const r=new RNG((seed+k*7919)>>>0);const q=t.gen(r);if(q){q.t=t.id;q.cat=t.cat;q.d=t.d;q.m=t.m;q.pts=t.pts;q.name=t.name;q.seed=seed;q.mode=q.mode||'frac';q.sig=sigOf(q);return q}}throw new Error('Aufgabentyp '+typeId+' lieferte keine Aufgabe')}
const ansKey=f=>f.k==='prog'?f.fname+f.tests.length:JSON.stringify(f.ans);
function sigOf(q){return q.t+'|'+q.intro+'|'+(q.code||'')+'|'+q.fields.map(f=>f.k+f.label+ansKey(f)).join('|')}
TM.makeQ=makeQ;
// ---------- Zusammenstellung ----------
const DIFFT={1:.3,2:.45,3:.25};
function compose(cfg,seed0){const rng=new RNG(seed0>>>0);const el=TYPES.filter(t=>cfg[t.id]&&cfg[t.id].on);if(!el.length)return null;
 let slots=[],chosen=[],time=0,cnt={1:0,2:0,3:0};const used=new Set();
 const addSlots=(extra)=>{el.forEach(t=>{const w=cfg[t.id].w||1;for(let i=0;i<w+extra;i++)slots.push({t,w,c:i})})};
 addSlots(0);let extra=0;
 const total=()=>cnt[1]+cnt[2]+cnt[3];
 for(let guard=0;guard<400;guard++){
  if(time>=BUDGET-1)break;
  let cand=slots.filter(s=>time+s.t.m<=BUDGET+1.5);
  if(!cand.length){if(slots.length===0&&extra<2&&time<BUDGET-4){extra++;addSlots(1);continue}break}
  // Gewichte: Nutzergewicht × Schwierigkeitsausgleich × Zahl der bereits gewählten Aufgaben dieses Typs
  const n=Math.max(1,total()),wts=cand.map(s=>{const dev=DIFFT[s.t.d]-cnt[s.t.d]/n,f=Math.max(.35,Math.min(2.5,1+2.2*dev)),dup=chosen.filter(c=>c.t===s.t.id).length;return s.w*f/(1+dup*.6)});
  let x=rng.n()*wts.reduce((a,b)=>a+b,0),i=0;for(;i<wts.length-1;i++){x-=wts[i];if(x<=0)break}
  const s=cand[i];slots.splice(slots.indexOf(s),1);
  let q=null;for(let k=0;k<30;k++){const c=makeQ(s.t.id,(rng.n()*4294967296)>>>0);if(!used.has(c.sig)){q=c;break}}
  if(!q)continue;used.add(q.sig);chosen.push(q);time+=q.m;cnt[q.d]++;
  if(!slots.length&&time<BUDGET-3&&extra<2){extra++;addSlots(1)}}
 // zu kurz? (nur wenige Typen gewählt) – weitere Aufgaben mit anderen Varianten ergänzen
 for(let g=0;g<60&&time<BUDGET-2.5&&chosen.length<20;g++){const t=rng.p(el.filter(t=>time+t.m<=BUDGET+1.5));if(!t)break;const q=makeQ(t.id,(rng.n()*4294967296)>>>0);if(used.has(q.sig))continue;used.add(q.sig);chosen.push(q);time+=q.m;cnt[q.d]++}
 const co={};CATS.forEach((c,i)=>co[c.id]=i);
 chosen.sort((a,b)=>co[a.cat]-co[b.cat]||a.d-b.d||a.m-b.m);chosen.forEach((q,i)=>{q.id='q'+(i+1)});
 return chosen}
TM.compose=compose;
// ---------- Notenschlüssel ----------
const DEF_SCALE=[[95,1.0],[90,1.3],[85,1.7],[80,2.0],[75,2.3],[70,2.7],[65,3.0],[60,3.3],[55,3.7],[50,4.0],[0,5.0]];
TM.DEF_SCALE=DEF_SCALE;
const GTXT=g=>g<=1.5?'sehr gut':g<=2.5?'gut':g<=3.5?'befriedigend':g<=4.0?'ausreichend':'nicht ausreichend';
TM.gradeText=GTXT;TM.fg=g=>g.toFixed(1).replace('.',',');
function gradeFor(pct,scale){scale=(scale||DEF_SCALE).slice().sort((a,b)=>b[0]-a[0]);for(const[m,g]of scale)if(pct+1e-9>=m)return g;return 5.0}
TM.gradeFor=gradeFor;
function loadScale(){try{const s=JSON.parse(localStorage.getItem(KEY_SCALE)||'null');if(Array.isArray(s)&&s.length>=2&&s.every(x=>Array.isArray(x)&&isFinite(x[0])&&isFinite(x[1])))return s}catch(_){}return DEF_SCALE.map(x=>x.slice())}
function saveScale(s){try{localStorage.setItem(KEY_SCALE,JSON.stringify(s))}catch(_){}}
TM.loadScale=loadScale;TM.saveScale=saveScale;
function loadCfg(){let c={};try{c=JSON.parse(localStorage.getItem(KEY_CFG)||'{}')||{}}catch(_){}const o={};TYPES.forEach(t=>{const x=c[t.id];o[t.id]={on:x?x.on!==false:true,w:x&&[1,2,3].includes(x.w)?x.w:1}});return o}
function saveCfg(c){try{localStorage.setItem(KEY_CFG,JSON.stringify(c))}catch(_){}}
TM.loadCfg=loadCfg;TM.saveCfg=saveCfg;
// ---------- Zustand (reload-sicher) ----------
let state=null;TM.getState=()=>state;
function loadState(){try{const s=JSON.parse(localStorage.getItem(KEY_RUN)||'null');if(s&&s.v===1&&Array.isArray(s.qs))return s}catch(_){}return null}
let saveFail=false;
function saveState(){if(!state)return true;try{localStorage.setItem(KEY_RUN,JSON.stringify(state));saveFail=false;return true}catch(_){saveFail=true;return false}}
TM.loadState=()=>{state=loadState();return state};TM.saveState=saveState;TM.setState=s=>{state=s};TM.saveFailed=()=>saveFail;
TM.clearState=()=>{state=null;try{localStorage.removeItem(KEY_RUN)}catch(_){}};
function newId(){const d=new Date(),p=n=>String(n).padStart(2,'0');return 'T'+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'-'+Math.floor(Math.random()*36**4).toString(36).toUpperCase().padStart(4,'0')}
TM.newTest=(qs,name,scale)=>{const now=Date.now();state={v:1,id:newId(),name:name||'PseudoRithm-Test',created:now,startTs:now,deadline:now+DUR,dur:DUR,qs,ans:{},flags:{},cur:0,status:'run',scale:scale||DEF_SCALE,endTs:null,endReason:null,result:null};qs.forEach(q=>{state.ans[q.id]={}});saveState();return state};
// ---------- Antworten prüfen ----------
const MINUS=/[−–—]/g;
function parseNum(v){if(v===undefined||v===null)return NaN;let s=String(v).trim().replace(MINUS,'-').replace(/[\s  ']/g,'');if(!s)return NaN;
 if(/^[-+]?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))s=s.replace(/\./g,'').replace(',','.');else if(/^[-+]?\d+,\d+$/.test(s))s=s.replace(',','.');else if(/^[-+]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s))s=s.replace(/,/g,'');
 if(!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(s))return NaN;return parseFloat(s)}
TM.parseNum=parseNum;
function parseArr(v){if(v===undefined||v===null)return[];const m=String(v).replace(MINUS,'-').match(/-?\d+(?:[.,]\d+)?/g);return m?m.map(x=>parseFloat(x.replace(',','.'))):[]}
function normTxt(s,mode){s=String(s||'').toUpperCase();if(mode==='expr')return s.replace(/[×X*⋅·]/g,'*').replace(/[−–—]/g,'-').replace(/[^0-9A-Z+\-*\/]/g,'');return s.replace(/[^0-9A-ZÄÖÜ]/g,'')}
const empty=(f,v)=>f.k==='chk'?!v:f.k==='line'?(v===undefined||v===null||v===''):f.k==='prog'?!String(v||'').trim()||String(v).trim()===String(f.starter||'').trim():v===undefined||v===null||String(v).trim()==='';
TM.isEmpty=empty;
function given(f,v){if(f.k==='chk')return v?'angekreuzt':'nicht angekreuzt';if(f.k==='line')return empty(f,v)?'–':'Zeile '+(+v+1);if(f.k==='prog')return v||'';return empty(f,v)?'–':String(v)}
function expected(f){if(f.k==='chk')return f.ans?'angekreuzt':'nicht angekreuzt';if(f.k==='line')return 'Zeile '+(f.ans[0]+1);if(f.k==='arr')return '['+f.ans.join(', ')+']';if(f.k==='num')return String(f.ans).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,' ');if(f.k==='prog')return f.ref;return String(f.ans)}
function ok1(f,v){switch(f.k){
 case'num':{const n=parseNum(v);return isFinite(n)&&Math.abs(n-f.ans)<=(f.tol||1e-9)}
 case'arr':{const a=parseArr(v);return a.length===f.ans.length&&a.every((x,i)=>Math.abs(x-f.ans[i])<1e-9)}
 case'txt':return normTxt(v,f.norm)===normTxt(f.ans,f.norm)&&normTxt(v,f.norm)!=='';
 case'sel':case'rad':return v===f.ans;
 case'chk':return !!v===!!f.ans;
 case'line':return !empty(f,v)&&f.ans.includes(+v);
 default:return false}}
function gradeQ(q,a){a=a||{};const parts=q.fields.filter(f=>f.k!=='prog').map(f=>({label:f.label||'Antwort',kind:f.k,given:given(f,a[f.id]),exp:expected(f),ok:ok1(f,a[f.id]),empty:empty(f,a[f.id])}));
 const anyAns=q.fields.some(f=>!empty(f,a[f.id]));let sc=0;
 if(q.mode==='mc'){const nc=q.fields.filter(f=>f.ans).length||1;let s=0;q.fields.forEach(f=>{const v=!!a[f.id];if(v&&f.ans)s+=1;else if(v&&!f.ans)s-=1});sc=Math.max(0,Math.min(1,s/nc));parts.forEach(p=>{p.label=p.label})}
 else if(q.mode!=='prog'){sc=parts.length?parts.filter(p=>p.ok).length/parts.length:0}
 return{sc,anyAns,parts,mode:q.mode}}
function finish1(q,g){const max=q.pts,pts=Math.round(g.sc*max*100)/100;const status=!g.anyAns?'none':g.sc>=.9999?'right':g.sc>0?'part':'wrong';return{pts,max,status,parts:g.parts,sc:g.sc,mode:q.mode,prog:g.prog||null}}
// ---------- Programmieraufgaben ausführen ----------
const normName=s=>String(s).toUpperCase().replace(/[-_]/g,'');
function cmpProg(f,t,d){if(f.inplace){let arr;try{arr=JSON.parse(d.a[0])}catch(_){return{ok:false,got:'(Feld nicht lesbar)'}}return{ok:arr.length===t.e.length&&arr.every((x,i)=>x===t.e[i]),got:'A = ['+arr.join(', ')+']'}}
 const rv=d.rv,e=t.e;let ok;if(typeof e==='boolean')ok=rv===e||(rv===1&&e===true)||(rv===0&&e===false);else if(e===null)ok=rv===null;else ok=typeof rv==='number'&&Math.abs(rv-e)<1e-9;
 return{ok,got:rv===undefined?'(kein Rückgabewert)':rv===null?'NIL':rv===true?'TRUE':rv===false?'FALSE':String(rv)}}
const showV=e=>e===null?'NIL':e===true?'TRUE':e===false?'FALSE':Array.isArray(e)?'['+e.join(', ')+']':String(e);
const callTxt=(f,t)=>f.fname+'('+t.a.map(x=>Array.isArray(x)?'['+x.join(', ')+']':x).join(', ')+')';
TM.callTxt=callTxt;TM.showV=showV;
async function runProg(f,src,tests){tests=tests||f.tests;const out={tests:[],note:'',compileErr:null};
 if(typeof compile!=='function')return{...out,compileErr:'Compiler nicht verfügbar.'};
 let r;try{r=compile(src)}catch(x){return{...out,compileErr:'Der Pseudocode konnte nicht übersetzt werden: '+x.message}}
 if(r.errs&&r.errs.length)return{...out,compileErr:'Syntaxfehler – '+r.errs.slice(0,3).map(e=>`Zeile ${e.line}: ${e.msg}`).join(' | ')};
 const gs=r.gs||[];if(!gs.length)return{...out,compileErr:'Es wurde keine Funktion gefunden. Beginne mit der Kopfzeile '+f.sig+'.'};
 let g=gs.find(x=>normName(x.name)===normName(f.fname));if(!g){g=gs.length===1?gs[0]:(r.entry?gs.find(x=>x.name===r.entry.name)||gs[0]:gs[0]);out.note=`Die Funktion „${f.fname}“ wurde nicht gefunden – stattdessen wurde „${g.name}“ getestet. Verwende den vorgegebenen Namen.`}
 const url=URL.createObjectURL(new Blob([WK]));
 try{for(const t of tests){const args=JSON.parse(JSON.stringify(t.a));
  const res=await new Promise(done=>{let w;try{w=new Worker(url)}catch(x){return done({ok:false,got:'Worker-Fehler'})}const tm=setTimeout(()=>{w.terminate();done({ok:false,got:'Zeitlimit überschritten (Endlosschleife?)'})},2500);
   w.onmessage=ev=>{const d=ev.data;if(d.t==='o')return;clearTimeout(tm);w.terminate();if(d.t==='d')done(cmpProg(f,t,d));else done({ok:false,got:'Laufzeitfehler: '+d.m})};w.onerror=x=>{clearTimeout(tm);w.terminate();done({ok:false,got:'Interner Fehler'})};
   w.postMessage({js:r.js,entry:fid(g.name),nm:g.name,args})});
  out.tests.push({call:callTxt(f,t),exp:f.inplace?'A = ['+t.e.join(', ')+']':showV(t.e),got:res.got,ok:res.ok,vis:t.vis})}}finally{URL.revokeObjectURL(url)}
 return out}
TM.runProg=runProg;
// ---------- gesamten Test auswerten ----------
async function gradeAll(st){const per=[];for(const q of st.qs){const a=st.ans[q.id]||{};const g=gradeQ(q,a);
  if(q.mode==='prog'){const f=q.fields[0],code=a[f.id]||'';g.anyAns=!empty(f,code);if(g.anyAns){const p=await runProg(f,code);g.prog=p;const n=p.tests.length,k=p.tests.filter(x=>x.ok).length;g.sc=p.compileErr?0:n?k/n:0}else{g.prog={tests:[],note:'',compileErr:null};g.sc=0}
   g.parts=[{label:'Programm',kind:'prog',given:code,exp:f.ref,ok:g.sc>=.9999,empty:!g.anyAns}]}
  per.push(finish1(q,g))}
 const score=Math.round(per.reduce((s,x)=>s+x.pts,0)*100)/100,max=per.reduce((s,x)=>s+x.max,0),pct=max?score/max*100:0;
 const counts={right:0,part:0,wrong:0,none:0};per.forEach(x=>counts[x.status]++);
 const end=st.endTs||Date.now();const grade=gradeFor(pct,st.scale);
 return{per,score,max,pct,counts,grade,gtxt:GTXT(grade),used:Math.max(0,Math.min(end,st.deadline)-st.startTs)}}
TM.gradeAll=gradeAll;TM.gradeQ=gradeQ;
TM.answered=(q,a)=>q.fields.some(f=>!empty(f,(a||{})[f.id]));
// ---------- Zeichnungen (SVG) ----------
const PAL_SCREEN={fg:'var(--tx)',node:'var(--p2)',st:'var(--ac)',mu:'var(--mu)',bg:'transparent'},PAL_PRINT={fg:'#1f2430',node:'#eef5ff',st:'#1a64c8',mu:'#586075',bg:'#ffffff'};
TM.PAL_PRINT=PAL_PRINT;
function treeSvg(root,pal){const pos=new Map();let ix=0,maxd=0;(function f(n,d){if(!n)return;f(n.l,d+1);pos.set(n,{x:ix++,d});maxd=Math.max(maxd,d);f(n.r,d+1)})(root,0);
 const DX=40,DY=54,R=16,W=ix*DX+20,H=(maxd+1)*DY+14;let e='',nd='';
 pos.forEach((p,n)=>{const x=p.x*DX+DX/2+4,y=p.d*DY+R+6;p.cx=x;p.cy=y});
 pos.forEach((p,n)=>{[n.l,n.r].forEach(c=>{if(c){const q=pos.get(c);e+=`<line x1="${p.cx}" y1="${p.cy}" x2="${q.cx}" y2="${q.cy}" stroke="${pal.mu}" stroke-width="1.6"/>`}})});
 pos.forEach((p,n)=>{nd+=`<circle cx="${p.cx}" cy="${p.cy}" r="${R}" fill="${pal.node}" stroke="${pal.st}" stroke-width="1.8"/><text x="${p.cx}" y="${p.cy+5}" text-anchor="middle" font-size="14" font-weight="600" font-family="system-ui,Helvetica,Arial,sans-serif" fill="${pal.fg}">${X(n.k)}</text>`});
 return{w:W,h:H,body:e+nd}}
function graphSvg(g,pal){const n=g.n,R=16,C=Math.max(70,n*17),W=2*C+60,H=2*C+40,cx=W/2,cy=H/2,P=[...Array(n)].map((_,i)=>{const a=-Math.PI/2+2*Math.PI*i/n;return{x:cx+C*Math.cos(a),y:cy+C*Math.sin(a)}});let e='',nd='';
 const has=(u,v)=>g.edges.some(x=>x[0]===v&&x[1]===u);
 g.edges.forEach(([u,v])=>{let a=P[u],b=P[v];let dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,off=g.dir&&has(u,v)?5:0,ox=-uy*off,oy=ux*off;const x1=a.x+ux*R+ox,y1=a.y+uy*R+oy,x2=b.x-ux*(R+(g.dir?3:0))+ox,y2=b.y-uy*(R+(g.dir?3:0))+oy;
  e+=`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${pal.mu}" stroke-width="1.7"${g.dir?` marker-end="url(#ar)"`:''}/>`});
 P.forEach((p,i)=>{nd+=`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${R}" fill="${pal.node}" stroke="${pal.st}" stroke-width="1.8"/><text x="${p.x.toFixed(1)}" y="${(p.y+5).toFixed(1)}" text-anchor="middle" font-size="14" font-weight="600" font-family="system-ui,Helvetica,Arial,sans-serif" fill="${pal.fg}">${i}</text>`});
 const defs=g.dir?`<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${pal.mu}"/></marker></defs>`:'';
 return{w:W,h:H,body:defs+e+nd}}
function drawGr(gr,pal){if(!gr)return'';pal=pal||PAL_SCREEN;const r=gr.t==='tree'?treeSvg(gr.root,pal):graphSvg(gr,pal);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r.w} ${r.h}" width="${r.w}" height="${r.h}" role="img" aria-label="Abbildung zur Aufgabe">${pal.bg!=='transparent'?`<rect width="${r.w}" height="${r.h}" fill="${pal.bg}"/>`:''}${r.body}</svg>`}
TM.drawGr=drawGr;
TM.svgToJpeg=(svg,sc)=>new Promise((ok,no)=>{const m=svg.match(/width="(\d+)" height="(\d+)"/),w=+m[1],h=+m[2],img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=w*(sc||2);c.height=h*(sc||2);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.92).split(',')[1])};img.onerror=()=>no(new Error('Abbildung konnte nicht gerendert werden'));img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
})();
