#!/usr/bin/env python3
"""Builds Article 3 graphics into public/assets/insights/<slug>/."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../ai-agent-sandbox-escape-monitoring"))
import make_svgs as base
from make_svgs import t, header, footer, svg, NAVY, NAVY2, GOLD, INK, MUTE, LINE, MONO

SLUG = "ai-written-code-accountability"
base.OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../shadcn-ui/public/assets/insights", SLUG)
write = base.write


def v1():
    W, H = 1600, 1000
    b = header("The AI code gap", "Software output is rising. Verification has to keep pace.")
    stats = [("70%", ["say AI writes or substantially modifies", "at least a quarter of production code"], "Mend.io · n=500 security practitioners · Dec 2026", GOLD),
             ("50%", ["say their backlog of unresolved", "security findings grew last year"], "Mend.io · n=500 security practitioners · Dec 2026", INK),
             ("89%", ["of organisations had at least one", "AI-related production incident"], "Qodo / Censuswide · n=500 US engineers and leaders · Mar 2026", INK),
             ("80%", ["traced a production incident", "to AI-generated code"], "Sauce Labs / Wakefield · n=400 US executives and leaders · Jul 2026", GOLD)]
    cw, ch = 730, 300
    for i, (n, lines, src, col) in enumerate(stats):
        r, c = divmod(i, 2)
        x, y = 60 + c * (cw + 20), 200 + r * (ch + 20)
        b += f'<rect x="{x}" y="{y}" width="{cw}" height="{ch}" rx="16" fill="{NAVY2}" stroke="#3d5a8a" stroke-width="2"/>'
        b += t(x + 40, y + 140, n, 120, col, 800)
        b += t(x + 300, y + 92, lines[0], 22, INK, 500) + t(x + 300, y + 124, lines[1], 22, INK, 500)
        b += f'<line x1="{x+40}" y1="{y+200}" x2="{x+cw-40}" y2="{y+200}" stroke="{LINE}"/>'
        b += t(x + 40, y + 246, src, 19, MUTE, 600)
    b += t(800, 875, "Separate vendor-commissioned surveys with different samples and definitions. Warning signals, not comparable incident rates.", 21, GOLD, 600, "middle")
    b += footer(W, H, "Sources: Mend.io 2026 State of AI in AppSec; Qodo AI Coding Paradox report; Sauce Labs Enterprise AI Code Verification Crisis.")
    write("v1-ai-code-gap.svg", svg(W, H, b, "The AI code gap: 70%, 50%, 89% and 80% from three separate vendor surveys"))


def v2():
    W, H = 1600, 1000
    b = header("The Change Passport", "Every consequential change carries its own evidence before it ships.")
    b += f'<rect x="60" y="190" width="10" height="660" fill="{GOLD}"/>'
    fields = [("Change owner", "Who understands and owns the change?"), ("Risk class", "What could fail, and who would be affected?"),
              ("Behaviour removed", "Which guarantees disappeared or changed?"), ("Behavioural evidence", "What shows the change is correct?"),
              ("Release method", "How is production exposure limited?"), ("Rollback limitations", "What will reverting the code not undo?"),
              ("Stop authority", "Who can suspend the release?")]
    for i, (f, q) in enumerate(fields):
        y = 190 + i * 94
        hl = i == 2
        b += f'<rect x="100" y="{y}" width="1440" height="80" rx="12" fill="{NAVY2}" stroke="{GOLD if hl else "#3d5a8a"}" stroke-width="{3 if hl else 1.5}"/>'
        b += t(140, y + 52, f"0{i+1}", 28, GOLD, 800, font=MONO)
        b += t(220, y + 52, f, 27, INK, 700)
        b += t(700, y + 52, q, 24, GOLD if hl else MUTE, 600 if hl else 400)
    b += t(800, 888, "Approval without evidence is not accountability. Bind it to the reviewed commit and the deployed artifact.", 22, INK, 700, "middle")
    b += footer(W, H, "USD Vision AI proposed framework, December 2026. Not a certification standard.")
    write("v2-change-passport.svg", svg(W, H, b, "The Change Passport: seven fields every consequential change carries, with behaviour removed highlighted"))


def v3():
    W, H = 1600, 1000
    b = header("Match verification to the consequences of failure", "Risk tiers for AI-assisted (and any) software changes")
    cols = [(60, "TIER"), (400, "EXAMPLES"), (760, "REVIEW"), (1060, "TESTS"), (1320, "RELEASE")]
    for x, c in cols:
        b += t(x + 20, 205, c, 15, MUTE, 700, ls=2)
    tiers = [("#9fb0c8", "T1", "Low impact", ["Docs, formatting,", "cosmetic changes"], ["Standard review"], ["Lint, docs,", "visual checks"], ["Standard deploy"]),
             ("#8cc2f2", "T2", "Functional", ["Internal logic,", "ordinary behaviour"], ["Independent", "engineer"], ["Unit, integration,", "regression"], ["Staged rollout"]),
             ("#f0c66a", "T3", "Critical state", ["Payments, ledgers,", "customer records"], ["Domain owner +", "independent review"], ["Invariants, retries,", "recovery"], ["Shadow mode +", "bounded canary"]),
             ("#f29b8c", "T4", "Trust boundary", ["Auth, tenant isolation,", "privileged infra"], ["Security specialist", "+ system owner"], ["Negative security,", "isolation"], ["Protected staged", "rollout"])]
    for i, (acc, tid, name, ex, rv, ts, rl) in enumerate(tiers):
        y = 225 + i * 150
        b += f'<rect x="60" y="{y}" width="1480" height="135" rx="14" fill="{NAVY2}" stroke="{acc}" stroke-opacity="0.7" stroke-width="2"/>'
        b += f'<rect x="60" y="{y}" width="12" height="135" rx="4" fill="{acc}"/>'
        b += t(100, y + 62, tid, 34, acc, 800, font=MONO) + t(100, y + 100, name, 24, INK, 700)
        for x, lines in [(420, ex), (780, rv), (1080, ts), (1340, rl)]:
            for j, ln in enumerate(lines):
                b += t(x, y + 58 + j * 32, ln, 22, INK)
    b += t(800, 868, "Classify by impact, not lines of code or AI authorship. Changes that span tiers inherit every applicable requirement.", 21, GOLD, 600, "middle")
    b += footer(W, H, "USD Vision AI proposed risk-tiering model. Not an industry standard.")
    write("v3-risk-tiers.svg", svg(W, H, b, "Four risk tiers for software changes, from low impact to trust boundary, with required review, tests and release method"))


def v4():
    W, H = 1600, 1000
    b = header("Before you approve AI-written code", "Eight checks that challenge passing tests and persuasive descriptions")
    checks = [("Read deletions first", "Which guarantees were removed?"), ("Verify the description", "What evidence backs its claims?"),
              ("Check retries and idempotency", "What happens when it runs twice?"), ("Inspect error paths", "What happens on partial failure?"),
              ("Review config and dependencies", "Did an operational boundary change?"), ("Verify unfamiliar APIs", "Does the real contract match?"),
              ("Read the assertions", "Do tests challenge the business rule?"), ("Ask what rollback can't undo", "Which effects survive a revert?")]
    cw, ch = 730, 140
    for i, (c, q) in enumerate(checks):
        col, r = divmod(i, 4)
        x, y = 60 + col * (cw + 20), 195 + r * (ch + 16)
        b += f'<rect x="{x}" y="{y}" width="{cw}" height="{ch}" rx="14" fill="{NAVY2}" stroke="#3d5a8a" stroke-width="2"/>'
        b += t(x + 34, y + 62, f"0{i+1}", 34, GOLD, 800, font=MONO)
        b += t(x + 110, y + 60, c, 27, INK, 700) + t(x + 110, y + 100, q, 22, MUTE)
    b += t(800, 860, "Passing tests are evidence, not proof of correctness.", 26, GOLD, 700, "middle")
    b += footer(W, H, "USD Vision AI proposed review checklist.")
    write("v4-eight-review-checks.svg", svg(W, H, b, "Eight checks before approving AI-written code"))


def cover(W, H):
    s = H / 720
    b = t(80 * s, 92 * s, "USD VISION AI / INSIGHTS", 20 * s, GOLD, 700, ls=3)
    b += f'<rect x="{W-80*s-300*s}" y="{66*s}" width="{300*s}" height="{46*s}" rx="{8*s}" fill="none" stroke="{GOLD}" stroke-width="2"/>'
    b += t(W - 80 * s - 150 * s, 97 * s, "The Change Passport", 21 * s, GOLD, 400, "middle", MONO)
    b += t(80 * s, 215 * s, "All tests passed. A senior engineer approved it.", 40 * s, INK, 600)
    b += t(80 * s, 320 * s, "AI wrote the code.", 80 * s, GOLD, 800)
    b += t(80 * s, 410 * s, "Who owns the failure?", 64 * s, INK, 800)
    b += t(80 * s, 665 * s, "Accountability matrix · risk tiers · 8 review checks · worked cost model", 25 * s, MUTE)
    return svg(W, H, b, "AI wrote the code. Who owns the failure?")


if __name__ == "__main__":
    v1(); v2(); v3(); v4()
    write("cover.svg", cover(1280, 720))
    write("og.svg", cover(1200, 627))
    print("ok")
