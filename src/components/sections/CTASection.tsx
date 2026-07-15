import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { getWhatsAppLink } from "@/lib/whatsapp";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-ink-900 py-20 md:py-28">
      {/* Foto real del espacio Glow Spa. Ver README para dónde colocar el archivo. */}
      <Image
        src="/images/cta-glow-spa.jpg"
        alt="Espacio de Glow Spa"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-ink-900/70" />

      <Container className="relative z-10 flex flex-col items-center gap-6 text-center">
        <h2 className="font-display text-3xl leading-tight text-cream-50 md:text-4xl max-w-2xl">
          Tu próxima experiencia Glow comienza aquí.
        </h2>
        <ButtonLink href={getWhatsAppLink()} external variant="secondary">
          Agendar por WhatsApp
        </ButtonLink>
      </Container>
    </section>
  );
}
