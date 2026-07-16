import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { treatmentCategories } from "@/data/treatments";

export function FeaturedTreatments() {
  return (
    <section className="bg-cream-100/60 py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Categorías"
          title="Tratamientos destacados"
          description="Un vistazo a las experiencias que puedes encontrar en Glow Spa. Cada protocolo se adapta a tus objetivos y a tu piel."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {treatmentCategories.map((category) => (
            <Link
              key={category.slug}
              href={`/tratamientos?categoria=${category.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl2 bg-cream-50 shadow-soft transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-6">
                <h3 className="font-display text-xl text-ink-900">
                  {category.name}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-ink-600 font-body">
                  {category.shortDescription}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-body text-gold-600">
                  Descubrir
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <p className="mt-10 text-xs text-ink-600/70 text-center font-body">
          Las imágenes de esta sección son ilustrativas (generadas
          digitalmente a partir de nuestro espacio real) y no representan
          pacientes ni resultados reales.
        </p>
      </Container>
    </section>
  );
}
