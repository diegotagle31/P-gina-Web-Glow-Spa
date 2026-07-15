import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Image from "next/image";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { treatmentCategories } from "@/data/treatments";
import { testimonials } from "@/data/testimonials";
import { faqItems } from "@/data/faq";
import { business } from "@/data/business";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { MercuryNav } from "./_components/MercuryNav";
import { MercuryHero } from "./_components/MercuryHero";
import { MercuryCard } from "./_components/MercuryCard";
import { MercurySectionHeading } from "./_components/MercurySectionHeading";
import { MercuryAccordion } from "./_components/MercuryAccordion";
import { MercuryButtonLink } from "./_components/MercuryButton";
import { MercuryFooter } from "./_components/MercuryFooter";

// arcadia (substituto: Inter) y arcadiaDisplay (substituto: Space Grotesk),
// cargadas solo en esta ruta para no afectar la tipografía Montserrat del
// resto del sitio.
const mercuryBody = Inter({
  subsets: ["latin"],
  variable: "--font-mercury-body",
  weight: ["300", "400", "500"],
});

const mercuryDisplay = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-mercury-display",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Glow Spa — Estilo Mercury (demo)",
  description:
    "Página de demostración: el contenido de Glow Spa reinterpretado con el sistema de diseño Mercury (dark, monocromático, acento cobalto).",
  robots: { index: false, follow: false },
};

export default function MercuryPage() {
  return (
    <div
      className={`${mercuryBody.variable} ${mercuryDisplay.variable} min-h-screen bg-mercury-onyx font-arcadia text-mercury-ivory`}
    >
      <MercuryNav />
      <MercuryHero />

      {/* Tratamientos destacados — 3-column card grid */}
      <section className="bg-mercury-onyx py-mercury-section">
        <Container>
          <MercurySectionHeading
            eyebrow="Categorías"
            title="Tratamientos destacados"
            description="Un vistazo a las experiencias que puedes encontrar en Glow Spa. Cada protocolo se adapta a tus objetivos y a tu piel."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {treatmentCategories.map((category, index) => (
              <FadeIn key={category.slug} delay={index * 0.05}>
                <MercuryCard className="group flex h-full flex-col gap-4">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-mercury-card">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <h3 className="font-arcadiaDisplay text-[21px] font-[480] text-mercury-ivory">
                    {category.name}
                  </h3>
                  <p className="flex-1 font-arcadia text-sm leading-relaxed text-mercury-ash">
                    {category.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1 font-arcadia text-sm text-mercury-cobalt">
                    Descubrir
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </MercuryCard>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* Reseñas — misma disciplina de card que la sección anterior */}
      <section className="bg-mercury-onyx py-mercury-section">
        <Container>
          <MercurySectionHeading
            eyebrow="Reseñas"
            title="Lo que dicen de Glow Spa"
            description="Ejemplos de muestra para ilustrar el diseño de esta sección — se reemplazarán por reseñas reales."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <FadeIn key={testimonial.id} delay={index * 0.05}>
                <MercuryCard className="flex h-full flex-col gap-4">
                  <div className="flex items-center gap-1" aria-label={`Calificación: ${testimonial.rating} de 5`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={
                          i < testimonial.rating
                            ? "fill-mercury-cobalt text-mercury-cobalt"
                            : "text-mercury-slate-border/40"
                        }
                      />
                    ))}
                  </div>
                  <p className="flex-1 font-arcadia text-sm leading-relaxed text-mercury-ash">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  <span className="font-arcadiaDisplay text-sm font-[480] text-mercury-ivory">
                    {testimonial.name}
                  </span>
                </MercuryCard>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-mercury-onyx py-mercury-section">
        <Container className="max-w-3xl">
          <MercurySectionHeading eyebrow="Dudas frecuentes" title="Preguntas frecuentes" />
          <div className="mt-12">
            <MercuryAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      {/* CTA — única acción cobalto de la página, con espacio generoso alrededor */}
      <section className="bg-mercury-onyx py-mercury-section">
        <Container className="flex flex-col items-center gap-8 text-center">
          <h2 className="max-w-2xl font-arcadiaDisplay text-[32px] font-[480] leading-[1.15] text-mercury-ivory md:text-[42px]">
            Tu próxima experiencia Glow comienza aquí.
          </h2>
          <MercuryButtonLink href={getWhatsAppLink()} external variant="primary">
            Agendar por WhatsApp
          </MercuryButtonLink>
        </Container>
      </section>

      {/* Ubicación — split 2 columnas, tarjeta de mapa en Graphite */}
      <section className="bg-mercury-onyx py-mercury-section">
        <Container>
          <MercurySectionHeading eyebrow="Ubicación" title="Visítanos en la Condesa" />

          <div className="mt-14 grid gap-10 lg:grid-cols-2">
            <FadeIn className="flex flex-col gap-6">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-mercury-cobalt" />
                <div>
                  <p className="font-arcadiaDisplay text-[18px] font-[480] text-mercury-ivory">
                    {business.name}
                  </p>
                  <p className="font-arcadia text-sm text-mercury-ash">
                    {business.address.street}, {business.address.neighborhood},{" "}
                    {business.address.city}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock size={20} className="mt-0.5 shrink-0 text-mercury-cobalt" />
                <div className="flex flex-col gap-1">
                  {business.hours.map((h) => (
                    <p key={h.day} className="font-arcadia text-sm text-mercury-ash">
                      <span className="text-mercury-ivory">{h.label}:</span> {h.hours}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={20} className="mt-0.5 shrink-0 text-mercury-cobalt" />
                <a href={`tel:${business.phoneE164}`} className="font-arcadia text-sm text-mercury-ash">
                  {business.phoneDisplay}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={20} className="mt-0.5 shrink-0 text-mercury-cobalt" />
                <a href={`mailto:${business.email}`} className="font-arcadia text-sm text-mercury-ash">
                  {business.email}
                </a>
              </div>

              <MercuryButtonLink href={business.googleMapsUrl} external variant="ghost" className="w-fit">
                Cómo llegar
              </MercuryButtonLink>
            </FadeIn>

            <FadeIn className="overflow-hidden rounded-mercury-card">
              <iframe
                src={business.googleMapsEmbedUrl}
                title={`Mapa de ubicación de ${business.name}`}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 360 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </FadeIn>
          </div>
        </Container>
      </section>

      <MercuryFooter />
    </div>
  );
}
