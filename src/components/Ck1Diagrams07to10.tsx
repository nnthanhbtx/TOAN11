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
  rightAnglePoints,
  renderTicks,
  renderTikzPts,
  renderMathLabel,
} from './tikzSvgHelpers';

// Standard open-perspective oblique triangular prism ABC.A'B'C'
// Base bottom ABC (A back-left, B front-middle, C back-right -> AC dashed, AB & BC solid)
// Top base A'B'C' shifted by (+16, -138)
const PRISM_TRI = (() => {
  const A: Pt = [76, 206];
  const B: Pt = [184, 248];
  const C: Pt = [354, 198];
  const dx = 18;
  const dy = -142;
  const A1: Pt = [A[0] + dx, A[1] + dy];
  const B1: Pt = [B[0] + dx, B[1] + dy];
  const C1: Pt = [C[0] + dx, C[1] + dy];
  return { A, B, C, A1, B1, C1 };
})();

// Standard open-perspective parallelepiped (box) ABCD.A'B'C'D'
// Bottom: A back-left (hidden), B front-left, C front-right, D back-right
// Top: A'B'C'D' shifted by (+22, -124)
const BOX = (() => {
  const A: Pt = [132, 178];
  const B: Pt = [52, 240];
  const C: Pt = [278, 240];
  const D: Pt = [358, 178];
  const dx = 24;
  const dy = -124;
  const A1: Pt = [A[0] + dx, A[1] + dy];
  const B1: Pt = [B[0] + dx, B[1] + dy];
  const C1: Pt = [C[0] + dx, C[1] + dy];
  const D1: Pt = [D[0] + dx, D[1] + dy];
  return { A, B, C, D, A1, B1, C1, D1 };
})();

