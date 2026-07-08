import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const scrollToDemo = () =>
  document.getElementById('neural-demo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

const R = 201, G = 169, B = 97; // gold #c9a961
const MAX_DPR  = 2;
const FPS      = 30;
const FRAME_MS = 1000 / FPS;
const lrp = (a: number, b: number, t: number) => a + (b - a) * t;
const gold = (a: number) => `rgba(${R},${G},${B},${Math.max(0, Math.min(1, a))})`;

// TF-Playground rigid 5-column layout
const LAYER_XF    = [0.10, 0.30, 0.50, 0.70, 0.90];
const INIT_COUNTS = [4, 6, 8, 6, 2];
const HIDDEN      = [1, 2, 3];
const MIN_H = 4, MAX_H = 9;
const Y_PAD = 0.12;
const MAX_PULSES  = 15;
// pulse crosses a connection in 0.6–0.9 s at 30 fps
const P_SPD_LO = 1 / (0.9 * FPS);
const P_SPD_HI = 1 / (0.6 * FPS);

type Shape = 'square' | 'circle' | 'output';

interface Nd {
  id: number; li: number;
  x: number; y: number; ty: number;
  r: number; shape: Shape;
  act: number; glow: number; bp: number;
  op: number; tgt: number; removing: boolean;
}
interface Cn {
  id: number; from: number; to: number;
  lw: number; tlw: number;              // current / target line-width
  op: number; tgt: number; removing: boolean;
}
interface Pu { cid: number; t: number; spd: number; }

let _uid = 0;
const uid = () => ++_uid;

function nodeY(count: number, i: number, h: number) {
  if (count === 1) return h * 0.5;
  return h * Y_PAD + (i / (count - 1)) * h * (1 - 2 * Y_PAD);
}

// Cubic bezier with horizontal tangents — matches TF Playground
function bezPt(x1: number, y1: number, x2: number, y2: number, t: number) {
  const mx = (x1 + x2) / 2, mt = 1 - t;
  return {
    px: mt*mt*mt*x1 + 3*mt*mt*t*mx + 3*mt*t*t*mx + t*t*t*x2,
    py: mt*mt*mt*y1 + 3*mt*mt*t*y1 + 3*mt*t*t*y2 + t*t*t*y2,
  };
}
function drawBez(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2;
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.bezierCurveTo(mx, y1, mx, y2, x2, y2);
  ctx.stroke();
}
function rrect(ctx: CanvasRenderingContext2D, cx: number, cy: number, hw: number, r: number) {
  const x = cx - hw, y = cy - hw, s = hw * 2;
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.lineTo(x + s - r, y);
  ctx.quadraticCurveTo(x + s, y, x + s, y + r);
  ctx.lineTo(x + s, y + s - r);
  ctx.quadraticCurveTo(x + s, y + s, x + s - r, y + s);
  ctx.lineTo(x + r, y + s);
  ctx.quadraticCurveTo(x, y + s, x, y + s - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// ── static snapshot for prefers-reduced-motion ───────────────────────────
function drawStatic(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.clearRect(0, 0, w, h);
  type Sn = { x: number; y: number; r: number; shape: Shape };
  const ns: Sn[] = [];
  const cs: [number, number][] = [];
  const byL: number[][] = LAYER_XF.map(() => []);

  LAYER_XF.forEach((lx, li) => {
    const cnt = INIT_COUNTS[li];
    const shape: Shape = li === 0 ? 'square' : li === 4 ? 'output' : 'circle';
    const r = li === 4 ? 6.5 : li === 0 ? 4.5 : 5;
    for (let ni = 0; ni < cnt; ni++) {
      byL[li].push(ns.length);
      ns.push({ x: lx * w, y: nodeY(cnt, ni, h), r, shape });
    }
  });
  for (let li = 0; li < 4; li++)
    byL[li].forEach(fi => byL[li + 1].forEach(ti => cs.push([fi, ti])));

  cs.forEach(([fi, ti]) => {
    ctx.strokeStyle = gold(0.18); ctx.lineWidth = 0.6;
    drawBez(ctx, ns[fi].x, ns[fi].y, ns[ti].x, ns[ti].y);
  });
  ns.forEach(n => {
    ctx.fillStyle = gold(0.38); ctx.strokeStyle = gold(0.52); ctx.lineWidth = 0.8;
    if (n.shape === 'square') { rrect(ctx, n.x, n.y, n.r * 1.3, 3); ctx.fill(); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  });
}

// ── component ────────────────────────────────────────────────────────────
export default function NeuralBackground() {
  const reduced    = useReducedMotion();
  const cvRef      = useRef<HTMLCanvasElement>(null);
  const captionRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const cv  = cvRef.current;
    const cap = captionRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    // Scroll-based fade shared by canvas + caption
    const updateFade = () => {
      const sf = Math.max(0.10, 1 - window.scrollY / window.innerHeight).toFixed(3);
      cv.style.opacity = sf;
      if (cap) cap.style.opacity = sf;
    };
    updateFade();
    window.addEventListener('scroll', updateFade, { passive: true });

    let w = 0, h = 0, dpr = 1;
    const applySize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      cv.style.width = w + 'px'; cv.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    applySize();

    if (reduced) {
      drawStatic(ctx, w, h);
      const onR = () => { applySize(); drawStatic(ctx, w, h); };
      window.addEventListener('resize', onR);
      return () => {
        window.removeEventListener('scroll', updateFade);
        window.removeEventListener('resize', onR);
      };
    }

    // ── network state ───────────────────────────────────────────────────
    let nodes: Nd[] = [], conns: Cn[] = [], pulses: Pu[] = [];
    const nMap = new Map<number, Nd>(), cMap = new Map<number, Cn>();
    let byLayer: number[][] = [];

    const alive = (li: number) =>
      (byLayer[li] || []).map(id => nMap.get(id)!).filter(n => n && !n.removing);

    const recalcY = (li: number) => {
      const a = alive(li);
      a.forEach((n, i) => { n.ty = nodeY(a.length, i, h); });
    };

    const mkConn = (fid: number, tid: number) => {
      const tlw = 0.3 + Math.random() * 1.7;
      const c: Cn = { id: uid(), from: fid, to: tid, lw: tlw, tlw, op: 1, tgt: 1, removing: false };
      conns.push(c); cMap.set(c.id, c);
    };

    const build = () => {
      nodes = []; conns = []; pulses = [];
      nMap.clear(); cMap.clear();
      byLayer = LAYER_XF.map(() => []);

      LAYER_XF.forEach((lx, li) => {
        const cnt  = INIT_COUNTS[li];
        const shape: Shape = li === 0 ? 'square' : li === 4 ? 'output' : 'circle';
        const r    = li === 4 ? 6.5 : li === 0 ? 4.5 : 5;
        for (let ni = 0; ni < cnt; ni++) {
          const y = nodeY(cnt, ni, h);
          const n: Nd = { id: uid(), li, x: lx * w, y, ty: y, r, shape, act: 0, glow: 0, bp: Math.random() * Math.PI * 2, op: 1, tgt: 1, removing: false };
          nodes.push(n); nMap.set(n.id, n); byLayer[li].push(n.id);
        }
      });
      for (let li = 0; li < 4; li++)
        byLayer[li].forEach(fid => byLayer[li + 1].forEach(tid => mkConn(fid, tid)));
    };
    build();

    // ── structural mutation (hidden layers only) ─────────────────────────
    const addNd = (li: number) => {
      const a = alive(li);
      if (a.length >= MAX_H) return;
      const n: Nd = { id: uid(), li, x: LAYER_XF[li] * w, y: 0, ty: 0, r: 5, shape: 'circle', act: 0, glow: 0.5, bp: Math.random() * Math.PI * 2, op: 0, tgt: 1, removing: false };
      nodes.push(n); nMap.set(n.id, n); byLayer[li].push(n.id);
      recalcY(li); n.y = n.ty;
      const mkFading = (fid: number, tid: number) => {
        const tlw = 0.3 + Math.random() * 1.7;
        const c: Cn = { id: uid(), from: fid, to: tid, lw: 0, tlw, op: 0, tgt: 1, removing: false };
        conns.push(c); cMap.set(c.id, c);
      };
      if (li > 0) alive(li - 1).forEach(a2 => mkFading(a2.id, n.id));
      if (li < 4) alive(li + 1).forEach(b  => mkFading(n.id, b.id));
    };

    const remNd = (nid: number) => {
      const n = nMap.get(nid); if (!n || n.removing) return;
      n.removing = true; n.tgt = 0;
      conns.forEach(c => { if (c.from === nid || c.to === nid) { c.removing = true; c.tgt = 0; } });
      recalcY(n.li);
    };

    const mutate = () => {
      const canA = HIDDEN.filter(li => alive(li).length < MAX_H);
      const canR = HIDDEN.filter(li => alive(li).length > MIN_H);
      if (!canA.length && !canR.length) return;
      if (canA.length && (canR.length === 0 || Math.random() < 0.5)) {
        addNd(canA[Math.floor(Math.random() * canA.length)]);
      } else {
        const li = canR[Math.floor(Math.random() * canR.length)];
        const a  = alive(li);
        remNd(a[Math.floor(Math.random() * a.length)].id);
      }
    };

    // ── weight update ────────────────────────────────────────────────────
    const weightUpdate = () => {
      const vis = conns.filter(c => !c.removing && c.op > 0.5);
      const n   = 3 + Math.floor(Math.random() * 4);
      [...vis].sort(() => Math.random() - 0.5).slice(0, n)
        .forEach(c => { c.tlw = 0.3 + Math.random() * 1.7; });
    };

    // ── epoch wave ───────────────────────────────────────────────────────
    let epochOn = false, epochLi = 0, epochT = 0;
    const EPOCH_LAG = 300; // ms between successive layer activations

    const triggerEpoch = () => { epochOn = true; epochLi = -1; epochT = EPOCH_LAG; };

    // ── runtime ──────────────────────────────────────────────────────────
    let mouseX = -9e4, mouseY = -9e4, aiOn = false;
    let lastNow = 0, raf = 0;
    let tMut = 10000 + Math.random() * 5000;
    let tWU  =  1000 + Math.random() * 1000;
    let tEpo =  8000 + Math.random() * 2000;
    let tPul =   150;

    const spawnPulse = (cap: number) => {
      if (pulses.length >= cap) return;
      const used = new Set(pulses.map(p => p.cid));
      const elig = conns.filter(c => !c.removing && c.op > 0.4 && !used.has(c.id));
      if (!elig.length) return;
      const c = elig[Math.floor(Math.random() * elig.length)];
      pulses.push({ cid: c.id, t: 0, spd: P_SPD_LO + Math.random() * (P_SPD_HI - P_SPD_LO) });
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      const elapsed = now - lastNow;
      if (elapsed < FRAME_MS) return;
      const dt  = Math.min(elapsed, 80);
      lastNow   = now;
      const spd = aiOn ? 2.0 : 1.0;
      const cap = aiOn ? MAX_PULSES * 2 : MAX_PULSES;

      ctx.clearRect(0, 0, w, h);

      // ── timers ────────────────────────────────────────────────────────
      tMut -= dt; if (tMut <= 0) { mutate();       tMut = 10000 + Math.random() * 5000; }
      tWU  -= dt; if (tWU  <= 0) { weightUpdate(); tWU  =  1000 + Math.random() * 1000; }
      tEpo -= dt; if (tEpo <= 0) { triggerEpoch(); tEpo =  8000 + Math.random() * 2000; }

      // ── epoch wave ────────────────────────────────────────────────────
      if (epochOn) {
        epochT += dt;
        if (epochT >= EPOCH_LAG) {
          epochT = 0; epochLi++;
          if (epochLi >= 5) { epochOn = false; }
          else {
            alive(epochLi).forEach(n => { n.act = 1; n.glow = 0.9; });
            conns
              .filter(c => !c.removing && c.op > 0.5 && nMap.get(c.from)?.li === epochLi)
              .slice(0, 20)
              .forEach(c => {
                if (pulses.length < cap * 2)
                  pulses.push({ cid: c.id, t: 0, spd: (P_SPD_LO + P_SPD_HI) / 2 });
              });
          }
        }
      }

      // ── continuous pulse spawning ─────────────────────────────────────
      tPul -= dt * spd;
      if (tPul <= 0) {
        spawnPulse(cap); spawnPulse(cap);
        if (aiOn) spawnPulse(cap);
        tPul = 85 + Math.random() * 80;
      }

      // ── update nodes ─────────────────────────────────────────────────
      const nowS = now * 0.001;
      for (const n of nodes) {
        n.op  = lrp(n.op, n.tgt, 0.05);
        n.y   = lrp(n.y,  n.ty,  0.04);
        n.act  = Math.max(0, n.act  - 0.040);
        n.glow = Math.max(0, n.glow - 0.018);
        if (Math.hypot(n.x - mouseX, n.y - mouseY) < 90)
          n.glow = Math.min(1, n.glow + 0.10);
      }

      // ── update connections ────────────────────────────────────────────
      for (const c of conns) {
        c.op = lrp(c.op, c.tgt, 0.05);
        c.lw = lrp(c.lw, c.tlw, 0.10);
      }

      // ── cleanup faded objects ─────────────────────────────────────────
      for (let i = nodes.length - 1; i >= 0; i--) {
        const n = nodes[i];
        if (n.removing && n.op < 0.01) {
          byLayer[n.li] = byLayer[n.li].filter(id => id !== n.id);
          nMap.delete(n.id); nodes.splice(i, 1);
        }
      }
      for (let i = conns.length - 1; i >= 0; i--) {
        const c = conns[i];
        if (c.removing && c.op < 0.01) { cMap.delete(c.id); conns.splice(i, 1); }
      }

      // ── draw connections ─────────────────────────────────────────────
      for (const c of conns) {
        if (c.op < 0.01) continue;
        const a = nMap.get(c.from), b = nMap.get(c.to);
        if (!a || !b) continue;
        const boost = (a.act + b.act) * 0.09 + (a.glow + b.glow) * 0.04;
        const alpha = Math.min(0.50, (0.10 + (c.lw / 2) * 0.35 + boost + (aiOn ? 0.05 : 0)) * c.op);
        ctx.strokeStyle = gold(alpha);
        ctx.lineWidth   = c.lw * Math.min(1, c.op * 2);
        drawBez(ctx, a.x, a.y, b.x, b.y);
      }

      // ── draw nodes ───────────────────────────────────────────────────
      for (const n of nodes) {
        if (n.op < 0.01) continue;
        const breath = 1 + Math.sin(nowS * 0.7 + n.bp) * 0.02; // ±2%
        const r = n.r * breath;

        // glow halo
        if (n.act > 0.05 || n.glow > 0.08) {
          const gr = r * (2.5 + n.act * 3);
          const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, gr);
          grad.addColorStop(0, gold((n.act * 0.45 + n.glow * 0.22) * n.op));
          grad.addColorStop(1, gold(0));
          ctx.beginPath(); ctx.arc(n.x, n.y, gr, 0, Math.PI * 2);
          ctx.fillStyle = grad; ctx.fill();
        }

        const fa = Math.min(0.90, (0.40 + n.act * 0.50 + n.glow * 0.22 + (aiOn ? 0.06 : 0)) * n.op);
        ctx.fillStyle   = gold(fa);
        ctx.strokeStyle = gold(Math.min(0.95, fa + 0.18));
        ctx.lineWidth   = 0.9;

        if (n.shape === 'square') {
          rrect(ctx, n.x, n.y, r * 1.3, 3);
          ctx.fill(); ctx.stroke();
        } else {
          ctx.beginPath(); ctx.arc(n.x, n.y, Math.max(0.5, r), 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
        }
      }

      // ── draw pulses ──────────────────────────────────────────────────
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.spd * spd;
        if (p.t >= 1) { pulses.splice(i, 1); continue; }

        const c = cMap.get(p.cid);
        if (!c || c.removing || c.op < 0.3) { pulses.splice(i, 1); continue; }
        const a = nMap.get(c.from), b = nMap.get(c.to);
        if (!a || !b) { pulses.splice(i, 1); continue; }

        const { px, py } = bezPt(a.x, a.y, b.x, b.y, p.t);
        if (p.t < 0.12) a.act = Math.min(1, a.act + 0.07);
        if (p.t > 0.88) b.act = Math.min(1, b.act + 0.07);

        // outer halo
        ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fillStyle = gold(0.14); ctx.fill();
        // bright core
        ctx.beginPath(); ctx.arc(px, py, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = gold(0.93); ctx.fill();
      }
    };

    // ── events ───────────────────────────────────────────────────────────
    const onMov = (e: MouseEvent) => { mouseX = e.clientX; mouseY = e.clientY; };
    const onAI  = (e: Event) => { aiOn = (e as CustomEvent).detail?.active ?? false; };
    const onVis = () => { if (!document.hidden) lastNow = 0; };
    const onRes = () => { applySize(); build(); };

    window.addEventListener('mousemove', onMov, { passive: true });
    window.addEventListener('ai-thinking', onAI);
    window.addEventListener('resize', onRes);
    document.addEventListener('visibilitychange', onVis);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', updateFade);
      window.removeEventListener('mousemove', onMov);
      window.removeEventListener('ai-thinking', onAI);
      window.removeEventListener('resize', onRes);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reduced]);

  return (
    <>
      <canvas
        ref={cvRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 2 }}
      />
      {/* Subtle ambient caption — hidden on mobile, fades with scroll */}
      <button
        ref={captionRef}
        onClick={scrollToDemo}
        aria-label="Scroll to neural network demo"
        className="hidden md:block fixed bottom-6 right-7 pointer-events-auto z-[3] cursor-pointer bg-transparent border-0 p-0 text-left group"
        style={{ opacity: 1 }}
      >
        <span
          className="text-[10px] tracking-widest uppercase font-light leading-tight transition-colors"
          style={{ color: 'rgba(201,169,97,0.35)' }}
        >
          Live neural network —<br />
          signals, weights &amp; layers evolving
        </span>
        <span
          className="block text-[9px] tracking-widest uppercase mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ color: 'rgba(201,169,97,0.55)' }}
        >
          ↓ See full demo
        </span>
      </button>
    </>
  );
}
