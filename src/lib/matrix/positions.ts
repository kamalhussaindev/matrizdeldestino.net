import { toArcana } from './reduce';
import type { Arcana, ChakraPosition, MatrixPurposes, RawPoints } from './types';

/**
 * Mirrors the reference implementation's formula graph exactly
 * (`matriz-del-destino-calculadora`, core.py) for A–X and the F/G/H/I
 * 1/2-chains. Verified against golden fixtures in calculate.test.ts.
 */
export function buildRawPoints(a: Arcana, b: Arcana, c: Arcana): RawPoints {
  const d = toArcana(a + b + c);
  const e = toArcana(a + b + c + d);

  const f = toArcana(a + b);
  const g = toArcana(b + c);
  const h = toArcana(d + a);
  const i = toArcana(c + d);

  const j = toArcana(d + e);
  const n = toArcana(c + e);
  const l = toArcana(j + n);
  const m = toArcana(l + n);
  const k = toArcana(j + l);

  const q = toArcana(n + c);
  const r = toArcana(j + d);
  const s = toArcana(a + e);
  const t = toArcana(b + e);

  const o = toArcana(a + s);
  const p = toArcana(b + t);

  const u = toArcana(f + g + h + i);
  const v = toArcana(e + u);
  const w = toArcana(s + e);
  const x = toArcana(t + e);

  const f2 = toArcana(f + u);
  const f1 = toArcana(f + f2);
  const g2 = toArcana(g + u);
  const g1 = toArcana(g + g2);
  const i2 = toArcana(i + u);
  const i1 = toArcana(i + i2);
  const h2 = toArcana(h + u);
  const h1 = toArcana(h + h2);

  return {
    a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x,
    f1, f2, g1, g2, h1, h2, i1, i2,
  };
}

/** Verified against the reference implementation's `purposes` output. */
export function buildPurposes(raw: RawPoints): MatrixPurposes {
  const sky = toArcana(raw.b + raw.d);
  const earth = toArcana(raw.a + raw.c);
  const personal = toArcana(sky + earth);

  const female = toArcana(raw.g + raw.h);
  const male = toArcana(raw.f + raw.i);
  const social = toArcana(female + male);

  const general = toArcana(personal + social);
  const planetary = toArcana(social + general);

  return { personal, social, general, planetary, sky, earth, male, female };
}

/**
 * Karmic tail = the three points on the lower vertical, read from the
 * bottom: D, D1 (= D + D2) and D2 (= D + E). Cross-checked against
 * soyhijadelaluna.com for 15/07/1990 (5-20-15).
 */
export function buildKarmicTail(raw: RawPoints): Arcana[] {
  return [raw.d, raw.r, raw.j];
}

/**
 * The ancestral lines below are the F-chain (top-left corner, part of the
 * paternal diagonal F→I) and the G-chain (top-right corner, part of the
 * maternal diagonal G→H). Values match the inner diagonals of the
 * soyhijadelaluna.com chart for 15/07/1990.
 */
export function buildMasculineLine(raw: RawPoints): Arcana[] {
  return [raw.f, raw.f2, raw.f1];
}

export function buildFeminineLine(raw: RawPoints): Arcana[] {
  return [raw.g, raw.g2, raw.g1];
}

/**
 * Money point ("$") = L + N, where N = C + E and L = (D + E) + N. This is
 * the M raw point. Cross-checked against soyhijadelaluna.com for
 * 15/07/1990 ($ = 19).
 */
export function buildMoneyPoint(raw: RawPoints): Arcana {
  return raw.m;
}

/**
 * Health map (Natalia Ladini): each chakra takes a left-side point
 * (physical), a top-side point (energy) and their sum (emotions).
 * Cross-checked against the chakra table on soyhijadelaluna.com for
 * 15/07/1990: Sahasrara 15/7/22, Ajna 22/6/10, Vishuddha 7/17/6,
 * Anahata 17/9/8, Manipura 10/10/20, Svadhisthana 11/15/8, Muladhara 19/5/6.
 */
export function buildChakras(raw: RawPoints): ChakraPosition[] {
  const pairs: Array<[string, Arcana, Arcana]> = [
    ['Raíz', raw.c, raw.d],
    ['Sacro', raw.n, raw.j],
    ['Plexo solar', raw.e, raw.e],
    ['Corazón', raw.w, raw.x],
    ['Garganta', raw.s, raw.t],
    ['Tercer ojo', raw.o, raw.p],
    ['Corona', raw.a, raw.b],
  ];

  return pairs.map(([name, physical, energy]) => ({
    name,
    physical,
    energy,
    emotion: toArcana(physical + energy),
  }));
}
