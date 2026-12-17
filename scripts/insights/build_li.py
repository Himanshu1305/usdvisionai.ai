#!/usr/bin/env python3
"""Builds the LinkedIn import bundle (li.json) for an article: usage build_li.py <slug> "<title>"."""
import json, re, subprocess, sys, os
from bs4 import BeautifulSoup
slug, title = sys.argv[1], sys.argv[2]
root = os.path.dirname(os.path.abspath(__file__)) + '/../..'
A = f'{root}/shadcn-ui/public/assets/insights/{slug}'
html = subprocess.run(['node', '-e', "const{marked}=require('marked');process.stdout.write(marked.parse(require('fs').readFileSync(0,'utf8')))"],
                      input=open(f'{root}/scripts/insights/{slug}/article.md').read(), capture_output=True, text=True, cwd=f'{root}/shadcn-ui').stdout
s = BeautifulSoup(html, 'html.parser')
U = f'https://usdvisionai.com/blog/{slug}'
svgfile = {}
for f in s.find_all('figure'):
    src = f.img['src']; k = re.search(r'/(v\d)-', src).group(1).upper(); svgfile[k] = os.path.basename(src)
    p = s.new_tag('p'); p.string = f'[[{k}]]'; f.replace_with(p)
d = s.find('div', class_='takeaways')
if d:
    h2 = s.new_tag('h2'); h2.string = 'Key takeaways'; ul = d.find('ul'); d.replace_with(h2); h2.insert_after(ul)
for t in s.find_all('table'):
    hs = [th.get_text(strip=True) for th in t.find('thead').find_all('th')]
    ul = s.new_tag('ul')
    for tr in t.find('tbody').find_all('tr'):
        c = [td.decode_contents().strip() for td in tr.find_all('td')]
        li = '<li><strong>' + re.sub(r'</?strong>', '', c[0]) + '</strong>: ' + '; '.join(f'{(hs[i+1] if i == 0 else hs[i+1].lower())}: {v}' for i, v in enumerate(c[1:])) + '</li>'
        ul.append(BeautifulSoup(li, 'html.parser'))
    t.replace_with(ul)
for i in s.find_all('input'): i.decompose()
for b in s.find_all('blockquote'):
    p = s.new_tag('p'); p.append(BeautifulSoup('<em>' + b.decode_contents().strip() + '</em>', 'html.parser')); b.replace_with(p)
for a in s.find_all('a'):
    if a['href'].startswith('/'): a['href'] = 'https://usdvisionai.com' + a['href']
for tag in s.find_all(True):
    for at in ['class', 'id']: tag.attrs.pop(at, None)
out = str(s).replace('\n', '')
out = f'<p><em>Originally published on <a href="{U}">usdvisionai.com</a>.</em></p>' + out
out += '<p><em>USD Vision AI designs and builds AI automation and custom AI software for businesses. Talk to us: <a href="https://usdvisionai.com/contact/">usdvisionai.com/contact</a></em></p>'
parts = re.split(r'<p>\[\[V\d\]\]</p>', out); order = re.findall(r'\[\[(V\d)\]\]', out)
json.dump({'title': title, 'parts': parts, 'order': order, 'svg': {k: open(f'{A}/{v}').read() for k, v in svgfile.items()}, 'cover': open(f'{A}/cover.svg').read()}, open(f'{A}/li.json', 'w'))
print(order, [len(p) for p in parts])
