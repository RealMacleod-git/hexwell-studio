import re
s=open('home.html').read()
tok=open('tokens.css').read()
dark="--bg: #0d0a17; --bg-2: #141022; --ink: #f4f1fb; --muted: #a39db3; --line: rgba(244,241,251,.10); --line-2: rgba(244,241,251,.20); --card: rgba(26,21,42,.72); --accent-violet: #b36bff; --accent-pink: #ff6fc2; --accent-orange: #ffb020; --glow-1: rgba(154,53,255,.32); --glow-2: rgba(255,79,180,.18); --glow-3: rgba(255,176,32,.10); --shadow: 0 40px 100px rgba(0,0,0,.55); color-scheme: dark;"
tok=tok.split('@media (prefers-color-scheme: dark)')[0].replace('color-scheme: light;','')+':root { '+dark+' }\n'
comp=open('components.css').read()
head=re.search(r'<head>(.*?)</head>',s,re.S).group(1)
style=re.search(r'<style>(.*?)</style>',head,re.S).group(1).replace('.nav { position: sticky; top: 0;','.nav { position: sticky; top: env(safe-area-inset-top, 0px);')
body=re.search(r'<body>(.*)</body>',s,re.S).group(1)
out='<title>Hexwell Studio Homepage</title>\n<style>\n'+tok+comp+style+'\nbody::before { content: ""; position: fixed; inset: 0 0 auto; height: env(safe-area-inset-top, 0px); z-index: 60; background: var(--bg); }\n</style>\n'+body
open('index.html','w').write(out);print(len(out))
