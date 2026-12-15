#!/usr/bin/env python3
"""Builds the AI decision exercises: /academy/decide/ (hub) and one page per exercise.
Content: scripts/decide_data.py. Shell, nav and styles come from build_essentials.py.
"""
import os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
import build_essentials as BE
from build_essentials import esc, page_shell, crumbs, crumb_ld, w, BASE, ACA, PUB, TODAY
from decide_data import EXERCISES

HUB = "/academy/decide/"
FICTION = "Fictional scenario. All organizations, people and numbers are invented for practice."
BADGE = {"best": ("Strongest call", "best"), "ok": ("Defensible", "ok"), "fail": ("Doesn’t hold up", "fail")}

CSS = """<style>
.dx-note{background:var(--warm);border:1px solid #e2d3a8;border-radius:10px;padding:8px 14px;font-size:.9rem;color:var(--ink2);margin:10px 0 4px}
.dx-meta{display:flex;flex-wrap:wrap;gap:6px 16px;color:var(--ink2);font-size:.92rem;margin:.2em 0 .6em}.dx-meta b{color:var(--ink)}
.dx-ev{border:1px solid var(--line);border-radius:12px;overflow:hidden}.dx-ev table{margin:0}.dx-ev th,.dx-ev td{text-align:left;vertical-align:top;padding:10px 14px;border-bottom:1px solid var(--line)}.dx-ev tr:last-child td{border-bottom:0}.dx-ev th{background:#eef4fb;font-size:.85rem;text-transform:uppercase;letter-spacing:.04em;color:var(--ink2)}.dx-ev td:first-child{font-weight:600;width:34%}
fieldset.dx-opts{border:0;padding:0;margin:8px 0}.dx-opts legend{font-weight:700;margin-bottom:6px}
.dx-opt{display:flex;gap:12px;align-items:flex-start;background:#fff;border:2px solid var(--line);border-radius:12px;padding:12px 16px;margin:10px 0;cursor:pointer;line-height:1.5}
.dx-opt:hover{border-color:var(--teal)}.dx-opt input{margin-top:5px;accent-color:var(--teal);width:18px;height:18px;flex:none}
.dx-t{flex:1}.dx-opt.sel{border-color:var(--teal);box-shadow:0 0 0 3px rgba(10,106,139,.12)}.dx-l{font-weight:700;color:var(--teal);flex:none}
.dx-tag{display:none;margin-left:auto;flex:none;font-size:.78rem;font-weight:700;border-radius:999px;padding:2px 10px;white-space:nowrap}
.done .dx-tag{display:inline-block}.dx-tag.best{background:#e4f5ec;color:#1d6b45}.dx-tag.ok{background:#fdf3de;color:#83600f}.dx-tag.fail{background:#fbe7e1;color:#9a3a1d}
.dx-cond label{display:block;font-weight:700;margin:16px 0 6px}.dx-cond textarea{width:100%;min-height:84px;font:inherit;font-size:1rem;padding:10px 12px;border:1px solid var(--line);border-radius:10px;resize:vertical}
.dx-btn{background:var(--teal);color:#fff;border:0;border-radius:10px;padding:12px 22px;font:inherit;font-weight:700;cursor:pointer;margin-top:14px}.dx-btn:disabled{opacity:.45;cursor:not-allowed}
.dx-res{background:#fff;border:1px solid var(--line);border-left:5px solid var(--teal);border-radius:12px;padding:14px 18px;margin:20px 0}
.dx-v p{margin:.5em 0}.dx-v .best strong{color:#1d6b45}.dx-v .fail strong{color:#9a3a1d}.dx-v .ok strong{color:#83600f}
.dx-sv{display:grid;gap:10px;grid-template-columns:1fr 1fr}@media(max-width:640px){.dx-sv{grid-template-columns:1fr}}
.dx-sv div{background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px 14px}.dx-sv b{display:block;font-size:.8rem;text-transform:uppercase;letter-spacing:.04em}.dx-sv .v b{color:#9a3a1d}.dx-sv .s b{color:#1d6b45}
.dx-mine{background:#eef4fb;border-radius:12px;padding:10px 14px;margin:10px 0}.dx-mine b{display:block;font-size:.8rem;text-transform:uppercase;letter-spacing:.04em;color:var(--teal)}
.dx-pn{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:28px 0 0;font-weight:600}
.dx-cards{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));margin:18px 0}
.dx-card{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-top:4px solid var(--gold);border-radius:12px;padding:14px 18px;text-decoration:none;color:var(--ink)}
.dx-card:hover{border-color:var(--teal)}.dx-card h3{margin:.2em 0 .3em;font-size:1.08rem;line-height:1.35}.dx-card p{margin:.2em 0;font-size:.95rem;color:var(--ink2)}.dx-card .go{margin-top:auto;padding-top:8px;color:var(--teal);font-weight:700}
.dx-n{font-size:.78rem;font-weight:700;color:var(--teal);text-transform:uppercase;letter-spacing:.05em}
@media(max-width:640px){.dx-opt{flex-wrap:wrap}.done .dx-tag{order:3;margin-left:48px}.dx-ev td:first-child{width:auto}.dx-ev th:first-child{white-space:nowrap}}
</style>"""

