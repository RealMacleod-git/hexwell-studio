import re
s=open('home.html').read()
head_end=s.index('</style>')
css=''.join(open(f).read() for f in ['webflow-extra.css','wordpress-extra.css','landing-extra.css','business-extra.css','migration-extra.css','dashboard-extra.css','templates-extra.css','custom-extra.css'])
head=s[:head_end]+css+s[head_end:s.index('<main>')]
head=head.replace('<title>Hexwell Studio - Web Design and Development: Webflow, WordPress</title>','<title>Custom Web Design - Hexwell Studio</title>')
head=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Custom web design by Hexwell Studio: websites, online stores and web apps designed from scratch, straight in code, and built in Webflow or WordPress. Landing from €490, website from €1,500.">',head)
footer=s[s.index('<footer>'):s.index('<script>')]
ld='<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Service","name":"Custom web design","serviceType":"Custom website design","provider":{"@type":"Organization","name":"Hexwell Studio","url":"https://hexwell.studio/"},"areaServed":"Worldwide","offers":{"@type":"AggregateOffer","priceCurrency":"EUR","lowPrice":"490"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://hexwell.studio/"},{"@type":"ListItem","position":2,"name":"Custom design","item":"https://hexwell.studio/custom-design/"}]}]}</script>\n'
main=open('custom-top.html').read()+open('cd-contact.html').read()+open('cd-dialog.html').read()+'</main>\n'
out=head+main+'\n'+footer+ld+'<script>\n'+open('custom.js').read()+'</script>\n</body>\n</html>\n'
open('custom.html','w').write(out)
