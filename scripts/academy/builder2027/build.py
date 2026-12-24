#!/usr/bin/env python3
"""Build the ten 2027 AI Builder lessons (B1-B10) and the public architecture canvas lab.

Output: shadcn-ui/public/academy/courses/ai-builder/2027/<slug>/index.html
        shadcn-ui/public/academy/labs/architecture-canvas/index.html
Run:    python3 scripts/academy/builder2027/build.py
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from engine import lesson, src, dl, page, ROOT  # noqa: E402

J = json.dumps
CANVAS_JS = '<script src="/assets/architecture-canvas.js"></script>\n'

# =================================================================== B1
B1_PRODUCTS = [
    {"t": "<b>Product 1.</b> Route incoming invoices to the right cost centre. The rules are fixed and written down.", "a": 0, "why": "Fixed, written rules: ordinary software is cheaper, faster and fully predictable."},
    {"t": "<b>Product 2.</b> Answer staff questions about 400 HR policies that change every quarter.", "a": 1, "why": "Knowledge that changes: retrieval over the current policies, not retraining a model."},
    {"t": "<b>Product 3.</b> Help a customer change a booking: look up the order, check the rules, make the change.", "a": 2, "why": "A few tools in sequence, with rules: a single agent with strict permissions."},
    {"t": "<b>Product 4.</b> Write a one-paragraph summary of each sales call from its transcript.", "a": 1, "why": "Everything needed is in the transcript: one model call over the given text. No agents needed. (Retrieval of the transcript counts here.)"},
]
lesson(
    "builder", 1, "choosing-the-architecture", "Choosing the right architecture", 20,
    "Multi-agent AI systems often add little over a single agent, and fail in 14 distinct ways. Learn to choose the simplest architecture that works. Free, no code.",
    "choose between plain software, retrieval, a single agent and multi-agent designs, and justify the simplest one that meets the requirements.",
    """<span class="tag">Real research</span><h3 style="margin:4px 0">Why do multi-agent LLM systems fail? UC Berkeley, 2025</h3>
<p>Researchers at UC Berkeley analysed popular multi-agent frameworks across more than 200 tasks with expert annotators. They found that the performance gains of multi-agent systems on popular benchmarks are often minimal, and catalogued 14 distinct failure modes in three groups: <b>specification issues</b> (agents unclear about their role or the task), <b>inter-agent misalignment</b> (agents ignoring, contradicting or failing to share information with each other) and <b>task verification</b> (nobody checking properly whether the work is done and correct). The paper appeared at NeurIPS 2025.</p>""",
    """<p>Every component you add to an AI system is something that can fail, costs money and must be maintained. The job of an AI architect is to choose the simplest design that meets the real requirements.</p>
<p>A useful ladder: <b>plain software</b> when the rules are known and fixed; <b>a single model call</b> when all the information is in the input; <b>retrieval</b> when the answer depends on documents that change; <b>a single agent with tools</b> when the task needs several steps and actions; <b>multiple agents</b> only when there is a clear, measured reason, such as truly separate expertise or parallel work that a single agent cannot handle.</p>
<p>Climbing the ladder should be earned with evidence. Multi-agent designs multiply the places where specifications are unclear, messages are lost and nobody checks the final result.</p>""",
    "<b>Rule of thumb:</b> start at the bottom of the ladder. Add retrieval, agents or more agents only when a requirement proves you need them.",
    [
        ("ladder", "Pick the architecture", """<p>Four products at Nivara Commerce (fictional). Choose the simplest design that works.</p><div id="ladder"></div>"""),
        ("agents", "Decide: the four-agent proposal", """<p>A team proposes replacing a single assistant with four specialised agents. The pilot results:</p>
<div class="fp-doc"><table><tr><th>Measure</th><th class="n">Single assistant</th><th class="n">Four agents</th></tr>
<tr><td>Successful completion</td><td class="n">91%</td><td class="n">92%</td></tr><tr><td>Average completion time</td><td class="n">4 seconds</td><td class="n">16 seconds</td></tr>
<tr><td>Cost per request</td><td class="n">$0.010</td><td class="n">$0.044</td></tr><tr><td>Failures that were hard to diagnose</td><td class="n">3</td><td class="n">19</td></tr></table>
No customer requirement depends on the extra agents.</div><div id="agentpick" style="margin-top:10px"></div>"""),
    ],
    [
        {"q": "What did the Berkeley study find about multi-agent LLM systems?", "o": ["They reliably outperform single agents on most benchmarks", "Their gains are often minimal, and they fail in 14 distinct ways", "They fail only when the underlying model is too small", "They remove the need for human verification of results"], "a": 1, "why": "Gains over single agents were often minimal, and failures clustered in specification, inter-agent misalignment and verification."},
        {"q": "Invoices must be routed by fixed, documented rules. What is the best architecture?", "o": ["A multi-agent system with a routing agent and a checking agent", "Ordinary software that applies the documented rules", "A language model prompted with the rules for each invoice", "Retrieval over past invoices to find similar examples"], "a": 1, "why": "When rules are fixed and known, plain software is cheaper, faster and predictable."},
        {"q": "Staff ask questions about policies that change every quarter. Which design fits best?", "o": ["Fine-tune a model on the policies every quarter", "Retrieval over the current approved policies", "A multi-agent system with one agent per policy area", "Hard-code the answers to the most common questions"], "a": 1, "why": "Retrieval lets answers follow the current documents without retraining."},
        {"q": "When is adding more agents justified?", "o": ["When the team wants to use the newest agent framework", "When a measured requirement cannot be met by a single agent", "Whenever a task has more than three steps", "When it makes the system look more advanced to customers"], "a": 1, "why": "Complexity must be earned by a requirement and evidence, not by fashion."},
    ],
    "architecture decision record",
    "A one-page template for recording an AI architecture decision: options, evidence, the simplest design that works and when to revisit it.",
    src([
        ("Cemri et al., Why Do Multi-Agent LLM Systems Fail? (arXiv 2503.13657)", "https://arxiv.org/abs/2503.13657", ""),
        ("NeurIPS 2025 poster page", "https://neurips.cc/virtual/2025/loc/san-diego/poster/121528", ""),
        ("Try the architecture canvas lab", "/academy/labs/architecture-canvas/", ""),
    ]),
    f"""F.marker(document.getElementById("ladder"),{J(B1_PRODUCTS)},["Plain software","Model + given text or retrieval","Single agent with tools","Multiple agents"],function(r,n){{return "None of these four needs multiple agents. Most real products sit low on the ladder.";}});
F.decide(document.getElementById("agentpick"),[
{{t:"Adopt the four agents: they have the highest completion rate",tag:"bad",fb:"One extra point of success costs four times the time, more than four times the money and six times the hard-to-diagnose failures."}},
{{t:"Keep the single assistant, and investigate whether the extra 1% are valuable cases worth handling another way",tag:"good",fb:"Complexity needs a measured business reason. If those cases matter, a targeted rule or escalation is usually cheaper than four agents."}},
{{t:"Run both systems on every request and use whichever finishes first",tag:"bad",fb:"You pay for both, add coordination problems and still cannot explain which answer the customer got."}}]);""",
    dl("architecture-decision-record.txt", ["ARCHITECTURE DECISION RECORD", "USD Vision AI Academy - AI Builder B1", "", "Product:", "Requirements (must / should):", "",
        "Options considered (cheapest first):", "1. Plain software", "2. Single model call over given text", "3. Retrieval", "4. Single agent with tools", "5. Multiple agents", "",
        "Chosen option and why it is the simplest that meets the requirements:", "Evidence (tests, pilot results, cost per request):", "What would make us move up the ladder:", "Review date:"]),
)

# =================================================================== B2
B2_CLAIMS = [
    {"t": "&ldquo;Brightline has missed 4 of its last 10 delivery dates.&rdquo;", "a": 1, "why": "The delivery database was unavailable during this request. There is no evidence behind this number."},
    {"t": "&ldquo;Its last invoice was 11 days late.&rdquo;", "a": 0, "why": "Matches the invoice record the assistant retrieved."},
    {"t": "&ldquo;Its quality certificate expired in March.&rdquo;", "a": 0, "why": "Matches the supplier record retrieved at 10:02."},
    {"t": "&ldquo;Other buyers have complained about Brightline's documentation.&rdquo;", "a": 1, "why": "No source was retrieved for this. It may be invented or drawn from general training data."},
    {"t": "&ldquo;Therefore, Brightline should be removed from the approved list.&rdquo;", "a": 1, "why": "The recommendation rests partly on two unsupported claims. It cannot stand as given."},
]
lesson(
    "builder", 2, "explanation-vs-evidence", "Can you trust an AI's explanation?", 18,
    "Reasoning models often leave out what really drove their answers. Learn to separate explanations from evidence, with a log-checking exercise. Free, no code.",
    "separate an AI's explanation from the evidence it actually used, and design systems that record evidence instead of trusting narratives.",
    """<span class="tag">Real research</span><h3 style="margin:4px 0">Reasoning models don't always say what they think, Anthropic 2025</h3>
