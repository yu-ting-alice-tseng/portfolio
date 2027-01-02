// Portfolio : chaque graphique est dessiné par les étoiles du ciel, à partir des vraies données (etoiles.js et textes des études)
// Une figure rend : p = étoiles [x, y, taille, éclat, or ?], l = traits [x1, y1, x2, y2, or ?], t = repères, n = comment lire
{
const D=window.ETOILES;
let gr=1;const al=()=>(gr=gr*16807%2147483647)/2147483647,ga=()=>(al()+al()+al()-1.5)/1.5;
const TX={
fr:{pct:v=>v.toLocaleString('fr-FR',{maximumFractionDigits:2})+' %',usd:v=>v.toLocaleString('fr-FR',{minimumFractionDigits:v%1?2:0})+' $',nb:v=>v.toLocaleString('fr-FR'),
 reprise:'Je reprends le compte',vues:'vues',jours:['lun.','mar.','mer.','jeu.','ven.','sam.','dim.'],avant:'Semaine précédente',semaine:'Semaine du rapport',
 nCourbe:k=>`Une étoile vive par jour : plus elle est haute, plus le compte a été vu. Dans la poussière, une étoile pour ${k} vues.`,nSemaine:k=>`Semaine du 27/01/2025 au 02/02/2025, en doré. Une étoile pour ${k} vues.`,
 camp:['15 volontaires recrutés','Plus de 60 participants'],nCamp:'Une étoile par personne : les volontaires au centre, les participants autour.',
 ileC:["16,63 % d'enfants","+24,16 % d'élèves"],ile:["16,63 % d'enfants, la part la plus forte des six marchés",'+24,16 % d\'élèves en 1re année depuis 2016 – 2017'],nIle:'Six marchés comparés, deux villes choisies. Part des 0 – 14 ans, fin 2021.',
 amas:['80 membres sur 100 restent','20 partent'],nAmas:'Une étoile pour 1 % des membres.',
 seg:['Hero','Hidden Gems','Risk','Underperformers'],prod:'produits',note:'note',axes:['Peu d\'avis',"Beaucoup d'avis"],nSeg:k=>`Une étoile pour ${k} produits. Vers le haut, la note ; vers la droite, le nombre d'avis.`,
 cat:['Maquillage','Cheveux','Soins','Parfums'],nPrix:k=>`Plus une galaxie est haute, plus le prix moyen est élevé. Une étoile pour ${k} produits ; en pourcentage, la part du catalogue.`,
 parts:['Part des produits','Part des avis'],nParts:'Chaque trait relie le poids d\'une catégorie dans le catalogue à son poids dans les avis.',
 themes:['Hydratation','Irritation','Prix'],tous:['Tous les avis','Avis sous 4 étoiles'],nThemes:'Part des avis citant chaque thème, soins de la peau.',
 cli:['Revenu →','Dépense premium ↑'],nCli:k=>(k>1?`Une étoile pour ${k} clients.`:'Une étoile par client.')+' Vers la droite, le revenu ; vers le haut, la dépense premium.',
 tri:['2 058 clients gardés','182 doublons écartés'],nTri:k=>k>1?`Une étoile pour ${k} lignes du fichier.`:'Une étoile par ligne du fichier.',
 tr:['revenus les plus bas','','','revenus les plus élevés'],can:['Omnicanaux','Surtout en magasin','Surtout à distance'],nCan:k=>k>1?`Une étoile pour ${k} clients.`:'Une étoile par client.',
 campagne:'Campagne',nCampagnes:k=>k>1?`Une étoile pour ${k} réponses positives.`:'Une étoile par réponse positive.'},
en:{pct:v=>v.toLocaleString('en-GB',{maximumFractionDigits:2})+'%',usd:v=>'$'+v.toLocaleString('en-GB',{minimumFractionDigits:v%1?2:0}),nb:v=>v.toLocaleString('en-GB'),
 reprise:'I take over the account',vues:'views',jours:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],avant:'Previous week',semaine:'Week of the report',
 nCourbe:k=>`One bright star per day: the higher it sits, the more views the account had. In the dust, one star for ${k} views.`,nSemaine:k=>`Week of 27/01/2025 to 02/02/2025, in gold. One star for ${k} views.`,
 camp:['15 volunteers recruited','More than 60 participants'],nCamp:'One star per person: volunteers at the centre, participants around them.',
 ileC:['16.63% children','+24.16% pupils'],ile:['16.63% children, the highest share of the six markets','+24.16% first-grade pupils since 2016 – 2017'],nIle:'Six markets compared, two cities chosen. Share of ages 0 – 14, end of 2021.',
 amas:['80 members out of 100 stay','20 leave'],nAmas:'One star for 1% of members.',
 seg:['Hero','Hidden Gems','Risk','Underperformers'],prod:'products',note:'rating',axes:['Few reviews','Many reviews'],nSeg:k=>`One star for ${k} products. Upwards, the rating; to the right, the number of reviews.`,
 cat:['Makeup','Hair','Skincare','Fragrance'],nPrix:k=>`The higher the galaxy, the higher the average price. One star for ${k} products; percentages show the share of the catalogue.`,
 parts:['Share of products','Share of reviews'],nParts:"Each line links a category's weight in the catalogue to its weight in reviews.",
 themes:['Hydration','Irritation','Price'],tous:['All reviews','Reviews under 4 stars'],nThemes:'Share of reviews mentioning each theme, skincare.',
 cli:['Income →','Premium spend ↑'],nCli:k=>(k>1?`One star for ${k} customers.`:'One star per customer.')+' To the right, income; upwards, premium spend.',
 tri:['2,058 customers kept','182 duplicates removed'],nTri:k=>k>1?`One star for ${k} rows of the file.`:'One star per row of the file.',
 tr:['lowest incomes','','','highest incomes'],can:['Omni-channel','Mostly in store','Mostly remote'],nCan:k=>k>1?`One star for ${k} customers.`:'One star per customer.',
 campagne:'Campaign',nCampagnes:k=>k>1?`One star for ${k} positive responses.`:'One star per positive response.'}};
