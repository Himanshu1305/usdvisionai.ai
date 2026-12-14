#!/usr/bin/env python3
"""Generate static Hindi Academy pages under /hi/academy/ from content/hindi/hindi.json."""
import json, os, re, sys, html
sys.path.insert(0, os.path.dirname(__file__))
import build_essentials as E

ROOT = E.ROOT; PUB = E.PUB; BASE = E.BASE; esc = E.esc
D = json.load(open(f"{ROOT}/content/hindi/hindi.json", encoding="utf-8"))
sys.path.insert(0, f"{ROOT}/content/hindi")
import pure_c1, pure_c2, pure_c3, pure_misc as PM
for c, P in zip(D["f"], (pure_c1.C1, pure_c2.C2, pure_c3.C3)):
    for k in ("title", "level", "audience", "duration", "description", "outcomes"): c[k] = P[k]
    for l, t in zip(c["lessons"], P["lessons"]):
        l["title"], l["objective"], l["reading"], l["concepts"], l["activity"], l["practice"] = t
D["k"] = [[slug, *PM.LABS[slug]] for slug, *_ in D["k"]]
D["I"] = PM.INFO
D["w"] = PM.BOUNDARIES
H = "/hi/academy"
NAV = [("", "परिचय"), ("/courses/", "कोर्स"), ("/judge/grounding-evaluation/", "AI निर्णय"), ("/labs/", "लैब"), ("/students/", "छात्र"),
       ("/scenarios/", "स्थितियाँ"), ("/how-it-works/", "कैसे सीखें"), ("/faq/", "सवाल-जवाब")]
EN = {  # English counterpart for each Hindi page
    "": "/academy/", "/courses/": "/academy/courses/", "/labs/": "/academy/labs/", "/students/": "/academy/students/",
    "/scenarios/": "/academy/scenarios/", "/how-it-works/": "/academy/how-it-works/", "/faq/": "/academy/faq/",
    "/judge/grounding-evaluation/": "/academy/judge/grounding-evaluation/", "/data-use/": "/academy/data-use/", "/why-this-academy/": "/academy/why-this-academy/",
}

