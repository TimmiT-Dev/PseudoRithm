/* ===== PseudoRithm · Algorithmus-Lernkarten (Kern: Oberfläche, Player, Ansichten) ===== */
(function(){'use strict';
const ALK=window.ALK={defs:[],byId:{}};
const $=s=>document.querySelector(s);
const X=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
ALK.X=X;
const CATS=[
 {id:'sort',name:'Sortieralgorithmen',ico:'↕️',desc:'Zahlen in die richtige Reihenfolge bringen'},
 {id:'search',name:'Suchen & Auswählen',ico:'🔎',desc:'Etwas in Daten oder Text finden'},
 {id:'ds',name:'Datenstrukturen',ico:'🗄️',desc:'Daten geschickt aufbewahren'},
 {id:'graph',name:'Graphen',ico:'🕸️',desc:'Netze aus Knoten und Kanten'},
 {id:'rec',name:'Rekursion',ico:'🔁',desc:'Ein Problem ruft sich selbst auf'},
 {id:'dp',name:'Dynamische Programmierung',ico:'🧮',desc:'Teilergebnisse merken statt neu rechnen'},
 {id:'greedy',name:'Greedy-Algorithmen',ico:'🥇',desc:'Immer die Wahl nehmen, die gerade am besten aussieht'},
 {id:'other',name:'Weitere Algorithmen',ico:'🧰',desc:'Primzahlen, Duplikate, …'}];
ALK.CATS=CATS;
ALK.add=function(d){if(ALK.byId[d.id]){ALK.defs[ALK.defs.indexOf(ALK.byId[d.id])]=d}else ALK.defs.push(d);ALK.byId[d.id]=d};
/* ---------- Aufzeichnung ---------- */
const MAXSTEPS=420;
class Err{constructor(m){this.m=m}}
/* Zahl mit Buchstaben (4a, 4b): rechnet und vergleicht wie die Zahl, wird aber als „4a“ angezeigt */
class Tg{constructor(v,t){this.v=v;this.t=t}valueOf(){return this.v}toString(){return this.v+this.t}toJSON(){return this.v+this.t}}
ALK.Tg=Tg;
ALK.Err=Err;
class Rec{
 constructor(def){this.def=def;this.S=[];this.c={};this.lab={};this.st=null;this.final='';this.code=(typeof EX!=='undefined'&&EX[def.ex]?EX[def.ex].c:'').split('\n')}
 L(snip,nth){let n=nth||0;for(let i=0;i<this.code.length;i++){if(this.code[i].includes(snip)){if(!n--)return i}}return -1}
 label(o){Object.assign(this.lab,o);for(const k in o)if(!(k in this.c))this.c[k]=0}
 inc(k,n){this.c[k]=(this.c[k]||0)+(n===undefined?1:n)}
 max(k,v){if(!(k in this.c)||v>this.c[k])this.c[k]=v}
 start(v,t,o){this.st={v,t,s:(o&&o.s)||null,c:{...this.c},ch:[],ln:-1};}
 step(v,t,o){o=o||{};if(this.S.length>=MAXSTEPS)throw new Err('Diese Eingabe ist zu groß für die Schritt-für-Schritt-Darstellung (mehr als '+MAXSTEPS+' Schritte). Nimm bitte weniger oder kleinere Werte.');
  this.S.push({v,t,ch:o.ch||[],s:o.s||null,ln:o.ln===undefined?-1:o.ln,inv:o.inv||null,grp:o.grp||null,c:{...this.c},hi:!!o.hi,kv:o.kv||null,kt:o.kt||null})}
}
ALK.Rec=Rec;
/* ---------- Hilfen für Ansichten ---------- */
ALK.fmt=(a,hi)=>'⟨'+a.map((x,i)=>hi&&hi.includes(i)?`<b class="lk-ch">${X(x)}</b>`:X(x)).join(', ')+'⟩';
ALK.A=(lab,a,o)=>Object.assign({k:'arr',lab,a:a.slice(),cls:{},ptr:{},dim:[],bars:false},o||{});
ALK.Vars=(rows,lab)=>({k:'vars',rows,lab});
/* ---------- Eingaben ---------- */
function parseIn(f,txt){txt=String(txt);if(f.t!=='str')txt=txt.trim();
 if(f.t==='arr'){if(!txt)return{e:'Bitte Zahlen eingeben, getrennt durch Komma oder Leerzeichen.'};
  const p=txt.replace(/[⟨⟩\[\]]/g,' ').split(/[\s,;]+/).filter(Boolean),tg=f.id==='A'&&f.tag!==false&&!ALK.noTag;
  if(p.some(x=>!(tg?/^-?\d+[a-zA-Z]?$/:/^-?\d+$/).test(x)))return{e:tg?'Nur ganze Zahlen erlaubt (z. B. 5, 2, 4). Gleiche Zahlen kannst du mit Buchstaben unterscheiden: 4a, 4b.':'Nur ganze Zahlen erlaubt (z. B. 5, 2, 4).'};
  const a=p.map(x=>parseInt(x,10));const mn=f.min||1,mx=f.max||10;
  if(a.length<mn)return{e:`Mindestens ${mn} Zahlen eingeben.`};if(a.length>mx)return{e:`Höchstens ${mx} Zahlen (sonst wird die Darstellung zu groß).`};
  const lo=f.lo===undefined?-99:f.lo,hi=f.hi===undefined?99:f.hi;if(a.some(x=>x<lo||x>hi))return{e:`Zahlen bitte zwischen ${lo} und ${hi}.`};
  if(tg){const L=p.map(x=>/[a-zA-Z]$/.test(x)?x.slice(-1).toLowerCase():''),used={};
   for(let i=0;i<a.length;i++)if(L[i]){const k=a[i]+L[i];if(used[k])return{e:`Die Bezeichnung ${a[i]}${L[i]} kommt zweimal vor – bitte unterschiedliche Buchstaben verwenden.`};used[k]=1}
   const cnt={};a.forEach(x=>cnt[x]=(cnt[x]||0)+1);const nx={};
   /* gleiche Zahlen ohne Buchstaben werden der Reihe nach 4a, 4b, 4c … genannt */
   for(let i=0;i<a.length;i++)if(!L[i]&&cnt[a[i]]>1){let k=nx[a[i]]||0;while(used[a[i]+String.fromCharCode(97+k)])k++;L[i]=String.fromCharCode(97+k);used[a[i]+L[i]]=1;nx[a[i]]=k+1}
   return{v:a.map((x,i)=>L[i]?new Tg(x,L[i]):x)}}
  return{v:a}}
 if(f.t==='int'){if(!/^-?\d+$/.test(txt))return{e:'Bitte eine ganze Zahl eingeben.'};const v=+txt;if(v<f.lo||v>f.hi)return{e:`Zahl zwischen ${f.lo} und ${f.hi} wählen.`};return{v}}
 if(f.t==='str'){if(!txt.trim()&&!f.empty)return{e:'Bitte Text eingeben.'};if(txt.length>f.maxLen)return{e:`Höchstens ${f.maxLen} Zeichen.`};if(f.min&&txt.length<f.min)return{e:`Mindestens ${f.min} Zeichen.`};
  const t=f.lower===false?txt:txt.toLowerCase();if(f.alpha&&!f.alpha.test(t))return{e:f.alphaMsg||'Unerlaubte Zeichen.'};return{v:t}}
 return{v:txt}}
function randArr(f){const n=f.rn||6,a=[];const lo=f.rlo===undefined?1:f.rlo,hi=f.rhi===undefined?9:f.rhi;for(let i=0;i<n;i++)a.push(lo+Math.floor(Math.random()*(hi-lo+1)));if(f.sorted)a.sort((x,y)=>x-y);if(f.distinct){const s=new Set();let k=0;while(s.size<n&&k++<500)s.add(lo+Math.floor(Math.random()*(hi-lo+1)));const r=[...s];if(f.sorted)r.sort((x,y)=>x-y);return r}return a}
/* ---------- Ansichten ---------- */
const CLS={cmp:'hc',sw:'hw',ok:'hf',sel:'lk-sel',bad:'lk-bad',cy:'lk-cy',lo:'lk-lo',hi:'lk-hi'};
function vArr(v){const a=v.a;const num=a.every(x=>typeof x==='number'||x instanceof Tg),mx=Math.max(1,...a.map(x=>num?Math.abs(x):0));
 const pt={};for(const k in v.ptr){(pt[v.ptr[k]]=pt[v.ptr[k]]||[]).push(k)}
 const AR=(v.fine||(v.arrows&&v.arrows.length))?(v.arrows||[]):null,CWD=34,GP=3,cxa=i=>i*(CWD+GP)+CWD/2,WA=a.length*(CWD+GP)-GP;
 let arT='',arB='';if(AR){const mkF=(o,top)=>{const x1=cxa(o.f),x2=cxa(o.t),d=Math.abs(x2-x1),h=Math.min(24,10+d*.2),y0=top?27:3,y1=top?y0-h*2:y0+h*2,xm=(x1+x2)/2,tx=x2-xm,ty=y0-y1,L=Math.hypot(tx,ty)||1,ux=tx/L,uy=ty/L,HL=11,HW=5.5,bx=x2-ux*HL,by=y0-uy*HL,col=top?'lk-ar-r':'lk-ar-g';
  return `<path d="M${x1} ${y0} Q${xm.toFixed(1)} ${y1.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}" class="lk-arp ${col}" fill="none"/><polygon points="${x2.toFixed(1)},${y0} ${(bx-uy*HW).toFixed(1)},${(by+ux*HW).toFixed(1)} ${(bx+uy*HW).toFixed(1)},${(by-ux*HW).toFixed(1)}" class="lk-arh ${col}"/>`};
  const mk=v.fine?mkF:(o,top)=>{const x1=cxa(o.f),x2=cxa(o.t),d=Math.abs(x2-x1),h=Math.min(22,8+d*.18),y0=top?25:1,y1=top?y0-h*1.6:y0+h*1.6,col=top?'lk-ar-r':'lk-ar-g',dir=x2>x1?-1:1;
  return `<path d="M${x1} ${y0} Q${(x1+x2)/2} ${y1} ${x2} ${y0}" class="lk-arp ${col}" fill="none"/><polygon points="${x2},${y0} ${x2-5},${top?y0-9:y0+9} ${x2+5},${top?y0-9:y0+9}" class="lk-arh ${col}"/>`};
  const SH=v.fine?32:28;arT=`<svg class="lk-arsvg" viewBox="0 0 ${WA} ${SH}" width="${WA}" height="${SH}">${AR.filter(o=>o.s==='top').map(o=>mk(o,true)).join('')}</svg>`;arB=`<svg class="lk-arsvg" viewBox="0 0 ${WA} ${SH}" width="${WA}" height="${SH}">${AR.filter(o=>o.s!=='top').map(o=>mk(o,false)).join('')}</svg>`}
 return `<div class="lk-vl">${v.lab?`<div class="lk-vlab">${X(v.lab)}</div>`:''}${AR?`<div class="lk-arw" style="width:${WA}px;max-width:100%">${arT}`:''}<div class="arr lk-arr">${a.map((x,i)=>{const c=(v.cls[i]?CLS[v.cls[i]]:'')+(v.dim.includes(i)?' lk-dim':'')+(v.glide&&i===v.glide.f?' lk-glf':'')+(v.glide&&i===v.glide.b?' lk-glb':'')+(v.sep&&v.sep.includes(i)?' lk-lvs':'');
  return `<div class="cl ${c}"${AR?` style="width:${CWD}px;min-width:${CWD}px"`:''}><span class="lk-ptr">${pt[i]?pt[i].map(X).join(','):''}</span>${v.bars&&num?`<div class="bar" style="height:${Math.max(4,Math.round(58*Math.abs(x)/mx))}px"></div>`:''}<b class="box">${x===null||x===undefined?'·':X(x)}</b><i>${v.off?i+v.off:i}</i></div>`}).join('')}</div>${AR?arB+'</div>':''}${v.note?`<div class="lk-vnote">${v.note}</div>`:''}</div>`}
function vVars(v){return `<div class="lk-vl">${v.lab?`<div class="lk-vlab">${X(v.lab)}</div>`:''}<div class="lk-vars">${v.rows.map(r=>`<div class="lk-var ${r[2]||''}"><span>${X(r[0])}</span><b>${X(r[1])}</b></div>`).join('')}</div></div>`}
function vStr(v){ // Text/Muster Ausrichtung
 const T=v.T.split(''),P=v.P.split('');let h=`<div class="lk-vl"><div class="lk-str"><div class="lk-srow"><span class="lk-sl">Text T</span>${T.map((c,i)=>`<div class="lk-sc ${(v.tc&&v.tc[i])||''}">${c===' '?'␣':X(c)}<i>${i}</i></div>`).join('')}</div>`;
 h+=`<div class="lk-srow"><span class="lk-sl">Muster P</span>${'<div class="lk-sc lk-gap"></div>'.repeat(Math.max(0,v.s))}${P.map((c,i)=>`<div class="lk-sc ${(v.pc&&v.pc[i])||''}">${c===' '?'␣':X(c)}<i>${i}</i></div>`).join('')}</div></div>${v.extra||''}${v.note?`<div class="lk-vnote">${v.note}</div>`:''}</div>`;return h}
function vTable(v){const rows=v.rows;return `<div class="lk-vl">${v.lab?`<div class="lk-vlab">${X(v.lab)}</div>`:''}<div class="lk-tw"><table class="lk-tab">${v.head?`<tr><th></th>${v.head.map(h=>`<th>${X(h)}</th>`).join('')}</tr>`:''}${rows.map((r,ri)=>`<tr>${v.side?`<th>${X(v.side[ri])}</th>`:''}${r.map((c,ci)=>`<td class="${(v.cls&&v.cls[ri+':'+ci])||''}">${c===null||c===undefined?'':X(c)}</td>`).join('')}</tr>`).join('')}</table></div>${v.note?`<div class="lk-vnote">${v.note}</div>`:''}</div>`}
function vStack(v){const a=v.a;return `<div class="lk-vl"><div class="lk-vlab">${X(v.lab||'')}</div><div class="lk-stk">${a.map((x,i)=>({x,i})).reverse().map(({x,i})=>`<div class="lk-sk ${i===v.top?'lk-top':''} ${x===null?'lk-empty':''} ${v.cls&&v.cls[i]?CLS[v.cls[i]]:''}"><i>${i}</i><b>${x===null?'':X(x)}</b>${i===v.top?'<em>← top</em>':''}</div>`).join('')}</div>${v.note?`<div class="lk-vnote">${v.note}</div>`:''}</div>`}
function vCalls(v){return `<div class="lk-vl"><div class="lk-vlab">${X(v.lab||'Aufrufstapel (oben = aktuell)')}</div><div class="lk-calls">${v.fr.slice().reverse().map((f,i)=>`<div class="lk-call ${f.c||''} ${i===0?'lk-curc':''}"><b>${X(f.f)}</b>${f.r!==undefined&&f.r!==null?`<span>→ ${X(f.r)}</span>`:''}</div>`).join('')||'<span class="mu">(leer)</span>'}</div>${v.note?`<div class="lk-vnote">${v.note}</div>`:''}</div>`}
/* Baum-Layout (binär, 2-3, Heap): Knoten {keys:[..],ch:[..|null],cls,note,sub} */
function drawTree(root,o){o=o||{};if(!root)return '<div class="mu">(leerer Baum)</div>';
 const AB=!!(o.arrows&&o.arrows.length),KW=26,PAD=9,GAP=AB?30:14,LV=AB?96:62;let xs=0,maxd=0;
 const w=n=>n.keys.length*KW+PAD;
 function lay(n,d){maxd=Math.max(maxd,d);n.d=d;const ch=(n.ch||[]);const real=ch.filter(Boolean);
  if(!real.length){n.x=xs+w(n)/2;xs+=w(n)+GAP;return}
  ch.forEach(c=>{if(c)lay(c,d+1);else{xs+=GAP*1.2}});
  const cs=real;n.x=(cs[0].x+cs[cs.length-1].x)/2;if(ch.length===2&&(!ch[0]||!ch[1])){n.x=ch[0]?cs[0].x+ (w(n)/2+GAP/2):cs[0].x-(w(n)/2+GAP/2)}}
 lay(root,0);const W=Math.max(xs,60)+4,H=(maxd+1)*LV+24;let lines='',nodes='';
 (function dr(n){(n.ch||[]).forEach(c=>{if(c){lines+=`<line x1="${n.x}" y1="${n.d*LV+30}" x2="${c.x}" y2="${c.d*LV+6}" class="lk-tl"/>`;dr(c)}})})(root);
 const nmap={};(function mp(n){if(n.id!==undefined)nmap[n.id]=n;(n.ch||[]).forEach(c=>c&&mp(c))})(root);
 let arrs='',ex0=0,ex1=0;(o.arrows||[]).forEach(a=>{const A=nmap[a.a],B=nmap[a.b];if(!A||!B)return;const ax=A.x,ay=A.d*LV+18,bx=B.x,by=B.d*LV+18,dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
  const cut=(n,ux,uy)=>Math.min((w(n)/2)/(Math.abs(ux)+1e-6),12/(Math.abs(uy)+1e-6))+3;
  const sx=ax+ux*cut(A,ux,uy),sy=ay+uy*cut(A,ux,uy),tx=bx-ux*(cut(B,ux,uy)+4),ty=by-uy*(cut(B,ux,uy)+4);
  const off=(a.bend||1)*(a.k||1)*Math.max(40,L*.45),mx=(sx+tx)/2-uy*off,my=(sy+ty)/2+ux*off;
  const hx=tx-mx,hy=ty-my,HL=Math.hypot(hx,hy)||1,hux=hx/HL,huy=hy/HL,bx2=tx-hux*10,by2=ty-huy*10,c=a.c||'g';
  const qx=.25*sx+.5*mx+.25*tx,qy=.25*sy+.5*my+.25*ty;ex0=Math.min(ex0,mx-4,qx-12);ex1=Math.max(ex1,mx+4,qx+12);
  arrs+=`<path d="M${sx.toFixed(1)} ${sy.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${bx2.toFixed(1)} ${by2.toFixed(1)}" class="lk-tarp ${c}"/><polygon points="${tx.toFixed(1)},${ty.toFixed(1)} ${(bx2-huy*6).toFixed(1)},${(by2+hux*6).toFixed(1)} ${(bx2+huy*6).toFixed(1)},${(by2-hux*6).toFixed(1)}" class="lk-tarh ${c}"/>${a.n?`<circle cx="${qx.toFixed(1)}" cy="${qy.toFixed(1)}" r="9" class="lk-tab-b ${c}"/><text x="${qx.toFixed(1)}" y="${(qy+4).toFixed(1)}" class="lk-tab-t">${a.n}</text>`:''}`});
 (function dn(n){const ww=w(n),x0=n.x-ww/2,y0=n.d*LV+6;nodes+=`<g class="lk-tn ${n.cls||''}"><rect x="${x0}" y="${y0}" width="${ww}" height="24" rx="6"/>${n.keys.map((k,i)=>`<text x="${x0+PAD/2+KW*i+KW/2}" y="${y0+16}">${X(k)}</text>`).join('')}${n.keys.length>1?n.keys.slice(1).map((k,i)=>`<line x1="${x0+PAD/2+KW*(i+1)}" y1="${y0+3}" x2="${x0+PAD/2+KW*(i+1)}" y2="${y0+21}" class="lk-tsep"/>`).join(''):''}${n.sub!==undefined?`<text x="${n.x}" y="${y0+38}" class="lk-tsub">${X(n.sub)}</text>`:''}</g>`;(n.ch||[]).forEach(c=>c&&dn(c))})(root);
 const vx=Math.min(0,ex0-6),vw=Math.max(W,ex1+6)-vx;return `<div class="lk-tree"><svg viewBox="${vx} 0 ${vw} ${H}" width="${Math.max(vw,220)}" height="${H}" style="max-width:100%">${lines}${nodes}${arrs}</svg></div>`}
ALK.drawTree=drawTree;
function vHeap(v){const a=v.a,hs=v.hs,N=a.length;let L=1;while((1<<L)-1<N)L++;
 const SL=42,R=15,LV=62,PL=52,W=(1<<(L-1))*SL,H=(L-1)*LV+2*R+18;
 const P=i=>{const d=31-Math.clz32(i+1),j=i-((1<<d)-1);return{d,x:PL+(j+.5)*W/(1<<d),y:R+2+d*LV}};
 let ln='',nd='',lv='';
 for(let d=0;d<L;d++)lv+=`<text x="2" y="${R+6+d*LV}" class="lk-tlv">Ebene ${d}</text>`;
 for(let i=1;i<hs;i++){const c=P(i),pp=(i-1)>>1,p=P(pp),dx=c.x-p.x,dy=c.y-p.y,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l;
  ln+=`<line x1="${(p.x+ux*R).toFixed(1)}" y1="${(p.y+uy*R).toFixed(1)}" x2="${(c.x-ux*R).toFixed(1)}" y2="${(c.y-uy*R).toFixed(1)}" class="lk-tl${v.act!==undefined&&pp===v.act?' lk-hl':''}"/>`}
 for(let i=0;i<hs;i++){const q=P(i);nd+=`<g class="lk-tn ${v.cls[i]||''}"><circle cx="${q.x.toFixed(1)}" cy="${q.y}" r="${R}"/><text x="${q.x.toFixed(1)}" y="${q.y+4}">${X(a[i])}</text><text x="${q.x.toFixed(1)}" y="${q.y+R+11}" class="lk-tsub">${i}</text></g>`}
 const WW=W+PL+4;
 return `<div class="lk-vl">${v.lab?`<div class="lk-vlab">${X(v.lab)}</div>`:''}<div class="lk-tree"><svg viewBox="0 0 ${WW} ${H}" width="${WW}" height="${H}" style="max-width:100%" role="img" aria-label="Heap als Baum">${lv}${ln}${nd}</svg></div><div class="lk-hcap">${v.cap||'&nbsp;'}</div></div>`}
function vTree(v){return `<div class="lk-vl">${v.lab?`<div class="lk-vlab">${X(v.lab)}</div>`:''}${drawTree(v.root,{arrows:v.arrows})}${v.note?`<div class="lk-vnote">${v.note}</div>`:''}</div>`}
/**
 * Zeichnet einen Graphen (Knoten im Kreis oder an festen Plätzen, Kanten mit optionalem Gewicht).
 * Optionale Felder (Vorlesung 9: Knoten heißen dort A, B, C …): names = Beschriftung je Knoten,
 * pos = feste Plätze [x, y] im Bereich 0…1 (wie auf den Folien), dl = Bezeichnung am Knotenwert (Standard „d“).
 * @param {object} v Ansicht {k:'graph', n, edges, dir, col, cur, d, ecls, names, pos, dl, note}
 * @returns {string} HTML mit SVG
 */
function vGraph(v){const n=v.n;let W,H;const P=[];
 if(v.pos){W=380;H=240;for(let i=0;i<n;i++){const q=v.pos[i]||[.5,.5];P.push([34+q[0]*(W-68),30+q[1]*(H-60)])}}
 else{const R=v.dir?Math.min(125,50+n*15):Math.min(95,28+n*9),cx=R+34,cy=R+26;W=cx*2;H=cy*2;for(let i=0;i<n;i++){const a=-Math.PI/2+2*Math.PI*i/n;P.push([cx+R*Math.cos(a),cy+R*Math.sin(a)])}}
 let s=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="max-width:100%">`,lab='';
 v.edges.forEach((E,ei)=>{const a=E[0],b=E[1],hl=(v.ecls&&v.ecls[ei])||'';
  if(!v.dir){s+=`<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" class="lk-ge ${hl}"/>`;if(E[2]!==undefined){lab+=`<text x="${(P[a][0]+P[b][0])/2}" y="${(P[a][1]+P[b][1])/2-4}" class="lk-gwt">${X(E[2])}</text>`}return}
  const [x1,y1]=P[a],[x2,y2]=P[b];let dx=x2-x1,dy=y2-y1;const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;const nx=-dy,ny=dx,off=Math.min(20,L*.16),mx=(x1+x2)/2+nx*off*2,my=(y1+y2)/2+ny*off*2;
  let sx=mx-x1,sy=my-y1;const sl=Math.hypot(sx,sy)||1;sx=x1+sx/sl*16;sy=y1+sy/sl*16;let tx=x2-mx,ty=y2-my;const tl=Math.hypot(tx,ty)||1;tx/=tl;ty/=tl;const ex=x2-tx*17,ey=y2-ty*17;
  s+=`<path d="M${sx.toFixed(1)} ${sy.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${(ex-tx*6).toFixed(1)} ${(ey-ty*6).toFixed(1)}" class="lk-ge ${hl}" fill="none"/><polygon points="${ex.toFixed(1)},${ey.toFixed(1)} ${(ex-tx*10+ty*5).toFixed(1)},${(ey-ty*10-tx*5).toFixed(1)} ${(ex-tx*10-ty*5).toFixed(1)},${(ey-ty*10+tx*5).toFixed(1)}" class="lk-ga ${hl}"/>`;
  if(E[2]!==undefined){const qx=.25*x1+.5*mx+.25*x2+nx*7,qy=.25*y1+.5*my+.25*y2+ny*7+3;lab+=`<text x="${qx.toFixed(1)}" y="${qy.toFixed(1)}" class="lk-gwt">${X(E[2])}</text>`}});
 s+=lab;
 P.forEach((p,i)=>{const c=(v.col&&v.col[i])||'w';s+=`<g class="lk-gn lk-g${c} ${v.cur===i?'lk-gcur':''}"><circle cx="${p[0]}" cy="${p[1]}" r="15"/><text x="${p[0]}" y="${p[1]+4}">${X(v.names?v.names[i]:i)}</text>${v.d&&v.d[i]!==undefined&&v.d[i]!==null&&(typeof v.d[i]==='string'||v.d[i]>=0)?`<text x="${p[0]+17}" y="${p[1]-13}" class="lk-gd">${v.dl===undefined?'d':X(v.dl)}=${X(v.d[i])}</text>`:''}</g>`});
 return `<div class="lk-vl"><div class="lk-graph">${s}</svg></div>${v.note?`<div class="lk-vnote">${v.note}</div>`:''}</div>`}
