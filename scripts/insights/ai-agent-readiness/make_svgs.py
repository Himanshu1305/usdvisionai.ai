#!/usr/bin/env python3
"""Builds the article's SVG graphics into public/assets/insights/<slug>/."""
import os
from html import escape as e

OUT = os.path.join(os.path.dirname(__file__), "../../../shadcn-ui/public/assets/insights/ai-agent-readiness-see-stop-undo")
NAVY, NAVY2, GOLD, INK, MUTE, LINE = "#0a1f3d", "#10294d", "#c9a961", "#f4f6fa", "#9fb0c8", "#2b4370"
FONT = "Segoe UI, system-ui, -apple-system, Roboto, Helvetica, Arial, sans-serif"
MONO = "Consolas, Menlo, ui-monospace, monospace"

def svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="{e(title)}">'
            f'<title>{e(title)}</title><rect width="{w}" height="{h}" fill="{NAVY}"/>{body}</svg>')

def t(x, y, s, size=20, fill=INK, weight=400, anchor="start", font=FONT, ls=0, italic=False, halo=False):
    halo = f' stroke="{NAVY}" stroke-width="7" paint-order="stroke" stroke-linejoin="round"' if halo else ""
    st = ' font-style="italic"' if italic else ""
    l = f' letter-spacing="{ls}"' if ls else ""
    return f'<text x="{x}" y="{y}" font-family="{font}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{l}{st}{halo}>{e(s)}</text>'

def header(title, sub=None):
    h = t(60, 64, "USD VISION AI / INSIGHTS", 16, GOLD, 700, ls=3) + t(60, 116, title, 44, INK, 800)
    if sub: h += t(60, 156, sub, 22, MUTE)
    return h

def footer(w, h, note):
    return f'<line x1="60" y1="{h-70}" x2="{w-60}" y2="{h-70}" stroke="{LINE}" stroke-width="1"/>' + t(60, h-34, note, 17, MUTE)

def write(name, content):
    os.makedirs(OUT, exist_ok=True)
    open(os.path.join(OUT, name), "w").write(content)

# V1 hero stats
def v1():
    W, H = 1600, 900
    b = header("The AI agent control gap")
    cols = [("99%", "reported an AI agent issue", "or near miss in 12 months", GOLD),
            ("41%", "let agents make or approve", "material business decisions", INK),
            ("6%", "connect monitoring, detection", "and recovery across their agents", GOLD)]
    cw = (W - 120) / 3
    for i, (n, a, c, col) in enumerate(cols):
        x = 60 + i * cw
        if i: b += f'<line x1="{x}" y1="250" x2="{x}" y2="610" stroke="{LINE}" stroke-width="2"/>'
        cx = x + cw / 2
        b += t(cx, 440, n, 170, col, 800, "middle") + t(cx, 520, a, 28, INK, 500, "middle") + t(cx, 560, c, 28, INK, 500, "middle")
    b += f'<rect x="60" y="660" width="{W-120}" height="70" rx="10" fill="{NAVY2}" stroke="{LINE}"/>'
    b += t(W / 2, 705, "Includes near misses blocked before impact. Severity not measured. Three separate questions, not nested.", 24, GOLD, 600, "middle")
    b += footer(W, H, "Source: EY Trust in Agentic AI survey with Oxford Economics, n=1,754 senior leaders at organisations using AI agents, fieldwork Jul–Aug 2026, published 3 Dec 2026.")
    write("v1-control-gap.svg", svg(W, H, b, "The AI agent control gap: 99%, 41% and 6%"))

