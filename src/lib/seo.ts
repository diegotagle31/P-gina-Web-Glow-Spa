import type { Metadata } from "next";
import { business, branches } from "@/data/business";

export const siteUrl = (business.siteUrl || "http://localhost:3000").replace(/\/$/, "");

export const defaultKeywords = [
  "spa en Condesa",
  "spa en Polanco",
  "spa en Nápoles",
  "spa en Mixcoac",
  "spa CDMX",
  "faciales en Condesa",
  "tratamientos corporales CDMX",
  "depilación láser Condesa",
  "moldeo corporal Condesa",
  "masajes Condesa",
  "limpieza facial Condesa",
];

interface BuildMetadataArgs {
  title: string;
  description: string;
  path: string; // ej. "/tratamientos"
  keywords?: string[];
  noIndex?: boolean;
}

/**
 * Helper para construir `Metadata` de forma consistente en cada página,
 * incluyendo canonical, Open Graph y Twitter Cards.
 */
export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: BuildMetadataArgs): Metadata {
  const url = `${siteUrl}${path}`;

  return {
    title,
    description,
    keywords: [...defaultKeywords, ...keywords],
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: business.name,
      locale: "es_MX",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

/**
 * JSON-LD tipo HealthAndBeautyBusiness, una entrada por cada sucursal en
 * `src/data/business.ts` (agrupadas con `@graph`). No se inventa
 * información: los valores pendientes ya están marcados como placeholder
 * en el origen de datos. Las coordenadas (`geo`) solo se incluyen para la
 * sucursal insignia, ya que es la única de la que tenemos un aproximado.
 */
export function buildLocalBusinessJsonLd() {
  const openingHoursSpecification = business.hours
    .filter((h) => h.hours.toLowerCase() !== "cerrado")
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: capitalize(h.day),
      opens: h.hours.split("–")[0]?.trim(),
      closes: h.hours.split("–")[1]?.trim(),
    }));

  const sameAs = [business.social.instagram, business.social.facebook].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": branches.map((branch, index) => ({
      "@type": "HealthAndBeautyBusiness",
      "@id": `${siteUrl}/#${branch.slug}`,
      name: `${business.name} ${branch.name}`,
      description: business.shortDescription,
      url: siteUrl,
      telephone: business.phoneE164,
      email: business.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: branch.street,
        addressLocality: branch.name,
        addressRegion: "CDMX",
        addressCountry: "MX",
      },
      ...(index === 0
        ? {
            geo: {
              "@type": "GeoCoordinates",
              latitude: business.geo.latitude,
              longitude: business.geo.longitude,
            },
          }
        : {}),
      openingHoursSpecification,
      sameAs,
    })),
  };
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
