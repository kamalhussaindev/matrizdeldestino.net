import { describe, expect, it } from 'vitest';
import { calculate } from './calculate';
import { calculateCouple } from './couple';

describe('calculateCouple', () => {
  const a = calculate({ day: 15, month: 7, year: 1990 });
  const b = calculate({ day: 29, month: 12, year: 1985 });
  const c = calculateCouple(a, b);

  it('sums each point of both matrices and reduces it', () => {
    // A 15+11=26→8, B 7+12=19, C 19+5=24→6, D 5+10=15, E 10+11=21
    expect([c.A, c.B, c.C, c.D, c.E]).toEqual([8, 19, 6, 15, 21]);
  });

  it('builds the couple karmic tail and money point from the summed points', () => {
    // karmic tail D,D1,D2: [5+10, 20+4, 15+21] → [15, 6, 9]; money 19+8=27→9
    expect(c.karmicTail).toEqual([15, 6, 9]);
    expect(c.money).toBe(9);
  });

  it('is symmetric', () => {
    expect(calculateCouple(b, a)).toEqual(c);
  });
});
