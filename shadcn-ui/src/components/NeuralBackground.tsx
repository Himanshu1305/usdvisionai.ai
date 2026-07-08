import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

// ── constants ──────────────────────────────────────────────────────────────
const R = 201, G = 169, B = 97; // gold #c9a961
const MAX_DPR     = 2;
const FPS         = 30;
const FRAME_MS    = 1000 / FPS;
const LAYER_XF    = [0.07, 0.25, 0.44, 0.63, 0.82]; // layer x as fraction of width
const INIT_CNT    = [4, 6, 7, 6, 4];                 // initial neurons per layer
const Y_PAD       = 0.10;
const MIN_N       = 3;
const MAX_N       = 9;
const CONNS_FROM  = 2;  // connections each neuron makes to next layer
const LERP_RATE   = 0.048;
const MUT_MIN     = 4000;  // ms between mutations
const MUT_MAX     = 6500;
const WB_MIN      = 7000;  // ms between weight-boost events
const WB_MAX      = 14000;
const SPRING_K    = 0.006;
const DAMPING     = 0.91;

let _uid = 0;
const uid = () => ++_uid;

// ── types ──────────────────────────────────────────────────────────────────
type Neuron = {
  id: number; layer: number;
  baseX: number; baseY: number;
  x: number; y: number;
  vx: number; vy: number;
  r: number; glow: number;
  tgt: number;   // target opacity (1=alive, 0=fading out)
  op: number;    // current drawn opacity (lerps toward tgt)
  removing: boolean;
};

type Conn = {
  id: number;
  from: number; to: number; // neuron IDs
  cd: number;               // curve direction ±1
  tgt: number; op: number;  // opacity (target / current)
  weight: number;           // 1.0 nominal; spikes on weight-boost event
  wg: number;               // weight glow (0–1)
  removing: boolean;
};

type Pulse = { cid: number; t: number; spd: number };

// ── utils ──────────────────────────────────────────────────────────────────
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const gold = (a: number) => `rgba(${R},${G},${B},${Math.max(0, Math.min(1, a))})`;

function quadCurve(
  cx: CanvasRenderingContext2D,
  x1: number, y1: number, x2: number, y2: number, cd: number
) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const c = len * 0.09 * cd;
  cx.beginPath();
  cx.moveTo(x1, y1);
  cx.quadraticCurveTo(mx + (-dy / len) * c, my + (dx / len) * c, x2, y2);
  cx.stroke();
}

// ── static draw (for prefers-reduced-motion) ──────────────────────────────
function drawStatic(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const neurons: Array<{ x: number; y: number; r: number }> = [];
  const conns: Array<{ from: number; to: number }> = [];
  const byL: number[][] = LAYER_XF.map(() => []);

  LAYER_XF.forEach((lx, li) => {
    const cnt = INIT_CNT[li];
    const bx = lx * w;
    const yStep = cnt > 1 ? h * (1 - 2 * Y_PAD) / (cnt - 1) : 0;
    const y0 = h * Y_PAD;
    for (let ni = 0; ni < cnt; ni++) {
      byL[li].push(neurons.length);
      neurons.push({ x: bx, y: y0 + ni * yStep, r: 2 });
    }
  });
  for (let li = 0; li < LAYER_XF.length - 1; li++) {
    byL[li].forEach(fi => {
      byL[li + 1].slice(0, CONNS_FROM).forEach(ti => conns.push({ from: fi, to: ti }));
    });
  }

  ctx.clearRect(0, 0, w, h);
  conns.forEach(c => {
    const a = neurons[c.from], b = neurons[c.to];
    ctx.strokeStyle = gold(0.07);
    ctx.lineWidth = 0.4;
    quadCurve(ctx, a.x, a.y, b.x, b.y, 1);
  });
  neurons.forEach(n => {
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fillStyle = gold(0.12);
    ctx.fill();
  });
}

