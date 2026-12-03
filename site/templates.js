document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
(function(){const K='hx-theme';let t=null;try{t=localStorage.getItem(K);}catch(e){}
if(t==='light')document.body.classList.add('hx-light');
document.getElementById('themeBtn').addEventListener('click',()=>{const on=document.body.classList.toggle('hx-light');try{localStorage.setItem(K,on?'light':'dark');}catch(e){}});})();

/* Template scene: the same Seedline template in three brands */
(function(){
const imgs=[...document.querySelectorAll('.tc__view img')],btns=[...document.querySelectorAll('#tcBrands button')];
const B=[{n:'Seedline',u:'seedline.vc',f:'Geist',p:'Original template',sw:['#0c0e10','#1a1d20','#ece7de','#e2c48c']},
{n:'Northwind',u:'northwind.capital',f:'Fraunces',p:'Launch · €290',sw:['#f4efe4','#dfd6c2','#16261e','#2f6b4f']},
{n:'Aurora',u:'aurora.vc',f:'Sora',p:'Launch · €290',sw:['#120c24','#2a2150','#f3efff','#ff7a59']}];
const sw=[...document.querySelectorAll('#tcSw i')];let k=0,auto=!reduce;
function show(i){k=i;imgs.forEach((im,j)=>im.classList.toggle('on',j===i));btns.forEach((b,j)=>b.classList.toggle('on',j===i));
 const x=B[i];document.getElementById('tcName').textContent=x.n;document.getElementById('tcUrl').textContent=x.u;document.getElementById('tcFont').textContent=x.f;document.getElementById('tcPack').textContent=x.p;sw.forEach((e,j)=>e.style.background=x.sw[j]);}
btns.forEach((b,i)=>b.addEventListener('click',()=>{auto=false;show(i);}));
show(0);setInterval(()=>{if(!auto)return;show((k+1)%B.length);},3000);
})();

/* strip */
(function(){const items=['Brand swap','Your logo','Colors and fonts','Your texts','Extra pages','CMS content','Domain and hosting','SEO setup','Webflow','WordPress'];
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
