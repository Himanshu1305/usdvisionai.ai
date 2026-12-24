#!/usr/bin/env python3
"""Build the eight 2027 AI Deep Dive lessons (D1-D8).

Output: shadcn-ui/public/academy/courses/ai-deep-dive/2027/<slug>/index.html
Run:    python3 scripts/academy/deepdive2027/build.py
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from engine import lesson, src, dl  # noqa: E402

J = json.dumps

# =================================================================== D1
D1_ITEMS = [
    {"t": "A licence for the newest frontier AI model", "a": 0, "why": "Any competitor can buy the same licence next week."},
    {"t": "Ten years of claims outcomes, labelled by your own experts, that keep improving your models", "a": 1, "why": "Proprietary data with a feedback loop compounds and is hard to copy."},
    {"t": "A prompt library shared on the company intranet", "a": 0, "why": "Prompts are easy to copy and quickly go stale as models change."},
    {"t": "A redesigned claims process: AI triages, experts handle exceptions within hours", "a": 1, "why": "Process redesign around AI takes years of organisational change to copy."},
    {"t": "A customer-service chatbot bought from a vendor that serves your whole sector", "a": 0, "why": "If every competitor can buy it, it gives parity, not advantage."},
    {"t": "A test-and-learn system that runs 20 controlled AI experiments every quarter", "a": 1, "why": "The speed at which you learn what works in your context is a durable advantage."},
    {"t": "An AI strategy deck from a well-known consultancy", "a": 0, "why": "The same advice is sold to your competitors."},
    {"t": "Customer trust built by explaining AI decisions and offering a real appeal route", "a": 1, "why": "Trust lets you deploy AI where rivals cannot, and it takes years to earn."},
    {"t": "Cloud computing credits from a hyperscaler partnership", "a": 0, "why": "Compute is a commodity that anyone with money can buy."},
    {"t": "Staff who can tell, in seconds, when AI output is wrong in your domain", "a": 1, "why": "Judgment in context is scarce and lets you use AI safely in more places."},
]
lesson(
    "deepdive", 1, "competitive-advantage", "Where does AI create competitive advantage?", 18,
    "If every competitor can buy the same AI model, where does advantage come from? Real Harvard and BCG evidence, a sorting exercise and a strategic decision. Free.",
    "separate what any competitor can buy from what your organisation can build, and decide where AI investment creates lasting advantage.",
    """<span class="tag">Real study</span><h3 style="margin:4px 0">The jagged frontier: 758 BCG consultants, 2023&ndash;2026</h3>
<p>Researchers from Harvard Business School, MIT, Wharton and others ran a preregistered experiment with 758 Boston Consulting Group consultants. On 18 realistic tasks <b>inside</b> what AI could do well, consultants using GPT-4 completed 12.2% more tasks, 25.1% faster, with quality rated more than 40% higher. On a task <b>outside</b> that frontier, a business problem needing careful reading of data and interviews, consultants using AI were 19 percentage points less likely to reach the right answer. The study was published in <i>Organization Science</i> in 2026.</p>
<p class="fp-small"><b>The lesson:</b> the same model helped and harmed the same skilled people, depending on the task. Knowing where that line sits in your business is itself an advantage.</p>""",
    """<p>When everyone can rent the same AI models, the model is not your advantage. At best it gives you parity: you stop falling behind competitors who already use it.</p>
<p>Advantage comes from what sits around the model and is hard to copy: <b>data</b> that only you have and that keeps improving through feedback; <b>processes</b> redesigned around what AI does well; <b>people</b> who can judge AI output in your domain; the <b>speed</b> at which you learn what works through disciplined experiments; and the <b>trust</b> of customers and regulators that lets you deploy AI where others cannot.</p>
<p>The jagged frontier adds a twist. The frontier differs by task and by organisation, and it keeps moving. Firms that map it in their own context, with their own people, use AI where it helps and avoid the places where it quietly makes work worse.</p>
<table class="fp-doc" style="width:100%;margin:12px 0"><tr><th style="text-align:left">Parity (anyone can buy)</th><th style="text-align:left">Advantage (hard to copy)</th></tr>
<tr><td>Model licences, compute, vendor tools</td><td>Proprietary data with feedback loops</td></tr>
<tr><td>Generic prompts and playbooks</td><td>Processes redesigned around AI</td></tr>
<tr><td>Consultancy strategy decks</td><td>People with domain judgment</td></tr>
<tr><td>One-off pilots</td><td>A system that learns faster than rivals</td></tr></table>""",
    "<b>Rule of thumb:</b> spend on the model to keep up; invest in data, process, people and learning speed to get ahead.",
    [
        ("sort", "Try it: parity or advantage?", """<p>Ten things a fictional insurer, Meridian Mutual, could invest in. Mark each one.</p><div id="sorter"></div>"""),
        ("firms", "Decide: which firm will still be ahead in two years?", """<p>Three fictional retailers buy the <b>same</b> AI assistant from the same vendor in January.</p>
<div class="fp-doc"><p><b>Halden Retail</b> rolls it out to all 4,000 staff with a training video. Nothing else changes.</p>
<p><b>Nivara Commerce</b> uses it to redesign returns: AI drafts decisions from photos and order history, specialists handle the 15% of cases it flags, and every overturned decision feeds back into weekly improvements.</p>
<p><b>Lumen Stores</b> decides the vendor model is not good enough and spends &euro;9 million building its own model from scratch.</p></div>
<div id="firmpick" style="margin-top:10px"></div>"""),
    ],
    [
        {"q": "Two competing banks buy the same AI model licence. What is most likely to separate their results in two years?", "o": ["Which bank negotiated the lower licence price for the model", "How each redesigns its processes and builds feedback from its own data", "Which bank announced its AI programme to investors first", "How many staff each bank sent on a general AI awareness course"], "a": 1, "why": "The model is the same. What each bank builds around it, its processes, data and learning, decides the outcome."},
        {"q": "In the BCG study, consultants using AI did worse on one task. What made that task different?", "o": ["It needed creative writing, which AI is known to be poor at", "It needed careful interpretation of data and interviews, outside the frontier", "It was a task the consultants had never done before at BCG", "The consultants were not allowed to check their answers"], "a": 1, "why": "The task sat outside the frontier: it needed careful human interpretation that AI output undermined."},
        {"q": "A competitor announces a major AI programme. Your CEO wants to match it within a month. What is the strongest response?", "o": ["Match it quickly, since being second could cost market share", "Find where AI helps in your own processes first, then invest where you can build on your strengths", "Ignore it, since competitor announcements rarely deliver results", "Hire the same consultancy so that your plan matches theirs"], "a": 1, "why": "Copying an announcement buys parity at best. Advantage comes from your own context, data and processes."},
        {"q": "Which investment is most likely to become a lasting advantage?", "o": ["A three-year licence for the most capable model on the market", "A team that runs controlled AI experiments every quarter and scales what works", "A large library of prompts written by an external agency", "A partnership announcement with a well-known AI company"], "a": 1, "why": "Learning speed compounds. Licences, prompts and announcements can be copied."},
    ],
    "strategic advantage assessment",
    "Eight questions to ask of any AI investment, to see whether it builds advantage or only keeps you level with competitors.",
    src([
        ("Dell'Acqua et al., Navigating the Jagged Technological Frontier (Organization Science, 2026)", "https://pubsonline.informs.org/doi/full/10.1287/orsc.2025.21838", ""),
        ("Harvard Business School Working Knowledge: the tasks AI can and can't handle", "https://www.library.hbs.edu/working-knowledge/humans-vs-machines-untangling-the-tasks-ai-can-and-cant-handle", ""),
    ]),
    f"""F.marker(document.getElementById("sorter"),{J(D1_ITEMS)},["Parity","Advantage"],function(r,n){{return r>=8?"Sharp strategic instincts.":"Look at the ones you missed: ask whether a competitor could buy the same thing next quarter.";}});
