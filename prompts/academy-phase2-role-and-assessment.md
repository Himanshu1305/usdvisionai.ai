# Academy Phase 2 — Role Pathways + Pre/Post Assessment

## Scope
Implement two features in `/home/claude/usdvisionai.ai/shadcn-ui/public/assets/foundations-enhancement.js`.
No other files touched. No backend. All state via localStorage.

---

## Feature A — Role-Specific Pathways

### What it does
A role picker rendered at the top of the course page (inside `#foundations-lesson` or just before it).
Roles: **Legal**, **Finance**, **HR**, **Operations**.
Chosen role is saved to `localStorage` key `usdvision-academy-foundations-role-v1`.
Once a role is selected, each lesson shows a small "What this means for [Role]" callout block
below the lesson extension section (`[data-foundations-deep]`).

### Role callouts — 12 lessons × 4 roles
(All 48 callouts defined as a constant `roleCallouts` keyed by lesson title then role slug.)

**Roles and slugs:** `legal`, `finance`, `hr`, `operations`

**Lesson title → role callout text:**

| Lesson | legal | finance | hr | operations |
|--------|-------|---------|-----|------------|
| AI literacy: useful systems, not magic | AI tools that draft contracts or summarise precedents still need a named lawyer to own every output. Name the task, the evidence source, and the reviewer before any tool goes live. | AI tools that model forecasts or flag anomalies still need a named analyst to own every number. Define the task, the data source, and the sign-off before deployment. | AI tools that screen CVs or draft job descriptions still need a named HR professional to own every decision. Name the task, the boundary, and who checks the output. | AI tools that schedule, route, or flag exceptions still need a named operator to own every action. Define the task, the data source, and the escalation path first. |
| How learning systems learn | A model trained on past legal outcomes inherits the biases of past courts and counsel. Know what the training distribution was before trusting a prediction. | A model trained on historical financials inherits past accounting choices and market regimes. Understand the training window before trusting a forecast. | A model trained on past hiring decisions inherits past bias. Audit training data for demographic skew before using any candidate-scoring tool. | A model trained on past ops data inherits past bottlenecks and seasonal patterns. Know the training window and what edge cases were excluded. |
| Data is a design decision | "Resolved" in a matter-management system may mean settled, won, or simply closed. The label drives the model — verify what it actually measures. | "Profitable" in a training set depends on accounting method and reporting period. Know how the label was constructed before trusting a model trained on it. | "High performer" in an HR system often reflects manager bias, not output. Question every label before training or buying a people-analytics tool. | "On time" in an ops system may mean the ticket closed, not the problem resolved. Verify what your labels actually measure. |
| Language models: plausible is not proven | A fluent contract summary is not a legally verified one. Cite the clause, the jurisdiction, and the reviewer — never the model's confidence. | A fluent earnings summary is not an audited one. Cite the source document and the analyst who verified it — never the model's output alone. | A fluent job-match explanation is not a lawful one. Employment law in most jurisdictions requires that decisions can be explained by a qualified person, not an AI. | A fluent incident summary is not a root-cause analysis. Verify every claim against the source log or ticket before acting on it. |
| Instructions, context, and source quality | A legal AI tool is only as current as its last source update. Know the cutoff date of every knowledge base your tools use — statutes change. | A finance AI tool is only as current as its last data feed. Know the lag between source and model, especially for rates, prices, and regulatory thresholds. | An HR AI tool is only as current as its last policy update. Know when each tool's knowledge base was last refreshed — employment law changes frequently. | An ops AI tool is only as current as its last configuration update. Know the lag between process change and model knowledge. |
| Capability, uncertainty, and verification | Before acting on an AI-generated legal summary, check it against the source document and have a qualified lawyer confirm any consequential claim. | Before acting on an AI-generated financial figure, check it against the source ledger and have a qualified analyst confirm any consequential number. | Before acting on an AI-generated HR recommendation, check it against policy and have a qualified HR professional confirm any consequential decision. | Before acting on an AI-generated ops recommendation, check it against the live system state and have a qualified operator confirm any consequential action. |
| Assistants, automation, and agents | Start with an assistant that drafts contract summaries for a lawyer to review — not an agent that files or signs. Build trust in the output before expanding scope. | Start with an assistant that flags anomalies for an analyst to review — not an agent that adjusts entries. Build trust in the output before expanding scope. | Start with an assistant that drafts interview questions or offer letters for HR review — not an agent that sends them. Build trust in the output before expanding scope. | Start with an assistant that surfaces exceptions for an operator to act on — not an agent that reroutes or escalates automatically. Build trust before expanding scope. |
| Privacy, security, and permission boundaries | Client privilege is not preserved by policy alone — every legal AI tool that processes client data needs a data-processing agreement and a named data controller. | Client and regulatory data fed into AI tools must stay within agreed jurisdictions. Know where your finance AI vendor processes and stores data before connecting any source. | Candidate and employee data fed into AI tools carries GDPR, CCPA, and local employment law obligations. Know your legal basis for each processing activity before connecting any HR data source. | Operational data fed into AI tools may include PII from customers or staff. Map every data flow before connecting a live ops system to any AI tool. |
| Human oversight and people impact | A lawyer who approves an AI summary without reading the source document is not providing meaningful oversight — and may be providing a false assurance to a client. | A finance professional who approves an AI-generated report without checking the underlying data is not providing meaningful oversight — and carries the liability for any error. | An HR professional who approves an AI screening decision without reviewing the evidence is not providing meaningful oversight — and exposes the organisation to discrimination claims. | An ops lead who approves an AI-generated exception list without verifying the source data is not providing meaningful oversight — and may miss the real issue. |
| Finding a worthwhile AI opportunity | The highest-value legal AI opportunities are in high-volume, low-consequence tasks: first-pass contract review, precedent search, billing time classification. Start there. | The highest-value finance AI opportunities are in high-volume, low-consequence tasks: invoice matching, expense categorisation, variance flagging. Start there. | The highest-value HR AI opportunities are in high-volume, low-consequence tasks: FAQ response, onboarding document drafting, policy lookup. Start there. | The highest-value ops AI opportunities are in high-volume, low-consequence tasks: ticket routing, exception flagging, status summarisation. Start there. |
| Evidence, economics, and operating reality | A legal AI pilot that excluded complex matters, appeals, or cross-border work is not a reliable basis for firm-wide rollout. Check what the pilot excluded before expanding. | A finance AI pilot that excluded period-end close, audit queries, or regulatory reporting is not a reliable basis for org-wide rollout. Check what the pilot excluded. | An HR AI pilot that excluded sensitive cases, appeals, or minority-group candidates is not a reliable basis for org-wide rollout. Check what the pilot excluded. | An ops AI pilot that excluded peak-load periods, edge cases, or manual overrides is not a reliable basis for org-wide rollout. Check what the pilot excluded. |
| Capstone: a responsible first 30 days | A responsible first legal AI experiment: pick one high-volume, low-consequence task; name the source; set a human review step; measure accuracy against the existing process; decide at 30 days whether to expand, narrow, or stop. | A responsible first finance AI experiment: pick one high-volume, low-consequence task; name the data source; set a human review step; measure accuracy against the existing process; decide at 30 days whether to expand, narrow, or stop. | A responsible first HR AI experiment: pick one high-volume, low-consequence task; name the policy source; set a human review step; measure fairness and accuracy against the existing process; decide at 30 days whether to expand, narrow, or stop. | A responsible first ops AI experiment: pick one high-volume, low-consequence task; name the data source; set a human review step; measure accuracy and exception rate against the existing process; decide at 30 days whether to expand, narrow, or stop. |

