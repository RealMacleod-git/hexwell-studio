import re
s=open('home.html').read()
head_end=s.index('</style>')
head=s[:head_end]+open('webflow-extra.css').read()+s[head_end:s.index('<main>')]
head=head.replace('<title>Hexwell Studio - Web Design and Development: Webflow, WordPress</title>','<title>Webflow Development Services - Hexwell Studio</title>')
head=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Webflow development services by Hexwell Studio: custom Webflow websites with CMS, interactions and SEO set up. Landing pages from €190, business sites from €290.">',head)
footer=s[s.index('<footer>'):s.index('<script>')]
ld='<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Service","name":"Webflow development","serviceType":"Webflow website development","provider":{"@type":"Organization","name":"Hexwell Studio","url":"https://hexwell.studio/"},"areaServed":"Worldwide","offers":{"@type":"AggregateOffer","priceCurrency":"EUR","lowPrice":"190"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://hexwell.studio/"},{"@type":"ListItem","position":2,"name":"Webflow development","item":"https://hexwell.studio/webflow-development/"}]}]}</script>\n'
out=head+open('webflow-main.html').read()+'\n'+footer+ld+'<script>\n'+open('webflow.js').read()+'</script>\n</body>\n</html>\n'
open('webflow.html','w').write(out)