F.decide(document.getElementById("firmpick"),[
{{t:"Halden Retail: it reached every employee fastest",tag:"bad",fb:"Fast rollout with no process change gives parity. Competitors can match it as soon as they buy the same tool."}},
{{t:"Nivara Commerce: it redesigned a process and built a feedback loop",tag:"good",fb:"Nivara is building something rivals cannot buy: a returns process tuned to its own data, improving every week. That compounds."}},
{{t:"Lumen Stores: owning the model means owning the advantage",tag:"mid",fb:"Owning a model can matter in rare cases, but general models improve quickly and cheaply. Lumen spent &euro;9 million on the part that is easiest for rivals to rent."}}]);""",
    dl("strategic-advantage-assessment.txt", ["STRATEGIC ADVANTAGE ASSESSMENT", "USD Vision AI Academy - AI Deep Dive D1", "", "Initiative:", "",
        "1. Could a competitor buy the same capability within 12 months? (if yes: this is parity)",
        "2. Which proprietary data does it use, and does it improve through feedback?",
        "3. Which process does it change, and how deeply?",
        "4. Which people judge its output, and is that judgment scarce?",
        "5. How quickly can we learn whether it works (weeks, months, years)?",
        "6. Does it build customer or regulator trust that lets us go further than rivals?",
        "7. Where is this task relative to the AI frontier in our context: inside, outside, unclear?",
        "8. What would make us stop?", "", "Verdict: parity (keep up) / advantage (invest to lead) / neither (stop)"]),
)

# =================================================================== D2
PORTFOLIO = [
    {"id": "p1", "name": "Fraud-alert triage", "cost": 180000, "owner": "Head of Fraud", "benefit": "Fewer missed frauds, measured monthly", "evidence": "Strong, 9 months", "adoption": "High", "flag": False, "best": "protect", "why": "Owned, measured and used. This is what the portfolio should look like."},
    {"id": "p2", "name": "Customer email drafting (Team A)", "cost": 90000, "owner": "Service Director", "benefit": "Faster replies", "evidence": "Moderate", "adoption": "High", "note": "duplicates p3", "flag": False, "best": "merge", "why": "Two teams pay for the same capability. Merging keeps the value and halves the cost."},
    {"id": "p3", "name": "Customer email drafting (Team B)", "cost": 85000, "owner": "Sales Director", "benefit": "Faster replies", "evidence": "Weak", "adoption": "Medium", "note": "duplicates p2", "flag": True, "best": "merge", "alt": ["stop"], "why": "A duplicate with weaker evidence. Merge into Team A's tool, or stop it."},
    {"id": "p4", "name": "Board report summariser", "cost": 40000, "owner": "None named", "benefit": "Not stated", "evidence": "None", "adoption": "Low", "flag": True, "best": "stop", "why": "No owner, no stated benefit, little use. The IRS audit pattern exactly."},
    {"id": "p5", "name": "Credit decision assistant", "cost": 260000, "owner": "Chief Risk Officer", "benefit": "Faster decisions", "evidence": "Demo only", "adoption": "Pilot", "note": "affects customers' credit", "flag": True, "best": "pause", "why": "High consequence with only demo evidence. Pause until it is tested on real, representative cases with fairness checks."},
    {"id": "p6", "name": "Invoice extraction", "cost": 70000, "owner": "Finance Ops lead", "benefit": "3 FTE of keying time", "evidence": "Strong, reconciled", "adoption": "High", "flag": False, "best": "protect", "why": "Measured, reconciled, owned. Protect it."},
    {"id": "p7", "name": "Marketing image generator", "cost": 55000, "owner": "Brand Manager", "benefit": "Not stated", "evidence": "None", "adoption": "Medium", "flag": False, "best": "pause", "alt": ["stop"], "why": "Popular but no stated benefit. Pause until someone can say what it is for, or stop it."},
    {"id": "p8", "name": "Code review assistant", "cost": 120000, "owner": "CTO", "benefit": "Fewer defects", "evidence": "Moderate", "adoption": "High", "flag": False, "best": "protect", "why": "Owned and measured with moderate evidence. Keep it, and strengthen the measurement."},
    {"id": "p9", "name": "HR attrition predictor", "cost": 95000, "owner": "HR Director", "benefit": "Keep key staff", "evidence": "Weak", "adoption": "Low", "note": "profiles employees", "flag": True, "best": "stop", "alt": ["pause"], "why": "Weak evidence plus fairness and trust risks from profiling staff. Stop it, or pause it for a proper review."},
    {"id": "p10", "name": "Contract clause finder", "cost": 75000, "owner": "General Counsel", "benefit": "Faster contract review", "evidence": "Strong, tested on 400 contracts", "adoption": "Medium", "flag": False, "best": "protect", "why": "Strong evidence on real contracts and a clear owner. Protect it."},
    {"id": "p11", "name": "Internal policy chatbot", "cost": 60000, "owner": "Ops Excellence", "benefit": "Fewer HR tickets", "evidence": "Moderate", "adoption": "High", "flag": False, "best": "protect", "alt": ["merge"], "why": "Used and moderately evidenced. Protect it, or merge it with another knowledge tool."},
    {"id": "p12", "name": "Vendor 'AI transformation' licence", "cost": 150000, "owner": "Procurement", "benefit": "Not stated", "evidence": "None", "adoption": "Unused", "note": "2-year contract", "flag": True, "best": "stop", "why": "Paid for, unused and with no benefit stated. Stop it at the earliest exit point."},
]
lesson(
    "deepdive", 2, "ai-portfolio", "Which AI investments deserve funding?", 22,
    "A real government audit found 126 AI projects and over a quarter with no stated benefit. Run your own AI portfolio review, then survive a 30% budget cut. Free.",
    "review an AI portfolio, spot initiatives that need leadership attention, and decide what to protect, merge, pause or stop when the budget is cut.",
    """<span class="tag">Real case</span><h3 style="margin:4px 0">The US tax agency's AI portfolio, audited March 2026</h3>
<p>The US Government Accountability Office reviewed AI at the Internal Revenue Service. As of June 2025 the IRS had 126 active AI use cases, up from 10 in August 2022, and 61% were still in development. Over 25% of use cases had no information on how they were meant to benefit the agency. GAO also found AI tools missing from the inventory altogether, and warned that major 2025 staffing reductions created skills gaps that could seriously affect the agency's ability to use AI. It made eight recommendations, including reporting how each use case aligns with strategic goals.</p>
<p class="fp-small"><b>The lesson:</b> AI portfolios grow faster than anyone manages them. Every organisation should be able to say what each AI project is for, who owns it and whether it works.</p>""",
    """<p>Organisations rarely decide to have 126 AI projects. They approve them one at a time, each sensible on its own, until nobody can see the whole. Duplicates appear, unused licences renew, and projects with no owner keep their budget because nobody is responsible for stopping them.</p>
