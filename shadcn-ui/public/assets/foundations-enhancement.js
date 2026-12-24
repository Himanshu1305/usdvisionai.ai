(() => {
  "use strict";

  const coursePath = () => /^\/academy\/courses\/ai-foundations\/?$/.test(location.pathname);
  const academyHomePath = () => /^\/academy\/?$/.test(location.pathname);
  const briefKey = "usdvision-academy-foundations-authored-brief-v1";
  const completionKey = "usdvision-academy-foundations-completion-v1";
  const lessonProgressKey = "usdvision-academy-foundations-lesson-progress-v1";

  const lessonTitles = [
    "AI literacy: useful systems, not magic",
    "How learning systems learn",
    "Data is a design decision",
    "Language models: plausible is not proven",
    "Instructions, context, and source quality",
    "Capability, uncertainty, and verification",
    "Assistants, automation, and agents",
    "Privacy, security, and permission boundaries",
    "Human oversight and people impact",
    "Finding a worthwhile AI opportunity",
    "Evidence, economics, and operating reality",
    "Capstone: a responsible first 30 days"
  ];

  const lessonExtensions = {
    "AI literacy: useful systems, not magic": {
      explain: "A useful first question is not \u201cWhich AI tool should we buy?\u201d It is \u201cWhat repeated piece of work are we trying to improve?\u201d A system that drafts a reply, classifies a request, and approves a payment may all be called AI, but they carry very different consequences. Naming the input, output, boundary, and accountable person makes a vague ambition testable.",
      example: "Worked example: \u201cUse AI for support\u201d is too broad. \u201cDraft routine delivery-status replies from the current published policy; an agent checks every reply before it is sent\u201d names the job, evidence, boundary, and owner.",
      challenge: "Rewrite one tool-first claim as a work-first statement. Include the user, repeated friction, permitted output, and the person who owns the final consequence.",
      feedback: "A strong statement still makes sense if the model or vendor name is removed.",
      student: "Campus example: instead of \u201cUse AI to help students,\u201d define \u201cdraft answers to routine library-opening questions from the published library page; staff review exceptions before sharing.\u201d"
    },
    "How learning systems learn": {
      explain: "Training is when a system adjusts a pattern using examples or feedback. Inference is when that fixed pattern is applied to a new case. A prediction can be consistent and still be unsuitable: the examples may be incomplete, labels may be wrong, or the real situation may have changed.",
      example: "Worked example: a fraud flag can help a person decide what to review first. It should not automatically reject an order merely because historic labels looked convincing. A false rejection affects a real customer, and fraud patterns change.",
      challenge: "Choose a familiar prediction task. Name one missing group, one changed condition, and one error that should trigger human review.",
      feedback: "Accuracy only matters on relevant future cases, with error consequences made visible.",
      student: "Project example: a model trained on last year’s course questions may fail when the syllabus, policy, or student needs change. Treat its suggestion as a starting point, not a grading decision."
    },
    "Data is a design decision": {
      explain: "A dataset is a record of past choices, not neutral truth. It reflects what was measured, what was omitted, who supplied labels, and which outcome counted as success. Before asking how much data exists, ask whether the data represents the people, conditions, and outcomes the future system will face.",
      example: "Worked example: \u201cticket closed within five minutes\u201d can be an easy metric, but it is only a proxy for solved customer problems. Optimising it can reward quick closure while hiding repeat contacts and unresolved issues.",
      challenge: "Audit one metric: write what it records, the real outcome it is supposed to represent, and one way the two could diverge.",
      feedback: "More rows cannot repair a label that measures the wrong thing.",
      student: "Campus example: \u201cassignment submitted on time\u201d does not prove a learner understood the topic. The convenient number and the real learning outcome are different things."
    },
    "Language models: plausible is not proven": {
      explain: "Language models generate likely continuations from the text they receive. They do not automatically know which internal policy is current, whether a cited source supports a claim, or whether an exception applies. Good wording can make weak evidence sound stronger than it is.",
      example: "Worked example: a model may produce a polished cancellation answer from an outdated policy. The safer design supplies the current approved policy, tells the system not to infer exceptions, and routes uncertain cases to a qualified person.",
      challenge: "For one factual answer, list the approved source, the exception the system must not invent, and the person who checks consequential cases.",
      feedback: "Temperature, confidence, and response length can change presentation; none of them turn a claim into evidence.",
      student: "Study example: an AI answer about a course deadline can sound certain and still be wrong. Check the current course outline or official notice before relying on it."
    },
    "Instructions, context, and source quality": {
      explain: "A good instruction reduces ambiguity by specifying the job, audience, format, evidence, constraints, and handoff rule. It cannot repair a stale source or grant authority the system does not have. In a product, prompts are maintainable interfaces that should be reviewed and tested like other product behavior.",
      example: "Worked example: \u201cSummarise the refund policy\u201d becomes safer when it names the current approved policy, the customer audience, a plain-language format, forbidden account-specific assumptions, and an escalation route.",
      challenge: "Take a vague instruction and add five fields: audience, output format, approved evidence, forbidden assumptions, and an escalation condition.",
      feedback: "A clearer instruction is useful, but it is never a substitute for approved evidence and access control.",
      student: "Project example: ask for a study-plan draft from the current course outline, name the format, forbid invented deadlines, and tell the learner to check with the instructor when the outline is unclear."
    },
    "Capability, uncertainty, and verification": {
      explain: "Verification should fit both the type of output and the consequence of being wrong. A creative draft needs editorial judgment. A calculation needs independent recomputation. A policy claim needs a maintained source. A people-impacting recommendation may need evidence, meaningful review, and a way to challenge the outcome.",
      example: "Worked example: an AI explanation of an invoice discrepancy should be checked against the invoice and ledger before anyone changes a payment. A fluent explanation is not a financial record.",
      challenge: "Choose a task and classify it as a creative draft, factual claim, calculation, or recommendation. Then name the evidence or review it needs.",
      feedback: "\u201cDouble-check it\u201d is not a method. Name the record, test, reviewer, or approval that makes reliance proportionate.",
      student: "Study example: use AI to brainstorm an essay outline, but check factual claims against course readings or reliable sources before citing or submitting them."
    },
    "Assistants, automation, and agents": {
      explain: "An assistant produces information for a person. An automation follows a defined process after a trigger. An agent can select steps and use tools. The important difference is authority: drafting text, preparing a request, sending a message, and changing a customer record do not carry the same risk.",
      example: "Worked example: for delivery rescheduling, start with an assistant that prepares options. A trained person can approve a request before it is sent. Autonomous booking changes should wait until value, permissions, audit records, and recovery are proven.",
      challenge: "Map a workflow into draft, prepare, and act. At each stage, state the least authority required and the approval or recovery boundary.",
      feedback: "Greater autonomy is a design choice that needs evidence of value and stronger controls\u2014not a default upgrade.",
      student: "Campus example: a project assistant can draft a room-booking request, but it should not reserve a space or change a schedule without a person checking it first."
    },
    "Privacy, security, and permission boundaries": {
      explain: "Information can leak through prompts, retrieved documents, tool responses, logs, or actions. Accessible information is not automatically approved for a particular person or purpose. Start with the smallest data and source set that can perform the permitted job, then enforce access outside the model instruction.",
      example: "Worked example: an internal knowledge assistant should use a maintained policy library and role-appropriate access. It should not index every shared drive and merely promise not to reveal confidential files.",
      challenge: "For one proposed assistant, list one approved source, one technically accessible source that must stay excluded, and one sensitive situation that must escalate.",
      feedback: "A prompt can express a rule; only system design can reliably enforce a permission boundary.",
      student: "Student-project example: a course helper may use the public syllabus and reading list, but it should not receive private grades, disability information, or other students’ records."
    },
    "Human oversight and people impact": {
      explain: "Human oversight is meaningful only when the reviewer has time, relevant evidence, authority to override, and a defined way to escalate. A person who clicks approve without context is not protecting anyone. Higher-impact systems also need a route for affected people to ask for correction or explanation.",
      example: "Worked example: a recruitment tool may suggest candidates, but it should not silently decide opportunity. Reviewers need to inspect relevant evidence, document their reasoning, correct bad input, and handle a challenge from an affected applicant.",
      challenge: "Design a review step for a people-impacting recommendation. State what the reviewer sees, what they can change, and how an affected person can contest it.",
      feedback: "Treating review as a button rather than a decision right creates the appearance of control without the substance.",
      student: "Campus example: an AI tool can suggest resources for a student, but it should not make disciplinary, grading, accessibility, or wellbeing decisions about them."
    },
    "Finding a worthwhile AI opportunity": {
      explain: "A worthwhile first use starts with a repeated friction, a visible baseline, and a small scope that can safely stop. The best solution may be process improvement, search, or conventional automation rather than AI. A useful hypothesis says what will improve, for whom, compared with what baseline, and what error would change the decision.",
      example: "Worked example: internal meeting-summary drafts can be a sensible first trial if summaries come from approved notes, a person reviews each one, editing time and unsupported claims are measured, and the trial pauses if quality falls.",
      challenge: "Write a problem-first hypothesis with a user, workflow friction, baseline, quality measure, value measure, and safe first scope.",
      feedback: "A tool name is not a business case. A testable improvement claim is.",
      student: "Project example: test whether an assistant can draft cited study notes from one approved course unit, then compare the time saved and the number of corrections needed."
    },
    "Evidence, economics, and operating reality": {
      explain: "A positive pilot result can be true and still be incomplete. It may exclude difficult users, hide correction work, ignore source maintenance, or omit the cost of monitoring and incident response. Expansion requires representative evidence, operating ownership, and a measurable pause rule\u2014not just a persuasive demo or low model price.",
      example: "Worked example: faster first responses may look successful until agents spend significant time correcting drafts. If review effort, source upkeep, and exception handling erase the benefit, the operating case has changed.",
      challenge: "Read a positive AI headline critically. Name one untested case, one hidden operating cost, one measurable pause trigger, and the person authorised to act on it.",
      feedback: "A launch decision becomes credible when scope, evidence, controls, economics, ownership, and reversibility are visible together.",
      student: "Portfolio example: do not call a student prototype production-ready because it gives coherent answers. Show the source boundary, test cases, known limits, reviewer role, and stop condition."
    },
    "Capstone: a responsible first 30 days": {
      explain: "A responsible first experiment is designed to learn, not to create a headline. It limits the task and inputs, keeps a person accountable, measures quality alongside speed, and defines a condition that pauses or changes the work. The result should help a team decide whether to narrow, improve, expand carefully, or stop.",
      example: "Worked example: draft summaries from approved meeting notes for one team, review every summary, compare editing time and unsupported claims across ten cases, and pause if review becomes more burdensome than the current process.",
      challenge: "Use the authored brief below. If any field is vague, reduce the scope before calling the experiment ready.",
      feedback: "A small, inspectable experiment is a stronger first move than a broad promise of transformation.",
      student: "Capstone example: build a study-plan draft helper from a fixed course outline, require learner review, measure missing or unsupported advice, and pause when the source cannot answer."
    }
  };

  const diagnostic = [
    ["A leader says, ‘We need AI in support.’ What is the best first response?", ["Choose the newest model first.", "Define the user, repeated task, evidence, boundary, and accountable owner.", "Promise that AI will replace support work."], 1, "A technology label becomes useful only when it is tied to a bounded piece of work and a person who owns the consequence."],
    ["What makes a generated policy answer suitable for customer use?", ["A detailed and confident tone.", "A current approved source, explicit exception boundary, and appropriate review.", "A long prompt asking the system never to make mistakes."], 1, "Style and prompt wording do not establish policy truth. Source quality and escalation do."],
    ["A model is accurate on last year’s simple cases. What remains unknown?", ["Whether it works for changed, complex, excluded, or higher-consequence conditions.", "Nothing; historic accuracy proves future reliability.", "Only whether the interface colour is clear."], 0, "A useful evaluation includes relevant future conditions, not only convenient historical examples."],
    ["Which design has the least authority that still helps?", ["An agent automatically changes supplier records.", "An assistant prepares a request that a trained person reviews before sending.", "An unrestricted shared-drive search with no audit record."], 1, "Start with preparation and review unless there is demonstrated value and strong controls for greater authority."],
    ["What makes a pause rule operational?", ["‘Someone will notice if things go wrong.’", "A specific signal, threshold, owner, action, and recovery path.", "A promise to fix errors after a broad release."], 1, "A stop condition must tell a named person when and how to reduce exposure or recover."]
  ];

  const practiceScenarios = [
    { title: "A persuasive but unsupported policy answer", prompt: "A customer-support assistant produces a fluent answer about a cancellation exception, but the approved policy does not establish that exception.", options: ["Send it because the writing is clear.", "Use the approved policy, state the limit, and route the exception to a trained person.", "Tell the model to sound less certain and send the result."], answer: 1, feedback: ["Clear language is not evidence. This can create an unsupported customer commitment.", "Correct. The system stays within approved truth and makes the exception visible to someone with authority.", "Tone does not repair missing evidence or create an escalation route."] },
    { title: "A strong average hiding unequal coverage", prompt: "A pilot looks good on routine English delivery questions, but it has not tested other languages, complex cases, or handoffs.", options: ["Expand to all customer-support topics.", "Run a controlled expansion limited to the tested scope while closing named evidence gaps.", "Treat every AI use as impossible."], answer: 1, feedback: ["The average does not establish performance for the excluded groups and conditions.", "Correct. This preserves earned value without overstating what the evidence proves.", "A bounded pilot can still be useful evidence; the right response is proportionate scope, not automatic rejection."] },
    { title: "A helpful agent with too much authority", prompt: "A purchasing assistant can prepare a supplier-change request. The change could affect payment and delivery.", options: ["Allow automatic execution when the model sounds confident.", "Require evidence, a trained approver, an audit record, and a correction path before any external change.", "Give the system every permission an administrator has."], answer: 1, feedback: ["Confidence is not authorisation, and this action has an external side effect.", "Correct. The system can be helpful while the consequential action stays reviewable and reversible.", "Inherited access is not least privilege. The permission must match the permitted task."] },
    { title: "A useful student project with a clear boundary", prompt: "A team wants a campus-services assistant to answer questions from public university guidance.", options: ["Let it access grades, private records, and emergency cases so it can answer everything.", "Use approved public guidance for routine questions, show sources, and route records, emergencies, and exceptions to staff.", "Call it production-ready as soon as it writes coherent answers."], answer: 1, feedback: ["Broad data access and high-impact decisions create risks far beyond the proposed task.", "Correct. The assistant can still be useful while its source, permission, and escalation boundaries remain clear.", "Coherent text does not prove correct, safe, or operationally ready behaviour."] }
  ];

  function style() {
    if (document.getElementById("foundations-enhancement-style")) return;
    const el = document.createElement("style");
    el.id = "foundations-enhancement-style";
    el.textContent = `
      .foundations-enhancement{margin:2rem 0;border:1px solid #c7d8ef;border-radius:1.1rem;background:#fff;color:#10233f;padding:1.5rem;box-shadow:0 8px 24px rgba(16,35,63,.06)}
      .foundations-enhancement h2,.foundations-enhancement h3{color:#10233f;margin:.25rem 0 .75rem}.foundations-enhancement p{line-height:1.65}.foundations-enhancement .eyebrow{color:#0a6a8b;font-size:.8rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
      .foundations-enhancement-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:1rem;margin:1rem 0}.foundations-enhancement-card{padding:1rem;border-radius:.8rem;background:#f4f8fc;border:1px solid #d9e6f3}.foundations-enhancement-card strong{display:block;color:#10233f;margin-bottom:.35rem}
      .foundations-enhancement button{font:inherit;border:1px solid #0a6a8b;border-radius:.55rem;padding:.6rem .85rem;background:white;color:#075e7d;cursor:pointer}.foundations-enhancement button:hover,.foundations-enhancement button:focus{background:#e9f6fb}.foundations-enhancement .primary{background:#0a6a8b;color:#fff}.foundations-enhancement .primary:hover,.foundations-enhancement .primary:focus{background:#07516c}
      .foundations-enhancement fieldset{border:0;padding:0;margin:1rem 0}.foundations-enhancement legend{font-weight:700;margin-bottom:.55rem}.foundations-enhancement label{display:block;padding:.65rem .8rem;margin:.45rem 0;border:1px solid #c7d8ef;border-radius:.55rem;cursor:pointer}.foundations-enhancement label:has(input:checked){border-color:#0a6a8b;background:#e9f6fb}.foundations-enhancement input{margin-right:.55rem}.foundations-enhancement .feedback{padding:.8rem 1rem;border-left:4px solid #0a6a8b;background:#eef8fb;margin:.75rem 0;line-height:1.55}.foundations-enhancement .incorrect{border-color:#a45a18;background:#fff6ed}.foundations-enhancement .correct{border-color:#19714a;background:#effaf3}
      .foundations-enhancement textarea{box-sizing:border-box;width:100%;min-height:5.2rem;padding:.7rem;border:1px solid #9db9d4;border-radius:.55rem;font:inherit;line-height:1.45}.foundations-enhancement .brief-actions{display:flex;gap:.75rem;flex-wrap:wrap;margin-top:1rem}.foundations-enhancement .small{font-size:.92rem}.foundations-enhancement .lens{margin:1rem 0;padding:.9rem 1rem;border-radius:.65rem;background:#f4f8fc;border:1px solid #d9e6f3}.foundations-enhancement .lens b{color:#0a6a8b}.foundations-enhancement .completion-list label{cursor:pointer}.foundations-deep-dive{margin:1.3rem 0;padding:1.25rem;border-left:4px solid #0a6a8b;background:#edf7fb;border-radius:.25rem .8rem .8rem .25rem}.foundations-deep-dive h3{margin-top:.2rem;color:#10233f}.foundations-deep-dive .worked{font-weight:600;color:#173d5f}.foundations-deep-dive .student-lens{margin-top:.8rem;padding:.8rem;border-radius:.55rem;background:#fff;border:1px solid #c7d8ef}.foundations-deep-dive details{margin-top:.75rem}.foundations-deep-dive summary{font-weight:700;cursor:pointer}.foundations-deep-dive textarea{box-sizing:border-box;width:100%;min-height:4rem;padding:.65rem;border:1px solid #9db9d4;border-radius:.5rem;font:inherit;line-height:1.45}@media(max-width:600px){.foundations-enhancement{padding:1rem}}
      .lesson-done{opacity:.75}.lesson-check{margin-left:.5rem;color:#19714a;font-weight:700;font-size:.9rem}
      .foundations-resume-widget{margin:1.5rem auto;max-width:860px;padding:1.25rem 1.5rem;border:1px solid #c7d8ef;border-radius:1rem;background:#fff;box-shadow:0 4px 16px rgba(16,35,63,.07)}.resume-eyebrow{font-size:.75rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#0a6a8b}.resume-row{display:flex;align-items:center;justify-content:space-between;gap:1rem;margin:.6rem 0}.resume-row p{margin:.2rem 0;color:#444;font-size:.95rem}.resume-btn{display:inline-block;padding:.6rem 1.1rem;background:#0a6a8b;color:#fff;border-radius:.55rem;text-decoration:none;font-weight:600;white-space:nowrap}.resume-btn:hover{background:#07516c}.resume-bar{height:6px;border-radius:3px;background:#d9e6f3;overflow:hidden;margin:.5rem 0}.resume-bar-fill{height:100%;border-radius:3px;background:#0a6a8b;transition:width .4s}.resume-meta{margin:.35rem 0 0;font-size:.82rem;color:#666}@media(max-width:600px){.resume-row{flex-direction:column;align-items:flex-start}}
      .gloss-term{border-bottom:1px dashed #0a6a8b;cursor:help;color:inherit}.gloss-term:focus{outline:2px solid #0a6a8b;outline-offset:1px;border-radius:2px}
      #gloss-tooltip{position:absolute;z-index:9999;max-width:280px;padding:.55rem .75rem;background:#10233f;color:#fff;border-radius:.5rem;font-size:.85rem;line-height:1.45;pointer-events:none;display:none}#gloss-tooltip.visible{display:block}
      [data-cert-btn-wrap]{margin-top:1rem}
      @media print{body>*:not(#foundations-cert-print){display:none!important}#foundations-cert-print{display:block!important;position:fixed;inset:0;background:#fff;z-index:99999}}
      .role-picker-buttons{display:flex;flex-wrap:wrap;gap:.5rem;margin:.75rem 0 .5rem}.foundations-enhancement .role-btn{border-radius:999px;padding:.45rem 1rem;font-weight:600}.foundations-enhancement .role-btn[aria-pressed="true"]{background:#0a6a8b;color:#fff;border-color:#0a6a8b}.role-picker-status{margin:.25rem 0 0;color:#444;font-size:.92rem}
      [data-role-callout]{margin:1.25rem 0;padding:1rem 1.25rem;border-left:4px solid #19714a;background:#effaf3}[data-role-callout] .role-callout-label{display:block;font-weight:700;color:#10233f;margin-bottom:.35rem}[data-role-callout] p{margin:0}
      #foundations-assess-modal{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;padding:1rem;background:rgba(16,35,63,.55)}#foundations-assess-modal .assess-card{box-sizing:border-box;width:100%;max-width:640px;max-height:calc(100vh - 2rem);overflow-y:auto;margin:0}#foundations-assess-modal .assess-actions{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;margin-top:1rem}.foundations-enhancement .assess-skip{border:0;background:none;padding:.4rem 0;text-decoration:underline;color:#075e7d}
      .delta-card .delta-scores{font-size:1.15rem;font-weight:700;color:#10233f;margin:.4rem 0}.delta-card .delta-improved{color:#19714a;font-weight:700}.delta-card .delta-neutral{color:#444}
      @media(max-width:640px){.foundations-enhancement{padding:.85rem}.foundations-enhancement-grid{grid-template-columns:1fr}.foundations-deep-dive{padding:.9rem}.foundations-resume-widget{padding:1rem}.resume-row{flex-direction:column;align-items:flex-start}.foundations-deep-dive details summary{font-size:.95rem}.foundations-enhancement fieldset legend{font-size:.95rem}.foundations-enhancement label{padding:.55rem .7rem}}
    `;
    document.head.appendChild(el);
  }

  function saveBrief(form) {
    const data = {};
    form.querySelectorAll("textarea").forEach((field) => { data[field.name] = field.value; });
    try { localStorage.setItem(briefKey, JSON.stringify(data)); } catch (_) { /* browser storage is optional */ }
    return data;
  }

  function loadBrief() {
    try { return JSON.parse(localStorage.getItem(briefKey) || "{}"); } catch (_) { return {}; }
  }

  function loadCompletion() {
    try { return JSON.parse(localStorage.getItem(completionKey) || "{}"); } catch (_) { return {}; }
  }

  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(lessonProgressKey) || "null"); } catch (_) { return null; }
  }

  function saveProgress(data) {
    try { localStorage.setItem(lessonProgressKey, JSON.stringify(data)); } catch (_) {}
  }

  function refreshProgress() {
    const prog = loadProgress();
    const completed = prog ? prog.completed : [];
    const items = document.querySelectorAll(".foundations-path li");
    if (!items.length) return;

    // Update progress bar
    const pct = Math.round((completed.length / lessonTitles.length) * 100);
    const bar = document.querySelector(".foundations-progress span");
    const barWrap = document.querySelector(".foundations-progress");
    if (bar) bar.style.width = pct + "%";
    if (barWrap) barWrap.setAttribute("aria-valuenow", pct);

    // Update aside label if present
    const asideLabel = document.querySelector(".foundations-progress-label");
    if (asideLabel) asideLabel.textContent = completed.length + " of " + lessonTitles.length + " lessons complete";

    // Update lesson list items
    items.forEach((li, i) => {
      if (completed.includes(i)) {
        li.classList.add("lesson-done");
        if (!li.querySelector(".lesson-check")) {
          const check = document.createElement("span");
          check.className = "lesson-check";
          check.textContent = "✓";
          check.setAttribute("aria-label", "complete");
          li.appendChild(check);
        }
      } else {
        li.classList.remove("lesson-done");
        const check = li.querySelector(".lesson-check");
        if (check) check.remove();
      }
    });
  }

  function getCurrentLessonIndex() {
    const items = Array.from(document.querySelectorAll(".foundations-path li"));
    const active = items.findIndex((li) => li.classList.contains("active"));
    return active >= 0 ? active : 0;
  }

  function wireButtons() {
    // Lesson footer and capstone buttons. "Mark lesson complete", "Next lesson",
    // "Review course" and "Mark course complete" all record the current lesson.
    // Delegated in the capture phase so the active lesson is read before React navigates.
    if (!document.documentElement.dataset.fdnWired) {
      document.documentElement.dataset.fdnWired = "1";
      document.addEventListener("click", (ev) => {
        const btn = ev.target && ev.target.closest && ev.target.closest("#foundations-lesson footer .academy-actions button, .foundations-action-plan .academy-actions button");
        if (!btn) return;
        const label = (btn.textContent || "").trim();
        if (!/Mark lesson complete|Completed|Next lesson|Review course|Mark course complete/.test(label)) return;
        const prog = loadProgress() || { currentLesson: 0, completed: [] };
        const idx = getCurrentLessonIndex();
        if (!prog.completed.includes(idx)) prog.completed.push(idx);
        prog.currentLesson = /Next lesson/.test(label) ? Math.min(idx + 1, lessonTitles.length - 1) : idx;
        saveProgress(prog);
        setTimeout(refreshProgress, 0);
      }, true);
    }

    // "Reset local progress"
    const resetBtn = document.querySelector(".academy-text-button");
    if (resetBtn && !resetBtn.dataset.wired) {
      resetBtn.dataset.wired = "1";
      resetBtn.addEventListener("click", () => {
        try { localStorage.removeItem(lessonProgressKey); } catch (_) {}
        try { localStorage.removeItem(briefKey); } catch (_) {}
        try { localStorage.removeItem(completionKey); } catch (_) {}
        refreshProgress();
      });
    }

    // "Begin with lesson 1" — resume at saved lesson or start at 0
    const heroActions = document.querySelector(".foundations-hero .academy-actions");
    const beginBtn = heroActions ? heroActions.querySelector(".academy-button:not(.secondary)") : null;
    if (beginBtn && !beginBtn.dataset.wired) {
      beginBtn.dataset.wired = "1";
      const prog = loadProgress();
      if (prog && prog.currentLesson > 0) {
        beginBtn.textContent = "Resume lesson " + (prog.currentLesson + 1);
        beginBtn.addEventListener("click", () => {
          const items = document.querySelectorAll(".foundations-path li button");
          const target = items[prog.currentLesson];
          if (target) target.click();
        });
      }
    }
  }

  function addResumeWidget() {
    if (document.querySelector("[data-foundations-resume]")) return;
    const prog = loadProgress();
    if (!prog || prog.completed.length === 0) return;
    const main = document.querySelector("#academy-main") || document.querySelector("main");
    if (!main) return;
    const pct = Math.round((prog.completed.length / lessonTitles.length) * 100);
    const nextIdx = prog.currentLesson || 0;
    const nextTitle = lessonTitles[nextIdx] || lessonTitles[0];
    const widget = document.createElement("div");
    widget.className = "foundations-resume-widget";
    widget.dataset.foundationsResume = "true";
    widget.innerHTML = `
      <span class="resume-eyebrow">AI Foundations · in progress</span>
      <div class="resume-row">
        <div>
          <strong>Pick up where you left off</strong>
          <p>Lesson ${nextIdx + 1}: ${nextTitle}</p>
        </div>
        <a href="/academy/courses/ai-foundations/" class="resume-btn">Continue →</a>
      </div>
      <div class="resume-bar"><div class="resume-bar-fill" style="width:${pct}%"></div></div>
      <p class="resume-meta">${prog.completed.length} of ${lessonTitles.length} lessons complete · ${pct}%</p>
    `;
    main.insertAdjacentElement("afterbegin", widget);
  }

  function downloadBrief(data) {
    const sections = [["Workflow problem", "problem"], ["Permitted scope and exclusions", "scope"], ["Approved evidence and source boundary", "evidence"], ["Meaningful human review", "review"], ["Success evidence", "measure"], ["Pause or recovery rule", "stop"]];
    const markdown = ["# My responsible AI experiment", "", "This private learning brief was created locally in the USD Vision AI Academy.", ""]
      .concat(sections.flatMap(([heading, key]) => [`## ${heading}`, data[key] || "Not yet defined.", ""]))
      .join("\n");
    const url = URL.createObjectURL(new Blob([markdown], { type: "text/markdown;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-responsible-ai-experiment.md";
    link.click();
    URL.revokeObjectURL(url);
  }

  function addStudio() {
    if (document.querySelector("[data-foundations-studio]")) return;
    const host = document.querySelector(".foundations-hero") || document.querySelector("#academy-main");
    if (!host) return;
    const saved = loadBrief();
    const section = document.createElement("section");
    section.className = "foundations-enhancement";
    section.dataset.foundationsStudio = "true";
    section.innerHTML = `
      <span class="eyebrow">Enhanced learning studio · private and browser-only</span>
      <h2>Learn the concept. Test the boundary. Defend the decision.</h2>
      <p>AI Foundations now includes a readiness diagnostic, consequence-based practice, deeper lesson explanations, and an authored local brief. Nothing you enter is sent to USD Vision AI or an external AI service.</p>
      <div class="foundations-enhancement-grid">
        <article class="foundations-enhancement-card"><strong>Who this course is for</strong><span>Working professionals, college learners, and early builders who want to understand AI clearly before using it in real work or projects.</span></article>
        <article class="foundations-enhancement-card"><strong>Before you begin</strong><span>You may know AI as a collection of tools, prompts, and bold claims, but be unsure when an answer is reliable or when a person must stay in control.</span></article>
        <article class="foundations-enhancement-card"><strong>After you complete it</strong><span>You will be able to define a safe first use, check what evidence it needs, and explain when to pause or ask a person for help.</span></article>
      </div>
      <div class="lens"><b>One course, two familiar lenses.</b> Every core concept uses the same learning standard. Workplace examples use teams and operations; study-and-project examples use campus services, course work, and student-built tools.</div>
      <div class="foundations-enhancement-grid">
        <article class="foundations-enhancement-card"><strong>1. Check your starting point</strong><span>Five short decisions reveal which concepts deserve extra attention.</span></article>
        <article class="foundations-enhancement-card"><strong>2. Practise under pressure</strong><span>See why a tempting answer fails before you widen scope or authority.</span></article>
        <article class="foundations-enhancement-card"><strong>3. Build a defensible brief</strong><span>Write a bounded 30-day experiment and keep it private on this device.</span></article>
      </div>
      <div data-diagnostic></div>
      <div data-scenarios></div>
      <form data-authored-brief>
        <span class="eyebrow">Capstone · authored locally</span>
        <h3>Write your responsible AI experiment</h3>
        <p class="small">Use a fictional or non-sensitive example. A good brief makes the scope, evidence, owner, success measure, and stop condition visible.</p>
        <label><strong>1. Workflow problem</strong><textarea name="problem" placeholder="Who has a repeated friction, and what outcome should improve?"></textarea></label>
        <label><strong>2. Permitted scope and exclusions</strong><textarea name="scope" placeholder="What may the system do, and what must it never decide or do?"></textarea></label>
        <label><strong>3. Approved evidence and source boundary</strong><textarea name="evidence" placeholder="Which maintained sources may it use? What stays excluded?"></textarea></label>
        <label><strong>4. Meaningful human review</strong><textarea name="review" placeholder="Who reviews, what do they see, and what authority do they have?"></textarea></label>
        <label><strong>5. Success evidence</strong><textarea name="measure" placeholder="How will you measure quality and value against a baseline?"></textarea></label>
        <label><strong>6. Pause or recovery rule</strong><textarea name="stop" placeholder="Which signal triggers a pause, who acts, and how does the team recover?"></textarea></label>
        <div class="brief-actions"><button type="button" class="primary" data-save-brief>Save privately on this device</button><button type="button" data-download-brief>Download Markdown brief</button></div>
        <div aria-live="polite" data-brief-status></div>
      </form>
      <section class="completion-list" data-completion-standard>
        <span class="eyebrow">Completion and portfolio standard</span>
        <h3>Finish with evidence you can explain.</h3>
        <p>Course completion is self-paced learning, not a professional certification. Use this checklist to make your completion meaningful.</p>
        <label><input type="checkbox" data-completion="lessons">I completed the lessons and checked my understanding.</label>
        <label><input type="checkbox" data-completion="practice">I completed the diagnostic and consequence-based practice.</label>
        <label><input type="checkbox" data-completion="capstone">I wrote, reviewed, and downloaded my own capstone brief.</label>
        <label><input type="checkbox" data-completion="reflection">I can explain the scope, evidence, human review, success measure, and pause rule in my brief.</label>
        <div aria-live="polite" data-completion-status></div>
        <div class="lens"><b>Accurate CV wording:</b> Completed USD Vision AI Academy — AI Foundations. Self-paced practical coursework in AI literacy, responsible AI use, verification, privacy, human oversight, and a 30-day AI experiment design.</div>
        <div class="lens"><b>Portfolio wording:</b> Designed a bounded AI workflow proposal with approved-source rules, human review, success metrics, and pause conditions as part of the USD Vision AI Academy AI Foundations capstone.</div>
      </section>`;
    host.insertAdjacentElement("afterend", section);

    section.querySelectorAll("textarea").forEach((field) => { field.value = saved[field.name] || ""; });

    const diagnosticHost = section.querySelector("[data-diagnostic]");
    diagnosticHost.innerHTML = `<span class="eyebrow">Readiness diagnostic</span><h3>Before you begin</h3><p>These checks are learning feedback, not a score or credential.</p>`;
    diagnostic.forEach(([question, options, answer, explanation], index) => {
      const fieldset = document.createElement("fieldset");
      fieldset.innerHTML = `<legend>${index + 1}. ${question}</legend>${options.map((option, optionIndex) => `<label><input type="radio" name="foundation-diagnostic-${index}" value="${optionIndex}">${option}</label>`).join("")}<button type="button" data-check="${index}">Check reasoning</button><div aria-live="polite" data-feedback="${index}"></div>`;
      fieldset.querySelector("button").addEventListener("click", () => {
        const selected = fieldset.querySelector("input:checked");
        const feedback = fieldset.querySelector("[data-feedback]");
        if (!selected) { feedback.className = "feedback incorrect"; feedback.textContent = "Choose an answer first; the purpose is to make your reasoning visible."; return; }
        const correct = Number(selected.value) === answer;
        feedback.className = `feedback ${correct ? "correct" : "incorrect"}`;
        feedback.textContent = `${correct ? "Sound judgment." : "Reconsider."} ${explanation}`;
      });
      diagnosticHost.appendChild(fieldset);
    });

    const scenarioHost = section.querySelector("[data-scenarios]");
    scenarioHost.innerHTML = `<span class="eyebrow">Consequence practice</span><h3>Choose the next move, then inspect the consequence.</h3><p>There is no real organisation or customer in these scenarios.</p>`;
    practiceScenarios.forEach((scenario) => {
      const fieldset = document.createElement("fieldset");
      fieldset.innerHTML = `<legend>${scenario.title}</legend><p>${scenario.prompt}</p>${scenario.options.map((option, index) => `<label><input type="radio" name="scenario-${scenario.title}" value="${index}">${option}</label>`).join("")}<button type="button">Inspect consequence</button><div aria-live="polite"></div>`;
      fieldset.querySelector("button").addEventListener("click", () => {
        const selected = fieldset.querySelector("input:checked");
        const feedback = fieldset.querySelector("div");
        if (!selected) { feedback.className = "feedback incorrect"; feedback.textContent = "Choose a next move before inspecting its consequence."; return; }
        const choice = Number(selected.value);
        feedback.className = `feedback ${choice === scenario.answer ? "correct" : "incorrect"}`;
        feedback.textContent = `${choice === scenario.answer ? "Defensible next move." : "This creates a control gap."} ${scenario.feedback[choice]}`;
      });
      scenarioHost.appendChild(fieldset);
    });

    const form = section.querySelector("[data-authored-brief]");
    form.addEventListener("input", () => saveBrief(form));
    section.querySelector("[data-save-brief]").addEventListener("click", () => {
      saveBrief(form);
      section.querySelector("[data-brief-status]").className = "feedback correct";
      section.querySelector("[data-brief-status]").textContent = "Saved privately in this browser. Nothing was submitted.";
    });
    section.querySelector("[data-download-brief]").addEventListener("click", () => {
      const values = saveBrief(form);
      downloadBrief(values);
      section.querySelector("[data-brief-status]").className = "feedback correct";
      section.querySelector("[data-brief-status]").textContent = "Your Markdown brief has downloaded. Your browser copy remains private.";
    });

    const completion = loadCompletion();
    const completionInputs = Array.from(section.querySelectorAll("[data-completion]"));
    const completionStatus = section.querySelector("[data-completion-status]");
    const refreshCompletion = () => {
      const state = {};
      completionInputs.forEach((input) => { state[input.dataset.completion] = input.checked; });
      try { localStorage.setItem(completionKey, JSON.stringify(state)); } catch (_) { /* browser storage is optional */ }
      const complete = completionInputs.every((input) => input.checked);
      completionStatus.className = `feedback ${complete ? "correct" : ""}`;
      completionStatus.textContent = complete
        ? "You have completed the Foundations learning standard. This records self-paced course completion only; it is not a professional certification."
        : "Complete each item when it reflects your real work. The goal is an artifact and explanation you can stand behind.";
    };
    completionInputs.forEach((input) => {
      input.checked = Boolean(completion[input.dataset.completion]);
      input.addEventListener("change", refreshCompletion);
    });
    refreshCompletion();
  }

  function addLessonExtension() {
    const lesson = document.querySelector("#foundations-lesson");
    if (!lesson) return;
    const heading = lesson.querySelector("h2");
    const reading = lesson.querySelector(".foundations-reading");
    if (!heading || !reading) return;
    const content = lessonExtensions[heading.textContent.trim()];
    if (!content) return;
    const existing = document.querySelector("[data-foundations-deep]");
    if (existing && existing.dataset.foundationsDeep === heading.textContent.trim()) return;
    if (existing) existing.remove();
    const extension = document.createElement("section");
    extension.className = "foundations-deep-dive";
    extension.dataset.foundationsDeep = heading.textContent.trim();
    extension.innerHTML = `<span class="eyebrow">Explain · examine · transfer</span><h3>Make the idea usable</h3><p>${content.explain}</p><p class="worked"><b>Workplace lens:</b> ${content.example}</p><p class="student-lens"><b>Study &amp; project lens:</b> ${content.student}</p><details><summary>Try a transfer exercise</summary><p>${content.challenge}</p><textarea aria-label="Private reflection for ${heading.textContent.trim()}" placeholder="Write a fictional or non-sensitive response. This note stays only on this device."></textarea><p class="small">${content.feedback}</p></details>`;
    reading.insertAdjacentElement("afterend", extension);
  }

  function correctDuration() {
    const body = document.body;
    if (!body) return;
    const swaps = [
      ["12 lessons · 4–5 hours · 100% browser-based", "17 lessons · about 2–2.5 hours · 100% browser-based"],
      ["12 lessons · about 1.5–2 hours · 100% browser-based", "17 lessons · about 2–2.5 hours · 100% browser-based"],
      ["This is a 4–5 hour guided foundation:", "This is a 2–2.5 hour guided foundation, with five new lessons for 2027:"],
      ["This is a 1.5–2 hour guided foundation:", "This is a 2–2.5 hour guided foundation, with five new lessons for 2027:"],
      ["In twelve lessons you learn", "In seventeen lessons you learn"]
    ];
    const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      for (const [a, b] of swaps) {
        if (node.nodeValue.includes(a)) node.nodeValue = node.nodeValue.replace(a, b);
      }
    }
  }

  // 2027 edition: five new lessons (F1-F5), built as standalone pages under /academy/courses/ai-foundations/2027/
  const plusKey = "usdvision-academy-foundations-plus-v1";
  const plusLessons = [
    ["accuracy-trap", "The 98% accuracy trap", 9, "Turn an accuracy claim into real counts of right and wrong decisions."],
    ["when-ai-agrees", "When AI agrees with you", 7, "Spot agreement that is not evidence, and get a real challenge."],
    ["check-the-document", "The document looks right. Is it?", 9, "Catch quiet errors in AI summaries of invoices and reports."],
    ["person-on-the-screen", "Can you trust the person on the screen?", 8, "Verify urgent requests for money, data or access."],
    ["what-you-still-know", "What should you still know yourself?", 7, "Delegate to AI without losing the skills you need to check it."]
  ];
  function addPlusLessons() {
    if (document.getElementById("foundations-2027")) return;
    const anchor = document.getElementById("foundations-path");
    if (!anchor) return;
    let done = {};
    try { done = (JSON.parse(localStorage.getItem(plusKey) || "{}").done) || {}; } catch (_) {}
    const count = plusLessons.filter((l, i) => done["f" + (i + 1)]).length;
    const sec = document.createElement("section");
    sec.id = "foundations-2027";
    sec.setAttribute("aria-label", "New lessons for 2027");
    sec.style.cssText = "margin:28px 0;padding:22px 24px;border:1px solid #c7d8ef;border-radius:16px;background:#f4f8fd";
    sec.innerHTML = '<span style="font-size:.8rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#0a6a8b">New for 2027 · part of the core path</span>' +
      '<h2 style="margin:6px 0 6px">Five lessons on judgment: F1 to F5</h2>' +
      '<p style="margin:0 0 10px">Short, hands-on lessons on the mistakes that cost real organisations money: accuracy claims, agreeable assistants, misread documents, deepfake requests and losing your own skills. About 40 minutes in total. ' + count + ' of 5 complete.</p>' +
      '<ol style="list-style:none;padding:0;margin:0">' + plusLessons.map((l, i) =>
        '<li style="display:flex;justify-content:space-between;gap:12px;background:#fff;border:1px solid #dbe4f0;border-radius:10px;padding:10px 14px;margin:8px 0"><span><b>F' + (i + 1) + '. <a href="/academy/courses/ai-foundations/2027/' + l[0] + '/">' + l[1] + '</a></b><br><span style="font-size:.9rem;color:#4a5a70">' + l[3] + '</span></span><span style="white-space:nowrap;font-weight:700;' + (done["f" + (i + 1)] ? 'color:#1d6b45">✓ Done' : 'color:#4a5a70">' + l[2] + ' min') + '</span></li>').join("") + '</ol>' +
      '<p style="margin:12px 0 0">When you have finished all 17 lessons: <a href="/academy/courses/ai-foundations/final/"><b>take the capstone and final assessment</b></a> (about 30 minutes, scored on our server) to earn your certificate. <a href="/academy/courses/ai-foundations/final/#cv">Why it is worth adding to your CV &rarr;</a></p>' +
      '<p style="margin:8px 0 0;font-size:.9rem">New here? Start with the free lab: <a href="/academy/labs/accuracy-trap/">How a useless AI scores 99% accuracy</a>.</p>';
    anchor.insertAdjacentElement("afterend", sec);
  }

  function install() {
    style();
    if (academyHomePath()) {
      addResumeWidget();
      return;
    }
    if (!coursePath()) return;
    correctDuration();
    addPlusLessons();
    addStudio();
    addLessonExtension();
    refreshProgress();
    wireButtons();
    addRolePicker();
    renderRoleCallout();
    runPreAssessment();
    addCertDownload();
    addLessonAssessment();
    addGlossaryPanel();
    highlightGlossaryTerms();
  }

  // ── Feature 1: Certificate of completion ──────────────────────────────
  function addCertDownload() {
    if (!coursePath()) return;
    const completionSection = document.querySelector("[data-completion-standard]");
    if (!completionSection) return;
    if (document.querySelector("[data-cert-btn]")) return;
    const prog = loadProgress();
    const completion = loadCompletion();
    const allLessons = prog && prog.completed && prog.completed.length >= lessonTitles.length;
    const allChecks = ["lessons", "practice", "capstone", "reflection"].every(k => completion[k]);
    const unlocked = allLessons && allChecks;
    const wrapper = document.createElement("div");
    wrapper.dataset.certBtn = "1";
    wrapper.style.marginTop = "1rem";
    if (unlocked) {
      const btn = document.createElement("button");
      btn.className = "primary";
      btn.textContent = "Get your certificate + add to LinkedIn";
      btn.style.marginTop = ".25rem";
      btn.addEventListener("click", () => { window.location.href = "/academy/certificate/?course=F"; });
      wrapper.appendChild(btn);
    } else {
      const note = document.createElement("p");
      note.className = "small";
      note.style.color = "#666";
      note.textContent = "Complete all 12 lessons and all four completion checklist items to unlock your certificate.";
      wrapper.appendChild(note);
    }
    completionSection.appendChild(wrapper);
    runPostAssessment();
  }

  // ── Feature 2: Assessment checkpoints ─────────────────────────────────
  const lessonAssessments = {
    "AI literacy: useful systems, not magic": { scenario: "A manager says: 'Let’s just buy the AI tool and have support use it.' What is the most useful next question?", options: ["Which tool has the best reviews?", "What specific repeated task should it improve, and who checks the output?", "How much does it cost per month?"], answer: 1, explanation: "A tool name and a team are not a system. Naming the task, boundary, and accountable person makes the proposal testable." },
    "How learning systems learn": { scenario: "A model trained on last year’s customer queries is 94% accurate on a test set. Is it ready for production?", options: ["Yes — 94% is very high accuracy.", "Not necessarily — the test set may not represent changed conditions, excluded users, or higher-consequence cases.", "Yes, as long as it is monitored."], answer: 1, explanation: "Historic accuracy on a convenient test set does not prove readiness. Relevant future conditions, edge cases, and error consequences must also be evaluated." },
    "Data is a design decision": { scenario: "A dataset labels customer cases as ‘resolved’ when a ticket is closed within 5 minutes. What is the main concern?", options: ["The labels are probably accurate enough.", "Fast closure may measure speed, not actual problem resolution — the proxy may reward the wrong outcome.", "More data will fix any labelling issues."], answer: 1, explanation: "A metric that is easy to collect is not necessarily the right label. Optimising the proxy can diverge from the real goal." },
    "Language models: plausible is not proven": { scenario: "An AI answer about a refund policy sounds confident and detailed. What must you check before sharing it with a customer?", options: ["Whether it is longer than the previous answer.", "Whether the claims match the current approved policy document.", "Whether the model’s confidence score is above 0.9."], answer: 1, explanation: "Fluency and confidence in tone are not evidence. Only the current approved source confirms whether a policy claim is accurate." },
    "Instructions, context, and source quality": { scenario: "A prompt says ‘Answer questions using company policy.’ What is still missing for a production deployment?", options: ["Nothing — the instruction is clear.", "A named, maintained policy source, an exception boundary, and an escalation route for uncertain cases.", "A longer, more detailed instruction."], answer: 1, explanation: "An instruction cannot repair a stale or missing source. Source quality, exception handling, and escalation paths must be designed separately." },
    "Capability, uncertainty, and verification": { scenario: "An AI explanation of an invoice discrepancy looks correct. What should happen before anyone adjusts the payment?", options: ["Nothing — the explanation is clear.", "Check the explanation against the actual invoice and ledger records before any payment change.", "Ask the AI to re-explain it once more."], answer: 1, explanation: "A fluent explanation is not a financial record. Consequential actions need verification against primary sources, not just a plausible account." },
    "Assistants, automation, and agents": { scenario: "A team wants an AI agent to automatically send supplier change requests when it detects a price discrepancy. What is the right first step?", options: ["Deploy it immediately — automation saves time.", "Start with an assistant that prepares the request for a trained person to review and send.", "Give the agent full administrator access so it can act quickly."], answer: 1, explanation: "Automatic external actions require demonstrated value, audit records, and recovery paths first. Start with the least authority that still helps." },
    "Privacy, security, and permission boundaries": { scenario: "An internal knowledge assistant can technically access every shared folder in the organisation. Should it?", options: ["Yes — broad access makes it more helpful.", "No — it should use only the maintained approved sources for its permitted task.", "Only if no one complains."], answer: 1, explanation: "Accessible is not the same as approved. Start with the smallest data set that performs the permitted job, and enforce access outside the model instruction." },
    "Human oversight and people impact": { scenario: "A reviewer is shown an AI recommendation and clicks Approve without reading it. Is this meaningful oversight?", options: ["Yes — a human made the decision.", "No — meaningful oversight requires time, relevant evidence, authority to override, and a way to escalate.", "Yes, as long as the reviewer is qualified."], answer: 1, explanation: "A rubber-stamp approval creates the appearance of control without the substance. Reviewers need context, authority, and an escalation path." },
    "Finding a worthwhile AI opportunity": { scenario: "A team wants to use AI because a competitor announced they are. Is this a good reason to start?", options: ["Yes — staying competitive is important.", "Not on its own — a worthwhile use starts with a repeated friction, a visible baseline, and a safe first scope.", "Yes, as long as it is cheap."], answer: 1, explanation: "A tool name or a competitor announcement is not a business case. A testable improvement claim with a named user, baseline, and scope is." },
    "Evidence, economics, and operating reality": { scenario: "A pilot showed 30% faster first-response times. The team wants to expand to all support channels immediately. What should they check first?", options: ["Nothing — the result is clear.", "Whether the pilot excluded difficult cases, hid review effort, and whether source maintenance and incident costs were included.", "Whether the model is the latest version."], answer: 1, explanation: "A positive pilot can be true and still be incomplete. Expansion requires representative evidence and a clear view of full operating costs." },
    "Capstone: a responsible first 30 days": { scenario: "A 30-day experiment produced positive results for a small team. A stakeholder wants to announce a company-wide rollout. What should happen first?", options: ["Agree — results are results.", "Review whether the evidence covers diverse users and conditions, whether controls are proven, and whether a pause rule exists.", "Wait for more AI tools to become available."], answer: 1, explanation: "A small positive result is evidence for a decision, not a mandate for expansion. Scope, evidence quality, controls, and reversibility must all be visible." }
  };

  // ── Feature 3: Glossary ───────────────────────────────────────────────
  const glossary = [
    { term: "Training", def: "The process of adjusting a model’s internal parameters using examples or feedback until it performs the intended task." },
    { term: "Inference", def: "Applying a trained, fixed model to a new input to produce an output — this is what happens when you use an AI tool." },
    { term: "Model", def: "A mathematical function whose parameters were set during training; it maps inputs to outputs." },
    { term: "Parameter", def: "A numerical weight inside a model that is adjusted during training and fixed during inference." },
    { term: "Prompt", def: "The text or input you provide to a language model to guide what it generates." },
    { term: "Context window", def: "The maximum amount of text a language model can attend to in a single call, including the prompt and the generated response." },
    { term: "Token", def: "The unit a language model processes — roughly a word or word fragment; both input and output count toward context limits." },
    { term: "Hallucination", def: "A confident-sounding model output that is factually incorrect or unsupported by the available evidence." },
    { term: "Temperature", def: "A setting that controls how random or deterministic a model’s outputs are; higher values produce more varied responses." },
    { term: "Embedding", def: "A numerical representation of text in a high-dimensional space, used to measure semantic similarity." },
    { term: "Fine-tuning", def: "Continuing the training of a pre-trained model on a narrower dataset to specialise its behaviour for a specific task." },
    { term: "Retrieval-augmented generation", def: "A design pattern that fetches relevant documents at query time and supplies them as context to a language model, grounding its answer in a maintained source." },
    { term: "Agent", def: "An AI system that can select actions and use tools — not just produce text — often running multiple steps before returning a result." },
    { term: "Tool use", def: "The ability of a model to call external functions (search, code execution, APIs) during a generation, expanding what it can do beyond text." },
    { term: "System prompt", def: "Instructions given to a language model at the start of a session, before the user’s input, to shape its behaviour and persona." },
    { term: "Grounding", def: "Connecting a model’s output to a specific, verifiable source — reducing reliance on parametric knowledge alone." },
    { term: "Latency", def: "The time between sending a request to a model and receiving the first token of its response." },
    { term: "Throughput", def: "How many requests or tokens a model can process in a given time period — relevant for production system design." },
    { term: "Overfitting", def: "When a model performs well on training data but poorly on new data, because it has memorised patterns rather than generalised." },
    { term: "Bias", def: "Systematic errors in model outputs that reflect imbalances or design choices in training data, labels, or objectives." },
    { term: "Evaluation", def: "The process of measuring how well a model performs on a defined task, using metrics and test cases chosen to reflect real use." },
    { term: "Human-in-the-loop", def: "A system design where a person reviews, corrects, or approves model outputs before they take effect." },
    { term: "Least privilege", def: "Giving a system only the permissions it needs for its permitted task — a key principle for safe AI system design." },
    { term: "Audit log", def: "A tamper-evident record of actions taken by a system, essential for oversight, incident investigation, and accountability." },
    { term: "Escalation path", def: "A defined route for passing an uncertain, sensitive, or high-consequence case to a qualified human for review." },
    { term: "Responsible AI", def: "Designing, deploying, and operating AI systems so that their benefits are real, their harms are limited, and affected people have recourse." },
    { term: "Generative AI", def: "Models that produce new content — text, images, code, audio — rather than classifying or predicting from a fixed label set." },
    { term: "Foundation model", def: "A large model trained on broad data that can be adapted to many tasks, often by prompting or fine-tuning." },
    { term: "Capability", def: "What a model can do — the set of tasks it performs reliably enough to be useful in a given context." },
    { term: "Scope", def: "The boundary of what an AI system is permitted to do, what data it may use, and what decisions it may influence." }
  ];

  function addLessonAssessment() {
    const lesson = document.querySelector("#foundations-lesson");
    if (!lesson) return;
    const heading = lesson.querySelector("h2");
    const deep = document.querySelector("[data-foundations-deep]");
    if (!heading || !deep) return;
    const title = heading.textContent.trim();
    const assessment = lessonAssessments[title];
    if (!assessment) return;
    const existing = document.querySelector("[data-lesson-assessment]");
    if (existing) {
      if (existing.dataset.forLesson === title) return;
      existing.remove();
    }
    const assessKey = "usdvision-academy-foundations-assessments-v1";
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(assessKey) || "{}"); } catch (_) {}
    const answered = saved[title];
    const slugName = "assess-" + title.replace(/\W+/g, "-");
    const section = document.createElement("section");
    section.className = "foundations-enhancement";
    section.dataset.lessonAssessment = "1";
    section.dataset.forLesson = title;
    section.innerHTML = `<span class="eyebrow">Checkpoint · judgment scenario</span><h3 style="margin-top:.3rem">Apply the idea</h3><fieldset style="border:0;padding:0;margin:0"><legend style="font-weight:600;margin-bottom:.6rem">${assessment.scenario}</legend>${assessment.options.map((opt, i) => `<label><input type="radio" name="${slugName}" value="${i}">${opt}</label>`).join("")}</fieldset><button type="button" class="primary" style="margin-top:.75rem" data-assess-check>Check judgment</button><div aria-live="polite" data-assess-feedback></div>`;
    if (answered !== undefined) {
      const fb = section.querySelector("[data-assess-feedback]");
      fb.className = `feedback ${answered === assessment.answer ? "correct" : "incorrect"}`;
      fb.textContent = `${answered === assessment.answer ? "Sound judgment." : "Reconsider."} ${assessment.explanation}`;
      const inp = section.querySelectorAll("input")[answered];
      if (inp) inp.checked = true;
    }
    section.querySelector("[data-assess-check]").addEventListener("click", () => {
      const selected = section.querySelector("input:checked");
      const fb = section.querySelector("[data-assess-feedback]");
      if (!selected) { fb.className = "feedback incorrect"; fb.textContent = "Choose an option to check your judgment."; return; }
      const choice = Number(selected.value);
      const correct = choice === assessment.answer;
      fb.className = `feedback ${correct ? "correct" : "incorrect"}`;
      fb.textContent = `${correct ? "Sound judgment." : "Reconsider."} ${assessment.explanation}`;
      saved[title] = choice;
      try { localStorage.setItem(assessKey, JSON.stringify(saved)); } catch (_) {}
    });
    deep.insertAdjacentElement("afterend", section);
  }

  function addGlossaryPanel() {
    if (!coursePath()) return;
    if (document.querySelector("[data-foundations-glossary]")) return;
    const lesson = document.querySelector("#foundations-lesson");
    if (!lesson) return;
    const panel = document.createElement("details");
    panel.className = "foundations-enhancement";
    panel.dataset.foundationsGlossary = "1";
    panel.style.marginTop = "1.5rem";
    panel.innerHTML = `<summary style="font-weight:700;cursor:pointer;list-style:none;display:flex;align-items:center;gap:.5rem"><span>&#128218;</span> AI Foundations Glossary <span style="font-size:.8rem;font-weight:400;color:#0a6a8b;margin-left:.3rem">${glossary.length} terms</span></summary><div style="margin-top:1rem"><input type="search" placeholder="Search terms…" aria-label="Search glossary" data-gloss-search style="box-sizing:border-box;width:100%;padding:.6rem .8rem;border:1px solid #9db9d4;border-radius:.5rem;font:inherit;margin-bottom:.75rem"><dl data-gloss-list style="margin:0;display:grid;gap:.5rem"></dl></div>`;
    const dl = panel.querySelector("[data-gloss-list]");
    const renderGloss = (filter) => {
      const q = (filter || "").toLowerCase();
      dl.innerHTML = "";
      glossary.filter(g => !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)).forEach(g => {
        const dt = document.createElement("dt");
        dt.style.cssText = "font-weight:700;color:#10233f;padding:.5rem .75rem .1rem;margin:0";
        dt.textContent = g.term;
        const dd = document.createElement("dd");
        dd.style.cssText = "margin:0;padding:.1rem .75rem .5rem 1.5rem;color:#444;font-size:.93rem;border-bottom:1px solid #eef2f8;line-height:1.55";
        dd.textContent = g.def;
        dl.appendChild(dt);
        dl.appendChild(dd);
      });
    };
    renderGloss("");
    panel.querySelector("[data-gloss-search]").addEventListener("input", e => renderGloss(e.target.value));
    lesson.appendChild(panel);
  }

  function highlightGlossaryTerms() {
    const lesson = document.querySelector("#foundations-lesson");
    if (!lesson || lesson.dataset.glossHighlighted) return;
    let tooltip = document.getElementById("gloss-tooltip");
    if (!tooltip) {
      tooltip = document.createElement("div");
      tooltip.id = "gloss-tooltip";
      tooltip.setAttribute("role", "tooltip");
      document.body.appendChild(tooltip);
    }
    const terms = glossary.map(g => ({ term: g.term, def: g.def, re: new RegExp("\\b" + g.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i") }));
    const walker = document.createTreeWalker(lesson, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (["SCRIPT", "STYLE", "INPUT", "TEXTAREA", "BUTTON", "A"].includes(p.tagName)) return NodeFilter.FILTER_REJECT;
        if (p.closest("[data-foundations-glossary],[data-lesson-assessment]")) return NodeFilter.FILTER_REJECT;
        if (p.classList.contains("gloss-term")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const seen = new Set();
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(node => {
      const matched = terms.find(t => !seen.has(t.term) && t.re.test(node.nodeValue));
      if (!matched) return;
      seen.add(matched.term);
      const idx = node.nodeValue.search(matched.re);
      if (idx < 0) return;
      const before = node.nodeValue.slice(0, idx);
      const word = node.nodeValue.slice(idx, idx + matched.term.length);
      const after = node.nodeValue.slice(idx + matched.term.length);
      const span = document.createElement("span");
      span.className = "gloss-term";
      span.dataset.glossTerm = matched.term;
      span.textContent = word;
      span.setAttribute("tabindex", "0");
      span.setAttribute("title", matched.def);
      const show = () => {
        tooltip.textContent = matched.def;
        try {
          const r = span.getBoundingClientRect();
          tooltip.style.left = Math.max(8, r.left + window.scrollX) + "px";
          tooltip.style.top = (r.bottom + window.scrollY + 6) + "px";
        } catch (_) {}
        tooltip.classList.add("visible");
      };
      const hide = () => tooltip.classList.remove("visible");
      span.addEventListener("mouseenter", show);
      span.addEventListener("focus", show);
      span.addEventListener("mouseleave", hide);
      span.addEventListener("blur", hide);
      const frag = document.createDocumentFragment();
      if (before) frag.appendChild(document.createTextNode(before));
      frag.appendChild(span);
      if (after) frag.appendChild(document.createTextNode(after));
      try { node.parentNode.replaceChild(frag, node); } catch (_) {}
    });
    lesson.dataset.glossHighlighted = "1";
  }

  // ── Phase 2 · Feature A: Role-specific pathways ───────────────────────
  const roleKey = "usdvision-academy-foundations-role-v1";
  const roleLabels = { legal: "Legal", finance: "Finance", hr: "HR", operations: "Operations" };
  let sessionRole = null; // fallback when browser storage is unavailable

  const roleCallouts = {
    "AI literacy: useful systems, not magic": {
      legal: "AI tools that draft contracts or summarise precedents still need a named lawyer to own every output. Name the task, the evidence source, and the reviewer before any tool goes live.",
      finance: "AI tools that model forecasts or flag anomalies still need a named analyst to own every number. Define the task, the data source, and the sign-off before deployment.",
      hr: "AI tools that screen CVs or draft job descriptions still need a named HR professional to own every decision. Name the task, the boundary, and who checks the output.",
      operations: "AI tools that schedule, route, or flag exceptions still need a named operator to own every action. Define the task, the data source, and the escalation path first."
    },
    "How learning systems learn": {
      legal: "A model trained on past legal outcomes inherits the biases of past courts and counsel. Know what the training distribution was before trusting a prediction.",
      finance: "A model trained on historical financials inherits past accounting choices and market regimes. Understand the training window before trusting a forecast.",
      hr: "A model trained on past hiring decisions inherits past bias. Audit training data for demographic skew before using any candidate-scoring tool.",
      operations: "A model trained on past ops data inherits past bottlenecks and seasonal patterns. Know the training window and what edge cases were excluded."
    },
    "Data is a design decision": {
      legal: "“Resolved” in a matter-management system may mean settled, won, or simply closed. The label drives the model — verify what it actually measures.",
      finance: "“Profitable” in a training set depends on accounting method and reporting period. Know how the label was constructed before trusting a model trained on it.",
      hr: "“High performer” in an HR system often reflects manager bias, not output. Question every label before training or buying a people-analytics tool.",
      operations: "“On time” in an ops system may mean the ticket closed, not the problem resolved. Verify what your labels actually measure."
    },
    "Language models: plausible is not proven": {
      legal: "A fluent contract summary is not a legally verified one. Cite the clause, the jurisdiction, and the reviewer — never the model’s confidence.",
      finance: "A fluent earnings summary is not an audited one. Cite the source document and the analyst who verified it — never the model’s output alone.",
      hr: "A fluent job-match explanation is not a lawful one. Employment law in most jurisdictions requires that decisions can be explained by a qualified person, not an AI.",
      operations: "A fluent incident summary is not a root-cause analysis. Verify every claim against the source log or ticket before acting on it."
    },
    "Instructions, context, and source quality": {
      legal: "A legal AI tool is only as current as its last source update. Know the cutoff date of every knowledge base your tools use — statutes change.",
      finance: "A finance AI tool is only as current as its last data feed. Know the lag between source and model, especially for rates, prices, and regulatory thresholds.",
      hr: "An HR AI tool is only as current as its last policy update. Know when each tool’s knowledge base was last refreshed — employment law changes frequently.",
      operations: "An ops AI tool is only as current as its last configuration update. Know the lag between process change and model knowledge."
    },
    "Capability, uncertainty, and verification": {
      legal: "Before acting on an AI-generated legal summary, check it against the source document and have a qualified lawyer confirm any consequential claim.",
      finance: "Before acting on an AI-generated financial figure, check it against the source ledger and have a qualified analyst confirm any consequential number.",
      hr: "Before acting on an AI-generated HR recommendation, check it against policy and have a qualified HR professional confirm any consequential decision.",
      operations: "Before acting on an AI-generated ops recommendation, check it against the live system state and have a qualified operator confirm any consequential action."
    },
    "Assistants, automation, and agents": {
      legal: "Start with an assistant that drafts contract summaries for a lawyer to review — not an agent that files or signs. Build trust in the output before expanding scope.",
      finance: "Start with an assistant that flags anomalies for an analyst to review — not an agent that adjusts entries. Build trust in the output before expanding scope.",
      hr: "Start with an assistant that drafts interview questions or offer letters for HR review — not an agent that sends them. Build trust in the output before expanding scope.",
      operations: "Start with an assistant that surfaces exceptions for an operator to act on — not an agent that reroutes or escalates automatically. Build trust before expanding scope."
    },
    "Privacy, security, and permission boundaries": {
      legal: "Client privilege is not preserved by policy alone — every legal AI tool that processes client data needs a data-processing agreement and a named data controller.",
      finance: "Client and regulatory data fed into AI tools must stay within agreed jurisdictions. Know where your finance AI vendor processes and stores data before connecting any source.",
      hr: "Candidate and employee data fed into AI tools carries GDPR, CCPA, and local employment law obligations. Know your legal basis for each processing activity before connecting any HR data source.",
      operations: "Operational data fed into AI tools may include PII from customers or staff. Map every data flow before connecting a live ops system to any AI tool."
    },
    "Human oversight and people impact": {
      legal: "A lawyer who approves an AI summary without reading the source document is not providing meaningful oversight — and may be providing a false assurance to a client.",
      finance: "A finance professional who approves an AI-generated report without checking the underlying data is not providing meaningful oversight — and carries the liability for any error.",
      hr: "An HR professional who approves an AI screening decision without reviewing the evidence is not providing meaningful oversight — and exposes the organisation to discrimination claims.",
      operations: "An ops lead who approves an AI-generated exception list without verifying the source data is not providing meaningful oversight — and may miss the real issue."
    },
    "Finding a worthwhile AI opportunity": {
      legal: "The highest-value legal AI opportunities are in high-volume, low-consequence tasks: first-pass contract review, precedent search, billing time classification. Start there.",
      finance: "The highest-value finance AI opportunities are in high-volume, low-consequence tasks: invoice matching, expense categorisation, variance flagging. Start there.",
      hr: "The highest-value HR AI opportunities are in high-volume, low-consequence tasks: FAQ response, onboarding document drafting, policy lookup. Start there.",
      operations: "The highest-value ops AI opportunities are in high-volume, low-consequence tasks: ticket routing, exception flagging, status summarisation. Start there."
    },
    "Evidence, economics, and operating reality": {
      legal: "A legal AI pilot that excluded complex matters, appeals, or cross-border work is not a reliable basis for firm-wide rollout. Check what the pilot excluded before expanding.",
      finance: "A finance AI pilot that excluded period-end close, audit queries, or regulatory reporting is not a reliable basis for org-wide rollout. Check what the pilot excluded.",
      hr: "An HR AI pilot that excluded sensitive cases, appeals, or minority-group candidates is not a reliable basis for org-wide rollout. Check what the pilot excluded.",
      operations: "An ops AI pilot that excluded peak-load periods, edge cases, or manual overrides is not a reliable basis for org-wide rollout. Check what the pilot excluded."
    },
    "Capstone: a responsible first 30 days": {
      legal: "A responsible first legal AI experiment: pick one high-volume, low-consequence task; name the source; set a human review step; measure accuracy against the existing process; decide at 30 days whether to expand, narrow, or stop.",
      finance: "A responsible first finance AI experiment: pick one high-volume, low-consequence task; name the data source; set a human review step; measure accuracy against the existing process; decide at 30 days whether to expand, narrow, or stop.",
      hr: "A responsible first HR AI experiment: pick one high-volume, low-consequence task; name the policy source; set a human review step; measure fairness and accuracy against the existing process; decide at 30 days whether to expand, narrow, or stop.",
      operations: "A responsible first ops AI experiment: pick one high-volume, low-consequence task; name the data source; set a human review step; measure accuracy and exception rate against the existing process; decide at 30 days whether to expand, narrow, or stop."
    }
  };

  function loadRole() {
    let stored = null;
    try { stored = localStorage.getItem(roleKey); } catch (_) { /* browser storage is optional */ }
    if (roleLabels[stored]) return stored;
    return roleLabels[sessionRole] ? sessionRole : null;
  }

  function addRolePicker() {
    if (!coursePath()) return;
    if (document.querySelector("[data-role-picker]")) return;
    const lesson = document.querySelector("#foundations-lesson");
    if (!lesson) return;
    const section = document.createElement("section");
    section.className = "foundations-enhancement";
    section.dataset.rolePicker = "1";
    section.setAttribute("aria-label", "Personalise this course for your role");
    section.innerHTML = `<span class="eyebrow">Personalise this course for your role</span><div class="role-picker-buttons" role="group" aria-label="Choose your role">${Object.keys(roleLabels).map((slug) => `<button type="button" class="role-btn" data-role="${slug}" aria-pressed="false">${roleLabels[slug]}</button>`).join("")}</div><p class="role-picker-status" aria-live="polite" data-role-status></p>`;
    const sync = () => {
      const role = loadRole();
      section.querySelectorAll("[data-role]").forEach((btn) => btn.setAttribute("aria-pressed", btn.dataset.role === role ? "true" : "false"));
      section.querySelector("[data-role-status]").textContent = role
        ? `Showing the ${roleLabels[role]} lens for each lesson.`
        : "Choose a role to add a short, role-specific lens to every lesson.";
    };
    section.querySelectorAll("[data-role]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sessionRole = btn.dataset.role;
        try { localStorage.setItem(roleKey, btn.dataset.role); } catch (_) { /* browser storage is optional */ }
        sync();
        renderRoleCallout();
      });
    });
    sync();
    lesson.insertAdjacentElement("beforebegin", section);
  }

  function renderRoleCallout() {
    const existing = document.querySelector("[data-role-callout]");
    const role = loadRole();
    const deep = document.querySelector("[data-foundations-deep]");
    const title = deep ? deep.dataset.foundationsDeep : "";
    const text = role && roleCallouts[title] ? roleCallouts[title][role] : "";
    if (!text) {
      if (existing) existing.remove();
      return;
    }
    // Runs on every install() tick: leave the DOM alone when nothing changed.
    if (existing && existing.dataset.forLesson === title && existing.dataset.role === role) return;
    if (existing) existing.remove();
    const callout = document.createElement("div");
    callout.className = "foundations-enhancement";
    callout.dataset.roleCallout = "1";
    callout.dataset.forLesson = title;
    callout.dataset.role = role;
    const label = document.createElement("span");
    label.className = "role-callout-label";
    label.textContent = `\u{1F3AF} ${roleLabels[role]} lens`;
    const body = document.createElement("p");
    body.textContent = text;
    callout.appendChild(label);
    callout.appendChild(body);
    // Keep a stable order (lesson extension → checkpoint → role lens) whichever is inserted first.
    const assessment = document.querySelector("[data-lesson-assessment]");
    const anchor = assessment && assessment.dataset.forLesson === title ? assessment : deep;
    anchor.insertAdjacentElement("afterend", callout);
  }

  // ── Phase 2 · Feature B: Pre/post assessment delta ────────────────────
  const preAssessKey = "usdvision-academy-foundations-preassess-v1";
  const postAssessKey = "usdvision-academy-foundations-postassess-v1";
  const assessShown = { pre: false, post: false }; // at most one prompt of each kind per page view

  const prePostQuestions = [
    { q: "An AI tool gives you a confident, detailed answer about a policy. What is the right next step?", options: ["Share it — the detail shows it is reliable.", "Check the claim against the current approved policy document before sharing.", "Ask the AI to give you a shorter version."], answer: 1 },
    { q: "A team wants to “use AI for customer support.” What is missing from this plan?", options: ["Nothing — it is clear enough to start.", "A named repeated task, the data source, a reviewer, and an escalation path.", "A larger budget."], answer: 1 },
    { q: "A pilot showed 30% faster response times. The team wants to roll out to all channels immediately. What should happen first?", options: ["Roll out — results are results.", "Check whether the pilot excluded difficult cases and whether review effort was counted.", "Wait for a newer model to become available."], answer: 1 },
    { q: "An AI agent can technically access every shared folder in the organisation. Should it?", options: ["Yes — broad access makes it more helpful.", "No — it should use only the approved sources for its permitted task.", "Only if the team leader agrees."], answer: 1 },
    { q: "A reviewer approves every AI recommendation without reading them. Is this meaningful oversight?", options: ["Yes — a human made the decision.", "No — meaningful oversight requires time, evidence, authority to override, and an escalation path.", "Yes, as long as the reviewer is qualified."], answer: 1 }
  ];

  function loadAssess(key) {
    try { return JSON.parse(localStorage.getItem(key) || "null"); } catch (_) { return null; }
  }

  function saveAssess(key, data) {
    try { localStorage.setItem(key, JSON.stringify(data)); } catch (_) { /* browser storage is optional */ }
  }

  function isLessonOne() {
    // URL slug first (exact segment, so lesson-10/11/12 never match), then the rendered lesson heading.
    if (/\/lesson-1(\/|$)/.test(location.pathname)) return true;
    const heading = document.querySelector("[data-lesson-title]") || document.querySelector("#foundations-lesson h2");
    return Boolean(heading) && heading.textContent.trim() === lessonTitles[0];
  }

  function showAssessmentModal(heading, subtext, onSubmit, options) {
    const opts = options || {};
    if (document.getElementById("foundations-assess-modal")) return;
    const previousFocus = document.activeElement;
    const overlay = document.createElement("div");
    overlay.id = "foundations-assess-modal";
    overlay.innerHTML = `<div class="foundations-enhancement assess-card" role="dialog" aria-modal="true" aria-labelledby="foundations-assess-title" aria-describedby="foundations-assess-sub"><span class="eyebrow">AI Foundations check-in</span><h2 id="foundations-assess-title" tabindex="-1">${heading}</h2><p id="foundations-assess-sub">${subtext}</p><form data-assess-form novalidate>${prePostQuestions.map((item, i) => `<fieldset><legend>${i + 1}. ${item.q}</legend>${item.options.map((option, j) => `<label><input type="radio" name="prepost-q${i}" value="${j}">${option}</label>`).join("")}</fieldset>`).join("")}<div aria-live="polite" data-assess-status></div><div class="assess-actions"><button type="submit" class="primary">Submit answers</button>${opts.skipLabel ? `<button type="button" class="assess-skip" data-assess-skip>${opts.skipLabel}</button>` : ""}</div></form></div>`;
    const card = overlay.querySelector(".assess-card");
    const form = overlay.querySelector("[data-assess-form]");
    const status = overlay.querySelector("[data-assess-status]");
    const onKey = (event) => {
      if (event.key === "Escape") { close(); return; } // dismiss for this page view only
      if (event.key !== "Tab") return;
      const focusable = Array.from(card.querySelectorAll("input,button,[tabindex='-1']")).filter((el) => !el.disabled);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    const close = () => {
      overlay.remove();
      document.removeEventListener("keydown", onKey);
      if (previousFocus && typeof previousFocus.focus === "function") { try { previousFocus.focus(); } catch (_) {} }
    };
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const answers = prePostQuestions.map((_, i) => {
        const selected = form.querySelector(`input[name="prepost-q${i}"]:checked`);
        return selected ? Number(selected.value) : null;
      });
      const missing = answers.indexOf(null);
      if (missing >= 0) {
        status.className = "feedback incorrect";
        status.textContent = `Please choose an answer for question ${missing + 1}.`;
        const target = form.querySelector(`input[name="prepost-q${missing}"]`);
        if (target) target.focus();
        return;
      }
      const score = answers.reduce((total, answer, i) => total + (answer === prePostQuestions[i].answer ? 1 : 0), 0);
      close();
      onSubmit({ score, answers });
    });
    const skip = overlay.querySelector("[data-assess-skip]");
    if (skip) skip.addEventListener("click", () => { close(); if (opts.onSkip) opts.onSkip(); });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(overlay);
    overlay.querySelector("#foundations-assess-title").focus();
  }

  function runPreAssessment() {
    if (!coursePath() || assessShown.pre) return;
    if (document.getElementById("foundations-assess-modal")) return;
    if (!isLessonOne()) return;
    if (loadAssess(preAssessKey)) return;
    // Only a true starting point: learners who already completed lessons are past "before you begin".
    const prog = loadProgress();
    if (prog && Array.isArray(prog.completed) && prog.completed.length > 0) return;
    assessShown.pre = true;
    showAssessmentModal(
      "Quick check-in before you begin (5 questions)",
      "No right or wrong here — just your current thinking. We’ll ask again at the end to show your progress.",
      (result) => saveAssess(preAssessKey, { score: result.score, answers: result.answers, done: true, skipped: false }),
      { skipLabel: "Skip for now", onSkip: () => saveAssess(preAssessKey, { skipped: true }) }
    );
  }

  function certUnlocked() {
    const prog = loadProgress();
    const completion = loadCompletion();
    const allLessons = Boolean(prog && prog.completed && prog.completed.length >= lessonTitles.length);
    return allLessons && ["lessons", "practice", "capstone", "reflection"].every((k) => completion[k]);
  }

  function renderDeltaCard(post) {
    if (!post || !post.done) return;
    const certWrap = document.querySelector("[data-cert-btn]");
    if (!certWrap) return;
    const existing = document.querySelector("[data-delta-card]");
    if (existing) existing.remove();
    const total = prePostQuestions.length;
    const pre = loadAssess(preAssessKey);
    const hasPre = Boolean(pre && pre.done && typeof pre.score === "number");
    const diff = hasPre ? post.score - pre.score : 0;
    let message;
    let tone = "delta-neutral";
    if (!hasPre) message = "You skipped the starting check-in, so there is no before score to compare.";
    else if (diff > 0) { message = `You improved by +${diff} point${diff === 1 ? "" : "s"}`; tone = "delta-improved"; }
    else if (diff === 0) message = "Same score — you were already thinking this way.";
    else message = `Your score changed by ${diff}. Revisit the lessons on verification, scope, and oversight.`;
    const card = document.createElement("div");
    card.className = "foundations-enhancement delta-card";
    card.dataset.deltaCard = "1";
    card.setAttribute("aria-live", "polite");
    card.innerHTML = `<span class="eyebrow">Your progress check-in</span><p class="delta-scores">Before: ${hasPre ? `${pre.score}/${total}` : "—"} → After: ${post.score}/${total}</p><p class="${tone}">${message}</p>`;
    certWrap.insertAdjacentElement("afterend", card);
  }

  function runPostAssessment() {
    if (!coursePath()) return;
    const post = loadAssess(postAssessKey);
    if (post && post.done) { renderDeltaCard(post); return; }
    if (assessShown.post || document.getElementById("foundations-assess-modal")) return;
    if (!certUnlocked()) return;
    assessShown.post = true;
    showAssessmentModal(
      "You’ve completed the course — one more check-in",
      "The same five questions you saw at the start. Answer with your current thinking to see how it has changed.",
      (result) => {
        const saved = { score: result.score, answers: result.answers, done: true };
        saveAssess(postAssessKey, saved);
        renderDeltaCard(saved);
      },
      { skipLabel: "Not now" }
    );
  }

  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; install(); });
  }).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(install, 800);
  install();
})();
