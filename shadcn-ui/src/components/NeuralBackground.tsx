import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

// Layer structure: 5 vertical columns, left → right like a real neural net diagram
const LAYER_X_FRACTIONS = [0.08, 0.26, 0.46, 0.66, 0.86];
const LAYER_COUNTS      = [5,    7,    9,    7,    5   ];
const Y_MARGIN          = 0.10;  // keep nodes off top/bottom edges
const MAX_DRIFT_X       = 14;    // px from base position
const MAX_DRIFT_Y       = 22;
const BASE_SPD          = 0.28;
const FPS               = 30;
const FRAME_MS          = 1000 / FPS;
const MAX_DPR           = 2;
const CONN_PER_NODE     = 3;
const R = 201, G = 169, B = 97; // gold #c9a961

type Node = {
  layer: number;
  baseX: number; baseY: number;
  x: number; y: number;
  vx: number; vy: number;
  r: number;
  glow: number;
};
type Conn = { from: number; to: number };
type Pulse = { conn: number; t: number; spd: number };

export default function NeuralBackground() {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduced) return;
    const cv = canvasRef.current;
    if (!cv) return;
    const cx = cv.getContext('2d');
    if (!cx) return;

    let w = 0, h = 0, dpr = 1;
    let nodes: Node[] = [];
    let conns: Conn[] = [];
    const pulses: Pulse[] = [];

    const buildNetwork = () => {
      nodes = [];
      conns = [];
      const byLayer: number[][] = LAYER_X_FRACTIONS.map(() => []);

      LAYER_X_FRACTIONS.forEach((lx, li) => {
        const count = LAYER_COUNTS[li];
        const bx = lx * w;
        const usableH = h * (1 - 2 * Y_MARGIN);
        const yStep = count > 1 ? usableH / (count - 1) : 0;
        const y0 = h * Y_MARGIN;

        for (let ni = 0; ni < count; ni++) {
          const by = y0 + ni * yStep;
          const idx = nodes.length;
          nodes.push({
            layer: li,
            baseX: bx, baseY: by,
            x: bx + (Math.random() - 0.5) * MAX_DRIFT_X,
            y: by + (Math.random() - 0.5) * MAX_DRIFT_Y,
            vx: (Math.random() - 0.5) * BASE_SPD,
            vy: (Math.random() - 0.5) * BASE_SPD,
            r: 1.8 + Math.random() * 1.4,
            glow: 0,
          });
          byLayer[li].push(idx);
        }
      });

      // Adjacent-layer connections only — visual flow from left to right
      for (let li = 0; li < LAYER_X_FRACTIONS.length - 1; li++) {
        const from = byLayer[li];
        const to   = byLayer[li + 1];
        from.forEach(fi => {
          const shuffled = [...to].sort(() => Math.random() - 0.5);
          shuffled.slice(0, CONN_PER_NODE).forEach(ti => conns.push({ from: fi, to: ti }));
        });
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width  = w * dpr;
      cv.height = h * dpr;
      cv.style.width  = w + 'px';
      cv.style.height = h + 'px';
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNetwork();
    };
    resize();

    let mouseX = -999, mouseY = -999;
    let aiThinking = false;
    let lastFrame = 0, raf = 0;
    let nextPulseIn = 500;

    const spawnPulse = () => {
      if (!conns.length) return;
      const ci = Math.floor(Math.random() * conns.length);
      pulses.push({ conn: ci, t: 0, spd: 0.007 + Math.random() * 0.005 });
    };

    const loop = (ts: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      const elapsed = ts - lastFrame;
      if (elapsed < FRAME_MS) return;
      const dt = Math.min(elapsed, 64);
      lastFrame = ts;

      const spd = aiThinking ? 2.5 : 1;
      cx.clearRect(0, 0, w, h);

      // Update nodes — drift within bounded box
      for (const n of nodes) {
        n.x += n.vx * spd;
        n.y += n.vy * spd;
        const dx = n.x - n.baseX;
        const dy = n.y - n.baseY;
        if (Math.abs(dx) > MAX_DRIFT_X) n.vx = -n.vx * 0.6 + (Math.random() - 0.5) * 0.1;
        if (Math.abs(dy) > MAX_DRIFT_Y) n.vy = -n.vy * 0.6 + (Math.random() - 0.5) * 0.1;
        n.glow = Math.max(0, n.glow - 0.014);
        if (Math.hypot(n.x - mouseX, n.y - mouseY) < 120) n.glow = Math.min(1, n.glow + 0.07);
      }

      // Draw connections (only adjacent-layer lines)
      for (const c of conns) {
        const a = nodes[c.from], b = nodes[c.to];
        const glowBoost = (a.glow + b.glow) * 0.09;
        const alpha = Math.min(0.22, 0.12 + glowBoost + (aiThinking ? 0.06 : 0));
        cx.beginPath();
        cx.moveTo(a.x, a.y);
        cx.lineTo(b.x, b.y);
        cx.strokeStyle = `rgba(${R},${G},${B},${alpha})`;
        cx.lineWidth = 0.45 + (a.glow + b.glow) * 0.2;
        cx.stroke();
      }

      // Draw nodes
      for (const n of nodes) {
        const alpha = 0.25 + n.glow * 0.52 + (aiThinking ? 0.1 : 0);
        const rad   = n.r * (1 + n.glow * 0.5);
        if (n.glow > 0.06) {
          cx.beginPath();
          cx.arc(n.x, n.y, rad * 3.5, 0, Math.PI * 2);
          cx.fillStyle = `rgba(${R},${G},${B},${n.glow * 0.06})`;
          cx.fill();
        }
        cx.beginPath();
        cx.arc(n.x, n.y, rad, 0, Math.PI * 2);
        cx.fillStyle = `rgba(${R},${G},${B},${alpha})`;
        cx.fill();
      }

      // Signal pulses — travel left-to-right along connections
      nextPulseIn -= dt * spd;
      if (nextPulseIn <= 0) {
        spawnPulse();
        nextPulseIn = aiThinking
          ? 100 + Math.random() * 150
          : 350 + Math.random() * 650;
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.spd * spd;
        if (p.t >= 1) { pulses.splice(i, 1); continue; }

        const c = conns[p.conn];
        const a = nodes[c.from], b = nodes[c.to];
        const px = a.x + (b.x - a.x) * p.t;
        const py = a.y + (b.y - a.y) * p.t;

        if (p.t < 0.15) a.glow = Math.min(1, a.glow + 0.06);
        if (p.t > 0.85) b.glow = Math.min(1, b.glow + 0.06);

        cx.beginPath();
        cx.arc(px, py, 6.5, 0, Math.PI * 2);
        cx.fillStyle = `rgba(${R},${G},${B},0.1)`;
        cx.fill();
        cx.beginPath();
        cx.arc(px, py, 2.4, 0, Math.PI * 2);
        cx.fillStyle = `rgba(${R},${G},${B},0.9)`;
        cx.fill();
      }
    };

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

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 2 }}
    />
  );
}
