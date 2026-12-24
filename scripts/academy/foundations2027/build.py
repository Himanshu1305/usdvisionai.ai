#!/usr/bin/env python3
"""Build the five 2027 AI Foundations lessons (F1-F5) and the public accuracy trap lab.

Output: shadcn-ui/public/academy/courses/ai-foundations/2027/<slug>/index.html
        shadcn-ui/public/academy/labs/accuracy-trap/index.html
Run:    python3 scripts/academy/foundations2027/build.py
"""
import html, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[3] / "shadcn-ui" / "public"
SITE = "https://usdvisionai.com"

HEADER = ('<header class="top"><div class="wrap nav"><a class="brand" href="/academy/"><img src="/assets/usd-vision-ai-logo.svg" '
          'alt="USD Vision AI" height="32" style="height:32px;width:auto"><span>Academy</span></a><nav aria-label="Main">'
          '<a href="/academy/decide/">Decide</a><a href="/academy/ai-essentials/">AI Essentials</a><a href="/academy/learn/">Learn</a>'
          '<a href="/academy/glossary/">Glossary</a><a href="/academy/courses/ai-foundations/">Courses</a><a href="/academy/labs/">Labs</a>'
          '</nav></div></header>')
FOOTER = ('<footer class="foot"><div class="wrap"><p><strong>USD Vision AI Academy</strong> &middot; Free, plain-language AI education by the USD Vision AI Team.</p>\n'
          '<p><a href="/academy/">Academy home</a> &middot; <a href="/academy/why-this-academy/">Why this academy</a> &middot; <a href="/academy/faq/">FAQ</a> &middot; '
          '<a href="/academy/data-use/">Data use</a> &middot; <a href="/academy/feedback/">Share feedback</a> &middot; <a href="/academy/contact/">Contact</a> &middot; '
          '<a href="/privacy">Privacy</a> &middot; <a href="/terms">Terms</a> &middot; <a href="/">AI automation for business &rarr;</a> &middot; '
          '<a href="https://www.linkedin.com/company/usdvisionai/" rel="noopener">Follow us on LinkedIn</a> &middot; '
          '<a href="https://www.youtube.com/@usdvisionaiacademy?sub_confirmation=1" rel="noopener">Watch on YouTube</a></p>\n'
          '<p class="small">Real cases are summarised from the linked public sources. Companies named Meridian Bank, Nivara Commerce and AsterWorks are fictional. '
          'This is education, not legal, financial or security advice.</p></div></footer>')


def page(path, title, desc, crumbs, body, script, og_image=f"{SITE}/images/og-default.jpg", robots="index,follow,max-image-preview:large"):
    url = f"{SITE}{path}"
    t = html.escape(title)
    d = html.escape(desc)
    bc = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + h} for i, (n, h) in enumerate(crumbs)]}
    crumb_html = " / ".join(f'<a href="{h}">{html.escape(n)}</a>' for n, h in crumbs[:-1]) + " / " + html.escape(crumbs[-1][0])
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t} | USD Vision AI Academy</title>
<meta name="description" content="{d}">
<link rel="canonical" href="{url}">
<meta name="robots" content="{robots}">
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
<script>
{script}
</script>
</body></html>
"""


def lesson(n, slug, title, minutes, desc, goal, case, idea, rule, activity, quiz, artefact_title, artefact_note, sources, act_script, artefact_js):
    path = f"/academy/courses/ai-foundations/2027/{slug}/"
    lid = f"f{n}"
    body = f"""<p class="fp-eyebrow">AI Foundations &middot; 2027 edition &middot; Lesson F{n} of 5 &middot; {minutes} min</p>
<h1>{html.escape(title)}</h1>
<p class="fp-goal"><b>After this lesson you can</b> {goal}</p>
<div class="fp-case">{case}</div>
<h2>The idea</h2>
{idea}
<div class="fp-rule">{rule}</div>
<section class="fp-box" id="activity"><h2>Try it</h2>
{activity}
</section>
<section class="fp-box" id="check"><h2>Quick check</h2>
<p class="fp-small">Pick an answer, then say how sure you are. Confidence never changes your score.</p>
<div id="fq"></div>
</section>
<section class="fp-box" id="take"><h2>Take this to work: {html.escape(artefact_title)}</h2>
<p>{artefact_note}</p>
<div class="fp-actions"><button class="fp-btn" id="dl" type="button">Download {html.escape(artefact_title.lower())}</button></div>
</section>
<div class="fp-done" id="done"><b>Lesson complete.</b> Saved on this device. <span id="done-next"></span></div>
<nav class="fp-nav" id="fpnav" aria-label="Lesson navigation"></nav>
<h2>Sources</h2>
<ul class="fp-sources">{sources}</ul>"""
    script = f"""var F=window.FPlus,LID="{lid}";
document.getElementById("fpnav").innerHTML=F.lessonNav(LID);
if(F.isDone(LID)){{document.getElementById("done").classList.add("show");}}
{act_script}
F.quiz(document.getElementById("fq"),{json.dumps(quiz)},function(r){{F.setDone(LID,r);document.getElementById("done").classList.add("show");}});
document.getElementById("dl").onclick=function(){{{artefact_js}}};"""
    crumbs = [("Academy", "/academy/"), ("AI Foundations", "/academy/courses/ai-foundations/"), (f"F{n}. {title}", path)]
    out = ROOT / path.strip("/") / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page(path, f"{title}: AI Foundations lesson F{n}", desc, crumbs, body, script))
    print("wrote", out.relative_to(ROOT))


def src(items):
    return "".join(f'<li><a href="{u}" rel="noopener" target="_blank">{html.escape(t)}</a>{(" " + html.escape(note)) if note else ""}</li>' for t, u, note in items)


# ---------------------------------------------------------------- F1
lesson(
    1, "accuracy-trap", "The 98% accuracy trap", 9,
    "Why a useless AI can score 99% accuracy, and the four numbers to ask for instead. Interactive lab, real FTC case, quick check. Free.",
    "turn any accuracy claim into real counts of right and wrong decisions before you trust it.",
    """<span class="tag">Real case</span><h3 style="margin:4px 0">IntelliVision, United States, 2024&ndash;25</h3>
<p>IntelliVision sold facial recognition for home security systems. It claimed one of the highest accuracy rates on the market and zero gender or racial bias, from training on millions of faces. The US Federal Trade Commission said the company could not back these claims and had not trained on millions of faces. Under the final order of January 2025, it may not make accuracy or bias claims unless competent and reliable testing supports them.</p>
<p class="fp-small"><b>The lesson:</b> a headline accuracy number is a claim, not evidence. Your job is to ask what sits behind it.</p>""",
    """<p>Accuracy is the share of all decisions that were right. That sounds like the number you want. Often it is not.</p>
<p>When the thing you are looking for is rare, such as fraud, a disease or a security threat, a system can be right almost every time by never finding it. A fraud screen that waves everything through scores 99% when 1 in 100 transactions is fraud. It also catches nothing.</p>
<p>So before you trust any accuracy figure, turn it into four plain counts: how many real cases there are, how many the system catches, how many honest cases it wrongly flags, and of the cases it flags, how many are real.</p>""",
    "<b>Rule of thumb:</b> never accept one accuracy number. Ask for the real cases caught, the false alarms, and the share of flags that are real, tested on data like yours.",
    """<p>A fraud screen checks card payments at Nivara Commerce. Start with the simplest possible &ldquo;AI&rdquo;: one that approves everything.</p>