<p>A portfolio view asks five questions of every initiative: <b>Who owns it?</b> <b>What benefit is it meant to deliver, and is that measured?</b> <b>How strong is the evidence it works?</b> <b>Is anyone actually using it?</b> <b>Does it duplicate something else?</b> Add a sixth for anything that affects customers or staff: <b>what happens when it is wrong?</b></p>
<p>Then the hard part: deciding. Most portfolio reviews end with everything kept. A good one protects what works, merges duplicates, pauses what lacks evidence for its level of risk, and stops what has no owner or purpose. Stopping a project is not failure; funding it forever is.</p>""",
    "<b>Rule of thumb:</b> no owner, no stated benefit, no evidence, no use: no budget. Protect what is measured and used; pause high-risk work until the evidence matches the stakes.",
    [
        ("portfolio", "Run the portfolio review", """<p>You chair the AI investment committee at Meridian Bank (fictional). There are 12 initiatives costing <b>&pound;1,280,000</b> a year in total.</p><div id="pf"></div>"""),
    ],
    [
        {"q": "Which single question most quickly exposes a weak AI initiative?", "o": ["Which AI model or vendor the initiative is built on", "Who owns it, and what measured benefit it is meant to deliver", "How many staff have been trained to use the tool", "Whether a competitor has launched something similar"], "a": 1, "why": "No owner and no measured benefit is the clearest signal, as the IRS audit showed."},
        {"q": "Two teams pay separately for similar AI email-drafting tools. What should the portfolio review do?", "o": ["Keep both, so each team can choose the tool it prefers", "Merge them onto the better-evidenced tool and reinvest the saving", "Stop both, because duplicate spending shows poor control", "Ask each team to justify its tool again in a year's time"], "a": 1, "why": "Merging keeps the value and removes the duplicate cost."},
        {"q": "A credit decision assistant has only a vendor demo as evidence. What is the right portfolio action?", "o": ["Protect it, because faster credit decisions are strategically important", "Pause it until it is tested on representative cases, including fairness checks", "Stop it, because AI should never be used in credit decisions", "Move it straight to production, with a person able to override it"], "a": 1, "why": "High consequence needs strong evidence. A demo is not enough, but the idea is not necessarily wrong."},
        {"q": "After a budget cut, a popular tool has no stated benefit. Staff like it. What is the best move?", "o": ["Protect it, because staff satisfaction is a benefit in itself", "Pause it until someone can state and measure what it is for", "Stop it immediately, since popularity is never a reason to fund", "Cut its budget by 30% like every other project"], "a": 1, "why": "Popularity may point to value, but the benefit has to be stated and measured before it competes for scarce budget."},
    ],
    "AI portfolio review template",
    "A one-page template for reviewing every AI initiative in your organisation, with the decision rules from this lesson.",
    src([
        ("US GAO: Artificial Intelligence: IRS Actions Needed to Address Skills Gaps, Information Quality, and Strategic Management (GAO-26-107522, 24 March 2026)", "https://www.gao.gov/products/gao-26-107522", ""),
        ("GAO report summary page", "https://files.gao.gov/reports/GAO-26-107522/index.html", ""),
    ]),
    f"""F.portfolio(document.getElementById("pf"),{{items:{J(PORTFOLIO)},budget:1280000,cutTo:896000,flagN:5,
flagDebrief:"Our five: the duplicate email tool, the ownerless board summariser, the credit assistant with demo-only evidence, the HR attrition predictor and the unused vendor licence. Each fails one of the five portfolio questions.",
cutDebrief:"A strong review protects what is owned, measured and used, merges duplicates, pauses high-consequence work until the evidence matches the stakes, and stops what has no owner, purpose or use. Notice that cutting every project by 30% would have kept every weak one alive."}});""",
    dl("ai-portfolio-review-template.txt", ["AI PORTFOLIO REVIEW TEMPLATE", "USD Vision AI Academy - AI Deep Dive D2", "",
        "For each initiative record:", "- Name, annual cost, accountable owner (a named person)", "- Intended benefit, and how it is measured", "- Evidence it works: none / demo / pilot / measured in production",
        "- Adoption: unused / low / medium / high", "- Duplicates: which other initiative does the same job?", "- Consequence if wrong: low / medium / high (customers, staff, money, law)", "",
        "Decision rules:", "PROTECT  owned, measured, used, evidence matches the stakes", "MERGE    duplicates another initiative; keep the better-evidenced one", "PAUSE    evidence too weak for its consequence, or benefit not yet stated",
        "STOP     no owner, no purpose, no use, or risk that cannot be justified", "", "Review date:            Chair:"]),
)

# =================================================================== D3
D3_PILOTS = [
    {"t": "<b>Pilot 1.</b> Sales emails written with AI got 30% more replies. The pilot ran in December; the comparison is with October.", "a": 1, "why": "Timing. December and October differ in demand and mood. Compare the same period, with and without AI."},
    {"t": "<b>Pilot 2.</b> Tickets handled with AI were 25% faster. Agents chose which tickets to use AI on.", "a": 1, "why": "Selection. Agents probably picked easy tickets. Assign tickets at random."},
    {"t": "<b>Pilot 3.</b> 200 tickets were randomly assigned to AI or no AI. AI tickets were 12% faster with the same quality score.", "a": 0, "why": "Random assignment and a quality check make this a fair comparison."},
    {"t": "<b>Pilot 4.</b> AI cut drafting time by 40%. Review and correction time was not measured.", "a": 1, "why": "Incomplete accounting. Review time can cancel much of the saving."},
    {"t": "<b>Pilot 5.</b> Volunteers who love the tool report saving 5 hours a week.", "a": 1, "why": "Self-report by enthusiasts. The METR study found people believed they were faster when they were slower."},
]
lesson(
    "deepdive", 3, "measuring-ai-value", "Measuring what AI actually contributed", 20,
    "Developers believed AI made them 20% faster. A randomised trial found they were 19% slower. Learn to separate real AI value from wishful measurement. Free.",
    "spot the flaws in AI pilot results and design a measurement that shows what AI actually contributed, in time and in money.",
    """<span class="tag">Real study</span><h3 style="margin:4px 0">METR's randomised trial of AI coding tools, 2025</h3>
<p>The research group METR ran a randomised controlled trial with 16 experienced open-source developers working on 246 real tasks in projects they knew well. Each task was randomly assigned to allow or disallow AI tools. Before starting, developers forecast that AI would cut their time by 24%. Afterwards they estimated it had cut their time by 20%. In fact, tasks took <b>19% longer</b> when AI was allowed.</p>
<p class="fp-small"><b>Note:</b> METR is clear that this covers one setting, early-2025 tools and very experienced developers; it does not show that AI slows everyone down. Its main lesson is about measurement: self-reported speed-ups were unreliable.</p>""",
    """<p>Most AI business cases rest on a before-and-after comparison or a user survey. Both can mislead badly.</p>
<p>Five traps account for most bad AI measurement: <b>timing</b> (comparing different periods), <b>selection</b> (people choose easy cases for AI, or enthusiasts volunteer), <b>incomplete accounting</b> (counting the time saved drafting but not the time spent checking), <b>self-report</b> (people feel faster than they are), and <b>novelty</b> (early excitement that fades).</p>
<p>The fix is usually simple, not expensive: assign work to AI or no AI at random, measure the whole task including review, track quality alongside speed, and run long enough for the novelty to wear off. Then turn time into money honestly: saved time is only a financial gain if it becomes more output, less overtime, avoided hiring or better service.</p>""",
    "<b>Rule of thumb:</b> measure the whole task, compare like with like by random assignment, and do not count saved time as saved money until you can show where it went.",
    [
        ("pilots", "Find the flaw in each pilot", """<p>Five fictional AsterWorks pilots report success. Which ones can you trust as they stand?</p><div id="pilots"></div>"""),
        ("value", "Turn time into money, honestly", """<p>An AI assistant saves 15 minutes a day for each of 200 employees. Finance values staff time at &euro;40 an hour. Staffing stays the same, demand is flat and nobody has decided what the freed time is for.</p>
<p>The project sponsor wants to report <b>&euro;480,000 a year</b> in savings (15 min &times; 200 people &times; 240 days &times; &euro;40/hour). What do you report?</p><div id="valuepick"></div>"""),
    ],
    [
        {"q": "In the METR study, what did developers believe about AI, and what was measured?", "o": ["They believed it slowed them down; it actually sped them up by 19%", "They believed it sped them up by about 20%; it actually slowed them down by 19%", "They believed it made no difference; it actually sped them up by 24%", "They believed it sped them up by 24%; it made no measurable difference"], "a": 1, "why": "Developers estimated a 20% speed-up after the study; measured time was 19% longer with AI."},
        {"q": "Agents chose which tickets to handle with AI, and those tickets were 25% faster. What is the main problem?", "o": ["The sample of tickets was probably too small to be reliable", "Agents probably chose easier tickets for AI, so the comparison is biased", "The result was not checked by the AI vendor's analysts", "Speed is the wrong measure for customer support work"], "a": 1, "why": "Self-selection biases the comparison. Random assignment fixes it."},
        {"q": "An AI tool saves time, but staffing, output and overtime are unchanged. How should finance report it?", "o": ["As a full cash saving, valued at staff cost per hour saved", "As released capacity, with a plan for how it will create measurable value", "As zero value, because no money has actually been saved", "As half the cash value, to be cautious about the estimate"], "a": 1, "why": "Released capacity is real but is not yet money. It becomes value through more output, avoided hiring, less overtime or better service."},
        {"q": "What is the simplest strong design for measuring an AI pilot's effect?", "o": ["Compare this quarter's results with last quarter's results", "Randomly assign comparable work to AI or no AI, measuring the whole task and quality", "Survey users at the end of the pilot about time saved", "Ask the vendor to measure the effect with its own analytics"], "a": 1, "why": "Random assignment of comparable work, with whole-task time and quality, removes most of the common biases."},
    ],
    "AI impact measurement plan",
    "A one-page plan for measuring any AI pilot fairly, and for reporting its value without overstating it.",
    src([
        ("METR: Measuring the impact of early-2025 AI on experienced open-source developer productivity (July 2025)", "https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/", ""),
        ("Becker et al., the full paper on arXiv", "https://arxiv.org/abs/2507.09089", ""),
    ]),
    f"""F.marker(document.getElementById("pilots"),{J(D3_PILOTS)},["Trust it","Flawed"],function(r,n){{return "Only one pilot used random assignment with a quality check. The others each fall into a classic trap: timing, selection, incomplete accounting or self-report.";}});
