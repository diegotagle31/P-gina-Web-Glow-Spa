/**
 * Reseñas de ejemplo.
 *
 * ⚠️ IMPORTANTE: estos son textos TEMPORALES de muestra, con nombres
 * ficticios, creados únicamente para ilustrar el diseño de la sección
 * de reseñas (estilo Google Reviews). Deben reemplazarse por reseñas
 * reales de clientas/clientes antes de publicar el sitio. No deben
 * presentarse como testimonios reales mientras contengan estos datos.
 */

export interface Testimonial {
  id: string;
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "placeholder-1",
    name: "Cliente de ejemplo — Ana R.",
    rating: 5,
    text: "Reseña de muestra: la atención fue muy cercana y el espacio se siente relajante desde que llegas. (Texto temporal, sustituir por reseña real).",
  },
  {
    id: "placeholder-2",
    name: "Cliente de ejemplo — Mariana G.",
    rating: 5,
    text: "Reseña de muestra: me explicaron bien cada paso del tratamiento antes de empezar. (Texto temporal, sustituir por reseña real).",
  },
  {
    id: "placeholder-3",
    name: "Cliente de ejemplo — Daniela P.",
    rating: 4,
    text: "Reseña de muestra: buena ubicación en la Condesa y fácil de agendar por WhatsApp. (Texto temporal, sustituir por reseña real).",
  },
];
