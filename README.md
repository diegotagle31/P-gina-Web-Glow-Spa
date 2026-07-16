# Glow Spa — Sitio web oficial

Sitio web de Glow Spa (Condesa, Ciudad de México) construido con **Next.js
14 (App Router)**, **TypeScript** y **Tailwind CSS**. Sin base de datos,
sin servicios de pago, listo para desplegarse en **Vercel**.

## Tecnologías utilizadas

- Next.js 14 (App Router, Metadata API, rutas `sitemap.ts` / `robots.ts`)
- TypeScript
- Tailwind CSS
- Framer Motion (animaciones discretas de entrada — ver nota abajo)
- Lucide Icons
- `next/font` (Google Fonts: Montserrat — Bold para títulos, Medium para el resto del texto)
- `next/image` para optimización de imágenes
- `next/og` (`ImageResponse`) para generar el favicon y la imagen de
  Open Graph sin depender de archivos binarios

> **Nota sobre Framer Motion:** se usa únicamente a través del componente
> [`src/components/ui/FadeIn.tsx`](src/components/ui/FadeIn.tsx), una
> envoltura mínima (`opacity` + `translateY` de 16px) que anima una sola
> vez cuando el elemento entra al viewport. Se usa en el Hero y en
> `SectionHeading` (por lo tanto, en la mayoría de los encabezados de
> sección). El menú móvil y el acordeón de FAQ usan transiciones CSS de
> Tailwind por ser más ligeras para interacciones frecuentes de clic.

## Estructura del proyecto

```text
src/
  app/                     Rutas (App Router)
    page.tsx               Inicio
    tratamientos/          Catálogo con filtros
    nosotros/
    contacto/
    aviso-de-privacidad/
    terminos-y-condiciones/
    politica-de-cancelaciones/
    layout.tsx              Layout raíz (fuentes, header, footer, JSON-LD)
    sitemap.ts / robots.ts
    icon.tsx                 Favicon dinámico (next/og)
    opengraph-image.tsx      Imagen OG dinámica (next/og)
  components/
    layout/                 Header, TopBar, MobileMenu, Footer, WhatsAppButton, CookieBanner
    sections/                Hero, FeaturedTreatments, Testimonials, etc.
    ui/                      Button, Container, SectionHeading, Accordion, StarRating
    analytics/               MetaPixel.tsx, GoogleAnalytics.tsx
  data/
    business.ts              Datos de contacto, horarios, ubicación, redes
    treatments.ts             Categorías y tratamientos
    testimonials.ts           Reseñas de clientas
    faq.ts                    Preguntas frecuentes
  lib/
    whatsapp.ts               Generador de enlaces de WhatsApp
    seo.ts                    Helper de metadata + JSON-LD
public/
  images/                    Fotografías reales + imágenes generadas con IA
```

## 1. Instalar dependencias

Requiere Node.js 20+ (recomendado) y npm.

```bash
npm install
```

## 2. Ejecutar el sitio en local

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Otros comandos útiles:

```bash
npm run build      # build de producción
npm run start      # sirve el build de producción
npm run lint       # ESLint
npm run typecheck  # TypeScript sin emitir archivos
```

Este proyecto ya se verificó localmente: `npm run build`, `npm run lint`
(incluido en el build) y `tsc --noEmit` pasan sin errores, y las 14 rutas
se generan correctamente como páginas estáticas.

## 3. Modificar los datos de Glow Spa

Todo el contenido "de negocio" vive en `src/data/`, así que **no necesitas
tocar componentes** para actualizar información:

| Qué quieres cambiar | Archivo |
| --- | --- |
| Teléfono, correo, WhatsApp, horarios, redes sociales | [`src/data/business.ts`](src/data/business.ts) — objeto `business` |
| Sucursales (nombre, dirección; el enlace y mapa de Google se generan solos) | [`src/data/business.ts`](src/data/business.ts) — arreglo `branches` |
| Tratamientos, categorías, descripciones, duración, precios | [`src/data/treatments.ts`](src/data/treatments.ts) |
| Reseñas | [`src/data/testimonials.ts`](src/data/testimonials.ts) |
| Preguntas frecuentes | [`src/data/faq.ts`](src/data/faq.ts) |

