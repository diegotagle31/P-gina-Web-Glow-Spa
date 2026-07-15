/**
 * Datos centrales del negocio.
 *
 * Este es el ÚNICO lugar donde deben vivir los datos de contacto,
 * ubicación, horarios y redes sociales de Glow Spa. Todos los
 * componentes (header, footer, WhatsApp, mapa, JSON-LD, etc.)
 * leen la información desde aquí.
 *
 * ⚠️ Los valores marcados como "PENDIENTE" son placeholders y deben
 * reemplazarse por la información real antes de publicar el sitio.
 */

export type Weekday =
  | "lunes"
  | "martes"
  | "miercoles"
  | "jueves"
  | "viernes"
  | "sabado"
  | "domingo";

export interface BusinessHours {
  day: Weekday;
  label: string;
  hours: string; // ej. "10:00 - 20:00" o "Cerrado"
}

export interface Branch {
  slug: string;
  name: string; // ej. "Condesa"
  street: string; // domicilio completo, incluye interior
  city: string;
  /** Enlace de búsqueda de Google Maps (funciona sin API key). */
  googleMapsUrl: string;
  /** Mismo enlace en formato "embed" para usarse en un <iframe>. */
  googleMapsEmbedUrl: string;
}

function buildMapsLinks(street: string) {
  const query = encodeURIComponent(`${street}, Ciudad de México, México`);
  return {
    googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${query}`,
    googleMapsEmbedUrl: `https://www.google.com/maps?q=${query}&output=embed`,
  };
}

const branchesData: Array<Omit<Branch, "googleMapsUrl" | "googleMapsEmbedUrl">> = [
  {
    slug: "condesa",
    name: "Condesa",
    street: "Av. Nuevo León 161, Int. 301",
    city: "Ciudad de México",
  },
  {
    slug: "polanco",
    name: "Polanco",
    street: "Av. Moliere 328-A, Int. 302",
    city: "Ciudad de México",
  },
  {
    slug: "napoles",
    name: "Nápoles",
    street: "C. Montecito 11, Piso 1, Int. 101",
    city: "Ciudad de México",
  },
  {
    slug: "mixcoac",
    name: "Mixcoac",
    street: "Av. Río Mixcoac 25, Piso 1, Int. 3C",
    city: "Ciudad de México",
  },
];

export const branches: Branch[] = branchesData.map((branch) => ({
  ...branch,
  ...buildMapsLinks(branch.street),
}));

// Sucursal insignia, usada para la metadata general del sitio, el JSON-LD
// principal y las secciones que solo pueden mostrar una ubicación.
const flagship = branches[0];

export const business = {
  name: "Glow Spa",
  legalName: "Glow Spa (PENDIENTE — razón social)",
  tagline: "Bienestar, tecnología y cuidado en el corazón de la Ciudad de México",
  shortDescription:
    "Glow Spa: tratamientos faciales, corporales, depilación láser y experiencias de bienestar con atención personalizada, en Condesa, Polanco, Nápoles y Mixcoac, Ciudad de México.",

  // --- Contacto ---
  // Mismo número que el de WhatsApp, en formato E.164 estándar (sin el "1"
  // adicional que WhatsApp usa para celulares mexicanos). Reemplázalo si
  // Glow Spa cuenta con una línea de atención telefónica distinta.
  phoneDisplay: "+52 55 4538 7089",
  phoneE164: "+525545387089",
  email: "contacto@glowspa.example.mx", // PENDIENTE

  // --- WhatsApp ---
  whatsappNumber: "5215545387089", // solo dígitos, con código de país, sin "+"
  whatsappDefaultMessage:
    "Hola, me gustaría recibir información y agendar una cita en Glow Spa.",

  // --- Sucursales ---
  // Todas las direcciones y enlaces de mapa se generan desde `branches`
  // (arriba). Los componentes que solo necesitan "una" dirección (JSON-LD
  // principal, hero, etc.) usan `address` / `googleMapsUrl`, que apuntan
  // a la sucursal insignia (Condesa).
  address: {
    street: flagship.street,
    neighborhood: flagship.name,
    city: flagship.city,
    state: "CDMX",
    postalCode: "PENDIENTE",
    country: "MX",
  },
  googleMapsUrl: flagship.googleMapsUrl,
  googleMapsEmbedUrl: flagship.googleMapsEmbedUrl,

  // Coordenadas aproximadas de la Condesa (PENDIENTE: usar coordenadas exactas)
  geo: {
    latitude: 19.4109,
    longitude: -99.1765,
  },

  // --- Horarios (editables, aplican a todas las sucursales salvo que se indique lo contrario) ---
  hours: [
    { day: "lunes", label: "Lunes", hours: "10:00 – 20:00" },
    { day: "martes", label: "Martes", hours: "10:00 – 20:00" },
    { day: "miercoles", label: "Miércoles", hours: "10:00 – 20:00" },
    { day: "jueves", label: "Jueves", hours: "10:00 – 20:00" },
    { day: "viernes", label: "Viernes", hours: "10:00 – 20:00" },
    { day: "sabado", label: "Sábado", hours: "10:00 – 18:00" },
    { day: "domingo", label: "Domingo", hours: "Cerrado" },
  ] satisfies BusinessHours[],

  // --- Redes sociales (PENDIENTE: reemplazar por perfiles reales) ---
  social: {
    instagram: "https://instagram.com/glowspa.condesa",
    facebook: "https://facebook.com/glowspa.condesa",
  },

  // Usado para Open Graph, JSON-LD y sitemap. Se sobreescribe con
  // NEXT_PUBLIC_SITE_URL en producción.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
};

export type Business = typeof business;
