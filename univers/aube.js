// Page marketing « De la nuit à l'aube » : ciel étoilé en désordre, galaxies, puis un chapitre par heure du jour
{
// Textes de la page dans les deux langues ; les contenus viennent de univers(.en).js et expos(.en).js
const TXT={
fr:{loc:'fr-FR',alt:{orbite:'Orbite de la Station spatiale',aurore:'Aurores boréales',strato:'Stratosphère',nuages:'Au-dessus des nuages',survol:"Paris vu d'avion",toits:'Dôme des Invalides'},
 chaos:['Des milliers','de <em>données.</em>','Aucun sens,',"pour l'instant."],ordre:['Je révèle','les <em>tendances</em>','qui éclairent','les décisions.'],
 geste:'Découvrir le parcours',noms:['postes','projets','écoles','domaines','engagements'],familles:['Analyse & Stratégie','Création & Activation'],
 ciel:'Le ciel',retour:'Retour',profil:'Profil',remonter:'Remonter au ciel ↑',chapitres:'Chapitres',sommaire:'Sommaire',images:'Images du projet',avant:'Précédente',apres:'Suivante',portrait:'Portrait de Yu-Ting Tseng',
 credit:'Photos recadrées et retouchées : NASA (orbite, aurores) ; ',et:' et ',pv:' ; ',deed:'fr',
 fermer:'Fermer',loupe:'Image agrandie',nav:'Navigation principale',cv:'assets/cv/CV_Yu-Ting_Tseng_Marketing_FR.pdf',cvTitre:'Télécharger le CV (PDF)',autre:['EN','English version','en'],
 desc:'Portfolio Marketing de Yu-Ting Tseng – social media, content, performance et créativité.'},
en:{loc:'en-GB',alt:{orbite:'Orbit of the Space Station',aurore:'Northern lights',strato:'Stratosphere',nuages:'Above the clouds',survol:'Paris from a plane',toits:'Dome of Les Invalides'},
 chaos:['Thousands of','<em>data</em> points.','No meaning,','for now.'],ordre:['I reveal','the <em>trends</em>','that inform','decisions.'],
 geste:'Discover my background',noms:['roles','projects','schools','areas','activities'],familles:['Analytics & Strategy','Creative & Activation'],
 ciel:'The sky',retour:'Back',profil:'Profile',remonter:'Back up to the sky ↑',chapitres:'Chapters',sommaire:'Contents',images:'Project images',avant:'Previous',apres:'Next',portrait:'Portrait of Yu-Ting Tseng',
 credit:'Photos cropped and retouched: NASA (orbit, northern lights); ',et:' and ',pv:'; ',deed:'en',
 fermer:'Close',loupe:'Enlarged image',nav:'Main navigation',cv:'assets/cv/CV_Yu-Ting_Tseng_Marketing_EN.pdf',cvTitre:'Download CV (PDF)',autre:['FR','Version française','fr'],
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
 document.documentElement.lang=l;$('meta[name=description]').content=T.desc;$('header nav').setAttribute('aria-label',T.nav);const c=$('#cv');c.href=T.cv;$('#profil').textContent=T.profil;c.title=T.cvTitre;
 const b=$('#langue');b.textContent=T.autre[0];b.title=T.autre[1];b.setAttribute('aria-label',T.autre[1]);b.lang=T.autre[2];$('#loupe').setAttribute('aria-label',T.loupe);$('#loupe button').textContent=T.fermer}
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
// Une heure du jour par chapitre : même ciel, même ville, autre lumière [haut, horizon, accent]
const H={nuit:['#0b0e16','#2f2d38'],
 experiences:['#e4e2db','#f8efda','#8a6728','#f8f2e6'],associations:['#d6e0e6','#f5eee1','#3f6475','#f3f3ee'],
 portfolio:['#e9edef','#faf8f2','#35546a','#faf8f2'],formation:['#ead7b6','#faeac9','#85561c','#faf3e4'],competences:['#c9c9da','#f0dfda','#57527e','#f4eff0']};
const ciels={};for(const k in H){const d=document.createElement('div');d.style.background=`linear-gradient(${H[k][0]},${H[k][1]} 66%)`;$('#ciels').append(d);ciels[k]=d}
// Galaxies : autant de bras que d'entrées [x, y, taille, inclinaison, aplatissement] ; ordinateur, puis téléphone
const P=[[[.15,.62,.94,-.3,.5],[.27,.17,1,-.3,.55]],[[.35,.515,1.08,.35,.52],[.72,.35,1.05,.35,.55]],[[.525,.69,.68,-.55,.5],[.26,.52,.8,-.55,.5]],[[.695,.535,.86,.12,.55],[.72,.69,.95,.12,.55]],[[.87,.655,.8,.25,.5],[.28,.86,.9,.25,.5]]];
// Invitation : les étoiles se penchent vers leur galaxie (un souffle régulier, davantage quand la souris bouge)
let appel=0,vise=0;const souffle=t=>{const s=(t-t0)/1000-1.6;return calme||s<0?0:Math.pow(Math.max(0,Math.sin(s*1.25)),2)*.085};
let W,Ht,petit,etat={n:'chaos'},prec=null,t0=0,survol=-1,raf=0;
const rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(41),gauss=()=>(rnd()+rnd()+rnd()-1.5)/1.5;
const N=innerWidth<861?1500:2900,E=[];
for(let i=0;i<N;i++){const fond=i%7==0,g=fond?-1:(Math.floor(i*.8571)%G.length),n=g<0?0:nbE(G[g]);
 const r=Math.pow(rnd(),.72),b=Math.floor(rnd()*Math.max(2,n)),coeur=rnd()<.2;
 E.push({x0:rnd(),y0:Math.pow(rnd(),1.1)*.97,g,r:coeur?Math.abs(gauss())*.2:.1+r*.92,a:b/Math.max(2,n)*6.2832+(coeur?rnd()*6.28:r*3.5+gauss()*.44*(1-r*.45)),s:(rnd()<.045?1.7:.5+rnd()*.75),o:.35+rnd()*.65,d:rnd()*.34,ph:rnd()*6.28,it:n?Math.floor(rnd()*n):0,u:rnd(),x:0,y:0,A:0})}
// Étoiles vives : une par entrée, au bout des bras
G.forEach((g,k)=>Array.from({length:nbE(g)}).forEach((_,i)=>E.push({x0:rnd(),y0:rnd()*.8,g:k,r:1.04,a:i/Math.max(2,nbE(g))*6.2832+3.6,s:2.5,o:1,d:.1,ph:rnd()*6,it:i,u:0,vive:1,x:0,y:0,A:0})));
const halo=document.createElement('canvas');halo.width=halo.height=64;{const c=halo.getContext('2d'),q=c.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,250,238,1)');q.addColorStop(.13,'rgba(255,247,230,.75)');q.addColorStop(.35,'rgba(255,238,210,.16)');q.addColorStop(1,'rgba(255,235,200,0)');c.fillStyle=q;c.fillRect(0,0,64,64)}
const lueur=document.createElement('canvas');lueur.width=lueur.height=128;{const c=lueur.getContext('2d'),q=c.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,233,190,.62)');q.addColorStop(.3,'rgba(240,215,180,.2)');q.addColorStop(1,'rgba(220,205,190,0)');c.fillStyle=q;c.fillRect(0,0,128,128)}
const pos=k=>{const p=P[k][petit?1:0],u=petit?Math.min(W*.19,90):Math.min(W*.085,Ht*.14);return{x:p[0]*W,y:petit?bas0+p[1]*Math.min(W*1.75,760):p[1]*Ht,r:p[2]*u,i:p[3],f:p[4]}};
const ang=()=>calme?0:performance.now()/90000;
function spirale(e,p){const a=e.a+ang()*6.28*(e.g%2?-1:1),x=Math.cos(a)*e.r*p.r,y=Math.sin(a)*e.r*p.r*p.f;return[p.x+x*Math.cos(p.i)-y*Math.sin(p.i),p.y+x*Math.sin(p.i)+y*Math.cos(p.i)]}
let bas0=0;// téléphone : bas des repères, sous lesquels se rangent les galaxies
const dy=()=>etat.n=='univers'?vue.scrollTop:0;
let zones=[]; // mots à l'écran : les étoiles s'y effacent
function cible(e,st,t){
 if(st.n=='chaos'||st.n=='contact'){let x=(e.x0*W+t*.0016*(1+e.s)+W)%W,y=e.y0*Ht*.8;const a=st.n=='chaos'&&e.g>=0?appel:0;if(a>.001){const q=spirale(e,P0[e.g]);x+=(q[0]-x)*a;y+=(q[1]-y)*a}return[x,y,e.o*(e.vive?.9:1)*(zones.some(z=>x>z[0]&&x<z[1]&&y>z[2]&&y<z[3])?.25:1)]}
 if(st.n=='univers'){if(e.g<0)return[e.x0*W,e.y0*Ht*.8,e.o*.42];const q=spirale(e,P0[e.g]);return[q[0],q[1]-dy(),e.o*(survol<0||survol==e.g?1:.38)]}
 if(st.n=='chap'&&st.g!=PF){if(e.g<0)return[e.x0*W,e.y0*Ht,e.o*.5];if(e.g==st.g){const q=spirale(e,grande());return[q[0],q[1],e.o]}
  const c=P0[st.g];return[c.x+(e.sx-c.x)*3.4,c.y+(e.sy-c.y)*3.4,0]}
 return[e.x,e.y,0]}
let P0=[];
// La galaxie choisie, vue de près en tête de chapitre
const grande=()=>petit?{x:W*.62,y:Ht*.8,r:W*.5,i:-.35,f:.5}:{x:W*.7,y:Ht*.54,r:Math.min(W*.25,Ht*.46),i:-.35,f:.52};
function taille(){const d=Math.min(devicePixelRatio||1,1.75);W=innerWidth;Ht=innerHeight;petit=W<861||W<Ht;cv.width=W*d;cv.height=Ht*d;cx.setTransform(d,0,0,d,0,0);P0=G.map((_,k)=>pos(k));placer()}
const DUREE=calme?1:2100,lisse=x=>x<0?0:x>1?1:x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
function image(t){raf=0;const p=(t-t0)/DUREE,fini=p>=1.35,nuit=B.classList.contains('nuit');cx.clearRect(0,0,W,Ht);if(etat.n=='chaos')appel+=((vise||souffle(t))-appel)*.05;
 if(etat.n=='univers'){const e=lisse(p-.25);for(const g of P0){const k=P0.indexOf(g),s=g.r*1.9;cx.globalAlpha=e*(survol<0||survol==k?.85:.4);cx.save();cx.translate(g.x,g.y-dy());cx.rotate(g.i);cx.scale(1,g.f);cx.drawImage(lueur,-s,-s,2*s,2*s);cx.restore()}}
 if(etat.n=='chap'&&etat.g!=PF){const g=grande(),s=g.r*1.7;cx.globalAlpha=lisse(p-.3);cx.save();cx.translate(g.x,g.y);cx.rotate(g.i);cx.scale(1,g.f);cx.drawImage(lueur,-s,-s,2*s,2*s);cx.restore()}
 for(const e of E){const c=cible(e,etat,t),q=fini?1:lisse((p-e.d)/.95),x=fini?c[0]:e.sx+(c[0]-e.sx)*q,y=fini?c[1]:e.sy+(c[1]-e.sy)*q;let A=fini?c[2]:c[3]?e.sA*(1-lisse(p*2-1.3)):e.sA+(c[2]-e.sA)*(c[2]?q:lisse(p*2.4));
  e.x=x;e.y=y;e.A=A;if(A<.012)continue;if(!calme)A*=.82+.18*Math.sin(t*.0012+e.ph);
  const s=e.s*(e.vive?4.6:e.s>1.5?4:3);cx.globalAlpha=A;if(nuit)cx.drawImage(halo,x-s,y-s,2*s,2*s);else{cx.fillStyle=H[G[etat.g].id][2];const z=e.s*(e.vive?1.5:1);cx.fillRect(x-z/2,y-z/2,z,z)}}
 cx.globalAlpha=1;if((nuit||!fini)&&!(B.classList.contains('chute')&&fini&&vue.scrollTop>Ht)&&!document.hidden&&!(calme&&fini))raf=requestAnimationFrame(image)}
const anime=()=>{if(!raf)raf=requestAnimationFrame(image)};
document.addEventListener('visibilitychange',anime);
function placer(){const w=ville.offsetWidth,h={chaos:.72,univers:.8,contact:.6,chap:.52,fiche:.3}[etat.n],q=vue.querySelector('.tete'),hh=etat.n=='chap'?(etat.g==PF?1.04:1.3):q&&etat.g!=null?(q.offsetHeight-Ht*.13)/Ht:petit&&etat.n=='univers'?(vue.scrollHeight-vue.scrollTop)/Ht-.13:h;
 const x=w>W+2?Math.max(W-w,Math.min(0,W*.5-w*.735)):0;ville.style.transform=`translate(${x}px,${Math.round(hh*Ht-w*.03)}px)`}

// Forme de la constellation d'un chapitre
const OY=[.46,.34,.56,.38,.6,.36,.52,.35],forme=n=>Array.from({length:n},(_,i)=>({x:n==1?.5:n==2?.33+.34*i:n==3?.2+.3*i:.09+.82*i/(n-1),y:OY[i%8]}));
const img=(s,a='')=>`<button type="button" class="im" data-img="${s}"><img src="${s}" alt="${esc(a)}" loading="lazy"></button>`;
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
// Trois repères sous la phrase (formation, poste, disponibilité) ; la présentation complète vient en descendant, chaque ligne mène à son chapitre
const reperes=()=>`<p class="reperes v" style="--i:11">${[0,1,4].map(k=>{const[t,x]=U.profil[k];return`<button type="button" data-va="${x[1]}">${k==4?`<span>${esc(t)}</span> `:''}<b>${esc(x[0])}</b></button>`}).join('')}</p>`;
const profil=()=>`<div class="profil"><img class="moi v" style="--i:11" src="univers/portrait.webp" alt="${T.portrait}" width="413" height="531"><dl>${U.profil.map(([t,...l],i)=>`<div class="v" style="--i:${12+i*2}"><dt>${esc(t)}</dt>${l.map(x=>`<dd><button type="button" data-va="${x[1]}"><b>${esc(x[0])}</b></button></dd>`).join('')}</div>`).join('')}</dl></div>`;
const galaxies=()=>G.map((g,k)=>{const p=P0[k],n=nbE(g);return`<button type="button" class="gal v" data-k="${k}" data-va="${g.ad}" style="--i:${16+k*2};left:${p.x}px;top:${p.y+ (petit?22:26)}px;width:${Math.max(p.r*2.1,petit?150:170)}px;height:${p.r*1.5+(petit?64:74)}px"><b>${esc(g.court)}</b><small>${n} ${T.noms[k]}</small></button>`}).join('');
// Téléphone : les galaxies se posent sous les repères
function ranger(){if(etat.n!='univers'||!petit)return;const r=vue.querySelector('.reperes');bas0=r.offsetTop+r.offsetHeight;P0=G.map((_,k)=>pos(k));const c=vue.querySelector('.gals');c.innerHTML=galaxies();c.style.height=Math.min(W*1.75,760)+50+'px'}
const V={
 chaos:()=>`<section class="ecran">${mots(T.chaos,'epars')}<button class="geste" type="button" data-va="univers">${T.geste}</button></section>`,
 univers:()=>`<section class="ecran ciel0">${mots(T.ordre,'range')}${reperes()}<div class="gals">${galaxies()}</div></section><section class="qui">${profil()}</section>`,
 chap:k=>{const g=G[k];
  const t=`<div class="titre"><h1 class="v" tabindex="-1">${esc(g.nom)}</h1><p class="sous v" style="--i:1">${k==PF?`<span class="fam">${esc(T.familles[0])}</span> <span class="fam cr">${esc(T.familles[1])}</span>`:esc(g.desc)}</p></div>`;
  if(k==PF)return`<section class="ecran">${t}<div class="oeuvres">${g.items.map((i,j)=>oeuvre(i,j)).join('')}</div></section>`;
  const L=paliers(k),n=L.length;
  return`<section class="palier ciel"><div class="ouvre">${t}<nav class="echelle" aria-label="${T.sommaire}">${g.items.map((i,j)=>`<button type="button" class="v" data-va="${g.ad}/${i.id}" style="--i:${4+j}"><span>${hauteur(L[j][0])}</span><b>${esc(i.court)}</b></button>`).join('')}</nav></div></section>`
   +g.items.map((i,j)=>{const[a,nom,haut,bas,clair]=L[j],av=j?melange(L[j-1][3],haut):'#0b0e16',ap=j<n-1?melange(bas,L[j+1][2]):bas;
    return`<section class="palier${clair?' clair':''} p-${L[j].id}" style="--haut:${haut};--bas:${bas};background:linear-gradient(${av},${haut} 26vh,${bas} calc(100% - 26vh),${ap})"><div class="paysage" aria-hidden="true"><img src="univers/descente/${L[j].id}.webp" alt="" ${j?'loading="lazy"':''}></div><div class="texte"><p class="alt"><b>${hauteur(a)}</b> ${esc(nom)}</p>${entree(i,k)}</div></section>`}).join('')
   +`<div class="sol" style="background:${L[n-1][3]}">${suivants(k)}</div><div class="altimetre" aria-hidden="true"><b></b></div>`},
 contact:()=>`<section class="ecran joindre"><div><h1 class="v" tabindex="-1">${esc(S.titre)}</h1><p class="sous v" style="--i:1">${esc(S.texte)}</p></div><img class="moi v" style="--i:2" src="univers/portrait.webp" alt="${T.portrait}" width="168" height="210"><dl class="contact v" style="--i:3">${S.contact.map(c=>`<div><dt>${esc(c[0])}</dt><dd>${c[2]?`<a href="${c[2]}"${c[0]=='CV'?' download':' target="_blank" rel="noopener"'}>${esc(c[1])}</a>`:esc(c[1])}</dd></div>`).join('')}</dl><p class="credit">${T.credit}<a href="https://commons.wikimedia.org/wiki/File:Meteotek08_-_curvatura.jpg" target="_blank" rel="noopener">meteotek08</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.${T.deed}" target="_blank" rel="noopener">CC BY-SA 2.0</a>${T.pv}<a href="https://commons.wikimedia.org/wiki/File:2021-10-05_19_18_31_Stratocumulus_clouds_over_the_Pacific_Ocean_viewed_from_an_airplane_headed_to_Hawaii_from_California.jpg" target="_blank" rel="noopener">Famartin</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.${T.deed}" target="_blank" rel="noopener">CC BY-SA 4.0</a>${T.pv}<a href="https://commons.wikimedia.org/wiki/File:Aerial_photograph_of_Paris_01.jpg" target="_blank" rel="noopener">Joe Mabel</a>, <a href="https://creativecommons.org/licenses/by/3.0/deed.${T.deed}" target="_blank" rel="noopener">CC BY 3.0</a>${T.pv}<a href="https://commons.wikimedia.org/wiki/File:Aerial_photograph_of_Paris_(14619557430).jpg" target="_blank" rel="noopener">Anyul Rivas</a>${T.et}<a href="https://www.flickr.com/photos/81894496@N06/9898896496" target="_blank" rel="noopener">Boris Dzhingarov</a>, <a href="https://creativecommons.org/licenses/by/2.0/deed.${T.deed}" target="_blank" rel="noopener">CC BY 2.0</a></p></section>`,
 fiche:(k,j)=>{const g=G[k],i=g.items[j],x=X.find(e=>e.id==EXPO_DE[i.id]);
  const tete=`<section class="tete titre"><h1 class="v" tabindex="-1">${esc(i.titre)}</h1><p class="sous v" style="--i:1">${esc(i.sur.replace(/^\d+ · /,''))}</p></section>`;
  const st=(x&&x.stats&&x.stats.length?x.stats:i.stats)||(i.chiffre?[[i.chiffre,i.legende]]:[]);
  let c='';
  if(x)c+=`<p class="resume">${esc(x.resume)}</p>`;
  c+=`<div>${img(i.image,i.titre)}</div>`+chiffres(st);
  if(x){if(x.note)c+=`<p class="source">${esc(x.note.replace(/^⚠\s*/,''))}</p>`;
   for(const b of [...(x.blocs||[]),...(EX[x.id]||[])]){
    for(const q of b.parts)if(q.t||q.p.length)c+=`<div class="bloc">${q.t?`<h2>${esc(q.t)}</h2>`:'<span></span>'}<div>${q.p.map(p=>`<p>${esc(p)}</p>`).join('')}</div></div>`;
    if(b.imgs.length>1)c+=`<div class="defile"><div class="bande${x.id=='engoo-weekly'?' une':''}" tabindex="0" role="group" aria-label="${T.images}">${b.imgs.map(s=>img(s,x.titre)).join('')}</div><p class="pas"><button type="button" class="lien" data-pas="-1">${T.avant}</button><button type="button" class="lien" data-pas="1">${T.apres}</button></p></div>`;else if(b.imgs.length)c+=`<div>${img(b.imgs[0],b.parts[0]?.t||x.titre)}</div>`}
   if(x.source)c+=`<p class="source">${esc(x.source)}</p>`;if(x.tags)c+=`<p class="source">${esc(x.tags.join(', '))}</p>`}
  const n=g.items.length,f=forme(n),a=g.items[(j+n-1)%n],z=g.items[(j+1)%n];
  c+=`<nav class="voisins" aria-label="${esc(g.nom)}"><button type="button" data-va="${g.ad}/${a.id}">← ${esc(a.court)}</button><svg viewBox="0 0 220 70" aria-hidden="true"><path d="M${f.map(p=>p.x*220+' '+p.y*100).join('L')}"/>${f.map((p,q)=>`<circle cx="${p.x*220}" cy="${p.y*100}" r="${q==j?7:3}"/>`).join('')}</svg><button type="button" data-va="${g.ad}/${z.id}">${esc(z.court)} →</button></nav>`;
  return tete+`<div class="corps v" style="--i:3">${c}</div>`}
};
const oeuvre=(i,j)=>`<button type="button" class="oe v${i.id=='p-penwards'?'':' clair'}${i.cat[0]=='C'?' cr':''}" data-va="portfolio/${i.id}" style="--i:${4+j}"><span><img src="${i.image}" alt=""></span><b>${esc(i.court)}</b><small>${esc((i.chiffre?i.chiffre+' ':'')+i.legende)}</small><small class="outils">${esc(i.outils.join(', '))}</small></button>`;
function lire(h){h=decodeURIComponent(h.replace(/^#/,''));if(!h)return{n:'chaos'};if(h=='profil')return{n:'univers',bas:1};if(h=='univers'||h=='contact')return{n:h};if(h.startsWith('volunteer'))h='extracurricular/benevolat';const[a,b]=h.split('/'),g=G.findIndex(x=>x.ad==a||x.id==a);if(g<0)return{n:'chaos'};if(!b)return{n:'chap',g};const i=G[g].items.findIndex(x=>x.id==b);return i<0?{n:'chap',g}:g==PF?{n:'fiche',g,i}:{n:'chap',g,i}}
function titre(){const st=etat;$('#ou').textContent=st.n=='fiche'?G[st.g].court:st.n=='univers'?T.retour:T.ciel;
 document.title=(st.n=='fiche'?G[st.g].items[st.i].court:st.n=='chap'?G[st.g].nom:st.n=='contact'?'Contact':'Marketing')+' · Yu-Ting Tseng';}
const zone=()=>{zones=etat.g!=null&&etat.g==PF?[]:[...vue.querySelectorAll(etat.n=='contact'?'h1,.sous,.contact,.moi':'h1 span')].map(e=>{const r=e.getBoundingClientRect();return[r.left-26,r.right+26,r.top-10,r.bottom+10]})};
function aller(st,premier){
 const chute=st.n=='chap'&&st.g!=PF,jour=st.g!=null&&!chute;for(const e of E){e.sx=e.x;e.sy=e.y;e.sA=e.A}
 etat=st;survol=-1;vise=0;if(st.n=='chaos')appel=0;t0=performance.now()+(premier||calme?0:380);anime();vue.classList.add('part');B.classList.toggle('nuit',!jour);B.classList.remove('lu');B.classList.toggle('chute',chute);
 const k=jour?G[st.g].id:'nuit';for(const c in ciels)ciels[c].classList.toggle('on',c==k);
 for(const[p,v]of[['--accent',H[k][2]],['--accent-jour',H[chute?G[st.g].id:k][2]],['--fond',H[k][3]],['--brume',H[k][1]]])jour||chute&&p=='--accent-jour'?B.style.setProperty(p,v):B.style.removeProperty(p);
 $('#retour').classList.toggle('non',st.n=='chaos');titre();
 ville.style.transition='';placer();const moi=etat;
 const av=st.n=='univers'&&!calme?[...vue.querySelectorAll('.epars span')].map(e=>e.getBoundingClientRect()):[];
 setTimeout(()=>{if(etat!=moi)return;vue.innerHTML=V[st.n](st.g,st.i);vue.scrollTop=0;ranger();if(st.bas)versProfil(1);placer();
  zone();
  if(av.length)vue.querySelectorAll('.range span').forEach((e,i)=>{const r=e.getBoundingClientRect(),a=av[petit?i:[0,2,1,3][i]];e.animate([{translate:`${a.left-r.left}px ${a.top-r.top}px`,opacity:0},{opacity:1,offset:.28},{translate:'0 0',opacity:1}],{duration:2300,delay:i*90,easing:'cubic-bezier(.5,.02,.12,1)',fill:'backwards'})});

  if(st.n=='chap'&&st.i!=null){versEntree(st.i,1);const y=vue.scrollTop;document.fonts.ready.then(()=>setTimeout(()=>{if(etat==moi&&Math.abs(vue.scrollTop-y)<3)versEntree(st.i,1)},250))}
  descend();vue.classList.remove('part');anime();if(!premier)vue.querySelector('h1').focus({preventScroll:true})},premier||calme?0:380)}
// Étoile du sommaire : on descend jusqu'à l'entrée, sans changer de page
const versEntree=(i,net)=>{const e=vue.querySelectorAll('.palier')[i+1];if(e)vue.scrollTo({top:e.offsetTop+e.querySelector('.texte').offsetTop-Ht*.15,behavior:net||calme?'instant':'smooth'})};
const versProfil=net=>vue.scrollTo({top:vue.querySelector('.qui').offsetTop,behavior:net||calme?'instant':'smooth'});
const va=h=>{const n=lire(h);if(n.n=='univers'&&etat.n=='univers'){try{history.replaceState(null,'',adresse(h))}catch(e){}if(n.bas)versProfil();else vue.scrollTo({top:0,behavior:calme?'instant':'smooth'});return}if(n.n=='chap'&&etat.n=='chap'&&n.g==etat.g&&n.i!=null){try{history.replaceState(null,'',adresse(h))}catch(e){}etat.i=n.i;versEntree(n.i);return}if('#'+h==location.hash)return;try{history.pushState(null,'',adresse(h))}catch(e){location.hash=h}aller(lire(h))};
// Changer de langue sur place : même chapitre, même palier, même hauteur de lecture
function basculer(){const P=[...vue.querySelectorAll('.palier')],y=vue.scrollTop;let i=0;P.forEach((e,j)=>{if(e.offsetTop<=y+1)i=j});const q=P.length?(y-P[i].offsetTop)/P[i].offsetHeight:y/Math.max(1,vue.scrollHeight-Ht);
 langue(L0=='fr'?'en':'fr');memo(L0);try{history.replaceState(null,'',adresse(location.hash.slice(1)))}catch(e){}
 const st=etat;vue.innerHTML=V[st.n](st.g,st.i);vue.querySelectorAll('.v,.epars span').forEach(e=>e.style.animationDelay='0s');ranger();placer();zone();titre();
 const N=vue.querySelectorAll('.palier')[i];vue.scrollTop=N?N.offsetTop+q*N.offsetHeight:q*Math.max(0,vue.scrollHeight-Ht);descend();anime()}
const monter=()=>va(etat.n=='fiche'?G[etat.g].ad:etat.n=='univers'?'':'univers');
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(!e.target.closest('a,header'))ordre();return}if(b.dataset.va!=null)va(b.dataset.va);else if(b.id=='retour')monter();else if(b.id=='nom')va('univers');else if(b.id=='langue')basculer();
 else if(b.dataset.pas){const d=b.closest('.defile').firstChild;d.scrollBy({left:b.dataset.pas*(d.firstChild.offsetWidth+18),behavior:calme?'auto':'smooth'})}
 else if(b.dataset.img){const l=$('#loupe');l.querySelector('img').src=b.dataset.img;l.hidden=false;l.b=b;l.querySelector('button').focus()}});
const ferme=()=>{const l=$('#loupe');if(l.hidden)return false;l.hidden=true;l.b?.focus();return true};$('#loupe').addEventListener('click',ferme);
addEventListener('keydown',e=>{if(e.key=='Escape'&&!ferme()&&etat.n!='chaos')monter();if(e.key=='Tab'&&!$('#loupe').hidden)e.preventDefault()});
addEventListener('keydown',e=>{if(['ArrowDown','PageDown',' ','Enter'].includes(e.key)&&etat.n=='chaos'&&!e.target.closest('button,a')){e.preventDefault();ordre()}});
addEventListener('popstate',()=>{try{history.replaceState(null,'',adresse(location.hash.slice(1)))}catch(e){}aller(lire(location.hash))});
let garde=0;const ordre=()=>{if(etat.n=='chaos'){garde=performance.now()+1900;va('univers')}};addEventListener('wheel',e=>{if(e.deltaY>3)ordre();if(etat.n=='univers'&&performance.now()<garde)e.preventDefault()},{passive:false});
let ty=0;addEventListener('touchstart',e=>ty=e.touches[0].clientY,{passive:true});addEventListener('touchmove',e=>{if(ty-e.touches[0].clientY>40)ordre()},{passive:true});
vue.addEventListener('mouseover',e=>{const g=e.target.closest('.gal');survol=g?+g.dataset.k:-1});let tv;addEventListener('mousemove',()=>{if(etat.n!='chaos'||calme)return;vise=.16;clearTimeout(tv);tv=setTimeout(()=>vise=0,450)},{passive:true});vue.addEventListener('focusin',e=>{const g=e.target.closest('.gal');if(g)survol=+g.dataset.k});
// Pendant la descente : l'altitude se compte en direct, l'en-tête suit la lumière du palier
function descend(){B.classList.toggle('lu',(etat.g!=null||etat.n=='univers')&&vue.scrollTop>30);if(etat.n=='univers'){ville.style.transition='none';placer();return}if(!B.classList.contains('chute'))return;
 const P=[...vue.querySelectorAll('.palier')];const L=paliers(etat.g);if(P.length!=L.length+1)return;const y=vue.scrollTop,o=P.slice(1).map(e=>e.offsetTop+Ht*.01),ys=[0,...o],as=[DEPART,...L.map(l=>l[0])];
 let i=0;while(i<ys.length-1&&y>=ys[i+1])i++;const a=i==ys.length-1?as[i]:Math.exp(Math.log(as[i])+(Math.log(as[i+1])-Math.log(as[i]))*Math.min(1,(y-ys[i])/(ys[i+1]-ys[i])));
 vue.querySelector('.altimetre b').textContent=hauteur(a);vue.querySelector('.altimetre').classList.toggle('bas',y>Ht*.5);
 let h=0;P.forEach((e,j)=>{if(e.offsetTop-y<60)h=j});const sombre=!h||L[h-1][4],m=vue.querySelector('.sol').offsetTop;let c=0;P.forEach((e,j)=>{if(e.offsetTop-y<Ht*.72)c=j});
 B.classList.toggle('nuit',!!sombre);vue.querySelector('.altimetre').classList.toggle('jour',!!c&&(!L[c-1][4]||L[c-1].id=='strato'&&P[c].offsetTop-y<Ht*.2));B.style.setProperty('--fond',h?L[h-1][2]:'#0b0e16');if(y<Ht)anime()}
vue.addEventListener('scroll',descend,{passive:true});
let rt;addEventListener('resize',()=>{taille();clearTimeout(rt);rt=setTimeout(()=>{if(etat.n=='univers'){vue.innerHTML=V.univers();ranger()}placer();anime()},120)});
taille();for(const e of E){const c=cible(e,{n:'chaos'},0);e.x=c[0];e.y=c[1];e.A=0}aller(lire(location.hash),true);
}
