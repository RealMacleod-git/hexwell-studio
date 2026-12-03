const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h,n,light] of [[1440,900,'d',0],[1440,900,'l',1],[390,844,'m',0]]){
const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/webflow.html');await p.waitForTimeout(500);
if(light){await p.click('#themeBtn');}
await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=300){scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,50));}scrollTo({top:0,behavior:'instant'});});
await p.waitForTimeout(1000);await p.screenshot({path:`wf-${n}.png`,fullPage:true});
console.log(n,errs,await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));
if(n==='d'){await p.hover('#tree button[data-i="5"]');await p.waitForTimeout(800);await p.screenshot({path:'wf-scene.png',clip:{x:700,y:72,width:740,height:640}});}
await p.close();}
await b.close();})();