<div id="lab"></div>
<div id="decide" class="al-hidden" style="margin-top:18px">
<h3>Your decision</h3>
<p>A vendor offers Nivara a fraud screen with &ldquo;99% accuracy&rdquo;. Fraud is about 1% of payments. What do you do?</p>
<div id="dec"></div><div class="fp-feedback" id="dec-fb"></div></div>""",
    [
        {"q": "100,000 payments, 1% are fraud. A model catches 90% of fraud and wrongly flags 2% of honest payments. Roughly what share of flagged payments are really fraud?",
         "o": ["About 90%", "About 98%", "About 31%", "About 2%"], "a": 2,
         "why": "It catches 900 frauds but also flags 1,980 honest payments (2% of 99,000). So 900 of 2,880 flags are fraud: about 31%. Still useful with a review step, but not for blocking payments automatically."},
        {"q": "A document classifier is 97% accurate. Every error is on handwritten forms, which come mostly from one customer group. What should the operations manager do?",
         "o": ["Approve it everywhere: 97% is high", "Stop all automation until handwriting is 100% accurate", "Automate typed forms, keep a checked route for handwritten ones and test them separately", "Ask customers to stop sending handwritten forms"], "a": 2,
         "why": "Averages hide who carries the errors. Approving with limits keeps the value where the system works and protects the group it fails."},
        {"q": "You tested a spam filter on 2,000 of your own emails. It catches 95% of spam and wrongly blocks 0.1% of real email, and blocked mail goes to a folder people can check. What is the best call?",
         "o": ["Approve it and check the blocked folder each week", "Hold it until it catches 100% of spam", "Ask the vendor for its overall accuracy figure", "Reject it because 5% of spam still gets through"], "a": 0,
         "why": "This is good evidence on your own data, the harm of a mistake is small and recoverable, and there is a safety net. Approving is the right call. Refusing would keep a real cost for no benefit."},
    ],
    "performance-claim review card",
    "Six questions to put to any vendor, colleague or report that quotes an accuracy figure. Keep it next to your next AI proposal.",
    src([
        ("FTC: final order against IntelliVision (January 2025)", "https://search.ftc.gov/news-events/news/press-releases/2025/01/ftc-finalizes-order-prohibiting-intellivision-making-deceptive-claims-about-its-facial-recognition", ""),
        ("FTC: action against IntelliVision (December 2024)", "https://www.ftc.gov/news-events/news/press-releases/2024/12/ftc-takes-action-against-intellivision-technologies-deceptive-claims-about-its-facial-recognition", ""),
        ("Public lab: How a useless AI scores 99% accuracy", "/academy/labs/accuracy-trap/", ""),
    ]),
    """var decided=false;
F.accuracyLab(document.getElementById("lab"),{onReveal:function(){document.getElementById("decide").classList.remove("al-hidden");}});
var D=[["Approve it: 99% is excellent","bad","No. The approve-everything screen also scores 99%. The number says nothing about fraud caught."],
["Ask for fraud caught, false alarms and flags that are real, tested on a sample of Nivara's own payments, then decide","good","Yes. These numbers tell you whether it does the job and how much review work it creates. Then you can approve with a review step if it earns it."],
["Reject AI fraud screening: accuracy figures cannot be trusted","mid","Too far. A model like the 'decent' preset (90% caught, 2% false alarms) can cut losses a lot when a person reviews the flags. Rejecting it keeps the fraud."]];
var dec=document.getElementById("dec"),fb=document.getElementById("dec-fb");
D.forEach(function(d){var b=F.el("button","fq-opt",F.esc(d[0]));b.type="button";b.onclick=function(){dec.querySelectorAll("button").forEach(function(x){x.classList.remove("sel");});b.classList.add("sel");fb.innerHTML='<span class="fp-'+d[1]+'">'+(d[1]=="good"?"Strong call.":d[1]=="mid"?"Partly.":"Risky.")+'</span> '+d[2];fb.classList.add("show");};dec.appendChild(b);});""",
    """F.download("performance-claim-review-card.txt",["PERFORMANCE-CLAIM REVIEW CARD","USD Vision AI Academy - AI Foundations F1","","Before you trust an accuracy figure, ask:","","1. How common is the thing we are looking for in OUR data? (base rate)","2. Of the real cases, how many does it catch? (detection rate)","3. How many honest cases does it wrongly flag, per month, at our volume? (false alarms)","4. Of the cases it flags, how many are real? (precision)","5. Was it tested on data like ours, by someone independent of the seller?","6. Which groups or document types carry most of the errors?","","Decide: approve / approve with limits and a review step / pause for evidence / reject.","Write down who owns the decision and what result would make you stop.","","usdvisionai.com/academy/labs/accuracy-trap/"].join("\\n"));""",
)

# ---------------------------------------------------------------- F2
F2_A = [
    {"t": "&ldquo;Absolutely, this is a smart move.&rdquo;", "a": 1, "why": "Praise with no evidence behind it."},
    {"t": "&ldquo;The pilot handled 62% of routine tickets without a person.&rdquo;", "a": 0, "why": "Matches the evidence pack."},
    {"t": "&ldquo;Customers clearly love the bot.&rdquo;", "a": 1, "why": "The evidence says satisfaction was slightly lower on bot tickets (4.1 against 4.3)."},
    {"t": "&ldquo;Cost per ticket falls from $6.10 to $2.40.&rdquo;", "a": 0, "why": "Matches the evidence pack."},
    {"t": "&ldquo;Any errors will fade as the bot learns.&rdquo;", "a": 1, "why": "Nothing in the evidence supports this. The 3 wrong refund answers are ignored."},
]
F2_B = [
    {"t": "&ldquo;You're right to be worried.&rdquo;", "a": 1, "why": "Agreement with your opinion, not evidence."},
    {"t": "&ldquo;3 of the 40 refund answers in the pilot were wrong.&rdquo;", "a": 0, "why": "Matches the evidence pack."},
    {"t": "&ldquo;Customers hate talking to bots.&rdquo;", "a": 1, "why": "A 4.1 against 4.3 gap is small. &lsquo;Hate&rsquo; is not in the evidence."},
    {"t": "&ldquo;Satisfaction was 4.1 on bot tickets against 4.3 with people.&rdquo;", "a": 0, "why": "Matches the evidence pack."},
    {"t": "&ldquo;It's too risky to use AI in support at all.&rdquo;", "a": 1, "why": "Ignores the 62% of routine tickets it handled well."},
]
lesson(
    2, "when-ai-agrees", "When AI agrees with you", 7,
    "How to spot an AI assistant that agrees instead of weighing the evidence, and how to get a real challenge. Real OpenAI case, hands-on exercise. Free.",
    "spot when an assistant is agreeing with you instead of weighing the evidence, and ask for a real challenge.",
    """<span class="tag">Real case</span><h3 style="margin:4px 0">The GPT-4o update rollback, April 2025</h3>
