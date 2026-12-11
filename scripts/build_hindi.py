#!/usr/bin/env python3
"""Generate static Hindi Academy pages under /hi/academy/ from content/hindi/hindi.json."""
import json, os, re, sys, html
sys.path.insert(0, os.path.dirname(__file__))
import build_essentials as E

ROOT = E.ROOT; PUB = E.PUB; BASE = E.BASE; esc = E.esc
D = json.load(open(f"{ROOT}/content/hindi/hindi.json", encoding="utf-8"))
H = "/hi/academy"
NAV = [("", "परिचय"), ("/courses/", "कोर्स"), ("/judge/grounding-evaluation/", "AI निर्णय"), ("/labs/", "लैब"), ("/students/", "छात्र"),
       ("/scenarios/", "स्थितियाँ"), ("/how-it-works/", "कैसे सीखें"), ("/faq/", "सवाल-जवाब")]
EN = {  # English counterpart for each Hindi page
    "": "/academy/", "/courses/": "/academy/courses/", "/labs/": "/academy/labs/", "/students/": "/academy/students/",
    "/scenarios/": "/academy/scenarios/", "/how-it-works/": "/academy/how-it-works/", "/faq/": "/academy/faq/",
    "/judge/grounding-evaluation/": "/academy/judge/grounding-evaluation/", "/data-use/": "/academy/data-use/", "/why-this-academy/": "/academy/why-this-academy/",
}
# Honest wording: no sign-in / saved-progress claims (that portal is not live).
FIX = {
    "Public learning के लिए account जरूरी नहीं": ("Account की जरूरत नहीं",
        "Course, lab और simulation के लिए login, payment या email capture आवश्यक नहीं है।"),
    "Local और optional account progress": ("आपकी progress कहाँ रहती है",
        "इन pages पर progress कहीं save नहीं होती। कोई learner account या profile नहीं बनता।"),
    "Account choices": ("आपके विकल्प",
        "हम learner record नहीं रखते, इसलिए download या deletion के लिए कुछ नहीं है। सवाल हो तो academy@usdvisionai.com पर लिखें।"),
    "क्या account चाहिए?": ("क्या account चाहिए?", "नहीं। Course, lab और simulation account, payment या email capture नहीं मांगते।"),
    "क्या completion certificate है?": ("क्या completion certificate है?",
        "Certificate English Academy के Foundations course के लिए है। इन हिंदी pages पर certificate नहीं मिलता; यह learning feedback है, professional certification या job outcome नहीं।"),
}
INFO_DESC_FIX = {"faq": "हिंदी AI Academy के courses, labs, privacy और educational scope के जवाब।",
                 "data-use": "हिंदी Academy का data-use notice: browser learning, कोई account नहीं, no scenario collection और no external AI calls।"}

def shell(title, desc, path, body, active=None, jsonld=(), eng=None):
    canon = BASE + path
    ld = "".join(f'<script type="application/ld+json">{json.dumps(j, ensure_ascii=False)}</script>\n' for j in jsonld)
    nav = "".join(f'<a href="{H}{u}"{" aria-current=\"page\"" if u == active else ""}>{esc(n)}</a>' for u, n in NAV)
    alt = f'<link rel="alternate" hreflang="en" href="{BASE}{eng}">' if eng else ""
    return f"""<!doctype html>
<html lang="hi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)} | USD Vision AI Academy</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{canon}">{alt}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="author" content="{E.AUTHOR}">
<meta property="og:type" content="website"><meta property="og:site_name" content="{E.ORG}"><meta property="og:locale" content="hi_IN">
<meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:url" content="{canon}"><meta property="og:image" content="{E.OGIMG}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{esc(title)}"><meta name="twitter:description" content="{esc(desc)}"><meta name="twitter:image" content="{E.OGIMG}">
<link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="{E.CSS_HREF}">
{ld}</head><body>
<a class="skip" href="#main">मुख्य सामग्री पर जाएँ</a>
<header class="top"><div class="wrap nav"><a class="brand" href="{H}/"><img src="/assets/usd-vision-ai-logo.svg" alt="USD Vision AI" height="32"><span>Academy · हिंदी</span></a><nav aria-label="Academy नेविगेशन">{nav}</nav></div></header>
<main id="main" class="wrap">
{body}
</main>
<footer class="foot"><div class="wrap"><p><strong>USD Vision AI Academy · हिंदी</strong> &middot; समझें। परखें। भरोसे से बनाएँ।</p>
<p><a href="{H}/">परिचय</a> &middot; <a href="{H}/why-this-academy/">यह Academy क्यों</a> &middot; <a href="{H}/faq/">सवाल-जवाब</a> &middot; <a href="{H}/data-use/">Data use</a> &middot; <a href="/academy/">English Academy</a> &middot; <a href="/academy/contact/">संपर्क: academy@usdvisionai.com</a></p>
<p class="small">यह शैक्षिक सामग्री है; कानूनी, वित्तीय या professional सलाह नहीं। हम real learners, ratings या results का दावा नहीं करते।</p></div></footer>
</body></html>"""

