export interface NavItem {
  label: string;
  href: string;
  /** Abre un desplegable en lugar de ser un enlace suelto. */
  menu?: 'services';
}
export const mainNav: NavItem[] = [
  { label: 'Servicios', href: '/servicios/', menu: 'services' },
  { label: 'Proyectos', href: '/proyectos/' },
  { label: 'Cómo trabajamos', href: '/#proceso' },
  { label: 'Contacto', href: '/contacto/' },
];
export const primaryCta: NavItem = { label: 'Pedir presupuesto', href: '/contacto/' };