El campo `price` en `treatments.ts` está listo pero en `null` (no se
muestran precios). Para mostrarlos, actualiza el valor y ajusta el
componente que renderiza cada tarjeta si quieres mostrarlo en pantalla.

## 4. Sustituir las imágenes

Ya no quedan placeholders genéricos: todas las imágenes de `public/images/`
son fotografías reales del spa o imágenes fotorrealistas generadas con
IA (Higgsfield) a partir de esas fotos reales. El único archivo que
sigue siendo un SVG es el logotipo.

**Categorías y fichas de tratamiento** (`/tratamientos` y la sección
"Tratamientos destacados" del inicio): 16 imágenes fotorrealistas
generadas con IA, mostrando a una cosmetóloga atendiendo a una clienta
dentro de las cabinas reales de Glow Spa, con el logo pequeño bordado
en el uniforme. Cada una está marcada como imagen ilustrativa (ver
sección siguiente). Para reemplazar cualquiera por una foto real de tu
equipo, usa el mismo nombre de archivo (por ejemplo
`facial-hidra.png`, `tratamiento-facial.png`) en `public/images/`.

**Para agregar o cambiar cualquier imagen:** coloca tu archivo (`.jpg`,
`.png` o `.webp`) en `public/images/` y actualiza la ruta `src` en el
componente o en `src/data/treatments.ts` correspondiente.

### Fotografías reales del spa

Ya se cargaron 9 fotografías reales del interior de Glow Spa en
`public/images/` y están conectadas en el sitio:

| Archivo | Se usa en |
| --- | --- |
| `hero-glow-spa.png` | Fondo del Hero (portada) — [`Hero.tsx`](src/components/sections/Hero.tsx) |
| `cta-glow-spa.png` | Fondo de "Tu próxima experiencia Glow" — [`CTASection.tsx`](src/components/sections/CTASection.tsx) |
| `nosotros-equipo.png` | Nosotros, primera imagen — [`nosotros/page.tsx`](src/app/nosotros/page.tsx) |
| `nosotros-espacio.png` | Nosotros, segunda imagen — [`nosotros/page.tsx`](src/app/nosotros/page.tsx) |
| `nosotros-galeria-1.png` a `nosotros-galeria-5.png` | Galería "Un vistazo a Glow Spa" al final de Nosotros — [`nosotros/page.tsx`](src/app/nosotros/page.tsx) |

Para cambiar cuál foto va en cuál lugar, solo edita el `src` del
`<Image>` correspondiente (todas viven en esos dos archivos) — no hace
falta renombrar nada más.

**Nota de rendimiento:** estos archivos originales pesan varios MB cada
uno (son capturas sin comprimir). Next.js los optimiza automáticamente
al servirlos (los redimensiona y convierte a WebP/AVIF vía
`/_next/image`), así que el peso real que descarga el visitante es
mucho menor — pero antes de subir el proyecto a un repositorio Git,
considera comprimir los originales (por ejemplo con Squoosh o
TinyPNG) para no inflar el tamaño del repositorio.

Los pocos `.svg` que quedan (categorías de tratamiento, fichas de
`/tratamientos` y el logotipo) tienen la propiedad `unoptimized` en su
`<Image>` porque el optimizador de Next.js no procesa SVG de forma
fiable — no necesitan ningún cambio en `next.config.mjs`.

### Logotipo

Se usa el logotipo vectorial real de Glow Spa (el ícono de flor de loto
dorado + "GLOW" + "SPA" apilados), tomado de los archivos que dejaste en
la carpeta `LOGOS/` y guardado como:

- [`public/images/logo-glow-spa.svg`](public/images/logo-glow-spa.svg)

