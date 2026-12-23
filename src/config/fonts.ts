/**
 * TIPOGRAFÍA DE LA WEB
 * Para cambiar una fuente basta con poner aquí otro nombre del catálogo de Fontsource
 * (https://fontsource.org). Se descarga al compilar y se sirve desde el propio dominio.
 * `weights`: un rango ('400 900') si la fuente es variable, o pesos sueltos ('400', '700') si no.
 */
export const fonts = {
  /** Titulares: h1 a h4 y cifras destacadas. */
  title: { name: 'Gabarito', weights: ['400 900'] },
  /** Texto corrido, botones, menús y formularios. */
  body: { name: 'Onest', weights: ['100 900'] },
} satisfies Record<string, { name: string; weights: [string, ...string[]] }>;
