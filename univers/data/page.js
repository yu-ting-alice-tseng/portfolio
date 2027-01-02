// Page Data : réglages du moteur commun (univers/aube.js). Le soir à la place de l'aube, le portfolio et les compétences d'abord.
window.PAGE={
 rangee:[1,3,0,2,4],faux:true,nuit:'#0b1228',paysages:'univers/data/descente/',
 lumiere:['255,255,255','255,247,238','246,210,178','246,210,178','255,214,176','226,150,112','226,150,112'],
 // [altitude en mètres, couleur du haut, couleur du bas, texte clair] : le soleil se couche en descendant
 alt:{orbite:[400000,'#0a0f1a','#211f28',1],strato:[30000,'#0b1124','#9c6157',1],nuages:[10000,'#3c3e69','#4a3552',1],survol:[1000,'#3e3b68','#463b5c',1],toits:[107,'#1e2449','#2b2b4c',1]},
 paliers:{3:['orbite','nuages','toits'],5:['orbite','strato','nuages','survol','toits'],6:['orbite','strato','nuages','nuages','survol','toits']},
 txt:{
 fr:{page:'Data & Insights',chaos:['Tant','de <em>données.</em>','Lesquelles','disent vrai\u00a0?'],ordre:['Des données','<em>fiables</em>','pour des décisions','éclairées.'],
  credit:'Photos recadrées et retouchées : NASA (orbite) ; ',cv:'assets/cv/CV_Yu-Ting_Tseng_Data_FR.pdf',
  desc:"Portfolio Data & Insights de Yu-Ting Tseng – analyse de données, dashboards et méthodes quantitatives."},
 en:{page:'Data & Insights',chaos:['So much','<em>data.</em>','Which of it','can be trusted?'],ordre:['<em>Reliable</em>','data','for informed','decisions.'],
  credit:'Photos cropped and retouched: NASA (orbit); ',cv:'assets/cv/CV_Yu-Ting_Tseng_Data_EN.pdf',
  desc:"Yu-Ting Tseng's Data & Insights Portfolio – data analysis, dashboards and quantitative methods."}}};