function vHtml(v){return `<div class="lk-vl">${v.html}</div>`}
function vHash(v){ // Ketten: rows
 return `<div class="lk-vl"><div class="lk-vlab">${X(v.lab||'Hashtabelle')}</div><div class="lk-hash">${v.rows.map((r,i)=>`<div class="lk-hr ${v.cur===i?'lk-hcur':''}"><span class="lk-hi">${i}</span>${r.length?r.map((x,j)=>`<b class="lk-hn ${(v.cls&&v.cls[i+':'+j])||''}">${X(x)}</b>`).join('<em>→</em>'):'<span class="mu">leer</span>'}</div>`).join('')}</div>${v.note?`<div class="lk-vnote">${v.note}</div>`:''}</div>`}

/* Merge Sort: Ebenen-Baum (Phase 1 Zerlegen von oben nach unten, Phase 2 Zusammenführen von unten nach oben) + „Werkstatt“ mit L und R */
function vMsort(v){const n=v.n,CW=38,CH=28,RH=60,LM=52,PD=8,nd=v.nodes;let D=0;nd.forEach(x=>{if(x.d>D)D=x.d});
 const mer=v.phase===2,rows=mer?2*D+1:D+1,W=LM+n*CW+PD,H=rows*RH+6;let ln='',g='',lab='';
 const sh=x=>!x.kids&&x.d===D; /* tiefste Blätter gehören zu beiden Hälften */
 for(let d=0;d<=D;d++)lab+=`<text x="4" y="${d*RH+CH/2+8}" class="lk-msl">Ebene ${d}${mer?' ↓':''}</text>`;
 if(mer)for(let d=D-1;d>=0;d--)lab+=`<text x="4" y="${(2*D-d)*RH+CH/2+8}" class="lk-msl lk-msm">Ebene ${d} ↑</text>`;
 const geo=(x,row)=>{const x0=LM+x.p*CW+2,w=(x.r-x.p+1)*CW-4;return{x0,w,y0:row*RH+4,cx:x0+w/2}};
 /* Zerlegungsbaum (oben) */
 nd.forEach(x=>{if(!x.vis||!x.kids)return;const a=geo(x,x.d);x.kids.forEach(id=>{const k=nd[id];if(!k.vis)return;const b=geo(k,k.d);ln+=`<line x1="${a.cx}" y1="${a.y0+CH}" x2="${b.cx}" y2="${b.y0}" class="lk-mline"/>`})});
 /* Zusammenführungsbaum (unten, gespiegelt) */
 const mrow=x=>sh(x)?D:2*D-x.d,shown=x=>mer&&(x.mv||sh(x));
 if(mer)nd.forEach(x=>{if(!x.kids||!x.mv)return;const a=geo(x,mrow(x));x.kids.forEach(id=>{const k=nd[id];if(!shown(k))return;const b=geo(k,mrow(k));ln+=`<line x1="${b.cx}" y1="${b.y0+CH}" x2="${a.cx}" y2="${a.y0}" class="lk-mline lk-mlm"/>`})});
 const draw=(x,row,vals,cc,st,lbl)=>{const G=geo(x,row),len=x.r-x.p+1,cw=G.w/len;let c='';
  for(let i=0;i<len;i++){const val=vals[i],pl=cc[i]==='sw';c+=`<rect x="${(G.x0+i*cw).toFixed(1)}" y="${G.y0}" width="${cw.toFixed(1)}" height="${CH}" class="${pl?'lk-msp':'lk-msc'}"/><text x="${(G.x0+i*cw+cw/2).toFixed(1)}" y="${G.y0+CH/2+4.5}" class="${val===null||val===undefined?'lk-msn':pl?'lk-mspt':''}">${val===null||val===undefined?'·':X(val)}</text>`}
  g+=`<g class="lk-mn lk-mn-${st}"><rect x="${G.x0}" y="${G.y0}" width="${G.w}" height="${CH}" rx="6" class="nb"/>${c}<text x="${G.x0+G.w/2}" y="${G.y0+CH+12}" class="lk-msi">${lbl}A[${x.p}${x.r>x.p?':'+x.r:''}]</text></g>`};
 nd.forEach(x=>{if(!x.vis)return;
  if(mer&&!sh(x))draw(x,x.d,x.v0,{},x.kids?'vis':'done','');
  else draw(x,x.d,mer?x.vals:x.v0,mer?x.cc:{},x.st,'')});
 if(mer)nd.forEach(x=>{if(!x.mv||sh(x))return;draw(x,mrow(x),x.vals,x.cc,x.st,'')});
 const tree=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="max-width:100%;height:auto" role="img" aria-label="Zerlegungs- und Zusammenführungsbaum">${lab}${ln}${g}</svg>`;
 const ph=v.phase===1?'<span class="lk-ph p1">Phase 1 · Zerlegen ↓</span>':'<span class="lk-ph p2">Phase 2 · Zusammenführen ↑ (unten wächst der Merge-Baum)</span>';
 let mw='';if(v.merge){const m=v.merge;
  mw=`<div class="lk-msw"><div class="lk-vlab"><b>MERGE-Werkstatt:</b> Hilfsfelder L und R (Kopien) – zusätzlicher Speicher: ${m.nL} + ${m.nR} = <b>${m.nL+m.nR} Plätze</b>. Ergebnis wird nach A[${m.p}:${m.r}] geschrieben (unten markiert).</div>`
   +vArr(ALK.A('L (linke Hälfte, Kopie)',m.L,{ptr:m.i<m.nL?{i:m.i}:{},cls:m.i<m.nL?{[m.i]:'sel'}:{},dim:m.L.map((_,t)=>t).filter(t=>t<m.i)}))
   +vArr(ALK.A('R (rechte Hälfte, Kopie)',m.R,{ptr:m.j<m.nR?{j:m.j}:{},cls:m.j<m.nR?{[m.j]:'sel'}:{},dim:m.R.map((_,t)=>t).filter(t=>t<m.j)}))+'</div>'}
 return `<div class="lk-vl"><div class="lk-phr">${ph}</div><div class="lk-mt">${tree}</div>${mw}</div>`}
/* Tausch zweier Zahlen sichtbar gemacht: herausnehmen (out) – über Kreuz tauschen (cross) */
function vSwap(v){const n=v.n,CW=46,LM=10,W=LM*2+n*CW,H=150,yA=100,ch=32,cw=38,yL=14;let g='',ar='';
 const cx=k=>LM+k*CW+CW/2,col={x:'lk-swx',y:'lk-swy'};
 for(let k=0;k<n;k++){const emp=(k===v.i||k===v.j),val=v.arr[k],ok=(v.okset?v.okset.includes(k):k<v.done)&&!emp,dm=v.lo!==undefined&&(k<v.lo||k>v.hi)&&!ok&&!emp,pv=v.piv===k&&!emp,rg=v.reg&&!emp&&!ok&&!pv&&!dm?(k>=v.reg.lo[0]&&k<=v.reg.lo[1]?' lk-swlo':k>=v.reg.hi[0]&&k<=v.reg.hi[1]?' lk-swhi':''):'';
  g+=`<g class="lk-swcell${emp?' lk-swemp':ok?' lk-swok':''}${dm?' lk-swdim':''}${pv?(v.reg?' lk-swpq':' lk-swpv'):''}${rg}"><rect x="${cx(k)-cw/2}" y="${yA}" width="${cw}" height="${ch}" rx="6"/>${emp?'':`<text x="${cx(k)}" y="${yA+ch/2+5}">${X(val)}</text>`}</g><text x="${cx(k)}" y="${yA+ch+14}" class="lk-swi">${k}</text>`}
 const cross=v.phase==='cross';
 if(!cross){[[v.i,'x'],[v.j,'y']].forEach(([k,w])=>{ar+=`<line x1="${cx(k)}" y1="${yA-2}" x2="${cx(k)}" y2="${yL+ch+10}" class="lk-swl ${w==='x'?'lk-swxl':'lk-swyl'}"/>`})}
 else{const ym=yL+ch+30;
  ar+=`<path d="M${cx(v.i)} ${yL+ch+4} C${cx(v.i)} ${ym+28} ${cx(v.j)} ${ym-26} ${cx(v.j)} ${yA-12}" class="lk-swp lk-swxl" fill="none"/><polygon points="${cx(v.j)-5},${yA-12} ${cx(v.j)+5},${yA-12} ${cx(v.j)},${yA-3}" class="lk-swxf"/>`
  +`<path d="M${cx(v.j)} ${yL+ch+4} C${cx(v.j)} ${ym+28} ${cx(v.i)} ${ym-26} ${cx(v.i)} ${yA-12}" class="lk-swp lk-swyl" fill="none"/><polygon points="${cx(v.i)-5},${yA-12} ${cx(v.i)+5},${yA-12} ${cx(v.i)},${yA-3}" class="lk-swyf"/>`}
 const cards=cross?[[v.x,v.j,'x'],[v.y,v.i,'y']]:[[v.x,v.i,'x'],[v.y,v.j,'y']];
 cards.forEach(([val,k,w])=>{g+=`<g class="lk-swcard ${col[w]}"><rect x="${cx(k)-cw/2}" y="${yL}" width="${cw}" height="${ch}" rx="6"/><text x="${cx(k)}" y="${yL+ch/2+5}">${X(val)}</text></g>`});
 const lab=cross?'② über Kreuz tauschen':'① beide Zahlen herausnehmen';
 return `<div class="lk-vl"><div class="lk-vlab"><b>${lab}</b> – oben liegen die beiden Zahlen in der Hand, im Feld sind ihre Plätze leer.</div><div class="lk-swv"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="max-width:100%;height:auto" role="img" aria-label="Zwei Zahlen werden getauscht">${ar}${g}</svg></div>${v.note?`<div class="lk-vnote">${v.note}</div>`:''}</div>`}

/* KMP: Text/Muster mit Indizes, rote Fehlvergleiche, Pfeil in die π-Tabelle (q − 1 = x) und Rückpfeil (π[x] = y), Verschiebe-Pfeil */
function vKmp(v){const PT=28,CW=26,LW=78,CH=30,Y={mi:0,t:16,mq:46,p:66,pi:146},T=v.T,P=v.P,s=v.s,pioff=v.pioff?s:0;
 const cols=Math.max(T.length,s+P.length+1,pioff+(v.pi||[]).length)+1,W=LW+cols*PT+6,H=(v.sh?250:v.lk?198:180);
 const cx=c=>LW+c*PT,mid=c=>cx(c)+CW/2,ch=c=>c===' '?'␣':X(c);
 let h='';
 const lab=(y,t)=>`<span class="lk-kl" style="top:${y+6}px">${X(t)}</span>`;
 h+=lab(Y.t,v.tl||'Text T')+lab(Y.p,v.pl||'Muster P')+(v.pi?lab(Y.pi,'Tabelle π'):'');
 const cell=(c,col,y,cls,idx,extra)=>`<div class="lk-sc lk-kc ${cls||''}" style="left:${cx(col)}px;top:${y}px"><b>${c}</b><i>${idx}</i></div>`;
 T.forEach((c,i)=>{h+=cell(ch(c),i,Y.t,(v.tc&&v.tc[i])||'',i)});
 P.forEach((c,i)=>{h+=cell(ch(c),s+i,Y.p,(v.pc&&v.pc[i])||'',i)});
 if(v.pi)v.pi.forEach((x,i)=>{h+=cell(x===null||x===undefined?'?':x,pioff+i,Y.pi,'lk-kp '+((v.pic&&v.pic[i])||''),i)});
 const mk=(col,y,t,k)=>`<div class="lk-km ${k}" style="left:${cx(col)-8}px;top:${y}px;width:${CW+16}px"><span>${X(t)}</span><u>▼</u></div>`;
 if(v.mi!=null)h+=mk(v.mi,Y.mi,(v.ml&&v.ml[0]||'i')+'='+v.mi,'i');
 if(v.mq!=null)h+=mk(s+v.mq,Y.mq,(v.ml&&v.ml[1]||'q')+'='+v.mq,'q');
 let svg='',bub='';
 const arrow=(x1,y1,x2,y2,col)=>{const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,bx=x2-ux*10,by=y2-uy*10;
  return `<line x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" class="lk-karl ${col}"/><polygon points="${x2},${y2} ${(bx-uy*5.5).toFixed(1)},${(by+ux*5.5).toFixed(1)} ${(bx+uy*5.5).toFixed(1)},${(by-ux*5.5).toFixed(1)}" class="lk-arh ${col}"/>`};
 const bubble=(x,y,t,col)=>`<div class="lk-kbl ${col}" style="left:${x}px;top:${y}px">${t}</div>`;
 if(v.lk){const L=v.lk,y1=Y.p+CH+2,y2=Y.pi-3,xa=mid(L.from),xb=mid(pioff+L.x)-5,xc=mid(pioff+L.x)+5,xt=mid(L.to);
  svg+=arrow(xa,y1,xb,y2,'lk-ar-r');svg+=arrow(xc,y2,xt,y1+1,'lk-ar-g');
  bub+=bubble(Math.max(xa,xb)+16,(y1+y2)/2-9,L.l1,'r').replace('class="lk-kbl','class="lk-kbl lk-kbr');
  bub+=`<div class="lk-ktag" style="left:${mid(pioff+L.x)}px;top:${Y.pi+CH+4}px">${L.l2}</div>`}
 if(v.sh){const S=v.sh,y=Y.pi+CH+46,xa=mid(S.a)-CW/2+2,xb=mid(S.b)-CW/2+2;
  svg+=`<line x1="${xa}" y1="${y-8}" x2="${xa}" y2="${y+8}" class="lk-karl lk-ar-r"/>`+arrow(xa,y,xb,y,'lk-ar-g');
  bub+=bubble(Math.max(8,xa-6),y-32,S.l,'g').replace('class="lk-kbl','class="lk-kbl lk-kbr')+`<div class="lk-ktag s" style="left:${xa}px;top:${y+10}px">alt</div><div class="lk-ktag s" style="left:${xb}px;top:${y+10}px">neu</div>`}
 const chips=(v.chips||[]).map(c=>`<span class="lk-kchip"><em>${X(c[0])}</em> = <b>${X(c[1])}</b></span>`).join('');
 return `<div class="lk-vl"><div class="lk-str"><div class="lk-kmp" style="width:${W}px;height:${H}px">${h}<svg class="lk-kar" width="${W}" height="${H}">${svg}</svg>${bub}</div></div>${chips?`<div class="lk-kst">${chips}<span class="lk-kleg"><i class="g"></i>passt <i class="r"></i>passt nicht <i class="y"></i>wird verglichen</span></div>`:''}${v.note?`<div class="lk-vnote">${v.note}</div>`:''}</div>`}
