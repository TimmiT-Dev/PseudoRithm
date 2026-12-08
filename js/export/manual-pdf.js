"use strict";
/**
 * PDF-Bedienungsanleitung
 *
 * M
 * P
 * .
 * b
 * u
 * i
 * l
 * d
 *  
 * e
 * r
 * z
 * e
 * u
 * g
 * t
 *  
 * d
 * i
 * r
 * e
 * k
 * t
 *  
 * i
 * m
 *  
 * B
 * r
 * o
 * w
 * s
 * e
 * r
 *  
 * d
 * i
 * e
 *  
 * P
 * D
 * F
 * -
 * A
 * n
 * l
 * e
 * i
 * t
 * u
 * n
 * g
 * ;
 *  
 * d
 * l
 * M
 * a
 * n
 * u
 * a
 * l
 *  
 * l
 * ä
 * d
 * t
 *  
 * T
 * e
 * x
 * t
 *  
 * u
 * n
 * d
 *  
 * B
 * i
 * l
 * d
 * e
 * r
 *  
 * b
 * e
 * i
 *  
 * B
 * e
 * d
 * a
 * r
 * f
 *  
 * n
 * a
 * c
 * h
 *  
 * (
 * d
 * a
 * t
 * a
 * /
 * m
 * a
 * n
 * u
 * a
 * l
 * -
 * *
 * .
 * j
 * s
 * )
 * .
 */
/* ===== PDF-Anleitung: wird beim Klick direkt im Browser erzeugt (kein Server, kein Python) =====
   Quelle des Textes: <script id="manualSrc"> (einfaches HTML), Screenshots: <script id="manualImgs"> (JSON, Base64-JPEG). */