// ── component ──────────────────────────────────────────────────────────────
export default function NeuralBackground() {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1;

    const applySize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      cv.style.width = w + 'px';
      cv.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    applySize();

    if (reduced) {
      drawStatic(ctx, w, h);
      const onRes = () => { applySize(); drawStatic(ctx, w, h); };
      window.addEventListener('resize', onRes);
      return () => window.removeEventListener('resize', onRes);
    }

    // ── mutable network state ────────────────────────────────────────────
    let neurons: Neuron[] = [];
    const nMap  = new Map<number, Neuron>();
    let conns:  Conn[] = [];
    let pulses: Pulse[] = [];
    let byLayer: number[][] = LAYER_XF.map(() => []); // layer → live neuron IDs

    // ── helpers ────────────────────────────────────────────────────────
    const aliveIn = (li: number) =>
      byLayer[li].map(id => nMap.get(id)!).filter(n => n && !n.removing);

    const recalcY = (li: number) => {
      const alive = aliveIn(li);
      if (!alive.length) return;
      const usable = h * (1 - 2 * Y_PAD);
      const step = alive.length > 1 ? usable / (alive.length - 1) : 0;
      const y0 = h * Y_PAD + (alive.length === 1 ? usable / 2 : 0);
      alive.forEach((n, i) => { n.baseY = y0 + i * step; });
    };

    const buildNetwork = () => {
      neurons = []; conns = []; pulses = [];
      nMap.clear();
      byLayer = LAYER_XF.map(() => []);

      LAYER_XF.forEach((lx, li) => {
        const cnt = INIT_CNT[li];
        const bx = lx * w;
        const usable = h * (1 - 2 * Y_PAD);
        const step = cnt > 1 ? usable / (cnt - 1) : usable / 2;
        const y0 = h * Y_PAD;
        for (let ni = 0; ni < cnt; ni++) {
          const by = y0 + ni * step;
          const n: Neuron = {
            id: uid(), layer: li,
            baseX: bx, baseY: by,
            x: bx + (Math.random() - 0.5) * 8,
            y: by + (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            r: 1.8 + Math.random() * 1.4,
            glow: 0, tgt: 1, op: 1, removing: false,
          };
          neurons.push(n); nMap.set(n.id, n); byLayer[li].push(n.id);
        }
      });

      for (let li = 0; li < LAYER_XF.length - 1; li++) {
        byLayer[li].forEach(fid => {
          [...byLayer[li + 1]].sort(() => Math.random() - 0.5).slice(0, CONNS_FROM).forEach(tid => {
            conns.push({ id: uid(), from: fid, to: tid, cd: Math.random() > 0.5 ? 1 : -1, tgt: 1, op: 1, weight: 1, wg: 0, removing: false });
          });
        });
      }
    };

    const resize = () => { applySize(); buildNetwork(); };
    buildNetwork();

    // ── mutation functions ──────────────────────────────────────────────
    const addNeuron = (li: number) => {
      const alive = aliveIn(li);
      if (alive.length >= MAX_N) return;
      const bx = LAYER_XF[li] * w;
      const n: Neuron = {
        id: uid(), layer: li,
        baseX: bx, baseY: h / 2,
        x: bx, y: h / 2,
        vx: 0, vy: (Math.random() - 0.5) * 0.4,
        r: 1.8 + Math.random() * 1.4,
        glow: 0.4, tgt: 1, op: 0, removing: false,
      };
      neurons.push(n); nMap.set(n.id, n);
      byLayer[li].push(n.id);
      recalcY(li);
      n.y = n.baseY; // start at correct position, invisible

      const makeConn = (fid: number, tid: number) =>
        conns.push({ id: uid(), from: fid, to: tid, cd: Math.random() > 0.5 ? 1 : -1, tgt: 1, op: 0, weight: 1, wg: 0, removing: false });

      if (li > 0)
        aliveIn(li - 1).sort(() => Math.random() - 0.5).slice(0, CONNS_FROM).forEach(a => makeConn(a.id, n.id));
      if (li < LAYER_XF.length - 1)
        aliveIn(li + 1).sort(() => Math.random() - 0.5).slice(0, CONNS_FROM).forEach(b => makeConn(n.id, b.id));
    };

    const removeNeuron = (nId: number) => {
      const n = nMap.get(nId);
      if (!n || n.removing) return;
      n.removing = true; n.tgt = 0;
      conns.forEach(c => { if (c.from === nId || c.to === nId) { c.removing = true; c.tgt = 0; } });
      recalcY(n.layer);
    };

    const triggerMutation = () => {
      const canAdd = byLayer.map((_, li) => li).filter(li => aliveIn(li).length < MAX_N);
      const canRem = byLayer.map((_, li) => li).filter(li => aliveIn(li).length > MIN_N);
      if (!canAdd.length && !canRem.length) return;

      const doAdd = canAdd.length > 0 && (canRem.length === 0 || Math.random() < 0.5);
      if (doAdd) {
        addNeuron(canAdd[Math.floor(Math.random() * canAdd.length)]);
      } else {
        const li = canRem[Math.floor(Math.random() * canRem.length)];
        const a = aliveIn(li);
        removeNeuron(a[Math.floor(Math.random() * a.length)].id);
      }
    };

    const triggerWeightBoost = () => {
      const vis = conns.filter(c => !c.removing && c.op > 0.55);
      if (!vis.length) return;
      const c = vis[Math.floor(Math.random() * vis.length)];
      c.weight = 3.0; c.wg = 1;
    };

    // ── runtime state ───────────────────────────────────────────────────
    let mouseX = -999, mouseY = -999;
    let aiThinking = false;
    let lastFrame = 0, raf = 0;
    let nextMut  = MUT_MIN + Math.random() * (MUT_MAX - MUT_MIN);
    let nextWb   = WB_MIN  + Math.random() * (WB_MAX  - WB_MIN);
    let nextPulse = 500;

    const spawnPulse = () => {
      const eligible = conns.filter(c => !c.removing && c.op > 0.55);
      if (!eligible.length) return;
      const c = eligible[Math.floor(Math.random() * eligible.length)];
      pulses.push({ cid: c.id, t: 0, spd: 0.006 + Math.random() * 0.005 });
    };

    // ── main loop ───────────────────────────────────────────────────────
    const loop = (ts: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      const elapsed = ts - lastFrame;
      if (elapsed < FRAME_MS) return;
      const dt = Math.min(elapsed, 80);
      lastFrame = ts;

      const spd = aiThinking ? 2.2 : 1;
      ctx.clearRect(0, 0, w, h);

      // Mutation timers
      nextMut -= dt;
      if (nextMut <= 0) {
        triggerMutation();
        nextMut = MUT_MIN + Math.random() * (MUT_MAX - MUT_MIN);
      }
      nextWb -= dt;
      if (nextWb <= 0) {
        triggerWeightBoost();
        nextWb = WB_MIN + Math.random() * (WB_MAX - WB_MIN);
      }

      // Update neurons — spring toward base, lerp opacity
      for (const n of neurons) {
        n.vx += (n.baseX - n.x) * SPRING_K;
        n.vy += (n.baseY - n.y) * SPRING_K;
        n.vx *= DAMPING; n.vy *= DAMPING;
        n.x += n.vx * spd; n.y += n.vy * spd;
        n.op = lerp(n.op, n.tgt, LERP_RATE);
        n.glow = Math.max(0, n.glow - 0.012);
        if (Math.hypot(n.x - mouseX, n.y - mouseY) < 110)
          n.glow = Math.min(1, n.glow + 0.06);
      }

      // Update connections
      for (const c of conns) {
        c.op     = lerp(c.op, c.tgt, LERP_RATE);
        c.weight = lerp(c.weight, 1, 0.022);
        c.wg     = lerp(c.wg,    0, 0.028);
      }

      // Cleanup faded-out objects
      for (let i = neurons.length - 1; i >= 0; i--) {
        const n = neurons[i];
        if (n.removing && n.op < 0.012) {
          byLayer[n.layer] = byLayer[n.layer].filter(id => id !== n.id);
          nMap.delete(n.id); neurons.splice(i, 1);
        }
      }
      conns = conns.filter(c => !(c.removing && c.op < 0.012));

      // Draw connections
      for (const c of conns) {
        if (c.op < 0.01) continue;
        const a = nMap.get(c.from), b = nMap.get(c.to);
        if (!a || !b) continue;

        const glowBoost = (a.glow + b.glow) * 0.08;
        const baseA = 0.10 + glowBoost + c.wg * 0.14 + (aiThinking ? 0.04 : 0);
        ctx.strokeStyle = gold(Math.min(0.27, baseA) * c.op);
        ctx.lineWidth   = (0.4 + (c.weight - 1) * 0.5 + c.wg * 0.7) * Math.min(1, c.op * 2);
        quadCurve(ctx, a.x, a.y, b.x, b.y, c.cd);
      }

      // Draw neurons — scale tied to opacity for scale-in/out effect
      for (const n of neurons) {
        if (n.op < 0.01) continue;
        const alpha = Math.min(0.30, (0.20 + n.glow * 0.5 + (aiThinking ? 0.07 : 0)) * n.op);
        const rad   = n.r * (1 + n.glow * 0.4) * n.op;   // scales to 0 as it dies

        if (n.glow > 0.05) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, rad * 3.5, 0, Math.PI * 2);
          ctx.fillStyle = gold(n.glow * 0.055 * n.op);
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, Math.max(0.1, rad), 0, Math.PI * 2);
        ctx.fillStyle = gold(alpha);
        ctx.fill();
      }

      // Signal pulses — 2-4 concurrent, left-to-right
      nextPulse -= dt * spd;
      if (nextPulse <= 0) {
        if (pulses.length < (aiThinking ? 6 : 4)) spawnPulse();
        nextPulse = aiThinking ? 150 + Math.random() * 200 : 400 + Math.random() * 700;
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.spd * spd;
        if (p.t >= 1) { pulses.splice(i, 1); continue; }

        const c = conns.find(x => x.id === p.cid);
        if (!c || c.removing || c.op < 0.3) { pulses.splice(i, 1); continue; }
        const a = nMap.get(c.from), b = nMap.get(c.to);
        if (!a || !b) { pulses.splice(i, 1); continue; }

        const px = a.x + (b.x - a.x) * p.t;
        const py = a.y + (b.y - a.y) * p.t;

        if (p.t < 0.12) a.glow = Math.min(1, a.glow + 0.05);
        if (p.t > 0.88) b.glow = Math.min(1, b.glow + 0.05);

        ctx.beginPath();
        ctx.arc(px, py, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = gold(0.09);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = gold(0.92);
        ctx.fill();
      }
    };

    // ── events ──────────────────────────────────────────────────────────
    const onMove   = (e: MouseEvent) => { mouseX = e.clientX; mouseY = e.clientY; };
    const onAI     = (e: Event) => { aiThinking = (e as CustomEvent).detail?.active ?? false; };
    const onVis    = () => { if (!document.hidden) lastFrame = 0; };
    const onResize = () => resize();

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('ai-thinking', onAI);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVis);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('ai-thinking', onAI);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reduced]);

  // Always render canvas — static version for reduced-motion users
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 2 }}
    />
  );
}
