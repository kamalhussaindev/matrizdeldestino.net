import { toArcana } from './reduce';
import {
  buildChakras,
  buildFeminineLine,
  buildKarmicTail,
  buildMasculineLine,
  buildMoneyPoint,
} from './positions';
import type { MatrixPositions, MatrixPurposes, MatrixResult, RawPoints } from './types';

/**
 * Couple (compatibility) matrix: every point is the reduced sum of the same
 * point in both personal matrices (A = A1 + A2, B = B1 + B2, ...). This is
 * the method used by the reference couple calculator on soyhijadelaluna.com
 * (matrix-couple-chart plugin: n1_3 = day + day2, n3_3 = month + month2, ...).
 */
export function calculateCouple(a: MatrixResult, b: MatrixResult): MatrixPositions {
  const ra = a.positions.raw;
  const rb = b.positions.raw;
  const raw = Object.fromEntries(
    (Object.keys(ra) as (keyof RawPoints)[]).map((key) => [key, toArcana(ra[key] + rb[key])]),
  ) as unknown as RawPoints;

  const pa = a.positions.purposes;
  const pb = b.positions.purposes;
  const purposes = Object.fromEntries(
    (Object.keys(pa) as (keyof MatrixPurposes)[]).map((key) => [key, toArcana(pa[key] + pb[key])]),
  ) as unknown as MatrixPurposes;

  return {
    A: raw.a,
    B: raw.b,
    C: raw.c,
    D: raw.d,
    E: raw.e,
    masculine: buildMasculineLine(raw),
    feminine: buildFeminineLine(raw),
    karmicTail: buildKarmicTail(raw),
    money: buildMoneyPoint(raw),
    chakras: buildChakras(raw),
    purposes,
    raw,
  };
}