JS = """<script>
(function(){
  var f=document.getElementById('dx-form'),db=document.getElementById('debrief'),btn=document.getElementById('dx-go');
  if(!f||!db)return; db.hidden=true;
  var opts=f.querySelectorAll('.dx-opt');
  f.addEventListener('change',function(){for(var i=0;i<opts.length;i++)opts[i].classList.toggle('sel',opts[i].querySelector('input').checked);btn.disabled=false;});
  f.addEventListener('submit',function(e){e.preventDefault();var c=f.querySelector('input[name=choice]:checked');if(!c)return;
    f.classList.add('done');var inputs=f.querySelectorAll('input[name=choice]');for(var i=0;i<inputs.length;i++)inputs[i].disabled=true;
    var r=document.getElementById('dx-res'),lab=c.closest('.dx-opt');
    var v=lab.getAttribute('data-v'),msg={best:'You picked the strongest call.',ok:'You picked a defensible call. See below for its cost.',fail:'This call doesn\\u2019t hold up. The debrief explains why.'}[v];
    r.querySelector('.dx-you').textContent=lab.getAttribute('data-name');r.querySelector('.dx-msg').textContent=msg;r.hidden=false;
    var t=(document.getElementById('dx-cond').value||'').trim(),m=document.getElementById('dx-mine');
    if(t){m.querySelector('span').textContent=t;m.hidden=false;}
    btn.hidden=true;db.hidden=false;r.scrollIntoView({behavior:'smooth',block:'start'});
  });
})();
</script>"""

def ex_page(i, ex):
    n = len(EXERCISES); url = f"{HUB}{ex['slug']}/"
    crumbitems = [("Academy", "/academy/"), ("Decision exercises", HUB), (f"Exercise {i+1}", None)]
    letters = "ABCD"
    opts = "".join(
        f'<label class="dx-opt" data-v="{ex["options"][k]["verdict"]}" data-name="{esc(ex["options"][k]["name"])}"><input type="radio" name="choice" value="{k}">'
        f'<span class="dx-l">{letters[j]}.</span><span class="dx-t">{esc(ex["options"][k]["text"])}</span>'
        f'<span class="dx-tag {BADGE[ex["options"][k]["verdict"]][1]}">{BADGE[ex["options"][k]["verdict"]][0]}</span></label>'
        for j, k in enumerate(ex["order"]))
    ev = "".join(f"<tr><td>{esc(a)}</td><td>{esc(b)}</td></tr>" for a, b in ex["evidence"])
    vd = "".join(f'<p class="{c}"><strong>{esc(h)}</strong> {esc(t)}</p>' for c, h, t in ex["debrief"])
    rec = "".join(f"<tr><td>{esc(a)}</td><td>{esc(b)}</td></tr>" for a, b in ex["record"])
    labs = " &middot; ".join(f'<a href="{u}">{esc(t)}</a>' for u, t in ex["labs"])
    prev = f'<a href="{HUB}{EXERCISES[i-1]["slug"]}/">&larr; Exercise {i}</a>' if i > 0 else f'<a href="{HUB}">&larr; All exercises</a>'
    nxt = f'<a href="{HUB}{EXERCISES[i+1]["slug"]}/">Exercise {i+2}: {esc(EXERCISES[i+1]["q"])} &rarr;</a>' if i < n - 1 else f'<a href="{HUB}">Back to all five exercises &rarr;</a>'
    body = f"""{CSS}{crumbs(crumbitems)}
<article><header class="hero"><p class="eyebrow">Decision exercise {i+1} of {n}</p><h1>{esc(ex['q'])}</h1>
<div class="dx-meta"><span><b>Tests:</b> {esc(ex['tests'])}</span><span><b>For:</b> {esc(ex['audience'])}</span><span>About 5 minutes &middot; No sign-up</span></div>
<p class="dx-note">{FICTION}</p></header>
<h2 id="situation">The situation</h2>
{''.join(f'<p>{esc(p)}</p>' for p in ex['situation'])}
<h2 id="evidence">The evidence</h2>
<div class="dx-ev"><table><thead><tr><th>Item</th><th>What it shows</th></tr></thead><tbody>{ev}</tbody></table></div>
<h2 id="decide">Your decision</h2>
<form id="dx-form"><fieldset class="dx-opts"><legend>What would you do?</legend>{opts}</fieldset>
<div class="dx-cond"><label for="dx-cond">What single piece of evidence would change your decision? <span class="small">(optional, not saved or sent anywhere)</span></label><textarea id="dx-cond" maxlength="600"></textarea></div>
<button class="dx-btn" id="dx-go" type="submit" disabled>Show the debrief</button></form>
<div class="dx-res" id="dx-res" hidden><p style="margin:0"><b>Your call:</b> <span class="dx-you"></span></p><p style="margin:.3em 0 0" class="dx-msg"></p></div>
<section id="debrief"><h2>The debrief</h2>
<div class="dx-v">{vd}</div>
<h3>Strong vs vague condition</h3>
<div class="dx-mine" id="dx-mine" hidden><b>Your condition</b><span></span></div>
<div class="dx-sv"><div class="v"><b>Vague</b>“{esc(ex['vague'])}”</div><div class="s"><b>Strong</b>“{esc(ex['strong'])}”</div></div>
<h3>What a good decision looks like</h3>
<div class="dx-ev"><table><thead><tr><th>Field</th><th>Entry</th></tr></thead><tbody>{rec}</tbody></table></div>
<div class="answer"><p class="qlabel">The lesson</p><p>{esc(ex['lesson'])}</p></div>
<p><b>Go deeper in a lab:</b> {labs}</p>
<p>We post a new AI decision and its debrief on LinkedIn. <a href="https://www.linkedin.com/company/usdvisionai/" rel="noopener">Follow USD Vision AI</a> to compare your reasoning with other professionals.</p>
</section>
{JS}
<nav class="dx-pn" aria-label="Exercises">{prev}{nxt}</nav></article>"""
    desc = f"Decision exercise: {ex['q']} {ex['card']} A free 5-minute exercise from the USD Vision AI Academy."
    return page_shell(f"{ex['q']} | AI decision exercise | USD Vision AI Academy", desc, BASE + url, body,
                      [crumb_ld(crumbitems)], active=HUB, og_type="article")

