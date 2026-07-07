import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const NODE_COUNT = 40;
const MAX_DIST = 175;
const BASE_SPEED = 0.28;
const FPS = 30;
const FRAME_MS = 1000 / FPS;
const MAX_DPR = 2;
const R = 201, G = 169, B = 97; // #c9a961

type N = { x: number; y: number; vx: number; vy: number; r: number; glow: number };
type Pulse = { a: number; b: number; t: number; spd: number };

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
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      cv.style.width = w + 'px';
      cv.style.height = h + 'px';
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Initialise nodes
    const nodes: N[] = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      r: Math.random() * 1.5 + 1.5,
      glow: 0,
    }));
    const pulses: Pulse[] = [];

    let mouseX = -999, mouseY = -999;
    let hoveredCardCx = -999, hoveredCardCy = -999;
    let scrollGlow = 0, scrollDir = 1;
    let aiThinking = false;
    let lastY = window.scrollY;
    let lastFrame = 0, raf = 0;
    let nextPulse = 1500;

    const spawnPulse = () => {
      const a = Math.floor(Math.random() * NODE_COUNT);
      const pool = nodes
        .map((n, i) => ({ i, d: Math.hypot(n.x - nodes[a].x, n.y - nodes[a].y) }))
        .filter(({ i, d }) => i !== a && d < MAX_DIST);
      if (!pool.length) return;
      const { i: b } = pool[Math.floor(Math.random() * Math.min(4, pool.length))];
      pulses.push({ a, b, t: 0, spd: 0.006 + Math.random() * 0.004 });
    };

    const loop = (ts: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      if (ts - lastFrame < FRAME_MS) return;
      lastFrame = ts;

      const spd = aiThinking ? 3 : 1;
      cx.clearRect(0, 0, w, h);

      // Update nodes
      for (const n of nodes) {
        n.x += n.vx * BASE_SPEED * spd;
        n.y += n.vy * BASE_SPEED * spd;
        if (n.x < 0) { n.x = 0; n.vx = Math.abs(n.vx) || 0.3; }
        if (n.x > w) { n.x = w; n.vx = -(Math.abs(n.vx) || 0.3); }
        if (n.y < 0) { n.y = 0; n.vy = Math.abs(n.vy) || 0.3; }
        if (n.y > h) { n.y = h; n.vy = -(Math.abs(n.vy) || 0.3); }
        n.glow = Math.max(0, n.glow - 0.018);

        // Mouse proximity
        if (Math.hypot(n.x - mouseX, n.y - mouseY) < 130)
          n.glow = Math.min(1, n.glow + 0.08);

        // Scroll direction boost
        if (scrollGlow > 0) {
          const inDir = scrollDir > 0 ? n.y > h * 0.5 : n.y < h * 0.5;
          if (inDir) n.glow = Math.min(1, n.glow + scrollGlow * 0.25);
        }

        // Luxury-card hover
        if (hoveredCardCx > 0 && Math.hypot(n.x - hoveredCardCx, n.y - hoveredCardCy) < 210)
          n.glow = Math.min(1, n.glow + 0.12);
      }
      scrollGlow = Math.max(0, scrollGlow - 0.04);

      // Draw connections
      for (let i = 0; i < NODE_COUNT; i++) {
        for (let j = i + 1; j < NODE_COUNT; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d >= MAX_DIST) continue;
          const base = 1 - d / MAX_DIST;
          const extra = (nodes[i].glow + nodes[j].glow) * 0.1 + (aiThinking ? base * 0.08 : 0);
          const alpha = Math.min(0.25, base * 0.18 + extra);
          cx.beginPath();
          cx.moveTo(nodes[i].x, nodes[i].y);
          cx.lineTo(nodes[j].x, nodes[j].y);
          cx.strokeStyle = `rgba(${R},${G},${B},${alpha})`;
          cx.lineWidth = 0.5 + (nodes[i].glow + nodes[j].glow) * 0.3;
          cx.stroke();
        }
      }

      // Draw nodes
      for (const n of nodes) {
        const alpha = 0.3 + n.glow * 0.55 + (aiThinking ? 0.12 : 0);
        const rad = n.r * (1 + n.glow * 0.6);
        if (n.glow > 0.05) {
          cx.beginPath();
          cx.arc(n.x, n.y, rad * 3, 0, Math.PI * 2);
          cx.fillStyle = `rgba(${R},${G},${B},${n.glow * 0.07})`;
          cx.fill();
        }
        cx.beginPath();
        cx.arc(n.x, n.y, rad, 0, Math.PI * 2);
        cx.fillStyle = `rgba(${R},${G},${B},${alpha})`;
        cx.fill();
      }

      // Pulses
      nextPulse -= FRAME_MS * spd;
      if (nextPulse <= 0) {
        spawnPulse();
        nextPulse = aiThinking ? 250 + Math.random() * 250 : 1200 + Math.random() * 1800;
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.spd * spd;
        if (p.t >= 1) { pulses.splice(i, 1); continue; }
        const na = nodes[p.a], nb = nodes[p.b];
        const px = na.x + (nb.x - na.x) * p.t;
        const py = na.y + (nb.y - na.y) * p.t;
        na.glow = Math.min(1, na.glow + 0.04);
        nb.glow = Math.min(1, nb.glow + 0.04);
        cx.beginPath();
        cx.arc(px, py, 2.5, 0, Math.PI * 2);
        cx.fillStyle = `rgba(${R},${G},${B},0.85)`;
        cx.fill();
        cx.beginPath();
        cx.arc(px, py, 5.5, 0, Math.PI * 2);
        cx.fillStyle = `rgba(${R},${G},${B},0.15)`;
        cx.fill();
      }
    };

    const onScroll = () => {
      const sy = window.scrollY;
      scrollDir = sy > lastY ? 1 : -1;
      scrollGlow = Math.min(1, scrollGlow + 0.5);
      lastY = sy;
    };
    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX; mouseY = e.clientY;
      const card = (e.target as HTMLElement).closest?.('.luxury-card') as HTMLElement | null;
      if (card) {
        const r = card.getBoundingClientRect();
        hoveredCardCx = r.left + r.width / 2;
        hoveredCardCy = r.top + r.height / 2;
      } else {
        hoveredCardCx = -999; hoveredCardCy = -999;
      }
    };
    const onAi = (e: Event) => { aiThinking = (e as CustomEvent).detail?.active ?? false; };
    const onVis = () => { if (!document.hidden) { lastFrame = 0; } };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('ai-thinking', onAi);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVis);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('ai-thinking', onAi);
      window.removeEventListener('resize', resize);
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