# V3 action risk matrix
def v3():
    W, H = 1600, 1000
    b = header("Not every action deserves the same autonomy", "Classify each action by reversibility and blast radius, in its real context.")
    X0, Y0, QW, QH = 230, 250, 640, 300
    quads = [
        (0, 0, "#1f5a46", "#7fd1a8", "EASY TO UNDO · CONTAINED", ["Save an email draft for a colleague", "Update a versioned customer record", "Restart a redundant service"], "Bounded execution"),
        (1, 0, "#1d4470", "#8cc2f2", "EASY TO UNDO · BROAD", ["Roll out a config change behind a feature flag", "Apply a tested, reversible schema migration"], "Conditional, with safeguards"),
        (0, 1, "#5e4a16", "#f0c66a", "HARD TO UNDO · CONTAINED", ["Settle a low-value refund", "Delete a file that has no backup"], "Prior approval or low-risk exception"),
        (1, 1, "#5d2424", "#f29b8c", "HARD TO UNDO · BROAD", ["Publish a public announcement", "Approve a high-value payment"], "Independent approval, two-person if needed"),
    ]
    for cx, cy, bg, acc, lab, items, auto in quads:
        x, y = X0 + cx * (QW + 20), Y0 + cy * (QH + 20)
        b += f'<rect x="{x}" y="{y}" width="{QW}" height="{QH}" rx="14" fill="{bg}" fill-opacity="0.55" stroke="{acc}" stroke-opacity="0.7" stroke-width="2"/>'
        b += t(x + 28, y + 46, lab, 18, acc, 700, ls=2)
        for i, it in enumerate(items):
            b += f'<circle cx="{x+34}" cy="{y+93+i*40}" r="4" fill="{INK}"/>' + t(x + 50, y + 100 + i * 40, it, 24, INK)
        b += f'<line x1="{x+28}" y1="{y+QH-90}" x2="{x+QW-28}" y2="{y+QH-90}" stroke="{acc}" stroke-opacity="0.4"/>'
        b += t(x + 28, y + QH - 60, "AUTONOMY", 15, acc, 700, ls=2) + t(x + 28, y + QH - 26, auto, 25, acc, 700)
    # axes
    b += t(X0 + QW / 2, Y0 - 16, "Contained blast radius", 20, MUTE, 600, "middle") + t(X0 + QW + 20 + QW / 2, Y0 - 16, "Broad blast radius", 20, MUTE, 600, "middle")
    b += f'<g transform="translate({X0-40},{Y0+QH/2}) rotate(-90)">{t(0,0,"Easy to undo",20,MUTE,600,"middle")}</g>'
    b += f'<g transform="translate({X0-40},{Y0+QH+20+QH/2}) rotate(-90)">{t(0,0,"Hard to undo",20,MUTE,600,"middle")}</g>'
    b += f'<g transform="translate({X0-95},{Y0+QH+10}) rotate(-90)">{t(0,0,"REVERSIBILITY",18,GOLD,700,"middle",ls=3)}</g>'
    b += footer(W, H, "USD Vision AI action risk matrix. Placement depends on the real environment and tested recovery; if unsure, treat an action as hard to undo.")
    write("v3-action-risk-matrix.svg", svg(W, H, b, "Action risk matrix: reversibility versus blast radius"))

# V4 reference architecture
def box(x, y, w, h, title, sub, gold=False):
    st = GOLD if gold else "#3d5a8a"
    sw = 4 if gold else 2
    r = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="14" fill="{NAVY2}" stroke="{st}" stroke-width="{sw}"/>'
    r += t(x + w / 2, y + h / 2 - 4, title, 25, GOLD if gold else INK, 700, "middle")
    r += t(x + w / 2, y + h / 2 + 28, sub, 17, MUTE, 400, "middle")
    return r

def arrow(pts, dashed=False, label=None, lx=None, ly=None, anchor="middle"):
    d = "M" + " L".join(f"{a},{b}" for a, b in pts)
    da = ' stroke-dasharray="9 7"' if dashed else ""
    col = MUTE if dashed else GOLD
    s = f'<path d="{d}" fill="none" stroke="{col}" stroke-width="3"{da} marker-end="url(#{"ad" if dashed else "as"})"/>'
    if label: s += t(lx, ly, label, 17, INK if not dashed else MUTE, 600, anchor, halo=True)
    return s

