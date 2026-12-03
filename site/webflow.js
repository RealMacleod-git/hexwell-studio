document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
(function(){const K='hx-theme';let t=null;try{t=localStorage.getItem(K);}catch(e){}
if(t==='light')document.body.classList.add('hx-light');
document.getElementById('themeBtn').addEventListener('click',()=>{const on=document.body.classList.toggle('hx-light');try{localStorage.setItem(K,on?'light':'dark');}catch(e){}});})();

/* Webflow Designer scene: boxes measured on the live Ledgerline site at 1440x900 */
(function(){
const W=1440,H=900;
const items=[
 {box:[80,16,1280,76],label:'Navbar',props:['<b>Component</b> · 3 variants','<i>display</i>: flex','<i>backdrop-filter</i>: blur(16px)']},
 {box:[16,16,1408,868],label:'Section · section_hero',props:['<i>padding</i>: section-large','<i>min-height</i>: 100svh','Interaction: <b>Hero reveal</b>']},
 {box:[80,273,578,276],label:'H1 · heading-style-display',props:['<i>font-size</i>: var(--display)','<i>letter-spacing</i>: -0.03em','Variable font: <b>Fraunces</b>']},
 {box:[80,577,544,64],label:'Paragraph · text-size-large',props:['<i>font-size</i>: var(--text-large)','<i>color</i>: var(--text-secondary)','<i>max-width</i>: 34rem']},
 {box:[80,669,272,51],label:'Div · button-group',props:['<i>display</i>: flex','<i>gap</i>: var(--space-s)','2 buttons: <b>.is-light .is-glass</b>']},
 {box:[1008,355,344,333],label:'Component · hero_sheet',props:['<b>Component</b> · props: rows','Interaction: <b>Mouse tilt</b>','<i>backdrop-filter</i>: blur(12px)']},
 {box:[80,884,1280,0],label:'Collection List · Insights',props:['<b>CMS</b>: Insights collection','Limit: 3 items, newest first','Filter: Featured = true']}
];
const sel=document.getElementById('sel'),lab=document.getElementById('selLabel'),props=document.getElementById('props');
const btns=[...document.querySelectorAll('#tree button')];let auto=!reduce,k=0;
function show(i){const it=items[i];let [x,y,w,h]=it.box;if(h===0){y=820;h=60;}
 sel.style.left=(x/W*100)+'%';sel.style.top=(y/H*100)+'%';sel.style.width=(w/W*100)+'%';sel.style.height=(h/H*100)+'%';
 sel.classList.toggle('below',y<40);lab.textContent=it.label;props.innerHTML=it.props.join('<br>');
 btns.forEach((b,j)=>b.classList.toggle('on',j===i));}
btns.forEach((b,i)=>{b.addEventListener('mouseenter',()=>{auto=false;show(i);});b.addEventListener('focus',()=>{auto=false;show(i);});b.addEventListener('click',()=>{auto=false;show(i);});});
show(2);setInterval(()=>{if(!auto)return;k=(k+1)%items.length;show(k);},2400);k=2;
})();

/* strip */
(function(){const items=['Webflow CMS','Interactions','Components','Variables','Localization','Forms','Client-First','SEO settings','301 redirects','Figma to Webflow'];
document.getElementById('strip').innerHTML=[...items,...items].map(x=>`<span>${x}</span>`).join('');})();

/* pricing track switch */
(function(){const sw=document.getElementById('track'),pill=document.getElementById('trackPill'),btns=[...sw.querySelectorAll('button')];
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
