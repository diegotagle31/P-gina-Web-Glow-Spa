import { business } from "@/data/business";

/**
 * Genera un enlace de WhatsApp (wa.me) correctamente codificado.
 * El número siempre se toma de `business.whatsappNumber` para que
 * exista una sola fuente de verdad en todo el sitio.
 */
export function getWhatsAppLink(customMessage?: string): string {
  const message = customMessage ?? business.whatsappDefaultMessage;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${business.whatsappNumber}?text=${encodedMessage}`;
}

/**
 * Variante para pedir información sobre un tratamiento específico.
 */
export function getWhatsAppTreatmentLink(treatmentName: string): string {
  return getWhatsAppLink(
    `Hola, me gustaría recibir información sobre el tratamiento "${treatmentName}" en Glow Spa.`
  );
}
