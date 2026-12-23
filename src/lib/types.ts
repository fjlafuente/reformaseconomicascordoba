/** Tipos compartidos por los componentes. */
export type Tone = 'base' | 'surface' | 'soft' | 'primary' | 'deep';
export type SceneRoom = 'bano' | 'cocina' | 'salon' | 'local';
export type SceneState = 'antes' | 'despues';

export interface Cta {
  label: string;
  href: string;
  icon?: string;
}
export interface SectionHeader {
  title: string;
  intro?: string;
}
/** Un medio es una foto real o, mientras no la haya, una escena ilustrada. */
export type Media =
  | {
      type: 'image';
      src: ImageMetadata;
      alt: string;
      /** Punto que no debe recortarse, p. ej. '50% 30%'. */
      focus?: string;
      /** Imagen generada: se rotula «Imagen orientativa» para no pasarla por una obra propia. */
      generated?: boolean;
    }
  | { type: 'scene'; room: SceneRoom; state?: SceneState; alt: string };

/** Imagen a ancho completo detrás de una sección. */
export interface SectionBackground {
  media?: Media;
  /** Velo que asegura la lectura: entero, desde la izquierda, desde abajo o ninguno. */
  scrim?: 'full' | 'side' | 'bottom' | 'none';
  height?: 'auto' | 'tall' | 'screen';
}
