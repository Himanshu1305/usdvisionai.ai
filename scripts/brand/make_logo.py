"""Build the official USD Vision AI logo files from vector paths.

The paths in logo_paths.json were fitted to the official logo artwork
(DM Sans letterforms plus the custom eye cut in the D). Run:
    python3 scripts/brand/make_logo.py
"""
import json, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, '..', '..', 'shadcn-ui', 'public')
L = json.load(open(os.path.join(HERE, 'logo_paths.json')))
GOLD, NAVY = '#c9a962', '#1c2e46'

def body(uid, rule):
    x, y, w, h = L['RULE']; cx, cy, r = L['PUPIL']
    return (f'<g fill="{GOLD}"><path d="{L["U"]}"/><path d="{L["S"]}"/>'
            f'<path d="{L["D"]}" mask="url(#{uid})"/><circle cx="{cx}" cy="{cy}" r="{r}"/>'
            + (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{rule}"/><path d="{L["VISION_AI"]}"/>' if rule else '')
            + '</g>')

def svg(vb, uid, navy=False, rule='#b8a77f', radius=0, px=None):
    vx, vy, vw, vh = vb
    px = px or round(vw * 8)
    bg = f'<rect x="{vx}" y="{vy}" width="{vw}" height="{vh}" rx="{radius}" fill="{NAVY}"/>' if navy else ''
    mask = (f'<mask id="{uid}" maskUnits="userSpaceOnUse" x="{vx}" y="{vy}" width="{vw}" height="{vh}">'
            f'<rect x="{vx}" y="{vy}" width="{vw}" height="{vh}" fill="#fff"/><path d="{L["EYE"]}" fill="#000"/></mask>')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vx} {vy} {vw} {vh}" width="{px}" '
            f'height="{round(px * vh / vw)}" role="img" aria-label="USD Vision AI"><defs>{mask}</defs>{bg}{body(uid, rule)}</svg>\n')

out = {
    'assets/usd-vision-ai-logo.svg': svg((10, 29, 189, 105), 'usdEyeT'),
    'assets/usd-vision-ai-logo-navy.svg': svg((-4, 14, 212, 134), 'usdEyeN', navy=True, rule='#8c8a80'),
    'assets/usd-vision-ai-mark.svg': svg((16, 29, 172, 77), 'usdEyeM', rule=None),
    'favicon.svg': svg((8, -26.5, 188, 188), 'usdEyeF', navy=True, rule=None, radius=30, px=64),
}
for rel, s in out.items():
    open(os.path.join(PUB, rel), 'w').write(s)
    print('wrote', rel)
# raster copies for email and social (SVG is not shown by most mail clients)
for rel, w in [('assets/usd-vision-ai-logo-navy.svg', 1200), ('favicon.svg', 512)]:
    png = os.path.join(PUB, rel.replace('.svg', '.png') if 'favicon' not in rel else 'assets/usd-vision-ai-icon-512.png')
    subprocess.run(['rsvg-convert', '-w', str(w), os.path.join(PUB, rel), '-o', png], check=True)
    print('wrote', os.path.relpath(png, PUB))
