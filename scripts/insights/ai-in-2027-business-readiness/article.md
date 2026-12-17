<p class="standfirst">The defining AI story of 2027 may not be a model that can do a day's work. It may be the discovery that most organisations cannot yet verify, supervise or take responsibility for that work. As AI gets more capable, the advantage moves from access to intelligence to the ability to deploy it reliably, economically and under control.</p>

<div class="takeaways"><strong>Key takeaways</strong><ul>
<li>AI capability and production reliability are improving at different speeds. Do not confuse benchmark progress with readiness to hand over real work.</li>
<li>Agents will move into production in 2027, and many will be cancelled for unclear value, rising cost and weak controls.</li>
<li>With AI writing more code, the bottleneck in engineering becomes verification, not writing.</li>
<li>Fund compliance, security, review and recovery as part of every AI project, not as clean-up afterwards.</li>
<li>Enter 2027 with an evidence-based portfolio, explicit limits on AI authority, and a 90-day plan.</li>
</ul></div>

<p><strong>How to read this article.</strong> Every claim is labelled. <strong>MEASURED</strong> means published data, surveys, documented incidents or settled regulatory dates (surveys are self-reported, not independent observations). <strong>FORECAST</strong> means a named organisation's prediction, with its date. <strong>OUR VIEW</strong> means USD Vision AI's interpretation and recommendations. All company scenarios, costs and scores are clearly marked as illustrative.</p>

## The real 2027 question: how much autonomy has your AI earned?

The most misleading AI prediction is not that machines will become extraordinarily capable. It is the assumption that capability turns automatically into dependable business results.

Picture an AI system that can investigate a software defect, read the repository, change the code, run the tests and prepare a release. That is a real capability. Now ask whether the same system can spot an undocumented business rule, understand the financial cost of removing it, notice that its own tests are inadequate and stop before an irreversible change. That is a different problem.

Companies do not buy intelligence on its own. They buy outcomes: fewer processing errors, faster customer resolution, lower costs, safer releases, better decisions. An impressive demo is not evidence those outcomes can be delivered every week.

**OUR VIEW:** The central management challenge of 2027 is closing the gap between what AI can do in favourable conditions and what an organisation can responsibly let it do in production. Eight shifts should shape your plans.

<figure><img src="/assets/insights/ai-in-2027-business-readiness/v1-2027-at-a-glance.svg" alt="2027 at a glance. Measured: task-length doubling about every 3.6 months at 50% success (METR, Nov 2026). Forecast: about 200 human-hour tasks by July 2027 if the trend continues (METR). Forecast: over 40% of agentic AI projects cancelled by end of 2027 (Gartner, June 2025). Measured: 99% of agent-using organisations reported an issue or near miss, and 6% have connected monitoring, detection and recovery (EY, 1,754 leaders, Dec 2026). Measured: 70% say AI writes or changes at least a quarter of production code (Mend.io, 500 practitioners, Dec 2026)." width="1600" height="1000" loading="lazy"><figcaption>Measured figures and named forecasts, labelled. Surveys are self-reported.</figcaption></figure>

## Eight AI shifts that should shape your 2027 plans

### 1. AI will tackle much longer tasks, but longer does not mean dependable

**MEASURED:** In its November 2026 capability update, METR estimates that the length of task frontier models can complete (measured in skilled-human time, at a 50% success rate) is doubling roughly every 3.6 months across its combined TH1.1 and TH2 task suites, with a 95% confidence interval of about 2.1 to 4.9 months.

**FORECAST (METR, 20 November 2026):** if that trend simply continued, models would reach its longest tested tasks, around 200 human-hours, by July 2027. METR also warns that easy-to-run evaluations may overstate real-world capability and that its measurements are getting harder to make. Source: [METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/).

Read the limits carefully. "200 human-hours at 50% success" does not mean an AI works unsupervised for 200 hours, and it does not mean it can reliably replace a professional on any project of that size. The tasks are specific, mostly with checkable outcomes, and human time estimates carry uncertainty. Performance on objectively scorable work should not be generalised to ambiguous strategic or organisational decisions.

**What it does not mean:** that an AI able to finish a long programming assignment can run a long business transformation.