def hub_page():
    cards = "".join(f'<a class="dx-card" href="{HUB}{ex["slug"]}/"><span class="dx-n">Exercise {i+1}</span><h3>{esc(ex["q"])}</h3><p>{esc(ex["card"])}</p><p><b>For:</b> {esc(ex["audience"])}</p><span class="go">Make the call &rarr;</span></a>' for i, ex in enumerate(EXERCISES))
    items = [("Academy", "/academy/"), ("Decision exercises", None)]
    body = f"""{CSS}{crumbs(items)}
<article><header class="hero"><p class="eyebrow">Decision exercises</p><h1>Would you ship it? Five AI calls you’ll face at work</h1>
<p class="meta">AI fails differently from the software you’re used to. It can pass the demo, pass the tests and still be wrong. Each exercise gives you realistic evidence and asks for your call. About 5 minutes each, no sign-up.</p></header>
<div class="dx-cards">{cards}</div>
<h2 id="how">How each exercise works</h2>
<ol class="steps"><li>Read a short situation and the evidence, laid out the way it would reach you at work.</li><li>Make your call, and note the one piece of evidence that would change it.</li><li>See the reasoning behind the strong and weak calls, and an example of a well-written decision you can reuse.</li></ol>
<p>The best answer is different in each exercise. Sometimes it is to hold, sometimes to go ahead within limits, and sometimes holding back is the mistake.</p>
<p class="dx-note">{FICTION}</p>
<p>Want the foundations first? Start with <a href="/academy/ai-essentials/">AI Essentials</a>, or try the hands-on <a href="/academy/labs/">labs</a>.</p></article>"""
    return page_shell("Would you ship it? Five AI decision exercises | USD Vision AI Academy",
                      "Five free, 5-minute exercises on real AI decisions at work: AI-written code, human review, cheaper models, autonomous agents and imperfect assistants. No sign-up.",
                      BASE + HUB, body, [crumb_ld(items)], active=HUB, og_type="website")

def main():
    urls = [HUB]
    w(f"{ACA}/decide/index.html", hub_page())
    for i, ex in enumerate(EXERCISES):
        w(f"{ACA}/decide/{ex['slug']}/index.html", ex_page(i, ex)); urls.append(f"{HUB}{ex['slug']}/")
    sm_path = f"{PUB}/sitemap.xml"; sm = open(sm_path).read()
    for u in urls:
        loc = BASE + u
        if f"<loc>{loc}</loc>" not in sm:
            sm = sm.replace("</urlset>", f"  <url>\n    <loc>{loc}</loc>\n    <lastmod>2026-12-15</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>")
    open(sm_path, "w").write(sm)
    rp = f"{PUB}/_redirects"; r = open(rp).read()
    for u in urls:
        line = f"{u.rstrip('/')} {u} 301"
        if line not in r: r = r.rstrip("\n") + "\n" + line + "\n"
    open(rp, "w").write(r)
    lp = f"{PUB}/llms.txt"; l = open(lp).read()
    if "Decision exercises" not in l:
        l = l.rstrip("\n") + "\n\n## Decision exercises (free, 5 minutes each)\n" + f"- [Would you ship it? Five AI calls you'll face at work]({BASE}{HUB})\n" + "".join(f"- [{ex['q']}]({BASE}{HUB}{ex['slug']}/): {ex['card']}\n" for ex in EXERCISES)
        open(lp, "w").write(l)
    print("pages:", len(urls))

if __name__ == "__main__": main()
