import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { beforeAfterItems } from "@/data/beforeAfter";

export function BeforeAfter() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Referencias visuales"
          title="Antes y después"
          description="Desliza cada tarjeta para comparar. Estas imágenes son placeholders temporales."
        />

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {beforeAfterItems.map((item) => (
            <BeforeAfterSlider
              key={item.slug}
              title={item.treatment}
              beforeSrc={item.before}
              afterSrc={item.after}
              showCaption={false}
            />
          ))}
        </div>

        <p className="mt-10 text-xs text-ink-600/80 text-center font-body">
          Imágenes de referencia (placeholder). Los resultados pueden variar
          según cada persona y el protocolo recomendado.
        </p>
      </Container>
    </section>
  );
}
