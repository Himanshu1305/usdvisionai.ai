"""Original SVG diagram generator for the AI Essentials pages (no logos, no real people)."""
import html, textwrap

INK="#10233f"; TEAL="#0a6a8b"; GOLD="#b8923f"; BG="#f4f8fd"; LINE="#c7d8ef"; CARD="#ffffff"
W=960

def esc(s): return html.escape(s, quote=True)

def wrap(s, n):
    return textwrap.wrap(s, n) or [""]

def text_lines(x, y, lines, size, weight=400, fill=INK, anchor="middle", lh=1.3):
    out=[]
    for i,l in enumerate(lines):
        out.append(f'<text x="{x}" y="{y+i*size*lh:.0f}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{esc(l)}</text>')
    return "".join(out)

def head(title, h, alt):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {h}" width="{W}" height="{h}" role="img" aria-label="{esc(alt)}" '
            f'font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif">'
            f'<rect width="{W}" height="{h}" rx="18" fill="{BG}"/><rect x="1" y="1" width="{W-2}" height="{h-2}" rx="17" fill="none" stroke="{LINE}" stroke-width="2"/>'
            f'<text x="40" y="52" font-size="22" font-weight="700" fill="{TEAL}">{esc(title)}</text>'
            f'<rect x="40" y="64" width="64" height="4" rx="2" fill="{GOLD}"/>')

def foot(note, h):
    if not note: return ""
    return f'<text x="{W/2}" y="{h-24}" font-size="17" text-anchor="middle" fill="{INK}" font-style="italic">{esc(note)}</text>'

def flow(title, alt, boxes, note=None):
    n=len(boxes); gap=44; m=40
    bw=(W-2*m-gap*(n-1))/n; bh=190; top=96; h=top+bh+(70 if note else 40)
    cw=max(8,int(bw/12.6)); sw=max(10,int(bw/10.0))
    s=[head(title,h,alt)]
    for i,(hd,sub) in enumerate(boxes):
        x=m+i*(bw+gap)
        s.append(f'<rect x="{x:.0f}" y="{top}" width="{bw:.0f}" height="{bh}" rx="14" fill="{CARD}" stroke="{TEAL}" stroke-width="2"/>')
        s.append(f'<circle cx="{x+26:.0f}" cy="{top+26}" r="15" fill="{TEAL}"/><text x="{x+26:.0f}" y="{top+32}" font-size="16" font-weight="700" fill="#fff" text-anchor="middle">{i+1}</text>')
        hl=wrap(hd,cw); s.append(text_lines(x+bw/2, top+70, hl, 19, 700))
        s.append(text_lines(x+bw/2, top+70+len(hl)*25+10, wrap(sub,sw)[:5], 16, 400, "#33496b"))
        if i<n-1:
            ax=x+bw+6; ay=top+bh/2
            s.append(f'<path d="M{ax:.0f} {ay} h{gap-18} m-10 -9 l10 9 l-10 9" fill="none" stroke="{GOLD}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>')
    s.append(foot(note,h)); s.append("</svg>")
    return "".join(s)

def cols(title, alt, columns, note=None, vs=True):
    n=len(columns); gap=40 if (vs and n==2) else 24; m=40
    cwid=(W-2*m-gap*(n-1))/n; top=96
    cw=max(10,int(cwid/12.4)); sw=max(12,int(cwid/10.2))
    # estimate height
    maxh=0; blocks=[]
    for hd,lines in columns:
        hl=wrap(hd,cw); body=[]
        for l in lines: body.append(wrap(l,sw))
        hh=34+len(hl)*26+16+sum(len(b)*21+14 for b in body)+16
        maxh=max(maxh,hh); blocks.append((hl,body))
    maxh=max(maxh,170); h=top+maxh+(70 if note else 40)
    s=[head(title,h,alt)]
    for i,(hl,body) in enumerate(blocks):
        x=m+i*(cwid+gap); accent=TEAL if i==0 or n>2 else GOLD
        s.append(f'<rect x="{x:.0f}" y="{top}" width="{cwid:.0f}" height="{maxh}" rx="14" fill="{CARD}" stroke="{accent}" stroke-width="2"/>')
        s.append(f'<rect x="{x:.0f}" y="{top}" width="{cwid:.0f}" height="8" rx="4" fill="{accent}"/>')
        y=top+44; s.append(text_lines(x+cwid/2,y,hl,20,700)); y+=len(hl)*26+10
        for b in body:
            s.append(f'<circle cx="{x+24:.0f}" cy="{y-5}" r="4" fill="{GOLD}"/>')
            s.append(text_lines(x+40,y,b,16,400,"#33496b","start",1.3)); y+=len(b)*21+14
        if vs and n==2 and i==0:
            cx=x+cwid+gap/2; cy=top+maxh/2
            s.append(f'<circle cx="{cx:.0f}" cy="{cy:.0f}" r="20" fill="{GOLD}"/><text x="{cx:.0f}" y="{cy+6:.0f}" font-size="16" font-weight="700" fill="#fff" text-anchor="middle">vs</text>')
    s.append(foot(note,h)); s.append("</svg>")
    return "".join(s)

def grid(title, alt, items, per_row=4, note=None, numbered=False):
    n=len(items); rows=(n+per_row-1)//per_row; gap=20; m=40
    cwid=(W-2*m-gap*(per_row-1))/per_row; ch=140; top=96
    h=top+rows*ch+(rows-1)*gap+(70 if note else 40)
    cw=max(8,int(cwid/12.4)); sw=max(10,int(cwid/10.2))
    s=[head(title,h,alt)]
    for i,(hd,sub) in enumerate(items):
        r,c=divmod(i,per_row); x=m+c*(cwid+gap); y=top+r*(ch+gap)
        s.append(f'<rect x="{x:.0f}" y="{y}" width="{cwid:.0f}" height="{ch}" rx="12" fill="{CARD}" stroke="{TEAL}" stroke-width="2"/>')
        hl=wrap(hd,cw)[:3]
        tx=x+cwid/2
        if numbered:
            s.append(f'<circle cx="{x+22:.0f}" cy="{y+24}" r="13" fill="{GOLD}"/><text x="{x+22:.0f}" y="{y+30}" font-size="14" font-weight="700" fill="#fff" text-anchor="middle">{i+1}</text>')
        s.append(text_lines(tx,y+(34 if numbered else 36),hl,18,700,TEAL if not numbered else INK))
        if sub: s.append(text_lines(tx,y+36+len(hl)*24+4,wrap(sub,sw)[:4],15,400,"#33496b"))
    s.append(foot(note,h)); s.append("</svg>")
    return "".join(s)

def build(spec):
    kind=spec["kind"]; t=spec["title"]; alt=spec["alt"]
    if kind=="flow": return flow(t,alt,spec["items"],spec.get("note"))
    if kind=="cols": return cols(t,alt,spec["items"],spec.get("note"),spec.get("vs",True))
    if kind=="grid": return grid(t,alt,spec["items"],spec.get("per_row",4),spec.get("note"),spec.get("numbered",False))
    raise ValueError(kind)
