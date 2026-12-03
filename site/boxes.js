const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('https://ledgerline-c9cb0b.webflow.io/',{waitUntil:'networkidle'});await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.hexwell-badge, .w-webflow-badge').forEach(e=>e.remove());});
const r=await p.evaluate(()=>{const out=[];document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width<60||r.height<20||r.top>900||r.bottom<0)return;const c=(e.className&&e.className.baseVal===undefined)?e.className:'';if(!c)return;if(['DIV','H1','H2','P','A','NAV','SECTION','HEADER','IMG','UL'].includes(e.tagName))out.push([e.tagName,c.split(' ').slice(0,2).join('.'),Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)]);});return out;});
r.forEach(x=>console.log(x.join(' ')));
await p.screenshot({path:'img/ledgerline-hero.jpg',type:'jpeg',quality:84});
await b.close();})();
