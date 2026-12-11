/* ===== PseudoRithm · Lernkarte „Binärer Baum“: Baum-Modell, Zeichnung mit runden Knoten, Abspieler =====
   Wird von der Karte (js/learning/cards/binary-tree.js), dem Baum-Labor (js/learning/bintree/lab.js) und den
   Aufgaben genutzt. Ein Baum ist ein flaches Objekt {n:[{lab, l, r, p}], root} – l, r, p sind Indizes (−1 = keiner).
   So lässt er sich für jeden Animationsschritt billig kopieren. Gezeichnet wird mit SVG (Kreise wie auf den Folien). */
(function(){'use strict';
const ALK=window.ALK,X=ALK.X,Err=ALK.Err;
const BT=ALK.BT={};

/* ---------------------------------------------------------------- Modell */
/**
 * Leerer Baum.
 * @returns {{n:object[],root:number}} Baum
 */
BT.empty=()=>({n:[],root:-1});
/**
 * Tiefe Kopie (für die Schritte der Animation).
 * @param {object} t Baum
 * @returns {object} Kopie
 */
BT.clone=t=>({n:t.n.map(x=>({lab:x.lab,l:x.l,r:x.r,p:x.p})),root:t.root});
/**
 * Hängt einen neuen Knoten an (als Wurzel oder als linkes/rechtes Kind).
 * @param {object} t Baum  @param {string|number} lab Beschriftung  @param {number} par Elternknoten (−1 = Wurzel)  @param {'l'|'r'} side Seite
 * @returns {number} Index des neuen Knotens
 */
BT.add=function(t,lab,par,side){const i=t.n.length;t.n.push({lab,l:-1,r:-1,p:par});if(par<0)t.root=i;else t.n[par][side]=i;return i};
/**
 * Baut einen binären Suchbaum: jeder Schlüssel läuft EINEN Weg von der Wurzel nach unten (kleiner links, sonst rechts).
 * @param {number[]} keys Schlüssel in Einfügereihenfolge
 * @returns {object} Baum
 */
BT.fromKeys=function(keys){const t=BT.empty();keys.forEach(k=>{if(t.root<0){BT.add(t,k,-1);return}let x=t.root;
 for(;;){const s=+k<+t.n[x].lab?'l':'r';if(t.n[x][s]<0){BT.add(t,k,x,s);break}x=t.n[x][s]}});return t};
/**
 * Liest einen Baum in Klammerschreibweise, z. B. „A(B(D,E(G,H)),C(,F))“: Knoten(linkes Kind, rechtes Kind),
 * ein fehlendes Kind bleibt leer („C(,F)“ = nur rechtes Kind). Eine reine Zahlenliste „8, 3, 10“ wird als
 * Suchbaum eingefügt.
 * @param {string} txt Eingabe
 * @returns {object} Baum
 * @throws {Err} verständliche Fehlermeldung
 */
BT.parse=function(txt){const s=String(txt||'').replace(/\s+/g,'');if(!s)throw new Err('Bitte einen Baum eingeben, z. B. A(B,C) oder Schlüssel wie 8, 3, 10.');
 if(!/[()]/.test(s)&&/^-?\d+([,;]-?\d+)*[,;]?$/.test(s)){const k=s.split(/[,;]/).filter(Boolean).map(Number);
  if(new Set(k).size!==k.length)throw new Err('Jeder Schlüssel darf nur einmal vorkommen.');if(k.length>15)throw new Err('Höchstens 15 Knoten (sonst wird die Zeichnung zu eng).');return BT.fromKeys(k)}
 const t=BT.empty();let i=0;const seen=new Set();
 const lab=()=>{const m=/^[^(),]{1,4}/.exec(s.slice(i));if(!m)return null;i+=m[0].length;return m[0]};
 /** Liest einen Teilbaum ab Position i; liefert den Index oder −1 (leer). */
 function node(par,side){const L=lab();if(L===null)return -1;if(seen.has(L))throw new Err(`„${L}“ kommt zweimal vor – jede Beschriftung nur einmal.`);seen.add(L);
  if(t.n.length>=15)throw new Err('Höchstens 15 Knoten (sonst wird die Zeichnung zu eng).');
  const me=BT.add(t,L,par,side);
  if(s[i]==='('){i++;node(me,'l');if(s[i]===','){i++;node(me,'r')}if(s[i]!==')')throw new Err(`Bei Position ${i+1} fehlt eine schließende Klammer „)“.`);i++}
  return me}
 node(-1,'l');if(t.root<0)throw new Err('Der Baum braucht eine Wurzel, z. B. A(B,C).');
 if(i<s.length)throw new Err(`Ab „${s.slice(i,i+8)}“ passt die Klammerschreibweise nicht. Beispiel: A(B(D,E),C(,F)).`);return t};
/**
 * Klammerschreibweise eines Baums (Umkehrung von BT.parse).
 * @param {object} t Baum
 * @returns {string} Text
 */
BT.toDef=function(t){const f=i=>{const x=t.n[i];if(x.l<0&&x.r<0)return String(x.lab);return x.lab+'('+(x.l<0?'':f(x.l))+(x.r<0?'':','+f(x.r))+')'};return t.root<0?'':f(t.root)};
/**
 * Tiefe jedes Knotens (Anzahl der Kanten auf dem Weg von der Wurzel bis zum Knoten).
 * @param {object} t Baum
 * @returns {number[]} Tiefen
 */
BT.depths=function(t){const d=t.n.map(()=>0);const f=(i,k)=>{if(i<0)return;d[i]=k;f(t.n[i].l,k+1);f(t.n[i].r,k+1)};f(t.root,0);return d};
/**
 * Höhe eines Teilbaums wie HEIGHT der Vorlesung: leer = −1, sonst 1 + max(links, rechts).
 * @param {object} t Baum  @param {number} i Wurzel des Teilbaums
 * @returns {number} Höhe
 */
BT.height=function(t,i){return i<0?-1:1+Math.max(BT.height(t,t.n[i].l),BT.height(t,t.n[i].r))};
/**
 * Besuchsreihenfolge einer Traversierung.
 * @param {object} t Baum  @param {'pre'|'in'|'post'} o Art
 * @returns {number[]} Knotenindizes
 */
BT.order=function(t,o){const a=[];const f=i=>{if(i<0)return;const x=t.n[i];if(o==='pre')a.push(i);f(x.l);if(o==='in')a.push(i);f(x.r);if(o==='post')a.push(i)};f(t.root);return a};
/**
 * Alle Kanten (Elternknoten → Kind) in Preorder-Reihenfolge, links vor rechts.
 * @param {object} t Baum
 * @returns {Array<[number,number]>} Kanten
 */
BT.edges=function(t){const e=[];BT.order(t,'pre').forEach(i=>{const x=t.n[i];if(x.l>=0)e.push([i,x.l]);if(x.r>=0)e.push([i,x.r])});return e};
/**
 * Knoten im Teilbaum von i (i selbst eingeschlossen).
 * @param {object} t Baum  @param {number} i Knoten
 * @returns {number[]} Indizes
 */
BT.sub=function(t,i){const a=[];const f=k=>{if(k<0)return;a.push(k);f(t.n[k].l);f(t.n[k].r)};f(i);return a};
/**
 * Weg von der Wurzel bis zum Knoten i.
 * @param {object} t Baum  @param {number} i Knoten
 * @returns {number[]} Indizes, beginnend bei der Wurzel
 */
BT.path=function(t,i){const a=[];for(let k=i;k>=0;k=t.n[k].p)a.unshift(k);return a};
/**
 * Ein längster Weg von Knoten i hinunter zu einem Blatt (bei Gleichstand der linke).
 * @param {object} t Baum  @param {number} i Start
 * @returns {number[]} Indizes
 */
BT.longest=function(t,i){const a=[];for(let k=i;k>=0;){a.push(k);const x=t.n[k];k=BT.height(t,x.l)>=BT.height(t,x.r)?x.l:x.r}return a};

/* ---------------------------------------------------------------- Zeichnung */
const R=15;
/**
 * Plätze der Knoten: x = Stelle in der Inorder-Folge (so stehen linke Kinder immer links), y = Tiefe.
 * @param {object} t Baum  @param {object} o Optionen (lev: Tiefen beschriften)
 * @returns {{P:Array<[number,number]>,W:number,H:number,D:number[]}} Plätze und Größe
 */
function layout(t,o){const ino=BT.order(t,'in'),D=BT.depths(t),n=t.n.length,DX=n>11?36:42,DY=o.dy||58,LM=o.lev?58:16,P=[];
 ino.forEach((i,k)=>{P[i]=[LM+R+k*DX+(o.pad||0),R+10+(o.top||0)+D[i]*DY]});
 const md=n?Math.max(...D):0;return{P,W:LM+2*R+Math.max(0,ino.length-1)*DX+16+2*(o.pad||0),H:R*2+20+(o.top||0)+md*DY+(o.bottom===undefined?16:o.bottom),D,md,DY,LM}}
/**
 * Pfeilspitze als Dreieck an der Stelle (x, y) in Richtung (ux, uy).
 * @returns {string} SVG-Polygon
 */
const head=(x,y,ux,uy,cls,s)=>{s=s||7;const bx=x-ux*s*1.5,by=y-uy*s*1.5;return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${(bx-uy*s*.75).toFixed(1)},${(by+ux*s*.75).toFixed(1)} ${(bx+uy*s*.75).toFixed(1)},${(by-ux*s*.75).toFixed(1)}" class="bt-ah ${cls||''}"/>`};
/**
 * Zeichnet einen Binärbaum mit runden Knoten als SVG.
 * @param {object} t Baum
 * @param {object} [o] Optionen: cls {i: Klasse} (cur, path, hit, done, dim, sel, wh, gr, bl), ecls {Kind: Klasse},
 *   sub {i: Text unter dem Knoten}, num {i: Zahl im Eck}, dir (Pfeile Eltern → Kind), w {Kind: Gewicht},
 *   extra [{a, b, cls, lab}] zusätzliche gebogene Kanten, dots {i: {L, B, R}} Besuchspunkte, badge {i, t}, lev (Tiefen links),
 *   click (Knoten anklickbar), ghost {i, side, lab} gestrichelter Platz für ein neues Kind
 * @returns {string} HTML
 */
BT.svg=function(t,o){o=o||{};if(t.root<0)return '<div class="bt-empty">(leerer Baum – noch kein Knoten)</div>';
 const L=layout(t,o),P=L.P;let ed='',nd='',lb='',ex='',minX=0,maxX=L.W,minY=0,maxY=L.H;
 if(o.lev)for(let d=0;d<=L.md;d++)lb+=`<text x="4" y="${R+14+(o.top||0)+d*L.DY}" class="bt-lev">Tiefe ${d}</text>`;
 t.n.forEach((x,i)=>{[x.l,x.r].forEach(c=>{if(c<0)return;const [x1,y1]=P[i],[x2,y2]=P[c],dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,cl=(o.ecls&&o.ecls[c])||'';
  const sx=x1+ux*R,sy=y1+uy*R,tx=x2-ux*(R+(o.dir?1:0)),ty=y2-uy*(R+(o.dir?1:0));
  ed+=`<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(o.dir?tx-ux*8:tx).toFixed(1)}" y2="${(o.dir?ty-uy*8:ty).toFixed(1)}" class="bt-e ${cl}"/>`+(o.dir?head(tx,ty,ux,uy,cl):'');
  if(o.w&&o.w[c]!==undefined){const mx=(x1+x2)/2-uy*11*(c===x.l?1:-1),my=(y1+y2)/2+ux*11*(c===x.l?1:-1)*0;lb+=`<text x="${mx.toFixed(1)}" y="${(my+4).toFixed(1)}" class="bt-wt">${X(o.w[c])}</text>`}})});
 (o.extra||[]).forEach(e=>{const [x1,y1]=P[e.a],[x2,y2]=P[e.b];const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,bend=(e.bend||1)*Math.max(30,l*.24);
  /* nach außen wölben (weg von der Baummitte), damit die Zusatzkante nicht quer durch den Baum läuft */
  const sg=Math.abs(uy)<.3?(ux>=0?1:-1):(-uy*((x1+x2)/2-L.W/2))>=0?1:-1,mx=(x1+x2)/2-uy*bend*sg,my=(y1+y2)/2+ux*bend*sg;let ax=mx-x1,ay=my-y1;const al=Math.hypot(ax,ay)||1;const sx=x1+ax/al*R,sy=y1+ay/al*R;let bx=x2-mx,by=y2-my;const bl=Math.hypot(bx,by)||1;bx/=bl;by/=bl;const tx=x2-bx*(R+1),ty=y2-by*(R+1);
  ex+=`<path d="M${sx.toFixed(1)} ${sy.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${(tx-bx*8).toFixed(1)} ${(ty-by*8).toFixed(1)}" class="bt-x ${e.cls||''}"/>${head(tx,ty,bx,by,e.cls)}`;
  const qx=.25*x1+.5*mx+.25*x2,qy=.25*y1+.5*my+.25*y2;if(e.lab)ex+=`<text x="${qx.toFixed(1)}" y="${(qy+4).toFixed(1)}" class="bt-xl ${e.cls||''}">${X(e.lab)}</text>`;
  minX=Math.min(minX,qx-26);maxX=Math.max(maxX,qx+26);minY=Math.min(minY,qy-12);maxY=Math.max(maxY,qy+12)});
 if(o.ghost){const g=o.ghost,[px,py]=P[g.i],gx=px+(g.side==='l'?-26:26),gy=py+L.DY*.82;ed+=`<line x1="${px}" y1="${py+R}" x2="${gx}" y2="${gy-R}" class="bt-e bt-gh"/>`;nd+=`<g class="bt-n bt-ghn"><circle cx="${gx}" cy="${gy}" r="${R}"/><text x="${gx}" y="${gy+4}">${X(g.lab)}</text></g>`;maxY=Math.max(maxY,gy+R+6);minX=Math.min(minX,gx-R-4);maxX=Math.max(maxX,gx+R+4)}
 t.n.forEach((x,i)=>{const [cx,cy]=P[i],c=(o.cls&&o.cls[i])||'';
  let dots='';if(o.dots&&o.dots[i]){const q=o.dots[i];[['L',cx-R-5,cy],['B',cx,cy+R+5],['R',cx+R+5,cy]].forEach(([k,ax,ay])=>{if(q[k]!==undefined)dots+=`<circle cx="${ax}" cy="${ay}" r="4" class="bt-dot ${q[k]}"/>`})}
  nd+=`<g class="bt-n ${c}"${o.click?` data-n="${i}" tabindex="0" role="button" aria-label="Knoten ${X(x.lab)}"`:''}><circle cx="${cx}" cy="${cy}" r="${R}"/><text x="${cx}" y="${cy+4}">${X(x.lab)}</text>${dots}`
   +(o.sub&&o.sub[i]!==undefined&&o.sub[i]!==''?`<text x="${cx}" y="${cy+R+(o.dots?19:13)}" class="bt-sub">${X(o.sub[i])}</text>`:'')
   +(o.num&&o.num[i]!==undefined?`<circle cx="${cx+R-1}" cy="${cy-R+1}" r="8" class="bt-numc"/><text x="${cx+R-1}" y="${cy-R+4.5}" class="bt-num">${X(o.num[i])}</text>`:'')+'</g>'});
 if(o.badge&&P[o.badge.i]){const [bx,by]=P[o.badge.i];lb+=`<text x="${bx+R+8}" y="${by-R+2}" class="bt-badge">${X(o.badge.t)}</text>`;maxX=Math.max(maxX,bx+R+12+String(o.badge.t).length*6.6)}
 if(o.sub)maxY=Math.max(maxY,L.H+6);
 const vw=maxX-minX,vh=maxY-minY;
 return `<div class="bt-svg"><svg viewBox="${minX.toFixed(0)} ${minY.toFixed(0)} ${vw.toFixed(0)} ${vh.toFixed(0)}" width="${vw.toFixed(0)}" height="${vh.toFixed(0)}" style="max-width:100%;height:auto" role="img" aria-label="${X(o.aria||'Binärbaum')}">${lb}${ed}${ex}${nd}</svg></div>`};

/**
 * Ansicht {k:'btree'} für die Lernkarten-Animation (wird über ALK.renderViews gezeichnet, auch im PDF und unter dem Editor).
 * @param {object} v Ansicht: t (Baum), lab, note sowie alle Optionen von BT.svg
 * @returns {string} HTML
 */
ALK.views.btree=v=>`<div class="lk-vl">${v.lab?`<div class="lk-vlab">${X(v.lab)}</div>`:''}${BT.svg(v.t,v)}${v.note?`<div class="lk-vnote">${v.note}</div>`:''}</div>`;

/* ---------------------------------------------------------------- Abspieler (Labor) */
/**
 * Kleiner Abspieler mit den gewohnten Knöpfen (|◀◀ |◀ ▶ ▶| ▶▶| Regler, Tempo) für eine Liste von Schritten.
 * @param {HTMLElement} host Container für Bild, Text und Knöpfe
 * @param {function(object,number,number):void} paint zeichnet Schritt k von n
 * @returns {{set:function(object[]):void, stop:function():void, go:function(number):void}} Steuerung
 */
BT.player=function(host,paint){let S=[],ix=0,tm=null;
 host.innerHTML=`<div class="lk-ctl bt-ctl"><button data-p="rst" title="Zum Anfang">|◀◀</button><button data-p="bk" title="Einen Schritt zurück">|◀</button><button data-p="play" title="Start / Pause">▶</button><button data-p="fw" title="Einen Schritt vor">▶|</button><button data-p="last" title="Zum Ende">▶▶|</button><input type="range" data-p="sl" min="0" max="0" value="0" aria-label="Schritt"><select data-p="spd" title="Tempo"><option value="1500">langsam</option><option value="900" selected>normal</option><option value="400">schnell</option></select></div>`;
 const q=k=>host.querySelector(`[data-p="${k}"]`);
 /** Hält die automatische Wiedergabe an. */
 const stop=()=>{if(tm){clearTimeout(tm);tm=null}q('play').textContent='▶'};
 /** Springt zu Schritt k (begrenzt). */
 const go=k=>{if(!S.length)return;ix=Math.max(0,Math.min(S.length-1,k));q('sl').value=ix;paint(S[ix],ix,S.length)};
 q('rst').onclick=()=>{stop();go(0)};q('bk').onclick=()=>{stop();go(ix-1)};q('fw').onclick=()=>{stop();go(ix+1)};q('last').onclick=()=>{stop();go(S.length-1)};
 q('sl').oninput=e=>{stop();go(+e.target.value)};
 q('play').onclick=()=>{if(tm){stop();return}if(ix>=S.length-1)go(0);q('play').textContent='⏸';const tick=()=>{if(ix>=S.length-1){stop();return}go(ix+1);tm=setTimeout(tick,+q('spd').value)};tm=setTimeout(tick,+q('spd').value)};
 return{set(st,k){stop();S=st||[];q('sl').max=Math.max(0,S.length-1);['rst','bk','play','fw','last','sl'].forEach(x=>q(x).disabled=S.length<2);go(k||0)},stop,go,get ix(){return ix},get n(){return S.length}}};

/* ---------------------------------------------------------------- Aussehen (hell und dunkel über die App-Farben) */
const CSS=`
.bt-svg{overflow-x:auto;text-align:center;padding:2px 0}
.bt-empty{color:var(--mu);font-style:italic;padding:18px;text-align:center}
.bt-n circle{fill:var(--p);stroke:var(--nl);stroke-width:2}
.bt-n text{fill:var(--tx);font:700 12.5px ui-monospace,Menlo,monospace;text-anchor:middle}
.bt-n .bt-sub{font:600 10.5px system-ui;fill:var(--ac)}
.bt-n[data-n]{cursor:pointer}.bt-n[data-n]:hover circle{stroke:var(--ac);stroke-width:3}.bt-n[data-n]:focus{outline:none}.bt-n[data-n]:focus circle{stroke:var(--ac);stroke-width:3}
.bt-n.cur circle{fill:var(--hlc);stroke:#b8860b;stroke-width:3}.bt-n.cur text{fill:#111}
.bt-n.path circle{fill:#5aa9ff;stroke:#2f7fd6}.bt-n.path text{fill:#fff}
.bt-n.hit circle{fill:var(--hlf);stroke:#2e8b57}.bt-n.hit text{fill:#111}
.bt-n.bad circle{fill:var(--hlw);stroke:#b02a2a}.bt-n.bad text{fill:#fff}
.bt-n.done circle{fill:var(--g1);stroke:#2e8b57}
.bt-n.sel circle{stroke:var(--ac);stroke-width:4}
.bt-n.dim{opacity:.32}
.bt-n.gr circle{fill:#9a9aa8;stroke:#6b6b78}.bt-n.gr text{fill:#111}
.bt-n.bl circle{fill:#3b3f50;stroke:#20232e}.bt-n.bl text{fill:#fff}
.bt-n.cur.gr circle,.bt-n.cur.bl circle{stroke:var(--hlc);stroke-width:4}
.bt-n text.bt-sub{fill:var(--ac);paint-order:stroke;stroke:var(--p);stroke-width:3px}
.bt-ghn circle{fill:none;stroke:var(--hlf);stroke-dasharray:4 3;stroke-width:2}.bt-ghn text{fill:var(--mu)}
.bt-e{stroke:var(--nl);stroke-width:2}
.bt-e.path{stroke:#5aa9ff;stroke-width:4}.bt-e.hit,.bt-e.tree{stroke:var(--hlf);stroke-width:4}.bt-e.dim{opacity:.3}.bt-gh{stroke:var(--hlf);stroke-dasharray:4 3}
.bt-ah{fill:var(--nl)}.bt-ah.path{fill:#5aa9ff}.bt-ah.hit,.bt-ah.tree{fill:var(--hlf)}
.bt-x{fill:none;stroke:var(--nl);stroke-width:2;stroke-dasharray:5 4}
.bt-x.tree{stroke:var(--hlf);stroke-width:3.4;stroke-dasharray:none}.bt-ah.tree{fill:var(--hlf)}
.bt-x.back{stroke:#e5534b;stroke-width:3;stroke-dasharray:none}.bt-ah.back{fill:#e5534b}
.bt-x.fwd{stroke:#3b82f6;stroke-width:3;stroke-dasharray:none}.bt-ah.fwd{fill:#3b82f6}
.bt-x.cross{stroke:#e8861f;stroke-width:3;stroke-dasharray:none}.bt-ah.cross{fill:#e8861f}
.bt-x.now{stroke:var(--hlc);stroke-width:4;stroke-dasharray:none}.bt-ah.now{fill:var(--hlc)}
.bt-e.back{stroke:#e5534b;stroke-width:3}.bt-e.fwd{stroke:#3b82f6;stroke-width:3}.bt-e.cross{stroke:#e8861f;stroke-width:3}.bt-e.now{stroke:var(--hlc);stroke-width:4}.bt-ah.now{fill:var(--hlc)}
.bt-xl{font:700 10.5px system-ui;text-anchor:middle;fill:var(--tx);paint-order:stroke;stroke:var(--p);stroke-width:3px}
.bt-wt{font:700 11px ui-monospace,monospace;fill:var(--ac);text-anchor:middle;paint-order:stroke;stroke:var(--p);stroke-width:3px}
.bt-lev{font:10px system-ui;fill:var(--mu)}
.bt-numc{fill:var(--ac)}.bt-num{fill:#fff!important;font:700 10px system-ui!important}
.bt-badge{font:700 11.5px system-ui;fill:var(--ac);paint-order:stroke;stroke:var(--p);stroke-width:3px}
.bt-dot{fill:none;stroke:var(--mu);stroke-width:1.2}.bt-dot.on{fill:var(--hlc);stroke:#b8860b}.bt-dot.out{fill:var(--hlf);stroke:#2e8b57}.bt-dot.act{fill:#5aa9ff;stroke:#2f7fd6}
`;
/**
 * Hängt die Stile einmal an das Dokument an (auch für die PDF-Bilder, die die berechneten Stile übernehmen).
 * @returns {void}
 */
BT.css=function(){if(typeof document==='undefined'||!document.head||document.getElementById('btCss'))return;const st=document.createElement('style');st.id='btCss';st.textContent=CSS;document.head.appendChild(st)};
BT.css();
})();
