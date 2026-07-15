import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarRating } from "@/components/ui/StarRating";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section className="bg-cream-100/60 py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Reseñas"
          title="Lo que dicen de Glow Spa"
          description="Ejemplos de muestra para ilustrar el diseño de esta sección — se reemplazarán por reseñas reales."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="flex flex-col gap-4 rounded-xl2 bg-cream-50 p-6 shadow-soft"
            >
              <StarRating rating={testimonial.rating} />
              <p className="flex-1 text-sm leading-relaxed text-ink-700 font-body">
                “{testimonial.text}”
              </p>
              <span className="text-sm font-display text-ink-900">
                {testimonial.name}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
