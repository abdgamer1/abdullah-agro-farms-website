"""Run once before deploying:  python set-domain.py https://your-domain.com"""
import sys,pathlib
new=sys.argv[1].rstrip('/')
for f in [*pathlib.Path('.').glob('*.html'),pathlib.Path('sitemap.xml'),pathlib.Path('robots.txt')]:
    f.write_text(f.read_text(encoding='utf-8').replace('https://www.example.com',new),encoding='utf-8')
print('Domain set to',new)
