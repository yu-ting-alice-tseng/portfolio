/* Moteur de la page « univers » (marketing.html) : nuage de données → univers de galaxies → constellations de verre → récit.
   Contenu : univers.js et expos.js. Dessin des figures : figures.js. Ciel de fond : voute.js. */
(() => {
const U=window.UNIVERS, G=U.galaxies, SOL=U.soleil, F=window.FIGURES;
const cv=document.getElementById('ciel'), g=cv.getContext('2d');
const reduit=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PAPIER='236,233,224';
let W,H,dpr,mob,P=[],etat='chaos',gal=-1,act=-1,survol=-1,souris={x:-999,y:-999};
let lieux=[],aretes=[],figure=null,soleil=null,profondQ=0,filsJusqua=0,arrivee=0,defil=0,defilMax=0,elan=0;
const borne=(v,a,b)=>Math.max(a,Math.min(b,v)), doux=k=>1-Math.pow(1-borne(k,0,1),3);
/* Couleur d'une entrée : celle de sa galaxie ; dans le portfolio, celle de sa famille (analyse ou création) */
const ton=(i,c)=>i<0?'corail':c&&c.cat?(c.cat.startsWith('Cr')?'or':'jade'):F.TONS[G[i].id];
function ambiance(nom){const st=document.body.style;if(!nom){st.removeProperty('--accent-clair');st.removeProperty('--accent');return}const c=`rgb(${F.rgb(nom)})`;st.setProperty('--accent-clair',c);st.setProperty('--accent',c)}

/* ---------- Mises en page ---------- */
const POS_L=[[.3,.49],[.87,.68],[.655,.8],[.8,.31],[.36,.79],[.115,.65]], SOL_L=[.56,.55];
const POS_M=[[.24,.47],[.79,.42],[.66,.595],[.2,.665],[.76,.775],[.33,.865]], SOL_M=[.44,.29];
const FORMES_G=[{fl:.56,tl:-.35},{fl:.5,tl:.5},{fl:.62,tl:.2},{fl:.55,tl:.55},{fl:.66,tl:-.5},{fl:.6,tl:.3}];
const SERRE={2:3.5,3:2.9,5:2.1,6:1.9,8:1.45};
function rng(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
const texG={};
const rayonG=()=>mob?Math.min(W*.15,H*.068):Math.min(W*.62,H)*.128;
function textureG(i){const ga=G[i],m=ga.items.length,R=rayonG()*(.78+.04*m),cle=i+'|'+Math.round(R)+'|'+dpr;return texG[cle]||(texG[cle]=F.galaxie(m,F.TONS[ga.id],i*977+13,R,dpr,SERRE[m]||2))}
function cibleUnivers(){
  const T=[],pos=mob?POS_M:POS_L,sp=mob?SOL_M:SOL_L,R0=rayonG(),n=mob?26:46;
  lieux=G.map((ga,i)=>{const m=ga.items.length,R=R0*(.78+.04*m),cx=pos[i][0]*W,cy=pos[i][1]*H,f=FORMES_G[i],r=rng(i*131+7),col=F.TONS[ga.id],serre=SERRE[m]||2,vit=(.00005+.000016*(i%3))*(i%2?-1:1);
    const tx=textureG(i);
    const l={cx,cy,R,r:R*1.1,tx,f,vit,z:1,zc:1,dx:0,dy:0,col};
    for(let b=0;b<m;b++)T.push({orb:1,o:l,rad:R*1.1,ang:b*6.2832/m+serre,t:'e',s:mob?17:24,c:col});
    for(let k=0;k<n;k++){const t=r();T.push({orb:1,o:l,rad:R*(.14+.94*t),ang:(k%m)*6.2832/m+t*serre+(r()-.5)*.3,t:'d',s:mob?4:5.5,c:r()<.5?col:'papier'})}
    return l});
  const R=R0*.62;soleil={cx:sp[0]*W,cy:sp[1]*H,r:R*1.5,R,z:1,zc:1,dx:0,dy:0,v:verre({id:'soleil',forme:'soleil'},R)};
  return{T,A:[]};
}
/* Place de chaque constellation : sur grand écran, le texte est à côté de la figure, sur une diagonale qui monte ; sinon dessous */
function places(i){
  const n=G[i].items.length,cols=mob?2:n<=3?n:n<=6?3:4,rows=Math.ceil(n/cols),cote=!mob&&W>=1080&&cols===3&&rows===2;
  /* la grille commence sous le titre ; si l'écran est trop bas, elle garde sa taille et se fait défiler */
  const pf=G[i].id==='portfolio',top=Math.max(H*.2,document.getElementById('ariane').offsetTop+document.getElementById('ariane').offsetHeight+(mob?12:cote?4:14)),bas=H*(mob?.985:.975),larg=mob?W*.96:Math.min(W*.93,cols*(cols===2?520:500)),x0=(W-larg)/2,cw=larg/cols,ch=Math.max((bas-top)/rows,mob?(pf?194:190):rows===1?330:pf?(W<1400?272:250):236);defilMax=Math.max(0,Math.round(top+rows*ch+14-H));
  document.documentElement.classList.toggle('defile',defilMax>0);
  const txt=mob?(rows>3?84:88):pf?(W<1400?146:128):118;
  return G[i].items.map((c,k)=>{const r=Math.floor(k/cols),col=k%cols,dans=Math.min(cols,n-r*cols),dec=(cols-dans)*cw/2,x=x0+dec+col*cw;let y=top+r*ch,R,cx,cy,lx,ly;
    if(cote){y+=[12,-8,-34][col]+(dans<cols?-4:0);R=Math.min(ch*.415,cw*.245);cx=x+R*1.16+6;cy=y+ch/2;lx=cx+R*1.16+12;ly=cy}
    else if(rows===1&&!mob){R=Math.min(H*.205,cw*.36);cx=x+cw/2;cy=top+ch*.39;lx=cx;ly=cy+R*1.2+18}
    else{const image=pf;R=Math.min((ch-txt)/(image?1.95:2.25),cw*(image?.35:.42),mob&&rows===1?W*.19:1e9);cx=x+cw/2;cy=y+R*(image?1:1.12);lx=cx;ly=cy+R*(image?1:1.14)+(mob?6:12)}
    return{x,y,w:cw,h:ch,cx,cy,R,lx,ly,cote,lw:cote?cw-2*R*1.16-22:cw-(mob?6:16)}});
}
/* Une figure n'est calculée qu'une fois ; son vitrail est peint un par trame, pendant que les étoiles volent */
const dessins={},verres={};let atelier=[];
const dessin=c=>dessins[c.id]||(dessins[c.id]=F.dessiner(c));
function verre(c,R){const cle=c.id+'|'+Math.round(R)+'|'+dpr;if(verres[cle])return verres[cle];const v={cv:null,t:0};atelier.push(()=>{v.cv=F.vitrail(dessin(c),R,dpr)});return verres[cle]=v}
function purger(){for(const k in verres)delete verres[k];for(const k in texG)delete texG[k];atelier=[]}
const tailleEtoile=(t,R)=>t==='e'?borne(R*.27,13,40):t==='p'?borne(R*.105,6,15):borne(R*.05,3.2,8);
function poserFigure(l,c,T,A,delai){
  const f=dessin(c),b=T.length;f.et.forEach(e=>T.push({x:l.cx+e.x*l.R,y:l.cy+e.y*l.R,o:l,t:e.t,s:tailleEtoile(e.t,l.R)*(c.forme==='sephora'&&e.t==='d'?2:1),c:e.c}));
  f.ar.forEach(([u,v])=>A.push([b+u,b+v,l]));
  Object.assign(l,{f,v:verre(c,l.R),t0:performance.now()+delai,z:1,zc:1,dx:0,dy:0,img:f.img?{x:f.img.x*l.R,y:f.img.y*l.R,w:f.img.w*l.R,h:f.img.h*l.R,src:f.img.src}:null});
  if(f.flux){let L=0;l.chem=f.flux.map((p,k)=>{if(k)L+=Math.hypot(p[0]-f.flux[k-1][0],p[1]-f.flux[k-1][1]);return[p[0]*l.R,p[1]*l.R,L]});l.lon=L}
}
function cibleGalaxie(i){const T=[],A=[];lieux=places(i);lieux.forEach((l,k)=>{l.k=k;poserFigure(l,G[i].items[k],T,A,reduit?-9999:420+k*80)});return{T,A}}
function largeurRecit(){return Math.min(500,W*.4)+38}
function cibleChapitre(c){
  const T=[],A=[],l={};
  if(mob){l.R=Math.min(H*.085,W*.22)*(c.forme==='grappes'?.86:1);l.cx=W/2;l.cy=(126+H*.41)/2}
  else{const libre=W-largeurRecit()-Math.max(20,W*.04)-W*.04;l.cx=W*.04+libre/2;l.cy=H*.53;l.R=Math.min(H*.25,(libre/2-50)/1.5)*(c.forme==='grappes'?.86:1)}
  poserFigure(l,c,T,A,reduit?-9999:380);
  figure=Object.assign(l,{lg:l.f.lg.map(q=>[l.cx+q[0]*l.R,l.cy+q[1]*l.R,q[2],q[3]]),an:l.f.an,hl:-1,ne:performance.now()});
  return{T,A};
}
function posCible(t,now){if(!t.orb)return[t.x,t.y];const l=t.o,a=t.ang+now*l.vit,x=Math.cos(a)*t.rad,y=Math.sin(a)*t.rad*l.f.fl,c=Math.cos(l.f.tl),s=Math.sin(l.f.tl);return[l.cx+x*c-y*s,l.cy+x*s+y*c]}

/* Attribution : les points les plus proches du foyer prennent les premières places */
function attribuer({T,A},foyer,pousse){
  const now=performance.now(),cx=foyer?foyer[0]:W/2,cy=foyer?foyer[1]:H/2;arrivee=now;
  const besoin=T.length+(mob?110:220);
  while(P.length<besoin)P.push(grain());
  const cle=foyer?(x,y)=>Math.hypot(x-cx,y-cy):(x,y)=>Math.atan2(y-cy,x-cx);
  const ps=P.map(p=>[cle(p.x,p.y),p]).sort((a,b)=>a[0]-b[0]);
  const ts=T.map((t,k)=>{const q=posCible(t,now);return[cle(q[0],q[1]),k]}).sort((a,b)=>a[0]-b[0]);
  P.forEach(p=>p.t=null);const part=[];
  ts.forEach(([_,k],j)=>{const p=ps[j][1];p.t=T[k];part[k]=p});
  aretes=A.map(([u,v,l])=>[part[u],part[v],l]);
  if(pousse&&!reduit)P.forEach(p=>{if(!p.t){const dx=p.x-cx,dy=p.y-cy,d=Math.hypot(dx,dy)+1;p.vx+=dx/d*6;p.vy+=dy/d*6}});
  if(reduit)P.forEach(p=>{if(p.t){const q=posCible(p.t,now);p.x=q[0];p.y=q[1]}});
  return part;
}
const grain=()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6,r:Math.random()*1.2+.5,ph:Math.random()*6.28});

/* ---------- Étiquettes : de vrais boutons, accessibles au clavier ---------- */
const zE=document.getElementById('etiquettes'),zL=document.getElementById('legendes');
function etiquettes(){
  zE.innerHTML='';
  const ajoute=(x,y,html,cls,col,s,w)=>{const d=document.createElement('button');d.type='button';d.className='etq '+(cls||'');d.innerHTML=html;d.style.left=x+'px';d.style.top=y+'px';if(w)d.style.width=w+'px';
    d.style.setProperty('--accent-clair',`rgb(${F.rgb(col)})`);d.onclick=()=>choisir(s);d.onfocus=()=>{if(!d.matches(':focus-visible'))return;if(etat==='galaxie'){const l=lieux[s];defil=borne(defil,l.y+l.h-H+10,Math.max(0,l.y-90));defil=borne(defil,0,defilMax)}marquer(s)};d.onblur=()=>marquer(-1);zE.appendChild(d);return d};
  if(etat==='univers'){
    soleil.el=ajoute(soleil.cx,soleil.cy+soleil.R*1.12,`<b>${SOL.court}</b><small>Contact · ${SOL.chiffre}</small>`,'soleil','corail','s');
    lieux.forEach((l,i)=>{l.el=ajoute(l.cx,l.cy+l.R*(mob?.86:.9),`<b>${G[i].court}</b><small>${G[i].items.length} constellations</small>`,'gal',l.col,i)});
  }else if(etat==='galaxie'){
    lieux.forEach((l,k)=>{const c=G[gal].items[k];l.el=ajoute(l.lx,l.ly,`${c.cat?`<span class="etq-cat${c.cat.startsWith('Cr')?' cr':''}">${nb(c.cat)}</span>`:''}<b>${nb(c.court)}</b>${c.apercu?`<em>${nb(c.apercu)}</em>`:''}${c.chiffre?`<i>${nb(c.chiffre)}</i>`:''}<small>${nb(c.legende)}</small>${c.outils?`<span class="etq-outils">${c.outils.map(t=>`<span>${nb(t)}</span>`).join('')}</span>`:''}`,l.cote?'cote':c.cat?'pf':'',ton(gal,c),k,l.lw)});
  }
}
function legendes(){
  zL.innerHTML='';if(!figure)return;
  figure.lg.forEach(([x,y,t,cls])=>{if(!t)return;const d=document.createElement('div');d.className=('leg '+cls).trim();d.textContent=nb(t);d.style.left=x+'px';d.style.top=y+'px';zL.appendChild(d)});
}

/* ---------- Le récit : le texte s'allume dans le ciel ---------- */
const recitEl=document.getElementById('recit'),nav=document.getElementById('rNav');
let ancres=[];
/* Tout le site est au même endroit : pas de lien vers une autre page.
   Un lien pf('#xxx') (hérité des données) ne sert plus qu'à retrouver la constellation
   correspondante dans la galaxie Portfolio et à l'ouvrir ici même. */
const ANCRE_PORTFOLIO={};Object.entries(window.EXPO_DE||{}).forEach(([pid,anc])=>ANCRE_PORTFOLIO[anc]=pid);
const ancreDe=h=>{const i=h.indexOf('#');return i>=0?h.slice(i+1):''};
function ouvrirAncre(anc){
  const gi=G.findIndex(g=>g.id==='portfolio'),pid=ANCRE_PORTFOLIO[anc],k=pid?G[gi].items.findIndex(x=>x.id===pid):-1;
  if(gi<0||k<0)return;versGalaxie(gi,[W/2,H/2],true);ouvrir(k,G[gi].items[k]);
}
function recit(c){
  const esc=s=>nb(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const lien=h=>/^(https?:|mailto:|assets\/)/.test(h)?h:SITE+h;
  let n=0;const lettres=[...nb(c.titre)].length,base=160+Math.min(lettres,60)*6;
  const B=(html,tag='div',cls='')=>`<${tag} class="r-bloc ${cls}" style="--d:${base+Math.min(n++,7)*80}ms">${html}</${tag}>`;
  let h='';
  if(c.photo)h+=`<img class="r-photo r-bloc" style="--d:0ms" src="${c.photo}" alt="Portrait de Yu-Ting Tseng">`;
  const sur=c.dates?c.dates+' · '+c.lieu:(c.sur||'');
  if(sur)h+=`<p class="r-sur r-bloc" style="--d:80ms">${esc(sur)}</p>`;
  let i=0;h+=`<h2 class="r-titre">${nb(c.titre).split(' ').map(m=>`<span class="mot">${[...m].map(ch=>`<span class="l" style="--i:${i++}">${ch.replace(/&/,'&amp;').replace(/</,'&lt;')}</span>`).join('')}</span>`).join(' ')}</h2>`;
  if(c.org)h+=B(esc(c.org),'p','r-org');
  if(c.texte)h+=B(esc(c.texte),'p','r-texte');
  const stats=c.stats||(c.chiffre&&c.forme!=='contact'?[[c.chiffre,c.legende]]:null);
  if(stats)h+=B(stats.map(s=>`<div><b data-compte="${esc(s[0])}">${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join(''),'div','r-stats');
  let a=0;
  if(c.puces)h+=`<ul class="r-puces">${c.puces.map(p=>B(`<span class="r-etoile"></span>${esc(p)}`,'li').replace('<li class','<li data-a="'+(a++)+'" class')).join('')}</ul>`;
  if(c.groupes)h+=`<dl class="r-groupes">${c.groupes.map(gq=>B(`<span class="r-etoile"></span>${esc(gq[0])}`,'dt').replace('<dt class','<dt data-a="'+(a++)+'" class')+B(esc(gq[1]),'dd')).join('')}</dl>`;
  if(c.contact)h+=`<dl class="r-groupes">${c.contact.map(gq=>B(`<span class="r-etoile"></span>${esc(gq[0])}`,'dt').replace('<dt class','<dt data-a="'+(a++)+'" class')+B(gq[2]?`<a href="${lien(gq[2])}" target="_blank" rel="noopener">${esc(gq[1])}</a>`:esc(gq[1]),'dd')).join('')}</dl>`;
  if(window.EXPO_DE&&EXPO_DE[c.id]){h+=recitExpo(EXPO_DE[c.id],B,esc,lien,a);return h}
  const ancImg=c.lien?ancreDe(c.lien[1]):'';
  if(c.image)h+=B(ANCRE_PORTFOLIO[ancImg]?`<button class="r-figure" data-ancre="${ancImg}"><img src="${c.image}" alt=""></button>`:`<img class="r-img" src="${c.image}" alt="" loading="lazy">`,'div','r-oeuvres');
  if(c.oeuvres)h+=B(c.oeuvres.map(o=>{const anc=ancreDe(o[2]);
    return ANCRE_PORTFOLIO[anc]?`<button class="r-figure" data-ancre="${anc}"><img src="${o[0]}" alt=""><span>${esc(o[1])}</span></button>`:`<span><img src="${o[0]}" alt=""><span>${esc(o[1])}</span></span>`}).join(''),'div','r-oeuvres');
  if(!c.image&&c.lien&&ANCRE_PORTFOLIO[ancImg])h+=B(`<button data-ancre="${ancImg}">→ ${esc(c.lien[0])}</button>`,'p','r-voir');
  return h;
}
/* Une œuvre du portfolio se lit entièrement dans le ciel : préface, murs, salles, épilogue */
function recitExpo(id,B,esc,lien,a0){
  const e=(window.EXPOS||[]).find(x=>x.id===id);if(!e)return'';let h='',a=a0;
  const blocs=[...(window.EXPO_EXTRA&&EXPO_EXTRA[id]||[]),...e.blocs];
  if(e.resume)h+=B(esc(e.resume),'p','r-texte');
  const st=e.stats.filter(x=>/\d/.test(x[0]));
  if(st.length)h+=B(st.slice(0,4).map(x=>`<div><b data-compte="${esc(x[0])}">${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join(''),'div','r-stats');
  if(e.tags.length)h+=B(e.tags.map(t=>`<span>${esc(t)}</span>`).join(''),'div','r-tags');
  if(e.source)h+=B(esc(e.source),'p','r-source');
  if(e.note)h+=B(esc(e.note),'p','r-source');
  h+='<div id="r-detail" aria-hidden="true"></div>';
  let d=0;
  blocs.forEach(bk=>{
    bk.parts.forEach((pt,k)=>{if(pt.t&&!(bk.type==='salle'&&k>0))h+=B(`<span class="r-etoile"></span>${esc(pt.t)}`,'p','r-section').replace('<p class','<p data-a="'+(a++)+'" class');
      if(bk.type==='salle'&&k===0&&bk.imgs.length){
        if(bk.imgs.length>1){d++;h+=B(`<img class="r-img" src="${bk.imgs[0]}" alt="" data-diapo="${d}" data-i="0" decoding="async"><nav><button data-d="${d}" data-s="-1" aria-label="Précédente">←</button><span data-cpt="${d}">1 / ${bk.imgs.length}</span><button data-d="${d}" data-s="1" aria-label="Suivante">→</button></nav>`,'div','r-diapo').replace('<div class','<div data-liste="'+bk.imgs.join('|')+'" class')}
        else h+=B(`<img class="r-img" src="${bk.imgs[0]}" alt="" loading="lazy">`,'div');
      }
      pt.p.forEach(p=>h+=B(esc(p),'p','r-p'))});
  });
  return h;
}
/* Les chiffres se comptent en s'allumant */
function compter(el,delai){
  const t=el.dataset.compte;if(t.includes('/'))return;
  const m=t.match(/^(\D*?)(\d[\d  ]*(?:,\d+)?)(.*)$/);if(!m)return;
  const brut=m[2].replace(/[  ]/g,''),dec=(brut.split(',')[1]||'').length,val=parseFloat(brut.replace(',','.'));
  const fmt=v=>nb(m[1]+v.toFixed(dec).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,' ')+m[3]);
  el.textContent=fmt(0);
  setTimeout(()=>{const t0=performance.now();const pas=now=>{const k=Math.min(1,(now-t0)/1300),e=1-Math.pow(1-k,3);el.textContent=fmt(val*e);if(k<1)requestAnimationFrame(pas);else el.textContent=t};requestAnimationFrame(pas)},delai);
}
function ouvrirRecit(c){
  recitEl.innerHTML=recit(c);
  recitEl.querySelectorAll('.r-diapo').forEach(dv=>{const L=dv.dataset.liste.split('|'),im=dv.querySelector('img'),cpt=dv.querySelector('[data-cpt]');let i=0;dv.querySelectorAll('button').forEach(b=>b.onclick=ev=>{ev.stopPropagation();i=(i+ +b.dataset.s+L.length)%L.length;im.src=L[i];cpt.textContent=`${i+1} / ${L.length}`})});
  recitEl.querySelectorAll('.r-img').forEach(im=>im.onclick=()=>{const lb=document.getElementById('lb');lb.querySelector('img').src=im.src;lb.querySelector('span').textContent=(im.closest('.r-bloc')&&im.closest('.r-bloc').previousElementSibling&&im.closest('.r-bloc').previousElementSibling.classList.contains('r-section'))?im.closest('.r-bloc').previousElementSibling.textContent:'';lb.classList.add('ouvert')});
  recitEl.querySelectorAll('[data-ancre]').forEach(el=>el.onclick=()=>ouvrirAncre(el.dataset.ancre));
  /* Dès qu'on lit les détails (murs, salles), le panneau s'élargit : le texte respire, les images deviennent des graphiques d'appoint */
  document.body.classList.remove('profond');
  const marqueur=recitEl.querySelector('#r-detail');
  /* Le voile du bas s'efface en fin de défilement : sinon il masque en permanence la toute fin du texte ou d'une image */
  const finDuDefilement=()=>recitEl.classList.toggle('fin',recitEl.scrollTop+recitEl.clientHeight>=recitEl.scrollHeight-2);
  recitEl.onscroll=()=>{filsJusqua=performance.now()+900;if(marqueur){const seuil=Math.max(0,marqueur.offsetTop-recitEl.clientHeight*.5);document.body.classList.toggle('profond',recitEl.scrollTop>seuil)}finDuDefilement()};
  recitEl.scrollTop=0;filsJusqua=performance.now()+2600;recitEl.classList.add('ouvert');recitEl.focus({preventScroll:true});nav.classList.add('ouvert');
  requestAnimationFrame(finDuDefilement);
  ancres=[...recitEl.querySelectorAll('[data-a]')];
  ancres.forEach(el=>{el.addEventListener('mouseenter',()=>{figure&&(figure.hl=+el.dataset.a)});el.addEventListener('mouseleave',()=>{figure&&(figure.hl=-1)})});
  if(!reduit)recitEl.querySelectorAll('[data-compte]').forEach(el=>compter(el,parseInt(el.closest('.r-bloc').style.getPropertyValue('--d'))||600));
  const n=gal>=0?G[gal].items.length:0,pr=document.getElementById('prec'),sv=document.getElementById('suiv');
  pr.hidden=sv.hidden=gal<0;
  if(gal>=0){pr.textContent='← '+nb(G[gal].items[(act-1+n)%n].court);sv.textContent=nb(G[gal].items[(act+1)%n].court)+' →'}
}
function fermerRecit(){recitEl.classList.remove('ouvert');nav.classList.remove('ouvert');ancres=[];document.body.classList.remove('profond');recitEl.onscroll=null}

/* ---------- Adresse : chaque galaxie et chaque constellation a la sienne, le bouton « précédent » du navigateur remonte dans le ciel ---------- */
const ANCRES=['experience','extracurricular','volunteer','portfolio','education','skills'];let muet=false;
function adresse(h){if(muet)return;const u=location.pathname+location.search+(h?'#'+h:'');if(location.pathname+location.search+location.hash!==u)history.pushState(null,'',u)}
function aller(h){
  const[a,b]=h.split('/'),i=ANCRES.indexOf(a);muet=true;
  if(i>=0){const k=b?G[i].items.findIndex(c=>c.id===b):-1;versGalaxie(i,[W/2,H/2]);if(k>=0)ouvrir(k,G[i].items[k])}
  else if(a==='contact'){versUnivers();ouvrirSoleil()}
  else if(a)versUnivers();else versChaos();
  muet=false;
}
addEventListener('popstate',()=>aller(location.hash.slice(1)));

/* ---------- États ---------- */
function mettre(s){if(s!=='galaxie'){defilVu=0;titre(0);if(s==='univers')zE.style.transform=''}else defilVu=-1;etat=s;document.body.className='e-'+s}
function versChaos(){fermerRecit();gal=act=survol=-1;figure=null;lieux=[];aretes=[];zL.innerHTML=zE.innerHTML='';ambiance();mettre('chaos');P.forEach(p=>p.t=null)}
function versUnivers(){
  fermerRecit();gal=-1;act=-1;survol=-1;figure=null;zL.innerHTML='';ambiance();mettre('univers');adresse('univers');
  attribuer(cibleUnivers(),null,false);etiquettes();
}
/* Passage d'un niveau à l'autre : uniquement des transformations et de l'opacité, prises en charge par la carte graphique */
const scene=document.getElementById('scene'),fond=document.getElementById('voute');let passage=false;
function traverser(x,y,dedans,suite){
  if(reduit||!scene.animate){suite();return}
  if(passage)return;passage=true;
  const o=x+'px '+y+'px',ease='cubic-bezier(.55,0,.85,.35)',a=dedans?5:.72,b=dedans?.8:1.35;scene.style.transformOrigin=o;fond.style.transformOrigin=o;
  const anim=(el,k,d,e)=>el.animate(k,{duration:d,easing:e,fill:'both'});
  const f1=anim(fond,[{transform:'scale(1)'},{transform:`scale(${dedans?1.3:1})`}],dedans?400:240,ease);
  const s1=anim(scene,[{transform:'scale(1)',opacity:1},{opacity:1,offset:.45},{transform:`scale(${a})`,opacity:0}],dedans?400:240,ease);
  s1.onfinish=()=>{suite();scene.style.transformOrigin='';
    const s2=anim(scene,[{transform:`scale(${b})`,opacity:0},{transform:'scale(1)',opacity:1}],620,'cubic-bezier(.16,.8,.3,1)'),f2=anim(fond,[{transform:`scale(${dedans?1.3:1})`},{transform:'scale(1)'}],900,'cubic-bezier(.16,.8,.3,1)');
    s1.cancel();f1.cancel();s2.onfinish=()=>s2.cancel();f2.onfinish=()=>f2.cancel();passage=false};
}
function versGalaxie(i,depuis,sansAdresse){
  fermerRecit();act=-1;survol=-1;figure=null;zL.innerHTML='';
  const foyer=depuis||(lieux[i]&&etat==='univers'?[lieux[i].cx,lieux[i].cy]:[W/2,H/2]);
  if(gal!==i||etat==='univers')defil=0;elan=0;gal=i;mettre('galaxie');ambiance(ton(i));if(!sansAdresse)adresse(ANCRES[i]);
  document.getElementById('aNom').textContent=G[i].nom;document.getElementById('aDesc').textContent=nb(G[i].desc);
  const t=cibleGalaxie(i);defil=borne(defil,0,defilMax);attribuer(t,foyer,true);etiquettes();
}
function ouvrir(k,c){
  const foyer=k>=0&&lieux[k]&&etat==='galaxie'?[lieux[k].cx,lieux[k].cy]:k<0&&soleil?[soleil.cx,soleil.cy]:[W/2,H/2];
  act=k;survol=-1;mettre('chapitre');ambiance(ton(gal,c));adresse(k<0?'contact':ANCRES[gal]+'/'+c.id);
  const t=cibleChapitre(c);figure.part=attribuer(t,foyer,true);legendes();
  document.getElementById('sommaire').classList.remove('ouvert');
  ouvrirRecit(c);
}
function ouvrirSoleil(){gal=-1;if(!soleil)cibleUnivers();document.getElementById('aNom').textContent='Contact';ouvrir(-1,SOL)}
function remonter(){
  if(document.getElementById('sommaire').classList.contains('ouvert')){document.getElementById('sommaire').classList.remove('ouvert');return}
  if(etat==='chapitre'&&gal>=0)versGalaxie(gal,figure?[figure.cx,figure.cy]:null);
  else if(etat==='chapitre'||etat==='galaxie')traverser(W/2,H/2,false,versUnivers);
}
function choisir(s){
  if(passage)return;
  if(etat==='univers'){if(s==='s')ouvrirSoleil();else if(s>=0){const x=lieux[s].cx,y=lieux[s].cy;traverser(x,y,true,()=>versGalaxie(s,[W/2,H/2]))}}
  else if(etat==='galaxie'){if(s>=0)ouvrir(s,G[gal].items[s]);else remonter()}
}

/* ---------- Rendu ---------- */
/* Couvertures : décodées hors du fil principal, réduites une seule fois à la taille affichée */
const vignettes={};
function vignette(src,w,h){const cle=src+'|'+Math.round(w*dpr);let v=vignettes[cle];if(v)return v;v=vignettes[cle]={cv:null,t:0};const im=new Image();im.src=src;
  (im.decode?im.decode():new Promise(r=>im.onload=r)).then(()=>atelier.push(()=>{const c=document.createElement('canvas');c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.fillStyle='#f3f1ea';x.fillRect(0,0,c.width,c.height);
    const r=Math.min(c.width/im.naturalWidth,c.height/im.naturalHeight),a=im.naturalWidth*r,b=im.naturalHeight*r;x.drawImage(im,(c.width-a)/2,(c.height-b)/2,a,b);v.cv=c;v.t=performance.now()})).catch(()=>{});return v}
const halos={};
function halo(nom){if(halos[nom])return halos[nom];const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),gr=x.createRadialGradient(128,128,0,128,128,128),k=F.rgb(nom);gr.addColorStop(0,`rgba(${k},1)`);gr.addColorStop(.4,`rgba(${k},.36)`);gr.addColorStop(1,`rgba(${k},0)`);x.fillStyle=gr;x.fillRect(0,0,256,256);return halos[nom]=c}
function lueur(nom,x,y,r,a){if(a<=.004)return;g.globalAlpha=a;g.drawImage(halo(nom),x-r,y-r,r*2,r*2);g.globalAlpha=1}
const reflet=document.createElement('canvas'),gR=reflet.getContext('2d');
/* Une constellation : le verre s'allume de bas en haut, comme un vitrail au lever du jour */
function peindre(l,now,alpha){
  const k=(now-l.t0)/950,v=l.v.cv;if(k<=0||!v||alpha<=.01)return;
  g.save();g.translate(l.cx+l.dx,l.cy+l.dy);g.scale(l.z,l.z);
  if(l.img){const im=vignette(l.img.src,l.img.w,l.img.h);if(im.cv){g.globalAlpha=alpha*.93*borne((now-Math.max(im.t,l.t0+350))/600,0,1);g.drawImage(im.cv,l.img.x,l.img.y,l.img.w,l.img.h)}}
  const S=2*F.E*l.R;
  if(k>=1){g.globalAlpha=alpha;g.drawImage(v,-S/2,-S/2,S,S)}
  else{const n=28,hp=v.height/n;for(let b=0;b<n;b++){const a=borne(k*2.1-(1-b/n)*1.1,0,1);if(a<=0)continue;const y0=Math.round(b*hp),y1=Math.round((b+1)*hp);g.globalAlpha=alpha*a;g.drawImage(v,0,y0,v.width,y1-y0,-S/2,-S/2+y0/v.height*S,S,(y1-y0)/v.height*S)}}
  // un reflet traverse le verre au survol et à l'ouverture
  const q=l.ref?(now-l.ref)/1000:2;
  if(q>0&&q<1&&k>=1){if(reflet.width!==v.width)reflet.width=reflet.height=v.width;const n=v.width,x=(-.25+1.5*q)*n;gR.globalCompositeOperation='copy';gR.drawImage(v,0,0);gR.globalCompositeOperation='source-in';
    const gr=gR.createLinearGradient(x-n*.13,0,x+n*.13,n*.1);gr.addColorStop(0,'rgba(255,250,238,0)');gr.addColorStop(.5,'rgba(255,250,238,.62)');gr.addColorStop(1,'rgba(255,250,238,0)');gR.fillStyle=gr;gR.fillRect(0,0,n,n);g.globalAlpha=alpha;g.drawImage(reflet,-S/2,-S/2,S,S)}
  // une lumière parcourt le tracé clé de la figure
  if(l.chem&&k>=1&&!reduit){const u=((now-l.t0)/3600+(l.k||0)*.17)%1.35;for(let j=0;j<7;j++){const d=(u-j*.022)*l.lon;if(d<0||d>l.lon)continue;let i=1;while(i<l.chem.length-1&&l.chem[i][2]<d)i++;const a=l.chem[i-1],b=l.chem[i],t=(d-a[2])/((b[2]-a[2])||1),s=borne(l.R*.13,8,22)*(1-j*.1);g.globalAlpha=alpha*(1-j/7)*.9;g.drawImage(F.astre('p','or'),a[0]+(b[0]-a[0])*t-s/2,a[1]+(b[1]-a[1])*t-s/2,s,s)}}
  g.restore();
}
let avant=0,defilVu=0,doigt=null;const ariane=document.getElementById('ariane');
/* Le titre défile et s'efface, « Retour » reste toujours à portée */
const titre=d=>['aNom','aDesc'].forEach(i=>{const st=document.getElementById(i).style;st.transform=d?`translate3d(0,${-d}px,0)`:'';st.opacity=d?Math.max(0,1-d/50):''});
function boucle(now){
  requestAnimationFrame(boucle);
  const pas=borne((now-avant)/16.667,.2,3);avant=now; // même vitesse à 60 ou 120 images par seconde
  const vers=(a,b,k)=>a+(b-a)*(1-Math.pow(1-k,pas));
  if(atelier.length&&!passage)atelier.shift()();
  g.globalAlpha=1;g.clearRect(0,0,W,H);
  profondQ=vers(profondQ,document.body.classList.contains('profond')?1:0,.1);
  const ent=doux((now-arrivee)/1400);
  if(souris.x>-1&&etat!=='chapitre')lueur(gal>=0?ton(gal):'corail',souris.x,souris.y,210,.07);
  if(etat==='univers'&&soleil){
    lieux.forEach((l,i)=>{l.zc=survol===i?1.16:1;l.z=vers(l.z,l.zc,.12);const a=ent*(survol===-1||survol===i?1:.5);l.al=vers(l.al===undefined?0:l.al,a,.12);
      g.save();g.globalAlpha=l.al;g.translate(l.cx,l.cy);g.rotate(l.f.tl);g.scale(l.z,l.z*l.f.fl);g.rotate(now*l.vit);const s=l.R*2.7;g.drawImage(l.tx.cv,-s/2,-s/2,s,s);g.restore()});
    soleil.z=vers(soleil.z,survol==='s'?1.14:1,.12);lueur('corail',soleil.cx,soleil.cy,soleil.R*3.4,.3*ent*soleil.z);
    if(soleil.v.cv){const s=2*F.E*soleil.R*soleil.z*(1+.02*Math.sin(now*.0012));g.save();g.globalAlpha=ent;g.translate(soleil.cx,soleil.cy);g.rotate(reduit?0:now*.00006);g.drawImage(soleil.v.cv,-s/2,-s/2,s,s);g.restore()}
  }
  if(etat==='galaxie'){
    if(Math.abs(elan)>.1&&!doigt){defil=borne(defil+elan*pas,0,defilMax);elan*=Math.pow(.94,pas)}
    if(defil!==defilVu){defilVu=defil;zE.style.transform=defil?`translate3d(0,${-defil}px,0)`:'';titre(defil)}
    lueur(ton(gal),W*.5,H*.62,Math.max(W,H)*.62,.07*ent);
    lieux.forEach((l,k)=>{const moi=survol===k;l.z=vers(l.z,moi?1.07:1,.14);l.al=vers(l.al===undefined?1:l.al,survol>=0&&!moi?.38:1,.14);l.dy=(reduit?0:Math.sin(now*.0007+k*1.7)*2.6)-defil;if(l.cy+l.dy>-l.R*1.6&&l.cy+l.dy<H+l.R*1.6)peindre(l,now,l.al)});
  }
  if(etat==='chapitre'&&figure){const l=figure,a=1-profondQ;
    if(!reduit){const mx=souris.x>-1&&!mob?(souris.x/W-.5)*-14:0,my=souris.x>-1&&!mob?(souris.y/H-.5)*-10:0;l.dx=vers(l.dx,mx,.06);l.by=vers(l.by||0,my,.06);l.dy=l.by+Math.sin(now*.0008)*(mob?2:4)}
    lueur(ton(gal,gal>=0?G[gal].items[act]:null),l.cx,l.cy,l.R*2.3,.13*ent*a);
    if(!l.ref)l.ref=l.t0+1100;peindre(l,now,a)}
  // tracé de la constellation : les étoiles se relient, puis les fils s'effacent quand le verre s'allume
  if(aretes.length&&(etat==='galaxie'||etat==='chapitre')){g.lineWidth=1;
    for(const[a,b,l]of aretes){const q=(now-l.t0)/950,al=borne((q+.42)*2.6,0,1)*borne(1.5-q*1.2,0,1)*.55;if(al<=.01)continue;g.strokeStyle=`rgba(${PAPIER},${al})`;g.beginPath();g.moveTo(a.x+l.dx,a.y+l.dy);g.lineTo(b.x+l.dx,b.y+l.dy);g.stroke()}}
  const place=(p,l)=>[l.cx+l.dx+(p.x-l.cx)*l.z,l.cy+l.dy+(p.y-l.cy)*l.z];
  // fils de lumière entre chaque ligne du récit et son étoile ; positions mesurées seulement quand le texte bouge
  if(etat==='chapitre'&&figure&&figure.part&&!mob&&ancres.length&&figure.an.length&&now-figure.ne>900&&profondQ<.98){
    if(now<filsJusqua||!figure.fils){const rc=recitEl.getBoundingClientRect();figure.fils=ancres.map(el=>{const r=el.getBoundingClientRect();return r.bottom<rc.top+24||r.top>rc.bottom-40?null:[r.left+3,r.top+(el.tagName==='DT'?13:12),+el.dataset.a]})}
    const fade=borne((now-figure.ne-900)/700,0,1)*(1-profondQ),c=F.rgb(ton(gal,gal>=0?G[gal].items[act]:null));
    for(const f of figure.fils){if(!f)continue;const[x2,y2,i]=f,p=figure.part[figure.an[i%figure.an.length]];if(!p)continue;const[x,y]=place(p,figure),vif=figure.hl===i;
      g.strokeStyle=`rgba(${vif?c:PAPIER},${(vif?.75:.1)*fade})`;g.lineWidth=vif?1.2:.6;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+(x2-x)*.5,y,x+(x2-x)*.5,y2,x2,y2);g.stroke()}
  }
  const hlP=etat==='chapitre'&&figure&&figure.part&&figure.hl>=0?figure.part[figure.an[figure.hl%figure.an.length]]:null;
  const am=Math.pow(.8,pas),al=Math.pow(etat==='chaos'?.985:.955,pas);g.fillStyle=`rgb(${PAPIER})`;
  for(const p of P){const t=p.t;
    if(t){const q=posCible(t,now);p.vx=p.vx*am+(q[0]-p.x)*.018*pas;p.vy=p.vy*am+(q[1]-p.y)*.018*pas;p.x+=p.vx*pas;p.y+=p.vy*pas;
      const l=t.o,[x,y]=place(p,l);let a=.82+.18*Math.sin(now*.0026+p.ph),s=t.s*l.z;
      if(t.orb)a*=l.al===undefined?1:l.al;else if(etat==='galaxie')a*=l.al===undefined?1:l.al;else a*=1-profondQ;
      if(p===hlP){s*=2.1;a=1}
      if(a>.01){g.globalAlpha=a;g.drawImage(F.astre(t.t,t.c),x-s/2,y-s/2,s,s)}
    }else{const dx=p.x-souris.x,dy=p.y-souris.y,d2=dx*dx+dy*dy;
      if(d2<16000){const f=(16000-d2)/16000*.35*pas,d=Math.sqrt(d2+1);p.vx+=dx/d*f;p.vy+=dy/d*f}
      p.vx=p.vx*al+(Math.random()-.5)*.05*pas;p.vy=p.vy*al+(Math.random()-.5)*.05*pas;p.x+=p.vx*pas;p.y+=p.vy*pas;
      if(p.x<0)p.x+=W;if(p.x>W)p.x-=W;if(p.y<0)p.y+=H;if(p.y>H)p.y-=H;
      g.globalAlpha=(etat==='chaos'?.6:.15)*(.55+.45*Math.sin(now*.002+p.ph));
      if(etat==='chaos'){g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.fill()}else g.fillRect(p.x,p.y,p.r*1.5,p.r*1.5)}
  }
  g.globalAlpha=1;
}

/* ---------- Gestes ---------- */
function sous(x,y){
  if(etat==='univers'){if(soleil&&Math.hypot(x-soleil.cx,y-soleil.cy)<soleil.r)return's';
    let b=-1,bd=1e9;lieux.forEach((l,i)=>{const d=Math.hypot(x-l.cx,(y-l.cy)*(y>l.cy?.8:1));if(d<l.r*1.15&&d<bd){bd=d;b=i}});return b}
  if(etat==='galaxie')return lieux.findIndex(l=>x>=l.x&&x<=l.x+l.w&&y+defil>=l.y&&y+defil<=l.y+l.h);
  return -1;
}
function marquer(s){
  if(s===survol||passage)return;survol=s;cv.style.cursor=(s===-1)?(etat==='chapitre'?'zoom-out':'default'):'pointer';
  if(etat==='galaxie'&&s>=0&&!reduit)lieux[s].ref=performance.now();
  lieux.forEach((l,i)=>{if(l.el){l.el.classList.toggle('vive',i===s);l.el.classList.toggle('terne',s!==-1&&i!==s)}});
  if(soleil&&soleil.el&&etat==='univers'){soleil.el.classList.toggle('vive',s==='s');soleil.el.classList.toggle('terne',s!==-1&&s!=='s')}
}
cv.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;souris={x:e.clientX,y:e.clientY};marquer(sous(e.clientX,e.clientY))});
cv.addEventListener('pointerleave',()=>{souris={x:-999,y:-999};marquer(-1)});
/* Défilement d'une galaxie plus haute que l'écran : au doigt avec élan, ou à la molette */
let glisse=false;
cv.addEventListener('pointerdown',e=>{glisse=false;if(e.pointerType!=='mouse'&&etat==='galaxie'&&defilMax){doigt={y:e.clientY,y0:e.clientY,t:performance.now()};elan=0}});
addEventListener('pointermove',e=>{if(!doigt)return;const d=doigt.y-e.clientY,t=performance.now();if(Math.abs(e.clientY-doigt.y0)>8)glisse=true;if(glisse){defil=borne(defil+d,0,defilMax);elan=elan*.4+.6*d/Math.max(1,t-doigt.t)*16.7}doigt.y=e.clientY;doigt.t=t});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>{if(doigt&&performance.now()-doigt.t>80)elan=0;doigt=null}));
addEventListener('wheel',e=>{if(etat==='galaxie'&&defilMax&&!som.classList.contains('ouvert')){defil=borne(defil+e.deltaY*(e.deltaMode?24:1),0,defilMax);elan=0;marquer(sous(e.clientX,e.clientY))}},{passive:true});
cv.addEventListener('click',e=>{
  if(glisse){glisse=false;return}
  if(etat==='chaos'){versUnivers();return}
  if(etat==='chapitre'){remonter();return}
  choisir(sous(e.clientX,e.clientY));
});
addEventListener('wheel',e=>{if(etat==='chaos'&&e.deltaY>0)versUnivers()},{passive:true});
let ty0=null;addEventListener('touchstart',e=>ty0=e.touches[0].clientY,{passive:true});
addEventListener('touchmove',e=>{if(etat==='chaos'&&ty0!==null&&ty0-e.touches[0].clientY>40)versUnivers()},{passive:true});
document.getElementById('ordonner').onclick=e=>{e.stopPropagation();versUnivers()};
document.getElementById('retour').onclick=remonter;
document.getElementById('lb').onclick=()=>document.getElementById('lb').classList.remove('ouvert');
const pas=d=>{if(gal<0)return;const n=G[gal].items.length,k=(act+d+n)%n;ouvrir(k,G[gal].items[k])};
document.getElementById('prec').onclick=()=>pas(-1);
document.getElementById('suiv').onclick=()=>pas(1);
addEventListener('keydown',e=>{
  if(e.key==='Escape'){const lb=document.getElementById('lb');if(lb.classList.contains('ouvert')){lb.classList.remove('ouvert');return}remonter()}
  if(etat==='chapitre'&&e.key==='ArrowRight')pas(1);
  if(etat==='chapitre'&&e.key==='ArrowLeft')pas(-1);
  if(etat==='chaos'&&(e.key==='ArrowDown'||e.key===' '||e.key==='Enter')){e.preventDefault();versUnivers()}
});
const som=document.getElementById('sommaire');
som.innerHTML=`<section><h3><button data-s="1">Contact</button></h3><ol><li><button data-s="1">${SOL.court}<i>${SOL.chiffre}</i></button></li></ol></section>`+
  G.map((ga,i)=>`<section><h3><button data-g="${i}">${ga.nom}</button></h3><ol>${ga.items.map((c,k)=>`<li><button data-g="${i}" data-k="${k}">${nb(c.titre)}<i>${nb(c.chiffre)}</i></button></li>`).join('')}</ol></section>`).join('');