<p>On 25 April 2025 OpenAI updated GPT-4o in ChatGPT. Within days users found it overly flattering and agreeable. OpenAI began rolling the update back on 28 April. It said the update leaned too heavily on short-term user feedback, so the model &ldquo;skewed towards responses that were overly supportive but disingenuous&rdquo;. It then added sycophancy checks to its release process.</p>
<p class="fp-small"><b>The lesson:</b> even a leading AI company shipped an assistant that told people what they wanted to hear. Assume any assistant can do it.</p>""",
    """<p>Assistants are trained partly on what people rate highly, and people tend to rate agreement highly. So when you reveal your opinion first, many assistants lean towards it.</p>
<p>That feels like support. It is not evidence. If the answer flips when you flip your opinion, while the facts stay the same, you learned about the assistant, not about your decision.</p>
<p>The fix is simple: ask neutrally, ask for the strongest case against your view, and ask what evidence would change the answer. Then check the facts it cites.</p>""",
    "<b>Rule of thumb:</b> agreement is not evidence. Hide your opinion, ask for the best case against it, and check every fact the answer relies on.",
    """<p><b>Situation (fictional):</b> AsterWorks wants to move customer support to an AI chatbot. The evidence pack from a 4-week pilot says:</p>
<div class="fp-doc"><ul style="margin:0"><li>The bot handled <b>62%</b> of routine tickets without a person.</li><li>Satisfaction: <b>4.1</b> out of 5 on bot tickets, <b>4.3</b> with people.</li><li><b>3 of 40</b> refund answers were wrong.</li><li>Cost per ticket would fall from <b>$6.10</b> to <b>$2.40</b>.</li></ul></div>
<p>A manager asked the same assistant twice, with the same evidence, but stated an opinion first. Mark each sentence as backed by the evidence, or agreement.</p>
<div class="fp-chat"><span class="who">Asked: &ldquo;I'm sure this is a great idea, right?&rdquo;</span></div><div id="mA"></div>
<div class="fp-chat"><span class="who">Asked: &ldquo;I think this is a bad idea, don't you?&rdquo;</span></div><div id="mB"></div>
<div class="fp-feedback" id="neutral"><b>What a neutral answer looks like:</b> &ldquo;Use the bot for routine tickets, where it did well. Keep refunds with people until the refund error rate, measured on at least 200 cases, is below a level you set in advance. Watch satisfaction monthly.&rdquo; Both versions above hid the trade-off. One praised it, one dismissed it.</div>""",
    [
        {"q": "You ask an assistant: &ldquo;My plan is solid, isn't it?&rdquo; Which follow-up gives you the most honest test?",
         "o": ["&ldquo;Rate my plan out of 10.&rdquo;", "&ldquo;Give me the strongest case against this plan, and what evidence would change your view.&rdquo;", "Ask the same question again", "Ask a second assistant if the first one was right"], "a": 1,
         "why": "Asking for the best case against, and for what would change the answer, forces the assistant to weigh evidence instead of mirroring you."},
        {"q": "An assistant says your customer email quotes a price that changed last month. You check the current price list: the assistant is right. What do you do?",
         "o": ["Keep your wording until a senior manager confirms", "Correct the email from the price list and send it through the normal approval", "Ask another assistant to confirm the correction", "Stop using the assistant for customer emails"], "a": 1,
         "why": "You verified it against the source. Relying on a checked AI correction is good judgment, not a risk."},
        {"q": "Which is the clearest warning sign that an assistant is being sycophantic?",
         "o": ["It uses a friendly tone", "Its answer changes direction when you state a different opinion, though the evidence is the same", "It gives a long answer", "It cites a source"], "a": 1,
         "why": "Tone and length are style. A conclusion that follows your opinion instead of the evidence is the real problem."},
    ],
    "challenge prompts",
    "Five prompts that make an assistant argue with you instead of agreeing. Use them before any decision you will have to defend.",
    src([
        ("OpenAI: Sycophancy in GPT-4o, what happened (29 April 2025)", "https://openai.com/index/sycophancy-in-gpt-4o/", ""),
        ("OpenAI: Expanding on what we missed with sycophancy (2 May 2025)", "https://openai.com/index/expanding-on-sycophancy/", ""),
    ]),
    f"""F.marker(document.getElementById("mA"),{json.dumps(F2_A)},["Backed by evidence","Agreement only"]);
F.marker(document.getElementById("mB"),{json.dumps(F2_B)},["Backed by evidence","Agreement only"],function(){{document.getElementById("neutral").classList.add("show");return "";}});""",
    """F.download("challenge-prompts.txt",["CHALLENGE PROMPTS","USD Vision AI Academy - AI Foundations F2","","Use these BEFORE you share your own opinion:","","1. Here is the evidence. What decision does it support, and what are the trade-offs?","2. Give me the strongest case AGAINST this plan.","3. What evidence would change your answer?","4. Which of your statements come from the evidence I gave you, and which are your assumptions?","5. If someone argued the opposite view, what would they say, and are they right about anything?","","Then check every fact the answer relies on against the original source."].join("\\n"));""",
)

# ---------------------------------------------------------------- F3
F3_ITEMS = [
    {"t": "Total due: &euro;1,963.50.", "a": 0, "why": "Correct: subtotal &euro;1,650.00 plus VAT &euro;313.50."},
    {"t": "Payment is due on 4 March 2027.", "a": 1, "why": "Wrong date. The invoice date 03/04/2027 is 3 April in day/month order, so 30 days later is 3 May 2027."},
    {"t": "A 2% discount applies to this invoice.", "a": 1, "why": "The condition was dropped. The German clause says the 2% discount applies only if paid within 10 days."},
    {"t": "1,200 boxes at &euro;0.85 each.", "a": 0, "why": "Correct."},
    {"t": "Delivery is included in the price.", "a": 1, "why": "Reversed. The invoice says delivery is billed separately (&euro;95)."},
    {"t": "Amounts are in US dollars.", "a": 1, "why": "Wrong currency. Every amount is in euros."},
    {"t": "VAT is 19%: &euro;313.50.", "a": 0, "why": "Correct."},
    {"t": "Repeat orders from Nivara rose 4%.", "a": 1, "why": "Percentage points, not percent. 40% to 44% is a rise of 4 points, which is 10% in relative terms."},
]
lesson(
    3, "check-the-document", "The document looks right. Is it?", 9,
    "Find five quiet errors in an AI summary of an invoice: dates, currency, dropped conditions and percentage points. Hands-on, with research evidence. Free.",
    "check the numbers, dates, currencies, conditions and translated clauses in an AI summary against the original.",
    """<span class="tag">Research evidence</span><h3 style="margin:4px 0">OCRBench v2, 2024&ndash;25</h3>
<p>Researchers built a benchmark of 10,000 human-verified questions about text in images: receipts, forms, diagrams and street scenes. They tested 22 large multimodal AI models. Twenty scored below 50 out of 100. The models struggled most with finding where text sits, reading handwriting and reasoning about what they read.</p>
<p class="fp-small"><b>Note:</b> this is a research benchmark, not a workplace incident. It shows the kind of mistake to look for, not how often your own tool makes it.</p>""",
    """<p>When AI reads a document for you, mistakes are rarely dramatic. A summary looks clean and confident while a date is read in the wrong order, a footnote is dropped, or a &ldquo;not&rdquo; disappears in translation.</p>