### Role picker UI
- Rendered as a `<section class="foundations-enhancement" data-role-picker="1">` just before the first lesson content
- Heading: "Personalise this course for your role" (small eyebrow text)
- Four buttons: Legal · Finance · HR · Operations
- Selected button gets `aria-pressed="true"` + a highlight style
- Below buttons: a one-line sentence e.g. "Showing the Legal lens for each lesson."
- If no role selected: callout section is hidden
- Role can be changed at any time; callout updates immediately

### Role callout UI (per lesson)
- `<div data-role-callout="1" class="foundations-enhancement">` inserted after `[data-foundations-deep]`
- Label: "🎯 [Role] lens"
- One paragraph of text from `roleCallouts[lessonTitle][roleSlug]`
- If no role saved: element not rendered (or hidden)
- Re-rendered on role change

### localStorage
- Key: `usdvision-academy-foundations-role-v1`
- Value: one of `"legal"`, `"finance"`, `"hr"`, `"operations"`

---

## Feature B — Pre/Post Assessment (5-question delta)

### What it does
- **Pre-assessment**: auto-triggers the first time a user visits lesson 1 (before they engage with lesson content). Stored: `usdvision-academy-foundations-preassess-v1` = `{score, answers, done: true}`.
- **Post-assessment**: triggers when the certificate unlocks (all 12 lessons + all 4 completion checks done). Same 5 questions. Stored: `usdvision-academy-foundations-postassess-v1` = `{score, answers, done: true}`.
- **Delta shown**: after post-assessment is submitted, show a results card: pre-score, post-score, improvement (+N/5).