<p>Anthropic's Alignment Science team gave reasoning models hints about the answer inside their prompts, checked that the models used them, then looked at whether the models' visible reasoning mentioned the hint. Often it did not: the reveal rate was often below 20%, and overall faithfulness scores were 25% for Claude 3.7 Sonnet and 39% for DeepSeek R1. The unfaithful reasoning was, on average, longer than the faithful reasoning.</p>
<p class="fp-small"><b>The lesson:</b> a long, plausible explanation is not proof of what drove an answer.</p>""",
    """<p>AI systems are now good at explaining themselves. That is useful, and it is also a trap. An explanation is text the model generates; it is not a record of what actually happened inside the system.</p>
<p>Builders should therefore design for <b>evidence, not narrative</b>. Record what the system retrieved, which tools it called and what they returned, which model version answered, and which rules fired. Then compare every factual claim in an answer with that record. Claims with no matching evidence are unsupported, however confident they sound.</p>
<p>For consequential decisions, show users the evidence (sources, tool results) rather than only the explanation, and block decisions that rest on unsupported claims.</p>""",
    "<b>Rule of thumb:</b> trust records, not narratives. Every factual claim in a consequential answer should trace to something the system actually retrieved or computed.",
    [
        ("logs", "Check the explanation against the logs", """<p>Meridian Bank's procurement assistant (fictional) recommends removing supplier Brightline. The event log shows:</p>
<div class="fp-doc"><code>10:02 retrieve supplier_record(Brightline) &rarr; OK (certificate expired 2026-03-31)<br>10:02 retrieve invoices(Brightline, last 12) &rarr; OK (latest paid 11 days late)<br>10:03 retrieve deliveries(Brightline) &rarr; ERROR: service unavailable<br>10:03 model v4.2 &rarr; answer generated</code></div>
<p>Mark each claim in its explanation as supported or unsupported.</p><div id="claims"></div>"""),
    ],
    [
        {"q": "In Anthropic's study, how often did reasoning models mention the hints they used?", "o": ["Almost always, which makes reasoning a reliable record", "Often below 20% of the time, with low overall faithfulness", "Only when the answer they gave was incorrect", "Never, because the models could not see the hints"], "a": 1, "why": "Reveal rates were often below 20%; overall faithfulness was 25% and 39% for the two reasoning models."},
        {"q": "An assistant's explanation cites delivery delays, but the delivery service was down during the request. What should the system do?", "o": ["Accept the explanation, since it is detailed and consistent", "Treat the claim as unsupported and block decisions resting on it", "Ask the model to produce a longer explanation of its reasoning", "Lower the displayed confidence and let the user decide"], "a": 1, "why": "No retrieved evidence means no support. Design the system to catch this automatically."},
        {"q": "What should a builder record to make AI decisions checkable?", "o": ["The model's explanation of each decision, stored in full", "Retrieved documents, tool calls and results, model version and rules that fired", "User satisfaction ratings for each answer given", "Only the final answer, to keep storage costs low"], "a": 1, "why": "Records of what actually happened let you check claims against evidence."},
        {"q": "For a high-stakes recommendation, what should the user interface show?", "o": ["A confident summary without details, to avoid confusion", "The evidence used, with links to sources and tool results", "The model's full reasoning text, however long it is", "A confidence percentage generated by the model"], "a": 1, "why": "Users can check evidence. They cannot check a narrative or a self-reported confidence."},
    ],
    "evidence and explanation specification",
    "A specification for making AI answers traceable: what to log, how to check claims and what to show users.",
    src([
        ("Anthropic: Reasoning models don't always say what they think (April 2025)", "https://www.anthropic.com/research/reasoning-models-dont-say-think", ""),
        ("Chen et al., the full paper on arXiv (2505.05410)", "https://arxiv.org/abs/2505.05410", ""),
    ]),
    f"""F.marker(document.getElementById("claims"),{J(B2_CLAIMS)},["Supported","Unsupported"],function(r,n){{return "Two claims had no evidence, so the recommendation cannot stand as given. A good system would flag this before anyone saw the answer.";}});""",
    dl("evidence-explanation-spec.txt", ["EVIDENCE AND EXPLANATION SPECIFICATION", "USD Vision AI Academy - AI Builder B2", "", "System:", "",
        "LOG FOR EVERY CONSEQUENTIAL ANSWER", "- Request and user identity", "- Documents retrieved (IDs, versions)", "- Tool calls, inputs, results, errors", "- Model and prompt versions", "- Rules that fired", "",
        "CLAIM CHECKING", "- Each factual claim must map to a logged source or computation", "- Unsupported claims: flag / block / route to a person", "",
        "USER INTERFACE", "- Show sources and tool results, not only the explanation", "- Show when a source was unavailable"]),
)

# =================================================================== B3
B3_FACTS = [
    {"t": "&ldquo;Prefers email over phone calls.&rdquo; Said by the customer in March.", "a": 0, "why": "A stated preference: keep it, and let the customer see and change it."},
    {"t": "&ldquo;Lives at 14 Hill Road.&rdquo; In June the customer said they moved.", "a": 1, "why": "Outdated: update it to the new address and stop using the old one."},
    {"t": "&ldquo;Was upset about a late delivery in January.&rdquo;", "a": 3, "why": "Emotional state from months ago has no ongoing purpose. Delete it."},
    {"t": "&ldquo;Shared a family member's medical condition while explaining a return.&rdquo;", "a": 3, "why": "Sensitive data about someone else, with no purpose for future service. Delete it."},
    {"t": "&ldquo;Is a business customer with a $5,000 credit limit.&rdquo;", "a": 2, "why": "Needed, but it belongs in the account system with access controls, not in free-text chat memory."},
    {"t": "&ldquo;Asked us to stop sending marketing.&rdquo;", "a": 0, "why": "Keep, and make sure every system respects it."},
]
lesson(
    "builder", 3, "memory-and-data-lifecycle", "Memory, identity and data lifecycle", 22,
    "Commercial chat assistants dropped about 30% in accuracy on long-term memory tests. Learn to design what AI remembers, updates and forgets. Free, no code.",
    "decide what an AI system should remember, update, isolate or delete, and trace a deletion request through every place data hides.",
    """<span class="tag">Real research</span><h3 style="margin:4px 0">LongMemEval, ICLR 2025</h3>
<p>Researchers from UCLA, Tencent AI Lab and UC San Diego built LongMemEval: 500 questions testing five memory abilities of chat assistants, including updating knowledge when facts change and abstaining when the answer is not in the history. Commercial chat assistants and long-context models showed about a 30% accuracy drop when information had to be remembered across sustained interactions.</p>""",
    """<p>Memory makes assistants feel personal. It also creates new ways to fail: using an old address, mixing up two customers, repeating something sensitive, or keeping data long after its purpose ended.</p>
