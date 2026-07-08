import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import FadeInSection from './FadeInSection';

// ── shared constants ──────────────────────────────────────────────────────
const R = 201, G = 169, B = 97;
const MAX_DPR = 2;
const FPS = 30, FRAME_MS = 1000 / FPS;
const lrp = (a: number, b: number, t: number) => a + (b - a) * t;
const gold = (a: number) => `rgba(${R},${G},${B},${Math.max(0, Math.min(1, a))})`;

const LAYER_XF    = [0.10, 0.30, 0.50, 0.70, 0.90];
const INIT_COUNTS = [4, 6, 8, 6, 2];
const HIDDEN      = [1, 2, 3];
const MIN_H = 4, MAX_H = 9;
const Y_PAD = 0.10;
const MAX_PULSES = 15;
const P_SPD_LO = 1 / (0.9 * FPS);
const P_SPD_HI = 1 / (0.6 * FPS);
const GRID = 50; // decision-boundary resolution

type Shape = 'square' | 'circle' | 'output';
interface Nd { id: number; li: number; x: number; y: number; ty: number; r: number; shape: Shape; act: number; glow: number; bp: number; op: number; tgt: number; removing: boolean; }
interface Cn { id: number; from: number; to: number; lw: number; tlw: number; op: number; tgt: number; removing: boolean; }
interface Pu { cid: number; t: number; spd: number; }

let _uid = 0;
const uid = () => ++_uid;

function nodeY(count: number, i: number, h: number) {
  if (count === 1) return h * 0.5;
  return h * Y_PAD + (i / (count - 1)) * h * (1 - 2 * Y_PAD);
}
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

function renderBoundary(
  ctx: CanvasRenderingContext2D,
  w: number, h: number,
  noise: Float32Array,
  epoch: number
) {
  const amp  = Math.max(0, 1 - epoch / 100);
  const cw   = w / GRID, ch = h / GRID;
  for (let gy = 0; gy < GRID; gy++) {
    for (let gx = 0; gx < GRID; gx++) {
      const fx = (gx / (GRID - 1)) * 2 - 1;
      const fy = (gy / (GRID - 1)) * 2 - 1;
      const base  = Math.sin(fx * Math.PI) * Math.cos(fy * Math.PI * 0.8) - 0.12;
      const val   = base + noise[gy * GRID + gx] * amp;
      ctx.fillStyle = val > 0
        ? `rgba(${R},${G},${B},0.55)`
        : 'rgba(13,27,45,0.90)';
      ctx.fillRect(gx * cw, gy * ch, cw + 0.5, ch + 0.5);
    }
  }
}