const RV={kmp:vKmp,swap:vSwap,arr:vArr,vars:vVars,str:vStr,table:vTable,stack:vStack,calls:vCalls,tree:vTree,heap:vHeap,graph:vGraph,html:vHtml,hash:vHash,msort:vMsort};
ALK.views=RV;
ALK.renderViews=vs=>vs.map(v=>RV[v.k](v)).join('');
/* Ansicht setzen, ohne dass lange Text-/Mustertafeln (Zeichenkettensuche) an den Anfang zurückspringen; das gerade verglichene Zeichen bleibt im Bild */
ALK.setViews=(el,html)=>{const o=el.querySelector('.lk-str'),keep=o?o.scrollLeft:0;el.innerHTML=html;const n=el.querySelector('.lk-str');if(!n)return;n.scrollLeft=keep;
 const c=n.querySelector('.lk-kmp .lk-km.i')||n.querySelector('.lk-srow .lk-sc.cmp,.lk-srow .lk-sc.no');if(!c)return;
 const b=n.getBoundingClientRect(),r=c.getBoundingClientRect();if(!b.width)return;
 const lab=80;if(r.left<b.left+lab||r.right>b.right-12){n.scrollLeft+=(r.left+r.width/2)-(b.left+b.width*0.6)}}
const CSS=`
#lk{position:fixed;inset:0;background:var(--ov);display:none;z-index:60;align-items:center;justify-content:center;padding:12px}#lk.open{display:flex}
#lk .lkbox{background:var(--p);border:1px solid var(--bd);border-radius:14px;width:min(1180px,100%);height:min(96vh,1000px);display:flex;flex-direction:column;box-shadow:0 24px 70px var(--sh);animation:f .2s;overflow:hidden}
.lk-h{display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:1px solid var(--bd);flex-wrap:wrap}.lk-h h2{margin:0;font-size:18px;flex:1;min-width:160px}
.lk-h .lk-chip{font:600 11px system-ui;padding:2px 9px;border-radius:10px;background:var(--ib);color:var(--ibt)}
.lk-nav{display:flex;gap:6px;flex-wrap:wrap;padding:8px 16px;border-bottom:1px solid var(--bd);background:var(--p3)}.lk-nav button{font-size:12px;padding:3px 10px}
.lk-body{overflow:auto;padding:14px 18px 26px;flex:1;scroll-behavior:smooth;line-height:1.6}
.lk-sec{background:var(--bg);border:1px solid var(--bd);border-radius:12px;padding:14px 16px;margin:0 0 16px}
.lk-sec>h3{margin:0 0 10px;font-size:17px;color:var(--ac);display:flex;gap:8px;align-items:center}.lk-sec>h3 .lk-no.lk-nom{width:auto;min-width:24px;padding:0 6px;border-radius:12px}.lk-sec>h3 .lk-no{background:var(--ac);color:#fff;border-radius:50%;width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;font-size:13px}
.lk-sec h4{margin:14px 0 4px;font-size:14px;color:var(--lead)}
.lk-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:16px;align-items:start}
@media(max-width:900px){.lk-two,.lk-pc{grid-template-columns:1fr!important}}
.lk-eli p{margin:6px 0}.lk-eli ol{margin:6px 0 6px 20px;padding:0}.lk-eli li{margin:4px 0}
.lk-box{border-left:4px solid var(--ac);background:var(--p);border-radius:0 8px 8px 0;padding:8px 12px;margin:8px 0}.lk-box.ok{border-color:var(--ok)}.lk-box.wa{border-color:var(--wa)}.lk-box.er{border-color:var(--er)}
.lk-anim{background:var(--p);border:1px solid var(--bd);border-radius:10px;padding:10px;position:sticky;top:0}
.lk-in{display:grid;gap:6px;margin-bottom:8px}.lk-in label{display:flex;flex-direction:column;font-size:12px;color:var(--mu)}.lk-in input{background:var(--bg);border:1px solid var(--bd);border-radius:6px;padding:5px 8px;font:13px ui-monospace,Menlo,monospace;color:var(--tx)}.lk-in input.bad{border-color:var(--er)}
.lk-in .lk-e{color:var(--er);font-size:12px}.lk-inb{display:flex;gap:6px;flex-wrap:wrap}.lk-inb button{font-size:12px;padding:2px 9px}
.lk-view{min-height:130px;background:var(--bg);border:1px solid var(--bd);border-radius:8px;padding:8px;overflow:auto}
.lk-txt{margin:8px 0;padding:8px 10px;border-radius:8px;background:var(--ib);color:var(--ibt);min-height:3.2em;font-size:13.5px}
.lk-ctl{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.lk-ctl input[type=range]{flex:1;min-width:90px}.lk-ctl button{padding:3px 10px}.lk-ctl select{padding:3px 6px;font-size:12px}
.lk-live{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.lk-live span{background:var(--p2);border:1px solid var(--bd);border-radius:8px;padding:2px 8px;font-size:12px}.lk-live b{color:var(--ac)}
.lk-vl{margin:4px 0 10px}.lk-vlab{font-size:12px;color:var(--mu);margin-bottom:2px}.lk-vnote{font-size:12px;color:var(--mu);margin-top:2px}
.lk-arr .cl{min-width:30px;position:relative}.lk-ptr{font:700 11px ui-monospace,monospace;color:var(--ac);height:14px;white-space:nowrap}
.lk-dim{opacity:.35}.lk-sel .bar,.lk-sel b{background:#5aa9ff!important;color:#fff}.lk-bad .bar,.lk-bad b{background:var(--er)!important;color:#fff}
.lk-vars{display:flex;gap:8px;flex-wrap:wrap}.lk-var{display:flex;align-items:center;gap:6px;background:var(--p2);border:1px solid var(--bd);border-radius:8px;padding:3px 9px;font:13px ui-monospace,monospace}.lk-var span{color:var(--mu)}.lk-var.hl{border-color:var(--hlc);background:var(--y1)}.lk-var.new{border-color:var(--hlf)}
.lk-srow{display:flex;gap:2px;margin:2px 0;align-items:flex-end}.lk-sl{width:70px;font-size:11px;color:var(--mu);align-self:center;flex:none}.lk-sc{width:26px;height:30px;flex:none;border:1px solid var(--bd);border-radius:4px;display:flex;align-items:center;justify-content:center;font:13px ui-monospace,monospace;position:relative;background:var(--p)}.lk-sc i{position:absolute;bottom:-14px;font-size:9px;color:var(--mu);font-style:normal}.lk-sc.lk-gap{border:none;background:none}.lk-sc.ok{background:var(--hlf);color:#111}.lk-sc.no{background:var(--hlw);color:#fff}.lk-sc.cmp{background:var(--hlc);color:#111}.lk-sc.dim{opacity:.4}.lk-sc.sel{background:#5aa9ff;color:#fff}
.lk-str{overflow-x:auto;padding-bottom:16px}.lk-kx h5{margin:12px 0 4px;font-size:14px;color:var(--ac)}.lk-kx .lk-kq{background:var(--p2);border-left:3px solid var(--ac);padding:6px 10px;border-radius:4px}.lk-kt td,.lk-kt th{font-size:12.5px;padding:3px 8px}.lk-kt td{text-align:left}.lk-kt td:first-child,.lk-kt td:last-child{text-align:center}.lk-kmp{position:relative;font:13px ui-monospace,monospace}.lk-kmp .lk-kc{position:absolute;height:30px}.lk-kmp .lk-kc b{font-weight:600}.lk-kmp .lk-kc i{top:1px;left:2px;bottom:auto;font-size:8px}.lk-kmp .lk-kp{background:var(--p2);border-style:dashed}.lk-kmp .lk-kp.sel{background:#5aa9ff;color:#fff;border-style:solid}.lk-kmp .lk-kc.dim{opacity:.35}.lk-kl{position:absolute;left:0;width:72px;font:11px system-ui;color:var(--mu)}
.lk-km{position:absolute;display:flex;flex-direction:column;align-items:center;font:700 11px ui-monospace,monospace;line-height:1}.lk-km u{text-decoration:none;font-size:10px}.lk-km.i{color:var(--ac)}.lk-km.q{color:#ff9500}.lk-kar{position:absolute;left:0;top:0;pointer-events:none;overflow:visible}.lk-karl{stroke-width:2;fill:none}
.lk-kbl.lk-kbr{transform:none}.lk-kbl{position:absolute;transform:translate(-50%,0);background:var(--bg);border:1.5px solid var(--bd);border-radius:10px;padding:0 7px;font:700 11.5px ui-monospace,monospace;white-space:nowrap;z-index:2}.lk-kbl.r{border-color:#ff3b30;color:#ff3b30}.lk-kbl.g{border-color:#34c759;color:#1c9a3e}
.lk-ktag{position:absolute;transform:translate(-50%,0);font:700 11px ui-monospace,monospace;color:#1c7bd6;white-space:nowrap}.lk-ktag.s{color:var(--mu);font-weight:400}
.lk-kst{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:4px}.lk-kchip{background:var(--p2);border:1px solid var(--bd);border-radius:8px;padding:3px 12px;font:15px ui-monospace,monospace}.lk-kchip em{font-style:normal;font-weight:700;color:var(--ac)}.lk-kchip b{font-size:17px}.lk-kleg{margin-left:auto;font-size:11px;color:var(--mu)}.lk-kleg i{display:inline-block;width:11px;height:11px;border-radius:3px;margin:0 3px 0 8px;vertical-align:-1px}.lk-kleg i.g{background:var(--hlf)}.lk-kleg i.r{background:var(--hlw)}.lk-kleg i.y{background:var(--hlc)}

.lk-tw{overflow:auto}.lk-tab{border-collapse:collapse;font:12.5px ui-monospace,monospace}.lk-tab th,.lk-tab td{border:1px solid var(--bd);padding:3px 8px;text-align:center;min-width:28px}.lk-tab th{background:var(--th);color:var(--mu);font-weight:600}.lk-ch{background:var(--hlc);color:#111;border-radius:3px;padding:0 3px;font-weight:700}
.lk-tab td.hc{background:var(--hlc);color:#111}.lk-tab td.hw{background:var(--hlw);color:#fff}.lk-tab td.hf{background:var(--hlf);color:#111}.lk-tab td.lk-sel{background:#5aa9ff;color:#fff}.lk-tab td.lk-dim{opacity:.4}
.lk-stk{display:flex;flex-direction:column;gap:3px;width:150px}.lk-sk{display:flex;gap:6px;align-items:center;border:1px solid var(--bd);border-radius:6px;padding:3px 8px;background:var(--p);font:13px ui-monospace,monospace;min-height:28px}.lk-sk i{color:var(--mu);font-size:10px;width:14px}.lk-sk.lk-empty{opacity:.35}.lk-sk em{color:var(--ac);font-size:11px;margin-left:auto}.lk-sk.lk-top{border-color:var(--ac)}
.lk-calls{display:flex;flex-direction:column;gap:3px;max-width:340px}.lk-call{border:1px solid var(--bd);border-radius:6px;padding:3px 9px;background:var(--p);font:13px ui-monospace,monospace;display:flex;gap:8px}.lk-call span{color:var(--ok);margin-left:auto}.lk-curc{border-color:var(--ac);background:var(--ib);color:var(--ibt)}.lk-call.ret{border-color:var(--ok)}.lk-call.memo{border-color:var(--wa);background:var(--y1);color:var(--tx)}
.lk-tree{overflow:auto}.lk-tree svg{display:block;margin:0 auto}.lk-tn rect{fill:var(--p);stroke:var(--bd);stroke-width:1.4}.lk-tn text{fill:var(--tx);font:600 12px ui-monospace,monospace;text-anchor:middle}.lk-tn .lk-tsub{font:10px system-ui;fill:var(--mu)}.lk-tl{stroke:var(--nl);stroke-width:1.4}.lk-tsep{stroke:var(--bd)}
.lk-tn circle{fill:var(--p);stroke:var(--bd);stroke-width:1.4}.lk-tn.hc circle{fill:var(--hlc)}.lk-tn.hw circle{fill:var(--hlw)}.lk-tn.hf circle{fill:var(--hlf)}.lk-tn.lk-sel circle{fill:#5aa9ff}.lk-tn.hc .lk-tsub,.lk-tn.hw .lk-tsub,.lk-tn.hf .lk-tsub,.lk-tn.lk-sel .lk-tsub{fill:var(--mu)}.lk-tl.lk-hl{stroke:#5aa9ff;stroke-width:3.2}.lk-tlv{font:10px system-ui;fill:var(--mu)}.lk-hcap{color:#e8861f;font-weight:600;font-size:13px;margin-top:6px;text-align:center;min-height:20px}.cl.lk-lvs{margin-left:16px;position:relative}.cl.lk-lvs::before{content:'';position:absolute;left:-9px;top:0;bottom:0;border-left:2px dashed var(--bd)}.lk-tarp{fill:none;stroke-width:2.8;stroke-linecap:round}.lk-tarp.g{stroke:#2ea043}.lk-tarp.r{stroke:#e5534b}.lk-tarp.o{stroke:#e8861f;stroke-dasharray:6 4}.lk-tarh.g,.lk-tab-b.g{fill:#2ea043}.lk-tarh.r,.lk-tab-b.r{fill:#e5534b}.lk-tarh.o,.lk-tab-b.o{fill:#e8861f}.lk-tab-t{fill:#fff;font:700 11px system-ui;text-anchor:middle}.lk-tn.hc rect{fill:var(--hlc)}.lk-tn.hc text{fill:#111}.lk-tn.hw rect{fill:var(--hlw)}.lk-tn.hw text{fill:#fff}.lk-tn.hf rect{fill:var(--hlf)}.lk-tn.hf text{fill:#111}.lk-tn.lk-sel rect{fill:#5aa9ff}.lk-tn.lk-sel text{fill:#fff}.lk-tn.lk-dim{opacity:.35}
.lk-ge{stroke:var(--nl);stroke-width:1.6}.lk-ge.hf{stroke:var(--hlf);stroke-width:3}.lk-ge.hc{stroke:var(--hlc);stroke-width:3}.lk-ga{fill:var(--nl)}.lk-ga.hf{fill:var(--hlf)}.lk-ga.hc{fill:var(--hlc)}.lk-gwt{fill:var(--tx);font:700 11px ui-monospace,monospace;text-anchor:middle;paint-order:stroke;stroke:var(--p);stroke-width:3px}
.lk-gn circle{fill:var(--p);stroke:var(--nl);stroke-width:2}.lk-gn text{fill:var(--tx);font:700 12px ui-monospace,monospace;text-anchor:middle}.lk-gn .lk-gd{fill:var(--ac);font:600 10px system-ui}.lk-gg circle{fill:#9a9aa8}.lk-gg text{fill:#111}.lk-gb circle{fill:#3b3f50}.lk-gb text{fill:#fff}.lk-gcur circle{stroke:var(--hlc);stroke-width:4}.lk-ge.hw{stroke:var(--hlw);stroke-width:3}.lk-ga.hw{fill:var(--hlw)}.lk-ge.hv{stroke:#3b82f6;stroke-width:3}.lk-ga.hv{fill:#3b82f6}.lk-ge.hq{stroke:#e8861f;stroke-width:3;stroke-dasharray:7 3}.lk-ga.hq{fill:#e8861f}.lk-ge.lk-gx{stroke-dasharray:5 4;opacity:.4}.lk-ga.lk-gx{opacity:.4}.lk-go circle{fill:var(--hlc)}.lk-go text{fill:#111}.lk-gf circle{fill:var(--hlf)}.lk-gf text{fill:#111}.lk-gk0 circle{fill:#9ecbff}.lk-gk1 circle{fill:#ffb38a}.lk-gk2 circle{fill:#c9a7ff}.lk-gk3 circle{fill:#ffe08a}.lk-gk4 circle{fill:#9be3c6}.lk-gk5 circle{fill:#ff9ec4}.lk-gk0 text,.lk-gk1 text,.lk-gk2 text,.lk-gk3 text,.lk-gk4 text,.lk-gk5 text{fill:#111}
.lk-hash{display:flex;flex-direction:column;gap:3px}.lk-hr{display:flex;align-items:center;gap:5px;min-height:28px;border:1px solid var(--bd);border-radius:6px;padding:2px 8px;background:var(--p)}.lk-hr.lk-hcur{border-color:var(--ac)}.lk-hi{font:11px ui-monospace,monospace;color:var(--mu);width:20px}.lk-hn{border:1px solid var(--bd);border-radius:5px;padding:1px 8px;font:13px ui-monospace,monospace;background:var(--bg)}.lk-hn.hc{background:var(--hlc);color:#111}.lk-hn.hf{background:var(--hlf);color:#111}.lk-hn.hw{background:var(--hlw);color:#fff}.lk-hr em{color:var(--mu);font-style:normal}
.lk-tabw{max-height:430px;overflow:auto;border:1px solid var(--bd);border-radius:8px;background:var(--p)}.lk-calc{width:100%;border-collapse:collapse;font-size:13px}.lk-calc th{position:sticky;top:0;background:var(--th);text-align:left;padding:5px 8px;border-bottom:1px solid var(--bd);z-index:1}.lk-calc td{padding:5px 8px;border-bottom:1px solid var(--bd);vertical-align:top}.lk-calc tr{cursor:pointer}.lk-calc tr:hover td{background:var(--p2)}.lk-calc tr.cur td{background:var(--sel);box-shadow:inset 3px 0 0 var(--ac)}.lk-calc td:first-child{white-space:nowrap;color:var(--mu);font-weight:600}.lk-calc td.st{font:13px ui-monospace,monospace;white-space:nowrap}.lk-calc td.st b.lk-ch{background:var(--hlc);color:#111;border-radius:3px;padding:0 3px}.lk-calc td.rm{color:var(--tx);min-width:240px}.lk-calc tr.grp td{background:var(--th);color:var(--ac);font-weight:700;cursor:default}.lk-calc tr.fut td{opacity:.55}
.lk-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px}.lk-stat{background:var(--p);border:1px solid var(--bd);border-radius:10px;padding:8px 12px}.lk-stat b{display:block;font:700 22px ui-monospace,monospace;color:var(--ac)}.lk-stat span{font-size:12px;color:var(--mu)}
.lk-o{display:inline-block;font:700 18px ui-monospace,monospace;color:var(--ac);background:var(--ib);border-radius:8px;padding:1px 10px}.lk-cases{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.lk-case{background:var(--p);border:1px solid var(--bd);border-radius:10px;padding:6px 12px;min-width:140px}.lk-case span{font-size:12px;color:var(--mu);display:block}.lk-case b{font:700 17px ui-monospace,monospace;color:var(--ac)}
.lk-pc{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:16px;align-items:start}.lk-code{background:var(--cb);border-radius:8px;padding:8px 0;font:12.5px/1.6 ui-monospace,Menlo,Consolas,monospace;overflow:auto;max-height:520px}.lk-code div{padding:0 12px;white-space:pre}.lk-code div.on{background:var(--sel);box-shadow:inset 3px 0 0 var(--ac)}.lk-code .n{color:var(--mu);display:inline-block;width:2em;user-select:none}
.lk-vt{width:100%;border-collapse:collapse;font-size:13px}.lk-vt td{border-bottom:1px solid var(--bd);padding:4px 8px;vertical-align:top}.lk-vt td:first-child{font:700 13px ui-monospace,monospace;color:var(--fn);white-space:nowrap}
.lk-pn{display:grid;grid-template-columns:1fr 1fr;gap:14px}@media(max-width:760px){.lk-pn{grid-template-columns:1fr}}.lk-pn ul{margin:4px 0 4px 18px;padding:0}.lk-pn li{margin:4px 0}.lk-pn .pro,.lk-pn .con{border-radius:10px;padding:10px 14px;border:1px solid var(--bd)}.lk-pn .pro{border-top:4px solid var(--ok)}.lk-pn .con{border-top:4px solid var(--er)}.lk-pn h4{margin:0 0 4px!important}
.lk-3{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:8px 0}.lk-3>div{background:var(--p);border:1px solid var(--bd);border-radius:10px;padding:8px 12px}.lk-3 h5{margin:0 0 3px;color:var(--ac);font-size:13px}
.lk-live-inv{background:var(--p);border:1px dashed var(--ac);border-radius:10px;padding:8px 12px;margin:8px 0}
.lk-ov{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}.lk-oc{background:var(--p);border:1px solid var(--bd);border-radius:10px;padding:10px 12px;cursor:pointer;text-align:left;display:block;color:var(--tx)}.lk-oc:hover{border-color:var(--ac);transform:translateY(-1px)}.lk-oc b{display:block;font-size:14px}.lk-oc span{font-size:12px;color:var(--mu);display:block;margin:2px 0 4px}.lk-oc em{font:600 11px ui-monospace,monospace;font-style:normal;color:var(--ac)}
.lk-cat{margin-bottom:18px}.lk-cat h3{margin:0 0 2px;font-size:16px}.lk-cat p{margin:0 0 8px;color:var(--mu);font-size:13px}
.lk-q{width:100%;background:var(--bg);border:1px solid var(--bd);border-radius:8px;padding:8px 12px;margin-bottom:12px}
#lkEntry{background:linear-gradient(135deg,var(--ib),var(--p2));border:1px solid var(--ac);border-radius:10px;padding:10px 12px;margin:10px 10px 0}#lkEntry h4{margin:0 0 3px;color:var(--ibt);font-size:14px}#lkEntry p{margin:0 0 8px;font-size:12.5px;color:var(--tx)}#lkEntry button{background:var(--rb1);border-color:var(--rb2);color:#fff;font-weight:600;width:100%;padding:6px}#lkEntry button:hover{background:var(--rb3)}
#lkSep{margin:12px 10px 0;font:600 11px system-ui;text-transform:uppercase;letter-spacing:.06em;color:var(--mu);border-top:1px solid var(--bd);padding-top:8px}
.lk-note{font-size:12.5px;color:var(--mu)}.lk-w{font-size:12.5px;color:var(--wa);margin:4px 0}
/* --- Spalten, Dropdowns, Vergleich, Download, Merge-Ansicht (Version 12) --- */
.lk-cmp .lkbox{width:min(1780px,100%)!important}.lk-h select{max-width:220px;padding:3px 6px;font-size:13px}.lk-h .lk-sw{display:flex;align-items:center;gap:5px;font-size:12px;color:var(--mu)}
.lk-h .lk-dl,.lk-colh .lk-dl{background:var(--rb1);border-color:var(--rb2);color:#fff;font-weight:700;padding:4px 14px;box-shadow:0 1px 6px #0003;white-space:nowrap}.lk-dl:hover:not(:disabled){background:var(--rb3);border-color:var(--rb3)}.lk-dl:disabled{opacity:.6;cursor:wait}
.lk-h h2{display:flex;align-items:center;gap:6px;flex-wrap:nowrap;white-space:nowrap}.lk-h select.lk-tsel{max-width:min(520px,100%);font:700 18px system-ui;color:var(--tx);background:var(--p2);border:1px solid var(--bd);border-radius:9px;padding:3px 8px;cursor:pointer}.lk-h select.lk-tsel:hover{border-color:var(--ac)}.lk-h select.lk-tsel option,.lk-h select.lk-tsel optgroup{font:14px system-ui;background:var(--p);color:var(--tx)}.lk-h h2 .lk-sub{font-weight:400;color:var(--mu);font-size:13px;margin-left:6px}
.lk-body{display:flex;min-height:0;overflow:hidden;padding:10px 12px 12px}.lk-body.ov{display:block;overflow:auto;padding:14px 18px 26px}
.lk-cols{flex:1;display:grid;gap:10px;min-height:0;min-width:0;grid-template-columns:repeat(var(--nc,1),minmax(0,1fr))}
.lk-col{display:flex;flex-direction:column;min-height:0;min-width:0;border:1px solid var(--bd);border-radius:12px;background:var(--bg);overflow:hidden;container-type:inline-size}
.lk-cols.n1 .lk-col{border:none;background:none;border-radius:0}.lk-cols.n1 .lk-colh{display:none}
.lk-colh{display:flex;align-items:center;gap:8px;padding:7px 10px;background:var(--p3);border-bottom:1px solid var(--bd);flex-wrap:wrap}.lk-colh b{flex:1;min-width:110px;font-size:14px}.lk-colh .lk-dl{padding:2px 10px;font-size:12px}
.lk-colb{overflow:auto;flex:1;min-height:0;position:relative;padding:8px 8px 24px;scroll-behavior:smooth;line-height:1.6}.lk-cols.n1 .lk-colb{padding:6px 10px 26px}
.lk-col .lk-sec{padding:12px 13px;margin-bottom:14px}.lk-cols.n1 .lk-sec{padding:14px 16px}
@container (max-width:780px){.lk-two,.lk-pc,.lk-pn{grid-template-columns:minmax(0,1fr)!important}.lk-anim{position:static;order:-1}.lk-col .lk-sec>h3{font-size:15px}}
@media(max-width:860px){.lk-cols.n2,.lk-cols.n3{grid-template-columns:minmax(0,1fr);overflow:auto;align-content:start}.lk-cols.n2 .lk-col,.lk-cols.n3 .lk-col{min-height:88vh}.lk-h select{max-width:150px}}
.lk-kh{font-weight:700;color:var(--ac);margin-bottom:2px}.lk-kls{margin:2px 0 0 18px;padding:0}.lk-kls li{margin:2px 0}
.lk-ip{border-width:2px}.lk-ip.ok{border-color:var(--ok)}.lk-ip.er{border-color:var(--er)}.lk-ip.wa{border-color:var(--wa)}.lk-ip.ok b{color:var(--ok)}.lk-ip.er b{color:var(--er)}.lk-ip.wa b{color:var(--wa)}
.lk-seg[hidden]{display:none}.lk-seg{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:0 0 8px;font-size:12px;color:var(--mu)}.lk-seg button{padding:3px 11px;font-size:12px;border-radius:999px;border:1px solid var(--bd);background:var(--p2);color:var(--tx);cursor:pointer}.lk-seg button small{color:var(--mu);font-size:11px}.lk-seg button.on{border-color:var(--ac);background:var(--sel);font-weight:700;box-shadow:0 0 0 1px var(--ac)}.lk-seg button.on small{color:var(--tx)}.lk-seg button:hover{border-color:var(--ac)}.lk-stepmode{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 8px}.lk-stepmode .lk-note{margin:0}
.lk-mt{overflow:auto;padding:2px 0}.lk-mt svg{display:block;margin:0 auto}
.lk-mn .nb{fill:var(--p);stroke:var(--bd);stroke-width:1.4}.lk-msc{fill:none;stroke:var(--bd);stroke-width:1}.lk-msp{fill:var(--hlf);stroke:var(--bd);stroke-width:1}
.lk-mn text{fill:var(--tx);font:700 13px ui-monospace,Menlo,monospace;text-anchor:middle}.lk-mn text.lk-mspt{fill:#111}.lk-mn text.lk-msn{fill:var(--mu);font-weight:400}.lk-mn text.lk-msi{fill:var(--mu);font:10px system-ui}
.lk-mn-new .nb{fill:var(--y1);stroke:var(--hlc);stroke-width:2.2}.lk-mn-cur .nb{stroke:var(--ac);stroke-width:2.8}
.lk-mn-act .nb{fill:var(--ib);stroke:var(--ac);stroke-width:2.8}.lk-mn-act text{fill:var(--ibt)}.lk-mn-act text.lk-mspt{fill:#111}.lk-mn-act text.lk-msi{fill:var(--mu)}
.lk-mn-used{opacity:.5}.lk-mn-done .nb{fill:var(--g1);stroke:var(--ok);stroke-width:1.8}
.lk-swcell rect{fill:var(--p);stroke:var(--bd);stroke-width:1.5}.lk-swcell text,.lk-swcard text{font:700 15px ui-monospace,monospace;text-anchor:middle}.lk-swcell text{fill:var(--tx)}.lk-swemp rect{fill:none;stroke:var(--mu);stroke-dasharray:4 3}.lk-swok rect{fill:var(--hlf)}.lk-swok text{fill:#111}.lk-swi{fill:var(--mu);font:11px system-ui;text-anchor:middle}.lk-swcard rect{stroke-width:2}.lk-swcard text{fill:#fff}.lk-swx rect{fill:var(--hlw);stroke:var(--hlw)}.lk-swy rect{fill:#5aa9ff;stroke:#5aa9ff}.lk-swl{stroke-width:2;stroke-dasharray:4 3}.lk-swp{stroke-width:2.5}.lk-swxl{stroke:var(--hlw)}.lk-swyl{stroke:#5aa9ff}.lk-swxf{fill:var(--hlw)}.lk-swyf{fill:#5aa9ff}.lk-arw .arr{overflow:visible;margin:0}.lk-arsvg{display:block}.lk-arp{stroke-width:2.4;stroke-linecap:round}.lk-ar-r{stroke:#ff3b30;fill:#ff3b30}.lk-ar-g{stroke:#34c759;fill:#34c759}.lk-arp.lk-ar-r,.lk-arp.lk-ar-g{fill:none}.lk-cy .bar,.lk-cy b{background:#22d3ee!important;color:#033!important}.lk-view .lk-glf,#anv .lk-glf{animation:lkGf .7s ease-in-out;position:relative;z-index:2}.lk-view .lk-glb,#anv .lk-glb{animation:lkGb .7s ease-in-out;position:relative;z-index:2}@keyframes lkGf{0%{transform:translate(37px,0)}50%{transform:translate(18px,20px)}100%{transform:none}}@keyframes lkGb{0%{transform:translate(-37px,0)}50%{transform:translate(-18px,-20px)}100%{transform:none}}.lk-swdim{opacity:.35}.lk-lo .bar,.lk-lo b{background:rgba(167,139,250,.4)!important;color:var(--tx)!important}.lk-hi .bar,.lk-hi b{background:rgba(251,146,60,.4)!important;color:var(--tx)!important}.lk-lo b.box{border-color:#a78bfa}.lk-hi b.box{border-color:#fb923c}.lk-swcell.lk-swlo rect{fill:rgba(167,139,250,.4);stroke:#a78bfa}.lk-swcell.lk-swhi rect{fill:rgba(251,146,60,.4);stroke:#fb923c}.lk-swcell.lk-swpq rect{fill:#5aa9ff;stroke:#5aa9ff}.lk-swcell.lk-swpq text{fill:#fff}.lk-qleg{display:flex;gap:4px 14px;flex-wrap:wrap;font-size:12px;color:var(--mu);align-items:center;margin-top:4px}.lk-qleg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:4px;vertical-align:-2px;border:1.5px solid var(--bd)}.lk-qleg i.lo{background:rgba(167,139,250,.4);border-color:#a78bfa}.lk-qleg i.hi{background:rgba(251,146,60,.4);border-color:#fb923c}.lk-qleg i.pv{background:#5aa9ff;border-color:#5aa9ff}.lk-qleg i.ok,.lk-cdot.ok{background:var(--hlf);border-color:var(--hlf)}.lk-cdot{display:inline-block;width:11px;height:11px;border-radius:3px;margin:0 4px 0 2px;vertical-align:-1px;border:1.5px solid var(--bd)}.lk-cdot.lo{background:rgba(167,139,250,.4);border-color:#a78bfa}.lk-cdot.hi{background:rgba(251,146,60,.4);border-color:#fb923c}.lk-extab{width:100%;border-collapse:collapse;font-size:13px;margin:6px 0 8px}.lk-extab th{text-align:left;font-weight:700;padding:6px 8px;border-bottom:1px solid var(--bd);vertical-align:bottom}.lk-extab td{text-align:left;padding:7px 8px;border-bottom:1px solid var(--bd);vertical-align:top;line-height:1.45}.lk-extab td:nth-child(2){min-width:7.5em}.lk-extab td:first-child{min-width:6.5em}.lk-swpv rect{stroke:#f5c542;stroke-width:2.5}.lk-msl{fill:var(--mu);font:11px system-ui}.lk-mline{stroke:var(--nl);stroke-width:1.5}.lk-mlm{stroke:var(--ok);stroke-dasharray:4 3}.lk-msm{fill:var(--ok)}
.lk-phr{margin:0 0 4px}.lk-ph{display:inline-block;font:700 12px system-ui;border-radius:12px;padding:2px 11px}.lk-ph.p1{background:var(--ib);color:var(--ibt)}.lk-ph.p2{background:var(--g1);color:var(--tx);border:1px solid var(--ok)}
.lk-msw{margin-top:6px;border-top:1px dashed var(--bd);padding-top:4px}
`;
/* ---------- Kompakte Schritte: EIN Schleifendurchlauf / Block = EIN Schritt ----------
   Gemeinsame Datenbasis für Animation, Schrittliste und PDF: Rec.S (Einzeloperationen) wird EINMAL aufgezeichnet,
   Rec.K (kompakte Schritte) wird daraus nach der Regel d.cmp (lk_meta.js) abgeleitet. */
