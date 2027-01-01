import { calculate } from './calculate';
import type { MatrixPositions } from './types';

// Build-time statistics: how often each arcano lands in each position across
// every real birth date in the range. Some arcanos can never occupy certain
// positions (e.g. 17 is never the center), so pages must not claim otherwise.
export const FREQUENCY_FROM_YEAR = 1900;
export const FREQUENCY_TO_YEAR = 2026;

export const FREQUENCY_POSITIONS = [
  'A',
  'B',
  'C',
  'D',
  'puntoE',
  'colaKarmica',
  'lineaDinero',
  'lineaMasculina',
  'lineaFemenina',
] as const;

export type FrequencyPosition = (typeof FREQUENCY_POSITIONS)[number];

const valuesAt = (p: MatrixPositions): Record<FrequencyPosition, readonly number[]> => ({
  A: [p.A],
  B: [p.B],
  C: [p.C],
  D: [p.D],
  puntoE: [p.E],
  colaKarmica: p.karmicTail,
  lineaDinero: [p.money],
  lineaMasculina: p.masculine,
  lineaFemenina: p.feminine,
});

interface Frequencies {
  totalDates: number;
  /** counts[position][arcano] = birth dates with that arcano in the position */
  counts: Record<FrequencyPosition, number[]>;
}

let cache: Frequencies | undefined;

export function getFrequencies(): Frequencies {
  if (cache) return cache;
  const counts = Object.fromEntries(
    FREQUENCY_POSITIONS.map((key) => [key, new Array<number>(23).fill(0)]),
  ) as Frequencies['counts'];
  let totalDates = 0;
  for (let year = FREQUENCY_FROM_YEAR; year <= FREQUENCY_TO_YEAR; year++) {
    for (let month = 1; month <= 12; month++) {
      const days = new Date(year, month, 0).getDate();
      for (let day = 1; day <= days; day++) {
        totalDates++;
        const values = valuesAt(calculate({ day, month, year }).positions);
        for (const key of FREQUENCY_POSITIONS) {
          for (const arcano of new Set(values[key])) counts[key][arcano]++;
        }
      }
    }
  }
  cache = { totalDates, counts };
  return cache;
}
