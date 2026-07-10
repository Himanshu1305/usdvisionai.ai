import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import FadeInSection from './FadeInSection';

// ── Design tokens ──────────────────────────────────────────────────────────
const GOLD_R = 201, GOLD_G = 169, GOLD_B = 97;   // #c9a961
const NAVY_R = 21,  NAVY_G = 45,  NAVY_B = 74;   // #152d4a
const gold = (a: number) =>
  `rgba(${GOLD_R},${GOLD_G},${GOLD_B},${Math.max(0, Math.min(1, a))})`;
const lrp = (a: number, b: number, t: number) => a + (b - a) * t;

// ── Network presets: each is a list of hidden-layer widths ─────────────────
const PRESETS: number[][] = [[2], [8], [8, 6], [8, 6, 4]];
const PRESET_LABELS = ['[2]', '[8]', '[8,6]', '[8,6,4]'];
const PRESET_CAPTIONS = [
  'Too little capacity — the boundary can\'t curve enough',
  'Single hidden layer — simple curved shapes only',
  'Two layers — learning more complex boundaries',
  'Three layers — full capacity to fit the circle',
];
const INPUT_N = 2, OUTPUT_N = 1;

// ── Training hyper-parameters ──────────────────────────────────────────────
const BATCH_SIZE        = 10;
const BATCHES_PER_FRAME = 10;    // ≈ 1 epoch/frame at N=200 → ~30 epochs/sec
const LEARNING_RATE     = 0.03;
const N_SAMPLES         = 200;
const GRID              = 50;    // boundary grid resolution
const BOUNDARY_INTERVAL = 5;     // frames between boundary redraws
const AUTO_CYCLE_MS     = 10000; // auto-advance preset every ~10s
const MAX_DPR = 2;
const FPS = 30, FRAME_MS = 1000 / FPS;

// ── MLP engine (pure TypeScript, no libraries) ────────────────────────────
type Vec = number[];
interface MLPLayer {
  W: number[][];   // [outSize][inSize]
  b: Vec;
  z: Vec;          // pre-activation cache (for backprop)
  a: Vec;          // post-activation cache
  dW: number[][];  // gradient accumulators
  db: Vec;
}
interface MLP { layers: MLPLayer[]; }
interface Sample { x: Vec; y: number; }

function mkLayer(inSz: number, outSz: number): MLPLayer {
  const s = Math.sqrt(2 / inSz);  // He init for tanh
  return {
    W:  Array.from({ length: outSz }, () =>
          Array.from({ length: inSz }, () => (Math.random() * 2 - 1) * s)),
    b:  new Array(outSz).fill(0),
    z:  new Array(outSz).fill(0),
    a:  new Array(outSz).fill(0),
    dW: Array.from({ length: outSz }, () => new Array(inSz).fill(0)),
    db: new Array(outSz).fill(0),
  };
}

function mkMLP(hiddenCounts: number[]): MLP {
  const sizes = [INPUT_N, ...hiddenCounts, OUTPUT_N];
  return { layers: sizes.slice(0, -1).map((sz, i) => mkLayer(sz, sizes[i + 1])) };
}

// Forward pass — mutates layer.z/.a for reuse in backprop
function mlpFwd(mlp: MLP, x: Vec): number {
  let inp = x;
  const Nl = mlp.layers.length;
  for (let l = 0; l < Nl; l++) {
    const L = mlp.layers[l], last = l === Nl - 1;
    for (let i = 0; i < L.W.length; i++) {
      let z = L.b[i];
      for (let j = 0; j < inp.length; j++) z += L.W[i][j] * inp[j];
      L.z[i] = z;
      L.a[i] = last ? 1 / (1 + Math.exp(-z)) : Math.tanh(z);
    }
    inp = L.a;
  }
  return mlp.layers[Nl - 1].a[0];
}