def crumb(*items):
    return '<nav class="crumbs" aria-label="Breadcrumb">' + " <span>/</span> ".join(f'<a href="{u}">{esc(n)}</a>' if u else f"<span>{esc(n)}</span>" for n, u in items) + "</nav>"

def hero(eyebrow, h1, lead):
    return f'<header class="hero"><p class="eyebrow">{esc(eyebrow)}</p><h1>{esc(h1)}</h1><p class="meta">{esc(lead)}</p></header>'

def card(h, p, tag="h2", extra=""):
    return f'<article class="card"><{tag}>{esc(h)}</{tag}><p>{esc(p)}</p>{extra}</article>'

COURSES = D["f"]; LABS = D["k"]; LAB_BY = {l[0]: l for l in LABS}
def course_card(c):
    return (f'<article class="card"><span class="pill">{esc(c["level"])}</span><h2>{esc(c["title"])}</h2><p>{esc(c["description"])}</p>'
            f'<p><strong>किसके लिए:</strong> {esc(c["audience"])}</p><p><strong>समय:</strong> {esc(c["duration"])}</p>'
            f'<p><a class="btn" href="{H}/courses/{c["slug"]}/">कोर्स खोलें</a></p></article>')

pages = []  # (url path, html)
def add(path, title, desc, body, active=None, jsonld=(), eng=None):
    pages.append((path, shell(title, desc, path, body, active, jsonld, eng)))