function makeK(g){const st=g.steps,last=st[st.length-1];
 const ch=[...new Set([].concat(...st.map(s=>s.ch||[])))];
 let inv=null;for(let i=st.length-1;i>=0;i--)if(st[i].inv){inv=st[i].inv;break}
 const one=st.length===1,title=g.title||(one?null:'Vorbereitung');
 let kv=null,kt=null;for(let i=st.length-1;i>=0;i--){if(!kv&&st[i].kv)kv=st[i].kv;if(!kt&&st[i].kt)kt=st[i].kt}
 const t=kt?`<div class="lk-kh">${title}</div><p class="lk-kp">${kt}</p>`:one?st[0].t:`<div class="lk-kh">${title}</div><ol class="lk-kls">${st.map(s=>`<li>${s.t}</li>`).join('')}</ol>`;
 return{v:kv||last.v,t,ch,s:last.s,ln:last.ln,inv,grp:null,c:last.c,hi:last.hi,n:st.length,from:g.from,to:g.to,micro:st.map(s=>s.t),title}}
function compactSteps(R){const S=R.S,rule=(R.def&&R.def.cmp)||'none';
 if(rule==='none'||S.length<2)return S.map((s,i)=>({...s,n:1,from:i,to:i,micro:[s.t],title:s.grp||null}));
 const G=[];let cur=null,lastGrp=null;
 S.forEach((s,i)=>{if(s.grp&&s.grp!==lastGrp){cur={title:s.grp,from:i,to:i,steps:[s]};G.push(cur);lastGrp=s.grp}
  else if(!cur){cur={title:null,from:i,to:i,steps:[s]};G.push(cur)}
  else{cur.steps.push(s);cur.to=i}});
 if(G.length>1){const last=G[G.length-1],ls=S[S.length-1];if(!ls.grp&&last.steps.length>1){last.steps.pop();last.to--;G.push({title:null,from:S.length-1,to:S.length-1,steps:[ls]})}}
 return G.map(makeK)}