// ── component ─────────────────────────────────────────────────────────────
export default function LiveNeuralDemo() {
  const reduced    = useReducedMotion();
  const netCvRef   = useRef<HTMLCanvasElement>(null);
  const outCvRef   = useRef<HTMLCanvasElement>(null);
  const noiseRef   = useRef<Float32Array | null>(null);
  const mountedRef = useRef(true);

  const [counts,  setCounts]  = useState(INIT_COUNTS.slice());
  const [caption, setCaption] = useState<string | null>(null);
  const [epoch,   setEpoch]   = useState(0);

  const loss = 0.05 + 0.75 * Math.exp(-epoch / 80);

  // pre-generate noise field once
  useEffect(() => {
    const f = new Float32Array(GRID * GRID);
    for (let i = 0; i < f.length; i++) f[i] = Math.random() * 2 - 1;
    noiseRef.current = f;
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  // epoch counter — 800 ms per step
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => { if (mountedRef.current) setEpoch(e => e + 1); }, 800);
    return () => clearInterval(id);
  }, [reduced]);

  // caption auto-clear
  useEffect(() => {
    if (!caption) return;
    const id = setTimeout(() => setCaption(null), 4000);
    return () => clearTimeout(id);
  }, [caption]);

  // decision boundary canvas — repaint when epoch changes
  useEffect(() => {
    const cv = outCvRef.current;
    if (!cv || !noiseRef.current) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    // use fixed 200×200 buffer; CSS stretches it to fill container
    if (cv.width !== 200) { cv.width = 200; cv.height = 200; }
    renderBoundary(ctx, 200, 200, noiseRef.current, epoch);
  }, [epoch]);

  // ── network canvas animation ──────────────────────────────────────────
  useEffect(() => {
    const cv = netCvRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0;
    const applySize = () => {
      const dpr  = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const rect = cv.getBoundingClientRect();
      w = rect.width; h = rect.height;
      cv.width  = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    // defer one frame so CSS layout is settled
    let initRaf = requestAnimationFrame(() => { applySize(); build(); raf = requestAnimationFrame(loop); });

    let nodes: Nd[] = [], conns: Cn[] = [], pulses: Pu[] = [];
    const nMap = new Map<number, Nd>(), cMap = new Map<number, Cn>();
    let byLayer: number[][] = [];

    const alive = (li: number) =>
      (byLayer[li] || []).map(id => nMap.get(id)!).filter(n => n && !n.removing);

    const recalcY = (li: number) => alive(li).forEach((n, i, a) => { n.ty = nodeY(a.length, i, h); });

    const mkConn = (fid: number, tid: number, visible = true) => {
      const tlw = 0.4 + Math.random() * 1.6;
      const c: Cn = { id: uid(), from: fid, to: tid, lw: visible ? tlw : 0, tlw, op: visible ? 1 : 0, tgt: 1, removing: false };
      conns.push(c); cMap.set(c.id, c);
    };

    const build = () => {
      nodes = []; conns = []; pulses = [];
      nMap.clear(); cMap.clear();
      byLayer = LAYER_XF.map(() => []);
      LAYER_XF.forEach((lx, li) => {
        const cnt   = INIT_COUNTS[li];
        const shape: Shape = li === 0 ? 'square' : li === 4 ? 'output' : 'circle';
        const r     = li === 4 ? 6.5 : li === 0 ? 4.5 : 5;
        for (let ni = 0; ni < cnt; ni++) {
          const y = nodeY(cnt, ni, h);
          const n: Nd = { id: uid(), li, x: lx * w, y, ty: y, r, shape, act: 0, glow: 0, bp: Math.random() * Math.PI * 2, op: 1, tgt: 1, removing: false };
          nodes.push(n); nMap.set(n.id, n); byLayer[li].push(n.id);
        }
      });
      for (let li = 0; li < 4; li++)
        byLayer[li].forEach(fid => byLayer[li + 1].forEach(tid => mkConn(fid, tid, true)));
    };

    const addNd = (li: number) => {
      if (alive(li).length >= MAX_H) return;
      const n: Nd = { id: uid(), li, x: LAYER_XF[li] * w, y: 0, ty: 0, r: 5, shape: 'circle', act: 0, glow: 0.5, bp: Math.random() * Math.PI * 2, op: 0, tgt: 1, removing: false };
      nodes.push(n); nMap.set(n.id, n); byLayer[li].push(n.id);
      recalcY(li); n.y = n.ty;
      if (li > 0) alive(li - 1).forEach(a => mkConn(a.id, n.id, false));
      if (li < 4) alive(li + 1).forEach(b => mkConn(n.id, b.id, false));
      if (mountedRef.current) {
        setCounts(LAYER_XF.map((_, i) => alive(i).length));
        setCaption(`+ Neuron added to Hidden Layer ${li} — network capacity grows`);
      }
    };

    const remNd = (nid: number) => {
      const n = nMap.get(nid); if (!n || n.removing) return;
      n.removing = true; n.tgt = 0;
      conns.forEach(c => { if (c.from === nid || c.to === nid) { c.removing = true; c.tgt = 0; } });
      recalcY(n.li);
      if (mountedRef.current) {
        setCounts(LAYER_XF.map((_, i) => alive(i).length));
        setCaption(`− Neuron pruned from Hidden Layer ${n.li} — boundary refines`);
      }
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

    const weightUpdate = () => {
      const vis = conns.filter(c => !c.removing && c.op > 0.5);
      [...vis].sort(() => Math.random() - 0.5).slice(0, 4 + Math.floor(Math.random() * 4))
        .forEach(c => { c.tlw = 0.4 + Math.random() * 1.6; });
    };

    let epochOn = false, epochLi = 0, epochT = 0;
    const EPOCH_LAG = 280;
    const triggerEpoch = () => { epochOn = true; epochLi = -1; epochT = EPOCH_LAG; };

    let mouseX = -9e4, mouseY = -9e4;
    let lastNow = 0, raf = 0;
    let tMut = 10000 + Math.random() * 5000;
    let tWU  =  1000 + Math.random() * 1000;
    let tEpo =  8000 + Math.random() * 2000;
    let tPul =  150;

    const spawnPulse = () => {
      if (pulses.length >= MAX_PULSES) return;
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
      const dt = Math.min(elapsed, 80);
      lastNow = now;

      ctx.clearRect(0, 0, w, h);

      tMut -= dt; if (tMut <= 0) { mutate();       tMut = 10000 + Math.random() * 5000; }
      tWU  -= dt; if (tWU  <= 0) { weightUpdate(); tWU  =  1000 + Math.random() * 1000; }
      tEpo -= dt; if (tEpo <= 0) { triggerEpoch(); tEpo =  8000 + Math.random() * 2000; }

      if (epochOn) {
        epochT += dt;
        if (epochT >= EPOCH_LAG) {
          epochT = 0; epochLi++;
          if (epochLi >= 5) { epochOn = false; }
          else {
            alive(epochLi).forEach(n => { n.act = 1; n.glow = 0.9; });
            conns.filter(c => !c.removing && c.op > 0.5 && nMap.get(c.from)?.li === epochLi)
              .slice(0, 20)
              .forEach(c => { if (pulses.length < MAX_PULSES * 2) pulses.push({ cid: c.id, t: 0, spd: (P_SPD_LO + P_SPD_HI) / 2 }); });
          }
        }
      }

      tPul -= dt;
      if (tPul <= 0) { spawnPulse(); spawnPulse(); tPul = 85 + Math.random() * 80; }

      for (const n of nodes) {
        n.op  = lrp(n.op, n.tgt, 0.05);
        n.y   = lrp(n.y, n.ty,  0.04);
        n.act  = Math.max(0, n.act  - 0.04);
        n.glow = Math.max(0, n.glow - 0.018);
        if (Math.hypot(n.x - mouseX, n.y - mouseY) < 70) n.glow = Math.min(1, n.glow + 0.10);
      }
      for (const c of conns) { c.op = lrp(c.op, c.tgt, 0.05); c.lw = lrp(c.lw, c.tlw, 0.10); }

      for (let i = nodes.length - 1; i >= 0; i--) {
        const n = nodes[i];
        if (n.removing && n.op < 0.01) { byLayer[n.li] = byLayer[n.li].filter(id => id !== n.id); nMap.delete(n.id); nodes.splice(i, 1); }
      }
      for (let i = conns.length - 1; i >= 0; i--) {
        const c = conns[i];
        if (c.removing && c.op < 0.01) { cMap.delete(c.id); conns.splice(i, 1); }
      }

      // connections — higher opacity than ambient background
      for (const c of conns) {
        if (c.op < 0.01) continue;
        const a = nMap.get(c.from), b = nMap.get(c.to);
        if (!a || !b) continue;
        const boost = (a.act + b.act) * 0.10 + (a.glow + b.glow) * 0.04;
        ctx.strokeStyle = gold(Math.min(0.65, (0.18 + (c.lw / 2) * 0.44 + boost) * c.op));
        ctx.lineWidth   = c.lw * Math.min(1, c.op * 2);
        drawBez(ctx, a.x, a.y, b.x, b.y);
      }

      // nodes
      const nowS = now * 0.001;
      for (const n of nodes) {
        if (n.op < 0.01) continue;
        const breath = 1 + Math.sin(nowS * 0.7 + n.bp) * 0.02;
        const r = n.r * breath;
        if (n.act > 0.05 || n.glow > 0.08) {
          const gr = r * (2.5 + n.act * 3);
          const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, gr);
          grad.addColorStop(0, gold((n.act * 0.55 + n.glow * 0.28) * n.op));
          grad.addColorStop(1, gold(0));
          ctx.beginPath(); ctx.arc(n.x, n.y, gr, 0, Math.PI * 2);
          ctx.fillStyle = grad; ctx.fill();
        }
        const fa = Math.min(0.95, (0.55 + n.act * 0.40 + n.glow * 0.20) * n.op);
        ctx.fillStyle = gold(fa); ctx.strokeStyle = gold(Math.min(1, fa + 0.18)); ctx.lineWidth = 1;
        if (n.shape === 'square') { rrect(ctx, n.x, n.y, r * 1.3, 3); ctx.fill(); ctx.stroke(); }
        else { ctx.beginPath(); ctx.arc(n.x, n.y, Math.max(0.5, r), 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      }

      // pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.spd;
        if (p.t >= 1) { pulses.splice(i, 1); continue; }
        const c = cMap.get(p.cid);
        if (!c || c.removing || c.op < 0.3) { pulses.splice(i, 1); continue; }
        const a = nMap.get(c.from), b = nMap.get(c.to);
        if (!a || !b) { pulses.splice(i, 1); continue; }
        const { px, py } = bezPt(a.x, a.y, b.x, b.y, p.t);
        if (p.t < 0.12) a.act = Math.min(1, a.act + 0.07);
        if (p.t > 0.88) b.act = Math.min(1, b.act + 0.07);
        ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fillStyle = gold(0.15); ctx.fill();
        ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2); ctx.fillStyle = gold(0.95); ctx.fill();
      }
    };

    const onMov = (e: MouseEvent) => { const r = cv.getBoundingClientRect(); mouseX = e.clientX - r.left; mouseY = e.clientY - r.top; };
    const onVis = () => { if (!document.hidden) lastNow = 0; };
    const onRes = () => { applySize(); build(); };
    cv.addEventListener('mousemove', onMov, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', onRes);

    return () => {
      cancelAnimationFrame(initRaf);
      cancelAnimationFrame(raf);
      cv.removeEventListener('mousemove', onMov);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', onRes);
    };
  }, []);   // eslint-disable-line react-hooks/exhaustive-deps

  // ── render ────────────────────────────────────────────────────────────
  const labelStyle = { color: 'rgba(201,169,97,0.60)' } as const;
  const dimStyle   = { color: 'rgba(201,169,97,0.38)' } as const;

  return (
    <section id="neural-demo" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <FadeInSection>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold font-serif text-[#c9a961] mb-2">
              How Neural Networks Learn
            </h2>
            <p className="text-sm" style={dimStyle}>
              A live simulation of the architecture powering our AI solutions
            </p>
          </div>
        </FadeInSection>

        <FadeInSection delay={100}>
          <div className="rounded-2xl overflow-hidden border border-[#c9a961]/20 bg-[#0a1628]/80 backdrop-blur-sm">

            {/* ── top bar ─────────────────────────────────────────────── */}
            <div className="flex items-center gap-8 px-5 py-2.5 border-b border-[#c9a961]/15 bg-[#0d1b2d]/60">
              <span className="text-[10px] tracking-widest uppercase" style={labelStyle}>
                Epoch&nbsp;
                <span className="text-[#c9a961] font-bold text-xs">{epoch.toLocaleString()}</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase" style={labelStyle}>
                Loss&nbsp;
                <span className="text-[#c9a961] font-bold text-xs">{loss.toFixed(3)}</span>
              </span>
              <span className="ml-auto text-[10px] italic" style={dimStyle}>Training in progress…</span>
            </div>

            {/* ── main body ────────────────────────────────────────────── */}
            <div className="flex flex-col lg:flex-row">

              {/* left: network + labels */}
              <div className="flex-1 min-w-0 flex flex-col">

                {/* column header labels */}
                <div className="relative h-9 shrink-0">
                  {LAYER_XF.map((xf, li) => (
                    <div
                      key={li}
                      className="absolute top-2 -translate-x-1/2 text-center"
                      style={{ left: `${xf * 100}%` }}
                    >
                      <div className="text-[9px] tracking-widest uppercase font-medium whitespace-nowrap" style={labelStyle}>
                        {li === 0 ? 'INPUT' : li === 4 ? 'OUTPUT' : `HIDDEN LAYER ${li}`}
                      </div>
                      {li >= 1 && li <= 3 && (
                        <div className="text-[8px] mt-0.5 tabular-nums" style={dimStyle}>
                          {counts[li]} neurons
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* canvas */}
                <canvas
                  ref={netCvRef}
                  className="w-full block"
                  style={{ height: 260 }}
                />

                {/* evolution caption + legend */}
                <div className="px-4 py-2 flex items-center justify-between min-h-[2rem]">
                  <AnimatePresence mode="wait">
                    {caption && (
                      <motion.span
                        key={caption}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-[10px] tracking-wide"
                        style={{ color: 'rgba(201,169,97,0.78)' }}
                      >
                        {caption}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <span className="text-[8px] tracking-widest uppercase ml-auto" style={dimStyle}>
                    Line thickness = connection weight
                  </span>
                </div>
              </div>

              {/* right: decision-boundary output panel */}
              <div className="lg:w-56 xl:w-64 border-t lg:border-t-0 lg:border-l border-[#c9a961]/15 flex flex-col shrink-0">
                <div className="px-4 py-3 border-b border-[#c9a961]/10">
                  <div className="text-[9px] tracking-widest uppercase font-semibold" style={labelStyle}>
                    Model Output — decision boundary
                  </div>
                  <div className="text-[8px] mt-1.5 leading-relaxed" style={dimStyle}>
                    Gold&thinsp;/&thinsp;blue = what the network predicts for each input region
                  </div>
                </div>
                <div className="flex-1 relative overflow-hidden" style={{ minHeight: 180 }}>
                  <canvas
                    ref={outCvRef}
                    style={{ display: 'block', width: '100%', height: '100%', imageRendering: 'pixelated' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
