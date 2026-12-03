const {chromium}=require('playwright');
const list=[['seedline-webflow','https://seedline-0ba0c4.webflow.io/'],['seedline-wp','https://seedline.hexwell.studio/'],['ledgerline-webflow','https://ledgerline-c9cb0b.webflow.io/'],['brieflow','https://brieflow-html.hexwell.studio/']];
(async()=>{const b=await chromium.launch();
for(const [n,u] of list){const p=await b.newPage({viewport:{width:1440,height:900}});
try{await p.goto(u,{waitUntil:'networkidle',timeout:60000});}catch(e){console.log(n,'ERR',e.message.slice(0,80));}
await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.hexwell-badge, .w-webflow-badge').forEach(e=>e.remove());});
await p.screenshot({path:`img/${n}.png`});console.log(n,await p.title());await p.close();}
await b.close();})();
