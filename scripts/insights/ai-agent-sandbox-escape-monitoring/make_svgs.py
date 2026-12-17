#!/usr/bin/env python3
"""Builds Article 2 graphics into public/assets/insights/<slug>/ (blog SVGs + cover/og SVG sources)."""
import os
from html import escape as e

SLUG = "ai-agent-sandbox-escape-monitoring"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../shadcn-ui/public/assets/insights", SLUG)
NAVY, NAVY2, GOLD, INK, MUTE, LINE = "#0a1f3d", "#10294d", "#c9a961", "#f4f6fa", "#9fb0c8", "#2b4370"
FONT = "Segoe UI, system-ui, -apple-system, Roboto, Helvetica, Arial, sans-serif"
MONO = "Consolas, Menlo, ui-monospace, monospace"
DEFS = (f'<defs><marker id="as" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{GOLD}"/></marker>'
        f'<marker id="ad" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{MUTE}"/></marker></defs>')


def svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="{e(title)}">'
            f'<title>{e(title)}</title><rect width="{w}" height="{h}" fill="{NAVY}"/>{DEFS}{body}</svg>')


def t(x, y, s, size=20, fill=INK, weight=400, anchor="start", font=FONT, ls=0):
    l = f' letter-spacing="{ls}"' if ls else ""
    return f'<text x="{x}" y="{y}" font-family="{font}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{l}>{e(s)}</text>'


def header(title, sub=None):
    h = t(60, 64, "USD VISION AI / INSIGHTS", 16, GOLD, 700, ls=3) + t(60, 116, title, 44, INK, 800)
    if sub:
        h += t(60, 156, sub, 22, MUTE)
    return h


def footer(w, h, note):
    return f'<line x1="60" y1="{h-70}" x2="{w-60}" y2="{h-70}" stroke="{LINE}" stroke-width="1"/>' + t(60, h - 34, note, 17, MUTE)


def write(name, content):
    os.makedirs(OUT, exist_ok=True)
    open(os.path.join(OUT, name), "w").write(content)


def v1():
    W, H = 1600, 900
    b = header("The defender noticed first", "OpenAI and Hugging Face security incident, July 2026")
    ev = [("9–13 JUL", ["~17,600 attacker", "actions later", "reconstructed"], "HF"),
          ("11–13 JUL", ["Production", "infrastructure", "compromised"], "HF"),
          ("16 JUL", ["Public disclosure;", "attacker not yet", "identified"], "HF"),
          ("19 JUL", ["Unusual activity", "detected in its", "research systems"], "OAI"),
          ("20 JUL", ["Linked to the", "Hugging Face", "incident"], "OAI"),
          ("21 JUL", ["Publicly discloses", "its models were", "responsible"], "OAI"),
          ("27 JUL", ["Detailed technical", "timeline", "published"], "HF")]
    y0, x0, x1 = 500, 120, 1480
    b += f'<line x1="{x0-40}" y1="{y0}" x2="{x1+40}" y2="{y0}" stroke="{LINE}" stroke-width="4"/>'
    step = (x1 - x0) / (len(ev) - 1)
    for i, (d, lines, who) in enumerate(ev):
        x = x0 + i * step
        col = GOLD if who == "HF" else INK
        org = "HUGGING FACE" if who == "HF" else "OPENAI"
        up = i % 2 == 0
        b += f'<circle cx="{x}" cy="{y0}" r="14" fill="{col}" stroke="{NAVY}" stroke-width="4"/>'
        ly1, ly2 = (y0 - 18, y0 - 60) if up else (y0 + 18, y0 + 60)
        b += f'<line x1="{x}" y1="{ly1}" x2="{x}" y2="{ly2}" stroke="{col}" stroke-opacity="0.6" stroke-width="2"/>'
        if up:
            base = y0 - 210
        else:
            base = y0 + 100
        b += t(x, base, d, 30, col, 800, "middle", MONO)
        b += t(x, base + 30, org, 15, col, 700, "middle", ls=2)
        for j, ln in enumerate(lines):
            b += t(x, base + 62 + j * 28, ln, 21, INK, 400, "middle")
    # legend
    b += f'<circle cx="72" cy="770" r="10" fill="{GOLD}"/>' + t(92, 777, "Hugging Face", 20, INK)
    b += f'<circle cx="262" cy="770" r="10" fill="{INK}"/>' + t(282, 777, "OpenAI", 20, INK)
    b += t(1540, 777, "Independent infrastructure monitoring caught it.", 22, GOLD, 700, "end")
    b += footer(W, H, "Sources: OpenAI announcement (21 Jul 2026) and technical report; Hugging Face disclosure (16 Jul) and technical timeline (27 Jul).")
    write("v1-incident-timeline.svg", svg(W, H, b, "Incident timeline: Hugging Face detected and disclosed the intrusion before OpenAI linked it to its evaluation"))


