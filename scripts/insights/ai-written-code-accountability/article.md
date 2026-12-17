<p class="standfirst">AI has changed the economics of writing software. It has not changed who answers for what reaches production. As code generation speeds up, engineering leaders have to redesign how they assign ownership, verify behaviour and approve releases, because a human approval only means something when that human had enough evidence to decide.</p>

<div class="takeaways"><strong>Key takeaways</strong><ul>
<li>AI does not remove engineering accountability. It moves where accountability has to be designed in and how it is demonstrated.</li>
<li>Recent industry surveys suggest that verification and security work is struggling to keep pace with AI-assisted development.</li>
<li>Every consequential change should carry a named owner, a risk class, evidence about the behaviour it removes, a release method and a recovery plan.</li>
<li>Measure verified, safely delivered changes and production outcomes, not code volume.</li>
</ul></div>

## 1. The tests passed. The ledger was wrong.

<p><em>Fictional scenario. No real organisation, incident or AI coding tool is represented.</em></p>

A developer uses an AI coding assistant to refactor a payment-confirmation service. Years of repeated conditionals, defensive checks and exception branches have made it hard to follow. The AI proposes a cleaner version: it consolidates the logic, simplifies the control flow and, along the way, removes the check that stops an already-processed payment confirmation from being applied again.

The generated pull request description says: *"Refactored payment-confirmation handling to improve readability and maintainability. Existing functionality preserved."* The test suite passes. A senior engineer approves it with two words: *"Much cleaner."*

The payment provider delivers messages at least once, so the same confirmation can occasionally arrive twice. The old code handled that. The new code does not. Duplicate confirmations start creating duplicate ledger entries. The service stays up, response times look fine and infrastructure monitoring shows nothing unusual. Finance finds the problem during reconciliation.

Engineering rolls back. But the rollback does not remove the wrong ledger entries already written. Finance and engineering now have to find every affected transaction, rebuild the correct balances and repair the damage.

The incident review begins. Who is accountable? The developer who accepted the code? The reviewer who approved it? The service owner who never wrote down a critical business rule? The leadership team that pushed for faster delivery without adding verification capacity? The vendor whose model proposed the change?

There is no single name. The AI wrote the defective code, but the organisation designed the process that turned it into approved production behaviour. That is where accountability has to start.

