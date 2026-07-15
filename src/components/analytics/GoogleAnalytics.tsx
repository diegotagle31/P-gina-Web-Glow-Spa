import Script from "next/script";

/**
 * Google Analytics 4.
 *
 * No se activa a menos que definas NEXT_PUBLIC_GA_ID en tu archivo
 * .env.local (ver .env.example). No contiene ningún ID de ejemplo.
 *
 * Cómo obtenerlo: Google Analytics > Administrar > Flujos de datos >
 * tu flujo web > ID de medición (formato G-XXXXXXXXXX).
 */
export function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  if (!gaId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  );
}
