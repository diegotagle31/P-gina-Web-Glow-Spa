import type { Metadata } from "next";
import Image from "next/image";
import { Sparkles, ShieldCheck, HeartHandshake, Gem } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Nosotros | Glow Spa CDMX",
  description:
    "Conoce la filosofía de Glow Spa: atención personalizada, tecnología estética y protocolos pensados para ti, en nuestras sucursales de Condesa, Polanco, Nápoles y Mixcoac.",
  path: "/nosotros",
});

const galleryImages = [
  { src: "/images/nosotros-galeria-1.png", alt: "Pasillo de Glow Spa" },
  { src: "/images/nosotros-galeria-2.png", alt: "Sala de tratamiento de Glow Spa" },
  { src: "/images/nosotros-galeria-3.png", alt: "Sala de tratamiento de Glow Spa" },
  { src: "/images/nosotros-galeria-4.png", alt: "Sala de dos camillas de Glow Spa" },
  { src: "/images/nosotros-galeria-5.png", alt: "Pasillo de Glow Spa" },
];

const values = [
  {
    icon: HeartHandshake,
    title: "Cercanía",
    description: "Escuchamos antes de recomendar. Cada protocolo parte de una conversación real.",
  },
  {
    icon: Sparkles,
    title: "Experiencia sensorial",
    description: "Cuidamos cada detalle del espacio para que tu visita se sienta como un momento propio.",
  },
  {
    icon: ShieldCheck,
    title: "Profesionalismo",
    description: "Protocolos claros, explicados y adaptados a cada persona, sin promesas exageradas.",
  },
  {
    icon: Gem,
    title: "Lujo accesible",
    description: "Tecnología estética y atención de nivel boutique, en un ambiente cálido y cercano.",
  },
];

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        eyebrow="Nuestra historia"
        title="Nosotros"
        description="En Glow Spa creemos que el cuidado personal debe sentirse como una experiencia, no como una obligación."
      />

      <section className="py-20 md:py-28">
        <Container>
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl2 shadow-soft">
              <Image
                src="/images/nosotros-equipo.png"
                alt="Sala de tratamiento de Glow Spa"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="flex flex-col gap-5">
              <span className="text-xs uppercase tracking-[0.2em] text-gold-500 font-body">
                Filosofía
              </span>
              <h2 className="font-display text-3xl leading-tight text-ink-900 md:text-4xl">
                Cuidado que se siente como una experiencia
              </h2>
              <p className="text-base leading-relaxed text-ink-600 md:text-lg font-body">
                Por eso combinamos atención cercana, tecnología estética y
                protocolos personalizados en un espacio pensado para
                desconectarte, cuidarte y reconectar contigo.
              </p>
              <p className="text-base leading-relaxed text-ink-600 font-body">
                Cada visita comienza con una conversación: entender tu piel,
                tus objetivos y tu tiempo disponible, para proponerte el
                protocolo que mejor se adapte a ti — nunca una fórmula
                genérica.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-cream-100/60 py-20 md:py-28">
        <Container>
          <SectionHeading eyebrow="Lo que nos define" title="Nuestros valores" />
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex flex-col items-center gap-4 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/40 text-gold-600">
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-lg text-ink-900">{title}</h3>
                <p className="text-sm leading-relaxed text-ink-600 font-body">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="order-2 flex flex-col gap-5 md:order-1">
              <span className="text-xs uppercase tracking-[0.2em] text-gold-500 font-body">
                Tecnología y protocolos
              </span>
              <h2 className="font-display text-3xl leading-tight text-ink-900 md:text-4xl">
                Un espacio pensado para ti
              </h2>
              <p className="text-base leading-relaxed text-ink-600 font-body">
                Integramos tecnología estética actual con técnicas manuales,
                siempre explicando qué hace cada protocolo y qué esperar de
                él, con honestidad y sin resultados garantizados.
              </p>
            </div>
            <div className="relative order-1 aspect-[4/3] overflow-hidden rounded-xl2 shadow-soft md:order-2">
              <Image
                src="/images/nosotros-espacio.png"
                alt="Espacio de relajación de Glow Spa"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-cream-100/60 py-20 md:py-28">
        <Container>
          <SectionHeading eyebrow="Nuestro espacio" title="Un vistazo a Glow Spa" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((image) => (
              <div
                key={image.src}
                className="relative aspect-[3/4] overflow-hidden rounded-xl2 shadow-soft"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
