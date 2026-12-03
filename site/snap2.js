const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h,n,light] of [[1440,900,'d',0],[1440,900,'l',1],[390,844,'m',0]]){
const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/home.html');await p.waitForTimeout(500);
if(light){await p.click('#themeBtn');}
await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=300){scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,50));}scrollTo({top:0,behavior:'instant'});});
await p.waitForTimeout(1000);await p.screenshot({path:`v2-${n}.png`,fullPage:true});
console.log(n,errs,await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));
if(n==='d'){await p.click('.facet:nth-of-type(2)');await p.waitForTimeout(600);await p.screenshot({path:'v2-click.png',clip:{x:700,y:60,width:740,height:640}});await p.screenshot({path:'v2-nav.png',clip:{x:900,y:0,width:540,height:72}});}
await p.close();}
await b.close();})();
