const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://127.0.0.1:8796/cartes.html');await p.evaluate(()=>charge());
const sv=async(n,q)=>fs.writeFileSync('p/img/'+n,Buffer.from((await p.evaluate(q=>c.toDataURL('image/webp',q),q)).split(',')[1],'base64'));
const pos={};pos.disque=await p.evaluate(()=>disque());await sv('disque.webp',.86);
for(const i of['Lyr','Lib','Gem','Cyg','Aql','Com','Cas','CrB']){await p.evaluate(i=>carte(i,800,1240),i);await sv('carte-'+i+'.webp',.85)}
pos.bande=await p.evaluate(()=>bande());await sv('bande.webp',.84);fs.writeFileSync('pos.json',JSON.stringify(pos));console.log(JSON.stringify(pos));await b.close()})()