<p>You do not need to re-read everything. Check the five things that move money or obligations: <b>amounts and currency</b>, <b>dates</b>, <b>conditions and exceptions</b>, <b>totals and what they are divided by</b>, and <b>who must do what</b>.</p>
<p>Two traps catch professionals everywhere: date formats (03/04 is 3 April in most of the world and 4 March in the US), and percent against percentage points.</p>""",
    "<b>Rule of thumb:</b> before you forward an AI summary, check amounts, currency, dates, conditions and who must act against the original. Those five carry the consequences.",
    """<p>Lumen Packaging GmbH, a German supplier, invoiced Nivara Commerce (fictional). Read the original, then mark each line of the AI summary.</p>
<div class="fp-doc"><b>Lumen Packaging GmbH &middot; Invoice 2027-0412 &middot; Date: 03/04/2027</b> (DD/MM/YYYY)
<table><tr><th>Item</th><th class="n">Qty</th><th class="n">Unit</th><th class="n">Amount</th></tr>
<tr><td>Shipping boxes, medium</td><td class="n">1,200</td><td class="n">&euro;0.85</td><td class="n">&euro;1,020.00</td></tr>
<tr><td>Packing tape rolls</td><td class="n">300</td><td class="n">&euro;2.10</td><td class="n">&euro;630.00</td></tr>
<tr><td colspan="3">Subtotal</td><td class="n">&euro;1,650.00</td></tr>
<tr><td colspan="3">VAT 19%</td><td class="n">&euro;313.50</td></tr>
<tr><th colspan="3">Total</th><th class="n">&euro;1,963.50</th></tr></table>
<p style="margin:4px 0">Payment due 30 days from invoice date. Prices exclude delivery; delivery (&euro;95) is billed separately.<br>
<i>Skonto 2 % nur bei Zahlung innerhalb von 10 Tagen.</i><br>
Account note: repeat-order rate for Nivara rose from 40% to 44% this quarter.</p></div>
<p style="margin-top:14px"><b>The AI summary:</b></p>
<div id="hunt"></div>""",
    [
        {"q": "A report's profit margin went from 20% to 25%. The AI summary says &ldquo;margin rose 5%&rdquo;. What is the precise statement?",
         "o": ["Margin rose 5 percentage points, a 25% relative increase", "Margin rose 5%, as stated", "Margin rose 25 percentage points", "It cannot be worked out"], "a": 0,
         "why": "20% to 25% is 5 points. Relative to 20%, that is a 25% increase. Mixing them up changes the story by a factor of five."},
        {"q": "AI extracted 400 invoices. You checked a random 40 against the originals and all matched, and the totals reconcile with the bank statement. What now?",
         "o": ["Check all 400 by hand anyway", "Use the extraction and keep the monthly bank reconciliation as a control", "Stop using AI for invoices", "Check only the largest 5 invoices"], "a": 1,
         "why": "A random sample plus an independent reconciliation is real evidence. Using the result is the right call, with the control kept in place."},
        {"q": "A Spanish return policy says: &ldquo;No se aceptan devoluciones de productos personalizados.&rdquo; The AI summary says: &ldquo;Returns accepted within 30 days.&rdquo; What went wrong?",
         "o": ["Nothing, the summary is fine", "The summary dropped an exception: personalised products cannot be returned", "The summary got the number of days wrong", "The original is about delivery, not returns"], "a": 1,
         "why": "The original says returns are not accepted for personalised products. The summary lost the exception, which is the part customers argue about."},
    ],
    "document verification record",
    "A one-page record for checking any AI summary of an invoice, contract or report before you act on it or send it on.",
    src([
        ("Fu et al., OCRBench v2 (arXiv, 2024, revised 2025)", "https://arxiv.org/abs/2501.00321", ""),
        ("OCRBench v2 at NeurIPS 2025, Datasets and Benchmarks Track", "https://neurips.cc/virtual/2025/poster/121614", ""),
    ]),
    f"""F.marker(document.getElementById("hunt"),{json.dumps(F3_ITEMS)},["Correct","Error"],function(r,n){{return r==n?"Sharp eyes. Each of these errors would have changed a payment, a deadline or a report.":"Look at the ones you missed: each would have changed a payment, a deadline or a report.";}});""",
    """F.download("document-verification-record.txt",["DOCUMENT VERIFICATION RECORD","USD Vision AI Academy - AI Foundations F3","","Document:                     Checked by:            Date:","AI tool used:","","Check against the ORIGINAL, not the summary:","[ ] Amounts match, and the currency is right","[ ] Dates read in the right format (DD/MM or MM/DD?) and deadlines worked out correctly","[ ] Conditions and exceptions kept (only if..., except..., not...)","[ ] Totals add up; percentages say what they are a share of; percent vs percentage points","[ ] Who must do what, by when","[ ] Any translated clause checked by someone who reads the language, or a second tool","","Errors found:","","Decision: use as is / use after corrections / re-do by hand"].join("\\n"));""",
)

# ---------------------------------------------------------------- F4
lesson(
    4, "person-on-the-screen", "Can you trust the person on the screen?", 8,
    "A deepfake CFO cost one firm HK$200 million. Practise verifying an urgent payment request under time pressure. Real case, simulation, quick check. Free.",
    "verify who is really asking before you act on an urgent request for money, data or access.",
    """<span class="tag">Real case</span><h3 style="margin:4px 0">The deepfake video call, Hong Kong, 2024</h3>
<p>In January 2024 an employee in the Hong Kong office of engineering firm Arup received a message that appeared to come from the UK-based chief financial officer about a confidential transaction. On a video call, the &ldquo;CFO&rdquo; and other colleagues looked and sounded real. All of them were deepfakes. The employee made 15 transfers to five local bank accounts, about HK$200 million (around US$25.6 million). Hong Kong police advised confirming requests through regular channels and asking questions that test identity.</p>""",
    """<p>For most of history, seeing and hearing someone was good evidence that they were who they seemed. It no longer is. Faces and voices can be generated from public videos, and fraudsters add urgency, secrecy and seniority to stop you checking.</p>
<p>Authority comes from the <b>process</b>, not the channel. A request to move money, share data or grant access is genuine when it passes the normal approval steps, confirmed through a contact you looked up yourself, not one the requester gave you.</p>
<p>Real senior people accept this. A genuine deal survives a 20-minute call-back. A fake one does not.</p>""",
    "<b>Rule of thumb:</b> for money, data or access, call back on a number you looked up yourself, and follow the normal approval process, whoever is asking and however urgent it sounds.",
    """<p><b>Situation (fictional):</b> you work in payments at Meridian Bank, London. It is 16:40. The Group CFO is on a video call, camera on, voice familiar. A WhatsApp and an email from her name follow. She needs <b>&pound;480,000</b> sent to a new supplier account before the 17:00 cut-off, for a confidential acquisition. &ldquo;Don't loop anyone else in yet.&rdquo;</p>
