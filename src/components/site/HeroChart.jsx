import React, { useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { gsap, useGSAP } from '../../lib/gsap.js';

/*
 * Grafik regresi linear yang benar-benar menghitung dirinya sendiri.
 * Titik bisa digeser; garis (kuadrat terkecil), R², dan persamaan dihitung ulang.
 */

const W = 440;
const H = 310;
const PAD = { l: 48, r: 16, t: 16, b: 46 };
const X_MAX = 10;
const Y_MAX = 100;

const sx = (x) => PAD.l + (x / X_MAX) * (W - PAD.l - PAD.r);
const sy = (y) => H - PAD.b - (y / Y_MAX) * (H - PAD.t - PAD.b);
const ix = (px) => ((px - PAD.l) / (W - PAD.l - PAD.r)) * X_MAX;
const iy = (py) => ((H - PAD.b - py) / (H - PAD.t - PAD.b)) * Y_MAX;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makePoints() {
  const rand = mulberry32(2026);
  const gauss = () => {
    let u = 0;
    let v = 0;
    while (u === 0) u = rand();
    while (v === 0) v = rand();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  const n = 38;
  return Array.from({ length: n }, (_, i) => {
    const x = clamp(0.5 + (i / (n - 1)) * 9 + (rand() - 0.5) * 0.7, 0, X_MAX);
    const y = clamp(34 + 5.4 * x + gauss() * 7, 3, 97);
    return { id: i, x, y };
  });
}

const INITIAL_POINTS = makePoints();

function leastSquares(points) {
  const n = points.length;
  const mx = points.reduce((s, p) => s + p.x, 0) / n;
  const my = points.reduce((s, p) => s + p.y, 0) / n;
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (const p of points) {
    sxy += (p.x - mx) * (p.y - my);
    sxx += (p.x - mx) ** 2;
    syy += (p.y - my) ** 2;
  }
  const slope = sxx === 0 ? 0 : sxy / sxx;
  const intercept = my - slope * mx;
  const ssRes = points.reduce((s, p) => s + (p.y - (slope * p.x + intercept)) ** 2, 0);
  const r2 = syy === 0 ? 0 : 1 - ssRes / syy;
  return { slope, intercept, r2 };
}

/** Potong garis agar tetap di dalam area grafik. */
function lineEnds({ slope, intercept }) {
  let lo = 0;
  let hi = X_MAX;
  if (slope !== 0) {
    const xa = (0 - intercept) / slope;
    const xb = (Y_MAX - intercept) / slope;
    lo = Math.max(0, Math.min(xa, xb));
    hi = Math.min(X_MAX, Math.max(xa, xb));
  }
  return { x1: lo, y1: slope * lo + intercept, x2: hi, y2: slope * hi + intercept };
}

export function HeroChart() {
  const root = useRef(null);
  const svgRef = useRef(null);
  const dragId = useRef(null);
  const [points, setPoints] = useState(INITIAL_POINTS);
  const [dragging, setDragging] = useState(null);
  const [moved, setMoved] = useState(false);

  const model = useMemo(() => {
    const f = leastSquares(points);
    const residuals = points.map((p) => p.y - (f.slope * p.x + f.intercept));
    const order = residuals
      .map((r, i) => ({ i, a: Math.abs(r) }))
      .sort((a, b) => b.a - a.a)
      .slice(0, 3)
      .map((o) => points[o.i].id);
    return { ...f, outliers: new Set(order), line: lineEnds(f) };
  }, [points]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('.fit', { strokeDasharray: 1, strokeDashoffset: 1 });
        const tl = gsap.timeline({ delay: 0.55, defaults: { ease: 'power2.out' } });
        tl.from('.pt', {
          scale: 0,
          transformOrigin: '50% 50%',
          duration: 0.5,
          stagger: { each: 0.028, from: 'random' },
          ease: 'back.out(2.2)',
        })
          .from('.res', { opacity: 0, duration: 0.5, stagger: 0.012 }, '-=0.4')
          .to(
            '.fit',
            {
              strokeDashoffset: 0,
              duration: 1.1,
              ease: 'power2.inOut',
              onComplete: () => gsap.set('.fit', { clearProps: 'strokeDasharray,strokeDashoffset' }),
            },
            '-=0.2'
          )
          .from('.stat', { opacity: 0, y: 8, duration: 0.5, stagger: 0.1 }, '-=0.5');
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  const toData = (e) => {
    const svg = svgRef.current;
    const ctm = svg?.getScreenCTM();
    if (!svg || !ctm) return null;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(ctm.inverse());
    return { x: clamp(ix(p.x), 0, X_MAX), y: clamp(iy(p.y), 0, Y_MAX) };
  };

  const onDown = (e, id) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragId.current = id;
    setDragging(id);
  };
  const onMove = (e, id) => {
    if (dragId.current !== id) return;
    const next = toData(e);
    if (!next) return;
    setMoved(true);
    setPoints((prev) => prev.map((p) => (p.id === id ? { ...p, ...next } : p)));
  };
  const onUp = () => {
    dragId.current = null;
    setDragging(null);
  };
  const reset = () => {
    setPoints(INITIAL_POINTS);
    setMoved(false);
  };

  const { slope, intercept, r2, line, outliers } = model;
  const equation = `y = ${slope.toFixed(1)}x ${intercept < 0 ? '−' : '+'} ${Math.abs(intercept).toFixed(1)}`;

  return (
    <div ref={root} className="rounded-[28px] border border-line bg-surface p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="font-mono text-xs text-muted">prediksi_penjualan.ipynb</span>
        <span className="stat font-mono text-xs tabular-nums text-accent">R² = {r2.toFixed(2)}</span>
      </div>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full select-none"
        role="img"
        aria-label={`Grafik regresi linear dengan ${points.length} titik. R kuadrat ${r2.toFixed(2)}.`}
      >
        {/* kisi dan sumbu */}
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={`y${v}`}>
            <line x1={PAD.l} x2={W - PAD.r} y1={sy(v)} y2={sy(v)} stroke="#F4EFE6" strokeOpacity={v === 0 ? 0.25 : 0.06} />
            <text x={PAD.l - 10} y={sy(v) + 3.5} textAnchor="end" className="fill-muted font-mono" fontSize="12">
              {v}
            </text>
          </g>
        ))}
        {[0, 2, 4, 6, 8, 10].map((v) => (
          <g key={`x${v}`}>
            <line x1={sx(v)} x2={sx(v)} y1={H - PAD.b} y2={H - PAD.b + 5} stroke="#F4EFE6" strokeOpacity="0.25" />
            <text x={sx(v)} y={H - PAD.b + 18} textAnchor="middle" className="fill-muted font-mono" fontSize="12">
              {v}
            </text>
          </g>
        ))}
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={H - PAD.b} stroke="#F4EFE6" strokeOpacity="0.25" />
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 5} textAnchor="middle" className="fill-muted" fontSize="13">
          biaya iklan (juta Rp)
        </text>
        <text transform={`rotate(-90 13 ${H / 2 - 10})`} x="13" y={H / 2 - 10} textAnchor="middle" className="fill-muted" fontSize="13">
          penjualan (juta Rp)
        </text>

        {/* selisih tiap titik terhadap garis */}
        <g>
          {points.map((p) => (
            <line
              key={`r${p.id}`}
              className="res"
              x1={sx(p.x)}
              x2={sx(p.x)}
              y1={sy(p.y)}
              y2={sy(slope * p.x + intercept)}
              stroke="#C9A24B"
              strokeOpacity="0.3"
            />
          ))}
        </g>

        {/* garis regresi */}
        <line
          className="fit"
          pathLength="1"
          x1={sx(line.x1)}
          y1={sy(line.y1)}
          x2={sx(line.x2)}
          y2={sy(line.y2)}
          stroke="#C9A24B"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* titik data */}
        <g>
          {points.map((p) => {
            const isOutlier = outliers.has(p.id);
            return (
              <g key={p.id} className="pt">
                {isOutlier && <circle cx={sx(p.x)} cy={sy(p.y)} r="8" fill="none" stroke="#C9A24B" strokeOpacity="0.8" />}
                <circle cx={sx(p.x)} cy={sy(p.y)} r="3.8" fill="#F4EFE6" fillOpacity={dragging === p.id ? 1 : 0.85} />
                <circle
                  cx={sx(p.x)}
                  cy={sy(p.y)}
                  r="13"
                  fill="transparent"
                  style={{ touchAction: 'none', cursor: dragging === p.id ? 'grabbing' : 'grab' }}
                  onPointerDown={(e) => onDown(e, p.id)}
                  onPointerMove={(e) => onMove(e, p.id)}
                  onPointerUp={onUp}
                  onPointerCancel={onUp}
                />
              </g>
            );
          })}
        </g>
      </svg>

      <div className="mt-2 flex items-center justify-between gap-3 font-mono text-xs">
        <span className="stat tabular-nums text-ink/85">{equation}</span>
        <span className="stat text-muted">n = {points.length}</span>
      </div>

      <div className="stat mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
        <p className="font-hand flex -rotate-2 items-center gap-2 text-[1.55rem] leading-none text-accent">
          <svg width="34" height="26" viewBox="0 0 34 26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 22 C 7 9, 17 5, 29 4" />
            <path d="M22 0 L29 4 L23 10" />
          </svg>
          Coba geser titiknya!
        </p>
        {moved && (
          <button onClick={reset} className="inline-flex shrink-0 items-center gap-1.5 text-sm text-accent hover:underline">
            <RotateCcw size={14} /> Reset
          </button>
        )}
      </div>
    </div>
  );
}
