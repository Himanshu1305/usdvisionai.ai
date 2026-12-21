"""Generate public/assets/academy-certificate.js (window.USDCert).

Draws the Academy certificate as one SVG (landscape A4, 1123x794) so the
same drawing is used on screen, for print/PDF and for PNG download.
Static artwork (border, guilloche, frame, flourish, laurel, logo) is baked
here; name, course, date and QR are filled in by the browser.
"""
import json, math, os
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'shadcn-ui', 'public', 'assets', 'academy-certificate.js')
L = json.load(open(os.path.join(HERE, 'logo_paths.json')))
W, H = 1123, 794
GOLD, NAVY, TEAL, PAPER, INK = '#b8913e', '#10233f', '#0a4f6b', '#fbf7ec', '#1d3a6e'
LG = '#c9a962'

def guilloche():
    out = []
    for k in range(34):
        y0 = 40 + k * 21; amp = 7 + 3 * math.sin(k * 0.7); ph = k * 0.45
        pts = ' '.join(f"{'M' if x == 0 else 'L'}{x},{y0 + amp*math.sin(x/38+ph) + 3*math.sin(x/11+ph*2):.1f}" for x in range(0, W + 1, 8))
        out.append(f'<path d="{pts}"/>')
    return f'<g fill="none" stroke="{TEAL}" stroke-opacity=".07" stroke-width=".7">{"".join(out)}</g>'

T = 12
def defs(uid):
    return (f'<pattern id="{uid}t" width="{T*2}" height="{T*2}" patternUnits="userSpaceOnUse">'
            f'<rect width="{T*2}" height="{T*2}" fill="{PAPER}"/>'
            f'<circle cx="{T}" cy="{T}" r="8.2" fill="none" stroke="{TEAL}" stroke-width="1.4"/>'
            f'<path d="M{T} {T-5}L{T+5} {T}L{T} {T+5}L{T-5} {T}Z" fill="{GOLD}"/><circle cx="{T}" cy="{T}" r="1.4" fill="{PAPER}"/>'
            + ''.join(f'<circle cx="{x}" cy="{y}" r="1.6" fill="{TEAL}"/>' for x in (0, T*2) for y in (0, T*2)) +
            '</pattern>'
            f'<linearGradient id="{uid}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9b866"/><stop offset="1" stop-color="#a47a28"/></linearGradient>'
            f'<mask id="{uid}e" maskUnits="userSpaceOnUse" x="-20" y="0" width="260" height="160"><rect x="-20" y="0" width="260" height="160" fill="#fff"/><path d="{L["EYE"]}" fill="#000"/></mask>')

def frame(uid):
    o, b = 10, 26
    s = (f'<path fill-rule="evenodd" fill="url(#{uid}t)" d="M{o},{o}H{W-o}V{H-o}H{o}Z M{o+b},{o+b}V{H-o-b}H{W-o-b}V{o+b}Z"/>'
         f'<rect x="{o}" y="{o}" width="{W-2*o}" height="{H-2*o}" fill="none" stroke="{NAVY}" stroke-width="1.6"/>'
         f'<rect x="{o+b}" y="{o+b}" width="{W-2*(o+b)}" height="{H-2*(o+b)}" fill="none" stroke="{NAVY}" stroke-width="1.6"/>')
    def notched(i, r):
        x0, y0, x1, y1 = i, i, W - i, H - i
        return (f'M{x0+r},{y0}H{x1-r}A{r},{r} 0 0 0 {x1},{y0+r}V{y1-r}A{r},{r} 0 0 0 {x1-r},{y1}'
                f'H{x0+r}A{r},{r} 0 0 0 {x0},{y1-r}V{y0+r}A{r},{r} 0 0 0 {x0+r},{y0}Z')
    s += f'<path d="{notched(52,30)}" fill="none" stroke="{TEAL}" stroke-width="1.6"/><path d="{notched(58,26)}" fill="none" stroke="{GOLD}" stroke-width=".9"/>'
    for cx, cy in [(52, 52), (W-52, 52), (52, H-52), (W-52, H-52)]:
        s += (f'<circle cx="{cx}" cy="{cy}" r="15" fill="{PAPER}" stroke="{TEAL}" stroke-width="1.6"/>'
              f'<circle cx="{cx}" cy="{cy}" r="10" fill="none" stroke="{GOLD}" stroke-width="1.6"/><circle cx="{cx}" cy="{cy}" r="5" fill="{TEAL}"/>')
    return s

