import re
s=open('home.html').read()
head_end=s.index('</style>')
head=s[:head_end]+open('webflow-extra.css').read()+open('wordpress-extra.css').read()+open('landing-extra.css').read()+s[head_end:s.index('<main>')]
head=head.replace('<title>Hexwell Studio - Web Design and Development: Webflow, WordPress</title>','<title>Landing Page Design Services - Hexwell Studio</title>')
head=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Landing page design and development by Hexwell Studio: one page, one goal. Lead forms to email and Telegram, GA4 and ad tracking. From €190, ready in about a week.">',head)
footer=s[s.index('<footer>'):s.index('<script>')]
ld='<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Service","name":"Landing page design","serviceType":"Landing page design and development","provider":{"@type":"Organization","name":"Hexwell Studio","url":"https://hexwell.studio/"},"areaServed":"Worldwide","offers":{"@type":"AggregateOffer","priceCurrency":"EUR","lowPrice":"190"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://hexwell.studio/"},{"@type":"ListItem","position":2,"name":"Landing pages","item":"https://hexwell.studio/landing-page-design/"}]}]}</script>\n'
out=head+open('landing-main.html').read()+'\n'+footer+ld+'<script>\n'+open('landing.js').read()+'</script>\n</body>\n</html>\n'
open('landing.html','w').write(out)
