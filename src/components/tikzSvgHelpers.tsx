import React from 'react';

export const TIKZ_FONT = '"Times New Roman", "Cambria Math", Georgia, serif';

export type Pt = [number, number];

export const lerp = (a: Pt, b: Pt, t: number): Pt => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
];

export const mid = (a: Pt, b: Pt): Pt => lerp(a, b, 0.5);

export const centroid = (a: Pt, b: Pt, c: Pt): Pt => [
  (a[0] + b[0] + c[0]) / 3,
  (a[1] + b[1] + c[1]) / 3,
];

export const intersect = (a: Pt, b: Pt, c: Pt, d: Pt): Pt => {
  const dx1 = b[0] - a[0];
  const dy1 = b[1] - a[1];
  const dx2 = d[0] - c[0];
  const dy2 = d[1] - c[1];
  const denom = dx1 * dy2 - dy1 * dx2;
  if (Math.abs(denom) < 1e-9) {
    return mid(a, c);
  }
  const t = ((c[0] - a[0]) * dy2 - (c[1] - a[1]) * dx2) / denom;
  return [a[0] + t * dx1, a[1] + t * dy1];
};

export const dist = (a: Pt, b: Pt): number => Math.hypot(b[0] - a[0], b[1] - a[1]);

export const unit = (a: Pt, b: Pt): Pt => {
  const d = dist(a, b);
  return d < 1e-9 ? [1, 0] : [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
};

/** Exact TikZ right-angle corner polyline at `v` between rays `v->p1` and `v->p2`. */
export const rightAnglePoints = (v: Pt, p1: Pt, p2: Pt, size = 8): string => {
  const u1 = unit(v, p1);
  const u2 = unit(v, p2);
  const a: Pt = [v[0] + u1[0] * size, v[1] + u1[1] * size];
  const b: Pt = [a[0] + u2[0] * size, a[1] + u2[1] * size];
  const c: Pt = [v[0] + u2[0] * size, v[1] + u2[1] * size];
  return `${a[0].toFixed(1)},${a[1].toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)} ${c[0].toFixed(1)},${c[1].toFixed(1)}`;
};

/** Small perpendicular tick marks at the midpoint of segment `a->b`. */
export const renderTicks = (
  a: Pt,
  b: Pt,
  count: 1 | 2 = 1,
  color = '#0f172a',
  size = 4.2
): React.ReactNode => {
  const m = mid(a, b);
  const u = unit(a, b);
  const n: Pt = [-u[1], u[0]];
  const offsets = count === 1 ? [0] : [-2.3, 2.3];
  return offsets.map((off, idx) => {
    const cx = m[0] + u[0] * off;
    const cy = m[1] + u[1] * off;
    return (
      <line
        key={`${a[0].toFixed(0)}-${b[0].toFixed(0)}-${idx}`}
        x1={cx - n[0] * size}
        y1={cy - n[1] * size}
        x2={cx + n[0] * size}
        y2={cy + n[1] * size}
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    );
  });
};

export interface TikzPointSpec {
  p: Pt;
  label: string;
  dx?: number;
  dy?: number;
  color?: string;
  r?: number;
  fontSize?: number;
  hideDot?: boolean;
}

/**
 * Formats mathematical labels such as "A_1", "G_2", "(C_1)", "H_0" with authentic
 * LaTeX-style italic letters and upright subscripts.
 */
export const renderMathLabel = (label: string, fontSize = 14): React.ReactNode => {
  const match = label.match(/^([^(]*)([A-Za-z])_(\d+)(.*)$/);
  if (match) {
    const [, pre, base, sub, post] = match;
    return (
      <>
        {pre}
        {base}
        <tspan dy={fontSize * 0.25} fontSize={fontSize * 0.72} fontStyle="normal" fontWeight="600">
          {sub}
        </tspan>
        {post && <tspan dy={-fontSize * 0.25}>{post}</tspan>}
      </>
    );
  }
  return label;
};

export const renderTikzPts = (pts: TikzPointSpec[]) =>
  pts.map((pt, idx) => {
    const color = pt.color || '#0f172a';
    const fontSize = pt.fontSize ?? 14;
    return (
      <g key={`${pt.label}-${idx}`}>
        {!pt.hideDot && <circle cx={pt.p[0]} cy={pt.p[1]} r={pt.r ?? 2.35} fill={color} />}
        <text
          x={pt.p[0] + (pt.dx ?? 0)}
          y={pt.p[1] + (pt.dy ?? -9)}
          fill={color}
          stroke="#ffffff"
          strokeWidth="3.2"
          paintOrder="stroke"
          fontFamily={TIKZ_FONT}
          fontSize={fontSize}
          fontStyle="italic"
          fontWeight="600"
          textAnchor="middle"
        >
          {renderMathLabel(pt.label, fontSize)}
        </text>
      </g>
    );
  });

export type SegVariant = 'solid' | 'dashed' | 'aux' | 'accent' | 'accentDashed' | 'red' | 'redDashed';

const SEG_STYLES: Record<
  SegVariant,
  { stroke: string; strokeWidth: number; strokeDasharray?: string }
> = {
  solid: { stroke: '#0f172a', strokeWidth: 1.55 },
  dashed: { stroke: '#0f172a', strokeWidth: 1.35, strokeDasharray: '4.5,3.5' },
  aux: { stroke: '#64748b', strokeWidth: 1.15, strokeDasharray: '4,3.5' },
  accent: { stroke: '#1d4ed8', strokeWidth: 1.65 },
  accentDashed: { stroke: '#1d4ed8', strokeWidth: 1.5, strokeDasharray: '4.5,3.5' },
  red: { stroke: '#b91c1c', strokeWidth: 1.65 },
  redDashed: { stroke: '#b91c1c', strokeWidth: 1.5, strokeDasharray: '4.5,3.5' },
};

export const TikzLine: React.FC<{
  a: Pt;
  b: Pt;
  variant?: SegVariant;
  stroke?: string;
  strokeWidth?: number;
  dashed?: boolean;
}> = ({ a, b, variant = 'solid', stroke, strokeWidth, dashed }) => {
  const st = SEG_STYLES[variant];
  return (
    <line
      x1={a[0]}
      y1={a[1]}
      x2={b[0]}
      y2={b[1]}
      stroke={stroke ?? st.stroke}
      strokeWidth={strokeWidth ?? st.strokeWidth}
      strokeDasharray={dashed ? '4.5,3.5' : st.strokeDasharray}
      strokeLinecap="round"
    />
  );
};

// Standard Vietnamese SGK / TikZ open-perspective polyhedron templates
// Parallelogram pyramid S.ABCD: A hidden back-left, B front-left, C front-right, D back-right
// Apex S tilted slightly left over A so all lateral edges and face medians stay well separated
export const PYR = {
  S: [124, 22] as Pt,
  A: [134, 144] as Pt,
  B: [52, 238] as Pt,
  C: [292, 238] as Pt,
  D: [374, 144] as Pt,
  O: [213, 191] as Pt, // exact mid(A, C) = mid(B, D)
};

// Standard oblique 3D tetrahedron ABCD (open 3D depth; AC well separated from A-mid(BD))
export const TETRA = {
  A: [160, 24] as Pt,
  B: [56, 178] as Pt,
  C: [168, 244] as Pt,
  D: [350, 170] as Pt,
};

// Standard trapezoid pyramid S.ABCD with AB // CD and AB = 2 CD (AB at back, CD in front)
export const TRAP_AB = {
  S: [166, 20] as Pt,
  A: [56, 178] as Pt,
  B: [384, 178] as Pt,
  D: [122, 242] as Pt,
  C: [286, 242] as Pt, // CD = 164 = AB/2 = 328/2 exact
};

// Standard open-perspective parallelepiped (box) ABCD.A'B'C'D'
// Bottom: A hidden back-left, B front-left, C front-right, D back-right
// Top shifted (-20, -124) for wide-open internal diagonals & section planes
export const BOX = (() => {
  const A: Pt = [148, 180];
  const B: Pt = [66, 242];
  const C: Pt = [292, 242];
  const D: Pt = [374, 180];
  const dx = -20;
  const dy = -124;
  return {
    A,
    B,
    C,
    D,
    A1: [A[0] + dx, A[1] + dy] as Pt,
    B1: [B[0] + dx, B[1] + dy] as Pt,
    C1: [C[0] + dx, C[1] + dy] as Pt,
    D1: [D[0] + dx, D[1] + dy] as Pt,
  };
})();

// Standard open-perspective oblique triangular prism ABC.A'B'C'
// Base: A back-left, B front-bottom, C back-right (AC dashed, AB & BC solid)
export const PRISM_TRI = (() => {
  const A: Pt = [74, 202];
  const B: Pt = [178, 248];
  const C: Pt = [354, 194];
  const dx = 20;
  const dy = -138;
  return {
    A,
    B,
    C,
    A1: [A[0] + dx, A[1] + dy] as Pt,
    B1: [B[0] + dx, B[1] + dy] as Pt,
    C1: [C[0] + dx, C[1] + dy] as Pt,
  };
})();

// Standard Koch snowflake path generator
export function generateKochPoints(level: number, cx: number, cy: number, r: number): string {
  const angles = [-Math.PI / 2, Math.PI / 6, (5 * Math.PI) / 6];
  let pts: Pt[] = angles.map((a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  const s = Math.sqrt(3) / 2;
  for (let step = 0; step < level; step++) {
    const next: Pt[] = [];
    for (let i = 0; i < pts.length; i++) {
      const p1 = pts[i];
      const p2 = pts[(i + 1) % pts.length];
      const a = lerp(p1, p2, 1 / 3);
      const b = lerp(p1, p2, 2 / 3);
      const vx = b[0] - a[0];
      const vy = b[1] - a[1];
      const peak: Pt = [a[0] + vx * 0.5 + vy * s, a[1] - vx * s + vy * 0.5];
      next.push(p1, a, peak, b);
    }
    pts = next;
  }
  return pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
}

export const SVG_FRAME_CLS =
  'w-full max-w-[430px] h-auto mx-auto rounded-lg bg-white border border-slate-300 shadow-xs select-none';