// Amas rond d'étoiles, plus dense au centre
const amas=(p,cx,cy,r,n,o,or,plat=1)=>{for(let i=0;i<n;i++){const a=al()*6.28,q=Math.pow(al(),.72)*r;p.push([cx+Math.cos(a)*q,cy+Math.sin(a)*q*plat,.55+al()*.7,o*(.45+al()*.55),or])}};
// Assez d'étoiles pour tout montrer ? sinon une étoile pour k
const pas=(total,N,choix)=>choix.find(k=>total/k<=N)||choix[choix.length-1];
const nuageSeph=(z,L,vif)=>{const k=z.N>2100?4:6,p=[],X=a=>z.x(a/100/4.35),Y=v=>z.y((v/100-1.6)/3.4);
 D.sephora.forEach((s,j)=>{const on=!vif||vif.includes(j);for(let i=0;i<s.length/2;i++)if(k==4||i%3)p.push([X(s[2*i]),Y(s[2*i+1])+ga()*2,on?1.15:.7,on?(.6+al()*.4):.28,vif&&on])});
 const mx=X(208.6),my=Y(429);return{p,l:[[mx,z.y(1),mx,z.y(.06)],[z.x(0),my,z.x(1),my]],X,Y,mx,my,k}};
const segTxt=(L,j,note)=>[L.seg[j],L.nb([2307,1801,1815,2293][j])+' '+L.prod+(note?', '+L.note+' '+[4.52,4.63,3.99,3.69][j].toLocaleString(L===TX.fr?'fr-FR':'en-GB'):'')];
// Traits montants ou descendants entre deux parts, poudrés d'étoiles
const pente=(z,L,rows,tetes,max,or)=>{const p=[],l=[],t=[],a=z.x(z.k?.4:.3),b=z.x(z.k?.82:.72),Y=v=>z.y(z.k?.1+.9*v/max:v/max);
 rows.forEach(([,g,d],i)=>{const o=or.includes(i),y0=Y(g),y1=Y(d);p.push([a,y0,2.7,1,o],[b,y1,2.7,1,o]);l.push([a,y0,b,y1,o]);
  const n=Math.round((g+d)*3.4*(z.k?.6:1));for(let j=0;j<n;j++){const u=al();p.push([a+(b-a)*u,y0+(y1-y0)*u+ga()*(3+(g+(d-g)*u)*.32),.5+al()*.6,.3+al()*.55,o])}});
 const range=(c,x,al)=>{const E=rows.map((r,i)=>({i,y:Y(r[c]),t:(z.k&&c>1?'':r[0]+'  ')+L.pct(r[c])})).sort((m,n)=>m.y-n.y),e=z.k?22:30;for(let k=0;k<9;k++)for(let i=1;i<E.length;i++){const d=e-(E[i].y-E[i-1].y);if(d>0){E[i].y+=d/2;E[i-1].y-=d/2}}E.forEach(q=>t.push({x,y:q.y,a:al,t:q.t,g:or.includes(q.i)}))};
 range(1,a-18,'r');range(2,b+18,'l');const yb=z.y(0)+6;t.push({x:a,y:yb,a:'c',s:tetes[0]},{x:b,y:yb,a:'c',s:tetes[1]});return{p,l,t}};
