document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
(function(){const K='hx-theme';let t=null;try{t=localStorage.getItem(K);}catch(e){}
if(t==='light')document.body.classList.add('hx-light');
document.getElementById('themeBtn').addEventListener('click',()=>{const on=document.body.classList.toggle('hx-light');try{localStorage.setItem(K,on?'light':'dark');}catch(e){}});})();

/* Business scene: Google sitelinks open the pages of a real company site */
(function(){
const imgs=[...document.querySelectorAll('#bzView img')],btns=[...document.querySelectorAll('#bzLinks a')],url=document.getElementById('bzUrl');
const paths=['','/services','/case-studies','/about','/insights','/contact'];let k=0,auto=!reduce;
function show(i){k=i;imgs.forEach((im,j)=>im.classList.toggle('on',j===i));btns.forEach(b=>b.classList.toggle('on',+b.dataset.i===i));url.textContent='ledgerline.com'+paths[i];}
let pt='mouse';
btns.forEach(b=>{const i=+b.dataset.i;b.addEventListener('pointerdown',e=>{pt=e.pointerType;});
 b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){auto=false;show(i);}});
 b.addEventListener('click',e=>{auto=false;if(pt!=='mouse'&&k!==i){e.preventDefault();show(i);}pt='mouse';});});
setInterval(()=>{if(!auto)return;show((k+1)%imgs.length);},2600);
})();

/* strip */
(function(){const items=['Service pages','Case studies','Team','Blog','Contact forms','Google Maps','Business Profile','Schema markup','Multilingual','Webflow or WordPress'];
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
