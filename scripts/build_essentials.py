#!/usr/bin/env python3
"""Builds the AI Essentials course, History of AI, Glossary and Learn hub as static HTML.
Source: content/essentials/raw/*.txt + content/essentials/09-history-of-ai.md
Output: shadcn-ui/public/academy/{ai-essentials,history-of-ai,glossary,learn}, img SVGs, css, sitemap, llms.txt, _redirects
"""
import re, os, json, html, sys, datetime
sys.path.insert(0, os.path.dirname(__file__))
import essentials_svg as SVG
from essentials_specs import SPECS

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
RAW = f"{ROOT}/content/essentials/raw"
PUB = f"{ROOT}/shadcn-ui/public"
ACA = f"{PUB}/academy"
BASE = "https://usdvisionai.com"
TODAY = "2026-12-11"
TODAY_HUMAN = "11 December 2026"
ORG = "USD Vision AI Academy"
AUTHOR = "USD Vision AI Team"
OGIMG = f"{BASE}/images/og-default.jpg"

def esc(s): return html.escape(s, quote=True)
def inline(s):
    s = esc(s)
    return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:60]
def blocks_of(t):
    out = []
    for b in re.split(r"\n\s*\n", t):
        b = b.strip()
        if not b: continue
        b = re.sub(r"\n(What a good result looks like)\s*$", r"\n\n\1", b)
        if "\n\nWhat a good result looks like" in b:
            x, _, y = b.partition("\n\nWhat a good result looks like"); out += [x.strip(), "What a good result looks like"] + ([y.strip()] if y.strip() else []); continue
        first, _, rest = b.partition("\n")
        if first == "Plain text" and rest: out += [first, rest.strip()]; continue
        if rest and (first in ("META","IMAGES","FAQ","In one minute","Key takeaways","Check your understanding") or first.startswith("EXTERNAL LINKS")):
            out += [first, rest.strip()]
        else: out.append(b)
    return out

LESSONS = [  # slug, h1, short title for nav
 ("what-is-ai", "What AI actually is (and is not)"),
 ("how-ai-learns", "How AI learns"),
 ("how-chatbots-write-text", "How a chatbot writes text"),
 ("big-vs-small-models", "Big models vs small models (LLM vs SLM)"),
 ("prompts-context-tokens", "Prompts, context and tokens"),
 ("apis-mcp-agents", "APIs, MCP and agents in plain words"),
 ("ai-landscape", "The AI landscape without hype"),
 ("using-ai-safely-at-work", "Using AI safely at work: what to check before you trust it"),
]
RAWFILES = dict(zip([l[0] for l in LESSONS], ["01-what-is-ai","02-how-ai-learns","03-how-chatbots-write-text","04-big-vs-small-models","05-prompts-context-tokens","06-apis-mcp-agents","07-ai-landscape","08-using-ai-safely-at-work"]))
RELATED = {
 "what-is-ai": ["how-ai-learns","how-chatbots-write-text","using-ai-safely-at-work"],
 "how-ai-learns": ["what-is-ai","how-chatbots-write-text","using-ai-safely-at-work"],
 "how-chatbots-write-text": ["big-vs-small-models","prompts-context-tokens","using-ai-safely-at-work"],
 "big-vs-small-models": ["how-chatbots-write-text","prompts-context-tokens","ai-landscape"],
 "prompts-context-tokens": ["how-chatbots-write-text","apis-mcp-agents","using-ai-safely-at-work"],
 "apis-mcp-agents": ["prompts-context-tokens","ai-landscape","using-ai-safely-at-work"],
 "ai-landscape": ["apis-mcp-agents","big-vs-small-models","using-ai-safely-at-work"],
 "using-ai-safely-at-work": ["what-is-ai","prompts-context-tokens","ai-landscape"],
}

# ---------------------------------------------------------------- parsing
SECT = {"In one minute":"one","What it does well":"well","Where it goes wrong":"wrong","What to check before you trust it":"check",
        "Try it in 2 minutes":"try","What a good result looks like":"good","Check your understanding":"quiz","Key takeaways":"take",
        "META":"meta","IMAGES":"images","FAQ":"faq","EXTERNAL LINKS":"links"}
LABEL = re.compile(r"^([A-Z][A-Za-z'’\- ]{1,34}): (.+)$", re.S)
STOP_CODE = re.compile(r"^(Now |Next|Then|What a good|Your task|Check your|Notice |Compare |The (second|response|first|improved)|This |Original company|AI-generated summary|Before sending)")

def parse_tail(bl):
    """bl = blocks starting at META. Returns meta, images, faq, links"""
    meta, images, faq, links = {}, [], [], []
    mode = None; i = 0
    cur_img = None
    while i < len(bl):
        b = bl[i]
        if b in ("META","IMAGES","FAQ","EXTERNAL LINKS") or b.startswith("EXTERNAL LINKS"):
            mode = SECT.get(b.split(" (")[0], mode); i += 1; continue
        if mode == "meta":
            m = re.match(r"^(Title tag|Meta description|URL slug|Primary question|Suggested Open Graph title|Open Graph title)\s*:?\s*(.*)$", b, re.S)
            if m:
                k = {"Title tag":"title","Meta description":"desc","URL slug":"slug","Primary question":"pq"}.get(m.group(1), "og")
                v = m.group(2).strip()
                if not v and i+1 < len(bl): i += 1; v = bl[i].strip()
                meta[k] = v
        elif mode == "images":
            m = re.match(r"^Image (\d+) — (.+)$", b)
            if m: cur_img = {"title": m.group(2)}; images.append(cur_img)
            else:
                m = re.match(r"^(file_name|alt_text|caption):\s*(.+)$", b, re.S)
                if m and cur_img is not None: cur_img[{"file_name":"file","alt_text":"alt","caption":"caption"}[m.group(1)]] = m.group(2).strip()
        elif mode == "faq":
            if b.endswith("?") and i+1 < len(bl): faq.append((b, bl[i+1])); i += 1
        elif mode == "links":
            for ln in b.split("\n"):
                if "|" in ln and ln.startswith("http"):
                    u, l = ln.split("|", 1); links.append((u.strip(), l.strip()))
        i += 1
    for im in images: im["file"] = re.sub(r"\.webp$", "", im.get("file",""))
    return meta, images, faq, links