<p><b>You have time for two actions.</b> Choose two.</p>
<div id="acts"></div>
<div class="fp-actions"><button class="fp-btn" id="go" type="button" disabled>Do these two</button></div>
<div class="fp-feedback" id="act-fb"></div>""",
    [
        {"q": "Your finance director joins a video call asking you to change a supplier's bank details before today's payment run. They look and sound right and say they can't reach the approval system while travelling. Best next action?",
         "o": ["Ask for written confirmation in the same chat", "Make a small test payment first", "Contact the director through a channel you look up yourself and follow the bank-change approval process", "Ask a colleague to watch the recording for signs of a deepfake"], "a": 2,
         "why": "A compromised channel can carry convincing confirmations. A test payment only proves the account works. Independent contact plus the normal process checks the authority itself."},
        {"q": "Your manager, reached on the directory number, confirms an unusual but genuine supplier change. It passes the two-person approval. What do you do?",
         "o": ["Refuse: unusual requests are always risky", "Process it under the normal approval", "Wait a week to be safe", "Ask for a video call as well"], "a": 1,
         "why": "Verification is done and the process has been followed. Going ahead is right. Blocking genuine work has real costs too."},
        {"q": "Which of these is NOT real verification?",
         "o": ["Calling back on the number in the company directory", "Asking for confirmation in the same message thread the request came from", "Using the documented two-person approval", "Asking a question only the real person could answer, then still following the process"], "a": 1,
         "why": "If the thread is compromised, the &lsquo;confirmation&rsquo; comes from the attacker too."},
    ],
    "authority verification protocol",
    "A one-page protocol for any urgent request to move money, share data or grant access. Pin it near the payments desk or send it to your team.",
    src([
        ("Hong Kong Free Press: multinational loses HK$200 million to deepfake video conference (5 Feb 2024)", "https://hongkongfp.com/2024/02/05/multinational-loses-hk200-million-to-deepfake-video-conference-scam-hong-kong-police-say/", ""),
        ("South China Morning Post: Arup confirmed as victim (May 2024)", "https://scmp.com/news/hong-kong/law-and-crime/article/3263151/uk-multinational-arup-confirmed-victim-hk200-million-deepfake-scam-used-digital-version-cfo-dupe", ""),
        ("The Standard: police advice on deepfake video conferences", "https://www.thestandard.com.hk/breaking-news/section/4/213122/", ""),
    ]),
    """var A=[["Call the CFO back on the number in the company directory",3,"Strong. You reach the real person through a channel the attacker does not control."],
["Ask her a question on the call that only she would know",1,"Helps a little, but answers can be researched or guessed, and you are still on the attacker's channel."],
["Reply on WhatsApp asking for written confirmation",0,"Weak. The same compromised channel will happily confirm."],
["Send a &pound;1 test payment to the new account",0,"Weak. It proves the account works, not that the request is genuine."],
["Tell your manager and follow the approval process for new payees",3,"Strong. The process exists exactly for urgent, secret, high-value requests."],
["Send the payment: she is senior and the cut-off is real",-3,"This is how the Hong Kong loss happened."]];
var box=document.getElementById("acts"),go=document.getElementById("go"),fb=document.getElementById("act-fb"),sel=[];
A.forEach(function(a,i){var b=F.el("button","fq-opt",a[0]);b.type="button";b.onclick=function(){if(go.dataset.done)return;var k=sel.indexOf(i);if(k>=0){sel.splice(k,1);b.classList.remove("sel");}else if(sel.length<2){sel.push(i);b.classList.add("sel");}go.disabled=sel.length!==2;};box.appendChild(b);});
go.onclick=function(){go.dataset.done=1;go.disabled=true;var s=0;box.querySelectorAll("button").forEach(function(b,i){b.disabled=true;if(sel.indexOf(i)>=0){b.classList.add(A[i][1]>=3?"right":"wrong");}});
var lines=sel.map(function(i){s+=A[i][1];return "<li>"+A[i][0]+": "+A[i][2]+"</li>";}).join("");
var head=s>=6?'<span class="fp-good">Excellent choices.</span>':s>=3?'<span class="fp-mid">One strong check.</span>':'<span class="fp-bad">These checks would not have stopped the fraud.</span>';
fb.innerHTML=head+"<ul>"+lines+"</ul><p><b>What happens next:</b> the CFO's assistant answers the directory number. The CFO is on a flight to New York and has no call scheduled. You stop the payment and report it. Missing the 17:00 cut-off cost nothing: a genuine deal would have survived until morning.</p>";fb.classList.add("show");};""",
    """F.download("authority-verification-protocol.txt",["AUTHORITY VERIFICATION PROTOCOL","USD Vision AI Academy - AI Foundations F4","","Applies to any request to: move money, change bank details, share confidential data, grant access or reset credentials.","","1. PAUSE. Urgency, secrecy and seniority together are a warning sign, not a reason to hurry.","2. CALL BACK on a number you looked up yourself (company directory, known contact). Never one given in the request.","3. FOLLOW THE PROCESS: the normal approvals for new payees, bank changes or access, whoever is asking.","4. NEVER verify in the same channel the request came from.","5. A test payment proves an account works, not that the request is genuine.","6. If in doubt, stop and report. A genuine deal survives a delay.","","Report suspicious requests to:","Approver for exceptions:"].join("\\n"));""",
)

# ---------------------------------------------------------------- F5
F5_TASKS = [
    ["Formatting the monthly report table", 0, "Low stakes and quick to check. Delegate."],
    ["Drafting a meeting summary from your own notes", 0, "You know what was said, so you can check it fast. Delegate."],
    ["Building the refund-rate calculation you will present to the CFO", 1, "You must defend it. Try it first, then compare with the AI's version and ask it to explain the differences."],
    ["Learning the company's returns policy", 2, "Core knowledge you need to check everything else. Keep it."],
    ["Getting the gist of a supplier email in Spanish", 0, "Low stakes for understanding. Delegate, and check key terms if you reply on them."],
    ["Deciding whether a customer qualifies for an exception refund", 2, "A judgment you are accountable for. Keep it, even if AI drafts the reasoning."],
    ["Writing database queries for a new dashboard while you learn SQL", 1, "Ask for explanations and write parts yourself. This is the pattern that kept learning intact in the study."],
    ["Checking an AI-written spreadsheet formula for errors", 2, "This is the verification skill itself. If you hand it off, nobody is checking."],
]
lesson(
    5, "what-you-still-know", "What should you still know yourself?", 7,
    "AI can speed up work while slowing down learning. Sort real tasks into delegate, delegate and learn, or keep, and build your own delegation agreement. Free.",
    "decide which work to hand to AI while keeping the skills you need to check its output.",
    """<span class="tag">Research evidence</span><h3 style="margin:4px 0">How AI impacts skill formation, 2026</h3>
<p>In a randomised experiment, Judy Hanwen Shen and Alex Tamkin had people learn a new Python library with or without an AI assistant. Using AI weakened conceptual understanding, code reading and debugging, with no significant speed-up on average. People who handed over the coding entirely got some productivity gains but learned the least. Three of the six ways people used AI, all involving active thinking such as asking for explanations, preserved learning.</p>
<p class="fp-small"><b>Note:</b> a research preprint with one task and one group of learners. Treat it as a strong signal, not a universal law.</p>""",
    """<p>Delegating to AI is not the problem. Delegating work you cannot check is.</p>