def v4():
    W, H = 1600, 1000
    defs = (f'<defs><marker id="as" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{GOLD}"/></marker>'
            f'<marker id="ad" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{MUTE}"/></marker></defs>')
    b = defs + header("Separate intelligence from authority", "A proposed architecture for bounded, recoverable agent execution.")
    A, B, C, D, BW = 60, 480, 890, 1250, 300
    AW = 270
    r1, r2, r3, BH = 230, 440, 650, 110
    b += f'<line x1="405" y1="200" x2="405" y2="790" stroke="{GOLD}" stroke-width="2" stroke-dasharray="4 8" opacity="0.7"/>'
    b += t(195, 205, "PROPOSE / APPROVE", 16, MUTE, 700, "middle", ls=2) + t(1010, 205, "ENFORCE · EXECUTE · RECORD · RECOVER", 16, MUTE, 700, "middle", ls=2)
    b += t(413, 785, "trust boundary", 15, GOLD, 600, italic=True)
    b += box(A, r1, AW, BH, "AI agent", "proposes structured actions")
    b += box(A, r2, AW, BH, "Human approval", "bound to exact parameters")
    b += box(B, r2 - 20, BW, BH + 40, "Policy gateway", "deterministic code + policy", gold=True)
    b += box(C, r1, BW, BH, "Restricted tools", "scoped, short-lived credentials")
    b += box(D, r1, BW - 10, BH, "Business systems", "payments · database · APIs")
    b += box(C, r2, BW, BH, "Action ledger", "append-only, agent can't edit")
    b += box(D, r2, BW - 10, BH, "Reconciliation", "checks real business state")
    b += box(C, r3, BW, BH, "Monitoring", "alerts on anomalies")
    b += box(B, r3, BW, BH, "Kill switch", "deny · revoke · pause queues")
    b += box(D, r3, BW - 10, BH, "Compensation queue", "separately authorised recovery")
    b += arrow([(A + AW, r1 + 70), (B - 4, r2 + 10)], label="proposed action", lx=380, ly=r1 + 165)
    b += arrow([(A + AW, r2 + 70), (B - 4, r2 + 70)], label="bound approval", lx=405, ly=r2 + 55)
    b += arrow([(B + BW, r2), (C - 4, r1 + 80)], label="authorised call", lx=858, ly=r1 + 185)
    b += arrow([(C + BW, r1 + 55), (D - 4, r1 + 55)])
    b += arrow([(B + BW, r2 + 75), (C - 4, r2 + 75)], dashed=True, label="decision", lx=845, ly=r2 + 108)
    b += arrow([(C + BW / 2, r1 + BH), (C + BW / 2, r2 - 4)], dashed=True, label="outcome", lx=C + BW / 2 + 12, ly=r1 + BH + 55, anchor="start")
    b += arrow([(C + BW, r2 + 55), (D - 4, r2 + 55)], dashed=True)
    b += arrow([(D + 145, r1 + BH), (D + 145, r2 - 4)], dashed=True, label="state", lx=D + 157, ly=r1 + BH + 55, anchor="start")
    b += arrow([(C + BW / 2, r2 + BH), (C + BW / 2, r3 - 4)], dashed=True, label="telemetry", lx=C + BW / 2 + 12, ly=r2 + BH + 55, anchor="start")
    b += arrow([(C, r3 + 55), (B + BW + 4, r3 + 55)], label="escalate", lx=845, ly=r3 + 45)
    b += arrow([(B + BW / 2, r3), (B + BW / 2, r2 + BH + 24)], label="stop", lx=B + BW / 2 + 12, ly=r3 - 25, anchor="start")
    b += arrow([(D + 145, r2 + BH), (D + 145, r3 - 4)], label="recovery request", lx=D + 157, ly=r2 + BH + 55, anchor="start")
    b += arrow([(D + BW - 10, r3 + 55), (1575, r3 + 55), (1575, r1 + 55), (D + BW - 6, r1 + 55)])
    b += f'<g transform="translate(1592,{(r1+r3)/2+55}) rotate(-90)">{t(0,0,"compensating action",16,INK,600,"middle")}</g>'
    # legend
    y = 865
    b += f'<line x1="60" y1="{y}" x2="120" y2="{y}" stroke="{GOLD}" stroke-width="3"/>' + t(132, y + 6, "control and execution", 18, INK)
    b += f'<line x1="380" y1="{y}" x2="440" y2="{y}" stroke="{MUTE}" stroke-width="3" stroke-dasharray="9 7"/>' + t(452, y + 6, "records and telemetry", 18, INK)
    b += footer(W, H, "USD Vision AI proposed reference architecture. The agent proposes; deterministic code decides; independent systems record, stop and recover.")
    write("v4-reference-architecture.svg", svg(W, H, b, "Reference architecture: separate intelligence from authority"))

# V5 See / Stop / Undo ladder
def v5():
    W, H = 1600, 1000
    b = header("How ready is your AI agent?", "USD Vision AI See / Stop / Undo framework. Each column climbs from Level 0 to Level 3.")
    cols = [("SEE", "Reconstruct what happened", ["No attribution", "Manual tracing", "Linked alerts", "Tested detection"]),
            ("STOP", "Prevent further damage", ["No independent stop", "Manual revocation", "Central containment", "Rehearsed containment"]),
            ("UNDO", "Restore an acceptable state", ["No recovery path", "Manual recovery", "Compensation jobs", "Verified recovery"])]
    cw, gap = 463, 45
    fills = ["#14243f", "#182f52", "#1d3966", "#22457a"]
    for i, (name, sub, lv) in enumerate(cols):
        x = 60 + i * (cw + gap)
        b += t(x, 230, name, 40, GOLD, 800) + t(x, 264, sub, 20, MUTE)
        for k in range(4):
            y = 290 + (3 - k) * 105
            gold = k == 3
            b += f'<rect x="{x}" y="{y}" width="{cw}" height="88" rx="12" fill="{fills[k]}" stroke="{GOLD if gold else LINE}" stroke-width="{3 if gold else 1.5}"/>'
            b += t(x + 24, y + 36, f"LEVEL {k}", 16, GOLD if gold else MUTE, 700, font=MONO, ls=2)
            b += t(x + 24, y + 68, lv[k], 26, INK, 700 if gold else 500)
    b += f'<rect x="60" y="735" width="{W-120}" height="110" rx="14" fill="{NAVY2}" stroke="{GOLD}" stroke-width="3"/>'
    b += t(W / 2, 790, "Readiness = min(See, Stop, Undo)", 44, GOLD, 800, "middle", font=MONO)
    b += t(W / 2, 828, "Strong monitoring can't make up for an inability to recover.", 21, INK, 500, "middle")
    b += footer(W, H, "Proposed engineering framework, not a certification standard. Required level should rise with the cost of failure.")
    write("v5-see-stop-undo.svg", svg(W, H, b, "See, Stop, Undo maturity ladder"))

if __name__ == "__main__":
    v1(); v3(); v4(); v5(); print("ok")