def flourish(cx, cy, w=330):
    c = w / 2; x0 = cx - c; y0 = cy - 12
    g = f'<g transform="translate({x0},{y0})"><g fill="none" stroke="{GOLD}" stroke-width="1.3" stroke-linecap="round">'
    g += f'<path d="M6 12H{c-46}"/><path d="M{c+46} 12H{w-6}"/>'
    for sgn in (-1, 1):
        x = c + sgn * 44
        g += f'<path d="M{x} 12c{-sgn*6}-9 {-sgn*18}-9 {-sgn*22} 0c{-sgn*3} 7 {-sgn*12} 7 {-sgn*14} 1"/><path d="M{x} 12c{-sgn*6} 9 {-sgn*18} 9 {-sgn*22} 0"/>'
    g += f'</g><path d="M{c} 4L{c+8} 12L{c} 20L{c-8} 12Z" fill="{GOLD}"/><circle cx="{c}" cy="12" r="2" fill="{PAPER}"/></g>'
    return g

def wreath(uid, cx, top, size=180, R=78):
    s = size / 200
    g = f'<g transform="translate({cx},{top + size/2}) scale({s:.3f})" fill="url(#{uid}g)">'
    for sgn in (-1, 1):
        for i in range(11):
            a = math.radians(250 - i * 13.5)
            x = sgn * abs(R * math.cos(a)); y = -R * math.sin(a)
            ang = math.degrees(math.atan2(y, x)) + 90 * sgn
            g += f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="5.2" ry="13" transform="rotate({ang - sgn*28:.1f} {x:.1f} {y:.1f})"/>'
    g += '<path d="M-14 86Q0 78 14 86" fill="none" stroke="#a47a28" stroke-width="3"/></g>'
    return g

def logo(uid, x, y, w, vb, navy, rule, op=1):
    vx, vy, vw, vh = vb; s = w / vw; h = vh * s
    cx, cy, r = L['PUPIL']; rx, ry, rw, rh = L['RULE']
    g = f'<g transform="translate({x - vx*s:.2f},{y - vy*s:.2f}) scale({s:.4f})" opacity="{op}">'
    if navy: g += f'<rect x="{vx}" y="{vy}" width="{vw}" height="{vh}" rx="12" fill="#1c2e46"/>'
    g += (f'<g fill="{LG}"><path d="{L["U"]}"/><path d="{L["S"]}"/><path d="{L["D"]}" mask="url(#{uid}e)"/>'
          f'<circle cx="{cx}" cy="{cy}" r="{r}"/><rect x="{rx}" y="{ry}" width="{rw}" height="{rh}" fill="{rule}"/><path d="{L["VISION_AI"]}"/></g></g>')
    return g, h

def static(uid):
    bw = 118; badge, bh = logo(uid, 561.5 - bw/2, 74, bw, (-4, 14, 212, 134), True, '#8c8a80')
    wm, _ = logo(uid, 561.5 - 220, 307, 440, (10, 29, 189, 105), False, '#b8a77f', op=.07)
    bx, by = 561.5 - bw/2, 74
    rings = (f'<rect x="{bx-6}" y="{by-6}" width="{bw+12}" height="{bh+12}" rx="13" fill="{PAPER}" stroke="{TEAL}" stroke-width="1"/>'
             f'<rect x="{bx-2}" y="{by-2}" width="{bw+4}" height="{bh+4}" rx="9.5" fill="none" stroke="{GOLD}" stroke-width="2"/>')
    return (f'<rect width="{W}" height="{H}" fill="{PAPER}"/>{guilloche()}{frame(uid)}{wm}{rings}{badge}'
            f'{flourish(561.5, 204)}{wreath(uid, 561.5, 500)}')