The scenario's technical premise is realistic. Payment integrations must expect repeated events; [Stripe's webhook documentation](https://docs.stripe.com/webhooks#handle-duplicate-events), for example, tells developers to handle duplicate events. It is not evidence that AI-written code is especially prone to this bug. A human could make exactly the same mistake. What AI changes is the volume of proposed changes, how easily a convincing explanation comes with them, and how far the person accepting the code can be from the reasoning behind it.

## 2. What the data says, and what it doesn't

On 3 December 2026, Mend.io published its 2026 State of AI in AppSec report, based on a survey of 500 security practitioners at large organisations:

- **70%** say AI writes or substantially modifies at least a quarter of their production code.
- **84%** say code production has increased since adopting AI development tools, and **77%** report more security findings.
- **83%** say their ability to close findings has improved, yet **50%** say their backlog of unresolved findings grew over the past year.
- Organisations whose backlog shrank fix **44%** of critical vulnerabilities within 24 hours, against **24%** for those whose backlog grew.

Sources: [Mend.io press release](https://www.mend.io/newsroom/state-of-ai-in-appsec-report-2026/) and [report page](https://www.mend.io/resources/research-reports/state-of-ai-in-appsec/).

Two other 2026 surveys point the same way. Qodo's survey of 500 US enterprise IT engineers and leaders, run by Censuswide in March 2026, found that **89%** of organisations had experienced at least one AI-related production incident, and the most common review complaint (30%) was AI code that looks correct but contains subtle bugs or invented logic ([Qodo](https://www.qodo.ai/blog/ai-coding-paradox-report/)). Sauce Labs and Wakefield Research surveyed 400 US executives and engineering leaders and found that **80%** of organisations deploying AI-generated code had traced a production incident back to it ([Sauce Labs](https://saucelabs.com/resources/report/the-enterprise-ai-code-verification-crisis)).

<figure><img src="/assets/insights/ai-written-code-accountability/v1-ai-code-gap.svg" alt="The AI code gap. 70% say AI writes or substantially modifies at least a quarter of production code (Mend.io, 500 security practitioners, December 2026). 50% say their security backlog grew (Mend.io). 89% of organisations had at least one AI-related production incident (Qodo and Censuswide, 500 US engineers and leaders, March 2026). 80% traced a production incident to AI-generated code (Sauce Labs and Wakefield, 400 US executives and leaders, July 2026). Separate vendor surveys, not comparable rates." width="1600" height="1000" loading="lazy"><figcaption>Three separate vendor-commissioned surveys. Read them as warning signals, not comparable incident rates.</figcaption></figure>

**Read these as warning signals, not incident rates.** All three were commissioned or published by vendors that sell into this problem. Their samples, definitions and methods differ, so they should not be combined or compared directly. None tells you the probability that a given AI-written change causes an incident, and none shows AI code is worse than human code. An organisation that ships more AI code has more exposure, so it is more likely to report an incident; better scanning can raise findings without code getting worse.

They do raise a fair question. If you increase software output faster than your capacity to verify and maintain it, where does the extra work go? It does not disappear. It piles up in review queues, unresolved findings, operational complexity and future maintenance.

## 3. The real bottleneck is verification capacity

A delivery pipeline has several separate capacities: to write code, to understand changes, to test behaviour, to deploy safely and to recover from failure. AI can raise the first without raising the others.

The gap creates what we call **verification debt**: changes whose correctness, security or operational effects have not been checked to a level that matches their risk. It is different from technical debt. Technical debt is a known compromise in how something is built. Verification debt is uncertainty about whether it does what it should at all. A change can look clean, follow every standard and still carry a lot of verification debt. The payment refactor was not badly structured. Nobody showed that the behaviour that mattered was preserved.

So distinguish three things:

- **Generated code:** written by a person or an AI.
- **Verified change:** backed by behavioural and security evidence that fits its risk.
- **Safely delivered change:** verified, then released with exposure limits and a way to recover.

Only the last one is finished work. Counting lines generated, pull requests merged or development speed without looking at verification capacity rewards the wrong behaviour. A team that produces more changes than it can meaningfully review has not necessarily become more productive. It may just have pushed the work downstream.

**Measure the queue, not just the throughput.** Track the age and risk of pending reviews, unresolved security findings, review exceptions and defects that escape to production. A growing queue of high-risk changes matters more than a jump in low-risk output. The fix may be better automated checks, domain-specific tests, smaller changes or less work in parallel. The aim is not to slow everything down. It is to make sure extra writing capacity turns into reliable delivery rather than accumulated uncertainty.

## 4. Who is accountable for what?

Accountability breaks down when everyone assumes someone else owns the important decision. The developer assumes the reviewer will catch defects. The reviewer assumes the tests cover the behaviour. The service owner assumes the platform enforces the controls. Leadership assumes that requiring an approval moves responsibility to whoever clicks it. Each assumption is reasonable alone. Together they leave a gap.

We separate responsibility for implementation, verification, system ownership, enforcement and organisational capacity:

| Role | What they own | Evidence they did it | Common failure |
|---|---|---|---|
| Developer who prompts or accepts the code | Understanding the change, validating its behaviour, flagging uncertainty | Accurate description, relevant tests, written assumptions and risks | Accepts plausible code without understanding its consequences |
| Reviewer | Independent evaluation within the agreed scope | Evidence-based comments, invariants checked, concerns resolved on record | Approves on readability, the generated summary or green CI alone |
| Tech lead or service owner | System invariants, risk class, domain knowledge, release suitability | Maintained service contracts, risk decision, release criteria | Critical business rules exist only as undocumented code |
| Platform and AppSec team | Enforceable delivery policies, security controls, trustworthy pipelines | Tested pipeline gates, policy logs, protected environments, exception records | Treats having a scanner or an approval rule as proof it works |
| Engineering leadership | Staffing, review capacity, incentives, risk tolerance, escalation | Capacity plans, quality measures, funded remediation, recorded risk decisions | Rewards volume while leaving no time for real verification |
| Tool vendor | Product security, documented capabilities, agreed service obligations | Documentation, security disclosures, release notes, contract terms | Limitations or security-relevant behaviour poorly communicated |

This is an operational model, not a statement about legal liability, and nothing here is legal advice. A vendor's responsibility depends on its product and contract, and vendor defects should be investigated rather than assuming every failure belongs to the adopting team. But vendor involvement does not remove your need to own your own release decision.

**Separate accountability from blame.** Assigning ownership is not about finding someone to punish afterwards. It is about making sure important decisions have an owner beforehand. Google's [SRE guidance on postmortem culture](https://sre.google/sre-book/postmortem-culture/) focuses on contributing conditions and system fixes rather than individual blame, and that still applies. An incident review should establish what evidence existed, which controls were expected to work, why they failed and what pressures shaped the release. A developer who reasonably followed a weak process should not become the substitute for fixing it. Equally, a blameless review should not end with ownerless actions. Learning needs named commitments.

## 5. The Change Passport: accountability attached to the change

We propose a framework called **the Change Passport**: every consequential change carries a structured record of the evidence and decisions needed to release it. It applies to human-written changes too, because risk does not depend only on who or what wrote the code. It lives in the pull request and links to the deployed artifact, not in a separate document nobody reads.

| Field | What it records | Accepted when |
|---|---|---|
| 1. Change owner | The named engineer accountable for understanding and validating the change | The owner can explain the change and its key assumptions |
| 2. Risk class | Systems touched, business consequences, security boundaries, blast radius | It reflects actual behaviour, not how small the diff looks |
| 3. Behaviour removed | Checks, validations, error handling or guarantees removed or altered | Every material deletion is explained and backed by evidence |
| 4. Behavioural evidence | Tests, replays, contract checks or other proof of intended behaviour | The evidence covers the identified business and security invariants |
| 5. Release method | Stages, exposure limits, monitoring, promotion conditions | The release matches the consequences of failure |
| 6. Rollback limitations | Effects that reverting the code will not undo | Recovery or remediation covers those effects |
| 7. Stop authority | The role allowed to suspend the release or disable the behaviour | Containment is technically possible and has been tested |

<figure><img src="/assets/insights/ai-written-code-accountability/v2-change-passport.svg" alt="The Change Passport: 1 change owner, 2 risk class, 3 behaviour removed (highlighted), 4 behavioural evidence, 5 release method, 6 rollback limitations, 7 stop authority. Bind it to the reviewed commit and deployed artifact." width="1600" height="1000" loading="lazy"><figcaption>USD Vision AI proposed framework. Approval without evidence is not accountability.</figcaption></figure>

The most important field is probably the least familiar: **behaviour removed**. Pull request descriptions usually explain what is added: a feature, an improvement, complexity removed. A critical change should also say which guarantees are disappearing. A deleted conditional may be an obsolete workaround. It may also be the only protection against a rare but expensive event. Evidence has to decide which.

**What the passport would have shown.** For the payment refactor, the first submission might read: owner, payment service developer; risk class, financial state change; behaviour removed, duplicate-message guard; evidence, existing tests pass but duplicate delivery is not tested; release method, standard deployment; rollback limitations, not assessed; stop authority, payments on-call. That passport is incomplete, and a filled-in form is not a reason to approve. The missing evidence should block release until the duplicate guard is restored or replaced, a test proves the rule, the release is bounded and a reconciliation procedure exists.

**Bind the passport to the artifact.** It should name the exact reviewed commit and the artifact deployed. If an AI agent changes the code afterwards, earlier test results and approvals should not carry over automatically. Otherwise you approved one implementation and shipped another.

**Avoid AI-generated compliance theatre.** AI can help fill in a passport: summarise the change, suggest invariants, propose test cases. But an AI-written statement is not independent evidence. A claim that behaviour is preserved must link to real results, and an automatic risk class must be checked against the resources and operations actually touched. The passport's value is the evidence in it, not the quality of its prose.

## 6. Not every AI-assisted change deserves the same review

Maximum review on every change creates friction. Minimum review on every change creates risk. Review effort should follow the consequences of getting it wrong. We propose four tiers:

| Tier | Examples | Review | Tests | Release |
|---|---|---|---|---|
| T1: Low impact | Documentation, formatting, isolated cosmetic changes | Standard peer review or approved low-risk policy | Linting, docs or visual checks | Standard automated deployment |
| T2: Functional | Internal business logic, ordinary service behaviour, calculations without material financial impact | Independent engineer with explicit behavioural assessment | Unit, integration, boundary and regression tests | Staged rollout or feature flag |
| T3: Critical state | Payments, ledgers, customer records, irreversible workflows, data migrations | Domain owner plus independent technical approval | Business invariants, concurrency, retries, replay, failure paths, recovery | Shadow evaluation where feasible, bounded canary, monitored promotion |
| T4: Trust boundary | Authentication, authorisation, tenant isolation, cryptography, privileged infrastructure, deploy permissions | Security or infrastructure specialist plus system owner | Negative authorisation, threat-specific, isolation and recovery tests | Protected staged rollout with explicit security criteria |

<figure><img src="/assets/insights/ai-written-code-accountability/v3-risk-tiers.svg" alt="Four risk tiers. T1 low impact: docs and cosmetic changes, standard review and deploy. T2 functional: internal logic, independent engineer, unit and regression tests, staged rollout. T3 critical state: payments, ledgers, customer records, domain owner plus independent review, invariant, retry and recovery tests, shadow mode and bounded canary. T4 trust boundary: auth, tenant isolation, privileged infrastructure, security specialist plus system owner, negative security and isolation tests, protected staged rollout." width="1600" height="1000" loading="lazy"><figcaption>Classify by impact, not by lines of code or AI authorship.</figcaption></figure>

These are proposed tiers, not an industry standard. A change that spans tiers inherits the requirements of each; security and financial controls are not interchangeable. And a cosmetic-looking change can be high risk. Changing a button label is low impact. Changing when that button is enabled in a payment flow can change when money moves. A small configuration change can quietly widen production permissions. Classify by the business state a change can modify, the trust boundaries it can alter, the consequences of getting it wrong and how reversible those consequences are.

**Do not classify by AI authorship.** The share of a diff written by AI tells you little about risk. A mostly generated documentation change needs little review; a hand-written authorisation change needs a specialist. Provenance is useful for investigation, but controls should work even when you do not know who wrote what. The goal is safe delivery, not a second approval bureaucracy for every AI-assisted line.

## 7. The economics of stronger review

<blockquote><strong>Illustrative worked example.</strong> Every defect rate, cost and saving below is invented to show the method. None is industry data or a USD Vision AI client result.</blockquote>

A team ships **400** AI-assisted changes a month. **20%** touch money paths. It is considering extra domain review and targeted behavioural tests for those changes only. Assume the money-path incident escape rate is **5%** today and would fall to **2%** with tiered review (a hypothetical outcome, not a proven effect), that the extra review takes **45 minutes** per change, engineering costs **₹2,000 an hour**, and each escaped incident costs **₹1,00,000** on average.

**Step 1: the high-risk population.** 400 × 20% = **80** money-path changes a month. Everything else keeps its current review.

**Step 2: today's expected incident cost.** 80 × 5% = **4** incidents a month; 4 × ₹1,00,000 = **₹4,00,000**.

**Step 3: the extra review cost.** 80 × 45 minutes = 3,600 minutes = **60 hours**; 60 × ₹2,000 = **₹1,20,000**. Those 60 hours have to come from somewhere, and leadership has to allocate them explicitly.

**Step 4: residual incident cost.** 80 × 2% = **1.6** expected incidents a month (a long-run average); 1.6 × ₹1,00,000 = **₹1,60,000**.

**Step 5: compare.**

| Monthly cost | Standard review | Risk-tiered review |
|---|---|---|
| Expected escaped incidents | 4.0 | 1.6 |
| Expected incident cost | ₹4,00,000 | ₹1,60,000 |
| Extra review cost | ₹0 | ₹1,20,000 |
| **Total modelled cost** | **₹4,00,000** | **₹2,80,000** |

That is **₹1,20,000 less a month, a 30% reduction** in modelled cost. It leaves out existing review costs (unchanged in both cases), tooling, release delays and the work that gets postponed.

**Step 6: break-even.** The extra review costs ₹1,20,000 and each prevented incident saves ₹1,00,000, so it must prevent **1.2** incidents a month. Across 80 changes that is a 1.5-point drop, so the escape rate must fall from 5% to **3.5% or lower**. Put another way, if it prevents 2.4 incidents a month, it pays off as long as each incident costs more than **₹50,000**.

| Escape rate after review | Expected incident cost | Extra review cost | Net monthly benefit |
|---|---|---|---|
| 1% | ₹80,000 | ₹1,20,000 | ₹2,00,000 |
| 2% | ₹1,60,000 | ₹1,20,000 | ₹1,20,000 |
| 3% | ₹2,40,000 | ₹1,20,000 | ₹40,000 |
| 3.5% | ₹2,80,000 | ₹1,20,000 | ₹0 |
| 4% | ₹3,20,000 | ₹1,20,000 | −₹40,000 |
| 5% | ₹4,00,000 | ₹1,20,000 | −₹1,20,000 |

The lesson cuts both ways. More review is not automatically better engineering: if it does not catch more defects or reduce their consequences, it just costs more, so measure whether your review works. But a break-even calculation is not permission to accept unacceptable security, privacy or financial-integrity risk. Some controls are necessary whatever their short-term return. Treat the model as a capacity-planning aid, not a risk-acceptance tool.

## 8. Reviewing AI-written code: eight checks that catch what tests miss

Passing tests prove the code satisfied the assertions that ran. They do not prove every important behaviour was checked. These checks matter most when an AI-assisted change touches an existing critical system.

<figure><img src="/assets/insights/ai-written-code-accountability/v4-eight-review-checks.svg" alt="Eight checks before approving AI-written code: read deletions first, verify the description, check retries and idempotency, inspect error paths, review config and dependencies, verify unfamiliar APIs, read the assertions, ask what rollback cannot undo." width="1600" height="1000" loading="lazy"><figcaption>Passing tests are evidence, not proof of correctness.</figcaption></figure>

1. **Read deletions before additions.** Look first at removed conditions, validations, permission checks and error branches, and ask what each one protected. In the payment example, the deleted duplicate check mattered more than the cleaner code that replaced it. Fewer lines is not less risk.
2. **Treat the description as a claim.** An AI-written pull request description can be clear, persuasive and wrong. If it says behaviour is unchanged, find the evidence. Compare it with the diff, the requirements and downstream contracts. Review the code, not the confidence of its explanation.
3. **Check idempotency, retries and concurrency.** What happens when the same request arrives twice, two workers run at once, or a downstream call succeeds but its acknowledgement is lost? Test the resulting business state, not just the API response. Where it matters, enforce the rule with a database constraint or transaction, not only an `if` statement.
4. **Inspect error paths and partial failures.** A refactor can keep the happy path intact while changing what happens on timeouts, missing dependencies, bad input or half-finished multi-step operations. Check whether errors are propagated, retried, swallowed or turned into false success, and whether a partial run leaves a recoverable state.
5. **Review configuration and dependencies.** Look at lockfiles, infrastructure definitions, environment variables, feature flags and permissions, not only the main source files. Generated code can bring in a new dependency or configuration change with operational effects well beyond the diff.
6. **Verify unfamiliar APIs against the docs.** Compiling proves a function exists, not that it behaves as assumed. Check transactional, ordering and error semantics against authoritative documentation.
7. **Read the assertions, not the test count.** AI can write the code and the tests from the same wrong understanding, so the tests agree with the code and both miss the real rule. For critical behaviour, derive expected outcomes from the requirements or domain knowledge. Deliberately break the behaviour and confirm the test fails.
8. **Ask what rollback cannot undo.** List the database writes, external transactions, published messages and permission changes that survive a revert. Decide whether recovery needs reconciliation, compensating actions or manual work, and who owns it. The release decision is not complete until you know what remains after the old version is restored.

## 9. Release practices must reflect irreversible consequences

Review and testing reduce uncertainty; they do not remove it. Releases should limit the cost of being wrong.

**Shadow mode.** Where feasible, run the new code on real inputs without letting it write anything, and compare what it would have done with the current system or an independent expected result. For the payment service, the shadow version proposes ledger changes without applying them, and differences are investigated before it gets write authority. It must be properly isolated so it cannot send notifications, start transactions or touch shared state. And matching the old code is not proof of correctness if the old code is wrong, so you need an independent reference.

**Canary releases.** A canary sends a bounded slice of production to the new version before wider rollout; Google's [SRE Workbook on canarying](https://sre.google/workbook/canarying-releases/) describes using that partial deployment to decide whether to continue. For financial changes, infrastructure health is not enough. Watch business outcomes: duplicate suppression, ledger reconciliation differences, unexpected state transitions and transaction failure patterns. A healthy service can still produce wrong money. Promotion criteria should include the invariants named in the Change Passport.

**Bound the exposure, not just the traffic.** 5% of traffic is not 5% of the risk if that slice includes high-value transactions or irreversible actions. Set limits in business units, such as transaction value, accounts affected, sensitive records or privileged operations, and pause the release when the budget is reached, even if infrastructure metrics look healthy.

**Rollback and recovery are different capabilities.** Rollback restores the previous software. Recovery restores an acceptable business state. In the payment example, rolling back stops new duplicates but does not fix the ledger. The recovery procedure must find the affected transactions and apply auditable corrections, and it should be designed and rehearsed before a consequential release, not invented during the incident.

## 10. Human approval must be a real engineering control

An approval records a decision. It does not prove the decision was informed. Large generated diffs, competing deadlines, unfamiliar domains and persuasive automated descriptions can make approval superficial even for experienced reviewers. Demanding more vigilance while leaving those conditions in place will not fix it.

Leadership has to design an environment where independent judgment is possible: smaller changes, protected time for critical reviews, access to domain experts and explicit authority to reject changes that lack evidence. A reviewer should be able to say "I can't establish this is correct from what I have", and that answer should trigger more verification or a revised change, not pressure to approve.

**Measure whether review works.** Useful measures include high-risk changes released without the required evidence; review exceptions and why they were granted; incidents caused by missed behavioural requirements; how often reviewers catch known defects in controlled exercises; review queue age by risk tier; and time to contain and recover from escaped defects. Review duration is useful context but a poor target. A long review is not necessarily thorough, and a short one is not necessarily careless. Judge the quality of the decisions and the evidence.

## 11. A 30-day plan

Start with one critical service, not an organisation-wide policy.

| Days | Action | Evidence at the end |
|---|---|---|
| 1–5 | Inventory critical services, code-generation workflows, review ownership and existing delivery controls | Service ownership register and a first verification-capacity assessment |
| 6–10 | Define risk tiers and write down the key business and security invariants for the pilot service | Approved classification rules and an invariant register |
| 11–15 | Add the Change Passport to the pull request workflow; set required evidence for high-risk changes | Working template and reviewed pilot changes |
| 16–20 | Strengthen automated checks: negative tests, duplicate events, failure paths | Repeatable verification suite that rejects deliberately broken implementations |
| 21–25 | Set bounded release criteria, business-level monitoring, stop authority and recovery procedures | Tested rollout policy and a completed containment or recovery exercise |
| 26–30 | Review the pilot, assess review capacity and refine before wider rollout | Pilot assessment, remediation backlog and an expansion decision |

One month gives you a working process and a baseline. It cannot prove a lasting drop in rare incidents; that needs longer observation, comparison and consistent incident definitions. And do not declare success because every pilot pull request has a completed passport. The evidence has to show the process changes engineering decisions.

## Frequently asked questions

**Who is responsible for AI-generated code?** The organisation that ships it. It should assign explicit owners for the implementation, its verification, the system's behaviour and the release decision. Developers, reviewers, service owners and leadership each own different parts. Vendor obligations depend on the product and the contract.

**Should AI-generated code be reviewed differently?** Review depth should depend mainly on the consequences of failure, not on who wrote the code. AI-assisted changes deserve extra scrutiny of generated explanations, removed behaviour and tests that may share the code's wrong assumptions.

**Can you trust AI-written pull request descriptions?** Treat them as helpful summaries, not evidence. Check any claim about preserved behaviour, security or compatibility against the actual diff and real test results.

**How do you reduce incidents from AI-generated code?** Use risk-based review, tests derived independently from requirements, enforceable pipeline policies and bounded releases. Name owners, monitor business outcomes and rehearse recovery for the effects a rollback cannot reverse.

## Accountability is a property of the delivery system

AI-written code should not be exempt from the standards applied to production software. Nor should the answer be banning useful tools or adding approvals everywhere. The better answer is to make consequential changes carry the evidence that justifies releasing them.

The developer should understand the change. The reviewer should have the time and information to challenge it. The service owner should define what must be preserved. Leadership should fund and reward the controls that make this real. The Change Passport makes those responsibilities visible before the change reaches production. It is the release-side companion to our [See / Stop / Undo readiness framework](https://usdvisionai.com/blog/ai-agent-readiness-see-stop-undo) and our guide to [monitoring AI agents by behaviour](https://usdvisionai.com/blog/ai-agent-sandbox-escape-monitoring).

The goal is not a more elaborate record of who approved a failure. It is a delivery process where important risks are identified, decisions rest on evidence, and the organisation can respond when its assumptions turn out to be wrong.

**If an AI-assisted change caused a serious incident tomorrow, could your team show why releasing it was a reasonable decision, or only who clicked Approve?**

Practise the call: try our free 5-minute exercise, [Would you ship this AI-written change?](https://usdvisionai.com/academy/decide/ai-written-code-change/)

### Sources

- Mend.io, [Mend.io Report Reveals AI-Assisted Development Outpaces Security Teams](https://www.mend.io/newsroom/state-of-ai-in-appsec-report-2026/), 3 December 2026, and [2026 State of AI in AppSec](https://www.mend.io/resources/research-reports/state-of-ai-in-appsec/)
- Qodo, [89% of Enterprise Engineering Teams Have Experienced an AI-Generated Code Incident](https://www.qodo.ai/blog/ai-coding-paradox-report/) (Censuswide survey, March 2026)
- Sauce Labs, [The Enterprise AI Code Verification Crisis](https://saucelabs.com/resources/report/the-enterprise-ai-code-verification-crisis) (Wakefield Research survey, July 2026)
- Stripe, [Webhooks: handle duplicate events](https://docs.stripe.com/webhooks#handle-duplicate-events)
- Google, [Site Reliability Engineering: Postmortem Culture](https://sre.google/sre-book/postmortem-culture/)
- Google, [The Site Reliability Workbook: Canarying Releases](https://sre.google/workbook/canarying-releases/)

