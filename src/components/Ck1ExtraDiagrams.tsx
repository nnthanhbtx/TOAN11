import React from 'react';
import { renderCk1Diagrams01to06 } from './Ck1Diagrams01to06';
import { renderCk1Diagrams07to10 } from './Ck1Diagrams07to10';
import { renderCk1Diagrams11to15 } from './Ck1Diagrams11to15';
import { renderCk1Diagrams16to20 } from './Ck1Diagrams16to20';

export type Ck1ExtraDiagramType =
  | 'ck1_01_p2_q1'
  | 'ck1_01_p4_q2'
  | 'ck1_02_p4_q2'
  | 'ck1_02_p4_q3'
  | 'ck1_07_p2_q1'
  | 'ck1_07_p3_q1'
  | 'ck1_07_p3_q3'
  | 'ck1_07_p4_q2'
  | 'ck1_07_p4_q3'
  | 'ck1_08_p2_q1'
  | 'ck1_08_p3_q1'
  | 'ck1_08_p3_q3'
  | 'ck1_08_p4_q2'
  | 'ck1_08_p4_q3'
  | 'ck1_09_p2_q1'
  | 'ck1_09_p3_q1'
  | 'ck1_09_p3_q3'
  | 'ck1_09_p4_q2'
  | 'ck1_09_p4_q3'
  | 'ck1_10_p2_q1'
  | 'ck1_10_p3_q1'
  | 'ck1_10_p4_q2'
  | 'ck1_10_p4_q3'
  | 'ck1_11_p1_q3'
  | 'ck1_11_p2_q2'
  | 'ck1_11_p3_q1'
  | 'ck1_11_p4_q3'
  | 'ck1_12_p2_q2'
  | 'ck1_12_p3_q2'
  | 'ck1_12_p3_q4'
  | 'ck1_12_p4_q3'
  | 'ck1_13_p1_q9'
  | 'ck1_13_p1_q10'
  | 'ck1_13_p1_q12'
  | 'ck1_13_p2_q2'
  | 'ck1_13_p3_q3'
  | 'ck1_13_p3_q4'
  | 'ck1_14_p1_q4'
  | 'ck1_14_p2_q1'
  | 'ck1_14_p2_q2'
  | 'ck1_14_p3_q3'
  | 'ck1_14_p3_q4'
  | 'ck1_14_p4_q3'
  | 'ck1_15_p2_q1'
  | 'ck1_15_p3_q2'
  | 'ck1_15_p3_q3'
  | 'ck1_15_p3_q4'
  | 'ck1_15_p4_q3'
  | 'ck1_16_p1_q11'
  | 'ck1_16_p2_q1'
  | 'ck1_16_p2_q2'
  | 'ck1_16_p3_q4'
  | 'ck1_16_p4_q3'
  | 'ck1_17_p2_q1'
  | 'ck1_17_p3_q4'
  | 'ck1_17_p4_q3'
  | 'ck1_18_p2_q1'
  | 'ck1_18_p3_q4'
  | 'ck1_18_p4_q3'
  | 'ck1_19_p1_q4'
  | 'ck1_19_p2_q1'
  | 'ck1_19_p2_q2'
  | 'ck1_19_p3_q3'
  | 'ck1_19_p3_q4'
  | 'ck1_19_p4_q3'
  | 'ck1_20_p2_q2'
  | 'ck1_20_p3_q3'
  | 'ck1_20_p3_q4'
  | 'ck1_20_p4_q3';

export function renderCk1ExtraDiagram(type: string): React.ReactNode | null {
  return (
    renderCk1Diagrams01to06(type) ??
    renderCk1Diagrams07to10(type) ??
    renderCk1Diagrams11to15(type) ??
    renderCk1Diagrams16to20(type)
  );
}
