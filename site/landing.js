document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
(function(){const K='hx-theme';let t=null;try{t=localStorage.getItem(K);}catch(e){}
if(t==='light')document.body.classList.add('hx-light');
document.getElementById('themeBtn').addEventListener('click',()=>{const on=document.body.classList.toggle('hx-light');try{localStorage.setItem(K,on?'light':'dark');}catch(e){}});})();

/* Landing scene: the page scrolls section by section, leads arrive in Telegram */
(function(){
const view=document.getElementById('lpView'),page=document.getElementById('lpPage'),secs=[...page.querySelectorAll('section')],btns=[...document.querySelectorAll('#lpRail button')];
const toast=document.getElementById('lpToast'),ttxt=document.getElementById('lpToastTxt'),cnt=document.getElementById('lpCount');
let k=0,auto=!reduce,scale=1,n=27;
function fit(){scale=view.clientWidth/640;go(k,true);}
function go(i,quiet){k=i;const s=secs[i];let y=s.offsetTop-(i?40:0);const max=page.offsetHeight-view.clientHeight/scale;y=Math.max(0,Math.min(y,max));
 page.style.transform=`scale(${scale}) translateY(${-y}px)`;secs.forEach((x,j)=>x.classList.toggle('cur',j===i));btns.forEach((b,j)=>b.classList.toggle('on',j===i));
 if(!quiet&&i===4)lead();}
const leads=['Ana M. · Whitening','Ion C. · Implants','Elena R. · Cleaning','Victor P. · Veneers','Maria S. · Kids check-up'];let li=0;
function lead(){const f=secs[4];f.classList.remove('pulse');void f.offsetWidth;f.classList.add('pulse');
 setTimeout(()=>{ttxt.textContent='New lead: '+leads[li++%leads.length];toast.classList.add('show');n++;cnt.textContent=n;cnt.classList.add('bump');setTimeout(()=>cnt.classList.remove('bump'),400);setTimeout(()=>toast.classList.remove('show'),2600);},700);}
btns.forEach((b,i)=>b.addEventListener('click',()=>{auto=false;go(i);}));
view.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')auto=false;});
new ResizeObserver(fit).observe(view);fit();
setInterval(()=>{if(!auto)return;go((k+1)%secs.length);},2600);
})();

/* strip */
(function(){const items=['Ad campaigns','Product launches','Events','Lead forms','Leads to Telegram','GA4 events','Meta Pixel','Google Ads conversions','Core Web Vitals','Webflow or WordPress'];
document.getElementById('strip').innerHTML=[...items,...items].map(x=>`<span>${x}</span>`).join('');})();

/* pricing track switch */
(function(){if(!document.getElementById('track'))return;const sw=document.getElementById('track'),pill=document.getElementById('trackPill'),btns=[...sw.querySelectorAll('button')];
function set(b,first){btns.forEach(x=>x.setAttribute('aria-pressed',x===b));pill.style.width=b.offsetWidth+'px';pill.style.transform=`translateX(${b.offsetLeft-5}px)`;
 if(first)return;const k=b.dataset.k;
 document.querySelectorAll('[data-tpl]').forEach(el=>{el.classList.add('swap');setTimeout(()=>{el.textContent=el.dataset[k==='tpl'?'tpl':'custom'];el.classList.remove('swap');},220);});}
btns.forEach(b=>b.addEventListener('click',()=>set(b)));requestAnimationFrame(()=>set(btns[0],true));})();

/* migration direction */
document.querySelectorAll('.dir').forEach(d=>{const card=d.closest('.plan'),bs=[...d.querySelectorAll('button')];
 bs.forEach(b=>b.addEventListener('click',()=>{if(b.getAttribute('aria-pressed')==='true')return;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));const k=b.dataset.d;
  card.querySelectorAll('[data-in]').forEach(el=>{el.classList.add('swap');setTimeout(()=>{el.textContent=el.dataset[k];el.classList.remove('swap');},220);});}));});
/* Contact form (mockup: shows the thank-you state; on the live site it posts to the theme endpoint -> email + Telegram) */
document.querySelectorAll('.cta__form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();let ok=true;
 f.querySelectorAll('[required]').forEach(i=>{const bad=!i.value.trim();i.classList.toggle('bad',bad);if(bad&&ok){i.focus();ok=false;}});
 if(!ok)return;f.querySelector('.f-done').hidden=false;}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.hx-reveal').forEach(el=>io.observe(el));
