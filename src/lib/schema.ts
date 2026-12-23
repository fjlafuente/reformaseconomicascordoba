/** Constructores de los datos estructurados (schema.org). Los monta `components/seo/Schema.astro`. */
import { getImage } from 'astro:assets';
import { site } from '@/config/site';

export type Node = Record<string, unknown>;

export interface SchemaImage {
  src: ImageMetadata;
  alt: string;
}

export interface PageSchema {
  type?: 'WebPage' | 'CollectionPage' | 'ContactPage';
  /** Las mismas migas que se pasan a `Breadcrumbs`. */
  breadcrumbs?: { label: string; href?: string }[];
  /** Solo preguntas que se vean en esta página. */
  faqs?: { question: string; answer: string }[];
  /** Servicio al que está dedicada la página. */
  service?: { name: string; description: string; includes: string[] };
  /** Listado principal de la página. */
  list?: { name: string; href: string }[];
  /** Imagen principal. Nunca una generada: no representa un trabajo del negocio. */
  image?: SchemaImage;
  /** Fotos de obras que se ven en la página. */
  photos?: SchemaImage[];
}

export const absolute = (path: string, base: URL) => new URL(path, base).href;

export const ids = (base: URL) => ({
  business: absolute('/#negocio', base),
  website: absolute('/#web', base),
  service: (path: string) => absolute(`${path}#servicio`, base),
});

/** Mismo ancho que una de las variantes de `MediaFrame`, para apuntar a una imagen de la página. */
export async function imageObject({ src, alt }: SchemaImage, base: URL): Promise<Node> {
  const width = Math.min(1280, src.width);
  const image = await getImage({ src, width });
  const url = absolute(image.src, base);
  return {
    '@type': 'ImageObject',
    url,
    contentUrl: url,
    width,
    height: Math.round((width * src.height) / src.width),
    caption: alt,
  };
}

const cityArea = { '@type': 'City', name: site.city };

/**
 * La empresa. Solo publica lo confirmado: lo que falta en `site.business` se omite,
 * para no declarar teléfonos ni direcciones provisionales.
 */
export function businessNode(base: URL, services: { title: string; href: string }[]): Node {
  const { business } = site;
  const id = ids(base);
  return {
    '@type': 'GeneralContractor',
    '@id': id.business,
    name: site.name,
    alternateName: site.shortName,
    url: absolute('/', base),
    description: site.description,
    logo: absolute('/favicon.svg', base),
    areaServed: cityArea,
    ...(business.legalName && { legalName: business.legalName }),
    ...(business.taxId && { taxID: business.taxId }),
    ...(business.founder && { founder: { '@type': 'Person', name: business.founder } }),
    ...(business.contactConfirmed && {
      telephone: site.phoneHref.replace('tel:', ''),
      email: site.email,
    }),
    ...(business.address && {
      address: { '@type': 'PostalAddress', addressCountry: 'ES', ...business.address },
    }),
    ...(business.geo && { geo: { '@type': 'GeoCoordinates', ...business.geo } }),
    ...(business.openingHours.length && { openingHours: business.openingHours }),
    ...(business.priceRange && { priceRange: business.priceRange }),
    ...(business.sameAs.length && { sameAs: business.sameAs }),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de reforma',
      itemListElement: services.map(({ title, href }) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          '@id': id.service(href),
          name: title,
          url: absolute(href, base),
        },
      })),
    },
  };
}

export const websiteNode = (base: URL): Node => ({
  '@type': 'WebSite',
  '@id': ids(base).website,
  url: absolute('/', base),
  name: site.name,
  alternateName: site.shortName,
  inLanguage: 'es-ES',
  publisher: { '@id': ids(base).business },
});

export const breadcrumbNode = (
  id: string,
  items: NonNullable<PageSchema['breadcrumbs']>,
  pageUrl: string,
  base: URL,
): Node => ({
  '@type': 'BreadcrumbList',
  '@id': id,
  itemListElement: items.map(({ label, href }, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: label,
    ...(href ? { item: absolute(href, base) } : i === items.length - 1 && { item: pageUrl }),
  })),
});

export const serviceNode = (
  service: NonNullable<PageSchema['service']>,
  path: string,
  base: URL,
): Node => ({
  '@type': 'Service',
  '@id': ids(base).service(path),
  name: service.name,
  serviceType: service.name,
  description: service.description,
  url: absolute(path, base),
  provider: { '@id': ids(base).business },
  areaServed: cityArea,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: `Qué incluye: ${service.name}`,
    itemListElement: service.includes.map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
    })),
  },
});

export const faqNode = (id: string, faqs: NonNullable<PageSchema['faqs']>): Node => ({
  '@type': 'FAQPage',
  '@id': id,
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

export const itemListNode = (
  id: string,
  items: NonNullable<PageSchema['list']>,
  base: URL,
): Node => ({
  '@type': 'ItemList',
  '@id': id,
  itemListElement: items.map(({ name, href }, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    url: absolute(href, base),
  })),
});
