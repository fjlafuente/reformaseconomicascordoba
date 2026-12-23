import { getCollection, type CollectionEntry } from 'astro:content';
import type { Media } from './types';

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) =>
  a.data.order - b.data.order;

/** Usa la foto si existe; si no, la escena ilustrada de esa estancia. */
export const serviceMedia = ({ data }: CollectionEntry<'servicios'>): Media =>
  data.cover
    ? {
        type: 'image',
        src: data.cover,
        alt: data.coverAlt,
        focus: data.coverFocus,
        generated: data.generated,
      }
    : { type: 'scene', room: data.room ?? 'salon', alt: data.coverAlt };

/** Imagen de «Qué incluye»: la primera foto propia, el detalle o, si no hay, la portada. */
export const serviceDetail = (entry: CollectionEntry<'servicios'>): Media => {
  const { gallery, detail, detailAlt, generated } = entry.data;
  if (gallery.length) return servicePhotos(entry)[0].media;
  return detail ? { type: 'image', src: detail, alt: detailAlt, generated } : serviceMedia(entry);
};

/** Fotos de trabajos de un servicio, listas para `Gallery`. */
export const servicePhotos = ({ data }: CollectionEntry<'servicios'>) =>
  data.gallery.map(({ caption, ...photo }) => ({
    media: { type: 'image', ...photo } satisfies Media,
    caption,
  }));

/** Todas las fotos, alternando servicios para que no salgan seguidas las del mismo tipo. */
export async function getAllPhotos() {
  const groups = (await getCollection('servicios')).sort(byOrder).map(servicePhotos);
  const longest = Math.max(...groups.map((g) => g.length));
  return Array.from({ length: longest }, (_, i) => groups.flatMap((g) => g.slice(i, i + 1))).flat();
}

export const projectMedia = ({ data }: CollectionEntry<'proyectos'>) => {
  const pick = (src: ImageMetadata | undefined, state: 'antes' | 'despues'): Media => {
    const alt = `${data.alt}, ${state === 'antes' ? 'antes' : 'después'} de la reforma`;
    return src ? { type: 'image', src, alt } : { type: 'scene', room: data.room, state, alt };
  };
  return { before: pick(data.before, 'antes'), after: pick(data.after, 'despues') };
};

export async function getServices() {
  const entries = (await getCollection('servicios')).sort(byOrder);
  return entries.map((entry) => ({
    id: entry.id,
    title: entry.data.title,
    summary: entry.data.summary,
    href: `/servicios/${entry.id}/`,
    media: serviceMedia(entry),
  }));
}

export async function getProjects() {
  const entries = (await getCollection('proyectos')).sort(byOrder);
  return entries.map((entry) => ({
    id: entry.id,
    title: entry.data.title,
    meta: entry.data.meta,
    text: entry.data.text,
    room: entry.data.room,
    sample: entry.data.sample,
    ...projectMedia(entry),
  }));
}