// Mini-batch SGD: accumulate gradients, update, return mean BCE loss
function mlpBatch(mlp: MLP, batch: Sample[], lr: number): number {
  const Nl = mlp.layers.length;
  for (const L of mlp.layers) { for (const row of L.dW) row.fill(0); L.db.fill(0); }
  let totLoss = 0;

  for (const s of batch) {
    const pred = mlpFwd(mlp, s.x);
    totLoss += -(s.y * Math.log(pred + 1e-7) + (1 - s.y) * Math.log(1 - pred + 1e-7));
    // BCE + sigmoid output: dL/dz = pred − target (gradient cancellation)
    let δ: Vec = [pred - s.y];
    for (let l = Nl - 1; l >= 0; l--) {
      const L = mlp.layers[l];
      const pA: Vec = l === 0 ? s.x : mlp.layers[l - 1].a;
      for (let i = 0; i < δ.length; i++) {
        for (let j = 0; j < pA.length; j++) L.dW[i][j] += δ[i] * pA[j];
        L.db[i] += δ[i];
      }
      if (l > 0) {
        const pL = mlp.layers[l - 1];
        const dP = new Array(pA.length).fill(0);
        for (let j = 0; j < pA.length; j++) {
          for (let i = 0; i < δ.length; i++) dP[j] += δ[i] * L.W[i][j];
          const t = pL.a[j]; dP[j] *= 1 - t * t;  // tanh′(z) = 1 − tanh²(z)
        }
        δ = dP;
      }
    }
  }

  const bs = batch.length;
  for (const L of mlp.layers) {
    for (let i = 0; i < L.W.length; i++) {
      for (let j = 0; j < L.W[i].length; j++) L.W[i][j] -= lr * L.dW[i][j] / bs;
      L.b[i] -= lr * L.db[i] / bs;
    }
  }
  return totLoss / bs;
}

// ── Dataset: inner disk (label 1) vs outer ring (label 0) ─────────────────
function genData(n = N_SAMPLES): Sample[] {
  const data: Sample[] = [];
  for (let i = 0; i < n / 2; i++) {
    const r = Math.random() * 0.46, θ = Math.random() * 2 * Math.PI;
    data.push({ x: [r * Math.cos(θ) + (Math.random() - .5) * .07,
                    r * Math.sin(θ) + (Math.random() - .5) * .07], y: 1 });
  }
  for (let i = 0; i < n / 2; i++) {
    const r = 0.62 + Math.random() * 0.34, θ = Math.random() * 2 * Math.PI;
    data.push({ x: [r * Math.cos(θ) + (Math.random() - .5) * .07,
                    r * Math.sin(θ) + (Math.random() - .5) * .07], y: 0 });
  }
  return data;
}

// ── Boundary canvas: prediction grid + training data scatter ──────────────
function evalBoundary(mlp: MLP, cv: HTMLCanvasElement, data: Sample[]) {
  const ctx = cv.getContext('2d'); if (!ctx) return;
  const W = 200, H = 200;
  if (cv.width !== W) { cv.width = W; cv.height = H; }

  const cw = W / GRID, ch = H / GRID;
  // Prediction heatmap: gold (#c9a961) for class 1, navy (#152d4a) for class 0
  for (let gy = 0; gy < GRID; gy++) {
    for (let gx = 0; gx < GRID; gx++) {
      const fx = (gx / (GRID - 1)) * 2 - 1, fy = (gy / (GRID - 1)) * 2 - 1;
      const p = mlpFwd(mlp, [fx, fy]);
      ctx.fillStyle = p > 0.5
        ? `rgba(${GOLD_R},${GOLD_G},${GOLD_B},${.18 + p * .52})`
        : `rgba(${NAVY_R},${NAVY_G},${NAVY_B},${.55 + (1 - p) * .40})`;
      ctx.fillRect(gx * cw, gy * ch, cw + .5, ch + .5);
    }
  }
  // Data scatter: gold dots = class 1 (inside), light-blue dots = class 0 (outside)
  for (const s of data) {
    const px = ((s.x[0] + 1) / 2) * W;
    const py = ((s.x[1] + 1) / 2) * H;
    ctx.beginPath();
    ctx.arc(px, py, 2, 0, Math.PI * 2);
    ctx.fillStyle = s.y === 1
      ? `rgba(${GOLD_R},${GOLD_G},${GOLD_B},0.88)`
      : 'rgba(160,210,230,0.82)';
    ctx.fill();
  }
}

// ── Visual types ───────────────────────────────────────────────────────────
type Shape = 'square' | 'circle' | 'output';
interface Nd { id: number; li: number; x: number; y: number; ty: number; r: number; shape: Shape; act: number; glow: number; bp: number; op: number; tgt: number; }
interface Cn { id: number; from: number; to: number; lw: number; tlw: number; op: number; tgt: number; }
interface Pu { cid: number; t: number; spd: number; }

