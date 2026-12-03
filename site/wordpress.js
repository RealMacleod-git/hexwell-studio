document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
(function(){const K='hx-theme';let t=null;try{t=localStorage.getItem(K);}catch(e){}
if(t==='light')document.body.classList.add('hx-light');
document.getElementById('themeBtn').addEventListener('click',()=>{const on=document.body.classList.toggle('hx-light');try{localStorage.setItem(K,on?'light':'dark');}catch(e){}});})();

/* WordPress block editor scene: boxes measured on the live Seedline block theme at 1440x900 */
(function(){
const W=1440,H=900;
const items=[
 {box:[0,0,1440,73],label:'Header',props:['<b>Template part</b>: header','Navigation block · <i>sticky</i>','Synced on every page']},
 {box:[0,73,1440,792],label:'Group',props:['<i>align</i>: full','<b>Pattern</b>: seedline/hero','<i>layout</i>: constrained']},
 {box:[80,232,709,176],label:'Heading',props:['<i>fontSize</i>: display','<i>letterSpacing</i>: -0.035em','Colors from <b>theme.json</b>']},
 {box:[80,440,544,98],label:'Paragraph',props:['<i>fontSize</i>: large','<i>color</i>: preset muted','<i>maxWidth</i>: 34rem']},
 {box:[80,586,256,44],label:'Buttons',props:['2 buttons · styles:','<b>Default</b>, <b>Secondary</b>','Block styles, no custom CSS']},
 {box:[1008,449,352,181],label:'Group',props:['<b>Block bindings</b>','<i>source</i>: seedline/fund','Edited in Fund settings']},
 {box:[80,678,1280,74],label:'Group',props:['<i>layout</i>: grid, 4 columns','<b>Block bindings</b>: stats','Values from one options page']},
 {box:[80,783,1280,58],label:'Query Loop',props:['<b>Post type</b>: Portfolio','<i>order</i>: menu_order','Add a company - it appears here']}
];
const sel=document.getElementById('wsel'),lab=document.getElementById('wselLabel'),props=document.getElementById('wprops');
const btns=[...document.querySelectorAll('#lv button')];let auto=!reduce,k=2;
function show(i){const [x,y,w,h]=items[i].box;
 sel.style.left=(x/W*100)+'%';sel.style.top=(y/H*100)+'%';sel.style.width=(w/W*100)+'%';sel.style.height=(h/H*100)+'%';
 sel.classList.toggle('below',y<40);props.classList.toggle('left',x+w/2>W*0.6&&w<W*0.5);lab.textContent=items[i].label;props.innerHTML=items[i].props.join('<br>');
 btns.forEach((b,j)=>b.classList.toggle('on',j===i));}
btns.forEach((b,i)=>{['mouseenter','focus','click'].forEach(ev=>b.addEventListener(ev,()=>{auto=false;show(i);}));});
show(2);setInterval(()=>{if(!auto)return;k=(k+1)%items.length;show(k);},2400);
})();

/* strip */
(function(){const items=['Block themes','theme.json','Full Site Editing','Patterns','Block bindings','Custom post types','Query Loop','Polylang','Rank Math','Core Web Vitals'];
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
