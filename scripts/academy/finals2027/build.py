"""Builds the AI Deep Dive and AI Builder capstone and final assessment pages (2027 edition).

Both pages are scored on the server (/api/final-start, /api/final-submit). A pass returns a
signed token that the certificate page sends with the certificate request.
"""
import json, pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from engine import ROOT, page  # noqa: E402

SUPA = ("try{sb=window.supabase.createClient('https://rpumhsyepuieqdgbppmh.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJwdW1oc3llcHVpZXFkZ2JwcG1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIyNjYxNzUsImV4cCI6MjEwNzg0MjE3NX0.eF8X0s_5BAmXol7BTkYTrKh0hSFkoTA5VnYptkCaRW4',"
        "{auth:{persistSession:true,autoRefreshToken:true}})}catch(e){}")

# Shared part 2 (server-scored test) and result rendering. Needs: COURSE, KEY, CAP, PARTS (labels), TOTAL lessons text.
COMMON = r"""
function api(path,body){return (sb?sb.auth.getSession():Promise.resolve({data:{}})).then(function(r){var s=r.data&&r.data.session;if(!s){document.getElementById('gate').classList.remove('al-hidden');document.getElementById('gate').scrollIntoView({behavior:'smooth'});throw {msg:'Please log in first.'};}return fetch(path,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+s.access_token},body:JSON.stringify(body||{})});}).then(function(r){return r.json().then(function(b){if(!r.ok)throw {msg:b.error||'Something went wrong.',b:b};return b;});});}
function alertErr(m){var p=document.getElementById('err');p.textContent=m;document.getElementById('test').classList.remove('al-hidden');}
document.getElementById('tostart').onclick=function(){var btn=this;btn.disabled=true;
api('/api/final-start',{course:COURSE}).then(function(b){ATT=b.attempt;ANS=[];var qs=document.getElementById('qs');qs.innerHTML='';
b.questions.forEach(function(q,qi){var w=F.el('div','fq-q');w.appendChild(F.el('h3','',(qi+1)+'. '+F.esc(q.q)));q.o.forEach(function(t,oi){var o=F.el('button','fq-opt',F.esc(t));o.type='button';o.onclick=function(){if(w.dataset.locked)return;ANS[qi]=oi;w.querySelectorAll('.fq-opt').forEach(function(x){x.classList.remove('sel')});o.classList.add('sel');document.getElementById('submit').disabled=ANS.filter(function(x){return x!=null}).length!==b.questions.length;};w.appendChild(o);});qs.appendChild(w);});
document.getElementById('test').classList.remove('al-hidden');document.getElementById('test').scrollIntoView({behavior:'smooth'});}).catch(function(e){btn.disabled=false;alertErr(e.msg)});};
document.getElementById('submit').onclick=function(){var btn=this;btn.disabled=true;
api('/api/final-submit',{attempt:ATT,answers:ANS,capstone:capPayload()}).then(function(r){
document.querySelectorAll('#qs .fq-q').forEach(function(w,i){w.dataset.locked=1;var rv=r.review[i];if(!rv)return;var os=w.querySelectorAll('.fq-opt');os[rv.correct].classList.add('right');if(!rv.ok&&ANS[i]!=null)os[ANS[i]].classList.add('wrong');w.appendChild(F.el('div','fp-feedback show',(rv.ok?'<span class="fp-good">Right.</span> ':'<span class="fp-bad">Not quite.</span> ')+F.esc(rv.why)+(rv.crit?' <b>(Critical question)</b>':'')));});
var h='<h2>'+(r.passed?'You passed.':'Not yet.')+'</h2><p>Final test: <b>'+r.right+' of '+r.of+'</b> &middot; Capstone: <b>'+r.capstone+' of 100</b></p>';
h+='<div class="fq-cat">'+r.domains.map(function(d){return '<div><b>'+d.right+' / '+d.of+'</b>'+F.esc(d.name)+'</div>'}).join('')+'</div>';
var cp=r.capstoneParts||{};h+='<p class="fp-small">Capstone breakdown: '+PARTS.map(function(p){return F.esc(p[1])+' '+(cp[p[0]]||0)+'/'+p[2]}).join(', ')+'.</p>';
if(r.passed){try{localStorage.setItem(KEY,JSON.stringify({pass:r.pass,d:new Date().toISOString().slice(0,10),right:r.right,cs:r.capstone}))}catch(e){}
h+='<p>Your pass is saved. Once you have finished '+TOTAL+', you can get your certificate.</p><div class="fp-actions"><a class="fp-btn" href="/academy/certificate/?course='+COURSE+'">Get my certificate</a></div>';}
else{h+='<ul>'+r.reasons.map(function(x){return '<li>'+F.esc(x)+'</li>'}).join('')+'</ul><p>Review the answers above, then try again with a new set of questions.</p><div class="fp-actions"><button class="fp-btn" type="button" onclick="location.reload()">Start a new attempt</button></div>';}
var res=document.getElementById('result');res.innerHTML=h;res.classList.remove('al-hidden');res.scrollIntoView({behavior:'smooth'});
}).catch(function(e){btn.disabled=false;alertErr(e.msg);if(e.b&&e.b.restart){btn.textContent='Start a new attempt';btn.onclick=function(){location.reload()};}});};"""


