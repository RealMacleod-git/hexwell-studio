const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h,tag] of [[1440,900,'d'],[390,844,'m']]){
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.goto('file://'+process.cwd()+'/site/custom-pub.html',{waitUntil:'load'});
 const cd=await p.$('#cd');await cd.scrollIntoViewIfNeeded();
 await p.waitForTimeout(800);await cd.screenshot({path:`cd-${tag}-wire.png`});
 await p.waitForTimeout(1900);await cd.screenshot({path:`cd-${tag}-style.png`});
 await p.waitForTimeout(2600);await cd.screenshot({path:`cd-${tag}-done.png`});
 const sw=await p.evaluate(()=>document.documentElement.scrollWidth);
 await p.evaluate(()=>document.getElementById('work').scrollIntoView());await p.waitForTimeout(600);
 await p.evaluate(()=>document.querySelectorAll('.hx-reveal').forEach(e=>e.classList.add('in')));await p.waitForTimeout(800);
 await (await p.$('#work')).screenshot({path:`cd-${tag}-work.png`});
 await p.click('#cdFilter button[data-f="app"]');await p.waitForTimeout(300);
 const vis=await p.$$eval('#cdWork .case',cs=>cs.filter(c=>!c.hidden).length);
 await p.click('#cdWork button.case:not([hidden])');await p.waitForTimeout(900);
 await p.screenshot({path:`cd-${tag}-dlg.png`});
 await p.click('#cdvNext');await p.waitForTimeout(500);const t2=await p.textContent('#cdvTitle');
 await p.click('#cdvClose');
 const sw2=await p.evaluate(()=>document.documentElement.scrollWidth);
 await p.screenshot({path:`cd-${tag}-full.png`,fullPage:true});
 console.log(tag,'scrollWidth',sw,sw2,'appVisible',vis,'next',t2,'errors',JSON.stringify(errs));await p.close();}
await b.close();})();