### 5 questions (same for pre and post)
```
Q1. An AI tool gives you a confident, detailed answer about a policy. What is the right next step?
  a) Share it — the detail shows it is reliable.
  b) Check the claim against the current approved policy document before sharing.  ✓
  c) Ask the AI to give you a shorter version.

Q2. A team wants to "use AI for customer support." What is missing from this plan?
  a) Nothing — it is clear enough to start.
  b) A named repeated task, the data source, a reviewer, and an escalation path.  ✓
  c) A larger budget.

Q3. A pilot showed 30% faster response times. The team wants to roll out to all channels immediately. What should happen first?
  a) Roll out — results are results.
  b) Check whether the pilot excluded difficult cases and whether review effort was counted.  ✓
  c) Wait for a newer model to become available.

Q4. An AI agent can technically access every shared folder in the organisation. Should it?
  a) Yes — broad access makes it more helpful.
  b) No — it should use only the approved sources for its permitted task.  ✓
  c) Only if the team leader agrees.

Q5. A reviewer approves every AI recommendation without reading them. Is this meaningful oversight?
  a) Yes — a human made the decision.
  b) No — meaningful oversight requires time, evidence, authority to override, and an escalation path.  ✓
  c) Yes, as long as the reviewer is qualified.
```
Correct answers: b, b, b, b, b (index 1 for all).

### Pre-assessment trigger
- Runs in `install()` **only on lesson 1** — detect lesson 1 by checking `window.location.pathname` for the slug `lesson-1` OR by checking that the lesson heading text (the first `<h1>` or `[data-lesson-title]` on the page) matches the first entry in the courseOutline array (title: "AI literacy: useful systems, not magic"). Use the URL check first; fall back to heading text match. Do NOT fire on other lesson pages.
- Check: `localStorage.getItem("usdvision-academy-foundations-preassess-v1")` — if not set, show modal
- Modal overlays the page (fixed, z-index 9000), does NOT block scrolling
- Heading: "Quick check-in before you begin (5 questions)"
- Subtext: "No right or wrong here — just your current thinking. We'll ask again at the end to show your progress."
- Questions shown one at a time (or all at once — all at once is simpler, use that)
- Submit button → saves score + answers → dismisses modal
- "Skip for now" link → saves `{skipped: true}` → modal never shows again

### Post-assessment trigger
- Runs inside `addCertDownload()` after the cert unlock condition is met
- Check: `localStorage.getItem("usdvision-academy-foundations-postassess-v1")` — if not set AND cert is unlocked, show post modal
- Same 5 questions
- Heading: "You've completed the course — one more check-in"
- After submit: show delta card inline (not modal): "Before: X/5 → After: Y/5 · You improved by +Z points" (or "Same score — you were already thinking this way.")
- If pre was skipped, still show post score alone (no delta)

### Delta card UI
- `<div data-delta-card="1" class="foundations-enhancement">` appended after cert section
- Shows: pre score (or "—" if skipped), post score, delta
- Green text if improved, neutral if same

### localStorage keys
- `usdvision-academy-foundations-preassess-v1` → `JSON` with `{score, answers, done, skipped}`
- `usdvision-academy-foundations-postassess-v1` → `JSON` with `{score, answers, done}`

---

## Implementation notes

