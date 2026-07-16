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
  latitude: number;
  longitude: number;
  /** Enlace real de Google Maps (ficha del lugar) para "Cómo llegar". */
  googleMapsUrl: string;
  /** Enlace basado en coordenadas, en formato "embed" para un <iframe>. */
  googleMapsEmbedUrl: string;
}

function buildEmbedUrl(latitude: number, longitude: number) {
  return `https://www.google.com/maps?q=${latitude},${longitude}&z=17&output=embed`;
}

const branchesData: Array<
  Omit<Branch, "googleMapsEmbedUrl">
> = [
  {
    slug: "condesa",
    name: "Condesa",
    street: "Av. Nuevo León 161, Int. 301",
    city: "Ciudad de México",
    latitude: 19.4081144,
    longitude: -99.1725799,
    googleMapsUrl:
      "https://www.google.com/maps/place/Av.+Nuevo+Le%C3%B3n+161,+Hip%C3%B3dromo,+Cuauht%C3%A9moc,+06100+Ciudad+de+M%C3%A9xico,+CDMX/@19.4081194,-99.1751548,1879m/data=!3m2!1e3!4b1!4m6!3m5!1s0x85d1ff41fc9d6589:0xd3130e62a270ce3!8m2!3d19.4081144!4d-99.1725799!16s%2Fg%2F11c1xgj32z?entry=ttu",
  },
  {
    slug: "polanco",
    name: "Polanco",
    street: "Av. Moliere 328-A, Int. 302",
    city: "Ciudad de México",
    latitude: 19.4367528,
    longitude: -99.2012895,
    googleMapsUrl:
      "https://www.google.com/maps/place/Av+Moliere+328a,+Polanco,+Polanco+I+Secc,+Miguel+Hidalgo,+11560+Ciudad+de+M%C3%A9xico,+CDMX/@19.4367578,-99.2038644,939m/data=!3m2!1e3!4b1!4m6!3m5!1s0x85d203914e69300f:0x314404a291dddcbd!8m2!3d19.4367528!4d-99.2012895!16s%2Fg%2F11wj25j_vt?entry=ttu",
  },
  {
    slug: "napoles",
    name: "Nápoles",
    street: "C. Montecito 11, Piso 1, Int. 101",
    city: "Ciudad de México",
    latitude: 19.3949181,
    longitude: -99.1727313,
    googleMapsUrl:
      "https://www.google.com/maps/place/GLOW+SPA+NAPOLES/@19.3944646,-99.1731113,308m/data=!3m1!1e3!4m6!3m5!1s0x85d1ff954e6fda87:0x510cf4658ad6d61b!8m2!3d19.3949181!4d-99.1727313!16s%2Fg%2F11xcjy5rv4?entry=ttu",
  },
  {
    slug: "mixcoac",
    name: "Mixcoac",
    street: "Av. Río Mixcoac 25, Piso 1, Int. 3C",
    city: "Ciudad de México",
    latitude: 19.3669013,
    longitude: -99.1799227,
    googleMapsUrl:
      "https://www.google.com/maps/place/Glow+Spa+Mixcoac/@19.3669063,-99.1824976,1880m/data=!3m2!1e3!4b1!4m6!3m5!1s0x85d1fffba62860d7:0x94c584ac8c86ff03!8m2!3d19.3669013!4d-99.1799227!16s%2Fg%2F11z48gctd9?entry=ttu",
  },
];

export const branches: Branch[] = branchesData.map((branch) => ({
  ...branch,
  googleMapsEmbedUrl: buildEmbedUrl(branch.latitude, branch.longitude),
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
  // Mismo número que el de WhatsApp, en formato E.164 estándar.
  // Reemplázalo si Glow Spa cuenta con una línea de atención telefónica distinta.
  phoneDisplay: "+52 55 4538 7089",
  phoneE164: "+525545387089",
  email: "contacto@glowspa.example.mx", // PENDIENTE

  // --- WhatsApp ---
  whatsappNumber: "525545387089", // solo dígitos, con código de país, sin "+"
  whatsappDefaultMessage:
    "Hola, me gustaría recibir información y agendar una cita en Glow Spa.",

  // --- Sucursales ---
  // Todas las direcciones, coordenadas y enlaces de mapa se generan desde
  // `branches` (arriba). Los componentes que solo necesitan "una" dirección
  // (JSON-LD principal, hero, etc.) usan `address` / `googleMapsUrl`, que
  // apuntan a la sucursal insignia (Condesa).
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

  // Coordenadas exactas de la sucursal Condesa (tomadas de su ficha de Google Maps).
  geo: {
    latitude: flagship.latitude,
    longitude: flagship.longitude,
  },

  // --- Horarios (editables, aplican a todas las sucursales salvo que se indique lo contrario) ---
  hours: [
    { day: "lunes", label: "Lunes", hours: "8:00 – 20:00" },
    { day: "martes", label: "Martes", hours: "8:00 – 20:00" },
    { day: "miercoles", label: "Miércoles", hours: "8:00 – 20:00" },
    { day: "jueves", label: "Jueves", hours: "8:00 – 20:00" },
    { day: "viernes", label: "Viernes", hours: "8:00 – 20:00" },
    { day: "sabado", label: "Sábado", hours: "8:00 – 14:00" },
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
