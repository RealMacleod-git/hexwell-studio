document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
(function(){const K='hx-theme';let t=null;try{t=localStorage.getItem(K);}catch(e){}
if(t==='light')document.body.classList.add('hx-light');
document.getElementById('themeBtn').addEventListener('click',()=>{const on=document.body.classList.toggle('hx-light');try{localStorage.setItem(K,on?'light':'dark');}catch(e){}});})();

/* Custom design scene: structure -> style -> done */
(function(){
const view=document.getElementById('cdView'),wire=document.getElementById('cdWire'),shot=document.getElementById('cdShot'),code=document.getElementById('cdCode');
const tabs=[...document.querySelectorAll('#cdTabs button')],steps=[...document.querySelectorAll('#cdSteps li')],ph=document.getElementById('cdPhase');
const T=(x,y,w,h)=>[x,y,w,h,'t'],I=(x,y,w,h)=>[x,y,w,h,'img'],B=(x,y,w,h)=>[x,y,w,h,'btn'],K=(x,y,w,h)=>[x,y,w,h,'blk'],H=(x,y,w,h)=>[x,y,w,h,'t t2'];
const W=[
 {u:'edgehosting.eu',img:'img/cd/hero-edge.webp',alt:'Edge Hosting website, first screen',bg:'#0b1433',wi:'#e9eefc',wi2:'rgba(47,140,255,.45)',wa:'#2b2f4a',wb:'#1b2a5c',wimg:'linear-gradient(135deg,#15214d,#0b1433 60%,#3a1f2a)',
  boxes:[I(0,0,100,100),K(48,3,4,7),T(18,8,6,1.6),T(26,8,8,1.6),T(37,8,7,1.6),T(58,8,6,1.6),T(68,8,7,1.6),T(77,8,6,1.6),H(12,19,76,13),T(12,39,44,6.5),T(12,48.5,42,6.5),T(12,58,32,6.5),T(62,40,24,1.5),T(62,43.5,25,1.5),T(62,47,22,1.5),T(62,50.5,24,1.5),B(75,59,13,5.5),K(12,81,5,8),T(21,81,28,1.5),T(21,84,26,1.5),T(21,87,20,1.5)],
  css:[['--bg','#0b1433'],['--accent','#2f8cff'],['--glow','#ff7a3d'],['font','"Poppins"',0],['radius','14px',0],['grid','12 col / 1200',0]]},
 {u:'newage.archi',img:'img/cd/hero-architect.webp',alt:'New Age Architect website, first screen',bg:'#5d6a70',wi:'#f2f5f6',wi2:'#0f2128',wa:'transparent',wb:'#f2f5f6',wimg:'linear-gradient(180deg,#9aa7ad,#55646a 55%,#2a3338)',
  boxes:[I(0,0,100,100),K(5.5,6.5,4,6.5),T(30,9,5,1.6),T(40,9,6,1.6),T(51,9,7,1.6),T(63,9,7,1.6),B(87,7,8,5),H(48,20,47,13),T(38,41,57,13),T(5,74,40,6.5),T(5,84,25,6.5),T(64,74,31,2),T(62,79,33,2),T(66,84,29,2),T(70,89,25,2)],
  css:[['--bg','#2b3438'],['--ink','#0f2128'],['--paper','#f2f5f6'],['font','"Open Sans" 300',0],['case','uppercase',0],['grid','12 col / 1388',0]]},
 {u:'glitchcore.shop',img:'img/cd/hero-glitch.webp',alt:'Glitchcore online store, first screen',bg:'#f4f6f9',wi:'#141414',wi2:'#20c7f0',wa:'#ff3ea5',wb:'#20c7f0',wimg:'linear-gradient(120deg,#ffffff,#dfe5ec 50%,#2c3036)',
  boxes:[K(2,3,9,4),T(28,8,4,1.6),T(34,8,6,1.6),T(42,8,7,1.6),T(51,8,6,1.6),T(59,8,6,1.6),K(85,4,8,3),I(0,12,52,88),T(55,18,27,9),H(55,31,33,9),T(55,44,23,9),T(55,60,42,1.8),T(55,64,40,1.8),B(55,71,18,6.5),T(55,82,12,1.5),T(55,85,15,1.5)],
  css:[['--bg','#f4f6f9'],['--accent','#20c7f0'],['--hot','#ff3ea5'],['font','"Bebas Neue"',0],['radius','6px',0],['grid','12 col / 1728',0]]}];
let k=0,timers=[],auto=!reduce;
function clear(){timers.forEach(clearTimeout);timers=[];}
const root=document.getElementById('cd'),cnt=document.getElementById('cdCount');
function setStep(n){root.classList.toggle('is-done',n===2);steps.forEach((s,i)=>{s.classList.toggle('on',i===n);s.classList.toggle('past',i<n);});ph.textContent=['Structure','Style','Done'][n];}
function build(x){
 wire.innerHTML=x.boxes.map(b=>`<i class="w ${b[4]}${b[4]==='img'&&b[2]===100?' bg':''}" style="left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%"></i>`).join('');
 ['wi','wi2','wa','wb','wimg'].forEach(p=>view.style.setProperty('--'+p,x[p]));
 code.innerHTML='<span>:root {</span>'+x.css.map(c=>`<span>  <i class="k">${c[0]}</i>: <i class="v">${c[1]}</i>;${c[2]===0?'':`<i class="sw" style="background:${c[1]}"></i>`}</span>`).join('')+'<span>}</span>';
 cnt.textContent=x.css.length+' tokens';shot.src=x.img;shot.alt=x.alt;document.getElementById('cdUrl').textContent=x.u;}
function play(i){clear();k=i;const x=W[i];tabs.forEach((b,j)=>b.classList.toggle('on',j===i));
 view.classList.add('instant');view.dataset.phase='wire';view.style.background='';build(x);code.firstChild.classList.add('on');void view.offsetWidth;view.classList.remove('instant');
 if(reduce){view.classList.add('instant');view.dataset.phase='done';code.querySelectorAll('span').forEach(s=>s.classList.add('on'));setStep(2);return;}
 setStep(0);
 timers.push(setTimeout(()=>{view.dataset.phase='style';view.style.background=x.bg;setStep(1);
  [...code.querySelectorAll('span')].forEach((s,j)=>timers.push(setTimeout(()=>s.classList.add('on'),j*190)));},1700));
 timers.push(setTimeout(()=>{view.dataset.phase='done';setStep(2);},4000));
 timers.push(setTimeout(()=>{if(auto)play((k+1)%W.length);},8200));}
tabs.forEach((b,i)=>b.addEventListener('click',()=>{auto=false;play(i);}));
W.forEach(x=>{const im=new Image();im.src=x.img;});
const vo=new IntersectionObserver(es=>{if(es[0].isIntersecting){vo.disconnect();play(0);}},{threshold:.3});vo.observe(view);
})();