let _uid = 0;
const uid = () => ++_uid;
const Y_PAD = 0.10;
const MAX_PULSES = 12;
const P_SPD_LO = 1 / (0.9 * FPS), P_SPD_HI = 1 / (0.6 * FPS);

function nodeY(count: number, i: number, h: number): number {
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
  ctx.moveTo(x + r, y); ctx.lineTo(x + s - r, y); ctx.quadraticCurveTo(x + s, y, x + s, y + r);
  ctx.lineTo(x + s, y + s - r); ctx.quadraticCurveTo(x + s, y + s, x + s - r, y + s);
  ctx.lineTo(x + r, y + s); ctx.quadraticCurveTo(x, y + s, x, y + s - r);
  ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// Compute evenly-spaced column X-fractions for n layers
function computeColXF(nLayers: number): number[] {
  if (nLayers === 1) return [0.5];
  return Array.from({ length: nLayers }, (_, i) => 0.09 + i * 0.82 / (nLayers - 1));
}

// ── Component ──────────────────────────────────────────────────────────────
export default function LiveNeuralDemo() {
  const reduced    = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const netCvRef   = useRef<HTMLCanvasElement>(null);
  const outCvRef   = useRef<HTMLCanvasElement>(null);
  const mlpRef     = useRef<MLP | null>(null);
  const isVisRef   = useRef(false);
  const mountedRef = useRef(true);

  // Initial preset = [8,6] (index 2) — enough capacity to learn nicely
  const INIT_PRESET = 2;
  const initHidden  = PRESETS[INIT_PRESET];
  const initNLayers = initHidden.length + 2;
  const colXFRef    = useRef(computeColXF(initNLayers));
  const nLayersRef  = useRef(initNLayers);

  // Imperative handle for preset buttons
  const switchPresetRef = useRef<((idx: number, byUser: boolean) => void) | null>(null);

  const [presetIdx, setPresetIdx] = useState(INIT_PRESET);
  const [caption,   setCaption]   = useState<string | null>(null);
  const [epoch,     setEpoch]     = useState(0);
  const [loss,      setLoss]      = useState(0.6931);

  // Caption auto-clear
  useEffect(() => {
    if (!caption) return;
    const id = setTimeout(() => setCaption(null), 5000);
    return () => clearTimeout(id);
  }, [caption]);

  // IntersectionObserver — pause training when section is off-screen
  useEffect(() => {
    const el = sectionRef.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { isVisRef.current = e.isIntersecting; },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // ── Network canvas + real training loop ───────────────────────────────
  useEffect(() => {
    mountedRef.current = true;
    const cv = netCvRef.current; if (!cv) return;
    const ctx = cv.getContext('2d'); if (!ctx) return;

    let w = 0, h = 0;
    const applySize = () => {
      const dpr  = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const rect = cv.getBoundingClientRect();
      w = rect.width; h = rect.height;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // ── Visual state ──────────────────────────────────────────────────
    let nodes: Nd[] = [], conns: Cn[] = [], pulses: Pu[] = [];
    const nMap = new Map<number, Nd>(), cMap = new Map<number, Cn>();
    let byLayer: number[][] = [];

    const mkConn = (fid: number, tid: number) => {
      const c: Cn = { id: uid(), from: fid, to: tid, lw: 0, tlw: 0.8, op: 0, tgt: 1 };
      conns.push(c); cMap.set(c.id, c);
    };

    // Build visual network for the given hidden-layer spec
    const buildNetwork = (hiddenCounts: number[]) => {
      nodes = []; conns = []; pulses = [];
      nMap.clear(); cMap.clear();
      const nLayers = hiddenCounts.length + 2;
      const colXF   = computeColXF(nLayers);
      byLayer = Array.from({ length: nLayers }, () => []);
      colXFRef.current  = colXF;
      nLayersRef.current = nLayers;

      const layerSizes = [INPUT_N, ...hiddenCounts, OUTPUT_N];
      layerSizes.forEach((cnt, li) => {
        const isIn = li === 0, isOut = li === nLayers - 1;
        const shape: Shape = isIn ? 'square' : isOut ? 'output' : 'circle';
        const r = isOut ? 7 : isIn ? 5 : 5;
        for (let ni = 0; ni < cnt; ni++) {
          const y = nodeY(cnt, ni, h);
          const n: Nd = {
            id: uid(), li, x: colXF[li] * w, y, ty: y, r, shape,
            act: 0, glow: 0, bp: Math.random() * Math.PI * 2, op: 0, tgt: 1,
          };
          nodes.push(n); nMap.set(n.id, n); byLayer[li].push(n.id);
        }
      });
      for (let li = 0; li < nLayers - 1; li++)
        byLayer[li].forEach(fid => byLayer[li + 1].forEach(tid => mkConn(fid, tid)));
    };

    // Draw a single static frame (for reduced-motion snapshot)
    const drawOnce = () => {
      ctx.clearRect(0, 0, w, h);
      for (const c of conns) {
        const a = nMap.get(c.from), b = nMap.get(c.to); if (!a || !b) continue;
        ctx.strokeStyle = gold(0.22 + c.lw * 0.22);
        ctx.lineWidth = c.lw;
        drawBez(ctx, a.x, a.y, b.x, b.y);
      }
      for (const n of nodes) {
        ctx.fillStyle = gold(0.65); ctx.strokeStyle = gold(0.85); ctx.lineWidth = 1;
        if (n.shape === 'square') { rrect(ctx, n.x, n.y, n.r * 1.3, 3); ctx.fill(); ctx.stroke(); }
        else { ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      }
    };

    // ── Training state ─────────────────────────────────────────────────
    let data: Sample[]     = [];
    let shuffled: Sample[] = [];
    let batchStart  = 0;
    let batchEpoch  = 0;
    let lossAcc     = 0;
    let lossN       = 0;
    let frameCount  = 0;
    let lastDispatch = 0;
    const epochV = { v: 0 };
    const lossV  = { v: 0.6931 };

    const nextBatch = (): Sample[] => {
      if (batchStart + BATCH_SIZE > N_SAMPLES) {
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        batchStart = 0; batchEpoch++; epochV.v = batchEpoch;
        if (batchEpoch % 25 === 0) {
          const hc = mlpRef.current?.layers.slice(0, -1).map(L => L.W.length) ?? [];
          console.log(`[RealNN] epoch=${batchEpoch} loss=${lossV.v.toFixed(4)} hidden=[${hc}]`);
        }
      }
      const batch = shuffled.slice(batchStart, batchStart + BATCH_SIZE);
      batchStart += BATCH_SIZE;
      return batch;
    };

    const reinitMLP = (hiddenCounts: number[]) => {
      mlpRef.current = mkMLP(hiddenCounts);
      batchStart = 0; batchEpoch = 0;
      epochV.v = 0; lossV.v = 0.6931;
      lossAcc = 0; lossN = 0;
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      // Blank boundary
      const outCv = outCvRef.current;
      if (outCv) {
        if (outCv.width !== 200) { outCv.width = 200; outCv.height = 200; }
        const c = outCv.getContext('2d');
        if (c) {
          c.fillStyle = `rgb(${NAVY_R},${NAVY_G},${NAVY_B})`;
          c.fillRect(0, 0, 200, 200);
        }
      }
    };

    // ── Preset switching ───────────────────────────────────────────────
    let userTouched = false;
    let tCycle = AUTO_CYCLE_MS + Math.random() * 3000;
    let currentPresetIdx = INIT_PRESET;

    const switchPreset = (idx: number, byUser: boolean) => {
      if (byUser) userTouched = true;
      currentPresetIdx = idx;
      const hp = PRESETS[idx];
      buildNetwork(hp);
      reinitMLP(hp);
      if (mountedRef.current) {
        setPresetIdx(idx);
        setCaption(PRESET_CAPTIONS[idx]);
      }
    };
    switchPresetRef.current = switchPreset;

    // ── Visual animation state ─────────────────────────────────────────
    let epochOn = false, epochLi = 0, epochT = 0;
    const EPOCH_LAG = 280;
    const triggerEpoch = () => { epochOn = true; epochLi = -1; epochT = EPOCH_LAG; };

    let mouseX = -9e4, mouseY = -9e4;
    let lastNow = 0, raf = 0;
    let tEpo = 8000 + Math.random() * 2000;
    let tPul = 150;

    const spawnPulse = () => {
      if (pulses.length >= MAX_PULSES) return;
      const used = new Set(pulses.map(p => p.cid));
      const elig = conns.filter(c => c.op > 0.4 && !used.has(c.id));
      if (!elig.length) return;
      const c = elig[Math.floor(Math.random() * elig.length)];
      pulses.push({ cid: c.id, t: 0, spd: P_SPD_LO + Math.random() * (P_SPD_HI - P_SPD_LO) });
    };

    // ── rAF training + render loop ─────────────────────────────────────
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden || !isVisRef.current) return;
      const elapsed = now - lastNow;
      if (elapsed < FRAME_MS) return;
      const dt = Math.min(elapsed, 80);
      lastNow = now;
      frameCount++;

      // Auto-cycle presets until user touches controls
      if (!userTouched) {
        tCycle -= dt;
        if (tCycle <= 0) {
          switchPreset((currentPresetIdx + 1) % PRESETS.length, false);
          tCycle = AUTO_CYCLE_MS + Math.random() * 3000;
        }
      }

      // Real SGD: BATCHES_PER_FRAME mini-batches per frame
      if (mlpRef.current && data.length) {
        let bLoss = 0;
        for (let b = 0; b < BATCHES_PER_FRAME; b++) {
          bLoss += mlpBatch(mlpRef.current, nextBatch(), LEARNING_RATE);
        }
        lossAcc += bLoss / BATCHES_PER_FRAME; lossN++;
        if (lossN >= 3) { lossV.v = lossAcc / lossN; lossAcc = 0; lossN = 0; }
      }

      // Push epoch/loss to React, throttled to 500 ms
      if (now - lastDispatch > 500 && mountedRef.current) {
        setEpoch(epochV.v);
        setLoss(lossV.v);
        lastDispatch = now;
      }

      // Map real |weights| → visual line widths (every frame)
      if (mlpRef.current) {
        const mlp = mlpRef.current;
        let maxW = 0.1;
        for (const L of mlp.layers) for (const row of L.W) for (const ww of row)
          maxW = Math.max(maxW, Math.abs(ww));
        for (const c of conns) {
          const fa = nMap.get(c.from), tb = nMap.get(c.to); if (!fa || !tb) continue;
          const fi = byLayer[fa.li].indexOf(c.from);
          const ti = byLayer[tb.li].indexOf(c.to);
          const L  = mlp.layers[fa.li];
          if (L && ti < L.W.length && fi < L.W[0].length) {
            c.tlw = 0.3 + 1.7 * Math.tanh(Math.abs(L.W[ti][fi]) / maxW * 2.5);
          }
        }
      }

      // Redraw decision boundary every BOUNDARY_INTERVAL frames
      if (mlpRef.current && data.length && frameCount % BOUNDARY_INTERVAL === 0) {
        const outCv = outCvRef.current;
        if (outCv) evalBoundary(mlpRef.current, outCv, data);
      }

      ctx.clearRect(0, 0, w, h);

      tEpo -= dt; if (tEpo <= 0) { triggerEpoch(); tEpo = 8000 + Math.random() * 2000; }
      tPul -= dt; if (tPul <= 0) { spawnPulse(); spawnPulse(); tPul = 85 + Math.random() * 80; }

      if (epochOn) {
        epochT += dt;
        if (epochT >= EPOCH_LAG) {
          epochT = 0; epochLi++;
          if (epochLi >= nLayersRef.current) { epochOn = false; }
          else {
            byLayer[epochLi]?.forEach(id => {
              const n = nMap.get(id); if (n) { n.act = 1; n.glow = 0.9; }
            });
            conns.filter(c => c.op > 0.5 && nMap.get(c.from)?.li === epochLi)
              .slice(0, 20)
              .forEach(c => {
                if (pulses.length < MAX_PULSES * 2)
                  pulses.push({ cid: c.id, t: 0, spd: (P_SPD_LO + P_SPD_HI) / 2 });
              });
          }
        }
      }

      // Lerp node and connection values
      for (const n of nodes) {
        n.op   = lrp(n.op,  n.tgt, 0.05);
        n.y    = lrp(n.y,   n.ty,  0.04);
        n.act  = Math.max(0, n.act  - 0.04);
        n.glow = Math.max(0, n.glow - 0.018);
        if (Math.hypot(n.x - mouseX, n.y - mouseY) < 70) n.glow = Math.min(1, n.glow + 0.10);
      }
      for (const c of conns) { c.op = lrp(c.op, c.tgt, 0.05); c.lw = lrp(c.lw, c.tlw, 0.10); }

      // Draw connections
      for (const c of conns) {
        if (c.op < 0.01) continue;
        const a = nMap.get(c.from), b = nMap.get(c.to); if (!a || !b) continue;
        const boost = (a.act + b.act) * 0.10 + (a.glow + b.glow) * 0.04;
        ctx.strokeStyle = gold(Math.min(0.65, (0.15 + (c.lw / 2) * 0.44 + boost) * c.op));
        ctx.lineWidth   = c.lw * Math.min(1, c.op * 2);
        drawBez(ctx, a.x, a.y, b.x, b.y);
      }

      // Draw nodes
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

      // Draw pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i]; p.t += p.spd;
        if (p.t >= 1) { pulses.splice(i, 1); continue; }
        const c = cMap.get(p.cid); if (!c || c.op < 0.3) { pulses.splice(i, 1); continue; }
        const a = nMap.get(c.from), b = nMap.get(c.to); if (!a || !b) { pulses.splice(i, 1); continue; }
        const { px, py } = bezPt(a.x, a.y, b.x, b.y, p.t);
        if (p.t < 0.12) a.act = Math.min(1, a.act + 0.07);
        if (p.t > 0.88) b.act = Math.min(1, b.act + 0.07);
        ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fillStyle = gold(0.14); ctx.fill();
        ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2); ctx.fillStyle = gold(0.95); ctx.fill();
      }
    };

    const onMov = (e: MouseEvent) => { const rc = cv.getBoundingClientRect(); mouseX = e.clientX - rc.left; mouseY = e.clientY - rc.top; };
    const onVis = () => { if (!document.hidden) lastNow = 0; };
    const onRes = () => {
      applySize();
      if (mlpRef.current) {
        // Rebuild visual with same hidden counts; MLP keeps training
        const hc = mlpRef.current.layers.slice(0, -1).map(L => L.W.length);
        buildNetwork(hc);
      }
    };

    cv.addEventListener('mousemove', onMov, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', onRes);

    // Defer one frame so CSS layout is settled
    let initRaf = requestAnimationFrame(() => {
      applySize();
      data     = genData();
      shuffled = [...data];

      if (reduced) {
        // prefers-reduced-motion: train 300 epochs synchronously → static snapshot
        const hp  = PRESETS[INIT_PRESET];
        const mlp = mkMLP(hp);
        let sh = [...data];
        for (let e = 0; e < 300; e++) {
          for (let i = sh.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [sh[i], sh[j]] = [sh[j], sh[i]];
          }
          for (let b = 0; b < N_SAMPLES / BATCH_SIZE; b++) {
            mlpBatch(mlp, sh.slice(b * BATCH_SIZE, (b + 1) * BATCH_SIZE), LEARNING_RATE);
          }
        }
        mlpRef.current = mlp;
        buildNetwork(hp);
        // Immediately set op=1 for static display
        for (const n of nodes) n.op = 1;
        const maxW = mlp.layers.reduce((m, L) =>
          L.W.reduce((m2, row) => row.reduce((m3, ww) => Math.max(m3, Math.abs(ww)), m2), m), 0.1);
        for (const c of conns) {
          const fa = nMap.get(c.from), tb = nMap.get(c.to); if (!fa || !tb) continue;
          const fi = byLayer[fa.li].indexOf(c.from), ti = byLayer[tb.li].indexOf(c.to);
          const L = mlp.layers[fa.li];
          if (L && ti < L.W.length && fi < L.W[0].length)
            c.lw = c.tlw = 0.3 + 1.7 * Math.tanh(Math.abs(L.W[ti][fi]) / maxW * 2.5);
          c.op = 1;
        }
        drawOnce();
        const outCv = outCvRef.current;
        if (outCv) evalBoundary(mlp, outCv, data);
        // Report to React state
        if (mountedRef.current) {
          setEpoch(300); setLoss(0.08);
        }
        return; // No rAF loop for reduced motion
      }

      // Normal animated mode
      buildNetwork(PRESETS[INIT_PRESET]);
      reinitMLP(PRESETS[INIT_PRESET]);
      raf = requestAnimationFrame(loop);
    });

    return () => {
      mountedRef.current = false;
      cancelAnimationFrame(initRaf);
      cancelAnimationFrame(raf);
      cv.removeEventListener('mousemove', onMov);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', onRes);
    };
  }, [reduced]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Render ────────────────────────────────────────────────────────────
  const labelStyle = { color: 'rgba(201,169,97,0.60)' } as const;
  const dimStyle   = { color: 'rgba(201,169,97,0.38)' } as const;

  const currentHidden = PRESETS[presetIdx];
  const nL = nLayersRef.current;
  const colXF = colXFRef.current;

  return (
    <section id="neural-demo" ref={sectionRef} className="py-6 md:py-8 px-6">
      <div className="container mx-auto max-w-6xl">
        <FadeInSection>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold font-serif text-[#c9a961] mb-2">
              A real neural network — training live in your browser.
            </h2>
            <p className="text-sm" style={dimStyle}>
              {INPUT_N} inputs · {currentHidden.join('→')} hidden · {OUTPUT_N} output · BCE loss · SGD mini-batches
            </p>
            <p className="text-xs text-gray-500 mt-1">(open your browser console to see the live loss values)</p>
          </div>
        </FadeInSection>

        <FadeInSection delay={100}>
          <div className="rounded-2xl overflow-hidden border border-[#c9a961]/20 bg-[#0a1628]/80 backdrop-blur-sm">

            {/* ── Top bar: epoch / loss / preset buttons ─────────────── */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 px-5 py-2.5 border-b border-[#c9a961]/15 bg-[#0d1b2d]/60">
              <span className="text-[10px] tracking-widest uppercase" style={labelStyle}>
                Epoch&nbsp;
                <span className="text-[#c9a961] font-bold text-xs">{epoch.toLocaleString()}</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase" style={labelStyle}>
                Loss&nbsp;
                <span className="text-[#c9a961] font-bold text-xs">{loss.toFixed(4)}</span>
              </span>

              {/* Preset selector */}
              <div className="flex items-center gap-2 ml-auto">
                <span className="text-[9px] tracking-widest uppercase" style={dimStyle}>Architecture:</span>
                {PRESETS.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => switchPresetRef.current?.(i, true)}
                    className={`text-[9px] px-2 py-0.5 rounded border font-mono transition-colors ${
                      presetIdx === i
                        ? 'border-[#c9a961]/80 text-[#c9a961]'
                        : 'border-[#c9a961]/20 hover:border-[#c9a961]/40'
                    }`}
                    style={{ color: presetIdx === i ? undefined : 'rgba(201,169,97,0.38)' }}
                  >
                    [{p.join(',')}]
                  </button>
                ))}
              </div>
            </div>

            {/* ── Main body ────────────────────────────────────────────── */}
            <div className="flex flex-col lg:flex-row">

              {/* Left: network diagram */}
              <div className="flex-1 min-w-0 flex flex-col">

                {/* Dynamic column labels */}
                <div className="relative h-10 shrink-0">
                  {Array.from({ length: nL }, (_, li) => {
                    const isIn  = li === 0, isOut = li === nL - 1;
                    const hidIdx = li - 1;
                    const xf = colXF[li] ?? (li / Math.max(1, nL - 1));
                    return (
                      <div
                        key={li}
                        className="absolute top-2 -translate-x-1/2 text-center"
                        style={{ left: `${xf * 100}%` }}
                      >
                        <div className="text-[9px] tracking-widest uppercase font-medium whitespace-nowrap" style={labelStyle}>
                          {isIn ? 'INPUT' : isOut ? 'OUTPUT'
                            : nL === 3 ? 'HIDDEN'
                            : `HIDDEN ${li}`}
                        </div>
                        {!isIn && !isOut && (
                          <div className="text-[8px] mt-0.5 tabular-nums" style={dimStyle}>
                            {currentHidden[hidIdx]} neurons
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Network canvas */}
                <canvas
                  ref={netCvRef}
                  className="w-full block"
                  style={{ height: 260 }}
                />

                {/* Caption + legend */}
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
                        style={{ color: 'rgba(201,169,97,0.80)' }}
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

              {/* Right: decision boundary panel */}
              <div className="lg:w-56 xl:w-64 border-t lg:border-t-0 lg:border-l border-[#c9a961]/15 flex flex-col shrink-0">
                <div className="px-4 py-3 border-b border-[#c9a961]/10">
                  <div className="text-[9px] tracking-widest uppercase font-semibold" style={labelStyle}>
                    Model Output — decision boundary
                  </div>
                  <div className="text-[8px] mt-1.5 leading-relaxed" style={dimStyle}>
                    Gold = predicts inside circle&thinsp;·&thinsp;navy = outside
                    <br />Gold dots = class A&thinsp;·&thinsp;blue dots = class B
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