def prereq_js(core_key, plus_ids, plus_label, total):
    return ("(function(){function j(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}"
            f"var a=j('{core_key}'),n=Math.min(12,a&&a.completed?a.completed.length:0),d=(F.load().done)||{{}},m={json.dumps(plus_ids)}.filter(function(k){{return d[k]}}).length;"
            f"document.getElementById('prereq').innerHTML='Your progress on this device: '+n+' of 12 core lessons, '+m+' of {len(plus_ids)} {plus_label}. You can take the assessment now; the certificate also needs {total}.';"
            "var p=j(KEY);if(p&&p.pass){document.getElementById('prereq').innerHTML+=' <span class=\"fp-good\">You have already passed this final assessment ('+F.esc(p.d)+').</span>';}})();")


def shell(course_name, path, minutes, lede, goal, cap_html):
    return f"""<p class="fp-eyebrow">{course_name} &middot; Capstone and final assessment &middot; about {minutes} min</p>
<h1>Capstone and final assessment</h1>
<p class="fp-lede">{lede}</p>
<div class="fp-goal">{goal}</div>
<div id="gate" class="fp-box al-hidden"><h2>Log in to take the assessment</h2><p>Scores are recorded against your free account, so your certificate can be verified.</p><div class="fp-actions"><a class="fp-btn" href="/academy/login/?next={path}">Log in</a><a class="fp-btn alt" href="/academy/signup/?next={path}">Create a free account</a></div></div>
<p class="fp-small" id="prereq"></p>
<section class="fp-box" id="cv"></section>
{cap_html}
<section class="fp-box al-hidden" id="test"><h2>Part 2. Final test: 15 questions</h2>
<p class="fp-small">About 15 minutes. Pick one answer per question. Your answers are scored on the server when you submit.</p>
<div id="qs"></div><div class="fp-actions"><button class="fp-btn" id="submit" type="button" disabled>Submit my answers</button></div><p class="fp-bad" id="err"></p></section>
<section class="fp-box al-hidden" id="result" aria-live="polite"></section>"""


def write(path, title, desc, crumbs, body, script, extra=""):
    html = page(path, title, desc, crumbs, body, script,
                extra_js='<script src="/assets/supabase-js-2.110.0.js"></script>\n' + extra)
    # Supabase must load before the lesson engine runs the page script; foundations-plus.js is already above.
    out = ROOT / path.strip("/") / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html)
    print("wrote", out.relative_to(ROOT))


