const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('https://seedline.hexwell.studio/',{waitUntil:'networkidle'});await p.waitForTimeout(2500);
const r=await p.evaluate(()=>{const out=[];document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width<60||r.height<18||r.top>900||r.bottom<0)return;const c=typeof e.className==='string'?e.className:'';if(!c)return;if(['DIV','H1','H2','P','A','NAV','SECTION','HEADER','MAIN','UL','FOOTER'].includes(e.tagName))out.push([e.tagName,c.split(' ').slice(0,3).join('.'),Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)]);});return out;});
r.forEach(x=>console.log(x.join(' ')));
await p.screenshot({path:'img/seedline-wp-hero.jpg',type:'jpeg',quality:84});
await b.close();})();
