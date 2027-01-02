// Page marketing « De la nuit à l'aube » : ciel étoilé en désordre, galaxies, puis un chapitre par heure du jour
{
// Textes de la page dans les deux langues ; les contenus viennent de univers(.en).js et expos(.en).js
const TXT={
fr:{loc:'fr-FR',alt:{orbite:'Orbite de la Station spatiale',aurore:'Aurores boréales',strato:'Stratosphère',nuages:'Au-dessus des nuages',survol:"Paris vu d'avion",toits:'Dôme des Invalides'},
 chaos:['Des milliers','de <em>données.</em>','Aucun sens,',"pour l'instant."],ordre:['Je révèle','les <em>tendances</em>','qui éclairent','les décisions.'],
 geste:'Découvrir le parcours',noms:['postes','projets','écoles','domaines','engagements'],
 ciel:'Le ciel',retour:'Retour',remonter:'Remonter au ciel ↑',chapitres:'Chapitres',sommaire:'Sommaire',avant:'Image précédente',apres:'Image suivante',portrait:'Portrait de Yu-Ting Tseng',
 credit:'Photos recadrées et retouchées : NASA (orbite, aurores) ; ',et:' et ',pv:' ; ',deed:'fr',
 fermer:'Fermer',etude:"Lire l'étude en détail",loupe:'Image agrandie',voir:{'engoo-dashboard':'Voir le dashboard','engoo-weekly':'Voir le rapport','bcg-beaute':'Voir la page du dashboard','maison-beaute':"Voir le graphique d'origine",'aiesec-yolo':'Voir tous les visuels'},nav:'Navigation principale',cv:'assets/cv/CV_Yu-Ting_Tseng_Marketing_FR.pdf',cvTitre:'Télécharger le CV (PDF)',autre:['EN','English version','en'],
 desc:'Portfolio Marketing de Yu-Ting Tseng – social media, content, performance et créativité.'},
en:{loc:'en-GB',alt:{orbite:'Orbit of the Space Station',aurore:'Northern lights',strato:'Stratosphere',nuages:'Above the clouds',survol:'Paris from a plane',toits:'Dome of Les Invalides'},
 chaos:['Thousands of','<em>data</em> points.','No meaning,','for now.'],ordre:['I reveal','the <em>trends</em>','that inform','decisions.'],
 geste:'Discover my background',noms:['roles','projects','schools','areas','activities'],
 ciel:'The sky',retour:'Back',remonter:'Back up to the sky ↑',chapitres:'Chapters',sommaire:'Contents',avant:'Previous image',apres:'Next image',portrait:'Portrait of Yu-Ting Tseng',
 credit:'Photos cropped and retouched: NASA (orbit, northern lights); ',et:' and ',pv:'; ',deed:'en',
 fermer:'Close',etude:'Read the full study',loupe:'Enlarged image',voir:{'engoo-dashboard':'View the dashboard','engoo-weekly':'View the report','bcg-beaute':'View the dashboard page','maison-beaute':'View the original chart','aiesec-yolo':'View all visuals'},nav:'Main navigation',cv:'assets/cv/CV_Yu-Ting_Tseng_Marketing_EN.pdf',cvTitre:'Download CV (PDF)',autre:['FR','Version française','fr'],
 desc:"Yu-Ting Tseng's Marketing Portfolio – social media, content, performance and creativity."}};
// Langue : adresse (?lang=en), sinon choix enregistré sur le site, sinon français
const memo=v=>{try{return v?localStorage.setItem('pf-lang',v):localStorage.getItem('pf-lang')}catch(e){}};
let L0=new URLSearchParams(location.search).get('lang');if(TXT[L0])memo(L0);else L0=memo();if(!TXT[L0])L0='fr';
const adresse=h=>(L0=='en'?'?lang=en':location.pathname)+(h?'#'+h:'');
let T,U,G,S,X,EX;
const $=s=>document.querySelector(s),vue=$('#vue'),B=document.body,cv=$('#etoiles'),cx=cv.getContext('2d'),ville=$('#ville');
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>nb(String(s??'')).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
function langue(l){L0=l;T=TXT[l];const en=l=='en';U=en?UNIVERS_EN:UNIVERS;G=U.galaxies;S=U.soleil;X=en?EXPOS_EN:EXPOS;EX=en?EXPO_EXTRA_EN:EXPO_EXTRA;
 // Adresses publiques de chaque chapitre (liens déjà partagés : ne pas les changer)
 ['experience','portfolio','education','skills','extracurricular'].forEach((a,k)=>G[k].ad=a);
 document.documentElement.lang=l;$('meta[name=description]').content=T.desc;$('header nav').setAttribute('aria-label',T.nav);listeMenu();
 const b=$('#langue');b.textContent=T.autre[0];b.title=T.autre[1];b.setAttribute('aria-label',T.autre[1]);b.lang=T.autre[2];$('#loupe').setAttribute('aria-label',T.loupe);$('#loupe button').textContent=T.fermer;[T.avant,T.apres].forEach((t,i)=>document.querySelectorAll('#loupe [data-f]')[i].setAttribute('aria-label',t))}
// Menu : un petit bloc sous le bouton, les grands titres seulement
function listeMenu(){const m=$('#menu');m.innerHTML=[...G.map(g=>[g.ad,g.court]),['contact','Contact']].map(([h,t])=>`<button type="button" data-va="${h}">${esc(t)}</button>`).join('')+`<a href="${T.cv}" download title="${T.cvTitre}">CV (PDF)</a>`}
const ouvert=()=>!$('#menu').hidden;
function menu(o){const m=$('#menu');if(o==ouvert())return;m.hidden=!o;$('#ouvrir').setAttribute('aria-expanded',o);if(o)ici()}
// Chapitre en cours, signalé dans le menu
function ici(){const h=etat.g==null?etat.n:G[etat.g].ad;$('#menu').querySelectorAll('[data-va]').forEach(b=>b.dataset.va==h?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'))}
langue(L0);
// La descente : chaque entrée d'un chapitre est un palier, de l'espace aux toits de Paris
// [altitude en mètres, couleur du haut, couleur du bas, texte clair] ; les noms sont dans TXT
const ALT={
 orbite:[400000,'#05070d','#0d1622',1],
 aurore:[110000,'#070b16','#132826',1],
 strato:[30000,'#080c18','#c9d6de',1],
 nuages:[10000,'#aebccf','#e9ddd6',0],
 survol:[1000,'#efe3d6','#ddd3cb',0],
 toits:[107,'#eee6da','#efe8dd',0]};
const PALIERS={3:['orbite','nuages','toits'],6:Object.keys(ALT)},PF=1,CO=3,DEPART=36000000;
// Nombre d'engagements d'un chapitre (le bénévolat en regroupe plusieurs)
const nbE=g=>g.items.reduce((n,i)=>n+(i.liste?i.liste.length:1),0);
const hauteur=m=>m>=995?Math.round(m/1000).toLocaleString(T.loc)+' km':Math.round(m)+' m';
// Un accent par chapitre, pour les paliers de jour
const ACCENT={experiences:'#8a6728',associations:'#3f6475',formation:'#85561c',competences:'#57527e'};
// Cinq galaxies de cinq familles, même matière et même lumière ; chacune a sa propre silhouette
// [taille, inclinaison, aplatissement du disque, aplatissement du halo]
const P=[[1.02,-.32,.56,.6],[.9,.16,.8,.84],[1,-.12,.82,.8],[1.1,-.16,.15,.4],[.84,0,.25,1]];
const TRIO=[[-.5,.34,.5],[.66,.2,.37],[.02,-.66,.3]];
// Une étoile dans sa galaxie : rayon, angle dans le disque, hauteur au-dessus du disque
const FORMES=[
 // Expériences : spirale à deux grands bras
 ()=>{if(rnd()<.2)return[Math.abs(gauss())*.24,rnd()*6.28,gauss()*.05];if(rnd()<.16)return[Math.sqrt(rnd())*.95,rnd()*6.28,0];const r=.14+Math.pow(rnd(),.8)*.9;return[r+gauss()*.05,(rnd()<.5?0:Math.PI)+r*5.2+gauss()*.62*(1.2-r*.75),0]},
 // Portfolio : anneau autour d'un cœur
 ()=>rnd()<.3?[Math.abs(gauss())*.3,rnd()*6.28,0]:[.88+gauss()*.1,rnd()*6.28,0],
 // Formation : trois petites galaxies liées, une par école
 ()=>{const u=rnd(),k=u<.46?0:u<.77?1:2,t=TRIO[k];let x,y;if(rnd()<.1){const n=TRIO[(k+1)%3],v=rnd();x=t[0]+(n[0]-t[0])*v+gauss()*.03;y=t[1]+(n[1]-t[1])*v+gauss()*.03}
  else{const r=Math.pow(rnd(),1.5)*t[2],a=rnd()*6.28;x=t[0]+Math.cos(a)*r;y=t[1]+Math.sin(a)*r}return[Math.hypot(x,y),Math.atan2(y,x),0]},
 // Compétences : disque vu par la tranche et son bulbe
 ()=>{if(rnd()<.34){const a=rnd()*6.28,q=Math.pow(rnd(),1.3)*.42,z=(rnd()*2-1);return[q*Math.sqrt(1-z*z),a,z*q*.8]}return[.34+Math.pow(rnd(),.9)*.68,rnd()*6.28,gauss()*.012]},
 // Extra-Scolaire : amas globulaire, des étoiles rassemblées
 ()=>{const a=rnd()*6.28,z=rnd()*2-1,q=Math.pow(rnd(),1.75);return[q*Math.sqrt(1-z*z),a,z*q]}];
// Étoiles vives, une par entrée, posées sur la forme
const VIVES=[(i,n)=>{const r=.42+.6*i/(n-1);return[r,(i%2)*Math.PI+r*5.2,0]},(i,n)=>[.88,i/n*6.28+.3,0],i=>[Math.hypot(TRIO[i][0],TRIO[i][1]),Math.atan2(TRIO[i][1],TRIO[i][0]),0],(i,n)=>[.97,i/n*6.28+.5,0],(i,n)=>{const z=[-.62,.1,.58,-.2,.34,-.42,.72][i%7];return[.62*Math.sqrt(1-z*z)+.08,i*2.4,z*.72]}];
// Invitation : les étoiles se penchent vers leur galaxie (un souffle régulier, davantage quand la souris bouge)
let appel=0,vise=0;const souffle=t=>{const s=(t-t0)/1000-1.6;return calme||s<0?0:Math.pow(Math.max(0,Math.sin(s*1.25)),2)*.085};
let W,Ht,petit,etat={n:'chaos'},prec=null,t0=0,survol=-1,raf=0;
const rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(41),gauss=()=>(rnd()+rnd()+rnd()-1.5)/1.5;
const N=innerWidth<861?1500:2900,E=[];
for(let i=0;i<N;i++){const fond=i%7==0,g=fond?-1:(Math.floor(i*.8571)%G.length),n=g<0?0:nbE(G[g]);
 const q=g<0?[0,0,0]:FORMES[g]();
 E.push({x0:rnd(),y0:Math.pow(rnd(),1.1)*.97,g,r:q[0],a:q[1],z:q[2],s:(rnd()<.045?1.7:.5+rnd()*.75),o:.35+rnd()*.65,d:rnd()*.34,ph:rnd()*6.28,it:n?Math.floor(rnd()*n):0,u:rnd(),x:0,y:0,A:0,S:1})}
// Étoiles vives : une par entrée, au bout des bras
G.forEach((g,k)=>Array.from({length:nbE(g)}).forEach((_,i,t)=>{const q=VIVES[k](i,t.length);E.push({x0:rnd(),y0:rnd()*.8,g:k,r:q[0],a:q[1],z:q[2],s:2.5,o:1,d:.1,ph:rnd()*6,it:i,u:0,vive:1,x:0,y:0,A:0,S:2.5})}));
const halo=document.createElement('canvas');halo.width=halo.height=64;{const c=halo.getContext('2d'),q=c.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,250,238,1)');q.addColorStop(.13,'rgba(255,247,230,.75)');q.addColorStop(.35,'rgba(255,238,210,.16)');q.addColorStop(1,'rgba(255,235,200,0)');c.fillStyle=q;c.fillRect(0,0,64,64)}
const or=document.createElement('canvas');or.width=or.height=64;{const c=or.getContext('2d'),q=c.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,241,206,1)');q.addColorStop(.14,'rgba(244,204,122,.85)');q.addColorStop(.38,'rgba(226,184,102,.2)');q.addColorStop(1,'rgba(226,184,102,0)');c.fillStyle=q;c.fillRect(0,0,64,64)}
const lueur=document.createElement('canvas');lueur.width=lueur.height=128;{const c=lueur.getContext('2d'),q=c.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,233,190,.62)');q.addColorStop(.3,'rgba(240,215,180,.2)');q.addColorStop(1,'rgba(220,205,190,0)');c.fillStyle=q;c.fillRect(0,0,128,128)}
// Ordinateur : cinq colonnes égales, centres et noms sur les mêmes lignes ; téléphone : une galaxie par rang
const RANG=128,etroit=()=>W<861,BORD=()=>Math.min(60,Math.max(20,W*.032)),UNITE=()=>etroit()?Math.min(W*.16,62):Math.min(W*.072,Ht*.135);
const pos=k=>{const[t,i,f,h]=P[k],b=BORD();return{x:etroit()?b+W*.19:b+(W-2*b)*(k+.5)/5,y:etroit()?bas0+34+RANG*(k+.5):Ht*(W<Ht?.5:.635),r:t*UNITE(),i,f,h}};
const ang=()=>calme?0:performance.now()/90000;
function spirale(e,p){const a=e.a+ang()*6.28*(e.g%2?-1:1),x=Math.cos(a)*e.r*p.r,y=(Math.sin(a)*e.r*p.f-e.z)*p.r;return[p.x+x*Math.cos(p.i)-y*Math.sin(p.i),p.y+x*Math.sin(p.i)+y*Math.cos(p.i)]}
// Lueur d'une galaxie ; le trio en a une par petite galaxie
function eclaire(g,k,s,d){for(const[q,t]of k==2?TRIO.map(t=>[spirale({g:2,a:Math.atan2(t[1],t[0]),r:Math.hypot(t[0],t[1]),z:0},g),t[2]*1.1]):[[[g.x,g.y],1]]){const c=s*t;cx.save();cx.translate(q[0],q[1]-d);cx.rotate(g.i);cx.scale(1,g.h);cx.drawImage(lueur,-c,-c,2*c,2*c);cx.restore()}}
let bas0=0;// téléphone : bas des repères, sous lesquels se rangent les galaxies
const dy=()=>etat.n=='univers'?vue.scrollTop:0;
let zones=[]; // mots à l'écran : les étoiles s'y effacent
function cible(e,st,t){
 if(fig)return e.f?[e.f[0],e.f[1],e.f[3]]:[e.x0*W,e.y0*Ht,e.o*.2];
 if(st.n=='chaos'||st.n=='contact'){let x=(e.x0*W+t*.0016*(1+e.s)+W)%W,y=e.y0*Ht*.8;const a=st.n=='chaos'&&e.g>=0?appel:0;if(a>.001){const q=spirale(e,P0[e.g]);x+=(q[0]-x)*a;y+=(q[1]-y)*a}return[x,y,e.o*(e.vive?.9:1)*(zones.some(z=>x>z[0]&&x<z[1]&&y>z[2]&&y<z[3])?.25:1)]}
 if(st.n=='univers'){if(e.g<0)return[e.x0*W,e.y0*Ht*.8,e.o*.42];const q=spirale(e,P0[e.g]);return[q[0],q[1]-dy(),e.o*(survol<0||survol==e.g?1:.38)]}
 if(st.g==PF)return[e.x0*W,e.y0*Ht,e.o*.34];
 if(st.n=='chap'){if(e.g<0)return[e.x0*W,e.y0*Ht,e.o*.5];if(e.g==st.g){const q=spirale(e,grande());return[q[0],q[1],e.o]}
  const c=P0[st.g];return[c.x+(e.sx-c.x)*3.4,c.y+(e.sy-c.y)*3.4,0]}
 return[e.x,e.y,0]}
let P0=[];
// Portfolio : les étoiles dessinent le graphique de la scène en cours (constellations.js)
let fig=null,nomFig='',duree=0;
const cadre=(nom,liste)=>{const k=etroit(),b=BORD(),chemin=nom=='chemin',x0=k?b:W*.43,x1=W-b-(k?(chemin?14:8):34),bref=Ht<700,y0=Ht*(k?(chemin?.27:liste?.27:bref?.19:.175):bref?.25:.2),y1=Ht*(k?(chemin?.93:liste?.47:bref?.345:.42):.8);return{k,w:x1-x0,h:y1-y0,N:E.length-60,x:u=>x0+(x1-x0)*u,y:v=>y1-(y1-y0)*v}};
function poser(nom,extra,liste){const cle=nom?nom+W+Ht+!!liste+L0:'';if(cle==nomFig&&!(extra&&fig&&fig.extra!=extra))return;nomFig=cle;for(const e of E){e.sx=e.x;e.sy=e.y;e.sA=e.A;e.sS=e.S;e.f=null}
 fig=nom?figure(nom,cadre(nom,liste),L0,extra):null;if(fig){fig.extra=extra;fig.p.forEach((q,i)=>{if(E[i])E[i].f=q})}t0=performance.now();duree=calme?1:1500;anime()}
// La galaxie choisie, vue de près en tête de chapitre
const grande=()=>{const p=P[etat.g];if(etat.g==PF)return etroit()?{x:W*.62,y:Ht*.2,r:W*.5,i:p[1],f:p[2],h:p[3]}:{x:W*.67,y:Ht*.52,r:Math.min(W*.36,Ht*.62),i:p[1],f:p[2],h:p[3]};const k=etat.g==4?.85:1;return petit?{x:W*.62,y:Ht*.8,r:W*.5*k,i:p[1],f:p[2],h:p[3]}:{x:W*.7,y:Ht*.54,r:Math.min(W*.25,Ht*.46)*k,i:p[1],f:p[2],h:p[3]}};
function taille(){const d=Math.min(devicePixelRatio||1,1.75);W=innerWidth;Ht=innerHeight;petit=W<861||W<Ht;cv.width=W*d;cv.height=Ht*d;cx.setTransform(d,0,0,d,0,0);P0=G.map((_,k)=>pos(k));placer()}
const DUREE=calme?1:2100,traits=p=>{const a=Math.min(1,Math.max(0,p-.72)*2.2);if(a)for(const[x,y,u,v,o]of fig.l){cx.globalAlpha=a*(o?.62:.3);cx.strokeStyle=o?'#e2b866':'#dfe3ee';cx.lineWidth=1;cx.beginPath();cx.moveTo(x,y);cx.lineTo(u,v);cx.stroke()}},lisse=x=>x<0?0:x>1?1:x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
function image(t){raf=0;const p=(t-t0)/(duree||DUREE),fini=p>=1.35,nuit=B.classList.contains('nuit');cx.clearRect(0,0,W,Ht);if(etat.n=='chaos')appel+=((vise||souffle(t))-appel)*.05;
 if(etat.n=='univers'){const e=lisse(p-.25);for(const g of P0){const k=P0.indexOf(g),s=g.r*1.9;cx.globalAlpha=e*(survol<0||survol==k?.85:.4);eclaire(g,k,s,dy())}}
 if(fig)traits(p);
 if(etat.n=='chap'&&etat.g!=PF){const g=grande(),s=g.r*1.7;cx.globalAlpha=lisse(p-.3);eclaire(g,etat.g,s,0)}
 for(const e of E){const c=cible(e,etat,t),q=fini?1:lisse((p-e.d)/.95),x=fini?c[0]:e.sx+(c[0]-e.sx)*q,y=fini?c[1]:e.sy+(c[1]-e.sy)*q;let A=fini?c[2]:c[3]?e.sA*(1-lisse(p*2-1.3)):e.sA+(c[2]-e.sA)*(c[2]?q:lisse(p*2.4));
  e.x=x;e.y=y;e.A=A;if(A<.012)continue;if(!calme)A*=.82+.18*Math.sin(t*.0012+e.ph);
  const T=fig&&e.f?e.f[2]:e.s,k=e.S=fini?T:e.sS+(T-e.sS)*q,s=k*(k>2.2?4.6:k>1.5?4:3);cx.globalAlpha=A;if(nuit)cx.drawImage(fig&&e.f&&e.f[4]?or:halo,x-s,y-s,2*s,2*s);else{cx.fillStyle='#0b0e16';const z=e.s*(e.vive?1.5:1);cx.fillRect(x-z/2,y-z/2,z,z)}}
 cx.globalAlpha=1;if((nuit||!fini)&&!(B.classList.contains('chute')&&fini&&vue.scrollTop>Ht)&&!document.hidden&&!(calme&&fini))raf=requestAnimationFrame(image)}
const anime=()=>{if(!raf)raf=requestAnimationFrame(image)};
document.addEventListener('visibilitychange',anime);
function placer(){const w=ville.offsetWidth,h={chaos:.72,univers:.8,contact:.6,chap:.52,fiche:1.3}[etat.n],hh=etat.n=='chap'?1.3:petit&&etat.n=='univers'?(vue.scrollHeight-vue.scrollTop)/Ht-.13:h;
 const x=w>W+2?Math.max(W-w,Math.min(0,W*.5-w*.735)):0;ville.style.transform=`translate(${x}px,${Math.round(hh*Ht-w*.03)}px)`}

const chiffres=st=>st.length?`<dl class="chiffres${st.length>3?' n4':''}">${st.map(s=>`<div><dt>${esc(s[1])}</dt><dd>${esc(s[0])}</dd></div>`).join('')}</dl>`:'';
// Une entrée complète du chapitre : repères à gauche, détail à droite
function entree(i,k){const st=i.stats||(i.chiffre&&k!=CO?[[i.chiffre,i.legende]]:[]);let d=chiffres(st);
 if(i.puces)d+=`<ul class="puces">${i.puces.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`;
 if(i.groupes)d+=`<dl class="groupes">${i.groupes.map(p=>`<div>${p[0]==i.titre?'':`<dt>${esc(p[0])}</dt>`}<dd>${esc(p[1]).replace(/ · /g,', ')}</dd></div>`).join('')}</dl>`;
 if(i.liste)d+=`<ul class="liste">${i.liste.map(l=>`<li data-id="${l.id}"><h3>${esc(l.court)}</h3><p class="quand">${esc(l.apercu)}, ${esc(l.dates)}</p><p>${esc(l.puces.join(' '))}</p></li>`).join('')}</ul>`;
 const ids=i.oeuvres?i.oeuvres.map(o=>o[2]):i.lien?[i.lien[1]]:[];
 if(ids.length)d+=`<div class="liees">${ids.map(h=>{const id=h.split('#')[1],m=G[PF].items.find(w=>EXPO_DE[w.id]==id);return m?oeuvre(m,0):''}).join('')}</div>`;
 return`<article class="entree${k==CO?' comp':''}" data-id="${i.id}"><header><h2>${esc(i.titre).replace(' / ','\u00a0/ ')}</h2>${i.org?`<p>${esc(i.org)}</p>`:''}${i.dates?`<p class="quand">${esc(i.dates)}<br>${esc(i.lieu)}</p>`:''}</header><div>${d}</div></article>`}
const suivants=k=>{const a=(k+G.length-1)%G.length,z=(k+1)%G.length;return`<nav class="voisins ch" aria-label="${T.chapitres}"><button type="button" data-va="${G[a].ad}">← ${G[a].court}</button><button type="button" data-va="univers">${T.remonter}</button><button type="button" data-va="${G[z].ad}">${G[z].court} →</button></nav>`};
// La phrase de l'ouverture : quatre fragments épars, qui viennent se ranger sur une ligne avec les étoiles
const mots=(m,c)=>`<h1 class="${c}" tabindex="-1">${m.map((x,i)=>`<span class="m${i}">${x}</span>`).join(' ')}</h1>`;
const melange=(a,b)=>'#'+[1,3,5].map(i=>Math.round((parseInt(a.substr(i,2),16)+parseInt(b.substr(i,2),16))/2).toString(16).padStart(2,'0')).join('');
const paliers=k=>PALIERS[G[k].items.length].map(id=>Object.assign([ALT[id][0],T.alt[id],...ALT[id].slice(1)],{id}));
// Présentation : nom, formation, expérience, disponibilité ; chaque ligne mène à son chapitre
const profil=()=>`<div class="profil"><p class="qui v" style="--i:10">Yu-Ting Tseng</p><dl>${U.profil.map(([t,...l],i)=>`<div class="v" style="--i:${12+i*2}"><dt>${esc(t)}</dt>${l.map(x=>`<dd><button type="button" data-va="${x[1]}"><b>${esc(x[0])}</b></button></dd>`).join('')}</div>`).join('')}</dl></div>`;
const galaxies=()=>G.map((g,k)=>{const p=P0[k],u=UNITE(),b=BORD();return`<button type="button" class="gal v" data-k="${k}" data-va="${g.ad}" style="--i:${16+k*2};${etroit()?`left:${b}px;top:${p.y-RANG/2}px;width:${W-2*b}px;height:${RANG}px;padding-left:${W*.44}px`:`left:${p.x-(W-2*b)/10}px;top:${p.y-u*1.15}px;width:${(W-2*b)/5}px;height:${u*2.3+84}px`}"><b>${esc(g.court)}</b><small>${nbE(g)} ${T.noms[k]}</small></button>`}).join('');
// Téléphone : les galaxies se rangent sous la présentation, noms alignés à droite de chacune
function ranger(){if(etat.n!='univers'||!etroit())return;const r=vue.querySelector('.profil');bas0=r.offsetTop+r.offsetHeight;P0=G.map((_,k)=>pos(k));const c=vue.querySelector('.gals');c.innerHTML=galaxies();c.style.height=5*RANG+Ht*.2+'px'}
const V={
 chaos:()=>`<section class="ecran">${mots(T.chaos,'epars')}<button class="geste" type="button" data-va="univers">${T.geste}</button></section>`,
 univers:()=>`<section class="ecran ciel0">${mots(T.ordre,'range')}${profil()}<div class="gals">${galaxies()}</div></section>`,
 chap:k=>{const g=G[k];
  const t=`<div class="titre"><h1 class="v" tabindex="-1">${esc(g.nom)}</h1><p class="sous v" style="--i:1">${k==PF?'':esc(g.desc)}</p></div>`;
  if(k==PF)return`<section class="ecran pf">${t}${mur(g)}</section>`;
  const L=paliers(k),n=L.length;
  return`<section class="palier ciel"><div class="ouvre">${t}<nav class="echelle" aria-label="${T.sommaire}">${g.items.map((i,j)=>`<button type="button" class="v" data-va="${g.ad}/${i.id}" style="--i:${4+j}"><span>${hauteur(L[j][0])}</span><b>${esc(i.court)}</b></button>`).join('')}</nav></div></section>`
   +g.items.map((i,j)=>{const[a,nom,haut,bas,clair]=L[j],av=j?melange(L[j-1][3],haut):'#0b0e16',ap=j<n-1?melange(bas,L[j+1][2]):bas;
    return`<section class="palier${clair?' clair':''} p-${L[j].id}" style="--haut:${haut};--bas:${bas};background:linear-gradient(${av},${haut} 26vh,${bas} calc(100% - 26vh),${ap})"><div class="paysage" aria-hidden="true"><img src="univers/descente/${L[j].id}.webp" alt="" ${j?'loading="lazy"':''}></div><div class="texte"><p class="alt"><b>${hauteur(a)}</b> ${esc(nom)}</p>${entree(i,k)}</div></section>`}).join('')
   +`<div class="sol" style="background:${L[n-1][3]}">${suivants(k)}</div><div class="altimetre" aria-hidden="true"><b></b></div>`},
 contact:()=>`<section class="ecran joindre"><div><h1 class="v" tabindex="-1">${esc(S.titre)}</h1><p class="sous v" style="--i:1">${esc(S.texte)}</p></div><img class="moi v" style="--i:2" src="univers/portrait.webp" alt="${T.portrait}" width="168" height="210"><dl class="contact v" style="--i:3">${S.contact.map(c=>`<div><dt>${esc(c[0])}</dt><dd>${c[2]?`<a href="${c[2]}"${c[0]=='CV'?' download':' target="_blank" rel="noopener"'}>${esc(c[1])}</a>`:esc(c[1])}</dd></div>`).join('')}</dl><p class="credit">${T.credit}<a href="https://commons.wikimedia.org/wiki/File:Meteotek08_-_curvatura.jpg" target="_blank" rel="noopener">meteotek08</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.${T.deed}" target="_blank" rel="noopener">CC BY-SA 2.0</a>${T.pv}<a href="https://commons.wikimedia.org/wiki/File:2021-10-05_19_18_31_Stratocumulus_clouds_over_the_Pacific_Ocean_viewed_from_an_airplane_headed_to_Hawaii_from_California.jpg" target="_blank" rel="noopener">Famartin</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.${T.deed}" target="_blank" rel="noopener">CC BY-SA 4.0</a>${T.pv}<a href="https://commons.wikimedia.org/wiki/File:Aerial_photograph_of_Paris_01.jpg" target="_blank" rel="noopener">Joe Mabel</a>, <a href="https://creativecommons.org/licenses/by/3.0/deed.${T.deed}" target="_blank" rel="noopener">CC BY 3.0</a>${T.pv}<a href="https://commons.wikimedia.org/wiki/File:Aerial_photograph_of_Paris_(14619557430).jpg" target="_blank" rel="noopener">Anyul Rivas</a>${T.et}<a href="https://www.flickr.com/photos/81894496@N06/9898896496" target="_blank" rel="noopener">Boris Dzhingarov</a>, <a href="https://creativecommons.org/licenses/by/2.0/deed.${T.deed}" target="_blank" rel="noopener">CC BY 2.0</a></p></section>`,
 // Un projet : une scène par écran, le texte à gauche, le graphique dessiné par les étoiles à droite ; puis sources et étude repliée
 fiche:(k,j)=>{const g=G[k],i=g.items[j],x=X.find(e=>e.id==EXPO_DE[i.id]),q=x&&COURTS[L0][x.id]||{},st=(x?x.stats:[]).filter(s=>/\d/.test(s[0])),L=scenes(j),
   lien=s=>s.img?`<button type="button" class="lien" data-img="${s.img}">${T.voir[x.id]}</button>`:'';
  let c=L.map((s,n)=>`<section class="scene${s.o?' oeuvres':''}${s.f=='chemin'?' route':''}"><div class="dit">${n?`<h2>${esc(s.t[0])}</h2>${s.t[1]?`<p>${esc(s.t[1])}</p>`:''}`:`<h1 tabindex="-1">${esc(i.titre).replace(' · ',' <br>')}</h1><p class="sur">${esc(i.sur.replace(/^\d+ · /,''))}</p>${q.p?`<p class="sous">${esc(q.p)}</p>`:''}${chiffres(st)}`}${lien(s)}</div><div class="legende">${s.o?oeuvres(s.o,i.titre):''}</div></section>`).join('');
  if(L.length>1)c+=`<nav class="fil" aria-label="${T.sommaire}">${L.map((s,n)=>`<button type="button" data-sc="${n}" aria-label="${esc(n?s.t[0]:i.court)}"></button>`).join('')}</nav>`;
  let f='';if(x){const P=[...x.blocs,...(EX[x.id]||[])].flatMap(b=>b.parts).filter(p=>p.t&&p.p.length);
   if(x.note||x.source||P.length)f=`<div>${[x.note,x.source].filter(Boolean).map(n=>`<p class="source">${esc(n.replace(/^⚠\s*| (Références complètes en fin d'étude|Full references at the end of the study)\./g,''))}</p>`).join('')}${P.length?`<details><summary><span>${T.etude}</span></summary>${P.map(p=>`<h3>${esc(p.t)}</h3>${p.p.map(l=>`<p>${esc(l)}</p>`).join('')}`).join('')}<p class="source">${esc(x.tags.join(', '))}</p></details>`:''}</div>`}
  const n=g.items.length,a=g.items[(j+n-1)%n],z=g.items[(j+1)%n];
  return`<article class="projet">${c}<div class="fin">${f}<nav class="voisins ch" aria-label="${esc(g.nom)}"><button type="button" data-va="${g.ad}/${a.id}">← ${esc(a.court)}</button><button type="button" data-va="${g.ad}/${z.id}">${esc(z.court)} →</button></nav></div></article>`}
};
// Scènes d'un projet : f = figure dessinée par les étoiles, o = œuvres montrées telles quelles, img = document d'origine, t = [titre, phrase]
const FIG={'engoo-dashboard':['courbe'],'engoo-weekly':['semaine'],'aiesec-yolo':['camp','@'],'sora-education':['ile'],'guzheng-facebook':['amas','@','@'],'bcg-beaute':['matrice','prix','segments','attention','themes'],'maison-beaute':['clients','tri','quartiles','canaux','campagnes']};
let vu=0;
function scenes(j){const i=G[PF].items[j],x=X.find(e=>e.id==EXPO_DE[i.id]);if(!x)return[{f:null,o:[i.image],t:[]}];
 const q=COURTS[L0][x.id],F=FIG[x.id],I=[...x.blocs,...(EX[x.id]||[])].map(b=>b.imgs).filter(l=>l.length),L=F.map((f,n)=>{const im=I[F.length>1?n-1:0],o=f=='@';return{f:o?null:f,o:o?(im.length>3?[im[0],im[1],im[8]||im[2]]:im):null,img:im&&(!o||im.length>3)&&(n||F.length==1)?im.join('|'):'',t:n?q.s[n-1]:[]}});
 if(q.f)L.push({f:'chemin',e:q.f.slice(1),t:[q.f[0]]});return L}
const oeuvres=(L,t)=>`<div class="lum n${L.length}">${L.map(s=>`<button type="button" data-img="${s}"><img class="aura" src="${s}" alt="" aria-hidden="true"><img src="${s}" alt="${esc(t)}"></button>`).join('')}</div>`;
// Repères posés sur les étoiles
const reperes=f=>f?f.t.filter(t=>!(t.m&&etroit())).map(t=>{const w=t.w||0,x=Math.round(t.x),y=Math.round(t.y),a=t.a;return`<p class="rep ${a}${t.g?' g':''}${t.f?' ph':''}" style="left:${x}px;top:${y}px;--dy:${t.b?'0':t.u?'-100%':'-50%'};${w?`width:${Math.min(w,a=='l'?W-x-BORD():w)}px;white-space:normal`:''}">${t.t?`<b>${esc(t.t)}</b>`:''}${t.s?`<span>${esc(t.s)}</span>`:''}</p>`}).join('')+(f.n?`<p class="lecture">${esc(f.n)}</p>`:''):'';
// Scène à l'écran : le texte change, les étoiles se rangent en un nouveau graphique
function scene(net){if(etat.g!=PF)return;
 if(etat.n=='chap'){const s=scenes(vu)[0];poser(s.f,s.e,1);const d=vue.querySelector('.mur~.legende');if(!d)return;vue.querySelectorAll('.mur li').forEach((l,i)=>l.classList.toggle('on',i==vu));d.classList.remove('on');d.innerHTML=reperes(fig);requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('on')));return}
 const L=scenes(etat.i),P=vue.querySelectorAll('.scene');if(P.length!=L.length)return;const n=Math.round(vue.scrollTop/Ht),s=L[n];
 if(net)P.forEach(p=>{p.classList.remove('on');p.fait=0});else if(scene.n==n)return;scene.n=n;
 P.forEach((p,i)=>p.classList.toggle('on',i==n));vue.querySelectorAll('.fil button').forEach((b,i)=>i==n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));vue.querySelector('.fil')?.classList.toggle('non',!s);
 poser(s&&s.f,s&&s.e);if(s&&!s.o&&!P[n].fait){P[n].fait=1;P[n].lastChild.innerHTML=reperes(fig)}}
// Le portfolio : la liste des œuvres ; celle que l'on désigne se dessine dans le ciel
const mur=g=>`<ul class="mur">${g.items.map((i,j)=>`<li><button type="button" data-va="portfolio/${i.id}"><b class="v" style="--i:${4+j}">${esc(i.court)}</b><span class="vue">${EXPO_DE[i.id]?'':`<img src="${i.image}" alt="">`}<small>${esc(i.cat)}</small><small>${esc(i.outils.join(', '))}</small></span></button></li>`).join('')}</ul><div class="legende" aria-hidden="true"></div>`;
const montrer=e=>{const l=e.target.closest('.mur li');if(l){tour=0;const i=[...l.parentNode.children].indexOf(l);if(i!=vu){vu=i;scene()}}};
// Sans survol (téléphone), les œuvres se dessinent l'une après l'autre
let tour=1;if(matchMedia('(hover:none)').matches&&!calme)setInterval(()=>{if(etat.n=='chap'&&etat.g==PF&&tour&&!document.hidden&&!ouvert()){vu=(vu+1)%G[PF].items.length;scene()}},4200);
const oeuvre=(i,j)=>`<button type="button" class="oe v${i.id=='p-penwards'?'':' clair'}" data-va="portfolio/${i.id}" style="--i:${4+j}"><span><img src="${i.image}" alt=""></span><b>${esc(i.court)}</b><small>${esc(i.outils.join(', '))}</small></button>`;
function lire(h){h=decodeURIComponent(h.replace(/^#/,''));if(!h)return{n:'chaos'};if(h=='univers'||h=='contact')return{n:h};if(h.startsWith('volunteer'))h='extracurricular/benevolat';const[a,b]=h.split('/'),g=G.findIndex(x=>x.ad==a||x.id==a);if(g<0)return{n:'chaos'};if(!b)return{n:'chap',g};const i=G[g].items.findIndex(x=>x.id==b);return i<0?{n:'chap',g}:g==PF?{n:'fiche',g,i}:{n:'chap',g,i}}
function titre(){const st=etat;$('#ou').textContent=st.n=='fiche'?G[st.g].court:st.n=='univers'?T.retour:T.ciel;
 document.title=(st.n=='fiche'?G[st.g].items[st.i].court:st.n=='chap'?G[st.g].nom:st.n=='contact'?'Contact':'Marketing')+' · Yu-Ting Tseng';}
const zone=()=>{zones=etat.g!=null&&etat.g==PF?[]:[...vue.querySelectorAll(etat.n=='contact'?'h1,.sous,.contact,.moi':'h1 span')].map(e=>{const r=e.getBoundingClientRect();return[r.left-26,r.right+26,r.top-10,r.bottom+10]})};
function aller(st,premier){
 const chute=st.n=='chap'&&st.g!=PF;menu(false);for(const e of E){e.sx=e.x;e.sy=e.y;e.sA=e.A;e.sS=e.S}
 const pf=st.g==PF;if(pf&&st.n=='fiche')vu=st.i;etat=st;if(!pf){fig=null;nomFig=''}duree=0;survol=-1;vise=0;if(st.n=='chaos')appel=0;t0=performance.now()+(premier||calme?0:380);anime();vue.classList.add('part');B.classList.add('nuit');B.classList.remove('lu');B.classList.toggle('chute',chute);
 if(chute)B.style.setProperty('--accent-jour',ACCENT[G[st.g].id]);B.style.removeProperty('--fond');
 if(pf){const s=scenes(st.n=='fiche'?st.i:vu)[0];poser(s.f,s.e,st.n=='chap')}$('#retour').classList.toggle('non',st.n=='chaos');B.classList.toggle('ici',st.n=='univers');titre();
 ville.style.transition='';placer();const moi=etat;
 const av=st.n=='univers'&&!calme?[...vue.querySelectorAll('.epars span')].map(e=>e.getBoundingClientRect()):[];
 setTimeout(()=>{if(etat!=moi)return;vue.innerHTML=V[st.n](st.g,st.i);vue.scrollTop=0;ranger();placer();scene(1);
  zone();
  if(av.length)vue.querySelectorAll('.range span').forEach((e,i)=>{const r=e.getBoundingClientRect(),a=av[petit?i:[0,2,1,3][i]];e.animate([{translate:`${a.left-r.left}px ${a.top-r.top}px`,opacity:0},{opacity:1,offset:.28},{translate:'0 0',opacity:1}],{duration:2300,delay:i*90,easing:'cubic-bezier(.5,.02,.12,1)',fill:'backwards'})});

  if(st.n=='chap'&&st.i!=null){versEntree(st.i,1);const y=vue.scrollTop;document.fonts.ready.then(()=>setTimeout(()=>{if(etat==moi&&Math.abs(vue.scrollTop-y)<3)versEntree(st.i,1)},250))}
  descend();vue.classList.remove('part');anime();if(!premier)vue.querySelector('h1').focus({preventScroll:true})},premier||calme?0:380)}
// Étoile du sommaire : on descend jusqu'à l'entrée, sans changer de page
const versEntree=(i,net)=>{const e=vue.querySelectorAll('.palier')[i+1];if(e)vue.scrollTo({top:e.offsetTop+e.querySelector('.texte').offsetTop-Ht*.15,behavior:net||calme?'instant':'smooth'})};
const va=h=>{const n=lire(h);if(n.n=='univers'&&etat.n=='univers'){vue.scrollTo({top:0,behavior:calme?'instant':'smooth'});return}if(n.n=='chap'&&etat.n=='chap'&&n.g==etat.g&&n.i!=null){try{history.replaceState(null,'',adresse(h))}catch(e){}etat.i=n.i;versEntree(n.i);return}if('#'+h==location.hash)return;try{history.pushState(null,'',adresse(h))}catch(e){location.hash=h}aller(lire(h))};
// Changer de langue sur place : même chapitre, même palier, même hauteur de lecture
function basculer(){const P=[...vue.querySelectorAll('.palier')],y=vue.scrollTop;let i=0;P.forEach((e,j)=>{if(e.offsetTop<=y+1)i=j});const q=P.length?(y-P[i].offsetTop)/P[i].offsetHeight:y/Math.max(1,vue.scrollHeight-Ht);
 langue(L0=='fr'?'en':'fr');memo(L0);try{history.replaceState(null,'',adresse(location.hash.slice(1)))}catch(e){}
 const st=etat;vue.innerHTML=V[st.n](st.g,st.i);vue.querySelectorAll('.v,.epars span').forEach(e=>e.style.animationDelay='0s');ranger();placer();scene(1);zone();titre();
 const N=vue.querySelectorAll('.palier')[i];vue.scrollTop=N?N.offsetTop+q*N.offsetHeight:q*Math.max(0,vue.scrollHeight-Ht);scene(1);descend();anime()}
const monter=()=>va(etat.n=='fiche'?G[etat.g].ad:etat.n=='univers'?'':'univers');
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(ouvert())menu(false);else if(!e.target.closest('a,header'))ordre();return}if(b.id=='ouvrir'){menu(!ouvert());return}menu(false);if(b.dataset.va!=null)va(b.dataset.va);else if(b.id=='retour')monter();else if(b.id=='nom')va('univers');else if(b.id=='langue')basculer();
 else if(b.dataset.sc)vue.scrollTo({top:b.dataset.sc*Ht,behavior:calme?'instant':'smooth'});
 else if(b.dataset.img){const l=$('#loupe');l.serie=b.dataset.img.split('|');l.i=0;l.hidden=false;l.b=b;feuille(0);l.querySelector('button').focus()}});
// Agrandissement : une image, ou une série que l'on parcourt avec les flèches
const feuille=d=>{const l=$('#loupe'),n=l.serie.length;l.i=(l.i+d+n)%n;l.querySelector('img').src=l.serie[l.i];l.querySelectorAll('[data-f]').forEach(b=>b.hidden=n<2)};
const ferme=()=>{const l=$('#loupe');if(l.hidden)return false;l.hidden=true;l.b?.focus();return true};$('#loupe').addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f){e.stopPropagation();feuille(+f.dataset.f)}else ferme()});
addEventListener('keydown',e=>{if(e.key=='Escape'&&!ferme()){if(ouvert()){menu(false);$('#ouvrir').focus()}else if(etat.n!='chaos')monter()}if(!$('#loupe').hidden){if(e.key=='Tab')e.preventDefault();else if(e.key=='ArrowRight')feuille(1);else if(e.key=='ArrowLeft')feuille(-1)}});
addEventListener('keydown',e=>{if(['ArrowDown','PageDown',' ','Enter'].includes(e.key)&&etat.n=='chaos'&&!e.target.closest('button,a')){e.preventDefault();ordre()}});
addEventListener('popstate',()=>{try{history.replaceState(null,'',adresse(location.hash.slice(1)))}catch(e){}aller(lire(location.hash))});
let garde=0;const ordre=()=>{if(etat.n=='chaos'){garde=performance.now()+1900;va('univers')}};addEventListener('wheel',e=>{if(e.deltaY>3)ordre();if(etat.n=='univers'&&performance.now()<garde)e.preventDefault()},{passive:false});
let ty=0;addEventListener('touchstart',e=>ty=e.touches[0].clientY,{passive:true});addEventListener('touchmove',e=>{if(ty-e.touches[0].clientY>40)ordre()},{passive:true});
vue.addEventListener('mouseover',e=>{montrer(e);const g=e.target.closest('.gal');survol=g?+g.dataset.k:-1});let tv;addEventListener('mousemove',()=>{if(etat.n!='chaos'||calme)return;vise=.16;clearTimeout(tv);tv=setTimeout(()=>vise=0,450)},{passive:true});vue.addEventListener('focusin',e=>{montrer(e);const g=e.target.closest('.gal');if(g)survol=+g.dataset.k});
// Pendant la descente : l'altitude se compte en direct, l'en-tête suit la lumière du palier
function descend(){if(etat.n=='fiche')scene();B.classList.toggle('lu',(etat.g!=null||etat.n=='univers')&&vue.scrollTop>30);if(etat.n=='univers'){ville.style.transition='none';placer();return}if(!B.classList.contains('chute'))return;
 const P=[...vue.querySelectorAll('.palier')];const L=paliers(etat.g);if(P.length!=L.length+1)return;const y=vue.scrollTop,o=P.slice(1).map(e=>e.offsetTop+Ht*.01),ys=[0,...o],as=[DEPART,...L.map(l=>l[0])];
 let i=0;while(i<ys.length-1&&y>=ys[i+1])i++;const a=i==ys.length-1?as[i]:Math.exp(Math.log(as[i])+(Math.log(as[i+1])-Math.log(as[i]))*Math.min(1,(y-ys[i])/(ys[i+1]-ys[i])));
 vue.querySelector('.altimetre b').textContent=hauteur(a);vue.querySelector('.altimetre').classList.toggle('bas',y>Ht*.5);
 let h=0;P.forEach((e,j)=>{if(e.offsetTop-y<60)h=j});const sombre=!h||L[h-1][4],m=vue.querySelector('.sol').offsetTop;let c=0;P.forEach((e,j)=>{if(e.offsetTop-y<Ht*.72)c=j});
 B.classList.toggle('nuit',!!sombre);vue.querySelector('.altimetre').classList.toggle('jour',!!c&&(!L[c-1][4]||L[c-1].id=='strato'&&P[c].offsetTop-y<Ht*.2));B.style.setProperty('--fond',h?L[h-1][2]:'#0b0e16');if(y<Ht)anime()}
vue.addEventListener('scroll',descend,{passive:true});
let rt;addEventListener('resize',()=>{taille();clearTimeout(rt);rt=setTimeout(()=>{if(etat.n=='univers'){vue.innerHTML=V.univers();ranger()}if(etat.g==PF)scene(1);placer();anime()},120)});
taille();for(const e of E){const c=cible(e,{n:'chaos'},0);e.x=c[0];e.y=c[1];e.A=0}aller(lire(location.hash),true);
}