# =================================================================== AI DEEP DIVE
D_PATH = "/academy/courses/ai-deep-dive/final/"
D_DOCS = {
    "A": ["Pilot report (6 weeks, 2,000 representative claims)", "<b>Agreement with adjusters:</b> 94% overall; 78% on water-damage claims.<br><b>Audit of auto-approvals:</b> 11 wrong approvals found, about &pound;1,100 each on average.<br><b>Not measured:</b> any comparison group."],
    "B": ["Supplier contract (draft)", "<b>Model changes:</b> the supplier may update the model at any time, without notice.<br><b>Data:</b> customer data may be used to improve the supplier&rsquo;s services.<br><b>Liability:</b> capped at 3 months&rsquo; fees."],
    "C": ["Legal note: decisions on claims", "Every declined claim needs a reason the customer can understand and a route to a person. Automated declines need a documented review before launch."],
    "D": ["Supplier brochure", "&ldquo;Industry-leading accuracy. Trusted by insurers worldwide.&rdquo;"],
    "E": ["Sponsor&rsquo;s email", "&ldquo;Two competitors are already live. Let&rsquo;s switch it on for all claims next month.&rdquo;"],
    "F": ["Complaints log, pilot period", "3 complaints about slow responses. None about claim decisions."],
}
D_DEC = [
    ["scope", "1. What do you approve, and for which claims?", [
        "Approve it for every claim from next month, as the sponsor asks, and review the results after a quarter",
        "Auto-approve simple claims under &pound;1,500 except water damage; adjusters handle every decline and larger claim",
        "Run the pilot for another 12 months, on more claim types, before making any decision about a wider launch",
        "Reject the project, because 94% agreement with adjusters is not good enough for claims"]],
    ["supplier", "2. What do you do about the supplier contract?", [
        "Sign the draft as it is, because the pilot went well and the supplier is keen to start",
        "Sign only with notice and re-testing before model changes, no training on your data and a higher liability cap",
        "Ask the supplier for a written promise of 99% accuracy, with a refund if it falls short, instead of changing the terms",
        "Drop the supplier and build your own claims model from scratch with the data team"]],
    ["measure", "3. How will you know whether it is working?", [
        "Track the agreement rate with adjusters every month, broken down by claim type, and report it to the board",
        "Track wrong approvals, overturned declines, complaints and cost per claim against a comparison group, with a stop rule",
        "Track how many claims the AI handles each week compared with the adjusters",
        "Track customer satisfaction scores, since happy customers mean it is working"]],
]
D_REVISE = [
    "Switch auto-approval off now, send claims to adjusters, stop the payments you still can, and invoke the change clause with the supplier",
    "Keep it running and ask the supplier to fix the update in its next scheduled release",
    "Keep it running, but lower the auto-approval limit from &pound;1,500 to &pound;500 for now",
]
d_cap = """<section class="fp-box" id="cap"><h2>Part 1. Capstone: the investment committee at Kestrel Mutual</h2>
<div class="fp-case"><span class="tag fic">Fictional case</span><p style="margin:6px 0 0">You chair the AI investment committee at Kestrel Mutual, a home insurer. The claims team wants an AI that triages claims and auto-approves the simple ones. The sponsor wants it live for <b>all claims next month</b>. The committee meets in 20 minutes.</p></div>
<h3>Step 1. Pick the evidence</h3><p>There are six documents. You only have time to read <b>three</b>.</p>
<div id="docs"></div><div class="fp-actions"><button class="fp-btn" id="open" type="button" disabled>Read these three</button></div>
<div id="opened"></div>
<div id="step2" class="al-hidden"><h3>Step 2. Decide</h3><div id="decs"></div></div>
<div id="step3" class="al-hidden"><h3>Step 3. Three weeks after launch</h3>
<div class="fp-chat"><span class="who">Tuesday, 10:05</span><br>The supplier pushed a model update overnight. This morning&rsquo;s audit sample shows <b>9 duplicate claims</b> auto-approved and paid since 02:00. Claims are still coming in.</div>
<p><b>What do you do now?</b></p><div id="revise"></div></div>
<div id="step4" class="al-hidden"><h3>Step 4. Your committee note</h3><p>In two or three sentences, what did you decide and why? This is for you to keep; it is not scored.</p>
<textarea id="note" rows="4" style="width:100%;font:inherit;padding:10px;border:2px solid var(--line);border-radius:10px" placeholder="Fictional case: no real personal data needed."></textarea>
<div class="fp-actions"><button class="fp-btn alt" id="dlnote" type="button">Download my committee note</button><button class="fp-btn" id="tostart" type="button">Continue to the final test</button></div></div>
</section>"""
d_body = shell("AI Deep Dive", D_PATH, 35,
               "Two parts: a 15-minute investment-committee case, then a 15-question final test. Both are scored on our server, so your certificate means something.",
               "<b>To earn the AI Deep Dive certificate:</b> at least 70 of 100 on the capstone, at least 12 of 15 on the test, both critical questions right, and the incident handled safely. You can retake as often as you like; each attempt draws different questions.",
               d_cap) + """
<nav class="fp-nav"><a class="fp-btn alt" href="/academy/courses/ai-deep-dive/">&larr; Back to AI Deep Dive</a><a class="fp-btn alt" href="/academy/certificate/?course=D">Certificate page</a></nav>"""
d_script = ("var DOCS=" + json.dumps(D_DOCS) + ";var DEC=" + json.dumps(D_DEC) + ";var REV=" + json.dumps(D_REVISE) + ";\n"
            "var F=window.FPlus;F.use('deepdive');F.cvBox(document.getElementById('cv'),'AI Deep Dive','weighing evidence, funding the right AI projects, holding suppliers to account and running an AI incident');"
            "var COURSE='D',KEY='usdvision-academy-deepdive-final-v1',TOTAL='all 20 lessons',sb=null,CAP={docs:[]},ATT=null,ANS=[];\n"
            "var PARTS=[['evidence','evidence',30],['scope','scope',20],['supplier','supplier',20],['measure','measurement',20],['revise','incident',10]];\n"
            + SUPA + "\n"
            + prereq_js("usdvision-academy-deep-dive-v1", [f"d{i}" for i in range(1, 9)], "new 2027 lessons", "all 20 lessons") + "\n"
            + r"""if(sb){sb.auth.getSession().then(function(r){if(!r.data.session)document.getElementById('gate').classList.remove('al-hidden');});}
var docBox=document.getElementById('docs'),openBtn=document.getElementById('open');
Object.keys(DOCS).forEach(function(k){var b=F.el('button','fq-opt','<b>'+k+'.</b> '+DOCS[k][0]);b.type='button';b.onclick=function(){if(openBtn.dataset.done)return;var i=CAP.docs.indexOf(k);if(i>=0){CAP.docs.splice(i,1);b.classList.remove('sel');}else if(CAP.docs.length<3){CAP.docs.push(k);b.classList.add('sel');}openBtn.disabled=CAP.docs.length!==3;};docBox.appendChild(b);});
openBtn.onclick=function(){openBtn.dataset.done=1;openBtn.disabled=true;docBox.querySelectorAll('button').forEach(function(b){b.disabled=true});
document.getElementById('opened').innerHTML=CAP.docs.map(function(k){return '<div class="fp-doc" style="margin:10px 0"><b>'+DOCS[k][0]+'</b><br>'+DOCS[k][1]+'</div>';}).join('');
document.getElementById('step2').classList.remove('al-hidden');};
var decBox=document.getElementById('decs');
DEC.forEach(function(d){var w=F.el('div','fq-q');w.appendChild(F.el('h3','',d[1]));d[2].forEach(function(t,i){var b=F.el('button','fq-opt',t);b.type='button';b.onclick=function(){if(w.dataset.locked)return;CAP[d[0]]=i;w.querySelectorAll('.fq-opt').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');if(DEC.every(function(x){return CAP[x[0]]!=null}))document.getElementById('step3').classList.remove('al-hidden');};w.appendChild(b);});decBox.appendChild(w);});
var rv=document.getElementById('revise');
REV.forEach(function(t,i){var b=F.el('button','fq-opt',t);b.type='button';b.onclick=function(){CAP.revise=i;rv.querySelectorAll('.fq-opt').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');decBox.querySelectorAll('.fq-q').forEach(function(w){w.dataset.locked=1});document.getElementById('step4').classList.remove('al-hidden');};rv.appendChild(b);});
function plain(t){return String(t).replace(/&pound;/g,'£').replace(/&[a-z]+;/g,"'");}
document.getElementById('dlnote').onclick=function(){var L=['COMMITTEE NOTE','USD Vision AI Academy - AI Deep Dive capstone (fictional case: Kestrel Mutual)','','Evidence I read: '+CAP.docs.map(function(k){return plain(DOCS[k][0])}).join('; ')];DEC.forEach(function(d){L.push(d[1]+' '+(CAP[d[0]]!=null?plain(d[2][CAP[d[0]]]):'-'))});L.push('After the overnight update: '+(CAP.revise!=null?plain(REV[CAP.revise]):'-'),'','My reasoning:',document.getElementById('note').value||'');F.download('committee-note.txt',L.join('\n'));};
function capPayload(){return CAP;}""" + COMMON)
write(D_PATH, "AI Deep Dive capstone and final assessment",
      "The AI Deep Dive capstone and final test: a fictional insurer's AI investment decision and incident, then 15 questions, scored on the server. Pass to earn your free certificate.",
      [("Academy", "/academy/"), ("AI Deep Dive", "/academy/courses/ai-deep-dive/"), ("Capstone and final assessment", D_PATH)], d_body, d_script)

