const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h,tag] of [[1440,900,'d'],[390,844,'m']]){
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.goto('file://'+process.cwd()+'/site/work-pub.html',{waitUntil:'load'});await p.waitForTimeout(1200);
 await p.screenshot({path:`wk-${tag}-hero.png`});
 await p.evaluate(()=>document.querySelectorAll('.hx-reveal').forEach(e=>e.classList.add('in')));
 await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,60));}scrollTo(0,0);});await p.waitForTimeout(800);
 const sw=await p.evaluate(()=>document.documentElement.scrollWidth);
 await p.screenshot({path:`wk-${tag}-full.png`,fullPage:true});
 await p.click('#wkFilter button[data-f="webflow"]');await p.waitForTimeout(300);
 const n=await p.$$eval('#wkGrid .case',cs=>cs.filter(c=>!c.hidden).length);
 await p.click('#wkGrid .case:not([hidden])');await p.waitForTimeout(900);
 await p.screenshot({path:`wk-${tag}-dlg.png`});
 await p.click('#wkvNext');await p.waitForTimeout(400);const t2=await p.textContent('#wkvTitle');
 await p.click('#wkvClose');
 const sw2=await p.evaluate(()=>document.documentElement.scrollWidth);
 console.log(tag,'scrollWidth',sw,sw2,'webflow',n,'next',t2,'errors',JSON.stringify(errs));await p.close();}
await b.close();})();