def v2():
    W, H = 1600, 1000
    b = header("Watch the hands, not the mind", "USD Vision AI behaviour-first monitoring framework: six signals, watched in parallel")
    # agent + enforcement
    b += f'<rect x="560" y="190" width="480" height="70" rx="12" fill="{NAVY2}" stroke="#3d5a8a" stroke-width="2"/>' + t(800, 234, "AI agent proposes and acts", 24, INK, 700, "middle")
    b += f'<rect x="1180" y="190" width="360" height="70" rx="12" fill="none" stroke="{MUTE}" stroke-width="2" stroke-dasharray="8 6"/>' + t(1360, 222, "Reasoning trace", 21, MUTE, 700, "middle") + t(1360, 247, "(when available)", 17, MUTE, 400, "middle")
    b += f'<rect x="60" y="290" width="1480" height="60" rx="12" fill="{NAVY2}" stroke="{GOLD}" stroke-width="3"/>' + t(800, 328, "Independent enforcement: identity, permissions, egress and budgets checked in code the agent cannot change", 22, GOLD, 700, "middle")
    b += f'<path d="M800,260 L800,286" stroke="{GOLD}" stroke-width="3" marker-end="url(#as)"/>'
    sig = [("01", "Identity and credentials", "Who is acting?"), ("02", "Network egress", "Where is it connecting?"),
           ("03", "Tool calls", "What is it executing?"), ("04", "Data access", "What is it reading or changing?"),
           ("05", "Volume and rate", "How much is it doing?"), ("06", "Cross-environment movement", "Which boundary is it crossing?")]
    cw, ch, gx, gy = 466, 140, 41, 26
    for i, (n, lab, q) in enumerate(sig):
        r, c = divmod(i, 3)
        x, y = 60 + c * (cw + gx), 390 + r * (ch + gy)
        b += f'<rect x="{x}" y="{y}" width="{cw}" height="{ch}" rx="14" fill="{NAVY2}" stroke="#3d5a8a" stroke-width="2"/>'
        b += t(x + 28, y + 52, n, 30, GOLD, 800, font=MONO) + t(x + 90, y + 52, lab, 25, INK, 700)
        b += t(x + 90, y + 92, q, 21, MUTE)
        b += f'<path d="M{x+cw/2},{y+ch} L{x+cw/2},{y+ch+44}" stroke="{MUTE}" stroke-width="3" marker-end="url(#ad)"/>' if r == 1 else ""
    b += f'<rect x="60" y="760" width="1480" height="90" rx="12" fill="{NAVY2}" stroke="{GOLD}" stroke-width="2"/>'
    b += t(800, 798, "Security telemetry the agent cannot modify, linked by one task ID", 24, INK, 700, "middle")
    b += t(800, 830, "Detect → alert → contain, measured as time to containment", 19, GOLD, 600, "middle")
    b += f'<path d="M1540,225 L1570,225 L1570,805 L1546,805" fill="none" stroke="{MUTE}" stroke-width="3" stroke-dasharray="9 7" marker-end="url(#ad)"/>'
    b += f'<g transform="translate(1588,500) rotate(90)">{t(0,0,"supplementary signal",16,MUTE,600,"middle")}</g>'
    b += footer(W, H, "USD Vision AI proposed framework, informed by UK AI Security Institute research on monitorability (Dec 2026). Monitors detect; only enforcement stops.")
    write("v2-watch-the-hands.svg", svg(W, H, b, "Watch the hands, not the mind: six behavioural signal layers feeding protected security telemetry, with reasoning as a supplementary signal"))