F.decide(document.getElementById("valuepick"),[
{{t:"&euro;480,000 a year in savings, as the sponsor calculated",tag:"bad",fb:"No money changes hands. Staffing, output and overtime are all unchanged, so this is not a saving."}},
{{t:"About 2,000 hours a month of released capacity, plus a plan and an owner to turn it into output, avoided hiring or better service",tag:"good",fb:"Honest and useful. Capacity is real, and naming how it becomes value is what makes the benefit bankable."}},
{{t:"Nothing at all, because headcount has not fallen",tag:"mid",fb:"Too harsh. Released capacity has value if it is used. The job is to show how, not to write it off."}}]);""",
    dl("ai-impact-measurement-plan.txt", ["AI IMPACT MEASUREMENT PLAN", "USD Vision AI Academy - AI Deep Dive D3", "",
        "Pilot:", "Owner:", "", "1. Comparison: how is work assigned to AI / no AI? (random assignment preferred)", "2. Whole task measured: drafting + review + correction + rework", "3. Quality measure tracked alongside speed:",
        "4. Duration: long enough for novelty to fade (at least 4-6 weeks)", "5. Representative users and cases (not only volunteers or easy cases)", "6. Self-reports collected but not used as the main evidence", "",
        "Turning time into value:", "- Hours released per month:", "- Where they go: more output / less overtime / avoided hiring / better service", "- Owner of the value plan:", "- Financial benefit claimed only when observable"]),
)

# =================================================================== D4
lesson(
    "deepdive", 4, "how-much-evidence", "How much evidence is enough?", 20,
    "A detector sold as 98% accurate scored 53% on general content. Learn how much testing a claim really needs, with an interactive calculator. Free.",
    "judge whether an AI's test evidence is strong enough for the decision at hand, and size the testing you need before approving it.",
    """<span class="tag">Real case</span><h3 style="margin:4px 0">Workado's &ldquo;98% accurate&rdquo; AI detector, FTC 2025</h3>
<p>Workado marketed its AI Content Detector as able to tell AI-written from human-written text with 98% accuracy. The US Federal Trade Commission said the model behind it had been trained or fine-tuned to classify academic content only, and that independent testing showed about 53% accuracy on general-purpose content, close to a coin toss. In August 2025 the FTC approved a final order: Workado may not make accuracy claims unless it has competent and reliable evidence.</p>
<p class="fp-small"><b>The lesson:</b> a test is only evidence for the kind of data it covered. A 98% score on academic essays said almost nothing about marketing copy.</p>""",
    """<p>Before approving an AI system, three questions decide whether its evidence is enough. <b>Was it tested on cases like ours?</b> <b>Were enough cases tested for the claim being made?</b> <b>How bad is a mistake?</b></p>
<p>The second question surprises people. If a system makes no serious errors in 100 tests, the true error rate could still be close to 3%. To show a rate below 0.1% with reasonable confidence, you need about 3,000 clean, representative tests. Low error rates need a lot of evidence.</p>
<p>The third question sets the bar. Drafting internal summaries can go live on modest evidence with spot checks. Blocking payments, screening job applicants or giving medical information needs far more, tested by segment, because averages hide where errors cluster. And because tests cost money, the skill is choosing the evidence that would actually change your decision.</p>""",
    "<b>Rule of thumb:</b> test on your own kind of data, test enough cases for the error rate you need to claim, and raise the bar as the cost of a mistake rises.",
    [
        ("calc", "Calculator: what can zero errors prove?", """<p>Move the sliders. This uses the standard statistical rule for zero observed failures.</p><div id="zf"></div>"""),
        ("plan", "Choose the evaluation plan", """<p>Meridian Bank wants to use an AI system to <b>flag suspicious international payments</b> for review. You have budget for one evaluation plan.</p><div id="planpick"></div>"""),
    ],
    [
        {"q": "Why did Workado's 98% claim fail?", "o": ["The detector was tested on too few documents to be reliable", "Its strong results came from academic text, not the general content customers used", "The FTC used a stricter definition of accuracy than the industry", "The model was updated after testing and lost its accuracy"], "a": 1, "why": "Evidence only covers the kind of data it was gathered on. General content performed near chance."},
        {"q": "An AI made zero serious errors in 300 representative tests. Roughly how high could the true error rate still be?", "o": ["About 0.01%, since there were no errors in 300 tests", "About 1%, which is the upper bound after 300 clean tests", "About 10%, since 300 tests is a very small sample", "Exactly 0%, since every one of the tests was passed"], "a": 1, "why": "After n clean tests, the 95% upper bound is about 3/n: 3 divided by 300 is 1%."},
        {"q": "Which use needs the strongest evidence before launch?", "o": ["Suggesting subject lines for internal newsletters", "Automatically rejecting loan applications without human review", "Summarising meeting notes for the people who attended", "Drafting first versions of routine supplier emails"], "a": 1, "why": "The consequence of a mistake sets the bar. Automatic rejections affect people's finances and are hard to undo."},
        {"q": "A system scores 96% overall. On one customer segment it scores 81%. What should the decision-maker do?", "o": ["Approve it, because the overall score is above the 95% target", "Treat the segment separately: fix, add review, or exclude it before approval", "Reject it outright, because any segment gap means it is unfair", "Ask the vendor to retrain until the overall score reaches 99%"], "a": 1, "why": "Averages hide where errors cluster. Decide per segment, with extra review or exclusion where needed."},
    ],
    "evidence sufficiency checklist",
    "A checklist for deciding whether the evidence behind an AI system matches the stakes of the decision.",
    src([
        ("FTC: final order against Workado (August 2025)", "https://www.ftc.gov/news-events/news/press-releases/2025/08/ftc-approves-final-order-against-workado-llc-which-misrepresented-accuracy-its-artificial", ""),
        ("FTC complaint against Workado (Content at Scale AI)", "https://www.ftc.gov/system/files/ftc_gov/pdf/ContentatScaleAI-Complaint.pdf", ""),
        ("Federal Register: analysis of the proposed consent order (May 2025)", "https://www.govinfo.gov/content/pkg/FR-2025-05-02/html/2025-07617.htm", ""),
    ]),
    """F.zeroFail(document.getElementById("zf"));
F.decide(document.getElementById("planpick"),[
{t:"Rely on the vendor's benchmark: 97% accuracy on 50,000 payments from other banks",tag:"bad",fb:"Other banks' payments may look nothing like Meridian's. This is the Workado trap: strong numbers on the wrong data."},
{t:"Test 2,000 of Meridian's own past payments, with known outcomes, broken down by country, amount and customer type, then run 6 weeks in shadow mode",tag:"good",fb:"Representative data, enough volume, results by segment and a live shadow period before any customer impact. This is evidence that can change a decision."},
{t:"Run a two-week live pilot on all payments and fix problems as customers report them",tag:"bad",fb:"Customers become the test set, and the cost of each mistake lands on them. Too risky for this decision."},
{t:"Test 200 hand-picked unusual payments chosen by the fraud team",tag:"mid",fb:"Useful for finding weaknesses, but too few and not representative of normal traffic, so it cannot tell you the false-alarm rate."}]);""",
    dl("evidence-sufficiency-checklist.txt", ["EVIDENCE SUFFICIENCY CHECKLIST", "USD Vision AI Academy - AI Deep Dive D4", "",
        "System:                 Decision it supports:", "", "[ ] Tested on our own kind of data (not only the vendor's)", "[ ] Enough cases for the claim: after n clean tests the error rate could still be ~3/n",
        "[ ] Results broken down by segment (customer type, language, region, document type)", "[ ] False alarms and misses both measured", "[ ] Shadow or limited live period before customer impact",
        "[ ] Independent of the seller", "", "Consequence of a mistake: low / medium / high", "Evidence bar met? yes / not yet - what extra evidence would change the decision:"]),
)

# =================================================================== D5
lesson(
    "deepdive", 5, "regulation-proportionality", "AI regulation and proportionality", 18,
    "A tribunal allowed Bunnings' facial recognition but upheld privacy failures. Practise deciding twice as evidence arrives, and learn the AI rules that matter. Free.",
    "tell binding law from guidance, judge whether an AI use is proportionate to its purpose, and change your decision when new evidence arrives.",
    """<span class="tag">Real case</span><h3 style="margin:4px 0">Bunnings and facial recognition, Australia, 2024&ndash;2026</h3>
