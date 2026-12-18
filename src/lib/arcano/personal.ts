import { toArcana } from '../matrix/reduce';

// Arcano de nacimiento (tarot birth card): add day + month + birth year as
// whole numbers, then sum the digits of the total until it is 22 or less.
// 15 July 1990 → 15 + 7 + 1990 = 2012 → 2+0+1+2 = 5 (El Hierofante).
export function birthArcano(day: number, month: number, year: number): number {
  return toArcana(day + month + year);
}

// Arcano del año: the same sum with the target year in place of the birth
// year. 15 July in 2027 → 15 + 7 + 2027 = 2049 → 2+0+4+9 = 15 (El Diablo).
export function yearArcano(day: number, month: number, targetYear: number): number {
  return toArcana(day + month + targetYear);
}

// Every intermediate total, for the "así se calculó" explanation.
export function reductionSteps(total: number): number[] {
  const steps = [total];
  let x = total;
  while (x > 22) {
    x = String(x).split('').reduce((s, d) => s + +d, 0);
    steps.push(x);
  }
  return steps;
}
