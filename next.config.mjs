/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Las imágenes de /public/images son placeholders temporales en SVG.
    // El optimizador de imágenes de Next.js no procesa SVG de forma
    // fiable (aunque se permita con dangerouslyAllowSVG), así que se
    // desactiva la optimización mientras el sitio use estos placeholders.
    // Cuando reemplaces las imágenes por fotografías reales (.jpg/.webp),
    // quita "unoptimized" para recuperar la optimización automática.
    unoptimized: true,
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
