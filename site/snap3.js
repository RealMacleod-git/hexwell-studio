const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h,n] of [[1440,900,'d'],[390,844,'m']]){
const p=await b.newPage({viewport:{width:w,height:h},hasTouch:n==='m'});
await p.goto('file://'+process.cwd()+'/home.html');await p.waitForTimeout(500);
await p.click('#themeBtn');
const f=p.locator('.facet').nth(3); if(n==='m'){await f.scrollIntoViewIfNeeded(); await f.tap();} else await f.hover();
await p.waitForTimeout(900);
const box=await p.locator('#facets').boundingBox();
await p.screenshot({path:`v6-${n}.png`,clip:{x:Math.max(0,box.x-20),y:box.y-20,width:Math.min(w,box.width+40),height:box.height+40}});
console.log(n,JSON.stringify(box));}
await b.close();})();