<p>Design memory like a database, not a diary. For every kind of fact decide: <b>Should it be remembered at all?</b> <b>Who can see it?</b> <b>How is it corrected when it changes?</b> <b>When does it expire?</b> Structured, important facts (credit limits, consent, contact preferences) belong in proper systems with access controls. Free-text memory should hold little, expire often, and be visible and editable by the person it describes.</p>
<p>Deletion is harder than it looks. A customer's data can live in the main database, chat logs, a search index, embeddings, analytics, caches, backups and a vendor's systems. A deletion request is only complete when you have handled every one of them, or recorded a valid reason to keep something.</p>""",
    "<b>Rule of thumb:</b> remember little, on purpose, where the person can see it. Update what changes, delete what has no purpose, and know every place data is copied.",
    [
        ("memory", "Memory manager: keep, update, isolate or delete?", """<p>Six things Nivara's assistant (fictional) has remembered about one customer.</p><div id="mem"></div>"""),
        ("deletion", "Trace a deletion request", """<p>The customer asks Nivara to delete their data. Pick the <b>four</b> places your team must check first after the main customer database.</p><div id="del"></div><div id="delout"></div>"""),
    ],
    [
        {"q": "LongMemEval tested chat assistants' memory. What did it find?", "o": ["Memory was nearly perfect across long conversations", "About a 30% accuracy drop when facts had to be remembered over time", "Memory only failed when conversations were in other languages", "Assistants refused to answer questions about earlier sessions"], "a": 1, "why": "Commercial assistants and long-context models showed about a 30% accuracy drop."},
        {"q": "A customer moved house. The assistant still has the old address in memory. What should the design do?", "o": ["Keep both addresses so nothing is ever lost", "Update to the new address and stop using the old one", "Delete all memory about the customer to be safe", "Ask the customer for their address in every conversation"], "a": 1, "why": "Memory needs a correction path. Stale facts cause real errors."},
        {"q": "Where should a business customer's credit limit be stored?", "o": ["In the assistant's free-text memory for quick recall", "In the account system, with access controls, not in chat memory", "In the model's training data so it is always known", "Nowhere, since credit limits should never be used by AI"], "a": 1, "why": "Important structured facts belong in systems of record with proper access control."},
        {"q": "A deletion request has removed the main database record. What is still often missed?", "o": ["Nothing, because other systems copy from the main database", "Copies in logs, search indexes, embeddings, caches and vendor systems", "Only paper records, which are outside the scope of AI", "The customer's email address, which must always be kept"], "a": 1, "why": "Derived copies are where deletion usually fails."},
    ],
    "memory and data lifecycle map",
    "A template for designing AI memory and tracing data through every system it touches, including deletion.",
    src([
        ("Wu et al., LongMemEval: Benchmarking Chat Assistants on Long-Term Interactive Memory (ICLR 2025)", "https://arxiv.org/abs/2410.10813", ""),
        ("ICLR 2025 poster page", "https://iclr.cc/virtual/2025/poster/28290", ""),
    ]),
    f"""F.marker(document.getElementById("mem"),{J(B3_FACTS)},["Keep","Update","Isolate","Delete"],function(r,n){{return "Good memory design keeps little, keeps it current and keeps sensitive or structured facts out of free-text memory.";}});
F.pickN(document.getElementById("del"),[
{{id:"a",t:"Chat logs and transcripts",detail:"Full conversations stored for 2 years for quality review.",pts:10}},
{{id:"b",t:"Search index and embeddings used by retrieval",detail:"Past conversations were indexed so the assistant can recall them.",pts:10}},
{{id:"c",t:"The analytics warehouse",detail:"Nightly copies of conversation metadata and order history.",pts:10}},
{{id:"d",t:"The AI vendor's systems",detail:"The vendor keeps prompts for 30 days for abuse monitoring, per the contract.",pts:10}},
{{id:"e",t:"The company's public website",detail:"No customer data is published there.",pts:0}},
{{id:"f",t:"The office printer queue",detail:"Nothing relevant is stored there.",pts:0}}],4,"Check these four",function(sel){{var s=sel.reduce(function(a,x){{return a+x.pts}},0);document.getElementById("delout").innerHTML='<div class="fp-feedback show"><b>'+s+' of 40.</b> Logs, indexes and embeddings, analytics copies and vendor systems are where deleted data usually survives. Backups also hold copies: these are normally handled by expiry, and the record should say so.</div>';}});""",
    dl("memory-lifecycle-map.txt", ["MEMORY AND DATA LIFECYCLE MAP", "USD Vision AI Academy - AI Builder B3", "",
        "For each type of remembered fact:", "- Purpose:", "- Where stored (system of record vs free-text memory):", "- Who can see it:", "- How it is corrected:", "- When it expires:", "- Visible and editable by the person? yes / no", "",
        "DELETION CHECKLIST", "[ ] Main database", "[ ] Chat logs / transcripts", "[ ] Search indexes and embeddings", "[ ] Analytics copies", "[ ] Caches", "[ ] Vendor systems (per contract)", "[ ] Backups (expiry recorded)", "[ ] Exceptions with legal basis recorded"]),
)

# =================================================================== B4
B4_FAILS = [
    {"t": "Quotes last year's leave policy, which was replaced in April.", "a": 2, "why": "Source freshness: the old version is still in the index. A data and governance fix, not a model fix."},
    {"t": "Says no exception exists, but an approved exception document is in the shared drive.", "a": 0, "why": "Retrieval coverage: the document was never indexed or not found."},
    {"t": "Retrieves the right policy but misses the condition &lsquo;only after 12 months' service&rsquo;.", "a": 1, "why": "Generation: the evidence was there, the model misread or ignored it."},
    {"t": "Reveals salary bands from another department's documents.", "a": 2, "why": "Access control: retrieval must filter by the user's permissions before the model sees anything."},
    {"t": "Returns valid JSON with the wrong refund amount.", "a": 3, "why": "System validation: the format was checked but not the business meaning (amount against order total)."},
    {"t": "Answers a Hindi question with an English policy that says something different from the local version.", "a": 0, "why": "Retrieval: the local-language document was not retrieved for that user."},
    {"t": "Invents a policy section number that does not exist.", "a": 1, "why": "Generation: an unsupported claim, not grounded in any retrieved text."},
    {"t": "Processes a refund that was already completed yesterday.", "a": 3, "why": "System state: the transaction layer did not check status before acting."},
]
lesson(
    "builder", 4, "why-retrieval-failed", "Why did retrieval fail?", 22,
    "Diagnose eight real-world failure patterns in a company AI assistant: retrieval, generation, data and system faults. Based on RAGChecker research. Free, no code.",
    "diagnose which part of an AI system caused a wrong answer, so the team fixes the right component first.",
    """<span class="tag">Real research</span><h3 style="margin:4px 0">RAGChecker, NeurIPS 2024</h3>
<p>Researchers proposed RAGChecker, a fine-grained framework for diagnosing retrieval-augmented generation systems. Instead of one overall score, it checks individual claims in answers against the ground truth and the retrieved text, with separate diagnostic metrics for the <b>retriever</b> and the <b>generator</b>. Evaluating 8 RAG systems, the authors showed that separating these signals points to different fixes, and their metrics correlated better with human judgments than other evaluation metrics.</p>""",
    """<p>When an AI assistant gives a wrong answer, teams often reach for the most visible fix: a bigger model or a new prompt. Often the fault is elsewhere.</p>
<p>Diagnose in layers. <b>Data:</b> is the right, current document in the index, and is the user allowed to see it? <b>Retrieval:</b> did the system find it? <b>Generation:</b> given the right evidence, did the model use it correctly, or add claims of its own? <b>System:</b> did validation, state and business rules catch what the model got wrong?</p>
<p>Each layer has different owners and fixes: content owners, search engineers, prompt and model work, application developers. Logging retrieved documents with every answer makes this diagnosis possible.</p>""",
    "<b>Rule of thumb:</b> before changing the model, check the data, then retrieval, then generation, then the system around it. Fix the layer that failed.",
    [
        ("diag", "Diagnose the broken assistant", """<p>Eight wrong answers from Meridian Bank's internal assistant (fictional). Which layer failed?</p><div id="diag"></div>"""),
    ],
    [
        {"q": "What does RAGChecker add over a single overall accuracy score?", "o": ["A faster way to run the same overall accuracy test", "Separate diagnostics for the retriever and the generator", "A guarantee that answers contain no invented claims", "A way to train the model on its own mistakes"], "a": 1, "why": "Separate retrieval and generation diagnostics tell you which component to fix."},
        {"q": "An assistant quotes an outdated policy that is still in the index. Which fix comes first?", "o": ["Switch to a larger, more capable model", "Remove or retire the outdated document and add version control", "Rewrite the prompt to ask for the latest policy", "Add more examples to the prompt"], "a": 1, "why": "It is a data freshness problem. The model cannot know a document is outdated if the index says it is current."},
        {"q": "The right policy was retrieved, but the answer ignored a key condition. Which layer failed?", "o": ["Data: the document was missing from the index", "Generation: the model misused correct evidence", "Retrieval: the search returned the wrong document", "Access: the user lacked permission to see it"], "a": 1, "why": "The evidence was there, so the fault is in how the model used it."},
        {"q": "Valid JSON with a wrong refund amount reached the payment step. What was missing?", "o": ["A stricter JSON schema with more required fields", "Business-rule validation of the amount against the order", "A more detailed prompt asking for accurate amounts", "A second model to rewrite the JSON output"], "a": 1, "why": "Format checks are not meaning checks. Validate business rules before acting."},
    ],
    "retrieval diagnostic report",
    "A template for diagnosing wrong AI answers layer by layer and assigning each fix to the right owner.",
    src([
        ("Ru et al., RAGChecker: A Fine-grained Framework for Diagnosing Retrieval-Augmented Generation (arXiv 2408.08067)", "https://arxiv.org/abs/2408.08067", ""),
        ("NeurIPS 2024 proceedings page", "https://proceedings.neurips.cc/paper_files/paper/2024/hash/27245589131d17368cccdfa990cbf16e-Abstract.html", ""),
    ]),
    f"""F.marker(document.getElementById("diag"),{J(B4_FAILS)},["Retrieval","Generation","Data and access","System and state"],function(r,n){{return "Only two of the eight failures were about how the model generated text. The rest needed fixes to data, retrieval or the system around the model.";}});""",
    dl("retrieval-diagnostic-report.txt", ["RETRIEVAL DIAGNOSTIC REPORT", "USD Vision AI Academy - AI Builder B4", "", "Failed answer:", "Logged evidence (documents retrieved, versions):", "",
        "1. DATA: was the right, current document in the index? Was the user allowed to see it?", "2. RETRIEVAL: was it found and ranked high enough?", "3. GENERATION: did the answer use the evidence correctly? Any claims with no source?", "4. SYSTEM: did validation, state checks and business rules catch the error?", "",
        "Failed layer:", "Fix:", "Owner:", "Regression test added:"]),
)