def parse_lesson(path):
    t = open(path).read()
    bl = blocks_of(t)
    doc = dict(h1=bl[0], lead=bl[1], one=[], body=[], well=[], wrong=[], check=[], tryit=[], good=[], quiz=[], take=[], remember=None)
    sec = "one"; i = 2; label_run = []
    def flush_labels(target):
        nonlocal label_run
        if len(label_run) >= 2: target.append(("ul", [(l, x) for l, x in label_run]))
        else:
            for l, x in label_run: target.append(("p", f"**{l}:** {x}"))
        label_run = []
    def add_node(target, b):
        nonlocal label_run
        m = LABEL.match(b) if "\n" not in b else None
        if m and not b.startswith("Question") and not m.group(1).startswith(("Correct","Your task","Remember","Note")) :
            label_run.append((m.group(1), m.group(2))); return
        flush_labels(target)
        if b.startswith("Your task:") or b.startswith("Remember:"): target.append(("callout", b)); return
        if b.startswith("TABLE"):
            rows = [[c.strip() for c in ln.split(" | ")] for ln in b.split("\n")[1:] if ln.strip() != "ENDTABLE"]
            target.append(("table", rows)); return
        if "\n" not in b and len(b) < 85 and not re.search(r"[.:?!]$", b) and sec in ("try","good"):
            target.append(("h3", b)); return
        if "\n" not in b and b.endswith("?") and len(b) < 110 and sec == "body":
            target.append(("h2", b)); return
        target.append(("p", b))
    target = doc["body"]
    while i < len(bl):
        b = bl[i]
        if b == "META": break
        if b in SECT and SECT[b] in ("one","well","wrong","check","try","good","quiz","take"):
            tgt = {"one":doc["one"],"well":doc["well"],"wrong":doc["wrong"],"check":doc["check"],"try":doc["tryit"],"good":doc["good"]}.get(SECT[b])
            if target is not None and label_run: flush_labels(target)
            sec = SECT[b]; target = tgt; i += 1; continue
        if sec == "one":
            if b.endswith("?") and len(b) < 110:
                sec = "body"; target = doc["body"]; doc["body"].append(("h2", b))
            else: doc["one"].append(b)
        elif sec in ("well","wrong","check"):
            m = LABEL.match(b)
            if m and len(m.group(1)) < 70: target.append((m.group(1), m.group(2)))
            else:
                parts = re.split(r"(?<=[.!?])\s+", b, maxsplit=1)
                target.append((parts[0], parts[1] if len(parts) > 1 else ""))
        elif sec in ("try","good"):
            if b == "Plain text":
                code = []; i += 1
                while i < len(bl) and not (STOP_CODE.match(bl[i]) and (code and True)):
                    code.append(bl[i]); i += 1
                target.append(("code", "\n\n".join(code))); continue
            add_node(target, b)
        elif sec == "body":
            if b == "Plain text":
                code = []; i += 1
                while i < len(bl) and not STOP_CODE.match(bl[i]): code.append(bl[i]); i += 1
                flush_labels(target); target.append(("code", "\n\n".join(code))); continue
            add_node(target, b)
        elif sec == "quiz":
            m = re.match(r"^Question (\d+)$", b)
            if m:
                q = dict(q=bl[i+1], opts=[], ans=None, expl=""); i += 2
                while i < len(bl) and re.match(r"^[A-D]\. ", bl[i]): q["opts"].append(bl[i][3:]); i += 1
                ma = re.match(r"^Correct answer: ([A-D])$", bl[i]); q["ans"] = ma.group(1); q["expl"] = bl[i+1]; i += 2
                doc["quiz"].append(q); continue
        elif sec == "take":
            if b.startswith("Remember:"): doc["remember"] = b
            else: doc["take"].append(b)
        i += 1
    if label_run and target is not None: flush_labels(target)
    doc["meta"], doc["images"], doc["faq"], doc["links"] = parse_tail(bl[i:] if i < len(bl) else [])
    return doc

def parse_history(path):
    t = open(path).read()
    fm, body = re.match(r"^---\n(.*?)\n---\n(.*)$", t, re.S).groups()
    meta = {}
    for ln in fm.split("\n"):
        m = re.match(r'^(\w+):\s*"?(.*?)"?$', ln)
        if m: meta[m.group(1)] = m.group(2)
    secs = re.split(r"\n(?=## )", body)
    h1 = re.search(r"^# (.+)$", secs[0], re.M).group(1)
    lead = [p for p in blocks_of(secs[0]) if not p.startswith("#")][0]
    doc = dict(h1=h1, lead=lead, one=[], body=[], well=[], wrong=[], check=[], tryit=[], good=[], quiz=[], take=[], remember=None, images=[], faq=[], links=[])
    def md_nodes(txt):
        nodes = []
        for b in blocks_of(txt):
            lines = b.split("\n")
            if lines[0].startswith("|"):
                rows = [[c.strip() for c in ln.strip().strip("|").split("|")] for ln in lines if not re.match(r"^\|[-| ]+\|$", ln)]
                nodes.append(("table", rows))
            elif all(l.startswith("- ") for l in lines): nodes.append(("ulplain", [l[2:] for l in lines]))
            elif re.match(r"^\d+\. ", lines[0]): nodes.append(("ol", [re.sub(r"^\d+\. ", "", l) for l in lines]))
            elif b.startswith("**Your task:**"): nodes.append(("callout", b.replace("**", "")))
            elif b.startswith("**What a good result looks like**"): nodes.append(("h3", "What a good result looks like"))
            else: nodes.append(("p", b))
        return nodes
    def cards(txt):
        out = []
        for ln in txt.strip().split("\n"):
            m = re.match(r"^- \*\*(.+?)\*\*\s*(.*)$", ln)
            if m: out.append((m.group(1).rstrip(":"), m.group(2)))
        return out
    for s in secs[1:]:
        head, _, rest = s.partition("\n"); head = head[3:].strip()
        if head == "In one minute": doc["one"] = [l[2:] for l in rest.strip().split("\n") if l.startswith("- ")]
        elif head == "What it does well": doc["well"] = cards(rest)
        elif head == "Where it goes wrong": doc["wrong"] = cards(rest)
        elif head == "What to check before you trust it": doc["check"] = cards(rest)
        elif head == "Try it in 2 minutes":
            nodes = md_nodes(rest); doc["tryit"] = nodes
        elif head == "Check your understanding":
            for qm in re.finditer(r"\*\*Question (\d+)\.\*\* (.+?)\n((?:- [A-D]\. .+\n?)+)\n\*\*Correct: ([A-D])\.\*\* (.+?)(?=\n\n|\Z)", rest + "\n", re.S):
                doc["quiz"].append(dict(q=qm.group(2).strip(), opts=[o[5:] for o in qm.group(3).strip().split("\n")], ans=qm.group(4), expl=qm.group(5).strip()))
        elif head == "Key takeaways":
            doc["take"] = [l[2:] for l in rest.split("\n") if l.startswith("- ")]
            r = re.search(r"\*\*Remember:\*\* (.+)", rest)
            if r: doc["remember"] = "Remember: " + r.group(1)
        elif head == "IMAGES":
            for m in re.finditer(r"\*\*(.+?)\*\* — (.+?)\n\s+- alt: (.+?)\n\s+- caption: (.+?)(?=\n|$)", rest):
                doc["images"].append(dict(file=re.sub(r"\.webp$", "", m.group(1)), title=m.group(2)[:60], alt=m.group(3).strip(), caption=m.group(4).strip()))
        elif head == "FAQ":
            for m in re.finditer(r"\*\*(.+?\?)\*\* (.+)", rest): doc["faq"].append((m.group(1), m.group(2)))
        elif head.startswith("EXTERNAL LINKS"):
            for m in re.finditer(r"- (.+?): (https?://\S+)", rest): doc["links"].append((m.group(2), m.group(1)))
        elif head in ("INTERNAL LINKS",): pass
        else:
            doc["body"].append(("h2", head))
            doc["body"] += md_nodes(rest)
    # merge: ulplain nodes -> plain lists
    doc["meta"] = dict(title=meta["title_tag"], desc=meta["meta_description"], slug=meta["slug"], pq=meta["primary_question"], og=meta["og_title"])
    return doc