const TAIWAN=[[121.54,25.3],[121.4,25.17],[121.1,25.08],[120.95,24.85],[120.7,24.58],[120.52,24.3],[120.32,24.02],[120.15,23.72],[120.13,23.45],[120.05,23.1],[120.17,22.85],[120.3,22.55],[120.55,22.36],[120.7,22.15],[120.74,21.93],[120.85,21.9],[120.88,22.2],[121,22.55],[121.2,22.8],[121.37,23.1],[121.48,23.45],[121.62,23.85],[121.65,24.05],[121.85,24.45],[121.84,24.75],[121.93,25.01],[122,25.02],[121.75,25.17],[121.62,25.27]];
const dans=(x,y)=>{let c=false;for(let i=0,j=TAIWAN.length-1;i<TAIWAN.length;j=i++){const[a,b]=TAIWAN[i],[d,e]=TAIWAN[j];if((b>y)!=(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
const F={
 // Engoo, dashboard : courbe de lumière, comme celle d'une étoile que l'on observe chaque nuit
 courbe(z,L){const V=D.vues,n=V.length,p=[],l=[],X=i=>z.x(i/(n-1)),Y=v=>z.y(v/620),k=pas(V.reduce((a,b)=>a+b),z.N-n-40,[10,20,40]);
  V.forEach((v,i)=>{p.push([X(i),Y(v),i>=61?1.7:1.2,i>=61?1:.62,i>=61]);if(i)l.push([X(i-1),Y(V[i-1]),X(i),Y(v),i>61])});
  V.forEach((v,i)=>{const m=v/k,q=Math.floor(m)+(al()<m%1);for(let j=0;j<q;j++)p.push([X(i)+ga()*z.w/n,z.y(al()*v/620),.5+al()*.5,.22+al()*.4])});
  const d=(j,t,a)=>({x:X(j),y:Y(V[j])-(z.k?17:22),a,t:L.nb(V[j])+' '+L.vues,s:t,g:1,u:1});
  return{p,l,n:L.nCourbe(k),t:[d(117,'26/01/2025',z.k?'r':'c'),Object.assign(d(91,'31/12/2024','c'),{m:1}),{x:X(61),y:z.y(0)+8,a:'c',t:L.reprise,s:'12/2024',b:1},{x:X(0),y:z.y(0)+8,a:'l',s:'10/2024',b:1,m:1},{x:X(135),y:z.y(0)+8,a:'r',s:'02/2025',b:1}]}},
 // Engoo, rapport : quatorze jours, deux semaines côte à côte
 semaine(z,L){const V=D.vues.slice(111,125),p=[],t=[],k=pas(5111,z.N-20,[2,4,8]),X=i=>z.x((i%7+.5)/7)+(i<7?-1:1)*z.w*.029,l=[];
  V.forEach((v,i)=>{const c=i>6,y=z.y(v/640);p.push([X(i),y,c?2.5:1.6,c?1:.6,c]);for(let j=0;j<v/k;j++)p.push([X(i)+(al()-.5)*z.w*.04,z.y(al()*v/640),.6+al()*.6,(c?.5:.25)+al()*(c?.5:.3),c]);if(c&&i%7)l.push([X(i-1),z.y(V[i-1]/640),X(i),y,1]);
   if(c)t.push({x:z.x((i-6.5)/7),y:z.y(0)+8,a:'c',s:L.jours[i-7],b:1},{x:X(i),y:y-(z.k?13:18),a:'c',s:L.nb(v),g:1,m:1,u:1})});
  t.push({x:z.x(0),y:z.y(1.03),a:'l',t:L.semaine+', '+L.nb(3063)+' '+L.vues,s:L.avant+', '+L.nb(2048)+' '+L.vues,g:1,w:360,u:1});return{p,l,t,n:L.nSemaine(k)}},
 // AIESEC : 15 volontaires au centre, 60 participants en orbite
 camp(z,L){const p=[],cx=z.x(.5),cy=z.y(.52),R=Math.min(z.w*.42,z.h*.62),tr=(a,r,e)=>[cx+Math.cos(a)*r*Math.cos(-.3)-Math.sin(a)*r*e*Math.sin(-.3),cy+Math.cos(a)*r*Math.sin(-.3)+Math.sin(a)*r*e*Math.cos(-.3)],l=[];
  const C=[...Array(15)].map((_,i)=>{const a=i*2.4,r=R*.27*Math.sqrt((i+.5)/15);return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]});C.forEach(c=>p.push([...c,2.7,1,1]));
  for(let i=0;i<60;i++){const q=tr(i/60*6.283,R*(.97+ga()*.05),.6);p.push([...q,1.9,.95])}
  for(let i=0;i<Math.min(900,z.N*.5);i++){const q=tr(al()*6.283,R*(1+ga()*.13),.6);p.push([...q,.5+al()*.4,.12+al()*.35])}amas(p,cx,cy,R*.33,160,.6,1);
  return{p,l,n:L.nCamp,t:[{x:cx,y:cy+R*.33+4,a:'c',t:L.camp[0],g:1,b:1},{x:cx+(z.k?0:R*.55),y:cy-R*.74,a:'c',t:L.camp[1],u:1}]}},
 // Sora : Taïwan en étoiles, six marchés, deux villes choisies
 ile(z,L){const p=[],h=z.h*1.06,u=h/3.4,cx=z.x(z.k?.3:.42),cy=z.y(.5),X=o=>cx+(o-121.02)*u*.915,Y=a=>cy-(a-23.6)*u,l=[];
  for(let i=0;i<TAIWAN.length;i++){const a=TAIWAN[i],b=TAIWAN[(i+1)%TAIWAN.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])*(z.k?34:58));for(let j=0;j<n;j++){const q=j/n;p.push([X(a[0]+(b[0]-a[0])*q)+ga()*2.5,Y(a[1]+(b[1]-a[1])*q)+ga()*2.5,.7+al()*.7,.55+al()*.45])}}
  for(let i=0;i<Math.min(1300,z.N*.6);){const o=120+al()*2,a=21.9+al()*3.4;if(dans(o,a)){p.push([X(o),Y(a),.5+al()*.4,.1+al()*.32]);i++}}
  const H=[120.97,24.8],C=[120.68,24.15];[[121.56,25.05],[121.44,24.98],[121.28,24.97]].forEach(c=>p.push([X(c[0]),Y(c[1]),2,.85]));[H,C].forEach(c=>{p.push([X(c[0]),Y(c[1]),3.6,1,1]);amas(p,X(c[0]),Y(c[1]),u*.13,46,.9,1)});l.push([X(H[0]),Y(H[1]),X(C[0]),Y(C[1]),1]);
  const x=X(122.05)+(z.k?10:16),h1=z.k?24.3:24.5,c1=z.k?22.98:23.72,I=z.k?L.ileC:L.ile;l.push([X(H[0])+9,Y(H[1]),x-10,Y(h1),1],[X(C[0])+9,Y(C[1]),x-10,Y(c1),1]);
  return{p,l,n:L.nIle,t:[{x,y:Y(z.k?25.5:25.12),a:'l',s:'Taipei, New Taipei, Taoyuan'},{x,y:Y(h1),a:'l',t:'Hsinchu',s:I[0],g:1,w:z.k?150:250},{x,y:Y(c1),a:'l',t:'Taichung',s:I[1],g:1,w:z.k?150:250}]}},
 // Club de guzheng : un amas dont 80 étoiles sur 100 restent ensemble
 amas(z,L){const p=[],l=[],cx=z.x(.42),cy=z.y(.5),R=Math.min(z.w*.26,z.h*.42),Q=[];for(let i=0;i<80;i++){const a=i*2.39996,r=R*Math.sqrt((i+.5)/80);Q.push([cx+Math.cos(a)*r+ga()*R*.09,cy+Math.sin(a)*r+ga()*R*.09]);p.push([...Q[i],1.5+al()*.8,.95,1])}
  for(let i=0;i<20;i++){const a=-.95+i/19*1.9+ga()*.08,r=R*(1.35+al()*.85);p.push([cx+Math.cos(a)*r*1.05,cy+Math.sin(a)*r*.95,1.5,.6])}amas(p,cx,cy,R*1.12,Math.min(700,z.N*.4),.42,1);
  return{p,l,n:L.nAmas,t:[{x:cx,y:cy+R+(z.k?14:26),a:'c',t:L.amas[0],g:1,b:1},{x:z.k?z.x(1):cx+R*1.75,y:cy-R*1.02-(z.k?4:20),a:z.k?'r':'c',t:L.amas[1],u:1}]}},
 // Sephora : le nuage des produits, note et nombre d'avis
 matrice(z,L){const f=nuageSeph(z,L);return{p:f.p,l:f.l,n:L.nSeg(f.k),t:seg(z,L,f)}},
 segments(z,L){const f=nuageSeph(z,L,[1,2]);return{p:f.p,l:f.l,n:L.nSeg(f.k),t:seg(z,L,f,[1,2])}},
 prix(z,L){const p=[],l=[],t=[],k=z.N>2100?4:8,d=[[32.76,27.9],[42.79,17.2],[60.51,28.5],[87.26,16.9]];let a;d.forEach(([v,s],i)=>{const x=z.x((i+.5)/4),y=z.y(.16+v/112),R=Math.sqrt(s)*Math.min(z.w*.0205,z.h*.033),n=Math.round(8494*s/100/k);
   for(let j=0;j<n;j++){const b=j%2*Math.PI,q=.06+Math.pow(al(),.85),c=b+q*4.4+ga()*.95*(1.15-q*.6),r=q*R+ga()*R*.07;p.push([x+Math.cos(c)*r,y+Math.sin(c)*r*.62,.55+al()*.7,.4+al()*.6,i==3])}p.push([x,y,3,1,i==3]);if(a)l.push([a[0],a[1],x,y]);a=[x,y];
   t.push({x,y:y+R*.62+(z.k?6:12),a:'c',t:L.cat[i],s:L.usd(v)+(z.k?'':' · '+L.pct(s)),g:i==3,b:1})});return{p,l,t,n:L.nPrix(k)}},
 attention:(z,L)=>Object.assign(pente(z,L,[[L.cat[0],27.9,43.1],[L.cat[2],28.5,29.6],[L.cat[1],17.2,9.8],[L.cat[3],16.9,9.7]],L.parts,46,[0]),{n:L.nParts}),
 themes:(z,L)=>Object.assign(pente(z,L,[[L.themes[0],44.9,37.3],[L.themes[1],19.4,24.1],[L.themes[2],15.9,23]],L.tous,48,[1,2]),{n:L.nThemes}),
 // Maison Beauté : chaque client est une étoile
 clients(z,L){const f=nuageCli(z);return{p:f.p,l:[],n:L.nCli(f.k),t:axesCli(z,L)}},
 quartiles(z,L){const f=nuageCli(z,1),T=D.tranches.map(([a,b])=>[f.X(a),f.Y(b)]),l=[];T.forEach((q,i)=>{f.p.unshift([...q,3.8,1,1]);if(i)l.push([...T[i-1],...q,1])});
  return{p:f.p,l,n:L.nCli(f.k),t:[0,3].map(i=>({x:T[i][0],y:i?T[i][1]-(z.k?18:24):z.y(0)+10,a:i?'r':'c',t:L.usd(D.tranches[i][1]),s:L.tr[i],g:1,u:i,b:!i}))}},
 tri(z,L){const p=[],k=pas(2240,z.N,[1,2]),cx=z.x(.4),cy=z.y(.5),R=Math.min(z.w*.28,z.h*.44);amas(p,cx,cy,R,Math.round(2058/k),1,1);for(let i=0;i<182/k;i++){const a=-1.15+al()*2.3,r=R*(1.3+al()*.75);p.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r*.9,.9,.5])}
  return{p,l:[],n:L.nTri(k),t:[{x:cx,y:cy+R+14,a:'c',t:L.tri[0],g:1,b:1},{x:z.k?z.x(1):cx+R*1.72,y:cy-R*.98-(z.k?4:14),a:z.k?'r':'c',t:L.tri[1],u:1}]}},
 canaux(z,L){const p=[],t=[],l=[],k=pas(2052,z.N,[1,2]),C=[[.24,.56],[.68,.8],[.82,.24]],q=[46.6,27.7,25.5];D.canaux.forEach((n,i)=>{const x=z.x(C[i][0]),y=z.y(C[i][1]),R=Math.sqrt(n)*Math.min(z.w*.0078,z.h*.0102);amas(p,x,y,R,Math.round(n/k),1,!i);p.push([x,y,3,1,!i]);C.slice(0,i).forEach(c=>l.push([z.x(c[0]),z.y(c[1]),x,y]));t.push(z.k&&i==1?{x,y:y-R-4,a:'c',t:L.pct(q[i]),s:L.can[i],u:1}:{x,y:y+R+(z.k?4:12),a:'c',t:L.pct(q[i]),s:L.can[i],g:!i,b:1})});return{p,l,t,n:L.nCan(k)}},
 campagnes(z,L){const p=[],t=[],l=[],k=pas(931,z.N,[1]),q=[6.6,1.3,7.3,7.7,7.2,15.2];D.campagnes.forEach((n,i)=>{const o=i==5,x=z.x((i+.5)/6),y=z.y(q[i]/17);p.push([x,y,o?3.6:2.2,1,o]);for(let j=0;j<n;j++)p.push([x+ga()*z.w*.05,z.y(al()*q[i]/17),.65+al()*.6,.4+al()*.6,o]);if(i)l.push([z.x((i-.5)/6),z.y(q[i-1]/17),x,y,o]);t.push({x,y:y-(z.k?14:20),a:'c',t:L.pct(q[i]),g:o,u:1},{x,y:z.y(0)+8,a:'c',s:o?'Response':z.k?String(i+1):L.campagne+' '+(i+1),b:1})});return{p,l,t,n:L.nCampagnes(k)}},
 // Décisions ou recommandations : une constellation dont chaque étoile porte une phrase
 chemin(z,L,E){const p=[],l=[],t=[],n=E.length;let a;E.forEach(([r,f],i)=>{const x=z.k?z.x(.03):z.x([.1,.03,.13,.06][i]),y=z.y(1-(i+.3)/(n-.1)*.96);p.push([x,y,i?3:4,1,!i]);amas(p,x,y,16,24,.7,!i);if(a){l.push([...a,x,y]);for(let j=0;j<34;j++){const u=al();p.push([a[0]+(x-a[0])*u+ga()*7,a[1]+(y-a[1])*u+ga()*7,.6,.2+al()*.4])}}a=[x,y];t.push({x:x+(z.k?24:32),y:y-15,a:'l',t:r,s:f,g:!i,b:1,w:z.k?z.w*.84:Math.min(560,z.w*.72),f:1})});return{p,l,t}}
};
const seg=(z,L,f,vif)=>[0,1,2,3].filter(j=>!vif||vif.includes(j)).map(j=>{const[t,s]=segTxt(L,j,vif),d=j%2==0;return{x:d?z.x(1):z.x(0),y:j<2?z.y(1)-(z.k?16:26):z.y(.1),a:d?'r':'l',t,s,g:vif,b:j>1,u:j<2}});
const nuageCli=(z,pale)=>{const p=[],C=D.clients,n=C.length/2,k=pas(n,z.N-8,[1,2]),X=a=>z.x(a/1150),Y=v=>z.y(v/1700);for(let i=0;i<n;i+=k)p.push([X(C[2*i]),Y(C[2*i+1]),pale?.8:1.1,pale?.34+al()*.3:.55+al()*.45,!pale&&C[2*i+1]>700]);return{p,X,Y,k}};
const axesCli=(z,L)=>[{x:z.x(1),y:z.y(0)+8,a:'r',s:L.cli[0],b:1},{x:z.x(0),y:z.y(1)-20,a:'l',s:L.cli[1],u:1}];
window.figure=(nom,z,lang,extra)=>{gr=7+nom.length*131;return F[nom](z,TX[lang],extra)};
}
