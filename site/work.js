/* Work page: projects, filter, case viewer, hero wall */
(function(){
const cd=(id,n)=>Array.from({length:n},(_,j)=>`img/cd/${id}-${j}.webp`);
const P=[
 {id:'kronos',t:'Kronos',d:'DeFi liquidity protocol: vaults, governance and tokenomics',cat:'Website · Web3',st:['wip'],did:['design','code'],stack:'React · Vite · Tailwind CSS',year:'2026',wide:1,
  brief:'Explain a complex DeFi protocol to two audiences at once: traders who want numbers and newcomers who need to trust it.',
  done:['Five-page site with a dark, glowing design system','Live-looking vault, governance and tokenomics screens','Built as a React app, a WordPress version is next'],shots:cd('kronos',5)},
 {id:'ledgerline',t:'Ledgerline',d:'Advisory firm website - now one of our free templates',cat:'Website · Finance',st:['live','tpl'],did:['design','webflow'],stack:'Webflow · CMS',year:'2026',
  brief:'A calm, trustworthy site for an accounting and advisory firm that clients can update without a developer.',
  done:['Six pages: home, services, case studies, about, insights, contact','CMS for case studies and articles','Released as a free Webflow template'],
  live:[['Open live site','https://ledgerline-c9cb0b.webflow.io/']],shots:['img/ll-home.jpg','img/ll-services.jpg','img/ll-cases.jpg','img/ll-about.jpg','img/ll-insights.jpg','img/ll-contact.jpg']},
 {id:'brieflow',t:'Brieflow',d:'Admin dashboard and CRM - now one of our templates',cat:'Dashboard · SaaS',st:['live','tpl'],did:['design','code'],stack:'HTML · Tailwind CSS · JavaScript',year:'2026',
  brief:'A complete admin and CRM interface that a developer can plug into any backend, in light and dark themes.',
  done:['Overview, analytics, board, calendar and invoices screens','Light and dark themes from one set of tokens','Clean HTML and Tailwind, documented for buyers'],
  live:[['Open live demo','https://brieflow-html.hexwell.studio/']],shots:['img/bf-overview-light.jpg','img/bf-analytics-light.jpg','img/bf-board-light.jpg','img/bf-calendar-light.jpg','img/bf-invoices-light.jpg','img/brieflow-dark.jpg']},
 {id:'halo',t:'Halo Dental',d:'Dental clinic website with a real before/after shade simulation',cat:'Website · Healthcare',st:['wip'],did:['design','code'],stack:'HTML · CSS · JavaScript',year:'2026',wide:1,
  brief:'A clinic site that feels modern and calm, and shows patients the result before they book.',
  done:['Dark neon hero with a glossy tooth in a halo ring','Draggable before/after whitening on a real photo','A full design system: colours, type, components, artwork'],shots:cd('halo',2)},
 {id:'seedline',t:'Seedline',d:'Venture fund website on Webflow and WordPress',cat:'Website · Finance',st:['live','tpl'],did:['design','webflow','wordpress','migration'],stack:'Webflow · WordPress FSE · HTML',year:'2026',
  brief:'One premium design that runs on either platform, without the WordPress version feeling like a copy.',
  done:['Designed in the browser with its own design system','Built in Webflow, then ported to a WordPress block theme','Released as a template with live demos and docs'],
  live:[['Webflow site','https://seedline-0ba0c4.webflow.io/'],['WordPress site','https://seedline.hexwell.studio/']],shots:['img/seedline-webflow.jpg','img/seedline-wp.jpg']},
 {id:'surfline',t:'Surfline',d:'Surf store: home, catalog, product page and cart',cat:'Online store · Sport',st:['wip'],did:['design'],stack:'Design · HTML next',year:'2026',
  brief:'A surf shop that sells boards, wetsuits and gear online with the energy of the ocean.',
  done:['Store home, catalog with filters, product page and cart','Board illustrations generated from real shapes','Now becoming a full HTML store'],shots:cd('surfline',4)},
 {id:'edge',t:'Edge Hosting',d:'VDS hosting with glowing server tiers',cat:'Website · SaaS',st:['concept'],did:['design'],stack:'Design',year:'',wide:1,
  brief:'Make server plans feel premium and easy to compare.',done:['Hero with glowing server tiers','Plan comparison and features'],shots:cd('edge',1)},
 {id:'architect',t:'New Age Architect',d:'Architecture studio and ready house projects',cat:'Website · Architecture',st:['concept'],did:['design'],stack:'Design',year:'',
  brief:'Show ready house projects like a calm architecture magazine.',done:['Editorial landing with line drawings','Project cards with plans and prices'],shots:cd('architect',1)},
 {id:'megustas',t:'Me Gustas',d:'Farm-fresh fruit delivery with weekly boxes',cat:'Website · Food',st:['concept'],did:['design'],stack:'Design',year:'',
  brief:'A juicy, bright site for weekly fruit boxes.',done:['Landing with cut-out fruit','Box plans and delivery steps'],shots:cd('megustas',1)},
 {id:'eclipse',t:'Eclipse Hosting',d:'Virtual servers in Europe, plans and services',cat:'Website · SaaS',st:['concept'],did:['design'],stack:'Design',year:'',
  brief:'A dark, confident hosting site for European virtual servers.',done:['Hero with partner logos','Plans and services'],shots:cd('eclipse',1)},
 {id:'dental',t:'Dental Tourism Moldova',d:'Clinic and travel packages for patients from abroad',cat:'Website · Healthcare',st:['concept'],did:['design'],stack:'Design',year:'',
  brief:'Sell dental treatment and a trip to Moldova as one simple package.',done:['Clinic, team and services','Travel and stay information'],shots:cd('dental',1)},
 {id:'haute',t:'Haute & Harbor',d:'Premium clothing store: home, catalog and product',cat:'Online store · Fashion',st:['concept'],did:['design'],stack:'Design',year:'',wide:1,
  brief:'A quiet luxury store where the clothes do the talking.',done:['Home, catalog, product and cart','Large photography and minimal UI'],shots:cd('haute',4)},
 {id:'glitch',t:'Glitchcore',d:'Cyber accessories store with bold product drops',cat:'Online store · Fashion tech',st:['concept'],did:['design'],stack:'Design',year:'',
  brief:'A loud, neon store for limited tech accessory drops.',done:['Drop-style home page','Bold product cards'],shots:cd('glitch',1)},
 {id:'aether',t:'Aether Smart Home',d:'Mobile app: climate, energy and routines',cat:'Mobile app · IoT',st:['concept'],did:['design'],stack:'Design',year:'',
  brief:'Control a whole home from one calm screen.',done:['Climate, energy and routine screens'],shots:cd('aether',1)},
 {id:'insight',t:'Insight',d:'Finance management dashboard',cat:'Dashboard · Finance',st:['concept'],did:['design'],stack:'Design',year:'',
  brief:'Turn company finances into a dashboard a manager reads in a minute.',done:['KPI tiles, charts and transactions'],shots:cd('insight',1)},
 {id:'stream',t:'Stream',d:'Personal finance app with cards and payments',cat:'Web app · Finance',st:['concept'],did:['design'],stack:'Design',year:'',
  brief:'A friendly personal finance app for cards, payments and savings.',done:['Cards, payments and analytics screens'],shots:cd('stream',3)}];
const ST={live:'Live',tpl:'Template',wip:'In progress',concept:'Concept'};
const DID={design:'Design',webflow:'Webflow',wordpress:'WordPress',code:'Code',migration:'Migration'};
const F=[['all','All'],['webflow','Webflow'],['wordpress','WordPress'],['code','HTML & React'],['migration','Migration'],['concept','Design concepts']];
const match=(p,f)=>f==='all'||(f==='concept'?p.st.includes('concept'):p.did.includes(f));
const cover=p=>`img/cd/${p.id}-cover.webp`;
const stH=p=>p.st.map(s=>`<span class="st st--${s}">${ST[s]}</span>`).join('');

/* filter + grid */
const fl=document.getElementById('wkFilter'),g=document.getElementById('wkGrid');
fl.innerHTML=F.map(([k,l],i)=>`<button type="button" class="${i?'':'on'}" data-f="${k}">${l} <small>${P.filter(p=>match(p,k)).length}</small></button>`).join('');
document.getElementById('wkTotal').textContent=P.length;
g.innerHTML=P.map((p,i)=>`<button type="button" class="case${p.wide?' case--wide':''} hx-reveal" data-i="${i}"><div class="case__img"><img src="${cover(p)}" alt="${p.t} - ${p.d}" loading="lazy"><span class="wk-st">${stH(p)}</span></div><div class="case__meta"><div><div class="tags"><span>${p.cat}</span><span>${p.did.map(x=>DID[x]).join(' + ')}</span></div><h3>${p.t}</h3><p>${p.d}</p></div><span class="case__go">View project <i>↗</i></span></div></button>`).join('');
const cards=[...g.children];let filt='all';
fl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;filt=b.dataset.f;fl.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
 cards.forEach(c=>{c.hidden=!match(P[+c.dataset.i],filt);c.classList.add('in');});
 const v=cards.filter(c=>!c.hidden);v.forEach((c,j)=>c.classList.toggle('case--wide',filt==='all'?!!P[+c.dataset.i].wide:(j===0&&v.length%2===1)));});

