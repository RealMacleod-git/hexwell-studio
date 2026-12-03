const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const f of ['index.html','webflow-pub.html','wordpress-pub.html','landing-pub.html','business-pub.html','migration-pub.html','dashboard-pub.html','templates-pub.html','custom-pub.html'])
for(const w of [1440,390]){const p=await b.newPage({viewport:{width:w,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file://'+process.cwd()+'/site/'+f,{waitUntil:'load'});await p.waitForTimeout(400);
const r=await p.evaluate(()=>[document.documentElement.scrollWidth,!!document.querySelector('input[value="Custom design"]'),[...document.querySelectorAll('a')].filter(a=>/Custom design/.test(a.textContent)&&a.getAttribute('href')==='#').length]);
console.log(f,w,r.join(' '),e.join('|'));await p.close();}
await b.close();})();
