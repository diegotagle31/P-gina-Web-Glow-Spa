/**
 * Comparaciones de antes/después para la sección "Referencias visuales".
 *
 * Todas las imágenes son placeholders temporales y deben sustituirse por
 * fotografías reales (con consentimiento del cliente) antes de publicar
 * el sitio. El campo `treatment` debe coincidir con un nombre de
 * tratamiento reconocible para quien visite la página.
 */

export interface BeforeAfterItem {
  slug: string;
  treatment: string;
  before: string;
  after: string;
}

export const beforeAfterItems: BeforeAfterItem[] = [
  {
    slug: "facial-hidra",
    treatment: "Facial Hidra",
    before: "/images/antes-facial-hidra.svg",
    after: "/images/despues-facial-hidra.svg",
  },
  {
    slug: "hifu-facial-corporal",
    treatment: "HIFU facial y corporal",
    before: "/images/antes-hifu.svg",
    after: "/images/despues-hifu.svg",
  },
  {
    slug: "moldeo-abdominal",
    treatment: "Moldeo abdominal",
    before: "/images/antes-moldeo-abdominal.svg",
    after: "/images/despues-moldeo-abdominal.svg",
  },
  {
    slug: "depilacion-laser",
    treatment: "Depilación láser",
    before: "/images/antes-depilacion-laser.svg",
    after: "/images/despues-depilacion-laser.svg",
  },
  {
    slug: "drenaje-linfatico",
    treatment: "Drenaje linfático",
    before: "/images/antes-drenaje-linfatico.svg",
    after: "/images/despues-drenaje-linfatico.svg",
  },
  {
    slug: "masaje-relajante",
    treatment: "Masaje relajante",
    before: "/images/antes-masaje-relajante.svg",
    after: "/images/despues-masaje-relajante.svg",
  },
];
