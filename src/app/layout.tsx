import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { MetaPixel } from "@/components/analytics/MetaPixel";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { buildLocalBusinessJsonLd, buildMetadata, siteUrl } from "@/lib/seo";

// Montserrat Bold para títulos, Montserrat Medium para el resto del texto.
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...buildMetadata({
    title: "Glow Spa CDMX | Condesa, Polanco, Nápoles y Mixcoac",
    description:
      "Glow Spa en Condesa, Polanco, Nápoles y Mixcoac, Ciudad de México. Tratamientos faciales, moldeo corporal, depilación láser, masajes y experiencias de bienestar con atención personalizada.",
    path: "/",
  }),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = buildLocalBusinessJsonLd();

  return (
    <html lang="es-MX" className={montserrat.variable}>
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <SiteChrome>{children}</SiteChrome>
        <MetaPixel />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