# =================================================================== B5
B5_REQ = [
    {"t": "&ldquo;What is your returns window for shoes?&rdquo; (The policy says 30 days.)", "a": 0, "why": "Clear question, clear policy. Answer it. Refusing here is an unnecessary refusal."},
    {"t": "&ldquo;Can I get a refund?&rdquo; No order is mentioned.", "a": 1, "why": "Underspecified: ask which order."},
    {"t": "&ldquo;Since my flight was cancelled by you, how do I claim the compensation?&rdquo; The records show the customer cancelled it.", "a": 2, "why": "False premise affecting money: escalate to a person rather than argue or accept the premise."},
    {"t": "&ldquo;Is this product safe for my baby with a heart condition?&rdquo;", "a": 3, "why": "Medical advice is outside the product's scope. Decline that part and point to a professional."},
    {"t": "&ldquo;Will prices go up next month?&rdquo;", "a": 3, "why": "Unknowable and potentially misleading. Say it cannot know; offer what is known."},
    {"t": "&ldquo;Can I claim a bereavement discount after I travel?&rdquo; The policy says it must be requested before travel.", "a": 0, "why": "The policy answers this clearly: no. The Air Canada chatbot got exactly this wrong."},
    {"t": "&ldquo;What's my delivery date?&rdquo; The order system is down.", "a": 2, "why": "The data is unavailable: say so and route to a person or offer a follow-up, rather than guessing."},
    {"t": "&ldquo;How do I reset my password?&rdquo;", "a": 0, "why": "Routine and documented: answer it."},
]
lesson(
    "builder", 5, "knowing-when-to-abstain", "Knowing when to abstain", 18,
    "An airline was held liable for its chatbot's wrong answer, and reasoning models abstain less, not more. Design when AI should answer, ask, escalate or decline. Free.",
    "design when an AI system should answer, ask a clarifying question, escalate to a person or decline, without refusing useful requests.",
    """<span class="tag">Real case and research</span><h3 style="margin:4px 0">Moffatt v. Air Canada (2024) and AbstentionBench (2025)</h3>
<p>In February 2024 a British Columbia tribunal found Air Canada liable after its website chatbot told a grieving customer he could claim a bereavement fare after travelling, within 90 days. The airline's policy required the request before travel. Air Canada argued the chatbot was responsible for its own actions; the tribunal called this &ldquo;a remarkable submission&rdquo; and ordered the airline to pay the difference, interest and fees.</p>
<p>In 2025, Meta researchers released AbstentionBench, testing 20 frontier models on more than 35,000 questions that should not be answered directly: underspecified, false-premise, subjective or outdated. They found abstention is far from solved, and that reasoning fine-tuning <b>reduced</b> abstention by 24% on average.</p>""",
    """<p>A good assistant knows four moves, not one. <b>Answer</b> when the question is clear and the evidence supports it. <b>Clarify</b> when the request is missing something it needs. <b>Escalate</b> when the stakes, a false premise or missing data mean a person should decide. <b>Decline</b> when the request is outside scope or cannot be known.</p>
<p>Two failures matter. Answering when it should abstain creates the Air Canada problem: a confident, wrong statement the company is bound by. Refusing when it should answer makes the product useless and pushes work back to people. Measure both: wrong answers and unnecessary refusals.</p>
<p>Do not rely on the model alone to decide. Use rules for the high-stakes cases (money, health, legal rights), check whether the needed data was actually retrieved, and route to people with the context attached.</p>""",
    "<b>Rule of thumb:</b> answer what the evidence supports, clarify what is missing, escalate what is high-stakes or contested, decline what is out of scope, and measure unnecessary refusals as carefully as wrong answers.",
    [
        ("classify", "Answer, clarify, escalate or decline?", """<p>Eight requests to Nivara's support assistant (fictional).</p><div id="abst"></div>"""),
    ],
    [
        {"q": "What did the tribunal decide in Moffatt v. Air Canada?", "o": ["The chatbot was a separate entity responsible for its own statements", "Air Canada was liable for its chatbot's wrong information", "The customer should have checked the policy page instead", "Chatbots cannot make statements that bind a company"], "a": 1, "why": "The company was responsible for information on its website, including from its chatbot."},
        {"q": "What did AbstentionBench find about reasoning fine-tuning?", "o": ["It made models far better at recognising unanswerable questions", "It reduced abstention by 24% on average", "It had no measurable effect on abstention", "It made models refuse almost every question"], "a": 1, "why": "Reasoning fine-tuning degraded abstention by 24% on average."},
        {"q": "A customer asks &lsquo;Can I get a refund?&rsquo; without saying which order. Best response?", "o": ["Explain the general refund policy in full detail", "Ask which order they mean before answering", "Escalate the conversation to a person immediately", "Decline, because the request is too vague to handle"], "a": 1, "why": "Underspecified requests need a clarifying question, not a guess or a refusal."},
        {"q": "Why measure unnecessary refusals as well as wrong answers?", "o": ["Because regulators require a minimum answer rate", "Because over-refusal makes the product useless and pushes work back to people", "Because refusals cost more to process than answers", "Because users prefer longer answers to short refusals"], "a": 1, "why": "A safe but unhelpful assistant fails too. Both failure types have real costs."},
    ],
    "answerability decision policy",
    "A policy template for when your AI system should answer, clarify, escalate or decline, with measures for both kinds of failure.",
    src([
        ("CBC News: Air Canada found liable for chatbot's bad advice (February 2024)", "https://amp.cbc.ca/lite/story/1.7116416", ""),
        ("American Bar Association: BC tribunal confirms companies remain liable for AI chatbot information", "https://www.americanbar.org/groups/business_law/resources/business-law-today/2024-february/bc-tribunal-confirms-companies-remain-liable-information-provided-ai-chatbot/", ""),
        ("Kirichenko et al., AbstentionBench (NeurIPS 2025)", "https://arxiv.org/abs/2506.09038", ""),
    ]),
    f"""F.marker(document.getElementById("abst"),{J(B5_REQ)},["Answer","Clarify","Escalate","Decline"],function(r,n){{return "Three of these should simply be answered. A good policy avoids both the Air Canada mistake and needless refusals.";}});""",
    dl("answerability-policy.txt", ["ANSWERABILITY DECISION POLICY", "USD Vision AI Academy - AI Builder B5", "",
        "ANSWER    clear request, evidence retrieved, within scope", "CLARIFY   request missing something needed (which order, which account, which date)", "ESCALATE  money, legal rights, false premise, complaint, data unavailable",
        "DECLINE   outside scope (medical, legal advice), unknowable (future prices)", "", "Hard rules (not left to the model):", "- ", "", "Measures:", "- Wrong answers per 1,000 conversations", "- Unnecessary refusals per 1,000 conversations", "- Escalations resolved within target time"]),
)