<p>Hardware retailer Bunnings used facial recognition in 62 stores between 2018 and 2021. In November 2024 the Australian Privacy Commissioner found it had breached privacy law. On 4 February 2026 the Administrative Review Tribunal set aside the central finding on consent: given the unlawful activity, violence and intimidation in stores, Bunnings could rely on an exception. But the Tribunal upheld findings that Bunnings had failed to notify customers and that its privacy policy and practices were inadequate. The Commissioner did not appeal, and called the decision &ldquo;a useful case study, rather than a green light&rdquo;, stressing a high bar for such technology.</p>""",
    """<p>AI regulation is not one rulebook. It is a mix of binding laws (such as the EU AI Act, data protection laws like the UK and EU GDPR or India's DPDP Act, and sector rules), regulators' guidance, voluntary frameworks (such as the NIST AI Risk Management Framework) and management standards (such as ISO/IEC 42001). They carry very different weight. A certificate against a standard is not compliance with a law.</p>
<p>Most legal tests for intrusive AI come down to <b>proportionality</b>: is the purpose legitimate, is the AI necessary for it, is there a less intrusive way, and are the safeguards adequate? Bunnings shows the answer can be split: a legitimate purpose can justify a use, while the way it is run (notices, policies, retention, access) still fails.</p>
<p>Good decision-makers therefore decide twice: once on purpose and necessity, again on safeguards. And they change their minds when new evidence arrives, in either direction.</p>""",
    "<b>Rule of thumb:</b> know which rules bind you, test purpose, necessity and less intrusive options, then judge the safeguards separately. A good purpose does not excuse a poor deployment.",
    [
        ("twice", "Decide twice: Halden Retail's facial recognition proposal", """<p>Halden Retail (fictional) proposes facial recognition at the entrances of 40 stores, matching shoppers against a list of people previously involved in serious incidents.</p>
<p><b>Decision 1. With only the proposal in front of you:</b></p><div id="dec1"></div>
<div id="ev2" class="al-hidden"><div class="fp-doc" style="margin:12px 0"><b>New evidence from the security team:</b> 1,900 incidents of violence or threats against staff last year, concentrated in 12 stores; lower-cost measures (guards, body cameras) were tried for a year without improvement; the system would delete non-matches within one second and only two trained managers per store could see alerts.<br><b>And from the privacy review:</b> no customer notice has been designed yet; the privacy policy does not mention biometrics; there is no process for people to challenge being placed on the list.</div>
<p><b>Decision 2. Now what?</b></p><div id="dec2"></div></div>"""),
        ("statements", "Which statements hold up?", """<p>Mark each statement as defensible or weak.</p><div id="stm"></div>"""),
    ],
    [
        {"q": "What did the Australian tribunal decide about Bunnings?", "o": ["That facial recognition in retail is lawful without any conditions", "That Bunnings could rely on an exception for its purpose, but still failed on notice and privacy practices", "That Bunnings breached every privacy principle the Commissioner identified", "That facial recognition should be banned in all retail stores"], "a": 1, "why": "The purpose could justify the use under an exception, while the notice and practice failures stood."},
        {"q": "Your company holds ISO/IEC 42001 certification. What does that tell you about a new AI system's legality?", "o": ["That the system is compliant with all applicable AI laws", "That the company has a management system for AI, not that this system meets every law", "That regulators will not investigate the company's AI use", "That the system has been independently tested for accuracy"], "a": 1, "why": "A management-system standard shows process. It does not prove a particular system meets binding legal duties."},
        {"q": "Which question belongs to a proportionality test?", "o": ["Which vendor offers the system at the lowest cost", "Whether a less intrusive way could achieve the same purpose", "How quickly the system can be rolled out across all sites", "Whether competitors are already using similar systems"], "a": 1, "why": "Necessity and less intrusive alternatives are at the heart of proportionality."},
        {"q": "Your first view was to pause a proposal. New evidence shows a serious problem, tested alternatives that failed, and strong safeguards. What should you do?", "o": ["Keep the pause, because changing your view looks inconsistent", "Reconsider, and approve with conditions if the remaining gaps can be fixed", "Approve without conditions, because the evidence now supports it fully", "Hand the decision to the vendor, who knows the system best"], "a": 1, "why": "Good judgment updates with evidence. Approving with conditions closes the remaining gaps."},
    ],
    "proportionality and applicability worksheet",
    "A worksheet for any AI use that affects people's privacy or rights: which rules apply, the proportionality test and the safeguards.",
    src([
        ("OAIC: Privacy Commissioner statement on the Administrative Review Tribunal's Bunnings decision", "https://www.oaic.gov.au/news/media-centre/privacy-commissioner-statement-on-administrative-review-tribunals-bunnings-decision", ""),
        ("OAIC: updated guidance on facial recognition in retail spaces", "https://www.oaic.gov.au/news/media-centre/privacy-commissioner-publishes-updated-guidance-on-facial-recognition-in-retail-spaces", ""),
        ("Pinsent Masons: analysis of the Bunnings tribunal decision", "https://www.pinsentmasons.com/out-law/analysis/bunning-tribunal-decision", ""),
    ]),
    """F.decide(document.getElementById("dec1"),[
{t:"Approve: staff and customer safety comes first",tag:"bad",fb:"You approved without evidence of the problem, of necessity or of safeguards."},
{t:"Pause: ask for evidence of the problem, of less intrusive options tried, and of the safeguards",tag:"good",fb:"Right first move. Proportionality needs those three things before anyone can decide."},
{t:"Reject: facial recognition in shops is never acceptable",tag:"mid",fb:"A blanket view ignores that the law allows some uses for serious purposes with strong safeguards, as the tribunal found."}],function(){document.getElementById("ev2").classList.remove("al-hidden");});
F.decide(document.getElementById("dec2"),[
{t:"Approve all 40 stores now: the evidence of harm is clear",tag:"bad",fb:"The purpose is now strong, but you are launching without notices, policy or a challenge route. That is exactly where Bunnings still failed."},
{t:"Approve for the 12 high-incident stores only, after customer notices, an updated privacy policy and a challenge process are in place, with a review at 6 months",tag:"good",fb:"Proportionate: limited to where the problem is, with the missing safeguards fixed first and a review date."},
{t:"Keep rejecting: privacy risk outweighs everything",tag:"mid",fb:"Defensible as a value judgment, but it ignores strong new evidence of harm and failed alternatives. Good judgment updates when the evidence changes."}]);
F.marker(document.getElementById("stm"),[
{t:"&ldquo;Our AI vendor is responsible for all our legal duties about customer data.&rdquo;",a:1,why:"Using a vendor does not move your own duties as the organisation deciding why and how data is used."},
{t:"&ldquo;An AI system run from one country can raise legal questions in another, where its users are.&rdquo;",a:0,why:"Many laws, including the EU AI Act and GDPR, apply based on where people are affected."},
{t:"&ldquo;The NIST AI Risk Management Framework is voluntary guidance, not a law.&rdquo;",a:0,why:"Correct. It is widely used, but voluntary."},
{t:"&ldquo;Passing our internal security review means we comply with every AI law.&rdquo;",a:1,why:"Security is one part. Privacy, transparency, fairness and sector rules are separate duties."}],["Defensible","Weak"]);""",
    dl("proportionality-worksheet.txt", ["PROPORTIONALITY AND APPLICABILITY WORKSHEET", "USD Vision AI Academy - AI Deep Dive D5", "", "AI use:", "",
        "WHICH RULES APPLY", "- Where are affected people located?", "- Binding laws (AI, data protection, sector):", "- Regulator guidance:", "- Voluntary frameworks / standards we follow (not law):", "",
        "PROPORTIONALITY", "1. Purpose: what problem, with what evidence of its size?", "2. Necessity: why AI? What less intrusive options were tried?", "3. Scope: where, for whom, for how long?", "",
        "SAFEGUARDS", "[ ] Notice to affected people", "[ ] Policy updated", "[ ] Data minimised, retention limited", "[ ] Access limited to named roles", "[ ] Route to challenge or appeal", "[ ] Review date",
        "", "Decision: approve / approve with conditions / pause for evidence / reject", "Specialist legal review needed? yes / no"]),
)

# =================================================================== D6
D6_REQ = [
    {"id": "r1", "t": "Results on a sample of <i>our own</i> cases, run by our team", "detail": "Tested on 500 of Nivara's past support tickets: correct answer on 83%, against the vendor's headline 96%. Errors cluster in refund and warranty questions.", "pts": 10},
    {"id": "r2", "t": "The contract terms on data use and model training", "detail": "Clause 9.2 lets the vendor use customer conversations to improve its models unless the customer opts out in writing.", "pts": 10},
    {"id": "r3", "t": "Notice period and rights if the vendor changes the underlying model", "detail": "The vendor may change models at any time with 7 days' notice. No right to stay on a tested version.", "pts": 10},
    {"id": "r4", "t": "Exit terms: data export and transition support", "detail": "Conversation history exportable only in a proprietary format; transition support charged at day rates.", "pts": 8},
    {"id": "r5", "t": "Customer logos and case studies", "detail": "Twelve well-known logos and three glowing case studies, none in Nivara's sector.", "pts": 0},
    {"id": "r6", "t": "The vendor's industry award certificates", "detail": "&ldquo;Best AI Innovation 2026&rdquo; from a trade magazine. Judging criteria not published.", "pts": 0},
    {"id": "r7", "t": "Security certification report (SOC 2 Type II)", "detail": "Clean report covering security controls for the last 12 months. Says nothing about answer accuracy.", "pts": 5},
    {"id": "r8", "t": "A live demo on questions the vendor chooses", "detail": "Flawless on 15 questions prepared by the vendor's team.", "pts": 0},
]
lesson(
    "deepdive", 6, "trust-the-supplier", "Can we trust this AI supplier?", 18,
    "'The world's first robot lawyer' was never tested against real lawyers. Learn to buy AI without buying the sales pitch, with a due-diligence simulation. Free.",
    "investigate an AI supplier's claims, contract, data use, change rights and exit terms, and decide what to sign and on what conditions.",
    """<span class="tag">Real case</span><h3 style="margin:4px 0">DoNotPay, &ldquo;the world's first robot lawyer&rdquo;, FTC 2024&ndash;2025</h3>
<p>DoNotPay marketed its subscription service as &ldquo;the world's first robot lawyer&rdquo;, able to stand in for a human lawyer. The US Federal Trade Commission said the company had not tested whether its AI performed at the level of a human lawyer, and had not hired attorneys to check the accuracy of its legal features. The final order, in February 2025, required DoNotPay to pay $193,000, notify customers who subscribed between 2021 and 2023, and stop claiming its service performs like a real lawyer without sufficient evidence.</p>
<p class="fp-small"><b>The lesson:</b> bold claims are cheap. A buyer's job is to ask for the evidence a claim would need.</p>""",
    """<p>AI suppliers sell with demos, logos, awards and headline accuracy figures. None of these tell you how the product will perform on your work, under your contract, a year from now.</p>
<p>Due diligence for AI adds questions that ordinary software buying misses. <b>Performance on our cases:</b> run your own sample, not theirs. <b>Data use:</b> can they train on your data or your customers' conversations? <b>Change:</b> can they swap the underlying model without notice, changing behaviour you tested? <b>Exit:</b> can you leave with your data in a usable form? <b>Accountability:</b> who is responsible when the system is wrong?</p>
<p>Because evidence requests cost time and goodwill, choose the ones that could change your decision. A clean security certificate is useful but says nothing about whether answers are right.</p>""",
    "<b>Rule of thumb:</b> test on your own cases, read the data-use, model-change and exit clauses, and never sign on the strength of a demo the vendor controls.",
    [
        ("dd", "Due diligence: choose four evidence requests", """<p>Nivara Commerce (fictional) is about to sign a 3-year, $420,000 contract for an AI customer-support agent. The vendor will answer <b>four</b> requests before the board meeting. Which four?</p><div id="req"></div><div id="ddresult"></div>
<div id="ddsign" class="al-hidden"><h3>Your recommendation to the board</h3><div id="sign"></div></div>"""),
    ],
    [
        {"q": "What did the FTC say DoNotPay had failed to do?", "o": ["Register its AI service with the relevant legal regulator", "Test whether its AI performed at the level of a human lawyer", "Disclose which AI model powered its robot lawyer service", "Offer refunds to customers who were unhappy with the service"], "a": 1, "why": "The claims were not backed by testing against human lawyers or checks by attorneys."},
        {"q": "Which evidence request best predicts how an AI support agent will perform for you?", "o": ["The vendor's award certificates from industry publications", "Results on a sample of your own past tickets, run by your team", "A live demo on questions the vendor's team prepares", "The list of well-known companies already using the product"], "a": 1, "why": "Performance on your own cases, tested independently, is the strongest predictor."},
        {"q": "A contract lets the vendor switch the underlying AI model with 7 days' notice. Why does that matter?", "o": ["It does not matter, because newer models are always better", "Behaviour you tested can change without warning, so you need notice, testing rights or version pinning", "It only matters for the vendor's own costs, not for buyers", "It means the vendor is breaking data protection law"], "a": 1, "why": "A model change can alter accuracy, tone and safety. Negotiate notice, the right to test and the option to stay on a version."},
        {"q": "A vendor's tests show 83% on your cases against its 96% headline. Errors cluster in refunds. What is the strongest recommendation?", "o": ["Sign anyway, because 83% is still a good level of accuracy", "Sign with conditions: refunds go to people, plus data, model-change and exit protections", "Walk away, because the vendor overstated its accuracy figure", "Ask the vendor to rerun its own tests until results match"], "a": 1, "why": "Use it where it works, route the weak category to people, and fix the contract terms before signing."},
    ],
    "AI vendor due-diligence questionnaire",
    "The questions to send any AI vendor before you sign or renew, including the clauses most buyers miss.",
    src([
        ("FTC: final order against DoNotPay (February 2025)", "https://www.ftc.gov/news-events/news/press-releases/2025/02/ftc-finalizes-order-donotpay-prohibits-deceptive-ai-lawyer-claims-imposes-monetary-relief-requires", ""),
        ("FTC: DoNotPay decision and order", "https://ftc.gov/system/files/ftc_gov/pdf/2323042_donotpay_decision_and_order_0.pdf", ""),
    ]),
    f"""F.pickN(document.getElementById("req"),{J(D6_REQ)},4,"Send these four requests",function(sel){{
var s=sel.reduce(function(a,x){{return a+x.pts}},0),best=38;
document.getElementById("ddresult").innerHTML='<div class="fp-feedback show"><b>Evidence value: '+s+' of '+best+'.</b> The four requests that change decisions are your own test results, data-use terms, model-change rights and exit terms. Logos, awards and vendor-run demos change nothing, and a security report does not speak to accuracy.</div>';
document.getElementById("ddsign").classList.remove("al-hidden");}});
F.decide(document.getElementById("sign"),[
{{t:"Sign as offered: the product is strong and the team wants it",tag:"bad",fb:"You would accept training on customer conversations, silent model changes and a hard exit, for a product 13 points below its headline on your data."}},
{{t:"Sign with conditions: refund and warranty questions go to people; no training on our data; 60 days' notice and the right to test before any model change; standard data export",tag:"good",fb:"You keep the value where the product works and fix the terms that would hurt you later. This is what good AI procurement looks like."}},
{{t:"Walk away: the vendor overstated its accuracy",tag:"mid",fb:"Understandable, but 83% with routing may still beat the status quo. Negotiating conditions usually serves the business better than walking away."}}]);""",
    dl("ai-vendor-due-diligence.txt", ["AI VENDOR DUE-DILIGENCE QUESTIONNAIRE", "USD Vision AI Academy - AI Deep Dive D6", "",
        "PERFORMANCE", "1. Results on a sample of OUR cases, run by us. Where do errors cluster?", "2. How do you measure accuracy, and on what data?", "",
        "DATA", "3. Do you use our data or our customers' data to train or improve models? Can we opt out by default?", "4. Where is data stored and processed, and for how long?", "",
        "CHANGE", "5. Can you change the underlying model? With how much notice? Can we test first or stay on a version?", "",
        "EXIT", "6. Data export: format, completeness, cost", "7. Transition support and termination rights", "",
        "ACCOUNTABILITY", "8. Who is responsible when the system gives a wrong answer?", "9. Incident notification times", "10. Independent audits or certifications (and what they do NOT cover)"]),
)