Se usa el mismo archivo en el header, el menú móvil y el footer: como es
dorado sobre fondo transparente, se ve bien tanto en fondos claros como
en el fondo oscuro del footer. Se le quitó el rectángulo de fondo blanco
que traía el archivo original para que quedara transparente.

La carpeta `LOGOS/` (con los `.eps`/`.svg` originales) se agregó a
`.gitignore` porque son archivos fuente de diseño, no parte del sitio —
ya están procesados en `public/images/`.

Si más adelante te mandan una versión más simple/plana del ícono (sin
el detalle de sombreado), o quieres una versión de solo el ícono sin el
texto "GLOW SPA" para espacios muy pequeños, avísame y la preparo.

Una vez que ya no uses ningún `.svg` en `public/images`, puedes quitar
`dangerouslyAllowSVG` de `next.config.mjs`.

El logotipo de texto "GLOW SPA" está marcado con un comentario en
[`src/components/layout/Header.tsx`](src/components/layout/Header.tsx) y
en el Footer, listo para reemplazarse por un `<Image>` con el logotipo
real.

## 5. Subir el proyecto a GitHub

```bash
git init
git add .
git commit -m "Sitio web Glow Spa"
git branch -M main
git remote add origin <URL_DE_TU_REPOSITORIO>
git push -u origin main
```

## 6. Desplegar en Vercel