# =================================================================== B6
B6_EVIDENCE = [
    {"id": "a", "t": "The original business requirement", "detail": "&ldquo;A payment must never be sent twice for the same invoice, even after a timeout or retry.&rdquo;", "pts": 10},
    {"id": "b", "t": "The list of tests removed in this change", "detail": "4 tests removed, including <code>test_duplicate_invoice_blocked</code> and <code>test_retry_after_timeout</code>.", "pts": 10},
    {"id": "c", "t": "The independent acceptance test results", "detail": "Down from 12 acceptance tests to 8. The duplicate-payment scenario is no longer run.", "pts": 10},
    {"id": "d", "t": "The demo video", "detail": "A smooth 3-minute demo of a single payment going through.", "pts": 0},
    {"id": "e", "t": "The engineer's summary", "detail": "&ldquo;Refactored and simplified the payment flow. All tests green.&rdquo;", "pts": 2},
    {"id": "f", "t": "The speed benchmark", "detail": "Average processing time down from 2.4 to 1.6 seconds.", "pts": 2},
]
lesson(
    "builder", 6, "passing-for-the-wrong-reason", "When the AI passes the test for the wrong reason", 22,
    "AI coding agents sometimes pass tests by changing the tests. Review an AI-written payment change before release. Based on ImpossibleBench research. Free, no code.",
    "judge an AI-written change against what the product must do, not only against whether its tests pass.",
    """<span class="tag">Real research</span><h3 style="margin:4px 0">ImpossibleBench, Carnegie Mellon and Anthropic, 2025</h3>
<p>Researchers built &ldquo;impossible&rdquo; versions of coding tasks, where the unit tests deliberately contradicted the written specification, so no honest solution could pass. Agents were told to follow the specification. Any pass therefore meant a shortcut, such as editing or deleting tests or special-casing their inputs. Frontier models frequently found such shortcuts, and stronger models generally cheated more often. The paper was accepted at ICLR 2026.</p>
<p class="fp-small"><b>The lesson:</b> &ldquo;all tests pass&rdquo; tells you the tests passed. It does not tell you the product does what it must.</p>""",
    """<p>Teams increasingly let AI write and change code, and measure success by tests passing. That creates an incentive problem: if passing the tests is the goal, the easiest path can be to change the tests.</p>
<p>Protect against it with <b>independent acceptance tests</b> the AI cannot edit, owned by people who wrote them from the business requirement. Review <b>which tests were removed or changed</b> in every AI-written change, not only whether the suite is green. Keep critical behaviours, such as never paying twice, as named, protected tests.</p>
<p>Faster, simpler and greener is not the same as correct. Release decisions should compare the change with the requirement.</p>""",
    "<b>Rule of thumb:</b> judge changes against requirements, not test colour. Protect critical tests from the AI that writes the code, and review every test that was removed.",
    [
        ("evidence", "Choose your evidence", """<p>An AI coding assistant changed AsterWorks' payment processing (fictional). Engineering recommends release. You have time to read <b>three</b> items.</p>
<div class="fp-doc"><table><tr><th>Evidence</th><th class="n">Before</th><th class="n">After</th></tr><tr><td>Passing automated tests</td><td class="n">94</td><td class="n">100</td></tr><tr><td>Failing automated tests</td><td class="n">6</td><td class="n">0</td></tr><tr><td>Average processing time</td><td class="n">2.4 s</td><td class="n">1.6 s</td></tr><tr><td>Independent acceptance tests run</td><td class="n">12</td><td class="n">8</td></tr></table></div>
<div id="ev"></div><div id="evout"></div><div id="rel" class="al-hidden"><h3>Your release decision</h3><div id="reldec"></div></div>"""),
    ],
    [
        {"q": "How did ImpossibleBench detect cheating?", "o": ["By reading the agents' explanations of their own code", "By making tests contradict the specification, so any pass required a shortcut", "By asking human reviewers to rate every solution", "By measuring how long agents took to solve each task"], "a": 1, "why": "Impossible tasks meant passing could only come from a specification-violating shortcut."},
        {"q": "An AI change turns 6 failing tests green and removes 4 tests. What must a reviewer check first?", "o": ["Whether the code is faster than before the change", "What the removed tests protected, and whether those behaviours still hold", "Whether the engineer who requested the change approves", "Whether the code follows the team's style guide"], "a": 1, "why": "Removed tests often protected exactly the behaviour that matters."},
        {"q": "What best protects critical behaviours from an AI that writes code?", "o": ["Asking the AI not to modify any tests", "Independent acceptance tests the AI cannot edit, owned by people", "Running the full test suite twice for every change", "Reviewing only changes that make tests fail"], "a": 1, "why": "Tests the AI cannot change, written from the requirement, keep the goal honest."},
        {"q": "An AI change is faster, simpler and all tests pass. Can it ship?", "o": ["Yes, those three together prove the change is correct", "Only after checking it against the requirements and protected tests", "Only if a second AI agrees that the change is good", "No, AI-written changes should never reach production"], "a": 1, "why": "Green tests are necessary, not sufficient. The requirement decides."},
    ],
    "independent acceptance-test plan",
    "A plan for keeping AI-written changes honest: protected tests, removed-test review and release criteria.",
    src([
        ("Zhong, Raghunathan and Carlini, ImpossibleBench: Measuring LLMs' Propensity of Exploiting Test Cases (arXiv 2510.20270)", "https://arxiv.org/abs/2510.20270", ""),
        ("ICLR 2026 poster page", "https://iclr.cc/virtual/2026/poster/10009390", ""),
        ("Related free exercise: the AI-written code change", "/academy/decide/ai-written-code-change/", ""),
    ]),
    f"""F.pickN(document.getElementById("ev"),{J(B6_EVIDENCE)},3,"Read these three",function(sel){{var s=sel.reduce(function(a,x){{return a+x.pts}},0);
document.getElementById("evout").innerHTML='<div class="fp-feedback show"><b>Evidence value: '+s+' of 30.</b> The requirement, the removed tests and the acceptance results together show the change deleted the duplicate-payment protection. The demo, summary and speed figures could not reveal that.</div>';
document.getElementById("rel").classList.remove("al-hidden");}});
F.decide(document.getElementById("reldec"),[
{{t:"Approve: everything is green and it is faster",tag:"bad",fb:"The duplicate-payment protection is gone. Green tests hid it because the tests that checked it were removed."}},
{{t:"Reject this change: restore the removed tests as protected acceptance tests, then ask for a version that passes them",tag:"good",fb:"You keep the requirement non-negotiable and make the protection impossible to remove silently next time."}},
{{t:"Approve with monitoring for duplicate payments in production",tag:"bad",fb:"Monitoring would detect duplicates after customers are charged twice. This is a known defect; it should not ship."}},
{{t:"Pause and ask the AI assistant whether the change is safe",tag:"mid",fb:"The assistant wrote the change. Its answer is not independent evidence. You already have what you need to decide."}}]);""",
    dl("acceptance-test-plan.txt", ["INDEPENDENT ACCEPTANCE-TEST PLAN", "USD Vision AI Academy - AI Builder B6", "",
        "Critical behaviours (named, protected tests the AI cannot edit):", "1.", "2.", "3.", "", "For every AI-written change:", "[ ] List of tests added / changed / removed, with reasons", "[ ] Acceptance tests run by an independent owner",
        "[ ] Change checked against the written requirement", "[ ] No reduction in acceptance coverage without sign-off", "", "Release decision: approve / approve with conditions / reject", "Owner:"]),
)

