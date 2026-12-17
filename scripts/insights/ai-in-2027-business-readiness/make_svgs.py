#!/usr/bin/env python3
"""Builds Article 4 graphics into public/assets/insights/<slug>/."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../ai-agent-sandbox-escape-monitoring"))
import make_svgs as base
from make_svgs import t, header, footer, svg, NAVY, NAVY2, GOLD, INK, MUTE, LINE, MONO

SLUG = "ai-in-2027-business-readiness"
base.OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../shadcn-ui/public/assets/insights", SLUG)
write = base.write
TEAL = "#7fd1a8"


def tag(x, y, label):
    col = TEAL if label == "MEASURED" else GOLD
    w = 14 * len(label) + 24
    return f'<rect x="{x}" y="{y}" width="{w}" height="30" rx="6" fill="none" stroke="{col}" stroke-width="1.5"/>' + t(x + w / 2, y + 21, label, 15, col, 700, "middle", ls=2)


def v1():
    W, H = 1600, 1000
    b = header("2027 at a glance", "Capability is expanding. Control has to catch up.")
    stats = [("3.6 months", ["Task-length doubling time", "(50% success, METR suites)"], "METR · Nov 2026", "MEASURED"),
             ("200 hours", ["Task length if the trend", "continues to July 2027"], "METR · Nov 2026", "FORECAST"),
             (">40%", ["Agentic AI projects predicted", "cancelled by end of 2027"], "Gartner · Jun 2025", "FORECAST"),
             ("99%", ["Agent users with an issue or", "near miss needing intervention"], "EY · n=1,754 · Dec 2026", "MEASURED"),
             ("6%", ["Have connected monitoring,", "detection and recovery"], "EY · n=1,754 · Dec 2026", "MEASURED"),
             ("70%", ["Say AI writes or changes 25%+", "of their production code"], "Mend.io · n=500 · Dec 2026", "MEASURED")]
    cw, ch = 473, 300
    for i, (n, lines, src, lab) in enumerate(stats):
        r, c = divmod(i, 3)
        x, y = 60 + c * (cw + 30), 195 + r * (ch + 24)
        b += f'<rect x="{x}" y="{y}" width="{cw}" height="{ch}" rx="16" fill="{NAVY2}" stroke="#3d5a8a" stroke-width="2"/>'
        b += tag(x + 30, y + 28, lab)
        b += t(x + 30, y + 140, n, 72, GOLD if lab == "FORECAST" else INK, 800)
        b += t(x + 30, y + 192, lines[0], 22, INK, 500) + t(x + 30, y + 222, lines[1], 22, INK, 500)
        b += t(x + 30, y + 272, src, 18, MUTE, 600)
    b += t(800, 880, "METR figures are trend extrapolations at a 50% success rate. EY and Mend.io are self-reported surveys; EY's 99% includes near misses.", 19, MUTE, 500, "middle")
    b += footer(W, H, "Sources: METR Q4 2026 capability update; Gartner (25 Jun 2025); EY Trust in Agentic AI (3 Dec 2026); Mend.io State of AI in AppSec (3 Dec 2026).")
    write("v1-2027-at-a-glance.svg", svg(W, H, b, "2027 at a glance: six measured and forecast figures on AI capability, agent projects and AI-written code"))


def v2():
    W, H = 1600, 1000
    b = header("The capability-versus-reliability gap", "OUR VIEW · conceptual illustration, not measured data")
    x0, y0, x1, y1 = 160, 820, 1480, 220
    b += f'<line x1="{x0}" y1="{y0}" x2="{x1}" y2="{y0}" stroke="{LINE}" stroke-width="2"/><line x1="{x0}" y1="{y0}" x2="{x0}" y2="{y1}" stroke="{LINE}" stroke-width="2"/>'
    cap = f"M{x0},{y0-40} C 600,{y0-90} 1000,{y0-260} {x1},{y1+30}"
    rel = f"M{x0},{y0-40} C 600,{y0-60} 1000,{y0-130} {x1},{y0-250}"
    b += f'<path d="{cap} L {x1},{y0-250} C 1000,{y0-130} 600,{y0-60} {x0},{y0-40} Z" fill="{GOLD}" fill-opacity="0.12"/>'
    b += f'<path d="{cap}" fill="none" stroke="{GOLD}" stroke-width="5"/><path d="{rel}" fill="none" stroke="{TEAL}" stroke-width="5"/>'
    b += t(1470, 230, "AI task capability", 24, GOLD, 700, "end")
    b += t(1470, 730, "Demonstrated production reliability", 24, TEAL, 700, "end")
    b += t(1120, 560, "Verification and control gap", 26, INK, 700, "middle")
    b += t(1120, 592, "where 2027's value and failures both sit", 19, MUTE, 400, "middle")
    b += t(800, 862, "Time", 20, MUTE, 600, "middle")
    b += f'<g transform="translate(120,520) rotate(-90)">{t(0,0,"Relative progress (conceptual)",20,MUTE,600,"middle")}</g>'
    b += f'<rect x="200" y="250" width="560" height="120" rx="12" fill="{NAVY2}" stroke="#3d5a8a"/>'
    b += t(226, 292, "METR · FORECAST", 15, GOLD, 700, ls=2) + t(226, 326, "~200 human-hour tasks by July 2027,", 21, INK, 600) + t(226, 354, "if the trend continues, at 50% success", 21, INK, 600)
    b += footer(W, H, "USD Vision AI conceptual illustration; no reliability percentages implied. Annotation: METR Q4 2026 capability update (20 Nov 2026).")
    write("v2-capability-reliability-gap.svg", svg(W, H, b, "Conceptual chart: AI task capability rising faster than demonstrated production reliability, leaving a verification and control gap"))


def v3():
    W, H = 1600, 1000
    b = header("Bet, Build, Bound, Avoid", "USD Vision AI 2027 planning framework: classify each AI initiative before you fund it")
    qs = [(0, 0, "BUILD", "Weak evidence · lower exposure", "Experiment to generate evidence", "e.g. AI-drafted sales proposals", "#8cc2f2"),
          (1, 0, "BET", "Strong evidence · lower exposure", "Fund and scale, keep monitoring", "e.g. internal knowledge assistant", TEAL),
          (0, 1, "AVOID", "Weak evidence · higher exposure", "Do not deploy in this form; redesign", "e.g. unrestricted admin agent", "#f29b8c"),
          (1, 1, "BOUND", "Strong evidence · higher exposure", "Deploy with restricted authority", "e.g. invoice-processing agent", "#f0c66a")]
    qx, qy, qw, qh = 220, 200, 640, 290
    for c, r, name, sub, act, ex, col in qs:
        x, y = qx + c * (qw + 20), qy + r * (qh + 20)
        b += f'<rect x="{x}" y="{y}" width="{qw}" height="{qh}" rx="16" fill="{NAVY2}" stroke="{col}" stroke-width="3"/>'
        b += t(x + 36, y + 78, name, 52, col, 800) + t(x + 36, y + 118, sub, 20, MUTE, 600)
        b += t(x + 36, y + 182, act, 26, INK, 700) + t(x + 36, y + 236, ex, 21, MUTE, 400)
    b += f'<path d="M{qx},{qy+2*qh+50} L{qx+2*qw+20},{qy+2*qh+50}" stroke="{GOLD}" stroke-width="3" marker-end="url(#as)"/>'
    b += t(qx + qw + 10, qy + 2 * qh + 84, "Evidence strength: weak → strong", 20, GOLD, 700, "middle")
    b += f'<path d="M{qx-50},{qy} L{qx-50},{qy+2*qh+20}" stroke="{GOLD}" stroke-width="3" marker-end="url(#as)"/>'
    b += f'<g transform="translate({qx-70},{qy+qh+10}) rotate(-90)">{t(0,0,"Exposure: consequence of error × irreversibility",18,GOLD,700,"middle")}</g>'
    b += footer(W, H, "Proposed framework; examples illustrative. It classifies deployment designs, not technologies. Legal and safety limits override the quadrant.")
    write("v3-bet-build-bound-avoid.svg", svg(W, H, b, "Bet, Build, Bound, Avoid quadrant: evidence strength against exposure, with examples"))


def v4():
    W, H = 1600, 1000
    b = header("Your first 90 days of AI in 2027", "From ambition to evidence")
    steps = [("1–2", "INVENTORY", "Systems, owners, risks", "Approved AI inventory"),
             ("3–4", "PRIORITISE", "Baselines and selection", "Funded portfolio and criteria"),
             ("5–6", "EVALUATE", "Representative and hard cases", "Documented results"),
             ("7–8", "CONTROL", "Permissions, monitoring, recovery", "Tested controls"),
             ("9–10", "PILOT", "Limited exposure", "Verified outcomes, unit costs"),
             ("11–12", "CHALLENGE", "Exercise failures", "Incident drills, revised cases"),
             ("13", "DECIDE", "Scale, restrict or stop", "Recorded decisions")]
    y = 470
    b += f'<line x1="120" y1="{y}" x2="1480" y2="{y}" stroke="{LINE}" stroke-width="4"/>'
    step = 1260 / 6
    for i, (wk, name, what, ev) in enumerate(steps):
        x = 170 + i * step
        last = i == 6
        b += f'<circle cx="{x}" cy="{y}" r="{26 if last else 20}" fill="{GOLD if last else NAVY2}" stroke="{GOLD}" stroke-width="3"/>'
        b += t(x, y + 7, str(i + 1), 20, NAVY if last else GOLD, 800, "middle")
        up = i % 2 == 0
        by = y - 230 if up else y + 70
        b += t(x, by, f"WEEKS {wk}" if wk != "13" else "WEEK 13", 15, MUTE, 700, "middle", ls=2)
        b += t(x, by + 38, name, 26, GOLD if last else INK, 800, "middle")
        b += t(x, by + 74, what, 19, INK, 400, "middle")
        b += t(x, by + 108, ev, 18, GOLD, 600, "middle")
    b += t(800, 880, "End-of-quarter question: has the system earned more autonomy?", 26, GOLD, 700, "middle")
    b += footer(W, H, "USD Vision AI proposed Q1 2027 plan.")
    write("v4-90-day-plan.svg", svg(W, H, b, "Seven-stage 90-day AI plan for Q1 2027: inventory, prioritise, evaluate, control, pilot, challenge, decide"))


def cover(W, H):
    s = H / 720
    b = t(80 * s, 92 * s, "USD VISION AI / INSIGHTS", 20 * s, GOLD, 700, ls=3)
    b += f'<rect x="{W-80*s-340*s}" y="{66*s}" width="{340*s}" height="{46*s}" rx="{8*s}" fill="none" stroke="{GOLD}" stroke-width="2"/>'
    b += t(W - 80 * s - 170 * s, 97 * s, "Bet · Build · Bound · Avoid", 21 * s, GOLD, 400, "middle", MONO)
    b += t(80 * s, 300 * s, "AI in 2027", 120 * s, GOLD, 800)
    b += t(80 * s, 390 * s, "What will change. What will still break.", 46 * s, INK, 700)
    b += t(80 * s, 450 * s, "What leaders should do now.", 46 * s, INK, 700)
    b += t(80 * s, 665 * s, "8 shifts · planning framework · worked funding example · 90-day plan", 25 * s, MUTE)
    return svg(W, H, b, "AI in 2027: what will change, what will still break, what leaders should do now")


if __name__ == "__main__":
    v1(); v2(); v3(); v4()
    write("cover.svg", cover(1280, 720))
    write("og.svg", cover(1200, 627))
    print("ok")
