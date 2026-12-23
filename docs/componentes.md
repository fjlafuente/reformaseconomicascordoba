# Contrato de componentes

- `components/ui`: primitivos sin contenido propio (Container, Section, Heading, Button, Card, Badge, Field).
- `components/media`: imágenes y escenas ilustradas.
- `components/sections`: bloques de página. Se montan apilándolos en `pages`.
- `components/layout`: cabecera, pie y barra móvil.
- `config`: datos del negocio, navegación y gamas. `content`: servicios y proyectos en Markdown.

## Reglas

1. Todo el contenido llega por props tipadas con `interface Props`. Ninguna sección lleva textos fijos.
2. Colores solo con tokens semánticos: `bg-bg`, `bg-surface`, `text-ink`, `text-muted`, `border-line`,
   `bg-primary text-on-primary`, `bg-soft`, `bg-accent text-on-accent`. Nada de hex ni de la paleta de Tailwind.
3. Toda sección usa `ui/Section` y reenvía `tone`, `space`, `id`, `title`, `intro` y `align`.
   El tono redefine los tokens, así que los hijos se adaptan solos al fondo.
4. Los cambios de estructura se piden con `variant` / `layout` / `columns`, resueltos con mapas de clases completas.
5. Tipografía: `text-h1`, `text-h2`, `text-h3`, `text-lead`. Radios: `rounded-control`, `rounded-card`, `rounded-media`.
6. Iconos: `<Icon name="ph:..." />` de `astro-icon/components` (Phosphor).
7. Accesibles: foco visible, objetivos de 44 px, HTML nativo (`details`, `dialog`) antes que JavaScript.
8. Sin JavaScript salvo que la interacción lo exija.
9. Animaciones: solo los atributos de `src/styles/motion.css` (`data-reveal`, `data-parallax`, `data-words`).
   Un padre con `overflow-hidden` rompe las que dependen del scroll: usa `overflow-clip`.

## Apartados de un servicio

El texto largo de cada servicio va en `blocks`, en la cabecera de su Markdown. Se pintan en orden y
`ServiceBlocks` alterna fondos y lados. Todos llevan `id`, `nav` (texto del atajo) y `title`.

| `type`    | Qué pinta                                                           |
| --------- | ------------------------------------------------------------------- |
| `split`   | Foto y texto, con lista de puntos opcional (`MediaText`)            |
| `options` | Fichas comparadas, con lo bueno y lo que vigilar (`Options`)        |
| `bento`   | Mosaico de fichas, con una foto opcional (`Bento`)                  |
| `steps`   | Línea de pasos (`Process`)                                          |
| `factors` | Panel oscuro con lo que mueve el precio y consejos (`PriceFactors`) |

En `options`, pon foto en todas las fichas o en ninguna. Las imágenes generadas solo van en `split`
de un servicio con `generated: true`, que es donde salen rotuladas.

## Imágenes a ancho completo

- Cualquier sección acepta `media`, `scrim` (`full`, `side`, `bottom`, `none`) y `height` (`auto`, `tall`, `screen`).
- `ImageCover`: imagen protagonista con texto o módulos encima (slot). Variantes `overlay` y `panel`.
- `StickyPanels`: paneles que se apilan al bajar. `split` para fotos verticales, `full` para horizontales grandes.
- `Gallery`: tira horizontal que con ratón también se arrastra (`strip`), muro en columnas (`wall`) o retícula sin márgenes (`mosaic`).

## Fotos

- Se guardan en `src/assets/images/<servicio>/` y se declaran en el Markdown del servicio (`cover` y `gallery`).
- `focus` (o `coverFocus`) marca el punto que no debe recortarse, por ejemplo `50% 70%`.
- A ancho completo: horizontales de 2000 px o más. Las verticales de móvil van a media pantalla o en galería.
- Un servicio sin `cover` usa la ilustración de `room`. Los proyectos con `sample: true` no se publican.
- Las imágenes generadas van en `src/assets/images/generadas/` con `generated: true`, que las rotula «Imagen orientativa». Nunca en `gallery`, porque esa lista se publica como trabajos realizados.
- Antes y después: dos fotos desde el mismo punto en `before` y `after` de un proyecto.
- `BeforeAfterShowcase variant="full"`: comparador de borde a borde.
