/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Sin configuración especial de `images`: las fotografías reales
  // (.png/.jpg) se optimizan automáticamente con el optimizador de
  // Next.js. Los pocos SVG que aún quedan (logo recreado, ícono de
  // categorías, placeholders de antes/después) marcan `unoptimized`
  // directamente en su <Image>, porque el optimizador de Next no
  // procesa SVG de forma fiable.
};

export default nextConfig;