# ---------------------------------------------------------------- rendering
CSS_HREF = "/academy/ai-essentials/essentials.css"
NAV = [("/academy/decide/", "Decide"), ("/academy/ai-essentials/", "AI Essentials"), ("/academy/learn/", "Learn"), ("/academy/glossary/", "Glossary"),
       ("/academy/courses/ai-foundations/", "Courses"), ("/academy/labs/", "Labs")]

def page_shell(title, desc, canonical, body, jsonld=(), og_title=None, active=None, og_type="article", robots="index,follow,max-image-preview:large"):
    og_title = og_title or title
    ld = "".join(f'<script type="application/ld+json">{json.dumps(j, ensure_ascii=False)}</script>\n' for j in jsonld)
    nav = "".join(f'<a href="{u}"{" aria-current=\"page\"" if u == active else ""}>{esc(n)}</a>' for u, n in NAV)
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{canonical}">
<meta name="robots" content="{robots}">
<meta name="author" content="{AUTHOR}">
<meta property="og:type" content="{og_type}"><meta property="og:site_name" content="{ORG}"><meta property="og:locale" content="en_IN">
<meta property="og:title" content="{esc(og_title)}"><meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{canonical}"><meta property="og:image" content="{OGIMG}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{esc(og_title)}"><meta name="twitter:description" content="{esc(desc)}"><meta name="twitter:image" content="{OGIMG}">
<link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="{CSS_HREF}"><link rel="stylesheet" href="/assets/academy-wide.css">
{ld}<script defer src="/assets/academy-account.js"></script></head><body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap nav"><a class="brand" href="/academy/"><img src="/assets/usd-vision-ai-logo.svg" alt="USD Vision AI" height="32"><span>Academy</span></a><nav aria-label="Main">{nav}</nav></div></header>
<main id="main" class="wrap">
{body}
</main>
<footer class="foot"><div class="wrap"><p><strong>{ORG}</strong> &middot; Free, plain-language AI education by the {AUTHOR}.</p>
<p><a href="/academy/">Academy home</a> &middot; <a href="/academy/why-this-academy/">Why this academy</a> &middot; <a href="/academy/faq/">FAQ</a> &middot; <a href="/academy/data-use/">Data use</a> &middot; <a href="/academy/feedback/">Share feedback</a> &middot; <a href="/academy/contact/">Contact</a> &middot; <a href="/privacy">Privacy</a> &middot; <a href="/terms">Terms</a> &middot; <a href="/">AI automation for business &rarr;</a> &middot; <a href="https://www.linkedin.com/company/usdvisionai/" rel="noopener">Follow us on LinkedIn</a></p>
<p class="small">Educational content for general learning. It is not legal, financial or professional advice. Last reviewed {TODAY_HUMAN}.</p></div></footer>
</body></html>"""

def crumbs(items):
    return '<nav class="crumbs" aria-label="Breadcrumb">' + " <span>/</span> ".join(f'<a href="{u}">{esc(n)}</a>' if u else f"<span>{esc(n)}</span>" for n, u in items) + "</nav>"
def crumb_ld(items):
    return {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":BASE+u if u else None} for i,(n,u) in enumerate(items)]}

def figure(im, first=False):
    f = im["file"]
    return (f'<figure class="fig"><img src="/academy/ai-essentials/img/{f}.svg" alt="{esc(im["alt"])}" width="960" height="auto" '
            f'{"fetchpriority=\"high\"" if first else "loading=\"lazy\""} decoding="async"><figcaption>{esc(im["caption"])}</figcaption></figure>')

def render_nodes(nodes, ids=None):
    out = []
    for n in nodes:
        k = n[0]
        if k == "h2":
            hid = slugify(n[1]); ids.append((hid, n[1])) if ids is not None else None
            out.append(f'<h2 id="{hid}">{inline(n[1])}</h2>')
        elif k == "h3": out.append(f"<h3>{inline(n[1])}</h3>")
        elif k == "p": out.append(f"<p>{inline(n[1])}</p>")
        elif k == "ul": out.append('<ul class="labels">' + "".join(f"<li><strong>{inline(l)}:</strong> {inline(x)}</li>" for l, x in n[1]) + "</ul>")
        elif k == "ulplain": out.append("<ul>" + "".join(f"<li>{inline(x)}</li>" for x in n[1]) + "</ul>")
        elif k == "ol": out.append("<ol>" + "".join(f"<li>{inline(x)}</li>" for x in n[1]) + "</ol>")
        elif k == "callout": out.append(f'<p class="callout">{inline(n[1])}</p>')
        elif k == "code": out.append(f'<pre class="prompt" tabindex="0"><code>{esc(n[1])}</code></pre>')
        elif k == "table":
            rows = n[1]
            th = "".join(f"<th scope=\"col\">{inline(c)}</th>" for c in rows[0])
            tb = "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in rows[1:])
            out.append(f'<div class="tw"><table><thead><tr>{th}</tr></thead><tbody>{tb}</tbody></table></div>')
    return "\n".join(out)

def render_cards(title, hid, cards, cls):
    if not cards: return ""
    return (f'<section class="cardsec {cls}" aria-labelledby="{hid}"><h2 id="{hid}">{esc(title)}</h2><div class="cards">' +
            "".join(f'<div class="card"><h3>{inline(l)}</h3><p>{inline(x)}</p></div>' for l, x in cards) + "</div></section>")

def word_count(doc):
    parts = [doc["lead"]] + [x for x in doc["one"]]
    for n in doc["body"] + doc["tryit"] + doc["good"]:
        if n[0] in ("p","h2","h3","callout","code"): parts.append(n[1])
        elif n[0] in ("ulplain","ol"): parts += n[1]
        elif n[0] == "ul": parts += [x for _, x in n[1]]
    for c in doc["well"] + doc["wrong"] + doc["check"]: parts += [c[0], c[1]]
    for q in doc["quiz"]: parts += [q["q"], q["expl"]] + q["opts"]
    return sum(len(p.split()) for p in parts)

def render_article(doc, slug_path, kind, prev_next, related, hid_prefix=""):
    """Returns (body_html, h2_ids)"""
    ids = []
    imgs = doc["images"]
    body_nodes = doc["body"]
    h2_idx = [i for i, n in enumerate(body_nodes) if n[0] == "h2"]
    mid = h2_idx[len(h2_idx)//2] if len(h2_idx) >= 3 else None
    out = []
    # body with images 2 and 3 inserted
    body_html = []
    for i, n in enumerate(body_nodes):
        if mid is not None and i == mid and len(imgs) > 1: body_html.append(figure(imgs[1]))
        body_html.append(render_nodes([n], ids))
    if mid is None and len(imgs) > 1: body_html.append(figure(imgs[1]))
    if len(imgs) > 2: body_html.append(figure(imgs[2]))
    ids += [("what-it-does-well", "What it does well"), ("where-it-goes-wrong", "Where it goes wrong"), ("what-to-check", "What to check before you trust it"), ("try-it", "Try it in 2 minutes"), ("check-understanding", "Check your understanding"), ("key-takeaways", "Key takeaways"), ("faq", "Frequently asked questions")]
    return body_html, ids

def lesson_page(slug, doc, idx):
    m = doc["meta"]; url = f"/academy/ai-essentials/{slug}/"; canon = BASE + url
    h1 = dict(LESSONS)[slug]
    return build_doc_page(doc, h1, m, url, canon, kind="lesson", idx=idx)

def build_doc_page(doc, h1, m, url, canon, kind, idx=None):
    imgs = doc["images"]
    wc = word_count(doc); mins = max(3, round(wc / 200))
    body_html, ids = render_article(doc, url, kind, None, None)
    # crumbs
    if kind == "lesson":
        cr = [("Academy","/academy/"),("AI Essentials","/academy/ai-essentials/"),(h1,None)]
    else:
        cr = [("Academy","/academy/"),("AI Essentials","/academy/ai-essentials/"),(h1,None)]
    p = [crumbs(cr)]
    p.append(f'<article><header class="hero"><p class="eyebrow">{"Lesson %d of 8 &middot; " % (idx+1) if idx is not None else "Extra reading &middot; "}AI Essentials &middot; Free</p>'
             f'<h1>{esc(h1)}</h1><p class="meta">By {AUTHOR} &middot; {mins} min read &middot; Plain language, no coding &middot; Reviewed {TODAY_HUMAN}</p></header>')
    p.append(f'<div class="answer"><p class="qlabel">{esc(m["pq"])}</p><p>{inline(doc["lead"])}</p></div>')
    if imgs: p.append(figure(imgs[0], True))
    p.append('<aside class="onemin" aria-label="In one minute"><h2>In one minute</h2><ul>' + "".join(f"<li>{inline(x)}</li>" for x in doc["one"]) + "</ul></aside>")
    toc = "".join(f'<li><a href="#{i}">{esc(t)}</a></li>' for i, t in ids)
    p.append(f'<nav class="toc" aria-label="On this page"><h2>On this page</h2><ol>{toc}</ol></nav>')
    p += body_html
    p.append(render_cards("What it does well", "what-it-does-well", doc["well"], "good"))
    p.append(render_cards("Where it goes wrong", "where-it-goes-wrong", doc["wrong"], "bad"))
    p.append(render_cards("What to check before you trust it", "what-to-check", doc["check"], "chk"))
    if len(imgs) > 3: p.append(figure(imgs[3]))
    p.append('<section class="tryit"><h2 id="try-it">Try it in 2 minutes</h2>' + render_nodes(doc["tryit"]) )
    if doc["good"]: p.append("<h3>What a good result looks like</h3>" + render_nodes([n for n in doc["good"] if not (n[0]=="h3" and n[1].startswith("What a good"))]))
    p.append("</section>")
    # quiz
    qh = ['<section class="quiz"><h2 id="check-understanding">Check your understanding</h2><p class="small">Pick an answer in your head, then open the explanation.</p>']
    for qi, q in enumerate(doc["quiz"]):
        qh.append(f'<div class="q"><h3>Question {qi+1}</h3><p>{inline(q["q"])}</p><ol type="A">' + "".join(f"<li>{inline(o)}</li>" for o in q["opts"]) +
                  f'</ol><details><summary>Show the answer</summary><p><strong>Correct answer: {q["ans"]}.</strong> {inline(q["expl"])}</p></details></div>')
    qh.append("</section>"); p.append("".join(qh))
    p.append('<section class="take"><h2 id="key-takeaways">Key takeaways</h2><ul>' + "".join(f"<li>{inline(x)}</li>" for x in doc["take"]) + "</ul>" +
             (f'<p class="callout">{inline(doc["remember"])}</p>' if doc["remember"] else "") + "</section>")
    # related + further reading
    rel = []
    if kind == "lesson":
        for rs in RELATED[m["slug"].rstrip("/").split("/")[-1]]:
            rel.append(f'<li><a href="/academy/ai-essentials/{rs}/">{esc(dict(LESSONS)[rs])}</a></li>')
    rel.append('<li><a href="/academy/glossary/">AI glossary: 25 terms in plain words</a></li>')
    rel.append('<li><a href="/academy/history-of-ai/">A short history of AI</a></li>') if m["slug"].rstrip("/").split("/")[-1] != "history-of-ai" else None
    p.append('<section class="rel"><h2>Keep learning</h2><ul>' + "".join(x for x in rel if x) + '</ul></section>')
    if doc["links"]:
        p.append('<section class="ext"><h2>Further reading from trusted sources</h2><ul>' + "".join(f'<li><a href="{u}" rel="noopener" target="_blank">{esc(l)}</a></li>' for u, l in doc["links"]) + "</ul></section>")
    p.append('<section class="faq"><h2 id="faq">Frequently asked questions</h2>' + "".join(f"<details><summary>{esc(q)}</summary><p>{inline(a)}</p></details>" for q, a in doc["faq"]) + "</section>")
    # prev/next
    if kind == "lesson":
        pv = LESSONS[idx-1] if idx > 0 else None
        nx = LESSONS[idx+1] if idx < len(LESSONS)-1 else None
        navh = '<nav class="pn" aria-label="Lesson navigation">'
        navh += (f'<a class="prev" href="/academy/ai-essentials/{pv[0]}/"><small>&larr; Previous</small>{esc(pv[1])}</a>' if pv else '<a class="prev" href="/academy/ai-essentials/"><small>&larr; Course</small>AI Essentials overview</a>')
        navh += (f'<a class="next" href="/academy/ai-essentials/{nx[0]}/"><small>Next &rarr;</small>{esc(nx[1])}</a>' if nx else '<a class="next" href="/academy/courses/ai-foundations/"><small>Next course &rarr;</small>AI Foundations</a>')
        p.append(navh + "</nav>")
    else:
        p.append('<nav class="pn"><a class="prev" href="/academy/ai-essentials/"><small>&larr; Course</small>AI Essentials</a><a class="next" href="/academy/courses/ai-foundations/"><small>Next course &rarr;</small>AI Foundations</a></nav>')
    p.append("</article>")
    # json-ld
    first_img = f"{BASE}/academy/ai-essentials/img/{imgs[0]['file']}.svg" if imgs else OGIMG
    art = {"@context":"https://schema.org","@type":["Article","LearningResource"],"headline":h1,"description":m["desc"],"inLanguage":"en",
           "author":{"@type":"Organization","name":AUTHOR,"url":BASE+"/academy/"},"publisher":{"@type":"Organization","name":ORG,"url":BASE+"/academy/","logo":{"@type":"ImageObject","url":BASE+"/assets/usd-vision-ai-logo.svg"}},
           "datePublished":TODAY,"dateModified":TODAY,"mainEntityOfPage":canon,"image":first_img,"isAccessibleForFree":True,
           "educationalLevel":"Beginner","learningResourceType":"Lesson","teaches":m["pq"],"timeRequired":f"PT{mins}M",
           "isPartOf":{"@type":"Course","name":"AI Essentials","url":BASE+"/academy/ai-essentials/"} if kind=="lesson" else None}
    art = {k:v for k,v in art.items() if v is not None}
    faq = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":re.sub(r"\*\*","",a)}} for q,a in doc["faq"]]}
    bc = crumb_ld([(n,u or url) for n,u in cr])
    return page_shell(m["title"], m["desc"], canon, "\n".join(p), [art, faq, bc], m.get("og"), active="/academy/ai-essentials/"), mins

# ------------------------------------------------------------ landing, glossary, hub
LAND_DESC = {
 "what-is-ai":"Understand what artificial intelligence does, how it differs from ordinary software and why it should not be treated as human intelligence.",
 "how-ai-learns":"Discover how AI learns patterns from data and why the information used during training affects its results.",
 "how-chatbots-write-text":"Learn how language models generate responses and why convincing answers can still contain mistakes.",
 "big-vs-small-models":"Understand the differences between large and small language models and how to choose a model that fits your task.",
 "prompts-context-tokens":"Learn how to give clear instructions, provide useful background information and recognise the limits of an AI conversation.",
 "apis-mcp-agents":"Discover how AI connects to other applications, accesses information and carries out tasks using connected tools.",
 "ai-landscape":"Explore different types of AI tools and learn how to choose them based on usefulness rather than popularity.",
 "using-ai-safely-at-work":"Learn how to protect confidential information, verify generated answers and decide when human approval is necessary.",
}
HIST_DESC = "Explore the major milestones, setbacks and breakthroughs that shaped artificial intelligence, and what its history teaches us about trusting technology today."

def landing_page(docs):
    t = open(f"{RAW}/10-course-landing.txt").read(); bl = blocks_of(t)
    mi = bl.index("META"); meta, images, faq, links = parse_tail(bl[mi:])
    meta.setdefault("pq", "What will you learn in this free AI course for beginners?")
    url = "/academy/ai-essentials/"; canon = BASE + url
    h1 = "AI Essentials: A free AI course for beginners"
    lead = bl[1]
    p = [crumbs([("Academy","/academy/"),("AI Essentials",None)])]
    p.append(f'<article><header class="hero"><p class="eyebrow">Free course &middot; No coding needed</p><h1>{esc(h1)}</h1><p class="meta">By {AUTHOR} &middot; 8 short lessons + 1 history reading &middot; Reviewed {TODAY_HUMAN}</p></header>')
    p.append(f'<div class="answer"><p class="qlabel">{esc(meta["pq"])}</p><p>{esc(lead)}</p></div>')
    p.append(f'<p class="cta"><a class="btn" href="/academy/ai-essentials/what-is-ai/">Start Lesson 1</a> <a class="btn alt" href="/academy/glossary/">Browse the AI glossary</a></p>')
    p.append(figure(images[0], True))
    one = bl[bl.index("In one minute")+1:bl.index("In one minute")+5]
    p.append('<aside class="onemin"><h2>In one minute</h2><ul>' + "".join(f"<li>{esc(x)}</li>" for x in one) + "</ul></aside>")
    p.append(f'<h2 id="what-youll-learn">{esc(meta["pq"])}</h2><p>{esc(bl[bl.index(meta["pq"])+1])}</p>')
    p.append(figure(images[1]))
    p.append('<h2 id="lessons">Explore the AI Essentials lessons</h2><ol class="lessons">' + "".join(
        f'<li><a href="/academy/ai-essentials/{s}/"><strong>Lesson {i+1}: {esc(h)}</strong></a><span>{esc(LAND_DESC[s])}</span></li>' for i, (s, h) in enumerate(LESSONS)) + "</ol>")
    p.append(f'<p class="extra"><strong>Additional reading:</strong> <a href="/academy/history-of-ai/">A short history of AI</a> &mdash; {esc(HIST_DESC)}</p>')
    p.append('<h2 id="how-it-works">How it works</h2><p>Every lesson follows the same simple structure, so you can focus on learning.</p><ol class="steps">' + "".join(f"<li><strong>{esc(a)}</strong><span>{esc(b)}</span></li>" for a, b in [
        ("Understand the concept","Read a plain-language explanation supported by everyday examples."),("Explore its strengths and limitations","Discover what AI does well and where it can make mistakes."),
        ("Learn what to check","Build practical habits for verifying information and managing risks."),("Try it yourself","Complete a short exercise using an AI tool or your own judgment."),
        ("Check your understanding","Answer workplace-based questions that test your decisions, not just your memory.")]) + "</ol>")
    p.append("<p>You can work through the lessons in order or revisit individual topics. You do not need a paid AI subscription to understand the course material.</p>")
    rows = [("You are completely new to AI.","You already have advanced AI engineering knowledge."),("You want to use AI in your everyday work.","You want to build and train complex AI models immediately."),
            ("You manage people, projects or business processes.","You are looking for advanced mathematical explanations."),("You want to understand AI without learning to code.","You want a programming-focused course."),
            ("You want to recognise AI mistakes and limitations.","You are looking for guaranteed productivity or career outcomes.")]
    p.append('<h2 id="who-is-it-for">Who is AI Essentials for?</h2><div class="tw"><table><thead><tr><th scope="col">This course is for you if&hellip;</th><th scope="col">This course may not be for you if&hellip;</th></tr></thead><tbody>' + "".join(f"<tr><td>{esc(a)}</td><td>{esc(b)}</td></tr>" for a, b in rows) + "</tbody></table></div><p>AI Essentials is designed for understanding and practical judgment. It is not a professional engineering qualification.</p>")
    can = ["Explain artificial intelligence using everyday language.","Understand how AI models learn and generate responses.","Write clearer instructions for AI tools.","Choose suitable AI tools for different workplace tasks.","Recognise unsupported information and common AI mistakes.","Make more informed decisions about confidential information.","Understand the basic purpose of APIs, MCP and AI agents.","Decide when an AI-generated result needs further checking or human approval."]
    p.append('<h2 id="outcomes">What will you be able to do after AI Essentials?</h2><ul>' + "".join(f"<li>{esc(x)}</li>" for x in can) + "</ul>")
    p.append(figure(images[2]))
    p.append('<h2 id="next">What comes after AI Essentials?</h2><p>AI Essentials is the starting point of the USD Vision AI Academy learning path. Alongside the courses, <a href="/academy/labs/">AI Judgment labs</a> let you practise evaluating AI-generated information.</p>'
             '<div class="path"><a class="here" href="/academy/ai-essentials/"><small>Start here</small><strong>AI Essentials</strong><span>Understand AI and build responsible-use habits.</span></a>'
             '<a href="/academy/courses/ai-foundations/"><small>Next</small><strong>AI Foundations</strong><span>A deeper understanding of AI concepts, models and practical applications.</span></a>'
             '<a href="/academy/courses/ai-deep-dive/"><small>Then</small><strong>AI Deep Dive</strong><span>More advanced concepts, system design and AI limitations.</span></a>'
             '<a href="/academy/courses/ai-builder/"><small>Finally</small><strong>AI Builder</strong><span>Apply your understanding to building practical AI-powered solutions.</span></a></div>')
    p.append(figure(images[3]))
    p.append('<section class="take"><h2>Key takeaways</h2><ul><li>AI Essentials is about building a strong understanding of artificial intelligence before moving towards more advanced applications.</li><li>You do not need to become an AI engineer to make better decisions about AI.</li><li>Learn when to trust AI, not just how to use it.</li></ul><p class="cta"><a class="btn" href="/academy/ai-essentials/what-is-ai/">Start with Lesson 1: What AI actually is (and is not)</a></p></section>')
    p.append('<section class="ext"><h2>Further reading from trusted sources</h2><ul>' + "".join(f'<li><a href="{u}" rel="noopener" target="_blank">{esc(l)}</a></li>' for u, l in links) + "</ul></section>")
    p.append('<section class="faq"><h2 id="faq">Frequently asked questions</h2>' + "".join(f"<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>" for q, a in faq) + "</section></article>")
    course = {"@context":"https://schema.org","@type":"Course","name":"AI Essentials","description":meta["desc"],"url":canon,"inLanguage":"en","educationalLevel":"Beginner","isAccessibleForFree":True,
              "provider":{"@type":"Organization","name":ORG,"url":BASE+"/academy/"},"teaches":["How AI works","Writing clear prompts","Checking AI results","Using AI safely at work"],
              "hasPart":[{"@type":"LearningResource","name":h,"url":f"{BASE}/academy/ai-essentials/{s}/"} for s, h in LESSONS],
              "offers":{"@type":"Offer","price":"0","priceCurrency":"USD","category":"Free"}}
    faqld = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in faq]}
    bc = crumb_ld([("Academy","/academy/"),("AI Essentials",url)])
    return page_shell(meta["title"], meta["desc"], canon, "\n".join(p), [course, faqld, bc], meta["og"], active="/academy/ai-essentials/", og_type="website")

GLOSS_LINKS = {"Token":"prompts-context-tokens","Context":"prompts-context-tokens","Context window":"prompts-context-tokens","Prompt":"prompts-context-tokens","API":"apis-mcp-agents","AI agent":"apis-mcp-agents",
  "Model Context Protocol (MCP)":"apis-mcp-agents","Large language model (LLM)":"big-vs-small-models","Small language model (SLM)":"big-vs-small-models","Machine learning (ML)":"how-ai-learns","Training data":"how-ai-learns",
  "Inference":"how-ai-learns","Chatbot":"how-chatbots-write-text","Hallucination":"how-chatbots-write-text","Human oversight":"using-ai-safely-at-work","Bias":"using-ai-safely-at-work","Artificial intelligence (AI)":"what-is-ai",
  "AI winter":"history-of-ai","Deep learning":"history-of-ai","Generative AI":"ai-landscape","Predictive AI":"ai-landscape","Multimodal AI":"ai-landscape"}
GLOSS_FAQ = [
 ("What is the difference between AI and machine learning?","Artificial intelligence is the broad idea of computers performing tasks such as recognising patterns, generating content and making predictions. Machine learning is one way of building AI systems: they learn patterns from data instead of relying entirely on written rules."),
 ("What is the difference between a model and a chatbot?","An AI model is the mathematical system that produces results. A chatbot is the application that lets you talk to a system through conversation. A chatbot usually uses a language model behind the scenes."),
 ("What is a token in AI?","A token is a small piece of text, such as a word, part of a word or a punctuation mark, that a language model processes. Models can only handle a limited number of tokens at once, which is called the context window."),
 ("What is an AI hallucination?","A hallucination is an AI-generated statement that sounds believable but is incorrect or not supported by reliable information. This is why important answers should be checked against a trustworthy source."),
 ("Where should a beginner start with AI terms?","Start with the terms that explain what AI is, how it learns, how people use it and why its results need checking: machine learning, language model, prompt, context, hallucination and human oversight. The free AI Essentials course explains each of them with everyday examples."),
]

def glossary_page():
    t = open(f"{RAW}/11-glossary.txt").read()
    terms = [ln.split(" | ", 1) for ln in re.search(r"\nTERMS\n(.*?)\nENDTERMS", t, re.S).group(1).strip().split("\n")]
    terms.sort(key=lambda x: x[0].lower())
    url = "/academy/glossary/"; canon = BASE + url
    title = "AI Glossary: 25 Essential AI Terms for Beginners"
    desc = "Understand 25 essential AI terms in plain English, including prompts, LLMs, tokens, MCP, agents and hallucinations. No technical background needed."
    pq = "What are the most important AI terms for beginners?"
    bl = blocks_of(t)
    lead = bl[1]
    img = dict(file="ai-terms-how-they-fit-together", alt="Training data teaches a model, a prompt and context go in, a response comes out and human oversight checks it.", caption="Understanding AI begins with understanding the words used to describe it.")
    p = [crumbs([("Academy","/academy/"),("AI glossary",None)])]
    p.append(f'<article><header class="hero"><p class="eyebrow">Glossary &middot; Plain words</p><h1>AI glossary: 25 artificial intelligence terms explained in plain words</h1><p class="meta">By {AUTHOR} &middot; 5 min read &middot; Reviewed {TODAY_HUMAN}</p></header>')
    p.append(f'<div class="answer"><p class="qlabel">{esc(pq)}</p><p>Beginners should understand terms that explain what AI is, how it learns, how people interact with it and why its results need checking. Concepts such as machine learning, language models, prompts, context, hallucinations and human oversight provide a useful starting point for understanding everyday AI applications.</p></div>')
    p.append(figure(img, True))
    one = ["Learn common AI terms without complicated technical explanations.","Understand the difference between models, prompts, tokens and agents.","Recognise important concepts such as hallucinations, bias and human oversight.","Return to this glossary whenever you encounter an unfamiliar AI term."]
    p.append('<aside class="onemin"><h2>In one minute</h2><ul>' + "".join(f"<li>{esc(x)}</li>" for x in one) + "</ul></aside>")
    letters = sorted({x[0][0].upper() for x in terms})
    p.append('<nav class="az" aria-label="Jump to letter">' + " ".join(f'<a href="#letter-{l}">{l}</a>' for l in letters) + "</nav>")
    p.append("<h2 id=\"terms\">AI glossary: 25 essential terms</h2>")
    cur = None; dl = []
    for term, meaning in terms:
        l = term[0].upper()
        if l != cur:
            if dl: dl.append("</dl>")
            dl.append(f'<h3 class="letter" id="letter-{l}">{l}</h3><dl class="gl">'); cur = l
        more = f' <a href="/academy/{"history-of-ai" if GLOSS_LINKS.get(term)=="history-of-ai" else "ai-essentials/"+GLOSS_LINKS[term]}/">Learn more</a>' if term in GLOSS_LINKS else ""
        dl.append(f'<div class="term" id="{slugify(term)}"><dt>{esc(term)}</dt><dd>{esc(meaning)}{more}</dd></div>')
    dl.append("</dl>"); p.append("".join(dl))
    p.append('<h2 id="fit-together">How do these AI terms fit together?</h2><p>Understanding individual words is useful. Understanding how they connect makes artificial intelligence easier to follow.</p>'
      '<ul class="labels"><li><strong>From training to using AI:</strong> An AI model can learn patterns from training data through machine learning. Once trained, the model can be used to produce results, a process called inference.</li>'
      '<li><strong>From a prompt to an answer:</strong> You give a chatbot a prompt, along with any relevant context. A language model processes the available text as tokens and generates a response within the limits of its context window.</li>'
      '<li><strong>From an answer to an action:</strong> An AI agent may use connected tools to retrieve information or carry out tasks. APIs and MCP can help provide those connections, depending on how the application is designed.</li>'
      '<li><strong>From a response to a responsible decision:</strong> AI-generated information may contain hallucinations, unfair patterns or missing details. Human oversight helps people identify problems and decide whether a result is suitable for use.</li></ul>')
    p.append('<h2 id="check">What should you check before trusting AI?</h2><p>Knowing the terminology does not mean you can automatically trust an AI tool. Before using its results, check whether the information is accurate, whether the tool is suitable for the task and whether important decisions require human review. Understanding these terms helps you ask better questions about the technology.</p>')
    p.append('<section class="take"><h2>Key takeaways</h2><ul><li>AI terminology describes different capabilities, processes and limitations.</li><li>An AI model is not the same thing as a chatbot or an AI agent.</li><li>Training and using a model are different activities.</li><li>Prompts and context influence generated responses.</li><li>Hallucinations, bias and human oversight are important concepts for responsible AI use.</li></ul><p class="cta"><a class="btn" href="/academy/ai-essentials/">Learn them step by step in AI Essentials</a></p></section>')
    p.append('<section class="faq"><h2 id="faq">Frequently asked questions</h2>' + "".join(f"<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>" for q, a in GLOSS_FAQ) + "</section></article>")
    dts = {"@context":"https://schema.org","@type":"DefinedTermSet","name":"AI glossary","url":canon,"inLanguage":"en","hasDefinedTerm":[{"@type":"DefinedTerm","name":a,"description":b,"url":f"{canon}#{slugify(a)}","inDefinedTermSet":canon} for a,b in terms]}
    faqld = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in GLOSS_FAQ]}
    page = {"@context":"https://schema.org","@type":"WebPage","name":title,"description":desc,"url":canon,"publisher":{"@type":"Organization","name":ORG},"datePublished":TODAY,"dateModified":TODAY}
    return page_shell(title, desc, canon, "\n".join(p), [page, dts, faqld, crumb_ld([("Academy","/academy/"),("AI glossary",url)])], "AI Glossary: Artificial Intelligence Terms Explained in Plain Words", active="/academy/glossary/", og_type="website"), img

def hub_page(docs):
    url = "/academy/learn/"; canon = BASE + url
    title = "Learn AI in Plain Words: Free Beginner Guides | USD Vision AI Academy"
    desc = "Free beginner guides to AI: how it works, how chatbots write, prompts, MCP, AI safety at work and a short history of AI. No jargon, no coding."
    items = [(s, h, docs[s]["meta"]["pq"], LAND_DESC[s]) for s, h in LESSONS]
    p = [crumbs([("Academy","/academy/"),("Learn",None)])]
    p.append(f'<article><header class="hero"><p class="eyebrow">Learn hub &middot; Free</p><h1>Learn AI in plain words</h1><p class="meta">By {AUTHOR} &middot; Reviewed {TODAY_HUMAN}</p></header>')
    p.append('<div class="answer"><p class="qlabel">Where can a beginner learn AI for free?</p><p>Start with <a href="/academy/ai-essentials/">AI Essentials</a>, a free beginner course from USD Vision AI Academy. It explains how AI works, how to write clear prompts and how to check AI answers, using everyday workplace examples and no coding.</p></div>')
    p.append('<p class="cta"><a class="btn" href="/academy/ai-essentials/">Start the free AI Essentials course</a></p>')
    p.append('<h2 id="questions">Questions these guides answer</h2><ul class="qlist">' + "".join(f'<li><a href="/academy/ai-essentials/{s}/">{esc(q)}</a><span>{esc(h)}</span></li>' for s, h, q, d in items) +
             f'<li><a href="/academy/history-of-ai/">{esc(docs["history"]["meta"]["pq"])}</a><span>A short history of AI</span></li><li><a href="/academy/glossary/">What are the most important AI terms for beginners?</a><span>AI glossary</span></li></ul>')
    p.append('<h2 id="guides">All beginner guides</h2><div class="hubgrid">' + "".join(f'<a class="hub" href="/academy/ai-essentials/{s}/"><small>Lesson {i+1}</small><strong>{esc(h)}</strong><span>{esc(d)}</span></a>' for i, (s, h, q, d) in enumerate(items)) +
             f'<a class="hub" href="/academy/history-of-ai/"><small>Extra reading</small><strong>A short history of AI</strong><span>{esc(HIST_DESC)}</span></a>'
             '<a class="hub" href="/academy/glossary/"><small>Reference</small><strong>AI glossary</strong><span>25 essential AI terms explained in plain words.</span></a></div>')
    p.append('<h2 id="beyond">Ready to go further?</h2><p>After AI Essentials, continue with <a href="/academy/courses/ai-foundations/">AI Foundations</a>, then <a href="/academy/courses/ai-deep-dive/">AI Deep Dive</a> and <a href="/academy/courses/ai-builder/">AI Builder</a>. You can also practise your judgment in the <a href="/academy/labs/">AI Judgment labs</a>.</p></article>')
    cp = {"@context":"https://schema.org","@type":"CollectionPage","name":"Learn AI in plain words","description":desc,"url":canon,"publisher":{"@type":"Organization","name":ORG},
          "mainEntity":{"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":i+1,"name":h,"url":f"{BASE}/academy/ai-essentials/{s}/"} for i,(s,h,q,d) in enumerate(items)]}}
    return page_shell(title, desc, canon, "\n".join(p), [cp, crumb_ld([("Academy","/academy/"),("Learn",url)])], active="/academy/learn/", og_type="website")

# ------------------------------------------------------------ write
def w(path, content):
    os.makedirs(os.path.dirname(path), exist_ok=True); open(path, "w").write(content)

def main():
    docs = {}
    for s, h in LESSONS: docs[s] = parse_lesson(f"{RAW}/{RAWFILES[s]}.txt"); docs[s]["meta"]["slug"] = f"/academy/ai-essentials/{s}"
    hist = parse_history(f"{ROOT}/content/essentials/09-history-of-ai.md"); docs["history"] = hist
    urls = []; svgs = set()
    def emit_svgs(doc):
        for im in doc["images"]:
            spec = dict(SPECS[im["file"]]); spec["alt"] = im["alt"]
            w(f"{ACA}/ai-essentials/img/{im['file']}.svg", SVG.build(spec)); svgs.add(im["file"])
    for i, (s, h) in enumerate(LESSONS):
        pg, mins = lesson_page(s, docs[s], i); w(f"{ACA}/ai-essentials/{s}/index.html", pg); emit_svgs(docs[s]); urls.append(f"/academy/ai-essentials/{s}/")
    # landing
    land = landing_page(docs); w(f"{ACA}/ai-essentials/index.html", land); urls.append("/academy/ai-essentials/")
    t = open(f"{RAW}/10-course-landing.txt").read(); _, limgs, _, _ = parse_tail(blocks_of(t)[blocks_of(t).index("META"):]); emit_svgs(dict(images=limgs))
    # history
    hm = hist["meta"]
    hpg, _ = build_doc_page(hist, "A short history of AI: From early experiments to modern AI", hm, "/academy/history-of-ai/", BASE + "/academy/history-of-ai/", kind="history")
    w(f"{ACA}/history-of-ai/index.html", hpg); emit_svgs(hist); urls.append("/academy/history-of-ai/")
    gpg, gimg = glossary_page(); w(f"{ACA}/glossary/index.html", gpg); urls.append("/academy/glossary/"); emit_svgs(dict(images=[gimg]))
    w(f"{ACA}/learn/index.html", hub_page(docs)); urls.append("/academy/learn/")
    fb = open(f"{ROOT}/scripts/feedback_body.html").read()
    w(f"{ACA}/feedback/index.html", page_shell("Share Your Feedback | USD Vision AI Academy", "Tell us how the USD Vision AI Academy worked for you. We publish only feedback you agree to share, after a person has reviewed it.", BASE + "/academy/feedback/", fb, [], active=None, og_type="website")); urls.append("/academy/feedback/")
    import re as _re, faq_qa as _fq
    _html = "".join(f'<div class="answer"><p class="qlabel">{q}</p><p>{a}</p></div>\n' for q, a in _fq.QA)
    fb = open(f"{ROOT}/scripts/faq_body.html").read().replace("@@QA@@", _html)
    _ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": _re.sub(r"<[^>]+>", "", a)}} for q, a in _fq.QA]}
    w(f"{ACA}/faq/index.html", page_shell("Academy FAQ: free AI learning, certificates and privacy | USD Vision AI Academy", "Answers about the free USD Vision AI Academy: what it costs, who it is for, the certificate, languages and how your information is handled.", BASE + "/academy/faq/", fb, [_ld], active=None, og_type="website")); urls.append("/academy/faq/")
    cb = open(f"{ROOT}/scripts/contact_body.html").read()
    w(f"{ACA}/contact/index.html", page_shell("Contact the Academy | USD Vision AI Academy", "Email the USD Vision AI Academy about courses, certificates, feedback or expert review. One address, read by a person.", BASE + "/academy/contact/", cb, [], active=None, og_type="website")); urls.append("/academy/contact/")
    # account pages (not in sitemap, not indexed)
    for _slug, _t, _d in (("signup", "Create your free Academy account | USD Vision AI Academy", "Create a free USD Vision AI Academy account to save progress and earn your certificate."),
                          ("login", "Log in | USD Vision AI Academy", "Log in to your USD Vision AI Academy account."),
                          ("account", "My account | USD Vision AI Academy", "Your USD Vision AI Academy account: progress, certificates and details."),
                          ("admin", "Academy admin | USD Vision AI Academy", "Academy administrator dashboard.")):
        _b = open(f"{ROOT}/scripts/{_slug}_body.html").read()
        w(f"{ACA}/{_slug}/index.html", page_shell(_t, _d, BASE + f"/academy/{_slug}/", _b, [], active=None, og_type="website", robots="noindex,nofollow"))
    w(f"{ACA}/sign-in/index.html", '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Redirecting</title><meta http-equiv="refresh" content="0;url=/academy/signup/"><script>location.replace("/academy/signup/")</script></head><body><a href="/academy/signup/">Continue to sign up</a></body></html>')
    eb = open(f"{ROOT}/scripts/expert_body.html").read()
    w(f"{ACA}/expert-review/index.html", page_shell("Expert Review Programme: Professionals Check Our AI Scenarios | USD Vision AI Academy", "We are inviting lawyers, finance, HR and operations professionals to review the Academy's AI decision scenarios for accuracy. Apply to be a reviewer.", BASE + "/academy/expert-review/", eb, [], active=None, og_type="website")); urls.append("/academy/expert-review/")
    # css
    w(f"{ACA}/ai-essentials/essentials.css", open(os.path.join(os.path.dirname(__file__), "essentials.css")).read())
    # sitemap
    sm_path = f"{PUB}/sitemap.xml"; sm = open(sm_path).read()
    for u in urls:
        loc = BASE + u
        entry = f"  <url>\n    <loc>{loc}</loc>\n    <lastmod>{TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n"
        if f"<loc>{loc}</loc>" in sm or f"<loc>{loc.rstrip('/')}</loc>" in sm:
            sm = re.sub(r"\s*<url>\s*<loc>" + re.escape(loc.rstrip("/")) + r"/?</loc>.*?</url>", "\n" + entry.rstrip("\n"), sm, flags=re.S)
        else: sm = sm.replace("</urlset>", entry + "</urlset>")
    open(sm_path, "w").write(sm)
    # redirects
    rp = f"{PUB}/_redirects"; r = open(rp).read()
    add = [u.rstrip("/") for u in urls]
    for u in add:
        line = f"{u} {u}/ 301"
        if line not in r: r = r.rstrip("\n") + "\n" + line + "\n"
    open(rp, "w").write(r)
    # llms.txt
    lp = f"{PUB}/llms.txt"; l = open(lp).read()
    if "AI Essentials" not in l:
        l = l.rstrip("\n") + "\n\n## AI Essentials (free beginner course)\n" + "\n".join(f"- [{h}]({BASE}/academy/ai-essentials/{s}/): {docs[s]['meta']['pq']}" for s, h in LESSONS) + f"\n- [A short history of AI]({BASE}/academy/history-of-ai/)\n- [AI glossary]({BASE}/academy/glossary/)\n- [Learn hub]({BASE}/academy/learn/)\n"
        open(lp, "w").write(l)
    print("pages:", len(urls), "svgs:", len(svgs))
    missing = [im["file"] for d in docs.values() for im in d["images"] if im["file"] not in SPECS]
    print("missing specs:", missing)

if __name__ == "__main__": main()