1. Importa el repositorio de GitHub en [vercel.com/new](https://vercel.com/new).
2. Vercel detecta automáticamente que es un proyecto Next.js (no necesita
   configuración adicional).
3. Antes de desplegar, agrega las variables de entorno (ver sección 7).
4. Haz clic en "Deploy".

## 7. Configurar variables de entorno

Copia `.env.example` a `.env.local` para desarrollo local:

```bash
cp .env.example .env.local
```

| Variable | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio (metadata, Open Graph, sitemap, JSON-LD, robots.txt) |
| `NEXT_PUBLIC_META_PIXEL_ID` | ID del Meta Pixel (déjalo vacío para no activarlo) |
| `NEXT_PUBLIC_GA_ID` | ID de Google Analytics 4, formato `G-XXXXXXXXXX` (déjalo vacío para no activarlo) |

En Vercel: **Project Settings → Environment Variables**, agrega las mismas
variables para producción.

## 8. Conectar un dominio propio

1. En Vercel: **Project Settings → Domains → Add**.
2. Agrega tu dominio (por ejemplo, `www.glowspacondesa.mx`).
3. Configura los registros DNS que Vercel te indique (normalmente un
   registro `CNAME` o `A`) en tu proveedor de dominio.
4. Actualiza `NEXT_PUBLIC_SITE_URL` con el dominio final y vuelve a
   desplegar.

## 9. Agregar Meta Pixel

1. Ve a Meta Business Suite → Administrador de eventos → Orígenes de
   datos → tu Pixel → copia el **ID del Pixel**.
2. Agrégalo como `NEXT_PUBLIC_META_PIXEL_ID` en `.env.local` (desarrollo)
   y en Vercel (producción).
3. El componente [`src/components/analytics/MetaPixel.tsx`](src/components/analytics/MetaPixel.tsx)
   se activa automáticamente cuando la variable está definida; si está
   vacía, no se carga ningún script.

## 10. Agregar Google Analytics

1. En Google Analytics, crea una propiedad GA4 y copia el **ID de
   medición** (`G-XXXXXXXXXX`).
2. Agrégalo como `NEXT_PUBLIC_GA_ID`.
3. El componente [`src/components/analytics/GoogleAnalytics.tsx`](src/components/analytics/GoogleAnalytics.tsx)
   se activa automáticamente cuando la variable está definida.

## 11. Qué información debe revisarse antes de publicar

Ya se cargaron las 4 sucursales (Condesa, Polanco, Nápoles y Mixcoac), sus
enlaces reales de Google Maps, sus coordenadas exactas y el número de
WhatsApp real en [`src/data/business.ts`](src/data/business.ts). Los
mapas embebidos se generan automáticamente a partir de esas coordenadas.
Aun así, falta confirmar/agregar lo marcado como "PENDIENTE":

- [ ] Correo electrónico real
- [ ] Confirmar el horario de lunes a viernes — se cargó como 8:00–20:00 a partir de "8am a pm"; confirma la hora exacta de cierre
- [ ] Código postal de cada sucursal (`business.address.postalCode`)
- [ ] Confirmar si el teléfono de contacto general debe ser distinto al número de WhatsApp
- [ ] Perfiles reales de Instagram y Facebook
- [ ] Razón social (`legalName`) para el aviso de privacidad
- [x] Fotografías reales del spa — ya cargadas (ver "Fotografías reales del spa" en la sección 4); pendiente comprimirlas antes de subir el repositorio
- [x] Logotipo real — ya cargado (ver "Logotipo" en la sección 4)
- [x] Reseñas reales — ya cargadas 5 reseñas de clientas en `src/data/testimonials.ts`
- [ ] Revisión legal de las tres páginas legales (`aviso-de-privacidad`,
      `terminos-y-condiciones`, `politica-de-cancelaciones`) por un
      profesional — el contenido actual es una plantilla preliminar
- [ ] Definir si se mostrarán precios (`price` en `treatments.ts`)
- [ ] Dar de alta Meta Pixel / Google Analytics si se van a usar
- [ ] Confirmar el dominio final en `NEXT_PUBLIC_SITE_URL`

## Decisiones técnicas relevantes

- **Sin base de datos ni backend:** el formulario de contacto
  (`src/components/sections/ContactForm.tsx`) arma un mensaje con los
  datos capturados y abre WhatsApp con el texto prellenado — no hay
  almacenamiento de datos en servidor.
- **Fotos reales + imágenes generadas con IA:** el hero, la página
  Nosotros y la sección de CTA usan fotografías reales del spa. Las 16
  imágenes de categorías y tratamientos se generaron con Higgsfield
  (modelo `nano_banana_pro`), usando esas mismas fotos como referencia
  del espacio y del logo, para que las cabinas y el uniforme coincidan
  con la marca real. El único archivo `.svg` restante es el logotipo,
  que lleva la propiedad `unoptimized` en su `<Image>` porque el
  optimizador de Next.js no procesa SVG de forma fiable.
- **Favicon e imagen Open Graph dinámicos:** se generan con
  `next/og` (`ImageResponse`) en `src/app/icon.tsx` y
  `src/app/opengraph-image.tsx`, en vez de depender de archivos binarios
  temporales.
- **JSON-LD `HealthAndBeautyBusiness`:** se construye a partir de
  `src/data/business.ts` en `src/lib/seo.ts`, así que nunca hay datos de
  ubicación/contacto inventados fuera de ese archivo central.
- **Precios ocultos por defecto:** el modelo de datos ya soporta precio
  (`price: number | null`), pero el sitio no lo muestra hasta que se
  defina explícitamente.
- **Dependencias de seguridad:** al ejecutar `npm audit` sobre Next.js
  14.2.35 (última versión parcheada de la rama 14) aparecen advisories
  que, en su mayoría, afectan a features no usadas en este proyecto
  (middleware, i18n de Pages Router, WebSockets, `remotePatterns` de
  imágenes remotas). Antes de publicar, se recomienda ejecutar
  `npm audit` y evaluar una migración a Next 15/16 si el proyecto crece.

## Verificación realizada

- ✅ `npm run build` (incluye lint + typecheck) sin errores
- ✅ `tsc --noEmit` sin errores
- ✅ Las 14 rutas se generan como páginas estáticas
- ✅ Servidor de producción probado localmente: todas las rutas
  (`/`, `/tratamientos`, `/nosotros`, `/contacto`, las 3 páginas legales,
  `/sitemap.xml`, `/robots.txt`) responden `200 OK`
- ✅ Botón flotante de WhatsApp y enlaces `wa.me` generados correctamente
  desde `src/data/business.ts`
