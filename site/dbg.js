const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('file://'+process.cwd()+'/home.html');await p.waitForTimeout(500);
console.log(await p.evaluate(async()=>{const r=[document.body.scrollHeight,document.documentElement.scrollHeight,getComputedStyle(document.body).overflowY];for(let y=0;y<6000;y+=300){scrollTo(0,y);await new Promise(r=>setTimeout(r,60));}r.push(scrollY,document.querySelectorAll('.hx-reveal').length,document.querySelectorAll('.hx-reveal.in').length);return r;}));
await b.close();})();