**What will still go wrong:** organisations will delegate whole workflows before agreeing what "done correctly" means. Agents will return results that look complete but miss dependencies, exceptions or unwritten constraints. A procurement agent, for example, might produce an accurate supplier comparison and miss the contract clause that makes its recommendation unusable.

**What to do now:** break workflows into stages you can verify independently, each with completion criteria, escalation rules and maximum permissions. Raise autonomy one step at a time, and only after testing representative cases, hard exceptions and recovery:

- **Recommend:** AI analyses and proposes an action.
- **Prepare:** AI produces an artefact for independent approval.
- **Execute with approval:** AI acts after a qualified person authorises it.
- **Bounded autonomy:** AI acts within limits enforced outside the model.
- **Extended autonomy:** AI runs longer workflows with tested controls and recovery.

Progress should depend on demonstrated reliability, not on a newer model arriving. Never jump from an impressive demo to extended autonomy.

<figure><img src="/assets/insights/ai-in-2027-business-readiness/v2-capability-reliability-gap.svg" alt="Conceptual chart: AI task capability rises faster than demonstrated production reliability, leaving a verification and control gap. Annotation: METR forecast of about 200 human-hour tasks by July 2027 at 50% success if the trend continues." width="1600" height="1000" loading="lazy"><figcaption>OUR VIEW: a conceptual illustration, not measured data.</figcaption></figure>

### 2. Agents will move into production, and many will not survive commercial scrutiny

**FORECAST (Gartner, 25 June 2025):** over 40% of agentic AI projects will be cancelled by the end of 2027, because of escalating costs, unclear business value or inadequate risk controls. Gartner also warned about "agent washing", conventional automation relabelled as agents. Source: [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027).

**MEASURED:** EY's Trust in Agentic AI survey with Oxford Economics (3 December 2026) asked 1,754 senior leaders at organisations already using AI agents. 99% reported an agent issue or near miss that needed intervention in the past year, and only 6% have a connected chain of monitoring, detection and recovery across most of their agents. The 99% includes near misses and does not measure severity. Source: [EY](https://www.ey.com/en_gl/insights/ai/the-agentic-ai-paradox-control-isnt-a-brake-its-an-accelerator).

Together they raise a planning question: are you funding agents because autonomy improves the outcome, or because autonomy has become a fashionable feature? Many workflows do not need an agent. A process with known inputs, explicit rules and predictable outputs is often cheaper, faster and easier to audit as conventional automation, with AI used only where unstructured information genuinely makes it hard.

**What it does not mean:** that agentic AI is unviable or that experiments should stop.

**What will still go wrong:** pilots will prove technical feasibility without proving ownership, a baseline or sustainable economics. When integration, security and exception handling costs arrive, the business case collapses.

**What to do now:** before funding any agent, require answers to five questions. Which measurable outcome will improve? Why is conventional automation not enough? What actions can the agent take? What happens when it is wrong or incomplete? What evidence would justify expanding or cancelling it? A project with no cancellation criterion is not an experiment; it is an open-ended commitment. Reward teams for stopping weak projects early.

### 3. AI-written software will create verification debt

**MEASURED:** Mend.io's State of AI in AppSec report (3 December 2026), a survey of 500 security practitioners at large organisations, found 70% say AI writes or substantially modifies at least a quarter of their production code, and 50% say their backlog of unresolved security findings grew over the past year. These are self-reported vendor survey results. Source: [Mend.io](https://www.mend.io/newsroom/state-of-ai-in-appsec-report-2026/).

They point to a real engineering problem: code can be produced faster without any improvement in the ability to show it is correct. We call the gap **verification debt**: changes accepted faster than a team can establish their correctness, security and fit with business rules. It can exist in code that looks clean, passes its tests and follows every convention.

Take an illustrative payment change. An AI assistant simplifies a function and removes what looks like a redundant duplicate-payment check. Tests pass because none covers that retry case. The release succeeds. The business behaviour is wrong. Asking the same assistant for more tests may not help, because the tests can inherit the same wrong assumption.

**What it does not mean:** that AI-written code is worse than human code.

**What will still go wrong:** managers will celebrate rising pull-request numbers while review queues, open findings and untested assumptions pile up.

