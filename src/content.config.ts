import { defineCollection, type ImageFunction } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const room = z.enum(['bano', 'cocina', 'salon', 'local']);

const card = z.object({ icon: z.string(), title: z.string(), text: z.string() });
const link = z.object({ label: z.string(), href: z.string() });

/** Apartados de la página de un servicio. Cada `type` es un componente visual distinto. */
const blocks = (image: ImageFunction) => {
  const head = {
    id: z.string(),
    /** Texto corto del atajo bajo la cabecera */
    nav: z.string(),
    title: z.string(),
    intro: z.string().optional(),
    link: link.optional(),
  };
  return z.array(
    z.discriminatedUnion('type', [
      z.object({
        ...head,
        type: z.literal('split'),
        paragraphs: z.array(z.string()),
        points: z.array(z.string()).default([]),
        image: image(),
        alt: z.string(),
      }),
      z.object({
        ...head,
        type: z.literal('options'),
        items: z.array(
          card.extend({
            image: image().optional(),
            alt: z.string().optional(),
            good: z.array(z.string()).optional(),
            watch: z.array(z.string()).optional(),
          }),
        ),
      }),
      z.object({
        ...head,
        type: z.literal('bento'),
        items: z.array(card),
        image: image().optional(),
        alt: z.string().optional(),
      }),
      z.object({ ...head, type: z.literal('steps'), steps: z.array(card) }),
      z.object({
        ...head,
        type: z.literal('factors'),
        items: z.array(card),
        tipsTitle: z.string(),
        tips: z.array(z.string()),
      }),
    ]),
  );
};

const servicios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicios' }),
  schema: ({ image }) =>
    z
      .object({
        order: z.number(),
        title: z.string(),
        heading: z.string(),
        summary: z.string(),
        /** Etiqueta <title>. Se publica tal cual, sin el nombre del negocio detrás. */
        seoTitle: z.string().max(65),
        description: z.string().max(165),
        /** Párrafos que acompañan a la lista de «Qué incluye» */
        intro: z.array(z.string()),
        /** Encabezados de las secciones de la página */
        headings: z.object({
          includes: z.string(),
          gallery: z.string(),
          faq: z.string(),
          cta: z.string(),
          ctaText: z.string(),
        }),
        /** Ilustración que se usa mientras no haya `cover`. */
        room: room.optional(),
        cover: image().optional(),
        coverAlt: z.string(),
        coverFocus: z.string().optional(),
        /** true si `cover` y `detail` son imágenes generadas y no fotos de una obra */
        generated: z.boolean().default(false),
        /** Imagen de «Qué incluye» cuando no hay `gallery`. */
        detail: image().optional(),
        detailAlt: z.string().default(''),
        /** Fotos de trabajos. La primera acompaña a «Qué incluye»; todas salen en Proyectos. */
        gallery: z
          .array(
            z.object({
              src: image(),
              alt: z.string(),
              caption: z.string(),
              focus: z.string().optional(),
            }),
          )
          .default([]),
        includes: z.array(z.string()),
        blocks: blocks(image).default([]),
        faqs: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
      })
      .refine((s) => s.cover || s.room, 'Indica una foto (cover) o una ilustración (room)'),
});

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(),
      room,
      meta: z.array(z.string()),
      text: z.string(),
      before: image().optional(),
      after: image().optional(),
      alt: z.string(),
      /** true mientras sea un ejemplo y no una obra real */
      sample: z.boolean().default(false),
    }),
});

export const collections = { servicios, proyectos };
