const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h,n] of [[1440,900,'d'],[390,844,'m']]){
const p=await b.newPage({viewport:{width:w,height:h}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+process.cwd()+'/home.html');await p.waitForTimeout(800);
await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=300){scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,60));}scrollTo({top:0,behavior:'instant'});});
await p.waitForTimeout(1200);
await p.screenshot({path:`home-${n}.png`,fullPage:true});
console.log(n,'errors',errs, 'overflow', await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));
if(n==='d'){await p.hover('.nav__item');await p.waitForTimeout(500);await p.screenshot({path:'home-mega.png',clip:{x:0,y:0,width:1440,height:500}});
 await p.mouse.move(1100,300);await p.waitForTimeout(400);await p.hover('.facet:nth-of-type(3)');await p.waitForTimeout(700);await p.screenshot({path:'home-hero.png'});}
}
await b.close();})();