/* viewer */
const dlg=document.getElementById('wkv'),body=document.getElementById('wkvBody'),info=document.getElementById('wkvInfo');let cur=0;
function open(i){cur=i;const p=P[i];
 document.getElementById('wkvTitle').textContent=p.t;document.getElementById('wkvTags').innerHTML=`<span>${p.cat}</span>`;
 info.innerHTML=`<div class="wkv__st">${stH(p)}</div><p class="wkv__d">${p.d}.</p><h4>The task</h4><p>${p.brief}</p><h4>What we did</h4><ul class="wk-did">${p.done.map(x=>`<li>${x}</li>`).join('')}</ul><dl class="wk-facts"><div><dt>Role</dt><dd>${p.did.map(x=>DID[x]).join(', ')}</dd></div><div><dt>Stack</dt><dd>${p.stack}</dd></div>${p.year?`<div><dt>Year</dt><dd>${p.year}</dd></div>`:''}</dl>${(p.live||[]).map((l,k)=>`<a class="hx-btn ${k?'hx-btn--ghost':'hx-btn--primary'}" href="${l[1]}" target="_blank" rel="noopener">${l[0]} ↗</a>`).join('')}${p.st.includes('concept')?'<p class="wkv__note">Concept by our lead designer: a design study, not a client launch.</p>':''}`;
 body.innerHTML=p.shots.map((s,j)=>`<img src="${s}" alt="${p.t}, screen ${j+1}" loading="${j?'lazy':'eager'}">`).join('');body.scrollTop=0;info.scrollTop=0;dlg.querySelector('.wkv__wrap').scrollTop=0;
 if(!dlg.open)dlg.showModal();}
