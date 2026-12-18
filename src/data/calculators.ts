import type { IconName } from '../components/ui/icon-names';

export interface CalculatorMeta {
  slug: string;
  label: string;
  description: string;
  href: string;
  icon: IconName;
}

// Single source of truth for the calculators we promote.
export const calculators: CalculatorMeta[] = [
  {
    slug: 'matriz-del-destino',
    label: 'Calculadora Principal',
    description: 'Calcula tu Matriz del Destino personal completa.',
    href: '/',
    icon: 'sparkle',
  },
  {
    slug: 'compatibilidad',
    label: 'Compatibilidad de Pareja',
    description: 'Calcula su matriz de pareja: la energía de la relación y lo que vienen a sanar juntos.',
    href: '/compatibilidad/',
    icon: 'users',
  },
  {
    slug: 'arcano-de-nacimiento',
    label: 'Arcano de Nacimiento',
    description: 'Descubre el arcano mayor que te acompaña toda la vida según tu fecha de nacimiento.',
    href: '/arcano-de-nacimiento/',
    icon: 'star',
  },
  {
    slug: 'arcano-del-ano',
    label: 'Arcano del Año 2027',
    description: 'Calcula qué arcano rige tu año 2027 y qué energía trae para ti.',
    href: '/arcano-del-ano/',
    icon: 'compass',
  },
  {
    slug: 'matriz-infantil',
    label: 'Matriz Infantil',
    description: 'Los talentos naturales y el propósito de tu hijo/a con la Matriz del Destino.',
    href: '/matriz-del-destino/matriz-infantil/',
    icon: 'child',
  },
];
