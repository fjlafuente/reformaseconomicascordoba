import type { SectionBackground, Tone } from '@/lib/types';

/** Props comunes a todas las secciones. Se reenvían a `ui/Section`. */
export interface SectionBase extends SectionBackground {
  tone?: Tone;
  space?: 'none' | 'sm' | 'md' | 'lg';
  id?: string;
  title?: string;
  intro?: string;
  align?: 'left' | 'center' | 'split';
}

/** Tono de una tarjeta para que se distinga del fondo de su sección. */
export const cardTone = (section: Tone = 'base'): Tone => (section === 'base' ? 'surface' : 'base');

/** Tono del bloque destacado: color pleno, distinto siempre del fondo. */
export const strongTone = (section: Tone = 'base'): Tone =>
  section === 'primary' ? 'deep' : 'primary';

/** Enlace que ocupa toda su tarjeta. La tarjeta debe ser `relative`. */
export const stretchedLink =
  'after:rounded-card after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-3 focus-visible:after:outline-primary';