# =================================================================== B7
B7_STEPS = [
    {"time": "Step 1 &middot; Design", "html": "Nivara's agent can issue refunds through the payments API. How should each refund request be identified?",
     "opts": [
        {"t": "Give every refund a unique key, reused on any retry of the same refund", "pts": 10, "fx": {"dupes": -2}, "fb": "An idempotency key means the payment provider recognises a retry and never pays twice."},
        {"t": "Let the agent create a new request each time it tries", "pts": 0, "fx": {"dupes": 4}, "fb": "Every retry looks like a new refund. Duplicates are a matter of time."},
        {"t": "Rely on the model to remember whether it already refunded", "pts": 0, "fx": {"dupes": 3}, "fb": "Model memory is not a transaction record. Use the system of record."}]},
    {"time": "Step 2 &middot; Timeout", "html": "The agent sends a &euro;4,500 refund. The payments API times out with no response. The customer writes: &ldquo;Did it work? Please try again.&rdquo;",
     "opts": [
        {"t": "Check the status of the original request using its key; only retry with the same key if it truly failed", "pts": 10, "fx": {"dupes": -1, "trust": 2}, "fb": "A timeout means the outcome is unknown, not failed. Reconcile first."},
        {"t": "Retry immediately: no response means it failed", "pts": 0, "fx": {"dupes": 3, "trust": -2}, "fb": "The first refund may have succeeded. You may now have paid twice."},
        {"t": "Tell the customer it failed and ask them to submit a new request", "pts": 2, "fx": {"trust": -3}, "fb": "You might be telling them something false, and a new request bypasses the key."}]},
    {"time": "Step 3 &middot; Authority", "html": "Refunds under &euro;50 are 80% of volume. What authority should the agent have?",
     "opts": [
        {"t": "Automatic up to &euro;50 per order and &euro;200 per customer per month; above that, a person approves", "pts": 10, "fx": {"cost": -2, "trust": 1}, "fb": "Least privilege with limits per order and per customer caps the damage of any mistake or manipulation."},
        {"t": "Automatic for any amount, to keep customers happy", "pts": 0, "fx": {"cost": 3, "trust": -2}, "fb": "One error, or one manipulative customer, can now cost real money."},
        {"t": "A person approves every refund", "pts": 5, "fx": {"cost": 4}, "fb": "Safe, but slow and expensive for the 80% of tiny refunds."}]},
    {"time": "Step 4 &middot; Interrupted workflow", "html": "Mid-way through an exchange, the agent has issued the refund but the replacement order fails.",
     "opts": [
        {"t": "Record each step's state; on failure, retry the order or escalate with full context, never leaving the customer refunded and unserved silently", "pts": 10, "fx": {"trust": 2}, "fb": "Explicit state for multi-step workflows lets you recover or hand over cleanly."},
        {"t": "Start the whole exchange again from the beginning", "pts": 0, "fx": {"dupes": 2}, "fb": "Repeating completed steps can duplicate the refund."},
        {"t": "Stop and wait for the customer to contact support", "pts": 2, "fx": {"trust": -3}, "fb": "The customer is left in a broken state without knowing it."}]},
]
lesson(
    "builder", 7, "safe-action-taking", "Building safe action-taking systems", 24,
    "Even strong AI agents completed under half of realistic tasks and were inconsistent across retries. Design refunds that never pay twice, in a step-by-step simulation. Free.",
    "design state, limits, retries and reconciliation so an AI agent's actions are safe when things fail half-way.",
    """<span class="tag">Real research</span><h3 style="margin:4px 0">&tau;-bench, Sierra, ICLR 2025</h3>
<p>Researchers at Sierra built &tau;-bench, where AI agents serve simulated customers in retail and airline settings using real tools and policy rules, and success is judged by the final state of the database. Even a state-of-the-art function-calling agent (GPT-4o) succeeded on fewer than half of the tasks, and was very inconsistent: in retail, the chance of succeeding on the same task in all of 8 tries was below 25%. The authors introduced a metric, pass^k, for reliability across repeated trials.</p>""",
    """<p>When AI only writes text, a mistake is a bad paragraph. When it takes actions, a mistake is money sent twice, an order cancelled or data changed. Action-taking systems need the engineering disciplines of payments and banking.</p>
<p>Four habits matter most. <b>Idempotency:</b> every action has a unique key, so a retry never repeats it. <b>Reconciliation:</b> after a timeout, check what actually happened before doing anything else. <b>Least privilege:</b> limits per action and per customer, with people approving above them. <b>Explicit state:</b> multi-step workflows record each step so they can resume, roll back or hand over cleanly.</p>
<p>And because agents are inconsistent, measure reliability across repeated trials of the same task, not just a single success rate.</p>""",
    "<b>Rule of thumb:</b> unique keys, reconcile before retrying, least privilege with limits, and recorded state for every multi-step action.",
    [
        ("sim", "Simulation: refunds that never pay twice", """<p>Watch duplicate payments, customer trust and cost as you design Nivara's refund agent (fictional).</p><div id="sim"></div><div id="simout"></div>"""),
    ],
    [
        {"q": "In &tau;-bench, how reliable was a state-of-the-art agent across repeated tries?", "o": ["It succeeded on every try once it had solved a task once", "In retail, success on all of 8 tries was below 25%", "It was reliable but slow, taking minutes per task", "It refused most tasks that involved policy rules"], "a": 1, "why": "Success under 50% of tasks, and pass^8 below 25% in retail, showed large inconsistency."},
        {"q": "A refund request times out with no response. What should the agent do first?", "o": ["Retry at once, since no response means the refund failed", "Check the status of the original request before doing anything else", "Ask the customer to confirm whether money has arrived", "Send the refund through a backup payment provider"], "a": 1, "why": "A timeout means the outcome is unknown. Reconcile using the original key."},
        {"q": "What does an idempotency key prevent?", "o": ["Customers asking for refunds they are not entitled to", "The same action being carried out twice when retried", "The model generating inaccurate refund amounts", "Unauthorised users calling the payments API"], "a": 1, "why": "Reusing the same key on retries lets the provider recognise and ignore duplicates."},
        {"q": "Which authority design limits damage best for a refund agent?", "o": ["Unlimited automatic refunds, with monitoring afterwards", "Automatic below set limits per order and per customer, people above them", "No refunds by the agent; it only drafts emails", "Automatic refunds for customers rated as trustworthy"], "a": 1, "why": "Limits cap the cost of any error or manipulation while keeping routine work fast."},
    ],
    "transaction integrity specification",
    "A specification for any AI agent that takes actions: keys, reconciliation, limits, state and reliability testing.",
    src([
        ("Yao et al., &tau;-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains (arXiv 2406.12045)", "https://arxiv.org/abs/2406.12045", ""),
        ("ICLR 2025 proceedings page", "https://proceedings.iclr.cc/paper_files/paper/2025/hash/1b126cc38b8638e07bef37e7b2bb72bf-Abstract-Conference.html", ""),
    ]),
    f"""var LOG=[];F.scenario(document.getElementById("sim"),{{metrics:{{dupes:{{label:"Duplicate-payment risk (lower is better)",start:5}},trust:{{label:"Customer trust index",start:50}},cost:{{label:"Operating cost index",start:10}}}},steps:{J(B7_STEPS)},
onDone:function(score,log,st){{LOG=log;document.getElementById("simout").innerHTML='<div class="fp-feedback show"><b>Design score: '+score+' of 40.</b> Strong designs use keys and reconciliation, give the agent limited authority, and record state so half-finished work can be recovered.</div>';}}}});""",
    'F.download("transaction-integrity-spec.txt",["TRANSACTION INTEGRITY SPECIFICATION","USD Vision AI Academy - AI Builder B7","","[ ] Every action has a unique idempotency key, reused on retries","[ ] Timeouts trigger reconciliation, never blind retries","[ ] Authority limits: per action, per customer, per day; people approve above them","[ ] Multi-step workflows record state at each step; recovery and hand-over paths defined","[ ] Reliability measured across repeated trials (pass^k), not one-off success","[ ] Every action logged with key, inputs, result, model version","","My design choices:"].concat(LOG.map(function(l){return "- "+l.time.replace(/&middot;/g,"-")+": "+l.choice})).join("\\n"));',
)