const vis=()=>cards.filter(c=>!c.hidden).map(c=>+c.dataset.i);
const step=d=>{const v=vis(),k=v.indexOf(cur);open(v[(k+d+v.length)%v.length]);};
cards.forEach(c=>c.addEventListener('click',()=>open(+c.dataset.i)));
document.getElementById('wkvClose').addEventListener('click',()=>dlg.close());
document.getElementById('wkvPrev').addEventListener('click',()=>step(-1));
document.getElementById('wkvNext').addEventListener('click',()=>step(1));
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);});

/* hero wall: three columns of covers drifting at different speeds */
const wall=document.getElementById('wkWall'),ids=P.map(p=>p);
const cols=[[0,3,6,9,12,15],[1,4,7,10,13],[2,5,8,11,14]];
wall.innerHTML=cols.map((c,k)=>{const items=c.map(i=>`<figure><img src="${cover(P[i])}" alt=""><figcaption>${stH(P[i])}<b>${P[i].t}</b></figcaption></figure>`).join('');return `<div class="wk-wall__col" style="--d:${[46,58,52][k]}s">${items}${items}</div>`;}).join('');

/* in the studio now */
const NOW=[['kronos','Kronos','Design and React build done. Next: a WordPress version and launch on its own domain.',2],
 ['surfline','Surfline','Store design done. Next: the home page in HTML, mobile layout and checkout.',1],
 ['halo','Halo Dental','Home page and design system built. Next: inner pages and real clinic photos.',1]];
const STG=['Design','Build','Launch'];
document.getElementById('wkNow').innerHTML=NOW.map(([id,t,n,s])=>`<article class="wk-now__card hx-reveal"><div class="wk-now__img"><img src="img/cd/${id}-cover.webp" alt="${t} in progress" loading="lazy"></div><h3>${t}</h3><ol class="wk-stage">${STG.map((x,k)=>`<li class="${k<s?'done':k===s?'cur':''}">${x}</li>`).join('')}</ol><p>${n}</p><button type="button" class="wk-now__go" data-id="${id}">View project <i>↗</i></button></article>`).join('');
document.querySelectorAll('.wk-now__go').forEach(b=>b.addEventListener('click',()=>open(P.findIndex(p=>p.id===b.dataset.id))));

/* featured: engine switch */
const eng=document.getElementById('wkEng'),pill=document.getElementById('wkEngPill'),eb=[...eng.querySelectorAll('button')],url=document.getElementById('wkUrl');
const U={wf:'seedline-0ba0c4.webflow.io',wp:'seedline.hexwell.studio'};
function setE(b){eb.forEach(x=>x.setAttribute('aria-pressed',x===b));pill.style.width=b.offsetWidth+'px';pill.style.transform=`translateX(${b.offsetLeft-4}px)`;
 const e=b.dataset.e;document.querySelectorAll('.wk-feat__view img').forEach(i=>i.classList.toggle('on',i.dataset.e===e));url.textContent=U[e];}
eb.forEach(b=>b.addEventListener('click',()=>{setE(b);auto=false;}));requestAnimationFrame(()=>setE(eb[0]));
let auto=true;const fo=new IntersectionObserver(es=>{if(es[0].isIntersecting){fo.disconnect();let k=0;const t=setInterval(()=>{if(!auto)return clearInterval(t);k^=1;setE(eb[k]);},3600);}},{threshold:.4});fo.observe(eng);
})();

/* strip */
(function(){const items=['Webflow','WordPress','HTML and React','Design systems','Templates','Migration','SEO-ready','Fast by default','Honest labels'];
document.getElementById('strip').innerHTML=[...items,...items].map(x=>`<span>${x}</span>`).join('');})();

/* Contact form (mockup: shows the thank-you state; on the live site it posts to the theme endpoint -> email + Telegram) */
document.querySelectorAll('.cta__form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();let ok=true;
 f.querySelectorAll('[required]').forEach(i=>{const bad=!i.value.trim();i.classList.toggle('bad',bad);if(bad&&ok){i.focus();ok=false;}});
 if(!ok)return;f.querySelector('.f-done').hidden=false;}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.hx-reveal').forEach(el=>io.observe(el));
