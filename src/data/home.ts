/** Contenido compartido entre páginas. Los importes son de ejemplo hasta tener tarifas reales. */
export const process = [
  {
    title: 'Visita y medición',
    text: 'Vemos la vivienda, medimos y hablamos de lo que quieres cambiar y de cuánto quieres gastar.',
    icon: 'ph:ruler',
  },
  {
    title: 'Presupuesto por partidas',
    text: 'Recibes cada trabajo con su precio. Si algo se sale de tu cifra, vemos qué quitar o cambiar.',
    icon: 'ph:list-checks',
  },
  {
    title: 'Obra',
    text: 'Acordamos las fechas antes de empezar y una misma persona te informa durante toda la reforma.',
    icon: 'ph:hammer',
  },
  {
    title: 'Repaso y entrega',
    text: 'Revisamos la obra contigo, corregimos los remates pendientes y la dejamos limpia.',
    icon: 'ph:key',
  },
];

export const quoteExample = {
  caption: 'Reforma de baño de 4 m² (ejemplo)',
  lines: [
    { concept: 'Demolición y retirada de escombros', amount: 520 },
    { concept: 'Fontanería y desagües', amount: 780 },
    { concept: 'Alicatado y solado', detail: 'Mano de obra y material', amount: 1450 },
    { concept: 'Plato de ducha y mampara', amount: 640 },
    { concept: 'Sanitarios, mueble y grifería', amount: 710 },
    { concept: 'Electricidad, techo y pintura', amount: 400 },
  ],
  note: 'Importes de ejemplo para mostrar el formato. El precio de tu reforma depende de la medición y de los materiales.',
};

export const savings = [
  {
    title: 'Conservar la distribución',
    text: 'Mantener desagües y tomas en su sitio evita abrir suelos y reduce horas de fontanería.',
    icon: 'ph:blueprint',
  },
  {
    title: 'Elegir materiales equivalentes',
    text: 'Te enseñamos opciones de distinto precio para el mismo uso, con la diferencia por escrito.',
    icon: 'ph:swatches',
  },
  {
    title: 'Reformar por fases',
    text: 'Si no quieres hacerlo todo ahora, ordenamos los trabajos para no romper después lo ya terminado.',
    icon: 'ph:stack',
  },
];

export const faqs = [
  {
    question: '¿Cómo se calcula el presupuesto?',
    answer:
      'Tras ver la vivienda y medir, desglosamos los trabajos en partidas con su precio. Así puedes comparar, quitar o cambiar partes antes de decidir.',
  },
  {
    question: '¿Puedo comprar yo los materiales?',
    answer:
      'Sí. En ese caso el presupuesto recoge solo la mano de obra y te damos la lista de cantidades para que compres lo necesario.',
  },
  {
    question: '¿Hace falta licencia para reformar?',
    answer:
      'Depende del tipo de obra y del municipio. Antes de empezar hay que comprobar con el ayuntamiento qué trámite corresponde a tu reforma.',
  },
  {
    question: '¿Puedo vivir en casa durante la obra?',
    answer:
      'En la reforma de una sola estancia suele ser posible, aunque habrá días sin baño o sin cocina. En una reforma integral conviene dejar la vivienda libre.',
  },
];