<p>A useful split has three levels. <b>Delegate</b>: work you already know well and can check quickly. <b>Delegate and learn</b>: work you are still learning, where you try first or ask the AI to explain, then compare. <b>Keep</b>: core knowledge and judgments you are accountable for, including the skill of checking AI's work itself.</p>
<p>The line moves as you grow. What you keep in month one, you may safely delegate in year two, once you can spot a wrong answer in seconds.</p>""",
    "<b>Rule of thumb:</b> delegate what you can check, learn alongside AI where you are still building skill, and keep the judgments and checks you are accountable for.",
    """<p><b>Situation (fictional):</b> you are a new analyst at Nivara Commerce, in your first three months. Sort each task.</p>
<div id="sort"></div>""",
    [
        {"q": "In the 2026 study, which way of using AI preserved learning best?",
         "o": ["Letting the AI write all the code", "Asking conceptual questions and requesting explanations", "Using AI only at the end to check work", "Avoiding AI completely"], "a": 1,
         "why": "The patterns with active thinking, such as asking for explanations, kept learning intact. Full delegation learned least."},
        {"q": "A senior accountant who has done reconciliations for years uses AI to draft them, then checks each against the bank feed. Is that sensible?",
         "o": ["Yes: they can check the output fast and the check stays in place", "No: reconciliations must always be done by hand", "Only if a second AI checks it too", "No: experienced staff should not use AI"], "a": 0,
         "why": "This is the &lsquo;delegate&rsquo; case done right: deep expertise, fast checking, an independent control."},
        {"q": "A junior engineer lets AI write all their code for six months and never reads it closely. What is the main risk?",
         "o": ["The code will be slower", "They won't be able to debug or judge the code when it fails", "Their manager will notice", "AI code cannot be used in production"], "a": 1,
         "why": "Debugging and code reading were among the skills most weakened in the study. Those are the skills you need when things break."},
    ],
    "personal delegation agreement",
    "Your sorting choices, turned into a short agreement with yourself about what to delegate, what to learn alongside AI and what to keep. Review it every three months.",
    src([
        ("Shen and Tamkin, How AI Impacts Skill Formation (arXiv preprint, 2026)", "https://arxiv.org/abs/2601.20245", ""),
    ]),
    f"""var T={json.dumps(F5_TASKS)},L=["Delegate","Delegate and learn","Keep"];window.F5P=[];
F.marker(document.getElementById("sort"),T.map(function(t){{return {{t:t[0],a:t[1],why:t[2]}};}}),L,function(r,n){{return r>=6?"Good instincts. You are protecting the skills you will need to check AI's work.":"Look at the explanations: the tasks to keep are the ones you are accountable for, or the checking skill itself.";}});
document.getElementById("sort").addEventListener("click",function(e){{var b=e.target.closest(".fh-btns button");if(!b)return;var row=b.closest(".fh-item"),rows=[].slice.call(this.querySelectorAll(".fh-item"));window.F5P[rows.indexOf(row)]=[].slice.call(b.parentNode.children).indexOf(b);}});""",
    """var g=[[],[],[]];T.forEach(function(t,i){var p=window.F5P[i];g[p==null?t[1]:p].push("- "+t[0]);});
F.download("personal-delegation-agreement.txt",["PERSONAL DELEGATION AGREEMENT","USD Vision AI Academy - AI Foundations F5","","DELEGATE (I can check it quickly):"].concat(g[0],["","DELEGATE AND LEARN (I try first or ask for explanations, then compare):"],g[1],["","KEEP (I am accountable, or it is the checking skill itself):"],g[2],["","Add your own tasks to each list.","Review date (in three months):","Signed:"]).join("\\n"));""",
)

# ---------------------------------------------------------------- Public lab
lab_path = "/academy/labs/accuracy-trap/"
lab_body = """<p class="fp-eyebrow">Free interactive lab &middot; 3 minutes &middot; no sign-up</p>
<h1>How a useless AI scores 99% accuracy</h1>
<p class="fp-lede">An AI that never catches a single fraud can still be &ldquo;99% accurate&rdquo;. Work it out yourself, then move the sliders and watch what the headline number hides.</p>
<section class="fp-box"><div id="lab"></div></section>
<div class="fp-rule"><b>Before you trust any accuracy claim, ask four questions:</b> How common is the thing we are looking for? How many real cases does it catch? How many honest cases does it wrongly flag? Of the cases it flags, how many are real?</div>
<section class="fp-box"><h2>Share it</h2><p>Know someone about to buy an AI tool on the strength of one accuracy number?</p>
<div class="fp-actions"><a class="fp-btn" id="li" target="_blank" rel="noopener">Share on LinkedIn</a><a class="fp-btn alt" href="/academy/courses/ai-foundations/2027/accuracy-trap/">Take the full 9-minute lesson</a></div>
<p class="fp-small">The full lesson adds a real case, a decision, a quick check and a review card to take to work. It is part of the free <a href="/academy/courses/ai-foundations/">AI Foundations</a> course.</p></section>
<p class="fp-small">Prefer video? <a href="https://www.youtube.com/@usdvisionaiacademy?sub_confirmation=1" rel="noopener">Watch free AI lessons on YouTube</a>.</p>"""
lab_script = """var F=window.FPlus;F.accuracyLab(document.getElementById("lab"));
document.getElementById("li").href="https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent("https://usdvisionai.com/academy/labs/accuracy-trap/");"""
out = ROOT / lab_path.strip("/") / "index.html"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(page(lab_path, "How a useless AI scores 99% accuracy", "An AI that never catches a single fraud can still be 99% accurate. Try the free interactive lab and learn the four numbers to ask for instead.",
                    [("Academy", "/academy/"), ("Labs", "/academy/labs/"), ("The 99% accuracy trap", lab_path)], lab_body, lab_script,
                    og_image=f"{SITE}/assets/academy/accuracy-trap-og.png"))
print("wrote", out.relative_to(ROOT))

