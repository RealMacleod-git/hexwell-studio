document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
(function(){const K='hx-theme';let t=null;try{t=localStorage.getItem(K);}catch(e){}
if(t==='light')document.body.classList.add('hx-light');
document.getElementById('themeBtn').addEventListener('click',()=>{const on=document.body.classList.toggle('hx-light');try{localStorage.setItem(K,on?'light':'dark');}catch(e){}});})();

/* Migration scene: the log streams, the WordPress copy is revealed */
(function(){
const log=document.getElementById('mgLog'),bar=document.getElementById('mgBar'),pct=document.getElementById('mgPct'),build=document.getElementById('mgBuild');
const lines=['<b>crawl</b> sitemap.xml - 24 URLs found','<b>map</b> /portfolio/ledgerline <em>→</em> /portfolio/ledgerline/ <em>301</em>','<b>map</b> /journal/fund-ii <em>→</em> /journal/fund-ii/ <em>301</em>','<b>theme</b> theme.json - colors, fonts, spacing','<b>import</b> portfolio - 12 companies','<b>import</b> team - 8 people','<b>import</b> journal - 6 posts','<b>media</b> 64 images → WebP','<b>seo</b> titles and descriptions 24/24','<b>forms</b> pitch form → email + Telegram','<b>check</b> 0 broken links, 0 missing pages','<b>switch</b> DNS updated - sitemap sent to Google'];
let i=0;
function step(){if(i===0){log.innerHTML='';}
 const li=document.createElement('li');li.innerHTML=lines[i];log.appendChild(li);while(log.children.length>6)log.firstChild.remove();
 i++;const p=Math.round(i/lines.length*100);bar.style.width=p+'%';pct.textContent=p+'%';build.style.transform=`scaleY(${1-i/lines.length})`;
 if(i>=lines.length){i=0;setTimeout(()=>{bar.style.width='0%';pct.textContent='0%';build.style.transform='scaleY(1)';},2600);return 4200;}return 900;}
function loop(){const d=step();setTimeout(loop,d);}
if(reduce){lines.slice(-6).forEach(l=>{const li=document.createElement('li');li.innerHTML=l;log.appendChild(li);});bar.style.width='100%';pct.textContent='100%';build.style.transform='scaleY(0)';}else loop();
})();

/* Route card */
(function(){const card=document.getElementById('route');if(!card)return;
const R={'wordpress-webflow':{p:'€390',n:'Posts and pages imported into Webflow CMS, design rebuilt natively in Webflow. Up to 10 pages, then by quote.',l:['Every URL kept or redirected','Titles, descriptions, alt texts','Blog moved to CMS collections','Forms and analytics reconnected'],t:'1-2 weeks'},
'tilda-webflow':{p:'€390',n:'From a Tilda export or the live site: blocks rebuilt as Webflow components, content in CMS. Up to 10 pages.',l:['Every URL kept or redirected','Titles, descriptions, alt texts','Tilda blocks become components','Forms and analytics reconnected'],t:'1-2 weeks'},
'webflow-wordpress':{p:'€590',n:'Your design rebuilt as a block theme you own, CMS items moved to posts and custom types. Up to 10 pages.',l:['Same design, pixel for pixel','CMS items become post types','Every URL kept or redirected','No monthly Webflow plan'],t:'1-2 weeks'},
'tilda-wordpress':{p:'€590',n:'Tilda pages rebuilt as your own block theme on your own hosting - no more platform lock-in. Up to 10 pages.',l:['Your hosting, your files','Content moved to posts and pages','Every URL kept or redirected','Forms to email and Telegram'],t:'1-2 weeks'}};
const name={wordpress:'WordPress',webflow:'Webflow',tilda:'Tilda'};
const sel={from:'wordpress',to:'webflow'};
const $=id=>document.getElementById(id);
function render(anim){const key=sel.from+'-'+sel.to,r=R[key],els=[$('rcPrice'),$('rcTitle'),$('rcNote'),$('rcList'),$('rcTime')];
 const apply=()=>{$('rcTitle').textContent=name[sel.from]+' → '+name[sel.to];
  if(r){card.classList.remove('is-off');$('rcPrice').textContent=r.p;$('rcNote').textContent=r.n;$('rcList').innerHTML=r.l.map(x=>`<li>${x}</li>`).join('');$('rcTime').textContent=r.t;$('rcBtn').textContent='Plan this migration';$('rcBtn').href='#contact';}
  else{card.classList.add('is-off');$('rcPrice').textContent='-';$('rcNote').textContent='Already on '+name[sel.from]+'? Then it is not a migration but a redesign or a move to faster hosting - both quoted after a short brief.';$('rcList').innerHTML='';$('rcTime').textContent='Redesign';$('rcBtn').textContent='Ask about a redesign';$('rcBtn').href='#contact';}
  els.forEach(e=>e.classList.remove('swap'));};
 if(!anim){apply();return;}els.forEach(e=>e.classList.add('swap'));setTimeout(apply,220);}
const toBs=[...card.querySelectorAll('.rc-seg[data-g=to] button')];
function lockTo(){toBs.forEach(b=>{b.disabled=b.dataset.v===sel.from;b.title=b.disabled?'Already on '+name[sel.from]+' - that is a redesign, not a migration':'';});
 if(sel.to===sel.from){const o=toBs.find(b=>!b.disabled);sel.to=o.dataset.v;toBs.forEach(x=>x.setAttribute('aria-pressed',x===o));}}
card.querySelectorAll('.rc-seg').forEach(g=>{const bs=[...g.querySelectorAll('button')];bs.forEach(b=>b.addEventListener('click',()=>{if(b.disabled||b.getAttribute('aria-pressed')==='true')return;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));sel[g.dataset.g]=b.dataset.v;if(g.dataset.g==='from')lockTo();render(true);}));});
lockTo();render(false);})();

/* strip */
(function(){const items=['WordPress → Webflow','Webflow → WordPress','Tilda → WordPress','Tilda → Webflow','301 redirects','URL mapping','Metadata kept','Search Console','No downtime','30 days of watching'];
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
