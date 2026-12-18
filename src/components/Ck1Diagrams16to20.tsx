import React from 'react';
import {
  Pt,
  PYR,
  TRAP_AB,
  TIKZ_FONT,
  SVG_FRAME_CLS,
  TikzLine,
  lerp,
  mid,
  centroid,
  intersect,
  renderTicks,
  renderTikzPts,
  renderMathLabel,
} from './tikzSvgHelpers';

export function renderCk1Diagrams16to20(type: string): React.ReactNode | null {
  switch (type) {
    // =========================================================================
    // ĐỀ ÔN CK1 16 (Đề số 6)
    // =========================================================================

    case 'ck1_16_p1_q11': {
      // S.ABCD HBH, M mid SC, G centroid SBC (on BM), 3BE = BD, O = AC ∩ BD
      const S: Pt = [218, 22];
      const A: Pt = [144, 152];
      const B: Pt = [66, 222];
      const C: Pt = [274, 248];
      const D: Pt = [352, 178];
      const O = mid(A, C);
      const M = mid(S, C);
      const G = centroid(S, B, C);
      const E = lerp(B, D, 1 / 3);
      return (
        <svg viewBox="0 0 420 274" className={SVG_FRAME_CLS}>
          {/* Hidden pyramid edges & diagonals */}
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          <TikzLine a={S} b={O} variant="aux" />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* Median BM on visible front face SBC */}
          <TikzLine a={B} b={M} variant="solid" strokeWidth={1.35} />
          {/* Segment EG inside pyramid */}
          <TikzLine a={E} b={G} variant="accentDashed" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 2 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 4, dy: 16 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: O, label: 'O', dx: 9, dy: 13, color: '#475569', r: 2 },
            { p: M, label: 'M', dx: 13, dy: -1, color: '#1d4ed8' },
            { p: G, label: 'G', dx: -3, dy: -11, color: '#1d4ed8' },
            { p: E, label: 'E', dx: -1, dy: 15, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_16_p2_q1': {
      // S.ABCD HBH tâm O, 2MA = SM, N on opposite ray of OS (3ON = SO), G centroid SCD,
      // F = MN ∩ AC, d through O // SA cutting MN at E
      const S: Pt = [174, 24];
      const A: Pt = [142, 156];
      const B: Pt = [54, 224];
      const C: Pt = [294, 224];
      const D: Pt = [382, 156];
      const O = mid(A, C);
      const M = lerp(S, A, 2 / 3);
      const N = lerp(S, O, 4 / 3);
      const F = intersect(M, N, A, C);
      const E = lerp(M, N, 3 / 4); // exact: OE // SA and E ∈ MN
      const Mcd = mid(C, D);
      const G = centroid(S, C, D);
      // Visibility split at front base edge BC
      const Xon = intersect(O, N, B, C);
      const Xmn = intersect(M, N, B, C);
      return (
        <svg viewBox="0 0 430 278" className={SVG_FRAME_CLS}>
          {/* Hidden pyramid edges & diagonals */}
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          {/* SO and ON split at front edge BC */}
          <TikzLine a={S} b={O} variant="aux" />
          <TikzLine a={O} b={Xon} variant="dashed" strokeWidth={1.3} />
          <TikzLine a={Xon} b={N} variant="solid" strokeWidth={1.45} />
          {/* MN split at front edge BC */}
          <TikzLine a={M} b={Xmn} variant="accentDashed" />
          <TikzLine a={Xmn} b={N} variant="accent" />
          {/* OE (line d through O parallel to SA, inside pyramid) */}
          <TikzLine a={O} b={E} variant="dashed" stroke="#0f766e" strokeWidth={1.4} />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* Light median on front face SCD through G */}
          <TikzLine a={S} b={Mcd} stroke="#64748b" strokeWidth={1.05} />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 12 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: O, label: 'O', dx: 11, dy: 4, color: '#475569', r: 2.1 },
            { p: M, label: 'M', dx: -14, dy: 1, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 11, dy: 11, color: '#1d4ed8' },
            { p: F, label: 'F', dx: -12, dy: -5, color: '#1d4ed8', r: 2.1 },
            { p: E, label: 'E', dx: -11, dy: 7, color: '#0f766e', r: 2.1 },
            { p: G, label: 'G', dx: 12, dy: 4, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_16_p2_q2': {
      // 6 semicircles with diameters OA_1 .. OA_6 along ray Ox
      const x0 = 42;
      const y0 = 186;
      const step = 48;
      const ks = [6, 5, 4, 3, 2, 1];
      return (
        <svg viewBox="0 0 390 220" className={SVG_FRAME_CLS}>
          <defs>
            <marker id="tk-arr-16-2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,1 L6,3.5 L0,6 z" fill="#0f172a" />
            </marker>
          </defs>
          {ks.map((k) => {
            const R = (k * step) / 2;
            const xEnd = x0 + k * step;
            const fill = k % 2 === 1 ? '#fde68a' : '#93c5fd';
            return (
              <path
                key={k}
                d={`M ${x0},${y0} A ${R},${R} 0 0 1 ${xEnd},${y0} Z`}
                fill={fill}
                stroke="#0f172a"
                strokeWidth="1.25"
              />
            );
          })}
          {/* Ray Ox */}
          <line
            x1={x0}
            y1={y0}
            x2={x0 + 6 * step + 34}
            y2={y0}
            stroke="#0f172a"
            strokeWidth="1.45"
            markerEnd="url(#tk-arr-16-2)"
          />
          <text
            x={x0 + 6 * step + 44}
            y={y0 + 4}
            fill="#0f172a"
            fontFamily={TIKZ_FONT}
            fontSize="14"
            fontStyle="italic"
            fontWeight="600"
          >
            x
          </text>
          {/* Points O and A_1 .. A_6 */}
          <circle cx={x0} cy={y0} r="2.2" fill="#0f172a" />
          <text
            x={x0 - 11}
            y={y0 + 16}
            fill="#0f172a"
            fontFamily={TIKZ_FONT}
            fontSize="13.5"
            fontStyle="italic"
            fontWeight="600"
            textAnchor="middle"
          >
            O
          </text>
          {[1, 2, 3, 4, 5, 6].map((k) => {
            const xk = x0 + k * step;
            const xu = x0 + (k - 0.5) * step;
            return (
              <g key={k}>
                <circle cx={xk} cy={y0} r="2.2" fill="#0f172a" />
                <text
                  x={xk}
                  y={y0 + 17}
                  fill="#0f172a"
                  fontFamily={TIKZ_FONT}
                  fontSize="13.5"
                  fontStyle="italic"
                  fontWeight="600"
                  textAnchor="middle"
                >
                  {renderMathLabel(`A_${k}`, 13.5)}
                </text>
                <text
                  x={xu}
                  y={y0 - 11}
                  fill="#0f172a"
                  fontFamily={TIKZ_FONT}
                  fontSize="13"
                  fontStyle="italic"
                  fontWeight="600"
                  textAnchor="middle"
                >
                  {renderMathLabel(`u_${k}`, 13)}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    case 'ck1_16_p3_q4': {
      // Nested equilateral triangles A_1B_1C_1, A_2B_2C_2, A_3B_3C_3 and circles centered at O
      const cx = 195;
      const cy = 128;
      const R1 = 98;
      const R2 = R1 / 2;
      const R3 = R1 / 4;
      const R4 = R1 / 8;
      const tri = (R: number): [Pt, Pt, Pt] => {
        const a: Pt = [cx, cy - R];
        const c: Pt = [cx - R * (Math.sqrt(3) / 2), cy + R / 2];
        const b: Pt = [cx + R * (Math.sqrt(3) / 2), cy + R / 2];
        return [a, b, c];
      };
      const [A1, B1, C1] = tri(R1);
      const [A2, B2, C2] = tri(R2);
      const [A3, B3, C3] = tri(R3);
      const poly = (pts: Pt[]) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      return (
        <svg viewBox="0 0 390 252" className={SVG_FRAME_CLS}>
          <circle cx={cx} cy={cy} r={R1} fill="#ffffff" stroke="#0f172a" strokeWidth="1.35" />
          <polygon points={poly([A1, B1, C1])} fill="#fde68a" fillOpacity="0.6" stroke="#0f172a" strokeWidth="1.4" />
          <circle cx={cx} cy={cy} r={R2} fill="#ffffff" stroke="#0f172a" strokeWidth="1.25" />
          <polygon points={poly([A2, B2, C2])} fill="#bbf7d0" fillOpacity="0.65" stroke="#0f172a" strokeWidth="1.3" />
          <circle cx={cx} cy={cy} r={R3} fill="#ffffff" stroke="#0f172a" strokeWidth="1.15" />
          <polygon points={poly([A3, B3, C3])} fill="#bfdbfe" fillOpacity="0.7" stroke="#0f172a" strokeWidth="1.15" />
          <circle cx={cx} cy={cy} r={R4} fill="#ffffff" stroke="#0f172a" strokeWidth="1.0" />
          {renderTikzPts([
            { p: A1, label: 'A_1', dx: 0, dy: -9, r: 2.1 },
            { p: B1, label: 'B_1', dx: 15, dy: 9, r: 2.1 },
            { p: C1, label: 'C_1', dx: -15, dy: 9, r: 2.1 },
            { p: A2, label: 'A_2', dx: 0, dy: -7, r: 1.9, fontSize: 12.5 },
            { p: B2, label: 'B_2', dx: 13, dy: 7, r: 1.9, fontSize: 12.5 },
            { p: C2, label: 'C_2', dx: -13, dy: 7, r: 1.9, fontSize: 12.5 },
            { p: A3, label: 'A_3', dx: 0, dy: -6, r: 1.6, fontSize: 11.5 },
            { p: B3, label: 'B_3', dx: 11, dy: 5, r: 1.6, fontSize: 11.5 },
            { p: C3, label: 'C_3', dx: -11, dy: 5, r: 1.6, fontSize: 11.5 },
            { p: [cx, cy], label: 'O', dx: 0, dy: 12, r: 1.8, fontSize: 11.5 },
          ])}
        </svg>
      );
    }

    case 'ck1_16_p4_q3': {
      // S.ABCD square base tâm O, E mid BC, F mid SA
      const { S, A, B, C, D, O } = PYR;
      const E = mid(B, C);
      const F = mid(S, A);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <polygon
            points={`${O[0]},${O[1]} ${E[0]},${E[1]} ${F[0]},${F[1]}`}
            fill="#3b82f6"
            fillOpacity="0.09"
          />
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* Plane (OEF) inside pyramid */}
          <TikzLine a={O} b={E} variant="accentDashed" />
          <TikzLine a={O} b={F} variant="accentDashed" />
          <TikzLine a={E} b={F} variant="accentDashed" />
          {renderTicks(B, E, 1, '#0f172a', 3.6)}
          {renderTicks(E, C, 1, '#0f172a', 3.6)}
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: O, label: 'O', dx: 11, dy: 12, color: '#1d4ed8' },
            { p: E, label: 'E', dx: 0, dy: 16, color: '#1d4ed8' },
            { p: F, label: 'F', dx: -13, dy: 2, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    // =========================================================================
    // ĐỀ ÔN CK1 17 (Đề số 7)
    // =========================================================================

    case 'ck1_17_p2_q1': {
      // S.ABCD HBH, G centroid SCD, (α) through G // (SAB) cutting SC, SD, DA, BC at E, F, P, Q
      const { S, A, B, C, D } = PYR;
      const Mcd = mid(C, D);
      const G = centroid(S, C, D);
      const E = lerp(S, C, 2 / 3);
      const F = lerp(S, D, 2 / 3);
      const P = lerp(D, A, 1 / 3);
      const Q = lerp(C, B, 1 / 3);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <polygon
            points={`${E[0]},${E[1]} ${F[0]},${F[1]} ${P[0]},${P[1]} ${Q[0]},${Q[1]}`}
            fill="#3b82f6"
            fillOpacity="0.1"
          />
          {/* Hidden edges */}
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          {/* Visible edges */}
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* Median on visible front face SCD */}
          <TikzLine a={S} b={Mcd} stroke="#64748b" strokeWidth={1.05} />
          {/* Section EFPQ: EF on SCD (solid), EQ on SBC (solid), FP on SAD (dashed), PQ on base (dashed) */}
          <TikzLine a={E} b={F} variant="accent" />
          <TikzLine a={E} b={Q} variant="accent" />
          <TikzLine a={F} b={P} variant="accentDashed" />
          <TikzLine a={P} b={Q} variant="accentDashed" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: E, label: 'E', dx: -11, dy: -4, color: '#1d4ed8' },
            { p: F, label: 'F', dx: 13, dy: -3, color: '#1d4ed8' },
            { p: G, label: 'G', dx: 1, dy: -11, color: '#1d4ed8' },
            { p: P, label: 'P', dx: 0, dy: -10, color: '#1d4ed8' },
            { p: Q, label: 'Q', dx: 0, dy: 16, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_17_p3_q4': {
      // Angle xOy = 60°, tangent circles (C_1), (C_2), (C_3), ... with r_{n+1} = r_n / 3
      const O: Pt = [72, 132];
      const r1 = 60;
      const L = 216;
      const a = Math.PI / 6;
      const tipX: Pt = [O[0] + L * Math.cos(a), O[1] - L * Math.sin(a)];
      const tipY: Pt = [O[0] + L * Math.cos(a), O[1] + L * Math.sin(a)];
      const circles = [0, 1, 2, 3, 4].map((k) => {
        const r = r1 / Math.pow(3, k);
        const cx = O[0] + 2 * r;
        return { k, r, cx };
      });
      return (
        <svg viewBox="0 0 380 264" className={SVG_FRAME_CLS}>
          {/* Angle rays Ox, Oy */}
          <TikzLine a={O} b={tipX} variant="solid" strokeWidth={1.35} />
          <TikzLine a={O} b={tipY} variant="solid" strokeWidth={1.35} />
          {/* Tangent circles */}
          {circles.map((c) => (
            <circle
              key={c.k}
              cx={c.cx}
              cy={O[1]}
              r={c.r}
              fill="#6366f1"
              fillOpacity="0.14"
              stroke="#1e3a8a"
              strokeWidth={c.k < 2 ? 1.35 : 1.0}
            />
          ))}
          {renderTikzPts([
            { p: O, label: 'O', dx: -13, dy: 5, r: 2.1 },
            { p: tipX, label: 'x', dx: 11, dy: 2, hideDot: true },
            { p: tipY, label: 'y', dx: 11, dy: 7, hideDot: true },
            { p: [circles[0].cx, O[1]], label: 'I_1', dx: 0, dy: -9, r: 2.0, fontSize: 13 },
            { p: [circles[1].cx, O[1]], label: 'I_2', dx: 0, dy: -8, r: 1.8, fontSize: 12.5 },
            { p: [circles[0].cx + 2, O[1] + r1 + 25], label: '(C_1)', dx: 0, dy: 0, hideDot: true, fontSize: 13 },
            { p: [circles[1].cx + 2, O[1] + circles[1].r + 22], label: '(C_2)', dx: 0, dy: 0, hideDot: true, fontSize: 12.5 },
          ])}
        </svg>
      );
    }

    case 'ck1_17_p4_q3': {
      // S.ABCD trapezoid AB // CD, AB = 2CD; M, N mid SA, AB; G centroid SAB
      const { S, A, B, C, D } = TRAP_AB;
      const M = mid(S, A);
      const N = mid(A, B);
      const G = centroid(S, A, B);
      return (
        <svg viewBox="0 0 430 268" className={SVG_FRAME_CLS}>
          <polygon
            points={`${M[0]},${M[1]} ${N[0]},${N[1]} ${D[0]},${D[1]}`}
            fill="#3b82f6"
            fillOpacity="0.09"
          />
          {/* Hidden back base edge */}
          <TikzLine a={A} b={B} variant="dashed" />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={A} variant="solid" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={A} b={D} variant="solid" />
          <TikzLine a={D} b={C} variant="solid" />
          <TikzLine a={C} b={B} variant="solid" />
          {/* Median SN on hidden back face SAB */}
          <TikzLine a={S} b={N} variant="aux" />
          {/* Plane (MND): MD on visible front-left face SAD (solid); MN on SAB (dashed), ND on base (dashed) */}
          <TikzLine a={M} b={D} variant="accent" />
          <TikzLine a={M} b={N} variant="accentDashed" />
          <TikzLine a={N} b={D} variant="accentDashed" />
          {renderTicks(S, M, 1, '#0f172a', 3.6)}
          {renderTicks(M, A, 1, '#0f172a', 3.6)}
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: 13, dy: 4 },
            { p: C, label: 'C', dx: 12, dy: 11 },
            { p: D, label: 'D', dx: -12, dy: 11 },
            { p: M, label: 'M', dx: -14, dy: -2, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 9, dy: -10, color: '#1d4ed8' },
            { p: G, label: 'G', dx: 12, dy: 1, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    // =========================================================================
    // ĐỀ ÔN CK1 18 (Đề số 8)
    // =========================================================================

    case 'ck1_18_p2_q1': {
      // S.ABCD HBH tâm O; M, N, P mid SB, SD, SC
      const S: Pt = [232, 24];
      const A: Pt = [142, 162];
      const B: Pt = [54, 236];
      const C: Pt = [294, 236];
      const D: Pt = [382, 162];
      const O = mid(A, C);
      const M = mid(S, B);
      const N = mid(S, D);
      const P = mid(S, C);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <polygon
            points={`${M[0]},${M[1]} ${P[0]},${P[1]} ${N[0]},${N[1]}`}
            fill="#3b82f6"
            fillOpacity="0.1"
          />
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          <TikzLine a={S} b={O} variant="aux" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* Triangle MNP: MP on SBC (solid), PN on SCD (solid), MN interior (dashed) */}
          <TikzLine a={M} b={P} variant="accent" />
          <TikzLine a={P} b={N} variant="accent" />
          <TikzLine a={M} b={N} variant="accentDashed" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: O, label: 'O', dx: 0, dy: 16, color: '#475569', r: 2.1 },
            { p: M, label: 'M', dx: -14, dy: -2, color: '#1d4ed8' },
            { p: P, label: 'P', dx: 13, dy: 7, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 14, dy: -3, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_18_p3_q4': {
      // Nested midpoint regular hexagons A_nB_nC_nD_nE_nF_n and circumcircles
      const cx = 180;
      const cy = 140;
      const R0 = 108;
      const s = Math.sqrt(3) / 2;
      // Match PDF p. 27 orientation: B1 at 0°, C1 at 60°, D1 at 120°, E1 at 180°, F1 at 240°, A1 at 300°
      const baseAngles = [-60, 0, 60, 120, 180, 240];
      const layers = Array.from({ length: 8 }, (_, k) => {
        const r = R0 * Math.pow(s, k);
        const pts: Pt[] = baseAngles.map((deg) => {
          const rad = ((deg + k * 30) * Math.PI) / 180;
          return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
        });
        return { k, r, pts };
      });
      const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
      const labelPts = [
        ...layers[0].pts.map((p, i) => {
          const rad = (baseAngles[i] * Math.PI) / 180;
          return {
            p,
            label: `${letters[i]}_1`,
            dx: Math.cos(rad) * 14,
            dy: Math.sin(rad) * 13 + 4,
            r: 2.0,
            fontSize: 12.5,
          };
        }),
        ...layers[1].pts.map((p, i) => {
          const rad = ((baseAngles[i] + 30) * Math.PI) / 180;
          return {
            p,
            label: `${letters[i]}_2`,
            dx: Math.cos(rad) * 13,
            dy: Math.sin(rad) * 12 + 4,
            r: 1.7,
            fontSize: 11.5,
          };
        }),
        { p: [cx, cy] as Pt, label: 'O', dx: 9, dy: 11, r: 1.8, fontSize: 12 },
      ];
      return (
        <svg viewBox="0 0 360 280" className={SVG_FRAME_CLS}>
          {layers.map((layer) => (
            <g key={layer.k}>
              <circle
                cx={cx}
                cy={cy}
                r={layer.r}
                fill="none"
                stroke="#0f172a"
                strokeWidth={layer.k < 2 ? 1.15 : 0.75}
              />
              <polygon
                points={layer.pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}
                fill="none"
                stroke="#0f172a"
                strokeWidth={layer.k < 2 ? 1.25 : 0.8}
              />
            </g>
          ))}
          {renderTikzPts(labelPts)}
        </svg>
      );
    }

    case 'ck1_18_p4_q3': {
      // S.ABCD HBH tâm O; M, N mid SB, BC; G centroid SAD
      const { S, A, B, C, D, O } = PYR;
      const M = mid(S, B);
      const N = mid(B, C);
      const Mad = mid(A, D);
      const G = centroid(S, A, D);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <polygon
            points={`${O[0]},${O[1]} ${M[0]},${M[1]} ${N[0]},${N[1]}`}
            fill="#3b82f6"
            fillOpacity="0.09"
          />
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          {/* Median on hidden back face SAD through G */}
          <TikzLine a={S} b={Mad} variant="aux" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* Plane (OMN): MN on front face SBC (solid), OM and ON interior (dashed) */}
          <TikzLine a={M} b={N} variant="accent" />
          <TikzLine a={O} b={M} variant="accentDashed" />
          <TikzLine a={O} b={N} variant="accentDashed" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: O, label: 'O', dx: 11, dy: 12, color: '#1d4ed8' },
            { p: M, label: 'M', dx: -14, dy: -2, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 0, dy: 16, color: '#1d4ed8' },
            { p: G, label: 'G', dx: 12, dy: -2, color: '#0f766e' },
          ])}
        </svg>
      );
    }

    // =========================================================================
    // ĐỀ ÔN CK1 19 (Đề số 9)
    // =========================================================================

    case 'ck1_19_p1_q4': {
      // Directed angle (OM, ON) = -310° clockwise with ∠MON = 50° (matching PDF p. 28)
      const O: Pt = [138, 128];
      const len = 114;
      const degM = -10; // 10° above +x axis in SVG coords
      const degN = -60; // 60° above +x axis -> ∠MON = 50°
      const radM = (degM * Math.PI) / 180;
      const radN = (degN * Math.PI) / 180;
      const M: Pt = [O[0] + len * Math.cos(radM), O[1] + len * Math.sin(radM)];
      const N: Pt = [O[0] + len * Math.cos(radN), O[1] + len * Math.sin(radN)];
      const R = 46;
      const pStart: Pt = [O[0] + R * Math.cos(radM), O[1] + R * Math.sin(radM)];
      // Stop slightly before ON so arrowhead tip lands cleanly on ray ON
      const radEnd = ((degN - 2.5) * Math.PI) / 180;
      const pEnd: Pt = [O[0] + R * Math.cos(radEnd), O[1] + R * Math.sin(radEnd)];
      return (
        <svg viewBox="0 0 310 218" className={SVG_FRAME_CLS}>
          <defs>
            <marker id="tk-red-19-4" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,1 L6,3.5 L0,6 z" fill="#b91c1c" />
            </marker>
          </defs>
          {/* Rays OM, ON */}
          <TikzLine a={O} b={M} variant="solid" strokeWidth={1.45} />
          <TikzLine a={O} b={N} variant="solid" strokeWidth={1.45} />
          {/* Clockwise reflex red arc (-310°) from OM to ON */}
          <path
            d={`M ${pStart[0].toFixed(1)},${pStart[1].toFixed(1)} A ${R},${R} 0 1 1 ${pEnd[0].toFixed(1)},${pEnd[1].toFixed(1)}`}
            fill="none"
            stroke="#b91c1c"
            strokeWidth="1.5"
            markerEnd="url(#tk-red-19-4)"
          />
          {renderTikzPts([
            { p: O, label: 'O', dx: -13, dy: 14, r: 2.2 },
            { p: M, label: 'M', dx: 13, dy: 4, hideDot: true },
            { p: N, label: 'N', dx: 12, dy: -4, hideDot: true },
          ])}
        </svg>
      );
    }

    case 'ck1_19_p2_q1': {
      // S.ABCD HBH, SM/SA = SN/SB = 1/3
      const { S, A, B, C, D } = PYR;
      const M = lerp(S, A, 1 / 3);
      const N = lerp(S, B, 1 / 3);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* MN and AN on hidden back-left face SAB */}
          <TikzLine a={M} b={N} variant="accentDashed" />
          <TikzLine a={A} b={N} variant="dashed" stroke="#0f766e" strokeWidth={1.4} />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: M, label: 'M', dx: 13, dy: 1, color: '#1d4ed8' },
            { p: N, label: 'N', dx: -14, dy: -2, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_19_p2_q2': {
      // Sierpinski carpet H_0, H_1, H_2 (matching PDF p. 29)
      const size = 99;
      const y0 = 24;
      const xs = [26, 152, 278];
      const holeH2: Array<{ x: number; y: number }> = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          if (r === 1 && c === 1) continue;
          holeH2.push({ x: xs[2] + c * 33 + 11, y: y0 + r * 33 + 11 });
        }
      }
      return (
        <svg viewBox="0 0 404 162" className={SVG_FRAME_CLS}>
          {/* H_0 */}
          <rect x={xs[0]} y={y0} width={size} height={size} fill="#c7d2fe" stroke="#0f172a" strokeWidth="1.25" />
          {/* H_1 */}
          <rect x={xs[1]} y={y0} width={size} height={size} fill="#c7d2fe" stroke="#0f172a" strokeWidth="1.25" />
          <rect x={xs[1] + 33} y={y0 + 33} width={33} height={33} fill="#ffffff" stroke="#0f172a" strokeWidth="1.05" />
          {/* H_2 */}
          <rect x={xs[2]} y={y0} width={size} height={size} fill="#c7d2fe" stroke="#0f172a" strokeWidth="1.25" />
          <rect x={xs[2] + 33} y={y0 + 33} width={33} height={33} fill="#ffffff" stroke="#0f172a" strokeWidth="1.05" />
          {holeH2.map((h, i) => (
            <rect key={i} x={h.x} y={h.y} width={11} height={11} fill="#ffffff" stroke="#0f172a" strokeWidth="0.85" />
          ))}
          {xs.map((x, idx) => (
            <text
              key={idx}
              x={x + size / 2}
              y={y0 + size + 22}
              fill="#0f172a"
              fontFamily={TIKZ_FONT}
              fontSize="13.5"
              fontStyle="italic"
              fontWeight="600"
              textAnchor="middle"
            >
              {renderMathLabel(`H_${idx}`, 13.5)}
            </text>
          ))}
        </svg>
      );
    }

    case 'ck1_19_p3_q3': {
      // Fractal tree: trunk 4 dm, left branch 1/2, right branch 3/10 (matching PDF p. 30)
      const segs: Array<{ x1: number; y1: number; x2: number; y2: number; depth: number }> = [];
      const grow = (x: number, y: number, len: number, angleDeg: number, depth: number) => {
        const rad = (angleDeg * Math.PI) / 180;
        const x2 = x + len * Math.cos(rad);
        const y2 = y + len * Math.sin(rad);
        segs.push({ x1: x, y1: y, x2, y2, depth });
        if (depth >= 5) return;
        grow(x2, y2, len * 0.5, angleDeg - 32, depth + 1);
        grow(x2, y2, len * 0.3, angleDeg + 36, depth + 1);
      };
      grow(186, 224, 96, -90, 0);
      return (
        <svg viewBox="0 0 340 244" className={SVG_FRAME_CLS}>
          {segs.map((s, idx) => (
            <line
              key={idx}
              x1={s.x1}
              y1={s.y1}
              x2={s.x2}
              y2={s.y2}
              stroke={s.depth === 0 ? '#5c3a1e' : s.depth === 1 ? '#4d5d24' : '#2f6f2f'}
              strokeWidth={Math.max(0.85, 2.4 - s.depth * 0.35)}
              strokeLinecap="round"
            />
          ))}
          <text
            x={168}
            y={180}
            fill="#0f172a"
            fontFamily={TIKZ_FONT}
            fontSize="13"
            textAnchor="end"
          >
            4 dm
          </text>
        </svg>
      );
    }

    case 'ck1_19_p3_q4': {
      // S.ABCD HBH, SP/SC = 1/5, N ∈ AB with PN // (SAD) (exact NA/AB = 1/5)
      const { S, A, B, C, D } = PYR;
      const P = lerp(S, C, 1 / 5);
      const N = lerp(A, B, 1 / 5);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* PN inside pyramid */}
          <TikzLine a={P} b={N} variant="accentDashed" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 2 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: P, label: 'P', dx: 13, dy: -2, color: '#1d4ed8' },
            { p: N, label: 'N', dx: -12, dy: 12, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_19_p4_q3': {
      // S.ABCD HBH tâm O; M, N, K mid AB, BC, SC
      const { S, A, B, C, D, O } = PYR;
      const M = mid(A, B);
      const N = mid(B, C);
      const K = mid(S, C);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <polygon
            points={`${O[0]},${O[1]} ${M[0]},${M[1]} ${K[0]},${K[1]}`}
            fill="#0f766e"
            fillOpacity="0.08"
          />
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* Plane (SMN): SN on front face SBC (solid), SM on back face SAB (dashed), MN on base (dashed) */}
          <TikzLine a={S} b={N} variant="accent" />
          <TikzLine a={S} b={M} variant="accentDashed" />
          <TikzLine a={M} b={N} variant="accentDashed" />
          {/* Plane (OMK) inside pyramid */}
          <TikzLine a={O} b={M} variant="dashed" stroke="#0f766e" strokeWidth={1.45} />
          <TikzLine a={O} b={K} variant="dashed" stroke="#0f766e" strokeWidth={1.45} />
          <TikzLine a={M} b={K} variant="dashed" stroke="#0f766e" strokeWidth={1.45} />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: O, label: 'O', dx: 11, dy: 12, color: '#0f766e' },
            { p: M, label: 'M', dx: -12, dy: 9, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 0, dy: 16, color: '#1d4ed8' },
            { p: K, label: 'K', dx: 13, dy: -2, color: '#0f766e' },
          ])}
        </svg>
      );
    }

    // =========================================================================
    // ĐỀ ÔN CK1 20 (Đề số 10)
    // =========================================================================

    case 'ck1_20_p2_q2': {
      // S.ABCD trapezoid AB // CD, AB = 2CD; I mid AB; M, N mid SA, SB
      const { S, A, B, C, D } = TRAP_AB;
      const I = mid(A, B);
      const M = mid(S, A);
      const N = mid(S, B);
      return (
        <svg viewBox="0 0 430 268" className={SVG_FRAME_CLS}>
          <polygon
            points={`${N[0]},${N[1]} ${I[0]},${I[1]} ${C[0]},${C[1]}`}
            fill="#3b82f6"
            fillOpacity="0.09"
          />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={S} b={A} variant="solid" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={A} b={D} variant="solid" />
          <TikzLine a={D} b={C} variant="solid" />
          <TikzLine a={C} b={B} variant="solid" />
          {/* MN, MI on back face SAB (dashed); NIC: NC on front-right face SBC (solid), NI & IC (dashed) */}
          <TikzLine a={M} b={N} variant="dashed" stroke="#0f766e" strokeWidth={1.45} />
          <TikzLine a={M} b={I} variant="dashed" stroke="#0f766e" strokeWidth={1.45} />
          <TikzLine a={N} b={C} variant="accent" />
          <TikzLine a={N} b={I} variant="accentDashed" />
          <TikzLine a={I} b={C} variant="accentDashed" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: 13, dy: 4 },
            { p: C, label: 'C', dx: 12, dy: 11 },
            { p: D, label: 'D', dx: -12, dy: 11 },
            { p: I, label: 'I', dx: -4, dy: -10, color: '#1d4ed8' },
            { p: M, label: 'M', dx: -14, dy: -2, color: '#0f766e' },
            { p: N, label: 'N', dx: 14, dy: -3, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_20_p3_q3': {
      // S.ABCD trapezoid AB // CD, AB = 2CD; G centroid SCD; N ∈ AB with GN // (SAD) (exact AN/AB = 1/6)
      const { S, A, B, C, D } = TRAP_AB;
      const Mcd = mid(C, D);
      const G = centroid(S, C, D);
      const N = lerp(A, B, 1 / 6);
      return (
        <svg viewBox="0 0 430 268" className={SVG_FRAME_CLS}>
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={S} b={A} variant="solid" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={A} b={D} variant="solid" />
          <TikzLine a={D} b={C} variant="solid" />
          <TikzLine a={C} b={B} variant="solid" />
          {/* Light median on front face SCD */}
          <TikzLine a={S} b={Mcd} stroke="#64748b" strokeWidth={1.05} />
          {/* GN inside pyramid */}
          <TikzLine a={G} b={N} variant="accentDashed" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: 13, dy: 4 },
            { p: C, label: 'C', dx: 12, dy: 11 },
            { p: D, label: 'D', dx: -12, dy: 11 },
            { p: G, label: 'G', dx: 12, dy: 2, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 2, dy: -11, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_20_p3_q4': {
      // Orthogonal inward spiral AA_1A_2A_3A_4... ratio 3/4 converging to O (matching PDF p. 34)
      const A: Pt = [86, 224];
      const L0 = 176;
      const r = 0.75;
      const dirs: Pt[] = [
        [1, 0],
        [0, -1],
        [-1, 0],
        [0, 1],
      ];
      const pts: Pt[] = [A];
      let cur = A;
      let len = L0;
      for (let i = 0; i < 18; i++) {
        const d = dirs[i % 4];
        cur = [cur[0] + d[0] * len, cur[1] + d[1] * len];
        pts.push(cur);
        len *= r;
      }
      // Exact limit O
      const O: Pt = [A[0] + (L0 * 16) / 25, A[1] - (L0 * 12) / 25];
      return (
        <svg viewBox="0 0 360 256" className={SVG_FRAME_CLS}>
          <polyline
            points={pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}
            fill="none"
            stroke="#1e3a8a"
            strokeWidth="1.45"
            strokeLinejoin="miter"
          />
          {renderTikzPts([
            { p: pts[0], label: 'A', dx: -12, dy: 12, r: 2.2 },
            { p: pts[1], label: 'A_1', dx: 14, dy: 12, r: 2.2 },
            { p: pts[2], label: 'A_2', dx: 14, dy: -6, r: 2.2 },
            { p: pts[3], label: 'A_3', dx: -13, dy: -6, r: 2.2 },
            { p: pts[4], label: 'A_4', dx: -14, dy: 11, r: 2.2 },
            { p: O, label: 'O', dx: 12, dy: -7, color: '#b91c1c', r: 2.3, fontSize: 13 },
          ])}
        </svg>
      );
    }

    case 'ck1_20_p4_q3': {
      // S.ABCD HBH; G_1, G_2, G_3 centroids of SAB, SBC, SCD
      const S: Pt = [192, 24];
      const A: Pt = [142, 162];
      const B: Pt = [54, 236];
      const C: Pt = [294, 236];
      const D: Pt = [382, 162];
      const M1 = mid(A, B);
      const M2 = mid(B, C);
      const M3 = mid(C, D);
      const G1 = centroid(S, A, B);
      const G2 = centroid(S, B, C);
      const G3 = centroid(S, C, D);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <polygon
            points={`${G1[0]},${G1[1]} ${G2[0]},${G2[1]} ${G3[0]},${G3[1]}`}
            fill="#3b82f6"
            fillOpacity="0.1"
          />
          {/* Hidden pyramid edges */}
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* Light medians to show centroids clearly */}
          <TikzLine a={S} b={M1} variant="aux" />
          <TikzLine a={S} b={M2} stroke="#94a3b8" strokeWidth={1.0} />
          <TikzLine a={S} b={M3} stroke="#94a3b8" strokeWidth={1.0} />
          {/* Triangle G_1 G_2 G_3 inside pyramid */}
          <TikzLine a={G1} b={G2} variant="accentDashed" />
          <TikzLine a={G2} b={G3} variant="accentDashed" />
          <TikzLine a={G1} b={G3} variant="accentDashed" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: G1, label: 'G_1', dx: -15, dy: -3, color: '#1d4ed8' },
            { p: G2, label: 'G_2', dx: -3, dy: 16, color: '#1d4ed8' },
            { p: G3, label: 'G_3', dx: 16, dy: -3, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    default:
      return null;
  }
}
