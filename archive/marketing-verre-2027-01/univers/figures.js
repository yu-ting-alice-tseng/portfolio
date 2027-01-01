/* Constellations de verre : chaque figure est un vitrail d'étoiles.
   Une figure = des facettes de verre coloré (éclairées d'en haut à gauche), des plombs fins et quelques étoiles aux sommets.
   Coordonnées dans un carré (−1 … 1), y vers le bas. Les chiffres portés par les figures viennent de univers.js. */
(() => {
const COUL={corail:[232,131,108],or:[240,196,112],rose:[238,142,170],jade:[116,206,176],azur:[124,178,240],lilas:[182,158,240],papier:[236,233,224],braise:[203,88,66]};
/* Teintes du verre : les mêmes, un peu plus saturées, car la lumière de la facette les éclaircit ou les assombrit */
const VERRE={corail:[244,112,84],or:[255,196,78],rose:[250,116,158],jade:[74,214,166],azur:[92,164,252],lilas:[166,132,252],papier:[250,246,236],braise:[214,78,56]};
/* Une couleur dominante par galaxie : même verre, même lumière, teinte différente */
const TONS={experiences:'corail',associations:'or',benevolat:'rose',portfolio:'jade',formation:'azur',competences:'lilas',contact:'corail'};
const rgb=c=>(COUL[c]||COUL.papier).join(',');
const D=Math.PI/180;
const decouper=s=>s.split(/ · (?![^(]*\))/);
const arc=(cx,cy,rx,ry,a0,a1,n)=>Array.from({length:n+1},(_,k)=>{const t=(a0+(a1-a0)*k/n)*D;return[cx+Math.cos(t)*rx,cy+Math.sin(t)*ry]});
const ngone=(cx,cy,r,n,a0=-90,ry=r)=>arc(cx,cy,r,ry,a0,a0+360,n).slice(0,-1);
const rect=(x0,y0,x1,y1,c=0)=>c?[[x0+c,y0],[x1-c,y0],[x1,y0+c],[x1,y1-c],[x1-c,y1],[x0+c,y1],[x0,y1-c],[x0,y0+c]]:[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const bezier=(a,c,b,n=12)=>Array.from({length:n+1},(_,k)=>{const t=k/n,u=1-t;return[u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]]});
const centre=p=>[p.reduce((s,q)=>s+q[0],0)/p.length,p.reduce((s,q)=>s+q[1],0)/p.length];
const COEUR=[[0,1],[-.58,.46],[-1,-.1],[-.94,-.58],[-.52,-.84],[-.16,-.72],[0,-.46],[.16,-.72],[.52,-.84],[.94,-.58],[1,-.1],[.58,.46]];

function dessiner(c){
  const faces=[],traits=[],et=[],lg=[];let an=null,img=null,flux=null,mat=null;
  const T=p=>{if(!mat)return p;const[a,s,tx,ty]=mat,x=p[0]*s,y=p[1]*s;return[x*Math.cos(a)-y*Math.sin(a)+tx,x*Math.sin(a)+y*Math.cos(a)+ty]};
  const pose=(deg,s=1,tx=0,ty=0)=>{mat=[deg*D,s,tx,ty]},droit=()=>{mat=null};
  /* l : lumière de la facette, 0 (ombre) à 1 (plein feu) ; a : densité du verre */
  const face=(p,col,l=.5,a=.62)=>faces.push({p:p.map(T),c:col,l,a});
  const trait=(p,col='papier',a=.5,w=1,ferme)=>traits.push({p:p.map(T),c:col,a,w,ferme});
  const star=(x,y,t='e',col='papier')=>{const q=T([x,y]);et.push({x:q[0],y:q[1],t,c:col});return et.length-1};
  const leg=(x,y,t,cls='')=>lg.push([x,y,t,cls]);
  const lum=(m,o)=>{const dx=m[0]-o[0],dy=m[1]-o[1],d=Math.hypot(dx,dy)||1;return .5-.42*(dx/d*.5+dy/d*.86)};
  /* Pierre taillée : une couronne de facettes autour d'une table claire */
  const gemme=(p,col,k=.6,a=.62,o,table)=>{o=o||centre(p);const q=p.map(([x,y])=>[o[0]+(x-o[0])*k,o[1]+(y-o[1])*k]),n=p.length;
    p.forEach((s,i)=>{const j=(i+1)%n;face([s,p[j],q[j],q[i]],col,lum(centre([s,p[j]]),o),a)});face(q,table||col,.62,a);return q};
  /* Éventail de facettes autour d'un centre */
  const eventail=(p,col,o,a=.62)=>{o=o||centre(p);p.forEach((s,i)=>{const q=p[(i+1)%p.length];face([o,s,q],col,lum(centre([s,q]),o)+(i%2?.08:-.08),a)})};
  const anneau=(cx,cy,R,r,n,col,a=.62)=>{const A=ngone(cx,cy,R,n),B=ngone(cx,cy,r,n);A.forEach((s,i)=>{const j=(i+1)%n;face([s,A[j],B[j],B[i]],typeof col==='function'?col(i):col,lum(centre([s,A[j]]),[cx,cy]),a)})};
  const etoile=(cx,cy,R,r,col,n=5,a=.85,a0=-90)=>{const p=[];for(let k=0;k<n*2;k++){const t=(a0+k*180/n)*D,q=k%2?r:R;p.push([cx+Math.cos(t)*q,cy+Math.sin(t)*q])}p.forEach((s,i)=>face([[cx,cy],s,p[(i+1)%p.length]],col,i%2?.3:.9,a))};
  const barre=(x,w,y,base,col,a=.66)=>{const b=w*.28;face([[x,y],[x+w-b,y],[x+w-b,base],[x,base]],col,.6,a);face([[x+w-b,y],[x+w,y-b*.7],[x+w,base-b*.7],[x+w-b,base]],col,.22,a);face([[x,y],[x+b,y-b*.7],[x+w,y-b*.7],[x+w-b,y]],col,.98,a)};
  const perso=(x,y,s,col)=>{gemme(ngone(x,y-.3*s,.2*s,8,-112.5),col,.55,.72);const b=[[-.4,.42],[-.36,.14],[-.16,-.02],[.16,-.02],[.36,.14],[.4,.42]].map(([u,v])=>[x+u*s,y+v*s]);gemme(b,col,.5,.66,[x,y+.24*s]);return star(x,y-.5*s,'e',col)};
  const coeur=(x,y,s,col,a=.74)=>{const p=COEUR.map(([u,v])=>[x+u*s,y+v*s]);gemme(p,col,.52,a,[x,y-.02*s]);return p};
  const bulle=(x0,y0,x1,y1,q,col)=>{const p=rect(x0,y0,x1,y1,.12);face(q,col,.35,.62);gemme(p,col,.82,.5)};

  switch(c.forme){
  case 'leboncoin':{ // un cadran de diffusion : l'aiguille dépasse l'objectif contractuel
    const o=[0,.42],P=(r,a)=>[o[0]+Math.cos(a*D)*r,o[1]+Math.sin(a*D)*r];
    for(let k=0;k<10;k++){const a=181+18*k,b=a+16,m=(a+b)/2,or=k>=8;
      face([P(1,a),P(1,m),P(.84,m),P(.84,a)],or?'or':'corail',or?.95:.3+k*.07,or?.85:.34+k*.05);face([P(1,m),P(1,b),P(.84,b),P(.84,m)],or?'or':'corail',or?.8:.22+k*.07,or?.85:.34+k*.05);
      face([P(.82,a),P(.82,m),P(.82,b),P(.62,b),P(.62,m),P(.62,a)],or?'or':'corail',or?.55:.12+k*.06,or?.7:.28+k*.045)}
    trait(arc(o[0],o[1],.5,.5,180,360,24),'papier',.28,.8);for(let k=0;k<21;k++){const q=P(.5,180+9*k);star(q[0],q[1],'d',k>16?'or':'corail')}
    const ai=180+18*9.1,tip=P(.9,ai),n1=P(.085,ai-90),n2=P(.085,ai+90);face([o,n1,tip],'papier',1,.9);face([o,n2,tip],'papier',.45,.8);
    gemme(ngone(o[0],o[1],.15,8,22.5),'corail',.5,.9);
    const ob=star(...P(1.13,324),'e','or'),t=star(tip[0],tip[1],'e','papier'),g=star(...P(1,181),'p'),h=star(...P(1,270),'p'),d=star(...P(1,359),'p','or');star(...P(1,225),'p');
    leg(...P(1.3,322),'Objectif','v');leg(0,.74,'Diffusion de plus de 20 campagnes','v');leg(0,1.04,'Objectifs contractuels atteints et dépassés','g');an=[t,ob,h,g];flux=arc(o[0],o[1],.92,.92,181,ai,24).map(T);break}
  case 'kpn':{ // une loupe sur le classement : les articles montent au premier rang
    const o=[-.2,-.2];pose(0);face([[.3,.42],[.42,.3],[.98,.86],[.86,.98]],'or',.5,.8);face([[.42,.3],[.36,.36],[.92,.92],[.98,.86]],'or',.95,.55);face([[.24,.34],[.34,.24],[.46,.36],[.36,.46]],'papier',.8,.8);droit();
    face(ngone(o[0],o[1],.6,16),'azur',.35,.2);face([[-.62,-.5],[-.3,-.78],[.02,-.74],[-.7,-.1]],'papier',.9,.13);
    barre(-.6,.22,.0,.2,'corail',.6);barre(-.32,.22,-.2,.2,'corail',.72);barre(-.04,.22,-.38,.2,'or',.9);trait([[-.68,.2],[.28,.2]],'papier',.6);
    anneau(o[0],o[1],.76,.6,16,'corail',.78);etoile(.08,-.56,.17,.075,'or');
    const s=star(.08,-.56,'e','or'),a=star(-.47,-.05,'p'),b=star(-.19,-.25,'p'),m=star(.92,.92,'e','papier');star(-.2,-.96,'p');star(-.96,-.2,'p');star(.56,-.2,'p');star(-.74,.34,'p');
    leg(-.15,-1.16,'Top 10 Google · tests A/B','v');leg(0,1.16,'Plus de 10 articles en première page · CTR +9,5 %','g');an=[s,b,a,m];flux=[[-.5,-.02],[-.2,-.24],[.08,-.5]];break}
  case 'engoo':{ // la courbe des vues qui s'envole de l'écran, un cœur au sommet
    face(rect(-.98,-.3,.5,.92,.07),'papier',.4,.13);face([[-.91,-.3],[.43,-.3],[.5,-.23],[.5,-.1],[-.98,-.1],[-.98,-.23]],'corail',.6,.6);trait(rect(-.98,-.3,.5,.92,.07),'papier',.65,1.1,true);
    [-.86,-.76,-.66].forEach((x,k)=>star(x,-.2,'d',['papier','or','papier'][k]));
    const cv=[[-.88,.74],[-.62,.68],[-.36,.55],[-.1,.36],[.16,.1],[.36,-.16]];
    cv.slice(0,-1).forEach((p,k)=>face([p,cv[k+1],[cv[k+1][0],.82],[p[0],.82]],k>3?'or':'corail',.35+k*.13,.4+k*.1));
    [.15,.4,.62].forEach(y=>trait([[-.9,y],[.42,y]],'papier',.14,.7));
    trait([...cv,[.5,-.34],[.6,-.5]],'or',1,2.2);coeur(.64,-.66,.36,'rose',.88);
    const i=cv.map(p=>star(p[0],p[1],'p','or')),h=star(.52,-.82,'e','papier');star(-.98,.92,'p');star(.5,.92,'p');
    leg(-.28,-.98,'+93,3 % de vues','v');leg(-.1,1.16,'Contenus Rednote et tableaux de bord Excel','g');an=[i[1],h,i[3],i[4]];flux=[...cv,[.5,-.34],[.64,-.6]];break}
  case 'enseignement':{ // une liste de contrôle : 9 cours coordonnés, 9 cases cochées
    gemme(rect(-.76,-.82,.76,.98,.1),'corail',.9,.5,[0,.08],'papier');faces[faces.length-1].a=.1;faces[faces.length-1].l=.3;
    face([[-.34,-.72],[-.28,-.94],[.28,-.94],[.34,-.72]],'or',.7,.9);face([[-.14,-.94],[-.08,-1.06],[.08,-1.06],[.14,-.94]],'or',1,.9);
    const s=[],ro=['corail','or','rose'];for(let r=0;r<3;r++)for(let k=0;k<3;k++){const x=-.42+k*.42,y=-.38+r*.43;gemme(rect(x-.17,y-.17,x+.17,y+.17,.04),ro[r],.72,.72);trait([[x-.08,y],[x-.02,y+.07],[x+.1,y-.08]],'papier',1,2.2);if(r===k)s.push(star(x+.17,y-.17,'e',ro[r]))}
    [[-.76,-.72],[.76,-.72],[.76,.88],[-.76,.88]].forEach(p=>star(p[0],p[1],'p'));star(0,-1.06,'p','or');
    leg(0,1.22,'Coordination de 9 cours et de leurs événements','g');an=s;break}
  case 'recherche':{ // un tableau de présentation sur chevalet : synthèses et visualisations
    [[-.42,-.66],[.42,.66],[0,0]].forEach(([a,b],k)=>{face([[a-.04,.42],[a+.04,.42],[b+.04,1.02],[b-.04,1.02]],'or',k?.4:.75,.7)});
    gemme(rect(-.98,-.82,.98,.44,.05),'corail',.92,.66,[0,-.19],'papier');faces[faces.length-1].a=.1;faces[faces.length-1].l=.3;face(rect(-1.04,-.92,1.04,-.8,.03),'or',.85,.8);
    barre(-.78,.2,.0,.28,'azur',.72);barre(-.52,.2,-.24,.28,'corail',.78);barre(-.26,.2,-.46,.28,'or',.86);trait([[-.84,.28],[.0,.28]],'papier',.6);
    const o=[.5,-.16];[[20,140,'corail'],[140,210,'rose'],[210,270,'azur']].forEach(([a,b,k])=>{const p=arc(o[0],o[1],.34,.34,a,b,4);p.slice(0,-1).forEach((q,i)=>face([o,q,p[i+1]],k,.65-i*.1,.75))});
    const e=[.55,-.22],p=arc(e[0],e[1],.36,.36,-90,20,4);p.slice(0,-1).forEach((q,i)=>face([e,q,p[i+1]],'or',.95-i*.14,.9));
    const a=star(p[2][0],p[2][1],'e','or'),b=star(-.16,-.5,'e','papier'),d=star(-.68,-.04,'p','azur');[[-.98,.44],[.98,.44],[-.66,1.02],[.66,1.02],[-1.04,-.86],[1.04,-.86]].forEach(q=>star(q[0],q[1],'p'));
    leg(0,-1.1,'Synthèses et visualisation des données','v');leg(0,1.22,'Équipes de 3 à 4 personnes · séminaires, conférences, camps','g');an=[a,b,d];break}
  case 'sora':{ // une fusée : le lancement d'une entreprise, 5 étoiles dans la traînée pour 5 camps
    pose(28,.98,.12,-.1);
    face([[-.3,.0],[-.3,.36],[-.64,.62],[-.58,.28]],'corail',.7,.82);face([[.3,.0],[.3,.36],[.64,.62],[.58,.28]],'corail',.25,.82);
    face([[0,-1.02],[-.2,-.72],[0,-.66]],'corail',.95,.9);face([[0,-1.02],[.2,-.72],[0,-.66]],'corail',.4,.9);
    face([[-.2,-.72],[-.32,-.3],[0,-.3],[0,-.66]],'papier',.95,.7);face([[.2,-.72],[.32,-.3],[0,-.3],[0,-.66]],'papier',.45,.6);
    face([[-.32,-.3],[-.3,.36],[0,.44],[0,-.3]],'papier',.75,.62);face([[.32,-.3],[.3,.36],[0,.44],[0,-.3]],'papier',.25,.55);
    anneau(0,-.2,.2,.14,8,'or',.95);eventail(ngone(0,-.2,.14,8),'azur',[0,-.2],.95);
    face([[-.2,.4],[0,.44],[0,.92],[-.1,.66]],'or',.95,.9);face([[.2,.4],[0,.44],[0,.92],[.1,.66]],'corail',.8,.9);
    const n=star(0,-1.02,'e','papier');star(-.64,.62,'p','corail');star(.64,.62,'p','corail');star(-.32,-.3,'p');star(.32,-.3,'p');droit();
    const tr=[[-.42,.66],[-.66,.5],[-.6,.88],[-.88,.74],[-.86,1.04]].map(([x,y],k)=>star(x,y,'e',k%2?'or':'corail'));
    leg(0,-1.24,'Business plan · étude de marché · suivi financier','v');leg(0,1.3,"5 camps d'été · 3 250 € de bénéfice net",'g');an=[n,...tr];break}
  case 'aiesec':{ // un mégaphone : la campagne de recrutement, et ses ondes
    pose(-14,.98,-.06,.04);
    face([[-.42,.16],[-.2,.22],[-.14,.68],[-.34,.7]],'papier',.4,.6);face([[-.34,.7],[-.14,.68],[-.12,.78],[-.33,.8]],'corail',.6,.8);
    face([[-.86,-.2],[-.56,-.24],[-.56,.0],[-.86,.0]],'papier',.9,.72);face([[-.86,.0],[-.56,.0],[-.56,.24],[-.86,.2]],'papier',.35,.62);
    [[-.24,-.66,-.1,-.24,.95],[-.1,-.24,.06,.2,.68],[.06,.2,.24,.66,.28]].forEach(([a,A,b,B,l])=>face([[-.56,a],[.3,A],[.3,B],[-.56,b]],'or',l,.8));
    const e=ngone(.3,0,.15,14,-90,.66);gemme(e,'corail',.62,.9,[.3,0]);
    [.56,.76,.96].forEach((r,k)=>{const A=arc(.22,0,r,r,-36,36,6),B=arc(.22,0,r-.075,r-.075,-36,36,6);A.slice(0,-1).forEach((q,i)=>face([q,A[i+1],B[i+1],B[i]],k%2?'corail':'or',.9-k*.2,.8-k*.2))});
    const a=star(.3,-.66,'e','papier'),b=star(.45,0,'e','corail'),d=star(.3,.66,'e','papier');star(-.86,-.2,'p');star(-.86,.2,'p');star(-.56,-.24,'p');star(-.24,.79,'p');droit();
    leg(0,-1.02,"+53,7 % au-delà de l'objectif budgétaire",'v');leg(0,1.1,'15 volontaires · plus de 60 participants','g');an=[a,b,d];break}
  case 'guzheng':{ // un guzheng de trois quarts : 10 cordes, 8 allumées pour 80 % de membres fidélisés
    pose(-16,1.08,0,.02);const H=(u,v)=>[-1.05+2.1*u,(-.3+.08*u)+(v*(.6-.16*u))]; // u : longueur, v : largeur
    face([H(0,1),H(1,1),[1.05,.36],[-1.05,.46]],'braise',.3,.85);face([[-.8,.44],[-.68,.44],[-.72,.62],[-.8,.62]],'or',.3,.8);face([[.72,.38],[.84,.37],[.84,.54],[.76,.54]],'or',.3,.8);
    for(let k=0;k<7;k++)for(let j=0;j<2;j++)face([H(k/7,j/2),H((k+1)/7,j/2),H((k+1)/7,(j+1)/2),H(k/7,(j+1)/2)],'or',(j?.28:.5)+((k*3)%4)*.07,.5);
    face([H(0,0),H(.09,0),H(.09,1),H(0,1)],'corail',.6,.85);face([H(.92,0),H(1,0),H(1,1),H(.92,1)],'corail',.45,.85);
    const br=[];for(let k=0;k<10;k++){const v=.06+k*.098,u=.24+.5*(k/9),on=k<8,p=H(u,v);trait([H(.09,v),[p[0],p[1]-.05],H(.92,v)],on?'papier':'papier',on?.85:.22,on?1.1:.7);
      face([[p[0]-.045,p[1]+.045],[p[0],p[1]-.07],[p[0]+.045,p[1]+.045]],on?'papier':'or',on?1:.1,on?.95:.5);br.push(star(p[0],p[1]-.07,on?(k%2?'p':'e'):'d',on?'or':'papier'))}
    star(...H(0,0),'p');star(...H(1,0),'p');star(...H(0,1),'p');star(...H(1,1),'p');flux=[H(.09,.35),H(.92,.35)].map(T);droit();
    leg(0,-.86,'100 % des places pourvues à chaque recrutement','g');leg(0,.92,'8 cordes sur 10 allumées : 80 % des membres fidélisés','v');an=[br[2],br[6]];break}
  case 'restos':{ // un bol chaud et un cœur : la distribution alimentaire
    const b=arc(0,.28,.86,.66,0,180,10),o=[0,.28];b.slice(0,-1).forEach((p,i)=>face([o,p,b[i+1]],'or',i<5?.25+i*.06:.5+(i-5)*.09,.76));
    face([[-.3,.9],[.3,.9],[.36,1.02],[-.36,1.02]],'or',.4,.8);gemme(ngone(0,.28,.92,18,-90,.14),'papier',.82,.6,[0,.28]);
    const p=coeur(0,-.4,.58,'rose',.86);
    const a=star(p[4][0],p[4][1],'e','papier'),d=star(0,.18,'e','rose');star(p[8][0],p[8][1],'p');star(-.92,.28,'p','or');star(.92,.28,'p','or');star(-.36,1.02,'p');star(.36,1.02,'p');star(p[2][0],p[2][1],'p','rose');star(p[10][0],p[10][1],'p','rose');
    [-.76,.76].forEach(x=>trait(bezier([x,.08],[x-.12,-.1],[x,-.26]).concat(bezier([x,-.26],[x+.1,-.4],[x,-.56])),'papier',.4,1.2));
    leg(0,1.26,'Distribution alimentaire et accueil · Lyon','g');an=[a,d];break}
  case 'usr':{ // un livre ouvert : deux pages, deux cultures, une étoile qui passe de l'une à l'autre
    face([[0,-.22],[-.5,-.4],[-1.04,-.26],[-1.04,.82],[-.5,.72],[0,.92],[.5,.72],[1.04,.82],[1.04,-.26],[.5,-.4]],'braise',.35,.6);
    [[-1,'rose'],[1,'azur']].forEach(([s,k])=>{const l=s<0;face([[0,-.28],[s*.48,-.48],[s*.48,.6],[0,.8]],k,l?.4:.75,.72);face([[s*.48,-.48],[s*.96,-.36],[s*.96,.7],[s*.48,.6]],k,l?.9:.4,.72);
      [0,.18,.36].forEach((y,i)=>trait([[s*.12,-.02+y],[s*.48,-.16+y],[s*.84,-.06+y]],'papier',i?.55:.95,i?1.1:1.8))});
    trait([[0,-.28],[0,.8]],'papier',.9,1.4);const ar=bezier([-.7,-.5],[0,-1.35],[.7,-.5],14);trait(ar,'or',.55,1.1);
    const e=star(0,-.925,'e','or');etoile(0,-.925,.15,.06,'or');const a=star(-.7,-.5,'e','rose'),b=star(.7,-.5,'e','azur'),d=star(0,-.28,'p');star(0,.8,'p');star(-.96,.7,'p');star(.96,.7,'p');flux=ar;
    leg(0,-1.18,'Élèves de familles transnationales','v');leg(0,1.16,'Langue et intégration culturelle','g');an=[e,a,b,d];break}
  case 'nuit':{ // une ampoule sous un croissant de lune : une nuit pour les idées
    const o=[0,-.26],p=arc(o[0],o[1],.6,.6,128,412,16),n=p.length;face([p[0],p[n-1],[.24,.48],[-.24,.48]],'or',.5,.62);
    p.slice(0,-1).forEach((q,i)=>face([o,q,p[i+1]],'or',lum(centre([q,p[i+1]]),o)+(i%2?.1:-.06),.66));face([o,p[0],p[n-1]],'or',.55,.62);
    [['papier',.5],['rose',.62],['papier',.74]].forEach(([k,y],i)=>{face([[-.25+i*.03,y],[0,y],[0,y+.1],[-.25+i*.03,y+.1]],k,.9,.8);face([[.25-i*.03,y],[0,y],[0,y+.1],[.25-i*.03,y+.1]],k,.35,.8)});face([[-.1,.86],[.1,.86],[0,.95]],'papier',.5,.8);
    const f=[[-.14,.46],[-.2,-.16],[-.07,.02],[0,-.22],[.07,.02],[.2,-.16],[.14,.46]];trait(f,'papier',1,2);
    for(let k=0;k<9;k++){const a=(188+k*20.5)*D,w=.05,R=[.74,k%2?.9:1.0],u=[Math.cos(a),Math.sin(a)];face([[u[0]*R[0]-u[1]*w,o[1]+u[1]*R[0]+u[0]*w],[u[0]*R[1],o[1]+u[1]*R[1]],[u[0]*R[0]+u[1]*w,o[1]+u[1]*R[0]-u[0]*w]],k%2?'rose':'or',.9,.8)}
    const s=star(0,-.22,'e','papier'),a=star(-.2,-.16,'p'),b=star(.2,-.16,'p');star(-.6,-.26,'p','or');star(.6,-.26,'p','or');star(-.25,.5,'p');star(.25,.5,'p');star(0,.95,'p');
    leg(0,-1.42,'Durabilité · en français et en chinois','v');leg(0,1.16,'Plus de 350 participants','g');an=[s,a,b];flux=f;break}
  case 'compagnonnage':{ // deux bulles de conversation qui se répondent
    bulle(-1.02,-.84,.34,.06,[[-.72,.02],[-.34,.02],[-.78,.36]],'azur');bulle(-.34,-.1,1.02,.78,[[.34,.74],[.72,.74],[.78,1.08]],'rose');
    const a=[-.64,-.34,-.04].map(x=>star(x,-.42,'e','papier')),b=[.06,.36,.66].map(x=>star(x,.36,'e','papier'));
    [[-.9,-.84],[.22,-.84],[-1.02,-.06],[-.78,.36]].forEach(p=>star(p[0],p[1],'p','azur'));[[.9,-.1],[1.02,.66],[.78,1.08],[-.22,.78]].forEach(p=>star(p[0],p[1],'p','rose'));
    leg(-.34,-1.04,'Étudiants américains','v');leg(0,1.32,'Immersion linguistique et culturelle','g');an=[a[1],b[1]];break}
  case 'buddy':{ // trois étudiants en échange, et celle qui les accompagne
    const t=[[-.7,-.16,'France','azur'],[0,-.42,'États-Unis','or'],[.7,-.16,'Corée du Sud','jade']].map(([x,y,n,k])=>{const h=perso(x,y,.86,k);leg(x,y-.66,n,'v');return h});
    const moi=perso(0,.5,1.2,'rose');[[-.48,.98],[.48,.98]].forEach(p=>star(p[0],p[1],'p','rose'));
    leg(0,1.22,'3 étudiants en échange accompagnés','g');an=[moi,...t];break}
  case 'emlyon':{ // un lion de face, couronné : Lyon
    pose(0,.8,0,.2);const mir=p=>p.map(([x,y])=>[-x,y]),tour=p=>[...p,...mir(p.slice(1,-1)).reverse()];
    const cri=tour([[0,-1],[.34,-.84],[.66,-.94],[.78,-.52],[1.04,-.18],[.86,.26],[.96,.64],[.56,.72],[.34,1.04],[0,1.16]]),vis=tour([[0,-.58],[.42,-.46],[.54,.02],[.34,.5],[0,.72]]),nv=vis.length;
    const pres=m=>{let b=0,d=9;vis.forEach((v,i)=>{const e=Math.hypot(v[0]-m[0],v[1]-m[1]);if(e<d){d=e;b=i}});return b};
    const o=[0,.05],idx=cri.map((p,i)=>pres(centre([p,cri[(i+1)%cri.length]])));
    cri.forEach((p,i)=>{const q=cri[(i+1)%cri.length],v=idx[i],w=idx[(i+1)%cri.length];face([p,q,vis[v]],i%2?'corail':'or',lum(centre([p,q]),o)+(i%2?-.06:.1),.84);if(v!==w)face([q,vis[v],vis[w]],'or',lum(q,o)-.16,.78)});
    // visage : front, joues, museau
    const F=(p,l,k='papier')=>{face(p,k,l,.72);face(mir(p),k,l*.72,.72)};
    F([[0,-.58],[.42,-.46],[.12,-.12],[0,-.2]],.85,'or');F([[.42,-.46],[.54,.02],[.12,-.12]],.62,'or');F([[.54,.02],[.34,.5],[.2,.2],[.12,-.12]],.5,'or');F([[0,-.2],[.12,-.12],[.2,.2],[0,.2]],.95);F([[.2,.2],[.34,.5],[0,.72],[0,.2]],.8);
    trait([[-.46,-.28],[-.12,-.11]],'papier',.95,1.8);trait([[.46,-.28],[.12,-.11]],'papier',.95,1.8);
    [[-1],[1]].forEach(([s])=>face([[s*.16,-.02],[s*.3,-.12],[s*.42,-.06],[s*.28,.03]],'azur',1,1));face([[-.15,.2],[.15,.2],[0,.36]],'braise',.5,1);trait([[0,.36],[0,.46]],'braise',1,1.6);trait([[-.22,.48],[0,.46],[.22,.48]],'braise',1,1.6);
    const C=[[-.34,-1.02],[-.4,-1.36],[-.18,-1.2],[0,-1.46],[.18,-1.2],[.4,-1.36],[.34,-1.02]];[[0,1,2],[2,3,4],[4,5,6]].forEach((t,i)=>face(t.map(k=>C[k]),'corail',.9-i*.25,.95));face([C[0],C[2],C[4],C[6]],'corail',.5,.95);
    const a=star(-.28,-.05,'p','azur'),b=star(.28,-.05,'p','azur'),d=star(0,-1.46,'e','or');star(-.4,-1.36,'p','or');star(.4,-1.36,'p','or');[2,4,6,9,12,14,16].forEach(k=>star(cri[k][0],cri[k][1],'p'));droit();
    leg(0,1.34,'Master en Gestion (Programme Grande École)','g');leg(0,1.54,'GPA 4,0/4,0 · Lyon','v');an=[a,b,d];break}
  case 'nccu':{ // la fleur de prunier : cinq pétales, cinq étamines
    const e=[];for(let k=0;k<5;k++){const t=k*72-90,o=[Math.cos(t*D)*.54,Math.sin(t*D)*.54],p=[[Math.cos(t*D)*.14,Math.sin(t*D)*.14],...arc(o[0],o[1],.43,.43,t-118,t+118,8)];
      p.forEach((q,i)=>{const r=p[(i+1)%p.length];face([o,q,r],'rose',lum(centre([q,r]),[0,0])*.5+(i%2?.3:.14),.74)});star(Math.cos(t*D)*.97,Math.sin(t*D)*.97,'p','papier')}
    for(let k=0;k<15;k++){const t=(k*24-90)*D,r=k%3?.32:.42;trait([[0,0],[Math.cos(t)*r,Math.sin(t)*r]],'or',k%3?.5:1,k%3?.9:1.6);if(!(k%3))e.push(star(Math.cos(t)*r,Math.sin(t)*r,'e','or'));else star(Math.cos(t)*r,Math.sin(t)*r,'d','or')}
    gemme(ngone(0,0,.15,10),'or',.5,.95);const c0=star(0,0,'e','or');
    leg(0,1.2,'Bachelor en Français & Diplomatie','g');leg(0,1.4,'GPA 3,99/4,0 · Top 7 %','v');an=[c0,e[0],e[2],e[3]];break}
  case 'paris1':{ // le Panthéon : dôme, fronton, colonnes
    face([[-1,.9],[1,.9],[1.06,1],[-1.06,1]],'papier',.5,.66);face([[-.92,.8],[.92,.8],[1,.9],[-1,.9]],'papier',.85,.62);
    [-.74,-.445,-.15,.15,.445,.74].forEach(x=>{face([[x-.075,.34],[x,.34],[x,.8],[x-.075,.8]],'papier',.95,.72);face([[x,.34],[x+.075,.34],[x+.075,.8],[x,.8]],'azur',.35,.72)});
    face(rect(-.88,.24,.88,.34),'papier',.7,.72);face([[-.92,.24],[0,-.06],[0,.24]],'azur',.9,.72);face([[.92,.24],[0,-.06],[0,.24]],'azur',.4,.72);gemme(ngone(0,.14,.07,6),'or',.5,.95);
    for(let k=0;k<6;k++){const x=-.36+k*.12;face([[x,-.34],[x+.12,-.34],[x+.12,-.02-Math.abs(x+.06)*-.3],[x,-.02-Math.abs(x)*-.3]],k%2?'papier':'azur',.85-k*.1,.7)}
    face(rect(-.42,-.4,.42,-.33),'papier',.85,.75);
    const A=arc(0,-.4,.38,.46,180,360,6),top=[0,-.9];A.slice(0,-1).forEach((p,i)=>face([p,A[i+1],[A[i+1][0]*.25,-.86],[p[0]*.25,-.86]],'azur',.95-i*.13,.82));
    gemme(rect(-.07,-1.0,.07,-.86),'or',.5,.9);face([[-.08,-1.0],[.08,-1.0],[0,-1.14]],'or',.9,.95);
    const f=star(0,-1.16,'e','or'),d=star(-.38,-.4,'p'),h=star(0,-.06,'e','papier');star(.38,-.4,'p');star(-.92,.24,'p');star(.92,.24,'p');star(-1.06,1,'p');star(1.06,1,'p');
    leg(0,1.22,"Programme d'Échange en Science Politique",'g');leg(0,1.42,'01/2024 – 06/2024 · Paris','v');an=[f,d,h];break}
  case 'grappes':{ // un objet par domaine ; sur l'orbite, une étoile par sous-catégorie et un point par compétence
    const gr=c.groupes,n=gr.length,tips=[];pose(0,.84);
    if(c.id==='c-mkt'){ // une cible : la stratégie marketing
      anneau(0,0,.92,.7,20,'lilas',.72);anneau(0,0,.7,.46,20,'papier',.5);anneau(0,0,.46,.22,16,'lilas',.85);gemme(ngone(0,0,.22,10),'corail',.5,.95);
      face([[0,0],[.66,-.72],[.72,-.66]],'or',.9,1);face([[.6,-.62],[.62,-.94],[.94,-1.2],[.9,-.92]],'or',.95,.9);face([[.6,-.62],[.9,-.92],[1.2,-.94],[.92,-.6]],'or',.4,.9);tips.push(star(0,0,'e','papier'))}
    else if(c.id==='c-data'){ // des barres et leur courbe
      [['azur',.34],['jade',.08],['lilas',-.2],['or',-.56]].forEach(([k,y],i)=>{barre(-.84+i*.43,.34,y,.78,k,.78);tips.push(star(-.84+i*.43+.17,y-.16,'p',k))});trait([[-.96,.78],[.94,.78]],'papier',.8,1.4);
      flux=[[-.67,.18],[-.24,-.08],[.19,-.36],[.62,-.72]].map(T);trait([[-.67,.18],[-.24,-.08],[.19,-.36],[.62,-.72]],'papier',.9,1.6)}
    else if(c.id==='c-crea'){ // une palette et son pinceau
      const p=arc(0,.08,.94,.76,20,330,16).concat([[.52,.06],[.62,.3]]);gemme(p,'papier',.9,.34,[-.1,.1],'lilas');faces[faces.length-1].a=.3;
      [[-.56,.26,'rose'],[-.56,-.16,'or'],[-.2,-.42,'jade'],[.22,-.42,'azur'],[-.2,.52,'corail']].forEach(([x,y,k])=>{gemme(ngone(x,y,.17,8,22.5),k,.5,.95);tips.push(star(x-.06,y-.07,'p','papier'))});
      face([[.94,-1.02],[1.04,-.92],[.34,.02],[.24,-.06]],'or',.75,.95);face([[.24,-.06],[.34,.02],[.24,.14],[.14,.06]],'papier',.9,.95);face([[.14,.06],[.24,.14],[.0,.34]],'corail',.7,1)}
    else if(c.id==='c-ia'){ // une étincelle, et le chevron du code
      etoile(-.1,-.08,.92,.2,'lilas',4,.9);etoile(.66,-.68,.32,.07,'or',4,.95);etoile(-.72,.66,.24,.055,'azur',4,.95);
      tips.push(star(-.1,-.08,'e','papier'));star(.66,-.68,'p','or');trait([[.48,.5],[.34,.64],[.48,.78]],'jade',1,2.4);trait([[.62,.82],[.72,.46]],'jade',1,2.4);trait([[.86,.5],[1.0,.64],[.86,.78]],'jade',1,2.4)}
    else if(c.id==='c-bur'){ // un classeur et ses documents
      face([[-.84,-.48],[-.28,-.48],[-.16,-.32],[.84,-.32],[.84,.74],[-.84,.74]],'or',.3,.72);
      face([[-.58,-.82],[.3,-.82],[.3,.4],[-.58,.4]],'papier',.95,.72);face([[.12,-.66],[.62,-.56],[.5,.4],[-.0,.4]],'azur',.6,.72);[-.62,-.46,-.3].forEach((y,i)=>trait([[-.44,y],[i===2?-.14:.02,y]],i?'lilas':'corail',1,2));
      face([[-.96,-.08],[0,-.08],[-.0,.78],[-.84,.78]],'or',.9,.8);face([[0,-.08],[.96,-.08],[.84,.78],[0,.78]],'or',.5,.8);gemme(ngone(0,.34,.13,6),'lilas',.5,.95);
      tips.push(star(-.58,-.82,'e','papier'),star(0,.34,'p','lilas'));star(-.96,-.08,'p');star(.96,-.08,'p')}
    droit();trait(ngone(0,0,1.12,72),'lilas',.26,.8,true);
    gr.forEach(([nom,liste],k)=>{const it=decouper(liste),a=-90+360*k/n+(n===1?0:n===2?90:0),u=Math.cos(a*D),v=Math.sin(a*D);tips.push(star(u*1.12,v*1.12,'e','lilas'));
      it.forEach((_,j)=>{const b=(a+(j+1)*Math.min(5.5,300/n/(it.length+1)))*D;star(Math.cos(b)*1.12,Math.sin(b)*1.12,'d','papier')});
      const bas=n===2;leg(bas?u*1.0:u*1.5,bas?1.02:v*1.36,nom,'w')});
    leg(0,n>2?1.66:1.36,`${c.chiffre} ${c.legende}`,'g');an=tips;break}
  case 'langues':{ // quatre bulles, quatre langues
    const Q=[[-.54,-.52,'rose',-1],[.54,-.52,'azur',1],[-.54,.44,'jade',-1],[.54,.44,'or',1]];
    an=c.groupes.map((g,k)=>{const[x,y,col,s]=Q[k];bulle(x-.48,y-.36,x+.48,y+.28,[[x+s*.06,y+.24],[x+s*.32,y+.24],[x+s*.34,y+.46]],col);leg(x,y-.04,g[0]+' · '+g[1],'w clair');star(x+s*.34,y+.46,'p',col);return star(x+s*.36,y-.36,'e',col)});
    leg(0,1.16,'4 langues de travail','g');break}
  case 'oeuvre':{ // l'œuvre dans un cadre de verre, quatre étoiles aux angles
    let h=.82,w=h*c.ratio;if(w>1.26){w=1.26;h=w/c.ratio}const col=(c.cat||'').startsWith('Cr')?'or':'jade',e=.075,A=rect(-w-e,-h-e,w+e,h+e),B=rect(-w,-h,w,h);
    A.forEach((p,i)=>face([p,A[(i+1)%4],B[(i+1)%4],B[i]],col,[.95,.45,.25,.7][i],.8));img={x:-w,y:-h,w:2*w,h:2*h,src:c.image};
    an=A.map(p=>star(p[0],p[1],'e',col));if(c.chiffre)leg(0,-h-.3,`${c.chiffre} ${c.legende}`,'v');leg(0,h+.34,c.titre,'g');break}
  case 'sephora':{ // matrice de portefeuille : un point pour 100 produits
    an=[];[['Hidden Gems',1801,-1,-1,'azur'],['Hero',2307,1,-1,'or'],['Underperformers',2293,-1,1,'lilas'],['Risk',1815,1,1,'corail']].forEach(([n,k2,sx,sy,k])=>{
      const cx=sx*.6,cy=sy*.45-.02,x0=sx<0?-1.17:.03,y0=sy<0?-.87:.03;gemme(rect(x0,y0,x0+1.14,y0+.84,.05),k,.9,n==='Hero'?.5:.3);
      const m=Math.round(k2/100);for(let j=0;j<m;j++){const a=j*2.4,r=.066*Math.sqrt(j);star(cx+Math.cos(a)*r*1.35,cy-.06+Math.sin(a)*r,j?'d':'e',k);if(!j)an.push(et.length-1)}
      leg(cx,cy+.37,`${n} · ${window.nb(k2.toLocaleString('fr-FR'))}`,'clair')});
    leg(0,1.02,'Traction (avis) →');leg(-1.42,-.02,'Note ↑');leg(0,-1.1,'8 494 produits, un point pour 100','g');break}
  case 'soleil':{ // l'étoile centrale de l'univers
    etoile(0,0,1.0,.3,'corail',8,.7,-67.5);etoile(0,0,.78,.3,'or',8,.9);gemme(ngone(0,0,.3,8),'papier',.5,.95);star(0,0,'e','papier');break}
  case 'contact':{ // un avion de papier qui prend son envol
    const N=[.98,-.72],A=[-.92,-.2],B=[-.2,.14],C=[-.08,.72],E=[.1,.28],F=[.5,.62];
    face([N,A,B],'papier',.98,.82);face([N,B,C],'corail',.3,.85);face([N,C,E],'corail',.6,.9);face([N,E,F],'papier',.55,.74);trait([N,B],'papier',.9,1.2);
    const ar=bezier([-1.2,1.0],[-.9,.3],[-.3,.42],14);trait(ar,'or',.5,1.2);flux=ar;
    const s=star(...N,'e','papier'),a=star(...A,'e','corail'),b=star(...B,'p'),d=star(...C,'p','corail'),f=star(...F,'e','corail');[1,4,7,10].forEach(k=>star(ar[k][0],ar[k][1],'d','or'));
    leg(0,1.24,'Disponible à partir de 01/2027 · Paris','g');an=[s,a,f,d,b];break}
  }
  // Squelette : l'arbre le plus court entre les étoiles, tracé avant que le verre ne s'allume
  const S=et.map((e,i)=>i).filter(i=>et[i].t!=='d'),dans=S.slice(0,1),reste=S.slice(1),ar=[];
  while(reste.length){let b=[9,0,0];dans.forEach(i=>reste.forEach((j,k)=>{const d=Math.hypot(et[i].x-et[j].x,et[i].y-et[j].y);if(d<b[0])b=[d,i,k]}));const j=reste.splice(b[2],1)[0];ar.push([b[1],j]);dans.push(j)}
  return{faces,traits,et,ar,lg,an:(an||[]).filter(i=>i!==undefined),img,flux};
}

/* Le vitrail est peint une seule fois dans une petite image, puis simplement recopié à chaque trame */
const E=1.55;
const teinte=(c,l)=>{const t=l>.5?(l-.5)*.9:0,o=l<.5?.55+l*.9:1;return c.map(v=>Math.round((v+(255-v)*t)*o)).join(',')};
function vitrail(f,R,dpr){
  const r=R*dpr,n=Math.max(2,Math.ceil(2*E*r)),cv=document.createElement('canvas');cv.width=cv.height=n;const g=cv.getContext('2d');
  const X=x=>n/2+x*r,chem=(p,ferme)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(X(q[0]),X(q[1])):g.moveTo(X(q[0]),X(q[1])));if(ferme)g.closePath()};
  g.lineJoin=g.lineCap='round';const u=Math.max(.55,Math.min(1.25,R/130))*dpr;
  f.faces.forEach(s=>{const l=Math.max(0,Math.min(1,s.l)),c=teinte(VERRE[s.c]||VERRE.papier,l),ys=s.p.map(q=>X(q[1])),xs=s.p.map(q=>X(q[0]));
    const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),gr=g.createLinearGradient(x0,y0,x0+(x1-x0)*.5,y1+.01),a=s.a*(.74+.44*l);
    gr.addColorStop(0,`rgba(${c},${Math.min(1,a*1.12)})`);gr.addColorStop(1,`rgba(${c},${a*.74})`);
    g.fillStyle=gr;chem(s.p,true);g.fill();g.strokeStyle=`rgba(${teinte(VERRE[s.c]||VERRE.papier,.95)},${.2+.34*s.a})`;g.lineWidth=.75*u;g.stroke()});
  f.traits.forEach(t=>{if(!t.a)return;g.strokeStyle=`rgba(${rgb(t.c)},${t.a})`;g.lineWidth=t.w*u;chem(t.p,t.ferme);g.stroke()});
  // halo : la même image, très réduite puis agrandie (flou peu coûteux, tous navigateurs)
  const m=Math.max(8,Math.round(n/Math.max(6,R/7)/dpr*1)),p1=document.createElement('canvas');p1.width=p1.height=m;const g1=p1.getContext('2d');g1.imageSmoothingQuality='high';g1.drawImage(cv,0,0,m,m);
  g.globalCompositeOperation='destination-over';g.globalAlpha=.55;g.imageSmoothingQuality='high';g.drawImage(p1,0,0,n,n);
  return cv;
}
/* Étoiles pré-dessinées : e éclat à quatre branches, p point, d poussière */
const cacheE={};
function astre(t,col){
  const k=t+col;if(cacheE[k])return cacheE[k];const n=128,cv=document.createElement('canvas');cv.width=cv.height=n;const g=cv.getContext('2d'),c=rgb(col),o=n/2;
  const gr=g.createRadialGradient(o,o,0,o,o,o*(t==='d'?.5:.9));gr.addColorStop(0,`rgba(${c},${t==='d'?.5:.6})`);gr.addColorStop(.25,`rgba(${c},.2)`);gr.addColorStop(1,`rgba(${c},0)`);g.fillStyle=gr;g.fillRect(0,0,n,n);
  if(t==='e'){const br=(L,w)=>{g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?w:L;g[i?'lineTo':'moveTo'](o+Math.cos(a)*q,o+Math.sin(a)*q)}g.closePath();g.fill()};g.fillStyle=`rgba(${c},.95)`;br(o*.92,o*.1);g.fillStyle='rgba(255,253,246,1)';br(o*.56,o*.085)}
  g.fillStyle=t==='d'?`rgba(${c},1)`:'rgba(255,253,246,1)';g.beginPath();g.arc(o,o,o*(t==='e'?.1:t==='p'?.2:.24),0,6.2832);g.fill();
  return cacheE[k]=cv;
}
/* Une galaxie : autant de bras que d'entrées, une étoile au bout de chaque bras */
function galaxie(n,col,graine,R,dpr,serre){
  const N=Math.ceil(R*2.7*dpr),cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d'),o=N/2,r=R*dpr,c=rgb(col);let s=graine;const rnd=()=>{s=(s*16807)%2147483647;return(s-1)/2147483646};
  const hal=(x,y,q,a,cc=c)=>{const gr=g.createRadialGradient(x,y,0,x,y,q);gr.addColorStop(0,`rgba(${cc},${a})`);gr.addColorStop(1,`rgba(${cc},0)`);g.fillStyle=gr;g.fillRect(x-q,y-q,q*2,q*2)};
  hal(o,o,r*1.3,.3);const pt=(t,b,d)=>{const a=b*6.2832/n+t*serre+d,q=r*(.14+.94*t);return[o+Math.cos(a)*q,o+Math.sin(a)*q]};
  for(let b=0;b<n;b++)for(let k=0;k<26;k++){const t=k/26,[x,y]=pt(t,b,0);hal(x,y,r*(.2-.09*t),.13*(1-t*.55))}
  const m=Math.round(Math.min(2600,900+R*14));for(let k=0;k<m;k++){const t=Math.pow(rnd(),.8),[x,y]=pt(t,k%n,(rnd()+rnd()+rnd()-1.5)*(.62-.2*t)*Math.min(1,5/n)),l=rnd(),q=(l>.96?1.5:l>.7?.95:.6)*dpr;g.fillStyle=`rgba(${l>.55?c:'255,250,240'},${.25+.7*rnd()*(1-t*.3)})`;g.fillRect(x,y,q,q)}
  hal(o,o,r*.42,.85);hal(o,o,r*.2,1,'255,250,240');
  const bouts=[];for(let b=0;b<n;b++){const a=b*6.2832/n+serre;bouts.push([a,1.08])}
  return{cv,bouts};
}
window.FIGURES={dessiner,vitrail,astre,galaxie,rgb,TONS,E};
})();