/* Gallery + viewer */
(function(){
const D=[
 {id:'kronos',c:'web',t:'Kronos',d:'DeFi liquidity protocol: vaults, governance and tokenomics',tags:['Website','Web3','React'],n:5,wide:1},
 {id:'ledgerline',c:'web',t:'Ledgerline',d:'Advisory firm website, designed and built by us - now one of our templates',tags:['Live site','Webflow'],live:'https://ledgerline-c9cb0b.webflow.io/'},
 {id:'brieflow',c:'app',t:'Brieflow',d:'Admin dashboard and CRM, designed and built by us - now one of our templates',tags:['Live site','HTML','Tailwind CSS'],live:'https://brieflow-html.hexwell.studio/'},
 {id:'edge',c:'web',t:'Edge Hosting',d:'VDS hosting with glowing server tiers',tags:['Website','SaaS'],n:1,wide:1},
 {id:'architect',c:'web',t:'New Age Architect',d:'Architecture studio and ready house projects',tags:['Website','Architecture'],n:1},
 {id:'megustas',c:'web',t:'Me Gustas',d:'Farm-fresh fruit delivery with weekly boxes',tags:['Website','Food'],n:1},
 {id:'seedline',c:'web',t:'Seedline',d:'Venture fund website, designed and built by us - now one of our templates',tags:['Live site','Webflow','WordPress'],live:'https://seedline-0ba0c4.webflow.io/',wide:1},
 {id:'eclipse',c:'web',t:'Eclipse Hosting',d:'Virtual servers in Europe, plans and services',tags:['Website','SaaS'],n:1},
 {id:'dental',c:'web',t:'Dental Tourism Moldova',d:'Clinic and travel packages for patients from abroad',tags:['Website','Healthcare'],n:1},
 {id:'halo',c:'web',t:'Halo Dental',d:'Dental clinic website with a real before/after shade simulation, plus its design system',tags:['Website','Healthcare','Design system'],n:2,wide:1},
 {id:'glitch',c:'shop',t:'Glitchcore',d:'Cyber accessories store with bold product drops',tags:['Online store','Fashion tech'],n:1},
 {id:'haute',c:'shop',t:'Haute & Harbor',d:'Premium clothing store: home, catalog and product',tags:['Online store','Fashion'],n:4},
 {id:'surfline',c:'shop',t:'Surfline',d:'Surf store: home, catalog, product page and cart',tags:['Online store','Sport'],n:4},
 {id:'aether',c:'app',t:'Aether Smart Home',d:'Mobile app: climate, energy and routines',tags:['Mobile app','IoT'],n:1},
 {id:'insight',c:'app',t:'Insight',d:'Finance management dashboard',tags:['Dashboard','Finance'],n:1},
 {id:'stream',c:'app',t:'Stream',d:'Personal finance app with cards and payments',tags:['Web app','Finance'],n:3}];
const g=document.getElementById('cdWork');
g.innerHTML=D.map((x,i)=>{const inner=`<div class="case__img"><img src="img/cd/${x.id}-cover.webp" alt="${x.t} design" loading="lazy">${!x.live&&x.n>1?`<span class="n">${x.n} screens</span>`:''}</div><div class="case__meta"><div><div class="tags">${x.tags.map(t=>`<span>${t}</span>`).join('')}</div><h3>${x.t}</h3><p>${x.d}</p></div><span class="case__go">${x.live?'Open live site':'View full design'} <i>↗</i></span></div>`;const cls=`case${x.wide?' case--wide':''} hx-reveal`;
 return x.live?`<a class="${cls}" href="${x.live}" target="_blank" rel="noopener" data-c="${x.c}" data-live="1" data-i="${i}">${inner}</a>`:`<button type="button" class="${cls}" data-c="${x.c}" data-i="${i}">${inner}</button>`;}).join('');
const cards=[...g.children];
document.querySelectorAll('#cdFilter button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('#cdFilter button').forEach(x=>x.classList.toggle('on',x===b));
 const f=b.dataset.f;cards.forEach(c=>{c.hidden=!(f==='all'||c.dataset.c===f||(f==='live'&&c.dataset.live));c.classList.add('in');});
 const v=cards.filter(c=>!c.hidden);v.forEach((c,j)=>c.classList.toggle('case--wide',f==='all'?!!D[+c.dataset.i].wide:(j===0&&v.length%2===1)));}));
