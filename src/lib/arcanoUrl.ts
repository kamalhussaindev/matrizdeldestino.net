// Keyword-rich URL slugs for the 22 arcano pages (/arcanos/arcano-8-la-justicia/).
// Numbering follows the Matriz del Destino system: 8 = La Justicia, 11 = La Fuerza.
export const ARCANO_SLUGS: Record<number, string> = {
  1: 'arcano-1-el-mago',
  2: 'arcano-2-la-sacerdotisa',
  3: 'arcano-3-la-emperatriz',
  4: 'arcano-4-el-emperador',
  5: 'arcano-5-el-hierofante',
  6: 'arcano-6-los-enamorados',
  7: 'arcano-7-el-carro',
  8: 'arcano-8-la-justicia',
  9: 'arcano-9-el-ermitano',
  10: 'arcano-10-la-rueda-de-la-fortuna',
  11: 'arcano-11-la-fuerza',
  12: 'arcano-12-el-colgado',
  13: 'arcano-13-la-muerte',
  14: 'arcano-14-la-templanza',
  15: 'arcano-15-el-diablo',
  16: 'arcano-16-la-torre',
  17: 'arcano-17-la-estrella',
  18: 'arcano-18-la-luna',
  19: 'arcano-19-el-sol',
  20: 'arcano-20-el-juicio',
  21: 'arcano-21-el-mundo',
  22: 'arcano-22-el-loco',
};

export function arcanoUrl(numero: number | string): string {
  const slug = ARCANO_SLUGS[Number(numero)];
  return slug ? '/arcanos/' + slug + '/' : '/arcanos/';
}
