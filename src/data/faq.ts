/**
 * Preguntas frecuentes.
 * Respuestas redactadas de forma prudente y no médica.
 */

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "¿Necesito una valoración previa?",
    answer:
      "Para algunos tratamientos recomendamos una breve valoración inicial para conocer tus objetivos y recomendarte el protocolo más adecuado. Te lo indicaremos al momento de agendar.",
  },
  {
    question: "¿Cómo puedo agendar una cita?",
    answer:
      "Puedes escribirnos directamente por WhatsApp con el botón disponible en el sitio, o a través del formulario de contacto. Te responderemos para confirmar horario y disponibilidad.",
  },
  {
    question: "¿Qué formas de pago aceptan?",
    answer:
      "Aceptamos distintos métodos de pago en el spa. Te compartiremos el detalle disponible al momento de confirmar tu cita.",
  },
  {
    question: "¿Cuánto dura cada sesión?",
    answer:
      "La duración varía según el tratamiento, generalmente entre 30 y 75 minutos. Puedes consultar la duración aproximada en la página de cada tratamiento.",
  },
  {
    question: "¿Puedo combinar tratamientos?",
    answer:
      "Sí, muchas personas combinan protocolos faciales y corporales en un mismo plan. Con gusto te asesoramos para armar una experiencia personalizada.",
  },
  {
    question: "¿Dónde se encuentra Glow Spa?",
    answer:
      "Contamos con cuatro sucursales en la Ciudad de México: Condesa, Polanco, Nápoles y Mixcoac. Puedes ver el mapa y la dirección completa de cada una en la sección de ubicación de esta página.",
  },
  {
    question: "¿Qué sucede si necesito cancelar mi cita?",
    answer:
      "Te pedimos avisar con la mayor anticipación posible para poder reacomodar el horario. Consulta el detalle completo en nuestra política de cancelaciones.",
  },
  {
    question: "¿Los resultados son iguales para todas las personas?",
    answer:
      "No. Cada persona y cada piel responde de forma distinta, por lo que los resultados pueden variar según el protocolo recomendado y la constancia en el tratamiento.",
  },
];
