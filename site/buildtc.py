s=open('templates.html').read()
tok=open('tokens.css').read()
dark="--bg: #0d0a17; --bg-2: #141022; --ink: #f4f1fb; --muted: #a39db3; --line: rgba(244,241,251,.10); --line-2: rgba(244,241,251,.20); --card: rgba(26,21,42,.72); --accent-violet: #b36bff; --accent-pink: #ff6fc2; --accent-orange: #ffb020; --glow-1: rgba(154,53,255,.32); --glow-2: rgba(255,79,180,.18); --glow-3: rgba(255,176,32,.10); --shadow: 0 40px 100px rgba(0,0,0,.55); color-scheme: dark;"
tok=tok.split('@media (prefers-color-scheme: dark)')[0].replace('color-scheme: light;','')+':root { '+dark+' }\n'
comp=open('components.css').read()
s=s.replace('<link rel="stylesheet" href="tokens.css">\n<link rel="stylesheet" href="components.css">\n','')
s=s.replace('<style>','<style>\n'+tok+comp,1)
s=s.replace('<title>Webflow Template Customization - Hexwell Studio</title>','<title>Template Customization Page</title>')
s=s.replace('.nav { position: sticky; top: 0;','.nav { position: sticky; top: env(safe-area-inset-top, 0px);')
assert 'rel="stylesheet"' not in s
open('templates-pub.html','w').write(s);print(len(s))
