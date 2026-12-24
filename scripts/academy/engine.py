"""Shared page builder for USD Vision AI Academy 2027 lessons (Deep Dive, Builder).

Foundations keeps its own builder in foundations2027/build.py; this module mirrors its
page shell so every 2027 lesson looks and behaves the same.
"""
import html, json, pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent / "foundations2027"))

ROOT = pathlib.Path(__file__).resolve().parents[2] / "shadcn-ui" / "public"
SITE = "https://usdvisionai.com"

COURSES = {
    "deepdive": {"name": "AI Deep Dive", "home": "/academy/courses/ai-deep-dive/", "base": "/academy/courses/ai-deep-dive/2027/", "prefix": "D", "count": 8},
    "builder": {"name": "AI Builder", "home": "/academy/courses/ai-builder/", "base": "/academy/courses/ai-builder/2027/", "prefix": "B", "count": 10},
}

HEADER = ('<header class="top"><div class="wrap nav"><a class="brand" href="/academy/"><img src="/assets/usd-vision-ai-logo.svg" '
          'alt="USD Vision AI" height="32" style="height:32px;width:auto"><span>Academy</span></a><nav aria-label="Main">'
          '<a href="/academy/decide/">Decide</a><a href="/academy/ai-essentials/">AI Essentials</a><a href="/academy/learn/">Learn</a>'
          '<a href="/academy/glossary/">Glossary</a><a href="/academy/courses/ai-foundations/">Courses</a><a href="/academy/labs/">Labs</a>'
          '</nav></div></header>')
FOOTER = ('<footer class="foot"><div class="wrap"><p><strong>USD Vision AI Academy</strong> &middot; Free, plain-language AI education by the USD Vision AI Team.</p>\n'
          '<p><a href="/academy/">Academy home</a> &middot; <a href="/academy/why-this-academy/">Why this academy</a> &middot; <a href="/academy/faq/">FAQ</a> &middot; '
          '<a href="/academy/data-use/">Data use</a> &middot; <a href="/academy/feedback/">Share feedback</a> &middot; <a href="/academy/contact/">Contact</a> &middot; '
          '<a href="/privacy">Privacy</a> &middot; <a href="/terms">Terms</a> &middot; <a href="/services/ai-readiness-review">AI Readiness Review for organisations &rarr;</a> &middot; '
          '<a href="https://www.linkedin.com/company/usdvisionai/" rel="noopener">Follow us on LinkedIn</a> &middot; '
          '<a href="https://www.youtube.com/@usdvisionaiacademy?sub_confirmation=1" rel="noopener">Watch on YouTube</a></p>\n'
          '<p class="small">Real cases are summarised from the linked public sources. Organisations named Meridian Bank, Nivara Commerce, Kestrel Mutual, AsterWorks, JanSetu and Halden Retail are fictional. '
          'This is education, not legal, financial or security advice.</p></div></footer>')


def page(path, title, desc, crumbs, body, script, og_image=f"{SITE}/images/og-default.jpg", extra_js=""):
    url = f"{SITE}{path}"
    t, d = html.escape(title), html.escape(desc)
    bc = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + h} for i, (n, h) in enumerate(crumbs)]}
    crumb_html = " / ".join(f'<a href="{h}">{html.escape(n)}</a>' for n, h in crumbs[:-1]) + " / " + html.escape(crumbs[-1][0])
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t} | USD Vision AI Academy</title>
<meta name="description" content="{d}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="author" content="USD Vision AI Team">
<meta property="og:type" content="article"><meta property="og:site_name" content="USD Vision AI Academy"><meta property="og:locale" content="en_GB">
<meta property="og:title" content="{t}"><meta property="og:description" content="{d}">
<meta property="og:url" content="{url}"><meta property="og:image" content="{og_image}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{t}"><meta name="twitter:description" content="{d}"><meta name="twitter:image" content="{og_image}">
<link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/academy/ai-essentials/essentials.css"><link rel="stylesheet" href="/assets/academy-wide.css"><link rel="stylesheet" href="/assets/foundations-plus.css">
<script type="application/ld+json">{json.dumps(bc)}</script>
<script defer src="/assets/academy-account.js"></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
{HEADER}
<main id="main" class="wrap"><article>
<p class="crumbs">{crumb_html}</p>
{body}
</article></main>
{FOOTER}
<script src="/assets/foundations-plus.js"></script>
{extra_js}<script>
{script}
</script>
</body></html>
"""


def src(items):
    return "".join(f'<li><a href="{u}" rel="noopener" target="_blank">{html.escape(t)}</a>{(" " + html.escape(n)) if n else ""}</li>' for t, u, n in items)


def lesson(course, n, slug, title, minutes, desc, goal, case, idea, rule, sections, quiz, artefact_title, artefact_note, sources, act_script, artefact_js, extra_js=""):
    c = COURSES[course]
    path = f"{c['base']}{slug}/"
    lid = f"{c['prefix'].lower()}{n}"
    secs = "\n".join(f'<section class="fp-box" id="{sid}"><h2>{stitle}</h2>\n{shtml}\n</section>' for sid, stitle, shtml in sections)
    body = f"""<p class="fp-eyebrow">{c['name']} &middot; 2027 edition &middot; Lesson {c['prefix']}{n} of {c['count']} &middot; {minutes} min</p>
<h1>{html.escape(title)}</h1>
<p class="fp-goal"><b>After this lesson you can</b> {goal}</p>
<div class="fp-case">{case}</div>
<h2>The idea</h2>
{idea}
<div class="fp-rule">{rule}</div>
{secs}
<section class="fp-box" id="check"><h2>Quick check</h2>
<p class="fp-small">Pick an answer, then say how sure you are. Confidence never changes your score.</p>
<div id="fq"></div>
</section>
<section class="fp-box" id="take"><h2>Take this to work: {html.escape(artefact_title)}</h2>
<p>{artefact_note}</p>
<div class="fp-actions"><button class="fp-btn" id="dl" type="button">Download {html.escape(artefact_title.lower())}</button></div>
</section>
<div class="fp-done" id="done"><b>Lesson complete.</b> Saved on this device.</div>
<nav class="fp-nav" id="fpnav" aria-label="Lesson navigation"></nav>
<h2>Sources</h2>
<ul class="fp-sources">{sources}</ul>"""
    script = f"""var F=window.FPlus;F.use("{course}");var LID="{lid}";
document.getElementById("fpnav").innerHTML=F.lessonNav(LID);
if(F.isDone(LID)){{document.getElementById("done").classList.add("show");}}
{act_script}
F.quiz(document.getElementById("fq"),{json.dumps(quiz)},function(r){{F.setDone(LID,r);document.getElementById("done").classList.add("show");}});
document.getElementById("dl").onclick=function(){{{artefact_js}}};"""
    crumbs = [("Academy", "/academy/"), (c["name"], c["home"]), (f"{c['prefix']}{n}. {title}", path)]
    out = ROOT / path.strip("/") / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page(path, f"{title}: {c['name']} lesson {c['prefix']}{n}", desc, crumbs, body, script, extra_js=extra_js))
    print("wrote", out.relative_to(ROOT))


def dl(name, lines):
    """JS that downloads a text file built from a list of lines (strings may contain JS expressions wrapped in {{js:...}})."""
    return 'F.download(' + json.dumps(name) + ',' + json.dumps(lines) + '.join("\\n"));'