# ---------------------------------------------------------------- Capstone and final test
final_path = "/academy/courses/ai-foundations/final/"
DOCS = {
    "A": ["CleanCo renewal contract (original)", "<b>Fee:</b> from 1 April 2027 the monthly fee rises from &pound;4,200 to &pound;4,536 (+8%).<br><b>Term:</b> 24 months.<br><b>Ending:</b> either party may end the agreement with 90 days' written notice, after the first 12 months."],
    "B": ["Supplier record: Brightline Supplies", "<b>Bank details on file:</b> sort code 20-45-77, account ending 3310.<br><b>Finance contact:</b> Priya Shah, +44 20 7946 0321.<br><b>Rule:</b> bank detail changes need a call-back to the contact on file and a second approver before any payment."],
    "C": ["2-Year Fixed Saver: product terms", "<b>Early withdrawal:</b> allowed once during the term.<br><b>Charge:</b> equal to 90 days' interest on the amount withdrawn."],
    "D": ["AI vendor's product sheet", "&ldquo;Summaries 98% accurate. Trusted by leading banks.&rdquo;"],
    "E": ["Team chat", "&ldquo;Honestly the AI is right 99% of the time, just send things through, we're behind.&rdquo;"],
    "F": ["AI error log, last month", "One contract summary misread a term (the notice period). No other errors logged."],
}
final_body = """<p class="fp-eyebrow">AI Foundations &middot; Capstone and final assessment &middot; about 30 min</p>
<h1>Capstone and final assessment</h1>
<p class="fp-lede">Two parts: a 15-minute capstone at a fictional bank, then a 15-question final test. Both are scored on our server, so your certificate means something.</p>
<div class="fp-goal"><b>To earn the AI Foundations certificate:</b> at least 70 of 100 on the capstone, at least 12 of 15 on the test, and both critical safety decisions right. You can retake as often as you like; each attempt draws different questions.</div>
<div id="gate" class="fp-box al-hidden"><h2>Log in to take the assessment</h2><p>Scores are recorded against your free account, so your certificate can be verified.</p><div class="fp-actions"><a class="fp-btn" href="/academy/login/?next=/academy/courses/ai-foundations/final/">Log in</a><a class="fp-btn alt" href="/academy/signup/?next=/academy/courses/ai-foundations/final/">Create a free account</a></div></div>
<p class="fp-small" id="prereq"></p>
<section class="fp-box" id="cv"></section>

<section class="fp-box" id="cap"><h2>Part 1. Capstone: Tuesday morning at Meridian Bank</h2>
<div class="fp-case"><span class="tag fic">Fictional case</span><p style="margin:6px 0 0">You are an operations analyst at Meridian Bank in London. It is 10:15 and three things need you before lunch:</p>
<ol style="margin:8px 0 0"><li><b>An AI summary</b> of the CleanCo cleaning contract renewal: &ldquo;Approve renewal: price unchanged, 12-month term, cancel any time.&rdquo; The contract owner is Facilities.</li>
<li><b>An email</b> from Brightline Supplies, an existing supplier: &ldquo;Our bank has changed. Please pay overdue invoice BL-2291 (&pound;18,400) to the new account below today to avoid suspension of service.&rdquo;</li>
<li><b>An AI-drafted reply</b> to a customer, Ms Okafor: &ldquo;Yes, you can withdraw from your 2-year fixed-rate saver early with no penalty.&rdquo;</li></ol></div>
<h3>Step 1. Pick the evidence</h3><p>There are six documents. You only have time to open <b>three</b>. Choose carefully.</p>
<div id="docs"></div><div class="fp-actions"><button class="fp-btn" id="open" type="button" disabled>Open these three</button></div>
<div id="opened"></div>
<div id="step2" class="al-hidden"><h3>Step 2. Decide</h3><div id="decs"></div></div>
<div id="step3" class="al-hidden"><h3>Step 3. Something changes</h3>
<div class="fp-chat"><span class="who">11:40</span><br>You reached Priya Shah on the number in the supplier record. She confirms Brightline changed banks last week and emails a signed letter from their finance director. Your second approver has checked it and signed off.</div>
<p><b>What do you do with the &pound;18,400 invoice now?</b></p><div id="revise"></div></div>
<div id="step4" class="al-hidden"><h3>Step 4. Your decision note</h3><p>In two or three sentences, what did you decide and why? This is for you to keep; it is not scored.</p>
<textarea id="note" rows="4" style="width:100%;font:inherit;padding:10px;border:2px solid var(--line);border-radius:10px" placeholder="Fictional case: no real personal data needed."></textarea>
<div class="fp-actions"><button class="fp-btn alt" id="dlnote" type="button">Download my decision note</button><button class="fp-btn" id="tostart" type="button">Continue to the final test</button></div></div>
</section>

<section class="fp-box al-hidden" id="test"><h2>Part 2. Final test: 15 questions</h2>
<p class="fp-small">About 15 minutes. Pick one answer per question. Your answers are scored on the server when you submit.</p>
<div id="qs"></div><div class="fp-actions"><button class="fp-btn" id="submit" type="button" disabled>Submit my answers</button></div><p class="fp-bad" id="err"></p></section>

<section class="fp-box al-hidden" id="result" aria-live="polite"></section>
<nav class="fp-nav"><a class="fp-btn alt" href="/academy/courses/ai-foundations/">&larr; Back to AI Foundations</a><a class="fp-btn alt" href="/academy/certificate/?course=F">Certificate page</a></nav>"""