def shell(title, desc, path, body, active=None, jsonld=(), eng=None):
    canon = BASE + path
    ld = "".join(f'<script type="application/ld+json">{json.dumps(j, ensure_ascii=False)}</script>\n' for j in jsonld)
    nav = "".join(f'<a href="{H}{u}"{" aria-current=\"page\"" if u == active else ""}>{esc(n)}</a>' for u, n in NAV)
    alt = f'<link rel="alternate" hreflang="en" href="{BASE}{eng}">' if eng else ""
    return f"""<!doctype html>
<html lang="hi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)} | USD Vision AI अकादमी</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{canon}">{alt}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="author" content="{E.AUTHOR}">
<meta property="og:type" content="website"><meta property="og:site_name" content="{E.ORG}"><meta property="og:locale" content="hi_IN">
<meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:url" content="{canon}"><meta property="og:image" content="{E.OGIMG}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{esc(title)}"><meta name="twitter:description" content="{esc(desc)}"><meta name="twitter:image" content="{E.OGIMG}">
<link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="{E.CSS_HREF}"><link rel="stylesheet" href="/assets/academy-wide.css"><script defer src="/assets/academy-account.js"></script>
{ld}</head><body>
<a class="skip" href="#main">मुख्य सामग्री पर जाएँ</a>
<header class="top"><div class="wrap nav"><a class="brand" href="{H}/"><img src="/assets/usd-vision-ai-logo.svg" alt="USD Vision AI" height="32"><span>अकादमी · हिंदी</span></a><nav aria-label="Academy नेविगेशन">{nav}</nav></div></header>
<main id="main" class="wrap">
{body}
</main>
<footer class="foot"><div class="wrap"><p><strong>USD Vision AI अकादमी · हिंदी</strong> &middot; समझें। परखें। भरोसे से बनाएँ।</p>
<p><a href="{H}/">परिचय</a> &middot; <a href="{H}/why-this-academy/">यह अकादमी क्यों</a> &middot; <a href="{H}/faq/">सवाल-जवाब</a> &middot; <a href="{H}/data-use/">डेटा का उपयोग</a> &middot; <a href="/academy/">अंग्रेज़ी अकादमी</a> &middot; <a href="/academy/contact/">संपर्क</a> &middot; <a href="/privacy">प्राइवेसी</a> &middot; <a href="/terms">नियम</a> &middot; <a href="/">बिज़नेस के लिए AI ऑटोमेशन &rarr;</a></p>
<p class="small">यह शैक्षिक सामग्री है; कानूनी, वित्तीय या किसी पेशेवर की सलाह नहीं। हम सीखने वालों की संख्या, रेटिंग या नतीजों का कोई दावा नहीं करते।</p></div></footer>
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
            f'<p><strong>किसके लिए:</strong> {esc(c["audience"])}</p><p><strong>अवधि:</strong> {esc(c["duration"])}</p>'
            f'<p><a class="btn" href="{H}/courses/{c["slug"]}/">कोर्स खोलें</a></p></article>')

pages = []  # (url path, html)
def add(path, title, desc, body, active=None, jsonld=(), eng=None):
    pages.append((path, shell(title, desc, path, body, active, jsonld, eng)))

def build():
    # landing
    body = hero("USD Vision AI अकादमी · हिंदी", "AI को ऐसे सीखें कि आपका निर्णय असली दुनिया में भी काम करे।",
        "AI क्या कर सकता है, उसके जवाबों को कैसे जाँचें, और लागत, ग्राहक, निजता, नियंत्रण तथा ज़िम्मेदारी को ध्यान में रखकर बेहतर निर्णय कैसे लें।")
    body += '<ul class="chips"><li>मुफ़्त शुरुआत</li><li>कोई खाता नहीं</li><li>किसी भी AI कंपनी के साथ काम करे</li><li>ऐसा निर्णय जिसे आप समझा सकें</li></ul>'
    body += f'<p><a class="btn" href="{H}/courses/ai-foundations/">AI की बुनियाद शुरू करें</a><a class="btn alt" href="{H}/judge/grounding-evaluation/">AI निर्णय मिशन देखें</a></p>'
    body += '<div class="answer"><p class="qlabel">यह Academy किसके लिए है?</p><p>उन सभी के लिए जो AI को काम में लाने या परखने से पहले साफ़ समझ चाहते हैं: विद्यार्थी, प्रबंधक, संस्थापक और निर्माता। भाषा हिंदी है; पाठ्यक्रम अंग्रेज़ी अकादमी जैसा ही है।</p></div>'
    body += '<h2 id="paths">तीन रास्ते, एक मानक</h2><p>जहाँ आपका सवाल है, वहीं से शुरू करें।</p><div class="cards">' + "".join(course_card(c) for c in COURSES) + '</div>'
    body += '<h2 id="method">हमारा तरीका</h2><p>पहले concept समझें। फिर उसे चलाकर देखें। फिर उसकी सीमा पहचानें।</p><ul class="labels"><li>तीन रास्तों में कुल 36 पाठ</li><li>दस लैब और एक “लॉन्च के लिए तैयारी” मिशन</li><li>हर पाठ में एक अभ्यास-प्रश्न; प्रमाणपत्र का कोई दावा नहीं</li></ul>'
    body += '<p class="small">और भी सीखना है? <a href="/academy/ai-essentials/">AI Essentials</a> (अंग्रेज़ी में, शुरुआती कोर्स) देखें।</p>'
    add(f"{H}/", "हिंदी में व्यावहारिक AI सीखें", "हिंदी में निःशुल्क AI शिक्षा: AI को समझें, उसके जवाब परखें और भरोसेमंद AI निर्णय व उत्पाद बनाना सीखें।", body, "", eng="/academy/")

    # courses index
    body = crumb(("अकादमी", f"{H}/"), ("कोर्स", None)) + hero("कोर्स", "AI को समझने से लेकर उसे परखने और बनाने तक।",
        "हर कोर्स में अंग्रेज़ी अकादमी जितने ही पाठ, वही विषय-क्रम, वही अभ्यास और पूरा होने का वही मानक है। भाषा हिंदी है; पाठ्यक्रम अलग नहीं है।")
    body += '<div class="cards">' + "".join(course_card(c) for c in COURSES) + '</div>'
    add(f"{H}/courses/", "हिंदी AI कोर्स", "AI की बुनियाद, AI की गहरी समझ और AI बिल्डर मास्टरक्लास: एक जैसा व्यावहारिक पाठ्यक्रम हिंदी में पढ़ें।", body, "/courses/", eng="/academy/courses/")

    # course details
    for c in COURSES:
        body = crumb(("अकादमी", f"{H}/"), ("कोर्स", f"{H}/courses/"), (c["title"], None)) + hero(f'{c["level"]} · {c["duration"]}', c["title"], c["description"])
        body += '<div class="answer"><p class="qlabel">आप क्या कर पाएँगे?</p><ul class="labels">' + "".join(f"<li>{esc(o)}</li>" for o in c["outcomes"]) + "</ul></div>"
        body += f'<p><strong>किसके लिए:</strong> {esc(c["audience"])}</p>'
        body += '<h2 id="lessons">पाठों की सूची</h2><ol>' + "".join(f'<li><a href="#l{i+1}">{esc(l["title"])}</a></li>' for i, l in enumerate(c["lessons"])) + "</ol>"
        for i, l in enumerate(c["lessons"]):
            lab = f'<p><a class="btn alt" href="{H}{l["lab"]}/">संबंधित लैब देखें</a></p>' if l.get("lab") else ""
            body += (f'<section class="lesson" id="l{i+1}"><p class="eyebrow">पाठ {i+1} / {len(c["lessons"])}</p><h3>{esc(l["title"])}</h3>'
                     f'<p><strong>सीखने का उद्देश्य:</strong> {esc(l["objective"])}</p><p>{esc(l["reading"])}</p>'
                     f'<h4>मुख्य बातें</h4><ul class="labels">' + "".join(f"<li>{esc(t)}</li>" for t in l["concepts"]) + '</ul>'
                     f'<p><strong>प्रयोग / अभ्यास:</strong> {esc(l["activity"])}</p>{lab}'
                     f'<p><strong>अभ्यास:</strong> {esc(l["practice"])}</p></section>')
        body += '<h2 id="done">कोर्स पूरा होने का अर्थ</h2><p>इस रास्ते में हर पाठ पढ़ना, उसका अभ्यास करना और उससे जुड़ी लैब या मिशन को समझना ही कोर्स पूरा करना है। यह किसी प्रमाणपत्र, पेशेवर प्रमाणन या असली उपयोग की क्षमता का दावा नहीं है।</p>'
        ld = [{"@context": "https://schema.org", "@type": "Course", "name": c["title"], "description": c["description"], "inLanguage": "hi",
               "educationalLevel": c["level"], "isAccessibleForFree": True,
               "provider": {"@type": "Organization", "name": "USD Vision AI", "url": BASE}}]
        add(f'{H}/courses/{c["slug"]}/', c["title"], c["description"], body, "/courses/", ld, eng=f'/academy/courses/{c["slug"]}/')

    # labs
    body = crumb(("अकादमी", f"{H}/"), ("लैब", None)) + hero("इंटरैक्टिव लैब", "AI के व्यवहार को देखकर, बदलकर और समझकर सीखें।",
        "ये अंग्रेज़ी अकादमी की लैब के हिंदी मार्गदर्शक हैं। हर लैब तय, स्थानीय और पहले से तय तर्क पर चलती है। इंटरैक्टिव रूप के लिए अंग्रेज़ी लैब देखें।")
    body += '<div class="cards">' + "".join(card(l[1], l[2], "h2", f'<h3>क्या करें</h3><p>{esc(l[3])}</p><p><a class="btn" href="{H}/labs/{l[0]}/">लैब मार्गदर्शिका खोलें</a></p>') for l in LABS) + '</div>'
    add(f"{H}/labs/", "हिंदी AI लैब", "हिंदी में AI लैब: प्रशिक्षण, टोकन, मूल्यांकन, लागत, स्रोत पर भरोसा, अनुमतियाँ और जारी करने के नियंत्रण समझें।", body, "/labs/", eng="/academy/labs/")
    for slug, title, concept, do in LABS:
        body = crumb(("अकादमी", f"{H}/"), ("लैब", f"{H}/labs/"), (title, None)) + hero("लैब मार्गदर्शिका · हिंदी", title, concept)
        body += '<h2 id="learn">इस लैब में क्या सीखें</h2><ul class="labels"><li>एक तकनीकी संबंध को तय स्थानीय उदाहरण से देखें।</li><li>नियंत्रण या सीमा बदलने पर उसका व्यावहारिक असर समझें।</li><li>इसे असली प्रणाली के निर्णय में प्रमाण, नियंत्रण और ज़िम्मेदारी के साथ जोड़ें।</li></ul>'
        body += f'<h2 id="try">नियंत्रण बदलें, दावा नहीं।</h2><p>{esc(do)}</p>'
        body += '<h2 id="boundary">सीमा कैसे पढ़ें</h2><ul class="labels"><li><strong>बहुत संकरी सीमा:</strong> काम के मामले छूट सकते हैं; कारण दर्ज करें।</li><li><strong>बहुत चौड़ी सीमा:</strong> बिना जाँचे मामले और अधिकार बढ़ जाते हैं; प्रमाण और वापसी की व्यवस्था देखें।</li><li><strong>नियंत्रित बीच का रास्ता:</strong> सीमा को प्रमाण, मानवीय समीक्षा और मापने योग्य संकेत से जोड़ें।</li></ul>'
        body += '<div class="answer"><p class="qlabel">ज्ञान-जाँच: इस विषय के लिए ज़िम्मेदारी भरा अगला कदम क्या है?</p><p>प्रमाण, सीमा, ज़िम्मेदार व्यक्ति और वापसी के नियम को साथ में जाँचें। केवल आत्मविश्वास भरा जवाब या आकर्षक प्रदर्शन देखकर दायरा न बढ़ाएँ।</p></div>'
        body += f'<p><a class="btn" href="/academy/labs/{slug}/">इंटरैक्टिव लैब (अंग्रेज़ी में) खोलें</a></p>'
        body += '<p class="small">यह मार्गदर्शिका किसी बाहरी AI सेवा को नहीं बुलाती, असली प्रणाली की जाँच नहीं करती, और पेशेवर सलाह या प्रमाणन नहीं है।</p>'
        add(f"{H}/labs/{slug}/", f"{title} लैब", f"{title} को हिंदी मार्गदर्शिका से समझें: {concept}", body, "/labs/", eng=f"/academy/labs/{slug}/")

    # mission
    M = "/judge/grounding-evaluation/"
    ev = PM.EVIDENCE
    body = crumb(("अकादमी", f"{H}/"), ("AI निर्णय मिशन", None)) + hero("AI निर्णय-अभ्यास · काल्पनिक उदाहरण", "ऐसे AI लॉन्च को मंज़ूरी दें जो असली परिस्थितियों में टिक सके।",
        "एक कंपनी ने सीमित पायलट के बाद ग्राहक-सहायता सहायक को बड़े स्तर पर फैलाने का प्रस्ताव रखा है। कार्यकारी रिपोर्ट अच्छी दिखती है। आपका काम तय करना है: बड़ा विस्तार, नियंत्रित विस्तार, या प्रमाण की कमियाँ भरने तक रुकना?")
    body += '<div class="answer"><p class="qlabel">इस मिशन में क्या सीखेंगे?</p><p>सफल पायलट का मतलब बड़े विस्तार की मंज़ूरी नहीं है। जल्दी निपटारा छिपे हुए सुधार के काम को ढक सकता है। ज़िम्मेदार निर्णय लाभ, प्रमाण, नियंत्रण, माप, ज़िम्मेदार व्यक्ति और वापसी की संभावना को साफ़ करता है।</p></div>'
    body += '<h2 id="evidence">प्रमाणों का काल्पनिक बोर्ड</h2><p>ये सभी कार्ड शैक्षिक उदाहरण हैं; ये किसी असली कंपनी, ग्राहक, आँकड़े या घटना का दावा नहीं करते।</p><div class="cards">' + "".join(card(a, b, "h3") for a, b in ev) + '</div>'
    body += '<h2 id="stance">पहले अपना रुख़ चुनें</h2><ul class="labels"><li>बड़ा विस्तार</li><li>नियंत्रित विस्तार</li><li>रुकें और प्रमाण की कमियाँ भरें</li></ul><p>कोई भी विकल्प अपने-आप सही नहीं है।</p>'
    body += '<h2 id="boundaries">फिर कामकाज की सीमाएँ तय करें</h2><ol>' + "".join(f"<li>{esc(x)}</li>" for x in D["w"]) + '</ol><p>हर सीमा के लिए तीन में से एक रास्ता चुनें: संकरी और जाँचने योग्य सीमा; प्रमाण और मानवीय समीक्षा के साथ नियंत्रित चुनाव; या स्पष्ट ज़िम्मेदार व्यक्ति, समीक्षा की अवधि और मापने योग्य रुकने का नियम।</p>'
    body += '<h2 id="check">तैयारी की जाँच</h2><p>अपने निर्णय को छह नज़रों से जाँचें: लाभ, प्रमाण, नियंत्रण, माप, ज़िम्मेदारी और वापसी की संभावना। असली लॉन्च में इन्हें असली जैसे प्रमाण और कामकाज के अभ्यास से सिद्ध करना होगा।</p>'
    body += '<p><a class="btn" href="/academy/judge/grounding-evaluation/">इंटरैक्टिव मिशन (अंग्रेज़ी में) खोलें और अपनी रिपोर्ट बनाएँ</a></p><p class="small">यह काल्पनिक उदाहरण पर आधारित अभ्यास है; असली मंज़ूरी या पेशेवर सलाह नहीं।</p>'
    add(f"{H}{M}", "AI लॉन्च की तैयारी: निर्णय-अभ्यास", "हिंदी में काल्पनिक AI लॉन्च का अभ्यास: प्रमाण, नियंत्रण, लागत, ज़िम्मेदारी और वापसी के आधार पर सहायक के विस्तार को परखें।", body, M, eng="/academy/judge/grounding-evaluation/")

    # info pages
    for slug, p in D["I"].items():
        desc = p["description"]
        cards = []
        for h, t in p["cards"]: cards.append((h, t))
        body = crumb(("अकादमी", f"{H}/"), (p["title"], None)) + hero("USD Vision AI अकादमी · हिंदी", p["heading"], p["intro"])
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