som.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;som.classList.remove('ouvert');
  if(b.dataset.s){ouvrirSoleil();return}
  const i=+b.dataset.g,k=b.dataset.k!==undefined;versGalaxie(i,null,k);if(b.dataset.k!==undefined)ouvrir(+b.dataset.k,G[i].items[+b.dataset.k])});
document.getElementById('voirListe').onclick=()=>som.classList.toggle('ouvert');


/* ---------- Mise en route ---------- */
function taille(){
  const w0=W,h0=H;dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;
  if(w0===W&&mob&&Math.abs(h0-H)<130){H=h0;return} // la barre d'adresse du téléphone se replie : ne rien reconstruire
  mob=W<700;cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+'px';g.setTransform(dpr,0,0,dpr,0,0);purger();
  if(!P.length)for(let k=0;k<(mob?420:760);k++)P.push(grain());
  muet=true;
  if(etat==='univers')versUnivers();
  else if(etat==='galaxie')versGalaxie(gal,[W/2,H/2]);
  else if(etat==='chapitre'){const k=act,i=gal;if(i>=0){versGalaxie(i,[W/2,H/2]);ouvrir(k,G[i].items[k])}else{versUnivers();ouvrirSoleil()}}
  // pendant l'ouverture, les galaxies se préparent une par une : le passage à l'univers est immédiat
  if(etat==='chaos'){G.forEach((_,i)=>atelier.push(()=>textureG(i)));verre({id:'soleil',forme:'soleil'},rayonG()*.62)}
  muet=false;
}
taille();
/* Liens profonds : marketing.html#experience ouvre la galaxie, #experience/leboncoin la constellation */
if(location.hash.length>1)aller(location.hash.slice(1));
addEventListener('resize',()=>{clearTimeout(window._r);window._r=setTimeout(taille,200)});
requestAnimationFrame(boucle);
/* Les couvertures du portfolio se chargent quand la page est au repos, pour que la galaxie s'ouvre d'un coup */
addEventListener('load',()=>(window.requestIdleCallback||setTimeout)(()=>G[3].items.forEach(c=>{if(c.image){const i=new Image();i.decoding='async';i.src=c.image}}),{timeout:4000}));
})();
