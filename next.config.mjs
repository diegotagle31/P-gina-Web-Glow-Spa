/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Tablero interno de promociones (HTML estático en public/promociones).
  // No está enlazado desde el sitio y se marca como no indexable.
  async rewrites() {
    return [{ source: "/promociones", destination: "/promociones/index.html" }];
  },
  async headers() {
    return [
      {
        source: "/promociones/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/promociones",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  // Sin configuración especial de `images`: las fotografías reales
  // (.png/.jpg) se optimizan automáticamente con el optimizador de
  // Next.js. Los pocos SVG que aún quedan (logo recreado, ícono de
  // categorías, placeholders de antes/después) marcan `unoptimized`
  // directamente en su <Image>, porque el optimizador de Next no
  // procesa SVG de forma fiable.
};

export default nextConfig;
