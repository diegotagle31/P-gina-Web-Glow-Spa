/**
 * Reseñas de clientas de Glow Spa.
 */

export interface Testimonial {
  id: string;
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "mariana-g",
    name: "Mariana G.",
    rating: 5,
    text: "Desde que entré me hicieron sentir muy bienvenida. Las instalaciones son preciosas, el ambiente transmite mucha tranquilidad y mi tratamiento fue excelente. Sin duda regresaré.",
  },
  {
    id: "daniela-r",
    name: "Daniela R.",
    rating: 4,
    text: "Me encantó que antes de comenzar me explicaran todo el procedimiento. Se nota que el equipo está muy bien capacitado y siempre estuvieron pendientes de que me sintiera cómoda.",
  },
  {
    id: "andrea-c",
    name: "Andrea C.",
    rating: 5,
    text: "Probé el moldeo corporal y quedé fascinada con la experiencia. Todo fue muy profesional y el servicio superó mis expectativas. Además, el spa es hermoso.",
  },
  {
    id: "fernanda-m",
    name: "Fernanda M.",
    rating: 5,
    text: "He visitado varios spas en la ciudad y Glow Spa ha sido, por mucho, donde mejor me han atendido. El trato es cálido, las cabinas son impecables y realmente disfrutas el momento.",
  },
  {
    id: "sofia-l",
    name: "Sofía L.",
    rating: 4,
    text: "Lo que más me gustó fue que nunca sentí presión por contratar más servicios. Me orientaron muy bien, respondieron todas mis dudas y disfruté muchísimo mi facial. Ya agendé mi siguiente cita.",
  },
];