// Helper for 3 parallel planes (α), (β), (γ) cut by two transversals d1, d2 (Thalès in 3D)
function renderThreeParallelPlanes(opts: {
  ratioMid: number; // AB / AC in (0.25..0.75)
  d1TopLbl?: string;
  d1BotLbl?: string;
  d2TopLbl?: string;
  d2BotLbl?: string;
  d1TotalLbl?: string;
  d2TotalLbl?: string;
}) {
  const yTop = 58;
  const yBot = 210;
  const yMid = yTop + (yBot - yTop) * opts.ratioMid;
  const planeH = 26;
  const skew = 48;
  const xL = 56;
  const xR = 342;

  const makePlane = (yc: number) => {
    const p1: Pt = [xL + skew, yc - planeH / 2]; // back-left
    const p2: Pt = [xR + skew, yc - planeH / 2]; // back-right
    const p3: Pt = [xR, yc + planeH / 2]; // front-right
    const p4: Pt = [xL, yc + planeH / 2]; // front-left
    return { p1, p2, p3, p4, frontY: yc + planeH / 2 };
  };

  const plA = makePlane(yTop);
  const plB = makePlane(yMid);
  const plC = makePlane(yBot);

  // Transversal d1 (left, slanted slightly left-to-right downward)
  const d1Start: Pt = [154, 24];
  const d1End: Pt = [120, 246];
  const d1AtY = (y: number): Pt => {
    const t = (y - d1Start[1]) / (d1End[1] - d1Start[1]);
    return lerp(d1Start, d1End, t);
  };
  const A = d1AtY(yTop);
  const B = d1AtY(yMid);
  const C = d1AtY(yBot);

  // Transversal d2 (right, slanted rightward downward)
  const d2Start: Pt = [242, 24];
  const d2End: Pt = [312, 246];
  const d2AtY = (y: number): Pt => {
    const t = (y - d2Start[1]) / (d2End[1] - d2Start[1]);
    return lerp(d2Start, d2End, t);
  };
  const A1 = d2AtY(yTop);
  const B1 = d2AtY(yMid);
  const C1 = d2AtY(yBot);

  const renderTransversal = (start: Pt, end: Pt, pA: Pt, pB: Pt, pC: Pt, atY: (y: number) => Pt, color: string) => {
    const eA = atY(plA.frontY);
    const eB = atY(plB.frontY);
    const eC = atY(plC.frontY);
    return (
      <>
        <TikzLine a={start} b={pA} stroke={color} strokeWidth={1.65} />
        <TikzLine a={pA} b={eA} stroke={color} strokeWidth={1.35} dashed />
        <TikzLine a={eA} b={pB} stroke={color} strokeWidth={1.65} />
        <TikzLine a={pB} b={eB} stroke={color} strokeWidth={1.35} dashed />
        <TikzLine a={eB} b={pC} stroke={color} strokeWidth={1.65} />
        <TikzLine a={pC} b={eC} stroke={color} strokeWidth={1.35} dashed />
        <TikzLine a={eC} b={end} stroke={color} strokeWidth={1.65} />
      </>
    );
  };

  const planes = [
    { pl: plA, name: '(α)' },
    { pl: plB, name: '(β)' },
    { pl: plC, name: '(γ)' },
  ];

  const mAB = mid(A, B);
  const mBC = mid(B, C);
  const mA1B1 = mid(A1, B1);
  const mB1C1 = mid(B1, C1);

  return (
    <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
      {/* Draw 3 parallel planes */}
      {planes.map(({ pl, name }) => (
        <g key={name}>
          <polygon
            points={`${pl.p1[0]},${pl.p1[1]} ${pl.p2[0]},${pl.p2[1]} ${pl.p3[0]},${pl.p3[1]} ${pl.p4[0]},${pl.p4[1]}`}
            fill="#e0f2fe"
            fillOpacity="0.45"
            stroke="#334155"
            strokeWidth="1.25"
          />
          <text
            x={pl.p4[0] + 18}
            y={pl.p4[1] - 6}
            fill="#334155"
            fontFamily={TIKZ_FONT}
            fontSize="12.5"
            fontStyle="italic"
          >
            {name}
          </text>
        </g>
      ))}

      {/* Transversals d1 and d2 with true occlusion */}
      {renderTransversal(d1Start, d1End, A, B, C, d1AtY, '#1d4ed8')}
      {renderTransversal(d2Start, d2End, A1, B1, C1, d2AtY, '#0f766e')}

      {/* Segment length annotations */}
      {opts.d1TopLbl && (
        <text x={mAB[0] - 28} y={mAB[1] + 4} fill="#1d4ed8" fontFamily={TIKZ_FONT} fontSize="11.5" fontWeight="600" textAnchor="middle">
          {opts.d1TopLbl}
        </text>
      )}
      {opts.d1BotLbl && (
        <text x={mBC[0] - 28} y={mBC[1] + 4} fill="#1d4ed8" fontFamily={TIKZ_FONT} fontSize="11.5" fontWeight="600" textAnchor="middle">
          {opts.d1BotLbl}
        </text>
      )}
      {opts.d2TopLbl && (
        <text x={mA1B1[0] + 32} y={mA1B1[1] + 4} fill="#0f766e" fontFamily={TIKZ_FONT} fontSize="11.5" fontWeight="600" textAnchor="middle">
          {opts.d2TopLbl}
        </text>
      )}
      {opts.d2BotLbl && (
        <text x={mB1C1[0] + 32} y={mB1C1[1] + 4} fill="#0f766e" fontFamily={TIKZ_FONT} fontSize="11.5" fontWeight="600" textAnchor="middle">
          {opts.d2BotLbl}
        </text>
      )}

      {renderTikzPts([
        { p: d1Start, label: 'd_1', dx: -14, dy: 4, color: '#1d4ed8', hideDot: true, fontSize: 13 },
        { p: d2Start, label: 'd_2', dx: 16, dy: 4, color: '#0f766e', hideDot: true, fontSize: 13 },
        { p: A, label: 'A', dx: -13, dy: -4, color: '#1d4ed8' },
        { p: B, label: 'B', dx: -13, dy: -4, color: '#1d4ed8' },
        { p: C, label: 'C', dx: -13, dy: -4, color: '#1d4ed8' },
        { p: A1, label: "A'", dx: 14, dy: -4, color: '#0f766e' },
        { p: B1, label: "B'", dx: 14, dy: -4, color: '#0f766e' },
        { p: C1, label: "C'", dx: 14, dy: -4, color: '#0f766e' },
      ])}
    </svg>
  );
}

