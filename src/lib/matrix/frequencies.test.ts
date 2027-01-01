import { describe, expect, it } from 'vitest';
import { getFrequencies } from './frequencies';

const never = (row: number[]) => row.flatMap((n, arcano) => (arcano > 0 && n === 0 ? [arcano] : []));

describe('getFrequencies', () => {
  const { totalDates, counts } = getFrequencies();

  it('covers every birth date from 1900 to 2026', () => {
    expect(totalDates).toBe(46386);
    expect(counts.puntoE.reduce((a, b) => a + b, 0)).toBe(totalDates);
  });

  it('knows which arcanos can never be central', () => {
    expect(never(counts.puntoE)).toEqual([1, 2, 15, 17, 19, 21]);
  });

  it('knows arcano 1 only comes straight from the birth date', () => {
    expect(counts.A[1]).toBeGreaterThan(0);
    expect(counts.B[1]).toBeGreaterThan(0);
    for (const key of ['D', 'puntoE', 'colaKarmica', 'lineaDinero', 'lineaMasculina', 'lineaFemenina'] as const) {
      expect(counts[key][1]).toBe(0);
    }
  });
});
