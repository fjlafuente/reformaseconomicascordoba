/** Datos del negocio en un solo sitio. Los marcados con TODO son provisionales. */
export const site = {
  name: 'Reformas Económicas Córdoba',
  shortName: 'Reformas Económicas',
  city: 'Córdoba',
  description:
    'Reformas económicas en Córdoba de baños, cocinas, viviendas, locales y patios, e impermeabilizaciones, con presupuesto desglosado por partidas.',
  locale: 'es_ES',
  phone: '957 000 000', // TODO: teléfono real
  phoneHref: 'tel:+34957000000', // TODO
  whatsappHref: 'https://wa.me/34600000000', // TODO
  email: 'hola@example.com', // TODO
  hours: 'Lunes a viernes, de 9:00 a 19:00', // TODO: confirmar
  area: 'Córdoba capital y provincia', // TODO: confirmar
  /** Mientras sea true, todas las páginas llevan noindex. */
  draft: true,
  /**
   * Datos del titular para los datos estructurados (schema.org). Lo vacío no se publica.
   * TODO: completar con los datos reales de la empresa.
   */
  business: {
    /** true cuando `phoneHref` y `email` sean los reales. */
    contactConfirmed: false,
    legalName: '',
    taxId: '',
    founder: '',
    /** Solo si hay un local u oficina que se pueda publicar. */
    address: null as null | {
      streetAddress: string;
      postalCode: string;
      addressLocality: string;
      addressRegion: string;
    },
    geo: null as null | { latitude: number; longitude: number },
    /** Formato schema.org, p. ej. 'Mo-Fr 09:00-19:00'. */
    openingHours: [] as string[],
    /** P. ej. '€€'. */
    priceRange: '',
    /** Perfiles oficiales: Google Business Profile, Instagram, Facebook... */
    sameAs: [] as string[],
  },
};