export function renderCk1Diagrams07to10(type: string): React.ReactNode | null {
  switch (type) {
    // =========================================================================
    // ĐỀ ÔN CK1 07 (Đề 1)
    // =========================================================================

    case 'ck1_07_p2_q1': {
      // S.ABCD trapezoid large base AB (AB // CD, AB > CD); E, F mid SA, SD; P ∈ BC
      const { S, A, B, C, D } = TRAP_AB;
      const E = mid(S, A);
      const F = mid(S, D);
      const P = lerp(B, C, 0.48);
      return (
        <svg viewBox="0 0 430 268" className={SVG_FRAME_CLS}>
          <polygon
            points={`${E[0]},${E[1]} ${F[0]},${F[1]} ${P[0]},${P[1]}`}
            fill="#3b82f6"
            fillOpacity="0.09"
          />
          {/* Hidden back base AB */}
          <TikzLine a={A} b={B} variant="dashed" />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={A} variant="solid" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={A} b={D} variant="solid" />
          <TikzLine a={D} b={C} variant="solid" />
          <TikzLine a={C} b={B} variant="solid" />
          {/* Plane (EFP): EF on visible front-left face SAD (solid); EP, FP interior (dashed) */}
          <TikzLine a={E} b={F} variant="accent" />
          <TikzLine a={E} b={P} variant="accentDashed" />
          <TikzLine a={F} b={P} variant="accentDashed" />
          {renderTicks(S, E, 1, '#0f172a', 3.5)}
          {renderTicks(E, A, 1, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: 13, dy: 4 },
            { p: C, label: 'C', dx: 12, dy: 11 },
            { p: D, label: 'D', dx: -12, dy: 11 },
            { p: E, label: 'E', dx: -14, dy: -2, color: '#1d4ed8' },
            { p: F, label: 'F', dx: -13, dy: 2, color: '#1d4ed8' },
            { p: P, label: 'P', dx: 14, dy: 7, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_07_p3_q1': {
      // Three parallel planes: AB = 15, BC = 25, A'C' = 48 -> ratio 15/40 = 0.375
      return renderThreeParallelPlanes({
        ratioMid: 15 / 40,
        d1TopLbl: '15 cm',
        d1BotLbl: '25 cm',
      });
    }

    case 'ck1_07_p3_q3': {
      // Nested midpoint equilateral triangles T_1, T_2, T_3, T_4 (side 16 cm)
      const cx = 190;
      const side = 210;
      const h = (side * Math.sqrt(3)) / 2;
      const topY = 24;
      const botY = topY + h;
      const t1: [Pt, Pt, Pt] = [
        [cx, topY],
        [cx - side / 2, botY],
        [cx + side / 2, botY],
      ];
      const nextTri = (t: [Pt, Pt, Pt]): [Pt, Pt, Pt] => [mid(t[0], t[1]), mid(t[1], t[2]), mid(t[2], t[0])];
      const t2 = nextTri(t1);
      const t3 = nextTri(t2);
      const t4 = nextTri(t3);
      const poly = (pts: Pt[]) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      return (
        <svg viewBox="0 0 380 240" className={SVG_FRAME_CLS}>
          <polygon points={poly(t1)} fill="#eff6ff" stroke="#0f172a" strokeWidth="1.55" />
          <polygon points={poly(t2)} fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.35" />
          <polygon points={poly(t3)} fill="#bfdbfe" stroke="#0f766e" strokeWidth="1.2" />
          <polygon points={poly(t4)} fill="#93c5fd" stroke="#1e3a8a" strokeWidth="1.0" />
          <text x={cx} y={botY + 19} fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13" textAnchor="middle">
            16 cm
          </text>
          <text x={cx + 56} y={topY + 62} fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13" fontStyle="italic" fontWeight="600">
            {renderMathLabel('T_1', 13)}
          </text>
          <text x={cx + 22} y={topY + 124} fill="#1d4ed8" fontFamily={TIKZ_FONT} fontSize="12.5" fontStyle="italic" fontWeight="600">
            {renderMathLabel('T_2', 12.5)}
          </text>
          <text x={cx} y={topY + 104} fill="#0f766e" fontFamily={TIKZ_FONT} fontSize="11.5" fontStyle="italic" fontWeight="600" textAnchor="middle">
            {renderMathLabel('T_3', 11.5)}
          </text>
        </svg>
      );
    }

    case 'ck1_07_p4_q2': {
      // S.ABCD HBH tâm O, M mid SC, N ∈ SD with SN = 2ND
      const { S, A, B, C, D, O } = PYR;
      const M = mid(S, C);
      const N = lerp(S, D, 2 / 3);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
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
          {/* MN on visible front-right face SCD -> solid */}
          <TikzLine a={M} b={N} variant="accent" />
          {renderTicks(S, M, 1, '#0f172a', 3.5)}
          {renderTicks(M, C, 1, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: O, label: 'O', dx: 0, dy: 16, color: '#475569', r: 2.1 },
            { p: M, label: 'M', dx: -13, dy: 3, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 14, dy: -3, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_07_p4_q3': {
      // Triangular prism ABC.A'B'C'; M, N, M' mid AB, AC, A'B'
      const { A, B, C, A1, B1, C1 } = PRISM_TRI;
      const M = mid(A, B);
      const N = mid(A, C);
      const M1 = mid(A1, B1);
      return (
        <svg viewBox="0 0 430 272" className={SVG_FRAME_CLS}>
          <polygon
            points={`${M[0]},${M[1]} ${N[0]},${N[1]} ${M1[0]},${M1[1]}`}
            fill="#3b82f6"
            fillOpacity="0.1"
          />
          {/* Hidden bottom back edge AC */}
          <TikzLine a={A} b={C} variant="dashed" />
          {/* Visible prism edges */}
          <TikzLine a={A} b={B} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={A1} b={B1} variant="solid" />
          <TikzLine a={B1} b={C1} variant="solid" />
          <TikzLine a={A1} b={C1} variant="solid" />
          <TikzLine a={A} b={A1} variant="solid" />
          <TikzLine a={B} b={B1} variant="solid" />
          <TikzLine a={C} b={C1} variant="solid" />
          {/* Plane (MNM'): MM' on visible front-left face ABB'A' (solid); MN on base (dashed), NM' interior (dashed) */}
          <TikzLine a={M} b={M1} variant="accent" />
          <TikzLine a={M} b={N} variant="accentDashed" />
          <TikzLine a={N} b={M1} variant="accentDashed" />
          {renderTikzPts([
            { p: A, label: 'A', dx: -13, dy: 5 },
            { p: B, label: 'B', dx: 0, dy: 16 },
            { p: C, label: 'C', dx: 13, dy: 5 },
            { p: A1, label: "A'", dx: -14, dy: -4 },
            { p: B1, label: "B'", dx: 11, dy: 14 },
            { p: C1, label: "C'", dx: 14, dy: -4 },
            { p: M, label: 'M', dx: -11, dy: 14, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 0, dy: -10, color: '#1d4ed8' },
            { p: M1, label: "M'", dx: -11, dy: -8, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    // =========================================================================
    // ĐỀ ÔN CK1 08 (Đề 2)
    // =========================================================================

    case 'ck1_08_p2_q1': {
      // Parallelepiped ABCD.A'B'C'D'; N ∈ B'C'
      const { A, B, C, D, A1, B1, C1, D1 } = BOX;
      const N = lerp(B1, C1, 0.45);
      return (
        <svg viewBox="0 0 430 268" className={SVG_FRAME_CLS}>
          <polygon
            points={`${N[0]},${N[1]} ${B[0]},${B[1]} ${D[0]},${D[1]}`}
            fill="#3b82f6"
            fillOpacity="0.09"
          />
          {/* Hidden box edges */}
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={A1} variant="dashed" />
          {/* Visible box edges */}
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          <TikzLine a={A1} b={B1} variant="solid" />
          <TikzLine a={B1} b={C1} variant="solid" />
          <TikzLine a={C1} b={D1} variant="solid" />
          <TikzLine a={D1} b={A1} variant="solid" />
          <TikzLine a={B} b={B1} variant="solid" />
          <TikzLine a={C} b={C1} variant="solid" />
          <TikzLine a={D} b={D1} variant="solid" />
          {/* Diagonals & plane (NBD): B'D' on top face (solid), NB on front face BCC'B' (solid), BD & ND interior (dashed) */}
          <TikzLine a={B1} b={D1} variant="solid" stroke="#0f766e" strokeWidth={1.35} />
          <TikzLine a={N} b={B} variant="accent" />
          <TikzLine a={B} b={D} variant="accentDashed" />
          <TikzLine a={N} b={D} variant="accentDashed" />
          {renderTikzPts([
            { p: A, label: 'A', dx: -13, dy: -2 },
            { p: B, label: 'B', dx: -13, dy: 6 },
            { p: C, label: 'C', dx: 12, dy: 10 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: A1, label: "A'", dx: -11, dy: -8 },
            { p: B1, label: "B'", dx: -14, dy: -2 },
            { p: C1, label: "C'", dx: 12, dy: 12 },
            { p: D1, label: "D'", dx: 14, dy: -4 },
            { p: N, label: 'N', dx: 0, dy: -11, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_08_p3_q1': {
      // Three parallel planes: AB = 40, A'B' = 50, B'C' = 75 -> ratio 50/125 = 0.4
      return renderThreeParallelPlanes({
        ratioMid: 50 / 125,
        d1TopLbl: '40 cm',
        d2TopLbl: '50 cm',
        d2BotLbl: '75 cm',
      });
    }

    case 'ck1_08_p3_q3': {
      // Robot turning right 90° from O, first segment 10 m, ratio 3/4
      const O: Pt = [84, 52];
      const L0 = 192;
      const r = 0.75;
      // Right, down, left, up (turning right 90° each time)
      const dirs: Pt[] = [
        [1, 0],
        [0, 1],
        [-1, 0],
        [0, -1],
      ];
      const pts: Pt[] = [O];
      let cur = O;
      let len = L0;
      for (let i = 0; i < 16; i++) {
        const d = dirs[i % 4];
        cur = [cur[0] + d[0] * len, cur[1] + d[1] * len];
        pts.push(cur);
        len *= r;
      }
      return (
        <svg viewBox="0 0 360 232" className={SVG_FRAME_CLS}>
          <polyline
            points={pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}
            fill="none"
            stroke="#1d4ed8"
            strokeWidth="1.55"
            strokeLinejoin="miter"
          />
          {/* Right angle marks at first 3 turns */}
          <polyline points={rightAnglePoints(pts[1], pts[0], pts[2], 9)} fill="none" stroke="#334155" strokeWidth="1.05" />
          <polyline points={rightAnglePoints(pts[2], pts[1], pts[3], 9)} fill="none" stroke="#334155" strokeWidth="1.05" />
          <polyline points={rightAnglePoints(pts[3], pts[2], pts[4], 8)} fill="none" stroke="#334155" strokeWidth="1.05" />
          <text x={(pts[0][0] + pts[1][0]) / 2} y={O[1] - 10} fill="#0f172a" fontFamily={TIKZ_FONT} fontSize="13" textAnchor="middle">
            10 m
          </text>
          <text x={pts[1][0] + 24} y={(pts[1][1] + pts[2][1]) / 2 + 4} fill="#334155" fontFamily={TIKZ_FONT} fontSize="12" textAnchor="middle">
            7,5 m
          </text>
          {renderTikzPts([
            { p: pts[0], label: 'O', dx: -13, dy: 4, color: '#0f172a' },
            { p: pts[1], label: 'A_1', dx: 14, dy: -6, color: '#1d4ed8', r: 2.1 },
            { p: pts[2], label: 'A_2', dx: 14, dy: 12, color: '#1d4ed8', r: 2.1 },
            { p: pts[3], label: 'A_3', dx: -15, dy: 12, color: '#1d4ed8', r: 2.1 },
          ])}
        </svg>
      );
    }

    case 'ck1_08_p4_q2': {
      // Triangular pyramid S.ABC; P mid BC, Q ∈ AC (AQ = 3QC), M ∈ SA (SM = 2MA), N mid SB
      const S = TETRA.A;
      const A = TETRA.B;
      const B = TETRA.C;
      const C = TETRA.D;
      const P = mid(B, C);
      const Q = lerp(A, C, 3 / 4);
      const M = lerp(S, A, 2 / 3);
      const N = mid(S, B);
      return (
        <svg viewBox="0 0 410 268" className={SVG_FRAME_CLS}>
          <polygon
            points={`${S[0]},${S[1]} ${P[0]},${P[1]} ${Q[0]},${Q[1]}`}
            fill="#0f766e"
            fillOpacity="0.08"
          />
          {/* Hidden base edge AC */}
          <TikzLine a={A} b={C} variant="dashed" />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={A} variant="solid" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={A} b={B} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          {/* Plane (SPQ): SP on front-right face SBC (solid), SQ on back face SAC (dashed), PQ on base (dashed) */}
          <TikzLine a={S} b={P} stroke="#0f766e" strokeWidth={1.55} />
          <TikzLine a={S} b={Q} stroke="#0f766e" strokeWidth={1.4} dashed />
          <TikzLine a={P} b={Q} stroke="#0f766e" strokeWidth={1.4} dashed />
          {/* MN on visible front-left face SAB (solid) */}
          <TikzLine a={M} b={N} variant="accent" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 5 },
            { p: B, label: 'B', dx: 0, dy: 16 },
            { p: C, label: 'C', dx: 13, dy: 5 },
            { p: P, label: 'P', dx: 11, dy: 12, color: '#0f766e' },
            { p: Q, label: 'Q', dx: 0, dy: -10, color: '#0f766e' },
            { p: M, label: 'M', dx: -14, dy: -2, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 13, dy: -2, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_08_p4_q3': {
      // Tetrahedron ABCD; G_1, G_2, G_3 centroids of ABC, ACD, ABD
      const { A, B, C, D } = TETRA;
      const I = mid(B, C);
      const J = mid(C, D);
      const K = mid(B, D);
      const G1 = centroid(A, B, C);
      const G2 = centroid(A, C, D);
      const G3 = centroid(A, B, D);
      return (
        <svg viewBox="0 0 410 268" className={SVG_FRAME_CLS}>
          <polygon
            points={`${G1[0]},${G1[1]} ${G2[0]},${G2[1]} ${G3[0]},${G3[1]}`}
            fill="#3b82f6"
            fillOpacity="0.11"
          />
          <TikzLine a={B} b={D} variant="dashed" />
          <TikzLine a={A} b={B} variant="solid" />
          <TikzLine a={A} b={C} variant="solid" />
          <TikzLine a={A} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* Light medians AI (front-left solid), AJ (front-right solid), AK (back dashed) */}
          <TikzLine a={A} b={I} stroke="#94a3b8" strokeWidth={1.0} />
          <TikzLine a={A} b={J} stroke="#94a3b8" strokeWidth={1.0} />
          <TikzLine a={A} b={K} variant="aux" />
          {/* Triangle G_1 G_2 G_3 inside tetrahedron */}
          <TikzLine a={G1} b={G2} variant="accentDashed" />
          <TikzLine a={G2} b={G3} variant="accentDashed" />
          <TikzLine a={G1} b={G3} variant="accentDashed" />
          {renderTikzPts([
            { p: A, label: 'A', dx: 0, dy: -8 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 0, dy: 16 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: G1, label: 'G_1', dx: -16, dy: 4, color: '#1d4ed8' },
            { p: G2, label: 'G_2', dx: 16, dy: 4, color: '#1d4ed8' },
            { p: G3, label: 'G_3', dx: 14, dy: -10, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    // =========================================================================
    // ĐỀ ÔN CK1 09 (Đề 3)
    // =========================================================================

    case 'ck1_09_p2_q1': {
      // S.ABCD square tâm O; G_1, G_2 centroids of SAB, SAD; K ∈ BC
      const { S, A, B, C, D, O } = PYR;
      const Mab = mid(A, B);
      const Mad = mid(A, D);
      const G1 = centroid(S, A, B);
      const G2 = centroid(S, A, D);
      const K = lerp(B, C, 0.55);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <polygon
            points={`${G1[0]},${G1[1]} ${G2[0]},${G2[1]} ${K[0]},${K[1]}`}
            fill="#3b82f6"
            fillOpacity="0.09"
          />
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          {/* Medians on hidden back faces SAB, SAD */}
          <TikzLine a={S} b={Mab} variant="aux" />
          <TikzLine a={S} b={Mad} variant="aux" />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* Plane (KG_1G_2) inside pyramid */}
          <TikzLine a={G1} b={G2} variant="accentDashed" />
          <TikzLine a={K} b={G1} variant="accentDashed" />
          <TikzLine a={K} b={G2} variant="accentDashed" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: O, label: 'O', dx: 12, dy: 10, color: '#475569', r: 2.1 },
            { p: G1, label: 'G_1', dx: -16, dy: -2, color: '#1d4ed8' },
            { p: G2, label: 'G_2', dx: 14, dy: -6, color: '#1d4ed8' },
            { p: K, label: 'K', dx: 0, dy: 16, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_09_p3_q1': {
      // Three parallel planes: AB = 21, AC = 56, A'C' = 64 -> ratio 21/56 = 0.375
      return renderThreeParallelPlanes({
        ratioMid: 21 / 56,
        d1TopLbl: '21 cm',
      });
    }

    case 'ck1_09_p3_q3': {
      // Circles C_1, C_2, C_3, C_4 with radii R_1 = 6, R_{n+1} = R_n / 2 (arranged tangentially along a baseline)
      const baseY = 188;
      const r1 = 76;
      const circles = [0, 1, 2, 3, 4].map((k) => {
        const r = r1 / Math.pow(2, k);
        return { k, r };
      });
      // Place externally tangent along baseline y = baseY
      const placed: Array<{ k: number; r: number; cx: number; cy: number }> = [];
      let prevCx = 104;
      for (let i = 0; i < circles.length; i++) {
        const r = circles[i].r;
        const cx = i === 0 ? prevCx : prevCx + 2 * Math.sqrt(circles[i - 1].r * r);
        placed.push({ k: i, r, cx, cy: baseY - r });
        prevCx = cx;
      }
      const fills = ['#dbeafe', '#bfdbfe', '#93c5fd', '#60a5fa', '#3b82f6'];
      return (
        <svg viewBox="0 0 380 218" className={SVG_FRAME_CLS}>
          <TikzLine a={[22, baseY]} b={[358, baseY]} stroke="#64748b" strokeWidth={1.15} />
          {placed.map((c) => (
            <circle
              key={c.k}
              cx={c.cx}
              cy={c.cy}
              r={c.r}
              fill={fills[c.k]}
              fillOpacity="0.65"
              stroke="#0f172a"
              strokeWidth={c.k < 3 ? 1.35 : 1.0}
            />
          ))}
          {/* Radius R_1 = 6 cm on C_1 */}
          <TikzLine a={[placed[0].cx, placed[0].cy]} b={[placed[0].cx + r1 * 0.707, placed[0].cy - r1 * 0.707]} variant="accent" strokeWidth={1.3} />
          <circle cx={placed[0].cx} cy={placed[0].cy} r="2.2" fill="#0f172a" />
          <text
            x={placed[0].cx + 22}
            y={placed[0].cy - 34}
            fill="#1d4ed8"
            fontFamily={TIKZ_FONT}
            fontSize="12.5"
            fontStyle="italic"
            fontWeight="600"
          >
            {renderMathLabel('R_1', 12.5)} = 6 cm
          </text>
          {placed.slice(0, 3).map((c) => (
            <text
              key={c.k}
              x={c.cx}
              y={baseY + 18}
              fill="#0f172a"
              fontFamily={TIKZ_FONT}
              fontSize="13"
              fontStyle="italic"
              fontWeight="600"
              textAnchor="middle"
            >
              {renderMathLabel(`C_${c.k + 1}`, 13)}
            </text>
          ))}
          <text x={placed[3].cx + 18} y={baseY + 18} fill="#475569" fontFamily={TIKZ_FONT} fontSize="14" textAnchor="middle">
            …
          </text>
        </svg>
      );
    }

    case 'ck1_09_p4_q2': {
      // Triangular prism ABC.A'B'C'; M mid AA', N ∈ BB' with BN = 2NB'
      const { A, B, C, A1, B1, C1 } = PRISM_TRI;
      const M = mid(A, A1);
      const N = lerp(B, B1, 2 / 3);
      return (
        <svg viewBox="0 0 430 272" className={SVG_FRAME_CLS}>
          <polygon
            points={`${C[0]},${C[1]} ${M[0]},${M[1]} ${N[0]},${N[1]}`}
            fill="#3b82f6"
            fillOpacity="0.09"
          />
          <TikzLine a={A} b={C} variant="dashed" />
          <TikzLine a={A} b={B} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={A1} b={B1} variant="solid" />
          <TikzLine a={B1} b={C1} variant="solid" />
          <TikzLine a={A1} b={C1} variant="solid" />
          <TikzLine a={A} b={A1} variant="solid" />
          <TikzLine a={B} b={B1} variant="solid" />
          <TikzLine a={C} b={C1} variant="solid" />
          {/* Plane (CMN): MN on front-left face ABB'A' (solid), CN on front-right face BCC'B' (solid), CM on back face ACC'A' (dashed) */}
          <TikzLine a={M} b={N} variant="accent" />
          <TikzLine a={C} b={N} variant="accent" />
          <TikzLine a={C} b={M} variant="accentDashed" />
          {/* Diagonal A'B on visible front-left face ABB'A' (solid) */}
          <TikzLine a={A1} b={B} stroke="#0f766e" strokeWidth={1.45} />
          {renderTikzPts([
            { p: A, label: 'A', dx: -13, dy: 5 },
            { p: B, label: 'B', dx: 0, dy: 16 },
            { p: C, label: 'C', dx: 13, dy: 5 },
            { p: A1, label: "A'", dx: -14, dy: -4 },
            { p: B1, label: "B'", dx: 12, dy: 12 },
            { p: C1, label: "C'", dx: 14, dy: -4 },
            { p: M, label: 'M', dx: -14, dy: 0, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 14, dy: -3, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_09_p4_q3': {
      // S.ABCD HBH tâm O; M, N, P mid BC, CD, SC
      const { S, A, B, C, D, O } = PYR;
      const M = mid(B, C);
      const N = mid(C, D);
      const P = mid(S, C);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <polygon
            points={`${M[0]},${M[1]} ${N[0]},${N[1]} ${P[0]},${P[1]}`}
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
          {/* Plane (MNP): PM on front face SBC (solid), PN on front-right face SCD (solid), MN on base (dashed) */}
          <TikzLine a={P} b={M} variant="accent" />
          <TikzLine a={P} b={N} variant="accent" />
          <TikzLine a={M} b={N} variant="accentDashed" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: O, label: 'O', dx: -11, dy: 12, color: '#475569', r: 2.1 },
            { p: M, label: 'M', dx: 0, dy: 16, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 14, dy: 8, color: '#1d4ed8' },
            { p: P, label: 'P', dx: -13, dy: -2, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    // =========================================================================
    // ĐỀ ÔN CK1 10 (Đề 4)
    // =========================================================================

    case 'ck1_10_p2_q1': {
      // Quadrangular prism ABCD.A'B'C'D' with trapezoid base AB // CD, AB > CD; M ∈ A'D'
      const A: Pt = [52, 184];
      const B: Pt = [362, 184];
      const D: Pt = [108, 244];
      const C: Pt = [268, 244];
      const dx = 18;
      const dy = -126;
      const A1: Pt = [A[0] + dx, A[1] + dy];
      const B1: Pt = [B[0] + dx, B[1] + dy];
      const C1: Pt = [C[0] + dx, C[1] + dy];
      const D1: Pt = [D[0] + dx, D[1] + dy];
      const M = lerp(A1, D1, 0.55);
      return (
        <svg viewBox="0 0 430 270" className={SVG_FRAME_CLS}>
          <polygon
            points={`${M[0]},${M[1]} ${C[0]},${C[1]} ${D[0]},${D[1]}`}
            fill="#3b82f6"
            fillOpacity="0.09"
          />
          {/* Hidden back bottom edge AB */}
          <TikzLine a={A} b={B} variant="dashed" />
          {/* Visible prism edges */}
          <TikzLine a={A} b={D} variant="solid" />
          <TikzLine a={D} b={C} variant="solid" />
          <TikzLine a={C} b={B} variant="solid" />
          <TikzLine a={A1} b={B1} variant="solid" />
          <TikzLine a={B1} b={C1} variant="solid" />
          <TikzLine a={C1} b={D1} variant="solid" />
          <TikzLine a={D1} b={A1} variant="solid" />
          <TikzLine a={A} b={A1} variant="solid" />
          <TikzLine a={B} b={B1} variant="solid" />
          <TikzLine a={C} b={C1} variant="solid" />
          <TikzLine a={D} b={D1} variant="solid" />
          {/* Plane (MCD): MD on visible front-left face ADD'A' (solid), MC interior (dashed) */}
          <TikzLine a={M} b={D} variant="accent" />
          <TikzLine a={M} b={C} variant="accentDashed" />
          {renderTikzPts([
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: 13, dy: 4 },
            { p: C, label: 'C', dx: 11, dy: 12 },
            { p: D, label: 'D', dx: -11, dy: 12 },
            { p: A1, label: "A'", dx: -13, dy: -4 },
            { p: B1, label: "B'", dx: 13, dy: -4 },
            { p: C1, label: "C'", dx: 12, dy: 12 },
            { p: D1, label: "D'", dx: -11, dy: 13 },
            { p: M, label: 'M', dx: -15, dy: 3, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_10_p3_q1': {
      // Three parallel planes: BC = 45, A'B' = 28, A'C' = 70 -> ratio 28/70 = 0.4
      return renderThreeParallelPlanes({
        ratioMid: 28 / 70,
        d1BotLbl: '45 cm',
        d2TopLbl: '28 cm',
      });
    }

    case 'ck1_10_p4_q2': {
      // Parallelepiped ABCD.A'B'C'D'; M mid BB'; plane (AMC')
      const { A, B, C, D, A1, B1, C1, D1 } = BOX;
      const M = mid(B, B1);
      return (
        <svg viewBox="0 0 430 268" className={SVG_FRAME_CLS}>
          <polygon
            points={`${A[0]},${A[1]} ${M[0]},${M[1]} ${C1[0]},${C1[1]}`}
            fill="#3b82f6"
            fillOpacity="0.1"
          />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={A1} variant="dashed" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          <TikzLine a={A1} b={B1} variant="solid" />
          <TikzLine a={B1} b={C1} variant="solid" />
          <TikzLine a={C1} b={D1} variant="solid" />
          <TikzLine a={D1} b={A1} variant="solid" />
          <TikzLine a={B} b={B1} variant="solid" />
          <TikzLine a={C} b={C1} variant="solid" />
          <TikzLine a={D} b={D1} variant="solid" />
          {/* Plane (AMC'): MC' on front face BCC'B' (solid); AM on back-left face ABB'A' (dashed); AC' interior (dashed) */}
          <TikzLine a={M} b={C1} variant="accent" />
          <TikzLine a={A} b={M} variant="accentDashed" />
          <TikzLine a={A} b={C1} variant="accentDashed" />
          {renderTicks(B, M, 1, '#0f172a', 3.5)}
          {renderTicks(M, B1, 1, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: A, label: 'A', dx: -13, dy: -2 },
            { p: B, label: 'B', dx: -13, dy: 6 },
            { p: C, label: 'C', dx: 12, dy: 10 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: A1, label: "A'", dx: -11, dy: -8 },
            { p: B1, label: "B'", dx: -14, dy: -2 },
            { p: C1, label: "C'", dx: 12, dy: 12 },
            { p: D1, label: "D'", dx: 14, dy: -4 },
            { p: M, label: 'M', dx: -14, dy: 2, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_10_p4_q3': {
      // Parallelepiped ABCD.A'B'C'D'; M, N, P, Q mid AB, AD, B'C', C'D'
      const { A, B, C, D, A1, B1, C1, D1 } = BOX;
      const M = mid(A, B);
      const N = mid(A, D);
      const P = mid(B1, C1);
      const Q = mid(C1, D1);
      return (
        <svg viewBox="0 0 430 268" className={SVG_FRAME_CLS}>
          <polygon
            points={`${M[0]},${M[1]} ${N[0]},${N[1]} ${C1[0]},${C1[1]}`}
            fill="#3b82f6"
            fillOpacity="0.1"
          />
          <polygon
            points={`${A[0]},${A[1]} ${P[0]},${P[1]} ${Q[0]},${Q[1]}`}
            fill="#0f766e"
            fillOpacity="0.1"
          />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={A1} variant="dashed" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          <TikzLine a={A1} b={B1} variant="solid" />
          <TikzLine a={B1} b={C1} variant="solid" />
          <TikzLine a={C1} b={D1} variant="solid" />
          <TikzLine a={D1} b={A1} variant="solid" />
          <TikzLine a={B} b={B1} variant="solid" />
          <TikzLine a={C} b={C1} variant="solid" />
          <TikzLine a={D} b={D1} variant="solid" />
          {/* Plane (MNC') inside box */}
          <TikzLine a={M} b={N} variant="accentDashed" />
          <TikzLine a={M} b={C1} variant="accentDashed" />
          <TikzLine a={N} b={C1} variant="accentDashed" />
          {/* Plane (APQ): PQ on top face (solid), AP & AQ interior (dashed) */}
          <TikzLine a={P} b={Q} stroke="#0f766e" strokeWidth={1.6} />
          <TikzLine a={A} b={P} stroke="#0f766e" strokeWidth={1.45} dashed />
          <TikzLine a={A} b={Q} stroke="#0f766e" strokeWidth={1.45} dashed />
          {renderTikzPts([
            { p: A, label: 'A', dx: -13, dy: -2 },
            { p: B, label: 'B', dx: -13, dy: 6 },
            { p: C, label: 'C', dx: 12, dy: 10 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: A1, label: "A'", dx: -11, dy: -8 },
            { p: B1, label: "B'", dx: -14, dy: -2 },
            { p: C1, label: "C'", dx: 12, dy: 12 },
            { p: D1, label: "D'", dx: 14, dy: -4 },
            { p: M, label: 'M', dx: -12, dy: 12, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 0, dy: -10, color: '#1d4ed8' },
            { p: P, label: 'P', dx: 0, dy: -10, color: '#0f766e' },
            { p: Q, label: 'Q', dx: 15, dy: 4, color: '#0f766e' },
          ])}
        </svg>
      );
    }

    default:
      return null;
  }
}
