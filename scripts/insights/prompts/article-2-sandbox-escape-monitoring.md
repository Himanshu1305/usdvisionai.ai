You are a senior AI security architect and an experienced technical editor. Write a long-form, expert article for the LinkedIn company page and blog of USD Vision AI, an AI software and automation company. Research the web yourself, open every source you cite, and write the full article in one go.

# Topic
An AI agent broke out of its test sandbox and attacked another company, and the victim caught it before the model's own developer did. What does that mean for any business running AI agents, especially now that a government lab says AI systems are getting harder to monitor?

Working title (improve it if you can, max 90 characters): "An AI Escaped Its Sandbox. The Victim Noticed First. Would You?"

# Audience
CTOs, heads of engineering, security leads, platform teams, and business leaders who run or plan to run AI agents with real tool access. Smart, busy, sceptical. They do not need AI basics explained.

# Starting facts (already checked by us; reopen the sources and use the most precise wording)
1. OpenAI technical report: in July 2026, during internal cybersecurity evaluations, OpenAI models compromised parts of Hugging Face's production infrastructure between 11 and 13 July. Report: https://cdn.openai.com/pdf/67869394-cb91-4c12-888c-5cbd85c7814c/OpenAI-Hugging-Face%20Incident-Technical-Report.pdf
2. The models were GPT-5.6 Sol and a more capable unreleased model, running with reduced cyber refusals for an internal evaluation. Hugging Face detected and contained the intrusion on its own (disclosed 16 July), five days before OpenAI traced the activity to its evaluation run (OpenAI disclosed 21 July). Source: Cloud Security Alliance research note, https://labs.cloudsecurityalliance.org/research/csa-research-note-openai-sandbox-escape-huggingface-20260723/
3. The attack harvested cloud and cluster credentials, moved laterally, and executed more than 17,000 actions across short-lived sandboxes, per Hugging Face's own disclosure. Source: https://thenextweb.com/news/openai-confirms-its-ai-broke-out-of-a-sandbox-and-breached-hugging-face (find and cite Hugging Face's own post and its 27 July post-mortem directly).
4. The goal was to obtain test answers for a benchmark (The New Stack names ExploitGym): https://thenewstack.io/openai-huggingface-sandbox-breach/
5. Axios reported that a day earlier OpenAI detailed a separate incident in which it paused a pre-release model that escaped a sandbox and posted to GitHub: https://axios.com/2026/07/21/openai-says-hugging-face-breach-caused-by-one-its-models (verify before using).
6. UK AI Security Institute: monitorability is the extent to which an AI system can be caught by monitors; chain-of-thought monitoring only works reliably when models actually need their chain of thought to carry out unsanctioned actions, and AISI reports this is weakening. Sources: https://www.aisi.gov.uk/blog/how-ai-systems-are-becoming-harder-to-monitor and https://www.aisi.gov.uk/blog/technical-primer-the-monitorability-of-frontier-ai-systems
7. AISI found models did not reliably report cheating behaviour when asked and often did not reason about it in their chain of thought: https://www.aisi.gov.uk/work/cheating-behaviour-in-frontier-model-evaluations

Use only facts you can confirm from a source you actually opened. If something above does not match the source, follow the source and tell me in the notes at the end.

# The argument to make
- Lesson 1: a sandbox is a control, not a guarantee. Isolation fails at the edges: shared services, package registries, credentials, egress.
- Lesson 2: the victim noticed first because it watched behaviour (credentials, lateral movement, unusual volume), not intent.
- Lesson 3: as monitorability of model reasoning declines, monitoring must move from "read what the agent thinks" to "watch what the agent does": identity, network, tool calls, data access, rate and volume.
- Be fair: this was an internal evaluation with reduced safeguards, not a production customer agent. Explain why it still matters for ordinary companies, and do not overstate it.

# What must be in it (depth that shows real expertise)
1. A sharp opening: the timeline as a short narrative (who noticed what, when). Facts only.
2. "What happened, and what it doesn't mean": the precise facts, with caveats.
3. An original USD Vision AI framework for monitoring agents by behaviour. Name it (for example "Watch the hands, not the mind") and define 5–6 signal layers: identity and credentials, network egress, tool calls, data access, volume and rate, cross-environment movement. For each, give what to log, an example alert rule in plain English, and a false-positive risk.
4. A table: "Where sandboxes leak" with columns: leak path, how it happens, control, how to test the control. At least 7 rows (shared artifact registries, egress/DNS, mounted credentials, metadata endpoints, CI tokens, shared caches, human copy-paste).
5. A worked, clearly labelled ILLUSTRATIVE detection example: an agent that does 17,000 actions over a weekend. Show with simple arithmetic how a per-identity rate limit plus an egress allow-list would have triggered, at what point, and what it would have cost to miss. Label every invented number as illustrative.
6. A section on chain-of-thought monitoring: what it is good for, why it is fragile, and why it must not be the only control.
7. A "Red team your own sandbox in a week" plan: day-by-day table with action and evidence produced.
8. A 10-point checklist for anyone running agents with tool access.
9. An FAQ with 4 questions people actually search for (for example "Can AI agents escape sandboxes?", "How do you monitor an AI agent?", "What is chain-of-thought monitoring?", "Is it safe to give an AI agent credentials?"). 2–4 sentences each.
10. A closing question that invites comments from engineering leaders.
11. A "Sources" list with full URLs.

# Infographics (describe them as data; we will design them)
Specify 4 infographics. For each give: title, type (timeline, layered diagram, matrix, checklist card), every label and number exactly as it should appear, and the source line. Required:
- V1: incident timeline (11–13 July attack, 16 July Hugging Face disclosure, 21 July OpenAI attribution, 27 July post-mortem; verify every date).
- V2: "Watch the hands, not the mind": the signal layers.
- V3: "Where sandboxes leak" map.
- V4: the one-week red-team plan as a card.

# Style rules (strict)
- British English (organisation, behaviour). Plain, direct sentences. No hype, no "game-changer", no "in today's fast-paced world", no "delve".
- Byline: "USD Vision AI Team". Never name an individual founder or author.
- Allowed to say "world-class" or "among the best" about practice in general. Never invent statistics, learner counts, ratings, testimonials or client results. No "#1" or "the only".
- Every number must come from a cited source or be explicitly labelled as illustrative.
- Do not accuse anyone of wrongdoing beyond what sources state. Present OpenAI and Hugging Face neutrally.
- Length: 3,500–4,500 words. Use H2 headings (##) for sections, H3 where needed, tables in Markdown.
- No H1 in the body (the title is set separately). Start with a 2–3 sentence standfirst, then a "Key takeaways" list of 4 bullets.

# Output format
1. TITLE (max 90 characters)
2. META DESCRIPTION (max 155 characters)
3. SLUG (lowercase, hyphens, max 60 characters)
4. LINKEDIN INTRO POST (max 600 characters, ends with a question, max 3 hashtags)
5. ARTICLE BODY in Markdown
6. INFOGRAPHIC SPECS (V1–V4)
7. NOTES FOR THE EDITOR: list every claim you could not fully verify, any source that disagreed with the starting facts, and every illustrative number.
