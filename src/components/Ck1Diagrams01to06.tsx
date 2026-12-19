import React from 'react';
import {
  Pt,
  PYR,
  TETRA,
  TRAP_AB,
  BOX,
  PRISM_TRI,
  SVG_FRAME_CLS,
  TikzLine,
  lerp,
  mid,
  intersect,
  renderTicks,
  renderTikzPts,
} from './tikzSvgHelpers';

/**
 * Authentic LaTeX / TikZ 3D spatial geometry diagrams for Đề ôn CK1 01 – 06.
 * Unified open-perspective projection, exact visibility (solid visible / dashed hidden),
 * white-halo italic math labels, and zero solution spoilers.
 */
export function renderCk1Diagrams01to06(type: string): React.ReactNode | null {
  switch (type) {
    // =========================================================================
    // ĐỀ ÔN CK1 01
    // =========================================================================

    case 'prism_abc_a1b1c1_oblique': {
      // Triangular prism ABC.A'B'C'
      const { A, B, C, A1, B1, C1 } = PRISM_TRI;
      return (
        <svg viewBox="0 0 430 270" className={SVG_FRAME_CLS}>
          <TikzLine a={A} b={C} variant="dashed" />
          <TikzLine a={A} b={B} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={A1} b={B1} variant="solid" />
          <TikzLine a={B1} b={C1} variant="solid" />
          <TikzLine a={A1} b={C1} variant="solid" />
          <TikzLine a={A} b={A1} variant="solid" />
          <TikzLine a={B} b={B1} variant="solid" />
          <TikzLine a={C} b={C1} variant="solid" />
          {renderTikzPts([
            { p: A, label: 'A', dx: -13, dy: 5 },
            { p: B, label: 'B', dx: 0, dy: 16 },
            { p: C, label: 'C', dx: 13, dy: 5 },
            { p: A1, label: "A'", dx: -14, dy: -4 },
            { p: B1, label: "B'", dx: -12, dy: 12 },
            { p: C1, label: "C'", dx: 14, dy: -4 },
          ])}
        </svg>
      );
    }

    case 'ck1_01_p2_q1': {
      // S.ABCD parallelogram tâm O; M, N mid SA, SD; plane (OMN)
      const { S, A, B, C, D, O } = PYR;
      const M = mid(S, A);
      const N = mid(S, D);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <polygon
            points={`${O[0]},${O[1]} ${M[0]},${M[1]} ${N[0]},${N[1]}`}
            fill="#3b82f6"
            fillOpacity="0.1"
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
          {/* Plane (OMN): MN on hidden back face SAD (dashed), OM & ON interior (dashed) */}
          <TikzLine a={M} b={N} variant="accentDashed" />
          <TikzLine a={O} b={M} variant="accentDashed" />
          <TikzLine a={O} b={N} variant="accentDashed" />
          {renderTicks(S, M, 1, '#0f172a', 3.5)}
          {renderTicks(M, A, 1, '#0f172a', 3.5)}
          {renderTicks(S, N, 2, '#0f172a', 3.5)}
          {renderTicks(N, D, 2, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: O, label: 'O', dx: 0, dy: 16, color: '#1d4ed8' },
            { p: M, label: 'M', dx: -14, dy: -1, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 14, dy: -4, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_01_p4_q2': {
      // S.ABCD trapezoid large base AB (AB // CD, AB > CD); M mid SC
      const { S, A, B, C, D } = TRAP_AB;
      const M = mid(S, C);
      return (
        <svg viewBox="0 0 430 268" className={SVG_FRAME_CLS}>
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          <TikzLine a={S} b={A} variant="solid" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={A} b={D} variant="solid" />
          <TikzLine a={D} b={C} variant="solid" />
          <TikzLine a={C} b={B} variant="solid" />
          {/* Line AM interior (dashed) */}
          <TikzLine a={A} b={M} variant="accentDashed" />
          {renderTicks(S, M, 1, '#0f172a', 3.5)}
          {renderTicks(M, C, 1, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: 13, dy: 4 },
            { p: C, label: 'C', dx: 12, dy: 11 },
            { p: D, label: 'D', dx: -12, dy: 11 },
            { p: M, label: 'M', dx: 14, dy: -2, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    // =========================================================================
    // ĐỀ ÔN CK1 02
    // =========================================================================

    case 'pyramid_sabcd_base_ck1_02': {
      // S.ABCD parallelogram base (clean TikZ view)
      const { S, A, B, C, D } = PYR;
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
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
          ])}
        </svg>
      );
    }

    case 'pyramid_sabcd_omn_ck1_02': {
      // S.ABCD parallelogram tâm O; M, N mid SB, SC; plane (OMN)
      const { S, A, B, C, D, O } = PYR;
      const M = mid(S, B);
      const N = mid(S, C);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <polygon
            points={`${O[0]},${O[1]} ${M[0]},${M[1]} ${N[0]},${N[1]}`}
            fill="#3b82f6"
            fillOpacity="0.1"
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
          {/* MN on visible front face SBC (solid); OM & ON interior (dashed) */}
          <TikzLine a={M} b={N} variant="accent" />
          <TikzLine a={O} b={M} variant="accentDashed" />
          <TikzLine a={O} b={N} variant="accentDashed" />
          {renderTicks(S, M, 1, '#0f172a', 3.5)}
          {renderTicks(M, B, 1, '#0f172a', 3.5)}
          {renderTicks(S, N, 2, '#0f172a', 3.5)}
          {renderTicks(N, C, 2, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: O, label: 'O', dx: 0, dy: 16, color: '#1d4ed8' },
            { p: M, label: 'M', dx: -14, dy: -2, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 14, dy: -2, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_02_p4_q2': {
      // Tetrahedron ABCD; M mid BC, CN = 2ND, AP = 2PD; plane (MNP)
      const { A, B, C, D } = TETRA;
      const M = mid(B, C);
      const N = lerp(C, D, 2 / 3);
      const P = lerp(A, D, 2 / 3);
      return (
        <svg viewBox="0 0 410 268" className={SVG_FRAME_CLS}>
          <polygon
            points={`${M[0]},${M[1]} ${N[0]},${N[1]} ${P[0]},${P[1]}`}
            fill="#3b82f6"
            fillOpacity="0.1"
          />
          <TikzLine a={B} b={D} variant="dashed" />
          <TikzLine a={A} b={B} variant="solid" />
          <TikzLine a={A} b={C} variant="solid" />
          <TikzLine a={A} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* Plane (MNP): NP on front-right face ACD (solid); MN on base (dashed), MP interior (dashed) */}
          <TikzLine a={N} b={P} variant="accent" />
          <TikzLine a={M} b={N} variant="accentDashed" />
          <TikzLine a={M} b={P} variant="accentDashed" />
          {renderTicks(B, M, 1, '#0f172a', 3.5)}
          {renderTicks(M, C, 1, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: A, label: 'A', dx: 0, dy: -8 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 0, dy: 16 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: M, label: 'M', dx: -12, dy: 12, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 11, dy: 12, color: '#1d4ed8' },
            { p: P, label: 'P', dx: 14, dy: -5, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'ck1_02_p4_q3': {
      // Tetrahedron ABCD; M mid BC, CN = 2ND, AP = 2PD; line BP & plane (AMN)
      const { A, B, C, D } = TETRA;
      const M = mid(B, C);
      const N = lerp(C, D, 2 / 3);
      const P = lerp(A, D, 2 / 3);
      return (
        <svg viewBox="0 0 410 268" className={SVG_FRAME_CLS}>
          <polygon
            points={`${A[0]},${A[1]} ${M[0]},${M[1]} ${N[0]},${N[1]}`}
            fill="#3b82f6"
            fillOpacity="0.09"
          />
          <TikzLine a={B} b={D} variant="dashed" />
          <TikzLine a={A} b={B} variant="solid" />
          <TikzLine a={A} b={C} variant="solid" />
          <TikzLine a={A} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* Plane (AMN): AM on ABC (solid), AN on ACD (solid), MN on base (dashed) */}
          <TikzLine a={A} b={M} variant="accent" />
          <TikzLine a={A} b={N} variant="accent" />
          <TikzLine a={M} b={N} variant="accentDashed" />
          {/* Line BP on hidden back face ABD (dashed) */}
          <TikzLine a={B} b={P} stroke="#0f766e" strokeWidth={1.5} dashed />
          {renderTikzPts([
            { p: A, label: 'A', dx: 0, dy: -8 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 0, dy: 16 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: M, label: 'M', dx: -12, dy: 12, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 11, dy: 12, color: '#1d4ed8' },
            { p: P, label: 'P', dx: 14, dy: -5, color: '#0f766e' },
          ])}
        </svg>
      );
    }

    // =========================================================================
    // ĐỀ ÔN CK1 03
    // =========================================================================

    case 'pyramid_sabcd_omn_sasb_ck1_03': {
      // S.ABCD parallelogram tâm O; M, N mid SA, SB; plane (OMN)
      const { S, A, B, C, D, O } = PYR;
      const M = mid(S, A);
      const N = mid(S, B);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <polygon
            points={`${O[0]},${O[1]} ${M[0]},${M[1]} ${N[0]},${N[1]}`}
            fill="#3b82f6"
            fillOpacity="0.1"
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
          {/* Plane (OMN): MN on hidden back-left face SAB (dashed); OM, ON interior (dashed) */}
          <TikzLine a={M} b={N} variant="accentDashed" />
          <TikzLine a={O} b={M} variant="accentDashed" />
          <TikzLine a={O} b={N} variant="accentDashed" />
          {renderTicks(S, N, 1, '#0f172a', 3.5)}
          {renderTicks(N, B, 1, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: O, label: 'O', dx: 0, dy: 16, color: '#1d4ed8' },
            { p: M, label: 'M', dx: 13, dy: -2, color: '#1d4ed8' },
            { p: N, label: 'N', dx: -14, dy: -2, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'pyramid_trapezoid_m_ck1_03': {
      // S.ABCD trapezoid large base AB (AB // CD, AB > CD); M mid SD; line BM & plane (SAC)
      const { S, A, B, C, D } = TRAP_AB;
      const M = mid(S, D);
      return (
        <svg viewBox="0 0 430 268" className={SVG_FRAME_CLS}>
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          <TikzLine a={S} b={A} variant="solid" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={A} b={D} variant="solid" />
          <TikzLine a={D} b={C} variant="solid" />
          <TikzLine a={C} b={B} variant="solid" />
          {/* Line BM interior (dashed) */}
          <TikzLine a={B} b={M} variant="accentDashed" />
          {renderTicks(S, M, 1, '#0f172a', 3.5)}
          {renderTicks(M, D, 1, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: 13, dy: 4 },
            { p: C, label: 'C', dx: 12, dy: 11 },
            { p: D, label: 'D', dx: -12, dy: 11 },
            { p: M, label: 'M', dx: -14, dy: -2, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'pyramid_sabcd_omn_sasd_ck1_03': {
      // S.ABCD parallelogram tâm O; M, N mid SA, SD; (OMN) // (SBC)
      const { S, A, B, C, D, O } = PYR;
      const M = mid(S, A);
      const N = mid(S, D);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <polygon
            points={`${O[0]},${O[1]} ${M[0]},${M[1]} ${N[0]},${N[1]}`}
            fill="#3b82f6"
            fillOpacity="0.1"
          />
          <polygon
            points={`${S[0]},${S[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`}
            fill="#0f766e"
            fillOpacity="0.06"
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
          <TikzLine a={M} b={N} variant="accentDashed" />
          <TikzLine a={O} b={M} variant="accentDashed" />
          <TikzLine a={O} b={N} variant="accentDashed" />
          {renderTicks(S, N, 1, '#0f172a', 3.5)}
          {renderTicks(N, D, 1, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: O, label: 'O', dx: 0, dy: 16, color: '#1d4ed8' },
            { p: M, label: 'M', dx: -14, dy: -1, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 14, dy: -4, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    // =========================================================================
    // ĐỀ ÔN CK1 04
    // =========================================================================

    case 'tetrahedron_abcd_mnp_ck1_04': {
      // Tetrahedron ABCD; M, N mid AB, AC; P ∈ BD
      const { A, B, C, D } = TETRA;
      const M = mid(A, B);
      const N = mid(A, C);
      const P = lerp(B, D, 0.26);
      return (
        <svg viewBox="0 0 410 268" className={SVG_FRAME_CLS}>
          <polygon
            points={`${M[0]},${M[1]} ${N[0]},${N[1]} ${P[0]},${P[1]}`}
            fill="#3b82f6"
            fillOpacity="0.1"
          />
          <TikzLine a={B} b={D} variant="dashed" />
          <TikzLine a={A} b={B} variant="solid" />
          <TikzLine a={A} b={C} variant="solid" />
          <TikzLine a={A} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* MN on front-left face ABC (solid); MP on back face ABD (dashed), NP interior (dashed) */}
          <TikzLine a={M} b={N} variant="accent" />
          <TikzLine a={M} b={P} variant="accentDashed" />
          <TikzLine a={N} b={P} variant="accentDashed" />
          {renderTicks(A, M, 1, '#0f172a', 3.5)}
          {renderTicks(M, B, 1, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: A, label: 'A', dx: 0, dy: -8 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 0, dy: 16 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: M, label: 'M', dx: -14, dy: -2, color: '#1d4ed8' },
            { p: N, label: 'N', dx: -14, dy: 2, color: '#1d4ed8' },
            { p: P, label: 'P', dx: 6, dy: -11, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'pyramid_quad_m_sc_ck1_04': {
      // S.ABCD convex quad base (no parallel opposite sides); M mid SC
      const S: Pt = [156, 24];
      const A: Pt = [60, 174];
      const B: Pt = [138, 242];
      const C: Pt = [312, 232];
      const D: Pt = [366, 160];
      const M = mid(S, C);
      return (
        <svg viewBox="0 0 430 266" className={SVG_FRAME_CLS}>
          {/* Hidden back edge AD & base diagonals */}
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={A} variant="solid" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={A} b={B} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* Line AM interior (dashed) */}
          <TikzLine a={A} b={M} variant="accentDashed" />
          {renderTicks(S, M, 1, '#0f172a', 3.5)}
          {renderTicks(M, C, 1, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -4, dy: 16 },
            { p: C, label: 'C', dx: 12, dy: 11 },
            { p: D, label: 'D', dx: 14, dy: 3 },
            { p: M, label: 'M', dx: 14, dy: -2, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'box_abcd_bda1_b1d1c_ck1_04': {
      // Parallelepiped ABCD.A'B'C'D'; planes (BDA') // (B'D'C)
      const { A, B, C, D, A1, B1, C1, D1 } = BOX;
      return (
        <svg viewBox="0 0 430 268" className={SVG_FRAME_CLS}>
          <polygon
            points={`${B[0]},${B[1]} ${D[0]},${D[1]} ${A1[0]},${A1[1]}`}
            fill="#3b82f6"
            fillOpacity="0.1"
          />
          <polygon
            points={`${B1[0]},${B1[1]} ${D1[0]},${D1[1]} ${C[0]},${C[1]}`}
            fill="#0f766e"
            fillOpacity="0.1"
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
          {/* Plane (BDA'): all 3 edges on hidden back faces/base -> dashed */}
          <TikzLine a={B} b={D} variant="accentDashed" />
          <TikzLine a={A1} b={B} variant="accentDashed" />
          <TikzLine a={A1} b={D} variant="accentDashed" />
          {/* Plane (B'D'C): all 3 edges on visible top/front/right faces -> solid! */}
          <TikzLine a={B1} b={D1} stroke="#0f766e" strokeWidth={1.6} />
          <TikzLine a={B1} b={C} stroke="#0f766e" strokeWidth={1.6} />
          <TikzLine a={D1} b={C} stroke="#0f766e" strokeWidth={1.6} />
          {renderTikzPts([
            { p: A, label: 'A', dx: -13, dy: -2 },
            { p: B, label: 'B', dx: -13, dy: 6 },
            { p: C, label: 'C', dx: 12, dy: 11 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: A1, label: "A'", dx: -11, dy: -8 },
            { p: B1, label: "B'", dx: -14, dy: -2 },
            { p: C1, label: "C'", dx: 12, dy: 12 },
            { p: D1, label: "D'", dx: 14, dy: -4 },
          ])}
        </svg>
      );
    }

    // =========================================================================
    // ĐỀ ÔN CK1 05
    // =========================================================================

    case 'box_abcd_aba1_ck1_05': {
      // Parallelepiped ABCD.A'B'C'D' highlighting face (ABA') = (ABB'A')
      const { A, B, C, D, A1, B1, C1, D1 } = BOX;
      return (
        <svg viewBox="0 0 430 268" className={SVG_FRAME_CLS}>
          <polygon
            points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${B1[0]},${B1[1]} ${A1[0]},${A1[1]}`}
            fill="#3b82f6"
            fillOpacity="0.14"
          />
          <TikzLine a={A} b={B} variant="accentDashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={A1} variant="accentDashed" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          <TikzLine a={A1} b={B1} variant="accent" />
          <TikzLine a={B1} b={C1} variant="solid" />
          <TikzLine a={C1} b={D1} variant="solid" />
          <TikzLine a={D1} b={A1} variant="solid" />
          <TikzLine a={B} b={B1} variant="accent" />
          <TikzLine a={C} b={C1} variant="solid" />
          <TikzLine a={D} b={D1} variant="solid" />
          {renderTikzPts([
            { p: A, label: 'A', dx: -13, dy: -2, color: '#1d4ed8' },
            { p: B, label: 'B', dx: -13, dy: 6, color: '#1d4ed8' },
            { p: C, label: 'C', dx: 12, dy: 11 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: A1, label: "A'", dx: -11, dy: -8, color: '#1d4ed8' },
            { p: B1, label: "B'", dx: -14, dy: -2, color: '#1d4ed8' },
            { p: C1, label: "C'", dx: 12, dy: 12 },
            { p: D1, label: "D'", dx: 14, dy: -4 },
          ])}
        </svg>
      );
    }

    case 'pyramid_sabcd_mnp_ck1_05': {
      // FIXED viewing angle! S.ABCD parallelogram; M, N, P mid SA, AB, SD
      const { S, A, B, C, D } = PYR;
      const M = mid(S, A);
      const N = mid(A, B);
      const P = mid(S, D);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <polygon
            points={`${M[0]},${M[1]} ${N[0]},${N[1]} ${P[0]},${P[1]}`}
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
          {/* Plane (MNP): MN on back face SAB (dashed), MP on back face SAD (dashed), NP interior (dashed) */}
          <TikzLine a={M} b={N} variant="accentDashed" />
          <TikzLine a={M} b={P} variant="accentDashed" />
          <TikzLine a={N} b={P} variant="accentDashed" />
          {renderTicks(S, P, 1, '#0f172a', 3.5)}
          {renderTicks(P, D, 1, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 3 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: M, label: 'M', dx: -14, dy: -2, color: '#1d4ed8' },
            { p: N, label: 'N', dx: -13, dy: 11, color: '#1d4ed8' },
            { p: P, label: 'P', dx: 14, dy: -5, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'pyramid_quad_mno_sad_ck1_05': {
      // S.ABCD convex quad base; AM = 2MS, N mid SB, O = AC ∩ BD; plane (MNO) (no solution spoiler E, F, MF!)
      const S: Pt = [152, 24];
      const A: Pt = [60, 170];
      const B: Pt = [132, 238];
      const C: Pt = [308, 234];
      const D: Pt = [362, 160];
      const M = lerp(S, A, 1 / 3);
      const N = mid(S, B);
      const O = intersect(A, C, B, D);
      return (
        <svg viewBox="0 0 430 266" className={SVG_FRAME_CLS}>
          <polygon
            points={`${M[0]},${M[1]} ${N[0]},${N[1]} ${O[0]},${O[1]}`}
            fill="#3b82f6"
            fillOpacity="0.1"
          />
          {/* Hidden back base edge AD & diagonals */}
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={C} variant="aux" />
          <TikzLine a={B} b={D} variant="aux" />
          {/* Visible pyramid edges */}
          <TikzLine a={S} b={A} variant="solid" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={A} b={B} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* Plane (MNO): MN on visible front-left face SAB (solid); MO & NO interior (dashed) */}
          <TikzLine a={M} b={N} variant="accent" />
          <TikzLine a={M} b={O} variant="accentDashed" />
          <TikzLine a={N} b={O} variant="accentDashed" />
          {renderTicks(S, N, 1, '#0f172a', 3.5)}
          {renderTicks(N, B, 1, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -6, dy: 16 },
            { p: C, label: 'C', dx: 12, dy: 11 },
            { p: D, label: 'D', dx: 14, dy: 3 },
            { p: M, label: 'M', dx: -14, dy: -2, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 13, dy: -2, color: '#1d4ed8' },
            { p: O, label: 'O', dx: 12, dy: 10, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    // =========================================================================
    // ĐỀ ÔN CK1 06
    // =========================================================================

    case 'box_abcd_bcb1_ck1_06': {
      // Parallelepiped ABCD.A'B'C'D' highlighting front face (BCB') = (BCC'B')
      const { A, B, C, D, A1, B1, C1, D1 } = BOX;
      return (
        <svg viewBox="0 0 430 268" className={SVG_FRAME_CLS}>
          <polygon
            points={`${B[0]},${B[1]} ${C[0]},${C[1]} ${C1[0]},${C1[1]} ${B1[0]},${B1[1]}`}
            fill="#0f766e"
            fillOpacity="0.12"
          />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={A} b={A1} variant="dashed" />
          <TikzLine a={B} b={C} stroke="#0f766e" strokeWidth={1.7} />
          <TikzLine a={C} b={D} variant="solid" />
          <TikzLine a={A1} b={B1} variant="solid" />
          <TikzLine a={B1} b={C1} stroke="#0f766e" strokeWidth={1.7} />
          <TikzLine a={C1} b={D1} variant="solid" />
          <TikzLine a={D1} b={A1} variant="solid" />
          <TikzLine a={B} b={B1} stroke="#0f766e" strokeWidth={1.7} />
          <TikzLine a={C} b={C1} stroke="#0f766e" strokeWidth={1.7} />
          <TikzLine a={D} b={D1} variant="solid" />
          {renderTikzPts([
            { p: A, label: 'A', dx: -13, dy: -2 },
            { p: B, label: 'B', dx: -13, dy: 6, color: '#0f766e' },
            { p: C, label: 'C', dx: 12, dy: 11, color: '#0f766e' },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: A1, label: "A'", dx: -11, dy: -8 },
            { p: B1, label: "B'", dx: -14, dy: -2, color: '#0f766e' },
            { p: C1, label: "C'", dx: 12, dy: 12, color: '#0f766e' },
            { p: D1, label: "D'", dx: 14, dy: -4 },
          ])}
        </svg>
      );
    }

    case 'pyramid_sabcd_mnk_ck1_06': {
      // S.ABCD parallelogram; M, N, K mid SA, SD, DC; plane (MNK)
      const { S, A, B, C, D } = PYR;
      const M = mid(S, A);
      const N = mid(S, D);
      const K = mid(D, C);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <polygon
            points={`${M[0]},${M[1]} ${N[0]},${N[1]} ${K[0]},${K[1]}`}
            fill="#3b82f6"
            fillOpacity="0.1"
          />
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* NK on visible front-right face SCD (solid); MN on back face SAD (dashed); MK interior (dashed) */}
          <TikzLine a={N} b={K} variant="accent" />
          <TikzLine a={M} b={N} variant="accentDashed" />
          <TikzLine a={M} b={K} variant="accentDashed" />
          {renderTicks(S, N, 1, '#0f172a', 3.5)}
          {renderTicks(N, D, 1, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: M, label: 'M', dx: -14, dy: -2, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 14, dy: -5, color: '#1d4ed8' },
            { p: K, label: 'K', dx: 14, dy: 8, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'pyramid_square_mnpk_ck1_06': {
      // S.ABCD square side 8; M, N mid SB, SD; P ∈ DC (4DP = PC); K ∈ BC (BK = 1/5 BC)
      const { S, A, B, C, D } = PYR;
      const M = mid(S, B);
      const N = mid(S, D);
      const P = lerp(D, C, 0.2);
      const K = lerp(B, C, 0.2);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <polygon
            points={`${M[0]},${M[1]} ${N[0]},${N[1]} ${P[0]},${P[1]} ${K[0]},${K[1]}`}
            fill="#3b82f6"
            fillOpacity="0.09"
          />
          <TikzLine a={S} b={A} variant="dashed" />
          <TikzLine a={A} b={B} variant="dashed" />
          <TikzLine a={A} b={D} variant="dashed" />
          <TikzLine a={B} b={D} variant="aux" />
          <TikzLine a={S} b={B} variant="solid" />
          <TikzLine a={S} b={C} variant="solid" />
          <TikzLine a={S} b={D} variant="solid" />
          <TikzLine a={B} b={C} variant="solid" />
          <TikzLine a={C} b={D} variant="solid" />
          {/* MK on visible front face SBC (solid), NP on visible front-right face SCD (solid), MN & PK interior (dashed) */}
          <TikzLine a={M} b={K} variant="accent" />
          <TikzLine a={N} b={P} variant="accent" />
          <TikzLine a={M} b={N} variant="accentDashed" />
          <TikzLine a={P} b={K} variant="accentDashed" />
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: M, label: 'M', dx: -14, dy: -2, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 14, dy: -5, color: '#1d4ed8' },
            { p: P, label: 'P', dx: 14, dy: 6, color: '#1d4ed8' },
            { p: K, label: 'K', dx: 2, dy: 16, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    case 'pyramid_sabcd_mnc_sac_ck1_06': {
      // S.ABCD parallelogram tâm O; M, N mid SB, SD; planes (MNC) & (SAC) (wide-open >= 9.6° angles, no spoiler CI!)
      const S: Pt = [220, 22];
      const A: Pt = [88, 146];
      const B: Pt = [56, 238];
      const C: Pt = [296, 238];
      const D: Pt = [328, 146];
      const O = mid(A, C);
      const M = mid(S, B);
      const N = mid(S, D);
      return (
        <svg viewBox="0 0 430 264" className={SVG_FRAME_CLS}>
          <polygon
            points={`${M[0]},${M[1]} ${N[0]},${N[1]} ${C[0]},${C[1]}`}
            fill="#3b82f6"
            fillOpacity="0.09"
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
          {/* Plane (MNC): MC on front face SBC (solid), NC on right face SCD (solid), MN interior (dashed) */}
          <TikzLine a={M} b={C} variant="accent" />
          <TikzLine a={N} b={C} variant="accent" />
          <TikzLine a={M} b={N} variant="accentDashed" />
          {renderTicks(S, M, 1, '#0f172a', 3.5)}
          {renderTicks(M, B, 1, '#0f172a', 3.5)}
          {renderTikzPts([
            { p: S, label: 'S', dx: 0, dy: -8 },
            { p: A, label: 'A', dx: -13, dy: 4 },
            { p: B, label: 'B', dx: -13, dy: 5 },
            { p: C, label: 'C', dx: 12, dy: 9 },
            { p: D, label: 'D', dx: 13, dy: 5 },
            { p: O, label: 'O', dx: 0, dy: 16, color: '#475569', r: 2.1 },
            { p: M, label: 'M', dx: -14, dy: -4, color: '#1d4ed8' },
            { p: N, label: 'N', dx: 14, dy: -4, color: '#1d4ed8' },
          ])}
        </svg>
      );
    }

    default:
      return null;
  }
}
