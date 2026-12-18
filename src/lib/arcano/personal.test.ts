import { describe, expect, it } from 'vitest';
import { birthArcano, reductionSteps, yearArcano } from './personal';

describe('birthArcano', () => {
  it('sums day + month + year and reduces to 1–22', () => {
    expect(birthArcano(15, 7, 1990)).toBe(5); // 2012 → 5
    expect(birthArcano(29, 12, 1985)).toBe(10); // 2026 → 10
    expect(birthArcano(1, 1, 2000)).toBe(4); // 2002 → 4
  });

  it('reduces year-end dates correctly', () => {
    expect(birthArcano(31, 12, 1999)).toBe(8); // 2042 → 2+0+4+2 = 8
  });
});

describe('yearArcano', () => {
  it('uses the target year instead of the birth year', () => {
    expect(yearArcano(15, 7, 2027)).toBe(15); // 2049 → 15
    expect(yearArcano(29, 12, 2026)).toBe(15); // 2067 → 2+0+6+7 = 15
  });
});

describe('reductionSteps', () => {
  it('lists every intermediate total', () => {
    expect(reductionSteps(2049)).toEqual([2049, 15]);
    expect(reductionSteps(2099)).toEqual([2099, 20]);
    expect(reductionSteps(1999 + 9 + 9)).toEqual([2017, 10]);
  });
});
