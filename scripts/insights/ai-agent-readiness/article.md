<p class="standfirst">EY surveyed 1,754 senior leaders at large organisations that already use AI agents. Almost all of them had needed to step in at least once in the past year. This article sets out a practical way to check whether your organisation can see, stop and undo an agent's mistakes, with a failure taxonomy, a worked cost example, an action risk matrix, a reference architecture and a 30-day plan.</p>

<div class="takeaways"><strong>Key takeaways</strong><ul><li>EY's December 2026 survey found 99% of respondents had an AI agent issue or near miss that needed intervention. The survey did not measure severity.</li><li>Accuracy alone is a poor measure of production readiness. Action volume, money at stake and reversibility matter more.</li><li>Assess every production agent on three capabilities: <strong>See</strong>, <strong>Stop</strong> and <strong>Undo</strong>. Its readiness is its weakest one.</li><li>Give an agent more authority only when you can show that these controls work together under realistic failure.</li></ul></div>

## The agent worked exactly as designed. That was the problem.

*Fictional scenario.*

An online retailer deploys an AI agent to handle routine refund requests. It reads support tickets, checks order history, decides eligibility and starts refunds. In testing it performs well, response times improve, and the operations team gradually gives it more authority.

Then a payment API times out. The agent treats the timeout as a failed refund and retries. The original refund had already gone through. With no transaction-level duplicate protection, the retry pays the customer twice. The same thing happens across several accounts.

Finance spots the gap during reconciliation. Support calls engineering. Engineering finds that stopping the agent's service does not cancel the requests already queued for execution, and nobody is sure who can revoke its payment credentials.

The company had an AI agent, a monitoring dashboard, an approval policy and an incident process. What it did not have was a **connected** system of control.

On 3 December 2026, EY published its first Trust in Agentic AI survey, run with Oxford Economics. Three findings stand out:

- **99%** reported an AI agent issue or near miss that needed intervention or remediation in the past 12 months.
- **41%** let agents make or approve material business decisions.
- **6%** have what EY calls an "agentic chain of control": monitoring, detection and recovery across most or all of their agents.

