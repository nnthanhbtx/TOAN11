import React from 'react';
import {
  Pt,
  PYR,
  TETRA,
  TRAP_AB,
  TIKZ_FONT,
  SVG_FRAME_CLS,
  TikzLine,
  lerp,
  mid,
  centroid,
  intersect,
  rightAnglePoints,
  renderTicks,
  renderTikzPts,
  renderMathLabel,
  generateKochPoints,
} from './tikzSvgHelpers';

export function renderCk1Diagrams11to15(type: string): React.ReactNode | null {
  switch (type) {
    // =========================================================================
    // ĐỀ ÔN CK1 11 (Đề số 1)
    // =========================================================================
    case 'ck1_11_p1_q3': {
      // PDF p.1: Tứ diện ABCD; M ∈ AC, Q ∈ AD, I = MQ ∩ CD; N ∈ BC, P = IN ∩ BD
      const A: Pt = [126, 26];
      const B: Pt = [48, 178];
      const C: Pt = [148, 244];
      const D: Pt = [258, 178];
      const M = lerp(A, C, 0.48);
      const Q = lerp(A, D, 0.65);
      const I = intersect(M, Q, C, D);
      const N = lerp(B, C, 0.45);
      const P = intersect(N, I, B, D);
      // Crossing of ray P->I with silhouette edge AD (behind face ACD up to X, visible outside after X)
      const X = intersect(P, I, A, D);
      return (
        <svg viewBox="0 0 430 268" className={SVG_FRAME_CLS}>
          {/* Hidden lines */}
          <TikzLine a={B} b={D} variant="dashed" />
          <TikzLine a={N} b={P} variant="dashed" />
          <TikzLine a={P} b={X} variant="dashed" />
          {/* Visible exterior extensions */}
          <TikzLine a={X} b={I} variant="solid" strokeWidth={1.35} />
          <TikzLine a={D} b={I} variant="solid" strokeWidth={1.35} />
          <TikzLine a={Q} b={I} variant="solid" strokeWidth={1.35} />
          {/* Visible lines on front faces */}
          <TikzLine a={M} b={N} variant="solid" strokeWidth={1.4} />
          <TikzLine a={M} b={Q} variant="solid" strokeWidth={1.4} />
          {/* Tetrahedron visible edges */}
          <TikzLine a={A} b={B} />
          <TikzLine a={A} b={C} />
          <TikzLine a={A} b={D} />
          <TikzLine a={B} b={C} />
          <TikzLine a={C} b={D} />
          {renderTikzPts([
            { p: A, label: 'A', dx: 0, dy: -10 },
            { p: B, label: 'B', dx: -14, dy: 5 },
            { p: C, label: 'C', dx: 2, dy: 17 },
            { p: D, label: 'D', dx: 11, dy: 14 },
            { p: M, label: 'M', dx: -13, dy: -4 },
            { p: Q, label: 'Q', dx: 9, dy: -10 },
            { p: I, label: 'I', dx: 13, dy: 4 },
            { p: N, label: 'N', dx: -11, dy: 14 },
            { p: P, label: 'P', dx: 2, dy: 16 },
          ])}
        </svg>
      );
    }

    case 'ck1_11_p2_q2': {
      // S.ABCD đáy HBH; M, N, P là trung điểm SB, BC, SD
      const { S, A, B, C, D } = PYR;
      const M = mid(S, B);
      const N = mid(B, C);
      const P = mid(S, D);
      return (
        <svg viewBox="0 0 436 268" className={SVG_FRAME_CLS}>
          <polygon points={`${M[0]},${M[1]} ${N[0]},${N[1]} ${P[0]},${P[1]}`} fill="#dbeafe" fillOpacity="0.32" />
          {/* Hidden pyramid edges */}
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          {/* Hidden interior segments of (MNP) */}
          <TikzLine a={M} b={P} variant="accentDashed" />
          <TikzLine a={N} b={P} variant="accentDashed" />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={B} />
          <TikzLine a={S} b={C} />
          <TikzLine a={S} b={D} />
          <TikzLine a={B} b={C} />
          <TikzLine a={C} b={D} />
          {/* MN on visible front face SBC */}
          <TikzLine a={M} b={N} variant="accent" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -9 },
            { p: A, label: 'A', dx: -14, dy: -2 },
            { p: B, label: 'B', dx: -14, dy: 9 },
            { p: C, label: 'C', dx: 10, dy: 15 },
            { p: D, label: 'D', dx: 15, dy: 4 },
            { p: M, label: 'M', dx: -15, dy: -2, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 0, dy: 17, color: '#1d4ed8' },
            { p: P, label: 'P', dx: 13, dy: -7, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_11_p3_q1': {
      // PDF p.3: Con lắc lò xo dao động điều hòa quanh vị trí cân bằng y = 25 sin(4πt)
      const helixPath = (x: number, yTop: number, yBot: number, loops: number) => {
        const stem = 10;
        const y0 = yTop + stem;
        const y1 = yBot - stem;
        const step = (y1 - y0) / loops;
        let d = `M ${x} ${yTop} L ${x} ${y0}`;
        for (let i = 0; i < loops; i++) {
          const ya = y0 + i * step;
          const ym = ya + step * 0.5;
          const yb = ya + step;
          d += ` C ${x + 12} ${ya + step * 0.1}, ${x + 12} ${ym + step * 0.15}, ${x} ${ym}`;
          d += ` C ${x - 8} ${ym - step * 0.15}, ${x - 8} ${yb - step * 0.1}, ${x} ${yb}`;
        }
        d += ` L ${x} ${yBot}`;
        return d;
      };
      const eqY = 122;
      return (
        <svg viewBox="0 0 400 198" className={SVG_FRAME_CLS}>
          <defs>
            <marker id="spr-arr-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <marker id="spr-arr-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 10 1.5 L 1 5 L 10 8.5 L 8 5 z" fill="#0f172a" />
            </marker>
          </defs>
          {/* Thanh giá treo ngang chuẩn TikZ */}
          <line x1="48" y1="22" x2="352" y2="22" stroke="#0f172a" strokeWidth="2.2" />
          {/* Đường vị trí cân bằng */}
          <line x1="50" y1={eqY} x2="352" y2={eqY} stroke="#334155" strokeWidth="1.25" strokeDasharray="5,4" />

          {/* Trạng thái 1: Cân bằng */}
          <path d={helixPath(96, 22, eqY - 10, 6)} fill="none" stroke="#0f172a" strokeWidth="1.45" />
          <rect x="86" y={eqY - 10} width="20" height="20" fill="#94a3b8" stroke="#0f172a" strokeWidth="1.35" />

          {/* Trạng thái 2: Giãn xuống (y < 0) */}
          <path d={helixPath(198, 22, 152, 7)} fill="none" stroke="#0f172a" strokeWidth="1.45" />
          <rect x="188" y="152" width="20" height="20" fill="#94a3b8" stroke="#0f172a" strokeWidth="1.35" />
          <line x1="212" y1="162" x2="236" y2="162" stroke="#475569" strokeWidth="1" strokeDasharray="3,2.5" />
          <line
            x1="228"
            y1={eqY + 2}
            x2="228"
            y2="160"
            stroke="#0f172a"
            strokeWidth="1.25"
            markerStart="url(#spr-arr-s)"
            markerEnd="url(#spr-arr-e)"
          />
          <text x="255" y="146" fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13.5" fontStyle="italic" textAnchor="middle">
            y &lt; 0
          </text>

          {/* Trạng thái 3: Nén lên (y > 0) */}
          <path d={helixPath(298, 22, 74, 4)} fill="none" stroke="#0f172a" strokeWidth="1.45" />
          <rect x="288" y="74" width="20" height="20" fill="#94a3b8" stroke="#0f172a" strokeWidth="1.35" />
          <line x1="312" y1="84" x2="336" y2="84" stroke="#475569" strokeWidth="1" strokeDasharray="3,2.5" />
          <line
            x1="328"
            y1="86"
            x2="328"
            y2={eqY - 2}
            stroke="#0f172a"
            strokeWidth="1.25"
            markerStart="url(#spr-arr-s)"
            markerEnd="url(#spr-arr-e)"
          />
          <text x="355" y="108" fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13.5" fontStyle="italic" textAnchor="middle">
            y &gt; 0
          </text>

          <text x="96" y="160" fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13" textAnchor="middle">
            Vị trí cân bằng
          </text>
        </svg>
      );
    }

    case 'ck1_11_p4_q3': {
      // S.ABCD đáy HBH tâm O; MA = 2MS (SM = 1/3 SA), NB = 2NC (BN = 2/3 BC), G trọng tâm △BCD (G ∈ OC)
      const { S, A, B, C, D, O } = PYR;
      const M = lerp(S, A, 1 / 3);
      const N = lerp(B, C, 2 / 3);
      const G = centroid(B, C, D); // Lies exactly on OC at OG = 1/3 OC
      return (
        <svg viewBox="0 0 436 268" className={SVG_FRAME_CLS}>
          <polygon points={`${M[0]},${M[1]} ${N[0]},${N[1]} ${G[0]},${G[1]}`} fill="#dbeafe" fillOpacity="0.32" />
          {/* Hidden pyramid edges + base diagonals */}
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          {/* Plane (MNG) inside pyramid */}
          <TikzLine a={M} b={N} variant="accentDashed" />
          <TikzLine a={M} b={G} variant="accentDashed" />
          <TikzLine a={N} b={G} variant="accentDashed" />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={B} />
          <TikzLine a={S} b={C} />
          <TikzLine a={S} b={D} />
          <TikzLine a={B} b={C} />
          <TikzLine a={C} b={D} />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -9 },
            { p: A, label: 'A', dx: -14, dy: -2 },
            { p: B, label: 'B', dx: -14, dy: 9 },
            { p: C, label: 'C', dx: 10, dy: 15 },
            { p: D, label: 'D', dx: 15, dy: 4 },
            { p: O, label: 'O', dx: -12, dy: 12, color: '#475569' },
            { p: M, label: 'M', dx: -15, dy: -2, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 0, dy: 17, color: '#1d4ed8' },
            { p: G, label: 'G', dx: 13, dy: 5, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    // =========================================================================
    // ĐỀ ÔN CK1 12 (Đề số 2)
    // =========================================================================
    case 'ck1_12_p2_q2': {
      // S.ABCD đáy HBH; G trọng tâm △BCD, H trọng tâm △SCD; M, N, E trung điểm SA, SB, CD
      const { S, A, B, C, D } = PYR;
      const M = mid(S, A);
      const N = mid(S, B);
      const E = mid(C, D);
      const G = centroid(B, C, D);
      const H = centroid(S, C, D);
      return (
        <svg viewBox="0 0 436 268" className={SVG_FRAME_CLS}>
          {/* Hidden pyramid edges */}
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          {/* Median BE in base (hidden) */}
          <TikzLine a={B} b={E} variant="aux" />
          {/* Hidden segments MN (back face SAB), ME (interior), HG (interior) */}
          <TikzLine a={M} b={N} variant="accentDashed" />
          <TikzLine a={M} b={E} variant="accentDashed" />
          <TikzLine a={H} b={G} variant="accentDashed" />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={B} />
          <TikzLine a={S} b={C} />
          <TikzLine a={S} b={D} />
          <TikzLine a={B} b={C} />
          <TikzLine a={C} b={D} />
          {/* Median SE on visible front-right face SCD MUST BE SOLID */}
          <TikzLine a={S} b={E} variant="solid" stroke="#64748b" strokeWidth={1.15} />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -9 },
            { p: A, label: 'A', dx: -14, dy: -2 },
            { p: B, label: 'B', dx: -14, dy: 9 },
            { p: C, label: 'C', dx: 10, dy: 15 },
            { p: D, label: 'D', dx: 15, dy: 4 },
            { p: M, label: 'M', dx: 14, dy: -3, color: '#1d4ed8' },
            { p: N, label: 'N', dx: -15, dy: -2, color: '#1d4ed8' },
            { p: E, label: 'E', dx: 15, dy: 7, color: '#1d4ed8' },
            { p: G, label: 'G', dx: -3, dy: 16, color: '#1d4ed8' },
            { p: H, label: 'H', dx: 14, dy: -5, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_12_p3_q2': {
      // S.ABCD đáy HBH tâm O; E trung điểm SC; 3BF = 2BD; M = SB ∩ (AEF) => SM/SB = 1/3
      const { S, A, B, C, D, O } = PYR;
      const E = mid(S, C);
      const F = lerp(B, D, 2 / 3);
      const M = lerp(S, B, 1 / 3);
      return (
        <svg viewBox="0 0 436 268" className={SVG_FRAME_CLS}>
          {/* Convex quad A-M-E-F (proper non-self-intersecting order!) */}
          <polygon points={`${A[0]},${A[1]} ${M[0]},${M[1]} ${E[0]},${E[1]} ${F[0]},${F[1]}`} fill="#dbeafe" fillOpacity="0.28" />
          {/* Hidden edges & diagonals */}
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          {/* Hidden segments of (AEFM) */}
          <TikzLine a={A} b={M} variant="accentDashed" />
          <TikzLine a={A} b={F} variant="accentDashed" />
          <TikzLine a={E} b={F} variant="accentDashed" />
          <TikzLine a={A} b={E} variant="aux" />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={B} />
          <TikzLine a={S} b={C} />
          <TikzLine a={S} b={D} />
          <TikzLine a={B} b={C} />
          <TikzLine a={C} b={D} />
          {/* ME on visible front face SBC */}
          <TikzLine a={M} b={E} variant="accent" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -9 },
            { p: A, label: 'A', dx: -14, dy: -2 },
            { p: B, label: 'B', dx: -14, dy: 9 },
            { p: C, label: 'C', dx: 10, dy: 15 },
            { p: D, label: 'D', dx: 15, dy: 4 },
            { p: O, label: 'O', dx: -11, dy: 14, color: '#475569' },
            { p: E, label: 'E', dx: 14, dy: -4, color: '#1d4ed8' },
            { p: F, label: 'F', dx: 8, dy: 15, color: '#1d4ed8' },
            { p: M, label: 'M', dx: -15, dy: -2, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_12_p3_q4': {
      // PDF p.6: Tam giác OA1A2 vuông tại A2, ∠OA1A2 = 60° (∠A1OA2 = 30°), đường gấp khúc vuông góc A2A3A4...
      const O: Pt = [46, 206];
      const rad = Math.PI / 6; // 30°
      const r1 = 334;
      const pts: Pt[] = [];
      for (let k = 1; k <= 12; k++) {
        const r = r1 * Math.pow(Math.cos(rad), k - 1);
        pts.push(
          k % 2 === 1
            ? [O[0] + r * Math.cos(rad), O[1] - r * Math.sin(rad)]
            : [O[0] + r, O[1]]
        );
      }
      const rayEndX: Pt = [398, O[1]];
      const rayEndTop: Pt = [O[0] + 365 * Math.cos(rad), O[1] - 365 * Math.sin(rad)];
      const poly = pts.slice(1).map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      return (
        <svg viewBox="0 0 420 234" className={SVG_FRAME_CLS}>
          <defs>
            <marker id="ck12-q4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>
          {/* Hai tia OA2 và OA1 có mũi tên chuẩn TikZ */}
          <line x1={O[0]} y1={O[1]} x2={rayEndX[0]} y2={rayEndX[1]} stroke="#0f172a" strokeWidth="1.45" markerEnd="url(#ck12-q4-arr)" />
          <line x1={O[0]} y1={O[1]} x2={rayEndTop[0]} y2={rayEndTop[1]} stroke="#0f172a" strokeWidth="1.45" markerEnd="url(#ck12-q4-arr)" />
          {/* Cạnh A1A2 */}
          <TikzLine a={pts[0]} b={pts[1]} variant="solid" strokeWidth={1.45} />
          {/* Ký hiệu góc vuông tại A2, A3, A4 */}
          <polyline points={rightAnglePoints(pts[1], O, pts[0], 8)} fill="none" stroke="#0f172a" strokeWidth="1" />
          <polyline points={rightAnglePoints(pts[2], O, pts[1], 7)} fill="none" stroke="#991b1b" strokeWidth="0.95" />
          <polyline points={rightAnglePoints(pts[3], O, pts[2], 6.5)} fill="none" stroke="#991b1b" strokeWidth="0.95" />
          {/* Đường gấp khúc đỏ sẫm A2A3A4... */}
          <polyline points={poly} fill="none" stroke="#991b1b" strokeWidth="1.65" strokeLinejoin="round" />
          <circle cx={O[0]} cy={O[1]} r="2.2" fill="#0f172a" />
          <text x={O[0] - 13} y={O[1] + 5} fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13.5" fontStyle="italic" fontWeight="600" textAnchor="middle">
            O
          </text>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((idx) => {
            const p = pts[idx];
            const isOdd = (idx + 1) % 2 === 1;
            const dy = isOdd ? -9 : 16;
            const dx = isOdd ? -6 : idx >= 7 ? -2 : 0;
            return (
              <g key={idx}>
                <circle cx={p[0]} cy={p[1]} r="2.1" fill="#0f172a" />
                <text
                  x={p[0] + dx}
                  y={p[1] + dy}
                  fill="#0f172a"
                  stroke="#ffffff"
                  strokeWidth="2.6"
                  paintOrder="stroke"
                  fontFamily={TIKZ_FONT}
                  fontSize={idx >= 7 ? 11 : 12.5}
                  fontStyle="italic"
                  fontWeight="600"
                  textAnchor="middle"
                >
                  {renderMathLabel(`A_${idx + 1}`, idx >= 7 ? 11 : 12.5)}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    case 'ck1_12_p4_q3': {
      // S.ABCD đáy hình thang, AB là đáy lớn; M, N, P trung điểm AB, BC, SB
      const { S, A, B, C, D } = TRAP_AB;
      const M = mid(A, B);
      const N = mid(B, C);
      const P = mid(S, B);
      return (
        <svg viewBox="0 0 436 268" className={SVG_FRAME_CLS}>
          <polygon points={`${M[0]},${M[1]} ${N[0]},${N[1]} ${P[0]},${P[1]}`} fill="#dbeafe" fillOpacity="0.3" />
          {/* Hidden base edge AB + interior segments */}
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={D} b={N} variant="dashed" stroke="#475569" strokeWidth={1.35} />
          <TikzLine a={M} b={N} variant="accentDashed" />
          <TikzLine a={M} b={P} variant="accentDashed" />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={A} />
          <TikzLine a={S} b={B} />
          <TikzLine a={S} b={C} />
          <TikzLine a={S} b={D} />
          <TikzLine a={A} b={D} />
          <TikzLine a={D} b={C} />
          <TikzLine a={C} b={B} />
          {/* NP on visible front-right face SBC */}
          <TikzLine a={N} b={P} variant="accent" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -9 },
            { p: A, label: 'A', dx: -15, dy: 4 },
            { p: B, label: 'B', dx: 15, dy: 4 },
            { p: C, label: 'C', dx: 12, dy: 14 },
            { p: D, label: 'D', dx: -12, dy: 14 },
            { p: M, label: 'M', dx: -2, dy: -10, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 15, dy: 10, color: '#1d4ed8' },
            { p: P, label: 'P', dx: 14, dy: -6, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    // =========================================================================
    // ĐỀ ÔN CK1 13 (Đề số 3)
    // =========================================================================
    case 'ck1_13_p1_q9': {
      // PDF p.8: S.ABCD đáy tứ giác, O = AC ∩ BD (tính giao điểm chính xác!)
      const S: Pt = [212, 26];
      const A: Pt = [58, 174];
      const B: Pt = [126, 240];
      const C: Pt = [296, 240];
      const D: Pt = [368, 174];
      const O = intersect(A, C, B, D);
      return (
        <svg viewBox="0 0 426 266" className={SVG_FRAME_CLS}>
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="dashed" strokeWidth={1.25} />
          <TikzLine a={B} b={D} variant="dashed" strokeWidth={1.25} />
          <TikzLine a={S} b={A} />
          <TikzLine a={S} b={B} />
          <TikzLine a={S} b={C} />
          <TikzLine a={S} b={D} />
          <TikzLine a={A} b={B} />
          <TikzLine a={B} b={C} />
          <TikzLine a={C} b={D} />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -9 },
            { p: A, label: 'A', dx: -15, dy: 4 },
            { p: B, label: 'B', dx: -12, dy: 14 },
            { p: C, label: 'C', dx: 12, dy: 14 },
            { p: D, label: 'D', dx: 15, dy: 4 },
            { p: O, label: 'O', dx: 0, dy: 17 },
          ])}
        </svg>
      );
    }

    case 'ck1_13_p1_q10': {
      // PDF p.8: S.ABCD đáy HBH; M, N trung điểm AD, SD
      const S: Pt = [234, 26];
      const A: Pt = [152, 164];
      const D: Pt = [58, 238];
      const C: Pt = [280, 238];
      const B: Pt = [374, 164];
      const M = mid(A, D);
      const N = mid(S, D);
      return (
        <svg viewBox="0 0 430 266" className={SVG_FRAME_CLS}>
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          {/* MN on back-left face SAD -> dashed */}
          <TikzLine a={M} b={N} variant="dashed" strokeWidth={1.55} />
          <TikzLine a={S} b={D} />
          <TikzLine a={S} b={C} />
          <TikzLine a={S} b={B} />
          <TikzLine a={D} b={C} />
          <TikzLine a={C} b={B} />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -9 },
            { p: A, label: 'A', dx: -14, dy: -4 },
            { p: D, label: 'D', dx: -15, dy: 6 },
            { p: C, label: 'C', dx: 6, dy: 16 },
            { p: B, label: 'B', dx: 15, dy: 4 },
            { p: M, label: 'M', dx: 12, dy: 11 },
            { p: N, label: 'N', dx: -15, dy: -3 },
          ])}
        </svg>
      );
    }

    case 'ck1_13_p1_q12': {
      // PDF p.8: Đồ thị hàm số y = cos(2x) trên đoạn [-π; π]
      const cx = 210;
      const cy = 122;
      const sx = 126 / Math.PI;
      const sy = 68;
      const pts: string[] = [];
      for (let i = -140; i <= 140; i++) {
        const x = (i / 140) * Math.PI * 1.12;
        pts.push(`${(cx + x * sx).toFixed(1)},${(cy - Math.cos(2 * x) * sy).toFixed(1)}`);
      }
      return (
        <svg viewBox="0 0 420 218" className={SVG_FRAME_CLS}>
          <defs>
            <marker id="ck13-q12-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>
          {/* Trục Ox, Oy */}
          <line x1="36" y1={cy} x2="388" y2={cy} stroke="#0f172a" strokeWidth="1.4" markerEnd="url(#ck13-q12-arr)" />
          <line x1={cx} y1="206" x2={cx} y2="20" stroke="#0f172a" strokeWidth="1.4" markerEnd="url(#ck13-q12-arr)" />
          {/* Đường gióng chuẩn PDF */}
          <line x1={cx - 126} y1={cy - sy} x2={cx + 126} y2={cy - sy} stroke="#64748b" strokeWidth="1.1" strokeDasharray="4,3.5" />
          <line x1={cx - 126} y1={cy} x2={cx - 126} y2={cy - sy} stroke="#b45309" strokeWidth="1.3" strokeDasharray="4,3" />
          <line x1={cx + 126} y1={cy} x2={cx + 126} y2={cy - sy} stroke="#b45309" strokeWidth="1.3" strokeDasharray="4,3" />
          {/* Đồ thị y = cos(2x) */}
          <polyline points={pts.join(' ')} fill="none" stroke="#1e3a8a" strokeWidth="1.9" strokeLinejoin="round" />
          <text x="398" y={cy + 4} fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="14" fontStyle="italic" fontWeight="600">x</text>
          <text x={cx + 10} y="24" fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="14" fontStyle="italic" fontWeight="600">y</text>
          <text x={cx - 12} y={cy + 16} fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13" fontStyle="italic" textAnchor="middle">O</text>
          <text x={cx - 13} y={cy - sy + 5} fill="#0f172a" stroke="#ffffff" strokeWidth="3" paintOrder="stroke" fontFamily={TIKZ_FONT} fontSize="13" textAnchor="middle">1</text>
          <text x={cx - 15} y={cy + sy + 4} fill="#0f172a" stroke="#ffffff" strokeWidth="3" paintOrder="stroke" fontFamily={TIKZ_FONT} fontSize="13" textAnchor="middle">−1</text>
          <text x={cx - 126} y={cy + 17} fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13" fontStyle="italic" textAnchor="middle">−π</text>
          <text x={cx + 126} y={cy + 17} fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13" fontStyle="italic" textAnchor="middle">π</text>
        </svg>
      );
    }

    case 'ck1_13_p2_q2': {
      // S.ABCD đáy hình thang hai đáy AD, BC; M trọng tâm △SAD, 2NA = NC, 2PD = PC
      const S: Pt = [166, 24];
      const A: Pt = [132, 162];
      const D: Pt = [386, 162];
      const B: Pt = [60, 238];
      const C: Pt = [242, 238];
      const M = centroid(S, A, D);
      const mad = mid(A, D);
      const N = lerp(A, C, 1 / 3);
      const P = lerp(D, C, 1 / 3);
      return (
        <svg viewBox="0 0 436 268" className={SVG_FRAME_CLS}>
          <polygon points={`${M[0]},${M[1]} ${N[0]},${N[1]} ${P[0]},${P[1]}`} fill="#dbeafe" fillOpacity="0.32" />
          {/* Hidden pyramid edges + auxiliary median of SAD */}
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={S} b={mad} variant="aux" />
          {/* Plane (MNP) inside pyramid */}
          <TikzLine a={M} b={N} variant="accentDashed" />
          <TikzLine a={M} b={P} variant="accentDashed" />
          <TikzLine a={N} b={P} variant="accentDashed" />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={B} />
          <TikzLine a={S} b={C} />
          <TikzLine a={S} b={D} />
          <TikzLine a={B} b={C} />
          <TikzLine a={C} b={D} />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -9 },
            { p: A, label: 'A', dx: -14, dy: -2 },
            { p: B, label: 'B', dx: -14, dy: 9 },
            { p: C, label: 'C', dx: 8, dy: 16 },
            { p: D, label: 'D', dx: 15, dy: 4 },
            { p: M, label: 'M', dx: 13, dy: -5, color: '#1d4ed8' },
            { p: N, label: 'N', dx: -14, dy: 10, color: '#1d4ed8' },
            { p: P, label: 'P', dx: 15, dy: 6, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_13_p3_q3': {
      // PDF p.9: S.ABCD đáy tứ giác lồi; M ∈ AD (DA = 6DM), N ∈ CD (ND = x·NC)
      const S: Pt = [146, 24];
      const A: Pt = [68, 174];
      const B: Pt = [166, 224];
      const C: Pt = [278, 246];
      const D: Pt = [368, 170];
      const M = lerp(D, A, 1 / 6);
      const N = lerp(D, C, 1 / 6);
      return (
        <svg viewBox="0 0 436 268" className={SVG_FRAME_CLS}>
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={M} b={N} variant="dashed" strokeWidth={1.55} />
          <TikzLine a={S} b={A} />
          <TikzLine a={S} b={B} />
          <TikzLine a={S} b={C} />
          <TikzLine a={S} b={D} />
          <TikzLine a={A} b={B} />
          <TikzLine a={B} b={C} />
          <TikzLine a={C} b={D} />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -9 },
            { p: A, label: 'A', dx: -15, dy: 4 },
            { p: B, label: 'B', dx: -12, dy: 14 },
            { p: C, label: 'C', dx: 10, dy: 14 },
            { p: D, label: 'D', dx: 15, dy: 4 },
            { p: M, label: 'M', dx: -8, dy: -10 },
            { p: N, label: 'N', dx: 14, dy: 8 },
          ])}
        </svg>
      );
    }

    case 'ck1_13_p3_q4': {
      // PDF p.9: Xoắn ốc tam giác vuông cân OA1A2, OA2A3, OA3A4,...
      const O: Pt = [160, 152];
      const R = 180;
      const pts: Pt[] = [];
      for (let k = 0; k < 8; k++) {
        const r = R * Math.pow(Math.SQRT1_2, k);
        const ang = (k * Math.PI) / 4;
        pts.push([O[0] + r * Math.cos(ang), O[1] - r * Math.sin(ang)]);
      }
      const poly = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      return (
        <svg viewBox="0 0 390 218" className={SVG_FRAME_CLS}>
          {pts.map((p, idx) => (
            <TikzLine key={idx} a={O} b={p} variant="solid" stroke="#1e3a8a" strokeWidth={1.25} />
          ))}
          {/* Ký hiệu góc vuông tại A2, A3, A4 */}
          <polyline points={rightAnglePoints(pts[1], O, pts[0], 8)} fill="none" stroke="#0f172a" strokeWidth="1" />
          <polyline points={rightAnglePoints(pts[2], O, pts[1], 7)} fill="none" stroke="#0f172a" strokeWidth="1" />
          <polyline points={rightAnglePoints(pts[3], O, pts[2], 6)} fill="none" stroke="#0f172a" strokeWidth="0.95" />
          <polyline points={poly} fill="none" stroke="#991b1b" strokeWidth="1.75" strokeLinejoin="round" />
          {renderTikzPts([
            { p: O, label: 'O', dx: 14, dy: 14, r: 2.2 },
            { p: pts[0], label: 'A_1', dx: 15, dy: 5, r: 2.2 },
            { p: pts[1], label: 'A_2', dx: 10, dy: -9, r: 2.2 },
            { p: pts[2], label: 'A_3', dx: -4, dy: -11, r: 2.2 },
            { p: pts[3], label: 'A_4', dx: -16, dy: -2, r: 2.2 },
            { p: pts[4], label: 'A_5', dx: -17, dy: 5, r: 2.2 },
            { p: pts[5], label: 'A_6', dx: -14, dy: 15, r: 2.1, fontSize: 12.5 },
            { p: pts[6], label: 'A_7', dx: 6, dy: 17, r: 2.1, fontSize: 12.5 },
          ])}
        </svg>
      );
    }

    // =========================================================================
    // ĐỀ ÔN CK1 14 (Đề số 4)
    // =========================================================================
    case 'ck1_14_p1_q4': {
      // PDF p.11: Góc MON = 60°, cung định hướng quay chiều âm (-300°) từ OM đến ON
      const O: Pt = [150, 108];
      const rRay = 94;
      const M: Pt = [O[0] + rRay, O[1]];
      const N: Pt = [O[0] + rRay * 0.5, O[1] - rRay * (Math.sqrt(3) / 2)];
      const rA = 34;
      const ax1 = O[0] + rA;
      const ay1 = O[1];
      const ax2 = O[0] + rA * 0.5;
      const ay2 = O[1] - rA * (Math.sqrt(3) / 2);
      return (
        <svg viewBox="0 0 300 180" className={SVG_FRAME_CLS}>
          <defs>
            <marker id="ck14-q4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>
          <TikzLine a={O} b={M} variant="solid" strokeWidth={1.55} />
          <TikzLine a={O} b={N} variant="solid" strokeWidth={1.55} />
          {/* Cung nhỏ 60° */}
          <path d={`M ${O[0] + 20} ${O[1]} A 20 20 0 0 0 ${O[0] + 10} ${(O[1] - 17.32).toFixed(1)}`} fill="none" stroke="#475569" strokeWidth="1.15" />
          {/* Cung góc lượng giác -300° (quay thuận chiều kim đồng hồ từ OM đến ON) */}
          <path
            d={`M ${ax1} ${ay1} A ${rA} ${rA} 0 1 1 ${ax2.toFixed(1)} ${ay2.toFixed(1)}`}
            fill="none"
            stroke="#0f172a"
            strokeWidth="1.45"
            markerEnd="url(#ck14-q4-arr)"
          />
          <circle cx={O[0]} cy={O[1]} r="2.2" fill="#0f172a" />
          <text x={O[0] - 13} y={O[1] + 15} fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="14.5" fontStyle="italic" fontWeight="600" textAnchor="middle">O</text>
          <text x={M[0] + 12} y={M[1] + 5} fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="14.5" fontStyle="italic" fontWeight="600" textAnchor="middle">M</text>
          <text x={N[0] + 8} y={N[1] - 7} fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="14.5" fontStyle="italic" fontWeight="600" textAnchor="middle">N</text>
          <text x={O[0] + 34} y={O[1] - 9} fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13" textAnchor="middle">60°</text>
        </svg>
      );
    }

    case 'ck1_14_p2_q1': {
      // S.ABCD đáy HBH tâm O; M, N trung điểm SA, AB
      const { S, A, B, C, D, O } = PYR;
      const M = mid(S, A);
      const N = mid(A, B);
      return (
        <svg viewBox="0 0 436 268" className={SVG_FRAME_CLS}>
          <polygon points={`${O[0]},${O[1]} ${M[0]},${M[1]} ${N[0]},${N[1]}`} fill="#dbeafe" fillOpacity="0.32" />
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          <TikzLine a={O} b={M} variant="accentDashed" />
          <TikzLine a={O} b={N} variant="accentDashed" />
          <TikzLine a={M} b={N} variant="accentDashed" />
          <TikzLine a={S} b={B} />
          <TikzLine a={S} b={C} />
          <TikzLine a={S} b={D} />
          <TikzLine a={B} b={C} />
          <TikzLine a={C} b={D} />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -9 },
            { p: A, label: 'A', dx: -14, dy: -2 },
            { p: B, label: 'B', dx: -14, dy: 9 },
            { p: C, label: 'C', dx: 10, dy: 15 },
            { p: D, label: 'D', dx: 15, dy: 4 },
            { p: O, label: 'O', dx: 10, dy: 15, color: '#1d4ed8' },
            { p: M, label: 'M', dx: -15, dy: -2, color: '#1d4ed8' },
            { p: N, label: 'N', dx: -14, dy: -6, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_14_p2_q2': {
      // PDF p.12: Bông tuyết Von Koch H0, H1, H2, H3
      return (
        <svg viewBox="0 0 460 148" className={SVG_FRAME_CLS}>
          {[0, 1, 2, 3].map((lvl) => {
            const cx = 62 + lvl * 112;
            const cy = 68;
            return (
              <g key={lvl}>
                <polygon
                  points={generateKochPoints(lvl, cx, cy, 42)}
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth={lvl <= 1 ? '1.35' : lvl === 2 ? '1.05' : '0.8'}
                  strokeLinejoin="round"
                />
                <text x={cx} y="134" fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13.5" fontStyle="italic" fontWeight="600" textAnchor="middle">
                  {renderMathLabel(`H_${lvl}`, 13.5)}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    case 'ck1_14_p3_q3': {
      // PDF p.13: Tam giác đều lồng nhau A1B1C1, A2B2C2, A3B3C3 với A1A2/A1B1 = 1/3 (đều chính xác!)
      const side = 264;
      const h = (side * Math.sqrt(3)) / 2;
      const topY = 26;
      const botY = topY + h;
      const A1: Pt = [210, topY];
      const C1: Pt = [210 - side / 2, botY];
      const B1: Pt = [210 + side / 2, botY];
      const A2 = lerp(A1, B1, 1 / 3);
      const B2 = lerp(B1, C1, 1 / 3);
      const C2 = lerp(C1, A1, 1 / 3);
      const A3 = lerp(A2, B2, 1 / 3);
      const B3 = lerp(B2, C2, 1 / 3);
      const C3 = lerp(C2, A2, 1 / 3);
      return (
        <svg viewBox="0 0 420 282" className={SVG_FRAME_CLS}>
          <polygon points={`${A1[0]},${A1[1]} ${B1[0]},${B1[1]} ${C1[0]},${C1[1]}`} fill="none" stroke="#991b1b" strokeWidth="1.55" strokeLinejoin="round" />
          <polygon points={`${A2[0]},${A2[1]} ${B2[0]},${B2[1]} ${C2[0]},${C2[1]}`} fill="none" stroke="#1e3a8a" strokeWidth="1.45" strokeLinejoin="round" />
          <polygon points={`${A3[0]},${A3[1]} ${B3[0]},${B3[1]} ${C3[0]},${C3[1]}`} fill="none" stroke="#991b1b" strokeWidth="1.35" strokeLinejoin="round" />
          {renderTikzPts([
            { p: A1, label: 'A_1', dx: 0, dy: -9, r: 2.1 },
            { p: B1, label: 'B_1', dx: 14, dy: 7, r: 2.1 },
            { p: C1, label: 'C_1', dx: -14, dy: 7, r: 2.1 },
            { p: A2, label: 'A_2', dx: 15, dy: -2, r: 2.1 },
            { p: B2, label: 'B_2', dx: 0, dy: 16, r: 2.1 },
            { p: C2, label: 'C_2', dx: -15, dy: 3, r: 2.1 },
            { p: A3, label: 'A_3', dx: 14, dy: 4, r: 2 },
            { p: B3, label: 'B_3', dx: -4, dy: 15, r: 2 },
            { p: C3, label: 'C_3', dx: -12, dy: -7, r: 2 },
          ])}
        </svg>
      );
    }

    case 'ck1_14_p3_q4': {
      // S.ABCD đáy HBH tâm O; M trung điểm SC, N trung điểm OB; I = SD ∩ (AMN) => SI/SD = 2/5
      const { S, A, B, C, D, O } = PYR;
      const M = mid(S, C);
      const N = mid(O, B);
      const I = lerp(S, D, 2 / 5);
      return (
        <svg viewBox="0 0 436 268" className={SVG_FRAME_CLS}>
          {/* Convex quad A-N-M-I */}
          <polygon points={`${A[0]},${A[1]} ${N[0]},${N[1]} ${M[0]},${M[1]} ${I[0]},${I[1]}`} fill="#dbeafe" fillOpacity="0.28" />
          {/* Hidden pyramid edges & diagonals */}
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          {/* Hidden edges of (AMNI) */}
          <TikzLine a={A} b={N} variant="accentDashed" />
          <TikzLine a={N} b={M} variant="accentDashed" />
          <TikzLine a={A} b={I} variant="accentDashed" />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={B} />
          <TikzLine a={S} b={C} />
          <TikzLine a={S} b={D} />
          <TikzLine a={B} b={C} />
          <TikzLine a={C} b={D} />
          {/* MI lies on visible front-right face SCD */}
          <TikzLine a={M} b={I} variant="accent" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -9 },
            { p: A, label: 'A', dx: -14, dy: -2 },
            { p: B, label: 'B', dx: -14, dy: 9 },
            { p: C, label: 'C', dx: 10, dy: 15 },
            { p: D, label: 'D', dx: 15, dy: 4 },
            { p: O, label: 'O', dx: 11, dy: 14, color: '#475569' },
            { p: M, label: 'M', dx: 14, dy: -2, color: '#1d4ed8' },
            { p: N, label: 'N', dx: -10, dy: 15, color: '#1d4ed8' },
            { p: I, label: 'I', dx: 13, dy: -7, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_14_p4_q3': {
      // S.ABCD đáy HBH tâm O; M, N, K trung điểm BC, CD, SB
      const { S, A, B, C, D, O } = PYR;
      const M = mid(B, C);
      const N = mid(C, D);
      const K = mid(S, B);
      return (
        <svg viewBox="0 0 436 268" className={SVG_FRAME_CLS}>
          <polygon points={`${O[0]},${O[1]} ${M[0]},${M[1]} ${K[0]},${K[1]}`} fill="#dbeafe" fillOpacity="0.28" />
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          {/* Hidden segments */}
          <TikzLine a={M} b={N} variant="dashed" strokeWidth={1.45} />
          <TikzLine a={O} b={M} variant="accentDashed" />
          <TikzLine a={O} b={K} variant="accentDashed" />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={B} />
          <TikzLine a={S} b={C} />
          <TikzLine a={S} b={D} />
          <TikzLine a={B} b={C} />
          <TikzLine a={C} b={D} />
          {/* Visible segments on front faces SBC, SCD */}
          <TikzLine a={S} b={M} variant="solid" strokeWidth={1.4} />
          <TikzLine a={S} b={N} variant="solid" strokeWidth={1.4} />
          <TikzLine a={K} b={M} variant="accent" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -9 },
            { p: A, label: 'A', dx: -14, dy: -2 },
            { p: B, label: 'B', dx: -14, dy: 9 },
            { p: C, label: 'C', dx: 10, dy: 15 },
            { p: D, label: 'D', dx: 15, dy: 4 },
            { p: O, label: 'O', dx: -13, dy: -2, color: '#1d4ed8' },
            { p: M, label: 'M', dx: 0, dy: 17, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 15, dy: 6 },
            { p: K, label: 'K', dx: -15, dy: -2, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    // =========================================================================
    // ĐỀ ÔN CK1 15 (Đề số 5)
    // =========================================================================
    case 'ck1_15_p2_q1': {
      // User screenshot #2 FIX: S.ABCD đáy hình thang đáy lớn AD; M, N trung điểm SC, AB; K = AB ∩ CD
      // BK và CK nằm NGOÀI phía trước hình chóp -> PHẢI LÀ NÉT LIỀN! Không vẽ nét đỏ SK lộ đáp án!
      const S: Pt = [176, 24];
      const A: Pt = [58, 152];
      const D: Pt = [382, 152];
      const B: Pt = [126, 206];
      const C: Pt = [286, 206];
      const K = intersect(A, B, D, C);
      const M = mid(S, C);
      const N = mid(A, B);
      return (
        <svg viewBox="0 0 438 282" className={SVG_FRAME_CLS}>
          {/* Hidden back edge AD and interior segment MN */}
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={M} b={N} variant="accentDashed" />
          {/* Exterior visible extensions BK, CK -> SOLID! */}
          <TikzLine a={B} b={K} variant="solid" strokeWidth={1.4} />
          <TikzLine a={C} b={K} variant="solid" strokeWidth={1.4} />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={A} />
          <TikzLine a={S} b={B} />
          <TikzLine a={S} b={C} />
          <TikzLine a={S} b={D} />
          <TikzLine a={A} b={B} />
          <TikzLine a={B} b={C} />
          <TikzLine a={C} b={D} />
          {/* Midpoint ticks on AB and SC */}
          {renderTicks(A, N, 1, '#0f172a', 3.5)}
          {renderTicks(N, B, 1, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -9 },
            { p: A, label: 'A', dx: -15, dy: 4 },
            { p: B, label: 'B', dx: -16, dy: 4 },
            { p: C, label: 'C', dx: 15, dy: 5 },
            { p: D, label: 'D', dx: 15, dy: 4 },
            { p: M, label: 'M', dx: 14, dy: -3, color: '#1d4ed8' },
            { p: N, label: 'N', dx: -14, dy: 8, color: '#1d4ed8' },
            { p: K, label: 'K', dx: 14, dy: 7 },
          ])}
        </svg>
      );
    }

    case 'ck1_15_p3_q2': {
      // PDF p.16: Đồ thị thủy triều h(t) = 3 cos(πt/6) + 12 trên (0; 24]
      const Ox = 54;
      const Oy = 204;
      const sx = 312 / 24;
      const sy = 10; // h=15 -> y=54; h=9 -> y=114
      const pts: string[] = [];
      for (let i = 0; i <= 240; i++) {
        const t = (i / 240) * 24;
        const h = 3 * Math.cos((Math.PI * t) / 6) + 12;
        pts.push(`${(Ox + t * sx).toFixed(1)},${(Oy - h * sy).toFixed(1)}`);
      }
      const x6 = Ox + 6 * sx;
      const x12 = Ox + 12 * sx;
      const x24 = Ox + 24 * sx;
      return (
        <svg viewBox="0 0 416 232" className={SVG_FRAME_CLS}>
          <defs>
            <marker id="ck15-q2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>
          <line x1="34" y1={Oy} x2="390" y2={Oy} stroke="#0f172a" strokeWidth="1.4" markerEnd="url(#ck15-q2-arr)" />
          <line x1={Ox} y1="218" x2={Ox} y2="24" stroke="#0f172a" strokeWidth="1.4" markerEnd="url(#ck15-q2-arr)" />
          {/* Đường gióng nét đứt chuẩn PDF */}
          <line x1={Ox} y1="54" x2={x12} y2="54" stroke="#475569" strokeWidth="1.15" strokeDasharray="4,3.5" />
          <line x1={Ox} y1="114" x2={x6} y2="114" stroke="#475569" strokeWidth="1.15" strokeDasharray="4,3.5" />
          <line x1={x6} y1="114" x2={x6} y2={Oy} stroke="#475569" strokeWidth="1.15" strokeDasharray="4,3.5" />
          <line x1={x12} y1="54" x2={x12} y2={Oy} stroke="#475569" strokeWidth="1.15" strokeDasharray="4,3.5" />
          <line x1={x24} y1="54" x2={x24} y2={Oy} stroke="#475569" strokeWidth="1.15" strokeDasharray="4,3.5" />
          <polyline points={pts.join(' ')} fill="none" stroke="#1e3a8a" strokeWidth="1.9" strokeLinejoin="round" />
          <text x="401" y={Oy + 4} fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="14" fontStyle="italic" fontWeight="600">t</text>
          <text x={Ox} y="16" fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="14" fontStyle="italic" fontWeight="600" textAnchor="middle">h</text>
          <text x={Ox - 11} y={Oy + 16} fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13" fontStyle="italic" textAnchor="middle">O</text>
          <text x={Ox - 16} y="59" fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13" textAnchor="middle">15</text>
          <text x={Ox - 13} y="119" fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13" textAnchor="middle">9</text>
          <text x={x6} y={Oy + 17} fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13" textAnchor="middle">6</text>
          <text x={x24} y={Oy + 17} fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13" textAnchor="middle">24</text>
        </svg>
      );
    }

    case 'ck1_15_p3_q3': {
      // PDF p.16: Tam giác đều cạnh 1 chứa vô hạn đường tròn tiếp xúc tiến về 3 đỉnh
      const cx = 190;
      const side = 264;
      const h = (side * Math.sqrt(3)) / 2;
      const topY = 18;
      const botY = topY + h;
      const V0: Pt = [cx, topY];
      const V1: Pt = [cx - side / 2, botY];
      const V2: Pt = [cx + side / 2, botY];
      const r0 = h / 3;
      const center: Pt = [cx, botY - r0];
      const cornerCircles: { x: number; y: number; r: number }[] = [];
      for (const V of [V0, V1, V2]) {
        const dx = center[0] - V[0];
        const dy = center[1] - V[1];
        const dist0 = Math.hypot(dx, dy);
        for (let k = 1; k <= 5; k++) {
          const rk = r0 / Math.pow(3, k);
          const dk = dist0 / Math.pow(3, k);
          cornerCircles.push({ x: V[0] + (dx / dist0) * dk, y: V[1] + (dy / dist0) * dk, r: rk });
        }
      }
      return (
        <svg viewBox="0 0 380 264" className={SVG_FRAME_CLS}>
          <polygon points={`${V0[0]},${V0[1]} ${V1[0]},${V1[1]} ${V2[0]},${V2[1]}`} fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx={center[0]} cy={center[1]} r={r0} fill="#dff4ff" stroke="#0f172a" strokeWidth="1.35" />
          {cornerCircles.map((c, idx) => (
            <circle key={idx} cx={c.x} cy={c.y} r={c.r} fill="#dff4ff" stroke="#0f172a" strokeWidth={c.r > 12 ? '1.1' : '0.75'} />
          ))}
        </svg>
      );
    }

    case 'ck1_15_p3_q4': {
      // User screenshot #3 FIX: Tứ diện ABCD cạnh 6; M ∈ AB (AM = 1/3 AB);
      // Mặt phẳng (α) qua M song song BC và AD cắt CD tại N (tỉ lệ chính xác: MQ//BC, QN//AD, NP//BC, PM//AD)
      const A: Pt = [188, 22];
      const B: Pt = [52, 170];
      const C: Pt = [230, 248];
      const D: Pt = [352, 160];
      const M = lerp(A, B, 1 / 3);
      const Q = lerp(A, C, 1 / 3);
      const N = lerp(C, D, 2 / 3);
      const P = lerp(B, D, 2 / 3);
      const alphaPos = mid(mid(M, N), mid(Q, P));
      return (
        <svg viewBox="0 0 408 268" className={SVG_FRAME_CLS}>
          {/* Cross-section parallelogram of plane (α) through M parallel to BC and AD */}
          <polygon
            points={`${M[0]},${M[1]} ${Q[0]},${Q[1]} ${N[0]},${N[1]} ${P[0]},${P[1]}`}
            fill="#dbeafe"
            fillOpacity="0.34"
          />
          {/* Hidden edge BD */}
          <TikzLine a={B} b={D} variant="dashed" />
          {/* Hidden sides of (α) on back face ABD and base BCD */}
          <TikzLine a={M} b={P} variant="accentDashed" />
          <TikzLine a={P} b={N} variant="accentDashed" />
          {/* Visible edges of tetrahedron */}
          <TikzLine a={A} b={B} />
          <TikzLine a={A} b={C} />
          <TikzLine a={A} b={D} />
          <TikzLine a={B} b={C} />
          <TikzLine a={C} b={D} />
          {/* Visible sides of (α) on front faces ABC and ACD */}
          <TikzLine a={M} b={Q} variant="accent" />
          <TikzLine a={Q} b={N} variant="accent" />
          <text
            x={alphaPos[0] + 4}
            y={alphaPos[1] + 4}
            fill="#1d4ed8"
            stroke="#ffffff"
            strokeWidth="3"
            paintOrder="stroke"
            fontFamily={TIKZ_FONT}
            fontSize="13.5"
            fontStyle="italic"
            fontWeight="600"
            textAnchor="middle"
          >
            (α)
          </text>
          {renderTikzPts([
            { p: A, label: 'A', dx: 0, dy: -9 },
            { p: B, label: 'B', dx: -15, dy: 5 },
            { p: C, label: 'C', dx: 2, dy: 17 },
            { p: D, label: 'D', dx: 15, dy: 5 },
            { p: M, label: 'M', dx: -15, dy: -3, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 13, dy: 12, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_15_p4_q3': {
      // Tứ diện ABCD; G trọng tâm △ABD, M trên BC sao cho MB = 2MC (không lộ điểm I giải câu a)
      const { A, B, C, D } = TETRA;
      const midBD = mid(B, D);
      const G = centroid(A, B, D);
      const M = lerp(B, C, 2 / 3);
      return (
        <svg viewBox="0 0 408 268" className={SVG_FRAME_CLS}>
          {/* Hidden edge BD + median of ABD */}
          <TikzLine a={B} b={D} variant="dashed" />
          <TikzLine a={A} b={midBD} variant="aux" />
          {renderTicks(B, midBD, 1, '#64748b', 3.4)}
          {renderTicks(midBD, D, 1, '#64748b', 3.4)}
          {/* Interior segment MG */}
          <TikzLine a={M} b={G} variant="accentDashed" />
          {/* Visible edges of tetrahedron */}
          <TikzLine a={A} b={B} />
          <TikzLine a={A} b={C} />
          <TikzLine a={A} b={D} />
          <TikzLine a={B} b={C} />
          <TikzLine a={C} b={D} />
          {/* AM on visible front face ABC */}
          <TikzLine a={A} b={M} variant="accent" />
          {renderTikzPts([
            { p: A, label: 'A', dx: 0, dy: -9 },
            { p: B, label: 'B', dx: -15, dy: 5 },
            { p: C, label: 'C', dx: 2, dy: 17 },
            { p: D, label: 'D', dx: 15, dy: 5 },
            { p: G, label: 'G', dx: 14, dy: -4, color: '#1d4ed8' },
            { p: M, label: 'M', dx: -13, dy: 14, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    default:
      return null;
  }
}