const dlg=document.getElementById('cdv'),body=document.getElementById('cdvBody');let cur=0;
function open(i){cur=i;const x=D[i];document.getElementById('cdvTitle').textContent=x.t;document.getElementById('cdvTags').innerHTML=x.tags.map(t=>`<span>${t}</span>`).join('');
 body.innerHTML=Array.from({length:x.n},(_,j)=>`<img src="img/cd/${x.id}-${j}.webp" alt="${x.t}, screen ${j+1}" loading="${j?'lazy':'eager'}">`).join('');body.scrollTop=0;
 if(!dlg.open)dlg.showModal();}
function vis(){return cards.filter(c=>!c.hidden&&!c.dataset.live).map(c=>+c.dataset.i);}
function step(d){const v=vis(),p=v.indexOf(cur);open(v[(p+d+v.length)%v.length]);}
cards.filter(c=>!c.dataset.live).forEach(c=>c.addEventListener('click',()=>open(+c.dataset.i)));
document.getElementById('cdvClose').addEventListener('click',()=>dlg.close());
document.getElementById('cdvPrev').addEventListener('click',()=>step(-1));
document.getElementById('cdvNext').addEventListener('click',()=>step(1));
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);});
})();

/* strip */
(function(){const items=['Designed in code','Your own look','Design system','Every screen size','Interactions','Webflow','WordPress','SEO from day one','Fixed price'];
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
