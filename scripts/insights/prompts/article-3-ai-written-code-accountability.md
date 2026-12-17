You are a principal software engineer, an engineering manager who has run incident reviews, and an experienced technical editor. Write a long-form, expert article for the LinkedIn company page and blog of USD Vision AI, an AI software and automation company. Research the web yourself, open every source you cite, and write the full article in one go.

# Topic
AI now writes or substantially changes a large share of production code. When that code causes an incident, who is accountable: the developer who accepted it, the reviewer who approved it, the team that chose the tool, or the vendor? And how should companies change review, ownership and release practice so accountability is real, not a rubber stamp?

Working title (improve it if you can, max 90 characters): "AI Wrote the Code. Who Signs for It When It Breaks Production?"

# Audience
CTOs, VPs and heads of engineering, tech leads, AppSec leads, and founders of software companies. Experienced and sceptical. Do not explain what an AI coding assistant is.

# Starting facts (already checked by us; reopen the sources and use the most precise wording)
1. Mend.io, 2026 State of AI in AppSec ("AI Writes the Code. Who's Securing It?"), survey of 500 security practitioners at large organisations (manager level or above): 70% say at least a quarter of production code is written or substantially modified by AI; 84% say code production is up; 77% report more security findings since adopting AI development tools; 83% say their ability to close findings improved, yet 50% say their backlog of unresolved findings grew over the past 12 months; organisations that shrank their backlog fix 44% of critical vulnerabilities within 24 hours versus 24% for those whose backlog grew. Sources: https://www.mend.io/newsroom/state-of-ai-in-appsec-report-2026/ and https://mend.io/resources/research-reports/state-of-ai-in-appsec/ and https://marktechpost.com/2026/12/10/mend-io-2026-state-of-ai-in-appsec-report
2. Qodo / Censuswide, March 2026, 500 US enterprise IT engineers and leaders: 89% have experienced at least one AI-related production incident; the top review complaint (30%) is that AI code looks accurate but contains subtle bugs or hallucinated logic. Source: https://qodo.ai/blog/ai-coding-paradox-report
3. Sauce Labs / Wakefield Research, 400 business and engineering executives: 80% traced an incident, outage or customer-impacting defect to AI-generated code in the past 12 months. Source: https://devops.com/survey-surfaces-rising-tide-of-production-issues-traced-back-to-ai-code/
4. Checkmarx (reported by The Register, June 2026): 30% of developers knowingly ship vulnerable code into production. Source: https://theregister.com/devops/2026/06/09/devs-know-ai-code-is-riddled-with-holes-but-ship-it-anyway/5252824

Important caveat to state in the article: these are vendor-commissioned surveys with different samples and definitions; they show direction, not precise rates. Do not add them together or compare them as if they measured the same thing.

Use only facts you can confirm from a source you actually opened. If something above does not match the source, follow the source and tell me in the notes. If you use any legal or regulatory point (for example the EU Cyber Resilience Act or product liability rules), cite the official text and keep it general: this is not legal advice, and say so in one line.

# The argument to make
- AI does not remove accountability; it moves where accountability must be designed in.
- "A human approved it" is not accountability if the reviewer could not realistically judge the change (volume, persuasive AI-written descriptions, tests that only prove what they check).
- The fix is not banning AI code. It is: clear ownership per change, evidence-based review for risky changes, AI-written descriptions treated as unverified claims, and release practices (shadow mode, canaries) sized to what rollback cannot undo.

# What must be in it (depth that shows real expertise)
1. An opening scenario (clearly marked as fictional): an AI-assisted refactor of a payment-confirmation service removes a duplicate-message check; all tests pass; a senior engineer approves "much cleaner"; the provider delivers messages at least once; duplicates hit the ledger. Who is accountable?
2. "What the data says, and what it doesn't" using the starting facts, with caveats.
3. An original USD Vision AI framework for accountability of AI-written changes. Name it (for example "The Change Passport") and define what every AI-assisted change to a critical system must carry: owner, risk class, what the diff removes (not just adds), evidence that the behaviour is preserved, release method, what rollback does not undo, and who can stop it.
4. A table: "Who is accountable for what" with columns: role (developer who prompts/accepts, reviewer, tech lead/owner, platform/AppSec team, engineering leadership, tool vendor), what they own, what evidence shows they did it, common failure. Keep it practical, not legal.
5. A risk-tiering table for AI-assisted changes: tier, examples, required review, required tests, release method. At least 4 tiers (cosmetic/docs, internal logic, data or money paths, security/auth/infra).
6. A worked, clearly labelled ILLUSTRATIVE cost example: team ships N AI-assisted changes a month, X% touch money paths, defect escape rates with and without the tiered review, review time cost vs incident cost, and a break-even. Show the arithmetic step by step. Label every invented number as illustrative.
7. "Reviewing AI-written code: 8 checks that catch what tests miss" (for example: read deletions first, treat the AI's change description as a claim, check idempotency and retries, check error paths, check config and dependency changes, check for invented APIs, check test assertions not just test count, ask what rollback cannot undo).
8. A 30-day rollout plan as a table: days, action, evidence at the end.
9. An FAQ with 4 questions people actually search for (for example "Who is responsible for AI-generated code?", "Should AI-generated code be reviewed differently?", "Can you trust AI-written pull request descriptions?", "How do you reduce incidents from AI-generated code?"). 2–4 sentences each.
10. A closing question that invites comments from engineering leaders.
11. A line linking to our free decision exercise: "Would you ship this AI-written change?" at https://usdvisionai.com/academy/decide/ai-written-code-change/
12. A "Sources" list with full URLs.

# Infographics (describe them as data; we will design them)
Specify 4 infographics. For each give: title, type, every label and number exactly as it should appear, and the source line. Required:
- V1: "The AI code gap": 3–4 headline numbers from the starting facts, each with its own source line and sample size, and a note that they are separate surveys.
- V2: "The Change Passport" card.
- V3: risk tiers for AI-assisted changes.
- V4: the 8 review checks as a checklist card.

# Style rules (strict)
- British English (organisation, behaviour). Plain, direct sentences. No hype, no "game-changer", no "in today's fast-paced world", no "delve".
- Byline: "USD Vision AI Team". Never name an individual founder or author.
- Allowed to say "world-class" or "among the best" about practice in general. Never invent statistics, learner counts, ratings, testimonials or client results. No "#1" or "the only".
- Every number must come from a cited source or be explicitly labelled as illustrative.
- Do not blame named companies or tools.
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
