import re
s=open('home.html').read()
head_end=s.index('</style>')
head=s[:head_end]+open('webflow-extra.css').read()+open('wordpress-extra.css').read()+open('landing-extra.css').read()+open('business-extra.css').read()+s[head_end:s.index('<main>')]
head=head.replace('<title>Hexwell Studio - Web Design and Development: Webflow, WordPress</title>','<title>Small Business Website Design - Hexwell Studio</title>')
head=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Small business website design by Hexwell Studio: 10-15 page company websites in Webflow or WordPress with CMS, SEO and Google Business Profile. From €290.">',head)
footer=s[s.index('<footer>'):s.index('<script>')]
ld='<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Service","name":"Business website design","serviceType":"Small business website design","provider":{"@type":"Organization","name":"Hexwell Studio","url":"https://hexwell.studio/"},"areaServed":"Worldwide","offers":{"@type":"AggregateOffer","priceCurrency":"EUR","lowPrice":"290"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://hexwell.studio/"},{"@type":"ListItem","position":2,"name":"Business websites","item":"https://hexwell.studio/small-business-website/"}]}]}</script>\n'
out=head+open('business-main.html').read()+'\n'+footer+ld+'<script>\n'+open('business.js').read()+'</script>\n</body>\n</html>\n'
open('business.html','w').write(out)
