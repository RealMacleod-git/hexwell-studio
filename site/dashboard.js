document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
(function(){const K='hx-theme';let t=null;try{t=localStorage.getItem(K);}catch(e){}
if(t==='light')document.body.classList.add('hx-light');
document.getElementById('themeBtn').addEventListener('click',()=>{const on=document.body.classList.toggle('hx-light');try{localStorage.setItem(K,on?'light':'dark');}catch(e){}});})();

/* Dashboard scene: real Brieflow screens, theme switch, the API each screen expects */
(function(){
const keys=['overview','analytics','board','invoices','calendar'],view=document.getElementById('dbView'),tabs=[...document.querySelectorAll('#dbTabs button')],th=document.getElementById('dbTheme'),code=document.getElementById('dbCode'),url=document.getElementById('dbUrl');
const api={overview:'<span class="m">GET</span> /api/kpis?period=<span class="s">"month"</span>\n<span class="c">// StatCard ×4, RevenueChart</span>\n{ <span class="k">revenue</span>: 48250, <span class="k">activeProjects</span>: 8,\n  <span class="k">outstanding</span>: 44250, <span class="k">hours</span>: 612 }',
analytics:'<span class="m">GET</span> /api/analytics?range=<span class="s">"12w"</span>\n<span class="c">// BarChart, WinRate, Utilization</span>\n{ <span class="k">billable</span>: [..12], <span class="k">winRate</span>: 0.42,\n  <span class="k">utilization</span>: 0.78 }',
board:'<span class="m">PATCH</span> /api/tasks/:id\n<span class="c">// drag a card between columns</span>\n{ <span class="k">status</span>: <span class="s">"review"</span>, <span class="k">order</span>: 3 }',
invoices:'<span class="m">GET</span> /api/invoices?status=<span class="s">"overdue"</span>\n<span class="c">// Table: sort, filter, paginate</span>\n{ <span class="k">items</span>: [..], <span class="k">total</span>: 48,\n  <span class="k">page</span>: 1, <span class="k">perPage</span>: 10 }',
calendar:'<span class="m">GET</span> /api/events?month=<span class="s">"2026-11"</span>\n<span class="c">// MonthGrid, EventChip</span>\n{ <span class="k">events</span>: [{ <span class="k">title</span>, <span class="k">start</span>, <span class="k">project</span> }] }'};
const imgs={};keys.forEach(k=>['dark','light'].forEach(t=>{const im=document.createElement('img');im.src=`img/bf-${k}-${t}.jpg`;im.alt=`Brieflow ${k} screen, ${t} theme`;im.loading='lazy';view.appendChild(im);imgs[k+t]=im;}));
let k=0,dark=true,auto=!reduce;
function show(i,anim){k=i;const key=keys[i];Object.values(imgs).forEach(im=>im.classList.remove('on'));imgs[key+(dark?'dark':'light')].classList.add('on');
 tabs.forEach((b,j)=>b.classList.toggle('on',j===i));url.textContent='app.brieflow.io/'+key;
 if(anim){code.classList.add('swap');setTimeout(()=>{code.innerHTML=api[key];code.classList.remove('swap');},200);}else code.innerHTML=api[key];}
tabs.forEach((b,i)=>b.addEventListener('click',()=>{auto=false;show(i,true);}));
th.addEventListener('click',()=>{auto=false;dark=!dark;th.setAttribute('aria-pressed',dark);th.querySelector('span').textContent=dark?'Dark':'Light';show(k,false);});
imgs.overviewdark.loading='eager';show(0,false);
let n=0;setInterval(()=>{if(!auto)return;n++;if(n%5===0){dark=!dark;th.setAttribute('aria-pressed',dark);th.querySelector('span').textContent=dark?'Dark':'Light';show(k,false);}else show((k+1)%keys.length,true);},2600);
})();

/* strip */
(function(){const items=['Admin panels','CRM','SaaS dashboards','Charts','Tables and filters','Kanban boards','Calendars','Light and dark themes','Tailwind CSS','Accessible UI'];
document.getElementById('strip').innerHTML=[...items,...items].map(x=>`<span>${x}</span>`).join('');})();

/* pricing track switch */
(function(){if(!document.getElementById('track'))return;const sw=document.getElementById('track'),pill=document.getElementById('trackPill'),btns=[...sw.querySelectorAll('button')];
function set(b,first){btns.forEach(x=>x.setAttribute('aria-pressed',x===b));pill.style.width=b.offsetWidth+'px';pill.style.transform=`translateX(${b.offsetLeft-5}px)`;
 if(first)return;const k=b.dataset.k;
 document.querySelectorAll('[data-tpl]').forEach(el=>{el.classList.add('swap');setTimeout(()=>{el.textContent=el.dataset[k==='tpl'?'tpl':'custom'];el.classList.remove('swap');},220);});}
btns.forEach(b=>b.addEventListener('click',()=>set(b)));requestAnimationFrame(()=>set(btns[0],true));})();

/* migration direction */
document.querySelectorAll('.dir:not(.ds)').forEach(d=>{const card=d.closest('.plan'),bs=[...d.querySelectorAll('button')];
 bs.forEach(b=>b.addEventListener('click',()=>{if(b.getAttribute('aria-pressed')==='true')return;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));const k=b.dataset.d;
  card.querySelectorAll('[data-in]').forEach(el=>{el.classList.add('swap');setTimeout(()=>{el.textContent=el.dataset[k];el.classList.remove('swap');},220);});}));});
/* Contact form (mockup: shows the thank-you state; on the live site it posts to the theme endpoint -> email + Telegram) */
document.querySelectorAll('.cta__form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();let ok=true;
 f.querySelectorAll('[required]').forEach(i=>{const bad=!i.value.trim();i.classList.toggle('bad',bad);if(bad&&ok){i.focus();ok=false;}});
 if(!ok)return;f.querySelector('.f-done').hidden=false;}));
/* custom dashboard size */
(function(){const g=document.querySelector('.dir.ds');if(!g)return;const bs=[...g.querySelectorAll('button')];
const T=[{p:'€1,490',f:'from',n:'A simple panel: overview, a table, a record page and settings - designed from scratch for your users.',t:'Ready in 2-3 weeks'},
{p:'€2,490',f:'from',n:'A CRM or a full admin panel with several sections, roles and flows - designed from scratch.',t:'Ready in 4-5 weeks'},
{p:'€3,900',f:'from',n:'A large web app with many sections and user roles. Quoted precisely after a short brief.',t:'Ready in 6+ weeks'}];
const els=['dsPrice','dsNote','dsTime'].map(id=>document.getElementById(id));
bs.forEach((b,i)=>b.addEventListener('click',()=>{if(b.getAttribute('aria-pressed')==='true')return;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));
 els.forEach(e=>e.classList.add('ds-swap'));setTimeout(()=>{els[0].textContent=T[i].p;els[1].textContent=T[i].n;els[2].textContent=T[i].t;els.forEach(e=>e.classList.remove('ds-swap'));},220);}));})();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.hx-reveal').forEach(el=>io.observe(el));