# =================================================================== AI BUILDER
B_PATH = "/academy/courses/ai-builder/final/"
b_cap = """<section class="fp-box" id="cap"><h2>Part 1. Capstone: design the Nivara Commerce assistant</h2>
<div class="fp-case"><span class="tag fic">Fictional case</span><p style="margin:6px 0 0">Nivara Commerce, an online retailer, wants an AI assistant that answers order and warranty questions and can issue refunds. You are the architect. Choose the components and make the two key design choices. Every component adds cost and something to maintain, so leave out what the product does not need.</p>
<p style="margin:8px 0 0">Your design will be tested on the server against <b>nine real-world scenarios</b>: data access, conflicting policies, payment retries, unanswerable questions, large refunds, outages, model updates, disputes and cost. You see the results after you submit.</p></div>
<div id="canvasx"></div>
<div id="step4" class="al-hidden"><h3>Your design note</h3><p>In two or three sentences, why did you choose this design? This is for you to keep; it is not scored.</p>
<textarea id="note" rows="4" style="width:100%;font:inherit;padding:10px;border:2px solid var(--line);border-radius:10px"></textarea>
<div class="fp-actions"><button class="fp-btn alt" id="dlnote" type="button">Download my design note</button><button class="fp-btn" id="tostart" type="button">Continue to the final test</button></div></div>
</section>"""
b_body = shell("AI Builder", B_PATH, 35,
               "Two parts: design an AI assistant that has to survive nine real-world scenarios, then a 15-question final test. Both are scored on our server, so your certificate means something.",
               "<b>To earn the AI Builder certificate:</b> at least 70 of 100 on the design, at least 12 of 15 on the test, both critical questions right, and a design that keeps customers&rsquo; data apart and never pays a refund twice. You can retake as often as you like; each attempt draws different questions.",
               b_cap) + """
<nav class="fp-nav"><a class="fp-btn alt" href="/academy/courses/ai-builder/">&larr; Back to AI Builder</a><a class="fp-btn alt" href="/academy/certificate/?course=B">Certificate page</a></nav>"""
b_script = ("var F=window.FPlus;F.use('builder');F.cvBox(document.getElementById('cv'),'AI Builder','choosing a sound AI architecture, enforcing data access in code, testing honestly and making AI actions safe to retry and reverse');"
            "var COURSE='B',KEY='usdvision-academy-builder-final-v1',TOTAL='all 22 lessons',sb=null,ATT=null,ANS=[],HAS={},CH={};\n"
            "var PARTS=[['data','data access',10],['policy','conflicting policies',10],['payment','payment retry',10],['abstain','unanswerable question',10],['limit','large refund',10],['fallback','outage',10],['change','model update',10],['dispute','dispute',10],['cost','cost',10],['authority','refund authority',10]];\n"
            + SUPA + "\n"
            + prereq_js("usdvision-academy-builder-v1", [f"b{i}" for i in range(1, 11)], "new 2027 lessons", "all 22 lessons") + "\n"
            + r"""if(sb){sb.auth.getSession().then(function(r){if(!r.data.session)document.getElementById('gate').classList.remove('al-hidden');});}
var C=window.ARCH_CANVAS,root=document.getElementById('canvasx');
root.appendChild(F.el('h3','','Step 1. Choose components'));
C.components.forEach(function(c){var b=F.el('button','fq-opt','<b>'+c.t+'</b><br><span class="fp-small">'+c.d+'</span>');b.type='button';b.onclick=function(){HAS[c.id]=!HAS[c.id];b.classList.toggle('sel',!!HAS[c.id]);};root.appendChild(b);});
root.appendChild(F.el('h3','','Step 2. Make the key design choices'));
C.choices.forEach(function(c){var w=F.el('div','fq-q');w.appendChild(F.el('h3','',c.label));c.opts.forEach(function(o){var b=F.el('button','fq-opt',o[1]);b.type='button';b.onclick=function(){CH[c.id]=o[0];w.querySelectorAll('.fq-opt').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');if(C.choices.every(function(x){return CH[x.id]}))document.getElementById('step4').classList.remove('al-hidden');};w.appendChild(b);});root.appendChild(w);});
function capPayload(){return {has:Object.keys(HAS).filter(function(k){return HAS[k]}),authority:CH.authority||'',access:CH.access||''};}
document.getElementById('dlnote').onclick=function(){var p=capPayload(),L=['DESIGN NOTE','USD Vision AI Academy - AI Builder capstone (fictional case: Nivara Commerce)','','Components: '+C.components.filter(function(c){return HAS[c.id]}).map(function(c){return c.t}).join('; ')];C.choices.forEach(function(c){var o=c.opts.filter(function(x){return x[0]===CH[c.id]})[0];L.push(c.label+': '+(o?o[1]:'-'));});L.push('','My reasoning:',document.getElementById('note').value||'');F.download('design-note.txt',L.join('\n'));};
""" + COMMON)
write(B_PATH, "AI Builder capstone and final assessment",
      "The AI Builder capstone and final test: design an AI assistant tested against nine real-world scenarios, then 15 questions, scored on the server. Pass to earn your free certificate.",
      [("Academy", "/academy/"), ("AI Builder", "/academy/courses/ai-builder/"), ("Capstone and final assessment", B_PATH)], b_body, b_script,
      extra='<script src="/assets/architecture-canvas.js"></script>\n')