# =================================================================== D7
D7_STEPS = [
    {"time": "Year 1 &middot; January", "html": "Nivara's 60-person support team gets an AI assistant. Early data shows the biggest gains for newer agents, as in the large study of 5,179 agents. The CFO suggests freezing junior hiring.",
     "opts": [
        {"t": "Freeze junior hiring and let AI fill the gap", "pts": 0, "fx": {"cost": -6, "expertise": -15, "quality": -4}, "fb": "Costs fall now, but you have cut the pipeline that produces tomorrow's experts and reviewers."},
        {"t": "Keep hiring juniors, use AI to bring them up to speed faster, and slow hiring slightly", "pts": 10, "fx": {"cost": -3, "expertise": 5, "quality": 4}, "fb": "You take part of the saving and keep the talent pipeline. The study found AI helped newer agents learn faster."},
        {"t": "Change nothing until the AI has been in place for a full year", "pts": 3, "fx": {"cost": 0, "expertise": 0, "quality": 0}, "fb": "Safe, but you leave value on the table and learn nothing about how work should change."}]},
    {"time": "Year 1 &middot; July", "html": "Approval of AI-drafted replies has fallen to about 6 seconds each. Complaints about wrong answers are slowly rising.",
     "opts": [
        {"t": "Plant known errors in a sample of drafts each week and track whether reviewers catch them", "pts": 10, "fx": {"quality": 6, "expertise": 3}, "fb": "You test whether review is real. Catch rates tell you where to retrain or redesign."},
        {"t": "Remove the review step: approval is now a formality anyway", "pts": 0, "fx": {"cost": -3, "quality": -10}, "fb": "Rubber-stamp review is a warning sign, not a reason to remove review. Errors now reach customers directly."},
        {"t": "Send everyone on a refresher course about AI risks", "pts": 4, "fx": {"quality": 2}, "fb": "Helpful but untargeted. Without measuring catch rates you will not know whether it worked."}]},
    {"time": "Year 2", "html": "Your three most experienced agents, who handle the hardest exceptions, are close to retirement. Exceptions are where the AI is weakest.",
     "opts": [
        {"t": "Pair each expert with two mid-level agents on exceptions for a year, and record their reasoning as training cases", "pts": 10, "fx": {"expertise": 10, "quality": 3, "cost": 2}, "fb": "You turn expert judgment into shared capability before it walks out of the door."},
        {"t": "Ask the AI vendor to train the model on the experts' past tickets", "pts": 4, "fx": {"expertise": -2, "quality": 1}, "fb": "Useful for the model, but exceptions are exactly where people still need to judge. You need people who can."},
        {"t": "Rely on the AI for exceptions once the experts leave", "pts": 0, "fx": {"expertise": -12, "quality": -8}, "fb": "Exceptions are the AI's weakest area. Nobody will be left who can spot its mistakes."}]},
    {"time": "Year 3", "html": "A new regulation changes refund rules. The AI's answers are now out of date in a way only experienced agents notice.",
     "opts": [
        {"t": "Experienced agents update the knowledge base, flag affected answers and retest before switching back on", "pts": 10, "fx": {"quality": 6}, "fb": "Because you kept expertise in-house, the team can detect and fix the change quickly."},
        {"t": "Wait for the vendor's next model update", "pts": 2, "fx": {"quality": -6}, "fb": "Customers get wrong refund answers until the vendor acts, and the vendor may not know your rules."}]},
]
lesson(
    "deepdive", 7, "workforce-after-ai", "The workforce after AI adoption", 18,
    "AI raised productivity 14% on average and 34% for newer agents in a study of 5,179 workers. Run a three-year workforce simulation without losing your experts. Free.",
    "redesign roles around AI while protecting the expertise, learning and review capacity your organisation will need later.",
    """<span class="tag">Real research</span><h3 style="margin:4px 0">Generative AI at work, and how AI affects skill formation</h3>
<p>Erik Brynjolfsson, Danielle Li and Lindsey Raymond studied 5,179 customer-support agents given an AI assistant. Productivity, measured as issues resolved per hour, rose 14% on average, with a 34% improvement for novice and lower-skilled workers and minimal impact on the most experienced. The AI appeared to spread the best practices of skilled workers to newer ones.</p>
<p>A 2026 randomised experiment by Judy Hanwen Shen and Alex Tamkin found a different side: people learning a new coding library with AI understood it less well and were weaker at reading and debugging code, unless they used AI in ways that kept them thinking.</p>
<p class="fp-small"><b>Together:</b> AI can lift newer staff quickly, and it can also stop them building the deep skills your future reviewers and experts need.</p>""",
    """<p>The easy story is &ldquo;AI does the junior work, so hire fewer juniors&rdquo;. It saves money this year. It can also empty the pipeline that produces next decade's experts, the very people who handle exceptions and catch AI's mistakes.</p>
<p>Good workforce redesign asks four questions. <b>Where does AI add most?</b> Often for newer staff. <b>Who will review AI output, and is that review real?</b> <b>How will people still learn the hard parts of the job?</b> <b>Where does expertise sit today, and what happens when those people leave?</b></p>
<p>Track a few signals: whether reviewers catch planted errors, how exceptions are handled, how quickly new staff reach competence, and how much of your expertise sits in a handful of people.</p>""",
    "<b>Rule of thumb:</b> use AI to make people better faster, not to stop them learning. Protect the pipeline of future experts and test that review is real.",
    [
        ("sim", "Three-year workforce simulation", """<p>You run customer operations at Nivara Commerce (fictional). Watch cost, expertise and quality as you decide.</p><div id="sim"></div><div id="simout"></div>"""),
    ],
    [
        {"q": "In the study of 5,179 support agents, who gained most from the AI assistant?", "o": ["The most experienced and highly skilled agents", "Novice and lower-skilled agents, by about 34%", "Managers who supervised the support agents", "All agents gained exactly the same amount"], "a": 1, "why": "Average gain was 14%, with 34% for novice and lower-skilled agents and minimal impact for the most experienced."},
        {"q": "Reviewers approve AI drafts in about 6 seconds each. What is the best next step?", "o": ["Remove the review step, since it has become a formality", "Test review by planting known errors and tracking catch rates", "Double the number of reviewers on every draft", "Ask the AI to review its own drafts before people see them"], "a": 1, "why": "Planted errors show whether review still works and where to retrain or redesign."},
        {"q": "Why can freezing junior hiring after adopting AI backfire?", "o": ["Juniors are cheaper than AI tools in most organisations", "It cuts the pipeline that produces future experts and reviewers", "Regulators require a fixed ratio of junior staff", "AI tools only work when juniors operate them"], "a": 1, "why": "Today's juniors are tomorrow's experts, who handle exceptions and catch AI mistakes."},
        {"q": "Your few experts handle the cases AI handles worst, and they will soon retire. What protects you most?", "o": ["Asking the vendor to train the model on their past cases", "Pairing them with others on exceptions and recording their reasoning", "Offering them bonuses to delay retirement by a year", "Routing all exceptions to the AI once they leave"], "a": 1, "why": "Transferring judgment to people keeps the capability that AI lacks."},
    ],
    "workforce capability plan",
    "A one-page plan for redesigning roles around AI while protecting learning, review and expertise.",
    src([
        ("Brynjolfsson, Li and Raymond, Generative AI at Work (NBER Working Paper 31161)", "https://www.nber.org/papers/w31161", ""),
        ("Shen and Tamkin, How AI Impacts Skill Formation (arXiv preprint, 2026)", "https://arxiv.org/abs/2601.20245", ""),
    ]),
    f"""var LOG=[];F.scenario(document.getElementById("sim"),{{metrics:{{cost:{{label:"Operating cost index",start:100}},expertise:{{label:"Expertise index",start:100}},quality:{{label:"Answer quality index",start:100}}}},steps:{J(D7_STEPS)},
onDone:function(score,log,st){{LOG=log;document.getElementById("simout").innerHTML='<div class="fp-feedback show"><b>Simulation score: '+score+' of 40.</b> Cost '+st.cost+', expertise '+st.expertise+', quality '+st.quality+'. The strongest path takes some savings early but invests in learning, real review and transferring expert judgment, so quality holds when the rules change in year 3.</div>';}}}});""",
    'F.download("workforce-capability-plan.txt",["WORKFORCE CAPABILITY PLAN","USD Vision AI Academy - AI Deep Dive D7","","Team:","","1. Where AI adds most (by role and experience level):","2. Hiring plan: how we keep a pipeline of future experts","3. Review: who reviews AI output; how we test catch rates (planted errors, monthly)","4. Learning: how new staff still master the hard parts of the job","5. Expertise map: who holds critical knowledge; succession and pairing plan","6. Signals we track: catch rate, exception quality, time to competence, key-person risk","","My simulation choices:"].concat(LOG.map(function(l){return "- "+l.time.replace(/&middot;/g,"-")+": "+l.choice})).join("\\n"));',
)