Source: [EY, The agentic AI paradox: control isn't a brake, it's an accelerator](https://www.ey.com/en_gl/insights/ai/the-agentic-ai-paradox-control-isnt-a-brake-its-an-accelerator).

<figure><img src="/assets/insights/ai-agent-readiness-see-stop-undo/v1-control-gap.svg" alt="The AI agent control gap: 99% reported an issue or near miss, 41% let agents make material decisions, 6% have connected controls. Includes near misses; severity not measured. Source: EY and Oxford Economics, 1,754 respondents, December 2026." width="1600" height="900" loading="lazy"><figcaption>Three different survey questions, so the figures are not nested. Source: EY Trust in Agentic AI survey, December 2026.</figcaption></figure>

We put a lot of effort into checking whether an agent *can* do a task. How much effort goes into checking whether the organisation can recover when it does that task wrong?

## 1. What the survey says, and what it doesn't

EY surveyed 1,754 senior business and government leaders in 25 countries. Their organisations already used AI agents and had annual revenue or budgets of at least US$250 million. Fieldwork ran from 17 July to 19 August 2026.

Read the headline number carefully. The 99% **includes near misses**, where an incorrect action was blocked before it had any effect. It does not mean 99% suffered real damage, and it says nothing about how often individual agents fail. EY did not measure severity. The findings are self-reported, and links between controls and business results are associations, not proof of cause. EY also describes its 6% "chain of control" group as a research construct, not an audit of whether those controls work.

The more useful findings sit below the headline:

- **65%** say they can immediately halt an agent or revoke its access, yet only 6% connect monitoring, detection and recovery. Stopping an agent is common. A full chain of control is rare.
- **74%** fall at the first link: either they don't apply live monitoring to most agents (48%), or they do but can't produce an audit log of each agent's actions (26%).
- **33%** said an agent accessed, or tried to access, data, tools or systems beyond its intended scope.
- Among organisations that reported an incorrect agent action, those with a chain of control stopped each one before it took effect **77%** of the time, compared with **62%** for the rest.

Sources: [EY full findings](https://www.ey.com/en_gl/insights/ai/the-agentic-ai-paradox-control-isnt-a-brake-its-an-accelerator) and [EY press release, 3 December 2026](https://www.prnewswire.com/il/news-releases/ey-survey-organizations-with-connected-ai-agent-controls-more-likely-to-report-greater-savings-and-to-reinvest-in-growth-302957206.html).

The right conclusion is not that AI agents are unsafe. It is that detecting, containing and recovering from failure are **engineering requirements**, not paperwork.

## 2. Authority is outgrowing control

Consider three ways to deploy an AI system for customer refunds:

- **Recommendation.** The system analyses a request and recommends a refund. A person decides whether to execute it.
- **Bounded execution.** The agent executes eligible refunds within set limits. Exceptions need approval.
- **Delegated authority.** The agent decides eligibility, picks the amount, starts the payment and updates downstream systems with little supervision.

All three can use the same model. Their operational risk is completely different. The difference is not intelligence. It is **authority**. A wrong recommendation is a decision-quality problem. A wrong autonomous transaction is a financial and operational problem.

This matches the 2026 edition of the OWASP Top 10 for LLM applications, which moved [Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/) up to third place. OWASP describes it as the weakness that lets damaging actions happen in response to unexpected, ambiguous or manipulated model output, whatever the cause.

So architecture reviews should look at an agent's **maximum possible impact**, not just its intended purpose. For every agent, ask:

- Which systems can it change?
- Which identities and credentials can it use?
- How many actions can it take before anyone intervenes?
- Can its actions trigger other automated workflows?
- Which of its effects cannot be reversed?

A production agent needs an explicit **authority budget**: limits on transaction value, action rate, resources touched, run time and downstream access. A prompt that says "act responsibly" is not an authority budget.

## 3. Eight ways AI agents fail in production

Not every agent failure is a hallucination. Many start in integration logic, distributed-system behaviour, authorisation design or weak human review. This taxonomy groups failures by what they do, not by what caused them.

**USD Vision AI agent failure taxonomy**

| Failure mode | Illustrative example | Control that catches or contains it | Capability |
| --- | --- | --- | --- |
| Wrong action | Refunds an ineligible order | Independent eligibility check | Stop |
| Wrong scope | Updates 10,000 records instead of 10 | Resource limits and scoped authorisation | Stop |
| Repeated execution | Retries a payment that already succeeded | Idempotency keys and reconciliation | Stop / Undo |
| Stale information | Acts on an outdated stock balance | Freshness and version checks | See / Stop |
| Indirect prompt injection | Treats instructions inside a support ticket as commands | Trust boundaries and independent tool authorisation | Stop |
| Permission creep | Keeps admin access after a temporary task | Expiring permissions and access reviews | See / Stop |
| Silent partial failure | Issues a refund but never updates the ledger | Cross-system reconciliation and compensation | See / Undo |
| Approval failure | A reviewer approves a wrong recommendation without checking | Evidence-based approval and sampled audits | See / Stop |

Different failures need different controls. A better model may improve eligibility reasoning, but it won't make a payment API idempotent. Prompt filtering may reduce exposure to malicious instructions, but it can't replace downstream authorisation. An application log may show a successful API response, but that doesn't prove every downstream business process finished.

Take silent partial failure. An agent completes three of four steps in a cancellation workflow and reports success, but the billing system keeps charging the customer. Catching that means checking the **business state**, not grading the agent's reply.

The goal is not just to detect bad reasoning. It is to prevent or contain bad **outcomes**, whatever causes them.

## 4. Why 98% accuracy can still be unacceptable

> **Illustrative worked example.** All volumes, error rates, costs and reviewer performance below are invented to show the method. They are not industry benchmarks.

A refund agent handles **20,000** requests a month at **98%** action-level accuracy. The team thinks that is good enough for autonomy.

**Step 1: turn accuracy into workload.** 20,000 × 2% = **400 wrong actions a month** that someone must investigate, contain or reverse.

**Step 2: split reversible from irreversible.** Assume 80% of errors are reversible (pending refunds, recoverable record updates) and 20% are completed refunds that can't be reversed on our own. Assume 15 minutes to fix a reversible error, 30 minutes to investigate and remediate an irreversible one, a fully loaded cost of ₹1,200 an hour, and an average unrecoverable loss of ₹2,500 per irreversible error.

| Error type | Errors a month | Recovery time | Labour cost |
| --- | --- | --- | --- |
| Reversible | 320 | 80 hours | ₹96,000 |
| Irreversible | 80 | 40 hours | ₹48,000 |
| **Total** | **400** | **120 hours** | **₹1,44,000** |

Add the direct loss on irreversible errors: 80 × ₹2,500 = ₹2,00,000. Total error-related cost: **₹3,44,000 a month**, before reputational damage, customer complaints, legal exposure and management time.

**Step 3: add one targeted approval rule.** Instead of approving everything, require independent approval only for **refunds above ₹5,000 that can't be reversed**. Assume this catches 2,000 of the 20,000 monthly requests, that this group contains 60 of the 80 irreversible errors, that reviewers catch 90% of those, that each review takes 2 minutes, and that reviewers add no new errors.

- Errors prevented: 60 × 90% = **54**
- Irreversible errors left: 80 − 54 = **26**
- Review time: 2,000 × 2 minutes = 66.7 hours, costing about **₹80,000**

**Step 4: recalculate.**

| Cost | Without approval | With targeted approval |
| --- | --- | --- |
| Reversible error recovery | ₹96,000 | ₹96,000 |
| Irreversible error remediation | ₹48,000 | ₹15,600 |
| Unrecoverable loss | ₹2,00,000 | ₹65,000 |
| Approval reviews | ₹0 | ₹80,000 |
| **Total a month** | **₹3,44,000** | **₹2,56,600** |

That is **₹87,400 less a month, a 25.4% reduction** in modelled cost. The model didn't improve. It is still 98% accurate. The control system around it did.

**Step 5: find the break-even point.** Each prevented irreversible error saves ₹2,500 of loss plus ₹600 of remediation, so ₹3,100. To pay for ₹80,000 of reviews, reviewers must stop at least **26** such errors a month: about **43%** of the 60 that reach them. Below that, the approval step costs more than it saves.

This is not a full return-on-investment analysis. It leaves out build cost, inference cost, approval delays and the cost of wrongly rejecting valid refunds. But it shows why one accuracy number can't decide production readiness. The real questions are what happens when the agent is wrong, what it costs, and whether intervention changes the outcome.

**Try it with your own numbers.** Change the assumptions below. Make reviews slower or less effective, and you will see the approval step become more expensive than the errors it prevents.

<div id="agent-cost-calc" class="calc"><noscript>The interactive calculator needs JavaScript.</noscript></div>
<script src="/assets/insights/ai-agent-readiness-see-stop-undo/calc.js" defer></script>

## 5. Classify actions before granting autonomy

Permissions should follow the consequences of each action, not the agent's general reputation. Two questions are a good start:

- **Reversibility:** can you restore an acceptable business state within an agreed recovery window?
- **Blast radius:** how far could a wrong action spread, to customers, money, data, services or other systems?

<figure><img src="/assets/insights/ai-agent-readiness-see-stop-undo/v3-action-risk-matrix.svg" alt="Action risk matrix. Easy to undo and contained: save an email draft, update a versioned record, restart a redundant service; bounded execution. Easy to undo and broad: roll out a config change behind a feature flag, apply a tested reversible schema migration; conditional, with safeguards. Hard to undo and contained: settle a low-value refund, delete a file with no backup; prior approval or a low-risk exception. Hard to undo and broad: publish a public announcement, approve a high-value payment; independent approval, two-person if needed." width="1600" height="1000" loading="lazy"><figcaption>USD Vision AI action risk matrix. Classify actions by their consequences, not by how capable the model seems.</figcaption></figure>

Where an action sits depends on context. Restarting a redundant service with healthy replicas is not the same as restarting the only production database. Deleting a temporary file is not the same as deleting regulated customer records. So treat the matrix as a classification method, not a fixed list of approved actions:

- Classify each tool operation using its real environment, permissions, dependencies and recovery ability.
- If reversibility is uncertain, treat the action as hard to undo until recovery has been shown to work.
- If an action can trigger downstream automation, judge the combined blast radius, not just the first API call.

The result should be a policy attached to the **action**, not a general statement that the agent is trustworthy.

## 6. See / Stop / Undo: an operational readiness framework

We propose three capabilities for judging whether an organisation is ready to delegate authority to an agent.

**SEE: can you reconstruct what happened?** You should be able to identify the agent, the request that started it, the proposed action, the authorisation decision, what actually ran and the resulting business state. Chat logs are not enough. A useful action record holds a correlation ID, agent identity, tool name, resource ID, policy version, approval reference, result and downstream transaction ID, with sensitive data redacted.

**STOP: can you prevent further damage?** Pausing the agent's interface or killing its orchestration process may not stop queued jobs, delegated sub-agents or downstream operations already authorised. A real stop covers credentials, queues, active sessions and delegated authority.

**UNDO: can you restore an acceptable state?** Recovery is more than restoring a backup. A transaction may have touched several systems, and legitimate changes may have happened since. Some effects can't be undone at all. For those, readiness means preventing the wrong execution in the first place and having a clear remediation process.

**USD Vision AI framework: maturity levels**

*Proposed engineering targets, not a validated industry standard. Adapt them to your own requirements.*

| Level | See | Stop | Undo |
| --- | --- | --- | --- |
| **0: None** | Can't attribute a test transaction to a specific agent | Can't block a test agent's next tool call through an independent control | No recovery procedure for a deliberately wrong action |
| **1: Manual** | An engineer reconstructs a sampled action from separate logs | An admin manually disables the agent's identity and confirms access is denied | An operator follows a documented manual recovery for one test action |
| **2: Partly automated** | A simulated policy breach raises an alert linked to the action record | A central control blocks new actions and pauses queued work, in a test | A failed multi-step transaction creates a compensation job that restores the expected state |
| **3: Tested and connected** | A quarterly drill detects a planted anomaly within 60 seconds and rebuilds the full action chain | On-call contains a simulated incident within 5 minutes, including queued and delegated work | A quarterly drill meets the recovery objective, reconciles affected systems and escalates irreversible effects |

<figure><img src="/assets/insights/ai-agent-readiness-see-stop-undo/v5-see-stop-undo.svg" alt="See, Stop, Undo maturity ladder with four levels for each, from Level 0 at the bottom to Level 3 at the top, and the rule: readiness equals the minimum of See, Stop and Undo." width="1600" height="1000" loading="lazy"><figcaption>Readiness is set by the weakest capability.</figcaption></figure>

**Use the weakest capability as the readiness score.** Record three separate scores. Say See = 3, Stop = 2 and Undo = 1. The average is 2, but that hides the fact that you can't recover. For high-impact autonomy, use the weakest one:

**Operational readiness = min(See, Stop, Undo)**

Here, readiness is Level 1. This is a deliberately conservative decision rule, not a statistically validated risk model. Its purpose is to stop strong monitoring from hiding, on paper, an inability to recover in practice. An agent doing reversible internal tasks can run at a lower level than one moving money. The required level should rise with the cost of failure.

## 7. Reference architecture: put control outside the agent

An agent should not enforce the limits of its own authority. A practical design separates reasoning from execution, and execution from recovery.

<figure><img src="/assets/insights/ai-agent-readiness-see-stop-undo/v4-reference-architecture.svg" alt="Reference architecture. The AI agent sends a proposed action to a deterministic policy gateway, which also receives bound human approvals. The gateway sends authorised execution to restricted tools and policy decisions to an append-only action ledger. Tools record outcomes in the ledger. Monitoring escalates incidents to a kill switch, which can deny, revoke and pause at the gateway and tools. Reconciliation sends recovery requests to a compensation queue that runs compensating actions through separately authorised recovery tools." width="1600" height="1000" loading="lazy"><figcaption>USD Vision AI proposed reference architecture: separate intelligence from authority.</figcaption></figure>

**Layer 1: agent and orchestration.** The agent interprets requests, gathers information and proposes **structured** actions, such as a refund with order ID, amount, currency, reason and evidence. It proposes. It never grants itself permission.

**Layer 2: deterministic policy gateway.** Every consequential tool call passes through an independently enforced gateway that checks the agent and initiating user, permitted tools and resources, transaction limits and cumulative exposure, required approval evidence, input schema and business preconditions, and idempotency. These checks are explicit code and versioned policy. An AI model can help flag suspicious behaviour, but it should never be the only thing enforcing permissions, money limits or mandatory approvals. Deterministic enforcement doesn't make a policy correct, but it makes it testable and stops the model talking its way around it.

**Layer 3: restricted tool execution.** Tools run with narrowly scoped, short-lived credentials and validated parameters. The agent must have no other route to the database, payment service or admin API that skips the gateway. Otherwise the gateway is optional.

**Layer 4: independent action ledger.** Record proposals, policy decisions, approvals, attempts and confirmed outcomes in an append-only ledger the agent cannot edit. Record the intent before dispatch and reconcile the outcome after, so a crash between the external call and local logging doesn't lose the transaction.

**Layer 5: independent containment.** A control that denies new requests, revokes execution authority, pauses queued jobs and handles in-flight work. Revoking a credential may not invalidate every token already issued, so design for real token lifetimes, and test containment rather than assuming it works.

**Layer 6: compensation and reconciliation.** Each reversible operation has a defined recovery action, run from a compensation queue under a separate, restricted identity. Failed compensations must be retryable and visible. Compensation is not always the same as restoring the original state: it must respect legitimate changes made since. Microsoft's [Compensating Transaction pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction) is a good foundation.

The core principle is **separation of authority**. The component that proposes an action should not also grant permission, verify the outcome and decide whether its own failure is fixed.

## 8. Human in the loop is not automatically a control

An approval button proves that someone clicked a button. It doesn't prove they judged the action.

Picture an operations employee getting hundreds of AI refund recommendations a day, each with a persuasive explanation. Over time they stop checking the evidence. The workflow still has human approval. In practice, the agent is making the decisions. EY's data points the same way: 62% of respondents say capable human judgment covers most or all of their agents, but only 23% apply it consistently to every agent.

A meaningful approval screen shows the proposed action, the source evidence, the policy conditions, the expected consequences and the alternatives. Approval should be **bound to the exact parameters**: if the agent changes the amount, recipient or resource afterwards, the approval no longer counts.

Four ways to test whether review is real:

- **Review time.** Flag implausibly fast approvals, knowing that time alone doesn't prove quality.
- **Sampled audits.** Independently check whether approved and rejected actions were correct.
- **Planted test cases.** Insert known policy breaches in a safe environment and measure whether reviewers catch them.
- **Override and rejection patterns.** Investigate changes in behaviour, including reviewers who almost never challenge the agent.

Measure detection rates and false rejections together. A review step that catches errors but blocks too many valid transactions may still be unworkable. The aim is independent judgment, not extra clicks.

## 9. What to do in the next 30 days

You don't need to redesign your whole AI stack. Start with **one production agent that can change business state**.

| Days | Action | Evidence at the end |
| --- | --- | --- |
| 1–5 | List agents, owners, tools, credentials and affected systems | An approved agent register |
| 6–10 | Classify every write action by reversibility and blast radius | An action-level risk and autonomy matrix |
| 11–15 | Tighten permissions; add explicit limits and approval rules | Versioned policies and negative authorisation tests |
| 16–20 | Connect execution records to monitoring and business-state checks | One fully reconstructable test transaction |
| 21–25 | Run a containment drill that includes queued and active work | Measured time to contain and remaining exposure |
| 26–30 | Run a recovery drill and review the gaps | Recovery evidence, maturity scores and a fix backlog |

By the end of the month, the team has **evidence** of what its controls can do, not just a policy describing what they should do.

**Readiness checklist** *(USD Vision AI self-assessment, not a certification framework)*

Before giving an agent more autonomy, can your team answer yes to all seven?

- [ ] Every production agent has a named, accountable owner and its own execution identity.
- [ ] Permissions, transaction limits and action boundaries are enforced outside the model.
- [ ] Operators can trace any single action from request to verified business outcome.
- [ ] The system detects abnormal execution before the agreed exposure limit is reached.
- [ ] An authorised responder can contain new, queued and delegated actions within a tested time.
- [ ] Recovery has been demonstrated for reversible actions, and remediation is defined for irreversible ones.
- [ ] Approval effectiveness and control failures are measured through recurring tests.

Each "no" points to a specific engineering gap. Seven "yes" answers are not a certification and don't remove residual risk. They are a starting point for evidence-based decisions about autonomy.

## Frequently asked questions

**What is an AI agent kill switch?**
An independent mechanism that stops an agent from continuing harmful or unauthorised execution. A real one covers tool access, credentials, queued operations and delegated work, not just the agent's interface.

**How do you roll back an AI agent's actions?**
Reversible actions are recovered through version restores, compensating transactions or controlled recovery workflows. Irreversible ones need containment and business remediation, such as reconciliation, customer communication or financial correction.

**Is 98% accuracy good enough for a production AI agent?**
It depends on volume, how errors are distributed, what they cost and how well the surrounding controls work. Judge accuracy alongside money at stake, reversibility and recovery cost.

**When should an AI agent need human approval?**
When an action exceeds set authority limits, has significant irreversible consequences, or creates exposure that automated controls can't contain. The approval must involve real, independent judgment and be bound to the exact action.

## The real test of agent readiness

The goal isn't to remove every error before you deploy agents. It's to build systems where mistakes stay **visible, bounded and recoverable**. Better models will expand what agents can do. Better engineering decides how safely you can expand what they're allowed to do.

**If your most powerful production agent makes a consequential mistake tomorrow, can your team see it, stop it and recover before the business pays the price?**

Want to practise the call? Try our free 5-minute decision exercise: [Would you let an AI agent fix production incidents on its own?](https://usdvisionai.com/academy/decide/incident-agent/)

### Sources

- EY, [The agentic AI paradox: control isn't a brake, it's an accelerator](https://www.ey.com/en_gl/insights/ai/the-agentic-ai-paradox-control-isnt-a-brake-its-an-accelerator) (Trust in Agentic AI survey, December 2026)
- EY, [Press release: Organizations with connected AI agent controls more likely to report greater savings and to reinvest in growth](https://www.prnewswire.com/il/news-releases/ey-survey-organizations-with-connected-ai-agent-controls-more-likely-to-report-greater-savings-and-to-reinvest-in-growth-302957206.html), 3 December 2026
- OWASP GenAI Security Project, [LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/)
- Microsoft Azure Architecture Center, [Compensating Transaction pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction)
