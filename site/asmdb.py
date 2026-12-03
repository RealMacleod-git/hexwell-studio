import re
s=open('home.html').read()
head_end=s.index('</style>')
head=s[:head_end]+open('webflow-extra.css').read()+open('wordpress-extra.css').read()+open('landing-extra.css').read()+open('business-extra.css').read()+open('migration-extra.css').read()+open('dashboard-extra.css').read()+s[head_end:s.index('<main>')]
head=head.replace('<title>Hexwell Studio - Web Design and Development: Webflow, WordPress</title>','<title>Dashboard Design Services - Hexwell Studio</title>')
head=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Dashboard design and front-end development for admin panels, CRMs and SaaS: every screen and state, light and dark, in HTML and Tailwind CSS. From €990.">',head)
footer=s[s.index('<footer>'):s.index('<script>')]
ld='<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Service","name":"Dashboard design","serviceType":"Dashboard UI design and front-end development","provider":{"@type":"Organization","name":"Hexwell Studio","url":"https://hexwell.studio/"},"areaServed":"Worldwide","offers":{"@type":"AggregateOffer","priceCurrency":"EUR","lowPrice":"990"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://hexwell.studio/"},{"@type":"ListItem","position":2,"name":"Dashboards","item":"https://hexwell.studio/dashboard-design/"}]}]}</script>\n'
out=head+open('dashboard-main.html').read()+'\n'+footer+ld+'<script>\n'+open('dashboard.js').read()+'</script>\n</body>\n</html>\n'
open('dashboard.html','w').write(out)
