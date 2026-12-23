# Reformas Económicas Córdoba

Web en Astro 7 y Tailwind CSS 4.

```
npm install
npm run dev       # http://localhost:4321
npm run check     # comprobación de tipos
npm run build     # genera dist/
```

## Dónde se cambia cada cosa

| Qué                                        | Dónde                      |
| ------------------------------------------ | -------------------------- |
| Teléfono, correo, horario, noindex         | `src/config/site.ts`       |
| Datos de la empresa para schema.org        | `business` en `site.ts`    |
| Gama activa y selector de gamas            | `src/config/palettes.ts`   |
| Colores de cada gama                       | `src/styles/palettes.css`  |
| Menú                                       | `src/config/navigation.ts` |
| Servicios y proyectos                      | `src/content/`             |
| Proceso, presupuesto de ejemplo, preguntas | `src/data/home.ts`         |

Tras tocar `astro.config.mjs` o `src/config/fonts.ts`, detén `npm run dev` y vuelve a lanzarlo: si se reinicia solo, los iconos fallan.

Las reglas para crear componentes están en [docs/componentes.md](docs/componentes.md).
La página `/propuesta/` es un catálogo interno con el tema, las gamas alternativas y las variantes.

## Antes de publicar

- Sustituir los datos marcados con `TODO` en `site.ts` y confirmar el dominio en `astro.config.mjs`.
- Conectar el formulario (prop `action` de `ContactForm`) y añadir las páginas legales.
- Cambiar los proyectos de ejemplo por obras reales (`before` y `after` en el Markdown).
- Poner `draft: false` y borrar `src/pages/propuesta.astro`.
