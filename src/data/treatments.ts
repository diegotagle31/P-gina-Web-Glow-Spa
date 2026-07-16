/**
 * Catálogo de categorías y tratamientos de Glow Spa.
 *
 * Este archivo es la única fuente de verdad para nombres, descripciones,
 * imágenes, duración y (opcionalmente) precios. Modifica este archivo
 * para actualizar el contenido de las tarjetas en toda la página sin
 * tocar los componentes.
 *
 * `price` se deja como `null` a propósito: el sitio no muestra precios
 * por ahora, pero el campo queda listo para cuando decidas publicarlos.
 *
 * No se incluyen promesas de resultados garantizados ni afirmaciones
 * médicas: solo descripciones generales y beneficios esperados.
 */

export type TreatmentCategorySlug =
  | "faciales"
  | "corporales"
  | "gluteos"
  | "depilacion-laser"
  | "masajes"
  | "bienestar";

export interface TreatmentCategory {
  slug: TreatmentCategorySlug;
  name: string;
  shortDescription: string;
  image: string;
}

export interface Treatment {
  slug: string;
  name: string;
  categorySlug: TreatmentCategorySlug;
  description: string;
  benefits: string[];
  duration: string; // ej. "45 min"
  price: number | null; // en MXN, null = "Precio bajo consulta"
  image: string;
  requiresConsultation: boolean;
}

export const treatmentCategories: TreatmentCategory[] = [
  {
    slug: "corporales",
    name: "Moldeo corporal",
    shortDescription:
      "Protocolos corporales enfocados en firmeza, contorno y bienestar general.",
    image: "/images/tratamiento-moldeo-corporal.png",
  },
  {
    slug: "faciales",
    name: "Tratamientos faciales",
    shortDescription:
      "Rituales faciales personalizados para hidratar, limpiar y renovar tu piel.",
    image: "/images/tratamiento-facial.png",
  },
  {
    slug: "gluteos",
    name: "Levantamiento de glúteos",
    shortDescription:
      "Protocolos de tecnología estética orientados a tono y firmeza.",
    image: "/images/tratamiento-gluteos.png",
  },
  {
    slug: "depilacion-laser",
    name: "Depilación láser",
    shortDescription:
      "Sesiones de depilación con tecnología láser adaptadas a cada tipo de piel.",
    image: "/images/tratamiento-depilacion-laser.png",
  },
  {
    slug: "masajes",
    name: "Masajes y bienestar",
    shortDescription:
      "Experiencias de relajación y liberación de tensión muscular.",
    image: "/images/tratamiento-masajes.png",
  },
  {
    slug: "bienestar",
    name: "Tecnología estética",
    shortDescription:
      "Equipos y protocolos de vanguardia integrados a tu plan personalizado.",
    image: "/images/tratamiento-tecnologia.png",
  },
];

export const treatments: Treatment[] = [
  {
    slug: "facial-hidra",
    name: "Facial Hidra",
    categorySlug: "faciales",
    description:
      "Limpieza facial profunda con hidratación intensiva, pensada para dejar la piel con apariencia luminosa y fresca.",
    benefits: ["Hidratación profunda", "Piel con apariencia más luminosa", "Sensación de frescura inmediata"],
    duration: "60 min",
    price: null,
    image: "/images/facial-hidra.png",
    requiresConsultation: false,
  },
  {
    slug: "limpieza-profunda",
    name: "Limpieza profunda",
    categorySlug: "faciales",
    description:
      "Tratamiento facial clásico enfocado en remover impurezas y equilibrar la piel del rostro.",
    benefits: ["Piel visiblemente más limpia", "Poros con apariencia más refinada", "Equilibrio general de la piel"],
    duration: "50 min",
    price: null,
    image: "/images/limpieza-profunda.png",
    requiresConsultation: false,
  },
  {
    slug: "dermapen",
    name: "Dermapen",
    categorySlug: "faciales",
    description:
      "Protocolo facial con microagujas orientado a mejorar la textura general de la piel.",
    benefits: ["Textura de piel más uniforme", "Complemento a rutinas de cuidado facial"],
    duration: "45 min",
    price: null,
    image: "/images/dermapen.png",
    requiresConsultation: true,
  },
  {
    slug: "hifu-facial-corporal",
    name: "HIFU facial y corporal",
    categorySlug: "corporales",
    description:
      "Tecnología de ultrasonido focalizado usada como parte de protocolos faciales y corporales personalizados.",
    benefits: ["Sensación de firmeza", "Protocolo personalizable según la zona"],
    duration: "75 min",
    price: null,
    image: "/images/hifu.png",
    requiresConsultation: true,
  },
  {
    slug: "moldeo-abdominal",
    name: "Moldeo abdominal",
    categorySlug: "corporales",
    description:
      "Protocolo corporal enfocado en la zona abdominal mediante tecnología estética y técnicas manuales.",
    benefits: ["Sensación de firmeza en la zona", "Rutina complementaria a hábitos saludables"],
    duration: "50 min",
    price: null,
    image: "/images/moldeo-abdominal.png",
    requiresConsultation: true,
  },
  {
    slug: "drenaje-linfatico",
    name: "Drenaje linfático",
    categorySlug: "bienestar",
    description:
      "Técnica manual suave orientada a la sensación de ligereza y bienestar general.",
    benefits: ["Sensación de ligereza", "Relajación general", "Complemento post-tratamiento"],
    duration: "50 min",
    price: null,
    image: "/images/drenaje-linfatico.png",
    requiresConsultation: false,
  },
  {
    slug: "presoterapia",
    name: "Presoterapia",
    categorySlug: "bienestar",
    description:
      "Tratamiento con compresión secuencial pensado para la sensación de piernas ligeras.",
    benefits: ["Sensación de piernas más ligeras", "Momento de relajación"],
    duration: "40 min",
    price: null,
    image: "/images/presoterapia.png",
    requiresConsultation: false,
  },
  {
    slug: "maderoterapia",
    name: "Maderoterapia",
    categorySlug: "corporales",
    description:
      "Técnica corporal con herramientas de madera, utilizada como parte de rituales de bienestar y contorno.",
    benefits: ["Experiencia sensorial relajante", "Complemento a protocolos corporales"],
    duration: "50 min",
    price: null,
    image: "/images/maderoterapia.png",
    requiresConsultation: false,
  },
  {
    slug: "depilacion-laser",
    name: "Depilación láser",
    categorySlug: "depilacion-laser",
    description:
      "Sesiones de depilación con tecnología láser, adaptadas al tipo de piel y vello de cada persona.",
    benefits: ["Reducción progresiva de vello con el protocolo completo", "Sesiones personalizadas por zona"],
    duration: "30–60 min",
    price: null,
    image: "/images/depilacion-laser.png",
    requiresConsultation: true,
  },
  {
    slug: "masaje-relajante",
    name: "Masaje relajante",
    categorySlug: "masajes",
    description:
      "Masaje de cuerpo completo diseñado para liberar tensión y regalarte un momento de calma.",
    benefits: ["Liberación de tensión muscular", "Momento de desconexión y calma"],
    duration: "60 min",
    price: null,
    image: "/images/masaje-relajante.png",
    requiresConsultation: false,
  },
];

export function getTreatmentsByCategory(slug: TreatmentCategorySlug): Treatment[] {
  return treatments.filter((t) => t.categorySlug === slug);
}

export function getCategoryBySlug(slug: string): TreatmentCategory | undefined {
  return treatmentCategories.find((c) => c.slug === slug);
}