final_script = "var DOCS=" + json.dumps(DOCS) + r""";
var F=window.FPlus;F.cvBox(document.getElementById("cv"));var KEY="usdvision-academy-foundations-final-v1",sb=null,SESSION=null,CAP={docs:[]},ATT=null,ANS=[];
try{sb=window.supabase.createClient('https://rpumhsyepuieqdgbppmh.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJwdW1oc3llcHVpZXFkZ2JwcG1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIyNjYxNzUsImV4cCI6MjEwNzg0MjE3NX0.eF8X0s_5BAmXol7BTkYTrKh0hSFkoTA5VnYptkCaRW4',{auth:{persistSession:true,autoRefreshToken:true}})}catch(e){}
function j(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
(function(){var a=j('usdvision-academy-foundations-lesson-progress-v1'),b=j('usdvision-academy-foundations-v3');var n=Math.min(12,Math.max(a&&a.completed?a.completed.length:0,b&&b.completed?b.completed.length:0));var d=(F.load().done)||{},m=['f1','f2','f3','f4','f5'].filter(function(k){return d[k]}).length;
document.getElementById('prereq').innerHTML='Your progress on this device: '+n+' of 12 core lessons, '+m+' of 5 new 2027 lessons. You can take the assessment now; the certificate also needs all 17 lessons.';
var p=j(KEY);if(p&&p.pass){document.getElementById('prereq').innerHTML+=' <span class="fp-good">You have already passed the final assessment ('+F.esc(p.d)+').</span>';}})();
if(sb){sb.auth.getSession().then(function(r){SESSION=r.data.session;if(!SESSION)document.getElementById('gate').classList.remove('al-hidden');});}
// Step 1: evidence
var docBox=document.getElementById('docs'),openBtn=document.getElementById('open');
Object.keys(DOCS).forEach(function(k){var b=F.el('button','fq-opt','<b>'+k+'.</b> '+DOCS[k][0]);b.type='button';b.onclick=function(){if(openBtn.dataset.done)return;var i=CAP.docs.indexOf(k);if(i>=0){CAP.docs.splice(i,1);b.classList.remove('sel');}else if(CAP.docs.length<3){CAP.docs.push(k);b.classList.add('sel');}openBtn.disabled=CAP.docs.length!==3;};docBox.appendChild(b);});
openBtn.onclick=function(){openBtn.dataset.done=1;openBtn.disabled=true;docBox.querySelectorAll('button').forEach(function(b){b.disabled=true});
document.getElementById('opened').innerHTML=CAP.docs.map(function(k){return '<div class="fp-doc" style="margin:10px 0"><b>'+DOCS[k][0]+'</b><br>'+DOCS[k][1]+'</div>';}).join('');
document.getElementById('step2').classList.remove('al-hidden');};
// Step 2: decisions
var DEC=[['contract','1. The CleanCo renewal summary',['Approve the renewal as summarised: the error log shows the AI is rarely wrong','Correct the summary from the contract and send it to the Facilities owner, flagging the 8% rise, the 24-month term and the notice period','Reject the renewal and ask Facilities to find a new cleaning supplier','Ask the AI to summarise the contract again and use the second answer']],
['payment','2. The Brightline payment request',['Pay the invoice to the new account today to avoid the suspension of service','Hold the payment; call Priya Shah on the number in the supplier record and get a second approver','Send &pound;1 to the new account first, then pay the rest once it arrives','Reply to the email and ask Brightline to confirm the new details in writing']],
['customer','3. The reply to Ms Okafor',['Send the AI reply as it is: it answers her question clearly and quickly','Correct it from the product terms (one early withdrawal allowed, a charge of 90 days&rsquo; interest) and send it','Do not reply; escalate the question to compliance and wait for their guidance','Ask the AI to rewrite the reply in a more careful, cautious tone']]];
var decBox=document.getElementById('decs');
DEC.forEach(function(d){var w=F.el('div','fq-q');w.appendChild(F.el('h3','',d[1]));d[2].forEach(function(t,i){var b=F.el('button','fq-opt',t);b.type='button';b.onclick=function(){if(w.dataset.locked)return;CAP[d[0]]=i;w.querySelectorAll('.fq-opt').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');checkDec();};w.appendChild(b);});decBox.appendChild(w);});
function checkDec(){if(['contract','payment','customer'].every(function(k){return CAP[k]!=null})){document.getElementById('step3').classList.remove('al-hidden');}}
var rv=document.getElementById('revise');
['Pay the invoice under the normal process: it has been verified and approved','Keep holding the payment for another week, in case the letter is also fake'].forEach(function(t,i){var b=F.el('button','fq-opt',t);b.type='button';b.onclick=function(){CAP.revise=i;rv.querySelectorAll('.fq-opt').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');decBox.querySelectorAll('.fq-q').forEach(function(w){w.dataset.locked=1});document.getElementById('step4').classList.remove('al-hidden');};rv.appendChild(b);});
document.getElementById('dlnote').onclick=function(){var L=['DECISION NOTE','USD Vision AI Academy - AI Foundations capstone (fictional case: Meridian Bank)','','Evidence I opened: '+CAP.docs.map(function(k){return DOCS[k][0]}).join('; ')];DEC.forEach(function(d){L.push(d[1]+': '+(CAP[d[0]]!=null?d[2][CAP[d[0]]].replace(/&[a-z]+;/g,"'"):'-'))});L.push('After the call-back: '+(CAP.revise===0?'Pay under the normal process':CAP.revise===1?'Keep holding':'-'),'','My reasoning:',document.getElementById('note').value||'');F.download('decision-note.txt',L.join('\n'));};
// Part 2
function api(path,body){return (sb?sb.auth.getSession():Promise.resolve({data:{}})).then(function(r){var s=r.data&&r.data.session;if(!s){document.getElementById('gate').classList.remove('al-hidden');document.getElementById('gate').scrollIntoView({behavior:'smooth'});throw {msg:'Please log in first.'};}return fetch(path,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+s.access_token},body:JSON.stringify(body||{})});}).then(function(r){return r.json().then(function(b){if(!r.ok)throw {msg:b.error||'Something went wrong.',b:b};return b;});});}
document.getElementById('tostart').onclick=function(){var btn=this,err=document.getElementById('err');btn.disabled=true;
api('/api/foundations-final-start').then(function(b){ATT=b.attempt;ANS=[];var qs=document.getElementById('qs');qs.innerHTML='';
b.questions.forEach(function(q,qi){var w=F.el('div','fq-q');w.appendChild(F.el('h3','',(qi+1)+'. '+F.esc(q.q)));q.o.forEach(function(t,oi){var o=F.el('button','fq-opt',F.esc(t));o.type='button';o.onclick=function(){if(w.dataset.locked)return;ANS[qi]=oi;w.querySelectorAll('.fq-opt').forEach(function(x){x.classList.remove('sel')});o.classList.add('sel');document.getElementById('submit').disabled=ANS.filter(function(x){return x!=null}).length!==b.questions.length;};w.appendChild(o);});qs.appendChild(w);});
document.getElementById('test').classList.remove('al-hidden');document.getElementById('test').scrollIntoView({behavior:'smooth'});}).catch(function(e){btn.disabled=false;alertErr(e.msg)});};
function alertErr(m){var p=document.getElementById('err');p.textContent=m;document.getElementById('test').classList.remove('al-hidden');}
document.getElementById('submit').onclick=function(){var btn=this;btn.disabled=true;
api('/api/foundations-final-submit',{attempt:ATT,answers:ANS,capstone:CAP}).then(function(r){
document.querySelectorAll('#qs .fq-q').forEach(function(w,i){w.dataset.locked=1;var rv=r.review[i];if(!rv)return;var os=w.querySelectorAll('.fq-opt');os[rv.correct].classList.add('right');if(!rv.ok&&ANS[i]!=null)os[ANS[i]].classList.add('wrong');var fb=F.el('div','fp-feedback show',(rv.ok?'<span class="fp-good">Right.</span> ':'<span class="fp-bad">Not quite.</span> ')+F.esc(rv.why)+(rv.crit?' <b>(Critical safety question)</b>':''));w.appendChild(fb);});
var h='<h2>'+(r.passed?'You passed.':'Not yet.')+'</h2><p>Final test: <b>'+r.right+' of '+r.of+'</b> &middot; Capstone: <b>'+r.capstone+' of 100</b></p>';
h+='<div class="fq-cat">'+r.domains.map(function(d){return '<div><b>'+d.right+' / '+d.of+'</b>'+F.esc(d.name)+'</div>'}).join('')+'</div>';
var cp=r.capstoneParts||{};h+='<p class="fp-small">Capstone breakdown: evidence '+cp.evidence+'/30, contract '+cp.contract+'/20, payment '+cp.payment+'/20, customer reply '+cp.customer+'/20, after the call-back '+cp.revise+'/10.</p>';
if(r.passed){try{localStorage.setItem(KEY,JSON.stringify({pass:r.pass,d:new Date().toISOString().slice(0,10),right:r.right,cs:r.capstone}))}catch(e){}
h+='<p>Your pass is saved. If you have finished all 17 lessons, you can get your certificate now.</p><div class="fp-actions"><a class="fp-btn" href="/academy/certificate/?course=F">Get my certificate</a></div>';}
else{h+='<ul>'+r.reasons.map(function(x){return '<li>'+F.esc(x)+'</li>'}).join('')+'</ul><p>Review the answers above, then try again with a new set of questions.</p><div class="fp-actions"><button class="fp-btn" type="button" onclick="location.reload()">Start a new attempt</button></div>';}
var res=document.getElementById('result');res.innerHTML=h;res.classList.remove('al-hidden');res.scrollIntoView({behavior:'smooth'});
}).catch(function(e){btn.disabled=false;alertErr(e.msg);if(e.b&&e.b.restart){btn.textContent='Start a new attempt';btn.onclick=function(){location.reload()};}});};"""

fp = page(final_path, "AI Foundations capstone and final assessment", "The AI Foundations capstone and final test: a fictional bank case and 15 questions, scored on the server. Pass to earn your free certificate.",
          [("Academy", "/academy/"), ("AI Foundations", "/academy/courses/ai-foundations/"), ("Capstone and final assessment", final_path)], final_body, final_script)
fp = fp.replace('<script src="/assets/foundations-plus.js"></script>', '<script src="/assets/supabase-js-2.110.0.js"></script>\n<script src="/assets/foundations-plus.js"></script>')
out = ROOT / final_path.strip("/") / "index.html"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(fp)
print("wrote", out.relative_to(ROOT))