STATIC = static('__U__')
DEFS = defs('__U__')
js = r'''/* USD Vision AI Academy certificate renderer. Generated by scripts/brand/make_certificate_js.py */
(function(){
var W=1123,H=794,SERIF="Georgia,'Times New Roman',serif";
var DEFS=%s, ART=%s;
var C={
 F:{t:'AI Foundations',lvl:'Level 1 \u00b7 Understand',l1:', a self-paced course of twelve lessons with practice, a capstone',l2:'and a reflection, at USD Vision AI Academy.'},
 D:{t:'AI Deep Dive',lvl:'Level 2 \u00b7 Judge',l1:', a self-paced course of twelve lessons of evidence, controls and',l2:'decision scenarios, at USD Vision AI Academy.'},
 B:{t:'AI Builder',lvl:'Level 3 \u00b7 Build',l1:', a self-paced course of twelve lessons on designing AI products that',l2:'hold up in the real world, at USD Vision AI Academy.'}
};
function code(course){course=String(course||'');if(/^F$|Foundations/i.test(course))return'F';if(/^D$|Deep Dive/i.test(course))return'D';if(/^B$|Builder/i.test(course))return'B';return null}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var ctx=null;function tw(font,text,ls){try{ctx=ctx||document.createElement('canvas').getContext('2d');ctx.font=font;return ctx.measureText(text).width+(ls||0)*text.length}catch(e){return text.length*10}}
function qr(url,x,y,size){if(typeof qrcode!=='function')return'';var q=qrcode(0,'M');q.addData(url);q.make();var n=q.getModuleCount(),c=size/n,d='';
 for(var r=0;r<n;r++)for(var k=0;k<n;k++)if(q.isDark(r,k))d+='M'+(x+k*c).toFixed(2)+' '+(y+r*c).toFixed(2)+'h'+c.toFixed(2)+'v'+c.toFixed(2)+'h-'+c.toFixed(2)+'z';
 return '<rect x="'+(x-4)+'" y="'+(y-4)+'" width="'+(size+8)+'" height="'+(size+8)+'" fill="#fff"/><path d="'+d+'" fill="#10233f"/>'}
function svg(o){
 var k=code(o.course)||'F',c=C[k],uid='uc'+Math.random().toString(36).slice(2,8),cx=561.5;
 var dt=new Date(String(o.issued).slice(0,10)+'T00:00:00Z');var ds=isNaN(dt)?String(o.issued):dt.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
 var name=String(o.name||'').trim(),fs=44,nw=tw('italic 44px '+SERIF,name);if(nw>720){fs=Math.max(26,44*720/nw);nw=tw('italic '+fs+'px '+SERIF,name)}
 var ul=Math.max(300,nw+60),pw=tw('700 11px '+SERIF,c.lvl.toUpperCase(),1.76)+30;
 var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="'+esc('Certificate of Completion: '+c.t+', awarded to '+name)+'">';
 s+='<defs>'+DEFS.split('__U__').join(uid)+'</defs>'+ART.split('__U__').join(uid);
 s+='<g font-family="'+SERIF+'" text-anchor="middle">';
 s+='<text x="'+cx+'" y="184" font-size="12.5" font-weight="700" letter-spacing="4" fill="#0a4f6b">USD VISION AI ACADEMY</text>';
 s+='<text x="'+cx+'" y="254" font-size="46" font-weight="700" letter-spacing="2.8" fill="#1d3a6e">CERTIFICATE OF COMPLETION</text>';
 s+='<rect x="'+(cx-pw/2)+'" y="271" width="'+pw+'" height="26" rx="13" fill="#fbf7ec" stroke="#b8913e" stroke-width="1.4"/>';
 s+='<text x="'+cx+'" y="288" font-size="11" font-weight="700" letter-spacing="1.76" fill="#0a4f6b">'+esc(c.lvl.toUpperCase())+'</text>';
 s+='<text x="'+cx+'" y="328" font-size="19" font-style="italic" fill="#2c3f63">This is to certify that</text>';
 s+='<text x="'+cx+'" y="390" font-size="'+fs.toFixed(1)+'" font-style="italic" fill="#10233f">'+esc(name)+'</text>';
 s+='<line x1="'+(cx-ul/2)+'" y1="412" x2="'+(cx+ul/2)+'" y2="412" stroke="#b8913e" stroke-width="1.5"/>';
 s+='<text x="'+cx+'" y="444" font-size="19" font-style="italic" fill="#2c3f63">has successfully completed <tspan font-style="normal" font-weight="700" fill="#0a4f6b">'+esc(c.t)+'</tspan>'+esc(c.l1)+'</text>';
 s+='<text x="'+cx+'" y="474" font-size="19" font-style="italic" fill="#2c3f63">'+esc(c.l2)+'</text>';
 s+='<text x="260" y="606" font-size="18" fill="#2c3f63">'+esc(ds)+'</text><line x1="130" y1="621" x2="390" y2="621" stroke="#b8913e" stroke-width="1.5"/>';
 s+='<text x="260" y="640" font-size="11" font-weight="700" letter-spacing="1.8" fill="#1d3a6e">DATE OF ISSUE</text>';
 s+='<text x="863" y="616" font-size="27" fill="#0a4f6b" font-family="\'Segoe Script\',\'Brush Script MT\',\'Lucida Handwriting\',cursive">USD Vision AI Team</text><line x1="733" y1="629" x2="993" y2="629" stroke="#b8913e" stroke-width="1.5"/>';
 s+='<text x="863" y="648" font-size="11" font-weight="700" letter-spacing="1.8" fill="#1d3a6e">AUTHORISED SIGNATORY</text>';
 s+='<text x="'+cx+'" y="642" font-size="9.5" font-weight="600" font-family="system-ui,-apple-system,Segoe UI,sans-serif" fill="#10233f">Scan to verify</text>';
 s+='<text x="'+cx+'" y="711" font-size="10.5" fill="#6b7383">Self-paced course completion. Not a professional licence or exam. Verify at usdvisionai.com/academy/verify</text>';
 s+='<text x="'+cx+'" y="727" font-size="10.5" fill="#6b7383">Issued by USD Vision AI LLP, a DPIIT-recognised startup</text>';
 s+='</g>'+qr(o.verifyUrl||'https://usdvisionai.com/academy/verify/',cx-40,548,80)+'</svg>';
 return s}
var CSS='.usdc-wrap{position:relative;width:100%%;max-width:1123px;margin:18px auto;aspect-ratio:1123/794;box-shadow:0 10px 30px rgba(16,35,63,.16);background:#fbf7ec}.usdc-wrap svg{position:absolute;inset:0;width:100%%;height:100%%;display:block}'+
 '@media print{@page{size:A4 landscape;margin:0}html,body{margin:0!important;padding:0!important;background:#fff!important}body *{visibility:hidden!important}.usdc-wrap,.usdc-wrap *{visibility:visible!important}.usdc-wrap{position:fixed!important;left:0;top:0;width:297mm!important;max-width:none!important;height:210mm!important;margin:0!important;box-shadow:none!important;aspect-ratio:auto}}';
function css(){if(document.getElementById('usdc-css'))return;var st=document.createElement('style');st.id='usdc-css';st.textContent=CSS;document.head.appendChild(st)}
function render(el,o){css();el.innerHTML='<div class="usdc-wrap">'+svg(o)+'</div>';return el.querySelector('svg')}
function png(el,filename){var sv=el.querySelector('svg');if(!sv)return;var data=new XMLSerializer().serializeToString(sv);var img=new Image();
 img.onload=function(){var cv=document.createElement('canvas');cv.width=W*2;cv.height=H*2;var g=cv.getContext('2d');g.fillStyle='#fbf7ec';g.fillRect(0,0,cv.width,cv.height);g.drawImage(img,0,0,cv.width,cv.height);
  cv.toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=filename||'USD-Vision-AI-Academy-Certificate.png';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)},'image/png')};
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(data)}
window.USDCert={render:render,svg:svg,png:png,code:code,title:function(c){var k=code(c);return k?C[k].t:String(c||'')}};
})();
''' % (json.dumps(DEFS), json.dumps(STATIC))
open(OUT, 'w').write(js)
print('wrote', os.path.relpath(OUT), len(js), 'bytes')