ALK.compact=compactSteps;
ALK.fine=false;               // false = kompakt (Schleifendurchläufe), true = Einzeloperationen
/* ---------- Eingabe, Simulation ---------- */
function defaults(d){const t={};d.in.forEach(f=>{t[f.id]=f.t==='arr'?f.def.join(', '):String(f.def)});return t}
function runSim(d,texts){if(ALK.applyMeta&&!ALK._mDone){ALK._mDone=1;ALK.applyMeta()}const errs={},inp={};let bad=false,R=null;
 d.in.forEach(f=>{const r=parseIn(f,texts[f.id]);if(r.e){errs[f.id]=r.e;bad=true}else inp[f.id]=r.v});
 if(!bad&&d.chk){const e=d.chk(inp);if(e){errs._=e;bad=true}}
 if(!bad){try{const r=new Rec(d);d.sim(inp,r);if(!r.st)throw new Error('Startzustand fehlt');r.K=compactSteps(r);R=r}catch(e){if(e instanceof Err)errs._=e.m;else{errs._='Interner Fehler: '+e.message;console.error(e)}}}
 return{R,errs,inputs:inp}}
ALK.sim=function(d,txt){const o=runSim(d,Object.assign(defaults(d),txt||{}));return{R:o.R,errs:o.errs}};
ALK.defaults=defaults;
/* ---------- Sitzung: bis zu drei Karten nebeneinander ---------- */
const SES={ids:[],cards:[]};
const stepsOf=R=>ALK.fine?R.S:R.K;
ALK.stepsOf=stepsOf;
class Card{
 constructor(id,col){this.id=id;this.d=ALK.byId[id];this.col=col;this.texts=defaults(this.d);this.ix=0;this.timer=null;this.R=null;this.errs={};this.inputs={};this.el=null}
 q(sel){return this.el.querySelector(sel)}
 r(role){return this.el.querySelector(`[data-r="${role}"]`)}
 A(role,legacy){return `data-r="${role}"${this.col===0&&legacy?` id="${legacy}"`:''}`}
 steps(){return this.R?stepsOf(this.R):[]}
 delay(){const sp=this.r('spd'),base=+sp.value,slow=Math.max(...[...sp.options].map(o=>+o.value));const vw=this.r('view');return vw&&vw.querySelector('.lk-arp,.lk-swp,.lk-karl,.lk-tarp')?Math.max(base,slow):base}
 stop(){if(this.timer){clearTimeout(this.timer);this.timer=null}const b=this.el&&this.r('play');if(b)b.textContent='▶';(this.d.more||[]).forEach(m=>{if(m.stop&&this.el)m.stop(this)})}
 compute(){const o=runSim(this.d,this.texts);this.R=o.R;this.errs=o.errs;this.inputs=o.inputs;return this.R}
 mount(host){this.el=host;const d=this.d,e=d.eli||{};
  const li=a=>'<ul>'+a.map(x=>`<li>${x}</li>`).join('')+'</ul>';const sid=n=>`data-sec="S${n}"${this.col===0?` id="lkS${n}"`:''}`;
  host.innerHTML=`
 <section class="lk-sec" ${sid(1)}><h3><span class="lk-no">1</span>Einfach erklärt & Animation</h3><div class="lk-two"><div class="lk-eli">
  <h4>Was macht der Algorithmus?</h4><p>${e.what||''}</p>
  <h4>Welches Problem löst er?</h4><p>${e.prob||''}</p>
  <h4>Die Grundidee</h4><p>${e.idea||''}</p>
  <h4>Die Schritte</h4><ol>${(e.steps||[]).map(s=>`<li>${s}</li>`).join('')}</ol>
  <h4>Warum funktioniert das?</h4><p>${e.why||''}</p>
  <h4>Was passiert mit den Elementen?</h4><p>${e.elems||''}</p>
  ${e.words?`<details><summary>📖 Fachwörter in einfachen Worten</summary>${li(e.words)}</details>`:''}
 </div><div class="lk-anim" ${this.A('anim','lkAnim')}></div></div></section>
 ${moreHtml(d,this)}
 <section class="lk-sec" ${sid(2)}><h3><span class="lk-no">2</span>Das Beispiel Schritt für Schritt</h3><div class="lk-stepmode"><p class="lk-note" ${this.A('smnote')}></p><button data-r="smtog" class="lk-smtog"></button></div><p class="lk-note" style="margin-top:0">Die markierte Zeile ist der Schritt, den die Animation gerade zeigt. <b>Klicke auf eine Zeile</b>, um die Animation dorthin springen zu lassen. Gelb = hat sich gerade verändert. Die Tabelle und die Animation benutzen dieselben Schritte.</p><div ${this.A('calc','lkCalc')}></div><div ${this.A('end','lkEnd')}></div></section>
 <section class="lk-sec" ${sid(3)}><h3><span class="lk-no">3</span>Zeit- und Speicherkomplexität</h3>${complexityHtml(d)}</section>
 <section class="lk-sec" ${sid(4)}><h3><span class="lk-no">4</span>Vor- und Nachteile</h3><div class="lk-pn"><div class="pro"><h4>👍 Vorteile</h4>${li(d.pro||[])}</div><div class="con"><h4>👎 Nachteile</h4>${li(d.con||[])}</div></div></section>
 <section class="lk-sec" ${sid(5)}><h3><span class="lk-no">5</span>Schleifeninvariante</h3>${invHtml(d,this)}</section>
 <section class="lk-sec" ${sid(6)}><h3><span class="lk-no">6</span>Pseudocode & Variablen</h3>${codeHtml(d,this)}</section>
 ${ALK.tasksSection?ALK.tasksSection(d.id,{no:7,attrs:sid(7),title:d.title}):''}`;
  if(ALK.bindTasks)ALK.bindTasks(host);
  (d.more||[]).forEach((m,k)=>{const el=host.querySelector(`[data-r="more${k}"]`);if(el&&m.bind)m.bind(el,this)});
  this.buildAnim();
  const lb=this.r('load');if(lb)lb.onclick=()=>{if(typeof EX!=='undefined'&&EX[d.ex]){ALK.close();loadItem(EX[d.ex])}};
  this.r('smtog').onclick=()=>ALK.setFine(!ALK.fine)}
 buildAnim(){const d=this.d,P=this.r('anim'),me=this;
  P.innerHTML=`<div class="lk-in" ${this.A('in','lkIn')}>${d.in.map(f=>`<label>${X(f.lab)}${f.hint?` <span class="lk-note">${f.hint}</span>`:''}<input data-id="${f.id}" value="${X(this.texts[f.id])}" spellcheck="false" autocomplete="off"><span class="lk-e" data-e="${f.id}"></span></label>`).join('')}<div class="lk-e" ${this.A('err','lkE_')}></div><div class="lk-inb">${d.in.some(f=>f.t==='arr'&&!f.norand)?`<button ${this.A('rand','lkRand')}>🎲 Zufällig</button>`:''}<button ${this.A('def','lkDef')}>↺ Standard</button></div></div>
 <div class="lk-seg" ${this.A('seg')} role="group" aria-label="Schrittart der Animation"><span>Schritte:</span><button type="button" data-r="mc" title="Kompakt: ein Schritt je Schleifendurchlauf – übersichtlich">Kompakt <small>(Schleifendurchläufe)</small></button><button type="button" data-r="mf" title="Detail: jede Einzeloperation ist ein eigener Schritt">Detail <small>(Einzeloperationen)</small></button></div>
 <div class="lk-view" ${this.A('view','lkView')}></div><div class="lk-txt" ${this.A('txt','lkTxt')}></div>
 <div class="lk-ctl"><button ${this.A('rst','lkRst')} title="Zum Anfang (alles zurücksetzen)">|◀◀</button><button ${this.A('bk','lkBk')} title="Einen Schritt zurück">|◀</button><button ${this.A('play','lkPlay')} title="Start / Pause (automatisch abspielen)">▶</button><button ${this.A('fw','lkFw')} title="Einen Schritt vor">▶|</button><button ${this.A('last','lkLast')} title="Zum Ende (letzter Schritt)">▶▶|</button><input type="range" ${this.A('sl','lkSl')} min="0" max="0" value="0" aria-label="Schritt"><select ${this.A('spd','lkSpd')} title="Tempo"><option value="1400">langsam</option><option value="800" selected>normal</option><option value="350">schnell</option></select></div>
 <div class="lk-live" ${this.A('live','lkLive')}></div>`;
  const inEl=P.querySelector('[data-r="in"]');let tmo=null;
  inEl.addEventListener('input',e=>{const f=e.target.dataset.id;if(!f)return;me.texts[f]=e.target.value;clearTimeout(tmo);tmo=setTimeout(()=>{me.stop();me.ix=0;me.compute();me.paint(true)},200)});
  const rb=this.r('rand');if(rb)rb.onclick=()=>{d.in.forEach(f=>{if(f.t==='arr'&&!f.norand){const a=f.rand?f.rand():randArr(f);me.texts[f.id]=a.join(', ');P.querySelector(`[data-id="${f.id}"]`).value=me.texts[f.id]}});me.stop();me.ix=0;me.compute();me.paint(true)};
  this.r('def').onclick=()=>{const t=defaults(d);Object.assign(me.texts,t);d.in.forEach(f=>P.querySelector(`[data-id="${f.id}"]`).value=t[f.id]);me.stop();me.ix=0;me.compute();me.paint(true)};
  this.r('rst').onclick=()=>{me.stop();me.go(0)};this.r('bk').onclick=()=>{me.stop();me.go(me.ix-1)};this.r('fw').onclick=()=>{me.stop();me.go(me.ix+1)};this.r('last').onclick=()=>{me.stop();me.go(me.steps().length)};
  this.r('sl').oninput=e=>{me.stop();me.go(+e.target.value)};this.r('mc').onclick=()=>ALK.setFine(false);this.r('mf').onclick=()=>ALK.setFine(true);
  this.r('play').onclick=()=>{if(me.timer){me.stop();return}const n=me.steps().length;if(!me.R||!n)return;if(me.ix>=n)me.go(0);me.r('play').textContent='⏸';const tick=()=>{const m=me.steps().length;if(me.ix>=m){me.stop();return}me.go(me.ix+1);if(me.ix>=m){me.stop();return}me.timer=setTimeout(tick,me.delay())};me.timer=setTimeout(tick,me.delay())};
  if(this.d.spd==='slow')this.r('spd').value='1400';this.r('spd').onchange=()=>{if(me.timer){me.stop();me.r('play').click()}};
  this.compute();this.paint(true)}
 go(k){if(!this.R)return;const n=this.steps().length;this.ix=Math.max(0,Math.min(n,k));this.paint(false)}
 paint(full){const d=this.d,R=this.R;
  const errEl=this.r('err');d.in.forEach(f=>{const e=this.q(`[data-e="${f.id}"]`),inp=this.q(`[data-id="${f.id}"]`);if(e){e.textContent=this.errs[f.id]||'';inp.classList.toggle('bad',!!this.errs[f.id])}});if(errEl)errEl.textContent=this.errs._||'';
  const ok=!!R,S=ok?this.steps():[];const N=S.length;
  const sl=this.r('sl');sl.max=ok?N:0;sl.value=this.ix;
  ['rst','bk','play','fw','last','sl'].forEach(i=>{const b=this.r(i);if(b)b.disabled=!ok});
  this.updateMode();
  if(!ok){this.r('view').innerHTML='<p class="mu">Bitte die Eingabe korrigieren (rot markiert).</p>';this.r('txt').textContent='';this.r('live').innerHTML='';this.r('calc').innerHTML='<p class="mu">Noch keine Rechenschritte – die Eingabe ist ungültig.</p>';this.r('end').innerHTML='';return}
  if(this.ix>N)this.ix=N;const ix=this.ix;
  const s=ix===0?R.st:S[ix-1];
  ALK.setViews(this.r('view'),ALK.renderViews(s.v));
  this.r('txt').innerHTML=(ix===0?'<b>Start.</b> ':`<b>Schritt ${ix} von ${N}.</b> `)+s.t;
  this.r('live').innerHTML=Object.keys(R.lab).map(k=>`<span>${R.lab[k]}: <b>${s.c[k]||0}</b></span>`).join('');
  if(full)this.drawCalc();this.syncCalc(full);
  const code=this.q('.lk-code');if(code){code.querySelectorAll('.on').forEach(e=>e.classList.remove('on'));if(s.ln>=0){const e=code.querySelector(`[data-l="${s.ln}"]`);if(e){e.classList.add('on');const top=e.offsetTop;if(top<code.scrollTop||top>code.scrollTop+code.clientHeight-30)code.scrollTop=Math.max(0,top-60)}}}
  const iv=this.r('inv');if(iv){let t=null;for(let i=ix;i>=1;i--){if(S[i-1].inv){t=S[i-1].inv;break}}if(t){iv.hidden=false;iv.innerHTML='<b>🔎 Live in deiner Animation:</b> '+t}else{iv.hidden=true}}}
 updateMode(){const R=this.R;const sg=this.r('seg');if(sg){sg.hidden=!R||R.K.length===R.S.length;[['mc',!ALK.fine],['mf',ALK.fine]].forEach(([k,on])=>{const b=this.r(k);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}const nt=this.r('smnote'),tg=this.r('smtog');if(!nt)return;
  if(!R){nt.textContent='';tg.hidden=true;return}tg.hidden=false;
  const k=R.K.length,f=R.S.length,same=k===f;
  if(ALK.fine){nt.innerHTML=`<b>Detail-Ansicht:</b> ${f} Einzeloperationen.`+(same?'':` Kompakt wären es ${k} Schritte (ein Schritt je Schleifendurchlauf).`);tg.textContent=same?'':'Kompakt anzeigen';tg.hidden=same}
  else{nt.innerHTML=`<b>Kompakte Ansicht:</b> ${k} Schritte`+(same?' – hier ist jeder Schritt schon ein Schleifendurchlauf bzw. eine sinnvolle Einzelaktion.':` – ein Schritt je Schleifendurchlauf / Block (statt ${f} Einzeloperationen).`);tg.textContent='Einzeloperationen zeigen';tg.hidden=same}}
 stateStr(s){if(s.s)return s.s;const v=s.v[0];if(v&&v.k==='arr')return ALK.fmt(v.a,s.ch);if(v&&v.k==='msort')return ALK.fmt(v.arr,s.ch);return ''}
 drawCalc(){const R=this.R,S=this.steps(),fine=ALK.fine||R.def.cmp==='none';let h=`<div class="lk-tabw"><table class="lk-calc"><tr><th>Schritt</th><th>Zustand</th><th>Was passiert – und warum?</th></tr><tr data-i="0"><td>Start</td><td class="st">${this.stateStr(R.st)}</td><td class="rm">${R.st.t}</td></tr>`;let g=null;
  S.forEach((s,i)=>{if(fine&&s.grp&&s.grp!==g){g=s.grp;h+=`<tr class="grp"><td colspan="3">${s.grp}</td></tr>`}h+=`<tr data-i="${i+1}"><td>Schritt ${i+1}</td><td class="st">${this.stateStr(s)}</td><td class="rm">${s.t}</td></tr>`});
  const calc=this.r('calc'),me=this;calc.innerHTML=h+'</table></div>';
  calc.onclick=e=>{const tr=e.target.closest('tr[data-i]');if(tr){me.stop();me.go(+tr.dataset.i)}};
  const last=R.S[R.S.length-1];
  this.r('end').innerHTML=`<h4>📊 Auswertung am Ende des Beispiels</h4><div class="lk-stats">${Object.keys(R.lab).map(k=>`<div class="lk-stat"><b>${last?last.c[k]||0:0}</b><span>${R.lab[k]}</span></div>`).join('')}</div>${R.final?`<p style="margin-top:10px">${R.final}</p>`:''}<p class="lk-note">Diese Zahlen werden aus dem tatsächlichen Ablauf deiner Eingabe gezählt – ändere die Eingabe oben, dann ändern sie sich mit.</p>`}
 syncCalc(full){const ix=this.ix;this.el.querySelectorAll('[data-r="calc"] tr[data-i]').forEach(r=>{const i=+r.dataset.i;r.classList.toggle('cur',i===ix);r.classList.toggle('fut',i>ix)});const c=this.el.querySelector('[data-r="calc"] tr.cur'),w=this.el.querySelector('[data-r="calc"] .lk-tabw');if(c&&w&&!full){const t=c.offsetTop;if(t<w.scrollTop+30||t>w.scrollTop+w.clientHeight-40)w.scrollTop=Math.max(0,t-80)}}
}
ALK.Card=Card;
/**
 * Zusatzabschnitte einer Karte (d.more), z. B. ein interaktives Labor. Sie stehen direkt nach Abschnitt 1 und heißen
 * „1a“, „1b“ …, damit die Nummern 2 bis 7 bei allen Karten gleich bleiben (wichtig für den Vergleich nebeneinander).
 * Aufbau: d.more = [{h:'Überschrift', html:(card)=>'HTML', bind:(el,card)=>void, stop:(card)=>void, pdf:'HTML für das PDF'}]
 * @param {object} d Kartendefinition
 * @param {Card} card Karte (Spalte)
 * @returns {string} HTML der Abschnitte (leer, wenn es keine gibt)
 */
function moreHtml(d,card){return (d.more||[]).map((m,k)=>`<section class="lk-sec" data-sec="M${k+1}"${card.col===0?` id="lkM${k+1}"`:''}><h3><span class="lk-no lk-nom">1${'abcdef'[k]}</span>${m.h}</h3><div data-r="more${k}">${m.html?m.html(card):''}</div></section>`).join('')}
function complexityHtml(d){const t=d.time||{},s=d.space||{};
 const ip=s.ip===true?['ok','✔ Ja – In-Place']:s.ip===false?['er','✘ Nein – Nicht In-Place']:['wa','◐ Bedingt – hängt vom Verfahren ab'];
 const ipHead=s.ip===true?'In-Place':s.ip===false?'Nicht In-Place':'In-Place nur bedingt';
 return `<h4>⏱ Zeitkomplexität</h4><p><b>Was bedeutet das?</b> Die Zeitkomplexität sagt, <i>wie stark die Arbeit des Algorithmus wächst, wenn die Eingabe größer wird</i> – nicht in Sekunden, sondern in Rechenschritten. Wenn <b>n</b> die Anzahl der Elemente ist: Verdoppelt sich n, wie viele Schritte braucht der Algorithmus dann ungefähr?</p>
 <div class="lk-cases"><div class="lk-case"><span>Bester Fall (Best Case)</span><b>${X(t.best||'')}</b></div><div class="lk-case"><span>Durchschnitt (Average Case)</span><b>${X(t.avg||'')}</b></div><div class="lk-case"><span>Schlechtester Fall (Worst Case)</span><b>${X(t.worst||'')}</b></div></div>
 ${t.why||''}
 <h4>💾 Speicherkomplexität und In-Place</h4>
 <div class="lk-cases"><div class="lk-case"><span>Zusätzlicher Speicherbedarf (ohne Eingabe)</span><b>${X(s.big||'')}</b></div><div class="lk-case"><span>Gesamter Speicher (inkl. Eingabe)</span><b>${X(s.total||'')}</b></div><div class="lk-case lk-ip ${ip[0]}"><span>In-Place?</span><b>${ip[1]}</b></div></div>
 ${s.why||''}
 <div class="lk-box ${s.ip===true?'ok':s.ip===false?'er':'wa'}"><b>${ipHead}.</b> ${s.ipWhy||''}</div>
 <details><summary>📖 Begriffe: Zeitkomplexität, Speicherkomplexität, zusätzlicher Speicher, In-Place</summary><ul><li><b>Zeitkomplexität:</b> Wie viele Rechenschritte der Algorithmus in Abhängigkeit von n braucht.</li><li><b>Speicherkomplexität:</b> Wie viel Speicher der Algorithmus <i>insgesamt</i> belegt – die Eingabe mitgerechnet.</li><li><b>Zusätzlicher Speicherbedarf:</b> Der Speicher, den der Algorithmus <i>außer der Eingabe</i> braucht (Hilfsfelder, Tabellen, Aufrufstapel der Rekursion, einzelne Variablen).</li><li><b>In-Place:</b> ${ALK.IP_DEF.replace(/^<i>In place<\/i> \(Vorlesung\): /,'')} „Nicht In-Place“ heißt: Es werden zusätzliche Felder oder Strukturen angelegt, deren Größe von n abhängt.</li></ul></details>
 <p class="lk-note">Schreibweise wie in der Vorlesung: „Θ“ = die Größe wächst genau so schnell, „O“ = höchstens so schnell. Quelle der Speicherangaben: die Vorlesungsfolien (Tabellen „Sortierverfahren im Überblick“, „Insertion-, Merge- und Quick Sort im Vergleich“ u. a.).</p>`}
function invHtml(d,card){const v=d.inv;if(!v)return '<p>Keine Angabe.</p>';
 if(v.none)return `<div class="lk-box wa"><b>Hier gibt es keine klassische Schleifeninvariante.</b><br>${v.none}</div>${v.alt?`<h4>Was man stattdessen betrachtet</h4>${v.alt}`:''}`;
 const s=v.simple||{};
 return `<div class="lk-box"><b>Die Invariante${v.loop?' ('+v.loop+')':''} – fachlich:</b><br>${v.formal}</div>
 <div class="lk-3"><div><h5>① Initialisierung</h5>${v.init}</div><div><h5>② Aufrechterhaltung</h5>${v.keep}</div><div><h5>③ Terminierung</h5>${v.term}</div></div>
 <h4>🧒 Jetzt in einfachen Worten</h4>
 <p><b>Was ist eine Schleifeninvariante?</b> ${s.what||'Eine Aussage, die vor <i>jedem</i> Durchlauf der Schleife wahr ist – egal, wie oft die Schleife schon gelaufen ist. Die Variablen ändern sich, aber die Aussage bleibt richtig. Sie ist wie ein Versprechen, das die Schleife nie bricht.'}</p>
 <p><b>Was bleibt immer wahr?</b> ${s.stay||''}</p>
 <p><b>Was gilt vor dem ersten Durchlauf?</b> ${s.before||''}</p>
 <p><b>Warum bleibt es nach jedem Durchlauf richtig?</b> ${s.keep||''}</p>
 <p><b>Was folgt am Ende?</b> ${s.end||''}</p>
 ${s.ex?`<div class="lk-box ok"><b>Beispiel:</b> ${s.ex}</div>`:''}
 <div class="lk-live-inv" ${card.A('inv','lkInvLive')} hidden></div>`}
function codeHtml(d,card){const ex=typeof EX!=='undefined'&&EX[d.ex];const code=ex?ex.c:'';
 const vt=(d.vars||[]).map(v=>`<tr><td>${X(v[0])}</td><td>${v[1]}</td></tr>`).join('');
 const ds=d.ds?`<h4>🗄️ Datenstruktur: ${X(d.ds.title)}</h4><p>${d.ds.intro}</p><table class="lk-vt">${d.ds.ops.map(o=>`<tr><td>${X(o[0])}</td><td>${o[1]}${o[2]?` <b class="lk-o" style="font-size:12px;padding:0 6px">${X(o[2])}</b>`:''}</td></tr>`).join('')}</table>`:'';
 return `<div class="lk-pc"><div><div class="lk-code" ${card.A('code','lkCode')}>${code.split('\n').map((l,i)=>`<div data-l="${i}"><span class="n">${i+1}</span>${typeof hl==='function'?hl(l):X(l)}</div>`).join('')}</div><p style="margin:10px 0 0"><button class="pri" ${card.A('load','lkLoad')} style="background:var(--rb1);border-color:var(--rb2);color:#fff;font-weight:600">⤵ Dieses Beispiel in den Editor laden</button> <span class="lk-note">öffnet den Code im Editor, dort kannst du ihn ausführen und verändern.</span></p></div>
 <div><h4 style="margin-top:0">Was bedeuten die Namen?</h4><table class="lk-vt">${vt}</table>${(d.pseudo||'')?`<p class="lk-note">${d.pseudo}</p>`:''}</div></div>${ds}`}
/* ---------- Rahmen (Dialog), Kopfzeile, Übersicht ---------- */
function ensureDom(){if($('#lk'))return;if(!$('#lkCss')){const st=document.createElement('style');st.id='lkCss';st.textContent=CSS;document.head.appendChild(st)}
 const d=document.createElement('div');d.id='lk';d.innerHTML='<div class="lkbox" role="dialog" aria-modal="true" aria-label="Algorithmus-Lernkarten"><div class="lk-h" id="lkH"></div><div id="lkNav" class="lk-nav" hidden></div><div class="lk-body" id="lkB"></div></div>';document.body.appendChild(d);
 d.addEventListener('mousedown',e=>{if(e.target===d)ALK.close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#lk').classList.contains('open')){e.stopPropagation();ALK.close()}},true);}
function stopAll(){SES.cards.forEach(c=>c.stop())}
function stopTimer(){stopAll()}
ALK.close=function(){stopAll();if(ALK.onClose)ALK.onClose();const d=$('#lk');if(d)d.classList.remove('open')};ALK.ensureDom=ensureDom;ALK.stopAll=stopAll;
ALK.open=function(id){ensureDom();$('#lk').classList.add('open');id?(ALK.topics&&ALK.topics.byId[id]&&ALK.showTopic?ALK.showTopic(id):showCards([id])):showOverview()};
ALK.setFine=function(f){ALK.fine=!!f;SES.cards.forEach(c=>{c.stop();c.ix=0;if(c.el)c.paint(true)});const m=document.getElementById('lkMode');if(m)m.value=f?'fine':'compact'};
function showOverview(q){$('#lk').classList.remove('lk-cmp');stopAll();SES.cards=[];SES.ids=[];q=(q||'').toLowerCase();
 $('#lkH').innerHTML='<h2>🎓 Algorithmen lernen</h2><span class="lk-chip">'+ALK.defs.length+' Lernkarten'+(ALK.topics&&ALK.topics.list.length?' · '+ALK.topics.list.length+' Themen':'')+'</span><button id="lkX" aria-label="Schließen">✕</button>';$('#lkX').onclick=ALK.close;$('#lkNav').hidden=true;
 const B=$('#lkB');B.className='lk-body ov';
 B.innerHTML=`<p class="lk-note" style="margin-top:0">Wähle einen Algorithmus. Jede Lernkarte erklärt ihn in einfachen Worten, zeigt eine <b>Animation mit deinen eigenen Zahlen</b>, rechnet ein Beispiel Schritt für Schritt vor und erklärt Komplexität, In-Place-Eigenschaft, Vor- und Nachteile, Schleifeninvariante und den Pseudocode. In der Lernkarte kannst du den Algorithmus per Auswahlfeld wechseln, bis zu drei Algorithmen nebeneinander vergleichen und die Karte als PDF herunterladen.</p><input class="lk-q" id="lkQ" placeholder="Algorithmus suchen …" value="${X(q)}" autocomplete="off"><div id="lkList"></div>`;
 const draw=()=>{const qq=$('#lkQ').value.toLowerCase();$('#lkList').innerHTML=CATS.map(c=>{const it=ALK.defs.filter(d=>d.cat===c.id&&(!qq||(d.title+d.sub+c.name).toLowerCase().includes(qq)));return it.length?`<div class="lk-cat"><h3>${c.ico} ${c.name}</h3><p>${c.desc}</p><div class="lk-ov">${it.map(d=>`<button class="lk-oc" data-id="${d.id}"><b>${d.ico||''} ${X(d.title)}</b><span>${X(d.sub)}</span><em>${X(d.tag||'')}</em></button>`).join('')}</div></div>`:''}).join('')+(ALK.topicsOverview?ALK.topicsOverview(qq):'');if(!$('#lkList').innerHTML)$('#lkList').innerHTML='<p class="mu">Nichts gefunden.</p>'};
 draw();$('#lkQ').oninput=draw;$('#lkList').onclick=e=>{const t=e.target.closest('[data-topic]');if(t&&ALK.showTopic){ALK.showTopic(t.dataset.topic);return}const b=e.target.closest('[data-id]');if(b)showCards([b.dataset.id])};B.scrollTop=0}
ALK.showOverview=showOverview;
function algoOptions(sel,withNone,noneLabel){return (withNone?`<option value="">${noneLabel}</option>`:'')+CATS.map(c=>{const it=ALK.defs.filter(d=>d.cat===c.id);return it.length?`<optgroup label="${X(c.ico+' '+c.name)}">${it.map(d=>`<option value="${d.id}"${d.id===sel?' selected':''}>${X((d.ico?d.ico+' ':'')+d.title)}</option>`).join('')}</optgroup>`:''}).join('')}
/* ids = bis zu drei Karten-IDs; vorhandene Karten (mit Eingaben/Animationsstand) bleiben erhalten */
function showCards(ids){ids=ids.filter(Boolean).slice(0,3);if(!ids.length)return showOverview();
 stopAll();const old=SES.cards.slice();SES.ids=ids;
 const B=$('#lkB');B.className='lk-body';
 let wrap=B.querySelector('.lk-cols');if(!wrap){B.innerHTML='<div class="lk-cols n1"></div>';wrap=B.querySelector('.lk-cols')}
 const cards=ids.map((id,i)=>{const o=old[i];if(o&&o.id===id&&o.el&&wrap.contains(o.el.closest('.lk-col')))return o;return new Card(id,i)});
 // Spalten neu zusammensetzen
 wrap.className='lk-cols n'+ids.length;wrap.style.setProperty('--nc',ids.length);
 const cols=[];cards.forEach((c,i)=>{c.col=i;let col=c.el&&c.el.closest('.lk-col');if(!col){col=document.createElement('div');col.className='lk-col';col.innerHTML='<div class="lk-colh"></div><div class="lk-colb"></div>';c.el=null}
  cols.push(col)});
 [...wrap.children].forEach(ch=>{if(!cols.includes(ch))ch.remove()});
 cols.forEach((col,i)=>{if(wrap.children[i]!==col)wrap.insertBefore(col,wrap.children[i]||null)});
 cards.forEach((c,i)=>{const col=cols[i],isNew=!c.el;const h=col.querySelector('.lk-colh');
  h.innerHTML=`<b>${c.d.ico||''} ${X(c.d.title)}</b><span class="lk-chip">${CATS.find(x=>x.id===c.d.cat).name}</span><button class="lk-dl" data-dl="${i}" title="Diese Lernkarte als PDF herunterladen">⬇ Herunterladen</button>`;
  h.querySelector('.lk-dl').onclick=()=>doDownload([c],h.querySelector('.lk-dl'));
  if(isNew){c.mount(col.querySelector('.lk-colb'))}else{c.paint(true)}});
 SES.cards=cards;$('#lk').classList.toggle('lk-cmp',ids.length>1);renderHeader();wrap.querySelectorAll('.lk-colb').forEach(e=>e.scrollTop=0)}
function renderHeader(){const ids=SES.ids,c0=ALK.byId[ids[0]],cat=CATS.find(c=>c.id===c0.cat);const single=ids.length===1;
 const idx=ALK.defs.indexOf(c0),prev=ALK.defs[idx-1],next=ALK.defs[idx+1];
 $('#lkH').innerHTML=`<button id="lkBack">← Übersicht</button><h2>${single?'':'⚖️ Vergleich: '}<select id="lkSel0" class="lk-tsel" aria-label="Geöffnete Lernkarte – hier klicken, um den Algorithmus zu wechseln" title="Geöffnete Lernkarte – klicken, um einen anderen Algorithmus zu wählen">${algoOptions(ids[0])}</select></h2>${single?`<span class="lk-chip">${cat.name}</span>`:''}
 <label class="lk-sw">vergleichen mit <select id="lkSel1" aria-label="Zweiten Algorithmus zum Vergleich wählen">${algoOptions(ids[1]||'',true,'– kein Vergleich –')}</select></label>
 ${ids[1]?`<label class="lk-sw">und <select id="lkSel2" aria-label="Dritten Algorithmus zum Vergleich wählen">${algoOptions(ids[2]||'',true,'– keiner –')}</select></label>`:''}
 <button class="lk-dl" id="lkDl" title="${single?'Diese Lernkarte':'Alle geöffneten Lernkarten'} als PDF herunterladen">⬇ Herunterladen${single?'':' ('+ids.length+')'}</button>
 ${single?`<button id="lkPrev" ${prev?'':'disabled'} title="${prev?X(prev.title):''}">‹</button><button id="lkNext" ${next?'':'disabled'} title="${next?X(next.title):''}">›</button>`:''}<button id="lkX" aria-label="Schließen">✕</button>`;
 $('#lkBack').onclick=()=>showOverview();$('#lkX').onclick=ALK.close;
 if(single){if(prev)$('#lkPrev').onclick=()=>showCards([prev.id]);if(next)$('#lkNext').onclick=()=>showCards([next.id])}
 $('#lkSel0').onchange=e=>showCards([e.target.value].concat(SES.ids.slice(1)));
 $('#lkSel1').onchange=e=>{const v=e.target.value;showCards(v?[SES.ids[0],v].concat(SES.ids[2]?[SES.ids[2]]:[]):[SES.ids[0]])};
 const s2=$('#lkSel2');if(s2)s2.onchange=e=>{const v=e.target.value;showCards(v?[SES.ids[0],SES.ids[1],v]:[SES.ids[0],SES.ids[1]])};
 $('#lkDl').onclick=()=>doDownload(SES.cards,$('#lkDl'));
 const nav=$('#lkNav');nav.hidden=false;const mo=(ALK.byId[ids.find(i=>(ALK.byId[i].more||[]).length)]||{}).more||[];
 nav.innerHTML=[['S1','1 · Erklärung & Animation']].concat(mo.map((m,k)=>['M'+(k+1),'1'+'abcdef'[k]+' · '+(m.nav||m.h)])).concat([['S2','2 · Schritt für Schritt'],['S3','3 · Komplexität & In-Place'],['S4','4 · Vor- & Nachteile'],['S5','5 · Schleifeninvariante'],['S6','6 · Pseudocode & Variablen']]).concat(ids.some(i=>ALK.tasksFor&&ALK.tasksFor(i).length)?[['S7','7 · Typische Aufgaben']]:[]).map(([i,t])=>`<button data-j="${i}">${t}</button>`).join('');
 nav.onclick=e=>{const b=e.target.closest('[data-j]');if(b)document.querySelectorAll(`#lkB [data-sec="${b.dataset.j}"]`).forEach(t=>{if(t.tagName==='DETAILS')t.open=true;const sc=t.closest('.lk-colb');if(sc)sc.scrollTo({top:t.offsetTop-8})})}}
async function doDownload(cards,btn){if(typeof ALK.exportPdf!=='function'){alert('Der PDF-Export ist nicht verfügbar.');return}
 const lab=btn.textContent;btn.disabled=true;btn.textContent='PDF wird erstellt …';cards.forEach(c=>c.stop());
 try{await ALK.exportPdf(cards.map(c=>({d:c.d,R:c.R,texts:c.texts,errs:c.errs})))}catch(e){console.error(e);alert('Das PDF konnte nicht erstellt werden: '+e.message)}
 finally{btn.disabled=false;btn.textContent=lab}}
function showCard(id){showCards([id])}
ALK.showCards=showCards;ALK.cards=()=>SES.cards;
/* ---------- Einstieg im Lernkarten-Menü ---------- */
function boot(){if(ALK.applyMeta&&!ALK._mDone){ALK._mDone=1;ALK.applyMeta()}const cards=document.getElementById('cards');if(!cards||document.getElementById('lkEntry'))return;if(!$('#lkCss')){const st=document.createElement('style');st.id='lkCss';st.textContent=CSS;document.head.appendChild(st)}
 const e=document.createElement('div');e.id='lkEntry';e.innerHTML='<h4>🎓 Algorithmen lernen</h4><p>Lerne die wichtigsten Algorithmen Schritt für Schritt – mit einfachen Erklärungen, interaktiven Animationen, nachvollziehbaren Beispielen, Algorithmen-Vergleich und PDF-Export.</p><button id="lkOpen">Algorithmus-Lernkarten öffnen</button>';
 const sep=document.createElement('div');sep.id='lkSep';sep.textContent='📝 Pseudocode-Lernkarten · Bausteine zum Einfügen';
 cards.parentNode.insertBefore(e,cards);cards.parentNode.insertBefore(sep,cards);
 document.getElementById('lkOpen').onclick=()=>ALK.open();}
ALK.boot=boot;ALK.stop=stopTimer;ALK.state=()=>{const c=SES.cards[0];return c?{cur:c.d,R:c.R,ix:c.ix}:{cur:null,R:null,ix:0}};ALK.go=k=>{const c=SES.cards[0];if(c)c.go(k)};
})();
