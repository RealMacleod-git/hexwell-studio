import re
s=open('home.html').read()
head_end=s.index('</style>')
css=''.join(open(f).read() for f in ['webflow-extra.css','wordpress-extra.css','landing-extra.css','business-extra.css','migration-extra.css','dashboard-extra.css','templates-extra.css','custom-extra.css','work-extra.css'])
head=s[:head_end]+css+s[head_end:s.index('<main>')]
head=head.replace('<title>Hexwell Studio - Web Design and Development: Webflow, WordPress</title>','<title>Web Design Portfolio - Hexwell Studio</title>')
head=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Our web design portfolio: live sites and templates designed and built in Webflow, WordPress and code, plus design concepts. Every project honestly labelled.">',head)
footer=s[s.index('<footer>'):s.index('<script>')]
ld='<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"CollectionPage","name":"Web design portfolio","url":"https://hexwell.studio/work/","isPartOf":{"@type":"WebSite","name":"Hexwell Studio","url":"https://hexwell.studio/"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://hexwell.studio/"},{"@type":"ListItem","position":2,"name":"Work","item":"https://hexwell.studio/work/"}]}]}</script>\n'
main=open('work-main.html').read()
out=head+main+'\n'+footer+ld+'<script>\n'+open('work.js').read()+'</script>\n</body>\n</html>\n'
open('work.html','w').write(out)
