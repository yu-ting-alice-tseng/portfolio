// Chapitre Portfolio (huit projets pour Marketing, six pour Data) : des cartes sur le bord d'un planisphère ; chaque carte se retourne en planche d'atlas.
// Textes : planches.js ; études complètes : expos(.en).js ; adresses et langue : aube.js.
window.PLANI=(()=>{
const B={Lyr:[.725,.3793],Lib:[.8583,.7655],Gem:[.2021,.4241],Cyg:[.6458,.2414],Aql:[.6917,.531],Com:[.9625,.4207],Cas:[.5167,.2034],CrB:[.8375,.3655]},RO=['I','II','III','IV','V','VI','VII','VIII'],DOS='univers/planisphere/';
const M=PLANCHES.length,N=M*Math.round(32/M),A=360/N,D2R=Math.PI/180,HAUT=74,EASE='cubic-bezier(.22,1,.36,1)',calme=matchMedia('(prefers-reduced-motion:reduce)').matches,mod=(a,b)=>(a%b+b)%b;
const esc=t=>nb(String(t??'')).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'),url=u=>encodeURI(decodeURI(u));
let E=null,$,o,P,X,disq,cartes,pos=0,but=0,k=-1,s=0,ouv=false,h,R,T=0;
const ciel=new Image();ciel.onload=()=>E&&taille();
const mesure=(L=innerWidth,H=innerHeight)=>{const h=Math.max(190,Math.min(H*.37,L*.8,430));return{h,R:h*3.9,cy:HAUT+h*.56+h*3.9}};
const actif=()=>!!E&&E.isConnected;
// Textes et images d'un projet dans la langue choisie
function projet(j){const e=PLANCHES[j],l=o.lang,t=e[l],v=x=>Array.isArray(x)?x[l=='en'?1:0]:x,r=e.r;
 return{...t,c:e.c,b:e.b,outils:o.items[j].outils,x:o.etudes(j),nom:t.q?t.q+' · '+t.t:t.t,i:e.im.map((u,i)=>({u:url(v(u)),t:t.s[i][0],p:t.s[i][1],r:r&&r.i==i?[v(r.x),r.y,r.l,...t.r]:null}))}}

// la roue : une trentaine de cartes, les projets répétés en boucle
function monter(el,opts){o=opts;E=el;$=q=>E.querySelector(q);X=PLANCHES_TXT[o.lang];P=PLANCHES.map((_,j)=>projet(j));if(!ciel.src)ciel.src=DOS+'disque.webp';
 E.innerHTML=`<h1 tabindex="-1" class="v">${esc(o.titre)}</h1><div class="ciel-p" role="group" aria-label="${X.projets}"><div class="leve"><div class="roue"><canvas class="disque" aria-hidden="true"></canvas>${Array.from({length:N},(_,i)=>{const p=P[i%M];return`<button type="button" class="ct" data-i="${i}" tabindex="-1"><span class="f"><img src="${DOS}carte-${p.c}.webp" alt=""><span class="n">${RO[i%M]}</span><span class="t"><em>${esc(p.n)}</em>${p.q?esc(p.q)+'<br>':''}${esc(p.t)}</span></span></button>`}).join('')}</div></div><div class="dit" aria-live="polite"></div></div><div class="pl-p"></div><div class="loupe" role="dialog" aria-modal="true" aria-label="${X.agrandie}" hidden></div>`;
 disq=$('.disque');cartes=[...E.querySelectorAll('.ct')];grave.c='';T=0;k=-1;ouv=false;gestes();
 const i=o.i;if(i!=null){pos=but=i;s=o.s||0}else{but=Math.round(pos);pos=calme||o.net?but:but-2.2}
 taille();if(i!=null)planche(true);else va(but);
 document.fonts.load('400 20px Cormorant').then(()=>actif()&&taille())}
// le disque et son anneau gradué sont gravés une seule fois
function grave(a,r){const D=Math.min(2600,Math.round(a*2*Math.min(1.5,devicePixelRatio))),cle=D+'/'+Math.round(a)+ciel.complete+document.fonts.check('400 20px Cormorant');if(grave.c==cle)return;grave.c=cle;disq.width=disq.height=D;const x=disq.getContext('2d'),u=D/2/a;x.translate(D/2,D/2);x.scale(u,u);x.fillStyle='#e6dbc2';x.beginPath();x.arc(0,0,a-.5,0,7);x.fill();if(ciel.complete&&ciel.naturalWidth)x.drawImage(ciel,-r,-r,2*r,2*r);x.strokeStyle=x.fillStyle='#26304a';
 for(const q of[r,a-3]){x.lineWidth=q==r?1.2:.7;x.beginPath();x.arc(0,0,q,0,7);x.stroke()}const g=a-r;for(let i=0;i<720;i++){const l=g*(i%20==0?.24:i%10==0?.19:i%2?.07:.12);x.save();x.rotate(i*Math.PI/360);x.lineWidth=i%10?.6:1.1;x.beginPath();x.moveTo(0,-r);x.lineTo(0,-r-l);x.stroke();x.restore()}
 x.textAlign='center';x.textBaseline='middle';x.font=`400 ${Math.max(15,g*.44)}px Cormorant`;for(let i=0;i<N;i++){x.save();x.rotate(i*A*D2R);x.fillText(RO[i%M],0,-r-g*.6);x.restore()}}
function taille(){if(!actif())return;({h,R}=mesure());const r=R-h*.75,a=r+h*.13;for(const[n,v]of[['h',h],['w',h*.58],['R',R],['r',r]])E.style.setProperty('--'+n,v+'px');grave(a,r);peint.j=-1;peint();if(ouv){pose();poseLoupe()}}
function peint(){disq.style.transform=`rotate(${-pos*A}deg)`;const vu=Math.min(6,Math.ceil((innerWidth/2+h)/(R*A*D2R))+1);
 cartes.forEach((c,i)=>{const e=mod(i-pos+N/2,N)-N/2;if(Math.abs(e)>vu){if(c.v!==0)c.style.visibility='hidden',c.v=0;return}if(c.v!==1)c.style.visibility='',c.v=1;const t=e*A*D2R;c.style.transform=`translate(${R*Math.sin(t)}px,${-R*Math.cos(t)}px) rotate(${e*A}deg)`});
 const j=mod(Math.round(pos),N);if(j!==peint.j){cartes.forEach((c,i)=>{c.classList.toggle('on',i==j);c.tabIndex=i==j?0:-1});peint.j=j;if(!ouv&&document.activeElement?.matches('.ps .ct'))cartes[j].focus({preventScroll:true})}
 if(k!==j%M){k=j%M;const p=P[k];$('.dit').innerHTML=`<h2 class="v">${esc(p.nom)}</h2><p class="v">${esc(p.p)}</p>${p.k?`<p class="nb v">${esc(p.k[0])}<small>${esc(p.k[1])}</small></p>`:''}`}}
function va(n){but=n;if(calme){pos=but;return peint()}if(T)return;const moi=E,f=()=>{if(E!=moi||!actif()){if(E==moi)T=0;return}const d=but-pos;if(Math.abs(d)<.002){pos=but;T=0;return peint()}pos+=d*.085;peint();T=requestAnimationFrame(f)};T=requestAnimationFrame(f)}

// la planche d'un projet
const entier=()=>{cancelAnimationFrame(T);T=0;pos=but=Math.round(but)};
function aller(i){if(i==null)return ouv&&ferme();if(ouv&&i==k&&$('.ft'))return;const retourne=!ouv&&i==mod(Math.round(but),M);but=Math.round(but)+mod(i-Math.round(but)+M/2,M)-M/2;entier();peint();s=0;planche(true);if(retourne)tourne(cartes[mod(pos,N)])}
function tourne(c){if(calme)return;const f=$('.ft'),a=c.firstChild.getBoundingClientRect(),z=f.getBoundingClientRect(),x=a.left+a.width/2-z.left-z.width/2,y=a.top+a.height/2-z.top-z.height/2,l=a.width/z.width,m=a.height/z.height,dos=document.createElement('div');
 dos.style.cssText=`position:absolute;inset:0;z-index:9;background:#101830 url(${DOS}carte-${P[k].c}.webp) center/contain no-repeat`;f.append(dos);dos.animate([{opacity:1},{opacity:1,offset:.48},{opacity:0,offset:.481},{opacity:0}],{duration:1000,easing:'ease-in',fill:'both'}).onfinish=()=>dos.remove();
 const mi=`translate(${x/2}px,${y/2}px) scale(${(l+1)/2},${(m+1)/2})`;f.animate([{transform:`translate(${x}px,${y}px) scale(${l},${m}) rotateY(0)`},{transform:mi+' rotateY(-88deg)',offset:.48,easing:'ease-out'},{transform:mi+' rotateY(88deg)',offset:.481,easing:EASE},{transform:'none'}],{duration:1000,easing:'ease-in'}).onfinish=()=>actif()&&ouv&&pose()}
function ferme(){const f=$('.ft');ouv=false;$('.loupe').hidden=true;$('.ciel-p').inert=false;const fin=()=>{if(!ouv&&actif()){$('.pl-p').innerHTML='';cartes[mod(Math.round(pos),N)].focus({preventScroll:true})}};if(calme||!f)return fin();f.animate([{opacity:1},{opacity:0,transform:'translateY(18px) scale(.96)'}],{duration:280,fill:'both'}).onfinish=fin}
const fleches=n=>n>1?`<span class="fl"><button type="button" data-s="-1" aria-label="${X.avant}">←</button><em>${s+1} / ${n}</em><button type="button" data-s="1" aria-label="${X.apres}">→</button></span>`:'';
// source : [texte](adresse) devient un lien
const liens=t=>t.split(/\[([^\]]+)\]\(([^)]+)\)/).map((x,i,a)=>i%3==0?esc(x):i%3==1?`<a href="${a[i+1]}" target="_blank" rel="noopener">${esc(x)}</a>`:'').join('');
const legende=()=>{const p=P[k],g=p.i[s];return`<figcaption class="leg"><div aria-live="polite"><b>${esc(g.t)}</b><p>${esc(g.p)}</p>${p.o?`<small>${liens(p.o)}</small>`:''}</div>${fleches(p.i.length)}</figcaption>`};
function planche(neuf){const p=P[k],a=P[mod(k-1,M)],z=P[mod(k+1,M)];ouv=true;$('.ciel-p').inert=true;
 if(!$('.ft'))$('.pl-p').innerHTML='<section class="pl"><article class="ft"><div class="fond"></div><div class="bord"><i></i><i></i><u></u><u></u></div><div class="cont"></div></article></section>';
 const L=5200,H=2094,f=$('.ft');f.getAnimations().forEach(x=>x.cancel());$('.etu')?.remove();f.classList.remove('lit');$('.cont').inert=false;$('.fond').style.backgroundPosition=`${innerWidth*.13-B[p.c][0]*L}px ${Math.min(0,Math.max(f.clientHeight-H,innerHeight*.1-B[p.c][1]*H))}px`;
 $('.cont').innerHTML=`<div class="pg"><div class="tt"><p class="cn"><span>${X.planche} ${RO[k]} · ${esc(p.n)}</span> <span class="ou">· ${esc(p.outils.filter(x=>x!=p.n).join(', '))}</span></p><h2 tabindex="-1">${p.q?`<span>${esc(p.q)}</span><i> · </i>`:''}<span>${esc(p.t)}</span></h2></div>
 <div class="tx${p.qmc?' etapes':''}">${p.qmc?`<dl>${p.qmc.map((t,i)=>`<div><dt>${X.qmc[i]}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>`:`<p>${esc(p.p)}</p>`}${p.k?`<p class="nb">${esc(p.k[0])}<small>${esc(p.k[1])}</small></p>`:''}</div>
 <div class="net"></div><figure class="fig"></figure><svg class="fils" aria-hidden="true"></svg></div><nav class="bas" aria-label="${X.projets}"><button type="button" data-p="-1">← ${esc(a.nom)}</button>${p.x?`<button type="button" class="et">${X.etude}</button>`:''}<button type="button" data-p="1">${esc(z.nom)} →</button></nav><button type="button" class="fer" aria-label="${X.fermer}">×</button>`;
 f.scrollTop=0;p.i.forEach(g=>{g.im=new Image();g.im.onload=()=>{if(actif()&&ouv&&innerWidth<=860&&P[k]==p)pose()};g.im.src=g.u});image();if(neuf)$('.tt h2').focus({preventScroll:true})}
// une image et sa légende forment un seul bloc ; seules elles changent avec les flèches
function image(sens){const p=P[k],g=p.i[s],F=$('.fig'),r=g.r,dans=F.contains(document.activeElement)&&document.activeElement.dataset.s;F.className='fig'+(p.b?' b':'');F.innerHTML=`<div class="cad"><img class="o" src="${g.u}" alt="${esc(g.t)}">${r?'<span class="rep"></span>':''}</div>${legende()}`;
 E.querySelectorAll('.res').forEach(e=>e.remove());$('.fils').innerHTML='';if(r){const e=document.createElement('div');e.className='res haut v'+(p.b?' b':'');e.innerHTML=`<div class="len" style="background-image:url('${g.u}')"></div><div class="rt"><b>${esc(r[3])}</b><p>${esc(r[4])}</p></div>`;$('.pg').append(e)}
 const im=$('img.o'),pret=()=>{if(!im.isConnected)return;pose();if(sens&&!calme)$('.cad').animate([{opacity:0,transform:`translateX(${sens*14}px)`},{opacity:1,transform:'none'}],{duration:420,easing:EASE})};im.complete&&im.naturalWidth?pret():im.onload=pret;if(dans)F.querySelector(`[data-s="${dans}"]`).focus({preventScroll:true})}
// les flèches ne bougent jamais : la légende est ancrée en bas, à hauteur constante, et l'image se pose juste au-dessus
// hauteur réservée : la légende la plus haute parmi les projets donnés, à largeur fixe
function reserve(L,w,liste){const cle=[o.lang,w,innerWidth<=860,L.parentNode.parentNode.className,document.fonts.status,liste.length,k].join();if(reserve[cle])return reserve[cle];
 const d=document.createElement('figcaption');d.className='leg';d.style.cssText='position:absolute;visibility:hidden;height:auto;left:0;top:0;width:'+w+'px';L.parentNode.append(d);let m=0;
 for(const p of liste)for(const g of p.i){d.innerHTML=`<div style="width:${w}px"><b>${esc(g.t)}</b><p>${esc(g.p)}</p>${p.o?`<small>${liens(p.o)}</small>`:''}</div>${innerWidth<=860&&p.i.length>1?fleches(p.i.length):''}`;m=Math.max(m,d.offsetHeight)}
 d.remove();return reserve[cle]=m}
// les projets à plusieurs images partagent la même hauteur de légende ; une image seule garde la sienne
const voisins=()=>P[k].i.length>1?P.filter(p=>p.i.length>1):[P[k]];
// le texte prend toute la largeur libre à gauche des flèches : il part du bord gauche de l'image, et se décale vers la gauche plutôt que de passer à la ligne
const FL=150;
function cale(L,W,liste){const t=L.firstElementChild,l=W-FL;L.style.width=W+'px';const h=reserve(L,l,liste);L.style.height=h+'px';t.style.marginLeft=0;t.style.width='max-content';const n=Math.min(l,Math.ceil(t.getBoundingClientRect().width)+2);return{h,place(w){const m=Math.max(0,Math.min((W-w)/2,l-n));t.style.marginLeft=m+'px';t.style.width=l-m+'px'}}}
function pose(){const im=$('img.o');if(!im||!im.naturalWidth)return;const F=$('.fig'),L=$('.ft .leg'),c=$('.cad'),q=im.naturalWidth/im.naturalHeight,S=$('.net').style;im.style.cssText='';
 if(innerWidth<=860){S.display='none';const W=F.clientWidth;c.style.marginTop='';const hs=P[k].i.map(g=>g.im&&g.im.naturalWidth?Math.min(innerHeight*.6,g.im.naturalHeight,W*g.im.naturalHeight/g.im.naturalWidth):0);c.style.marginTop=Math.max(0,Math.max(...hs)-im.getBoundingClientRect().height)+'px';loupeRes();return}
 const W=F.clientWidth,H=F.clientHeight,g=cale(L,W,voisins()),w=Math.round(Math.min(W,(H-g.h)*q,im.naturalWidth*1.15));im.style.cssText=`width:${w}px;height:${Math.round(w/q)}px`;g.place(w);
 S.cssText=`display:block;left:${F.offsetLeft+c.offsetLeft-10}px;top:${F.offsetTop+c.offsetTop-10}px;width:${w+20}px;height:${Math.round(w/q)+20}px`;loupeRes()}
// même règle pour l'image agrandie
function poseLoupe(){const l=$('.loupe');if(l.hidden)return;const im=l.querySelector('img'),f=l.querySelector('figure'),L=l.querySelector('.leg'),W=f.clientWidth;if(!im.naturalWidth){im.onload=poseLoupe;return}
 const tel=innerWidth<=860,g=tel?{h:reserve(L,W,voisins())}:cale(L,W,voisins()),z=getComputedStyle(f),w=Math.round(Math.min(W,(f.clientHeight-parseFloat(z.paddingTop)-parseFloat(z.paddingBottom)-g.h)*im.naturalWidth/im.naturalHeight,im.naturalWidth*1.15));if(tel)L.style.height=g.h+'px';else g.place(w);im.style.cssText=`width:${w}px;height:${Math.round(w*im.naturalHeight/im.naturalWidth)}px`}
// la loupe du résultat : à droite du titre, reliée au chiffre ; sans place, dans la colonne ; sur téléphone, sous l'image
function loupeRes(){const r=P[k].i[s].r,e=$('.res'),sv=$('.fils');sv.innerHTML='';if(!r||!e)return;const im=$('img.o'),c=$('.cad'),F=$('.fig'),pg=$('.pg'),I=[im.offsetWidth,im.offsetHeight],q=r[2]*I[0],x=r[0]*I[0],y=r[1]*I[1],tel=innerWidth<=860;
 Object.assign($('.rep').style,{left:x-q+'px',top:y-q+'px',width:2*q+'px',height:2*q+'px'});e.style.cssText='';let haut=!tel&&innerHeight>760;
 if(haut){e.classList.add('haut');if(e.parentNode!==pg)pg.append(e);const t0=$('.tt h2'),d=document.createRange(),z=pg.getBoundingClientRect(),k0=z.width/pg.offsetWidth||1,bord=n=>{d.selectNodeContents(n);return(d.getBoundingClientRect().right-z.left)/k0},g=Math.max(bord(t0),bord($('.cn')))+44,D=pg.offsetWidth-100,l=F.offsetTop-46,t=Math.min(230,D-g-l-18);
  if(t<150||t0.offsetHeight>90)haut=false;else{const U=F.offsetLeft+c.offsetLeft+x,V=F.offsetTop+c.offsetTop+y,XX=Math.max(g,Math.min(U-l/2,D-l-18-t)),Y=34;e.style.cssText=`left:${XX}px;top:${Y}px;width:${l+18+t}px;--l:${l}px`;
   const a1=XX+l/2,b1=Y+l/2,ro=l/2+5,L=Math.hypot(a1-U,b1-V),a=Math.atan2(b1-V,a1-U),n=Math.acos((q-ro)/L);sv.innerHTML=[n,-n].map(n=>`<path pathLength="1" d="M${U+q*Math.cos(a+n)} ${V+q*Math.sin(a+n)}L${a1+ro*Math.cos(a+n)} ${b1+ro*Math.sin(a+n)}"/>`).join('')}}
 if(!haut){e.classList.remove('haut');(tel?F:$('.tx')).append(e);if(!tel&&$('.etapes')&&e.getBoundingClientRect().bottom>$('.bas').getBoundingClientRect().top){e.style.display='none';$('.rep').style.display='none';return}}
 const n=$('.len'),m=n.clientWidth/(2*q);n.style.backgroundSize=`${I[0]*m}px ${I[1]*m}px`;n.style.backgroundPosition=`${-(x-q)*m}px ${-(y-q)*m}px`}
function passe(d){const n=P[k].i.length;if(n<2)return;s=mod(s+d,n);image(d);if(!$('.loupe').hidden)loupe(d)}
// l'image agrandie garde sa légende et ses flèches
function loupe(d){const g=P[k].i[s],l=$('.loupe'),foc=l.contains(document.activeElement)&&document.activeElement.dataset.s;l.hidden=false;l.innerHTML=`<figure><img src="${g.u}" alt="${esc(g.t)}">${legende()}</figure><button type="button" class="x" aria-label="${X.fermer}">×</button>`;poseLoupe();if(d&&!calme)l.querySelector('img').animate([{opacity:0,transform:`translateX(${d*18}px)`},{opacity:1,transform:'none'}],{duration:420,easing:EASE});(l.querySelector(`[data-s="${foc||1}"]`)||l.querySelector('.x')).focus({preventScroll:true})}
function ferLoupe(){$('.loupe').hidden=true;($('.ft .fl button:last-child')||$('.fer')).focus({preventScroll:true})}
// l'étude complète : une feuille posée sur la planche, qui ne défile plus tant que l'étude est ouverte
let haut0=0;
function etude(){const p=P[k],x=p.x,d=document.createElement('div');d.className='etu';d.tabIndex=-1;
 d.innerHTML=`<div class="et-in"><p class="cn">${X.planche} ${RO[k]} · ${esc(p.nom)}</p><h2>${esc(x.titre.replace(/^[^—–]+ [—–] /,''))}</h2><p class="et-r">${esc(x.resume)}</p>${x.parts.map(q=>`<section>${q.t?`<h3>${esc(q.t)}</h3>`:'<span></span>'}<div>${q.p.map(l=>`<p>${esc(l)}</p>`).join('')}</div></section>`).join('')}${x.sources.length||x.refs.length?`<section class="et-s"><h3>${x.refs.length?X.refs:'Sources'}</h3><div>${x.sources.map(l=>`<p>${esc(l)}</p>`).join('')}${x.refs.map(([t,l,u])=>`<p>${esc(t)}${u?` <a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a>`:''}</p>`).join('')}</div></section>`:''}<button type="button" class="ret">${X.oeuvre}</button></div><button type="button" class="fer" aria-label="${X.fermer}">×</button>`;
 const f=$('.ft');haut0=f.scrollTop;f.scrollTop=0;f.classList.add('lit');f.append(d);$('.cont').inert=true;d.focus({preventScroll:true})}
function ferEtude(){const d=$('.etu');if(!d)return false;d.remove();$('.cont').inert=false;const f=$('.ft');f.classList.remove('lit');f.scrollTop=haut0;$('.et').focus({preventScroll:true});return true}

// gestes : rouler, glisser, toucher
let x0=null,p0,bouge=0,vx=0,xp,roule=0,g0=null,gl=false;
function gestes(){const C=$('.ciel-p');
 C.addEventListener('pointerdown',e=>{x0=xp=e.clientX;p0=but;bouge=0;vx=0});
 C.addEventListener('wheel',e=>{e.preventDefault();const d=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX,t=Date.now();if(t-roule<260||Math.abs(d)<4)return;roule=t;va(Math.round(but)+Math.sign(d))},{passive:false});
 C.addEventListener('click',e=>{const c=e.target.closest('.ct');if(!c||bouge){bouge=0;return}const d=mod(+c.dataset.i-Math.round(but)+N/2,N)-N/2;if(d)va(Math.round(but)+d);else{entier();peint();o.va(k)}});
 $('.pl-p').addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target.matches('img.o')&&!gl)loupe();return}if(b.dataset.s)passe(+b.dataset.s);else if(b.dataset.p)o.va(mod(k+ +b.dataset.p,M));else if(b.matches('.et'))etude();else if(b.closest('.etu'))ferEtude();else if(b.matches('.fer'))o.va(null)});
 $('.loupe').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.s)passe(+b.dataset.s);else if(b||!e.target.closest('img,.leg'))ferLoupe()});
 for(const q of['.pl-p','.loupe']){$(q).addEventListener('touchstart',e=>{gl=false;g0=e.touches.length==1&&e.target.closest('.cad,.loupe figure')?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});$(q).addEventListener('touchend',e=>{if(!g0)return;const t=e.changedTouches[0],x=t.clientX-g0[0],y=t.clientY-g0[1];g0=null;if(Math.abs(x)>44&&Math.abs(x)>Math.abs(y)*1.4){gl=true;passe(x<0?1:-1)}})}}
addEventListener('pointermove',e=>{if(x0===null||!actif())return;const d=e.clientX-x0;if(Math.abs(d)>6){bouge=1;$('.ciel-p').classList.add('tire');va(p0-d/(R*A*D2R))}vx=.7*vx+.3*(e.clientX-xp);xp=e.clientX});
const lache=()=>{if(x0===null)return;x0=null;if(!actif())return;$('.ciel-p').classList.remove('tire');if(bouge)va(Math.round(but-vx*2/(R*A*D2R)))};addEventListener('pointerup',lache);addEventListener('pointercancel',lache);
addEventListener('keydown',e=>{if(!actif()||e.defaultPrevented)return;const L=!$('.loupe').hidden,d=e.key=='ArrowRight'?1:e.key=='ArrowLeft'?-1:0;
 if(L&&e.key=='Tab'){const b=[...$('.loupe').querySelectorAll('button')],i=b.indexOf(document.activeElement);e.preventDefault();b[mod(i+(e.shiftKey?-1:1),b.length)].focus();return}
 if(d&&!$('.etu')){if(ouv)passe(d);else va(Math.round(but)+d)}else if(e.key=='Enter'&&!ouv&&!e.target.closest('button,a')){entier();peint();o.va(k)}});
// Échap : d'abord l'image agrandie, puis l'étude ; aube.js s'occupe du reste
const echap=()=>{if(!actif())return false;if(!$('.loupe').hidden){ferLoupe();return true}return ferEtude()};
return{monter,aller,taille,echap,actif,mesure,image:()=>s,prepare(){if(!ciel.src){ciel.src=DOS+'disque.webp';PLANCHES.forEach(p=>{new Image().src=DOS+'carte-'+p.c+'.webp'})}}}
})();
