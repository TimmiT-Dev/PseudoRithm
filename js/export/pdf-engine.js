/**
 * PDF-Motor (ohne Bibliotheken): Seitenaufbau, Schriften, Tabellen, Bilder, Zeichnungen.
 * Wird vom Klausur-Generator und vom Lernkarten-PDF gemeinsam genutzt und ist als window.PDF_ENGINE verfügbar.
 */
(function(){
/* ===== Klausur-Generator · PDF-Engine (Klausurlayout, mehrere Schriften, Rot/Grün-Lösungen) ===== */
const KP=(()=>{
 let PW=595.28,PH=841.89,MX=52,MT=62,MB=56,CW=PW-2*MX,noEns=false;
 const SYM={'Θ':'Q','Ω':'W','Σ':'S','Δ':'D','θ':'q','α':'a','β':'b','γ':'g','λ':'l','μ':'m','π':'p','φ':'f','ε':'e','∑':'\xE5','√':'\xD6','∞':'\xA5','≤':'\xA3','≥':'\xB3','≠':'\xB9','≈':'\xBB','→':'\xAE','←':'\xAC','↔':'\xAB','⇒':'\xDE','⇔':'\xDB','∈':'\xCE','∅':'\xC6','⌊':'\xEB','⌋':'\xFB','⌈':'\xE9','⌉':'\xF9','∪':'\xC8','∩':'\xC7','⊂':'\xCC','∀':'"','∃':'$','∧':'\xD9','∨':'\xDA','≡':'\xBA','−':'-','∆':'D','⊆':'\xCD','ω':'w','∘':'\xB0','⋅':'\xD7'};
 const WIN={'€':0x80,'‚':0x82,'„':0x84,'…':0x85,'‘':0x91,'’':0x92,'“':0x93,'”':0x94,'•':0x95,'–':0x96,'—':0x97,'™':0x99};
 const REP=[['ₙ','n'],['ᵢ','i'],['ⱼ','j'],['≺','<'],['⟨','['],['⟩',']'],['✔','ok'],['✘','x'],['₀','0'],['₁','1'],['₂','2'],['₃','3'],['▶','>'],['\u00a0',' ']];
 const SUP={'²':'2','³':'3','¹':'1','⁰':'0','⁴':'4','⁵':'5','ⁿ':'n','⁻':'-','ⁱ':'i','ʰ':'h','⁺':'+','ᶜ':'c','ᵃ':'a','ᵇ':'b','ᵏ':'k'};
 const FN={F1:'Helvetica',F2:'Helvetica-Bold',F3:'Helvetica-Oblique',F4:'Courier',F5:'Helvetica-BoldOblique',F6:'Symbol'};
 let cx=null;const wcache={};
 const CSSF={F1:'',F2:'bold ',F3:'italic ',F5:'italic bold '};
 function wd(t,f,sz){if(f==='F4')return t.length*.6*sz;if(f==='F6')return t.length*.62*sz;
  if(typeof document==='undefined'){return t.length*.52*sz*(f==='F2'||f==='F5'?1.06:1)}
  if(!cx){cx=document.createElement('canvas').getContext('2d');try{cx.fontKerning='none'}catch(_){}}
  const k=f+t;let w=wcache[k];if(w===undefined){cx.font=CSSF[f]+'1000px Helvetica, Arial, sans-serif';w=wcache[k]=cx.measureText(t).width/1000}return w*sz*1.015}
 let CM=null;
 const rgb=h=>{if(CM){const m=CM(h);if(m)h=m}h=h.replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');return[0,2,4].map(i=>(parseInt(h.substr(i,2),16)/255).toFixed(3)).join(' ')};
 const f2=n=>(+n).toFixed(2);
 const esc=s=>{let o='';for(const c of s){const k=c.charCodeAt(0);o+=c==='\\'||c==='('||c===')'?'\\'+c:k<32||k>126?'\\'+('00'+(k&255).toString(8)).slice(-3):c}return o};
 /* Text -> Atome (Latin / Symbol) */
 function atoms(t,mono){t=t.replace(/[\s]/g,' ');for(const [a,b] of REP)t=t.split(a).join(b);const out=[];let cur='',cu='',curSym=false;
  const flush=()=>{if(cur)out.push({t:cur,u:cu,sym:curSym});cur='';cu=''};
  for(const c of t){let s=null,l=null;if(SUP[c]!==undefined){if(mono){flush();curSym=false;cur+='^'+SUP[c];cu+='^'+SUP[c];continue}flush();curSym=false;out.push({t:SUP[c],u:SUP[c],sup:true});continue}if(SYM[c]!==undefined)s=SYM[c];else{const k=c.charCodeAt(0);l=k<256&&!(k>=0x80&&k<=0x9f)?c:WIN[c]?String.fromCharCode(WIN[c]):'?'}
   if(mono&&s!==null){const m={'≤':'<=','≥':'>=','≠':'!=','→':'->','←':'<-','∞':'inf','⌊':'floor(','⌋':')','−':'-'};l=m[c]||'?';s=null}
   if(s!==null){if(!curSym)flush();curSym=true;cur+=s;cu+=c}else{if(curSym)flush();curSym=false;cur+=l;cu+=c}}
  flush();return out}
 /* Markup: **fett**, *kursiv* (nicht verwendet), `code`, [[r:rot]] [[g:grün]] [[b:blau]] [[m:grau]] */
 const COL={r:'#c8102e',g:'#12803a',b:'#1a64c8',m:'#5b6275'};
 function parse(s,base){const runs=[];let bold=false,code=false,cols=[],buf='';const st=()=>({bold,code,col:cols.length?cols[cols.length-1]:null});
  const push=()=>{if(buf){runs.push({t:buf,...st()});buf=''}};
  for(let i=0;i<s.length;){if(s.startsWith('**',i)){push();bold=!bold;i+=2}else if(s[i]==='`'){push();code=!code;i++}
   else if(s[i]==='\u27E6'&&/^[rgbm]:/.test(s.slice(i+1,i+3))){push();cols.push(COL[s[i+1]]);i+=3}
   else if(s[i]==='\u27E7'&&cols.length){push();cols.pop();i++}
   else if(s[i]==='\n'){push();runs.push({br:1});i++}else buf+=s[i++]}
  push();return runs}
 /* robuster: einfacher Wrap über Atom-Wörter */
 function layout(s,w,sz,col,bold){const rs=parse(s);const L=[];let ln={items:[],w:0},word=[],ww=0,pendingSpace=false;
  const spW=wd(' ','F1',sz);
  const place=()=>{if(!word.length)return;const g=ln.items.length&&pendingSpace?spW:0;if(ln.items.length&&ln.w+g+ww>w){L.push(ln);ln={items:[],w:0};ln.items.push(...word.map(x=>({...x,x:0})));let x=0;ln.items.forEach(it=>{it.x=x;x+=it.w});ln.w=ww}
   else{let x=ln.w+g;word.forEach(it=>{ln.items.push({...it,x});x+=it.w});ln.w=ln.w+g+ww}word=[];ww=0;pendingSpace=false};
  for(const r of rs){if(r.br){place();L.push(ln);ln={items:[],w:0};continue}
   const f0=r.code?'F4':(r.bold||bold)?'F2':'F1',c=r.col||col,z=r.code?sz*.92:sz;
   for(const p of r.t.split(/( +)/)){if(p==='')continue;if(/^ +$/.test(p)){place();pendingSpace=true;continue}
    for(const a of atoms(p,r.code)){const f=a.sym?'F6':f0,zz=a.sup?z*.62:z,wid=wd(f==='F6'?a.t:(a.u||a.t),f,zz);word.push({t:a.t,f,sz:zz,sup:a.sup?z:0,col:c,bg:r.code&&!r.col?'#eef0f6':null,w:wid});ww+=wid}}}
  place();L.push(ln);return L}
 function build(items,imgsB64,opt){opt=opt||{};CM=opt.cm||null;PW=595.28;PH=841.89;MX=52;MT=62;MB=56;noEns=false;if(opt.land){PW=841.89;PH=595.28}if(opt.mx!=null)MX=opt.mx;if(opt.mt!=null)MT=opt.mt;if(opt.mb!=null)MB=opt.mb;CW=PW-2*MX;const pages=[],imgs=[],imx={};let cur,y,pageNo=0;
  const Y=v=>f2(PH-v),op=s=>cur.push(s);
  const np=()=>{cur=[];pages.push(cur);if(opt.bg)cur.push(rgb(opt.bg)+' rg 0 0 '+f2(PW)+' '+f2(PH)+' re f');y=opt.cover&&pages.length===1?MT:MT;pageNo=pages.length};
  const ensure=h=>{if(!noEns&&y+h>PH-MB)np()};
  const fill=c=>op(rgb(c)+' rg'),strk=(c,w)=>op(rgb(c)+' RG '+w+' w');
  const box=(x,yy,w,h,bg,bd,lw)=>{op(`${f2(x)} ${Y(yy+h)} ${f2(w)} ${f2(h)} re`);if(bg&&bd){fill(bg);strk(bd,lw||.7);op('B')}else if(bg){fill(bg);op('f')}else{strk(bd,lw||.7);op('S')}};
  const line=(x1,y1,x2,y2,c,w,dash)=>{strk(c,w||.6);op((dash?'[2 2] 0 d ':'[] 0 d ')+`${f2(x1)} ${Y(y1)} m ${f2(x2)} ${Y(y2)} l S [] 0 d`)};
  const txt=(t,x,base,f,sz,col)=>{if(!t)return;op(`BT ${rgb(col)} rg /${f} ${f2(sz)} Tf 1 0 0 1 ${f2(x)} ${Y(base)} Tm (${esc(t)}) Tj ET`)};
  const T=(s,x,base,f,sz,col)=>{let xx=x;for(const a of atoms(s)){const ff=a.sym?'F6':f,z=a.sup?sz*.62:sz;txt(a.t,xx,a.sup?base-sz*.36:base,ff,z,col);xx+=wd(ff==='F6'?a.t:(a.u||a.t),ff,z)}};
  const drawL=(ln,x,top,lead,al,w)=>{const off=al==='c'?(w-ln.w)/2:al==='r'?(w-ln.w):0;ln.items.forEach(it=>{const b=top+lead*.5+(it.sup?it.sup:it.sz)*.34-(it.sup?it.sup*.36:0);if(it.bg)box(x+off+it.x-1,b-it.sz*.8,it.w+2,it.sz*1.1,it.bg,null);txt(it.t,x+off+it.x,b,it.f,it.sz,it.col)})};
  const para=(s,o={})=>{const sz=o.sz||10.5,lead=o.lead||sz*1.5,x=o.x||MX,w=o.w||CW,L=layout(s,w,sz,o.col||'#111827',o.bold);L.forEach(l=>{ensure(lead);drawL(l,x,y,lead,o.al,w);y+=lead});y+=o.aft===undefined?5:o.aft};
  const paraH=(s,w,sz,lead)=>layout(s,w,sz||10.5,'#000').length*(lead||(sz||10.5)*1.5);
  function code(b){const col=b.col||'#111827',bg=b.col==='#c8102e'?'#fff4f5':b.col==='#12803a'?'#f2fbf5':'#f5f6fa',ls=String(b.x).replace(/\n$/,'').split('\n'),zc=b.sz||8.8,lh=zc*1.3;
   let i=0;while(i<ls.length){const room=Math.floor((PH-MB-y-10)/lh);if(room<3){np();continue}const n=Math.min(room,ls.length-i);box(MX,y,CW,n*lh+8,bg,'#d5d9e4');
    for(let k=0;k<n;k++){let xx=MX+8;for(const a of atoms(ls[i+k],true)){txt(a.t,xx,y+4+lh*(k+.78),'F4',zc,col);xx+=a.t.length*zc*.6}}y+=n*lh+8;i+=n}y+=6}
  function table(b){const rows=b.rows.map(r=>r.map(c=>c==null?'':String(c))),head=b.head,all=head?[head].concat(rows):rows,nc=Math.max(...all.map(r=>r.length));
   const sz=b.sz||9.5,pad=5;let W;
   if(b.w){const s=b.w.reduce((a,c)=>a+c,0);W=b.w.map(v=>b.full===false?v:v*CW/s)}else{const nat=Array(nc).fill(0),mn=Array(nc).fill(0);all.forEach(r=>r.forEach((c,i)=>{const L=layout(c,1e5,sz,'#000',false);nat[i]=Math.max(nat[i],Math.max(...L.map(l=>l.w))+2*pad+2);const words=c.split(/\s+/);mn[i]=Math.max(mn[i],Math.max(20,...words.map(w=>wd(w.replace(/[\u27E6\u27E7*`]|[rgbm]:/g,''),'F1',sz)))+2*pad)}));
    const sn=nat.reduce((a,c)=>a+c,0),sm=mn.reduce((a,c)=>a+c,0);if(sn<=CW&&b.full!==true)W=nat;else if(sn<=CW)W=nat.map(v=>v*CW/sn);else{const k=Math.max(0,Math.min(1,(CW-sm)/(sn-sm)));W=nat.map((v,i)=>mn[i]+(v-mn[i])*k);const s=W.reduce((a,c)=>a+c,0);W=W.map(v=>v*CW/s)}}
   const tw=W.reduce((a,c)=>a+c,0),x0=b.center?MX+(CW-tw)/2:MX;
   const info=all.map((r,ri)=>{const cl=W.map((w,i)=>layout(r[i]||'',w-2*pad,sz,'#111827',ri===0&&!!head));const h=Math.max(b.rowH||0,...cl.map(l=>l.length*sz*1.45+(b.vpad===undefined?7:b.vpad)));return{r,cl,h,ri}});
   const tot=info.reduce((a,c)=>a+c.h,0);if(tot<300)ensure(tot);y+=1;
   info.forEach(({r,cl,h,ri})=>{if(y+h>PH-MB){np()}let x=x0;W.forEach((w,i)=>{const hd=head&&ri===0;const bg=hd?'#e8ebf3':(b.shade&&b.shade[ri-(head?1:0)]&&b.shade[ri-(head?1:0)][i])||null;box(x,y,w,h,bg,'#8f96a8',.6);cl[i].forEach((l,j)=>{const lead=sz*1.45;drawL(l,x+pad,y+3.5+j*lead,lead,b.al&&b.al[i]==='c'||hd&&b.center?'c':'l',w-2*pad)});x+=w});y+=h});y+=8}
  function space(b){let h=b.h;const mn=b.min||70;if(h==='fill'){h=Math.max(mn,PH-MB-y-4)}else h=Math.min(h,PH-MB-y-2>mn?h:Math.max(mn,PH-MB-y-2));ensure(h);
   if(b.style==='grid'){box(MX,y,CW,h,null,'#c9cedb');for(let gy=y+14;gy<y+h;gy+=14)line(MX,gy,MX+CW,gy,'#e6e9f1',.4);for(let gx=MX+14;gx<MX+CW;gx+=14)line(gx,y,gx,y+h,'#e6e9f1',.4)}
   else if(b.style==='lines'){for(let gy=y+22;gy<y+h;gy+=22)line(MX,gy,MX+CW,gy,'#c9cedb',.5)}
   else box(MX,y,CW,h,null,'#c9cedb');
   if(b.label)txt(b.label,MX+5,y+10,'F3',7.5,'#8f96a8');y+=h+6}
  function img(b){const I=imx[b.id];if(!I)return;let dw=b.fw?CW*b.fw:(b.w||200),dh=dw*I.h/I.w;if(b.maxh&&dh>b.maxh){dw*=b.maxh/dh;dh=b.maxh}ensure(dh+8);const x=b.left?MX:MX+(CW-dw)/2;op(`q ${f2(dw)} 0 0 ${f2(dh)} ${f2(x)} ${Y(y+dh)} cm /Im${I.k} Do Q`);y+=dh+(b.aft===undefined?8:b.aft)}
  function stepItem(b){const I=imx[b.id],fw=I?(b.fw||.55):0,gap=I?4:0,iw=CW*fw;let dw=iw,dh=0;if(I){dh=dw*I.h/I.w;if(b.maxh&&dh>b.maxh){dw*=b.maxh/dh;dh=b.maxh}}
   const tw=CW-iw-gap,sz=b.sz||6.5,lead=sz*1.4,rows=[];[{x:b.title,sz:sz*1.1,bold:true,col:b.col}].concat((b.lines||[]).map(x=>({x,sz}))).forEach(q=>{layout(q.x,tw,q.sz,q.col||'#111827',q.bold).forEach(l=>rows.push({l,sz:q.sz}))});
   const th=rows.length*lead,h=Math.max(dh,th)+(b.aft===undefined?4:b.aft);ensure(h);if(I)op(`q ${f2(dw)} 0 0 ${f2(dh)} ${f2(MX)} ${Y(y+dh)} cm /Im${I.k} Do Q`);let yy=y;rows.forEach(r=>{drawL(r.l,MX+iw+gap,yy,lead,null,tw);yy+=lead});y+=h}
  function flow(b){const n=b.n||2,gap=b.gap||12,cw=(CW-gap*(n-1))/n,sMX=MX,sCW=CW,list=b.items;let col=0,top=y,cy=y,bottom=PH-MB;const ends={};let pg=pages.length-1;
   const measure=it=>{const sc=cur,sy=y,sPH=PH,sMB=MB,sMXl=MX,sCWl=CW,sn=noEns;cur=[];PH=1e6;MB=0;y=0;MX=0;CW=cw;noEns=true;drawItem(it);const h=y;cur=sc;y=sy;PH=sPH;MB=sMB;MX=sMXl;CW=sCWl;noEns=sn;return h};
   const hs=list.map(measure);
   for(let i=0;i<list.length;i++){const it=list[i];let need=hs[i]+.5;if((it.t==='sec'||it.t==='h3')&&i+1<list.length)need+=Math.min(hs[i+1],70);
    if(cy+need>bottom&&cy>top+1){col++;if(col>=n){col=0;np();top=y;cy=y;pg=pages.length-1}else cy=top}
    MX=sMX+col*(cw+gap);CW=cw;y=cy;noEns=true;drawItem(it);noEns=false;cy=y;ends[pg]=Math.max(ends[pg]||0,y)}
   MX=sMX;CW=sCW;y=ends[pages.length-1]||y}
  function aufgabe(b){ensure(60);const t=`Aufgabe ${b.n} (${b.pts} ${b.pts===1?'Punkt':'Punkte'})`;txt(t,MX,y+14,'F2',14,'#111827');if(b.topic)txt(b.topic,PW-MX-wd(b.topic,'F3',8.5),y+13,'F3',8.5,'#8f96a8');line(MX,y+21,MX+CW,y+21,'#111827',.9);y+=32}
  function cover(b){const x=MX;let yy=MT-4;
   const L=(k,v,f)=>{txt(k,x,yy+10,'F2',10,'#111827');txt(v,x+170,yy+10,f||'F1',10,'#111827');yy+=17};
   box(x,yy,CW,30,'#fff7e0','#d9a400',1);txt(b.stamp||'PROBEKLAUSUR',x+10,yy+13,'F2',11.5,'#7a5200');txt(b.stamp2||'',x+10,yy+25,'F1',8,'#7a5200');yy+=44;
   L('NAME DES DOZENTEN:',b.prof);L('KLAUSUR:',b.course);L('QUARTAL:',b.quarter||'Probeklausur');yy+=6;
   if(b.fields){box(x,yy,CW,50,null,'#8f96a8',.7);txt('Name des Prüflings:',x+8,yy+13,'F1',8.5,'#444');txt('Matrikelnummer:',x+250,yy+13,'F1',8.5,'#444');txt('Zenturie:',x+390,yy+13,'F1',8.5,'#444');[[x+8,230],[x+250,128],[x+390,CW-398]].forEach(([fx,fw])=>line(fx,yy+40,fx+fw-8,yy+40,'#111827',.7));yy+=64}
   L('Dauer:',b.dur);L('Datum:',b.date);L('Seitenzahl (inkl. Deckblatt):','__PAGES__','F1');yy+=2;
   if(b.aids){txt('Hilfsmittel:',x,yy+10,'F2',10,'#111827');b.aids.forEach((a,i)=>{txt('\x95  '+a,x+170,yy+10+i*14,'F1',9.5,'#111827')});yy+=b.aids.length*14+8}
   (b.notes||[]).forEach(n=>{const l=layout(n,CW-170,10,'#111827',true);l.forEach(q=>{drawL(q,x+170,yy,14);yy+=14});yy+=2});yy+=8;
   y=yy;
   if(b.table){const rows=[['Aufgabe',b.col2||'Erreichbare Punkte',b.col3||'Erreichte Punkte']].concat(b.table);table({head:null,rows,w:[100,150,150],sz:8.5,al:['c','c','c'],rowH:14,vpad:3,center:true,full:false});}
   y+=2;if(b.after)b.after.forEach(a=>para(a.x,a.o||{}));
   if(b.sign){y+=4;const l1=['Note:','Prozentsatz:','Ergänzungsprüfung:'];let xx=x;l1.forEach((k,i)=>{txt(k,xx,y+10,'F1',9.5,'#111827');line(xx+wd(k,'F1',9.5)+4,y+11,xx+wd(k,'F1',9.5)+(i===2?60:76),y+11,'#111827',.6);xx+=170});y+=22;
    for(let i=0;i<2;i++){txt('Datum:',x,y+10,'F1',9.5,'#111827');line(x+36,y+11,x+110,y+11,'#111827',.6);txt('Unterschrift:',x+200,y+10,'F1',9.5,'#111827');line(x+262,y+11,x+CW,y+11,'#111827',.6);y+=22}}}
  // Bilder
  Object.keys(imgsB64||{}).forEach((id,k)=>{const bin=atob(imgsB64[id]),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);let i=2,inf=null;while(i<bytes.length){if(bytes[i]!==0xFF){i++;continue}const m=bytes[i+1];if(m>=0xC0&&m<=0xC2){inf={h:bytes[i+5]<<8|bytes[i+6],w:bytes[i+7]<<8|bytes[i+8],c:bytes[i+9]};break}i+=2+(bytes[i+2]<<8|bytes[i+3])}
   if(!inf)throw new Error('Kein gültiges JPEG: '+id);imx[id]={...inf,k,b:bytes};imgs.push(imx[id])});
  np();
  function drawItem(b){const t=b.t;
   if(t==='flow')flow(b);else if(t==='step')stepItem(b);else if(t==='cover')cover(b);else if(t==='pb')np();else if(t==='aufgabe')aufgabe(b);
   else if(t==='p')para(b.x,b.o||{});else if(t==='code')code(b);else if(t==='tbl')table(b);else if(t==='space')space(b);else if(t==='img')img(b);
   else if(t==='title'){const z=b.sz||21;ensure(z*3.3);txt(b.x,MX,y+z*1.05,'F2',z,b.col||'#111827');y+=z*1.45;if(b.sub)para(b.sub,{sz:b.ssz||10.5,col:'#586075',aft:b.saft})}
   else if(t==='sec'){const z=b.sz||12.5,hh=b.h||22;ensure(hh+34);y+=b.top===undefined?8:b.top;box(MX,y,CW,hh,b.bg||'#e8ebf3',null);box(MX,y,4,hh,b.col||'#1a64c8',null);txt(b.x,MX+(b.tx||12),y+hh/2+z*.35,'F2',z,'#111827');y+=hh+(b.aft===undefined?8:b.aft)}
   else if(t==='li'){const sz=b.sz||10,lead=sz*1.45,ind=b.ind||0,x0=MX+14+ind,w=CW-14-ind,L=layout(b.x,w,sz,b.col||'#111827');L.forEach((l,j)=>{ensure(lead);if(j===0)txt(b.n!=null?b.n:'\x95',MX+3+ind,y+lead*.5+sz*.34,'F1',sz,b.col||'#111827');drawL(l,x0,y,lead,null,w);y+=lead});y+=b.aft===undefined?2:b.aft}
   else if(t==='box'){const sz=b.sz||10,lead=sz*1.45,w=CW-20,L=layout(b.x,w,sz,'#111827');let i=0;while(i<L.length){const room=Math.floor((PH-MB-y-8)/lead);if(room<2){np();continue}const n=Math.min(room,L.length-i),h=n*lead+10;box(MX,y,CW,h,b.bg||'#f5f6fa',null);box(MX,y,3.5,h,b.col||'#1a64c8',null);for(let k=0;k<n;k++)drawL(L[i+k],MX+12,y+5+k*lead,lead,null,w);y+=h;i+=n}y+=6}
   else if(t==='h2'){ensure(46);y+=6;txt(b.x,MX,y+13,'F2',12,'#111827');y+=22}
   else if(t==='h3'){const z=b.sz||10.5;ensure(z*2.9);y+=b.top===undefined?3:b.top;T(b.x,MX,y+z*1.05,'F2',z,b.col||'#111827');y+=z*1.7}
   else if(t==='hr'){y+=2;line(MX,y,MX+CW,y,'#c9cedb',.6);y+=8}
   else if(t==='gap')y+=b.h||8;
   else if(t==='keep'){ensure(b.h)}}
  for(const b of items)drawItem(b);
  const endY=y,N=pages.length;
  if(opt.measure)return{pages:N,endY};
  pages.forEach((p,i)=>{cur=p;
   if(i>0||!opt.cover){if(opt.header)txt(opt.header,MX,32,'F1',9,'#111827');if(opt.nameLine){txt('Name:',MX,32,'F1',9,'#111827');line(MX+30,33,MX+240,33,'#111827',.6);txt('Matr.-Nr.:',MX+270,32,'F1',9,'#111827');line(MX+320,33,MX+450,33,'#111827',.6)}if(opt.headerR)txt(opt.headerR,PW-MX-wd(opt.headerR,'F1',9),32,'F1',9,'#111827');line(MX,40,MX+CW,40,'#c9cedb',.6)}
   line(MX,PH-40,MX+CW,PH-40,'#c9cedb',.6);txt(opt.footer||'',MX,PH-26,'F1',8,'#586075');const s='Seite '+(i+1)+' von '+N;txt(s,PW-MX-wd(s,'F1',8),PH-26,'F1',8,'#586075')});
  const cvPages=pages[0].map(s=>s.replace('__PAGES__',String(N)));pages[0]=cvPages;
  pages.forEach((p,i)=>{pages[i]=p.map(s=>s.replace(/\(__PAGES__\)/g,'('+N+')'))});
  return{blob:pdf(pages,imgs,opt.title),pages:N}}
 function pdf(pages,imgs,ttl){const parts=[];let len=0;const off=[];const add=d=>{const u=typeof d==='string'?Uint8Array.from(d,c=>c.charCodeAt(0)&255):d;parts.push(u);len+=u.length};
  const nImg=imgs.length,first=9+nImg,total=first+pages.length*2;const obj=(n,body)=>{off[n]=len;add(`${n} 0 obj\n${body}\nendobj\n`)};
  add('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');obj(1,'<< /Type /Catalog /Pages 2 0 R /Lang (de-DE) >>');
  obj(2,`<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_,i)=>(first+i*2)+' 0 R').join(' ')}] >>`);
  Object.keys(FN).forEach((k,i)=>obj(3+i,`<< /Type /Font /Subtype /Type1 /BaseFont /${FN[k]}${k==='F6'?'':' /Encoding /WinAnsiEncoding'} >>`));
  imgs.forEach((im,i)=>{const n=9+i;off[n]=len;add(`${n} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /${im.c===1?'DeviceGray':'DeviceRGB'} /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.b.length} >>\nstream\n`);add(im.b);add('\nendstream\nendobj\n')});
  const res=`<< /Font << ${Object.keys(FN).map((k,i)=>`/${k} ${3+i} 0 R`).join(' ')} >> /XObject << ${imgs.map((im,i)=>`/Im${i} ${9+i} 0 R`).join(' ')} >> >>`;
  pages.forEach((p,i)=>{const pn=first+i*2,cn=pn+1,s=p.join('\n');obj(pn,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${f2(PW)} ${f2(PH)}] /Resources ${res} /Contents ${cn} 0 R >>`);obj(cn,`<< /Length ${s.length} >>\nstream\n${s}\nendstream`)});
  obj(total,'<< /Title ('+esc(ttl||'Probeklausur')+') /Author (PseudoRithm) /Producer (PseudoRithm) >>');
  const xr=len;add(`xref\n0 ${total+1}\n0000000000 65535 f \n`);for(let n=1;n<=total;n++)add(('0000000000'+off[n]).slice(-10)+' 00000 n \n');
  add(`trailer\n<< /Size ${total+1} /Root 1 0 R /Info ${total} 0 R >>\nstartxref\n${xr}\n%%EOF`);
  return new Blob(parts,{type:'application/pdf'})}
 return{build,layout,atoms,wd,PH,MB}})();
window.PDF_ENGINE=KP;
})();