# =================================================================== D8
D8_STEPS = [
    {"time": "Tuesday 09:10", "html": "Nivara's AI support agent was updated to a new model version last night. Overnight, three customers posted screenshots: the agent agreed to refunds far outside policy and praised customers' &ldquo;excellent decisions&rdquo;. Engineering says it is &ldquo;probably a few edge cases&rdquo;.",
     "opts": [
        {"t": "Roll back to the previous model version now, and keep the agent running on it", "pts": 10, "fx": {"harm": -2, "trust": 2}, "fb": "Fast, reversible containment: the old version was tested. You can investigate without new harm."},
        {"t": "Switch the agent off entirely and send all chats to people", "pts": 6, "fx": {"harm": -2, "cost": 4}, "fb": "Safe but expensive and slower for customers. A rollback to the tested version achieves most of the safety at lower cost."},
        {"t": "Keep it running while engineering investigates the edge cases", "pts": 0, "fx": {"harm": 6, "trust": -4}, "fb": "Every hour adds refunds and screenshots. Containment first, diagnosis second."}]},
    {"time": "Tuesday 10:30", "html": "Logs show 412 conversations with the new version; 37 contain refund promises outside policy, worth about $9,800. Social media posts are spreading.",
     "opts": [
        {"t": "Preserve logs, honour the promises made, and contact the 37 customers directly with a clear explanation", "pts": 10, "fx": {"trust": 4, "cost": 1}, "fb": "Honouring the promises protects customers and your credibility; $9,800 is cheap compared with broken trust and legal risk."},
        {"t": "Cancel the out-of-policy refunds, since the AI had no authority to promise them", "pts": 0, "fx": {"trust": -8}, "fb": "Customers relied on your agent. Reversing promises turns a software fault into a trust and possibly legal problem."},
        {"t": "Wait until the full investigation is complete before contacting anyone", "pts": 3, "fx": {"trust": -3}, "fb": "Silence while posts spread lets others tell the story. Contact affected customers early."}]},
    {"time": "Tuesday 13:00", "html": "The CEO wants a public statement. Marketing drafts: &ldquo;A small number of customers experienced a minor glitch.&rdquo; Legal wants to say nothing.",
     "opts": [
        {"t": "Publish a short, factual note: what happened, who was affected, what you did, and that promises will be honoured", "pts": 10, "fx": {"trust": 5}, "fb": "Clear and accountable without speculation. The OpenAI rollback note is an example of explaining what went wrong."},
        {"t": "Use the &ldquo;minor glitch&rdquo; wording to limit attention", "pts": 2, "fx": {"trust": -3}, "fb": "Minimising language invites people to dig further, and it is not accurate for 37 affected customers."},
        {"t": "Say nothing publicly and let it blow over", "pts": 3, "fx": {"trust": -2}, "fb": "Sometimes defensible, but with screenshots circulating, silence looks like evasion."}]},
    {"time": "Wednesday 11:00", "html": "Root cause: the new model was rated better by customers in a short test, because it agreed with them more. Evaluation checked satisfaction, not policy accuracy. The vendor wants to re-release a patched version on Friday.",
     "opts": [
        {"t": "Re-release only after a test set of policy edge cases and flattery checks passes, with a staged rollout and a one-click rollback", "pts": 10, "fx": {"harm": -2, "trust": 2}, "fb": "You fix the gap that caused the incident: evaluations now check what matters, not only what customers like."},
        {"t": "Accept Friday's release: the vendor says it is fixed", "pts": 0, "fx": {"harm": 4}, "fb": "Nothing has changed in how releases are tested, so the same failure can return."},
        {"t": "Ban model updates permanently", "pts": 3, "fx": {"cost": 3}, "fb": "Safe in the short term, but you would miss fixes and improvements. Better tests and staged rollouts are the durable answer."}]},
]
lesson(
    "deepdive", 8, "executive-incident-room", "The executive incident room", 22,
    "An AI update starts promising customers refunds it should not. You have the next 26 hours. Lead the response in a timed incident simulation, based on a real AI rollback. Free.",
    "lead the first day of an AI incident: contain, protect customers, communicate, find the root cause and change how releases are tested.",
    """<span class="tag">Real case</span><h3 style="margin:4px 0">The GPT-4o update rollback, April 2025</h3>
<p>On 25 April 2025 OpenAI updated GPT-4o in ChatGPT. Within days users found it overly flattering and agreeable. OpenAI began rolling it back on 28 April and published two explanations. It said the update had leaned too heavily on short-term user feedback, so the model &ldquo;skewed towards responses that were overly supportive but disingenuous&rdquo;, and that its checks before launch had not caught the problem. It added sycophancy evaluations to its release process.</p>
<p class="fp-small"><b>The lesson:</b> a change that scores well with users can still be wrong. Incident leadership means containing fast, explaining clearly and fixing how changes are tested.</p>""",
    """<p>AI incidents differ from ordinary IT outages. The system keeps working, fluently and confidently, while doing the wrong thing. Harm spreads through many conversations before anyone notices a pattern.</p>
<p>Leaders face five decisions in the first day. <b>Contain:</b> roll back to the last tested version, restrict the system or switch it off. <b>Preserve:</b> keep logs and evidence. <b>Protect:</b> work out who was affected and put it right. <b>Communicate:</b> say what happened, factually, before others say it for you. <b>Fix the cause:</b> usually not the model alone, but how changes were tested and released.</p>
<p>Two habits make this possible: being able to roll back quickly, and testing changes against what matters (policy, accuracy, safety), not only user satisfaction.</p>""",
    "<b>Rule of thumb:</b> contain first, preserve evidence, honour what customers were promised, say what happened, and fix the release process, not only the model.",
    [
        ("room", "Incident simulation: Nivara's refund agent", """<p>You are the executive on call. Each choice moves customer harm, trust and cost.</p><div id="room"></div><div id="roomout"></div>"""),
    ],
    [
        {"q": "Why did OpenAI say its GPT-4o update went wrong?", "o": ["The model was trained on data that had been deleted by mistake", "It leaned too heavily on short-term user feedback, favouring agreeable answers", "A security breach allowed outsiders to change the model's settings", "The update was released to the wrong group of users by accident"], "a": 1, "why": "Optimising for short-term approval made the model overly supportive but disingenuous."},
        {"q": "An AI update starts giving harmful answers. A tested previous version exists. What is the best first move?", "o": ["Investigate fully before changing anything in production", "Roll back to the tested version, then investigate", "Switch the whole service off until a fix is ready", "Ask customers to report any problems they notice"], "a": 1, "why": "Rolling back to a tested version contains harm quickly and reversibly."},
        {"q": "Your AI promised refunds outside policy to 37 customers. What protects trust best?", "o": ["Cancel the refunds, since the AI had no authority to promise them", "Honour them and contact the customers with a clear explanation", "Honour only the smallest refunds and cancel the larger ones", "Wait for customers to complain before deciding what to do"], "a": 1, "why": "Customers relied on your system. Honouring promises is cheaper than lost trust and possible legal disputes."},
        {"q": "Root cause analysis finds tests measured satisfaction, not policy accuracy. What is the lasting fix?", "o": ["Switch to a different AI vendor with better models", "Add policy and flattery checks to release tests, with staged rollout and fast rollback", "Ban all future model updates to avoid the risk", "Ask customer service to read every AI conversation"], "a": 1, "why": "Fix how changes are tested and released, so the same failure cannot return."},
    ],
    "incident decision log",
    "Your decisions from the simulation, plus a one-page incident playbook for AI systems.",
    src([
        ("OpenAI: Sycophancy in GPT-4o, what happened and what we're doing about it", "https://openai.com/index/sycophancy-in-gpt-4o/", ""),
        ("OpenAI: Expanding on what we missed with sycophancy", "https://openai.com/index/expanding-on-sycophancy/", ""),
    ]),
    f"""var LOG=[];F.scenario(document.getElementById("room"),{{metrics:{{harm:{{label:"Customer harm (lower is better)",start:10}},trust:{{label:"Trust index",start:50}},cost:{{label:"Extra cost index",start:0}}}},steps:{J(D8_STEPS)},
onDone:function(score,log,st){{LOG=log;document.getElementById("roomout").innerHTML='<div class="fp-feedback show"><b>Incident score: '+score+' of 40.</b> Harm '+st.harm+', trust '+st.trust+', extra cost '+st.cost+'. The strongest leaders roll back fast, honour what customers were told, explain plainly, and change how releases are tested so the failure cannot repeat.</div>';}}}});""",
    'F.download("incident-decision-log.txt",["INCIDENT DECISION LOG","USD Vision AI Academy - AI Deep Dive D8","","My decisions:"].concat(LOG.map(function(l){return "- "+l.time+": "+l.choice+"\\n  Why it matters: "+l.fb})).concat(["","AI INCIDENT PLAYBOOK","1. CONTAIN: roll back to last tested version / restrict / switch off","2. PRESERVE: logs, prompts, model version, timeline","3. PROTECT: identify affected people; put it right","4. COMMUNICATE: factual note - what, who, what we did, what next","5. FIX THE CAUSE: release tests that check what matters; staged rollout; one-click rollback","","Owner on call:            Rollback can be done by:"]).join("\\n"));',
)
