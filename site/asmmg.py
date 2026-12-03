import sys
import re
s=open('home.html').read()
head_end=s.index('</style>')
head=s[:head_end]+open('webflow-extra.css').read()+open('wordpress-extra.css').read()+open('landing-extra.css').read()+open('business-extra.css').read()+open('migration-extra.css').read()+s[head_end:s.index('<main>')]
head=head.replace('<title>Hexwell Studio - Web Design and Development: Webflow, WordPress</title>','<title>Website Migration Services - Hexwell Studio</title>')
head=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Website migration between WordPress, Webflow and Tilda without losing Google rankings: URLs, redirects, metadata and design moved. To Webflow from €390, to WordPress from €590.">',head)
footer=s[s.index('<footer>'):s.index('<script>')]
ld='<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Service","name":"Website migration","serviceType":"Website migration","provider":{"@type":"Organization","name":"Hexwell Studio","url":"https://hexwell.studio/"},"areaServed":"Worldwide","offers":{"@type":"AggregateOffer","priceCurrency":"EUR","lowPrice":"390"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://hexwell.studio/"},{"@type":"ListItem","position":2,"name":"Migration","item":"https://hexwell.studio/migration/"}]}]}</script>\n'
out=head+open('migration-main.html').read().replace('<!--PRICING-->',open(sys.argv[1]).read())+'\n'+footer+ld+'<script>\n'+open('migration.js').read()+'</script>\n</body>\n</html>\n'
open(sys.argv[2],'w').write(out)