const MP=(()=>{
 const PW=595.28,PH=841.89,MX=40,MT=44,MB=50,CW=PW-2*MX;
 const REP=[['☀️','Hell'],['☀','Hell'],['🌙','Dunkel'],['▶|','>|'],['→','->'],['←','<-'],['↔','<->'],['▶','>'],['◀','<'],['⏮','|<'],['⏸','||'],['☰','='],['⟨','<'],['⟩','>'],['≤','<='],['≥','>='],['≠','!='],['≈','~'],['∞','inf'],['ⁿ','^n'],['ₙ','n'],['ⁱ','^i'],['ᵃ','^a'],['ᵇ','^b'],['ᶜ','^c'],['ᵏ','^k'],['ʰ','^h'],['⁺','+'],['⁰','^0'],['₁','1'],['Θ','Theta'],['Ω','Omega'],['ω','omega'],['√','sqrt'],['⌊','floor('],['⌋',')'],['⌈','ceil('],['⌉',')'],['⇒','=>'],['∈','in'],['✘','x'],['✔','OK'],['✖','X'],['✕','x'],['■','•'],['−','-'],['‑','-'],['⌘','Cmd'],['Σ','Summe'],['₂','2']];
 const WIN={'€':0x80,'‚':0x82,'„':0x84,'…':0x85,'‘':0x91,'’':0x92,'“':0x93,'”':0x94,'•':0x95,'–':0x96,'—':0x97,'™':0x99};
 const UNW={};Object.keys(WIN).forEach(k=>{UNW[WIN[k]]=k});
 function clean(s){REP.forEach(([a,b])=>{s=s.split(a).join(b)});s=s.replace(/[\u{1F000}-\u{1FFFF}←-⇿⌀-⏿☀-➿⬀-⯿️]/gu,'');
  return[...s].map(c=>{const k=c.charCodeAt(0);return k<256&&!(k>=0x80&&k<=0x9f)?c:WIN[c]?String.fromCharCode(WIN[c]):'?'}).join('')}
 const FN={F1:'Helvetica',F2:'Helvetica-Bold',F3:'Helvetica-Oblique',F4:'Courier',F5:'Helvetica-BoldOblique'},CSS={F1:'',F2:'bold ',F3:'italic ',F5:'italic bold '};
 let cx=null;const wc={};
 function wd(t,f,sz){if(f==='F4')return t.length*0.6*sz;if(!cx){cx=document.createElement('canvas').getContext('2d');try{cx.fontKerning='none'}catch(_){}}
  const k=f+t;let w=wc[k];if(w===undefined){cx.font=CSS[f]+'1000px Helvetica, Arial, sans-serif';w=wc[k]=cx.measureText(t.replace(/[\x80-\x9f]/g,c=>UNW[c.charCodeAt(0)]||c)).width/1000}return w*sz*1.015}
 const rgb=h=>{h=h.replace('#','');return[0,2,4].map(i=>(parseInt(h.substr(i,2),16)/255).toFixed(3)).join(' ')};
 const f2=n=>(+n).toFixed(2);
 function esc(s){let o='';for(const c of s){const k=c.charCodeAt(0);o+=c==='\\'||c==='('||c===')'?'\\'+c:k<32||k>126?'\\'+('00'+k.toString(8)).slice(-3):c}return o}
 function jpegInfo(b){let i=2;while(i<b.length){if(b[i]!==0xFF){i++;continue}const m=b[i+1];if(m>=0xC0&&m<=0xC2)return{h:b[i+5]<<8|b[i+6],w:b[i+7]<<8|b[i+8],c:b[i+9]};i+=2+(b[i+2]<<8|b[i+3])}throw new Error('Kein gültiges JPEG')}
 function build(src,imgsB64,opt){opt=opt||{};
  const doc=new DOMParser().parseFromString('<body>'+src+'</body>','text/html').body,pages=[],imgs=[],imx={};
  let cur,y;const np=()=>{cur=[];pages.push(cur);y=MT},ensure=h=>{if(y+h>PH-MB)np()},op=s=>cur.push(s);
  const Y=v=>f2(PH-v);
  const fill=c=>op(rgb(c)+' rg'),strk=(c,w)=>op(rgb(c)+' RG '+w+' w');
  function rrp(x,yy,w,h,r){const k=r*0.5523;op(`${f2(x+r)} ${Y(yy)} m ${f2(x+w-r)} ${Y(yy)} l ${f2(x+w-r+k)} ${Y(yy)} ${f2(x+w)} ${Y(yy+r-k)} ${f2(x+w)} ${Y(yy+r)} c ${f2(x+w)} ${Y(yy+h-r)} l ${f2(x+w)} ${Y(yy+h-r+k)} ${f2(x+w-r+k)} ${Y(yy+h)} ${f2(x+w-r)} ${Y(yy+h)} c ${f2(x+r)} ${Y(yy+h)} l ${f2(x+r-k)} ${Y(yy+h)} ${f2(x)} ${Y(yy+h-r+k)} ${f2(x)} ${Y(yy+h-r)} c ${f2(x)} ${Y(yy+r)} l ${f2(x)} ${Y(yy+r-k)} ${f2(x+r-k)} ${Y(yy)} ${f2(x+r)} ${Y(yy)} c h`)}
  const box=(x,yy,w,h,bg,bd,r=0)=>{if(r)rrp(x,yy,w,h,r);else op(`${f2(x)} ${Y(yy+h)} ${f2(w)} ${f2(h)} re`);if(bg&&bd){fill(bg);strk(bd,.7);op('B')}else if(bg){fill(bg);op('f')}else{strk(bd,.7);op('S')}};
  const circ=(cx0,cy0,r,c)=>{box(cx0-r,cy0-r,2*r,2*r,c,null,r)};
  function text(t,x,base,f,sz,col){if(!t)return;op(`BT ${rgb(col)} rg /${f} ${f2(sz)} Tf 1 0 0 1 ${f2(x)} ${Y(base)} Tm (${esc(t)}) Tj ET`)}
  const hline=(x1,x2,yy,c,w,dash)=>{strk(c,w);op((dash?'[1 2] 0 d ':'[] 0 d ')+`${f2(x1)} ${Y(yy)} m ${f2(x2)} ${Y(yy)} l S [] 0 d`)};
  const sty=(sz,col)=>({f:'F1',sz,col});
  function runs(node,st,out){node.childNodes.forEach(n=>{if(n.nodeType===3){const t=clean(n.nodeValue.replace(/\s+/g,' '));if(t)out.push({...st,t})}
   else if(n.nodeType===1){const tg=n.tagName.toLowerCase(),s2={...st};if(tg==='br'){out.push({br:1});return}
    if(tg==='b'||tg==='strong')s2.f=st.f==='F3'||st.f==='F5'?'F5':'F2';if(tg==='i'||tg==='em')s2.f=st.f==='F2'||st.f==='F5'?'F5':'F3';
    if(tg==='code'||tg==='kbd'){s2.f='F4';s2.sz=st.sz*0.9;s2.bg=tg==='kbd'?'#f2f3f7':'#eef0f6';s2.col=tg==='kbd'?'#333333':'#7a3b8a'}
    const m=(n.getAttribute('style')||'').match(/(?:^|;)\s*color:\s*(#[0-9a-f]{6})/i);if(m)s2.col=m[1];runs(n,s2,out)}});return out}
  function toks(rs){const o=[];let sp=false;for(const r of rs){if(r.br){o.push({br:1});sp=false;continue}r.t.split(' ').forEach((w,i)=>{if(i>0)sp=true;if(w==='')return;o.push({...r,t:w,sp});sp=false});if(r.t.endsWith(' '))sp=true}return o}
  const tw=t=>wd(t.t,t.f,t.sz)+(t.bg?3:0),spw=t=>wd(' ','F1',t.sz);
  function wrap(tk,w){const L=[];let ln={t:[],w:0};for(const t of tk){if(t.br){L.push(ln);ln={t:[],w:0};continue}const a=tw(t);let g=ln.t.length&&t.sp?spw(t):0;if(ln.t.length&&ln.w+g+a>w){L.push(ln);ln={t:[],w:0};g=0}ln.t.push({t,x:ln.w+g,w:a});ln.w+=g+a}if(ln.t.length||!L.length)L.push(ln);return L}
  function drawLine(ln,x,top,lead,al,w){const off=al==='c'?(w-ln.w)/2:0;ln.t.forEach(({t,x:ix,w:iw})=>{const b=top+lead*0.5+t.sz*0.33;if(t.bg)box(x+off+ix-1,b-t.sz*0.82,iw+1,t.sz*1.12,t.bg,null,2);text(t.t,x+off+ix,b,t.f,t.sz,t.col)})}
  const lay=(node,w,sz,col)=>wrap(toks(runs(node,sty(sz,col),[])),w);
  function para(node,o={}){const sz=o.sz||10,lead=o.lead||sz*1.45,L=lay(node,o.w||CW,sz,o.col||'#1f2430');L.forEach(l=>{ensure(lead);drawLine(l,o.x||MX,y,lead);y+=lead});y+=o.aft===undefined?4:o.aft}
  function fig1(f,x,w,doDraw){const im=f.querySelector('img'),id=im&&im.dataset.id,I=id&&imx[id];if(!I)return 0;
   let dw=w*(parseFloat((f.style&&f.style.width)||'100')/100),dh=dw*I.h/I.w;if(dh>300){dw*=300/dh;dh=300}const cap=f.querySelector('figcaption'),CL=cap?lay(cap,w,8.3,'#586075'):[],ch=CL.length*11.5+3;
   if(!doDraw)return dh+ch+8;const x0=x+(w-dw)/2;op(`q ${f2(dw)} 0 0 ${f2(dh)} ${f2(x0)} ${Y(y+dh)} cm /Im${I.k} Do Q`);box(x0,y,dw,dh,null,'#cbd0dc',4);
   CL.forEach((l,i)=>drawLine(l,x,y+dh+3+i*11.5,11.5,'c',w));return dh+ch+8}
  function figure(f){const h=fig1(f,MX,CW,false);ensure(h);y+=fig1(f,MX,CW,true)}
  function two(d){const fs=[...d.querySelectorAll('figure')],w=(CW-10)/2,h=Math.max(...fs.map(f=>fig1(f,0,w,false)));ensure(h);fs.forEach((f,i)=>fig1(f,MX+i*(w+10),w,true));y+=h}
  function list(ul){[...ul.children].forEach(li=>{const L=lay(li,CW-16,10,'#1f2430');L.forEach((l,i)=>{ensure(14);if(!i)text('\x95',MX+4,y+10.5,'F1',10,'#1a64c8');drawLine(l,MX+16,y,14);y+=14});y+=2});y+=3}
  function steps(ol){[...ol.children].forEach((li,n)=>{const L=lay(li,CW-42,10,'#1f2430'),h=L.length*14+10;ensure(h+5);box(MX,y,CW,h,'#f4f7fd','#dbe4f5',6);circ(MX+15,y+14,8,'#1a64c8');
   text(String(n+1),MX+15-wd(String(n+1),'F2',9)/2,y+17,'F2',9,'#ffffff');L.forEach((l,i)=>drawLine(l,MX+32,y+5+i*14,14));y+=h+5});y+=3}
  function note(d){const c=d.className,K=/bad/.test(c)?['#d6293a','#fdecee']:/good/.test(c)?['#1a8647','#eaf8ef']:/part/.test(c)?['#d98a00','#fff6e0']:/achtung/.test(c)?['#e08a00','#fff5e0']:/merke/.test(c)?['#1a8647','#eaf8ef']:['#5aa9ff','#eef5ff'],L=lay(d,CW-22,9.6,'#1f2430'),h=L.length*13.6+10;ensure(h+6);y+=3;box(MX,y,CW,h,K[1],null,5);box(MX,y,3.5,h,K[0],null);L.forEach((l,i)=>drawLine(l,MX+14,y+5+i*13.6,13.6));y+=h+7}
  function table(t){const leg=t.classList.contains('leg'),rows=[...t.querySelectorAll('tr')].map(r=>[...r.children]);const nc=Math.max(...rows.map(r=>r.length));let W;
   if(leg)W=[26,CW-26];else{const nat=Array(nc).fill(0),mn=Array(nc).fill(0);rows.forEach(r=>r.forEach((c,i)=>{const tk=toks(runs(c,sty(9,'#000'),[]));nat[i]=Math.max(nat[i],wrap(tk,1e5)[0].w+10);mn[i]=Math.max(mn[i],Math.max(0,...tk.map(tw))+10)}));
    const sn=nat.reduce((a,b)=>a+b),sm=mn.reduce((a,b)=>a+b);if(sn<=CW)W=nat.map(v=>v*CW/sn);else{const k=Math.max(0,Math.min(1,(CW-sm)/(sn-sm)));W=nat.map((v,i)=>mn[i]+(v-mn[i])*k);const s=W.reduce((a,b)=>a+b);W=W.map(v=>v*CW/s)}}
   const info=rows.map(r=>{const cl=r.map((c,i)=>c.querySelector('.nb')?null:lay(c,W[i]-9,9,'#1f2430')),h=Math.max(...cl.map(l=>l?l.length*12.6+6:20));return{r,cl,h}});
   const tot=info.reduce((a,b)=>a+b.h,0);if(tot<260)ensure(tot);y+=2;
   info.forEach(({r,cl,h})=>{ensure(h);let x=MX;r.forEach((c,i)=>{const hd=c.tagName==='TH';
     if(!leg)box(x,y,W[i],h,hd?'#e6e9f2':null,'#cbd0dc');
     if(cl[i])cl[i].forEach((l,j)=>{if(hd)l.t.forEach(q=>{q.t.f=q.t.f==='F1'?'F2':q.t.f});drawLine(l,x+4.5,y+3+j*12.6,12.6)});else{circ(x+13,y+h/2,7.5,'#ff7a1a');const n=c.textContent.trim();text(n,x+13-wd(n,'F2',9)/2,y+h/2+3.2,'F2',9,'#ffffff')}
     x+=W[i]});if(leg)hline(MX,MX+CW,y+h,'#e1e5ee',.6);y+=h});y+=7}
  function h2(e){ensure(80);y+=10;const no=e.querySelector('.no'),num=no?clean(no.textContent):'',title=clean(e.textContent.replace(no?no.textContent:'','').trim());let x=MX;
   if(num){const w=wd(num,'F2',11)+12;box(MX,y,w,19,'#1a64c8',null,5);text(num,MX+6,y+13.5,'F2',11,'#ffffff');x=MX+w+8}text(title,x,y+14,'F2',15,'#14213d');hline(MX,MX+CW,y+25,'#5aa9ff',1.4);y+=34}
  function cover(d){const x=MX,w=CW,h=PH-MT-MB-4;op('q');rrp(x,MT,w,h,16);op('W n');const a=[20,23,42],b=[28,60,110],N=40;for(let i=0;i<N;i++){const t=i/(N-1),c=a.map((v,j)=>Math.round(v+(b[j]-v)*t*t));fill('#'+c.map(v=>('0'+v.toString(16)).slice(-2)).join(''));op(`${f2(x)} ${Y(MT+(i+1)*h/N+1)} ${f2(w)} ${f2(h/N+1.5)} re f`)}
   for(let r=150;r>0;r-=10){fill('#'+[0x1a+Math.round((150-r)*.1),0x30+Math.round((150-r)*.35),0x58+Math.round((150-r)*.7)].map(v=>('0'+Math.min(255,v).toString(16)).slice(-2)).join(''));circ(x+w-10,MT+10,r,'#'+[0x1c+Math.round((150-r)*.12),0x38+Math.round((150-r)*.4),0x6c+Math.round((150-r)*.75)].map(v=>('0'+Math.min(255,v).toString(16)).slice(-2)).join(''))}op('Q');
   const lg=d.querySelector('.logo');text('Pseudo',x+50,MT+80,'F2',32,'#ffffff');text(clean(lg.querySelector('b').textContent),x+50+wd('Pseudo','F2',32),MT+80,'F2',32,'#5aa9ff');
   text('Bedienungsanleitung',x+50,MT+250,'F2',31,'#ffffff');const L=lay(d.querySelector('p'),w-130,13,'#b9c4dd');L.forEach((l,i)=>drawLine(l,x+50,MT+268+i*19,19));
   hline(x+50,x+130,MT+h-84,'#5aa9ff',2);const by=lay(d.querySelector('.by'),w-110,9.5,'#9fb0d4');by.forEach((l,i)=>drawLine(l,x+50,MT+h-74+i*13,13));text(clean(d.querySelector('.ver').textContent),x+50,MT+h-30,'F1',9.5,'#9fb0d4');np()}

  function pre(e){const ls=e.textContent.replace(/\n$/,'').split('\n').map(clean),lh=11.2,bad=e.classList.contains('bad');const h=ls.length*lh+10;ensure(Math.min(h,120)+6);y+=2;
   let i=0;while(i<ls.length){const room=Math.floor((PH-MB-y-10)/lh);if(room<3){np();continue}const n=Math.min(room,ls.length-i);box(MX,y,CW,n*lh+8,bad?'#fdecee':'#f2f4fa','#d7dbe6',4);
    for(let k=0;k<n;k++)text(ls[i+k],MX+8,y+4+lh*(k+.78),'F4',8.6,bad?'#8a1c27':'#1f2430');y+=n*lh+8;i+=n}y+=5}
  function banner(d){const h=+(d.dataset.h||92);ensure(h+8);box(MX,y,CW,h,'#14213d',null,10);box(MX,y,5,h,'#5aa9ff',null);
   const kids=[...d.children];kids.forEach(k=>{const tg=k.className,t=clean(k.textContent);
    if(tg==='t1')text(t,MX+20,y+30,'F2',20,'#ffffff');else if(tg==='t2')text(t,MX+20,y+50,'F1',10.5,'#b9c4dd');else if(tg==='t3')text(t,MX+20,y+68,'F1',9.5,'#9fb0d4');
    else if(tg==='big'){text(t,PW-MX-18-wd(t,'F2',30),y+40,'F2',30,'#ffffff')}else if(tg==='sm'){text(t,PW-MX-18-wd(t,'F1',10),y+58,'F1',10,'#b9c4dd')}});y+=h+10}
  function toc(d){const it=[...d.children],half=Math.ceil(it.length/2),w=(CW-20)/2;it.forEach((e,i)=>{const col=i<half?0:1,row=i%half,x=MX+col*(w+20),yy=y+row*20,n=clean(e.querySelector('b').textContent),t=clean(e.textContent.replace(e.querySelector('b').textContent,'').trim());
   text(n,x,yy+13,'F2',10,'#1a64c8');text(t,x+22,yy+13,'F1',10,'#1f2430');hline(x,x+w,yy+19,'#cbd0dc',.5,true)});y+=half*20+6}
  // Bilder registrieren
  Object.keys(imgsB64).forEach((id,k)=>{const bin=atob(imgsB64[id]),b=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)b[i]=bin.charCodeAt(i);const inf=jpegInfo(b);imx[id]={...inf,k,b};imgs.push(imx[id])});
  np();
  [...doc.children].forEach(e=>{const tg=e.tagName.toLowerCase(),c=e.classList;
   if(c.contains('cover'))cover(e);else if(c.contains('pb'))np();
   else if(tg==='h1'){ensure(60);text(clean(e.textContent),MX,y+24,'F2',23,'#14213d');y+=42}
   else if(tg==='h2')h2(e);else if(tg==='h3'){ensure(44);y+=6;text(clean(e.textContent),MX,y+12,'F2',11.5,'#1a64c8');y+=19}
   else if(tg==='p')para(e);else if(tg==='ul')list(e);else if(tg==='ol')steps(e);else if(tg==='table')table(e);else if(tg==='pre')pre(e);else if(c.contains('banner'))banner(e);
   else if(tg==='figure')figure(e);else if(c.contains('two'))two(e);else if(c.contains('note'))note(e);else if(c.contains('toc'))toc(e)});
  pages.forEach((p,i)=>{if(!i&&!opt.noCover)return;cur=p;text(clean(opt.footer||'PseudoRithm · Bedienungsanleitung'),MX,PH-26,'F1',8,'#7a8194');const s='Seite '+(opt.noCover?i+1:i)+' / '+(opt.noCover?pages.length:pages.length-1);text(s,PW-MX-wd(s,'F1',8),PH-26,'F1',8,'#7a8194');hline(MX,PW-MX,PH-38,'#dfe3ec',.6)});
  return pdf(pages,imgs,opt.title)}
 function pdf(pages,imgs,ttl){const parts=[];let len=0;const off=[];const add=d=>{const u=typeof d==='string'?Uint8Array.from(d,c=>c.charCodeAt(0)&255):d;parts.push(u);len+=u.length};
  const nImg=imgs.length,first=8+nImg,total=first+pages.length*2;const obj=(n,body)=>{off[n]=len;add(`${n} 0 obj\n${body}\nendobj\n`)};
  add('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  obj(1,'<< /Type /Catalog /Pages 2 0 R /Lang (de-DE) >>');
  obj(2,`<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_,i)=>(first+i*2)+' 0 R').join(' ')}] >>`);
  Object.keys(FN).forEach((k,i)=>obj(3+i,`<< /Type /Font /Subtype /Type1 /BaseFont /${FN[k]} /Encoding /WinAnsiEncoding >>`));
  imgs.forEach((im,i)=>{const n=8+i;off[n]=len;add(`${n} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /${im.c===1?'DeviceGray':'DeviceRGB'} /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.b.length} >>\nstream\n`);add(im.b);add('\nendstream\nendobj\n')});
  const res=`<< /Font << ${Object.keys(FN).map((k,i)=>`/${k} ${3+i} 0 R`).join(' ')} >> /XObject << ${imgs.map((im,i)=>`/Im${i} ${8+i} 0 R`).join(' ')} >> >>`;
  pages.forEach((p,i)=>{const pn=first+i*2,cn=pn+1,s=p.join('\n');obj(pn,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${f2(PW)} ${f2(PH)}] /Resources ${res} /Contents ${cn} 0 R >>`);obj(cn,`<< /Length ${s.length} >>\nstream\n${s}\nendstream`)});
  const info=total;obj(info,'<< /Title ('+esc(ttl||'PseudoRithm - Bedienungsanleitung')+') /Author (Tim Seljunin) /Producer (PseudoRithm) >>');
  const xr=len;add(`xref\n0 ${info+1}\n0000000000 65535 f \n`);for(let n=1;n<=info;n++)add(('0000000000'+off[n]).slice(-10)+' 00000 n \n');
  add(`trailer\n<< /Size ${info+1} /Root 1 0 R /Info ${info} 0 R >>\nstartxref\n${xr}\n%%EOF`);
  return new Blob(parts,{type:'application/pdf'})}
 return{build}})();
/**
 * Lädt ein Skript genau einmal nach (relativer Pfad, funktioniert unter GitHub Pages und file://).
 * @param {string} src relative URL
 * @returns {Promise<void>}
 */
function loadScriptOnce(src){return new Promise((ok,fail)=>{const s=document.createElement('script');s.src=src;s.onload=()=>ok();s.onerror=()=>fail(new Error('Datei nicht ladbar: '+src));document.head.appendChild(s)})}
/**
 * Erzeugt die PDF-Anleitung und startet den Download.
 * Text (window.PR_MANUAL_SRC) und Bilder (window.PR_MANUAL_IMGS) liegen in data/manual-*.js und werden erst beim Klick geladen.
 * @returns {Promise<void>}
 */
async function dlManual(){const n=$('#mnote');
 try{n.textContent='Anleitung wird vorbereitet …';
  if(window.PR_MANUAL_SRC===undefined)await loadScriptOnce('data/manual-src.js');
  if(window.PR_MANUAL_IMGS===undefined)await loadScriptOnce('data/manual-images.js');
  const src=window.PR_MANUAL_SRC||'',im=window.PR_MANUAL_IMGS||{};if(!src.trim()){n.textContent='Die Anleitung ist in dieser Version nicht enthalten.';return}
  const blob=MP.build(src,im),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='PseudoRithm-Bedienungsanleitung.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
  n.textContent='Download gestartet …';setTimeout(()=>{n.textContent=''},3500)}
 catch(x){n.textContent='Anleitung konnte nicht erzeugt werden: '+x.message}}