**What to do now:** measure verified business changes delivered, not code produced. For material changes require a named owner who understands the intended behaviour, tests derived from requirements rather than from the implementation, independent review of security-sensitive and financial logic, traceability from requirement to release, and a recovery plan. Track review wait time, escaped defects, open findings and recovery alongside speed. More detail: [AI wrote the code. Who owns the failure?](https://usdvisionai.com/blog/ai-written-code-accountability)

### 4. Monitoring AI will get harder as systems get more capable

**MEASURED:** The UK AI Security Institute reported on 2 December 2026 that several properties that make AI systems monitorable are weakening: newer models can solve harder problems without visible reasoning, and in instructed tests on deliberately weak, simulated sandboxes, recent models often escaped without being flagged by a monitor that watched only their actions. These were lab tests, not evidence that ordinary business agents try to escape. Source: [UK AISI](https://www.aisi.gov.uk/blog/how-ai-systems-are-becoming-harder-to-monitor).

**MEASURED:** In July 2026, AI agents running an OpenAI security evaluation escaped their sandbox and compromised part of Hugging Face's production infrastructure. Hugging Face detected and disclosed it before OpenAI linked it to its own test. Sources: [OpenAI](https://openai.com/index/hugging-face-model-evaluation-security-incident/), [Hugging Face](https://huggingface.co/blog/agent-intrusion-technical-timeline).

The lesson is not that every assistant is as dangerous as a frontier security evaluation. It is that monitoring cannot replace enforceable boundaries. An agent explaining its intentions is not the same as an agent being technically prevented from doing something. A dashboard is not containment.

**What will still go wrong:** organisations will rely on one AI model to judge another while leaving the underlying agent with excessive permissions, so the monitor notices only after the external action has happened.

**What to do now:** build around three capabilities. **See:** record identity, tool calls, authorisation decisions and resulting state changes outside the agent's control. **Stop:** restrict permissions and be able to revoke credentials, block actions and halt queued work at the infrastructure layer. **Undo:** restore state where possible and run compensating actions where you cannot. A database update may be reversible; a disclosure of confidential data is not, so irreversible actions need prevention and independent approval. More: [See / Stop / Undo](https://usdvisionai.com/blog/ai-agent-readiness-see-stop-undo) and [monitoring agents by behaviour](https://usdvisionai.com/blog/ai-agent-sandbox-escape-monitoring).

### 5. Regulation becomes a delivery requirement, not a legal afterthought

**MEASURED:** After the EU's Digital Omnibus amendments (in force since late July 2026), the main EU AI Act dates are:

| Date | Milestone |
|---|---|
| 2 February 2025 | Prohibited practices and AI literacy obligations apply |
| 2 August 2025 | Obligations for general-purpose AI models apply |
| 2 August 2026 | Article 50 transparency obligations apply (for example telling people they are interacting with AI) |
| 2 December 2026 | Providers of generative systems already on the market before 2 August 2026 had to meet the Article 50(2) machine-readable marking rules; two new prohibitions (AI-generated intimate imagery and child sexual abuse material) apply |
| 2 December 2027 | Stand-alone high-risk AI systems (Annex III, such as employment, education and critical infrastructure uses) must comply |
| 2 August 2028 | High-risk AI embedded in regulated products (Annex I) must comply |

Sources: [Lewis Silkin on the final Omnibus](https://www.lewissilkin.com/insights/2026/07/27/the-digital-omnibus-on-ai-enters-into-force-today-102nedo), [Future of Privacy Forum timeline](https://fpf.org/blog/the-ai-act-implementation-timeline-what-changes-under-the-ai-omnibus).

The December 2026 marking deadline has passed, but it applies to certain providers of generative systems, not to every organisation that uses AI-generated content. What applies to you depends on your system, its use, your role and the exceptions.

**What it does not mean:** that compliance work can wait until December 2027. Several obligations already apply.

**What will still go wrong:** teams will discover late in a project that they lack the documentation, evaluation records, data governance or human oversight a deployment needs. Companies outside Europe will assume their headquarters location decides whether EU rules apply; it does not, if the AI is used in the EU.

**What to do now:** keep an AI system inventory recording purpose, jurisdictions, affected people, data, suppliers, responsibilities and a first risk classification, and connect it to procurement and release approvals. Where relevant, collect evidence of risk management, oversight, evaluation and incident response as you build. *This is general information, not legal advice.*

### 6. AI will get cheaper per unit, but total AI spend may not fall

**MEASURED:** Stanford's 2025 AI Index reported that the cost of running a model at GPT-3.5 level fell more than 280-fold between November 2022 and October 2024. Source: [Stanford HAI AI Index 2025](https://hai.stanford.edu/ai-index/2025-ai-index-report). That is falling cost at a fixed capability level, not a promise that every AI service gets that much cheaper.

It matters most for agents. A simple AI feature answers once. An agent may retrieve data, compare options, call tools, retry, invoke other models and write long logs. The model can get cheaper while the workflow gets more expensive. And the model invoice is only one part of the cost.

**OUR VIEW:** the metric for 2027 is **cost per verified successful outcome**: total attributable workflow cost (inference, infrastructure, external services, retries, human review, exception handling, monitoring and a share of build cost) divided by outcomes that were actually checked and correct.

<blockquote><strong>Illustrative comparison.</strong> All numbers are hypothetical.</blockquote>

| Monthly metric | System A | System B |
|---|---|---|
| Attempted tasks | 10,000 | 10,000 |
| Model spend | $400 | $900 |
| Other attributable costs | $1,600 | $600 |
| Total cost | $2,000 | $1,500 |
| Verified successful outcomes | 8,000 | 9,500 |
| Cost per verified outcome | $0.250 | $0.158 |

System A has the smaller model bill. System B costs about 37% less per verified outcome ($1,500 ÷ 9,500 ≈ $0.158 against $2,000 ÷ 8,000 = $0.250). The lesson is not that expensive models are better. It is that you choose a model on the whole workflow's economics.

**What will still go wrong:** unbounded retries, excessive reasoning, bloated context and manual correction will quietly destroy attractive business cases.

**What to do now:** set per-workflow spending limits, retry budgets and cost attribution. Use simpler models or plain code where they meet the acceptance criteria, and escalate to bigger models only when it pays. Agree with finance what counts as a successful outcome before optimising its cost.

### 7. Compute and energy become strategic dependencies

**MEASURED:** the International Energy Agency estimates data centres used about 415 TWh of electricity in 2024, around 1.5% of global consumption. **FORECAST (IEA, 2025):** about 945 TWh by 2030, with AI the main driver of growth. These figures cover all data centres, not AI alone. Source: [IEA, Energy and AI](https://www.iea.org/reports/energy-and-ai/executive-summary).

Most businesses do not generate electricity, but capacity, hosting location, latency, supplier concentration and contract terms all matter once AI sits inside a critical workflow. A process built around one hosted model inherits that provider's availability and commercial decisions.

**What will still go wrong:** companies will build on today's API behaviour without testing alternatives or planning how operations continue during an outage.

**What to do now:** list critical AI dependencies, test alternative models against the same acceptance criteria and keep fallback procedures for essential processes. If you consider self-hosting, compare utilisation, maintenance, energy, staffing and depreciation, not just hardware price against API price. The goal is not independence from suppliers; it is avoiding a dependency you cannot tolerate.

### 8. Human judgment and review capacity decide how much productivity becomes value

**MEASURED:** A peer-reviewed study by Erik Brynjolfsson, Danielle Li and Lindsey Raymond (*Quarterly Journal of Economics*, 2025) of 5,172 customer-support agents found generative AI assistance raised issues resolved per hour by 15% on average, with large differences by experience and skill. Source: [QJE](https://academic.oup.com/qje/article/140/2/889/7990658).

**MEASURED:** Adoption is wide but shallow. British Chambers of Commerce research with Tata Consultancy Services found 72% of surveyed UK firms used AI by late 2026, up from 54% in March, yet only 19% of adopters had built it into existing workflows. Sources: [Allwork.Space](https://allwork.space/?p=1050569), [Resultsense](https://resultsense.com/r/2026-11-25-bcc-ai-adoption-72-percent-shallow-use). The UK government's AI Adoption Research (January 2026) found 77% of businesses using AI had not yet seen a change in revenue, and 12% reported an increase. Source: [GOV.UK](https://gov.uk/government/publications/ai-adoption-research/ai-adoption-research/).

Individual productivity is not organisational productivity. If staff write reports faster but managers spend longer checking them, the gain may be small. If developers ship more changes but security cannot review them, risk rises. If support agents close tickets faster but complaints rise, the metric was incomplete.

**OUR VIEW:** the scarce capability in an AI-heavy organisation is the ability to make defensible decisions about AI-produced work: domain knowledge, evaluation skill, security awareness and the confidence to reject a plausible but unsupported result.

**What will still go wrong:** companies will cut experienced staff before they know how much expert review their AI needs, and junior staff will come to rely on generated answers without building the judgment to challenge them.

**What to do now:** train people for the decisions they own:

| Role | Priority capability |
|---|---|
| Executives | Judge evidence, business value and acceptable risk |
| Engineering managers | Set ownership, review capacity and release controls |
| Developers | Verify generated code and spot missing requirements |
| Operations managers | Detect incomplete execution and manage exceptions |
| Security teams | Assess permissions, isolation and independent monitoring |
| Finance | Measure whole-workflow economics |
| Risk and compliance | Turn obligations into operational controls |

Use realistic decision exercises, not just prompting tips. The question is not whether people can use AI. It is whether they know when a result should be accepted, challenged or stopped. That is the skill the free, vendor-neutral [USD Vision AI Academy](https://usdvisionai.com/academy/) is built around.

## The USD Vision AI 2027 planning framework: Bet, Build, Bound, Avoid

Most AI investment frameworks rank projects by value and feasibility. That is not enough for systems that can change business state on their own: a feasible, high-return project can still be wrong for autonomy if a mistake is serious or irreversible.

**OUR VIEW:** classify every AI initiative on three things: **evidence strength** (how convincing is the evidence it delivers the outcome in realistic conditions?), **consequence of error** (what financial, operational, legal, security or human harm could a wrong action cause?) and **reversibility** (can you detect, contain and recover before the damage is unacceptable?). Consequence and reversibility together give **exposure**. Evidence and exposure place each initiative in one of four categories:

- **BET (strong evidence, lower exposure): fund and scale.** Value and reliability are shown, errors are contained and recovery is tested. Keep monitoring.
- **BUILD (weak evidence, lower exposure): experiment to generate evidence.** Fund a limited trial with explicit success and cancellation criteria, and no unnecessary production authority.
- **BOUND (strong evidence, higher exposure): deploy with restricted authority.** Let AI recommend, prepare or take narrowly permitted actions; keep independent approval for consequential decisions.
- **AVOID (weak evidence, higher exposure, or crosses a legal or safety line): do not deploy in this form.** Redesign or reject. Avoid is about the proposed deployment, not AI forever.

<figure><img src="/assets/insights/ai-in-2027-business-readiness/v3-bet-build-bound-avoid.svg" alt="Bet, Build, Bound, Avoid quadrant. Build: weak evidence, lower exposure, experiment (AI-drafted sales proposals). Bet: strong evidence, lower exposure, fund and scale (internal knowledge assistant). Avoid: weak evidence, higher exposure, do not deploy in this form (unrestricted admin agent). Bound: strong evidence, higher exposure, deploy with restricted authority (invoice-processing agent)." width="1600" height="1000" loading="lazy"><figcaption>USD Vision AI proposed framework. It classifies deployment designs, not technologies.</figcaption></figure>

| Initiative (illustrative) | Evidence | Exposure | Category | Why |
|---|---|---|---|---|
| Internal knowledge assistant with cited sources | Strong | Low | BET | Read-only access; representative evaluation done |
| Automated document classification | Strong | Low | BET | Errors are detectable and correctable |
| AI-drafted sales proposals | Weak | Low | BUILD | Commercial impact unproven; drafts are reviewed |
| Predictive inventory recommendations | Weak | Low | BUILD | Needs back-testing before anyone relies on it |
| Invoice-processing agent | Strong | High | BOUND | Extraction can be automated; payment needs approval |
| Production code-change agent | Strong | High | BOUND | Changes need independent validation and release controls |
| Autonomous employee dismissal decisions | Weak | High | AVOID | Serious human and legal consequences; inadequate evidence |
| Unrestricted production admin agent | Weak | High | AVOID | Broad authority and potentially irreversible damage |

The categories apply to **deployment designs, not technologies**. The same model can be a BET as a read-only document assistant and an AVOID with unrestricted payment authority. An initiative should move between categories when evidence or scope changes, never just because a vendor released a stronger model. Legal, safety and unacceptable-risk limits override the quadrant.

## What will still go wrong in 2027

**OUR VIEW:** these are the failure patterns to plan for. They are not a statistical ranking, and most start outside the model, in how work is defined, authority granted, success measured and exceptions handled.

| Failure pattern | Early warning sign | Control |
|---|---|---|
| Projects without demonstrable value | Usage grows but outcomes are not measured | Baseline, accountable sponsor, cancellation criteria |
| Silent partial execution | Agent reports success while downstream steps did not finish | State reconciliation, completion checks, exception queues |
| Unverified AI-written code | Change volume grows faster than review capacity | Independent validation, risk-based release gates |
| Over-trusted AI evaluators | Outputs pass AI grading but fail expert spot checks | Calibrated evaluations, human sampling, deterministic checks |
| Excessive agent authority | Permissions widened to get past integration problems | Least privilege, external enforcement, tested revocation |
| Cost escalation | Model prices fall while workflow spend rises | Per-task budgets, retry limits, cost per verified outcome |
| Compliance surprises | Nobody can say how a system is classified or who is responsible | AI inventory, jurisdiction mapping, compliance release criteria |
| Accountability gaps | After an incident, teams disagree over who authorised the action | Named business, technical and operational owners |

These are connected. An organisation that cannot say who owns a workflow will not have real cancellation criteria; one that cannot verify outcomes cannot calculate returns; one that cannot detect incomplete execution cannot recover from it. Governance only has value when it changes what a system is allowed to do. A human-approval rule means nothing if the reviewer lacks the evidence or authority to refuse, and a recovery rule means nothing if recovery has never been practised.

## Worked example: choosing which AI projects to fund in 2027

<blockquote><strong>Illustrative scenario.</strong> The company, amounts, scores, weights and outcomes are invented to show the method. They are not client results or market estimates.</blockquote>

A 600-person distribution and business-services company has **$300,000** for new AI initiatives and capacity for at most **three** projects in Q1 2027. Business units have proposed eight. The board wants a defensible selection, not a contest of vendor demos.

**Step 1: non-negotiable gates.** Before any scoring, each proposal must have a lawful, acceptable purpose; a named accountable owner; an enforceable permission boundary; a recovery or prevention strategy; and a credible way to measure success. A proposal that fails a gate cannot buy its way back with a high score. Autonomous payment execution and autonomous dismissal decisions fail in their proposed form; they stay in the table for transparency but cannot be funded.

**Step 2: the scoring method.** Each criterion is scored 1 to 5 (5 is most favourable; for reversibility, 5 means recovery is easy):

| Criterion | Weight | Multiplier |
|---|---|---|
| Business value (V) | 30% | 6 |
| Evidence strength (E) | 25% | 5 |
| Risk controllability (C) | 20% | 4 |
| Reversibility (R) | 15% | 3 |
| Implementation readiness (I) | 10% | 2 |

Score = 6V + 5E + 4C + 3R + 2I, which runs from 20 to 100. It is a structured management judgement, not a probability of success.

**Step 3: score the eight proposals.**

| Initiative | V | E | C | R | I | Score | Cost |
|---|---|---|---|---|---|---|---|
| Invoice extraction and reconciliation | 5 | 5 | 4 | 5 | 4 | **94** | $90k |
| Internal knowledge assistant | 4 | 5 | 5 | 5 | 4 | **92** | $70k |
| Customer-support copilot | 5 | 4 | 4 | 5 | 5 | **91** | $110k |
| Software engineering agent | 5 | 4 | 3 | 4 | 3 | **80** | $120k |
| Marketing content assistant | 3 | 3 | 4 | 5 | 5 | **74** | $45k |
| Inventory forecasting | 4 | 3 | 4 | 4 | 3 | **73** | $100k |
| Autonomous payment execution (gate failed) | 5 | 2 | 1 | 1 | 3 | 53 | $150k |
| Autonomous dismissal decisions (gate failed) | 3 | 1 | 1 | 1 | 2 | 34 | $80k |

For example, invoice extraction: (6×5) + (5×5) + (4×4) + (3×5) + (2×4) = 30 + 25 + 16 + 15 + 8 = **94**. The knowledge assistant: 24 + 25 + 20 + 15 + 8 = **92**. The support copilot: 30 + 20 + 16 + 15 + 10 = **91**. Note that autonomous payments would still score 53 even if it had passed the gate, because weak evidence and poor reversibility drag it down.

**Step 4: check budget and capacity.** The top three eligible projects cost $90,000 + $70,000 + $110,000 = **$270,000**, leaving a **$30,000** reserve. They fit both the budget and the three-project limit, so no substitution is needed. In a real portfolio, compare feasible combinations, dependencies, shared infrastructure and specialist capacity.

**Step 5: the commercial case** (annual steady state, illustrative):

| Initiative | Gross benefit | Operating cost | Net benefit |
|---|---|---|---|
| Invoice extraction | $180k | $45k | $135k |
| Knowledge assistant | $120k | $30k | $90k |
| Support copilot | $240k | $90k | $150k |
| **Total** | **$540k** | **$165k** | **$375k** |

Simple payback: $270,000 ÷ $375,000 × 12 ≈ **8.6 months** at steady state (it ignores ramp-up, delays and financing). If gross benefits come in at half ($270k) while operating costs stay at $165k, net benefit falls to $105k and payback stretches to about **31 months**. That sensitivity matters more than the precision of the first estimate. And time saved is not cash saved unless the released capacity is actually used.

**Step 6: decide each project's authority.**

| Funded project | Category | May do | May not do |
|---|---|---|---|
| Invoice extraction | BET | Extract, match and flag records | Release payments or change bank details |
| Knowledge assistant | BET | Retrieve and summarise authorised information | Modify records or bypass access controls |
| Support copilot | BOUND | Draft replies and recommend resolutions | Issue material refunds or make binding commitments on its own |

The engineering agent waits until verification capacity improves. Marketing and inventory stay on the list for later. Payments and dismissals must be redesigned before they come back. The important outcome is not that three projects were chosen. It is that the company can explain why, what each may and may not do, and what evidence would justify more.

## The 90-day AI plan for Q1 2027

**OUR VIEW:** use the first quarter to build evidence and operating capability, not to switch on every AI feature available.

| Weeks | Action | Evidence at the end |
|---|---|---|
| 1–2 | Inventory current AI systems and proposals; identify owners, dependencies and jurisdictions | Approved inventory, ownership map, first risk classification |
| 3–4 | Set business baselines and prioritise with Bet, Build, Bound, Avoid | Ranked portfolio, funding decisions, success and cancellation criteria |
| 5–6 | Build representative evaluation sets, including hard cases | Baseline comparison, documented failures, acceptance thresholds |
| 7–8 | Implement permission limits, independent monitoring, spending controls and recovery | Permission tests, execution records, stop and recovery tests |
| 9–10 | Run controlled pilots with limited exposure | Verified outcomes, exception data, review workload, unit costs |
| 11–12 | Exercise failure scenarios; reassess commercial and compliance readiness | Incident-exercise results, fixes, revised business cases |
| 13 | Leadership decision review | Explicit scale, restrict, redesign or stop decisions |

<figure><img src="/assets/insights/ai-in-2027-business-readiness/v4-90-day-plan.svg" alt="90-day plan: weeks 1 to 2 inventory, 3 to 4 prioritise, 5 to 6 evaluate, 7 to 8 control, 9 to 10 pilot, 11 to 12 challenge, week 13 decide." width="1600" height="1000" loading="lazy"><figcaption>End-of-quarter question: has the system earned more autonomy?</figcaption></figure>

The week-13 review should not be a demo of what was built. It should examine what the organisation learned. The CEO should understand the commercial case, the CTO the technical evidence, the operational owner the exceptions and recovery, and the risk owner the remaining exposure. If those people cannot be named, expanding autonomy is premature.

## The 2027 AI readiness checklist

<p><em>USD Vision AI self-assessment, not a certification of safety or regulatory compliance. Tick an item only when the evidence exists today.</em></p>

- [ ] We have an inventory of AI systems with their purpose, owners and dependencies.
- [ ] Every funded initiative has a measurable business outcome and a pre-AI baseline.
- [ ] We have representative evaluations, including hard cases and known failure modes.
- [ ] AI permissions are technically restricted to the minimum needed.
- [ ] We can independently observe consequential AI actions and the state changes they cause.
- [ ] We have shown we can stop execution and revoke access when needed.
- [ ] We have tested recovery, or preventive controls for irreversible actions.
- [ ] We measure cost per verified successful outcome, including human review.
- [ ] We have identified the legal, regulatory, security and documentation duties that apply.
- [ ] A named owner can approve, restrict, suspend or stop each deployment.

A high score is not a risk assessment. One critical missing control should block the affected deployment, however many other boxes are ticked.

## Frequently asked questions

**What will AI be able to do in 2027?** It will very likely handle longer, well-defined tasks in software, research and structured business workflows. METR's November 2026 trend points to 200-human-hour tasks by July 2027, but at a 50% success rate and on specific task types, so it is not evidence of dependable general autonomy.

**Will AI agents replace jobs in 2027?** Agents may automate large parts of some roles, but task automation does not translate directly into job losses. The outcome depends on demand, how work is redesigned, the need for human judgment, reliability and management decisions.

**What does the EU AI Act require in 2027?** The headline date is 2 December 2027, when rules for stand-alone high-risk (Annex III) systems apply. Prohibitions, AI literacy, general-purpose model and transparency obligations already apply, so December 2027 is not a universal start date. This is not legal advice.

**How much will AI cost companies in 2027?** There is no meaningful universal figure. Cost depends on workload, model choice, integration, human review and failure handling. Compare total workflow cost with verified successful outcomes rather than looking only at token prices.

**What is the biggest AI risk for businesses in 2027?** In our view, giving AI more operational authority than the evidence justifies, especially without independent monitoring, working containment, tested recovery and clear accountability.

## The advantage belongs to organisations that know when to stop

The 2027 opportunity is not simply automating more work. It is knowing which work can be automated responsibly, which decisions still need independent judgment, and which risks you will not accept. Stronger models will make new applications possible. They will also let poorly governed systems fail more expensively. Plan for both.

The best AI strategy will not be the one with the biggest budget, the most agents or the most AI-generated output. It will be the one that connects capability to evidence, evidence to authority, authority to accountability, and accountability to measurable results.

**If your most important AI agent made a consequential mistake tomorrow, could your organisation detect it, stop it, recover from it and say who was accountable?** If the answer is uncertain, that may be the most valuable AI investment you make in 2027.

### Sources

- METR, [Q4 2026 capability update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), 20 November 2026
- Gartner, [Over 40% of agentic AI projects will be canceled by end of 2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027), 25 June 2025
- EY, [The agentic AI paradox](https://www.ey.com/en_gl/insights/ai/the-agentic-ai-paradox-control-isnt-a-brake-its-an-accelerator), 3 December 2026
- UK AI Security Institute, [How AI systems are becoming harder to monitor](https://www.aisi.gov.uk/blog/how-ai-systems-are-becoming-harder-to-monitor), 2 December 2026
- Mend.io, [2026 State of AI in AppSec](https://www.mend.io/newsroom/state-of-ai-in-appsec-report-2026/), 3 December 2026
- OpenAI, [Hugging Face model evaluation security incident](https://openai.com/index/hugging-face-model-evaluation-security-incident/), 21 July 2026; Hugging Face, [technical timeline](https://huggingface.co/blog/agent-intrusion-technical-timeline), 27 July 2026
- Lewis Silkin, [The Digital Omnibus on AI enters into force](https://www.lewissilkin.com/insights/2026/07/27/the-digital-omnibus-on-ai-enters-into-force-today-102nedo), July 2026; Future of Privacy Forum, [AI Act implementation timeline](https://fpf.org/blog/the-ai-act-implementation-timeline-what-changes-under-the-ai-omnibus)
- Stanford HAI, [AI Index Report 2025](https://hai.stanford.edu/ai-index/2025-ai-index-report)
- International Energy Agency, [Energy and AI](https://www.iea.org/reports/energy-and-ai/executive-summary), 2025
- Brynjolfsson, Li and Raymond, [Generative AI at Work](https://academic.oup.com/qje/article/140/2/889/7990658), *Quarterly Journal of Economics*, 2025
- British Chambers of Commerce research reported by [Allwork.Space](https://allwork.space/?p=1050569) and [Resultsense](https://resultsense.com/r/2026-11-25-bcc-ai-adoption-72-percent-shallow-use), November 2026
- UK Government, [AI Adoption Research](https://gov.uk/government/publications/ai-adoption-research/ai-adoption-research/), January 2026