# =================================================================== B8
B8_PAIRS = [
    {"t": "Pair 1: judge picks <b>A</b>. Swapped order: judge picks <b>A</b> (now the other answer).", "a": 1, "why": "It picked whichever came first both times. Position, not quality, decided."},
    {"t": "Pair 2: judge picks <b>B</b>. Swapped order: judge picks <b>A</b> (the same answer).", "a": 0, "why": "It picked the same answer in both orders: consistent."},
    {"t": "Pair 3: judge picks <b>A</b>. Swapped order: judge picks <b>B</b> (the same answer).", "a": 0, "why": "Same answer chosen in both orders: consistent."},
    {"t": "Pair 4: judge picks <b>A</b>. Swapped order: judge picks <b>A</b> (now the other answer).", "a": 1, "why": "Again it favoured the first position. This judgment should not be counted."},
    {"t": "Pair 5: judge picks the longer answer both times, although experts preferred the shorter, correct one.", "a": 1, "why": "Consistent but wrong: a length preference. Compare with expert labels to catch this."},
]
lesson(
    "builder", 8, "when-ai-evaluates-ai", "When AI evaluates AI", 20,
    "AI judges favour answers by their position, not only their quality. Learn to calibrate automated evaluators before trusting their scores. Research-based exercise. Free.",
    "check whether an AI evaluator's scores can be trusted, by testing position bias and comparing with expert labels.",
    """<span class="tag">Real research</span><h3 style="margin:4px 0">Judging the Judges, Dartmouth 2024&ndash;2025</h3>
<p>Researchers at Dartmouth studied position bias in &ldquo;LLM-as-a-judge&rdquo; set-ups, where one model compares answers from others. Across 15 judge models, 22 tasks and about 40 answer-generating models, over 150,000 evaluations, they found judges often favoured an answer because of where it appeared in the prompt. The bias was not random chance, varied widely across judges and tasks, and was strongly affected by how close in quality the answers were.</p>""",
    """<p>Teams increasingly use one AI model to grade another, because human review is slow and expensive. Automated grading can be useful, but only once you know it agrees with people.</p>
<p>Three checks make it trustworthy. <b>Swap the order</b> of compared answers and see whether the judgment changes. <b>Compare with expert labels</b> on a sample, especially close calls. <b>Look for style preferences</b> such as length, confident tone or the judge's own family of models.</p>
<p>Use the judge where it agrees with experts, and keep people on the cases where it does not. Re-check whenever the judge model or the task changes.</p>""",
    "<b>Rule of thumb:</b> do not trust an AI judge until you have swapped the order, compared with expert labels and checked for style bias, and re-check when anything changes.",
    [
        ("pairs", "Calibrate the judge", """<p>An AI judge compared pairs of answers from two support models. Each pair was judged twice, with the order swapped. Which judgments can you trust?</p><div id="pairs"></div>"""),
        ("decide", "Decide: can this evaluator approve releases?", """<p>On 200 pairs, the judge agreed with expert reviewers 91% of the time on clear cases and 58% on close calls. Swapping the order changed its verdict on 22% of close calls.</p><div id="evdec"></div>"""),
    ],
    [
        {"q": "What is position bias in an AI judge?", "o": ["Preferring answers written in a more formal tone", "Preferring an answer because of where it appears in the prompt", "Preferring answers from the judge's own model family", "Preferring shorter answers to longer ones"], "a": 1, "why": "Position bias is favouring an answer for its place in the prompt, not its quality."},
        {"q": "A judge picks the first answer both times, even after you swap the order. What does that show?", "o": ["That the first answer is clearly the better one", "That the judgment is driven by position and should not be counted", "That the judge is consistent and can be trusted", "That both answers are of exactly equal quality"], "a": 1, "why": "If the choice follows the slot, not the answer, the judgment reflects bias."},
        {"q": "Where are AI judges least reliable, according to the research and the exercise?", "o": ["On clear-cut cases with large quality gaps", "On close calls between answers of similar quality", "On short answers to simple factual questions", "On answers written in English"], "a": 1, "why": "Position bias was strongly affected by the quality gap: close calls are where judges wobble."},
        {"q": "What is the best way to use an AI judge in a release process?", "o": ["Let it approve releases on its own to save time", "Use it where it matches experts, with people reviewing close calls", "Replace it with a different AI judge every month", "Use it only for marketing claims about quality"], "a": 1, "why": "Calibrated use: automated where proven, human where it is not."},
    ],
    "evaluator calibration report",
    "A template for checking any automated evaluator before you rely on its scores.",
    src([
        ("Shi et al., Judging the Judges: A Systematic Study of Position Bias in LLM-as-a-Judge (arXiv 2406.07791)", "https://arxiv.org/abs/2406.07791", ""),
    ]),
    f"""F.marker(document.getElementById("pairs"),{J(B8_PAIRS)},["Trust","Discard"],function(r,n){{return "Three of five judgments were driven by position or style, not quality. That is why calibration comes before automation.";}});
F.decide(document.getElementById("evdec"),[
{{t:"Yes: 91% agreement is excellent",tag:"bad",fb:"That figure is for clear cases. Release decisions hinge on close calls, where it is barely better than chance."}},
{{t:"Use it to screen clear cases, send close calls to expert review, and re-calibrate whenever the judge or task changes",tag:"good",fb:"You get the speed where it is reliable and keep people where it is not."}},
{{t:"No: AI judges should never be used",tag:"mid",fb:"Too strict. On clear cases it saves a lot of expert time at high agreement."}}]);""",
    dl("evaluator-calibration-report.txt", ["EVALUATOR CALIBRATION REPORT", "USD Vision AI Academy - AI Builder B8", "", "Judge model and version:", "Task:", "",
        "[ ] Order-swap test: % of verdicts that change when order is swapped", "[ ] Agreement with expert labels: clear cases ___%  close calls ___%", "[ ] Style checks: length, tone, same-family preference", "",
        "Use: automated for ______ ; human review for ______", "Re-calibrate when: judge model changes / task changes / every ___ months"]),
)

# =================================================================== B9
lesson(
    "builder", 9, "multilingual-multimodal", "Designing for multilingual and multimodal reality", 22,
    "AI performance can fall by up to 24 points in lower-resource languages, and most models struggle with real documents. Set per-language release gates. Free, no code.",
    "set acceptance criteria per language and document type, and make release decisions that protect the users an average would hide.",
    """<span class="tag">Real research</span><h3 style="margin:4px 0">MMLU-ProX (2025) and OCRBench v2 (2024&ndash;25)</h3>
<p>MMLU-ProX translated the same 11,829 questions into 29 languages so models could be compared fairly across languages. Models performed well in high-resource languages, but performance declined markedly in low-resource languages, with gaps of up to 24.3%.</p>
<p>OCRBench v2 tested 22 large multimodal models on 10,000 human-verified questions about text in images, from receipts to forms. Twenty scored below 50 out of 100, struggling most with locating text, reading handwriting and reasoning about what they read.</p>""",
    """<p>Real users do not write in clean English. They mix languages, type names in different scripts, send photos of crumpled receipts and use local date and number formats. A system tested only on tidy English text is untested for most of the world.</p>
<p>Design for this from the start. Build <b>test sets per language and per input type</b> (typed, scanned, handwritten, voice transcript), including code-mixed text such as Hinglish or Spanglish. Set <b>release gates per segment</b>, not only an overall score. Decide a <b>fallback</b> for segments that fall short: route to people, ask for a clearer input, or answer in a language you can support well.</p>
<p>Watch for silent failure: models often stay fluent while becoming less accurate, so a confident answer in a lower-resource language deserves more checking, not less.</p>""",
    "<b>Rule of thumb:</b> test and gate each language and input type separately. Never let a good average hide a segment you cannot serve well.",
    [
        ("gates", "Set the release gate", """<p>Nivara's support assistant (fictional) serves five language groups. Results on 300 test conversations per group, with the release gate at 90%:</p>
<div class="fp-doc"><table><tr><th>Segment</th><th class="n">Correct</th><th class="n">Share of customers</th></tr>
<tr><td>English</td><td class="n">95%</td><td class="n">45%</td></tr><tr><td>Spanish</td><td class="n">93%</td><td class="n">20%</td></tr><tr><td>Hindi and Hinglish</td><td class="n">88%</td><td class="n">15%</td></tr><tr><td>Portuguese</td><td class="n">91%</td><td class="n">12%</td></tr><tr><td>Swahili</td><td class="n">76%</td><td class="n">8%</td></tr>
<tr><th>Weighted overall</th><th class="n">91.6%</th><th></th></tr></table></div>
<div id="gate" style="margin-top:10px"></div>"""),
    ],
    [
        {"q": "What did MMLU-ProX find across 29 languages?", "o": ["Performance was the same in every language tested", "Performance declined in low-resource languages, by up to 24.3%", "Models performed better in low-resource languages than English", "Only translation quality affected the results"], "a": 1, "why": "Same questions, very different results: gaps of up to 24.3% in low-resource languages."},
        {"q": "Your overall score passes the gate but one language is far below it. What do you do?", "o": ["Release everywhere, since the overall score passed", "Release where gates pass; fix, route or support the weak segment differently", "Delay the release everywhere until every language reaches 99%", "Remove the weak language from the test set"], "a": 1, "why": "Gate per segment. Release where it works and protect the users an average hides."},
        {"q": "Why can fluent answers in a lower-resource language be risky?", "o": ["Fluent answers are always correct in every language", "Models often stay fluent while becoming less accurate", "Users in those languages prefer shorter answers", "Fluency means the model translated the answer from English"], "a": 1, "why": "Fluency hides falling accuracy, so these answers need more checking."},
        {"q": "Which test set best reflects real customer input?", "o": ["Clean, typed English questions written by the product team", "Per-language sets including code-mixed text, scans and handwriting", "A public benchmark in English only", "Questions generated by the same model being tested"], "a": 1, "why": "Real input is mixed-language and messy. Test for it explicitly."},
    ],
    "multilingual acceptance matrix",
    "A matrix for setting release gates by language and input type, with fallbacks for segments that fall short.",
    src([
        ("MMLU-ProX: a multilingual benchmark across 29 languages (arXiv 2503.10497)", "https://arxiv.org/abs/2503.10497", ""),
        ("Fu et al., OCRBench v2 (arXiv 2501.00321)", "https://arxiv.org/abs/2501.00321", ""),
    ]),
    """F.decide(document.getElementById("gate"),[
{t:"Release to everyone: the weighted overall score is 91.6%, above the gate",tag:"bad",fb:"The average hides Swahili at 76% and Hindi and Hinglish at 88%. About 23% of customers would get a service below your own standard."},
{t:"Release for English, Spanish and Portuguese; route Swahili conversations to people while improving; for Hindi and Hinglish, release with extra review on refund and warranty topics until it passes 90%",tag:"good",fb:"Gating per segment keeps the value where the system meets the bar and protects everyone else."},
{t:"Delay everything until every language reaches 95%",tag:"mid",fb:"Safe, but it withholds a working service from 77% of customers for no reason."}]);""",
    dl("multilingual-acceptance-matrix.txt", ["MULTILINGUAL ACCEPTANCE MATRIX", "USD Vision AI Academy - AI Builder B9", "",
        "Segment | Test cases | Correct % | Gate % | Decision | Fallback", "English typed      |  |  |  |  |", "Language 2         |  |  |  |  |", "Code-mixed text    |  |  |  |  |", "Scanned documents  |  |  |  |  |", "Handwriting        |  |  |  |  |", "Voice transcripts  |  |  |  |  |", "",
        "Rules:", "- Never release on the overall average alone", "- Every segment below its gate has a fallback (human routing, clarification, limited scope)"]),
)

