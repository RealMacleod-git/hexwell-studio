import re
s=open('home.html').read()
head_end=s.index('</style>')
head=s[:head_end]+open('webflow-extra.css').read()+open('wordpress-extra.css').read()+open('landing-extra.css').read()+open('business-extra.css').read()+open('migration-extra.css').read()+open('dashboard-extra.css').read()+open('templates-extra.css').read()+s[head_end:s.index('<main>')]
head=head.replace('<title>Hexwell Studio - Web Design and Development: Webflow, WordPress</title>','<title>Webflow Template Customization - Hexwell Studio</title>')
head=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Webflow and WordPress template customization by Hexwell Studio: your logo, colors, fonts, texts and pages on our templates, published on your domain. From €290.">',head)
footer=s[s.index('<footer>'):s.index('<script>')]
ld='<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Service","name":"Template customization","serviceType":"Webflow and WordPress template customization","provider":{"@type":"Organization","name":"Hexwell Studio","url":"https://hexwell.studio/"},"areaServed":"Worldwide","offers":{"@type":"AggregateOffer","priceCurrency":"EUR","lowPrice":"290"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://hexwell.studio/"},{"@type":"ListItem","position":2,"name":"Template customization","item":"https://hexwell.studio/template-customization/"}]}]}</script>\n'
out=head+open('templates-main.html').read()+'\n'+footer+ld+'<script>\n'+open('templates.js').read()+'</script>\n</body>\n</html>\n'
open('templates.html','w').write(out)
