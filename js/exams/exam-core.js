/* ===== Klausur-Generator · Zusammenstellung, Punkteverteilung, PDF-Aufbau ===== */
(function(){const KG=window.KG,KP=window.PDF_ENGINE;

const KC=(()=>{
 const COURSE='Algorithmen und Datenstrukturen (A205)',PROF='Claude der Prof',DUR='90 Minuten',TOTAL=100;
 const fmtP=x=>String(x).replace('.',',');
 const hasR=s=>/\u27E6r:/.test(s),hasG=s=>/\u27E6g:/.test(s);
 const red=s=>s==null||s===''?'':hasR(s)?s:KG.R_(s),grn=s=>s==null||s===''?'':hasG(s)?s:KG.G_(s);
 /* ---- Punkteverteilung (ganzzahlig, größter Rest, mind. 1) ---- */
 function dist(ws,total){const n=ws.length,sum=ws.reduce((a,c)=>a+c,0);if(total<n)throw new Error('zu wenig Punkte');const rem=total-n,sh=ws.map(w=>w/sum*rem),fl=sh.map(Math.floor);let left=rem-fl.reduce((a,c)=>a+c,0);
  const ord=sh.map((x,i)=>[x-Math.floor(x),i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]);for(let k=0;k<left;k++)fl[ord[k][1]]++;return fl.map(v=>v+1)}
 function distHalf(items,pts){let it=items.map(x=>({l:x[0],w:x[1]}));while(it.length>pts*2){const b=it.pop(),a=it.pop();it.push({l:a.l+' / '+b.l,w:a.w+b.w})}
  const n=it.length,H=pts*2,sum=it.reduce((a,c)=>a+c.w,0),rem=H-n,sh=it.map(x=>x.w/sum*rem),fl=sh.map(Math.floor);let left=rem-fl.reduce((a,c)=>a+c,0);
  sh.map((x,i)=>[x-Math.floor(x),i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]).slice(0,left).forEach(o=>fl[o[1]]++);return it.map((x,i)=>({l:x.l,h:fl[i]+1}))}
 function applyPoints(t,pts){t.pts=pts;const ps=dist(t.subs.map(s=>s.w),pts);t.subs.forEach((s,i)=>{s.pts=ps[i];s.rubD=distHalf(s.rub,s.pts)})}
 /* ---- Aufgaben aus dem Test-Modus (TM) als Klausuraufgaben übernehmen ---- */
 const TMWK={bg:1,ds:1,lz:2,so:3,su:3,ba:4,ha:6,av:6,pc:1};const TMWKT={'so-insertion':1,'so-merge':1,'su-linear':3,'su-binaer':4,'su-string':7,'ds-sond':7,'ha-mom':5,'ha-quickselect':5,'ha-selaus':5,'so-partition':5,'so-quicksort':5,'lz-rekurrenz':4,'lz-faelle':4}
 const tmWeek=t=>TMWKT[t.id]||TMWK[t.cat]||1;
 const tmTypeOK=t=>typeof TM!=='undefined'&&t.cat!=='pg';
 function fromTestMode(q,t,wk){const F=q.fields;if(F.some(f=>f.k==='prog'||f.k==='chk')||F.length>7||q.mode==='mc')return null;
  const subs=F.map(f=>{let qq=f.label||'Antwort',ans,sp=2;
   if(f.k==='sel'){qq+=f.opts.length<=3&&f.label?`  (Auswahl: ${f.opts.join(' / ')})`:`  (Auswahl: ${f.opts.join(' | ')})`;ans=String(f.ans)}
   else if(f.k==='rad'){qq=(f.label?f.label+'\n':'')+'Kreuzen Sie die richtige Antwort an:\n'+f.opts.map(o=>'(   )  '+o).join('\n');ans=String(f.ans);sp=0}
   else if(f.k==='arr'){ans='['+f.ans.join(', ')+']';sp=2}else if(f.k==='line'){ans='Zeile '+[].concat(f.ans).join(', ');sp=1}else{ans=String(f.ans);sp=1}
   return{w:1,q:qq,sp,sol:'Antwort: '+KG.R_(ans),exp:'',rub:[['Antwort',1]],tiny:true}});
  const step=q.exp&&q.exp.steps?q.exp.steps:[];const expAll=step.map((s,i)=>(i+1)+'. '+s.replace(/\*\*/g,'')).concat(q.exp&&q.exp.rule?['Regel: '+q.exp.rule.replace(/\*\*/g,'')]:[],q.exp&&q.exp.mistake?['Typischer Fehler: '+q.exp.mistake.replace(/\*\*/g,'')]:[]);
  let svg=null;if(q.gr){try{svg=TM.drawGr(q.gr,TM.PAL_PRINT)}catch(_){return null}}
  return{id:'tm:'+t.id,fromTm:true,wk,topic:TM.CAT_BY[q.cat].n,name:q.name,d:q.d,key:'tm'+q.sig,intro:q.intro,code:q.code||null,svg,subs,pmin:Math.max(q.pts,F.length),pmax:Math.max(q.pts,F.length)+1,expAll}}
 /* ---- Zusammenstellung ---- */
 function composeTry(seed,opts){
  const r=KG.RNG(seed),weeks=[1,2,3,4,5,6,7,8,9],extra=r.smp([2,3,3,4,5,5,6,8,8,9,9,1,4,6],r.i(5,7));const slots=r.sh(weeks.concat(extra));
  const nTm=typeof TM!=='undefined'?r.i(1,2):0;const tmIdx=new Set(r.smp([...slots.keys()],nTm));
  const used=new Set(),grp={},keys=new Set(),tasks=[];let cm=0;
  const take=(m,k)=>{const t=m.gen(KG.RNG((seed*131+k*7919)>>>0));if(!t||keys.has(t.key))return null;keys.add(t.key);Object.assign(t,{id:m.id,wk:m.wk,topic:m.topic,name:m.name,d:m.d,pmin:m.pmin,pmax:m.pmax,grp:m.grp});used.add(m.id);grp[m.grp]=(grp[m.grp]||0)+1;return t};
  slots.forEach((w,k)=>{let t=null;
   if(tmIdx.has(k)){const types=r.sh(TM.TYPES.filter(x=>tmTypeOK(x)&&tmWeek(x)===w));const any=r.sh(TM.TYPES.filter(tmTypeOK));for(const ty of types.concat(any)){if(cm&&tasks.some(x=>x.id==='tm:'+ty.id))continue;if(tasks.some(x=>x.fromTm&&x.topic===TM.CAT_BY[ty.cat].n&&types.indexOf(ty)<0))continue;const q=TM.makeQ(ty.id,(seed*977+k*131+ty.id.length)>>>0),mt=fromTestMode(q,ty,tmWeek(ty));if(mt&&!keys.has(mt.key)&&!tasks.some(x=>x.id===mt.id)){keys.add(mt.key);t=mt;cm++;break}}}
   if(!t){const lv=opts&&opts.level,bias=a=>lv?a.map(m=>[m,m.d*(lv==='easy'?1:-1)+r.n()*1.6]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]):a;const cand=bias(r.sh(KG.POOL.filter(m=>m.wk===w&&!used.has(m.id)&&(grp[m.grp]||0)<2)));let c2=cand;if(!c2.length)c2=bias(r.sh(KG.POOL.filter(m=>!used.has(m.id)&&(grp[m.grp]||0)<2)));for(const m of c2){t=take(m,k);if(t)break}}
   if(t)tasks.push(t)});
  return finish(tasks,seed,r,opts)}
 function finish(tasks,seed,r,opts){
  // Reihenfolge: nach Woche (stabil), wie in einer Klausur nach Vorlesungsfortschritt
  tasks=tasks.map((t,i)=>[t,i]).sort((a,b)=>a[0].wk-b[0].wk||a[1]-b[1]).map(x=>x[0]);
  const ok=tasks.reduce((a,t)=>a+t.pmin,0)<=TOTAL&&tasks.reduce((a,t)=>a+t.pmax,0)>=TOTAL;if(!ok)throw new Error('Punktraum');
  tasks.forEach(t=>t.p=Math.round((t.pmin+t.pmax)/2));let S=tasks.reduce((a,t)=>a+t.p,0),guard=0;
  while(S!==TOTAL&&guard++<500){if(S<TOTAL){const c=tasks.filter(t=>t.p<t.pmax);const t=r.p(c);t.p++;S++}else{const c=tasks.filter(t=>t.p>t.pmin);const t=r.p(c);t.p--;S--}}
  if(S!==TOTAL)throw new Error('Summe');
  const d=[1,2,3].map(k=>tasks.filter(t=>t.d===k).length);const lv=opts&&opts.level;if(tasks.length<13||tasks.length>17||(lv==='easy'?(d[2]>2||d[0]<5):lv==='hard'?(d[2]<6||d[0]>3):(d[0]<2||d[2]<3)))throw new Error('Mischung');
  tasks.forEach(t=>applyPoints(t,t.p));return{seed,tasks}}
 function compose(seed,opts){opts=opts||{};for(let a=0;a<200;a++){try{const ex=composeTry((seed+a*104729)>>>0,opts);validate(ex);ex.level=opts.level||'';ex.id=seed.toString(36).toUpperCase().padStart(6,'0').slice(-6)+(opts.level==='easy'?'-L':opts.level==='hard'?'-S':'');return ex}catch(e){if(a===199)throw e}}}
 function parseVersion(v){v=String(v||'').trim().toUpperCase();const m=v.match(/^([0-9A-Z]{1,6})(-([LS]))?$/);if(!m)return null;return{seed:parseInt(m[1],36)>>>0,level:m[3]==='L'?'easy':m[3]==='S'?'hard':''}}
 function validate(ex){const T=ex.tasks;if(T.reduce((a,t)=>a+t.pts,0)!==TOTAL)throw new Error('Summe ≠ 100');const keys=new Set(),ids=new Set();
  T.forEach((t,i)=>{if(keys.has(t.key))throw new Error('Duplikat '+t.key);keys.add(t.key);if(ids.has(t.id))throw new Error('Typ doppelt '+t.id);ids.add(t.id);
   if(t.subs.reduce((a,s)=>a+s.pts,0)!==t.pts)throw new Error('Teilpunkte Aufgabe '+(i+1));
   t.subs.forEach((s,j)=>{if(!Number.isInteger(s.pts)||s.pts<1)throw new Error('Teilpunkte');if(s.rubD.reduce((a,x)=>a+x.h,0)!==s.pts*2)throw new Error('Rubrik Aufgabe '+(i+1)+(j+1));if(!s.q||!(s.sol||s.solCode||s.solTbl))throw new Error('Lösung fehlt Aufgabe '+(i+1)+'.'+(j+1))})});return true}
 /* ---- Dokumente ---- */
 const L=i=>String.fromCharCode(97+i);
 const dateStr=()=>{const d=new Date();return String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+d.getFullYear()};
 const ptsT=p=>p+'\u00a0'+(p===1?'Punkt':'Punkte');
 function taskHead(items,t,n,sol){items.push({t:'pb'},{t:'aufgabe',n,pts:t.pts,topic:sol?t.topic:null});if(sol)items.push({t:'p',x:'⟦m:Thema: '+t.name+'⟧',o:{sz:8.5,aft:4}});
  items.push({t:'p',x:t.intro,o:{aft:6}});
  if(t.progs)t.progs.forEach(p=>items.push({t:'p',x:'**Programm '+p.lab+'**',o:{aft:2}},{t:'code',x:p.code}));
  if(t.code)items.push({t:'code',x:t.code});
  if(t.tbl)items.push({t:'tbl',head:t.tbl.head,rows:t.tbl.rows,center:true,full:false,sz:9.5,rowH:17});
  if(t.svg)items.push({t:'img',id:'g'+n,w:t.fromTm?240:220,maxh:t.imgH||190})}
 function examTask(t,i,f){const items=[],n=i+1;let S=0;taskHead(items,t,n,false);const multi=t.subs.length>1;
  t.subs.forEach((s,j)=>{items.push({t:'keep',h:70+Math.min(120,Math.round((s.sp||0)*10))+(s.qTbl?(s.qTbl.rows.length+1)*22:0)},{t:'gap',h:3});
   if(s.pre)items.push({t:'p',x:'**Programm '+s.pre.lab+'**',o:{aft:2}},{t:'code',x:s.pre.code});
   items.push({t:'p',x:(multi?'**'+L(j)+')** ':'')+s.q+'   **('+ptsT(s.pts)+')**',o:{aft:4}});
   if(s.qTbl)items.push({t:'tbl',head:s.qTbl.head,rows:s.qTbl.rows,rowH:s.qTbl.rowH||22,center:true,full:false,sz:9.5});
   if(s.sp>0){const h=Math.round(s.sp*(s.tiny?20:24)),mn=s.tiny?32:44;S+=h;items.push({t:'space',h:Math.round(h*f),min:mn,style:s.sp2||'lines'})}});
  return{items,S}}
 function examItems(ex,sc){const T=ex.tasks,items=[];
  T.forEach((t,i)=>{items.push(...examTask(t,i,sc&&sc[i]||1).items)});
  items.push({t:'pb'},{t:'h2',x:'Zusatzblatt 1'},{t:'p',x:'Bitte geben Sie hier die Nummer der Aufgabe an: ______',o:{aft:4}},{t:'space',h:'fill',style:'lines',min:300},{t:'pb'},{t:'h2',x:'Zusatzblatt 2'},{t:'p',x:'Bitte geben Sie hier die Nummer der Aufgabe an: ______',o:{aft:4}},{t:'space',h:'fill',style:'grid',min:300});
  const tbl=T.map((t,i)=>[String(i+1),String(t.pts),'']).concat([['Summe',String(TOTAL),'']]);
  const cover={t:'cover',stamp:'PROBEKLAUSUR',stamp2:'Übungsklausur zur Prüfungsvorbereitung (keine offizielle Klausur) · Version '+ex.id,prof:PROF,course:COURSE,quarter:'Probeklausur',fields:true,dur:DUR,date:dateStr(),aids:['Ein DIN-A4-Blatt, beidseitig handschriftlich beschrieben','Taschenrechner','Unbeschriebenes Skizzenpapier für Nebenrechnungen'],notes:['Bitte nur lesbar und mit dokumentenechtem Stift (nicht rot/grün) schreiben. Lösungswege sind anzugeben. Es sind '+TOTAL+' Punkte erreichbar.'],table:tbl,sign:true};
  return[cover].concat(items)}
 /* Schreibplatz je Aufgabe so dehnen, dass die Aufgabe genau eine Seite füllt (sonst unverändert) */
 function fitScales(ex,imgs){return ex.tasks.map((t,i)=>{const m=f=>{const e=examTask(t,i,f);return{...KP.build(e.items.slice(1),imgs,{measure:true}),S:e.S}};
  const a=m(1);if(a.pages>1||a.S<=0)return 1;const usable=KP.PH-KP.MB;let f=1+Math.max(0,usable-a.endY-8)/a.S;f=Math.min(f,2.4);for(let k=0;k<8;k++){const b=m(f);if(b.pages===1&&b.endY<=usable-2)return f;f=1+(f-1)*.9}return 1})}
 function solItems(ex){const items=[],T=ex.tasks;
  T.forEach((t,i)=>{const n=i+1;taskHead(items,t,n,true);const multi=t.subs.length>1;
   t.subs.forEach((s,j)=>{items.push({t:'keep',h:100+(s.solImg?190:0)+(s.solTbl?Math.min(260,s.solTbl.rows.length*20+30):0)+(s.solCode?Math.min(160,s.solCode.split('\n').length*12):0)},{t:'gap',h:4});
    if(s.pre)items.push({t:'p',x:'**Programm '+s.pre.lab+'**',o:{aft:2}},{t:'code',x:s.pre.code});
    items.push({t:'p',x:(multi?'**'+L(j)+')** ':'')+s.q+'   **('+ptsT(s.pts)+')**',o:{aft:3,col:'#444'}});
    if(s.solImg)items.push({t:'img',id:'s'+n+L(j),w:s.solImg.includes('<line')&&s.solImg.length<2000?200:240,maxh:170});
    if(s.sol)items.push({t:'p',x:red(s.sol),o:{aft:3}});
    if(s.solCode)items.push({t:'code',x:s.solCode,col:'#c8102e'});
    if(s.solTbl)items.push({t:'tbl',head:s.solTbl.head,rows:s.solTbl.rows.map(r=>r.map(c=>red(String(c)))),rowH:s.solTbl.rowH||0,center:s.solTbl.center,full:false,sz:9});
    if(s.exp)items.push({t:'p',x:'**Erklärung:** '+grn(s.exp),o:{aft:3,sz:10}});
    const rb=s.rubD.map(x=>fmtP(x.h/2)+' P. – '+x.l).join('  ·  ');items.push({t:'p',x:'⟦m:Punkteverteilung: '+rb+'⟧',o:{sz:8.5,aft:6}})});
   if(t.expAll&&t.expAll.length){items.push({t:'p',x:'**Erklärung (Rechenweg und Begründung):**',o:{aft:2}});t.expAll.forEach(e=>items.push({t:'p',x:grn(e),o:{sz:9.5,aft:2}}))}});
  items.push({t:'pb'},{t:'h2',x:'Punkteübersicht'},{t:'tbl',head:['Aufgabe','Thema','Schwierigkeit','Punkte'],rows:T.map((t,i)=>[String(i+1),t.name,'●'.repeat(t.d).replace(/●/g,'*'),String(t.pts)]).concat([['','**Summe**','','**'+TOTAL+'**']]),sz:9.5});
  items.push({t:'p',x:'Bestehensgrenze (nach Klausurinfo): 50 Punkte. Der Zeitaufwand ist auf '+DUR+' ausgelegt; als Richtwert gilt etwa eine Minute pro Punkt.',o:{sz:9.5}});
  const tbl=T.map((t,i)=>[String(i+1),String(t.pts),'']).concat([['Summe',String(TOTAL),'']]);
  return[{t:'cover',stamp:'MUSTERLÖSUNG zur Probeklausur',stamp2:'Version '+ex.id+' · gehört genau zu der Probeklausur mit dieser Versionsnummer',prof:PROF,course:COURSE,quarter:'Probeklausur',dur:DUR,date:dateStr(),aids:[],notes:['Rot = Lösungen, Ergebnisse und korrekter Pseudocode.','Grün = einfache Erklärungen, wie man auf die Lösung kommt, und Hinweise, worauf man achten muss.','Unter jeder Teilaufgabe steht die Punkteverteilung (Halbpunkte möglich).'],table:tbl,col3:'Hinweise',after:[]}].concat(items)}
 /* ---- Bilder ---- */
 async function images(ex){const ex1={},sol={};for(let i=0;i<ex.tasks.length;i++){const t=ex.tasks[i],n=i+1;if(t.svg){const j=await TM.svgToJpeg(t.svg,2);ex1['g'+n]=j;sol['g'+n]=j}
   for(let k=0;k<t.subs.length;k++)if(t.subs[k].solImg)sol['s'+n+L(k)]=await TM.svgToJpeg(t.subs[k].solImg,2)}return{ex1,sol}}
 async function buildPdfs(ex){const im=await images(ex);const foot=PROF+' · Probeklausur · '+COURSE+' · Version '+ex.id;
  const sc=fitScales(ex,im.ex1);const a=KP.build(examItems(ex,sc),im.ex1,{cover:true,nameLine:true,footer:foot,title:'Probeklausur '+ex.id}),b=KP.build(solItems(ex),im.sol,{cover:true,header:'Musterlösung zur Probeklausur (Version '+ex.id+')',footer:foot,title:'Musterlösung Probeklausur '+ex.id});return{exam:a,sol:b}}
 async function check(blob,pages){const buf=new Uint8Array(await blob.arrayBuffer());const head=String.fromCharCode(...buf.slice(0,5)),tail=String.fromCharCode(...buf.slice(-6));if(head!=='%PDF-'||!tail.includes('%%EOF'))throw new Error('PDF unvollständig');if(buf.length<8000)throw new Error('PDF zu klein');const txt=new TextDecoder('latin1').decode(buf);const m=txt.match(/\/Count (\d+)/);if(!m||+m[1]!==pages)throw new Error('Seitenzahl stimmt nicht');return true}
 return{compose,parseVersion,validate,examItems,solItems,buildPdfs,check,dist,distHalf,applyPoints,TOTAL,fmtP}})();
window.KC=KC;
})();