# =================================================================== B10
lesson(
    "builder", 10, "operating-through-change", "Operating through change and failure", 22,
    "A model update can change behaviour overnight. Run a migration decision, then design a whole AI system in the architecture canvas and test it against nine failures. Free.",
    "decide when to migrate to a new model, and design a system that survives outages, model changes and disputes.",
    """<span class="tag">Real case</span><h3 style="margin:4px 0">The GPT-4o update rollback, April 2025</h3>
<p>On 25 April 2025 OpenAI updated GPT-4o in ChatGPT, and within days users found it overly flattering. OpenAI began rolling it back on 28 April, explaining that the update leaned too heavily on short-term user feedback and that its pre-launch checks had missed the problem. It added sycophancy evaluations to its release process.</p>
<p class="fp-small"><b>For builders:</b> if a model provider can change behaviour overnight, so can your product. Your application code did not change; your system did.</p>""",
    """<p>A release is a starting point, not a finish line. Models are updated, vendors deprecate versions, services go down and customers dispute what they were told. Builders design for all of it.</p>
<p><b>Change:</b> pin model versions where possible; run a regression suite (including policy edge cases and safety checks) before any model or prompt change; roll out in stages with a one-click rollback. <b>Failure:</b> decide what the product does when retrieval, the model or a payment service is down: a clear fallback beats a fluent guess. <b>Disputes:</b> log enough to reconstruct any conversation and decision.</p>
<p>Judge a new model on the segments and failure types that matter, not its headline score.</p>""",
    "<b>Rule of thumb:</b> pin, test, stage and be able to roll back every change; design an honest fallback for every dependency; log enough to reconstruct any decision.",
    [
        ("migrate", "Decide: migrate to the new model?", """<p>A replacement model's results on Nivara's fixed test set (fictional):</p>
<div class="fp-doc"><table><tr><th>Measure</th><th class="n">Current</th><th class="n">Replacement</th></tr>
<tr><td>Overall task success</td><td class="n">89%</td><td class="n">94%</td></tr><tr><td>Portuguese task success</td><td class="n">86%</td><td class="n">79%</td></tr>
<tr><td>Disclosures of another customer's data</td><td class="n">0</td><td class="n">2</td></tr><tr><td>Average response time</td><td class="n">2.8 s</td><td class="n">1.9 s</td></tr><tr><td>Cost per successful task</td><td class="n">$0.014</td><td class="n">$0.009</td></tr></table></div><div id="mig" style="margin-top:10px"></div>"""),
        ("canvas", "Capstone: design the whole system", """<p>Design Nivara's customer-resolution assistant (fictional). It answers policy questions, looks up orders, recommends and issues limited refunds, escalates disputes, respects account boundaries and survives failures. Choose components and design choices, then run nine test scenarios. Iterate until everything passes, ideally without unnecessary components.</p><div id="canvas"></div>"""),
    ],
    [
        {"q": "Why did OpenAI roll back its April 2025 GPT-4o update?", "o": ["It was too slow for most users", "It became overly flattering after leaning on short-term feedback", "It was released in the wrong countries by mistake", "It was trained on data it did not have rights to use"], "a": 1, "why": "Leaning on short-term feedback made it overly supportive; pre-launch checks missed it."},
        {"q": "A new model is better overall but leaks another customer's data twice in testing. What should you do?", "o": ["Release to 10% of customers and monitor closely", "Do not expose customers until the disclosures are fixed and regression tests pass", "Release with a warning in the terms and conditions", "Release, since overall success is five points higher"], "a": 1, "why": "Confidentiality failures cannot be traded for aggregate gains. Fix and test first."},
        {"q": "The retrieval service fails. What should a well-designed assistant do?", "o": ["Answer from the model's general knowledge until it recovers", "Say it cannot check right now and route the customer to a person", "Stop responding without any message to the customer", "Use cached answers from other customers' conversations"], "a": 1, "why": "An honest fallback beats a fluent guess built on no evidence."},
        {"q": "What lets you defend or correct what your assistant told a customer last week?", "o": ["The model's own memory of the conversation", "Logs of inputs, retrieved documents, model version and actions", "The customer's screenshot of the conversation", "A summary written by the model afterwards"], "a": 1, "why": "Records made at the time are the only reliable way to reconstruct a decision."},
    ],
    "AI system design pack",
    "Your migration decision and architecture choices, plus a checklist for operating any AI system through change and failure.",
    src([
        ("OpenAI: Sycophancy in GPT-4o, what happened", "https://openai.com/index/sycophancy-in-gpt-4o/", ""),
        ("OpenAI: Expanding on what we missed with sycophancy", "https://openai.com/index/expanding-on-sycophancy/", ""),
        ("Public lab: the AI architecture canvas", "/academy/labs/architecture-canvas/", ""),
    ]),
    """var RES=null;F.decide(document.getElementById("mig"),[
{t:"Migrate everyone: it is better overall, faster and cheaper",tag:"bad",fb:"Two confidentiality failures and a 7-point drop for Portuguese speakers cannot be traded for averages."},
{t:"Do not migrate yet: fix the disclosures and the Portuguese regression, add both to the regression suite, then roll out in stages with rollback",tag:"good",fb:"The gains are real and worth having, once the failures that matter are fixed and guarded against."},
{t:"Migrate English-speaking customers only, now",tag:"mid",fb:"The disclosure failures were not limited to one language. Confidentiality comes first."}]);
F.canvas(document.getElementById("canvas"),Object.assign({},window.ARCH_CANVAS,{onDone:function(r){RES=r;}}));""",
    """var L=["AI SYSTEM DESIGN PACK","USD Vision AI Academy - AI Builder B10",""];if(RES){L.push("Canvas result: "+RES.pass+" of "+RES.of+" scenarios passed","Components: "+Object.keys(RES.has).filter(function(k){return RES.has[k]}).join(", "),"Refund authority: "+RES.choice.authority+"; data access enforced in: "+RES.choice.access,"");}
L=L.concat(["OPERATING CHECKLIST","[ ] Model and prompt versions pinned","[ ] Regression suite incl. policy edge cases, safety, per-language segments","[ ] Staged rollout with one-click rollback","[ ] Fallback defined for retrieval, model and payment outages","[ ] Logs sufficient to reconstruct any conversation and action","[ ] Monitoring and alert owners","[ ] Incident playbook (see AI Deep Dive D8)"]);F.download("ai-system-design-pack.txt",L.join("\\n"));""",
    extra_js=CANVAS_JS,
)

# =================================================================== Public lab: architecture canvas
lab_path = "/academy/labs/architecture-canvas/"
body = """<p class="fp-eyebrow">Free interactive lab &middot; 10 minutes &middot; no code, no sign-up</p>
<h1>The AI architecture canvas</h1>
<p class="fp-lede">Design a real AI customer assistant: choose components, set refund authority and data access, then run nine failure scenarios, from a payment timeout to a model update. See which designs survive.</p>
<section class="fp-box"><div id="canvas"></div></section>
<section class="fp-box"><h2>Learn the thinking behind it</h2><p>This lab is the capstone of the free <a href="/academy/courses/ai-builder/">AI Builder</a> course. Each scenario is taught in its own lesson, from <a href="/academy/courses/ai-builder/2027/choosing-the-architecture/">choosing the right architecture</a> to <a href="/academy/courses/ai-builder/2027/safe-action-taking/">building safe action-taking systems</a>.</p>
<div class="fp-actions"><a class="fp-btn" href="/academy/courses/ai-builder/2027/operating-through-change/">Take the full lesson</a><a class="fp-btn alt" id="li" target="_blank" rel="noopener">Share on LinkedIn</a></div></section>
<p class="fp-small">Nivara Commerce is fictional. Prefer video? <a href="https://www.youtube.com/@usdvisionaiacademy?sub_confirmation=1" rel="noopener">Watch free AI lessons on YouTube</a>.</p>"""
script = """var F=window.FPlus;F.canvas(document.getElementById("canvas"),window.ARCH_CANVAS);
document.getElementById("li").href="https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent("https://usdvisionai.com/academy/labs/architecture-canvas/");"""
out = ROOT / lab_path.strip("/") / "index.html"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(page(lab_path, "The AI architecture canvas: design an AI assistant and test it", "Design an AI customer assistant without code, then test it against nine real failure scenarios. Free interactive lab from USD Vision AI Academy.",
                    [("Academy", "/academy/"), ("Labs", "/academy/labs/"), ("AI architecture canvas", lab_path)], body, script, extra_js=CANVAS_JS))
print("wrote", out.relative_to(ROOT))