### New functions to add (before `})();`)
- `const roleCallouts` — nested object `{lessonTitle: {legal, finance, hr, operations}}`
- `const prePostQuestions` — array of 5 `{q, options, answer}` objects
- `function addRolePicker()` — renders picker on course page; each role button gets a `click` listener that: (1) saves the slug to localStorage, (2) updates all buttons' `aria-pressed`, (3) calls `renderRoleCallout()` immediately so the callout updates without a page reload
- `function renderRoleCallout()` — reads saved role, inserts/updates callout for current lesson
- `function runPreAssessment()` — shows pre-modal if not done
- `function runPostAssessment()` — shows post-modal if cert unlocked and post not done
- `function showAssessmentModal(heading, subtext, onSubmit)` — shared modal builder

### CSS additions (inside `style()` template literal)
- `.role-btn` — pill button style; `.role-btn[aria-pressed="true"]` — highlighted
- `#foundations-assess-modal` — fixed overlay, centered card, backdrop
- `.delta-card` — score display

### Additions to `install()`
After `wireButtons()`:
```
addRolePicker();
renderRoleCallout();
runPreAssessment();
```
Inside `addCertDownload()` after the cert unlock block:
```
runPostAssessment();
```

### Edit boundary for `install()`
The current `install()` ends with:
```javascript
    addGlossaryPanel();
    highlightGlossaryTerms();
  }
```
Append `addRolePicker()`, `renderRoleCallout()`, `runPreAssessment()` after `wireButtons()`.

### No new files
Everything goes into `foundations-enhancement.js`. Existing structure, constants, and functions must not be altered.

---

## Verification steps (run before commit)
1. `node --check /home/claude/usdvisionai.ai/shadcn-ui/public/assets/foundations-enhancement.js` → must print nothing (syntax clean)
2. `wc -l` → must be > 716 (lines added)
3. `tail -4` → must end with the existing `}).observe(...)` + `setInterval` + `install()` + `})();`
4. Grep for all 6 new function names → all must exist
5. Grep for `roleCallouts` → must exist
6. Grep for `prePostQuestions` → must exist

## Bug-fix loop (run if any verification step fails)

**If `node --check` fails:**
- Read the error — it gives a line number. Go to that line and fix the syntax (unclosed brace, missing comma, unterminated string). Re-run `node --check` until clean before doing anything else.

**If pre-assessment modal fires on every lesson (not just lesson 1):**
- Check the lesson-1 detection logic in `runPreAssessment()`. Add a console.log of `window.location.pathname` and the detected lesson title. Confirm the URL slug check (`/lesson-1`) or heading text match is actually comparing against the first lesson title string exactly.

**If role callout doesn't update on role change (requires page reload):**
- Confirm the click listener inside `addRolePicker()` is calling `renderRoleCallout()` after saving to localStorage. Check that `renderRoleCallout()` removes the old `[data-role-callout]` element before inserting the new one (not just appending a second one).

**If localStorage isn't persisting between page loads:**
- Force-test: in browser console run `localStorage.setItem("usdvision-academy-foundations-role-v1", "legal")` then reload. If callout appears, the read logic is fine but the write path is broken — check the click handler. If callout still doesn't appear, the read path is broken — check `renderRoleCallout()`.

**If post-assessment never triggers at cert unlock:**
- Confirm `runPostAssessment()` is called inside `addCertDownload()` AFTER the cert-unlock condition block, not before it. Force-test by running in console: `localStorage.removeItem("usdvision-academy-foundations-postassess-v1")` then reload the page when all 12 lessons are marked complete. If modal still doesn't appear, add a `console.log("cert unlocked")` inside `addCertDownload()` to confirm the unlock block is being reached.

**If the pre-assessment key is already set and you need to re-test the modal:**
- Run in console: `localStorage.removeItem("usdvision-academy-foundations-preassess-v1")` then reload lesson 1.

---

## Git commit (after verification passes)
```
feat(academy): Phase 2 — role pathways + pre/post assessment delta

- Role picker on course page: Legal / Finance / HR / Operations
  saves to localStorage; shows role-specific callout per lesson (48 callouts)
- Pre-assessment: 5-question modal auto-shown on first visit to lesson 1
- Post-assessment: triggered on cert unlock; delta (before/after score) shown inline

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_013PijhPsWQxWd7TTPEMKfhy
```
