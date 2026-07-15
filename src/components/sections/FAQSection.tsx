import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { faqItems } from "@/data/faq";

export function FAQSection() {
  return (
    <section className="py-20 md:py-28">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="Dudas frecuentes" title="Preguntas frecuentes" />
        <div className="mt-12">
          <Accordion items={faqItems} />
        </div>
      </Container>
    </section>
  );
}
