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
    sections/                Hero, FeaturedTreatments, BeforeAfter, etc.
    ui/                      Button, Container, SectionHeading, Accordion, BeforeAfterSlider, StarRating
    analytics/               MetaPixel.tsx, GoogleAnalytics.tsx
  data/
    business.ts              Datos de contacto, horarios, ubicación, redes
    treatments.ts             Categorías y tratamientos
    testimonials.ts           Reseñas de ejemplo
    faq.ts                    Preguntas frecuentes
  lib/
    whatsapp.ts               Generador de enlaces de WhatsApp
    seo.ts                    Helper de metadata + JSON-LD
public/
  images/                    Imágenes placeholder (SVG)
scripts/
  generate-placeholders.py   Script usado para generar los placeholders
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
| Tratamientos del comparador antes/después | [`src/data/beforeAfter.ts`](src/data/beforeAfter.ts) |

El campo `price` en `treatments.ts` está listo pero en `null` (no se
muestran precios). Para mostrarlos, actualiza el valor y ajusta el
componente que renderiza cada tarjeta si quieres mostrarlo en pantalla.

## 4. Sustituir las imágenes

Todas las imágenes actuales en `public/images/*.svg` son **placeholders
temporales** (generados con `scripts/generate-placeholders.py`) y tienen
nombres descriptivos, por ejemplo:

- `hero-glow-spa.svg` → imagen de portada del Hero
- `tratamiento-facial.svg`, `tratamiento-moldeo-corporal.svg`, etc. → categorías
- `facial-hidra.svg`, `dermapen.svg`, `hifu.svg`, etc. → fichas de tratamiento en `/tratamientos`
- `nosotros-equipo.svg`, `nosotros-espacio.svg` → página Nosotros
- `antes-facial-hidra.svg` / `despues-facial-hidra.svg` (y su equivalente para los otros 5 tratamientos) → comparador de antes/después, definidos en [`src/data/beforeAfter.ts`](src/data/beforeAfter.ts)

**Para reemplazarlas:** agrega tu fotografía real (`.jpg` o `.webp`) a
`public/images/` y actualiza la ruta `src` en el componente
correspondiente (o, más simple, usa el mismo nombre de archivo pero con
la extensión `.jpg`/`.webp` y actualiza las referencias en los
componentes de `src/components/sections/`).

### Fotografías reales del spa

Recibimos varias fotografías reales del interior de Glow Spa (sala de
tratamiento con el equipo de HIFU, recepción con el logo retroiluminado,
la sala de dos camillas con el mural "Let yourself glow", y la sala con
el mural "Relax, estás en buenas manos"). No es posible extraerlas
automáticamente del chat como archivos — deben guardarse manualmente.

El código **ya apunta a estos 4 archivos** (fuera de la sección
antes/después, tal como se pidió), así que en cuanto los guardes con
estos nombres exactos en `public/images/`, las fotos aparecen solas, sin
tocar ningún componente:

| Guardar como | Se usa en | Foto sugerida |
| --- | --- | --- |
| `public/images/hero-glow-spa.jpg` | Fondo del Hero (portada) — [`Hero.tsx`](src/components/sections/Hero.tsx) | Recepción con el logo retroiluminado |
| `public/images/cta-glow-spa.jpg` | Fondo de la sección "Tu próxima experiencia Glow" — [`CTASection.tsx`](src/components/sections/CTASection.tsx) | Sala de dos camillas, mural "Let yourself glow" |
| `public/images/nosotros-equipo.jpg` | Primera imagen de la página Nosotros — [`nosotros/page.tsx`](src/app/nosotros/page.tsx) | Sala de tratamiento con el equipo de HIFU |
| `public/images/nosotros-espacio.jpg` | Segunda imagen de la página Nosotros — [`nosotros/page.tsx`](src/app/nosotros/page.tsx) | Sala con el mural "Relax, estás en buenas manos" |

Mientras no exista el archivo, esa sección se ve con un fondo oscuro o
claro liso (no rota la página). Usa `.jpg` o `.webp`; si usas otra
extensión, actualiza el `src` en el componente correspondiente.

Una vez que ya no quede ningún `.svg` en `public/images` (solo quedarán
los del comparador antes/después, que siguen siendo placeholders),
puedes quitar `unoptimized` y `dangerouslyAllowSVG` de
`next.config.mjs` para recuperar la optimización automática de imágenes
en las fotos reales.

### Logotipo

Tu logo original (el ícono circular dorado con hojas + "GLOW SPA") no
pudo extraerse del chat como archivo, así que se recreó como una
aproximación vectorial en:

- [`public/images/logo-glow-spa.svg`](public/images/logo-glow-spa.svg) — versión oscura, para fondos claros (header, menú móvil)
- [`public/images/logo-glow-spa-light.svg`](public/images/logo-glow-spa-light.svg) — versión clara, para el fondo oscuro del footer

Es una recreación aproximada, no el archivo de marca original. Para
usar tu logo real: guarda el archivo (idealmente `.svg` con fondo
transparente) con esos mismos nombres en `public/images/`, y listo —
no necesitas tocar el código de [`Header.tsx`](src/components/layout/Header.tsx),
[`MobileMenu.tsx`](src/components/layout/MobileMenu.tsx) ni
[`Footer.tsx`](src/components/layout/Footer.tsx).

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

Ya se cargaron las 4 sucursales (Condesa, Polanco, Nápoles y Mixcoac) y el
número de WhatsApp real en [`src/data/business.ts`](src/data/business.ts).
Los enlaces "Cómo llegar" y los mapas embebidos se generan automáticamente
a partir de esas direcciones (no requieren una URL de Maps "compartir"
manual). Aun así, falta confirmar/agregar lo marcado como "PENDIENTE":

- [ ] Correo electrónico real
- [ ] Coordenadas exactas de la sucursal Condesa (`geo.latitude` / `geo.longitude` en `business.ts`) — actualmente son aproximadas
- [ ] Código postal de cada sucursal (`business.address.postalCode`)
- [ ] Confirmar si el teléfono de contacto general debe ser distinto al número de WhatsApp
- [ ] Perfiles reales de Instagram y Facebook
- [ ] Razón social (`legalName`) para el aviso de privacidad
- [ ] Guardar los 4 archivos de fotografías reales (ver "Fotografías reales del spa" en la sección 4) — el código ya los espera, solo falta colocarlos
- [ ] Logotipo real (ver "Logotipo" en la sección 4) — actualmente es una recreación aproximada
- [ ] Reseñas reales (`src/data/testimonials.ts`) — las actuales son de
      ejemplo y están claramente marcadas como tal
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
- **Imágenes placeholder en SVG:** no fue posible descargar fotografías
  reales, así que se generaron placeholders SVG locales con nombres
  descriptivos (ver `scripts/generate-placeholders.py`). El proyecto
  incluye `dangerouslyAllowSVG` en `next.config.mjs` únicamente para
  poder previsualizar estos SVG con `next/image`; quítalo cuando ya no
  los uses.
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