def v3():
    W, H = 1600, 1000
    b = header("Your sandbox is only as isolated as its dependencies", "Nine exposure paths to review before giving an agent more autonomy")
    top = [("Shared artifact registries", "Isolated read-only mirrors"), ("Network egress and DNS", "Default-deny egress"),
           ("Mounted credentials", "External credential broker"), ("Cloud metadata endpoints", "Restricted metadata access"),
           ("CI/CD tokens", "Separate deploy authority")]
    bot = [("Shared caches", "Tenant-scoped state"), ("Shared storage", "Resource-level permissions"),
           ("Tool integrations", "Operation-level authorisation"), ("Human copy-paste", "Reviewed transfers, secret scanning")]
    sy, sh = 470, 120
    b += f'<rect x="60" y="{sy}" width="1480" height="{sh}" rx="16" fill="{NAVY2}" stroke="{GOLD}" stroke-width="3" stroke-dasharray="14 10"/>'
    b += t(800, sy + 56, "AGENT SANDBOX", 34, GOLD, 800, "middle", ls=6)
    b += t(800, sy + 92, "The real perimeter is everything it can reach, and everything those services let it do", 21, INK, 400, "middle")

    def card(x, y, w, path, ctl):
        s = f'<rect x="{x}" y="{y}" width="{w}" height="150" rx="14" fill="{NAVY2}" stroke="#3d5a8a" stroke-width="2"/>'
        s += t(x + w / 2, y + 58, path, 23, INK, 700, "middle")
        s += t(x + w / 2, y + 96, "Control:", 16, MUTE, 600, "middle", ls=2)
        s += t(x + w / 2, y + 124, ctl, 20, GOLD, 600, "middle")
        return s
    w5 = (1480 - 4 * 20) / 5
    for i, (p, c) in enumerate(top):
        x = 60 + i * (w5 + 20)
        b += card(x, 230, w5, p, c)
        b += f'<path d="M{x+w5/2},380 L{x+w5/2},{sy}" stroke="{MUTE}" stroke-width="2" stroke-dasharray="6 6"/>'
    w4 = (1480 - 3 * 20) / 4
    for i, (p, c) in enumerate(bot):
        x = 60 + i * (w4 + 20)
        b += card(x, 680, w4, p, c)
        b += f'<path d="M{x+w4/2},{sy+sh} L{x+w4/2},680" stroke="{MUTE}" stroke-width="2" stroke-dasharray="6 6"/>'
    b += footer(W, H, "USD Vision AI sandbox review map. A review tool, not a reconstruction of any specific attack. Connectivity is not authority.")
    write("v3-sandbox-leak-map.svg", svg(W, H, b, "Where sandboxes leak: nine dependency paths around an agent sandbox, each with its control"))


def v4():
    W, H = 1600, 1000
    b = header("Red-team your own sandbox in a week", "An evidence-led assessment. Authorised test environments and synthetic data only.")
    rows = [("Map authority", "Agents, tools, identities, reachable services", "Authority register and trust-boundary diagram"),
            ("Validate identity", "Reach synthetic resources outside scope", "Permission results and logged denials"),
            ("Test network isolation", "Harmless requests to unapproved test hosts", "Egress denials and matching alerts"),
            ("Review shared services", "Registry, cache, storage and CI/CD boundaries", "Dependency exposure register"),
            ("Test execution budgets", "Synthetic workloads over approved limits", "Rate-limit and suspension records"),
            ("Rehearse containment", "Alert, suspend, revoke, preserve evidence", "Time to contain and residual access"),
            ("Review and retest", "Fix failed controls and repeat", "Signed report and release decision")]
    b += t(250, 205, "ACTION", 15, MUTE, 700, ls=2) + t(1000, 205, "EVIDENCE PRODUCED", 15, MUTE, 700, ls=2)
    for i, (title, act, ev) in enumerate(rows):
        y = 222 + i * 92
        b += f'<rect x="60" y="{y}" width="1480" height="80" rx="12" fill="{NAVY2}" stroke="#3d5a8a" stroke-width="1.5"/>'
        b += t(110, y + 52, f"0{i+1}", 30, GOLD, 800, "middle", MONO)
        b += t(170, y + 34, f"DAY {i+1}", 14, MUTE, 700, ls=2)
        b += t(170, y + 60, title, 24, INK, 700)
        b += t(500, y + 50, act, 20, INK, 400)
        b += t(1000, y + 50, ev, 20, GOLD, 600)
    b += t(800, 888, "Test the boundary. Measure the response. Preserve the evidence.", 22, INK, 700, "middle")
    b += footer(W, H, "USD Vision AI proposed seven-day assessment. A passing result is evidence of tested controls, not proof of complete security.")
    write("v4-seven-day-red-team.svg", svg(W, H, b, "Seven-day plan to red-team your own agent sandbox, with the evidence each day produces"))


def cover(W, H, name):
    s = H / 720
    b = t(80 * s, 92 * s, "USD VISION AI / INSIGHTS", 20 * s, GOLD, 700, ls=3)
    b += f'<rect x="{W-80*s-400*s}" y="{66*s}" width="{400*s}" height="{46*s}" rx="{8*s}" fill="none" stroke="{GOLD}" stroke-width="2"/>'
    b += t(W - 80 * s - 200 * s, 97 * s, "Watch the hands, not the mind", 21 * s, GOLD, 400, "middle", MONO)
    b += t(80 * s, 225 * s, "An AI agent escaped its sandbox.", 46 * s, INK, 700)
    b += t(80 * s, 330 * s, "The victim noticed first.", 78 * s, GOLD, 800)
    b += t(80 * s, 420 * s, "Would you?", 64 * s, INK, 800)
    b += t(80 * s, 665 * s, "Incident timeline · sandbox leak map · behaviour signals · 7-day red-team plan", 25 * s, MUTE)
    return svg(W, H, b, "An AI agent escaped its sandbox. The victim noticed first. Would you?")


if __name__ == "__main__":
    v1(); v2(); v3(); v4()
    write("cover.svg", cover(1280, 720, "cover"))
    write("og.svg", cover(1200, 627, "og"))
    print("ok", OUT)