def build():
    # landing
    body = hero("USD Vision AI Academy · हिंदी", "AI को ऐसे सीखें कि आपका निर्णय असली दुनिया में भी काम करे।",
        "AI क्या कर सकता है, उसके जवाबों को कैसे जाँचें और cost, customer, privacy, control और ownership के साथ बेहतर निर्णय कैसे लें।")
    body += '<ul class="chips"><li>मुफ़्त शुरुआत</li><li>कोई account नहीं</li><li>किसी भी AI vendor के साथ काम करे</li><li>ऐसा निर्णय जिसे आप समझा सकें</li></ul>'
    body += f'<p><a class="btn" href="{H}/courses/ai-foundations/">AI Foundations शुरू करें</a><a class="btn alt" href="{H}/judge/grounding-evaluation/">AI निर्णय मिशन देखें</a></p>'
    body += '<div class="answer"><p class="qlabel">यह Academy किसके लिए है?</p><p>उन सभी के लिए जो AI को काम में इस्तेमाल करने या परखने से पहले साफ समझ चाहते हैं: students, managers, founders और builders। भाषा हिंदी है; curriculum English Academy जैसा ही है।</p></div>'
    body += '<h2 id="paths">तीन रास्ते, एक मानक</h2><p>जहाँ आपका सवाल है, वहीं से शुरू करें।</p><div class="cards">' + "".join(course_card(c) for c in COURSES) + '</div>'
    body += '<h2 id="method">हमारा तरीका</h2><p>पहले concept समझें। फिर उसे चलाकर देखें। फिर उसकी सीमा पहचानें।</p><ul class="labels"><li>तीन pathways में 36 lessons</li><li>दस labs और एक launch-readiness mission</li><li>हर lesson में एक practice question; कोई credential claim नहीं</li></ul>'
    body += '<p class="small">कुछ और सीखना है? <a href="/academy/ai-essentials/">AI Essentials</a> (English, शुरुआती course) देखें।</p>'
    add(f"{H}/", "हिंदी में व्यावहारिक AI सीखें", "हिंदी में निःशुल्क AI learning: AI समझें, output परखें और भरोसेमंद AI decisions और products बनाना सीखें।", body, "", eng="/academy/")

    # courses index
    body = crumb(("Academy", f"{H}/"), ("कोर्स", None)) + hero("कोर्स", "AI को समझने से लेकर उसे परखने और बनाने तक।",
        "हर कोर्स English Academy के समान lesson count, topic sequence, activity और completion standard रखता है। भाषा हिंदी है; curriculum अलग नहीं है।")
    body += '<div class="cards">' + "".join(course_card(c) for c in COURSES) + '</div>'
    add(f"{H}/courses/", "हिंदी AI कोर्स", "AI Foundations, AI Deep Dive और AI Builder Masterclass: एक समान व्यावहारिक curriculum हिंदी में पढ़ें।", body, "/courses/", eng="/academy/courses/")

    # course details
    for c in COURSES:
        body = crumb(("Academy", f"{H}/"), ("कोर्स", f"{H}/courses/"), (c["title"], None)) + hero(f'{c["level"]} · {c["duration"]}', c["title"], c["description"])
        body += '<div class="answer"><p class="qlabel">आप क्या कर पाएँगे?</p><ul class="labels">' + "".join(f"<li>{esc(o)}</li>" for o in c["outcomes"]) + "</ul></div>"
        body += f'<p><strong>किसके लिए:</strong> {esc(c["audience"])}</p>'
        body += '<h2 id="lessons">पाठ सूची</h2><ol>' + "".join(f'<li><a href="#l{i+1}">{esc(l["title"])}</a></li>' for i, l in enumerate(c["lessons"])) + "</ol>"
        for i, l in enumerate(c["lessons"]):
            lab = f'<p><a class="btn alt" href="{H}{l["lab"]}/">संबंधित लैब देखें</a></p>' if l.get("lab") else ""
            body += (f'<section class="lesson" id="l{i+1}"><p class="eyebrow">पाठ {i+1} / {len(c["lessons"])}</p><h3>{esc(l["title"])}</h3>'
                     f'<p><strong>Learning objective:</strong> {esc(l["objective"])}</p><p>{esc(l["reading"])}</p>'
                     f'<h4>मुख्य concepts</h4><ul class="labels">' + "".join(f"<li>{esc(t)}</li>" for t in l["concepts"]) + '</ul>'
                     f'<p><strong>Visual / practical experiment:</strong> {esc(l["activity"])}</p>{lab}'
                     f'<p><strong>अभ्यास:</strong> {esc(l["practice"])}</p></section>')
        body += '<h2 id="done">Course completion definition</h2><p>इस learning path में हर lesson पढ़ना, उसका practice करना और जुड़े lab या mission को समझना completion है। यह किसी credential, professional certification या production capability का दावा नहीं है।</p>'
        ld = [{"@context": "https://schema.org", "@type": "Course", "name": c["title"], "description": c["description"], "inLanguage": "hi",
               "educationalLevel": c["level"], "isAccessibleForFree": True,
               "provider": {"@type": "Organization", "name": "USD Vision AI", "url": BASE}}]
        add(f'{H}/courses/{c["slug"]}/', c["title"], c["description"], body, "/courses/", ld, eng=f'/academy/courses/{c["slug"]}/')

    # labs
    body = crumb(("Academy", f"{H}/"), ("लैब", None)) + hero("Interactive labs", "AI behavior को देखकर, बदलकर और समझकर सीखें।",
        "ये English Academy के lab topics के हिंदी learning guides हैं। हर lab fixed, local और deterministic है। Interactive version के लिए English labs देखें।")
    body += '<div class="cards">' + "".join(card(l[1], l[2], "h2", f'<h3>क्या करें</h3><p>{esc(l[3])}</p><p><a class="btn" href="{H}/labs/{l[0]}/">लैब गाइड खोलें</a></p>') for l in LABS) + '</div>'
    add(f"{H}/labs/", "हिंदी AI labs", "हिंदी में AI labs: training, tokens, evaluation, economics, source trust, permissions और release controls को समझें।", body, "/labs/", eng="/academy/labs/")
    for slug, title, concept, do in LABS:
        body = crumb(("Academy", f"{H}/"), ("लैब", f"{H}/labs/"), (title, None)) + hero("Lab guide · हिंदी", title, concept)
        body += '<h2 id="learn">इस लैब में क्या सीखें</h2><ul class="labels"><li>एक technical relationship को fixed local example से देखें।</li><li>Control या boundary बदलने पर उसका practical implication समझें।</li><li>इसे real system decision में evidence, control और ownership के साथ जोड़ें।</li></ul>'
        body += f'<h2 id="try">Control बदलें, दावा नहीं।</h2><p>{esc(do)}</p>'
        body += '<h2 id="boundary">सीमा कैसे पढ़ें</h2><ul class="labels"><li><strong>बहुत संकरी सीमा:</strong> useful case छूट सकते हैं; reason दर्ज करें।</li><li><strong>बहुत चौड़ी सीमा:</strong> untested case और authority बढ़ती है; evidence और rollback देखें।</li><li><strong>Controlled middle ground:</strong> boundary को evidence, human review और measurable signal से जोड़ें।</li></ul>'
        body += '<div class="answer"><p class="qlabel">Knowledge check: इस topic के लिए जिम्मेदार अगला कदम क्या है?</p><p>Evidence, boundary, owner और recovery rule को साथ में जाँचें। केवल confident answer या appealing demo देखकर scope न बढ़ाएँ।</p></div>'
        body += f'<p><a class="btn" href="/academy/labs/{slug}/">Interactive lab (English) खोलें</a></p>'
        body += '<p class="small">यह guide external AI call नहीं करती, वास्तविक system को test नहीं करती और professional advice या certification नहीं है।</p>'
        add(f"{H}/labs/{slug}/", f"{title} लैब", f"{title} को हिंदी में fixed learning guide के माध्यम से समझें: {concept}", body, "/labs/", eng=f"/academy/labs/{slug}/")

    # mission
    M = "/judge/grounding-evaluation/"
    ev = [("Leadership update","Faster first response और customer-experience improvement report किया गया है; metric agent correction work नहीं गिनती।"),
          ("Pilot scope","Pilot केवल low-risk, well-understood questions तक था; higher-impact cases बाहर थे।"),
          ("Quality gap","Billing, account security, contract exception और policy exception में persuasive लेकिन गलत answers मिले।"),
          ("Evaluation gap","Important language groups, complex cases और production-like conditions की adequate testing नहीं हुई।"),
          ("Operations note","Agents answer correct करते हैं; hidden review work headline performance में नहीं है।"),
          ("Economics note","Model usage, review time, integration और monitoring total cost बदलते हैं।"),
          ("Control note","Accessible internal text automatically approved customer-facing truth नहीं है।"),
          ("Stakeholder view","Product, operations, finance, quality और security/privacy अलग evidence और control मांगते हैं।")]
    body = crumb(("Academy", f"{H}/"), ("AI निर्णय मिशन", None)) + hero("AI Judgment Lab · fictional composite simulation", "ऐसा AI launch approve करें जो वास्तविक परिस्थितियों में टिक सके।",
        "एक company ने limited pilot से customer-support copilot बढ़ाने का प्रस्ताव रखा है। Executive update अच्छी दिखती है। आपका काम है तय करना: broad expansion, controlled expansion या evidence gaps बंद होने तक pause?")
    body += '<div class="answer"><p class="qlabel">इस मिशन में क्या सीखेंगे?</p><p>Positive pilot, broad approval नहीं है। Fast resolution hidden correction work छिपा सकती है। Responsible decision value, evidence, control, measurement, owner और reversibility साफ करता है।</p></div>'
    body += '<h2 id="evidence">Simulated evidence board</h2><p>ये सारे cards educational composite हैं; ये किसी real company, customer, metric या incident का दावा नहीं करते।</p><div class="cards">' + "".join(card(a, b, "h3") for a, b in ev) + '</div>'
    body += '<h2 id="stance">पहले stance चुनें</h2><ul class="labels"><li>Broad expansion</li><li>Controlled expansion</li><li>Pause और evidence gaps बंद करें</li></ul><p>कोई option स्वतः सही नहीं है।</p>'
    body += '<h2 id="boundaries">फिर operating boundary तय करें</h2><ol>' + "".join(f"<li>{esc(x)}</li>" for x in D["w"]) + '</ol><p>हर boundary के लिए तीन में से एक रास्ता चुनें: संकरी और testable boundary; Evidence और human review के साथ controlled choice; या स्पष्ट owner, cadence और measurable stop rule।</p>'
    body += '<h2 id="check">Readiness check</h2><p>अपने decision को छह नज़रों से जाँचें: Value, Evidence, Control, Measurement, Ownership और Reversibility। असली launch में इन्हें representative evidence और operating practice से सिद्ध करना होगा।</p>'
    body += '<p><a class="btn" href="/academy/judge/grounding-evaluation/">Interactive mission (English) खोलें और brief बनाएँ</a></p><p class="small">यह fictional composite simulation है; real approval या professional advice नहीं।</p>'
    add(f"{H}{M}", "AI Launch Readiness Mission", "हिंदी में fictional AI launch-readiness simulation: evidence, control, economics, ownership और rollback के आधार पर support copilot expansion को परखें।", body, M, eng="/academy/judge/grounding-evaluation/")

    # info pages
    for slug, p in D["I"].items():
        desc = INFO_DESC_FIX.get(slug, p["description"])
        cards = []
        for h, t in p["cards"]:
            if h in FIX: h, t = FIX[h]
            cards.append((h, t))
        body = crumb(("Academy", f"{H}/"), (p["title"], None)) + hero("USD Vision AI Academy · हिंदी", p["heading"], p["intro"])
        body += '<div class="cards">' + "".join(card(h, t) for h, t in cards) + '</div>'
        ld = []
        if slug == "faq":
            ld = [{"@context": "https://schema.org", "@type": "FAQPage", "inLanguage": "hi",
                   "mainEntity": [{"@type": "Question", "name": h, "acceptedAnswer": {"@type": "Answer", "text": t}} for h, t in cards]}]
        path = f"{H}/{slug}/"; key = f"/{slug}/"
        add(path, p["title"], desc, body, key, ld, eng=EN.get(key))

def main():
    build()
    urls = []
    for path, content in pages:
        E.w(f"{PUB}{path}index.html", content); urls.append(path)
    # sitemap + redirects
    sm_path = f"{PUB}/sitemap.xml"; sm = open(sm_path).read()
    for u in urls:
        loc = BASE + u
        entry = f"  <url>\n    <loc>{loc}</loc>\n    <lastmod>{E.TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n"
        if f"<loc>{loc}</loc>" in sm:
            sm = re.sub(r"\s*<url>\s*<loc>" + re.escape(loc) + r"</loc>.*?</url>", "\n" + entry.rstrip("\n"), sm, flags=re.S)
        else: sm = sm.replace("</urlset>", entry + "</urlset>")
    open(sm_path, "w").write(sm)
    rp = f"{PUB}/_redirects"; r = open(rp).read()
    for u in urls:
        a = u.rstrip("/")
        line = f"{a} {u} 301"
        if a and line not in r: r = r.rstrip("\n") + "\n" + line + "\n"
    open(rp, "w").write(r)
    print("hindi pages:", len(urls))

if __name__ == "__main__": main()
